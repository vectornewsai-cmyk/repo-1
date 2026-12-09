# PHASE9_ROUND247_P2_LIMITS.md — P2-247: Tone/volkey/đồng hồ media dưới NGƯỠNG 0,055 dB + chuẩn đồng hồ (ii) (Editing Core)

**Đợt:** 247 = đợt thứ 55 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — P2 đo lại tone/volkey/đồng hồ media dưới ngưỡng tone 0,055 dB + chuẩn đo đồng hồ (ii) (parent CHẤP NHẬN ở §14.2-245 (k) + §14.2-246). Mở lượt cron 09:35:51 +07 07/12/2026 (02:35:51Z) trên boot #205; **reboot #205→#206 lúc 03:31:10Z GIỮA ĐỢT, lần thứ 25 liên tiếp** (btime 1796614270, boot_id `1f81f691-…` — P2 xác minh trực tiếp qua `/proc/stat` + `uptime -s` + `boot_id`) — giết volkey run 1 attempt 1 giữa chừng (không kịp ghi file; chạy lại sạch, xem §6.1); không mất dữ liệu phán xét nào khác. Hạn cờ 04:35Z, hạn cứng 05:35:51Z 07/12/2026 (12:35:51 +07).
**Boot (NHÃN ĐÃ KIỂM KỸ theo đính chính (n)-246):** mở trên #205 (btime 1796600721 = 23:45:21Z 06/12, boot_id `27c587da-14c8-4d8a-8c44-e6455b2fd292` — KHỚP brief; #205 sống 13.549 s, chết 03:31:10Z); #206 MỚI (btime 1796614270, boot_id `1f81f691-e3f3-48cb-97a1-e729009265dd`). Đồng hồ tường chạy đúng khung epoch/btime đợt này.
**Nguồn quyết (parent, §14.2-246 — ĐỌC TRỰC TIẾP):** aggregate-246 115.686 B / `6da42b56` (parent đóng lượt 09:10 +07 07/12, 17 bullet (a)–(q), (q) parent-246 = 27 → T10-247 = 28). Parent (k)-246: **CHUẨN ĐỒNG HỒ (ii) ĐÃ CHẤP NHẬN**: giữ load1 ≤ 3,0 VÀ thêm warmup frames ≥ 300/6 s; lưu ý pass b sạch 294 frame sẽ TRƯỢT ngưỡng ≥ 300 — P2-247 xem xét ngưỡng ≥ 290 khi áp dụng (xem §4.3). Parent (n)-246 đính chính: P2 đợt 246 ghi SAI số boot cả đợt (lệch −1) — đợt này P2 kiểm kỹ nhãn boot (xem trên). **KHÔNG dùng MEMORY.md / AGENTS.md / `muse.db` làm nguồn quyết.**

## 0. Verdict: TONE 0/56 ĐẠT — VID 0/28 ĐẠT — VOLKEY A 1/2 ĐẠT (RUN 2 VƯỢT 0,006 dB) — VOLKEY B ĐẠT — ĐỒNG HỒ THEO DÕI (1/2 PASS YÊN 4/4) — POSTFIX ĐẠT

- **TONE: 0/56 VƯỢT — max đúng 0,047270 dB** (pass b, wav −0,5 R +0,047270 — dưới ngưỡng 0,055 dB với biên 0,007730 dB). Per-pass max: a 0,045952 / b 0,047270 / c 0,043806 / d 0,046389. **Chuỗi 0/56: 1 → 2 — HỒI PHỤC ĐỢT THỨ 2 LIÊN TIẾP.** Render 6-spec **byte-identical đợt 242/243/244/245/246** (md5 cả 6 mp4 khớp).
- **VID: 0/28 ĐẠT — max đúng 0,079108 dB** (pass b, −0,5 R −0,079108). Per-pass max: a 0,043139 / b 0,079108 / c 0,046019 / d 0,054287. Max vid cao nhất kể từ đợt 244 (0,060187 dB) nhưng vẫn dưới giới hạn 0,12 dB với biên 0,041 dB.
- **VOLKEY CASE A: 1/2 RUN ĐẠT — run 1: 0,208 dB ĐẠT; run 2: 0,306 dB VƯỢT TIÊU CHÍ ≤0,30 dB ĐÚNG 0,006 dB (F-247-P2-2 ĐỀ XUẤT, parent quyết); run 3 cross-check: 0,198 dB ĐẠT.** Run 2 vượt chỉ ở cửa sổ [2,3) (gain 0,4, cửa sổ yên nhất, nhạy nhiễu nhất); run 3 cùng bundle mới cho 0,198 dB — bằng chứng vượt là nhiễu đo, không phải hồi quy bundle (xem §3.9).
- **VOLKEY CASE B (kfvol237, P1-237 — RIÊNG BIỆT, không gộp với case A): ĐẠT CẢ TIÊU CHÍ RIÊNG — run 1: 0,0305 dB; run 2: 0,0406 dB (cả hai đều ≤0,049 dB, trên bundle mới Cu9SxG-G).** F-243-P2-1 **VẪN ĐÓNG** — không lặp lại đợt thứ 4 liên tiếp (run 2 biên 0,0084 dB — theo dõi).
- **PARITY ĐA-LÁ (đã trừ start_time, probe từng render): mix flat↔nested aligned max 0,0000 dB (byte-identical); preview đa-lá aligned max 0,0126 dB — ĐẠT (≤0,1 dB)** (241: 0,0138 dB; 242: 0,0128 dB; 243: 0,0120 dB; 244: 0,0148 dB; 245: 0,0130 dB; 246: 0,0140 dB). Ducking ΔM1 −1,2185/−1,2381 dB — **byte-identical postfix-241/242/243/244/245/246**. Audiomix 6-spec **byte-identical postfix-241**. 1-clip R-240-1: timing đúng, wav byte-identical oneclip242pf.
- **ĐỒNG HỒ MEDIA: THEO DÕI — 1/2 pass yên đạt 4/4 case ≥0,90× (q1 sạch 4/4: 1,00/0,98/1,00/0,99×; q3 2/4: 0,86/0,86/1,00/1,00×).** Lần đầu có đủ 2 pass yên theo chuẩn (ii) để phán (đợt 246 chỉ có 1 → KHÔNG PHÁN XÉT). **Đề xuất ngưỡng warmup: GIỮ ≥ 300** (không hạ ≥ 290 — xem §4.3: bằng chứng không đủ để hạ; pass a 317 frame chỉ 0/4 trong khi pass b 294 frame đợt 246 đạt 3/4 — warmup không phải ngưỡng sắc).
- **THỬ NGHIỆM (A): CƠ CHẾ ĐẠT; ĐỒNG HỒ THEO DÕI → (A) KHÔNG đạt cả hai tiêu chí đợt này.** P3 KHÔNG mở DECODE trong slot 02:35:51–02:45:51Z (marker đầu tiên 02:48:26.670Z, sau slot 2m35s). **(A) GIỮ làm lệ đứng.**
- **REBOOT #205→#206 lúc 03:31:10Z (lần thứ 25 liên tiếp)** — giết volkey run 1 attempt 1 giữa chừng (không kịp ghi file JSON; chạy lại sạch 03:33:00Z, xem §6.1); /tmp bị xóa, P2 tạo lại 03:33:00Z sau GO kiểm tra (xem §9). Không mất dữ liệu phán xét nào khác.
- **F-247-P2-1 (MỚI — P2 TỰ BÁO): VI PHẠM GATE — 1 lần chạy pan-q1 attempt 1 lọt cửa DECODE** (marker lên 12,6 s sau khi chạy bắt đầu; P3 mở 2 cửa DECODE trong đợt, xem §6/§7). Lần chạy hạ xuống cross-check; q1 phán xét là attempt 2 chạy sạch 03:28:28–03:29:15Z sau GO 03:28:20Z. Lỗ hổng thiết kế (watcher chỉ ghi log, không kill run) VẪN TỒN TẠI từ F-245-P2-2/F-246-P2-1 — xem §6.
- **F-247-P2-2 (MỚI — P2 ĐỀ XUẤT, parent quyết): VOLKEY A RUN 2 VƯỢT 0,006 dB** (max 0,306 dB > tiêu chí ≤0,30 dB; chỉ ở cửa sổ [2,3); run 1 0,208 dB + run 3 cross-check 0,198 dB đều ĐẠT) — xem §3.9.
- **F-243-P2-1 VẪN ĐÓNG:** kfvol W1 R vượt tiêu chí riêng đợt 243 KHÔNG lặp lại đợt thứ 4 liên tiếp — đợt này cả hai run đều ≤0,0406 dB (dưới tiêu chí riêng 0,049 dB).
- **F-242-P2-3 GIỮ:** unit test — 22 nhóm assert đều in ✓ PASS trong stdout, nhưng vitest 5.1.2 thoát 1 ("No test suite found", 0 test) vì file không có `test()`/`it()`. KHÔNG ghi "22/22 vitest PASS" (theo (l)-242).
- **0 VI PHẠM GATE nào khác của P2 đợt này** (ngoài F-247-P2-1). **KHÔNG PUSH. P2 không sửa code repo nào.**

