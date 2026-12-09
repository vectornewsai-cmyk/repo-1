# Đợt 209 P2 — V2 giữ ứng viên + guard 11,5 giữ + theo dõi w4s + đối chiếu yên #76 — KHÔNG ĐỔI HẰNG SỐ

**Nhiệm vụ (quyết (r)-208 + (a2)-208):** V2 (VH_MIN 7) GIỮ làm ứng
viên — chỉ xem lại nếu footage thật xuất hiện khung V−H ∈ (7, 8] mà R
gần bar; guard 9,0 vs 11,5 xem lại KHI CÓ case phân biệt (chưa có thì
GIỮ 11,5, không đổi); theo dõi w4s-s12/s15 f4/f5/f10/f11; đối chiếu yên
#76. Không đổi hằng số khi chưa có bằng chứng phân biệt.
**Verdict: KHÔNG ĐỔI HẰNG SỐ NÀO.** Guard mặc định GIỮ 11,5; R3 GIỮ
nguyên (H_MAX 11,15, VH_MIN 8, MIN_FRAME 3); V2 GIỮ làm ứng viên, KHÔNG
SHIP; không sửa code, không sửa test. Quét toàn bộ khung footage thật
(C1), quét case phân biệt guard (C2), tái lập E6s từng số (C3), đối
chiếu yên #76 (C4).
**Boot:** f2fe36c3 (btime 1795897414 = 20:23:34Z — ứng viên #143 theo
(t)-208; T01-209 survey số hiệu). P2 đo toàn bộ trên boot này, không có
reboot mới trong lúc P2 làm (T4-209 vẫn đang chuẩn bị lúc P2 đóng cờ).

## §0. Tóm tắt số đo

| Thước | Đợt 208 | Đợt 209 (đo lại / mới) |
|---|---|---|
| Tally 53 nhóm (R3 ship) | 41 → 42 | **41 → 42 (tái lập từng số)** |
| 7 khung CHƯA → ĐẠT (R3) | 7/7 | **7/7 (R 0,005–0,049, không đổi)** |
| w4s-s12/s15 f4/f5/f10/f11 | delta +0,000 cả 8 khung | **delta +0,000 cả 8 khung** |
| N10 / N5b | 6,102/0,074 / 6,810/0,109 ĐẠT | không đổi |
| Khung V−H ∈ (7, 8] (quét toàn bộ) | 15 khung; chỉ 1 khung R gần bar (đã biết) | **15 khung, đúng 15 khung cũ; chỉ 1 khung R gần bar (đã biết từ 207)** |
| V2 (VH_MIN 8→7) | trung lập: tally 42, không ship | **trung lập: tally 42, KHÔNG SHIP** |
| Case phân biệt guard 9,0 vs 11,5 | 2 ca đã biết (205, cùng 1 clip) | **vẫn chỉ 2 ca đó — KHÔNG có ca mới** |
| Biến thể guard-9.0 probe-side | đã chạy (tally 42; R tốt, MAD tệ) | **KHÔNG chạy lại (không có case mới — xem §2)** |
| Yên #76 (T4-208) | 0/3 lượt hợp lệ | P2 đối chiếu: củng cố F-205-T4-1 (§4) |

## §1. C1 — Quét V−H ∈ (7, 8] trên TOÀN BỘ footage thật

**Phương pháp.** Như đợt 208 (quét JSON E6s + JSON C2-V2, lấy `vMinusH`
từng khung kèm R3-cap R và V2-cap R). Không có footage thật mới đợt
này: P1-209 `frames209.json` là số đo parity giọng (243 khung
haidang/maianh/quangson, trường f0/dH3 — KHÔNG có `vMinusH`/R, không
dùng được cho quét V2); P4-209 lúc P2 đóng cờ vẫn đang đổi tên 208→209,
chưa có footage E6s mới. Footage tái dùng file decode đợt
199/200/202/203/204 (byte-identical); JSON E6s 209 = JSON 208 trừ trường
`when` (xem §3).

