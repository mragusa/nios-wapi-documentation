import assert from "node:assert/strict";
import test from "node:test";

import {
  EXIT_CODES,
  buildDryRunEvents,
  buildMutationPlan,
  createRunId,
  evidenceDocument,
  modeFromArgs,
  normalizeWapiVersion,
  parseArgs,
  parseEvents,
  sanitizeText,
  summarizeEvents,
  validateMutationConfig,
  validateReadOnlyConfig
} from "./live-validate-go-client-examples.mjs";

const baseEnv = Object.freeze({
  WAPI_HOST: "qa-grid.example.test",
  WAPI_USERNAME: "qa-user",
  WAPI_PASSWORD: "zz",
  WAPI_GO_CLIENT_MUTATION: "1",
  WAPI_GO_CLIENT_TARGET_ID: "disposable-qa",
  WAPI_GO_CLIENT_APPROVED_TARGETS: "disposable-qa,lab-grid",
  WAPI_GO_CLIENT_APPROVED_HOSTS: "qa-grid.example.test",
  WAPI_GO_CLIENT_MUTATION_ZONE: "qa.example.test",
  WAPI_GO_CLIENT_MUTATION_VIEW: "default",
  WAPI_GO_CLIENT_MUTATION_IPV4: "192.0.2.10"
});

test("read-only config requires only connection settings", () => {
  assert.doesNotThrow(() => validateReadOnlyConfig({ WAPI_HOST: "h", WAPI_USERNAME: "u", WAPI_PASSWORD: "p" }));
  assert.throws(() => validateReadOnlyConfig({ WAPI_HOST: "h" }), /WAPI_USERNAME, WAPI_PASSWORD/);
});

test("argument parsing preserves read-only default and rejects mixed modes", () => {
  assert.equal(modeFromArgs(parseArgs([])), "read-only");
  assert.equal(modeFromArgs(parseArgs(["--dry-run"])), "dry-run");
  assert.equal(modeFromArgs(parseArgs(["--mutate"])), "mutation");
  assert.equal(modeFromArgs(parseArgs(["--recover", "manifest.json"])), "recovery");
  assert.throws(() => parseArgs(["--dry-run", "--mutate"]), /Use only one/);
  assert.throws(() => parseArgs(["--unknown"]), /Unknown argument/);
});

test("mutation config requires explicit opt-in", () => {
  assert.throws(() => validateMutationConfig({ ...baseEnv, WAPI_GO_CLIENT_MUTATION: "" }, "mutation"), (error) => {
    assert.equal(error.exitCode, EXIT_CODES.unauthorizedMutation);
    assert.match(error.message, /WAPI_GO_CLIENT_MUTATION=1/);
    return true;
  });
});

test("mutation config rejects unapproved targets and hosts", () => {
  assert.throws(() => validateMutationConfig({ ...baseEnv, WAPI_GO_CLIENT_TARGET_ID: "prod" }, "mutation"), /not in WAPI_GO_CLIENT_APPROVED_TARGETS/);
  assert.throws(() => validateMutationConfig({ ...baseEnv, WAPI_HOST: "prod-grid.example.test" }, "mutation"), /not in WAPI_GO_CLIENT_APPROVED_HOSTS/);
});

test("mutation config requires unambiguous resource settings", () => {
  assert.throws(() => validateMutationConfig({ ...baseEnv, WAPI_GO_CLIENT_MUTATION_ZONE: "" }, "mutation"), /WAPI_GO_CLIENT_MUTATION_ZONE/);
  assert.throws(() => validateMutationConfig({ ...baseEnv, WAPI_GO_CLIENT_MUTATION_VIEW: "" }, "mutation"), /WAPI_GO_CLIENT_MUTATION_VIEW/);
  assert.throws(() => validateMutationConfig({ ...baseEnv, WAPI_GO_CLIENT_MUTATION_IPV4: "" }, "mutation"), /WAPI_GO_CLIENT_MUTATION_IPV4/);
});

