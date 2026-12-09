# PHASE9 — Đợt 210 — P1: Voice Effects — theo dõi gap parity đảo chiều

- **Luồng:** P1 — Editing Core / preview–render parity (đợt thứ 20 theo hướng mới, lệnh user 15:03 25/11).
- **Mục tiêu (theo (d1)/(d2)-209):** (1) đo lại gap parity 2,73 dB (preview 2,38 vs render −0,35, cả hai dưới bar) — KHÔNG ép bằng nhau, chỉ xử lý nếu một trong hai đường vượt bar; (2) nợ đuôi dưới dH3 < −10: 24/243 khung render — GIỮ, KHÔNG kẹp depth lượt 2 (P4-209 phán không có artefact thật).
- **Kết quả: ĐẠT — KHÔNG SỬA CODE.** Đo lại trên cùng 243 khung giọng thật: render maianh **−0,35** / pooled **−0,64**; preview maianh **2,38** / pooled **0,20**; gap maianh **2,73 dB** (pooled 0,84) — giống hệt đợt 209 từng số (median khớp float == float, xem §2), cả hai đường vẫn DƯỚI bar 3 với biên (preview 0,62; render 3,35). **P4-209 đã phán KHÔNG CÓ artefact thật** (xem §3) nên không kẹp depth lượt 2; P4-210 chưa đóng lúc viết LIMITS này (xem §3). Test **90/90**, tsc 0 lỗi, vite build PASS, render-server self-test PASS.
- **Boot:** đo lường chạy trên boot `4726fa6a-cc0a-4009-b691-5392ef509949`, btime 22:26:00Z 28/11 (epoch 1795904760) — boot #144 ỨNG VIÊN theo (e)-209, T01-210 survey số hiệu. Uptime lúc bắt đầu đo ~1h34m (00:00Z), khớp btime.
- **⚠️ DỊ THƯỜNG NGUỒN QUYẾT — ĐÃ KHÔI PHỤC TRONG LÚC P1 ĐANG ĐO (xem §0):** lúc P1 bắt đầu (~00:00Z) aggregate 206/207/208 trên đĩa mang md5 BẢN GIẢ (0143f907 / c64b5af8 / 9fb86d0e) và aggregate 209 đổi md5 thoáng qua (83d41aeb lúc 00:07:54Z); tới 00:08:14Z cả sáu aggregate đã về đúng md5 THẬT theo brief (xem §0). P1 KHÔNG tự khôi phục aggregate nào (thuộc parent/T10); quyết (d1)/(d2)-209 P1 dùng lấy từ bản aggregate 209 P1 đã đọc đầy đủ lúc mở đầu (49.998 B, md5 1e180efc, §14.2 parent 26 quyết (a)–(r), SẠCH lần thứ mười ba).

## 0. Dị thường nguồn quyết — aggregate 206/207/208/209 bị đổi rồi khôi phục trong lúc P1 đang đo (00:00–00:08Z)

- **Quan sát trực tiếp trên đĩa của P1 (không qua trung gian):**
  - 23:59:14Z (lúc đọc aggregate 209 lần đầu): 209 = `1e180efc` (49.998 B) ✓ khớp brief; 204 `9e93a3cc` ✓, 205 `ba445baa` ✓.
  - ~00:00Z: 206 = `0143f907`, 207 = `c64b5af8`, 208 = `9fb86d0e` — đúng ba md5 BẢN GIẢ đã ghi trong aggregate 209 §12 (206 bản điền sẵn 71.894 B; 207 bản viết lại 99.885 B; 208 bản viết §14.2 giả 63.011 B). Nghĩa là các bản giả đã QUAY LẠI đĩa sau khi parent khôi phục lúc 21:06–21:10Z đợt 209 — hoặc chưa bao giờ được khôi phục bền vững; P1 không xác định được thời điểm quay lại (chỉ biết chúng đã có mặt lúc 00:00Z).
  - 00:04:07Z: mtime 206/207/208 đồng loạt cập nhật; kích thước về đúng bản thật (76.523 / 99.166 / 52.639 B).
  - 00:05:56Z: build-loop-log.md mtime cập nhật (3.443.544 B); 00:07:06Z: MEMORY.md mtime cập nhật (17.703 B) — parent/main agent đang làm việc trong lượt mở đợt 210.
  - 00:07:54Z: aggregate 209 md5 thoáng qua = `83d41aeb` (khác 1e180efc) — P1 chỉ kịp ghi nhận qua một lần md5sum, không đọc nội dung bản này.
  - 00:08:08Z: aggregate 209 mtime cập nhật; 00:08:14Z kiểm lại: 209 = `1e180efc` (49.998 B) ✓; 00:08:46Z kiểm lần nữa: **cả sáu md5 đều KHỚP bản thật** — 204 `9e93a3cc`, 205 `ba445baa`, 206 `843864a9`, 207 `ff28ed36`, 208 `c9bf886d`, 209 `1e180efc`.