## 1. Provenance + baseline đầu đợt

- Aggregate-246: 115.686 B / `6da42b56` (parent đóng, 17 bullet (a)–(q), (q) parent-246 = 27). GAP lúc mở: T01-247 chưa append §174 — P2 không sửa GAP.
- Baseline 02:41Z (md5): `audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `audioEngine.ts` fb510482, `nestedPreview.ts` 43d6930f, `store.ts` 9be646e9, `nestUtils.ts` b5d264f4 — tất cả KHÔNG ĐỔI so với đợt 246. Dist lúc mở: `index-C5Xb7cL3.js` e7e4c527 (build 00:38Z đợt 246, 1.794.641 B).
- **Thay đổi trong đợt thuộc luồng khác:** dist rebuild ~03:35Z → `index-Cu9SxG-G.js` 80d1006f (1.795.844 B, +1.203 B) + rebuild lại 03:37:12Z cho **cùng file**; P2 build lại 03:46:27–03:46:53Z cho **byte-identical 80d1006f** (xem §5). 8 file nguồn P2 theo dõi KHÔNG ĐỔI (kiểm lại 03:41Z) — bundle mới chứa thay đổi của luồng khác (chủ đề đợt 247: stabilize — P1-247), không phải thay đổi audio. Mọi số đo pan a/b/c/d + q1/q2 chạy trên bundle C5Xb7cL3 (JSON ghi `bundleName`/`bundleMd5` từng run); volkey run 1 trên C5Xb7cL3; **volkey run 2/3 + kfvol run 1/2 + q3 + preview-pf chạy trên bundle Cu9SxG-G** — KHÔNG phép đo nào chạy trên bundle khác (xem §3/§4). P2 không suy đoán chủ sở hữu bản build (không có dòng log khớp 03:35Z/03:37Z trong workdir P1-247 lúc kiểm).
- Các LIMITS 247 đã nộp lúc P2 đóng cờ: chưa kiểm hết — P2 không dùng số của luồng khác làm nguồn quyết.

## 2. Phương pháp (quy tắc đo đứng mới được áp dụng ở mọi render)

- **Start_time (lệ đứng (k)-242):** mọi mp4 render ra đều được `ffprobe` lấy `streams[0].start_time` (script `probe247.py`); wav giải mã bằng `ffmpeg -i mp4 -vn -ac 2 -ar 48000` (cùng chuỗi như mọi đợt); cửa sổ RMS render = `[t0 − start_time, t1 − start_time)` (script `rms247.py`). Analyzer in CẢ shifted và unshifted để chứng minh quy tắc đã áp dụng.
- **Tone/vid:** render 6-spec (`render247.mjs`, 6 mp4: pan −1/−0,5/0/+0,5/+1 + vid-p−0,5) + 4 pass pan c/b/a/d (`pan247.mjs`, vite preview + Chromium headless, warmup 300 frame trước khi đo). **Đổi thứ tự pass so với 246: c, b, a, d** (246: d, a, c, b; 245: b, a, d, c; 244: d, c, b, a; 243: a, c, b, d; 242: a, b, c, d). Preview RMS = window RMS trên `AudioWorklet`/`AnalyserNode` theo pan; render RMS = window RMS trên wav đã trừ start_time. Δ = preview − render (dB). **Giới hạn đứng: tone ≤ 0,055 dB (parent CHẤP NHẬN (k)-245)**, vid ≤ 0,12 dB, ngoài cửa sổ đầu.
- **Volkey A:** render `rvk247` (7 s, keyframe volume [0,1) = 1,0; [1,2) = 0,5; [2,3) = 0,4; [3,4) = 0,9; [4,5) = 1,0; [5,6) = 0,7; [6,8) = 0,5) + preview `volkey247.mjs` (2 run phán xét + 1 run cross-check). Gains kỳ vọng từ `computeClipGain` thật (`audioEngine.ts`) qua `volkey247-gains.ts` → 801 điểm, **byte-identical đợt 245/246** (md5 gains.json `54ae96fb…` — cùng file như 245/246).
- **Volkey B:** render lại `kfvol237` của P1-237 (`render247-kfvol-xcheck.mjs`, wav byte-identical P1-237) + preview `kfvol247-xcheck.mjs` (2 run). W1 = keyframe volume [0,2), W2–W5 = các cửa sổ sau; R1 = ramp chẩn đoán (không phán xét).
- **Postfix-247:** workdir riêng `round247-p2-postfix/` (copy postfix-246, rename 246pf→247pf, `mkdir -p out` trước): mix flat240/nested240 (`render247pf-mix.mjs` + `probeStartTime()`/`alignedRmsWindow()`), ducking (`render247pf-duck.mjs`), audiomix 6-spec (`render247pf.mjs`), 1-clip R-240-1 (`render247pf-1clip.mjs`), preview đa-lá (`preview247pf.mjs` dùng OFF đã probe thay vì hardcode).
- **Đồng hồ media (CHUẨN (ii) — parent CHẤP NHẬN (k)-246):** ctMax/totalMs cho mỗi case (pan a–d + q1/q2/q3: 4 case × 7 pass; volkey/kfvol: ct 7,0 @wall). Yên = load1 ≤ 3,0 lúc bắt đầu VÀ warmup frames ≥ 300/6 s. ĐẠT = cả 2 pass yên đều 4/4 case ≥0,90×. 1/2 pass yên đạt → THEO DÕI. 0/2 pass yên đạt → TRƯỢT chỉ khi cả hai đều bắt đầu ở load1 ≤ 3,0 và warmup ≥ 300. Không đủ 2 pass yên → KHÔNG PHÁN XÉT (áp dụng đợt 246, không áp dụng đợt này — đủ 2 pass yên, xem §4.3).
- **Thử nghiệm (A):** slot = 10 phút đầu sau khi đợt mở (02:35:51–02:45:51Z). Cơ chế ĐẠT = P3 KHÔNG mở DECODE trong slot; đồng hồ theo chuẩn (ii) (§4.3).
- **Gate (bài học F-242-P2-1/F-242-P2-4/F-245-P2-2/F-246-P2-1/F-247-P2-1):** trước/sau MỌI lần chạy nặng và MỌI lần ghi file đều `gate247.sh` (7 marker: 3 W1 + 4 DECODE) + `run-heavy247.sh` (watcher ghi log chỉ khi có cờ, log ở /tmp — xem §7 về việc /tmp bị xóa bởi reboot và watcher q1 ĐÃ bắt được cờ). LIMITS này viết theo chunk, gate-check ngay trước mỗi chunk.
- **Số đo thật, không ước lượng.** Không có mock/fake. P2 không sửa code repo.

## 3. Kết quả đo

### 3.1 TONE — 0/56 VƯỢT DƯỚI NGƯỠNG 0,055 dB (max 0,047270 dB) — CHUỖI 0/56 1 → 2

Render 6-spec: **byte-identical đợt 242/243/244/245/246** (md5 cả 6 mp4 khớp: pm1 0c5bc256, pm0.5 5f97ac06, p0 34f3d604, p0.5 a6c9a27c, p1 737405b3, vid-p−0,5 43665a55) — p−1 L −27,11; p−0,5 −27,82/−35,48; p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12; vid-p−0,5 −33,84/−41,56. **ffprobe start_time = 0,0 cho cả 6 mp4** (clip tại t=0) nên shift = 0; tone là tín hiệu stationary nên RMS toàn file không nhạy shift.

| pass | bundle | wav max | mp3 max | max chung | ô vượt 0,055 |
|---|---|---|---|---|---|
| a | C5Xb7cL3 | 0,045952 (wav −0,5 R) | 0,045634 (mp3 −0,5 L) | 0,045952 | **0/14** |
| b | C5Xb7cL3 | **0,047270** (wav −0,5 R) | 0,046419 (mp3 −0,5 L) | **0,047270** | **0/14** |
| c | C5Xb7cL3 | 0,043806 (wav −0,5 L/R) | 0,042523 (mp3 −0,5 L) | 0,043806 | 0/14 |
| d | C5Xb7cL3 | 0,044034 (wav −0,5 L) | 0,046389 (mp3 −0,5 L) | 0,046389 | 0/14 |
| **tổng** | | | | **0,047270** | **0/56** |

Top-5 Δ tuyệt đối: b wav −0,5 R **+0,047270**; b mp3 −0,5 L **+0,046419**; d mp3 −0,5 L **+0,046389**; a wav −0,5 R **+0,045952**; a mp3 −0,5 L **+0,045634**. Tất cả top-5 đều ở pan −0,5 (cửa sổ nhạy nhất — đã biết từ các đợt trước). **Chuỗi tone 0/56: 1 → 2 (đợt thứ 2 liên tiếp sạch dưới ngưỡng mới).** Max đợt này (0,047270 dB) thấp hơn đợt 246 (0,050289 dB) và đợt 245 (0,050321 dB); dưới ngưỡng cũ 0,049 dB đợt này cũng là **0/56** (lần đầu sạch cả dưới ngưỡng cũ kể từ đợt 243).

Bảng chi tiết Δ (preview − render, dB; ngoài cửa sổ đầu; giá trị tuyệt đối max mỗi ô — làm tròn 3 chữ số từ analyze247-results.txt):

| pan | a-wav | a-mp3 | b-wav | b-mp3 | c-wav | c-mp3 | d-wav | d-mp3 |
|---|---|---|---|---|---|---|---|---|
| −0,5 L | 0,040 | 0,046 | 0,041 | 0,046 | 0,044 | 0,042 | 0,044 | 0,046 |
| −0,5 R | 0,046 | 0,044 | 0,047 | 0,042 | 0,044 | 0,043 | 0,041 | 0,041 |
| 0,0 L | 0,015 | 0,019 | 0,018 | 0,020 | 0,015 | 0,021 | 0,016 | 0,021 |
| 0,0 R | 0,034 | 0,035 | 0,030 | 0,035 | 0,035 | 0,040 | 0,035 | 0,033 |
| +0,5 L | 0,040 | 0,041 | 0,038 | 0,039 | 0,039 | 0,041 | 0,041 | 0,040 |
| +0,5 R | −0,005 | 0,000 | 0,002 | −0,001 | −0,006 | −0,002 | −0,004 | −0,001 |
| +1,0 R | 0,025 | 0,025 | 0,023 | 0,024 | 0,023 | 0,028 | 0,024 | 0,027 |

Kênh bị tắt: R tại pan −1 = nan (im tuyệt đối) ở các pass a/b/c (pass d: −121,04/−108,60 dBFS — finite nhưng cực thấp); L tại pan +1 = −108,60…−188,09 dBFS (finite nhưng cực thấp).

### 3.2 VID — 0/28 ĐẠT (max 0,079108 dB)

| pass | max | ô vượt | vị trí max |
|---|---|---|---|
| a | 0,043139 | 0/7 | pan −0,5 L |
| b | **0,079108** | 0/7 | pan −0,5 R |
| c | 0,046019 | 0/7 | pan −0,5 R |
| d | 0,054287 | 0/7 | pan +0,5 L |
| **tổng** | **0,079108** | **0/28** | |

Top-5 Δ: b −0,5 R −0,079108; d +0,5 L +0,054287; d +0,5 R −0,047422; b −0,5 L −0,046863; c −0,5 R −0,046019. Max vid cao hơn đợt 246 (0,055828 dB) và đợt 245 (0,053284 dB) — cao nhất kể từ đợt 244 (0,060187 dB); vẫn dưới giới hạn 0,12 dB với biên 0,041 dB. Pass b lại là pass ồn nhất đợt này (như tone đợt 245/246 — pass b cũng là pass có đồng hồ vid chậm nhất trong 4 pass sạch, 0,59× — xem §4).

Bảng chi tiết Δ (preview − render, dB; ngoài cửa sổ đầu):

| pan | a | b | c | d |
|---|---|---|---|---|
| −0,5 L | −0,043 | −0,047 | −0,041 | −0,025 |
| −0,5 R | −0,012 | **−0,079** | −0,046 | +0,007 |
| 0,0 L | +0,008 | −0,012 | −0,000 | −0,014 |
| 0,0 R | −0,021 | +0,026 | +0,030 | +0,036 |
| +0,5 L | +0,001 | +0,019 | +0,020 | +0,054 |
| +0,5 R | +0,005 | −0,025 | −0,010 | −0,047 |
| +1,0 R | +0,003 | +0,016 | −0,021 | +0,023 |

### 3.3 SWEEP — 0 dropout thật × 4 pass; first-sound 108/96/117/136 ms

| pass | frames | totalMs | firstSound (wall) | firstSound ct | dropout thật | loop-wrap |
|---|---|---|---|---|---|---|
| a | 353 | 7.327 | 108 ms | 0,057 | 0 | 0/16 |
| b | 326 | 7.377 | 96 ms | 0,076 | 0 | 0/16 |
| c | 311 | 7.319 | 117 ms | 0,043 | 0 | 0/16 |
| d | 329 | 7.327 | 136 ms | 0,083 | 0 | 0/16 |

First-sound chậm nhất ở pass d (136 ms) — nhất quán với đồng hồ pass d chậm nhất đợt này (vid 0,50×). Số frame sweep sụt ở pass c (311 so với 353 pass a) — rAF bị bóp theo tải từng lúc.

### 3.4 CỬA SỔ ĐẦU (pan −1) — CHỈ QUAN SÁT, LOẠI KHỎI MAX PHÁN XÉT (k)-229

**Tone (Δ L):** a +0,018 / b +0,020 / c +0,018 / d +0,019 (wav); a +0,022 / b +0,019 / c +0,022 / d +0,020 (mp3) — **sạch 4/4**, trong phong độ mọi đợt.
**Vid (Δ L):** a **+0,032** / b **+0,038** / c **−0,062** / d **−0,555** — **3/4 sạch — CHUỖI "4/4 pass sạch cửa sổ đầu (vid)" ĐỨT LẠI Ở PASS d** (sạch ở 243 → ĐỨT ở 244 → VẪN ĐỨT ở 245 → SẠCH LẠI ở 246 → **ĐỨT LẠI ở 247**).

Bằng chứng outlier pass d gắn với đồng hồ chậm + cửa sổ bắt sớm (đối chiếu trực tiếp với §3.4-246):
- Cửa sổ lấy mẫu vid của pass d: ct 0,10–0,41 s — bắt sớm nhất đợt này (các pass khác: a 0,27–0,65 s; b 0,29–0,59 s; c 0,17–0,57 s — pass d bắt sớm nhất và Δ lớn nhất −0,555 dB).
- Đồng hồ vid pass d 0,50× — chậm nhất đợt này (a 0,67×; b 0,59×; c 0,61×).
- Kênh R bị tắt của vid trong cửa sổ đó: d **−64,05 dBFS** — có năng lượng đo được bất thường (các pass khác: a −111,45; b −117,07; c −79,22 dBFS); prev L −27,67 dBFS (cửa sổ bắt giữa lúc ramp khởi động, chưa lên đủ biên).
- **Outlier này có biên lớn nhất từ trước tới nay trong các lần outlier cửa sổ đầu vid** (−0,555 dB so với −0,147 dB attempt 1 đợt 246; −0,136 dB đợt 245; −0,092 dB đợt 242; −0,069 dB đợt 244) — cùng cơ chế (đồng hồ chậm + cửa sổ bắt sớm trong lúc ramp), biên lớn hơn vì cửa sổ bắt sớm hơn (ct 0,10 s so với 0,19–0,31 s các lần trước). Cửa sổ đầu loại khỏi max phán xét theo (k)-229 — verdict tone/vid không đổi.

### 3.5 LOẠI TRỪ ÁP DỤNG (giữ nguyên lệ các đợt trước)

- **Cửa sổ đầu (pan −1)** loại khỏi max phán xét tone/vid theo (k)-229 (ghi rõ ở §3.4).
- **R1 ramp (kfvol)** là chẩn đoán, không phán xét.
- **Volkey [0,1)** là cửa sổ đầu, loại khỏi max phán xét case A (giới hạn ≤0,30 dB áp cho [1,8)).
- **1 lần chạy pan-q1 attempt 1** hạ xuống cross-check (vi phạm DECODE F-247-P2-1 — xem §3.4.1/§6).
- **Volkey run 1 attempt 1** (giết bởi reboot, không kịp ghi file) KHÔNG dùng — chạy lại sạch làm run 1.
- **P2 không gặp entry hỏng nào** trong đợt này (không có file paths NUL như lệ r228).

#### 3.5.1 Cross-check: pan-q1 attempt 1 bị hạ cấp (F-247-P2-1)

| attempt | thời gian (Z) | bundle | warmup | clock (wav/mp3/sweep/vid) | verdict |
|---|---|---|---|---|---|
| 1 | 02:48:14–02:49:14 | C5Xb7cL3 | 252 | 0,61/0,54/0,55/0,53× | CROSS-CHECK |
| 2 (sạch) | 03:28:28–03:29:15 | C5Xb7cL3 | 358 | 1,00/0,98/1,00/0,99× | **PHÁN XÉT** |

Attempt 1 chạy gần như toàn bộ trong cửa DECODE #1 (marker lên 02:48:26.670Z, 12,6 s sau khi chạy bắt đầu) — dữ liệu cross-check KHÔNG mâu thuẫn với verdict phán xét (attempt 1 chậm 0,53–0,61×, attempt 2 nhanh 0,98–1,00× — chênh lệch gắn với warmup 252 vs 358 frame, xem §4.3). P2 không dùng số cross-check để phán xét.

### 3.6 RENDER ĐỐI CHIẾU 6-SPEC — start_time = 0,0 cả 6 mp4

`render247.mjs` chạy 02:41:48–02:42:12Z (trên boot #205, bundle C5Xb7cL3). ffprobe `probe247-6spec.txt`: start_time = 0,0 cho cả 6 mp4 (clip tại t=0) → cửa sổ render shifted = unshifted; analyzer in cả hai bộ số, khớp nhau. Giá trị RMS render byte-identical đợt 242/243/244/245/246 (md5 khớp từng file — xem §3.1) — render.js fac778ec không đổi, không có drift.

### 3.7 UI — 5/5 × 4 pass (+ 5/5 × 3 pass yên + 5/5 × 1 attempt cross-check)

Mỗi pass c/b/a/d (sạch): MixerPanel mở ✓; Pan track → store 0,5 ✓; label R50 ✓; về 0 ✓; không lỗi console liên quan. **20/20 check.** (Q1/q2/q3 cũng 5/5 mỗi pass — không tính vào 20/20 chính; q1 attempt 1 tainted cũng 5/5 — chỉ ghi nhận.)

### 3.8 INPUT RMS (decodeAudioData, pass a — giống hệt cả 4 pass + q1/q2/q3)

wav/mp3: L/R 0,0442 (−27,09 dBFS); vid: L 0,0441 (−27,11), R 0,0442 (−27,10). Khớp render (−27,11/−27,13 dBFS) trong 0,04 dB — đầu vào không đổi. Cả 7 pass a/b/c/d/q1/q2/q3 cho cùng các giá trị input (JSON ghi giống hệt tới chữ số cuối).

### 3.9 VOLKEY CASE A — 1/2 ĐẠT (run 1: 0,208 dB; run 2: 0,306 dB VƯỢT 0,006 dB — F-247-P2-2 ĐỀ XUẤT)

Render `rvk247` (02:47:34–02:47:48Z, boot #205, bundle C5Xb7cL3): các cửa sổ byte-identical rvk242/243/244/245/246 — [0,1) −28,67/−28,66; [1,2) −33,73/−33,60; [2,3) −34,30/−34,31; [3,4) −28,99/−29,00; [4,5) −28,14/−28,13; [5,6) −30,97/−30,97; [6,7)/[7,8) −33,12/−33,12. **start_time 0,0** (probe247-rvk.json); `rvk247.wav` md5 `e332aa90…` — byte-identical rvk242/243/244/245/246. Analyzer in cả shifted (= unshifted, st=0) và unshifted — khớp nhau, chứng minh quy tắc đã áp dụng.

| run | thời gian (Z) | bundle | frames | wall | ctMax | firstSound | ct 7,0 @wall | clock | max ngoài [0,1) | ô > 0,12 dB | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 03:33:00–03:35:05 | C5Xb7cL3 | 3.812 | 90,07 s | 7,98 | 98,7 ms | 9,68 s | 0,723× | **0,208 dB** ([1,2) L +0,208) | 5/14 | **ĐẠT** |
| 2 | 03:35:09–03:37:08 | Cu9SxG-G | 4.148 | 90,08 s | 7,98 | 120 ms | 12,88 s | 0,543× | **0,306 dB** ([2,3) L −0,306) | 4/14 | **VƯỢT 0,006 dB** |
| 3 (xcheck) | 03:37:35–03:39:27 | Cu9SxG-G | 5.229 | 90,03 s | 7,98 | 73,9 ms | 7,79 s | 0,898× | **0,198 dB** ([1,2) L +0,198) | 3/14 | **ĐẠT** |

Bảng Δ chi tiết run 1/2/3 (preview − render, dB; L/R):

| cửa sổ | run 1 | run 2 | run 3 (xcheck) |
|---|---|---|---|
| [0,1) (loại) | −0,765/−0,775 | −0,593/−0,601 | −0,888/−0,897 |
| [1,2) | **+0,208**/+0,073 | +0,103/−0,035 | **+0,198**/+0,059 |
| [2,3) | −0,175/−0,170 | **−0,306**/−0,300 | −0,186/−0,180 |
| [3,4) | −0,139/−0,131 | −0,019/−0,011 | −0,108/−0,101 |
| [4,5) | +0,080/+0,069 | +0,047/+0,034 | +0,070/+0,056 |
| [5,6) | +0,080/+0,081 | +0,107/+0,107 | +0,016/+0,019 |
| [6,7) | +0,020/+0,020 | +0,027/+0,026 | +0,017/+0,019 |
| [7,8) | −0,016/−0,028 | −0,125/−0,122 | −0,061/−0,057 |

Nhận xét: run 2 vượt **chỉ ở cửa sổ [2,3)** (gain 0,4 — cửa sổ yên nhất, render chỉ −34,30 dBFS, nhạy nhiễu nhất) và chỉ **0,006 dB** (2% trên giới hạn). Run 1 (bundle cũ) 0,208 dB và run 3 (cùng bundle mới Cu9SxG-G, cùng ngày, warmup 361 frame) 0,198 dB đều ĐẠT với biên ≥0,092 dB — **bằng chứng vượt là nhiễu đo, không phải hồi quy do bundle mới** (run 3 là control cùng bundle). Run 2 có firstSound chậm nhất (120 ms) và clock chậm nhất (0,543×) trong 3 run — cùng chữ ký nhiễu khởi động như volkey run 1 đợt 246 (0,252 dB, [0,1) −0,913 dB). **P2 đề xuất F-247-P2-2 (vượt 0,006 dB, 1/2 run phán xét) — parent quyết FINAL** (có đóng F hay ghi nhận là nhiễu đo; P2 không tự phán). Lịch sử case A: 245: 0,156 dB; 246: 0,252/0,162 dB; 247: 0,208/0,306 dB (+ run 3 0,198 dB).

### 3.10 VOLKEY CASE B (kfvol237, P1-237) — ĐẠT CẢ TIÊU CHÍ RIÊNG (run 1: 0,0305 dB; run 2: 0,0406 dB)

Render `kfvol237` (02:47:53–02:48:05Z, boot #205, bundle C5Xb7cL3): wav md5 `ded03b967b058f5ba298a2289065ad74` — **byte-identical P1-237/242/243/244/245/246**. **start_time 0,0** (probe247-kfvol.json); analyzer in shifted (= unshifted) + unshifted render để đối chiếu.

| run | thời gian (Z) | bundle | frames | wall | endCt | ct 7,0 @wall | clock | max \|Δ\| | W1 | verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 03:39:39–03:40:23 | Cu9SxG-G | 505 | 12,37 s | 7,92 | 11,46 s | 0,611× | **0,0305 dB** | −0,0042/−0,0305 | **ĐẠT (cả tiêu chí riêng)** |
| 2 | 03:40:27–03:41:09 | Cu9SxG-G | 464 | 14,48 s | 7,96 | 12,78 s | 0,548× | **0,0406 dB** | −0,0163/−0,0406 | **ĐẠT (cả tiêu chí riêng)** |

Bảng Δ chi tiết (L/R, dB):

| cửa sổ | run 1 | run 2 |
|---|---|---|
| W1 [0,2) | −0,0042/−0,0305 | −0,0163/**−0,0406** |
| W2 | +0,0253/+0,0057 | +0,0250/+0,0092 |
| W3 | +0,0007/+0,0057 | +0,0034/+0,0047 |
| W4 | +0,0075/+0,0057 | +0,0060/+0,0028 |
| W5 | +0,0052/+0,0023 | +0,0051/+0,0067 |
| R1 (chẩn đoán) | +0,3848/+0,1841 | +0,5473/+0,3511 |

W2–W5 khớp P1 trong 0,003 dB cả hai run (như đợt 242/243/244/245/246). **Cả hai run đều ĐẠT tiêu chí riêng ≤0,049 dB của P1** — run 2 biên 0,0084 dB (W1 R −0,0406 dB; đợt 246 run 2 W1 R −0,0433 dB, biên 0,0057 dB). F-243-P2-1 (run 2 đợt 243 W1 R vượt tiêu chí riêng) **KHÔNG lặp lại đợt thứ 4 liên tiếp → F-243-P2-1 VẪN ĐÓNG**. Cả hai run đều chạy trên bundle mới Cu9SxG-G — không hồi quy do bundle mới.

### 3.11 ĐO LẠI KIỂU POSTFIX (round247-p2-postfix) — PARITY 0,0126 dB ĐẠT

Workdir `round247-p2-postfix/` (copy postfix-246, rename 246pf→247pf, `mkdir -p out` trước). **Không có sự cố setup đợt này.**

**Mix flat240/nested240 (03:43:00–03:43:28Z):** PSNR inf cả hai cặp; frame identical (t=0,5 đen; t=2 R253; t=4/6,2 B254; t=7,5 đen); S1/S2 flat↔nested d = 0,0000. **Aligned (đã trừ start_time) flat↔nested max |Δ| = 0,0000 dB** — W1/W2/W3 dLa/dRa đều 0 (wav byte-identical: flat240.wav = nested240.wav = `9247185e…`; mp4 byte-identical `6318429b…`). **start_time = 0,978 cả hai** (đợt 246: flat 0,978 / nested 0,978; đợt 245/244/243: 0,978/0,978; đợt 242: flat 0,0 / nested 0,978).

**Ducking (03:43:31–03:43:43Z):** start_time 0,0 cả hai; M0 −27,092/−27,139 (music alone = input −27,095 ✓); **M1 Δ = −1,2185/−1,2381 dB — identical postfix-241/242/243/244/245/246.** Ducking giữ nguyên chính xác.

**Audiomix 6-spec (03:43:45–03:44:09Z):** cả 6 wav **byte-identical postfix-241** (md5: 921be1f1, 02f78807, 450a043c, 42f8927e, c9943822, d646d1db5); start_time 0,0 cả 6.

**1-clip R-240-1 (03:44:13–03:44:27Z):** `oneclip247pf.mp4` start_time 0,978; wav md5 `1b0e264c…` — **byte-identical oneclip242pf**; tone ~−21,06 dBFS từ 0,00 s tới 5,50 s, tail −31,70 dBFS ở 5,50–5,75 s, im tuyệt đối sau 5,75 s (grid null) — **timing đúng, fix R-240-1 giữ.**

**Preview đa-lá (03:44:30–03:45:05Z):** OFF đã probe từ nested240.mp4 (không hardcode — script `preview247pf.mjs`); warmup 348 frame. **Aligned max |Δ| = 0,0126 dB — ĐẠT (≤0,1 dB)**, tái hiện postfix-241 (0,0138 dB), 242 (0,0128 dB), 243 (0,0120 dB), 244 (0,0148 dB), 245 (0,0130 dB) và 246 (0,0140 dB). Per-window aligned: W1 +0,0058/−0,0107; W2 +0,0109/+0,0047; W3 +0,0126/+0,0102. Misaligned max 2,9152 dB (cùng cơ chế lệch cửa sổ). **Bundle:** preview này chạy trên Cu9SxG-G (dist lúc chạy) — parity vẫn ĐẠT trên bundle mới.

### 3.12 start_time — flat240 GIỮ 0,978 (GIỮ NGUYÊN TỪ 243)

| render | start_time đợt 247 | đợt 246 | đợt 245 | đợt 244 | đợt 243 | đợt 242 | postfix-241 |
|---|---|---|---|---|---|---|---|
| flat240.mp4 | **0,978** | 0,978 | 0,978 | 0,978 | 0,978 | 0,0 | 0,978 |
| nested240.mp4 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 |
| 6-spec (×6) | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 |
| rvk247.mp4 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 |
| kfvol237.mp4 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 |
| duck240/duck240off | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 |
| flat240s/nested240s | 0,0 | 0,0 | — | — | — | — | — |
| oneclip247pf.mp4 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 |

`flat240.mp4` start_time **GIỮ 0,978** đợt này (không lật như 242→243). **Lệ đứng (k)-242 ĐÃ ĐƯỢC ÁP DỤNG KHẮP NƠI đợt này:** mọi phép đo parity đều probe start_time từng render trước khi tính cửa sổ. Parity aligned giữ trong mọi trường hợp (mix 0,0000 dB; preview 0,0126 dB).

## 4. Đồng hồ media + thử nghiệm (A) + ĐÁNH GIÁ NGƯỠNG WARMUP

### 4.1 Đồng hồ pan a–d + q1/q2/q3 (ctMax/totalMs từng case)

| pass | bundle | load1 lúc bắt đầu | warmup frames | wav | mp3 | sweep | vid | verdict (chuẩn (ii)) |
|---|---|---|---|---|---|---|---|---|
| a | C5Xb7cL3 | không đo ngay trước | 317 | 0,84× | 0,85× | 0,80× | 0,67× | — (không phải pass yên) |
| b | C5Xb7cL3 | không đo ngay trước | 252 | 0,82× | 0,68× | 0,64× | 0,59× | — |
| c | C5Xb7cL3 | không đo ngay trước | 248 | 0,63× | 0,66× | 0,67× | 0,61× | — |
| d | C5Xb7cL3 | không đo ngay trước | 276 | 0,81× | 0,55× | 0,73× | 0,50× | — |
| q1 att1 (TAINTED) | C5Xb7cL3 | **2,42 (yên theo load)** | 252 | 0,61× | 0,54× | 0,55× | 0,53× | CROSS-CHECK |
| q1 att2 (sạch) | C5Xb7cL3 | **1,40 (yên)** | **358** | **1,00×** | **0,98×** | **1,00×** | **0,99×** | **YÊN — 4/4 ĐẠT** |
| q2 | C5Xb7cL3 | **1,50 (yên theo load)** | 227 | 0,62× | 0,58× | 0,50× | 0,53× | KHÔNG yên (warmup < 300) |
| q3 | Cu9SxG-G | **~1,76 (yên)** | **348** | 0,86× | 0,86× | **1,00×** | **1,00×** | **YÊN — 2/4 (THEO DÕI)** |

Chi tiết (ctMax / totalMs / frames): a wav 5,04/6,02/329; mp3 5,09/6,00/316; sweep 5,83/7,33/353; vid 3,39/5,06/207. b wav 4,93/6,02/317; mp3 4,10/6,01/283; sweep 4,70/7,38/326; vid 2,97/5,01/210. c wav 3,80/6,08/265; mp3 3,98/6,00/276; sweep 4,90/7,32/311; vid 3,07/5,01/206. d wav 4,85/6,01/290; mp3 3,31/6,04/210; sweep 5,36/7,33/329; vid 2,49/5,01/165. q1 att1 wav 3,65/6,02/234; mp3 3,25/6,06/228; sweep 4,07/7,40/275; vid 2,65/5,04/198. q1 att2 wav 5,98/5,99/359; mp3 5,86/5,99/354; sweep 7,33/7,31/440; vid 4,96/4,99/299. q2 wav 3,79/6,07/239; mp3 3,50/6,00/228; sweep 3,72/7,40/250; vid 2,67/5,00/165. q3 wav 5,15/5,99/303; mp3 5,21/6,05/318; sweep 7,29/7,31/438; vid 4,97/4,99/300. **Lưu ý về load1 pass a–d:** P2 đợt này chỉ đo load1 ngay trước khi chạy ở q1/q2/q3 (là các pass phán xét đồng hồ); load1 pass a–d ghi theo số đo gần nhất trước/sau mỗi pass (kèm mốc giờ) — KHÔNG phải số "lúc bắt đầu" chính xác từng giây. Các số này chỉ làm context, không ảnh hưởng verdict đồng hồ (phán trên q1/q2/q3). Công thức ctMax/totalMs tái hiện CHÍNH XÁC bảng đồng hồ đợt 246 — phương pháp đo không đổi, số đợt này là chậm thật.

**Verdict đồng hồ đợt 247 = THEO DÕI (1/2 pass yên đạt 4/4):** q1 sạch 4/4 ĐẠT; q3 2/4 (wav/mp3 0,86× — chỉ dưới 0,90× một khoảng 0,04). Lần đầu tiên kể từ khi chuẩn (ii) được chấp nhận, đợt có đủ 2 pass yên để phán (đợt 246 chỉ có 1 → KHÔNG PHÁN XÉT).

**4/16 case ≥0,90× ở pass a–d** (a 0 + b 0 + c 0 + d 0 — không case nào ≥0,90× trong 4 pass thường) — tệ hơn đợt 246 (4/16) về mặt này nhưng q1/q3 yên cho 6/8 case ≥0,90×. Đồng hồ volkey/kfvol (ct 7,0 @wall): volkey run 1 0,723× / run 2 0,543× / run 3 0,898× (đợt 246: 0,585/0,680×); kfvol run 1 0,611× / run 2 0,548× (đợt 246: 0,508/0,631×).

**Chẩn đoán — nghẽn CPU do tải song song, không phải lỗi đồng hồ media của sản phẩm (4 bằng chứng, như đợt 244/245/246):**
1. **Số frame rAF sụp theo từng lúc:** warmup 227–358 frame/6 s (đợt 246 khỏe: ~360; đợt 245: 169–356); sweep pass c chỉ 311 frame so với 440 frame q1 sạch; volkey run 2 chỉ 4.148 frame/90 s so với 5.229 frame của run 3 (cùng bundle mới, cùng ngày). Renderer bị bóp nhịp vẽ — dấu hiệu thiếu CPU, không phải media clock sai.
2. **Chậm không đều, theo tải từng lúc — và KHÔNG tương quan với load1:** q1 sạch đạt 0,98–1,00× trong khi q2 chạy lúc load1 1,50 (yên hơn) chỉ 0,50–0,62×; pass a warmup 317 frame chỉ 0,67–0,85× trong khi q3 warmup 348 frame đạt 0,86–1,00×. Một lỗi đồng hồ hệ thống sẽ chậm đều mọi case và tương quan với load.
3. **Đợt này 11–12 luồng chạy song song** (p1, p3, p4, t01, t2, t4, t5, t56, t7, t8, t9 + T10) trên cell 1,5 CPU chia sẻ — mỗi luồng mở Chromium/vite riêng. Load1 dao động 0,18–15,47 trong đợt.
4. **Parity vẫn đạt ở các case chậm:** kfvol clock 0,548–0,611× nhưng parity case B max chỉ 0,0305–0,0406 dB; volkey A run 2 clock 0,543× nhưng run 3 clock 0,898× cùng bundle cho 0,198 dB; tone/vid parity không đổi. Đồng hồ chậm làm méo thời gian phát, không làm sai biên độ — đúng chữ ký của nghẽn tài nguyên ngoài, không phải lỗi engine.

### 4.2 Thử nghiệm (A) — CƠ CHẾ ĐẠT; ĐỒNG HỒ THEO DÕI; (A) GIỮ LÀM LỆ ĐỨNG

- **Cơ chế: ĐẠT — P3 KHÔNG mở DECODE trong slot 02:35:51–02:45:51Z.** Marker `DECODE-MEASURING` đầu tiên xuất hiện **02:48:26.670Z** (stat mtime chính xác tới ms), tức sau slot 2m35s; cùng lúc P3 driver-247.log ghi "02:48:26 MARKER DECODE-MEASURING DAT (driver-247 bat dau...)". P2 kiểm marker liên tục trong slot: gate sạch 02:41:44Z, 02:41:48Z, 02:42:12Z, 02:42:17Z, 02:42:26Z, 02:42:27Z, 02:42:30Z, 02:43:31Z, 02:43:38Z, 02:44:39Z, 02:44:46Z, 02:45:49Z (không marker). Verdict cơ chế thuộc về P3/T10 (P3 xác nhận marker đầu tiên của mình); P2 chỉ ghi nhận mốc quan sát được.
- **4 lần nặng chạm slot (đợt này CÓ lần nặng trong slot — như đợt 246):** render 6-spec 02:41:48–02:42:12Z + pan-c 02:42:30–02:43:31Z + pan-b 02:43:38–02:44:39Z + pan-a 02:44:46–02:45:49Z đều trong slot; cả 4 lần hoàn thành sạch.
- **Đồng hồ: THEO DÕI** — xem §4.3. → **(A) KHÔNG đạt cả hai tiêu chí đợt này** (đợt 243 đạt cả hai lần đầu; đợt 244/245 cơ chế đạt, đồng hồ FAIL/KHÔNG PHÁN; đợt 246 cơ chế đạt, đồng hồ KHÔNG PHÁN XÉT). **(A) GIỮ làm lệ đứng cho tới khi parent quyết** — P2 không tự chốt (A).

### 4.3 ĐÁNH GIÁ NGƯỠNG WARMUP — ĐỀ XUẤT GIỮ ≥ 300 (KHÔNG HẠ ≥ 290)

**Áp dụng đợt 247 (chuẩn (ii): yên = load1 ≤ 3,0 VÀ warmup ≥ 300/6 s):** q1 att2 load1 **1,40** + warmup **358** → **yên**, 4/4 case ≥0,90× (1,00/0,98/1,00/0,99×) — ĐẠT. q2 load1 **1,50** + warmup **227** → **KHÔNG yên** (trượt warmup) — loại, không tính vào verdict. q3 load1 **~1,76** + warmup **348** → **yên**, 2/4 case ≥0,90× (0,86/0,86/1,00/1,00×) — KHÔNG đạt 4/4. Đủ 2 pass yên → verdict **THEO DÕI** (1/2 pass yên đạt).

**Bảng bằng chứng warmup frames → số case ≥0,90× (đợt 246 + 247, mọi pass):**

| warmup frames | pass | load1 lúc bắt đầu | case ≥0,90× | clock (wav/mp3/sweep/vid) |
|---|---|---|---|---|
| 183 | 246-q2 | 2,32 | 0/4 | 0,47/0,48/0,48/0,44× |
| 206 | 246-q1 | 3,83 (KHÔNG yên) | 0/4 | 0,58/0,58/0,52/0,48× |
| 227 | 247-q2 | 1,50 | 0/4 | 0,62/0,58/0,50/0,53× |
| 248 | 247-c | không đo | 0/4 | 0,63/0,66/0,67/0,61× |
| 252 | 247-b / 247-q1-att1 | không đo / 2,42 | 0/4, 0/4 | 0,82/0,68/0,64/0,59×; 0,61/0,54/0,55/0,53× |
| 276 | 247-d | không đo | 0/4 | 0,81/0,55/0,73/0,50× |
| 294 | **246-b** | ~2,7 | **3/4** | 0,99/0,99/0,99/0,87× |
| 317 | 247-a | không đo | 0/4 | 0,84/0,85/0,80/0,67× |
| 348 | 247-q3 | ~1,76 | 2/4 | 0,86/0,86/1,00/1,00× |
| 358 | 247-q1-att2 | 1,40 | **4/4** | 1,00/0,98/1,00/0,99× |

**Đánh giá — P2 đề xuất GIỮ ≥ 300, với 3 lý do:**
1. **Điểm dữ liệu duy nhất ủng hộ ≥ 290 là 246-b (294 frame → 3/4)** — nhưng điểm này bị phản bác trực tiếp bởi **247-a (317 frame → 0/4)**: warmup CAO HƠN mà đồng hồ TỆ HƠN. Warmup frames không phải ngưỡng sắc — hạ 300 → 290 chỉ đổi ranh giới dựa trên 1 điểm dữ liệu, trong khi điểm đối chứng cho thấy ranh giới đó không có ý nghĩa phân biệt.
2. **Ngưỡng ≥ 300 vẫn chọn được các pass CÓ THỂ nhanh:** cả hai pass yên đợt này (358, 348 frame) đều có ít nhất 2/4 case ≥0,90×, và q1 đạt 4/4 — trong khi KHÔNG pass nào dưới 300 frame đạt quá 0/4 ngoài 246-b. Ngưỡng hiện tại đã làm đúng việc của nó (lọc ra các pass nhanh tiềm năng); vấn đề còn lại là q3 chỉ 2/4 — đó là biến thiên đo, không phải lỗi ngưỡng.
3. **Đổi ngưỡng không đổi verdict đợt này:** dưới cả ≥ 300 lẫn ≥ 290, các pass yên đợt này vẫn là q1 + q3 (q2 227 frame trượt cả hai ngưỡng) → verdict vẫn THEO DÕI. Không có lợi ích thực tế nào từ việc hạ ngưỡng đợt này.
- **Lưu ý thêm:** q3 chạy trên bundle mới Cu9SxG-G, q1 trên bundle cũ C5Xb7cL3 — q3 wav/mp3 0,86× so với q1 0,98–1,00× có thể là biến thiên đo (sweep/vid q3 vẫn 1,00× — đồng hồ KHÔNG chậm đều), không đủ bằng chứng để kết luận bundle mới chậm hơn. Theo dõi đợt 248.
- **P2 không tự quyết ngưỡng** — parent quyết FINAL ở §14.2-247.

## 5. Baseline cuối đợt + kiểm chứng độc lập (tsc / vite build / unit)

Baseline cuối đợt (03:51:01Z, md5): `audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `audioEngine.ts` fb510482, `nestedPreview.ts` 43d6930f, `store.ts` 9be646e9, `nestUtils.ts` b5d264f4 — KHÔNG ĐỔI so với đầu đợt và so với đợt 246. **Thay đổi trong đợt thuộc luồng khác:** dist rebuild ~03:35Z → Cu9SxG-G 80d1006f (1.795.844 B); rebuild lại 03:37:12Z cho **cùng file**; P2 build lại 03:46:27–03:46:53Z cho **byte-identical 80d1006f** (xem §1). Source P2 theo dõi không đổi — bundle mới chỉ là build từ source có thay đổi của luồng khác (chưa rõ file nào — P2 không suy đoán).

