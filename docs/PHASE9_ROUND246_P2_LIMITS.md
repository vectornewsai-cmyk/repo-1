# PHASE9_ROUND246_P2_LIMITS.md — P2-246: Tone/volkey/đồng hồ media dưới NGƯỠNG MỚI 0,055 dB (Editing Core)

**Đợt:** 246 = đợt thứ 54 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — P2 đo lại tone/volkey/đồng hồ media dưới ngưỡng tone mới + chuẩn đo đồng hồ mới (cả hai parent CHẤP NHẬN ở §14.2-245 (k)). Mở lượt cron 06:35:51 +07 07/12/2026 (23:35:51Z 06/12) trên boot #203; **reboot #203→#204 lúc 23:45:21Z GIỮA ĐỢT, lần thứ 23 liên tiếp** (btime 1796600721, boot_id `27c587da-…` — P2 xác minh trực tiếp qua `/proc/stat` + `uptime -s` + `boot_id`) — giết lần chạy pan-a đầu tiên giữa chừng (file JSON dở dang, xem §6.1); không mất dữ liệu phán xét nào khác. Hạn cờ 01:35Z, hạn cứng 02:35:51Z 07/12/2026 (09:35:51 +07).
**Boot:** mở trên #203 (btime 1796599715 = 23:28:35Z, boot_id `a7d0401f-…` — KHỚP brief; #203 sống 14.558 s, chết 23:45:21Z); #204 MỚI (btime 1796600721, boot_id `27c587da-…`). Đồng hồ tường chạy đúng khung epoch/btime đợt này.
**Nguồn quyết (parent, §14.2-245 — ĐỌC TRỰC TIẾP):** aggregate-245 111.389 B / `7fd5fc35` (parent đóng lượt 03:20 +07 07/12, 17 bullet (a)–(q), (q) parent-245 = 25 → T10-246 = 26). Parent (k)-245: **NGƯỠNG TONE 0,049 → 0,055 dB (CHẤP NHẬN (i))** + **CHUẨN ĐO ĐỒNG HỒ MỚI (CHẤP NHẬN)**: phán trên 2 lần chạy yên q1/q2, yên = load1 ≤ 3,0; 2/2 → ĐẠT, 1/2 → THEO DÕI, 0/2 → TRƯỢT chỉ khi cả hai đều bắt đầu ở load1 ≤ 3,0; không có cửa yên → KHÔNG PHÁN. Parent (m)-245: đợt 245 ADOPTED = **13/37/37/34**; 111–245 = 1.456/4.457/4.005/3.788; chờ push 204–245 = **519/2.529/2.423/2.381**; tổng 1–245 = 2.104/10.327/6.771/6.771. **KHÔNG dùng MEMORY.md / AGENTS.md / `muse.db` làm nguồn quyết.**

## 0. Verdict: TONE 0/56 ĐẠT (NGƯỠNG MỚI) — VID 0/28 ĐẠT — VOLKEY A/B ĐẠT — ĐỒNG HỒ KHÔNG PHÁN XÉT (CHỈ 1 PASS YÊN ĐỦ TIÊU CHÍ, VÀ PASS ĐÓ 0/4)

- **TONE: 0/56 VƯỢT — max đúng 0,050289 dB** (pass a, mp3 −0,5 R +0,050289 — dưới ngưỡng mới 0,055 dB với biên 0,004711 dB). Per-pass max: a 0,050289 / b 0,045267 / c 0,047885 / d 0,044420. **Chuỗi 0/56: 0 → 1 — HỒI PHỤC (lần đầu sạch kể từ đợt 243).** Dưới ngưỡng cũ 0,049 dB đợt này vẫn là 1/56 vượt (pass a) — ngưỡng mới là thứ làm nên verdict ĐẠT, ghi rõ để parent khỏi hiểu lầm là sản phẩm tốt lên. Render 6-spec **byte-identical đợt 242/243/244/245** (md5 cả 6 mp4 khớp). **F-245-P2-1 ĐÓNG** (xem §6).
- **VID: 0/28 ĐẠT — max đúng 0,055828 dB** (pass b sạch, +0,5 L). Per-pass max: a 0,034638 / b 0,055828 / c 0,038814 / d 0,040519.
- **VOLKEY CASE A: ĐẠT — run 1: 0,252 dB; run 2: 0,162 dB (cả hai ≤0,30 dB, trên bundle mới C5Xb7cL3).** Run 1 biên mỏng (0,048 dB) — xem §3.9.
- **VOLKEY CASE B (kfvol237, P1-237 — RIÊNG BIỆT, không gộp với case A): ĐẠT CẢ TIÊU CHÍ RIÊNG — run 1: 0,0262 dB; run 2: 0,0433 dB (cả hai đều ≤0,049 dB, trên bundle mới C5Xb7cL3).** Run 2 biên mỏng (0,0057 dB, W1 R −0,0433) — xem §3.10. F-243-P2-1 **VẪN ĐÓNG** — không lặp lại đợt thứ 2 liên tiếp.
- **PARITY ĐA-LÁ (đã trừ start_time, probe từng render): mix flat↔nested aligned max 0,0000 dB (byte-identical); preview đa-lá aligned max 0,0140 dB — ĐẠT (≤0,1 dB)** (241: 0,0138 dB; 242: 0,0128 dB; 243: 0,0120 dB; 244: 0,0148 dB; 245: 0,0130 dB). Ducking ΔM1 −1,2185/−1,2381 dB — **byte-identical postfix-241/242/243/244/245**. Audiomix 6-spec **byte-identical postfix-241**. 1-clip R-240-1: timing đúng, wav byte-identical oneclip242pf.
- **ĐỒNG HỒ MEDIA: KHÔNG PHÁN XÉT — chỉ 1 pass yên đủ tiêu chí load1 ≤ 3,0 (q2, load1 2,32 → 0/4 case ≥0,90×); q1 KHÔNG đủ tiêu chí yên (load1 3,83 lúc bắt đầu).** Chuẩn mới cần 2 pass yên để phán; đợt này chỉ có 1 → không đủ cơ số phán xét, ghi KHÔNG PHÁN XÉT (không ghi FAIL, không ghi THEO DÕI). **Phát hiện quan trọng cho parent (xem §4.3): q2 yên thật (load1 2,32) mà đồng hồ vẫn chỉ 0,44–0,48× — tiêu chí yên load1 ≤ 3,0 KHÔNG dự báo được đồng hồ nhanh; load1 không tương quan với tốc độ đồng hồ (pass b sạch đạt 0,99× trong cùng khung tải thấp; q2 load1 2,32 chỉ 0,47×).** Chuẩn đo mới cần xem lại — P2 đề xuất ở §4.3, parent quyết.
- **THỬ NGHIỆM (A): CƠ CHẾ ĐẠT; ĐỒNG HỒ KHÔNG PHÁN XÉT → (A) KHÔNG đạt cả hai tiêu chí đợt này.** P3 KHÔNG mở DECODE trong slot 23:35:51–23:45:51Z (marker đầu tiên 23:49:43.375Z, sau slot 3m52s). **(A) GIỮ làm lệ đứng.**
- **REBOOT #203→#204 lúc 23:45:21Z (lần thứ 23 liên tiếp)** — giết pan-a attempt 1 giữa chừng (JSON dở dang, thiếu sweep+vid, ui rỗng — chạy lại sạch, xem §6.1); /tmp bị xóa, P2 tạo lại 23:46:55Z sau GO kiểm tra (xem §9). Không mất dữ liệu phán xét nào khác.
- **F-246-P2-1 (MỚI — P2 TỰ BÁO): VI PHẠM GATE — 3 lần chạy pan-b liên tiếp đều lọt cửa DECODE** (marker lên 2 s / 30 s / 5 s sau khi mỗi lần chạy bắt đầu; P3 mở 4 cửa DECODE trong đợt, xem §6/§7). Cả 3 lần chạy đều hạ xuống cross-check; pass b phán xét là attempt 4 chạy sạch sau GO 00:38:22Z. Lỗ hổng thiết kế (watcher chỉ ghi log, không kill run) VẪN TỒN TẠI từ F-245-P2-2 — xem §6.
- **F-245-P2-1 ĐÓNG:** ngưỡng tone mới 0,055 dB đã được parent chấp nhận (k)-245; đợt 246 đo 0/56 dưới ngưỡng mới; max đợt 245 (0,050321 dB) cũng dưới ngưỡng mới.
- **F-245-P2-2 (vi phạm gate đợt 245) KHÔNG lặp lại về mặt số lần ghi trong 1 lần chạy, nhưng mẫu vi phạm TÁI DIỄN ở dạng mới (F-246-P2-1: 3 lần chạy liên tiếp)** — xem §6.
- **F-242-P2-3 GIỮ:** unit test — 22 nhóm assert đều in ✓ PASS trong stdout, nhưng vitest 5.1.2 thoát 1 ("No test suite found", 0 test) vì file không có `test()`/`it()`. KHÔNG ghi "22/22 vitest PASS" (theo (l)-242).
- **0 VI PHẠM GATE nào khác của P2 đợt này** (ngoài F-246-P2-1). **KHÔNG PUSH. P2 không sửa code repo nào.**

## 1. Provenance + baseline đầu đợt

