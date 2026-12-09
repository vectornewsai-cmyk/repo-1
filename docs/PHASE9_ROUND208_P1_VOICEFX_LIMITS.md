# PHASE9 — Đợt 208 — P1: Voice Effects — theo dõi gap parity đảo chiều

- **Luồng:** P1 — Editing Core / preview–render parity (đợt thứ 18 theo hướng mới, lệnh user 15:03 25/11).
- **Mục tiêu (theo (r)-207 (1) + (a1)-207):** (1) theo dõi gap parity đảo chiều 2,73 dB (preview 2,38 vs render −0,35, cả hai dưới bar) — KHÔNG ép bằng nhau, chỉ xử lý nếu một trong hai đường vượt bar; (2) xử lý cắt quá nhẹ ở đuôi dưới CHỈ KHI P4-208 báo artefact thật (kẹp depth lượt 2, vd cap lượt 2 = 8 dB) — kèm đo lại.
- **Kết quả: ĐẠT — KHÔNG SỬA CODE.** Đo lại trên cùng 243 khung giọng thật: render maianh **−0,35** / pooled **−0,64**; preview maianh **2,38** / pooled **0,20**; gap maianh **2,73 dB** (pooled 0,84) — giống hệt đợt 207 từng số (median khớp float == float, xem §2), cả hai đường vẫn DƯỚI bar 3 với biên (preview 0,62; render 3,35). **P4-208 đã đóng (LIMITS đóng băng 19:45:12Z, .done 19:46:25Z) và KHÔNG báo artefact thật** (xem §3) nên không kẹp depth lượt 2. Test **90/90**, tsc 0 lỗi, vite build PASS, render-server self-test PASS.
- **Boot:** đo lường chạy trên boot `77a13500-7fd9-4e58-827d-aaff577d4710`, btime 16:21:32Z 28/11 (epoch 1795882892) — boot #141 đã XÁC NHẬN ở (e)-207, marker 90; CÙNG boot nửa sau đợt 207. **REBOOT GIỮA ĐỢT 208 lúc 18:27:55Z** (boot mới `dca512b6`, #142 ứng viên theo windows.md T4-208) xảy ra SAU KHI toàn bộ công việc đo + test + build của P1 đã xong (self-test kết thúc ~18:21Z) — số đo đợt này thuộc boot #141, không bị reboot ảnh hưởng. P1 không tự gán số hiệu boot, chỉ đối chiếu btime/boot_id với (e)-207 và windows.md T4-208.

## 1. Gap parity đo lại — 243 khung giọng thật, tập khung y hệt 200–207

