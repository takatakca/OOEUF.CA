// Verify a captured /healthz body offline. The caller checks HTTP status and origin separately.
import { readFileSync } from "node:fs";

const sha = /^[a-f0-9]{40}$/i;
const [expected, ...extra] = process.argv.slice(2);

function check() {
  if (!expected || !sha.test(expected) || extra.length > 0) {
    throw new Error("Usage: node scripts/check-release-health.mjs <full SHA> < health.json");
  }
  let body;
  try {
    body = JSON.parse(readFileSync(0, "utf8"));
  } catch {
    throw new Error("Missing or invalid JSON response.");
  }
  if (body?.service !== "ooeuf" || body.status !== "ok") {
    throw new Error("Expected a healthy ooeuf service.");
  }
  if (typeof body.commit !== "string" || !sha.test(body.commit)) {
    throw new Error("Missing or malformed release commit.");
  }
  if (body.commit.toLowerCase() !== expected.toLowerCase()) {
    throw new Error("Release commit differs from the expected revision.");
  }
  console.log("OOEuf /healthz body matches " + expected.toLowerCase());
}

try {
  check();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