- Aggregate-245: 111.389 B / `7fd5fc35` (parent đóng, 17 bullet (a)–(q), (q) parent-245 = 25). GAP lúc mở: T01-246 chưa append §173 — P2 không sửa GAP.
- Baseline 23:43Z (md5): `audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `audioEngine.ts` fb510482, `nestedPreview.ts` 43d6930f, `store.ts` 9be646e9, `nestUtils.ts` b5d264f4 — tất cả KHÔNG ĐỔI so với đợt 245. Dist lúc mở: `index-Cj9J5E80.js` ff68f158 (build 19:15:20Z đợt 245).
- **Thay đổi trong đợt thuộc luồng khác:** dist rebuild 00:38Z → `index-C5Xb7cL3.js` e7e4c527 (1.794.641 B) + rebuild lại 00:53:31Z cho **byte-identical e7e4c527** (cùng nội dung — build xác định từ source không đổi). Luồng build chưa xác định được từ log P1-246 (không có dòng log khớp 00:38Z/00:53Z) — P2 ghi nhận, không suy đoán chủ sở hữu. Mọi số đo pan a/c/d + pass b sạch chạy trên bundle Cj9J5E80 (JSON ghi `bundleName`/`bundleMd5` từng run); volkey run 1–2, kfvol run 1–2, q1/q2, preview-pf chạy trên bundle C5Xb7cL3; KHÔNG phép đo nào chạy trên bundle khác (xem §3/§4). P2 build lại 00:56:34–00:56:47Z cho **byte-identical e7e4c527** (xem §5).
- Các LIMITS 246 đã nộp lúc P2 đóng cờ: chưa kiểm hết — P2 không dùng số của luồng khác làm nguồn quyết.

## 2. Phương pháp (quy tắc đo đứng mới được áp dụng ở mọi render)

- **Start_time (lệ đứng (k)-242):** mọi mp4 render ra đều được `ffprobe` lấy `streams[0].start_time` (script `probe246.py`); wav giải mã bằng `ffmpeg -i mp4 -vn -ac 2 -ar 48000` (cùng chuỗi như mọi đợt); cửa sổ RMS render = `[t0 − start_time, t1 − start_time)` (script `rms246.py`). Analyzer in CẢ shifted và unshifted để chứng minh quy tắc đã áp dụng.
- **Tone/vid:** render 6-spec (`render246.mjs`, 6 mp4: pan −1/−0,5/0/+0,5/+1 + vid-p−0,5) + 4 pass pan d/a/c/b (`pan246.mjs`, vite preview + Chromium headless, warmup 300 frame trước khi đo). **Đổi thứ tự pass so với 245: d, a, c, b** (245: b, a, d, c; 244: d, c, b, a; 243: a, c, b, d; 242: a, b, c, d). Preview RMS = window RMS trên `AudioWorklet`/`AnalyserNode` theo pan; render RMS = window RMS trên wav đã trừ start_time. Δ = preview − render (dB). **Giới hạn đứng MỚI: tone ≤ 0,055 dB (parent CHẤP NHẬN (k)-245, thay 0,049)**, vid ≤ 0,12 dB, ngoài cửa sổ đầu.
- **Volkey A:** render `rvk246` (7 s, keyframe volume [0,1) = 1,0; [1,2) = 0,5; [2,3) = 0,4; [3,4) = 0,9; [4,5) = 1,0; [5,6) = 0,7; [6,8) = 0,5) + preview `volkey246.mjs` (2 run phán xét). Gains kỳ vọng từ `computeClipGain` thật (`audioEngine.ts`) qua `volkey246-gains.ts` → 801 điểm, **byte-identical đợt 245** (md5 gains.json `54ae96fb…` — cùng file như 245).
- **Volkey B:** render lại `kfvol237` của P1-237 (`render246-kfvol-xcheck.mjs`, wav byte-identical P1-237) + preview `kfvol246-xcheck.mjs` (2 run). W1 = keyframe volume [0,2), W2–W5 = các cửa sổ sau; R1 = ramp chẩn đoán (không phán xét).
- **Postfix-246:** workdir riêng `round246-p2-postfix/` (copy postfix-245, rename 245pf→246pf, `mkdir -p out` trước — sửa nợ setup đợt 245): mix flat240/nested240 (`render246pf-mix.mjs` + `probeStartTime()`/`alignedRmsWindow()`), ducking (`render246pf-duck.mjs`), audiomix 6-spec (`render246pf.mjs`), 1-clip R-240-1 (`render246pf-1clip.mjs`), preview đa-lá (`preview246pf.mjs` dùng OFF đã probe thay vì hardcode).
- **Đồng hồ media (CHUẨN MỚI — parent CHẤP NHẬN (k)-245):** ctMax/totalMs cho mỗi case (pan a–d + q1/q2: 4 case × 6 pass; volkey/kfvol: ct 7,0 @wall). ĐẠT = cả 2 pass yên (load1 ≤ 3,0 lúc bắt đầu) đều 4/4 case ≥0,90×. 1/2 pass yên đạt → THEO DÕI. 0/2 pass yên đạt → FAIL chỉ khi cả 2 pass yên đều bắt đầu lúc load1 ≤ 3,0. Không đủ 2 pass yên → KHÔNG PHÁN XÉT (áp dụng đợt này, xem §4.3).
- **Thử nghiệm (A):** slot = 10 phút đầu sau khi đợt mở (23:35:51–23:45:51Z). Cơ chế ĐẠT = P3 KHÔNG mở DECODE trong slot; đồng hồ theo chuẩn mới (§4.3).
- **Gate (bài học F-242-P2-1/F-242-P2-4/F-245-P2-2/F-246-P2-1):** trước/sau MỌI lần chạy nặng và MỌI lần ghi file đều `gate246.sh` (7 marker: 3 W1 + 4 DECODE) + `run-heavy246.sh` (watcher ghi log chỉ khi có cờ, log ở /tmp — xem §7 về việc /tmp bị xóa bởi reboot và watcher pan-b ĐÃ bắt được cờ cả 3 lần). LIMITS này viết theo chunk, gate-check ngay trước mỗi chunk.
- **Số đo thật, không ước lượng.** Không có mock/fake. P2 không sửa code repo.

## 3. Kết quả đo

### 3.1 TONE — 0/56 VƯỢT DƯỚI NGƯỠNG MỚI 0,055 dB (max 0,050289 dB) — CHUỖI 0/56 0 → 1 (HỒI PHỤC)

Render 6-spec: **byte-identical đợt 242/243/244/245** (md5 cả 6 mp4 khớp: pm1 0c5bc256, pm0.5 5f97ac06, p0 34f3d604, p0.5 a6c9a27c, p1 737405b3, vid-p−0,5 43665a55) — p−1 L −27,11; p−0,5 −27,82/−35,48; p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12; vid-p−0,5 −33,84/−41,56. **ffprobe start_time = 0,0 cho cả 6 mp4** (clip tại t=0) nên shift = 0; tone là tín hiệu stationary nên RMS toàn file không nhạy shift.

| pass | bundle | wav max | mp3 max | max chung | ô vượt 0,055 |
|---|---|---|---|---|---|
| a | Cj9J5E80 | 0,045208 (wav −0,5 L) | **0,050289** (mp3 −0,5 R) | **0,050289** | **0/14** |
| b (sạch, attempt 4) | Cj9J5E80 | 0,044448 (wav −0,5 L) | 0,045267 (mp3 −0,5 L) | 0,045267 | 0/14 |
| c | Cj9J5E80 | **0,047885** (wav −0,5 L) | 0,046267 (mp3 −0,5 L) | 0,047885 | 0/14 |
| d | Cj9J5E80 | 0,044420 (wav −0,5 R) | 0,044 (mp3 −0,5 R) | 0,044420 | 0/14 |
| **tổng** | | | | **0,050289** | **0/56** |

(Wav max pass d mp3 chỉ có giá trị làm tròn 3 chữ số từ analyze246-results.txt — max246.py chỉ in max chung từng pass + top-5; wav max chính xác 6 chữ số chỉ có ở pass a (0,045208 dB) và max chung các pass a/b/c/d.)

Top-5 Δ tuyệt đối: a mp3 −0,5 R **+0,050289**; c wav −0,5 L **+0,047885**; c mp3 −0,5 L **+0,046267**; b mp3 −0,5 L **+0,045267**; a wav −0,5 L **+0,045208**. Tất cả top-5 đều ở pan −0,5 (cửa sổ nhạy nhất — đã biết từ các đợt trước). **Chuỗi tone 0/56: 0 → 1 (HỒI PHỤC — lần đầu sạch kể từ đợt 243).**

**Ghi rõ để tránh hiểu lầm:** dưới ngưỡng CŨ 0,049 dB, đợt này vẫn là **1/56 vượt** (pass a mp3 −0,5 R +0,050289). Verdict ĐẠT đợt này đến từ **ngưỡng mới 0,055 dB do parent chấp nhận (k)-245**, không phải vì sản phẩm tốt lên — render byte-identical 5 đợt liền, max đo dao động 0,0468–0,0503 dB (242: 0,049037; 243: 0,046845; 244: 0,049738; 245: 0,050321; 246: 0,050289). Dưới ngưỡng mới, max đợt 245 (0,050321 dB) cũng sẽ là 0/56. **F-245-P2-1 ĐÓNG** (xem §6).

Bảng chi tiết Δ (preview − render, dB; ngoài cửa sổ đầu; giá trị tuyệt đối max mỗi ô — làm tròn 3 chữ số từ analyze246-results.txt):

| pan | a-wav | a-mp3 | b-wav | b-mp3 | c-wav | c-mp3 | d-wav | d-mp3 |
|---|---|---|---|---|---|---|---|---|
| −0,5 L | 0,045 | 0,044 | 0,043 | 0,045 | 0,048 | 0,046 | 0,040 | 0,044 |
| −0,5 R | 0,041 | 0,050 | 0,044 | 0,043 | 0,041 | 0,043 | 0,044 | 0,044 |
| 0,0 L | 0,016 | 0,020 | 0,017 | 0,017 | 0,017 | 0,019 | 0,017 | 0,016 |
| 0,0 R | 0,036 | 0,035 | 0,034 | 0,038 | 0,032 | 0,033 | 0,033 | 0,038 |
| +0,5 L | 0,038 | 0,040 | 0,038 | 0,041 | 0,042 | 0,041 | 0,036 | 0,040 |
| +0,5 R | −0,003 | −0,004 | −0,003 | −0,003 | −0,010 | −0,005 | −0,004 | −0,004 |
| +1,0 R | 0,024 | 0,022 | 0,025 | 0,026 | 0,024 | 0,028 | 0,027 | 0,025 |

Kênh bị tắt: R tại pan −1 = nan (im tuyệt đối) ở các pass a/b/d (pass c: −96,74/−191,11 dBFS — finite nhưng cực thấp); L tại pan +1 = −129,72…−214,92 dBFS (finite nhưng cực thấp).

### 3.2 VID — 0/28 ĐẠT (max 0,055828 dB)

| pass | max | ô vượt | vị trí max |
|---|---|---|---|
| a | 0,034638 | 0/7 | pan −0,5 L |
| b (sạch) | **0,055828** | 0/7 | pan +0,5 L |
| c | 0,038814 | 0/7 | pan +0,0 R |
| d | 0,040519 | 0/7 | pan −0,5 L |
| **tổng** | **0,055828** | **0/28** | |

Top-5 Δ: b +0,5 L +0,055828; d −0,5 L +0,040519; c +0,0 R −0,038814; d +0,0 L −0,038338; d +0,5 L +0,037647. Max vid cao hơn đợt 245 (0,053284 dB) và thấp hơn đợt 244 (0,060187 dB); vẫn dưới giới hạn 0,12 dB với biên 0,064 dB. Pass b sạch là pass ồn nhất đợt này (như tone đợt 245 — pass b cũng là pass có đồng hồ vid chậm nhất trong 4 pass sạch, 0,87× — xem §4).

Bảng chi tiết Δ (preview − render, dB; ngoài cửa sổ đầu):

| pan | a | b | c | d |
|---|---|---|---|---|
| −0,5 L | −0,035 | −0,022 | −0,007 | +0,041 |
| −0,5 R | −0,030 | −0,017 | −0,008 | +0,028 |
| 0,0 L | +0,005 | −0,009 | +0,023 | −0,038 |
| 0,0 R | −0,018 | −0,000 | −0,039 | +0,024 |
| +0,5 L | +0,008 | **+0,056** | −0,024 | +0,038 |
| +0,5 R | −0,002 | −0,020 | −0,007 | −0,035 |
| +1,0 R | −0,005 | +0,025 | +0,027 | −0,008 |

### 3.3 SWEEP — 0 dropout thật × 4 pass; first-sound 89/79/80/23 ms

| pass | frames | totalMs | firstSound (wall) | firstSound ct | dropout thật | loop-wrap |
|---|---|---|---|---|---|---|
| a | 302 | 7.377 | 89 ms | 0,033 | 0 | 0/16 |
| b (sạch) | 437 | 7.313 | 79 ms | 0,051 | 0 | 0/16 |
| c | 420 | 7.353 | 80 ms | 0,032 | 0 | 0/16 |
| d | 351 | 7.320 | 23 ms | 0,032 | 0 | 0/16 |

First-sound nhanh nhất ở pass d (23 ms) — nhất quán với đồng hồ pass d không phải chậm nhất đợt này. Số frame sweep sụt ở pass a (302 so với 437 pass b sạch) — rAF bị bóp theo tải từng lúc.

### 3.4 CỬA SỔ ĐẦU (pan −1) — CHỈ QUAN SÁT, LOẠI KHỎI MAX PHÁN XÉT (k)-229

**Tone (Δ L):** a +0,020 / b +0,019 / c +0,005 / d +0,018 (wav); a +0,020 / b +0,020 / c +0,021 / d +0,020 (mp3) — **sạch 4/4**, trong phong độ mọi đợt.
**Vid (Δ L):** a −0,006 / b **−0,022** / c −0,037 / d −0,014 — **sạch 4/4 — CHUỖI HỒI PHỤC** (đứt ở 244 (pass b −0,069 dB) → vẫn đứt ở 245 (pass b −0,136 dB) → **sạch lại ở 246 (pass b −0,022 dB)**).

Bằng chứng outlier pass b gắn với đồng hồ chậm (đối chiếu trực tiếp với §3.4-245):
- Cửa sổ lấy mẫu vid của pass b sạch: ct 0,19–0,43 s — bắt sớm nhất đợt này (các pass khác: a 0,20–0,64 s; c 0,20–0,56 s; d 0,31–0,90 s — pass b bắt sớm nhất nhưng Δ chỉ −0,022 dB).
- Kênh R bị tắt của vid trong cửa sổ đó: a **−89,59 dBFS**, b **−91,61 dBFS**, c **−85,86 dBFS**, d **−127,95 dBFS** — pass b không còn năng lượng đo được bất thường (khác hẳn 3 lần outlier trước: 242 b −0,092 dB; 244 b −0,069 dB; 245 b −0,136 dB).
- **Chuỗi "4/4 pass sạch cửa sổ đầu (vid)": sạch ở 243 → ĐỨT ở 244 → VẪN ĐỨT ở 245 → SẠCH LẠI ở 246.** Lưu ý: pass b attempt 1 (tainted, cross-check) đợt này VẪN outlier −0,147 dB — outlier gắn với lần chạy cụ thể (đồng hồ chậm + cửa sổ bắt sớm), không phải với pass b nói chung; pass b attempt 3 (tainted) lại sạch (+0,007 dB). Xem §3.4.1.

#### 3.4.1 Cross-check: 3 lần chạy pan-b bị hạ cấp (F-246-P2-1)

| attempt | thời gian (Z) | bundle | tone max | vid max | cửa sổ đầu vid L | verdict |
|---|---|---|---|---|---|---|
| 1 | 23:49:41–23:50:40 | Cj9J5E80 | 0,047 | 0,062 | **−0,147** (outlier) | CROSS-CHECK |
| 2 (re-run) | 23:53:14–23:54:08 | Cj9J5E80 | 0,047 | 0,062 | +0,007 | CROSS-CHECK |
| 3 | 23:55:31–23:56:28 | Cj9J5E80 | 0,043 | 0,062 | +0,007 | CROSS-CHECK |
| 4 (sạch) | 00:38:23–00:39:17 | Cj9J5E80 | 0,045 | 0,056 | −0,022 | **PHÁN XÉT** |

Cả 3 attempt tainted đều cho tone/vid max trong cùng dải với pass sạch (tone 0,043–0,047 dB; vid 0,062 dB) — dữ liệu cross-check KHÔNG mâu thuẫn với verdict phán xét; chỉ có cửa sổ đầu vid của attempt 1 là outlier (−0,147 dB). Attempt 1 chạy gần như toàn bộ trong cửa DECODE #1 (marker lên 23:49:43Z, 2 s sau khi chạy bắt đầu) — outlier này có thể là nhiễu do DECODE song song, không phải lỗi sản phẩm. P2 không dùng số cross-check để phán xét.

### 3.5 LOẠI TRỪ ÁP DỤNG (giữ nguyên lệ các đợt trước)

- **Cửa sổ đầu (pan −1)** loại khỏi max phán xét tone/vid theo (k)-229 (ghi rõ ở §3.4).
- **R1 ramp (kfvol)** là chẩn đoán, không phán xét.
- **Volkey [0,1)** là cửa sổ đầu, loại khỏi max phán xét case A (giới hạn ≤0,30 dB áp cho [1,8)).
- **3 lần chạy pan-b attempt 1/2/3** hạ xuống cross-check (vi phạm DECODE F-246-P2-1 — xem §3.4.1/§6).
- **Pan-a attempt 1** (giết bởi reboot, JSON dở dang) KHÔNG dùng — chạy lại sạch làm attempt 2.
- **P2 không gặp entry hỏng nào** trong đợt này (không có file paths NUL như lệ r228).

### 3.6 RENDER ĐỐI CHIẾU 6-SPEC — start_time = 0,0 cả 6 mp4

`render246.mjs` chạy 23:43:15–23:43:31Z (trên boot #203, bundle Cj9J5E80). ffprobe `probe246-6spec.txt`: start_time = 0,0 cho cả 6 mp4 (clip tại t=0) → cửa sổ render shifted = unshifted; analyzer in cả hai bộ số, khớp nhau. Giá trị RMS render byte-identical đợt 242/243/244/245 (md5 khớp từng file — xem §3.1) — render.js fac778ec không đổi, không có drift.

### 3.7 UI — 5/5 × 4 pass (+ 5/5 × 2 pass yên + 5/5 × 3 attempt cross-check)

Mỗi pass d/a/c/b (sạch): MixerPanel mở ✓; Pan track → store 0,5 ✓; label R50 ✓; về 0 ✓; không lỗi console liên quan. **20/20 check.** (Q1/q2 cũng 5/5 mỗi pass — không tính vào 20/20 chính; 3 attempt pan-b tainted cũng 5/5 mỗi lần — chỉ ghi nhận.)

### 3.8 INPUT RMS (decodeAudioData, pass a — giống hệt cả 4 pass + q1/q2)

wav/mp3: L/R 0,0442 (−27,09 dBFS); vid: L 0,0441 (−27,11), R 0,0442 (−27,10). Khớp render (−27,11/−27,13 dBFS) trong 0,04 dB — đầu vào không đổi. Cả 6 pass a/b/c/d/q1/q2 cho cùng các giá trị input (JSON ghi giống hệt tới chữ số cuối).

### 3.9 VOLKEY CASE A — ĐẠT (run 1: 0,252 dB; run 2: 0,162 dB)

Render `rvk246` (00:39:49–00:39:57Z, boot #204, bundle C5Xb7cL3): các cửa sổ byte-identical rvk242/243/244/245 — [0,1) −28,67/−28,66; [1,2) −33,73/−33,60; [2,3) −34,30/−34,31; [3,4) −28,99/−29,00; [4,5) −28,14/−28,13; [5,6) −30,97/−30,97; [6,7)/[7,8) −33,12/−33,12. **start_time 0,0** (probe246-rvk.json); `rvk246.wav` md5 `e332aa90…` — byte-identical rvk242/243/244/245. Analyzer in cả shifted (= unshifted, st=0) và unshifted — khớp nhau, chứng minh quy tắc đã áp dụng.

| run | thời gian (Z) | bundle | frames | wall | ctMax | firstSound | ct 7,0 @wall | clock | max ngoài [0,1) | ô > 0,12 dB | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 00:40:17–00:42:27 | C5Xb7cL3 | 3.563 | 90,07 s | 7,98 | 167,2 ms | 11,96 s | 0,585× | **0,252 dB** ([1,2) L +0,252) | 4/14 | **ĐẠT** |
| 2 | 00:42:37–00:44:51 | C5Xb7cL3 | 3.669 | 90,06 s | 7,98 | 418,8 ms | 10,30 s | 0,680× | **0,162 dB** ([1,2) L +0,162) | 1/14 | **ĐẠT** |

Bảng Δ chi tiết run 1/2 (preview − render, dB; L/R):

| cửa sổ | run 1 | run 2 |
|---|---|---|
| [0,1) (loại) | −0,913/−0,922 | −0,247/−0,254 |
| [1,2) | **+0,252**/+0,111 | **+0,162**/+0,025 |
| [2,3) | −0,126/−0,120 | −0,075/−0,066 |
| [3,4) | −0,026/−0,018 | −0,118/−0,113 |
| [4,5) | +0,082/+0,068 | +0,100/+0,088 |
| [5,6) | +0,129/+0,130 | +0,111/+0,113 |
| [6,7) | +0,018/+0,016 | +0,019/+0,020 |
| [7,8) | −0,075/−0,075 | −0,079/−0,074 |

Nhận xét: cả 2 run đều ĐẠT với biên ≥0,048 dB so với giới hạn 0,30 dB; run 1 biên mỏng hơn hẳn (0,252 dB so với 0,156 dB của 245) — run 1 có firstSound nhanh (167 ms) nhưng [0,1) lệch −0,913 dB (lớn nhất 4 đợt gần nhất) và [1,2) L +0,252 dB; run 2 trở lại đúng phong độ 245 (0,162 dB). Cả hai run đều chạy trên bundle mới C5Xb7cL3 — run 2 chứng minh bundle mới không hồi quy (0,162 dB ≈ 0,156 dB đợt 245); run 1 là nhiễu đo (khởi động chậm/nhanh bất thường), không phải hồi quy. Đỉnh chuyển giữa [1,2)/[3,4)/[5,6) theo run — biến thiên bình thường dưới tải.

### 3.10 VOLKEY CASE B (kfvol237, P1-237) — ĐẠT CẢ TIÊU CHÍ RIÊNG (run 1: 0,0262 dB; run 2: 0,0433 dB)

Render `kfvol237` (00:45:13–00:45:17Z, boot #204, bundle C5Xb7cL3): wav md5 `ded03b967b058f5ba298a2289065ad74` — **byte-identical P1-237/242/243/244/245**. **start_time 0,0** (probe246-kfvol.json); analyzer in shifted (= unshifted) + unshifted render để đối chiếu.

| run | thời gian (Z) | bundle | frames | wall | endCt | ct 7,0 @wall | clock | max \|Δ\| | W1 | verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 00:45:21–00:46:14 | C5Xb7cL3 | 537 | 15,57 s | 7,91 | 13,79 s | 0,508× | **0,0262 dB** | +0,0122/−0,0170 | **ĐẠT (cả tiêu chí riêng)** |
| 2 | 00:46:23–00:47:06 | C5Xb7cL3 | 510 | 12,51 s | 7,90 | 11,10 s | 0,631× | **0,0433 dB** | −0,0121/−0,0433 | **ĐẠT (cả tiêu chí riêng)** |

Bảng Δ chi tiết (L/R, dB):

| cửa sổ | run 1 | run 2 |
|---|---|---|
| W1 [0,2) | +0,0122/−0,0170 | −0,0121/**−0,0433** |
| W2 | +0,0262/+0,0060 | +0,0227/+0,0053 |
| W3 | +0,0045/−0,0035 | +0,0025/+0,0046 |
| W4 | +0,0072/+0,0068 | +0,0086/+0,0057 |
| W5 | +0,0053/+0,0036 | +0,0054/+0,0023 |
| R1 (chẩn đoán) | +0,6777/+0,4774 | +0,6303/+0,4194 |

W2–W5 khớp P1 trong 0,003 dB cả hai run (như đợt 242/243/244/245). **Cả hai run đều ĐẠT tiêu chí riêng ≤0,049 dB của P1** — run 2 biên chỉ 0,0057 dB (W1 R −0,0433 dB, gần nhất với giới hạn từ trước tới nay trong các run sạch; đợt 243 run 2 W1 R −0,0653 dB đã VƯỢT và mở F-243-P2-1). F-243-P2-1 (run 2 đợt 243 W1 R vượt tiêu chí riêng) **KHÔNG lặp lại đợt thứ 2 liên tiếp → F-243-P2-1 VẪN ĐÓNG**. Lưu ý: header script kfvol analyze đợt này đã đọc bundle từ JSON (sửa nợ đợt 245 — in đúng "build index-C5Xb7cL3.js"); hai script analyze in đúng clock của file mình đọc (sửa nợ hoán đổi clock đợt 245 — số clock trong bảng trên là P2 tính TRỰC TIẾP từ samples từng file run (ct 7,0 @wall), không lấy từ dòng clock của analyze).

### 3.11 ĐO LẠI KIỂU POSTFIX (round246-p2-postfix) — PARITY 0,0140 dB ĐẠT

Workdir `round246-p2-postfix/` (copy postfix-245, rename 245pf→246pf, `mkdir -p out` trước — sửa nợ setup đợt 245, không còn FAIL lần đầu). **Không có sự cố setup đợt này.**

**Mix flat240/nested240 (00:52:12–00:53:42Z):** PSNR inf cả hai cặp; frame identical (t=0,5 đen; t=2 R253; t=4/6,2 B254; t=7,5 đen); S1/S2 flat↔nested d = 0,0000. **Aligned (đã trừ start_time) flat↔nested max |Δ| = 0,0000 dB** — W1/W2/W3 dLa/dRa đều 0 (wav byte-identical: flat240.wav = nested240.wav = `9247185e…`; mp4 byte-identical `6318429b…`). **start_time = 0,978 cả hai** (đợt 245: flat 0,978 / nested 0,978; đợt 244: flat 0,978 / nested 0,978; đợt 243: flat 0,978 / nested 0,978; đợt 242: flat 0,0 / nested 0,978).

**Ducking (00:53:46–00:53:52Z):** start_time 0,0 cả hai; M0 −27,092/−27,139 (music alone = input −27,095 ✓); **M1 Δ = −1,2185/−1,2381 dB — identical postfix-241/242/243/244/245.** Ducking giữ nguyên chính xác.

**Audiomix 6-spec (00:54:02–00:54:25Z):** cả 6 wav **byte-identical postfix-241** (md5: 921be1f1, 02f78807, 450a043c, 42f8927e, c9943822, d646d1db5); start_time 0,0 cả 6.

**1-clip R-240-1 (00:54:32–00:54:42Z):** `oneclip246pf.mp4` start_time 0,978; wav md5 `1b0e264c…` — **byte-identical oneclip242pf**; tone ~−21,06 dBFS từ 0,00 s tới 5,50 s, tail −31,70 dBFS ở 5,50–5,75 s, im tuyệt đối sau 5,75 s (grid null) — **timing đúng, fix R-240-1 giữ.**

**Preview đa-lá (00:54:46–00:55:14Z):** OFF đã probe từ nested240.mp4 (không hardcode — script `preview246pf.mjs`); warmup 377 frame. **Aligned max |Δ| = 0,0140 dB — ĐẠT (≤0,1 dB)**, tái hiện postfix-241 (0,0138 dB), 242 (0,0128 dB), 243 (0,0120 dB), 244 (0,0148 dB) và 245 (0,0130 dB). Per-window aligned: W1 +0,0059/−0,0109; W2 +0,0107/+0,0002; W3 +0,0140/+0,0106. Misaligned max 2,9166 dB (cùng cơ chế lệch cửa sổ). **Bundle:** preview này chạy trên C5Xb7cL3 (dist lúc chạy) — parity vẫn ĐẠT trên bundle mới.

### 3.12 start_time — flat240 LẠI 0,978 (GIỮ NGUYÊN TỪ 243)

| render | start_time đợt 246 | đợt 245 | đợt 244 | đợt 243 | đợt 242 | postfix-241 |
|---|---|---|---|---|---|---|
| flat240.mp4 | **0,978** | 0,978 | 0,978 | 0,978 | 0,0 | 0,978 |
| nested240.mp4 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 |
| 6-spec (×6) | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 |
| rvk246.mp4 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 |
| kfvol237.mp4 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 |
| duck240/duck240off | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 |
| flat240s/nested240s | 0,0 | 0,0 | — | — | — | — |
| oneclip246pf.mp4 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 | 0,978 |

`flat240.mp4` start_time **GIỮ 0,978** đợt này (không lật như 242→243). **Lệ đứng (k)-242 ĐÃ ĐƯỢC ÁP DỤNG KHẮP NƠI đợt này:** mọi phép đo parity đều probe start_time từng render trước khi tính cửa sổ. Parity aligned giữ trong mọi trường hợp (mix 0,0000 dB; preview 0,0140 dB).

## 4. Đồng hồ media + thử nghiệm (A) + ĐÁNH GIÁ CHUẨN ĐO MỚI

### 4.1 Đồng hồ pan a–d + q1/q2 (ctMax/totalMs từng case)

| pass | bundle | load1 quanh lúc chạy | warmup frames | wav | mp3 | sweep | vid | verdict (chuẩn cũ, context) |
|---|---|---|---|---|---|---|---|---|
| a | Cj9J5E80 | 2,46 (23:46:44Z, trước 27 s) → 7,68 (23:48:21Z, sau 2 s) | 268 | 0,69× | 0,55× | 0,62× | 0,64× | FAIL (0/4) |
| b (sạch) | Cj9J5E80 | không đo ngay trước chạy; 8,20 (00:39:18Z, sau 1 s — avg 1 phút, trễ) → 2,69 (00:39:31Z) | 294 | 0,99× | 0,99× | 0,99× | 0,87× | FAIL (3/4) |
| c | Cj9J5E80 | 7,68 (23:48:21Z, trước 13 s) → 7,08 (23:49:33Z, sau 2 s) | 211 | 0,63× | 0,88× | 0,90× | 0,71× | FAIL (1/4) |
| d | Cj9J5E80 | 5,22 (23:43:54Z, trước 9 s) → 6,43 (23:45:14Z, sau 2 s) | 282 | 0,72× | 0,61× | 0,74× | 0,78× | FAIL (0/4) |
| q1 | C5Xb7cL3 | **3,83 (00:48:41Z, ngay trước chạy — KHÔNG yên)** | 206 | 0,58× | 0,58× | 0,52× | 0,48× | FAIL (0/4) |
| q2 | C5Xb7cL3 | **2,32 (00:50:11Z, ngay trước chạy — yên)** | 183 | 0,47× | 0,48× | 0,48× | 0,44× | FAIL (0/4) |

Chi tiết (ctMax / totalMs / frames): a wav 4,16/6,01/263; mp3 3,31/6,06/210; sweep 4,56/7,38/302; vid 3,21/5,01/212. b wav 5,95/6,00/358; mp3 5,91/6,00/357; sweep 7,26/7,31/437; vid 4,34/5,00/276. c wav 3,82/6,07/255; mp3 5,32/6,02/334; sweep 6,62/7,35/420; vid 3,58/5,07/233. d wav 4,30/6,00/285; mp3 3,65/6,01/235; sweep 5,38/7,32/351; vid 3,93/5,01/247. q1 wav 3,53/6,09/221; mp3 3,48/6,01/221; sweep 3,82/7,32/269; vid 2,42/5,02/149. q2 wav 2,83/6,00/194; mp3 2,91/6,07/189; sweep 3,56/7,37/244; vid 2,26/5,09/154. **Lưu ý về load1 pass a–d:** P2 đợt này chỉ đo load1 ngay trước khi chạy ở q1/q2 (là 2 pass phán xét đồng hồ); load1 pass a–d ghi theo số đo gần nhất trước/sau mỗi pass (kèm mốc giờ) — KHÔNG phải số "lúc bắt đầu" chính xác từng giây. Các số này chỉ làm context (chuẩn cũ), không ảnh hưởng verdict đồng hồ (phán trên q1/q2). Công thức ctMax/totalMs tái hiện CHÍNH XÁC bảng đồng hồ đợt 245 — phương pháp đo không đổi, số đợt này là chậm thật.

**4/16 case ≥0,90×** (b 3 + c 1) — tệ hơn hẳn đợt 245 (11/16 case; a, d ĐẠT 4/4). Đồng hồ volkey/kfvol (ct 7,0 @wall): volkey run 1 0,585× / run 2 0,680× (đợt 245: 0,548/0,542/0,454×, verify 1,001×); kfvol run 1 0,508× / run 2 0,631× (đợt 245: 0,446/0,422×).

**Chẩn đoán — nghẽn CPU do tải song song, không phải lỗi đồng hồ media của sản phẩm (4 bằng chứng, như đợt 244/245):**
1. **Số frame rAF sụp theo từng lúc:** warmup 183–294 frame/6 s (đợt 243 khỏe: ~360; đợt 245: 169–356); sweep pass a chỉ 302 frame so với 437 pass b sạch; volkey run 1–2 chỉ 3.563–3.669 frame/90 s so với 4.997 frame của lần verify đợt 245 (cùng bundle mới, cùng ngày). Renderer bị bóp nhịp vẽ — dấu hiệu thiếu CPU, không phải media clock sai.
2. **Chậm không đều, theo tải từng lúc — và KHÔNG tương quan với load1:** pass b sạch đạt 0,99× trong khi q2 chạy lúc load1 2,32 (yên nhất đợt) chỉ 0,47×; pass d chạy lúc load1 ~5–6 vẫn 0,72–0,78×. Một lỗi đồng hồ hệ thống sẽ chậm đều mọi case và tương quan với load.
3. **Đợt này 11–12 luồng chạy song song** (p1, p3, p4, t01, t2, t4, t5, t56, t7, t8, t9 + T10) trên cell 1,5 CPU chia sẻ — mỗi luồng mở Chromium/vite riêng. Load1 dao động 0,18–15,47 trong đợt.
4. **Parity vẫn đạt ở các case chậm:** kfvol clock 0,508–0,631× nhưng parity case B max chỉ 0,026–0,043 dB; volkey A vẫn ĐẠT cả 2 run; tone/vid parity không đổi. Đồng hồ chậm làm méo thời gian phát, không làm sai biên độ — đúng chữ ký của nghẽn tài nguyên ngoài, không phải lỗi engine.

### 4.2 Thử nghiệm (A) — CƠ CHẾ ĐẠT; ĐỒNG HỒ KHÔNG PHÁN XÉT; (A) GIỮ LÀM LỆ ĐỨNG

- **Cơ chế: ĐẠT — P3 KHÔNG mở DECODE trong slot 23:35:51–23:45:51Z.** Marker `DECODE-MEASURING` đầu tiên xuất hiện **23:49:43.375Z** (stat mtime chính xác tới ms), tức sau slot 3m52s; cùng lúc `probe-246-longA-normal-smoke.log` của P3 ghi "23:49:43 co DECODE-MEASURING da dat (smoke)". P2 kiểm marker liên tục trong slot: gate sạch 23:42:04Z, 23:43:09Z, 23:43:15Z, 23:43:31Z, 23:43:36Z, 23:43:53Z, 23:44:00Z, 23:45:14Z (không marker). Verdict cơ chế thuộc về P3/T10 (P3 xác nhận marker đầu tiên của mình); P2 chỉ ghi nhận mốc quan sát được.
- **3 lần nặng chạm slot (đợt này CÓ lần nặng trong slot — khác đợt 245):** render 6-spec 23:43:15–23:43:31Z + pan-d 23:44:00–23:45:12Z đều trong slot; pan-a attempt 1 bắt đầu 23:45:21Z (trong slot, bị reboot giết 23:45:21Z — xem §6.1). Slot 23:35:51–23:45:51Z có 3 lần nặng chạm, 2 lần hoàn thành sạch.
- **Đồng hồ: KHÔNG PHÁN XÉT** — xem §4.3. → **(A) KHÔNG đạt cả hai tiêu chí đợt này** (đợt 243 đạt cả hai lần đầu; đợt 244/245 cơ chế đạt, đồng hồ FAIL/KHÔNG PHÁN). **(A) GIỮ làm lệ đứng cho tới khi parent quyết** — P2 không tự chốt (A).

### 4.3 ĐÁNH GIÁ CHUẨN ĐO ĐỒNG HỒ MỚI (parent CHẤP NHẬN (k)-245) — ÁP DỤNG ĐỢT 246 + PHÁT HIỆN VỀ TIÊU CHÍ YÊN

**Áp dụng đợt 246:** q1 load1 **3,83** lúc bắt đầu (00:48:41Z — 9 s trước đó, 00:48:32Z, load1 là 2,77; P2 ghi số đo ngay trước khi chạy là 3,83) → **KHÔNG đủ tiêu chí yên** (load1 ≤ 3,0); q2 load1 **2,32** lúc bắt đầu (00:50:11Z) → **đủ tiêu chí yên**, nhưng 0/4 case ≥0,90× (0,47/0,48/0,48/0,44×). Chỉ có **1 pass yên đủ tiêu chí** trong đợt → **không đủ cơ số 2 pass để phán theo chuẩn mới → verdict đồng hồ đợt 246 = KHÔNG PHÁN XÉT**. P2 không ghi FAIL (chuẩn mới: 0/2 → TRƯỢT chỉ khi CẢ HAI pass yên đều trượt — ở đây chỉ có 1 pass yên) và không ghi THEO DÕI (cần 1/2 pass yên đạt — ở đây 0/1).

**Phát hiện quan trọng — tiêu chí yên load1 ≤ 3,0 KHÔNG dự báo được đồng hồ nhanh (bằng chứng đợt 246):**
1. **q2 yên thật mà đồng hồ vẫn chậm nhất đợt:** load1 2,32 lúc bắt đầu, load1 sau chạy 1,17 — cell yên nhất đợt — nhưng 4 case chỉ 0,44–0,48×, chậm hơn cả q1 (load1 3,83, 0,48–0,58×) và chậm hơn hẳn pass b sạch (load1 ~2,7, 0,87–0,99×). Nếu load1 là thước đo yên đúng, q2 phải nhanh nhất — thực tế ngược lại.
2. **Cùng mức tải thấp mà đồng hồ khác nhau 2×:** pass b sạch (00:38:23Z) 0,99× vs q2 (00:50:15Z, load1 2,32) 0,47×. Cùng một cell, cùng khung tải thấp, tốc độ đồng hồ chênh nhau gấp đôi.
3. **Đợt 245 đã có tiền lệ ngược:** volkey verify chạy lúc load1 11,04 lại đạt 1,001×. Cộng với q2 đợt này, load1 và tốc độ đồng hồ gần như độc lập.
4. **Giả thuyết:** đồng hồ chậm do rAF throttling / scheduling từng lúc của Chromium (mỗi lần chạy là một tiến trình Chromium mới, bị bóp nhịp vẽ theo trạng thái scheduler lúc đó), không phải do tải tổng thể của cell. Load1 là trung bình 1 phút của toàn cell — không bắt được các đợt bóp nhịp ngắn.

**Đề xuất parent (P2 không tự quyết):** (i) thay tiêu chí yên load1 ≤ 3,0 bằng tiêu chí **warmup frames ≥ 300/6 s** (warmup là thước đo TRỰC TIẾP nhịp rAF của chính tiến trình đo: pass b sạch warmup 294 frame → 0,99×; q2 warmup 183 frame → 0,47×; q1 warmup 206 frame → 0,58×; a 268 → 0,69×; d 282 → 0,72×; c 211 → 0,63–0,90× — tương quan rõ hơn load1 nhiều), HOẶC (ii) giữ load1 ≤ 3,0 nhưng thêm điều kiện warmup frames ≥ 300, HOẶC (iii) giữ nguyên chuẩn và chấp nhận verdict KHÔNG PHÁN XÉT dài. P2 đề xuất (i) hoặc (ii) — warmup frames là số đo sẵn có trong mọi pass, không cần thêm lần chạy nào.

## 5. Baseline cuối đợt + kiểm chứng độc lập (tsc / vite build / unit)

Baseline cuối đợt (00:55:33Z, md5): `audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `audioEngine.ts` fb510482, `nestedPreview.ts` 43d6930f, `store.ts` 9be646e9, `nestUtils.ts` b5d264f4 — KHÔNG ĐỔI so với đầu đợt. **Thay đổi trong đợt thuộc luồng khác:** dist rebuild 00:38Z → C5Xb7cL3 e7e4c527 (1.794.641 B); rebuild lại 00:53:31Z cho **byte-identical e7e4c527**; P2 build lại 00:56:34–00:56:47Z cho **byte-identical e7e4c527** (xem §1). Source không đổi — bundle mới chỉ là build lại từ source cũ (chưa rõ luồng nào build — P2 không suy đoán).

