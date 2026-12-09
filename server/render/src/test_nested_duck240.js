#!/usr/bin/env node
/**
 * test_nested_duck240.js — Test cho remap ducking.voiceTrackId trỏ vào
 * track trong project con (đợt 240 P1, Phase 9).
 *
 * Chạy: node src/test_nested_duck240.js (từ server/render/).
 * Thoát 0 khi tất cả pass, 1 khi có fail. Chỉ test ở tầng flatten
 * (require nested.js, không chạy render worker, không cần FFmpeg/media):
 * render MP4 thật có ducking lồng nhau được đo riêng ở scratch đợt 240
 * (render240-duck-results.json) + LIMITS.
 *
 * Quy tắc remap (xem nested.js flattenSpecForRender):
 *   D1  voiceTrackId trong subSpec, không đụng id ngoài → remap
 *       "<nested>__<subTrackId>" + warning.
 *   D2  track NGOÀI cùng id nhưng kind video (không phải audio) →
 *       remap vào track con (đây là case duck240: id "v" vừa là track
 *       video ngoài vừa là track giọng trong subSpec; pre-fix render
 *       cảnh báo "không phải track audio" và bỏ ducking).
 *   D3  track ngoài cùng id mà LÀ audio → GIỮ NGUYÊN (outer thắng).
 *   D4  cùng id track con ở 2 clip lồng nhau khác nhau → throw mơ hồ.
 *   D5  voiceTrackId không trỏ vào đâu cả → giữ nguyên, không throw.
 *   D6  ducking.enabled === false → giữ nguyên (không đọc voiceTrackId).
 *   D7  không có field ducking → spec phẳng không đổi, không crash.
 *   D8  lồng 2 cấp: voiceTrackId "v" ở tầng sâu nhất →
 *       "N1__N2__v" (cả dạng "N2__v" cũng khớp).
 *   D9  spec phẳng cũ có ducking → giữ nguyên voiceTrackId (hồi quy).
 *   D10 clip giọng bị cửa sổ cắt hết (track con không còn) → giữ nguyên,
 *       render.js cảnh báo như cũ.
 */
"use strict";

const { flattenSpecForRender } = require("./nested");

let failures = 0;
let checks = 0;
function check(name, cond, extra = "") {
  checks += 1;
  if (cond) console.log(`  PASS ${name}`);
  else { failures += 1; console.log(`  FAIL ${name}${extra ? ` — ${extra}` : ""}`); }
}
function throws(fn, re) {
  try { fn(); return false; }
  catch (e) { return !re || re.test(e.message); }
}
const DUCK = { enabled: true, voiceTrackId: "v", thresholdDb: -31, ratio: 4,
  attackMs: 20, releaseMs: 250, duckAmountDb: 12 };
const meta = { name: "duck240-test", width: 320, height: 240, fps: 30 };
const vclip = (id, src, start, duration) =>
  ({ kind: "video", id, src, start, duration, in: 0, out: duration });
const aclip = (id, src, start, duration) =>
  ({ kind: "audio", id, src, start, duration, in: 0, out: duration });
const vbase = { id: "vbase", kind: "video", clips: [vclip("vc", "black.mp4", 0, 4)] };
const music = { id: "m", kind: "audio", clips: [aclip("tm", "tone.wav", 0, 4)] };
// Nested N [0,4) chứa 1 track audio "v" với giọng [1,3).
function nestedVoice(nestedId = "N", voiceId = "v", voiceClip = aclip("tv", "tone880.wav", 1, 2)) {
  return { id: nestedId, kind: "nested", start: 0, duration: 4, in: 0,
    subSpec: { tracks: [{ id: voiceId, kind: "audio", clips: [voiceClip] }] } };
}
function specWithNested(extraTracks, ducking) {
  const s = { version: "0.2.0", meta, tracks: [vbase, music,
    { id: "vh", kind: "video", clips: [nestedVoice()] }, ...extraTracks] };
  if (ducking !== undefined) s.ducking = ducking;
  return s;
}

// D1: remap cơ bản (không đụng id ngoài).
{
  const f = flattenSpecForRender(specWithNested([], DUCK));
  check("D1 remap \"v\" -> \"N__v\"", f.spec.ducking.voiceTrackId === "N__v",
    `nhan duoc: ${f.spec.ducking.voiceTrackId}`);
  check("D1 co warning remap", f.warnings.some((w) => /remap/.test(w) && /N__v/.test(w)),
    JSON.stringify(f.warnings));
  check("D1 track N__v ton tai va la audio",
    f.spec.tracks.some((t) => t.id === "N__v" && t.kind === "audio"));
}

// D2: track ngoài cùng id nhưng kind video → remap vào track con.
{
  const s = specWithNested([], DUCK);
  s.tracks[0] = { id: "v", kind: "video", clips: [vclip("vc", "black.mp4", 0, 4)] };
  const f = flattenSpecForRender(s);
  check("D2 shadow video \"v\" -> remap \"N__v\"", f.spec.ducking.voiceTrackId === "N__v",
    `nhan duoc: ${f.spec.ducking.voiceTrackId}`);
}

