# PHASE9_ROUND248_P2_LIMITS.md — P2-248: Tone/volkey/đồng hồ media dưới NGƯỠNG 0,055 dB + chuẩn đồng hồ (ii) (Editing Core)

**Đợt:** 248 = đợt thứ 56 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — P2 đo lại tone/volkey/đồng hồ media dưới ngưỡng tone 0,055 dB + chuẩn đo đồng hồ (ii) (parent CHẤP NHẬN ở §14.2-245 (k) + §14.2-246, GIỮ warmup ≥300 ở §14.2-247 (k)). Mở lượt cron 12:35:51 +07 07/12/2026 (05:35:51Z) trên boot #207; **reboot #206→#207 lúc 05:26:19Z, 9m32s TRƯỚC khi mở đợt, lần thứ 26 liên tiếp** (btime 1796621179, boot_id `e6adf81d-9fc8-4968-81e2-56c09a163c93` — P2 xác minh trực tiếp qua `/proc/stat` + `uptime -s` + `boot_id`); không mất dữ liệu phán xét nào (reboot xảy ra trước khi P2 chạy phép đo đầu tiên). Hạn cờ 07:35Z, hạn cứng 08:35:51Z 07/12/2026 (15:35:51 +07).
**Boot (NHÃN ĐÃ KIỂM KỸ theo đính chính (n)-246):** mở trên #207 (btime 1796621179 = 05:26:19Z 07/12, boot_id `e6adf81d-9fc8-4968-81e2-56c09a163c93` — KHỚP brief; #206 sống 6.909 s, chết 05:26:19Z). Đồng hồ tường chạy đúng khung epoch/btime đợt này.
**Nguồn quyết (parent, §14.2-247 — ĐỌC TRỰC TIẾP):** aggregate-247 67.431 B / `3014ee52` (parent đóng lượt 11:50 +07 07/12, ĐỢT SẠCH #30, (q) parent-247 = 29). Parent (k)-247: **GIỮ warmup ≥300 (KHÔNG hạ ≥290)**; đồng hồ WATCH (1/2 quiet pass 4/4); (A) GIỮ; F-243-P2-1 VẪN ĐÓNG (đợt thứ 4 liên tiếp); F-247-P2-2 parent QUYẾT **GHI F** (volkey A run 2 0,306 dB vượt — vượt là số đo thật, ghi kèm chú thích nhiễu đo); vid outlier cửa sổ đầu pass d −0,555 dB — chuỗi "4/4 sạch cửa sổ đầu (vid)" ĐỨT LẠI ở 247. **KHÔNG dùng MEMORY.md / AGENTS.md / `muse.db` làm nguồn quyết.**

## 0. Verdict: TONE 0/56 ĐẠT — VID 0/28 ĐẠT — VOLKEY A 2/4 ĐẠT (RUN 2 + RUN 3 VƯỢT) — VOLKEY B ĐẠT — ĐỒNG HỒ THEO DÕI (1/2 PASS YÊN 4/4) — CỬA SỔ ĐẦU VID SẠCH LẠI 4/4

- **TONE: 0/56 VƯỢT — max đúng 0,047372 dB** (pass c, mp3 −0,5 R +0,047372 — dưới ngưỡng 0,055 dB với biên 0,007628 dB). Per-pass max: a 0,045674 / b 0,045400 / c 0,047372 / d 0,046721. **Chuỗi 0/56: 2 → 3 — ĐỢT SẠCH THỨ 3 LIÊN TIẾP.** Đồng thời 0/56 cả dưới ngưỡng cũ 0,049 dB (đợt thứ 2 liên tiếp sạch cả dưới ngưỡng cũ). Render 6-spec **byte-identical đợt 242/243/244/245/246/247** (md5 cả 6 mp4 khớp).
- **VID: 0/28 ĐẠT — max đúng 0,062638 dB** (pass c, −0,5 R +0,062638). Per-pass max: a 0,029238 / b 0,043373 / c 0,062638 / d 0,048393. Max vid thấp hơn đợt 247 (0,079108 dB).
- **CỬA SỔ ĐẦU VID: SẠCH LẠI 4/4** (L: a +0,018321 / b −0,019570 / c +0,005962 / d −0,013550 dB; max |Δ| 0,019570 dB) — **chuỗi "4/4 sạch cửa sổ đầu (vid)" SẠCH LẠI** sau khi đứt ở 247 (pass d −0,555 dB). Cửa sổ đầu tone cũng sạch 4/4 (wav max 0,020612 dB; mp3 max 0,025352 dB).
- **VOLKEY CASE A: 2/4 ĐẠT — run 1: 0,185 dB ĐẠT; run 2: 0,333 dB VƯỢT; run 3: 0,344 dB VƯỢT; run 4: 0,171 dB ĐẠT** (cả 4 run sạch trên CÙNG bundle 7ohiJXov; run cross-check tainted 0,141 dB ĐẠT). Cả hai lần vượt đều ở **cùng cửa sổ [1,2) L, cùng dấu +, chênh nhau chỉ 0,011 dB** (0,333 vs 0,344) và R cũng cùng tăng (+0,193/+0,209) — **nhiễu có hệ thống, gián đoạn, tại cửa sổ chuyển keyframe đầu tiên — KHÔNG phải hồi quy bundle** (run 1 + run 4 cùng bundle ĐẠT) và KHÔNG phải nhiễu thuần ngẫu nhiên (cùng cửa sổ + cùng dấu + cùng biên độ 2 lần). **F-248-P2-2 ĐỀ XUẤT, parent quyết** (xem §3.9).
- **VOLKEY CASE B (kfvol237, P1-237 — RIÊNG BIỆT, không gộp với case A): ĐẠT CẢ TIÊU CHÍ RIÊNG — run 1: 0,0258 dB; run 2: 0,0445 dB (cả hai đều ≤0,049 dB, trên bundle mới 7ohiJXov).** F-243-P2-1 **VẪN ĐÓNG** — không lặp lại đợt thứ 5 liên tiếp (run 2 biên chỉ còn 0,0045 dB — mỏng nhất từ trước đến nay, theo dõi).
- **PARITY ĐA-LÁ (đã trừ start_time, probe từng render): mix flat↔nested aligned max 0,0000 dB (byte-identical); preview đa-lá aligned max 0,0139 dB — ĐẠT (≤0,1 dB)** (241: 0,0138 dB; 242: 0,0128 dB; 243: 0,0120 dB; 244: 0,0148 dB; 245: 0,0130 dB; 246: 0,0140 dB; 247: 0,0126 dB). Ducking ΔM1 −1,2185/−1,2381 dB — **byte-identical postfix-241/242/243/244/245/246/247**. Audiomix 6-spec **byte-identical postfix-241**. 1-clip R-240-1: timing đúng, wav byte-identical oneclip242pf.
- **ĐỒNG HỒ MEDIA: THEO DÕI — 1/2 pass yên đạt 4/4 case ≥0,90× (q5 yên 2/4: 0,83/0,77/0,94/1,00×; q7 yên 4/4: 1,01/1,00/1,00/0,98×).** 5 pass q đầu (q1–q4 + q6) KHÔNG yên: q1–q4 trượt warmup (183/216/209/235 < 300); q6 đạt 4/4 nhưng load1 4,33 > 3,0 → KHÔNG yên. Đủ 2 pass yên → verdict THEO DÕI (giống 247).
- **THỬ NGHIỆM (A): CƠ CHẾ ĐẠT LẦN 11 (theo P3 §13.1); ĐỒNG HỒ THEO DÕI → (A) KHÔNG đạt cả hai tiêu chí đợt này.** P3 KHÔNG mở DECODE trong slot 05:35:51–05:45:51Z (marker đầu tiên 05:46:02.788Z, sau slot 11 s). **(A) GIỮ làm lệ đứng.**
- **F-248-P2-1 (MỚI — P2 TỰ BÁO): VI PHẠM GATE — 1 lần chạy volkey run 1 attempt 1 lọt cửa DECODE S1** (marker lên 05:46:02.788Z giữa run; file `volkey248-preview.json` ghi 05:46:29Z, 26,2 s sau marker — P3 §13.1 xác nhận birth+mtime 05:46:29Z; watcher bắt cờ đầu tiên 05:46:03.112Z). Lần chạy hạ xuống cross-check; volkey phán xét là 4 run sạch chạy lại sau GO 06:28:48Z. Lỗ hổng thiết kế (watcher chỉ ghi log, không kill run) VẪN TỒN TẠI từ F-245-P2-2/F-246-P2-1/F-247-P2-1 — xem §6.
- **F-248-P2-2 (MỚI — P2 ĐỀ XUẤT, parent quyết): VOLKEY A 2/4 RUN VƯỢT** (run 2: 0,333 dB; run 3: 0,344 dB; cả hai đều ở [1,2) L, vượt tiêu chí ≤0,30 dB) — xem §3.9.
- **F-243-P2-1 VẪN ĐÓNG:** kfvol W1 R vượt tiêu chí riêng đợt 243 KHÔNG lặp lại đợt thứ 5 liên tiếp — đợt này cả hai run đều ≤0,0445 dB (dưới tiêu chí riêng 0,049 dB; run 2 biên mỏng 0,0045 dB).
- **F-242-P2-3 GIỮ:** unit test — 22 nhóm assert đều in ✓ PASS trong stdout, nhưng vitest 5.1.2 thoát 1 ("No test suite found", 0 test) vì file không có `test()`/`it()`. KHÔNG ghi "22/22 vitest PASS" (theo (l)-242).
- **0 VI PHẠM GATE nào khác của P2 đợt này** (ngoài F-248-P2-1). **KHÔNG PUSH. P2 không sửa code repo nào.**

## 1. Provenance + baseline đầu đợt

- Aggregate-247: 67.431 B / `3014ee52` (parent đóng, ĐỢT SẠCH #30, (q) parent-247 = 29). GAP lúc mở: T01-248 chưa append §175 — P2 không sửa GAP.
- Baseline 05:39Z (md5): `audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `audioEngine.ts` fb510482, `nestedPreview.ts` 43d6930f, `store.ts` 9be646e9, `nestUtils.ts` b5d264f4 — tất cả KHÔNG ĐỔI so với đợt 247 (đường dẫn đầy đủ: `packages/video-spec/src/{audio,keyframes}.ts`, `server/render/src/{render,audiomix}.js`, `apps/web/src/{store.ts,lib/{audioEngine,nestedPreview}.ts,components/nested/nestUtils.ts}`). Dist lúc mở: `index-D10gJnzY.js` 183734b1 (1.796.527 B, mtime 04:13Z).
- **Thay đổi trong đợt thuộc luồng khác:** dist đổi `D10gJnzY` → `7ohiJXov` (deb42152, 1.796.996 B) **giữa 05:44:00Z (pan-b xong, còn D10gJnzY) và 05:44:37Z (volkey attempt 1 bắt đầu, đã là 7ohiJXov)** — theo `bundleName`/`bundleMd5` ghi trong từng JSON; file 7ohiJXov mtime 06:32Z là build lại cùng nội dung (trong lúc P2 chờ cửa DECODE); P2 build lại 06:50:22–06:50:34Z cho **byte-identical deb42152** (xem §5). 8 file nguồn P2 theo dõi KHÔNG ĐỔI (kiểm lại 06:51Z) — bundle mới chứa thay đổi của luồng khác (chủ đề đợt 248: stabilize — P1-248), không phải thay đổi audio. **Mọi phép đo pan a/b/c/d + render 6-spec chạy trên bundle D10gJnzY; volkey attempt 1 + 4 run + kfvol 2 run + q1–q7 + preview-pf chạy trên bundle 7ohiJXov** — KHÔNG phép đo nào chạy trên bundle khác (JSON ghi `bundleName`/`bundleMd5` từng run; xem §3/§4). P2 không suy đoán chủ sở hữu bản build.
- Media `round248-p2/media/` là bản sao của `round247-p2/media/` — md5 8 file khớp từng file (tone-stereo-8s.wav 71809604, tone-stereo-8s.mp3 b9b63282, vid-audio-8s.mp4 7a880825, black-8s.mp4 b0a64dcf, tone-stereo.wav 6b14a452, tone-stereo-214.mp3 de65b3bc, vid-audio.mp4 590d6fac, black.mp4 f4fadbaa).
- Các LIMITS 248 đã nộp lúc P2 đóng cờ: P3/T01/T5/T56/T7 đã nộp; T4 chưa nộp lúc P2 viết LIMITS này — P2 không dùng số của luồng khác làm nguồn quyết (trừ cửa DECODE/W1 của P3 §13.1 để đối chiếu gate, ghi rõ nguồn).

## 2. Phương pháp (quy tắc đo đứng mới được áp dụng ở mọi render)

- **Start_time (lệ đứng (k)-242):** mọi mp4 render ra đều được `ffprobe` lấy `streams[0].start_time` (script `probe248.py`); wav giải mã bằng `ffmpeg -i mp4 -vn -ac 2 -ar 48000` (cùng chuỗi như mọi đợt); cửa sổ RMS render = `[t0 − start_time, t1 − start_time)` (script `rms248.py`). Analyzer in CẢ shifted và unshifted để chứng minh quy tắc đã áp dụng.
- **Tone/vid:** render 6-spec (`render248.mjs`, 6 mp4: pan −1/−0,5/0/+0,5/+1 + vid-p−0,5) + 4 pass pan d/a/c/b (`pan248.mjs`, vite preview + Chromium headless, warmup 300 frame trước khi đo). **Đổi thứ tự pass so với 247: d, a, c, b** (247: c, b, a, d; 246: d, a, c, b; 245: b, a, d, c; 244: d, c, b, a; 243: a, c, b, d; 242: a, b, c, d). Preview RMS = window RMS trên `AudioWorklet`/`AnalyserNode` theo pan; render RMS = window RMS trên wav đã trừ start_time. Δ = preview − render (dB). **Giới hạn đứng: tone ≤ 0,055 dB (parent CHẤP NHẬN (k)-245)**, vid ≤ 0,12 dB, ngoài cửa sổ đầu.
- **Volkey A:** render `rvk248` (7 s, keyframe volume [0,1) = 1,0; [1,2) = 0,5; [2,3) = 0,4; [3,4) = 0,9; [4,5) = 1,0; [5,6) = 0,7; [6,8) = 0,5) + preview `volkey248.mjs` (**4 run phán xét sạch + 1 run cross-check tainted** — điều tra F-247-P2-2 theo brief). Gains kỳ vọng từ `computeClipGain` thật (`audioEngine.ts`) qua `volkey248-gains.ts` → 801 điểm, **byte-identical đợt 245/246/247** (md5 gains.json `54ae96fb…` — cùng file như 245/246/247).
- **Volkey B:** render lại `kfvol237` của P1-237 (`render248-kfvol-xcheck.mjs`, wav byte-identical P1-237) + preview `kfvol248-xcheck.mjs` (2 run). W1 = keyframe volume [0,2), W2–W5 = các cửa sổ sau; R1 = ramp chẩn đoán (không phán xét).
- **Postfix-248:** workdir riêng `round248-p2-postfix/` (copy postfix-247, rename 247pf→248pf, `mkdir -p out` trước): mix flat240/nested240 (`render248pf-mix.mjs` + `probeStartTime()`/`alignedRmsWindow()`), ducking (`render248pf-duck.mjs`), audiomix 6-spec (`render248pf.mjs`), 1-clip R-240-1 (`render248pf-1clip.mjs`), preview đa-lá (`preview248pf.mjs` dùng OFF đã probe thay vì hardcode).
- **Đồng hồ media (CHUẨN (ii) — parent CHẤP NHẬN (k)-246, GIỮ warmup ≥300 (k)-247):** ctMax/totalMs cho mỗi case (pan a–d + q1–q7: 4 case × 7 pass; volkey/kfvol: ct 7,0 @wall). Yên = load1 ≤ 3,0 lúc bắt đầu VÀ warmup frames ≥ 300/6 s (load1 đo bằng `/proc/loadavg` ngay trước khi chạy). ĐẠT = cả 2 pass yên đều 4/4 case ≥0,90×. 1/2 pass yên đạt → THEO DÕI. 0/2 pass yên đạt → TRƯỢT chỉ khi cả hai đều bắt đầu ở load1 ≤ 3,0 và warmup ≥ 300. Không đủ 2 pass yên → KHÔNG PHÁN XÉT (áp dụng đợt 246; đợt này ĐỦ 2 pass yên — q5 + q7, xem §4.3).
- **Thử nghiệm (A):** slot = 10 phút đầu sau khi đợt mở (05:35:51–05:45:51Z). Cơ chế ĐẠT = P3 KHÔNG mở DECODE trong slot; đồng hồ theo chuẩn (ii) (§4.3).
- **Gate (bài học F-242-P2-1/F-242-P2-4/F-245-P2-2/F-246-P2-1/F-247-P2-1/F-248-P2-1):** trước/sau MỌI lần chạy nặng và MỌI lần ghi file đều `gate248.sh` (7 marker: 3 W1 + 4 DECODE) + `run-heavy248.sh` (watcher ghi log chỉ khi có cờ, log ở /tmp — xem §7 về việc /tmp bị xóa bởi reboot và watcher q1 ĐÃ bắt được cờ). LIMITS này viết theo chunk, gate-check ngay trước mỗi chunk.
- **Số đo thật, không ước lượng.** Không có mock/fake. P2 không sửa code repo.

## 3. Kết quả đo

### 3.1 TONE — 0/56 VƯỢT DƯỚI NGƯỠNG 0,055 dB (max 0,047372 dB) — CHUỖI 0/56 2 → 3

Render 6-spec: **byte-identical đợt 242/243/244/245/246/247** (md5 cả 6 mp4 khớp: pm1 0c5bc256, pm0.5 5f97ac06, p0 34f3d604, p0.5 a6c9a27c, p1 737405b3, vid-p−0,5 43665a55) — p−1 L −27,11; p−0,5 −27,82/−35,48; p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12; vid-p−0,5 −33,84/−41,56. **ffprobe start_time = 0,0 cho cả 6 mp4** (clip tại t=0) nên shift = 0; tone là tín hiệu stationary nên RMS toàn file không nhạy shift.

| pass | bundle | wav max | mp3 max | max chung | ô vượt 0,055 |
|---|---|---|---|---|---|
| a | D10gJnzY | 0,044282 (wav −0,5 L) | 0,045674 (mp3 −0,5 R) | 0,045674 | **0/14** |
| b | D10gJnzY | 0,044285 (wav −0,5 L) | 0,045400 (mp3 −0,5 L) | 0,045400 | **0/14** |
| c | D10gJnzY | 0,043 (wav −0,5 L) | **0,047372** (mp3 −0,5 R) | **0,047372** | **0/14** |
| d | D10gJnzY | 0,046721 (wav −0,5 R) | 0,042 (mp3 −0,5 L) | 0,046721 | **0/14** |
| **tổng** | | | | **0,047372** | **0/56** |

Top-5 Δ tuyệt đối: c mp3 −0,5 R **+0,047372**; d wav −0,5 R **+0,046721**; a mp3 −0,5 R **+0,045674**; b mp3 −0,5 L **+0,045400**; b mp3 −0,5 R **+0,044780**. Tất cả top-5 đều ở pan −0,5 (cửa sổ nhạy nhất — đã biết từ các đợt trước). **Chuỗi tone 0/56: 2 → 3 (đợt thứ 3 liên tiếp sạch dưới ngưỡng mới).** Max đợt này (0,047372 dB) cao hơn đợt 247 (0,047270 dB) đúng 0,000102 dB — cùng phong độ; dưới ngưỡng cũ 0,049 dB đợt này cũng là **0/56** (đợt thứ 2 liên tiếp sạch cả dưới ngưỡng cũ kể từ đợt 243).

Bảng chi tiết Δ (preview − render, dB; ngoài cửa sổ đầu; giá trị tuyệt đối max mỗi ô — làm tròn 3 chữ số từ analyze248-results.txt):

| pan | a-wav | a-mp3 | b-wav | b-mp3 | c-wav | c-mp3 | d-wav | d-mp3 |
|---|---|---|---|---|---|---|---|---|
| −0,5 L | 0,044 | 0,044 | 0,044 | 0,045 | 0,043 | 0,044 | 0,044 | 0,044 |
| −0,5 R | 0,044 | 0,046 | 0,043 | 0,045 | 0,041 | 0,047 | 0,047 | 0,042 |
| 0,0 L | 0,018 | 0,018 | 0,015 | 0,018 | 0,016 | 0,019 | 0,017 | 0,018 |
| 0,0 R | 0,035 | 0,035 | 0,032 | 0,033 | 0,034 | 0,034 | 0,033 | 0,034 |
| +0,5 L | 0,039 | 0,041 | 0,039 | 0,041 | 0,041 | 0,041 | 0,040 | 0,040 |
| +0,5 R | −0,006 | −0,004 | 0,000 | −0,004 | −0,002 | −0,003 | −0,003 | −0,002 |
| +1,0 R | 0,025 | 0,024 | 0,024 | 0,027 | 0,027 | 0,026 | 0,026 | 0,026 |

Kênh bị tắt: R tại pan −1 = nan (im tuyệt đối) ở các pass a/c (pass b: −103,59 dBFS; pass d: −117,32 dBFS — finite nhưng cực thấp); L tại pan +1 = −112,82…−214,15 dBFS (finite nhưng cực thấp).

### 3.2 VID — 0/28 ĐẠT (max 0,062638 dB)

| pass | max | ô vượt | vị trí max |
|---|---|---|---|
| a | 0,029238 | 0/7 | pan +1,0 R |
| b | 0,043373 | 0/7 | pan 0,0 L |
| c | **0,062638** | 0/7 | pan −0,5 R |
| d | 0,048393 | 0/7 | pan −0,5 R |
| **tổng** | **0,062638** | **0/28** | |

Top-5 Δ: c −0,5 R +0,062638; d −0,5 R +0,048393; d +0,5 R −0,045988; d +1,0 R +0,045610; b 0,0 L −0,043373. Max vid thấp hơn đợt 247 (0,079108 dB) và đợt 246 (0,055828 dB); vẫn dưới giới hạn 0,12 dB với biên 0,057 dB. Pass c lại là pass ồn nhất đợt này (như tone đợt 245/246 — pass c cũng là pass có đồng hồ chậm nhất trong 4 pass thường, 0,65–0,72× — xem §4).

Bảng chi tiết Δ (preview − render, dB; ngoài cửa sổ đầu):

| pan | a | b | c | d |
|---|---|---|---|---|
| −0,5 L | −0,023 | +0,040 | −0,041 | −0,025 |
| −0,5 R | −0,017 | +0,039 | **+0,063** | +0,048 |
| 0,0 L | −0,003 | −0,043 | −0,012 | −0,014 |
| 0,0 R | +0,008 | +0,031 | +0,030 | +0,036 |
| +0,5 L | −0,003 | +0,043 | +0,020 | +0,054 |
| +0,5 R | −0,009 | −0,000 | −0,010 | −0,046 |
| +1,0 R | +0,029 | +0,033 | +0,023 | +0,046 |

### 3.3 SWEEP — 0 dropout thật × 4 pass; first-sound 68/88/120/109 ms

| pass | frames | totalMs | firstSound (wall) | firstSound ct | dropout thật | loop-wrap |
|---|---|---|---|---|---|---|
| a | 399 | 7.367 | 68 ms | 0,043 | 0 | 0/16 |
| b | 427 | 7.319 | 88 ms | 0,072 | 0 | 0/16 |
| c | 311 | 7.307 | 120 ms | 0,057 | 0 | 0/16 |
| d | 381 | 7.377 | 109 ms | 0,057 | 0 | 0/16 |

First-sound nhanh nhất ở pass a (68 ms) — nhất quán với đồng hồ pass a nhanh nhất đợt này (wav 1,00×). Số frame sweep sụt ở pass c (311 so với 427 pass b) — rAF bị bóp theo tải từng lúc.

### 3.4 CỬA SỔ ĐẦU (pan −1) — CHỈ QUAN SÁT, LOẠI KHỎI MAX PHÁN XÉT (k)-229

**Tone (Δ L):** a +0,020/+0,024 / b +0,019/+0,018 / c +0,021/+0,025 / d +0,019/+0,019 (wav/mp3) — **sạch 4/4**, trong phong độ mọi đợt.
**Vid (Δ L):** a **+0,018** / b **−0,020** / c **+0,006** / d **−0,014** — **4/4 sạch — CHUỖI "4/4 pass sạch cửa sổ đầu (vid)" SẠCH LẠI** (sạch ở 243 → ĐỨT ở 244 → VẪN ĐỨT ở 245 → SẠCH LẠI ở 246 → **ĐỨT LẠI ở 247 (pass d −0,555 dB) → SẠCH LẠI ở 248**).

Bằng chứng outlier 247 đã hết (đối chiếu trực tiếp với §3.4-247):
- Cửa sổ lấy mẫu vid đợt này bắt KHÔNG sớm bất thường: a ct 0,25–0,60 s; b 0,35–0,86 s; c 0,17–0,57 s; d 0,10–0,41 s (pass d bắt sớm nhất nhưng Δ chỉ −0,014 dB — cơ chế "cửa sổ bắt sớm trong lúc ramp" của 247 KHÔNG tái diễn).
- Đồng hồ vid các pass đợt này 0,50–0,73× (chậm như 247) nhưng Δ cửa sổ đầu vẫn nhỏ — **đồng hồ chậm MỘT MÌNH không gây outlier**; outlier 247 cần cả cửa sổ bắt rất sớm (ct 0,10 s) LẪN đồng hồ chậm nhất (0,50×) LẪN năng lượng kênh R bất thường (−64,05 dBFS). Đợt này kênh R bị tắt của vid trong cửa sổ đầu: a −103,45; b −130,06; c −79,22; d −111,45 dBFS (không có năng lượng bất thường như 247-d).
- Max |Δ| cửa sổ đầu vid đợt này 0,019570 dB — nhỏ nhất kể từ khi theo dõi chuỗi này (247: 0,555 dB; 246: sạch nhưng max ~0,04 dB; 245: 0,136 dB; 244: 0,069 dB; 242: 0,092 dB). Cửa sổ đầu loại khỏi max phán xét theo (k)-229 — verdict tone/vid không đổi.

### 3.5 LOẠI TRỪ ÁP DỤNG (giữ nguyên lệ các đợt trước)

- **Cửa sổ đầu (pan −1)** loại khỏi max phán xét tone/vid theo (k)-229 (ghi rõ ở §3.4).
- **R1 ramp (kfvol)** là chẩn đoán, không phán xét.
- **Volkey [0,1)** là cửa sổ đầu, loại khỏi max phán xét case A (giới hạn ≤0,30 dB áp cho [1,8)).
- **1 lần chạy volkey run 1 attempt 1** hạ xuống cross-check (vi phạm DECODE F-248-P2-1 — xem §3.9.1/§6).
- **P2 không gặp entry hỏng nào** trong đợt này (không có file paths NUL như lệ r228).

#### 3.5.1 Cross-check: volkey run 1 attempt 1 bị hạ cấp (F-248-P2-1)

| attempt | thời gian (Z) | bundle | warmup | clock (ct 7,0 @wall) | max ngoài [0,1) | verdict |
|---|---|---|---|---|---|---|
| 1 | 05:44:36–05:46:29 | 7ohiJXov | 352 | 0,997× (t7 7,02 s) | 0,141 dB | CROSS-CHECK |
| 1 (chạy lại, sạch) | 06:29:07–06:31:04 | 7ohiJXov | 183 | 0,548× | 0,185 dB | **PHÁN XÉT** |

Attempt 1 chạy 05:44:37–05:46:29Z; marker S1 lên 05:46:02.788Z (86 s sau khi chạy bắt đầu) nên chỉ ~27 s cuối + lần ghi file 05:46:29Z lọt cửa — đồng hồ attempt 1 vẫn khỏe 0,997× (t7 7,02 s) vì phần lớn run chạy trước khi marker lên. Dữ liệu cross-check KHÔNG mâu thuẫn với verdict phán xét (attempt 1 max 0,141 dB ĐẠT; run 1 chạy lại 0,185 dB ĐẠT — cùng phong độ). P2 không dùng số cross-check để phán xét.

### 3.6 RENDER ĐỐI CHIẾU 6-SPEC — start_time = 0,0 cả 6 mp4

`render248.mjs` chạy 05:39:48–05:40:03Z (trên boot #207, bundle D10gJnzY). ffprobe `probe248-6spec.txt`: start_time = 0,0 cho cả 6 mp4 (clip tại t=0) → cửa sổ render shifted = unshifted; analyzer in cả hai bộ số, khớp nhau. Giá trị RMS render byte-identical đợt 242/243/244/245/246/247 (md5 khớp từng file — xem §3.1) — render.js fac778ec không đổi, không có drift.

### 3.7 UI — 5/5 × 4 pass (+ 5/5 × 7 pass q1–q7 + 5/5 × 1 attempt cross-check volkey — không tính vào 20/20 chính)

Mỗi pass d/a/c/b (sạch): MixerPanel mở ✓; Pan track → store 0,5 ✓; label R50 ✓; về 0 ✓; không lỗi console liên quan. **20/20 check.** (Q1–q7 cũng 5/5 mỗi pass — không tính vào 20/20 chính.)

### 3.8 INPUT RMS (decodeAudioData, pass a — giống hệt cả 4 pass + q1–q7)

wav/mp3: L/R 0,0442 (−27,09 dBFS); vid: L 0,0441 (−27,11), R 0,0442 (−27,10). Khớp render (−27,11/−27,13 dBFS) trong 0,04 dB — đầu vào không đổi. Cả 11 pass a/b/c/d/q1–q7 cho cùng các giá trị input (JSON ghi giống hệt tới chữ số cuối).

### 3.9 VOLKEY CASE A — 2/4 ĐẠT (run 2: 0,333 dB; run 3: 0,344 dB VƯỢT — F-248-P2-2 ĐỀ XUẤT)

Render `rvk248` (05:44:23–05:44:30Z, boot #207, bundle D10gJnzY): các cửa sổ byte-identical rvk242/243/244/245/246/247 — [0,1) −28,67/−28,66; [1,2) −33,73/−33,60; [2,3) −34,30/−34,31; [3,4) −28,99/−29,00; [4,5) −28,14/−28,13; [5,6) −30,97/−30,97; [6,7)/[7,8) −33,12/−33,12. **start_time 0,0** (probe248-rvk.json); `rvk248.wav` md5 `e332aa90…` — byte-identical rvk242/243/244/245/246/247. Analyzer in cả shifted (= unshifted, st=0) và unshifted — khớp nhau, chứng minh quy tắc đã áp dụng.

| run | thời gian (Z) | bundle | frames | wall | ctMax | firstSound | ct 7,0 @wall | clock | max ngoài [0,1) | ô > 0,12 dB | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1x (TAINTED) | 05:44:37–05:46:29 | 7ohiJXov | 4.871 | 90,02 s | 7,98 | 36,9 ms | 7,02 s | 0,997× | **0,141 dB** ([1,2) L +0,141) | 3/14 | CROSS-CHECK |
| 1 | 06:29:07–06:31:04 | 7ohiJXov | 3.418 | 90,08 s | 7,98 | 180,1 ms | 12,77 s | 0,548× | **0,185 dB** ([2,3) L −0,185) | 2/14 | **ĐẠT** |
| 2 | 06:31:15–06:33:16 | 7ohiJXov | 3.336 | 90,01 s | 7,98 | 98,0 ms | 13,46 s | 0,520× | **0,333 dB** ([1,2) L +0,333) | 4/14 | **VƯỢT 0,033 dB** |
| 3 | 06:33:26–06:35:25 | 7ohiJXov | 3.852 | 90,08 s | 7,98 | 118,6 ms | 11,50 s | 0,609× | **0,344 dB** ([1,2) L +0,344) | 4/14 | **VƯỢT 0,044 dB** |
| 4 | 06:35:35–06:37:29 | 7ohiJXov | 4.368 | 90,01 s | 7,98 | 168,8 ms | 12,70 s | 0,551× | **0,171 dB** ([7,8) L −0,171) | 4/14 | **ĐẠT** |

Bảng Δ chi tiết 4 run sạch + cross-check (preview − render, dB; L/R):

| cửa sổ | run 1x (xcheck) | run 1 | run 2 | run 3 | run 4 |
|---|---|---|---|---|---|
| [0,1) (loại) | −0,850/−0,859 | −0,843/−0,851 | −0,672/−0,682 | −0,822/−0,833 | −0,937/−0,949 |
| [1,2) | +0,141/+0,006 | +0,081/−0,058 | **+0,333**/+0,193 | **+0,344**/+0,209 | +0,075/−0,062 |
| [2,3) | −0,133/−0,125 | **−0,185**/−0,178 | −0,077/−0,071 | −0,092/−0,085 | −0,114/−0,108 |
| [3,4) | −0,076/−0,066 | −0,025/−0,015 | −0,070/−0,065 | −0,039/−0,029 | −0,144/−0,138 |
| [4,5) | +0,054/+0,040 | +0,020/+0,005 | +0,098/+0,086 | +0,068/+0,053 | +0,032/+0,019 |
| [5,6) | +0,055/+0,056 | +0,047/+0,046 | +0,105/+0,110 | +0,053/+0,053 | +0,063/+0,060 |
| [6,7) | +0,018/+0,017 | +0,022/+0,021 | +0,022/+0,023 | +0,022/+0,018 | +0,022/+0,021 |
| [7,8) | −0,086/−0,085 | −0,053/−0,054 | −0,158/−0,156 | −0,133/−0,135 | **−0,171**/−0,171 |

**Điều tra F-247-P2-2 — kết luận bằng số (5 run trên CÙNG bundle 7ohiJXov, cùng ngày):**
1. **KHÔNG phải hồi quy bundle:** cả 4 run sạch chạy trên cùng bundle 7ohiJXov; run 1 (0,185 dB) và run 4 (0,171 dB) ĐẠT với biên ≥0,115 dB; run cross-check tainted (0,141 dB) cũng ĐẠT. Một hồi quy do bundle mới sẽ làm TẤT CẢ các run trên bundle đó tệ đi, không phải 2/4.
2. **KHÔNG phải nhiễu thuần ngẫu nhiên:** hai lần vượt (run 2, run 3) rơi vào **cùng cửa sổ [1,2), cùng dấu +, chênh nhau chỉ 0,011 dB** (0,333 vs 0,344 dB); kênh R ở [1,2) cũng cùng tăng trong cả hai run (+0,193/+0,209, trong khi 3 run đạt cho −0,058/+0,006/−0,062). Nhiễu ngẫu nhiên độc lập sẽ phân tán cửa sổ/dấu/biên độ — xác suất hai lần vượt liên tiếp trùng cả ba yếu tố là thấp.
3. **Chữ ký: nhiễu có hệ thống, gián đoạn, tại cửa sổ chuyển keyframe đầu tiên.** [1,2) là cửa sổ ĐẦU TIÊN sau keyframe chuyển gain 1,0 → 0,5 tại t=1,0 s (gain 0,5 — cửa sổ yên thứ hai sau [2,3)); cả L lẫn R cùng lệch dương (preview ĐO CAO HƠN render ~0,33 dB) gợi ý transient tại biên keyframe: gain ramp/setTargetAtTime chưa ổn định đúng lúc cửa sổ [1,2) bắt đầu lấy mẫu, hoặc mẫu đầu cửa sổ còn mang đuôi của gain cũ. Run 1/4/xcheck không gặp vì transient này chỉ xuất hiện gián đoạn (phụ thuộc thời điểm lấy mẫu tương đối với biên keyframe — rAF bị bóp theo tải từng lúc, xem §4).
4. **So với 247:** 247 run 2 vượt 0,306 dB ở [2,3) (cửa sổ yên nhất, −0,306); 248 vượt ở [1,2) với biên lớn hơn (0,333/0,344 dB, vượt 0,033/0,044 dB so với 0,006 dB của 247). Lịch sử case A: 245: 0,156 dB; 246: 0,252/0,162 dB; 247: 0,208/0,306 dB (+ xcheck 0,198 dB); **248: 0,185/0,333/0,344/0,171 dB (+ xcheck 0,141 dB)** — lần đầu 2/4 run vượt trong một đợt; phân bố max: 0,141–0,344 dB, trung vị 0,185 dB.
5. **P2 đề xuất F-248-P2-2 (2/4 run vượt tiêu chí đứng ≤0,30 dB)** — parent quyết FINAL (ghi F như F-247-P2-2, hay hạ tiêu chí, hay giao luồng sở hữu điều tra transient keyframe). P2 không tự phán. Nợ điều tra gợi ý cho đợt sau: đo lặp [1,2) với lấy mẫu dày hơn quanh biên t=1,0 s để bắt transient; kiểm `setTargetAtTime` vs `linearRampToValueAtTime` trong `audioEngine.ts` tại biên keyframe.

### 3.10 VOLKEY CASE B (kfvol237, P1-237) — ĐẠT CẢ TIÊU CHÍ RIÊNG (run 1: 0,0258 dB; run 2: 0,0445 dB)

Render `kfvol237` (05:44:30–05:44:34Z, boot #207, bundle D10gJnzY): wav md5 `ded03b967b058f5ba298a2289065ad74` — **byte-identical P1-237/242/243/244/245/246/247**. **start_time 0,0** (probe248-kfvol.json); analyzer in shifted (= unshifted) + unshifted render để đối chiếu.

| run | thời gian (Z) | bundle | frames | wall | endCt | ct 7,0 @wall | clock | max \|Δ\| | W1 | verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 06:38:00–06:38:32 | 7ohiJXov | 497 | 9,92 s | 7,94 | 8,60 s | 0,814× | **0,0258 dB** | +0,0044/−0,0252 | **ĐẠT (cả tiêu chí riêng)** |
| 2 | 06:38:32–06:39:06 | 7ohiJXov | 477 | 7,98 s | 7,92 | 7,06 s | 0,992× | **0,0445 dB** | −0,0166/−0,0445 | **ĐẠT (cả tiêu chí riêng)** |

(Cột "ct 7,0 @wall" = thời gian wall để ct đạt 7,0 s, tính trực tiếp từ samples trong JSON; clock = 7,0/t7.)

Bảng Δ chi tiết (L/R, dB):

| cửa sổ | run 1 | run 2 |
|---|---|---|
| W1 [0,2) | +0,0044/−0,0252 | −0,0166/**−0,0445** |
| W2 | +0,0258/+0,0132 | +0,0241/+0,0112 |
| W3 | +0,0017/+0,0030 | +0,0009/+0,0025 |
| W4 | +0,0086/−0,0008 | +0,0058/+0,0034 |
| W5 | +0,0046/+0,0023 | +0,0042/+0,0024 |
| R1 (chẩn đoán) | +0,4513/+0,2453 | +0,5580/+0,3610 |

W2–W5 khớp P1 trong 0,003 dB cả hai run (như đợt 242/243/244/245/246/247). **Cả hai run đều ĐẠT tiêu chí riêng ≤0,049 dB của P1** — run 2 biên **0,0045 dB** (W1 R −0,0445 dB; đợt 247 run 2 W1 R −0,0406 dB, biên 0,0084 dB; đợt 246 run 2 W1 R −0,0433 dB, biên 0,0057 dB) — **biên mỏng nhất từ trước đến nay**, theo dõi sát đợt 249, chưa đủ mở lại F. F-243-P2-1 (run 2 đợt 243 W1 R vượt tiêu chí riêng) **KHÔNG lặp lại đợt thứ 5 liên tiếp → F-243-P2-1 VẪN ĐÓNG**. Cả hai run đều chạy trên bundle mới 7ohiJXov — không hồi quy do bundle mới.

#### 3.10.1 Đính chính số clock kfvol trong bản nháp §3.10 (P2 tự phát hiện khi viết LIMITS)

Bản nháp đầu của bảng §3.10 ghi clock kfvol 0,611×/0,548× và t7 11,46/12,78 s — đó là số của đợt 247, chép nhầm sang. P2 đã tính lại trực tiếp từ samples trong `kfvol248-xcheck-results-run1/2.json` TRƯỚC khi nộp: run 1 t7 = 8,604 s → clock 0,814×; run 2 t7 = 7,056 s → clock 0,992× (warmup run 1: 363 frame; run 2: 372 frame). Bảng §3.10 trên đã ghi số đúng đã xác minh. Verdict case B không đổi (đo bằng Δ, không bằng clock). P2 ghi rõ đính chính này để T10/parent khỏi dùng số nháp sai.

### 3.11 ĐO LẠI KIỂU POSTFIX (round248-p2-postfix) — PARITY 0,0139 dB ĐẠT

Workdir `round248-p2-postfix/` (copy postfix-247, rename 247pf→248pf, `mkdir -p out` trước). **Không có sự cố setup đợt này.**

**Mix flat240/nested240 (06:48:17–06:48:31Z):** PSNR inf cả hai cặp; frame identical (t=0,5 đen; t=2 R253; t=4/6,2 B254; t=7,5 đen); S1/S2 flat↔nested d = 0,0000. **Aligned (đã trừ start_time) flat↔nested max |Δ| = 0,0000 dB** — W1/W2/W3 dLa/dRa đều 0 (wav byte-identical: flat240.wav = nested240.wav = `9247185e…`; mp4 byte-identical `6318429b…`). **start_time = 0,978 cả hai** (đợt 247: flat 0,978 / nested 0,978; đợt 246/245/244/243: 0,978/0,978; đợt 242: flat 0,0 / nested 0,978).

**Ducking (06:48:31–06:48:35Z):** start_time 0,0 cả hai; M0 −27,092/−27,139 (music alone = input −27,095 ✓); **M1 Δ = −1,2185/−1,2381 dB — identical postfix-241/242/243/244/245/246/247.** Ducking giữ nguyên chính xác.

**Audiomix 6-spec (06:48:38–06:48:48Z):** cả 6 wav **byte-identical postfix-241** (md5: 921be1f1, 02f78807, 450a043c, 42f8927e, c9943822, d646d1db5); start_time 0,0 cả 6.

**1-clip R-240-1 (06:48:48–06:48:56Z):** `oneclip248pf.mp4` start_time 0,978; wav md5 `1b0e264c…` — **byte-identical oneclip242pf**; tone ~−21,06 dBFS từ 0,00 s tới 5,50 s, tail −31,70 dBFS ở 5,50–5,75 s, im tuyệt đối sau 5,75 s (grid null) — **timing đúng, fix R-240-1 giữ.**

**Preview đa-lá (06:48:58–06:49:27Z):** OFF đã probe từ nested240.mp4 (không hardcode — script `preview248pf.mjs`); warmup 348 frame. **Aligned max |Δ| = 0,0139 dB — ĐẠT (≤0,1 dB)**, tái hiện postfix-241 (0,0138 dB), 242 (0,0128 dB), 243 (0,0120 dB), 244 (0,0148 dB), 245 (0,0130 dB), 246 (0,0140 dB) và 247 (0,0126 dB). Per-window aligned: W1 +0,0059/−0,0106; W2 +0,0001/+0,0058; W3 +0,0139/+0,0102. Misaligned max 2,9165 dB (cùng cơ chế lệch cửa sổ). **Bundle:** preview này chạy trên 7ohiJXov (dist lúc chạy) — parity vẫn ĐẠT trên bundle mới.

### 3.12 start_time — flat240 GIỮ 0,978 (GIỮ NGUYÊN TỪ 243)

| render | start_time đợt 248 | đợt 247 | đợt 246 | đợt 245 | đợt 244 | đợt 243 | đợt 242 | postfix-241 |
|---|---|---|---|---|---|---|---|---|
| flat240.mp4 | **0,978** | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 | 0,0 | 0,978 |
| nested240.mp4 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 |
| 6-spec (×6) | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 |
| rvk248.mp4 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 |
| kfvol237.mp4 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 |
| duck240/duck240off | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 |
| flat240s/nested240s | 0,0 | 0,0 | — | — | — | — | — | — |
| oneclip248pf.mp4 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 |

`flat240.mp4` start_time **GIỮ 0,978** đợt này (không lật như 242→243). **Lệ đứng (k)-242 ĐÃ ĐƯỢC ÁP DỤNG KHẮP NƠI đợt này:** mọi phép đo parity đều probe start_time từng render trước khi tính cửa sổ. Parity aligned giữ trong mọi trường hợp (mix 0,0000 dB; preview 0,0139 dB).

## 4. Đồng hồ media + thử nghiệm (A) + ĐÁNH GIÁ NGƯỠNG WARMUP

### 4.1 Đồng hồ pan a–d + q1–q7 (ctMax/totalMs từng case — tính bằng `clock248.py` từ samples JSON)

| pass | bundle | load1 lúc bắt đầu | warmup frames | wav | mp3 | sweep | vid | verdict (chuẩn (ii)) |
|---|---|---|---|---|---|---|---|---|
| a | D10gJnzY | không đo ngay trước | 337 | 1,00× | 0,97× | 0,89× | 0,73× | — (không phải pass yên) |
| b | D10gJnzY | không đo ngay trước | 350 | 0,68× | 0,88× | 0,95× | 0,93× | — |
| c | D10gJnzY | không đo ngay trước | 252 | 0,65× | 0,65× | 0,65× | 0,72× | — |
| d | D10gJnzY | không đo ngay trước | 244 | 0,59× | 0,69× | 0,86× | 0,73× | — |
| q1 | 7ohiJXov | **2,83 (yên theo load)** | 183 | 0,44× | 0,72× | 0,87× | 0,84× | KHÔNG yên (warmup < 300) |
| q2 | 7ohiJXov | **2,45 (yên)** | 216 | 0,50× | 0,45× | 0,50× | 0,49× | KHÔNG yên (warmup < 300) |
| q3 | 7ohiJXov | **1,11 (yên)** | 209 | 0,66× | 0,62× | 0,63× | 0,66× | KHÔNG yên (warmup < 300) |
| q4 | 7ohiJXov | **0,68 (yên)** | 235 | 0,57× | 0,63× | 0,66× | 1,00× | KHÔNG yên (warmup < 300) |
| q5 | 7ohiJXov | **2,98 (yên)** | **330** | 0,83× | 0,77× | **0,94×** | **1,00×** | **YÊN — 2/4 (THEO DÕI)** |
| q6 | 7ohiJXov | 4,33 (KHÔNG yên) | **361** | **0,99×** | **1,01×** | **1,00×** | **0,93×** | KHÔNG yên (load1 > 3,0) — 4/4 nhưng không tính |
| q7 | 7ohiJXov | **2,97 (yên)** | **359** | **1,01×** | **1,00×** | **1,00×** | **0,98×** | **YÊN — 4/4 ĐẠT** |

Chi tiết (ctMax / totalMs / frames): a wav 6,01/5,99/359; mp3 5,80/5,99/350; sweep 6,54/7,37/399; vid 3,67/5,00/226. b wav 4,07/5,99/274; mp3 5,25/6,00/325; sweep 6,98/7,31/427; vid 4,65/5,00/285. c wav 3,88/6,00/250; mp3 3,93/6,00/247; sweep 4,72/7,30/311; vid 3,59/4,97/219. d wav 3,54/6,00/228; mp3 4,16/6,01/258; sweep 6,34/7,38/381; vid 3,65/5,00/237. q1 wav 2,66/6,00/206; mp3 4,30/5,99/293; sweep 6,33/7,30/413; vid 4,20/5,00/283. q2 wav 3,00/6,00/212; mp3 2,71/5,99/193; sweep 3,67/7,31/249; vid 2,44/5,00/166. q3 wav 3,97/5,99/226; mp3 3,73/6,00/216; sweep 4,59/7,31/268; vid 3,31/4,99/197. q4 wav 3,40/6,02/209; mp3 3,79/6,00/238; sweep 4,85/7,30/296; vid 4,98/5,00/298. q5 wav 4,97/5,99/322; mp3 4,61/6,00/301; sweep 6,89/7,31/430; vid 4,99/5,00/301. q6 wav 5,95/6,00/358; mp3 6,02/5,99/360; sweep 7,30/7,30/439; vid 4,65/5,00/293. q7 wav 6,02/5,99/361; mp3 5,99/5,99/360; sweep 7,33/7,30/439; vid 4,94/5,02/301. **Lưu ý về load1 pass a–d:** P2 đợt này chỉ đo load1 ngay trước khi chạy ở q1–q7 (là các pass phán xét đồng hồ); load1 pass a–d không đo — các số này chỉ làm context, không ảnh hưởng verdict đồng hồ (phán trên q1–q7). Công thức ctMax/totalMs tái hiện CHÍNH XÁC bảng đồng hồ đợt 247 — phương pháp đo không đổi, số đợt này là chậm thật.

**Verdict đồng hồ đợt 248 = THEO DÕI (1/2 pass yên đạt 4/4):** q5 yên 2/4 (wav/mp3 0,83/0,77× — chỉ dưới 0,90×); q7 yên 4/4 ĐẠT (1,01/1,00/1,00/0,98×). Đợt thứ 2 liên tiếp có đủ 2 pass yên để phán (247: q1 4/4 + q3 2/4 → THEO DÕI; 248: q5 2/4 + q7 4/4 → THEO DÕI).

**4/16 case ≥0,90× ở pass a–d** (a 2 + b 2 + c 0 + d 0) — bằng đợt 247 (4/16); q5/q7 yên cho 6/8 case ≥0,90×. Đồng hồ volkey/kfvol (ct 7,0 @wall): volkey run 1 0,548× / run 2 0,520× / run 3 0,609× / run 4 0,551× (đợt 247: 0,723/0,543/0,898×); kfvol run 1 0,814× / run 2 0,992× (đợt 247: 0,611/0,548× — kfvol đợt này NHANH HƠN HẲN).

**Chẩn đoán — nghẽn CPU do tải song song, không phải lỗi đồng hồ media của sản phẩm (4 bằng chứng, như đợt 244/245/246/247):**
1. **Số frame rAF sụp theo từng lúc:** warmup 183–361 frame/6 s (q1–q4 chỉ 183–235 frame trong lúc tải nặng nhất; q5–q7 330–361 frame khi tải hạ); sweep pass c chỉ 311 frame so với 439 frame q6/q7; volkey run 1 chỉ 3.418 frame/90 s so với 4.368 frame của run 4 (cùng bundle mới, cùng ngày). Renderer bị bóp nhịp vẽ — dấu hiệu thiếu CPU, không phải media clock sai.
2. **Chậm không đều, theo tải từng lúc — và KHÔNG tương quan chặt với load1:** q6 chạy lúc load1 4,33 (KHÔNG yên) đạt 4/4 (0,93–1,01×) trong khi q2 chạy lúc load1 2,45 (yên hơn) chỉ 0,45–0,50×; pass a warmup 337 frame chỉ 0,73–1,00× trong khi q7 warmup 359 frame đạt 0,98–1,01×. Một lỗi đồng hồ hệ thống sẽ chậm đều mọi case và tương quan với load.
3. **Đợt này 11–12 luồng chạy song song** (p1, p3, p4, t01, t2, t4, t5, t56, t7, t8, t9 + T10) trên cell 1,5 CPU chia sẻ — mỗi luồng mở Chromium/vite riêng. Load1 dao động 0,68–4,33 trong lúc P2 đo (chỉ riêng các pass q).
4. **Parity vẫn đạt ở các case chậm:** kfvol clock 0,814–0,992× nhưng parity case B max chỉ 0,0258–0,0445 dB; volkey A run 2 clock 0,520× nhưng run 4 clock 0,551× cùng bundle cho 0,171 dB; tone/vid parity không đổi. Đồng hồ chậm làm méo thời gian phát, không làm sai biên độ — đúng chữ ký của nghẽn tài nguyên ngoài, không phải lỗi engine.

### 4.2 Thử nghiệm (A) — CƠ CHẾ ĐẠT LẦN 11 (theo P3 §13.1); ĐỒNG HỒ THEO DÕI; (A) GIỮ LÀM LỆ ĐỨNG

- **Cơ chế: ĐẠT — P3 KHÔNG mở DECODE trong slot 05:35:51–05:45:51Z.** Marker `DECODE-MEASURING` đầu tiên mtime **05:46:02.788Z** (stat chính xác tới ms), tức sau slot 11 s; cùng lúc P3 LIMITS §13.1 ghi S1 mở 05:46:02Z. P2 kiểm marker liên tục trong slot: gate sạch 05:39:48Z, 05:40:03Z, 05:40:07Z, 05:40:12Z, 05:41:16Z, 05:41:18Z, 05:42:06Z, 05:42:09Z, 05:43:05Z, 05:43:08Z, 05:44:00Z, 05:44:05Z, 05:44:06Z, 05:44:08Z, 05:44:16Z, 05:44:21Z, 05:44:23Z, 05:44:30Z, 05:44:34Z (không marker). Verdict cơ chế thuộc về P3/T10 (P3 xác nhận marker đầu tiên của mình + (A) cơ chế ĐẠT lần 11); P2 chỉ ghi nhận mốc quan sát được.
- **5 lần nặng chạm slot (đợt này CÓ lần nặng trong slot — như đợt 246/247):** render 6-spec 05:39:48–05:40:03Z + pan-d 05:40:12–05:41:16Z + pan-a 05:41:18–05:42:06Z + pan-c 05:42:09–05:43:05Z + pan-b 05:43:08–05:44:00Z đều trong slot; cả 5 lần hoàn thành sạch. (Render rvk/kfvol 05:44:23–05:44:34Z cũng trong slot.)
- **Đồng hồ: THEO DÕI** — xem §4.3. → **(A) KHÔNG đạt cả hai tiêu chí đợt này** (đợt 243 đạt cả hai lần đầu; đợt 244/245 cơ chế đạt, đồng hồ FAIL/KHÔNG PHÁN; đợt 246 cơ chế đạt, đồng hồ KHÔNG PHÁN XÉT; đợt 247 cơ chế đạt, đồng hồ THEO DÕI). **(A) GIỮ làm lệ đứng cho tới khi parent quyết** — P2 không tự chốt (A).

### 4.3 ĐÁNH GIÁ NGƯỠNG WARMUP — ĐỀ XUẤT GIỮ ≥ 300 (KHÔNG HẠ ≥ 290; KHÔNG NÂNG)

**Áp dụng đợt 248 (chuẩn (ii): yên = load1 ≤ 3,0 VÀ warmup ≥ 300/6 s):** q1 load1 **2,83** + warmup **183** → **KHÔNG yên** (trượt warmup); q2 **2,45** + **216** → **KHÔNG yên**; q3 **1,11** + **209** → **KHÔNG yên**; q4 **0,68** + **235** → **KHÔNG yên**; q5 **2,98** + **330** → **yên**, 2/4 case ≥0,90× (0,83/0,77/0,94/1,00×) — KHÔNG đạt 4/4; q6 **4,33** + **361** → **KHÔNG yên** (trượt load) — loại, không tính vào verdict dù 4/4; q7 **2,97** + **359** → **yên**, 4/4 case ≥0,90× (1,01/1,00/1,00/0,98×) — ĐẠT. Đủ 2 pass yên → verdict **THEO DÕI** (1/2 pass yên đạt).

**Bảng bằng chứng warmup frames → số case ≥0,90× (đợt 246 + 247 + 248, mọi pass phán xét đồng hồ):**

| warmup frames | pass | load1 lúc bắt đầu | case ≥0,90× | clock (wav/mp3/sweep/vid) |
|---|---|---|---|---|
| 183 | 246-q2 / **248-q1** | 2,32 / **2,83** | 0/4, **0/4** | 0,47/0,48/0,48/0,44×; **0,44/0,72/0,87/0,84×** |
| 206 | 246-q1 | 3,83 (KHÔNG yên) | 0/4 | 0,58/0,58/0,52/0,48× |
| 209 | **248-q3** | **1,11** | **0/4** | **0,66/0,62/0,63/0,66×** |
| 216 | **248-q2** | **2,45** | **0/4** | **0,50/0,45/0,50/0,49×** |
| 227 | 247-q2 | 1,50 | 0/4 | 0,62/0,58/0,50/0,53× |
| 235 | **248-q4** | **0,68** | **1/4** | **0,57/0,63/0,66/1,00×** |
| 248 | 247-c | không đo | 0/4 | 0,63/0,66/0,67/0,61× |
| 252 | 247-b / 247-q1-att1 | không đo / 2,42 | 0/4, 0/4 | 0,82/0,68/0,64/0,59×; 0,61/0,54/0,55/0,53× |
| 276 | 247-d | không đo | 0/4 | 0,81/0,55/0,73/0,50× |
| 294 | **246-b** | ~2,7 | **3/4** | 0,99/0,99/0,99/0,87× |
| 317 | 247-a | không đo | 0/4 | 0,84/0,85/0,80/0,67× |
| 330 | **248-q5** | **2,98** | **2/4** | **0,83/0,77/0,94/1,00×** |
| 348 | 247-q3 | ~1,76 | 2/4 | 0,86/0,86/1,00/1,00× |
| 358 | 247-q1-att2 | 1,40 | **4/4** | 1,00/0,98/1,00/0,99× |
| 359 | **248-q7** | **2,97** | **4/4** | **1,01/1,00/1,00/0,98×** |
| 361 | **248-q6** | **4,33 (KHÔNG yên)** | **4/4** | **0,99/1,01/1,00/0,93×** |

**Đánh giá — P2 đề xuất GIỮ ≥ 300, với 3 lý do (nối tiếp (k)-247):**
1. **Ngưỡng ≥ 300 vẫn chọn được các pass CÓ THỂ nhanh:** cả ba pass yên đợt này (q5 330, q7 359 frame) đều có ít nhất 2/4 case ≥0,90×, và q7 đạt 4/4; q6 (361 frame, trượt load) cũng 4/4 — warmup ≥300 tiếp tục là bộ lọc hiệu quả. KHÔNG pass nào dưới 300 frame đạt quá 1/4 ngoài 246-b (294 frame → 3/4).
2. **Bằng chứng mới củng cố (k)-247:** 247-a (317 frame → 0/4) đã bác bỏ 246-b (294 frame → 3/4) như một ngưỡng sắc; đợt này thêm **248-q4 (235 frame → 1/4) và 248-q5 (330 frame → 2/4)**: warmup CAO HƠN không đảm bảo đồng hồ TỐT HƠN một cách đơn điệu (330 frame chỉ 2/4 trong khi 294 frame đợt 246 cho 3/4) — warmup frames là chỉ báo tải, không phải ngưỡng sắc. Hạ 300 → 290 vẫn chỉ đổi ranh giới dựa trên 1 điểm dữ liệu (246-b).
3. **Đổi ngưỡng không đổi verdict đợt này:** dưới cả ≥ 300 lẫn ≥ 290, các pass yên đợt này vẫn là q5 + q7 (q1–q4 đều < 290) → verdict vẫn THEO DÕI. Không có lợi ích thực tế nào từ việc hạ ngưỡng đợt này. (Nâng ngưỡng lên ≥330 cũng không đổi verdict — q5 330 vẫn yên, q7 359 vẫn yên.)
- **Lưu ý thêm:** q5/q6/q7 đều chạy trên bundle mới 7ohiJXov, q1–q4 cũng vậy — không còn khác biệt bundle giữa các pass q đợt này (khác 247: q1 bundle cũ, q3 bundle mới). q5 wav/mp3 0,83/0,77× so với q7 1,01/1,00× là biến thiên đo (sweep/vid q5 vẫn 0,94/1,00× — đồng hồ KHÔNG chậm đều), không đủ bằng chứng để kết luận gì thêm. Theo dõi đợt 249.
- **P2 không tự quyết ngưỡng** — parent quyết FINAL ở §14.2-248.

## 5. Baseline cuối đợt + kiểm chứng độc lập (tsc / vite build / unit)

Baseline cuối đợt (06:51:54Z, md5): `audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `audioEngine.ts` fb510482, `nestedPreview.ts` 43d6930f, `store.ts` 9be646e9, `nestUtils.ts` b5d264f4 — KHÔNG ĐỔI so với đầu đợt và so với đợt 247. **Thay đổi trong đợt thuộc luồng khác:** dist đổi D10gJnzY → 7ohiJXov giữa 05:44:00Z và 05:44:37Z (xem §1); P2 build lại 06:50:22–06:50:34Z cho **byte-identical deb42152** (xem dưới). Source P2 theo dõi không đổi — bundle mới chỉ là build từ source có thay đổi của luồng khác (chưa rõ file nào — P2 không suy đoán).

- **tsc: exit 0, 0 lỗi** — `npx tsc --noEmit -p apps/web/tsconfig.json` (06:49:46–06:50:20Z).
- **vite build: PASS** — `npx vite build` từ `apps/web` 06:50:22–06:50:34Z, built 11,00 s, exit 0; dist thành `index-7ohiJXov.js` **deb42152 — byte-identical bản build 06:32Z của luồng khác** (xem §1). Cảnh báo chunk >500 kB (đã có từ trước, không mới). Mọi phép đo của P2 đều đã xong trước 06:49:27Z trên bundle đã load (pan a/b/c/d + render 6-spec trên D10gJnzY; volkey/kfvol/q1–q7/preview-pf trên 7ohiJXov — xem §1/§3/§4).
- **Unit test `audioEngine212P2.test.ts`: 22 nhóm assert đều in ✓ PASS trong stdout + dòng "22 nhóm assert PASS (audioEngine212P2 + 213 balance)", NHƯNG vitest 5.1.2 thoát 1** — "Error: No test suite found in file …" (0 test) vì file không chứa `test()`/`it()` nào (assert chạy ở import time). **KHÔNG ghi "22/22 vitest PASS"** — chỉ ghi: 22 nhóm assert PASS trong output; vitest thoát 1 vì thiếu test suite (F-242-P2-3 GIỮ, theo (l)-242).
- **P2 không sửa code repo nào.**

## 6. Giới hạn, nợ và các F

- **F-248-P2-1 (MỚI — P2 TỰ BÁO): VI PHẠM GATE — 1 lần chạy volkey run 1 attempt 1 lọt cửa DECODE S1.** Attempt 1 chạy 05:44:37–05:46:29Z; marker DECODE S1 (P3) lên **05:46:02.788Z**, tức 86 s sau khi chạy bắt đầu (gate sạch 05:44:36Z); watcher bắt cờ đầu tiên **05:46:03.112Z** (log `/tmp/round248-p2/watch-volkey-r1.log` — 14 dòng FLAG-HIEN, 05:46:03–05:46:29Z, đã copy vào workdir `watch-volkey-r1.log`). Lần ghi lọt cửa: `volkey248-preview.json` birth+mtime 05:46:29Z (P3 §13.1 xác nhận độc lập — file này sau đó P2 đổi tên thành `volkey248-preview-run1-crosscheck.json` lúc 06:28:59Z, sau GO). **Lần chạy hạ xuống cross-check** (tiền lệ F-242-P2-1/F-245-P2-2/F-246-P2-1/F-247-P2-1); volkey phán xét là 4 run sạch chạy sau GO 06:28:48Z. **Lỗ hổng thiết kế VẪN TỒN TẠI:** watcher chỉ GHI LOG khi có cờ, không kill run đang chạy — P2 chỉ phát hiện cờ khi run đã xong (đọc log sau). Đề xuất (nhắc lại từ F-245-P2-2/F-246-P2-1/F-247-P2-1): `run-heavy*.sh` nên kill heavy command khi watcher thấy cờ (hoặc P2 poll log watcher trong lúc run dài). **Nợ thêm:** P3 mở 2 cửa DECODE trong đợt với khoảng trống giữa các cửa chỉ 44 s (S1 kết thúc 05:49:04Z → D1 lên 05:49:48Z); cửa D1 dài 37m56s — P2 phải chờ GO 06:28:48Z (42 phút sau S1 mở) mới đo tiếp được. Cần cơ chế phối hợp lịch đo giữa các luồng (T10/parent quyết).
- **F-248-P2-2 (MỚI — P2 ĐỀ XUẤT, parent quyết): VOLKEY A 2/4 RUN VƯỢT** (run 2: 0,333 dB; run 3: 0,344 dB; cả hai đều ở cửa sổ [1,2) L, vượt tiêu chí đứng ≤0,30 dB; run 1 0,185 dB + run 4 0,171 dB đều ĐẠT, cùng bundle mới 7ohiJXov — bằng chứng vượt là nhiễu có hệ thống gián đoạn tại cửa sổ chuyển keyframe đầu tiên, không phải hồi quy bundle — xem §3.9). Parent quyết FINAL: ghi F / hạ tiêu chí / giao điều tra transient keyframe.
- **F-247-P2-2 (đợt trước): parent đã GHI F ở §14.2-247 (k)** — đợt này KHÔNG tái diễn đúng mẫu đó (247: 1/2 vượt ở [2,3) 0,306 dB; 248: 2/4 vượt ở [1,2) 0,333/0,344 dB) — mẫu vượt MỚI, đề xuất F mới F-248-P2-2 (không gộp vào F-247-P2-2).
- **F-243-P2-1 VẪN ĐÓNG:** kfvol W1 R vượt tiêu chí riêng đợt 243 KHÔNG lặp lại đợt thứ 5 liên tiếp — đợt này cả hai run đều ≤0,0445 dB (dưới tiêu chí riêng 0,049 dB). Parent đã đóng ở (i)-244; P2 xác nhận không mở lại (run 2 biên 0,0045 dB — mỏng nhất từ trước đến nay, theo dõi sát đợt 249, chưa đủ mở lại F).
- **F-242-P2-3 GIỮ:** unit test không có test suite — vitest thoát 1 dù 22 nhóm assert PASS (xem §5). Không phải lỗi code; cần luồng sở hữu file quyết định có bọc assert thành `test()` hay không.
- **F-227-P2-2 ĐÃ ĐÓNG đợt 243** (parent quyết) — đồng hồ đợt này THEO DÕI (1/2 pass yên đạt 4/4), không mở lại F (theo dõi bằng chuẩn (ii) §4.3 + đề xuất giữ ngưỡng warmup ≥ 300).
- **Nợ đứng:** (1) start_time mp4 không ổn định giữa các lần render (§3.12) — lệ probe-từng-render đã ghi và đã áp dụng; (2) đồng hồ media dưới tải song song (chuẩn (ii) §4.3, chờ parent quyết ngưỡng warmup — P2 đề xuất GIỮ ≥ 300); (3) `run-heavy*.sh` watcher không kill run khi có cờ (xem F-248-P2-1); (4) `test:unit` root không chạy vitest — luồng sở hữu quyết; (5) volkey A 2/4 vượt + kfvol run 2 W1 R biên mỏng (0,0045 dB) — theo dõi đợt 249, F-248-P2-2 chờ parent quyết; (6) P3 mở cửa DECODE dài (D1 37m56s, khoảng trống S1→D1 chỉ 44 s) — cần phối hợp lịch đo (xem F-248-P2-1); (7) transient keyframe [1,2) gián đoạn — cần đo lặp dày quanh biên t=1,0 s đợt 249 (xem §3.9).
- **Nợ ĐÃ ĐÓNG đợt này:** cửa sổ đầu vid outlier −0,555 dB (247) — chuỗi 4/4 sạch SẠCH LẠI ở 248 (xem §3.4); các nợ (a)–(e) đợt 247 vẫn đóng.
- **W1: 0 cửa** trong thời gian P2 làm việc (không có marker W1-ACTIVE nào xuất hiện; gate kiểm liên tục sạch — trừ DECODE). **DECODE: 2 cửa** (P3: S1 05:46:02–05:49:04Z; D1 05:49:48–06:27:44Z; P2 chờ GO 06:28:48Z rồi mới đo tiếp — xem §7). T4-248 chưa nộp lúc P2 đóng cờ — T10/parent xác nhận W1 toàn đợt. **KHÔNG push. KHÔNG binary trong batch.**

### 6.1 Ảnh hưởng của reboot #206→#207 (05:26:19Z) — điều phối yêu cầu ghi rõ

- **Reboot: #206→#207 lúc 05:26:19Z khung btime** (`/proc/stat` btime **1796621179**; `boot_id` **e6adf81d-9fc8-4968-81e2-56c09a163c93**; `uptime -s` = **2026-12-07 05:26:19** — P2 xác minh trực tiếp 05:39:32Z, KHỚP brief). **Lần thứ 26 liên tiếp** không lên kế hoạch (đợt 247: #205→#206 lần 25). #206 sống **6.909 s** (1796621179 − 1796614270).
- **Reboot xảy ra 9m32s TRƯỚC khi đợt mở (05:35:51Z)** — KHÔNG giết phép đo nào của P2 (phép đo đầu tiên của P2 bắt đầu 05:39:48Z, trên boot #207). /tmp không bị xóa giữa đợt (không có reboot giữa đợt).
- **DECODE window của P3 KHÔNG straddle reboot** — S1/D1 đều mở sau reboot, trên boot #207 (P3 §13.1: smoke BOOT_NUM=207 đúng; driver long+a+b+c+d trên #207).

## 7. Gate log đầy đủ (7 marker: 3 W1 + 4 DECODE)

Sạch trước/sau mọi lần chạy nặng và mọi lần ghi file, TRỪ vi phạm F-248-P2-1 ở 1 lần chạy volkey run 1 attempt 1; KHÔNG có cửa W1 nào; DECODE lên 2 lần (P3: S1 05:46:02–05:49:04Z; D1 05:49:48–06:27:44Z), P2 chờ GO rồi mới đo tiếp:

- 05:39:48Z sạch (baseline) · 05:39:48Z sạch → render 6-spec → 05:40:03Z sạch · 05:40:07Z sạch → probe 6-spec → 05:40:12Z sạch → pan-d → 05:41:16Z sạch · 05:41:18Z sạch → pan-a → 05:42:06Z sạch · 05:42:09Z sạch → pan-c → 05:43:05Z sạch · 05:43:08Z sạch → pan-b → 05:44:00Z sạch · 05:44:05Z sạch → analyze/max/warmup → 05:44:16Z sạch · 05:44:21Z sạch → render-vk → 05:44:30Z sạch · 05:44:30Z sạch → render-kfvol → 05:44:34Z sạch · 05:44:36Z sạch → volkey run 1 attempt 1 → **DECODE-MEASURING lên 05:46:02.788Z GIỮA RUN** (watcher bắt 05:46:03.112Z) → run kết thúc 05:46:29Z, **1 lần ghi lọt cửa (F-248-P2-1)** → gate 05:46:31Z **ĐỎ** (DECODE HIỆN, dừng mọi việc) · kiểm 05:47:44Z/05:49:49Z/05:51:55Z/05:54:58Z/05:56:49Z/05:58:44Z/06:00:37Z/06:02:32Z/06:04:25Z/06:06:17Z/06:08:09Z/06:10:02Z/06:11:55Z/06:13:47Z/06:15:39Z/06:17:32Z/06:19:25Z/06:21:17Z/06:23:09Z/06:25:02Z/06:26:54Z DECODE HIỆN (chờ; P3 S1 05:46:02–05:49:04Z, D1 05:49:48–06:27:44Z) · **GO 06:28:48Z** (DECODE #1 đóng — P3 driver log: smoke 05:46:02–05:49:04Z, driver long+a+b+c+d 05:49:48–06:27:44Z) · 06:28:59Z sạch ×2 → housekeeping (copy watcher log + rename run 1 → crosscheck + analyze xcheck) → volkey run 1 (sạch) → 06:31:04Z sạch · 06:31:08Z sạch → volkey run 2 → 06:33:16Z sạch · 06:33:19Z sạch → volkey run 3 → 06:35:25Z sạch · 06:35:28Z sạch → volkey run 4 → 06:37:29Z sạch · 06:37:30Z sạch → kfvol run 1 → 06:38:32Z sạch · 06:38:32Z sạch → kfvol run 2 → 06:39:06Z sạch · 06:39:08Z sạch → analyze kfvol → 06:39:15Z sạch · 06:39:18Z sạch → pan-q1 → 06:40:26Z sạch · 06:40:31Z sạch → pan-q2 → 06:41:21Z sạch · 06:41:26Z sạch → pan-q3 → 06:42:16Z sạch · 06:42:21Z sạch → pan-q4 → 06:43:11Z sạch · 06:43:39Z sạch → clock248 → 06:44:44Z sạch → pan-q5 → 06:45:34Z sạch · 06:45:38Z sạch → clock q5 → 06:45:41Z sạch → pan-q6 → 06:46:27Z sạch · 06:47:22Z sạch → pan-q7 → 06:48:08Z sạch · 06:48:17Z sạch → mix-pf → 06:48:31Z sạch · 06:48:31Z sạch → duck-pf → 06:48:35Z sạch · 06:48:38Z sạch → audiomix-pf → 06:48:48Z sạch · 06:48:48Z sạch → 1-clip-pf → 06:48:56Z sạch · 06:48:58Z sạch → preview-pf → 06:49:27Z sạch · 06:49:32Z sạch (probe) · 06:49:36Z sạch (probe rvk/kfvol) · 06:49:46Z sạch (tsc) · 06:50:20Z sạch · 06:50:22Z sạch (vite build) · 06:50:34Z sạch · 06:50:40Z sạch (unit) · 06:50:46Z sạch · LIMITS chunk 1/2/3/4/5: 06:51:54Z, 06:52:19Z, 06:52:41Z, 06:53:10Z, 06:54:03Z, 06:54:38Z đều sạch.
- Watcher log: **chỉ 1 file volkey-r1 tồn tại** (`watch-volkey-r1.log` 14 dòng FLAG-HIEN 05:46:03–05:46:29Z — F-248-P2-1, đã copy vào workdir); mọi watcher khác không tạo file nào (= 0 cờ trong các run đó).
- **W1: 0 cửa. DECODE: 2 cửa (P3: S1 05:46:02–05:49:04Z; D1 05:49:48–06:27:44Z). Khoảng trống giữa các cửa: 44 s (S1→D1).** P3 mở DECODE lần đầu 05:46:02.788Z — sau slot (A) 11 s.

## 8. File / bằng chứng

- LIMITS này: `docs/PHASE9_ROUND248_P2_LIMITS.md` (+ `.done` 0 byte sau gate sạch cuối).
- Workdir: `workspace/goals/capcut-clone-video-editor/hidden_files/round248-p2/` — script: `pan248.mjs`, `render248.mjs`, `render248-vk.mjs`, `render248-kfvol-xcheck.mjs`, `volkey248.mjs`, `volkey248-gains.ts/.json`, `kfvol248-xcheck.mjs`, `kfvol248-xcheck-analyze.py`, `kfvol248-xcheck-analyze-run1.py`, `analyze248.py`, `max248.py`, `warmup248.py`, `clock248.py`, `gate248.sh`, `watch-flag248.sh`, `run-heavy248.sh`, `probe248.py`, `rms248.py`, `volkey248-analyze.py`; kết quả JSON: `pan248a/b/c/d/q1/q2/q3/q4/q5/q6/q7-results.json`, `render248-results.json`, `render248-vk-results.json`, `render248-kfvol-xcheck-results.json`, `volkey248-preview-run1-crosscheck.json` (attempt 1 tainted), `volkey248-preview-run1/2/3/4.json`, `volkey248-preview.json` (= run4), `kfvol248-xcheck-results-run1/2.json`, `kfvol248-xcheck-results.json` (= run2); phân tích: `analyze248-results.txt`, `max248-results.txt`, `warmup248-results.txt`, `clock248-results.txt`, `volkey248-analyze-run1xcheck.txt`, `volkey248-analyze-run1/2/3/4.txt`, `kfvol248-analyze-run1/2.txt`; probe: `probe248-6spec.txt`, `probe248-rvk.json`, `probe248-kfvol.json`, `probe248-rvk-kfvol.txt`; watcher: `watch-volkey-r1.log`; `media/`, `out/` (mp4/wav render).
- Workdir postfix: `workspace/goals/capcut-clone-video-editor/hidden_files/round248-p2-postfix/` — `measure248pf-ab-results.json`, `render248pf-duck-results.json`, `render248pf-results.json`, `render248pf-1clip-results.json`, `preview248pf-results.json`, `out/` (flat240/nested240/duck240/oneclip248pf mp4+wav).
- Tham chiếu: `docs/PHASE9_ROUND247_LIMITS.md` (67.431 B / `3014ee52`, parent đóng, ĐỢT SẠCH #30, (q) parent-247 = 29), `docs/PHASE9_ROUND247_P2_LIMITS.md`, `docs/PHASE9_ROUND248_P3_LIMITS.md` (§13.1 cửa DECODE S1/D1 + (A) cơ chế ĐẠT lần 11).
- Log watcher/unit/tsc/build: `/tmp/round248-p2/unit248.log`, `/tmp/round248-p2/tsc248.log`, `/tmp/round248-p2/build248.log`, `/tmp/round248-p2/watch-*.log` (watcher log volkey-r1 đã copy vào workdir; các watcher khác không tạo file nào = 0 cờ).

## 9. Phụ lục reboot #206→#207 (05:26:19Z) — ghi theo thông báo điều phối

**Xác minh trực tiếp (05:39:32Z):** `/proc/stat` btime **1796621179**; `boot_id` **e6adf81d-9fc8-4968-81e2-56c09a163c93**; `uptime -s` = **2026-12-07 05:26:19** — KHỚP với brief (reboot #206→#207 lúc 05:26:19Z, 9m32s trước khi đợt mở). Boot hiện tại vẫn #207 lúc kiểm cuối (06:51:54Z). #206 sống **6.909 s** (1796621179 − 1796614270). Reboot KHÔNG lên kế hoạch, **lần thứ 26 liên tiếp**.

### 9.1 Từng phép đo — xong trước reboot hay sau reboot

| Phép đo | Thời gian (giờ tường) | Boot | Kết quả |
|---|---|---|---|
| MỌI phép đo của P2 (render 6-spec, pan a/b/c/d, render rvk/kfvol, volkey, kfvol, q1–q7, postfix, tsc/build/unit) | 05:39:48–06:50:46Z | #207 | **Xong sau reboot** — reboot xảy ra TRƯỚC khi đợt mở, không ảnh hưởng phép đo nào |
| (Không có phép đo nào của P2 chết theo reboot đợt này) | — | — | — |

### 9.2 Đối chiếu P3

- P3-248 mở DECODE lần đầu 05:46:02.788Z (sau slot (A) 11 s) — cơ chế (A) ĐẠT lần 11 (xem §4.2).
- P3 driver-248 chạy trên boot #207 (smoke BOOT_NUM=207 đúng) — KHỚP boot P2 xác minh trực tiếp lúc mở đợt.
- Không có cửa DECODE nào straddle reboot đợt này (reboot trước khi đợt mở).
