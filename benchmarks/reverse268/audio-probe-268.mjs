// audio-probe-268.mjs — Đợt 268 P3: đo J15 live (sàn J 15 s, quyết
// MOI 229 (F-227-P4-9, relocation da chap nhan): PROFILE mac dinh chuyen sang /home (tmp-round268-p3-profiles) thay vi /tmp — tranh ENOSPC tmpfs 512M lam chet sampler nhu dot 226.
// (o2)-213) + đo lại N11b tải ~1 THẬT SỰ + recorder đọc
// partialFailReason + theo dõi decode cửa sổ đầu biến thiên (cả hai
// thước: ctxT click→loaded=1 và lastWindowDecodeMs) + R2 dưới tải vọt
// kéo dài (hog bật từ lúc bấm ngược) + dao động drift tại playhead đóng
// băng (recorder gắn cờ frozen từng mẫu).
// Bản sao của audio-probe-213.mjs, đổi: thư mục ra round268-p3, tên
// file JSON audio-probe-268-<TAG>[-<SUFFIX>].json (SUFFIX từ env
// P268_SUFFIX để rerun không ghi đè — bài học §3.2 đợt 203), port
// 4376/9400 + profile riêng (tránh đụng luồng khác), recorder
// __vcutRec268. Kế thừa từ 213 (F-212-P4-3): (a) `loadTrace` — loadavg
// 4 trường + cpuBusy% lấy mẫu mỗi 268 ms trong lúc ghi, để tra tải
// ĐÚNG LÚC decode xong và TRONG cửa sổ decode (load1 là trung bình 1
// phút nên không đủ nhạy); (b) recorder gắn `phm` (lastWindowPhaseMs:
// phân rã demux/feed/flush/assemble của lần decode cửa sổ vừa xong)
// vào đúng mẫu mà counters windowRebuilds/windowDecodePartial tăng;
// (c) `decodeEnds` — mỗi lần rebuild/cửa sổ đầu hoàn tất, ghi tải +
// cpu tại thời điểm phát hiện (trễ ≤ 268 ms + 1 lần evaluate).
// MỚI đợt 217 — PHA 2 "RE-DECODE" (nguyên nhân partial-decode chậm):
// sau pha 1, dừng ngược → End (playhead về 300 s) → bấm ngược lại,
// ghi thêm 45 s: cửa sổ [270,300] được decode LẦN 2 trong cùng một
// trang/trình duyệt (stopAll xóa slot nên loadSlot decode lại từ đầu
// — không phải cache; mỗi lần decode đều tạo AudioDecoder mới nên
// không có "ấm máy" ở tầng decoder). So sánh flush lần 1 vs lần 2
// của CÙNG cửa sổ: nếu chênh lệch lớn thì dao động flush là ngẫu nhiên
// theo từng lần decode (lập lịch Chromium), không phải do nội dung/vị
// trí cửa sổ. Recorder gắn `ph2` (1 = pha 1, 2 = pha 2) từng mẫu;
// decodeEnds gắn `phase`; JSON ghi `reDecodeStartWallT`. Tắt bằng
// P268_REDECODE=0. Giữ nguyên từ 212: `loadPreClick` (loadavg NGAY
// TRƯỚC khi bấm ngược) — thước cổng N11b; điểm chỉ vào phân phối khi
// load1 lúc này < 1,2. Giữ nguyên từ 208: P268_HOG=1 → sau khi bấm
// ngược, spawn 2 vòng lặp bận node (ép tick đói — VM 1,5 CPU chia sẻ
// nên 2 hog bão hòa CPU), kill sau khi ghi xong; W1-GUARD: đang có;
// trong lúc ghi, poll 268 ms/lần — W1 mở giữa chừng thì kill hog +
// dừng ghi ngay, chờ W1 xóa rồi mới ghi JSON (tối đa 600 s).
// Chạy: P268_AUDIO_VIDEO=<mp4> P268_REC_MS=<ms> P268_FFTSIZE=<n>
//   P268_SUFFIX=<normal|starved> P268_HOG=<0|1>
//   P268_PORT=<p> P268_CDP_PORT=<p> P268_PROFILE=<dir>
//   node audio-probe-268.mjs
// Ghi JSON vào hidden_files/round268-p3/audio-probe-268-<tag>[-suffix].json.
// Giữ nguyên từ 208: recorder ghi thêm `pfr` (partialFailReason từ
// snapshot — lý do partial fail của rebuild hog #1 đợt 207 chưa xác
// định được) + `frozen` (ph bằng mẫu trước — playhead đóng băng);
// W1-GUARD kiểm cả hai đường (repo-root + round268-t4).
import { spawn } from "node:child_process";
import * as fs from "node:fs";
import * as http from "node:http";
import * as path from "node:path";

