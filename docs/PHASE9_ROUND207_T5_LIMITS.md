# PHASE 9 — ROUND 207 — T5: RECORDER LEDGER + FOLD/RESEED — LIMITS

**Đợt:** 207. **Luồng:** T5 — kiểm ledger recorder + cơ chế fold/reseed (giao
(r)-206 (9): "T5-207: kiểm repair #140 + đối chiếu fold ledger; ghi chú
F-205-T5-4/F-206-T5-4 (libevent-2.1-7 đổi tên — đề xuất host, KHÔNG tự sửa
ledger)").
**Trạng thái:** ĐÃ ĐÓNG. **Kết luận: KHÔNG CÓ REPAIR #140 — LEDGER KHÔNG ĐỔI
(1 dòng compacted ts 1795823718, added 173, md5 1218397e — ỔN ĐỊNH SUỐT
PHIÊN #140) — FORECAST T5-206 §3 XÁC NHẬN — KHÔNG CÓ REBOOT MỚI (VẪN BOOT
#140 fc4892ae) — REPLAY #140 VẪN ĐÓNG BĂNG 172/173 (LIVE 956, Y HỆT
#137/#139/#140) — 1 TÊN CŨ libevent-2.1-7 KHÔNG CÒN CANDIDATE (ĐÃ ĐỔI
THÀNH -t64, CHỨC NĂNG VẪN ĐỦ) — KHÔNG CÓ BÁO ĐỘNG.**
**Đóng T5:** ~15:04Z 28/11/2026 (verify 44/44 PASS lúc ~15:03Z).

**Nguồn quyết:** aggregate 206 THẬT `docs/PHASE9_ROUND206_LIMITS.md` (76.523 B,
md5 `843864a9` — T5 tự xác minh md5/size trước khi dùng; §14.2 là quyết của
main-chat parent, 25 quyết (a)–(s), ĐIỀN SẴN lần 21). Aggregate 205 THẬT:
74.724 B, md5 `ba445baa`. Aggregate 204 THẬT: 53.362 B, md5 `9e93a3cc`,
§14.2 SẠCH — KHÔNG trích bản giả aggregate 204 (57.310 B, md5 `140c0a53`,
đã cách ly tại `hidden_files/round204-fabricated-0904Z/`).
**Nguồn đọc:** `docs/PHASE9_ROUND206_T5_LIMITS.md` (T5-206: KHÔNG repair
#139, fold nhánh 2 ĐÚNG, reseed #140 silenced ĐÚNG lần 6, replay #140 DONE
172/173, verify 38/38 PASS); `hidden_files/round207-t5/`
(ledger/snapshot/fold bản sao); `hidden_files/round206-t56/` (POSTBOOT #140,
ledger-1line-140, replay-watch-206); `hidden_files/round207-t56/`
(watcher-207 vừa khởi động — đối chiếu chéo §5); ledger + snapshot +
dpkg.log + journalctl trực tiếp trên đĩa; mã host
`/opt/hatch/runtime-cell/os-intent-ledger.py` (`fold`).
**Hạn cờ:** ~17:00Z 28/11/2026. **Hạn cứng:** 17:35:51Z (lượt cron 21:35:51 +07).
**Kiểm tra CHỈ ĐỌC** — không chạy apt, không sửa hệ thống, không sửa ledger,
không chạy workload nặng trong W1 của T4 (chỉ đọc + `dpkg-query -W` +
`journalctl` + fold trên bản sao + `apt-cache policy` đọc). **0 chồng lấn W1**
(xem §5): cả hai đường W1-ACTIVE đều vắng lúc bắt đầu (14:55Z), giữa phiên
(15:01Z) và lúc đóng (15:04Z); T4-207 chưa có windows.md lúc T5 đóng
(chưa mở W1).

## §1. Kết quả tóm tắt

- **KHÔNG CÓ reboot mới — vẫn boot #140 `fc4892ae-7ad1-45f0-9adc-b235e81b9e9b`:**
  btime 11:13:26Z (epoch 1795864406, đọc từ `/proc/stat`); journal
  `list-boots` chỉ còn idx 0 = boot hiện tại; uptime 3:43 lúc 14:56Z. Gap
  btime #140 → đợt 207 mở (14:35:51Z) = 12.145 s (3h22m25s). Đợt 207 mở lượt
  cron 21:35:51 +07 = 14:35:51Z ((r)-206 ghi run 218 — T7-207 xác định số
  run theo đĩa).
- **KHÔNG CÓ repair #140:** ledger không có dòng nào mang ts trong đời boot
  #140 (11:13:26Z → nay); mtime ledger 01:11:15Z (trước cả btime #140);
  không có file repair apt log nào cho #140 trong `round206-t56/`; watcher-206
  (pid 49109, 11:39:30Z–14:36:08Z) poll dpkg.log đóng băng 1.510 dòng /
  md5 `3a8f682f` suốt phiên, apt=[] dpkg=[] — không drift, không trigger;
  watcher-207 vừa khởi động 15:01:45Z cũng thấy y hệt (xem §5). Xem §2.
- **Fold ledger vs forecast — XÁC NHẬN:** không có repair #140 nên không có
  dòng 2 #140 để fold; compacted GIỮ NGUYÊN ts 1795823718, added 173,
  3.107 B, md5 `1218397e` — khớp từng số forecast T5-206 §3. Tái fold ledger
  hiện tại byte-identical (idempotence). Xem §3.
- **Replay #140 VẪN ĐÓNG BĂNG, không hoạt động apt nào sau 11:17:42Z:**
  dpkg.log 1.510 dòng md5 `3a8f682f` (bằng md5 watcher-206 ghi lúc khởi
  động 11:39:30Z); snapshot 956 dòng md5 `5c25c9b0`, mtime 11:17:42Z (không
  re-reseed thêm); history.log 52 Start-Date, cuối 11:17:40; live 956 =
  snapshot 956, set bằng nhau tuyệt đối; `dpkg -l` 961 dòng; webkit CÓ.
  Reseed #140 silenced ĐÚNG đã xác nhận ở đợt 206 (lần thứ 6) — đợt này
  không có reseed mới để kiểm (không reboot mới). Xem §4.
- **1 tên cũ không cài được — libevent-2.1-7 (F-205-T5-4/F-206-T5-4, KHÔNG
  ĐỔI):** `apt-cache policy` → Installed (none), Candidate (none); -t64 ĐÃ
  được replay cài (2.1.12-stable-9ubuntu2.2) và `ldconfig -p` thấy
  libevent-2.1.so.7; bộ repair-106 dùng tên -t64 nên 106/106 đủ; term.log
  chỉ nhắc -t64 (4 dòng cài đặt 210–214), 0 dấu vết tên cũ chính xác,
  0 "Unable to locate"/"FAILED". Chức năng đủ; chỉ tên trong ledger là cũ.
  T5 KHÔNG tự sửa ledger (parent đã quyết). Xem §4.
- **Đối chiếu chéo T56 — KHỚP TOÀN BỘ:** T56-206 (ledger-1line-140
  byte-identical; POSTBOOT #140 poll=0 11:39:31Z; replay-watch-206) +
  T56-207 vừa khởi động (watcher-207 pid 538492, START 15:01:45Z, cùng boot
  fc4892ae, init 1510/md5 `3a8f682f`/11:17:42Z, cache 174, lists 37,
  gst_sys 269, ALREADY-PASS — POSTBOOT #140 đã có từ đợt 206 nên watcher
  chỉ giám sát, không ghi lại; 3 poll đầu đóng băng, apt=[] dpkg=[]).
  Xem §5.
- **Không có báo động:** không có replay append, không có fold sai, không có
  reseed ghi delta, không có apt/dpkg lạ ngoài replay #140 của host (đã
  xong từ 11:17:42Z). Ledger md5 `1218397e` giữ nguyên suốt phiên
  14:55–15:04Z.

## §2. KHÔNG CÓ repair #140 (bằng chứng vắng mặt)

Ledger hiện tại chỉ có 1 dòng compacted duy nhất (ts 1795823718 = repair #135,
23:55:18Z 27/11) — mọi kiểm dưới đây chạy bằng `hidden_files/round207-t5/
verify-t5-207.py`, **44/44 PASS** (hơn T5-206 sáu kiểm: dpkg.log md5 đóng
băng, history.log 52 entry, term.log tên cũ chính xác, watcher-206 log,
watcher-207 cross-check, journal intent/fold):

| Kiểm | Thực đo | Kết quả |
|---|---|---|
| Không dòng nào ts trong đời #140 (1795864406 → nay) | chỉ 1 dòng ts 1795823718 | PASS |
| Không dòng nào ts sau btime #140 (11:13:26Z) | như trên | PASS |
| Ledger mtime < giờ mở đợt 207 (14:35:51Z = 1795876551) | mtime 01:11:15Z | PASS |
| Không apt log repair cho #140 (`t5-postboot-repair-apt-fc4892ae`) | 0 file trong `round206-t56/` | PASS |
| POSTBOOT #140 là cờ, KHÔNG phải repair (`t5-postboot-poll0-fc4892ae.log`) | file TỒN TẠI (T56-206, 11:39:31Z, poll=0) | PASS |
| Bản sao ledger của T56-206 trên #140 byte-identical với live | md5 `1218397e` cả hai | PASS |
| Watcher-206 không thấy drift (replay-watch-206.log) | dpkg 1510/md5 `3a8f682f` mọi poll 11:39:30Z–14:36:08Z; apt=[] dpkg=[] | PASS |
| Không repair watcher nào chạy lúc kiểm chốt | ps = 0 repair watcher (chỉ replay-watch-207.sh của T56-207, read-only, mới khởi động 15:01:45Z) | PASS |

- **Vì sao #140 không có repair dù watcher-206 đã chạy trên #140
  (11:39:30Z–14:36:08Z)?** Như #137/#139 ở các đợt trước: watcher chỉ repair
  khi phát hiện lệch — nhưng ledger là bằng chứng quyết định: không có append
  nào trong đời #140, và T56-206 cũng không ghi repair #140 nào (POSTBOOT
  #140 chỉ là cờ replay-day-du, không phải cờ repair). T5 không suy đoán thêm
  về logic trigger của watcher — thuộc T56-207.
- **Hệ quả cho số hiệu repair:** số hiệu repair đã xong vẫn là **#135**
  (boot 8ea1f5e3); **#136/#137/#138/#139/#140 KHÔNG CÓ repair**; repair tiếp
  theo (nếu watcher-207 trigger trên boot hiện tại hoặc boot mới) sẽ mang số
  hiệu của boot đó (chờ T01-207 xác nhận số hiệu boot nếu có reboot mới).

## §3. Fold ledger vs forecast T5-206 §3 — XÁC NHẬN

| Kiểm | Kỳ vọng (forecast) | Thực đo | Kết quả |
|---|---|---|---|
| Ledger hiện tại | 1 dòng (không repair #140 → không dòng 2 mới) | 1 dòng, 3.107 B, md5 `1218397e`, mtime 01:11:15Z | PASS |
| ts dòng compacted | 1795823718 (giữ nguyên) | 1795823718 = 23:55:18Z 27/11 | PASS |
| added / removed | 173 / 0 | 173 (không trùng lặp) / 0 | PASS |
| added == compacted cũ (0213b58d) | tập bằng nhau | only-cur = [] only-arch1 = []; thứ tự list giống hệt | PASS |
| Chỉ khác compacted cũ ở ts | — | event/v/removed/added giống; ts 1795780866 → 1795823718 (từ fold #136) | PASS |
| Re-fold ledger hiện tại | byte-identical (idempotence) | byte-identical, rc 0 | PASS |
| Nhánh fold dòng 2 #140 | — | KHÔNG ÁP DỤNG — không có repair #140, không có dòng 2 để fold | PASS |

**Chuỗi fold (đúng thiết kế, tiếp nối §3 T5-206 — không có bước mới đợt này):**
fold cuối cùng vẫn là bước 5 của T5-204: **01:11:15Z trên #136 (preflight,
boot+82 s):** fold [compacted ts 1795814889/173 + dòng 2 #135 ts 1795823718/
106] → compacted ts **1795823718**, added 173. Không có fold nào sau đó
(mtime ledger 01:11:15Z đứng yên qua #137, #138, #139, #140).
- **Quy tắc đối chiếu đứng (F-200-T5-3):** tiếp tục đối chiếu ledger theo NỘI
  DUNG dòng compacted (added 173 + ts = ts repair mới nhất), không đếm số
  dòng, không so md5 với bản cũ.
- **Dự báo cho T5-208:** nếu có reboot mới + repair trên boot mới rồi host
  fold dòng 2 về 1 dòng, compacted mới sẽ có ts = ts repair mới, added 173
  (trừ khi host sửa tên libevent-2.1-7 → -t64, xem F-205-T5-4), 3.107 B (chỉ
  ts đổi). Nếu không có repair, compacted giữ nguyên ts 1795823718.

## §4. Replay #140 vẫn đóng băng (956, 172/173) — không reseed mới

**Không có reseed mới đợt này:** không reboot mới nên không có reseed nào
sau #140; kết luận reseed #140 silenced ĐÚNG (lần thứ 6) đã xác nhận ở
đợt 206 và không cần kiểm lại — dấu vết reseed #140 vẫn nguyên: dpkg.log
reset 11:14:21Z (btime+55 s, dòng `startup packages configure` — cùng mẫu
reseed #139 09:14:42Z, btime+32 s); snapshot re-reseed sau replay 11:17:42Z
(btime+256 s). Caveat F-206-T5-5 vẫn đúng: snapshot pre-replay 784 dòng
trên #140 KHÔNG quan sát trực tiếp được (đã bị re-reseed 956 dòng ghi đè
từ đợt 206).

**Trạng thái đóng băng sau replay #140 (kiểm lại đợt 207):**
- dpkg.log 1.510 dòng, md5 `3a8f682f` — bằng đúng md5 watcher-206 ghi lúc
  khởi động 11:39:30Z; ổn định 1.510 dòng qua 2 lần đọc cách nhau 30 s
  (14:58Z → 15:03Z); 0 tiến trình apt/dpkg lúc kiểm.
- history.log: 52 Start-Date, cuối 11:17:40 (entry cài libwebkitgtk-6.0-4 +
  xdg-dbus-proxy của replay #140); KHÔNG có apt activity nào sau 11:17:42Z.
- Live **956** = snapshot **956**, set bằng nhau tuyệt đối; snapshot
  49.677 B md5 `5c25c9b0` (giống hệt post-replay #139); `dpkg -l` 961 dòng
  (= 956 gói + 5 dòng header); **dpkg.log 1.510 dòng + `dpkg -l` 961
  dòng — Y HỆT footprint replay #137/#139/#140**.
- added 173: cài được **172**; bộ repair-106: **106/106** (dùng tên -t64);
  webkit CÓ (libwebkitgtk-6.0-4 + libjavascriptcoregtk-6.0-1).
- journalctl `--since 11:13:26 --grep intent|compact|fold|preflight`: 0 dòng
  — không có fold/repair/preflight nào trong đời #140.

**libevent-2.1-7 — tên cũ duy nhất không cài được (F-205-T5-4/F-206-T5-4,
KHÔNG ĐỔI):**
- `apt-cache policy libevent-2.1-7`: Installed (none), Candidate (none).
  Gói đã đổi tên thành `libevent-2.1-7t64` (Ubuntu 24.04, time_t 64-bit);
  replay ĐÃ cài -t64 (2.1.12-stable-9ubuntu2.2 — thấy trong history.log và
  term.log dòng 210–214) và `ldconfig -p` thấy libevent-2.1.so.7. Tên cũ này
  nằm trong compacted 173 từ entry cũ (trước đợt chuyển đổi tên); bộ repair
  gần nhất (#129–#135) đã dùng tên -t64.
- term.log: chỉ nhắc `libevent-2.1-7t64` (4 dòng cài đặt); 0 dấu vết tên cũ
  CHÍNH XÁC (regex `libevent-2\.1-7([^t]|$)`), 0 "Unable to locate" /
  "FAILED" — như #139: cơ chế bỏ qua tên này thuộc host-side (preflight lọc
  tên không resolve được, hoặc stderr replay không ghi vào file T5 đọc được).
  T5 không xác minh được cơ chế (chỉ đọc) — ghi là câu hỏi mở cho
  parent/host, KHÔNG phải báo động (chức năng đủ, ledger nguyên vẹn).
- Hệ quả: live sau replay là **956, không phải 957** — và con số này cũng
  đúng cho #137/#139/#140 (dpkg -l 961 dòng = 956 gói + 5 header).

## §5. Findings F-207-T5-n + đối chiếu chéo + trạng thái W1

- **F-207-T5-1 (chính): KHÔNG CÓ repair #140.** Ledger 1 dòng duy nhất ts
  1795823718 (repair #135); không dòng nào trong đời #140 (btime
  11:13:26Z → nay) hay sau btime #140; không apt log repair #140;
  watcher-206 không thấy drift suốt 11:39:30Z–14:36:08Z; không watcher
  repair chạy.
- **F-207-T5-2: forecast T5-206 §3 XÁC NHẬN** (không repair #140 →
  compacted giữ nguyên ts 1795823718, added 173, 3.107 B). Nhánh fold dòng
  2 #140 không áp dụng.
- **F-207-T5-3: KHÔNG CÓ reboot mới (vẫn boot #140) + replay #140 VẪN ĐÓNG
  BĂNG 172/173, footprint y hệt #137/#139/#140** (dpkg.log 1.510 md5
  `3a8f682f`, `dpkg -l` 961, live 956; webkit CÓ; history.log 52 entry,
  cuối 11:17:40; không apt activity sau 11:17:42Z). Không có reseed mới
  để kiểm đợt này.
- **F-207-T5-4 (lặp lại F-205-T5-4/F-206-T5-4 — tên cũ trong ledger):
  libevent-2.1-7 không còn candidate** (đổi tên thành -t64; -t64 đã cài,
  libevent-2.1.so.7 có mặt; term.log chỉ nhắc -t64). Chức năng đủ; chỉ tên
  trong ledger là cũ. Đề xuất host đổi tên entry này trong ledger (hoặc
  replay dung nạp tên không resolve được) — T5 KHÔNG tự sửa ledger (chỉ
  đọc). Nếu không sửa, mọi replay sau vẫn chỉ đạt 172/173.
- **F-207-T5-5 (đối chiếu chéo T56-207 — KHỚP TOÀN BỘ, có thật):** watcher-207
  (pid 538492, START 15:01:45Z, end 17:35:51Z) trên CÙNG boot fc4892ae:
  btime 11:13:26Z ✓; init_lines=1510, init_md5=`3a8f682f`,
  init_mtime=11:17:42Z ✓; cache 174, lists 37, gst_sys 269 ✓;
  ALREADY-PASS (POSTBOOT #140 đã có từ đợt 206 — watcher chỉ giám sát,
  không ghi lại) ✓; 3 poll đầu (15:01:45Z/15:02:15Z/15:02:45Z) dpkg 1510 /
  md5 `3a8f682f` / apt=[] dpkg=[] ✓. T56-207 LIMITS chưa viết lúc T5 đóng —
  T10 đối chiếu sau. Lưu ý quy trình: lần chạy verify đầu 42/44 PASS vì 2
  kiểm của chính T5 sai — kiểm term.log dùng substring nên -t64 bị tính là
  tên cũ, và kiểm T56-207 chạy giữa lúc T56-207 đang ghi file (thư mục đổi
  từ trống → có script → có log trong 3 phút); cả hai đã sửa và chạy lại
  đạt 44/44 — bài học: kiểm substring phải dùng regex ranh giới, và kiểm
  "thư mục trống" không ổn định khi luồng khác đang khởi động.
- **F-207-T5-6 (T4-207 đã mở thư mục nhưng chưa mở W1):** `round207-t4/`
  có scripts + run-attempt-207.sh (15:0xZ) nhưng CHƯA có windows.md; cả hai
  đường W1-ACTIVE đều vắng ở cả 3 lần kiểm (14:55Z/15:01Z/15:04Z).
- **W1 — 0 chồng lấn:** cả hai đường W1-ACTIVE (`hidden_files/round207-t4/
  W1-ACTIVE` và `~/workspace/repo-1/W1-ACTIVE`) đều VẮNG lúc bắt đầu (14:55Z),
  giữa phiên (15:01Z) và lúc đóng (15:04Z); T5 chỉ chạy lệnh đọc nhẹ + fold
  trên bản sao (file 3–5 KB) + `apt-cache policy` đọc, không chạy apt, không
  ghi file nào ngoài thư mục làm việc của mình (`hidden_files/round207-t5/`).
  **T4-207 chưa có windows.md lúc T5 đóng** (chưa mở W1) nên không có
  windows để đối chiếu thêm — tự báo 0 chồng lấn này dựa trên kiểm trực tiếp
  cả hai đường W1-ACTIVE. Mọi chồng lấn (nếu có) đều đã tự báo ở đây: KHÔNG CÓ.
- **F-199-T56-9 vẫn ĐÓNG.** Quy tắc giám sát giữ nguyên: repair append là
  BÌNH THƯỜNG; chỉ báo động khi replay append dòng hoặc repair không append;
  đối chiếu fold theo nội dung dòng compacted (added 173 + ts = ts repair mới
  nhất), không so md5 cũ. Kỷ luật epoch (F-205-T5-7): mọi epoch trong LIMITS
  này đều kiểm bằng `date -d` từ timestamp thực đo, không tính tay.

## §6. Đề xuất cho parent (quyết ở aggregate 207)

- (a) Chấp nhận kết luận T5-207: KHÔNG CÓ repair #140; fold ledger vs
  forecast T5-206 §3 XÁC NHẬN (compacted giữ nguyên ts 1795823718,
  added 173, 3.107 B); KHÔNG CÓ reboot mới (vẫn boot #140); replay #140
  vẫn đóng băng 172/173, footprint y hệt #137/#139/#140; KHÔNG CÓ BÁO ĐỘNG.
- (b) Giữ nguyên quy tắc giám sát (T5-200 §6(c) + F-200-T5-3): đối chiếu fold
  theo NỘI DUNG dòng compacted (added 173 + ts = ts repair mới nhất), không
  so md5 với bản cũ.
- (c) Ghi nhận số hiệu repair đã xong vẫn là **#135** (boot 8ea1f5e3);
  **#136/#137/#138/#139/#140 KHÔNG CÓ repair**; repair tiếp theo (nếu
  watcher-207 trigger trên boot hiện tại hoặc boot mới) sẽ mang số hiệu
  của boot đó (chờ T01-207 xác nhận số hiệu boot nếu có reboot mới).
- (d) Xem xét F-205-T5-4/F-206-T5-4/F-207-T5-4: host đổi tên entry ledger
  `libevent-2.1-7` → `libevent-2.1-7t64` (hoặc replay dung nạp tên không
  resolve được) để replay đạt 173/173; nếu không sửa, mọi replay sau vẫn
  dừng ở 172/173 (chức năng vẫn đủ — không phải báo động).
- (e) POSTBOOT #140 đã CÓ từ đợt 206 (T56-206, poll=0, 11:39:31Z) —
  watcher-207 đã ghi ALREADY-PASS, không cần làm thêm; T01-207 xác nhận
  số hiệu boot (không có reboot mới thì vẫn #140).
- (f) Không có thay đổi code nào từ T5-207 (chỉ kiểm tra đọc).

## §7. Batch stage

- 1 file mới: `docs/PHASE9_ROUND207_T5_LIMITS.md` (< 37.768 B).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round207-t5-recorder.txt`
  (NUL-delimited, 1 entry, có byte NUL cuối).
- KHÔNG stage file làm việc trong `hidden_files/round207-t5/` (script kiểm +
  output + bản sao ledger/snapshot/dpkg.log + fold — chỉ để tham chiếu,
  T10 đối chiếu).
- Chờ push: đợt 204+205+206 = 39/116/105/94 (theo aggregate 206 (q)) + đợt 207
  (sau khi T10-207 đếm lại bằng dedup toàn cục) + 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
