#!/usr/bin/env node
/**
 * test_nested_shift241.js — Đợt 241 P1: dịch keyframe/track/mask/karaoke/
 * volumeKeyframes khi clip lá bị cắt trái / đổi tốc độ qua clip lồng nhau.
 *
 * Chỉ test flatten thuần (flattenSpecForRender, không chạy render worker,
 * không cần ffmpeg/media). Chạy: node src/test_nested_shift241.js
 * Thoát 0 khi tất cả pass, 1 khi có fail.
 *
 * Quy ước đo (mirror render đợt 18 §4 + shiftTimedFields đợt 241):
 * keyframe t (đo từ clip.start) ánh xạ t' = (t − leftCut)/speed với tốc
 * độ hằng; keyframe trước cửa sổ bị bỏ nhưng giá trị tại mép cắt được
 * nội suy rồi chèn thành keyframe t' = 0; mọi keyframe đều trước cửa sổ
 * thì giữ 1 keyframe hold t' = 0; cắt phải giữ 1 keyframe hold t = 0 khi
 * mọi keyframe đều vượt phải; từ karaoke chạm biên phải thì kẹp end.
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
function eq(a, b, eps = 1e-9) { return Math.abs(a - b) <= eps; }
function eqKf(actual, expected, keys) {
  if (!Array.isArray(actual) || actual.length !== expected.length) return false;
  for (let i = 0; i < expected.length; i++) {
    for (const k of keys) {
      if (!eq(actual[i][k], expected[i][k], 1e-9)) return false;
    }
  }
  return true;
}
function throws(fn, re) {
  try { fn(); return false; }
  catch (e) { return !re || re.test(e.message); }
}

const meta = { name: "shift241", width: 320, height: 240, fps: 30 };
const vclip = (id, src, start, duration, inn, out, extra = {}) =>
  ({ kind: "video", id, src, start, duration, in: inn, out, ...extra });
const aclip = (id, src, start, duration, inn, out, extra = {}) =>
  ({ kind: "audio", id, src, start, duration, in: inn, out, ...extra });
const tclip = (id, start, duration, extra = {}) =>
  ({ kind: "text", id, text: "x", start, duration, ...extra });
const track = (id, kind, clips) => ({ id, kind, clips });
const nested = (id, start, duration, inn, speed, tracks, extra = {}) =>
  ({ kind: "nested", id, start, duration, in: inn, speed, subSpec: { tracks }, ...extra });
const spec = (tracks) => ({ version: "0.2.0", meta, tracks });
function flatLeaf(result, trackId, clipId) {
  const t = result.spec.tracks.find((x) => x.id === trackId);
  if (!t) return null;
  return t.clips.find((c) => c.id === clipId) || null;
}

console.log("== test_nested_shift241: mask/track/keyframe sau flatten ==");

// S1 — mask keyframes cắt trái, speed 1: t' = t − 0.5; điểm biên nội suy.
{
  const mask = { shape: "rect", x: 0.5, y: 0.5, w: 0.5, h: 0.5, keyframes: [
    { t: 0, x: 0.2, y: 0.5, w: 0.5, h: 0.5 },
    { t: 2, x: 0.5, y: 0.5, w: 0.5, h: 0.5 },
    { t: 4, x: 0.8, y: 0.5, w: 0.5, h: 0.5 },
    { t: 6, x: 0.9, y: 0.5, w: 0.5, h: 0.5 },
  ] };
  const r = flattenSpecForRender(spec([
    track("v", "video", [nested("N", 1, 6, 0.5, 1, [
      track("sv", "video", [vclip("V", "red.mp4", 0, 6, 0, 6, { mask })]),
    ])]),
  ]));
  const leaf = flatLeaf(r, "N__sv", "V");
  check("S1 leaf start/duration", leaf && eq(leaf.start, 1) && eq(leaf.duration, 5.5),
    leaf ? JSON.stringify({ start: leaf.start, duration: leaf.duration }) : "no leaf");
  check("S1 mask keyframes dịch + nội suy biên",
    leaf && eqKf(leaf.mask.keyframes, [
      { t: 0, x: 0.275 }, { t: 1.5, x: 0.5 }, { t: 3.5, x: 0.8 }, { t: 5.5, x: 0.9 },
    ], ["t", "x"]),
    leaf ? JSON.stringify(leaf.mask.keyframes) : "no leaf");
  check("S1 warning cắt trái", r.warnings.some((w) => /cắt trái/.test(w)),
    r.warnings.join(" | "));
}

// S2 — motion track, speed 2, không cắt: t' = t/2.
{
  const pts = [0, 2, 4, 6, 8].map((t) => ({ t, x: t / 8, y: 0.5 }));
  const r = flattenSpecForRender(spec([
    track("v", "video", [nested("N", 0, 4, 0, 2, [
      track("sv", "video", [vclip("V", "red.mp4", 0, 8, 0, 8, { track: { points: pts } })]),
    ])]),
  ]));
  const leaf = flatLeaf(r, "N__sv", "V");
  check("S2 track t' = t/2",
    leaf && eqKf(leaf.track.points, [
      { t: 0, x: 0 }, { t: 1, x: 0.25 }, { t: 2, x: 0.5 }, { t: 3, x: 0.75 }, { t: 4, x: 1 },
    ], ["t", "x"]),
    leaf ? JSON.stringify(leaf.track.points) : "no leaf");
}

// S3 — motion track cắt trái + speed 2: t' = (t − 1)/2, biên nội suy.
{
  const pts = [0, 2, 4, 6].map((t) => ({ t, x: t / 8, y: 0.5 }));
  const r = flattenSpecForRender(spec([
    track("v", "video", [nested("N", 2, 4, 1, 2, [
      track("sv", "video", [vclip("V", "red.mp4", 0, 8, 0, 8, { track: { points: pts } })]),
    ])]),
  ]));
  const leaf = flatLeaf(r, "N__sv", "V");
  check("S3 leaf start/duration", leaf && eq(leaf.start, 2) && eq(leaf.duration, 3.5),
    leaf ? JSON.stringify({ start: leaf.start, duration: leaf.duration }) : "no leaf");
  check("S3 track dịch + biên",
    leaf && eqKf(leaf.track.points, [
      { t: 0, x: 0.125 }, { t: 0.5, x: 0.25 }, { t: 1.5, x: 0.5 }, { t: 2.5, x: 0.75 },
    ], ["t", "x"]),
    leaf ? JSON.stringify(leaf.track.points) : "no leaf");
}

// S4 — animations + volumeKeyframes + karaoke cắt trái 1s, speed 1.
{
  const r = flattenSpecForRender(spec([
    track("v", "video", [nested("N", 1, 4, 1, 1, [
      track("sv", "video", [vclip("V", "red.mp4", 0, 6, 0, 6, {
        animations: { opacity: { keyframes: [
          { t: 0, v: 0, easing: "linear" },
          { t: 2, v: 0.5, easing: "linear" },
          { t: 4, v: 1, easing: "linear" },
        ] } },
      })]),
      track("sa", "audio", [aclip("A", "tone.mp3", 0, 6, 0, 6, {
        volumeKeyframes: { keyframes: [
          { t: 0, v: 0.5, easing: "linear" },
          { t: 3, v: 1, easing: "linear" },
        ] },
      })]),
      track("st", "text", [tclip("T", 0, 6, {
        karaoke: [
          { word: "a", start: 0, end: 1 },
          { word: "b", start: 2, end: 3 },
          { word: "c", start: 5, end: 6 },
        ],
      })]),
    ])]),
  ]));
  const leafV = flatLeaf(r, "N__sv", "V");
  check("S4 animations dịch + biên",
    leafV && eqKf(leafV.animations.opacity.keyframes, [
      { t: 0, v: 0.25 }, { t: 1, v: 0.5 }, { t: 3, v: 1 },
    ], ["t", "v"]),
    leafV ? JSON.stringify(leafV.animations.opacity.keyframes) : "no leaf");
  const leafA = flatLeaf(r, "N__sa", "A");
  check("S4 volumeKeyframes dịch + biên",
    leafA && eqKf(leafA.volumeKeyframes.keyframes, [
      { t: 0, v: 2 / 3 }, { t: 2, v: 1 },
    ], ["t", "v"]),
    leafA ? JSON.stringify(leafA.volumeKeyframes.keyframes) : "no leaf");
  const leafT = flatLeaf(r, "N__st", "T");
  check("S4 karaoke: từ trước cửa sổ bỏ, từ chạm cuối bỏ",
    leafT && leafT.karaoke.length === 1 &&
    eq(leafT.karaoke[0].start, 1) && eq(leafT.karaoke[0].end, 2) && leafT.karaoke[0].word === "b",
    leafT ? JSON.stringify(leafT.karaoke) : "no leaf");
}

// S5 — mọi mask keyframe đều trước cửa sổ: giữ 1 keyframe hold t' = 0.
{
  const mask = { shape: "rect", x: 0.5, y: 0.5, w: 0.5, h: 0.5, keyframes: [
    { t: 0, x: 0.1, y: 0.5, w: 0.5, h: 0.5 },
    { t: 1, x: 0.3, y: 0.5, w: 0.5, h: 0.5 },
  ] };
  const r = flattenSpecForRender(spec([
    track("v", "video", [nested("N", 3, 3, 2, 1, [
      track("sv", "video", [vclip("V", "red.mp4", 0, 6, 0, 6, { mask })]),
    ])]),
  ]));
  const leaf = flatLeaf(r, "N__sv", "V");
  check("S5 mask hold 1 keyframe @0 = giá trị cuối",
    leaf && leaf.mask.keyframes.length === 1 &&
    eq(leaf.mask.keyframes[0].t, 0) && eq(leaf.mask.keyframes[0].x, 0.3),
    leaf ? JSON.stringify(leaf.mask.keyframes) : "no leaf");
}

// S6 — cắt phải: mask giữ keyframe hold đầu; karaoke kẹp end.
{
  const mask = { shape: "rect", x: 0.5, y: 0.5, w: 0.5, h: 0.5, keyframes: [
    { t: 5, x: 0.7, y: 0.5, w: 0.5, h: 0.5 },
    { t: 6, x: 0.9, y: 0.5, w: 0.5, h: 0.5 },
  ] };
  const r = flattenSpecForRender(spec([
    track("v", "video", [nested("N", 0, 4, 0, 1, [
      track("sv", "video", [vclip("V", "red.mp4", 0, 6, 0, 6, { mask })]),
      track("st", "text", [tclip("T", 0, 6, {
        karaoke: [{ word: "a", start: 3, end: 5 }],
      })]),
    ])]),
  ]));
  const leafV = flatLeaf(r, "N__sv", "V");
  check("S6 mask cắt phải giữ hold đầu @0",
    leafV && leafV.mask.keyframes.length === 1 &&
    eq(leafV.mask.keyframes[0].t, 0) && eq(leafV.mask.keyframes[0].x, 0.7),
    leafV ? JSON.stringify(leafV.mask.keyframes) : "no leaf");
  const leafT = flatLeaf(r, "N__st", "T");
  check("S6 karaoke kẹp end về duration mới",
    leafT && leafT.karaoke.length === 1 &&
    eq(leafT.karaoke[0].start, 3) && eq(leafT.karaoke[0].end, 4),
    leafT ? JSON.stringify(leafT.karaoke) : "no leaf");
}

// S7 — không cắt, speed 1: attachment giữ nguyên từng bit (không đụng float).
{
  const anims = { opacity: { keyframes: [
    { t: 0, v: 0, easing: "linear" }, { t: 4, v: 1, easing: "linear" },
  ] } };
  const pts = [{ t: 0, x: 0, y: 0 }, { t: 4, x: 1, y: 1 }];
  const mask = { shape: "rect", x: 0.5, y: 0.5, w: 0.5, h: 0.5, keyframes: [
    { t: 0, x: 0.2, y: 0.5, w: 0.5, h: 0.5 }, { t: 4, x: 0.8, y: 0.5, w: 0.5, h: 0.5 },
  ] };
  const before = JSON.stringify({ anims, pts, mask });
  const r = flattenSpecForRender(spec([
    track("v", "video", [nested("N", 0, 4, 0, 1, [
      track("sv", "video", [vclip("V", "red.mp4", 0, 4, 0, 4, {
        animations: anims, track: { points: pts }, mask,
      })]),
    ])]),
  ]));
  const leaf = flatLeaf(r, "N__sv", "V");
  check("S7 không cắt/speed 1: attachment nguyên vẹn",
    leaf && JSON.stringify({
      anims: leaf.animations, pts: leaf.track.points, mask: leaf.mask,
    }) === before,
    leaf ? "diff" : "no leaf");
}

// S8 — speed != 1 không cắt: keyframe scale 1/speed.
{
  const r = flattenSpecForRender(spec([
    track("v", "video", [nested("N", 0, 4, 0, 2, [
      track("sv", "video", [vclip("V", "red.mp4", 0, 8, 0, 8, {
        animations: { opacity: { keyframes: [
          { t: 0, v: 0, easing: "linear" },
          { t: 4, v: 0.5, easing: "linear" },
          { t: 8, v: 1, easing: "linear" },
        ] } },
      })]),
    ])]),
  ]));
  const leaf = flatLeaf(r, "N__sv", "V");
  check("S8 animations scale 1/2",
    leaf && eqKf(leaf.animations.opacity.keyframes, [
      { t: 0, v: 0 }, { t: 2, v: 0.5 }, { t: 4, v: 1 },
    ], ["t", "v"]),
    leaf ? JSON.stringify(leaf.animations.opacity.keyframes) : "no leaf");
}

// S9 — ramp + mask vẫn fail fast; ramp tổ tiên + track cũng fail.
{
  const mask = { shape: "rect", x: 0.5, y: 0.5, w: 0.5, h: 0.5, keyframes: [
    { t: 0, x: 0.2, y: 0.5, w: 0.5, h: 0.5 },
  ] };
  const rampClip = nested("N", 0, 4, 0, 1, [
    track("sv", "video", [vclip("V", "red.mp4", 0, 4, 0, 4, { mask })]),
  ], { speedKeyframes: { keyframes: [
    { t: 0, v: 1, easing: "linear" }, { t: 4, v: 2, easing: "linear" },
  ] } });
  check("S9a ramp trực tiếp + mask → throw",
    throws(() => flattenSpecForRender(spec([track("v", "video", [rampClip])])), /phi tuyến|mask/));
  const inner = nested("N2", 0, 4, 0, 1, [
    track("sv", "video", [vclip("V", "red.mp4", 0, 4, 0, 4, {
      track: { points: [{ t: 0, x: 0, y: 0 }, { t: 4, x: 1, y: 1 }] },
    })]),
  ]);
  const outer = nested("N1", 0, 4, 0, 1, [
    track("sv", "video", [inner]),
  ], { speedKeyframes: { keyframes: [
    { t: 0, v: 1, easing: "linear" }, { t: 4, v: 2, easing: "linear" },
  ] } });
  check("S9b ramp tổ tiên + track → throw",
    throws(() => flattenSpecForRender(spec([track("v", "video", [outer])])), /phi tuyến|track/));
}

// S10 — spec phẳng có attachment: flatten ra chính nó (hồi quy).
{
  const mask = { shape: "rect", x: 0.5, y: 0.5, w: 0.5, h: 0.5, keyframes: [
    { t: 1, x: 0.3, y: 0.5, w: 0.5, h: 0.5 },
  ] };
  const flat = spec([
    track("v", "video", [vclip("V", "red.mp4", 0, 4, 0, 4, {
      animations: { opacity: { keyframes: [{ t: 0, v: 0 }, { t: 4, v: 1 }] } },
      track: { points: [{ t: 0, x: 0, y: 0 }] },
      mask,
    })]),
  ]);
  const r = flattenSpecForRender(flat);
  check("S10 spec phẳng deep-equal",
    JSON.stringify(r.spec) === JSON.stringify(flat) && r.warnings.length === 0,
    `warnings=${r.warnings.join(" | ")}`);
}

console.log(`\ntest_nested_shift241: ${failures === 0 ? "PASS" : "FAIL"} ${checks - failures}/${checks}`);
process.exit(failures === 0 ? 0 : 1);
