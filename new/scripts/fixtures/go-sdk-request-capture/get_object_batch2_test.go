package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"testing"

	ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

// Reuse metadata capture/counters only. The original canned record:a bytes are
// discarded; this override returns one fixed synthetic name for this case.
// Neither requestor has an HTTP client or transport, and no Logout is called.
type batch2Requestor struct{ *captureRequestor }

func (r *batch2Requestor) SendRequest(req *http.Request) ([]byte, error) {
	if _, err := r.captureRequestor.SendRequest(req); err != nil {
		return nil, err
	}
	return []byte(`[{"name":"batch2.capture.invalid"}]`), nil
}

func TestConnectorGetObjectBatch2Capture(t *testing.T) {
	requestor := &batch2Requestor{&captureRequestor{t: t}}
	conn, err := ibclient.NewConnector(
		ibclient.HostConfig{Scheme: "https", Host: "sdk-capture.invalid", Version: "2.13.7", Port: "443"},
		ibclient.AuthConfig{}, ibclient.NewTransportConfig("true", 30, 10),
		&ibclient.WapiRequestBuilder{}, requestor)
	if err != nil || requestor.initCalls != 1 || requestor.sendCalls != 0 {
		t.Fatal("constructor invariant failed")
	}
	constructorCalls := requestor.sendCalls
	var result []map[string]interface{}
	// Exact authored objectType, not the hyphenated documentation slug.
	err = conn.GetObject(&wapiObject{objectType: "ad_auth_service", returnFields: []string{"name"}},
		"", ibclient.NewQueryParams(false, map[string]string{"_max_results": "25"}), &result)
	if err != nil || requestor.sendCalls != 1 || len(result) != 1 {
		t.Fatal("GetObject invariant failed")
	}
	matches := len(result[0]) == 1 && result[0]["name"] == "batch2.capture.invalid"
	if !matches {
		t.Fatal("decoded fixture mismatch")
	}
	output, err := json.Marshal(map[string]interface{}{
		"capture": requestor.capture, "requestorInitCalls": requestor.initCalls,
		"constructorRequestorCalls": constructorCalls, "requestorSendCalls": requestor.sendCalls,
		"decodedFixtureElements": len(result), "decodedFixtureMatches": matches,
		"HTTPRequestsSent": 0, "mode": "GetObject/in-memory-requestor/batch2",
	})
	if err != nil {
		t.Fatal("metadata encoding failed")
	}
	fmt.Printf("SDK_BATCH2_CAPTURE %s\n", output)
}