**Kết quả: 15 khung có V−H ∈ (7, 8] — đúng 15 khung đợt 208, không thừa
không thiếu** (đối chiếu bằng python, `analyze-209-p2.py`).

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
| w4s-s5 k=6 | 7,18 | 4,25 | 0,055 → 0,055 (không đổi — xem chú thích 208) |
| w2s-s10 k=14 | 7,80 | 8,04 | 0,061 → 0,061 (không đổi — xem chú thích 208) |
| w6s-s10 k=9 | 7,94 | 7,26 | 0,005 → 0,005 (không đổi — xem chú thích 208) |

**Chỉ 1 khung có R gần bar: w6s-s10 k=7 (R3 R = 0,144, cách bar
0,006).** Khung này ĐÃ BIẾT từ 207 (cùng số từng chữ số), và V2
SỬA nó thành 0,013 — tức bằng chứng "khung V−H ∈ (7, 8] mà R gần
bar" vẫn là đúng 1 ca cũ, không có ca MỚI nào xuất hiện (không
footage mới, không khung mới trong dải). Ca tệ đi duy nhất của V2
vẫn là w4s-s15 k=5 (0,022 → 0,054, vẫn xa bar 0,096).

**Ghi chú đếm khung (đính chính nhỏ so với 208):** P2-208 ghi "261
khung". P2-209 đếm lại từ JSON: e4b 154 + e4d 98 = **252 khung duy
nhất (seq, k)**; 7 khung e4a là tập con của e4d (đã kiểm trùng số
từng khung: cap/base R giống hệt), hợp nhất vẫn 252. Con số 261
chênh 2 khung không xác định được nguồn từ JSON (có thể 208 cộng
cả 7 e4a trùng + 2 khung N10/N5b) — ghi nhận chênh lệch đếm, KHÔNG
ảnh hưởng kết quả (cùng 15 khung, cùng 1 khung gần bar). Từ đợt
này P2 dùng mốc 252 khung duy nhất.

**V2: GIỮ làm ứng viên, KHÔNG SHIP.** Tally 41 → 42 (bằng R3); 7/7
khung ĐẠT; 0 khung CHƯA thêm. Lợi/hại vẫn triệt tiêu nhau như 207/208
(+0,131 ở w6s-s10 k=7 đối lại +0,032 ở w4s-s15 k=5 + 0,007 ở
w2s-s15 k=14). Không có bằng chứng mới đổi ngưỡng: ca biên duy
nhất gần bar đã biết từ 207 và chưa có footage thật mới để xác
minh thêm. V2 tiếp tục làm ứng viên cho đợt sau.

## §2. C2 — Guard 9,0 vs 11,5: quét case phân biệt (KHÔNG chạy biến thể)

**Định nghĩa case phân biệt (từ code `heldNoiseSigmaForCut`).**
Hold giữ prev chỉ khi motion M ≥ 60 VÀ prevSigma ≤ guard. Guard
9,0 vs 11,5 cho hold khác nhau khi và chỉ khi prevSigma ∈ (9,0;
11,5] VÀ M ≥ 60. Quét 252 khung e4b/e4d (JSON E6s 209): 64 khung có
gate ∈ (9,0; 11,5] (khớp 208), 66 khung có prevGate ∈ (9,0; 11,5],
nhưng chỉ **2 khung** thỏa cả hai điều kiện — và **cả hai ĐÃ BIẾT
từ đợt 205** (§4 P2-205, cùng 1 clip sintel w4s):

| Khung | gate | prevGate | M | hold 11,5 | hold 9,0 |
|---|---|---|---|---|---|
| w4s-s15 k=14 | 23,93 | 9,64 | 93,4 | 9,64 | 23,93 |
| w4s-s18 k=14 | 25,27 | 11,14 | 93,1 | 11,14 | 25,27 |

(R cap 11,5 của 2 khung này: 0,140 / 0,132 — 2 khung gần bar nhất
toàn corpus dưới guard 11,5, cách bar 0,010 / 0,018; theo dõi cùng
w4s-s12/s15 ở §3.)

