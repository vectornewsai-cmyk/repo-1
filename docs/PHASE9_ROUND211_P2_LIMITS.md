# Đợt 211 P2 — V2 giữ ứng viên + guard 11,5 giữ + theo dõi w4s + đối chiếu yên #78 — KHÔNG ĐỔI HẰNG SỐ

**Nhiệm vụ (quyết (r)-210):** P1/P2 theo dõi (nợ đuôi 24/243 khung;
V2 ứng viên). V2 (VH_MIN 7) GIỮ làm ứng viên — chỉ xem lại nếu footage
thật MỚI xuất hiện khung V−H ∈ (7, 8] mà R gần bar; guard 9,0 vs 11,5
xem lại KHI CÓ case phân biệt từ CLIP KHÁC (chưa có thì GIỮ 11,5,
không đổi); theo dõi w4s-s12/s15 f4/f5/f10/f11 + 2 khung gần bar
w4s-s15/s18 k=14; đối chiếu yên #78. Không đổi hằng số khi chưa có
bằng chứng phân biệt.
**Verdict: KHÔNG ĐỔI HẰNG SỐ NÀO.** Guard mặc định GIỮ 11,5; R3 GIỮ
nguyên (H_MAX 11,15, VH_MIN 8, MIN_FRAME 3); V2 GIỮ làm ứng viên, KHÔNG
SHIP; không sửa code, không sửa test. Quét toàn bộ khung footage thật
(C1), quét case phân biệt guard (C2), tái lập E6s từng số (C3), đối
chiếu yên #78 (C4).
**Boot:** #146 ỨNG VIÊN (4e23a392, btime 02:28:57Z, epoch 1795919337
— P2 tự kiểm `/proc/stat` btime + boot_id lúc 03:00Z; T4-211 windows.md
xác nhận độc lập: #145 516bec4f ĐÃ CHẾT ~02:29Z, TRƯỚC khi đợt 211 mở
02:35:51Z — cùng mẫu đợt 210: boot đo thực tế là boot mới). P2 đo toàn
bộ trên boot này, không có reboot mới trong lúc P2 làm.

## §0. Tóm tắt số đo

| Thước | Đợt 210 | Đợt 211 (đo lại / mới) |
|---|---|---|
| Tally 53 nhóm (R3 ship) | 41 → 42 | **41 → 42 (tái lập từng số)** |
| 7 khung CHƯA → ĐẠT (R3) | 7/7 | **7/7 (R 0,005–0,049, không đổi)** |
| w4s-s12/s15 f4/f5/f10/f11 | delta +0,000 cả 8 khung | **delta +0,000 cả 8 khung** |
| N10 / N5b | 6,102/0,074 / 6,810/0,109 ĐẠT | không đổi |
| Khung V−H ∈ (7, 8] (quét toàn bộ) | 15 khung; chỉ 1 khung R gần bar (đã biết) | **15 khung, đúng 15 khung cũ; chỉ 1 khung R gần bar (đã biết từ 207)** |
| V2 (VH_MIN 8→7) | trung lập: tally 42, không ship | **trung lập: tally 42, KHÔNG SHIP** |
| Case phân biệt guard 9,0 vs 11,5 | 2 ca đã biết (205, cùng 1 clip) | **vẫn chỉ 2 ca đó — KHÔNG có ca mới** |
| Biến thể guard-9.0 probe-side | không chạy lại | **KHÔNG chạy lại (không có case mới — xem §2)** |
| Yên #78 (T4-210) | 1/2 lượt HỢP LỆ (att2 57,0 ms) | P2 đối chiếu: củng cố F-205-T4-1 (§4) |

## §1. C1 — Quét V−H ∈ (7, 8] trên TOÀN BỘ footage thật

**Phương pháp.** Như đợt 210 (quét JSON E6s + JSON C2-V2, lấy `vMinusH`
từng khung kèm R3-cap R và V2-cap R). Không có footage thật mới đợt
này: P1-211 `frames211.json` là số đo parity giọng (243 khung
haidang/maianh/quangson, trường f0/dH3 — KHÔNG có `vMinusH`/R, không
dùng được cho quét V2; gap maianh 2,73 dB, pooled 0,84 — khớp 210);
P4-211 lúc P2 đóng cờ chỉ có thư mục `scratch`, chưa có footage E6s
mới. Footage tái dùng file decode đợt 199/200/202/203/204
(byte-identical); JSON E6s 211 = JSON 208 trừ trường `when` (xem §3).