- **Bản ghi thật (đứng, theo brief + kiểm đĩa cuối của P1):** 206 = ĐIỀN SẴN lần thứ 21; 207 = SẠCH lần thứ mười một; 208 = SẠCH lần thứ mười hai; 209 = SẠCH lần thứ mười ba; tổng điền sẵn GIỮ 21; parent-209 = 190. KHÔNG trích các bản giả: 206: 71.894 B `0143f907`; 207: 99.885 B `c64b5af8`; 208: 63.011 B `9fb86d0e` hay 44.047 B (lột §14.2); 209: md5 thoáng qua `83d41aeb`.
- **Hệ quả cho P1-210:** KHÔNG đổi nhiệm vụ. Quyết (d1)/(d2)-209 đọc từ aggregate 209 bản P1 đã đọc đầy đủ lúc mở đầu: "gap parity 2,73 dB GIỮ NGUYÊN, không xử lý; nợ đuôi dưới (24/243 khung dH3 < −10) GIỮ sang 210; KHÔNG kẹp depth lượt 2 (P4-209 phán không có artefact thật)". Số đo P1 không bị ảnh hưởng (WAV bit-identical, median khớp float == float — §2). P1 KHÔNG tự khôi phục aggregate/GAP/MEMORY.md (thuộc parent/T10); giao parent/T10-210 xác minh ai viết lại 206/207/208/209 trong khoảng 00:00–00:08Z và vì sao 209 đổi md5 thoáng qua.

## 1. Gap parity đo lại — 243 khung giọng thật, tập khung y hệt 200–209

