# PHASE 9 — ROUND 215 — T5: RECORDER LEDGER + FOLD/RESEED — LIMITS

**Đợt:** 215. **Luồng:** T5 — kiểm ledger recorder sau fold + replay +
hòa giải lệch số fold (giao từ §14.2-214 (k)/(r)). **Trạng thái:** ĐÃ ĐÓNG.
**Kết luận: HÒA GIẢI FOLD ĐỨNG YÊN — ĐÃ XÁC MINH LẠI TRỰC TIẾP: repair
#146 mang 106 (dòng sự kiện — đếm lại từ apt log: 108 dòng `Setting up`,
108 tên distinct, trừ 2 gói nâng cấp base = 106, tập trùng khớp từng tên
với dòng line-2 của repair #144 và với repair #145); ledger sau fold mang
173 (hợp tích lũy — đếm trực tiếp lại từ đầu, khớp T10-212/T5-213/T5-214
từng số). Cả hai số đều đúng, khác đối tượng đo — không còn mâu thuẫn treo.
— REPLAY #151 ĐÃ CHẠY THẬT (boot replay thứ tư liên tiếp sau #147/#149/
#150): reseed 12:28:24Z (btime+59s), cài 12:28:54–12:32:25Z (~3m31s),
dpkg.log 1.510 dòng đóng băng md5 `b370fce9` (237 poll đóng băng,
12:32:25Z → 14:30:55Z = 7.110 s), lists 3 → 37, gst_sys 0 → 269, cache 174
suốt; REPLAY_DONE + postboot poll0 exit 0 lúc 12:32:55Z; POSTBOOT #151 CÓ
cờ (poll0 + verify độc lập byte-identical md5 `22b7ec00`) — CAVEAT ĐỨNG
(F-215-T5-1): KHÔNG còn bản sao dpkg.log của #151 trên đĩa (live đã reset
2 lần kể từ đó — lần #152), nên số 172/173 THEO GÓI của #151 KHÔNG đếm
trực tiếp được đợt này; verdict "replay #151 chạy thật" dựa trên tiến
trình poll của watcher + md5 đóng băng + POSTBOOT + ledger không đổi +
trạng thái live #152 (956 = snapshot, cùng md5 với #150) — KHÔNG suy ra
số gói từ các nguồn đó. — KHÔNG CÓ REPAIR #151 (ledger vẫn 1 dòng; 0 dòng
TRIGGER/REPAIR; 0 marker repaired) — FOLD #146 VẪN LÀ FOLD DUY NHẤT
(re-fold live ledger byte-identical; #148/#149/#150/#151 bỏ qua compaction
vì ledger đã trùng fold) — §14.2-211 ĐÃ NGÃ NGŨ LÀ QUYẾT THẬT CỦA PARENT
(Chuỗi B THẬT) — bất đồng T5-212 ĐÃ ĐÓNG, không mở lại (xem §8); §14.2-214
ghi CHƯA NGÃ NGŨ về tác giả trong chính aggregate — T5 không phán nguồn
gốc, chỉ dùng (k)/(r) làm giao việc và tự xác minh mọi số trên đĩa.**
**Đóng T5:** ~15:23Z 29/11/2026 (verify 117/117 PASS lúc 15:21:58Z — script
viết mới `hidden_files/round215-t5/verify-t5-215.py`; kiểm W1 cuối
15:22:45Z).

