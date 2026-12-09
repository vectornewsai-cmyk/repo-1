# P4-242 — Harness + playFalse fix (A) đối chiếu

Đợt 242 = đợt thứ 50 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 + 239
MẤT LƯỢT). Mở lượt cron 09:35 +07 06/12/2026 = 02:35:51Z. Hạn cờ ~05:00Z,
hạn cứng 05:35:51Z 06/12/2026. Cờ nộp ~03:5xZ 06/12/2026. KHÔNG PUSH.

## §0. Verdict — HARNESS 55/56 ×3; playFalse 0 HIT NHƯNG FIX (A) CHƯA ĐƯỢC KIỂM CHỨNG

- **Harness: 55/56 ×3** (run1, run2, run3-attempt21) — chỉ N2a CHƯA ĐẠT,
  **lần 44**, bit-identical với 241/206–240. GIỮ CHƯA theo (k)-232.
- **playFalse sau fix (A): 0 hit cả 6 pass, cả 2 pha** (tổng GIỮ 13 qua
  231–242). NHƯNG **dấu vân tay của fix (C3-loop replay kèm playClamped+1
  tại ph ≈270,5x) nổ 0 lần** — 263 lần replay tại ph ≤270,6 đều KHÔNG
  clamp, KHÔNG false. Kết quả 0 hit tương thích cả "fix hiệu quả" và
  "trigger vắng mặt": **fix (A) CHƯA được kiểm chứng bởi trigger thật**.
  Nợ sửa GIỮ MỞ, cần test ép trigger ở 243 (xem §6.4).
- **F-240-P4-1 fail-stop VẪN GIỮ** (test có kiểm soát 02:44–02:45Z).
- **Batch DONE 03:40:18Z** — tsc 0/0, vite rebuild, parity-test 40 PASS,
  wide 20/20; có reboot #194→#195 03:36:19Z giữa batch (vite attempt1 bị
  giết), bổ sung tay xong dưới #195.
- **Sampler v2 BẬT** (early-rate 70,0% > 15%) — lần ON đầu kể từ 237.
- **N11b CHUẨN: n=50, median 2,502 s, mean 3,112 s, ĐẠT 46/50** (241:
  n=47, median 2,473, ĐẠT 43/47).
- **Đối chiếu P3: KHỚP TOÀN BỘ** (playFalse, RMS=0, J live, J15/J12,
  vọt >2×, N11b, flush, demux, re-decode, drift — analyze P3/P4
  IDENTICAL 2.236 dòng). P3 LIMITS lúc P4 viết mới tới §6 (xem §14.5).

## §1. Harness — 55/56 ×3 (chỉ N2a)

| Run | generatedAt (Z) | md5 báo cáo (101.918 B) | Kết quả |
|---|---|---|---|
| run1 (attempt1) | 02:47:12.823 | `308d2c06f17d814ff3d978606dd6db5a` | 55/56, 11 GHI NHẬN, 1 CHƯA (N2a) |
| run2 (attempt1) | 02:48:31.990 | `4345b55e3075d2b2ac1271c2035d3bc6` | 55/56, 11 GHI NHẬN, 1 CHƯA (N2a) |
| run3 (attempt21, bổ sung) | 03:32:23.918 | `ad192f1274b66e3b7cfe2d6b5abf2298` | 55/56, 11 GHI NHẬN, 1 CHƯA (N2a) |

- Diff run1↔run2 (so từng trường cả 67 result): chỉ 4 số timing ffmpeg
  (chirp 0,253→0,787 s; longA 0,919→2,233 s; polluted 1,209→1,761 s;
  longB 0,871→2,326 s) — run2 chậm hơn (máy đang tải lên). Mọi verdict
  giống hệt.
- Diff run1↔run3: cũng chỉ 4 timing ffmpeg (chirp 0,253→1,014 s; longA
  0,919→2,046 s; polluted 1,209→1,479 s; longB 0,871→1,466 s) — run3 vẫn
  chậm (máy còn tải sau driver). Mọi verdict giống hệt, N2a bit-identical.
- Diff 241-run1↔242-run1: 4 timing ffmpeg (242 chậm hơn: chirp 0,141→
  0,253; longA 0,581→0,919; polluted 0,566→1,209; longB 0,556→0,871) +
  N7-reverse-audio-longclip `wiring_counters_mentions` 42→43 (fix thêm 1
  dòng `counters.playClamped++` — F-242-P4-3). Mọi verdict/số khác giống
  hệt, kể cả N2a và 11 ca GHI NHẬN.

## §2. N2a — CHƯA ĐẠT, lần 44 (bit-identical)

- worstErr **0,39800236722239146 st** (bar ≤0,5 — ĐẠT); worstAM
  **0,533859756390392** (bar ≤0,35 — RỚT); worstSB **0,16009137668798298**
  (bar ≤0,25 — ĐẠT). Ba số giống hệt từng bit với 241 (và 206–240).
- +12 domFreq 889 Hz err +0,176 st AM 0,453; −12 domFreq 215 Hz err
  −0,398 st AM 0,525.
- Chẩn đoán P4-205 vẫn đứng (giới hạn cấu trúc 2-delay). GIỮ CHƯA theo
  (k)-232. Chuỗi: lần 44.

## §3. Gate, run3 abort ×2, reboot #195

- Cửa DECODE đợt 242: đặt ~02:49Z (P3 smoke) → gỡ ~02:52Z → đặt lại
  02:54:30Z (run-all242.sh) → gỡ 03:26:06Z (driver kết thúc, trap).
  Không quan sát cửa W1 nào trong đợt.
