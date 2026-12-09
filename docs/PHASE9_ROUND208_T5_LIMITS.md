# PHASE 9 — ROUND 208 — T5: RECORDER LEDGER + FOLD/RESEED — LIMITS

**Đợt:** 208. **Luồng:** T5 — kiểm ledger recorder + cơ chế fold/reseed (giao
(r)-207 (9): "T5-208: kiểm repair #141 + đối chiếu fold ledger; ghi chú
F-205-T5-4/F-206-T5-4/F-207-T5-4 (libevent-2.1-7 đổi tên — đề xuất host,
KHÔNG tự sửa ledger)").
**Trạng thái:** ĐÃ ĐÓNG. **Kết luận: KHÔNG CÓ REPAIR #141 TRONG LEDGER —
LEDGER KHÔNG ĐỔI (1 dòng compacted ts 1795823718, added 173, md5 1218397e
— ỔN ĐỊNH SUỐT ĐỜI BOOT #141) — FORECAST T5-207 §3 XÁC NHẬN — REPLAY #141
CHƯA CHẠY LÚC VERIFY (live 784 = base pre-replay, snapshot 784 QUAN SÁT
TRỰC TIẾP LẦN ĐẦU) — HOST REPLAY #141 BẮT ĐẦU 18:28:58Z, ĐANG CHẠY LÚC
T5 ĐÓNG (35/173 lúc 18:31Z, 77/173 lúc 18:32:44Z) — LEDGER VẪN KHÔNG ĐỔI
VÌ REPLAY TẮT RECORDER THEO THIẾT KẾ (F-208-T5-6) — KHÔNG CÓ BÁO ĐỘNG.**
**Đóng T5:** ~18:36Z 28/11/2026 (verify 49/49 PASS lúc 18:24:17Z, trên trạng
thái pre-replay; cập nhật mid-replay tới 18:35:27Z).

**Nguồn quyết:** aggregate 207 THẬT `docs/PHASE9_ROUND207_LIMITS.md` (99.166 B,
md5 `ff28ed36` — T5 tự xác minh md5/size trước khi dùng; §14.2 là quyết của
main-chat parent, 25 quyết (a)–(s), SẠCH lần thứ mười một). Boot #141
`77a13500` đã XÁC NHẬN ở (e)-207, marker 90.
**Nguồn đọc:** `docs/PHASE9_ROUND207_T5_LIMITS.md` (T5-207: KHÔNG repair
#140, fold nhánh 2 không áp dụng, reseed #140 silenced lần 6, replay #140
đóng băng 172/173, verify 44/44 PASS); `hidden_files/round208-t5/`
(ledger/snapshot/dpkg.log bản sao + bản sao log T56-208); `hidden_files/
round207-t56/` (watcher-207, POSTBOOT #140); `hidden_files/round208-t56/`
(watcher-208 + postboot verify/repair #141 — đối chiếu chéo §5); ledger +
snapshot + dpkg.log + journalctl trực tiếp trên đĩa; mã host
`/opt/hatch/runtime-cell/os-intent-ledger.py` (`fold`); payload replay của
host (đọc qua `ps`, xem F-208-T5-6).
**Hạn cờ:** ~20:00Z 28/11/2026. **Hạn cứng:** 20:35:51Z (lượt cron 00:35:51 +07
29/11, run 219).
**Kiểm tra CHỈ ĐỌC** — không chạy apt, không sửa hệ thống, không sửa ledger,
không chạy workload nặng trong W1 của T4 (chỉ đọc + `dpkg-query -W` +
`journalctl` + fold trên bản sao + `apt-cache policy` đọc). **0 chồng lấn W1**
(xem §5): cả hai đường W1-ACTIVE đều vắng lúc bắt đầu (18:15Z), giữa phiên
(18:24Z) và lúc đóng (18:33Z); T4-208 đã mở thư mục nhưng chưa có windows.md
lúc T5 đóng (chưa mở W1).

## §1. Kết quả tóm tắt

- **KHÔNG CÓ reboot mới — vẫn boot #141 `77a13500-7fd9-4e58-827d-aaff577d4710`:**
  btime 16:21:32Z (epoch 1795882892, đọc từ `/proc/stat`); journal
  `list-boots` chỉ còn idx 0 = boot hiện tại; gap btime #140 → #141 =
  18.486 s (5h08m06s — khớp aggregate 207 §1). Đợt 208 mở lượt cron
  00:35:51 +07 29/11 = 17:35:51Z 28/11 (1795887351); gap btime #141 → đợt
  208 mở = 4.459 s (1h14m19s).
- **KHÔNG CÓ repair #141 TRONG LEDGER:** ledger không có dòng nào mang ts
  trong đời boot #141 (16:21:32Z → nay); mtime ledger 01:11:15Z (trước cả
  btime #141); không có file repair apt log nào cho #141 trong
  `round207-t56/`; watcher-208 (pid 256288, START 18:17:56Z) thấy dpkg.log
  đóng băng 2 dòng / md5 `7b80b969` lúc khởi động và trigger EARLY-REPAIR —
  nhưng đó là postboot repair của T56, KHÔNG phải dòng ledger (xem §2/§5).
- **Fold ledger vs forecast — XÁC NHẬN:** không có repair #141 nên không có
  dòng 2 #141 để fold; compacted GIỮ NGUYÊN ts 1795823718, added 173,
  3.107 B, md5 `1218397e` — khớp từng số forecast T5-207 §3. Tái fold ledger
  hiện tại byte-identical (idempotence). Xem §3.
- **Replay #141 CHƯA CHẠY lúc verify (18:24:17Z) — pre-replay 784 QUAN SÁT
  TRỰC TIẾP LẦN ĐẦU:** dpkg.log 2 dòng md5 `7b80b969` (reset reseed
  16:22:31Z, btime+59s); snapshot 784 dòng md5 `69dc2350`, mtime 16:23:01Z
  (btime+89s); live 784 = snapshot 784, set bằng nhau tuyệt đối; `dpkg -l`
  789 dòng; webkit CHƯA CÓ; 0/173 added đã cài; `/var/log/apt/` CHƯA TỒN
  TẠI (cell mới — history.log/term.log chưa có). Caveat F-206-T5-5 (snapshot
  pre-replay 784 trên #140 không quan sát được) ĐÃ ĐƯỢC GIẢI QUYẾT cho #141:
  lần này T5 bắt được snapshot 784 TRƯỚC khi replay chạy. Xem §4.
- **Host replay #141 BẮT ĐẦU 18:28:58Z, ĐANG CHẠY lúc T5 đóng:** payload
  replay của host (preflight-opportunistic, pid 813) — `dpkg --configure -a`
  + cài từng gói trong ledger theo thứ tự; lúc 18:31:00Z đã cài **35/173**
  (live 819, dpkg.log 331 dòng, snapshot re-seed 819); lúc 18:32:44Z
  **77/173** (live 861, dpkg.log 711 dòng). Trong 35 gói đầu có
  `libevent-2.1-7t64` (xem F-208-T5-5); webkit CHƯA tới lượt. Xem §4.
- **Ledger VẪN KHÔNG ĐỔI trong lúc replay chạy (F-208-T5-6):** replay đặt
  `HATCH_OS_INTENT_DIR=/proc/hatch-os-intent-replay-silenced` nên recorder
  DPkg::Post-Invoke TẮT trong lúc replay — cài đặt replay KHÔNG append dòng
  ledger theo thiết kế (tránh tự nuôi ledger phình to mỗi lần reboot). Đây
  là lần đầu T5 đọc được cơ chế này trực tiếp từ payload (qua `ps`).
- **1 tên cũ không cài được — libevent-2.1-7 (F-205-T5-4/F-206-T5-4/
  F-207-T5-4, KHÔNG ĐỔI):** trên #141 pre-replay, `apt-cache policy
  libevent-2.1-7` in RA KHÔNG GÌ (cell mới chưa có apt lists — khác #140:
  Installed/Candidate (none)); `libevent-core-2.1-7t64` ĐÃ CÓ trong base
  784 (2.1.12-stable-9ubuntu2.2) và `ldconfig -p` thấy libevent_core-2.1.so.7;
  ledger chứa CẢ HAI tên `libevent-2.1-7` và `libevent-2.1-7t64` (chi tiết
  MỚI — xem F-208-T5-5). Chức năng đủ; chỉ tên trong ledger là cũ.
  T5 KHÔNG tự sửa ledger (parent đã quyết). Xem §4.
- **Đối chiếu chéo T56-208 — KHỚP TOÀN BỘ (trạng thái pre-replay):**
  watcher-208 init 2/md5 `7b80b969`/16:22:32Z, cache 0, lists 3, gst_sys 0
  — khớp từng số với đo độc lập của T5; postboot verify form-B (exit=1):
  10 gói apt thiếu (gồm libevent-2.1-7t64) + GST hệ thống 0 — cùng trạng
  thái pre-replay T5 đo. T56-208 CHƯA có bản sao ledger (mới khởi động
  18:16Z). Xem §5.
- **Không có báo động:** không có fold sai, không có reseed ghi delta lạ,
  không có apt/dpkg lạ ngoài replay #141 của host (đang chạy đúng) và
  postboot repair của T56-208 (đang chạy `apt-get update`). Ledger md5
  `1218397e` giữ nguyên suốt phiên 18:15–18:33Z.

## §2. KHÔNG CÓ repair #141 trong ledger (bằng chứng vắng mặt)

Ledger hiện tại chỉ có 1 dòng compacted duy nhất (ts 1795823718 = repair #135,
23:55:18Z 27/11) — mọi kiểm dưới đây chạy bằng `hidden_files/round208-t5/
verify-t5-208.py`, **49/49 PASS** lúc 18:24:17Z (hơn T5-207 năm kiểm: boot
#141, gap 18.486 s, cả hai tên libevent trong ledger, postboot-repair-log
không phải ledger append, apt-procs chỉ là update của T56, watcher-208
init, postboot-verify khớp, pre-replay 784 + dpkg.log 2 dòng + apt-dir vắng):

| Kiểm | Thực đo | Kết quả |
|---|---|---|
| Không dòng nào ts trong đời #141 (1795882892 → nay) | chỉ 1 dòng ts 1795823718 | PASS |
| Không dòng nào ts sau btime #141 (16:21:32Z) | như trên | PASS |
| Ledger mtime < giờ mở đợt 208 (17:35:51Z = 1795887351) | mtime 01:11:15Z | PASS |
| Không apt log repair cho #141 (`t5-postboot-repair-apt-77a13500`) | 0 file trong `round207-t56/` | PASS |
| Postboot repair log của T56-208 TỒN TẠI nhưng KHÔNG phải ledger append | `t5-postboot-repair-77a13500.log` có (18:18Z) mà ledger vẫn 1 dòng md5 `1218397e` | PASS |
| Bản sao ledger của T56-206 trên #140 byte-identical với live | md5 `1218397e` cả hai | PASS |
| Watcher-207 không thấy drift, chết theo reboot (replay-watch-207.log) | dpkg 1510/md5 `3a8f682f` mọi poll tới 16:21:49Z; 0 poll trên #141 | PASS |
| Không repair watcher nào chạy lúc kiểm chốt | ps = 0 repair watcher (chỉ replay-watch-208.sh của T56-208, read-only) | PASS |

- **Vì sao #141 (tới lúc verify) không có repair dù watcher-208 đã trigger
  EARLY-REPAIR 18:17:56Z?** Watcher trigger chạy postboot verify form-B
  (exit=1: thiếu 10 gói apt + GST 0) rồi chạy postboot repair: symlink GST
  lại về debroot (269 file, 18:18Z) + `apt-get update` (timeout 1500, bắt
  đầu 18:17Z, VẪN CHẠY lúc T5 đóng). Chưa tới bước `apt-get install` nên
  chưa có gì để recorder ghi — và nếu host replay cài xong trước thì bước
  install của T56 sẽ thấy "already installed", không ghi gì (xem §5/F-208-T5-7).
  T5 không suy đoán thêm về logic trigger của watcher — thuộc T56-208.
- **Hệ quả cho số hiệu repair:** số hiệu repair đã xong vẫn là **#135**
  (boot 8ea1f5e3); **#136/#137/#138/#139/#140/#141 KHÔNG CÓ repair (trong
  ledger)**; repair tiếp theo (nếu có apt foreground ghi intent mới trên
  boot #141) sẽ mang số hiệu của boot đó. **Lưu ý mô hình (F-208-T5-6):**
  host replay KHÔNG tạo dòng ledger (recorder bị tắt trong lúc replay),
  nên "không có repair #141" vẫn đúng ngay cả SAU KHI replay #141 hoàn
  tất — trừ khi một apt foreground (như install của T56) ghi intent mới.

## §3. Fold ledger vs forecast T5-207 §3 — XÁC NHẬN

| Kiểm | Kỳ vọng (forecast) | Thực đo | Kết quả |
|---|---|---|---|
| Ledger hiện tại | 1 dòng (không repair #141 → không dòng 2 mới) | 1 dòng, 3.107 B, md5 `1218397e`, mtime 01:11:15Z | PASS |
| ts dòng compacted | 1795823718 (giữ nguyên) | 1795823718 = 23:55:18Z 27/11 | PASS |
| added / removed | 173 / 0 | 173 (không trùng lặp) / 0 | PASS |
| added == compacted cũ (0213b58d) | tập bằng nhau | only-cur = [] only-arch1 = []; thứ tự list giống hệt | PASS |
| Chỉ khác compacted cũ ở ts | — | event/v/removed/added giống; ts 1795780866 → 1795823718 (từ fold #136) | PASS |
| Re-fold ledger hiện tại | byte-identical (idempotence) | byte-identical, rc 0 | PASS |
| Nhánh fold dòng 2 #141 | — | KHÔNG ÁP DỤNG — không có repair #141, không có dòng 2 để fold | PASS |

**Chuỗi fold (đúng thiết kế, tiếp nối §3 T5-207 — không có bước mới đợt này):**
fold cuối cùng vẫn là bước 5 của T5-204: **01:11:15Z trên #136 (preflight,
boot+82 s):** fold [compacted ts 1795814889/173 + dòng 2 #135 ts 1795823718/
106] → compacted ts **1795823718**, added 173. Không có fold nào sau đó
(mtime ledger 01:11:15Z đứng yên qua #137, #138, #139, #140, #141).
- **Quy tắc đối chiếu đứng (F-200-T5-3):** tiếp tục đối chiếu ledger theo NỘI
  DUNG dòng compacted (added 173 + ts = ts repair mới nhất), không đếm số
  dòng, không so md5 với bản cũ.
- **Dự báo cho T5-209:** nếu replay #141 hoàn tất sạch: live 956
  (784 + 172), webkit CÓ, snapshot re-seed 956 dòng, dpkg.log ~1.510 dòng
  (như #140); ledger VẪN 1 dòng ts 1795823718 (replay không append — xem
  F-208-T5-6). Nếu T56-208 install foreground ghi intent mới thì ledger có
  thể thêm dòng 2 ts = giờ repair — T5-209 kiểm fold dòng 2 đó (compacted
  mới sẽ có ts = ts repair mới, added 173).

## §4. Replay #141: pre-replay 784 (verify 18:24Z) → đang chạy (18:28:58Z →)

**Lúc verify (18:24:17Z) — replay CHƯA CHẠY (49/49 PASS trên trạng thái này):**
- dpkg.log 2 dòng, md5 `7b80b969` — dòng đầu 16:22:31Z `startup packages
  configure` (reseed reset btime+59s, cùng mẫu #139 btime+32s / #140
  btime+55s), dòng 2 16:22:32Z (btime+60s); ổn định 2 dòng qua 30 s.
- Snapshot 784 dòng, md5 `69dc2350`, 40.401 B, mtime 16:23:01Z (btime+89s)
  — snapshot reseed TRƯỚC replay; tất cả 784 dòng `install ok installed`.
- Live **784** = snapshot **784**, set bằng nhau tuyệt đối; `dpkg -l` 789
  dòng (= 784 gói + 5 dòng header); **0/173 added đã cài**; webkit CHƯA CÓ.
- `/var/log/apt/` CHƯA TỒN TẠI (cell mới — history.log/term.log chưa có;
  kiểm 52-entry của T5-207 là N/A đợt này); journalctl `--since 16:21:32
  --grep intent|compact|fold|preflight`: 0 dòng; 0 tiến trình apt/dpkg lúc
  verify (ngoại trừ `apt-get update` của T56-208 — xem §5).
- **Đây là lần đầu snapshot pre-replay 784 được quan sát trực tiếp**
  (F-206-T5-5 đã giải quyết cho #141): trên #140, T5 tới muộn nên snapshot
  đã bị re-seed 956 ghi đè; trên #141, T5 tới trước replay nên bắt được
  đúng base 784 — xác nhận bằng số đo trực tiếp rằng base = 784 và replay
  cộng thêm 172 (không phải 173) vì tên cũ libevent-2.1-7.

**Host replay #141 BẮT ĐẦU 18:28:58Z (sau verify — cập nhật lúc đóng):**
- Payload replay host (pid 813, `/bin/sh -c`, preflight-opportunistic):
  `dpkg --configure -a` (khôi phục dpkg wedged trước) → cài từng gói trong
  ledger theo thứ tự (cache-first `--no-download`, rồi lazy `apt-get update`
  một lần khi cần, rồi install thường) → `apt-get autoclean` → reseed
  snapshot sau mỗi lần apt chạy (DPkg::Post-Invoke hook).
- Tiến độ đo trực tiếp: **18:31:00Z — 35/173** (live 819, dpkg.log 331 dòng
  md5 `9771ae40`, snapshot 819 dòng md5 `e9df24f5`, mtime 18:30:16Z);
  **18:32:44Z — 77/173** (live 861, dpkg.log 711 dòng). Các gói đầu theo
  đúng thứ tự ledger: aspell/emacsen-common/dictionaries-common/aspell-en/
  enchant-2/glib-networking/…/gstreamer1.0-plugins-base/libavif16/
  libevdev2/`libevent-2.1-7t64` — 7/11 gói postboot verify flagged đã có.
  Webkit (`libwebkitgtk-6.0-4`) CHƯA tới lượt. Lists apt đã populate
  (azure.archive.ubuntu.com noble) sau lazy update. **Điểm kiểm cuối lúc
  đóng (18:35:27Z) — 160/173** (live 944, dpkg.log 1.364 dòng); 13 gói còn
  thiếu: webkit + libjavascriptcoregtk-6.0-1 + 5 fonts + gstreamer1.0-tools
  + libwoff1 + xdg-dbus-proxy + 2 xfonts + tên cũ libevent-2.1-7. Ledger
  VẪN 1 dòng md5 `1218397e` lúc 18:35:13Z (kiểm cuối).
- **F-208-T5-8 (quan sát, chưa rõ cơ chế):** 2 dòng reset reseed 16:22:31Z/
  16:22:32Z trong dpkg.log đã BIẾN MẤT — log hiện bắt đầu bằng 2 dòng
  `startup packages configure` 18:28:59Z (lúc replay chạy `dpkg
  --configure -a`). Nội dung 2 dòng gốc được bảo toàn trong bản sao
  `round208-t5/dpkg-log-2-141.txt`; không mất dữ kiện nào khác (chỉ là
  marker reseed). Cơ chế thay thế chưa xác minh (chỉ đọc) — ghi là câu hỏi
  mở cho T56/host, KHÔNG phải báo động.
- **Reseed #141 im lặng ĐÚNG (dự kiến):** snapshot re-seed 16:23:01Z (784)
  rồi re-seed lại sau mỗi lần apt của replay (18:28:59Z → 784; 18:30:16Z →
  819) — đúng thiết kế reseed_hook trong payload; T5-209 xác nhận số cuối
  (dự kiến 956, md5 `5c25c9b0` nếu cùng tập gói như #140 — chưa khẳng định).

**libevent-2.1-7 — tên cũ duy nhất không cài được (F-205-T5-4/F-206-T5-4/
F-207-T5-4, KHÔNG ĐỔI):**
- Trên #141 pre-replay: `apt-cache policy libevent-2.1-7` in RA KHÔNG GÌ
  (rc=0, stdout trống) vì `/var/lib/apt/lists/` chỉ có auxfiles/lock/
  partial — cell mới chưa có index; KHÔNG xác nhận được "no candidate"
  theo cách như trên #140 (Installed/Candidate (none)). Sau khi replay
  populate lists (18:28Z+), T5-209 kiểm lại policy.
- `libevent-core-2.1-7t64` ĐÃ CÓ trong base 784 (`dpkg -l`: ii,
  2.1.12-stable-9ubuntu2.2) và `ldconfig -p` thấy libevent_core-2.1.so.7 —
  nhưng postboot verify của T56 vẫn FAIL `libevent-2.1.so.7` (thiếu):
  base chỉ có -core, chưa có soname chính `libevent-2.1.so.7`.
- **F-208-T5-5 (chi tiết MỚI — hai tên -t64 là hai gói khác nhau):**
  ledger `added` chứa CẢ `libevent-2.1-7` (cũ, không resolve) VÀ
  `libevent-2.1-7t64` (mới). Tên `libevent-2.1-7t64` trong ledger KHÁC tên
  dpkg `libevent-core-2.1-7t64` (base đã có): gói ledger là gói libevent
  đầy đủ kiểu Debian (cung cấp `libevent-2.1.so.7` + core + extra), còn
  gói base chỉ là -core. Replay ĐÃ cài `libevent-2.1-7t64` (trong 35 gói
  đầu, ~18:30Z) — nên postboot verify sau replay sẽ PASS soname này.
  Tên cũ `libevent-2.1-7` vẫn sẽ rớt (không resolve) → replay #141 dự
  kiến vẫn dừng ở **172/173**, như #137/#139/#140.
- Hệ quả: live sau replay dự kiến là **956, không phải 957** — và con số
  này cũng đúng cho #137/#139/#140 (dpkg -l 961 dòng = 956 gói + 5 header).

## §5. Findings F-208-T5-n + đối chiếu chéo + trạng thái W1

- **F-208-T5-1 (chính): KHÔNG CÓ repair #141 TRONG LEDGER.** Ledger 1 dòng
  duy nhất ts 1795823718 (repair #135); không dòng nào trong đời #141
  (btime 16:21:32Z → nay) hay sau btime #141; không apt log repair #141;
  watcher-207 không thấy drift suốt đời #140; không watcher repair chạy.
- **F-208-T5-2: forecast T5-207 §3 XÁC NHẬN** (không repair #141 →
  compacted giữ nguyên ts 1795823718, added 173, 3.107 B). Nhánh fold dòng
  2 #141 không áp dụng.
- **F-208-T5-3: KHÔNG CÓ reboot mới (vẫn boot #141) + replay #141 CHƯA
  CHẠY lúc verify, pre-replay 784 QUAN SÁT TRỰC TIẾP (dpkg.log 2 dòng md5
  `7b80b969`, `dpkg -l` 789, live 784; webkit CHƯA CÓ; `/var/log/apt/`
  chưa tồn tại; không apt activity sau 16:23:01Z tới lúc verify). Host
  replay BẮT ĐẦU 18:28:58Z (sau verify), đang chạy lúc đóng: 35/173 lúc
  18:31Z, 77/173 lúc 18:32:44Z — T5-209 xác nhận số cuối.**
- **F-208-T5-4 (lặp lại F-205-T5-4/F-206-T5-4/F-207-T5-4 — tên cũ trong
  ledger): libevent-2.1-7 không còn candidate** (đổi tên thành -t64; -t64
  đã cài bởi replay lúc ~18:30Z, libevent-2.1.so.7 sẽ có mặt sau replay;
  trên #141 pre-replay apt-cache in trống vì chưa có lists — xem §4).
  Chức năng đủ; chỉ tên trong ledger là cũ. Đề xuất host đổi tên entry
  này trong ledger (hoặc replay dung nạp tên không resolve được) — T5
  KHÔNG tự sửa ledger (chỉ đọc). Nếu không sửa, mọi replay sau vẫn chỉ
  đạt 172/173.
- **F-208-T5-5 (MỚI — hai tên -t64 khác nhau):** ledger chứa cả
  `libevent-2.1-7` và `libevent-2.1-7t64`; tên ledger `libevent-2.1-7t64`
  KHÁC tên dpkg `libevent-core-2.1-7t64` (base đã có từ trước replay).
  Replay cài gói ledger (cung cấp `libevent-2.1.so.7`); base chỉ có -core
  (chỉ `libevent_core-2.1.so.7`). Đây là lý do postboot verify FAIL soname
  `libevent-2.1.so.7` pre-replay dù `ldconfig` thấy `_core`.
- **F-208-T5-6 (MỚI — cơ chế tắt recorder trong replay, đọc trực tiếp từ
  payload host qua `ps`):** replay đặt
  `HATCH_OS_INTENT_DIR=/proc/hatch-os-intent-replay-silenced` nên recorder
  DPkg::Post-Invoke TẮT trong lúc replay — cài đặt replay KHÔNG append
  dòng ledger theo thiết kế (tránh tự nuôi ledger phình to mỗi lần reboot;
  payload ghi rõ cơ chế này + lý do "six figures of lines"). Hệ quả cho
  mô hình T5: "không có repair #N" vẫn đúng ngay cả sau khi replay #N
  hoàn tất; chỉ apt foreground mới ghi intent mới vào ledger. T5-209 kiểm
  chứng: sau replay #141 xong, ledger vẫn phải là 1 dòng ts 1795823718.
- **F-208-T5-7 (MỚI — đua replay host vs repair T56 + watcher-208 im lặng):
  (a)** T56-208 postboot repair: GST symlink về debroot xong 18:18Z;
  `apt-get update` (timeout 1500, bắt đầu 18:17Z) VẪN CHẠY lúc 18:31Z —
  song song với replay host (lists đã populate bởi replay). Nếu replay cài
  xong trước, install của T56 sẽ thấy "already installed", không ghi intent
  mới → có thể KHÔNG BAO GIỜ có dòng ledger repair #141 (xem §2). Giao
  T56-208/T5-209 theo dõi kết cục của `apt-get update` này (có kẹt trên
  dpkg lock không). **(b)** Watcher-208 log IM LẶNG từ 18:17:58Z (726 B,
  5 dòng, không thêm poll nào sau 13+ phút dù interval=30s) và pid ghi ở
  START (256288) đã chết lúc 18:31Z, trong khi `pgrep -f replay-watch-208`
  trả về pid 3448 — watcher chết/khởi động lại hay log bị đệm, chưa xác
  minh (chỉ đọc). Giao T56-208 kiểm tra watcher còn sống không (POSTBOOT
  #141 vẫn CHƯA CÓ cờ hình thức — watcher-208 CHƯA PASS lúc 18:17:56Z).
- **F-208-T5-8 (MỚI — dpkg.log reset 2 lần):** 2 dòng reset reseed 16:22:31Z/
  16:22:32Z biến mất khi replay chạy `dpkg --configure -a` 18:28:59Z, thay
  bằng 2 dòng `startup packages configure` mới cùng giờ đó; nội dung gốc
  bảo toàn trong `round208-t5/dpkg-log-2-141.txt`. Cơ chế chưa xác minh —
  câu hỏi mở cho T56/host, KHÔNG phải báo động.
- **F-208-T5-9 (đối chiếu chéo T56-208 — KHỚP TOÀN BỘ, có thật):**
  watcher-208 (pid 256288, START 18:17:56Z, end 20:35:51Z) trên boot
  77a13500: btime 16:21:32Z ✓; init_lines=2, init_md5=`7b80b969`,
  init_mtime=16:22:32Z ✓; cache 0, lists 3, gst_sys 0 ✓; CHƯA PASS ✓;
  EARLY-REPAIR TRIGGER (boot_age 6984s, frozen 6924s, dpkg_lines=2) ✓;
  verify form-B postboot check-only exit=1 (hoàn tất 18:17:58Z, chờ exit=1)
  ✓. Postboot verify log: 10 gói apt thiếu (gồm libevent-2.1-7t64) +
  GST hệ thống 0 + KET LUAN CHUA DU ✓ — cùng trạng thái pre-replay T5 đo.
  T56-208 CHƯA có bản sao ledger (mới khởi động 18:16Z — T10 đối chiếu
  sau, cùng mẫu T5-207 vs T56-207). Lưu ý quy trình: lần chạy verify đầu
  44/47 PASS vì 3 kiểm của chính T5 sai — kiểm "không có repair log trong
  round208-t56" nhầm log postboot-repair của T56 với dòng ledger, kiểm
  "không có apt proc" gặp đúng lúc `apt-get update` của T56 đang chạy, và
  kiểm "bản sao ledger T56-208" đòi file chưa tồn tại; cả ba đã sửa thành
  kiểm đúng đối tượng và chạy lại đạt 49/49 — bài học: khi luồng khác đang
  khởi động song song, kiểm "không tồn tại" phải phân biệt đối tượng
  (ledger line vs log tooling) và ghi rõ tiến trình nào đang chạy.
- **F-199-T56-9 vẫn ĐÓNG.** Quy tắc giám sát giữ nguyên: repair append là
  BÌNH THƯỜNG; chỉ báo động khi replay append dòng hoặc repair không append;
  đối chiếu fold theo nội dung dòng compacted (added 173 + ts = ts repair mới
  nhất), không so md5 cũ. Kỷ luật epoch (F-205-T5-7): mọi epoch trong LIMITS
  này đều kiểm bằng `date -d` từ timestamp thực đo, không tính tay.
- **W1 — 0 chồng lấn:** cả hai đường W1-ACTIVE (`hidden_files/round208-t4/
  W1-ACTIVE` và `~/workspace/repo-1/W1-ACTIVE`) đều VẮNG lúc bắt đầu
  (18:15Z), giữa phiên (18:24Z) và lúc đóng (18:33Z); T4-208 đã mở thư mục
  trong lúc T5 làm việc nhưng CHƯA có windows.md (chưa mở W1); T5 chỉ chạy
  lệnh đọc nhẹ + fold trên bản sao (file 3–5 KB) + `apt-cache policy` đọc,
  không chạy apt, không ghi file nào ngoài thư mục làm việc của mình
  (`hidden_files/round208-t5/`). Mọi chồng lấn (nếu có) đều đã tự báo ở
  đây: KHÔNG CÓ.

## §6. Đề xuất cho parent (quyết ở aggregate 208)

- (a) Chấp nhận kết luận T5-208: KHÔNG CÓ repair #141 trong ledger; fold
  ledger vs forecast T5-207 §3 XÁC NHẬN (compacted giữ nguyên ts
  1795823718, added 173, 3.107 B); KHÔNG CÓ reboot mới (vẫn boot #141);
  replay #141 CHƯA CHẠY lúc verify (pre-replay 784 quan sát trực tiếp lần
  đầu), host replay BẮT ĐẦU 18:28:58Z và đang chạy lúc đóng (35/173 lúc
  18:31Z, 77/173 lúc 18:32:44Z); KHÔNG CÓ BÁO ĐỘNG.
- (b) Giữ nguyên quy tắc giám sát (T5-200 §6(c) + F-200-T5-3): đối chiếu fold
  theo NỘI DUNG dòng compacted (added 173 + ts = ts repair mới nhất), không
  so md5 với bản cũ. Bổ sung mô hình (F-208-T5-6): host replay KHÔNG tạo
  dòng ledger (recorder tắt trong lúc replay) — "không có repair #N" vẫn
  đúng sau khi replay #N xong; chỉ apt foreground mới ghi intent mới.
- (c) Ghi nhận số hiệu repair đã xong vẫn là **#135** (boot 8ea1f5e3);
  **#136/#137/#138/#139/#140/#141 KHÔNG CÓ repair (trong ledger)**; repair
  tiếp theo (nếu apt foreground ghi intent mới trên boot #141) sẽ mang số
  hiệu của boot đó.
- (d) Xem xét F-205-T5-4/F-206-T5-4/F-207-T5-4/F-208-T5-4: host đổi tên entry
  ledger `libevent-2.1-7` → `libevent-2.1-7t64` (hoặc replay dung nạp tên
  không resolve được) để replay đạt 173/173; nếu không sửa, mọi replay sau
  vẫn dừng ở 172/173 (chức năng vẫn đủ — không phải báo động). Lưu ý
  F-208-T5-5: entry `-t64` ĐÃ CÓ trong ledger — chỉ cần XÓA tên cũ, không
  cần thêm tên mới.
- (e) POSTBOOT #141 CHƯA CÓ cờ hình thức (watcher-208 CHƯA PASS lúc
  18:17:56Z; log watcher im lặng từ 18:17:58Z — xem F-208-T5-7) — giao
  T56-208 (theo (r)-207 (8)) respawn/xác minh watcher + POSTBOOT #141;
  T5-209 đối chiếu lại.
- (f) Không có thay đổi code nào từ T5-208 (chỉ kiểm tra đọc).

## §7. Batch stage

- 1 file mới: `docs/PHASE9_ROUND208_T5_LIMITS.md` (< 37.768 B).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round208-t5-recorder.txt`
  (NUL-delimited, 1 entry, có byte NUL cuối).
- KHÔNG stage file làm việc trong `hidden_files/round208-t5/` (script kiểm +
  output + bản sao ledger/snapshot/dpkg.log + fold + bản sao log T56-208 —
  chỉ để tham chiếu, T10 đối chiếu).
- Chờ push: đợt 204+205+206+207 = 52/152/137/126 (theo aggregate 207 (q),
  sau closing) + đợt 208 (sau khi T10-208 đếm lại bằng dedup toàn cục) +
  1 file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json`
  (số phận chưa quyết).
