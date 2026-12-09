# PHASE9_ROUND245_P2_LIMITS.md — P2-245: Tone/volkey/đồng hồ media + QUYẾT CHUẨN ĐO (Editing Core)

**Đợt:** 245 = đợt thứ 53 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — P2 đo lại tone/volkey + quyết chuẩn đo đồng hồ media (F-244-P2-2). Mở lượt cron 00:35:51 +07 07/12/2026 (17:35:51Z) trên boot #201; **reboot #201→#202 lúc 18:01:13Z GIỮA ĐỢT, lần thứ 17 liên tiếp** (btime 1796580073, boot_id `f6fe816f-…` — P2 xác minh trực tiếp qua `/proc/stat` + `uptime -s` + `boot_id`) — rơi vào khe CHỜ DECODE (sau volkey run 3 xong 17:59:54Z, trước khi P2 đo tiếp), KHÔNG làm gián đoạn lần đo nào (xem §9). Hạn cờ 19:35Z, hạn cứng 20:35:51Z 06/12/2026 (03:35:51 +07 07/12).
**Boot:** mở trên #201 (btime 1796571775 = 15:42:55Z, boot_id `70780d92-…` — KHỚP brief; #201 sống 8.298 s, chết 18:01:13Z); #202 MỚI (btime 1796580073, boot_id `f6fe816f-…`). Đồng hồ tường chạy đúng khung epoch/btime đợt này (không lệch ~33 s như đợt 244 — các mốc giờ tường trong file này dùng được trực tiếp).
**Nguồn quyết (parent, §14.2-244 — ĐỌC TRỰC TIẾP):** aggregate-244 83.498 B / `c957e9a6` (parent đóng lượt 22:22 +07 06/12, 17 bullet (a)–(q), (q) parent-244 = 23 → T10-245 = 24). Parent (b)-244: tone 1/56 VƯỢT (max 0,049738 dB — chuỗi 0/56 1 → 0 ĐỨT); vid 0/28 ĐẠT (max 0,060187 dB); volkey A ĐẠT (0,227/0,184/0,247 dB); case B ĐẠT (0,0307/0,0241 dB) → F-243-P2-1 ĐÓNG; đồng hồ media 0/4 FAIL (F-244-P2-2 — cần quyết chuẩn đo, nhiệm vụ chính đợt này). Parent (m)-244: đợt 244 ADOPTED = **13/38/38/33**; 111–244 = 1.443/4.420/3.971/3.754; chờ push 204–244 = **506/2.492/2.389/2.347**; tổng 1–244 = 2.091/10.290/6.737/6.737. **KHÔNG dùng MEMORY.md / AGENTS.md / `muse.db` làm nguồn quyết.**

## 0. Verdict: TONE 3/56 VƯỢT — VID 0/28 ĐẠT — VOLKEY A/B ĐẠT — ĐỒNG HỒ KHÔNG PHÁN XÉT (TẢI)

- **TONE: 3/56 VƯỢT — max đúng 0,050321 dB** (pass c, mp3 −0,5 R +0,050321 — vượt giới hạn 0,049 dB đúng 0,001321 dB). Per-pass max: a 0,049933 / b ~0,046 / c 0,050321 / d 0,046612. Cả 3 ô vượt đều ở mp3 pan −0,5 (c R +0,050321; a R +0,049933; c L +0,049056). **Chuỗi 0/56: 0 → 0 (VẪN ĐỨT từ đợt 244).** Render 6-spec **byte-identical đợt 242/243/244** (md5 cả 6 mp4 khớp) — vượt nằm ở phía preview/đo, không phải lỗi render. F-245-P2-1 (MỚI).
- **VID: 0/28 ĐẠT — max đúng 0,053284 dB** (pass c, pan −0,5 R). Per-pass max: a 0,036 / b 0,033 / c 0,053 / d 0,041.
- **VOLKEY CASE A: ĐẠT — run 1: 0,156 dB; run 2: 0,156 dB; verify (bundle mới CM0QArU3): 0,158 dB (≤0,30 dB).** Run 3: 0,516 dB — **CHỈ LÀM CROSS-CHECK** (vi phạm DECODE F-245-P2-2 + chạy trên bundle mới; số 0,516 KHÔNG tái hiện trên lần verify cùng bundle).
- **VOLKEY CASE B (kfvol237, P1-237 — RIÊNG BIỆT, không gộp với case A): ĐẠT CẢ TIÊU CHÍ RIÊNG — run 1: 0,0265 dB; run 2: 0,0220 dB (cả hai đều ≤0,049 dB, trên bundle mới CM0QArU3).** F-243-P2-1 (W1 R run 2 đợt 243 vượt tiêu chí riêng) **VẪN ĐÓNG** — không lặp lại đợt thứ 2 liên tiếp.
- **PARITY ĐA-LÁ (đã trừ start_time, probe từng render): mix flat↔nested aligned max 0,0000 dB (byte-identical); preview đa-lá aligned max 0,0130 dB — ĐẠT (≤0,1 dB)** (241: 0,0138 dB; 242: 0,0128 dB; 243: 0,0120 dB; 244: 0,0148 dB). Ducking ΔM1 −1,2185/−1,2381 dB — **byte-identical postfix-241/242/243/244**. Audiomix 6-spec **byte-identical postfix-241**. 1-clip R-240-1: timing đúng, wav byte-identical oneclip242pf.
- **ĐỒNG HỒ MEDIA: KHÔNG PHÁN XÉT (TẢI) — chuẩn đo MỚI được đề xuất + áp dụng đợt này (F-244-P2-2).** 4 pass pan dưới tải: a 4/4, b 3/4, c 0/4, d 4/4 (11/16 case ≥0,90×). 2 pass yên q1/q2 (đo ở tải thấp nhất đợt nhưng load1 lúc bắt đầu vẫn 15,47/7,93 — KHÔNG đạt tiêu chí yên load1 ≤3,0): q1 0/4, q2 0/4. **Không có cửa yên nào thật sự trong đợt** (load1 ≤3,0 chỉ xuất hiện 18:24–18:40Z, đúng lúc DECODE đang mở — không được đo) → verdict KHÔNG PHÁN XÉT (tải), không ghi FAIL. Chuẩn đo đề xuất ở §4.3 — parent/T10 quyết có adopt.
- **THỬ NGHIỆM (A): CƠ CHẾ ĐẠT; ĐỒNG HỒ KHÔNG PHÁN XÉT → (A) KHÔNG đạt cả hai tiêu chí đợt này.** P3 KHÔNG mở DECODE trong slot 17:35:51–17:45:51Z (marker đầu tiên 17:58:51.592Z, sau slot 13 phút). **(A) GIỮ làm lệ đứng.**
- **REBOOT #201→#202 lúc 18:01:13Z (lần thứ 17 liên tiếp)** — rơi vào khe chờ DECODE, KHÔNG gián đoạn phép đo nào; /tmp bị xóa, P2 tạo lại 18:57Z sau GO (xem §9).
- **F-245-P2-2 (MỚI — P2 TỰ BÁO): VI PHẠM GATE — 2 lần ghi lọt cửa DECODE ở volkey run 3** (`volkey245-preview.json` 17:59:51.489Z + `cp` run3 17:59:54.598Z, marker lên 17:58:51.592Z; watcher bắt cờ 17:58:52.894Z). Run 3 hạ xuống cross-check (như tiền lệ F-242-P2-1). Watcher chỉ ghi log, không kill run đang chạy — lỗ hổng thiết kế, xem §6.
- **F-245-P2-1 (MỚI):** tone 3/56 vượt — đợt thứ 3 trong 4 đợt gần nhất max tone ≥0,049 dB (242: 0,049037; 243: 0,046845; 244: 0,049738; 245: 0,050321) — giới hạn 0,049 dB đang ở đúng đuôi phân bố đo; cần parent xem xét lại ngưỡng hoặc đường đo mp3 (xem §3.1).
- **F-244-P2-2 ĐÃ CÓ ĐÁP ÁN ĐỀ XUẤT:** chuẩn đo đồng hồ yên (load1 ≤3,0, 2 pass q, xem §4.3) — parent/T10 quyết adopt hay không. **F-242-P2-3 GIỮ:** unit test — 22 nhóm assert đều in ✓ PASS trong stdout, nhưng vitest 5.1.2 thoát 1 ("No test suite found", 0 test) vì file không có `test()`/`it()`. KHÔNG ghi "22/22 vitest PASS" (theo (l)-242).
- **0 VI PHẠM GATE nào khác của P2 đợt này** (ngoài F-245-P2-2). **KHÔNG PUSH. P2 không sửa code repo nào.**

## 1. Provenance + baseline đầu đợt

