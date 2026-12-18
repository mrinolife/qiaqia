(function () {
  if (typeof window === "undefined") {
    const fs = require("node:fs");
    const http = require("node:http");
    const os = require("node:os");
    const path = require("node:path");
    const { spawn } = require("node:child_process");

    const rootDir = __dirname;
    const browserCandidates = [
      process.env.BROWSER_BIN,
      "chromium-browser",
      "chromium",
      "google-chrome",
      "google-chrome-stable",
      "microsoft-edge",
      "msedge"
    ].filter(Boolean);

    function findOnPath(binName) {
      if (path.isAbsolute(binName)) return fs.existsSync(binName) ? binName : null;
      for (const dir of (process.env.PATH || "").split(path.delimiter)) {
        if (!dir) continue;
        const full = path.join(dir, binName);
        try {
          fs.accessSync(full, fs.constants.X_OK);
          return full;
        } catch {}
      }
      return null;
    }

    function findBrowser() {
      for (const candidate of browserCandidates) {
        const resolved = findOnPath(candidate);
        if (resolved) return resolved;
      }
      return null;
    }

    function contentType(filePath) {
      switch (path.extname(filePath)) {
        case ".html": return "text/html; charset=utf-8";
        case ".js": return "application/javascript; charset=utf-8";
        case ".css": return "text/css; charset=utf-8";
        case ".json":
        case ".webmanifest": return "application/json; charset=utf-8";
        case ".png": return "image/png";
        case ".gif": return "image/gif";
        case ".mp3": return "audio/mpeg";
        case ".woff2": return "font/woff2";
        default: return "application/octet-stream";
      }
    }

    function startServer() {
      const server = http.createServer((req, res) => {
        const url = new URL(req.url || "/", "http://127.0.0.1");
        const relative = url.pathname === "/" ? "smoke.html" : url.pathname.replace(/^\/+/, "");
        const filePath = path.resolve(rootDir, relative);
        if (filePath !== rootDir && !filePath.startsWith(rootDir + path.sep)) {
          res.writeHead(403).end("forbidden");
          return;
        }
        fs.readFile(filePath, (err, body) => {
          if (err) {
            res.writeHead(err.code === "ENOENT" ? 404 : 500).end(err.code || "error");
            return;
          }
          res.writeHead(200, { "Content-Type": contentType(filePath), "Cache-Control": "no-store" });
          res.end(body);
        });
      });
      return new Promise((resolve, reject) => {
        server.once("error", reject);
        server.listen(0, "127.0.0.1", () => resolve(server));
      });
    }

    function runBrowser(browserBin, url, userDataDir, timeoutMs = Number(process.env.QIAQIA_SMOKE_TIMEOUT_MS || 30000)) {
      return new Promise((resolve, reject) => {
        if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
          reject(new Error(`invalid smoke timeout: ${timeoutMs}`));
          return;
        }
        const child = spawn(browserBin, [
          "--headless",
          "--disable-gpu",
          "--no-sandbox",
          "--allow-file-access-from-files",
          "--virtual-time-budget=12000",
          `--user-data-dir=${userDataDir}`,
          "--dump-dom",
          url
        ], {
          cwd: rootDir,
          env: { ...process.env, DBUS_SESSION_BUS_ADDRESS: "/dev/null" }
        });
        let stdout = "";
        let stderr = "";
        let settled = false;
        const finish = (callback, value) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          callback(value);
        };
        const timer = setTimeout(() => {
          child.kill("SIGKILL");
          finish(reject, new Error(`browser smoke timed out after ${timeoutMs}ms`));
        }, timeoutMs);
        child.stdout.on("data", chunk => { stdout += chunk; });
        child.stderr.on("data", chunk => { stderr += chunk; });
        child.on("error", err => finish(reject, err));
        child.on("close", code => finish(resolve, { code, stdout, stderr }));
      });
    }

    async function main() {
      const browserBin = findBrowser();
      if (!browserBin) {
        console.error("FAIL no supported browser found. Set BROWSER_BIN or install chromium/chrome.");
        process.exitCode = 1;
        return;
      }

      const server = await startServer();
      const address = server.address();
      const port = typeof address === "object" && address ? address.port : 0;
      const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "qiaqia-smoke-"));

      try {
        const result = await runBrowser(browserBin, `http://127.0.0.1:${port}/smoke.html?smokeseed`, userDataDir);
        const match = result.stdout.match(/<pre id="smokeout">([\s\S]*?)<\/pre>/);
        if (!match) {
          console.error("FAIL smoke output not found in browser DOM dump");
          if (result.stderr.trim()) console.error(result.stderr.trim());
          process.exitCode = 1;
          return;
        }

        const text = match[1]
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/&amp;/g, "&")
          .trim();

        console.log(text);
        process.exitCode = result.code === 0 && !/^FAIL /m.test(text) && /SMOKE PASSED$/.test(text) ? 0 : 1;
        if (process.exitCode && result.stderr.trim()) console.error(result.stderr.trim());
      } finally {
        await new Promise(resolve => server.close(resolve));
        fs.rmSync(userDataDir, { recursive: true, force: true });
      }
    }

    if (require.main === module) {
      main().catch(err => {
        console.error("FAIL smoke runner exception:", err && err.stack ? err.stack : err);
        process.exitCode = 1;
      });
    }
    module.exports = { runBrowser };
    return;
  }

  window.addEventListener("load", () => setTimeout(() => {
    const out = [];
    const ok = (c, m) => out.push((c ? "PASS " : "FAIL ") + m);
    try {
      const exam = window.ALL_NODES;
      ok(isExamCourse() && HSK20_VOCAB.length === 600 && exam.length === hsk20Units.length * 2, "legacy HSK 3 (2.0) exam course opens by default");
      ok(hsk20Units.every(u => u.nodes.map(n => n.kind).join(",") === "words,exam" && u.words.every(w => vocabById(w.id) === w)), "legacy HSK3 vocabulary packs and checks resolve");
      ok(YAHA_HSK20_WRITING.length === 12, "original sentence-order drills available");
      S.course = "mainland"; renderPath(false);
      const mainland = window.ALL_NODES;
      ok(isMainlandCourse() && mainland.length === 165 && MAINLAND_VOCAB.length === 200, "mainland course opens by default");
      ok(mainlandUnits.every(u => u.nodes.map(n => n.kind).join(",") === "words,grammar,story,exam,speaking"),
        "each mainland scenario has all five lesson stages");
      ok(mainlandUnits.every(u => u.words.every(w => vocabById(w.id) === w) &&
        u.check.line && u.check.distractors.length === 2 &&
        u.grammar.exercises.every(x => x.answer === x.words.join(""))),
        "mainland vocabulary and checks resolve");
      ok(!!document.querySelector("#heroPinyin") && !document.querySelector(".l2-gate"), "mainland path renders");
      S.course = "legacy";
      const N = window.ALL_NODES;
      const l2units = UNITS.filter(u => u.lvl === 2);
      ok(l2units.length >= 10, "lvl2 units built: " + l2units.length);
      ok(l2units.filter(u => u.nodes.some(n => n.kind === "phrases")).length === 9, "9 HSK2 units have phrase nodes");
      ok(l2units.filter(u => u.nodes.some(n => n.kind === "story")).length === 4, "4 HSK2 units have story nodes");
      const gym = UNITS.find(u => u.id === "h-gram");
      ok(!!gym && gym.nodes.filter(n => n.kind === "grammar").length === 4 && gym.nodes[gym.nodes.length - 1].kind === "exam", "grammar gym II: 4 lessons + exam");
      ok(N.some(n => n.id === "h-body-story"), "doctor story node in path");
      if (typeof renderPath === "function") renderPath(false);
      ok(!!document.querySelector(".l2-gate"), "L2 gate rendered");
      ok(!!document.querySelector(".biome-lantern"), "lantern biome rendered");
      ok(!!document.querySelector(".biome-star"), "star biome rendered");
      ok(document.querySelectorAll(".unit-group").length === UNITS.length, "all unit groups rendered: " + document.querySelectorAll(".unit-group").length);
      const pn = N.find(n => n.id === "h-people-p0");
      ok(!!pn, "h-people phrases node exists");
      startNode(pn, () => {});
      ok(!!document.querySelector(".sess-top") || !!document.getElementById("sBody"), "phrase session started");
      const gn = N.find(n => n.id === "h-gram-g0");
      startNode(gn, () => {});
      ok(document.body.innerHTML.includes("比"), "grammar lesson shows 比 point");
      const sn = N.find(n => n.id === "h-things-story");
      startNode(sn, () => {});
      ok(document.body.innerHTML.includes("Bargain hunting"), "story session shows Bargain hunting");
      ok(JSON.stringify(tokenize("我们一起去游泳吧")).includes("游泳"), "tokenize keeps 游泳 whole");
      UNITS[0].nodes.forEach(n => { S.stars = S.stars || {}; S.stars[n.id] = 3; });
      renderPath(false);
      ok(!!document.querySelector(".unit-banner.complete .unit-trophy") || !!document.querySelector(".unit-trophy"), "trophy shows on completed unit");
      S.theme = "doraemon";
      renderPath(false);
      ok(!!document.querySelector(".l2-gate.doraemon"), "doraemon L2 gate variant renders");
    } catch (e) {
      out.push("FAIL exception: " + (e.stack || e));
    }
    const pre = document.createElement("pre");
    pre.id = "smokeout";
    pre.textContent = out.join("\n") + "\nSMOKE " + (out.some(l => l.startsWith("FAIL")) ? "FAILED" : "PASSED");
    document.body.appendChild(pre);
  }, 800));

  if (location.search.includes("gate")) window.addEventListener("load", () => setTimeout(() => {
    S.theme = location.search.includes("dora") ? "doraemon" : "chiikawa";
    renderPath(false);
    setTimeout(() => {
      const g = document.querySelector(".l2-gate");
      if (g) g.scrollIntoView({ block: "start" });
      window.scrollBy(0, -80);
    }, 300);
  }, 1200));
})();
