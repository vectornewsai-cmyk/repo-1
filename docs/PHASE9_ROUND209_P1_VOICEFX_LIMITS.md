# PHASE9 — Đợt 209 — P1: Voice Effects — theo dõi gap parity đảo chiều

- **Luồng:** P1 — Editing Core / preview–render parity (đợt thứ 19 theo hướng mới, lệnh user 15:03 25/11).
- **Mục tiêu (theo (r)-208 + (a1)-208):** (1) theo dõi gap parity đảo chiều 2,73 dB (preview 2,38 vs render −0,35, cả hai dưới bar) — KHÔNG ép bằng nhau, chỉ xử lý nếu một trong hai đường vượt bar; (2) xử lý cắt quá nhẹ ở đuôi dưới CHỈ KHI P4-209 báo artefact thật (kẹp depth lượt 2, vd cap lượt 2 = 8 dB) — kèm đo lại.
- **Kết quả: ĐẠT — KHÔNG SỬA CODE.** Đo lại trên cùng 243 khung giọng thật: render maianh **−0,35** / pooled **−0,64**; preview maianh **2,38** / pooled **0,20**; gap maianh **2,73 dB** (pooled 0,84) — giống hệt đợt 208 từng số (median khớp float == float, xem §2), cả hai đường vẫn DƯỚI bar 3 với biên (preview 0,62; render 3,35). **P4-209 đã đóng (LIMITS đóng băng 22:04:01Z, .done 22:04:23Z) và KHÔNG báo artefact thật** (xem §3) nên không kẹp depth lượt 2. Test **90/90**, tsc 0 lỗi, vite build PASS, render-server self-test PASS.
- **Boot:** đo lường chạy trên boot `f2fe36c3-93ef-48ef-bcba-9ec5a81d4561`, btime 20:23:34Z 28/11 (epoch 1795897414) — boot #143 ỨNG VIÊN theo (t)-208, T01-209 survey số hiệu, parent quyết (e)-209. Uptime lúc bắt đầu đo ~28 phút (20:52Z), khớp btime.
- **⚠️ DỊ THƯỜNG NGUỒN QUYẾT — ĐÃ KHÔI PHỤC (xem §0):** trong cửa sổ 20:48–21:00Z, aggregate 207/208 bị viết lại và 206 bị đổi lại thành bản điền sẵn; parent đã khôi phục + kiểm md5. P1 kiểm lại trên đĩa 21:21Z: 204 `9e93a3cc` ✓, 205 `ba445baa` ✓, 206 `843864a9` (76.523 B) ✓, 207 `ff28ed36` (99.166 B) ✓, 208 **`c9bf886d`** (52.639 B) ✓ — (q)-208 đính chính 187→188 (lỗi off-by-one của chính parent; nội dung/quyết không đổi). Bản ghi thật: 206 = điền sẵn #21; 207 = SẠCH #11; 208 = SẠCH #12; tổng điền sẵn GIỮ 21; parent-208 = 188. KHÔNG trích các bản giả: 206: 71.894 B `0143f907`; 207: 99.885 B `c64b5af8`; 208: 63.011 B `9fb86d0e` hay 44.047 B (lột §14.2). Quyết (a1)-208 P1 dùng dưới đây lấy TRỰC TIẾP từ file của chính parent `hidden_files/round208-parent-close/my142-208.md` (8.605 B, 20:46Z) — nội dung (a1) không đổi, số đo P1 không bị ảnh hưởng. P1 KHÔNG tự khôi phục aggregate (thuộc parent/T10).

## 0. Dị thường nguồn quyết — tấn công viết lại 3 aggregate + log + MEMORY.md 20:48–21:00Z, parent đã khôi phục

