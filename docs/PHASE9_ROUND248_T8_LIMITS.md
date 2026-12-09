# PHASE9_ROUND248_T8_LIMITS.md — T8-248 (harness / O8 / probe)

**Đợt 248** (đợt thứ 56 thực chạy theo hướng mới — Editing Core).
Mở đợt: 05:35:51Z 07/12/2026 (12:35:51 +07). Hạn cứng: 08:35:51Z 07/12/2026.
**Nộp cờ lúc ~07:00Z — TRƯỚC mốc nộp sớm ~07:35Z** (DECODE D1 dài 38 phút
đẩy harness sang 06:28Z, nhưng không có reboot giữa đợt).

Nguồn quyết: aggregate-247 bản parent **67.431 B / `3014ee52`**, 426 dòng,
17 bullet (a)–(q), (q) parent-247 = 29 (kiểm trực tiếp trên đĩa lúc mở đợt
và lúc đóng cờ — KHÔNG đổi; §14.2 TRỐNG khi T10 đóng và khi parent đọc —
ĐỢT SẠCH #30; tổng điền sẵn GIỮ 39). GAP lúc mở đợt: 1.873.975 B /
`4c052e57` (§174); T01-248 append §175 lúc 05:45Z → GAP hiện 1.892.483 B /
`d4d7cb17` (T8 kiểm md5/size trực tiếp lúc đóng cờ — KHỚP trích dẫn của
T5-248/T01-248).

## §1. Verdict — HARNESS 6/6 trên #207; O8 FULL PASS; 0 vi phạm cửa tự báo

- **F-248-T8-1: HARNESS 6/6 trên boot #207** — chạy 06:28:31–06:47:26Z.
  ALL DONE 06:47:26Z, cả 6 case exit=0, live_diags=0, phase-gate 20 kiểm /
  0 hold / 0 mid-window, WATCHDOG-137 = 0 (xem §2).
- **F-248-T8-2: O8 FULL PASS trên #207** — WebKit attempt1 21/21,
  attempt2 21/21, Chromium 21/21; probe S1 BỎ QUA (attempt1 PASS). Chạy
  theo đúng luật abort đứng (không tự áp nhánh mở rộng F-243-T8-1b — xem
  §3). **O8 chuỗi đề xuất: 2 → 3.**
- **F-248-T8-3: REBOOT #206→#207 05:26:19Z — lần thứ 26 liên tiếp,
  TRƯỚC khi đợt mở 9m32s.** #206 sống **6.909 s**
  (1796621179 − 1796614270 = 1h55m09s). Reboot xóa /tmp fixture — T8
  setup lại từ đầu trên #207 (xem §5, §6). Không có reboot mới trong
  đợt 248 tính tới lúc đóng cờ (btime vẫn 1796621179 lúc 06:56Z).
- **F-248-T8-4: 86n2 P1-phaseA KHÔNG tái diễn lần thứ 2 liên tiếp** —
  webkit P1 PASS trên #207 (xem §2b). Chuỗi đề xuất §4.
- **F-248-T8-7: Waiter bug — kiểm nhầm .done đợt 247 (t4=1 GIẢ 54
  poll).** `wait-gate-248t8.sh` còn sót `PHASE9_ROUND247_T4_LIMITS.md.done`
  (sed đổi nhãn không bao `ROUND247` viết hoa) nên waiter kiếp 1
  (pid 28129) báo t4=1 từ poll 1 nhờ file .done cũ của T4-247. Đã phát
  hiện lúc đối chiếu waiter 06:48Z, sửa thành ROUND248, kill waiter cũ,
  chạy lại waiter kiếp 2 (pid 62385, 06:51:03Z) — giờ báo đúng t4=0.
  Xem §5.2. **Không ảnh hưởng harness/O8** (chạy theo gate-check riêng,
  không theo waiter).
- **F-248-T8-8: planb-b2-offline ĐỔI chỗ ghi log sang /tmp**
  (`/tmp/t8-248-run/planb-b2/planb-b2-*.log`) — chống tái diễn
  F-247-T8-1 theo thiết kế (script cũ tự ghi 8 .log vào thư mục làm
  việc). Đợt này planb chạy 06:28:21Z, 8 file đều nằm trên /tmp,
  0 file mới trong round248-t8 (xem §6).
- **F-248-T8-11: DECODE 2 cửa — T8 0 lần ghi trong cửa.** 2 lần
  gate-check FAIL chặn đúng (05:46:08Z S1 + 05:50:39Z D1 — 0 lần ghi
  nào từ 2 lần kiểm đó). Mọi lần ghi của T8 trong khe G1 05:49:04–
  05:49:48Z (không phải cửa) hoặc sau khi D1 đóng 06:27:44Z. P3-248
  (§13.1) quét độc lập: 8 file trong 2 cửa — **0 file của T8**
  (P2×1, T4×2, P1×3, T01×2). **T8 tự báo 0 vi phạm DECODE, 0 vi phạm
  W1 đợt này** (xem §7).
- **Verdict đề xuất: CHẤP NHẬN** (harness + O8 tốt; 0 vi phạm cửa;
  waiter bug đã sửa trong đợt, không ảnh hưởng kết quả).
  **KHÔNG PUSH.**

## §2. Harness 6/6 trên #207 (06:28:31–06:47:26Z)

| Case | Engine | Kết quả | Ghi chú |
|------|--------|---------|---------|
| 84l10 | WebKit | PASS | W1 +1/+1/+1 (0→1, 1→2, 2→3; playheads 2.133/1.8/1.9); W2 finalPlayhead 29.933, reachedEnd=true, Δ=0; E4 ok, restartAtEnd=3, finalCt=4, errors=[] |
| 84l10 | Chromium | PASS | W1 +1/+1/+1 (0→1, 2→3, 4→5 — baseline 2/4 là "bắn lặp" artifact như 243/244/245/247); W2 30.0, Δ=0; E4 restartAtEnd=6, finalCt=4, errors=[] |
| 85m4 | WebKit | PASS | P1 PASS; P2 PASS reset 999 ms; P3 PASS; P4 ×3 ok (+1 mỗi lần); P5 PASS, longest frozen 4 mẫu (~0,8 s), extra=0 |
| 85m4 | Chromium | PASS | P1 PASS; P2 PASS reset 509 ms; P3 PASS; P4 ×3 ok (+1 mỗi lần); P5 PASS, 0 mẫu, extra=0 |
| 86n2 | WebKit | PASS | P1 PASS (**kẹt P1-phaseA đợt 246 KHÔNG tái diễn lần 2**); P2 PASS reset 812 ms; P3 PASS; P4 ×3 ok (+2/+1/+1); P5 PASS 1 mẫu (~0,2 s); P6 KHÔNG-KẸT, landed=null |
| 86n2 | Chromium | PASS | P1 PASS; P2 PASS reset 589 ms; P3 PASS; P4 ×3 ok (+2/+2/+2); P5 PASS 0 mẫu; P6 KHÔNG-KẸT, landed=null |

Tổng hợp: ALL DONE 06:47:26Z, 6/6 exit=0, live_diags=0,
phase-gate 20 kiểm / 0 hold / 0 mid-window, reports ok=true cả 6,
WATCHDOG-137 = 0 (summary + cả 6 log phase), LIVE-DIAG 0, không có
thư mục stall. RAM sampler n=38, balloon min 2.159.176 / max 4.556.572
(70,7% trần) / mean 3.112.025 kB; avail min 735 MB (06:30:02Z),
max 2.135 MB; pinned=0. (Một sampler duy nhất cho cả 2 engine vì
run-webkit-248t8.sh chạy nối tiếp 6 pha trong một driver — như 247.)

### §2b. Kẹt webkit 86n2 P1-phaseA — follow-up (F-248-T8-4)

- P1-phaseA webkit PASS trên #207 — **sự kiện mới đợt 246 KHÔNG tái
  diễn lần thứ 2 liên tiếp** (247 + 248). Chuỗi đề xuất (parent quyết):
  #36 2 → 3, #38 11 → 12, #39 4 → 5, #35 24 → 25, 84l10 sạch 2 → 3,
  86n2-P1 sạch 1 → 2, E4 GIỮ 20, kẹt cộng dồn GIỮ 44, O8 2 → 3 (xem §4).

## §3. O8 — CHẠY, FULL PASS trên #207 (F-248-T8-2)

- Gate PASS 06:52:21Z (W1+DECODE vắng — lần kiểm sát O8-launch).
- **O8-GATE poll=1 PASS:** postboot=1 qua thay thế chuẩn harness-6/6
  (F-245-T8-1-standard; KHÔNG có file POSTBOOT cho #207 — T56
  MONITOR-ONLY không viết file, verdict thuộc parent; T56-248 đề xuất
  POSTBOOT #207 = PASS, 3 lần chạy byte-identical 816 B / `fdda0715`,
  xem §9); gst_so=269 (debroot; thư mục gst hệ thống = 0 trên boot
  trần — cùng mẫu #206), inspect=1624, dpkg=1519.
- Kết quả: WebKit attempt1 exit=0, **21/21 pass** (pid 63003);
  attempt2 exit=0, **21/21 pass** (pid 63564); Chromium exit=0,
  **21/21 pass** (pid 64188). O8 DONE 06:55:05Z
  (webkit1=0 webkit2=0 chromium=0). Probe S1 **BỎ QUA** (attempt1 PASS).
  O8 JSONs: attempt1 21/21, attempt2 21/21, chromium 21/21 (3 file
  stamped trong o8-webkit/ + o8-chromium/). S1 PASS 6 dòng, 0 FAIL.
  Phase-gate O8: 8 kiểm, 0 hold, 0 mid-window.
- Lock: O8 ACQ 06:52:21Z port 5560, RELEASED 06:55:05Z (hold 164 s).
- **O8 chuỗi đề xuất: 2 → 3** (parent quyết).

## §4. Chuỗi kẹt — đề xuất (parent quyết ở §14.2-248)

Nền vào đợt (theo §14.2-247 ADOPTED): #36 = 2, #38 = 11, #39 = 4,
#35 = 24, 84l10 sạch = 2, 86n2-P1 sạch = 1, E4 = 20, kẹt cộng dồn = 44,
O8 = 2.

| Chuỗi | Vào đợt | Đề xuất sau đợt | Căn cứ |
|-------|---------|-----------------|--------|
| #36 | 2 | **3** | W2 PASS cả 2 engine — không tái diễn |
| #38 | 11 | **12** | W1 ×3 + W2 + E4 PASS cả 2 engine |
| #39 | 4 | **5** | P4 ×3 PASS cả 2 engine |
| #35 | 24 | **25** | P3 PASS cả 2 engine + P4 ×3 + P5 extra=0 cả 2 engine |
| 84l10 sạch | 2 | **3** | 84l10 PASS cả 2 engine |
| 86n2-P1 sạch | 1 | **2** | 86n2 P1 PASS cả 2 engine — kẹt phaseA đợt 246 không tái diễn lần 2 |
| E4 | 20 | **GIỮ 20** | E4 ok cả 2 engine |
| Kẹt cộng dồn | 44 | **GIỮ 44** | Không có kẹt live mới (không có run thất bại nào đợt này) |
| O8 | 2 | **3** | O8 FULL PASS trên #207 (§3) |

## §5. Boot / POSTBOOT / reboot / waiter

### §5.1. Boot + reboot (F-248-T8-3)

- **Boot #206** (btime 1796614270 = 03:31:10Z 07/12): chết 05:26:19Z ở
  boot+1h55m09s. **#206 sống 6.909 s** (1796621179 − 1796614270).
  T2/T5/T56/T01-248 đều đồng thuận 6.909 s. POSTBOOT #206 = PASS
  (ĐÃ FINAL ở (g)-247).
- **Reboot #206→#207 05:26:19Z — lần thứ 26 liên tiếp, TRƯỚC khi đợt
  mở 9m32s.** Runtime restart wipe /tmp (fixtures harness mất — T8
  rebuild lại từ đầu, md5 khớp đợt 125, xem §6).
- **Boot #207:** boot_id `e6adf81d-9fc8-4968-81e2-56c09a163c93`,
  btime 1796621179 = 05:26:19Z. /proc/1 start khớp btime (T56-248
  đồng thuận).
- **F-248-T8-5: #207 trần → provisioned.** Selfcheck #207 lúc
  05:49:37Z = provisioned (lib 6/6, gst-inspect 1.624, plugin dir 269,
  libgst\* 79, dpkg 1.519, lists 39 — KHỚP số T01-248 05:42:34Z +
  T56-248 poll0/poll1); chạy lại 06:55:15Z sau O8 = provisioned
  (cùng số). **T56-248 đề xuất POSTBOOT #207 = PASS** (poll0+poll1
  chính thức + watcher check-only poll0, 3 lần chạy byte-identical
  816 B / `fdda0715`; replay hoàn thành boot+11m22s, dpkg đóng băng
  từ 05:37:41Z). **KHÔNG có file POSTBOOT cho #207** (verdict thuộc
  parent; watcher MONITOR-ONLY — F-247-T56-13). Parent quyết ở
  §14.2-248.
