const { test } = require("node:test");
const assert = require("node:assert");
const { execFileSync } = require("node:child_process");
const os = require("os"), path = require("path");
test("list prints added notes", () => {
  const env = { ...process.env, NOTES_FILE: path.join(os.tmpdir(), "n" + Date.now()) };
  execFileSync("node", ["src/index.js", "add", "hello"], { env });
  assert.match(execFileSync("node", ["src/index.js", "list"], { env }).toString(), /1\. hello/);
});
test("list --json prints a JSON array", () => {
  const env = { ...process.env, NOTES_FILE: path.join(os.tmpdir(), "j" + Date.now()) };
  execFileSync("node", ["src/index.js", "add", "buy milk"], { env });
  const out = JSON.parse(execFileSync("node", ["src/index.js", "list", "--json"], { env }).toString());
  assert.deepStrictEqual(out, [{ number: 1, text: "buy milk" }], "list --json output");
});
test("list --json on no notes prints []", () => {
  const env = { ...process.env, NOTES_FILE: path.join(os.tmpdir(), "e" + Date.now()) };
  assert.strictEqual(execFileSync("node", ["src/index.js", "list", "--json"], { env }).toString(), "[]\n");
});
test("count prints the number of notes", () => {
  const env = { ...process.env, NOTES_FILE: path.join(os.tmpdir(), "c" + Date.now()) };
  execFileSync("node", ["src/index.js", "add", "a"], { env });
  execFileSync("node", ["src/index.js", "add", "b"], { env });
  assert.strictEqual(execFileSync("node", ["src/index.js", "count"], { env }).toString(), "2\n");
});
