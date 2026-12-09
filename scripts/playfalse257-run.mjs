// playfalse257-run.mjs — Runner cho test ép trigger playFalse đợt 257 P4.
//   node scripts/playfalse257-run.mjs
// Bundle test TS (scripts/playfalse-trigger257.test.ts — code thật
// ReverseAudioWiring + ReverseAudioPlayer, ctx/fetch fake) bằng esbuild
// rồi chạy node (mẫu esbuild+node của repo, như parity257-run.mjs).
// Exit 0: fingerprint nổ (fix (A) đã kiểm chứng) hoặc kết quả âm trung
// thực (tiền điều kiện đúng mà fingerprint không nổ); exit 2: kịch bản
// lỗi tiền điều kiện (phase lệch / trigger không nổ) — cần chỉnh lại.
// Không đụng code sản phẩm, không push.
import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "playfalse257-run-"));
const bundled = path.join(tmp, "test.mjs");
const b = spawnSync(
  path.join(REPO, "node_modules/.bin/esbuild"),
  [
    path.join(REPO, "scripts/playfalse-trigger257.test.ts"),
    "--bundle",
    "--format=esm",
    "--platform=node",
    `--outfile=${bundled}`,
    "--log-level=warning",
  ],
  { encoding: "utf8" },
);
if (b.status !== 0) {
  console.error(`esbuild bundle playfalse-trigger test thất bại:\n${b.stderr}`);
  process.exit(2);
}
const r = spawnSync("node", [bundled], { encoding: "utf8", stdio: "inherit" });
process.exit(r.status ?? 1);
