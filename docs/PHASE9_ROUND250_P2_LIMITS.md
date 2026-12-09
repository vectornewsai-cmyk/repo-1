# PHASE9_ROUND250_P2_LIMITS.md — P2-250: Tone/volkey/đồng hồ media dưới NGƯỠNG 0,055 dB + xem xét lại tiêu chí W1 0,049 dB (Editing Core)

**Đợt:** 250 = đợt thứ 58 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — P2 đo lại tone/volkey/đồng hồ media dưới ngưỡng tone 0,055 dB + xem xét lại tiêu chí W1 0,049 dB theo bàn giao (m)-249/(k)-249 (F-243-P2-1 đã MỞ LẠI). Mở lượt cron 18:35:51 +07 07/12/2026 (11:35:51Z) trên boot #210; **reboot #209→#210 lúc 11:31:24Z, 4m27s TRƯỚC khi mở đợt, lần thứ 29 liên tiếp** (btime 1796643084, boot_id `04048042-18bf-4493-9ce7-7dbc4b526508` — P2 xác minh trực tiếp qua `/proc/stat` + `uptime -s` + `boot_id`); #209 sống 5.633 s; không mất dữ liệu phán xét nào (reboot xảy ra trước khi P2 chạy phép đo đầu tiên). Hạn nộp sớm ~13:35Z, hạn cứng 14:35:51Z 07/12/2026 (21:35:51 +07).

