# Đợt 205 P2 — Enhance parity: SHIP hold-có-guard qua cắt cảnh — ĐÃ SHIP

**Nhiệm vụ (quyết (r)-204 (1)):** ship hold-có-guard (M ≥ 60 VÀ σ̂ khung
trước ≤ 11,5) đã đo sạch đợt 204 nhưng chưa ship: reorder motion/σ̂ trong
`preview.tsx` + mirror harness + guard mặc định 11,5 + đo guard 9,0 trên
clip khác trước khi chốt + đồng bộ helper σ̂ nếu được.
**Verdict: ĐÃ SHIP, ĐO LẠI THẬT ĐẠT.** Hàm hold thuần mới trong
`lib/enhancePreview.ts` (`heldNoiseSigmaForCut`, guard mặc định 11,5);
`preview.tsx` tính motion TRƯỚC σ̂ và giữ σ̂ thô khung trước; probe dùng
ĐÚNG hàm ship (không re-implement quy tắc) tái hiện từng số đợt 204:
all-frame w4s 4 → 0 khung CHƯA, tally 41/53 không đổi, N10/N5b không đổi,
0 hồi quy. **Guard 9,0: ĐÃ ĐO trên 7 sequence clip khác — không có ca phân
biệt nào** (hold không kích hoạt lần nào trên clip khác, cả hai guard);
trên w4s, 9,0 giữ đủ 6 ca sửa + tránh 2 ca mòn biên của 11,5 — nhưng đó
vẫn là bằng chứng 1 clip, nên **mặc định ship vẫn 11,5** theo (r)-204;
chuyển sang 9,0 chỉ là đổi 1 hằng số (đã có sẵn hằng
`DENOISE_SIGMA_HOLD_PREV_SIGMA_GUARD_STRICT = 9,0`) — parent quyết
(xem §4). **Mirror harness + hợp nhất helper σ̂: CHƯA làm — P4-205 sở
hữu file harness, P2 không chạm (xem §5).**

## §0. Tóm tắt số đo (probe-205-p2, hàm SHIP — xem §2)

| Thước | Base (gate 11,5) | Hold 11,5 (ship) | Hold 9,0 |
|---|---|---|---|
| All-frame w4s: khung CHƯA / 154 | 4 (f14 σ=9/10/11/12) | **0** | **0** |
| Tally 53 nhóm ĐẠT | 41 | **41** | **41** |
| N10 / N5b | 6,102/0,074 / 6,810/0,109 ĐẠT | không đổi | không đổi |
| All-frame 7 seq clip khác: khung CHƯA / 98 | 7 | 7 | 7 (hold không kích hoạt lần nào) |

Mòn biên f14 dưới 11,5 (vẫn ĐẠT): σ=15: 0,116 → 0,140 (biên 0,010);
σ=18: 0,061 → 0,132 (biên 0,018). Dưới 9,0: không hold → giữ 0,116/0,061.

## §1. Code đã đổi — hold-có-guard SHIP

- `apps/web/src/lib/enhancePreview.ts`:
  - MỚI `DENOISE_SIGMA_HOLD_CUT_MOTION = 60`,
    `DENOISE_SIGMA_HOLD_PREV_SIGMA_GUARD = 11,5` (= trần gate),
    `DENOISE_SIGMA_HOLD_PREV_SIGMA_GUARD_STRICT = 9,0` (ứng viên).
  - MỚI `heldNoiseSigmaForCut(current, prev, motion, guard = 11,5)`:
    thuần; current null/không hữu hạn → trả lại nguyên; motion null/< 60,
    prev null/không hữu hạn/> guard, guard không hữu hạn → giữ current;
    còn lại → prev. Caller truyền σ̂ THÔ (chưa hold) của khung trước —
    đúng như probe-204-p2b đo (prevGate cập nhật bằng gate mỗi khung).
- `apps/web/src/preview.tsx` (chỉ luồng P2 sửa file này):
  - Reorder ở điểm gọi: tính `enhMotionEstimate` TRƯỚC `enhNoiseSigma`
    rồi truyền M vào `estimateEnhanceNoiseSigma(..., motion)`. Motion
    không phụ thuộc σ̂ nên đổi thứ tự an toàn; hai hàm đọc cùng 3 dải
    pixel, không đổi số lần đọc.
  - MỚI cache `enhanceNoiseSigmaPrev` theo (clipId, src): lưu σ̂ THÔ của
    khung vừa tính (bất kể có bị hold hay không); đổi clip/src → key
    lệch → không hold; frameIdx < 0 → không cập nhật (tránh đầu độc).
    Cache 1 entry cũ giữ σ̂ ĐÃ HOLD để vẽ lại cùng frame (pause) trả
    lại cùng số; vẽ lại không chạm cache trước.
- `apps/web/src/components/enhance/enhancePreview91P2.test.ts`: +2 test
  (tổng 91P2: 53 → **55**): hold/chặn đúng ngưỡng cắt 60 + biên guard
  11,5 (số thật probe-204-p2b: w4s f14 σ=9/12, w2s f7 prev 29,64, f14
  σ=22 prev 13,5) + guard 9,0 chặn mòn biên (prev 9,64/11,14) nhưng giữ
  ca sửa (prev 6,61–8,14). Thêm helper `approxHeld` (hàm trả number|null).

