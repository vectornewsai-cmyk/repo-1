# PHASE9_ROUND261_P1_LIMITS.md — P1-261 (Editing Core — stabilization / MAE)

Đợt 261, luồng P1 (chủ đề chính). Mở đợt 20:35:51Z 08/12/2026 (03:35:51 +07 09/12).
Hạn nộp sớm ~22:35:51Z, hạn cứng 23:35:51Z. Boot lúc mở #229 (btime 1796762024 =
20:33:44Z, boot_id 4ec0d965-0f3a-4310-a08e-741e07b49a77); reboot #48 trước khi mở
2m07s. Boot hiện tại #230 (sau reboot #49, xem §6).

Neo parent-260 (§14.2-260 bản parent thật, agg 73.876 B / f824f6d9): H1 VẪN MỞ —
MAE stab10 A 18,31 / B 20,25 / C 16,00 (n=3, C gần nhất). GIỮ REVERT frame-2 +
GIỮ SỬA tracked=1 + GIỮ SỬA bước lùi −3 (dung sai 4), MODE cuối `frame`.
FPS sạch 1,00× trên 2/5 run — chưa chắc chắn. r260 = 14/32/32/29;
204–260 = 720/3.107/2.916/2.872.

## §1. Tóm tắt — H1 VẪN MỞ

- **Arm D mới (frame / stride=1): GIẢ THUYẾT BỊ BÁC BỎ.** D stab10 pooled 20,55
  (n=6) TỆ HƠN B (frame-2) 19,52 đúng +1,04; stab9v tệ hơn +3,69. D lặp lại tốt
  nhất (2 rep lệch nhau chỉ 0,72) nhưng ở mức tệ ổn định.
- **Rep C thứ 2 KHÔNG khẳng định C 16,00:** C rep2 = 21,69 (vs rep1 16,00, lệch
  5,69). C pooled (n=6) = 18,84 — vẫn là arm tốt nhất theo stab10 nhưng với
  phương sai lớn (sd 3,72).
- **KHÔNG arm nào ≤ 15.** Tốt nhất stab10 = C 18,84; tốt nhất stab9v = B 17,03.
  H1 VẪN MỞ.
- **FPS đợt 261: chỉ 1/5 run sạch** (B rep3, stab/off 0,85×). 4/5 run sập dù
  loadavg thấp — máy KHÔNG thật sự yên (các luồng 261 khác chạy song song).
  Gộp 260+261: 3 run sạch, mean 0,95× — KHÔNG ĐẠT 1,00×, chưa kết luận chắc chắn.
- **Reboot #49** (~21:47:43Z) giết A rep3 attempt 1 giữa probe MAIN; chạy lại
  từ đầu, xong exit 0. /tmp wipe lần 3 trong đợt.
- **Bundle cuối KHÔNG đổi:** index-kGV2iAMw.js, md5 ca7c2bf1 — KHỚP BYTE với
  bundle cuối đợt 260. Không cần flip dist.
- Kiểm chứng cuối: tsc --noEmit exit 0; tests 245–256, 259, 260, 261 PASS
  (test 246 flaky 1,99× < 2× ở lần chạy đầu, retry 10/10 PASS — xem §8);
  click-test enhance-preview 8/8 PASS.

## §2. Arm D — giả thuyết, thử nghiệm, bác bỏ

### Giả thuyết
D = `STABILIZE_ESTIMATE_MODE="frame"`, `STABILIZE_ESTIMATE_STRIDE=1` (ước lượng
thật MỌI frame). Stride-2 bỏ qua ước lượng ở frame lẻ; quỹ đạo giữa 2 mẫu bị
nội suy/giữ → khung hiển thị lệch so với transform per-frame của vidstab
(render tham chiếu smoothing=10). Stride-1 bám sát hơn → MAE stab10 có thể
< 15. Cơ sở code: `stabilizeShouldSkipEstimate(stride<=1)` luôn trả false.
Cái giá: số lần ước lượng ~gấp đôi (trackCalls tăng).