**Nguồn quyết DUY NHẤT:** aggregate 214 `docs/PHASE9_ROUND214_LIMITS.md`
(73.859 B, md5 `de6942e7` — T5 tự đo lúc mở phiên ~15:13Z, KHỚP brief;
§14.2-214 do lượt handoff run 225 viết + parent lượt cron run 226 đính
chính (q) 214→215 và boot #151→#152; tác giả §14.2 ghi CHƯA NGÃ NGŨ —
xem §8). **206–209 KHÔNG DÙNG làm nguồn quyết (HOLD — ghi nguyên trạng
trên đĩa, không chọn phe).**
**Nguồn đọc:** `docs/PHASE9_ROUND214_T5_LIMITS.md` (T5-214: hòa giải
173 vs 106, replay #150 chạy thật, replay #149 xác minh lại);
`docs/PHASE9_ROUND214_T56_LIMITS.md` (watcher-214 + POSTBOOT #150/#151
+ replay #151); `hidden_files/round215-t5/` (ledger/snapshot/dpkg.log/
history.log bản sao + script verify viết mới + fold + lát cắt watcher
spawn-2); `hidden_files/round214-t5/` (bản sao #150 + verify-t5-214.py);
`hidden_files/round213-t5/` (bản sao #149 + verify-t5-213.py);
`hidden_files/round210-t5/` (ledger 2 dòng repair #144 còn sống);
`hidden_files/round211-t56/` (apt log repair #146) +
`round210-t56/` (apt log repair #145); `hidden_files/round214-t56/`
(watcher-214, replay-watch-214.log, POSTBOOT #150/#151);
`hidden_files/round215-t56/` (watcher-215, POSTBOOT #152);
`hidden_files/round214-t4/windows.md` (cửa W1 đợt 214, đã đóng) +
`hidden_files/round215-t4/windows.md` (cửa W1 đợt 215, T4-215 viết
15:18Z — chưa có cửa nào mở); ledger + snapshot + dpkg.log +
history.log + term.log + journalctl trực tiếp trên đĩa; mã host
`/opt/hatch/runtime-cell/os-intent-ledger.py` (`fold`) +
`/opt/hatch/runtime-cell/hatch-preflight-opportunistic`
(`compact_os_intent_ledger`, ~dòng 768).
**Hạn cờ:** ~17:00Z 29/11/2026. **Hạn cứng:** 17:35:51Z (lượt cron
21:35:51 +07 29/11, run 226).
**Kiểm tra CHỈ ĐỌC** — không chạy apt, không sửa hệ thống, không sửa
ledger, không chạy workload nặng trong W1 của T4 (chỉ đọc + `dpkg-query
-W` + `journalctl` + fold trên bản sao + đếm file apt log). **0 chồng lấn
W1** (xem §7): chưa có cửa W1 nào của đợt 215 mở lúc T5 làm việc
(windows.md của T4-215, đọc 15:18Z và 15:22Z — mục cửa trống); mọi lần
ghi của T5 đều kiểm cả ba đường marker trước khi ghi.
**KHÔNG nhận được "THÔNG BÁO KHẨN TỪ PARENT" nào gửi trực tiếp cho T5
trong đợt 215** (không có subagent.send nào ngoài brief giao việc).

## §1. Kết quả tóm tắt

- **Boot #152 `e8612c45-b147-4f22-9ee3-f426cbdfb785`:** btime 14:30:32Z
  (epoch 1795962632, đọc từ `/proc/stat`); journal `list-boots` chỉ còn
  idx 0 = boot hiện tại; `last reboot` 14:30. Boot #151 (24427582, btime
  12:27:25Z, epoch 1795955245) đã chết ~14:30:32Z, sống 2h03m07s
  (7.387 s — khớp đính chính của parent ở §14.2-214 (e)/(r)). T01-215
  survey #151 + #152 (giao T01-215; T5 chỉ ghi btime/boot_id đã đo).
- **HÒA GIẢI FOLD — ĐÃ XÁC MINH LẠI TRỰC TIẾP (xem §2):** ledger sau fold
  mang **173** (đếm trực tiếp lại từ đầu — khớp T10-212 + T5-213 +
  T5-214); repair #146 mang **106** (dòng sự kiện của riêng repair —
  đếm trực tiếp từ apt log repair #146 còn sống: 108 dòng `Setting up`,
  108 tên distinct, trừ 2 gói nâng cấp base (libelf1t64, libssh-4) =
  106; tập 106 trùng khớp từng tên với dòng line-2 của repair #144 và
  với tập setup của repair #145 — closure tất định). Hai số đo hai đối
  tượng khác nhau nên KHÔNG mâu thuẫn; ghi đủ nhãn từ đợt 213: "repair
  #N: 106 (dòng sự kiện)" vs "ledger sau fold: 173 (hợp tích lũy)".
  Không còn nợ hòa giải.
- **REPLAY #151 ĐÃ CHẠY THẬT (mới — boot replay thứ tư liên tiếp, sau
  #147, #149, #150; xem §3):** reseed dpkg.log 12:28:24Z (btime+59s —
  cùng mẫu #146 btime+52s, #147 +46s, #149 +37s, #150 +40s; +59s là trễ
  nhất trong chuỗi) → cài đặt 12:28:54–12:32:25Z (~3m31s, theo poll
  watcher 30 s); dpkg.log 1.510 dòng đóng băng md5 `b370fce9` (237 poll
  đóng băng liên tiếp, 12:32:25Z → 14:30:55Z = 7.110 s); lists 3 → 37,
  gst_sys 0 → 269, cache 174 .deb suốt; REPLAY_DONE + postboot poll0
  exit 0 lúc 12:32:55Z. POSTBOOT #151 CÓ cờ (poll0 12:32:55Z, mode
  replay-day-du, verify độc lập byte-identical md5 `22b7ec00`).
  **CAVEAT (F-215-T5-1):** không còn bản sao dpkg.log của #151 — số
  172/173 theo gói KHÔNG đếm trực tiếp được đợt này (xem §3.1).
- **REPLAY #150 ĐÃ CHẠY THẬT (đứng yên — xem §4):** kết luận T5-214 giữ
  nguyên trên bản sao còn sống (`round214-t5/dpkg-log-1510-150.txt`
  1.510 dòng, md5 `b730f447`; history-150.txt; dpkg-state-956-150
  md5 `5c25c9b0`).
- **KHÔNG CÓ REPAIR #151 (mới — xem §5):** ledger vẫn 1 dòng compacted
  ts 1795921463 (không có event mới append); 0 dòng TRIGGER/REPAIR trong
  replay-watch-213.log + replay-watch-214.log; 0 marker `repaired-`
  cho #151; watcher-214 (respawn 12:28:54Z) thấy replay chạy rồi đóng
  băng, apt=[] — không trigger repair.
- **FOLD #146 VẪN LÀ FOLD DUY NHẤT (xem §2):** re-fold live ledger trên
  bản sao → byte-identical (idempotence), rc 0. Ledger mtime vẫn
  05:03:04Z — KHÔNG có fold mới trên #148/#149/#150/#151. Cơ chế đã xác
  nhận bằng mã host: `compact_os_intent_ledger` bỏ qua khi ledger đã
  trùng file `.compacted` (`cmp -s` → rc 20).
- **Lists 37 (xem F-215-T5-4):** live trên #152 đếm `ls
  /var/lib/apt/lists/ | wc -l` = 37 (cùng phương pháp watcher-213/214);
  39 trên #150 nay chỉ còn là hiện tượng của riêng #150 — #149 (37),
  #151 (37), #152 (37) đều 37.
- **Live #152 — BỐI CẢNH, replay #152 thuộc T5-216 (xem §6):** dpkg.log
  live nay là của #152: 1.510 dòng, md5 `3616336c`, reseed 14:31:10Z
  (btime+38s), cài 14:42:43–14:44:38Z; 172 gói mới cài distinct, TẤT CẢ
  đều thuộc ledger added, 0 gói ngoài; live 956 = snapshot 956 dòng
  (md5 `5c25c9b0` — TRÙNG snapshot #150), 0 tên + 0 phiên bản lệch;
  history.log 52 lần `apt-get`, 0 lần `apt-get update`; term.log 52
  session, 0 dòng lỗi; ghostscript + libwoff1 ĐÃ CÀI; libevent-2.1-7
  vẫn không candidate (xem F-215-T5-5). **Cài đặt #152 bắt đầu muộn:
  btime+731s (14:42:43Z) so với btime+104s của #150** — giao T5-216
  điều tra (F-215-T5-3). POSTBOOT #152 CÓ cờ (watcher-215, poll0
  15:15:48Z, md5 `f1b247fc` byte-identical).

## §2. Hòa giải lệch số fold — 173 vs 106 — ĐÃ XÁC MINH LẠI (đợt 215)

Verify bằng `hidden_files/round215-t5/verify-t5-215.py`, **117/117 PASS**
lúc 15:21:58Z (0 FAIL — xem §10). Đếm trực tiếp lại từ đầu, không dùng
lại số của T5-213/T5-214 hay T10-212 làm tiền đề (chỉ đối chiếu sau khi
đếm xong).

### 2.1. Hai số đo hai đối tượng khác nhau (đếm lại đợt 215)

| Số | Đối tượng | Cách đếm (T5-215, trực tiếp) | Kết quả |
|---|---|---|---|
| **173** | Ledger SAU FOLD (dòng compacted duy nhất, ts 1795921463) | `len(added)` trên live ledger + trên bản sao fold-idem-215 + re-fold | **173, khớp T10-212 + T5-213 + T5-214 từng số** |
| **106** | Dòng SỰ KIỆN của riêng repair #146 (dòng 2 trước khi fold — nay đã mất) | Apt log repair #146 còn sống (xem 2.2) + đối chiếu dòng line-2 repair #144 còn sống + apt log repair #145 | **106, đếm trực tiếp** |
| 108 | Dòng `Setting up` trong apt log repair #146 | Đếm dòng + đếm tên distinct trong `t5-postboot-repair-apt-4e23a392.log` (regex T5-213: `^Setting up (\S+?)(?::amd64)? \() | 108 dòng, 108 tên distinct, 0 trùng |
| 67 | 173 − 106 | Hiệu tập hợp | 67 tên (intent của các repair khác + fonts/gdb/debug) |

**Kết luận chốt (lặp lại từ đợt 213/214, đã xác minh lại lần thứ ba):**
repair #146 mang **106**; ledger sau fold mang **173**. Không còn nợ
hòa giải cho parent chốt.

### 2.2. Bằng chứng trực tiếp cho 106 của repair #146 (đếm lại)

Apt log repair #146 còn sống:
`hidden_files/round211-t56/t5-postboot-repair-apt-4e23a392.log` (52.108 B).

| Kiểm | Thực đo | Kết quả |
|---|---|---|
| Dòng `Setting up` repair #146 | 108 dòng | PASS |
| Tên distinct trong 108 dòng | 108 (0 trùng) | PASS |
| Dòng `Setting up` repair #145 | 108 dòng, cùng tập với #146 | PASS (closure tất định) |
| Tập setup #146 − {libelf1t64, libssh-4} | == tập line-2 repair #144 (từng tên) | PASS |
| Tập 106 mới ⊆ ledger-173 | đúng | PASS |
| libelf1t64 / libssh-4 trong ledger-173 | KHÔNG (cả hai) | PASS — đúng: đây là gói base được NÂNG CẤP, không phải intent mới |

**Vì sao 108 dòng mà chỉ 106 gói mới:** 2 trong 108 gói là nâng cấp base
(libelf1t64 0.190→0.2, libssh-4 0.10.6-2ubuntu0.5→0.6 — đúng 2 dòng
`upgrade` duy nhất trong dpkg.log của replay #147, #149, #150 VÀ #152).
Hai gói này đã có trong base 784 nên không cộng vào tập intent `added`.
Quy tắc này khớp cả 3 repair #144/#145/#146 (cùng 108 dòng, cùng tập).
**Nguồn gốc số 106 của repair #144 (mốc trực tiếp):** ledger 2 dòng đợt
210 còn sống (`round210-t5/ledger-now-210-2line.jsonl`): dòng 0 compacted
ts 1795900198 added 173; dòng 1 ts 1795911314 (repair #144) added **106**,
removed 0 — đo trực tiếp, không suy ra. Tập 106 này ⊆ tập 173.
**Không còn bản sao dpkg.log 777 dòng của repair #146** (đã quét đợt 213:
chỉ còn các file log/script TRÍCH DẪN md5 đó, không còn file dpkg.log nào
mang md5 đó) — nhưng apt log repair #146 ở trên đã đủ để đếm trực tiếp,
không cần dpkg.log đó.

### 2.3. Fold ledger — XÁC NHẬN idempotence + vì sao không có fold mới

| Kiểm | Kỳ vọng | Thực đo | Kết quả |
|---|---|---|---|
| Ledger hiện tại | 1 dòng compacted | 1 dòng, 3.107 B, md5 `bcd1dfb8` | PASS |
| ts compacted | = ts repair mới nhất (1795921463) | 1795921463 = 03:04:23Z | PASS |
| added / removed | 173 / 0 | 173 / 0 | PASS |
| Re-fold live ledger (bản sao) | byte-identical (idempotence) | byte-identical, rc 0 | PASS |
| fold-idem-213.jsonl == live | byte-identical | byte-identical | PASS |
| fold-idem-214.jsonl == live | byte-identical | byte-identical | PASS |
| fold install set == added | 173 tên, trùng từng tên | 173 tên | PASS |
| mtime ledger | 05:03:04Z (không đổi) | 05:03:04Z (epoch 1795928584) | PASS — không fold mới trên #148/#149/#150/#151 |

**Trả lời F-212-T56-5 (fold của replay #147 "chưa thấy") — đứng yên:**
fold của replay #147 CHÍNH LÀ fold lúc 05:03:04Z cuối pass replay #147 —
nó gập ledger 2 dòng (compacted cũ + dòng repair #146) thành 1 dòng. Mã
host xác nhận cơ chế bỏ qua ở các pass sau: `compact_os_intent_ledger`
(`hatch-preflight-opportunistic` ~dòng 768) trả về ngay (`compact_rc=20`)
khi `cmp -s "$ledger" "$ledger.compacted"` — ledger đã trùng fold nên
không ghi lại, mtime không đổi. Trên #148/#149/#150/#151 ledger đã là 1
dòng trùng fold nên compaction bị bỏ qua cả bốn pass. Quy tắc đối chiếu
đứng (F-200-T5-3) không đổi: đối chiếu theo NỘI DUNG dòng compacted
(added 173 + ts = ts repair mới nhất), không đếm số dòng, không so md5
với bản cũ. Ghi chú: thư mục live `/var/lib/hatch/os-intent/` chỉ chứa
`ledger.jsonl` + `dpkg-state.txt` (không có file `.compacted` trong cell —
fold chạy ở staging host-side, `fold_os_intent_ledger` `rm -f
"$1.compacted"` trước mỗi lần fold; xem mã host dòng 322–337).

## §3. Replay #151 ĐÃ CHẠY THẬT — boot replay thứ tư liên tiếp (mới)

**Quy tắc nhãn (F-208-T56-6 — áp dụng nghiêm):** replay bắt đầu SAU btime
của boot mới thì thuộc về boot mới. T5 kiểm btime TRƯỚC khi gán nhãn mọi
quan sát replay.

- **Cửa sổ:** reseed dpkg.log 12:28:24Z (btime+59s — cùng mẫu #146
  btime+52s, #147 btime+46s, #149 btime+37s, #150 btime+40s; +59s là
  trễ nhất trong chuỗi reseed) → cài đặt 12:28:54–12:32:25Z theo poll
  watcher (poll đầu 12:28:54Z: 2 dòng; poll 12:29:24Z: 133 dòng — hoạt
  động cài đặt bắt đầu trong khoảng 30 s đó; poll 12:32:25Z: 1.510
  dòng, apt=[] — cài đặt xong), **~3m31s cài đặt tối đa** — tương đương
  #150 (~2m30s) và nhanh hơn hẳn #147 (23m36s). Lý do nhanh: cache NÓNG
  — cả 173 .deb đã có trong cache từ #147/#148/#149/#150 (cache-first,
  không tải lại; cache 174 .deb suốt quá trình). T5 ghi là GIẢI THÍCH
  HỢP LÝ theo bằng chứng cache, không phải đo trực tiếp từng lần tải.
- **Bằng chứng cài đặt (theo poll watcher, không còn dpkg.log để đếm
  trực tiếp — xem §3.1):** tiến trình 8 poll theo thứ tự: 2 dòng
  (md5 `1971f247`, 12:28:54Z) → 133 (`44016bb7`, 12:29:24Z) → 358
  (`c766f3a6`, 12:29:54Z) → 479 (`099b8178`, 12:30:24Z) → 1088
  (`d2d45a36`, 12:30:55Z) → 1256 (`0d94f0ec`, 12:31:25Z) → 1442
  (`a9537b71`, 12:31:55Z) → 1510 (`b370fce9`, 12:32:25Z, apt=[]);
  lists 3 → 37 (từ poll 12:29:24Z), gst_sys 0 → 32 → 256 → 269 (đủ
  269 từ poll 12:31:25Z); **237 poll đóng băng liên tiếp** ở 1.510
  dòng / md5 `b370fce9` từ 12:32:25Z tới 14:30:55Z (7.110 s, qua cả
  reboot #152 — xem F-215-T5-2). REPLAY_DONE 12:32:55Z + postboot poll0
  exit 0 + FLAG-WRITTEN poll=0 (old=73d18d5a).
- **POSTBOOT #151 CÓ cờ (poll0 12:32:55Z, mode replay-day-du, md5
  `22b7ec00` — poll0 + verify độc lập byte-identical).** Watcher-214
  respawn 12:28:54Z (pid 2085) chỉ XÁC NHẬN replay đã chạy (dpkg đã
  đóng băng 1510/`b370fce9` từ 12:32:25Z), không phải người chạy replay
  — replay chạy trước khi watcher respawn xong (khoảng không-watcher
  trên #151: 12:27:25Z → 12:28:54Z, 89 s).
- **Base 784 trước replay là SUY RA (ghi rõ caveat — như đợt 213/214):**
  không còn bản sao snapshot pre-replay #151. Bằng chứng: reseed
  12:28:24Z (cùng mẫu #146/#147/#149/#150); dpkg đóng băng đúng 1.510
  dòng (cùng số dòng với #149/#150/#152); live #152 sau đó 956 =
  784 + 172 khớp chính xác từng gói, snapshot md5 trùng #150; mẫu base
  784 đã quan sát trực tiếp 4 boot liên tiếp (#141, #143, #144, #146 —
  cùng md5 `69dc2350`). T5-216 ghi nhận nếu có bằng chứng ngược.

### 3.1. Caveat — số 172/173 theo gói của #151 KHÔNG đếm trực tiếp được (F-215-T5-1)

- **Không còn bản sao dpkg.log nào của #151 trên đĩa:** chuỗi
  `b370fce9` chỉ xuất hiện trong đúng 1 file —
  `round214-t56/replay-watch-214.log` (quét toàn bộ thư mục
  round214-t56 + round214-t5 + round215-t56; không có file
  `dpkg-log-1510-151.txt` nào được lưu, không có rotation
  `/var/log/dpkg.log.*`). Live dpkg.log đã reset 2 lần kể từ đó
  (reseed #152 14:31:10Z) nên T5-215 không đo lại live được.
- **Hệ quả:** T5-215 KHÔNG khẳng định "172/173 intent" cho #151 theo
  nghĩa đếm từng gói (khác với #150, nơi T5-214 đếm trực tiếp 172 gói
  install + 2 upgrade từ dpkg.log còn sống). Những gì T5-215 xác minh
  được cho #151: (1) dpkg.log đi từ 2 → 1.510 dòng đúng mẫu replay
  (8 poll theo thứ tự, md5 chuỗi đầy đủ); (2) đóng băng 1.510 dòng /
  `b370fce9` trong 237 poll liên tiếp (7.110 s); (3) lists 3 → 37,
  gst_sys 0 → 269, cache 174 suốt; (4) POSTBOOT poll0 exit 0 +
  cờ byte-identical; (5) ledger không đổi (không repair); (6) trạng
  thái live #152 sau đó khớp hoàn toàn (956 = snapshot, cùng md5 với
  #150) — một replay #151 thiếu gói sẽ lộ ra ở live #152 dưới dạng
  thiếu gói so với snapshot, và không có thiếu nào (0 tên + 0 phiên
  bản lệch). Verdict "REPLAY #151 ĐÃ CHẠY THẬT" dựa trên 6 điểm này,
  với caveat ghi rõ — KHÔNG suy ra số gói từ chúng.
- **Giao T56-216:** watcher lưu một bản sao dpkg.log (cp) ngay khi
  thấy đóng băng 1.510 dòng lần đầu, để T5 sau này đếm được từng gói
  (như T5 vẫn làm cho boot hiện tại).

## §4. Replay #150 ĐÃ CHẠY THẬT (đứng yên — bản sao, không đo lại live)

- Bản sao T5-214 còn sống và đã kiểm lại md5 khớp:
  `round214-t5/dpkg-log-1510-150.txt` 1.510 dòng, md5 `b730f447`;
  `round214-t5/history-150.txt` (52 lần `apt-get`, 0 update);
  `round214-t5/dpkg-state-956-150-postreplay.txt` md5 `5c25c9b0`
  (trùng snapshot #152 — cùng 956 tên + phiên bản).
- Kết luận "replay #150 chạy thật 10:35:01–10:37:31Z, 172/173 intent"
  ĐỨNG YÊN. dpkg.log live đã reset 2 lần kể từ đó (reseed #151
  12:28:24Z, reseed #152 14:31:10Z) nên T5-215 không đo lại live được —
  ghi rõ, không suy đoán.
- Replay #149: xác minh lại đợt 213 từ replay-watch-212.log (REPLAY_DONE
  06:35:48Z, 237 poll, đóng băng 1510/`4ebfc9a1`) — ĐỨNG YÊN, không đo lại
  đợt này (log đã kiểm đợt 213, không thay đổi). Replay #148: xác minh
  lại đợt 213 từ replay-watch-212.log — ĐỨNG YÊN.

## §5. KHÔNG có repair #151

| Bằng chứng | Thực đo |
|---|---|
| Ledger live | Vẫn 1 dòng compacted ts 1795921463 (không event mới append) |
| replay-watch-213.log | 0 dòng TRIGGER, 0 dòng REPAIR (toàn bộ log) |
| replay-watch-214.log | 0 dòng TRIGGER/REPAIR (REPLAY_DONE 12:32:55Z + các poll đóng băng 1510/`b370fce9`, apt=[] ) |
| Marker `repaired-` | Không có `repaired-24427582` trong round213-t56/round214-t56 |
| Watcher-214 trên #151 | Respawn 12:28:54Z thấy replay đang chạy rồi đóng băng, apt=[] — không trigger repair |
| POSTBOOT #151 | poll0 (không phải poll1) — không có repair nào trước đó trên #151 |

Đánh số repair xong: #145 → #146 (T5-212). Không có repair mới để đánh số
đợt này. Lưu ý: khoảng không-watcher trên #151 (12:27:25Z → 12:28:54Z,
89 s) nằm ngoài tầm quan sát của watcher-214, nhưng ledger (không đổi) +
dpkg.log (reseed + replay đầy đủ theo poll + đóng băng 7.110 s) đã loại
trừ repair trong khoảng đó: một repair sẽ append dòng ledger mới và chỉ
cài ~11 gói postboot, không reset dpkg.log.

## §6. POSTBOOT #151 + trạng thái live trên #152

- **POSTBOOT #151 CÓ cờ (mới — xác minh độc lập):** poll0 12:32:55Z,
  mode replay-day-du, dpkg 1510, cache 174, lists 37; poll0 log
  (`t5-postboot-poll0-24427582.log`) + verify độc lập
  (`t56-postboot-independent-24427582.log`) byte-identical (md5
  `22b7ec00de23ee4947e951e486c23ef2`); POSTBOOT_PASS cũ #150
  (`POSTBOOT_PASS-73d18d5a`) được bảo toàn; cờ #151 được bảo toàn sang
  đợt 215 (`round215-t56/POSTBOOT_PASS-24427582`). KẾT LUẬN ĐỦ ĐIỀU KIỆN.
- **POSTBOOT #150 CÓ cờ (đứng yên):** poll0 11:39:12Z, md5 `31d7fb35`
  (đợt 214).
- **POSTBOOT #152 CÓ cờ (mới — bối cảnh, watcher-215):** poll0
  15:15:48Z, mode replay-day-du, dpkg 1510, cache 174, lists 37; poll0
  log (`t5-postboot-poll0-e8612c45.log`) + verify độc lập
  (`t56-postboot-independent-e8612c45.log`) byte-identical (md5
  `f1b247fc22fe6bc331b86a7e62fe2edf`, cả hai 790 B); POSTBOOT_PASS mới
  ghi 15:15:48Z poll=0; cờ cũ #151 lưu `POSTBOOT_PASS-24427582`.
  T4-215 đối chiếu độc lập (windows.md 15:18Z): dự phòng check-only
  chạy tay PASS exit 0 (libs đủ, GST thư mục thật 269 plugin, apt đủ
  11 package).
- **Kiểm độc lập của T5-215 trên live #152 (cùng chuẩn với T5-214):**
  GST là thư mục thật (không symlink), 269 plugin, đủ isomp4 + libav;
  cache 174 .deb; lists 37 (xem F-215-T5-4); libevent-2.1-7t64 đã cài;
  ghostscript + libwoff1 đã cài (giữ nguyên từ #149/#150);
  live = snapshot 956/956 (0 tên + 0 phiên bản lệch).
- **Replay #152 — đo trực tiếp trên live (bối cảnh cho T5-216, KHÔNG
  phải verdict đợt này):** reseed 14:31:10Z (btime+38s) → cài đặt
  14:42:43–14:44:38Z (~1m55s); 172 gói mới cài distinct, TẤT CẢ đều
  thuộc ledger added, 0 gói ngoài; + 2 gói base được nâng cấp
  (libelf1t64, libssh-4 — đúng 2 dòng `upgrade` duy nhất); history.log
  52 lần `apt-get`, TẤT CẢ 52 `Start-Date` đều trong đoạn
  14:42:42–14:44:37Z, 0 lần `apt-get update`; term.log 52 session,
  0 dòng lỗi; dpkg.log 1.510 dòng, 111.736 B (cùng số byte với #150 —
  cùng 1.510 dòng, md5 khác do timestamp), md5 `3616336c`.
- **Tổng boot-không-cờ:** theo (c)-214 đề xuất là VẪN 35 (#146/#147/#148/
  #149/#150/#151 đều có cờ; #152 nay cũng có cờ — tổng không đổi vì
  #152 có cờ; parent phán ở §14.2-215).

## §7. W1 — cửa yên (T5: 0 chồng lấn)

- Cửa W1 đợt 215 (theo windows.md của T4-215, đọc 15:18Z và kiểm lại
  15:22Z): **CHƯA CÓ CỬA NÀO MỞ** lúc T5 làm việc — mục "Cửa W1 đợt
  215" trong windows.md còn trống (chỉ có tiêu đề, chưa ghi W1a/b/c);
  poller T4-215 chưa mở cửa (hạn cắt poller 16:30Z). T4-215 ghi rõ:
  mọi cửa W1 đợt 214 đã chết theo reboot #151→#152, không tính vi phạm
  cho cửa đã chết (tiền lệ F-212-T8-5/T56-8); cửa W1 đợt 215 chỉ tính
  từ lần mở đầu tiên của T4-215. Cửa đợt 214 (theo windows.md T4-214):
  W1a 12:01:54–12:05:32Z, W1b 12:07:33–12:12:33Z, W1c 12:12:58–
  12:16:03Z — tất cả đã đóng TRƯỚC khi T5-215 mở phiên (~15:13Z).
- **Mọi lần ghi của T5 đều NGOÀI cửa (không có cửa nào mở):** bản sao
  ledger/snapshot/dpkg.log + fold-idem + script verify lúc ~15:21Z;
  LIMITS/.done/paths lúc ~15:23Z trở đi. Kiểm cả ba đường
  (`repo-1/W1-ACTIVE`, `/tmp/W1-ACTIVE`,
  `hidden_files/round215-t4/W1-ACTIVE`) ngay trước mỗi lần ghi:
  15:18:36Z (vắng ×3, trước khi viết script), 15:21:15Z (vắng ×3,
  trước khi sửa script), 15:22:45Z (vắng ×3, trước khi viết LIMITS).
  Cả ba đường đều vắng trong mọi lần kiểm; script verify kiểm lại
  marker ở đầu mỗi lần chạy (15:21:03Z, 15:21:58Z).
- Lưu ý: T4-215 có thể mở cửa yên SAU khi T5 đóng (poller chưa mở cửa
  lúc T5 đóng) — các lần ghi của T5 đã xong trước đó; T10-215 đối chiếu
  giờ cửa đầu với giờ ghi của T5 nếu cần (LIMITS này mtime ~15:23Z).

## §8. Nguồn gốc — §14.2-211 ĐÃ NGÃ NGŨ, bất đồng T5-212 ĐÃ ĐÓNG

- §14.2-211 đã ngã ngũ là quyết thật của parent (Chuỗi B THẬT) — parent
  phán ở §14.2-212 (b)/(q) và nhắc lại ở §14.2-213 (q) (T10-213 để trống
  hoàn toàn; §14.2-213 do parent viết trực tiếp, SẠCH lần 15). **Bất đồng
  T5-212 ĐÃ ĐÓNG — T5-215 KHÔNG mở lại.**
- **§14.2-214 — ghi CHƯA NGÃ NGŨ về tác giả (theo chính ghi chú trong
  aggregate-214):** §14.2-214 được viết trong lượt handoff run 225, song
  song với lượt cron run 226; parent lượt run 226 đã kiểm nội dung độc
  lập bằng dedup viết mới và đính chính (q) 214→215, boot #151→#152.
  T5-215 KHÔNG phán nguồn gốc §14.2-214 (T10-215/main agent xác định
  sạch hay điền sẵn ở lượt sau; tổng điền sẵn GIỮ 23 theo aggregate).
  Công việc của T5 đợt này không phụ thuộc vào tác giả §14.2-214: giao
  việc (k)/(r) ("T5-215: fold ledger + replay #151") được T5 xác minh
  độc lập trên đĩa (aggregate md5/size khớp brief; mọi số fold/replay/
  POSTBOOT đếm lại trực tiếp, không dùng số trong §14.2 làm tiền đề).
- T5-215 xác minh nguồn quyết của mình trên đĩa: aggregate-214 73.859 B /
  md5 `de6942e7` (mtime 15:04Z — khớp md5 + kích thước trong brief;
  §14.2-214 đủ các bullet (a)–(r) theo §14.2-214 đã đọc). T5 dùng bản này
  làm nguồn quyết DUY NHẤT; không dùng bất kỳ bản aggregate nào khác.

## §9. Findings (T5-215)

- **F-215-T5-1 (mới — caveat số gói replay #151):** không còn bản sao
  dpkg.log của #151 trên đĩa (chỉ còn md5 `b370fce9` trong
  replay-watch-214.log); số 172/173 THEO GÓI của #151 KHÔNG đếm trực
  tiếp được đợt này. Verdict "replay #151 chạy thật" dựa trên 6 điểm ở
  §3.1 — KHÔNG suy ra số gói từ chúng. Giao T56-216: watcher lưu bản
  sao dpkg.log ngay khi thấy đóng băng 1.510 dòng lần đầu.
- **F-215-T5-2 (mới — dấu hiệu poll qua biên reboot, lặp lại đúng mẫu):**
  một poll ngay SAU btime của boot mới vẫn ghi boot cũ + md5 đóng băng
  cũ: poll 12:27:54Z (btime #151 +29s) vẫn ghi boot 73d18d5a /
  `b730f447`; poll 14:30:55Z (btime #152 +23s) vẫn ghi boot 24427582 /
  `b370fce9`. Cả hai đều là poll CUỐI của watcher-spawn cũ trước khi
  respawn (12:28:54Z / watcher-215 sau 14:30:55Z). Giải thích hợp lý:
  watcher chạy host-side, cache boot_id lúc spawn, không đọc lại mỗi
  poll; đồng hồ cell nhảy ~29 s lúc reboot (F-214-T9-1 đã ghi bước nhảy
  tương tự). KHÔNG phải hoạt động replay sau reboot (dpkg đóng băng
  cùng md5; reseed boot mới đến sau: #152 reseed 14:31:10Z, btime+38s).
  Ghi là quan sát, không phải bất thường.
- **F-215-T5-3 (mới — replay #152 cài muộn, giao T5-216):** cài đặt
  #152 bắt đầu 14:42:43Z = btime+731s, trong khi reseed đã xong
  14:31:10Z (btime+38s) — khoảng trống reseed→cài đầu ~11m33s, so với
  64 s trên #150 (reseed 10:33:57Z → cài đầu 10:35:01Z). Nguyên nhân
  chưa rõ (có thể tranh lock apt/dpkg với lượt cron run 226 mở đợt
  215 lúc 14:35:51Z, hoặc preflight host-side chậm trigger pha cài).
  Replay #152 tự nó hoàn tất bình thường (172/173, live 956 =
  snapshot, POSTBOOT poll0 15:15:48Z) — chỉ thời điểm bắt đầu là lệch
  mẫu. T5-216 điều tra nguyên nhân trễ.
- **F-215-T5-4 (cập nhật F-214-T5-2 — lists 37 → 39, nay GIỚI HẠN
  còn #150):** lists nay 37 trên #152 (cùng phương pháp đếm), khớp
  #149 (37) và #151 (37). Số 39 chỉ xuất hiện trên #150; 2 file thêm
  trên #150 vẫn chưa xác định được (không còn bản kê lists của #150
  để đối chiếu — T5-214 đã ghi). Không ảnh hưởng verdict replay
  (dpkg/cache/GST/snapshot đều khớp). Đóng hẹp: hiện tượng chỉ còn
  thuộc về #150, không lan sang #151/#152.
- **F-215-T5-5 (kế thừa F-205-T5-4 → F-214-T5-3):** libevent-2.1-7 VẪN
  KHÔNG CANDIDATE sau replay đầy đủ thứ năm liên tiếp đo trực tiếp
  (#147, #148, #149, #150, #152); `libevent-2.1-7t64` đã cài cả 5 lần.
  (#151 suy từ chuỗi đóng băng + trạng thái #152, không đếm trực tiếp
  — xem F-215-T5-1.) Tên cũ duy nhất không cài được — KHÔNG ĐỔI.
  (Ghostscript/libwoff1 đã ra khỏi danh sách thiếu từ #149.)
- **F-215-T5-6 (mới — F-212-T5-6 thu hẹp):** cơ chế skip ghostscript/
  libwoff1 của replay #147 VẪN CHƯA RÕ (stderr host-side), nhưng replay
  #149/#150/#152 đã cài bù cả hai → nợ chức năng HẾT, chỉ còn nợ giải
  thích cho 1 trường hợp lịch sử. Giao T56-215/host tra log preflight
  nếu còn cần.
- **F-215-T5-7 (mới — lỗi script của chính T5, đã sửa, ghi trung thực):**
  lần chạy verify 1 (15:21Z) cho 104 PASS / 2 FAIL — cả 2 đều là lỗi
  của chính script T5-215, KHÔNG phải lỗi số liệu: (a) T5 tính sai
  delta thời gian bằng trừ nhẩm (ghi 671 s thay vì 731 s cho
  14:42:43Z − 14:30:32Z); (b) T5 khẳng định windows.md chưa tồn tại
  trong khi T4-215 đã xuất bản file đó lúc 15:18Z (giữa lần liệt kê
  thư mục và lần chạy verify). Lần chạy 2 sau khi sửa: **117/117 PASS,
  0 FAIL**. Bài học: tính mọi delta thời gian bằng epoch (không trừ
  nhẩm giờ:phút:giây); liệt kê lại thư mục T4 ngay trước khi khẳng
  định một file vắng mặt.

## §10. Phương pháp + verify

- Script viết mới `hidden_files/round215-t5/verify-t5-215.py` (chạy 2 lần;
  lần 1: 104 PASS / 2 FAIL — tất cả 2 đều là lỗi của chính script (xem
  F-215-T5-7: (a) trừ nhẩm delta 671 thay vì 731, (b) windows.md đã
  xuất bản 15:18Z); lần 2 sau khi sửa: **117/117 PASS, 0 FAIL**).
- Đếm trực tiếp từ đầu cho hòa giải: không dùng lại số T5-213/T5-214/
  T10-212 làm tiền đề; chỉ đối chiếu sau khi đếm xong (khớp cả ba nguồn
  ở đúng đối tượng của chúng).
- Replay #151 xác minh theo chuẩn watcher (không còn dpkg.log để đếm
  trực tiếp — xem §3.1): tiến trình 8 poll theo thứ tự + 237 poll đóng
  băng + POSTBOOT byte-identical + ledger không đổi + live #152 khớp
  snapshot. Không suy ra số gói từ các nguồn này.
- Fold chạy trên BẢN SAO trong `hidden_files/round215-t5/` (không chạm
  ledger live). Không chạy apt, không sửa hệ thống, không sửa ledger.
- Batch T5: 1 entry (LIMITS này). Evidence: `hidden_files/round215-t5/`
  (verify-t5-215.py + .out, fold-idem-215.jsonl + .compacted,
  fold-verify-215.jsonl.compacted, ledger-now-215.jsonl,
  dpkg-log-1510-152.txt, history-152.txt,
  dpkg-state-956-152-postreplay.txt, dpkg-live-956-152.txt,
  replay-watch-214-spawn2-151.txt, t5-postboot-poll0-24427582.log,
  t56-postboot-independent-24427582.log).

**Verdict: HÒA GIẢI FOLD ĐỨNG YÊN (173 vs 106, đã xác minh lại trực tiếp
lần thứ ba) — REPLAY #151 ĐÃ CHẠY THẬT (boot replay thứ tư liên tiếp;
caveat F-215-T5-1: số 172/173 theo gói không đếm trực tiếp được đợt này)
— KHÔNG CÓ REPAIR #151 — FOLD #146 VẪN LÀ FOLD DUY NHẤT — POSTBOOT #151
CÓ CỜ (poll0 + verify độc lập byte-identical md5 `22b7ec00`) — W1: 0
CHỒNG LẤN. (q) đợt 215: parent-214 = 215; T10-215 trước 216 → sau 217;
điều phối-215 = 218; parent-215 trước 218 → sau 219.**