- **Watcher-247 chết ~05:06:25Z do SỰ KIỆN RUNTIME, KHÔNG phải
  reboot** (F-248-T56-4 — T56/T5/T9-248 đồng thuận: sampler T9-247
  mẫu cuối 05:05:59Z, watcher-247 poll cuối 05:06:25Z, reboot xảy ra
  ~20 phút SAU, 05:26:19Z; khoảng không-watcher 247→248 = 34m40s).
  T8 chỉ ghi nhận (không phải phát hiện của T8).

### §5.2. Waiter (F-248-T8-6, F-248-T8-7, F-248-T8-9)

- **F-248-T8-7: Waiter kiếp 1 (pid 28129, 05:57:05Z) báo t4=1 GIẢ
  suốt 54 poll.** Nguyên nhân: `wait-gate-248t8.sh` dòng 73 còn kiểm
  `PHASE9_ROUND247_T4_LIMITS.md.done` (sed đổi nhãn 247→248 không bao
  `ROUND247` viết hoa) — file .done cũ của T4-247 vẫn tồn tại trên
  đĩa nên điều kiện t4 luôn đúng. Phát hiện lúc T8 đối chiếu waiter
  06:48Z (t4=1 từ poll 1 trong khi T4-248 chưa nộp cờ nào — mâu
  thuẫn). Sửa: sed `ROUND247` → `ROUND248` trong wait-gate +
  test-bootcheck-waiter + test-waiter-glob (gate-check PASS 06:50:58Z
  trước khi sửa); kill waiter cũ 28129; chạy lại waiter kiếp 2
  (pid 62385, 06:51:03Z, deadline 07:35Z = epoch 1796628900 tính bằng
  `date -d`, KHÔNG gõ tay). Kiếp 2 báo đúng: poll 1–2 t4=0
  postboot248=0. **Bài học: sau khi sed đổi nhãn đợt, grep lại
  `ROUND<đợt cũ>` viết hoa trong MỌI script — `round247`/`247t8`
  không bao hết.**
