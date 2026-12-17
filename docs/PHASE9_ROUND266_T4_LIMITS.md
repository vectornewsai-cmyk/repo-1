# T4-266 — Yên #131 + W1 — LIMITS

Đợt 266 mở 11:35:51Z 09/12/2026 (18:35:51 +07); hạn cứng 14:35:51Z (21:35:51 +07); hạn nộp sớm ~13:35:51Z (**đã lỡ** — attempt1 chỉ chạy lúc 13:33:55Z). Boot lúc mở #239; **reboot #59 (#239→#240) TRONG đợt, TRONG cửa D1a DECODE-266 11:53:52Z; reboot #60 (#240→#241) SAU FREEZE 13:50:21Z (giờ mới)**. T4 nộp ~14:21Z, SAU khi poller thoát 11 lúc ~14:20Z (hạn cắt kéo 1 lần 14:00Z → 14:20Z — xem §2.5).

## §0. Verdict (parent phán FINAL ở §14.2-266)

- **Yên #131: 0 LƯỢT HỢP LỆ.** Attempt1-09416c60 (boot #240): gate mở poll #138 13:33:55Z; attempt-done 13:37:42Z; exit 0, 20/20, **KHÔNG HỢP LỆ** — tickCost median **65,0 ms > 60** (n=447) + class B VI PHẠM (B1/B2). Attempt2-09416c60: gate mở poll #147 13:44:27Z; attempt-done 13:48:11Z; exit 0, 20/20, **KHÔNG HỢP LỆ** — class B ĐẠT 5/5 NHƯNG tickCost median **65,0 ms > 60** (n=472) — vi phạm F-146-T4-1. Attempt3-09416c60: gate mở poll #150 13:50:19Z; chạy được **4/20 pass** rồi **bị reboot #60 giết**; attempt-done ghi exit=0 lúc 13:50:54Z (giờ cũ) là **artifact của trap EXIT trong lúc shutdown, KHÔNG TÍNH** (quyết P1 parent đợt 144; file gốc giữ nguyên kèm NOTE.txt trong `reboot60-evidence/`). **Ngân sách hiệu lực 2/3.** **Chuỗi lượt hợp lệ 1 → 0 (GÃY); chuỗi 0-valid 0 → 1. P3' GIỮ 82.**
- **W1-266: 3 cửa, CÓ sự kiện.** W1-1 [13:33:56Z, 13:37:42Z]: P2 ghi LIMITS + .done + paths TRONG cửa — **F-266-P2-1, P2 TỰ BÁO** (T4 quét độc lập KHỚP từng số: LIMITS birth 13:34:58.867Z, .done birth 13:36:03.368Z); b2watch của T9 đã gate ĐÚNG (57 poll load1 ≥ 3,0 bị chặn, 0 spike trong cửa). W1-2 [13:44:27Z, 13:48:11Z]: **T9 LIMITS.md birth 13:46:18.289Z TRONG cửa** — T9 KHÔNG tự báo (T9-266 §8 ghi "LIMITS viết 13:43:28Z" — KHÔNG khớp birth trên đĩa; T9-266 §8 chỉ khẳng định 0 lần ghi tay trong W1-1) → đề xuất **F-266-T9-1 (W1), parent phán TÍNH/KHÔNG**. W1-3 [13:50:19Z, 13:50:54Z] (attempt3 bị giết): 0 spike trong cửa (gate chặn 5). **Chuỗi 0-vi-phạm đề xuất GIỮ 0** (P2 đã có F trong W1-1; đề xuất 0 → 1 của T9-266 §8 chỉ dựa trên W1-1 và chưa biết W1-2/W1-3 — parent phán).
- **F-264-T4-2 (dòng thoát "0 attempt"): ĐÃ KIỂM CHỨNG BẰNG THỰC THI — đề xuất ĐÓNG.** Test A/B trong /tmp (log đã mất do /tmp wipe #59 — nội dung dòng đã đọc đầy đủ trước đó) + **bằng chứng sống trên đĩa**: poller i7 thoát 11 lúc ~14:20Z với dòng `... thoat poller exit 11 (da dung 2/3 attempt — sua F-264-T4-2)` trong `poll-t4.log`. Nhánh phân biệt đúng (2 attempt → exit 11; 0 attempt → exit 5).
- **F-264-T4-1 (mất log poll): TÁI PHÁT dạng mới ở #59 — GIỮ MỞ, không đề xuất đóng nữa.** Poll #13–#18 (boot cũ i3, 11:49:19Z–11:53:04Z) mất trong LOG_BUF do SIGKILL (trap chỉ cứu TERM/INT, không cứu reboot); phase-gate checkpoint cũng tạm dừng trong DECODE nên không cứu được.
- **DECODE-266 (P3-266 §13.2, scan-2): 137 → 139 đề xuất (2 F: T01 qua S1; T4 qua D1a).** T4 tự quét độc lập (271.844 file, rc=0): KHỚP P3 từng file T4 — bộ -12 (3 file, birth+mtime 11:48:34Z, G1, 0 F); bộ -13 (3 file, birth 11:49:20Z = giây đầu D1a, 1 F đề xuất → **F-266-T4-1**). Caveat: P3 ghi G1 "11 file" nhưng các thành phần liệt kê cộng lại 10 (5+4+1) — do P3 đếm file ở giây biên vào CẢ hai cửa kề (khoảng đóng); quét của T4 dùng nửa-mở [a, b) nên gán file biên cho cửa sau (xem §9).
- **F mới đề xuất: F-266-T4-2** — trap EXIT của run-attempt ghi attempt-done exit=0 cho attempt bị reboot giết (4/20 pass) → count_done đếm nhầm (ngân sách 3/3 thay vì 2/3); đã xử lý bằng cách dời file kèm NOTE.txt + bằng chứng, parent/T10 xác nhận cách xử lý.
- **Reboot #60 (#240→#241, 13:50:21Z giờ mới):** giết attempt3 giữa chừng + poller i5 + monitor; boot mới #241 **chưa có apt replay** (dpkg 2 dòng, không process apt/dpkg, không cờ POSTBOOT_PASS-fde9d008; watcher gen14 của T56 chết theo #60, chưa relaunch lúc T4 đóng); RAM avail 426–808 MB (< 1024) nên gate KHÔNG BAO GIỜ mở lại tới hạn cắt 14:20Z. **#60 CHƯA được parent phán THẬT/KHÔNG** (T01-266 survey).
- **Sổ GIỮ NGUYÊN (không có attempt hợp lệ):** distinct 220/223, occ 349/368, valid_rounds_p3 79; median chain n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, claimed P3' 82, gap 5. Labellag **(b) GIỮ 10**; **Lag5 (b) GIỮ 0**. Seq **307 MỚI HOÀN TOÀN** (tiềm năng — attempt invalid nên chưa ghi sổ); 198/237/312 ĐÃ THẤY (DAT).
- **Lỗi của T4 trong đợt (ghi trung thực):** (1) chuẩn bị kit: `rm -f` xóa nhầm 10 file `analyze-t4-*.py` + `b.json` → check-files FAIL ở poll #60/#61, poller dừng 2 lần; đã khôi phục từ round265-t4, verify rc=0. (2) sửa giờ PHASE_SPLIT: sed bỏ sót dạng `08:45:51 UTC` → poller i1 chạy với phase-split đã qua; đã sửa trước khi monitor restart. (3) double monitor: monitor thứ hai pid 456790 xuất hiện không rõ nguồn gốc — đã kill monitor gốc 452056, giữ 456790 (quirk từng ghi "KHÔNG tái phát" ở 265 — nay tái phát). (4) dòng thoát nhánh retry-wait vẫn mang chuỗi `14:00Z` sau khi kéo hạn (sed không khớp `HET HAN CHO GATE MO LAI 14:00Z`) — chỉ là chuỗi log, deadline chức năng đã là 14:20Z (xem §2.5/§15).
- **Thay đổi file ngoài do tiến trình khác (bằng chứng, KHÔNG phải T4 viết):** `ALIGNMENT_SYNTHESIS.md` đổi 2 lần trong đợt (mockup v2 VCut); `MEMORY.md` đổi ~11:52Z (tiến trình bảo trì bộ nhớ nền cập nhật mục VCut UI + **XÓA mục đợt 243 + 244** để vừa ngân sách 20.000 B — mẫu hành vi lần 6, xem AGENTS.md; parent xử lý khôi phục, T4 chỉ ghi nhận; nội dung 2 mục bị xóa còn trong bản MEMORY.md được inject lúc đầu phiên).

## §1. Boot — thời gian đo + boot_id

- **#239:** btime 1796809845 = 09:50:45Z, boot_id `41c46b4e-6863-486c-8105-88e578ea3a4c`. Sống 7.387 s (09:50:45Z → 11:53:52Z). **Chết theo reboot #59, TRONG đợt, TRONG cửa D1a DECODE-266 [11:49:20Z, 11:54:27Z]** (P3-266 §13.2; T9-266 §0/§7; T5-266 §0 — parent đã xác minh độc lập #59 lúc 12:34:10Z, KHỚP T5-266).
- **#240:** btime 1796817232 = 11:53:52Z, boot_id `09416c60-d2ad-48d9-bf85-4e96d0104f2d`. Sống 6.989 s (11:53:52Z → 13:50:21Z giờ mới). **Chết theo reboot #60, SAU FREEZE 13:35:51Z** (T9-266 bổ sung 13:57–13:59Z xác minh: boot_id fde9d008-9f87-4355-bfe2-d37f541b9298, `uptime -s` 13:50:21Z — T4 đo trực tiếp btime #241 = 1796824221, khớp). **#60 CHƯA được parent phán** (T01-266 survey).
- **#241:** btime **1796824221** = 13:50:21Z (giờ mới), boot_id `fde9d008-9f87-4355-bfe2-d37f541b9298`. Đang sống lúc T4 đóng (~14:21Z). Chưa có apt replay (dpkg 2 dòng, apt=0, dpkgx=0 suốt poll #151–#179); RAM avail 426–808 MB; postboot_exit=1 (thiếu libwebkitgtk/gstreamer). **Đính chính:** số 1796821821 mà T4 ghi trong nháp trước đó là SAI (ghi nhầm số — `date -d @1796821821` = 13:10:21Z); btime đúng là **1796824221** như T9-266 ghi (T4 kiểm lại trực tiếp bằng `date -d @1796824221` = 13:50:21Z, khớp `uptime -s` 13:50:21Z và btime trong /proc/stat lúc nộp).
- **Lệch đồng hồ giữa các boot:** #239→#240 ~35–40 s (P3-266 §13.2: ~35 s; T9-266 §7: ~35–40 s); #240→#241 ~33 s (suy ra từ attempt-done 13:50:54Z giờ cũ vs btime mới 13:50:21Z; T9-266 §7: ~25–36 s). **Mốc giờ sát reboot phải ghi rõ theo đồng hồ nào** — W1-3 dùng giờ cũ (cả hai mốc đều ghi trước reboot); btime #241 dùng giờ mới.
- **/tmp BỊ WIPE ở #59 (lần 7) và #60 (lần 8)** — bằng chứng test F-264-T4-2 trong /tmp đã mất, chỉ còn trong báo cáo/LIMITS + dòng thoát sống trong `poll-t4.log` (kit, không /tmp).
- **dpkg.log:** 1.569 → 305 (sau #59) → 1.569 (replay xong ~12:33Z, md5 `414c2a19`, gen14 REPLAY_DONE 12:30:59Z) → **2 (sau #60)**. Sau #60 apt/dpkg = 0 process — replay chưa chạy (watcher gen14 của T56 chết theo #60, log dừng 13:50:04Z, chưa relaunch lúc T4 đóng).

## §2. Poller — 6 instance, 2 lần reboot giết, 1 lần kéo hạn

### §2.1. Lịch sử instance (từ poll-t4.log — nguồn chính)

| Inst | PID | Start (resume) | Poll | Kết thúc |
|---|---|---|---|---|
| i1 | 451760 | 11:39:57Z | #1 | T4 kill bằng TERM (sửa PHASE_SPLIT_END) |
| i3 | 456791 | 11:40:59Z (monitor restart) | #2–#12 flush; #13–#18 đệm, **MẤT do #59** | Chết theo #59 ~11:53:52Z |
| i4 | 3733 | 11:56:24Z, POLL_RESUME=12 | #13–#60 (đánh số lại #13–#18 trên boot mới) | exit 13 ở #60/#61 (check-files FAIL) |
| i5 | 23185 | 12:33:22Z, POLL_RESUME=60 | #61–#150 | Chết theo #60 ~13:50:5xZ giờ cũ |
| i6 | 3597 | 13:57:01Z, POLL_RESUME=150 | #151–#153 | T4 kill bằng TERM (kéo hạn 14:00Z → 14:20Z) |
| i7 | 4426 | 14:00:29Z, POLL_RESUME=153 | #154–#179 | **exit 11 ~14:20Z** (hết hạn cắt) |

- **Monitor:** gốc 452056 (kill — double-monitor quirk, giữ 456790); 3923 (kill 12:32Z sau 2 lần exit 13); 3726 (chết theo #60); 4555 (i7 — đã chết sau khi poller thoát, xác nhận 14:21:11Z không còn process nào). Chỉ 1 monitor tại mỗi thời điểm sau khi xử lý (kiểm bằng pgrep).
- **Gate mở:** poll #138 (attempt1), #147 (attempt2), #150 (attempt3) — cả 3 trên #240 với gate0 T5 đầy đủ (`POSTBOOT_PASS-09416c60`). Poll #60 12:32:08Z gate mở (gate0 T4-check-only) → **check-files FAIL** (thiếu b.json + 10 file analyze-t4-*.py — lỗi chuẩn bị kit của T4) → poller exit 13, không tiêu ngân sách. Monitor restart → poll #61 gate mở → check-files FAIL lần 2 → exit 13. T4 kill monitor 3923, khôi phục 11 file từ round265-t4, check-files chạy tay rc=0 (đủ file, md5 đúng).
- **Gate A kẹt phần lớn đợt:** load5 > 2 kéo dài (đỉnh load1 16,19/16,02), lock vite của T8 (pid 464944 stale-boot → 32928 ports 5390/5490 → 59558 port 5560) rồi T56 (pid 68726/72707 ports 5560/5390/5490). Lock đã khong từ poll #151.
- **Poll cuối trước #59:** #12 11:48:34Z (flush). Poll #59–#60 12:31:22Z/12:32:08Z (gate0 T4-check-only, T5 flag chưa có — flag POSTBOOT_PASS-09416c60 xuất hiện giữa 12:32:30Z và 12:33:22Z).
- **DECODE theo poller (chain-t4.log):** MO 11:45:32Z (giữa poll #7 flag=0 11:44:47Z và poll #8 flag=1); DONG 11:48:34Z (poll #12 flag=0 — marker HẠ trong khe G1); MO lại 11:56:24Z (poll #13 sau resume — D1b; D1a không quan sát được MO riêng vì poller chết 11:53:52Z–11:56:24Z); DONG 12:31:22Z (poll #59 flag=0 — sau GO 12:30:44Z). Cửa thật theo P3-266 §13.2: S1 [11:45:10Z, 11:48:18Z], G1 [11:48:18Z, 11:49:20Z] 62 s, D1a [11:49:20Z, 11:54:27Z], D1b [11:56:38Z, 12:30:44Z], GO 12:30:44Z.

### §2.2. Khoảng mù của poller (không có poll nào)

- **11:53:52Z–11:56:24Z (~152 s):** reboot #59 giết i3 + monitor; service restart lúc ~11:53:52Z (giờ mới). Poll #13–#18 (11:49:19Z–11:53:04Z, boot cũ) đệm trong LOG_BUF, mất vĩnh viễn (xem §2.3).
- **~13:50:5xZ (giờ cũ)–13:57:01Z (~6 phút):** reboot #60 giết i5 + monitor; T4 resume i6 lúc 13:57:01Z. Poll #150 là poll cuối của i5 (13:50:19Z); poll #151 là poll đầu của i6 (13:57:01Z).
- **13:58:36Z–14:00:29Z (~113 s):** T4 kill i6 bằng TERM để kéo hạn; trap chỉ chạy sau khi sleep 45 s foreground xong (xác nhận i6 chết 13:59:32Z); i7 restart 14:00:29Z.

### §2.3. F-264-T4-1 — TÁI PHÁT DẠNG MỚI Ở #59 (GIỮ MỞ)

- Poll #13–#18 (6 poll: 11:49:19Z, 11:50:04Z, 11:50:49Z, 11:51:34Z, 11:52:19Z, 11:53:04Z; #19 ~11:53:49Z có thể chưa chạy) **mất vĩnh viễn**: i3 (monitor-restart sau khi T4 kill i1) đệm log trong LOG_BUF, trap chỉ cứu TERM/INT, không cứu SIGKILL khi reboot; phase-gate checkpoint cũng tạm dừng trong DECODE nên không cứu được.
- Đánh số sau resume bị trùng (i4 dùng lại #13–#18 trên boot mới — đếm poll theo (số, boot), không theo số đơn thuần).
- Các instance sau (i4/i5/i6/i7) flush từng poll xuống đĩa ngay (log_write B) nên #60 không làm mất thêm poll nào (i5 #61–#150 đầy đủ; i6 #151–#153; i7 #154–#179).
- **Không đề xuất đóng F-264-T4-1 nữa** — cần sửa gốc ở 267: monitor-restart cũng phải flush từng poll (không đệm LOG_BUF), hoặc checkpoint phase-gate phải chạy cả trong DECODE.

### §2.4. F-264-T4-2 — ĐÃ KIỂM CHỨNG BẰNG THỰC THI (ĐỀ XUẤT ĐÓNG)

- Test A/B trong /tmp/f264t42-test (bản copy poll-wait, DEADLINE +150 s, PHASE_SPLIT +3600 s để gate không mở):
  - Kit A (1 file attempt-done giả): hết hạn → exit 11, dòng `HET HAN CHO GATE MO LAI 14:00Z... thoat poller exit 11 (da dung 1/3 attempt — sua F-264-T4-2)` — KHÔNG còn dòng "0 attempt".
  - Kit B (0 attempt-done, đối chứng): exit 5, dòng `HET HAN CHO 14:00Z 09/12 — 0 attempt — dong theo brief dot 266`.
  - Nhánh phân biệt đúng. (File log test đã mất do /tmp wipe ở #59; nội dung dòng đã đọc đầy đủ trước đó.)
- **Bằng chứng sống trên đĩa (mạnh hơn test):** poller i7 thoát 11 lúc ~14:20Z với dòng trong `poll-t4.log`: `HET HAN CHO GATE MO LAI 14:00Z 09/12 trong luc cho retry - het ngan sach thoi gian, khong co luot hop le - thoat poller exit 11 (da dung 2/3 attempt — sua F-264-T4-2)`. count_done = 2 (attempt1 + attempt2), đúng ngân sách hiệu lực.
- **Đề xuất ĐÓNG F-264-T4-2** (parent phán). Caveat: dòng thoát nhánh retry-wait vẫn mang chuỗi `14:00Z` (xem §2.5) — chỉ là chuỗi log, không ảnh hưởng nhánh đếm.

### §2.5. Kéo hạn cắt 14:00Z → 14:20Z (1 lần duy nhất)

- Lý do: reboot #60 giết attempt3 giữa chừng (4/20 pass); boot mới #241 chưa có apt replay (thiếu libwebkitgtk/gstreamer), RAM avail chỉ 717–808 MB (< 1024). Hạn cứng 14:35:51Z vẫn được tôn trọng.
- Thực hiện 13:58:36Z–14:00:29Z: kill i6 (TERM, pid 3597) + monitor (3726 đã chết theo #60); sửa `poll-wait-t4-266.sh` (DEADLINE_S `14:00:00 UTC` → `14:20:00 UTC`, các chuỗi log `deadline=...T14:00:00Z` → `T14:20:00Z`, `HET HAN CHO 14:00Z` → `14:20Z`, header comment) + `monitor-266.sh` (grep `HET HAN CHO 14:20Z`, END_S `14:05:00` → `14:25:00 UTC`); restart i7 `POLL_RESUME=153 POLL_INST=i7` + monitor (1 instance, kiểm bằng pgrep).
- Kết quả: gate KHÔNG BAO GIỜ mở lại — RAM avail 426–803 MB (có lúc hồi lên 803 MB ở poll #171 14:13:18Z rồi lại rơi về 505 MB ở poll #179 14:19:20Z), gate0 khong-dat suốt (postboot_exit=1, dpkg 2 dòng, không cờ T5 cho #241, không process apt). Poller thoát 11 ~14:20Z (poll cuối #179).
- Leftover: dòng thoát nhánh retry-wait vẫn ghi `HET HAN CHO GATE MO LAI 14:00Z` (sed không khớp chuỗi này — khác với `HET HAN CHO 14:00Z`); dòng đầu `HET HAN CHO 14:20Z ... (poll cuoi #179)` đúng. Sửa chuỗi này ở 267 (§15).

## §3. Attempt1-09416c60 — KHÔNG HỢP LỆ (boot #240)

### §3.1. Protocol + verdict

- Gate mở poll #138 13:33:55Z (load1 0,68, load5 1,88, lock khong, blockers 0, RAM 1745 MB, gate0 T5). Sampler-start 13:33:56Z; attempt-done 13:37:42Z; exit 0, 20/20.
- **KHÔNG HỢP LỆ:** class B VI PHẠM (B1 load5 cuối > 2,5; B2 load1 max 4,85 > 4; B3/B4/B5 ĐẠT), tickCost median **65,0 ms > 60** (n=447, p90 95,4, max 179; hậu-flip 65,0).
- Sampler n=106, RAM_min 725 MB (23/106 mẫu < 1024 MB — chỉ ghi nhận), dpkg delta 0.
- Per-pass: load1 mean 1,36 → 4,85; RAM mean 1140 → 848; r median~load1 0,27, median~RAM −0,18.
- P1 SAI (p=0,024282), P3-A1 SAI (p=0,0265836), P7 ĐÚNG. F6' ĐÓNG tái xác minh (n=64, 100%/100%).
- Stall P3' 3/3 ĐẠT; c2coverage 3/3.

### §3.2. Labellag + skiplatest + lag5 (attempt1)

- skippedLatest=1: (b) n=128 median 0f max 3f ≥5f 0; (c) n=0.
- skippedLatest=0: (c) n=3, (c2) n=3 — seq **198, 237, 307**, lag 1f. Seq 307 **MỚI HOÀN TOÀN** (chưa ghi sổ vì attempt invalid — ghi nhận là seq mới tiềm năng); 198/237 ĐÃ THẤY (DAT).
- Lag5 (b) 0.

## §4. Attempt2-09416c60 — KHÔNG HỢP LỆ (boot #240)

- Gate mở poll #147 13:44:27Z (load1 1,47, load5 1,94, RAM 1964 MB, gate0 T5). Attempt-done 13:48:11Z; exit 0, 20/20.
- **KHÔNG HỢP LỆ:** class B ĐẠT 5/5 (load1_max 3,38, RAM_min 1320 MB, 0 mẫu < 1024), NHƯNG tickCost median **65,0 ms > 60** (n=472, p90 93,9, max 274; hậu-flip 63,0) — vi phạm F-146-T4-1.
- Labellag skippedLatest=1: (b) n=138 median 0f max 3f ≥5f 0; (c) n=0. SkippedLatest=0: (c) n=1, (c2) n=1 — seq **312**, lag 1f (ĐÃ THẤY, DAT). Lag5 (b) 0.
- Stall P3' 1/1 ĐẠT; c2coverage 1/1. P1 YẾU, P3-A1 YẾU (n=1 < 3), P7 ĐÚNG. F6' ĐÓNG (n=69).
- Per-pass pass20 median 63,0, load1 3,01; r −0,37/0,25.
- **Nhận xét:** cả 2 attempt đều tickCost median đúng 65,0 ms — cao hơn mọi median hợp lệ trước đây (max 60,0 trong chuỗi; neo 265: median 48,0). Máy bận hơn hẳn 265 (load1 attempt1 chạm 4,85; P3-266 §10.1: load1 long chạm 10,68 trong pass). Không phải lỗi đo đơn lẻ — cả hai attempt độc lập đều vượt ngưỡng ở cùng mức.

## §5. Attempt3-09416c60 — BỊ REBOOT #60 GIẾT (KHÔNG TÍNH)

- Gate mở poll #150 13:50:19Z (load1 1,44, load5 1,96, RAM 3155 MB, gate0 T5). Sampler-start 13:50:22Z; chạy được **4/20 pass** (JSON passesDone=4, partial=true, partialReason='sau pass'; run log dừng sau "C2 re-arm #1 sau pass 4" 13:50:53Z), rồi bị reboot #60 giết.
- attempt-done ghi exit=0 lúc 13:50:54Z (giờ cũ) — **là artifact của trap EXIT trong lúc shutdown, KHÔNG phản ánh 20/20** (xem F-266-T4-2, §12). File attempt-done gốc đã được **giữ nguyên** tại `round266-t4/reboot60-evidence/attempt-done-attempt3-09416c60` kèm `NOTE.txt` (không xóa, chỉ đổi đường dẫn để `count_done` không đếm nhầm — căn cứ quyết P1 parent đợt 144: attempt bị reboot giết KHÔNG TÍNH). **Ngân sách hiệu lực hiện là 2/3.**
- W1-ACTIVE mtime 13:50:19.735Z (W1-START); marker đã được trap gỡ trong lúc shutdown (marker-watch CLEAR sau đó).
- **Không có attempt3-fde9d008:** gate không mở lại trên #241 tới hạn cắt 14:20Z (xem §2.5).

## §6. Sổ + median chain (GIỮ NGUYÊN — không có attempt hợp lệ)

- Ledger `round266-t4/distinct-seq-ledger.json` (= bản 265-proposed): seen_c2 223, seen_dat **220**, occ_dat **349**, occ_total **368**, valid_rounds_p3 **79**.
- Seq (c2) đợt này: 198 ĐÃ THẤY (DAT), 237 ĐÃ THẤY (DAT), **307 MỚI HOÀN TOÀN** (chưa ghi sổ vì attempt invalid — ghi nhận là seq mới tiềm năng), 312 ĐÃ THẤY (DAT). Không chạy distinct-seq-266.py (chỉ chạy khi có attempt hợp lệ).
- Median chain neo: n_valid **66**, mean **48,3258**, min 39,0, max 60,0, over60 0, claimed P3' **82**, gap 5. Không chạy build-median-chain-266.py (chưa có attempt hợp lệ). Script đã sửa range(128,267)/range(139,267) cho 267.
- **Chuỗi (đóng với 0 lượt hợp lệ):** chuỗi lượt hợp lệ **1 → 0 (GÃY)**; chuỗi 0-valid **0 → 1**; P3' **GIỮ 82**.

## §7. Labellag — (b) GIỮ 10, lag5 GIỮ 0

- Cả 2 attempt đều sạch (b)/lag5 nhưng invalid nên không tăng: attempt1 (b) n=128 median 0f max 3f ≥5f 0, lag5 (b) 0; attempt2 (b) n=138 median 0f max 3f ≥5f 0, lag5 (b) 0.
- **(b) GIỮ 10; Lag5 (b) GIỮ 0.** (c) n=0 cả hai attempt (skippedLatest=1); (c2): attempt1 n=3 (198/237/307), attempt2 n=1 (312) — tất cả lag 1f.

## §8. W1 — 3 cửa, CÓ sự kiện (P2 tự báo 1; T9 1 chưa báo)

Quét W1 bằng `scan-windows-266-w1.py` (271.848 file, rc=0, stderr trống; WINS cập nhật theo cửa thật; output `scan-windows-266-w1-out.txt`): **mtime repo-1 = 0, hidden_files (trừ round266-t4) = 0 trong cả 3 cửa**; chỉ có file theo **birth-time**: P2 LIMITS.md + .done (W1-1), T9 LIMITS.md (W1-2), còn lại toàn file của chính T4. Đối chiếu trực tiếp marker-watch.log + b2-spikes.log của T9 (xem dưới).

### §8.1. W1-1 [13:33:56Z, 13:37:42Z] — attempt1-09416c60, CÓ 2 sự kiện

- Mốc mở: W1-ACTIVE tạo 13:33:56Z (3 đường: repo-1, hidden_files, round266-t4 — T9-266 §8 đo birth 13:33:56.22Z); gate mở poll #138 13:33:55Z, 1 s trước marker; sampler-start 13:33:56Z. Mốc đóng: attempt-done 13:37:42Z (marker-watch của T9: PRESENT 13:34:14Z–13:37:34Z, CLEAR từ 13:37:54Z — giờ đóng thật trong (13:37:34Z, 13:37:54Z], 13:37:42Z nằm trong khoảng, KHỚP).
- **Sự kiện 1 — P2 LIMITS.md + .done + paths TRONG cửa (F-266-P2-1, P2 TỰ BÁO, T4 xác nhận độc lập):** `docs/PHASE9_ROUND266_P2_LIMITS.md` birth **13:34:58.867Z** (+62 s sau khi W1 mở), mtime 13:42:13Z; `.done` birth **13:36:03.368Z**, mtime 13:42:18Z; paths `phase9-round266-p2.txt` birth **13:36:03.378Z**. P2-266 §7.3 tự báo đầy đủ: mọi phép đo P2 đều ngoài W1 (xong 13:29:28Z), nhưng LIMITS/.done/paths đều ghi trong W1-1 do không gate-check lại ngay trước khi viết (bẫy F-242-P2-4). Đính chính viết sau khi W1 đóng (gate CLEAR 13:41:24Z); `.done` tạo LẠI sau lần sửa cuối. Parent/T10 phán F-266-P2-1 TÍNH/KHÔNG và chuỗi 0-vi-phạm.
- **Sự kiện 2 — b2watch của T9 đã GATE ĐÚNG (0 spike trong cửa):** `round265-t9/b2-spikes.log` dòng 16521: `GATE-SUPPRESSED first=[13:35:14Z load1=3.06] last=[13:37:07Z load1=3.10] count=57` — 57 poll load1 ≥ 3,0 bị chặn, **0 spike viết trong cửa**; spike gần nhất 13:37:59Z (load1 3,20 — 17 s SAU khi cửa đóng, marker đã gỡ 13:37:42Z nên là phát hiện sau cửa, không phải flush-trễ: lần bị chặn cuối 13:37:07Z, load dipping dưới 3,0 trong [13:37:07Z, 13:37:42Z] rồi vượt lại 13:37:59Z). Đây là **lần đầu gate W1 được kiểm chứng bằng sự kiện thật** (W1-265 không có gate; F-265-T9-2 là 5 spike lọt). Marker-watch của T9 thấy PRESENT liên tục trong cửa (150 dòng PRESENT trong log).
- Kiểm flush-trễ +2 phút sau cửa [13:37:42Z, 13:39:42Z]: spike 13:37:59Z và 13:38:05Z (load1 3,18) đều là phát hiện sau khi marker gỡ — không phải vi phạm flush-trễ (xem phân tích trên).

### §8.2. W1-2 [13:44:27Z, 13:48:11Z] — attempt2-09416c60, CÓ 1 sự kiện

- Mốc mở: W1-ACTIVE tạo 13:44:27Z; gate mở poll #147 13:44:27Z; attempt-done 13:48:11Z.
- **Sự kiện 1 — T9 LIMITS.md birth TRONG cửa (đề xuất F-266-T9-1, parent phán):** `docs/PHASE9_ROUND266_T9_LIMITS.md` birth **13:46:18.289Z** (trong W1-2), mtime 14:05:38Z. T9-266 §8 khẳng định "0 lần ghi tay của T9 trong S1/G1/D1a/D1b/W1-1" — ĐÚNG cho W1-1, nhưng **không đề cập W1-2**; và T9 ghi "LIMITS viết 13:43:28Z" — **KHÔNG khớp birth trên đĩa (13:46:18Z)**. Giải thích có thể: T9 viết nháp ở nơi khác lúc 13:43:28Z rồi copy vào docs/ lúc 13:46:18Z (cp tạo inode mới, birth = giờ copy) — T4 không xác minh được cơ chế, chỉ ghi sự kiện trên đĩa: **file xuất hiện trong repo-1/docs lúc 13:46:18Z, trong W1-2**. T9 `.done` birth 13:52:53Z (ngoài cửa) và paths `phase9-round266-t9.txt` birth 13:52:53Z (ngoài cửa) — chỉ LIMITS.md rơi trong cửa.
- **b2watch gate ĐÚNG:** `GATE-SUPPRESSED first=[13:44:59Z load1=3.03] last=[13:46:12Z load1=3.01] count=19`, **0 spike trong cửa**; không có spike nào trong +2 phút sau cửa [13:48:11Z, 13:50:11Z] (spike tiếp theo 13:50:56Z, thuộc W1-3 — xem §8.3).

### §8.3. W1-3 [13:50:19Z, 13:50:54Z] — attempt3-09416c60 (bị giết), 0 spike trong cửa

- Mốc mở: W1-ACTIVE mtime 13:50:19.735Z; sampler-start 13:50:22Z. Mốc đóng: attempt-done 13:50:54Z (giờ cũ — trap EXIT trong lúc shutdown; marker gỡ cùng lúc). Cả hai mốc theo đồng hồ cũ (#240).
- **b2watch gate ĐÚNG:** `GATE-SUPPRESSED first=[13:50:45Z load1=3.09] last=[13:50:54Z load1=3.08] count=5`, **0 spike trong cửa**; spike 13:50:56Z (load1 4,28 — 2 s SAU khi cửa đóng, marker đã gỡ) là phát hiện sau cửa, không phải vi phạm. Caveat: daemon b2watch chết theo #60 ngay sau đó (lần ghi cuối quan sát được 13:50:56Z giờ cũ); relaunch lan 4 của T9 lúc 13:56:35–13:56:44Z trên #241 (sampler 3487, b2watch-gated 3498, marker-watch 3513/3508, autotrigger-live 3520 — T9-266 §1).
- Quét W1-3: 8 file theo birth, toàn của T4 (ps-before/dpkg-lines/apt-history/marker/vite/load-mid/run-webkit/preview-b — không có stop-sampler/ps-after vì attempt bị giết trước teardown).
- **W1-4 (nếu attempt3-fde9d008 chạy): KHÔNG CÓ** — gate không mở lại trên #241.

### §8.4. Verdict W1 + chuỗi 0-vi-phạm

- **W1-266: 3 cửa, 0 spike B2 trong cửa nào (gate của T9 đã triển khai 11:40:46Z, trước S1 và trước mọi W1 — hoạt động đúng cả 3 cửa, tổng 57+19+5 = 81 poll load1 ≥ 3,0 bị chặn).**
- **Sự kiện ghi file trong cửa: 2 nhóm — P2 (W1-1, tự báo F-266-P2-1) + T9 (W1-2, đề xuất F-266-T9-1).** Cả hai đều là file LIMITS.md (birth trong cửa, mtime sau cửa) — theo định nghĩa quét W1 (mtime + birth) thì tính là file trong cửa; parent phán F có tính hay không (tiền lệ P3 trình bày tranh chấp S1 ở §13.3: trình bày đủ hai phía, parent quyết).
- **Chuỗi 0-vi-phạm đề xuất GIỮ 0** (đã 0 từ F-261-T4-1; F-265-T9-2 TÍNH ở 265 nên chuỗi về 0). Đề xuất 0 → 1 của T9-266 §8 chỉ dựa trên W1-1 (T9 nộp trước khi W1-2/W1-3 mở) và chưa tính F-266-P2-1 — **không áp dụng được cho toàn đợt 266**. Parent phán FINAL.
- Caveat daemon thoát quét (tiền lệ (n)-264): `ram-sampler.log` của T9 có mẫu trong các cửa W1 (ghi mỗi 60 s) nhưng mtime cuối sau cửa nên quét mtime không bắt được; `marker-watch.log` ghi PRESENT mỗi 20 s trong cửa, mtime cuối sau cửa. Theo luật mtime-tại-lúc-quét thì T9 = 1 file (LIMITS.md, theo birth); nếu tính theo "daemon sống + ghi trong cửa" thì T9 thêm 2 log nữa. T4 trình bày đủ dữ kiện để parent quyết; T4 không tự gán số F.

## §9. DECODE — đối chiếu (T4 tự quét độc lập, khớp P3 scan-2)

### §9.1. Cửa thật (P3-266 LIMITS §13.2, 27.230 B, nộp 13:26Z)

- **S1 [11:45:10Z, 11:48:18Z]** (smoke att1 exit=0 trên #239; SỚM 1m18s so mốc dự kiến 11:46:28Z trong brief). **G1 [11:48:18Z, 11:49:20Z] 62 s** (không phải 3 s danh nghĩa — P3 điều tra tên file smoke JSON). **D1a [11:49:20Z, 11:54:27Z]** (driver lần 1 trên #239, long OK att1, reboot #59 cắt sau long OK; đầu D1a = 11:49:20Z theo driver log/marker tạo lại — cách tính 265). **D1b [11:56:38Z, 12:30:44Z]** (driver RESTART trên #240: long rerun OK 12:02:14Z, a OK 12:11:44Z, b OK 12:19:13Z, c OK 12:25:42Z, d OK 12:30:44Z). **GO 12:30:44Z, 5/5 OK att1.**
- **Đề xuất DECODE: 137 → 139 (2 F: T01 qua S1; T4 qua D1a)** — parent/T10 phán FINAL. (A) ĐẠT (chuỗi đề xuất 2 → 3). Sampler v2 CHẠY (early-rate 10/17 = 58,8% > 15%; SAMPLER266-ON 12:11:51Z; chuỗi BẬT đề xuất 0 → 1).

### §9.2. Quét độc lập của T4 (scan-windows-266.py, WINS đã sửa theo P3-266 §13.2)

- Quét 271.844 file (mtime + birth, repo-1 + hidden_files), rc=0, stderr trống; output `scan-windows-266-out.txt`.
- **S1:** mtime repo-1 = 0; hidden (trừ round266-t4) = 2 (P3 smoke JSON + T01 `gap-append-266-draft.md`); birth = 3 (P3 smoke log + smoke JSON + T01 draft). → T01 1 file trong S1 (birth+mtime 11:47:34Z) → F-266-T01-1 như P3 đề xuất. **Tranh chấp S1 (P3 §13.3):** T01/T2/T56 ghi "S1 mở 11:49:20Z" theo birth của file marker; P3 chứng minh marker bị XÓA cuối smoke (11:48:18Z) và TẠO LẠI đầu driver (11:49:20Z) — birth 11:49:20Z là bản đặt lại của D1a, không phải bản S1; marker-watch của T9 (2 daemon độc lập) ghi PRESENT liên tục 11:45:28Z–11:48:08Z, CLEAR 11:48:28Z, PRESENT lại 11:49:28Z — ủng hộ định nghĩa đứng. T4 chỉ ghi nhận, parent/T10 phán.
- **G1:** mtime hidden (trừ T4) = 3 (P4 PREBOOT-ABORT + P3 smoke log + P3 driver-nohup.out); birth = 5 (T4 bộ -12: 3 file + P4 + P3 nohup.out). T4 bộ -12 (`blockers-list-12.txt`, `blockers-ps-12.txt`, `postboot-t4-266-gate0wait-i3-12.log`, birth+mtime 11:48:34Z) — marker đang HẠ trong gap, không có đo nào chạy — **0 F theo tiền lệ G1**.
- **D1a:** mtime hidden (trừ T4) = 0; birth = 6 (T4 bộ -13: 3 file + P3 driver-266.log + probe long log + long JSON). T4 bộ -13 (`blockers-list-13.txt`, `blockers-ps-13.txt`, `postboot-t4-266-gate0wait-i3-13.log`, birth 11:49:20Z, mtime 11:49:20/21Z) — **giây đầu D1a, 1 F đề xuất (F-266-T4-1)**. Ranh giới là giây marker lên (11:49:20Z), áp dụng đồng nhất ở độ phân giải giây của quét (P3 §13.4).
- **D1b:** mtime hidden (trừ T4) = 15, birth = 11 — toàn P3 (JSON a/b/c/d, probe log b/c/d, SAMPLER266-ON, conc266-b/c/d.log, early-rate266.log + 4 file spanning từ D1a). **0 F.**
- **Repo-1: 0 file đổi trong mọi cửa** (theo cả hai quét).
- **Caveat đếm G1 của P3:** P3 ghi G1 "11 file" (P3 5 + T4 4 + P4 1) nhưng các thành phần liệt kê cộng lại 10; T4 đếm độc lập được 6 file distinct trong G1 (T4 -12: 3 + P4: 1 + P3 smoke log + P3 nohup.out) theo nửa-mở [a, b). Chênh lệch là do P3 đếm file ở giây biên 11:49:20Z vào CẢ G1 và D1a (khoảng đóng) — bộ -13 (3 file) + probe long log + driver log (birth 11:49:20Z) = 5 file biên; 6 + 5 = 11. **Kết luận F không đổi theo cả hai cách đếm** (bộ -13 tính trong D1a; bộ -12 trong G1 0 F). T4 áp dụng số chính thức của P3 (scan-2), ghi caveat này để parent/T10 kiểm lại nếu cần.
- **Reboot #59 nằm trong D1a** (không phải S1 như T1/T2 ghi lỏng — P3 §13.3; T9-266 §8 đồng ý).

## §10. Đối chiếu chéo (các luồng đã nộp — T4 chỉ trích, không phán thay)

- **P3-266** (27.230 B, nộp 13:26Z): (A) ĐẠT, chuỗi 2 → 3 đề xuất; sampler v2 CHẠY, chuỗi BẬT 0 → 1; drift GÃY 1 → 0 (98/570/558); N11b GIỮ 86; J live 30/30; J15 0/1.667, biên 0,318 s lần thứ 31; DECODE 137 → 139 đề xuất. P3 xác nhận reboot #59 TRONG đợt (câu "không có reboot" là SAI ở đợt này).
- **P2-266** (đã nộp): W1-266 §7.3 tự báo F-266-P2-1 (xem §8.1); mọi phép đo P2 ngoài W1. (T4 chưa đọc chi tiết tone/đồng hồ của P2 — trích §7.3 W1.)
- **T9-266** (đã nộp, bổ sung #60 13:57–13:59Z): gate b2watch triển khai 11:40:46Z, kiểm chứng có hiệu lực trong W1-1 (57 poll bị chặn, 0 spike); đề xuất chuỗi 0-vi-phạm 0 → 1 (chỉ dựa trên W1-1 — xem §8.4); ENOSPC #239 = 0 FINAL đề xuất (T2-266 §4); pin #239 hồ sơ đầy đủ (121 mẫu, 23 CEIL, runs [12,9,2] — run 12 là ứng viên lần ghim E-247 #12, chuyển T5-267 phán; tổng E-247 GIỮ 11); pin #240 FINAL-eligible (115 mẫu, 0 CEIL — T5-267 phán); RAM-min 266 frozen 145.280 main / 487.456 live (KHÔNG kỷ lục); B2 #77 = 700; live-check #85 KHÔNG ĐẠT (tổng live 9.211); daemon lan 4 relaunch trên #241 13:56:35–13:56:44Z.
- **T5-266** (47.457 B, nộp 13:38Z): Replay #238 FULL FINAL đề xuất (chuỗi 9 → 10); Replay #239 FULL FINAL đề xuất (chuỗi 10 → 11); POSTBOOT #239 PASS FINAL; gen14 REPLAY_DONE 12:30:59Z trên #240 (8/8 poll ổn định 1.569/`414c2a19`); bản LIMITS viết lại sau /tmp wipe #7 (nháp đầu 60.801 B bị wipe — tái tạo từ context, analyzer + xcheck KHỚP).
- **T56-266** (đã nộp): POSTBOOT #239 PASS FINAL (xác nhận độc lập, cờ 1.298 B / `7988b1df`); POSTBOOT #240 PASS, CHƯA FINAL (cờ 1.288 B / `3755a245`, viết 12:32Z); watcher gen 13 chết theo #59, gen 14 REPLAY_DONE 12:30:59Z; O8 trên #240: FULL PASS 21/21×3 (đối chứng — chuỗi theo owner T8, xem §11).
- **T2-266** (đã nộp ~12:33Z): (m) #238 = 1 FINAL đề xuất (n 124/148 → 125/149); (m) #239 = 1 FINAL đề xuất (n 125/149 → 126/150); ENOSPC #238 = UNDETERMINED FINAL đề xuất (chuỗi 140 → 141, set 85 → 86, liên tiếp 75 → 76); ENOSPC #239 = 0 FINAL đề xuất (chuỗi 141 → 0 GÃY nếu chấp nhận); OUTAGE KHÔNG MỚI (tổng GIỮ 23; OUTAGE cửa sổ 266 thuộc T2-267/T10-266).
- **T1-266** (đã nộp): CA #98 = run b02b0c7d (chính lượt cron này) CHƯA KẾT THÚC lúc nộp — parent phán sau; sub-60 W266: 35 run / tổng cf 433; run 265 đã finish cf 6 (CA #97 parent-265 đã phán KHÔNG TÍNH — không phán lại).
- **T7-266** (đã nộp): CA #97 parent đã quyết; CA #98 chưa phán; reboot #59 trong DECODE; worker đổi muộn 9 lần liên tiếp #89–#97 (hist NON-NULL).
- **T8-266** (đã nộp): O8 KHÔNG FULL PASS (1/3 run pass) — chuỗi GIỮ 13 đề xuất (owner T8 đo 2/3 trên #238, fail-closed; xem §11).
- **P1/P4/T01-266** (đã nộp): P4 đối chiếu độc lập P3; T01 append GAP §192+§193 lúc 12:36Z (sau GO). (T4 chưa đọc chi tiết P1/P4/T01 — chỉ ghi đã nộp.)
- **T10-266** (closer): chưa nộp lúc T4 đóng.

## §11. POSTBOOT / (m) / ENOSPC / Replay / CA / O8 / (A) — tổng hợp (owner: T2/T5/T56/T7/T9; T4 chỉ trích)

- **Replay:** #238 FULL FINAL đề xuất (T5-266 §1a; watcher kiếp 11, 54/54 poll ổn định 1.569/`991a8e03`); #239 FULL FINAL đề xuất (T5-266 §1b; gen 12 + gen 13 = 201 poll, tất cả 1.569/`2db9de0b`); #240: gen14 REPLAY_DONE 12:30:59Z (8/8 poll 1.569/`414c2a19`) — CHƯA FINAL lúc T5 nộp (boot còn sống); **#240 nay đã chết theo #60 (13:50:21Z) → FINAL-eligible, T5-267 phán**. #241: chưa có replay (dpkg 2 dòng; watcher gen14 chết theo #60, chưa relaunch).
- **POSTBOOT:** #239 PASS FINAL (T5/T56/T2 đồng ý; cờ 1.298 B / `7988b1df`); #240 PASS, CHƯA FINAL (cờ 1.288 B / `3755a245`, viết 12:32Z — nay FINAL-eligible theo #60, T5-267/T56-267 phán); #241: chưa có cờ (postboot_exit=1 suốt poll #151–#179).
- **(m):** #238 = 1 FINAL đề xuất (n 124/148 → 125/149); #239 = 1 FINAL đề xuất (n 125/149 → 126/150). (m) #240 thuộc T2-267 (boot chết sau khi T2 nộp).
- **ENOSPC:** #238 = UNDETERMINED FINAL đề xuất (T2 §3; chuỗi 140 → 141, set 85 → 86, liên tiếp 75 → 76); #239 = 0 FINAL đề xuất (T2 §4; đủ 3/3, headroom 30.000 suốt; nếu chấp nhận: chuỗi 141 → 0 GÃY, liên tiếp 76 → 0, set GIỮ 86). #240 → T2-267 (relaunch/mid/close đều 0).
- **CA:** #98 = run b02b0c7d (lượt cron này) CHƯA KẾT THÚC — parent phán sau khi run kết thúc. F-218 GIỮ 50, (c2) GIỮ 12 tới lúc đó.
- **O8:** T8 (owner) đo 2/3 trên #238 (att1 FAIL E0 WebSocket HMR refused, teardown artifact) → **GIỮ 13** đề xuất, fail-closed; T56 FULL PASS 21/21×3 trên #239 ghi nhận là bằng chứng bundle ĐẠT O8 trên #239, nhưng chuỗi theo owner (quy tắc (m)-264 mở rộng ở 265: pass của luồng khác không ghi đè fail của owner).
- **(A):** ĐẠT, chuỗi 2 → 3 đề xuất (P3-266 §10.1). **Sampler v2:** CHẠY (chuỗi BẬT 0 → 1 đề xuất). **OUTAGE:** KHÔNG MỚI (tổng 23; T2-266 §6).
- **E-247:** GIỮ 11 (run CEIL 12 của #239 chuyển T5-267 phán cùng pin #239 — T9-266 §4).

## §12. F mới + F cũ liên quan

- **F-266-T4-1 (DECODE D1a, ĐỀ XUẤT — P3-266 §13.2 đề xuất, T4 xác nhận):** T4 ghi bộ -13 (3 file: `blockers-list-13.txt`, `blockers-ps-13.txt`, `postboot-t4-266-gate0wait-i3-13.log`) lúc 11:49:20Z = giây đầu D1a. Nguyên nhân: poll #13 của i3 (sau resume) chạy gate-check ngay khi marker D1a lên; file blockers/postboot được ghi trong lúc DECODE đang đo. Parent/T10 phán TÍNH/KHÔNG (theo tiền lệ: file ghi trong D1a tính F).
- **F-266-T4-2 (trap EXIT exit=0, ĐỀ XUẤT — T4 tự phát hiện):** run-attempt trap EXIT ghi attempt-done exit=0 cho attempt3-09416c60 bị reboot giết sau 4/20 pass → count_done đếm nhầm (ngân sách 3/3 thay vì 2/3). Đã xử lý: dời file gốc kèm NOTE.txt vào `reboot60-evidence/` (không xóa), ngân sách hiệu lực 2/3. Sửa gốc cho 267: trap EXIT phải kiểm tra passesDone==20 trước khi ghi exit=0 (hoặc ghi exit=124/killed marker khi run partial). Parent phán.
- **F-266-T9-1 (W1-2, ĐỀ XUẤT — T4 phát hiện, T9 chưa tự báo):** T9 LIMITS.md birth 13:46:18.289Z trong W1-2 [13:44:27Z, 13:48:11Z] (xem §8.2). Caveat: T9-266 §8 ghi "LIMITS viết 13:43:28Z" (trước khi W1-2 mở) — không khớp birth trên đĩa; cơ chế chưa xác minh được. Parent/T10 phán TÍNH/KHÔNG.
- **F-266-P2-1 (W1-1):** P2 TỰ BÁO (xem §8.1); T4 xác nhận độc lập KHỚP từng số. Parent/T10 phán.
- **F-264-T4-2: đề xuất ĐÓNG** (đã kiểm chứng bằng thực thi — xem §2.4).
- **F-264-T4-1: GIỮ MỞ** (tái phát dạng mới ở #59 — xem §2.3).
- **F-146-T4-1 (tickCost median > 60):** attempt2 vi phạm (median 65,0 ms) — F đã mở từ trước, đợt này ghi nhận thêm 1 lần vi phạm (attempt1 cũng 65,0 ms). Parent phán chuỗi/hậu quả (T4 không tự phán).
- **F-265-T9-2 (W1-265):** parent-265 đã phán TÍNH; chuỗi 0-vi-phạm về 0 ở 265. Đợt 266 đề xuất GIỮ 0 (xem §8.4).

## §13. Gate log (tóm tắt)

- `gate266.sh` CLEAR 6/6 trước khi start poller (11:39:52Z — T9-266 §1 ghi gate CLEAR cùng lúc) và trước resume i4/i5/i6/i7.
- WINS quét DECODE đã sửa theo P3-266 §13.2 (S1/G1/D1a/D1b — xem §9.2); WINS quét W1 đã sửa theo cửa thật (W1-1/W1-2/W1-3 — xem §8).
- `scan-windows-266.py` WINS = {'S1': ('2026-12-09T11:45:10Z','2026-12-09T11:48:18Z'), 'G1-khe': ('2026-12-09T11:48:18Z','2026-12-09T11:49:20Z'), 'D1a': ('2026-12-09T11:49:20Z','2026-12-09T11:54:27Z'), 'D1b': ('2026-12-09T11:56:38Z','2026-12-09T12:30:44Z')}.
- `scan-windows-266-w1.py` WINS = {'W1-1-attempt1': ('2026-12-09T13:33:56Z','2026-12-09T13:37:42Z'), 'W1-2-attempt2': ('2026-12-09T13:44:27Z','2026-12-09T13:48:11Z'), 'W1-3-attempt3': ('2026-12-09T13:50:19Z','2026-12-09T13:50:54Z')} (W1-3 theo giờ cũ).
- Poller thoát 11 ~14:20Z (poll cuối #179, 14:19:20Z); monitor đã chết (xác nhận 14:21:11Z). Không còn process T4 nào chạy lúc nộp (trừ session này).

## §14. Neo cho T4-267

- **Yên #131: 0 lượt hợp lệ.** Chuỗi lượt hợp lệ **1 → 0 (GÃY)**; chuỗi 0-valid **0 → 1**; P3' **GIỮ 82**.
- **Sổ:** distinct 220/223, occ 349/368, valid_rounds_p3 79. **Median chain:** n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, claimed P3' 82, gap 5. **Labellag (b) GIỮ 10; Lag5 (b) GIỮ 0.** Seq **307 MỚI** (tiềm năng — chưa ghi sổ; kiểm lại ở 267 nếu attempt hợp lệ có (c2)).
- **Boot lúc mở 267 (dự kiến): #241** (btime 1796824221 = 13:50:21Z giờ mới, boot_id fde9d008) — **chưa có apt replay, chưa có POSTBOOT_PASS**; T4-267 PHẢI kiểm postboot/replay trên #241 trước khi gate mở (gate0 sẽ fail tới khi T56 replay xong + T5/T56 viết cờ).
- **F mở chuyển sang 267:** F-264-T4-1 (mất log poll — sửa gốc: monitor-restart phải flush từng poll); F-266-T4-2 (trap EXIT exit=0 — sửa gốc: kiểm passesDone==20 trước khi ghi exit=0); F-266-T4-1/F-266-T9-1/F-266-P2-1 (chờ parent phán ở §14.2-266); F-146-T4-1 (tickCost — 2 attempt liên tiếp median 65,0 ms ở 266, cần theo dõi).
- **(q) parent-265 = 65** (neo cuối); (q) parent-266 chờ parent đóng đợt này.
- **DECODE-267:** cửa thật chờ P3-267 LIMITS §13.1 — KHÔNG dùng mốc dự kiến trong brief làm cửa quét (bài học (p)(14)-264).
- **W1-267:** T9 đã gate b2watch bằng W1-ACTIVE (kiểm chứng có hiệu lực 3/3 cửa ở 266) — tiếp tục đối chiếu marker-watch.log + b2-spikes.log; **gate-check NGAY TRƯỚC khi viết LIMITS/.done/paths** (bài học F-266-P2-1: cửa W1 có thể mở trong vài phút gom số/viết file).
- **Chuỗi 0-vi-phạm GIỮ 0** (đề xuất — parent phán ở §14.2-266).

## §15. Vận hành / bài học

1. **Chuẩn bị kit: chỉ xóa output, KHÔNG xóa script/data bằng glob rộng.** `rm -f` đã xóa nhầm 10 file `analyze-t4-*.py` + `b.json` → check-files FAIL 2 lần, poller dừng 2 lần, mất ~1 phút + 1 lần restart. Đã khôi phục từ round265-t4, verify rc=0. (Lỗi của T4.)
2. **Sửa giờ bằng sed: kiểm cả hai dạng `...Z` và `... UTC`.** sed `08:45:51Z`→`11:45:51Z` bỏ sót dạng `08:45:51 UTC` trong `PHASE_SPLIT_END_S=$(date -d...)` → poller i1 chạy với phase-split đã qua; đã sửa thành `11:45:51 UTC` trước khi monitor restart (poll #2 đã log đúng "BO QUA (khe tach-pha P2 — truoc 11:45:51Z)"). (Lỗi của T4.)
3. **Double monitor tái phát (265 ghi "KHÔNG tái phát" — SAI).** Monitor thứ hai pid 456790 xuất hiện không rõ nguồn gốc; T4 kill monitor gốc 452056, giữ 456790. Ở 267: kiểm pgrep monitor ngay sau khi start poller, kill thừa ngay (không để chạy song song).
4. **Kéo hạn cắt: 1 lần, có ghi chú, hạn cứng giữ nguyên.** Thủ tục 266 (kill TERM → chờ trap xong → sửa DEADLINE_S + chuỗi log + header + monitor END_S → restart với POLL_RESUME = poll cuối) hoạt động đúng; poller thoát 11 đúng ~14:20Z. Leftover: dòng thoát nhánh retry-wait vẫn mang chuỗi `14:00Z` (sed không khớp `HET HAN CHO GATE MO LAI 14:00Z`) — sửa chuỗi này ở 267 (dùng sed bao quát `GATE MO LAI 14:00Z` hoặc viết lại dòng thoát theo biến DEADLINE).
5. **Bằng chứng chỉ ở /tmp sẽ mất khi reboot.** Test F-264-T4-2 trong /tmp bị wipe ở #59; may là dòng thoát sống trong `poll-t4.log` (kit) cứu được việc kiểm chứng. Từ 267: mọi bằng chứng kiểm chứng thực thi phải ở trong kit, không chỉ /tmp.
6. **Trap EXIT ghi exit=0 cho attempt bị reboot giết (F-266-T4-2).** Sửa gốc ở 267: kiểm passesDone==20 trước khi ghi exit=0; run partial ghi exit=124/killed marker. Tạm thời: attempt bị reboot giết phải được dời khỏi ngân sách kèm NOTE.txt + bằng chứng (như đã làm cho attempt3-09416c60).
7. **Monitor-restart mất log poll (F-264-T4-1 tái phát).** i3 đệm LOG_BUF; các instance chạy tay (i4/i5/i6/i7) flush từng poll nên #60 không làm mất poll nào. Sửa gốc ở 267: monitor-restart cũng phải flush từng poll (hoặc checkpoint phase-gate chạy cả trong DECODE).
8. **RAM avail trên boot mới sau reboot rơi tự do rồi hồi chậm (426 → 803 → 505 MB) trong khi không process nào chiếm RSS lớn** (top RSS: hatch daemon 336 MB; còn lại < 15 MB) — nguyên nhân chưa rõ (có thể host-level/balloon); gate RAM≥1024 không mở được dù load thấp (0,10–0,92) và lock/blockers đều sạch. Ghi nhận quan sát, không suy ra nguyên nhân; T4-267 theo dõi lại trên #241.
9. **T9 gate b2watch hoạt động đúng cả 3 cửa W1 (81 poll bị chặn, 0 spike lọt)** — khác hẳn 265 (F-265-T9-2 TÍNH). Parent (o)-265 đã phán T9-266 PHẢI gate — đã làm và đã kiểm chứng.
10. **LIMITS viết trong W1 là vi phạm theo luật ghi (không theo tải).** P2 tự báo đúng (F-266-P2-1); T9 chưa tự báo W1-2 (F-266-T9-1 đề xuất). Bài học cho mọi luồng: gate-check NGAY TRƯỚC khi viết LIMITS/.done/paths (P2-266 §7.3).

## §16. Phạm vi đo (sửa sai (p)(7)-263)

- **Thời gian đo:** Yên #131 đo trên boot #240 (attempt1/2/3, 13:33:55Z–13:50:54Z giờ cũ); poller chạy 11:39:57Z–14:20:0xZ qua 3 boot (#239 → #240 → #241); quét DECODE/W1 chạy sau GO 12:30:44Z (quét DECODE 14:05–14:06Z; quét W1 14:06–14:07Z) và sau khi W1 đóng.
- **Boot lúc viết LIMITS:** #241 (btime 1796824221 = 13:50:21Z giờ mới, boot_id fde9d008 — kiểm trực tiếp trước khi viết). Không có reboot #61 tới lúc nộp (xác nhận bằng btime/boot_id không đổi trong các lần kiểm 14:0xZ–14:21Z).
- **File stage (batch phase9-round266-t4):** LIMITS này + `.done` (tạo SAU lần sửa LIMITS cuối) + paths file. Chỉ stage, KHÔNG push; không release/tag.
- **Kit:** `~/workspace/goals/capcut-clone-video-editor/hidden_files/round266-t4/` (poll-t4.log, chain-t4.log, scan-windows-266-out.txt, scan-windows-266-w1-out.txt, distinct-seq-ledger.json, reboot60-evidence/, marker-t4-attempt{1,2,3}-09416c60, analyze-t4-attempt{1,2}-09416c60-*.txt, poll-wait-t4-266.sh, monitor-266.sh).

---
*Batch stage / Tổng batch: đợt 266 T4 — 3 file text (LIMITS + .done + paths).*
