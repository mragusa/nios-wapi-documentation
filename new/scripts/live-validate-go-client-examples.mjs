import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

export const GO_CLIENT_MODULE = "github.com/infobloxopen/infoblox-go-client/v2";
export const GO_CLIENT_VERSION = "v2.12.0";
export const DEFAULT_WAPI_VERSION = "2.13.7";
export const EVENT_PREFIX = "__WAPI_GO_CLIENT_EVENT__";
export const EXIT_CODES = Object.freeze({
  ok: 0,
  validationFailed: 1,
  invalidConfig: 2,
  unauthorizedMutation: 3,
  cleanupFailed: 5
});

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const repoRoot = path.resolve(root, "..");

export function parseArgs(argv = []) {
  const parsed = { dryRun: false, mutate: false, recover: undefined, help: false };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--dry-run") parsed.dryRun = true;
    else if (arg === "--mutate") parsed.mutate = true;
    else if (arg === "--recover") {
      parsed.recover = argv[index + 1];
      index += 1;
    } else if (arg === "--help" || arg === "-h") parsed.help = true;
    else throw Object.assign(new Error(`Unknown argument: ${arg}`), { exitCode: EXIT_CODES.invalidConfig });
  }
  const modes = [parsed.dryRun, parsed.mutate, Boolean(parsed.recover)].filter(Boolean).length;
  if (modes > 1) throw Object.assign(new Error("Use only one of --dry-run, --mutate, or --recover."), { exitCode: EXIT_CODES.invalidConfig });
  return parsed;
}

export function modeFromArgs(args) {
  if (args.recover) return "recovery";
  if (args.mutate) return "mutation";
  if (args.dryRun) return "dry-run";
  return "read-only";
}

export function normalizeWapiVersion(value = DEFAULT_WAPI_VERSION) {
  return String(value || DEFAULT_WAPI_VERSION).replace(/^v/i, "");
}

function csv(value) {
  return String(value || "").split(",").map((item) => item.trim()).filter(Boolean);
}

function requireEnv(env, names) {
  return names.filter((name) => !String(env[name] || "").trim());
}

function safeIdPart(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "run";
}

export function createRunId(now = new Date(), random = Math.random()) {
  const stamp = now.toISOString().replace(/[-:.TZ]/g, "").slice(0, 14);
  const suffix = Math.floor(random * 0xffffff).toString(16).padStart(6, "0");
  return `${stamp}-${suffix}`;
}

export function validateReadOnlyConfig(env) {
  const missing = requireEnv(env, ["WAPI_HOST", "WAPI_USERNAME", "WAPI_PASSWORD"]);
  if (missing.length) throw Object.assign(new Error(`Set ${missing.join(", ")} to run live Go-client example validation.`), { exitCode: EXIT_CODES.invalidConfig });
}

export function validateMutationConfig(env, mode) {
  validateReadOnlyConfig(env);
  if (env.WAPI_GO_CLIENT_MUTATION !== "1") {
    throw Object.assign(new Error("Mutation validation requires WAPI_GO_CLIENT_MUTATION=1."), { exitCode: EXIT_CODES.unauthorizedMutation });
  }
  const missing = requireEnv(env, [
    "WAPI_GO_CLIENT_TARGET_ID",
    "WAPI_GO_CLIENT_APPROVED_TARGETS",
    "WAPI_GO_CLIENT_APPROVED_HOSTS"
  ]);
  if (mode !== "recovery") missing.push(...requireEnv(env, [
    "WAPI_GO_CLIENT_MUTATION_ZONE",
    "WAPI_GO_CLIENT_MUTATION_VIEW",
    "WAPI_GO_CLIENT_MUTATION_IPV4"
  ]));
  if (missing.length) throw Object.assign(new Error(`Missing mutation configuration: ${[...new Set(missing)].join(", ")}.`), { exitCode: EXIT_CODES.invalidConfig });

  const targetId = env.WAPI_GO_CLIENT_TARGET_ID.trim();
  if (!csv(env.WAPI_GO_CLIENT_APPROVED_TARGETS).includes(targetId)) {
    throw Object.assign(new Error(`Target ${targetId} is not in WAPI_GO_CLIENT_APPROVED_TARGETS.`), { exitCode: EXIT_CODES.unauthorizedMutation });
  }
  const host = env.WAPI_HOST.trim();
  if (!csv(env.WAPI_GO_CLIENT_APPROVED_HOSTS).includes(host)) {
    throw Object.assign(new Error("WAPI_HOST is not in WAPI_GO_CLIENT_APPROVED_HOSTS."), { exitCode: EXIT_CODES.unauthorizedMutation });
  }
  return { targetId, host };
}

