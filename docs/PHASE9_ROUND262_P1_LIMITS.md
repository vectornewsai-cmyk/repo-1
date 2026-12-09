# PHASE9_ROUND262_P1_LIMITS.md — P1-262 (Editing Core — stabilization / MAE)

Đợt 262, luồng P1 (chủ đề chính). Mở đợt 23:35:51Z 08/12/2026 (06:35:51 +07 09/12).
Hạn nộp sớm ~01:35:51Z, hạn cứng 02:35:51Z. Boot lúc mở #231 (btime 1796772843 =
23:34:03Z, boot_id d958ab63-1583-47fc-94fe-8807e119545d); reboot #50 trước khi mở
1m48s. Boot hiện tại #232 (sau reboot #51, xem §6).

Neo parent-261 (§14.2-261 bản parent thật, agg 103.059 B / a51f51d0): H1 VẪN MỞ —
MAE stab10 A 20,81 / B 19,52 / C 18,84 / D 20,55 (pooled 260+261; C gần nhất
nhưng rep2 21,69 không khẳng định rep1 16,00). GIỮ REVERT frame-2 + GIỮ SỬA
tracked=1 + GIỮ SỬA bước lùi −3 (dung sai 4), MODE cuối `frame`. FPS gộp
260+261: 3 run sạch, mean 0,95× — chưa chắc chắn. r261 = 14/26/26/25;
204–261 = 734/3.133/2.941/2.897. (q) parent-261 = 57.

## §1. Tóm tắt — H1 VẪN MỞ

- **Arm E mới (frame / stride=3): GIẢ THUYẾT BỊ BÁC BỎ.** E stab10 pooled 20,26
  (n=6) TỆ HƠN B (frame-2) 17,41 đúng +2,84; stab9v tệ hơn +1,65. E lặp lại
  khá (2 rep lệch nhau 1,47) nhưng ở mức tệ.
- **Quan hệ stride–MAE KHÔNG đơn điệu:** stride-1 (D) 20,55 ≈ stride-3 (E)
  20,26 > stride-2 (B) 17,41. B là điểm ngọt — thêm hay bớt ước lượng đều
  tệ hơn. Cơ chế "làm mượt ngầm qua stride" có giới hạn: stride-3 làm mượt
  quá tay, mất độ bám quỹ đạo.
- **Rep C thứ 3 = 19,82** (vs rep1 16,00, rep2 21,69): C pooled (n=6) = 20,76 —
  16,00 ở 260 xác nhận là rep may mắn. C không còn là arm tốt nhất.
- **KHÔNG arm nào ≤ 15.** Tốt nhất stab10 = B 17,41; tốt nhất stab9v = B 17,79.
  H1 VẪN MỞ.
- **FPS đợt 262: 0/4 run sạch** (off 5,75–10,41 paints/s). Gộp 261+262: chỉ
  1 run sạch (0,85×) — KHÔNG ĐẠT 1,00×, không kết luận được tỉ lệ FPS.
