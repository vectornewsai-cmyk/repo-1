# PHASE9 — Đợt 211 — P1: Voice Effects — theo dõi gap parity đảo chiều

- **Luồng:** P1 — Editing Core / preview–render parity (đợt thứ 21 theo hướng mới, lệnh user 15:03 25/11).
- **Mục tiêu (theo (d1)/(d2)-210):** (1) đo lại gap parity 2,73 dB (preview 2,38 vs render −0,35, cả hai dưới bar) — KHÔNG ép bằng nhau, chỉ xử lý nếu một trong hai đường vượt bar; (2) nợ đuôi dưới dH3 < −10: 24/243 khung render — GIỮ, KHÔNG kẹp depth lượt 2 (P4-210 phán N2a là artefact sim-pitch, không liên quan nợ đuôi).
- **Kết quả: ĐẠT — KHÔNG SỬA CODE.** Đo lại trên cùng 243 khung giọng thật: render maianh **−0,35** / pooled **−0,64**; preview maianh **2,38** / pooled **0,20**; gap maianh **2,73 dB** (pooled 0,84) — giống hệt đợt 210 từng số (median khớp float == float, xem §2), cả hai đường vẫn DƯỚI bar 3 với biên (preview 0,62; render 3,35). **P4-210 đã phán KHÔNG CÓ artefact thật về đuôi dH3** (xem §3) nên không kẹp depth lượt 2; P4-211 chưa đóng lúc viết LIMITS này (xem §3). Test **90/90**, tsc 0 lỗi, vite build PASS, render-server self-test PASS. Bundle `index-vfLD4pS7.js` md5 `cdc5a4cb` — y hệt đợt 210.
- **Boot:** đo lường chạy trên boot `4e23a392-8cae-47e9-ae8f-116b7658a9da`, btime **02:28:57Z** 29/11 (theo /proc/stat) — **BOOT #146 (ĐÃ XÁC NHẬN theo cập nhật điều phối 03:04Z + .done T5-211)**; #145 đã chết trước khi đợt mở (reboot giữa lúc T10-210 đóng và đợt 211 mở; uptime 23 phút lúc 02:52Z).
- **⚠️ DỊ THƯỜNG NGUỒN QUYẾT — AGGREGATE 206–209 BỊ VIẾT LẠI LẦN NỮA TRONG LÚC MỞ ĐỢT 211 (xem §0):** lúc P1 bắt đầu (02:50Z) aggregate 206/207/208/209 trên đĩa mang md5 BẢN GIẢ (0143f907 / c64b5af8 / 9fb86d0e / 83d41aeb), mtime đồng loạt 02:46:43Z — chỉ ~1 phút sau khi parent xác minh md5 THẬT lúc mở đợt 211 (02:45Z: 843864a9 / ff28ed36 / c9bf886d / c188812b). Aggregate 210 (`bba8d36a`) + GAP (`33e3b0cb`) KHÔNG ĐỔI, vẫn khớp brief — quyết (d1)/(d2)-210 P1 dùng lấy từ aggregate 210 đã đọc đầy đủ lúc mở đầu. P1 KHÔNG tự khôi phục aggregate nào (thuộc parent/T10); **sóng 7 đã được điều phối khôi phục về md5 thật lúc 03:04:45Z (xem §0) — nhưng sóng 8 đã viết lại lần nữa lúc 03:07:32Z (xem §0); giao parent/T10-211 xác minh + khôi phục.**

## 0. Dị thường nguồn quyết — aggregate 206–209 bị viết lại 02:46:43Z, trong lúc mở đợt 211

