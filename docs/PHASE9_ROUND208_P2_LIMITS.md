# Đợt 208 P2 — V2 giữ ứng viên + guard 11,5 giữ + theo dõi w4s + đối chiếu yên #75 — KHÔNG ĐỔI HẰNG SỐ

**Nhiệm vụ (quyết (r)-207 (2) + (a2)-207):** V2 (VH_MIN 7) GIỮ làm ứng
viên — chỉ xem lại nếu footage thật xuất hiện khung V−H ∈ (7, 8] mà R
gần bar; guard 9,0 vs 11,5 xem lại KHI CÓ case phân biệt (chưa có thì
GIỮ 11,5, không đổi); theo dõi w4s-s12/s15 f4/f5/f10/f11; đối chiếu yên
#75. Không đổi hằng số khi chưa có bằng chứng phân biệt.
**Verdict: KHÔNG ĐỔI HẰNG SỐ NÀO.** Guard mặc định GIỮ 11,5; R3 GIỮ
nguyên (H_MAX 11,15, VH_MIN 8, MIN_FRAME 3); V2 GIỮ làm ứng viên, KHÔNG
SHIP; không sửa code, không sửa test. Quét toàn bộ 261 khung footage
thật (C1 — mới so với 207), biến thể guard-9.0 probe-side (C2), tái lập
E6s từng số (C3), đối chiếu yên #75 (C4).
**Boot:** #141 (77a13500, btime 16:21:32Z — XÁC NHẬN ở (e)-207, marker
90). Không có reboot mới trong lúc P2 làm (T4-208 vẫn đang đo lúc P2
đóng cờ).

## §0. Tóm tắt số đo

| Thước | Đợt 207 | Đợt 208 (đo lại / mới) |
|---|---|---|
| Tally 53 nhóm (R3 ship) | 41 → 42 | **41 → 42 (tái lập từng số)** |
| 7 khung CHƯA → ĐẠT (R3) | 7/7 | **7/7 (R 0,005–0,049, không đổi)** |
| w4s-s12/s15 f4/f5/f10/f11 | delta +0,000 cả 8 khung | **delta +0,000 cả 8 khung** |
| N10 / N5b | 6,102/0,074 / 6,810/0,109 ĐẠT | không đổi |
| Khung V−H ∈ (7, 8] (quét toàn bộ 261 khung) | chưa quét toàn bộ (chỉ 4 khung V2 kích hoạt) | **15 khung; chỉ 1 khung R gần bar (đã biết từ 207)** |
| V2 (VH_MIN 8→7) | trung lập: tally 42, không ship | **trung lập: tally 42, KHÔNG SHIP** |
| Case phân biệt guard 9,0 vs 11,5 | 2 ca đã biết (205, cùng 1 clip) | **vẫn chỉ 2 ca đó — KHÔNG có ca mới** |
| Guard-9.0 probe-side (mới) | chưa chạy | tally 42; R tốt lên, MAD tệ đi (cả 2 ca) |
| Yên #75 (T4-207) | 0/3 lượt hợp lệ | P2 đối chiếu: củng cố F-205-T4-1 (§4) |

## §1. C1 — Quét V−H ∈ (7, 8] trên TOÀN BỘ footage thật (261 khung)

**Phương pháp (mới so với 207).** Đợt 207 chỉ liệt kê 4 khung V2 kích
hoạt thêm; đợt này quét toàn bộ 261 khung trong E6s (e4a + e4b + e4c +
e4d) từ JSON probe-208-p2-e6s.json + probe-208-p2-c2-V2.json, lấy
`vMinusH` từng khung kèm R3-cap R và V2-cap R. Không có footage thật
mới đợt này (footage tái dùng file decode đợt 199/200/202/203/204,
byte-identical; JSON E6s 208 = JSON 207 trừ trường `when` — xem §3).

**Kết quả: 15 khung có V−H ∈ (7, 8].**