- Run3: attempt1 ABORT 02:49:39Z (marker lên giữa lúc chạy; gate-run kill
  process group -226123; rc=143; 0 survivor; bản ghi ABORT flush vào log
  attempt1 lúc 02:53:42Z khi precheck CLEAN trở lại). Attempt 2–4 BLOCKED
  precheck. Attempt5 precheck CLEAN 02:53:42Z (khe giữa smoke xong và
  run-all bắt đầu), chạy 02:53:47Z, ABORT ~02:54:32Z khi marker lên lại
  (group -231398, rc=143, 0 survivor; dòng ABORT của attempt5 chỉ còn
  trong transcript exec của P4, KHÔNG flush ra file — ghi nhận ở đây).
  Attempt 6–20 BLOCKED; wrapper EXHAUSTED ~03:09:36Z, run3 exit=3.
- Run3 attempt21 (bổ sung tay theo mẫu đợt 241, qua gate-run trực tiếp —
  KHÔNG dùng run-parity242.sh vì log attempt1/attempt5 đã tồn tại):
  precheck CLEAN 03:30:12Z, chạy xong 03:32:23Z, báo cáo đã lưu (md5 trên
  §1). F-242-P4-1.
- **Reboot #194→#195 lúc 03:36:19Z** (btime 1796528179; boot_id mới
  `9356c9d6-e889-43c5-960d-18417592343e`), **lần thứ 14 liên tiếp**;
  #194 sống 7.111 s (01:37:48Z→03:36:19Z). Reboot xảy ra SAU KHI P3 đo
  xong (driver kết thúc 03:26:06Z) + SAU KHI P3 analysis xong
  (03:31:09Z), GIỮA batch của P4 (xem §13): vite attempt1 bị giết lúc
  "transforming...". Không mất dữ liệu probe (JSON cuối viết 03:25:07Z).
  **/tmp bị xóa bởi reboot — draft LIMITS của P4 mất** (F-242-P4-9);
  LIMITS này viết lại từ số liệu trên đĩa (scratch workspace + out file
  P3 + báo cáo harness). Bài học: draft để trong scratch workspace,
  không để /tmp.
- Boot lúc P4 viết LIMITS: #195. Mọi số đo probe đợt này đều trên #194.

## §4. Fail-stop F-240-P4-1 — VẪN GIỮ (test có kiểm soát)

- Test 02:44–02:45Z tại `/tmp/failstop242-test/` (marker GIẢ qua env
  override `GATE_FLAG`, không chạm marker thật). Bản mới (242, có
  `step()`): tsc-fromroot attempt1–3 BLOCKED precheck → EXHAUSTED →
  `FAIL-STOP: tsc242-fromroot rc=3 — batch DUNG, khong sang buoc sau
  (F-240-P4-1)`, exit 3, không chạy bước appsweb. Bản cũ (kiểu 240, bỏ
  `step()`, 5 lần `run_gated` trực tiếp): cả 5 bước EXHAUSTED rồi mới
  `cat batch242-progress.log` (thiếu) → exit 1. Test phân biệt đúng.
- Lưu ý: chữ "EXHAUSTED 20 attempts" hardcode trong `run_gated` là sai
  với bản test 3-attempt nhưng đúng ở production (20 attempt) — không sửa.
- Lần chạy test đầu redirect stdout ra file không thấy dòng FAIL-STOP
  (fd 3 → /dev/null theo thiết kế khi stdout là file); chạy lại stdout ra
  terminal thấy rõ dòng FAIL-STOP 02:44:58–02:45:00Z.

## §5. Fix (A) — đã áp dụng, dạng rút gọn (P3 áp, P4 kiểm độc lập trên đĩa)

- File `apps/web/src/lib/reverseAudioWiring.ts`: 53.300 B (29/11) →
  **53.685 B (02:45:05Z 06/12)**, +385 B. Backup trước-sửa của P3:
  `hidden_files/round242-p3/reverseAudioWiring-242-BEFORE.ts` (53.300 B).
  P3 ghi md5 trước `4ef19ee7…` → sau
  `61cac9282a3e8dd8e1e6d781b5bf5d09`; kiểm lại 03:40Z md5 KHÔNG ĐỔI
  (P4 chưa sửa gì thêm vào file này).
- Code đã áp tại ~587–591 (nhánh C3-loop):
  `const clampedStart = slot.player.clampSampleOffsetToWindow(slot.segStartSample);`
  `if (clampedStart !== slot.segStartSample) { this.counters.playClamped++; slot.segStartSample = clampedStart; }`
  rồi `playSegment(slot.segStartSample, …)`.
- **Lệch khỏi đề xuất (A) như viết trong P4-241 §9** (F-242-P4-4): dạng
  rút gọn — KHÔNG có điều kiện freshness `windowJustRebuiltAtCtxSec ≤ 3 s`,
  KHÔNG có gate khoảng cách ≤ 1 s; clamp vô điều kiện về mép cửa sổ.
  Hai nhánh còn lại (hold-branch restart ~666–684, tickEntry ~940–971)
  vẫn giữ cả hai điều kiện (fresh ≤ 3 s + ngoài ≤ 1 s).
  `clampSampleOffsetToWindow` (reverseAudio.ts:307) kẹp vô điều kiện về
  `[windowBaseSample, windowBaseSample+length-1]`, trả offset nguyên nếu
  chưa load. P4 ghi nhận lệch, không tự phán — parent quyết; số hit thực
  nghiệm là thước đo.