const HOME = "/home/hatch";
const DIR268 = `${HOME}/workspace/goals/capcut-clone-video-editor/hidden_files/round268-p3`;
const VIDEO = process.env.P268_AUDIO_VIDEO || `${HOME}/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4`;
const TAG = path.basename(VIDEO, ".mp4");
const SUFFIX = process.env.P268_SUFFIX || "";
const OUTTAG = SUFFIX ? `${TAG}-${SUFFIX}` : TAG;
const HOG = process.env.P268_HOG === "1";
const HOG_DELAY_MS = parseInt(process.env.P268_HOG_DELAY_MS || "0", 10);
const HOG_COUNT = parseInt(process.env.P268_HOG_COUNT || "2", 10);
const W1_FILE_T4 = `${HOME}/workspace/goals/capcut-clone-video-editor/hidden_files/round268-t4/W1-ACTIVE`;
const W1_FILE_HF = `${HOME}/workspace/goals/capcut-clone-video-editor/hidden_files/W1-ACTIVE`;
const W1_FILE_ROOT = `${HOME}/workspace/repo-1/W1-ACTIVE`;
const hasW1 = () => fs.existsSync(W1_FILE_T4) || fs.existsSync(W1_FILE_HF) || fs.existsSync(W1_FILE_ROOT);
const REC_MS = parseInt(process.env.P268_REC_MS || "40000", 10);
const REDECODE = process.env.P268_REDECODE !== "0";
const REDECODE_MS = parseInt(process.env.P268_REDECODE_MS || "45000", 10);
const FFTSIZE = parseInt(process.env.P268_FFTSIZE || "2048", 10);
const DIST = `${HOME}/workspace/repo-1/apps/web/dist`;
const PORT = parseInt(process.env.P268_PORT || "4376", 10);
const CDP_PORT = parseInt(process.env.P268_CDP_PORT || "9400", 10);
const PROFILE = process.env.P268_PROFILE || `/home/hatch/workspace/tmp-round268-p3-profiles/round268-p3-profile-${OUTTAG}`;
const CHROME = `${HOME}/.cache/ms-playwright/chromium-1254/chrome-linux64/chrome`;
if (hasW1()) { console.log(`${new Date().toISOString()} W1-ACTIVE dang co (t4/hf/repo-root) — khong chay probe (P3-268 W1 guard, kiem CA BA duong)`); process.exit(3); }

const bundleBefore = (() => {
  try {
    return fs.readdirSync(`${DIST}/assets`).filter((f) => f.startsWith("index-") && f.endsWith(".js")).sort();
  } catch { return []; }
})();

const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const server = http.createServer((req, res) => {
  try {
    const urlPath = decodeURIComponent(new URL(req.url, `http://127.0.0.1:${PORT}`).pathname);
    let file = path.join(DIST, urlPath === "/" ? "index.html" : urlPath);
    if (!file.startsWith(DIST)) { res.writeHead(403); res.end(); return; }
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(DIST, "index.html");
    res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
    fs.createReadStream(file).pipe(res);
  } catch { res.writeHead(500); res.end(); }
});
await new Promise((r) => server.listen(PORT, "127.0.0.1", r));