// D3: track ngoài cùng id mà LÀ audio → giữ nguyên (outer thắng).
{
  const s = specWithNested([], DUCK);
  s.tracks.push({ id: "v", kind: "audio", clips: [aclip("to", "tone.wav", 0, 4)] });
  const f = flattenSpecForRender(s);
  check("D3 outer audio \"v\" -> giu nguyen", f.spec.ducking.voiceTrackId === "v",
    `nhan duoc: ${f.spec.ducking.voiceTrackId}`);
  check("D3 khong co warning remap", !f.warnings.some((w) => /remap/.test(w)));
}

// D4: mơ hồ — cùng id track con ở 2 clip lồng nhau → throw.
{
  const s = specWithNested([], DUCK);
  s.tracks[2].clips.push(nestedVoice("N2"));
  check("D4 mo ho 2 ung vien -> throw", throws(() => flattenSpecForRender(s), /mơ hồ/));
}

// D5: không trỏ vào đâu → giữ nguyên, không throw.
{
  const f = flattenSpecForRender(specWithNested([], { ...DUCK, voiceTrackId: "nope" }));
  check("D5 \"nope\" giu nguyen", f.spec.ducking.voiceTrackId === "nope");
}

// D6: ducking tắt → giữ nguyên.
{
  const f = flattenSpecForRender(specWithNested([], { ...DUCK, enabled: false }));
  check("D6 disabled giu nguyen \"v\"", f.spec.ducking.voiceTrackId === "v");
}

// D7: không có ducking → không crash, spec phẳng bình thường.
{
  const f = flattenSpecForRender(specWithNested([]));
  check("D7 khong co ducking: flatten ok", f.spec.tracks.some((t) => t.id === "N__v"));
  check("D7 khong tu sinh ducking", f.spec.ducking === undefined);
}

// D8: lồng 2 cấp — giọng "v" ở tầng sâu nhất → "N1__N2__v".
{
  const inner = { id: "N2", kind: "nested", start: 0, duration: 4, in: 0,
    subSpec: { tracks: [{ id: "v", kind: "audio", clips: [aclip("tv", "tone880.wav", 1, 2)] }] } };
  const outer = { id: "N1", kind: "nested", start: 0, duration: 4, in: 0,
    subSpec: { tracks: [{ id: "mid", kind: "video", clips: [inner] }] } };
  const s = { version: "0.2.0", meta,
    tracks: [vbase, music, { id: "vh", kind: "video", clips: [outer] }], ducking: DUCK };
  const f = flattenSpecForRender(s);
  check("D8 long 2 cap \"v\" -> \"N1__N2__v\"", f.spec.ducking.voiceTrackId === "N1__N2__v",
    `nhan duoc: ${f.spec.ducking.voiceTrackId}`);
  const f2 = flattenSpecForRender({ ...s, ducking: { ...DUCK, voiceTrackId: "N2__v" } });
  check("D8 dang \"N2__v\" cung khop", f2.spec.ducking.voiceTrackId === "N1__N2__v",
    `nhan duoc: ${f2.spec.ducking.voiceTrackId}`);
}

// D9: spec phẳng cũ có ducking → giữ nguyên (hồi quy).
{
  const s = { version: "0.2.0", meta,
    tracks: [vbase, music, { id: "b", kind: "audio", clips: [aclip("tb", "tone880.wav", 0, 4)] }],
    ducking: { ...DUCK, voiceTrackId: "b" } };
  const f = flattenSpecForRender(s);
  check("D9 spec phang giu nguyen \"b\"", f.spec.ducking.voiceTrackId === "b");
  check("D9 spec phang khong them track", f.spec.tracks.length === 3);
}

// D10: clip giọng bị cửa sổ cắt hết → track con không còn → giữ nguyên.
{
  const n = nestedVoice();
  n.in = 2; // cửa sổ con [2,6); giọng đổi thành [0,1) → nằm ngoài cửa sổ hoàn toàn.
  n.subSpec.tracks[0].clips = [aclip("tv", "tone880.wav", 0, 1)];
  const s = { version: "0.2.0", meta,
    tracks: [vbase, music, { id: "vh", kind: "video", clips: [n] }], ducking: DUCK };
  const f = flattenSpecForRender(s);
  check("D10 giong bi cat het: khong co track N__v",
    !f.spec.tracks.some((t) => t.id === "N__v"));
  check("D10 giu nguyen \"v\"", f.spec.ducking.voiceTrackId === "v");
}

console.log(failures === 0
  ? `\ntest_nested_duck240: PASS ${checks}/${checks}`
  : `\ntest_nested_duck240: FAIL (${failures}/${checks} loi)`);
process.exit(failures === 0 ? 0 : 1);
