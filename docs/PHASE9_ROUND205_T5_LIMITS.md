# PHASE 9 — ROUND 205 — T5: RECORDER LEDGER + FOLD/RESEED — LIMITS

**Đợt:** 205. **Luồng:** T5 — kiểm ledger recorder + cơ chế fold/reseed (giao
(r)-204 (4) phần ledger: "T56 respawn watcher + POSTBOOT #138" — phần ledger
thuộc T5; brief T5-205: kiểm repair #136/#137/#138 + đối chiếu fold ledger
với forecast + reseed boot #138 (nếu có) + báo động nếu sai lệch).
**Trạng thái:** ĐÃ ĐÓNG. **Kết luận: KHÔNG CÓ REPAIR #136/#137/#138 — LEDGER
KHÔNG ĐỔI (1 dòng compacted ts 1795823718, added 173, md5 1218397e — ỔN ĐỊNH
SUỐT PHIÊN) — FORECAST T5-204 §3 NHÁNH 2 XÁC NHẬN — RESEED TRÊN BOOT #139
SILENCED ĐÚNG (LẦN THỨ 5 LIÊN TIẾP) — REPLAY #139 DONE, KHÔI PHỤC 172/173
(LIVE 956, Y HỆT #137) — 1 TÊN CŨ libevent-2.1-7 KHÔNG CÒN CANDIDATE (ĐÃ ĐỔI
THÀNH -t64, CHỨC NĂNG VẪN ĐỦ) — KHÔNG CÓ BÁO ĐỘNG.**
**Đóng T5:** ~09:45Z 28/11/2026 (verify 37/37 PASS lúc ~09:42Z, sau khi replay DONE).

**Nguồn quyết:** aggregate 204 §14.2 (`docs/PHASE9_ROUND204_LIMITS.md`, 57.310 B,
md5 `140c0a53c3f8bc222c98c7ceeb72ab97` — BẢN THẬT, T5 tự xác minh md5/size
trước khi dùng; bản giả 53.362 B cách ly tại `hidden_files/
round204-fabricated-0850Z/` — KHÔNG dùng). Giao (r)-204 (3)/(4): T01 survey
#138 + T56 respawn watcher/POSTBOOT #138; (r)-204 không giao riêng T5-205
ngoài brief luồng (xem trên). Forecast T5-204 §3: "nếu host fold dòng 2 #137
về 1 dòng (sau repair #137, nếu có), compacted mới sẽ có ts = ts repair #137,
added 173, 3.107 B. Nếu không có repair #137, compacted giữ nguyên ts
1795823718" + "T5-205 kiểm snapshot/live sau khi replay xong (dự kiến live
784 → 890)".
**Nguồn đọc:** `docs/PHASE9_ROUND204_T5_LIMITS.md` (T5-204: repair #135 ĐÚNG,
fold 2 → 1 ĐÚNG, reseed #137 silenced ĐÚNG, KHÔNG repair #136, verify 42/42
PASS); `hidden_files/round204-t5/` (ledger/snapshot/fold bản sao);
`hidden_files/round204-t56/` (POSTBOOT #137, replay-watch-204.log,
dpkg-state-137-prereplay, pkgs-repair135-106); ledger + snapshot + dpkg.log +
journalctl trực tiếp trên đĩa; mã host `/opt/hatch/runtime-cell/
os-intent-ledger.py` (`fold`).
**Hạn cờ:** ~11:00Z 28/11/2026. **Hạn cứng:** 11:35:51Z (lượt cron 15:35:51 +07).
**Kiểm tra CHỈ ĐỌC** — không chạy apt, không sửa hệ thống, không chạy workload
nặng trong W1 của T4 (chỉ đọc + `dpkg-query -W` + `journalctl` + fold trên bản
sao + `apt-cache policy` đọc). **0 chồng lấn W1** (xem §5): cả hai đường
W1-ACTIVE đều vắng lúc bắt đầu (09:18Z) và lúc đóng (09:42:35Z).

## §1. Kết quả tóm tắt

- **Boot hiện tại #139 ỨNG VIÊN — số hiệu thuộc T01-205 + parent (caveat
  ghost restart ~03:07Z có thể lệch +1, xem §5): `f05ecfa6-426d-4d9d-a6e4-
  2ac2a00ed18d`, first journal 09:14:22Z (epoch 1795857262, xác minh bằng
  `date -d`).** Gap **#138 → #139 = 7.266 s (2h01m06s)**. Đợt 205 mở lượt cron
  15:35:51 +07 = 08:35:51Z trên boot #138; reboot 09:14:22Z rơi GIỮA lúc mở
  đợt và lúc T5 nhận việc (task tới 09:18:20Z — trễ ~43 phút so với giờ mở);
  lúc 09:19Z chưa có thư mục round205-* nào trên đĩa, tới 09:42Z đã có đủ
  P1/P2/P3/P4/T01/T10/T2/T4/T56/T7/T9 (xem F-205-T5-5). Journal `list-boots`
  chỉ còn idx 0 = boot hiện tại (journal các boot trước đã mất sau reboot —
  như mọi reboot trước; wtmp bắt đầu 09:14:22Z).
- **KHÔNG CÓ repair #136/#137/#138:** ledger không có dòng nào mang ts trong
  đời bất kỳ boot nào trong ba boot đó; mtime ledger 01:11:15Z (trước cả btime
  #137); không có file POSTBOOT nào nhắc `c19e6a98`/`f05ecfa6`; không có apt
  log repair nào cho #137/#138; không có watcher nào chạy (watcher-204 chết
  cùng reboot #138, T56-205 chưa respawn lúc kiểm chốt). Xem §2.
- **Fold ledger vs forecast — NHÁNH 2 XÁC NHẬN:** không có repair #137 nên
  không có dòng 2 #137 để fold; compacted GIỮ NGUYÊN ts 1795823718, added 173,
  3.107 B, md5 `1218397e` — khớp từng số nhánh 2 của forecast T5-204 §3.
  Tái fold ledger hiện tại byte-identical (idempotence). Xem §3.
- **Reseed trên boot #139 SILENCED ĐÚNG (lần thứ năm liên tiếp, sau #130,
  #133, #135, #137):** dpkg-state.txt reseed 784 dòng lúc 09:14:42Z
  (**boot+20 s** — KHÔNG tái diễn chậm ~15 phút của F-204-T5-3); md5
  `69dc2350` giống hệt dpkg-state-137-prereplay; live `dpkg-query -W` = 784
  = snapshot (set bằng nhau tuyệt đối); ledger KHÔNG append do reseed (mtime
  vẫn 01:11:15Z); dpkg.log 2 dòng `startup packages configure`; `/var/log/apt`
  KHÔNG tồn tại trước replay (quan sát 09:19Z). Xem §4.
- **Replay #139 DONE, khôi phục 172/173 — footprint Y HỆT #137:** replay host
  (pid 792, `apt-get update` pid 813) chạy từ 09:14Z; index refresh tới
  ~09:29Z, cài đặt 09:29–09:36Z, xong ~09:36:09Z (0 tiến trình apt lúc
  09:40:15Z; dpkg.log ổn định 1.510 dòng lúc 09:40:15Z + 09:40:26Z +
  09:42:35Z). Live **784 → 956**, snapshot re-reseed 09:36:09Z (49.677 B,
  md5 `5c25c9b0`), live == snapshot; `dpkg -l` 961 dòng; webkit CÓ lại
  (libwebkitgtk-6.0-4 + libjavascriptcoregtk-6.0-1). **Đính chính forecast
  T5-204:** "live 784 → 890" là SAI — replay khôi phục TOÀN BỘ intent ghi
  được (172 tên cài được), không chỉ 106 gói của repair gần nhất; 890 =
  784 + 106 chỉ đúng nếu chỉ tính repair #135. Xem §4.
- **1 tên cũ không cài được — libevent-2.1-7 (F-205-T5-4, MỚI, đã tìm ra
  nguyên nhân):** `apt-cache policy` → Installed (none), Candidate (none) —
  gói đã đổi tên thành **libevent-2.1-7t64** trong Ubuntu 24.04 (time_t 64-bit);
  -t64 ĐÃ được replay cài (2.1.12-stable-9ubuntu2.2) và `ldconfig -p` thấy
  libevent-2.1.so.7; bộ repair-106 dùng tên -t64 nên 106/106 đủ. Chức năng
  đủ; chỉ tên trong ledger là cũ. Không có dấu vết "FAILED to install" trong
  term.log/journal — cơ chế bỏ qua tên này thuộc host-side (xem §4).
- **Không có báo động:** không có replay append, không có fold sai, không có
  reseed ghi delta, không có apt/dpkg lạ ngoài replay của host. Ledger md5
  `1218397e` giữ nguyên suốt phiên 09:19–09:42Z, kể cả trong lúc replay cài đặt.

## §2. KHÔNG CÓ repair #136/#137/#138 (bằng chứng vắng mặt)

Ledger hiện tại chỉ có 1 dòng compacted duy nhất (ts 1795823718 = repair #135,
23:55:18Z 27/11) — mọi kiểm dưới đây chạy bằng `hidden_files/round205-t5/
verify-t5-205.py`, **37/37 PASS**:

| Kiểm | Thực đo | Kết quả |
|---|---|---|
| Không dòng nào ts trong đời #137 (1795843243–1795849996) | chỉ 1 dòng ts 1795823718 | PASS |
| Không dòng nào ts trong đời #138 (1795849996–1795857262) | như trên | PASS |
| Không dòng nào ts sau btime #139 (09:14:22Z) | như trên | PASS |
| Ledger mtime < giờ mở đợt 205 (08:35:51Z = 1795854951) | mtime 01:11:15Z | PASS |
| Không file POSTBOOT nhắc `c19e6a98` (#138) trong `round204-t56/` | 0 file | PASS |
| Không file POSTBOOT nhắc `f05ecfa6` (#139) trong `round204-t56/` | 0 file (thuộc T56-205) | PASS |
| Không apt log repair cho #137/#138 (`t5-postboot-repair-apt-a7ca9a1b/c19e6a98`) | 0 file | PASS |
| Không watcher nào chạy lúc kiểm chốt | ps = 0 (watcher-204 pid 4146 chết cùng reboot #138) | PASS |

- **Vì sao #137 không có repair dù watcher-204 đã chạy trên #137
  (05:44:53Z–07:13:16Z)?** Watcher chỉ repair khi phát hiện lệch — nhưng
  ledger là bằng chứng quyết định: không có append nào trong đời #137, và
  T56-204 cũng không ghi repair #137 nào (POSTBOOT #137 chỉ là cờ
  replay-day-du, không phải cờ repair). T5 không suy đoán thêm về logic
  trigger của watcher — thuộc T56-205.
- **Hệ quả cho số hiệu repair:** số hiệu repair đã xong vẫn là **#135**
  (boot 8ea1f5e3); **#136/#137/#138 KHÔNG CÓ repair**; repair tiếp theo (nếu
  watcher-205 trigger trên #139) sẽ là **#139**.

## §3. Fold ledger vs forecast T5-204 §3 — NHÁNH 2 XÁC NHẬN

| Kiểm | Kỳ vọng (forecast) | Thực đo | Kết quả |
|---|---|---|---|
| Ledger hiện tại | 1 dòng (không repair #137 → không dòng 2 mới) | 1 dòng, 3.107 B, md5 `1218397e`, mtime 01:11:15Z | PASS |
| ts dòng compacted | 1795823718 (giữ nguyên) | 1795823718 = 23:55:18Z | PASS |
| added / removed | 173 / 0 | 173 (không trùng lặp) / 0 | PASS |
| added == compacted cũ (0213b58d) | tập bằng nhau | only-cur = [] only-arch1 = []; thứ tự list giống hệt | PASS |
| Chỉ khác compacted cũ ở ts | — | event/v/removed/added giống; ts 1795814889 → 1795823718 (từ fold #136) | PASS |
| Re-fold ledger hiện tại | byte-identical (idempotence) | byte-identical, rc 0 | PASS |
| Nhánh 1 (fold dòng 2 #137) | — | KHÔNG ÁP DỤNG — không có repair #137, không có dòng 2 để fold | PASS |

**Chuỗi fold (đúng thiết kế, tiếp nối §3 T5-204 — không có bước mới đợt này):**
fold cuối cùng vẫn là bước 5 của T5-204: **01:11:15Z trên #136 (preflight,
boot+82 s):** fold [compacted ts 1795814889/173 + dòng 2 #135 ts 1795823718/
106] → compacted ts **1795823718**, added 173. Không có fold nào sau đó
(mtime ledger 01:11:15Z đứng yên qua #137, #138, #139).
- **Quy tắc đối chiếu đứng (F-200-T5-3):** tiếp tục đối chiếu ledger theo NỘI
  DUNG dòng compacted (added 173 + ts = ts repair mới nhất), không đếm số
  dòng, không so md5 với bản cũ.
- **Dự báo cho T5-206:** nếu host fold dòng 2 #139 về 1 dòng (sau repair
  #139, nếu có), compacted mới sẽ có ts = ts repair #139, added 173 (trừ khi
  host sửa tên libevent-2.1-7 → -t64, xem F-205-T5-4), 3.107 B (chỉ ts đổi).
  Nếu không có repair #139, compacted giữ nguyên ts 1795823718.

## §4. Reseed #139 + replay DONE (784 → 956, 172/173)

**Reseed (trước replay #139):**
- Dòng thời gian (boot f05ecfa6, btime 09:14:22Z): 09:14:42Z dpkg.log reset 2
  dòng `startup packages configure`; 09:14:42Z dpkg-state.txt reseed **784
  dòng** (40.401 B, md5 `69dc2350` — giống hệt dpkg-state-137-prereplay);
  09:24Z verify: live `dpkg-query -W` = 784 gói, snapshot = 784 dòng, **set
  (tên, phiên-bản) bằng nhau tuyệt đối**, cả 784 dòng đều `install ok installed`.
- Reseed không sinh delta line: ledger mtime vẫn 01:11:15Z = reseed silenced
  đúng thiết kế — lần thứ năm liên tiếp (sau #130, #133, #135, #137).
- `/var/log/apt` không tồn tại trước replay trên boot này (quan sát 09:19Z —
  như #130/#133/#135/#137 trước repair).
- **Cell khởi động KHÔNG chậm đợt này (F-205-T5-5):** reseed lúc boot+20 s,
  trái với #137 boot+899 s (F-204-T5-3). Trễ ~43 phút nằm ở khâu giao việc
  (lượt cron mở 08:35:51Z, task T5 tới 09:18:20Z) + reboot 09:14:22Z chen
  giữa — không phải cell khởi động chậm sau boot.

**Replay #139 (preflight-opportunistic, pid 792):**
- 09:14Z bắt đầu; `apt-get update` pid 813 còn chạy lúc 09:29:39Z (index
  refresh > 15 phút); cài đặt 09:29–09:36Z; xong ~09:36:09Z (dòng dpkg.log
  cuối; 0 tiến trình apt lúc 09:40:15Z; dpkg.log ổn định 1.510 dòng).
- Sau replay: live **956** = snapshot **956**, set bằng nhau tuyệt đối;
  snapshot re-reseed 09:36:09Z (49.677 B, md5 `5c25c9b0`); `dpkg -l` 961
  dòng (= 956 gói + 5 dòng header); **dpkg.log 1.510 dòng + `dpkg -l` 961
  dòng — Y HỆT footprint replay #137** (T56-204: dpkg 1.510, `dpkg -l` 961).
- added 173: cài được **172**; bộ repair-106: **106/106** (dùng tên -t64);
  webkit CÓ (libwebkitgtk-6.0-4 + libjavascriptcoregtk-6.0-1).
- Ledger KHÔNG ĐỔI trong suốt lúc replay chạy (md5 `1218397e` giữ nguyên
  09:19–09:42Z; snapshot/live khớp nhau sau mỗi lần reseed của replay) —
  recorder của replay bị silenced theo thiết kế.

**libevent-2.1-7 — tên cũ duy nhất không cài được (F-205-T5-4):**
- `apt-cache policy libevent-2.1-7`: Installed (none), Candidate (none).
  Gói đã đổi tên thành `libevent-2.1-7t64` (Ubuntu 24.04, time_t 64-bit);
  replay ĐÃ cài -t64 (2.1.12-stable-9ubuntu2.2 — thấy trong history.log) và
  `ldconfig -p` thấy libevent-2.1.so.7. Tên cũ này nằm trong compacted 173 từ
  entry cũ (trước đợt chuyển đổi tên); bộ repair gần nhất (#129–#135) đã dùng
  tên -t64.
- Không tìm thấy dấu vết "Unable to locate" / "FAILED to install" cho tên này
  trong `/var/log/apt/term.log` hay journal từ 09:14:22Z — hai khả năng
  host-side: (i) preflight lọc tên không resolve được khi lập danh sách cài;
  (ii) stderr của replay không ghi vào file T5 đọc được. T5 không xác minh
  được cơ chế (chỉ đọc) — ghi là câu hỏi mở cho parent/host, KHÔNG phải báo
  động (chức năng đủ, ledger nguyên vẹn).
- Hệ quả: live sau replay là **956, không phải 957** — và con số này cũng
  đúng cho #137 (dpkg -l 961 dòng của T56-204 = 956 gói + 5 header). **Đính
  chính forecast T5-204 "live 784 → 890":** 890 = 784 + 106 chỉ tính repair
  gần nhất; replay khôi phục toàn bộ intent (172 tên cài được) nên live đúng
  là 956.

## §5. Findings F-205-T5-n + trạng thái replay/W1

- **F-205-T5-1 (chính): KHÔNG CÓ repair #136/#137/#138.** Ledger 1 dòng duy
  nhất ts 1795823718 (repair #135); không dòng nào trong đời #137/#138/#139;
  không POSTBOOT #138/#139; không apt log repair #137/#138; không watcher.
- **F-205-T5-2: forecast T5-204 §3 nhánh 2 XÁC NHẬN** (không repair #137 →
  compacted giữ nguyên ts 1795823718, added 173, 3.107 B). Nhánh 1 không áp dụng.
- **F-205-T5-3: reseed #139 silenced ĐÚNG (lần thứ 5 liên tiếp) + replay
  #139 DONE 172/173, footprint y hệt #137** (dpkg.log 1.510, `dpkg -l` 961,
  live 956; webkit CÓ; ledger không đổi trong lúc replay).
- **F-205-T5-4 (MỚI — tên cũ trong ledger): libevent-2.1-7 không còn
  candidate** (đổi tên thành -t64; -t64 đã cài, libevent-2.1.so.7 có mặt).
  Chức năng đủ; chỉ tên trong ledger là cũ. Đề xuất host đổi tên entry này
  trong ledger (hoặc replay dung nạp tên không resolve được) — T5 KHÔNG tự
  sửa ledger (chỉ đọc). Nếu không sửa, mọi replay sau vẫn chỉ đạt 172/173.
- **F-205-T5-5 (quan sát MỚI — reboot chen giữa mở đợt và nhận việc):** đợt
  205 mở 08:35:51Z trên #138; reboot 09:14:22Z (#139) xảy ra trước khi T5
  nhận việc 09:18:20Z; lúc 09:19Z chưa có thư mục round205-* nào, tới 09:42Z
  đã có đủ các luồng. Cell khởi động KHÔNG chậm sau boot này (reseed boot+20
  s) — trễ nằm ở khâu giao việc + reboot, không phải F-204-T5-3 tái diễn.
  T10-205/T7-205 xác định mốc run 205 theo đĩa (tiền lệ F-204-T10-4).
- **F-205-T5-6 (quan sát — replay-watch-204.log ghi boot sai sau reboot):**
  poll cuối 07:13:40Z vẫn ghi `boot=a7ca9a1b` DÙ reboot #138 đã xảy ra
  07:13:16Z (file mtime 07:13:40Z > giờ reboot). Script cache boot id lúc
  khởi động và tiến trình ghi log sống ngoài cell nên không chết cùng reboot
  → nhãn boot của nó không đáng tin sau reboot. Điều này KHÔNG bác bỏ #138
  (T10-204: SIGTERM phiên exec + daemon T9 khởi động lại 07:16:09Z + probe
  headroom #138 boot+44 s/+86 s). T56-205 lưu ý khi đọc log watcher cũ.
- **F-205-T5-7 (sai số của chính T5-205, đã sửa TRƯỚC khi chạy):** epoch giờ
  mở đợt 205 gõ sai lần đầu trong script (1795856151 thay vì 1795854951 —
  lệch đúng 1.200 s = 20 phút; cùng họ F-201-T5-4/F-202-T5-5/F-203-T5-5/
  F-204-T5-6); đã kiểm bằng `date -d` và sửa TRƯỚC khi chạy script — kết quả
  37/37 PASS không bị ảnh hưởng. Bài học (đứng): ghi epoch bằng `date -d` từ
  timestamp thực đo, không tính tay.
- **W1 — 0 chồng lấn:** cả hai đường W1-ACTIVE (`hidden_files/round205-t4/
  W1-ACTIVE` và `~/workspace/repo-1/W1-ACTIVE`) đều VẮNG lúc bắt đầu (09:18Z)
  và lúc đóng (09:42:35Z); T5 chỉ chạy lệnh đọc nhẹ + fold trên bản sao (file
  3–5 KB) + `apt-cache policy` đọc, không chạy apt, không ghi file nào ngoài
  thư mục làm việc của mình (`hidden_files/round205-t5/`). Mọi chồng lấn
  (nếu có) đều đã tự báo ở đây: KHÔNG CÓ.
- **F-199-T56-9 vẫn ĐÓNG.** Quy tắc giám sát giữ nguyên: repair append là
  BÌNH THƯỜNG; chỉ báo động khi replay append dòng hoặc repair không append;
  đối chiếu fold theo nội dung dòng compacted (added 173 + ts = ts repair mới
  nhất), không so md5 cũ.

## §6. Đề xuất cho parent (quyết ở aggregate 205)

- (a) Chấp nhận kết luận T5-205: KHÔNG CÓ repair #136/#137/#138; fold ledger
  vs forecast T5-204 §3 nhánh 2 XÁC NHẬN (compacted giữ nguyên ts 1795823718,
  added 173, 3.107 B); reseed #139 silenced ĐÚNG (lần thứ 5); replay #139
  DONE 172/173, footprint y hệt #137; KHÔNG CÓ BÁO ĐỘNG.
- (b) Giữ nguyên quy tắc giám sát (T5-200 §6(c) + F-200-T5-3): đối chiếu fold
  theo NỘI DUNG dòng compacted (added 173 + ts = ts repair mới nhất), không
  so md5 với bản cũ.
- (c) Ghi nhận số hiệu repair đã xong vẫn là **#135** (boot 8ea1f5e3);
  **#136/#137/#138 KHÔNG CÓ repair**; repair tiếp theo (nếu watcher-205
  trigger trên #139) sẽ là **#139**. Đính chính forecast T5-204: live sau
  replay là **956** (784 + 172 cài được), không phải 890.
- (d) Xem xét F-205-T5-4: host đổi tên entry ledger `libevent-2.1-7` →
  `libevent-2.1-7t64` (hoặc replay dung nạp tên không resolve được) để replay
  đạt 173/173; nếu không sửa, mọi replay sau vẫn dừng ở 172/173 (chức năng
  vẫn đủ — không phải báo động).
- (e) POSTBOOT #138 không còn làm tươi được (boot đã qua — như #136);
  T56-205 làm POSTBOOT trên boot hiện tại #139 thay vì #138 (giao (r)-204 (4)
  viết trước khi #139 xuất hiện; parent/T56 lưu ý).
- (f) Không có thay đổi code nào từ T5-205 (chỉ kiểm tra đọc).

## §7. Batch stage

- 1 file mới: `docs/PHASE9_ROUND205_T5_LIMITS.md` (< 37.768 B).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round205-t5-recorder.txt`
  (NUL-delimited, 1 entry, có byte NUL cuối).
- KHÔNG stage file làm việc trong `hidden_files/round205-t5/` (script kiểm +
  output + bản sao ledger/snapshot/dpkg.log pre/post-replay + fold — chỉ để
  tham chiếu, T10 đối chiếu).
- Chờ push: đợt 204 = 13/39/38/31 (theo aggregate 204 §14.2) + đợt 205
  (sau khi T10-205 đếm lại bằng dedup toàn cục) + 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