- Bundle: P3 build sau fix (02:48:41–02:49:07Z) → `index-BsJW5kQ7.js`
  (md5 `ec3f03d6…`, 1.788.775 B; `playClamped` 4 lần = 3 điểm ++ + 1 định
  nghĩa). **Smoke đo trên BsJW5kQ7 (CÓ fix)** — 02:49:36–02:53:04Z.
  Build của P1 (nested phase 3) 02:53–02:54Z → `index-8Lc9feK-.js`
  (md5 `ad945e22…` — khớp md5 bundle sau vite của batch P4, xem §13).
  **Cả 5 pass driver đo trên 8Lc9feK-** (bundleBefore = bundleAfter mọi
  pass). Bundle hiện tại chứa `clampSampleOffsetToWindow` ×4 = 1 định
  nghĩa + 3 call site (589 C3-loop + 671 hold-branch + 945 tickEntry) —
  khớp source đã sửa.
- P3: tsc 0 lỗi; suite 139/139 PASS, 0 bad, exit=0 (02:46:15–02:48:24Z,
  chạy trước khi P1 build bundle mới; source đã chứa fix lúc suite chạy).

## §6. playFalse sau fix (A) — 0 hit, nhưng fix CHƯA được kiểm chứng

### §6.1 Số hit: 0/6 pass, 0/2 pha

- countersEnd playFalse=0 mọi pass; không record nào có playFalse>0 trong
  bất kỳ JSON nào. P3 pf242-out.txt: playFalse Δ=0, hits=[] cả 12 ô
  (6 pass × 2 pha). Đợt 241 có 3 hit (c, d, smoke).
- Chuỗi hit theo đợt: 231:2, 232:2, 233:3, 234:0, 235:1, 236:1, 237:0,
  240:1, 241:3, **242:0** → **tổng 13 hit qua 231–242** (trừ 238/239 mất
  lượt). playOk pha1 1.264 (long 356, a 226, b 229, c 225, d 228); pha2
  559 (112/113/109/111/114); smoke 78/92 — khớp pf242-out.txt của P3.

### §6.2 Dấu vân tay của fix: 0 lần

- Dấu vân tay (cùng một mẫu: playClamped+1 VÀ holdLoopRestart+1 VÀ
  playOk+1, playFalse không đổi, tại ph ≈270,5x): **0 lần trong cả 6
  pass**. Fix KHÔNG hề nổ tại mép dưới 270,6 đợt này.
- Tất cả 39 lần playClamped-delta đều ở **ph ≈300,17–300,5 (mép TRÊN,
  nhánh tickEntry (iii)** — playhead vượt 300,16): smoke 1 (ph 300,2);
  long 3 (300,1/300,43/300,47); a 8 (300,17–300,47); b 7 (300,27–300,47);
  c 5 (300,23–300,47); d 11 (300,2–300,5). holdBranchRestart = 0 mọi pass.
  Tổng playClamped 39 = pha1 18 (long 0, a 3, b 4, c 4, d 7) + pha2 20
  (long 3, a 6, b 3, c 3, d 5) + smoke 1 — khớp P3 §6.
- holdLoopRestart tổng: long 128, a 83, b 84, c 77, d 74, smoke 53.

### §6.3 263 lần replay tại ph ≤270,6 — không clamp, không false

- Đếm độc lập từ 6 JSON (mẫu có holdLoopRestart tăng so với mẫu trước và
  ph ≤270,6; đã chạy lại sau reboot, khớp từng số): long **82**, a **46**,
  b **48**, c **42**, d **45**, smoke **0** → **tổng 263**. TẤT CẢ đều có
  playClamped-delta = 0 và playFalse-delta = 0.
- Playhead đóng băng tại đúng ph=270,53333333333336: long 188 mẫu (cả 2
  pha), a 145 (pha1), c 150 (pha1), d 155 (cả 2 pha), b 2 — cùng giá trị
  đóng băng đã gây hit ở 241 — nhưng đợt này không hit, không clamp.
  Chuỗi đóng băng dài nhất long pha1: 191 mẫu liên tiếp tại ph=270,3667
  (idx 1180).
- Trường hợp gần trigger nhất, pass a pha1 idx 1199 (đã kiểm lại trực
  tiếp): replay THÀNH CÔNG tại ph=270,5333 (playOk 87→88,
  holdLoopRestart 17→18, playClamped giữ 3, playFalse=0) sau khi playhead
  đứng yên tại 270,5333 ~570 ms (idx 1180–1198, không có replay due).
  Cùng mẫu ở long pha2 idx 5685–5695 (replay tại ph=270,6667 trong cửa
  sổ; đóng băng 270,5333 ~491 ms không có replay due) và long pha1 idx
  1177–1190 (playhead chạy xuống qua mép, holdLoopRestart giữ 26, không
  có replay due).

### §6.4 Kết luận trung thực

- **0 hit đợt 242 KHÔNG kiểm chứng được fix** — tương thích cả hai giả
  thuyết "fix hiệu quả" và "trigger vắng mặt". Playhead tại 270,5333 là
  ĐIỀU KIỆN CẦN nhưng KHÔNG ĐỦ — điều kiện đủ là `segStartSample` của
  đoạn đang lặp nằm NGOÀI cửa sổ mới tại lúc replay; đợt 242 các đoạn lặp
  luôn bắt đầu trong cửa sổ nên clamp nhánh C3-loop không có cơ hội nổ.
- **Đề xuất cho 243** (parent quyết): test ép trigger — lái wiring bằng
  player mock, ép `segStartSample` ra ngoài cửa sổ đúng lúc loop replay;
  hoặc biến thể probe ép rebuild hoàn tất giữa đoạn. Chỉ khi fingerprint
  nổ và playFalse giữ 0 thì (A) mới được coi là đã kiểm chứng.
- P3 đồng ý kết luận này (P3 LIMITS §1: "cơ chế CHƯA chứng minh"; nợ sửa
  GIỮ MỞ chờ 243).

## §7. Bảng 6 pass (boot #194, bundle 8Lc9feK- trừ smoke BsJW5kQ7)

