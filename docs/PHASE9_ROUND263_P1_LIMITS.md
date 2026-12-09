# PHASE9_ROUND263_P1_LIMITS.md — P1-263 (Editing Core — stabilization / MAE)

Đợt 263, luồng P1 (chủ đề chính). Mở đợt 02:35:51Z 09/12/2026 (09:35:51 +07 09/12).
Hạn nộp sớm ~04:35:51Z, hạn cứng 05:35:51Z. Boot lúc mở #234 (btime 1796781794 =
02:03:14Z, boot_id 1590cd9a-6ab3-4870-b090-83fc54fbc5d7 — T01-263 survey 12/12);
reboot #54 trong đợt (xem §6).

Neo parent-262 (§14.2-262 bản parent thật, agg 58.449 B / b89f5c74): H1 VẪN MỞ —
MAE stab10 pooled 261+262: A 20,81 / B 17,41 / C 20,76 / D 20,55 / E 20,26
(không arm nào ≤ 15; B tốt nhất). GIỮ REVERT frame-2 + GIỮ SỬA tracked=1 +
GIỮ SỬA bước lùi −3 (dung sai 4), MODE cuối `frame`. Bundle cuối KHÔNG đổi:
index-kGV2iAMw.js md5 ca7c2bf1 (262).

## §1. Tóm tắt — H1 VẪN MỞ

- **Arm F mới (làm mượt CÓ TÂM tại khung hiển thị): GIẢ THUYẾT BỊ BÁC BỎ.**
  F stab10 pooled **19,0596** (n=6, sd 2,95) TỆ HƠN B (frame-2) 17,4114 đúng
  **+1,65**; stab9v tệ hơn +1,42. F lặp lại khá (2 rep lệch nhau 0,96) nhưng ở
  mức tệ hơn B. F tốt hơn C (−1,70), E (−1,20), A (−1,75) — chỉ thua B.
- **KHÔNG arm nào ≤ 15.** Tốt nhất stab10 = B 17,41; tốt nhất stab9v = B 17,79.
  H1 VẪN MỞ. B vẫn là arm duy nhất < 18.
- **FPS đợt 263: 0/2 run sạch** (off 9,97 / 15,16 paints/s). Gộp 261–263: chỉ
  1 run sạch (261-B rep3, 0,85×) — KHÔNG ĐẠT 1,00×, không kết luận được tỉ lệ FPS.
- **Reboot #54** (~03:53:47Z, #234→#235, #234 sống 6.633 s) giết F rep2 giữa
  phase seek (SIGTERM); main phase rep2 đã xong 17/17, manifest còn nguyên —
  chạy lại chỉ phase seek, exit 0. Không mất dữ liệu đo.
- **Bundle cuối KHÔNG đổi:** index-kGV2iAMw.js, md5 ca7c2bf1 — KHỚP BYTE với
  bundle cuối đợt 260/261/262. Không cần flip dist.
- Kiểm chứng cuối: tsc --noEmit exit 0; tests 245–263 PASS (FAIL=0);
  click-test enhance-preview 8/8 PASS.

## §2. Arm F — giả thuyết, thử nghiệm, bác bỏ

### Giả thuyết
F = `STABILIZE_CENTER_SMOOTHING=true`, giữ nguyên MODE frame, STRIDE 2,
W = smoothing/fps = 1/3 s, giữ nguyên estimator. Trục stride đã cạn
(1/2/3: D 20,55 / B 17,41 / E 20,26 — không đơn điệu); est_err trung bình
chỉ ~0,5–1,0 px ở MỌI arm (262 §3, F rep1/rep2 xem dưới) nên khoảng cách
MAE vs vidstab KHÔNG nằm ở estimator — phải nằm ở cách áp transform.
Khác biệt cấu trúc còn lại đã ghi trong header lib: vidstab làm mượt bằng
trung bình CÓ TÂM 21 frame (smoothing=10, span 0,70 s, tâm đúng khung hiển
thị), preview dùng trung bình NHÂN QUẢ trượt [t−W, t] (tâm ở t−W/2, trễ
~W/2 frame). Nhánh delay-7f (249) chỉ sửa ~2/3 lệch: tâm nhân quả ở
tNow−5f, khung hiển thị ở tNow−7f → smoothed vẫn dẫn khung hiển thị ~2f.
Arm F đổi VỊ TRÍ cửa sổ (không đổi độ rộng): trung bình trên cửa sổ CÓ TÂM
tại khung hiển thị [t_d−W/2, t_d+W/2] — cần mẫu tới t_d+5f; delay 7f cho
mẫu tới t_d+7f → khả thi, dư 2f. Chỉ áp ở nhánh delay của preview.tsx
(nơi có mẫu tương lai); đường khung hiện tại giữ nhân quả. Fix-zoom cũng
đổi sang max |correction có tâm| (observeCorrection).

