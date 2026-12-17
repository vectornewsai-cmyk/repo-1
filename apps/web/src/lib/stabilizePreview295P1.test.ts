// stabilizePreview295P1.test.ts — Phase 9 đợt 295, luồng P1: arm AJ
// (Q + CENSUS-TRANSFORM BLOCK MATCHING 5×5, trục biểu diễn census,
// aggregate 294 §14.2 (j),(q)). Bench bench-295/295b: gap1 snap
// 11,63 → 7,51, m20140 20,56 → 13,94 px720. Test khóa toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_CENSUS_AJ,
  STABILIZE_HARRIS_AI,
  STABILIZE_ECC_AH,
  STABILIZE_DOG_AG,
  STABILIZE_PHASE_AF,
  STABILIZE_DEADBAND_AE,
  STABILIZE_LK_AD,
  STABILIZE_SSD_AC,
  STABILIZE_BIDIR_AB,
  STABILIZE_SUBPXQ_AA,
  STABILIZE_MULTIBASE_Z,
  STABILIZE_ANCHOR_Y,
  STABILIZE_BIGBLOCK_X,
  STABILIZE_AGGMEAN_W,
  STABILIZE_MART_Q,
  stabilizeCensusTransform,
  stabilizeCensusTranslation,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ CENSUS_AJ + HARRIS_AI/ECC_AH/DOG_AG/PHASE_AF/DEADBAND_AE/LK_AD/SSD_AC/BIDIR_AB/SUBPXQ_AA/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/MART_Q mặc định false", () => {
  for (const f of [STABILIZE_CENSUS_AJ, STABILIZE_HARRIS_AI, STABILIZE_ECC_AH,
    STABILIZE_DOG_AG, STABILIZE_PHASE_AF, STABILIZE_DEADBAND_AE,
    STABILIZE_LK_AD, STABILIZE_SSD_AC, STABILIZE_BIDIR_AB,
    STABILIZE_SUBPXQ_AA, STABILIZE_MULTIBASE_Z, STABILIZE_ANCHOR_Y,
    STABILIZE_BIGBLOCK_X, STABILIZE_AGGMEAN_W, STABILIZE_MART_Q]) {
    assert.strictEqual(f, false);
  }
});

function synth(dx: number, dy: number) {
  const W = 128, H = 72;
  const prev = new Uint8Array(W * H);
  let seed = 42;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % 256; };
  for (let i = 0; i < W * H; i++) prev[i] = rnd();
  const curr = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const sx = x - dx, sy = y - dy;
    curr[y * W + x] = sx >= 0 && sx < W && sy >= 0 && sy < H ? prev[sy * W + sx] : 0;
  }
  return { prev, curr, W, H };
}

check("census khôi phục dịch nguyên (3,-2) đúng, blocksUsed=5, confidence cao", () => {
  const { prev, curr, W, H } = synth(3, -2);
  const cen = stabilizeCensusTranslation(prev, curr, W, H);
  assert.ok(cen);
  assert.strictEqual(cen.dx, 3);
  assert.strictEqual(cen.dy, -2);
  assert.strictEqual(cen.blocksUsed, 5);
  assert.ok(cen.confidence >= 0.6, `conf=${cen.confidence}`);
});

check("census bất biến gain/offset đơn điệu: curr=prev*0.5+40 dịch (2,1) vẫn đúng", () => {
  const { prev, W, H } = synth(0, 0);
  const curr = new Float64Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const sx = x - 2, sy = y - 1;
    curr[y * W + x] = sx >= 0 && sx < W && sy >= 0 && sy < H
      ? prev[sy * W + sx] * 0.5 + 40 : 40;
  }
  const cen = stabilizeCensusTranslation(prev, curr, W, H);
  assert.ok(cen);
  assert.strictEqual(cen.dx, 2);
  assert.strictEqual(cen.dy, 1);
});

check("census không dịch → (0,0); hỏng → null; transform phẳng = 0", () => {
  const { prev, W, H } = synth(0, 0);
  const cen = stabilizeCensusTranslation(prev, prev, W, H);
  assert.ok(cen);
  assert.strictEqual(cen.dx, 0);
  assert.strictEqual(cen.dy, 0);
  assert.strictEqual(stabilizeCensusTranslation(new Float64Array(10), new Float64Array(10), 128, 72), null);
  const flat = stabilizeCensusTransform(new Float64Array(W * H).fill(128), W, H);
  assert.ok(flat);
  assert.ok(flat.every((v) => v === 0));
  assert.strictEqual(stabilizeCensusTransform(new Float64Array(10), 128, 72), null);
});

check("cờ tắt estimateTranslation nguyên vẹn: dịch nguyên khôi phục đúng", () => {
  const { prev, curr, W, H } = synth(3, -2);
  const est = estimateTranslation(prev, curr, W, H);
  assert.ok(est);
  assert.strictEqual(est.dx, 3);
  assert.strictEqual(est.dy, -2);
});
