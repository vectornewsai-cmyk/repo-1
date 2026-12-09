#!/usr/bin/env node
/**
 * clicktest-drill-group243-pipe.mjs — Phase 9 đợt 243, P1: click-test drill-in
 * trên browser thật (Chromium từ ms-playwright cache, điều khiển qua CDP pipe
 * — KHÔNG dùng DOM mock; mẫu pipe của đợt 27 K3).
 *
 * Đóng nợ drill-in chưa có test browser thật (LIMITS 241 §7, 242 §7):
 * flow mở nested → kéo NHÓM trong drill → thoát, bằng click/kéo thật trên
 * timeline + preview canvas. Đồng thời xác minh nợ 2 (hit-test chữ có
 * motion track mirror drawTextClip): click đúng vị trí quỹ đạo thì trúng,
 * click vị trí tĩnh cũ thì trượt.
 *
 * Seed (không media — chỉ clip text, không RelinkPanel):
 * - track video "v": nested N [0,6), subSpec: track text "st" có A "AAA"
 *   [0,2) + B "BBB" [2,4), track text "st2" có C "CCC" [4,6) (neo:
 *   content end = 6 = duration của N — bất biến của app: nestClips tạo
 *   duration = content end, trimNestedClip cấm kéo dài quá nguồn; seed
 *   cũ thiếu C nên N [0,6) với content chỉ tới 4s là trạng thái app
 *   không bao giờ tạo ra, và guard nguồn (đợt 19 G2) từ chối mọi lần
 *   dời đổi content end → D3 đứng yên 0,000s, xem LIMITS 243 §6).
 * - track text "t": M "moving" [4,8), motion track (0.2,0.2)→(0.8,0.8),
 *   style tĩnh (0.5,0.5).
 *
 * Case (nối tiếp trên cùng 1 phiên):
 *  D1 double-click N → breadcrumb .tl-drill-bar hiện, A/B thấy được.
 *  D2 click A rồi Shift+click B → cả hai .selected.
 *  D3 kéo nhóm +1s (dx = pxPerSec) → A [1,3), B [3,5), offset giữ 2s
 *      (DOM style.left + autosave spec đối chiếu).
 *  D4 kéo nhóm +3s (B vượt ngoài nested) → nhóm DỪNG SÁT MÉP: từ
 *      [1,3)/[3,5) chỉ tiến thêm +1s tới [2,4)/[4,6) (B chạm đúng mép
 *      6s), A/B cùng delta (không tách nhóm), không vượt. LƯU Ý: kéo
 *      chuột áp từng bước pointermove (mỗi bước là 1 lần move tuyệt
 *      đối); bước nào vượt mép thì store từ chối nguyên tử bước đó,
 *      nhóm dừng ở bước hợp lệ cuối — KHÔNG phải "đứng yên hoàn toàn"
 *      (bản cũ ghi sai kỳ vọng này; xem LIMITS 243 §6).
 *  D5 click nút Thoát (.tl-drill-exit) → về tầng ngoài, N thấy lại.
 *  D6 vào lại drill → A/B vẫn ở vị trí mới [2,4)/[4,6) (sau D4).
 *  D7 playhead 5s (ruler click): click canvas tại vị trí quỹ đạo
 *      (0.35,0.35) → M được chọn; click vị trí tĩnh (0.5,0.5) TRƯỚC
 *      đó → M KHÔNG được chọn (hit-test bám quỹ đạo, nợ 2).
 *
 * Chạy (từ gốc repo): node apps/web/scripts/clicktest-drill-group243-pipe.mjs
 * Biến môi trường: D243_DISPLAY (mặc định :99), D243_PORT (mặc định 4299).
 * Kết quả JSON: hidden_files/round243-p1/drill243-result.json (không stage).
 * Thoát: 0 = mọi case chính pass; 1 = có case chính fail; 2 = blocker hạ tầng.
 */
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import crypto from "node:crypto";

