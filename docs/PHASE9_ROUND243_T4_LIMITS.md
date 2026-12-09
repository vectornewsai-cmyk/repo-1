# PHASE9_ROUND243_T4_LIMITS.md — T4-243 (đo yên #108 + sổ đề xuất)

- Đợt: 243 (đợt thứ 51 thực chạy theo hướng mới — Editing Core, nested clips phase 4 + playFalse test ép trigger + guard (A) gốc — theo P1/P3-243)
- Luồng: T4 (đo yên #108 + sổ đề xuất + thử nghiệm tách pha A)
- Boot lúc mở đợt: #195; boot lúc đo xong: #196 (reboot giữa đợt, xem F-243-T4-6). #195: btime 1796528179 = 03:36:19Z, boot_id `9356c9d6-e889-43c5-960d-18417592343e` (xác minh trực tiếp từ /proc lúc mở đợt). #196: btime 1796536148 = 05:49:08Z, boot_id `a8b69959-304b-442b-954c-d167b9ed5c90` (xác minh trực tiếp từ /proc 05:52Z, khớp thông báo điều phối + T56-243 + P3-243 §13.2).
- Hạn cứng: 08:35:51Z 06/12/2026 (epoch 1796546151); hạn cờ ~08:00Z; poller cắt 07:30:00Z (đúng lệ 240/242: cắt trước hạn cứng 1h05m) — poller thoát 07:30:14Z vì hết hạn (exit 5), 0 attempt.
- **CỬA YÊN ĐỢT 243: KHÔNG CÓ — gate không mở lần nào trong 137 poll.** Không có marker W1-ACTIVE nào được đặt; các luồng khác không bị hạn chế bởi cửa yên đợt này.
- Mốc đợt 242 (parent ĐÓNG, aggregate 90.376 B / `2309d2f8`, 304 dòng, 17 bullet (a)–(q) — đợt sạch #26; tổng điền sẵn GIỮ 38; (q) parent-242 = 19): yên #107 1/3 ĐẠT; **P3' 68; median n 63, mean 48,1508; gap 5; chuỗi 0-valid 0** (đứt ở 242 — có lượt hợp lệ; vào đợt 243 chuỗi = 0); sổ đề xuất **195/198 distinct, occ 289/308 — ĐÃ THĂNG CẤP** (parent (l)-242 chấp nhận); DECODE chuỗi 46 → 50; W1 chuỗi GIỮ 0; (A) GIỮ làm lệ đứng (cơ chế ĐẠT lần 5, đồng hồ KHÔNG ĐẠT lần 5, F-227-P2-2 GIỮ MỞ). Các số nền T4-243 dùng dưới đây đều theo §14.2-242 bản parent thật (đã kiểm lại trên đĩa: agg-242 90.376 B / `2309d2f8`, mtime 05:54:48Z; GAP §170 append 06:02Z theo đúng §14.2-242 — xem F-243-T4-15).

## §1. Verdict — Yên #108: 0/3 attempt — KHÔNG ĐẠT (0 lượt hợp lệ, gate không mở)

- **F-243-T4-1: Yên #108 0/3 — KHÔNG ĐẠT.** Poller chạy 05:46:38–07:30:14Z (2 instance, 137 poll), gate KHÔNG MỞ lần nào; 0 attempt (ngân sách 3 attempt không dùng lần nào); poller thoát exit 5 lúc 07:30:14Z vì hết hạn cắt 07:30Z. Hai lý do độc lập, cả hai đều chặn cửa suốt đợt:
  1. **Cây KHÔNG ĐẠT từ poll #34** (06:11:49Z): `preview.tsx` đổi md5 db710dee → 7de56451 lúc 06:11:19Z (P1-243 sửa — fix hitText dòng 8995, +1.185 B; P1-243 §2.2/§5 xác nhận) — tree-md5.txt vẫn giữ db710dee (cập nhật theo (m)-241). Cây ĐẠT 33/137 poll (poll #1–#33), KHÔNG ĐẠT 104/137 poll (#34–#137).
  2. **Gate0 KHÔNG ĐẠT 137/137 poll:** cờ T5 KHÔNG BAO GIỜ áp dụng (xem F-243-T4-7); check-only của chính T4 FAIL mọi lần chạy trên cell trần #196 (postboot_exit=1 suốt phiên; lần chạy cuối #137 pb_age=0) — #196 KHÔNG ĐƯỢC REPLAY (T56-243 §1: tới boot+1h08m vẫn trần, dpkg 2 dòng đóng băng, cache 0, không tiến trình apt nào).
  **P3' GIỮ 68; median n GIỮ 63, mean GIỮ 48,1508; gap GIỮ 5; chuỗi 0-valid 0 → 1** (đợt 243 là đợt 0-lượt-hợp-lệ đầu tiên kể từ khi chuỗi đứt ở 242; tiền lệ đợt 241: 0 → 1). **Chuỗi khớp (q) đề xuất: T10-243 = 20, parent-243 = 21** (parent-242 = 19 → T10-243 = 20 theo (q)-242/handoff T56-243).
- Sổ đề xuất: **195/198 distinct, occ 289/308 — GIỮ NGUYÊN (ĐÃ THĂNG CẤP theo (l)-242)**; không có lượt hợp lệ nên KHÔNG có ledger mới đợt 243 (xem §3).
- Labellag (b) + lag5: **KHÔNG ĐO** (không có lượt hợp lệ); cả hai chuỗi đề xuất GIỮ 1 (xem §4).
- **F-243-T4-13: DECODE — 0 vi phạm (T4 tự thân).** 1 cửa DECODE trong phiên poll (poller gộp smoke+driver của P3 thành 1 cửa 06:18:36–06:57:05Z, ~2.309 s; P3 ghi 2 cửa riêng: smoke 06:18:01–06:20:59Z + driver 06:21:17–06:57:03Z, khe 18 s < chu kỳ poll 45 s nên poller gộp). Trong cửa, poller chỉ ghi qua log_write có đệm (F-227-T4-2) — 53 poll (#43–#95) đệm trong bộ nhớ, xả ra file SAU khi marker gỡ (06:57:05Z); check-only BỎ QUA ở mọi poll trong cửa (pb_age tăng 0 → 54); snapshot ps chỉ chạy qua pipe, không lưu file blockers (không có file blockers-ps/list-#43–#94 trên đĩa — kiểm chứng độc lập); không có lần ghi file nào của T4 trong cửa. Mọi lần ghi hậu xử lý của T4 (sửa stats-243.py dòng 94 07:33:05Z, stats 07:33Z, sửa + chạy lại median-chain 07:34Z, LIMITS này) đều SAU khi cửa đóng và đều có kiểm gate CLEAR riêng.
- **F-243-T4-9: W1 — KHÔNG CÓ CỬA W1 (0 vi phạm).** Không attempt nào chạy nên T4 không đặt marker W1-ACTIVE lần nào; poll-t4.log có 0 lần nhắc "W1" (P3-243 §13.1 xác nhận độc lập). **Chuỗi W1 0-vi-phạm: GIỮ 0.** (Đính chính T56-243: T56 ghi "cửa W1 ≈06:17:36–06:21:07Z (6 dòng bỏ qua)" — P3 xác minh là GÁN NHẦM: đó là cửa DECODE smoke của P3 (marker 06:18:01Z); T4 giữ hồ sơ chính xác.)
- **F-243-T4-19: Thử nghiệm (A) — CƠ CHẾ ĐẠT lần 6 + ĐỒNG HỒ ĐẠT lần đầu → (A) ĐẠT CẢ HAI TIÊU CHÍ lần đầu (P3-243 §14; P2-243 §4.2).** T4 giữ cửa đóng + bỏ qua check-only đến 06:10Z (poll #1–#32); 0 vi phạm của T4 trong khe. P3 KHÔNG mở DECODE trong 10 phút đầu (marker đầu 06:18:01Z = mở +42m10s; 5/5 lần nặng chạm slot — lần 2 liên tiếp); đồng hồ 4/4 pass ĐẠT (0,966–1,005× — lần đầu 4/4 kể từ khi theo dõi; P2 đề xuất ĐÓNG F-227-P2-2). **T4 KHÔNG tự chốt (A) — parent quyết** có đóng (A)/F-227-P2-2 hay GIỮ làm lệ đứng (xem §7.2).

## §2. Vì sao gate không mở — 137 poll, 2 lý do chặn độc lập

Gate cần ĐỒNG THỜI gate0 + gate A (load1<2, load5<2, RAM≥1024, lock, blockers=0, cây YES) + không DECODE + qua 06:10Z. Không poll nào thỏa cả ba nhóm:

| Poll | Giờ | load1/load5 | RAM | lock | blockers | gate0 | cây | DECODE | Kết quả |
|---|---|---|---|---|---|---|---|---|---|
| #1 | 05:46:38Z | 1,20/1,57 | 1.448 MB | khong | 0 | khong-dat (check-only bỏ qua — khe tách-pha) | YES | 0 | Chỉ thiếu gate0 |
| #33 | 06:11:04Z | 0,50/1,15 | 1.206 MB | co (T8) | 5 | khong-dat (check-only exit 1) | YES | 0 | Thiếu gate0 + lock + blockers |
| #34 | 06:11:49Z | 0,44/1,05 | 1.104 MB | co (T8) | 5 | khong-dat (exit 1) | MD5-KHAC | 0 | Thiếu gate0 + cây + lock + blockers |
| #94 | 06:57:05Z | 1,90/1,87 | 1.997 MB | khong | 0 | khong-dat (exit 1, pb_age 53) | MD5-KHAC | 0 (vừa gỡ) | Chỉ thiếu gate0 + cây |
| #137 | 07:29:28Z | 1,64/2,06 | 873 MB | khong | 0 | khong-dat (exit 1) | MD5-KHAC | 0 | Thiếu gate0 + cây + RAM + load5 |

- 50/137 poll "gần-mở" (load1<2 + load5<2 + RAM≥1024 đồng thời) — tất cả đều thiếu gate0; từ poll #34 thiếu thêm cây; 51 poll (#43–#93) nằm trong cửa DECODE. Không có poll nào gate DU NHUNG cua-chua-mo (gate0 + cây chưa từng đồng thời đạt trong cả phiên — khác đợt 242: gate DU lần đầu chính là #100, cửa mở ngay).
- Cây: ĐẠT 33/137 poll (#1–#33), KHÔNG ĐẠT 104/137 (#34–#137). Gate0: khong-dat 137/137.
- Check-only: chạy 15 lần, FAIL 15/15 (exit 1): #32, #33, #37, #41 (trước cửa DECODE) + #97, #101, #105, #109, #113, #117, #121, #125, #129, #133, #137 (sau cửa); BỎ QUA 82 lần: 31 lần khe tách-pha (#1–#31, trước 06:10Z) + 51 lần trong cửa DECODE (#43–#93).

## §3. Sổ đề xuất — 195/198 distinct, occ 289/308 — GIỮ NGUYÊN (ĐÃ THĂNG CẤP)

- **F-243-T4-2: Sổ đề xuất GIỮ 195/198 distinct, occ 289/308 — ĐÃ THĂNG CẤP theo (l)-242 (parent chấp nhận đề xuất T4-242: 1 lượt hợp lệ, 3 seq mới đo thật 245/272/300, 513 đã có, P3' ĐẠT 4/4).** Không có lượt hợp lệ đợt 243 → không có seq mới, không có ledger mới (như đợt 241: 0 lượt hợp lệ → không ledger mới; nền khi đó là ledger-240-proposed). Ledger gốc `distinct-seq-ledger-242-proposed.json` (as_of 242, valid_rounds_p3 65) KHÔNG đổi — nay là sổ ĐÃ THĂNG CẤP (không còn là "đề xuất"). Biến thể no230 (189/192 distinct, occ 281/300) KHÔNG CÒN ÁP DỤNG (parent đã chấp nhận bản chính có 230-proposed; biến thể chỉ có nghĩa nếu parent bác — parent đã chấp nhận).
- Đề xuất T10/parent khi đóng đợt 243: sổ **GIỮ 195/198 distinct, occ 289/308** (0 lượt hợp lệ; không đổi).

## §4. Median chain / labellag / lag5

- **F-243-T4-3: Median chain — n GIỮ 63, mean GIỮ 48,1508 ms; min 39,0; max 60,0; over_60 0. P3' GIỮ 68 (68 đầu đợt + 0 lượt hợp lệ đợt 243); gap GIỮ 5.** Script `build-median-chain-243.py` chạy 07:34Z: quét 208 attempt, hợp lệ 52 (không đổi so với 242); summary mean 48,1923 (tập 52 lượt hợp lệ, khác verified_core).
- Ledger xcheck: khop 10/47, lech 2 (giống hệt 234/235/236/237/240/241/242); null/thieu 35; problems chỉ là các round 128–129 thiếu attempt-done (đã biết) + round 190/223/238/239 không có thư mục (238/239 MẤT LƯỢT) + round 128/129 tên tickcost dryrun (đã biết). Đợt 243 có 0 lượt hợp lệ (đã ghi trong danh sách "0 lượt hợp lệ (139–243)" — gồm 241, 243; 242 KHÔNG nằm trong danh sách vì có 1 lượt hợp lệ).
- verified_core: n=63, mean 48,1508; claimed P3' 68; gap 5 KHÔNG ĐỔI. File: `median-chain-243.json` (ghi 07:34Z), `median-chain-243-out.txt`.
- **F-243-T4-4: Labellag (b) + lag5 — KHÔNG ĐO (không có lượt hợp lệ); cả hai chuỗi đề xuất GIỮ 1.** Chuỗi "0-occ (b)" và "0-event lag5" đếm các lượt hợp lệ SẠCH liên tiếp; đợt 243 không có lượt hợp lệ nên không có lượt mới để cộng hay đứt chuỗi — T4 đề xuất GIỮ 1 (lượt hợp lệ gần nhất, attempt1-9356c9d6 đợt 242, là SẠCH; không có lượt bẩn nào đứt chuỗi). Parent quyết GIỮ 1 hay hạ về 0 (tiền lệ: đợt 241 không có lượt hợp lệ nhưng chuỗi khi đó = 0 nên không phân biệt được GIỮ/reset — đây là lần đầu chuỗi = 1 gặp đợt 0 lượt hợp lệ).
- **F-243-T4-5: P1/P3-A1/P7 — KHÔNG ĐO** (không có lượt hợp lệ, không có JSON để phân tích).

## §5. B2 / spike — KHÔNG ĐO (không có attempt)

- **F-243-T4-3b: Spike report — KHÔNG CÓ** (không có attempt nên không có sampler/load-mid; script `spike-report-243.py` không chạy — mặc định quét attempt-done-* trong round243-t4, không có file nào).
- Không có class B (không có attempt để đánh giá LOP B).

## §6. Boot / POSTBOOT / REDO / scripts

- **F-243-T4-6: Reboot #195→#196 lúc 05:49:08Z GIỮA ĐỢT (lần thứ 15 liên tiếp, KHÔNG lên kế hoạch).** btime mới 1796536148 = 05:49:08Z, boot_id `a8b69959-304b-442b-954c-d167b9ed5c90` (xác minh trực tiếp từ /proc 05:52Z, khớp thông báo điều phối + T56-243 + P3-243 §13.2). **#195 sống 7.969 s** (03:36:19Z → 05:49:08Z; 1796536148 − 1796528179 = 7.969 — KHỚP T5-243, T56-243, P3-243). Poll cuối instance 2: #5 lúc 05:49:38Z giờ tường (boot #195) — 30 s SAU btime #196 theo giờ tường, nhưng đồng hồ tường chạy NHANH ~33 s nên giờ thật ≈05:49:05Z, ~3 s TRƯỚC reboot (cùng mẫu T56-243 ghi: log watcher cuối trên #195 05:49:31Z, lệch ~23 s so với btime #196 — trong độ bất định đồng hồ; T4 không khẳng định mốc giây chính xác hơn). Poller instance 2 chết theo reboot (không có dòng thoát/final_flush — decode-windows-243.txt do instance 3 ghi lúc thoát 07:30:14Z). **#195 là CELL KHỎE** (đã được replay provision như #194: dpkg 1.519 dòng, lib 6/6, GST 269 .so; T8 O8 21/21 ×2 WebKit + 21/21 Chromium XANH trên #195 — parent (g)-242; POSTBOOT #195 = PASS đề xuất, xem F-243-T4-17). **#196 là CELL TRẦN lúc mới boot VÀ KHÔNG ĐƯỢC REPLAY** (check-only FAIL: thiếu 5 libs, GST 0 plugin, 13 package chưa cài; dpkg.log 2 dòng, md5 8f5b89d4 đóng băng từ 05:50:02Z; cache 0 .deb; /var/log/apt/ KHÔNG TỒN TẠI — T56-243 §1; khác #195: replay khôi phục ở poll #84–#88 đợt 242).
- **F-243-T4-7: Gate0 — cờ T5 KHÔNG BAO GIỜ áp dụng đợt này; check-only của chính T4 là nguồn gate0 duy nhất — và FAIL 100%.** `round243-t56/POSTBOOT_PASS` KHÔNG tồn tại lúc mở poller (05:46Z); T56-243 viết file này lúc 07:00Z (1.722 B / `ecfa3c74` — verdict PASS đề xuất cho **#195**, boot 9356c9d6) — poller thấy cờ từ poll ~#128 nhưng ghi `t5flag=mtime-moi-khong-ghi-boot_id(KHONG-TINH)` — file ghi boot 9356c9d6, không khớp boot hiện tại a8b69959 (#196) → KHÔNG TÍNH, đúng luật (quyết F-151-T5-3; T56-243 §1 cũng ghi rõ cờ này là của #195). Fallback `round242-t56/POSTBOOT_PASS` là cờ #194 (de6cc120), cũng không khớp #196 (t5flag=cu(mtime-cu) ở đầu đợt). Check-only của T4: trên #195 chưa kịp chạy lần nào (khe tách-pha tới 06:10Z; reboot 05:49:08Z trước khi check-only bắt đầu — poll #1–#5 đều "BO QUA (khe tach-pha)"); trên #196 FAIL mọi lần chạy (lần đầu #32 06:10:19Z exit 1 — sau mốc tách-pha 06:10:00Z, đúng luật; rồi #33, #37, #41, #97–#137 — postboot_exit=1 suốt phiên; pb_age tăng tới 54 trong cửa DECODE vì check-only bị bỏ qua). Tổng gate0=T4-check-only: 0/137 poll; khong-dat 137/137. **T4 KHÔNG tự chạy --repair** (việc khôi phục libs thuộc T56/host replay — tiền lệ F-197-T4-2; hơn nữa #196 KHÔNG có replay nào chạy — xem F-243-T4-18).
- **F-243-T4-17: POSTBOOT #195 = PASS ĐỀ XUẤT (T56-243); POSTBOOT #196 poll0 SƠ BỘ FAIL (verdict → T56-244).** `POSTBOOT_PASS` #195: 1/2 poll chính thức exit 0 (poll1 05:47:01Z, 816 B / `a96bf16a`) + 2 check-only của watcher exit 0, cả 3 byte-identical; poll0 sơ bộ FAIL 03:40:37Z chỉ do replay đang chạy; poll2 KHÔNG CHẠY (reboot 2m07s sau poll1). Parent có thể hạ xuống UNDETERMINED nếu yêu cầu đủ 2 poll chính thức PASS (T56 ghi rõ trong file cờ). POSTBOOT #196: poll0 sơ bộ FAIL lúc 05:57:02Z (`t56-postboot-poll0-a8b69959.log`, 1.146 B / `2dd74678` — thiếu 5 libs, GST 0, 13 package chưa cài; KHỚP check-only của T4 poll #33) — verdict chính thức thuộc T56-244. POSTBOOT #194 = PASS (nền — parent CHẤP NHẬN (g)-242).
- **F-243-T4-18: T56-243 KHÔNG sửa cell bằng tay trong đợt này — VÀ replay host cũng KHÔNG chạy trên #196.** Watcher-243 chạy 2 kiếp (pid 320857 trên #195, START 05:46:30Z, chết cùng reboot; pid 5091 trên #196, START 05:54:33Z, đang chạy); khoảng reboot → watcher-mới = 5m25s; khoảng không-watcher 242 → 243 = 10m15s (số của T56). Replay-watch trên #196: dpkg 2 dòng, md5 8f5b89d4 đóng băng từ 05:50:02Z (boot+54s), cache 0, lists 3, gst_sys 0 — ổn định tới boot+1h08m (06:57:42Z); KHÔNG tiến trình apt/dpkg/os-intent nào trong suốt phiên. Đây là lần đầu cache RV-backed = 0 trên cell trần (F-243-T56-6: #195 trần có cache 175; #196 cache 0). Prune 112 (T56): xóa 1 file, queue 59 → 58 → 59 (file mới cooldown-t8-round243), tồn đọng GIỮ 32; STALE 15 → 17 (+1 orphan mất RELEASED do reboot + 1 hold đang chạy). ENOSPC #195 thô 40 @05:48:33Z (T56); ENOSPC #196 thô 36 @06:57:27Z (T56) — FINAL thuộc T2-243/T2-244.
- **F-243-T4-8: Poller 2 instance đo thật (137 poll) + 0 test.** Instance 2 (pid 321972 — wrapper; poll-wait con): 5 poll #1–#5, 05:46:38–05:49:38Z, boot 9356c9d6, chết theo reboot. Instance 3 (pid 3277): 132 poll #6–#137, 05:50:43–07:29:28Z, boot a8b69959, khởi động lại với POLL_RESUME=5 (poll #6+; stats-243.py tách instance theo dòng start nên không ghi đè). KHÔNG CHẠY POLL_TEST — bỏ qua có ý để tránh tải WebKit trong khe tách pha P2 (thử nghiệm (A), parent (n)-235; như đợt 237/240/241/242). Instance 1 = poll-test (KHÔNG CHẠY — nhãn dành sẵn, như đợt 242; đính chính (n)(8)-242: T4-242 đánh số instance không nhất quán giữa §6 và §7.1 — đợt này T4 dùng MỘT nhãn duy nhất xuyên suốt file: instance 1 = poll-test (không chạy), instance 2 = 5 poll #195, instance 3 = 132 poll #196).
- **F-243-T4-10: Không có lỗi setup.** `check-files-243.sh` PASS trước setup (05:46:31Z — mọi md5 khớp: probe 4291e539, b.json 078938cf, vite config e3e874e1, 10 analyzer; preview.tsx db710dee == tree-md5.txt lúc setup — cây đổi SAU setup, xem F-243-T4-16) — quy tắc đợt 158 đã tuân thủ. Poller KHÔNG gọi lại check-files giữa đợt (không có cửa mở — không attempt nào chạy).
- **F-243-T4-11: 5 script T4-227 md5 nguyên** (f9b49ec0 run-attempt-227.sh, ca232bcc run-analyzers-227.sh, 65d26aa2 distinct-seq-227.py, adadb0d5 spike-report-227.py, 9825de19 check-files-227.sh — kiểm lại trong `round227-t4/` lúc 05:46Z).
- REDO: T4 không kiểm thêm trong đợt này (F-226-T8-9 ĐÃ ĐÓNG WONTFIX-by-design bởi parent (k)-233).
- **F-243-T4-16: tree-md5.txt KHÔNG CẬP NHẬT đợt này — preview.tsx đổi giữa đợt, chờ parent quyết.** Trước: `round243-t4/tree-md5.txt` (copy từ 242) chứa db710dee; `preview.tsx` lúc setup md5 db710dee (490.422 B, mtime 00:35:53Z — KHÔNG đổi từ đợt 241). Lúc 06:11:19Z P1-243 sửa `preview.tsx` → 7de56451 (491.607 B, +1.185 B; fix hitText dòng 8995 — P1-243 §2.2/§5 xác nhận, P1 tự báo trong batch 7 entry). Từ poll #34 (06:11:49Z): cây MD5-KHAC 7de56451 (kyd=db710dee) — cây KHÔNG ĐẠT 104/137 poll. **T4 KHÔNG tự cập nhật tree-md5.txt** (tiền lệ (m)-241: parent quyết mới cập nhật; T4-242 áp dụng ở setup). **Đề xuất parent: cập nhật tree-md5.txt lên 7de56451 cho đợt 244** (P1-243 đã xác nhận sửa thật + md5 khớp trực tiếp `7de5645103c5462be51d628d0a5a21ee`).

## §7. Poll / W1 / DECODE

### §7.1 Poller

- Instance 2 (5 poll, #195): 05:46:38–05:49:38Z, boot 9356c9d6; RAM 1.100–1.586 MB (≥1024: 5/5; <500: 0); load1<2 4/5, load5<2 5/5, blockers>0: 3, apt>0: 0; gate0 T4-check-only 0 (bỏ qua — khe tách-pha), khong-dat 5/5; lock co 2, khong 3; dpkg 1519 → 1519.
- Instance 3 (132 poll, #196): 05:50:43–07:29:28Z, boot a8b69959; RAM 442–3.300 MB (≥1024: 100/132; 500–1023: 29/132; <500: 3/132); load1<2 76/132, load5<2 73/132, blockers>0: 48, apt>0: 0; gate0 T4-check-only 0, khong-dat 132/132; lock co 66, khong 56, stale-boot 10; dpkg 2 → 2.
- Tổng poll thật: 137. RAM toàn phiên: min 442, max 3.300 MB, ≥1024: 105/137, <500: 3/137.
- Không có instance test (F-243-T4-8).
- Poll "gần-mở" (load1<2 + load5<2 + RAM≥1024): 50/137 — tất cả đều thiếu gate0; từ #34 thiếu thêm cây; 51 poll (#43–#93) nằm trong cửa DECODE.
- Cửa DECODE quan sát trong phiên poll (poll flag): **#1 06:18:36–06:57:05Z (~2.309 s)** — xem `decode-windows-243.txt` (poller ghi lúc thoát 07:30:14Z). P3 ghi 2 cửa riêng (smoke 06:18:01–06:20:59Z + driver 06:21:17–06:57:03Z; khe 18 s < chu kỳ poll 45 s nên poller gộp thành 1 cửa). Không có cửa DECODE nào khác trong phiên poll.
- Sau khi poller thoát (07:30:14Z): T4 không quan sát thêm cửa DECODE nào (không còn phiên poll); marker DECODE-MEASURING vẫn vắng lúc kiểm cuối 07:36:38Z.

### §7.2 Quét DECODE — 4 file luồng khác trong cửa (ghi nhận, parent phán) + 7 file T8 vùng biên

- **F-243-T4-13 (tiếp): Quét độc lập của T4** (`find -newermt` biên 06:18:36–06:57:05Z, cửa poller; chạy 07:32Z — KHỚP quét của P3-243 §13.1 từng file, trừ file P1 06:18:02Z nằm ngoài biên poller nhưng trong cửa smoke của P3):
  - **P4 `round243-p4/scratch/playfalse-ab243-p4.ts` (mtime 06:19:12Z)** — rõ ràng trong cửa smoke (+1m11s sau marker smoke 06:18:01Z).
  - **T2 `round243-t2/write-limits243.py` (mtime 06:23:41Z)** — rõ ràng trong cửa driver (+2m24s sau marker driver 06:21:17Z).
  - **P1 `round243-p1/reboot196-note.md` (mtime 06:34:03Z)** — rõ ràng trong cửa driver (+12m46s).
  - **P1 `server/render/src/test_nested_adjsplit243.js` (mtime gốc 06:18:02.910Z)** — P1 tự báo F-243-P1-1 (P1-243 §5; P3-243 §13.1 ghi nhận): +1,9 s sau marker smoke 06:18:01Z; nằm trong độ bất định đồng hồ ±33 s nhưng P1 tự báo nên ghi nhận. Mtime hiện tại của file là 07:04:01Z (P1-redo sửa mô hình đo SAU khi marker gỡ, gate CLEAR 07:03:16Z) — quét mtime lúc 07:32Z KHÔNG thấy file này ở 06:18:02Z; T4 ghi nhận theo tự báo của P1 + hồ sơ P3.
  - **7 file T8 vùng biên (mtime 06:21:13,96Z)** — `round243-t8/smoke/attempt1/run-chromium-84l10.log` + 6 file `l10-scratch-chromium/` — 3 s TRƯỚC khi marker driver mở (06:21:17Z), 14 s SAU khi marker smoke gỡ (06:20:59Z); TRONG độ bất định ±33 s nên KHÔNG kết luận được (1 sự kiện ghi, cùng 1 giây — như P3 ghi nhận).
  - **Repo-1: 0 file trong cửa** (khớp P3).
  - File của chính P3 trong cửa (smoke/driver JSON + log + driver-243.log) là công việc đo của P3 — không tính là chồng lấn (chủ cửa).
  - File của chính T4 trong cửa: KHÔNG CÓ (poller chỉ đệm log trong bộ nhớ; không lưu snapshot blockers; check-only bỏ qua; xem F-243-T4-13).
  - **T4 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm** — T10/parent phán (tiền lệ 241/242). Chuỗi DECODE vào đợt 243 = 50 (parent (h)-242); parent quyết chuỗi sau đợt 243.
- Thử nghiệm (A) — xem §7.1/F-243-T4-19: T4 giữ cửa đóng + bỏ qua check-only đến 06:10:00Z (poll #1–#32); cửa DECODE đầu tiên của P3 mở 06:18:01Z — SAU khe tách-pha 06:10Z và SAU 10 phút đầu đợt 32m10s (đợt mở 05:35:51Z → 10 phút đầu hết 05:45:51Z; P3 mở DECODE 06:18:01Z = 42m10s sau mở đợt, ĐÚNG luật); 0 vi phạm của T4 trong khe.

### §7.3 W1 — KHÔNG CÓ CỬA (xem F-243-T4-9)

- Không attempt → không marker W1-ACTIVE → không cửa W1 → không quét W1 (không có cửa sổ để quét). Chuỗi W1 0-vi-phạm GIỮ 0.
- Đính chính T56-243 (ghi nhận, parent phán): T56 ghi "cửa W1 ≈06:17:36–06:21:07Z (6 dòng bỏ qua)" — P3 xác minh là GÁN NHẦM (xem §7.2/F-243-T4-9): watcher của T56 ức chế log cả trong cửa W1 LẪN DECODE mà không phân biệt được; hồ sơ T4 (poll #42 flag=0 06:17:51Z → poll #43 flag=1 06:18:36Z; 0 lần nhắc "W1" trong poll-t4.log) + log smoke của P3 ("gate sach" 06:18:01Z) cho thấy đó là cửa DECODE smoke, KHÔNG phải W1.

### §7.4 DECODE — 0 vi phạm (T4 tự thân) + GAP đổi trong lúc đo + quy trình gate

- **F-243-T4-13 (tóm): DECODE — 0 VI PHẠM (T4 tự thân).** 1 cửa DECODE trong phiên poll (poller gộp; P3: 2 cửa). Trong cửa, poller chỉ ghi qua log_write có đệm; check-only BỎ QUA ở mọi poll trong cửa; snapshot ps chỉ chạy qua pipe; không có lần ghi file nào của T4 trong cửa. Mọi lần ghi hậu xử lý của T4 (sửa stats-243.py dòng 94 07:33:05Z, stats 07:33Z, sửa + chạy lại median-chain 07:34Z, LIMITS này) đều SAU khi cửa đóng (06:57:05Z) và đều có kiểm gate CLEAR riêng trước mỗi lần ghi.
- **F-243-T4-15: GAP đổi TRONG LÚC T4 đo — ghi nhận, KHÔNG phán nguồn gốc (đã xác minh là công việc hợp lệ).** GAP: lúc T4 mở đợt: 1.745.240 B / `8e0c1d64`; lúc T4 kiểm 07:32Z: GAP **1.771.587 B / `7163d96c`**, mtime **06:04:29Z** (+26.347 B) — T01-243 append **§170 (Đợt 242)** theo §14.2-242 bản parent thật (bao gồm toàn văn (a)–(q); nguồn ghi rõ ở §170 dòng cuối: append 06:02Z sau khi kiểm agg-242 90.376 B / `2309d2f8`). Lần ghi 06:04:29Z rơi vào lúc T4 đang poll (giữa poll #24 ~06:03:53Z và poll #25 ~06:04:38Z, trong lúc sleep 45 s — T4 không ghi file nào lúc đó); không có cửa DECODE nào mở lúc đó nên không ảnh hưởng quét DECODE.
- **F-243-T4-12 (quy trình gate của T4):** kiểm tay 6 marker 05:43:28Z (CLEAR) trước mkdir/copy setup + kiểm gate243.sh CLEAR 05:46:12Z trước khi ghi NHAP + kiểm gate243.sh CLEAR riêng trước MỌI lần ghi/sửa hậu xử lý (sửa stats-243.py dòng 94 07:33:05Z, stats 07:33Z, sửa build-median-chain-243.py 07:34Z, median-chain 07:34Z, LIMITS này) + kiểm tay 6 marker 06:56:02Z (phát hiện DECODE-MEASURING HIỆN — T4 KHÔNG ghi gì lúc đó, chỉ đọc) + kiểm 06:58:16Z (marker đã gỡ). 0 lần kiểm gate BLOCKED trong lúc đo (1 lần kiểm THẤY marker HIỆN 06:56:02Z — T4 không ghi gì lúc đó, đúng luật).
- **F-243-T4-14: 1 caveat về kiểm gate (0 vi phạm thực tế).** Setup ban đầu (mkdir round243-t4 + copy script + sed 242→243, 05:43–05:46Z) chỉ có **1 lần kiểm tay 6 marker** trước khi tạo thư mục (05:43:28Z) thay vì kiểm gate243.sh riêng TRƯỚC TỪNG lần ghi/sửa trong bước setup (gate243.sh chỉ tồn tại sau khi copy xong) — cùng mẫu caveat F-242-T4-14(1); tree-md5.txt (copy 05:45Z) KHÔNG phải ghi mới (nội dung db710dee giữ nguyên từ 242 — không đổi). Mọi lần ghi/sửa KHÁC sau setup đều có kiểm gate243.sh CLEAR riêng — 0 lần thiếu kiểm ngoài caveat này. (Khác đợt 242: đợt này KHÔNG có lần sửa script thiếu kiểm riêng — sửa stats-243.py dòng 94 và build-median-chain-243.py đều có kiểm gate riêng ngay trước.)
- **F-243-T4-20: Poller chết theo reboot + restart tay (bài học runtime).** Runtime restart ~05:50Z (chính là reboot #195→#196) giết poller instance 2 sau poll #5 + sleep-900 của T4; T4 phát hiện 05:50:21Z (poll log dừng ở #5, không còn process poll-wait) và khởi động lại poller 05:50:43Z với POLL_RESUME=5 (instance 3, pid 3277) — 5 poll đầu BẢO TOÀN (append vào cùng poll-t4.log; stats tách instance theo dòng start). Bài học: **sau mỗi lần runtime restart, kiểm tra poller còn sống không trước khi chờ tiếp** — poller nohup KHÔNG sống qua reboot của cell (process tree bị giết cùng VM).

## §8. Nguồn / F-numbers / handoff cho T10 và parent

### F-numbers T4-243 (tóm tắt)

| Số | Nội dung |
|---|---|
| F-243-T4-1 | Yên #108 0/3 — KHÔNG ĐẠT (0 attempt, gate không mở: cây MD5-KHAC từ #34 + gate0 FAIL 137/137); P3' GIỮ 68; median n GIỮ 63, mean GIỮ 48,1508; gap GIỮ 5; chuỗi 0-valid 0 → 1 |
| F-243-T4-2 | Sổ đề xuất GIỮ 195/198 distinct, occ 289/308 — ĐÃ THĂNG CẤP theo (l)-242; không ledger mới đợt 243 |
| F-243-T4-3 | Median n GIỮ 63, mean GIỮ 48,1508; P3' GIỮ 68; gap GIỮ 5 |
| F-243-T4-4 | Labellag (b) + lag5 — KHÔNG ĐO; cả hai chuỗi đề xuất GIỮ 1 (parent quyết GIỮ 1 hay hạ về 0) |
| F-243-T4-5 | P1/P3-A1/P7 — KHÔNG ĐO (không có lượt hợp lệ, không có JSON) |
| F-243-T4-6 | Reboot #195→#196 lúc 05:49:08Z giữa đợt (lần thứ 15 liên tiếp); #195 sống 7.969 s; #196 cell trần VÀ KHÔNG ĐƯỢC REPLAY |
| F-243-T4-7 | Gate0: cờ T5 không bao giờ áp dụng; check-only T4 FAIL 100% (0/137 poll); T4 KHÔNG tự --repair |
| F-243-T4-8 | Poller 2 instance (137 poll) + 0 test; khởi động lại sau reboot (POLL_RESUME=5); nhãn instance NHẤT QUÁN (đính chính (n)(8)-242) |
| F-243-T4-9 | W1: KHÔNG CÓ CỬA W1 (0 vi phạm); chuỗi W1 0-vi-phạm GIỮ 0; đính chính T56 "cửa W1 ≈06:17:36–06:21:07Z" là gán nhầm (đó là DECODE) |
| F-243-T4-10 | Không lỗi setup (check-files PASS trước setup; 5 script T4-227 md5 nguyên — xem F-243-T4-11) |
| F-243-T4-11 | 5 script T4-227 md5 nguyên (f9b49ec0/ca232bcc/65d26aa2/adadb0d5/9825de19) |
| F-243-T4-12 | Quy trình gate của T4: kiểm 6 marker + soạn trước/ghi ngay; kiểm CLEAR riêng trước MỌI lần ghi hậu xử lý; 1 lần kiểm THẤY marker HIỆN (06:56:02Z — không ghi); 0 BLOCKED |
| F-243-T4-13 | DECODE — 0 VI PHẠM (T4 tự thân; 1 cửa quan sát, 53 poll đệm trong bộ nhớ; mọi lần ghi đều ngoài cửa, có kiểm gate riêng) + quét độc lập KHỚP P3 từng file (4 file luồng khác + 7 file T8 vùng biên; repo-1: 0 file) |
| F-243-T4-14 | 1 caveat: setup 1 lần kiểm tay gộp (cùng mẫu F-242-T4-14(1)) — 0 vi phạm thực tế |
| F-243-T4-15 | GAP đổi 06:04:29Z (+26.347 B — T01-243 append §170) trong lúc T4 poll — công việc hợp lệ |
| F-243-T4-16 | tree-md5.txt KHÔNG CẬP NHẬT (preview.tsx đổi 06:11:19Z, P1-243 sửa thật, md5 7de56451); cây KHÔNG ĐẠT 104/137 poll; ĐỀ XUẤT parent cập nhật lên 7de56451 cho đợt 244 |
| F-243-T4-17 | POSTBOOT #195 = PASS ĐỀ XUẤT (T56-243, 1/2 poll chính thức + 2 check-only byte-identical); POSTBOOT #196 poll0 SƠ BỘ FAIL (verdict → T56-244); POSTBOOT #194 = PASS (nền) |
| F-243-T4-18 | T56-243 không sửa cell bằng tay; replay host KHÔNG chạy trên #196 (MỚI — lần đầu cache 0 trên cell trần); watcher restart 05:54:33Z pid 5091 (5m25s sau reboot); prune 112, STALE 15 → 17 |
| F-243-T4-19 | Thử nghiệm (A): T4 giữ cửa đóng + bỏ qua check-only đến 06:10Z; P3 mở DECODE đầu 06:18:01Z (đúng luật 10 phút); đồng hồ ĐẠT 4/4 lần đầu (P2-243) → (A) ĐẠT CẢ HAI TIÊU CHÍ lần đầu (P3-243 §14) — parent quyết có đóng (A)/F-227-P2-2 hay GIỮ lệ đứng |
| F-243-T4-20 | Poller chết theo reboot + restart tay (POLL_RESUME=5); bài học: kiểm poller còn sống sau mỗi runtime restart |

### Trạng thái nộp cờ (lúc T4 đóng, ~07:37Z)

- 9 cờ đã nộp trước T4 (P1, P2, P3, T01, T2, T56, T5, T7, T8 — đều có LIMITS + `.done`); T4 là cờ thứ 10. P4/T9/T10 chưa có `.done` lúc T4 kiểm (07:36Z).
- Đề xuất T10/parent khi đóng đợt 243:
  - (a) Yên #108 0/3 — **KHÔNG ĐẠT** (0 attempt, gate không mở); **P3' GIỮ 68; median n GIỮ 63, mean GIỮ 48,1508; gap GIỮ 5; chuỗi 0-valid 0 → 1.**
  - (b) Sổ đề xuất **GIỮ 195/198 distinct, occ 289/308** (ĐÃ THĂNG CẤP theo (l)-242; 0 lượt hợp lệ nên không có ledger mới).
  - (c) Phán chuỗi labellag (b) 0-occ và chuỗi lag5 0-event: không có lượt hợp lệ → **đề xuất GIỮ 1** (parent quyết GIỮ 1 hay hạ về 0 — lần đầu chuỗi = 1 gặp đợt 0 lượt hợp lệ).
  - (d) W1: **KHÔNG CÓ CỬA W1 — 0 vi phạm**; chuỗi W1 0-vi-phạm GIỮ 0; đính chính T56 "cửa W1 ≈06:17:36–06:21:07Z" là gán nhầm (đó là cửa DECODE smoke của P3).
  - (e) Phán F-243-T4-6 (reboot #195→#196 giữa đợt, lần thứ 15 liên tiếp; #195 sống 7.969 s; #196 cell trần VÀ KHÔNG ĐƯỢC REPLAY — lần đầu cache 0) và F-243-T4-7 (gate0 chỉ dựa được vào check-only của chính T4 và FAIL 100%; cờ T5 không áp dụng lần nào) và F-243-T4-17 (**POSTBOOT #195 = PASS ĐỀ XUẤT** theo T56-243, 1/2 poll chính thức — parent quyết PASS hay hạ xuống UNDETERMINED; POSTBOOT #196 poll0 SƠ BỘ FAIL) và F-243-T4-18 (#196 KHÔNG REPLAY — có cần parent can thiệp gì cho đợt 244 không?).
  - (f) Ghi nhận cây đổi giữa đợt: `preview.tsx` db710dee → 7de56451 lúc 06:11:19Z (P1-243 sửa thật — fix hitText dòng 8995); cây KHÔNG ĐẠT 104/137 poll; **đề xuất parent cập nhật tree-md5.txt lên 7de56451 cho đợt 244** (như (m)-241 đã làm cho đợt 242).
  - (g) Ghi nhận thử nghiệm tách pha (A): T4 giữ cửa đóng + bỏ qua check-only đến 06:10Z; P3 mở DECODE đầu tiên 06:18:01Z (đúng luật 10 phút); đồng hồ ĐẠT 4/4 lần đầu (P2-243: F-227-P2-2 ĐỀ XUẤT ĐÓNG) → **(A) ĐẠT CẢ HAI TIÊU CHÍ lần đầu** (P3-243 §14) — **parent quyết có đóng (A)/F-227-P2-2 hay GIỮ làm lệ đứng.**
  - (h) Ghi nhận DECODE đợt 243: 1 cửa poller (P3: 2 cửa smoke + driver); quét độc lập của T4 KHỚP P3 từng file — 4 file luồng khác trong cửa (P4 1 + T2 1 + P1 2, trong đó P1 tự báo F-243-P1-1) + 7 file T8 vùng biên ±33 s (KHÔNG kết luận được); repo-1: 0 file; T4 tự thân 0 vi phạm; chuỗi DECODE vào đợt = 50 (parent (h)-242) — parent quyết chuỗi sau đợt 243.
  - (i) Ghi nhận GAP đổi 06:04:29Z trong lúc T4 poll (F-243-T4-15) — công việc T01-243 (append §170 theo §14.2-242 bản parent thật), hợp lệ.
  - (j) Ghi nhận 1 caveat quy trình gate của T4 (F-243-T4-14) — 0 vi phạm DECODE/W1 thực tế; và bài học poller chết theo reboot (F-243-T4-20).
  - (k) Chuỗi khớp (q) đề xuất: T10-243 = 20, parent-243 = 21 (parent-242 = 19; không có T10-238/239 trong chuỗi).

### Nguồn

- GAP: `~/workspace/repo-1/PHASE9_GAP_ANALYSIS.md` (lúc mở đợt 243: 1.745.240 B / `8e0c1d64`; lúc T4 kiểm 07:32Z: 1.771.587 B / `7163d96c`, mtime 06:04:29Z — T01-243 append §170 theo §14.2-242 bản parent); aggregate-242 bản parent: `docs/PHASE9_ROUND242_LIMITS.md` (90.376 B / `2309d2f8`, 304 dòng, 17 bullet, mtime 05:54:48Z — parent đóng lượt 12:31 +07 06/12, ĐỢT SẠCH #26).
- Thư mục làm việc: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round243-t4/` (xem Phụ lục B).
- Bằng chứng DECODE: `decode-windows-243.txt` (1 cửa trong phiên poll); cửa theo marker stat + log P3.
- Bằng chứng gate0: `postboot-t4-243-gate0wait-i1-*.log` (15 file: #32, #33, #37, #41, #97, #101, #105, #109, #113, #117, #121, #125, #129, #133, #137 — tất cả exit 1) + `round243-t56/POSTBOOT_PASS` (verdict #195, 1.722 B, viết 07:00Z — không khớp boot #196) + `t56-postboot-poll0-a8b69959.log` (T56 check-only #196, FAIL) + `t56-postboot-poll1-9356c9d6.log` (T56 check-only #195, PASS).
- Bằng chứng cây: poll #33 tree=YES:md5=db710dee (06:11:04Z) → poll #34 tree=MD5-KHAC:7de56451 (06:11:49Z); `preview.tsx` mtime 06:11:19Z (P1-243 §2.2 xác nhận).
- Bằng chứng reboot: btime/boot_id trực tiếp từ /proc (05:52Z) + poll #5→#6 đổi boot + T56-243/P3-243 đồng thuận.

## Phụ lục A — Poll stats

- Instance 2 (5 poll, #195): 05:46:38–05:49:38Z, boot 9356c9d6; RAM 1.100–1.586 MB (≥1024: 5/5; <500: 0/5); load1<2 4/5, load5<2 5/5, blockers>0: 3, apt>0: 0; gate0 T4-check-only 0, khong-dat 5/5; lock co 2, khong 3; dpkg 1519 → 1519; chuỗi RAM<500 dài nhất: 0 poll.
- Instance 3 (132 poll, #196): 05:50:43–07:29:28Z, boot a8b69959; RAM 442–3.300 MB (≥1024: 100/132; 500–1023: 29/132; <500: 3/132); load1<2 76/132, load5<2 73/132, blockers>0: 48, apt>0: 0; gate0 T4-check-only 0, khong-dat 132/132; lock co 66, khong 56, stale-boot 10; dpkg 2 → 2; chuỗi RAM<500 dài nhất: 1 poll.
- Tổng poll thật: 137. RAM toàn phiên: min 442, max 3.300 MB, ≥1024: 105/137, <500: 3/137.
- Không có instance test (F-243-T4-8).
- File: `stats-243-out.txt`, `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `decode-windows-243.txt`, `postboot-t4-243-gate0wait-i1-*.log` (15 file).

## Phụ lục B — Danh sách file round243-t4/ (tham chiếu — chỉ file text, KHÔNG binary)

- Script: `gate243.sh`, `poll-wait-t4-243.sh`, `run-attempt-243.sh`, `run-analyzers-243.sh`, `check-files-243.sh`, `check-classb-t4.sh`, `t4-attempt-inner.sh`, `analyze-t4-*.py` (10), `distinct-seq-243.py`, `spike-report-243.py`, `stats-243.py`, `build-median-chain-243.py`, `scan-windows-243.py`, `scan-windows-243-outer.py`, `tree-md5.txt` (db710dee), `probe121t3-ghost-k7.webkit.mjs`, `b.json`, `vite.t4-temp.config.mjs`.
- Ledger: `distinct-seq-ledger-242-proposed.json` (195/198 distinct, occ 289/308 — ĐÃ THĂNG CẤP theo (l)-242, KHÔNG đổi đợt này) + `distinct-seq-ledger-242-variant-no230.json` (189/192 distinct, occ 281/300 — KHÔNG CÒN ÁP DỤNG).
- Output: `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `stats-243-out.txt`, `median-chain-243.json` + `median-chain-243-out.txt`, `decode-windows-243.txt`, `postboot-t4-243-gate0wait-i1-*.log` (15 file), `blockers-ps/list-*.txt` (các poll có blockers>0 — KHÔNG có file #43–#94, đúng luật không lưu snapshot trong cửa DECODE), `NHAP-243-T4.txt` (nháp làm việc).
- KHÔNG stage: không có file binary nào trong batch T4; không có attempt nào chạy nên không có artifact đo (JSON/classb/analyzer).
