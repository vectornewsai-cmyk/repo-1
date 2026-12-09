# PHASE9 — Đợt 206 — P1: Voice Effects — theo dõi gap parity đảo chiều + publish headed JSON P1-205

- **Luồng:** P1 — Editing Core / preview–render parity (đợt thứ 16 theo hướng mới, lệnh user 15:03 25/11).
- **Mục tiêu (theo (r)-205 (1) + (a1)-205):** (1) theo dõi gap parity đảo chiều 2,78 dB (preview 2,38 vs render −0,4, cả hai dưới bar) — KHÔNG ép bằng nhau, chỉ xử lý nếu một trong hai đường vượt bar; (2) publish headed JSON P1-205 cho P4-206 chạy N12a-wide.
- **Kết quả: ĐẠT cả 2 — KHÔNG SỬA CODE.** Đo lại trên cùng 243 khung giọng thật: render maianh **−0,35** / pooled **−0,64**; preview maianh **2,38** / pooled **0,20**; gap maianh **2,73 dB** (pooled 0,84) — cả hai đường vẫn DƯỚI bar 3 với biên (preview 0,62; render 3,35). Headed JSON P1-205 đã publish: `hidden_files/round206-p1/chrome-2026-11-28T11-49-11-642Z.json` (46.141 B, md5 `26cf9787788c629ad6d9b53bc1e17da4`) — mọi số đo **giống hệt từng field** JSON P1-204. Test **90/90**, tsc 0 lỗi, vite build PASS, render-server self-test PASS.
- **Boot mới:** đo lường chạy trên boot `fc4892ae-7ad1-45f0-9adc-b235e81b9e9b`, btime ~11:13Z 28/11 (uptime 24 phút lúc 11:37Z; 39 phút lúc 11:52Z) — số thứ tự boot (#140?) do T01/T56-206 xác nhận, P1 không tự gán số.

## 1. Gap parity đo lại — 243 khung giọng thật, tập khung y hệt 200–205

- Khung 100 ms / hop 50 ms, voicedAt fMin 80, lag core 0 ms (render206core.mjs → ab206/*-ship206-m12.wav) / lag worklet 85,33 ms (render206worklet.mjs → ab206/*-worklet206-m12.wav); đo bằng frames206.mjs → frames206.json (md5 `d9bcee886dbaf7f3361501cb29b41ede`).
- Bar: dH3 med ≤ 3 theo từng clip + pooled; |errSt| med pooled ≤ 0,2 st; H2−H1 med pooled ≥ −6 dB.

| đường | dH3 haidang / maianh / quangson | dH3 pooled | \|errSt\| pooled | H2−H1 pooled | phán |
|---|---|---|---|---|---|
| render coreShip206 (2 lượt Q6 cap 15) | −0,36 / **−0,35** / −1,58 | **−0,64** | 0,146 | −5,65 | ĐẠT cả 4 |
| preview worklet206 (split8-20) | −0,94 / **2,38** / −1,96 | **0,20** | 0,145 | −4,07 | ĐẠT cả 4 |

- **Gap: maianh 2,38 − (−0,35) = 2,73 dB; pooled 0,20 − (−0,64) = 0,84 dB.** Chênh 0,05 dB so với "2,78" của (a1)-205 chỉ là làm tròn 1 chữ số thập phân khi công bố (205 ghi render maianh −0,4; số exact −0,352) — gap thực chất KHÔNG đổi. Cả hai đường đều dưới bar → **KHÔNG xử lý, không ép bằng nhau** (đúng quyết (a1)-205).
- Số chi tiết pooled: render dH3 p10 −9,9 / p90 11,5; dH3 < −10: 24/243; dH3 > 10: 35/243; H3>H1 9/243; AM med 0,701; |errSt| p90 0,844, max 5,57 st ở đúng 1 khung haidang t=1,45 (y hệt 205); preview dH3 p10 −14,5 / p90 18,8; dH3 < −10: 45/243; dH3 > 10: 59/243; H3>H1 13/243; AM med 0,688; |errSt| p90 0,439, max 1,376. Lag med render 0,9 ms / preview 86,5 ms (đúng tâm cửa sổ lag).

## 2. Chứng minh code không đổi — WAV bit-identical + median khớp từng bit float

- **Render:** ship206 md5 = ship205 md5 trên cả 3 clip (haidang `15461234a08f30a929f7faffca7084de`, maianh `9caa2306988f205473b9bbac14739a17`, quangson `240efb77fd33adab0e702a3f11db9e66`) — `psola.ts` không đổi kể từ đợt 205.
- **Preview:** worklet206 md5 = ship204 md5 trên cả 3 clip (maianh `4383dfcaa5e82513783b6f478721750f` — đúng md5 split8-20 chẩn đoán đợt 204) — `psolaWorkletSource.ts` + `previewVoiceFx.ts` không đổi kể từ đợt 204.
- **Median pooled khớp tuyệt đối (python, float == float):** core dH3med −0,6421540683056506 = q6c15x2 đợt 205; |errSt| 0,1457803217108313 = 205; worklet dH3med 0,20111855445433902 = ship204; |errSt| 0,1453443895930525 = 204. n đo được F0 137/243 (render) và 115/243 (preview), H3>H1 9/13 — khớp từng số. (Repo này không phải git repo nên không dùng git diff; bit-identity của WAV + median là bằng chứng thay thế.)

## 3. Headed JSON P1-205 — ĐÃ PUBLISH cho P4-206

- File: `hidden_files/round206-p1/chrome-2026-11-28T11-49-11-642Z.json` (46.141 B, md5 `26cf9787788c629ad6d9b53bc1e17da4`, publish 11:49:11Z; spec `pitchCurve,harmonicCurve,twoStageOn`, repeat 2; bundle `harness/voicefx-bundle.mjs` rebuild từ cây hiện tại — xem §4).
- **Verify bằng python: 0 field khác biệt** so với JSON P1-204 (`chrome-2026-11-28T06-33-36-545Z.json`, 46.139 B) trên cả 2 run × 2 curve × 40 dòng — kể cả h2mH1, peakWideNH, errStWideNH, nhRelDb, AM. Khác duy nhất: `_elapsedMs` (133.775/114.223 ms vs 26.412/26.741 ms — chạy chậm do tải máy sau reboot, xem §5) và md5 (chỉ vì số elapsed dài hơn 1 chữ số mỗi run: +2 byte).
- Số chính: `minus12Fallback: false`, `psolaFailed: 0`, `psolaUpgraded` 80 → 160, `psolaTwoStageRenders` 10 → 20; −12 pitchCurve errSt 0,03/0,02/0,02/0,01/0,01 st; harmonicCurve 0,01/0,02/0,02/0/0,02 st — max |errSt| toàn lưới 0,03 st, max AM −12 0,24.
- −7 wide-peak (giải thích đợt 204, không phải octave error): h2mH1 **−0,02..−0,23 dB** (H2 ≈ H1); nhRelDb **−27,74..−49,50 dB** mọi dòng; raw errStWide 12,01 còn ở 2 dòng (pitch 660, harmonic 220) — giữ nguyên để audit, P4 đọc kèm h2mH1/nhRelDb.
- **Caveat (như 202–205):** run2 == run1 từng số về pitchCurve/harmonicCurve → bằng chứng độc lập thực chất **10 điểm** trong file này (P4-205 tính 40 điểm vì quét 4 file khác nhau; P4-206 quét file này + file cũ thì cộng theo file, KHÔNG cộng gộp run).
- **Lưu ý cho P4-206:** file này là nguồn N12a-wide mới (thay JSON P1-204); trong thư mục round206-p1 chỉ có ĐÚNG 1 file chrome-*.json nên không cộng nhầm tổng như cảnh báo ở LIMITS 204 P1 §8.

## 4. Bundle headed rebuild — BYTE-IDENTICAL với bản 204

- Lệnh (ghi lại để đợt sau khỏi mò): `esbuild <entry> --bundle --format=esm --outfile=<harness>/voicefx-bundle.mjs`, chạy từ cwd `/home/hatch` (để comment đường dẫn trong bundle in dạng `workspace/repo-1/...` như bản 204).
- **Lần build đầu LỆCH 44 byte** (47.370 vs 47.326 B): 2 nguyên nhân, cả hai đều KHÔNG phải code đổi — (a) entry-206 ban đầu copy entry-199.mjs, re-export thêm `PSOLA_WORKLET_SOURCE` (bản 204 chỉ re-export `previewVoiceFx.ts`); (b) build từ cwd harness nên comment đường dẫn in dạng `../../../../../repo-1/...`. Sửa entry về đúng 1 dòng re-export + build từ `/home/hatch` → bundle md5 `e56136847442419816069ab9d58025df` = **byte-identical với bản 204** (`cmp` PASS). Đây là bằng chứng độc lập thứ ba (cùng §2) rằng code preview không đổi.
- Harness copy từ round204-p1 (cdp-driver.mjs, measure.mjs, page-measure.mjs, page.html, ref.wav — không đổi); entry-206.mjs + voicefx-bundle.mjs + build206.log + headed206.log ở `hidden_files/round206-p1/harness/`.

## 5. Headed lần 1 lỗi khởi động Chrome — retry thành công (không phải lỗi đo)

- Lần 1 (11:44Z): driver timeout sau 20 s chờ `DevTools listening on` — Chrome khởi động chậm (load máy 9,85; lần chạy headed đầu tiên sau reboot, cache lạnh). Chrome mồ côi còn chạy nền (pid 99307) — đã kill trước retry (lưu ý: `pkill -f "chrome-linux64/chrome"` tự match cả shell của chính lệnh đó nên exec đó bị SIGTERM — lần sau kill bằng pid cụ thể hoặc pattern không tự match).
- Lần 2 (11:44:52Z): **thành công**, repeat 1 xong 133.775 ms, repeat 2 xong 114.223 ms — chậm 4–5× so với đợt 204 (~26 s/run) do tải máy cao (load 7–9, 10 luồng đợt 206 chạy song song). Thời gian chạy KHÔNG ảnh hưởng số đo (0 field khác — §3); chỉ ghi nhận để T10/T7 khỏi ngạc nhiên khi thấy elapsed lớn.

## 6. Test / build / render-server

- `psola.test.ts` **25/25**; `psolaWorklet198.test.ts` **11/11**; `previewVoiceFx.test.ts` **46/46**; `audioEngineVoiceFx.test.ts` **8/8** — tổng **90/90**, 0 fail (chạy bằng Node type-stripping từ gốc repo, không cần vitest — vitest không có trong repo).
- `npx tsc --noEmit` (apps/web): **0 lỗi**. `npx vite build`: **PASS 30,30 s** (cảnh báo chunk >500 kB có từ trước; dist/ đã gitignore nên không stage).
- Render-server self-test (`node server/render/src/psolaPitch.js --self-test`): **PASS** — H3−H1 vào −9,5 → không notch −0,6 → render −9,9 dB.
- **Không đổi code:** 0 file nguồn repo bị sửa đợt này (chỉ đo + publish JSON); không có xung đột file chung với các luồng khác.

## 7. Kỷ luật cửa sổ yên W1 — 0 vi phạm

- Kiểm CẢ HAI đường (`hidden_files/round206-t4/W1-ACTIVE` + `~/workspace/repo-1/W1-ACTIVE`) trong call riêng trước MỌI lệnh nặng / ghi file: 11:37:45Z (mở đầu), ~11:40 (trước ghi 3 script), 11:40:44Z (trước render core+worklet), 11:41:11Z (trước frames206), 11:43:31Z (trước esbuild), 11:44:01Z + 11:44:52Z (trước headed lần 1+2), 11:49:28Z (trước test), 11:50:52Z (trước tsc/vite), 11:52:33Z (trước self-test) — tổng **10 lần kiểm, mọi lần đều KHÔNG TỒN TẠI cả hai đường**. Không có chồng lấn nào. Không vi phạm tự báo.
- `hidden_files/round206-t4/windows.md` **chưa tồn tại** trên đĩa lúc kiểm (~11:47Z; T4-206 đã chạy nhưng chưa viết file) — không có gì để đối chiếu ngoài kiểm trực tiếp 2 đường W1-ACTIVE; nếu T4-206 viết windows.md sau, T10 đối chiếu lại theo file đó.

## 8. File đổi (stage)

- `docs/PHASE9_ROUND206_P1_LIMITS.md` — file này (duy nhất; không đổi code nên batch P1 đợt này chỉ có LIMITS).

## 9. Nợ / theo dõi

- Gap parity 2,73 dB (render tốt hơn) GIỮ NGUYÊN — chấp nhận theo (a1)-205; xử lý chỉ khi một đường vượt bar. Nếu parent muốn thu hẹp sau này: hướng là worklet học theo 2 lượt — nhưng worklet notch gắn theo lane/hạt, không có post-filter 2 lượt tương đương; cần thí nghiệm riêng.
- Cắt quá nhẹ ở đuôi dưới (nợ cũ từ 205): core dH3 < −10 ở 24/243 khung (H3 bị cắt sâu hơn mức vào ở ~10% khung); trung vị chỉ −0,64 nên chưa phải vấn đề — nếu P4 thấy artefact nghe được thì cân nhắc kẹp depth lượt 2 (vd cap lượt 2 = 8 dB) ở đợt sau.
- P4-206 chạy N12a-wide trên JSON mới (§3); caveat 10 điểm độc lập/file.
- Quan sát ngoài luồng (không phải việc P1, ghi để T10/main agent biết): trong lúc P1 làm việc, MEMORY.md mất 3 dòng (mục Đợt 202/203/204) lúc ~11:48Z — cùng mẫu demotion hợp lệ của memory system (nhật ký ngày dòng 320: "## Demoted from MEMORY.md (11:48 UTC, run sirun_5b0a5723328248698a83cc82d08f481b)"), nội dung được bảo toàn trong nhật ký ngày; P1 không sửa MEMORY.md. Tiền lệ F-205-T10-4.
