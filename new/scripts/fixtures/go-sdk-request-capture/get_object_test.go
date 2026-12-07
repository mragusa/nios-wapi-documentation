package main

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"sort"
	"testing"

	ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

// No HTTP client or transport exists: SendRequest consumes metadata in memory.
type captureRequestor struct {
	t                    *testing.T
	initCalls, sendCalls int
	capture              map[string]interface{}
}

func (r *captureRequestor) Init(ibclient.AuthConfig, ibclient.TransportConfig) {
	r.initCalls++
}

func (r *captureRequestor) SendRequest(req *http.Request) ([]byte, error) {
	r.sendCalls++
	if r.sendCalls != 1 {
		r.t.Fatal("unexpected additional SDK request")
	}
	headers := make([]string, 0, len(req.Header))
	for name := range req.Header {
		headers = append(headers, name)
	}
	sort.Strings(headers)
	var count int64
	if req.Body != nil {
		var err error
		count, err = io.Copy(io.Discard, req.Body)
		closeErr := req.Body.Close()
		if err != nil || closeErr != nil {
			r.t.Fatal("request body read failed")
		}
	}
	r.capture = map[string]interface{}{
		"method": req.Method, "scheme": req.URL.Scheme, "path": req.URL.Path,
		"rawQuery": req.URL.RawQuery, "query": req.URL.Query(), "headerNames": headers,
		"bodyPresent": req.Body != nil, "contentLength": req.ContentLength,
		"bodyBytes": count, "userinfoPresent": req.URL.User != nil,
	}
	return []byte(`[{"ipv4addr":"192.0.2.25","name":"capture.test.invalid","view":"default"}]`), nil
}

func TestConnectorGetObjectCapture(t *testing.T) {
	requestor := &captureRequestor{t: t}
	conn, err := ibclient.NewConnector(
		ibclient.HostConfig{Scheme: "https", Host: "sdk-capture.invalid", Version: "2.13.7", Port: "443"},
		ibclient.AuthConfig{}, ibclient.NewTransportConfig("true", 30, 10),
		&ibclient.WapiRequestBuilder{}, requestor)
	if err != nil || requestor.initCalls != 1 || requestor.sendCalls != 0 {
		t.Fatal("constructor invariant failed")
	}
	constructorCalls := requestor.sendCalls
	var result []map[string]interface{}
	err = conn.GetObject(&wapiObject{objectType: "record:a", returnFields: []string{"ipv4addr", "name", "view"}},
		"", ibclient.NewQueryParams(false, map[string]string{"_max_results": "25"}), &result)
	if err != nil || requestor.sendCalls != 1 || len(result) != 1 {
		t.Fatal("GetObject invariant failed")
	}
	matches := len(result[0]) == 3 && result[0]["ipv4addr"] == "192.0.2.25" &&
		result[0]["name"] == "capture.test.invalid" && result[0]["view"] == "default"
	if !matches {
		t.Fatal("decoded fixture mismatch")
	}
	output, err := json.Marshal(map[string]interface{}{
		"capture": requestor.capture, "requestorInitCalls": requestor.initCalls,
		"constructorRequestorCalls": constructorCalls, "requestorSendCalls": requestor.sendCalls,
		"decodedFixtureElements": len(result), "decodedFixtureMatches": matches,
		"HTTPRequestsSent": 0, "mode": "GetObject/in-memory-requestor",
	})
	if err != nil {
		t.Fatal("metadata encoding failed")
	}
	fmt.Printf("SDK_METHOD_CAPTURE %s\n", output)
}