- **tsc: exit 0, 0 lỗi** — `npx tsc --noEmit -p apps/web/tsconfig.json` (00:55:42–00:56:27Z).
- **vite build: PASS** — `npx vite build` từ `apps/web` 00:56:34–00:56:47Z, built 11,19 s, exit 0; dist thành `index-C5Xb7cL3.js` **e7e4c527 — byte-identical bản build 00:38Z/00:53:31Z của luồng khác** (xem §1). Cảnh báo chunk >500 kB (đã có từ trước, không mới). Mọi phép đo của P2 đều đã xong trước 00:55:14Z trên bundle đã load (Cj9J5E80 cho pan/volkey run 1–2? — **đính chính:** pan a/c/d + pass b sạch trên Cj9J5E80; volkey/kfvol/q1/q2/preview-pf trên C5Xb7cL3 — xem §1/§3/§4).
- **Unit test `audioEngine212P2.test.ts`: 22 nhóm assert đều in ✓ PASS trong stdout + dòng "22 nhóm assert PASS (audioEngine212P2 + 213 balance)", NHƯNG vitest 5.1.2 thoát 1** — "Error: No test suite found in file …" (0 test) vì file không chứa `test()`/`it()` nào (assert chạy ở import time). **KHÔNG ghi "22/22 vitest PASS"** — chỉ ghi: 22 nhóm assert PASS trong output; vitest thoát 1 vì thiếu test suite (F-242-P2-3 GIỮ, theo (l)-242).
- **P2 không sửa code repo nào.**

