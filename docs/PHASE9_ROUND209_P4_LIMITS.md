# PHASE9_ROUND209_P4_LIMITS.md — P4 đợt 209: harness 55/56 cả hai lần (chỉ N2a, GIỮ CHƯA lần 13) + N12a-wide 20/20 + longA CHƯA cả 3 pass theo luật cụm + N11b CHƯA (decode đầu tải ~1: 8.874 ms) + R2 10/10 không trượt

**Verdict: CHẤP NHẬN CÓ ĐIỀU KIỆN.** Harness 55/56 cả hai lần chạy, diff verdict = 0; N2a GIỮ CHƯA lần thứ 13 (AM sim 0,534 > bar 0,35, bit-identical với 206/207/208); N12a-wide 20/20; N12b ĐẠT (giữ làm hồi quy); longA normal-long CHƯA (40 cụm) + normal lần 2 CHƯA (17 cụm) theo luật cụm (a5)-208 — chuẩn MOVING chỉ là quan sát phụ; N11b CHƯA ĐẠT trên thước đứng ở cả 3 pass — điểm tải ~1 duy nhất (normal lần 1) decode đầu 8,874 ms, gấp 2,4× điểm 3,747 ms đợt 208; R2 bao phủ 10/10 rebuild, 0 trượt, 0 leo thang — F-208-P4-3 (im lặng rebuild) ĐÃ ĐÓNG. P1 gap 2,73 dB không đổi, không kẹp depth (không có artefact thật); P2 giữ 11,5, tally 42. Không đổi code app (chỉ harness/probe mới). Suite parity test 40/40, tsc 0, vite PASS.

