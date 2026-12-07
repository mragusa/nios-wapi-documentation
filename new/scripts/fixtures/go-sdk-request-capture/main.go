// This fixture builds a request only. It never creates a connector or transport.
package main

import (
	"encoding/json"
	"io"
	"os"
	"sort"

	ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

type wapiObject struct {
	objectType   string
	returnFields []string
	eaSearch     ibclient.EASearch
	payload      map[string]interface{}
}

func (obj *wapiObject) ObjectType() string              { return obj.objectType }
func (obj *wapiObject) ReturnFields() []string          { return obj.returnFields }
func (obj *wapiObject) EaSearch() ibclient.EASearch     { return obj.eaSearch }
func (obj *wapiObject) SetReturnFields(fields []string) { obj.returnFields = fields }
func (obj *wapiObject) MarshalJSON() ([]byte, error)    { return json.Marshal(obj.payload) }

func main() {
	builder := &ibclient.WapiRequestBuilder{}
	builder.Init(ibclient.HostConfig{
		Scheme: "https", Host: "sdk-capture.invalid", Version: "2.13.7", Port: "443",
	}, ibclient.AuthConfig{})
	object := &wapiObject{objectType: "record:a", returnFields: []string{"ipv4addr", "name", "view"}}
	req, err := builder.BuildRequest(ibclient.GET, object, "", ibclient.NewQueryParams(false, map[string]string{"_max_results": "25"}))
	if err != nil {
		os.Exit(1) // Never emit SDK errors/configuration.
	}
	headers := make([]string, 0, len(req.Header))
	for name := range req.Header {
		headers = append(headers, name)
	}
	sort.Strings(headers)
	var bodyBytes int64
	if req.Body != nil {
		bodyBytes, err = io.Copy(io.Discard, req.Body)
		closeErr := req.Body.Close()
		if err != nil || closeErr != nil {
			os.Exit(1)
		}
	}
	err = json.NewEncoder(os.Stdout).Encode(struct {
		Method          string              `json:"method"`
		Scheme          string              `json:"scheme"`
		Path            string              `json:"path"`
		RawQuery        string              `json:"rawQuery"`
		Query           map[string][]string `json:"query"`
		HeaderNames     []string            `json:"headerNames"`
		BodyPresent     bool                `json:"bodyPresent"`
		ContentLength   int64               `json:"contentLength"`
		BodyBytes       int64               `json:"bodyBytes"`
		UserinfoPresent bool                `json:"userinfoPresent"`
	}{req.Method, req.URL.Scheme, req.URL.Path, req.URL.RawQuery, req.URL.Query(), headers, req.Body != nil, req.ContentLength, bodyBytes, req.URL.User != nil})
	if err != nil {
		os.Exit(1)
	}
}
