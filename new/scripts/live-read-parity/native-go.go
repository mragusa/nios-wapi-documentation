// Direct net/http transport; deliberately not an Infoblox SDK adoption claim.
package main

import (
	"crypto/tls"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"strings"
	"time"
	"unicode/utf8"
)

const capBytes = 1024 * 1024

func requestSpec(env func(string) string) (*http.Request, bool, error) {
	bad := fmt.Errorf("configuration-rejected")
	if env("WAPI_HOST") != "10.113.21.86" || (env("WAPI_VERSION") != "" && env("WAPI_VERSION") != "2.14") {
		return nil, false, bad
	}
	user, password := env("WAPI_USERNAME"), env("WAPI_PASSWORD")
	view := env("WAPI_LAB_VIEW")
	if view == "" {
		view = "default"
	}
	if user == "" || password == "" || strings.Contains(user, ":") || strings.ContainsAny(user+password, "\r\n\x00") || len(view) > 256 {
		return nil, false, bad
	}
	for _, c := range view {
		if c < 32 || c == 127 {
			return nil, false, bad
		}
	}
	insecure := env("WAPI_ALLOW_INSECURE_TLS")
	if insecure != "" && insecure != "0" && insecure != "1" {
		return nil, false, bad
	}
	route := "/wapi/v2.14/?_schema=1&_schema_version=2"
	switch env("WAPI_READ_INDEX") {
	case "0":
	case "1":
		route = "/wapi/v2.14/view?name=" + url.QueryEscape(view) + "&_max_results=2&_return_fields=name"
	case "2", "3", "4":
		route = "/wapi/v2.14/view?name=" + url.QueryEscape(view) + "&_max_results=2&_return_fields=name,is_default"
		if env("WAPI_READ_INDEX") == "3" {
			route += "&is_default=true"
		} else if env("WAPI_READ_INDEX") == "4" {
			route += "&is_default=false"
		}
	case "5":
		route = "/wapi/v2.14/view?name=" + url.QueryEscape(view) + "&_max_results=2&_return_fields=name,max_cache_ttl,use_max_cache_ttl"
	case "6":
		route = "/wapi/v2.14/networkview?is_default=true&_max_results=2&_return_fields=is_default"
	case "7":
		route = "/wapi/v2.14/networkview?is_default=true&_max_results=2&_return_fields=is_default,associated_dns_views"
	default:
		return nil, false, bad
	}
	req, err := http.NewRequest(http.MethodGet, "https://10.113.21.86"+route, nil)
	if err != nil {
		return nil, false, bad
	}
	req.SetBasicAuth(user, password)
	return req, insecure == "1", nil
}

func fetch(client *http.Client, req *http.Request) ([]byte, int, error) {
	response, err := client.Do(req)
	if err != nil {
		return nil, 0, fmt.Errorf("transport-failed")
	}
	defer response.Body.Close()
	if response.StatusCode != 200 {
		return nil, response.StatusCode, nil
	}
	body, err := io.ReadAll(io.LimitReader(response.Body, capBytes+1))
	if err != nil || len(body) > capBytes {
		return nil, 0, fmt.Errorf("body-rejected")
	}
	return body, response.StatusCode, nil
}

func main() {
	req, insecure, err := requestSpec(os.Getenv)
	if err != nil {
		os.Exit(1)
	}
	transport := &http.Transport{
		Proxy: nil, DisableKeepAlives: true, DisableCompression: true,
		TLSClientConfig:     &tls.Config{MinVersion: tls.VersionTLS12, InsecureSkipVerify: insecure}, // scoped fixed-target exception
		TLSHandshakeTimeout: 15 * time.Second, ResponseHeaderTimeout: 15 * time.Second,
		MaxResponseHeaderBytes: 65536,
	}
	defer transport.CloseIdleConnections()
	client := &http.Client{Transport: transport, Timeout: 15 * time.Second,
		CheckRedirect: func(_ *http.Request, _ []*http.Request) error { return http.ErrUseLastResponse }}
	body, status, err := fetch(client, req)
	if err != nil {
		os.Exit(1)
	}
	index := os.Getenv("WAPI_READ_INDEX")
	if status == 200 && (index == "2" || index == "3" || index == "4" || index == "5" || index == "6" || index == "7") {
		view := os.Getenv("WAPI_LAB_VIEW")
		if view == "" {
			view = "default"
		}
		var value any
		if !utf8.Valid(body) || json.Unmarshal(body, &value) != nil {
			os.Exit(1)
		}
		rows, ok := value.([]any)
		if !ok || len(rows) > 1 || ((index == "2" || index == "5" || index == "6" || index == "7") && len(rows) != 1) {
			os.Exit(1)
		}
		for _, item := range rows {
			row, ok := item.(map[string]any)
			if !ok {
				os.Exit(1)
			}
			if index == "7" {
				flag, ok := row["is_default"].(bool)
				labels, arrayOK := row["associated_dns_views"].([]any)
				if !ok || !flag || !arrayOK {
					os.Exit(1)
				}
				for _, label := range labels {
					if _, ok := label.(string); !ok {
						os.Exit(1)
					}
				}
				for key := range row {
					if key != "is_default" && key != "associated_dns_views" && key != "_ref" {
						os.Exit(1)
					}
				}
				continue
			}
			if index == "6" {
				flag, ok := row["is_default"].(bool)
				if !ok || !flag {
					os.Exit(1)
				}
				for key := range row {
					if key != "is_default" && key != "_ref" {
						os.Exit(1)
					}
				}
				continue
			}
			name, nameOK := row["name"].(string)
			if index == "5" {
				ttl, numberOK := row["max_cache_ttl"].(float64)
				_, boolOK := row["use_max_cache_ttl"].(bool)
				if !nameOK || name != view || !boolOK || !numberOK || !(ttl >= 0 && ttl <= 4294967295) || ttl != float64(uint32(ttl)) {
					os.Exit(1)
				}
				for key := range row {
					if key != "name" && key != "max_cache_ttl" && key != "use_max_cache_ttl" && key != "_ref" {
						os.Exit(1)
					}
				}
				continue
			}
			flag, boolOK := row["is_default"].(bool)
			if !nameOK || name != view || !boolOK || (index != "2" && flag != (index == "3")) {
				os.Exit(1)
			}
			for key := range row {
				if key != "name" && key != "is_default" && key != "_ref" {
					os.Exit(1)
				}
			}
		}
	}
	os.Stdout.Write(body)
	fmt.Printf("\n%d", status)
}
