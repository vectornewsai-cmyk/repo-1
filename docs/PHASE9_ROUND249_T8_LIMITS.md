# PHASE9_ROUND249_T8_LIMITS.md — T8-249 (harness / O8 / probe)

**Đợt 249** (đợt thứ 57 thực chạy theo hướng mới — Editing Core).
Mở đợt: 08:35:51Z 07/12/2026 (15:35:51 +07). Hạn cứng: 11:35:51Z 07/12/2026.
**Nộp cờ lúc ~10:07Z — TRƯỚC mốc nộp sớm ~10:35Z** (harness xong 09:56:57Z
trên #208; reboot #208→#209 09:57:31Z chặn O8 — xem §3, §5.1).

Nguồn quyết: aggregate-248 bản parent **109.300 B / `a1ce72bd`**, 381 dòng,
13/37/37/34, §14.2 (j) ADOPTED (kiểm trực tiếp trên đĩa lúc mở đợt và lúc
đóng cờ — KHÔNG đổi). GAP lúc mở đợt: 1.892.483 B / `d4d7cb17` (§175);
T01-249 append §176 lúc 08:42Z → GAP hiện 1.912.569 B / `9fa56c74`
(3.244 dòng — T8 kiểm md5/size trực tiếp lúc đóng cờ).

## §1. Verdict — HARNESS 5/6 trên #208 (kẹt mới P4-lần2); O8 KHÔNG CHẠY (reboot); 1 vi phạm cửa tự báo

- **F-249-T8-1: HARNESS 5/6 trên boot #208** — chạy 09:28:53–09:56:57Z.
  ALL DONE 09:56:57Z; 5/6 exit=0; **webkit 86n2-hb128 exit=124
  (TIMEOUT 900 s) — KẸT MỚI tại P4-lần2** (xem §2, §2b). live_diags=2,
  phase-gate 20 kiểm / 0 hold / 0 mid-window, reports ok=true 5/6
  (webkit 86n2 ok=false), WATCHDOG-137 = 1 lần cháy (3 dòng log) + probe
  1+1 TIMEOUT 30 s.
- **F-249-T8-2: O8 KHÔNG CHẠY trên #208** — KHÔNG phải FAIL. (1) Harness
  5/6 → thay thế chuẩn F-245-T8-1 KHÔNG thỏa (cần 86n2=0); (2) KHÔNG có
  file POSTBOOT cho #208 (T56-249 đề xuất POSTBOOT #208 = FAIL, poll0/
  poll1 byte-identical 1.146 B / `d0533ed7`); (3) **reboot #208→#209
  09:57:31Z giết boot 34 s sau khi harness xong, TRƯỚC khi O8 khởi
  động** — o8-driver BOOT-CHECK nay sẽ FAIL (kỳ vọng 2f550321, hiện tại
  57e4b5f6). O8 chuỗi đề xuất: **GIỮ 3 (NOT RUN ≠ FAIL — tiền lệ 245/
  246)**. Parent quyết có chạy lại O8 trên #209 hay không (xem §3).
- **F-249-T8-3: REBOOT #207→#208 07:39:45Z — lần thứ 27 liên tiếp,
  TRƯỚC khi đợt mở 56m06s.** #207 sống **8.006 s**
  (1796629185 − 1796621179 = 2h13m26s). Reboot xóa /tmp fixture — T8
  setup lại từ đầu trên #208 (xem §5, §6).
- **F-249-T8-4: REBOOT #208→#209 09:57:31Z — lần thứ 28 liên tiếp,
  GIỮA ĐỢT, 34 s sau khi harness xong.** #208 sống **8.266 s**
  (1796637451 − 1796629185 = 2h17m46s; journal entry đầu 09:57:55Z =
  btime+24 s). Reboot xóa /tmp lần 2 trong đợt (stall dirs + planb
  logs + ram log bản /tmp MẤT — bằng chứng đã flush về smoke/ nên
  CÒN ĐỦ, xem §11). Waiter kiếp 1 chết cùng reboot (poll cuối
  09:57:20Z, 11 s trước reboot). T5-249 đã bổ sung §7 sau reboot và
  đóng cờ ~10:00Z — KHỚP thời điểm/lần reboot.
- **F-249-T8-5: 86n2 P1-phaseA (đợt 246) KHÔNG tái diễn tại P1 lần thứ
  3** — P1 PASS cả 2 engine trên #208 (webkit 09:34:50Z, chromium
  09:53:36Z). Chuỗi đề xuất §4 (caveat: pha webkit không hoàn thành
  do kẹt P4-lần2 — parent quyết 2 → 3 hay 2 → 0).
- **F-249-T8-6: Waiter kiếp 1 (pid 124955, 08:47:18Z) CHẾT CÙNG REBOOT
  #208→#209** — 71 poll, t4=0 postboot248=0 suốt. **Waiter kiếp 2
  (pid 5304, 10:01:02Z, deadline 10:35Z)** đã tạo lại cho boot #209 —
  kiểm đúng .done đợt 249 + POSTBOOT boot hiện tại (57e4b5f6); 5 poll
  đầu (10:01–10:05Z) t4=0. Xem §5.2.
- **F-249-T8-7: VI PHẠM CỬA TỰ BÁO — 1 lần ghi trong cửa DECODE S1.**
  File `smoke/selfcheck-postboot-249t8-boot2f550321.txt`, birth+mtime
  **08:46:09Z, 4,8 s sau khi marker S1 lên 08:46:05Z**. Gate-check
  PASS 08:46:05Z (marker lên 08:46:05.308Z — SAU lần kiểm thứ 2 của
  gate-check, TRƯỚC khi script selfcheck ghi file 08:46:09.779Z);
  T8 KHÔNG kiểm lại gate sát trước khi ghi. P3-249 (§13.1) quét độc
  lập: file này là 1 trong 6 file trong S1 — KHỚP. Xem §7.