**Kết quả: 15 khung có V−H ∈ (7, 8] — đúng 15 khung đợt 208/209/210,
không thừa không thiếu** (đối chiếu bằng python, `analyze-211-p2.py`).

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

**V2: GIỮ làm ứng viên, KHÔNG SHIP.** Tally 41 → 42 (bằng R3); 7/7
khung ĐẠT; 0 khung CHƯA thêm. Lợi/hại vẫn triệt tiêu nhau như 207/208/
209/210 (+0,131 ở w6s-s10 k=7 đối lại +0,032 ở w4s-s15 k=5 + 0,007 ở
w2s-s15 k=14). Không có bằng chứng mới đổi ngưỡng: ca biên duy
nhất gần bar đã biết từ 207 và chưa có footage thật mới để xác
minh thêm. V2 tiếp tục làm ứng viên cho đợt sau.

## §2. C2 — Guard 9,0 vs 11,5: quét case phân biệt (KHÔNG chạy biến thể)

**Định nghĩa case phân biệt (từ code `heldNoiseSigmaForCut`).**
Hold giữ prev chỉ khi motion M ≥ 60 VÀ prevSigma ≤ guard. Guard
9,0 vs 11,5 cho hold khác nhau khi và chỉ khi prevSigma ∈ (9,0;
11,5] VÀ M ≥ 60. Quét 252 khung e4b/e4d (JSON E6s 211): 64 khung có
gate ∈ (9,0; 11,5] (khớp 208/209/210), 66 khung có prevGate ∈ (9,0;
11,5], nhưng chỉ **2 khung** thỏa cả hai điều kiện — và **cả hai ĐÃ
BIẾT từ đợt 205** (§4 P2-205, cùng 1 clip sintel w4s):

| Khung | gate | prevGate | M | hold 11,5 | hold 9,0 |
|---|---|---|---|---|---|
| w4s-s15 k=14 | 23,93 | 9,64 | 93,4 | 9,64 | 23,93 |
| w4s-s18 k=14 | 25,27 | 11,14 | 93,1 | 11,14 | 25,27 |

(R cap 11,5 của 2 khung này: 0,140 / 0,132 — 2 khung gần bar nhất
toàn corpus dưới guard 11,5, cách bar 0,010 / 0,018; theo dõi cùng
w4s-s12/s15 ở §3.)

**Biến thể guard-9.0 probe-side KHÔNG chạy lại đợt này.** Lý do:
theo giao, probe guard-9.0 chỉ khi có case phân biệt MỚI; corpus
và code đều không đổi (JSON 211 = JSON 208 trừ `when`, §3) nên
chạy lại chỉ tái lập đúng số 208 (tally 42; R tốt lên, MAD tệ đi
trên cả 2 ca). Tín hiệu trái chiều trên cả 2 ca vẫn đứng như 208/
209/210; đây vẫn là bằng chứng từ 2 khung / 1 clip duy nhất (sintel
w4s), đúng cảnh báo overfit ở 205. **Quyết: GIỮ guard 11,5, KHÔNG
ĐỔI.** Cần bằng chứng từ clip khác mới xem lại — đợt này không có
clip/footage mới nên không có ca phân biệt mới.

## §3. C3 — Theo dõi w4s-s12/s15 f4/f5/f10/f11 + tái lập E6s

Chạy lại E6s bằng bundle 211 (probe-211-p2-e6s.mjs, hàm SHIP):
**JSON 211 = JSON 208 từng số trừ trường `when`** (so bằng python,
`a==b` sau khi bỏ `when`) — code không đổi nên không có drift nào;
đây là lần thứ 6 liên tiếp tái lập từng số (206 = 207 = 208 = 209 =
210 = 211). JSON C2-V2 211 = JSON C2-V2 208 từng số trừ `when` (cùng
phép so).

| Khung theo dõi | 210 base → cap | 211 base → cap | delta cap |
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

## §4. C4 — Đối chiếu yên #78 (T4-210 §1–§4; (m)-210)