| Khung | V−H | hMean | R3 R → V2 R (bar 0,15) |
|---|---|---|---|
| w6s-s10 k=7 | 7,92 | 7,54 | **0,144 → 0,013** (tốt lên rõ) |
| w4s-s15 k=5 | 7,72 | 9,82 | 0,022 → 0,054 (tệ đi +0,032) |
| w6s-s15 k=7 | 7,40 | 10,55 | 0,051 → 0,034 |
| w6s-s15 k=9 | 7,55 | 10,23 | 0,079 → 0,048 |
| w2s-s15 k=14 | 7,41 | 11,05 | 0,031 → 0,038 (+0,007, dưới ngưỡng báo cáo) |
| w4s-s25 k=2 | 7,83 | 14,73 | 0,093 → 0,093 (không đổi — hMean > 11,15, R3 không kích) |
| w4s-s25 k=4 | 7,36 | 14,35 | 0,067 → 0,067 (không đổi) |
| w4s-s22 k=4 | 7,65 | 12,90 | 0,037 → 0,037 (không đổi) |
| w4s-s22 k=5 | 7,04 | 13,37 | 0,044 → 0,044 (không đổi) |
| w4s-s20 k=4 | 7,85 | 11,91 | 0,011 → 0,011 (không đổi) |
| w4s-s20 k=5 | 7,21 | 12,40 | 0,020 → 0,020 (không đổi) |
| w4s-s18 k=5 | 7,40 | 11,39 | 0,012 → 0,012 (không đổi) |
| w4s-s5 k=6 | 7,18 | 4,25 | 0,055 → 0,055 (không đổi — xem chú thích) |
| w2s-s10 k=14 | 7,80 | 8,04 | 0,061 → 0,061 (không đổi — xem chú thích) |
| w6s-s10 k=9 | 7,94 | 7,26 | 0,005 → 0,005 (không đổi — xem chú thích) |

Chú thích: 10/15 khung không đổi dưới V2 — phần lớn vì hMean >
H_MAX 11,15 (R3 không kích dù hạ ngưỡng); 3 khung hMean thấp không
đổi vì k sau khi V2 kích hoạt gần bằng k R3 đã dùng (w2s-s10 k=14:
gate 8,13 → hMean 8,04; w6s-s10 k=9: gate 6,54 → hMean 7,26 — chênh
< 1, R không đổi tới 3 chữ số thập phân); riêng w4s-s5 k=6 (gate
7,69 → hMean 4,25) R vẫn 0,055 — R khung này không nhạy với k trong
khoảng đó, ghi nhận là quan sát, không suy diễn cơ chế.

**Chỉ 1 khung có R gần bar: w6s-s10 k=7 (R3 R = 0,144, cách bar
0,006).** Khung này ĐÃ BIẾT từ 207 (cùng số từng chữ số), và V2
SỬA nó thành 0,013 — tức bằng chứng "khung V−H ∈ (7, 8] mà R gần
bar" vẫn là đúng 1 ca cũ, không có ca MỚI nào xuất hiện (không
footage mới, không khung mới trong dải). Ca tệ đi duy nhất của V2
vẫn là w4s-s15 k=5 (0,022 → 0,054, vẫn xa bar 0,096).

**V2: GIỮ làm ứng viên, KHÔNG SHIP.** Tally 41 → 42 (bằng R3); 7/7
khung ĐẠT; 0 khung CHƯA thêm. Lợi/hại vẫn triệt tiêu nhau như 207
(+0,131 ở w6s-s10 k=7 đối lại +0,032 ở w4s-s15 k=5 + 0,007 ở
w2s-s15 k=14). Không có bằng chứng mới đổi ngưỡng: ca biên duy
nhất gần bar đã biết từ 207 và chưa có footage thật mới để xác
minh thêm. V2 tiếp tục làm ứng viên cho đợt sau.

## §2. C2 — Guard 9,0 vs 11,5: quét case phân biệt + biến thể guard-9.0

**Định nghĩa case phân biệt (từ code `heldNoiseSigmaForCut`).**
Hold giữ prev chỉ khi motion M ≥ 60 VÀ prevSigma ≤ guard. Guard
9,0 vs 11,5 cho hold khác nhau khi và chỉ khi prevSigma ∈ (9,0;
11,5] VÀ M ≥ 60. Quét 252 khung e4b/e4d: 64 khung có gate
(σ̂ thô) ∈ (9,0; 11,5], nhưng chỉ **2 khung** thỏa cả hai điều
kiện — và **cả hai ĐÃ BIẾT từ đợt 205** (§4 P2-205, cùng 1 clip
sintel w4s):

| Khung | gate | prevGate | M | hold 11,5 | hold 9,0 |
|---|---|---|---|---|---|
| w4s-s15 k=14 | 23,93 | 9,64 | 93,4 | 9,64 | 23,93 |
| w4s-s18 k=14 | 25,27 | 11,14 | 93,1 | 11,14 | 25,27 |

**Biến thể guard-9.0 probe-side (mới — `probe-208-p2-e6s-guard90.mjs`,
chỉ đổi GUARD 11,5 → 9,0 trong probe, KHÔNG đổi code ship):**
chạy lại toàn bộ E6s với guard 9,0, so JSON với E6s guard 11,5.