export function buildMutationPlan(env, runId) {
  const zone = env.WAPI_GO_CLIENT_MUTATION_ZONE.trim().replace(/^\.+|\.+$/g, "");
  const view = env.WAPI_GO_CLIENT_MUTATION_VIEW.trim();
  const ipv4 = env.WAPI_GO_CLIENT_MUTATION_IPV4.trim();
  const ownerMarker = `wapi-go-client-live-validation:${runId}`;
  const name = `wapi-go-qa-${safeIdPart(runId)}.${zone}`;
  return {
    objectType: "record:a",
    name,
    view,
    zone,
    ipv4addr: ipv4,
    createTtl: 300,
    updateTtl: 600,
    ownerMarker,
    operations: ["ensure_zone", "precheck_absent", "create", "verify_create", "update", "verify_update", "delete", "verify_delete", "cleanup_zone"]
  };
}

export function outputRoot(env) {
  return path.resolve(root, env.WAPI_GO_CLIENT_EVIDENCE_DIR || path.join("test-results", "live-go-client"));
}

export function evidencePaths(env, mode, runId) {
  const base = path.join(outputRoot(env), mode, runId);
  return {
    dir: base,
    json: path.join(base, "result.json"),
    summary: path.join(base, "summary.md"),
    recovery: path.join(base, "recovery.json")
  };
}

export function sanitizeText(value, env) {
  let text = String(value || "");
  for (const secret of [env.WAPI_PASSWORD, env.WAPI_USERNAME, env.WAPI_HOST]) {
    if (secret) text = text.split(secret).join("<redacted>");
  }
  return text;
}

export function parseEvents(output) {
  return String(output || "").split(/\r?\n/).filter((line) => line.startsWith(EVENT_PREFIX)).map((line) => {
    try {
      return JSON.parse(line.slice(EVENT_PREFIX.length));
    } catch {
      return { operation: "event_parse", status: "FAIL", message: "Invalid structured event from Go runner" };
    }
  });
}

export function displayOutput(output) {
  return String(output || "").split(/\r?\n/).filter((line) => line && !line.startsWith(EVENT_PREFIX)).join("\n");
}

export function summarizeEvents(events, processStatus = 0) {
  const cleanupFailed = events.some((event) => event.cleanup === "FAIL" || event.status === "CLEANUP_FAILED");
  const failed = processStatus !== 0 || events.some((event) => event.status === "FAIL");
  if (cleanupFailed) return "CLEANUP_FAILED";
  if (failed) return "FAIL";
  if (events.some((event) => event.status === "SKIP")) return "SKIP";
  return "PASS";
}

export function evidenceDocument({ mode, runId, env, events, plan, status, startedAt, endedAt, exitCode }) {
  return {
    run_id: runId,
    mode,
    status,
    exit_code: exitCode,
    started_at: startedAt,
    ended_at: endedAt,
    duration_ms: new Date(endedAt).getTime() - new Date(startedAt).getTime(),
    target: {
      id: env.WAPI_GO_CLIENT_TARGET_ID || "read-only",
      host_approved: mode === "read-only" ? undefined : csv(env.WAPI_GO_CLIENT_APPROVED_HOSTS).includes(env.WAPI_HOST),
      wapi_version: normalizeWapiVersion(env.WAPI_VERSION),
      tls_verification: env.WAPI_SSL_VERIFY || (env.WAPI_ALLOW_INSECURE_TLS === "1" ? "false" : "true")
    },
    client: { module: GO_CLIENT_MODULE, version: GO_CLIENT_VERSION },
    plan: plan ? {
      object_type: plan.objectType,
      name: plan.name,
      view: plan.view,
      zone: plan.zone,
      operations: plan.operations
    } : undefined,
    events: events.map((event) => ({
      operation: event.operation,
      status: event.status,
      expected: event.expected,
      actual: event.actual,
      verification: event.verification,
      cleanup: event.cleanup,
      duration_ms: event.duration_ms,
      message: event.message
    }))
  };
}