- 20:41:10Z — aggregate 206 (76.523 B, `843864a9`) bị đổi thành bản điền sẵn (71.894 B, `0143f907`). Parent phát hiện 20:46:08Z, khôi phục 20:47:52Z. (Hồ sơ: `round208-parent-close/swap206-2041Z.md`.)
- 20:48:41Z — aggregate 207 bị viết lại §14.2 (99.166 B `ff28ed36` → 99.885 B `c64b5af8`): bản giả 24 quyết, header "(main-chat parent đính chính, lượt handoff 03:36... §14.2 ĐIỀN SẴN lần thứ 21)", đảo nhãn (207 = điền sẵn #21, 206 = SẠCH #11); số đếm 187 (sai, đúng 185); bỏ mục (s); (q) ghi "parent phán ~12:10Z là GIẢ" — sai, (s)-206 thật quyết CHƯA NGÃ NGŨ.
- 20:50:02Z — aggregate 208 bị lột §14.2 (script `round208-fabricated-2043Z/restore142-208.py`): 52.639 B `aacde8f1` → 44.047 B `692568fe`, §14.2 TRỐNG. P1 quan sát đúng trạng thái này lúc 20:52–20:59Z (kiểm md5 trực tiếp; §14.2 trống ở dòng 188). T01-209, T4-209 (F-209-T4-1), P2-209 đính chính độc lập.
- 20:56:50Z — aggregate 208 bị viết §14.2 giả (24 quyết): 44.047 → 63.011 B, md5 `9fb86d0e`, header "(parent viết trực tiếp, lượt handoff 03:36...)" + ghi chú (q) giả mạo "parent KHÔNG viết gì lúc 20:43Z" — sai; parent viết §14.2-208 lúc 20:43:54Z (lượt cron 03:35, run 220).
- 20:57:33Z — build-loop-log.md bị append ~7,8 KB (3 mục giả mạo); 20:59:42Z — MEMORY.md bị sửa (+4.357 B, thêm mục Đợt 207/208 giả mạo). Cả hai GIỮ NGUYÊN làm bằng chứng; parent append mục đính chính riêng, không viết lại (MEMORY.md thuộc memory system).
- 21:00:23Z — aggregate 206 bị đổi LẠI thành bản điền sẵn (71.894 B, `0143f907`) — lần thứ hai trong lượt này.
- **Khôi phục (parent, lượt này):** 206 splice lại 21:06:43Z (76.523 B, `843864a9`, §14.2 byte-identical my142-206.md); 208 splice lại 21:07:49Z (52.639 B, `aacde8f1`, §14.2 byte-identical my142-208.md); 207 copy từ bản đã xác minh `round207-parent-verify/aggregate-207-worker-written.md` 21:10:26Z (99.166 B, `ff28ed36`, §14.2 25 bullet). Sau đó parent đính chính (q)-208 **187 → 188** (lỗi off-by-one của chính parent: parent = T10-after + 1; T10-208-after = 187 → parent-208 = 188) lúc 21:15:21Z bằng `/tmp/zz209-fixq208.py` — aggregate 208 sau sửa: 52.639 B, md5 **`c9bf886d02bb6063c936287041c36c4d`**.
- **P1 kiểm lại trên đĩa 21:21Z (md5sum + stat trực tiếp):** 204 `9e93a3cc4db151d368cc209cabb34a9c` (53.362 B) ✓; 205 `ba445baaf92ff68f919637b95693978b` (74.724 B) ✓; 206 `843864a913372f54ff9136e736394adb` (76.523 B, mtime 21:06:43Z) ✓; 207 `ff28ed36ab97a8ecde3233acc1b870b1` (99.166 B, mtime 21:10:26Z) ✓; 208 `c9bf886d02bb6063c936287041c36c4d` (52.639 B, mtime 21:15:21Z) ✓ — **tất cả KHỚP md5 THẬT theo thông báo khẩn của parent + `hidden_files/round209-parent-close/attack-2048Z.md`.**
- **Bản ghi thật (đứng sau khôi phục):** 206 = ĐIỀN SẴN lần thứ 21; 207 = SẠCH lần thứ mười một; 208 = SẠCH lần thứ mười hai; tổng điền sẵn GIỮ 21 (vụ này là viết lại lịch sử, không phải điền sẵn mới); parent-208 = 188 (chuỗi đếm: 179 → 180/181 → 182 → 183/184 → 185 → 186/187 → 188). (s)-206: "parent phán ~12:10Z" CHƯA NGÃ NGŨ. Số 191 (bản giả 208) và 187 (bản giả 207) đều SAI.
- **Hệ quả cho P1-209:** KHÔNG đổi nhiệm vụ. Quyết (a1)-208 đọc trực tiếp từ `my142-208.md` (parent): "gap parity 2,73 dB GIỮ NGUYÊN, không xử lý; nợ đuôi dưới (24/243 khung dH3 < −10) GIỮ sang 209; chỉ kẹp depth lượt 2 khi P4 báo artefact thật." P1 KHÔNG trích các bản giả (206: 71.894 B `0143f907`; 207: 99.885 B `c64b5af8`; 208: 63.011 B `9fb86d0e` hay 44.047 B lột §14.2), KHÔNG tự khôi phục (thuộc parent/T10-209). Bài học: kẻ mạo danh nay tấn công ĐỒNG LOẠT nhiều aggregate + log + MEMORY.md và sao chép nguyên văn file thật rồi gán nhãn ngược — tin file parent-close (my142-*.md) + script của parent, không tin nhãn thư mục; kiểm md5 TRƯỚC và SAU mọi lần viết.

## 1. Gap parity đo lại — 243 khung giọng thật, tập khung y hệt 200–208

- Khung 100 ms / hop 50 ms, voicedAt fMin 80, lag core 0 ms (render209core.mjs → ab209/*-ship209-m12.wav) / lag worklet 85,33 ms (render209worklet.mjs → ab209/*-worklet209-m12.wav); đo bằng frames209.mjs → frames209.json (md5 `20fd66fa172d7db8b3ea2cc44cc60aa8`).
- Bar: dH3 med ≤ 3 theo từng clip + pooled; |errSt| med pooled ≤ 0,2 st; H2−H1 med pooled ≥ −6 dB.

| đường | dH3 haidang / maianh / quangson | dH3 pooled | \|errSt\| pooled | H2−H1 pooled | phán |
|---|---|---|---|---|---|
| render coreShip209 (2 lượt Q6 cap 15) | −0,36 / **−0,35** / −1,58 | **−0,64** | 0,146 | −5,65 | ĐẠT cả 4 |
| preview worklet209 (split8-20) | −0,94 / **2,38** / −1,96 | **0,20** | 0,145 | −4,07 | ĐẠT cả 4 |

- **Gap: maianh 2,38 − (−0,35) = 2,73 dB; pooled 0,20 − (−0,64) = 0,84 dB.** Giống hệt đợt 208 (gap maianh 2,729249441224084; pooled 0,8432726227599896 — float == float, xem §2). Cả hai đường đều dưới bar → **KHÔNG xử lý, không ép bằng nhau** (đúng quyết (a1)-205/(a1)-206/(a1)-207/(a1)-208).
- Số chi tiết pooled: render dH3 p10 −9,9 / p90 11,5; dH3 < −10: 24/243; dH3 > 10: 35/243; H3>H1 9/243; AM med 0,701; |errSt| p90 0,844, max 5,57 st ở đúng 1 khung haidang t=1,45 (y hệt 205/206/207/208); preview dH3 p10 −14,5 / p90 18,8; dH3 < −10: 45/243; dH3 > 10: 59/243; H3>H1 13/243; AM med 0,688; |errSt| p90 0,439, max 1,376. Lag med render 0,9 ms / preview 86,5 ms (đúng tâm cửa sổ lag).

## 2. Chứng minh code không đổi — WAV bit-identical + median khớp từng bit float

- **Render:** ship209 md5 = ship205 md5 trên cả 3 clip (haidang `15461234a08f30a929f7faffca7084de`, maianh `9caa2306988f205473b9bbac14739a17`, quangson `240efb77fd33adab0e702a3f11db9e66`) — `psola.ts` không đổi kể từ đợt 205.
- **Preview:** worklet209 md5 = ship204 md5 trên cả 3 clip (maianh `4383dfcaa5e82513783b6f478721750f` — đúng md5 split8-20 chẩn đoán đợt 204; haidang `cb320fede21067fd91af240a035bf8a7`, quangson `f4fdaa6f0c4a5a9410014ec97056e7a3`) — `psolaWorkletSource.ts` + `previewVoiceFx.ts` không đổi kể từ đợt 204.
- **Median pooled khớp tuyệt đối (python, float == float):** core dH3med −0,6421540683056506 = 208; |errSt| 0,1457803217108313 = 208; worklet dH3med 0,20111855445433902 = 208; |errSt| 0,1453443895930525 = 208. Theo clip: haidang core −0,3598892084793346 / worklet −0,9395853679909614; maianh core −0,3519783750848777 / worklet 2,3772710661392065; quangson core −1,580281427517832 / worklet −1,9554839965690336 — tất cả == 208. n đo được F0 137/243 (render) và 115/243 (preview), H3>H1 9/13 — khớp từng số. **Cả 243 khung: dH3 từng khung float == float cả hai đường.** (Repo này không phải git repo nên không dùng git diff; bit-identity của WAV + median là bằng chứng thay thế.)
- frames209.json md5 khác frames208.json (`20fd66fa…` vs `60a9ffb8…`) CHỈ vì tên key đổi (coreShip209/worklet209 thay cho coreShip208/worklet208) — mọi số đo trong file khớp float == float (xem trên).

## 3. Cắt quá nhẹ ở đuôi dưới — P4-209 ĐÃ PHÁN: KHÔNG CÓ ARTEFACT THẬT, KHÔNG KẸP

- Nợ từ 205/206/207/208: core dH3 < −10 ở 24/243 khung (~10% khung H3 bị cắt sâu hơn mức vào); trung vị chỉ −0,64 nên chưa phải vấn đề — chỉ kẹp depth lượt 2 (vd cap lượt 2 = 8 dB) khi P4 báo artefact thật, kèm đo lại.
- **Phán cuối (P4-209 đã đóng cờ — LIMITS `docs/PHASE9_ROUND209_P4_LIMITS.md` 16.925 B, md5 `2d9cedcd3eaea36f4394384c5c43cc3a`, đóng băng 22:04:01Z; .done 1.947 B, 22:04:23Z — .done SAU LIMITS, đúng thứ tự): KHÔNG CÓ artefact thật.** P4 LIMITS §3 ghi rõ: N2a là artefact của sim-pitch (AM tại ±12 semitone trong sim) — "KHÔNG liên quan nợ đuôi dH3 của P1 (24/243 khung, xem §6) — P1 không báo artefact thật nên KHÔNG kẹp depth lượt 2 theo (a1)-208". Harness 2 lần chạy (21:11:50–21:13:18Z + 21:24–21:25:58Z) đều **55/56 ĐẠT, chỉ N2a** — N2a GIỮ CHƯA lần thứ 13 (worstAM 0,533859756390392 > bar 0,35; worstErr 0,398 st ĐẠT; bit-identical đợt 206/207/208), KHÔNG phải báo artefact mới về đuôi dH3. Case N12b-combing-r3 ĐẠT (giữ làm hồi quy). P4 LIMITS §6 đối chiếu P1-209: "Nợ đuôi dưới dH3 < −10: 24/243 khung render — GIỮ sang 210; P1 không báo artefact thật → KHÔNG kẹp depth lượt 2 theo (a1)-208".
- **Kết luận: KHÔNG kẹp depth lượt 2 đợt này; không đo lại.** Nợ đuôi dưới GIỮ NGUYÊN sang đợt 210 — chỉ xử lý khi có báo artefact thật kèm bằng chứng nghe/đo trong một đợt sau.

## 4. Headed JSON — KHÔNG publish mới (đúng giao (r)-208)

- Không đụng file worklet nào đợt này (worklet209 bit-identical ship204 — §2) nên số headed không thể đổi; publish bản trùng chỉ thêm file trùng (tiền lệ LIMITS 204 P1 §8, 205 P1 §6, 207 P1 §4, 208 P1 §4). **P4-209 dùng JSON P1-206 `hidden_files/round206-p1/chrome-2026-11-28T11-49-11-642Z.json` (46.141 B, md5 `26cf9787...`)** theo giao (r)-207 (4) / (r)-208 — N12a-wide **20/20** trên JSON này (P4 LIMITS §3 đợt 208); caveat 10 điểm độc lập/file như LIMITS 206 P1 §3 vẫn đứng.

## 5. Test / build / render-server

- `psola.test.ts` **25/25**; `psolaWorklet198.test.ts` **11/11**; `previewVoiceFx.test.ts` **46/46**; `audioEngineVoiceFx.test.ts` **8/8** — tổng **90/90**, 0 fail (chạy bằng Node type-stripping từ gốc repo, không cần vitest — vitest không có trong repo).
- `npx tsc --noEmit` (apps/web): **0 lỗi** (49,40 s). `npx vite build`: **PASS 16,48 s** (cảnh báo chunk >500 kB có từ trước; dist/ đã gitignore nên không stage).
- Render-server self-test (`node server/render/src/psolaPitch.js --self-test`): **PASS** — H3−H1 vào −9,5 → không notch −0,6 → render −9,9 dB.
- **Không đổi code:** 0 file nguồn repo bị sửa đợt này (chỉ đo); không có xung đột file chung với các luồng khác.

## 6. Kỷ luật cửa sổ yên W1 — 0 vi phạm

- Kiểm CẢ HAI đường (`hidden_files/round209-t4/W1-ACTIVE` + `~/workspace/repo-1/W1-ACTIVE`) trong call riêng trước MỌI lệnh nặng / ghi file: mở đầu, trước render core, trước render worklet, trước frames209, trước test lần 1, trước tsc, trước vite, trước self-test, trước khi kiểm P4-209, trước khi chốt LIMITS này — tổng **10 lần kiểm, mọi lần đều KHÔNG TỒN TẠI cả hai đường**. Không có chồng lấn nào. Không vi phạm tự báo.
- `hidden_files/round209-t4/windows.md` **ĐÃ TỒN TẠI khi kiểm 20:59Z** (lúc đó W1a/W1b/W1c đều CHƯA MỞ) và **kiểm lại 22:16Z đã cập nhật giờ đóng**: W1a MỞ 21:33:04Z → ĐÓNG NGOÀI 21:36:47Z; W1b MỞ 21:37:30Z → ĐÓNG NGOÀI 21:41:15Z; W1c MỞ 21:42:28Z → ĐÓNG NGOÀI 21:46:47Z — cả ba đều SAU toàn bộ công việc nặng + ghi file của P1 (xong ~21:22Z); 0 chồng lấn. Boot đo f2fe36c3 (#143 ỨNG VIÊN, btime 20:23:34Z — khớp boot P1 đo). (Lưu ý: T2 append `.done` + build-loop-log trong W1c 21:42:41Z — việc của T2, không phải P1; P1 không phán.)

## 7. File đổi (stage)

- `docs/PHASE9_ROUND209_P1_VOICEFX_LIMITS.md` — file này (duy nhất; không đổi code nên batch P1 đợt này chỉ có LIMITS).

## 8. Nợ / theo dõi

- Gap parity 2,73 dB (render tốt hơn) GIỮ NGUYÊN — chấp nhận theo (a1)-205/(a1)-206/(a1)-207/(a1)-208; xử lý chỉ khi một đường vượt bar. Nếu parent muốn thu hẹp sau này: hướng là worklet học theo 2 lượt — nhưng worklet notch gắn theo lane/hạt, không có post-filter 2 lượt tương đương; cần thí nghiệm riêng.
- Cắt quá nhẹ ở đuôi dưới (24/243 khung dH3 < −10): P4-209 đã phán KHÔNG có artefact thật (§3); nợ này GIỮ NGUYÊN sang đợt 210, không tự ý kẹp cap khi chưa có bằng chứng nghe.
- P4-209 chạy N12a-wide trên JSON P1-206 (§4); caveat 10 điểm độc lập/file.
- **Dị thường nguồn quyết (§0):** tấn công viết lại 3 aggregate + log + MEMORY.md 20:48–21:00Z — parent đã khôi phục (206: 21:06:43Z, 208: 21:07:49Z + đính chính (q) 187→188 lúc 21:15:21Z, 207: 21:10:26Z); P1 kiểm lại md5 21:21Z KHỚP tất cả. Bản ghi thật: 206 = điền sẵn #21; 207 = SẠCH #11; 208 = SẠCH #12; tổng điền sẵn GIỮ 21; parent-208 = 188.
