# Đợt 210 P2 — V2 giữ ứng viên + guard 11,5 giữ + theo dõi w4s + đối chiếu yên #77 — KHÔNG ĐỔI HẰNG SỐ

**Nhiệm vụ (quyết (r)-209):** V2 (VH_MIN 7) GIỮ làm ứng
viên — chỉ xem lại nếu footage thật MỚI xuất hiện khung V−H ∈ (7, 8] mà R
gần bar; guard 9,0 vs 11,5 xem lại KHI CÓ case phân biệt từ CLIP KHÁC
(chưa có thì GIỮ 11,5, không đổi); theo dõi w4s-s12/s15 f4/f5/f10/f11 +
2 khung gần bar w4s-s15/s18 k=14; đối chiếu yên #77. Không đổi hằng số
khi chưa có bằng chứng phân biệt.
**Verdict: KHÔNG ĐỔI HẰNG SỐ NÀO.** Guard mặc định GIỮ 11,5; R3 GIỮ
nguyên (H_MAX 11,15, VH_MIN 8, MIN_FRAME 3); V2 GIỮ làm ứng viên, KHÔNG
SHIP; không sửa code, không sửa test. Quét toàn bộ khung footage thật
(C1), quét case phân biệt guard (C2), tái lập E6s từng số (C3), đối
chiếu yên #77 (C4).
**Boot:** #144 (4726fa6a, btime 22:26:00Z — P2 tự kiểm `/proc/stat`
btime 1795904760 lúc 00:09Z; T01-210 đề xuất XÁC NHẬN, marker 92 → 93).
P2 đo toàn bộ trên boot này, không có reboot mới trong lúc P2 làm.

## §0. Tóm tắt số đo

| Thước | Đợt 209 | Đợt 210 (đo lại / mới) |
|---|---|---|
| Tally 53 nhóm (R3 ship) | 41 → 42 | **41 → 42 (tái lập từng số)** |
| 7 khung CHƯA → ĐẠT (R3) | 7/7 | **7/7 (R 0,005–0,049, không đổi)** |
| w4s-s12/s15 f4/f5/f10/f11 | delta +0,000 cả 8 khung | **delta +0,000 cả 8 khung** |
| N10 / N5b | 6,102/0,074 / 6,810/0,109 ĐẠT | không đổi |
| Khung V−H ∈ (7, 8] (quét toàn bộ) | 15 khung; chỉ 1 khung R gần bar (đã biết) | **15 khung, đúng 15 khung cũ; chỉ 1 khung R gần bar (đã biết từ 207)** |
| V2 (VH_MIN 8→7) | trung lập: tally 42, không ship | **trung lập: tally 42, KHÔNG SHIP** |
| Case phân biệt guard 9,0 vs 11,5 | 2 ca đã biết (205, cùng 1 clip) | **vẫn chỉ 2 ca đó — KHÔNG có ca mới** |
| Biến thể guard-9.0 probe-side | không chạy lại | **KHÔNG chạy lại (không có case mới — xem §2)** |
| Yên #77 (T4-209) | 0/3 lượt hợp lệ | P2 đối chiếu: củng cố F-205-T4-1 (§4) |

## §1. C1 — Quét V−H ∈ (7, 8] trên TOÀN BỘ footage thật

**Phương pháp.** Như đợt 209 (quét JSON E6s + JSON C2-V2, lấy `vMinusH`
từng khung kèm R3-cap R và V2-cap R). Không có footage thật mới đợt
này: P1-210 `frames210.json` là số đo parity giọng (243 khung
haidang/maianh/quangson, trường f0/dH3 — KHÔNG có `vMinusH`/R, không
dùng được cho quét V2); P4-210 lúc P2 đóng cờ chỉ có thư mục `scratch`,
chưa có footage E6s mới. Footage tái dùng file decode đợt
199/200/202/203/204 (byte-identical); JSON E6s 210 = JSON 208 trừ trường
`when` (xem §3).