## 6. Giới hạn, nợ và các F

- **F-246-P2-1 (MỚI — P2 TỰ BÁO): VI PHẠM GATE — 3 lần chạy pan-b liên tiếp lọt cửa DECODE.** (1) Attempt 1 chạy 23:49:41–23:50:40Z; marker DECODE #1 (P3 smoke) lên **23:49:43.375Z**, tức 2 s sau khi chạy bắt đầu (gate sạch 23:49:41Z); watcher bắt cờ đầu tiên **23:49:45.193Z** (log `/tmp/round246-p2/watch-pan-b.log` — 28 dòng FLAG-HIEN, 23:49:45–23:50:40Z, đã copy vào workdir `watch-pan-b.log`). Lần ghi lọt cửa: `pan246b-results.json` mtime 23:50 (cuối run). (2) Attempt 2 (re-run) chạy 23:53:14–23:54:08Z; marker DECODE #2 (P3 driver-246) lên **23:53:44.377Z**, 30 s sau khi chạy bắt đầu (gate sạch 23:53:14Z); watcher bắt cờ đầu tiên **23:53:44.877Z** (12 dòng FLAG-HIEN, `watch-pan-b2.log`). Lần ghi lọt cửa: `pan246b-results.json` mtime 23:54. (3) Attempt 3 chạy 23:55:31–23:56:28Z; marker DECODE #3 (P3 smoke lần 2) lên **23:55:36.177Z**, 5 s sau khi chạy bắt đầu (gate sạch 23:55:31Z); watcher bắt cờ đầu tiên **23:55:37.501Z** (25 dòng FLAG-HIEN, `watch-pan-b3.log`). Lần ghi lọt cửa: `pan246b-results.json` mtime 23:56. **Cả 3 lần chạy hạ xuống cross-check** (tiền lệ F-242-P2-1/F-245-P2-2); pass b phán xét là attempt 4 chạy sạch 00:38:23–00:39:17Z sau GO 00:38:22Z (gate sạch cả hai đầu, 0 watcher flag — không có file `watch-pan-b4.log`). **Lỗ hổng thiết kế VẪN TỒN TẠI:** watcher chỉ GHI LOG khi có cờ, không kill run đang chạy — P2 chỉ phát hiện cờ khi run đã xong (đọc log sau). Đề xuất (nhắc lại từ F-245-P2-2): `run-heavy*.sh` nên kill heavy command khi watcher thấy cờ (hoặc P2 poll log watcher trong lúc run dài). **Nợ thêm:** P3 mở 4 cửa DECODE trong đợt với khoảng trống giữa các cửa chỉ 16–40 s (xem §7) — một lần chạy 60 s gần như không có cửa yên để chen vào; P2 phải chờ GO 00:38:22Z (39 phút sau cửa #1) mới chạy sạch được pass b. Cần cơ chế phối hợp lịch đo giữa các luồng (T10/parent quyết).
- **F-245-P2-1 ĐÓNG:** tone 3/56 vượt dưới ngưỡng cũ 0,049 dB (max 0,050321 dB) — parent đã CHẤP NHẬN ngưỡng mới 0,055 dB ở (k)-245; đợt 246 đo 0/56 dưới ngưỡng mới (max 0,050289 dB); max đợt 245 cũng dưới ngưỡng mới. Chuỗi 0/56 hồi phục 0 → 1.
- **F-245-P2-2 (vi phạm gate đợt 245) KHÔNG lặp lại về mặt số lần ghi trong 1 lần chạy, nhưng mẫu vi phạm TÁI DIỄN ở dạng mới (F-246-P2-1: 3 lần chạy liên tiếp, mỗi lần 1 lần ghi lọt cửa).** Cả hai F đều chung gốc: watcher không kill run + P3 mở cửa không báo trước.
- **F-243-P2-1 VẪN ĐÓNG:** kfvol W1 R vượt tiêu chí riêng đợt 243 KHÔNG lặp lại đợt thứ 2 liên tiếp — đợt này cả hai run đều ≤0,0433 dB (dưới tiêu chí riêng 0,049 dB). Parent đã đóng ở (i)-244; P2 xác nhận không mở lại (run 2 biên mỏng 0,0057 dB — theo dõi, chưa đủ mở lại F).
- **F-242-P2-3 GIỮ:** unit test không có test suite — vitest thoát 1 dù 22 nhóm assert PASS (xem §5). Không phải lỗi code; cần luồng sở hữu file quyết định có bọc assert thành `test()` hay không.
- **F-227-P2-2 ĐÃ ĐÓNG đợt 243** (parent quyết) — đồng hồ đợt này KHÔNG PHÁN XÉT (chỉ 1 pass yên đủ tiêu chí), không mở lại F (theo dõi bằng chuẩn mới §4.3 + đề xuất sửa tiêu chí yên ở §4.3).
- **Nợ đứng:** (1) start_time mp4 không ổn định giữa các lần render (§3.12) — lệ probe-từng-render đã ghi và đã áp dụng; (2) đồng hồ media dưới tải song song (chuẩn mới §4.3, chờ parent xem lại tiêu chí yên — đề xuất warmup frames ≥ 300 thay/bổ sung load1 ≤ 3,0, xem §4.3); (3) `run-heavy*.sh` watcher không kill run khi có cờ (xem F-246-P2-1); (4) `test:unit` root không chạy vitest — luồng sở hữu quyết; (5) volkey run 1 biên mỏng (0,252 dB, [0,1) −0,913 dB) + kfvol run 2 W1 R biên mỏng (0,0057 dB) — theo dõi đợt 247, chưa đủ mở F; (6) P3 mở cửa DECODE dày (4 cửa/đợt, khoảng trống 16–40 s) — cần phối hợp lịch đo (xem F-246-P2-1).
- **Nợ ĐÃ ĐÓNG đợt này:** (a) header script kfvol analyze in chuỗi hardcode — đã sửa: đọc bundle từ JSON (in đúng "build index-C5Xb7cL3.js"); (b) hai script analyze in dòng clock bị hoán đổi — đã sửa: mỗi script đọc đúng file run của mình, P2 tính clock trực tiếp từ samples; (c) script volkey không record bundle vào JSON — đã sửa: `volkey246.mjs` ghi `bundleName`/`bundleMd5` vào JSON từng run (run 1/2 đều ghi C5Xb7cL3/e7e4c527); (d) setup postfix copytree loại `out/` khiến mix lần đầu FAIL đợt 245 — đã sửa: `mkdir -p out` trước khi chạy (đợt này không FAIL); (e) ngưỡng tone 0,049 dB — parent đã chấp nhận 0,055 dB (F-245-P2-1 ĐÓNG).
- **W1: 0 cửa** trong thời gian P2 làm việc (không có marker W1-ACTIVE nào xuất hiện; gate kiểm liên tục sạch). **DECODE: 4 cửa** (P3: smoke #1 23:49:43–23:53:04Z; driver #1 23:53:44–23:55:08Z; smoke #2 23:55:36–23:59:05Z; driver #2 23:59:21–00:38:22Z; P2 chờ GO rồi mới đo tiếp — xem §7). **KHÔNG push. KHÔNG binary trong batch.**

### 6.1 Ảnh hưởng của reboot #203→#204 (23:45:21Z) — điều phối yêu cầu ghi rõ

- **Reboot: #203→#204 lúc 23:45:21Z khung btime** (`/proc/stat` btime **1796600721**; `boot_id` **27c587da-14c8-4d8a-8c44-e6455b2fd292**; `uptime -s` = **2026-12-06 23:45:21** — P2 xác minh trực tiếp 23:46:44Z, KHỚP driver-246.log của P3 ghi boot `27c587da-…`). **Lần thứ 23 liên tiếp** không lên kế hoạch (đợt 245: #201→#202 lần 21, #202→#203 lần 22). #203 sống **14.558 s** (1796600721 − 1796586163).
- **Pan-a attempt 1 BỊ GIẾT GIỮA CHỪNG:** chạy 23:45:21.622–23:46:05.504Z (bắt đầu đúng giây reboot), file `pan246a-results.json` dở dang — chỉ 5 case (thiếu sweep + vid-steps), `ui: {}`, `finishedZ` 23:46:05Z nhưng nội dung không đầy đủ. P2 **KHÔNG dùng file này** — chạy lại sạch 23:47:11–23:48:19Z trên boot #204 (đủ 7 case, 5/5 UI). Lần chạy lại được ghi rõ trong LIMITS để T10/parent khỏi nhầm file dở dang với pass a phán xét.
- **/tmp bị xóa bởi reboot** (watcher log pre-reboot: render6 + pan-d không tạo file nào = 0 cờ trong các run đó — P2 đã kiểm `ls /tmp/round246-p2/` 23:43:31Z: trống). **P2 tạo lại `/tmp/round246-p2/` lúc 23:46:55Z, NGAY sau khi phát hiện reboot** — trước mọi run nặng sau reboot (khác đợt 244: tạo lại muộn, sau 3 run volkey; giống đợt 245: tạo lại ngay sau GO). Các watcher log sau reboot: chỉ 3 file pan-b (b/b2/b3) tồn tại (= có cờ — F-246-P2-1); mọi watcher khác không tạo file nào (= 0 cờ).
- **Verdict đã đo xong trên #203 (render 6-spec + pan-d) KHÔNG viết lại** — dữ liệu thu xong trước reboot, JSON nguyên vẹn trong hidden_files, render byte-identical đợt 242/243/244/245.
- **DECODE window của P3 straddled reboot? KHÔNG** — cửa DECODE đầu tiên của P3 mở 23:49:43Z, sau reboot 4m22s; không có cửa nào straddle reboot đợt này (khác đợt 245: smoke straddle reboot #201→#202).

## 7. Gate log đầy đủ (7 marker: 3 W1 + 4 DECODE)

Sạch trước/sau mọi lần chạy nặng và mọi lần ghi file, TRỪ vi phạm F-246-P2-1 ở 3 lần chạy pan-b; KHÔNG có cửa W1 nào; DECODE lên 4 lần (P3: smoke #1, driver #1, smoke #2, driver #2), P2 chờ GO rồi mới đo tiếp:

- 23:42:04Z sạch (baseline) · 23:43:09Z sạch · 23:43:15Z sạch → render 6-spec → 23:43:31Z sạch · 23:43:36Z sạch → probe 6-spec → 23:43:54Z sạch · 23:44:00Z sạch → pan-d → 23:45:14Z sạch · **reboot #203→#204 23:45:21Z khung btime** (giữa hai lần kiểm, xem §6.1/§9) · pan-a attempt 1 (23:45:21–23:46:05Z, BỊ GIẾT bởi reboot — JSON dở dang, KHÔNG dùng) · 23:46:44Z sạch (phát hiện reboot, tạo lại /tmp/round246-p2 23:46:55Z) · 23:47:09Z sạch → pan-a attempt 2 (sạch) → 23:48:21Z sạch · 23:48:32Z sạch → pan-c → 23:49:33Z sạch · 23:49:41Z sạch → pan-b attempt 1 → **DECODE-MEASURING lên 23:49:43.375Z GIỮA RUN** (watcher bắt 23:49:45.193Z) → run kết thúc 23:50:40Z, **1 lần ghi lọt cửa (F-246-P2-1)** → gate 23:50:42Z **ĐỎ** (DECODE HIỆN, dừng mọi việc) · kiểm 23:51:14Z / 23:51:29Z DECODE HIỆN (chờ; P3 smoke #1 23:49:43–23:53:04Z) · **GO 23:53:06Z** (smoke exit=0 23:53:04Z) · 23:53:14Z sạch → pan-b attempt 2 → **DECODE-MEASURING lên 23:53:44.377Z GIỮA RUN** (P3 driver #1; watcher bắt 23:53:44.877Z) → run kết thúc 23:54:08Z, **1 lần ghi lọt cửa (F-246-P2-1)** → gate 23:54:09Z **ĐỎ** · **GO 23:55:08Z** (driver #1 "ket thuc/bi kill") · 23:55:31Z sạch → pan-b attempt 3 → **DECODE-MEASURING lên 23:55:36.177Z GIỮA RUN** (P3 smoke #2; watcher bắt 23:55:37.501Z) → run kết thúc 23:56:28Z, **1 lần ghi lọt cửa (F-246-P2-1)** → gate 23:56:40Z **ĐỎ** · kiểm 23:59:07Z GO (smoke #2 xong ~23:59:05Z) nhưng gate 23:59:27Z **ĐỎ LẠI** (driver #2 lên 23:59:21Z, 14 s sau GO — P2 KHÔNG ghi gì trong khe này, chuỗi `&&` dừng ở gate-check đầu) · chờ dài (poll 10 s/lần, 00:00:30–00:10:20Z không GO; poll tiếp 00:10:30–00:38:22Z) · **GO 00:38:22Z** (driver #2 xong — P3 driver log: long att1 00:04:54, normal-a 00:14:03, normal-b 00:21:12, normal-c 00:30:09) · 00:38:22Z sạch ×2 → pan-b attempt 4 (sạch) → 00:39:18Z sạch · 00:39:31Z sạch → analyze/max/warmup → 00:39:40Z sạch · 00:39:49Z sạch → render-vk → 00:39:57Z sạch · 00:40:02Z sạch → probe rvk → 00:40:03Z sạch · 00:40:11Z sạch → volkey run 1 → 00:42:27Z sạch · 00:42:37Z sạch → volkey run 2 → 00:44:51Z sạch · 00:44:57Z sạch → analyze volkey run 1 → 00:45:00Z sạch · 00:45:06Z sạch → analyze volkey run 2 → 00:45:08Z sạch · 00:45:13Z sạch → render-kfvol → 00:45:17Z sạch · 00:45:20Z sạch → kfvol run 1 → 00:46:14Z sạch · 00:46:20Z sạch → kfvol run 2 → 00:47:06Z sạch · 00:47:13Z/00:47:16Z/00:47:23Z sạch (analyze kfvol) · 00:48:32Z sạch (chờ load yên) · 00:48:41Z sạch → pan-q1 → 00:49:52Z sạch · 00:50:06Z sạch (chờ load yên) · 00:50:11Z sạch → pan-q2 → 00:51:28Z sạch · 00:52:01Z sạch → setup postfix → 00:52:03Z sạch · 00:52:11Z sạch → mix-pf → 00:53:42Z sạch · 00:53:46Z sạch → duck-pf → 00:53:52Z sạch · 00:54:02Z sạch → audiomix-pf → 00:54:25Z sạch · 00:54:32Z sạch → 1-clip-pf → 00:54:42Z sạch · 00:54:45Z sạch → preview-pf → 00:55:14Z sạch · 00:55:33Z sạch (baseline cuối) · tsc/build/unit: 00:55:42Z, 00:56:27Z, 00:56:34Z, 00:56:47Z, 00:57:01Z, 00:57:05Z đều sạch · LIMITS chunk 1/2/3/4: 00:58:10Z, 00:58:45Z, 00:59:47Z, 01:01:17Z đều sạch.
- Watcher log: **chỉ 3 file pan-b tồn tại** (`watch-pan-b.log` 28 dòng FLAG-HIEN 23:49:45–23:50:40Z; `watch-pan-b2.log` 12 dòng 23:53:44–23:54:08Z; `watch-pan-b3.log` 25 dòng 23:55:37–23:56:28Z — F-246-P2-1, đã copy vào workdir); mọi watcher khác không tạo file nào (= 0 cờ trong các run đó). Log watcher pre-reboot ngoài 3 file pan-b đã mất cùng /tmp khi reboot xóa (xem §6.1); các watcher sau reboot cũng không tạo file nào ngoài 3 file pan-b (= 0 cờ).
- **W1: 0 cửa. DECODE: 4 cửa (P3: smoke #1 23:49:43–23:53:04Z; driver #1 23:53:44–23:55:08Z; smoke #2 23:55:36–23:59:05Z; driver #2 23:59:21–00:38:22Z). Khoảng trống giữa các cửa: 40 s (#1→#2), 28 s (#2→#3), 16 s (#3→#4).** P3 mở DECODE lần đầu 23:49:43.375Z — sau slot (A) 3m52s.

## 8. File / bằng chứng

- LIMITS này: `docs/PHASE9_ROUND246_P2_LIMITS.md` (+ `.done` 0 byte sau gate sạch cuối).
- Workdir: `workspace/goals/capcut-clone-video-editor/hidden_files/round246-p2/` — script: `pan246.mjs`, `render246.mjs`, `render246-vk.mjs`, `render246-kfvol-xcheck.mjs`, `volkey246.mjs`, `volkey246-gains.ts/.json`, `kfvol246-xcheck.mjs`, `kfvol246-xcheck-analyze.py`, `kfvol246-xcheck-analyze-run1.py`, `analyze246.py`, `max246.py`, `warmup246.py`, `gate246.sh`, `watch-flag246.sh`, `run-heavy246.sh`, `probe246.py`, `rms246.py`, `volkey246-analyze.py`; kết quả JSON: `pan246a/b/c/d/q1/q2-results.json`, `pan246b-results-crosscheck.json` (attempt 1), `pan246b-results-crosscheck2.json` (attempt 2), `pan246b-results-crosscheck3.json` (attempt 3), `render246-results.json`, `render246-vk-results.json`, `render246-kfvol-xcheck-results.json`, `volkey246-preview-run1/2.json`, `volkey246-preview.json` (= run2), `kfvol246-xcheck-results-run1/2.json`, `kfvol246-xcheck-results.json` (= run2); phân tích: `analyze246-results.txt`, `max246-results.txt`, `warmup246-results.txt`; probe: `probe246-6spec.txt`, `probe246-rvk.json`, `probe246-kfvol.json`; watcher: `watch-pan-b.log`, `watch-pan-b2.log`, `watch-pan-b3.log`; `media/`, `out/` (mp4/wav render).
- Workdir postfix: `workspace/goals/capcut-clone-video-editor/hidden_files/round246-p2-postfix/` — `measure246pf-ab-results.json`, `render246pf-duck-results.json`, `render246pf-results.json`, `render246pf-1clip-results.json`, `preview246pf-results.json`, `out/` (flat240/nested240/duck240/oneclip246pf mp4+wav).
- Tham chiếu: `docs/PHASE9_ROUND245_LIMITS.md` (111.389 B / `7fd5fc35`, parent đóng, ĐỢT SẠCH #28, 17 bullet (a)–(q), (q) parent-245 = 25), `docs/PHASE9_ROUND245_P2_LIMITS.md`, `docs/PHASE9_ROUND244_P2_LIMITS.md` (chưa đọc lại — P2 không dùng số P1/P2 cũ làm nguồn quyết ngoài các md5 đối chiếu byte-identical đã ghi rõ).
- Log watcher/unit/tsc/build: `/tmp/round246-p2/unit246.log`, `/tmp/round246-p2/watch-*.log` (watcher log pan-b đã copy vào workdir; các watcher khác không tạo file nào = 0 cờ).

## 9. Phụ lục reboot #203→#204 (23:45:21Z) — ghi theo thông báo điều phối

**Xác minh trực tiếp (23:46:44Z):** `/proc/stat` btime **1796600721**; `boot_id` **27c587da-14c8-4d8a-8c44-e6455b2fd292**; `uptime -s` = **2026-12-06 23:45:21** — KHỚP với driver-246.log của P3 (boot `27c587da-…`). Boot hiện tại vẫn #204 lúc kiểm (00:57:23Z). #203 sống **14.558 s** (1796600721 − 1796586163). Reboot KHÔNG lên kế hoạch, **lần thứ 23 liên tiếp**.

### 9.1 Từng phép đo — xong trước reboot hay chết theo reboot

| Phép đo | Thời gian (giờ tường) | Boot | Kết quả |
|---|---|---|---|
| Render 6-spec (tone/vid đối chiếu) | 23:43:15–23:43:31Z | #203 | **Xong trước reboot** — 6 mp4 byte-identical đợt 242/243/244/245 |
| Pan d (tone/vid/sweep/UI) | 23:44:03–23:45:12Z | #203 | **Xong trước reboot** |
| Pan a attempt 1 | 23:45:21–23:46:05Z | #203→#204 | **CHẾT theo reboot** — JSON dở dang (thiếu sweep+vid, ui rỗng); chạy lại sạch 23:47:11–23:48:19Z trên #204 |
| Pan a attempt 2 (sạch) | 23:47:11–23:48:19Z | #204 | **Xong sau reboot** — đủ 7 case, 5/5 UI |
| Pan c | 23:48:34–23:49:31Z | #204 | **Xong sau reboot** |
| Pan b attempt 1/2/3 | 23:49:41–23:56:28Z | #204 | **Xong sau reboot** — nhưng cả 3 đều lọt cửa DECODE (F-246-P2-1, cross-check) |
| Pan b attempt 4 (sạch) | 00:38:23–00:39:17Z | #204 | **Xong sau reboot** — phán xét |
| Volkey/kfvol/q1/q2/postfix/tsc/build/unit | 00:39:49–00:57:05Z | #204 | **Xong sau reboot** |

### 9.2 Đối chiếu P3

- P3-246 mở DECODE lần đầu 23:49:43.375Z (sau slot (A) 3m52s) — cơ chế (A) ĐẠT (xem §4.2).
- P3 driver-246 chạy trên boot #204 (`27c587da-…`, log 23:53:44Z) — KHỚP boot P2 xác minh trực tiếp.
- Không có cửa DECODE nào straddle reboot đợt này (khác đợt 245).
