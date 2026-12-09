// A bounded custom requestor, not the SDK stock HTTP requestor.
package main

import (
	"crypto/tls"
	"encoding/json"
	"errors"
	"io"
	"log"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"
	"time"

	ib "github.com/infobloxopen/infoblox-go-client/v2"
)

const target = "10.113.21.86:443"

type viewObject struct{}

func (*viewObject) ObjectType() string           { return "view" }
func (*viewObject) ReturnFields() []string       { return []string{"name"} }
func (*viewObject) SetReturnFields([]string)     {}
func (*viewObject) EaSearch() ib.EASearch        { return nil }
func (*viewObject) MarshalJSON() ([]byte, error) { return []byte("{}"), nil }

type config struct {
	host, port, username, password, view string
	insecure                             bool
}
type summary struct {
	Count                   int                 `json:"count"`
	Route                   string              `json:"route"`
	Query                   map[string][]string `json:"query"`
	Method                  string              `json:"method"`
	HTTPStatus              int                 `json:"httpStatus"`
	ConfiguredVersion       string              `json:"configuredVersion"`
	InitCalls               int                 `json:"initCalls"`
	ConstructorCalls        int                 `json:"constructorCalls"`
	LogicalAttempts         int                 `json:"logicalAttempts"`
	NetworkRequests         int                 `json:"networkRequests"`
	BlockedAttempts         int                 `json:"blockedAttempts"`
	StockRequestorExercised bool                `json:"stockRequestorExercised"`
	CannedResponse          bool                `json:"cannedResponse"`
	Code                    string              `json:"code"`
}
type boundedRequestor struct {
	cfg    config
	client *http.Client
	result *summary
}

func (r *boundedRequestor) Init(ib.AuthConfig, ib.TransportConfig) { r.result.InitCalls++ }
func fail() error                                                  { return errors.New("request_rejected") }
func (r *boundedRequestor) SendRequest(req *http.Request) ([]byte, error) {
	s := r.result
	s.LogicalAttempts++
	if s.LogicalAttempts != 1 {
		s.BlockedAttempts++
		return nil, fail()
	}
	if req == nil || req.URL == nil {
		return nil, fail()
	}
	want := url.Values{"name": {r.cfg.view}, "_max_results": {"2"}, "_return_fields": {"name"}}
	u, p, auth := req.BasicAuth()
	if req.Method != "GET" || req.URL.Scheme != "https" || req.URL.Host != r.cfg.host+":"+r.cfg.port ||
		req.URL.Path != "/wapi/v2.14/view" || req.URL.RawPath != "" || req.URL.User != nil ||
		req.URL.Fragment != "" || req.URL.Opaque != "" || req.URL.ForceQuery || req.Host != req.URL.Host ||
		req.URL.Query().Encode() != want.Encode() || req.URL.RawQuery != want.Encode() ||
		(req.Body != nil && req.Body != http.NoBody) || req.ContentLength != 0 || !auth || u != r.cfg.username || p != r.cfg.password {
		return nil, fail()
	}
	s.NetworkRequests++
	resp, err := r.client.Do(req)
	if err != nil {
		return nil, fail()
	}
	defer resp.Body.Close()
	s.HTTPStatus = resp.StatusCode
	body, err := io.ReadAll(io.LimitReader(resp.Body, 1024*1024+1))
	if err != nil || len(body) > 1024*1024 || resp.StatusCode != 200 {
		return nil, fail()
	}
	return body, nil
}
func transport(c config) *http.Client {
	return &http.Client{Timeout: 15 * time.Second, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse },
		Transport: &http.Transport{Proxy: nil, DisableKeepAlives: true, DisableCompression: true, MaxResponseHeaderBytes: 64 * 1024,
			TLSClientConfig: &tls.Config{MinVersion: tls.VersionTLS12, InsecureSkipVerify: c.insecure}}}
}
func configuration(get func(string) string) (config, error) {
	c := config{host: get("WAPI_HOST"), port: "443", username: get("WAPI_USERNAME"), password: get("WAPI_PASSWORD"), view: get("WAPI_LAB_VIEW")}
	if c.host != "10.113.21.86" || (get("WAPI_VERSION") != "" && get("WAPI_VERSION") != "2.14") {
		return c, fail()
	}
	if c.view == "" {
		c.view = "default"
	}
	flag := get("WAPI_ALLOW_INSECURE_TLS")
	if flag != "" && flag != "0" && flag != "1" {
		return c, fail()
	}
	c.insecure = flag == "1" && c.host+":"+c.port == target
	if c.username == "" || c.password == "" || strings.Contains(c.username, ":") || controls(c.username) || controls(c.password) || controls(c.view) || len(c.view) > 256 {
		return c, fail()
	}
	return c, nil
}
func controls(s string) bool {
	for _, r := range s {
		if r < 32 || r == 127 {
			return true
		}
	}
	return false
}
func execute(c config, client *http.Client) summary {
	// The pinned SDK logs response bodies on decode errors. Suppress all SDK logs.
	log.SetOutput(io.Discard)
	s := summary{Route: "/wapi/v2.14/view", Method: "GET", ConfiguredVersion: "2.14", Query: map[string][]string{"name": {c.view}, "_max_results": {"2"}, "_return_fields": {"name"}}, Code: "rejected"}
	r := &boundedRequestor{cfg: c, client: client, result: &s}
	conn, err := ib.NewConnector(ib.HostConfig{Scheme: "https", Host: c.host, Port: c.port, Version: "2.14"}, ib.AuthConfig{Username: c.username, Password: c.password}, ib.NewTransportConfig(strconv.FormatBool(!c.insecure), 15, 1), &ib.WapiRequestBuilder{}, r)
	s.ConstructorCalls = r.result.LogicalAttempts
	if err != nil || s.InitCalls != 1 || s.ConstructorCalls != 0 {
		return s
	}
	var rows []map[string]interface{}
	err = conn.GetObject(&viewObject{}, "", ib.NewQueryParams(false, map[string]string{"name": c.view, "_max_results": "2"}), &rows)
	if err != nil || s.LogicalAttempts != 1 || s.NetworkRequests != 1 || len(rows) != 1 {
		return s
	}
	row := rows[0]
	if row["name"] != c.view || len(row) < 1 || len(row) > 2 {
		return s
	}
	for k, v := range row {
		if k != "name" && k != "_ref" {
			return s
		}
		if _, ok := v.(string); !ok {
			return s
		}
	}
	s.Count = 1
	s.Code = "ok"
	return s
}
func main() {
	if len(os.Args) != 1 {
		os.Exit(1)
	}
	c, err := configuration(os.Getenv)
	if err != nil {
		os.Exit(1)
	}
	s := execute(c, transport(c))
	json.NewEncoder(os.Stdout).Encode(s)
	if s.Code != "ok" {
		os.Exit(1)
	}
}