### Khóa ngữ nghĩa bằng test
`apps/web/src/lib/stabilizePreview263P1.test.ts` (mới, viết lúc gate CLEAR
02:41:50Z — trước S1 02:45:39Z, 14 checks): cờ mặc định false; có tâm tại
frame 20 = 20,0 (đúng giá trị tại tâm, không trễ) vs nhân quả tại tNow=30
= 25,0 (trễ 5f) — khóa đúng điểm khác biệt; có tâm tại frame 15 = 15,0;
mẫu thưa + nội suy = 10,0; cận đầu 2,45 / cận cuối 28,75 (kẹp mẫu biên);
W 0/âm/NaN → 0; lịch sử rỗng → 0; observeCorrection đơn điệu tăng + reset
về 0; hồi quy smoothedTime = 25,0 (refactor tích phân chung không đổi
toán học); hồi quy stride-2/stride-3; dung sai bước lùi 4; trạng thái cuối
(MODE frame, STRIDE 2, MIN_INTERVAL_MS 33, BLUR_HALF_RES true, CENTER
false). 14/14 PASS lúc viết (02:43:06Z); suite đầy đủ 245–263 PASS lúc
chốt (xem §8). Lưu ý: đếm `frames` ở biên cửa sổ lệch 1 ulp float
(25/30 = 0,8333333333333334 > t1 = 0,8333333333333333) nên kỳ vọng là 10
thay vì 11 — giá trị x không ảnh hưởng (điểm biên có độ đo 0).

### Thay đổi code (mặc định TẮT = hành vi B)
- `stabilizePreview.ts`: const mới `STABILIZE_CENTER_SMOOTHING = false`;
  `StabilizeTrajectory.smoothedCenteredAtTime(tCenter, W, fps)` (trung bình
  hình thang trên [t_c−W/2, t_c+W/2], kẹp mẫu biên ngoài lịch sử);
  `observeCorrection(x, y)` (cập nhật maxCorr đơn điệu tăng, bỏ NaN);
  `smoothedTime` refactor qua helper riêng `averageRawOver(t0, t1, f)` —
  cùng toán học, test 247/248/249/254 khóa lại (hồi quy PASS).
- `preview.tsx` (nhánh delay): khi cờ BẬT, `sm = smoothedCenteredAtTime(
  delayed.frameIdx/fps, winSec, fps)`, `observeCorrection(sm − rawD)`,
  zoom dùng maxCorr có tâm; cờ TẮT = code cũ byte-logic (đường cũ không đổi).

### Kết quả đo thật (2 rep, exit 0, 23/23 snapshot valid mỗi run)
| Run | Thời gian (Z) | Bundle (md5) | stab10 | stab9v | bal |
|---|---|---|---|---|---|
| F rep1 | 03:45:11–03:50:08 | index-Cyn6DthF.js (90bde3a1) | 19,54 | 18,55 | 16,58 |
| F rep2 | main 03:50:33–03:54:07; seek retry 03:55:20–03:58:13 | index-Cyn6DthF.js (90bde3a1, build xác định, khớp rep1) | 18,58 | 19,88 | 15,47 |