**Nguồn quyết (parent, §14.2-249 — ĐỌC TRỰC TIẾP):** aggregate-249 124.899 B / `42713c97` (parent đóng, ĐỢT SẠCH #32, (q) parent-249 = 33). Parent (k)-249: tone 0/56 ĐẠT (max 0,045704 dB, chuỗi 3 → 4); vid 0/28 ĐẠT; cửa sổ đầu vid SẠCH 4/4 (đợt thứ 2 liên tiếp); volkey A 8/8 ĐẠT (biên mỏng nhất run 4: 0,016 dB) — F-248-P2-2 KHÔNG lặp lại; đo dày quanh t=1,0 s: lệch là trễ gain preview hằng số ~40–80 ms, KHÔNG phải transient biên keyframe; **volkey B 1/2 — run 2: 0,0885 dB VƯỢT tiêu chí riêng ≤0,049 dB** (W1 R −0,0885 dB; W2–W5 khớp trong 0,003 dB → chỉ transient khởi động) — **F-243-P2-1 MỞ LẠI** (parent QUYẾT: cùng test, cùng tiêu chí — mở lại, không gán F mới); **đồng thời ghi nhận vấn đề tiêu chí: W1 Δ biến thiên tự nhiên 0,002–0,098 dB, tiêu chí 0,049 dB nằm TRONG dải nhiễu** — P2-250 xem xét lại tiêu chí W1 (đề xuất nâng hoặc đổi cách đo; đợt này chưa quyết tiêu chí mới); **BOB FIELD KHI SEEK — NỢ ĐỨNG ĐÃ ĐÓNG** (đợt 249); đồng hồ THEO DÕI (1/3 pass yên 4/4); **GIỮ warmup ≥300**; ngưỡng tone 0,055 dB GIỮ; (A) GIỮ. **KHÔNG dùng MEMORY.md / AGENTS.md / `muse.db` làm nguồn quyết.**

## 0. Verdict: TONE 0/56 ĐẠT — VID 0/28 ĐẠT — CỬA SỔ ĐẦU VID 3/4 (PASS C −0,065944 — CHUỖI 4/4 ĐỨT, PARENT QUYẾT) — VOLKEY A 7/8 (RUN 6 +0,342 dB VƯỢT — F-250-P2-1 ĐỀ XUẤT) — VOLKEY B 3/4 (RUN 4 W1 −0,0622 dB VƯỢT TIÊU CHÍ RIÊNG) — ĐỒNG HỒ ĐẠT (4/4 PASS YÊN 4/4: q7–q10) — TIÊU CHÍ W1 ĐÃ XEM XÉT XONG, ĐỀ XUẤT (d) — (A) KHÔNG ĐẠT (MARKER 11:44:37Z TRONG SLOT) — P2 0 VI PHẠM DECODE/W1

- **TONE: 0/56 ĐẠT — max 0,048364 dB** (pass d chạy lại sạch, stereo-mp3-steps, pan −0,5 L), ngưỡng đứng 0,055 dB. Chuỗi 0/56: 4 → 5.
- **VID: 0/28 ĐẠT — max 0,076874 dB** (pass b, vid-mp4-steps-long, pan −0,5 R), giới hạn 0,12 dB.
- **Cửa sổ đầu vid 3/4:** −0,008432/+0,037571/**−0,065944**/−0,011190 dB (pass c vượt ngưỡng chuỗi ~0,05 dB; xem §3.3 — giá trị nằm giữa hai tiền lệ 247-c −0,062 sạch / 244 max 0,069 đứt, P2 báo cả hai cách đọc, parent quyết chuỗi).
- **VOLKEY CASE A: 7/8 ĐẠT** (max 0,223/0,241/0,150/0,199/0,191/**0,342**/0,096/0,188 dB). **Run 6: [1,2) L +0,342 dB VƯỢT 0,30 dB** — cùng chữ ký F-248-P2-2 (nhiễu gián đoạn tại cửa sổ chuyển keyframe đầu tiên; đo dày §3.5 xác nhận vẫn là trễ gain hằng số, lần này ~92 ms — đuôi cao của phân bố, KHÔNG phải hồi quy bundle: run 3–5/7–8 cùng bundle mới đều ≤0,199 dB). **P2 ĐỀ XUẤT F-250-P2-1 — parent quyết.**
- **VOLKEY CASE B (kfvol237): 3/4 — run 1: 0,0247 dB ĐẠT; run 2: 0,0247 dB ĐẠT; run 3: 0,0463 dB ĐẠT (biên mỏng nhất từ trước đến nay: 0,0027 dB); run 4: 0,0622 dB VƯỢT tiêu chí riêng ≤0,049 dB** (W1 R −0,0622, vượt 0,0132 dB; W2–W5 khớp trong 0,004 dB giữa 4 run → chỉ transient khởi động). Lần vượt thứ 2 kể từ khi F-243-P2-1 mở lại (249 run 2 + 250 run 4); F-243-P2-1 ĐÃ MỞ — không gán F mới cho case B, parent quyết theo đề xuất tiêu chí §3.6.
- **ĐỒNG HỒ MEDIA: ĐẠT — 4/4 pass yên đạt 4/4 case ≥0,90×** (q7 load1 1,94/warmup 360; q8 1,04/360; q9 1,23/349; q10 0,75/360 — đều 4/4). Lần đầu ĐẠT kể từ chuẩn (ii) (249: 1/3 THEO DÕI). q1 load1 yên (0,88) nhưng warmup 279 < 300 nên KHÔNG tính là yên.
- **TIÊU CHÍ W1 — ĐÃ XEM XÉT XONG (xem §3.6):** 22 run P2 (241–250) cho thấy W1 max |Δ| vượt 0,049 dB ở 5/22 run (~23%), 4/10 đợt có ≥1 lần vượt; đuôi W1' [0,4,0,8) ổn định tuyệt đối trên 10 run (max 0,0315 dB, biên dao động 0,007 dB) trong khi đầu [0,2,0,4) mang toàn bộ nhiễu (−0,025…−0,197 dB). **P2 ĐỀ XUẤT (d) ƯU TIÊN: đo W1' = [0,4,0,8), giữ ngưỡng 0,049 dB** — parent quyết ở §14.2-250.
- **(A): cơ chế KHÔNG ĐẠT (P3-250 §14)** — marker DECODE đầu tiên 11:44:37Z, 74 s TRƯỚC khi slot (A) kết thúc 11:45:51Z (chuỗi ĐẠT 12 → ĐỨT). P2 có 6 lần chạy nặng trong slot (render 6-spec + pan b/d/a + pan-c bắt đầu 11:44:25Z); pan-c chạy chồng marker nhưng guarded-write đã chặn ghi file (JSON in stdout, lưu lại sau GO) → P2 0 vi phạm. **(A) GIỮ làm quy tắc đứng** (parent quyết).
- **Gate P2: 0 vi phạm W1, 0 vi phạm DECODE (tự thân).** DECODE chain: 84 → 84 (P2 0 vi phạm; P3 quét S1: 2 file P4; D1: 1 sự kiện mtime T2 — parent phán).
- **Postfix:** mix flat↔nested byte-identical (aligned max 0,0000 dB); ducking ΔM1 −1,2185/−1,2381 dB — identical postfix-241–249; audiomix 6-spec byte-identical postfix-241; 1-clip byte-identical oneclip248pf; preview đa-lá aligned max 0,0145 dB — ĐẠT (≤0,1 dB).
- **Code đợt này: P2 KHÔNG đổi code** (không có fix mới — bob fail-open đợt 249 đã đứng). tsc exit 0; vite build PASS (build ra /tmp, bundle byte-identical `cf6beea0` với build của P1-250); unit test `media.fpsProbe94P2.test.ts` PASS 12/12 FAIL 0.

## 1. Tiến độ sản phẩm (mở đầu theo hướng user 25/11 — Editing Core)

1. **Tiêu chí W1 — ĐÃ XEM XÉT XONG, CÓ ĐỀ XUẤT KÈM BẰNG CHỨNG.** Không còn là "tiêu chí nằm trong dải nhiễu" chung chung: P2 đo 4 run kfvol đợt này + phân tích cửa sổ con trên 10 run (247–250) và chứng minh nhiễu tập trung 100% ở 0,2 s đầu của W1 (ramp khởi động engine), còn đuôi W1 [0,4,0,8) ổn định tuyệt đối (max 0,0315 dB). Đề xuất (d) đổi cửa sổ đo sang [0,4,0,8) giữ nguyên ngưỡng 0,049 dB — vừa giữ độ nhạy với hồi quy thật, vừa hết báo động giả (4/10 đợt vừa qua có ≥1 lần vượt).
2. **Volkey A — nhiễu gián đoạn TÁI DIỄN (run 6 +0,342 dB).** Đây là lần thứ 3 trong 4 đợt gần nhất case A có run vượt (248: 2/4; 249: 0/8; 250: 1/8). Đo dày 8 run xác nhận cùng một cơ chế trễ gain hằng số (lệch lớn dần về cuối [1,2), không tập trung sau biên t=1,0) — run 6 chỉ là đuôi cao của phân bố trễ (~92 ms so với 26–65 ms thường lệ). Sản phẩm không hồi quy; nợ đo vẫn là giảm trễ preview (analyser buffer/rAF) hoặc nới ngưỡng case A theo phân bố thực đo.
3. **Đồng hồ media — ĐẠT LẦN ĐẦU theo chuẩn (ii).** Sau 3 đợt THEO DÕI liên tiếp (247: 1/2; 248: 1/2; 249: 1/3), đợt này 4/4 pass yên đều 4/4 (q7–q10, load1 0,75–1,94 sau khi D1 đóng, tải đã hạ). Đồng hồ chậm ở đầu đợt (pass a–d 0/4, q1–q2 0/4 dưới tải song song) là tải, không phải engine — cùng kết luận các đợt trước.
4. **Tone/vid thường lệ giữ vững:** tone 0/56 đợt thứ 5 liên tiếp (max 0,048364 dB, tệ hơn 249 chỉ 0,0027 dB); vid 0/28 (max 0,076874 dB). Điểm trừ duy nhất: cửa sổ đầu vid pass c −0,065944 dB làm đứt chuỗi 4/4 (249: 2 đợt liên tiếp sạch).
5. **Không có fix code mới đợt này** — P2 chỉ đo + xác minh; bob fail-open đợt 249 vẫn đứng (không tái kiểm vì không đổi code liên quan).

## 2. Bối cảnh + baseline (đối chiếu aggregate-249)

- 8 file nguồn P2 theo dõi KHÔNG ĐỔI lúc baseline 11:40:21Z (`audio.ts` e7031114, `keyframes.ts` 7bc234c2, `render.js` fac778ec, `audiomix.js` 77141c00, `store.ts` 9be646e9, `audioEngine.ts` fb510482, `nestedPreview.ts` 43d6930f, `nestUtils.ts` b5d264f4 — khớp 249; lưu ý đường dẫn đã dời so với LIMITS cũ: `audio.ts`/`keyframes.ts` nay ở `packages/video-spec/src/`, `audioEngine.ts`/`nestedPreview.ts` ở `apps/web/src/lib/`, `nestUtils.ts` ở `apps/web/src/components/nested/`). `media.ts` c6c98150 (gồm fix bob fail-open đợt 249). Dist lúc baseline: `index-BCun97FM.js` 5ff27a83 (1.800.423 B, build P2-249 10:10:28Z).
- **Thay đổi bundle trong đợt (thuộc luồng khác):** dist đổi `BCun97FM` → `B76dzOzd.js` (cf6beea0, 1.804.705 B) giữa volkey run 2 (12:29:14Z, còn BCun97FM) và run 3 (12:31:20Z, đã là B76dzOzd). File `B76dzOzd.js` hiện tại có birth/mtime 12:50:03Z — build lại byte-identical lần 2 (md5 cf6beea0 không đổi qua cả hai lần build; lần 1 ~12:31Z sau khi P1-250 sửa `preview.tsx` + `stabilizePreview.ts` 12:28:46Z theo P3-250 §13.1). `BCun97FM.js` đã bị xóa khỏi dist khi build mới (vite clean) — nhưng các JSON run 1–2 + pan a/b/c/d vẫn ghi md5 5ff27a83 làm bằng chứng bundle lúc đo. P2 xác minh lại 8 file nguồn KHÔNG ĐỔI sau khi đổi bundle (12:43Z) — bundle mới chứa thay đổi của luồng khác (chủ đề đợt 250: sửa nhãn frameIdx theo rVFC + delay preview theo quyết (k)-249; P2 không suy đoán chủ sở hữu bản build). P2 build thử vite ra /tmp 12:58:56Z cho bundle **byte-identical cf6beea0** — source hiện tại khớp đúng dist đang chạy, không drift.
- **Mọi phép đo theo bundle (JSON ghi `bundleName`/`bundleMd5` từng run):** render 6-spec + pan a/b/c/d (c chạy lại sạch) chạy trên BCun97FM; volkey run 1–2 trên BCun97FM, run 3–8 trên B76dzOzd; kfvol 4 run + q1–q10 + preview postfix trên B76dzOzd; render rvk/kfvol chạy trên BCun97FM (12:26:44–12:26:58Z, trước khi dist đổi). KHÔNG phép đo phán xét nào chạy trên 2 bundle khác nhau trong cùng một bảng so sánh (trừ volkey A: run 1–2 trên bundle cũ, run 3–8 trên bundle mới — run 1–2 nằm trong cùng phân bố với run 3–8 trừ run 6 vượt, xem §3.4).
- Media khớp 249 (md5): `volkey250-gains.json` byte-identical 249 (`54ae96fb…`); `rvk250.wav` md5 `e332aa90` (byte-identical rvk242–249); `kfvol237.wav` md5 `ded03b96` (byte-identical P1-237).

## 3. Đo lường

### 3.1 Render 6-spec (đối chiếu byte-identical)

`render250.mjs` chạy 11:40:37–11:41:13Z (boot #210, bundle BCun97FM). ffprobe `probe250-6spec.txt`: start_time = 0,0 cho cả 6 mp4. Cả 6 mp4 **md5 byte-identical 249** (pm1 0c5bc256, pm0.5 5f97ac06, p0 34f3d604, p0.5 a6c9a27c, p1 737405b3, vid-p−0,5 43665a55 — khớp từng file). `render.js` fac778ec không đổi, không có drift.

### 3.2 Tone — 0/56 ĐẠT (max 0,048364 dB)

Pan a/b/c/d (c = chạy lại sạch sau GO, xem §3.9) — `pan250.mjs`, warm-up chuẩn, UI 5/5 cả 4 pass (trackPan50=0,5, quay lại 0). Sweep: 0 dropout THỰC cả 4 pass (a/b có 1 dropout thô đếm cả cửa sổ đầu — như các đợt trước, không phải thật). Loop-wrap 0 cả 4 pass × 4 case. Input giống 249: wav/mp3 L/R 0,0442 (−27,09 dBFS); vid L 0,0441/R 0,0442.

| pass | thời gian (Z) | bundle | warmup | tone max ngoài cửa sổ đầu | vid max ngoài cửa sổ đầu |
|---|---|---|---|---|---|
| b | 11:41:22–11:42:27 | BCun97FM | 235 | 0,044698 dB (wav −0,5 R) | **0,076874 dB** (−0,5 R) |
| d | 11:42:33–11:43:28 | BCun97FM | 349 | **0,048364 dB** (mp3 −0,5 L) | 0,027765 dB (+0,0 R) |
| a | 11:43:32–11:44:21 | BCun97FM | 300 | 0,045044 dB (mp3 −0,5 L) | 0,038410 dB (+0,5 L) |
| c (chạy lại) | 12:25:51–12:26:40 | BCun97FM | 335 | 0,047841 dB (wav −0,5 R) | 0,060417 dB (−0,5 L) |

**TONE: max CHÍNH XÁC 0,048364 dB — 0/56 ô vượt 0,055 dB** (top 5: d mp3 −0,5 L +0,048364; c wav −0,5 R +0,047841; c mp3 −0,5 L +0,046537; c mp3 −0,5 R +0,046159; a mp3 −0,5 L +0,045044 — toàn bộ top 5 đều là pan −0,5, như 248/249). **VID: max 0,076874 dB — 0/28 ô vượt 0,12 dB** (top 5: b −0,5 R −0,076874; c −0,5 L −0,060417; b −0,5 L −0,046236; c −0,5 R −0,038662; a +0,5 L −0,038410). Chi tiết đầy đủ: `analyze250-results.txt` + `max250-results.txt`.

Đối chiếu 249: tone max 0,045704 dB → 250: 0,048364 dB (tệ hơn 0,0027 dB, biên còn 0,0066 dB); vid max 249: 0,069843 dB → 250: 0,076874 dB (tệ hơn 0,0070 dB, vẫn dưới 0,12 dB với biên 0,043 dB). Chuỗi 0/56: 4 → 5.

### 3.3 Cửa sổ đầu (warm-up chuẩn)

| pass | wav L | mp3 L | vid L |
|---|---|---|---|
| a | +0,020425 | +0,023002 | −0,008432 |
| b | +0,015049 | +0,019059 | +0,037571 |
| c (chạy lại) | +0,020562 | +0,021871 | **−0,065944** |
| d | +0,018599 | +0,018473 | −0,011190 |

Vid cửa sổ đầu max |Δ| = 0,065944 dB (pass c) — **3/4 sạch theo ngưỡng chuỗi ~0,05 dB** (249: 4/4 sạch đợt thứ 2 liên tiếp → **chuỗi 4/4 ĐỨT ở đợt này nếu lấy ngưỡng ~0,05 dB**). NHƯNG giá trị này nằm giữa hai tiền lệ: 247 pass c −0,062 dB được tính SẠCH (đợt 247: "3/4 sạch — đứt ở pass d −0,555 dB"), trong khi 244 max 0,069 dB bị tính ĐỨT — ngưỡng thực tế nằm trong khoảng (0,062, 0,069]; pass c đợt này 0,065944 dB nằm đúng trong khoảng mơ hồ đó. **P2 báo cả hai cách đọc, KHÔNG tự phán chuỗi — parent quyết ở §14.2:** (i) theo ngưỡng ~0,05 dB (P2-249, parent đã chấp nhận ở (b)-249): 3/4, chuỗi ĐỨT; (ii) theo ngưỡng 0,069 dB (tiền lệ 244): 4/4, chuỗi GIỮ (đợt thứ 3 liên tiếp). Dù cách nào, cả 4 pass đều xa dưới giới hạn vid 0,12 dB và cửa sổ đầu loại khỏi max phán xét theo (k)-229 — verdict tone/vid không đổi. Wav max 0,020562 dB; mp3 max 0,023002 dB — đều dưới ngưỡng tone 0,055 dB. Pass c tainted (chạy chồng marker DECODE) cho vid +0,011762 dB — chỉ ghi tham chiếu, không tính (đã chạy lại sạch: −0,065944 dB). Chi tiết: `warmup250-results.txt`.

### 3.4 Volkey case A — 7/8 ĐẠT (run 6 VƯỢT — F-250-P2-1 đề xuất)

Render `rvk250` (12:26:44–12:26:52Z, bundle BCun97FM): wav md5 `e332aa90` — byte-identical rvk242–249; start_time 0,0 (`probe250-rvk-kfvol.txt`). Gains kỳ vọng từ `computeClipGain` thật → 801 điểm, byte-identical 245/246/247/248/249 (md5 gains.json `54ae96fb…`). Cửa sổ render các run byte-identical 249: [0] −28,67/−28,66; [1] −33,73/−33,60; [2] −34,30/−34,31; [3] −28,99/−29,00; [4] −28,14/−28,13; [5] −30,97/−30,97; [6]/[7] −33,12/−33,12.

| run | thời gian (Z) | bundle | warmup | frames | wall | ctMax | ct 7,0 @wall | clock | max ngoài [0,1) | verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 12:27:06–12:28:36 | BCun97FM | 205 | 3.580 | 90,05 s | 7,98 | 12,50 s | 0,560× | **0,223 dB** ([1,2) L +0,223) | **ĐẠT** |
| 2 | 12:29:14–12:30:44 | BCun97FM | 211 | 3.403 | 90,09 s | 7,98 | 12,50 s | 0,560× | **0,241 dB** ([2,3) L −0,241) | **ĐẠT** |
| 3 | 12:31:20–12:32:50 | B76dzOzd | 203 | 3.874 | 90,08 s | 7,98 | 12,70 s | 0,551× | **0,150 dB** ([4,5) L +0,150) | **ĐẠT** |
| 4 | 12:33:24–12:34:54 | B76dzOzd | 262 | 3.476 | 90,03 s | 7,98 | 11,28 s | 0,620× | **0,199 dB** ([1,2) L +0,199) | **ĐẠT** |
| 5 | 12:35:21–12:36:51 | B76dzOzd | 348 | 5.134 | 90,05 s | 7,98 | 7,09 s | 0,987× | **0,191 dB** ([2,3) L −0,191) | **ĐẠT** |
| 6 | 12:37:13–12:38:43 | B76dzOzd | 271 | 4.562 | 90,03 s | 7,98 | 11,40 s | 0,614× | **0,342 dB** ([1,2) L +0,342) | **VƯỢT 0,30 dB** |
| 7 | 12:39:07–12:40:37 | B76dzOzd | 331 | 4.721 | 90,04 s | 7,98 | 7,82 s | 0,895× | **0,096 dB** ([1,2) R −0,096) | **ĐẠT** |
| 8 | 12:41:01–12:42:31 | B76dzOzd | 263 | 4.114 | 90,03 s | 7,98 | 8,48 s | 0,825× | **0,188 dB** ([2,3) L −0,188) | **ĐẠT** |

Bảng Δ chi tiết 8 run (preview − render, dB; L/R):

| cửa sổ | run 1 | run 2 | run 3 | run 4 | run 5 | run 6 | run 7 | run 8 |
|---|---|---|---|---|---|---|---|---|
| [0,1) (loại) | −0,966/−0,975 | −0,886/−0,898 | −0,699/−0,705 | −0,784/−0,788 | −0,898/−0,907 | −0,619/−0,631 | −0,908/−0,913 | −0,908/−0,920 |
| [1,2) | +0,223/+0,084 | +0,093/−0,043 | +0,064/−0,078 | +0,199/+0,061 | +0,176/+0,039 | **+0,342**/+0,205 | +0,039/−0,096 | +0,021/−0,112 |
| [2,3) | −0,153/−0,146 | −0,241/−0,237 | −0,124/−0,115 | −0,055/−0,045 | −0,191/−0,183 | −0,182/−0,172 | −0,055/−0,046 | −0,188/−0,177 |
| [3,4) | −0,087/−0,081 | −0,048/−0,039 | −0,131/−0,125 | −0,076/−0,072 | −0,102/−0,092 | −0,172/−0,165 | −0,047/−0,037 | −0,120/−0,110 |
| [4,5) | +0,052/+0,038 | +0,100/+0,087 | +0,150/+0,139 | +0,001/−0,014 | +0,057/+0,042 | +0,095/+0,080 | +0,027/+0,012 | +0,034/+0,022 |
| [5,6) | +0,093/+0,091 | +0,108/+0,111 | +0,061/+0,062 | +0,116/+0,120 | +0,064/+0,065 | +0,095/+0,093 | +0,054/+0,055 | +0,079/+0,078 |
| [6,7) | +0,024/+0,026 | +0,018/+0,019 | +0,020/+0,019 | +0,028/+0,028 | +0,019/+0,017 | +0,018/+0,022 | +0,018/+0,019 | +0,021/+0,021 |
| [7,8) | −0,083/−0,083 | −0,157/−0,154 | −0,113/−0,113 | −0,085/−0,085 | −0,079/−0,079 | −0,138/−0,138 | −0,076/−0,071 | −0,091/−0,094 |

**Kết luận case A (8 run):** [1,2) L dương 6/8 run (+0,021…+0,342 dB) — lệch có hệ thống như 249; run 7 là run sạch nhất kể từ khi đo 8 run (max 0,096 dB). Lịch sử case A: 248: 2/4 vượt (F-248-P2-2); 249: 0/8 vượt (max 0,284 dB); **250: 1/8 vượt (run 6: 0,342 dB, vượt 0,042 dB)** — nhiễu gián đoạn TÁI DIỄN sau 1 đợt sạch. **KHÔNG phải hồi quy bundle:** run 6 chạy trên B76dzOzd nhưng run 3–5/7–8 cùng bundle đều ≤0,199 dB; run 1–2 trên bundle cũ 0,223/0,241 dB — không có bước nhảy theo bundle. **P2 ĐỀ XUẤT F-250-P2-1 — parent quyết** (cùng chữ ký F-248-P2-2: nhiễu có hệ thống gián đoạn tại cửa sổ chuyển keyframe đầu tiên).

### 3.5 Đo dày quanh biên t=1,0 s trong [1,2) — run 6 vẫn là trễ hằng số, không phải transient biên

`volkey250-dense.py` (8 run; bin 50 ms đầu cửa sổ, rồi 100/300/500 ms; `volkey250-dense.txt`):

| bin | ΔL run 1–8 (dB) | ΔR run 1–8 (dB) | nhận xét |
|---|---|---|---|
| [0,9,1,0) | +0,03…+0,08 | +0,08…+0,13 | trước biên, đã dương nhẹ |
| [1,0,1,05) | +0,06…+0,13 | +0,16…+0,23 | NGAY SAU BIÊN — KHÔNG phải lớn nhất |
| [1,05,1,1) | +0,01…+0,08 | +0,23…+0,30 | R lớn, L ~0 |
| [1,1,1,2) | +0,16…+0,26 | +0,06…+0,18 | |
| [1,2,1,5) | +0,09…+0,22 | −0,33…−0,19 | R âm (artifact render như 249 §3.5) |
| [1,5,2,0) | +0,17…+0,35 | +0,17…+0,35 | LỚN NHẤT — cuối cửa sổ (run 6: +0,353/+0,349) |

**Giả thuyết "transient ngay sau biên t=1,0" BỊ BÁC lần nữa:** bin [1,0,1,05) KHÔNG phải lớn nhất trong bất kỳ run nào — kể cả run 6 (bin lớn nhất của run 6 là [1,5,2,0) +0,353 dB). Lệch lan đều khắp [1,2) và LỚN DẦN về cuối cửa sổ — chữ ký trễ thời gian hằng số (xem §3.5-249). Ước lượng trễ từ độ dốc dB của ramp (3,70 dB/s như 249): run 1 ~60 ms, run 2 ~65 ms, run 3 ~41 ms, run 4 ~54 ms, run 5 ~52 ms, run 6 **~92 ms**, run 7 ~26 ms, run 8 ~51 ms — **run 6 là đuôi cao của phân bố trễ (~92 ms so với 26–65 ms thường lệ)**, khớp bộ đệm analyser (42,7 ms) + lịch rAF + tải từng lúc. Đây là trễ của CHUỖI ĐO, không phải lỗi gain của sản phẩm: render đúng, preview đúng, chỉ thời điểm gán mẫu lệch nhau.

### 3.6 Volkey case B (kfvol237, P1-237) + XEM XÉT LẠI TIÊU CHÍ W1 0,049 dB

Render `kfvol237` (12:26:52–12:26:58Z, bundle BCun97FM): wav md5 `ded03b96` — byte-identical P1-237/242–249; start_time 0,0. Preview `kfvol250-xcheck.mjs` (4 run — run 1–2 chuẩn + run 3–4 bổ sung cho xem xét tiêu chí, tất cả trên bundle B76dzOzd).

| run | thời gian (Z) | bundle | warmup | frames | wall | endCt | ct 7,0 @wall | clock | max \|Δ\| | W1 | verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 12:44:04–12:44:28 | B76dzOzd | 366 | 499 | 14,50 s | 7,94 | 12,84 s | 0,545× | **0,0247 dB** | +0,0185/−0,0108 | **ĐẠT (tiêu chí riêng)** |
| 2 | 12:44:46–12:44:55 | B76dzOzd | 377 | 483 | 8,90 s | 7,94 | 7,96 s | 0,880× | **0,0247 dB** | +0,0121/−0,0141 | **ĐẠT (tiêu chí riêng)** |
| 3 | 12:45:16–12:45:24 | B76dzOzd | 362 | 473 | 7,88 s | 7,92 | 6,98 s | 1,002× | **0,0463 dB** | −0,0190/−0,0463 | **ĐẠT (biên 0,0027 dB)** |
| 4 | 12:45:44–12:45:55 | B76dzOzd | 366 | 500 | 11,09 s | 7,92 | 9,82 s | 0,713× | **0,0622 dB** | −0,0337/**−0,0622** | **VƯỢT tiêu chí riêng 0,0132 dB** |

Bảng Δ chi tiết (L/R, dB):

| cửa sổ | run 1 | run 2 | run 3 | run 4 |
|---|---|---|---|---|
| W1 [0,2,0,8) | +0,0185/−0,0108 | +0,0121/−0,0141 | −0,0190/−0,0463 | −0,0337/**−0,0622** |
| W2 [1,7,2,3) | +0,0247/+0,0126 | +0,0247/+0,0099 | +0,0256/+0,0090 | +0,0227/+0,0080 |
| W3 [3,2,3,8) | +0,0011/+0,0051 | +0,0006/+0,0004 | −0,0004/+0,0022 | +0,0016/+0,0019 |
| W4 [4,7,5,3) | +0,0076/+0,0024 | +0,0066/+0,0076 | +0,0071/+0,0021 | +0,0058/+0,0006 |
| W5 [6,2,7,8) | +0,0045/+0,0015 | +0,0053/+0,0025 | +0,0044/+0,0034 | +0,0063/+0,0018 |
| R1 (chẩn đoán) | +0,3931/+0,1981 | +0,2989/+0,1056 | +0,3615/+0,1594 | +0,3771/+0,1698 |

**Phân tích run 4:** CHỈ W1 lệch (W2–W5 khớp nhau trong 0,004 dB giữa 4 run) → transient KHỞI ĐỘNG, không phải hồi quy bundle (cả 4 run cùng bundle B76dzOzd; run 1–2 ĐẠT với biên lớn). Clock KHÔNG dự báo W1 Δ: run 1 clock 0,545× (chậm nhất) nhưng W1 sạch nhất (0,0185 dB); run 3 clock 1,002× (nhanh nhất) W1 0,0463 dB sát ngưỡng; run 4 clock 0,713× W1 vượt. **Lần vượt thứ 2 kể từ khi F-243-P2-1 mở lại** (249 run 2: 0,0885 dB; 250 run 4: 0,0622 dB) — F-243-P2-1 ĐÃ MỞ, không gán F mới cho case B.

**XEM XÉT LẠI TIÊU CHÍ W1 0,049 dB — bằng chứng đo (bàn giao (k)-249):**

1. **Lịch sử W1 max |Δ| (P2, 2 run chuẩn/đợt; 250 đo thêm 2 run):** 241: 0,051/0,064 (cả 2 vượt); 242: ≤0,0273/≤0,0242; 243: 0,0178/0,0653; 244: 0,0307/0,0194; 245: 0,0265/0,0192; 246: 0,0170/0,0433; 247: 0,0305/0,0406; 248: 0,0252/0,0445; 249: 0,0421/0,0885; 250: 0,0185/0,0141/0,0463/0,0622. **Tổng 22 run: 5 lần vượt 0,049 dB (22,7%)** — 241×2, 243r2, 249r2, 250r4; **4/10 đợt có ≥1 lần vượt** (241, 243, 249, 250). Với 2 run/đợt, xác suất ≥1 lần vượt mỗi đợt ≈ 40% nếu coi các run độc lập — tiêu chí 0,049 dB nằm ở ~phân vị 77 của phân bố W1, tức cứ ~3 đợt lại báo động giả 1 lần. P1 tự đo W1 còn dao động rộng hơn: postfix dR=−0,0983; confirm dR=−0,0016 (cùng một W1, chênh 0,097 dB).
2. **Phân tích cửa sổ con W1 (10 run: 247r1/r2, 248r1/r2, 249r1/r2, 250r1–r4 — cùng render `kfvol237.wav`):**

| đoạn | 247r1 | 247r2 | 248r1 | 248r2 | 249r1 | 249r2 | 250r1 | 250r2 | 250r3 | 250r4 |
|---|---|---|---|---|---|---|---|---|---|---|
| [0,2,0,4) dR | −0,0505 | −0,0690 | −0,0222 | −0,0799 | −0,0752 | −0,1872 | +0,0154 | +0,0068 | −0,0811 | −0,1485 |
| [0,4,0,8) dR | −0,0245 | −0,0235 | −0,0267 | −0,0272 | −0,0260 | −0,0315 | −0,0255 | −0,0250 | −0,0293 | −0,0277 |
| [0,2,0,8) dR | −0,0305 | −0,0406 | −0,0252 | −0,0445 | −0,0421 | −0,0885 | −0,0108 | −0,0141 | −0,0463 | −0,0622 |

Đuôi W1 [0,4,0,8) ổn định tuyệt đối: dL +0,016…+0,019, dR −0,024…−0,032 trên cả 10 run (biên dao động chỉ 0,007 dB; max |Δ| = 0,0315 dB); toàn bộ nhiễu nằm ở đầu [0,2,0,4) (dR −0,025…−0,197 dB, luôn âm — ramp khởi động engine: 10 mẫu đầu leo mức chậm, run chậm hơn thì Δ âm lớn hơn). W2–W5 cũng ổn định tuyệt đối (khớp trong 0,004 dB giữa các run) — sản phẩm không có vấn đề gì ở các cửa sổ sau.
3. **Đề xuất (P2, parent quyết ở §14.2-250 — đợt này CHƯA quyết tiêu chí mới):**
   - **(d) ƯU TIÊN — đo W1' = [0,4,0,8), giữ ngưỡng 0,049 dB.** Bằng chứng mạnh nhất: W1' max 0,0315 dB trên 10 run (biên 0,0175 dB); vẫn bắt hồi quy thật vì W1' đo đúng gain keyframe sau khi engine đã lên mức; loại đúng phần ramp khởi động gây nhiễu. Chi phí: sửa 1 dòng cửa sổ trong script kfvol + ghi chú vào LIMITS mẫu.
   - (a) Nới ngưỡng W1 lên 0,10 dB (≈ max quan sát 0,0983 của P1 + biên — giữ nguyên cửa sổ đo). Đơn giản nhưng giữ lại nhiễu khởi động trong phép đo, biên mỏng nếu tải xấu hơn.
   - (b) Loại W1 khỏi tiêu chí riêng, chỉ phán W2–W5 + giữ giới hạn đứng 0,30 dB cho mọi cửa sổ (W2–W5 max 0,0256 dB trên 10 run — biên rất lớn). Mất khả năng phát hiện hồi quy ở đúng cửa sổ đầu.
   - (c) Giữ 0,049 dB nhưng phán trên cả 2 run (chỉ ghi F khi CẢ 2 run vượt — 241 vẫn fail, 243/249/250 pass). Giảm báo động giả nhưng vẫn giữ phép đo nhiễu; cần 2 run chuẩn mỗi đợt (đã có).

### 3.7 Đồng hồ media — ĐẠT (4/4 pass yên 4/4)

Chuẩn (ii): yên = load1 ≤ 3,0 lúc bắt đầu VÀ warmup frames ≥ 300/6 s (load1 đo bằng `/proc/loadavg` ngay trước khi chạy). ĐẠT = cả 2 pass yên đều 4/4 case ≥0,90×; 1/2 pass yên đạt → THEO DÕI.

| pass | bundle | load1 trước | warmup | wav | mp3 | sweep | vid | verdict |
|---|---|---|---|---|---|---|---|---|
| a | BCun97FM | — | 300 | 0,50× | 0,74× | 0,76× | 0,62× | context — 0/4 |
| b | BCun97FM | — | 235 | 0,54× | 0,68× | 0,58× | 0,58× | context — 0/4 |
| c (chạy lại) | BCun97FM | — | 335 | 0,74× | 0,70× | 0,70× | 0,71× | context — 0/4 |
| d | BCun97FM | — | 349 | 0,86× | 0,69× | 0,62× | 0,67× | context — 0/4 |
| q1 | B76dzOzd | **0,88** | 279 | 0,73× | 0,76× | 0,72× | 0,73× | KHÔNG yên (warmup < 300) — 0/4, không tính |
| q2 | B76dzOzd | 5,70 | 281 | 0,64× | 0,55× | 0,51× | 0,59× | KHÔNG yên — 0/4, không tính |
| q3 | B76dzOzd | 10,30 | 349 | 1,00× | 0,90× | 0,73× | 0,67× | KHÔNG yên — 1/4, không tính |
| q4 | B76dzOzd | 8,48 | 338 | 0,78× | 0,92× | 0,99× | 0,99× | KHÔNG yên — 3/4, không tính |
| q5 | B76dzOzd | 5,23 | 354 | 0,93× | 1,00× | 1,00× | 1,00× | KHÔNG yên — 4/4, không tính |
| q6 | B76dzOzd | 3,19 | 358 | 1,00× | 1,00× | 1,00× | 0,96× | KHÔNG yên — 4/4, không tính |
| q7 | B76dzOzd | **1,94** | **360** | **1,00×** | **0,99×** | **1,00×** | **1,00×** | **YÊN — 4/4 ĐẠT** |
| q8 | B76dzOzd | **1,04** | **360** | **0,97×** | **1,00×** | **0,99×** | **1,00×** | **YÊN — 4/4 ĐẠT** |
| q9 | B76dzOzd | **1,23** | **349** | **1,00×** | **1,01×** | **1,00×** | **0,99×** | **YÊN — 4/4 ĐẠT** |
| q10 | B76dzOzd | **0,75** | **360** | **1,01×** | **1,00×** | **0,99×** | **1,00×** | **YÊN — 4/4 ĐẠT** |

**Verdict đồng hồ đợt 250 = ĐẠT (4/4 pass yên đạt 4/4):** q7–q10 yên 4/4. P2 chạy thêm q8–q10 (ngoài 7 pass chuẩn) vì sau q1–q7 chỉ có 1 pass yên (q7) — không đủ 2 pass yên để phán theo chuẩn (ii); cả 3 pass bổ sung đều yên 4/4 (load1 0,75–1,23, sau khi D1 đóng và tải đã hạ). **Lần đầu ĐẠT kể từ chuẩn (ii)** (247: 1/2; 248: 1/2; 249: 1/3 — đều THEO DÕI). **Warmup ≥300 KHÔNG đảm bảo 4/4** (q1 warmup 279 → 0/4; q2 warmup 281 → 0/4 — nhưng cả hai đều KHÔNG yên vì load1/warmup; q3 warmup 349 → 1/4 dưới load1 10,30). **Load1 cao KHÔNG dự báo đồng hồ tệ:** q5 load1 5,23 → 4/4; q6 load1 3,19 → 4/4 — trong khi q1 load1 0,88 (yên) chỉ 0/4. Chậm không đều theo tải từng lúc, không tương quan chặt với load1 — cùng kết luận 248/249. Chi tiết ctMax/totalMs/frames: `clock250-results.txt`. Đồng hồ volkey/kfvol (ct 7,0 @wall): volkey 0,560/0,560/0,551/0,620/0,987/0,614/0,895/0,825× (249: 0,668/0,678/0,822/0,831/0,871/1,001/1,003/0,724× — đợt này CHẬM HƠN, 1 run đạt ~0,99×); kfvol run 1 0,545× / run 2 0,880× / run 3 1,002× / run 4 0,713× (249: 0,907/0,852×).

### 3.8 Đo lại kiểu postfix — PARITY 0,0145 dB ĐẠT

Workdir `round250-p2-postfix/` (copy postfix-249, rename 249pf→250pf). Mix flat240/nested240 (`render250pf-mix.mjs`, 12:56:19–12:56:44Z), ducking (`render250pf-duck.mjs`, 12:56:50–12:56:53Z), audiomix 6-spec (`render250pf.mjs`, 12:56:59–12:57:05Z), 1-clip R-240-1 (`render250pf-1clip.mjs`, 12:57:06–12:57:12Z), preview đa-lá (`preview250pf.mjs`, 12:57:22–12:57:57Z, warmup 333 frame, bundle B76dzOzd). **Sự cố setup (đã khắc phục trong đợt):** lần chạy mix đầu FAIL render flat240 (status=2) vì `rm -rf out` lúc setup đã xóa thư mục `out/` mà `renderSpec` không tự tạo lại — P2 tạo lại `mkdir -p out` rồi chạy lại sạch (12:56:19Z). Không ảnh hưởng số đo nào (chưa có render nào thành công trước đó).

- **Mix flat↔nested: byte-identical** (wav md5 `9247185e`, mp4 `6318429b`; biến thể s: wav `63f9fad3`, mp4 `999499c0` — flat = nested cả hai); aligned max **0,0000 dB** cả 3 cửa sổ (W1/W2/W3 dL=dR=0); PSNR inf (identical). start_time 0,978 cả hai (probe, không hardcode).
- **Ducking: ΔM1 −1,2185/−1,2381 dB — identical postfix-241/242/243/244/245/246/247/248/249.** M0 −27,092/−27,139 (music alone = input −27,095 ✓); M1 duck −25,297/−25,320 vs off −24,079/−24,082. start_time 0,0 cả hai.
- **Audiomix 6-spec: cả 6 wav byte-identical postfix-241** (md5: pm1 921be1f1, pm0.5 02f78807, p0 450a043c, p0.5 42f8927e, p1 c9943822, vid-p−0,5 d646d1db5); start_time 0,0 cả 6.
- **1-clip R-240-1:** wav md5 `1b0e264c` — byte-identical oneclip248pf; timing đúng.
- **Preview đa-lá: aligned max |Δ| = 0,0145 dB — ĐẠT (≤0,1 dB)**, tái hiện postfix-241 (0,0138 dB), 242 (0,0128 dB), 243 (0,0120 dB), 244 (0,0148 dB), 245 (0,0130 dB), 246 (0,0140 dB), 247 (0,0126 dB), 248 (0,0139 dB), 249 (0,0157 dB). Per-window aligned: W1 +0,0089/−0,0095; W2 +0,0055/+0,0091; W3 +0,0145/+0,0110. Misaligned max 2,9171 dB (cùng cơ chế lệch cửa sổ).

### 3.9 Pan-c tainted + chạy lại sạch + (A)

**Pan-c tainted (cross-check):** pass c bắt đầu 11:44:25Z (trong slot (A), gate CLEAR lúc bắt đầu); marker DECODE-MEASURING lên **11:44:37.524Z** giữa run (P3-250 §13.1: S1 11:44:37–11:47:43Z); watcher bắt cờ đầu tiên 11:44:38.824Z; `pan250c-results.json` **KHÔNG GHI** — guarded-write (`saveJsonGuarded`) in JSON ra stdout thay cho ghi file (11:45:13.938Z); P2 lưu stdout thành `pan250c-results-crosscheck.json` (md5 `1b9eac12`, ghi sau GO 12:25:49Z). Pass c tainted: tone max 0,046 dB (ngoài cửa sổ đầu; 0,054 dB gồm cửa sổ đầu — mp3 −1,0 L −0,053516 dB) / vid max 0,051 dB — chỉ tham chiếu, không phán xét. **Đây là lần đầu guarded-write cứu P2 khỏi vi phạm DECODE** (249: F-249-P2-1 vì ghi lọt cửa; 250: 0 vi phạm — cùng lỗ hổng, đã vá hiệu quả). **Chạy lại sạch sau GO 12:24:59Z: 12:25:51–12:26:40Z, PASS 5/5** (tone 0,047841 / vid 0,060417 dB — dùng cho verdict).

**(A) — cơ chế KHÔNG ĐẠT (P3-250 §14), GIỮ làm quy tắc đứng:** slot (A) 11:35:51–11:45:51Z: P2 có 6 lần chạy nặng trong slot (render 6-spec + pan b/d/a + pan-c bắt đầu); marker DECODE đầu tiên của P3 11:44:37Z — **74 s TRƯỚC khi slot kết thúc** (mẫu 249: 14 s sau slot). Cơ chế KHÔNG ĐẠT lần đầu sau chuỗi ĐẠT 12 (P3 §14 xác nhận). Đồng hồ ĐẠT → (A) không đủ cả hai tiêu chí (cơ chế KHÔNG ĐẠT + đồng hồ ĐẠT); **(A) GIỮ làm quy tắc đứng** (parent quyết — P2 chỉ ghi nhận, không đề xuất bỏ).

## 4. Đồng hồ — chi tiết ctMax / totalMs / frames (xem `clock250-results.txt`)

a wav 3,00/5,99/210; mp3 4,42/6,00/295; sweep 5,55/7,31/363; vid 3,13/5,00/209. b wav 3,26/5,99/225; mp3 4,09/6,00/276; sweep 4,25/7,30/295; vid 2,92/5,00/202. c wav 4,44/5,99/292; mp3 4,21/6,05/288; sweep 5,19/7,37/348; vid 3,55/5,00/234. d wav 5,21/6,06/324; mp3 4,11/5,99/270; sweep 4,54/7,33/307; vid 3,36/5,00/217. q1 wav 4,40/5,99/286; mp3 4,55/6,00/282; sweep 5,25/7,31/336; vid 3,65/5,00/220. q2 wav 3,82/6,00/216; mp3 3,29/6,00/195; sweep 3,73/7,31/236; vid 2,94/5,01/182. q3 wav 6,00/5,98/357; mp3 5,34/5,96/332; sweep 5,34/7,31/330; vid 3,32/4,99/211. q4 wav 4,68/5,99/278; mp3 5,54/5,99/332; sweep 7,21/7,31/436; vid 4,95/4,99/298. q5 wav 5,60/5,99/337; mp3 6,02/6,00/360; sweep 7,34/7,31/439; vid 4,98/4,99/300. q6 wav 5,98/5,99/361; mp3 5,98/6,00/360; sweep 7,29/7,30/438; vid 4,80/4,99/292. q7 wav 6,03/6,00/361; mp3 5,95/5,99/360; sweep 7,27/7,29/435; vid 4,97/4,99/300. q8 wav 5,83/5,99/355; mp3 5,97/5,99/360; sweep 7,23/7,30/436; vid 4,98/4,99/300. q9 wav 6,02/5,99/361; mp3 6,02/5,99/360; sweep 7,29/7,30/439; vid 4,96/4,99/300. q10 wav 6,02/5,99/360; mp3 5,99/6,00/361; sweep 7,20/7,31/434; vid 4,98/4,99/300.

**28/56 case ≥0,90× ở pass a–d + q1–q10** (a 0 + b 0 + c 0 + d 0 + q1 0 + q2 0 + q3 1 + q4 3 + q5 4 + q6 4 + q7 4 + q8 4 + q9 4 + q10 4); 249: 24/44 ở a–d + q1–q7. Đồng hồ chậm tập trung ở đầu đợt (dưới tải song song của P1/P3/P4 + D1 chạy) rồi hồi phục hoàn toàn sau khi D1 đóng (q7–q10 đều 4/4).

## 5. Thay đổi code đợt này: KHÔNG ĐỔI CODE

**File đổi (0 file, trong repo-1 — stage theo paths file chỉ gồm LIMITS + .done, KHÔNG push):** P2 không sửa code nào đợt này (bob fail-open đợt 249 đã đứng; không có nợ code nào thuộc P2 trong (m)-249 ngoài xem xét tiêu chí W1 — là công việc đo + đề xuất, không phải sửa code).

**Kiểm chứng code:** unit test `media.fpsProbe94P2.test.ts` — **PASS 12/12 FAIL 0** (chạy bằng esbuild bundle + node, 12:59:29Z). `npx tsc --noEmit -p apps/web/tsconfig.json` — **exit 0** (12:58:36Z). Vite build 12:58:56Z — build ra `/tmp/vite250-dist` (KHÔNG ghi đè dist thật để khỏi làm xáo trộn đo của P1-250), `index-B76dzOzd.js` (md5 `cf6beea0`, 1.804.705 B) **byte-identical build 12:32:27Z/12:50:03Z của luồng khác** (xem §2). Cảnh báo chunk >500 kB (đã có từ trước, không mới). **Lưu ý:** P2 KHÔNG build lại dist thật đợt này (không có fix cần đưa vào bundle); dist hiện tại vẫn là build của luồng khác.

**Đường cụt/sự cố setup đã khắc phục trong đợt (ghi rõ để đợt sau khỏi lặp lại):** (1) Postfix mix FAIL lần đầu vì `rm -rf out` lúc setup đã xóa thư mục `out/` mà `renderSpec` trong `measure250pf.mjs` không tự tạo lại — đã `mkdir -p out` và chạy lại sạch; đợt sau: đừng `rm -rf out`, chỉ xóa file kết quả cũ trong đó. (2) `cp -a round249-p2` trả exit != 0 vì không preserve được ownership (như 248/249) — file vẫn copy đủ, không mất file nào. (3) `rm -f *.json` lúc dọn workdir đã xóa nhầm 2 file input `volkey249-gains.json` + `kfvol237.spec.json` — đã khôi phục từ round249-p2 và kiểm md5 (`54ae96fb…`) trước khi chạy; đợt sau: chỉ xóa `*-results.json`, không xóa `*.json` bừa.

## 6. Gate — P2: 0 vi phạm W1, 0 vi phạm DECODE (tự thân)

- **Cửa DECODE của P3 (theo P3-250 LIMITS §13.1, P2 đối chiếu):** S1 smoke 11:44:37–11:47:43Z exit=0 (BOOT_NUM=210 đúng); D1 driver long 11:47:45–12:24:59Z exit=0 (5/5 OK att1); khe G1 11:47:43–11:47:45Z (2 s, không phải cửa). P2 chờ trong cửa (11:45–12:24), không ghi/không chạy nặng trong cửa — pan-c chạy chồng S1 nhưng guarded-write đã chặn ghi file (0 file P2 trong cửa — P3 §13.1 xác nhận: S1 chỉ có 2 file P4, D1 chỉ có 1 sự kiện mtime T2).
- **Quét cửa DECODE của P3 (P2 đối chiếu):** S1: 2 file ngoài round250-p3 (P4 `playfalse-ab250-run.mjs` + `playfalse-ab250-p4.ts`, birth+mtime 11:44:41Z — 4 s sau marker); D1: 1 sự kiện mtime (T2 `blind250-gen.log` mtime 11:59:42Z, birth 11:42:21Z TRƯỚC S1 — cùng mẫu 249); repo-1: 0 file trong cửa. P3 chỉ ghi nhận sự kiện, không gán số vi phạm — parent phán (tiền lệ 241–250).
- **Cửa W1:** P2 KHÔNG gặp cửa W1 nào trong cả đợt — mọi lần kiểm gate của P2 (trước mỗi lần ghi/chạy nặng, từ 11:40Z đến 13:00Z) đều CLEAR ("sach (3 W1 + 4 DECODE vang)"); P3: "KHÔNG CÓ cửa nào P3 gặp"; **T4-250 CHƯA NỘP lúc P2 viết LIMITS này** nên P2 không xác nhận toàn đợt về W1 — parent/T10 đối chiếu T4 khi T4 nộp (cùng lưu ý như P3 §13.1). P2: 0 vi phạm W1.
- **DECODE chain: 84 → 84** (P2 0 vi phạm đợt này). **W1 0-vi-phạm chain: GIỮ 0** (không có cửa W1 nào tồn tại đợt này nên không có "đợt W1 sạch" để tính lại chuỗi từ 1 — theo (i)-249; chuỗi chỉ khởi động lại ở đợt có ≥1 cửa W1 và 0 vi phạm).
- **Kỷ luật gate của P2 đợt này:** kiểm gate TRỰC TIẾP trước mỗi lần ghi/chạy nặng (không pipe qua tail/head với `&&` — bài học F-248-P1-2/3); kiểm gate và lần ghi trong CÙNG MỘT exec; script render đã vá guarded-write (`saveJsonGuarded` — pan/volkey/kfvol/render 6-spec/rvk/kfvol/postfix đều có guard; `render250pf.mjs` vẫn ghi trực tiếp nhưng mọi lần chạy đều sau gate CLEAR và ngoài cửa DECODE); watcher `run-heavy250.sh` + `watch-flag250.sh` chạy kèm mọi lần chạy nặng; log watcher ở `/tmp/round250-p2/` (không ghi vào hidden_files trong cửa). **Bằng chứng guard hoạt động:** pan-c 11:44:25–11:45:13Z chạy chồng S1 (marker 11:44:37Z) — 0 file ghi, JSON in stdout (xem §3.9); lần đầu tiên sau 5 đợt vi phạm S1 liên tiếp (F-243→F-249-P2-1), P2 có 0 vi phạm DECODE.

## 7. Nợ + đề xuất cho parent (chờ quyết ở §14.2)

1. **Tiêu chí W1 0,049 dB — P2 ĐỀ XUẤT (d): đo W1' = [0,4,0,8), giữ ngưỡng 0,049 dB (xem §3.6).** Parent quyết. Nếu parent chọn (d), F-243-P2-1 có thể ĐÓNG (lần vượt 250 run 4 nằm ở [0,2,0,4) — ngoài W1' mới; W1' run 4 = −0,0277 dB, ĐẠT với biên 0,0213 dB). Các phương án (a)/(b)/(c) xem §3.6.
2. **F-250-P2-1 (MỚI — P2 ĐỀ XUẤT): volkey A run 6 [1,2) L +0,342 dB vượt 0,30 dB** — cùng chữ ký F-248-P2-2 (nhiễu gián đoạn tại cửa sổ chuyển keyframe đầu tiên); đo dày xác nhận trễ gain hằng số ~92 ms (đuôi cao phân bố). Parent ghi F. Nợ tiếp: có giao luồng sở hữu giảm trễ preview (analyser buffer/rAF) hay giữ làm nhiễu đo chấp nhận được? (câu hỏi mở từ 249, chưa được trả lời).
3. **Cửa sổ đầu vid pass c −0,065944 dB — parent quyết chuỗi 4/4 sạch:** (i) theo ngưỡng ~0,05 dB: 3/4, chuỗi ĐỨT; (ii) theo ngưỡng 0,069 dB (tiền lệ 244): 4/4, chuỗi GIỮ (đợt thứ 3 liên tiếp). Giá trị nằm giữa hai tiền lệ (247-c −0,062 sạch / 244 max 0,069 đứt).
4. **Đồng hồ ĐẠT (4/4 pass yên 4/4) — parent xác nhận verdict + giữ chuẩn (ii) + warmup ≥300.** Không thay đổi chuẩn đợt này. Lưu ý: q1 load1 yên nhưng warmup 279 < 300 nên không tính — warmup vẫn là điều kiện cần.
5. **(A) KHÔNG ĐẠT (marker 11:44:37Z trong slot, P3 §14) — parent xác nhận + quyết (A) GIỮ.** Chuỗi ĐẠT 12 → ĐỨT. P2 không đề xuất thay đổi cơ chế (A).
6. **F-243-P2-1 (ĐÃ MỞ LẠI ở 249):** lần vượt thứ 2 kể từ khi mở lại (250 run 4 W1 −0,0622 dB). Nếu parent chấp nhận đề xuất (d) thì F có thể ĐÓNG; nếu giữ tiêu chí cũ thì F VẪN MỞ.
7. **Dị thường dist rebuild 12:50:03Z (byte-identical):** `B76dzOzd.js` build lần 1 ~12:31Z rồi build lại 12:50:03Z cùng md5 cf6beea0 — P2 ghi nhận làm dị thường quy trình (không ảnh hưởng số đo; mọi phép đo sau 12:31Z đều trên cùng nội dung cf6beea0).

## 8. Workdir + file inventory

- Workdir: `workspace/goals/capcut-clone-video-editor/hidden_files/round250-p2/` — script: `pan250.mjs`, `render250.mjs`, `render250-vk.mjs`, `render250-kfvol-xcheck.mjs`, `volkey250.mjs`, `volkey250-gains.ts/.json`, `volkey250-dense.py`, `kfvol250-xcheck.mjs`, `kfvol250-xcheck-analyze.py`, `kfvol250-xcheck-analyze-run1.py`, `analyze250.py`, `max250.py`, `warmup250.py`, `clock250.py`, `gate250.sh`, `watch-flag250.sh`, `run-heavy250.sh`, `probe250.py`, `rms250.py`, `bob250.mjs`, `bob250-mae.py`; kết quả JSON: `pan250a/b/c/d/q1/q2/q3/q4/q5/q6/q7/q8/q9/q10-results.json`, `pan250c-results-crosscheck.json` (tainted), `render250-results.json`, `render250-vk-results.json`, `render250-kfvol-xcheck-results.json` (= kfvol run 2, chuẩn), `volkey250-preview-run1/2/3/4/5/6/7/8.json`, `volkey250-preview.json` (= run8), `kfvol250-xcheck-results-run1/2/3/4.json`, `kfvol250-xcheck-results.json` (= run2, chuẩn); phân tích: `analyze250-results.txt`, `max250-results.txt`, `warmup250-results.txt`, `clock250-results.txt`, `clock250-q-results.txt`, `volkey250-analyze-run1/2/3/4/5/6/7/8.txt`, `volkey250-dense.txt`, `kfvol250-analyze-run1/2/3/4.txt`; probe: `probe250-6spec.txt`, `probe250-rvk-kfvol.txt`, `probe250-rvk.json`, `probe250-kfvol.json`; `media/`, `out/` (mp4/wav render).
- Workdir postfix: `workspace/goals/capcut-clone-video-editor/hidden_files/round250-p2-postfix/` — `measure250pf-ab-results.json`, `render250pf-duck-results.json`, `render250pf-results.json`, `render250pf-1clip-results.json`, `preview250pf-results.json`, `out/` (flat240/nested240/duck240/oneclip250pf mp4+wav, r250-* wav).
- Thời gian các phép đo của P2 (giờ Z 07/12/2026): render 6-spec 11:40:37–11:41:13; pan b 11:41:22–11:42:27, d 11:42:33–11:43:28, a 11:43:32–11:44:21, c tainted 11:44:25–11:45:13 (marker DECODE lên 11:44:37Z giữa run — JSON in stdout, 0 file ghi); chờ DECODE 11:45–12:24 (S1 11:44:37–11:47:43, D1 11:47:45–12:24:59); pan-c chạy lại 12:25:51–12:26:40; render rvk/kfvol 12:26:44–12:26:58; volkey run 1–8 12:27:06–12:42:54; kfvol run 1–4 12:44:04–12:46:16; q1–q7 12:47:00–12:52:38; q8–q10 12:53:09–12:55:27; postfix 12:56:19–12:57:57; tsc 12:58:36; vite build (/tmp) 12:58:56; unit test 12:59:29; phân tích + LIMITS 13:00–13:04. Tất cả trên boot #210 (reboot xảy ra TRƯỚC khi mở đợt, không ảnh hưởng phép đo nào).
