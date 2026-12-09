# PHASE 9 — ROUND 218 — T5: FOLD LEDGER + REPLAY #155 (VERDICT) + REPLAY #156 (VERDICT) + REPLAY #157 (QUAN SÁT LIVE) — LIMITS

**Đợt:** 218. **Luồng:** T5 — sổ fold + verdict replay #155 + verdict replay
#156 + quan sát live replay #157 + ghi thời gian `apt-get update` ra file bền
(giao từ §14.2-217 (k)/(r) bản parent). **Trạng thái:** ĐÃ ĐÓNG.
**Kết luận: FOLD ĐỨNG YÊN LẦN THỨ SÁU (repair #146 = 106 dòng sự
kiện; ledger sau fold = 173 hợp tích lũy; re-fold byte-identical). —
REPLAY #155 ĐÃ CHẠY THẬT (verdict đợt này, đếm lại trực tiếp từ bản
sao đã lưu: 172 gói + 2 nâng cấp, tập trùng hệt #153/#154/#156/#157,
live 956 = snapshot, POSTBOOT CÓ cờ 20:53:56Z byte-identical). —
REPLAY #156 ĐÃ CHẠY THẬT (verdict đợt này, từ hồ sơ còn lại — boot
#156 ĐÃ CHẾT ~02:32:29Z: bản sao dpkg.log đóng băng 1.510 dòng md5
`dc2b673d`, 172 gói + 2 nâng cấp, tập trùng hệt #153/#154/#155/#157,
watcher-217 quan sát live tăng 2→319→1122→1404→1510, POSTBOOT CÓ cờ
22:50:41Z byte-identical; caveat: lists chỉ 32, history/term/
lists-ctime #156 KHÔNG được lưu — xem §4). — REPLAY #157 ĐÃ CHẠY
XONG (quan sát live: 172 gói + 2 nâng cấp, live 956 = snapshot,
POSTBOOT CÓ cờ 02:46:39Z byte-identical — verdict thuộc T5-219 theo
mẫu đợt 216/217, xem §5). — UPDATE #157 NHANH (~22–26 s, không tái
hiện trễ ~700 s); UPDATE #156 CHẬM ~724 s (lần thứ 3 trong 6 boot gần
nhất — xem §6). — KHÔNG CÓ REPAIR #156/#157 — FOLD #146 VẪN LÀ FOLD
DUY NHẤT. — W1: 1 VI PHẠM NHẸ — F-218-T5-7 (LIMITS này viết lần đầu trong W1b; xem §7) + 1 ghi chú quy trình F-218-T5-1 (5 file evidence trong W1a — thuộc lớp miễn theo (p2)). —
libevent-2.1-7 VẪN KHÔNG CANDIDATE (lần thứ 8 đo trực tiếp).**
**Đóng T5:** ~02:59Z 30/11/2026 (verify 109/109 PASS lúc 02:58:16Z —
script viết mới `hidden_files/round218-t5/verify-t5-218.py`; kiểm W1
cuối 02:59:08Z, sau khi W1a đóng 02:56:47Z. **Đính chính:** LIMITS viết lần đầu 03:02:51Z — RƠI VÀO W1b (mở 03:01:43Z, đóng 03:04:33Z), xem F-218-T5-7 (§7/§9); bản này đã đính chính sau khi W1b đóng, kiểm gate tươi trong cùng câu lệnh trước khi ghi.

**Nguồn quyết DUY NHẤT:** aggregate-217 `docs/PHASE9_ROUND217_LIMITS.md`
**bản PARENT: 91.085 B, md5 `5110d282` (mtime 00:06:20Z 30/11)** — kiểm
lúc mở đợt 02:44Z, kiểm lại 02:53Z, 02:56:17Z, 02:59:08Z — ỔN ĐỊNH
suốt lượt, không bị viết lại trong lúc T5-218 làm việc. KHÔNG dùng bản
T10 (70.152 B / `b0f27547`, §14.2 trống). **Lưu ý nguồn gốc (chỉ ghi
cờ, không phán tác giả):** (r)-217 ghi "run 229, trên boot #156" là
SAI (viết trước reboot) — đợt này mở **lượt cron 09:35 +07 30/11,
run 230, trên boot #157** (btime 02:32:29Z, boot_id
`416632e8-6103-4a26-bf27-526dc32bf33e`); boot #156 CHẾT ~02:32:29Z,
sống 14.218 s (tính bằng epoch — xem §8: T4-218 ghi 14.219 s trong
windows.md, lệch 1 s do cách đếm).
**Nguồn đọc:** `docs/PHASE9_ROUND217_T5_LIMITS.md` (T5-217: hòa giải
173 vs 106 lần 5, verdict #154, quan sát #155, F-215-T5-3 ngã ngũ);
`hidden_files/round218-t5/` (bản sao dpkg/history/term/lists +
ctime + file thời gian update #156/#157 + script verify viết mới +
fold); `hidden_files/round217-t5/` (bản sao #155 + verify-t5-217.py);
`hidden_files/round217-t56/` (watcher-217, replay-watch-217.log, bản
sao dpkg đóng băng #155/#156, poll0 #155/#156); `hidden_files/
round218-t56/` (watcher-218, replay-watch-218.log, bản sao dpkg đóng
băng #157, poll0 #157); `hidden_files/round218-t4/windows.md` (cửa
W1 đợt 218); `hidden_files/round211-t56/` (apt log repair #146) +
`round210-t5/` (ledger 2 dòng repair #144); `hidden_files/
round216-t5/` (bản sao #153); `hidden_files/round216-t56/` (bản sao
dpkg đóng băng #154); ledger + snapshot + dpkg.log + history.log +
term.log + journalctl trực tiếp trên đĩa; mã host
`/opt/hatch/runtime-cell/os-intent-ledger.py` (`fold`).
**Hạn cờ:** ~05:00Z 30/11/2026. **Hạn cứng:** 05:35:51Z (lượt cron
09:35:51 +07 30/11, run 230).
**Kiểm tra CHỈ ĐỌC** — không chạy apt (trừ `apt-cache policy` chỉ
đọc), không sửa hệ thống, không sửa ledger, không chạy workload nặng
trong W1 của T4 (chỉ đọc + `dpkg-query -W` + `journalctl` + fold trên
bản sao + đếm file apt log). **W1: 1 VI PHẠM NHẸ (xem §7, F-218-T5-7):** W1a 02:52:57–02:56:47Z + W1b 03:01:43–03:04:33Z; LIMITS viết lần đầu 03:02:51Z — rơi vào W1b; 5 file evidence viết trong lúc W1a mở thuộc lớp miễn theo (p2) — xem F-218-T5-1; đính chính + .done/paths ghi sau khi W1b đóng, có kiểm gate tươi trong cùng câu lệnh trước khi ghi.
**KHÔNG nhận được "THÔNG BÁO KHẨN TỪ PARENT" nào gửi trực tiếp cho T5
trong đợt 218** (không có subagent.send nào ngoài brief giao việc).

## §1. Kết quả tóm tắt

- **Boot #156 `31177b42-5016-48f6-9c61-d2b2775f026e`:** btime 22:35:31Z
  (epoch 1795991731); chết ~02:32:29Z theo reboot #157, sống 14.218 s
  (3h56m58s — đo bằng epoch, xem §8). Boot #157 (`416632e8-6103-4a26-
  bf27-526dc32bf33e`, btime 02:32:29Z, epoch 1796005949) là boot lúc mở đợt — **ĐÃ CHẾT ~03:06:40Z theo reboot #158 (sống 2.051 s)**; journal nay chỉ còn #158 (volatile — #152–#157 mất theo reboot). Xem F-218-T5-8 (§5.1).
- **HÒA GIẢI FOLD — ĐÃ XÁC MINH LẠI TRỰC TIẾP LẦN THỨ SÁU (xem §2):**
  ledger sau fold mang **173** (đếm trực tiếp lại từ đầu — khớp
  T10-212 + T5-213 + T5-214 + T5-215 + T5-216 + T5-217 từng số); repair
  #146 mang **106** (dòng sự kiện của riêng repair — đếm trực tiếp từ
  apt log repair #146 còn sống: 108 dòng `Setting up`, 108 tên
  distinct, trừ 2 gói nâng cấp base = 106; tập trùng khớp từng tên với
  dòng line-2 của repair #144 và với repair #145). Re-fold
  byte-identical (vs live + vs fold-idem-217 + vs fold-idem-216).
  Không còn nợ hòa giải.
- **REPLAY #155 ĐÃ CHẠY THẬT (verdict đợt này — xem §3, đếm lại trực
  tiếp từ bản sao đã lưu):** dpkg.log 1.510 dòng md5 `e364fa61`,
  **172 gói mới cài distinct, TẤT CẢ đều thuộc ledger added, 0 gói
  ngoài; + 2 gói base được nâng cấp** (libelf1t64, libssh-4); tập 172
  TRÙNG HỆT #153/#154/#156/#157 (từng tên); history 52 lần, 0
  `apt-get update`; term 52 session, 174 `Setting up`, 0 lỗi; live
  956 = snapshot (dpkg-state md5 `5c25c9b0`, đối chiếu từng tên +
  phiên bản 0 lệch); lists 39; GST 269; cache 174; receipt
  `c87d8feb…` == sha256 ledger. POSTBOOT #155 CÓ cờ (poll0 20:53:56Z,
  byte-identical md5 `3064e379`).
- **REPLAY #156 ĐÃ CHẠY THẬT (verdict đợt này — xem §4, từ hồ sơ còn
  lại vì #156 đã chết):** reseed 22:36:18Z (btime+47s) → cài đặt
  22:48:22–22:49:53Z; bản sao đóng băng 1.510 dòng md5 `dc2b673d`,
  **172 gói + 2 nâng cấp**, tập trùng hệt #153/#154/#155/#157;
  watcher-217 quan sát LIVE tăng 2→319→1122→1404→1510, apt pid 817
  chạy suốt cửa update; REPLAY_DONE 22:50:41Z; POSTBOOT #156 CÓ cờ
  (poll0 22:50:41Z, byte-identical md5 `ef587375`). **Caveat:** lists
  chỉ **32** (thiếu 7 so với chuẩn 39 — file nào thiếu không xác định
  được); update CHẬM ~724 s (lần thứ 3 trong 6 boot); history.log/
  term.log/lists-ctime #156 KHÔNG được lưu bản sao — nguyên nhân chậm
  theo nguồn KHÔNG xác định được (xem §4 + F-218-T5-2/F-218-T5-5).
- **REPLAY #157 ĐÃ CHẠY XONG (quan sát live đầy đủ — xem §5, verdict
  thuộc T5-219):** reseed 02:35:41Z (btime+192s — xem F-218-T5-3) →
  cài đầu 02:36:07Z (**reseed→cài 26 s — NHANH, không tái hiện trễ
  ~700 s**); dpkg.log 1.510 dòng md5 `1596826d`, **172 gói + 2 nâng
  cấp**, tập trùng hệt #153/#154/#155/#156; history 52 lần, 0
  `apt-get update`; term 52 session, 174 `Setting up`, 0 lỗi; live
  956 = snapshot (dpkg-state md5 `5c25c9b0`); lists 39 (cli.github đủ
  2 file); GST 269; cache 174; receipt `c87d8feb…` == sha256 ledger.
  POSTBOOT #157 CÓ cờ (poll0 02:46:39Z, byte-identical md5
  `8e71196e`; bản sao đóng băng của T56-218 md5 `1596826d` == live).
- **KHÔNG CÓ REPAIR #156/#157 (xem §2):** ledger vẫn 1 dòng compacted
  ts 1795921463 (không có event mới append); 0 dòng TRIGGER/REPAIR
  thật trong replay-watch-217.log và replay-watch-218.log; 0 marker
  `repaired-` cho #156/#157.
- **FOLD #146 VẪN LÀ FOLD DUY NHẤT (xem §2):** re-fold live ledger
  trên bản sao → byte-identical, rc 0. Ledger mtime vẫn 05:03:04Z —
  KHÔNG có fold mới trên #156/#157.
- **Lists: 39 (#155), 32 (#156), 39 (#157).** Mẫu lists:
  39/37/37/39/39/39/32/39 (#150–#157 — #156 là lần đầu lists dưới 37
  kể từ #151/#152).
- **libevent-2.1-7 VẪN KHÔNG CANDIDATE (lần thứ 8 đo trực tiếp);**
  libevent-2.1-7t64 đã cài; ghostscript + libwoff1 đã cài.

## §2. Hòa giải lệch số fold — 173 vs 106 — ĐÃ XÁC MINH LẠI LẦN THỨ SÁU (đợt 218)

Verify bằng `hidden_files/round218-t5/verify-t5-218.py`, **109/109
PASS** lúc 02:58:16Z (0 FAIL — xem §10). Đếm trực tiếp lại từ đầu,
không dùng lại số của T5-213/T5-214/T5-215/T5-216/T5-217 hay T10-212
làm tiền đề (chỉ đối chiếu sau khi đếm xong). **LƯU Ý:** lần chạy
verify 1 (02:53:01Z) cho 108 PASS / 1 FAIL — FAIL duy nhất là marker
W1-ACTIVE xuất hiện (W1a mở 02:52:57Z, xem §7/F-218-T5-1), KHÔNG phải
lỗi đếm; lần chạy 2 sau khi W1a đóng: **109/109 PASS, 0 FAIL**.

### 2.1. Hai số đo hai đối tượng khác nhau (đếm lại đợt 218)

| Số | Đối tượng | Cách đếm (T5-218, trực tiếp) | Kết quả |
|---|---|---|---|
| **173** | Ledger SAU FOLD (dòng compacted duy nhất, ts 1795921463) | `len(added)` trên live ledger + trên bản sao fold-idem-218 + re-fold | **173, khớp T10-212 + T5-213 + T5-214 + T5-215 + T5-216 + T5-217 từng số** |
| **106** | Dòng SỰ KIỆN của riêng repair #146 (dòng 2 trước khi fold — nay đã mất) | Apt log repair #146 còn sống (xem 2.2) + đối chiếu dòng line-2 repair #144 còn sống + apt log repair #145 | **106, đếm trực tiếp** |
| 108 | Dòng `Setting up` trong apt log repair #146 | Đếm dòng + đếm tên distinct trong `t5-postboot-repair-apt-4e23a392.log` | 108 dòng, 108 tên distinct, 0 trùng |
| 67 | 173 − 106 | Hiệu tập hợp | 67 tên (intent của các repair khác + fonts/gdb/debug) |

**Kết luận chốt (lặp lại từ đợt 213/214/215/216/217, đã xác minh lại
lần thứ sáu):** repair #146 mang **106**; ledger sau fold mang
**173**. Không còn nợ hòa giải cho parent chốt.

### 2.2. Bằng chứng trực tiếp cho 106 của repair #146 (đếm lại)

Apt log repair #146 còn sống:
`hidden_files/round211-t56/t5-postboot-repair-apt-4e23a392.log` (52.108 B).

| Kiểm | Thực đo | Kết quả |
|---|---|---|
| Dòng `Setting up` repair #146 | 108 dòng | PASS |
| Tên distinct trong 108 dòng | 108 (0 trùng) | PASS |
| Tập setup #146 − {libelf1t64, libssh-4} | == tập line-2 repair #144 (từng tên) | PASS |
| Tập 106 mới ⊆ ledger-173 | đúng | PASS |
| libelf1t64 / libssh-4 trong ledger-173 | KHÔNG (cả hai) | PASS — đúng: đây là gói base được NÂNG CẤP, không phải intent mới |

**Vì sao 108 dòng mà chỉ 106 gói mới:** 2 trong 108 gói là nâng cấp base
(libelf1t64 0.190→0.2, libssh-4 0.10.6-2ubuntu0.5→0.6 — đúng 2 dòng
`upgrade` duy nhất trong dpkg.log của replay #147, #149, #150, #152,
#153, #154, #155, #156 VÀ #157). Hai gói này đã có trong base 784 nên
không cộng vào tập intent `added`. Quy tắc này khớp cả 3 repair
#144/#145/#146 (cùng 108 dòng, cùng tập).
**Nguồn gốc số 106 của repair #144 (mốc trực tiếp):** ledger 2 dòng đợt
210 còn sống (`round210-t5/ledger-now-210-2line.jsonl`): dòng 0 compacted
ts 1795900198 added 173; dòng 1 ts 1795911314 (repair #144) added **106**,
removed 0 — đo trực tiếp, không suy ra. Tập 106 này ⊆ tập 173.

### 2.3. Fold ledger — XÁC NHẬN idempotence + vì sao không có fold mới

| Kiểm | Kỳ vọng | Thực đo | Kết quả |
|---|---|---|---|
| Ledger hiện tại | 1 dòng compacted | 1 dòng, 3.107 B, md5 `bcd1dfb8` (sha256 `c87d8feb…`) | PASS |
| ts compacted | = ts repair mới nhất (1795921463) | 1795921463 = 03:04:23Z | PASS |
| added / removed | 173 / 0 | 173 / 0 | PASS |
| Re-fold live ledger (bản sao) | byte-identical (idempotence) | byte-identical, rc 0 | PASS |
| fold-idem-218 == live | byte-identical | byte-identical | PASS |
| fold-idem-218 == fold-idem-217 | byte-identical | byte-identical | PASS |
| fold-idem-218 == fold-idem-216 | byte-identical | byte-identical | PASS |
| fold install set == added | 173 tên, trùng từng tên | 173 tên | PASS |
| mtime ledger | 05:03:04Z (không đổi) | 05:03:04Z (epoch 1795928584) | PASS — không fold mới trên #156/#157 |
| sha256 ledger | không đổi qua reboot #157 | `c87d8feb…` (khớp receipt #156 đã đo + receipt #157 live) | PASS |

**Trả lời F-212-T56-5 (fold của replay #147 "chưa thấy") — đứng yên:**
fold của replay #147 CHÍNH LÀ fold lúc 05:03:04Z cuối pass replay #147 —
nó gập ledger 2 dòng (compacted cũ + dòng repair #146) thành 1 dòng. Mã
host xác nhận cơ chế bỏ qua ở các pass sau: `compact_os_intent_ledger`
(`hatch-preflight-opportunistic` ~dòng 768) trả về ngay (`compact_rc=20`)
khi `cmp -s "$ledger" "$ledger.compacted"` — ledger đã trùng fold nên
không ghi lại, mtime không đổi. Trên #148/#149/#150/#151/#152/#153/#154/
#155/#156/#157 ledger đã là 1 dòng trùng fold nên compaction bị bỏ qua
cả mười pass. Quy tắc đối chiếu đứng (F-200-T5-3) không đổi: đối chiếu
theo NỘI DUNG dòng compacted (added 173 + ts = ts repair mới nhất),
không đếm số dòng, không so md5 với bản cũ.

## §3. Replay #155 ĐÃ CHẠY THẬT — verdict đợt 218 (đếm lại từ bản sao đã lưu)

**Quy tắc nhãn (F-208-T56-6 — áp dụng nghiêm):** replay bắt đầu SAU btime
của boot mới thì thuộc về boot mới. T5 kiểm btime TRƯỚC khi gán nhãn mọi
quan sát replay. **Boot #155 đã chết ~22:35:31Z** (sống 7.404 s); mọi
bằng chứng #155 dưới đây đều đếm lại trực tiếp từ bản sao đã lưu
(T5-217 + T56-217), KHÔNG đo live được nữa — nhưng T5-217 đã quan sát
live đầy đủ trong đợt 217 (§6 LIMITS-217) và mọi số đếm lại đều khớp
từng số với quan sát live đó.

- **Cửa sổ:** reseed 20:32:55Z (btime+48s — theo LIMITS-217 §6; bản sao
  dpkg-log-155 bắt đầu từ dòng cài đầu) → cài đặt 20:44:53–20:47:29Z
  theo bản sao (~2m36s cài; dòng cuối dpkg.log 20:47:31Z `status
  installed libc-bin` theo T5-217).
- **Bằng chứng cài đặt (đếm trực tiếp từ bản sao T5-217
  `round217-t5/dpkg-log-1510-155.txt`, 1.510 dòng, md5 đầy đủ
  `e364fa61…`, KHỚP bản sao đóng băng của T56-217
  `dpkg-1510-frozen-f35dcf48.log`):** **172 dòng `install`, 172 tên
  distinct, TẤT CẢ đều thuộc ledger added, 0 gói ngoài; + 2 dòng
  `upgrade` duy nhất** (libelf1t64 @20:45:06Z; libssh-4 @20:45:58Z).
  Gói cài đầu: libaspell15 20:44:53Z (cùng gói đầu ở mọi replay
  #150/#151/#153/#154/#156/#157). Tập 172 TRÙNG HỆT tập 172 của
  #153/#154/#156/#157 (từng tên — đếm trực tiếp, xem §2/§4/§5).
- **Cài đặt CHẬM do update (không phải do cài):** reseed→cài đầu
  **718 s** — TÁI DIỄN trễ #152 (xem §6 + file bền
  `apt-update-timing-155.txt` của T5-217); cửa cài chỉ 156 s.
- **Trạng thái sau replay (đếm lại từ bản sao):** live
  `dpkg-live-956-155.txt` 956 gói — đối chiếu từng (tên, phiên bản)
  với `dpkg-state-956-155-postreplay.txt`: **0 lệch** (định dạng
  `dpkg-query -W` vs `dpkg-state.txt` khác nhau — tách tên bỏ `:arch`
  rồi so tập, theo F-217-T5-4); dpkg-state md5 `5c25c9b0` == snapshot
  #153; history bản sao 52 lần `apt-get`, 0 lần `apt-get update`;
  term bản sao 52 session, 174 dòng `Setting up`, 0 dòng lỗi; lists
  39; GST 269; cache 174; receipt `c87d8feb…` == sha256 ledger.
- **POSTBOOT #155 CÓ cờ (T56-217, T5-218 đối chiếu độc lập):** poll0
  20:53:56Z, mode replay-day-du, dpkg 1510, cache 174, lists 39;
  poll0 log (`t5-postboot-poll0-f35dcf48.log`) + verify độc lập
  (`t56-postboot-independent-f35dcf48.log`) byte-identical (md5
  `3064e3794ff1b820fac0827eb20b8f6d`, cả hai 790 B).
- **Verdict T5-218: REPLAY #155 ĐÃ CHẠY THẬT.** Đủ 5 chân: (1) cài đủ
  172+2, tập trùng hệt 4 boot còn lại; (2) live 956 = snapshot 0 lệch;
  (3) history/term sạch 52/52/174/0 lỗi; (4) POSTBOOT có cờ
  byte-identical; (5) quan sát live đầy đủ của T5-217 khớp từng số
  với bản sao đếm lại. Không còn nợ verdict cho #155.

## §4. Replay #156 ĐÃ CHẠY THẬT — verdict đợt 218 (hồ sơ còn lại, #156 đã chết)

**Boot #156 đã chết ~02:32:29Z** (sống 14.218 s); mọi bằng chứng #156
dưới đây đều từ hồ sơ còn lại, KHÔNG đo live được nữa.

- **Cửa sổ:** reseed 22:36:18Z (btime+47s — dòng đầu bản sao đóng băng
  `startup packages configure`) → cài đặt 22:48:22–22:49:53Z theo bản
  sao đóng băng (~1m31s cài, 91 s); dòng cuối 22:49:53Z `status
  installed libc-bin`.
- **Bằng chứng cài đặt (đếm trực tiếp từ bản sao đóng băng của T56-217
  `round217-t56/dpkg-1510-frozen-31177b42.log`, 1.510 dòng, md5 đầy đủ
  `dc2b673db84b53b3eb268cf7094d0eb1`):** **172 dòng `install`, 172 tên
  distinct, TẤT CẢ đều thuộc ledger added, 0 gói ngoài; + 2 dòng
  `upgrade` duy nhất** (libelf1t64 @22:48:31Z; libssh-4 @22:49:02Z).
  Gói cài đầu: libaspell15 22:48:22Z. Gói cài cuối: libwebkitgtk-6.0-4
  22:49:53Z. Tập 172 TRÙNG HỆT tập 172 của #153/#154/#155/#157 (từng
  tên — đếm trực tiếp).
- **Cài đặt CHẬM do update (không phải do cài):** reseed→cài đầu
  **724 s**; btime→cài đầu 771 s; cửa cài chỉ 91 s (xem §6 + file bền
  `apt-update-timing-156.txt`).
- **Watcher-217 quan sát LIVE #156 (log còn sống,
  `replay-watch-217.log`):** respawn 22:38:10Z (sau khi reboot giết
  watcher spawn 1; init dpkg 2 dòng, md5 `d6808743`, mtime 22:36:18Z,
  cache 174, lists 3, gst_sys 0) → apt pid **817** chạy suốt
  22:38:10–22:48:11Z (mọi poll đều `apt=[817 ]`, dpkg đóng băng 2
  dòng) → 22:48:41Z dpkg nhảy 2 → **319** dòng → 22:49:11Z **1122** →
  22:49:41Z **1404** → 22:50:11Z **1510 dòng / `dc2b673d`, đóng băng**;
  REPLAY_DONE 22:50:41Z; postboot poll0 exit 0 (hoàn tất 22:50:41Z);
  FLAG-WRITTEN poll=0 (old=f35dcf48). Poll đóng băng 1510/`dc2b673d`
  tiếp tục suốt tới 23:36:15Z (poll cuối trước khi watcher kết thúc
  theo hạn cứng) — lists 32, gst 269, cache 174 không đổi. 0 dòng
  TRIGGER/REPAIR thật trong log.
- **POSTBOOT #156 CÓ cờ:** poll0 22:50:41Z, mode replay-day-du, dpkg
  1510, cache 174, lists **32**; poll0 log
  (`t5-postboot-poll0-31177b42.log`) + verify độc lập
  (`t56-postboot-independent-31177b42.log`) byte-identical (md5
  `ef587375eb8a262d256afdc813b8ac81`, cả hai 790 B); POSTBOOT_PASS ghi
  boot 31177b42, poll0 exit 0 lúc 22:50:41Z; cờ cũ #155 lưu
  `POSTBOOT_PASS-f35dcf48`.
- **Caveat — lists chỉ 32 (F-218-T5-6):** lists dừng ở 32 từ
  22:48:41Z tới hết (thiếu 7 so với chuẩn 39 của #153/#154/#155/#157)
  — file nào thiếu KHÔNG xác định được từ hồ sơ còn lại (không có
  lists-ctime-156; thư mục lists đã bị reseed lại trên #157). Update
  vẫn xong và cài đủ 172+2; POSTBOOT poll0 vẫn PASS với lists 32.
  Lists thiếu không làm mất verdict "chạy thật" (tiền lệ #152: lists
  37, rớt cli.github, vẫn verdict chạy thật) — chỉ ghi là điểm lệch
  cần theo dõi ở #157 (đã về lại 39).
- **Caveat — history/term #156 không được lưu (F-218-T5-5):** T56-217
  chỉ lưu bản sao dpkg.log đóng băng + poll0 cho #156; history.log/
  term.log #156 mất theo reboot #157 (cùng lớp thiếu sót F-217-T5-7
  của #154). Verdict #156 dựa trên dpkg.log đóng băng + log watcher +
  poll0 byte-identical + đối chiếu tập gói — KHÔNG dựa trên
  history/term đếm lại trực tiếp. Giao T56 đứng yên: lưu thêm bản sao
  history.log + term.log + lists-ctime khi thấy đóng băng.
- **Verdict T5-218: REPLAY #156 ĐÃ CHẠY THẬT.** Đủ 4 chân: (1) cài đủ
  172+2, tập trùng hệt 4 boot còn lại; (2) watcher quan sát live tăng
  trưởng dpkg + REPLAY_DONE + cờ; (3) POSTBOOT có cờ byte-identical;
  (4) trạng thái đóng băng ổn định 1510/`dc2b673d` suốt 23:24–23:36Z.
  Không còn nợ verdict cho #156. T01-218 xác nhận boot #156 sau khi
  có verdict này (theo (e)-217).

## §5. Boot #157 — quan sát đầy đủ live (không verdict, giao T5-219)

- **Boot #157 `416632e8-6103-4a26-bf27-526dc32bf33e`:** btime 02:32:29Z
  (epoch 1796005949 = epoch #156 1795991731 + 14.218 s — T5 đo live
  lúc 02:44Z: uptime 733 s → boot_est = btime +0 s; who -b; journal
  idx 0 duy nhất). #156 chết ~02:32:29Z, sống **14.218 s** (3h56m58s).
  Journal nay chỉ còn #157 (volatile — #152/#153/#154/#155/#156 mất
  theo reboot; preflight log của #152–#156 không còn).
- **Replay #157 ĐÃ CHẠY XONG lúc 02:37:46Z (quan sát trực tiếp đầy
  đủ, không phán verdict — mẫu T5-216 §6/T5-217 §6):** reseed 02:35:41Z
  (btime+192s — xem F-218-T5-3) → cài đầu 02:36:07Z (btime+218s;
  **reseed→cài 26 s — NHANH, không tái hiện trễ #152/#155/#156**,
  xem §6); dpkg.log 1.510 dòng md5 `1596826d`, dòng cuối 02:37:46Z
  `status installed libc-bin`; live 956 gói; history 52 lần
  `apt-get`; receipt đã viết lại `c87d8feb…` == sha256 ledger.
  **Giao T5-219:** đếm trực tiếp 172 gói + 2 nâng cấp từ dpkg.log
  #157 (bản sao đã lưu sẵn: T5-218 `dpkg-log-1510-157.txt` + T56-218
  `dpkg-1510-frozen-416632e8.log`, cả hai md5 `1596826d`), đối chiếu
  snapshot, POSTBOOT #157 (poll0 của watcher-218).
- **Bằng chứng cài đặt (đếm trực tiếp live trên #157 lúc ~02:46Z +
  bản sao):** **172 dòng `install`, 172 tên distinct, TẤT CẢ đều
  thuộc ledger added, 0 gói ngoài; tập 172 TRÙNG HỆT tập 172 của
  #153/#154/#155/#156 (từng tên); + 2 dòng `upgrade` duy nhất**
  (libelf1t64 @02:36:17Z; libssh-4 @02:36:52Z). Gói cài đầu:
  libaspell15 02:36:07Z. Gói cài cuối: libwebkitgtk-6.0-4 02:37:45Z.
  Dòng cuối: 02:37:46Z `status installed libc-bin`.
- **Trạng thái sau replay:** live `dpkg-query -W` 956 dòng — đối chiếu
  từng (tên, phiên bản) với dpkg-state.txt và snapshot #153/#155:
  **0 lệch** (xem §5.4 LIMITS-217 về định dạng); dpkg-state.txt live
  md5 `5c25c9b0`; history.log 52 lần `apt-get`, Start-Date đầu
  02:36:07Z, cuối 02:37:45Z, 0 lần `apt-get update`; term.log 52
  session (`Log started` 52 / `Log ended` 52), 174 dòng `Setting up`,
  0 dòng lỗi; receipt `/var/lib/hatch-preflight/
  os-intent-replayed.sha256` = `c87d8feb…` == sha256(ledger.jsonl) —
  T5 đo trực tiếp live lúc ~02:46Z.
- **POSTBOOT #157 CÓ cờ (T56-218, T5 đối chiếu độc lập):** poll0
  02:46:39Z, mode replay-day-du, dpkg 1510, cache 174, lists 39;
  poll0 log (`t5-postboot-poll0-416632e8.log`) + verify độc lập
  (`t56-postboot-independent-416632e8.log`) byte-identical (md5
  `8e71196ecb4bb6828685f4cd7c20fee0`, cả hai 790 B); REPLAY_DONE +
  FLAG-WRITTEN poll=0 (old=31177b42) 02:46:38–39Z; POSTBOOT_PASS ghi
  boot 416632e8, poll0 exit 0 lúc 02:46:39Z. Watcher-218 spawn
  02:46:38Z đã thấy dpkg đóng băng sẵn (init 1510/`1596826d`, mtime
  02:37:46Z) — watcher KHÔNG phủ cửa replay/update #157 (cửa đã qua
  trước khi spawn), chỉ xác nhận trạng thái đóng băng + cờ (cùng mẫu
  watcher-217 với #155).
- **Lists/GST/cache trên #157 (đo live ~02:46Z):** lists 39 (2 file
  cli.github + 34 mirror + lock/auxfiles — xem §6 về ctime); GST thư
  mục thật, 269 plugin; cache 174 .deb; libevent-2.1-7t64 đã cài;
  ghostscript + libwoff1 đã cài (giữ nguyên từ #149/#150/#152/#153/
  #154/#155/#156).
- **Ledger không đổi qua reboot:** sha256 vẫn `c87d8feb…`, mtime vẫn
  05:03:04Z — không có repair, không có intent mới trong cửa reboot.

### 5.1. Reboot #158 (03:06:40Z) — ngoài phạm vi verdict, ghi để bàn giao

- **Boot #158 `a4d44c34-3296-4922-b739-cfd28a14d723`:** btime 03:06:40Z (epoch 1796008000, theo /proc/stat; pid1 03:07:00Z, journal bắt đầu 03:07:01Z). Boot #157 CHẾT ~03:06:40Z, sống **2.051 s** (34m11s — ngắn nhất kể từ #154: 7.134 s; #155: 7.404 s; #156: 14.218 s). Đây là reboot thứ ba trong đợt 218 (sau #156→#157 lúc mở đợt).
- **Trạng thái lúc 03:14:22Z (T5 đo trực tiếp):** dpkg.log 2 dòng (reseed 03:07:35Z `startup packages configure`); lists 5 (auxfiles, lock, partial + 2 file cli.github); chưa có apt nào chạy (ps + watcher poll `apt=[]`); dpkg-state.txt đã về base 784 (md5 `69dc2350`, ghi 03:08:05Z); thư mục `/var/lib/hatch-preflight/` (chứa receipt) ĐÃ MẤT theo reboot; ledger KHÔNG đổi (1 dòng, md5 `bcd1dfb8`, mtime 05:03:04Z — không có repair). Watcher-218 (T56) respawn 03:08Z, đang poll boot mới (dpkg 2 dòng, md5 `14b1c46b`, gst_sys 0, cache 0, lists 5). T4-218 cũng ghi reboot này (F-218-T4-1 trong windows.md: runtime restart giết poller + watcher, respawn 03:07:59Z, không mất attempt — att1 exit 0, att2 exit 2, attempt3 chạy khi gate mở lại).
- **Ảnh hưởng tới T5-218:** mọi số #157 trong LIMITS này đều đo lúc #157 còn sống (02:46Z) hoặc đếm lại từ bản sao đã lưu — KHÔNG đổi. File live của #157 (dpkg.log/history/term/dpkg-state/receipt) đã mất theo reboot; bản sao trong `hidden_files/round218-t5/` + bản sao đóng băng của T56-218 còn nguyên. Verify chạy lại lần 3 (03:11:45Z) CRASH giữa chừng vì live state đã thuộc về #158 (receipt FileNotFoundError; 3 FAIL giả: state live về base 784) — xem §10 + F-218-T5-8. Replay #158 (reseed 03:07:35Z, chưa cài lúc 03:14:22Z) thuộc T56-218 (watcher) + T5-219 (verdict) — T5-218 không mở rộng phạm vi theo dõi sang #158 ngoài snapshot này.

## §6. Điều tra update — #157 NHANH, #156 CHẬM lần thứ 3 (file bền)

### 6.1. Dòng thời gian (mọi delta tính bằng epoch — xem §10)

| Mốc | #157 | #156 | #155 | #154 | #153 | #152 |
|---|---|---|---|---|---|---|
| btime | 02:32:29Z | 22:35:31Z | 20:32:07Z | 18:33:13Z | 16:29:44Z | 14:30:32Z |
| Heal/reseed dpkg.log | 02:35:41Z (btime+192s) | 22:36:18Z (btime+47s) | 20:32:55Z (btime+48s) | 18:33:59Z (btime+46s) | 16:30:24Z (btime+40s) | 14:31:10Z (btime+38s) |
| apt-get đầu / cài đầu | 02:36:07Z | 22:48:22Z | 20:44:53Z | 18:34:44Z | 16:31:00Z | 14:42:42Z / 14:42:43Z |
| **Reseed → cài đầu** | **26 s** | **724 s** | **718 s** | **45 s** | **36 s** | **693 s** |
| **Btime → cài đầu** | **218 s** | **771 s** | **766 s** | **91 s** | **76 s** | **731 s** |
| Cài xong (dòng cuối) | 02:37:46Z (99 s cài) | 22:49:53Z (91 s cài) | 20:47:31Z (158 s cài) | 18:37:44Z (180 s cài) | 16:32:39Z (99 s cài) | 14:44:38Z (115 s cài) |
| Lists sau replay | 39 (cli.github ĐỦ) | **32** | 39 | 39 | 39 | 37 (RỚT cli.github) |

(Reseed #153/#154/#155/#152 theo LIMITS-216/217 đã ngã ngũ; reseed
#156 từ watcher log + bản sao đóng băng; reseed #157 từ dpkg.log live.
Cài đầu/cài xong #153/#154/#155/#156/#157 đếm trực tiếp từ bản sao/
live trong đợt này.)

### 6.2. Bằng chứng ctime từng nguồn trên #157 (file bền — giao từ (k)-217)

File bền: `hidden_files/round218-t5/apt-update-timing-157.txt`
(3.211 B) + `lists-ctime-157.txt` (bảng ctime đầy đủ 39 file).
Phương pháp: ctime = thời điểm fetch thật (F-216-T5-1: mtime là ngày
phát hành của server, KHÔNG dùng).

- **Cửa update:** bắt đầu ~02:35:41Z (ctime lock, ngay sau heal
  02:35:41Z) → xong ~02:36:03Z (file lists cuối) — dài **~22 s**;
  cài đầu 02:36:07Z, chỉ 4 s sau.
- **cli.github.com: 2 file, ctime 02:36:03.657Z** (btime+155s) —
  xong cùng lúc với mirror.
- **mirror: 34 file, ctime 02:36:03Z — TẤT CẢ cùng một giây.** Không
  có nhỏ giọt (khác hẳn #155: 34 file nhỏ giọt 20:33:22–20:44:48Z,
  gap tới 122 s).
- **Update #157 lấy ĐỦ lists (39)** — nhanh và đủ. F-215-T5-3 KHÔNG
  mở lại (đã ngã ngũ đợt 217: mirror chậm; #157 là lần update nhanh
  đầu tiên sau hai lần chậm liên tiếp #155/#156).

### 6.3. Update #156 chậm ~724 s — chỉ biết mức cửa sổ (file bền)

File bền: `hidden_files/round218-t5/apt-update-timing-156.txt`
(3.518 B) — viết từ watcher log + bản sao đóng băng (không có
lists-ctime-156).

- **Cửa update suy ra:** reseed 22:36:18Z → cài đầu 22:48:22Z —
  dài **~724 s**; apt pid 817 chạy suốt cửa (watcher poll 30 s/lần
  đều thấy); cài đầu 22:48:22Z, ngay sau khi apt biến mất khỏi poll
  22:48:41Z.
- **Nguyên nhân chậm THEO NGUỒN không xác định được:** ctime từng
  file lists của #156 đã mất theo reboot #157; không có
  lists-ctime-156; history/term #156 không được lưu. Chỉ kết luận
  được update CHẬM ở mức cửa sổ (724 s), KHÔNG quy cho mirror hay
  cli.github hay nguồn nào khác (xem F-218-T5-2).
- **Tần suất:** update chậm ~700 s nay xảy ra **3/6 boot gần nhất có
  số trực tiếp** (#152: 692 s, #155: 712–718 s, #156: 724 s; #153:
  36 s, #154: 45 s, #157: 26 s — nhanh). Không phải sự cố một lần;
  cũng không phải lần nào cũng chậm. Cảnh báo cho T5-219: lần update
  chậm có thể tái diễn; đối chiếu ctime lists + file thời gian update
  trước khi kết luận.

## §7. W1 — cửa yên (T5: 1 VI PHẠM NHẸ — F-218-T5-7)

- Cửa W1 đợt 218 (theo windows.md của T4-218, đọc 02:47Z, 02:59Z và
  03:04Z): **W1a (attempt1-416632e8): MỞ 02:52:57Z → ĐÓNG NGOÀI
  02:56:47Z**; **W1b (attempt2-416632e8): MỞ 03:01:43Z → ĐÓNG NGOÀI
  03:04:33Z** (marker W1-ACTIVE đã xóa cả hai; inner-end + B2 bổ sung
  sau khi analyzer xong, NGOÀI cửa sổ). Lúc T5 mở đợt (02:44–02:45Z)
  CHƯA có cửa nào mở (cả ba đường marker vắng; mọi cửa W1 đợt 217 đã
  chết theo reboot — KHÔNG tính vi phạm cho cửa đã chết, tiền lệ
  F-212-T8-5/T56-8).
- **F-218-T5-7 — VI PHẠM NHẸ (deliverable viết trong cửa W1):**
  LIMITS này viết lần đầu **03:02:51Z — 68 s SAU khi W1b mở
  (03:01:43Z)**, tức RƠI VÀO W1b. Gate kiểm cuối của T5 là 02:59:08Z
  (sạch — W1b chưa mở lúc đó); khoảng trống ~3,5 phút giữa lần kiểm
  gate và lần ghi (soạn nội dung LIMITS + độ trễ gọi tool) đủ để W1b
  mở mà T5 không kiểm lại trước khi ghi. Đây đúng là lỗi mà bài học
  "gate tươi TRONG CÙNG câu lệnh" (F-217-T5-10) cảnh báo — nhưng
  lần ghi LIMITS đầu chạy qua file tool (muse.write), không nằm trong
  cùng câu lệnh với lần kiểm gate, nên cửa mở giữa chừng không bị
  chặn. **Phân loại:** VI PHẠM NHẸ theo tiền lệ F-216-T4-6 (T5 ghi
  LIMITS trong W1c = VI PHẠM NHẸ) và (p2)-217 (file GAP/LIMITS —
  deliverable — trong cửa vẫn TÍNH vi phạm). **Hậu quả:** đợt 218
  KHÔNG sạch W1; chuỗi 0 vi phạm GIỮ 0. Parent phán ở §14.2-218 (p1).
  **Khắc phục:** T5 đính chính LIMITS này (§7/§9/verdict + tiêu đề)
  SAU khi W1b đóng (03:04:33Z), kiểm gate tươi TRONG CÙNG câu lệnh
  với lần ghi đính chính (exec + python, không qua file tool); .done
  + paths ghi sau khi LIMITS đóng băng, cũng kiểm gate tươi trong
  cùng câu lệnh. Bài học đứng: với file tool, kiểm gate SÁT trước khi
  ghi (không soạn dài sau khi kiểm); với deliverable, ưu tiên ghi
  bằng exec có gate trong cùng câu lệnh.
- **F-218-T5-1 — GHI CHÚ QUY TRÌNH (không phải vi phạm):** lần chạy
  verify 1 của T5 (gate kiểm 02:52:52Z — sạch; W1a mở 02:52:57Z, 5 s
  sau khi kiểm; các file ghi trong lần chạy 1 rơi TRƯỚC khi W1a mở)
  và lần sửa script verify (edit đường dẫn #154, ghi 02:52:58Z — 1 s
  sau khi W1a mở) cùng lần chạy verify 2 (gate kiểm 02:53:01Z —
  marker đã có; chạy trong lúc W1a mở) viết tổng cộng 5 file evidence
  trong `hidden_files/round218-t5/` (verify-t5-218.py bản sửa,
  fold-verify-218.jsonl, fold-verify-218.jsonl.compacted,
  fold-idem-218.jsonl, verify-t5-218.out) — **thuộc lớp evidence/log,
  MIỄN theo (p2) đứng** ngay cả khi rơi vào cửa. Lần chạy verify 1
  (108/109 PASS — FAIL duy nhất là marker W1-ACTIVE xuất hiện) và
  lần chạy 2 (109/109 PASS) đều đếm đúng; lần chạy 3 sau khi W1b
  đóng: xem .done. Không có deliverable nào khác viết trong cửa
  (timing files 02:59:01Z — sau W1a đóng, trước W1b mở; ledger-now
  copy 03:03:04Z — trong W1b nhưng là file evidence, miễn).
- Mọi lần ghi deliverable SAU đính chính đều kiểm gate tươi TRONG
  CÙNG câu lệnh trước khi ghi (.done + paths — xem .done). File
  evidence trong `hidden_files/` (bản sao, fold, script verify, file
  thời gian update) thuộc lớp evidence/log, miễn theo (p2) nếu rơi
  vào cửa.

## §8. Nguồn gốc — (r)-217 lỗi thời về run/boot; aggregate-217 ổn định suốt lượt

- **(r)-217 lỗi thời (ghi nhận, không phán tác giả):** (r)-217 ghi
  "Đợt 218 (mở lượt cron 06:35 +07 30/11/2026, run 229, trên boot
  #156)" — SAI cả ba điểm (viết trước reboot #156→#157): đợt 218 mở
  **lượt cron 09:35 +07 30/11/2026, run 230, trên boot #157** (btime
  02:32:29Z, boot_id `416632e8-6103-4a26-bf27-526dc32bf33e`) — theo
  brief điều phối đợt 218 + trạng thái đĩa lúc mở đợt (uptime 733 s
  lúc 02:44:42Z → boot 02:32:29Z; who -b; journal idx 0 duy nhất
  416632e8). T4-218 windows.md cũng ghi cờ tương tự. Phân công các
  luồng theo (r)-217 GIỮ NGUYÊN về nội dung (chỉ đổi boot #156 →
  #157 cho các luồng đo trên boot lúc mở đợt (#157 — nay đã chết theo reboot #158, xem §5.1): T01/T4/T8/T9).
- **Aggregate-217 bản parent ỔN ĐỊNH suốt lượt T5-218:** kiểm
  02:44Z (mở đợt), 02:53Z (verify lần 1), 02:56:17Z, 02:59:08Z (trước
  khi viết LIMITS) — luôn 91.085 B / md5 `5110d282`. Không có lần
  viết lại nào trong lúc T5-218 làm việc (khác đợt 217: aggregate-216
  bị viết lại 79.635 B → 93.286 B lúc 21:00:09Z trong lúc T5-217 làm
  việc — xem §8 LIMITS-217).
- **Lệch 1 s với T4-218 về tuổi thọ #156 (ghi nhận, không tranh
  cãi):** T4 windows.md ghi #156 sống 14.219 s; T5 tính bằng epoch:
  1796005949 − 1795991731 = **14.218 s** (22:35:31Z → 02:32:29Z =
  3h56m58s). Số của T5 đứng theo phép trừ epoch trong script verify
  (xem §10); lệch 1 s nhiều khả năng do T4 cộng inclusive hoặc làm
  tròn btime — không ảnh hưởng verdict nào.
- **T5 KHÔNG phán tác giả** (T10-218/main agent xác định; tiền lệ
  T5-216 §8/T5-217 §8): chỉ ghi sự kiện đo được trên đĩa.

## §9. Findings (T5-218)

- **F-218-T5-1 (mới — ghi chú quy trình W1, không phải vi phạm):**
  xem §7. Lần chạy verify 1 (02:53:01Z) viết 4 file evidence trong
  lúc W1a mở (02:52:57–02:56:47Z) — thuộc lớp miễn theo (p2); không
  có deliverable nào viết trong cửa. Lần chạy verify 2 sau khi W1a
  đóng: 109/109 PASS.
- **F-218-T5-2 (mới — update #156 chậm, nguyên nhân theo nguồn không
  xác định được):** update #156 chậm ~724 s (lần thứ 3 trong 6 boot);
  nhưng ctime lists + history/term #156 đã mất theo reboot #157 nên
  KHÔNG quy được cho mirror hay cli.github. Chỉ kết luận ở mức cửa
  sổ. Khác #155 (đủ ctime → ngã ngũ mirror chậm).
- **F-218-T5-3 (mới — btime→reseed #157 dài 192 s, chưa giải thích):**
  reseed #157 tới 192 s sau btime, gấp ~4× #153/#154/#155/#156
  (40/46/48/47 s). Journal boot #157 không ghi dòng preflight nào
  giải thích (chỉ service systemd thường). Không ảnh hưởng verdict
  replay (update nhanh, cài đủ 172+2, POSTBOOT có cờ). Ghi là quan
  sát mở cho T5-219/T56-219.
- **F-218-T5-4 (mới — libevent-2.1-7 vẫn không candidate):** lần thứ
  8 đo trực tiếp (#147, #148, #149, #150, #152, #153, #155, #157 —
  #151 không đo trực tiếp được, #154/#156 chưa từng đo trực tiếp);
  `libevent-2.1-7t64` đã cài. Tên cũ duy nhất không cài được — KHÔNG
  ĐỔI. (Ghostscript/libwoff1 đã ra khỏi danh sách thiếu từ #149.)
- **F-218-T5-5 (mới — history/term #156 không được lưu):** cùng lớp
  thiếu sót F-217-T5-7 của #154. Watcher chỉ lưu bản sao dpkg.log
  đóng băng + poll0 cho #156. Verdict #156 đợt này dựa trên dpkg.log
  đóng băng + log watcher + poll0 + đối chiếu tập gói (xem §4). Giao
  T56 đứng yên: lưu thêm bản sao history.log + term.log +
  lists-ctime ngay khi thấy đóng băng (để T5-219 không gặp caveat
  này với #157 nếu #157 chết trước khi T5-219 đếm — riêng #157,
  T5-218 đã lưu đủ).
- **F-218-T5-6 (mới — lists #156 chỉ 32):** thiếu 7 file so với
  chuẩn 39; file nào thiếu không xác định được từ hồ sơ còn lại.
  POSTBOOT poll0 vẫn PASS với lists 32. #157 đã về lại 39. Ghi là
  điểm lệch cần theo dõi, không làm mất verdict #156 (tiền lệ #152:
  lists 37 vẫn verdict chạy thật).

- **F-218-T5-7 (mới — VI PHẠM NHẸ: LIMITS viết trong W1b):** xem §7.
  LIMITS viết lần đầu 03:02:51Z, 68 s sau khi W1b mở (03:01:43Z).
  Nguyên nhân: gate kiểm 02:59:08Z đã cũ ~3,5 phút khi lần ghi qua
  file tool chạm đĩa; T5 không kiểm lại trước khi ghi. Phân loại theo
  tiền lệ F-216-T4-6 + (p2)-217. Đợt 218 KHÔNG sạch W1; chuỗi 0 vi
  phạm GIỮ 0. Đã đính chính LIMITS sau khi W1b đóng (gate trong cùng
  câu lệnh). Parent phán ở §14.2-218 (p1).

- **F-218-T5-8 (mới — REBOOT #158 giữa lúc T5 đóng cờ):** boot #157 chết ~03:06:40Z (sống 2.051 s), boot #158 mới (btime 03:06:40Z, epoch 1796008000, boot_id `a4d44c34-...`). Live state #157 mất theo reboot (dpkg.log reseed 2 dòng, dpkg-state về base 784 md5 `69dc2350`, thư mục receipt mất); bản sao đã lưu còn nguyên nên verdict #155/#156 + quan sát #157 KHÔNG đổi. Verify lần 3 crash do live state đổi chủ (91 PASS + 3 FAIL giả + FileNotFoundError receipt); script đã sửa về bản sao đã lưu, chạy lại lần 4 (xem §10/.done). T4-218 cũng ghi reboot này (F-218-T4-1: respawn poller/watcher, không mất attempt).

## §10. Phương pháp + verify

- Script viết mới `hidden_files/round218-t5/verify-t5-218.py` (chạy 4 lần; lần 1: 108 PASS / 1 FAIL — FAIL duy nhất là marker W1-ACTIVE xuất hiện giữa chừng (xem F-218-T5-1), KHÔNG phải lỗi đếm; lần 2 sau khi W1a đóng: **109/109 PASS, 0 FAIL** lúc 02:58:16Z; lần 3 sau đính chính W1b: CRASH giữa chừng do reboot #158 (91 PASS rồi FileNotFoundError receipt — live state đã thuộc về #158; 3 FAIL trước crash đều là giả do live dpkg-state về base 784, xem F-218-T5-8); lần 4 sau khi sửa script về bản sao đã lưu: xem .done).
- Đếm trực tiếp từ đầu cho hòa giải: không dùng lại số T5-213/T5-214/
  T5-215/T5-216/T5-217/T10-212 làm tiền đề; chỉ đối chiếu sau khi đếm
  xong (khớp cả sáu nguồn ở đúng đối tượng của chúng).
- Replay #155 xác minh bằng đếm lại từ bản sao đã lưu (dpkg.log/
  history/term/dpkg-state/live) + đối chiếu POSTBOOT byte-identical +
  đối chiếu quan sát live của T5-217 (khớp từng số) — đếm từng gói
  (172 install distinct + 2 upgrade, đối chiếu từng tên với ledger
  added và với tập #153/#154/#156/#157).
- Replay #156 xác minh từ hồ sơ còn lại (bản sao dpkg.log đóng băng
  1.510 dòng + log watcher-217 + poll0 byte-identical) — đếm từng gói,
  đối chiếu từng tên với ledger added và với tập #153/#154/#155/#157;
  ghi rõ caveat (lists 32, history/term/lists-ctime mất).
- Replay #157 quan sát live TRƯỚC khi viết LIMITS (dpkg.log/history/
  term/dpkg-state/receipt/lists/GST/cache đo trực tiếp ~02:46Z) + 2
  bản sao đóng băng độc lập khớp nhau (T5-218 tự lưu + T56-218 lưu
  khi spawn) + poll0 byte-identical. Mọi số #157 đều tách khỏi số
  #156 (ghi rõ boot từng pass, không trộn).
- Fold chạy trên BẢN SAO trong `hidden_files/round218-t5/` (không chạm
  ledger live). Không chạy apt (trừ `apt-cache policy` chỉ đọc),
  không sửa hệ thống, không sửa ledger.
- Điều tra update: ctime từng file lists trên #157 (phương pháp
  F-216-T5-1) + đối chiếu 6 boot (#152/#153/#154/#155/#156/#157) cùng
  một cấu trúc reseed→update→cài; mọi delta thời gian tính bằng epoch
  trong script; file thời gian update ghi ra file bền
  `apt-update-timing-157.txt` (3.211 B) + `apt-update-timing-156.txt`
  (3.518 B, mức cửa sổ — xem §6.3).
- Batch T5: 1 entry (LIMITS này). Evidence: `hidden_files/round218-t5/`
  (verify-t5-218.py + .out, fold-idem-218.jsonl + fold-verify-218.jsonl
  + .compacted, ledger-now-218.jsonl, dpkg-log-1510-157.txt,
  history-157.txt, term-157.txt, dpkg-live-956-157.txt,
  lists-157.txt, lists-ctime-157.txt, apt-update-timing-157.txt,
  apt-update-timing-156.txt).
  `fold-idem-218.jsonl` là bản sao kết quả re-fold (byte-identical với
  live ledger, đã kiểm trong script). Số đếm (q) chuỗi đợt 218 thuộc
  T10-218/parent — T5 không tự đếm chuỗi.
- Đính chính W1b (F-218-T5-7): LIMITS viết lần đầu 03:02:51Z trong W1b; đính chính §7/§9/verdict + tiêu đề sau khi W1b đóng 03:04:33Z, kiểm gate tươi trong cùng câu lệnh trước khi ghi; verify chạy lại lần 3 sau đính chính: CRASH do reboot #158 (xem F-218-T5-8); lần 4 sau khi sửa script về bản sao đã lưu (xem .done).
  (Ghi chú: `ledger-now-218.jsonl` đã tạo 03:03:04Z — bản sao live ledger lúc đóng cờ, md5 `bcd1dfb8` == live.)

**Verdict: FOLD ĐỨNG YÊN LẦN THỨ SÁU (173 vs 106, đã xác minh lại
trực tiếp lần thứ sáu) — REPLAY #155 ĐÃ CHẠY THẬT (172 gói + 2 nâng
cấp, tập trùng hệt #153/#154/#156/#157, live 956 = snapshot, POSTBOOT
CÓ cờ 20:53:56Z byte-identical) — REPLAY #156 ĐÃ CHẠY THẬT (172 gói +
2 nâng cấp, tập trùng hệt #153/#154/#155/#157, watcher quan sát live
tăng 2→319→1122→1404→1510, POSTBOOT CÓ cờ 22:50:41Z byte-identical;
caveat: lists 32, history/term/lists-ctime mất — nguyên nhân chậm
theo nguồn không xác định được) — REPLAY #157 ĐÃ CHẠY XONG (quan sát
đầy đủ live, verdict thuộc T5-219; update NHANH ~22–26 s) — UPDATE
#156 CHẬM ~724 s (lần thứ 3 trong 6 boot; #157 nhanh trở lại) — KHÔNG
CÓ REPAIR #156/#157 — FOLD #146 VẪN LÀ FOLD DUY NHẤT — W1: 1 VI PHẠM NHẸ — F-218-T5-7 (LIMITS viết lần đầu trong W1b; chuỗi 0 vi phạm GIỮ 0; đợt 218 KHÔNG sạch W1) + 1 ghi chú quy trình F-218-T5-1 (file evidence trong W1a thuộc lớp miễn theo (p2)) — (r)-217 lỗi thời về run/boot (run 230 trên #157,
không phải run 229 trên #156); aggregate-217 bản parent ổn định suốt
lượt (91.085 B / `5110d282`).**