Pooled F (n=6): **stab10 19,0596 (sd 2,95; khoảng 14,87–23,96), stab9v 19,21,
bal 16,03**. Lệch giữa 2 rep 0,96.
Cơ chế đã xác nhận hoạt động đúng thiết kế: delayMs các snapshot 233–733 ms
(khung trễ thật sự có mẫu tương lai); manifest main+seek đều ghi
center=true, mode=frame, stride=2; bundle thử nghiệm md5 khớp 2 rep.
Cửa sổ có tâm được áp đúng như thiết kế — giả thuyết sai ở kết quả, không
phải ở cơ chế.
### Bác bỏ
F−B = **+1,65** stab10 / **+1,42** stab9v; F−C = −1,70; F−E = −1,20; F−A =
−1,75. Làm mượt có tâm KHÔNG cải thiện MAE — ngược lại, tệ hơn B dù là
bản sao gần vidstab hơn về mặt cấu trúc. Cả 2 rep F đều tệ hơn cả 2 rep B
(B rep3 18,05 / rep4 16,77) nên kết luận đứng dù không chạy thêm rep B
cùng đợt. Cơ chế có thể: (i) lệch 2f còn lại quá nhỏ so với các nguồn lỗi
khác (zoom, estimator translation-only, nhiễu tải) nên sửa nó không đo
được; (ii) cửa sổ có tâm dùng mẫu tương lai đã bị làm mượt NHÂN QUẢ ở
khâu khác (trajectory push theo frame đã vẽ thưa) — xem §9. Arm F KHÔNG
được đề xuất làm mặc định. **Caveat nhiễu tải:** cả 2 rep F đều chạy lúc
FPS sập (xem §4); nhưng F rep2 (off 15,16 — yên nhất kể từ 261) vẫn 18,58,
và F ổn định qua 2 rep — kết luận "F không tốt hơn B" đứng, dù chênh lệch
tuyệt đối có thể bị tải làm phóng đại.

## §3. MAE — bảng pooled 261+262+263 (B/C/D/E từ 261+262; F mới 263; CÙNG blur-half, CÙNG code sửa tracked=1 + RESEED=4 + raw-wait settle; KHÔNG pooled gộp arm)

Means: `means-263-p1.py` (đọc round261-p1 + round262-p1 + round263-p1; P4-263
CHƯA NỘP lúc P1 chốt 04:01Z — đối chiếu 4 chữ số sau, xem §9(e)). RUNS:
261-A3, 261-B3, 262-B4, 261-C2, 262-C3, 261-D1/D2, 262-E1/E2, 263-F1/F2.
Seek-compare byte-identical cả 2 run F: 5,7087 / 5,9985 / 6,2161 (như
259/260/261/262). est_err mean stab10 (px): F rep1 0,593/0,489/0,430; F rep2
0,846/1,079/0,563; stab21 rep1 0,56/0,784/0,853, rep2 1,132/0,654/0,596 —
sai số ước lượng nhỏ (~0,4–1,1 px) ở mọi arm, nên khoảng cách MAE vs
vidstab KHÔNG nằm ở estimator (khẳng định lại 262 §3).

| Arm | n | stab10 (mean / sd / khoảng) | stab9v | bal | Từng rep stab10 | Lệch max giữa rep |
|---|---|---|---|---|---|---|
| A time-33 | 3 | **20,8142** / 1,18 / 19,56–21,90 | 18,14 | 16,10 | **20,81** (chỉ rep3 trong pool) | 0,00 |
| B frame-2 | 6 | **17,4114** / 2,11 / 14,95–19,99 | **17,79** | 20,75 | 18,05 / **16,77** | 1,29 |
| C off | 6 | **20,7572** / 1,41 / 18,67–23,01 | 20,16 | 18,72 | 21,69 / **19,82** | 1,87 |
| D frame-1 | 6 | **20,5541** / 3,66 / 15,99–24,97 | 20,72 | 19,02 | 20,92 / 20,19 | 0,72 |
| E frame-3 | 6 | **20,2561** / 1,43 / 17,87–21,61 | 19,45 | 19,28 | 19,52 / **20,99** | 1,47 |
| F frame-2-center | 6 | **19,0596** / 2,95 / 14,87–23,96 | 19,21 | 16,03 | 19,54 / **18,58** | 0,96 |

Chênh lệch stab10: B−A −3,40; C−B +3,35; D−B +3,14; E−B +2,84; **F−B +1,65**;
F−C −1,70; F−E −1,20; F−A −1,75. stab9v: F−B +1,42.

