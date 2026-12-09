# PHASE9_ROUND245_T4_LIMITS.md — T4-245 (đo yên #110 + sổ đề xuất)

- Đợt: 245 (đợt thứ 53 thực chạy theo hướng mới — Editing Core, theo P1/P3-245)
- Luồng: T4 (đo yên #110 + sổ đề xuất)
- Boot lúc mở đợt: #201; boot lúc đo xong: #202 (reboot giữa đợt, xem F-245-T4-6). #201: btime 1796571775 = 15:42:55Z, boot_id `70780d92-49ec-4411-be1d-831df3d21f8e` (xác minh trực tiếp từ /proc lúc mở đợt; khớp brief + T01-245 survey 12/12). #202: btime 1796580073 = 18:01:13Z, boot_id `f6fe816f-46ce-4866-aac0-bc56da76f2fa` (xác minh trực tiếp từ /proc 18:02:38Z; P3-245 driver run2 xác nhận BOOT_NUM=202; T56-245 xác nhận reboot lần 21).
- Hạn cứng: 20:35:51Z 06/12/2026 (epoch 1796586951); hạn cờ ~19:35Z; poller cắt 19:30:00Z (đúng lệ 240/242: cắt trước hạn cứng 1h05m) — poller thoát 19:30:31Z sau khi hết hạn, 0 attempt (exit 5).
- **CỬA YÊN ĐỢT 245: KHÔNG MỞ LẦN NÀO — 0 attempt, 0 lượt hợp lệ.** Không có cửa W1 nào (xem §7.3).
- Mốc đợt 244 (parent ĐÓNG, aggregate 83.498 B / `c957e9a6`, 203 dòng, 17 bullet (a)–(q) — §14.2 là ĐIỀN SẴN #39 nhưng parent đã đóng và chấp nhận trong main chat lượt 22:22 +07 06/12; đợt sạch GIỮ 27; tổng điền sẵn 38 → 39; (q) parent-244 = 23): yên #109 1/3 ĐẠT; **P3' 69; median n 64, mean 48,125; gap 5; chuỗi 0-valid 0; labellag/lag5 chuỗi 2; sổ đề xuất 197/200 distinct, occ 296/315 (ĐÃ THĂNG CẤP theo (l)-244)**; DECODE chuỗi 54 → 64; W1 chuỗi 0-vi-phạm 0 → 1. Các số nền T4-245 dùng dưới đây đều theo §14.2-244 bản parent thật (đã kiểm lại trên đĩa: agg-244 83.498 B / `c957e9a6`, mtime 15:41:20Z; GAP §172 append 17:45:34Z theo đúng §14.2-244 — xem F-245-T4-15).

## §1. Verdict — Yên #110: 0/3 attempt — KHÔNG ĐẠT (0 lượt hợp lệ)

- **F-245-T4-1: Yên #110 0/3 — KHÔNG ĐẠT.** Poller chạy 130 poll (3 instance), gate KHÔNG BAO GIỜ mở: gate0 khong-dat 130/130 (cờ T5 không áp dụng lần nào; check-only của T4 FAIL 11/11 trên cell trần #202 — xem F-245-T4-7); 11 poll "gần-mở" (load1<2 + load5<2 + RAM≥1024) đều rơi vào cửa DECODE #2 VÀ thiếu gate0; load cuối phiên vẫn cao (poll #130: load1 3,36/load5 4,33). **P3' GIỮ 69; median n GIỮ 64, mean GIỮ 48,125; gap GIỮ 5; chuỗi 0-valid 0 → 1** (đợt 0 lượt hợp lệ — tiền lệ đợt 243: chuỗi 0-valid 0 → 1). **Chuỗi khớp (q) đề xuất: T10-245 = 24, parent-245 = 25** (parent-244 = 23 → T10-245 = 24 theo (q)-244).
- Sổ đề xuất: **GIỮ 197/200 distinct, occ 296/315 — KHÔNG ĐỔI** (0 lượt hợp lệ, không có seq mới; xem §3).
- Labellag (b) + lag5: **0 lượt hợp lệ → cả hai chuỗi GIỮ 2** (xem §4; tiền lệ (j)-243: đợt 0 lượt hợp lệ → chuỗi không tiến, không đứt).
- **F-245-T4-13: DECODE — 3 cửa; quét độc lập ghi nhận 17 file cửa smoke (T9 ×3 + P2 ×1 + P3 ×13 chủ cửa) + 0 file mtime cửa #1 (+2 file birth của P3) + 61 file cửa #2 (P1 ×45 + T56 ×2 + P3 ×14 chủ cửa); repo-1: 0 file.** T4 CHỈ GHI NHẬN, KHÔNG gán số vi phạm — T10/parent phán. T4 tự thân **0 lần ghi file trong cửa** (caveat: 2 lần ghi 17:58:48Z, 2,6 s trước bằng chứng marker đầu tiên của cửa smoke 17:58:51Z — gate CLEAR lúc ghi, xem §7.4). Chuỗi DECODE vào đợt = 64 (parent (h)-244); parent quyết chuỗi sau đợt 245.
- **F-245-T4-9: W1 — 0 cửa** (không có lượt hợp lệ nên không có cửa yên nào để theo dõi). Chuỗi W1 0-vi-phạm **GIỮ 1** (không có cửa mới — tiền lệ đợt 243: không có cửa W1 → chuỗi GIỮ 0 lúc đó).
- **F-245-T4-19: Thử nghiệm (A) — P3 mở DECODE đầu tiên (smoke) ~17:58:51Z = mở +23m00s (SAU 10 phút đầu đợt, ĐÚNG luật 10 phút).** T4 giữ cửa đóng + bỏ qua check-only đến 18:10Z theo thiết kế — NHƯNG do lỗi ngày của chính T4 (F-245-T4-14), việc bỏ qua kéo dài đến 18:59:33Z. (A) GIỮ làm lệ đứng hay không — parent quyết (cơ chế (A) phía P3 vẫn đúng luật; phía T4 không có bằng chứng gate0 trong khe 18:10–18:59Z để đối chiếu).

## §2. Vì sao gate không mở — 130 poll, 0 poll thỏa tất cả

Gate cần ĐỒNG THỜI gate0 + gate A (load1<2, load5<2, RAM≥1024, lock, blockers=0, cây YES) + không DECODE + qua 18:10Z. Không một poll nào thỏa cả ba nhóm:

| Poll | Giờ | load1/load5 | RAM | lock | blockers | gate0 | cây | DECODE | Kết quả |
|---|---|---|---|---|---|---|---|---|---|
| #25 | 18:08:06Z | 0,53/1,99 | 2.199 MB | stale-boot | 0 | khong-dat (check-only chưa chạy lần nào) | YES 8a159dd0 | 1 (cửa #2) | Thiếu gate0 + DECODE |
| #32–#36 | 18:13:24–18:16:26Z | 0,33–0,64 / 1,22–1,89 | 1.458–2.495 MB | stale-boot | 0 | khong-dat | YES 8a159dd0 | 1 (cửa #2) | Thiếu gate0 + DECODE |
| #39–#40 | 18:18:43–18:19:28Z | 0,51–0,98 / 1,23–1,41 | 2.363–2.443 MB | stale-boot | 0 | khong-dat | YES 8a159dd0 | 1 (cửa #2) | Thiếu gate0 + DECODE |
| #45–#47 | 18:23:16–18:24:47Z | 0,89–1,11 / 1,56–1,72 | 1.951–2.234 MB | stale-boot | 0 | khong-dat | YES 8a159dd0 | 1 (cửa #2) | Thiếu gate0 + DECODE |
| #130 (cuối) | 19:29:46Z | 3,36/4,33 | 2.018 MB | co (T8) | 0 | khong-dat (check-only exit 1) | MD5-KHAC 890955ed | 0 | Thiếu gate0 + load + lock + cây |

- 11/130 poll "gần-mở" (load1<2 + load5<2 + RAM≥1024 đồng thời) — TẤT CẢ 11 đều rơi vào cửa DECODE #2 (18:04:41–18:55:45Z) VÀ đều thiếu gate0. Ngoài cửa DECODE, không có poll nào đồng thời load1<2 + load5<2 + RAM≥1024 (instance 2: load1<2 0/18; instance 4: load1<2 0/40, load5<2 0/40).
- Cây: ĐẠT 93/130 poll (5× 7de56451 + 88× 8a159dd0; MD5-KHAC 37 poll — xem F-245-T4-16). Gate0: khong-dat 130/130 (T4-check-only 0/130 đạt; cờ T5 0/130).
- Check-only: chạy 11 lần, FAIL 11/11 (exit 1): #91, #93, #97, #101, #105, #109, #113, #117, #121, #125, #129 — tất cả trên #202 sau khi sửa lỗi ngày (xem F-245-T4-14). BỎ QUA 119 lần: 68 lần trong cửa DECODE + 22 lần khe tách-pha (19 lần ĐÚNG — trước 18:10Z; 3 lần #88–#90 do lỗi ngày) + 29 lần theo chu kỳ 4 poll (không ghi log, chỉ tăng PB_AGE).

## §3. Sổ đề xuất — GIỮ 197/200 distinct, occ 296/315 (không đổi)

- **F-245-T4-2: Sổ đề xuất GIỮ 197/200 distinct, occ 296/315.** Đợt 245 có 0 lượt hợp lệ nên không có seq mới, không có occurrence mới. Ledger gốc `distinct-seq-ledger-244-proposed.json` (197/200 distinct, occ 296/315 — ĐÃ THĂNG CẤP theo (l)-244) KHÔNG đổi; KHÔNG ghi ledger đề xuất mới cho đợt 245 (không có dữ liệu mới để đề xuất). T4 kiểm tra rồi mới thăng cấp sổ cho đợt sau (quy ước helper) — đợt này không có gì để thăng cấp.
- Đề xuất T10/parent khi đóng đợt 245: sổ **GIỮ 197/200 distinct, occ 296/315**.

## §4. Median chain / labellag / lag5

- **F-245-T4-3: Median chain — n GIỮ 64, mean GIỮ 48,125; min 39,0; max 60,0; over_60 0. P3' GIỮ 69; gap GIỮ 5.** Đợt 245 có 0 lượt hợp lệ nên chuỗi không thêm lượt nào. Script `build-median-chain-245.py` chạy 19:37Z: quét 209 attempt, hợp lệ 53 (không đổi so với đợt 244); summary mean 48,1604 (tập 53 lượt hợp lệ, khác verified_core).
- Ledger xcheck: khop 10/47, lech 2 (giống hệt 234/235/236/237/240/241/242/243/244); null/thieu 35; problems chỉ là các round 128–129 thiếu attempt-done (đã biết) + round 190/223/238/239 không có thư mục (238/239 MẤT LƯỢT) + round 128/129 tên tickcost dryrun (đã biết). Đợt 245 có 0 lượt hợp lệ (đã ghi trong danh sách "0 lượt hợp lệ (139–245)" — gồm 245; 243 vẫn nằm trong danh sách).
- verified_core: n=64, mean 48,125; claimed P3' 69; gap 5 KHÔNG ĐỔI. File: `median-chain-245.json` (ghi 19:37Z), `median-chain-245-out.txt`.
- **F-245-T4-3b: Labellag (b) + lag5 — 0 lượt hợp lệ; cả hai chuỗi GIỮ 2.** Không có JSON attempt nào để chạy analyzer (labellag/lag5/P1/P3-A1/P7/stall/spike đều không chạy được — không có dữ liệu). Tiền lệ (j)-243: đợt 0 lượt hợp lệ → chuỗi không tiến, không đứt.

## §5. B2 / spike — 0 attempt, không có dữ liệu

- **F-245-T4-4: Spike report — KHÔNG CÓ DỮ LIỆU (0 attempt).** Không có file sampler `load-mid-t4-*.log` nào (sampler chỉ chạy trong attempt); `spike-report-245.py` không chạy được (không có attempt-done). Không có spike nào được ghi nhận hay loại trừ — đơn giản là không có lượt đo nào để báo cáo.
- LOP B: không có lượt nào để đánh giá (không có classb).

## §6. Boot / POSTBOOT / REDO / scripts

- **F-245-T4-6: Reboot #201→#202 lúc 18:01:13Z GIỮA ĐỢT (lần thứ 21 liên tiếp, KHÔNG lên kế hoạch).** btime mới 1796580073 = 18:01:13Z, boot_id `f6fe816f-46ce-4866-aac0-bc56da76f2fa` (xác minh trực tiếp từ /proc 18:02:38Z; P3-245 driver run2 xác nhận BOOT_NUM=202; T56-245 xác nhận reboot lần 21). **#201 sống 8.298 s** (15:42:55Z → 18:01:13Z; 1796580073 − 1796571775 = 8.298). Reboot #200→#201 lúc 15:42:55Z (~1h52m56s TRƯỚC khi đợt mở, lần thứ 20 — xem (g)-244/T01-245). Poll cuối instance 2: #18 lúc 17:58:21Z — 2m52s TRƯỚC btime #202 theo giờ tường; poller chết theo reboot (3 poll #19–#21 của instance 2 chỉ đệm trong bộ nhớ LOG_BUF, MẤT theo reboot — không có dòng thoát/final_flush; xem F-245-T4-8). **#201 là CELL TRẦN cả đời** (dpkg 2 dòng đóng băng từ 15:43:57Z, cache 0, lists 3, gst_sys 0; T56 poll0 FAIL; T01 selfcheck lib 0/6; T5 verify-replay BARE — xem F-245-T4-18). **#202 cũng là CELL TRẦN** (dpkg 2 dòng đóng băng từ 18:02:26Z, cache 0, lists 5, gst_sys 0; check-only T4 FAIL 11/11; T56 poll0+poll1 byte-identical FAIL — xem F-245-T4-17).
- **F-245-T4-7: Gate0 — cờ T5 KHÔNG BAO GIỜ áp dụng đợt này; check-only của chính T4 là nguồn gate0 duy nhất — và FAIL 11/11.** `round245-t56/POSTBOOT_PASS` KHÔNG tồn tại lúc nào trong đợt (T56-245 đề xuất FAIL cho cả #201 lẫn #202 nên không viết cờ). Fallback `round244-t56/POSTBOOT_PASS` là cờ #198 (boot 3ac284a3, mtime 12:28Z — trước btime cả #201 lẫn #202) → `t5flag=cu(mtime-cu)` 130/130 poll. Check-only của T4: trên #201 chưa kịp chạy lần nào (khe tách-pha tới 18:10Z + lỗi ngày F-245-T4-14 + reboot 18:01:13Z trước khi check-only bắt đầu — poll #1–#18 đều "BO QUA (khe tach-pha)"); trên #202 BỎ QUA 68 lần trong cửa DECODE (#21–#87, cửa #2) + 3 lần do lỗi ngày (#88–#90), rồi FAIL 11/11 lần chạy (#91, #93, #97, #101, #105, #109, #113, #117, #121, #125, #129 — exit 1, 1.146 B/file, "KET LUAN: CHUA DU", thiếu 5 lib + không GST + 0/13 apt — giống hệt poll0 của T56). Tổng gate0=T4-check-only: 0/130 poll đạt; khong-dat 130/130. **T4 KHÔNG tự chạy --repair** (việc khôi phục libs thuộc T56/host replay — tiền lệ F-197-T4-2; hơn nữa không có replay nào chạy trên #201/#202 cả đợt — xem F-245-T4-18).
- **F-245-T4-17: POSTBOOT #200 = UNDETERMINED (ĐỀ XUẤT FINAL của T56-245); POSTBOOT #201 = FAIL (ĐỀ XUẤT FINAL của T56-245); POSTBOOT #202 = FAIL (ĐỀ XUẤT FINAL của T56-245).** T4 chỉ cung cấp bằng chứng gate0 độc lập: check-only T4 trên #202 FAIL 11/11 (exit 1) — corroboration cho đề xuất FAIL #202 của T56 (cùng poll0/poll1 byte-identical FAIL của T56 + selfcheck T8). Caveat của T56 cho #202 (replay muộn chưa loại trừ — tiền lệ #75) được ghi nhận; parent quyết FAIL hay hạ xuống UNDETERMINED. POSTBOOT #195 = PASS (nền — parent CHẤP NHẬN (g)-243); POSTBOOT #198/#199 = PASS (parent CHẤP NHẬN (g)-244).
- **F-245-T4-18: T56-245 KHÔNG sửa cell bằng tay — VÀ replay host KHÔNG CHẠY trên #201/#202 (khác #199 đợt 244).** Watcher-245 chạy 2 kiếp (pid 16375 trên #201, START 17:44:12Z, chết cùng reboot; pid 4025 trên #202, START 18:04:16Z); cả hai kiếp đều MONITOR-ONLY (STALL-OBSERVED, không repair); dpkg 2 dòng đóng băng cả đợt trên cả hai boot (md5 `522d1bd4` trên #201 từ 15:43:57Z; `df91b25e` trên #202 từ 18:02:26Z); cache 0, lists 3→5, gst_sys 0; `/var/log/apt/` KHÔNG TỒN TẠI trên cả hai boot. ENOSPC #201/#202 thô → T2-245 (FINAL thuộc T2-245).
- **F-245-T4-8: Poller 3 instance đo thật (130 poll) + 0 test.** Instance 2 (pid 20041 — wrapper; poll-wait con): 18 poll #1–#18, 17:45:16–17:58:21Z, boot 70780d92, chết theo reboot (3 poll #19–#21 đệm trong LOG_BUF, MẤT — không có trong log). Instance 3 (pid 3513): 72 poll #19–#90, 18:03:28–18:57:18Z, boot f6fe816f, khởi động lại với POLL_RESUME=18 (poll #19+; stats-245.py tách instance theo dòng start nên không ghi đè; đánh số poll LIÊN TỤC #1–#130, trừ 3 poll mất). Instance 4 (pid 27259): 40 poll #91–#130, 18:59:33–19:29:46Z, boot f6fe816f, khởi động lại sau khi T4 kill để sửa lỗi ngày (POLL_RESUME=88; xem F-245-T4-14). KHÔNG CHẠY POLL_TEST — bỏ qua có ý để tránh tải WebKit trong khe tách pha P2 (thử nghiệm (A), parent (n)-235; như đợt 237/240/241/242/243/244). Instance 1 = poll-test (KHÔNG CHẠY — nhãn dành sẵn, như đợt 242/243/244).
- **F-245-T4-10: Không có lỗi setup.** `check-files-245.sh` PASS trước setup (17:44:48Z — mọi md5 khớp: probe 4291e539, b.json 078938cf, vite config e3e874e1, 10 analyzer; preview.tsx 7de56451 == tree-md5.txt lúc setup — cây KHÔNG đổi lúc setup) — quy tắc đợt 158 đã tuân thủ. Poller KHÔNG gọi lại check-files giữa đợt (không có attempt nào để gọi — check-files chỉ gọi trước attempt).
- **F-245-T4-11: 5 script T4-227 md5 nguyên** (f9b49ec0 run-attempt-227.sh, ca232bcc run-analyzers-227.sh, 65d26aa2 distinct-seq-227.py, adadb0d5 spike-report-227.py, 9825de19 check-files-227.sh — kiểm lại trong `round227-t4/` lúc 17:44Z).
- REDO: T4 không kiểm thêm trong đợt này (F-226-T8-9 ĐÃ ĐÓNG WONTFIX-by-design bởi parent (k)-233).
- **F-245-T4-16: tree-md5.txt ĐÃ CẬP NHẬT 7de56451 → 8a159dd0 giữa đợt (17:58:48Z, sau khi ổn định 10 poll — xem §7.4); cây ĐẠT 93/130 poll.** Chi tiết đổi cây: 7de56451 (setup, 491.607 B) → 04316848 (poll #6 17:49:04Z) → fdf470d0 (poll #7 17:49:49Z) → 8a159dd0 (poll #8 17:50:35Z, 500.747 B, mtime 17:50:23Z) → **890955ed (poll #107 19:12:07Z, 501.148 B, mtime 19:11:41Z)**. T4 cập nhật tree-md5.txt lên 8a159dd0 lúc 17:58:48Z (gate CLEAR trước khi ghi; cây ổn định 8a159dd0 từ poll #8 đến #17, 10 poll) — KHÔNG cập nhật lên 890955ed lúc 19:11:41Z (gate vốn không mở được do gate0 + load; giá trị tham chiếu trong lúc đo giữ 8a159dd0; parent quyết 890955ed có phải cây mới cho đợt 246 không). Cây ĐẠT 93/130 poll (5× 7de56451 + 88× 8a159dd0); MD5-KHAC 37 poll (1× 04316848, 1× fdf470d0, 11× 8a159dd0-khi-kyd-7de56451, 24× 890955ed). **tree-md5.txt nằm NGOÀI repo-1** (`hidden_files/round245-t4/tree-md5.txt`, đường dẫn tuyệt đối) → LOẠI khỏi paths/new theo lệ r228 (entry loại trừ thứ 6), chỉ đếm trong entries — xem §8. (Khác đợt 244: ở đó cây cập nhật 1 lần ở setup theo quyết parent (m)-243; ở đây cây đổi 2 lần GIỮA đợt do luồng khác sửa preview.tsx trong lúc làm sản phẩm — T4 chỉ cập nhật 1 lần, sau khi ổn định.)

## §7. Poll / W1 / DECODE

### §7.1 Poller

- Instance 2 (18 poll, #201): 17:45:16–17:58:21Z, boot 70780d92; RAM 2.492–5.707 MB (≥1024: 18/18; <500: 0); load1<2 0/18, load5<2 0/18, blockers>0: 15, apt>0: 0; gate0 khong-dat 18/18; lock co 14, khong 4; dpkg 2 → 2.
- Instance 3 (72 poll, #202): 18:03:28–18:57:18Z, boot f6fe816f; RAM 240–2.921 MB (≥1024: 37/72; 500–1023: 24/72; <500: 11/72); load1<2 41/72, load5<2 35/72, blockers>0: 0, apt>0: 0; gate0 khong-dat 72/72; lock stale-boot 72; dpkg 2 → 2; chuỗi RAM<500 dài nhất: 4 poll.
- Instance 4 (40 poll, #202): 18:59:33–19:29:46Z, boot f6fe816f; RAM 1.348–4.233 MB (≥1024: 40/40; <500: 0/40); load1<2 0/40, load5<2 0/40, blockers>0: 32, apt>0: 0; gate0 khong-dat 40/40; lock co 29, khong 6, stale-boot 5; dpkg 2 → 2; chuỗi RAM<500 dài nhất: 0 poll.
- Tổng poll thật: 130. RAM toàn phiên: min 240, max 5.707 MB, ≥1024: 95/130, <500: 11/130.
- Không có instance test (F-245-T4-8).
- Poll "gần-mở" (load1<2 + load5<2 + RAM≥1024): 11/130 — #25, #32–#36, #39, #40, #45–#47 — TẤT CẢ trong cửa DECODE #2 và thiếu gate0 (xem §2).
- Cửa DECODE quan sát trong phiên poll (poll flag): **#1 smoke ~17:58:51–18:01:13Z (3 poll đệm MẤT theo reboot — không quan sát được bằng flag; xem §7.2)** + **#2 18:03:28–18:04:14Z (~46 s theo poll)** + **#3 18:05:01–18:55:46Z (~3.045 s theo poll)** — xem `decode-windows-245.txt` (poller ghi lúc thoát 19:30:31Z). P3 ghi theo marker: smoke ~17:58:51Z–18:01:13Z (sống; marker STALE đến 18:02:59Z) + run1 18:03:01–18:03:50Z + run2 18:04:41–18:55:45Z — KHỚP trong độ phân giải poll 45 s.
- Sau khi poller thoát (19:30:31Z): T4 không quan sát thêm cửa DECODE nào (không còn phiên poll); marker DECODE-MEASURING vẫn vắng lúc kiểm cuối 19:42:22Z.

### §7.2 Quét DECODE — 17 file cửa smoke + 0 file cửa #1 + 61 file cửa #2 (ghi nhận, parent phán) + 0 lần ghi của chính T4 trong cửa

- **F-245-T4-13 (tiếp): Quét độc lập của T4** (`find -newermt` biên theo marker P3 + biên theo poller; chạy 19:33–19:34Z — KHỚP quét của P3-245 từng file theo giờ tường; P3 đã nộp LIMITS lúc T4 kiểm nên đối chiếu theo driver-245.log + LIMITS P3):
  - **Cửa smoke (marker ~17:58:51Z–18:01:13Z sống; STALE đến 18:02:59Z; poller KHÔNG quan sát được bằng flag — 3 poll đệm mất theo reboot):**
    - **T9 `round245-t9/t9-245-analyze.py` (mtime 17:58:58.703Z)** — +7,7 s sau bằng chứng marker đầu tiên (17:58:51Z).
    - **T9 `round245-t9/t9-245-live-analyze.py` (mtime 17:58:58.797Z)** — +7,8 s.
    - **T9 `round245-t9/t9-245-b2-analyze.py` (mtime 17:58:58.887Z)** — +7,9 s.
    - **P2 `round245-p2/volkey245-preview-run3.json` (mtime 17:59:54.597Z)** — +63,6 s sau khi marker lên.
    - **P3 (chủ cửa, 13 file):** `suite245-run.log` 18:01:03.270Z + 10 log test `suite245/*.test.log` 17:59:15–18:01:03Z + `probe-245-longA-normal-smoke.log` 18:01:13.400Z + `audio-probe-245-longA-300s-gop300-720p-smoke.json` 18:01:13.376Z — công việc đo của P3 (kể cả bộ test suite245 chạy trong lúc smoke — file của chính P3 trong thư mục của P3).
    - Cả 3 file T9 + 1 file P2 đều RÕ RÀNG trong cửa theo giờ tường (cách mép mở >33 s — không phải vùng biên; khác nhãn "vùng biên" của T4 ở đợt 244 đã bị parent đính chính ở (h)-244). **T4 ghi là RÕ RÀNG trong cửa — parent phán** (không tự kết luận vi phạm/không vi phạm; lưu ý tiền lệ F-243-T2-1/F-244-T9-1: script phân tích trong cửa không được miễn trừ như dữ liệu cadence).
    - **T4 `round245-t4/NHAP-245-T4.txt` + `tree-md5.txt` (mtime 17:58:48.394Z)** — 2,6 s TRƯỚC bằng chứng marker đầu tiên (17:58:51Z); gate245.sh CLEAR lúc ghi (17:58:48Z) — xem §7.4.
    - **Repo-1: 0 file trong cửa smoke** (cả biên marker lẫn biên poller).
  - **Cửa #1 (marker 18:03:01–18:03:50Z; poll 18:03:28–18:04:14Z):**
    - **mtime: 0 file** (cả repo-1 lẫn hidden_files).
    - **birth-time: 2 file của P3** (chủ cửa): `driver-245-nohup.out` + `probe-245-longA-normal-long.log` — sinh ra trong cửa #1 (lúc driver run1 bắt đầu) nhưng mtime sau đó (nohup.out mtime 18:04:41Z — tạo lại lúc run2; probe log mtime 18:10:26Z).
    - File của chính T4 trong cửa #1: KHÔNG CÓ (poller instance 3 khởi động 18:03:28Z TRONG cửa #1 với redirect `/dev/null` — 0 lần ghi; các dòng log đệm trong bộ nhớ, xả sau khi marker gỡ 18:03:50Z).
    - **Repo-1: 0 file trong cửa #1.**
  - **Cửa #2 (marker 18:04:41–18:55:45Z; poll 18:05:01–18:55:46Z):**
    - **P1 (45 file, 18:04:54–18:07:53Z):** `out/shaky-stab10.*` (9 file: mp4 + 8 png) + `out/shaky-stab20.*` (10 file: json + mp4 + 8 png) + `out/shaky-bal.*` (10 file) + `out/shaky-strong.*` (10 file) + `out/static-none.*` (4 file: json + mp4 + 2 png) + `render-245-run.out` 18:07:38Z + `render-245.log` 18:07:53Z — công việc render của P1 trong cửa driver của P3.
    - **T56 (2 file):** `round245-t56/poll1-runner-202.sh` (mtime 18:05:16.180Z) + `poll1-runner-202.log` (mtime 18:05:21.069Z) — runner poll1 postboot của T56 (chết cùng reboot lần 21 trước khi chạy poll1 — xem F-245-T56-2).
    - **P3 (chủ cửa, 14 file):** `driver-245-nohup.out` 18:04:41Z + `audio-probe-...-normal-long.json` 18:09:27Z + `probe-245-longA-normal-long.log` 18:10:26Z + `audio-probe-...-normal-a.json` 18:17:18Z + `probe-245-longA-normal-a.log` 18:18:16Z + `SAMPLER245-ON` + `early-rate245.log` 18:18:31Z + `audio-probe-...-normal-b.json` 18:22:38Z + `conc245-b.log` + `probe-245-longA-normal-b.log` 18:23:37Z + `audio-probe-...-normal-c.json` 18:28:02Z + `conc245-c.log` + `probe-245-longA-normal-c.log` 18:29:01Z + `audio-probe-...-normal-d.json` 18:54:46Z — công việc đo của P3.
    - File của chính T4 trong cửa #2: KHÔNG CÓ (poller chỉ đệm log trong bộ nhớ; check-only BỎ QUA ở mọi poll trong cửa #2; không có file blockers-ps/list-#21–#87 trên đĩa — kiểm chứng độc lập; không có lần ghi file nào của T4 trong cửa #2).
    - **Repo-1: 0 file trong cửa #2** (cả biên marker lẫn biên poller).
  - **T4 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm** — T10/parent phán (tiền lệ 241/242/243/244). Chuỗi DECODE vào đợt 245 = 64 (parent (h)-244); parent quyết chuỗi sau đợt 245 + có gán số vi phạm cho các file trên hay không.
- Thử nghiệm (A) — xem §7.1/F-245-T4-19: T4 giữ cửa đóng + bỏ qua check-only đến 18:10Z theo thiết kế (poll #1–#20, 0 vi phạm của T4 trong khe); P3 mở DECODE đầu tiên (smoke) ~17:58:51Z = mở +23m00s, SAU 10 phút đầu đợt (hết 17:45:51Z) nên ĐÚNG luật 10 phút (tiền lệ (A)-243: marker đầu 06:18:01Z = mở +42m10s; (A)-244: marker đầu 11:46:01Z = mở +10m10s — đợt này +23m00s). Lưu ý: do lỗi ngày F-245-T4-14, việc bỏ qua check-only của T4 kéo dài đến 18:59:33Z (vượt mốc 18:10Z) — không phải thiết kế.

### §7.3 W1 — 0 cửa

- Không có lượt hợp lệ nào nên T4 không tạo marker W1-ACTIVE lần nào (`CUA YEN MO`: 0 lần trong poll-t4.log). Không có cửa W1 để quét.
- Chuỗi W1 0-vi-phạm **GIỮ 1** (không có cửa mới — tiền lệ đợt 243: không có cửa W1 nên chuỗi GIỮ 0 lúc đó).

### §7.4 DECODE — 0 lần ghi của chính T4 trong cửa + 2 lần ghi sát mép + quy trình gate + lỗi ngày

- **F-245-T4-13 (tóm): DECODE — T4 tự thân 0 lần ghi file trong cả 3 cửa.** Các lần ghi của T4 đều có kiểm gate CLEAR riêng và đều rơi NGOÀI mọi cửa: setup (mkdir + copy + sed, 17:44–17:45Z, trước cửa smoke); cập nhật tree-md5.txt + NHAP (17:58:48Z — xem caveat dưới); sửa script lỗi ngày (18:57:31Z — sau khi cửa #2 gỡ 18:55:45Z); NHAP bổ sung (19:00:44Z); stats/median-chain (19:37Z); LIMITS này (19:42Z). Khởi động lại poller 18:03:28Z (TRONG cửa #1) và 18:59:33Z (ngoài cửa) đều dùng redirect `/dev/null` — 0 lần chạm file (bài học F-244-T4-13 đã áp dụng ĐÚNG — khác đợt 244: redirect `2> poll-t4.err.log` chạm file 0 byte trong cửa).
- **Caveat mép cửa smoke (0 vi phạm thực tế, ghi rõ để parent phán): 2 lần ghi của T4 lúc 17:58:48.394Z (NHAP-245-T4.txt + tree-md5.txt) nằm 2,6 s TRƯỚC bằng chứng marker đầu tiên của cửa smoke (dòng log P3 "17:58:51 co DECODE-MEASURING da dat").** Gate245.sh kiểm lúc 17:58:48Z cho CLEAR 6/6 vang — tại thời điểm ghi, marker CHƯA hiện (P3 đặt marker trong khoảng 17:58:48–17:58:51Z; không có dòng log nào của P3 ghi giờ DAT chính xác cho smoke — chỉ có dòng "da dat" 17:58:51Z). Nếu parent tính cửa smoke từ lúc P3 bắt đầu đặt marker (không rõ giờ chính xác, có thể sớm hơn 17:58:51Z vài giây), 2 lần ghi này có thể rơi vào vùng biên ±33 s của mép mở — T4 ghi rõ để parent phán, KHÔNG tự kết luận.
- **F-245-T4-14 (LỖI NGÀY — lỗi setup của chính T4, tự báo): DEADLINE_S + PHASE_SPLIT_END_S (poll-wait) + END_S (monitor) ghi nhầm ngày 2026-12-07 thay vì 2026-12-06 UTC (nhầm lịch +07 với UTC).** Hậu quả: (1) check-only KHÔNG BAO GIỜ chạy ở instance 2 + 3 (poll #1–#90 toàn "BO QUA (khe tach-pha)"); (2) gate không bao giờ mở được (điều kiện NOW_S ≥ PHASE_SPLIT_END_S không bao giờ thỏa); (3) deadline thật của poller lệch +24h (19:30Z 07/12 thay vì 06/12). Phát hiện 18:55:58Z (poll #88 lúc 18:55:46Z vẫn "BO QUA khe tach-pha"). Sửa 18:57:31Z (gate CLEAR): DEADLINE_S → 2026-12-06 19:30:00 UTC; PHASE_SPLIT_END_S → 2026-12-06 18:10:00 UTC; monitor END_S → 2026-12-06 19:35:00 UTC; kill poller 3513 lúc 18:57:41Z, monitor khởi động lại instance mới pid 27259 lúc 18:59:33Z (chậm ~112 s do pgrep -f của monitor trùng shell của chính T4 — xem F-245-T4-20). **Thiệt hại thực tế: CHỈ 1 lần check-only (#89, i%4==1, 18:56:32Z — poll duy nhất trong instance 2–3 vừa qua 18:10Z, vừa ngoài DECODE, vừa đến lượt chạy check-only) + 0 attempt** (gate0 trên cell trần vốn FAIL — check-only #91 chạy 3 phút sau đó FAIL y hệt; 11 poll gần-mở đều trong cửa DECODE nên gate cũng không mở được dù check-only có chạy). Instance 4 sau khi sửa chạy ĐÚNG (11 lần check-only, 29 lần bỏ qua theo chu kỳ). Bài học: **kiểm tra DEADLINE_S/PHASE_SPLIT_END_S bằng `date -d` ngay sau khi sed setup — đối chiếu với `date -u` hiện tại trước khi khởi động poller.**
- **F-245-T4-15: GAP đổi TRONG LÚC T4 đo — ghi nhận, KHÔNG phán nguồn gốc (đã xác minh là công việc hợp lệ).** GAP: lúc T4 mở đợt: 1.798.643 B / `dd0849bf`; lúc T4 kiểm 19:31Z: GAP **1.841.544 B / `7406061483257a75819d4e229b0b0b52`**, mtime **17:45:34Z** (+42.901 B) — T01-245 append **§172 (Đợt 244)** theo §14.2-244 bản parent thật (nguồn ghi rõ ở §172 dòng cuối: append 17:45Z sau khi kiểm agg-244 83.498 B / `c957e9a6`; KHÔNG trích narrative giả; KHÔNG tự phán đợt sạch/pre-fill). Lần ghi 17:45:34Z rơi vào lúc T4 đang setup (giữa lúc copy script và lúc khởi động poller 17:45:16Z; T4 không ghi file nào lúc đó); không có cửa DECODE nào mở lúc đó nên không ảnh hưởng quét DECODE.
- **F-245-T4-12 (quy trình gate của T4):** kiểm tay 6 marker 17:44:48Z (CLEAR) trước mkdir/copy setup + kiểm gate245.sh CLEAR 17:44:48Z trước khi chạy check-files + kiểm gate245.sh CLEAR riêng trước MỌI lần ghi/sửa hậu xử lý (cập nhật tree-md5.txt + NHAP 17:58:48Z, sửa script lỗi ngày 18:57:31Z, NHAP bổ sung 19:00:44Z, sửa stats-245.py 19:37Z, stats 19:37Z, median-chain 19:37Z, scan-windows 19:33:35Z, LIMITS này 19:42:22Z) + kiểm tay 6 marker 18:03:05Z (phát hiện DECODE-MEASURING HIỆN — T4 khởi động lại poller + monitor bằng redirect `/dev/null`, 0 lần ghi file — xem F-245-T4-20) + kiểm 19:33:35Z (CLEAR) trước khi chạy scan-windows. 1 lần kiểm THẤY marker HIỆN (18:03:05Z — xem trên); 0 BLOCKED.
- **F-245-T4-20: Poller + monitor chết theo reboot; CẢ HAI ĐƯỢC KHỞI ĐỘNG LẠI (khác đợt 244 — bài học F-244-T4-20 đã áp dụng).** Runtime restart ~18:01:13Z (chính là reboot #201→#202) giết poller instance 2 sau poll #18 (17:58:21Z) + monitor-245.sh + lệnh chờ của T4; T4 phát hiện 18:02:38Z (poll log dừng ở #18, không còn process poll-wait; boot đã đổi sang #202) và khởi động lại poller 18:03:28Z với POLL_RESUME=18 (instance 3, pid 3513) + monitor (pid 3598) — 18 poll đầu BẢO TOÀN (append vào cùng poll-t4.log; stats tách instance theo dòng start). Monitor khởi động lại poller lần 2 lúc 18:59:33Z (sau khi T4 kill để sửa lỗi ngày — xem F-245-T4-14) nhưng CHẬM ~112 s: `pgrep -f "poll-wait-t4-245.sh"` của monitor trùng với shell `exec` của chính T4 (dòng lệnh của T4 chứa chuỗi đó) nên monitor tưởng poller còn sống trong lúc T4 đang chờ. Bài học: **monitor nên dùng mẫu pgrep chính xác (`^bash poll-wait-t4-245\.sh$`) thay vì chuỗi con — và T4 không nên để lệnh chờ dài chứa tên script poller trong lúc monitor đang canh.**

## §8. Nguồn / F-numbers / handoff cho T10 và parent

### F-numbers T4-245 (tóm tắt)

| Số | Nội dung |
|---|---|
| F-245-T4-1 | Yên #110 0/3 — KHÔNG ĐẠT (0 lượt hợp lệ); P3' GIỮ 69; median n GIỮ 64, mean GIỮ 48,125; gap GIỮ 5; chuỗi 0-valid 0 → 1 |
| F-245-T4-2 | Sổ đề xuất GIỮ 197/200 distinct, occ 296/315 (0 lượt hợp lệ, không đổi) |
| F-245-T4-3 | Median chain GIỮ (verified_core n 64, mean 48,125, gap 5); labellag/lag5 GIỮ 2 (0 lượt hợp lệ) |
| F-245-T4-4 | Spike/B2 — 0 attempt, không có dữ liệu sampler; không báo spike |
| F-245-T4-5 | P1/P3-A1/P7 — 0 attempt, không chạy (không có JSON) |
| F-245-T4-6 | Reboot #201→#202 lúc 18:01:13Z giữa đợt (lần thứ 21 liên tiếp); #201 sống 8.298 s; 3 poll mất theo reboot (đệm LOG_BUF) |
| F-245-T4-7 | Gate0: cờ T5 không áp dụng lần nào; check-only T4 FAIL 11/11 (cell trần #202); T4 KHÔNG tự --repair |
| F-245-T4-8 | Poller 3 instance (130 poll) + 0 test; khởi động lại sau reboot (POLL_RESUME=18) + sau kill sửa lỗi ngày (POLL_RESUME=88); 3 poll mất (instance 2 #19–#21) |
| F-245-T4-9 | W1: 0 cửa; chuỗi W1 0-vi-phạm GIỮ 1 |
| F-245-T4-10 | Không lỗi setup (check-files PASS trước setup; 5 script T4-227 md5 nguyên — xem F-245-T4-11) |
| F-245-T4-11 | 5 script T4-227 md5 nguyên (f9b49ec0/ca232bcc/65d26aa2/adadb0d5/9825de19) |
| F-245-T4-12 | Quy trình gate của T4: kiểm 6 marker + soạn trước/ghi ngay; kiểm CLEAR riêng trước MỌI lần ghi hậu xử lý; 1 lần kiểm THẤY marker HIỆN (18:03:05Z); 0 BLOCKED |
| F-245-T4-13 | DECODE — quét độc lập: 17 file cửa smoke (T9 ×3 + P2 ×1 + P3 ×13 chủ cửa) + 0 file mtime cửa #1 (+2 birth P3) + 61 file cửa #2 (P1 ×45 + T56 ×2 + P3 ×14 chủ cửa); repo-1: 0 file; T4 tự thân 0 lần ghi trong cửa; T4 KHÔNG gán số vi phạm |
| F-245-T4-14 | LỖI NGÀY setup của chính T4 (2026-12-07 thay vì 2026-12-06 UTC) — chỉ mất 1 lần check-only (#89), 0 attempt; đã sửa + khởi động lại poller |
| F-245-T4-15 | GAP đổi 17:45:34Z (+42.901 B — T01-245 append §172 theo §14.2-244 bản parent) — công việc hợp lệ |
| F-245-T4-16 | tree-md5.txt ĐÃ CẬP NHẬT 7de56451 → 8a159dd0 (17:58:48Z); cây ĐẠT 93/130 poll; đổi lần 2 → 890955ed 19:11:41Z (KHÔNG cập nhật); file nằm NGOÀI repo-1 → LOẠI khỏi paths/new (lệ r228 entry loại trừ thứ 6) |
| F-245-T4-17 | POSTBOOT #200 UNDETERMINED / #201 FAIL / #202 FAIL (đề xuất FINAL của T56-245; T4 chỉ cung cấp bằng chứng gate0) |
| F-245-T4-18 | T56-245 không sửa cell bằng tay; replay host KHÔNG chạy trên #201/#202 (dpkg 2 dòng cả đợt) |
| F-245-T4-19 | Thử nghiệm (A): P3 mở DECODE đầu +23m00s (ĐÚNG luật 10 phút); T4 giữ cửa đóng đến 18:10Z theo thiết kế, kéo dài đến 18:59:33Z do lỗi ngày (F-245-T4-14) |
| F-245-T4-20 | Poller + monitor chết theo reboot; CẢ HAI ĐƯỢC KHỞI ĐỘNG LẠI (bài học F-244-T4-20 đã áp dụng); monitor khởi động lại poller sau kill chậm ~112 s (pgrep -f trùng shell của T4) |

### Trạng thái nộp cờ (lúc T4 đóng, ~19:43Z)

- 10 cờ đã nộp trước T4 (P1, P2, P3, P4, T01, T2, T56, T5, T7, T9 — đều có LIMITS + `.done`); T4 là cờ thứ 11. T8/T10 chưa có `.done` lúc T4 kiểm (19:42Z).
- Đề xuất T10/parent khi đóng đợt 245:
  - (a) Yên #110 0/3 — **KHÔNG ĐẠT** (0 lượt hợp lệ); **P3' GIỮ 69; median n GIỮ 64, mean GIỮ 48,125; gap GIỮ 5; chuỗi 0-valid 0 → 1.**
  - (b) Sổ đề xuất **GIỮ 197/200 distinct, occ 296/315** (0 lượt hợp lệ, không có gì để thăng cấp).
  - (c) Phán chuỗi labellag (b) 0-occ và chuỗi lag5 0-event: 0 lượt hợp lệ → **cả hai GIỮ 2** (tiền lệ (j)-243).
  - (d) W1: **0 cửa**; chuỗi W1 0-vi-phạm **GIỮ 1** (không có cửa mới).
  - (e) Phán F-245-T4-6 (reboot #201→#202 giữa đợt, lần thứ 21 liên tiếp; #201 sống 8.298 s; cả hai boot đều trần) và F-245-T4-7 (gate0 chỉ dựa được vào check-only của chính T4 và FAIL 11/11; cờ T5 không áp dụng lần nào) và F-245-T4-17 (**POSTBOOT #200 = UNDETERMINED / #201 = FAIL / #202 = FAIL** — đề xuất FINAL của T56-245, parent quyết; T4 corroboration cho #202 bằng check-only FAIL 11/11; caveat replay muộn của T56 cho #202) và F-245-T4-18 (#201/#202 KHÔNG ĐƯỢC REPLAY — có cần parent can thiệp gì cho đợt 246 không?).
  - (f) Ghi nhận cây đổi 2 lần giữa đợt (7de56451 → 8a159dd0 → 890955ed) và T4 chỉ cập nhật tree-md5.txt 1 lần lên 8a159dd0 (F-245-T4-16); cây ĐẠT 93/130 poll; tree-md5.txt nằm NGOÀI repo-1 → LOẠI khỏi paths/new (lệ r228 entry loại trừ thứ 6).
  - (g) Ghi nhận thử nghiệm tách pha (A): P3 mở DECODE đầu tiên +23m00s (ĐÚNG luật 10 phút); T4 giữ cửa đóng đến 18:10Z theo thiết kế nhưng kéo dài đến 18:59:33Z do lỗi ngày (F-245-T4-14); (A) GIỮ làm lệ đứng hay không — parent quyết.
  - (h) Ghi nhận DECODE đợt 245: 3 cửa (marker P3: smoke ~17:58:51–18:01:13Z sống, STALE đến 18:02:59Z + run1 18:03:01–18:03:50Z + run2 18:04:41–18:55:45Z; poller quan sát KHỚP trong độ phân giải 45 s, trừ cửa smoke mất 3 poll đệm theo reboot); quét độc lập của T4 — 17 file cửa smoke (T9 t9-245-analyze.py/live-analyze.py/b2-analyze.py 17:58:58Z + P2 volkey245-preview-run3.json 17:59:54Z + P3 13 file chủ cửa) + 0 file mtime cửa #1 (+2 file birth của P3) + 61 file cửa #2 (P1 45 file out/shaky-* + render-245 18:04:54–18:07:53Z + T56 poll1-runner-202.sh/.log 18:05:16/18:05:21Z + P3 14 file chủ cửa) + **0 lần ghi file của chính T4 trong cửa** (caveat: 2 lần ghi 17:58:48Z, 2,6 s trước bằng chứng marker đầu tiên của cửa smoke — xem F-245-T4-13/§7.4); repo-1: 0 file; chuỗi DECODE vào đợt = 64 (parent (h)-244) — parent quyết chuỗi sau đợt 245 + có gán số vi phạm cho các file trên hay không.
  - (i) Ghi nhận GAP đổi 17:45:34Z trong lúc T4 setup (F-245-T4-15) — công việc T01-245 (append §172 theo §14.2-244 bản parent thật), hợp lệ.
  - (j) Ghi nhận lỗi ngày setup của chính T4 (F-245-T4-14 — chỉ mất 1 lần check-only #89, 0 attempt; đã sửa) + caveat 2 lần ghi sát mép cửa smoke (F-245-T4-13/§7.4) + monitor khởi động lại poller chậm ~112 s do pgrep trùng shell (F-245-T4-20).
  - (k) Chuỗi khớp (q) đề xuất: T10-245 = 24, parent-245 = 25 (parent-244 = 23; không có T10-238/239 trong chuỗi).

### Nguồn

- GAP: `~/workspace/repo-1/PHASE9_GAP_ANALYSIS.md` (lúc mở đợt 245: 1.798.643 B / `dd0849bf`; lúc T4 kiểm 19:31Z: 1.841.544 B / `7406061483257a75819d4e229b0b0b52`, mtime 17:45:34Z — T01-245 append §172 theo §14.2-244 bản parent); aggregate-244 bản parent: `docs/PHASE9_ROUND244_LIMITS.md` (83.498 B / `c957e9a6`, 203 dòng, 17 bullet, mtime 15:41:20Z — parent đóng lượt 22:22 +07 06/12, pre-fill #39 nhưng đã đóng/chấp nhận).
- Thư mục làm việc: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round245-t4/` (xem Phụ lục B).
- Bằng chứng DECODE: `decode-windows-245.txt` (2 cửa trong phiên poll; cửa smoke mất 3 poll đệm theo reboot — xem F-245-T4-8) + `scan-windows-245-out.txt` (quét 373.308 file) + driver-245.log của P3 (mốc marker) + LIMITS P3-245.
- Bằng chứng gate0: `postboot-t4-245-gate0wait-i3-*.log` (11 file: #91, #93, #97, #101, #105, #109, #113, #117, #121, #125, #129 — tất cả exit 1, 1.146 B, "KET LUAN: CHUA DU") + `round244-t56/POSTBOOT_PASS` (cờ #198, không khớp boot #201/#202) + T56-245 LIMITS (POSTBOOT #200/#201/#202 đề xuất FINAL).
- Bằng chứng cây: poll #1 tree=YES:md5=7de56451 (17:45:16Z) → poll #6 MD5-KHAC:04316848 (17:49:04Z) → poll #8 MD5-KHAC:8a159dd0 (17:50:35Z) → poll #19 tree=YES:md5=8a159dd0 (18:03:28Z, sau khi T4 cập nhật tree-md5.txt) → poll #106 tree=YES:md5=8a159dd0 (19:11:19Z) → poll #107 MD5-KHAC:890955ed (19:12:07Z); `preview.tsx` mtime 17:50:23Z (8a159dd0) rồi 19:11:41Z (890955ed).
- Bằng chứng reboot: btime/boot_id trực tiếp từ /proc (18:02:38Z) + poll #18→#19 đổi boot + T56-245/P3-245 đồng thuận (lần 21).

## Phụ lục A — Poll stats

- Instance 2 (18 poll, #201): 17:45:16–17:58:21Z, boot 70780d92; RAM 2.492–5.707 MB (≥1024: 18/18; <500: 0/18); load1<2 0/18, load5<2 0/18, blockers>0: 15, apt>0: 0; gate0 khong-dat 18/18; lock co 14, khong 4; dpkg 2 → 2; chuỗi RAM<500 dài nhất: 0 poll.
- Instance 3 (72 poll, #202): 18:03:28–18:57:18Z, boot f6fe816f; RAM 240–2.921 MB (≥1024: 37/72; 500–1023: 24/72; <500: 11/72); load1<2 41/72, load5<2 35/72, blockers>0: 0, apt>0: 0; gate0 khong-dat 72/72; lock stale-boot 72; dpkg 2 → 2; chuỗi RAM<500 dài nhất: 4 poll.
- Instance 4 (40 poll, #202): 18:59:33–19:29:46Z, boot f6fe816f; RAM 1.348–4.233 MB (≥1024: 40/40; <500: 0/40); load1<2 0/40, load5<2 0/40, blockers>0: 32, apt>0: 0; gate0 khong-dat 40/40; lock co 29, khong 6, stale-boot 5; dpkg 2 → 2; chuỗi RAM<500 dài nhất: 0 poll.
- Tổng poll thật: 130. RAM toàn phiên: min 240, max 5.707 MB, ≥1024: 95/130, <500: 11/130.
- Không có instance test (F-245-T4-8).
- Poll "gần-mở" (load1<2 + load5<2 + RAM≥1024): 11/130 — #25, #32–#36, #39, #40, #45–#47 — tất cả trong cửa DECODE #2 và thiếu gate0 (xem §2).
- File: `stats-245-out.txt`, `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `decode-windows-245.txt`, `postboot-t4-245-gate0wait-i3-*.log` (11 file), `scan-windows-245-out.txt`.

## Phụ lục B — Danh sách file round245-t4/ (tham chiếu — chỉ file text, KHÔNG binary)

- Script: `gate245.sh`, `poll-wait-t4-245.sh`, `run-attempt-245.sh`, `run-analyzers-245.sh`, `check-files-245.sh`, `check-classb-t4.sh`, `t4-attempt-inner.sh`, `analyze-t4-*.py` (10), `distinct-seq-245.py`, `spike-report-245.py`, `stats-245.py`, `build-median-chain-245.py`, `scan-windows-245.py`, `scan-windows-245-outer.py`, `monitor-245.sh`, `tree-md5.txt` (8a159dd0), `probe121t3-ghost-k7.webkit.mjs`, `b.json`, `vite.t4-temp.config.mjs`.
- Ledger: `distinct-seq-ledger-244-proposed.json` (197/200 distinct, occ 296/315 — ĐÃ THĂNG CẤP theo (l)-244, KHÔNG đổi đợt này; KHÔNG ghi ledger đề xuất mới cho đợt 245).
- Output: `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `stats-245-out.txt`, `median-chain-245.json` + `median-chain-245-out.txt`, `decode-windows-245.txt`, `postboot-t4-245-gate0wait-i3-*.log` (11 file), `blockers-ps/list-*.txt` (các poll có blockers>0 — KHÔNG có file #21–#87, đúng luật không lưu snapshot trong cửa DECODE; KHÔNG có file #19–#20 do DECODE/không blockers), `NHAP-245-T4.txt` (nháp làm việc), `scan-windows-245-out.txt`, `monitor-245.log` (0 byte — monitor đầu chết theo reboot trước khi flush; monitor sau ghi ra /dev/null).
- Attempt: KHÔNG CÓ (0 attempt — không có file attempt-done/JSON/analyzer/classb nào).
- KHÔNG stage: không có file binary nào trong batch T4; không có JSON đo nào (0 attempt).
