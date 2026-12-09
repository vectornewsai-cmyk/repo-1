# PHASE9_ROUND244_P2_LIMITS.md — P2-244: Đo lại tone/vid/volkey + đồng hồ media (Editing Core)

**Đợt:** 244 = đợt thứ 52 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — P2 đo lại baseline audio sau khi tone hồi phục chuỗi 0/56 ở đợt 243. Mở lượt cron 18:35:51 +07 06/12/2026 (11:35:51Z) trên boot #198; **reboot #198→#199 lúc 11:48:44Z khung btime GIỮA ĐỢT, lần thứ 16 liên tiếp** (btime 1796557724, boot_id `6aef000a-…` — P2 xác minh trực tiếp qua `/proc/stat` + `uptime -s` + `boot_id`) — rơi vào khe CHỜ DECODE (sau pan xong 11:44:51Z, trước volkey bắt đầu 12:24:31Z), KHÔNG làm gián đoạn lần đo nào (xem §9). Hạn cờ ~13:00Z, hạn cứng 14:35:51Z 06/12/2026 (21:35:51 +07).
**Boot:** mở trên #198 (btime 1796556807 = 11:33:27Z, boot_id `3ac284a3-…` — khớp brief; #197 sống 8.251 s, chết 11:33:27Z); #198 sống 917 s, chết 11:48:44Z = btime #199 (1796557724, boot_id `6aef000a-…`). Đồng hồ tường chạy NHANH ~33 s so với khung epoch/btime — các mốc giờ tường trong file này lệch tương ứng; mốc reboot dùng khung btime/epoch.
**Nguồn quyết (parent, §14.2-243 — ĐỌC TRỰC TIẾP):** aggregate-243 85.132 B / `02c93467` (parent đóng lượt 15:25 +07 06/12, ĐỢT SẠCH #27, 17 bullet (a)–(q), (q) parent-243 = 21 → T10-244 = 22). Parent (b)-243: tone 0/56 ĐẠT (max 0,046845 dB — chuỗi 0/56 0 → 1 HỒI PHỤC; 0,049037 dB đợt 242 được xác nhận là biên đo); vid 0/28 ĐẠT (max 0,042122 dB); volkey A ĐẠT (0,163/0,198/0,096 dB); case B ĐẠT (run 1: 0,0263 dB; run 2: 0,0653 dB — VƯỢT tiêu chí riêng ≤0,049 dB ở W1 R, F-243-P2-1); parity đa-lá 0,0120 dB ĐẠT. Parent (h)-243: chuỗi DECODE 50 → 54. Parent (i)-243: F-227-P2-2 ĐÃ ĐÓNG (đồng hồ media 4/4 pass lần đầu); parent GIỮ (A) làm lệ đứng. Parent (k)-242 (lệ đứng): LUÔN probe start_time từng render, không bao giờ giả định. Parent (m)-243: đợt 243 ADOPTED = **13/39/39/34**; 111–243 = 1.430/4.382/3.937/3.721; chờ push 204–243 = 493/2.454/2.354/2.314; tổng 1–243 = 2.078/10.252/6.704/6.704. **KHÔNG dùng MEMORY.md / AGENTS.md / `muse.db` làm nguồn quyết.**

## 0. Verdict: TONE 1/56 VƯỢT — VID 0/28 ĐẠT — VOLKEY A/B ĐẠT — ĐỒNG HỒ 0/4 FAIL

- **TONE: 1/56 VƯỢT — max đúng 0,049738 dB** (pass b, stereo-wav-steps, pan −0,5 R, Δ +0,049738 — vượt giới hạn 0,049 dB đúng 0,000738 dB). Per-pass max: a 0,045944 / b 0,049738 / c 0,046244 / d 0,044645. Kể cả cửa sổ đầu: 1/64. **Chuỗi 0/56: 1 → 0 (ĐỨT LẠI, chỉ sau 1 đợt hồi phục).** Render 6-spec **byte-identical đợt 242/243** (md5 cả 6 mp4 khớp) — vượt nằm ở phía preview/đo, không phải lỗi render (xem §3.1). F-244-P2-1 (MỚI).
- **VID: 0/28 ĐẠT — max đúng 0,060187 dB** (pass b, pan −0,5 L). Per-pass max: a 0,028885 / b 0,060187 / c 0,055334 / d 0,044584. Kể cả cửa sổ đầu: max 0,069364 dB (0/32).
- **VOLKEY CASE A: ĐẠT — run 1: 0,227 dB; run 2: 0,184 dB; run 3: 0,247 dB (≤0,30 dB).** Cao hơn đợt 243 (0,163/0,198/0,096 dB) nhưng vẫn đạt, biên nhỏ nhất 0,053 dB (run 3).
- **VOLKEY CASE B (kfvol237, P1-237 — RIÊNG BIỆT, không gộp với case A): ĐẠT CẢ TIÊU CHÍ RIÊNG — run 1: 0,0307 dB; run 2: 0,0241 dB (cả hai đều ≤0,049 dB).** F-243-P2-1 (W1 R run 2 đợt 243 vượt tiêu chí riêng) **KHÔNG LẶP LẠI → đề xuất ĐÓNG** (parent quyết).
- **PARITY ĐA-LÁ (đã trừ start_time, probe từng render): mix flat↔nested aligned max 0,0000 dB (byte-identical); preview đa-lá aligned max 0,0148 dB — ĐẠT (≤0,1 dB)** (postfix-241: 0,0138 dB; 242: 0,0128 dB; 243: 0,0120 dB). Ducking ΔM1 −1,2185/−1,2381 dB — **byte-identical postfix-241/242/243**. Audiomix 6-spec **byte-identical postfix-241**. 1-clip R-240-1: timing đúng, wav byte-identical oneclip242pf.
- **ĐỒNG HỒ MEDIA: 0/4 pass ĐẠT — SỤP ĐỔ HOÀN TOÀN** (đợt 243: 4/4; đợt 242: 2/4; đợt 241: 1/4). Chỉ 3/16 case pan ≥0,90× (a sweep 1,001×, a vid 0,994×, d wav 0,926×); pass b chậm nhất toàn đợt 0,546× (vid). Volkey ct 7,0 @wall 0,546/0,418/0,489×; kfvol 0,745/0,542×. F-244-P2-2 (MỚI). Bằng chứng nghiêng về **nghẽn CPU do 8–10 luồng chạy song song trên cell 1,5 CPU** (số frame rAF sụp: warmup 233–296 frame so với ~360 đợt 243; sweep pass a vẫn 1,001× trong cùng đợt — chậm không đều, theo tải từng lúc), KHÔNG phải lỗi đồng hồ media của sản phẩm — nhưng verdict theo chuẩn đứng vẫn là FAIL (xem §4).
- **THỬ NGHIỆM (A): CƠ CHẾ ĐẠT, ĐỒNG HỒ KHÔNG ĐẠT → (A) KHÔNG đạt cả hai tiêu chí đợt này.** P3 KHÔNG mở DECODE trong slot 11:35:51–11:45:51Z — marker DECODE-MEASURING đầu tiên xuất hiện **11:46:01.633Z, sau slot đúng 10 s** (P3 smoke bắt đầu cùng lúc); **5/5 lần nặng chạm slot** (lần thứ 3 liên tiếp). **(A) GIỮ làm lệ đứng.**
- **REBOOT #198→#199 lúc 11:48:44Z khung btime (lần thứ 16 liên tiếp)** — rơi vào khe chờ DECODE, KHÔNG gián đoạn phép đo nào; /tmp bị xóa (xem §9).
- **CỬA SỔ ĐẦU (vid): pass b lại outlier −0,069 dB** (R −81,22 dBFS, cửa sổ ct 0,19–0,50 s) — chuỗi "4/4 pass sạch cửa sổ đầu (vid)" đứt lại sau 1 đợt sạch (243). Tone cửa sổ đầu sạch 4/4 (+0,016…+0,020 dB).
- **F-244-P2-1 (MỚI):** tone 1/56 vượt (pass b wav −0,5 R +0,049738 dB). **F-244-P2-2 (MỚI):** đồng hồ media 0/4 pass. **F-243-P2-1 ĐỀ XUẤT ĐÓNG** (không lặp lại).
- **F-242-P2-3 GIỮ:** unit test — 22 nhóm assert đều in ✓ PASS trong stdout, nhưng vitest 5.1.2 thoát 1 ("No test suite found", 0 test) vì file không có `test()`/`it()`. KHÔNG ghi "22/22 vitest PASS" (theo (l)-242).
- **0 VI PHẠM GATE của P2 đợt này** (xem §7). **KHÔNG PUSH. P2 không sửa code repo nào.**

## 1. Provenance + baseline đầu đợt

- Aggregate-243: 85.132 B / `02c93467` (parent đóng, ĐỢT SẠCH #27, 17 bullet (a)–(q), (q) parent-243 = 21). GAP lúc mở: chưa kiểm §-mới của T01-244 — P2 không sửa GAP.
- Baseline 11:38Z (md5): `audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `audioEngine.ts` fb510482, `nestedPreview.ts` 43d6930f, `store.ts` 9be646e9, `nestUtils.ts` b5d264f4 — tất cả KHÔNG ĐỔI so với đợt 243 (`nestedPreview.ts` 43d6930f là bản P1-243 sửa 06:06:35Z đợt 243, đã ghi trong aggregate-243; không phải thay đổi mới đợt này). Dist lúc mở: `index-CRSG2aye.js` d72d89ef (build 07:21:55Z đợt 243, chứa bản nestedPreview P1-243).
- **Thay đổi trong đợt thuộc luồng khác (sau mọi số đo pan/volkey của P2):** `EnhancePanel.tsx` + `i18n/en.json` + `i18n/vi.json` đổi lúc **11:45:17–11:45:26Z** (sau pan cuối 11:44:51Z); `reverseAudio244P3.test.ts` thêm lúc **11:40:53Z** (trong lúc pan-d chạy — file `.test.ts`, không bundle vào dist, không ảnh hưởng số đo). P4-244 build vite 12:33:11Z → dist thành `index-DX-Ro3-k.js` c7af1737; P2 build lại 12:38:13Z cho **byte-identical c7af1737** (xem §5). Mọi số đo pan/volkey/kfvol của P2 đều chạy trên bundle CRSG2aye (JSON ghi `bundleName`/`bundleMd5` từng run — xem §3/§4); riêng preview postfix chạy 12:36:04–12:36:37Z trên bundle DX-Ro3-k mới (xem §3.11).
- Các LIMITS 244 đã nộp lúc P2 đóng cờ: chưa kiểm hết — P2 không dùng số của luồng khác làm nguồn quyết.

## 2. Phương pháp (quy tắc đo đứng mới được áp dụng ở mọi render)

- **Start_time (lệ đứng (k)-242):** mọi mp4 render ra đều được `ffprobe` lấy `streams[0].start_time` (script `probe244.py`); wav giải mã bằng `ffmpeg -i mp4 -vn -ac 2 -ar 48000` (cùng chuỗi như mọi đợt); cửa sổ RMS render = `[t0 − start_time, t1 − start_time)` (script `rms244.py`). Analyzer in CẢ shifted và unshifted để chứng minh quy tắc đã áp dụng.
- **Tone/vid:** render 6-spec (`render244.mjs`, 6 mp4: pan −1/−0,5/0/+0,5/+1 + vid-p−0,5) + 4 pass pan a–d (`pan244.mjs`, vite preview + Chromium headless, warmup 300 frame trước khi đo). **Đổi thứ tự pass so với 243: d, c, b, a** (243: a, c, b, d; 242: a, b, c, d). Preview RMS = window RMS trên `AudioWorklet`/`AnalyserNode` theo pan; render RMS = window RMS trên wav đã trừ start_time. Δ = preview − render (dB). Giới hạn đứng: tone ≤ 0,049 dB, vid ≤ 0,12 dB, ngoài cửa sổ đầu.
- **Volkey A:** render `rvk244` (7 s, keyframe volume [0,1) = 1,0; [1,2) = 0,5; [2,3) = 0,4; [3,4) = 0,9; [4,5) = 1,0; [5,6) = 0,7; [6,8) = 0,5) + preview `volkey244.mjs` (3 run phán xét). Gains kỳ vọng từ `computeClipGain` thật (`audioEngine.ts`) qua `volkey244-gains.ts` → 801 điểm, **byte-identical đợt 243** (md5 `54ae96fb…`).
- **Volkey B:** render lại `kfvol237` của P1-237 (`render244-kfvol-xcheck.mjs`, wav byte-identical P1-237) + preview `kfvol244-xcheck.mjs` (2 run). W1 = keyframe volume [0,2), W2–W5 = các cửa sổ sau; R1 = ramp chẩn đoán (không phán xét).
- **Postfix-244:** workdir riêng `round244-p2-postfix/` (copy postfix-243, rename 243pf→244pf): mix flat240/nested240 (`render244pf-mix.mjs` + `probeStartTime()`/`alignedRmsWindow()`), ducking (`render244pf-duck.mjs`), audiomix 6-spec (`render244pf.mjs`), 1-clip R-240-1 (`render244pf-1clip.mjs`), preview đa-lá (`preview244pf.mjs` dùng OFF đã probe thay vì hardcode).
- **Đồng hồ media:** ctMax/totalMs cho mỗi case (pan a–d: 4 case × 4 pass; volkey/kfvol: ct 7,0 @wall). ĐẠT = ≥ 0,90× trên TẤT CẢ case của pass (F-227-P2-2 — đã đóng đợt 243, chuẩn giữ nguyên để theo dõi).
- **Thử nghiệm (A):** slot = 10 phút đầu sau khi đợt mở (11:35:51–11:45:51Z). Cơ chế ĐẠT = P3 KHÔNG mở DECODE trong slot; đồng hồ ĐẠT = ≥ 3/4 pass pan ĐẠT (chuẩn các đợt trước).
- **Gate (bài học F-242-P2-1/F-242-P2-4):** trước/sau MỌI lần chạy nặng và MỌI lần ghi file đều `gate244.sh` (7 marker: 3 W1 + 4 DECODE) + `run-heavy244.sh` (watcher ghi log chỉ khi có cờ, log ở /tmp — xem §7 về việc /tmp bị xóa bởi reboot và watcher volkey không ghi được sau reboot). LIMITS này viết theo chunk, gate-check ngay trước mỗi chunk.
- **Số đo thật, không ước lượng.** Không có mock/fake. P2 không sửa code repo.

## 3. Kết quả đo

### 3.1 TONE — 1/56 VƯỢT (max 0,049738 dB) — CHUỖI 0/56 1 → 0 (ĐỨT)

Render 6-spec: **byte-identical đợt 242/243** (md5 cả 6 mp4 khớp: pm1 0c5bc256, pm0.5 5f97ac06, p0 34f3d604, p0.5 a6c9a27c, p1 737405b3, vid-p−0,5 43665a55) — p−1 L −27,111829263905214; p−0,5 −27,823727227206135/−35,479950205907265; p0 −27,10951028969746/−27,12601211117; p+0,5 −35,47522759823211/−27,777143986338526; p+1 R −27,11760764447281; vid-p−0,5 −33,837763781194845/−41,55721184283193. **ffprobe start_time = 0,0 cho cả 6 mp4** (clip tại t=0) nên shift = 0; tone là tín hiệu stationary nên RMS toàn file không nhạy shift.

| pass | wav max | mp3 max | max chung | ô vượt |
|---|---|---|---|---|
| a | ~0,044 | **0,045944** (mp3 −0,5 L) | 0,045944 | 0/14 |
| b | **0,049738** (wav −0,5 R) | 0,046321 (mp3 −0,5 L) | **0,049738** | **1/14** |
| c | ~0,044 | **0,046244** (mp3 −0,5 L) | 0,046244 | 0/14 |
| d | ~0,044 | **0,044645** (mp3 −0,5 R) | 0,044645 | 0/14 |
| **tổng** | | | **0,049738** | **1/56** |

(Wav max các pass a/c/d chỉ có giá trị làm tròn 3 chữ số từ analyze244-results.txt — max244.py chỉ in max chung từng pass + top-5; wav max chính xác 6 chữ số chỉ có ở pass b (0,049738 dB). Max chung từng pass là số chính xác từ max244-results.txt.)

Top-5 Δ tuyệt đối: b wav −0,5 R **+0,049738**; b mp3 −0,5 L +0,046321; c mp3 −0,5 L +0,046244; a mp3 −0,5 L +0,045944; d mp3 −0,5 R +0,044645. Tất cả top-5 đều ở pan −0,5 (cửa sổ nhạy nhất — đã biết từ các đợt trước). **Chuỗi tone 0/56: 1 → 0 (ĐỨT — chỉ 1 đợt sau khi hồi phục ở 243).**

Bảng chi tiết Δ (preview − render, dB; ngoài cửa sổ đầu; giá trị tuyệt đối max mỗi ô — làm tròn 3 chữ số từ analyze244-results.txt):

| pan | a-wav | a-mp3 | b-wav | b-mp3 | c-wav | c-mp3 | d-wav | d-mp3 |
|---|---|---|---|---|---|---|---|---|
| −0,5 L | 0,044 | 0,046 | 0,041 | 0,046 | 0,043 | 0,046 | 0,042 | 0,044 |
| −0,5 R | 0,043 | 0,044 | **0,050** | 0,044 | 0,044 | 0,043 | 0,044 | 0,045 |
| 0,0 L | 0,020 | 0,018 | 0,017 | 0,022 | 0,017 | 0,018 | 0,015 | 0,017 |
| 0,0 R | 0,036 | 0,034 | 0,038 | 0,038 | 0,039 | 0,034 | 0,035 | 0,033 |
| +0,5 L | 0,040 | 0,039 | 0,035 | 0,041 | 0,040 | 0,040 | 0,037 | 0,040 |
| +0,5 R | −0,004 | −0,001 | −0,002 | −0,000 | −0,010 | +0,002 | −0,005 | −0,006 |
| +1,0 R | 0,022 | 0,021 | 0,031 | 0,023 | 0,021 | 0,029 | 0,028 | 0,023 |

Kênh bị tắt: R tại pan −1 = nan (im tuyệt đối) ở các pass b/c/d (pass a: −133,94/−133,81 dBFS — finite nhưng cực thấp); L tại pan +1 = −139,48…−214,43 dBFS (finite nhưng cực thấp).

**Ô vượt là biên đo, KHÔNG phải lỗi render (3 bằng chứng độc lập — cùng mẫu 242/243):**
1. **Render byte-identical:** cả 6 mp4 render 6-spec đợt này có md5 KHỚP TỪNG FILE với đợt 242 và 243; render.js fac778ec, media md5, spec JSON đều không đổi. Cùng một render, đợt 243 đo tối đa 0,046845 dB, đợt này đo 0,049738 dB — chênh lệch nằm ở phía preview/đo, không phải render.
2. **Ô vượt đi theo pass CHẬM NHẤT, không theo thứ tự pass:** đợt này chạy theo thứ tự d, c, b, a. Pass b — pass có đồng hồ chậm nhất toàn đợt (0,546–0,603×, xem §4) — là pass duy nhất vượt; pass d chạy đầu tiên (đồng hồ tốt nhất đợt này: wav 0,926×) max chỉ 0,044645 dB (thấp nhất 4 pass). Đợt 242 ô vượt cũng ở pass có đồng hồ chậm (pass c); đợt 243 đồng hồ khỏe 4/4 thì không ô nào vượt.
3. **Vượt rất sát giới hạn:** 0,049738 dB vượt giới hạn chỉ 0,000738 dB (1,5%) — cùng phân bố biên đo như đợt 242 (vượt 0,000037 dB). Ba đợt gần nhất: max tone 0,049037 (242, VƯỢT) / 0,046845 (243, ĐẠT) / 0,049738 (244, VƯỢT) — dao động quanh giới hạn 0,049 dB, không có xu hướng xấu đi của sản phẩm.

### 3.2 VID — 0/28 ĐẠT (max 0,060187 dB)

| pass | max | ô vượt | vị trí max |
|---|---|---|---|
| a | 0,028885 | 0/7 | pan +0,0 R |
| b | **0,060187** | 0/7 | pan −0,5 L |
| c | 0,055334 | 0/7 | pan −0,5 R |
| d | 0,044584 | 0/7 | pan +0,5 L |
| **tổng** | **0,060187** | **0/28** | |

Top-5 Δ: b −0,5 L −0,060187; c −0,5 R +0,055334; c +0,5 L +0,049884; b −0,5 R −0,046937; d +0,5 L +0,044584. Max vid cao hơn đợt 243 (0,042122 dB) nhưng vẫn dưới giới hạn 0,12 dB với biên 0,060 dB; pass b lại là pass ồn nhất (như tone).

Bảng chi tiết Δ (preview − render, dB; ngoài cửa sổ đầu):

| pan | a | b | c | d |
|---|---|---|---|---|
| −0,5 L | +0,020 | **−0,060** | −0,004 | −0,005 |
| −0,5 R | +0,012 | −0,047 | **+0,055** | +0,022 |
| 0,0 L | −0,022 | −0,016 | −0,016 | −0,023 |
| 0,0 R | +0,029 | +0,036 | +0,016 | +0,042 |
| +0,5 L | +0,026 | +0,014 | +0,050 | **+0,045** |
| +0,5 R | −0,002 | −0,023 | −0,035 | −0,029 |
| +1,0 R | +0,029 | +0,032 | +0,017 | +0,019 |

### 3.3 SWEEP — 0 dropout thật × 4 pass; first-sound 31/80/115/168 ms

| pass | frames | totalMs | firstSound (wall) | firstSound ct | dropout thật | loop-wrap |
|---|---|---|---|---|---|---|
| a | 438 | 7.313 | 31 ms | 0,053 | 0 | 0/16 |
| b | 264 | 7.379 | 80 ms | 0,053 | 0 | 0/16 |
| c | 362 | 7.329 | 115 ms | 0,043 | 0 | 0/16 |
| d | 378 | 7.388 | 168 ms | 0,051 | 0 | 0/16 |

First-sound chậm hơn đợt 243 (6–96 ms) — nhất quán với đồng hồ chậm đợt này (xem §4). Số frame sweep sụt ở pass b (264 so với 438 pass a) — rAF bị bóp theo tải.

### 3.4 CỬA SỔ ĐẦU (pan −1) — CHỈ QUAN SÁT, LOẠI KHỎI MAX PHÁN XÉT (k)-229

**Tone (Δ L):** a +0,016 / b +0,017 / c +0,017 / d +0,020 (wav); a +0,016 / b +0,019 / c +0,019 / d +0,019 (mp3) — **sạch 4/4**, trong phong độ mọi đợt.
**Vid (Δ L):** a −0,014 / b **−0,069** / c +0,018 / d −0,033 — **pass b lại outlier** (đợt 242: pass b −0,092 dB; đợt 243: sạch 4/4, max |Δ| 0,020 dB).

Bằng chứng outlier pass b gắn với đồng hồ chậm (đối chiếu trực tiếp với §3.4-243):
- Cửa sổ lấy mẫu vid của pass b: ct 0,19–0,50 s — bắt sớm nhất đợt này (các pass khác: a 0,39–0,97 s; c 0,31–0,79 s; d 0,18–0,65 s — pass d bắt sớm hơn nhưng Δ chỉ −0,033 dB).
- Kênh R bị tắt của vid trong cửa sổ đó: a **nan**, b **−81,22 dBFS**, c **−122,65 dBFS**, d **−84,54 dBFS** — pass b còn năng lượng đo được ở kênh tắt (−81,22 dBFS, cao hơn hẳn −117…−136 dBFS của đợt 243).
- **Chuỗi "4/4 pass sạch cửa sổ đầu (vid)": sạch ở 243 → ĐỨT LẠI ở 244 (pass b).** Outlier xuất hiện đúng ở pass có đồng hồ chậm nhất (pass b vid 0,546×) — cùng mẫu đợt 242 (pass b vid 0,63× → outlier −0,092 dB).

### 3.5 LOẠI TRỪ ÁP DỤNG (giữ nguyên lệ các đợt trước)

- **Cửa sổ đầu (pan −1)** loại khỏi max phán xét tone/vid theo (k)-229 (ghi rõ ở §3.4).
- **R1 ramp (kfvol)** là chẩn đoán, không phán xét.
- **Volkey [0,1)** là cửa sổ đầu, loại khỏi max phán xét case A (giới hạn ≤0,30 dB áp cho [1,8)).
- **P2 không gặp entry hỏng nào** trong đợt này (không có file paths NUL như lệ r228).

### 3.6 RENDER ĐỐI CHIẾU 6-SPEC — start_time = 0,0 cả 6 mp4

`render244.mjs` chạy 11:40:12–11:40:24Z (trong slot (A), trên boot #198, bundle CRSG2aye-). ffprobe `probe244-6spec.txt`: start_time = 0,0 cho cả 6 mp4 (clip tại t=0) → cửa sổ render shifted = unshifted; analyzer in cả hai bộ số, khớp nhau. Giá trị RMS render byte-identical đợt 242/243 (md5 khớp từng file — xem §3.1) — render.js fac778ec không đổi, không có drift.

### 3.7 UI — 5/5 × 4 pass

Mỗi pass a–d: MixerPanel mở ✓; Pan track → store 0,5 ✓; label R50 ✓; về 0 ✓; không lỗi console liên quan. **20/20 check.**

### 3.8 INPUT RMS (decodeAudioData, pass a — giống hệt cả 4 pass)

wav/mp3: L/R 0,0442 (−27,09 dBFS); vid: L 0,0441 (−27,11), R 0,0442 (−27,10). Khớp render (−27,11/−27,13 dBFS) trong 0,04 dB — đầu vào không đổi. Cả 4 pass a–d cho cùng các giá trị input (JSON ghi giống hệt tới chữ số cuối).

### 3.9 VOLKEY CASE A — ĐẠT (run 1: 0,227 dB; run 2: 0,184 dB; run 3: 0,247 dB)

Render `rvk244` (12:24:15–12:24:27Z, boot #199, bundle CRSG2aye-): các cửa sổ byte-identical rvk242/243 — [0,1) −28,67/−28,66; [1,2) −33,73/−33,60; [2,3) −34,30/−34,31; [3,4) −28,99/−29,00; [4,5) −28,14/−28,13; [5,6) −30,97/−30,97; [6,7)/[7,8) −33,12/−33,12. **start_time 0,0** (probe244-rvk.json); `rvk244.wav` md5 `e332aa90…` — byte-identical rvk242/243. Analyzer in cả shifted (= unshifted, st=0) và unshifted — khớp nhau, chứng minh quy tắc đã áp dụng.

| run | thời gian (Z) | frames | wall | ctMax | firstSound | ct 7,0 @wall | clock | max ngoài [0,1) | ô > 0,12 dB | verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 12:24:31–12:26:45 | 3.425 | 90,08 s | 7,98 | 115,7 ms | 12,82 s | 0,546× | **0,227 dB** ([1,2) L +0,227) | 3/14 | **ĐẠT** |
| 2 | 12:26:45–12:28:53 | 3.213 | 90,01 s | 7,98 | 462,4 ms | 16,76 s | 0,418× | **0,184 dB** ([2,3) L −0,184) | 4/14 | **ĐẠT** |
| 3 | 12:28:53–12:30:56 | 2.834 | 90,08 s | 7,98 | 394,4 ms | 14,30 s | 0,489× | **0,247 dB** ([2,3) L −0,247) | 5/14 | **ĐẠT** |

Cả 3 run đều trên boot #199, bundle CRSG2aye- (không có rebuild dist giữa các run — P4 build DX-Ro3-k lúc 12:33:11Z, sau run 3). Số frame thấp hẳn đợt 243 (5.233/5.397/5.402) — rAF bị bóp (~32–38 fps). FirstSound chậm (115–462 ms so với 12–86 ms đợt 243).

Bảng Δ chi tiết (preview − render, dB; L/R):

| cửa sổ | run 1 | run 2 | run 3 |
|---|---|---|---|
| [0,1) (loại) | −0,689/−0,695 | −0,264/−0,268 | −0,512/−0,523 |
| [1,2) | **+0,227**/+0,088 | +0,119/−0,017 | +0,144/+0,008 |
| [2,3) | −0,045/−0,039 | **−0,184**/−0,177 | **−0,247**/−0,240 |
| [3,4) | −0,043/−0,030 | +0,019/+0,024 | −0,035/−0,030 |
| [4,5) | +0,049/+0,039 | +0,074/+0,064 | +0,139/+0,122 |
| [5,6) | +0,036/+0,038 | +0,171/+0,171 | +0,103/+0,104 |
| [6,7) | +0,022/+0,020 | +0,015/+0,013 | +0,021/+0,022 |
| [7,8) | −0,133/−0,133 | −0,042/−0,040 | −0,030/−0,030 |

Nhận xét: đỉnh chuyển từ [1,2) (đợt 242/243) sang [2,3) ở run 2/3; run 3 max 0,247 dB — biên còn 0,053 dB so với giới hạn 0,30 dB. Cả 3 run vẫn ĐẠT; biến thiên giữa các run lớn hơn đợt 243 (0,096–0,198 dB) — nhất quán với tải hệ thống cao đợt này.

### 3.10 VOLKEY CASE B (kfvol237, P1-237) — ĐẠT CẢ TIÊU CHÍ RIÊNG (run 1: 0,0307 dB; run 2: 0,0241 dB)

Render `kfvol237` (12:31:37–12:31:46Z, boot #199): wav md5 `ded03b967b058f5ba298a2289065ad74` — **byte-identical P1-237/242/243**. **start_time 0,0** (probe244-kfvol.json); analyzer in shifted (= unshifted) + unshifted render để đối chiếu.

| run | thời gian (Z) | boot | frames | wall | endCt | ct 7,0 @wall | clock | max \|Δ\| | W1 | verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 12:31:50–12:32:35 | #199 | 500 | 10,90 s | 7,92 | 9,40 s | 0,745× | **0,0307 dB** | +0,0004/−0,0307 | **ĐẠT (cả tiêu chí riêng)** |
| 2 | 12:32:35–12:33:29 | #199 | 514 | 14,68 s | 7,92 | 12,91 s | 0,542× | **0,0241 dB** | +0,0194/−0,0069 | **ĐẠT (cả tiêu chí riêng)** |

Bảng Δ chi tiết (L/R, dB):

| cửa sổ | run 1 | run 2 |
|---|---|---|
| W1 [0,2) | +0,0004/−0,0307 | +0,0194/−0,0069 |
| W2 | +0,0233/+0,0083 | +0,0241/+0,0106 |
| W3 | −0,0009/−0,0023 | +0,0006/+0,0022 |
| W4 | +0,0067/+0,0037 | +0,0073/+0,0018 |
| W5 | +0,0038/+0,0036 | +0,0044/+0,0052 |
| R1 (chẩn đoán) | +0,7210/+0,5264 | +0,3429/+0,1417 |

W2–W5 khớp P1 trong 0,003 dB cả hai run (như đợt 242/243). **Cả hai run đều ĐẠT tiêu chí riêng ≤0,049 dB của P1 với biên ≥0,018 dB** — F-243-P2-1 (run 2 đợt 243 W1 R −0,0653 dB) KHÔNG lặp lại. Lưu ý: header script kfvol analyze vẫn in "build ybuJUXAO" (chuỗi stale từ đợt 241 — rename chỉ thay "241"); bundle thật ghi trong JSON (CRSG2aye-, md5 d72d89ef). Run 2 chạy chồng 18 s cuối với build vite của P4 (12:33:11Z) nhưng bundle đã load từ đầu run nên không ảnh hưởng số đo (JSON ghi CRSG2aye-).

### 3.11 ĐO LẠI KIỂU POSTFIX (round244-p2-postfix) — PARITY 0,0148 dB ĐẠT

Workdir `round244-p2-postfix/` (copy postfix-243, rename 243pf→244pf).

**Mix flat240/nested240 (12:34:06–12:35:10Z):** PSNR inf cả hai cặp; frame identical (t=0,5 đen; t=2 R253; t=4/6,2 B254; t=7,5 đen); S1/S2 flat↔nested d = 0,0000. **Aligned (đã trừ start_time) flat↔nested max |Δ| = 0,0000 dB** — W1/W2/W3 dLa/dRa đều 0 (wav byte-identical: flat240.wav = nested240.wav = `9247185e…`; mp4 byte-identical `6318429b…`). **start_time = 0,978 cả hai** (đợt 243: flat 0,978 / nested 0,978; đợt 242: flat 0,0 / nested 0,978).

**Ducking (12:35:19–12:35:27Z):** start_time 0,0 cả hai; M0 −27,092/−27,139 (music alone = input −27,095 ✓); **M1 Δ = −1,2185/−1,2381 dB — identical postfix-241/242/243.** Ducking giữ nguyên chính xác.

**Audiomix 6-spec (12:35:27–12:35:43Z):** cả 6 wav **byte-identical postfix-241** (md5: 921be1f1, 02f78807, 450a043c, 42f8927e, c9943822, d646d1db5); start_time 0,0 cả 6.

**1-clip R-240-1 (12:35:43–12:35:58Z):** `oneclip244pf.mp4` start_time 0,978; wav md5 `1b0e264c…` — **byte-identical oneclip242pf**; tone ~−21,06 dBFS từ 0,00 s tới 5,50 s, tail −31,70 dBFS ở 5,50–5,75 s, im tuyệt đối sau 5,75 s (grid null) — **timing đúng, fix R-240-1 giữ.**

**Preview đa-lá (12:36:04–12:36:37Z):** OFF đã probe từ nested240.mp4 (không hardcode — script `preview244pf.mjs:181`); warmup 321 frame. **Aligned max |Δ| = 0,0148 dB — ĐẠT (≤0,1 dB)**, tái hiện postfix-241 (0,0138 dB), 242 (0,0128 dB) và 243 (0,0120 dB). Per-window aligned: W1 +0,0060/−0,0126; W2 +0,0044/+0,0015; W3 +0,0148/+0,0119. Misaligned max 2,9174 dB (cùng cơ chế lệch cửa sổ). **Lưu ý bundle:** preview này chạy SAU khi P4 build vite 12:33:11Z nên vite preview phục vụ bundle MỚI `index-DX-Ro3-k.js` (c7af1737) — khác bundle CRSG2aye- của các phép đo còn lại. Parity vẫn ĐẠT trên bundle mới (chứa thay đổi EnhancePanel/i18n đợt 244).

### 3.12 start_time — flat240 LẠI 0,978 (GIỮ NGUYÊN TỪ 243)

| render | start_time đợt 244 | đợt 243 | đợt 242 | postfix-241 |
|---|---|---|---|---|
| flat240.mp4 | **0,978** | 0,978 | 0,0 | 0,978 |
| nested240.mp4 | 0,978 | 0,978 | 0,978 | 0,978 |
| 6-spec (×6) | 0,0 | 0,0 | 0,0 | 0,0 |
| rvk244.mp4 | 0,0 | 0,0 | 0,0 | 0,0 |
| kfvol237.mp4 | 0,0 | 0,0 | 0,0 | 0,0 |
| duck240/duck240off | 0,0 | 0,0 | 0,0 | 0,0 |
| flat240s/nested240s | 0,0 | 0,0 | — | — |
| oneclip244pf.mp4 | 0,978 | 0,978 | 0,978 | 0,978 |

`flat240.mp4` start_time **GIỮ 0,978** đợt này (không lật như 242→243). **Lệ đứng (k)-242 ĐÃ ĐƯỢC ÁP DỤNG KHẮP NƠI đợt này:** mọi phép đo parity đều probe start_time từng render trước khi tính cửa sổ. Parity aligned giữ trong mọi trường hợp (mix 0,0000 dB; preview 0,0148 dB).

## 4. Đồng hồ media + thử nghiệm (A)

### 4.1 Đồng hồ pan a–d (ctMax/totalMs từng case) — 0/4 PASS

| pass | wav | mp3 | sweep | vid | verdict |
|---|---|---|---|---|---|
| a | 0,536× | 0,736× | **1,001×** | **0,994×** | **FAIL** (2/4) |
| b | 0,603× | 0,561× | 0,555× | 0,546× | **FAIL** (0/4) |
| c | 0,553× | 0,784× | 0,793× | 0,790× | **FAIL** (0/4) |
| d | **0,926×** | 0,682× | 0,863× | 0,789× | **FAIL** (1/4) |

Chi tiết (ctMax / totalMs / frames): a wav 3,22 s/6005 ms/223f; mp3 4,42/6002/289; sweep 7,32/7313/438; vid 4,97/5001/300. b wav 3,62/6010/232; mp3 3,37/6002/220; sweep 4,09/7379/264; vid 2,73/5008/183. c wav 3,33/6013/219; mp3 4,71/6002/298; sweep 5,81/7329/362; vid 3,95/5004/246. d wav 5,56/6002/332; mp3 4,09/6002/239; sweep 6,38/7388/378; vid 3,95/5008/235. Công thức ctMax/totalMs tái hiện CHÍNH XÁC bảng đồng hồ đợt 243 (kiểm lại từ pan243a–d-results.json: 0,995/1,005/0,999/1,004 so với LIMITS 243 ghi 0,995/1,005/0,998/1,004) — phương pháp đo không đổi, số đợt này là chậm thật.

**0/4 pass ĐẠT ≥0,90× trên mọi case — lần đầu tiên kể từ khi theo dõi (đợt 227) cả 4 pass đều FAIL** (đợt 241: 1/4; 242: 2/4; 243: 4/4). Chỉ 3/16 case ≥0,90×. Clock chậm nhất toàn đợt 0,546× (pass b vid), so với đợt 243 chậm nhất 0,966×.

Đồng hồ volkey/kfvol (ct 7,0 @wall): volkey run 1 0,546× / run 2 0,418× / run 3 0,489× (đợt 243: 0,985/1,000/1,002×); kfvol run 1 0,745× / run 2 0,542× (đợt 243: 0,821/0,721×).

**Chẩn đoán — nghẽn CPU do tải song song, không phải lỗi đồng hồ media của sản phẩm (4 bằng chứng):**
1. **Số frame rAF sụp khắp đợt:** warmup 233–296 frame/6 s (đợt 243: ~360); sweep pass b chỉ 264 frame so với 438 pass a; volkey 2.834–3.425 frame/90 s so với 5.233–5.402 đợt 243. Renderer bị bóp nhịp vẽ — dấu hiệu thiếu CPU, không phải media clock sai.
2. **Chậm không đều, theo tải từng lúc:** sweep pass a vẫn 1,001× (438 frame, đủ nhịp) trong khi wav-steps cùng pass a chỉ 0,536×; pass d wav 0,926× nhưng mp3 cùng pass chỉ 0,682×. Một lỗi đồng hồ hệ thống sẽ chậm đều mọi case.
3. **Đợt này 8–10 luồng chạy song song** (p1, p3, p4, t01, t2, t4, t5, t56, t7, t8, t9) trên cell 1,5 CPU chia sẻ — mỗi luồng mở Chromium/vite riêng. Đợt 243 cũng đông luồng nhưng P3 khi đó chưa mở DECODE tới 06:07Z và T8 chưa chạy harness nặng trong lúc P2 đo pan; đợt này P3 build vite 11:42Z + T8 harness + P1 render chạy chồng lên các pass pan.
4. **Parity vẫn đạt ở các case chậm:** kfvol clock 0,542–0,745× nhưng parity case B max chỉ 0,024–0,031 dB (tốt nhất từ trước tới nay); volkey A vẫn ĐẠT cả 3 run. Đồng hồ chậm làm méo thời gian phát, không làm sai biên độ — đúng chữ ký của nghẽn tài nguyên ngoài, không phải lỗi engine.
**Verdict theo chuẩn đứng vẫn là FAIL 0/4** — chuẩn đo không có ngoại lệ "do tải". T10/parent quyết có điều chỉnh chuẩn hay ghi nhận là sự kiện tải.

### 4.2 Thử nghiệm (A) — CƠ CHẾ ĐẠT; ĐỒNG HỒ KHÔNG ĐẠT; (A) GIỮ LÀM LỆ ĐỨNG

- **Cơ chế: ĐẠT — P3 KHÔNG mở DECODE trong slot 11:35:51–11:45:51Z.** Marker `DECODE-MEASURING` đầu tiên xuất hiện **11:46:01.633Z** (stat mtime chính xác tới ms), tức sau slot đúng 10 s; cùng lúc `smoke244-nohup.out` của P3 được tạo (11:46:01.611Z) — P3 bắt đầu smoke ngay sau slot. P2 kiểm marker liên tục trong slot: gate sạch 11:40:02Z, 11:40:28Z, 11:44:54Z; thư mục round244-p3 lúc 11:45:14Z chưa có marker/driver nào (chỉ có early-rate watcher bắt đầu 11:44:30Z — watcher, không phải DECODE). Verdict cơ chế thuộc về P3/T10 (P3 xác nhận marker đầu tiên của mình); P2 chỉ ghi nhận mốc quan sát được.
- **5/5 lần nặng chạm slot (lần thứ 3 liên tiếp; đợt 242: 5/5 lần đầu; 243: 5/5):** render 6-spec 11:40:12–11:40:24Z ✓; pan-d 11:40:28–11:41:49Z ✓; pan-c 11:41:49–11:43:00Z ✓; pan-b 11:43:00–11:43:56Z ✓; pan-a 11:43:56–11:44:51Z ✓ (kết thúc 60 s trước mốc cuối slot).
- **Đồng hồ: KHÔNG ĐẠT** (0/4 pass pan ĐẠT; chuẩn ≥3/4). → **(A) KHÔNG đạt cả hai tiêu chí đợt này** (đợt 243 đạt cả hai lần đầu). **(A) GIỮ làm lệ đứng cho tới khi parent quyết** — P2 không tự chốt (A).

## 5. Baseline cuối đợt + kiểm chứng độc lập (tsc / vite build / unit)

Baseline cuối đợt (12:40Z, md5): `audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `audioEngine.ts` fb510482, `nestedPreview.ts` 43d6930f, `store.ts` 9be646e9, `nestUtils.ts` b5d264f4 — KHÔNG ĐỔI so với đầu đợt. **Thay đổi trong đợt thuộc luồng khác:** `EnhancePanel.tsx` + `i18n/en.json` + `i18n/vi.json` (11:45:17–11:45:26Z), `reverseAudio244P3.test.ts` (11:40:53Z) — xem §1.

- **tsc: exit 0, 0 lỗi** — `npx tsc --noEmit -p apps/web/tsconfig.json` (12:37:03–12:37:57Z).
- **vite build: PASS** — `npx vite build` 12:37:59–12:38:13Z, built 11,95 s, exit 0; dist thành `index-DX-Ro3-k.js` **c7af1737 — byte-identical bản P4-244 build 12:33:11Z** (xem §1). Cảnh báo chunk >500 kB (đã có từ trước, không mới). Lưu ý: build này của P2 GHI ĐÈ dist CRSG2aye- (dist lúc mở) bằng DX-Ro3-k — nhưng P4 đã ghi đè trước đó lúc 12:33:11Z, và mọi phép đo của P2 đều đã xong trước 12:36:39Z trên bundle đã load (CRSG2aye- cho pan/volkey/kfvol; DX-Ro3-k cho preview postfix — xem §3.11).
- **Unit test `audioEngine212P2.test.ts`: 22 nhóm assert đều in ✓ PASS trong stdout + dòng "22 nhóm assert PASS (audioEngine212P2 + 213 balance)", NHƯNG vitest 5.1.2 thoát 1** — "Error: No test suite found in file …" (0 test) vì file không chứa `test()`/`it()` nào (assert chạy ở import time). Không có binary vitest local trong repo (`node_modules/.bin/vitest` vắng; script `test:unit` ở root chạy render self-test, không phải vitest). **KHÔNG ghi "22/22 vitest PASS"** — chỉ ghi: 22 nhóm assert PASS trong output; vitest thoát 1 vì thiếu test suite (F-242-P2-3 GIỮ, theo (l)-242).
- **P2 không sửa code repo nào.**

## 6. Giới hạn, nợ và các F

- **F-244-P2-1 (MỚI):** tone 1/56 VƯỢT — pass b wav −0,5 R +0,049738 dB (vượt 0,000738 dB). Chuỗi 0/56 1 → 0. Bằng chứng biên đo (render byte-identical; ô vượt ở pass chậm nhất; vượt sát giới hạn) — xem §3.1. Cần theo dõi ở đợt 245: nếu max tone lại quanh 0,049–0,050 dB thì giới hạn 0,049 dB đang ở đúng đuôi phân bố đo, cần parent xem xét lại ngưỡng hoặc phương pháp đo (không phải lỗi sản phẩm).
- **F-244-P2-2 (MỚI):** đồng hồ media 0/4 pass — lần đầu cả 4 pass đều FAIL kể từ khi theo dõi. Chẩn đoán nghiêng về nghẽn CPU do 8–10 luồng song song (xem §4.1). Cần T10/parent quyết: ghi nhận là sự kiện tải hay điều chỉnh chuẩn đo (ví dụ: đo đồng hồ khi cell rảnh hơn, hoặc tách pass đo đồng hồ khỏi các luồng nặng).
- **F-243-P2-1 ĐỀ XUẤT ĐÓNG:** kfvol W1 R vượt tiêu chí riêng đợt 243 KHÔNG lặp lại — đợt này cả hai run đều ≤0,0307 dB (dưới tiêu chí riêng 0,049 dB). Parent quyết.
- **F-242-P2-3 GIỮ:** unit test không có test suite — vitest thoát 1 dù 22 nhóm assert PASS (xem §5). Không phải lỗi code; cần luồng sở hữu file quyết định có bọc assert thành `test()` hay không.
- **F-227-P2-2 ĐÃ ĐÓNG đợt 243** (parent quyết) — đồng hồ đợt này 0/4 không mở lại F (F đã đóng; theo dõi bằng F-244-P2-2 mới).
- **0 vi phạm gate của P2 đợt này** (xem §7).
- **(A) GIỮ làm lệ đứng** (cơ chế đạt, đồng hồ không đạt — xem §4.2).

### 6.1 Ảnh hưởng của reboot #198→#199 (11:48:44Z) — điều phối yêu cầu ghi rõ

- **Reboot: #198→#199 lúc 11:48:44Z khung btime** (`/proc/stat` btime 1796557724; `uptime -s` = 2026-12-06 11:48:44; boot_id `6aef000a-3fca-4f9c-91e4-351504836055`). **Lần thứ 16 liên tiếp** không lên kế hoạch (đợt 243: lần thứ 15); xảy ra GIỮA ĐỢT 244 (12m53s sau khi đợt mở 11:35:51Z). #198 sống 917 s — ngắn nhất trong các boot gần đây (#195: 7.969 s; #196: 8.251 s; #197: ~12.408 s).
- **Harness P2 KHÔNG bị gián đoạn lần đo nào:** reboot rơi vào khe CHỜ DECODE — pan cuối kết thúc 11:44:51Z giờ tường (≈ 11:44:18Z khung btime), reboot ≈ 11:49:17Z giờ tường (btime 11:48:44Z + ~33 s lệch đồng hồ), volkey bắt đầu gate 12:24:31Z giờ tường. Không có lần đo nào đang chạy tại thời điểm reboot, không có lần chạy lại nào cần thiết. **Verdict đã đo xong trên #198 (tone/vid) KHÔNG viết lại** — dữ liệu thu xong trước reboot, JSON nguyên vẹn trong hidden_files, render byte-identical đợt 242/243.
- **/tmp bị xóa bởi reboot** (watcher log pre-reboot mất — các log watcher của render6/pan-a–d đều ở /tmp/round244-p2; nội dung đã ghi trong output exec: gate sạch trước/sau mọi lần, không cờ nào được tạo — watcher chỉ tạo file log khi có cờ, và không file nào tồn tại trước reboot theo kiểm tra lúc đó). **Hậu quả kéo dài:** sau reboot, /tmp/round244-p2 KHÔNG tồn tại cho tới khi P2 tạo lại 12:31:02Z — nên watcher của volkey run 1–3 (12:24:31–12:30:56Z) KHÔNG ghi được log dù có cờ (thư mục đích vắng; `run-heavy244.sh` redirect thất bại lặng lẽ). Gate trước/sau mọi run volkey đều sạch (kiểm marker thật, không qua /tmp) và DECODE đã GO 12:21:32Z, W1 không xuất hiện lần nào trong đợt — nên 0 cờ là kết luận đứng, nhưng bằng chứng watcher cho 3 run volkey bị THIẾU (không phải bằng chứng 0 cờ từ watcher). Từ run kfvol trở đi /tmp đã tồn tại lại; các watcher log sau reboot cũng không tồn tại (= 0 cờ).
- **DECODE window của P3 straddled reboot:** marker DECODE tạo 11:46:01Z (trên #198), GO 12:21:32Z (trên #199, theo driver-244.log). P3 tự chịu trách nhiệm về tính liên tục cửa của mình; P2 chỉ ghi nhận mốc.
- **Đối chiếu P3:** P3-244 mở DECODE lần đầu 11:46:01.633Z (sau slot (A) 10 s) — cơ chế (A) ĐẠT (xem §4.2).
- **Nợ đứng:** (1) start_time mp4 không ổn định giữa các lần render (§3.12) — lệ probe-từng-render đã ghi và đã áp dụng; (2) tone dao động quanh giới hạn 0,049 dB (F-244-P2-1) — theo dõi đợt 245; (3) đồng hồ media sụp 0/4 dưới tải song song (F-244-P2-2) — cần quyết chuẩn đo; (4) stale string "build ybuJUXAO" trong script kfvol analyze (cosmetic, từ đợt 241); (5) `test:unit` root không chạy vitest — luồng sở hữu quyết; (6) watcher log mất khi /tmp bị xóa sau reboot + thư mục /tmp không tự tái tạo — lần sau P2 tạo lại /tmp/round244-p2 NGAY sau khi phát hiện reboot (đợt này tạo lại muộn 12:31:02Z, sau 3 run volkey).
- **W1: 0 cửa** trong thời gian P2 làm việc (không có marker W1-ACTIVE nào xuất hiện; gate kiểm liên tục sạch). **DECODE: 1 cửa** (P3, 11:46:01–12:21:32Z; P2 chờ GO rồi mới đo tiếp — xem §7). **KHÔNG push. KHÔNG binary trong batch.**

## 7. Gate log đầy đủ (7 marker: 3 W1 + 4 DECODE)

Sạch trước/sau mọi lần chạy nặng và mọi lần ghi file; KHÔNG có cửa W1 nào; DECODE lên 11:46:01Z, P2 chờ tới GO 12:21:32Z mới chạy tiếp:

- 11:40:02Z sạch (baseline) · 11:40:12Z sạch → render 6-spec → 11:40:24Z sạch · 11:40:28Z sạch → pan-d → 11:41:49Z sạch · 11:41:49Z sạch → pan-c → 11:43:00Z sạch · 11:43:00Z sạch → pan-b → 11:43:56Z sạch · 11:43:56Z sạch → pan-a → 11:44:51Z sạch · 11:44:54Z sạch (probe + analyze; không chạy nặng) · **reboot #198→#199 11:48:44Z khung btime** (giữa hai lần kiểm, xem §6.1/§9) · **DECODE-MEASURING lên 11:46:01.633Z** (P3 smoke; P2 CHỜ, không chạy nặng, không ghi repo-1) · kiểm 11:49:39Z / 11:54:36Z / 11:59:33Z / 12:04:33Z / 12:09:28Z / 12:14:20Z / 12:19:13Z đều DECODE HIỆN (chờ) · **GO 12:21:32Z** (driver-244.log) · 12:24:05Z sạch (xác nhận GO) · 12:24:10Z sạch · 12:24:15Z sạch → render-vk → 12:24:27Z sạch · 12:24:31Z sạch → volkey run 1 → 12:26:45Z sạch · 12:26:45Z sạch → volkey run 2 → 12:28:53Z sạch · 12:28:53Z sạch → volkey run 3 → 12:30:56Z sạch.
- 12:31:02Z tạo lại /tmp/round244-p2 (sau reboot) · 12:31:37Z sạch → render-kfvol → 12:31:46Z sạch · 12:31:50Z sạch → kfvol run 1 → 12:32:35Z sạch · 12:32:35Z sạch → kfvol run 2 → 12:33:29Z sạch · 12:34:06Z sạch → mix-pf → 12:35:10Z sạch · 12:35:19Z sạch → duck-pf → 12:35:27Z sạch · 12:35:27Z sạch → audiomix-pf → 12:35:43Z sạch · 12:35:43Z sạch → 1-clip-pf → 12:35:58Z sạch · 12:36:01Z sạch → preview-pf → 12:36:39Z sạch · tsc/build/unit: 12:37:03Z, 12:37:59Z, 12:39:14Z, 12:39:26Z đều sạch · LIMITS chunk 1/2/3: 12:40:07Z, 12:40:34Z, 12:41:19Z đều sạch.
- Watcher log: **không file log nào được tạo sau khi /tmp tái tạo** (watcher chỉ tạo file khi có cờ) — 0 cờ trong toàn bộ đợt làm việc của P2. Các log watcher pre-reboot mất cùng /tmp khi reboot xóa (xem §6.1); watcher volkey run 1–3 không ghi được vì /tmp/round244-p2 chưa tồn tại sau reboot (xem §6.1) — gate trước/sau mọi lần đều sạch nên 0 cờ là kết luận đứng.
- **W1: 0 cửa. DECODE: 1 cửa (P3, 11:46:01–12:21:32Z, P2 chờ GO).** P3 mở DECODE lần đầu 11:46:01.633Z — sau slot (A) 10 s.

## 8. File / bằng chứng

- LIMITS này: `docs/PHASE9_ROUND244_P2_LIMITS.md` (+ `.done` 0 byte sau gate sạch cuối).
- Workdir: `workspace/goals/capcut-clone-video-editor/hidden_files/round244-p2/` — script: `pan244.mjs`, `render244.mjs`, `render244-vk.mjs`, `render244-kfvol-xcheck.mjs`, `volkey244.mjs`, `volkey244-gains.ts/.json`, `kfvol244-xcheck.mjs`, `analyze244.py`, `max244.py`, `warmup244.py`, `gate244.sh`, `watch-flag244.sh`, `run-heavy244.sh`, `probe244.py`, `rms244.py`; kết quả JSON: `pan244a/b/c/d-results.json`, `render244-results.json`, `render244-vk-results.json`, `render244-kfvol-xcheck-results.json`, `volkey244-preview-run1/2/3.json`, `kfvol244-xcheck-results-run1/2.json`; phân tích: `analyze244-results.txt`, `max244-results.txt`; probe: `probe244-6spec.txt`, `probe244-rvk.json`, `probe244-kfvol.json`; `media/`, `out/` (mp4/wav render).
- Workdir postfix: `workspace/goals/capcut-clone-video-editor/hidden_files/round244-p2-postfix/` — `measure244pf-ab-results.json`, `render244pf-duck-results.json`, `render244pf-results.json`, `render244pf-1clip-results.json`, `preview244pf-results.json`, `out/` (flat240/nested240/duck240/oneclip244pf mp4+wav).
- Tham chiếu: `docs/PHASE9_ROUND243_LIMITS.md` (85.132 B / `02c93467`, parent đóng, ĐỢT SẠCH #27, 17 bullet (a)–(q), (q) parent-243 = 21), `docs/PHASE9_ROUND243_P2_LIMITS.md`, `docs/PHASE9_ROUND244_P1_LIMITS.md` (chưa đọc — P2 không dùng số P1 làm nguồn quyết).
- Log watcher/unit/tsc/build: `/tmp/round244-p2/unit.log` (post-reboot; pre-reboot watcher log mất theo /tmp, xem §6.1/§7).

## 9. Phụ lục reboot #198→#199 (11:48:44Z) — ghi theo thông báo điều phối

**Xác minh trực tiếp (12:31:02Z):** `/proc/stat` btime **1796557724**; `boot_id` **6aef000a-3fca-4f9c-91e4-351504836055**; `uptime -s` = **2026-12-06 11:48:44** — KHỚP với thông báo điều phối (btime #199 = 1796557724, reboot lúc 11:33:27Z là #197→#198). Boot hiện tại vẫn #199 lúc kiểm (12:40Z). #198 sống **917 s** (1796557724 − 1796556807). Reboot KHÔNG lên kế hoạch, **lần thứ 16 liên tiếp**.

### 9.1 Từng phép đo — xong trước reboot hay chết theo reboot

| Phép đo | Thời gian (giờ tường) | Boot | Kết quả |
|---|---|---|---|
| Render 6-spec (tone/vid đối chiếu) | 11:40:12–11:40:24Z | #198 | **Xong trước reboot** — 6 mp4 byte-identical đợt 242/243 |
| Pan d (tone/vid/sweep/UI) | 11:40:28–11:41:49Z | #198 | **Xong trước reboot** |
| Pan c | 11:41:49–11:43:00Z | #198 | **Xong trước reboot** |
| Pan b | 11:43:00–11:43:56Z | #198 | **Xong trước reboot** |
| Pan a | 11:43:56–11:44:51Z | #198 | **Xong trước reboot** |
| Probe 6-spec + analyze/max | 11:44:54–11:45:10Z | #198 | **Xong trước reboot** — tone 1/56, vid 0/28 đã chốt trên #198 |
| (Chờ DECODE — không đo) | 11:46:01–12:21:32Z | #198→#199 | **Reboot 11:48:44Z khung btime rơi vào khe chờ** |
| Render rvk244 (volkey A) | 12:24:15–12:24:27Z | **#199** | Chạy sau reboot — wav byte-identical rvk242/243 |
| Volkey A run 1/2/3 | 12:24:31–12:30:56Z | **#199** | Chạy sau reboot, exit 0, đủ frames |
| Render kfvol237 (volkey B) | 12:31:37–12:31:46Z | **#199** | Chạy sau reboot — wav byte-identical P1-237 |
| Kfvol run 1 / run 2 | 12:31:50–12:33:29Z | **#199** | Chạy sau reboot, cả hai trọn vẹn lần đầu |
| Postfix (mix/duck/audiomix/1-clip/preview) | 12:34:06–12:36:39Z | **#199** | Chạy sau reboot, exit 0 toàn bộ |
| tsc / vite build / unit | 12:37:03–12:39:32Z | **#199** | Chạy sau reboot |

**KHÔNG có phép đo nào chết theo reboot** — khác F-242-P2-2 (kfvol run-2 lần thử 1 đợt 242 chết vì vite không lên trong cửa tắt máy). Reboot rơi đúng vào khe chờ DECODE (~35 phút giữa pan xong và volkey bắt đầu); không có lần đo nào đang chạy tại thời điểm reboot, không có lần chạy lại nào cần thiết. **Verdict đã đo xong trên #198 (tone/vid) KHÔNG viết lại** — dữ liệu thu xong trước reboot, JSON nguyên vẹn trong hidden_files, render byte-identical đợt 242/243.

### 9.2 /tmp mất gì

- **Mất:** toàn bộ `/tmp/round244-p2/` pre-reboot — gồm các log watcher của render6, pan-d/c/b/a (watcher chỉ tạo file khi có cờ; **không file nào tồn tại trước reboot** — đã kiểm bằng `ls` (thư mục rỗng) và bằng việc không có file nào được tạo; gate trước/sau mọi lần đều sạch nên 0 cờ là kết luận đứng, không phải suy đoán từ file mất).
- **Không mất:** không có draft LIMITS nào ở /tmp (LIMITS viết thẳng vào repo-1 theo chunk, có gate-check trước mỗi chunk); không có JSON kết quả nào ở /tmp (tất cả trong hidden_files, còn nguyên); không có số đo nào chỉ nằm trong /tmp.
- Sau reboot P2 tạo lại `/tmp/round244-p2/` lúc **12:31:02Z** (muộn — sau 3 run volkey; xem nợ (6) §6.1); các watcher log sau reboot cũng không tồn tại (= 0 cờ).

### 9.3 Bundle đo có đổi không sau reboot

**CÓ ĐỔI — nhưng không phải do reboot.** Dist trước reboot: `index-CRSG2aye.js` d72d89ef (kiểm 11:38Z). Dist sau reboot: P4-244 build vite 12:33:11Z → `index-DX-Ro3-k.js` c7af1737 (do source đổi trong đợt: EnhancePanel.tsx + i18n 11:45:17–11:45:26Z); P2 build lại 12:38:13Z cho **byte-identical c7af1737**. Mọi lần đo pan/volkey/kfvol chạy trên CRSG2aye- (JSON ghi bundle từng run); riêng preview postfix chạy trên DX-Ro3-k (xem §3.11). Reboot không làm đổi bundle — chỉ có build của luồng khác làm đổi.
