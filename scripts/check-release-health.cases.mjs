import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const script = fileURLToPath(new URL("./check-release-health.mjs", import.meta.url));
const commit = "0123456789abcdef0123456789abcdef01234567";
const body = { status: "ok", service: "ooeuf", commit };
function check(payload, args = [commit]) {
  const input = typeof payload === "string" ? payload : JSON.stringify(payload);
  const result = spawnSync(process.execPath, [script, ...args], { input, encoding: "utf8" });
  if (result.error) throw result.error;
  return result;
}

test("accepts the exact OOEuf revision regardless of SHA letter case", () => {
  for (const sha of [commit, commit.toUpperCase()]) {
    const { status, stdout } = check(body, [sha]);
    assert.equal(status, 0);
    assert.ok(stdout.includes(commit));
  }
});

for (const [reason, payload] of [
  ["HTML error page", "<html>404 nginx</html>"],
  ["no body", ""],
  ["JSON null", null],
  ["wrong service", { ...body, service: "ppp" }],
  ["unhealthy", { ...body, status: "down" }],
  ["missing commit", { status: "ok", service: "ooeuf" }],
  ["null commit", { ...body, commit: null }],
  ["abbreviated commit", { ...body, commit: commit.slice(0, 8) }],
  ["non-string commit", { ...body, commit: [commit] }],
  ["different revision", { ...body, commit: "a".repeat(40) }],
]) {
  test("rejects " + reason, () => {
    const result = check(payload);
    assert.equal(result.status, 1);
    assert.equal(result.stdout, "");
    assert.ok(result.stderr.length > 0);
    assert.ok(!result.stderr.includes("nginx"));
  });
}

test("requires a single, full hexadecimal revision argument", () => {
  for (const args of [[], ["main"], ["g".repeat(40)], [commit, commit]]) {
    assert.equal(check(body, args).status, 1);
  }
});
