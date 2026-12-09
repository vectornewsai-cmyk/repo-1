# PHASE9_ROUND242_P2_LIMITS.md — P2-242: Đo lại baseline audio + đồng hồ media (Editing Core)

**Đợt:** 242 = đợt thứ 50 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — nested clips phase 3 (P1) + playFalse fix hướng (A) (P3/P4) + P2 đo lại baseline audio với quy tắc đo đứng mới (start_time). Mở lượt cron 09:35:51 +07 06/12/2026 (02:35:51Z) trên boot #194; **reboot #194→#195 lúc 03:36:19Z GIỮA ĐỢT, lần thứ 14 liên tiếp** (T56-242 xác nhận) — các số đo của P2 chia hai boot: #194 (pan/render/volkey/kfvol-run1) và #195 (kfvol-run2/postfix/test). Hạn cờ ~05:00Z, hạn cứng 05:35:51Z 06/12/2026 (12:35:51 +07).
**Boot:** mở trên #194 (btime 1796521068 = 01:37:48Z, boot_id `de6cc120-…` — khớp (g)-241); #194 sống 7.111 s, chết 03:36:19Z = btime #195 (1796528179, boot_id `9356c9d6-…`, T5/T56-242 xác minh trực tiếp). Đồng hồ tường chạy NHANH ~21–33 s so với khung btime (T56-242 F-242-T56-12) — các mốc giờ tường trong file này lệch tương ứng; mốc reboot dùng khung btime.
**Nguồn quyết (parent, §14.2-241 — ĐỌC TRỰC TIẾP):** aggregate-241 73.372 B / `30bba8a5` (parent đóng 09:25 +07 06/12, ĐỢT SẠCH #25, 17 bullet (a)–(q), (q) parent-241 = 17). Parent (b)-241: tone 0/56 ĐẠT, max 0,045284 dB (chuỗi 0/56 2 → 3); vid 0/28 ĐẠT, max 0,048471 dB; volkey A ĐẠT 0,297/0,101 dB (lần 2 SÁT giới hạn ≤0,30 dB), case B ĐẠT 0,064/0,051 dB, KHÔNG gộp; đồng hồ 0,73–1,00×, chỉ pass a ĐẠT. Parent (l)/(n)(8)-241: **quy tắc đo đứng — mọi so sánh preview↔render dùng wav giải mã từ mp4 PHẢI trừ start_time audio (ffprobe) khỏi cửa sổ render** (4,72 dB đợt 240 là lệch cửa sổ ~1 s trộn với lỗi /2 thật). Parent (k)-229: cửa sổ đầu (pan −1) chỉ quan sát, loại khỏi max phán xét. Parent (m)-241: (A) GIỮ làm lệ đứng (cơ chế ĐẠT lần 4, đồng hồ KHÔNG ĐẠT lần 4). **KHÔNG dùng MEMORY.md / AGENTS.md / `muse.db` làm nguồn quyết.**

## 0. Verdict: TONE KHÔNG SẠCH (1/56, vượt 0,000037 dB) — VID ĐẠT — VOLKEY A/B ĐẠT — ĐỒNG HỒ 2/4 PASS

- **TONE: 1/56 ô vượt 0,049 dB — max đúng 0,049037 dB** (pass c, stereo-wav-steps, pan −0,5 R, Δ +0,049037; vượt 0,000037 dB — bằng 0,08% giới hạn). **Chuỗi 0/56 3 → 0 (ĐỨT).** Per-pass max: a 0,047279 / b 0,046327 / **c 0,049037** / d 0,043885. Kể cả cửa sổ đầu: 1/64. Không có lỗi hệ thống: 4 pass đều ở 0,043–0,049 dB, sát giới hạn — biên đo, không phải lỗi render (render 6-spec byte-identical đợt 241).
- **VID: 0/28 ĐẠT — max đúng 0,046499 dB** (pass b, pan +0,0 L). Per-pass max: a 0,029172 / b 0,046499 / c 0,029917 / d 0,044835. Kể cả cửa sổ đầu: max 0,092239 dB (pass b pan −1 L — xem §3.4).
- **VOLKEY CASE A: ĐẠT — run 2: 0,151 dB; run 3: 0,131 dB (≤0,30 dB). KHÔNG sát giới hạn lần này** (đợt 241: 0,297 dB). Run 1: 0,238 dB nhưng CHỈ LÀM cross-check (F-242-P2-1 — 2 lần ghi đuôi lọt cửa DECODE; xem §6).
- **VOLKEY CASE B (kfvol237, P1-237 — RIÊNG BIỆT, không gộp với case A): ĐẠT — run 1: 0,0273 dB; run 2: 0,0242 dB (≤0,30 dB). Cả hai run đều ĐẠT luôn tiêu chí riêng ≤0,049 dB của P1** (đợt 241 W1 R −0,051/−0,064 dB vượt 0,049).
- **PARITY ĐA-LÁ (đo lại kiểu postfix, đã trừ start_time): max 0,0128 dB — ĐẠT (≤0,1 dB)** (postfix-241: 0,0138 dB). Flat↔nested aligned max 0,0121 dB. Ducking ΔM1 −1,2185/−1,2381 dB — **byte-identical postfix-241**. Audiomix 6-spec **byte-identical postfix-241**. 1-clip R-240-1: timing đúng.
- **ĐỒNG HỒ MEDIA (F-227-P2-2 GIỮ MỞ): pass a ĐẠT (0,97–1,00×), pass b KHÔNG ĐẠT (0,55–1,00×), pass c ĐẠT (0,98–1,00×), pass d KHÔNG ĐẠT (0,73–0,88×) → 2/4 pass ĐẠT.** Clock không ảnh hưởng parity (tone/vid max giữ ~0,045–0,049 dB dù pass chậm).
- **THỬ NGHIỆM (A): CƠ CHẾ ĐẠT LẦN 5** (P3 KHÔNG mở DECODE trong 10 phút đầu — marker đầu 02:49:36Z = mở +13m45s; 5/5 lần nặng chạm slot, lần đầu tiên — đợt 241: 0/5). **ĐỒNG HỒ KHÔNG ĐẠT (2/4 pass) → (A) GIỮ làm lệ đứng.**
- **CỬA SỔ ĐẦU (vid): pass b −0,092 dB là outlier rõ** (3 pass còn lại −0,018/−0,013/+0,020) — chuỗi "4/4 pass sạch cửa sổ đầu" 9 đợt liên tiếp (231–237 + 240 + 241) ĐỨT ở đợt 242; bằng chứng trực tiếp: kênh R bị tắt của pass b còn −79,11 dBFS trong cửa sổ đó (các pass khác: nan = im tuyệt đối) → cửa sổ pass b bắt trúng đoạn ramp khởi động (ct 0,19–0,58 s). Tone cửa sổ đầu sạch 4/4 (+0,018…+0,022 dB).
- **F-242-P2-1 (VI PHẠM TỰ BÁO):** 2 lần ghi đuôi của volkey run 1 lọt cửa DECODE-MEASURING (JSON mtime 02:49:37.007Z, 0,12 s sau marker 02:49:36.887Z; `cp` run1 02:49:39.610Z). Mẫu đo thu xong trước marker — dữ liệu sạch, nhưng run 1 hạ xuống cross-check.
- **F-242-P2-2:** kfvol run-2 lần thử 1 thất bại (vite không lên, JSON rỗng 03:36:33–03:36:51Z) — nguyên nhân: VM đang tắt để reboot #194→#195; đã chạy lại sau reboot, ĐẠT.
- **F-242-P2-3:** unit test — 22 nhóm assert đều in ✓ PASS, nhưng vitest thoát 1 ("No test suite found", cả vitest 5.1.2 lẫn vitest@3) vì file không có `test()`/`it()`. KHÔNG được ghi "22/22 vitest PASS".
- **F-242-P2-4 (VI PHẠM TỰ BÁO, MỚI):** chunk cuối LIMITS này (§5–§8) lọt cửa W1 của T4-242 — W1-ACTIVE mở 04:02:59Z, file mtime 04:03:21Z (21 s sau khi cửa mở; gate check 04:02:38Z còn sạch). Chỉ 1 lần ghi này lọt cửa; .done + paths file CHỜ cửa đóng (gate sạch 04:06:45Z) mới ghi. Xem §6/§7.
- **PHÁT HIỆN MỚI — start_time KHÔNG ổn định giữa các lần render:** `flat240.mp4` start_time = 0,978 ở postfix-241 nhưng 0,0 ở đợt này, với đầu vào byte-identical (spec JSON, media md5, render.js fac778ec đều không đổi); `nested240.mp4` giữ 0,978. Parity aligned vẫn giữ (0,0121 dB). **Lệ đứng: LUÔN probe start_time từng render, không bao giờ giả định.**
- **REBOOT GIỮA ĐỢT:** #194→#195 03:36:19Z làm /tmp bị xóa (watcher log của volkey run 1 mất file — nội dung đã ghi trong output exec, xem §7); không làm mất số đo nào trong hidden_files.
- **KHÔNG PUSH. P2 không sửa code repo nào.**

## 1. Provenance + baseline đầu đợt

- Aggregate-241: 73.372 B / `30bba8a5` (parent đóng). GAP: 1.722.760 B / `09cc6649` lúc mở (theo prep log) — P2 không sửa GAP.
- Baseline 02:41Z (md5): `audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `audioEngine.ts` fb510482, `nestedPreview.ts` 851511a6 — tất cả KHÔNG ĐỔI so với đợt 241/postfix. Dist lúc mở: `index-B_3AVWYo.js` f6a6b509.
- **Dist rebuild 02:53:05Z GIỮA CỬA DECODE bởi P1-242 (nested phase 3 vite build — P3-242 LIMITS §1 xác nhận: "(P1 nested phase 3) giữa 02:53–02:54Z → `index-8Lc9feK-.js`")** → dist mới `index-8Lc9feK-.js` md5 `ad945e22…`. `audioEngine.ts` KHÔNG ĐỔI (fb510482) nên số preview vẫn so sánh được (cùng logic postfix-241). Bundle theo run: pan a–d + volkey run 1 = B_3AVWYo; volkey run 2/3 + kfvol run 1/2 + preview-pf = 8Lc9feK-.
- Các LIMITS 242 đã nộp lúc P2 đóng cờ: P1 12.587 B / `80d228c9` (03:30Z — KHÔNG có case volkey mới, nên case B giữ kfvol237 của P1-237), P3 36.650 B / `170b846f` (03:51Z), P4 28.655 B / `b119d9ec` (03:52Z), T01 `207c0d18`, T5 `d811d6c1`, T7 `e9bee204`, T56 `f6f7acec`.
- T01/T5/T7 đã nộp trước 02:56:26Z (theo prep log); P2 không dùng số của họ làm nguồn quyết.

## 2. Phương pháp (quy tắc đo đứng mới được áp dụng ở mọi render)

- **Start_time:** mọi mp4 render ra đều được `ffprobe` lấy `streams[0].start_time` (script `probe242.py` trong workdir); wav giải mã bằng `ffmpeg -i mp4 -vn -ac 2 -ar 48000 -f f32le` (cùng chuỗi như mọi đợt); cửa sổ RMS render = `[t0 − start_time, t1 − start_time)` (script `rms242.py`). Khi start_time = 0,0 thì shifted = unshifted — các analyzer đều in CẢ hai bộ số để chứng minh quy tắc đã áp dụng (xem §3.6/§3.9/§3.10/§3.11).
- **Tone/vid:** render 6-spec (`render242.mjs`, 6 mp4: pan −1/−0,5/0/+0,5/+1 + vid-p−0,5) + 4 pass pan a–d (`pan242.mjs`, vite preview + Chromium headless, `warmup242.py` 300 frame trước khi đo). Preview RMS = window RMS trên `AudioWorklet`/`AnalyserNode` (ScriptProcessor) theo pan; render RMS = window RMS trên wav đã trừ start_time. Δ = preview − render (dB). Giới hạn đứng: tone ≤ 0,049 dB, vid ≤ 0,12 dB, ngoài cửa sổ đầu.
- **Volkey A:** render `rvk242` (7 s, keyframe volume [0,1) = 1,0; [1,2) = 0,5; [2,3) = 0,4; [3,4) = 0,9; [4,5) = 1,0; [5,6) = 0,7; [6,8) = 0,5) + preview `volkey242.mjs` (2 lần đo phán xét + 1 lần cross-check). Gains kỳ vọng từ `computeClipGain` thật (`audioEngine.ts`) qua `volkey242-gains.ts` → 801 điểm, **byte-identical đợt 241**.
- **Volkey B:** render `kfvol237` của P1-237 (không render lại — wav byte-identical P1-237) + preview `kfvol242-xcheck.mjs` (2 run). W1 = keyframe volume [0,2), W2–W5 = các cửa sổ sau; R1 = ramp chẩn đoán (không phán xét).
- **Postfix-242:** workdir riêng `round242-p2-postfix/` (copy postfix-241, rename 241pf→242pf): mix flat240/nested240 (`measure242pf.mjs` + `probeStartTime()`/`alignedRmsWindow()` mới), ducking (`render242pf-duck`), audiomix 6-spec, 1-clip R-240-1, preview đa-lá (`preview242pf.mjs` dùng OFF đã probe thay vì hardcode 0,978).
- **Đồng hồ media:** ctMax/wall cho mỗi case (pan a–d: 4 case × 4 pass; volkey: ct 7,0 @wall; kfvol: ct 7,0 @wall). ĐẠT = ≥ 0,90× trên TẤT CẢ case của pass (F-227-P2-2).
- **Thử nghiệm (A):** slot = 10 phút đầu sau khi đợt mở (02:35:51–02:45:51Z). Cơ chế ĐẠT = P3 KHÔNG mở DECODE trong slot; đồng hồ ĐẠT = ≥ 3/4 pass pan ĐẠT (chuẩn các đợt trước).
- **Gate:** trước/sau MỌI lần chạy nặng đều `gate242.sh` (7 marker: 3 W1 + 4 DECODE) + `run-heavy242.sh` (watcher ghi log chỉ khi có cờ). W1: 1 cửa (T4-242 attempt1, mở 04:02:59Z, đóng ~04:06:2xZ — SAU khi mọi số đo xong; chỉ chunk cuối LIMITS lọt cửa, F-242-P2-4). DECODE: 1 cửa (P3-242 longA, 02:49:36–03:29:44Z) — xem §7.
- **Số đo thật, không ước lượng.** Không có mock/fake. P2 không sửa code repo.

## 3. Kết quả đo

### 3.1 TONE — 1/56 VƯỢT (max 0,049037 dB) — CHUỖI 0/56 3 → 0

Render 6-spec: giá trị **identical đợt 241 tới 4+ chữ số thập phân** — p−1 L −27,111829263905214; p−0,5 −27,823727227206135/−35,479950205907265; p0 −27,10951028969746/−27,12601211117; p+0,5 −35,47522759823211/−27,777143986338526; p+1 R −27,11760764447281; vid-p−0,5 −33,837763781194845/−41,55721184283193. **ffprobe start_time = 0,0 cho cả 6 mp4** (clip tại t=0) nên shift = 0; tone là tín hiệu stationary nên RMS toàn file không nhạy shift.

| pass | wav max | mp3 max | max chung | ô vượt |
|---|---|---|---|---|
| a | 0,043759 | **0,047279** (mp3 −0,5 L) | 0,047279 | 0/14 |
| b | 0,043181 | **0,046327** (mp3 −0,5 R) | 0,046327 | 0/14 |
| c | **0,049037** (wav −0,5 R) | 0,044645 | 0,049037 | **1/14** |
| d | 0,041317 | 0,043885 (mp3 −0,5 L) | 0,043885 | 0/14 |
| **tổng** | | | **0,049037** | **1/56** |

Top-5 Δ tuyệt đối: c wav −0,5 R **+0,049037**; a mp3 −0,5 L +0,047279; b mp3 −0,5 R +0,046327; b mp3 −0,5 L +0,045986; c mp3 −0,5 L +0,044645. Tất cả top-5 đều ở pan −0,5 (cửa sổ nhạy nhất — đã biết từ các đợt trước). Ô vượt duy nhất: pass c, wav, pan −0,5 R — preview R −35,430913 dB vs render −35,479950 dB (tính lại độc lập từ JSON thô, khớp 0,049037 dB). Vượt 0,000037 dB = 0,08% giới hạn — biên đo, không có lỗi hệ thống: render byte-identical đợt 241, 4 pass đều 0,043–0,049 dB.

Bảng chi tiết Δ (preview − render, dB; ngoài cửa sổ đầu; giá trị tuyệt đối max mỗi ô):

| pan | a-wav | a-mp3 | b-wav | b-mp3 | c-wav | c-mp3 | d-wav | d-mp3 |
|---|---|---|---|---|---|---|---|---|
| −0,5 L | 0,041 | 0,047 | 0,041 | 0,046 | 0,041 | 0,045 | 0,041 | 0,044 |
| −0,5 R | 0,040 | 0,040 | 0,037 | 0,046 | **0,049** | 0,037 | 0,040 | 0,043 |
| 0,0 L | 0,039 | 0,035 | 0,038 | 0,039 | 0,039 | 0,037 | 0,039 | 0,038 |
| 0,0 R | 0,039 | 0,039 | 0,037 | 0,040 | 0,042 | 0,039 | 0,040 | 0,038 |
| +0,5 L | 0,044 | 0,037 | 0,043 | 0,036 | 0,040 | 0,036 | 0,040 | 0,039 |
| +0,5 R | 0,037 | 0,037 | 0,035 | 0,035 | 0,037 | 0,035 | 0,039 | 0,040 |
| +1,0 R | 0,026 | 0,026 | 0,025 | 0,027 | 0,020 | 0,027 | 0,023 | 0,040 |

Kênh bị tắt: R tại pan −1 = nan (im tuyệt đối) ở mọi pass trừ pass b vid (xem §3.4); L tại pan +1 = −87,81…−214,08 dBFS (finite nhưng cực thấp; giá trị −87,81 ở pass b wav, ct 2,69–3,15 s — cùng hiện tượng ramp sớm như §3.4). **Chuỗi tone 0/56: 3 → 0 (đứt).**

### 3.2 VID — 0/28 ĐẠT (max 0,046499 dB)

| pass | max | ô vượt | vị trí max |
|---|---|---|---|
| a | 0,029172 | 0/7 | pan +1,0 R |
| b | **0,046499** | 0/7 | pan +0,0 L |
| c | 0,029917 | 0/7 | pan +1,0 R |
| d | 0,044835 | 0/7 | pan +0,5 L |
| **tổng** | **0,046499** | **0/28** | |

Top-5 Δ: b +0,0 L +0,046499; d +0,5 L +0,044835; d −0,5 R +0,043340; b +0,5 L −0,041136; d +1,0 R +0,039506.

Bảng chi tiết Δ (preview − render, dB; ngoài cửa sổ đầu):

| pan | a | b | c | d |
|---|---|---|---|---|
| −0,5 L | 0,016 | 0,031 | 0,024 | 0,039 |
| −0,5 R | 0,021 | 0,021 | 0,018 | 0,043 |
| 0,0 L | 0,020 | **0,046** | 0,023 | 0,016 |
| 0,0 R | 0,025 | 0,021 | 0,026 | 0,030 |
| +0,5 L | 0,023 | 0,041 | 0,020 | **0,045** |
| +0,5 R | 0,022 | 0,028 | 0,021 | 0,020 |
| +1,0 R | 0,029 | 0,037 | 0,030 | 0,040 |

### 3.3 SWEEP — 0 dropout thật × 4 pass; first-sound 41/163/44/99 ms

| pass | frames | totalMs | firstSound (wall) | firstSound ct | dropout thật | loop-wrap |
|---|---|---|---|---|---|---|
| a | 439 | 7.318 | 41 ms | 0,011 | 0 | 0/16 |
| b | 273 | 7.351 | 163 ms | 0,096 | 0 | 0/16 |
| c | 438 | 7.317 | 44 ms | 0,013 | 0 | 0/16 |
| d | 412 | 7.306 | 99 ms | 0,063 | 0 | 0/16 |

First-sound chậm ở pass b (163 ms) và d (99 ms) tương ứng với đồng hồ chậm của hai pass đó (xem §4) — không phải dropout.

### 3.4 CỬA SỔ ĐẦU (pan −1) — CHỈ QUAN SÁT, LOẠI KHỎI MAX PHÁN XÉT (k)-229

**Tone (Δ L):** a +0,020 / b +0,019 / c +0,020 / d +0,018 (wav); a +0,020 / b +0,021 / c +0,022 / d +0,021 (mp3) — **sạch 4/4**, trong phong độ mọi đợt.
**Vid (Δ L):** a −0,018 / **b −0,092** / c −0,013 / d +0,020 — **3/4 trong phong độ, pass b là outlier** (gấp 4,6× pass lớn thứ hai; đợt 241 max cửa sổ đầu chỉ 0,015555 dB).

Bằng chứng pass b bắt trúng ramp khởi động (không phải lỗi render):
- Cửa sổ lấy mẫu của pass b: ct 0,19–0,58 s (n=28, clock vid 0,63×) — sớm nhất trong 4 pass (a: 0,55–1,13 s; c: 0,39–0,97 s; d: 0,58–1,16 s).
- Kênh R bị tắt của vid trong cửa sổ đó: prev R = **−79,11 dBFS** (còn năng lượng đo được) — các pass khác: **nan** (im tuyệt đối). Tức là ở ct 0,19–0,58 s, âm thanh vid vẫn đang trong đoạn ramp khởi động (gain chưa lên đủ / AudioContext chưa ổn định), khiến cả kênh L audible cũng thấp hơn render 0,092 dB.
- Cùng hiện tượng ở kênh L bị tắt tại pan +1: pass b wav −87,81 dBFS (ct 2,69–3,15 s — sớm nhất), các pass khác −151…−214 dBFS.

**Chuỗi "4/4 pass sạch cửa sổ đầu (vid)": 9 đợt (231–237 + 240 + 241) → ĐỨT ở đợt 242** (đợt đầu tiên có outlier cửa sổ đầu kể từ 231). Đây là điểm quan sát, không phải ô phán xét — vid vẫn 0/28 ĐẠT ngoài cửa sổ đầu.

### 3.5 LOẠI TRỪ ÁP DỤNG (giữ nguyên lệ các đợt trước)

- **T2 LIMITS có 1 entry NUL** (đợt 240, lệ r228) — không liên quan P2; P2 không gặp entry hỏng nào trong đợt này.
- **Volkey run 1 hạ xuống cross-check** (F-242-P2-1, §6) — không dùng cho verdict case A.
- **Kfvol run-2 lần thử 1** (JSON rỗng, vite không lên trong cửa tắt máy reboot) — không tính là run; run 2 phán xét là lần chạy lại sau reboot.
- **Cửa sổ đầu (pan −1)** loại khỏi max phán xét tone/vid theo (k)-229 (ghi rõ ở §3.4).
- **R1 ramp (kfvol)** là chẩn đoán, không phán xét.

### 3.6 RENDER ĐỐI CHIẾU 6-SPEC — start_time = 0,0 cả 6 mp4

`render242.mjs` chạy 02:41:56–02:42:08Z (trong slot (A), trên boot #194, bundle B_3AVWYo). ffprobe `probe242-6spec.txt`: start_time = 0,0 cho cả 6 mp4 (clip tại t=0) → cửa sổ render shifted = unshifted; analyzer in cả hai bộ số, khớp nhau. Giá trị RMS render identical đợt 241 tới 4+ chữ số thập phân (xem §3.1) — render.js fac778ec không đổi, không có drift.

### 3.7 UI — 5/5 × 4 pass

Mỗi pass a–d: MixerPanel mở ✓; Pan track → store 0,5 ✓; label R50 ✓; về 0 ✓; không lỗi console liên quan. **20/20 check.**

### 3.8 INPUT RMS (decodeAudioData, pass a)

wav/mp3: L/R 0,0442 (−27,09 dBFS); vid: L 0,0441 (−27,11), R 0,0442 (−27,10). Khớp render (−27,11/−27,13 dBFS) trong 0,04 dB — đầu vào không đổi.

### 3.9 VOLKEY CASE A — ĐẠT (run 2: 0,151 dB; run 3: 0,131 dB) — KHÔNG SÁT GIỚI HẠN

Render `rvk242` (02:47:26–02:47:32Z, boot #194, bundle B_3AVWYo): các cửa sổ byte-identical rvk241 — [0,1) −28,67/−28,66; [1,2) −33,73/−33,60; [2,3) −34,30/−34,31; [3,4) −28,99/−29,00; [4,5) −28,14/−28,13; [5,6) −30,97/−30,97; [6,7)/[7,8) −33,12/−33,12. **start_time 0,0** (probe242-rvk.json); `rvk242.wav` md5 `e332aa90…` — byte-identical postfix-241. Analyzer đã patch in cả shifted (= unshifted, st=0) và unshifted — khớp nhau, chứng minh quy tắc đã áp dụng.

| run | thời gian (Z) | frames | wall | ctMax | firstSound | ct 7,0 @wall | clock | max ngoài [0,1) | ô > 0,12 dB | verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 02:47:40–02:49:39 | 4.128 | 90,10 s | 7,98 | 131,4 ms | 8,00 s | 0,876× | **0,238 dB** ([2,3) L −0,238) | 3/14 | cross-check (F-242-P2-1) |
| 2 | 03:30:36–03:32:52 | 4.189 | 90,01 s | 7,98 | 97,2 ms | 8,67 s | 0,808× | **0,151 dB** ([2,3) L −0,151) | 4/14 | **ĐẠT** |
| 3 | 03:33:05–03:35:11 | 3.481 | 90,05 s | 7,98 | 123,5 ms | 13,62 s | 0,514× | **0,131 dB** ([1,2) L +0,131) | 1/14 | **ĐẠT** |

Run 2/3 chạy sau khi DECODE đóng, gate sạch trước/sau, watcher chạy (0 cờ), bundle 8Lc9feK- (mới). Run 1 chạy trên bundle cũ B_3AVWYo; mẫu đo thu xong trước marker DECODE (vòng đo kết thúc ~02:49:28Z, marker 02:49:36.887Z) nhưng 2 lần ghi đuôi lọt cửa — hạ xuống cross-check theo tiền lệ F-241-P2-1.

Bảng Δ chi tiết (preview − render, dB; L/R):

| cửa sổ | run 1 | run 2 | run 3 |
|---|---|---|---|
| [0,1) (loại) | −0,798/−0,804 | −0,898/−0,912 | −0,843/−0,854 |
| [1,2) | +0,131/−0,007 | +0,056/−0,079 | **+0,131**/−0,004 |
| [2,3) | **−0,238**/−0,228 | **−0,151**/−0,141 | −0,052/−0,046 |
| [3,4) | +0,012/+0,024 | −0,133/−0,121 | −0,012/−0,003 |
| [4,5) | +0,070/+0,056 | +0,045/+0,032 | +0,078/+0,065 |
| [5,6) | +0,056/+0,054 | +0,011/+0,012 | +0,087/+0,086 |
| [6,7) | +0,021/+0,020 | +0,014/+0,015 | +0,024/+0,022 |
| [7,8) | −0,094/−0,092 | −0,050/−0,050 | −0,097/−0,092 |

Nhận xét: run 3 có ít frame nhất (3.481) nhưng KHÔNG có max lớn nhất — phá vỡ tương quan frames/clock/max của đợt 241. Run 1 và run 3 cùng đỉnh tại [1,2) L (+0,131); run 2 đỉnh tại [2,3). **Case A KHÔNG sát giới hạn lần này** (0,151/0,131 vs 0,297 đợt 241 — lần 2 sát giới hạn không lặp lại lần 3).

### 3.10 VOLKEY CASE B (kfvol237, P1-237) — ĐẠT (run 1: 0,0273 dB; run 2: 0,0242 dB)

Render `kfvol237`: wav md5 `ded03b967b058f5ba298a2289065ad74` — **byte-identical P1-237**. **start_time 0,0** (probe242-kfvol.json); analyzer in shifted (= unshifted) + unshifted render để đối chiếu.

| run | thời gian (Z) | boot | frames | wall | endCt | ct 7,0 @wall | clock | max \|Δ\| | W1 | verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 03:35:27–03:36:26 | #194 | 567 | 15,88 s | 7,93 | 14,01 s | 0,500× | **0,0273 dB** | +0,0273/−0,0070 | **ĐẠT** |
| 2 | 03:39:19–03:39:55 | #195 | 485 | 11,34 s | 7,91 | 10,13 s | 0,691× | **0,0242 dB** | +0,0128/−0,0162 | **ĐẠT** |

Bảng Δ chi tiết (L/R, dB):

| cửa sổ | run 1 | run 2 |
|---|---|---|
| W1 [0,2) | +0,0273/−0,0070 | +0,0128/−0,0162 |
| W2 | +0,0247/+0,0118 | +0,0242/+0,0114 |
| W3 | +0,0008/+0,0049 | +0,0034/+0,0060 |
| W4 | +0,0064/+0,0034 | +0,0065/+0,0036 |
| W5 | +0,0044/+0,0009 | +0,0043/+0,0049 |
| R1 (chẩn đoán) | +0,4386/+0,2358 | +0,5034/+0,3026 |

W2–W5 khớp P1 trong 0,003 dB cả hai run. **Cả hai run đều ĐẠT luôn tiêu chí riêng ≤0,049 dB của P1** (đợt 241 W1 R −0,051/−0,064 dB vượt 0,049). Lưu ý: header script kfvol analyze vẫn in "build ybuJUXAO" (chuỗi stale từ đợt 241 — rename chỉ thay "241"); bundle thật ghi trong JSON (8Lc9feK-, md5 ad945e22). Run 1 kết thúc trước reboot #194→#195 (finishedZ 03:36:24Z tường ≈ 03:35:51Z khung btime, trước 03:36:19Z) — số đo hợp lệ, thuộc #194.

### 3.11 ĐO LẠI KIỂU POSTFIX (round242-p2-postfix) — PARITY 0,0128 dB ĐẠT

Workdir `round242-p2-postfix/` (copy postfix-241). Main run đợt 242 đã chạy trên render.js fac778ec từ đầu nên đây là đo lại độc lập, không phải đo sau fix như postfix-241.

**Mix flat240/nested240 (03:41:51–03:42:11Z):** PSNR inf cả hai cặp; frame identical (t=0,5 đen; t=2 R253; t=4/6,2 B254; t=7,5 đen); S1/S2 flat↔nested d = 0,0000. **Aligned (đã trừ start_time) flat↔nested max |Δ| = 0,0121 dB** — W1 dLa +0,0014/dRa −0,0121; W2 +0,0080/+0,0058; W3 +0,0080/+0,0086. Unaligned (không trừ): W1 −1,317/−1,311; W2 +0,762/+0,774; W3 +2,911/+2,906 — tái hiện đúng pattern postfix-241 (chứng tỏ shift là thật, không phải artifact).

**PHÁT HIỆN — start_time KHÔNG ổn định giữa các lần render:** `flat240.mp4` start_time = **0,0** đợt này (wav 8,0 s, 384.000 mẫu, md5 `5fc2ecd2…`) nhưng **0,978** ở postfix-241 (wav 7,04 s, 337.920 mẫu, md5 `9247185e`), trong khi đầu vào byte-identical: spec JSON identical, media md5 identical (toneA 68fd9d68…, toneB 38dd85a4…), render.js fac778ec xác minh trước và sau. `nested240.mp4` giữ 0,978 (wav 7,04 s, md5 `9247185e…` — byte-identical postfix). `flat240.wav[0:0,978s]` là im tuyệt đối (digital silence). So sánh sample-level giữa hai wav là vô nghĩa với tone sine tuần hoàn (phase khác, RMS khớp) — cửa sổ RMS đã align mới là check đúng, và nó giữ (0,0121 dB). **Lệ đứng: LUÔN probe start_time từng render, không bao giờ giả định.**

**Ducking (03:45:12–03:45:16Z):** start_time 0,0 cả hai; M0 −27,092/−27,139 (music alone = input −27,095 ✓); **M1 Δ = −1,2185/−1,2381 dB — identical postfix-241.** Ducking giữ nguyên chính xác.

**Audiomix 6-spec (03:45:28–03:45:36Z):** cả 6 wav **byte-identical postfix-241** (md5: 921be1f1, 02f78807, 450a043c, 42f8927e, c9943822, d646d1db5); start_time 0,0 cả 6.

**1-clip R-240-1 (03:45:51–03:45:57Z):** `oneclip242pf.mp4` start_time 0,978 (như postfix); wav grid: tone từ wav 0,022 s (mp4 [1,0, 6,5)) tới 5,522 s, im sau 5,75 s — **timing đúng, fix R-240-1 giữ.**

**Preview đa-lá (03:46:11–03:46:45Z):** OFF đã probe 0,978 (không hardcode); warmup 326 frame; nested-audio 329 frame, 6,35 s, endT 6,48. **Aligned max |Δ| = 0,0128 dB — ĐẠT (≤0,1 dB)**, tái hiện postfix-241 (0,0138 dB). Per-window aligned: W1 +0,0062/−0,0092; W2 +0,0067/+0,0005; W3 +0,0128/+0,0078. Misaligned max 2,9154 dB (cùng cơ chế lệch cửa sổ).

## 4. Đồng hồ media (F-227-P2-2 GIỮ MỞ) + thử nghiệm (A)

### 4.1 Đồng hồ pan a–d (ctMax/wall từng case)

| pass | wav | mp3 | sweep | vid | verdict |
|---|---|---|---|---|---|
| a | 0,98× | 1,00× | 0,99× | 0,98× | **ĐẠT** |
| b | 1,00× | 0,98× | **0,55×** | **0,63×** | KHÔNG ĐẠT |
| c | 0,98× | 1,00× | 0,99× | 0,98× | **ĐẠT** |
| d | **0,78×** | **0,83×** | **0,88×** | **0,87×** | KHÔNG ĐẠT |

**2/4 pass ĐẠT ≥0,90× trên mọi case → F-227-P2-2 GIỮ MỞ** (đợt 241: 1/4). Clock không ảnh hưởng parity: tone/vid max giữ ~0,045–0,049 dB dù pass b/d chậm.

Đồng hồ volkey/kfvol (ct 7,0 @wall): volkey run 1 0,876× / run 2 0,808× / run 3 0,514×; kfvol run 1 0,500× / run 2 0,691×. Clock chậm nhưng parity giữ — nhất quán với pan.

### 4.2 Thử nghiệm (A) — CƠ CHẾ ĐẠT LẦN 5; ĐỒNG HỒ KHÔNG ĐẠT; (A) GIỮ LÀM LỆ ĐỨNG

- **Cơ chế: ĐẠT lần 5.** P3-242 KHÔNG mở DECODE trong slot 02:35:51–02:45:51Z — marker đầu tiên 02:49:36.887Z = mở +13m45s (P3-242 LIMITS §1: smoke 02:49:36–02:53:04Z). Chuỗi cơ chế: 238→242.
- **5/5 lần nặng chạm slot (lần đầu tiên; đợt 241: 0/5):** render 02:41:56–02:42:08Z ✓ trong slot; pan-a 02:42:33–02:43:28Z ✓; pan-b 02:43:33–02:44:23Z ✓; pan-c 02:44:28–02:45:16Z ✓; pan-d 02:45:20–02:46:09Z (bắt đầu trong slot, kết thúc 18 s sau slot). Watcher log rỗng = 0 cờ trong các lần chạy này.
- **Đồng hồ: KHÔNG ĐẠT** (2/4 pass pan ĐẠT; chuẩn ≥3/4). (A) GIỮ làm lệ đứng theo (m)-241.

## 5. Baseline cuối đợt + kiểm chứng độc lập (tsc / vite build / unit)

Baseline cuối đợt (04:02Z, md5 — KHÔNG ĐỔI so với đầu đợt): `audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `audioEngine.ts` fb510482, `nestedPreview.ts` 851511a6, `preview.tsx` db710dee, `store.ts` 9be646e9, `nestUtils.ts` b5d264f4, `nested.js` 6ba879d7. Dist sau build của P2: `index-8Lc9feK-.js` ad945e22 (byte-identical bản P1-242 build 02:53:05Z — build của P2 không đổi gì).

- **tsc: exit 0, 0 lỗi** — cả `npx tsc --noEmit -p apps/web/tsconfig.json` (03:49:06–03:49:57Z) và `npx tsc --noEmit` từ `apps/web/` (03:50:08–03:50:53Z). 4 lỗi `nestedPreview.ts` của đợt 241 đã hết (P1-241 sửa 01:09:17Z, file md5 851511a6 không đổi trong đợt 242).
- **vite build: PASS** — `npx vite build` 03:51:19–03:51:40Z, built 18,09 s, exit 0; dist byte-identical (ad945e22). Cảnh báo chunk >500 kB (đã có từ trước, không mới).
- **Unit test `audioEngine212P2.test.ts`: 22 nhóm assert đều in ✓ PASS trong stdout, NHƯNG vitest thoát 1** — cả vitest 5.1.2 (npx, tải mới) và vitest@3 đều báo "Error: No test suite found in file …" vì file không chứa `test()`/`it()` nào (assert chạy ở import time). Không có binary vitest local trong repo (`node_modules/.bin/vitest` vắng; script `test:unit` ở root chạy render self-test, không phải vitest). **KHÔNG được ghi "22/22 vitest PASS"** — chỉ ghi: 22 nhóm assert PASS trong output; vitest thoát 1 vì thiếu test suite. (Đợt 241 ghi "22/22 PASS" — cách gọi của đợt 241 không rõ, P2-242 không lặp lại.)
- **P2 không sửa code repo nào.** Thay đổi trong đợt thuộc luồng khác: P1-242 nested phase 3 (dist rebuild 02:53:05Z, xem §1).

## 6. Giới hạn, nợ và các F

- **F-242-P2-1 (VI PHẠM TỰ BÁO, MỚI):** 2 lần ghi đuôi của volkey run 1 lọt cửa DECODE-MEASURING của P3-242: `volkey242-preview.json` mtime 02:49:37.007Z (0,12 s sau marker 02:49:36.887Z — marker xuất hiện trong lúc script đang ghi JSON cuối) và `cp` sang `volkey242-preview-run1.json` 02:49:39.610Z (2,7 s sau). Watcher ghi cờ 02:49:37.585Z (log `/tmp/round242-p2-volkey1.log` — file đã mất khi reboot xóa /tmp; nội dung ghi trong output exec lúc đó, xem §7). Vòng đo mẫu thu xong trước marker (~02:49:28Z) nên dữ liệu sạch; run 1 hạ xuống cross-check theo tiền lệ F-241-P2-1. Trong cửa DECODE P2 không chạy nặng và không ghi file repo/hidden_files nào khác (chỉ gate check + đọc; bản nháp LIMITS ở `/tmp/limits242-draft/`).
- **F-242-P2-2 (MỚI):** kfvol run-2 lần thử 1 thất bại — vite preview không lên trong 20 s, JSON 899 byte với cases rỗng (03:36:33.996–03:36:51.887Z). Nguyên nhân: VM đang tắt để reboot #194→#195 (03:36:19Z khung btime ≈ 03:36:52Z giờ tường). Đã chạy lại sau reboot (run 2, 03:39:19Z, ĐẠT). JSON lần thử lỗi đã bị lần chạy lại ghi đè cùng tên file — nội dung ghi lại ở đây từ output exec (bundle ad945e22, empty cases, startedZ/finishedZ như trên).
- **F-242-P2-3 (MỚI):** unit test không có test suite — vitest thoát 1 dù 22 nhóm assert PASS (xem §5). Không phải lỗi code; cần luồng sở hữu file quyết định có bọc assert thành `test()` hay không.
- **F-227-P2-2 GIỮ MỞ:** đồng hồ media 2/4 pass ĐẠT (đợt 241: 1/4). Clock chậm nhất: volkey run 3 0,514×, kfvol run 1 0,500×, pan-b sweep 0,55×.

### 6.1 Ảnh hưởng của reboot #194→#195 (03:36:19Z) — điều phối yêu cầu ghi rõ

- **Harness P2 bị gián đoạn: 1 lần duy nhất — kfvol run-2 lần thử 1** (F-242-P2-2): vite preview không lên trong 20 s, JSON 899 byte cases rỗng (03:36:33.996–03:36:51.887Z tường) vì VM đang tắt để reboot; đã chạy lại sau reboot (run 2, 03:39:19Z, ĐẠT 0,0242 dB). Một exec của P2 cũng bị service restart đúng cửa reboot. **Không có lần đo nào khác bị gián đoạn:** pan a–d, render 6-spec, volkey run 1/2/3, kfvol run 1 đều kết thúc trước 03:36:19Z (kfvol run 1 finishedZ 03:36:24Z tường ≈ 03:35:51Z khung btime — trước reboot 28 s); mix/duck/audiomix/1-clip/preview-pf, tsc, vite build đều chạy trên #195 sau reboot, không bị ảnh hưởng. **/tmp bị xóa bởi reboot** (watcher log volkey run 1 mất file — nội dung đã ghi trong output exec).
- **Đối chiếu P3 (đọc trực tiếp P3-242 LIMITS §0/§1): P3 KHÔNG bị lệch do reboot.** Driver P3 kết thúc 03:26:06Z + analysis xong 03:31:09Z — cả hai TRƯỚC reboot 03:36:19Z (cách 10m13s / 5m10s); toàn bộ số đo P3 trên #194, không bị ảnh hưởng; LIMITS P3 viết trên #195 (gate CLEAR kiểm 03:46:32Z). DECODE marker đã gỡ 03:29:44Z, trước reboot ~7 phút.
- **Lưu ý chéo:** P3 build vite 02:48:41–02:49:07Z (bundle BsJW5kQ7) trùng với volkey run 1 của P2 (02:47:40–02:49:39Z) — trang đo đã load bundle B_3AVWYo từ trước nên không ảnh hưởng số đo (run 1 JSON ghi bundleMd5 B_3AVWYo).
- **Nợ đứng:** (1) start_time mp4 không ổn định giữa các lần render (§3.11) — lệ probe-từng-render đã ghi; (2) chuỗi tone 0/56 đứt (3 → 0) — theo dõi đợt 243 xem 0,049037 dB là biên đo hay drift; (3) outlier cửa sổ đầu vid pass b (§3.4) — theo dõi xem có lặp lại khi clock chậm; (4) stale string "build ybuJUXAO" trong script kfvol analyze (cosmetic); (5) `test:unit` root không chạy vitest — luồng sở hữu quyết.
- **W1: 1 cửa** (T4-242 attempt1, 04:02:59Z–~04:06:2xZ; xem F-242-P2-4). **KHÔNG push. KHÔNG binary trong batch.**

## 7. Gate log đầy đủ (7 marker: 3 W1 + 4 DECODE)

Sạch trước/sau mọi lần chạy nặng, trừ cửa DECODE duy nhất:

- 02:41:37Z sạch (baseline) · 02:41:56Z sạch → render 6-spec → 02:42:08Z sạch · 02:42:33Z sạch → pan-a → 02:43:28Z sạch · 02:43:33Z sạch → pan-b → 02:44:23Z sạch · 02:44:28Z sạch → pan-c → 02:45:16Z sạch · 02:45:20Z sạch → pan-d → 02:46:09Z sạch · 02:47:26Z sạch → render-vk → 02:47:32Z sạch · 02:47:40Z sạch → volkey run 1 → **02:49:39Z ĐỎ (marker DECODE 02:49:36.887Z; cờ watcher 02:49:37.585Z; F-242-P2-1)**.
- Cửa DECODE 02:49:36–03:29:44Z (P3-242 longA): poll ĐỎ 02:51:16Z, 02:56:07Z, 02:56:15Z, 03:00:54Z, 03:05:46Z, 03:10:32Z, 03:15:22Z, 03:20:07Z, 03:24:52Z — P2 chỉ gate check + đọc trong cửa này, không chạy nặng, không ghi file repo/hidden_files.
- 03:29:44Z sạch (marker đã gỡ) · 03:29:56Z sạch · 03:30:12Z sạch → render-kfvol → 03:30:36Z sạch → volkey run 2 → 03:32:58Z sạch · 03:33:05Z sạch → volkey run 3 → 03:35:16Z sạch · 03:35:27Z sạch → kfvol run 1 → 03:36:26Z sạch · 03:37:17Z sạch (sau reboot) · 03:38:35Z sạch · 03:39:19Z sạch → kfvol run 2 → 03:39:55Z sạch · 03:40:03Z sạch · 03:41:51Z sạch → mix-pf → 03:42:11Z sạch · 03:45:12Z sạch → duck-pf → 03:45:16Z sạch · 03:45:28Z sạch → audiomix-pf → 03:45:36Z sạch · 03:45:44Z sạch · 03:45:51Z sạch → 1-clip-pf → 03:45:57Z sạch · 03:46:11Z sạch → preview-pf → 03:46:45Z sạch · unit/tsc/build: 03:46:55Z, 03:47:08Z, 03:47:21Z, 03:48:21Z, 03:48:53Z, 03:49:06Z, 03:49:57Z, 03:50:08Z, 03:50:53Z, 03:51:19Z, 03:51:40Z đều sạch · LIMITS: 03:56:25Z, 04:00:24Z, 04:01:07Z, 04:01:30Z, 04:01:44Z, 04:02:11Z, 04:02:38Z đều sạch.
- Watcher log: chỉ có cờ duy nhất 02:49:37.585Z (F-242-P2-1); các log watcher khác rỗng/không tạo file. **/tmp bị xóa bởi reboot 03:36:19Z** — các file log watcher pre-reboot mất file, nội dung đã ghi trong output exec (trích ở §6/§7).
- **W1 (T4-242 attempt1):** marker mở 04:02:59.867Z (`round242-t4/W1-ACTIVE`, tag attempt1-9356c9d6, boot #195); gate ĐỎ lúc kiểm ~04:03Z; chunk cuối LIMITS mtime 04:03:21.133Z (lọt cửa 21 s — F-242-P2-4); poll 30 s/lần, **gate sạch lại 04:06:45Z**; marker đã gỡ lúc kiểm 04:07:00Z. .done + paths file chỉ ghi sau mốc này.

## 8. File / bằng chứng

- LIMITS này: `docs/PHASE9_ROUND242_P2_LIMITS.md` (+ `.done` 0 byte sau gate sạch cuối).
- Workdir: `workspace/goals/capcut-clone-video-editor/hidden_files/round242-p2/` — script: `pan242.mjs`, `render242.mjs`, `render242-vk.mjs`, `render242-kfvol-xcheck.mjs`, `volkey242.mjs`, `volkey242-gains.ts/.json`, `kfvol242-xcheck.mjs`, `analyze242.py`, `max242.py`, `warmup242.py`, `gate242.sh`, `watch-flag242.sh`, `run-heavy242.sh`, `probe242.py`, `rms242.py`; kết quả JSON: `pan242a/b/c/d-results.json`, `render242-results.json`, `render242-vk-results.json`, `render242-kfvol-xcheck-results.json`, `volkey242-preview-run1/2/3.json`, `kfvol242-xcheck-results-run1.json`, `kfvol242-xcheck-results.json` (= run 2); phân tích: `analyze242-results.txt`, `max242-results.txt`; probe: `probe242-6spec.txt`, `probe242-rvk.txt/.json`, `probe242-kfvol.txt/.json`; `media/`, `out/` (mp4/wav render).
- Workdir postfix: `workspace/goals/capcut-clone-video-editor/hidden_files/round242-p2-postfix/` — `measure242pf-ab-results.json`, `render242pf-duck-results.json`, `render242pf-results.json`, `render242pf-1clip-results.json`, `preview242pf-results.json`, `out/` (flat240/nested240/duck240/oneclip242pf mp4+wav).
- Tham chiếu: `docs/PHASE9_ROUND241_P2_LIMITS.md`, `docs/PHASE9_ROUND241_P2_POSTFIX_LIMITS.md` (19.152 B / `3a894634`), `docs/PHASE9_ROUND241_LIMITS.md` (73.372 B / `30bba8a5`), P1-242 `docs/PHASE9_ROUND242_P1_LIMITS.md` (12.587 B / `80d228c9`), P3-242 (36.650 B / `170b846f`), T56-242 (`f6f7acec`).
- Bản nháp phân tích: `/tmp/limits242-draft/` (tables.txt, part1.md); log watcher/unit/tsc/build: `/tmp/round242-p2-*.log`, `/tmp/round242-p2-*.out` (post-reboot; pre-reboot đã mất theo /tmp, xem §7).