Số liệu T4-210 (P2 không đo lại, chỉ đối chiếu — T4-211 chưa mở cửa
nào lúc P2 đóng cờ, chưa có số #79 để đối chiếu): #78 **1/2 lượt HỢP
LỆ — lượt hợp lệ đầu tiên kể từ #72, chuỗi 0 lượt hợp lệ #73→#77
ĐỨT** — att1 tickCost median 61,0 ms (n=509; p90 88,0; max 131; min
29; hậu flip 61,0) KHÔNG HỢP LỆ (vượt cổng 1,0 ms); att2 median 57,0
ms (n=570; p90 85,0; max 195; min 28; hậu flip 58,0) HỢP LỆ.
Perpass pass 20: att1 58,0 ms (load1 mean 3,50); att2 62,0 ms (load1
mean 1,18) — pass cuối att2 cao hơn median chung nhưng không đổi
verdict. Wallbands: att1 56,0–65,5 ms; att2 54,0–58,0 ms (phẳng).
F6' ĐÓNG cả 2 lượt. Lag5 att1: 1 event, 8 occ, max +14f
(F-210-T4-5, mới); att2 lag5 0 occ. Labellag (b) 0 occ cả 2 attempt
— chuỗi 0 occ GIỮ 0. B2 #22 KHÔNG ĐO ĐƯỢC (b2watch đóng băng 00:26Z).
Chuỗi median tickCost 58 lượt: mean ≈47,8–47,9 (khoảng do làm tròn —
F-210-T4-6: chưa lưu danh sách đầy đủ), min 39,0, max 60,0, 0 lượt
vượt 60.

**Điểm MỚI của #78 so với #77 (P2 ghi nhận, không chẩn đoán lại):**
- (a) Lần đầu tiên sau 6 đợt có lượt HỢP LỆ — và lượt đó (att2,
  57,0 ms) chạy trên ĐÚNG cây có R3 (`preview.tsx` md5 ccaf93b2, 0 lần
  đổi trong lúc đo, cả 2 attempt cùng boot #145 516bec4f). Một cây có
  R3 VƯỢT cổng 60 ms thì R3 không thể là nguyên nhân khiến các lượt
  trước vượt cổng — đây là điểm dữ liệu trực tiếp đầu tiên theo
  hướng đó, mạnh hơn mọi lập luận chi phí vi mô trước đây.
- (b) Att1 61,0 ms chỉ vượt cổng 1,0 ms — lần trượt SÁT NHẤT từ trước
  tới nay — và att1 chạy trong W1a dưới tải ~3,5 đúng lúc P3/T2/T56
  cùng ghi file trong cửa (T4 §7); att2 chạy lúc chỉ P3 suite chạy,
  tải ~0,8. Chênh 4,0 ms giữa 2 attempt cùng boot/cây đi theo tải,
  không đi theo code (code không đổi giữa 2 attempt).
- (c) Att2 vẫn có pass cuối 62,0 ms và max 195 ms — tức ngay cả lượt
  HỢP LỆ cũng có đuôi chậm; cổng 60 ms nay là rào MỎNG (median 57–61
  ms kẹp sát cổng cả 2 attempt), không còn là rào xa như các đợt
  #73–#77 (74–118 ms). P2 chỉ ghi nhận — không đề xuất đổi cổng
  (cổng thuộc T4/parent).
- (d) #78 đo trên boot #145 — boot này ĐÃ CHẾT ~02:29Z trước khi đợt
  211 mở; T4-211 đo #79 trên boot mới #146. Không có dữ kiện #78 nào
  bị mất theo reboot (LIMITS T4-210 đã đóng trước reboot).

**P2 đồng ý với F-205-T4-1 (ĐÃ CHẨN ĐOÁN XONG; được #78 củng cố
mạnh thêm qua att2 HỢP LỆ, với caveat att1 nhiễm tải ở (b) trên),
với các căn cứ đứng từ 209/210 (không chẩn đoán lại từ đầu theo
giao):**
- (a) Lượt HỢP LỆ đầu tiên sau 6 đợt chạy trên đúng cây có R3, cùng
  boot/cây với lượt KHÔNG HỢP LỆ — chậm/không-chậm phân biệt nhau
  bằng tải lúc đo, không bằng cây. R3 chỉ có mặt ở cây cuối mà chậm
  đã có từ cây đầu (#73).
- (b) Chi phí vi mô R3 ~0,0002 ms/tick (bench-206-p2, hàm SHIP) —
  cần nặng gấp ~250.000× mới giải thích +25 ms vượt bar 60; R3
  không thêm getImageData nào (6/tick, như trước) và quy tắc là
  O(1) + object triple. Hold-guard cũng không thêm chi phí đáng
  kể (một phép so sánh + gán mỗi lần cắt cảnh).
- (c) Att1 #78 (61,0 ms, tải ~3,5, W1a chồng lấn) so với att2 #78
  (57,0 ms, tải ~0,8, yên thật) — cùng chữ ký với att1-205 (chậm
  nhất dù tải thấp nhất), att3-203 (117,0 ms với load1_max 1,11),
  att3-207 (pass 1 load 0,49 mà vẫn 82,0 ms) và att3-206: chậm
  không gắn với tải nền theo hướng đơn điệu, nhưng lần này tải
  giải thích được chênh lệch 4 ms giữa 2 attempt.
- **Kết luận đối chiếu: R3 / hold-guard KHÔNG liên quan gì tới
  chậm/wedged của yên #78. Nguyên nhân có khả năng nhất vẫn là
  chậm/wedged nội tại renderer WebKit + cell 1,5 CPU chia sẻ
  (F-205-T4-1).** T4-211 (#79, boot #146) sẽ cho điểm dữ liệu tiếp
  theo; P2-212 đối chiếu #79.

## §5. Kiểm chứng

- Bundle 211 build từ `enhancePreview.ts` hiện tại (esbuild, 108.848
  B; 210 là 109.035 B — chênh 187 B, CHỈ ở comment đường dẫn tương đối
  của esbuild, code giống hệt: diff 211 vs 210 chỉ khác
  `../../../../repo-1/...` thành `workspace/repo-1/...` và
  `node_modules/react/...` không còn tiền tố `workspace/repo-1/`;
  cùng mẫu 207→208/209→210): xác minh **18/18 assert** (CAP 11,15;
  VH_MIN 8; MIN_FRAME 3; guard 11,5 / 9,0; ceiling 11,5; không còn
  hàm trần; hold 3 ca; combing đủ/thiếu từng điều kiện; HV bằng
  meanAbsLumaNeighborDiff cũ trên buffer 3×2 tính tay).
- `npx tsc --noEmit` (apps/web): **0 lỗi**.
- Bộ test (script `hidden_files/round211-p2/run-211-p2-tests.sh`,
  copy từ 210, chỉ đổi tên thư mục): **25/25 file PASS, fail_files=0**
  — enhance 11 file (91P2 **58/58**), media 6 file, harness 198–205 PASS.
- `vite build` (từ `apps/web`): **✓ built in 27,92 s**. Cảnh báo chunk
  > 500 kB đã có từ trước, không phải do đợt này.
- Probe: `probe-211-p2-e6s.mjs` (C3, tái lập 208), `probe-211-p2-c2.mjs`
  CAND=V2 (C1/C2), `verify-bundle-211.mjs`, `analyze-211-p2.py`; JSON +
  log tại `hidden_files/round211-p2/`. Footage thật tái dùng file decode
  đợt 199/200/202/203/204 (byte-identical); không thêm footage thật mới.
  Truth = yadif + hqdn3d(s=0,5) như các đợt trước.
- Code không đổi: `enhancePreview.ts` md5 4ded9f4a… (73.518 B, như
  206/207/208/209/210), `preview.tsx` md5 ccaf93b2… (485.814 B, như
  206/207/208/209/210 — đúng cây T4-210 đo #78 và cây T4-211 mở poller).
  Kiểm lại md5 cả hai file sau khi chạy xong test/vite: không đổi.

## §6. W1-ACTIVE — tự báo (quy tắc đứng)

Kiểm CẢ HAI đường trước mọi việc nặng (build bundle, E6s, C2-V2, tsc,
test, vite build) + kiểm `windows.md` của T4-211 trước mỗi lần ghi
file: `~/workspace/repo-1/W1-ACTIVE` và
`hidden_files/round211-t4/W1-ACTIVE` — **cả hai đều KHÔNG tồn tại ở
mọi lần kiểm** (02:52–03:05Z). `windows.md` của T4-211 xuất hiện lúc
~03:00Z (P2 đọc trước khi ghi LIMITS): **CHƯA CÓ CỬA NÀO MỞ** trong
đợt 211 lúc P2 đóng cờ (poller T4-211 chưa chạy, trạng thái 03:00Z).
**0 vi phạm.** Probe + tsc + test + build đều chạy ngoài W1. LIMITS
này viết khi chưa có W1 nào mở; `.done` viết sau LIMITS, kiểm lại
windows.md trước khi ghi.

## §7. Ghi chú cho T10/parent + nợ + QUAN SÁT NGUỒN GỐC (đọc kỹ)

- **Batch P2 đợt 211 (stage, KHÔNG push): 1 entry / 1 đường dẫn / 1 file
  mới** — `docs/PHASE9_ROUND211_P2_LIMITS.md` (mới). Không đổi code/test
  đợt này (kết quả đo nói không đổi) nên batch chỉ có LIMITS — đúng quy
  tắc "chỉ đổi hằng số khi có bằng chứng hồi quy rõ".
- **Ownership:** chỉ viết scratch P2 + LIMITS này. KHÔNG chạm file harness
  của P4, không chạm GAP, MEMORY.md, AGENTS.md, build-loop-log.md,
  §14.2 aggregate. Không push, không release/tag.

### §7.1. Aggregate 206/207/208/209 trên đĩa — P2 quan sát trực tiếp, KHÔNG tự sửa

P2 kiểm trên đĩa ở HAI thời điểm (lúc bắt đầu 02:50Z và lúc sắp viết
LIMITS 03:04Z), kết quả GIỐNG NHAU — nhưng LỆCH brief mở đợt. T4-211
ghi nhận độc lập cùng kết luận (F-211-T4-1, windows.md) — P2 trích
đây là quan sát của T4, phần dưới là quan sát trực tiếp của P2:

- (a) **Lúc bắt đầu (02:50Z 29/11):** aggregate 210 = 53.294 B, md5
  bba8d36a — KHỚP brief THẬT. Nhưng 206 = 71.894 B md5 0143f907,
  207 = 99.885 B md5 c64b5af8, 208 = 63.011 B md5 9fb86d0e,
  209 = 58.729 B md5 83d41aeb — LỆCH brief THẬT (206 843864a9,
  207 ff28ed36, 208 c9bf886d, 209 c188812b). 204 = 9e93a3cc và
  205 = ba445baa thì khớp brief cả hai lần kiểm.
- (b) **Mtime: 206/207/208/209 = 02:46:43Z** (cả bốn cùng 1 giây,
  chênh nhau <1 s: .444/.525/.656/.811) — tức BỊ VIẾT LẠI ngay sau
  khi đợt 211 mở (02:35:51Z) và ngay sau mốc "xác minh lúc mở đợt
  02:45Z" trong brief. Kích thước đúng bộ bản giả sóng 1 đợt 209
  (206 71.894 B, 209 58.729 B). Đây là **lần viết lại thứ 7 nhắm vào
  các aggregate 206–209** (theo điều phối đợt 211 — P2 đếm 6 lúc viết
  bản đầu, đính chính ở (f)), lần đầu
  tiên xảy ra TRONG lúc đợt mới mở (02:46:43Z — 11 phút sau khi mở).
- (c) **Lúc sắp viết LIMITS (03:04Z):** không đổi so với (a) — cả
  bốn vẫn là bộ md5 giả trên, mtime vẫn 02:46:43Z. 210 = bba8d36a
  (mtime 02:33:30Z, ổn định từ lúc T10-210 đóng) và GAP = 33e3b0cb
  (mtime 00:07:27Z) KHÔNG ĐỔI ở cả hai lần kiểm.
- (d) **P2 KHÔNG phán ai viết/viết lại/khôi phục.** Chỉ ghi nhận:
  brief mở đợt nói md5 thật "đã xác minh lúc mở đợt 211 (02:45Z)"
  nhưng trên đĩa lúc 02:50Z đã là bộ giả — hoặc bản viết lại xảy ra
  giữa 02:45Z và 02:50Z, hoặc mốc xác minh trong brief không đúng
  như ghi. Nội dung quyết P2 cần thì KHÔNG tranh cãi: (d2)-210 trong
  brief khớp LIMITS P2-210 (guard 11,5; R3 không đổi; V2 ứng viên
  KHÔNG ship; tally 42) nên hướng làm việc của P2-211 không bị ảnh
  hưởng. P2 KHÔNG tự "sửa"/khôi phục aggregate — BÁO LẠI cho parent
  phán.
- (e) **Mâu thuẫn nội bộ trong §14.2-209 THẬT (ghi từ 210, vẫn đứng):**
  bullet nguồn gốc liệt kê 14 mục sạch nhưng tự xưng "lần sạch thứ
  mười ba" — và 206 nằm trong danh sách sạch trong khi bản ghi đứng
  nói 206 = ĐIỀN SẴN #21. P2 chỉ GHI NHẬN cho parent/T10 đính chính;
  KHÔNG tự sửa aggregate. (T01-210 đã hòa giải: brief nói 26 quyết
  nhưng §14.2 có 24 bullet (a)–(r) + 1 bullet nguồn gốc; đếm riêng
  (p2)(i)(ii)(iii) thì được 26.)
- (f) **ĐÍNH CHÍNH SAU KHI ĐÓNG CỜ (P2 tự kiểm lại 03:08Z, theo cập
  nhật khẩn của điều phối 03:04Z):** điều phối báo sóng 7 (02:46:43Z)
  ĐÃ ĐƯỢC KHÔI PHỤC bằng script viết mới, kiểm lại 03:04:45Z khớp toàn
  bộ (206 843864a9, 207 ff28ed36, 208 c9bf886d, 209 c188812b); bản giả
  lưu tại `hidden_files/round211-wave7-0246Z/` — P2 xác minh 4 file
  trong thư mục này đúng md5 giả 0143f907/c64b5af8/9fb86d0e/83d41aeb,
  mtime 03:04:45Z. **NHƯNG trên đĩa lúc P2 kiểm lại 03:08:15Z, cả bốn
  aggregate LẠI là bộ giả** (0143f907/c64b5af8/9fb86d0e/83d41aeb),
  mtime **03:07:32Z** (cả bốn cùng 1 giây: .288/.448/.657/.963) — tức
  **SÓNG VIẾT LẠI THỨ 8**, xảy ra ~3 phút sau mốc khôi phục/kiểm
  03:04:45Z của điều phối và ngay sau khi P2 viết .done (03:07Z).
  210 (bba8d36a) + GAP (33e3b0cb) + 204/205 vẫn KHÔNG ĐỔI. P2 KHÔNG tự
  "sửa"/khôi phục — BÁO LẠI cho parent phán. Kết luận (d) trên vẫn
  đứng: hướng làm việc của P2 không bị ảnh hưởng (quyết (d2)-210 đã
  khớp LIMITS P2-210 trước khi sóng xảy ra).

- **Nợ sang đợt 212 (P2):** (1) V2 (VH_MIN 7) giữ làm ứng viên — chỉ xem
  lại nếu footage thật MỚI xuất hiện khung V−H ∈ (7, 8] mà R gần bar
  (ca duy nhất hiện tại w6s-s10 k=7 đã biết từ 207); (2) guard 9,0 vs
  11,5 xem lại khi có case phân biệt từ CLIP KHÁC (2 ca hiện tại cùng
  sintel w4s; tín hiệu R/MAD trái chiều — xem §2); (3) theo dõi
  w4s-s12/s15 f4/f5/f10/f11 (ổn định 6 đợt liền, delta 0) + 2 khung gần
  bar w4s-s15/s18 k=14 (R 0,140/0,132); (4) σ̂_H bị texture làm cao
  ~30–40% trên dải mid-shot — nếu quy tắc tương lai cần σ̂ không nhiễm
  texture, dùng mốc phẳng C1-207 (σ̂_H ≈ σ_Y) làm baseline; (5) đối
  chiếu yên #79 khi T4-211 đóng (boot #146 mới, chưa có số lúc P2
  đóng cờ); (6) mốc đếm khung quét từ đợt này là 252 khung duy nhất
  (xem §1); (7) cổng yên 60 ms nay MỎNG (median #78 57–61 ms kẹp sát
  cổng) — theo dõi xem #79 có vượt lại không, nhưng KHÔNG đề xuất
  đổi cổng (thuộc T4/parent).
