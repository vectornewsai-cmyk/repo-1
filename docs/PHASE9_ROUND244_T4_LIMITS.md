# PHASE9_ROUND244_T4_LIMITS.md — T4-244 (đo yên #109 + sổ đề xuất)

- Đợt: 244 (đợt thứ 52 thực chạy theo hướng mới — Editing Core, nested phase 3 follow-up + playFalse bản guard (A) chạy driver thật + tone chuỗi 1 — theo P1/P3-244)
- Luồng: T4 (đo yên #109 + sổ đề xuất)
- Boot lúc mở đợt: #198; boot lúc đo xong: #199 (reboot giữa đợt, xem F-244-T4-6). #198: btime 1796556807 = 11:33:27Z, boot_id `3ac284a3-a50b-412c-aae5-e94f10386b2b` (xác minh trực tiếp từ /proc lúc mở đợt). #199: btime 1796557724 = 11:48:44Z, boot_id `6aef000a-3fca-4f9c-91e4-351504836055` (xác minh trực tiếp từ /proc 11:49:59Z, khớp thông báo điều phối + T56-244 + P3-244 §driver).
- Hạn cứng: 14:35:51Z 06/12/2026 (epoch 1796566551); hạn cờ ~14:00Z; poller cắt 13:30:00Z (đúng lệ 240/242: cắt trước hạn cứng 1h05m) — poller thoát SỚM 12:50:58Z sau lượt hợp lệ đầu tiên (exit 0), 0 attempt còn lại.
- **CỬA YÊN ĐỢT 244: MỞ 1 lần — poll #83 12:46:57Z, attempt1-6aef000a chạy 12:46:57–12:50:28Z, LƯỢT HỢP LỆ.** Marker W1-ACTIVE đặt 12:46:58Z, gỡ 12:50:28Z (xem §7.3).
- Mốc đợt 243 (parent ĐÓNG, aggregate 85.132 B / `02c93467`, 279 dòng, 17 bullet (a)–(q) — đợt sạch #27; tổng điền sẵn GIỮ 38; (q) parent-243 = 21): yên #108 0/3 KHÔNG ĐẠT (gate không mở: cây MD5-KHAC từ #34 + gate0 FAIL 137/137 trên #196 trần); **P3' 68; median n 63, mean 48,1508; gap 5; chuỗi 0-valid 0 → 1**; labellag/lag5 chuỗi GIỮ 1 (parent (j)-243 CHẤP NHẬN — không có lượt hợp lệ nên chuỗi không tiến, không đứt); sổ đề xuất **195/198 distinct, occ 289/308 — ĐÃ THĂNG CẤP** (parent (l)-242); DECODE chuỗi 50 → 54; W1 chuỗi GIỮ 0; (A) GIỮ lệ đứng, F-227-P2-2 ĐÃ ĐÓNG (parent (k)-243). Các số nền T4-244 dùng dưới đây đều theo §14.2-243 bản parent thật (đã kiểm lại trên đĩa: agg-243 85.132 B / `02c93467`, mtime 08:43:13Z — xem F-244-T4-15; GAP §171 append 11:42Z theo đúng §14.2-243).

## §1. Verdict — Yên #109: 1/3 attempt — ĐẠT (1 lượt hợp lệ)

- **F-244-T4-1: Yên #109 1/3 — ĐẠT.** Attempt1-6aef000a chạy 12:46:57–12:50:28Z (cửa mở poll #83), run-attempt exit=0, probe 20/20, **LOP B ĐẠT 5/5, tickCost total n=598 median=46,5 ms ≤60 → LƯỢT HỢP LỆ** (poller thoát exit 0 lúc 12:50:58Z). **P3' 68 → 69; median n 63 → 64, mean 48,1508 → 48,125; gap GIỮ 5; chuỗi 0-valid 1 → 0** (đứt — có lượt hợp lệ; tiền lệ đợt 240/242). **Chuỗi khớp (q) đề xuất: T10-244 = 22, parent-244 = 23** (parent-243 = 21 → T10-244 = 22 theo (q)-243).
- Sổ đề xuất: **195/198 → ĐỀ XUẤT THĂNG CẤP 197/200 distinct, occ 289/308 → 296/315** (xem §3). Seq mới: **313, 408** (đã có: 192, 219, 293, 335, 433).
- Labellag (b) + lag5: **lượt hợp lệ SẠCH — 0 occ ≥5f (b) + 0 event lag5 → cả hai chuỗi 1 → 2** (xem §4).
- **F-244-T4-13: DECODE — T4 tự thân 1 lần chạm file 0 byte trong cửa #1 (tự báo, xem §7.4); quét độc lập ghi nhận 3 file vùng biên cửa #1 (T9 ×2, T2 ×1) + 4 file rõ ràng trong cửa #2 (T5 ×2, T2 ×1, T56 ×1); repo-1: 0 file.** T4 CHỈ GHI NHẬN, KHÔNG gán số vi phạm — T10/parent phán. Chuỗi DECODE vào đợt = 54 (parent (h)-243); parent quyết chuỗi sau đợt 244.
- **F-244-T4-9: W1 — 1 cửa 12:46:57–12:50:28Z, 0 chồng lấn** (repo-1: 0 file; hidden_files: 0 file ngoài round244-t4). Chuỗi W1 0-vi-phạm đề xuất **0 → 1** (parent quyết — lần đầu có cửa W1 kể từ khi theo dõi mà sạch hoàn toàn; đợt 242 có 1 lần chồng lấn, đợt 243 không có cửa W1).
- **F-244-T4-19: Thử nghiệm (A) — T4 giữ cửa đóng + bỏ qua check-only đến 12:10Z** (poll #1–#34, 0 vi phạm của T4 trong khe); P3 mở DECODE đầu tiên 11:50:17Z = mở +14m26s (ĐÚNG luật 10 phút đầu). (A) GIỮ làm lệ đứng (parent (k)-243); bản guard (A) chạy driver thật thuộc P3/P4-244, T4 không phán.

## §2. Vì sao gate mở — poll #83 (12:46:57Z, boot #199)

Gate cần ĐỒNG THỜI gate0 + gate A (load1<2, load5<2, RAM≥1024, lock, blockers=0, cây YES) + không DECODE + qua 12:10Z. Poll #83 là poll ĐẦU TIÊN thỏa cả ba nhóm kể từ đầu đợt:

| Poll | Giờ | load1/load5 | RAM | lock | blockers | gate0 | cây | DECODE | Kết quả |
|---|---|---|---|---|---|---|---|---|---|
| #55 | 12:25:33Z | 1,12/1,94 | 1.612 MB | stale-boot | 1 | T4-check-only (age 2) | YES | 0 | Chỉ thiếu lock + blockers |
| #82 | 12:46:12Z | 1,28/2,25 | 1.799 MB | co (T8) | 2 | T4-check-only (age 1) | YES | 0 | Chỉ thiếu lock + blockers + load5 |
| #83 | 12:46:57Z | 0,65/1,95 | 2.357 MB | khong | 0 | T4-check-only (age 2) | YES | 0 | **GATE MỞ** |

- 14/83 poll "gần-mở" (load1<2 + load5<2 + RAM≥1024 đồng thời) — 13 poll trước #83 đều thiếu lock/blockers/gate0; poll #83 là poll gần-mở đầu tiên thỏa TẤT CẢ.
- Cây: ĐẠT 83/83 poll (7de56451 sau khi cập nhật đầu đợt — xem F-244-T4-16). Gate0: T4-check-only 34/83 poll, khong-dat 49/83.
- Check-only: chạy 9 lần, PASS 9/9 (exit 0): #50, #53, #57, #61, #65, #69, #73, #77, #81 — lần đầu PASS kể từ đợt 242 (đợt 243 FAIL 15/15 trên cell trần #196); BỎ QUA 74 lần: 34 lần khe tách-pha (#1–#34, trước 12:10Z) + 40 lần trong cửa DECODE (#9–#49, cửa #1+#2 gộp theo poll).

## §3. Sổ đề xuất — 195/198 → ĐỀ XUẤT THĂNG CẤP 197/200 distinct, occ 289/308 → 296/315

- **F-244-T4-2: Sổ đề xuất ĐỀ XUẤT THĂNG CẤP 197/200 distinct, occ 296/315** (parent quyết; như (l)-242 đã chấp nhận 195/198). Lượt hợp lệ attempt1-6aef000a: 7/7 DAT, seq [192, 219, 293, 313, 335, 408, 433]; seq MỚI: **313, 408** (2 seq); seq ĐÃ CÓ: 192, 219, 293, 335, 433 (5 seq); occurrence lượt này 7/7 (từ c2coverage). Ledger gốc `distinct-seq-ledger-242-proposed.json` (195/198, occ 289/308 — ĐÃ THĂNG CẤP) KHÔNG đổi; sổ MỚI đề xuất `distinct-seq-ledger-244-proposed.json` (197/200, occ 296/315) đã ghi cạnh ledger gốc — T4 kiểm tra rồi mới thăng cấp sổ cho đợt sau (quy ước helper).
- Đề xuất T10/parent khi đóng đợt 244: sổ **THĂNG CẤP 197/200 distinct, occ 296/315** (1 lượt hợp lệ, 2 seq mới đo thật 313/408).

## §4. Median chain / labellag / lag5

- **F-244-T4-3: Median chain — n 63 → 64, mean 48,1508 → 48,125 ms; min 39,0; max 60,0; over_60 0. P3' 68 → 69 (68 đầu đợt + 1 lượt hợp lệ đợt 244); gap GIỮ 5.** Lượt mới: attempt1-6aef000a, median 46,5 (n=598), hau-flip median 45,0 (n=438), exit 0, lopb DAT — hợp lệ. Script `build-median-chain-244.py` chạy 13:47Z: quét 209 attempt, hợp lệ 53 (tăng 1 so với 52 đợt 243); summary mean 48,1604 (tập 53 lượt hợp lệ, khác verified_core).
- Ledger xcheck: khop 10/47, lech 2 (giống hệt 234/235/236/237/240/241/242/243); null/thieu 35; problems chỉ là các round 128–129 thiếu attempt-done (đã biết) + round 190/223/238/239 không có thư mục (238/239 MẤT LƯỢT) + round 128/129 tên tickcost dryrun (đã biết). Đợt 244 có 1 lượt hợp lệ (đã ghi trong danh sách "0 lượt hợp lệ (139–244)" — KHÔNG gồm 244; 243 vẫn nằm trong danh sách).
- verified_core: n=64, mean 48,125; claimed P3' 69; gap 5 KHÔNG ĐỔI. Kiểm số học: (48,1508×63 + 46,5)/64 = 48,1250 — KHỚP. File: `median-chain-244.json` (ghi 13:47Z), `median-chain-244-out.txt`.
- **F-244-T4-4: Labellag (b) + lag5 — lượt hợp lệ SẠCH; cả hai chuỗi 1 → 2.** Labellag skippedLatest=1 (CHÍNH): (b) n=130, median 0f (0 ms), p90 1f (37 ms), max 3f (100 ms), **≥5f: 0**; skippedLatest=0 (đối chứng): (b) n=576, median 1f (33 ms), p90 2f (67 ms), max 4f (133 ms), **≥5f: 0**; (c2) 7 event lag +1f (192, 219, 293, 313, 335, 408, 433 — presented-label +1f). **lag5: lag≥+5f: 0 occurrence; 0 event.** Chuỗi "0-occ (b)" và "0-event lag5" đếm các lượt hợp lệ SẠCH liên tiếp (tiền lệ (j)-240: lượt hợp lệ nhưng 2 occ + 1 event → chuỗi GIỮ 0; tiền lệ (j)-243: đợt 0 lượt hợp lệ → GIỮ 1) — đợt này sạch nên **cả hai 1 → 2**.
- **F-244-T4-5: P1 DUNG, P3-A1 DUNG, P7 DUNG (làm yếu desync).** P1 (unsigned + signed): baseline 48/353 = 0,1360; (c2) gần run-end 7/7 [192, 219, 293, 313, 335, 408, 433]; p = 8,59539e-07 (luật DEF §3: ≥2/3 VÀ p<0,01, n≥3). P3-A1: baseline đóng băng 78/352 = 0,2216; (c2) đóng băng-tại-tick 7/7; p = 2,62339e-05 (luật DEF §5). P7: (c2) drawSrc delta {-1: 38, 0: 38} — trễ ≥+1f: 0 entry; đối chứng toàn bộ drawSrc {-1: 287, 0: 149} — trễ ≥+1f: 0/436 entry (luật DEF §10; log thừa ~100 ms — chỉ làm yếu, không bác tuyệt đối). P3' stall: 7/7 seq stall≥2 (192:7, 219:7, 293:5, 313:2, 335:4, 408:2, 433:3) — P3' ĐẠT (mỗi seq đều ở cuối chuỗi đóng băng ≥2 tick). F6' ĐÓNG — skipLatest pixel-verified trên WebKit (nhãn 100,0%, pixel-verified 100,0% không vi phạm thật, n=65 tick — bar ≥90%).

## §5. B2 / spike — 0 spike

- **F-244-T4-3b: Spike report — 0 spike.** Sampler n=100 mẫu; load1 max=2,38 < ngưỡng 3,0; không có mẫu nào ≥3,0 trong lượt. Cửa đo (probe-start .. JSON 20/20): 12:47:00–12:48:24Z; cửa lặng (JSON 20/20 .. inner-end): 12:48:24–12:50:22Z; cửa W1: 12:46:57–12:50:28Z. File: `spike-report-244-out.txt` (ghi 13:40Z).
- Class B (từ `classb-t4-attempt1-6aef000a.txt`): sampler n=100, load1_max=2,38, RAM 1.403–2.146 MB, 0 mẫu <500 MB, 0/100 mẫu <1.024 MB; load5 lúc kết thúc 1,56. B1 ĐẠT (load5 cuối ≤2,5); B2 ĐẠT (load1 max + ps-before/after kiểm tay — ghi nhận: T9 `sampler-autotrigger.py --dry-run` pid 2237 xuất hiện ở cả ps-before và ps-after (chỉ dry-run, không tải nặng) + vite của chính T4 port 5187 + T2 `write-limits244.py` pid 40391 lúc đánh giá (ghi LIMITS, không phải process phân tích nặng); không có process phân tích nặng của luồng khác); B3 ĐẠT (không reboot trong lúc đo); B4 ĐẠT (pgrep apt/dpkg = 0, ps exact-comm = 0, dpkg delta 0 — truoc=1519, hien-tai=1519); B5 ĐẠT (RAM min 1.403 MB, 0 mẫu <500 MB). **LOP-B-TONG: ĐẠT 5/5.**
- Per-pass (20 pass): tickCost median 40,0–58,0 ms; load1 mean tăng dần 1,33 → 2,25; RAM mean giảm dần 1.693 → 1.439 MB; tương quan median~load1 r=-0,17, median~RAM r=0,09 (chỉ mô tả, không kết luận nhân quả từ 1 lượt). Wallbands: median 43,0–52,0 ms theo dải wallMs (toàn lượt n=598 median 46,5, p90 71,0, max 147, min 29).

## §6. Boot / POSTBOOT / REDO / scripts

- **F-244-T4-6: Reboot #198→#199 lúc 11:48:44Z GIỮA ĐỢT (lần thứ 18 liên tiếp, KHÔNG lên kế hoạch).** btime mới 1796557724 = 11:48:44Z, boot_id `6aef000a-3fca-4f9c-91e4-351504836055` (xác minh trực tiếp từ /proc 11:49:59Z, khớp thông báo điều phối + T56-244 + P3-244 driver log). **#198 sống 917 s** (11:33:27Z → 11:48:44Z; 1796557724 − 1796556807 = 917). Reboot #197→#198 lúc 11:33:27Z (~2 phút TRƯỚC khi đợt mở, lần thứ 17 liên tiếp — xem (m)-243). Poll cuối instance 2: #8 lúc 11:45:15Z (giờ tường) — 3m29s TRƯỚC btime #199 theo giờ tường; poller chết theo reboot (không có dòng thoát/final_flush — decode-windows-244.txt do instance 3 ghi lúc thoát 12:50:58Z). **#198 là CELL KHỎE** (replay-watch-244 REPLAY_DONE 11:39:15Z: dpkg 1.519 dòng, md5 `c794a6a5`, lib 6/6, GST 269 .so, cache 175 .deb, lists 39; T56 poll0 11:40:23Z exit 0, 816 B / `58dec6f0` — xem F-244-T4-17). **#199 là CELL TRẦN lúc mới boot VÀ ĐƯỢC REPLAY GIỮA PHIÊN** (dpkg.log 2 dòng lúc 11:49:59Z → 128 dòng lúc 11:50:25Z → 252 dòng ở poll #9 → 1.519 dòng ở poll #83; check-only T4 PASS 9/9 từ poll #50 — khác #196 đợt 243: KHÔNG được replay; xem F-244-T4-18).
- **F-244-T4-7: Gate0 — cờ T5 KHÔNG BAO GIỜ áp dụng đợt này; check-only của chính T4 là nguồn gate0 duy nhất — và PASS 9/9.** `round244-t56/POSTBOOT_PASS` KHÔNG tồn tại lúc mở poller (11:39Z); T56-244 viết file này lúc 12:28Z (1.459 B — verdict PASS đề xuất cho **#198**, boot 3ac284a3) — poller thấy cờ từ poll ~#55 nhưng ghi `t5flag=mtime-moi-khong-ghi-boot_id(KHONG-TINH)` — file ghi boot 3ac284a3, không khớp boot hiện tại 6aef000a (#199) → KHÔNG TÍNH, đúng luật (quyết F-151-T5-3; T56-244 cũng ghi rõ cờ này là của #198). Fallback `round243-t56/POSTBOOT_PASS` là cờ #195 (9356c9d6), cũng không khớp #199 (t5flag=cu(mtime-cu) ở đầu đợt). Check-only của T4: trên #198 chưa kịp chạy lần nào (khe tách-pha tới 12:10Z; reboot 11:48:44Z trước khi check-only bắt đầu — poll #1–#8 đều "BO QUA (khe tach-pha)"); trên #199 BỎ QUA 40 lần trong cửa DECODE (#9–#49), rồi PASS 9/9 lần chạy (#50, #53, #57, #61, #65, #69, #73, #77, #81 — lần đầu check-only PASS kể từ đợt 242). Tổng gate0=T4-check-only: 34/83 poll (pb_age 0–3: 9+9+9+7); khong-dat 49/83. **T4 KHÔNG tự chạy --repair** (việc khôi phục libs thuộc T56/host replay — tiền lệ F-197-T4-2; hơn nữa #199 ĐÃ được replay khôi phục giữa phiên — xem F-244-T4-18).
- **F-244-T4-17: POSTBOOT #198 = PASS ĐỀ XUẤT (T56-244); POSTBOOT #199 poll0 SƠ BỘ PASS (verdict → T56-245).** `POSTBOOT_PASS` #198: poll0 sơ bộ exit 0 (11:40:23Z, 816 B / `58dec6f0d3feb2724c89386251916bb9`) + check-only của watcher exit 0; poll1 CHÍNH THỨC KHÔNG CHẠY (reboot 8m21s sau poll0; lệnh sleep-chờ-poll1 của T56-244 bị SIGTERM cùng reboot — không phải operator kill). Parent có thể hạ xuống UNDETERMINED nếu yêu cầu đủ 2 poll chính thức PASS (cùng caveat như POSTBOOT #195 đợt 243). POSTBOOT #199: poll0 sơ bộ PASS lúc 11:55:29Z (`t56-postboot-poll0-6aef000a.log` — "ĐỦ ĐIỀU KIỆN chạy WebKit"; file này viết TRONG cửa DECODE #2 — đã ghi nhận ở §7.2, T56 tự chịu trách nhiệm) — verdict chính thức thuộc T56-245. POSTBOOT #195 = PASS (nền — parent CHẤP NHẬN (g)-243).
- **F-244-T4-18: T56-244 KHÔNG sửa cell bằng tay trong đợt này — VÀ replay host ĐÃ chạy trên #199 (khác #196).** Watcher-244 chạy 2 kiếp (pid cũ trên #198, chết cùng reboot; pid 2115 trên #199, replay-watch-244.sh); replay trên #199: dpkg 2 → 128 dòng trong ~30 s đầu sau boot, 252 dòng ở poll #9 (11:50:45Z), 1.519 dòng trước poll #83 (12:46:57Z); cache 175, lists 39, gst_sys 269 — ổn định tới cuối phiên. Đây là lần đầu T4 thấy replay khôi phục cell trần NHANH tới vậy trên boot mới (so #195 đợt 242: burst ở boot+14m26s–+17m27s; #199: dpkg 128 dòng ở boot+~2m). ENOSPC #198/#199 thô → T2-244 (FINAL thuộc T2-244).
- **F-244-T4-8: Poller 2 instance đo thật (83 poll) + 0 test.** Instance 2 (pid 7823 — wrapper; poll-wait con): 8 poll #1–#8, 11:39:58–11:45:15Z, boot 3ac284a3, chết theo reboot. Instance 3 (pid 3494): 75 poll #9–#83, 11:50:45–12:46:57Z, boot 6aef000a, khởi động lại với POLL_RESUME=8 (poll #9+; stats-244.py tách instance theo dòng start nên không ghi đè; đánh số poll LIÊN TỤC #1–#83, không mất số). KHÔNG CHẠY POLL_TEST — bỏ qua có ý để tránh tải WebKit trong khe tách pha P2 (thử nghiệm (A), parent (n)-235; như đợt 237/240/241/242/243). Instance 1 = poll-test (KHÔNG CHẠY — nhãn dành sẵn, như đợt 242/243).
- **F-244-T4-10: Không có lỗi setup.** `check-files-244.sh` PASS trước setup (11:39:5xZ — mọi md5 khớp: probe 4291e539, b.json 078938cf, vite config e3e874e1, 10 analyzer; preview.tsx 7de56451 == tree-md5.txt lúc setup — cây KHÔNG đổi trong đợt) — quy tắc đợt 158 đã tuân thủ. Poller KHÔNG gọi lại check-files giữa đợt (chỉ gọi trước attempt — check-files attempt1-6aef000a PASS 12:46:57Z, xem §2).
- **F-244-T4-11: 5 script T4-227 md5 nguyên** (f9b49ec0 run-attempt-227.sh, ca232bcc run-analyzers-227.sh, 65d26aa2 distinct-seq-227.py, adadb0d5 spike-report-227.py, 9825de19 check-files-227.sh — kiểm lại trong `round227-t4/` lúc 11:39Z).
- REDO: T4 không kiểm thêm trong đợt này (F-226-T8-9 ĐÃ ĐÓNG WONTFIX-by-design bởi parent (k)-233).
- **F-244-T4-16: tree-md5.txt ĐÃ CẬP NHẬT db710dee → 7de56451 đầu đợt (parent (m)-243 CHẤP NHẬN).** Trước: `round244-t4/tree-md5.txt` (copy từ 243) chứa db710dee; `preview.tsx` lúc setup md5 7de56451 (491.607 B, mtime 06:11:19Z — KHÔNG đổi từ đợt 243). Cập nhật 11:39:51Z, gate CLEAR 11:39:46Z (gate244.sh 6/6 vang). Từ poll #1: cây YES:md5=7de56451 — cây ĐẠT 83/83 poll. **tree-md5.txt nằm NGOÀI repo-1** (`hidden_files/round244-t4/tree-md5.txt`, đường dẫn tuyệt đối) → LOẠI khỏi paths/new theo lệ r228 (entry loại trừ thứ 6), chỉ đếm trong entries — xem §8.

## §7. Poll / W1 / DECODE

### §7.1 Poller

- Instance 2 (8 poll, #198): 11:39:58–11:45:15Z, boot 3ac284a3; RAM 1.914–3.084 MB (≥1024: 8/8; <500: 0); load1<2 0/8, load5<2 1/8, blockers>0: 6, apt>0: 0; gate0 T4-check-only 0, khong-dat 8/8; lock co 1, khong 7; dpkg 1519 → 1519.
- Instance 3 (75 poll, #199): 11:50:45–12:46:57Z, boot 6aef000a; RAM 323–3.881 MB (≥1024: 61/75; 500–1023: 13/75; <500: 1/75); load1<2 37/75, load5<2 25/75, blockers>0: 26, apt>0: 6; gate0 T4-check-only 34, khong-dat 41; lock co 23, khong 4, stale-boot 48; dpkg 252 → 1519; chuỗi RAM<500 dài nhất: 1 poll.
- Tổng poll thật: 83. RAM toàn phiên: min 323, max 3.881 MB, ≥1024: 69/83, <500: 1/83.
- Không có instance test (F-244-T4-8).
- Poll "gần-mở" (load1<2 + load5<2 + RAM≥1024): 14/83 — 13 poll trước #83 đều thiếu lock/blockers/gate0; poll #83 thỏa tất cả → cửa mở.
- Cửa DECODE quan sát trong phiên poll (poll flag): **#1 11:50:45–11:51:30Z (~45 s theo poll)** + **#2 11:52:15–12:21:42Z (~1.767 s theo poll)** — xem `decode-windows-244.txt` (poller ghi lúc thoát 12:50:58Z). P3 ghi theo marker: cửa #1 11:50:17–11:51:17Z (60 s) + cửa #2 11:51:41–12:21:32Z (29m51s) — KHỚP trong độ phân giải poll 45 s.
- Sau khi poller thoát (12:50:58Z): T4 không quan sát thêm cửa DECODE nào (không còn phiên poll); marker DECODE-MEASURING vẫn vắng lúc kiểm cuối 13:48:07Z.

### §7.2 Quét DECODE — 3 file vùng biên cửa #1 + 4 file rõ ràng cửa #2 (ghi nhận, parent phán) + 1 lần chạm file của chính T4

- **F-244-T4-13 (tiếp): Quét độc lập của T4** (`find -newermt` biên theo marker P3 + biên theo poller; chạy 13:39–13:45Z — KHỚP quét của P3-244 từng file theo giờ tường; P3 chưa nộp LIMITS lúc T4 kiểm nên đối chiếu theo driver-244.log):
  - **Cửa #1 (marker 11:50:17–11:51:17Z; poll 11:50:45–11:51:30Z):**
    - **T9 `round244-t9/t9-244-pin198.py` (mtime 11:50:26.609Z)** — +9,6 s sau khi marker đặt, −50,4 s trước khi marker gỡ.
    - **T9 `round244-t9/t9-244-pin198.out` (mtime 11:50:26.823Z)** — +9,8 s sau khi marker đặt.
    - **T2 `round244-t2/eperm-probe244.py` (mtime 11:50:28.767Z)** — +11,8 s sau khi marker đặt.
    - Cả 3 file đều TRONG cửa theo giờ tường, nhưng nằm trong vùng ±33 s của mép mở → theo lệ đứng (tiền lệ T8-243: file 3 s trước mép mở được ghi "vùng biên, KHÔNG kết luận được"), T4 ghi là **VÙNG BIÊN — parent phán** (không tự kết luận vi phạm/không vi phạm).
    - **T4 `round244-t4/poll-t4.err.log` (mtime 11:50:45.124Z, 0 byte)** — lần chạm file của CHÍNH T4 trong cửa #1 (xem §7.4).
    - **Repo-1: 0 file trong cửa #1** (cả biên marker lẫn biên poller).
  - **Cửa #2 (marker 11:51:41–12:21:32Z; poll 11:52:15–12:21:42Z):**
    - **T5 `round244-t5/t5-244-pin.py` (mtime 11:52:26.792Z)** — +45 s sau khi marker đặt (cách mép >33 s → RÕ RÀNG trong cửa).
    - **T5 `round244-t5/t5-244-fold.py` (mtime 11:52:31.594Z)** — +50 s sau khi marker đặt, rõ ràng trong cửa.
    - **T2 `round244-t2/blind244-gen.out` (mtime 11:53:17.797Z)** — +96 s sau khi marker đặt, rõ ràng trong cửa.
    - **T56 `round244-t56/t5-postboot-poll0-6aef000a.log` (mtime 11:55:29.099Z)** — rõ ràng trong cửa (poll0 #199 PASS — xem F-244-T4-17).
    - File của chính P3 trong cửa (driver-244.log, probe-244-longA-*.log, audio-probe-244-*.json, early-rate244.log) là công việc đo của P3 — không tính là chồng lấn (chủ cửa).
    - File của chính T4 trong cửa #2: KHÔNG CÓ (poller chỉ đệm log trong bộ nhớ; check-only BỎ QUA ở mọi poll trong cửa #2 (#9–#49); snapshot ps chỉ chạy qua pipe, không lưu file blockers — không có file blockers-ps/list-#9–#49 trên đĩa, kiểm chứng độc lập; không có lần ghi file nào của T4 trong cửa #2).
    - **Repo-1: 0 file trong cửa #2** (cả biên marker lẫn biên poller).
  - **T4 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm** — T10/parent phán (tiền lệ 241/242/243). Chuỗi DECODE vào đợt 244 = 54 (parent (h)-243); parent quyết chuỗi sau đợt 244.
- Thử nghiệm (A) — xem §7.1/F-244-T4-19: T4 giữ cửa đóng + bỏ qua check-only đến 12:10:00Z (poll #1–#34, 0 vi phạm của T4 trong khe); P3 mở DECODE đầu tiên 11:50:17Z = mở +14m26s, SAU 10 phút đầu đợt (hết 11:45:51Z) nên ĐÚNG luật 10 phút (tiền lệ (A)-243: marker đầu 06:18:01Z = mở +42m10s). Lưu ý: khe tách-pha của T4 (không mở cửa yên + không chạy check-only tới 12:10Z, tức mở +34m09s) và luật 10 phút đầu của P3 là HAI mốc khác nhau — cả hai đều được tuân thủ đợt này.

### §7.3 W1 — 1 cửa, 0 chồng lấn

- Cửa W1: **12:46:57–12:50:28Z** (CUA YEN MO poll #83 12:46:57Z → W1-ACTIVE xoa 12:50:28Z; marker tạo 12:46:58Z trên 3 đường: round244-t4/ + hidden_files/ + repo-1/).
- Quét độc lập của T4 (`find -newermt` biên 12:46:57–12:50:28Z, chạy 13:45Z): **repo-1: 0 file; hidden_files (ngoài round244-t4): 0 file.** Các file của chính T4 trong cửa (marker-t4-attempt1-6aef000a 12:46, vite-5187 log 12:46, JSON 12:48, analyzer outputs 12:50, load-mid log, ps-after) là công việc đo của chính T4 — không tính là chồng lấn (chủ cửa, như P3 trong cửa DECODE).
- Chuỗi W1 0-vi-phạm đề xuất **0 → 1** (parent quyết — lần đầu có cửa W1 sạch hoàn toàn kể từ khi theo dõi; đợt 242 có 1 lần chồng lấn nên chuỗi GIỮ 0; đợt 243 không có cửa W1 nên chuỗi GIỮ 0).

### §7.4 DECODE — 1 lần chạm file của chính T4 trong cửa #1 (tự báo) + GAP đổi trong lúc đo + quy trình gate

- **F-244-T4-13 (tóm): DECODE — T4 tự thân 1 lần chạm file 0 byte trong cửa #1.** Lúc khởi động lại poller sau reboot (instance 3, 11:50:45Z), lệnh `nohup bash poll-wait-t4-244.sh > /dev/null 2> poll-t4.err.log` đã truncate/tạo lại `poll-t4.err.log` (0 byte) lúc 11:50:45.124Z — TRONG cửa DECODE #1 (marker 11:50:17–11:51:17Z). T4 BIẾT marker đang HIỆN lúc khởi động lại (kiểm tay 11:50:25Z thấy DECODE-MEASURING HIỆN) và đã dựa vào cơ chế log_write có đệm của poller (F-227-T4-2) — NHƯNG BỎ SÓT redirect stderr của shell, vốn KHÔNG qua log_write mà ghi/truncate file ngay khi process khởi động. File 0 byte, không có nội dung đo nào bị mất hay thêm; dòng start của instance 3 đã đi qua log_write B nên đệm đúng trong bộ nhớ và xả sau khi marker gỡ (dòng start có mặt ở dòng 24 poll-t4.log). **T4 TỰ BÁO 1 lần chạm file trong cửa; 0 lần ghi đo nào khác của T4 trong cả 2 cửa.** Mọi lần ghi hậu xử lý của T4 (sửa stats-244.py dòng 94 13:47Z, stats 13:47Z, median-chain 13:47Z, distinct-seq + spike 13:40Z, LIMITS này) đều SAU khi cửa đóng (12:21:32Z) và đều có kiểm gate CLEAR riêng.
- **Bài học (mới): khi khởi động lại poller trong lúc marker HIỆN, redirect stderr/stdout của shell cũng phải trỏ vào file đã tồn tại ngoài cửa hoặc /dev/null — KHÔNG dùng `2> file` trong thư mục làm việc khi marker hiện.** (Đề xuất sửa monitor-244.sh/poll-wait cho đợt sau: redirect err sang /dev/null khi marker hiện.)
- **F-244-T4-15: GAP đổi TRONG LÚC T4 đo — ghi nhận, KHÔNG phán nguồn gốc (đã xác minh là công việc hợp lệ).** GAP: lúc T4 mở đợt: 1.771.587 B / `7163d96c`; lúc T4 kiểm 13:45Z: GAP **1.798.643 B / `dd0849bff69bf5b1e2c067e6908f46d8`**, mtime **11:42Z** (+27.056 B) — T01-244 append **§171 (Đợt 243)** theo §14.2-243 bản parent thật (nguồn ghi rõ ở §171 dòng cuối: append 11:42Z sau khi kiểm agg-243 85.132 B / `02c93467`; KHÔNG trích narrative giả; KHÔNG tự phán đợt sạch/pre-fill). Lần ghi 11:42Z rơi vào lúc T4 đang poll (giữa poll #2 11:40:43Z và poll #3 ~11:41:28Z — trong lúc sleep 45 s; T4 không ghi file nào lúc đó); không có cửa DECODE nào mở lúc đó nên không ảnh hưởng quét DECODE.
- **F-244-T4-12 (quy trình gate của T4):** kiểm tay 6 marker 11:38:59Z (CLEAR) trước mkdir/copy setup + kiểm gate244.sh CLEAR 11:39:46Z trước khi ghi tree-md5.txt + kiểm gate244.sh CLEAR riêng trước MỌI lần ghi/sửa hậu xử lý (copy ledger 13:40Z, sửa stats-244.py dòng 94 13:47Z, stats 13:47Z, median-chain 13:47Z, LIMITS này 13:48:07Z) + kiểm tay 6 marker 11:50:25Z (phát hiện DECODE-MEASURING HIỆN — T4 KHÔNG ghi file đo nào lúc đó, chỉ khởi động lại poller; redirect err chạm file 0 byte — xem F-244-T4-13) + kiểm 13:40:08Z (CLEAR) trước khi chạy stats/median-chain. 0 lần kiểm gate BLOCKED trong lúc đo (1 lần kiểm THẤY marker HIỆN 11:50:25Z — xem trên).
- **F-244-T4-14: 1 caveat về kiểm gate (0 vi phạm thực tế ngoài F-244-T4-13).** Setup ban đầu (mkdir round244-t4 + copy script + sed 243→244, 11:38–11:39Z) chỉ có **1 lần kiểm tay 6 marker** trước khi tạo thư mục (11:38:59Z) thay vì kiểm gate244.sh riêng TRƯỚC TỪNG lần ghi/sửa trong bước setup (gate244.sh chỉ tồn tại sau khi copy xong) — cùng mẫu caveat F-242-T4-14(1)/F-243-T4-14; tree-md5.txt (sửa 11:39:51Z) CÓ kiểm gate244.sh CLEAR riêng ngay trước (11:39:46Z). Mọi lần ghi/sửa KHÁC sau setup đều có kiểm gate244.sh CLEAR riêng.
- **F-244-T4-20: Poller + monitor chết theo reboot; monitor KHÔNG khởi động lại được (bài học runtime, tiếp F-243-T4-20).** Runtime restart ~11:48:44Z (chính là reboot #198→#199) giết poller instance 2 sau poll #8 (11:45:15Z) + monitor-244.sh + lệnh chờ của T4; T4 phát hiện 11:49:39Z (poll log dừng ở #8, không còn process poll-wait; boot đã đổi sang #199) và khởi động lại poller 11:50:45Z với POLL_RESUME=8 (instance 3, pid 3494) — 8 poll đầu BẢO TOÀN (append vào cùng poll-t4.log; stats tách instance theo dòng start). Monitor KHÔNG được khởi động lại: lúc T4 định khởi động lại monitor thì marker DECODE đang HIỆN (11:50:25Z) mà log của monitor (`monitor-244.log`, nohup redirect) cũng là file ghi nên T4 hoãn — sau đó quên khởi động lại khi marker gỡ (lỗi quy trình của T4; may mắn không có reboot thứ hai trong đợt). Bài học: **sau mỗi lần runtime restart, kiểm tra poller còn sống không trước khi chờ tiếp + khởi động lại monitor NGAY khi marker gỡ (ghi vào checklist đóng cờ).**

## §8. Nguồn / F-numbers / handoff cho T10 và parent

### F-numbers T4-244 (tóm tắt)

| Số | Nội dung |
|---|---|
| F-244-T4-1 | Yên #109 1/3 — ĐẠT (1 lượt hợp lệ attempt1-6aef000a, median 46,5 ms); P3' 68 → 69; median n 63 → 64, mean 48,1508 → 48,125; gap GIỮ 5; chuỗi 0-valid 1 → 0 |
| F-244-T4-2 | Sổ đề xuất ĐỀ XUẤT THĂNG CẤP 197/200 distinct, occ 296/315 (2 seq mới: 313, 408) |
| F-244-T4-3 | Median n 63 → 64, mean 48,1508 → 48,125; P3' 68 → 69; gap GIỮ 5 |
| F-244-T4-4 | Labellag (b) 0 occ ≥5f + lag5 0 event — lượt hợp lệ SẠCH; cả hai chuỗi 1 → 2 |
| F-244-T4-5 | P1 DUNG, P3-A1 DUNG, P7 DUNG (làm yếu desync); P3' stall 7/7 ĐẠT; F6' ĐÓNG (skipLatest pixel-verified 100%/100%) |
| F-244-T4-6 | Reboot #198→#199 lúc 11:48:44Z giữa đợt (lần thứ 18 liên tiếp); #198 sống 917 s; #199 trần lúc mới boot, ĐƯỢC REPLAY giữa phiên |
| F-244-T4-7 | Gate0: cờ T5 không bao giờ áp dụng; check-only T4 PASS 9/9 (lần đầu PASS kể từ 242); gate0=T4-check-only 34/83 poll; T4 KHÔNG tự --repair |
| F-244-T4-8 | Poller 2 instance (83 poll) + 0 test; khởi động lại sau reboot (POLL_RESUME=8); đánh số poll liên tục #1–#83 |
| F-244-T4-9 | W1: 1 cửa 12:46:57–12:50:28Z, 0 chồng lấn; chuỗi W1 0-vi-phạm đề xuất 0 → 1 |
| F-244-T4-10 | Không lỗi setup (check-files PASS trước setup; 5 script T4-227 md5 nguyên — xem F-244-T4-11) |
| F-244-T4-11 | 5 script T4-227 md5 nguyên (f9b49ec0/ca232bcc/65d26aa2/adadb0d5/9825de19) |
| F-244-T4-12 | Quy trình gate của T4: kiểm 6 marker + soạn trước/ghi ngay; kiểm CLEAR riêng trước MỌI lần ghi hậu xử lý; 1 lần kiểm THẤY marker HIỆN (11:50:25Z); 0 BLOCKED |
| F-244-T4-13 | DECODE — T4 tự thân 1 lần chạm file 0 byte trong cửa #1 (tự báo); quét độc lập: 3 file vùng biên cửa #1 (T9 ×2, T2 ×1) + 4 file rõ ràng cửa #2 (T5 ×2, T2 ×1, T56 ×1); repo-1: 0 file; T4 KHÔNG gán số vi phạm |
| F-244-T4-14 | 1 caveat: setup 1 lần kiểm tay gộp (cùng mẫu F-243-T4-14) — 0 vi phạm thực tế ngoài F-244-T4-13 |
| F-244-T4-15 | GAP đổi 11:42Z (+27.056 B — T01-244 append §171) trong lúc T4 poll — công việc hợp lệ |
| F-244-T4-16 | tree-md5.txt ĐÃ CẬP NHẬT db710dee → 7de56451 (parent (m)-243); cây ĐẠT 83/83 poll; file nằm NGOÀI repo-1 → LOẠI khỏi paths/new (lệ r228 entry loại trừ thứ 6) |
| F-244-T4-17 | POSTBOOT #198 = PASS ĐỀ XUẤT (T56-244, poll0 + check-only watcher; poll1 không chạy do reboot); POSTBOOT #199 poll0 SƠ BỘ PASS (verdict → T56-245); POSTBOOT #195 = PASS (nền) |
| F-244-T4-18 | T56-244 không sửa cell bằng tay; replay host ĐÃ chạy trên #199 (dpkg 2 → 1.519 dòng giữa phiên — lần đầu replay nhanh tới vậy trên boot mới) |
| F-244-T4-19 | Thử nghiệm (A): T4 giữ cửa đóng + bỏ qua check-only đến 12:10Z; P3 mở DECODE đầu 11:50:17Z (mở +14m26s, ĐÚNG luật 10 phút); 0 vi phạm của T4 trong khe |
| F-244-T4-20 | Poller + monitor chết theo reboot; monitor KHÔNG khởi động lại được (quên sau khi marker gỡ — lỗi quy trình T4); bài học: checklist khởi động lại monitor khi marker gỡ |

### Trạng thái nộp cờ (lúc T4 đóng, ~13:49Z)

- 10 cờ đã nộp trước T4 (P1, P2, P3, P4, T01, T2, T56, T5, T7, T8 — đều có LIMITS + `.done`); T4 là cờ thứ 11. T9/T10 chưa có `.done` lúc T4 kiểm (13:45Z).
- Đề xuất T10/parent khi đóng đợt 244:
  - (a) Yên #109 1/3 — **ĐẠT** (1 lượt hợp lệ attempt1-6aef000a, median 46,5 ms); **P3' 68 → 69; median n 63 → 64, mean 48,1508 → 48,125; gap GIỮ 5; chuỗi 0-valid 1 → 0.**
  - (b) Sổ đề xuất **THĂNG CẤP 197/200 distinct, occ 296/315** (1 lượt hợp lệ, 2 seq mới đo thật 313, 408).
  - (c) Phán chuỗi labellag (b) 0-occ và chuỗi lag5 0-event: lượt hợp lệ SẠCH → **cả hai 1 → 2.**
  - (d) W1: **1 cửa 12:46:57–12:50:28Z — 0 chồng lấn**; chuỗi W1 0-vi-phạm đề xuất **0 → 1** (parent quyết).
  - (e) Phán F-244-T4-6 (reboot #198→#199 giữa đợt, lần thứ 18 liên tiếp; #198 sống 917 s; #199 trần lúc mới boot nhưng ĐƯỢC REPLAY giữa phiên) và F-244-T4-7 (gate0 chỉ dựa được vào check-only của chính T4 và PASS 9/9 — lần đầu PASS kể từ 242; cờ T5 không áp dụng lần nào) và F-244-T4-17 (**POSTBOOT #198 = PASS ĐỀ XUẤT** theo T56-244, poll0 + check-only watcher — parent quyết PASS hay hạ xuống UNDETERMINED; POSTBOOT #199 poll0 SƠ BỘ PASS) và F-244-T4-18 (#199 ĐƯỢC REPLAY — có cần parent can thiệp gì cho đợt 245 không?).
  - (f) Ghi nhận cây ĐẠT 83/83 poll sau khi cập nhật tree-md5.txt lên 7de56451 theo quyết parent (m)-243 (F-244-T4-16); tree-md5.txt nằm NGOÀI repo-1 → LOẠI khỏi paths/new (lệ r228 entry loại trừ thứ 6), chỉ đếm trong entries.
  - (g) Ghi nhận thử nghiệm tách pha (A): T4 giữ cửa đóng + bỏ qua check-only đến 12:10Z; P3 mở DECODE đầu tiên 11:50:17Z (mở +14m26s, ĐÚNG luật 10 phút); (A) GIỮ làm lệ đứng (parent (k)-243).
  - (h) Ghi nhận DECODE đợt 244: 2 cửa (marker P3: #1 11:50:17–11:51:17Z + #2 11:51:41–12:21:32Z; poller quan sát KHỚP trong độ phân giải 45 s); quét độc lập của T4 — 3 file vùng biên cửa #1 (T9 t9-244-pin198.py/.out 11:50:26Z + T2 eperm-probe244.py 11:50:28Z — trong cửa theo giờ tường nhưng trong vùng ±33 s của mép mở, parent phán) + 4 file rõ ràng cửa #2 (T5 t5-244-pin.py 11:52:26Z + t5-244-fold.py 11:52:31Z + T2 blind244-gen.out 11:53:17Z + T56 t5-postboot-poll0-6aef000a.log 11:55:29Z) + **1 lần chạm file 0 byte của chính T4 trong cửa #1** (poll-t4.err.log truncate lúc khởi động lại poller 11:50:45Z — T4 TỰ BÁO, xem F-244-T4-13); repo-1: 0 file; T4 tự thân 0 lần ghi đo trong cửa; chuỗi DECODE vào đợt = 54 (parent (h)-243) — parent quyết chuỗi sau đợt 244 + có gán số vi phạm cho các file trên hay không.
  - (i) Ghi nhận GAP đổi 11:42Z trong lúc T4 poll (F-244-T4-15) — công việc T01-244 (append §171 theo §14.2-243 bản parent thật), hợp lệ.
  - (j) Ghi nhận 1 caveat quy trình gate của T4 (F-244-T4-14) + bài học redirect shell khi khởi động lại poller trong lúc marker hiện (F-244-T4-13) + monitor không khởi động lại được sau reboot (F-244-T4-20).
  - (k) Chuỗi khớp (q) đề xuất: T10-244 = 22, parent-244 = 23 (parent-243 = 21; không có T10-238/239 trong chuỗi).

### Nguồn

- GAP: `~/workspace/repo-1/PHASE9_GAP_ANALYSIS.md` (lúc mở đợt 244: 1.771.587 B / `7163d96c`; lúc T4 kiểm 13:45Z: 1.798.643 B / `dd0849bff69bf5b1e2c067e6908f46d8`, mtime 11:42Z — T01-244 append §171 theo §14.2-243 bản parent); aggregate-243 bản parent: `docs/PHASE9_ROUND243_LIMITS.md` (85.132 B / `02c93467`, 279 dòng, 17 bullet, mtime 08:43Z — parent đóng lượt 15:25 +07 06/12, ĐỢT SẠCH #27).
- Thư mục làm việc: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round244-t4/` (xem Phụ lục B).
- Bằng chứng DECODE: `decode-windows-244.txt` (2 cửa trong phiên poll); cửa theo marker P3 (driver-244.log) + log T4.
- Bằng chứng gate0: `postboot-t4-244-gate0wait-i3-*.log` (9 file: #50, #53, #57, #61, #65, #69, #73, #77, #81 — tất cả exit 0, "ĐỦ ĐIỀU KIỆN chạy WebKit") + `round244-t56/POSTBOOT_PASS` (verdict #198, 1.459 B, viết 12:28Z — không khớp boot #199) + `t56-postboot-poll0-6aef000a.log` (T56 check-only #199, PASS).
- Bằng chứng cây: poll #1 tree=YES:md5=7de56451 (11:39:58Z) → poll #83 tree=YES:md5=7de56451 (12:46:57Z); `preview.tsx` mtime 06:11:19Z (không đổi trong đợt).
- Bằng chứng reboot: btime/boot_id trực tiếp từ /proc (11:49:59Z) + poll #8→#9 đổi boot + T56-244/P3-244 đồng thuận.

## Phụ lục A — Poll stats

- Instance 2 (8 poll, #198): 11:39:58–11:45:15Z, boot 3ac284a3; RAM 1.914–3.084 MB (≥1024: 8/8; <500: 0/8); load1<2 0/8, load5<2 1/8, blockers>0: 6, apt>0: 0; gate0 T4-check-only 0, khong-dat 8/8; lock co 1, khong 7; dpkg 1519 → 1519; chuỗi RAM<500 dài nhất: 0 poll.
- Instance 3 (75 poll, #199): 11:50:45–12:46:57Z, boot 6aef000a; RAM 323–3.881 MB (≥1024: 61/75; 500–1023: 13/75; <500: 1/75); load1<2 37/75, load5<2 25/75, blockers>0: 26, apt>0: 6; gate0 T4-check-only 34, khong-dat 41; lock co 23, khong 4, stale-boot 48; dpkg 252 → 1519; chuỗi RAM<500 dài nhất: 1 poll.
- Tổng poll thật: 83. RAM toàn phiên: min 323, max 3.881 MB, ≥1024: 69/83, <500: 1/83.
- Không có instance test (F-244-T4-8).
- File: `stats-244-out.txt`, `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `decode-windows-244.txt`, `postboot-t4-244-gate0wait-i3-*.log` (9 file).

## Phụ lục B — Danh sách file round244-t4/ (tham chiếu — chỉ file text, KHÔNG binary)

- Script: `gate244.sh`, `poll-wait-t4-244.sh`, `run-attempt-244.sh`, `run-analyzers-244.sh`, `check-files-244.sh`, `check-classb-t4.sh`, `t4-attempt-inner.sh`, `analyze-t4-*.py` (10), `distinct-seq-244.py`, `spike-report-244.py`, `stats-244.py`, `build-median-chain-244.py`, `scan-windows-244.py`, `scan-windows-244-outer.py`, `monitor-244.sh`, `tree-md5.txt` (7de56451), `probe121t3-ghost-k7.webkit.mjs`, `b.json`, `vite.t4-temp.config.mjs`.
- Ledger: `distinct-seq-ledger-242-proposed.json` (195/198 distinct, occ 289/308 — ĐÃ THĂNG CẤP theo (l)-242, KHÔNG đổi đợt này) + `distinct-seq-ledger-244-proposed.json` (197/200 distinct, occ 296/315 — ĐỀ XUẤT THĂNG CẤP, parent quyết).
- Output: `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `stats-244-out.txt`, `median-chain-244.json` + `median-chain-244-out.txt`, `decode-windows-244.txt`, `postboot-t4-244-gate0wait-i3-*.log` (9 file), `blockers-ps/list-*.txt` (các poll có blockers>0 — KHÔNG có file #9–#49, đúng luật không lưu snapshot trong cửa DECODE), `NHAP-244-T4.txt` (nháp làm việc), `spike-report-244-out.txt`, `monitor-244.log` (trống — monitor chết theo reboot trước khi flush).
- Attempt: `attempt-done-attempt1-6aef000a`, `preview-b-f3-flip-webkit-t4-attempt1-6aef000a.json` (3.246.285 B), `run-webkit-t4-attempt1-6aef000a.log`, `analyze-t4-attempt1-6aef000a-*.txt` (10 file), `classb-t4-attempt1-6aef000a.txt`, `coverage-check-attempt1-6aef000a.txt`, `load-mid-t4-attempt1-6aef000a.log`, `ps-before/after-t4-attempt1-6aef000a.txt`, `marker-t4-attempt1-6aef000a`, `vite-5187-t4-attempt1-6aef000a.log`, `dpkg-lines-before-attempt1-6aef000a.txt`, `apt-history-before-attempt1-6aef000a.txt`.
- KHÔNG stage: không có file binary nào trong batch T4; JSON đo (3,2 MB) ở lại hidden_files, không đưa vào repo-1.
