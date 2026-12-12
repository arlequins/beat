import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

test("secret dry runs validate locally and keep identifiers and values out of logs", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "beat-secret-test-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const input = join(dir, "input.json");
  const output = join(dir, "output.env");
  writeFileSync(input, JSON.stringify({ TEST_KEY: "test-only-value" }));
  for (const [kind, flag, path] of [
    ["push", "--file", input],
    ["pull", "--out", output],
  ]) {
    const script = fileURLToPath(
      new URL(kind + "-secret-env.mjs", import.meta.url),
    );
    const result = spawnSync(
      process.execPath,
      [script, "--dry-run", flag, path],
      {
        encoding: "utf8",
        env: {
          SECRET_NAME: "test-only-id",
          AWS_EC2_METADATA_DISABLED: "true",
          AWS_ENDPOINT_URL: "http://127.0.0.1:1",
          AWS_CONFIG_FILE: join(dir, "empty-config"),
          AWS_SHARED_CREDENTIALS_FILE: join(dir, "empty-creds"),
        },
      },
    );
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /Dry run/);
    assert.doesNotMatch(
      result.stdout + result.stderr,
      /test-only|TEST_KEY|beat-secret-test-/,
    );
  }
  assert.equal(existsSync(output), false);
});