- **tsc: exit 0, 0 lỗi** — `npx tsc --noEmit -p apps/web/tsconfig.json` (03:45:16–03:46:22Z).
- **vite build: PASS** — `npx vite build` từ `apps/web` 03:46:27–03:46:53Z, built 22,63 s, exit 0; dist thành `index-Cu9SxG-G.js` **80d1006f — byte-identical bản build ~03:35Z/03:37:12Z của luồng khác** (xem §1). Cảnh báo chunk >500 kB (đã có từ trước, không mới). Mọi phép đo của P2 đều đã xong trước 03:45:05Z trên bundle đã load (pan a/b/c/d + q1/q2 trên C5Xb7cL3; volkey run 2/3 + kfvol + q3 + preview-pf trên Cu9SxG-G — xem §1/§3/§4).
- **Unit test `audioEngine212P2.test.ts`: 22 nhóm assert đều in ✓ PASS trong stdout + dòng "22 nhóm assert PASS (audioEngine212P2 + 213 balance)", NHƯNG vitest 5.1.2 thoát 1** — "Error: No test suite found in file …" (0 test) vì file không chứa `test()`/`it()` nào (assert chạy ở import time). **KHÔNG ghi "22/22 vitest PASS"** — chỉ ghi: 22 nhóm assert PASS trong output; vitest thoát 1 vì thiếu test suite (F-242-P2-3 GIỮ, theo (l)-242).
- **P2 không sửa code repo nào.**