### Khóa ngữ nghĩa bằng test
`apps/web/src/lib/stabilizePreview261P1.test.ts` (mới, viết lúc gate CLEAR
20:43:48Z, 11 checks): stride-1 gap 1/2/5 đều KHÔNG bỏ qua; ByMode frame
stride=1 không bỏ; stride=2 chỉ bỏ gap 1; fail-safe stride 0/NaN/âm; hồi quy
RESEED=4. tsc --noEmit exit 0; run-tests261.sh FAIL=0 lúc viết (245–256, 259,
260, 261 PASS, 161 dòng ok).

### Kết quả đo thật (2 rep, exit 0, 23/23 snapshot valid mỗi run)
| Run | Thời gian (Z) | Bundle (md5) | stab10 | stab9v | bal |
|---|---|---|---|---|---|
| D rep1 | 21:31:47–21:39:54 | index-C_QmHAlL.js (7f34997c) | 20,92 | — | — |
| D rep2 | 21:40:01–21:46:07 | index-C_QmHAlL.js (7f34997c, build xác định, khớp rep1) | 20,19 | — | — |

Pooled D (n=6): **stab10 20,5541 (sd 3,66; khoảng 15,99–24,97), stab9v 20,72,
bal 19,02**. Lệch giữa 2 rep chỉ 0,72 — arm lặp lại tốt nhất đợt này.
Cơ chế đã xác nhận hoạt động đúng thiết kế: skippedDelta=0 ở cửa sổ FPS cả
2 rep (stride-1 không bao giờ bỏ qua), trackCalls ≈ paints (rep1: 9/9,
rep2: 24/24).
### Bác bỏ
D−B = **+1,04** stab10 / **+3,69** stab9v; D−C = +1,71; D−A = +1,41. Thêm
ước lượng mọi frame KHÔNG cải thiện MAE — ngược lại, làm tệ hơn. Cơ chế có
thể: mỗi ước lượng block-match đều có nhiễu; stride-2 bỏ qua một nửa ước
lượng = làm mượt ngầm quỹ đạo, còn stride-1 đưa toàn bộ nhiễu vào quỹ đạo.
**Caveat nhiễu tải:** cả 2 rep D đều chạy lúc máy nặng (FPS sập, xem §4;
D rep1 overshoot mean 0,352 — tệ nhất đợt). Nhưng D rep2 (overshoot 0,140,
tương đương B rep2 ở 260 là 0,127 → MAE 21,66) vẫn 20,19, và D là arm ổn
định nhất — kết luận "D không tốt hơn B" đứng, dù chênh lệch tuyệt đối có
thể bị tải làm phóng đại. Arm D KHÔNG được đề xuất làm mặc định.

## §3. MAE — bảng pooled 260+261 (cùng blur-half, cùng code sửa tracked=1 + RESEED=4 + raw-wait settle; KHÔNG pooled gộp arm)

Means: `means-261-p1.py` (đọc cả round260-p1 + round261-p1; đối chiếu P4-261
tới 4 chữ số). RUNS: 260-A1/A2, 261-A3, 260-B1/B2, 261-B3, 260-C1, 261-C2,
261-D1/D2. Seek-compare byte-identical cả 5 run: 5,7087 / 5,9985 / 6,2161
(như 259/260). est_err mean stab21 (px): D rep1 1,31/1,407; D rep2 0,992/0,448;
B rep3 0,565/0,607; A rep3 0,689/0,595 — sai số ước lượng nhỏ (~0,5–1,4 px)
ở mọi arm, nên khoảng cách MAE vs vidstab KHÔNG nằm ở estimator.

| Arm | n | stab10 (mean / sd / khoảng) | stab9v | bal | Từng rep stab10 | Lệch max giữa rep |
|---|---|---|---|---|---|---|
| A time-33 | 9 | **19,1451** / 2,05 / 15,48–21,90 | 18,08 | 17,65 | 17,65 / 18,97 / **20,81** | 3,17 |
| B frame-2 | 9 | **19,5178** / 3,73 / 15,06–27,83 | **17,03** | 18,90 | 18,84 / 21,66 / **18,05** | 3,60 |
| C off | 6 | **18,8431** / 3,72 / 12,60–23,01 | 17,73 | 16,63 | 16,00 / **21,69** | **5,69** |
| D frame-1 | 6 | **20,5541** / 3,66 / 15,99–24,97 | 20,72 | 19,02 | 20,92 / 20,19 | **0,72** |

