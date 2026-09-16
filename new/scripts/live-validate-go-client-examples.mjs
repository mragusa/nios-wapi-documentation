import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const requiredEnv = ["WAPI_HOST", "WAPI_USERNAME", "WAPI_PASSWORD"];
const missing = requiredEnv.filter((name) => !process.env[name]);
if (missing.length) {
  console.error(`Set ${missing.join(", ")} to run live Go-client example validation.`);
  process.exit(1);
}

const root = path.resolve(new URL("..", import.meta.url).pathname);
const workRoot = fs.mkdtempSync(path.join(os.tmpdir(), "wapi-go-client-live-"));
const goVersion = (process.env.WAPI_VERSION || "2.13.7").replace(/^v/i, "");
const sslVerify = process.env.WAPI_SSL_VERIFY || (process.env.WAPI_ALLOW_INSECURE_TLS === "1" ? "false" : "true");

if (sslVerify === "false") {
  console.warn("Warning: TLS certificate verification is disabled for this lab validation run.");
}

function redact(value) {
  let text = String(value || "");
  for (const secret of [process.env.WAPI_PASSWORD, process.env.WAPI_USERNAME, process.env.WAPI_HOST]) {
    if (secret) text = text.split(secret).join("<redacted>");
  }
  return text;
}

function run(command, args, options = {}) {
  return spawnSync(command, args, {
    cwd: options.cwd || root,
    encoding: "utf8",
    env: {
      ...process.env,
      WAPI_VERSION: goVersion,
      WAPI_SSL_VERIFY: sslVerify
    },
    timeout: options.timeout || 300000,
    maxBuffer: 1024 * 1024 * 20
  });
}

function fail(message, result) {
  console.error(message);
  if (result) {
    const output = [result.stdout, result.stderr].filter(Boolean).join("\n").trim();
    if (output) console.error(redact(output));
  }
  console.error(`Temporary work directory retained for debugging: ${workRoot}`);
  process.exit(1);
}

if (run("go", ["version"], { timeout: 30000 }).status !== 0) {
  fail("go is required for live Go-client example validation.");
}

fs.writeFileSync(path.join(workRoot, "go.mod"), `module live_go_client_examples

go 1.25.8

require github.com/infobloxopen/infoblox-go-client/v2 v2.12.0
`, "utf8");

fs.writeFileSync(path.join(workRoot, "main.go"), `package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

type wapiObject struct {
    objectType   string
    returnFields []string
    eaSearch     ibclient.EASearch
    payload      map[string]interface{}
}

func (obj *wapiObject) ObjectType() string { return obj.objectType }
func (obj *wapiObject) ReturnFields() []string { return obj.returnFields }
func (obj *wapiObject) EaSearch() ibclient.EASearch { return obj.eaSearch }
func (obj *wapiObject) SetReturnFields(fields []string) { obj.returnFields = fields }
func (obj *wapiObject) MarshalJSON() ([]byte, error) { return json.Marshal(obj.payload) }

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" {
        return value
    }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{Scheme: envDefault("WAPI_SCHEME", "https"), Host: os.Getenv("WAPI_HOST"), Version: envDefault("WAPI_VERSION", "2.13.7"), Port: envDefault("WAPI_PORT", "443")}
    authConfig := ibclient.AuthConfig{Username: os.Getenv("WAPI_USERNAME"), Password: os.Getenv("WAPI_PASSWORD")}
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}

func runReadProbe(conn *ibclient.Connector, label string, objectType string, fields []string) error {
    object := &wapiObject{objectType: objectType, returnFields: fields}
    query := ibclient.NewQueryParams(false, map[string]string{"_max_results": "1"})
    var result []map[string]interface{}
    if err := conn.GetObject(object, "", query, &result); err != nil {
        return fmt.Errorf("%s: %w", label, err)
    }
    fmt.Printf("PASS %s: %s read returned %d item(s)\\n", label, objectType, len(result))
    return nil
}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    probes := []struct {
        label      string
        objectType string
        fields     []string
    }{
        {"Generic object read", "grid", []string{"name"}},
        {"Generic object read", "networkview", []string{"name"}},
        {"Generated record search", "record:a", []string{"name", "ipv4addr", "view"}},
        {"Inventory search", "member", []string{"host_name", "platform"}},
    }

    failures := 0
    for _, probe := range probes {
        if err := runReadProbe(conn, probe.label, probe.objectType, probe.fields); err != nil {
            failures += 1
            fmt.Printf("FAIL %s\\n", err)
        }
    }
    if failures > 0 {
        panic(fmt.Sprintf("live Go-client validation failed: %d probe(s)", failures))
    }
    fmt.Println("Live Go-client example validation complete: 4 passed, 0 failed.")
}
`, "utf8");

const tidy = run("go", ["mod", "tidy"], { cwd: workRoot, timeout: 300000 });
if (tidy.status !== 0) fail("go mod tidy failed.", tidy);

const live = run("go", ["run", "."], { cwd: workRoot, timeout: 300000 });
if (live.status !== 0) fail("Live Go-client example validation failed.", live);

const output = [live.stdout, live.stderr].filter(Boolean).join("\n").trim();
if (output) console.log(redact(output));

fs.rmSync(workRoot, { recursive: true, force: true });