| pass | records | loadPreClick | decode đầu | playFalse | playClamped | holdLoopRestart | holdBranchRestart | playOk | RMS=0 (A) pha1 | tiếng đầu pha1 idx | reDecode |
|---|---|---|---|---|---|---|---|---|---|---|---|
| smoke | 2.140 | 2,07 → NOT eligible | 13.329 ms | 0 | 1 | 53 | 0 | 170 | 0 — SẠCH | 309 | ran, 45.000 ms |
| long | 5.987 | 9,48 → NOT eligible | 18.896 ms | 0 | 3 | 128 | 0 | 468 | 0 — SẠCH | 336 | ran, 45.000 ms |
| a | 4.708 | 0,97 → ELIGIBLE | 4.048 ms | 0 | 9 | 83 | 0 | 339 | 0 — SẠCH | 196 | ran, 45.000 ms |
| b | 4.715 | 2,08 → NOT eligible | 4.810 ms | 0 | 7 | 84 | 0 | 338 | **1 (idx 2865)** | 229 | ran, 45.000 ms |
| c | 4.761 | 0,56 → ELIGIBLE | 3.318 ms | 0 | 7 | 77 | 0 | 336 | 0 — SẠCH | 212 | ran, 45.000 ms |
| d | 4.911 | 0,80 → ELIGIBLE | 3.491 ms | 0 | 12 | 74 | 0 | 342 | 0 — SẠCH | 206 | ran, 45.000 ms |

- abortedW1=false, wroteDuringW1=false mọi pass. holdMax: a 2,839 s;
  b 2,490 s; c 2,760 s; d 2,740 s; long 4,098 s; smoke 4,809 s.
  preloadFallback=0, preloadEscalations=0, partialFail=0 mọi pass.
- **RMS=0 (A)** (định nghĩa analyze241.py: pha1, sau tiếng đầu rms>0,1,
  bất kỳ mẫu rms==0, đã cắt đuôi): chỉ b idx 2865 (t=114.742,6 ms,
  ctxT=79,163 s, ph=230,4; kề rms 0,3179 → 0 → 0,1953 — 1 mẫu cô lập,
  không chuỗi; cùng tính chất với b idx 720 đợt 241). Chuỗi (B) ≥3 mẫu
  = 0 mọi pass — chuỗi sạch GIỮ 0 (đã đứt từ 241). P3 final242-out.txt
  khớp từng số (b idx 2865: t=114743, ctxT=79,163, ph=230,4).
- **Re-decode [270,300]: 5/5 nhanh hơn** — long −14.273 ms (18.896→
  4.623; flush −13.970 ms), a −464 ms, b −1.850 ms, c −106 ms, d −484 ms.
  Lũy kế: 85/115 + 5/5 = **90/120**.
- **Flush ≥6 s: pha1 23/40, mọi pha 32/61** (241: 0/33 ph1, 0/49 mọi pha
  — TỆ HƠN HẲN): pha1 long 9/12, a 5/8 (early-rate 14/20 = 70,0% → bật
  sampler, xem §11), b 3/7, c 4/7, d 2/6; smoke pha1 3/3. Flush max
  pha1: long 17.898 ms, a 8.435 ms, b 9.772 ms, c 9.618 ms, d 7.439 ms.
  F-242-P4-10.
- **Demux >900 ms: 5** (a rebuild 933, d rebuild 961, long rebuild
  922/1.091/1.093) vs 0 đợt 241. Lũy kế pool 41 → 46.