| Khung | R cap 11,5 → 9,0 | MAD cap 11,5 → 9,0 |
|---|---|---|
| w4s-s15 k=14 | 0,140 → 0,116 (tốt lên) | 5,891 → 6,123 (tệ đi) |
| w4s-s18 k=14 | 0,132 → 0,061 (tốt lên rõ) | 6,320 → 6,736 (tệ đi) |

**Tally guard 9,0: 41 → 42 (bằng guard 11,5); N10/N5b không đổi;
0 lật verdict; chỉ đúng 2 hàng khác nhau trong toàn bộ JSON.**
Tín hiệu TRÁI CHIỀU trên cả 2 ca: R tốt lên nhưng MAD tệ đi —
không có hướng nào thắng cả hai thước. Đây vẫn là bằng chứng từ
2 khung / 1 clip duy nhất (sintel w4s), đúng cảnh báo overfit ở
205 ("9,0 fit từ 2 ca của 1 clip"). **Quyết: GIỮ guard 11,5,
KHÔNG ĐỔI.** Cần bằng chứng từ clip khác mới xem lại — đợt này
không có clip/footage mới nên không có ca phân biệt mới.

**Ghi chú thêm:** 2 khung này là 2 khung gần bar nhất toàn corpus
dưới guard 11,5 (R 0,140 / 0,132, cách bar 0,010 / 0,018) — đáng
theo dõi cùng w4s-s12/s15 ở §3 nếu có footage mới.

## §3. C3 — Theo dõi w4s-s12/s15 f4/f5/f10/f11 + tái lập E6s

Chạy lại E6s bằng bundle 208 (probe-208-p2-e6s.mjs, hàm SHIP):
**JSON 208 = JSON 207 từng số trừ trường `when`** (so bằng python,
`a==b` sau khi bỏ `when`) — code không đổi nên không có drift nào;
đây là lần thứ 3 liên tiếp tái lập từng số (206 = 207 = 208).

| Khung theo dõi | 207 base → cap | 208 base → cap | delta cap |
|---|---|---|---|
| s12 f4 | 0,011 → 0,055 | 0,011 → 0,055 | +0,000 |
| s12 f5 | 0,008 → 0,057 | 0,008 → 0,057 | +0,000 |
| s12 f10 | 0,009 → 0,049 | 0,009 → 0,049 | +0,000 |
| s12 f11 | 0,010 → 0,019 | 0,010 → 0,019 | +0,000 |
| s15 f4 | 0,037 → 0,071 | 0,037 → 0,071 | +0,000 |
| s15 f5 | 0,022 → 0,022 | 0,022 → 0,022 | +0,000 |
| s15 f10 | 0,039 → 0,042 | 0,039 → 0,042 | +0,000 |
| s15 f11 | 0,020 → 0,042 | 0,020 → 0,042 | +0,000 |

Cả 8 khung vẫn ĐẠT (tệ nhất s15 f4 R 0,071, biên tới bar 0,15 còn
0,079). Tally 42, N10/N5b không đổi, 7 seq 0 khung CHƯA.
**Kết luận theo dõi: R3 ổn định, không drift; tiếp tục theo dõi
đợt sau (cộng 2 khung gần bar §2: w4s-s15/s18 k=14).**

## §4. C4 — Đối chiếu yên #75 (T4-207 §3/§6, F-207-T4-1; (m)-207)