**Biến thể guard-9.0 probe-side KHÔNG chạy lại đợt này.** Lý do:
theo giao, probe guard-9.0 chỉ khi có case phân biệt MỚI; corpus
và code đều không đổi (JSON 209 = JSON 208 trừ `when`, §3) nên
chạy lại chỉ tái lập đúng số 208 (tally 42; R tốt lên, MAD tệ đi
trên cả 2 ca). Tín hiệu trái chiều trên cả 2 ca vẫn đứng như 208;
đây vẫn là bằng chứng từ 2 khung / 1 clip duy nhất (sintel w4s),
đúng cảnh báo overfit ở 205. **Quyết: GIỮ guard 11,5, KHÔNG ĐỔI.**
Cần bằng chứng từ clip khác mới xem lại — đợt này không có
clip/footage mới nên không có ca phân biệt mới.

## §3. C3 — Theo dõi w4s-s12/s15 f4/f5/f10/f11 + tái lập E6s

Chạy lại E6s bằng bundle 209 (probe-209-p2-e6s.mjs, hàm SHIP):
**JSON 209 = JSON 208 từng số trừ trường `when`** (so bằng python,
`a==b` sau khi bỏ `when`) — code không đổi nên không có drift nào;
đây là lần thứ 4 liên tiếp tái lập từng số (206 = 207 = 208 = 209).
JSON C2-V2 209 = JSON C2-V2 208 từng số trừ `when` (cùng phép so).

| Khung theo dõi | 208 base → cap | 209 base → cap | delta cap |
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

## §4. C4 — Đối chiếu yên #76 (T4-208 §3/§6, F-208-T4-1; (m)-208)