## 6. Giới hạn, nợ và các F

- **F-247-P2-1 (MỚI — P2 TỰ BÁO): VI PHẠM GATE — 1 lần chạy pan-q1 attempt 1 lọt cửa DECODE.** Attempt 1 chạy 02:48:14–02:49:14Z; marker DECODE #1 (P3 driver-247) lên **02:48:26.670Z**, tức 12,6 s sau khi chạy bắt đầu (gate sạch 02:48:11Z); watcher bắt cờ đầu tiên **02:48:27.880Z** (log `/tmp/round247-p2/watch-pan-q1.log` — 24 dòng FLAG-HIEN, 02:48:27–02:49:15Z, đã copy vào workdir `watch-pan-q1.log`). Lần ghi lọt cửa: `pan247q1-results.json` mtime 02:49:14Z (cuối run). **Lần chạy hạ xuống cross-check** (tiền lệ F-242-P2-1/F-245-P2-2/F-246-P2-1); q1 phán xét là attempt 2 chạy sạch 03:28:28–03:29:15Z sau GO 03:28:20Z (gate sạch cả hai đầu, 0 watcher flag — không có file `watch-pan-q1b.log`). **Lỗ hổng thiết kế VẪN TỒN TẠI:** watcher chỉ GHI LOG khi có cờ, không kill run đang chạy — P2 chỉ phát hiện cờ khi run đã xong (đọc log sau). Đề xuất (nhắc lại từ F-245-P2-2/F-246-P2-1): `run-heavy*.sh` nên kill heavy command khi watcher thấy cờ (hoặc P2 poll log watcher trong lúc run dài). **Nợ thêm:** P3 mở 2 cửa DECODE trong đợt với khoảng trống giữa các cửa chỉ ~5 s (#1 kết thúc ~02:51:45Z → #2 lên 02:51:56.933Z) — một lần chạy 60 s gần như không có cửa yên để chen vào; P2 phải chờ GO 03:28:20Z (36 phút sau cửa #2 mở) mới chạy sạch được q1. Cần cơ chế phối hợp lịch đo giữa các luồng (T10/parent quyết).
- **F-247-P2-2 (MỚI — P2 ĐỀ XUẤT, parent quyết): VOLKEY A RUN 2 VƯỢT 0,006 dB** (max 0,306 dB > tiêu chí ≤0,30 dB; chỉ ở cửa sổ [2,3); run 1 0,208 dB ĐẠT + run 3 cross-check 0,198 dB ĐẠT, cùng bundle mới cho thấy vượt là nhiễu đo — xem §3.9). Parent quyết FINAL: đóng F như nhiễu đo hay ghi nhận là vượt.
- **F-247-P2-1 đợt 246 KHÔNG lặp lại về mặt số lần chạy:** đợt 246 có 3 lần chạy liên tiếp lọt cửa; đợt này chỉ 1 lần (q1 attempt 1) — nhưng mẫu vi phạm TÁI DIỄN ở dạng mới (lần chạy phán xét đồng hồ, không phải pan-b). Cả hai F đều chung gốc: watcher không kill run + P3 mở cửa không báo trước.
- **F-243-P2-1 VẪN ĐÓNG:** kfvol W1 R vượt tiêu chí riêng đợt 243 KHÔNG lặp lại đợt thứ 4 liên tiếp — đợt này cả hai run đều ≤0,0406 dB (dưới tiêu chí riêng 0,049 dB). Parent đã đóng ở (i)-244; P2 xác nhận không mở lại (run 2 biên 0,0084 dB — theo dõi, chưa đủ mở lại F).
- **F-242-P2-3 GIỮ:** unit test không có test suite — vitest thoát 1 dù 22 nhóm assert PASS (xem §5). Không phải lỗi code; cần luồng sở hữu file quyết định có bọc assert thành `test()` hay không.
- **F-227-P2-2 ĐÃ ĐÓNG đợt 243** (parent quyết) — đồng hồ đợt này THEO DÕI (1/2 pass yên đạt 4/4), không mở lại F (theo dõi bằng chuẩn (ii) §4.3 + đề xuất giữ ngưỡng warmup ≥ 300).
- **Nợ đứng:** (1) start_time mp4 không ổn định giữa các lần render (§3.12) — lệ probe-từng-render đã ghi và đã áp dụng; (2) đồng hồ media dưới tải song song (chuẩn (ii) §4.3, chờ parent quyết ngưỡng warmup — P2 đề xuất GIỮ ≥ 300); (3) `run-heavy*.sh` watcher không kill run khi có cờ (xem F-247-P2-1); (4) `test:unit` root không chạy vitest — luồng sở hữu quyết; (5) volkey run 2 biên vượt 0,006 dB + kfvol run 2 W1 R biên mỏng (0,0084 dB) — theo dõi đợt 248, chưa đủ mở F mới ngoài F-247-P2-2; (6) P3 mở cửa DECODE dày (2 cửa/đợt, khoảng trống ~5 s) — cần phối hợp lịch đo (xem F-247-P2-1); (7) cửa sổ đầu vid outlier −0,555 dB (pass d) — chuỗi 4/4 sạch đứt lại, theo dõi đợt 248.
- **Nợ ĐÃ ĐÓNG đợt này:** (không có nợ cũ nào đóng thêm; các nợ (a)–(e) đợt 246 vẫn đóng).
- **W1: 0 cửa** trong thời gian P2 làm việc (không có marker W1-ACTIVE nào xuất hiện; gate kiểm liên tục sạch). **DECODE: 2 cửa** (P3: #1 02:48:26–~02:51:45Z; #2 02:51:56–~03:28:05Z; P2 chờ GO rồi mới đo tiếp — xem §7). **KHÔNG push. KHÔNG binary trong batch.**

### 6.1 Ảnh hưởng của reboot #205→#206 (03:31:10Z) — điều phối yêu cầu ghi rõ

- **Reboot: #205→#206 lúc 03:31:10Z khung btime** (`/proc/stat` btime **1796614270**; `boot_id` **1f81f691-e3f3-48cb-97a1-e729009265dd**; `uptime -s` = **2026-12-07 03:31:10** — P2 xác minh trực tiếp 03:32:46Z, KHỚP driver-247.log của P3 ghi boot mới). **Lần thứ 25 liên tiếp** không lên kế hoạch (đợt 246: #204→#205 lần 24). #205 sống **13.549 s** (1796614270 − 1796600721).
- **Volkey run 1 attempt 1 BỊ GIẾT GIỮA CHỪNG:** chạy ~03:30:40–03:31:10Z (bắt đầu trước reboot ~30 s), KHÔNG kịp ghi file `volkey247-preview.json` (file không tồn tại sau reboot). P2 **chạy lại sạch 03:33:00–03:35:05Z trên boot #206** (đủ dữ liệu, 5/5 UI ngầm — script volkey không có check UI; kết quả 0,208 dB). Lần chạy lại được ghi rõ trong LIMITS để T10/parent khỏi nhầm "volkey run 1" với attempt bị giết.
- **/tmp bị xóa bởi reboot** (watcher log pre-reboot: chỉ file `watch-pan-q1.log` tồn tại (= có cờ — F-247-P2-1); P2 đã copy file này vào workdir lúc 03:28:27Z, SAU GO 03:28:20Z và TRƯỚC reboot 03:31:10Z — nên bằng chứng cờ còn nguyên vẹn; các watcher log khác không tạo file nào = 0 cờ). **P2 tạo lại `/tmp/round247-p2/` lúc 03:33:00Z, NGAY sau khi phát hiện reboot** — trước mọi run nặng sau reboot (giống đợt 245/246: tạo lại ngay sau GO). Các watcher log sau reboot: không file nào tồn tại (= 0 cờ).
- **Verdict đã đo xong trên #205 (render 6-spec + pan a/b/c/d + q1-att1 + q2 + render rvk/kfvol) KHÔNG viết lại** — dữ liệu thu xong trước reboot, JSON nguyên vẹn trong hidden_files, render byte-identical đợt 242/243/244/245/246.
- **DECODE window của P3 straddled reboot? KHÔNG** — cửa DECODE #2 mở 02:51:56Z và đóng ~03:28:05Z, TRƯỚC reboot 03:31:10Z; không có cửa nào straddle reboot đợt này (giống đợt 246, khác đợt 245).

## 7. Gate log đầy đủ (7 marker: 3 W1 + 4 DECODE)

Sạch trước/sau mọi lần chạy nặng và mọi lần ghi file, TRỪ vi phạm F-247-P2-1 ở 1 lần chạy pan-q1 attempt 1; KHÔNG có cửa W1 nào; DECODE lên 2 lần (P3: #1 02:48:26–~02:51:45Z; #2 02:51:56–~03:28:05Z), P2 chờ GO rồi mới đo tiếp:

- 02:41:44Z sạch (baseline) · 02:41:48Z sạch → render 6-spec → 02:42:12Z sạch · 02:42:17Z sạch → probe 6-spec → 02:42:27Z sạch · 02:42:30Z sạch → pan-c → 02:43:31Z sạch · 02:43:38Z sạch → pan-b → 02:44:39Z sạch · 02:44:46Z sạch → pan-a → 02:45:49Z sạch · 02:46:00Z sạch → pan-d → 02:46:56Z sạch · 02:47:00Z sạch → analyze/max/warmup → 02:47:34Z sạch → render-vk → 02:47:48Z sạch · 02:47:53Z sạch → render-kfvol → 02:48:05Z sạch · 02:48:11Z sạch → pan-q1 attempt 1 → **DECODE-MEASURING lên 02:48:26.670Z GIỮA RUN** (watcher bắt 02:48:27.880Z) → run kết thúc 02:49:14Z, **1 lần ghi lọt cửa (F-247-P2-1)** → gate 02:49:17Z **ĐỎ** (DECODE HIỆN, dừng mọi việc) · kiểm 02:49:32Z/02:49:38Z/02:49:43Z/02:50:10Z DECODE HIỆN (chờ; P3 DECODE #1 02:48:26–~02:51:45Z) · **GO 02:51:51Z** (chờ 105 s) · 02:51:56Z gate **ĐỎ LẠI** (DECODE #2 lên 02:51:56.933Z, 5 s sau GO — P2 KHÔNG ghi gì trong khe này, chuỗi `&&` dừng ở gate-check đầu) · chờ dài (poll 15 s/lần, 02:52:01–03:12:02Z không GO; poll tiếp 03:12:06–03:28:20Z) · **GO 03:28:20Z** (DECODE #2 xong — P3 driver log: long att1 02:57:14, normal-a 03:06:55, normal-b 03:14:32, normal-c 03:19:43) · 03:28:27Z sạch ×2 → housekeeping (copy watcher log + rename q1 → crosscheck) → pan-q1 attempt 2 (sạch) → 03:29:15Z sạch · 03:29:21Z sạch → pan-q2 → 03:30:29Z sạch · 03:30:34Z sạch → **reboot #205→#206 03:31:10Z khung btime** (giữa hai lần kiểm; volkey run 1 attempt 1 BỊ GIẾT — không kịp ghi file, xem §6.1/§9) · 03:32:11Z sạch (phát hiện reboot, tạo lại /tmp/round247-p2 03:33:00Z) · 03:33:00Z sạch → volkey run 1 → 03:35:05Z sạch · 03:35:09Z sạch → volkey run 2 → 03:37:08Z sạch · 03:37:11Z sạch → analyze volkey run 2 → 03:37:14Z sạch · 03:37:23Z sạch → analyze volkey run 1 → 03:37:24Z sạch · 03:37:35Z sạch → volkey run 3 (xcheck) → 03:39:27Z sạch · 03:39:30Z sạch → analyze volkey run 3 → 03:39:32Z sạch · 03:39:37Z sạch → kfvol run 1 → 03:40:23Z sạch · 03:40:26Z sạch → kfvol run 2 → 03:41:09Z sạch · 03:41:16Z sạch → analyze kfvol → 03:41:19Z sạch · 03:41:52Z sạch → pan-q3 → 03:42:43Z sạch · 03:42:45Z sạch → postfix setup → 03:43:00Z sạch → mix-pf → 03:43:28Z sạch · 03:43:31Z sạch → duck-pf → 03:43:43Z sạch · 03:43:45Z sạch → audiomix-pf → 03:44:09Z sạch · 03:44:13Z sạch → 1-clip-pf → 03:44:27Z sạch · 03:44:30Z sạch → preview-pf → 03:45:05Z sạch · 03:45:16Z sạch (tsc) · 03:46:22Z sạch · 03:46:27Z sạch (vite build) · 03:46:53Z sạch · 03:46:57Z sạch (unit) · 03:47:33Z sạch · LIMITS chunk 1/2/3/4/5: 03:49:14Z, 03:49:37Z, 03:50:02Z, 03:50:27Z, 03:51:01Z đều sạch.
- Watcher log: **chỉ 1 file pan-q1 tồn tại** (`watch-pan-q1.log` 24 dòng FLAG-HIEN 02:48:27–02:49:15Z — F-247-P2-1, đã copy vào workdir); mọi watcher khác không tạo file nào (= 0 cờ trong các run đó). Log watcher pre-reboot ngoài file pan-q1 đã mất cùng /tmp khi reboot xóa (xem §6.1); các watcher sau reboot cũng không tạo file nào (= 0 cờ).
- **W1: 0 cửa. DECODE: 2 cửa (P3: #1 02:48:26–~02:51:45Z; #2 02:51:56–~03:28:05Z). Khoảng trống giữa các cửa: ~5 s (#1→#2).** P3 mở DECODE lần đầu 02:48:26.670Z — sau slot (A) 2m35s.

## 8. File / bằng chứng

- LIMITS này: `docs/PHASE9_ROUND247_P2_LIMITS.md` (+ `.done` 0 byte sau gate sạch cuối).
- Workdir: `workspace/goals/capcut-clone-video-editor/hidden_files/round247-p2/` — script: `pan247.mjs`, `render247.mjs`, `render247-vk.mjs`, `render247-kfvol-xcheck.mjs`, `volkey247.mjs`, `volkey247-gains.ts/.json`, `kfvol247-xcheck.mjs`, `kfvol247-xcheck-analyze.py`, `kfvol247-xcheck-analyze-run1.py`, `analyze247.py`, `max247.py`, `warmup247.py`, `gate247.sh`, `watch-flag247.sh`, `run-heavy247.sh`, `probe247.py`, `rms247.py`, `volkey247-analyze.py`; kết quả JSON: `pan247a/b/c/d/q1/q2/q3-results.json`, `pan247q1-results-crosscheck.json` (attempt 1), `render247-results.json`, `render247-vk-results.json`, `render247-kfvol-xcheck-results.json`, `volkey247-preview-run1/2/3.json`, `volkey247-preview.json` (= run2), `kfvol247-xcheck-results-run1/2.json`, `kfvol247-xcheck-results.json` (= run2); phân tích: `analyze247-results.txt`, `max247-results.txt`, `warmup247-results.txt`, `volkey247-analyze-results.txt`; probe: `probe247-6spec.txt`, `probe247-rvk.json`, `probe247-kfvol.json`; watcher: `watch-pan-q1.log`; `media/`, `out/` (mp4/wav render).
- Workdir postfix: `workspace/goals/capcut-clone-video-editor/hidden_files/round247-p2-postfix/` — `measure247pf-ab-results.json`, `render247pf-duck-results.json`, `render247pf-results.json`, `render247pf-1clip-results.json`, `preview247pf-results.json`, `out/` (flat240/nested240/duck240/oneclip247pf mp4+wav).
- Tham chiếu: `docs/PHASE9_ROUND246_LIMITS.md` (115.686 B / `6da42b56`, parent đóng, ĐỢT SẠCH #29, 17 bullet (a)–(q), (q) parent-246 = 27), `docs/PHASE9_ROUND246_P2_LIMITS.md`.
- Log watcher/unit/tsc/build: `/tmp/round247-p2/unit247.log`, `/tmp/round247-p2/unit247b.log`, `/tmp/round247-p2/watch-*.log` (watcher log pan-q1 đã copy vào workdir; các watcher khác không tạo file nào = 0 cờ).

## 9. Phụ lục reboot #205→#206 (03:31:10Z) — ghi theo thông báo điều phối

**Xác minh trực tiếp (03:32:46Z):** `/proc/stat` btime **1796614270**; `boot_id` **1f81f691-e3f3-48cb-97a1-e729009265dd**; `uptime -s` = **2026-12-07 03:31:10** — KHỚP với driver-247.log của P3 (boot mới). Boot hiện tại vẫn #206 lúc kiểm (03:51:01Z). #205 sống **13.549 s** (1796614270 − 1796600721). Reboot KHÔNG lên kế hoạch, **lần thứ 25 liên tiếp**.

### 9.1 Từng phép đo — xong trước reboot hay chết theo reboot

| Phép đo | Thời gian (giờ tường) | Boot | Kết quả |
|---|---|---|---|
| Render 6-spec (tone/vid đối chiếu) | 02:41:48–02:42:12Z | #205 | **Xong trước reboot** — 6 mp4 byte-identical đợt 242/243/244/245/246 |
| Pan c / b / a / d (tone/vid/sweep/UI) | 02:42:30–02:46:56Z | #205 | **Xong trước reboot** |
| Render rvk247 + kfvol237 | 02:47:34–02:48:05Z | #205 | **Xong trước reboot** — wav byte-identical các đợt trước |
| Pan-q1 attempt 1 (TAINTED) | 02:48:14–02:49:14Z | #205 | **Xong trước reboot** — nhưng lọt cửa DECODE (F-247-P2-1, cross-check) |
| Pan-q1 attempt 2 (sạch) | 03:28:28–03:29:15Z | #205 | **Xong trước reboot** — phán xét, 4/4 case ≥0,90× |
| Pan-q2 | 03:29:28–03:30:29Z | #205 | **Xong trước reboot** — warmup 227, không yên |
| Volkey run 1 attempt 1 | ~03:30:40–03:31:10Z | #205→#206 | **CHẾT theo reboot** — không kịp ghi file; chạy lại sạch 03:33:00Z trên #206 |
| Volkey run 1/2/3, kfvol run 1/2, q3, postfix, tsc/build/unit | 03:33:00–03:47:46Z | #206 | **Xong sau reboot** |

### 9.2 Đối chiếu P3

- P3-247 mở DECODE lần đầu 02:48:26.670Z (sau slot (A) 2m35s) — cơ chế (A) ĐẠT (xem §4.2).
- P3 driver-247 chạy trên boot #205 (`27c587da-…`, log 02:51:56Z) — KHỚP boot P2 xác minh trực tiếp lúc mở đợt.
- Không có cửa DECODE nào straddle reboot đợt này (khác đợt 245).
