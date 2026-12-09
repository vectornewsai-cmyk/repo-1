// stabilizePreview248P1.test.ts — Phase 9 đợt 248, luồng P1: profile tách
// chi phí tracking vs transform/canvas (nợ (d)-247) — StabilizeProfile:
// bộ đếm thuần cộng thời gian thật của estimateStabilizeCorrection.
//
// Chạy bằng esbuild bundle (mẫu đợt 245/246/247, chạy từ gốc repo;
// bundle ra scratch ngoài repo, KHÔNG ra dist):
//   ./node_modules/.bin/esbuild apps/web/src/lib/stabilizePreview248P1.test.ts \
//     --bundle --platform=node --format=cjs --outfile=/tmp/round248-p1/stabilizePreview248P1.test.cjs \
//     && node /tmp/round248-p1/stabilizePreview248P1.test.cjs
//
// Test này khóa (mọi kỳ vọng tính tay chính xác, xem từng case):
//  1. Khởi tạo: total 0, count 0, avgMs 0 (chưa có mẫu — không NaN).
//  2. add cộng dồn + trung bình đúng (2,5 + 7,5 → total 10, count 2, avg 5).
//  3. add bỏ qua giá trị lỗi (NaN / Infinity / âm / không phải số):
//     không đổi total/count (tránh làm lệch trung bình đo thật).
//  4. reset đưa về 0 hoàn toàn (total/count/avg).
//  5. add(0) hợp lệ: count tăng, total giữ, avg 0 (frame tính trong <1µs
//     vẫn là 1 mẫu — không bị nuốt).
import assert from "node:assert";
import { StabilizeProfile } from "./stabilizePreview";

let n = 0;
function check(name: string, fn: () => void): void {
  n++;
  try {
    fn();
    console.log(`PASS ${n}. ${name}`);
  } catch (e) {
    console.log(`FAIL ${n}. ${name}: ${(e as Error).message}`);
    process.exitCode = 1;
  }
}

check("khởi tạo: total 0, count 0, avgMs 0 (không NaN)", () => {
  const p = new StabilizeProfile();
  assert.strictEqual(p.total, 0);
  assert.strictEqual(p.count, 0);
  assert.strictEqual(p.avgMs, 0);
});

check("add cộng dồn + trung bình đúng (2,5 + 7,5 → 10 / 2 / 5)", () => {
  const p = new StabilizeProfile();
  p.add(2.5);
  p.add(7.5);
  assert.strictEqual(p.total, 10);
  assert.strictEqual(p.count, 2);
  assert.strictEqual(p.avgMs, 5);
});

check("add bỏ qua NaN / Infinity / âm / không-phải-số", () => {
  const p = new StabilizeProfile();
  p.add(4);
  p.add(NaN);
  p.add(Infinity);
  p.add(-1);
  p.add("x" as unknown as number);
  p.add(undefined as unknown as number);
  assert.strictEqual(p.total, 4);
  assert.strictEqual(p.count, 1);
  assert.strictEqual(p.avgMs, 4);
});

check("reset đưa về 0 hoàn toàn", () => {
  const p = new StabilizeProfile();
  p.add(3);
  p.add(6);
  p.reset();
  assert.strictEqual(p.total, 0);
  assert.strictEqual(p.count, 0);
  assert.strictEqual(p.avgMs, 0);
  p.add(9);
  assert.strictEqual(p.total, 9);
  assert.strictEqual(p.count, 1);
  assert.strictEqual(p.avgMs, 9);
});

check("add(0) hợp lệ: count tăng, total giữ, avg 0", () => {
  const p = new StabilizeProfile();
  p.add(0);
  p.add(0);
  assert.strictEqual(p.total, 0);
  assert.strictEqual(p.count, 2);
  assert.strictEqual(p.avgMs, 0);
});

console.log(process.exitCode ? "CÓ FAIL" : `TẤT CẢ ${n} TEST PASS`);
