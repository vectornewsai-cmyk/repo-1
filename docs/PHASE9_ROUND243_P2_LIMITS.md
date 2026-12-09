# PHASE9_ROUND243_P2_LIMITS.md — P2-243: Đo lại tone/vid/volkey + đồng hồ media (Editing Core)

**Đợt:** 243 = đợt thứ 51 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — P2 đo lại baseline audio sau khi tone đứt chuỗi 0/56 ở đợt 242. Mở lượt cron 12:35:51 +07 06/12/2026 (05:35:51Z) trên boot #195; **reboot #195→#196 lúc 05:49:08Z GIỮA ĐỢT, lần thứ 15 liên tiếp** (btime 1796536148, boot_id `a8b69959-…` — P2 xác minh trực tiếp qua `/proc/stat` + `uptime -s` + `boot_id`) — rơi vào khe GIỮA volkey run 1 và run 2, KHÔNG làm gián đoạn lần đo nào (xem §6.1). Hạn cờ ~08:00Z, hạn cứng 08:35:51Z 06/12/2026 (15:35:51 +07).
**Boot:** mở trên #195 (btime 1796528179 = 03:36:19Z, boot_id `9356c9d6-…` — khớp (g)-242); #195 sống 7.969 s, chết 05:49:08Z = btime #196 (1796536148, boot_id `a8b69959-…`). Đồng hồ tường chạy NHANH ~33–37 s so với khung epoch/btime ((k)-242: T2 đo ≥37 s) — các mốc giờ tường trong file này lệch tương ứng; mốc reboot dùng khung btime/epoch.
**Nguồn quyết (parent, §14.2-242 — ĐỌC TRỰC TIẾP):** aggregate-242 90.376 B / `2309d2f8` (parent đóng lượt 12:31 +07 06/12, ĐỢT SẠCH #26, 17 bullet (a)–(q), (q) parent-242 = 19 → T10-243 = 20). Parent (b)-242: tone 1/56 VƯỢT (max 0,049037 dB, vượt 0,000037 dB — chuỗi 0/56 3 → 0 ĐỨT; 4 pass đều 0,043–0,049 dB: biên đo, không lỗi render); vid 0/28 ĐẠT (max 0,046499 dB); volkey A ĐẠT (0,151/0,131 dB), case B ĐẠT (0,0273/0,0242 dB — cả hai run đều ĐẠT luôn tiêu chí riêng ≤0,049 dB của P1); parity đa-lá 0,0128 dB ĐẠT. Parent (h)-242: chuỗi DECODE 46 → 50 (F-242-P2-1 của P2 ĐƯỢC ĐẾM). Parent (i)-242: F-242-P2-4 của P2 ĐƯỢC ĐẾM (vi phạm W1); chuỗi W1 GIỮ 0. Parent (k)-242: **lệ đứng MỚI — LUÔN probe start_time từng render, không bao giờ giả định** (flat240.mp4 start_time 0,978 → 0,0, đầu vào byte-identical). Parent (l)-242: F-242-P2-3 — unit test 22 nhóm assert in ✓ PASS nhưng vitest thoát 1 ("No test suite found") thì KHÔNG được ghi "22/22 vitest PASS". Parent (m)-242: đợt 242 ADOPTED = **13/41/40/30**; 111–242 = 1.417/4.343/3.903/3.687; chờ push 204–242 = 480/2.415/2.320/2.280; tổng 1–242 = 2.065/10.213/6.670/6.670. **KHÔNG dùng MEMORY.md / AGENTS.md / `muse.db` làm nguồn quyết.**

## 0. Verdict: TONE ĐẠT 0/56 — VID ĐẠT 0/28 — VOLKEY A/B ĐẠT — ĐỒNG HỒ 4/4 PASS

- **TONE: 0/56 ĐẠT — max đúng 0,046845 dB** (pass b, stereo-mp3-steps, pan −0,5 L, Δ +0,046845). Per-pass max: a 0,044720 / b 0,046845 / c 0,044806 / d 0,046081. Kể cả cửa sổ đầu: 0/64. **Chuỗi 0/56: 0 → 1 (MỚI).** Điều tra biên đo (§3.1): ô vượt đợt 242 (pass c, wav −0,5 R, 0,049037 dB) KHÔNG lặp lại — pass c đợt này max chỉ 0,044806 (thấp nhất 4 pass) dù đổi thứ tự pass (a, c, b, d thay vì a, b, c, d); render 6-spec byte-identical đợt 242; 4 pass gom trong dải hẹp 0,0447–0,0468 dB (biên 0,0021 dB, đợt 242: 0,0052 dB) — **xác nhận 0,049037 dB đợt 242 là biên đo, không phải lỗi render.**
- **VID: 0/28 ĐẠT — max đúng 0,042122 dB** (pass b, pan +0,0 R). Per-pass max: a 0,029434 / b 0,042122 / c 0,041893 / d 0,038163. Kể cả cửa sổ đầu: max 0,042122 dB (0/32).
- **VOLKEY CASE A: ĐẠT — run 1: 0,163 dB; run 2: 0,198 dB; run 3: 0,096 dB (≤0,30 dB).** Không sát giới hạn lần này (đợt 242: 0,151/0,131 dB; đợt 241: 0,297 dB sát giới hạn).
- **VOLKEY CASE B (kfvol237, P1-237 — RIÊNG BIỆT, không gộp với case A): ĐẠT — run 1: 0,0263 dB (ĐẠT luôn tiêu chí riêng ≤0,049 dB của P1); run 2: 0,0653 dB (ĐẠT ≤0,30 dB nhưng VƯỢT tiêu chí riêng ở W1 R −0,0653 dB — F-243-P2-1, xem §6).**
- **PARITY ĐA-LÁ (đã trừ start_time, probe từng render): mix flat↔nested aligned max 0,0000 dB (byte-identical); preview đa-lá aligned max 0,0120 dB — ĐẠT (≤0,1 dB)** (postfix-241: 0,0138 dB; 242: 0,0128 dB). Ducking ΔM1 −1,2185/−1,2381 dB — **byte-identical postfix-241/242**. Audiomix 6-spec **byte-identical postfix-241**. 1-clip R-240-1: timing đúng.
- **ĐỒNG HỒ MEDIA (F-227-P2-2): 4/4 pass ĐẠT (0,966–1,005× trên mọi case) — LẦN ĐẦU 4/4 kể từ khi theo dõi** (đợt 242: 2/4; đợt 241: 1/4). Volkey ct 7,0 @wall 0,985/1,000/1,002×; kfvol 0,821/0,721×. **Đề xuất ĐÓNG F-227-P2-2 — parent quyết** (xem §4).
- **THỬ NGHIỆM (A): CƠ CHẾ — P3 CHƯA mở DECODE tới 06:07Z** (không có thư mục round243-p3, không có marker; chờ xác nhận P3/T10 — slot chỉ tính 10 phút đầu, P3 có thể mở DECODE sau đó nhưng cơ chế tính theo marker đầu tiên trong slot); **5/5 lần nặng chạm slot** (lần thứ 2 liên tiếp); **ĐỒNG HỒ ĐẠT (4/4 pass)** → nếu P3 xác nhận không mở DECODE trong slot thì (A) ĐẠT CẢ HAI TIÊU CHÍ lần đầu; **(A) GIỮ làm lệ đứng cho tới khi parent quyết**.
- **CỬA SỔ ĐẦU (vid): sạch 4/4** (max |Δ| 0,020 dB; kênh R bị tắt nan hoặc ≤ −117,09 dBFS) — chuỗi sạch trở lại sau khi outlier pass b (−0,092 dB) làm đứt ở đợt 242. Tone cửa sổ đầu sạch 4/4 (+0,019…+0,022 dB).
- **F-243-P2-1 (MỚI):** kfvol run 2 W1 R −0,0653 dB vượt tiêu chí riêng ≤0,049 dB của P1 (chỉ tiêu chí riêng; giới hạn đứng case B ≤0,30 dB vẫn ĐẠT).
- **F-242-P2-3 GIỮ:** unit test — 22 nhóm assert đều in ✓ PASS trong stdout, nhưng vitest 5.1.2 thoát 1 ("No test suite found", 0 test) vì file không có `test()`/`it()`. KHÔNG ghi "22/22 vitest PASS" (theo (l)-242).
- **0 VI PHẠM GATE của P2 đợt này:** không có lần ghi file hay chạy nặng nào của P2 lọt cửa W1/DECODE (gate sạch trước/sau mọi lần; watcher không cờ nào — xem §7). **KHÔNG PUSH. P2 không sửa code repo nào.**

## 1. Provenance + baseline đầu đợt

- Aggregate-242: 90.376 B / `2309d2f8` (parent đóng, ĐỢT SẠCH #26, 17 bullet (a)–(q), (q) parent-242 = 19). GAP lúc mở: T01-243 chưa append §170 (DRAFT) — P2 không sửa GAP.
- Baseline 05:42Z (md5): `audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `audioEngine.ts` fb510482, `nestedPreview.ts` 851511a6, `store.ts` 9be646e9, `nestUtils.ts` b5d264f4 — tất cả KHÔNG ĐỔI so với đợt 242. Dist lúc mở: `index-8Lc9feK-.js` ad945e22.
- **Thay đổi trong đợt thuộc luồng khác:** `nestedPreview.ts` đổi md5 851511a6 → bd08dd7f lúc **06:06:35Z** (sau mọi số đo + build của P2 — build của P2 06:02:55Z vẫn cho dist ad945e22 byte-identical; dist hiện tại KHÔNG chứa thay đổi này). P1-243 chưa nộp LIMITS lúc P2 đóng cờ; thay đổi này là của luồng khác, P2 không dùng làm nguồn quyết. `store.ts` ở `apps/web/src/store.ts` (không phải `apps/web/src/lib/store.ts` như LIMITS 242 ghi — đường dẫn cũ sai, md5 9be646e9 khớp).
- Các LIMITS 243 đã nộp lúc P2 đóng cờ: chỉ T01 (survey boot #195, nộp ~05:47Z — nay LỖI THỜI về reboot, xem §6.1). P1/P3/P4/T2/T4/T5/T56/T7/T8/T9 chưa nộp lúc P2 viết file này; P2 không dùng số của họ làm nguồn quyết.

## 2. Phương pháp (quy tắc đo đứng mới được áp dụng ở mọi render)

- **Start_time (lệ đứng (k)-242):** mọi mp4 render ra đều được `ffprobe` lấy `streams[0].start_time` (script `probe243.py`); wav giải mã bằng `ffmpeg -i mp4 -vn -ac 2 -ar 48000` (cùng chuỗi như mọi đợt); cửa sổ RMS render = `[t0 − start_time, t1 − start_time)` (script `rms243.py`). Analyzer in CẢ shifted và unshifted để chứng minh quy tắc đã áp dụng.
- **Tone/vid:** render 6-spec (`render243.mjs`, 6 mp4: pan −1/−0,5/0/+0,5/+1 + vid-p−0,5) + 4 pass pan a–d (`pan243.mjs`, vite preview + Chromium headless, warmup 300 frame trước khi đo). **Đổi thứ tự pass so với 242: a, c, b, d** (điều tra biên đo — xem §3.1). Preview RMS = window RMS trên `AudioWorklet`/`AnalyserNode` theo pan; render RMS = window RMS trên wav đã trừ start_time. Δ = preview − render (dB). Giới hạn đứng: tone ≤ 0,049 dB, vid ≤ 0,12 dB, ngoài cửa sổ đầu.
- **Volkey A:** render `rvk243` (7 s, keyframe volume [0,1) = 1,0; [1,2) = 0,5; [2,3) = 0,4; [3,4) = 0,9; [4,5) = 1,0; [5,6) = 0,7; [6,8) = 0,5) + preview `volkey243.mjs` (3 run phán xét). Gains kỳ vọng từ `computeClipGain` thật (`audioEngine.ts`) qua `volkey243-gains.ts` → 801 điểm, **byte-identical đợt 242**.
- **Volkey B:** render lại `kfvol237` của P1-237 (`render243-kfvol-xcheck.mjs`, wav byte-identical P1-237) + preview `kfvol243-xcheck.mjs` (2 run). W1 = keyframe volume [0,2), W2–W5 = các cửa sổ sau; R1 = ramp chẩn đoán (không phán xét).
- **Postfix-243:** workdir riêng `round243-p2-postfix/` (copy postfix-242, rename 242pf→243pf): mix flat240/nested240 (`render243pf-mix.mjs` + `probeStartTime()`/`alignedRmsWindow()`), ducking (`render243pf-duck.mjs`), audiomix 6-spec (`render243pf.mjs`), 1-clip R-240-1 (`render243pf-1clip.mjs`), preview đa-lá (`preview243pf.mjs` dùng OFF đã probe thay vì hardcode).
- **Đồng hồ media:** ctMax/wall cho mỗi case (pan a–d: 4 case × 4 pass; volkey/kfvol: ct 7,0 @wall). ĐẠT = ≥ 0,90× trên TẤT CẢ case của pass (F-227-P2-2).
- **Thử nghiệm (A):** slot = 10 phút đầu sau khi đợt mở (05:35:51–05:45:51Z). Cơ chế ĐẠT = P3 KHÔNG mở DECODE trong slot; đồng hồ ĐẠT = ≥ 3/4 pass pan ĐẠT (chuẩn các đợt trước).
- **Gate (bài học F-242-P2-1/F-242-P2-4):** trước/sau MỌI lần chạy nặng và MỌI lần ghi file đều `gate243.sh` (7 marker: 3 W1 + 4 DECODE) + `run-heavy243.sh` (watcher ghi log chỉ khi có cờ, log ở /tmp — xem §7 về việc /tmp bị xóa bởi reboot). LIMITS này viết theo chunk, gate-check ngay trước mỗi chunk.
- **Số đo thật, không ước lượng.** Không có mock/fake. P2 không sửa code repo.

## 3. Kết quả đo

### 3.1 TONE — 0/56 ĐẠT (max 0,046845 dB) — CHUỖI 0/56 0 → 1

Render 6-spec: **byte-identical đợt 242** (md5 cả 6 mp4 khớp: pm1 0c5bc256, pm0.5 5f97ac06, p0 34f3d604, p0.5 a6c9a27c, p1 737405b3, vid-p−0,5 43665a55) — p−1 L −27,111829263905214; p−0,5 −27,823727227206135/−35,479950205907265; p0 −27,10951028969746/−27,12601211117; p+0,5 −35,47522759823211/−27,777143986338526; p+1 R −27,11760764447281; vid-p−0,5 −33,837763781194845/−41,55721184283193. **ffprobe start_time = 0,0 cho cả 6 mp4** (clip tại t=0) nên shift = 0; tone là tín hiệu stationary nên RMS toàn file không nhạy shift.

| pass | wav max | mp3 max | max chung | ô vượt |
|---|---|---|---|---|
| a | ~0,045 | **0,044720** (mp3 −0,5 L) | 0,044720 | 0/14 |
| b | ~0,044 | **0,046845** (mp3 −0,5 L) | 0,046845 | 0/14 |
| c | ~0,044 | **0,044806** (mp3 −0,5 R) | 0,044806 | 0/14 |
| d | 0,045566 (wav −0,5 R) | **0,046081** (mp3 −0,5 R) | 0,046081 | 0/14 |
| **tổng** | | | **0,046845** | **0/56** |

(Wav max các pass a/b/c chỉ có giá trị làm tròn 3 chữ số từ analyze243-results.txt — max243.py chỉ in max chung từng pass + top-5; wav max chính xác 6 chữ số chỉ có ở pass d (0,045566 dB, top-5). Max chung từng pass là số chính xác từ max243-results.txt.)

Top-5 Δ tuyệt đối: b mp3 −0,5 L **+0,046845**; d mp3 −0,5 R +0,046081; d wav −0,5 R +0,045566; c mp3 −0,5 R +0,044806; a mp3 −0,5 L +0,044720. Tất cả top-5 đều ở pan −0,5 (cửa sổ nhạy nhất — đã biết từ các đợt trước). **Chuỗi tone 0/56: 0 → 1 (mới).**

Bảng chi tiết Δ (preview − render, dB; ngoài cửa sổ đầu; giá trị tuyệt đối max mỗi ô — làm tròn 3 chữ số từ analyze243-results.txt):

| pan | a-wav | a-mp3 | b-wav | b-mp3 | c-wav | c-mp3 | d-wav | d-mp3 |
|---|---|---|---|---|---|---|---|---|
| −0,5 L | 0,045 | 0,045 | 0,044 | 0,047 | 0,044 | 0,044 | 0,044 | 0,044 |
| −0,5 R | 0,044 | 0,044 | 0,044 | 0,044 | 0,044 | 0,045 | 0,046 | 0,046 |
| 0,0 L | 0,017 | 0,017 | 0,014 | 0,019 | 0,017 | 0,018 | 0,016 | 0,017 |
| 0,0 R | 0,032 | 0,035 | 0,036 | 0,034 | 0,032 | 0,031 | 0,033 | 0,033 |
| +0,5 L | 0,039 | 0,041 | 0,040 | 0,041 | 0,038 | 0,042 | 0,040 | 0,040 |
| +0,5 R | 0,004 | 0,004 | 0,002 | 0,001 | 0,007 | 0,002 | 0,004 | 0,003 |
| +1,0 R | 0,025 | 0,024 | 0,024 | 0,021 | 0,028 | 0,024 | 0,025 | 0,029 |

Kênh bị tắt: R tại pan −1 = nan (im tuyệt đối) ở mọi pass; L tại pan +1 = −209,14…−215,18 dBFS (finite nhưng cực thấp; không còn giá trị −87,81 dBFS như pass b đợt 242).

**Điều tra biên đo — 0,049037 dB đợt 242 là biên đo, KHÔNG phải lỗi render (3 bằng chứng độc lập):**
1. **Render byte-identical:** cả 6 mp4 render 6-spec đợt này có md5 KHỚP TỪNG FILE với đợt 242 (xem đầu §3.1); render.js fac778ec, media md5, spec JSON đều không đổi. Cùng một render, đợt 242 đo 0,049037 dB, đợt này đo tối đa 0,046845 dB — chênh lệch nằm ở phía preview/đo, không phải render.
2. **Đổi thứ tự pass không kéo ô vượt theo:** đợt này chạy theo thứ tự a, c, b, d (242: a, b, c, d). Pass c — pass vượt ở đợt 242 — đợt này max chỉ 0,044806 dB (thấp nhất 4 pass); ô vượt không đi theo pass c cũng không đi theo vị trí thứ 3 (pass b ở vị trí thứ 3 đợt này max 0,046845 dB, vẫn dưới giới hạn).
3. **Dải đo thu hẹp:** 4 pass gom trong 0,0447–0,0468 dB (biên 0,0021 dB; đợt 242: 0,0439–0,0490 dB, biên 0,0052 dB). Max đợt này thấp hơn giới hạn 0,0022 dB; max đợt 242 vượt giới hạn chỉ 0,000037 dB (0,08%) — cùng một phân bố biên đo, đợt 242 chạm đúng đuôi trên.

### 3.2 VID — 0/28 ĐẠT (max 0,042122 dB)

| pass | max | ô vượt | vị trí max |
|---|---|---|---|
| a | 0,029434 | 0/7 | pan +0,5 L |
| b | **0,042122** | 0/7 | pan +0,0 R |
| c | 0,041893 | 0/7 | pan −0,5 L |
| d | 0,038163 | 0/7 | pan −0,5 L |
| **tổng** | **0,042122** | **0/28** | |

Top-5 Δ: b +0,0 R +0,042122; c −0,5 L +0,041893; d −0,5 L +0,038163; d +0,0 R +0,037072; b +1,0 R +0,035715.

Bảng chi tiết Δ (preview − render, dB; ngoài cửa sổ đầu):

| pan | a | b | c | d |
|---|---|---|---|---|
| −0,5 L | 0,003 | 0,027 | 0,042 | 0,038 |
| −0,5 R | 0,013 | 0,017 | 0,030 | 0,027 |
| 0,0 L | 0,011 | 0,020 | 0,026 | 0,032 |
| 0,0 R | 0,017 | **0,042** | 0,030 | 0,037 |
| +0,5 L | 0,029 | 0,017 | 0,027 | 0,030 |
| +0,5 R | 0,000 | 0,003 | 0,002 | 0,001 |
| +1,0 R | 0,024 | 0,036 | 0,026 | 0,022 |

### 3.3 SWEEP — 0 dropout thật × 4 pass; first-sound 33/96/22/6 ms

| pass | frames | totalMs | firstSound (wall) | firstSound ct | dropout thật | loop-wrap |
|---|---|---|---|---|---|---|
| a | 438 | 7.314 | 33 ms | 0,043 | 0 | 0/16 |
| b | 434 | 7.325 | 96 ms | 0,013 | 0 | 0/16 |
| c | 426 | 7.312 | 22 ms | 0,053 | 0 | 0/16 |
| d | 436 | 7.317 | 6 ms | 0,000 | 0 | 0/16 |

First-sound nhanh ở cả 4 pass (tối đa 96 ms; đợt 242: 41/163/44/99 ms) — nhất quán với đồng hồ khỏe đợt này (xem §4).

### 3.4 CỬA SỔ ĐẦU (pan −1) — CHỈ QUAN SÁT, LOẠI KHỎI MAX PHÁN XÉT (k)-229

**Tone (Δ L):** a +0,019 / b +0,019 / c +0,022 / d +0,019 (wav); a +0,020 / b +0,020 / c +0,022 / d +0,021 (mp3) — **sạch 4/4**, trong phong độ mọi đợt.
**Vid (Δ L):** a −0,013 / b −0,012 / c −0,020 / d +0,000 — **sạch 4/4, max |Δ| 0,020 dB** (đợt 242: pass b −0,092 dB outlier).

Bằng chứng KHÔNG còn ramp khởi động (đối chiếu trực tiếp với §3.4-242):
- Cửa sổ lấy mẫu vid của 4 pass: a ct 0,43–1,03 s; b ct 0,35–0,93 s; c ct 0,35–0,92 s; d ct 0,28–0,83 s — pass d bắt sớm nhất (0,28 s, sớm hơn cả pass b đợt 242: 0,19–0,58 s) nhưng Δ = 0,000 dB.
- Kênh R bị tắt của vid trong cửa sổ đó: a **nan**, b **−136,15 dBFS**, c **nan**, d **−117,09 dBFS** — đều im tuyệt đối hoặc ≤ −117 dBFS (đợt 242 pass b: −79,11 dBFS, còn năng lượng đo được).
- **Chuỗi "4/4 pass sạch cửa sổ đầu (vid)": đứt ở 242 → SẠCH LẠI ở 243.** Outlier đợt 242 là sự kiện một lần gắn với đồng hồ chậm (pass b vid 0,63×), không phải lỗi render — đợt này đồng hồ khỏe (vid 0,966–1,004×) thì outlier biến mất.

### 3.5 LOẠI TRỪ ÁP DỤNG (giữ nguyên lệ các đợt trước)

- **Cửa sổ đầu (pan −1)** loại khỏi max phán xét tone/vid theo (k)-229 (ghi rõ ở §3.4).
- **R1 ramp (kfvol)** là chẩn đoán, không phán xét.
- **Volkey [0,1)** là cửa sổ đầu, loại khỏi max phán xét case A (giới hạn ≤0,30 dB áp cho [1,8)).
- **Kfvol run-2 lần thử 1 của đợt 242** không liên quan đợt này; đợt này cả hai run kfvol đều chạy trọn vẹn lần đầu.
- **P2 không gặp entry hỏng nào** trong đợt này (không có file paths NUL như lệ r228).

### 3.6 RENDER ĐỐI CHIẾU 6-SPEC — start_time = 0,0 cả 6 mp4

`render243.mjs` chạy 05:42:52–05:43:02Z (trong slot (A), trên boot #195, bundle 8Lc9feK-). ffprobe `probe243-6spec.txt`: start_time = 0,0 cho cả 6 mp4 (clip tại t=0) → cửa sổ render shifted = unshifted; analyzer in cả hai bộ số, khớp nhau. Giá trị RMS render byte-identical đợt 242 (md5 khớp từng file — xem §3.1) — render.js fac778ec không đổi, không có drift.

### 3.7 UI — 5/5 × 4 pass

Mỗi pass a–d: MixerPanel mở ✓; Pan track → store 0,5 ✓; label R50 ✓; về 0 ✓; không lỗi console liên quan. **20/20 check.**

### 3.8 INPUT RMS (decodeAudioData, pass a — giống hệt cả 4 pass)

wav/mp3: L/R 0,0442 (−27,09 dBFS); vid: L 0,0441 (−27,11), R 0,0442 (−27,10). Khớp render (−27,11/−27,13 dBFS) trong 0,04 dB — đầu vào không đổi. Cả 4 pass a–d cho cùng các giá trị input (JSON ghi giống hệt tới chữ số cuối).

### 3.9 VOLKEY CASE A — ĐẠT (run 1: 0,163 dB; run 2: 0,198 dB; run 3: 0,096 dB)

Render `rvk243` (05:47:26–05:47:32Z, boot #195, bundle 8Lc9feK-): các cửa sổ byte-identical rvk242 — [0,1) −28,67/−28,66; [1,2) −33,73/−33,60; [2,3) −34,30/−34,31; [3,4) −28,99/−29,00; [4,5) −28,14/−28,13; [5,6) −30,97/−30,97; [6,7)/[7,8) −33,12/−33,12. **start_time 0,0** (probe243-rvk.json); `rvk243.wav` md5 `e332aa90…` — byte-identical rvk242. Analyzer in cả shifted (= unshifted, st=0) và unshifted — khớp nhau, chứng minh quy tắc đã áp dụng.

| run | thời gian (Z) | frames | wall | ctMax | firstSound | ct 7,0 @wall | clock | max ngoài [0,1) | ô > 0,12 dB | verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 05:47:40–05:49:11 | 5.233 | 90,04 s | 7,98 | 85,8 ms | 7,11 s | 0,985× | **0,163 dB** ([1,2) L +0,163) | 3/14 | **ĐẠT** |
| 2 | 05:50:06–05:51:36 | 5.397 | 90,01 s | 7,98 | 49,2 ms | 7,00 s | 1,000× | **0,198 dB** ([1,2) L +0,198) | 3/14 | **ĐẠT** |
| 3 | 05:52:07–05:53:37 | 5.402 | 90,02 s | 7,98 | 12,3 ms | 6,99 s | 1,002× | **0,096 dB** ([1,2) L +0,096) | 0/14 | **ĐẠT** |

Run 1 kết thúc trước reboot #195→#196 (reboot 05:49:08Z khung btime ≈ 05:49:41Z giờ tường — sau gate 05:49:33Z của run 1, trước gate 05:50:04Z của run 2; xem §6.1). Run 2/3 chạy trên #196, gate sạch trước/sau, watcher chạy (0 cờ). Cả 3 run đều trên bundle 8Lc9feK- (không có rebuild dist giữa các run).

Bảng Δ chi tiết (preview − render, dB; L/R):

| cửa sổ | run 1 | run 2 | run 3 |
|---|---|---|---|
| [0,1) (loại) | −0,615/−0,624 | −0,874/−0,884 | −0,837/−0,846 |
| [1,2) | **+0,163**/+0,024 | **+0,198**/+0,059 | **+0,096**/−0,042 |
| [2,3) | −0,153/−0,146 | −0,194/−0,188 | −0,088/−0,078 |
| [3,4) | −0,086/−0,079 | −0,078/−0,070 | −0,049/−0,039 |
| [4,5) | +0,059/+0,046 | +0,056/+0,044 | +0,043/+0,029 |
| [5,6) | +0,068/+0,071 | +0,066/+0,067 | +0,040/+0,041 |
| [6,7) | +0,019/+0,020 | +0,016/+0,016 | +0,016/+0,016 |
| [7,8) | −0,100/−0,100 | −0,094/−0,093 | −0,096/−0,094 |

Nhận xét: run 3 có max thấp nhất (0,096 dB) và 0/14 ô >0,12 dB — lần đầu cả 3 run đều dưới 0,20 dB (đợt 242: 0,238/0,151/0,131 dB; đợt 241: 0,297 dB). Đỉnh mọi run đều ở [1,2) L — cửa sổ nhạy nhất của case A, đã biết từ các đợt trước. **Case A KHÔNG sát giới hạn lần này** (max 0,198 dB so với giới hạn 0,30 dB — biên 0,102 dB).

### 3.10 VOLKEY CASE B (kfvol237, P1-237) — ĐẠT (run 1: 0,0263 dB; run 2: 0,0653 dB)

Render `kfvol237` (05:55:56–05:56:00Z, boot #196): wav md5 `ded03b967b058f5ba298a2289065ad74` — **byte-identical P1-237/242**. **start_time 0,0** (probe243-kfvol.json); analyzer in shifted (= unshifted) + unshifted render để đối chiếu.

| run | thời gian (Z) | boot | frames | wall | endCt | ct 7,0 @wall | clock | max \|Δ\| | W1 | verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 05:56:10–05:56:45 | #196 | 485 | 9,44 s | 7,92 | 8,53 s | 0,821× | **0,0263 dB** | +0,0136/−0,0178 | **ĐẠT (cả tiêu chí riêng)** |
| 2 | 05:56:57–05:57:29 | #196 | 478 | 10,63 s | 7,94 | 9,70 s | 0,721× | **0,0653 dB** | −0,0359/**−0,0653** | **ĐẠT (vượt tiêu chí riêng)** |

Bảng Δ chi tiết (L/R, dB):

| cửa sổ | run 1 | run 2 |
|---|---|---|
| W1 [0,2) | +0,0136/−0,0178 | −0,0359/**−0,0653** |
| W2 | +0,0263/+0,0071 | +0,0242/+0,0083 |
| W3 | +0,0031/+0,0017 | +0,0015/+0,0022 |
| W4 | +0,0065/+0,0031 | +0,0074/+0,0041 |
| W5 | +0,0043/+0,0042 | +0,0051/+0,0022 |
| R1 (chẩn đoán) | +0,5750/+0,3760 | +0,5034/+0,3026 |

W2–W5 khớp P1 trong 0,003 dB cả hai run (như đợt 242). **Run 1 ĐẠT luôn tiêu chí riêng ≤0,049 dB của P1; run 2 VƯỢT tiêu chí riêng ở W1 R (−0,0653 dB, vượt 0,0163 dB) nhưng vẫn ĐẠT giới hạn đứng case B ≤0,30 dB với biên lớn (0,235 dB)** — F-243-P2-1, xem §6. W1 là cửa sổ ồn nhất của case B (đợt 241 W1 R −0,051/−0,064 dB cũng vượt tiêu chí riêng; đợt 242 cả hai run đều dưới 0,049). Lưu ý: header script kfvol analyze vẫn in "build ybuJUXAO" (chuỗi stale từ đợt 241 — rename chỉ thay "241"); bundle thật ghi trong JSON (8Lc9feK-, md5 ad945e22).

### 3.11 ĐO LẠI KIỂU POSTFIX (round243-p2-postfix) — PARITY 0,0120 dB ĐẠT

Workdir `round243-p2-postfix/` (copy postfix-242, rename 242pf→243pf). Main run đợt 243 đã chạy trên render.js fac778ec từ đầu nên đây là đo lại độc lập, không phải đo sau fix như postfix-241.

**Mix flat240/nested240 (05:57:58–05:58:28Z):** PSNR inf cả hai cặp; frame identical (t=0,5 đen; t=2 R253; t=4/6,2 B254; t=7,5 đen); S1/S2 flat↔nested d = 0,0000. **Aligned (đã trừ start_time) flat↔nested max |Δ| = 0,0000 dB** — W1/W2/W3 dLa/dRa đều 0 (wav byte-identical: flat240.wav = nested240.wav = `9247185e…`; mp4 byte-identical `6318429b…`). **start_time = 0,978 cả hai** (đợt 242: flat 0,0 / nested 0,978 — xem §3.12).

**Ducking (05:58:52–05:58:59Z):** start_time 0,0 cả hai; M0 −27,092/−27,139 (music alone = input −27,095 ✓); **M1 Δ = −1,2185/−1,2381 dB — identical postfix-241/242.** Ducking giữ nguyên chính xác.

**Audiomix 6-spec (05:59:04–05:59:18Z):** cả 6 wav **byte-identical postfix-241** (md5: 921be1f1, 02f78807, 450a043c, 42f8927e, c9943822, d646d1db5); start_time 0,0 cả 6.

**1-clip R-240-1 (05:59:50–06:00:03Z):** `oneclip243pf.mp4` start_time 0,978; wav md5 `1b0e264c…` — **byte-identical oneclip242pf**; tone từ wav ~0,02 s tới 5,52 s, im tuyệt đối sau 5,6 s — **timing đúng, fix R-240-1 giữ.**

**Preview đa-lá (06:00:57–06:01:29Z):** OFF đã probe 0,978 (không hardcode); warmup 363 frame; nested-audio 349 frame, 6,26 s, endT 6,41. **Aligned max |Δ| = 0,0120 dB — ĐẠT (≤0,1 dB)**, tái hiện postfix-241 (0,0138 dB) và 242 (0,0128 dB). Per-window aligned: W1 +0,0069/−0,0091; W2 +0,0055/+0,0004; W3 +0,0120/+0,0086. Misaligned max 2,9147 dB (cùng cơ chế lệch cửa sổ).

### 3.12 start_time KHÔNG ỔN ĐỊNH — XÁC NHẬN LẠI LẦN THỨ 3

| render | start_time đợt 243 | đợt 242 | postfix-241 |
|---|---|---|---|
| flat240.mp4 | **0,978** | 0,0 | 0,978 |
| nested240.mp4 | 0,978 | 0,978 | 0,978 |
| 6-spec (×6) | 0,0 | 0,0 | 0,0 |
| rvk243.mp4 | 0,0 | 0,0 | 0,0 |
| kfvol237.mp4 | 0,0 | 0,0 | 0,0 |
| duck240/duck240off | 0,0 | 0,0 | 0,0 |
| flat240s/nested240s | 0,0 | — | — |
| oneclip243pf.mp4 | 0,978 | 0,978 | 0,978 |

`flat240.mp4` start_time **đổi lại 0,978** đợt này (đợt 242: 0,0; postfix-241: 0,978), với đầu vào byte-identical (spec JSON, media md5, render.js fac778ec đều không đổi; wav md5 `9247185e…` = postfix-241, khác `5fc2ecd2…` của 242). Đây là lần thứ 3 ghi nhận start_time lật giữa các lần render (241→242: 0,978→0,0; 242→243: 0,0→0,978). **Lệ đứng (k)-242 ĐÃ ĐƯỢC ÁP DỤNG KHẮP NƠI đợt này:** mọi phép đo parity đều probe start_time từng render trước khi tính cửa sổ (probe243-6spec.txt, probe243-rvk.json, probe243-kfvol.json, measure243pf-ab-results.json `start_time`, render243pf-duck-results.json `start_time`, preview243pf OFF đã probe). Parity aligned giữ trong mọi trường hợp (mix 0,0000 dB; preview 0,0120 dB) — lệch cửa sổ không còn làm sai verdict.

## 4. Đồng hồ media (F-227-P2-2) + thử nghiệm (A)

### 4.1 Đồng hồ pan a–d (ctMax/wall từng case)

| pass | wav | mp3 | sweep | vid | verdict |
|---|---|---|---|---|---|
| a | 0,995× | 1,005× | 0,998× | 1,004× | **ĐẠT** |
| b | 1,000× | 1,003× | 0,980× | 0,986× | **ĐẠT** |
| c | 0,973× | 0,985× | 0,982× | 0,969× | **ĐẠT** |
| d | 0,991× | 0,997× | 0,985× | 0,966× | **ĐẠT** |

**4/4 pass ĐẠT ≥0,90× trên mọi case → F-227-P2-2 ĐỀ XUẤT ĐÓNG** (đợt 242: 2/4; đợt 241: 1/4). Đây là lần đầu tiên kể từ khi theo dõi (đợt 227) cả 4 pass pan đều đạt trên mọi case — clock chậm nhất toàn đợt chỉ 0,966× (pass d vid), so với đợt 242 chậm nhất 0,55× (pass b sweep). Clock khỏe cũng giải thích: first-sound nhanh nhất từ trước tới nay ở 3/4 pass (6–33 ms), và outlier cửa sổ đầu vid biến mất (xem §3.4).

Đồng hồ volkey/kfvol (ct 7,0 @wall): volkey run 1 0,985× / run 2 1,000× / run 3 1,002× (đợt 242: 0,876/0,808/0,514×); kfvol run 1 0,821× / run 2 0,721× (đợt 242: 0,500/0,691×). Kfvol chậm hơn pan/volkey vì case này đo kèm meter sampling (485 mẫu trong 9,44–10,63 s wall) — nhưng vẫn tốt hơn hẳn đợt 242. Clock chậm ở kfvol không ảnh hưởng parity (case B max 0,0263/0,0653 dB, vẫn đạt).

### 4.2 Thử nghiệm (A) — CƠ CHẾ CHỜ XÁC NHẬN P3; ĐỒNG HỒ ĐẠT; (A) GIỮ LÀM LỆ ĐỨNG

- **Cơ chế: CHƯA CÓ DECODE tới 06:07Z.** P3-243 chưa tạo thư mục làm việc, chưa có marker DECODE-MEASURING nào xuất hiện trong suốt thời gian P2 làm việc (gate kiểm 06:07:03Z sạch). Tuy nhiên verdict cơ chế thuộc về P3/T10 (P3 xác nhận marker đầu tiên của mình có nằm trong slot 05:35:51–05:45:51Z hay không) — P2 chỉ ghi nhận: không có DECODE nào trong thời gian P2 quan sát.
- **5/5 lần nặng chạm slot (lần thứ 2 liên tiếp; đợt 242: 5/5 lần đầu tiên):** render 05:42:52–05:43:02Z ✓ trong slot; pan-a 05:43:19–05:44:07Z ✓; pan-c 05:44:14–05:45:00Z ✓; pan-b 05:45:02–05:45:47Z ✓; pan-d 05:45:51–05:46:36Z (bắt đầu đúng mốc cuối slot 05:45:51Z, kết thúc 45 s sau slot). Watcher log rỗng = 0 cờ trong các lần chạy này (log ở /tmp — xem §7 về việc /tmp bị xóa bởi reboot; gate trước/sau mọi lần đều sạch).
- **Đồng hồ: ĐẠT** (4/4 pass pan ĐẠT; chuẩn ≥3/4). Nếu P3 xác nhận cơ chế, (A) sẽ ĐẠT CẢ HAI TIÊU CHÍ lần đầu tiên kể từ khi thử nghiệm bắt đầu. **(A) GIỮ làm lệ đứng cho tới khi parent quyết** — P2 không tự chốt (A).

## 5. Baseline cuối đợt + kiểm chứng độc lập (tsc / vite build / unit)

Baseline cuối đợt (06:06Z, md5): `audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `audioEngine.ts` fb510482, `store.ts` 9be646e9, `nestUtils.ts` b5d264f4 — KHÔNG ĐỔI so với đầu đợt. **Ngoại lệ: `nestedPreview.ts` 851511a6 → bd08dd7f lúc 06:06:35Z** (sau mọi số đo + build của P2; xem §1). Dist sau build của P2: `index-8Lc9feK-.js` ad945e22 (byte-identical bản đầu đợt — build của P2 không đổi gì).

- **tsc: exit 0, 0 lỗi** — cả `npx tsc --noEmit -p apps/web/tsconfig.json` (06:01:35–06:02:10Z) và `npx tsc --noEmit` từ `apps/web/` (06:02:55Z). 4 lỗi `nestedPreview.ts` của đợt 241 đã hết từ đợt 242 (P1-241 sửa, file md5 851511a6 không đổi trong đợt 243 cho tới 06:06:35Z — sau khi tsc chạy; tsc không chạy lại sau thay đổi này vì thay đổi thuộc luồng khác).
- **vite build: PASS** — `npx vite build` 06:02:55–06:03:10Z, built 13,72 s, exit 0; dist byte-identical (ad945e22). Cảnh báo chunk >500 kB (đã có từ trước, không mới).
- **Unit test `audioEngine212P2.test.ts`: 22 nhóm assert đều in ✓ PASS trong stdout + dòng "22 nhóm assert PASS (audioEngine212P2 + 213 balance)", NHƯNG vitest 5.1.2 thoát 1** — "Error: No test suite found in file …" (0 test) vì file không chứa `test()`/`it()` nào (assert chạy ở import time). Không có binary vitest local trong repo (`node_modules/.bin/vitest` vắng; script `test:unit` ở root chạy render self-test, không phải vitest). **KHÔNG ghi "22/22 vitest PASS"** — chỉ ghi: 22 nhóm assert PASS trong output; vitest thoát 1 vì thiếu test suite (F-242-P2-3 GIỮ, theo (l)-242).
- **P2 không sửa code repo nào.** Thay đổi trong đợt thuộc luồng khác: `nestedPreview.ts` 06:06:35Z (xem §1/§5).

## 6. Giới hạn, nợ và các F

- **F-243-P2-1 (MỚI):** kfvol run 2 W1 R −0,0653 dB vượt tiêu chí riêng ≤0,049 dB của P1 (run 1: 0,0263 dB, đạt cả tiêu chí riêng; run 2 W1 L −0,0359 dB cũng trong tiêu chí riêng, chỉ R vượt). Giới hạn đứng case B ≤0,30 dB vẫn ĐẠT với biên 0,235 dB. W1 là cửa sổ ồn nhất của case B (đợt 241 W1 R −0,051/−0,064 dB cũng vượt tiêu chí riêng; đợt 242 cả hai run đều dưới 0,049). Cần theo dõi ở đợt 244: nếu W1 R lại vượt tiêu chí riêng thì đó là biến thiên hệ thống của cửa sổ đầu kfvol, không phải sự kiện một lần.
- **F-242-P2-3 GIỮ:** unit test không có test suite — vitest thoát 1 dù 22 nhóm assert PASS (xem §5). Không phải lỗi code; cần luồng sở hữu file quyết định có bọc assert thành `test()` hay không.
- **F-227-P2-2 ĐỀ XUẤT ĐÓNG:** đồng hồ media 4/4 pass ĐẠT (xem §4.1) — lần đầu 4/4. Parent quyết (T10-243 ghi nhận).
- **0 vi phạm gate của P2 đợt này** (xem §7).

### 6.1 Ảnh hưởng của reboot #195→#196 (05:49:08Z) — điều phối yêu cầu ghi rõ

- **Reboot: #195→#196 lúc 05:49:08Z khung btime** (`/proc/stat` btime 1796536148; `uptime -s` = 2026-12-06 05:49:08; boot_id `a8b69959-304b-442b-954c-d167b9ed5c90`). **Lần thứ 15 liên tiếp** không lên kế hoạch; xảy ra GIỮA ĐỢT 243 (13m17s sau khi đợt mở 05:35:51Z). #195 sống 7.969 s (1796536148 − 1796528179).
- **Harness P2 KHÔNG bị gián đoạn lần đo nào:** reboot rơi vào khe giữa volkey run 1 và run 2 — run 1 kết thúc (script) ~05:49:11Z giờ tường ≈ 05:48:34–05:48:38Z khung btime (giờ tường nhanh ~33–37 s), gate + `cp` run1 xong 05:49:33Z giờ tường (≈ 05:48:56–05:49:00Z btime, trước reboot 05:49:08Z); run 2 bắt đầu gate 05:50:04Z giờ tường (≈ 05:49:27–05:49:31Z btime, sau reboot). Cả 3 volkey run đều exit 0, đủ frames (5.233/5.397/5.402), JSON nguyên vẹn trong hidden_files. Pan a–d, render 6-spec, render-vk đều kết thúc trước reboot; kfvol, postfix, tsc, vite build, unit đều chạy trên #196 sau reboot.
- **/tmp bị xóa bởi reboot** (watcher log pre-reboot mất file — các log watcher của render6/pan-a–d/volkey-run1 đều ở /tmp/round243-p2; nội dung đã ghi trong output exec: gate sạch trước/sau mọi lần, không cờ nào được tạo — watcher chỉ tạo file log khi có cờ, và không file nào tồn tại trước reboot theo kiểm tra lúc đó). Post-reboot, P2 tạo lại /tmp/round243-p2; các watcher log sau reboot cũng không tồn tại (= 0 cờ).
- **T01-243 nay LỖI THỜI (cùng mẫu (n)(12)-242):** T01-243 nộp ~05:47Z ghi "KHÔNG có reboot mới trong đợt 243 tính đến lúc nộp cờ" — ĐÚNG tại thời điểm viết, nay sai vì reboot 05:49:08Z xảy ra sau đó 2 phút. Không phải lỗi của T01; T10-243/T01-244 ghi nhận reboot #195→#196.
- **Đối chiếu P3:** P3-243 chưa tạo thư mục làm việc lúc P2 đóng cờ (06:07Z) — P2 không có số P3 để đối chiếu; (A) cơ chế chờ P3 xác nhận (xem §4.2).
- **Nợ đứng:** (1) start_time mp4 không ổn định giữa các lần render (§3.12) — lệ probe-từng-render đã ghi và đã áp dụng; (2) kfvol W1 R vượt tiêu chí riêng ở run 2 (F-243-P2-1) — theo dõi đợt 244; (3) stale string "build ybuJUXAO" trong script kfvol analyze (cosmetic, từ đợt 241); (4) `test:unit` root không chạy vitest — luồng sở hữu quyết; (5) `nestedPreview.ts` đổi 06:06:35Z sau mọi số đo của P2 — dist chưa rebuild chứa thay đổi này, P1-243/T10 ghi nhận.
- **W1: 0 cửa** trong thời gian P2 làm việc (không có marker W1-ACTIVE nào xuất hiện; gate kiểm liên tục sạch). **DECODE: 0 cửa** trong thời gian P2 làm việc (không có marker DECODE-MEASURING nào; P3 chưa mở). **KHÔNG push. KHÔNG binary trong batch.**

## 7. Gate log đầy đủ (7 marker: 3 W1 + 4 DECODE)

Sạch trước/sau mọi lần chạy nặng và mọi lần ghi file; KHÔNG có cửa nào trong đợt làm việc của P2:

- 05:42:31Z sạch (baseline) · 05:42:52Z sạch → render 6-spec → 05:43:02Z sạch · 05:43:19Z sạch → pan-a → 05:44:09Z sạch · 05:44:14Z sạch → pan-c → 05:45:00Z sạch · 05:45:02Z sạch → pan-b → 05:45:48Z sạch · 05:45:51Z sạch → pan-d → 05:46:37Z sạch · 05:47:30Z sạch → render-vk → 05:47:32Z sạch · 05:47:40Z sạch → volkey run 1 → **05:49:33Z sạch** · **reboot #195→#196 05:49:08Z khung btime** (giữa hai gate, xem §6.1) · 05:50:04Z sạch → volkey run 2 → 05:52:01Z sạch · 05:52:06Z sạch → volkey run 3 → 05:53:58Z sạch.
- 05:55:50Z sạch (sau reboot) · 05:55:56Z sạch → render-kfvol → 05:56:00Z sạch · 05:56:09Z sạch → kfvol run 1 → 05:56:47Z sạch · 05:56:56Z sạch → kfvol run 2 → 05:57:31Z sạch · 05:57:58Z sạch → mix-pf → 05:58:30Z sạch · 05:58:51Z sạch → duck-pf → 05:59:00Z sạch · 05:59:04Z sạch → audiomix-pf → 05:59:18Z sạch · 05:59:49Z sạch → 1-clip-pf → 06:00:03Z sạch · 06:00:57Z sạch → preview-pf → 06:01:29Z sạch · tsc/build/unit: 06:01:35Z, 06:02:10Z, 06:02:55Z, 06:03:10Z, 06:03:38Z, 06:03:44Z, 06:03:55Z đều sạch · LIMITS chunk 1/2/3: 06:08:03Z, 06:08:58Z, 06:09:55Z, 06:10:04Z, 06:10:48Z đều sạch.
- Watcher log: **không file log nào được tạo** (watcher chỉ tạo file khi có cờ) — 0 cờ trong toàn bộ đợt làm việc của P2. Các log watcher pre-reboot mất cùng /tmp khi reboot xóa (xem §6.1); nội dung gate đã ghi trong output exec từng lần chạy.
- **W1: 0 cửa. DECODE: 0 cửa.** P3-243 chưa mở DECODE tới 06:07Z (không có thư mục round243-p3, không có marker).

## 8. File / bằng chứng

- LIMITS này: `docs/PHASE9_ROUND243_P2_LIMITS.md` (+ `.done` 0 byte sau gate sạch cuối).
- Workdir: `workspace/goals/capcut-clone-video-editor/hidden_files/round243-p2/` — script: `pan243.mjs`, `render243.mjs`, `render243-vk.mjs`, `render243-kfvol-xcheck.mjs`, `volkey243.mjs`, `volkey243-gains.ts/.json`, `kfvol243-xcheck.mjs`, `analyze243.py`, `max243.py`, `warmup243.py`, `gate243.sh`, `watch-flag243.sh`, `run-heavy243.sh`, `probe243.py`, `rms243.py`; kết quả JSON: `pan243a/b/c/d-results.json`, `render243-results.json`, `render243-vk-results.json`, `render243-kfvol-xcheck-results.json`, `volkey243-preview-run1/2/3.json`, `kfvol243-xcheck-results-run1/2.json`; phân tích: `analyze243-results.txt`, `max243-results.txt`; probe: `probe243-6spec.txt`, `probe243-rvk.json`, `probe243-kfvol.json`; `media/`, `out/` (mp4/wav render).
- Workdir postfix: `workspace/goals/capcut-clone-video-editor/hidden_files/round243-p2-postfix/` — `measure243pf-ab-results.json`, `render243pf-duck-results.json`, `render243pf-results.json`, `render243pf-1clip-results.json`, `preview243pf-results.json`, `out/` (flat240/nested240/duck240/oneclip243pf mp4+wav).
- Tham chiếu: `docs/PHASE9_ROUND242_LIMITS.md` (90.376 B / `2309d2f8`, parent đóng, ĐỢT SẠCH #26, 17 bullet (a)–(q), (q) parent-242 = 19), `docs/PHASE9_ROUND242_P2_LIMITS.md` (36.498 B / `77d18e0f`), `docs/PHASE9_ROUND241_P2_POSTFIX_LIMITS.md`, `docs/PHASE9_ROUND243_T01_LIMITS.md` (nộp ~05:47Z — nay lỗi thời về reboot, xem §6.1).
- Log watcher/unit/tsc/build: `/tmp/round243-p2/unit.log`, `/tmp/round243-p2/unit-full.log` (post-reboot; pre-reboot watcher log mất theo /tmp, xem §6.1/§7).

## 9. Phụ lục reboot #195→#196 (05:49:08Z) — ghi theo thông báo điều phối

**Xác minh trực tiếp (lượt bổ sung này, 06:13Z):** `/proc/stat` btime **1796536148**; `boot_id` **a8b69959-304b-442b-954c-d167b9ed5c90**; `uptime -s` = **2026-12-06 05:49:08** — KHỚP TỪNG SỐ với thông báo điều phối. Boot hiện tại vẫn #196 lúc kiểm. #195 sống **7.969 s** (1796536148 − 1796528179). Reboot KHÔNG lên kế hoạch, **lần thứ 15 liên tiếp**. LIMITS này nguyên vẹn lúc bổ sung (38.514 B / `858e1353`, không bị luồng nào khác sửa).

### 9.1 Từng phép đo — xong trước reboot hay chết theo reboot

| Phép đo | Thời gian (giờ tường) | Boot | Kết quả |
|---|---|---|---|
| Render 6-spec (tone/vid đối chiếu) | 05:42:52–05:43:02Z | #195 | **Xong trước reboot** — 6 mp4 byte-identical đợt 242 |
| Pan a (tone/vid/sweep/UI) | 05:43:19–05:44:07Z | #195 | **Xong trước reboot** |
| Pan c | 05:44:14–05:45:00Z | #195 | **Xong trước reboot** |
| Pan b | 05:45:02–05:45:47Z | #195 | **Xong trước reboot** |
| Pan d | 05:45:51–05:46:36Z | #195 | **Xong trước reboot** |
| Render rvk243 (volkey A) | 05:47:26–05:47:32Z | #195 | **Xong trước reboot** — wav byte-identical rvk242 |
| Volkey A run 1 | 05:47:40–~05:49:11Z | #195 | **Xong trước reboot** — script kết thúc ~05:49:11Z giờ tường ≈ 05:48:34–05:48:38Z khung btime; gate + `cp` run1 xong 05:49:33Z giờ tường (≈ 05:48:56–05:49:00Z btime), trước reboot 05:49:08Z btime; JSON nguyên vẹn |
| Volkey A run 2 | 05:50:06–05:51:36Z | **#196** | Chạy sau reboot, exit 0, đủ 5.397 frame |
| Volkey A run 3 | 05:52:07–05:53:37Z | **#196** | Chạy sau reboot, exit 0, đủ 5.402 frame |
| Render kfvol237 (volkey B) | 05:55:56–05:56:00Z | #196 | Chạy sau reboot — wav byte-identical P1-237 |
| Kfvol run 1 / run 2 | 05:56:10–05:57:29Z | #196 | Chạy sau reboot, cả hai trọn vẹn lần đầu |
| Postfix (mix/duck/audiomix/1-clip/preview) | 05:57:58–06:01:29Z | #196 | Chạy sau reboot, exit 0 toàn bộ |
| tsc / vite build / unit | 06:01:35–06:03:55Z | #196 | Chạy sau reboot |

**KHÔNG có phép đo nào chết theo reboot** — khác F-242-P2-2 (kfvol run-2 lần thử 1 đợt 242 chết vì vite không lên trong cửa tắt máy). Reboot rơi đúng vào khe giữa volkey run 1 và run 2 (khe ~53 s giữa gate 05:49:33Z và gate 05:50:04Z giờ tường); không có lần đo nào đang chạy tại thời điểm reboot, không có lần chạy lại nào cần thiết. **Verdict đã đo xong trên #195 (tone/vid/volkey A run 1) KHÔNG viết lại** — dữ liệu thu xong trước reboot, JSON nguyên vẹn trong hidden_files, render byte-identical đợt 242.

### 9.2 /tmp mất gì

- **Mất:** toàn bộ `/tmp/round243-p2/` pre-reboot — gồm các log watcher của render6, pan-a/b/c/d, volkey-run1 (watcher chỉ tạo file khi có cờ; **không file nào tồn tại trước reboot** — đã kiểm bằng `cat` (run 1: file rỗng) và bằng việc không có file nào được tạo; gate trước/sau mọi lần đều sạch nên 0 cờ là kết luận đứng, không phải suy đoán từ file mất).
- **Không mất:** không có draft LIMITS nào ở /tmp (LIMITS viết thẳng vào repo-1 theo chunk, có gate-check trước mỗi chunk); không có JSON kết quả nào ở /tmp (tất cả trong hidden_files, còn nguyên); không có số đo nào chỉ nằm trong /tmp.
- Sau reboot P2 tạo lại `/tmp/round243-p2/`; các watcher log sau reboot cũng không tồn tại (= 0 cờ).

### 9.3 Bundle đo có đổi không sau reboot

**KHÔNG ĐỔI.** Dist trước reboot: `index-8Lc9feK-.js` ad945e22 (kiểm 05:42Z). Dist sau reboot: `vite build` của P2 06:02:55–06:03:10Z trên #196 cho **byte-identical ad945e22**; kiểm lại trực tiếp lượt bổ sung này (06:13Z): **ad945e22, không đổi**. Mọi lần đo trước và sau reboot đều chạy trên cùng một bundle — số đo so sánh được xuyên reboot. Ngoại lệ duy nhất: `nestedPreview.ts` đổi md5 lúc 06:06:35Z (sau build của P2, thuộc luồng khác — xem §1/§5); dist hiện tại KHÔNG chứa thay đổi này.