- **Reboot #51** (~23:54:06Z, giữa D1) giết waiter debounce (SIGTERM), /tmp
  wipe lần 2 trong đợt (lần 1 là #50 trước khi mở); không mất dữ liệu đo
  (chưa có run nào chạy); waiter khởi động lại, GO thật 00:28:06Z.
- **Bundle cuối KHÔNG đổi:** index-kGV2iAMw.js, md5 ca7c2bf1 — KHỚP BYTE với
  bundle cuối đợt 260/261. Không cần flip dist.
- Kiểm chứng cuối: tsc --noEmit exit 0; tests 245–262 PASS (FAIL=0);
  click-test enhance-preview 8/8 PASS.

## §2. Arm E — giả thuyết, thử nghiệm, bác bỏ

### Giả thuyết
E = `STABILIZE_ESTIMATE_MODE="frame"`, `STABILIZE_ESTIMATE_STRIDE=3` (bỏ qua
2/3 ước lượng: gap 1–2 sau frame đã ước lượng). Đợt 261 chứng minh stride-2
tốt hơn stride-1 (B pooled 19,52 vs D 20,55, đúng +1,04) — cơ chế: bỏ qua
ước lượng = làm mượt NGẦM quỹ đạo (trung bình trượt W mẫu đã vẽ trải dài
2× thời gian so với stride-1). Stride-3: trung bình trượt trải dài 3× thời
gian → quỹ đạo MƯỢT HƠN B → MAE stab10 có thể < 15. Hướng NGƯỢC D
(stride-1, ít mượt nhất, tệ nhất). Cái giá: quỹ đạo thưa hơn (trackCalls
giảm ~1/3) — có thể mất độ bám ở đoạn rung nhanh.

### Khóa ngữ nghĩa bằng test
`apps/web/src/lib/stabilizePreview262P1.test.ts` (mới, viết lúc gate CLEAR
23:42:04Z — trước S1 23:46:08Z, 12 checks): stride-3 gap 1/2 → bỏ qua,
gap 3/4 → không bỏ; ByMode frame stride=3 tương tự; hồi quy stride-2
(chỉ bỏ gap 1), stride-1 (không bao giờ bỏ), off (không bỏ), fail-safe
stride 0/NaN/âm, tracked < 3, gap <= 0, hồi quy RESEED=4, trạng thái cuối
(MODE frame, MIN_INTERVAL_MS 33, BLUR_HALF_RES true). 12/12 PASS lúc viết;
suite đầy đủ 245–262 PASS lúc chốt (xem §8).

### Kết quả đo thật (2 rep, exit 0, 23/23 snapshot valid mỗi run)
| Run | Thời gian (Z) | Bundle (md5) | stab10 | stab9v | bal |
|---|---|---|---|---|---|
| E rep1 | 00:43:41–00:50:26 | index-DL7YHrEG.js (ef092a94) | 19,52 | — | — |
| E rep2 | 00:50:36–00:56:19 | index-DL7YHrEG.js (ef092a94, build xác định, khớp rep1) | 20,99 | — | — |

Pooled E (n=6): **stab10 20,2561 (sd 1,43; khoảng 17,87–21,61), stab9v 19,45,
bal 19,28**. Lệch giữa 2 rep 1,47.
Cơ chế đã xác nhận hoạt động đúng thiết kế: skipDelta snapshot tổng rep1
= 55, rep2 = 67 (vs B rep4 = 38, C rep3 = 2); cửa sổ FPS stab
skippedDelta=12 (rep1: trackCalls=27, rfN=42) / 6 (rep2: trackCalls=23,
rfN=31). Bỏ qua xảy ra đúng như thiết kế — giả thuyết sai ở kết quả, không
phải ở cơ chế.
### Bác bỏ
E−B = **+2,84** stab10 / **+1,65** stab9v; E−C = −0,50; E−D = −0,30; E−A =
−0,56. Thêm làm mượt ngầm KHÔNG cải thiện MAE — ngược lại, làm tệ hơn so
với B. Cơ chế có thể: stride-3 thưa quá → trung bình trượt dùng mẫu cũ
hơn, quỹ đạo trễ/lệch so với transform per-frame của vidstab (render tham
chiếu smoothing=10); stride-2 là điểm cân bằng giữa nhiễu ước lượng và độ
tươi của mẫu. **Caveat nhiễu tải:** cả 2 rep E đều chạy lúc máy nặng (FPS
sập, xem §4). Nhưng E rep2 (load1 0,74 trước FPS — yên nhất đợt) vẫn 20,99,
và E ổn định qua 2 rep — kết luận "E không tốt hơn B" đứng, dù chênh lệch
tuyệt đối có thể bị tải làm phóng đại. Arm E KHÔNG được đề xuất làm mặc định.

## §3. MAE — bảng pooled 261+262 (cùng blur-half, cùng code sửa tracked=1 + RESEED=4 + raw-wait settle; KHÔNG pooled gộp arm)

Means: `means-262-p1.py` (đọc cả round261-p1 + round262-p1; P4-262 CHƯA NỘP
lúc P1 chốt 01:05Z — đối chiếu 4 chữ số sau, xem §9(e)). RUNS: 261-A3,
261-B3, 262-B4, 261-C2, 262-C3, 261-D1/D2, 262-E1/E2. Seek-compare
byte-identical cả 4 run 262: 5,7087 / 5,9985 / 6,2161 (như 259/260/261).
est_err mean stab21 (px): C rep3 0,81/0,54; E rep1 0,664/0,948; E rep2
0,822/0,605; B rep4 0,66/0,813 — sai số ước lượng nhỏ (~0,5–1,0 px) ở mọi
arm, nên khoảng cách MAE vs vidstab KHÔNG nằm ở estimator.

| Arm | n | stab10 (mean / sd / khoảng) | stab9v | bal | Từng rep stab10 | Lệch max giữa rep |
|---|---|---|---|---|---|---|
| A time-33 | 3 | **20,8142** / 1,18 / 19,56–21,90 | 18,14 | 16,10 | **20,81** (chỉ rep3 trong pool) | 0,00 |
| B frame-2 | 6 | **17,4114** / 2,11 / 14,95–19,99 | **17,79** | 20,75 | 18,05 / **16,77** | 1,29 |
| C off | 6 | **20,7572** / 1,41 / 18,67–23,01 | 20,16 | 18,72 | 21,69 / **19,82** | 1,87 |
| D frame-1 | 6 | **20,5541** / 3,66 / 15,99–24,97 | 20,72 | 19,02 | 20,92 / 20,19 | 0,72 |
| E frame-3 | 6 | **20,2561** / 1,43 / 17,87–21,61 | 19,45 | 19,28 | 19,52 / **20,99** | 1,47 |

Chênh lệch stab10: B−A −3,40; C−B +3,35; D−B +3,14; E−B +2,84; E−C −0,50;
E−D −0,30; E−A −0,56. stab9v: E−B +1,65.

### Từng rep đợt 262 (bundle + thời gian)
| Run | Thời gian (Z) | MODE/stride | Bundle (md5) | stab10 rep |
|---|---|---|---|---|
| C rep3 | 00:35:51–00:43:34 | off / 2 | index-BYjFjH5-.js, 1.812.223 B, fa98e9ba | 19,82 |
| E rep1 | 00:43:41–00:50:26 | frame / 3 | index-DL7YHrEG.js, 1.812.403 B, ef092a94 | 19,52 |
| E rep2 | 00:50:36–00:56:19 | frame / 3 | index-DL7YHrEG.js, 1.812.403 B, ef092a94 | 20,99 |
| B rep4 | 00:56:34–01:01:41 | frame / 2 | index-kGV2iAMw.js, 1.812.403 B, ca7c2bf1 | 16,77 |

- **C rep3 (19,82) vs rep1 (16,00) vs rep2 (21,69):** giá trị 16,00 ở 260
  xác nhận là rep may mắn. C pooled 20,76 giờ rõ ràng tệ hơn B 3,35 —
  C không còn là ứng viên đóng H1.
- **B rep4 (16,77) là rep tốt nhất của pool 261+262** (tốt hơn B rep3
  18,05 đúng 1,29) — B pooled 17,41, vẫn là arm tốt nhất cả stab10 lẫn
  stab9v.
- **Noise-control:** các slot xác định spread **0,00 ở mọi nhóm** (static720/
  stab10 = 2,29; noisy720/d05 = 5,25; noisy1080/d05 = 4,81; interlaced720/
  deint0 = 2,40; comb720/deint-d05 = 6,00) — pipeline đo ổn định; chênh lệch
  arm là thật. Slot `none` vẫn BÁC BỎ làm noise-control (261 rep2 D=12,43
  dị thường; các run 262: 1,94–2,70).

## §4. FPS — đo lại khi máy yên: máy KHÔNG yên, 0/4 run sạch

Cùng 4 run như trên (off ≥ 18 paints/s mới tính là sạch). Loadavg
(mở đầu / trước FPS):

| Run | Thời gian (Z) | load1 mở đầu / trước FPS | off | stab10 | bal | stab/off | Kết luận |
|---|---|---|---|---|---|---|---|
| C rep3 | 00:35:51–00:43:34 | 8,20 / 10,21 | 5,75 | 3,25 | 2,48 | — | SẬP |
| E rep1 | 00:43:41–00:50:26 | 0,83 / 10,88 | 6,79 | 9,96 | 2,84 | — | SẬP |
| E rep2 | 00:50:36–00:56:19 | 1,31 / 0,74 | 10,41 | 7,45 | 3,08 | — | SẬP |
| B rep4 | 00:56:34–01:01:41 | 5,87 / 3,11 | 8,72 | 5,35 | 9,76 | — | SẬP |

- **FPS sạch đợt 262: 0/4 run — không kết luận được tỉ lệ FPS.**
  Gộp 261+262: 1 run sạch duy nhất (261-B rep3, 0,85×), mean **0,85×**.
  Bức tranh tệ hơn gộp 260+261 (3 run sạch, mean 0,95×) vì 262 thêm
  0 run sạch.
- Máy KHÔNG thật sự yên trong đợt 262: ngay cả E rep2 với load1 0,74
  trước FPS cũng chỉ đạt off 10,41 paints/s — nút thắt không chỉ là
  loadavg (headed Chrome + các luồng 262 khác chạy song song). Cần đo lại
  khi máy thật sự nhàn (các luồng khác xong), hoặc xem lại phương pháp
  đo FPS (ngưỡng off 18 paints/s trên VM headed có thể quá cao).
- Cửa sổ FPS: E rep1 stab skippedDelta=12 trackCalls=27 rfN=42; E rep2
  skippedDelta=6 trackCalls=23 rfN=31; B rep4 skippedDelta=1
  trackCalls=24 rfN=26 (paints thưa → gap giữa frame đã vẽ thường ≥ 2
  nên stride-2 hiếm khi đủ điều kiện bỏ — cùng caveat 254/255); C rep3
  skippedDelta=0 trackCalls=14 rfN=15 (off không bỏ qua, đúng thiết kế).

## §5. Validity / settle / reseed — sạch, mạnh hơn 261

- **Validity: 23/23 valid mọi run** (attemptsHistogram: C rep3 21×1 + 2×2;
  E rep1 22×1 + 1×2; E rep2 23×1; B rep4 23×1). Merge partial=false,
  cases 26/26 mọi run.
- **Settle/overshoot** (attempt được chọn, 16 snapshot played/run; budget=0,
  unknown=0 mọi run): C rep3 exact=2/stable=14, overshoot mean 0,217
  (tệ nhất); E rep1 exact=2/stable=14, 0,133; E rep2 exact=4/stable=12,
  0,177; B rep4 exact=5/stable=11, **0,102 (tốt nhất)**. Run chậm →
  overshoot lớn → MAE cao hơn (nhiễu tải, xem §2 caveat).
- **Reseed** (`reseed-scan262.py` — quét sâu hơn 261: không chỉ grep log
  mà đọc trực tiếp probe JSON, attempt được chọn): **trajReseeds n=0 ở
  mọi snapshot played (16/run × 4 run)** — chỉ shaky720/none là null
  (không có quỹ đạo). **0 drop GIỮA lượt phát** (cùng playId) ở mọi run;
  **0 bước lùi cùng playId trong tailFull** (không có df < 0 nào — kể cả
  −1/−2). Mọi drop đều là restart ở BIÊN playId theo thiết kế
  (C rep3: 30; E rep1: 29; E rep2: 31; B rep4: 19 — đổi clip / play mới /
  seek về frame 0).
- Các ca biên đáng ghi: E rep1 static gap **−4** (frame 95←99, playId
  19→18, đổi nguồn nhãn rvfc→ct-fresh) — bước lùi −4 ở biên play mới,
  restart theo biên; C rep3 + E rep2 gap **−5** (frame 94←99, playId
  11→10, cùng cặp frame lặp lại qua các slot) — restart ở biên; B rep4
  static gap **+1** (140←139, ct-fresh←rvfc) — đổi nhãn tiến. **Không có
  bước lùi nào ≤ 4 GIỮA lượt phát bị reseed sai** — sửa −3 + tracked=1
  giữ nguyên hiệu lực, mạnh hơn cả 261 (261 còn 1 gap −3 ở biên).

## §6. DECODE-262 + reboot #51 + W1

- **DECODE-262 (cửa thật theo P3-262 §13.1):** S1 [23:46:08Z, 23:49:23Z],
  G1 [23:49:23Z, 23:49:33Z] 10 s, D1a [23:49:46Z, 23:54:08Z], D1b
  [23:56:05Z, 00:27:10Z], marker GO 00:27:10Z. S1 = +10m17s sau mở đợt
  (trễ 17 s so với mốc 10 phút — P3: build + suite chạy dài).
- **Ghi waiter của P1 (log ra /tmp, không ghi kit/repo trong cửa):**
  S1 marker HIEN 23:46:15Z (poll, 7 s sau mốc P3); waiter thường báo GO
  GIẢ 23:49:36Z (đúng khe G1 — bài học 261: marker biến mất 6–13 s giữa
  S1 và D1); waiter debounce thấy marker vắng 1/3 lúc 23:56:05Z (khe
  D1a→D1b) rồi mọc lại; **GO THẬT 00:28:06Z** (marker vắng 00:27:26Z /
  00:27:46Z / 00:28:06Z — debounce 60 s sau marker GO 00:27:10Z của P3).
  Gate CLEAR 00:28:15Z nhưng **W1 đang mở → BLOCKED, chờ đúng**.
- **REBOOT #51** (#231→#232, ~23:54:06Z, btime 1796774046, boot_id
  f0926429-392a-43d9-b74e-780ad611928a; #231 sống 1.203 s): xảy ra GIỮA D1.
  Giết waiter debounce (SIGTERM, báo về 23:55:03Z); /tmp wipe (mất
  `/tmp/round262-p1` — gồm log waiter thường; các mốc S1 23:46:15Z + GO
  giả 23:49:36Z đã báo về qua handoff nên còn trong LIMITS này). Không
  mất dữ liệu đo (chưa có run nào chạy lúc #51). Waiter debounce khởi
  động lại 23:55:25Z, thấy marker HIEN ngay. **P1 KHÔNG phán #51 /
  (m) #231** — thuộc T2-262 (parent đã phán (m) #230 RAW = 1 ở (d)-261;
  (m) #231 RAW = 0 theo T01-262 vì không run nào đang chạy lúc #50).
- **W1-262 (T4-262 §7.3): 2 cửa SẠCH, 0 sự kiện** — W1-1 [00:27:26Z,
  00:31:04Z], W1-2 [00:31:32Z, 00:35:05Z]; chuỗi 0-vi-phạm GIỮ 0 (đề xuất).
  Waiter W1 của P1: HIEN 00:28:25Z, GO 00:35:46Z (debounce 60 s).
  Gate CLEAR 00:35:49Z; run đầu (C rep3) bắt đầu 00:35:51Z.
- **Gate CLEAR** (ghi vào LIMITS theo luật): 23:42:04Z (viết test), 00:35:49Z
  (trước run đầu), 3 lần/run × 4 run (trước run / sau verify / sau build),
  01:01:59Z, 01:02:05Z, 01:02:15Z, 01:03:04Z, 01:03:19Z, 01:04:38Z,
  01:05:55Z (trước LIMITS này) + 00:35:46Z (waiter W1 lúc GO). Tổng
  **21 lần CLEAR, 2 lần BLOCKED** (00:28:06Z waiter DECODE + 00:28:15Z
  tay — cùng cửa W1, chờ đúng, không ghi gì).
- **P1 có 0 file trong S1/D1** (P3-262 §13.2: T7/T5/P1/T56/P2 vắng mặt hoàn
  toàn trong mọi cửa) — kỷ luật gate được P3 xác minh độc lập.

## §7. Trạng thái cuối — source + dist

- Source cuối: `STABILIZE_ESTIMATE_MODE="frame"`, `STABILIZE_ESTIMATE_STRIDE=2`,
  `STABILIZE_ESTIMATE_MIN_INTERVAL_MS=33`, `STABILIZE_BLUR_HALF_RES=true`,
  `STABILIZE_LABEL_FORCE=null`, `STABILIZE_RESEED_MAX_BACKSTEP_FRAMES=4` —
  đúng trạng thái cuối đợt 261. `stabilizePreview.ts` KHÔNG đổi vĩnh viễn
  trong đợt này (chỉ flip tạm MODE/STRIDE cho từng run rồi khôi phục; đã
  grep xác minh).
- dist hiện tại `apps/web/dist/`: bundle `index-kGV2iAMw.js` (1.812.403 B,
  md5 ca7c2bf17554fec6459c0e052eff88ab) + css — bundle KHỚP BYTE với cuối
  đợt 260/261, `index.html` trỏ đúng. **dist/ KHÔNG đưa vào batch đợt này**
  (bundle không đổi, đã có trong dist từ 260).
- Ghi nhận: toàn bộ cây dist có mtime 23:42:35Z (P3-262 §13.3 — copy toàn
  cây trước S1, cùng mẫu 261: mtime 20:41:59Z, chưa xác định luồng nào
  copy). P1 KHÔNG copy dist trong đợt này (COPY_DIST=0 ở cả 4 run; build
  --outDir staging /tmp; probe dùng vite dev). Nội dung byte-identical,
  không ảnh hưởng DECODE (trước S1).
- File đổi/thêm trong batch: `apps/web/src/lib/stabilizePreview262P1.test.ts`
  (mới), `docs/PHASE9_ROUND262_P1_LIMITS.md` (mới). Không binary.

## §8. Kiểm chứng cuối (trên source cuối, boot #232)

- `npx tsc --noEmit` (từ `apps/web`) **exit 0** (01:03:19Z).
- `run-tests262.sh`: tests **245–256, 259, 260, 261, 262 PASS; FAIL=0**,
  173 dòng ok (log `tests262.log`, tóm tắt `tests262-final.log`). Test 246
  PASS ngay lần đầu (flaky 1,99× ở 261, không cần retry lần này).
- Click-test enhance-preview cuối (`clicktest-enhance-preview262-pipe.mjs`,
  P1_REPO=/home/hatch/workspace/repo-1): **8/8 PASS** (B0–B6 + H9 0 lỗi trang),
  01:05:21Z.

## §9. Quyết chờ parent

(a) **H1 VẪN MỞ** — không arm nào ≤ 15 (tốt nhất B 17,41 pooled, B rep4
    16,77 là rep tốt nhất pool 261+262; E mới bị bác bỏ: E 20,26 tệ hơn B
    đúng +2,84). Quan hệ stride–MAE không đơn điệu, B (stride-2) là điểm
    ngọt. Hướng tiếp theo? Đề xuất cân nhắc: (i) arm cửa sổ làm mượt trực
    tiếp (preview smoothing 10 → 15, đổi cửa sổ thay vì stride); (ii) tấn
    công nhiễu tải/overshoot (raw-wait settle) thay vì stride — rep chậm
    luôn MAE cao hơn; (iii) một rep B trên máy thật sự nhàn để tách hiệu
    ứng arm khỏi nhiễu tải.
(b) **GIỮ REVERT frame-2 + tracked=1 + −3 (dung sai 4), MODE cuối `frame`?**
    Đề xuất GIỮ — B rep4 là rep tốt nhất pool; mọi số đợt này đều đo trên
    nền đó; E không thay thế B.
(c) **FPS:** 0/4 run sạch đợt này (gộp 261+262: 1 run sạch, 0,85×). Đề xuất
    đo lại chỉ khi máy thật sự nhàn (các luồng khác xong), hoặc xem lại
    phương pháp (ngưỡng off 18 paints/s trên VM headed có thể quá cao).
(d) Ghi nhận **reboot #51** + /tmp wipe (waiter chết SIGTERM, log waiter
    thường mất — các mốc đã ghi ở §6).
(e) **P4-262 CHƯA NỘP lúc P1 chốt (01:05Z)** — các số mean 4 chữ số trong
    `means-262-p1.log` chờ P4 đối chiếu sau (cùng caveat 261 (p)(14)/(15):
    P4 nộp sau không làm chậm P1).

---
Kit/log: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round262-p1/`
(means: `means-262-p1.log`; skip: `skip-262-p1.log`; reseed:
`reseed-scan262.py` + `reseed-scan262.log`; run logs `run-{C-rep3,
E-rep1, E-rep2, B-rep4}.log`; build logs `build262-run*-rep*.log`;
`tests262.log`, `tests262-final.log`, `clicktest-final262-stdout.log`;
waiter: `wait-decode262b.log`, `wait-w1-262.log` — log `wait-decode262.log`
MẤT theo reboot #51, các mốc trong §6). Dữ liệu đối chiếu 261:
`~/workspace/goals/capcut-clone-video-editor/hidden_files/round261-p1/`.
