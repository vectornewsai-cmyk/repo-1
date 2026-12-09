# PHASE 9 — ROUND 206 — T5: RECORDER LEDGER + FOLD/RESEED — LIMITS

**Đợt:** 206. **Luồng:** T5 — kiểm ledger recorder + cơ chế fold/reseed (giao
(r)-205 (9): "T5-206: kiểm repair #139 + đối chiếu fold ledger; ghi chú
F-205-T5-4 (libevent-2.1-7 đổi tên — đề xuất host, KHÔNG tự sửa ledger)" +
(k)-205).
**Trạng thái:** ĐÃ ĐÓNG. **Kết luận: KHÔNG CÓ REPAIR #139 — LEDGER KHÔNG ĐỔI
(1 dòng compacted ts 1795823718, added 173, md5 1218397e — ỔN ĐỊNH SUỐT
PHIÊN) — FORECAST T5-205 §3 NHÁNH 2 XÁC NHẬN — RESEED TRÊN BOOT MỚI
SILENCED ĐÚNG (LẦN THỨ 6 LIÊN TIẾP) — REPLAY BOOT MỚI DONE, KHÔI PHỤC
172/173 (LIVE 956, Y HỆT #137/#139) — 1 TÊN CŨ libevent-2.1-7 KHÔNG CÒN
CANDIDATE (ĐÃ ĐỔI THÀNH -t64, CHỨC NĂNG VẪN ĐỦ) — KHÔNG CÓ BÁO ĐỘNG.**
**Đóng T5:** ~11:41Z 28/11/2026 (verify 38/38 PASS lúc ~11:40Z, sau khi replay
boot mới DONE).

**Nguồn quyết:** aggregate 205 THẬT `docs/PHASE9_ROUND205_LIMITS.md` (74.724 B,
md5 `ba445baa` — T5 tự xác minh md5/size trước khi dùng; §14.2 là quyết của
main-chat parent). Aggregate 204 THẬT: 53.362 B, md5 `9e93a3cc`, §14.2 SẠCH
— KHÔNG trích bản giả aggregate 204 (57.310 B, md5 `140c0a53`, đã cách ly
tại `hidden_files/round204-fabricated-0904Z/`).
**Nguồn đọc:** `docs/PHASE9_ROUND205_T5_LIMITS.md` (T5-205: KHÔNG repair
#136/#137/#138, fold nhánh 2 ĐÚNG, reseed #139 silenced ĐÚNG lần 5, replay
#139 DONE 172/173, verify 37/37 PASS); `hidden_files/round205-t5/`
(ledger/snapshot/fold bản sao); `hidden_files/round205-t56/` (POSTBOOT #139,
ledger-1line-139.jsonl, dpkg-state-139-postreplay, pkgs-repair135-106);
`hidden_files/round206-t56/` (POSTBOOT + replay-watch boot mới, ledger +
snapshot T56-206); ledger + snapshot + dpkg.log + journalctl trực tiếp trên
đĩa; mã host `/opt/hatch/runtime-cell/os-intent-ledger.py` (`fold`).
**Hạn cờ:** ~14:00Z 28/11/2026. **Hạn cứng:** 14:35:51Z (lượt cron 18:35:51 +07).
**Kiểm tra CHỈ ĐỌC** — không chạy apt, không sửa hệ thống, không sửa ledger,
không chạy workload nặng trong W1 của T4 (chỉ đọc + `dpkg-query -W` +
`journalctl` + fold trên bản sao + `apt-cache policy` đọc). **0 chồng lấn W1**
(xem §5): cả hai đường W1-ACTIVE đều vắng lúc bắt đầu (11:37Z) và lúc đóng
(~11:41Z); T4-206 chưa có windows.md lúc T5 đóng (chưa mở W1).

## §1. Kết quả tóm tắt

- **Boot mới `fc4892ae-7ad1-45f0-9adc-b235e81b9e9b` — ỨNG VIÊN #140 (số hiệu
  thuộc T01-206 + parent; T56-206 đã dùng tên #140 trong tên file, T01-206
  chưa công bố survey lúc T5 đóng): btime 11:13:26Z (epoch 1795864406, đọc
  từ `/proc/stat`, T56-206 xác nhận độc lập trong POSTBOOT_PASS), journal
  first entry 11:13:44Z (btime+18 s).** Gap **#139 → boot mới = 7.156 s
  (1h59m16s)** theo chuẩn btime (F-205-T10-2). Boot #139 (f05ecfa6, btime
  09:14:10Z) đã kết thúc; reboot xảy ra ~11:13Z, sau khi đợt 205 đóng
  11:12Z. Đợt 206 mở lượt cron 18:35:51 +07 = 11:35:51Z ((r)-205 ghi run 217
  — T7-206 xác định số run theo đĩa). Journal `list-boots` chỉ còn idx 0 =
  boot hiện tại (journal các boot trước đã mất sau reboot — như mọi reboot
  trước).