const chrome = spawn(CHROME, [
  "--headless=new", "--no-sandbox", "--disable-gpu",
  `--remote-debugging-port=${CDP_PORT}`,
  `--user-data-dir=${PROFILE}`,
  "--autoplay-policy=no-user-gesture-required", "about:blank",
], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets = null;
for (let i = 0; i < 90; i++) {
  try {
    targets = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`)).json();
    if (targets.length) break;
  } catch {}
  await sleep(500);
}
if (!targets?.length) throw new Error("không lấy được CDP targets");
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let msgId = 0;
const pending = new Map();
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
};
function cdp(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++msgId;
    pending.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
    setTimeout(() => { if (pending.has(id)) { pending.delete(id); reject(new Error(`CDP timeout ${method}`)); } }, 60000);
  });
}
async function ev(expr) {
  const r = await cdp("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.result?.exceptionDetails) throw new Error(`evaluate lỗi: ${JSON.stringify(r.result.exceptionDetails).slice(0, 400)}`);
  return r.result?.result?.value;
}
const log = (...a) => console.log(`[${new Date().toISOString().slice(11, 19)}]`, ...a);
const loadavg = () => { try { return fs.readFileSync("/proc/loadavg", "utf8").trim().split(/\s+/).slice(0, 3).join(" "); } catch { return "?"; } };
// Đợt 217 P3 (F-212-P4-3): loadavg ĐẦY ĐỦ 4 trường (kèm running/total —
// số tiến trình đang chạy NGAY LÚC ĐÓ, nhạy hơn load1 là trung bình
// 1 phút) + cpuBusy% từ /proc/stat (delta giữa 2 lần đọc liên tiếp).
const loadavgFull = () => {
  try {
    const p = fs.readFileSync("/proc/loadavg", "utf8").trim().split(/\s+/);
    return { l1: +p[0], l5: +p[1], l15: +p[2], running: +p[3].split("/")[0], total: +p[3].split("/")[1] };
  } catch { return null; }
};
const cpuTimes = () => {
  try {
    const f = fs.readFileSync("/proc/stat", "utf8").split("\n")[0].split(/\s+/).slice(1).map(Number);
    const idle = (f[3] || 0) + (f[4] || 0);
    const total = f.reduce((a, b) => a + (Number.isFinite(b) ? b : 0), 0);
    return { idle, total };
  } catch { return null; }
};
let prevCpu = null;
const sampleLoad = () => {
  const la = loadavgFull();
  const cpu = cpuTimes();
  let busy = null;
  if (cpu && prevCpu && cpu.total > prevCpu.total) busy = +(100 * (1 - (cpu.idle - prevCpu.idle) / (cpu.total - prevCpu.total))).toFixed(1);
  if (cpu) prevCpu = cpu;
  return { t: Date.now(), ...(la || { l1: null, l5: null, l15: null, running: null, total: null }), cpuBusyPct: busy };
};

// Recorder trong trang: mẫu mỗi ~10 ms (setInterval), nhẹ (không wave).
const RECORDER_FN = `(()=>{
  window.__vcutRec268 = [];
  window.__vcutRec268Timer = setInterval(()=>{
    try {
      const an = window.__vcutAudioAnalyser; if(!an||!an.context) return;
      const sr = an.context.sampleRate;
      const f = new Uint8Array(an.frequencyBinCount); an.getByteFrequencyData(f);
      let pk=0, pi=0; for(let i=0;i<f.length;i++){ if(f[i]>pk){pk=f[i];pi=i;} }
      const td = new Uint8Array(an.fftSize); an.getByteTimeDomainData(td);
      let sq=0, mn=255, mx=0, zc=0, prev=0;
      for(let i=0;i<td.length;i++){ const v=td[i]; if(v<mn)mn=v; if(v>mx)mx=v; const d=(v-128)/128; sq+=d*d; const sgn=d>0?1:(d<0?-1:0); if(sgn!==0){ if(prev!==0&&sgn!==prev)zc++; prev=sgn; } }
      const ra = window.__vcutReverseAudio||null;
      const hs = window.__vcutHoldStats||null;
      // Đợt 208 P3 (giữ nguyên đợt 217): _ph dùng chung cho ph + frozen; pfr = lý do partial
      // fail gần nhất (snapshot.partialFailReason — sticky, chỉ đổi khi
      // có lần partial fail mới); frozen = ph bằng đúng mẫu trước
      // (playhead đóng băng — drift dao động do C3-loop lặp đoạn).
      const _ph = ra?ra.lastPlayheadSec:null;
      const _prev = window.__vcutRec268.length ? window.__vcutRec268[window.__vcutRec268.length-1] : null;
      // Đợt 217 P3: gắn phm (phân rã decode cửa sổ vừa xong) vào đúng
      // mẫu mà counters đổi (cửa sổ đầu hoặc rebuild hoàn tất) — các
      // mẫu khác bỏ qua để khỏi phình JSON.
      const _c = ra?ra.counters:null;
      const _pc = _prev? _prev.c : null;
      const _changed = _c && (!_pc || _c.windowRebuilds !== _pc.windowRebuilds || _c.windowDecodePartial !== _pc.windowDecodePartial || _c.windowDecodeCached !== _pc.windowDecodeCached || _c.windowDecodeFull !== _pc.windowDecodeFull);
      const _phm = _changed ? (ra?ra.lastWindowPhaseMs ?? null : null) : undefined;
      window.__vcutRec268.push({ t: performance.now(), ctxT: an.context.currentTime,
        ph: _ph, ph2: window.__vcutRec268Phase||1, rms: +Math.sqrt(sq/td.length).toFixed(4),
        peakHz: Math.round(pi*sr/an.fftSize), peakMag: pk, waveMin: mn, waveMax: mx,
        zcrHz: Math.round(zc*sr/(2*td.length)), sr, fftSize: an.fftSize,
        c: ra?ra.counters:null, loaded: ra?ra.loaded:null,
        pfr: ra?ra.partialFailReason:null, phm: _phm,
        frozen: (_ph !== null && _prev && _prev.ph !== null && _ph === _prev.ph),
        draw: hs?hs.draw:null, hold: hs?hs.hold:null, skip: hs?hs.skip:null });
    } catch(e){}
  }, 10);
  return true;
})()`;

const SAMPLE_FN = `(()=>{
  const td=document.querySelector(".time-display");
  const revAudio = window.__vcutReverseAudio||null;
  const audio = (()=>{try{const an=window.__vcutAudioAnalyser; if(!an||!an.context) return null; const sr=an.context.sampleRate; const f=new Uint8Array(an.frequencyBinCount); an.getByteFrequencyData(f); let pk=0,pi=0; for(let i=0;i<f.length;i++){if(f[i]>pk){pk=f[i];pi=i;}} const td2=new Uint8Array(an.fftSize); an.getByteTimeDomainData(td2); let sq=0,mn=255,mx=0,zc=0,prev=0; for(let i=0;i<td2.length;i++){const v=td2[i]; if(v<mn)mn=v; if(v>mx)mx=v; const d=(v-128)/128; sq+=d*d; const sgn=d>0?1:(d<0?-1:0); if(sgn!==0){if(prev!==0&&sgn!==prev)zc++; prev=sgn;}} return {peakHz: Math.round(pi*sr/an.fftSize), peakMag: pk, rms: +Math.sqrt(sq/td2.length).toFixed(4), waveMin: mn, waveMax: mx, zcrHz: Math.round(zc*sr/(2*td2.length)), sr, fftSize: an.fftSize};}catch(e){return {error:String(e)};}})();
  return {t: Date.now(), timeText: td?(td.textContent||"").trim():null, playheadSec: (revAudio&&typeof revAudio.lastPlayheadSec==="number")?revAudio.lastPlayheadSec:null, revAudio, audio};
})()`;

try {
  await cdp("Page.enable");
  await cdp("Runtime.enable");
  await cdp("DOM.enable");
  await cdp("Page.navigate", { url: `http://127.0.0.1:${PORT}/` });
  await sleep(2000);
  await ev(`(()=>{localStorage.setItem("vcut-welcomed","1"); localStorage.setItem("vcut-studio:autosave:v1", JSON.stringify({format:"vcut-project",formatVersion:1,appVersion:"0.1.0",specVersion:"1",savedAt:new Date().toISOString(),name:"audio198 seed",spec:{version:"0.2.0",meta:{name:"audio198",width:1280,height:720,fps:30},tracks:[]}})); return true;})()`);
  await cdp("Page.navigate", { url: `http://127.0.0.1:${PORT}/` });
  let ready = false;
  for (let i = 0; i < 60 && !ready; i++) { await sleep(1000); ready = await ev(`!!(document.querySelector("canvas.preview-canvas") && document.querySelector(".transport"))`).catch(() => false); }
  if (!ready) throw new Error("app không ready sau 60s");
  log(`app ready, video=${VIDEO}, bundle=${JSON.stringify(bundleBefore)}, load ${loadavg()}`);
  const fftSet = await ev(`(()=>{const an=window.__vcutAudioAnalyser; if(!an) return "no-analyser"; an.fftSize=${FFTSIZE}; return an.fftSize+"@"+an.context.sampleRate;})()`).catch((e) => `loi: ${String(e).slice(0, 120)}`);
  log(`fftSize dat: ${fftSet} (yeu cau ${FFTSIZE})`);
  const base = path.basename(VIDEO);
  const doc = await cdp("DOM.getDocument", { depth: 0 });
  const q = await cdp("DOM.querySelector", { nodeId: doc.result.root.nodeId, selector: ".mediabin input[type=file]" });
  if (!q.result?.nodeId) throw new Error("không tìm thấy input file MediaBin");
  const o = await cdp("DOM.resolveNode", { nodeId: q.result.nodeId });
  const objectId = o.result?.object?.objectId;
  if (!objectId) throw new Error("không resolve được input file");
  await cdp("DOM.setFileInputFiles", { files: [VIDEO], objectId });
  let imported = false;
  for (let i = 0; i < 60 && !imported; i++) {
    await sleep(1000);
    const names = await ev(`[...document.querySelectorAll(".media-name")].map((el)=>(el.textContent||"").trim())`).catch(() => []);
    imported = names.some((n) => n.includes(base));
  }
  if (!imported) throw new Error(`import ${base} không hiện sau 60s`);
  let durKnown = false;
  for (let i = 0; i < 30 && !durKnown; i++) { await sleep(1000); durKnown = await ev(`!!document.querySelector(".media-dur")`).catch(() => false); }
  if (!durKnown) throw new Error("MediaBin chưa đo xong duration sau 30s");
  const addRes = await ev(`(()=>{const cards=[...document.querySelectorAll(".media-grid > *")]; const card=cards.find((c)=>(c.querySelector(".media-name")?.textContent||"").includes(${JSON.stringify(base)})); if(!card) return "no-card"; const btn=card.querySelector(".media-add"); if(!btn) return "no-btn"; btn.click(); return "clicked";})()`);
  if (addRes !== "clicked") throw new Error(`không bấm được nút Thêm: ${addRes}`);
  await sleep(2000);
  log("clip đã thêm");
  // FIX 268 (Giai doan 1 UI moi): nut phat/tam dung doi tu glyph text "▶"/"⏸" sang icon Lucide SVG
  // (TopBar.tsx) nen textContent khong con chua glyph — chon theo aria-label i18n vi
  // ("Phát (Space)"/"Tạm dừng (Space)"); nut nguoc van aria-label "Phát ngược". Cung onClick nhu cu.
  const clickTransport = async (want) => ev(`((want)=>{const btns=[...document.querySelectorAll(".transport button")]; const lbl = want==="reverse" ? "Phát ngược" : want==="▶" ? "Phát (Space)" : want==="⏸" ? "Tạm dừng (Space)" : want; const b = btns.find((x)=>x.getAttribute("aria-label")===lbl); if(!b) return "no-btn"; b.click(); return "clicked";})(${JSON.stringify(want)})`);
  const fwdClick = await clickTransport("▶");
  if (fwdClick !== "clicked") throw new Error("không bấm được nút phát xuôi");
  const fwdSamples = [];
  for (let i = 0; i < 6; i++) { await sleep(500); fwdSamples.push(await ev(SAMPLE_FN)); }
  await clickTransport("⏸");
  log(`xuôi: ${fwdSamples.map((s) => `${s.audio?.peakHz ?? "?"}Hz/rms${s.audio?.rms ?? "?"}`).join(" | ")}`);
  await ev(`(()=>{const ev2=new KeyboardEvent("keydown",{key:"End",code:"End",bubbles:true}); window.dispatchEvent(ev2); return true;})()`);
  await sleep(1000);
  await ev(`(()=>{const an=window.__vcutAudioAnalyser; if(an) an.fftSize=${FFTSIZE}; return true;})()`).catch(() => false);
  // Bật recorder TRƯỚC khi bấm ngược, ghi mốc click (performance.now).
  // Đợt 217 P3 (phương pháp mới theo §3-211): đo tải NGAY TRƯỚC click
  // ngược (loadPreClick) — thước cổng N11b: điểm chỉ vào phân phối khi
  // load1 lúc này < 1,2 (đo sau khi Chrome + import + phát xuôi xong,
  // tức là tải thật lúc bấm, không phải tải lúc vòng đợi trip).
  await ev(RECORDER_FN);
  const loadPreClick = loadavg();
  const revClick = await clickTransport("reverse");
  if (revClick !== "clicked") throw new Error("không bấm được nút Phát ngược");
  const revClickT = Date.now();
  const clickPerfT = await ev(`(()=>{window.__vcutRec268ClickT = performance.now(); return window.__vcutRec268ClickT;})()`);
  const loadStart = loadavg();
  // Hog: ép tick đói — spawn SAU khi bấm ngược (tránh nhiễm setup/import),
  // có thể delay tới sau khi tiếng đã lên (P268_HOG_DELAY_MS) để đói
  // đúng lúc ĐANG PHÁT thay vì lúc decode.
  let hogs = [];
  const killHogs = () => { for (const h of hogs) { try { h.kill("SIGKILL"); } catch {} } hogs = []; };
  const startHog = () => {
    if (!HOG || hogs.length) return;
    for (let i = 0; i < HOG_COUNT; i++) hogs.push(spawn("node", ["-e", "while(true){Math.sqrt(Math.random())}"], { stdio: "ignore" }));
    log(`hog ON x${HOG_COUNT} (delay ${HOG_DELAY_MS} ms): ${hogs.map((h) => h.pid).join(",")} — load truoc hog ${loadavg()}`);
  };
  if (HOG_DELAY_MS <= 0) startHog();
  log(`da bam nguoc, ghi ${REC_MS} ms o ~10 ms/mau${HOG ? ` (HOG delay ${HOG_DELAY_MS} ms)` : ""}`);
  // Ghi có W1-guard: poll 268 ms/lần; W1 mở giữa chừng → kill hog + dừng ngay.
  // Đợt 217 P3 (F-212-P4-3): mỗi bước lấy mẫu tải (loadTrace) + đọc
  // counters để phát hiện decode xong (windowRebuilds tăng / lần load
  // cửa sổ đầu) — ghi tải ĐÚNG LÚC decode xong (trễ ≤ 268 ms + 1 lần
  // evaluate). loadTrace giữ nguyên cả khi pass bị W1 cắt giữa chừng.
  let abortedW1 = false;
  let waitedMs = 0;
  let phaseNo = 1;
  let reDecodeStartWallT = null;
  let reDecodeRan = false;
  const loadTrace = [sampleLoad()];
  const decodeEnds = [];
  let prevSnap = null;
  let seenFirst = false;
  const pollCounters = async () => {
    try {
      return await ev(`(()=>{const ra=window.__vcutReverseAudio||null; const c=ra?ra.counters:null; return c?{rb:c.windowRebuilds, part:c.windowDecodePartial, cached:c.windowDecodeCached, full:c.windowDecodeFull, lastMs:c.lastWindowDecodeMs, pre:c.preloadSecUsed, phm:ra.lastWindowPhaseMs??null}:null;})()`);
    } catch { return null; }
  };
  while (waitedMs < REC_MS) {
    if (hasW1()) { abortedW1 = true; log("W1-ACTIVE xuat hien giua pass — kill hog, dung ghi"); break; }
    if (HOG && waitedMs >= HOG_DELAY_MS) startHog();
    const step = Math.min(268, REC_MS - waitedMs);
    await sleep(step); waitedMs += step;
    loadTrace.push(sampleLoad());
    const snap = await pollCounters();
    if (snap && prevSnap) {
      let kind = null;
      if (snap.rb > prevSnap.rb) kind = "rebuild";
      else if (snap.part > prevSnap.part || snap.cached > prevSnap.cached || snap.full > prevSnap.full) kind = seenFirst ? "other" : "first";
      if (kind) {
        const lt = loadTrace[loadTrace.length - 1];
        decodeEnds.push({ kind, phase: phaseNo, rebuildIdx: snap.rb, wallT: Date.now(), decodeMs: snap.lastMs, preloadSec: snap.pre, phm: snap.phm, load1: lt.l1, load5: lt.l5, running: lt.running, cpuBusyPct: lt.cpuBusyPct, pollStepMs: 268 });
        if (kind === "first") seenFirst = true;
      }
    }
    if (snap) prevSnap = snap;
  }
  // Đợt 217 P3 — PHA 2 "RE-DECODE": decode lại cửa sổ [270,300] trong
  // cùng trang (dừng ngược gọi stopAll → xóa slot; bấm ngược lại từ
  // 300 s thì loadSlot decode lại cửa sổ đầu từ đầu — không phải cache;
  // mỗi lần decode đều tạo AudioDecoder mới nên không có "ấm máy" ở
  // tầng decoder). So flush lần 1 vs lần 2 của CÙNG cửa sổ.
  // Đặt cờ pha 2 NGAY khi vòng pha 1 kết thúc (trước khi dừng ngược):
  // các mẫu trong khoảng dừng/End/bấm lại là im lặng có chủ đích, phải
  // gắn pha 2 để khỏi nhiễm thước RMS=0 của pha 1.
  await ev(`(()=>{window.__vcutRec268Phase = 2; return true;})()`).catch(() => false);
  if (!abortedW1 && REDECODE) {
    await clickTransport("reverse"); // dừng ngược pha 1
    await ev(`(()=>{const ev2=new KeyboardEvent("keydown",{key:"End",code:"End",bubbles:true}); window.dispatchEvent(ev2); return true;})()`);
    await sleep(1000);
    const phAfterEnd = await ev(`(()=>{const ra=window.__vcutReverseAudio||null; return ra?ra.lastPlayheadSec:null;})()`).catch(() => null);
    log(`pha 2: da End, playhead=${phAfterEnd} (ky vong ~300)`);
    phaseNo = 2;
    reDecodeStartWallT = Date.now();
    const revClick2 = await clickTransport("reverse");
    if (revClick2 !== "clicked") { log("pha 2: KHONG bam duoc nut nguoc — bo pha 2"); }
    else {
      reDecodeRan = true;
      log(`pha 2: da bam nguoc lai, ghi them ${REDECODE_MS} ms`);
      let waited2 = 0;
      while (waited2 < REDECODE_MS) {
        if (hasW1()) { abortedW1 = true; log("W1-ACTIVE xuat hien giua pha 2 — kill hog, dung ghi"); break; }
        const step = Math.min(268, REDECODE_MS - waited2);
        await sleep(step); waited2 += step;
        loadTrace.push(sampleLoad());
        const snap = await pollCounters();
        if (snap && prevSnap) {
          let kind = null;
          if (snap.rb > prevSnap.rb) kind = "rebuild";
          else if (snap.part > prevSnap.part || snap.cached > prevSnap.cached || snap.full > prevSnap.full) kind = "redecode";
          if (kind) {
            const lt = loadTrace[loadTrace.length - 1];
            decodeEnds.push({ kind, phase: phaseNo, rebuildIdx: snap.rb, wallT: Date.now(), decodeMs: snap.lastMs, preloadSec: snap.pre, phm: snap.phm, load1: lt.l1, load5: lt.l5, running: lt.running, cpuBusyPct: lt.cpuBusyPct, pollStepMs: 268 });
          }
        }
        if (snap) prevSnap = snap;
      }
      log(`pha 2 xong, waited=${waited2} ms`);
    }
  }
  if (abortedW1) killHogs();
  const loadMid = loadavg();
  const recCount = await ev(`window.__vcutRec268 ? window.__vcutRec268.length : -1`);
  await ev(`(()=>{try{clearInterval(window.__vcutRec268Timer);}catch(e){} return true;})()`);
  await clickTransport("reverse"); // dừng
  killHogs();
  const records = await ev(`window.__vcutRec268 || []`);
  const countersEnd = records.length ? records[records.length - 1]?.c || null : null;
  const bundleAfter = (() => {
    try {
      return fs.readdirSync(`${DIST}/assets`).filter((f) => f.startsWith("index-") && f.endsWith(".js")).sort();
    } catch { return []; }
  })();
  const bootId = (()=>{ try { return fs.readFileSync("/proc/sys/kernel/random/boot_id","utf8").trim(); } catch { return "?"; } })();
  const bootBtime = (()=>{ try { const m = fs.readFileSync("/proc/stat","utf8").match(/^btime (\d+)/m); return m ? parseInt(m[1],10) : null; } catch { return null; } })();
  const bootNum = (()=>{ const v = parseInt(process.env.P268_BOOT_NUM || "", 10); return Number.isFinite(v) ? v : null; })();
  const out = { boot: { num: bootNum, bootId, btime: bootBtime }, video: VIDEO, dist: DIST, bundleBefore, bundleAfter, loadPreClick, loadStart, loadMid, loadEnd: loadavg(), hog: HOG, abortedW1, waitedMs, reDecodeRan, reDecodeStartWallT, reDecodeMs: REDECODE_MS, fwdSamples, records, recCount, clickPerfT, revClickT, recMs: REC_MS, fftSize: FFTSIZE, ruler: TAG.includes("chirp-70s") ? "sweep-70s f=300+38.5714*t" : "periodic-10s f=300+270*(t mod 10)", countersEnd, loadTrace, decodeEnds };
  // Đợt 217 P3 (F-215-T4-1): giết Chrome NGAY sau khi đã lấy xong records,
  // TRƯỚC khi chờ W1 xóa để ghi JSON — tránh Chrome chạy xuyên cửa yên
  // (đợt 215 Chrome còn sống 28,4% CPU lúc 15:42:31Z trong W1a vì probe
  // chờ ghi JSON mà chưa giết Chrome; finally vẫn giết lại — an toàn).
  try { chrome.kill("SIGKILL"); } catch {}
  // W1-deferred write: chờ W1 xóa (tối đa 600 s) rồi mới ghi JSON.
  let wroteDuringW1 = false;
  if (hasW1()) {
    log("W1-ACTIVE dang co truoc khi ghi JSON — cho toi da 600 s");
    for (let i = 0; i < 600 && hasW1(); i++) await sleep(1000);
    wroteDuringW1 = hasW1();
    if (wroteDuringW1) log("CANH BAO: W1 van con sau 600 s — ghi JSON bat buoc, ghi nhan vi pham");
  }
  out.wroteDuringW1 = wroteDuringW1;
  fs.writeFileSync(`${DIR268}/audio-probe-268-${OUTTAG}.json`, JSON.stringify(out, null, 2));
  // Tóm tắt nhanh (chi tiết trong analyze201.py).
  const sounding = records.filter((r) => r.rms > 0);
  const rmsVals = sounding.map((r) => r.rms);
  const c0 = records.find((r) => r.c)?.c || {};
  const cN = countersEnd || {};
  const d = (k) => (cN[k] ?? 0) - (c0[k] ?? 0);
  const IS_CHIRP70 = TAG.includes("chirp-70s");
  const SLOPE = IS_CHIRP70 ? 2700 / 70 : 270;
  const driftOf = (r) => {
    if (r.ph === null || typeof r.peakHz !== "number") return null;
    if (IS_CHIRP70) return (r.peakHz - 300) / SLOPE - r.ph;
    let ta = ((r.peakHz - 300) / 270) % 10; if (ta < 0) ta += 10;
    let dd = (ta - (r.ph % 10)) % 10; if (dd > 5) dd -= 10; if (dd < -5) dd += 10;
    return dd;
  };
  const BIN_HZ = records.find((r) => r.sr && r.fftSize) ? records.find((r) => r.sr && r.fftSize).sr / records.find((r) => r.sr && r.fftSize).fftSize : 24;
  const statStr = (vals) => {
    if (!vals.length) return "?";
    const a = vals.map((x) => Math.abs(x)).sort((x, y) => x - y);
    return `n=${vals.length} med=${a[Math.floor(a.length / 2)].toFixed(3)} p90=${a[Math.floor(a.length * 0.9)].toFixed(3)} max=${a[a.length - 1].toFixed(3)}`;
  };
  const drifts = sounding.map(driftOf).filter((x) => x !== null);
  // S2-clean: peakHz dịch < 1 bin so với mẫu sounding trước, playhead chạy >= 0,15 s.
  const lagIdx = new Set();
  for (let i = 1; i < sounding.length; i++) {
    const s = sounding[i], p = sounding[i - 1];
    if (Math.abs(s.peakHz - p.peakHz) <= BIN_HZ && s.ph !== null && p.ph !== null && Math.abs(s.ph - p.ph) >= 0.15) lagIdx.add(i);
  }
  const cleanDrifts = sounding.filter((_, i) => !lagIdx.has(i)).map(driftOf).filter((x) => x !== null);
  const loadMs = (() => { const f = records.find((r) => (r.loaded ?? 0) >= 1); return f ? Math.round(f.t - clickPerfT) : null; })();
  const firstSound = sounding[0];
  const pfrSeenIdx = records.findIndex((r) => r.pfr !== null && r.pfr !== undefined);
  const pfrSeenN = records.filter((r) => r.pfr !== null && r.pfr !== undefined).length;
  const pfrLast = pfrSeenIdx >= 0 ? records.filter((r) => r.pfr !== null && r.pfr !== undefined).slice(-1)[0].pfr : null;
  const frozenN = records.filter((r) => r.frozen === true).length;
  log(`KET LUAN ${OUTTAG}: records ${records.length} (recCount luc dung ${recCount}), sounding ${sounding.length}, RMS ${rmsVals.length ? Math.min(...rmsVals).toFixed(4) : "?"}–${rmsVals.length ? Math.max(...rmsVals).toFixed(4) : "?"}; drift peakHz/ph THO ${statStr(drifts)} | LOC-S2 ${statStr(cleanDrifts)} (lag ${lagIdx.size}, bin ${BIN_HZ.toFixed(2)}Hz, bar 0,5s); holdMaxSec ${(cN.holdMaxSec ?? 0).toFixed(3)}s holdCapStop Δ=${d("holdCapStop")} holdStop Δ=${d("holdStop")} holdKeep Δ=${d("holdKeep")} restart Δ=${d("restart")} restartExact Δ=${d("restartExact")} playOk Δ=${d("playOk")} playFalse Δ=${d("playFalse")} playClamped Δ=${d("playClamped")} windowRebuilds Δ=${d("windowRebuilds")} Δpartial=${d("windowDecodePartial")} Δcached=${d("windowDecodeCached")} Δfull=${d("windowDecodeFull")} ΔpartialFail=${d("partialFail")} holdBranchRestart Δ=${d("holdBranchRestart")} preloadR2 Δ=${d("preloadR2Triggers")} preloadFB Δ=${d("preloadFallbackTriggers")} preloadEsc Δ=${d("preloadEscalations")} preloadSecUsed=${cN.preloadSecUsed ?? "?"} lastWinDecodeMs=${cN.lastWindowDecodeMs ?? "?"}; load cua so dau ${loadMs ?? "?"}ms; ph ${firstSound ? firstSound.ph : "?"}→${sounding.length ? sounding[sounding.length - 1].ph : "?"}; bundle ${JSON.stringify(bundleBefore)} → ${JSON.stringify(bundleAfter)}; hog=${HOG} abortedW1=${abortedW1} wroteDuringW1=${wroteDuringW1} load ${loadPreClick} (ngay truoc click) | ${loadStart} → ${loadMid} → ${loadavg()}; pfr: ${pfrSeenN} rec, firstIdx=${pfrSeenIdx}, last=${pfrLast === null ? "null" : JSON.stringify(pfrLast)}; frozen rec ${frozenN}/${records.length}`);
  // Đợt 217 P3: tóm tắt tải lúc decode xong (decodeEnds) + loadTrace.
  const cpuVals = loadTrace.map((s) => s.cpuBusyPct).filter((x) => x !== null);
  log(`LOADTRACE n=${loadTrace.length} (268 ms/mau) cpuBusy% min=${cpuVals.length ? Math.min(...cpuVals) : "?"} max=${cpuVals.length ? Math.max(...cpuVals) : "?"} mean=${cpuVals.length ? (cpuVals.reduce((a, b) => a + b, 0) / cpuVals.length).toFixed(1) : "?"}`);
  for (const de of decodeEnds) {
    const ph = de.phm ? `ph demux=${de.phm.demuxMs} feed=${de.phm.feedMs} flush=${de.phm.flushMs} asm=${de.phm.assembleMs} total=${de.phm.totalMs} frames=${de.phm.framesFed} path=${de.phm.path}` : "phm=null";
    log(`DECODE-END ${de.kind} #${de.rebuildIdx}: decode=${de.decodeMs} ms preload=${de.preloadSec} s load1=${de.load1} run=${de.running} cpu=${de.cpuBusyPct}% — ${ph}`);
  }
} finally {
  try { ws.close(); } catch {}
  try { chrome.kill("SIGKILL"); } catch {}
  await sleep(2000);
  server.close();
}