export function summaryMarkdown(evidence) {
  const rows = evidence.events.length
    ? evidence.events.map((event) => `| ${event.operation || "unknown"} | ${event.status || "UNKNOWN"} | ${event.verification || ""} | ${event.cleanup || ""} | ${event.message || ""} |`).join("\n")
    : "| none | NOT_EXECUTED |  |  | No operations were attempted. |";
  return `# Live Go Client Validation Summary

| Field | Value |
| --- | --- |
| Run ID | \`${evidence.run_id}\` |
| Mode | \`${evidence.mode}\` |
| Status | \`${evidence.status}\` |
| Target | \`${evidence.target.id}\` |
| WAPI version | \`${evidence.target.wapi_version}\` |
| Go client | \`${evidence.client.module} ${evidence.client.version}\` |
| Started | ${evidence.started_at} |
| Ended | ${evidence.ended_at} |

## Operations

| Operation | Status | Verification | Cleanup | Message |
| --- | --- | --- | --- | --- |
${rows}
`;
}

function writeEvidence(paths, evidence) {
  fs.mkdirSync(paths.dir, { recursive: true });
  fs.writeFileSync(paths.json, `${JSON.stringify(evidence, null, 2)}\n`, { encoding: "utf8", mode: 0o600 });
  fs.writeFileSync(paths.summary, summaryMarkdown(evidence), { encoding: "utf8", mode: 0o600 });
}

function goMod() {
  return `module live_go_client_examples

go 1.25.8

require ${GO_CLIENT_MODULE} ${GO_CLIENT_VERSION}
`;
}

