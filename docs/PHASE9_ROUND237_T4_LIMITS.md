# PHASE9_ROUND237_T4_LIMITS.md — T4-237 (đo yên #104 + sổ đề xuất)

- Đợt: 237 (đợt thứ 47 theo hướng mới — Editing Core, Audio Mixer tiếp tục)
- Luồng: T4 (đo yên #104 + sổ đề xuất)
- Boot lúc mở đợt: #188; boot lúc đo: #188 (không reboot trong lúc đo); btime 1796469992 = 11:26:32Z, boot_id `c46bc7b6-ea81-4391-a1fd-c8ac37e7e260` (T4 xác minh trực tiếp từ /proc)
- Hạn cứng: 14:35:51Z 05/12/2026. LIMITS này soạn xong TRƯỚC, kiểm gate CLEAR 12:58:24Z rồi ghi ngay (bài học F-235-T4-13/F-236-T4-13 — không lặp race của đợt 235/236). Mtime file là giờ ghi thật của bản này; T4 KHÔNG ghi số mtime vào nội dung file — số đo stat sau khi ghi báo trong bản nộp cờ của T4.
- Mốc đợt 236 (parent ĐÓNG LẠI, aggregate 93.820 B / `414df610`, 17 bullet (a)–(q), đã kiểm lại lúc mở đợt: md5 khớp): yên #103 1/1 ĐẠT; chuỗi 0-valid GIỮ 0; P3' 65 → 66; median n=61, mean 48,1393; sổ đề xuất 187/190 distinct, occ 276/295 — CHƯA THĂNG CẤP; labellag (b) + lag5 đều chuỗi 0; DECODE chuỗi 39; W1 chuỗi 0.

## §1. Verdict — Yên #104: 0/1 — KHÔNG ĐẠT (hết 3 attempt, không có lượt hợp lệ)

- **F-237-T4-1: Yên #104 0/1 KHÔNG ĐẠT.** Cả 3 attempt đều chạy xong 20/20 (exit 0), KHÔNG attempt nào wedged, nhưng KHÔNG attempt nào hợp lệ:
  - Att1: LOP B VI PHẠM (B2 — load1 max 6,03; 71 spike ≥3,0, 40 spike rơi vào cửa đo, 48 spike vượt 4) + tickCost median 79,0 ms > 60 → nhiễm tải, KHÔNG tính verdict.
  - Att2: LOP B VI PHẠM (B2 — load1 max 5,51; 49 spike, 20 trong cửa đo, 24 vượt 4) + tickCost median 82,0 ms > 60 → nhiễm tải, KHÔNG tính verdict.
  - Att3: LOP B ĐẠT 5/5 (load1 max 3,85; 17 spike, 0 vượt 4) NHƯNG tickCost median 64,0 ms > 60 → fail-closed theo quyết parent đợt 146 §12.3(j) (F-146-T4-1), KHÔNG tính verdict.
  - Hết ngân sách 3 attempt/đợt; poller thoát exit 11 lúc 12:49:17Z. Chuỗi 0-valid 0 → 1 (đề xuất, parent quyết — tiền lệ đợt 179: đợt 0-valid đầu tiên sau khi đứt thì chuỗi tính lại từ 1).
- Sổ đề xuất: **188/191 distinct, occ 280/299 — CHƯA THĂNG CẤP** (đề xuất, parent quyết riêng; xem §3).
- Labellag (b) + lag5: không có lượt hợp lệ → cả hai chuỗi 0 GIỮ 0 (xem §4; số liệu 3 attempt chỉ là chẩn đoán, không tính vào chuỗi).
- **F-237-T4-5: P1/P3-A1/P7 chỉ là chẩn đoán (không có lượt hợp lệ nên không tính chuỗi):** att2 P1 YẾU / P3-A1 YẾU / P7 ĐÚNG (n=1); att3 P1 SAI (3/3, p=0,0143) / P3-A1 SAI (2/3, p=0,161) / P7 ĐÚNG; att1 không có seq nên không tính được.
- **F-237-T4-13: DECODE — 0 vi phạm.** 2 cửa DECODE quan sát trong phiên poll (#1 11:50:49–11:53:52Z ~183 s; #2 11:54:37–12:29:24Z ~2087 s); mọi lần ghi của T4 đều ngoài cửa (xem §7.3).
- **F-237-T4-14: T4 TỰ BÁO THIẾU KIỂM GATE — 1 lần sửa script quét không kiểm gate riêng trước (thủ tục thiếu, thực chất SẠCH).** Xem §7.3 — đề xuất parent phán KHÔNG VI PHẠM.
- **F-237-T4-15: GAP đổi trong lúc T4 đo** (11:44:48Z, 1.668.249 → 1.692.759 B — công việc GAP §164/§165 của T01-237 theo bàn giao; agg-234/235/236 KHÔNG đổi; xem §7.3).
- **F-237-T4-16: Header poller ghi deadline cũ 10:30Z** (lỗi text do sót khi đổi đợt; DEADLINE_S thật là 13:30Z — hành vi poller đúng, thoát do hết ngân sách lúc 12:49:17Z, trước hạn cắt).

## §2. Attempt 1/3 — bảng chi tiết (boot #188, `c46bc7b6`)

### Attempt1 — exit 0, 20/20, LOP B VI PHẠM (nhiễm tải), KHÔNG tính verdict

| Hạng mục | Giá trị |
|---|---|
| Cửa W1a | 12:29:25–12:33:15Z (marker att1 12:29:25.458Z; attempt-done 12:33:15.837Z) |
| Probe-start / JSON 20/20 | 12:29:28Z / 12:31:15Z |
| Flip | wallMs=35.723 (sau pass 5) |
| Inner-end | 12:33:11Z (sampler) / 12:33:15Z (attempt-done), probe_exit=0 |
| tickCost | n=436, median 79,0 ms (p90 100,5; max 175; min 32) — > 60, KHÔNG đạt |
| Hậu flip | n=325, median 79,0 ms |
| Coverage | (c2)=0 — không có seq |
| LOP B | **VI PHẠM** (B2: load1 max 6,03) |

#### LOP B attempt1 — VI PHẠM (chỉ B2)

| Lớp | Kết quả | Chi tiết |
|---|---|---|
| B1 | ĐẠT | load5 cuối 2,40 ≤ 2,5 |
| B2 | VI PHẠM | load1 max 6,03 > 4; 71 spike ≥3,0 (40 trong cửa đo, 48 vượt 4) |
| B3 | ĐẠT | không reboot trong attempt |
| B4 | ĐẠT | dpkg delta 0, pgrep apt/dpkg 0 |
| B5 | ĐẠT | RAM min 853 MB, 0 mẫu <500 MB, 24 mẫu <1024 MB |

- B2 ps-before/after (process phân tích của luồng khác trong cửa): T9 `sampler-autotrigger.py --round-dir autotrigger-live/round237-t9 --dry-run` (pid 77515); T2 gate-write + eperm-sweep/evidence-check/m56/hole-recheck (pid 91873, 105920–105921, 106084 — P3 analysis `json.load` các file audio-probe-237); vite T4-237 (106253/106270 — của chính T4).
- (c2) seqs: [] (không có); stall: không kiểm được; P1/P3-A1/P7: không kiểm được (không có seq).
- Labellag (b) chẩn đoán (skippedLatest=0): n=366, median 0f, p90 2f, max 5f, min −15f, ≥5f: 2, ≥10f: 0, lag<0: 123 — KHÔNG tính chuỗi (attempt không hợp lệ).
- Lag5 chẩn đoán: 1 event (3 occ, seq 262–264, M=[54], lag max +5f) — KHÔNG tính chuỗi.

### Attempt2 — exit 0, 20/20, LOP B VI PHẠM (nhiễm tải), KHÔNG tính verdict

| Hạng mục | Giá trị |
|---|---|
| Cửa W1b | 12:36:35–12:40:32Z (marker att2 12:36:35.640Z; attempt-done 12:40:32.838Z) |
| Probe-start / JSON 20/20 | 12:36:40Z / 12:38:30Z |
| Flip | wallMs=38.686 (sau pass 5) |
| Inner-end | 12:40:27Z (sampler) / 12:40:32Z (attempt-done), probe_exit=0 |
| tickCost | n=387, median 82,0 ms (p90 109,0; max 188; min 32) — > 60, KHÔNG đạt |
| Hậu flip | n=289, median 80,0 ms |
| Coverage | 1/1 |
| LOP B | **VI PHẠM** (B2: load1 max 5,51) |

#### LOP B attempt2 — VI PHẠM (chỉ B2)

| Lớp | Kết quả | Chi tiết |
|---|---|---|
| B1 | ĐẠT | load5 cuối 2,32 ≤ 2,5 |
| B2 | VI PHẠM | load1 max 5,51 > 4; 49 spike ≥3,0 (20 trong cửa đo, 24 vượt 4) |
| B3 | ĐẠT | không reboot trong attempt |
| B4 | ĐẠT | dpkg delta 0, pgrep apt/dpkg 0 |
| B5 | ĐẠT | RAM min 1.327 MB, 0 mẫu <500 MB, 0 mẫu <1024 MB |

- (c2) seqs **[279]**; stall **1/1 ĐẠT** (stall_truoc 2).
- **P1 YẾU** (1/1, p=0,5109 — n=1, không đủ luật DEF §3); **P3-A1 YẾU** (1/1, p=0,3421); **P7 ĐÚNG** (tre ≥+1f: 0).
- Labellag (b) chẩn đoán (skippedLatest=0): n=328, median 0f, p90 3f, max 4f, min −22f, ≥5f: 0, ≥10f: 0, lag<0: 121 — KHÔNG tính chuỗi.
- Lag5 chẩn đoán: **0 event** (0 occ lag ≥+5f) — KHÔNG tính chuỗi.

### Attempt3 — exit 0, 20/20, LOP B ĐẠT 5/5 NHƯNG tickCost 64,0 > 60, KHÔNG tính verdict

| Hạng mục | Giá trị |
|---|---|
| Cửa W1c | 12:44:53–12:48:33Z (marker att3 12:44:53.491Z; attempt-done 12:48:33.748Z) |
| Probe-start / JSON 20/20 | 12:44:54Z / 12:46:33Z |
| Flip | wallMs=31.997 (sau pass 5) |
| Inner-end | 12:48:30Z (sampler) / 12:48:33Z (attempt-done), probe_exit=0 |
| tickCost | n=492, median 64,0 ms (p90 91,0; max 183; min 30) — > 60, KHÔNG đạt (fail-closed F-146-T4-1) |
| Hậu flip | n=362, median 64,5 ms |
| Coverage | 3/3 |
| LOP B | **ĐẠT 5/5** |

#### LOP B attempt3 — ĐẠT 5/5

| Lớp | Kết quả | Chi tiết |
|---|---|---|
| B1 | ĐẠT | load5 cuối 1,67 |
| B2 | ĐẠT | load1 max 3,85 ≤ 4; 17 spike ≥3,0 (10 trong cửa đo), 0 spike vượt 4 |
| B3 | ĐẠT | không reboot trong attempt |
| B4 | ĐẠT | dpkg delta 0, pgrep apt/dpkg 0 |
| B5 | ĐẠT | RAM min 3.228 MB, 0 mẫu <500 MB, 0 mẫu <1024 MB |

- (c2) seqs **[279, 360, 361]**; stall **3/3 ĐẠT** (stall_truoc 6, 3, 4).
- **P1 SAI** (3/3, p=0,0143414 — không đạt p<0,01 theo luật DEF §3); **P3-A1 SAI** (2/3, p=0,161248); **P7 ĐÚNG** (tre ≥+1f: 0).
- Labellag (b) chẩn đoán (skippedLatest=0): n=452, median 0f, p90 3f, max 5f, min −15f, ≥5f: 2, ≥10f: 0, lag<0: 95 — KHÔNG tính chuỗi.
- Lag5 chẩn đoán: 1 event (2 occ, seq 361/362, M=[24], lag max +5f) — KHÔNG tính chuỗi.

## §3. Sổ đề xuất — 188/191 distinct, occ 280/299 (CHƯA THĂNG CẤP)

- **F-237-T4-2: Sổ đề xuất 188/191 distinct, occ 280/299.** Ghi union (c2) cả 3 attempt (tiền lệ F-232-T4-2: lượt không hợp lệ vẫn ghi seq vào proposed):
  - Att1 (nhiễm tải, chẩn đoán): seqs [] — 0 seq mới, không đổi sổ.
  - Att2 (nhiễm tải): seqs [279], stall 1/1 ĐẠT, occ 1/1 — 279 ĐÃ CÓ trong sổ (không cộng distinct, chỉ cộng occ).
  - Att3 (LOP B ĐẠT, tickCost vượt): seqs [279, 360, 361], stall 3/3 ĐẠT, occ 3/3 — mới [361] (proposed) / [361] (variant); 279 và 360 đã có trong sổ.
  - Cộng dồn: distinct 187/190 → 188/191 (+1/+1); occ 276/295 → 280/299 (+4/+4). **CHƯA THĂNG CẤP** (đề xuất — parent quyết riêng).
- Cách ghi: chạy `distinct-seq-237.py` 3 lần nối tiếp mỗi chuỗi — att1 → att2 → att3 — để `per_round[237]` là attempt3 (lượt tốt nhất: LOP B ĐẠT, chỉ vượt tickCost). `valid_rounds_p3` trong sổ 60 → 63 (3 lần chạy; số lượt-chạy-đóng-góp, KHÔNG phải số lượt hợp lệ đứng — cùng quy ước đã ghi ở §3 đợt 236).
- Biến thể nếu không chấp nhận 230-proposed (chạy nối từ ledger-236-variant-no230): **182/185 distinct, occ 272/291**.
- File: `distinct-seq-ledger-237-proposed.json`, `distinct-seq-ledger-237-variant-no230.json`, `distinct-seq-237-out.txt` (log 6 lần chạy: 3 proposed + 3 variant), các ledger trung gian `distinct-seq-ledger-237-intermediate-att{1,2}(-variant-no230).json`.

## §4. Median chain / labellag / lag5

- **F-237-T4-3: Median chain GIỮ NGUYÊN — n 61, mean 48,1393 ms; min 39,0; max 60,0; over_60 0. P3' GIỮ 66 (đề xuất, parent quyết); gap với P3' (66) GIỮ 5.** Không có lượt hợp lệ mới trong đợt 237 (att1/att2 LOP B vi phạm, att3 tickCost 64,0 > 60). Chuỗi 0-valid 0 → 1 (đề xuất, parent quyết).
- Ledger xcheck: khop 10/47, lech 2 (lịch sử 141/142 — giống hệt 234/235/236); problems chỉ là các round 128–129 thiếu attempt-done (đã biết) + round 190/223 không có thư mục (đã biết) + round 237 có 0 lượt hợp lệ (mới, xem danh sách dưới).
- verified_core: n=61, mean 48,1393; claimed P3' 66; gap 5 KHÔNG ĐỔI. Đợt 237 vào danh sách "0 lượt hợp lệ (139–237)" cùng 139–144, 146, 147, 149, 150, 154–156, 166, 173, 182, 186, 188, 190, 192–194, 196, 199, 203, 205–209, 211, 213, 214, 216–226, 229, 230, 232, 234.
- **F-237-T4-4: Labellag (b) + lag5 — cả hai chuỗi 0 GIỮ 0 (không có lượt hợp lệ để tính).**
  - Labellag (b) skippedLatest=0, chẩn đoán: att1 2 occ ≥5f (n=366); att2 0 occ (n=328); att3 2 occ ≥5f (n=452). KHÔNG tính vào chuỗi.
  - Lag5 chẩn đoán: att1 1 event (3 occ); att2 0 event; att3 1 event (2 occ). KHÔNG tính vào chuỗi.
- File: `median-chain-237.json` (ghi 12:51:58Z, khe sạch), `distinct-seq-237-out.txt`.

## §5. B2 / spike

- Spike report (ngưỡng load1 ≥3,0):
  - Att1: **71 spike** (sampler n=109, load1 max 6,03); 40 spike trong cửa đo, 48 spike vượt 4.
  - Att2: **49 spike** (sampler n=110, load1 max 5,51); 20 spike trong cửa đo, 24 spike vượt 4.
  - Att3: **17 spike** (sampler n=106, load1 max 3,85); 10 spike trong cửa đo, 0 spike vượt 4 — LOP B ĐẠT nhưng tickCost vẫn vượt 60 (tải nền còn cao trong cửa đo: load1 3,03–3,85 suốt nửa sau cửa đo).
- File: `spike-report-237-out.txt` (ghi 12:52:06Z, khe sạch).
- Cửa W1 (spike-report xác nhận từ sampler): att1 12:29:25–12:33:15Z (probe-start 12:29:28Z, JSON 20/20 12:31:15Z, inner-end 12:33:11Z); att2 12:36:35–12:40:32Z (probe-start 12:36:40Z, JSON 20/20 12:38:30Z, inner-end 12:40:27Z); att3 12:44:53–12:48:33Z (probe-start 12:44:54Z, JSON 20/20 12:46:33Z, inner-end 12:48:30Z).

## §6. Boot / POSTBOOT / REDO / scripts

- **F-237-T4-6: Không reboot trong lúc đo.** Boot #188 suốt 3 attempt: btime 1796469992 = 11:26:32Z, boot_id `c46bc7b6-ea81-4391-a1fd-c8ac37e7e260` (T4 xác minh trực tiếp từ /proc lúc mở đợt và lúc đóng). Boot #187 sống **7.006 s** (1796469992 − 1796462986); reboot #187→#188 KHÔNG lên kế hoạch, lần thứ 7 liên tiếp (xảy ra trước khi đợt mở, lúc parent đóng 236).
- **F-237-T4-7: Gate0 = T4-check-only (dự phòng) cả 3 lần mở cửa — cờ T5 KHÔNG BAO GIỜ xuất hiện trong đợt này.** `round237-t56/POSTBOOT_PASS` không tồn tại (kiểm lúc 12:34Z, 12:52Z, 12:55Z); file duy nhất của T56 là `POSTBOOT_FAIL` — nhưng đó là verdict cho boot **#187** (replay không chạy trên #187, lib 6/6 thiếu; xem LIMITS T56-237), kèm câu "POSTBOOT #188 thuộc T56-238 (watcher-237 chỉ quan sát; check-only 11:50:24Z exit 0)". T4 áp dụng đúng quyết parent đợt 143 §12.2(j): khi không có cờ T5 khớp boot hiện tại thì check-only CỦA CHÍNH T4 PASS + tuổi ≤3 poll được tính là gate0 đạt. Check-only của T4: PB=0 tại poll #62 (age 0, mở att1 12:29:25Z), poll #66 (age 1, mở att2 12:36:34Z), poll #71 (age 2, mở att3 12:44:53Z). Cờ T5 fallback `round235-t56/POSTBOOT_PASS` tồn tại nhưng mtime cũ (trước boot #188) → "cu(mtime-cu)" cả 71 poll, KHÔNG tính.
- **F-237-T4-8: Poller 1 instance đo thật (71 poll, exit 11 lúc 12:49:17Z) + 0 test.** KHÔNG CHẠY POLL_TEST — bỏ qua có ý để tránh tải WebKit trong khe tách pha P2 (thử nghiệm (A), parent (n)-235): poller giữ cửa đóng + bỏ qua check-only đến 12:10:00Z (các poll #1–#24 đều ghi "check-only BO QUA (khe tach-pha P2)"). Hạn cắt poller 13:30Z không tới (thoát do hết ngân sách 3 attempt lúc 12:49:17Z).
- **F-237-T4-10: Không có lỗi setup.** `check-files-237.sh` PASS trước setup (~11:43Z) và trước cả 3 attempt (mọi md5 khớp: probe 4291e539, b.json 078938cf, vite config e3e874e1, 10 analyzer; preview.tsx 4ee77197 == tree-md5.txt) — quy tắc đợt 158 đã tuân thủ.
- **F-237-T4-11: 5 script T4-227 md5 nguyên** (f9b49ec0 run-attempt-227.sh, ca232bcc run-analyzers-227.sh, 65d26aa2 distinct-seq-227.py, adadb0d5 spike-report-227.py, 9825de19 check-files-227.sh — kiểm lại trong `round227-t4/`).
- REDO: T4 không kiểm thêm trong đợt này (F-226-T8-9 ĐÃ ĐÓNG WONTFIX-by-design bởi parent (k)-233).
- **F-237-T4-16: Header poller ghi deadline cũ.** Dòng mở đầu poll-t4.log ghi "deadline=2026-12-05T10:30:00Z" (sót khi đổi đợt 236→237 — chỉ dòng text này; `DEADLINE_S` thật là 13:30Z, mọi thông báo hết hạn trong script đều ghi 13:30Z). Không ảnh hưởng hành vi: poller thoát do hết ngân sách 3 attempt lúc 12:49:17Z, trước hạn cắt 41 phút. T4 ghi nhận để đời sau sửa dòng header khi nhân bản script.

## §7. Poll / W1 / DECODE

### §7.1 Poller

- Instance 2 (đo thật; instance 1 là poll-test — không chạy đợt này): 71 poll, 11:43:11–12:44:53Z; RAM 397–4.789 MB (≥1024: 58/71; <500: 1/71; 500–1023: 12/71); load1<2 36/71, load5<2 19/71, blockers>0: 11, apt>0: 0; gate0 T4-check-only 10 poll, không-đạt 61; lock không 71/71; dpkg 1519 → 1519; load1<2 + load5<2 + RAM≥1024 đồng thời: 13/71.
- Không có instance test (xem F-237-T4-8).
- Cửa DECODE quan sát trong phiên poll (poll flag): **#1 11:50:49–11:53:52Z (~183 s)** và **#2 11:54:37–12:29:24Z (~2087 s)** — xem `decode-windows-237.txt` (poller ghi lúc thoát 12:49:17Z). Cửa #2 trùng với marker DECODE-MEASURING của P3 driver-237 (đặt 11:53:56Z, gỡ 12:29:04Z khi driver kết thúc bình thường — xem driver-237.log).
- Sau khi poller thoát (12:49:17Z): T4 không quan sát thêm cửa DECODE nào (không còn phiên poll); marker DECODE-MEASURING vẫn vắng lúc kiểm cuối 12:58:24Z.

### §7.2 Quét W1 (3 cửa W1a/W1b/W1c)

- Quét trong: **366.561 file**; quét ngoài độc lập: **366.563 file** (chênh 2 file do file mới sinh giữa hai lần quét; hits Y HỆT nhau).
- mtime trong cửa: repo-1: W1a=0, W1b=0, W1c=0 cả hai lần quét. hidden_files (trừ round237-t4): W1a=2, W1b=0, W1c=2 cả hai lần quét.
- Birth-time trong cửa (độ hạt giây): W1a 13, W1b 11, W1c 12 cả hai lần quét (10 file của chính T4 + file của luồng khác — xem chi tiết dưới).
- **F-237-T4-9: 9 ứng viên W1 — parent/T10 phán, T4 không tự phán** (tất cả đều là file của luồng khác, KHÔNG có file repo-1 nào; 5 ở W1a, 1 ở W1b, 3 ở W1c):
  1. **P1**: `round237-p1/scratch/ddk237.mjs`, mtime **12:29:28.838Z** trong W1a (12:29:25.458–12:33:15.837Z); birth 11:50:01Z (ngoài cửa).
  2. **P1**: `round237-p1/scratch/ddk237-v2s.mjs`, mtime **12:29:28.837Z** trong W1a; birth 11:50:01Z (ngoài cửa).
  3. **P3**: `round237-p3/analysis237-nohup.out`, birth **12:29:31.849Z** trong W1a; mtime 12:40:46Z (ngoài cả 3 cửa).
  4. **P3**: `round237-p3/analysis237.log`, birth **12:29:31.863Z** trong W1a; mtime 12:44:27Z (ngoài cả 3 cửa).
  5. **P1**: `round237-p1/ddk237-v2s-run.log`, birth **12:29:36.431Z** trong W1a; mtime 12:35:11Z (ngoài cả 3 cửa).
  6. **P1**: `round237-p1/buf/a-ddk-6.wav`, birth **12:36:35.949Z** trong W1b (12:36:35.640–12:40:32.838Z) — chỉ 309 ms sau marker att2; mtime 12:42:07Z (ngoài cửa).
  7. **T9**: `round237-t9/b2-spikes.log`, mtime **12:46:46.759Z** trong W1c (12:44:53.491–12:48:33.748Z); birth 11:43:09Z (ngoài cửa).
  8. **P1**: `round237-p1/scratch/analyze237.py`, birth = mtime **12:47:17.077Z** trong W1c.
  9. **P1**: `round237-p1/scratch/kfvol237.mjs`, birth **12:46:15.721Z** trong W1c; mtime 12:51:01Z (ngoài cửa).
- Không phải vi phạm (ghi rõ để parent/T10 khỏi mất công — đã chứng minh bằng birth/mtime phụ-giây):
  - 10 file của chính T4 trong mỗi cửa (ps-before/after, dpkg-lines-before, apt-history-before, marker, vite-5187 log, load-mid log, run-webkit log, preview JSON, stop-sampler) — sinh bởi chính attempt, đúng luật.
- File quét: `scan-windows-237-out.txt`, `scan-windows-237-outer-out.txt` (cả hai ghi 12:54–12:55Z, khe sạch — xem §7.3).

### §7.3 DECODE — 0 vi phạm + 1 thiếu kiểm gate (thủ tục) + GAP đổi trong lúc đo

- **F-237-T4-13: DECODE — 0 VI PHẠM.** Hai cửa DECODE trong phiên poll (#1 11:50:49–11:53:52Z; #2 11:54:37–12:29:24Z). Trong cửa #1 và #2, poller chỉ ghi qua log_write có đệm (F-227-T4-2) — các dòng poll trong cửa được đệm trong bộ nhớ và xả ra file SAU khi marker gỡ (poll #15 11:53:52Z và poll #62 12:29:24Z); check-only BỎ QUA ở mọi poll trong cửa; snapshot ps chỉ chạy qua pipe (không ghi file); không có lần ghi file nào của T4 trong cả hai cửa. Mọi lần ghi hậu xử lý của T4 (distinct-seq 12:51:47Z, median-chain 12:51:58Z, spike/stats 12:52:06–12:52:46Z, scan out 12:54–12:55Z, LIMITS này) đều SAU khi cửa #2 đóng (12:29:24Z) và đều có kiểm gate CLEAR riêng trước mỗi lần ghi (12:51:18Z, 12:51:52Z, 12:52:02Z, 12:52:41Z, 12:54:37Z, 12:55:09Z, 12:58:24Z) — TRỪ 1 lần sửa script quét xem F-237-T4-14.
- **F-237-T4-14: T4 TỰ BÁO THIẾU KIỂM GATE — sửa `scan-windows-237.py` + `scan-windows-237-outer.py` (đổi WINS sang 3 cửa 237) lúc ~12:50Z mà KHÔNG chạy `gate237.sh` riêng trước.** Đây là thiếu sót THỦ TỤC (quy tắc mới từ 235: kiểm gate sát từng lệnh ghi, tách riêng lệnh kiểm và lệnh ghi). Về THỰC CHẤT: không có cửa DECODE nào mở trong lúc sửa — bằng chứng: (1) driver-237.log ghi marker ĐẶT 11:53:56Z, GỠ 12:29:04Z (driver kết thúc bình thường), KHÔNG tạo lại sau đó; (2) marker vắng lúc kiểm 12:34:39Z và 12:51:18Z; (3) poll log decode-flag=0 ở mọi poll #62–#71 (12:29:24–12:44:53Z); (4) không có driver P3 nào chạy sau 12:29:04Z. Đề xuất parent phán **KHÔNG VI PHẠM** (chỉ nhắc thủ tục). Nội dung 2 file sửa đúng (WINS 3 cửa đã đối chiếu với marker/attempt-done phụ-giây; kết quả quét trong/ngoài khớp nhau).
- **F-237-T4-15: GAP đổi trong lúc T4 đo — ghi nhận, KHÔNG phán nguồn gốc.** Lúc T4 đọc baseline (~11:41Z): GAP 1.668.249 B / `5f602483` (theo brief đợt 237). Lúc T4 kiểm lại (12:55Z): GAP **1.692.759 B / `dec055a5`**, mtime **11:44:48Z** (+24.510 B). Lần ghi GAP 11:44:48Z rơi vào lúc poll #2–#3 của T4 (11:43:57–11:44:43Z) — TRƯỚC mọi cửa W1 (W1a mở 12:29:25Z) nên không ảnh hưởng quét W1. Nội dung đổi là công việc GAP §164/§165 của T01-237 theo đúng bàn giao đợt (survey #187/#188 + GAP §164/§165 → T01). Agg-234 (61.789 B / `006b7c5d`, mtime 11:25:17Z), agg-235 (82.393 B / `bb7c312c`, mtime 11:25:34Z), agg-236 (93.820 B / `414df610`, mtime 11:36:34Z) đều KHÔNG đổi trong lúc T4 đo. Các số nền T4 dùng không ảnh hưởng.
- **F-237-T4-12 (quy trình gate của T4):** kiểm 6 marker + soạn trước/ghi ngay; 7 lần kiểm gate CLEAR riêng trước các lần ghi hậu xử lý (12:51:18Z, 12:51:52Z, 12:52:02Z, 12:52:41Z, 12:54:37Z, 12:55:09Z, 12:58:24Z); 0 lần kiểm gate BLOCKED trong lúc đo; 1 lần thiếu kiểm riêng trước khi sửa script (xem F-237-T4-14).

## §8. Nguồn / F-numbers / handoff cho T10 và parent

### F-numbers T4-237 (tóm tắt)

| Số | Nội dung |
|---|---|
| F-237-T4-1 | Yên #104 0/1 KHÔNG ĐẠT — att1/att2 LOP B vi phạm (B2), att3 tickCost 64,0 > 60; hết 3 attempt; chuỗi 0-valid 0 → 1 (đề xuất) |
| F-237-T4-2 | Sổ đề xuất 188/191, occ 280/299 — CHƯA THĂNG CẤP; biến thể 182/185, occ 272/291; seq mới 361 |
| F-237-T4-3 | Median n GIỮ 61, mean GIỮ 48,1393; P3' GIỮ 66; gap GIỮ 5; chuỗi 0-valid 0 → 1 |
| F-237-T4-4 | Labellag (b) + lag5 — cả hai chuỗi 0 GIỮ 0 (không có lượt hợp lệ; số liệu 3 attempt chỉ là chẩn đoán) |
| F-237-T4-5 | P1/P3-A1/P7 chẩn đoán: att2 YẾU/YẾU/ĐÚNG; att3 SAI/SAI/ĐÚNG; att1 không có seq |
| F-237-T4-6 | Không reboot trong lúc đo; boot #188 suốt đợt đo; reboot #187→#188 trước đợt mở, lần thứ 7 liên tiếp |
| F-237-T4-7 | Gate0 = T4-check-only (dự phòng, quyết (j)-143); cờ T5 KHÔNG BAO GIỜ xuất hiện (POSTBOOT #188 thuộc T56-238; POSTBOOT_FAIL là của #187) |
| F-237-T4-8 | Poller 1 instance đo thật (71 poll, exit 11) + 0 test (bỏ qua có ý, khe tách pha P2) |
| F-237-T4-9 | W1a/W1b/W1c có 9 ứng viên (P1×6, P3×2, T9×1) — parent/T10 phán |
| F-237-T4-10 | Không lỗi setup (check-files PASS trước setup + cả 3 attempt; 5 script T4-227 md5 nguyên — xem F-237-T4-11) |
| F-237-T4-11 | 5 script T4-227 md5 nguyên (f9b49ec0/ca232bcc/65d26aa2/adadb0d5/9825de19) |
| F-237-T4-12 | Quy trình gate của T4: kiểm 6 marker + soạn trước/ghi ngay; 7 lần kiểm CLEAR riêng; 1 lần thiếu kiểm — xem F-237-T4-14 |
| F-237-T4-13 | DECODE — 0 vi phạm (2 cửa quan sát; mọi lần ghi đều ngoài cửa, có kiểm gate riêng) |
| F-237-T4-14 | T4 TỰ BÁO thiếu kiểm gate riêng trước 1 lần sửa script quét (~12:50Z) — thủ tục thiếu, thực chất sạch (driver log: marker gỡ 12:29:04Z, không tạo lại); đề xuất parent phán KHÔNG VI PHẠM |
| F-237-T4-15 | GAP đổi trong lúc T4 đo (11:44:48Z, +24.510 B — công việc T01-237); agg-234/235/236 KHÔNG đổi |
| F-237-T4-16 | Header poller ghi deadline cũ 10:30Z (lỗi text, không ảnh hưởng hành vi) |

### Trạng thái nộp cờ (lúc T4 đóng, ~12:59Z)

- Chưa rõ tổng số cờ đã nộp lúc này (T4 không đếm cờ của luồng khác trong LIMITS này — T10 tổng hợp).
- Đề xuất T10/parent khi đóng đợt 237:
  - (a) Yên #104 0/1 KHÔNG ĐẠT; P3' GIỮ 66; median n GIỮ 61, mean GIỮ 48,1393; chuỗi 0-valid 0 → 1 (đề xuất, parent quyết).
  - (b) Sổ đề xuất 188/191, occ 280/299 — CHƯA THĂNG CẤP (giữ nguyên quy tắc đứng); biến thể 182/185, occ 272/291; seq mới 361.
  - (c) Phán chuỗi labellag (b) 0-occ và chuỗi lag5 0-event: không có lượt hợp lệ → cả hai GIỮ 0.
  - (d) Phán 9 ứng viên W1 F-237-T4-9 (P1×6, P3×2, T9×1 — file của luồng khác trong 3 cửa W1; không có file repo-1 nào).
  - (e) Phán F-237-T4-14 (T4 tự báo thiếu kiểm gate riêng trước 1 lần sửa script) — đề xuất KHÔNG VI PHẠM (thủ tục thiếu, thực chất sạch, có bằng chứng driver log).
  - (f) Ghi nhận cả 3 attempt đều 20/20 nhưng không hợp lệ (2 nhiễm tải + 1 tickCost vượt 60) — máy bận suốt đợt do các luồng khác chạy việc nặng trong cửa đo (T2 sweep, T9 sampler-autotrigger, P3 analysis); T10/parent xem có cần nhắc các luồng tránh việc nặng trong cửa yên đợt sau không.
  - (g) Ghi nhận gate0 đợt này hoàn toàn dựa vào check-only của chính T4 (cờ T5 không xuất hiện; POSTBOOT #188 thuộc T56-238) — lần đầu gate0 dự phòng phải gánh cả đợt.
  - (h) Ghi nhận thử nghiệm tách pha (A): T4 giữ cửa đóng + bỏ qua check-only đến 12:10Z; cửa yên đầu tiên chỉ mở 12:29:25Z sau khi DECODE #2 đóng — không ghi nhận vi phạm nào của T4 trong khe đó.
  - (i) Ghi nhận GAP đổi 11:44:48Z trong lúc T4 đo (F-237-T4-15) — công việc T01-237, trước mọi cửa W1.
  - (j) Ghi nhận bản LIMITS này đã đính chính đầy đủ bài học F-236-T4-13 (soạn trước, kiểm gate CLEAR riêng trước mỗi lần ghi, ghi ngay; không ghi số mtime vào nội dung file) — trừ 1 lần thiếu kiểm riêng khi sửa script quét (xem F-237-T4-14).

### Nguồn

- GAP: `~/workspace/repo-1/PHASE9_GAP_ANALYSIS.md`; aggregate-236 bản parent ĐÓNG LẠI: `docs/PHASE9_ROUND236_LIMITS.md` (93.820 B / `414df610`, 17 bullet — kiểm lại lúc mở đợt và lúc đóng, md5 không đổi).
- Thư mục làm việc: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round237-t4/` (xem Phụ lục B).
- Bằng chứng attempt: `attempt-done-attempt{1,2,3}-c46bc7b6`, `classb-t4-attempt{1,2,3}-c46bc7b6.txt`, `analyze-t4-attempt{1,2,3}-c46bc7b6-*.txt` (10 file/attempt), `preview-b-f3-flip-webkit-t4-attempt{1,2,3}-c46bc7b6.json` (binary, KHÔNG stage).
- Bằng chứng DECODE: `decode-windows-237.txt` (2 cửa trong phiên poll); cửa #2 theo marker stat (11:53:56Z) + log P3 driver-237.log.

## Phụ lục A — Poll stats

- Instance 2 (đo thật; instance 1 là poll-test, không chạy): 71 poll, 11:43:11–12:44:53Z, boot c46bc7b6; RAM 397–4.789 MB (≥1024: 58/71; <500: 1/71; 500–1023: 12/71); load1<2 36/71, load5<2 19/71, blockers>0: 11, apt>0: 0; gate0 T4-check-only 10, không-đạt 61; lock không 71/71; dpkg 1519 → 1519.
- Tổng poll thật: 71. RAM toàn phiên: min 397, max 4.789 MB, ≥1024: 58/71, <500: 1/71.
- Không có instance test (F-237-T4-8).
- File: `stats-237-out.txt`, `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `decode-windows-237.txt`, `postboot-t4-237-gate0wait-i1-62.log`, `postboot-t4-237-gate0wait-i1-65.log`, `postboot-t4-237-gate0wait-i1-69.log`.

## Phụ lục B — Danh sách file round237-t4/ (stage — chỉ file text, KHÔNG binary)

- Script: `gate237.sh`, `poll-wait-t4-237.sh`, `run-attempt-237.sh`, `run-analyzers-237.sh`, `check-files-237.sh`, `check-classb-t4.sh`, `t4-attempt-inner.sh`, `analyze-t4-*.py` (10), `distinct-seq-237.py`, `spike-report-237.py`, `stats-237.py`, `build-median-chain-237.py`, `scan-windows-237.py`, `scan-windows-237-outer.py`, `tree-md5.txt`, `probe121t3-ghost-k7.webkit.mjs`, `b.json`, `vite.t4-temp.config.mjs`.
- Ledger: `distinct-seq-ledger-236-proposed.json`, `distinct-seq-ledger-236-variant-no230.json`, `distinct-seq-ledger-212-proposed-att2.json`, `distinct-seq-ledger-237-intermediate-att1.json`, `distinct-seq-ledger-237-intermediate-att2.json`, `distinct-seq-ledger-237-intermediate-att1-variant-no230.json`, `distinct-seq-ledger-237-intermediate-att2-variant-no230.json`, `distinct-seq-ledger-237-proposed.json`, `distinct-seq-ledger-237-variant-no230.json`, `median-chain-236.json`, `median-chain-237.json`.
- Output: `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `attempt-done-attempt{1,2,3}-c46bc7b6`, `classb-t4-attempt{1,2,3}-c46bc7b6.txt`, `analyze-t4-attempt{1,2,3}-c46bc7b6-*.txt` (10 file/attempt), `coverage-check-attempt{1,2,3}-c46bc7b6.txt`, `distinct-seq-237-out.txt`, `median-chain-237-out.txt`, `stats-237-out.txt`, `spike-report-237-out.txt`, `scan-windows-237-out.txt`, `scan-windows-237-outer-out.txt`, `decode-windows-237.txt`, `postboot-t4-237-gate0wait-i1-62.log`, `postboot-t4-237-gate0wait-i1-65.log`, `postboot-t4-237-gate0wait-i1-69.log`, `blockers-ps/list-*.txt`, `apt-history-before-attempt{1,2,3}-c46bc7b6.txt`, `dpkg-lines-before-attempt{1,2,3}-c46bc7b6.txt`, `load-mid-t4-attempt{1,2,3}-c46bc7b6.log`, `marker-t4-attempt{1,2,3}-c46bc7b6`, `ps-before/after-t4-attempt{1,2,3}-c46bc7b6.txt`, `run-webkit-t4-attempt{1,2,3}-c46bc7b6.log`, `vite-5187-t4-attempt{1,2,3}-c46bc7b6.log`, `stop-sampler-t4-attempt{1,2,3}-c46bc7b6`.
- KHÔNG stage: `preview-b-f3-flip-webkit-t4-attempt{1,2,3}-c46bc7b6.json` (bằng chứng tại chỗ, T10 đọc trực tiếp nếu cần).