test("recovery config does not require new mutation resource fields", () => {
  assert.doesNotThrow(() => validateMutationConfig({
    WAPI_HOST: baseEnv.WAPI_HOST,
    WAPI_USERNAME: baseEnv.WAPI_USERNAME,
    WAPI_PASSWORD: baseEnv.WAPI_PASSWORD,
    WAPI_GO_CLIENT_MUTATION: "1",
    WAPI_GO_CLIENT_TARGET_ID: "disposable-qa",
    WAPI_GO_CLIENT_APPROVED_TARGETS: "disposable-qa",
    WAPI_GO_CLIENT_APPROVED_HOSTS: baseEnv.WAPI_HOST
  }, "recovery"));
});

test("mutation plan creates a unique owned record in the approved zone", () => {
  const plan = buildMutationPlan(baseEnv, "20260917010101-abcdef");
  assert.equal(plan.objectType, "record:a");
  assert.equal(plan.name, "wapi-go-qa-20260917010101-abcdef.qa.example.test");
  assert.equal(plan.view, "default");
  assert.equal(plan.zone, "qa.example.test");
  assert.equal(plan.ipv4addr, "192.0.2.10");
  assert.match(plan.ownerMarker, /20260917010101-abcdef/);
  assert.deepEqual(plan.operations, ["ensure_zone", "precheck_absent", "create", "verify_create", "update", "verify_update", "delete", "verify_delete", "cleanup_zone"]);
});

test("dry-run events perform no writes", () => {
  const plan = buildMutationPlan(baseEnv, "20260917010101-abcdef");
  const events = buildDryRunEvents(plan);
  assert.equal(events.length, 9);
  assert.ok(events.every((event) => event.status === "NOT_EXECUTED"));
  assert.ok(events.every((event) => event.actual === "no mutation attempted"));
});

test("event summary distinguishes cleanup failure from test failure", () => {
  assert.equal(summarizeEvents([{ operation: "read", status: "PASS" }], 0), "PASS");
  assert.equal(summarizeEvents([{ operation: "update", status: "FAIL" }], 0), "FAIL");
  assert.equal(summarizeEvents([{ operation: "cleanup", status: "CLEANUP_FAILED", cleanup: "FAIL" }], 0), "CLEANUP_FAILED");
  assert.equal(summarizeEvents([{ operation: "dry-run", status: "SKIP" }], 0), "SKIP");
});

test("evidence document uses allowlisted fields only", () => {
  const plan = buildMutationPlan(baseEnv, "20260917010101-abcdef");
  const evidence = evidenceDocument({
    mode: "dry-run",
    runId: "20260917010101-abcdef",
    env: baseEnv,
    events: buildDryRunEvents(plan),
    plan,
    status: "PASS",
    startedAt: "2026-09-17T01:01:01.000Z",
    endedAt: "2026-09-17T01:01:02.000Z",
    exitCode: 0
  });
  const raw = JSON.stringify(evidence);
  assert.equal(raw.includes(baseEnv.WAPI_PASSWORD), false);
  assert.equal(raw.includes(baseEnv.WAPI_USERNAME), false);
  assert.equal(raw.includes("Authorization"), false);
  assert.equal(evidence.plan.name, plan.name);
  assert.equal(evidence.events[0].operation, "ensure_zone");
});

test("redaction and event parsing exclude secrets from printable output", () => {
  assert.equal(sanitizeText("qa-user zz qa-grid.example.test", baseEnv), "<redacted> <redacted> <redacted>");
  const events = parseEvents('__WAPI_GO_CLIENT_EVENT__{"operation":"read","status":"PASS"}\nplain line');
  assert.deepEqual(events, [{ operation: "read", status: "PASS" }]);
});

test("version normalization and run ids are deterministic under injected inputs", () => {
  assert.equal(normalizeWapiVersion("v2.13.7"), "2.13.7");
  assert.equal(createRunId(new Date("2026-09-17T01:02:03.000Z"), 0), "20260917010203-000000");
});
