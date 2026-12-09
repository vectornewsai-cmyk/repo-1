# PHASE9_ROUND240_T4_LIMITS.md — T4-240 (đo yên #105 + sổ đề xuất)

- Đợt: 240 (đợt thứ 48 thực chạy theo hướng mới — Editing Core, Audio Mixer tiếp nối: nested clips phase 1 (P1 chính) + volkey đo lại (P2))
- Luồng: T4 (đo yên #105 + sổ đề xuất)
- Boot lúc mở đợt: #191; boot lúc đo: #191 (không reboot trong lúc đo); btime 1796502339 = 20:25:39Z, boot_id `360415f3-bbac-4cfc-bccf-27a701b07ad0` (T4 xác minh trực tiếp từ /proc). Reboot #191→#192 lúc 21:34:33Z SAU khi đo xong, giữa hậu xử lý (xem §6 / F-240-T4-6).
- Hạn cứng: 23:35:51Z 05/12/2026 (epoch 1796513751 — đính chính của điều phối, T56-240 đã phát hiện lỗi ngày trong brief). Brief ghi "23:35:51Z 06/12/2026" — sai ngày theo giờ +07; hạn Z thật là 23:35:51Z 05/12 (= 06:35:51 +07 06/12), khớp nhịp 3h kể từ lúc mở 20:35:51Z 05/12 và log mở đợt ("Hạn cứng 23:35:51Z; cờ trước ~23:00Z"). T4 đã dùng hạn đúng này ngay từ đầu (poller cắt 22:30Z, nộp cờ 21:41Z). LIMITS này soạn xong TRƯỚC, kiểm gate CLEAR 21:39:05Z rồi ghi ngay (bài học F-235-T4-13/F-236-T4-13 — không lặp race của đợt 235/236); 2 đính chính sau đó (epoch hạn cứng + xác nhận reboot của điều phối) cũng có kiểm gate CLEAR riêng trước mỗi lần sửa. Mtime file là giờ ghi thật của bản này; T4 KHÔNG ghi số mtime vào nội dung file.
- Mốc đợt 237 (parent ĐÓNG, aggregate 98.487 B / `53e243bd`, 17 bullet (a)–(q), đã kiểm lại lúc mở đợt: md5 khớp): yên #104 0/1 KHÔNG ĐẠT; chuỗi 0-valid 0 → 1 (đề xuất); P3' 66; median n=61, mean 48,1393; sổ đề xuất 188/191 distinct, occ 280/299 — CHƯA THĂNG CẤP; labellag (b) + lag5 đều chuỗi 0; DECODE chuỗi 41; W1 chuỗi 0.

## §1. Verdict — Yên #105: 1/1 — ĐẠT (att1 hợp lệ ngay lần đầu)

- **F-240-T4-1: Yên #105 1/1 ĐẠT.** Attempt1 chạy xong 20/20 (exit 0), LOP B ĐẠT 5/5, tickCost median 50,0 ms ≤ 60 → LUOT HOP LE; poller thoát exit 0 lúc 21:29:12Z. Chỉ dùng 1/3 attempt. **P3' 66 → 67; median n 61 → 62, mean 48,1393 → 48,1694; chuỗi 0-valid 1 → 0** (đề xuất, parent quyết — có lượt hợp lệ nên chuỗi 0-valid đứt).
- Sổ đề xuất: **192/195 distinct, occ 285/304 — CHƯA THĂNG CẤP** (đề xuất, parent quyết riêng; xem §3).
- Labellag (b) + lag5: att1 có 2 occ ≥5f (b) và 1 event lag5 → cả hai chuỗi 0 GIỮ 0 (xem §4).
- **F-240-T4-5: P1 ĐÚNG / P3-A1 SAI / P7 ĐÚNG** (luợt hợp lệ — xem §2).
- **F-240-T4-13: DECODE — 0 vi phạm.** 1 cửa DECODE quan sát trong phiên poll (#1 20:48:57–21:25:08Z ~2171 s); mọi lần ghi của T4 đều ngoài cửa (xem §7.3).
- **F-240-T4-14: KHÔNG có lần thiếu kiểm gate nào.** Mọi lần sửa script trong đợt này (median-chain, stats, scan-windows ×2) đều có kiểm gate240.sh CLEAR riêng TRƯỚC khi sửa — đính chính F-237-T4-14 (đợt 237 có 1 lần thiếu kiểm riêng khi sửa script quét).
- **F-240-T4-15: GAP đổi TRƯỚC khi T4 đo** (20:44:55Z, 1.692.759 → 1.707.830 B, `dec055a5` → `74420718` — §166/§167 của T01-240; agg-237 KHÔNG đổi; xem §7.3).
- **F-240-T4-16: Reboot #191→#192 giữa hậu xử lý + header poller đã sửa đúng.** Reboot lúc 21:34:33Z (sau khi poller thoát 21:29:12Z; #191 sống 4.134 s; lần thứ 11 liên tiếp) làm gián đoạn lệnh quét W1 lần 1 (runtime restart) — T4 quét lại sạch, kết quả khớp trong/ngoài. Header poller lần này ghi deadline ĐÚNG 22:30Z (đính chính F-237-T4-16).

## §2. Attempt 1/1 — bảng chi tiết (boot #191, `360415f3`)

### Attempt1 — exit 0, 20/20, LOP B ĐẠT 5/5, tickCost median 50,0 ms — LUOT HOP LE

| Hạng mục | Giá trị |
|---|---|
| Cửa W1a | 21:25:08–21:28:41Z (marker att1 21:25:08.884Z; attempt-done 21:28:41.735Z) |
| Probe-start / JSON 20/20 | 21:25:11Z / 21:26:38Z |
| Flip | wallMs=27.657 (sau pass 5) |
| Inner-end | 21:28:35Z (sampler) / 21:28:41Z (attempt-done), probe_exit=0 |
| tickCost | n=596, median 50,0 ms (p90 72,0; max 144; min 28) — ≤ 60, ĐẠT |
| Hậu flip | n=444, median 46,5 ms |
| Coverage | 5/5 |
| LOP B | **ĐẠT 5/5** |

#### LOP B attempt1 — ĐẠT 5/5

| Lớp | Kết quả | Chi tiết |
|---|---|---|
| B1 | ĐẠT | load5 cuối 1,13 ≤ 2,5 |
| B2 | ĐẠT | load1 max 2,51 ≤ 4; 0 spike ≥3,0 |
| B3 | ĐẠT | không reboot trong attempt |
| B4 | ĐẠT | dpkg delta 0, pgrep apt/dpkg 0 |
| B5 | ĐẠT | RAM min 843 MB, 0 mẫu <500 MB, 22 mẫu <1024 MB |

- B2 ps-before/after (process của luồng khác trong cửa — chỉ ghi nhận, tải thấp nên không nhiễm): T9 `sampler-autotrigger.py --round-dir autotrigger-live/round240-t9 --dry-run` (pid 9556) + các bash wrapper của T9 (pid 9543/9554/9557 — kiểm gate + chmod + nohup sampler/b2watch/driver); bash pid 61010 (`sleep 600` + kiểm thư mục round240-p3/p4 — luồng giám sát). Xem F-240-T4-17.
- (c2) seqs **[137, 161, 277, 299, 350]**; stall **5/5 ĐẠT** (stall_truoc 7, 4, 3, 3, 4).
- **P1 ĐÚNG** (5/5, p=4,09886e-05 — đạt luật DEF §3: ≥2/3 VÀ p<0,01, n≥3); **P3-A1 SAI** (4/5, p=0,0103982 — SÁT ngưỡng 0,01, luật DEF §5); **P7 ĐÚNG** (tre ≥+1f: 0).
- Labellag (b) skippedLatest=0: n=590, median 1f, p90 3f, max 6f, min −12f, ≥5f: 2, ≥10f: 0, lag<0: 47 — tính vào chuỗi (lượt hợp lệ): 2 occ ≥5f → chuỗi (b) GIỮ 0.
- Lag5: 1 event (2 occ, seq 254/255, M=[21], lag max +6f) — tính vào chuỗi: 1 event → chuỗi lag5 GIỮ 0.
- Per-pass: pass 19–20 median 45,0 ms; load1/pass ~2,0; RAM/pass 843–1.271 MB; tương quan median~load1 r=−0,38 (mô tả, không kết luận nhân quả).

## §3. Sổ đề xuất — 192/195 distinct, occ 285/304 (CHƯA THĂNG CẤP)

- **F-240-T4-2: Sổ đề xuất 192/195 distinct, occ 285/304.** Ghi union (c2) att1 (lượt hợp lệ duy nhất):
  - Att1: seqs [137, 161, 277, 299, 350], stall 5/5 ĐẠT, occ 5/5 — mới [137, 161, 277, 350] (proposed) / [137, 161, 277, 350] (variant); 299 đã có trong sổ.
  - Cộng dồn: distinct 188/191 → 192/195 (+4/+4); occ 280/299 → 285/304 (+5/+5). **CHƯA THĂNG CẤP** (đề xuất — parent quyết riêng).
- Cách ghi: chạy `distinct-seq-240.py` 1 lần (chỉ 1 attempt; không có intermediate-att1/att2 như đợt 237 vì chỉ 1 attempt chạy). `valid_rounds_p3` trong sổ 63 → 64 (1 lần chạy).
- Biến thể nếu không chấp nhận 230-proposed (chạy từ ledger-237-variant-no230): **186/189 distinct, occ 277/296**.
- File: `distinct-seq-ledger-240-proposed.json`, `distinct-seq-ledger-240-variant-no230.json`, `distinct-seq-240-out.txt` (log 2 lần chạy: proposed + variant).

## §4. Median chain / labellag / lag5

- **F-240-T4-3: Median chain — n 61 → 62, mean 48,1393 → 48,1694 ms; min 39,0; max 60,0; over_60 0. P3' 66 → 67 (đề xuất, parent quyết); gap với P3' (67) GIỮ 5.** Lượt hợp lệ mới: att1 median 50,0 ms (n=596). Chuỗi 0-valid 1 → 0 (đề xuất — có lượt hợp lệ nên chuỗi đứt).
- Ledger xcheck: khop 10/47, lech 2 (lịch sử 141/142 — giống hệt 234/235/236/237); problems chỉ là các round 128–129 thiếu attempt-done (đã biết) + round 190/223/238/239 không có thư mục (238/239 MẤT LƯỢT — mới) + round 237 có 0 lượt hợp lệ (đã biết).
- verified_core: n=62, mean 48,1694; claimed P3' 67; gap 5 KHÔNG ĐỔI. Đợt 240 KHÔNG còn trong danh sách "0 lượt hợp lệ (139–240)"; danh sách đó giữ 139–144, 146, 147, 149, 150, 154–156, 166, 173, 182, 186, 188, 190, 192–194, 196, 199, 203, 205–209, 211, 213, 214, 216–226, 229, 230, 232, 234, 237.
- **F-240-T4-4: Labellag (b) + lag5 — cả hai chuỗi 0 GIỮ 0 (lượt hợp lệ nhưng KHÔNG sạch).**
  - Labellag (b) skippedLatest=0: 2 occ ≥5f (n=590) — không phải lượt sạch nên chuỗi không tăng.
  - Lag5: 1 event (2 occ, lag max +6f) — không phải lượt sạch nên chuỗi không tăng.
- File: `median-chain-240.json` (ghi 21:32:02Z, khe sạch), `distinct-seq-240-out.txt`.

## §5. B2 / spike

- Spike report (ngưỡng load1 ≥3,0):
  - Att1: **0 spike** (sampler n=101, load1 max 2,51) — không có mẫu nào ≥3,0 trong lượt.
- File: `spike-report-240-out.txt` (ghi 21:32:03Z, khe sạch).
- Cửa W1 (spike-report xác nhận từ sampler): 21:25:08–21:28:41Z (probe-start 21:25:11Z, JSON 20/20 21:26:38Z, inner-end 21:28:35Z).

## §6. Boot / POSTBOOT / REDO / scripts

- **F-240-T4-6: Không reboot trong lúc đo; reboot SAU khi đo xong, giữa hậu xử lý.** Boot #191 suốt 3 giai đoạn đo (poller mở 20:45:10Z → attempt1 → poller thoát 21:29:12Z): btime 1796502339 = 20:25:39Z, boot_id `360415f3-bbac-4cfc-bccf-27a701b07ad0` (T4 xác minh trực tiếp từ /proc lúc mở đợt, lúc mở cửa yên và lúc đóng). Boot #191 sống **4.134 s** (1796502339 → 1796506473); reboot #191→#192 lúc **21:34:33Z**, KHÔNG lên kế hoạch, **lần thứ 11 liên tiếp** (nối sau lần thứ 10 #190→#191). **Điều phối kiểm trực tiếp và thông báo giữa đợt — khớp từng số với xác minh của T4** (giờ reboot, số lần, tuổi #191, btime/boot_id #192). Boot hiện tại lúc T4 đóng: #192 (btime 1796506473, boot_id `1dfd773f-9817-4575-93ec-6f84d5c759b1` — T4 kiểm lại 21:42:14Z, vẫn #192, uptime 7 phút). **Ranh giới: đo live trên #191 đã HOÀN TẤT trước reboot** (poller thoát 21:29:12Z, reboot 21:34:33Z — cách nhau 5m21s); reboot xảy ra sau stats-240 (21:32:20Z) và trước quét W1 lần 2 (21:35:52Z) — không mất số đo nào, KHÔNG đo lại. Mọi file đo đã ghi xong trên đĩa trước reboot; quét W1 đọc mtime/birth trên đĩa, không phụ thuộc boot.
- **F-240-T4-7: Gate0 = T4-check-only (dự phòng) — cờ T5 KHÔNG BAO GIỜ xuất hiện trong đợt này.** `round240-t56/POSTBOOT_PASS` không tồn tại (kiểm lúc mở cửa 21:25:08Z và lúc đóng 21:39Z); T56-240 chỉ có `t5-postboot-poll0-360415f3.log` (đã chạy check-only lúc boot nhưng không tạo cờ PASS). T4 áp dụng đúng quyết parent đợt 143 §12.2(j): check-only CỦA CHÍNH T4 PASS + tuổi ≤3 poll được tính là gate0 đạt. Check-only của T4: PB=0 tại poll #54 (age 0, mở att1 21:25:08Z) — lần check-only đầu tiên chạy được trong đợt (trước đó bị bỏ qua: khe tách pha P2 đến 21:10Z, rồi cửa DECODE 20:48:57–21:25:08Z). Cờ T5 fallback `round237-t56/POSTBOOT_PASS` không tồn tại → "chua-co" cả 54 poll.
- **F-240-T4-8: Poller 1 instance đo thật (54 poll, exit 0) + 0 test.** KHÔNG CHẠY POLL_TEST — bỏ qua có ý để tránh tải WebKit trong khe tách pha P2 (thử nghiệm (A), parent (n)-235; như đợt 237). Poller giữ cửa đóng + bỏ qua check-only đến 21:10:00Z (các poll #1–#24 đều ghi "check-only BO QUA (khe tach-pha P2)"). Hạn cắt poller 22:30Z không tới (thoát do lượt hợp lệ lúc 21:29:12Z).
- **F-240-T4-10: Không có lỗi setup.** `check-files-240.sh` PASS trước setup (20:45:05Z) và trước attempt1 (mọi md5 khớp: probe 4291e539, b.json 078938cf, vite config e3e874e1, 10 analyzer; preview.tsx 4ee77197 == tree-md5.txt) — quy tắc đợt 158 đã tuân thủ.
- **F-240-T4-11: 5 script T4-227 md5 nguyên** (f9b49ec0 run-attempt-227.sh, ca232bcc run-analyzers-227.sh, 65d26aa2 distinct-seq-227.py, adadb0d5 spike-report-227.py, 9825de19 check-files-227.sh — kiểm lại trong `round227-t4/`).
- REDO: T4 không kiểm thêm trong đợt này (F-226-T8-9 ĐÃ ĐÓNG WONTFIX-by-design bởi parent (k)-233).
- **F-240-T4-16: Header poller ghi deadline ĐÚNG 22:30Z** (đính chính F-237-T4-16 — đợt 237 header ghi nhầm 10:30Z; đợt này `poll-wait-t4-240.sh` đã sửa dòng header khi nhân bản, log mở đầu ghi đúng `deadline=2026-12-05T22:30:00Z`).

## §7. Poll / W1 / DECODE

### §7.1 Poller

- Instance 2 (đo thật; instance 1 là poll-test — không chạy đợt này): 54 poll, 20:45:10–21:25:08Z; RAM 450–3.526 MB (≥1024: 41/54; <500: 2/54; 500–1023: 11/54); load1<2 28/54, load5<2 19/54, blockers>0: 4, apt>0: 0; gate0 T4-check-only 1 poll, không-đạt 53; lock không 54/54; dpkg 1519 → 1519; load1<2 + load5<2 + RAM≥1024 đồng thời: 12/54.
- Không có instance test (xem F-240-T4-8).
- Các poll "gần-mở" (gate A đủ, chỉ thiếu gate0 + DECODE): #24 (21:02:31Z), #29–#31 (21:06:17–21:07:47Z), #39–#42 (21:13:49–21:16:05Z), #47–#48 (21:19:51–21:20:36Z), #53 (21:24:23Z) — tất cả đều bị chặn vì check-only bị bỏ qua (khe tách pha / DECODE) nên gate0 không đạt; #54 (21:25:08Z) check-only chạy được (PB=0, age 0) và cửa mở ngay.
- Cửa DECODE quan sát trong phiên poll (poll flag): **#1 20:48:57–21:25:08Z (~2171 s)** — xem `decode-windows-240.txt` (poller ghi lúc thoát 21:29:12Z). Các dòng poll #6–#53 chỉ được đệm trong bộ nhớ poller trong cửa (F-227-T4-2) và xả ra file khi marker gỡ ở poll #54.
- Sau khi poller thoát (21:29:12Z): T4 không quan sát thêm cửa DECODE nào (không còn phiên poll); marker DECODE-MEASURING vẫn vắng lúc kiểm cuối 21:39:05Z.

### §7.2 Quét W1 (1 cửa W1a)

- Quét trong: **367.498 file**; quét ngoài độc lập: **367.505 file** (chênh 7 file do file mới sinh giữa hai lần quét; hits Y HỆT nhau).
- mtime trong cửa: repo-1: W1a=0 cả hai lần quét. hidden_files (trừ round240-t4): W1a=0 cả hai lần quét.
- Birth-time trong cửa (độ hạt giây): W1a 11 cả hai lần quét (tất cả đều là file của chính T4 — xem chi tiết dưới).
- **F-240-T4-9: 0 ứng viên W1 — cửa SẠCH.** Không có file của luồng khác nào trong cửa W1a; không cần parent/T10 phán.
- Không phải vi phạm (ghi rõ để parent/T10 khỏi mất công — đã chứng minh bằng birth/mtime phụ-giây):
  - 11 file của chính T4 trong cửa (postboot gate0wait log poll #54, ps-before/after, dpkg-lines-before, apt-history-before, marker, vite-5187 log, load-mid log, run-webkit log, preview JSON, stop-sampler) — sinh bởi chính attempt, đúng luật.
- File quét: `scan-windows-240-out.txt`, `scan-windows-240-outer-out.txt` (cả hai ghi 21:35:52Z / 21:36:42Z, khe sạch — xem §7.3). Lần quét 1 (21:32:36Z) bị gián đoạn bởi runtime restart kèm reboot #191→#192 (file out 0 byte — đã ghi đè bằng lần quét lại; xem F-240-T4-16).

### §7.3 DECODE — 0 vi phạm + GAP đổi trước khi đo + reboot giữa hậu xử lý

- **F-240-T4-13: DECODE — 0 VI PHẠM.** Một cửa DECODE trong phiên poll (#1 20:48:57–21:25:08Z). Trong cửa, poller chỉ ghi qua log_write có đệm (F-227-T4-2) — các dòng poll trong cửa được đệm trong bộ nhớ và xả ra file SAU khi marker gỡ (poll #54 21:25:08Z); check-only BỎ QUA ở mọi poll trong cửa; snapshot ps chỉ chạy qua pipe (không ghi file); không có lần ghi file nào của T4 trong cửa. Mọi lần ghi hậu xử lý của T4 (distinct-seq 21:31:31Z, median-chain 21:31:39Z, spike/stats 21:32:02–21:32:20Z, scan out 21:35:52–21:36:56Z, LIMITS này) đều SAU khi cửa đóng (21:25:08Z) và đều có kiểm gate CLEAR riêng trước mỗi lần ghi (21:31:31Z, 21:31:35Z, 21:31:39Z, 21:31:58Z, 21:32:01Z, 21:32:02Z, 21:32:10Z, 21:32:20Z, 21:32:36Z, 21:35:52Z, 21:36:42Z, 21:39:05Z) — KHÔNG có lần thiếu kiểm nào (xem F-240-T4-14).
- Cửa DECODE #1 gồm 2 chặng nối tiếp của P3 (không có poll nào rơi vào khe giữa nên poller ghi nhận là 1 cửa liên tục): smoke P3 đặt marker ~20:48:57Z (poll #6 flag=1; `run-smoke240.sh` touch marker, gỡ khi smoke xong) + driver-240 đặt marker 20:51:39Z, gỡ 21:24:56Z khi driver kết thúc bình thường (long + normal-a/b/c/d đều exit=0 — xem driver-240.log).
- **F-240-T4-15: GAP đổi TRƯỚC khi T4 đo — ghi nhận, KHÔNG phán nguồn gốc.** Lúc T4 đọc baseline (~20:41Z): GAP 1.692.759 B / `dec055a5` (theo brief đợt 240). Lúc T4 kiểm lại (21:37Z): GAP **1.707.830 B / `74420718`**, mtime **20:44:55Z** (+15.071 B). Lần ghi GAP 20:44:55Z rơi vào lúc T4 đang nhân bản script (trước poll #1 20:45:10Z) — TRƯỚC mọi cửa W1 (W1a mở 21:25:08Z) nên không ảnh hưởng quét W1. Nội dung đổi là công việc GAP §166/§167 của T01-240 theo đúng bàn giao đợt (đợt 237 + đợt 238/239 mất lượt). Agg-237 (98.487 B / `53e243bd`) KHÔNG đổi trong lúc T4 đo. Các số nền T4 dùng không ảnh hưởng.
- **F-240-T4-16: Reboot giữa hậu xử lý — ghi nhận.** Reboot #191→#192 lúc 21:34:33Z (xem F-240-T4-6) làm gián đoạn lệnh quét W1 lần 1 (runtime restart; file `scan-windows-240-out.txt` lúc đó 0 byte). T4 quét lại cả trong lẫn ngoài sau reboot với kiểm gate mới (21:35:52Z / 21:36:42Z); kết quả khớp nhau và khớp với lần quét bị gián đoạn ở phần đã kịp in (không có hit nào trước khi gián đoạn — lần quét 1 chưa in gì trước khi bị giết). Không mất dữ liệu đo (mọi file đo đã đóng trước reboot).
- **F-240-T4-12 (quy trình gate của T4):** kiểm 6 marker + soạn trước/ghi ngay; 12 lần kiểm gate240.sh CLEAR riêng trước các lần ghi hậu xử lý + LIMITS này (21:31:31Z, 21:31:35Z, 21:31:39Z, 21:31:58Z, 21:32:01Z, 21:32:02Z, 21:32:10Z, 21:32:20Z, 21:32:36Z, 21:35:52Z, 21:36:42Z, 21:39:05Z) + 1 lần kiểm tay 6 marker (20:44:27Z) trước khi tạo thư mục + 1 lần kiểm gate240.sh (20:45:05Z) trước check-files setup chỉ-đọc; mọi lần sửa LIMITS này sau khi ghi xong cũng có kiểm gate CLEAR riêng trước; 0 lần kiểm gate BLOCKED trong lúc đo; 0 lần thiếu kiểm riêng khi sửa script (đính chính F-237-T4-14).
- **F-240-T4-17: T9 sampler-autotrigger chạy trong cửa W1 — ghi nhận, KHÔNG nhiễm.** ps-before/after att1 có `sampler-autotrigger.py --dry-run` của T9 (pid 9556) + bash wrapper (pid 9543/9554/9557) và 1 bash giám sát khác (pid 61010, `sleep 600`); tải trong cửa vẫn thấp (load1 max 2,51, 0 spike) nên không ảnh hưởng verdict — tiền lệ đợt 237 (T9 sampler-autotrigger cũng có mặt trong ps att1–att3).

## §8. Nguồn / F-numbers / handoff cho T10 và parent

### F-numbers T4-240 (tóm tắt)

| Số | Nội dung |
|---|---|
| F-240-T4-1 | Yên #105 1/1 ĐẠT — att1 20/20 + LOP B 5/5 + tickCost median 50,0 ≤ 60; poller exit 0 lúc 21:29:12Z; P3' 66 → 67; median n 61 → 62, mean 48,1393 → 48,1694; chuỗi 0-valid 1 → 0 (đề xuất) |
| F-240-T4-2 | Sổ đề xuất 192/195, occ 285/304 — CHƯA THĂNG CẤP; biến thể 186/189, occ 277/296; seq mới 137, 161, 277, 350 |
| F-240-T4-3 | Median n 61 → 62, mean 48,1393 → 48,1694; P3' 66 → 67; gap GIỮ 5; chuỗi 0-valid 1 → 0 |
| F-240-T4-4 | Labellag (b) 2 occ ≥5f + lag5 1 event — cả hai chuỗi 0 GIỮ 0 (lượt hợp lệ nhưng không sạch) |
| F-240-T4-5 | P1 ĐÚNG (5/5, p=4,1e-05) / P3-A1 SAI (4/5, p=0,0104, sát ngưỡng) / P7 ĐÚNG |
| F-240-T4-6 | Không reboot trong lúc đo; reboot #191→#192 lúc 21:34:33Z SAU khi đo xong, giữa hậu xử lý; #191 sống 4.134 s; lần thứ 11 liên tiếp |
| F-240-T4-7 | Gate0 = T4-check-only (dự phòng, quyết (j)-143); cờ T5 KHÔNG BAO GIỜ xuất hiện (POSTBOOT #191 không được tạo) |
| F-240-T4-8 | Poller 1 instance đo thật (54 poll, exit 0) + 0 test (bỏ qua có ý, khe tách pha P2) |
| F-240-T4-9 | W1a 0 ứng viên — cửa SẠCH (11 birth-time đều là file của chính T4) |
| F-240-T4-10 | Không lỗi setup (check-files PASS trước setup + trước attempt; 5 script T4-227 md5 nguyên — xem F-240-T4-11) |
| F-240-T4-11 | 5 script T4-227 md5 nguyên (f9b49ec0/ca232bcc/65d26aa2/adadb0d5/9825de19) |
| F-240-T4-12 | Quy trình gate của T4: kiểm 6 marker + soạn trước/ghi ngay; kiểm CLEAR riêng trước MỌI lần ghi/sửa; 0 BLOCKED; 0 thiếu kiểm |
| F-240-T4-13 | DECODE — 0 vi phạm (1 cửa quan sát; mọi lần ghi đều ngoài cửa, có kiểm gate riêng) |
| F-240-T4-14 | KHÔNG có lần thiếu kiểm gate nào (đính chính F-237-T4-14) |
| F-240-T4-15 | GAP đổi TRƯỚC khi T4 đo (20:44:55Z, +15.071 B — §166/§167 của T01-240); agg-237 KHÔNG đổi |
| F-240-T4-16 | Reboot giữa hậu xử lý làm gián đoạn quét W1 lần 1 (runtime restart) — quét lại sạch, khớp trong/ngoài; header poller ghi deadline ĐÚNG 22:30Z |
| F-240-T4-17 | T9 sampler-autotrigger chạy trong cửa W1 — ghi nhận, không nhiễm (tải thấp) |

### Trạng thái nộp cờ (lúc T4 đóng, ~21:39Z)

- Chưa rõ tổng số cờ đã nộp lúc này (T4 không đếm cờ của luồng khác trong LIMITS này — T10 tổng hợp).
- Đề xuất T10/parent khi đóng đợt 240:
  - (a) Yên #105 1/1 ĐẠT; P3' 66 → 67; median n 61 → 62, mean 48,1393 → 48,1694; chuỗi 0-valid 1 → 0 (đề xuất, parent quyết).
  - (b) Sổ đề xuất 192/195, occ 285/304 — CHƯA THĂNG CẤP (giữ nguyên quy tắc đứng); biến thể 186/189, occ 277/296; seq mới 137, 161, 277, 350.
  - (c) Phán chuỗi labellag (b) 0-occ và chuỗi lag5 0-event: lượt hợp lệ nhưng có 2 occ ≥5f + 1 event → cả hai GIỮ 0.
  - (d) W1a sạch 0 ứng viên — không cần phán.
  - (e) Phán F-240-T4-6 (reboot #191→#192 sau khi đo xong, giữa hậu xử lý — không ảnh hưởng số đo) và F-240-T4-16 (quét lại sau runtime restart — kết quả khớp).
  - (f) Ghi nhận gate0 đợt này hoàn toàn dựa vào check-only của chính T4 (cờ T5 không xuất hiện lần thứ 2 liên tiếp — xem F-240-T4-7; đợt 237 cũng vậy).
  - (g) Ghi nhận thử nghiệm tách pha (A): T4 giữ cửa đóng + bỏ qua check-only đến 21:10Z; cửa yên đầu tiên chỉ mở 21:25:08Z sau khi DECODE đóng — không ghi nhận vi phạm nào của T4 trong khe đó.
  - (h) Ghi nhận GAP đổi 20:44:55Z trước khi T4 đo (F-240-T4-15) — công việc T01-240, trước mọi cửa W1.
  - (i) Nhắc các luồng tránh việc nặng trong cửa yên đợt sau (theo (m)-237): T4 không có kênh riêng để nhắc các luồng khác giữa đợt ngoài marker W1-ACTIVE (đã treo trong suốt cửa 21:25:08–21:28:41Z); cửa đợt này SẠCH 0 ứng viên. Lời nhắc này được ghi ở đây + báo cáo nộp cờ để parent/T10 chuyển tiếp cho đợt 241.
  - (j) Ghi nhận bản LIMITS này đã đính chính đầy đủ bài học F-237-T4-14 (kiểm gate riêng trước MỌI lần ghi/sửa, kể cả sửa script) và F-237-T4-16 (header poller ghi deadline đúng 22:30Z) — 0 lần thiếu kiểm trong đợt này.

### Nguồn

- GAP: `~/workspace/repo-1/PHASE9_GAP_ANALYSIS.md` (lúc mở đợt: 1.692.759 B / `dec055a5`; lúc đóng: 1.707.830 B / `74420718`, mtime 20:44:55Z — §166/§167 của T01-240); aggregate-237 bản parent: `docs/PHASE9_ROUND237_LIMITS.md` (98.487 B / `53e243bd`, 17 bullet — kiểm lại lúc mở đợt và lúc đóng, md5 không đổi).
- Thư mục làm việc: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round240-t4/` (xem Phụ lục B).
- Bằng chứng attempt: `attempt-done-attempt1-360415f3`, `classb-t4-attempt1-360415f3.txt`, `analyze-t4-attempt1-360415f3-*.txt` (10 file), `preview-b-f3-flip-webkit-t4-attempt1-360415f3.json` (binary, KHÔNG stage).
- Bằng chứng DECODE: `decode-windows-240.txt` (1 cửa trong phiên poll); cửa theo marker stat (20:51:39Z) + log P3 driver-240.log (smoke ~20:48:57Z + driver 20:51:39–21:24:56Z).

## Phụ lục A — Poll stats

- Instance 2 (đo thật; instance 1 là poll-test, không chạy): 54 poll, 20:45:10–21:25:08Z, boot 360415f3; RAM 450–3.526 MB (≥1024: 41/54; <500: 2/54; 500–1023: 11/54); load1<2 28/54, load5<2 19/54, blockers>0: 4, apt>0: 0; gate0 T4-check-only 1, không-đạt 53; lock không 54/54; dpkg 1519 → 1519.
- Tổng poll thật: 54. RAM toàn phiên: min 450, max 3.526 MB, ≥1024: 41/54, <500: 2/54.
- Không có instance test (F-240-T4-8).
- File: `stats-240-out.txt`, `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `decode-windows-240.txt`, `postboot-t4-240-gate0wait-i1-54.log`.

## Phụ lục B — Danh sách file round240-t4/ (tham chiếu — chỉ file text, KHÔNG binary)

- Script: `gate240.sh`, `poll-wait-t4-240.sh`, `run-attempt-240.sh`, `run-analyzers-240.sh`, `check-files-240.sh`, `check-classb-t4.sh`, `t4-attempt-inner.sh`, `analyze-t4-*.py` (10), `distinct-seq-240.py`, `spike-report-240.py`, `stats-240.py`, `build-median-chain-240.py`, `scan-windows-240.py`, `scan-windows-240-outer.py`, `tree-md5.txt`, `probe121t3-ghost-k7.webkit.mjs`, `b.json`, `vite.t4-temp.config.mjs`.
- Ledger: `distinct-seq-ledger-212-proposed-att2.json`, `distinct-seq-ledger-235-proposed.json`, `distinct-seq-ledger-236-proposed.json`, `distinct-seq-ledger-236-variant-no230.json`, `distinct-seq-ledger-237-proposed.json`, `distinct-seq-ledger-237-variant-no230.json`, `distinct-seq-ledger-240-proposed.json`, `distinct-seq-ledger-240-variant-no230.json`, `median-chain-235.json`, `median-chain-236.json`, `median-chain-237.json`, `median-chain-240.json`.
- Output: `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `attempt-done-attempt1-360415f3`, `classb-t4-attempt1-360415f3.txt`, `analyze-t4-attempt1-360415f3-*.txt` (10 file), `coverage-check-attempt1-360415f3.txt`, `distinct-seq-240-out.txt`, `median-chain-240-out.txt`, `stats-240-out.txt`, `spike-report-240-out.txt`, `scan-windows-240-out.txt`, `scan-windows-240-outer-out.txt`, `decode-windows-240.txt`, `postboot-t4-240-gate0wait-i1-54.log`, `blockers-ps/list-1.txt`, `blockers-ps/list-5.txt`, `apt-history-before-attempt1-360415f3.txt`, `dpkg-lines-before-attempt1-360415f3.txt`, `load-mid-t4-attempt1-360415f3.log`, `marker-t4-attempt1-360415f3`, `ps-before/after-t4-attempt1-360415f3.txt`, `run-webkit-t4-attempt1-360415f3.log`, `vite-5187-t4-attempt1-360415f3.log`, `stop-sampler-t4-attempt1-360415f3`.
- KHÔNG stage: `preview-b-f3-flip-webkit-t4-attempt1-360415f3.json` (bằng chứng tại chỗ, T10 đọc trực tiếp nếu cần).
