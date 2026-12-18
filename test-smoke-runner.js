const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const { runBrowser } = require("./smoke-checks.js");

async function main() {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "qiaqia-smoke-timeout-"));
  const fakeBrowser = path.join(tempDir, "sleeping-browser");
  fs.writeFileSync(fakeBrowser, "#!/bin/sh\nexec sleep 30\n", { mode: 0o700 });
  const started = Date.now();
  try {
    await assert.rejects(
      runBrowser(fakeBrowser, "http://127.0.0.1/", tempDir, 75),
      /browser smoke timed out after 75ms/
    );
    assert.ok(Date.now() - started < 2000, "timeout should kill the browser promptly");
    console.log("PASS sleeping browser is killed on wall-clock timeout");
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

main().catch(err => {
  console.error(err);
  process.exitCode = 1;
});