- **F-248-T8-6: Waiter GATE NOT MET tới lúc T8 đóng cờ.** Kiếp 2:
  poll 1 (06:51:03Z) → poll ~5 (06:55:03Z), t4=0 postboot248=0
  (T4-248 chưa nộp cờ; không có file POSTBOOT cho #207). Deadline
  07:35Z chưa tới lúc T8 đóng cờ (~07:00Z). Log waiter gộp 2 kiếp
  trong một file: 54 poll kiếp 1 (t4=1 GIẢ — xem F-248-T8-7) + 5
  poll kiếp 2 (t4=0 thật). T8 KHÔNG cộng gộp 59 poll thành một
  chuỗi — 2 kiếp là 2 lần chạy khác nhau.
- **F-248-T8-9: Harness chạy khi chưa có GATE-MET.** Harness + O8
  chạy trên #207 mà không đợi waiter đạt gate (tiền lệ F-246-T8-9 /
  F-247-T8-11; gate postboot không thể đạt trong đợt vì T56 chưa
  viết file POSTBOOT cho #207 — verdict thuộc parent). Ghi nhận để
  parent quyết, không tự coi là vi phạm quy trình.
- **F-248-T8-10: Stale lock — 0 orphan mới.** Vite lock cuối đợt:
  ACQ 1.275 / REL 1.255 (chênh 20 — KHÔNG ĐỔI so với 1.268/1.248 lúc
  T56-248 chốt 06:31Z). T8-248: 7 ACQ / 7 REL — 7/7 cặp đã release
  (6 phase harness + O8; hold 124/196/275/84/143/232/164 s). **STALE
  GIỮ 20** (đính chính neo theo T56-248 F-248-T56-6: (g)-247 ghi
  "20 → 21" là ĐẾM ĐÔI orphan T8-247 03:29:27Z — đã đếm trong
  19 → 20 của T56-247; số đúng trên đĩa ACQ−REL = 20; neo vào đợt
  248 là 20, không phải 21). X11 files: 1 (X196 — leftover, không
  phải của T8). ps leftover T8: 0.

## §6. Test suite + setup (đợt 248)

- **Setup trên #207 (05:39–05:44Z, gate CLEAR):** copy round247-t8 →
  round248-t8 (138/138 file — `cp -a` báo lỗi preserve ownership như
  mọi đợt, file vẫn đủ), đổi nhãn 247→248 (tên script + nội dung;
  boot #206→#207, btime 1796614270→1796621179, boot_id 1f81f691→
  e6adf81d); sửa danh sách thư mục driver o8-driver: thêm
  round248-t56/t5 VÀ GIỮ round247-t56/t5 + round246-t56/t5 (cùng lớp
  lỗi F-245-T8-16 — không được làm rớt round cũ); sửa nhãn
  (T8-247→T8-248 trong selfcheck/o8-driver/wait-gate postboot248);
  sửa echo label gate-check/wait-gate `247T8`→`248T8`; xóa outputs
  chạy 247 cũ trong smoke/ + o8 JSONs + chrome-userdata + nội dung
  scratch (giữ script).
- **Test suite trên #207 (tất cả PASS):** bootcheck 15/15,
  waiter-glob 18/18 (boot test=e6adf81d), fail-loud 29/29,
  o8gate-glob 5/5 (thư mục driver giờ 15 — 13 cũ + round248-t56/t5).
  Selfcheck #207 lúc 05:49:37Z: lib 6/6, gst-inspect 1.624, plugin
  dir 269 .so, libgst\* 79, dpkg.log 1.519, cache 175, lists 39 —
  provisioned. Fixture rebuild 05:49:43Z, md5 khớp đợt 125
  (hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549`).
  Replay pre-check 4/4 ĐẠT (chạy lại 06:27:53–06:28:21Z sau khi D1
  đóng — xem §7): replay-1c C5.1 ĐẠT; replay-f-fix V2+V4 15/15 FP 0;
  replay-wallclock V5 ĐẠT (77 log khớp hết); planb-b2-offline 8/8
  (5 TRIGGER + 3 OK).
  MD5 lúc 06:28Z: preview.tsx `026738ce` (**ĐỔI so với 247
  `ff16bbce`** — P1/P2-248 sửa, mtime trong đợt); 8 file còn lại không
  đổi (media.ts `ac89aeb2`, vite.config.ts `ee80d093`, clicktests
  `16e5e957`/`3fb2548b`/`628088bd`/`de925614`/`4994b4fc`/`c8acd72e`).
- **F-248-T8-8 (= fix planb):** `planb-b2-offline-248t8.py` đổi chỗ
  ghi 8 log tổng hợp từ `W/planb-b2-*.log` sang
  `/tmp/t8-248-run/planb-b2/planb-b2-*.log` (thêm `PLANB_TMP` +
  `os.makedirs`, cập nhật docstring) — chống tái diễn F-247-T8-1
  theo thiết kế: 8 file log không bao giờ chạm vào thư mục bị quét
  cửa nữa. Kiểm chứng đợt này: 8 file đều nằm trên /tmp, 0 file
  planb-b2-*.log mới trong round248-t8.

## §7. Cửa W1 / DECODE + nhật ký gate (F-248-T8-11)

### §7.1. Cửa trong đợt (theo chủ cửa P3 §13.1 + T4-248 §7.3 khi có)

- **DECODE — 2 cửa marker (P3):** S1 smoke 05:46:02–05:49:04Z;
  D1 driver 05:49:48–06:27:44Z; khe G1 05:49:04–05:49:48Z (44 s,
  0 cửa — T8 ghi fix-labels/selfcheck/rebuild trong khe này, xem
  §7.2). T8 **0 lần ghi trong S1/D1** — P3 quét độc lập (birth-time +
  mtime, 701 file): 8 file trong 2 cửa là P2×1, T4×2, P1×3, T01×2;
  **0 file của T8**. Repo-1: 0 file trong các cửa.
- **W1 — chưa xác định được toàn đợt lúc T8 đóng cờ.** T4-248 chưa
  nộp cờ (~07:00Z); T56-248 (đóng ~06:31Z) ghi 0 cửa W1 quan sát
  được; P3-248 ghi "KHÔNG CÓ cửa nào P3 gặp". T8 không quan sát thấy
  marker W1 nào tại bất kỳ lần kiểm gate nào của mình (24 lần kiểm,
  xem §7.2). **T8 tự báo 0 vi phạm W1** — phán cuối thuộc chủ cửa
  T4-248/T10 (nếu T4 mở cửa W1 sau 06:31Z mà T8 không quan sát được,
  T4 sẽ ghi nhận).
- **Chuỗi vào đợt:** DECODE 77 (parent (h)-247); W1 0-vi-phạm = 0
  (parent (i)-247: GIỮ 0 sau F-247-T8-2). Parent quyết chuỗi sau đợt
  248.

### §7.2. Nhật ký gate-check của T8 (ghi trước MỌI lần ghi có kiểm)

| Thời gian (Z) | Kết quả | Ghi chú |
|---|---|---|
| 05:39:21 | PASS | setup-248 |
| 05:39:31 | PASS | copy-248 |
| 05:39:47 | PASS | cleanup-248 |
| 05:39:55 | PASS | relabel-248 |
| 05:40:06 | PASS | sed-248 |
| 05:40:26 | PASS | sed-248b |
| 05:40:38 | PASS | fix-glob-248 |
| 05:40:49 | PASS | test-bootcheck-248 |
| 05:42:00 | PASS | test-waiterglob-248 |
| 05:44:07 | PASS | test-failloud-248 |
| 05:44:16 | PASS | test-o8gate-248 |
| 05:46:08 | **FAIL lan1** | fix-labels-248 — DECODE S1 đang mở (marker lên 05:46:02Z); T8 KHÔNG ghi gì, 0 lần ghi từ lần kiểm này — **chặn đúng** |
| 05:49:25 | PASS | fix-labels-248 (trong khe G1 05:49:04–05:49:48Z — không phải cửa) |
| 05:49:30 | PASS | verify-labels-248 (trong khe G1) |
| 05:49:37 | PASS | selfcheck-248 (trong khe G1; marker D1 lên 05:49:48Z — 5 s SAU lần ghi cuối của rebuild 05:49:43Z) |
| 05:49:43 | PASS | rebuild-248 (trong khe G1) |
| 05:50:39 | **FAIL lan1** | replay-1c-248 + replay-ffix-248 — DECODE D1 đang mở (marker lên 05:49:48Z); replay KHÔNG chạy, 0 file .out nào được tạo — **chặn đúng** |
| 06:27:53 | PASS | replay-1c-248 (sau khi D1 đóng 06:27:44Z) |
| 06:27:59 | PASS | replay-ffix-248 |
| 06:28:08 | PASS | replay-wall-248 |
| 06:28:21 | PASS | planb-248 |
| 06:28:31 | PASS | harness-webkit-248 (driver 6 pha, phase-gate riêng từng pha) |
| 06:47:38 | PASS | extract-248 |
| 06:50:58 | PASS | fix-waiter-248 (sửa ROUND247→ROUND248, xem §5.2) |
| 06:52:21 | PASS | o8-launch-248 |
| 06:55:15 | PASS | selfcheck2-248 |
| 06:56:00 | PASS | extract-final-248 |
| 06:56:27 | PASS | write-limits-248 (lần ghi này) |

Tổng: 24 lần kiểm PASS + 2 lần FAIL chặn đúng (0 lần ghi từ cả 2
lần FAIL). Không có lần ghi nào của T8 mà không có gate-check sát
trước — kể cả các lần chạy replay/planb (bài học F-247-T8-1/F-247-T8-2
đã áp dụng: kiểm gate ngay trước MỌI exec ghi).

### §7.3. Khoảng trống quy trình (không phải vi phạm — không có cửa nào mở)

- **Lần grep đệ quy toàn bộ home lúc ~05:45Z** (T8 gõ `grep -rn … .`
  mà quên `cd $G` — grep cả home, chạy ~85 s rồi xong): chỉ đọc,
  0 lần ghi; đã kill một lần lặp lại tương tự lúc ~06:49Z trước khi
  nó ghi gì (cũng chỉ đọc). Ghi nhận để khỏi lặp lại — grep luôn
  `cd` vào thư mục đích trước.

## §8. Danh sách F-248-T8-* (đầy đủ)

- **F-248-T8-1:** Harness 6/6 trên #207.
- **F-248-T8-2:** O8 FULL PASS trên #207 (chuỗi đề xuất 2 → 3).
- **F-248-T8-3:** Reboot #206→#207 lần thứ 26, TRƯỚC đợt 9m32s;
  #206 sống 6.909 s; /tmp fixture bị wipe, setup lại.
- **F-248-T8-4:** 86n2 P1-phaseA không tái diễn lần 2; chuỗi §4.
- **F-248-T8-5:** #207 trần → provisioned (selfcheck 05:49:37Z +
  06:55:15Z); POSTBOOT #207 = PASS (đề xuất của T56).
- **F-248-T8-6:** Waiter GATE NOT MET tới lúc đóng cờ (deadline
  07:35Z chưa tới; kiếp 2 t4=0 postboot248=0).
- **F-248-T8-7:** Waiter bug ROUND247 stale .done (t4=1 giả 54 poll)
  — đã sửa + chạy lại waiter kiếp 2.
- **F-248-T8-8:** planb-b2-offline đổi chỗ ghi log sang /tmp
  (chống tái F-247-T8-1 theo thiết kế).
- **F-248-T8-9:** Harness chạy khi chưa có GATE-MET (tiền lệ
  F-246-T8-9/F-247-T8-11).
- **F-248-T8-10:** Stale lock — T8 7/7 released, 0 orphan mới;
  STALE GIỮ 20 (neo vào đợt 20 theo đính chính T56-248, không
  phải 21).
- **F-248-T8-11:** DECODE 2 cửa — T8 0 lần ghi trong cửa; 2 lần
  gate FAIL chặn đúng; ghi trong khe G1 (không phải cửa).
- **F-248-T8-12:** Watcher-247 chết ~05:06:25Z do runtime event,
  KHÔNG phải reboot (ghi nhận theo T56/T5/T9-248).

## §9. Đối chiếu chéo (đọc trực tiếp trên đĩa — 6/12 luồng đã nộp cờ lúc T8 đóng)

- **T56-248** (nộp ~06:31Z): watcher-248 pid 10121 (05:41:05Z–
  08:35:51Z); **POSTBOOT #207 = PASS (ĐỀ XUẤT)** — 3 lần chạy
  byte-identical 816 B / `fdda0715`; reboot lần 26; #206 sống 6.909 s
  — **KHỚP T8**; DECODE S1 05:46:02–~05:49:09Z + D1 05:49:48–
  ~06:27:44Z — **KHỚP T8** (T8 phát hiện S1 đóng 05:49:17Z qua poll
  60 s, D1 đóng 06:27:44Z); watcher bỏ 6 + 75 = 81 dòng; STALE
  **20 → 20 (GIỮ)** + **đính chính neo (g)-247 đếm đôi 20 → 21**
  — **KHỚP F-248-T8-10**; prune 117: 0 ứng viên, 0 xóa, queue 60 →
  60, tồn đọng GIỮ 35; 0 cửa W1 quan sát được tới lúc đóng cờ;
  0 vi phạm gate tự báo của T56.
- **T5-248** (nộp ~06:28Z): Replay #206 = FULL (ĐỀ XUẤT); pin-cuối
  #206 = KĐDK (ĐỀ XUẤT — mẫu cuối 99,94% CEIL đang LEO, đuôi mù
  1.220 s); **E-247 lần ghìm #10 trên #206 (ĐỀ XUẤT)**; Fold GIỮ #17
  (lần kiểm 34); libevent-2.1-7 NO candidate lần 35; 0 vi phạm
  DECODE/W1 (gate chặn đúng 2 lần viết 05:47Z + ~05:50Z); RAM-min
  #206 live 163.380 kB — THẤP HƠN kỷ lục 180.792 kB nhưng T5 chỉ
  ghi nhận, không tuyên kỷ lục (parent/T9 phán); GAP lúc T5 đóng:
  1.892.483 B / `d4d7cb17` — **KHỚP T8**.
- **T7-248** (nộp ~06:3xZ): CA #79 KHÔNG TÍNH (parent đã phán
  §14.2-247); CA #80 = run be881850 CHƯA PHÁN (đang chạy);
  **OUTAGE MỚI #22** trong cửa sổ ĐẦY ĐỦ đợt 247 (gap max
  2.684,817 s; tổng 21 → 22); F-218 GIỮ 32; (c2) GIỮ 10.
- **P3-248** (nộp ~06:44Z): guard (A) cơ chế ĐẠT lần 11; DECODE
  §13.1: S1 05:46:02–05:49:04Z + D1 05:49:48–06:27:44Z + G1 44 s —
  **KHỚP T8**; quét 8 file trong 2 cửa (P2×1, T4×2, P1×3, T01×2),
  **0 file của T8** — **KHỚP F-248-T8-11**; P3 0 vi phạm tự thân;
  repo-1: 0 file trong cửa.
- **P2-248** (nộp ~06:5xZ): tone 0/56 ĐẠT (chuỗi 2 → 3); vid 0/28
  ĐẠT; volkey A 2/4 (run 2 0,333 dB + run 3 0,344 dB VƯỢT —
  F-248-P2-2 đề xuất); volkey B ĐẠT; F-243-P2-1 VẪN ĐÓNG (đợt thứ
  5); cửa sổ đầu vid sạch lại 4/4.
- **T01-248** (nộp ~06:27Z): survey #206 5/12 — KHÔNG ĐỦ (không
  cộng marker cho #206); survey #207 12/12; GAP §175 append 05:45Z
  (1.892.483 B / `d4d7cb17` — **KHỚP T8/T5**).
- Chưa nộp lúc T8 đóng cờ: T4, T9, P1, P4, T2, T10 (closer).

## §10. Nguồn gốc (provenance)

- Aggregate-247 bản parent thật kiểm trực tiếp trên đĩa lúc mở đợt
  và lúc đóng cờ: docs/PHASE9_ROUND247_LIMITS.md = 67.431 B /
  `3014ee52`, 426 dòng, mtime không đổi. GAP lúc mở đợt 1.873.975 B /
  `4c052e57` (§174); sau append §175 của T01-248: 1.892.483 B /
  `d4d7cb17` (kiểm lại lúc đóng cờ — khớp T5/T01).
- T8-248 KHÔNG viết gì vào aggregate, GAP, MEMORY.md, HEARTBEAT.md,
  hay build-loop-log (thuộc parent/T10).
- T8 không quan sát thấy §14.2 điền sẵn hay kit mạo danh nào trong
  phạm vi công việc của mình; mọi số đối chiếu §9 đều đọc trực tiếp
  trên đĩa từ LIMITS của các luồng khác.

## §11. Trạng thái nộp + bằng chứng

- **Nộp 3 cờ:** (1) docs/PHASE9_ROUND248_T8_LIMITS.md (file này);
  (2) docs/PHASE9_ROUND248_T8_LIMITS.md.done (0 B); (3) paths file
  ~/workspace/repo-1-push/paths-loop/phase9-round248-t8.txt
  (NUL-delimited, trailing NUL).
- **Paths file:** liệt kê LIMITS + .done (trong repo-1/docs/).
  **Theo lệ r228 (đợt 246/247): các đường dẫn ngoài repo-1
  (hidden_files/round248-t8/\*) tính vào entries nhưng LOẠI KHỎI
  counts paths/new** — script làm việc round248-t8 (23 script
  \*-248t8.sh/.py/.mjs, gồm eperm-retry.mjs) liệt kê ở đây, không đưa
  vào paths file. **KHÔNG đưa binary vào batch.**
- **Bằng chứng trên đĩa:**
  - Working dir: ~/workspace/goals/capcut-clone-video-editor/
    hidden_files/round248-t8/ (script \*-248t8.sh/.py/.mjs; smoke/ log
    + báo cáo; scratch l10/m4/n2; o8-webkit/o8-chromium/o8-probe/ JSONs)
  - smoke/extract-248t8.out (RC=0; chạy cuối 06:56:00Z — harness 6/6,
    O8 21/21 ×3, waiter kiếp 2 t4=0 postboot248=0)
  - smoke/run-webkit-summary.txt (ALL DONE 06:47:26Z, 6/6 exit=0)
  - smoke/attempt1/run-*.log (6 log phase, WATCHDOG 0)
  - smoke/selfcheck-postboot-248t8-boote6adf81d.txt (#207, ghi đè
    06:55:15Z với trạng thái provisioned)
  - smoke/replay-\*.out + planb-b2-offline-248t8.out,
    smoke/wait-gate-248t8.log (2 kiếp waiter)
  - /tmp/t8-248-run/planb-b2/planb-b2-*.log (8 file — theo fix
    F-248-T8-8, không còn trong round248-t8)
  - Vite lock: ~/workspace/goals/capcut-clone-video-editor/hidden_files/
    vite-lock-v2.log (ACQ 1.275 / REL 1.255)
- **Đề xuất cho parent ở §14.2-248:** harness 6/6; O8 FULL PASS
  (chuỗi 2 → 3); 86n2-P1 không tái diễn lần 2 (chuỗi §4); reboot lần
  26 (trước đợt); POSTBOOT #207 = PASS (theo T56-248, đề xuất);
  Replay #206 = FULL + pin #206 = KĐDK + E-247 ghìm #10 (theo
  T5-248, đề xuất); yên #112→#113 + W1 (theo T4-248 khi nộp);
  OUTAGE MỚI #22 (theo T7-248); STALE GIỮ 20 (đính chính neo
  (g)-247 đếm đôi — theo T56-248); 0 vi phạm cửa của T8
  (F-248-T8-11); waiter bug F-248-T8-7 đã sửa trong đợt — parent
  ghi nhận, không ảnh hưởng kết quả.