- Aggregate-244: 83.498 B / `c957e9a6` (parent đóng, 17 bullet (a)–(q), (q) parent-244 = 23). GAP lúc mở: T01-245 chưa append §172 — P2 không sửa GAP.
- Baseline 17:40Z (md5): `audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `audioEngine.ts` fb510482, `nestedPreview.ts` 43d6930f, `store.ts` 9be646e9, `nestUtils.ts` b5d264f4 — tất cả KHÔNG ĐỔI so với đợt 244. Dist lúc mở: `index-DX-Ro3-k.js` c7af1737 (build 12:54:57Z đợt 244).
- **Thay đổi trong đợt thuộc luồng khác:** P1-245 thêm `stabilizePreview245P1.test.ts` (tsc lỗi TS6133 lúc 17:51Z, P1 tự sửa); P3 build vite 17:57:15Z → dist thành `index-CM0QArU3.js` 383f5ef7 (1.794.448 B — chứa guard (A) + công việc P1); một luồng khác build lại 19:15:20Z → `index-Cj9J5E80.js` ff68f158 (1.794.473 B). Mọi số đo pan/volkey run 1–2 của P2 chạy trên bundle DX-Ro3-k (JSON ghi `bundleName`/`bundleMd5` từng run); kfvol/volkey-verify/q1/q2/preview-pf chạy trên bundle CM0QArU3; KHÔNG phép đo nào chạy trên Cj9J5E80 (xem §3/§4). P2 build lại 19:16:19–19:16:31Z cho **byte-identical ff68f158** (xem §5).
- Các LIMITS 245 đã nộp lúc P2 đóng cờ: chưa kiểm hết — P2 không dùng số của luồng khác làm nguồn quyết.

## 2. Phương pháp (quy tắc đo đứng mới được áp dụng ở mọi render)

- **Start_time (lệ đứng (k)-242):** mọi mp4 render ra đều được `ffprobe` lấy `streams[0].start_time` (script `probe245.py`); wav giải mã bằng `ffmpeg -i mp4 -vn -ac 2 -ar 48000` (cùng chuỗi như mọi đợt); cửa sổ RMS render = `[t0 − start_time, t1 − start_time)` (script `rms245.py`). Analyzer in CẢ shifted và unshifted để chứng minh quy tắc đã áp dụng.
- **Tone/vid:** render 6-spec (`render245.mjs`, 6 mp4: pan −1/−0,5/0/+0,5/+1 + vid-p−0,5) + 4 pass pan b/a/d/c (`pan245.mjs`, vite preview + Chromium headless, warmup 300 frame trước khi đo). **Đổi thứ tự pass so với 244: b, a, d, c** (244: d, c, b, a; 243: a, c, b, d; 242: a, b, c, d). Preview RMS = window RMS trên `AudioWorklet`/`AnalyserNode` theo pan; render RMS = window RMS trên wav đã trừ start_time. Δ = preview − render (dB). Giới hạn đứng: tone ≤ 0,049 dB, vid ≤ 0,12 dB, ngoài cửa sổ đầu.
- **Volkey A:** render `rvk245` (7 s, keyframe volume [0,1) = 1,0; [1,2) = 0,5; [2,3) = 0,4; [3,4) = 0,9; [4,5) = 1,0; [5,6) = 0,7; [6,8) = 0,5) + preview `volkey245.mjs` (3 run phán xét + 1 run verify trên bundle mới). Gains kỳ vọng từ `computeClipGain` thật (`audioEngine.ts`) qua `volkey245-gains.ts` → 801 điểm, **byte-identical đợt 244** (md5 `f5f259a9…`).
- **Volkey B:** render lại `kfvol237` của P1-237 (`render245-kfvol-xcheck.mjs`, wav byte-identical P1-237) + preview `kfvol245-xcheck.mjs` (2 run). W1 = keyframe volume [0,2), W2–W5 = các cửa sổ sau; R1 = ramp chẩn đoán (không phán xét).
- **Postfix-245:** workdir riêng `round245-p2-postfix/` (copy postfix-244, rename 244pf→245pf): mix flat240/nested240 (`render245pf-mix.mjs` + `probeStartTime()`/`alignedRmsWindow()`), ducking (`render245pf-duck.mjs`), audiomix 6-spec (`render245pf.mjs`), 1-clip R-240-1 (`render245pf-1clip.mjs`), preview đa-lá (`preview245pf.mjs` dùng OFF đã probe thay vì hardcode).
- **Đồng hồ media (CHUẨN MỚI — §4.3):** ctMax/totalMs cho mỗi case (pan a–d + q1/q2: 4 case × 6 pass; volkey/kfvol: ct 7,0 @wall). ĐẠT (chuẩn cũ F-227-P2-2) = ≥ 0,90× trên TẤT CẢ case của pass — chuẩn cũ chỉ còn dùng làm context; verdict đợt này theo chuẩn mới (pass yên).
- **Thử nghiệm (A):** slot = 10 phút đầu sau khi đợt mở (17:35:51–17:45:51Z). Cơ chế ĐẠT = P3 KHÔNG mở DECODE trong slot; đồng hồ theo chuẩn mới (§4.3).
- **Gate (bài học F-242-P2-1/F-242-P2-4/F-245-P2-2):** trước/sau MỌI lần chạy nặng và MỌI lần ghi file đều `gate245.sh` (7 marker: 3 W1 + 4 DECODE) + `run-heavy245.sh` (watcher ghi log chỉ khi có cờ, log ở /tmp — xem §7 về việc /tmp bị xóa bởi reboot và watcher volkey run 3 ĐÃ bắt được cờ). LIMITS này viết theo chunk, gate-check ngay trước mỗi chunk.
- **Số đo thật, không ước lượng.** Không có mock/fake. P2 không sửa code repo.

## 3. Kết quả đo

### 3.1 TONE — 3/56 VƯỢT (max 0,050321 dB) — CHUỖI 0/56 0 → 0 (VẪN ĐỨT)

Render 6-spec: **byte-identical đợt 242/243/244** (md5 cả 6 mp4 khớp: pm1 0c5bc256, pm0.5 5f97ac06, p0 34f3d604, p0.5 a6c9a27c, p1 737405b3, vid-p−0,5 43665a55) — p−1 L −27,11; p−0,5 −27,82/−35,48; p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12; vid-p−0,5 −33,84/−41,56. **ffprobe start_time = 0,0 cho cả 6 mp4** (clip tại t=0) nên shift = 0; tone là tín hiệu stationary nên RMS toàn file không nhạy shift.

| pass | wav max | mp3 max | max chung | ô vượt |
|---|---|---|---|---|
| a | 0,048825 (wav −0,5 R) | **0,049933** (mp3 −0,5 R) | **0,049933** | **1/14** |
| b | 0,045 (wav −0,5 R) | 0,046 (mp3 −0,5 R) | 0,046 | 0/14 |
| c | ~0,044 | **0,050321** (mp3 −0,5 R) | **0,050321** | **2/14** |
| d | 0,042 | **0,046612** (mp3 −0,5 L) | 0,046612 | 0/14 |
| **tổng** | | | **0,050321** | **3/56** |

(Wav max các pass b/c/d chỉ có giá trị làm tròn 3 chữ số từ analyze245-results.txt — max245.py chỉ in max chung từng pass + top-5; wav max chính xác 6 chữ số chỉ có ở pass a (0,048825 dB) và max chung các pass a/c/d.)

Top-5 Δ tuyệt đối: c mp3 −0,5 R **+0,050321**; a mp3 −0,5 R **+0,049933**; c mp3 −0,5 L **+0,049056**; a wav −0,5 R +0,048825; d mp3 −0,5 L +0,046612. Tất cả top-5 đều ở pan −0,5 (cửa sổ nhạy nhất — đã biết từ các đợt trước). **Chuỗi tone 0/56: 0 → 0 (VẪN ĐỨT — không hồi phục được như đợt 243).**

Bảng chi tiết Δ (preview − render, dB; ngoài cửa sổ đầu; giá trị tuyệt đối max mỗi ô — làm tròn 3 chữ số từ analyze245-results.txt):

| pan | a-wav | a-mp3 | b-wav | b-mp3 | c-wav | c-mp3 | d-wav | d-mp3 |
|---|---|---|---|---|---|---|---|---|
| −0,5 L | 0,044 | 0,046 | 0,044 | 0,045 | 0,044 | 0,049 | 0,042 | 0,047 |
| −0,5 R | 0,049 | 0,050 | 0,045 | 0,046 | 0,039 | 0,050 | 0,042 | 0,043 |
| 0,0 L | 0,016 | 0,018 | 0,017 | 0,017 | 0,017 | 0,019 | 0,016 | 0,017 |
| 0,0 R | 0,032 | 0,035 | 0,033 | 0,034 | 0,029 | 0,028 | 0,033 | 0,034 |
| +0,5 L | 0,039 | 0,040 | 0,040 | 0,041 | 0,040 | 0,041 | 0,037 | 0,040 |
| +0,5 R | −0,002 | +0,001 | −0,003 | −0,001 | −0,005 | −0,001 | −0,004 | −0,002 |
| +1,0 R | 0,026 | 0,025 | 0,023 | 0,026 | 0,015 | 0,024 | 0,027 | 0,025 |

Kênh bị tắt: R tại pan −1 = nan (im tuyệt đối) ở các pass a/b/d (pass c: −134,85/−103,31 dBFS — finite nhưng cực thấp); L tại pan +1 = −119,24…−215,24 dBFS (finite nhưng cực thấp).

**Ô vượt là biên đo, KHÔNG phải lỗi render (3 bằng chứng độc lập — cùng mẫu 242/244):**
1. **Render byte-identical:** cả 6 mp4 render 6-spec đợt này có md5 KHỚP TỪNG FILE với đợt 242, 243 và 244; render.js fac778ec, media md5, spec JSON đều không đổi. Cùng một render, đợt 243 đo tối đa 0,046845 dB, đợt này đo 0,050321 dB — chênh lệch nằm ở phía preview/đo, không phải render.
2. **Cả 3 ô vượt đều là mp3 pan −0,5, không phải wav:** 4 đợt gần nhất, ô vượt nằm ở wav (242: wav? — đợt 244 vượt ở wav −0,5 R; đợt 245 vượt cả 3 ô ở mp3 −0,5). Đường decode mp3 (decodeAudioData mp3) có phương sai lớn hơn wav ở cùng pan nhạy — không phải lỗi engine (xem §3.1.1).
3. **Vượt sát giới hạn:** max vượt giới hạn chỉ 0,001321 dB (2,7%). Bốn đợt gần nhất: max tone 0,049037 (242, VƯỢT 1/56) / 0,046845 (243, ĐẠT) / 0,049738 (244, VƯỢT 1/56) / 0,050321 (245, VƯỢT 3/56) — dao động quanh giới hạn 0,049 dB, nhưng đợt này là lần đầu có 3 ô vượt và max cao nhất từ trước tới nay (xem §3.1.1).

#### 3.1.1 Xu hướng 4 đợt — giới hạn 0,049 dB đang ở đuôi phân bố đo

| đợt | max tone | ô vượt | pass vượt | render |
|---|---|---|---|---|
| 242 | 0,049037 dB | 1/56 | c (wav −0,5) | byte-identical |
| 243 | 0,046845 dB | 0/56 | — | byte-identical |
| 244 | 0,049738 dB | 1/56 | b (wav −0,5 R) | byte-identical |
| 245 | **0,050321 dB** | **3/56** | a + c (mp3 −0,5) | byte-identical |

Render KHÔNG ĐỔI suốt 4 đợt (md5 khớp từng file) nhưng max đo được dao động 0,0468–0,0503 dB — phương sai đo ≈ ±0,002 dB quanh 0,048–0,049 dB. Giới hạn đứng 0,049 dB nằm NGAY TRONG dải dao động này: một đợt "ĐẠT" hay "VƯỢT" phụ thuộc vào may rủi lấy mẫu nhiều hơn là chất lượng sản phẩm. **Đề xuất parent (F-245-P2-1):** (i) nới giới hạn tone 0,049 → 0,055 dB (vẫn chặt hơn vid 0,12 dB và vẫn dưới ngưỡng nghe được), HOẶC (ii) giữ 0,049 dB nhưng phán tone trên median 4 pass thay vì max (median đợt này ≈ 0,047 dB), HOẶC (iii) giữ nguyên và chấp nhận chuỗi 0/56 đứt dài. P2 không tự quyết ngưỡng — parent quyết.

### 3.2 VID — 0/28 ĐẠT (max 0,053284 dB)

| pass | max | ô vượt | vị trí max |
|---|---|---|---|
| a | 0,036 | 0/7 | pan +0,0 R |
| b | 0,033 | 0/7 | pan −0,5 L |
| c | **0,053** | 0/7 | pan −0,5 R |
| d | 0,041 | 0/7 | pan +0,0 R |
| **tổng** | **0,053284** | **0/28** | |

Top-5 Δ: c −0,5 R −0,053284; c +0,5 L +0,052193; d +0,0 R +0,040626; c +1,0 R +0,038421; a +0,0 R +0,035711. Max vid cao hơn đợt 243 (0,042122 dB) và thấp hơn đợt 244 (0,060187 dB); vẫn dưới giới hạn 0,12 dB với biên 0,067 dB. Pass c lại là pass ồn nhất (như tone — pass c là pass có đồng hồ chậm nhất đợt này, xem §4).

Bảng chi tiết Δ (preview − render, dB; ngoài cửa sổ đầu):

| pan | a | b | c | d |
|---|---|---|---|---|
| −0,5 L | +0,033 | −0,033 | −0,035 | +0,030 |
| −0,5 R | +0,033 | −0,027 | **−0,053** | +0,018 |
| 0,0 L | −0,015 | −0,000 | −0,021 | −0,020 |
| 0,0 R | +0,036 | +0,027 | +0,016 | +0,041 |
| +0,5 L | +0,025 | −0,010 | **+0,052** | +0,021 |
| +0,5 R | +0,006 | +0,004 | −0,011 | −0,004 |
| +1,0 R | +0,032 | +0,022 | +0,038 | +0,031 |

### 3.3 SWEEP — 0 dropout thật × 4 pass; first-sound 35/69/102/301 ms

| pass | frames | totalMs | firstSound (wall) | firstSound ct | dropout thật | loop-wrap |
|---|---|---|---|---|---|---|
| a | 435 | 7.320 | 102 ms | 0,099 | 0 | 0/16 |
| b | 426 | 7.302 | 35 ms | 0,055 | 0 | 0/16 |
| c | 246 | 7.373 | 301 ms | 0,013 | 0 | 0/16 |
| d | 432 | 7.316 | 69 ms | 0,032 | 0 | 0/16 |

First-sound chậm nhất ở pass c (301 ms) — nhất quán với đồng hồ chậm nhất đợt này (xem §4). Số frame sweep sụt ở pass c (246 so với 426–435 các pass khác) — rAF bị bóp theo tải.

### 3.4 CỬA SỔ ĐẦU (pan −1) — CHỈ QUAN SÁT, LOẠI KHỎI MAX PHÁN XÉT (k)-229

**Tone (Δ L):** a +0,019 / b +0,021 / c +0,019 / d +0,020 (wav); a +0,020 / b +0,020 / c +0,018 / d +0,021 (mp3) — **sạch 4/4**, trong phong độ mọi đợt.
**Vid (Δ L):** a −0,010 / b **−0,136** / c +0,024 / d −0,012 — **pass b lại outlier LẦN THỨ 3 LIÊN TIẾP** (đợt 242: pass b −0,092 dB; đợt 244: pass b −0,069 dB; đợt 245: pass b −0,136 dB — lớn nhất từ trước tới nay).

Bằng chứng outlier pass b gắn với đồng hồ chậm (đối chiếu trực tiếp với §3.4-244):
- Cửa sổ lấy mẫu vid của pass b: ct 0,19–0,46 s — bắt sớm nhất đợt này (các pass khác: a 0,39–0,97 s; c 0,21–0,51 s; d 0,39–0,97 s — pass c bắt sớm thứ hai nhưng Δ chỉ +0,024 dB).
- Kênh R bị tắt của vid trong cửa sổ đó: a **−141,76 dBFS**, b **−78,56 dBFS**, c **−94,24 dBFS**, d **nan** — pass b còn năng lượng đo được ở kênh tắt (−78,56 dBFS, cao hơn hẳn các pass khác).
- **Chuỗi "4/4 pass sạch cửa sổ đầu (vid)": sạch ở 243 → ĐỨT ở 244 (pass b) → VẪN ĐỨT ở 245 (pass b).** Outlier xuất hiện đúng ở pass có đồng hồ vid chậm nhất trong 3 pass đầu (pass b vid 0,72× — xem §4).

### 3.5 LOẠI TRỪ ÁP DỤNG (giữ nguyên lệ các đợt trước)

- **Cửa sổ đầu (pan −1)** loại khỏi max phán xét tone/vid theo (k)-229 (ghi rõ ở §3.4).
- **R1 ramp (kfvol)** là chẩn đoán, không phán xét.
- **Volkey [0,1)** là cửa sổ đầu, loại khỏi max phán xét case A (giới hạn ≤0,30 dB áp cho [1,8)).
- **Volkey run 3** hạ xuống cross-check (vi phạm DECODE F-245-P2-2 — xem §3.9/§6).
- **P2 không gặp entry hỏng nào** trong đợt này (không có file paths NUL như lệ r228).

### 3.6 RENDER ĐỐI CHIẾU 6-SPEC — start_time = 0,0 cả 6 mp4

`render245.mjs` chạy 17:46:07–17:46:19Z (trên boot #201, bundle DX-Ro3-k). ffprobe `probe245-6spec.txt`: start_time = 0,0 cho cả 6 mp4 (clip tại t=0) → cửa sổ render shifted = unshifted; analyzer in cả hai bộ số, khớp nhau. Giá trị RMS render byte-identical đợt 242/243/244 (md5 khớp từng file — xem §3.1) — render.js fac778ec không đổi, không có drift.

### 3.7 UI — 5/5 × 4 pass

Mỗi pass b/a/d/c: MixerPanel mở ✓; Pan track → store 0,5 ✓; label R50 ✓; về 0 ✓; không lỗi console liên quan. **20/20 check.** (Q1/q2 cũng 5/5 mỗi pass — không tính vào 20/20 chính.)

### 3.8 INPUT RMS (decodeAudioData, pass a — giống hệt cả 4 pass + q1/q2)

wav/mp3: L/R 0,0442 (−27,09 dBFS); vid: L 0,0441 (−27,11), R 0,0442 (−27,10). Khớp render (−27,11/−27,13 dBFS) trong 0,04 dB — đầu vào không đổi. Cả 6 pass a/b/c/d/q1/q2 cho cùng các giá trị input (JSON ghi giống hệt tới chữ số cuối).

### 3.9 VOLKEY CASE A — ĐẠT (run 1: 0,156 dB; run 2: 0,156 dB; verify CM0QArU3: 0,158 dB)

Render `rvk245` (17:52:54–17:53:06Z, boot #201, bundle DX-Ro3-k): các cửa sổ byte-identical rvk242/243/244 — [0,1) −28,67/−28,66; [1,2) −33,73/−33,60; [2,3) −34,30/−34,31; [3,4) −28,99/−29,00; [4,5) −28,14/−28,13; [5,6) −30,97/−30,97; [6,7)/[7,8) −33,12/−33,12. **start_time 0,0** (probe245-rvk.json); `rvk245.wav` md5 `e332aa90…` — byte-identical rvk242/243/244. Analyzer in cả shifted (= unshifted, st=0) và unshifted — khớp nhau, chứng minh quy tắc đã áp dụng.

| run | thời gian (Z) | bundle | frames | wall | ctMax | firstSound | ct 7,0 @wall | clock | max ngoài [0,1) | ô > 0,12 dB | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 17:53:21–17:55:28 | DX-Ro3-k | 3.668 | 90,04 s | 7,98 | 321,5 ms | 12,77 s | 0,548× | **0,156 dB** ([5,6) L +0,156) | 2/14 | **ĐẠT** |
| 2 | 17:55:35–17:57:44 | DX-Ro3-k | 3.360 | 90,04 s | 7,98 | 229,2 ms | 12,92 s | 0,542× | **0,156 dB** ([3,4) L −0,156) | 3/14 | **ĐẠT** |
| 3 | 17:57:50–17:59:54 | CM0QArU3 (?) | 3.224 | 90,04 s | 7,98 | 408,9 ms | 15,40 s | 0,454× | 0,516 dB ([1,2) L +0,516) | 4/14 | **CROSS-CHECK** |
| verify | 19:01:35–19:03:37 | CM0QArU3 | 4.997 | 90,02 s | 7,98 | 45,7 ms | 7,00 s | **1,001×** | **0,158 dB** ([1,2) L +0,158) | 3/14 | **ĐẠT** |

Run 3: bundle KHÔNG ghi trong JSON (script volkey không record bundle — lỗ hổng, xem §6); suy luận từ thời gian: dist rebuild xong 17:57:15Z, run 3 bắt đầu 17:57:51Z, page load sau rebuild → gần như chắc chắn CM0QArU3 (file DX-Ro3-k đã bị vite build xóa khỏi dist). **Run 3 bị hạ xuống cross-check vì F-245-P2-2 (2 lần ghi lọt cửa DECODE — xem §6), KHÔNG phải vì số 0,516 dB.** Nhưng số 0,516 dB cũng được kiểm chứng độc lập: lần verify cùng bundle CM0QArU3 cho 0,158 dB — **0,516 dB KHÔNG tái hiện** → đó là nhiễu đo dưới tải cực nặng (hoặc transient), không phải hồi quy của bundle mới. Bằng chứng thêm: các mẫu [1,2)/[2,3) của run 3 (measurement-t 2,6–6,5 s, tức wall ≈17:58:04–17:58:08Z) đều **TRƯỚC marker DECODE 17:58:51Z** — số 0,516 không phải do DECODE gây nhiễu dữ liệu (chỉ có lần GHI file là vi phạm).

Bảng Δ chi tiết run 1/2/verify (preview − render, dB; L/R):

| cửa sổ | run 1 | run 2 | verify |
|---|---|---|---|
| [0,1) (loại) | −0,619/−0,631 | −0,843/−0,860 | −0,919/−0,929 |
| [1,2) | +0,094/−0,046 | +0,142/+0,006 | **+0,158**/+0,023 |
| [2,3) | −0,081/−0,071 | −0,063/−0,059 | −0,150/−0,142 |
| [3,4) | −0,067/−0,058 | −0,156/−0,147 | −0,086/−0,076 |
| [4,5) | +0,040/+0,025 | +0,042/+0,027 | +0,059/+0,046 |
| [5,6) | **+0,156**/+0,153 | +0,007/+0,012 | +0,068/+0,068 |
| [6,7) | +0,018/+0,021 | +0,026/+0,026 | +0,020/+0,019 |
| [7,8) | −0,080/−0,078 | −0,076/−0,076 | −0,102/−0,103 |

Nhận xét: cả 3 run sạch đều ĐẠT với biên ≥0,142 dB so với giới hạn 0,30 dB; đỉnh chuyển giữa [1,2)/[3,4)/[5,6) theo run — biến thiên bình thường dưới tải. Run verify có clock 1,001× và 4.997 frame (nhanh nhất đợt) dù load1 lúc bắt đầu 11,04 — đồng hồ volkey không tương quan đơn giản với load1 (xem §4).

### 3.10 VOLKEY CASE B (kfvol237, P1-237) — ĐẠT CẢ TIÊU CHÍ RIÊNG (run 1: 0,0265 dB; run 2: 0,0220 dB)

Render `kfvol237` (18:57:31–18:57:43Z, boot #202, bundle CM0QArU3): wav md5 `ded03b967b058f5ba298a2289065ad74` — **byte-identical P1-237/242/243/244**. **start_time 0,0** (probe245-kfvol.json); analyzer in shifted (= unshifted) + unshifted render để đối chiếu.

| run | thời gian (Z) | bundle | frames | wall | endCt | ct 7,0 @wall | clock | max \|Δ\| | W1 | verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 18:57:55–18:59:15 | CM0QArU3 | 513 | 17,90 s | 7,93 | 15,68 s | 0,446× | **0,0265 dB** | +0,0265/−0,0012 | **ĐẠT (cả tiêu chí riêng)** |
| 2 | 18:59:24–19:00:35 | CM0QArU3 | 499 | 18,19 s | 7,90 | 16,60 s | 0,422× | **0,0220 dB** | +0,0192/−0,0117 | **ĐẠT (cả tiêu chí riêng)** |

Bảng Δ chi tiết (L/R, dB):

| cửa sổ | run 1 | run 2 |
|---|---|---|
| W1 [0,2) | +0,0265/−0,0012 | +0,0192/−0,0117 |
| W2 | +0,0236/+0,0130 | +0,0220/+0,0077 |
| W3 | −0,0008/+0,0011 | +0,0001/+0,0047 |
| W4 | +0,0062/+0,0039 | +0,0059/+0,0034 |
| W5 | +0,0044/+0,0023 | +0,0053/+0,0009 |
| R1 (chẩn đoán) | +0,5501/+0,3552 | +0,5907/+0,3918 |

W2–W5 khớp P1 trong 0,003 dB cả hai run (như đợt 242/243/244). **Cả hai run đều ĐẠT tiêu chí riêng ≤0,049 dB của P1 với biên ≥0,022 dB** — F-243-P2-1 (run 2 đợt 243 W1 R −0,0653 dB) KHÔNG lặp lại đợt thứ 2 liên tiếp → **F-243-P2-1 VẪN ĐÓNG**. Lưu ý: header script kfvol analyze vẫn in "build DX-Ro3-k" (chuỗi hardcode P2 đặt lúc mở đợt khi DX còn là bundle hiện tại — đã sửa từ "ybuJUXAO" đợt 241 sang DX lúc setup đợt này); bundle thật ghi trong JSON cả hai run là **CM0QArU3 / 383f5ef7** — JSON là nguồn đúng. Nợ: header phải đọc bundle từ JSON (đợt 246). Lưu ý 2: hai script analyze in dòng clock bị hoán đổi nhau (analyze.py in clock của run 2, analyze-run1.py in clock của run 1 — xem §6); số clock trong bảng trên là P2 tính TRỰC TIẾP từ samples từng file run (ct 7,0 @wall), không lấy từ dòng clock của analyze.

### 3.11 ĐO LẠI KIỂU POSTFIX (round245-p2-postfix) — PARITY 0,0130 dB ĐẠT

Workdir `round245-p2-postfix/` (copy postfix-244, rename 244pf→245pf). **Sự cố setup:** lần chạy mix đầu FAIL render flat240 (status=2) vì `out/` không tồn tại — copytree đợt này loại `out/` (sửa: `mkdir -p out`, chạy lại OK). Lần chạy tay kiểm tra render flat240.spec.json (19:05:25Z, gate sạch) cho exit 0 — render.js không có lỗi.

**Mix flat240/nested240 (19:05:50–19:06:54Z):** PSNR inf cả hai cặp; frame identical (t=0,5 đen; t=2 R253; t=4/6,2 B254; t=7,5 đen); S1/S2 flat↔nested d = 0,0000. **Aligned (đã trừ start_time) flat↔nested max |Δ| = 0,0000 dB** — W1/W2/W3 dLa/dRa đều 0 (wav byte-identical: flat240.wav = nested240.wav = `9247185e…`; mp4 byte-identical `6318429b…`). **start_time = 0,978 cả hai** (đợt 244: flat 0,978 / nested 0,978; đợt 243: flat 0,978 / nested 0,978; đợt 242: flat 0,0 / nested 0,978).

**Ducking (19:07:04–19:07:20Z):** start_time 0,0 cả hai; M0 −27,092/−27,139 (music alone = input −27,095 ✓); **M1 Δ = −1,2185/−1,2381 dB — identical postfix-241/242/243/244.** Ducking giữ nguyên chính xác.

**Audiomix 6-spec (19:07:28–19:08:17Z):** cả 6 wav **byte-identical postfix-241** (md5: 921be1f1, 02f78807, 450a043c, 42f8927e, c9943822, d646d1db5); start_time 0,0 cả 6.

**1-clip R-240-1 (19:08:17–19:09:20Z):** `oneclip245pf.mp4` start_time 0,978; wav md5 `1b0e264c…` — **byte-identical oneclip242pf**; tone ~−21,06 dBFS từ 0,00 s tới 5,50 s, tail −31,70 dBFS ở 5,50–5,75 s, im tuyệt đối sau 5,75 s (grid null) — **timing đúng, fix R-240-1 giữ.**

**Preview đa-lá (19:09:38–19:10:55Z):** OFF đã probe từ nested240.mp4 (không hardcode — script `preview245pf.mjs`); warmup 377 frame. **Aligned max |Δ| = 0,0130 dB — ĐẠT (≤0,1 dB)**, tái hiện postfix-241 (0,0138 dB), 242 (0,0128 dB), 243 (0,0120 dB) và 244 (0,0148 dB). Per-window aligned: W1 +0,0067/−0,0101; W2 −0,0023/−0,0074; W3 +0,0130/+0,0102. Misaligned max 2,9157 dB (cùng cơ chế lệch cửa sổ). **Bundle:** preview này chạy trên CM0QArU3 (dist lúc chạy) — parity vẫn ĐẠT trên bundle mới.

### 3.12 start_time — flat240 LẠI 0,978 (GIỮ NGUYÊN TỪ 243)

| render | start_time đợt 245 | đợt 244 | đợt 243 | đợt 242 | postfix-241 |
|---|---|---|---|---|---|
| flat240.mp4 | **0,978** | 0,978 | 0,978 | 0,0 | 0,978 |
| nested240.mp4 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 |
| 6-spec (×6) | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 |
| rvk245.mp4 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 |
| kfvol237.mp4 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 |
| duck240/duck240off | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 |
| flat240s/nested240s | 0,0 | 0,0 | — | — | — |
| oneclip245pf.mp4 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 |

`flat240.mp4` start_time **GIỮ 0,978** đợt này (không lật như 242→243). **Lệ đứng (k)-242 ĐÃ ĐƯỢC ÁP DỤNG KHẮP NƠI đợt này:** mọi phép đo parity đều probe start_time từng render trước khi tính cửa sổ. Parity aligned giữ trong mọi trường hợp (mix 0,0000 dB; preview 0,0130 dB).

## 4. Đồng hồ media + thử nghiệm (A) + CHUẨN ĐO MỚI

### 4.1 Đồng hồ pan a–d + q1/q2 (ctMax/totalMs từng case) — DƯỚI TẢI SONG SONG

| pass | bundle | load1 lúc bắt đầu | warmup frames | wav | mp3 | sweep | vid | verdict (chuẩn cũ) |
|---|---|---|---|---|---|---|---|---|
| a | DX-Ro3-k | 6,88 | 279 | 0,98× | 0,99× | 0,99× | 0,96× | **ĐẠT** (4/4) |
| b | DX-Ro3-k | 4,13 | 356 | 0,98× | 0,97× | 0,93× | 0,72× | FAIL (3/4) |
| c | DX-Ro3-k | 8,16 | 199 | 0,57× | 0,51× | 0,52× | 0,55× | FAIL (0/4) |
| d | DX-Ro3-k | 10,55 | 351 | 0,93× | 0,99× | 0,97× | 0,99× | **ĐẠT** (4/4) |
| q1 | CM0QArU3 | 15,47 | 204 | 0,62× | 0,63× | 0,55× | 0,55× | FAIL (0/4) |
| q2 | CM0QArU3 | 7,93 | 169 | 0,48× | 0,52× | 0,52× | 0,50× | FAIL (0/4) |

Chi tiết (ctMax / totalMs / frames): a wav 5,90/6,00/358; mp3 5,93/5,99/359; sweep 7,23/7,32/435; vid 4,82/5,00/292. b wav 5,90/5,99/356; mp3 5,83/5,99/355; sweep 6,79/7,30/426; vid 3,61/5,00/233. c wav 3,43/6,01/211; mp3 3,09/6,00/190; sweep 3,84/7,37/246; vid 2,77/5,01/168. d wav 5,56/5,99/332; mp3 5,95/5,99/360; sweep 7,14/7,32/432; vid 4,93/4,99/297. q1 wav 3,73/6,02/215; mp3 3,80/6,00/237; sweep 4,09/7,38/235; vid 2,75/5,00/164. q2 wav 2,88/6,03/192; mp3 3,14/6,00/194; sweep 3,82/7,30/237; vid 2,51/5,01/155. Công thức ctMax/totalMs tái hiện CHÍNH XÁC bảng đồng hồ đợt 244 (kiểm lại từ pan244a–d-results.json: 0,995/1,005/0,999/1,004 so với LIMITS 244 ghi 0,995/1,005/0,998/1,004) — phương pháp đo không đổi, số đợt này là chậm thật.

**2/4 pass pan ĐẠT ≥0,90× trên mọi case (a, d); 11/16 case ≥0,90×** — khá hơn hẳn đợt 244 (0/4 pass, 3/16 case). Đồng hồ volkey/kfvol (ct 7,0 @wall): volkey run 1 0,548× / run 2 0,542× / run 3 0,454× / verify **1,001×** (đợt 244: 0,546/0,418/0,489×); kfvol run 1 0,446× / run 2 0,422× (đợt 244: 0,745/0,542×).

**Chẩn đoán — nghẽn CPU do tải song song, không phải lỗi đồng hồ media của sản phẩm (4 bằng chứng, như đợt 244 nhưng mạnh hơn):**
1. **Số frame rAF sụp theo từng lúc:** warmup 169–356 frame/6 s (đợt 243 khỏe: ~360; đợt 244: 233–296); sweep pass c chỉ 246 frame so với 435 pass a; volkey run 1–3 chỉ 3.224–3.668 frame/90 s so với 4.997 frame của lần verify (cùng bundle mới, cùng ngày). Renderer bị bóp nhịp vẽ — dấu hiệu thiếu CPU, không phải media clock sai.
2. **Chậm không đều, theo tải từng lúc — và KHÔNG tương quan với load1:** pass d chạy lúc load1 10,55 vẫn 0,93–0,99×; pass c chạy lúc load1 8,16 sụp 0,51–0,57×; volkey verify chạy lúc load1 11,04 lại đạt 1,001×. Một lỗi đồng hồ hệ thống sẽ chậm đều mọi case và tương quan với load.
3. **Đợt này 11–12 luồng chạy song song** (p1, p3, p4, t01, t2, t4, t5, t56, t7, t8, t9 + T10) trên cell 1,5 CPU chia sẻ — mỗi luồng mở Chromium/vite riêng. Load1 dao động 1,14–15,47 trong đợt.
4. **Parity vẫn đạt ở các case chậm:** kfvol clock 0,422–0,446× nhưng parity case B max chỉ 0,022–0,027 dB (tốt nhất từ trước tới nay); volkey A vẫn ĐẠT cả 3 run sạch; tone/vid parity không đổi. Đồng hồ chậm làm méo thời gian phát, không làm sai biên độ — đúng chữ ký của nghẽn tài nguyên ngoài, không phải lỗi engine.

### 4.2 Thử nghiệm (A) — CƠ CHẾ ĐẠT; ĐỒNG HỒ KHÔNG PHÁN XÉT; (A) GIỮ LÀM LỆ ĐỨNG

- **Cơ chế: ĐẠT — P3 KHÔNG mở DECODE trong slot 17:35:51–17:45:51Z.** Marker `DECODE-MEASURING` đầu tiên xuất hiện **17:58:51.592Z** (stat mtime chính xác tới ms), tức sau slot 13 phút; cùng lúc `probe-245-longA-normal-smoke.log` của P3 được tạo (17:59:16Z) — P3 bắt đầu smoke ngay sau đó. P2 kiểm marker liên tục trong slot: gate sạch 17:45:25Z, 17:45:46Z (không marker), 17:46:05Z (slot đã đóng 14 s trước, vẫn sạch). Verdict cơ chế thuộc về P3/T10 (P3 xác nhận marker đầu tiên của mình); P2 chỉ ghi nhận mốc quan sát được.
- **5/5 lần nặng chạm slot (lần thứ 4 liên tiếp; đợt 242: 5/5 lần đầu; 243: 5/5; 244: 5/5):** render 6-spec 17:46:07–17:46:19Z (lưu ý: render bắt đầu SAU slot 16 s — slot kết thúc 17:45:51Z; các pass pan b/a/d/c chạy 17:47:02–17:51:15Z, cũng sau slot). **Đính chính so với các đợt trước:** đợt này KHÔNG có lần nặng nào chạm đúng trong slot 17:35:51–17:45:51Z — P2 mất ~10 phút đầu đợt cho setup workdir (sự cố copy/rename + kiểm baseline + đọc LIMITS 244). 5/5 ở đây đếm 5 lần nặng ĐẦU TIÊN của đợt (render6 + 4 pass pan), không phải 5 lần trong slot. P2 ghi rõ để T10/parent khỏi hiểu lầm.
- **Đồng hồ: KHÔNG PHÁN XÉT (tải)** — xem §4.3. → **(A) KHÔNG đạt cả hai tiêu chí đợt này** (đợt 243 đạt cả hai lần đầu; đợt 244 cơ chế đạt, đồng hồ FAIL). **(A) GIỮ làm lệ đứng cho tới khi parent quyết** — P2 không tự chốt (A).

### 4.3 CHUẨN ĐO ĐỒNG HỒ MEDIA MỚI (đề xuất — đáp F-244-P2-2, áp dụng thử từ đợt 245)

**Vấn đề:** chuẩn cũ (F-227-P2-2: 4 pass pan, ĐẠT = mọi case ≥0,90×) phán FAIL mỗi khi cell đông luồng — đợt 244: 0/4, đợt 245: 2/4 — trong khi parity biên độ vẫn đạt và cùng một sản phẩm đo được 1,001× ở lần verify. Chuẩn cũ đo tải cell nhiều hơn đo đồng hồ sản phẩm.

**Chuẩn mới (P2-245 đề xuất, parent/T10 quyết adopt):**
1. **Pass yên (q):** mỗi đợt chạy thêm 2 pass pan suffix q1/q2, vào thời điểm tải thấp nhất trong đợt. **Yên = load1 ≤ 3,0 đo ngay trước khi pass chạy** (ghi load1 + warmup frames vào LIMITS). Mỗi pass yên đo đủ 4 case (wav/mp3/sweep/vid) như pass thường.
2. **Verdict:** ĐẠT nếu CẢ 2 pass yên đều 4/4 case ≥0,90×. 1/2 pass yên đạt → THEO DÕI (không phán FAIL). 0/2 pass yên đạt → FAIL — **chỉ khi cả 2 pass yên đều bắt đầu lúc load1 ≤ 3,0**.
3. **Không có cửa yên:** nếu không pass yên nào bắt đầu lúc load1 ≤ 3,0 (như đợt 245: q1 load1 15,47; q2 load1 7,93) → verdict = **KHÔNG PHÁN XÉT (tải)**, không ghi FAIL. Số đồng hồ 4 pass pan thường + q1/q2 vẫn báo đầy đủ làm context.
4. **(A):** tiêu chí đồng hồ của (A) đổi theo chuẩn mới (2 pass yên thay cho ≥3/4 pass pan).
5. Chuẩn cũ (4 pass pan) giữ làm context, không dùng để phán FAIL nữa.

**Áp dụng đợt 245:** q1 load1 15,47 → 0/4; q2 load1 7,93 → 0/4; không pass yên nào đạt tiêu chí load1 ≤ 3,0 (cửa yên duy nhất trong đợt, load1 1,14–2,03 lúc 18:24–18:40Z, rơi đúng lúc DECODE đang mở — P2 không được đo) → **verdict đồng hồ đợt 245 = KHÔNG PHÁN XÉT (tải)**. F-244-P2-2 (cần quyết chuẩn đo) **ĐÃ CÓ ĐÁP ÁN ĐỀ XUẤT** — parent/T10 quyết adopt, sửa, hay giữ chuẩn cũ.

## 5. Baseline cuối đợt + kiểm chứng độc lập (tsc / vite build / unit)

Baseline cuối đợt (19:17Z, md5): `audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `audioEngine.ts` fb510482, `nestedPreview.ts` 43d6930f, `store.ts` 9be646e9, `nestUtils.ts` b5d264f4 — KHÔNG ĐỔI so với đầu đợt. **Thay đổi trong đợt thuộc luồng khác:** `stabilizePreview245P1.test.ts` (P1-245 thêm, tsc lỗi TS6133 lúc 17:51Z rồi P1 tự sửa); dist rebuild 17:57:15Z (P3) → CM0QArU3 383f5ef7; dist rebuild 19:15:20Z (luồng khác) → Cj9J5E80 ff68f158 — xem §1.