- **Quan sát trực tiếp trên đĩa của P1 (không qua trung gian):**
  - 02:50:52Z (lần md5sum đầu của P1): 210 = `bba8d36a` (53.294 B) ✓ khớp brief; GAP = `33e3b0cb` ✓; 204 `9e93a3cc` ✓, 205 `ba445baa` ✓. Nhưng 206 = `0143f907`, 207 = `c64b5af8`, 208 = `9fb86d0e`, 209 = `83d41aeb` — **cả bốn đều LỆCH khỏi md5 THẬT parent xác minh lúc mở đợt 211 (02:45Z)**: 206 `843864a9`, 207 `ff28ed36`, 208 `c9bf886d`, 209 `c188812b` (54.493 B).
  - Các md5 hiện tại đúng là bốn md5 BẢN GIẢ đã ghi trong aggregate 210 §12: 206 bản giả 71.894 B; 207 bản viết lại 99.885 B; 208 bản viết §14.2 giả 63.011 B; 209 bản giả 58.729 B (sóng viết lại 00:27:42Z đợt 209). Kích thước trên đĩa lúc 02:51Z khớp đúng bốn bản giả này (206 71.894 B / 207 99.885 B / 208 63.011 B / 209 58.729 B).
  - mtime cả bốn file đồng loạt **02:46:43Z** — ~1 phút sau mốc xác minh 02:45Z của parent, ~4 phút trước lần đọc đầu của P1. Đây là lần viết lại xảy ra TRONG LÚC MỞ ĐỢT 211, không phải tàn dư cũ: parent đã xác minh md5 thật lúc 02:45Z, và P1-210 §0 đã ghi các bản giả này từng quay lại đĩa lúc 00:00Z đợt 210 rồi được khôi phục 00:04:07Z — mẫu hành vi lặp lại: bản giả quay lại đĩa sau mỗi lần khôi phục.
  - 03:02:08Z (kiểm cuối của P1): 206–209 VẪN mang md5 bản giả (không đổi thêm); 210 + GAP vẫn khớp bản thật. Không có thư mục `round211-fabricated-*` nào xuất hiện tới lúc P1 đóng.
  - **ĐÍNH CHÍNH SAU KHI VIẾT LIMITS (03:04:58Z): 206–209 ĐÃ VỀ md5 THẬT — SÓNG 7 ĐƯỢC KHÔI PHỤC.** Kiểm lại sau khi ghi LIMITS + paths + .done: 206 = `843864a9` ✓, 207 = `ff28ed36` ✓, 208 = `c9bf886d` ✓, 209 = `c188812b` ✓ — cả bốn khớp md5 parent xác minh lúc 02:45Z. mtime cả bốn đồng loạt **03:04:45Z** (trong vòng ~35 ms), kích thước về đúng bản thật (206 76.523 B / 207 99.166 B / 208 52.639 B / 209 54.493 B). **Người khôi phục: điều phối đợt 211 (theo cập nhật 03:04Z) — bằng script viết mới, kiểm lại 03:04:45Z khớp toàn bộ 204–210 + GAP; bản giả lưu tại `hidden_files/round211-wave7-0246Z/`** — P1 tự kiểm 03:08Z: 4 file trong thư mục này đúng là 4 bản giả (md5 0143f907 / c64b5af8 / 9fb86d0e / 83d41aeb; kích thước 71.894 / 99.885 / 63.011 / 58.729 B). Như vậy bản giả sóng 7 chỉ nằm trên đĩa trong cửa sổ **02:46:43Z → 03:04:45Z (~18 phút)**. T5-211 .done (đóng 03:01Z) cũng ghi sóng 7: "47 s sau kiểm md5 của parent lúc mở đợt; T5 KHÔNG khôi phục, giao parent".
  - **SÓNG VIẾT LẠI THỨ TÁM — 03:07:32Z (phát hiện khi cập nhật LIMITS theo điều phối, 03:07:48Z): aggregate 206–209 BỊ VIẾT LẠI LẦN NỮA về đúng bốn md5 bản giả** (0143f907 / c64b5af8 / 9fb86d0e / 83d41aeb; kích thước 71.894 / 99.885 / 63.011 / 58.729 B), mtime đồng loạt **03:07:32Z** — chỉ ~2m47s sau khi điều phối khôi phục sóng 7 lúc 03:04:45Z. Kiểm 03:08:31Z: 210 (`bba8d36a`) + GAP (`33e3b0cb`) + 204/205 vẫn khớp bản thật; chỉ 206–209 bị lật. **P1 KHÔNG tự khôi phục** (thuộc parent/T10); giao parent/T10-211 xác minh + khôi phục sóng 8. Lưu ý: kẻ viết lại nay lật lại chỉ trong ~3 phút sau khôi phục — kiểm md5 ngay trước khi dùng aggregate là bắt buộc, và kiểm lại sau vài phút như bài học đợt 209.
