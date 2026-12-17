// stabilizePreview297P1.test.ts — Phase 9 đợt 297, luồng P1: arm AL
// (Q + RESIDUAL FOREGROUND MASKING, trục mặt nạ tiền cảnh/occlusion
// theo residual, aggregate 296 §14.2 (j),(q)). Bench bench-297/297b:
// gap1 snap 11,63 → 6,85, m20140 20,56 → 15,77 px720. Test khóa
// toán + cờ TẮT.
import assert from "node:assert";
import {
  STABILIZE_FGMASK_AL,
  STABILIZE_FGMASK_AL_RATIO,
  STABILIZE_HAAR_AK,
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
  stabilizeFgMaskTranslation,
  estimateTranslation,
} from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void) {
  n++;
  fn();
  console.log(`ok ${n} - ${name}`);
}

check("cờ FGMASK_AL + HAAR_AK/CENSUS_AJ/HARRIS_AI/ECC_AH/DOG_AG/PHASE_AF/DEADBAND_AE/LK_AD/SSD_AC/BIDIR_AB/SUBPXQ_AA/MULTIBASE_Z/ANCHOR_Y/BIGBLOCK_X/AGGMEAN_W/MART_Q mặc định false; ratio=1,1", () => {
  for (const f of [STABILIZE_FGMASK_AL, STABILIZE_HAAR_AK, STABILIZE_CENSUS_AJ,
    STABILIZE_HARRIS_AI, STABILIZE_ECC_AH, STABILIZE_DOG_AG,
    STABILIZE_PHASE_AF, STABILIZE_DEADBAND_AE, STABILIZE_LK_AD,
    STABILIZE_SSD_AC, STABILIZE_BIDIR_AB, STABILIZE_SUBPXQ_AA,
    STABILIZE_MULTIBASE_Z, STABILIZE_ANCHOR_Y, STABILIZE_BIGBLOCK_X,
    STABILIZE_AGGMEAN_W, STABILIZE_MART_Q]) {
    assert.strictEqual(f, false);
  }
  assert.strictEqual(STABILIZE_FGMASK_AL_RATIO, 1.1);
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

check("fgmask khôi phục dịch nguyên (3,-2) đúng, blocksUsed 2..5, confidence cao", () => {
  const { prev, curr, W, H } = synth(3, -2);
  const fg = stabilizeFgMaskTranslation(prev, curr, W, H);
  assert.ok(fg);
  assert.strictEqual(fg.dx, 3);
  assert.strictEqual(fg.dy, -2);
  assert.ok(fg.blocksUsed >= 2 && fg.blocksUsed <= 5, `blocks=${fg.blocksUsed}`);
  assert.ok(fg.confidence >= 0.6, `conf=${fg.confidence}`);
});

check("fgmask loại block tiền cảnh residual cao: 1 block bị phá vẫn khôi phục đúng", () => {
  const { prev, curr, W, H } = synth(3, -2);
  // Phá 1 block bàn cờ (bx=12,by=12, 20x18) trong curr bằng nhiễu khác
  // hẳn — block đó residual cao bất thường, phải bị mặt nạ loại và
  // trung vị các block còn lại vẫn cho (3,-2).
  let seed = 999;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % 256; };
  for (let y = 12; y < 30; y++) for (let x = 12; x < 32; x++) curr[y * W + x] = rnd();
  const fg = stabilizeFgMaskTranslation(prev, curr, W, H);
  assert.ok(fg);
  assert.strictEqual(fg.dx, 3);
  assert.strictEqual(fg.dy, -2);
  assert.ok(fg.blocksUsed < 5, `blocks=${fg.blocksUsed} (block phá phải bị loại)`);
});

check("fgmask không dịch → (0,0) cost 0; hỏng → null", () => {
  const { prev, W, H } = synth(0, 0);
  const fg = stabilizeFgMaskTranslation(prev, prev, W, H);
  assert.ok(fg);
  assert.strictEqual(fg.dx, 0);
  assert.strictEqual(fg.dy, 0);
  assert.strictEqual(fg.meanBestSad, 0);
  assert.strictEqual(stabilizeFgMaskTranslation(new Float64Array(10), new Float64Array(10), 128, 72), null);
});

check("cờ tắt estimateTranslation nguyên vẹn: dịch nguyên khôi phục đúng", () => {
  const { prev, curr, W, H } = synth(3, -2);
  const est = estimateTranslation(prev, curr, W, H);
  assert.ok(est);
  assert.strictEqual(est.dx, 3);
  assert.strictEqual(est.dy, -2);
});