- **F-249-T8-8: Nhãn log waiter lỗi thời (cosmetic).** Các dòng poll
  của waiter ghi `postboot248=0` (nhãn đợt 248 chưa đổi) — logic kiểm
  đúng boot hiện tại (BOOT_PREFIX từ /proc/sys/kernel/random/boot_id),
  chỉ sai nhãn hiển thị. Sửa ở setup đợt 250.
- **F-249-T8-9: #208 TRẦN → POSTBOOT FAIL (T56 đề xuất); harness chạy
  NHỜ debroot.** Selfcheck #208 08:46:09Z: lib 6/6 THIẾU, gst-inspect
  VẮNG, plugin dir 0, dpkg.log 2 dòng, cache 0, lists 5. WebKit chạy
  nhờ debroot (269 plugin GST + lib bundle trong webkit-2388) — replay
  đình trệ KHÔNG chặn harness/O8-gate-chuẩn (chỉ chặn POSTBOOT-file).
- **F-249-T8-10: Stale lock — 0 orphan mới.** Vite lock: ACQ 1.283 /
  REL 1.263 (chênh 20 — KHÔNG ĐỔI so với 1.275/1.255 lúc đóng 248;
  +8/+8: T8-249 6/6 + 2/2 luồng khác, tất cả khớp). T8-249: 6 ACQ /
  6 REL — 6/6 cặp đã release (hold 134/143/902/61/132/233 s — 902 s
  là pha webkit 86n2 giữ lock tới timeout 900 s).
  **STALE GIỮ 20** (neo vào đợt 20 theo (g)-248).
- **F-249-T8-11: Harness chạy khi chưa có GATE-MET.** Harness + O8
  (chưa chạy) trên #208 mà không đợi waiter đạt gate (tiền lệ
  F-246-T8-9 / F-247-T8-11 / F-248-T8-9; gate postboot không thể đạt
  trong đợt vì T56 đề xuất POSTBOOT #208 = FAIL — verdict thuộc
  parent). Ghi nhận để parent quyết, không tự coi là vi phạm quy
  trình.
- **F-249-T8-12: Replay #208 ĐÌNH TRỆ (ghi nhận theo T56/T5-249).**
  dpkg.log đóng băng 2 dòng từ 07:40:33Z (boot+48 s); watcher T56
  STALL-OBSERVED 08:44:02Z (boot_age 3.857 s, frozen 3.809 s);
  MONITOR-ONLY, KHÔNG repair — T56/T5-249 xử lý tay. Không ảnh hưởng
  harness/O8-chuẩn của T8 (debroot).
- **Verdict đề xuất: CHẤP NHẬN CÓ GHI NHẬN** (harness 5/6 với kẹt mới
  đã chẩn đoán đầy đủ; O8 không chạy do reboot — không phải lỗi T8;
  1 vi phạm cửa tự báo F-249-T8-7; waiter đã tạo lại kiếp 2).
  **KHÔNG PUSH.**

## §2. Harness 5/6 trên #208 (09:28:53–09:56:57Z)

| Case | Engine | Kết quả | Ghi chú |
|------|--------|---------|---------|
| 84l10 | WebKit | PASS | W1 +1/+1/+1 (0→1, 1→2, 2→3; playheads 1.233/3.1/1.167); W2 finalPlayhead 30, reachedEnd=true, Δ=0; E4 ok, restartAtEnd=4, finalCt=4, errors=[] |
| 84l10 | Chromium | PASS | W1 +1/+2/+2 (0→1; 2→4, 4→6 — "bắn lặp" artifact như 243/244/245/247/248); W2 30.0, Δ=0; E4 restartAtEnd=6, finalCt=4, errors=[] |
| 85m4 | WebKit | PASS | P1 PASS; P2 PASS reset 718 ms; P3 PASS; P4 ×3 ok (+1 mỗi lần); P5 CÓ-RESTART (+2 ended-at-duration tự nhiên ở ct=30, longest frozen 4 mẫu ~0,8 s) |
| 85m4 | Chromium | PASS | P1 PASS; P2 PASS reset 523 ms; P3 PASS; P4 ×3 ok (+1/+2/+2); P5 PASS, 0 mẫu, extra=0 |
| 86n2 | WebKit | **FAIL — exit=124** | P1 PASS; P2 PASS reset 857 ms; P3 PASS; P4-lần1 PASS (+1, sync 17,8 s); **P4-lần2: sync 4,5 s (09:36:00Z) rồi evaluate TREO** — WATCHDOG-137 09:37:00Z + probe 1+1 TIMEOUT 30 s 09:37:30Z; im lặng tới 09:49:04Z "Target closed"; KẾT QUẢ: CÓ FAIL (xem §2b) |
| 86n2 | Chromium | PASS | P1 PASS; P2 PASS reset 566 ms; P3 PASS; P4 ×3 ok (+1 mỗi lần); P5 PASS 0 mẫu; P6 KHÔNG-KẸT, landed=null |

Tổng hợp: ALL DONE 09:56:57Z, 5/6 exit=0, live_diags=2 (cả 2 ở
webkit 86n2), phase-gate 20 kiểm / 0 hold / 0 mid-window, reports
ok=true 5/6 (webkit 86n2 ok=false, finishedAt 09:49:04.874Z),
WATCHDOG-137 = 1 lần cháy (3 dòng log trong run-webkit-86n2-hb128.log),
LIVE-DIAG 0 ở 5 case còn lại, không có thư mục stall ngoài 3 thư mục
của webkit 86n2. RAM sampler n=57, balloon min 1.905.120 / max
4.460.560 (69,2% trần) / mean 2.982.607 kB; avail min 714 MB
(09:54:56Z), max 2.922 MB; pinned=0. (Một sampler duy nhất cho cả 2
engine vì run-webkit-249t8.sh chạy nối tiếp 6 pha trong một driver —
như 247/248.)

