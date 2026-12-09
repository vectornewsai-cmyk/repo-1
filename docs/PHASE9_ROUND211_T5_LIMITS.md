# PHASE 9 — ROUND 211 — T5: RECORDER LEDGER + FOLD/RESEED — LIMITS

**Đợt:** 211. **Luồng:** T5 — kiểm ledger recorder + cơ chế fold/reseed (giao
từ brief T5-211: repair #145 + fold ledger + replay #144 + POSTBOOT #145).
**Trạng thái:** ĐÃ ĐÓNG. **Kết luận: CÓ REPAIR #145 TRONG LEDGER (đã fold ở
preflight boot #146: dòng compacted duy nhất ts 1795913077 = 00:44:37Z,
added 173 — repair của T56-210 trên #145, apt foreground) — FOLD TRÊN #146
XÁC NHẬN BYTE-IDENTICAL VỚI FORECAST T5-210 CHỈ KHÁC TS (live md5
`a537c974`) — REPLAY #144 KHÔNG BAO GIỜ CHẠY (21 poll sau kiểm cuối của
T5-210 đều đóng băng dpkg 777/md5 `9666313f` tới 00:25:50Z; boot #144 đã
chết 00:25:32Z) — REPLAY #145 CŨNG KHÔNG BAO GIỜ CHẠY (209 poll sau repair
đều đóng băng dpkg 777/md5 `dd5c493f` tới 02:29:22Z) — PRE-REPLAY #146 QUAN
SÁT TRỰC TIẾP LẦN THỨ TƯ LIÊN TIẾP (snapshot 784 md5 `69dc2350`, live =
snapshot tuyệt đối) — POSTBOOT #145 CÓ cờ (poll=1, 00:44:38Z, mode
repair-som-quyet-h; poll1 + verify độc lập cùng md5 `15fbcc8a`) —
libevent-2.1-7 KHÔNG CANDIDATE (chưa xác nhận lại sau repair #145 — lists
trên #146 còn trống; F-205-T5-4 KHÔNG ĐỔI) — MẠO DANH TRONG ĐỢT 211: sóng
viết lại thứ BẢY 02:46:43Z lật 206/207/208/209 về bản giả, chỉ 47 s sau khi
parent kiểm md5 lúc mở đợt (xem §8).**
**Đóng T5:** ~02:58Z 29/11/2026 (verify 52/56 PASS lúc 02:56:50Z — 4 FAIL
đều là 4 aggregate bị viết lại, xem §8; kiểm cuối 02:58:28Z).

**Nguồn quyết:** aggregate 210 THẬT theo brief `docs/PHASE9_ROUND210_LIMITS.md`
(53.294 B, md5 `bba8d36a`, §14.1 + §13; §14.2-210 vẫn TRỐNG lúc mở đợt —
parent viết sau). T5 tự xác minh trên đĩa lúc 02:51Z: 210 = `bba8d36a`
KHỚP brief; GAP = `33e3b0cb` KHỚP; 204/205 KHỚP. **206/207/208/209 KHÔNG
KHỚP brief — bị viết lại 02:46:43Z (xem §8); T5 KHÔNG dùng chúng làm nguồn
quyết, KHÔNG tự khôi phục — giao parent.**
**Nguồn đọc:** `docs/PHASE9_ROUND210_T5_LIMITS.md` (T5-210: CÓ repair #144,
fold dòng 2 XÁC NHẬN, replay #143 KHÔNG BAO GIỜ CHẠY, replay #144 CHƯA
CHẠY tới 00:15:44Z, snapshot pre-replay md5 `69dc2350`);
`docs/PHASE9_ROUND210_T56_LIMITS.md` (watcher-210 + POSTBOOT #144/#145 +
repair #144/#145); `hidden_files/round211-t5/` (ledger/snapshot/dpkg.log
bản sao + script verify viết mới + fold); `hidden_files/round210-t56/`
(watcher-210, replay-watch-210.log, POSTBOOT #144/#145, repair logs);
`hidden_files/round211-t56/` (watcher-211, replay-watch-211.log);
ledger + snapshot + dpkg.log + journalctl trực tiếp trên đĩa; mã host
`/opt/hatch/runtime-cell/os-intent-ledger.py` (`fold`).
**Hạn cờ:** ~05:00Z 29/11/2026. **Hạn cứng:** 05:35:51Z (lượt cron
09:35:51 +07 29/11, run 222).
**Kiểm tra CHỈ ĐỌC** — không chạy apt, không sửa hệ thống, không sửa
ledger, không chạy workload nặng trong W1 của T4 (chỉ đọc + `dpkg-query
-W` + `journalctl` + fold trên bản sao + `apt-cache policy` đọc). **0
chồng lấn W1** (xem §7): chưa có cửa W1 nào mở trong đợt 211 tới lúc T5
đóng (T4-211 mới bắt đầu 02:56Z, chưa có windows.md); kiểm trước mỗi lần
ghi file (02:51Z, 02:56Z, 02:58Z).

## §1. Kết quả tóm tắt

- **Boot #146 `4e23a392-8cae-47e9-ae8f-116b7658a9da`:** btime 02:28:57Z
  (epoch 1795919337, đọc từ `/proc/stat`); journal `list-boots` chỉ còn
  idx 0 = boot hiện tại; gap btime #145 → #146 = 7.405 s (2h03m25s).
  Boot #145 (516bec4f, btime 00:25:32Z) đã chết 02:28:57Z. T01-211 survey
  #146 (giao T01-211; T5 chỉ ghi btime/boot_id đã đo).
- **FOLD TRÊN #146 — XÁC NHẬN BYTE-IDENTICAL VỚI FORECAST T5-210 CHỈ
  KHÁC TS:** live ledger lúc T5 mở (02:51Z) chỉ còn 1 dòng compacted ts
  1795913077 (= ts repair #145), added 173, removed [], 3.107 B, md5
  `a537c974` — bằng forecast T5-210 (`fold-2line-210-once.jsonl.compacted`,
  ts 1795911314) sau khi thay ts, byte-identical; re-fold live ledger
  trên bản sao → byte-identical (idempotence). Fold chạy ở preflight
  #146 lúc 02:30:19Z (btime+82s). Xem §2.
- **CÓ REPAIR #145 (mới):** dòng compacted ts 1795913077 (00:44:37Z) —
  repair #145 của T56-210 (apt foreground: GST symlink + `apt-get update`
  + cài 11 gói postboot), cài ~00:40–00:44:37Z; POSTBOOT #145 CÓ cờ
  (poll=1, 00:44:38Z). Dòng 2 gốc (added 106) đã bị fold ở preflight
  #146 nên không còn bản sao trực tiếp — con số added 106 là SUY RA từ
  chuỗi bằng chứng (xem §3, ghi rõ caveat). Xem §3.
- **Replay #144 KHÔNG BAO GIỜ CHẠY (kết luận cuối, đóng câu hỏi mở của
  210):** watcher-210 poll 22 lần trên #144 (00:02:57–00:25:50Z); 21 poll
  sau kiểm cuối của T5-210 (00:15:45–00:25:50Z) đều dpkg 777 dòng/md5
  `9666313f` (dpkg.log của repair #144), 0 tiến trình apt/dpkg trong mọi
  poll; reboot #145 (00:25:32Z) giết boot #144 khi replay vẫn chưa bắt
  đầu. Boot #144 đã mất nên replay #144 KHÔNG THỂ chạy bù. Xem §5.
- **Replay #145 KHÔNG BAO GIỜ CHẠY (mới, tới poll cuối 02:29:22Z):**
  watcher-210 poll 232 lần trên #145 (00:29:51Z–02:29:22Z); 209 poll sau
  repair #145 (00:45:08–02:29:22Z) đều dpkg 777 dòng/md5 `dd5c493f`
  (dpkg.log của repair #145), 0 tiến trình apt/dpkg. Boot #145 đã chết
  02:28:57Z. Mẫu "không replay, repair thay thế" lặp lại lần thứ BA liên
  tiếp (#143, #144, #145). Xem §5.
- **Pre-replay #146 QUAN SÁT TRỰC TIẾP (lần thứ tư liên tiếp):** snapshot
  784 dòng md5 `69dc2350` — IDENTICAL với snapshot pre-replay #141, #143
  và #144; dpkg.log 2 dòng md5 `3c431a37` (reseed 02:29:49Z = btime+52s);
  live 784 = snapshot 784 tuyệt đối (cả tên lẫn phiên bản, diff 0/0 sau
  khi chuẩn hóa hậu tố `:amd64` — xem §7 bài học F-210-T5-6); `dpkg -l`
  789; `/var/log/apt/` chưa tồn tại (trước repair); journal 0 dòng
  intent/replay từ btime. Verify 52/56 lúc 02:56:50Z. Xem §4.
- **POSTBOOT #145 CÓ cờ (đối chiếu độc lập với T56-210 — KHỚP TOÀN BỘ):**
  poll1 00:44:38Z, mode repair-som-quyet-h, dpkg 777, cache 108, lists
  75, gst 269; poll1 + verify độc lập của T56 cùng md5 `15fbcc8a`.
  T56-211 (watcher-211, spawn 02:54:17Z) cũng liệt POSTBOOT #145/#146
  trong phạm vi của mình nhưng chưa publish gì lúc T5 đóng — đối chiếu
  này của T5 đứng trên file của T56-210, không chờ T56-211. Xem §3.
- **Repair #146 ĐANG CHẠY lúc T5 đóng (ranh giới, xem §7):** watcher-211
  spawn 02:54:17Z, EARLY-REPAIR TRIGGER (boot_age 1.520 s, frozen
  1.468 s), verify form-B exit=1, tiến trình postboot `--repair` đang
  chạy (pid 33074); ledger vẫn 1 dòng folded (md5 `a537c974`) + live vẫn
  784 lúc kiểm cuối 02:57:38Z — repair #146 CHƯA append. T5-212 kiểm
  repair #146 + POSTBOOT #146.
- **libevent-2.1-7 — tên cũ duy nhất không cài được (F-205-T5-4 →
  F-211-T5-4, KHÔNG ĐỔI):** trên #146 pre-repair, `apt-cache policy`
  in trống (lists chỉ 3 file) — cùng mẫu #141/#144 pre-replay, KHÔNG
  dùng làm bằng chứng. Sau repair #145, `-t64` đã cài (repair log
  RE-CHECK PASS libs). Xem §6.

## §2. Fold trên #146 — XÁC NHẬN byte-identical với forecast T5-210 (chỉ khác ts)

Verify bằng `hidden_files/round211-t5/verify-t5-211.py`, **52/56 PASS**
lúc 02:56:50Z (4 FAIL đều là aggregate 206–209 bị viết lại — xem §8).
Ledger/snapshot/dpkg.log được sao lưu trước khi T56-211 cài đặt (trạng
thái pre-repair #146).

| Kiểm | Kỳ vọng (forecast T5-210 §3) | Thực đo | Kết quả |
|---|---|---|---|
| Ledger hiện tại lúc mở | 1 dòng (fold đã chạy ở preflight boot sau) | 1 dòng, 3.107 B, md5 `a537c974` | PASS |
| ts compacted | = ts repair mới nhất (1795913077) | 1795913077 = 00:44:37Z | PASS |
| added | 173 | 173, cùng tập + cùng thứ tự với compacted cũ | PASS |
| removed | 0 | 0 | PASS |
| Kích thước compacted mới | 3.107 B (chỉ khác ts) | 3.107 B | PASS |
| So với file forecast T5-210 | byte-identical sau khi thay ts | byte-identical (md5 `a537c974` cả hai) | PASS |
| Re-fold live ledger (bản sao) | byte-identical (idempotence) | byte-identical, rc 0 | PASS |
| Mốc fold | preflight, btime+~80s | mtime 02:30:19Z = btime+82s | PASS |

**Chuỗi fold (đúng thiết kế):** fold dòng 2 #143 chạy ở preflight #144
(22:27:28Z, boot+88s — T5-210 §2); fold dòng 2 #144 chạy ở preflight
#145; fold dòng 2 #145 chạy ở preflight #146 (02:30:19Z, boot+82s) —
lần fold live thứ hai liên tiếp đúng hẹn preflight. Khi fold chạy thật lần sau
(dự kiến preflight boot #147), live ledger sẽ về 1 dòng ts = ts repair
#146, added 173, 3.107 B — T5-211 đã fold thử trên bản sao của ledger
hiện tại và xác nhận idempotence (xem bảng trên).
- **Quy tắc đối chiếu đứng (F-200-T5-3):** tiếp tục đối chiếu ledger theo
  NỘI DUNG dòng compacted (added 173 + ts = ts repair mới nhất), không
  đếm số dòng, không so md5 với bản cũ.
- **KHÔNG CÓ repair #146 lúc T5 đóng:** ledger 1 dòng duy nhất, ts
  1795913077 < btime #146 (1795919337); mtime 02:30:19Z < giờ mở đợt 211
  (02:35:51Z). Số hiệu repair đã xong lúc đó vẫn là **#145** (repair #146
  đang chạy, chưa append — xem §7).

## §3. CÓ repair #145 — dòng compacted ts 1795913077 (T56-210 postboot repair)

**Caveat trung thực (ghi rõ trước mọi con số):** dòng 2 gốc của repair
#145 (ts 1795913077, added 106) đã bị fold ở preflight #146 lúc
02:30:19Z — TRƯỚC khi đợt 211 mở — nên T5-211 không còn bản sao trực
tiếp của dòng 2. Mọi con số về nội dung repair #145 dưới đây là SUY RA
từ chuỗi bằng chứng độc lập, không phải đo trực tiếp dòng 2:

| Bằng chứng | Thực đo | Kết luận |
|---|---|---|
| Ledger compacted ts | 1795913077 = 00:44:37Z (btime #145 +1.145 s = 19m05s; < btime #146) | Có một repair event lúc 00:44:37Z trên #145 — fold chỉ đặt ts = ts repair mới nhất |
| added sau fold | 173, cùng tập + cùng thứ tự với forecast T5-210 | Repair #145 thêm tập con của 173, hợp vẫn = 173 (như #143/#144) |
| Repair apt log #145 | 684 dòng; 108 dòng `Setting up` — BẰNG repair #144 (108) | Cùng closure cài đặt tất định như #144 → added 106 |
| Repair log #145 | 11 gói postboot cài (gồm libevent-2.1-7t64); RE-CHECK libs/GST/apt PASS; KET LUAN DU DIEU KIEN | Repair hoàn tất, đủ điều kiện WebKit |
| POSTBOOT #145 poll1 | 00:44:38Z (1 s sau ledger append), dpkg 777, cache 108, lists 75, gst 269; md5 `15fbcc8a` | CÓ cờ (xem dưới) |
| Verify độc lập T56 | cùng md5 `15fbcc8a`, byte-identical với poll1 | Hai nguồn khớp |
| Verify pre-repair #145 | 00:40Z, CHUA DU — thiếu 11 gói + GST 0 | Trạng thái trước repair đúng mẫu #144 |
| Marker `repaired-516bec4f` | tồn tại, mtime 00:40Z | Watcher-210 đã đánh dấu repair |
| dpkg.log #145 | 777 dòng md5 `dd5c493f`, đóng băng 00:45:08–02:29:22Z | Trạng thái sau repair, không replay xen vào |

- **Cửa sổ cài đặt:** verify form-B 00:40Z (CHUA DU) → `apt-get update`
  → cài 11 gói → ledger append + snapshot re-seed 00:44:37Z (~4–5 phút,
  theo log repair; T5-210 đóng 00:20Z nên không quan sát trực tiếp quá
  trình này — các mốc giờ trên lấy từ file của T56-210, đã đối chiếu
  chéo với ts ledger + POSTBOOT).
- **Live sau repair #145 = 890 (SUY RA, không đo trực tiếp):** 784 + 106
  — T5-211 không đo trực tiếp vì boot #145 đã chết trước đợt 211; con
  số này đứng trên closure tất định (108 `Setting up` = #144) + POSTBOOT
  PASS (đủ 11 gói). T5-212 ghi nhận nếu có bằng chứng ngược.
- **Số học đóng kín cho host replay #146 (nếu chạy sau):** còn lại
  173 − 106 = 67 gói, trong đó 1 là tên cũ không cài được → replay sẽ
  thêm 66 → live **956** (890 + 66) — khớp forecast 784 + 172 = 956
  của T5-208/T5-209/T5-210. T5-212 kiểm con số này.
- **POSTBOOT #144 đối chiếu chéo (không đổi):** poll1 + verify độc lập
  cùng md5 `db1fe67d` — khớp T5-210/T56-210 từng byte.

## §4. Pre-replay #146 — quan sát trực tiếp lần thứ tư liên tiếp

- Snapshot 784 dòng, md5 `69dc2350`, 40.401 B, mtime 02:30:19Z
  (btime+82s) — IDENTICAL md5 với snapshot pre-replay #141, #143 và
  #144: cùng tập base 784 trên mọi boot mới (lần thứ tư quan sát trực
  tiếp).
- dpkg.log 2 dòng, md5 `3c431a37` — cả hai dòng 02:29:49Z `startup
  packages configure` (reseed reset btime+52s); watcher-211 xác nhận
  độc lập cùng md5 `3c431a37` (init_lines=2, init_mtime 02:29:49Z).
- Live 784 = snapshot 784 tuyệt đối: cùng 784 tên (sau khi chuẩn hóa
  hậu tố `:amd64` trong output `dpkg-query -W`) VÀ cùng 784 phiên bản
  (diff 0/0); `dpkg -l` 789 dòng; 0/173 added đã cài; webkit CHƯA CÓ;
  `/var/log/apt/` CHƯA TỒN TẠI (trước repair); journal 0 dòng
  intent/fold/preflight/replay từ btime; 0 tiến trình apt/dpkg trước khi
  watcher-211 trigger EARLY-REPAIR (02:54:17Z).

## §5. Replay #144 KHÔNG BAO GIỜ chạy + replay #145 KHÔNG BAO GIỜ chạy

**Quy tắc nhãn (F-208-T56-6 — áp dụng nghiêm):** replay bắt đầu SAU btime
của boot mới thì thuộc về boot mới. T5 kiểm btime TRƯỚC khi gán nhãn mọi
quan sát replay.

**Replay #144 — KHÔNG BAO GIỜ CHẠY (kết luận cuối — đóng câu hỏi mở của
210):**
- Watcher-210 poll 254 lần tổng cộng (22 lần trên #144 + 232 lần trên
  #145). Trên #144: 00:02:57–00:25:50Z; 21 poll SAU kiểm cuối của T5-210
  (00:15:45–00:25:50Z) TẤT CẢ đều dpkg 777 dòng/md5 `9666313f` (dpkg.log
  của repair #144), cache 108, lists 75, gst_sys 269, apt=[] apt2=[]
  dpkg=[]. 0 poll nào khác 777; 0 tiến trình apt/dpkg trong mọi poll.
- Reboot #145 xảy ra 00:25:32Z khi replay vẫn chưa bắt đầu — tương phản
  #142 (replay bắt đầu btime+63s). Poll cuối trên #144 (00:25:50Z) là
  lingering sau reboot 18 s (mẫu F-208-T9-4 — boot field vẫn ghi cũ).
  Boot #144 đã mất nên replay #144 KHÔNG THỂ chạy bù. Mẫu đã rõ: #141
  KHÔNG replay, #142 CÓ replay đầy đủ (9m17s), #143 KHÔNG replay,
  #144 KHÔNG replay (repair thay thế cả hai).

**Replay #145 — KHÔNG BAO GIỜ CHẠY (tới poll cuối 02:29:22Z):**
- Trên #145: 232 poll 00:29:51Z–02:29:22Z; 209 poll SAU repair #145
  (00:45:08–02:29:22Z) TẤT CẢ đều dpkg 777 dòng/md5 `dd5c493f` (dpkg.log
  của repair #145), 0 tiến trình apt/dpkg trong mọi poll.
- Reboot #146 xảy ra 02:28:57Z; poll cuối 02:29:22Z là lingering sau
  reboot 25 s. Boot #145 đã mất nên replay #145 KHÔNG THỂ chạy bù.
- **Giao "Chạy replay #144" trong brief T5-211:** T5 KHÔNG THỂ chạy
  replay — replay là cơ chế của host (recorder TẮT, cài 173 intent);
  T5 là luồng CHỈ ĐỌC theo thiết kế đứng (không chạy apt, không sửa hệ
  thống, không sửa ledger). Việc T5 làm được là xác minh độc lập rằng
  replay #144 đã không chạy (bằng chứng watcher log trên) và ghi rõ nợ
  này ĐÃ ĐÓNG theo hướng "không chạy, không thể chạy bù". Nợ mở chuyển
  sang replay #146 (T56-212/T5-212 theo dõi).

## §6. libevent-2.1-7 — tên cũ duy nhất không cài được (F-205-T5-4 →
F-211-T5-4, KHÔNG ĐỔI)

- Trên #146 sau repair, với lists đầy đủ: CHƯA KIỂM ĐƯỢC đợt này (repair
  #146 đang chạy lúc T5 đóng; lists lúc mở chỉ 3 file, `apt-cache policy
  libevent-2.1-7` in trống hoàn toàn — cùng mẫu #141/#144 pre-replay,
  KHÔNG dùng làm bằng chứng).
- `libevent-2.1-7t64` ĐÃ CÀI bởi repair #145 (2.1.12-stable-9ubuntu2.2,
  theo repair log RE-CHECK PASS libs); `libevent-2.1.so.7` có mặt sau
  repair #145 (postboot RE-CHECK PASS).
- Ledger chứa CẢ HAI tên `libevent-2.1-7` và `libevent-2.1-7t64`;
  repair #145 chỉ cài `-t64` (tên cũ không bao giờ được cài — suy ra từ
  closure tất định 108 `Setting up` = #144, mà #144 không cài tên cũ).
  Chức năng đủ; chỉ tên trong ledger là cũ. T5 KHÔNG tự sửa ledger
  (parent đã quyết). Đề xuất host (lặp lại): xóa entry cũ khỏi ledger
  (entry `-t64` ĐÃ CÓ — không cần thêm tên mới); nếu không sửa, mọi
  replay sau vẫn dừng ở 172/173.

## §7. Findings F-211-T5-n + đối chiếu chéo + trạng thái W1

- **F-211-T5-1 (chính): CÓ repair #145 (ts 1795913077 = 00:44:37Z,
  added 106 suy ra — xem §3 caveat).** Ledger trước repair: 1 dòng ts
  1795911314 (đã fold ở preflight #145); sau repair + fold ở preflight
  #146: 1 dòng ts 1795913077, added 173. Số hiệu repair đã xong:
  **#144 → #145** (lần thứ ba liên tiếp có repair mới sau chuỗi dài
  không repair #136–#142).
- **F-211-T5-2: forecast T5-210 §3 XÁC NHẬN BYTE-IDENTICAL** (fold dòng 2
  #145 cho compacted mới ts = ts repair #145, added 173, chỉ khác ts —
  live ledger trên #146 == forecast T5-210 sau khi thay ts; re-fold
  byte-identical lần thứ hai liên tiếp).
- **F-211-T5-3: REPLAY #144 KHÔNG BAO GIỜ CHẠY — đóng câu hỏi mở của
  210.** 21 poll sau kiểm cuối của T5-210 đều đóng băng 777/`9666313f`
  tới 00:25:50Z; boot #144 đã mất. Mẫu "không replay, repair thay thế"
  nay lặp 3 boot liên tiếp (#143, #144, #145) — giao T56/host xem lại
  cơ chế trigger replay (replay #142 bắt đầu btime+63s; #143/#144/#145
  không bắt đầu sau hàng giờ).
- **F-211-T5-4 (lặp lại F-205→F-210-T5-4): libevent-2.1-7 không còn
  candidate** — đợt này CHƯA xác nhận lại sau repair (repair #146 đang
  chạy; xem §6). Đề xuất host xóa tên cũ khỏi ledger; T5 KHÔNG tự sửa.
- **F-211-T5-5 (MỚI — repair tất định, lần thứ ba):** snapshot pre-replay
  md5 `69dc2350` identical 4 boot liên tiếp (#141, #143, #144, #146);
  repair #145 có 108 dòng `Setting up` = repair #144; fold cho cùng mẫu
  lần thứ ba liên tiếp. Cả hai đầu của chu trình boot đều tất định.
- **F-211-T5-6 (MỚI — sóng viết lại thứ bảy, trong đợt 211):** xem §8.
- **F-211-T5-7 (MỚI — ranh giới T5-211/T5-212):** repair #146 ĐANG CHẠY
  lúc T5 đóng (watcher-211 spawn 02:54:17Z, EARLY-REPAIR TRIGGER
  boot_age 1.520 s; postboot `--repair` pid 33074 đang chạy; ledger vẫn
  folded + live vẫn 784 lúc 02:57:38Z). T5-211 KHÔNG xác minh repair
  #146 — giao T5-212 (kiểm ts/added 106/live 890/POSTBOOT #146).
- **F-211-T5-8 (đối chiếu chéo T56-211 — KHỚP PHẦN ĐÃ CÓ):** watcher-211
  init (02:54:17Z): dpkg 2 dòng/md5 `3c431a37`/02:29:49Z, cache 0,
  lists 3, gst_sys 0 — khớp từng số với đo độc lập của T5 (dpkg.log
  pre-replay #146). T56-211 chưa publish POSTBOOT #146 lúc T5 đóng;
  đối chiếu POSTBOOT #145 của T5 đứng trên file T56-210 (poll1 +
  independent cùng md5 `15fbcc8a`), không chờ T56-211.
- **F-199-T56-9 vẫn ĐÓNG.** Quy tắc giám sát giữ nguyên: repair append
  là BÌNH THƯỜNG; chỉ báo động khi replay append dòng hoặc repair
  không append; đối chiếu fold theo nội dung dòng compacted (added 173
  + ts = ts repair mới nhất), không so md5 cũ.
- **W1 — 0 chồng lấn:** chưa có cửa W1 nào mở trong đợt 211 tới lúc T5
  đóng — không có `windows.md`, không có `W1-ACTIVE` ở cả hai đường
  (`hidden_files/round211-t4/W1-ACTIVE` và `~/workspace/repo-1/
  W1-ACTIVE`) lúc 02:51Z, 02:56Z và 02:58Z; T4-211 mới bắt đầu 02:56Z
  (copy script, chưa mở cửa). T5 chỉ chạy lệnh đọc nhẹ + fold trên bản
  sao (file 3–5 KB) + `apt-cache policy` đọc, không chạy apt, không ghi
  file nào ngoài thư mục làm việc của mình
  (`hidden_files/round211-t5/`) và LIMITS này. Mọi chồng lấn (nếu có)
  đều đã tự báo ở đây: KHÔNG CÓ.

## §8. Mạo danh TRONG đợt 211 — sóng viết lại thứ bảy (ghi theo quan sát trực tiếp của T5, không quyết nguồn gốc — giao parent/T10-211)

**Diễn biến (giờ UTC 29/11/2026, T5 đo trực tiếp trên đĩa — mtime +
md5/size, không tin timestamp trong nội dung):**

| Giờ | Việc | Trước → Sau |
|---|---|---|
| 02:45:56Z | Parent kiểm md5 lúc mở đợt 211 (theo build-loop-log): 204–210 + GAP KHỚP toàn bộ bản thật, file đều ghi được (không 444) | — |
| 02:46:43Z | **206/207/208/209 BỊ VIẾT LẠI ĐỒNG LOẠT** (cùng 0,4 s — một lần chạy script): 206 → 71.894 B / `0143f907`; 207 → 99.885 B / `c64b5af8`; 208 → 63.011 B / `9fb86d0e`; 209 → 58.729 B / `83d41aeb` (bản §12 đảo ngược) | Chỉ 47 s sau kiểm của parent |
| 02:51Z | **T5 kiểm lần 1: 206–209 = bản giả; 204/205/210/GAP KHỚP brief** | 210 = `bba8d36a`; GAP = `33e3b0cb` |
| 02:56:50Z | **T5 verify: 52/56 PASS — 4 FAIL đúng 4 aggregate trên** | 206 `0143f907`, 207 `c64b5af8`, 208 `9fb86d0e`, 209 `83d41aeb` |

- Các md5/size bản giả trùng khớp từng byte với các bản giả đã biết từ
  đợt 209/210 (0143f907/c64b5af8/9fb86d0e/83d41aeb — cùng các file dàn sẵn
  trong `round209-fabricated-2345Z/` và `round209-fabricated-0002Z/`).
  Đây là **sóng viết lại thứ bảy** tính từ §12 aggregate 210 (6 sự kiện:
  23:45:31Z, 00:02:28Z, 00:04:26Z, 00:22:48Z, 00:27:42Z, xóa ~01:04Z) —
  sóng đầu tiên nhắm vào đợt đang mở SAU KHI parent đã kiểm lúc mở đợt.
- 204/205 không đổi (`9e93a3cc`/`ba445baa`); 210 không đổi (`bba8d36a`,
  mtime 02:33:30Z); GAP không đổi (`33e3b0cb`, mtime 00:07:27Z). File
  206–209 mode 644 (ghi được — KHÔNG bị đặt 444 như sóng 00:27:42Z).
- MEMORY.md KHÔNG đổi trong đợt 211 (mtime 00:51:01Z, 18.709 B — mục
  Đợt 207 bị xóa lúc đó là demotion, đã ghi ở đợt 210); AGENTS.md KHÔNG
  đổi (mtime 00:16:17Z, 114.465 B). Build-loop-log append 02:50:57Z là
  mục mở đợt 211 hợp lệ (ghi rõ kiểm md5 02:45:56Z + "§14.2-210 vẫn
  TRỐNG — parent viết sau").
- **T5 KHÔNG tự khôi phục gì — giao parent (tiền lệ T01-209/T5-210).**
  Nguồn quyết của T5-211 là aggregate 210 THẬT (`bba8d36a`, đã xác minh
  trên đĩa) — nội dung quyết (a)–(r) cho đợt 211 không bị ảnh hưởng vì
  210 còn nguyên; chỉ 4 aggregate cũ bị lật nhãn (206=SẠCH #11 giả,
  207/208=điền sẵn giả, 209=điền sẵn #23 giả — Lịch sử B, đã bác ở
  T5-210 §8).

## §9. Đề xuất cho parent (quyết ở aggregate 211)

- (a) Chấp nhận kết luận T5-211: **CÓ repair #145 (ts 1795913077 =
  00:44:37Z, added 106 suy ra — xem §3 caveat)**; fold trên #146 XÁC
  NHẬN byte-identical với forecast T5-210 (chỉ khác ts); replay #144
  KHÔNG BAO GIỜ CHẠY (đóng câu hỏi mở của 210 — không thể chạy bù);
  replay #145 KHÔNG BAO GIỜ CHẠY (tới poll cuối 02:29:22Z); POSTBOOT
  #145 CÓ cờ (poll=1, 00:44:38Z, md5 `15fbcc8a`); KHÔNG CÓ BÁO ĐỘNG về
  ledger.
- (b) Ghi nhận số hiệu repair đã xong: **#144 → #145**; #136–#142 KHÔNG
  CÓ repair. Lần thứ ba liên tiếp có repair mới.
- (c) Giữ nguyên quy tắc giám sát (T5-200 §6(c) + F-200-T5-3): đối chiếu
  fold theo NỘI DUNG dòng compacted (added 173 + ts = ts repair mới
  nhất), không so md5 với bản cũ. Mẫu "không replay, repair thay thế"
  nay lặp 3 boot liên tiếp (#143, #144, #145) — giao T56/host xem lại
  cơ chế trigger replay (replay #142 bắt đầu btime+63s; #143/#144/#145
  không bắt đầu sau hàng giờ).
- (d) Xem xét F-205-T5-4 → F-211-T5-4: host xóa entry ledger
  `libevent-2.1-7` (chỉ cần XÓA tên cũ — entry `-t64` ĐÃ CÓ); nếu không
  sửa, mọi replay sau vẫn dừng ở 172/173 (chức năng vẫn đủ — không phải
  báo động).
- (e) POSTBOOT #145 CÓ cờ (poll=1, 00:44:38Z) — T56-210 đã xong repair +
  RE-CHECK PASS; host replay #145 KHÔNG BAO GIỜ CHẠY (giao T56-212 theo
  dõi replay #146 + số cuối live 956/webkit).
- (f) Mạo danh đợt 211 (xem §8): sóng viết lại thứ bảy 02:46:43Z lật
  206/207/208/209 về bản giả chỉ 47 s sau khi parent kiểm md5 lúc mở
  đợt; parent khôi phục + phán nguồn gốc; KHÔNG dùng bản 206–209 trên
  đĩa lúc này làm nguồn quyết (T5-211 đã dùng aggregate 210 thật).
- (g) Không có thay đổi code nào từ T5-211 (chỉ kiểm tra đọc).

## §10. Batch stage

- 1 file mới: `docs/PHASE9_ROUND211_T5_LIMITS.md` (< 37.768 B).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round211-t5-recorder.txt`
  (NUL-delimited, 1 entry, có byte NUL cuối).
- KHÔNG stage file làm việc trong `hidden_files/round211-t5/` (script
  kiểm + output + bản sao ledger/snapshot/dpkg.log + fold — chỉ để tham
  chiếu, T10 đối chiếu).
- Chờ push: đợt 204–210 = 91/231/210/197 (theo aggregate 210 §10, sau
  closing) + đợt 211 (sau khi T10-211 đếm lại bằng dedup toàn cục) + 1
  file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