## §2. Kiểm chứng đo lại — probe-205-p2 (hàm SHIP, không re-implement)

Probe `hidden_files/round205-p2/probe-205-p2.mjs` (+ JSON/log + bundle
`enhancePreview205.bundle.mjs` build từ `enhancePreview.ts` hiện tại;
tái dùng file decode đợt 204 — cùng lệnh ffmpeg, byte-identical).
Tự xác minh bundle trước khi đo: trần 11,5, guard 11,5/9,0, hàm hold
đúng 3 ca mẫu (sửa f14 σ=9, chặn w2s f7, guard 9,0 chặn mòn biên).

### E1 — all-frame w4s (11 σ × 14 khung): tái hiện từng số đợt 204
f14 σ=9: 0,171 → 0,087; σ=10: 0,171 → 0,100; σ=11: 0,172 → 0,118;
σ=12: 0,166 → 0,138 (cả hai guard); σ=5: 0,103 → 0,069; σ=7:
0,146 → 0,070 (cả hai guard). σ=15/18 chỉ 11,5 hold (mòn biên §0);
σ=20/22/25 không kích hoạt (σ̂ trước > 11,5). **0 khung CHƯA cả hai guard.**

### E2 — tally 53 nhóm + N10/N5b: 41/41/41, 0 lần kích hoạt hold
Cả ba biến thể (base / 11,5 / 9,0) cho cùng verdict mọi nhóm; N10
6,102/0,074, N5b 6,810/0,109 ĐẠT không đổi. Hold không kích hoạt ở khung
tally 3/7/11 — cắt w2s f7 bị guard chặn (σ̂ trước 29,64), đúng thiết kế.

### E3 — guard 9,0 trên clip khác (7 sequence: sintel-w2s/w6s/w8s s10+s15, bbb-pan-s15)
**Hold không kích hoạt lần nào, cả hai guard** — khung cắt thật
(w2s f7 M≈69,7–69,8; w8s f11 M≈63,0–63,2) đều có σ̂ trước 27,55–31,52
(vượt xa cả hai guard) nên guard chặn đúng; khung cắt tự nó ĐẠT nên
không cần hold. Kết luận: **đo trên clip khác KHÔNG phân biệt được hai
guard** — không có ca nào mà 11,5 sửa được nhưng 9,0 bỏ lỡ, cũng không
có ca nào 9,0 tránh hại thêm ngoài w4s. Bằng chứng cho 9,0 vẫn chỉ là
2 ca mòn biên trên 1 clip (w4s) — chưa đủ để đổi mặc định (nguy cơ
overfit như đã cảnh báo ở LIMITS P2-204 §6).

## §3. Phát hiện mới (ngoài phạm vi hold) — khung nhiễu cao giữa shot vẫn CHƯA

E3 còn 7 khung CHƯA / 98, TẤT CẢ đều KHÔNG phải khung cắt (M thấp
7,6–34,3) mà là khung nhiễu cao giữa shot, σ̂ 12,39–31,52:
w2s-s10 f6 (M 7,6, σ̂ 29,64, 0,374); w6s-s10 f14 (M 15,3, σ̂ 12,56,
0,181); w8s-s10 f7/f9/f10 (σ̂ 14,28/12,39/27,55; 0,163/0,175/0,378);
w2s-s15 f6 (M 9,2, σ̂ 31,52, 0,234); w8s-s15 f10 (M 27,4, σ̂ 29,47,
0,218). Đây là chế độ lỗi khác — σ̂ cao thật nhưng R_rel vẫn vượt bar
(có thể α/k ở σ cao hoặc gate, không phải σ̂ bị cắt cảnh làm nhiễm) —
nằm trong 12 nhóm tally CHƯA từ trước, KHÔNG phải hồi quy do đợt này
(hold không chạm các khung này). **Nợ đợt sau (P2): chẩn đoán 7 khung
này — có thể là hướng sửa tiếp theo sau khi hold đã xử lý xong f14.**

## §4. Guard 9,0 — đề nghị parent quyết

- **Ship hiện tại: 11,5** (đúng (r)-204). Đổi sang 9,0 = sửa 1 hằng số
  mặc định trong `heldNoiseSigmaForCut` (guard param đã có) + đo lại
  E1/E2 bằng probe-205-p2 (đổi GUARD trong probe, ~80 s) — không cần
  sửa logic.
- Bằng chứng ủng hộ 9,0: giữ đủ 6 ca sửa w4s + tránh 2 ca mòn biên
  (biên 0,010/0,018 dưới 11,5 là mỏng — footage thật khác có thể lật
  CHƯA); không ca nào đo được bị 9,0 làm mất.