### Từng slot stab10 đợt 263
| Run | t1 | t2 | t3 | Mean rep |
|---|---|---|---|---|
| F rep1 | 23,9587 | 14,8675 | 19,7989 | 19,54 |
| F rep2 | 18,3453 | 19,1860 | 18,2013 | 18,58 |

- **F rep1 t1 = 23,96** là một trong các slot stab10 tệ nhất pool 261–263
  (D có slot tới 24,97) — centering tệ nhất ở đầu clip; rep2 không lặp lại
  (18,35). Nhiễu tải / frame đầu là ứng viên, không kết luận riêng.
- **B rep4 (16,77) vẫn là rep tốt nhất pool 261–263**; F rep2 18,58 là rep
  tốt nhất của F nhưng vẫn tệ hơn cả 2 rep B.
- **Noise-control:** các slot xác định spread **0,00 ở mọi nhóm**
  (static720/stab10 = 2,29; noisy720/d05 = 5,25; noisy1080/d05 = 4,81;
  interlaced720/deint0 = 2,40; comb720/deint-d05 = 6,00) — pipeline đo ổn
  định; chênh lệch arm là thật. Slot `none` vẫn BÁC BỎ làm noise-control
  (F rep2 none = 22,46 dị thường — cùng mẫu D-261 rep2 12,43; rep1 F = 2,70).

## §4. FPS — đo lại khi máy yên: máy KHÔNG yên, 0/2 run sạch

Cùng 2 run F (off ≥ 18 paints/s mới tính là sạch). Loadavg
(mở đầu / trước FPS):

| Run | Thời gian (Z) | load1 mở đầu / trước FPS | off | stab10 | bal | stab/off | Kết luận |
|---|---|---|---|---|---|---|---|
| F rep1 | 03:45:11–03:50:08 | 1,60 / 1,03 | 9,97 | 6,41 | 2,23 | 0,64 | SẬP |
| F rep2 | main 03:50:33–03:54:07 | 2,99 / 1,27 | 15,16 | 12,42 | 1,70 | 0,82 | SẬP |

- **FPS sạch đợt 263: 0/2 run — không kết luận được tỉ lệ FPS.**
  Gộp 261–263: 1 run sạch duy nhất (261-B rep3, 0,85×), mean **0,85×**.
  Rep2 (off 15,16) là run gần sạch nhất kể từ 261 — vẫn dưới ngưỡng 18.
- Máy KHÔNG thật sự yên trong đợt 263: ngay cả rep2 với load1 1,27
  trước FPS cũng chỉ đạt off 15,16 paints/s — nút thắt không chỉ là
  loadavg (headed Chrome + các luồng 263 khác chạy song song). Cần đo lại
  khi máy thật sự nhàn (các luồng khác xong), hoặc xem lại phương pháp
  đo FPS (ngưỡng off 18 paints/s trên VM headed có thể quá cao).
- Cửa sổ FPS: F rep1 stab skippedDelta=0 trackCalls=27 rfN=29; F rep2
  stab skippedDelta=14 trackCalls=40 rfN=55 (paints dày hơn → stride-2
  đủ điều kiện bỏ nhiều hơn — cùng caveat 254/255, đảo ngược so với rep1).
  Bal: rep1 skippedDelta=0 trackCalls=9; rep2 skippedDelta=1 trackCalls=6.

## §5. Validity / settle / reseed — sạch

- **Validity: 23/23 valid mọi run** (attemptsHistogram: F rep1 23×1;
  F rep2 23×1). Merge partial=false, cases 26/26 mọi run.
- **Settle/overshoot** (attempt được chọn, 16 snapshot played/run; budget=0,
  unknown=0 mọi run): F rep1 exact=6/stable=10, overshoot mean 0,142;
  F rep2 exact=0/stable=16, overshoot mean 0,177. Rep2 không có snapshot
  nào exact (0/16 — tệ nhất kể từ khi đo settle) nhưng MAE rep2 (18,58)
  lại TỐT HƠN rep1 (19,54) — settle exact KHÔNG dự báo MAE rep (trái với
  kỳ vọng 262 §5; xem §9(3)).