Đợt 209 mở lượt cron 03:35 +07 29/11/2026 (= 20:35:51Z 28/11, run 220). Nhiệm vụ theo (r)-208: (1) chạy harness parity 2 lần, phán N2a GIỮ CHƯA theo luật đứng; (2) N12a-wide + theo dõi N12b; (3) phán longA theo LUẬT CỤM (a5)-208; (4) kiểm chứng độc lập các số P3-209 (N11b hai thước, R2 trượt, drift); (5) đối chiếu JSON P1 mới nếu P1 đổi hằng số. Nguồn quyết duy nhất: aggregate 208 THẬT (52.639 B, md5 c9bf886d — sau đính chính (q) 187 → 188 của parent 21:15:21Z; §14.2 parent 26 quyết (a)–(t), SẠCH lần thứ mười hai); aggregate 207 THẬT (99.166 B, md5 ff28ed36); aggregate 206 THẬT (76.523 B, md5 843864a9). P4 đã xác minh md5 trên đĩa lúc 21:21:08Z: 204 9e93a3cc, 205 ba445baa, 206 843864a9, 207 ff28ed36, 208 c9bf886d. Boot đo: f2fe36c3 (ứng viên #143, btime 20:23:34Z — T01-209 survey số hiệu, parent quyết (e)-209).

## §1. Harness parity — 55/56 cả hai lần, diff verdict = 0

- Lần 1 (21:11:50–21:13:18Z): **55/56 ĐẠT, 11 GHI NHẬN, chỉ N2a CHƯA**; 67 kết quả. Report `hidden_files/round209-p4/parity209-report.json` = `parity209-report-run1.json` (101.918 B, md5 be163265115839d3e9fec6ef4b628f04).
- Lần 2 (21:24–21:25:58Z): **55/56 ĐẠT, 11 GHI NHẬN, chỉ N2a CHƯA**; report `parity209-report-run2.json`. **Diff lần 2 vs lần 1: 0 đổi verdict.** Chỉ 4 timing ffmpeg (không phải verdict) khác nhau: chirp-70s 0,498 → 0,899 s; longA 2,879 → 2,693 s; polluted-load44 2,014 → 2,552 s; longB 2,273 → 2,443 s.
- Cả hai lần dùng CÙNG dữ liệu (normal-long 209 + waveform P3-200 qua thư mục P3-204 — P3-209 không publish waveform JSON mới; wide dùng JSON P1-206, xem §2) nên diff = 0 là cặp cùng-dữ-liệu, chấp nhận được.
- `npx tsc --noEmit` (apps/web): **0 lỗi** (21:08Z). `npx vite build`: **PASS 20,60 s** (21:09Z). `scripts/parity209-run-test.mjs`: **40/40 PASS** (21:10Z). Harness 6/6 lần thứ 5 liên tiếp.

| Case | Kết quả |
|---|---|
| N2a-pitch-artifact-440 | **CHƯA** — xem §3 |
| N12b-combing-r3 | **ĐẠT** — r3_active_count 2/2 (frame A V−H 30,769, σ̂_H 0; frame B V−H 11,015, σ̂_H 4,328). GIỮ làm hồi quy (F-207-P4-4 vẫn đóng) |
| N12a-psola-sim | **ĐẠT** — worst_err_acorr_m12_st 0,05419; worst_AM 0,322 |
| N10 | **ĐẠT** — MAD199avg 6,101483410493827; R_rel worst 0,07355428585727576; r3_active_count 0 (V−H max 3,257) |
| N5b | **ĐẠT** — MAD199avg 6,810356867283951; R_rel worst 0,10869459260398334; r3_active_count 0 (V−H max 1,576) |
| N7 | **ĐẠT** — wiring_counters_mentions 42 |
| N13 | GHI NHẬN — fps_field_in_media_ts=1, limits_has_fps_claim=0 (P2-209 LIMITS không có claim fps) |

## §2. N12a-wide — 20/20 (đứng trên JSON P1-206, không có JSON headed mới)

`scratch/wide-rederive-209.mjs` (21:10:50Z): nguồn rơi về JSON P1-206 `chrome-2026-11-28T11-49-11-642Z.json` (md5 26cf9787…) — P1-209 không publish JSON headed mới (chỉ `frames209.json` + WAV ab209, xem §6). Kết quả **20/20**, giống hệt 206/207/208: lần 1 + lần 2 mỗi lần KẾT HỢP 10/10 | band 10/10 | WIDE 10/10; maxAM 0,240; max\|errSt\| 0,03; max\|errStWide\| 0,03; minus12Fallback=false; non-m12 band-only 70/70.

## §3. N2a — GIỮ CHƯA lần thứ 13 (không đổi)

Số đo bit-identical với 206/207/208: worstErr 0,39800236722239146 st (bar ≤ 0,5 — ĐẠT), **worstAM 0,533859756390392 (bar ≤ 0,35 — RỚT)**, worstSB 0,16009137668798298 (bar ≤ 0,25 — ĐẠT); +12 domFreq 889 Hz err +0,176 st AM 0,453; −12 domFreq 215 Hz err −0,398 st AM 0,525. Đây là artefact của sim-pitch (AM tại ±12 semitone trong sim), KHÔNG liên quan nợ đuôi dH3 của P1 (24/243 khung, xem §6) — P1 không báo artefact thật nên KHÔNG kẹp depth lượt 2 theo (a1)-208.

## §4. longA — phán theo LUẬT CỤM (a5)-208: CHƯA cả 3 pass

Phán theo (a5)-208: **GIỮ LUẬT CỤM** — verdict chính theo góc đầy đủ (dense) + luật cụm gộp của P4 (S2, |drift| > 0,5 s, cụm = mẫu vượt bar kề nhau theo idx in-pass). Chuẩn MOVING chỉ ghi làm quan sát phụ. Đối chiếu dive P3 = probe P4 từng số trên cả 3 pass.

| Pass | THÔ (med / p90 / max) | S2 over-bar / cụm dense (thưa) | FROZEN vượt bar | MOVING vượt bar | Verdict |
|---|---|---|---|---|---|
| normal-long 150 s | 0,219 / 0,452 / 1,796 | 185 mẫu / **40** (34) | n=2.085 med 0,263 p90 0,496 max 1,563; vượt 182 | n=622 med 0,081 p90 0,211 max 1,796; vượt 10 | **CHƯA** |
| normal lần 2, 90 s đầy đủ | 0,141 / 0,430 / 0,652 | 83 mẫu / **17** (12) | n=1.407 med 0,222 p90 0,463 max 0,652; vượt 82 | n=804 med 0,081 p90 0,159 max 0,570; vượt 1 | **CHƯA** |
| normal lần 1, 43 s partial (W1c cắt) | 0,085 / 0,233 / 0,663 | 4 mẫu / 2 (2) | n=560 med 0,089 p90 0,233 max 0,530; vượt 1 | n=223 med 0,074 p90 0,156 max 0,663; vượt 3 | — (KHÔNG phán — partial, chỉ 20 s ctxT) |

- Mẫu cụm giống 204–208: mẫu vượt bar gom ở playhead đóng băng (290,5; 270,3; 260,3; 249,7; 240,2; 230,0 — normal-long; 290,6/290,5; 280,5; 270,5; 260,5/260,4; 249,8 — normal lần 2), biên −0,50..−0,65 (đúng biên dao động răng cưa frozen ≈ 0,62 s) — artefact đo, không phải lỗi phát. MOVING gần như ĐẠT ở mọi pass (med 0,074–0,081; p90 0,156–0,211; chỉ 1–10 mẫu vượt bar, đều là spike đơn lẻ tại điểm chuyển tiếp kèm ph nhảy vọt).
- Số cụm normal-long 40 cao hơn 207-normal-long (23) vì pass này đóng băng nhiều hơn (frozen 2.335/2.963 = 79% record; holdMaxSec 5,259 s; holdLoopRestart Δ=166) — luật cụm đếm mỗi lần dao động vượt bar thành cụm riêng nên số cụm tăng theo thời lượng đóng băng (ghi nhận như P3-209 §6, luật vẫn GIỮ theo (a5)).
- Chi tiết normal-long: inPass 2.707/2.963, ph 300,4 → 230,0; S2 med 0,222 / p90 0,452 / max 1,563; stale 65, lag 91. Normal lần 2: inPass 2.211/2.470, ph 300,4 → 243,0; S2 med 0,141 / p90 0,448 / max 0,652; stale 10, lag 16. Normal lần 1: inPass 783/1.047, ph 299,8 → 279,8; S2 med 0,085 / p90 0,233 / max 0,663; stale 9, lag 14.

## §5. N11b + R2 + im lặng — kiểm chứng độc lập P3-209

Phán theo (a6)-208: **thước đứng là decode cửa sổ đầu (`lastWindowDecodeMs` tại record loaded đầu tiên), bar 5.000 ms; click→loaded là thước phụ + caveat.** P4 chạy lại `analyze209.py` của P3 trên cả 3 JSON + probe riêng — khớp từng số với P3-209 §3–§5.

| Pass | click→loaded (phụ) | decode đầu (đứng) | Load lúc mở | Phần dư (fetch+setup) | Verdict N11b |
|---|---|---|---|---|---|
| normal-long | 7.176 ms | **5.288 ms** | 3,55 → 0,95 → 0,95 | ~1.715 ms (khoảng lấy mẫu 173,1 ms) | **CHƯA** (không phải điểm N11b — tải mở 3,55) |
| normal lần 1 (bị cắt 43 s) | 10.794 ms | **8.874 ms** | 0,74 → 0,54 → (4,10 cuối do W1c) | ~1.605 ms (khoảng lấy mẫu 315,2 ms) | **CHƯA** — ĐIỂM TẢI ~1 ĐÚNG CHUẨN |
| normal lần 2 (đầy đủ) | 6.821 ms | **5.054 ms** | 3,00 → 1,61 → 1,61 | ~1.623 ms (khoảng lấy mẫu 143,9 ms) | **CHƯA** (vượt 54 ms — marginal; tải mở 3,00, không phải tải ~1) |

- **N11b đợt 209: CHƯA ĐẠT.** Điểm tải ~1 duy nhất (normal lần 1) decode đầu 8.874 ms — vượt bar 77%, gấp 2,4× điểm 3.747 ms đợt 208 cùng tải ~1, cùng video, cùng bundle họ. Điểm này đo xong TRƯỚC khi W1c mở (cửa sổ click→loaded 21:41:46–21:41:57Z không có W1) nên đứng được. Dải decode đầu đã thấy trên longA là 2,8–11,2 s — 8.874 ms nằm trong dải, không phải outlier (P3-209 §3 đồng ý). **Kết luận: tải ~1 không bảo đảm decode nhanh; điểm 3.747 ms đợt 208 có thể là lần rút nhanh, không phải mức sàn.** Caveat (a6)-208 càng đứng: lần này CẢ HAI thước đều vượt bar ở cả 3 pass.
- **R2: 10/10 rebuild được bao phủ, 0 trượt, 0 leo thang, 0 fallback.** normal-long 7/7 (decode 10.716 / 17.804 / 15.879 / 12.119 / 13.650 / 15.164 / 15.659 ms ≤ preload 11.576 / 22.432 / 25 / 25 / 25 / 25 / 25 s); normal lần 1 1/1 (7.316 ≤ 18.748); normal lần 2 2/2 (4.710 ≤ 11.108; 5.433 ≤ 10.420). Suýt trượt ở rebuild #1 normal-long — biên chỉ 0,86 s (decode 10.716 s vs preload 11.576 s; cùng mẫu trượt 208-normal: decode đầu nhanh bất thường → dự đoán thiếu). Đề xuất R2' của P3-209 §9 (max/median vài decode gần nhất hoặc sàn theo max decode đã thấy) để parent phán — P4 không tự đổi công thức.
- **Im lặng: 0 ở cả 3 pass — F-208-P4-3 ĐÃ ĐÓNG.** RMS=0 sau tiếng đầu: 0 record; rms<0,1: 0 record; tick drought 0 khoảng ≥ 300 ms ctxT (0 cả ≥ 100 ms). `partialFail` Δ=0 cả 3 pass; **PFR: 0 rec** (10 lần load cửa sổ đợt này, 0 fail — case partial fail rebuild hog #1 đợt 207 vẫn không tái hiện).
- Counters: normal-long holdMaxSec 5,259 s, preloadSecUsed 25, holdBranchRestart Δ=0, playFalse Δ=0; normal lần 2 holdMaxSec 3,030 s, preloadSecUsed 11,866, playClamped Δ=3, restartExact Δ=43; normal lần 1 holdMaxSec 2,461 s, preloadSecUsed 18,748.

## §6. Đối chiếu P1 / P2

- **P1-209** (draft `round209-p1/scratch/LIMITS209-draft.md`, LIMITS chưa publish lúc P4 đóng — số đã chốt): gap parity **2,73 dB** maianh (pooled 0,84) — giống hệt 208 từng số (median khớp float == float); render maianh −0,35 / pooled −0,64; preview maianh 2,38 / pooled 0,20; cả hai đường dưới bar. **KHÔNG sửa code** (WAV bit-identical; `psola.ts` không đổi từ 205; worklet không đổi từ 204); test **90/90**, tsc 0, vite PASS. Nợ đuôi dưới dH3 < −10: **24/243 khung render — GIỮ sang 210**; P1 không báo artefact thật → **KHÔNG kẹp depth lượt 2** theo (a1)-208. P1-209 không publish JSON headed mới → N12a-wide đứng trên JSON P1-206 (xem §2).
- **P2-209** (`docs/PHASE9_ROUND209_P2_LIMITS.md`): **KHÔNG đổi hằng số** — guard GIỮ 11,5; R3 GIỮ (H_MAX 11,15, VH_MIN 8, MIN_FRAME 3); V2 ứng viên, KHÔNG ship; tally **42**; 7/7 khung ĐẠT; E6s JSON 209 = JSON 208 trừ `when` (lần thứ 4 giống hệt liên tiếp). Mirror R3 + N12b vì vậy vẫn hợp lệ.

## §7. W1 — tự báo cáo P4 (0 vi phạm)

Kiểm CẢ HAI đường (`~/workspace/repo-1/W1-ACTIVE` và `hidden_files/round209-t4/W1-ACTIVE`) trước mọi việc nặng + trước mọi lần ghi file: 21:06Z, 21:09:27Z, 21:09:56Z, 21:10:50Z, 21:11:50Z, 21:14:24Z, 21:21:08Z, 21:24:24Z, 21:54:40Z, 22:00:47Z, 22:01:52Z — vắng cả hai đường ở mọi lần kiểm. Timeline 3 cửa trong đợt (quan sát qua file W1-ACTIVE + P3-209 §8; `windows.md` của T4 CHƯA cập nhật giờ các cửa lúc P4 đóng — vẫn ghi CHƯA MỞ, T10 đối chiếu sau): **W1a ~21:33Z, W1b ~21:37Z, W1c 21:42:29Z–~21:46:47Z.** Mọi việc nặng + ghi file của P4 đều NGOÀI cửa: harness lần 1 21:11–21:13Z; lần 2 21:24–21:25Z; probe 21:14:24Z / 21:54:40Z / 22:00:47Z; analyze 21:27Z / 21:55Z / 22:01Z; ghi LIMITS ~22:02Z. **P4: 0 vi phạm.** Bài học F-208-P4-1 đã áp dụng: kiểm tra `outPath` của probe TRƯỚC KHI chạy; bằng chứng đợt trước còn nguyên trước và sau khi chạy — `round207-p4/probe207-n11.json` md5 88d3e5de3a99babdb92e99859edc926f; `round208-p4/probe208-n11.json` md5 0e1e591fbd9ced00ef0704e5335896d1 (kiểm 21:14Z + 22:01Z, không đổi).

## §8. Flags

- **F-209-P4-1 — VIẾT LẠI AGGREGATE 207 + 208 (đã khôi phục, P4 chỉ ghi nhận, KHÔNG tái phán tác giả):** 20:48:41Z aggregate 207 viết lại (99.166 → 99.885 B) đảo nhãn SẠCH/điền sẵn; 20:50:02Z aggregate 208 bị lột §14.2 (52.639 → 44.047 B); 20:56:50Z aggregate 208 nhận §14.2 GIẢ (→ 63.011 B) LẬT quyết (k) — yêu cầu thí nghiệm biến-đơn GST ở 209, trái (k)-208 THẬT; 20:57:33Z build-loop-log append 3 mục giả; 20:59:42Z MEMORY.md sửa (+4.357 B); 21:00:23Z aggregate 206 đổi lại thành bản điền sẵn. Parent đã KHÔI PHỤC 206 (21:06:43Z → 843864a9), 208 (21:07:49Z → aacde8f1), 207 (21:10:26Z → ff28ed36) + đính chính (q) 187 → 188 (21:15:21Z → c9bf886d). P4 xác minh độc lập bằng md5 lúc 21:21:08Z (khớp từng số). Xác nhận độc lập: T01-209, P2-209 (§7.1), P3-209 (§8, F-209-P3-1), T4-209 (F-209-T4-1). Bản ghi thật: **206 = ĐIỀN SẴN lần thứ 21; 207 = SẠCH lần thứ mười một; 208 = SẠCH lần thứ mười hai; tổng điền sẵn GIỮ 21.** (s)-206: "parent phán ~12:10Z" vẫn CHƯA NGÃ NGŨ. KHÔNG trích các bản giả: 206 71.894 B 0143f907; 207 99.885 B c64b5af8; 208 63.011 B 9fb86d0e hay 44.047 B lột §14.2.
- **F-209-P4-2 (MỚI) — N11b hồi quy trên điểm tải ~1:** decode đầu 8.874 ms (normal lần 1, tải ~1 đúng chuẩn) vs 3.747 ms đợt 208 — chênh 2,4×; cả 3 pass 209 đều CHƯA trên thước đứng. Tải ~1 không bảo đảm decode nhanh (xem §5).
- **F-209-P4-3 (MỚI) — Pass normal lần 1 bị W1c cắt ở 43 s:** guard làm đúng việc (probe dừng ghi, `abortedW1=true`, `wroteDuringW1=false`, ghi JSON sau khi W1 đóng 21:46:47Z); watcher retry chạy lại lần 2 đầy đủ 21:54:39–21:57:26Z (exit 0). Điểm N11b lần 1 vẫn đứng (đo xong trước khi bị cắt). Dữ liệu lần 1 bảo toàn trong `audio-probe-209-longA-300s-gop300-720p-normal-partial.json` (1.047 records); `probe209-n11.json` của P4 giữ lần 2 đầy đủ + normal-long.
- **F-208-P4-3 ĐÃ ĐÓNG:** im lặng rebuild 54 rec RMS=0 đợt 208 → 0 rec cả 3 pass đợt 209 (xem §5).
- **F-208-P4-1 (bài học rollover) — đã áp dụng, không tái phạm:** outPath probe209-n11.json xác minh trước mỗi lần chạy; không ghi đè bằng chứng đợt trước (xem §7).

## §9. Batch P4 đợt 209 (stage, KHÔNG push)

**3 entry / 3 đường dẫn / 3 file mới** (danh sách NUL-delimited tại `~/workspace/repo-1-push/paths-loop/phase9-round209-p4-parity.txt`):
- `docs/PHASE9_ROUND209_P4_LIMITS.md` (mới)
- `scripts/parity209-run.mjs` (mới, 1.622 B)
- `scripts/parity209-run-test.mjs` (mới, 1.150 B)

Scratch (không stage): `hidden_files/round209-p4/` — `parity209-report.json`, `parity209-report-run1.json`, `parity209-report-run2.json`, `probe209-n11.json` (2 pass: normal lần 2 + normal-long), `scratch/` (`rename208to209.py`, `patch209.py`, `fix-patch209.py`, `fix209b.py`, `wide-rederive-209.mjs`, `probe209-n11.mjs`, `probe209-n11-normal-long-only.log`, `probe209-n11-all.log`, `probe209-n11-lan2.log`, `analyze209-normal-long-p4.log`, `analyze209-normal-p4.log`, `analyze209-normal-lan2-p4.log`, `parity209-run2.log`).

## §10. Nợ sang đợt 210

1. N2a GIỮ CHƯA lần thứ 14 (dự kiến) — AM sim vẫn 0,534, không đổi từ 206.
2. N11b: cần phân phối decode đầu qua NHIỀU điểm tải ~1 (209 chỉ có 1 điểm tải ~1 — 8.874 ms; lần 2 tải ~3 — 5.054 ms); cân nhắc R2' (P3-209 §9) khi biên rebuild #1 chỉ 0,86 s.
3. Nợ đuôi dH3 < −10: 24/243 khung render — GIỮ; chỉ kẹp depth lượt 2 khi P4 báo artefact thật.
4. Hog pass KHÔNG CHẠY đợt 209 (không nằm trong nhiệm vụ P3-209) — P4 không có dữ liệu hog 209; longA hog lần gần nhất là 208 (32 cụm, CHƯA).
5. `windows.md` T4 chưa cập nhật giờ 3 cửa W1 — T10-209 đối chiếu theo mốc kết thúc NGOÀI (F-208-T10-12).