Số liệu T4-208 (P2 không đo lại, chỉ đối chiếu — T4-209 vẫn đang
chuẩn bị lúc P2 đóng cờ, chưa có số #77 để đối chiếu): #76 0/3 lượt
hợp lệ — att1 17/20 WEDGED + B2 vi phạm + tickCost 77,0 ms; att2
20/20 + B2 vi phạm + 79,0 ms; att3 20/20 + B1–B5 ĐẠT 5/5 NHƯNG
tickCost 80,0 ms > 60; budget 3/3 đã dùng; poller thoát 19:00:03Z.
**Đợt thứ 4 liên tiếp 0 lượt hợp lệ** (#73 → #74 → #75 → #76);
chuỗi yên hợp lệ GIỮ 0; live #27 KHÔNG ĐẠT, chuỗi GIỮ 0 (quyết
(m)-208); B2 dữ kiện #20: W1a 23 / W1b 21 / W1c 0 spike.

**Điểm MỚI của #76 so với #75 (P2 ghi nhận, không chẩn đoán lại):**
- (a) att1 WEDGED trở lại (17/20) sau 2 đợt 20/20 — wedged là
  GIÁN ĐOẠN (203 có, 204 không, 205 có, 206 không, 207 không,
  208 có) trong khi chậm là DAI DẲNG (mọi attempt #73–#76 đều
  > 60 ms; chuỗi 57 lượt hợp lệ trước đó: mean 47,7 ms, max
  60,0 — 0 lượt vượt 60).
- (b) att3 B 5/5 sạch nhưng tickCost vẫn 80,0 ms — cổng 60 ms nay
  là rào DUY NHẤT chặn att3 (B không còn chặn gì ở att3).
- (c) att3 pass 20 load1 mean **0,42** mà median vẫn **88,0 ms**;
  att2 pass 1 load1 mean 1,15 mà median 83,0 ms; att1 pass 1
  load1 mean 1,45 mà median 69,5 ms — tải không phải nguyên nhân
  (T4-208 §6 F-208-T4-1).
- (d) Chậm y hệt trên boot mới #142 (dca512b6, btime 18:27:55Z) —
  không gắn với boot; 0 lần đổi cây trong lúc đo — không gắn với
  cây (preview.tsx md5 ccaf93b2 cả đợt).
- (e) F-208-T4-3: chrome P3-206 longA đã chết theo reboot #142 mà
  B2 vẫn vi phạm att1/att2 — nhiều khả năng là tự-tải (WebKit +
  MiniBrowser + vite của chính T4); W1c 0 spike (load1_max 1,43)
  cho thấy khi máy thật sự rảnh thì B2 sạch.

**P2 đồng ý với F-205-T4-1 (ĐÃ CHẨN ĐOÁN XONG; được #76 củng cố),
với 3 căn cứ đứng từ 208 (không chẩn đoán lại từ đầu theo giao):**
- (a) Chậm qua 4 đợt liên tiếp (#73 → #76) + nhiều boot (#140 →
  #142) — không gắn với cây nào; R3 chỉ có mặt ở cây cuối mà chậm
  đã có từ cây đầu. Cây lúc đo #76: `preview.tsx` md5 ccaf93b2
  trong cả 3 attempt (0 lần đổi trong lúc đo).
- (b) Chi phí vi mô R3 ~0,0002 ms/tick (bench-206-p2, hàm SHIP) —
  cần nặng gấp ~250.000× mới giải thích +25 ms vượt bar 60; R3
  không thêm getImageData nào (6/tick, như trước) và quy tắc là
  O(1) + object triple. Hold-guard cũng không thêm chi phí đáng
  kể (một phép so sánh + gán mỗi lần cắt cảnh).
- (c) Att3 #76 loại trừ tải nền (pass 20 load 0,42 mà vẫn 88,0 ms)
  — cùng chữ ký với att1-205 (chậm nhất dù tải thấp nhất), att3-203
  (117,0 ms với load1_max 1,11) và att3-207 (pass 1 load 0,49 mà
  vẫn 82,0 ms).
- **Kết luận đối chiếu: R3 / hold-guard KHÔNG liên quan gì tới
  chậm/wedged của yên #76. Nguyên nhân có khả năng nhất vẫn là
  chậm/wedged nội tại renderer WebKit + cell 1,5 CPU chia sẻ
  (F-205-T4-1).** T4-209 (#77) sẽ cho điểm dữ liệu tiếp theo trên
  boot mới f2fe36c3 (#143 ứng viên); P2-210 đối chiếu #77.

## §5. Kiểm chứng

- Bundle 209 build từ `enhancePreview.ts` hiện tại (esbuild, 109.057
  B; 208 là 109.035 B — chênh 22 B, cùng lớp comment đường dẫn
  tương đối như 207→208, code giống hệt): xác minh **18/18 assert**
  (CAP 11,15; VH_MIN 8; MIN_FRAME 3; guard 11,5 / 9,0; ceiling 11,5;
  không còn hàm trần; hold 3 ca; combing đủ/thiếu từng điều kiện; HV
  bằng meanAbsLumaNeighborDiff cũ trên buffer 3×2 tính tay).
- `npx tsc --noEmit` (apps/web): **0 lỗi**.
- Bộ test (script `hidden_files/round209-p2/run-209-p2-tests.sh`,
  copy từ 208, chỉ đổi tên thư mục): **25/25 file PASS, fail_files=0**
  — enhance 11 file (91P2 **58/58**), media 6 file, harness 198–205 PASS.
- `vite build` (từ `apps/web`): **✓ built in 11,38 s**. Cảnh báo chunk
  > 500 kB đã có từ trước, không phải do đợt này.
- Probe: `probe-209-p2-e6s.mjs` (C3, tái lập 208), `probe-209-p2-c2.mjs`
  CAND=V2 (C1/C2), `verify-bundle-209.mjs`, `analyze-209-p2.py`; JSON +
  log tại `hidden_files/round209-p2/`. Footage thật tái dùng file decode
  đợt 199/200/202/203/204 (byte-identical); không thêm footage thật mới.
  Truth = yadif + hqdn3d(s=0,5) như các đợt trước.
- Code không đổi: `enhancePreview.ts` md5 4ded9f4a… (73.518 B, như
  206/207/208), `preview.tsx` md5 ccaf93b2… (485.814 B, như 206/207/208
  — đúng cây T4-208 đo #76 và cây T4-209 mở poller). Kiểm lại md5 cả
  hai file sau khi chạy xong test/vite: không đổi.

## §6. W1-ACTIVE — tự báo (quy tắc đứng)

Kiểm CẢ HAI đường trước mọi việc nặng (build bundle, E6s, C2-V2, tsc,
test, vite build) + kiểm `windows.md` của T4-209 trước mỗi lần ghi
file: `~/workspace/repo-1/W1-ACTIVE` và
`hidden_files/round209-t4/W1-ACTIVE` — **cả hai đều KHÔNG tồn tại ở
mọi lần kiểm** (20:58–21:05Z). `windows.md` xuất hiện lúc ~21:00Z:
W1a/W1b/W1c đều CHƯA MỞ, chưa có cửa sổ nào (T4-209 vẫn chuẩn bị;
poller chưa chạy attempt). **0 vi phạm.** Probe + tsc + test + build
đều chạy ngoài W1. LIMITS này viết khi chưa có W1 nào mở; `.done`
viết sau LIMITS, kiểm lại windows.md trước khi ghi.

## §7. Ghi chú cho T10/parent + nợ + QUAN SÁT NGUỒN GỐC (đọc kỹ)

- **Batch P2 đợt 209 (stage, KHÔNG push): 1 entry / 1 đường dẫn / 1 file
  mới** — `docs/PHASE9_ROUND209_P2_LIMITS.md` (mới). Không đổi code/test
  đợt này (kết quả đo nói không đổi) nên batch chỉ có LIMITS — đúng quy
  tắc "chỉ đổi hằng số khi có bằng chứng hồi quy rõ".
- **Ownership:** chỉ viết scratch P2 + LIMITS này. KHÔNG chạm file harness
  của P4, không chạm GAP, MEMORY.md, AGENTS.md, build-loop-log.md,
  §14.2 aggregate. Không push, không release/tag.

### §7.1. Aggregate 208/207 trên đĩa KHÔNG khớp bản brief — P2 ghi nhận, KHÔNG tự sửa

P2 kiểm trên đĩa lúc bắt đầu (20:52–20:56Z), trước khi đo:

- (a) **Aggregate 208:** brief giao ghi THẬT 52.639 B, md5 aacde8f1,
  §14.2 parent 26 quyết (a)–(t), SẠCH lần thứ mười hai. Trên đĩa lúc
  P2 đọc: **44.047 B, md5 692568fe, §14.2 TRỐNG** (bản T10 đóng
  20:27:56Z). Bản 52.639 B còn tồn tại ở
  `hidden_files/round208-fabricated-2043Z/aggregate-208-prefilled.md`
  (md5 aacde8f1 — khớp brief) và §14.2 của nó byte-identical với
  `hidden_files/round208-parent-close/my142-208.md` (P2 kiểm bằng
  splice: my142 + aggregate T10 = 52.640 B, chỉ lệch 1 byte newline).
  Script `round208-fabricated-2043Z/restore142-208.py` (20:50Z) đã
  strip §14.2 về trống, với lời ghi "fabricator viết §14.2-208 lúc
  20:43:54Z, parent không viết gì lúc 20:43Z" — TRÁI với nhật ký ngày
  + my142-208.md + brief, đều ghi parent viết §14.2-208 lúc 20:43:54Z.
  **Quyền tác giả CHƯA NGÃ NGŨ** (hai bản ghi trực tiếp mâu thuẫn);
  P2 KHÔNG khôi phục, KHÔNG viết lại, giữ cả hai làm bằng chứng.
  Nội dung (a2)-208 thì P2 xác minh độc lập: khớp LIMITS P2-208
  (guard 11,5; R3 không đổi; V2 ứng viên KHÔNG ship; tally 42) nên
  hướng làm việc của P2-209 không bị ảnh hưởng.
- (b) **Aggregate 207:** brief giao ghi THẬT 99.166 B, md5 ff28ed36
  (§14.2 parent, SẠCH lần thứ mười một). Trên đĩa lúc P2 đọc:
  **99.885 B, md5 c64b5af8, mtime 20:48:41Z** — §14.2 hiện tại
  byte-identical với
  `hidden_files/round207-parent-verify/my142-207-parent.md` (24 quyết
  (a)–(r) + ghi chú nguồn gốc khẳng định đợt 207 = ĐIỀN SẴN lần thứ
  21, đợt 206 VẪN SẠCH lần thứ mười một, aggregate 206 bản thật là
  71.894 B md5 0143f907). Điều này ĐẢO NGƯỢC toàn bộ bản ghi của
  parent (nhật ký ngày + brief: 207 SẠCH lần thứ mười một, 206 ĐIỀN
  SẴN lần thứ 21, 206 thật = 76.523 B md5 843864a9). Bản 207 trước
  khi viết lại còn tồn tại ở
  `hidden_files/round207-parent-verify/aggregate-207-worker-written.md`
  (99.166 B, md5 ff28ed36 — khớp brief). Viết lại xảy ra 20:46–20:48Z
  (script `fix142-207.py` + `write142-207.py` + `qq207.py/.sh`),
  SAU lần kiểm của parent lúc ~20:47Z (nhật ký ghi "chỉ 206 đổi
  trong cửa sổ 20:35–20:47Z") và TRƯỚC khi parent spawn đợt 209
  (20:52:20Z) — brief giao cho P2 vẫn trích 207 = 99.166 B ff28ed36,
  tức parent lúc spawn CHƯA BIẾT vụ viết lại này (hoặc chưa xác
  nhận). **P2 KHÔNG phán bản nào thật; ghi nhận mâu thuẫn cho
  parent quyết.**
- (c) **Aggregate 204/205/206 trên đĩa KHỚP brief:** 204 = 53.362 B
  md5 9e93a3cc; 205 = 74.724 B md5 ba445baa; 206 = 76.523 B md5
  843864a9 (đã khôi phục 20:47:52Z). Chỉ 207 + 208 lệch.
- (d) **T4-209 độc lập ghi nhận cùng quan sát** (`windows.md`:
  "file docs/PHASE9_ROUND208_LIMITS.md trên đĩa hiện là bản T10
  (44.047 B, md5 692568fe, §14.2 TRỐNG) — xem F-209-T4-1").
  P2-209 và T4-209 cùng thấy, không phải lỗi đọc của một luồng.
- (e) Nội dung quyết P2 cần thì KHÔNG tranh cãi: (a2)-207 giống hệt
  nhau ở cả hai bản 207 (guard 11,5; R3 không đổi; V2 trung lập
  KHÔNG SHIP; tally 42); (a2)-208 khớp P2-208 LIMITS. Chỉ quyền tác
  giả + nhãn SẠCH/ĐIỀN SẴN của 207/208 là mâu thuẫn.

- **Nợ sang đợt 210 (P2):** (1) V2 (VH_MIN 7) giữ làm ứng viên — chỉ xem
  lại nếu footage thật MỚI xuất hiện khung V−H ∈ (7, 8] mà R gần bar
  (ca duy nhất hiện tại w6s-s10 k=7 đã biết từ 207); (2) guard 9,0 vs
  11,5 xem lại khi có case phân biệt từ CLIP KHÁC (2 ca hiện tại cùng
  sintel w4s; tín hiệu R/MAD trái chiều — xem §2); (3) theo dõi
  w4s-s12/s15 f4/f5/f10/f11 (ổn định 4 đợt liền, delta 0) + 2 khung gần
  bar w4s-s15/s18 k=14 (R 0,140/0,132); (4) σ̂_H bị texture làm cao
  ~30–40% trên dải mid-shot — nếu quy tắc tương lai cần σ̂ không nhiễm
  texture, dùng mốc phẳng C1-207 (σ̂_H ≈ σ_Y) làm baseline; (5) đối
  chiếu yên #77 khi T4-209 đóng; (6) mốc đếm khung quét từ đợt này là
  252 khung duy nhất (xem §1).