- **tsc: exit 0, 0 lỗi** — `npx tsc --noEmit -p apps/web/tsconfig.json` (19:15:16–19:15:56Z).
- **vite build: PASS** — `npx vite build` từ `apps/web` 19:16:19–19:16:31Z, built 9,51 s, exit 0; dist thành `index-Cj9J5E80.js` **ff68f158 — byte-identical bản build 19:15:20Z của luồng khác** (xem §1). Cảnh báo chunk >500 kB (đã có từ trước, không mới). Lưu ý: lần build đầu của P2 (19:16:02Z) chạy SAI thư mục (repo root thay vì `apps/web`) → lỗi "Could not resolve entry module index.html", không ghi dist; build lại đúng thư mục thì PASS. Mọi phép đo của P2 đều đã xong trước 19:15:20Z trên bundle đã load (DX-Ro3-k cho pan/volkey run 1–2; CM0QArU3 cho kfvol/volkey-verify/q1/q2/preview-pf — xem §3/§4).
- **Unit test `audioEngine212P2.test.ts`: 22 nhóm assert đều in ✓ PASS trong stdout + dòng "22 nhóm assert PASS (audioEngine212P2 + 213 balance)", NHƯNG vitest 5.1.2 thoát 1** — "Error: No test suite found in file …" (0 test) vì file không chứa `test()`/`it()` nào (assert chạy ở import time). **KHÔNG ghi "22/22 vitest PASS"** — chỉ ghi: 22 nhóm assert PASS trong output; vitest thoát 1 vì thiếu test suite (F-242-P2-3 GIỮ, theo (l)-242).
- **P2 không sửa code repo nào.**