- **J live pha1: 35/35, 0 trượt** (a 7/7, b 6/6, c 6/6, d 5/5, long
  11/11) + smoke 2/2 → 37/37. Biên hẹp nhất: a 7,670 s (#5 decode
  7.330 preload 15), b 7,945 s (#1 decode 7.485 preload 15,43), c
  6,110 s (#5 decode 10.586 preload 16,696), d 6,925 s (#5 decode
  8.075 preload 15), long 6,197 s (#9 decode 8.803 preload 15).
  (241: 28/28 — đợt này nhiều rebuild hơn vì decode chậm, preload dùng
  nhanh hơn; biên mỏng đi ~40% nhưng vẫn đủ.)
- **Máy tải nặng đợt này** (F-242-P4-5): decode đầu smoke 13.329 ms
  (241: ~3,0 s), long 18.896 ms (241: ~2,2 s); loadPreClick long 9,48;
  load lúc driver mở 5,41/3,91/2,64. Ghi nhận là quan sát, không phán
  verdict từ riêng tải.

## §8. N11b — CHUẨN n=50, median 2,502 s, ĐẠT 46/50

- Baseline 241 (CHUẨN, loại long): n=47, tổng 144,738, mean 3,080,
  median 2,473, ĐẠT 43/47.
- Điểm mới đợt 242: a **4,048 s** (load 0,97 — HỢP LỆ), c **3,318 s**
  (0,56 — HỢP LỆ), d **3,491 s** (0,80 — HỢP LỆ). Loại: b 4,810 s
  (load 2,08 ≥ 1,2); long 18,896 s (load 9,48 — long không eligible theo
  thiết kế N11b).
- **KẾT QUẢ CHUẨN: n=50, tổng 155,595, mean 3,112, median 2,502 s
  (trung bình 2 giá trị giữa 2,475 + 2,530), ĐẠT 46/50 (≤5 s).**
  Median 2,473 → 2,502 s (ĐỔI +0,029 s); mean 3,080 → 3,112 s (+0,032 s).
  Cả 3 điểm mới đều chậm (3,3–4,0 s) so với điểm 241 (2,338 s) — phản ánh
  tải máy nặng đợt này, không phải xu hướng dài hạn.
- THAM CHIẾU (ghi long riêng): n=53, tổng 161,916, mean 3,055, median
  2,475, ĐẠT 49/53.
- Đã kiểm chứng bằng 2 script độc lập (n11b242-p4.py của P4 và final242.py
  của P3 chạy lại): cùng n=50 / median 2,502 / mean 3,112 / ĐẠT 46/50.

## §9. Drift — over-bar S2 838 (tăng gấp đôi vs 241), do tải

- drift242-stats (S2, pha1, thước |peakHz/ph|, bar 0,5 s):

| pass | kept | med | p90 | max | overBar | FROZEN | MOVING |
|---|---|---|---|---|---|---|---|
| long | 3.981 | 0,174 | 0,437 | 1,378 | 195 | 190 | 5 |
| a | 2.815 | 0,156 | 0,478 | 0,763 | 150 | 144 | 6 |
| b | 2.849 | 0,130 | 0,411 | 0,570 | 98 | 98 | 0 |
| c | 2.885 | 0,163 | 0,463 | 0,693 | 216 | 213 | 3 |
| d | 3.013 | 0,141 | 0,463 | 1,019 | 179 | 173 | 6 |

- **Tổng overBar 838** (241: 413 — TĂNG GẤP ĐÔI, do tải máy nặng). Tổng
  cụm P3: **146 cụm** (241: 71). Long dive (P4, longA242-dive-p4.mjs):
  **39 cụm**; max drift +1,378 @ idxKept 299, t=55.981,2 ms, ph=288,87,
  peakHz=366 (cụm 1, n=1).
- P3 analyze242-out.txt vs P4 analyze242-p4-out.txt: **IDENTICAL 2.236
  dòng** (diff rỗng) — drift, PFR, rebuild, decode-end khớp từng dòng.
- Lưu ý script: longA242-dive-p4.mjs chạy lần đầu lỗi ENOENT vì default
  path `…-normal.json` không tồn tại (đợt 242 không có pass "normal" trần
  — chỉ có normal-long/a/b/c/d + smoke); chạy lại với argv là file long
  JSON thì OK (F-242-P4-8). Không ảnh hưởng kết quả.

## §10. Pool r2p — 155 file / 911 rebuild; D 2/911, H2/H3/J15 0/911

- Pool 208–242 (trừ hog/starved/smoke): **155 file, 911 rebuild**
  (876 + 35 mới đợt 242). P3 drule242-out.txt khớp: 155/911.
- **D-san12: 2/911** (0 mới — 2 miss cũ: 224-a #1 decode 12,484 s;
  226-c #7 decode 17,497 s). D15 1/911; D18 0/911.
- Ứng viên (911 rebuild): A 28, B 10, C 15, D 2, E 25, F 9, G 10, H 9,
  I 4, J 0, J15 0 — **0 miss mới dưới mọi ứng viên** (số đếm từng ứng
  viên KHÔNG ĐỔI so với 876 rebuild — 35 rebuild mới đều PASS).
- Quy tắc lịch sử: H1-count3-max3x 1/911; **H2-count8-max3x 0/911**
  (biên 1,086 s); **H3-maxlt8-max3x 0/911** (biên 0,639 s); H4 1/911.
  (H) H3/H2 nâng preload thật sự so với D12 ở 280/911 (30,7%) /
  480/911 (52,7%).
- **J15: 0/911, biên 0,318 s KHÔNG ĐỔI** — đợt thứ 7 liên tiếp
  (234, 235, 236, 237, 240, 241, 242). J15 preload>15 s: **379 (+28)**,
  phân biệt thật **5 (KHÔNG ĐỔI)**. J12 preload>12 s: **469 (+32)**,
  phân biệt thật **17 (+1 mới — long rebuild#1: decode-trước 18,896 s
  → J12 25,000 s; decode-sau 12,681 s > 12 s)**.
- Tỉ lệ vọt decode sau/trước (911 cặp kề): **>2×: 60 cặp (+4 mới trong
  242: c #1 2,08× (3,318→6,909), c #5 2,02× (5,232→10,586), d #5 2,18×
  (3,701→8,075), long #9 2,24× (3,928→8,803))**; >3×: 7 (KHÔNG ĐỔI);
  >4×: 2 (KHÔNG ĐỔI); >7,5×: 0; max 6,61× (213-a #2, cũ).
  F-242-P4-11: 4 cặp vọt mới là tỉ lệ decode, KHÔNG phải trượt quy tắc
  (D/H2/H3/J15 đều 0 trượt mới).
- 35 rebuild mới đợt 242 đều ĐỦ cả D12/H3/H2 (drule242-out.txt).

## §11. Sampler v2 — BẬT (lần đầu kể từ 237)

- Early-rate watcher (02:54:31–03:08:48Z): long 9/12, a 5/8 flush ≥6 s
  → **14/20 = 70,0% > 15%** → watcher quyết CHẠY sampler v2 (03:08:48Z,
  tạo cờ `SAMPLER242-ON`). P4 kiểm độc lập từ JSON: long+a pha1
  14/20 = 70,0% — KHỚP.
- Sampler chạy cho pass **b/c/d** (long/a chạy trước khi cờ bật nên không
  có sampler — đúng thiết kế). Chuỗi BẬT: **0 (241) → 1**. Lần BẬT gần
  nhất trước đó: 237; 240 + 241 đều TẮT.
- Flush pool (150 file — P3 đã sửa tuple thiếu 241): lần đầu (cold) ph1
  n=132 med 2,428 mean 3,177 max 17,898; rebuild ph1 n=827 med 3,394
  mean 4,296 max 16,669; re-decode ph2 n=127 med 1,988 mean 2,618 max
  11,486; tất cả ph1 n=959 med 3,149 mean 4,142 max 17,898. Tương quan
  flush~load1mean r=+0,215 (n=1.393); flush~cpumean r=+0,378.

## §12. PFR — 0/225

- PFR: **0 record có pfr cả 6 pass** (pfr=null xuyên suốt;
  partialFail=0). Lũy kế: 0/219 sau 241 → **0/225** sau 242 (+6/đợt theo
  lệ đứng). P3 analyze242-out.txt khớp từng dòng.

## §13. Batch — DONE 03:40:18Z (có reboot giữa chừng, bổ sung tay)

| Bước | Kết quả |
|---|---|
| tsc242-fromroot attempt1 | rc=0, 03:34:21Z (boot #194) |
| tsc242-appsweb attempt1 | rc=0, 03:36:34Z (boot #194) |
| vite242 attempt1 | **BỊ GIẾT bởi reboot #195** (bắt đầu 03:36:39Z, log dừng ở "transforming..."; dist vẫn bundle cũ 02:53:05Z) |
| vite242 attempt2 (bổ sung) | rc=0, 03:39:55Z (boot #195); bundle `index-8Lc9feK-.js` md5 `ad945e221d24c3c2d7033573fcc30d3a` (cùng tên file với bản P1 build 02:53:05Z, rebuild sau khi P1 xong) |
| parity242-test attempt1 (bổ sung) | rc=0, 03:40:08Z — **40 test PASS** |
| wide242 attempt1 (bổ sung) | rc=0, 03:40:18Z — **20/20** (KẾT HỢP 20/20, band 20/20, WIDE 20/20; fallback round206 chrome JSON — round242-p1 không có chrome JSON, như 241) |

- **BATCH242 DONE 03:40:18Z.** P1-242 HOÀN THÀNH (group drag khi drill +
  key i18n breadcrumb; tsc 0 lỗi — đọc P1 LIMITS 03:30Z, 12.587 B); code
  P1 biên dịch sạch ở cả 2 bước tsc.
- Lưu ý vận hành: wait-batch242.sh gốc KHÔNG chạy lại được sau reboot
  (log tsc attempt1 đã tồn tại → REFUSE rc=6 theo F-227-P4-6, rồi
  step() FAIL-STOP) nên 3 bước còn lại chạy tay từng bước qua gate-run
  (vite attempt2, parity-test attempt1, wide attempt1) theo mẫu attempt21
  đợt 241 — mỗi bước check-gate precheck + canonical riêng, không đè log
  cũ. F-242-P4-7.
- (A) ở §13: không áp dụng — không có sửa code P4 trong batch.

## §14. Đối chiếu P3 — KHỚP TOÀN BỘ

| Hạng mục | P3 (out file / LIMITS §0–§6) | P4 (độc lập) | Kết luận |
|---|---|---|---|
| playFalse | 0 mọi pass/pha, hits=[] (pf242-out.txt) | 0 mọi pass/pha, cả 2 pha | KHỚP |
| playClamped tổng | 39 (ph1 18, ph2 20, smoke 1), tất cả ph 300,1–300,5 | 39 (long 3, a 9, b 7, c 7, d 12, smoke 1), ph 300,17–300,5 | KHỚP |
| playOk pha1/pha2 | 1.264 / 559; smoke 78/92 | 1.264 / 559; smoke 78/92 | KHỚP |
| RMS=0 (A) | 1 mẫu b idx 2865 (t=114743, ctxT=79,163, ph=230,4) | 1 mẫu b idx 2865, cùng số | KHỚP |
| J live pha1 | 35/35, 0 trượt; smoke 2/2 | 35/35 + smoke 2/2 = 37/37 | KHỚP |
| J15 / J12 | 379/5 ; 469/17 ; 0/911, biên 0,318 s | 379/5 ; 469/17 ; 0/911, biên 0,318 s (r2p242-p4) | KHỚP |
| Vọt >2× | 60 cặp, 4 mới (c#1, c#5, d#5, long#9) | 60 cặp, cùng 4 mới | KHỚP |
| N11b | n=50, median 2,502, mean 3,112, ĐẠT 46/50 | n=50, median 2,502, mean 3,112, ĐẠT 46/50 | KHỚP |
| Flush ≥6 s | ph1 23/40, mọi pha 32/61 | ph1 23/40, mọi pha 32/61 | KHỚP |
| Demux >900 ms | 5 (a 933, d 961, long 922/1091/1093) | 5, cùng số | KHỚP |
| Re-decode | 5/5 nhanh hơn (long −14.273 ms…) | 5/5, cùng số | KHỚP |
| Drift / analyze | analyze242-out.txt 2.236 dòng | analyze242-p4-out.txt 2.236 dòng, **diff rỗng** | KHỚP |
| PFR | 0 (mọi pass) | 0 (mọi pass) | KHỚP |
| Sampler | ON, early-rate 70,0% (14/20) | ON, 14/20 = 70,0% | KHỚP |
| Reboot #195 | #194→#195 03:36:19Z, lần 14, #194 sống 7.111 s | cùng số (uptime -s + /proc/stat btime) | KHỚP |

- §14.1 final242-out.txt: P3 chạy lần đầu ra số CŨ (J15 351/5, J12
  437/16, vọt 56/0 mới, N11b n=49/median 2,530) do 2 lỗi script copy kit
  — F-242-P3-1 (base N11b thiếu điểm d-241 2,338 s) và F-242-P3-2 (range
  pool J15/J12 thiếu 242). P3 ĐÃ TỰ SỬA + chạy lại: final242.py sửa
  03:33:34Z, final242-out.txt chạy lại 03:34:55Z. P4 chạy lại độc lập
  final242.py + n11b242-p4.py: **diff rỗng với bản đã sửa** — các số cuối
  (379/469/60/4/n=50) đều đúng. Không có lệch dữ liệu, không có khác định
  nghĩa.
- §14.2 P3 LIMITS §1 ghi phân biệt thật J12 mới là "long #9 …
  J12 27,409 s?" (kèm dấu "?") — **SAI**; P3 §3 ghi đúng **long #1**
  (decode-trước 18,896 s → J12 25,000 s; decode-sau 12,681 s > 12 s).
  P4 xác minh độc lập từ r2p242-p4-out: chỉ long#1 có decode-sau >12 s
  trong số các rebuild có J12>12 (long#9 decode-sau 11,874 s ≤ 12 s).
  F-242-P4-13.
- §14.3 P2 LIMITS chưa có lúc P4 viết (kiểm tra lần cuối ~03:50Z).
  P1 LIMITS đã có (HOÀN THÀNH, 12.587 B, 03:30Z).
- §14.4 P3 LIMITS lúc P4 viết mới tới §6 (14.710 B, 03:48:47Z; các
  §7–§14 được viện dẫn trong file — fix chi tiết §7, RMS §8, re-decode
  §9, drift §10, PFR §11, script §12, gate §13, (A)(4) §14 — chưa có).
  Đối chiếu trên dựa trên out file đầy đủ của P3 + §0–§6 đã có; T10
  đối chiếu tiếp khi P3 viết xong phần còn lại. F-242-P4-12.

## §15. F-numbers đợt 242 (P4)

- **F-242-P4-1**: run3 harness ABORT ×2 bởi DECODE (attempt1 02:49:39Z,
  attempt5 ~02:54:32Z) + EXHAUSTED 20 attempt; attempt21 bổ sung thành
  công 03:32:23Z (55/56).
- **F-242-P4-2**: fail-stop F-240-P4-1 VẪN GIỮ (test có kiểm soát
  02:44–02:45Z, §4).
- **F-242-P4-3**: N7 wiring_counters_mentions 42→43 (fix thêm 1 dòng
  `counters.playClamped++`).
- **F-242-P4-4**: fix (A) dạng rút gọn — không điều kiện freshness ≤3 s,
  không gate khoảng cách ≤1 s (P4-241 §9 đề xuất có cả hai).
- **F-242-P4-5**: decode đầu chậm — smoke 13.329 ms (~4,4× so với 241),
  long 18.896 ms; máy tải nặng (loadPreClick long 9,48).
- **F-242-P4-6**: fix (A) CHƯA kiểm chứng bởi trigger thật — fingerprint
  0/263 replay tại ph ≤270,6 (§6.2–§6.4); đề xuất test ép trigger ở 243.
- **F-242-P4-7**: reboot #194→#195 03:36:19Z giữa batch (lần 14); vite
  attempt1 bị giết; bổ sung tay vite attempt2 + parity-test + wide dưới
  #195, batch DONE 03:40:18Z.
- **F-242-P4-8**: longA242-dive-p4.mjs default path sai
  (`…-normal.json` không tồn tại); chạy lại bằng argv file long JSON.
- **F-242-P4-9**: /tmp bị xóa bởi reboot — draft LIMITS mất; viết lại từ
  số liệu trên đĩa. Bài học: draft vào scratch workspace, không để /tmp.
- **F-242-P4-10**: flush ≥6 s tăng vọt (pha1 23/40 vs 0/33 đợt 241; mọi
  pha 32/61 vs 0/49) + demux >900 ms 5 (vs 0) — tải máy nặng.
- **F-242-P4-11**: 4 cặp vọt decode >2× mới (c#1 2,08×, c#5 2,02×,
  d#5 2,18×, long#9 2,24×); tổng 60; không phải trượt quy tắc.
- **F-242-P4-12**: P3 LIMITS mới tới §6 lúc P4 viết (03:48:47Z);
  các §7–§14 viện dẫn chưa có — T10 đối chiếu tiếp khi P3 xong.
- **F-242-P4-13**: P3 LIMITS §1 ghi sai trường hợp phân biệt thật J12
  mới ("long #9", kèm "?"); đúng là long #1 (P3 §3 ghi đúng; P4 xác
  minh độc lập).

## §16. File nộp cờ + xác minh

- `scripts/parity242-run.mjs` (harness runner đợt 242; sed từ bản 241,
  `node --check` OK, không còn "241")
- `scripts/parity242-run-test.mjs` (parity test đợt 242; 40 test PASS
  trong batch, §13)
- `docs/PHASE9_ROUND242_P4_LIMITS.md` (file này)
- `docs/PHASE9_ROUND242_P4_LIMITS.md.done` (0 byte)
- Paths file NUL-delimited:
  `~/workspace/repo-1-push/paths-loop/phase9-round242-p4.txt` (4 entry
  trên, đường dẫn tương đối từ repo-1, không header, không binary).
- Xác minh sau lần viết cuối (size/md5 đo sau khi viết xong, KHÔNG sửa
  file sau đó — bài học P4-241): xem báo cáo nộp cờ của P4-242 gửi parent
  (size/md5 LIMITS + paths md5 + kiểm tra từng entry tồn tại + `.done`
  0 byte + đếm dòng).
- Scratch P4 đợt 242:
  `hidden_files/round242-p4/` (báo cáo harness run1/run2/run3-attempt21
  + canonical, log gate/batch/tsc/vite/test/wide, script phân tích
  n11b/analyze/phase/drift/r2p + out file tương ứng, log fail-stop test).

## §17. Phụ lục — Reboot #194→#195 03:36:19Z: ảnh hưởng chi tiết (bổ sung theo yêu cầu parent, lượt 10:55 +07 06/12/2026; file đổi size/md5 so với lần nộp cờ đầu — xem báo cáo nộp cờ bổ sung)

### §17.1 Sự kiện (đã kiểm trực tiếp trên đĩa lúc 03:57Z)

- Reboot KHÔNG lên kế hoạch, **lần thứ 14 liên tiếp**. Btime #195 =
  1796528179 = 03:36:19Z; boot_id `9356c9d6-e889-43c5-960d-18417592343e`
  (kiểm lúc 03:57Z: vẫn #195). #194 sống 7.111 s (01:37:48Z→03:36:19Z).
- Đồng hồ: gate check vite lúc 03:36:34Z (giờ VM) vẫn đọc LIVE boot_id
  #194 từ `/proc/sys/kernel/random/boot_id` (gate-run242.sh dòng 52) →
  reboot xảy ra khi đồng hồ VM đã chỉ ≥03:36:34Z, trong khi btime là
  03:36:19Z → **đồng hồ trước reboot nhanh ít nhất ~15 s** (cùng lớp sai
  số ±33 s đã ghi đứng). Các mốc log quanh 03:36:19–03:36:39Z không so
  trực tiếp với btime mà không tính lệch; thứ tự sự kiện vẫn rõ từ
  boot_id ghi trong từng log (tsc/vite-attempt1: #194; vite-attempt2 /
  parity-test / wide: #195).
- Watcher-242 (T56): pid 213801 chết cùng reboot → **restart 03:40:33Z,
  pid 3062, đang chạy trên #195** — ĐÃ KIỂM TRỰC TIẾP lúc 03:57Z:
  `bash …/round242-t56/replay-watch-242.sh`, PPID 1, elapsed 16:46
  (khớp 03:40:33Z).

### §17.2 Phép đo playFalse / J / N11b — KHÔNG bị gián đoạn

- Toàn bộ dữ liệu probe đợt 242 đã đầy đủ TRƯỚC reboot: 6 JSON viết
  xong 02:52:06Z (smoke) → 03:25:07Z (d, muộn nhất); driver kết thúc
  03:26:06Z (exit=0, 5/5 OK att1); P3 analysis xong 03:31:09Z;
  final242-out.txt 03:34:55Z; harness run3-attempt21 của P4 xong
  03:32:23Z. Reboot 03:36:19Z xảy ra SAU tất cả các mốc trên.
- Do đó: playFalse (0 hit), J live (35/35), J15/J12 (0/911), N11b
  (n=50), RMS=0, drift, flush, re-decode, PFR — TẤT CẢ đều là số đo
  trên #194, không bị reboot chạm tới. Không pass nào phải đo lại;
  không JSON nào bị cắt/ghi dở (kích thước/mtime JSON không đổi sau
  reboot — kiểm lúc 03:41Z và 03:57Z).
- Mọi phép tính lại của P4 SAU reboot (chạy lại final242.py,
  n11b242-p4.py, đếm 263 replay, analyze/phase/drift/r2p) đều chạy trên
  #195 NHƯNG đọc dữ liệu #194 — kết quả khớp từng số với phép tính
  trước reboot (nơi có so sánh được), chứng tỏ dữ liệu không hư hại.

### §17.3 Marker DECODE — KHÔNG bị ảnh hưởng

- Marker DECODE đã gỡ từ 03:26:06Z (trap của driver P3 khi driver kết
  thúc) — TRƯỚC reboot ~10 phút. Lúc reboot không có marker nào tồn
  tại; reboot không tạo cũng không gỡ marker nào.
- Kiểm trực tiếp lúc 03:57Z: cả 6 đường marker (DECODE ×3 vị trí + W1
  ×3 vị trí) đều absent. Mọi check-gate của P4 sau reboot đều CLEAN
  (vite-attempt2 03:39:37Z, parity-test 03:39:58Z, wide 03:40:08Z,
  bundle-md5, limits-prewrite 03:48:30Z). Không bước nào của P4 ghi
  file repo trong cửa DECODE.
- Lưu ý: 6 file luồng khác có mtime trong cửa DECODE của P3 (P3 §13)
  là sự kiện TRƯỚC reboot, không liên quan reboot — parent phán riêng.

### §17.4 Những gì reboot ĐÃ gián đoạn (đầy đủ)

- (a) Batch P4 — vite attempt1 (bước build, KHÔNG phải phép đo): bắt
  đầu (giờ VM) 03:36:39Z, bị giết giữa "transforming...", log dừng tại
  đó, dist giữ nguyên bundle 02:53:05Z. Khôi phục: vite attempt2 dưới
  #195 rc=0 03:39:55Z (bundle rebuild, cùng tên file, md5 mới
  `ad945e22…`); parity-test 40 PASS + wide 20/20 sau đó, batch DONE
  03:40:18Z. tsc-fromroot/appsweb đã xong TRƯỚC reboot, không chạy lại.
- (b) /tmp bị xóa — draft LIMITS của P4 mất (F-242-P4-9); LIMITS này
  viết lại từ số liệu trên đĩa (workspace scratch + out file P3 + báo
  cáo harness). Không mất số đo (mọi output P4 đều ở workspace, không
  ở /tmp).
- (c) Phiên exec của P4 bị ngắt (runtime restart đi kèm reboot) — khôi
  phục bằng mẫu bổ sung tay (attempt21 run3 đã xong trước reboot;
  supplement batch sau reboot). Không mất log (log attempt1/attempt5
  run3, log batch đều ở scratch workspace).
- (d) Watcher-242 của T56 (pid 213801) chết cùng reboot → restart
  03:40:33Z pid 3062 trên #195 (đã kiểm trực tiếp, §17.1). Khoảng
  không-watcher ~4 phút (03:36:19Z→03:40:33Z) — thuộc phạm vi T56, P4
  chỉ ghi nhận.
- (e) P3 LIMITS: P3 viết sau reboot (trên #195) từ số đo #194 — P3 xác
  nhận số đo không bị ảnh hưởng (P3 LIMITS §0).