function goSource() {
  return `package main

import (
    "encoding/json"
    "errors"
    "fmt"
    "os"
    "strings"
    "time"

    ibclient "${GO_CLIENT_MODULE}"
)

const eventPrefix = "${EVENT_PREFIX}"

type event struct {
    Operation string ` + "`json:\"operation\"`" + `
    Status string ` + "`json:\"status\"`" + `
    Expected string ` + "`json:\"expected,omitempty\"`" + `
    Actual string ` + "`json:\"actual,omitempty\"`" + `
    Verification string ` + "`json:\"verification,omitempty\"`" + `
    Cleanup string ` + "`json:\"cleanup,omitempty\"`" + `
    DurationMS int64 ` + "`json:\"duration_ms,omitempty\"`" + `
    Message string ` + "`json:\"message,omitempty\"`" + `
}

type manifest struct {
    RunID string ` + "`json:\"run_id\"`" + `
    TargetID string ` + "`json:\"target_id\"`" + `
    ObjectType string ` + "`json:\"object_type\"`" + `
    ObjectRef string ` + "`json:\"object_ref\"`" + `
    Name string ` + "`json:\"name\"`" + `
    View string ` + "`json:\"view\"`" + `
    OwnerMarker string ` + "`json:\"owner_marker\"`" + `
    CreatedAt string ` + "`json:\"created_at\"`" + `
}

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

func emit(e event) {
    raw, _ := json.Marshal(e)
    fmt.Println(eventPrefix + string(raw))
}

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" { return value }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{Scheme: envDefault("WAPI_SCHEME", "https"), Host: os.Getenv("WAPI_HOST"), Version: envDefault("WAPI_VERSION", "2.13.7"), Port: envDefault("WAPI_PORT", "443")}
    authConfig := ibclient.AuthConfig{Username: os.Getenv("WAPI_USERNAME"), Password: os.Getenv("WAPI_PASSWORD")}
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}

func runReadProbe(conn *ibclient.Connector, label string, objectType string, fields []string) error {
    started := time.Now()
    object := &wapiObject{objectType: objectType, returnFields: fields}
    query := ibclient.NewQueryParams(false, map[string]string{"_max_results": "1"})
    var result []map[string]interface{}
    if err := conn.GetObject(object, "", query, &result); err != nil {
        emit(event{Operation: label, Status: "FAIL", Expected: "bounded read succeeds", Actual: "read failed", DurationMS: time.Since(started).Milliseconds(), Message: err.Error()})
        return fmt.Errorf("%s: %w", label, err)
    }
    fmt.Printf("PASS %s: %s read returned %d item(s)\\n", label, objectType, len(result))
    emit(event{Operation: label, Status: "PASS", Expected: "bounded read succeeds", Actual: fmt.Sprintf("%d item(s)", len(result)), Verification: "PASS", DurationMS: time.Since(started).Milliseconds()})
    return nil
}

func readRecordByRef(conn *ibclient.Connector, ref string) (map[string]interface{}, error) {
    object := &wapiObject{objectType: "record:a", returnFields: []string{"name", "view", "ipv4addr", "comment", "ttl", "use_ttl"}}
    var result map[string]interface{}
    if err := conn.GetObject(object, ref, ibclient.NewQueryParams(false, nil), &result); err != nil { return nil, err }
    return result, nil
}

func searchOwnedRecord(conn *ibclient.Connector, name, view string) ([]map[string]interface{}, error) {
    object := &wapiObject{objectType: "record:a", returnFields: []string{"name", "view", "ipv4addr", "comment", "ttl", "use_ttl"}}
    query := ibclient.NewQueryParams(false, map[string]string{"name": name, "view": view, "_max_results": "2"})
    var result []map[string]interface{}
    if err := conn.GetObject(object, "", query, &result); err != nil {
        if strings.Contains(strings.ToLower(err.Error()), "not found") { return []map[string]interface{}{}, nil }
        return nil, err
    }
    return result, nil
}

func hasOwnership(record map[string]interface{}, name, view, owner string) bool {
    return fmt.Sprint(record["name"]) == name && fmt.Sprint(record["view"]) == view && strings.Contains(fmt.Sprint(record["comment"]), owner)
}

func retryReadByRef(conn *ibclient.Connector, ref string) (map[string]interface{}, error) {
    var last error
    for _, wait := range []time.Duration{0, 500 * time.Millisecond, time.Second, 2 * time.Second} {
        if wait > 0 { time.Sleep(wait) }
        record, err := readRecordByRef(conn, ref)
        if err == nil { return record, nil }
        last = err
    }
    return nil, last
}

func verifyDeleted(conn *ibclient.Connector, ref string) error {
    for _, wait := range []time.Duration{0, 500 * time.Millisecond, time.Second, 2 * time.Second} {
        if wait > 0 { time.Sleep(wait) }
        _, err := readRecordByRef(conn, ref)
        if err != nil && strings.Contains(strings.ToLower(err.Error()), "not found") { return nil }
        if err != nil { return err }
    }
    return errors.New("record still readable after delete")
}

func searchZone(conn *ibclient.Connector, fqdn, view string) ([]map[string]interface{}, error) {
    object := &wapiObject{objectType: "zone_auth", returnFields: []string{"fqdn", "view", "comment"}}
    query := ibclient.NewQueryParams(false, map[string]string{"fqdn": fqdn, "view": view, "_max_results": "2"})
    var result []map[string]interface{}
    if err := conn.GetObject(object, "", query, &result); err != nil {
        if strings.Contains(strings.ToLower(err.Error()), "not found") { return []map[string]interface{}{}, nil }
        return nil, err
    }
    return result, nil
}

func readZoneByRef(conn *ibclient.Connector, ref string) (map[string]interface{}, error) {
    object := &wapiObject{objectType: "zone_auth", returnFields: []string{"fqdn", "view", "comment"}}
    var result map[string]interface{}
    if err := conn.GetObject(object, ref, ibclient.NewQueryParams(false, nil), &result); err != nil { return nil, err }
    return result, nil
}

func hasZoneOwnership(zone map[string]interface{}, fqdn, view, owner string) bool {
    return fmt.Sprint(zone["fqdn"]) == fqdn && fmt.Sprint(zone["view"]) == view && strings.Contains(fmt.Sprint(zone["comment"]), owner)
}

func ensureZone(conn *ibclient.Connector, fqdn, view, owner string) (string, bool, error) {
    started := time.Now()
    existing, err := searchZone(conn, fqdn, view)
    if err != nil {
        emit(event{Operation: "ensure_zone", Status: "FAIL", Expected: "zone exists or can be created", Actual: "search failed", Message: err.Error(), DurationMS: time.Since(started).Milliseconds()})
        return "", false, err
    }
    if len(existing) > 0 {
        emit(event{Operation: "ensure_zone", Status: "PASS", Expected: "zone exists or can be created", Actual: "existing zone", Verification: "PASS", DurationMS: time.Since(started).Milliseconds()})
        return fmt.Sprint(existing[0]["_ref"]), false, nil
    }
    create := &wapiObject{objectType: "zone_auth", payload: map[string]interface{}{"fqdn": fqdn, "view": view, "comment": owner + " zone"}}
    ref, err := conn.CreateObject(create)
    if err != nil {
        emit(event{Operation: "ensure_zone", Status: "FAIL", Expected: "zone created", Actual: "create failed", Message: err.Error(), DurationMS: time.Since(started).Milliseconds()})
        return "", false, err
    }
    zone, err := readZoneByRef(conn, ref)
    if err != nil || !hasZoneOwnership(zone, fqdn, view, owner) {
        message := "created zone ownership verification failed"
        if err != nil { message = err.Error() }
        emit(event{Operation: "ensure_zone", Status: "FAIL", Expected: "owned zone readable", Actual: "verification failed", Message: message, DurationMS: time.Since(started).Milliseconds()})
        return ref, true, errors.New(message)
    }
    emit(event{Operation: "ensure_zone", Status: "PASS", Expected: "zone created", Actual: "created zone", Verification: "PASS", DurationMS: time.Since(started).Milliseconds()})
    return ref, true, nil
}

func cleanupZone(conn *ibclient.Connector, ref, fqdn, view, owner string) error {
    started := time.Now()
    zone, err := readZoneByRef(conn, ref)
    if err != nil && strings.Contains(strings.ToLower(err.Error()), "not found") {
        emit(event{Operation: "cleanup_zone", Status: "PASS", Cleanup: "PASS", Verification: "PASS", Actual: "already absent", DurationMS: time.Since(started).Milliseconds()})
        return nil
    }
    if err != nil {
        emit(event{Operation: "cleanup_zone", Status: "CLEANUP_FAILED", Cleanup: "FAIL", Message: err.Error(), DurationMS: time.Since(started).Milliseconds()})
        return err
    }
    if !hasZoneOwnership(zone, fqdn, view, owner) {
        err := errors.New("zone ownership verification failed before cleanup")
        emit(event{Operation: "cleanup_zone", Status: "CLEANUP_FAILED", Cleanup: "FAIL", Message: err.Error(), DurationMS: time.Since(started).Milliseconds()})
        return err
    }
    if _, err := conn.DeleteObject(ref); err != nil {
        emit(event{Operation: "cleanup_zone", Status: "CLEANUP_FAILED", Cleanup: "FAIL", Message: err.Error(), DurationMS: time.Since(started).Milliseconds()})
        return err
    }
    emit(event{Operation: "cleanup_zone", Status: "PASS", Cleanup: "PASS", Verification: "PASS", DurationMS: time.Since(started).Milliseconds()})
    return nil
}

func writeManifest(pathName string, m manifest) error {
    if pathName == "" { return nil }
    raw, err := json.MarshalIndent(m, "", "  ")
    if err != nil { return err }
    return os.WriteFile(pathName, append(raw, '\\n'), 0600)
}

func removeManifest(pathName string) {
    if pathName != "" { _ = os.Remove(pathName) }
}

func cleanupRecord(conn *ibclient.Connector, ref, name, view, owner, manifestPath string) error {
    started := time.Now()
    record, err := retryReadByRef(conn, ref)
    if err != nil && strings.Contains(strings.ToLower(err.Error()), "not found") {
        removeManifest(manifestPath)
        emit(event{Operation: "cleanup", Status: "PASS", Cleanup: "PASS", Verification: "PASS", Actual: "already absent", DurationMS: time.Since(started).Milliseconds()})
        return nil
    }
    if err != nil {
        emit(event{Operation: "cleanup", Status: "CLEANUP_FAILED", Cleanup: "FAIL", Message: err.Error(), DurationMS: time.Since(started).Milliseconds()})
        return err
    }
    if !hasOwnership(record, name, view, owner) {
        err := errors.New("ownership verification failed before cleanup")
        emit(event{Operation: "cleanup", Status: "CLEANUP_FAILED", Cleanup: "FAIL", Message: err.Error(), DurationMS: time.Since(started).Milliseconds()})
        return err
    }
    if _, err := conn.DeleteObject(ref); err != nil {
        emit(event{Operation: "cleanup", Status: "CLEANUP_FAILED", Cleanup: "FAIL", Message: err.Error(), DurationMS: time.Since(started).Milliseconds()})
        return err
    }
    if err := verifyDeleted(conn, ref); err != nil {
        emit(event{Operation: "cleanup", Status: "CLEANUP_FAILED", Cleanup: "FAIL", Message: err.Error(), DurationMS: time.Since(started).Milliseconds()})
        return err
    }
    removeManifest(manifestPath)
    emit(event{Operation: "cleanup", Status: "PASS", Cleanup: "PASS", Verification: "PASS", DurationMS: time.Since(started).Milliseconds()})
    return nil
}

func runReadOnly(conn *ibclient.Connector) int {
    probes := []struct{ label, objectType string; fields []string }{
        {"Generic object read", "grid", []string{"name"}},
        {"Generic object read", "networkview", []string{"name"}},
        {"Generated record search", "record:a", []string{"name", "ipv4addr", "view"}},
        {"Inventory search", "member", []string{"host_name", "platform"}},
    }
    failures := 0
    for _, probe := range probes {
        if err := runReadProbe(conn, probe.label, probe.objectType, probe.fields); err != nil {
            failures++
            fmt.Printf("FAIL %s\\n", err)
        }
    }
    if failures > 0 { return 1 }
    fmt.Println("Live Go-client example validation complete: 4 passed, 0 failed.")
    return 0
}

func runMutation(conn *ibclient.Connector) (code int) {
    runID := os.Getenv("WAPI_GO_CLIENT_RUN_ID")
    targetID := os.Getenv("WAPI_GO_CLIENT_TARGET_ID")
    name := os.Getenv("WAPI_GO_CLIENT_MUTATION_NAME")
    view := os.Getenv("WAPI_GO_CLIENT_MUTATION_VIEW")
    zone := os.Getenv("WAPI_GO_CLIENT_MUTATION_ZONE")
    ipv4 := os.Getenv("WAPI_GO_CLIENT_MUTATION_IPV4")
    owner := os.Getenv("WAPI_GO_CLIENT_OWNER_MARKER")
    manifestPath := os.Getenv("WAPI_GO_CLIENT_RECOVERY_MANIFEST")
    createdZoneRef := ""
    createdRef := ""
    defer func() {
        if createdRef != "" {
            if err := cleanupRecord(conn, createdRef, name, view, owner, manifestPath); err != nil { code = 5 } else { createdRef = "" }
        }
        if createdRef == "" && createdZoneRef != "" {
            if err := cleanupZone(conn, createdZoneRef, zone, view, owner); err != nil { code = 5 }
        }
    }()

    zoneRef, zoneCreated, err := ensureZone(conn, zone, view, owner)
    if err != nil {
        if zoneCreated { createdZoneRef = zoneRef }
        return 1
    }
    if zoneCreated { createdZoneRef = zoneRef }

    started := time.Now()
    existing, err := searchOwnedRecord(conn, name, view)
    if err != nil {
        emit(event{Operation: "precheck_absent", Status: "FAIL", Expected: "generated record absent", Actual: "search failed", Message: err.Error(), DurationMS: time.Since(started).Milliseconds()})
        return 1
    }
    if len(existing) > 0 {
        emit(event{Operation: "precheck_absent", Status: "FAIL", Expected: "generated record absent", Actual: "record already exists", Message: "refusing to modify a preexisting resource", DurationMS: time.Since(started).Milliseconds()})
        return 1
    }
    emit(event{Operation: "precheck_absent", Status: "PASS", Verification: "PASS", DurationMS: time.Since(started).Milliseconds()})

    started = time.Now()
    create := &wapiObject{objectType: "record:a", payload: map[string]interface{}{"name": name, "view": view, "ipv4addr": ipv4, "ttl": 300, "use_ttl": true, "comment": owner + " create"}}
    ref, err := conn.CreateObject(create)
    if err != nil {
        emit(event{Operation: "create", Status: "FAIL", Expected: "record created", Actual: "create failed", Message: err.Error(), DurationMS: time.Since(started).Milliseconds()})
        return 1
    }
    createdRef = ref
    _ = writeManifest(manifestPath, manifest{RunID: runID, TargetID: targetID, ObjectType: "record:a", ObjectRef: ref, Name: name, View: view, OwnerMarker: owner, CreatedAt: time.Now().UTC().Format(time.RFC3339)})
    emit(event{Operation: "create", Status: "PASS", Expected: "record created", Actual: "object reference returned", DurationMS: time.Since(started).Milliseconds()})

    started = time.Now()
    record, err := retryReadByRef(conn, ref)
    if err != nil || !hasOwnership(record, name, view, owner) || fmt.Sprint(record["ipv4addr"]) != ipv4 {
        message := "created record verification failed"
        if err != nil { message = err.Error() }
        emit(event{Operation: "verify_create", Status: "FAIL", Expected: "owned record readable with expected fields", Actual: "verification failed", Message: message, DurationMS: time.Since(started).Milliseconds()})
        return 1
    }
    emit(event{Operation: "verify_create", Status: "PASS", Verification: "PASS", DurationMS: time.Since(started).Milliseconds()})

    started = time.Now()
    update := &wapiObject{objectType: "record:a", payload: map[string]interface{}{"ttl": 600, "use_ttl": true, "comment": owner + " updated"}}
    if _, err := conn.UpdateObject(update, ref); err != nil {
        emit(event{Operation: "update", Status: "FAIL", Expected: "record updated", Actual: "update failed", Message: err.Error(), DurationMS: time.Since(started).Milliseconds()})
        return 1
    }
    emit(event{Operation: "update", Status: "PASS", Expected: "record updated", Actual: "object reference returned", DurationMS: time.Since(started).Milliseconds()})

    started = time.Now()
    record, err = retryReadByRef(conn, ref)
    if err != nil || !hasOwnership(record, name, view, owner) || fmt.Sprint(record["ttl"]) != "600" {
        message := "updated record verification failed"
        if err != nil { message = err.Error() }
        emit(event{Operation: "verify_update", Status: "FAIL", Expected: "owned record has updated ttl/comment", Actual: "verification failed", Message: message, DurationMS: time.Since(started).Milliseconds()})
        return 1
    }
    emit(event{Operation: "verify_update", Status: "PASS", Verification: "PASS", DurationMS: time.Since(started).Milliseconds()})

    started = time.Now()
    if err := cleanupRecord(conn, ref, name, view, owner, manifestPath); err != nil {
        return 5
    }
    createdRef = ""
    emit(event{Operation: "verify_delete", Status: "PASS", Verification: "PASS", DurationMS: time.Since(started).Milliseconds()})
    if createdZoneRef != "" {
        if err := cleanupZone(conn, createdZoneRef, zone, view, owner); err != nil { return 5 }
        createdZoneRef = ""
    }
    return 0
}

func runRecovery(conn *ibclient.Connector) int {
    manifestPath := os.Getenv("WAPI_GO_CLIENT_RECOVERY_MANIFEST")
    raw, err := os.ReadFile(manifestPath)
    if err != nil { emit(event{Operation: "recovery_read_manifest", Status: "FAIL", Message: err.Error()}); return 1 }
    var m manifest
    if err := json.Unmarshal(raw, &m); err != nil { emit(event{Operation: "recovery_read_manifest", Status: "FAIL", Message: err.Error()}); return 1 }
    if m.TargetID != os.Getenv("WAPI_GO_CLIENT_TARGET_ID") { emit(event{Operation: "recovery_target", Status: "FAIL", Message: "manifest target does not match current target"}); return 1 }
    if err := cleanupRecord(conn, m.ObjectRef, m.Name, m.View, m.OwnerMarker, manifestPath); err != nil { return 5 }
    return 0
}

func main() {
    conn, err := newConnector()
    if err != nil { fmt.Printf("FAIL connector: %s\\n", err); os.Exit(1) }
    defer conn.Logout()
    switch os.Getenv("WAPI_GO_CLIENT_MODE") {
    case "mutation": os.Exit(runMutation(conn))
    case "recovery": os.Exit(runRecovery(conn))
    default: os.Exit(runReadOnly(conn))
    }
}
`;
}