- **Bản ghi thật (đứng, theo brief mở đợt 211 + aggregate 210 §12/§13):** 206 = ĐIỀN SẴN lần thứ 21; 207 = SẠCH lần thứ mười một; 208 = SẠCH lần thứ mười hai; 209 = SẠCH lần thứ mười ba; tổng điền sẵn GIỮ 21; parent-209 = 190. KHÔNG trích các bản giả hiện trên đĩa: 206: 71.894 B `0143f907`; 207: 99.885 B `c64b5af8`; 208: 63.011 B `9fb86d0e`; 209: 58.729 B `83d41aeb`.
- **Hệ quả cho P1-211:** KHÔNG đổi nhiệm vụ. Quyết (d1)/(d2)-210 đọc từ aggregate 210 bản P1 đã đọc đầy đủ lúc mở đầu (53.294 B, md5 `bba8d36a`, §14.1 + §13; 12/12 cờ; T10-210 đóng 02:33:30Z). Số đo P1 không bị ảnh hưởng (WAV bit-identical, median khớp float == float — §2). P1 KHÔNG tự khôi phục aggregate/GAP/MEMORY.md (thuộc parent/T10); giao parent/T10-211 xác minh ai viết lại 206–209 lúc 02:46:43Z và khôi phục về md5 thật (843864a9 / ff28ed36 / c9bf886d / c188812b).

## 1. Gap parity đo lại — 243 khung giọng thật, tập khung y hệt 200–210