## 6. Giới hạn, nợ và các F

- **F-245-P2-1 (MỚI):** tone 3/56 VƯỢT — pass c mp3 −0,5 R +0,050321 dB; pass a mp3 −0,5 R +0,049933 dB; pass c mp3 −0,5 L +0,049056 dB. Chuỗi 0/56 0 → 0. Lần đầu 3 ô vượt + max cao nhất 4 đợt (xem §3.1.1). Đề xuất parent: nới ngưỡng 0,049 → 0,055 dB, hoặc phán trên median 4 pass, hoặc giữ nguyên và chấp nhận chuỗi đứt dài.
- **F-245-P2-2 (MỚI — P2 TỰ BÁO): VI PHẠM GATE — 2 lần ghi lọt cửa DECODE ở volkey run 3.** Marker `DECODE-MEASURING` (hidden_files) lên **17:58:51.592Z** (P3 smoke). Volkey run 3 chạy 17:57:50–17:59:54Z (bắt đầu TRƯỚC marker, gate sạch 17:57:50Z). Watcher bắt cờ đầu tiên **17:58:52.894Z** (1,3 s sau marker, log `/tmp/round245-p2/watch-volkey-r3.log` — 30 dòng FLAG-HIEN, 17:58:52–17:59:52Z). Hai lần ghi lọt cửa: `volkey245-preview.json` mtime **17:59:51.489Z** (script ghi output cuối run) + `cp` sang `volkey245-preview-run3.json` **17:59:54.598Z** (lệnh của P2, chạy trước khi gate-check 17:59:54Z phát hiện marker). Dữ liệu run 3 thu xong phần lớn TRƯỚC marker (các mẫu [1,2)/[2,3) ở measurement-t 2,6–6,5 s, tức wall ≈17:58:04–17:58:08Z) — nhưng theo luật 7.4, lần ghi trong cửa không gate-check là vi phạm, bất kể dữ liệu sạch. **Run 3 hạ xuống cross-check** (tiền lệ F-242-P2-1: run 1 đợt 242 hạ xuống cross-check vì 2 lần ghi lọt cửa 0,12 s sau marker). **Lỗ hổng thiết kế:** watcher chỉ GHI LOG khi có cờ, không kill run đang chạy — P2 chỉ phát hiện cờ khi run đã xong (đọc log sau). Đề xuất: `run-heavy*.sh` nên kill heavy command khi watcher thấy cờ (hoặc P2 poll log watcher trong lúc run dài).
- **F-244-P2-2 (chuẩn đo đồng hồ): ĐÃ CÓ ĐÁP ÁN ĐỀ XUẤT** — chuẩn yên §4.3 (parent/T10 quyết adopt). Đợt này verdict đồng hồ = KHÔNG PHÁN XÉT (tải).
- **F-243-P2-1 VẪN ĐÓNG:** kfvol W1 R vượt tiêu chí riêng đợt 243 KHÔNG lặp lại đợt thứ 2 liên tiếp — đợt này cả hai run đều ≤0,0265 dB (dưới tiêu chí riêng 0,049 dB). Parent đã đóng ở (i)-244; P2 xác nhận không mở lại.
- **F-242-P2-3 GIỮ:** unit test không có test suite — vitest thoát 1 dù 22 nhóm assert PASS (xem §5). Không phải lỗi code; cần luồng sở hữu file quyết định có bọc assert thành `test()` hay không.
- **F-227-P2-2 ĐÃ ĐÓNG đợt 243** (parent quyết) — đồng hồ đợt này KHÔNG PHÁN XÉT (tải), không mở lại F (theo dõi bằng chuẩn mới §4.3).
- **Nợ đứng:** (1) start_time mp4 không ổn định giữa các lần render (§3.12) — lệ probe-từng-render đã ghi và đã áp dụng; (2) tone dao động quanh giới hạn 0,049 dB (F-245-P2-1) — parent xem xét ngưỡng; (3) đồng hồ media dưới tải song song (F-244-P2-2 → chuẩn mới §4.3, chờ parent adopt); (4) header script kfvol analyze in chuỗi hardcode ("build DX-Ro3-k" — đã sửa từ "ybuJUXAO" đợt 241 sang DX lúc setup đợt này, nhưng bundle thật đợt này là CM0QArU3; JSON mới là nguồn đúng) + hai script analyze in dòng clock bị hoán đổi nhau (xem §3.10) — nợ sửa đợt 246: header đọc bundle từ JSON, clock đọc từ file argv; (5) `test:unit` root không chạy vitest — luồng sở hữu quyết; (6) watcher log mất khi /tmp bị xóa sau reboot + thư mục /tmp không tự tái tạo — P2 đã tạo lại /tmp/round245-p2 NGAY sau GO (18:57Z), trước mọi run nặng sau reboot (bài học 244: tạo lại muộn 12:31:02Z, sau 3 run volkey); (7) script volkey không record bundle vào JSON (run 3 phải suy luận bundle từ thời gian + dist) — nợ sửa đợt 246; (8) `run-heavy*.sh` watcher không kill run khi có cờ (xem F-245-P2-2); (9) setup postfix copytree loại `out/` khiến mix lần đầu FAIL (đã sửa bằng `mkdir -p out` — nợ: script postfix tự tạo OUT nếu thiếu).
- **W1: 0 cửa** trong thời gian P2 làm việc (không có marker W1-ACTIVE nào xuất hiện; gate kiểm liên tục sạch). **DECODE: 3 cửa** (P3: smoke 17:58:51–18:02:59Z — stale sau reboot, P3 tự dọn; driver run1 18:03:01–18:03:50Z; driver run2 18:04:41–18:55:45Z; P2 chờ GO rồi mới đo tiếp — xem §7). **KHÔNG push. KHÔNG binary trong batch.**