function writeTempProject(workRoot) {
  fs.mkdirSync(workRoot, { recursive: true });
  fs.writeFileSync(path.join(workRoot, "go.mod"), goMod(), "utf8");
  fs.writeFileSync(path.join(workRoot, "main.go"), goSource(), "utf8");
}

function run(command, args, options = {}) {
  return spawnSync(command, args, {
    cwd: options.cwd || root,
    encoding: "utf8",
    env: { ...process.env, ...(options.env || {}) },
    timeout: options.timeout || 300000,
    maxBuffer: 1024 * 1024 * 20
  });
}

function runGoValidation({ mode, env, plan, paths, args }) {
  const workRoot = fs.mkdtempSync(path.join(os.tmpdir(), "wapi-go-client-live-"));
  try {
    if (run("go", ["version"], { timeout: 30000 }).status !== 0) {
      throw Object.assign(new Error("go is required for live Go-client example validation."), { exitCode: EXIT_CODES.invalidConfig });
    }
    writeTempProject(workRoot);
    const childEnv = {
      ...env,
      WAPI_VERSION: normalizeWapiVersion(env.WAPI_VERSION),
      WAPI_SSL_VERIFY: env.WAPI_SSL_VERIFY || (env.WAPI_ALLOW_INSECURE_TLS === "1" ? "false" : "true"),
      WAPI_GO_CLIENT_MODE: mode === "mutation" ? "mutation" : mode === "recovery" ? "recovery" : "read-only",
      WAPI_GO_CLIENT_RECOVERY_MANIFEST: args.recover ? path.resolve(args.recover) : paths.recovery,
      ...(plan ? {
        WAPI_GO_CLIENT_RUN_ID: plan.runId,
        WAPI_GO_CLIENT_MUTATION_NAME: plan.name,
        WAPI_GO_CLIENT_OWNER_MARKER: plan.ownerMarker
      } : {})
    };
    const tidy = run("go", ["mod", "tidy"], { cwd: workRoot, timeout: 300000, env: childEnv });
    if (tidy.status !== 0) return { status: tidy.status, stdout: tidy.stdout, stderr: tidy.stderr };
    return run("go", ["run", "."], { cwd: workRoot, timeout: 300000, env: childEnv });
  } finally {
    if (env.WAPI_GO_CLIENT_KEEP_TEMP !== "1") fs.rmSync(workRoot, { recursive: true, force: true });
  }
}