Số liệu T4-207 (P2 không đo lại, chỉ đối chiếu — T4-208 đang đo
yên #76 lúc P2 đóng cờ, chưa có số để đối chiếu): #75 0/3 lượt hợp
lệ — att1 20/20 + B1/B2 vi phạm + tickCost 84,5 ms; att2 20/20 +
B1/B2 vi phạm + 86,0 ms; att3 20/20 + B1 ĐẠT NHƯNG B2 vi phạm +
84,0 ms; budget 3/3 đã dùng; poller thoát 16:11:09Z. **Đợt thứ 3
liên tiếp 0 lượt hợp lệ** (#73 → #74 → #75); chuỗi yên hợp lệ
GIỮ 0; live #26 KHÔNG ĐẠT, chuỗi GIỮ 0 (quyết (m)-207).

**Điểm MỚI của #75 so với #74 (P2 ghi nhận, không chẩn đoán lại):**
- (a) B2 vi phạm cả 3 attempt — tệ hơn #74 (att3 #74 sạch B 5/5).
  Tải trong cửa sổ TĂNG (F-207-T4-3) nhưng tickCost không tăng
  theo (84–86 ms ≈ 85–93 ms của #74).
- (b) att3 pass 1 load1 mean **0,49** (máy gần như rảnh lúc bắt
  đầu) mà median pass 1 vẫn **82,0 ms** — tải không phải nguyên
  nhân (T4-207 dòng 300–306, 542–545).
- (c) load1 mean theo pass TĂNG DẦN trong cả 3 attempt
  (1,38→8,01; 2,73→7,74; 0,49→5,25) nhưng tickCost median theo
  pass PHẲNG (73,0–104,5 ms; r = +0,13/+0,18/+0,13 — chỉ mô tả,
  không nhân quả).
- (d) **0 attempt wedged đợt này** (cả 3 đều 20/20) — wedged là
  GIÁN ĐOẠN (203 có, 204 không, 205 có, 206 không, 207 không)
  trong khi chậm là DAI DẲNG (att2-204 90,0; att3-205 67,0; cả 3
  att-206 85,0–93,0; cả 3 att-207 84,0–86,0).

**P2 đồng ý với F-205-T4-1 (ĐÃ CHẨN ĐOÁN XONG; được #75 củng cố),
với 3 căn cứ đứng từ 207 (không chẩn đoán lại từ đầu theo giao):**
- (a) Chậm qua 3 cây liên tiếp (25dcc7cc → 881dfad9 → ccaf93b2) +
  nhiều boot — không gắn với cây nào; R3 chỉ có mặt ở cây cuối mà
  chậm đã có từ cây đầu. Cây lúc đo #75: `preview.tsx` md5
  ccaf93b2 trong cả 3 attempt (0 lần đổi trong lúc đo).
- (b) Chi phí vi mô R3 ~0,0002 ms/tick (bench-206-p2, hàm SHIP) —
  cần nặng gấp ~250.000× mới giải thích +25 ms vượt bar 60; R3
  không thêm getImageData nào (6/tick, như trước) và quy tắc là
  O(1) + object triple. Hold-guard cũng không thêm chi phí
  đáng kể (một phép so sánh + gán mỗi lần cắt cảnh).
- (c) Att3 #75 loại trừ tải nền (pass 1 load 0,49 mà vẫn 82,0 ms)
  — cùng chữ ký với att1-205 (chậm nhất dù tải thấp nhất) và
  att3-203 (117,0 ms với load1_max 1,11).
- **Kết luận đối chiếu: R3 / hold-guard KHÔNG liên quan gì tới
  chậm/wedged của yên #75. Nguyên nhân có khả năng nhất vẫn là
  chậm/wedged nội tại renderer WebKit + cell 1,5 CPU chia sẻ
  (F-205-T4-1).** T4-208 (#76) sẽ cho điểm dữ liệu tiếp theo;
  P2-209 đối chiếu #76.

## §5. Kiểm chứng

- Bundle 208 build từ `enhancePreview.ts` hiện tại (esbuild, 106,5 kB):
  xác minh **18/18 assert** (CAP 11,15; VH_MIN 8; MIN_FRAME 3; guard
  11,5 / 9,0; ceiling 11,5; không còn hàm trần; hold 3 ca; combing
  đủ/thiếu từng điều kiện; HV bằng meanAbsLumaNeighborDiff cũ trên
  buffer 3×2 tính tay). Bundle md5 khác 207 chỉ do comment đường
  dẫn tương đối trong esbuild (độ sâu cwd khác nhau) — 44 dòng diff
  toàn là comment `// ../../../../repo-1/...` vs `// workspace/...`,
  code giống hệt.
- `npx tsc --noEmit` (apps/web): **0 lỗi** (chạy lại sau khi P4-208
  ghi xong file; lần chạy đầu thấy 1 lỗi TS6133 `sectionCombingR3`
  trong `parityHarness208.ts` của P4-208 — file đang được P4 ghi dở
  lúc 18:21:26Z, P2 KHÔNG chạm file P4; chạy lại sau đó 0 lỗi).
- Bộ test (script `hidden_files/round208-p2/run-208-p2-tests.sh`,
  copy từ 207): **25/25 file PASS, fail_files=0** — enhance 11 file
  (91P2 **58/58**), media 6 file, harness 198–205 PASS.
- `vite build` (từ `apps/web`): **✓ built in 26,13 s**. Cảnh báo chunk
  > 500 kB đã có từ trước, không phải do đợt này.
- Probe: `probe-208-p2-e6s.mjs` (C3, tái lập 207), `probe-208-p2-c2.mjs`
  CAND=V2 (C1/C2), `probe-208-p2-e6s-guard90.mjs` (biến thể guard 9,0),
  `verify-bundle-208.mjs`; JSON + log tại `hidden_files/round208-p2/`.
  Footage thật tái dùng file decode đợt 199/200/202/203/204
  (byte-identical); không thêm footage thật mới. Truth = yadif +
  hqdn3d(s=0,5) như các đợt trước.
- Code không đổi: `enhancePreview.ts` md5 4ded9f4a… (73.518 B, như
  206/207), `preview.tsx` md5 ccaf93b2… (485.814 B, như 206/207 —
  đúng cây T4-207 đo #75).

## §6. W1-ACTIVE — tự báo (quy tắc đứng)

Kiểm CẢ HAI đường trước mọi việc nặng (build bundle, E6s, C2-V2,
biến thể guard-9.0, tsc, test, vite build): `~/workspace/repo-1/W1-ACTIVE`
và `hidden_files/round208-t4/W1-ACTIVE` — **cả hai đều KHÔNG tồn tại
ở mọi lần kiểm** (18:15–18:35Z). T4-208 vẫn đang đo lúc P2 đóng cờ
(chưa có windows.md để đối chiếu — T10 kiểm lại khi T4-208 đóng).
**0 vi phạm.** Probe + tsc + test + build đều chạy ngoài W1.
Ghi chú: (p)-207 phán P4 VI PHẠM NHẸ vì ghi `.done` trong W1a mà
không kiểm lại windows.md — P2 đợt này kiểm cả hai đường trước
mỗi việc nặng, không ghi file kết quả nào trong lúc T4 đo.

## §7. Ghi chú cho T10/parent + nợ

- **Batch P2 đợt 208 (stage, KHÔNG push): 1 entry / 1 đường dẫn / 1 file
  mới** — `docs/PHASE9_ROUND208_P2_LIMITS.md` (mới). Không đổi code/test
  đợt này (kết quả đo nói không đổi) nên batch chỉ có LIMITS — đúng quy
  tắc "chỉ đổi hằng số khi có bằng chứng hồi quy rõ".
- **Ownership:** chỉ viết scratch P2 + LIMITS này. KHÔNG chạm file harness
  của P4, không chạm GAP, MEMORY.md, AGENTS.md, build-loop-log.md,
  §14.2 aggregate. Không push, không release/tag.
- **Guard 11,5 GIỮ NGUYÊN:** bundle assert `DENOISE_SIGMA_HOLD_PREV_SIGMA_GUARD
  = 11,5` + test hold cũ vẫn xanh (91P2 58/58); `DENOISE_SIGMA_BAND_MIN_CEILING`
  cũng 11,5 không đổi. Guard 9,0 vẫn là hằng riêng, chưa có case phân biệt
  mới (chỉ 2 ca cũ cùng 1 clip — xem §2).
- **MEMORY.md:** P2 không đọc/sửa MEMORY.md đợt này nên không có quan sát
  "mất mục" nào để báo. Nhắc lại quy tắc đứng: luồng nào thấy MEMORY.md
  "mất" mục cũ phải kiểm nhật ký ngày xem có mục "Demoted from MEMORY.md"
  TRƯỚC khi kết luận tamper (demote 09:48/11:48 UTC là hợp lệ — parent đã
  quyết KHÔNG khôi phục ở (s)-206).
- **Nợ sang đợt 209 (P2):** (1) V2 (VH_MIN 7) giữ làm ứng viên — chỉ xem
  lại nếu footage thật MỚI xuất hiện khung V−H ∈ (7, 8] mà R gần bar
  (ca duy nhất hiện tại w6s-s10 k=7 đã biết từ 207); (2) guard 9,0 vs
  11,5 xem lại khi có case phân biệt từ CLIP KHÁC (2 ca hiện tại cùng
  sintel w4s; tín hiệu R/MAD trái chiều — xem §2); (3) theo dõi
  w4s-s12/s15 f4/f5/f10/f11 (ổn định 3 đợt liền, delta 0) + 2 khung gần
  bar w4s-s15/s18 k=14 (R 0,140/0,132); (4) σ̂_H bị texture làm cao
  ~30–40% trên dải mid-shot — nếu quy tắc tương lai cần σ̂ không nhiễm
  texture, dùng mốc phẳng C1-207 (σ̂_H ≈ σ_Y) làm baseline; (5) đối
  chiếu yên #76 khi T4-208 đóng.