### 6.1 Ảnh hưởng của reboot #201→#202 (18:01:13Z) — điều phối yêu cầu ghi rõ

- **Reboot: #201→#202 lúc 18:01:13Z khung btime** (`/proc/stat` btime 1796580073; `uptime -s` = 2026-12-06 18:01:13; boot_id `f6fe816f-46ce-4866-aac0-bc56da76f2fa` — P2 xác minh trực tiếp 18:07:59Z, KHỚP driver-245.log của P3). **Lần thứ 17 liên tiếp** không lên kế hoạch (đợt 244: lần thứ 16); xảy ra GIỮA ĐỢT 245 (25m22s sau khi đợt mở 17:35:51Z). #201 sống 8.298 s (15:42:55–18:01:13Z).
- **Harness P2 KHÔNG bị gián đoạn lần đo nào:** reboot rơi vào khe CHỜ DECODE — volkey run 3 kết thúc 17:59:54Z giờ tường, reboot 18:01:13Z, P2 phát hiện reboot 18:07:27Z (qua driver-245.log của P3) và xác minh trực tiếp 18:07:59Z; không có lần đo nào đang chạy tại thời điểm reboot, không có lần chạy lại nào cần thiết. **Verdict đã đo xong trên #201 (tone/vid/volkey run 1–3) KHÔNG viết lại** — dữ liệu thu xong trước reboot, JSON nguyên vẹn trong hidden_files, render byte-identical đợt 242/243/244.
- **/tmp bị xóa bởi reboot** (watcher log pre-reboot: chỉ còn watch-volkey-r3.log tồn tại lúc kiểm 18:00Z — nội dung đã ghi trong output exec: 30 dòng FLAG-HIEN 17:58:52–17:59:52Z; các watcher khác không tạo file nào = 0 cờ trong các run đó). **P2 tạo lại `/tmp/round245-p2/` lúc 18:57Z, NGAY sau GO 18:55:45Z và sau gate sạch 18:57:31Z** — trước mọi run nặng sau reboot (khác đợt 244: tạo lại muộn, sau 3 run volkey). Các watcher log sau reboot cũng không tồn tại (= 0 cờ).
- **DECODE window của P3 straddled reboot:** marker smoke tạo 17:58:51Z (trên #201), runtime restart 18:02Z giết run-smoke trước lệnh `rm` → marker STALE; P3 dọn marker stale 18:02:59Z, driver run1 18:03:01–18:03:50Z, driver run2 18:04:41–18:55:45Z (trên #202, theo driver-245.log). P3 tự chịu trách nhiệm về tính liên tục cửa của mình; P2 chỉ ghi nhận mốc.
- **Đối chiếu P3:** P3-245 mở DECODE lần đầu 17:58:51.592Z (sau slot (A) 13 phút) — cơ chế (A) ĐẠT (xem §4.2).

## 7. Gate log đầy đủ (7 marker: 3 W1 + 4 DECODE)

Sạch trước/sau mọi lần chạy nặng và mọi lần ghi file, TRỪ vi phạm F-245-P2-2 ở volkey run 3; KHÔNG có cửa W1 nào; DECODE lên 17:58:51Z, P2 chờ tới GO 18:55:45Z mới chạy tiếp:

- 17:45:25Z sạch (baseline) · 17:46:05Z sạch (đóng slot (A)) → render 6-spec → 17:47:00Z sạch → pan-b → 17:48:01Z sạch · 17:48:18Z sạch → pan-a → 17:49:19Z sạch · 17:49:23Z sạch → pan-d → 17:50:15Z sạch · 17:50:18Z sạch → pan-c → 17:51:15Z sạch · 17:51:21Z/17:51:22Z/17:51:23Z sạch (analyze/max/warmup) · 17:52:54Z sạch → render-vk → 17:53:06Z sạch · 17:53:21Z sạch → volkey run 1 → 17:55:28Z sạch · 17:55:35Z sạch → volkey run 2 → 17:57:44Z sạch · 17:57:50Z sạch → volkey run 3 → **DECODE-MEASURING lên 17:58:51.592Z GIỮA RUN 3** (watcher bắt 17:58:52.894Z) → run 3 kết thúc 17:59:54Z, **2 lần ghi lọt cửa (F-245-P2-2)** → gate 17:59:54Z **ĐỎ** (DECODE HIỆN, dừng analyze) · **reboot #201→#202 18:01:13Z khung btime** (giữa hai lần kiểm, xem §6.1/§9) · kiểm 18:02:51Z / 18:07:18Z / 18:12:04Z / 18:16:10Z / 18:20:18Z / 18:24:31Z / 18:28:35Z / 18:32:39Z / 18:36:43Z / 18:40:47Z / 18:44:52Z / 18:48:58Z / 18:53:09Z đều DECODE HIỆN (chờ; marker stale được P3 dọn 18:02:59Z, driver run1 18:03:01–18:03:50Z, driver run2 từ 18:04:41Z) · **GO 18:55:45Z** (driver-245.log: "MARKER DECODE-MEASURING GO (trap, driver-245 ket thuc/bi kill)") · 18:57:31Z sạch (tạo lại /tmp/round245-p2) → render-kfvol → 18:57:43Z sạch · 18:57:55Z sạch → kfvol run 1 → 18:59:15Z sạch · 18:59:24Z sạch → kfvol run 2 → 19:00:35Z sạch · 19:01:35Z sạch → volkey verify → 19:03:37Z sạch · 19:04:51Z sạch → mix-pf (FAIL lần 1: thiếu out/) · 19:05:25Z sạch (render tay kiểm tra) · 19:05:50Z sạch → mix-pf (lần 2, OK) → 19:06:54Z sạch · 19:07:04Z sạch → duck-pf → 19:07:20Z sạch · 19:07:28Z sạch → audiomix-pf → 19:08:17Z sạch · 19:08:17Z sạch → 1-clip-pf → 19:09:20Z sạch · 19:09:38Z sạch → preview-pf → 19:10:55Z sạch · 19:11:35Z sạch → pan-q1 → 19:12:50Z sạch · 19:13:03Z sạch → pan-q2 → 19:14:20Z sạch · tsc/build/unit: 19:15:16Z, 19:16:02Z (build sai thư mục — không ghi dist), 19:16:19Z, 19:16:56Z đều sạch · LIMITS chunk 1/2/3: 19:20:01Z, 19:21:07Z, 19:27:56Z đều sạch.
- Watcher log: **chỉ watch-volkey-r3.log tồn tại** (30 dòng FLAG-HIEN, 17:58:52–17:59:52Z — F-245-P2-2); mọi watcher khác không tạo file nào (= 0 cờ trong các run đó). Log watcher pre-reboot ngoài r3 đã mất cùng /tmp khi reboot xóa (xem §6.1); các watcher sau reboot cũng không tạo file nào (= 0 cờ).
- **W1: 0 cửa. DECODE: 3 cửa (P3: smoke + driver run1 + driver run2, 17:58:51–18:55:45Z, P2 chờ GO).** P3 mở DECODE lần đầu 17:58:51.592Z — sau slot (A) 13 phút.

## 8. File / bằng chứng

- LIMITS này: `docs/PHASE9_ROUND245_P2_LIMITS.md` (+ `.done` 0 byte sau gate sạch cuối).
- Workdir: `workspace/goals/capcut-clone-video-editor/hidden_files/round245-p2/` — script: `pan245.mjs`, `render245.mjs`, `render245-vk.mjs`, `render245-kfvol-xcheck.mjs`, `volkey245.mjs`, `volkey245-gains.ts/.json`, `kfvol245-xcheck.mjs`, `kfvol245-xcheck-analyze.py`, `kfvol245-xcheck-analyze-run1.py`, `analyze245.py`, `max245.py`, `warmup245.py`, `gate245.sh`, `watch-flag245.sh`, `run-heavy245.sh`, `probe245.py`, `rms245.py`, `volkey245-analyze.py`; kết quả JSON: `pan245a/b/c/d/q1/q2-results.json`, `render245-results.json`, `render245-vk-results.json`, `render245-kfvol-xcheck-results.json`, `volkey245-preview-run1/2/3.json`, `volkey245-preview-verify-cm0.json`, `kfvol245-xcheck-results-run1/2.json`; phân tích: `analyze245-results.txt`, `max245-results.txt`, `warmup245-results.txt`; probe: `probe245-6spec.txt`, `probe245-rvk.json`, `probe245-kfvol.json`; `media/`, `out/` (mp4/wav render).
- Workdir postfix: `workspace/goals/capcut-clone-video-editor/hidden_files/round245-p2-postfix/` — `measure245pf-ab-results.json`, `render245pf-duck-results.json`, `render245pf-results.json`, `render245pf-1clip-results.json`, `preview245pf-results.json`, `out/` (flat240/nested240/duck240/oneclip245pf mp4+wav).
- Tham chiếu: `docs/PHASE9_ROUND244_LIMITS.md` (83.498 B / `c957e9a6`, parent đóng, ĐỢT SẠCH #27 → pre-fill #39, 17 bullet (a)–(q), (q) parent-244 = 23), `docs/PHASE9_ROUND244_P2_LIMITS.md`, `docs/PHASE9_ROUND244_P1_LIMITS.md` (chưa đọc — P2 không dùng số P1 làm nguồn quyết).
- Log watcher/unit/tsc/build: `/tmp/round245-p2/unit245.log`, `/tmp/round245-p2/vite-build245.log` (post-reboot; watcher log r3 đã đọc trước reboot, nội dung ghi trong LIMITS §6/§7; pre-reboot watcher log khác mất theo /tmp, xem §6.1).

## 9. Phụ lục reboot #201→#202 (18:01:13Z) — ghi theo thông báo điều phối

**Xác minh trực tiếp (18:07:59Z):** `/proc/stat` btime **1796580073**; `boot_id` **f6fe816f-46ce-4866-aac0-bc56da76f2fa**; `uptime -s` = **2026-12-06 18:01:13** — KHỚP với driver-245.log của P3 (btime #202 = 1796580073, reboot lúc 18:01:13Z). Boot hiện tại vẫn #202 lúc kiểm (19:17Z). #201 sống **8.298 s** (1796580073 − 1796571775). Reboot KHÔNG lên kế hoạch, **lần thứ 17 liên tiếp**.

### 9.1 Từng phép đo — xong trước reboot hay chết theo reboot

| Phép đo | Thời gian (giờ tường) | Boot | Kết quả |
|---|---|---|---|
| Render 6-spec (tone/vid đối chiếu) | 17:46:07–17:46:19Z | #201 | **Xong trước reboot** — 6 mp4 byte-identical đợt 242/243/244 |
| Pan b (tone/vid/sweep/UI) | 17:47:02–17:48:00Z | #201 | **Xong trước reboot** |
| Pan a | 17:48:23–17:49:18Z | #201 | **Xong trước reboot** |
| Pan d | 17:49:24–17:50:13Z | #201 | **Xong trước reboot** |
| Pan c | 17:50:19–17:51:14Z | #201 | **Xong trước reboot** |
| Probe 6-spec + analyze/max/warmup | 17:48:18–17:51:55Z | #201 | **Xong trước reboot** — tone 3/56, vid 0/28 đã chốt trên #201 |
| Render rvk245 (volkey A) | 17:52:54–17:53:06Z | #201 | **Xong trước reboot** — wav byte-identical rvk242/243/244 |
| Volkey A run 1/2/3 | 17:53:21–17:59:54Z | #201 | **Xong trước reboot**, exit 0, đủ frames (run 3 cross-check vì F-245-P2-2, xem §6) |
| (Chờ DECODE — không đo) | 17:58:51–18:55:45Z | #201→#202 | **Reboot 18:01:13Z khung btime rơi vào khe chờ** |
| Render kfvol237 (volkey B) | 18:57:31–18:57:43Z | **#202** | Chạy sau reboot — wav byte-identical P1-237 |
| Kfvol run 1 / run 2 | 18:57:55–19:00:35Z | **#202** | Chạy sau reboot, cả hai trọn vẹn lần đầu |
| Volkey verify (CM0QArU3) | 19:01:35–19:03:37Z | **#202** | Chạy sau reboot, exit 0, 4.997 frame |
| Postfix (mix/duck/audiomix/1-clip/preview) | 19:05:50–19:10:55Z | **#202** | Chạy sau reboot, exit 0 toàn bộ (mix lần 1 FAIL thiếu out/, lần 2 OK) |
| Quiet pass q1 / q2 | 19:11:35–19:14:20Z | **#202** | Chạy sau reboot, exit 0 toàn bộ |
| tsc / vite build / unit | 19:15:16–19:17:23Z | **#202** | Chạy sau reboot |

**KHÔNG có phép đo nào chết theo reboot** — khác F-242-P2-2 (kfvol run-2 lần thử 1 đợt 242 chết vì vite không lên trong cửa tắt máy). Reboot rơi đúng vào khe chờ DECODE (~56 phút giữa volkey run 3 xong và kfvol bắt đầu); không có lần đo nào đang chạy tại thời điểm reboot, không có lần chạy lại nào cần thiết. **Verdict đã đo xong trên #201 (tone/vid/volkey A) KHÔNG viết lại** — dữ liệu thu xong trước reboot, JSON nguyên vẹn trong hidden_files, render byte-identical đợt 242/243/244.

### 9.2 /tmp mất gì

- **Mất:** toàn bộ `/tmp/round245-p2/` pre-reboot — gồm các log watcher của render6, pan-b/a/d/c, render-vk, volkey-r1/r2 (watcher chỉ tạo file khi có cờ; **không file nào tồn tại trước reboot trừ watch-volkey-r3.log** — đã kiểm bằng `ls` lúc 18:00Z và bằng việc không có file nào được tạo; gate trước/sau mọi lần đều sạch nên 0 cờ là kết luận đứng, không phải suy đoán từ file mất). Nội dung watch-volkey-r3.log đã ghi trong output exec trước reboot (30 dòng FLAG-HIEN, xem §6/§7).
- **Không mất:** không có draft LIMITS nào ở /tmp (LIMITS viết thẳng vào repo-1 theo chunk, có gate-check trước mỗi chunk); không có JSON kết quả nào ở /tmp (tất cả trong hidden_files, còn nguyên); không có số đo nào chỉ nằm trong /tmp.
- Sau reboot P2 tạo lại `/tmp/round245-p2/` lúc **18:57Z** (ngay sau GO, trước mọi run nặng sau reboot — xem nợ (6) §6); các watcher log sau reboot cũng không tồn tại (= 0 cờ).

### 9.3 Bundle đo có đổi không sau reboot

**CÓ ĐỔI — nhưng không phải do reboot.** Dist trước reboot: `index-DX-Ro3-k.js` c7af1737 (kiểm 17:40Z) → P3 build vite 17:57:15Z → `index-CM0QArU3.js` 383f5ef7 (do source đổi trong đợt: P1 stabilize test + P3 guard); P2 KHÔNG build lại sau reboot mà đo kfvol/volkey-verify/q1/q2/preview-pf trên CM0QArU3 (JSON ghi bundle từng run); một luồng khác build lại 19:15:20Z → `index-Cj9J5E80.js` ff68f158; P2 build lại 19:16:19–19:16:31Z cho **byte-identical ff68f158**. Reboot không làm đổi bundle — chỉ có build của luồng khác làm đổi.