const ROOT = path.resolve(import.meta.dirname, "..", "..", "..");
const WEB_DIR = path.join(ROOT, "apps", "web");
const SCRATCH = path.join(os.tmpdir(), "round243-drill");
const RESULT_JSON = "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round243-p1/drill243-result.json";
const PW_CHROME = path.join(os.homedir(), ".cache/ms-playwright/chromium-1248/chrome-linux64/chrome");
const META_CHROME = "/opt/meta-chromium/chrome";
const BINARIES = (process.env.D243_CHROME_BINS || `${PW_CHROME},${META_CHROME}`)
  .split(",").map((s) => s.trim()).filter(Boolean);
const DISPLAY = process.env.D243_DISPLAY || ":99";
const PORT = Number(process.env.D243_PORT || 4299);
const ORIGIN = `http://127.0.0.1:${PORT}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const stamp = () => new Date().toISOString();
const logLines = [];
function log(...a) {
  const line = `[${stamp()}] ${a.join(" ")}`;
  logLines.push(line);
  console.log(line);
}

const results = [];
function record(name, ok, detail) {
  results.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"} ${name} — ${detail}`);
}

// ------------------------------------------------------------- CDP pipe --
class PipeCdp {
  constructor(proc) {
    this.proc = proc;
    this.nextId = 1;
    this.pending = new Map();
    this.sessionId = null;
    this.exceptions = [];
    this.buf = Buffer.alloc(0);
    proc.stdio[4].on("data", (chunk) => {
      this.buf = Buffer.concat([this.buf, chunk]);
      let idx;
      while ((idx = this.buf.indexOf(0)) >= 0) {
        const raw = this.buf.subarray(0, idx).toString("utf8");
        this.buf = this.buf.subarray(idx + 1);
        if (!raw.trim()) continue;
        let msg;
        try { msg = JSON.parse(raw); } catch { continue; }
        if (msg.method === "Target.attachedToTarget" && msg.params?.sessionId) {
          this.sessionId = msg.params.sessionId;
        }
        if (msg.method === "Runtime.exceptionThrown" && msg.params?.exceptionDetails) {
          this.exceptions.push({ at: new Date().toISOString(), text: JSON.stringify(msg.params.exceptionDetails.exception?.description ?? msg.params.exceptionDetails.text ?? "exception").slice(0, 800) });
        }
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve, reject } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) reject(new Error(JSON.stringify(msg.error)));
          else resolve(msg.result);
        }
      }
    });
    for (const s of [1, 2, 3, 4]) {
      try { proc.stdio[s]?.on("error", () => {}); } catch {}
    }
    proc.on("error", () => {});
  }
  send(method, params = {}, sessionId = undefined, timeoutMs = 30000) {
    const id = this.nextId++;
    const payload = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP timeout ${method} sau ${timeoutMs}ms`));
      }, timeoutMs);
      this.pending.set(id, {
        resolve: (v) => { clearTimeout(timer); resolve(v); },
        reject: (e) => { clearTimeout(timer); reject(e); },
      });
      try { this.proc.stdio[3].write(JSON.stringify(payload) + "\0"); }
      catch (e) { clearTimeout(timer); this.pending.delete(id); reject(e); }
    });
  }
  async evaluate(expression, timeoutMs = 60000) {
    const r = await this.send("Runtime.evaluate", {
      expression, awaitPromise: true, returnByValue: true,
    }, this.sessionId, timeoutMs);
    if (r.exceptionDetails) {
      throw new Error(`evaluate lỗi: ${JSON.stringify(r.exceptionDetails).slice(0, 500)}`);
    }
    return r.result.value;
  }
  async mouse(type, x, y, extra = {}) {
    return this.send("Input.dispatchMouseEvent", { type, x, y, ...extra }, this.sessionId, 15000);
  }
  async clickAt(x, y, extra = {}) {
    await this.mouse("mouseMoved", x, y, extra);
    await this.mouse("mousePressed", x, y, { button: "left", clickCount: 1, ...extra });
    await this.mouse("mouseReleased", x, y, { button: "left", clickCount: 1, ...extra });
  }
  async dblClickAt(x, y) {
    await this.mouse("mouseMoved", x, y);
    await this.mouse("mousePressed", x, y, { button: "left", clickCount: 1 });
    await this.mouse("mouseReleased", x, y, { button: "left", clickCount: 1 });
    await this.mouse("mousePressed", x, y, { button: "left", clickCount: 2 });
    await this.mouse("mouseReleased", x, y, { button: "left", clickCount: 2 });
  }
  async drag(x0, y0, x1, y1, steps = 12) {
    await this.mouse("mouseMoved", x0, y0);
    await this.mouse("mousePressed", x0, y0, { button: "left", clickCount: 1 });
    for (let i = 1; i <= steps; i++) {
      const x = Math.round(x0 + ((x1 - x0) * i) / steps);
      const y = Math.round(y0 + ((y1 - y0) * i) / steps);
      await this.mouse("mouseMoved", x, y);
      await sleep(30);
    }
    await this.mouse("mouseReleased", x1, y1, { button: "left", clickCount: 1 });
  }
}

async function waitFor(cdp, expr, label, timeoutMs = 60000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    try { if (await cdp.evaluate(expr, 15000)) return true; } catch {}
    await sleep(500);
  }
  throw new Error(`hết ${timeoutMs}ms chờ: ${label}`);
}

function findRect(cdp, finderJs) {
  return cdp.evaluate(`(() => {
    const el = (${finderJs});
    if (!el) return null;
    el.scrollIntoView({ block: "center", inline: "center" });
    const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height };
  })()`);
}

async function realClick(cdp, finderJs, extra = {}) {
  const rect = await findRect(cdp, finderJs);
  if (!rect) throw new Error(`không tìm được element: ${finderJs.slice(0, 160)}`);
  const x = Math.round(rect.x + rect.width / 2);
  const y = Math.round(rect.y + rect.height / 2);
  await cdp.clickAt(x, y, extra);
  await sleep(600);
  return { x, y };
}

// ------------------------------------------------------------- infra -----
function startXvfb() {
  return new Promise((resolve, reject) => {
    const num = DISPLAY.replace(":", "");
    const sock = `/tmp/.X11-unix/X${num}`;
    if (fs.existsSync(sock)) {
      let alive = false;
      try { alive = spawnSync("pgrep", ["-f", `Xvfb ${DISPLAY}`]).status === 0; } catch {}
      if (alive) { log(`Xvfb: dùng chung display ${DISPLAY} (tiến trình còn sống)`); resolve(null); return; }
      log(`Xvfb: socket ${sock} mồ côi, xoá và bật mới`);
      try { fs.unlinkSync(sock); } catch {}
    }
    const xvfb = spawn("Xvfb", [DISPLAY, "-screen", "0", "1920x1080x24", "-nolisten", "tcp"], { stdio: "ignore" });
    (async () => {
      for (let i = 0; i < 40; i++) {
        if (fs.existsSync(sock)) { log(`Xvfb lên: DISPLAY=${DISPLAY}`); resolve(xvfb); return; }
        await sleep(250);
      }
      reject(new Error(`Xvfb không tạo socket ${sock}`));
    })();
  });
}

function snapshotDist() {
  const distDir = path.join(WEB_DIR, "dist");
  const indexHtml = path.join(distDir, "index.html");
  if (!fs.existsSync(indexHtml)) { log("BLOCKER dist: không có apps/web/dist/index.html"); return null; }
  const assetsDir = path.join(distDir, "assets");
  const jsFiles = fs.readdirSync(assetsDir).filter((f) => f.endsWith(".js"));
  // Gate: bundle phải chứa code kéo nhóm drill đợt 242 (moveNestedDeepInnerClips).
  const bundlePath = jsFiles.map((f) => path.join(assetsDir, f))
    .find((p) => fs.readFileSync(p, "utf8").includes("moveNestedDeepInnerClips"));
  if (!bundlePath) {
    log("BLOCKER dist: không bundle nào chứa 'moveNestedDeepInnerClips' (dist cũ hơn code drill?)");
    return null;
  }
  const sha = crypto.createHash("sha256").update(fs.readFileSync(bundlePath)).digest("hex").slice(0, 16);
  const snapDir = path.join(SCRATCH, "dist-snapshot");
  fs.rmSync(snapDir, { recursive: true, force: true });
  fs.cpSync(distDir, snapDir, { recursive: true });
  log(`dist snapshot OK: bundle ${path.basename(bundlePath)} sha256[:16]=${sha} -> ${snapDir}`);
  return { bundle: path.basename(bundlePath), sha, dir: snapDir };
}

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml" };
    const server = http.createServer((req, res) => {
      try {
        const urlPath = decodeURIComponent(new URL(req.url, ORIGIN).pathname);
        let file = path.join(rootDir, urlPath === "/" ? "index.html" : urlPath);
        if (!file.startsWith(rootDir)) { res.writeHead(403); res.end(); return; }
        if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(rootDir, "index.html");
        const ext = path.extname(file);
        const type = mime[ext] || "application/octet-stream";
        const size = fs.statSync(file).size;
        res.writeHead(200, { "Content-Type": type, "Accept-Ranges": "bytes", "Content-Length": size });
        fs.createReadStream(file).pipe(res);
      } catch { res.writeHead(500); res.end(); }
    });
    server.listen(PORT, "127.0.0.1", () => { log(`static server lên tại ${ORIGIN} (root ${rootDir})`); resolve(server); });
    server.on("error", (e) => { log(`static server lỗi: ${e.message}`); resolve(null); });
  });
}

async function startChrome(cdpHolder) {
  for (const bin of BINARIES) {
    if (!fs.existsSync(bin)) { log(`BLOCKER-PIPE ${bin}: không thấy binary`); continue; }
    const profile = fs.mkdtempSync(path.join(os.tmpdir(), "d243-pipe-"));
    const chrome = spawn(bin, [
      "--no-sandbox", "--disable-dev-shm-usage", "--no-first-run",
      "--hide-scrollbars", "--autoplay-policy=no-user-gesture-required",
      "--remote-debugging-pipe", `--user-data-dir=${profile}`,
      "--window-size=1920,1200", "about:blank",
    ], { stdio: ["ignore", "pipe", "pipe", "pipe", "pipe"], env: { ...process.env, DISPLAY } });
    chrome.stderr.on("data", () => {});
    try {
      const cdp = new PipeCdp(chrome);
      await cdp.send("Target.getTargets", {}, undefined, 30000);
      const target = await cdp.send("Target.createTarget", { url: "about:blank" });
      await cdp.send("Target.attachToTarget", { targetId: target.targetId, flatten: true });
      for (let i = 0; i < 50 && !cdp.sessionId; i++) await sleep(100);
      if (!cdp.sessionId) throw new Error("không nhận được sessionId từ Target.attachedToTarget");
      await cdp.send("Page.enable", {}, cdp.sessionId);
      await cdp.send("Runtime.enable", {}, cdp.sessionId);
      log(`pipe OK (${bin})`);
      cdpHolder.chrome = chrome;
      cdpHolder.profile = profile;
      return cdp;
    } catch (e) {
      log(`BLOCKER-PIPE ${bin}: ${e.message}`);
      try { chrome.kill("SIGKILL"); } catch {}
      try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
    }
  }
  return null;
}

// ------------------------------------------------------------- seed ------
function textClip(id, text, start, duration, extra = {}) {
  return { kind: "text", id, text, start, duration,
    style: { fontSize: 48, x: 0.5, y: 0.5 }, ...extra };
}
function seedSpec() {
  return {
    version: "0.2.0",
    meta: { name: "D243 drill group seed", width: 1280, height: 720, fps: 30 },
    tracks: [
      { id: "v", kind: "video", clips: [{
        kind: "nested", id: "N", start: 0, duration: 6, in: 0,
        subSpec: {
          // P1-243-redo: subSpec PHẢI là video-spec hợp lệ (parseProjectText
          // bắt version=0.2.0 + meta) — seed gốc thiếu nên cả spec bị loại,
          // timeline trống (diag 07:07Z: autosave có seed nhưng 0 .tl-clip).
          version: "0.2.0",
          meta: { name: "N sub", width: 1280, height: 720, fps: 30 },
          tracks: [
            { id: "st", kind: "text", clips: [
              textClip("A", "AAA", 0, 2),
              textClip("B", "BBB", 2, 2),
            ] },
            // Neo C [4,6): content end = 6 = duration N (bất biến app).
            { id: "st2", kind: "text", clips: [textClip("C", "CCC", 4, 2)] },
          ],
          adjustmentLayers: [],
        },
      }] },
      { id: "t", kind: "text", clips: [
        textClip("M", "moving", 4, 4, {
          track: { points: [{ t: 0, x: 0.2, y: 0.2 }, { t: 4, x: 0.8, y: 0.8 }] },
        }),
      ] },
    ],
  };
}
function envelope(spec, name) {
  return JSON.stringify({
    format: "vcut-project", formatVersion: 1, appVersion: "0.1.0",
    specVersion: "0.2.0", savedAt: new Date().toISOString(), name, spec,
  });
}

async function loadSession(cdp, seed, name) {
  await cdp.send("Page.navigate", { url: `${ORIGIN}/` }, cdp.sessionId);
  await waitFor(cdp, `document.querySelector('#root') && document.querySelector('#root').children.length > 0`, "React render lần đầu", 60000);
  await cdp.evaluate(`localStorage.setItem("vcut-welcomed", "1"); localStorage.setItem("vcut-studio:autosave:v1", ${JSON.stringify(envelope(seed, name))});`);
  await cdp.send("Page.reload", {}, cdp.sessionId);
  await waitFor(cdp, `document.querySelector('#root') && document.querySelector('#root').children.length > 0`, "React render sau reload", 60000);
  await sleep(1500);
  const relink = await cdp.evaluate(`!!document.querySelector('.modal[aria-label="Media thiếu"]')`);
  if (relink) {
    log("  setup: RelinkPanel hiện (seed không có media mà vẫn hiện?) -> đóng bằng click thật");
    await realClick(cdp, `[...document.querySelectorAll("button")].find((b) => b.title === "Đóng (bỏ qua)")`);
    await waitFor(cdp, `!document.querySelector('.modal[aria-label="Media thiếu"]')`, "RelinkPanel đóng", 15000);
  } else {
    log("  setup: không thấy RelinkPanel");
  }
}

// ------------------------------------------------------------- helpers ---
async function clipInfo(cdp, clipId) {
  return cdp.evaluate(`(() => {
    const el = document.querySelector('.tl-clip[data-clip-id="${clipId}"]');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      left: parseFloat(el.style.left || "0"),
      width: r.width,
      x: r.x, y: r.y, h: r.height,
      selected: el.classList.contains("selected"),
    };
  })()`);
}
async function isSelected(cdp, clipId) {
  const info = await clipInfo(cdp, clipId);
  return info ? info.selected : null;
}
async function pxPerSec(cdp) {
  const b = await clipInfo(cdp, "B");
  const zoom = await cdp.evaluate(`(() => {
    const z = document.querySelector(".tl-zoom input");
    return z ? Number(z.value) : null;
  })()`);
  const fromClip = b ? b.width / 2 : null;
  return { fromClip, zoom, agree: fromClip !== null && zoom !== null ? Math.abs(fromClip - zoom) <= 1 : null };
}
async function readAutosaveNested(cdp) {
  return cdp.evaluate(`(() => {
    try {
      const raw = localStorage.getItem("vcut-studio:autosave:v1");
      if (!raw) return null;
      const spec = JSON.parse(raw).spec;
      const n = spec.tracks.flatMap((t) => t.clips).find((c) => c.id === "N");
      if (!n || !n.subSpec) return null;
      const st = n.subSpec.tracks.find((t) => t.id === "st");
      if (!st) return null;
      const out = {};
      for (const c of st.clips) out[c.id] = { start: c.start, duration: c.duration };
      return out;
    } catch { return null; }
  })()`);
}
async function waitAutosaveNested(cdp, want, timeoutMs = 15000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    const cur = await readAutosaveNested(cdp);
    if (cur && Math.abs(cur.A.start - want.A) < 0.01 && Math.abs(cur.B.start - want.B) < 0.01) return cur;
    await sleep(500);
  }
  return readAutosaveNested(cdp);
}
async function scrubTo(cdp, target) {
  const ruler = await cdp.evaluate(`(() => {
    const el = document.querySelector(".tl-ruler");
    if (!el) return null;
    el.scrollIntoView({ block: "center", inline: "center" });
    const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height };
  })()`);
  if (!ruler) throw new Error("không tìm được .tl-ruler");
  const zoomVal = await cdp.evaluate(`(() => {
    const z = document.querySelector(".tl-zoom input");
    return z ? Number(z.value) : null;
  })()`);
  const pps = zoomVal ?? 60;
  const x = Math.round(ruler.x + target * pps);
  const y = Math.round(ruler.y + ruler.h / 2);
  await cdp.clickAt(x, y);
  await sleep(900);
  const check = await cdp.evaluate(`(() => {
    const el = document.querySelector(".tl-ruler");
    const handle = document.querySelector(".tl-playhead-handle");
    if (!el || !handle) return null;
    const r = el.getBoundingClientRect(), hr = handle.getBoundingClientRect();
    return { raw: (hr.x - r.x) / ${pps} };
  })()`);
  return { target, handleRaw: check ? check.raw : null };
}
/** Tọa độ client trên canvas preview cho 1 điểm project (x,y) theo khung 1280x720. */
async function canvasPoint(cdp, px, py) {
  return cdp.evaluate(`(() => {
    const canvas = document.querySelector("#vcut-preview-wrap canvas");
    if (!canvas) return null;
    const r = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const cw = r.width * dpr, ch = r.height * dpr;
    const scale = Math.min(cw / 1280, ch / 720);
    const offX = (cw - 1280 * scale) / 2;
    const offY = (ch - 720 * scale) / 2;
    return {
      x: Math.round(r.left + (${px} * scale + offX) / dpr),
      y: Math.round(r.top + (${py} * scale + offY) / dpr),
    };
  })()`);
}

// ------------------------------------------------------------- main ------
async function main() {
  fs.mkdirSync(SCRATCH, { recursive: true });
  let xvfb = null;
  let server = null;
  const holder = {};
  let exitCode = 2;
  try {
    xvfb = await startXvfb();
    const snap = snapshotDist();
    if (!snap) throw new Error("BLOCKER dist snapshot");
    server = await startStaticServer(snap.dir);
    if (!server) throw new Error("BLOCKER static server");
    const cdp = await startChrome(holder);
    if (!cdp) throw new Error("BLOCKER chrome");

    await loadSession(cdp, seedSpec(), "D243 drill group seed");
    await waitFor(cdp, `!!document.querySelector('.tl-clip[data-clip-id="N"]')`, "clip nested N trên timeline", 60000);
    log("setup: seed đã load, clip N hiện trên timeline");

    // D1 — double-click N để drill-in.
    const nRect = await findRect(cdp, `document.querySelector('.tl-clip[data-clip-id="N"]')`);
    if (!nRect) throw new Error("D1: không tìm được clip N");
    await cdp.dblClickAt(Math.round(nRect.x + nRect.width / 2), Math.round(nRect.y + nRect.height / 2));
    await sleep(800);
    const drillBar = await cdp.evaluate(`(() => {
      const bar = document.querySelector(".tl-drill-bar");
      if (!bar) return null;
      const cur = bar.querySelector(".tl-drill-current");
      return { hasExit: !!bar.querySelector(".tl-drill-exit"), current: cur ? cur.textContent : null };
    })()`);
    const aVis = await clipInfo(cdp, "A");
    const bVis = await clipInfo(cdp, "B");
    record("D1 double-click N mở drill (breadcrumb + A/B hiện)",
      drillBar !== null && drillBar.hasExit && aVis !== null && bVis !== null,
      `bar=${JSON.stringify(drillBar)} A=${aVis ? "hiện" : "vắng"} B=${bVis ? "hiện" : "vắng"}`);

    // D2 — click A rồi Shift+click B.
    const aRect = await findRect(cdp, `document.querySelector('.tl-clip[data-clip-id="A"]')`);
    await cdp.clickAt(Math.round(aRect.x + aRect.width / 2), Math.round(aRect.y + aRect.height / 2));
    await sleep(400);
    const bRect = await findRect(cdp, `document.querySelector('.tl-clip[data-clip-id="B"]')`);
    // Shift = modifiers 8 (CDP).
    await cdp.clickAt(Math.round(bRect.x + bRect.width / 2), Math.round(bRect.y + bRect.height / 2), { modifiers: 8 });
    await sleep(400);
    const selA = await isSelected(cdp, "A");
    const selB = await isSelected(cdp, "B");
    record("D2 click A + Shift+click B chọn cả nhóm", selA === true && selB === true,
      `A.selected=${selA} B.selected=${selB}`);

    // pps từ hình học clip B (đối chiếu zoom input).
    const ppsInfo = await pxPerSec(cdp);
    const pps = ppsInfo.fromClip ?? 60;
    log(`  pps: clip=${ppsInfo.fromClip} zoom=${ppsInfo.zoom} agree=${ppsInfo.agree} → dùng ${pps}`);

    // D3 — kéo nhóm +1s.
    const before = { A: await clipInfo(cdp, "A"), B: await clipInfo(cdp, "B") };
    const aCenter = { x: Math.round(before.A.x + before.A.width / 2), y: Math.round(before.A.y + before.A.h / 2) };
    await cdp.drag(aCenter.x, aCenter.y, Math.round(aCenter.x + pps * 1.0), aCenter.y);
    await sleep(800);
    const after = { A: await clipInfo(cdp, "A"), B: await clipInfo(cdp, "B") };
    const dA = after.A ? (after.A.left - before.A.left) / pps : NaN;
    const dB = after.B ? (after.B.left - before.B.left) / pps : NaN;
    const saved = await waitAutosaveNested(cdp, { A: 1, B: 3 });
    record("D3 kéo nhóm +1s: A [0,2)→[1,3), B [2,4)→[3,5), offset giữ 2s",
      Math.abs(dA - 1) < 0.04 && Math.abs(dB - 1) < 0.04,
      `ΔA=${dA.toFixed(3)}s ΔB=${dB.toFixed(3)}s autosave=${JSON.stringify(saved)}`);

    // D4 — kéo nhóm +3s (B vượt ngoài nested) → nhóm DỪNG SÁT MÉP (xem
    // header): từ [1,3)/[3,5) chỉ tiến +1s tới [2,4)/[4,6), A/B cùng delta.
    const before4 = { A: await clipInfo(cdp, "A"), B: await clipInfo(cdp, "B") };
    const aCenter4 = { x: Math.round(before4.A.x + before4.A.width / 2), y: Math.round(before4.A.y + before4.A.h / 2) };
    await cdp.drag(aCenter4.x, aCenter4.y, Math.round(aCenter4.x + pps * 3.0), aCenter4.y);
    await sleep(800);
    const after4 = { A: await clipInfo(cdp, "A"), B: await clipInfo(cdp, "B") };
    const dA4 = after4.A ? (after4.A.left - before4.A.left) / pps : NaN;
    const dB4 = after4.B ? (after4.B.left - before4.B.left) / pps : NaN;
    const bEnd4 = after4.B ? (after4.B.left / pps + 2) : NaN;
    record("D4 kéo nhóm +3s bị chặn ở mép: cùng delta +1s, B chạm đúng 6s, không vượt",
      Math.abs(dA4 - 1) < 0.04 && Math.abs(dB4 - 1) < 0.04 && Math.abs(bEnd4 - 6) < 0.04,
      `ΔA=${dA4.toFixed(3)}s ΔB=${dB4.toFixed(3)}s B.end=${bEnd4.toFixed(3)}s`);

    // D5 — nút Thoát về tầng ngoài.
    await realClick(cdp, `document.querySelector(".tl-drill-exit")`);
    await sleep(800);
    const barGone = await cdp.evaluate(`!document.querySelector(".tl-drill-bar")`);
    const nBack = await clipInfo(cdp, "N");
    record("D5 nút Thoát: breadcrumb biến mất, clip N về tầng ngoài",
      barGone === true && nBack !== null, `barGone=${barGone} N=${nBack ? "hiện" : "vắng"}`);

    // D6 — vào lại drill: A/B vẫn ở vị trí mới [2,4)/[4,6) (sau D4 dừng sát mép).
    const nRect2 = await findRect(cdp, `document.querySelector('.tl-clip[data-clip-id="N"]')`);
    await cdp.dblClickAt(Math.round(nRect2.x + nRect2.width / 2), Math.round(nRect2.y + nRect2.height / 2));
    await sleep(800);
    const reA = await clipInfo(cdp, "A");
    const reB = await clipInfo(cdp, "B");
    const sA = reA ? reA.left / pps : NaN;
    const sB = reB ? reB.left / pps : NaN;
    record("D6 vào lại drill: A/B giữ vị trí mới [2,4)/[4,6)",
      Math.abs(sA - 2) < 0.04 && Math.abs(sB - 4) < 0.04,
      `A.start=${sA.toFixed(3)}s B.start=${sB.toFixed(3)}s`);
    // Thoát drill để làm case D7 ở tầng ngoài.
    await realClick(cdp, `document.querySelector(".tl-drill-exit")`);
    await sleep(800);

    // D7 — hit-test chữ chạy (nợ 2): playhead 5s, M ở quỹ đạo (0.35,0.35).
    const sc = await scrubTo(cdp, 5);
    log(`  scrub playhead 5s: handleRaw=${sc.handleRaw}`);
    const ptTrack = await canvasPoint(cdp, 0.35 * 1280, 0.35 * 720);
    const ptStatic = await canvasPoint(cdp, 0.5 * 1280, 0.5 * 720);
    if (!ptTrack || !ptStatic) throw new Error("D7: không tính được tọa độ canvas");
    // Đối chứng TRƯỚC: click vị trí tĩnh (chữ không còn ở đó) → M không được chọn.
    await cdp.clickAt(ptStatic.x, ptStatic.y);
    await sleep(500);
    const selStatic = await isSelected(cdp, "M");
    // Trường hợp chính: click vị trí quỹ đạo → M được chọn.
    await cdp.clickAt(ptTrack.x, ptTrack.y);
    await sleep(500);
    const selTrack = await isSelected(cdp, "M");
    record("D7a click vị trí tĩnh (0.5,0.5): M KHÔNG được chọn (chữ đã chạy đi)",
      selStatic === false, `M.selected=${selStatic}`);
    record("D7b click vị trí quỹ đạo (0.35,0.35): M được chọn",
      selTrack === true, `M.selected=${selTrack}`);

    const fails = results.filter((r) => !r.ok);
    exitCode = fails.length === 0 ? 0 : 1;
    log(`KẾT QUẢ: ${results.length - fails.length}/${results.length} case PASS`);
    if (cdp.exceptions.length > 0) {
      log(`CẢNH BÁO: ${cdp.exceptions.length} page exception: ${JSON.stringify(cdp.exceptions.slice(0, 3))}`);
    }
  } catch (e) {
    log(`BLOCKER/FAIL: ${e.message}`);
    exitCode = 2;
  } finally {
    try {
      fs.mkdirSync(path.dirname(RESULT_JSON), { recursive: true });
      fs.writeFileSync(RESULT_JSON, JSON.stringify({
        at: new Date().toISOString(), exitCode, results, log: logLines,
      }, null, 2));
      log(`kết quả JSON: ${RESULT_JSON}`);
    } catch (e) { log(`ghi JSON lỗi: ${e.message}`); }
    try { if (holder.chrome) holder.chrome.kill("SIGKILL"); } catch {}
    try { if (holder.profile) fs.rmSync(holder.profile, { recursive: true, force: true }); } catch {}
    try { if (server) server.close(); } catch {}
    try { if (xvfb) xvfb.kill("SIGKILL"); } catch {}
  }
  process.exit(exitCode);
}

main();