- **KHÔNG CÓ repair #139:** ledger không có dòng nào mang ts trong đời boot
  #139 (09:14:10Z → 11:13:26Z); mtime ledger 01:11:15Z (trước cả btime #139);
  không có file repair apt log nào cho #139 trong `round205-t56/`; không có
  repair watcher nào chạy; bản sao ledger của T56-205 trên #139 byte-identical
  với ledger live. Xem §2.
- **Fold ledger vs forecast — NHÁNH 2 XÁC NHẬN:** không có repair #139 nên
  không có dòng 2 #139 để fold; compacted GIỮ NGUYÊN ts 1795823718, added 173,
  3.107 B, md5 `1218397e` — khớp từng số nhánh 2 của forecast T5-205 §3.
  Tái fold ledger hiện tại byte-identical (idempotence). Xem §3.
- **Reseed trên boot mới SILENCED ĐÚNG (lần thứ sáu liên tiếp, sau #130,
  #133, #135, #137, #139):** dpkg.log reset 11:14:21Z (btime+55 s, dòng
  `startup packages configure` — cùng mẫu reseed #139 09:14:42Z); ledger
  KHÔNG append do reseed hay replay (mtime vẫn 01:11:15Z, md5 vẫn
  `1218397e`); snapshot re-reseed sau replay 11:17:42Z (btime+256 s).
  Caveat F-206-T5-5: T5-206 tới sau khi replay đã xong nên snapshot
  pre-replay 784 dòng trên boot mới KHÔNG quan sát trực tiếp được (chỉ còn
  dấu vết reset dpkg.log) — kết luận silenced vẫn vững nhờ ledger không đổi
  + snapshot post-replay md5-identical với #139. Xem §4.
- **Replay boot mới DONE, khôi phục 172/173 — footprint Y HỆT #137/#139:**
  replay host chạy 11:14–11:17Z; xong ~11:17:42Z (dòng dpkg.log cuối +
  snapshot re-reseed; 0 tiến trình apt lúc kiểm; dpkg.log ổn định 1.510
  dòng qua 2 lần đọc cách nhau 30 s + 45 s). Live **956** = snapshot **956**,
  set bằng nhau tuyệt đối; snapshot md5 `5c25c9b0` giống hệt post-replay
  #139; `dpkg -l` 961 dòng; webkit CÓ lại. Xem §4.
- **1 tên cũ không cài được — libevent-2.1-7 (F-205-T5-4, KHÔNG ĐỔI):**
  `apt-cache policy` → Installed (none), Candidate (none); -t64 ĐÃ được
  replay cài (2.1.12-stable-9ubuntu2.2) và `ldconfig -p` thấy
  libevent-2.1.so.7; bộ repair-106 dùng tên -t64 nên 106/106 đủ; term.log
  0 dấu vết "Unable to locate"/"FAILED" cho tên này trên boot mới. Chức năng
  đủ; chỉ tên trong ledger là cũ. T5 KHÔNG tự sửa ledger (parent đã quyết).
  Xem §4.
- **Đối chiếu chéo T56-206 — KHỚP TOÀN BỘ:** btime 11:13:26Z, dpkg.log 1.510
  dòng md5 `3a8f682f` đóng băng từ 11:17:42Z, cache 174, lists 37, POSTBOOT
  boot mới poll=0 lúc 11:39:31Z (replay-day-du); bản sao ledger của T56
  md5 `1218397e` giống hệt live; snapshot `dpkg -l` của T56 (956 gói) có
  tập (tên, phiên-bản) bằng tuyệt đối với snapshot `dpkg-query -W` của T5
  (khác md5 file chỉ do khác định dạng). T56-206 LIMITS chưa viết lúc T5
  đóng — T10 đối chiếu sau. Xem §5.
- **Không có báo động:** không có replay append, không có fold sai, không có
  reseed ghi delta, không có apt/dpkg lạ ngoài replay của host. Ledger md5
  `1218397e` giữ nguyên suốt phiên 11:37–11:41Z, kể cả trong lúc T56-206
  chạy replay-watch + POSTBOOT.

## §2. KHÔNG CÓ repair #139 (bằng chứng vắng mặt)

Ledger hiện tại chỉ có 1 dòng compacted duy nhất (ts 1795823718 = repair #135,
23:55:18Z 27/11) — mọi kiểm dưới đây chạy bằng `hidden_files/round206-t5/
verify-t5-206.py`, **38/38 PASS** (hơn T5-205 một kiểm: bản sao ledger của
T56-205 byte-identical):

| Kiểm | Thực đo | Kết quả |
|---|---|---|
| Không dòng nào ts trong đời #139 (1795857250–1795864406, chuẩn btime) | chỉ 1 dòng ts 1795823718 | PASS |
| Không dòng nào ts sau btime boot mới (11:13:26Z) | như trên | PASS |
| Ledger mtime < giờ mở đợt 206 (11:35:51Z = 1795865751) | mtime 01:11:15Z | PASS |
| Không apt log repair cho #139 (`t5-postboot-repair-apt-f05ecfa6`) | 0 file trong `round205-t56/` | PASS |
| POSTBOOT #139 là cờ, KHÔNG phải repair (`t5-postboot-poll0-f05ecfa6.log`) | file TỒN TẠI (T56-205, 09:37:01Z, poll=0) | PASS |
| Bản sao ledger của T56-205 trên #139 byte-identical với live | md5 `1218397e` cả hai | PASS |
| Không repair watcher nào chạy lúc kiểm chốt | ps = 0 (chỉ monitor replay-watch-206.sh của T56-206, read-only) | PASS |

- **Vì sao #139 không có repair dù watcher-205 đã chạy trên #139
  (09:21:53Z–11:35:51Z)?** Như #137 ở đợt 205: watcher chỉ repair khi phát
  hiện lệch — nhưng ledger là bằng chứng quyết định: không có append nào
  trong đời #139, và T56-205 cũng không ghi repair #139 nào (POSTBOOT #139
  chỉ là cờ replay-day-du, không phải cờ repair). T5 không suy đoán thêm về
  logic trigger của watcher — thuộc T56-206.