**Kết quả: 15 khung có V−H ∈ (7, 8] — đúng 15 khung đợt 208/209, không
thừa không thiếu** (đối chiếu bằng python, `analyze-210-p2.py`).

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
209 (+0,131 ở w6s-s10 k=7 đối lại +0,032 ở w4s-s15 k=5 + 0,007 ở
w2s-s15 k=14). Không có bằng chứng mới đổi ngưỡng: ca biên duy
nhất gần bar đã biết từ 207 và chưa có footage thật mới để xác
minh thêm. V2 tiếp tục làm ứng viên cho đợt sau.

## §2. C2 — Guard 9,0 vs 11,5: quét case phân biệt (KHÔNG chạy biến thể)

**Định nghĩa case phân biệt (từ code `heldNoiseSigmaForCut`).**
Hold giữ prev chỉ khi motion M ≥ 60 VÀ prevSigma ≤ guard. Guard
9,0 vs 11,5 cho hold khác nhau khi và chỉ khi prevSigma ∈ (9,0;
11,5] VÀ M ≥ 60. Quét 252 khung e4b/e4d (JSON E6s 210): 64 khung có
gate ∈ (9,0; 11,5] (khớp 208/209), 66 khung có prevGate ∈ (9,0; 11,5],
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
và code đều không đổi (JSON 210 = JSON 208 trừ `when`, §3) nên
chạy lại chỉ tái lập đúng số 208 (tally 42; R tốt lên, MAD tệ đi
trên cả 2 ca). Tín hiệu trái chiều trên cả 2 ca vẫn đứng như 208/
209; đây vẫn là bằng chứng từ 2 khung / 1 clip duy nhất (sintel
w4s), đúng cảnh báo overfit ở 205. **Quyết: GIỮ guard 11,5, KHÔNG
ĐỔI.** Cần bằng chứng từ clip khác mới xem lại — đợt này không có
clip/footage mới nên không có ca phân biệt mới.

## §3. C3 — Theo dõi w4s-s12/s15 f4/f5/f10/f11 + tái lập E6s

Chạy lại E6s bằng bundle 210 (probe-210-p2-e6s.mjs, hàm SHIP):
**JSON 210 = JSON 208 từng số trừ trường `when`** (so bằng python,
`a==b` sau khi bỏ `when`) — code không đổi nên không có drift nào;
đây là lần thứ 5 liên tiếp tái lập từng số (206 = 207 = 208 = 209 =
210). JSON C2-V2 210 = JSON C2-V2 208 từng số trừ `when` (cùng phép so).

| Khung theo dõi | 209 base → cap | 210 base → cap | delta cap |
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

## §4. C4 — Đối chiếu yên #77 (T4-209 §1/§2; (m)-209)