export function buildDryRunEvents(plan) {
  return plan.operations.map((operation) => ({
    operation,
    status: "NOT_EXECUTED",
    expected: "dry-run only",
    actual: "no mutation attempted",
    verification: "NOT_EXECUTED",
    cleanup: operation === "delete" || operation === "verify_delete" ? "NOT_EXECUTED" : undefined,
    message: `Planned ${operation} for ${plan.objectType} ${plan.name}`
  }));
}

function usage() {
  return `Usage: npm run live:validate:go-client-examples -- [--dry-run|--mutate|--recover <manifest>]

Default mode runs the existing read-only Go-client probes only.
Mutation and recovery modes require WAPI_GO_CLIENT_MUTATION=1 plus approved target configuration.`;
}

export async function main({ argv = process.argv.slice(2), env = process.env } = {}) {
  const startedAt = new Date().toISOString();
  const args = parseArgs(argv);
  if (args.help) {
    console.log(usage());
    return EXIT_CODES.ok;
  }
  const mode = modeFromArgs(args);
  const runId = createRunId();
  const paths = evidencePaths(env, mode, runId);
  let plan;
  let events = [];
  let exitCode = EXIT_CODES.ok;
  try {
    if (mode === "read-only") validateReadOnlyConfig(env);
    else validateMutationConfig(env, mode);
    if (mode === "mutation" || mode === "dry-run") plan = { ...buildMutationPlan(env, runId), runId };
    if (env.WAPI_ALLOW_INSECURE_TLS === "1" || env.WAPI_SSL_VERIFY === "false") console.warn("Warning: TLS certificate verification is disabled for this lab validation run.");

    if (mode === "dry-run") {
      events = buildDryRunEvents(plan);
      console.log(`Dry run complete: planned ${events.length} mutation lifecycle step(s), 0 executed.`);
    } else {
      const result = runGoValidation({ mode, env, plan, paths, args });
      const combined = [result.stdout, result.stderr].filter(Boolean).join("\n");
      events = parseEvents(combined);
      const printable = displayOutput(sanitizeText(combined, env));
      if (printable) console.log(printable);
      if (result.status !== 0) exitCode = result.status === EXIT_CODES.cleanupFailed ? EXIT_CODES.cleanupFailed : EXIT_CODES.validationFailed;
    }
  } catch (error) {
    exitCode = error.exitCode || EXIT_CODES.validationFailed;
    events.push({ operation: "configuration", status: exitCode === EXIT_CODES.unauthorizedMutation ? "UNAUTHORIZED" : "FAIL", message: error.message });
    console.error(sanitizeText(error.message, env));
  }

  const endedAt = new Date().toISOString();
  const status = exitCode === EXIT_CODES.ok ? summarizeEvents(events, 0) : summarizeEvents(events, exitCode);
  const evidence = evidenceDocument({ mode, runId, env, events, plan, status, startedAt, endedAt, exitCode });
  writeEvidence(paths, evidence);
  console.log(`Evidence written to ${path.relative(repoRoot, paths.json)} and ${path.relative(repoRoot, paths.summary)}.`);
  return exitCode;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const code = await main();
  process.exit(code);
}