Chênh lệch stab10: D−B +1,04; D−C +1,71; D−A +1,41; C−B −0,67; B−A +0,37.
stab9v: D−B +3,69.

### Từng rep đợt 261 (bundle + thời gian)
| Run | Thời gian (Z) | MODE/stride | Bundle (md5) | stab10 rep |
|---|---|---|---|---|
| C rep2 | 21:23:24–21:31:34 | off / 2 | index-BYjFjH5-.js, 1.812.223 B, fa98e9ba | 21,69 |
| D rep1 | 21:31:47–21:39:54 | frame / 1 | index-C_QmHAlL.js, 1.812.403 B, 7f34997c | 20,92 |
| D rep2 | 21:40:01–21:46:07 | frame / 1 | index-C_QmHAlL.js, 1.812.403 B, 7f34997c | 20,19 |
| A rep3 | 21:48:58–21:54:16 (chạy lại sau reboot #49) | time / 2 | index-9ZfEFF1h.js, 1.812.676 B, 8e6b37d0 | 20,81 |
| B rep3 | 21:54:24–21:59:00 | frame / 2 | index-kGV2iAMw.js, 1.812.403 B, ca7c2bf1 | 18,05 |

- **C rep2 (21,69) vs rep1 (16,00):** giá trị 16,00 ở 260 có thể là rep may
  mắn. C pooled 18,84 vẫn tốt nhất nhưng phương sai lớn nhất — KHÔNG đủ tin
  để đóng H1 trên arm C.
- **Noise-control:** các slot xác định spread **0,00 ở mọi nhóm** (static720/
  stab10 = 2,29; noisy720/d05 = 5,25; noisy1080/d05 = 4,81; interlaced720/
  deint0 = 2,40; comb720/deint-d05 = 6,00) — pipeline đo ổn định; chênh lệch
  arm là thật. Slot `none` vẫn BÁC BỎ làm noise-control (hàm bậc thang của
  khung lấy mẫu; spread tới 15,89 ở 260 rep2).

## §4. FPS — đo lại khi máy yên: máy KHÔNG yên, 1/5 run sạch

Cùng 5 run như 260 (off ≥ 18 paints/s mới tính là sạch). Loadavg
(mở đầu / trước FPS):

| Run | Thời gian (Z) | load1 mở đầu / trước FPS | off | stab10 | bal | stab/off | Kết luận |
|---|---|---|---|---|---|---|---|
| C rep2 | 21:23:24–21:31:34 | 1,46 / 1,13 | 4,98 | 4,73 | 1,13 | — | SẬP |
| D rep1 | 21:31:47–21:39:54 | 3,32 / 1,47 | 3,66 | 2,12 | 0,90 | — | SẬP |
| D rep2 | 21:40:01–21:46:07 | 3,15 / 1,86 | 8,27 | 5,70 | 4,89 | — | SẬP |
| A rep3 | 21:48:58–21:54:16 | 4,47 / 2,59 | 6,64 | 2,80 | 4,29 | — | SẬP |
| B rep3 | 21:54:24–21:59:00 | 7,23 / 3,02 | 26,70 | 22,77 | 13,79 | **0,85×** | **SẠCH** |

- **FPS sạch đợt 261: 1/5 run, mean 0,85× — KHÔNG ĐẠT < 1,00×.**
  Gộp 260+261: 3 run sạch (260: B rep1 0,92×, C rep1 1,08×), mean **0,95×**.
- 4/5 run sập dù loadavg thấp (1,13–3,02 trước FPS) — máy KHÔNG thật sự yên
  (các luồng 261 khác chạy song song); chỉ run cuối (B rep3) hồi phục khi các
  luồng khác xong. Không kết luận chắc chắn về tỉ lệ FPS; cần đo lại khi máy
  thật sự yên.
- Cửa sổ FPS: D rep1 stab skippedDelta=0 trackCalls=9 rfN=10; D rep2
  skippedDelta=0 trackCalls=24 rfN=25; B rep3 stab skippedDelta=41
  trackCalls=64 rfN=108 (stride-2 bỏ qua đúng thiết kế).

## §5. Validity / settle / reseed — sạch

- **Validity: 23/23 valid mọi run** (attemptsHistogram: C rep2 23×1; D rep1
  21×1 + 2×2; D rep2 22×1 + 1×2; A rep3 22×1 + 1×2; B rep3 23×1).
  Merge partial=false, cases 26/26 mọi run.
- **Settle/overshoot** (attempt được chọn, 16 snapshot played/run; budget=0,
  unknown=0 mọi run): C rep2 exact=1/stable=15, overshoot mean 0,206;
  D rep1 exact=2/stable=14, overshoot **0,352 (tệ nhất; rawCt tới 3,967 vs
  target 3,0)**; D rep2 exact=4/stable=12, 0,140; A rep3 exact=3/stable=13,
  0,169; B rep3 exact=5/stable=11, **0,094**. Run chậm → overshoot lớn →
  MAE cao hơn (nhiễu tải, xem §2 caveat).
- **Reseed:** trajReseeds=0 ở mọi attempt được chọn, cả 5 run. Quét toàn bộ
  log: chỉ 1 gap −3 — B rep3 slot static, playId 15→16 = **đổi clip
  shaky→static ở biên** (seed do đổi clip, như ca B rep1 ở 260), KHÔNG phải
  reseed giữa lượt phát. Không có gap −4 nào. Sửa −3 + tracked=1 giữ nguyên
  hiệu lực.

## §6. DECODE-261 + reboot #49

- **DECODE-261:** marker lên 20:45:29Z. Lần chạy C rep2 đầu tiên bị gate chặn
  đúng lúc 20:46:58Z (không ghi gì). Waiter `wait-decode261b.sh`: D1 HIEN
  20:47:12Z → **GO 21:23:15Z** (marker vắng 60 s liên tục). Gate CLEAR
  21:23:20Z; lúc đó KHÔNG có W1-ACTIVE nào. Mọi lần ghi repo-1 sau đó đều
  gate-check lại trước khi ghi.
- **REBOOT #49** (~21:47:43Z, btime 1796766463, boot_id
  6dba31e3-624d-478e-8c12-77e5b6860814; #229→#230; #229 sống 4.439 s): giết
  run **A rep3 attempt 1** giữa probe MAIN (log dừng 21:48:17Z ở snapshot
  stab15-t3; không còn process vite/chrome/probe). /tmp wipe lại (mất staging
  `/tmp/dist261-*` + `/tmp/round261-p1` — đã `mkdir -p` lại trước khi chạy
  test cuối). Các run đã xong còn nguyên (đã kiểm: `headed-parity-runC`,
  `headed-parity-runD`, `headed-parity-runD-retry1` mỗi cái 4 json + 23 rgb,
  compare JSON đọc được). MODE lúc reboot là `time` (đã flip cho A rep3).
  A rep3 chạy lại từ đầu 21:48:58Z, xong 21:54:16Z, exit 0.
- **Gate CLEAR** (ghi vào LIMITS theo luật): 20:43:48Z (viết test), 21:23:24Z,
  21:31:47Z, 21:40:01Z, 21:48:58Z, 21:54:24Z (trước mỗi run), 21:48:48Z (sau
  reboot), 22:01:11Z (trước tsc/tests cuối), 22:03:29Z (trước khi ghi LIMITS
  này). Tổng 10 lần CLEAR, 0 lần bị chặn sau lần 20:46:58Z.

## §7. Trạng thái cuối — source + dist

- Source cuối: `STABILIZE_ESTIMATE_MODE="frame"`, `STABILIZE_ESTIMATE_STRIDE=2`,
  `STABILIZE_RESEED_MAX_BACKSTEP_FRAMES=4` — đúng trạng thái cuối đợt 260.
  `stabilizePreview.ts` KHÔNG đổi vĩnh viễn trong đợt này (chỉ flip tạm
  MODE/STRIDE cho từng run rồi khôi phục; đã grep xác minh).
- dist hiện tại `apps/web/dist/`: bundle `index-kGV2iAMw.js` (1.812.403 B,
  md5 ca7c2bf17554fec6459c0e052eff88ab) + css `index-Cx8dFzfR.css` — bundle
  KHỚP BYTE với cuối đợt 260, `index.html` trỏ đúng. **dist/ KHÔNG đưa vào
  batch đợt này** (bundle không đổi, đã có trong dist từ 260).
- File đổi/thêm trong batch: `apps/web/src/lib/stabilizePreview261P1.test.ts`
  (mới), `docs/PHASE9_ROUND261_P1_LIMITS.md` (mới). Không binary.

## §8. Kiểm chứng cuối (trên source cuối, boot #230)

- `npx tsc --noEmit` (từ `apps/web`) **exit 0** (log `tsc261-final.log`).
  Lưu ý: chạy từ gốc repo-1 thì tsc in help + exit 1 do không có tsconfig —
  không phải lỗi code; đã chạy lại đúng thư mục.
- `run-tests261.sh` lần cuối: 245, 247–256, 259, 260, 261 PASS; **test 246
  FAIL 1 lần** — assert tỉ lệ tăng tốc `1,99× < 2×` (ngưỡng hiệu năng nhạy
  tải, không phải lỗi đúng/sai). Chạy lại riêng test 246: **10/10 PASS**
  (log `test246-retry.log`). Kết luận: flaky do tải máy, code không đổi.
- Click-test enhance-preview cuối (`clicktest-enhance-preview261-pipe.mjs`,
  P1_REPO=/home/hatch/workspace/repo-1): **8/8 PASS** (B0–B6 + H9 0 lỗi trang).
  Lưu ý: lần chạy đầu không có P1_REPO → harness lỗi "không thấy vite" (script
  tính ROOT từ vị trí kit, không phải repo-1 — đã ghi trong header script);
  chạy lại có P1_REPO thì PASS.

## §9. Quyết chờ parent

(a) **H1 VẪN MỞ** — không arm nào ≤ 15 (tốt nhất C 18,84 pooled, B 17,03
    stab9v). Hướng tiếp theo? Arm D đã bác bỏ; C rep2 cho thấy 16,00 chưa
    vững. Đề xuất cân nhắc: arm mới nhắm vào làm mượt quỹ đạo (vì stride-2
    làm mượt ngầm có vẻ giúp) thay vì thêm ước lượng.
(b) **GIỮ REVERT frame-2 + tracked=1 + −3 (dung sai 4), MODE cuối `frame`?**
    Đề xuất GIỮ — mọi số đợt này đều đo trên nền đó; D không thay thế B.
(c) **FPS:** đo lại khi máy thật sự yên hay chấp nhận 0,85×/1 run sạch đợt
    này (gộp 260+261: 0,95×/3 run)? Đề xuất đo lại ở đợt sau khi các luồng
    khác xong.
(d) Ghi nhận **reboot #49** + /tmp wipe lần 3 trong đợt (mất staging build +
    esbuild output test; đã khôi phục bằng `mkdir -p`).

---
Kit/log: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round261-p1/`
(means: `means-261-p1.log`; skip: `skip-261-p1.log`; run logs `run-{C-rep2,
D-rep1, D-rep2, A-rep3, B-rep3}.log`; build logs `build261-run*-rep*.log`;
`tests261.log`, `tsc261-final.log`, `test246-retry.log`,
`clicktest-final261-stdout.log`). Dữ liệu đối chiếu 260:
`~/workspace/goals/capcut-clone-video-editor/hidden_files/round260-p1/`.
