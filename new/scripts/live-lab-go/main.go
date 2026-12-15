// One request, fixed authority, no ambient proxy, redirects, or retries.
package main

import (
	"bytes"
	"context"
	"crypto/tls"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"reflect"
	"regexp"
	"strings"
	"time"
	"unicode/utf8"
)

func object(raw []byte) (map[string]json.RawMessage, error) {
	d := json.NewDecoder(bytes.NewReader(raw))
	t, err := d.Token()
	if err != nil || t != json.Delim('{') {
		return nil, fmt.Errorf("invalid")
	}
	m := map[string]json.RawMessage{}
	for d.More() {
		t, err = d.Token()
		if err != nil {
			return nil, err
		}
		k, ok := t.(string)
		if !ok {
			return nil, fmt.Errorf("invalid")
		}
		if _, exists := m[k]; exists {
			return nil, fmt.Errorf("invalid")
		}
		var v json.RawMessage
		if err = d.Decode(&v); err != nil {
			return nil, err
		}
		m[k] = v
	}
	if _, err = d.Token(); err != nil {
		return nil, err
	}
	if _, err = d.Token(); err != io.EOF {
		return nil, fmt.Errorf("invalid")
	}
	return m, nil
}
func text(v json.RawMessage) string { var s string; _ = json.Unmarshal(v, &s); return s }
func match(p, s string) bool        { return regexp.MustCompile(p).MatchString(s) }
func clean(s string) bool           { return !match("[\\x00-\\x1f\\x7f]", s) }
func validate(raw []byte) (map[string]json.RawMessage, error) {
	bad := fmt.Errorf("invalid")
	c, err := object(raw)
	if err != nil {
		return nil, bad
	}
	for k := range c {
		switch k {
		case "protocol", "mode", "runId", "view", "route", "method", "data", "canaryCase":
		default:
			return nil, bad
		}
	}
	if len(c) < 6 || len(c) > 8 {
		return nil, bad
	}
	for _, k := range []string{"protocol", "mode", "runId", "view", "route", "method"} {
		if _, ok := c[k]; !ok {
			return nil, bad
		}
	}
	if string(c["protocol"]) != "1" {
		return nil, bad
	}
	canary := "caa"
	if value, ok := c["canaryCase"]; ok {
		canary = text(value)
		if canary != "caa" && canary != "srv" {
			return nil, bad
		}
	}
	mode, run, view := text(c["mode"]), text(c["runId"]), text(c["view"])
	if (mode != "run" && mode != "recover") || !match("^[a-z0-9]{8,32}$", run) || len([]rune(view)) == 0 || len([]rune(view)) > 256 || !clean(view) {
		return nil, bad
	}
	route, method := text(c["route"]), text(c["method"])
	m := regexp.MustCompile(`^/wapi/v2\.14/([A-Za-z0-9_:./-]*)\?([^#]*)$`).FindStringSubmatch(route)
	if len(route) > 4096 || m == nil || strings.Contains(m[1], "..") {
		return nil, bad
	}
	q := map[string]string{}
	for _, pair := range strings.Split(m[2], "&") {
		if pair == "" {
			continue
		}
		kv := strings.SplitN(pair, "=", 2)
		k, e := url.QueryUnescape(kv[0])
		if e != nil {
			return nil, bad
		}
		v := ""
		if len(kv) == 2 {
			v, e = url.QueryUnescape(kv[1])
		}
		if e != nil || !utf8.ValidString(k) || !utf8.ValidString(v) || !clean(k+v) {
			return nil, bad
		}
		if _, ok := q[k]; ok {
			return nil, bad
		}
		q[k] = v
	}
	_, present := c["data"]
	p := m[1]
	if method == "GET" && !present {
		if p == "" && reflect.DeepEqual(q, map[string]string{"_schema": "1", "_schema_version": "2"}) {
			return c, nil
		}
		if p == "view" && reflect.DeepEqual(q, map[string]string{"_max_results": "16", "_return_fields": "name"}) {
			return c, nil
		}
	}
	kind := strings.Split(p, "/")[0]
	fields := map[string]string{"zone_auth": "fqdn,view,comment,disable", "record:caa": "name,view,comment,disable,ca_flag,ca_tag,ca_value"}
	if canary == "srv" {
		fields = map[string]string{"zone_auth": "fqdn,view,comment,disable", "record:a": "name,view,comment,ipv4addr", "record:srv": "name,view,comment,target,port,priority,weight"}
	}
	if fields[kind] == "" {
		return nil, bad
	}
	ref := strings.Contains(p, "/")
	if ref && !match("^"+regexp.QuoteMeta(kind)+`/[A-Za-z0-9_:./-]+$`, p) {
		return nil, bad
	}
	if method == "DELETE" && ref && len(q) == 0 && !present {
		return c, nil
	}
	zone := "wapi-qa-" + run + ".invalid"
	key, name := "fqdn", zone
	if kind == "record:caa" {
		key, name = "name", "owner-policy."+zone
	} else if kind == "record:a" {
		key, name = "name", "alpha."+zone
	} else if kind == "record:srv" {
		key, name = "name", "_wapi._tcp.service."+zone
	}
	owner := "wapi-lab-owner:" + run
	if method == "GET" && !present {
		refFields := fields[kind]
		if kind == "record:a" {
			refFields += ",ttl,use_ttl"
		}
		if ref && (reflect.DeepEqual(q, map[string]string{"_return_fields": fields[kind]}) || reflect.DeepEqual(q, map[string]string{"_return_fields": refFields})) {
			return c, nil
		}
		expected := map[string]string{key: name, "view": view, "_max_results": "16", "_return_fields": fields[kind]}
		if !ref && reflect.DeepEqual(q, expected) {
			return c, nil
		}
		expected["comment"] = owner
		if !ref && reflect.DeepEqual(q, expected) {
			return c, nil
		}
	}
	if method == "PUT" && mode == "run" && canary == "srv" && kind == "record:srv" && ref && len(q) == 0 && present {
		data, e := object(c["data"])
		if e == nil && len(data) == 1 && string(data["port"]) == "9443" {
			return c, nil
		}
		return nil, bad
	}
	if method == "POST" && mode == "run" && !ref && len(q) == 0 && present {
		data, e := object(c["data"])
		if e != nil {
			return nil, bad
		}
		expected := map[string]string{key: name, "view": view, "comment": owner}
		n := 4
		if kind == "record:caa" {
			n = 7
			expected["ca_tag"] = "issue"
			expected["ca_value"] = ";"
		} else if kind == "record:a" {
			expected["ipv4addr"] = "192.0.2.10"
		} else if kind == "record:srv" {
			n = 7
			expected["target"] = "alpha." + zone
		}
		if len(data) != n {
			return nil, bad
		}
		if (kind == "zone_auth" || kind == "record:caa") && string(data["disable"]) != "true" {
			return nil, bad
		}
		for k, v := range expected {
			var s string
			if json.Unmarshal(data[k], &s) != nil || s != v {
				return nil, bad
			}
		}
		if kind == "record:caa" && string(data["ca_flag"]) != "0" {
			return nil, bad
		}
		if kind == "record:srv" && (string(data["port"]) != "8443" || string(data["priority"]) != "10" || string(data["weight"]) != "20") {
			return nil, bad
		}
		return c, nil
	}
	return nil, bad
}
func run() error {
	raw, err := io.ReadAll(io.LimitReader(os.Stdin, 16385))
	if err != nil || len(raw) > 16384 || !utf8.Valid(raw) {
		return fmt.Errorf("invalid")
	}
	c, err := validate(raw)
	if err != nil {
		return err
	}
	user, password := os.Getenv("WAPI_USERNAME"), os.Getenv("WAPI_PASSWORD")
	for _, s := range []string{user, password} {
		if len(s) == 0 || len(s) >= 4096 || !clean(s) {
			return fmt.Errorf("invalid")
		}
	}
	if strings.Contains(user, ":") {
		return fmt.Errorf("invalid")
	}
	insecure := os.Getenv("WAPI_ALLOW_INSECURE_TLS")
	if insecure != "" && insecure != "0" && insecure != "1" {
		return fmt.Errorf("invalid")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
	defer cancel()
	tr := &http.Transport{Proxy: nil, DisableKeepAlives: true, DisableCompression: true, TLSClientConfig: &tls.Config{InsecureSkipVerify: insecure == "1"}}
	defer tr.CloseIdleConnections()
	client := &http.Client{Transport: tr, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	var body io.Reader
	if b, ok := c["data"]; ok {
		body = bytes.NewReader(b)
	}
	req, err := http.NewRequestWithContext(ctx, text(c["method"]), "https://10.113.21.86"+text(c["route"]), body)
	if err != nil {
		return err
	}
	req.SetBasicAuth(user, password)
	req.Header.Set("Content-Type", "application/json")
	resp, err := client.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	payload, err := io.ReadAll(io.LimitReader(resp.Body, 1048577))
	if err != nil || len(payload) > 1048576 || !utf8.Valid(payload) {
		return fmt.Errorf("invalid")
	}
	return json.NewEncoder(os.Stdout).Encode(struct {
		StatusCode int    `json:"statusCode"`
		Body       string `json:"body"`
	}{resp.StatusCode, string(payload)})
}
func main() {
	if run() != nil {
		os.Exit(1)
	}
}