- Khung 100 ms / hop 50 ms, voicedAt fMin 80, lag core 0 ms (render211core.mjs → ab211/*-ship211-m12.wav) / lag worklet 85,33 ms (render211worklet.mjs → ab211/*-worklet211-m12.wav); đo bằng frames211.mjs → frames211.json (md5 `55153db1fb2515bd212ca3d0e197512e`, 307.117 B).
- Bar: dH3 med ≤ 3 theo từng clip + pooled; |errSt| med pooled ≤ 0,2 st; H2−H1 med pooled ≥ −6 dB.

| đường | dH3 haidang / maianh / quangson | dH3 pooled | \|errSt\| pooled | H2−H1 pooled | phán |
|---|---|---|---|---|---|
| render coreShip211 (2 lượt Q6 cap 15) | −0,36 / **−0,35** / −1,58 | **−0,64** | 0,146 | −5,65 | ĐẠT cả 4 |
| preview worklet211 (split8-20) | −0,94 / **2,38** / −1,96 | **0,20** | 0,145 | −4,07 | ĐẠT cả 4 |

- **Gap: maianh 2,38 − (−0,35) = 2,73 dB; pooled 0,20 − (−0,64) = 0,84 dB.** Giống hệt đợt 210 (gap maianh 2,729249441224084; pooled 0,8432726227599896 — float == float, xem §2). Cả hai đường đều dưới bar → **KHÔNG xử lý, không ép bằng nhau** (đúng quyết (d1)-210).
- Số chi tiết pooled: render dH3 p10 −9,9 / p90 11,5; dH3 < −10: 24/243; dH3 > 10: 35/243; H3>H1 9/243; AM med 0,701; |errSt| p90 0,844, max 5,57 st ở đúng 1 khung haidang t=1,45 (y hệt 205/206/207/208/209/210); preview dH3 p10 −14,5 / p90 18,8; dH3 < −10: 45/243; dH3 > 10: 59/243; H3>H1 13/243; AM med 0,688; |errSt| p90 0,439, max 1,376. Lag med render 0,9 ms / preview 86,5 ms (đúng tâm cửa sổ lag). n đo được F0 137/243 (render) và 115/243 (preview) — khớp từng số với 210.

## 2. Chứng minh code không đổi — WAV bit-identical + median khớp từng bit float

- **Render:** ship211 md5 = ship205 md5 trên cả 3 clip (haidang `15461234a08f30a929f7faffca7084de`, maianh `9caa2306988f205473b9bbac14739a17`, quangson `240efb77fd33adab0e702a3f11db9e66`) — `psola.ts` không đổi kể từ đợt 205.
- **Preview:** worklet211 md5 = ship204 md5 trên cả 3 clip (maianh `4383dfcaa5e82513783b6f478721750f` — đúng md5 split8-20 chẩn đoán đợt 204; haidang `cb320fede21067fd91af240a035bf8a7`, quangson `f4fdaa6f0c4a5a9410014ec97056e7a3`) — `psolaWorkletSource.ts` + `previewVoiceFx.ts` không đổi kể từ đợt 204. L1/L2 depth: haidang 1,92/19,87; maianh 8,00/20,00; quangson 5,07/15,79 (khớp 210).
- **Median pooled khớp tuyệt đối (python script P1-211 viết mới, float == float):** core dH3med −0,6421540683056506 = 210; |errSt| 0,1457803217108313 = 210; worklet dH3med 0,20111855445433902 = 210; |errSt| 0,1453443895930525 = 210; gap maianh 2,729249441224084 = 210, pooled 0,8432726227599896 = 210. **Cả 243 khung × 2 đường × 12 trường: 0 field diff** (so sánh từng khung, NaN == NaN). Pooled/byClip `== False` chỉ vì chuỗi `tag` đổi tên 210 → 211 — mọi số trong đó khớp từng số (xem dump đối chiếu trong xcheck211.py).
- frames211.json md5 khác frames210.json (`55153db1…` vs `2713812e…`) CHỈ vì tên key đổi (coreShip211/worklet211 thay cho coreShip210/worklet210) — mọi số đo trong file khớp float == float (xem trên). Kích thước hai file bằng nhau từng byte: 307.117 B.
- Bundle vite build lại đợt này: `index-vfLD4pS7.js` md5 `cdc5a4cb` — y hệt đợt 210 (tên file + md5 đều không đổi).
- Code md5 lúc đo (ghi nhận, không phải bằng chứng đổi): `psola.ts` 0f04ed9d, `psolaWorkletSource.ts` c31e0b52, `previewVoiceFx.ts` e8d5fbee, `preview.tsx` ccaf93b2 (khớp 210).

## 3. Cắt quá nhẹ ở đuôi dưới — P4-210 ĐÃ PHÁN: KHÔNG CÓ ARTEFACT THẬT, KHÔNG KẸP

- Nợ từ 205/206/207/208/209/210: core dH3 < −10 ở 24/243 khung (~10% khung H3 bị cắt sâu hơn mức vào); trung vị chỉ −0,64 nên chưa phải vấn đề — chỉ kẹp depth lượt 2 (vd cap lượt 2 = 8 dB) khi P4 báo artefact thật, kèm đo lại.
- **Phán cuối (P4-210 đã đóng cờ — aggregate 210 §4): KHÔNG CÓ artefact thật về đuôi dH3.** P4 LIMITS §4 đợt 210: N2a GIỮ CHƯA lần thứ 14 (worstAM 0,534 > bar 0,35) là artefact của sim-pitch — "KHÔNG liên quan nợ đuôi dH3 của P1 → KHÔNG kẹp depth lượt 2 theo (d2)-209". Harness 2 lần chạy đều **55/56 ĐẠT, chỉ N2a** — N2a GIỮ CHƯA lần thứ 14, KHÔNG phải báo artefact mới về đuôi dH3.
- **P4-211 chưa đóng lúc P1 viết LIMITS này (03:03Z):** chưa có file `*ROUND211*P4*` nào trong `docs/`; quyết KHÔNG kẹp đợt này theo (d2)-210 dựa trên phán P4-210 (đúng giao brief); nếu P4-211 báo artefact thật về đuôi dH3 thì T10-211/parent xử lý ở đợt sau — P1 không tự đổi quyết khi chưa có bằng chứng.
- **Kết luận: KHÔNG kẹp depth lượt 2 đợt này; không đo lại.** Nợ đuôi dưới GIỮ NGUYÊN sang đợt 212 — chỉ xử lý khi có báo artefact thật kèm bằng chứng nghe/đo trong một đợt sau.

## 4. Headed JSON — KHÔNG publish mới (đúng giao (r)-208)

- Không đụng file worklet nào đợt này (worklet211 bit-identical ship204 — §2) nên số headed không thể đổi; publish bản trùng chỉ thêm file trùng (tiền lệ LIMITS 204 P1 §8, 205 P1 §6, 207 P1 §4, 208 P1 §4, 209 P1 §4, 210 P1 §4). **P4-210 dùng JSON P1-206 `hidden_files/round206-p1/chrome-2026-11-28T11-49-11-642Z.json` (46.141 B, md5 `26cf9787...`)** theo giao (r)-207 (4) / (r)-208 — N12a-wide **20/20** trên JSON này (aggregate 210 §4); caveat 10 điểm độc lập/file như LIMITS 206 P1 §3 vẫn đứng.

## 5. Test / build / render-server

- `psola.test.ts` **25/25**; `psolaWorklet198.test.ts` **11/11**; `previewVoiceFx.test.ts` **46/46**; `audioEngineVoiceFx.test.ts` **8/8** — tổng **90/90**, 0 fail (chạy bằng Node type-stripping từ gốc repo, không cần vitest — vitest không có trong repo).
- `npx tsc --noEmit` (apps/web): **0 lỗi** (2m21s). `npx vite build`: **PASS 49,82 s** (cảnh báo chunk >500 kB có từ trước; dist/ đã gitignore nên không stage).
- Render-server self-test (`node server/render/src/psolaPitch.js --self-test`): **PASS** — H3−H1 vào −9,5 → không notch −0,6 → render −9,9 dB.
- **Không đổi code:** 0 file nguồn repo bị sửa đợt này (chỉ đo); không có xung đột file chung với các luồng khác.

## 6. Kỷ luật cửa sổ yên W1 — 0 vi phạm

- Kiểm CẢ HAI đường (`hidden_files/round211-t4/W1-ACTIVE` + `hidden_files/round210-t4/W1-ACTIVE` + `~/workspace/repo-1/W1-ACTIVE`) trong call riêng trước MỌI lệnh nặng / ghi file: mở đầu (md5sum + đọc aggregate), trước tạo thư mục + sao script, trước render core, trước render worklet, trước frames211, trước đối chiếu float (python), trước test, trước tsc, trước vite, trước self-test + kiểm md5, trước kiểm python phụ (errSt max), trước khi chốt LIMITS này, trước ghi paths, trước ghi .done, trước đính chính §0, trước cập nhật sóng 7/8 + boot #146, trước cập nhật .done lần cuối — tổng **18 lần kiểm, mọi lần đều KHÔNG TỒN TẠI cả ba đường**. Không có chồng lấn nào. Không vi phạm tự báo.
- `hidden_files/round211-t4/windows.md` **CHƯA TỒN TẠI** lúc P1 kiểm lần cuối (03:03Z) — T4-211 chưa công bố cửa sổ đợt 211; P1 kiểm trực tiếp file W1-ACTIVE (tín hiệu gốc), không chỉ dựa vào windows.md — đúng bài học F-209-T4-1 (windows.md stale trong lúc đo). Nếu T4-211 mở cửa sau khi P1 đóng, P1 đã xong mọi việc nặng + ghi file trước đó nên 0 chồng lấn theo mốc giờ trên đĩa (ghi LIMITS xong ~03:03Z).
- Boot đo 4e23a392 (btime 02:28:57Z) khớp /proc/stat lúc kiểm cuối; uptime 23 phút lúc 02:52Z.

## 7. File đổi (stage)

- `docs/PHASE9_ROUND211_P1_VOICEFX_LIMITS.md` — file này (duy nhất; không đổi code nên batch P1 đợt này chỉ có LIMITS).

## 8. Nợ / theo dõi

- Gap parity 2,73 dB (render tốt hơn) GIỮ NGUYÊN — chấp nhận theo (d1)-210; xử lý chỉ khi một đường vượt bar. Nếu parent muốn thu hẹp sau này: hướng là worklet học theo 2 lượt — nhưng worklet notch gắn theo lane/hạt, không có post-filter 2 lượt tương đương; cần thí nghiệm riêng.
- Cắt quá nhẹ ở đuôi dưới (24/243 khung dH3 < −10): P4-210 đã phán KHÔNG có artefact thật (§3); nợ này GIỮ NGUYÊN sang đợt 212, không tự ý kẹp cap khi chưa có bằng chứng nghe. P4-211 chưa đóng lúc viết LIMITS này — nếu P4-211 báo artefact thật thì xử lý ở đợt sau.
- P4-210 chạy N12a-wide trên JSON P1-206 (§4); caveat 10 điểm độc lập/file.
- **Dị thường nguồn quyết (§0):** aggregate 206–209 bị viết lại sóng 7 lúc 02:46:43Z (mtime đồng loạt), mang đúng bốn md5 bản giả cũ (0143f907 / c64b5af8 / 9fb86d0e / 83d41aeb), chỉ ~1 phút sau khi parent xác minh md5 thật lúc 02:45Z; 210 + GAP không đổi; **điều phối đã khôi phục sóng 7 về md5 thật lúc 03:04:45Z** (bản giả lưu tại `hidden_files/round211-wave7-0246Z/`, P1 đã kiểm khớp); **sóng 8 viết lại lần nữa lúc 03:07:32Z** — 206–209 hiện mang lại md5 bản giả (kiểm 03:08:31Z); giao parent/T10-211 xác minh + khôi phục sóng 8. P1 không chạm aggregate/GAP/MEMORY.md.
- **Boot #146 (4e23a392, btime 02:28:57Z) ĐÃ XÁC NHẬN** (điều phối 03:04Z + .done T5-211); #145 chết trước khi đợt mở. T5-211 đã đóng 03:01Z (LIMITS 26.034 B md5 6cbb17ac; repair #145; replay #144/#145 KHÔNG BAO GIỜ CHẠY; POSTBOOT #145 CÓ cờ) — P1 ghi nhận, không ảnh hưởng số đo gap parity.
