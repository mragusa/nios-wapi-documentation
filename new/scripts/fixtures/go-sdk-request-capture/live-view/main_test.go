package main

import (
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"sync/atomic"
	"testing"
	"time"
)

func credentials(t *testing.T) string {
	t.Helper()
	b := make([]byte, 24)
	if _, err := rand.Read(b); err != nil {
		t.Fatal("random")
	}
	return hex.EncodeToString(b)
}
func TestBoundedSDK(t *testing.T) {
	for _, mode := range []string{"ok", "redirect", "big", "status", "wrong", "json", "empty", "timeout"} {
		t.Run(mode, func(t *testing.T) {
			user, pass := credentials(t), credentials(t)
			var wire atomic.Int64
			server := httptest.NewTLSServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				wire.Add(1)
				u, p, ok := r.BasicAuth()
				if !ok || u != user || p != pass || r.Method != "GET" || r.URL.Path != "/wapi/v2.14/view" ||
					r.URL.Query().Encode() != "_max_results=2&_return_fields=name&name=default" || r.ContentLength != 0 {
					t.Error("request contract")
				}
				switch mode {
				case "redirect":
					w.Header().Set("Location", "/elsewhere")
					w.WriteHeader(302)
				case "big":
					fmt.Fprint(w, strings.Repeat("x", 1024*1024+1))
				case "status":
					w.WriteHeader(403)
				case "wrong":
					fmt.Fprint(w, `[{"name":"other"}]`)
				case "json":
					fmt.Fprint(w, pass)
				case "empty":
					fmt.Fprint(w, `[]`)
				case "timeout":
					time.Sleep(50 * time.Millisecond)
					fmt.Fprint(w, `[]`)
				default:
					fmt.Fprint(w, `[{"name":"default","_ref":"view/ref"}]`)
				}
			}))
			defer func() {
				server.Close()
				if wire.Load() > 1 {
					t.Error("more than one HTTP request")
				}
			}()
			u, _ := url.Parse(server.URL)
			c := config{host: u.Hostname(), port: u.Port(), username: user, password: pass, view: "default"}
			client := server.Client()
			client.CheckRedirect = func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }
			if mode == "timeout" {
				client.Timeout = 10 * time.Millisecond
			}
			s := execute(c, client)
			observed := wire.Load()
			if s.InitCalls != 1 || s.ConstructorCalls != 0 || s.NetworkRequests != 1 || observed > 1 || (mode != "timeout" && observed != 1) {
				t.Fatalf("counts: %+v wire=%d", s, observed)
			}
			if mode == "ok" {
				if s.Code != "ok" || s.Count != 1 || s.LogicalAttempts != 1 {
					t.Fatal("decode")
				}
			} else if s.Code != "rejected" {
				t.Fatal("accepted")
			}
			if s.LogicalAttempts > 1 && s.BlockedAttempts != s.LogicalAttempts-1 {
				t.Fatal("retry guard")
			}
		})
	}
}
func TestConfigurationAndTransport(t *testing.T) {
	env := map[string]string{"WAPI_HOST": "10.113.21.86", "WAPI_USERNAME": credentials(t), "WAPI_PASSWORD": credentials(t)}
	get := func(k string) string { return env[k] }
	c, err := configuration(get)
	if err != nil || c.insecure || c.host+":"+c.port != target {
		t.Fatal("default")
	}
	tr := transport(c).Transport.(*http.Transport)
	if tr.Proxy != nil || tr.TLSClientConfig.InsecureSkipVerify || !tr.DisableCompression || !tr.DisableKeepAlives || tr.MaxResponseHeaderBytes != 65536 {
		t.Fatal("transport")
	}
	env["WAPI_ALLOW_INSECURE_TLS"] = "1"
	c, err = configuration(get)
	if err != nil || !c.insecure {
		t.Fatal("explicit")
	}
	env["WAPI_PASSWORD"] += "\n"
	if _, err = configuration(get); err == nil {
		t.Fatal("bad config")
	}
}

func TestConfigurationRejectsUnsafeInputs(t *testing.T) {
	base := map[string]string{"WAPI_HOST": "10.113.21.86", "WAPI_USERNAME": credentials(t), "WAPI_PASSWORD": credentials(t)}
	for _, entry := range [][2]string{{"WAPI_HOST", ""}, {"WAPI_HOST", "127.0.0.1"}, {"WAPI_VERSION", "v2.14"}, {"WAPI_LAB_VIEW", strings.Repeat("é", 129)}} {
		env := map[string]string{}
		for k, v := range base {
			env[k] = v
		}
		env[entry[0]] = entry[1]
		if _, err := configuration(func(k string) string { return env[k] }); err == nil {
			t.Fatal("unsafe configuration")
		}
	}
	for _, key := range []string{"WAPI_USERNAME", "WAPI_PASSWORD", "WAPI_LAB_VIEW"} {
		for _, control := range []string{"\x00", "\t", "\x7f"} {
			if _, err := configuration(func(k string) string {
				if k == key {
					return credentials(t) + control
				}
				return base[k]
			}); err == nil {
				t.Fatal("control accepted")
			}
		}
	}
	for _, flag := range []string{"", "0", "1"} {
		c, err := configuration(func(k string) string {
			if k == "WAPI_ALLOW_INSECURE_TLS" {
				return flag
			}
			return base[k]
		})
		if err != nil || c.insecure != (flag == "1") {
			t.Fatal("TLS flag")
		}
	}
	r := &boundedRequestor{result: &summary{}}
	if _, err := r.SendRequest(nil); err == nil || r.result.NetworkRequests != 0 {
		t.Fatal("nil guard")
	}
}

func TestVerifiedTLSRejectsUntrustedLoopback(t *testing.T) {
	server := httptest.NewTLSServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		t.Error("untrusted TLS reached handler")
	}))
	defer server.Close()
	u, _ := url.Parse(server.URL)
	c := config{host: u.Hostname(), port: u.Port(), username: credentials(t), password: credentials(t), view: "default"}
	s := execute(c, transport(c))
	if s.Code != "rejected" || s.NetworkRequests != 1 || s.LogicalAttempts != 2 || s.BlockedAttempts != 1 {
		t.Fatal("TLS guard")
	}
}
