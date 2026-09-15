// Run explicitly: node --test tests/browser/theme-sync.cjs
// Requires Chromium/Edge; override the executable with BROWSER_PATH.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawn } = require("node:child_process");
const { setTimeout: delay } = require("node:timers/promises");
const { startServer } = require("../../server");

async function until(callback) {
  const deadline = Date.now() + 10000;
  while (Date.now() < deadline) {
    const result = await callback();
    if (result) return result;
    await delay(50);
  }
  throw new Error("Browser condition timed out");
}

test("theme surfaces switch together on every page at desktop/mobile widths", { timeout: 120000 }, async (t) => {
  const executable = process.env.BROWSER_PATH ||
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
  assert.ok(fs.existsSync(executable), "Set BROWSER_PATH to an installed Chromium browser");
  const output = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-theme-"));
  const profile = path.join(output, "profile");
  const server = await startServer({ port: 0 });
  t.after(() => new Promise((resolve) => {
    server.closeAllConnections();
    server.close(resolve);
  }));
  const browser = spawn(executable, ["--headless=new", "--no-first-run", "--disable-gpu",
    "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"],
  { windowsHide: true, stdio: "ignore" });
  let launchError;
  browser.on("error", (error) => { launchError = error; });
  t.after(() => { if (browser.exitCode === null) browser.kill(); });
  const portFile = path.join(profile, "DevToolsActivePort");
  await until(() => {
    if (launchError) throw launchError;
    return fs.existsSync(portFile);
  });
  const port = fs.readFileSync(portFile, "utf8").split(/\r?\n/)[0];
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const socket = new WebSocket(targets.find((target) => target.type === "page").webSocketDebuggerUrl);
  t.after(() => socket.close());
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  let sequence = 0;
  const pending = new Map();
  const errors = [];
  socket.addEventListener("message", ({ data }) => {
    const message = JSON.parse(data);
    if (message.id) pending.get(message.id)?.(message);
    if (message.method === "Runtime.exceptionThrown") errors.push(message.params.exceptionDetails.text);
    if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") errors.push("console.error");
    if (message.method === "Network.loadingFailed") errors.push(message.params.errorText);
    if (message.method === "Network.responseReceived" && message.params.response.status >= 400) {
      // The existing site has no favicon; keep this known optional request visible.
      if (message.params.response.status === 404 && new URL(message.params.response.url).pathname === "/favicon.ico") {
        t.diagnostic("Known existing gap: /favicon.ico returns 404");
        return;
      }
      errors.push(`${message.params.response.status} ${message.params.response.url}`);
    }
  });
  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++sequence;
      const timer = setTimeout(() => { pending.delete(id); reject(new Error(`${method} timed out`)); }, 10000);
      pending.set(id, (message) => {
        clearTimeout(timer);
        pending.delete(id);
        if (message.error) reject(new Error(message.error.message));
        else resolve(message.result);
      });
      socket.send(JSON.stringify({ id, method, params }));
    });
  }
  async function evaluate(expression) {
    const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    assert.equal(result.exceptionDetails, undefined, JSON.stringify(result.exceptionDetails));
    return result.result.value;
  }
  t.after(async () => { if (socket.readyState === WebSocket.OPEN) await send("Browser.close"); });
  await send("Runtime.enable");
  await send("Network.enable");
  await send("Page.enable");
  const base = `http://127.0.0.1:${server.address().port}`;
  const pages = ["/", "/resume.html", "/projects/java-desktop-project.html",
    "/projects/object-detection-thesis.html", "/projects/qa-case-studies.html",
    "/projects/qa-case-study-template.html"];
  for (const width of [1440, 390]) {
    const height = width === 1440 ? 900 : 844;
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width === 390 });
    for (const reduced of [false, true]) {
      await send("Emulation.setEmulatedMedia", { features: [
        { name: "prefers-reduced-motion", value: reduced ? "reduce" : "no-preference" },
        { name: "prefers-color-scheme", value: "light" },
      ] });
      for (const page of pages) {
        await send("Page.navigate", { url: base + page });
        await until(() => evaluate(`location.pathname === ${JSON.stringify(page)} && document.readyState === 'complete' && !!document.querySelector('[data-theme-mode-button]')`));
        await evaluate(`document.querySelector('[data-theme-handle]').click()`);
        for (let toggle = 0; toggle < 2; toggle++) {
          const result = await evaluate(`(async () => {
            const elements = [...document.querySelectorAll('body, body *')];
            const properties = ['color', 'backgroundColor', 'borderTopColor', 'boxShadow'];
            const snapshot = () => elements.map(element => {
              const style = getComputedStyle(element);
              return properties.map(property => style[property]);
            });
            snapshot();
            document.querySelector('[data-theme-mode-button]').click();
            const immediate = snapshot();
            const colorTransitions = document.getAnimations().filter(animation =>
              animation instanceof CSSTransition && /color|background|shadow/.test(animation.transitionProperty)
            ).map(animation => animation.transitionProperty);
            await new Promise(resolve => setTimeout(resolve, 300));
            return { immediate, settled: snapshot(), colorTransitions,
              theme: document.documentElement.dataset.theme,
              stored: localStorage.getItem('portfolio-theme'),
              overflow: document.documentElement.scrollWidth > innerWidth,
              width: innerWidth };
          })()`);
          const label = `${page} ${width}px reduced=${reduced} ${result.theme}`;
          assert.deepEqual(result.colorTransitions, [], `${label}: delayed theme colors`);
          assert.deepEqual(result.immediate, result.settled, `${label}: colors must settle immediately`);
          assert.equal(result.theme, result.stored, `${label}: theme persistence`);
          assert.equal(result.width, width, `${label}: viewport`);
          assert.equal(result.overflow, false, `${label}: horizontal overflow`);
          if (page === "/" && !reduced) {
            const screenshot = await send("Page.captureScreenshot", { format: "png" });
            fs.writeFileSync(path.join(output, `${width}-${result.theme}.png`), Buffer.from(screenshot.data, "base64"));
          }
        }
        await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape" });
        assert.equal(await evaluate(`document.querySelector('[data-theme-handle]').getAttribute('aria-expanded')`), "false");
      }
    }
  }
  assert.deepEqual(errors, [], "Browser console and network errors");
  t.diagnostic(`48 theme switches checked; screenshots: ${output}`);
});