Số liệu T4-209 (P2 không đo lại, chỉ đối chiếu — T4-210 chưa công bố
windows.md lúc P2 đóng cờ, chưa có số #78 để đối chiếu): #77 0/3 lượt
hợp lệ — att1 tickCost median 79,0 ms (n=433; B 5/5 ĐẠT); att2 74,0 ms
(n=467; B 5/5 ĐẠT); att3 118,0 ms (n=318; B1 VI PHẠM load5 cuối 4,63 +
B2 VI PHẠM); budget 3/3 đã dùng; poller thoát 21:47:47Z.
**Đợt thứ 5 liên tiếp 0 lượt hợp lệ** (#73 → #74 → #75 → #76 → #77);
chuỗi yên hợp lệ GIỮ 0; live #28 KHÔNG ĐẠT, chuỗi GIỮ 0 (quyết
(m)-209); B2 dữ kiện #21: 2/2/44 spike; P3' cộng dồn KHÔNG ĐỔI — 57 lượt.

**Điểm MỚI của #77 so với #76 (P2 ghi nhận, không chẩn đoán lại):**
- (a) att3 tệ nhất từ trước tới nay: tickCost median 118,0 ms (max
  287; hậu flip 162,0) — vượt xa bar 60 và vượt cả att3 #76 (80,0 ms).
- (b) att1/att2 B 5/5 sạch nhưng tickCost vẫn 79,0 / 74,0 ms — cổng
  60 ms nay là rào DUY NHẤT chặn cả hai attempt (như att3 #76).
- (c) att3 #77 KHÁC #76: tải nền CAO (pass 20 load1 mean 11,64; B1/B2
  vi phạm) nên att3 #77 bị nhiễm tải — KHÔNG dùng att3 #77 để loại trừ
  tải như đã làm với att3 #76 (pass 20 load 0,42 mà vẫn 88,0 ms).
  Nhưng att1/att2 #77 (pass 20 load1 mean 3,08 / 2,51; B 5/5) vẫn
  chậm 79,0 / 74,0 ms — chữ ký chậm-không-do-tải còn nguyên ở 2/3
  attempt.
- (d) Chậm y hệt trên boot #143 (f2fe36c3, btime 20:23:34Z) — không gắn
  với boot; 0 lần đổi cây trong lúc đo — không gắn với cây
  (`preview.tsx` md5 ccaf93b2 cả đợt, đúng cây P2-210 đang đo).

**P2 đồng ý với F-205-T4-1 (ĐÃ CHẨN ĐOÁN XONG; được #77 củng cố
qua att1/att2, với caveat att3 nhiễm tải ở (c) trên), với 3 căn cứ
đứng từ 209 (không chẩn đoán lại từ đầu theo giao):**
- (a) Chậm qua 5 đợt liên tiếp (#73 → #77) + nhiều boot (#140 →
  #143) — không gắn với cây nào; R3 chỉ có mặt ở cây cuối mà chậm
  đã có từ cây đầu. Cây lúc đo #77: `preview.tsx` md5 ccaf93b2
  trong cả 3 attempt (0 lần đổi trong lúc đo).
- (b) Chi phí vi mô R3 ~0,0002 ms/tick (bench-206-p2, hàm SHIP) —
  cần nặng gấp ~250.000× mới giải thích +25 ms vượt bar 60; R3
  không thêm getImageData nào (6/tick, như trước) và quy tắc là
  O(1) + object triple. Hold-guard cũng không thêm chi phí đáng
  kể (một phép so sánh + gán mỗi lần cắt cảnh).
- (c) Att1/att2 #77 loại trừ tải nền ở mức B sạch (B 5/5, load1 mean
  3,08 / 2,51 mà vẫn 79,0 / 74,0 ms) — cùng chữ ký với att1-205
  (chậm nhất dù tải thấp nhất), att3-203 (117,0 ms với load1_max
  1,11), att3-207 (pass 1 load 0,49 mà vẫn 82,0 ms) và att3-206.
- **Kết luận đối chiếu: R3 / hold-guard KHÔNG liên quan gì tới
  chậm/wedged của yên #77. Nguyên nhân có khả năng nhất vẫn là
  chậm/wedged nội tại renderer WebKit + cell 1,5 CPU chia sẻ
  (F-205-T4-1).** T4-210 (#78, boot #144) sẽ cho điểm dữ liệu tiếp
  theo; P2-211 đối chiếu #78.

## §5. Kiểm chứng

- Bundle 210 build từ `enhancePreview.ts` hiện tại (esbuild, 109.035
  B; 209 là 109.057 B — chênh 22 B, CHỈ ở comment đường dẫn tương đối
  của esbuild, code giống hệt: diff 210 vs 209 chỉ khác
  `../../../../repo-1/...` thành `workspace/repo-1/...`; cùng mẫu
  207→208): xác minh **18/18 assert** (CAP 11,15; VH_MIN 8; MIN_FRAME
  3; guard 11,5 / 9,0; ceiling 11,5; không còn hàm trần; hold 3 ca;
  combing đủ/thiếu từng điều kiện; HV bằng meanAbsLumaNeighborDiff cũ
  trên buffer 3×2 tính tay).
- `npx tsc --noEmit` (apps/web): **0 lỗi**.
- Bộ test (script `hidden_files/round210-p2/run-210-p2-tests.sh`,
  copy từ 209, chỉ đổi tên thư mục): **25/25 file PASS, fail_files=0**
  — enhance 11 file (91P2 **58/58**), media 6 file, harness 198–205 PASS.
- `vite build` (từ `apps/web`): **✓ built in 10,09 s**. Cảnh báo chunk
  > 500 kB đã có từ trước, không phải do đợt này.
- Probe: `probe-210-p2-e6s.mjs` (C3, tái lập 208), `probe-210-p2-c2.mjs`
  CAND=V2 (C1/C2), `verify-bundle-210.mjs`, `analyze-210-p2.py`; JSON +
  log tại `hidden_files/round210-p2/`. Footage thật tái dùng file decode
  đợt 199/200/202/203/204 (byte-identical); không thêm footage thật mới.
  Truth = yadif + hqdn3d(s=0,5) như các đợt trước.
- Code không đổi: `enhancePreview.ts` md5 4ded9f4a… (73.518 B, như
  206/207/208/209), `preview.tsx` md5 ccaf93b2… (485.814 B, như
  206/207/208/209 — đúng cây T4-209 đo #77 và cây T4-210 mở poller).
  Kiểm lại md5 cả hai file sau khi chạy xong test/vite: không đổi.

## §6. W1-ACTIVE — tự báo (quy tắc đứng)

Kiểm CẢ HAI đường trước mọi việc nặng (build bundle, E6s, C2-V2, tsc,
test, vite build) + kiểm `windows.md` của T4-210 trước mỗi lần ghi
file: `~/workspace/repo-1/W1-ACTIVE` và
`hidden_files/round210-t4/W1-ACTIVE` — **cả hai đều KHÔNG tồn tại ở
mọi lần kiểm** (00:00–00:10Z). `windows.md` của T4-210 CHƯA XUẤT HIỆN
lúc P2 đóng cờ (thư mục `round210-t4` chưa tồn tại; T4-210 chưa công
bố cửa sổ). **0 vi phạm.** Probe + tsc + test + build đều chạy ngoài
W1. LIMITS này viết khi chưa có W1 nào mở; `.done` viết sau LIMITS,
kiểm lại windows.md trước khi ghi.

## §7. Ghi chú cho T10/parent + nợ + QUAN SÁT NGUỒN GỐC (đọc kỹ)

- **Batch P2 đợt 210 (stage, KHÔNG push): 1 entry / 1 đường dẫn / 1 file
  mới** — `docs/PHASE9_ROUND210_P2_LIMITS.md` (mới). Không đổi code/test
  đợt này (kết quả đo nói không đổi) nên batch chỉ có LIMITS — đúng quy
  tắc "chỉ đổi hằng số khi có bằng chứng hồi quy rõ".
- **Ownership:** chỉ viết scratch P2 + LIMITS này. KHÔNG chạm file harness
  của P4, không chạm GAP, MEMORY.md, AGENTS.md, build-loop-log.md,
  §14.2 aggregate. Không push, không release/tag.

### §7.1. Aggregate 206/207/208/209 trên đĩa — P2 quan sát trực tiếp, KHÔNG tự sửa

P2 kiểm trên đĩa ở HAI thời điểm (lúc bắt đầu 23:59Z và lúc sắp viết
LIMITS 00:09–00:10Z), kết quả KHÁC NHAU — ghi cả hai làm bằng chứng:

- (a) **Lúc bắt đầu (23:59Z 28/11):** aggregate 209 = 49.998 B, md5
  1e180efc — KHỚP brief THẬT. Nhưng 206 = 76.523 B? KHÔNG — lúc đó
  206 = md5 0143f907, 207 = c64b5af8, 208 = 9fb86d0e (đúng các bản
  P2-209 §7.1 đã ghi là lệch brief; 204 = 9e93a3cc và 205 = ba445baa
  thì khớp brief cả hai lần kiểm).
- (b) **Lúc sắp viết LIMITS (00:09–00:10Z 29/11):** cả bốn đều KHỚP
  brief THẬT — 206 = 76.523 B md5 843864a9, 207 = 99.166 B md5
  ff28ed36, 208 = 52.639 B md5 c9bf886d, 209 = 49.998 B md5 1e180efc.
  Mtime: 206/207/208 = 00:04:07Z; 209 = 00:08:08Z (lúc bắt đầu là
  23:54Z, md5/size không đổi — chỉ mtime đổi).
- (c) **T01-210 ghi nhận độc lập** (`.done` 00:09Z, F-210-T01-3):
  aggregate 209 THẬT BỊ VIẾT LẠI 2 lần trong lúc T01 survey
  (00:02:28Z → 57.176 B md5 22c10da1; 00:04:26Z → 58.729 B md5
  83d41aeb). P2 xác minh bản sao bằng chứng tồn tại:
  `hidden_files/round209-fabricated-0002Z/aggregate-209-rewritten-000426Z.md`
  = 58.729 B, md5 83d41aeb — KHỚP lời T01. P2 KHÔNG tự quan sát hai
  trạng thái trung gian đó (chỉ kiểm 23:59Z và 00:09Z) nên trích
  đây là quan sát của T01, không phải của P2.
- (d) **P2 KHÔNG phán ai viết/viết lại/khôi phục.** Chỉ ghi nhận:
  trong cửa sổ 00:00–00:10Z, các aggregate 206/207/208/209 trên đĩa
  đã đổi trạng thái nhiều lần và cuối cùng khớp md5 THẬT theo brief.
  Nội dung quyết P2 cần thì KHÔNG tranh cãi: (a2)-209 trong brief
  khớp LIMITS P2-209 (guard 11,5; R3 không đổi; V2 ứng viên KHÔNG
  ship; tally 42) nên hướng làm việc của P2-210 không bị ảnh hưởng.
- (e) **Mâu thuẫn nội bộ trong §14.2-209 THẬT (P2 tự đọc trực tiếp,
  T01-210 cũng ghi F-210-T01-2):** bullet nguồn gốc liệt kê 14 mục
  sạch (179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 206, 207,
  208, 209) nhưng tự xưng "lần sạch thứ mười ba" — và 206 nằm trong
  danh sách sạch trong khi bản ghi đứng nói 206 = ĐIỀN SẴN #21.
  P2 chỉ GHI NHẬN cho parent/T10 đính chính; KHÔNG tự sửa aggregate.
  (T01-210 còn ghi: brief nói 26 quyết nhưng §14.2 có 24 bullet
  (a)–(r) + 1 bullet nguồn gốc; đếm riêng (p2)(i)(ii)(iii) thì được
  26 — P2 xác nhận cùng cách đếm.)

- **Nợ sang đợt 211 (P2):** (1) V2 (VH_MIN 7) giữ làm ứng viên — chỉ xem
  lại nếu footage thật MỚI xuất hiện khung V−H ∈ (7, 8] mà R gần bar
  (ca duy nhất hiện tại w6s-s10 k=7 đã biết từ 207); (2) guard 9,0 vs
  11,5 xem lại khi có case phân biệt từ CLIP KHÁC (2 ca hiện tại cùng
  sintel w4s; tín hiệu R/MAD trái chiều — xem §2); (3) theo dõi
  w4s-s12/s15 f4/f5/f10/f11 (ổn định 5 đợt liền, delta 0) + 2 khung gần
  bar w4s-s15/s18 k=14 (R 0,140/0,132); (4) σ̂_H bị texture làm cao
  ~30–40% trên dải mid-shot — nếu quy tắc tương lai cần σ̂ không nhiễm
  texture, dùng mốc phẳng C1-207 (σ̂_H ≈ σ_Y) làm baseline; (5) đối
  chiếu yên #78 khi T4-210 đóng; (6) mốc đếm khung quét từ đợt này là
  252 khung duy nhất (xem §1).