- **Reseed** (`reseed-scan263.py` — đọc trực tiếp probe JSON, attempt được
  chọn): **trajReseeds n=0 ở mọi snapshot played (16/run × 2 run)** — chỉ
  shaky720/none là null (không có quỹ đạo). **0 drop GIỮA lượt phát** (cùng
  playId) ở mọi run; **0 bước lùi cùng playId trong tailFull** (không có
  df < 0 nào). Mọi drop đều là restart ở BIÊN playId theo thiết kế
  (F rep1: 26; F rep2: 22 — đổi clip / play mới / seek về frame 0).
- Các ca biên đáng ghi: F rep1 static gap **−5** (frame 83←88, playId
  18→17, đổi nhãn rvfc→ct-fresh — cùng mẫu C rep3/E rep2 ở 262); F rep2
  static gap **−1** (frame 79←80, playId 16→15, rvfc→ct-fresh — trong dung
  sai, không reseed, đúng thiết kế); F rep1 shaky1080 gap **+108** (frame
  108←0, playId 2→1 — nhảy tới sau restart, không phải bước lùi).
  **Không có bước lùi nào ≤ 4 GIỮA lượt phát bị reseed sai** — sửa −3 +
  tracked=1 giữ nguyên hiệu lực.

## §6. DECODE-263 + reboot #54 + W1

- **DECODE-263 (quan sát của waiter P1 — cửa thật theo P3-263 §13):**
  marker HIEN 02:45:39Z (`hidden_files/DECODE-MEASURING`), GO 03:26:02Z
  (marker vắng 60 s liên tục, debounce). S1/D1a/D1b/G1 chi tiết theo
  P3-263 — P1 không tự phán cửa (chưa đọc LIMITS P3 lúc chốt).
- **Ghi waiter của P1 (log ra /tmp, không ghi kit/repo trong cửa):**
  waiter DECODE debounce thấy marker HIEN 02:45:39Z; GO THẬT 03:26:02Z.
  Waiter W1: HIEN 03:41:05Z (`round263-t4/W1-ACTIVE`), GO 03:45:05Z
  (debounce 60 s). Gate CLEAR 03:45:08Z; run đầu (F rep1) bắt đầu
  03:45:11Z.
- **REBOOT #54** (#234→#235, ~03:53:47Z, btime #235 = 1796788427 theo
  `uptime -s` (kiểm: `date -d @1796788427` = 03:53:47Z), boot_id
  a7258278-1fa8-4bb8-a2e3-01990d43d69f; #234 sống 6.633 s): xảy ra GIỮA phase seek của F rep2. Giết exec run263.sh
  (SIGTERM — run bị kill, không exit code; /tmp wipe). Main phase rep2
  đã xong 17/17 (manifest 15/15 played, center=true) nên chỉ chạy lại
  phase seek (03:55:20–03:58:13Z, exit 0). **P1 KHÔNG phán #54 / (m)
  #234** — thuộc T2-263 (parent đã phán (m) #232/#233 ở (d)-262; T2-263
  phán (m) #234 FINAL khi #234 chết).
- **Gate CLEAR** (ghi vào LIMITS theo luật): 02:40:51Z (kiểm đầu),
  02:41:50Z (viết test), 02:42:14Z (const lib), 02:42:34Z (import
  preview.tsx), 02:42:59Z (sửa test), 02:44:38Z (sửa script kit),
  03:45:08Z (trước F rep1), 3 lần/run × 3 lần chạy run263.sh (F rep1,
  F rep2 attempt 1, F rep2 seek retry — trước run / sau verify / sau
  build), 03:50:25Z (khôi phục tmp-data), 03:58:30Z (khôi phục dòng FPS
  rep2), 03:59:18Z (khôi phục CENTER=false), 04:00:56Z (kiểm dist),
  04:01:54Z (trước LIMITS này). Tổng **20 lần CLEAR, 0 lần BLOCKED**.
  Waiter DECODE/W1 quan sát marker nhưng không ghi gì trong cửa.
- **P1 có 0 file trong S1/D1/W1** (test + code + kit viết xong trước
  02:45:39Z; trong cửa chỉ waiter log ra /tmp) — chờ P3-263 xác minh độc
  lập như 262 §6.