- Khung 100 ms / hop 50 ms, voicedAt fMin 80, lag core 0 ms (render208core.mjs → ab208/*-ship208-m12.wav) / lag worklet 85,33 ms (render208worklet.mjs → ab208/*-worklet208-m12.wav); đo bằng frames208.mjs → frames208.json (md5 `60a9ffb87e484834d447a9846dbc9c05`).
- Bar: dH3 med ≤ 3 theo từng clip + pooled; |errSt| med pooled ≤ 0,2 st; H2−H1 med pooled ≥ −6 dB.

| đường | dH3 haidang / maianh / quangson | dH3 pooled | \|errSt\| pooled | H2−H1 pooled | phán |
|---|---|---|---|---|---|
| render coreShip208 (2 lượt Q6 cap 15) | −0,36 / **−0,35** / −1,58 | **−0,64** | 0,146 | −5,65 | ĐẠT cả 4 |
| preview worklet208 (split8-20) | −0,94 / **2,38** / −1,96 | **0,20** | 0,145 | −4,07 | ĐẠT cả 4 |

- **Gap: maianh 2,38 − (−0,35) = 2,73 dB; pooled 0,20 − (−0,64) = 0,84 dB.** Giống hệt đợt 207 (gap maianh 2,729249441224084; pooled 0,8432726227599896 — float == float, xem §2). Cả hai đường đều dưới bar → **KHÔNG xử lý, không ép bằng nhau** (đúng quyết (a1)-205/(a1)-206/(a1)-207).
- Số chi tiết pooled: render dH3 p10 −9,9 / p90 11,5; dH3 < −10: 24/243; dH3 > 10: 35/243; H3>H1 9/243; AM med 0,701; |errSt| p90 0,844, max 5,57 st ở đúng 1 khung haidang t=1,45 (y hệt 205/206/207); preview dH3 p10 −14,5 / p90 18,8; dH3 < −10: 45/243; dH3 > 10: 59/243; H3>H1 13/243; AM med 0,688; |errSt| p90 0,439, max 1,376. Lag med render 0,9 ms / preview 86,5 ms (đúng tâm cửa sổ lag).

## 2. Chứng minh code không đổi — WAV bit-identical + median khớp từng bit float

- **Render:** ship208 md5 = ship205 md5 trên cả 3 clip (haidang `15461234a08f30a929f7faffca7084de`, maianh `9caa2306988f205473b9bbac14739a17`, quangson `240efb77fd33adab0e702a3f11db9e66`) — `psola.ts` không đổi kể từ đợt 205.
- **Preview:** worklet208 md5 = ship204 md5 trên cả 3 clip (maianh `4383dfcaa5e82513783b6f478721750f` — đúng md5 split8-20 chẩn đoán đợt 204) — `psolaWorkletSource.ts` + `previewVoiceFx.ts` không đổi kể từ đợt 204.
- **Median pooled khớp tuyệt đối (python, float == float):** core dH3med −0,6421540683056506 = 207; |errSt| 0,1457803217108313 = 207; worklet dH3med 0,20111855445433902 = 207; |errSt| 0,1453443895930525 = 207. n đo được F0 137/243 (render) và 115/243 (preview), H3>H1 9/13 — khớp từng số. (Repo này không phải git repo nên không dùng git diff; bit-identity của WAV + median là bằng chứng thay thế.)
- frames208.json md5 khác frames207.json (`60a9ffb8…` vs `9b6f2327…`) CHỈ vì tên key đổi (coreShip208/worklet208 thay cho coreShip207/worklet207) — mọi số đo trong file khớp float == float (xem trên).

## 3. Cắt quá nhẹ ở đuôi dưới — P4-208 ĐÃ PHÁN: KHÔNG CÓ ARTEFACT THẬT, KHÔNG KẸP

- Nợ từ 205/206/207: core dH3 < −10 ở 24/243 khung (~10% khung H3 bị cắt sâu hơn mức vào); trung vị chỉ −0,64 nên chưa phải vấn đề — chỉ kẹp depth lượt 2 (vd cap lượt 2 = 8 dB) khi P4 báo artefact thật, kèm đo lại.
- **Phán cuối (P4-208 đã đóng cờ — LIMITS `docs/PHASE9_ROUND208_P4_LIMITS.md` 37.753 B, md5 `56f219d68e37a875795b3a179eb6ae2c`, đóng băng 19:45:12Z; .done 2.571 B, 19:46:25Z — .done SAU LIMITS, đúng thứ tự): KHÔNG CÓ artefact thật.** P4 LIMITS §1 ghi rõ: "N2a KHÔNG phải artefact đuôi dH3: N2a là case sim pitch (2-delay) ở 440 Hz — không liên quan tới nợ 'cắt quá nhẹ ở đuôi dưới' (24/243 khung dH3 < −10) của P1. P4 KHÔNG báo artefact thật nào về đuôi dH3 đợt này nên P1 không kẹp depth lượt 2 — đúng giao (r)-207 (1)". Harness 2 lần chạy (18:41:30Z + 19:25:51Z) đều **55/56 ĐẠT, chỉ N2a** — N2a là sim pitch-artifact @440 Hz đứng yên từ đợt 197 (worstAM 0,534 > bar 0,35; bit-identical đợt 206/207), GIỮ CHƯA lần thứ 12 theo quyết (A), KHÔNG phải báo artefact mới về đuôi dH3. Case mới N12b-combing-r3 ĐẠT cả hai lần. P4-207 cũng không ghi nhận artefact nghe được (grep LIMITS P4-207: 0 lần nhắc "artefact"/"nghe").
- **Kết luận: KHÔNG kẹp depth lượt 2 đợt này; không đo lại.** Nợ đuôi dưới GIỮ NGUYÊN sang đợt 209 — chỉ xử lý khi có báo artefact thật kèm bằng chứng nghe/đo trong một đợt sau.

## 4. Headed JSON — KHÔNG publish mới (đúng giao (r)-207 (4))

- Không đụng file worklet nào đợt này (worklet208 bit-identical ship204 — §2) nên số headed không thể đổi; publish bản trùng chỉ thêm file trùng (tiền lệ LIMITS 204 P1 §8, 205 P1 §6, 207 P1 §4). **P4-208 đã dùng JSON P1-206 `hidden_files/round206-p1/chrome-2026-11-28T11-49-11-642Z.json` (46.141 B, md5 `26cf9787...`)** theo giao (r)-207 (4) — N12a-wide **20/20** trên JSON này (P4 LIMITS §3); caveat 10 điểm độc lập/file như LIMITS 206 P1 §3 vẫn đứng.

## 5. Test / build / render-server

- `psola.test.ts` **25/25**; `psolaWorklet198.test.ts` **11/11**; `previewVoiceFx.test.ts` **46/46**; `audioEngineVoiceFx.test.ts` **8/8** — tổng **90/90**, 0 fail (chạy bằng Node type-stripping từ gốc repo, không cần vitest — vitest không có trong repo).
- `npx tsc --noEmit` (apps/web): **0 lỗi** (99,39 s). `npx vite build`: **PASS 33,26 s** (cảnh báo chunk >500 kB có từ trước; dist/ đã gitignore nên không stage).
- Render-server self-test (`node server/render/src/psolaPitch.js --self-test`): **PASS** — H3−H1 vào −9,5 → không notch −0,6 → render −9,9 dB.
- **Không đổi code:** 0 file nguồn repo bị sửa đợt này (chỉ đo); không có xung đột file chung với các luồng khác.

## 6. Kỷ luật cửa sổ yên W1 — 0 vi phạm

- Kiểm CẢ HAI đường (`hidden_files/round208-t4/W1-ACTIVE` + `~/workspace/repo-1/W1-ACTIVE`) trong call riêng trước MỌI lệnh nặng / ghi file: mở đầu, trước render core, trước render worklet, trước frames208, trước test lần 1, trước tsc, trước vite, trước self-test — tổng **8 lần kiểm, mọi lần đều KHÔNG TỒN TẠI cả hai đường**. Không có chồng lấn nào. Không vi phạm tự báo.
- `hidden_files/round208-t4/windows.md` **ĐÃ TỒN TẠI khi kiểm lại 18:55Z** và xác nhận: W1a mở 18:42:14Z, W1b mở 18:49:03Z — cả hai đều SAU lần kiểm W1 cuối của P1 (trước self-test ~18:21Z) và sau toàn bộ công việc nặng của P1; 0 chồng lấn. (Lúc kiểm lần đầu 18:14–18:21Z file chưa tồn tại — T4-208 chưa tạo thư mục — nên chỉ đối chiếu trực tiếp 2 đường W1-ACTIVE.)

## 7. File đổi (stage)

- `docs/PHASE9_ROUND208_P1_VOICEFX_LIMITS.md` — file này (duy nhất; không đổi code nên batch P1 đợt này chỉ có LIMITS).

## 8. Nợ / theo dõi

- Gap parity 2,73 dB (render tốt hơn) GIỮ NGUYÊN — chấp nhận theo (a1)-205/(a1)-206/(a1)-207; xử lý chỉ khi một đường vượt bar. Nếu parent muốn thu hẹp sau này: hướng là worklet học theo 2 lượt — nhưng worklet notch gắn theo lane/hạt, không có post-filter 2 lượt tương đương; cần thí nghiệm riêng.
- Cắt quá nhẹ ở đuôi dưới (24/243 khung dH3 < −10): P4-208 đã phán KHÔNG có artefact thật (§3); nợ này GIỮ NGUYÊN sang đợt 209, không tự ý kẹp cap khi chưa có bằng chứng nghe.
- P4-208 chạy N12a-wide trên JSON P1-206 (§4); caveat 10 điểm độc lập/file.