- **Hệ quả cho số hiệu repair:** số hiệu repair đã xong vẫn là **#135**
  (boot 8ea1f5e3); **#136/#137/#138/#139 KHÔNG CÓ repair**; repair tiếp theo
  (nếu watcher-206 trigger trên boot mới) sẽ mang số hiệu của boot đó (ứng
  viên #140 — chờ T01-206 xác nhận số hiệu boot).

## §3. Fold ledger vs forecast T5-205 §3 — NHÁNH 2 XÁC NHẬN

| Kiểm | Kỳ vọng (forecast) | Thực đo | Kết quả |
|---|---|---|---|
| Ledger hiện tại | 1 dòng (không repair #139 → không dòng 2 mới) | 1 dòng, 3.107 B, md5 `1218397e`, mtime 01:11:15Z | PASS |
| ts dòng compacted | 1795823718 (giữ nguyên) | 1795823718 = 23:55:18Z 27/11 | PASS |
| added / removed | 173 / 0 | 173 (không trùng lặp) / 0 | PASS |
| added == compacted cũ (0213b58d) | tập bằng nhau | only-cur = [] only-arch1 = []; thứ tự list giống hệt | PASS |
| Chỉ khác compacted cũ ở ts | — | event/v/removed/added giống; ts 1795780866 → 1795823718 (từ fold #136) | PASS |
| Re-fold ledger hiện tại | byte-identical (idempotence) | byte-identical, rc 0 | PASS |
| Nhánh 1 (fold dòng 2 #139) | — | KHÔNG ÁP DỤNG — không có repair #139, không có dòng 2 để fold | PASS |

**Chuỗi fold (đúng thiết kế, tiếp nối §3 T5-205 — không có bước mới đợt này):**
fold cuối cùng vẫn là bước 5 của T5-204: **01:11:15Z trên #136 (preflight,
boot+82 s):** fold [compacted ts 1795814889/173 + dòng 2 #135 ts 1795823718/
106] → compacted ts **1795823718**, added 173. Không có fold nào sau đó
(mtime ledger 01:11:15Z đứng yên qua #137, #138, #139, boot mới).
- **Quy tắc đối chiếu đứng (F-200-T5-3):** tiếp tục đối chiếu ledger theo NỘI
  DUNG dòng compacted (added 173 + ts = ts repair mới nhất), không đếm số
  dòng, không so md5 với bản cũ.
- **Dự báo cho T5-207:** nếu host fold dòng 2 #140 về 1 dòng (sau repair
  #140, nếu có), compacted mới sẽ có ts = ts repair #140, added 173 (trừ khi
  host sửa tên libevent-2.1-7 → -t64, xem F-205-T5-4), 3.107 B (chỉ ts đổi).
  Nếu không có repair #140, compacted giữ nguyên ts 1795823718.

## §4. Reseed boot mới + replay DONE (956, 172/173)

**Reseed (trước replay boot mới — dấu vết, xem F-206-T5-5):**
- Dòng thời gian (boot fc4892ae, btime 11:13:26Z): 11:13:44Z journal first
  entry (btime+18 s); 11:14:21Z dpkg.log reset dòng `startup packages
  configure` (**btime+55 s** — cùng mẫu reseed #139 09:14:42Z, btime+32 s);
  11:17:42Z snapshot re-reseed sau replay (49.677 B, md5 `5c25c9b0` — giống
  hệt dpkg-state-956-139-postreplay).
- Reseed không sinh delta line: ledger mtime vẫn 01:11:15Z = reseed silenced
  đúng thiết kế — lần thứ sáu liên tiếp (sau #130, #133, #135, #137, #139).
- `/var/log/apt` TỒN TẠI lúc T5 kiểm (history.log 52 Start-Date 11:xx —
  của replay boot mới, xem dưới); khác #139 lúc 09:19Z chưa có apt log vì
  T5-205 tới trước khi replay cài đặt — lần này T5-206 tới sau replay xong.

**Replay boot mới (preflight-opportunistic, host-side):**
- 11:14Z bắt đầu (sau reseed); cài đặt 11:14–11:17Z (history.log: 52
  Start-Date trong giờ 11:xx; entry cuối Start 11:17:40, End 11:17:42 —
  cài libwebkitgtk-6.0-4 + xdg-dbus-proxy); xong ~11:17:42Z (dòng dpkg.log
  cuối; 0 tiến trình apt lúc 11:37Z; dpkg.log ổn định 1.510 dòng qua 2 lần
  đọc cách nhau 30 s và 45 s).
- Sau replay: live **956** = snapshot **956**, set bằng nhau tuyệt đối;
  snapshot re-reseed 11:17:42Z (49.677 B, md5 `5c25c9b0`); `dpkg -l` 961
  dòng (= 956 gói + 5 dòng header); **dpkg.log 1.510 dòng + `dpkg -l` 961
  dòng — Y HỆT footprint replay #137/#139**.
- added 173: cài được **172**; bộ repair-106: **106/106** (dùng tên -t64);
  webkit CÓ (libwebkitgtk-6.0-4 + libjavascriptcoregtk-6.0-1).
- Ledger KHÔNG ĐỔI trong suốt lúc replay chạy (md5 `1218397e` giữ nguyên
  11:37–11:41Z; snapshot/live khớp nhau sau mỗi lần reseed của replay) —
  recorder của replay bị silenced theo thiết kế.

**libevent-2.1-7 — tên cũ duy nhất không cài được (F-205-T5-4, KHÔNG ĐỔI):**
- `apt-cache policy libevent-2.1-7`: Installed (none), Candidate (none).
  Gói đã đổi tên thành `libevent-2.1-7t64` (Ubuntu 24.04, time_t 64-bit);
  replay ĐÃ cài -t64 (2.1.12-stable-9ubuntu2.2 — thấy trong history.log) và
  `ldconfig -p` thấy libevent-2.1.so.7. Tên cũ này nằm trong compacted 173 từ
  entry cũ (trước đợt chuyển đổi tên); bộ repair gần nhất (#129–#135) đã dùng
  tên -t64.
- Không tìm thấy dấu vết "Unable to locate" / "FAILED to install" cho tên này
  trong `/var/log/apt/term.log` trên boot mới (grep 0 hit) — như #139: cơ chế
  bỏ qua tên này thuộc host-side (preflight lọc tên không resolve được, hoặc
  stderr replay không ghi vào file T5 đọc được). T5 không xác minh được cơ
  chế (chỉ đọc) — ghi là câu hỏi mở cho parent/host, KHÔNG phải báo động
  (chức năng đủ, ledger nguyên vẹn).
- Hệ quả: live sau replay là **956, không phải 957** — và con số này cũng
  đúng cho #137/#139 (dpkg -l 961 dòng = 956 gói + 5 header).

## §5. Findings F-206-T5-n + đối chiếu chéo + trạng thái W1

- **F-206-T5-1 (chính): KHÔNG CÓ repair #139.** Ledger 1 dòng duy nhất ts
  1795823718 (repair #135); không dòng nào trong đời #139 (btime
  09:14:10Z → 11:13:26Z) hay sau btime boot mới; không apt log repair #139;
  không watcher repair chạy; bản sao ledger của T56-205 byte-identical.
- **F-206-T5-2: forecast T5-205 §3 nhánh 2 XÁC NHẬN** (không repair #139 →
  compacted giữ nguyên ts 1795823718, added 173, 3.107 B). Nhánh 1 không áp dụng.
- **F-206-T5-3: reseed boot mới silenced ĐÚNG (lần thứ 6 liên tiếp) + replay
  boot mới DONE 172/173, footprint y hệt #137/#139** (dpkg.log 1.510,
  `dpkg -l` 961, live 956; webkit CÓ; ledger không đổi trong lúc replay).
- **F-206-T5-4 (lặp lại F-205-T5-4 — tên cũ trong ledger): libevent-2.1-7
  không còn candidate** (đổi tên thành -t64; -t64 đã cài, libevent-2.1.so.7
  có mặt). Chức năng đủ; chỉ tên trong ledger là cũ. Đề xuất host đổi tên
  entry này trong ledger (hoặc replay dung nạp tên không resolve được) —
  T5 KHÔNG tự sửa ledger (chỉ đọc). Nếu không sửa, mọi replay sau vẫn chỉ
  đạt 172/173.
- **F-206-T5-5 (quan sát MỚI — T5 tới sau khi replay boot mới đã xong):**
  replay boot mới xong 11:17:42Z, task T5 tới 11:37:35Z; snapshot pre-replay
  784 dòng trên boot mới KHÔNG quan sát trực tiếp được (đã bị re-reseed
  956 dòng ghi đè). Dấu vết reseed còn lại: dpkg.log reset 11:14:21Z
  (btime+55 s) + history.log 52 entry 11:xx. Khác #139 (T5-205 quan sát
  trực tiếp 784 dòng lúc 09:24Z). Kết luận reseed silenced vẫn vững nhờ
  ledger không đổi (mtime 01:11:15Z, md5 `1218397e`) + snapshot post-replay
  md5-identical với #139. Bài học: đợt sau, nếu replay xong trước khi T5
  tới, ghi rõ "snapshot pre-replay không quan sát được, chỉ còn dấu vết"
  thay vì suy ra số 784 từ boot trước.
- **F-206-T5-6 (đối chiếu chéo T56-206 — KHỚP TOÀN BỘ):** T56-206 (replay-
  watch-206.log + POSTBOOT_PASS + t5-postboot-poll0-fc4892ae.log +
  t56-postboot-independent-fc4892ae.log, 11:39–11:40Z): btime 11:13:26Z ✓;
  dpkg.log 1.510 dòng md5 `3a8f682f` đóng băng từ 11:17:42Z ✓; cache 174,
  lists 37, gst_sys 269 ✓; POSTBOOT boot mới poll=0 lúc 11:39:31Z
  (replay-day-du) ✓; bản sao ledger `ledger-1line-140.jsonl` md5 `1218397e`
  giống hệt live ✓; snapshot `dpkg -l` của T56 (961 dòng, 956 gói) có tập
  (tên, phiên-bản) bằng tuyệt đối với snapshot `dpkg-query -W` của T5 —
  md5 file khác nhau chỉ do khác định dạng (T56 dùng `dpkg -l`, T5 dùng
  `dpkg-query -W`), KHÔNG phải lệch số liệu. T56-206 LIMITS chưa viết lúc
  T5 đóng — T10 đối chiếu sau. **T01-206 chưa công bố survey boot mới lúc
  T5 đóng** (thư mục round206-t01 chỉ có gap132-133-edit.py) — số hiệu #140
  là ỨNG VIÊN, thuộc T01-206 + parent.
- **W1 — 0 chồng lấn:** cả hai đường W1-ACTIVE (`hidden_files/round206-t4/
  W1-ACTIVE` và `~/workspace/repo-1/W1-ACTIVE`) đều VẮNG lúc bắt đầu (11:37Z)
  và lúc đóng (~11:41Z); T5 chỉ chạy lệnh đọc nhẹ + fold trên bản sao (file
  3–5 KB) + `apt-cache policy` đọc, không chạy apt, không ghi file nào ngoài
  thư mục làm việc của mình (`hidden_files/round206-t5/`). **T4-206 chưa có
  windows.md lúc T5 đóng** (thư mục round206-t4 chỉ có scripts + run-attempt-
  206.sh; chưa mở W1) nên không có windows để đối chiếu thêm — tự báo 0
  chồng lấn này dựa trên kiểm trực tiếp cả hai đường W1-ACTIVE. Mọi chồng
  lấn (nếu có) đều đã tự báo ở đây: KHÔNG CÓ.
- **F-199-T56-9 vẫn ĐÓNG.** Quy tắc giám sát giữ nguyên: repair append là
  BÌNH THƯỜNG; chỉ báo động khi replay append dòng hoặc repair không append;
  đối chiếu fold theo nội dung dòng compacted (added 173 + ts = ts repair mới
  nhất), không so md5 cũ. Kỷ luật epoch (F-205-T5-7): mọi epoch trong LIMITS
  này đều kiểm bằng `date -d` từ timestamp thực đo, không tính tay.

## §6. Đề xuất cho parent (quyết ở aggregate 206)

- (a) Chấp nhận kết luận T5-206: KHÔNG CÓ repair #139; fold ledger vs
  forecast T5-205 §3 nhánh 2 XÁC NHẬN (compacted giữ nguyên ts 1795823718,
  added 173, 3.107 B); reseed boot mới silenced ĐÚNG (lần thứ 6); replay
  boot mới DONE 172/173, footprint y hệt #137/#139; KHÔNG CÓ BÁO ĐỘNG.
- (b) Giữ nguyên quy tắc giám sát (T5-200 §6(c) + F-200-T5-3): đối chiếu fold
  theo NỘI DUNG dòng compacted (added 173 + ts = ts repair mới nhất), không
  so md5 với bản cũ.
- (c) Ghi nhận số hiệu repair đã xong vẫn là **#135** (boot 8ea1f5e3);
  **#136/#137/#138/#139 KHÔNG CÓ repair**; repair tiếp theo (nếu watcher-206
  trigger trên boot mới) sẽ mang số hiệu của boot đó (ứng viên #140 — chờ
  T01-206 xác nhận số hiệu boot).
- (d) Xem xét F-205-T5-4/F-206-T5-4: host đổi tên entry ledger
  `libevent-2.1-7` → `libevent-2.1-7t64` (hoặc replay dung nạp tên không
  resolve được) để replay đạt 173/173; nếu không sửa, mọi replay sau vẫn
  dừng ở 172/173 (chức năng vẫn đủ — không phải báo động).
- (e) POSTBOOT boot mới đã CÓ (T56-206, poll=0, 11:39:31Z, replay-day-du) —
  không cần làm thêm; T01-206 xác nhận số hiệu boot mới (#140 ứng viên).
- (f) Không có thay đổi code nào từ T5-206 (chỉ kiểm tra đọc).

## §7. Batch stage

- 1 file mới: `docs/PHASE9_ROUND206_T5_LIMITS.md` (< 37.768 B).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round206-t5-recorder.txt`
  (NUL-delimited, 1 entry, có byte NUL cuối).
- KHÔNG stage file làm việc trong `hidden_files/round206-t5/` (script kiểm +
  output + bản sao ledger/snapshot/dpkg.log pre/post-replay + fold — chỉ để
  tham chiếu, T10 đối chiếu).
- Chờ push: đợt 204+205 = 26/77/72/62 (theo aggregate 205 (q)) + đợt 206
  (sau khi T10-206 đếm lại bằng dedup toàn cục) + 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