- **MEMORY.md BỊ SỬA NGOÀI trong lúc chờ** (quan sát, không phải của P1):
  mục đợt 243 bị xóa khỏi MEMORY.md trong khoảng 03:26–03:45Z (lúc waiter
  W1 chạy) — cùng mẫu các lần xóa ngoài trước đây (xem AGENTS.md). P1
  KHÔNG sửa MEMORY.md, không khôi phục (thuộc parent).

## §7. Trạng thái cuối — source + dist

- Source cuối: `STABILIZE_ESTIMATE_MODE="frame"`, `STABILIZE_ESTIMATE_STRIDE=2`,
  `STABILIZE_CENTER_SMOOTHING=false`, `STABILIZE_ESTIMATE_MIN_INTERVAL_MS=33`,
  `STABILIZE_BLUR_HALF_RES=true`, `STABILIZE_LABEL_FORCE=null`,
  `STABILIZE_RESEED_MAX_BACKSTEP_FRAMES=4` — đúng trạng thái cuối đợt 262
  (chỉ thêm const CENTER=false mặc định + 2 method mới không dùng khi TẮT).
  `stabilizePreview.ts` đổi vĩnh viễn đợt này (CENTER + centered + observe +
  refactor averageRawOver); `preview.tsx` đổi vĩnh viễn (nhánh delay có tâm
  khi cờ BẬT). Khi cờ TẮT, hành vi = B (test 263 khóa).
- dist hiện tại `apps/web/dist/`: bundle `index-kGV2iAMw.js` (1.812.403 B,
  md5 ca7c2bf17554fec6459c0e052eff88ab) + css — bundle KHỚP BYTE với cuối
  đợt 260/261/262, `index.html` trỏ đúng. **dist/ KHÔNG đưa vào batch đợt này**
  (bundle không đổi). P1 KHÔNG copy dist trong đợt này (COPY_DIST=0 ở cả 3
  lần chạy run263.sh; build --outDir staging /tmp; probe dùng vite dev).
  Ghi nhận: dist mtime 02:42Z (cùng mẫu 261/262: toàn cây dist có mtime
  trước S1 — chưa xác định luồng nào chạm; nội dung byte-identical, không
  ảnh hưởng DECODE).
- File đổi/thêm trong batch: `apps/web/src/lib/stabilizePreview263P1.test.ts`
  (mới), `apps/web/src/lib/stabilizePreview.ts` (sửa), `apps/web/src/preview.tsx`
  (sửa), `docs/PHASE9_ROUND263_P1_LIMITS.md` (mới). Không binary.

## §8. Kiểm chứng cuối (trên source cuối, boot #235)

- `npx tsc --noEmit` (từ `apps/web`) **exit 0** (03:59:58Z).
- `run-tests263.sh`: tests **245–263 PASS; FAIL=0**, 187 dòng ok (log
  `tests263.log`, tóm tắt `tests263-final.log`). Test 263 14/14 PASS.
- Click-test enhance-preview cuối (`clicktest-enhance-preview263-pipe.mjs`,
  P1_REPO=/home/hatch/workspace/repo-1): **8/8 PASS** (B0–B6 + H9 0 lỗi trang),
  04:00:51Z.

## §9. Quyết chờ parent

(a) **H1 VẪN MỞ** — không arm nào ≤ 15 (tốt nhất B 17,41 pooled; F mới bị
    bác bỏ: F 19,06 tệ hơn B đúng +1,65). Vị trí cửa sổ (nhân quả → có tâm)
    không phải gốc — trục này đóng lại cùng stride.
(b) **GIỮ REVERT frame-2 + tracked=1 + −3 (dung sai 4), MODE cuối `frame`,
    CENTER=false?** Đề xuất GIỮ — B vẫn tốt nhất; F không thay thế B; code F
    giữ lại (cờ TẮT) để 264 đối chiếu, không xóa.
(c) **FPS:** 0/2 run sạch đợt này (gộp 261–263: 1 run sạch, 0,85×). Đề xuất
    đo lại chỉ khi máy thật sự nhàn (các luồng khác xong), hoặc xem lại
    phương pháp (ngưỡng off 18 paints/s trên VM headed có thể quá cao).
