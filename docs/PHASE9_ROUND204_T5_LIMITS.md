# PHASE 9 — ROUND 204 — T5: RECORDER LEDGER + FOLD/RESEED — LIMITS

**Đợt:** 204. **Luồng:** T5 — kiểm ledger recorder + cơ chế fold/reseed (giao (r)-203 (9)).
**Trạng thái:** ĐÃ ĐÓNG. **Kết luận: REPAIR #135 GHI DÒNG 2 ĐÚNG — FOLD DÒNG 2 #135
→ COMPACTED ts 1795823718 ĐÚNG THEO NỘI DUNG (KHỚP DỰ BÁO T5-203 TỪNG SỐ) —
RESEED TRÊN BOOT #137 SILENCED ĐÚNG — KHÔNG CÓ REPAIR #136 — KHÔNG CÓ BÁO ĐỘNG.**
**Đóng T5:** ~05:47Z 28/11/2026 (verify 42/42 PASS lúc 05:46Z + kiểm chốt 05:47:08Z).

**Nguồn quyết:** aggregate 203 §14.2 (`docs/PHASE9_ROUND203_LIMITS.md`, 77.820 B —
parent CHẤP NHẬN CÓ ĐIỀU KIỆN, §14.2 SẠCH lần thứ chín kể từ đợt 179; bản đã
xác minh khớp nguyên văn bản sao lưu `hidden_files/round203-parent-verify/
my142-203.md`). Giao (r)-203 (9): "T5-204: kiểm repair #135 + đối chiếu fold
ledger". Caveat (r)-203/(q)-203: "host fold ledger 2 → 1 lúc 21:21:34Z trên #134
(đúng thiết kế — T5-203 đối chiếu theo nội dung dòng compacted); repair #134
append dòng 2 (ts 1795814889, added 106) — T5-203 kiểm lại"; dự báo T5-203 §3:
"nếu host fold dòng 2 #135 về 1 dòng, compacted mới sẽ có ts 1795823718,
added 173, size 3.107 B".
**Nguồn đọc:** `docs/PHASE9_ROUND203_T5_LIMITS.md` (T5-203: repair #134 ĐÚNG,
fold 2 → 1 (21:21:34Z) ĐÚNG, reseed #135 silenced ĐÚNG, repair #135 ĐÚNG
22/22 PASS); `hidden_files/round203-t5/` (ledger 1 dòng pre-repair #135 +
2 dòng post-repair #135, snapshot 784/890, output tái fold); `hidden_files/
round203-t56/` (apt log repair #135, POSTBOOT_PASS #135); ledger + snapshot +
dpkg.log trực tiếp trên đĩa; mã host `/opt/hatch/runtime-cell/
os-intent-ledger.py` (`fold`).
**Hạn cờ:** ~08:00Z 28/11/2026. **Hạn cứng:** 08:35:51Z (lượt cron 12:35:51 +07).
**Kiểm tra CHỈ ĐỌC** — không chạy apt, không sửa hệ thống, không chạy workload
nặng trong W1 của T4 (chỉ đọc + `dpkg-query -W` + `journalctl` + fold trên bản
sao). **0 chồng lấn W1** (xem §5): W1 chưa mở trong lúc T5 làm việc — T4-204
còn đang poll (bắt đầu 05:45:25Z, gate0 chưa đạt).

## §1. Kết quả tóm tắt

- **Boot hiện tại #137 (ỨNG VIÊN — số hiệu thuộc T01-204 + parent (e)-204):
  `a7ca9a1b-9dd7-4a31-bc54-529a11fca53f`, btime 05:20:43Z (epoch 1795843243).**
  Gap **#136→#137 = 15.050 s (4h10m50s)**. Đợt 204 chạy trên boot này (mở lượt
  cron 12:35:51 +07 = 05:35:51Z, sau boot ~15 phút). Journal `list-boots` chỉ
  còn idx 0 = boot #137 (journal các boot trước đã mất sau reboot — như mọi
  reboot trước).
- **Repair #135 GHI DÒNG 2 ĐÚNG (xác minh độc lập lần hai):** tái dựng từ apt
  log repair #135 (`round203-t56/t5-postboot-repair-apt-8ea1f5e3.log`, 51.174 B):
  108 Setting up − 2 upgrade (libelf1t64, libssh-4) = **106**, khớp tuyệt đối
  với dòng 2 #135 đã lưu (`round203-t5/ledger-2lines-post-repair-203.jsonl`,
  missing = [] extra = []); tập 106 gói **giống hệt** tập repair #133/#134
  (diff = [] — **lần thứ năm liên tiếp** cùng tập NEED + deps:
  #129/#130/#133/#134/#135). Dòng 2: ts **1795823718** = 23:55:18Z, removed 0,
  không webkit, ⊆ dòng compacted 106/106. Xem §2.
- **Fold dòng 2 #135 → 1 dòng compacted ĐÚNG THEO NỘI DUNG — KHỚP DỰ BÁO
  T5-203 TỪNG SỐ:** ledger hiện tại 1 dòng, 3.107 B, md5
  `1218397e50d6daa3bd7eee119fbe5d3e`, ts **1795823718**, added **173**, removed 0,
  compacted=true, mtime **01:11:15Z** (boot #136 +82 s — preflight fold trên
  #136). Tái fold bằng mã host thật [compacted ts 1795814889 + dòng 2 #135 tái
  dựng] cho ra **byte-identical** với ledger hiện tại; tái fold bằng dòng 2
  #135 ĐÃ LƯU cũng byte-identical (hai cách tái dựng hội tụ). Chỉ khác dòng
  compacted cũ (md5 `0213b58d`) ở ts — added giữ nguyên 173, thứ tự giữ nguyên.
  Xem §3.
- **Reseed trên boot #137 SILENCED ĐÚNG:** dpkg-state.txt reseed 890 → **784
  dòng** lúc 05:35:42Z (boot+899 s — xem F-204-T5-3); `dpkg-query -W` live
  KHỚP 100% snapshot (784 = 784, only-live = [] only-snap = []); ledger
  **KHÔNG append do reseed** (mtime ledger vẫn 01:11:15Z); dpkg.log 2 dòng
  `startup packages configure` lúc 05:35:41/42Z; `/var/log/apt` KHÔNG tồn tại
  (như #130/#133/#135 trước repair). Đây là lần reseed silenced thứ tư liên
  tiếp được xác minh độc lập (sau #130, #133, #135). Xem §4.
- **KHÔNG CÓ repair #136:** ledger không có dòng nào mang ts trong đời boot
  #136 (01:09:53–05:20:43Z); lần ghi ledger duy nhất trên #136 là fold lúc
  01:11:15Z; không có POSTBOOT #136 (không file nào trong `round203-t56/`
  nhắc `43e3d296`); không có watcher nào chạy (watcher-203 chết theo reboot
  #136, T56-204 chưa respawn lúc kiểm). Xem §4.
- **Replay host ĐANG CHẠY trong lúc kiểm** (preflight-opportunistic, pid 820,
  `apt-get update` pid 841, bắt đầu ~05:35Z, còn chạy lúc kiểm chốt 05:47Z —
  index refresh > 11 phút): recorder của replay bị silenced theo thiết kế nên
  ledger **KHÔNG ĐỔI** trong suốt lúc replay chạy (md5 giữ `1218397e` từ
  05:42Z tới 05:47Z); snapshot vẫn 784, live vẫn 784 (replay chưa cài gì lúc
  kiểm chốt). Xem §5.
- **Không có báo động:** không có replay append, không có fold sai, không có
  reseed ghi delta, không có apt/dpkg lạ ngoài replay của host (pid 820/841)
  và repair #135 của watcher-203 đã xác minh. Không có dòng ledger mới nào
  trong đợt 204 (ledger mtime 01:11:15Z < giờ mở đợt 05:35:51Z).

## §2. Repair #135 — GHI DÒNG 2 ĐÚNG (XÁC MINH ĐỘC LẬP LẦN HAI)

Dòng 2 #135 không còn quan sát trực tiếp được nữa (đã bị fold về 1 dòng
compacted lúc 01:11:15Z trên boot #136 — đúng thiết kế, xem §3), nên T5-204
xác minh bằng **tái dựng độc lập từ apt log + đối chiếu qua dòng 2 đã lưu
(T5-203) + đối chiếu qua dòng compacted sau fold**:

| Kiểm | Thực đo | Kết quả |
|---|---|---|
| Apt log repair #135 | `round203-t56/t5-postboot-repair-apt-8ea1f5e3.log`, 51.174 B, mtime 23:55Z | PASS |
| Setting up | 108 distinct / 108 raw | PASS |
| Upgrades | 2: libelf1t64:amd64, libssh-4:amd64 | PASS |
| Gói mới tái dựng | 108 − 2 = **106** | PASS |
| Tập 106 gói == dòng 2 #135 đã lưu | missing = [] extra = [] (diff = []) | PASS |
| Tập 106 gói == tập repair #133/#134 | missing = [] extra = [] — **lần thứ năm liên tiếp** cùng tập (#129/#130/#133/#134/#135) | PASS |
| Dòng 2 #135 đã lưu: ts | 1795823718 = 23:55:18Z = giờ repair xong (POSTBOOT_PASS #135) | PASS |
| Dòng 2 #135 đã lưu: added / removed | 106 / 0, không có webkit | PASS |
| Dòng 2 #135 ⊆ dòng compacted hiện tại | overlap 106/106 | PASS |
| Dòng 1 đã lưu == compacted ts 1795814889 | byte-identical (so sánh JSON) | PASS |
| POSTBOOT #135 | dpkg 777, cache 108, lists 75, poll=1, 23:55:18Z (T56-203, T5 đọc trực tiếp file) | PASS (đứng) |

- **Vì sao tin dòng 2 #135 có added đúng 106 dù không còn dòng đó:** (i) apt
  log tái dựng tuyệt đối 106 gói, khớp từng tên với dòng 2 T5-203 đã lưu
  trước khi fold; (ii) fold là phép hợp tập đơn điệu — added của dòng
  compacted sau fold = hợp của mọi dòng đã fold; compacted hiện tại giữ đúng
  173 tên (không thêm tên lạ, không mất tên nào so với compacted cũ) và ts
  của nó chính là ts dòng 2 #135; (iii) tái fold [compacted ts 1795814889 +
  dòng 2 tái dựng] cho ra byte-identical với ledger hiện tại (xem §3) — nếu
  dòng 2 #135 có tập khác, phép tái fold đã lệch.
- **Số hiệu repair là #135** (boot #135 = `8ea1f5e3`; parent đã xác nhận boot
  này = #135 ở (e)-203 — T5 chỉ ghi nhận boot_id + btime trên đĩa).

## §3. Fold dòng 2 #135 → 1 dòng compacted — ĐỐI CHIẾU THEO NỘI DUNG (ĐÚNG)

Kiểm lúc 05:46Z bằng `hidden_files/round204-t5/verify-t5-204.py` —
**42/42 PASS** (chạy lại toàn bộ chuỗi kiểm, không chỉ phần fold). Fold chạy
bằng mã host thật trên BẢN SAO trong `round204-t5/`, không chạm ledger thật.

| Kiểm | Kỳ vọng | Thực đo | Kết quả |
|---|---|---|---|
| Ledger hiện tại | 1 dòng (đã fold sau #135) | 1 dòng, 3.107 B, md5 `1218397e`, mtime 01:11:15Z | PASS |
| ts dòng compacted | 1795823718 (repair #135) | 1795823718 = 23:55:18Z | PASS |
| added / removed | 173 / 0 | 173 (không trùng lặp) / 0 | PASS |
| added == compacted cũ (0213b58d) | tập bằng nhau | only-cur = [] only-arch1 = []; **thứ tự list cũng giống hệt** | PASS |
| Chỉ khác compacted cũ ở ts | — | event/v/removed/added đều giống; ts 1795814889 → 1795823718 | PASS |
| Tái fold [compacted 1795814889 + dòng 2 #135 tái dựng] | byte-identical với ledger hiện tại | **byte-identical** (3.107 B, md5 `1218397e`) | PASS |
| Tái fold [compacted 1795814889 + dòng 2 #135 ĐÃ LƯU] | byte-identical với ledger hiện tại | **byte-identical** (md5 `1218397e`) | PASS |
| Hai cách tái dựng hội tụ | tái fold (dòng 2 tái dựng) == tái fold (dòng 2 đã lưu) | bằng nhau tuyệt đối | PASS |
| Re-fold ledger hiện tại | byte-identical (idempotence) | byte-identical, rc 0 | PASS |
| Khớp dự báo T5-203 §3 | ts 1795823718, added 173, 3.107 B | khớp cả ba | PASS |

**Giải thích chuỗi fold (đúng thiết kế, tiếp nối §3 T5-203):**
1. **21:21:34Z trên #134:** fold [compacted ts 1795780866/173 + dòng 2 #133
   ts 1795812631/106] → compacted ts **1795812631**, added 173 (đã xác minh
   đợt 203).
2. **21:28:09Z:** repair #134 append dòng 2 (ts 1795814889, 106) → ledger lại
   2 dòng.
3. **23:07:59Z trên #135 (preflight):** fold [compacted ts 1795812631/173 +
   dòng 2 #134 ts 1795814889/106] → compacted ts **1795814889**, added 173
   (đã xác minh đợt 203).
4. **23:55:18Z:** repair #135 append dòng 2 (ts 1795823718, 106) → ledger lại
   2 dòng, 5.016 B, md5 `55ebe9d2` (T5-203 kiểm chốt 23:57:10Z).
5. **01:11:15Z trên #136 (preflight, boot+82 s):** fold [compacted ts
   1795814889/173 + dòng 2 #135 ts 1795823718/106] → compacted ts
   **1795823718**, added 173 — chính là ledger T5-204 đọc (mtime
   01:11:15.081721676Z). Tái fold bước này byte-identical (cả hai cách tái
   dựng dòng 2).
- **Vì sao md5 đổi từ `0213b58d` sang `1218397e` dù added không đổi:** luật fold
  lấy ts = newest folded ts. Mỗi lần repair append dòng mới rồi fold lại, ts
  compacted nhảy lên ts của repair mới nhất; nội dung added giữ nguyên 173 vì
  mọi dòng 2 đều ⊆ dòng compacted. **T5 các đợt sau tiếp tục đối chiếu ledger
  theo NỘI DUNG dòng compacted (added 173 + ts = ts repair mới nhất), không
  đếm số dòng, không so md5 với bản cũ** (quy tắc F-200-T5-3, đứng).
- **Dự báo cho T5-205:** nếu host fold dòng 2 #137 về 1 dòng (sau repair
  #137, nếu có), compacted mới sẽ có ts = ts repair #137, added 173,
  3.107 B (chỉ ts đổi). Nếu không có repair #137, compacted giữ nguyên ts
  1795823718.

## §4. Reseed #137 + KHÔNG CÓ repair #136

**Reseed (trước repair #137 — chưa có repair nào trên #137 lúc kiểm):**
- Dòng thời gian (boot a7ca9a1b, btime 05:20:43Z): 05:35:41Z dpkg.log reset
  2 dòng `startup packages configure`; 05:35:42Z dpkg-state.txt reseed 890 →
  784 dòng (40.401 B); 05:46Z verify: live `dpkg-query -W` = 784 gói, snapshot
  = 784 dòng, **set (tên, phiên-bản) bằng nhau tuyệt đối** (only-live = []
  only-snap = []), cả 784 dòng đều `install ok installed`.
- Reseed không sinh delta line: thay đổi 890 → 784 dòng mà ledger không append
  do reseed (ledger mtime vẫn 01:11:15Z) = reseed silenced đúng thiết kế — lần
  thứ tư liên tiếp (sau #130, #133, #135).
- `/var/log/apt` không tồn tại trên boot #137 trước repair (như #130/#133/#135
  — apt chưa chạy lần nào trên boot này trước repair của watcher; replay của
  host dùng `apt-get update` nhưng chưa cài gì lúc kiểm chốt).
- **Caveat thời gian reseed (F-204-T5-3):** reseed lúc boot+899 s, không phải
  boot+63 s như #135 — vì cell chỉ khởi động ~05:35Z, chậm ~15 phút sau boot
  05:20:43Z (xem §5). Nội dung reseed vẫn đúng; chỉ mốc thời gian khác mẫu cũ.

**KHÔNG CÓ repair #136 (bằng chứng vắng mặt, 3 nguồn độc lập):**
- Ledger: dòng duy nhất mang ts 1795823718 (< btime #136 1795828193); không
  có dòng nào mang ts trong (1795828193, 1795843243); lần ghi ledger duy nhất
  trong đời boot #136 là fold 01:11:15Z.
- POSTBOOT: không có file POSTBOOT nào nhắc boot_id `43e3d296` trong
  `round203-t56/` (chỉ có POSTBOOT_PASS #135 + POSTBOOT_PASS-bd22dffd #134).
- Watcher: không có tiến trình watcher nào chạy lúc kiểm (watcher-203 chết
  theo reboot #136 01:09:53Z; T56-204 chưa respawn lúc 05:46Z — `round204-t56/`
  mới xuất hiện sau đó).
- Hệ quả: boot #136 KHÔNG có cờ POSTBOOT (đứng từ (c)-203: "#136 CHƯA CÓ CỜ
  POSTBOOT"); repair #136 không tồn tại — T56-204 làm POSTBOOT trên boot #137
  thay vì #136 (brief (r)-203 (8) viết trước khi boot #137 xuất hiện; parent/
  T10 lưu ý khi đọc brief T56-204).

## §5. Findings F-204-T5-n + trạng thái replay/W1

- **F-204-T5-1 (chính): repair #135 ghi dòng 2 ĐÚNG — xác minh độc lập lần
  hai.** Tái dựng từ apt log 108 − 2 = 106, khớp tuyệt đối dòng 2 đã lưu +
  tập #133/#134; dòng compacted sau fold mang đúng ts 1795823718 + added 173.
- **F-204-T5-2: fold dòng 2 #135 → compacted ts 1795823718 ĐÚNG THEO NỘI DUNG
  — khớp dự báo T5-203 từng số** (ts + added + size). Tái fold byte-identical
  bằng cả hai cách tái dựng dòng 2 (từ apt log và từ bản lưu).
- **F-204-T5-3 (quan sát MỚI — cell khởi động chậm ~15 phút sau boot #137):**
  boot #137 btime 05:20:43Z nhưng cell chỉ khởi động ~05:35Z: reseed snapshot
  05:35:42Z (boot+899 s), dpkg.log reset 05:35:41Z, replay pid 820 START
  05:35Z, lượt cron mở đợt 204 05:35:51Z. Các boot trước cell khởi động sau
  boot ~60–80 s (#135: reseed boot+63 s; #136: fold boot+82 s). Nội dung
  reseed/fold vẫn đúng; chỉ mốc thời gian lệch mẫu. T5 không xác minh nguyên
  nhân chậm (host-side); T7-204 kiểm lại mốc run 214 (lượt cron 09:35 +07
  theo (r)-203 nhưng đợt 204 mở 12:35:51 +07 — cùng khoảng chậm này).
- **F-204-T5-4: KHÔNG CÓ repair #136** (xem §4 — 3 nguồn độc lập). Boot #136
  không có cờ POSTBOOT; không có watcher nào để trigger repair trên #136.
- **F-204-T5-5 (replay host đang chạy trong lúc kiểm — KHÔNG PHẢI BÁO ĐỘNG):**
  preflight-opportunistic replay pid 820 chạy từ ~05:35Z, `apt-get update`
  pid 841 còn chạy lúc kiểm chốt 05:47:08Z (index refresh > 11 phút); recorder
  của replay bị silenced theo thiết kế (HATCH_OS_INTENT_DIR trỏ procfs vắng)
  nên ledger KHÔNG ĐỔI trong suốt lúc replay chạy (md5 `1218397e` giữ nguyên
  05:42–05:47Z; snapshot 784, live 784, dpkg.log 2 dòng — replay chưa cài gì).
  Lưu ý cho T4/T56: poller T4-204 ghi `apt=1` từ 05:45:25Z (thấy apt-get update
  của replay) — đó là tiến trình host, không phải của luồng nào trong đợt.
  Replay sẽ cài lại các gói theo intent đã ghi (dự kiến ~106 gói, về trạng
  thái 890) rồi reseed snapshot sau mỗi lần apt — T5-205 kiểm lại snapshot/
  live sau khi replay xong.
- **F-204-T5-6 (sai số của chính T5-204, đã sửa TRƯỚC khi chạy):** epoch tham
  chiếu mốc fold trong script verify gõ sai lần đầu (1795833075 thay vì
  1795828275 — lỗi số học tay, cùng họ F-201-T5-4/F-202-T5-5/F-203-T5-5); đã
  kiểm bằng `date -d` và sửa TRƯỚC khi chạy script — kết quả 42/42 PASS
  không bị ảnh hưởng. Bài học (đứng): ghi epoch bằng `date -d` từ timestamp
  thực đo, không tính tay.
- **W1 — 0 chồng lấn:** T4-204 bắt đầu poll 05:45:25Z (poll #1–#3, gate0 chưa
  đạt — POSTBOOT flag T4 đọc vẫn là bản cũ đợt 203, `t5flag=cu`; T56-204 làm
  POSTBOOT #137); **không có file W1-ACTIVE nào** trong lúc T5 làm việc
  (05:41–05:47Z); T5 chỉ chạy lệnh đọc nhẹ + fold trên bản sao (file 3–5 KB),
  không chạy apt, không ghi file nào ngoài thư mục làm việc của mình
  (`hidden_files/round204-t5/`). Mọi chồng lấn (nếu có) đều đã tự báo ở đây:
  KHÔNG CÓ.
- **F-199-T56-9 vẫn ĐÓNG.** Quy tắc giám sát giữ nguyên: repair append là
  BÌNH THƯỜNG; chỉ báo động khi replay append dòng hoặc repair không append;
  đối chiếu fold theo nội dung dòng compacted (added 173 + ts = ts repair mới
  nhất), không so md5 cũ.

## §6. Đề xuất cho parent (quyết ở aggregate 204)

- (a) Chấp nhận kết luận T5-204: repair #135 ĐÚNG (xác minh độc lập lần hai);
  fold dòng 2 #135 → compacted ts 1795823718 ĐÚNG theo nội dung (khớp dự báo
  T5-203 từng số); reseed #137 silenced ĐÚNG; KHÔNG CÓ repair #136; KHÔNG CÓ
  BÁO ĐỘNG.
- (b) Giữ nguyên quy tắc giám sát (T5-200 §6(c) + F-200-T5-3): đối chiếu fold
  theo NỘI DUNG dòng compacted (added 173 + ts = ts repair mới nhất), không
  so md5 với bản cũ.
- (c) Ghi nhận số hiệu repair đã xong là **#135** (boot 8ea1f5e3, đã xác nhận);
  **#136 KHÔNG CÓ repair** (không watcher, không append, không POSTBOOT);
  repair tiếp theo (nếu watcher-204 trigger trên #137) sẽ là **#137**.
  T5-205 kiểm lại nếu host fold dòng 2 #137 về 1 dòng compacted (dự báo ts =
  ts repair #137, added 173, 3.107 B) + kiểm snapshot/live sau khi replay
  hiện tại xong (dự kiến live 784 → 890).
- (d) Xem xét F-204-T5-3 (cell khởi động chậm ~15 phút sau boot #137) — mốc
  run 214 / giờ mở đợt 204 lệch khỏi (r)-203; thuộc T7-204 + parent, không
  phải mảng T5.
- (e) Không có thay đổi code nào từ T5-204 (chỉ kiểm tra đọc).

## §7. Batch stage

- 1 file mới: `docs/PHASE9_ROUND204_T5_LIMITS.md` (< 37.768 B).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round204-t5-recorder.txt`
  (NUL-delimited, 1 entry, có byte NUL cuối).
- KHÔNG stage file làm việc trong `hidden_files/round204-t5/` (script kiểm +
  output + bản sao ledger/snapshot/fold — chỉ để tham chiếu, T10 đối chiếu).
- Chờ push: 191–203 = 159/579/433/412 (theo aggregate 203 §14.2) + đợt 204
  (sau khi T10-204 đếm lại bằng dedup toàn cục) + 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