- Khung 100 ms / hop 50 ms, voicedAt fMin 80, lag core 0 ms (render210core.mjs → ab210/*-ship210-m12.wav) / lag worklet 85,33 ms (render210worklet.mjs → ab210/*-worklet210-m12.wav); đo bằng frames210.mjs → frames210.json (md5 `2713812ef73599ce182a5d18171210c2`).
- Bar: dH3 med ≤ 3 theo từng clip + pooled; |errSt| med pooled ≤ 0,2 st; H2−H1 med pooled ≥ −6 dB.

| đường | dH3 haidang / maianh / quangson | dH3 pooled | \|errSt\| pooled | H2−H1 pooled | phán |
|---|---|---|---|---|---|
| render coreShip210 (2 lượt Q6 cap 15) | −0,36 / **−0,35** / −1,58 | **−0,64** | 0,146 | −5,65 | ĐẠT cả 4 |
| preview worklet210 (split8-20) | −0,94 / **2,38** / −1,96 | **0,20** | 0,145 | −4,07 | ĐẠT cả 4 |

- **Gap: maianh 2,38 − (−0,35) = 2,73 dB; pooled 0,20 − (−0,64) = 0,84 dB.** Giống hệt đợt 209 (gap maianh 2,729249441224084; pooled 0,8432726227599896 — float == float, xem §2). Cả hai đường đều dưới bar → **KHÔNG xử lý, không ép bằng nhau** (đúng quyết (d1)-209).
- Số chi tiết pooled: render dH3 p10 −9,9 / p90 11,5; dH3 < −10: 24/243; dH3 > 10: 35/243; H3>H1 9/243; AM med 0,701; |errSt| p90 0,844, max 5,57 st ở đúng 1 khung haidang t=1,45 (y hệt 205/206/207/208/209); preview dH3 p10 −14,5 / p90 18,8; dH3 < −10: 45/243; dH3 > 10: 59/243; H3>H1 13/243; AM med 0,688; |errSt| p90 0,439, max 1,376. Lag med render 0,9 ms / preview 86,5 ms (đúng tâm cửa sổ lag). n đo được F0 137/243 (render) và 115/243 (preview) — khớp từng số với 209.

## 2. Chứng minh code không đổi — WAV bit-identical + median khớp từng bit float

- **Render:** ship210 md5 = ship205 md5 trên cả 3 clip (haidang `15461234a08f30a929f7faffca7084de`, maianh `9caa2306988f205473b9bbac14739a17`, quangson `240efb77fd33adab0e702a3f11db9e66`) — `psola.ts` không đổi kể từ đợt 205.
- **Preview:** worklet210 md5 = ship204 md5 trên cả 3 clip (maianh `4383dfcaa5e82513783b6f478721750f` — đúng md5 split8-20 chẩn đoán đợt 204; haidang `cb320fede21067fd91af240a035bf8a7`, quangson `f4fdaa6f0c4a5a9410014ec97056e7a3`) — `psolaWorkletSource.ts` + `previewVoiceFx.ts` không đổi kể từ đợt 204. L1/L2 depth: haidang 1,92/19,87; maianh 8,00/20,00; quangson 5,07/15,79 (khớp 209).
- **Median pooled khớp tuyệt đối (python, float == float):** core dH3med −0,6421540683056506 = 209; |errSt| 0,1457803217108313 = 209; worklet dH3med 0,20111855445433902 = 209; |errSt| 0,1453443895930525 = 209. **Cả 243 khung: dH3 từng khung float == float cả hai đường.** (Repo này không phải git repo nên không dùng git diff; bit-identity của WAV + median là bằng chứng thay thế.)
- frames210.json md5 khác frames209.json (`2713812e…` vs `20fd66fa…`) CHỈ vì tên key đổi (coreShip210/worklet210 thay cho coreShip209/worklet209) — mọi số đo trong file khớp float == float (xem trên).

## 3. Cắt quá nhẹ ở đuôi dưới — P4-209 ĐÃ PHÁN: KHÔNG CÓ ARTEFACT THẬT, KHÔNG KẸP

- Nợ từ 205/206/207/208/209: core dH3 < −10 ở 24/243 khung (~10% khung H3 bị cắt sâu hơn mức vào); trung vị chỉ −0,64 nên chưa phải vấn đề — chỉ kẹp depth lượt 2 (vd cap lượt 2 = 8 dB) khi P4 báo artefact thật, kèm đo lại.
- **Phán cuối (P4-209 đã đóng cờ — LIMITS `docs/PHASE9_ROUND209_P4_LIMITS.md` 16.925 B, md5 `2d9cedcd3eaea36f4394384c5c43cc3a`, đóng băng 22:04:01Z; .done 22:04:23Z — .done SAU LIMITS, đúng thứ tự): KHÔNG CÓ artefact thật.** P4 LIMITS §3 đợt 209: N2a là artefact của sim-pitch (AM tại ±12 semitone trong sim) — "KHÔNG liên quan nợ đuôi dH3 của P1 (24/243 khung) — P1 không báo artefact thật nên KHÔNG kẹp depth lượt 2 theo (a1)-208". Harness 2 lần chạy đều **55/56 ĐẠT, chỉ N2a** — N2a GIỮ CHƯA lần thứ 13, KHÔNG phải báo artefact mới về đuôi dH3.
- **P4-210 chưa đóng lúc P1 viết LIMITS này (00:08Z):** thư mục `hidden_files/round210-p4/` chỉ có `scratch/`, chưa có LIMITS/.done; `docs/` chưa có file `*ROUND210*` nào. Quyết KHÔNG kẹp đợt này theo (d2)-209 dựa trên phán P4-209 (đúng giao brief); nếu P4-210 báo artefact thật về đuôi dH3 thì T10-210/parent xử lý ở đợt sau — P1 không tự đổi quyết khi chưa có bằng chứng.
- **Kết luận: KHÔNG kẹp depth lượt 2 đợt này; không đo lại.** Nợ đuôi dưới GIỮ NGUYÊN sang đợt 211 — chỉ xử lý khi có báo artefact thật kèm bằng chứng nghe/đo trong một đợt sau.

## 4. Headed JSON — KHÔNG publish mới (đúng giao (r)-208)

- Không đụng file worklet nào đợt này (worklet210 bit-identical ship204 — §2) nên số headed không thể đổi; publish bản trùng chỉ thêm file trùng (tiền lệ LIMITS 204 P1 §8, 205 P1 §6, 207 P1 §4, 208 P1 §4, 209 P1 §4). **P4-209 dùng JSON P1-206 `hidden_files/round206-p1/chrome-2026-11-28T11-49-11-642Z.json` (46.141 B, md5 `26cf9787...`)** theo giao (r)-207 (4) / (r)-208 — N12a-wide **20/20** trên JSON này (P4 LIMITS §3 đợt 208); caveat 10 điểm độc lập/file như LIMITS 206 P1 §3 vẫn đứng.

## 5. Test / build / render-server

- `psola.test.ts` **25/25**; `psolaWorklet198.test.ts` **11/11**; `previewVoiceFx.test.ts` **46/46**; `audioEngineVoiceFx.test.ts` **8/8** — tổng **90/90**, 0 fail (chạy bằng Node type-stripping từ gốc repo, không cần vitest — vitest không có trong repo).
- `npx tsc --noEmit` (apps/web): **0 lỗi** (2m14s). `npx vite build`: **PASS 30,29 s** (cảnh báo chunk >500 kB có từ trước; dist/ đã gitignore nên không stage).
- Render-server self-test (`node server/render/src/psolaPitch.js --self-test`): **PASS** — H3−H1 vào −9,5 → không notch −0,6 → render −9,9 dB.
- **Không đổi code:** 0 file nguồn repo bị sửa đợt này (chỉ đo); không có xung đột file chung với các luồng khác.

## 6. Kỷ luật cửa sổ yên W1 — 0 vi phạm

- Kiểm CẢ HAI đường (`hidden_files/round210-t4/W1-ACTIVE` + `~/workspace/repo-1/W1-ACTIVE`) trong call riêng trước MỌI lệnh nặng / ghi file: mở đầu (tạo thư mục + sao script), trước render core, trước render worklet, trước frames210, trước đối chiếu float (python), trước test lần 1, trước test lần 2, trước test audioEngine, trước tsc, trước vite, trước self-test + kiểm md5, trước kiểm md5 lần cuối, trước khi chốt LIMITS này — tổng **13 lần kiểm, mọi lần đều KHÔNG TỒN TẠI cả hai đường**. Không có chồng lấn nào. Không vi phạm tự báo.
- `hidden_files/round210-t4/windows.md` **CHƯA TỒN TẠI** lúc P1 kiểm lần cuối (00:08Z) — T4-210 chưa công bố cửa sổ đợt 210; P1 kiểm trực tiếp file W1-ACTIVE (tín hiệu gốc), không chỉ dựa vào windows.md — đúng bài học F-209-T4-1 (windows.md stale trong lúc đo). Nếu T4-210 mở cửa sau khi P1 đóng, P1 đã xong mọi việc nặng + ghi file trước đó nên 0 chồng lấn theo mốc giờ trên đĩa (ghi LIMITS xong ~00:09Z).
- Boot đo 4726fa6a (#144) khớp btime 22:26:00Z lúc kiểm cuối.

## 7. File đổi (stage)

- `docs/PHASE9_ROUND210_P1_VOICEFX_LIMITS.md` — file này (duy nhất; không đổi code nên batch P1 đợt này chỉ có LIMITS).

## 8. Nợ / theo dõi

- Gap parity 2,73 dB (render tốt hơn) GIỮ NGUYÊN — chấp nhận theo (d1)-209; xử lý chỉ khi một đường vượt bar. Nếu parent muốn thu hẹp sau này: hướng là worklet học theo 2 lượt — nhưng worklet notch gắn theo lane/hạt, không có post-filter 2 lượt tương đương; cần thí nghiệm riêng.
- Cắt quá nhẹ ở đuôi dưới (24/243 khung dH3 < −10): P4-209 đã phán KHÔNG có artefact thật (§3); nợ này GIỮ NGUYÊN sang đợt 211, không tự ý kẹp cap khi chưa có bằng chứng nghe. P4-210 chưa đóng lúc viết LIMITS này — nếu P4-210 báo artefact thật thì xử lý ở đợt sau.
- P4-209 chạy N12a-wide trên JSON P1-206 (§4); caveat 10 điểm độc lập/file.
- **Dị thường nguồn quyết (§0):** aggregate 206/207/208 mang md5 bản giả lúc 00:00Z, khôi phục về bản thật lúc 00:04:07Z; aggregate 209 đổi md5 thoáng qua 83d41aeb lúc 00:07:54Z, về 1e180efc lúc 00:08:08Z; build-loop-log + MEMORY.md cũng cập nhật trong cùng cửa sổ (00:05:56Z / 00:07:06Z) — giao parent/T10-210 xác minh. P1 không chạm aggregate/GAP/MEMORY.md.