(d) Ghi nhận **reboot #54** + /tmp wipe (exec F rep2 chết SIGTERM giữa
    phase seek; main phase còn nguyên, chạy lại seek exit 0 — không mất
    dữ liệu đo).
(e) **P4-263 CHƯA NỘP lúc P1 chốt (04:01Z)** — các số mean 4 chữ số trong
    `means-263-p1.log` chờ P4 đối chiếu sau (cùng caveat 261/262:
    P4 nộp sau không làm chậm P1).
(f) **Kit — 3 khiếm khuyết P1 tự ghi (không giấu):** (1) `merge-263-p1.mjs`
    không copy trường `center` vào JSON gộp (dòng allowlist) nên means in
    "center manifest=?" — bằng chứng center=true nằm ở manifest từng phase
    (`headed-parity-main/` + `headed-parity-seek/` đều center=true) + log
    header probe + bundle md5; sửa merge ở 264. (2) Lúc copy kit 262→263,
    P1 xóa nhầm `tmp-data/` (chứa gt-offsets) nên exp-traj rep1 lỗi lần
    đầu — đã khôi phục từ 262 (byte-identical) rồi chạy lại exit 0.
    (3) `run-F-rep2.log` bị seek-retry ghi đè (tee) nên mất log attempt 1
    — dòng FPS attempt 1 đã khôi phục NGUYÊN VĂN từ stdout handoff, ghi rõ
    trong log; các số FPS rep2 lấy từ đó.

## §10. Hướng cho 264 (đề xuất của P1 — parent quyết)

(1) **Kernel làm mượt Gaussian (optalgo=gauss):** vidstabtransform mặc định
    làm mượt Gaussian, preview dùng trung bình hộp (trapezoid đều). F chứng
    minh vị trí cửa sổ không phải gốc; trọng số kernel còn chưa thử — arm G:
    centered + Gaussian (σ ≈ W/4) trên cùng W=1/3 s, cùng estimator/stride.
(2) **Zoom tĩnh theo clip:** vidstab optzoom=1 tính 1 zoom tĩnh cho TOÀN
    CLIP theo max |transform|; preview dùng max TỚI NAY (thiếu đầu clip).
    Arm H: đo max|corr| bằng 1 pass warmup rồi áp zoom tĩnh đó (hoặc dùng
    trajectory pass trước của cùng fixture trong probe).
(3) **Tách nhiễu tải khỏi lỗi transform:** F rep2 exact=0/16 nhưng MAE
    lại tốt hơn rep1 (6/16) — settle exact không dự báo MAE. Đo MAE theo
    nhóm delayMs / paints-per-sec, hoặc 1 rep B trên máy thật sự nhàn, để
    tách hiệu ứng arm khỏi nhiễu tải trước khi thử arm mới.
(4) **Estimator translation-only:** vidstab ước lượng cả xoay/zoom trên
    full-res; preview chỉ dịch chuyển trên 128×72. Nếu (1)–(3) đều bác bỏ,
    gốc có thể nằm ở mô hình chuyển động — đắt, để cuối cùng.

---
Kit/log: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round263-p1/`
(means: `means-263-p1.log`; skip: `skip-263-p1.log`; reseed:
`reseed-scan263.py` + `reseed-scan263.log`; run logs `run-F-rep1.log`,
`run-F-rep2.log` (seek retry + dòng FPS attempt 1 khôi phục); build logs
`build263-runF-rep1.log`, `build263-runF-rep2.log`;
`tests263.log`, `tests263-final.log`, `clicktest-final263-stdout.log`;
waiter: `/tmp/round263-p1/wait-decode263b.log`, `/tmp/round263-p1/wait-w1-263.log`;
exp-traj: `exptraj-runF-rep1-stdout.log`, `exptraj-runF-rep2-stdout.log`).
Dữ liệu đối chiếu 261/262:
`~/workspace/goals/capcut-clone-video-editor/hidden_files/round261-p1/`,
`~/workspace/goals/capcut-clone-video-editor/hidden_files/round262-p1/`.