### §2b. Kẹt mới webkit 86n2 P4-lần2 — đề xuất kẹt #32 (lớp mù)

- **Dòng thời gian (giờ Z, log run-webkit-86n2-hb128.log):**
  09:34:04 acquire; 09:34:06 vite dev sẵn sàng (port 5490);
  09:34:27 P1 sync 1,1 s → P1 PASS 09:34:50Z; P2 PASS 09:35:07Z
  (reset 857 ms); P3 PASS 09:35:32Z; P4-lần1 sync 17,8 s → PASS
  09:35:54Z (+1, hạ-cánh-về-target=true, ct=1,2); **P4-lần2 sync
  4,5 s 09:36:00.417Z (playhead=4.433, ct=4.434) — rồi evaluate
  TREO**; 09:37:00.893Z WATCHDOG-137 (evaluate im lặng >60 s tại
  runEngine:566); 09:37:01.006Z diag script xong; 09:37:30.901Z
  probe 1+1 TIMEOUT 30 s (kênh evaluate kẹt cứng / page JS chết);
  **im lặng hoàn toàn 09:37:30Z → 09:49:04.873Z** ("page.evaluate:
  Target page, context or browser has been closed"); KẾT QUẢ: CÓ
  FAIL 09:49:04.875Z; driver timeout 900 s kill 09:49:06Z → exit 124.
- **Bằng chứng renderer SỐNG nhưng không đáp ứng (không phải crash):**
  diag live #1 09:39:38Z (stall-freshcontent-...-1796636378):
  WebKitWebProces pid 147786 RSS 259.632 kB×10³ (259 MB), MiniBrowser
  pid 147714 RSS 182.588 kB×10³ — CÒN SỐNG; vite HTTP 200 (0,013 s);
  load 1,84/3,22/2,92. Diag live #2 09:43:41Z
  (stall-freshcontent-...-1796636621): WebKitWebProces RSS 262.172
  kB×10³, MiniBrowser RSS 182.260 kB×10³ — VẪN SỐNG; vite HTTP 200
  (0,011 s); free avail 1.964 MB. Diag timeout 09:49:06Z
  (stall-...-timeout124-1796636946): KHÔNG còn WebKitWebProces/
  MiniBrowser trong top-RSS (chết theo driver bị kill); vite HTTP 000
  (curl exit 7 — vite dev 5490 chết cùng driver).
- **Phân lớp:** kẹt MÙ (không có dòng HB128 nào trong lúc kẹt — HB128
  cuối là P4-lần1 @09:35:48Z; V5 wallclock-silence ≥120 s sẽ bắt live
  ở ~09:38:00Z nếu áp dụng). Khác kẹt P1-phaseA đợt 246 (P1 chết ngay
  từ đầu, phases={}): đợt này **P1–P3 + P4-lần1 đều PASS**; kẹt nằm
  SAU sync P4-lần2, trong evaluate runEngine:566. Khác kẹt #31
  (198-ket-84l10, lớp mù): khác case (86n2 vs 84l10) và khác pha
  (P4-lần2 vs P6-wait). **Đề xuất: kẹt mới #32** (parent quyết số).
- **Ảnh hưởng chuỗi (§4):** kẹt cộng dồn 44 → 45; 86n2-P1 sạch và #39
  có caveat (xem §4 — P1 không tái diễn nhưng pha webkit không hoàn
  thành; kẹt nằm TRONG pha P4).

## §3. O8 — KHÔNG CHẠY trên #208 (F-249-T8-2)

- Gate O8-GATE (chuẩn F-245-T8-1, KHÔNG tự áp nhánh mở rộng
  F-243-T8-1b — theo brief): cần (a) file POSTBOOT cho boot hiện tại
  HOẶC (b) harness 6/6 trên chính boot này (ALL DONE + selfcheck file
  tồn tại) VÀ gst_so ≥ 200.
- (a) KHÔNG: không có file POSTBOOT_PASS* nào chứa 2f550321 trong 17
  thư mục driver (kiểm bằng test-o8gate-glob 08:45:49Z + đối chiếu
  T56-249: poll0/poll1 FAIL, không có file PASS cho #208).
- (b) KHÔNG: harness 5/6 (webkit 86n2=124) — chuỗi
  "webkit: 84l10=0 85m4=0 86n2=0 ; chromium: ..." KHÔNG khớp.
- **Reboot #208→#209 09:57:31Z** (lần 28) giết boot TRƯỚC khi o8-driver
  khởi động — O8 chưa hề launch (không có o8-249t8.log nào được tạo
  ngoài bản rỗng đã truncate lúc setup; không có JSON O8 nào; extract
  xác nhận "KHONG CO O8 DONE"). o8-driver BOOT-CHECK hiện tại sẽ FAIL
  (kỳ vọng 2f550321, hiện tại 57e4b5f6) — T8 KHÔNG chạy driver chỉ để
  lấy dòng BOOT-MISMATCH (không thêm bằng chứng gì ngoài btime đã
  xác minh).
- **Probe S1: KHÔNG CHẠY** (chỉ chạy khi attempt1 FAIL — attempt1 chưa
  từng chạy). **O8 chuỗi đề xuất: GIỮ 3 (NOT RUN ≠ FAIL).**
- **Đề xuất cho parent:** chạy lại O8 trên #209 trong đợt 250 (cùng
  harness 6/6 trên #209 nếu parent muốn chuỗi O8 tiếp tục), HOẶC giữ
  O8 = 3 và ghi NOT RUN do reboot. T8-249 KHÔNG tự chạy lại trên #209
  (brief giao #208; đổi boot giữa đợt là quyết của parent/T10).

## §4. Chuỗi kẹt — đề xuất (parent quyết ở §14.2-249)

Nền vào đợt (theo §14.2-248 ADOPTED): #36 = 3, #38 = 12, #39 = 5,
#35 = 25, 84l10 sạch = 3, 86n2-P1 sạch = 2, E4 = 20, kẹt cộng dồn = 44,
O8 = 3.

| Chuỗi | Vào đợt | Đề xuất sau đợt | Căn cứ |
|-------|---------|-----------------|--------|
| #36 | 3 | **4** | W2 PASS cả 2 engine — không tái diễn |
| #38 | 12 | **13** | W1 ×3 + W2 + E4 PASS cả 2 engine |
| #39 | 5 | **6** | P4-lần1 sync + PASS trên webkit; P4 ×3 + P5 + P6 PASS trên chromium — xem caveat dưới |
| #35 | 25 | **26** | P3 PASS cả 2 engine + P4 ×3 + P5 (webkit +2 ended-at-duration tự nhiên, không phải kẹt live — tiền lệ 246) |
| 84l10 sạch | 3 | **4** | 84l10 PASS cả 2 engine |
| 86n2-P1 sạch | 2 | **3** | P1 PASS cả 2 engine — kẹt phaseA đợt 246 không tái diễn tại P1 lần 3 — xem caveat dưới |
| E4 | 20 | **GIỮ 20** | E4 ok cả 2 engine (webkit restartAtEnd=4, chromium restartAtEnd=6; theo mẫu 243/244/245/246/247/248) |
| Kẹt cộng dồn | 44 | **45** | 1 kẹt live mới (webkit 86n2 P4-lần2 — kẹt #32 đề xuất) |
| O8 | 3 | **GIỮ 3** | O8 KHÔNG CHẠY (NOT RUN ≠ FAIL — tiền lệ 245/246) |

**Caveat #39 (parent quyết):** kẹt mới nằm TRONG pha P4 trên webkit
(sau sync P4-lần2) — đọc nghiêm thì là tái diễn stall P4 → #39 về 0.
T8 đề xuất 5 → 6 vì: (i) P4-lần1 đã sync + PASS trên webkit (không
phải sync treo như stall #39 gốc); (ii) kẹt là evaluate treo SAU
sync, không phải waitForPlaySync treo; (iii) tiền lệ 246: engine
không hoàn thành pha thì "không tính", phán theo engine hoàn thành
(chromium P4 ×3 + P5 + P6 sạch). Parent chọn 6 hay 0.

**Caveat 86n2-P1 sạch (parent quyết):** tiêu chí đứng là "P1 PASS +
pha hoàn thành". Pha webkit KHÔNG hoàn thành (chết ở P4-lần2,
exit 124) — đọc nghiêm thì chuỗi 2 → 0 (ĐỨT). T8 đề xuất 2 → 3 vì
P1 đã quan sát đầy đủ và PASS cả 2 engine (kẹt phaseA 246 không tái
diễn tại P1); kẹt P4 đã đếm riêng ở kẹt cộng dồn + #39. Parent chọn
3 hay 0.

## §5. Boot / POSTBOOT / reboot / waiter

### §5.1. Boot + reboot (F-249-T8-3, F-249-T8-4)

- **Boot #207** (btime 1796621179 = 05:26:19Z 07/12): chết 07:39:45Z ở
  boot+2h13m26s. **#207 sống 8.006 s** (1796629185 − 1796621179).
  T2/T5/T56/T01-249 đều đồng thuận 8.006 s. POSTBOOT #207 = PASS
  (ĐÃ FINAL ở (g)-248).
- **Reboot #207→#208 07:39:45Z — lần thứ 27 liên tiếp, TRƯỚC khi đợt
  mở 56m06s.** Runtime restart wipe /tmp (fixtures harness mất — T8
  rebuild lại từ đầu, md5 khớp đợt 125, xem §6).
- **Boot #208:** boot_id `2f550321-ce94-4ef7-8f3d-235fe862b5a3`,
  btime 1796629185 = 07:39:45Z. /proc/1 start khớp btime (T56-249
  đồng thuận).
- **Reboot #208→#209 09:57:31Z — lần thứ 28 liên tiếp, GIỮA ĐỢT.**
  #208 sống 8.266 s. Harness xong 09:56:57Z (34 s trước reboot);
  waiter kiếp 1 poll cuối 09:57:20Z (11 s trước reboot); journal
  entry đầu 09:57:55Z (btime+24 s). Boot #209: boot_id
  `57e4b5f6-f22d-460b-bbed-e8e319ff3079`, btime 1796637451 =
  09:57:31Z (uptime 2 phút lúc 09:59:33Z). T5-249 đã xác nhận độc lập
  (bổ sung §7, đóng cờ ~10:00Z) — KHỚP.
- **F-249-T8-9: #208 trần → provisioned KHÔNG BAO GIỜ.** Selfcheck
  #208 lúc 08:46:09Z = trần (lib 6/6 THIẾU, gst-inspect VẮNG, plugin
  dir 0, libgst\* 0, dpkg.log 2 dòng, cache 0, lists 5 — KHỚP số
  T01-249 08:40:59Z + T56-249 poll0/poll1). **T56-249 đề xuất
  POSTBOOT #208 = FAIL** (poll0 08:44:15Z + poll1 08:45:07Z chính
  thức byte-identical FAIL 1.146 B / `d0533ed7`; chữ ký lỗi giống
  #196). **KHÔNG có file POSTBOOT cho #208** (verdict thuộc parent;
  watcher MONITOR-ONLY — F-247-T56-13). Parent quyết ở §14.2-249.
  Replay #208 đình trệ: dpkg.log đóng băng từ 07:40:33Z (boot+48 s)
  — xem F-249-T8-12.

### §5.2. Waiter (F-249-T8-6)

- **Kiếp 1 (pid 124955, 08:47:18Z) CHẾT CÙNG REBOOT #208→#209.**
  71 poll (08:47:18–09:57:20Z), t4=0 postboot248=0 suốt (T4-249 chưa
  nộp cờ; không có file POSTBOOT cho #208). Log gộp trong
  smoke/wait-gate-249t8.log (flush khi marker vắng — 0 lần ghi trong
  cửa DECODE theo thiết kế buffer).
- **Kiếp 2 (pid 5304, 10:01:02Z, deadline 10:35Z = epoch 1796639700)**
  tạo lại cho boot #209 — kiểm đúng .done đợt 249
  (`round249-t4/.done` / `PHASE9_ROUND249_T4_LIMITS.md.done` / docs —
  KHÔNG nhầm đợt 248, bài học F-248-T8-7) + POSTBOOT boot hiện tại
  (prefix 57e4b5f6). 5 poll đầu (10:01:02–10:05:02Z) t4=0
  postboot248=0 (nhãn `postboot248` lỗi thời — xem F-249-T8-8).
  Deadline 10:35Z chưa tới lúc T8 đóng cờ (~10:07Z). Dự kiến GATE NOT
  MET (cần cả t4=1 VÀ pb=1; pb=1 cần file POSTBOOT_PASS* chứa 57e4b5f6
  — không tồn tại) — T10/parent xác nhận lúc đóng.
- **F-249-T8-11: Harness chạy khi chưa có GATE-MET** (xem §1).

## §6. Test suite + setup (đợt 249)

- **Setup trên #208 (08:39–08:46Z, gate CLEAR):** copy round248-t8 →
  round249-t8 (37/37 entry — lần copy đầu thiếu 15 entry do lỗi cp-a
  không rõ nguyên nhân, đã copy bổ sung + diff khớp; xem §6 ghi chú);
  đổi nhãn 248→249 (tên script + nội dung; boot #207→#208, btime
  1796621179→1796629185, boot_id e6adf81d→2f550321); sửa danh sách thư
  mục driver o8-driver: thêm round249-t56/t5 VÀ GIỮ round248-t56/t5 +
  round247-t56/t5 + round246-t56/t5 (cùng lớp lỗi F-245-T8-16 — không
  được làm rớt round cũ; lần sed đầu suýt làm rớt round248-t56/t5 do
  blanket sed đã đổi nhãn trước — đã phát hiện + sửa lại, glob nay đủ
  17 thư mục, test-o8gate-glob xác nhận); sửa nhãn T8-248→T8-249 +
  /tmp/t8-248-run→/tmp/t8-249-run; deadline waiter mặc định 05:00 →
  10:35; xóa outputs chạy 248 cũ trong smoke/ + o8 JSONs +
  chrome-userdata + nội dung scratch (giữ script); truncate o8 +
  phase-gate log về 0 B.
- **Test suite trên #208 (tất cả PASS):** bootcheck 15/15,
  waiter-glob 18/18 (boot test=2f550321), fail-loud 29/29,
  o8gate-glob 5/5 (thư mục driver giờ 17 — 15 cũ + round249-t56/t5).
  Selfcheck #208 lúc 08:46:09Z: lib 0/6, gst-inspect VẮNG, plugin
  dir 0 .so, libgst\* 0, dpkg.log 2, cache 0, lists 5 — TRẦN (xem
  §5.1). Fixture rebuild 09:27:18Z (sau D1 đóng), md5 khớp đợt 125
  (hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549`).
  Replay pre-check 4/4 ĐẠT (chạy lại 09:27:28–09:28:21Z sau khi D1
  đóng — xem §7): replay-1c C5.1 ĐẠT (RUNSPAN kẹt-164 TRIGGER @125 s,
  0 FP log sạch); replay-f-fix V2+V4 15/15 kẹt, FP 0; replay-wallclock
  V5 ĐẠT (77 log khớp hết); planb-b2-offline 8/8 (5 TRIGGER + 3 OK).
  MD5 lúc đóng cờ: preview.tsx `b4264010` (**ĐỔI so với 248
  `026738ce`** — P1/P2-249 sửa 09:27:42Z, sau D1 đóng; dist bundle
  `index-7ohiJXov.js` 1.796.996 B md5 `deb42152…` byte-identical với
  248, build 08:42Z); 8 file còn lại không đổi (media.ts `ac89aeb2`,
  vite.config.ts `ee80d093`, clicktests
  `16e5e957`/`3fb2548b`/`628088bd`/`de925614`/`4994b4fc`/`c8acd72e`).
- **F-249-T8-8 (= fix planb, giữ từ 248):** `planb-b2-offline-249t8.py`
  ghi 8 log tổng hợp vào `/tmp/t8-249-run/planb-b2/planb-b2-*.log`
  (không chạm thư mục làm việc). Kiểm chứng đợt này: 8 file đều nằm
  trên /tmp, 0 file planb-b2-*.log mới trong round249-t8. (8 file
  /tmp đã MẤT theo reboot #208→#209 09:57:31Z — kết quả 8/8 còn trong
  smoke/planb-b2-offline-249t8.out.)
- **Ghi chú copy:** lần `cp -a` đầu (08:39Z) chỉ copy 22/37 entry
  (thiếu wait-gate/test-*.sh, o8-chromium, o8-probe, scratch dirs,
  3 log) — không rõ nguyên nhân (exit 0, chỉ báo lỗi preserve
  ownership như mọi đợt); phát hiện khi diff -rq, copy bổ sung +
  diff khớp 37/37. Bài học: sau cp-a luôn diff -rq ngay, đừng tin
  exit code.

## §7. Cửa W1 / DECODE + nhật ký gate (F-249-T8-7)

### §7.1. Cửa trong đợt (theo chủ cửa P3 §13.1 + T56-249)

- **DECODE — 2 cửa marker (P3):** S1 smoke 08:46:05–08:49:07Z;
  D1 driver 08:49:12–09:25:50Z; khe G1 08:49:07–08:49:12Z (5 s,
  0 cửa — T8 không ghi gì trong khe này). T8 **1 lần ghi trong S1**
  (F-249-T8-7 — selfcheck file 08:46:09Z); **0 lần ghi trong D1**.
  P3 quét độc lập (birth-time + mtime): 7 sự kiện file trong 2 cửa
  (T8×1, P2×1, T56×4, T2×1) — **T8 chỉ có 1 file này**. Repo-1:
  0 file trong các cửa (P3 xác nhận).
- **W1 — chưa xác định được toàn đợt lúc T8 đóng cờ.** T4-249 chưa
  nộp cờ (~10:07Z); T56-249 (đóng trước reboot) ghi 0 cửa W1 quan
  sát được; P3-249 ghi "KHÔNG CÓ cửa nào P3 gặp". T8 không quan sát
  thấy marker W1 nào tại bất kỳ lần kiểm gate nào của mình (18 lần
  kiểm gate-check + 20 lần phase-gate trong harness, xem §7.2).
  **T8 tự báo 0 vi phạm W1** — phán cuối thuộc chủ cửa T4-249/T10
  (nếu T4 mở cửa W1 sau 10:07Z mà T8 không quan sát được, T4 sẽ ghi
  nhận).
- **Chuỗi vào đợt:** DECODE 81 (parent (h)-248); W1 0-vi-phạm = 0
  (đã 0 từ (i)-247 — GIỮ 0 sau F-247-T8-2). Parent quyết chuỗi sau
  đợt 249 (T56 đề xuất DECODE 81 → 82 với F-249-T56-1; T8 đề xuất
  thêm F-249-T8-7 — xem §8).

### §7.2. Nhật ký gate-check của T8 (ghi trước MỌI lần ghi có kiểm)

| Thời gian (Z) | Kết quả | Ghi chú |
|---|---|---|
| 08:39:49 | PASS | setup-249 (copy round248-t8) |
| 08:40:23 | PASS | relabel-249 (sed đổi nhãn) |
| 08:41:32 | PASS | cleanup-249 (dọn outputs 248) |
| 08:41:47 | PASS | truncate-logs-249 (o8 + phase-gate về 0 B) |
| 08:42:02 | PASS | test-bootcheck-249 |
| 08:43:22 | PASS | test-waiterglob-249 |
| 08:45:34 | PASS | test-failloud-249 |
| 08:45:48 | PASS | test-o8gate-249 |
| 08:46:05 | PASS | selfcheck-249 — **marker S1 lên 08:46:05.308Z, SAU lần kiểm thứ 2; file selfcheck ghi 08:46:09.779Z — TRONG S1 (F-249-T8-7)** |
| 08:46:48 | **FAIL lan1** | rebuild-249 — DECODE S1 đang mở (marker lên 08:46:05Z); T8 KHÔNG ghi gì, 0 lần ghi từ lần kiểm này — **chặn đúng** |
| 09:26:45 | PASS | rebuild-249 (sau khi D1 đóng 09:25:50Z) |
| 09:27:28 | PASS | replay-1c-249 |
| 09:27:39 | PASS | replay-ffix-249 |
| 09:27:48 | PASS | replay-wall-249 |
| 09:28:16 | PASS | planb-249 |
| 09:28:50 | PASS | harness-webkit-249 (driver 6 pha, phase-gate riêng từng pha — 20 kiểm / 0 hold / 0 mid-window) |
| 10:00:58 | PASS | waiter-k2-249 (trên boot #209, sau reboot) |
| 10:01:17 | PASS | extract-249 |
| 10:05:57 | PASS | write-limits-249 (lần ghi này) |

Tổng: 18 lần kiểm (17 PASS + 1 FAIL chặn đúng, 0 lần ghi từ lần
FAIL). **Ngoại lệ duy nhất: lần kiểm 08:46:05Z PASS nhưng lần ghi
sau đó (selfcheck, 08:46:09Z) rơi vào S1** — khoảng ~4 s giữa lần
kiểm và lần ghi do exec round-trip; marker lên trong khoảng đó.
Bài học: gate-check và lần ghi PHẢI nằm trong cùng một exec (chuỗi
`&&`) khi marker có thể lên bất cứ lúc nào — kiểm riêng rồi ghi ở
exec sau là race. Không có lần ghi nào khác của T8 mà không có
gate-check sát trước.

### §7.3. Khoảng trống quy trình (không phải vi phạm — không có cửa nào mở)

- **Waiter kiếp 1 launch 08:47:18Z (trong S1):** stdout redirect về
  `/tmp/t8-249-run/waiter-249t8.stdout` (tạo file /tmp trong cửa) —
  /tmp NGOÀI phạm vi quét DECODE của P3 (cùng lệ planb-b2
  F-248-T8-8); log chính của waiter chỉ flush ra file khi marker
  vắng (thiết kế buffer — bằng chứng: file log sinh 09:26:19Z, sau
  D1 đóng). Không tính là vi phạm; ghi rõ để parent khỏi nhầm.

## §8. Danh sách F-249-T8-* (đầy đủ)

- **F-249-T8-1:** Harness 5/6 trên #208 (webkit 86n2 exit=124, kẹt
  mới P4-lần2 — kẹt #32 đề xuất, lớp mù).
- **F-249-T8-2:** O8 KHÔNG CHẠY trên #208 (harness 5/6 + không có
  file POSTBOOT + reboot 09:57:31Z; chuỗi GIỮ 3).
- **F-249-T8-3:** Reboot #207→#208 lần thứ 27, TRƯỚC đợt 56m06s;
  #207 sống 8.006 s; /tmp fixture bị wipe, setup lại.
- **F-249-T8-4:** Reboot #208→#209 lần thứ 28, GIỮA ĐỢT 09:57:31Z;
  #208 sống 8.266 s; waiter kiếp 1 chết; /tmp wipe lần 2.
- **F-249-T8-5:** 86n2 P1-phaseA không tái diễn tại P1 lần 3; chuỗi §4
  (caveat pha webkit không hoàn thành).
- **F-249-T8-6:** Waiter kiếp 1 chết cùng reboot; kiếp 2 pid 5304
  (10:01:02Z, deadline 10:35Z, boot #209).
- **F-249-T8-7:** VI PHẠM DECODE tự báo — 1 file trong S1 (selfcheck
  08:46:09Z, race ~4 s sau gate PASS).
- **F-249-T8-8:** Nhãn log waiter `postboot248` lỗi thời (cosmetic).
- **F-249-T8-9:** #208 trần → POSTBOOT FAIL (T56 đề xuất); harness
  chạy nhờ debroot.
- **F-249-T8-10:** Stale lock — T8 6/6 released, 0 orphan mới;
  STALE GIỮ 20.
- **F-249-T8-11:** Harness chạy khi chưa có GATE-MET (tiền lệ
  F-246-T8-9/F-247-T8-11/F-248-T8-9).
- **F-249-T8-12:** Replay #208 đình trệ (ghi nhận theo T56/T5-249).

## §9. Đối chiếu chéo (đọc trực tiếp trên đĩa — 7/12 luồng đã nộp cờ lúc T8 đóng)

- **P3-249** (49.768 B / `8b58e87a`, nộp ~09:3xZ): guard (A) cơ chế
  ĐẠT lần 12; DECODE §13.1: S1 08:46:05–08:49:07Z + D1
  08:49:12–09:25:50Z + G1 5 s — **KHỚP T8**; quét 7 sự kiện file
  trong 2 cửa (T8×1, P2×1, T56×4, T2×1), **T8 chỉ 1 file
  (selfcheck 08:46:09Z)** — **KHỚP F-249-T8-7**; P3 0 vi phạm tự
  thân; repo-1: 0 file trong cửa; sampler v2 KHÔNG CHẠY (đợt thứ 2
  liên tiếp); RMS=0 sạch cả 6 pass; N11b +1 điểm.
- **P4-249** (nộp trước T8): harness N2a lần 51: **55/56 ×3, chỉ N2a
  rớt (GIỮ CHƯA)** — số bit-identical 3 run; 3 run 08:41–08:44Z trên
  #208, trước cửa DECODE S1 08:46:05Z. P4 chạy trước T8 — không quan
  sát kẹt webkit 86n2 P4-lần2 của T8 (driver khác, chạy khác giờ).
- **T56-249** (26.557 B / `46cb9ae0`): **POSTBOOT #208 = FAIL (ĐỀ
  XUẤT)** — poll0 08:44:15Z + poll1 08:45:07Z byte-identical FAIL
  1.146 B / `d0533ed7` — **KHỚP selfcheck T8 + T01-249**; reboot lần
  27; #207 sống 8.006 s — **KHỚP T8**; DECODE S1/D1 — **KHỚP T8**;
  watcher-249 pid 81082 (chết cùng reboot #208→#209 — T56 viết
  trước reboot; T8 ghi nhận cái chết ở §5.2); STALE **20 → 20
  (GIỮ)** — **KHỚP F-249-T8-10** (ACQ 1.277/REL 1.257 lúc T56 chốt
  08:47Z; nay 1.283/1.263, chênh vẫn 20); prune 118: 1 ứng viên, 1
  xóa, queue 61 → 60, tồn đọng GIỮ 35; **F-249-T56-1 tự báo: 5 lần
  ghi trong S1** (08:48:47Z) → DECODE 81 → 82 nếu parent chấp nhận;
  0 cửa W1 quan sát được tới lúc đóng cờ.
- **T5-249** (nộp ~09:29Z, bổ sung §7 sau reboot, đóng ~10:00Z):
  Replay **#207 = FULL (ĐỀ XUẤT)**; pin-cuối **#207 = KHÔNG GHIM
  (ĐỀ XUẤT)**; **E-247 KHÔNG có lần ghìm mới — tổng GIỮ 10**; Fold
  GIỮ #17 (lần kiểm 35); B2 #58 = 392; **reboot #208→#209 09:57:31Z
  lần 28 — KHỚP T8**; T5 tự báo 0 vi phạm DECODE/W1 (gate chặn đúng
  1 lần viết 08:46:43Z trong S1).
- **T7-249** (nộp trước T8): CA #80 KHÔNG TÍNH (parent đã phán
  §14.2-248); **CA #81 = run 22eb6192 CHƯA PHÁN** (đang chạy);
  **OUTAGE KHÔNG MỚI** (gap max 1.799,970 s); F-218 32 → 33;
  (c2) 10 → 11; chuỗi 12 → 13.
- **T01-249** (32.976 B): survey #208 (T56 trích: selfcheck
  08:40:59Z lib 0/6, dpkg 2 dòng md5 `108bac3c`, cache 0, lists 5 —
  **KHỚP T8**); GAP §176 append 08:42Z (1.912.569 B / `9fa56c74` —
  **KHỚP T8**); Marker 137 → 138 (chỉ +#208) — T01 + T56 đồng thuận.
- **T2-249** (nộp trước T8): run 1 blind ABORTED trong D1 (exit 2,
  gate abort — không phải vi phạm; stdout chỉ giữ trong bộ nhớ);
  run 2 chạy lại sau cửa đóng; (m) #56 attempt 88; B1-249 =
  2026-12-07T08:45:48Z. P3 ghi 1 sự kiện mtime của T2 trong D1
  (blind249-gen.log 09:04:46Z) — T10/parent phán (T2 §10).
- Chưa nộp lúc T8 đóng cờ: P1, P2, T4, T9, T10 (closer). T9-249 chỉ
  có DRAFT-LIMITS (theo T5-249).

## §10. Nguồn gốc (provenance)

- Aggregate-248 bản parent thật kiểm trực tiếp trên đĩa lúc mở đợt
  và lúc đóng cờ: docs/PHASE9_ROUND248_LIMITS.md = 109.300 B /
  `a1ce72bd`, 381 dòng, mtime không đổi. GAP lúc mở đợt 1.892.483 B /
  `d4d7cb17` (§175); sau append §176 của T01-249: 1.912.569 B /
  `9fa56c74` (kiểm lại lúc đóng cờ — khớp T5/T01).
- T8-249 KHÔNG viết gì vào aggregate, GAP, MEMORY.md, HEARTBEAT.md,
  hay build-loop-log (thuộc parent/T10).
- T8 không quan sát thấy §14.2 điền sẵn hay kit mạo danh nào trong
  phạm vi công việc của mình; mọi số đối chiếu §9 đều đọc trực tiếp
  trên đĩa từ LIMITS của các luồng khác.

## §11. Trạng thái nộp + bằng chứng

- **Nộp 3 cờ:** (1) docs/PHASE9_ROUND249_T8_LIMITS.md (file này);
  (2) docs/PHASE9_ROUND249_T8_LIMITS.md.done (0 B); (3) paths file
  ~/workspace/repo-1-push/paths-loop/phase9-round249-t8.txt
  (NUL-delimited, trailing NUL).
- **Paths file:** liệt kê LIMITS + .done (trong repo-1/docs/).
  **Theo lệ r228 (đợt 246/247/248): các đường dẫn ngoài repo-1
  (hidden_files/round249-t8/\*) tính vào entries nhưng LOẠI KHỎI
  counts paths/new** — script làm việc round249-t8 (23 script:
  22 \*-249t8.sh/.py/.mjs + eperm-retry.mjs) liệt kê ở đây, không đưa
  vào paths file.
  **KHÔNG đưa binary vào batch.**
- **Bằng chứng trên đĩa:**
  - Working dir: ~/workspace/goals/capcut-clone-video-editor/
    hidden_files/round249-t8/ (script \*-249t8.sh/.py/.mjs; smoke/ log
    + báo cáo; scratch l10/m4/n2; stall dirs 3× trong smoke/)
  - smoke/extract-249t8.out (RC=0; chạy cuối 10:01:17Z — harness 5/6,
    O8 không chạy, waiter 72 poll lúc đó, RAM n=57)
  - smoke/run-webkit-summary.txt (ALL DONE 09:56:57Z, webkit 86n2=124)
  - smoke/attempt1/run-*.log (6 log phase; WATCHDOG-137 ×3 dòng trong
    run-webkit-86n2-hb128.log)
  - smoke/stall-freshcontent-webkit-86n2-hb128-1796636378/ (diag live
    09:39:38Z — WebKitWebProces còn sống) +
    smoke/stall-freshcontent-webkit-86n2-hb128-1796636621/ (diag live
    09:43:41Z) + smoke/stall-webkit-86n2-hb128-timeout124-1796636946/
    (diag timeout 09:49:06Z — webkit đã chết theo driver)
  - smoke/selfcheck-postboot-249t8-boot2f550321.txt (#208 TRẦN,
    08:46:09Z — file vi phạm F-249-T8-7)
  - smoke/replay-\*.out + planb-b2-offline-249t8.out,
    smoke/wait-gate-249t8.log (2 kiếp waiter: 71 poll kiếp 1 + 8 poll
    kiếp 2 lúc đóng cờ 10:08Z; tổng 79)
  - smoke/ram-249t8-webkit.log (n=57) + smoke/phase-gate-249t8.log
    (20 kiểm / 0 hold / 0 mid-window) + smoke/xvfb-199.log
  - Vite lock: ~/workspace/goals/capcut-clone-video-editor/hidden_files/
    vite-lock-v2.log (ACQ 1.283 / REL 1.263)
- **Đề xuất cho parent ở §14.2-249:** harness 5/6 trên #208 (kẹt mới
  #32 đề xuất — webkit 86n2 P4-lần2, lớp mù); O8 KHÔNG CHẠY (GIỮ 3 —
  parent quyết có chạy lại trên #209 ở đợt 250); kẹt 86n2 P1-phaseA
  không tái diễn tại P1 lần 3 (chuỗi §4, 2 caveat #39 / 86n2-P1 sạch
  parent quyết); reboot lần 27 (trước đợt) + lần 28 (giữa đợt,
  09:57:31Z); POSTBOOT #208 = FAIL (theo T56-249, đề xuất); Replay
  #207 = FULL + pin #207 = KHÔNG GHIM + E-247 giữ 10 (theo T5-249,
  đề xuất); yên + W1 (theo T4-249 khi nộp); OUTAGE KHÔNG MỚI + CA #81
  CHƯA PHÁN (theo T7-249); STALE GIỮ 20; **F-249-T8-7 vi phạm DECODE
  tự báo (1 file trong S1)** + F-249-T56-1 (5 lần ghi trong S1) +
  2 sự kiện P2/T2 trong cửa (P3 quét) — parent phán tổng DECODE;
  waiter kiếp 2 pid 5304 đang chạy (deadline 10:35Z).