- Bằng chứng chống 9,0: 9,0 fit từ 2 ca/1 clip; cơ chế "prev σ̂ ∈
  (9, 11,5] → σ thật cao → hold đánh giá thấp" mới chỉ là suy luận từ
  2 ca đó; clip khác không có ca phân biệt nên chưa xác nhận/không bác
  được. P2 KHÔNG tự đổi mặc định vì (r)-204 ghi rõ mặc định 11,5.

## §5. Mirror harness + hợp nhất helper σ̂ — CHƯA làm, giao P4-205 (P2 không chạm file P4)

- **Mirror harness:** P4-205 sở hữu `parityHarness205-*.ts` (chưa có
  thư mục round205-p4 lúc P2 làm — P4 chưa bắt đầu). Mirror đúng 1 chỗ:
  ở điểm harness tính σ̂ từng khung, gọi
  `heldNoiseSigmaForCut(gate, prevGate, M, guard)` từ
  `lib/enhancePreview.ts` (đã export sẵn) thay cho gate trần — với
  prevGate = σ̂ gate THÔ khung trước (không phải giá trị đã hold),
  M = motion C5b_box đã có sẵn trong harness. P2 KHÔNG tự tạo/sửa file
  harness (bài học F-204-P2-1: ghi đè nhầm 4 file harness của P4).
- **Hợp nhất helper σ̂ (nợ từ đợt 204, vẫn còn):**
  `estimateNoiseSigmaFromBands` (P2, production) và
  `sigmaHatBandGatedFromRgba` (P4, harness 204-core) làm cùng một việc
  (P2 copy dải, P4 dùng subarray; band σ̂ trùng tới 0,005 — đã kiểm
  chứng đợt 204). Đề nghị: helper của P4 gọi hàm production của P2,
  xóa một bản sao — do P4-205 làm trong file harness 205 của họ, P2
  không động vào `parityHarness204-core.ts`.
- Harness 204 chạy lại trong bộ test đợt này (read-only) vẫn PASS —
  lib mới không phá import của P4 (chỉ thêm export, không đổi hàm cũ).

## §6. Kiểm chứng

- `npx tsc --noEmit` (apps/web): **0 lỗi** (09:26Z).
- Bộ test (script `hidden_files/round205-p2/run-205-p2-tests.sh`, copy
  từ 204 + thêm parityHarness204): **23/23 file PASS, fail_files=0** —
  enhance 173+2 test (91P2 **55/55**, 53 cũ + 2 mới), media 59,
  harness 198–204 PASS.
- `vite build` (từ `apps/web`): **✓ built in 20,13 s**,
  `dist/assets/index--a3DtPzk.js` 1.763,30 kB (gzip 522,67 kB). Cảnh báo
  chunk > 500 kB đã có từ trước, không phải do đợt này.
- Probe: `probe-205-p2.mjs` (09:30Z, exit 0); JSON + log tại
  `hidden_files/round205-p2/`. Số E1 khớp từng số probe-204-p2b
  (f14 σ=9–12/15/18) — hàm ship tái hiện đúng quy tắc probe.

## §7. W1-ACTIVE — tự báo (quy tắc đứng)

Kiểm CẢ HAI đường trước mọi việc nặng (tsc, test, build bundle, probe,
vite build): `~/workspace/repo-1/W1-ACTIVE` và
`hidden_files/round205-t4/W1-ACTIVE` — **cả hai đều KHÔNG tồn tại ở mọi
lần kiểm** (09:18, 09:22, 09:24, 09:26, 09:30, 09:32Z). Thư mục
round205-t4 chưa tồn tại lúc P2 làm (T4-205 chưa bắt đầu) nên không có
cửa sổ W1 nào để chồng lấn. **0 vi phạm.** Probe + tsc + test + build
đều chạy ngoài W1.

## §8. Ghi chú cho T10/parent + nợ

- **Batch P2 đợt 205 (stage, KHÔNG push): 4 entry / 4 đường dẫn / 1 file
  mới** — `apps/web/src/lib/enhancePreview.ts` (sửa),
  `apps/web/src/preview.tsx` (sửa),
  `apps/web/src/components/enhance/enhancePreview91P2.test.ts` (sửa),
  `docs/PHASE9_ROUND205_P2_LIMITS.md` (mới). File test < 37.768 B;
  không có file oversize trong batch này.
- **Ownership:** chỉ sửa file của luồng P2 + 1 file lib dùng chung theo
  đúng phân công (enhancePreview.ts là file P2 từ đợt 203; preview.tsx
  ghi rõ "chỉ luồng này sửa" — P2). KHÔNG chạm file harness của P4,
  không chạm GAP, MEMORY.md, AGENTS.md, build-loop-log.md, §14.2
  aggregate. Không push, không release/tag.
- **Nợ sang đợt 206 (P2):** (1) chẩn đoán 7 khung nhiễu cao giữa shot
  còn CHƯA (§3); (2) hợp nhất helper σ̂ với P4 (§5); (3) parent quyết
  guard 9,0 hay giữ 11,5 (§4).
- Probe dùng footage thật đợt 197/199/200/202/203 (BBB/Sintel + N10/N5b);
  không thêm footage mới đợt này.
