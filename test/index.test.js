const { test } = require("node:test");
const assert = require("node:assert");
const { execFileSync } = require("node:child_process");
const os = require("os"), path = require("path");
test("list prints added notes", () => {
  const env = { ...process.env, NOTES_FILE: path.join(os.tmpdir(), "n" + Date.now()) };
  execFileSync("node", ["src/index.js", "add", "hello"], { env });
  assert.match(execFileSync("node", ["src/index.js", "list"], { env }).toString(), /1\. hello/);
});
