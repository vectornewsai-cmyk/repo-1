# PHASE 9 — ROUND 217 — T5: RECORDER LEDGER + FOLD/RESEED — LIMITS

**Đợt:** 217. **Luồng:** T5 — fold ledger + replay #154 (verdict) +
replay #153 đối chiếu + ghi thời gian `apt-get update` ra file bền
(giao từ §14.2-216 (k)/(r)). **Trạng thái:** ĐÃ ĐÓNG.
**Kết luận: FOLD ĐỨNG YÊN LẦN THỨ NĂM (repair #146 = 106 dòng sự
kiện; ledger sau fold = 173 hợp tích lũy; re-fold byte-identical). —
REPLAY #154 ĐÃ CHẠY THẬT (verdict đợt này, từ hồ sơ còn lại — boot
#154 ĐÃ CHẾT ~20:32:07Z: bản sao dpkg.log đóng băng 1.510 dòng md5
`d01b8c5f`, 172 gói mới cài distinct + 2 nâng cấp base, tập trùng hệt
#153/#155, POSTBOOT #154 CÓ cờ, poll0 byte-identical). — REPLAY #153
ĐÃ CHẠY THẬT (đối chiếu lại từ bản sao đã lưu: 172 gói + 2 nâng cấp,
tập trùng hệt #154/#155, live 956 = snapshot, POSTBOOT CÓ cờ — khớp
T5-216 từng số). — F-215-T5-3: NGUYÊN NHÂN SÂU ĐÃ NGÃ NGŨ THEO CƠ CHẾ
TÁI DIỄN — `apt-get update` lười CHẠY CHẬM ~712 s TÁI DIỄN trên #155
(reseed→cài 718 s); bằng chứng ctime từng nguồn: cli.github xong
20:33:02Z (sớm ~11m46s), 34 file mirror nhỏ giọt tới 20:44:48Z —
**(i) MIRROR CHẬM ĐƯỢC XÁC NHẬN, (ii) cli.github treo BỊ BÁC** cho lần
tái diễn (xem §5 + file bền `apt-update-timing-155.txt`). — REPLAY
#155 ĐÃ CHẠY XONG (quan sát đầy đủ live: 172 gói + 2 nâng cấp, live
956 = snapshot 0 lệch, POSTBOOT CÓ cờ 20:53:56Z — verdict thuộc
T5-218 theo mẫu đợt 216, xem §6). — KHÔNG CÓ REPAIR #154/#155 — FOLD
#146 VẪN LÀ FOLD DUY NHẤT. — W1: 0 VI PHẠM (chưa có cửa nào mở trong
đợt 217 lúc T5 đóng). — Aggregate-216 BỊ VIẾT LẠI TRONG LÚC T5-217
LÀM VIỆC (79.635 B / `0f37a21d` → 93.286 B / `0f2bec64` lúc
21:00:09Z — xem §8/F-217-T5-8): bản brief trích là BẢN ĐIỀN SẴN lần
thứ 25; bản hiện trên đĩa là bản PARENT thay thế; giao việc (k)/(r)
GIỐNG HỆT nhau ở cả hai bản nên công việc không đổi.**
**Đóng T5:** ~21:07Z 29/11/2026 (verify 98/98 PASS lúc 21:04:09Z —
script viết mới `hidden_files/round217-t5/verify-t5-217.py`; kiểm W1
cuối 21:05:11Z).

**Nguồn quyết DUY NHẤT:** aggregate-216 `docs/PHASE9_ROUND216_LIMITS.md`
**bản PARENT hiện trên đĩa: 93.286 B, md5 `0f2bec64` (mtime
21:00:09Z, epoch 1795986009)** — thay thế bản điền sẵn 79.635 B /
`0f37a21d` mà brief trích (xem §8). Bản điền sẵn được bảo toàn làm
bằng chứng tại `hidden_files/round216-parent-verify/
aggregate-216-prefilled-run228.md` (79.635 B / `0f37a21d`, khớp brief
từng byte) + script đếm của parent (`zz216-count.py`,
`zz216-xcheck2.sh`). Giao việc (k)/(r) cho T5 GIỐNG HỆT nhau ở cả hai
bản nên công việc không đổi; mọi số fold/replay/POSTBOOT đều đếm lại
trực tiếp trên đĩa, không dùng số trong §14.2 làm tiền đề.
**Nguồn đọc:** `docs/PHASE9_ROUND216_T5_LIMITS.md` (T5-216: hòa giải
173 vs 106 lần 4, replay #152/#153 chạy thật, F-215-T5-3 mức cơ chế,
quan sát #154); `docs/PHASE9_ROUND216_T56_LIMITS.md` (watcher-216 +
POSTBOOT #153/#154 + prune 88); `hidden_files/round217-t5/` (ledger/
snapshot/dpkg.log/history/term/lists + ctime + file thời gian update
+ script verify viết mới + fold); `hidden_files/round216-t5/` (bản sao
#153 + verify-t5-216.py); `hidden_files/round216-t56/` (watcher-216,
replay-watch-216.log, bản sao dpkg.log đóng băng #154, poll0 #154);
`hidden_files/round217-t56/` (watcher-217, replay-watch-217.log, bản
sao dpkg.log đóng băng #155, poll0 #155); `hidden_files/round217-t4/
windows.md` (cửa W1 đợt 217); `hidden_files/round211-t56/` (apt log
repair #146) + `round210-t5/` (ledger 2 dòng repair #144);
`hidden_files/round216-parent-verify/` (bản điền sẵn aggregate-216 +
script đếm parent); ledger + snapshot + dpkg.log + history.log +
term.log + journalctl trực tiếp trên đĩa; mã host
`/opt/hatch/runtime-cell/os-intent-ledger.py` (`fold`).
**Hạn cờ:** ~23:00Z 29/11/2026. **Hạn cứng:** 23:35:51Z (lượt cron
03:35:51 +07 30/11, run 229).
**Kiểm tra CHỈ ĐỌC** — không chạy apt (trừ `apt-cache policy` chỉ
đọc), không sửa hệ thống, không sửa ledger, không chạy workload nặng
trong W1 của T4 (chỉ đọc + `dpkg-query -W` + `journalctl` + fold trên
bản sao + đếm file apt log). **W1: 0 VI PHẠM (xem §7):** chưa có cửa
W1 nào mở trong đợt 217 lúc T5 đóng (windows.md của T4-217 chưa liệt
kê cửa nào; cả ba đường marker vắng ở mọi lần kiểm: 20:54:03Z,
20:55:42Z, 20:56:29Z, 20:57:54Z, 20:59:17Z, 21:00:24Z, 21:03:38Z,
21:04:09Z, 21:05:11Z). Mọi lần ghi đều kiểm cả ba đường marker TRONG
CÙNG câu lệnh trước khi ghi (bài học F-216-T5-11/12 — xem §7).
**KHÔNG nhận được "THÔNG BÁO KHẨN TỪ PARENT" nào gửi trực tiếp cho T5
trong đợt 217** (không có subagent.send nào ngoài brief giao việc).

## §1. Kết quả tóm tắt

- **Boot #154 `b076c771-82c3-4ee5-b5d4-9ca5d5867f04`:** btime 18:33:13Z
  (epoch 1795977193); chết ~20:32:07Z theo reboot #155, sống 7.134 s
  (1h58m54s — đo bằng epoch, xem §3). Boot #155 (`f35dcf48-a506-4dcf-
  a2fe-cfc245ad08bd`, btime 20:32:07Z, epoch 1795984327) là boot hiện
  tại; journal nay chỉ còn #155 (volatile — #152/#153/#154 mất theo
  reboot).
- **HÒA GIẢI FOLD — ĐÃ XÁC MINH LẠI TRỰC TIẾP LẦN THỨ NĂM (xem §2):**
  ledger sau fold mang **173** (đếm trực tiếp lại từ đầu — khớp
  T10-212 + T5-213 + T5-214 + T5-215 + T5-216 từng số); repair #146
  mang **106** (dòng sự kiện của riêng repair — đếm trực tiếp từ apt
  log repair #146 còn sống: 108 dòng `Setting up`, 108 tên distinct,
  trừ 2 gói nâng cấp base = 106; tập trùng khớp từng tên với dòng
  line-2 của repair #144 và với repair #145). Re-fold byte-identical
  (vs live + vs fold-idem-216). Không còn nợ hòa giải.
- **REPLAY #154 ĐÃ CHẠY THẬT (verdict đợt này — xem §3, từ hồ sơ còn
  lại vì #154 đã chết):** reseed dpkg.log 18:33:59Z (btime+46s) → cài
  đặt 18:34:44–18:37:42Z (~2m58s); bản sao đóng băng 1.510 dòng md5
  `d01b8c5f`, **172 gói mới cài distinct, TẤT CẢ đều thuộc ledger
  added, 0 gói ngoài**; + 2 gói base được nâng cấp (libelf1t64,
  libssh-4); tập 172 TRÙNG HỆT #153 và #155 (từng tên); reseed→cài
  **45 s — KHÔNG tái hiện trễ #152**; watcher-216 quan sát live: dpkg
  tăng 2→265→539→1256→1377→1429→1497→1510, đóng băng từ 18:38:12Z,
  lists 39, gst 269, cache 174 suốt; REPLAY_DONE 18:38:43Z;
  POSTBOOT #154 CÓ cờ (poll0 18:38:44Z, hai log byte-identical md5
  `643e0eaa`). Caveat: history.log/term.log #154 KHÔNG được lưu bản
  sao (chỉ có số live do T5-216 ghi lúc #154 còn sống: history 52
  lần, live 956, receipt `c87d8feb…`) — xem F-217-T5-7.
- **REPLAY #153 ĐÃ CHẠY THẬT (đối chiếu lại — xem §4):** đếm lại từ
  bản sao đã lưu: 1.510 dòng md5 `0d9ba0b6`, **172 gói + 2 nâng cấp**,
  tập trùng hệt #154/#155; history 52 lần, 0 `apt-get update`; term
  52 session, 174 dòng `Setting up`; dpkg-state md5 `5c25c9b0` ==
  snapshot. Khớp T5-216 từng số.
- **F-215-T5-3 — NGUYÊN NHÂN SÂU ĐÃ NGÃ NGŨ THEO CƠ CHẾ TÁI DIỄN
  (xem §5):** `apt-get update` lười CHẠY CHẬM ~712 s TÁI DIỄN trên
  #155 (reseed→cài 718 s, gấp ~12–22 lần #150/#151/#153/#154); bằng
  chứng ctime từng nguồn (file bền `apt-update-timing-155.txt`):
  cli.github 2 file xong 20:33:02Z (sớm ~11m46s trước khi update
  xong); 34 file mirror nhỏ giọt 20:33:22–20:44:48Z, khoảng cách tới
  122 s; cài đầu 20:44:53Z, chỉ 5 s sau file mirror cuối. **(i)
  MIRROR CHẬM ĐƯỢC XÁC NHẬN; (ii) cli.github treo tới timeout BỊ BÁC
  cho lần tái diễn.** Caveat: bằng chứng trực tiếp của #152 đã mất
  nên #152 chỉ suy theo cơ chế tái diễn (cùng bước, cùng độ dài
  ~700 s).
- **REPLAY #155 ĐÃ CHẠY XONG (quan sát đầy đủ live — xem §6, verdict
  thuộc T5-218):** reseed 20:32:55Z (btime+48s) → cài 20:44:53–
  20:47:28Z; dpkg.log 1.510 dòng md5 `e364fa61`, **172 gói + 2 nâng
  cấp**, tập trùng hệt #153/#154; history 52 lần, 0 `apt-get update`;
  term 52 session, 174 `Setting up`, 0 lỗi; live 956 = snapshot
  (dpkg-state md5 `5c25c9b0`, đối chiếu từng tên + phiên bản 0 lệch);
  lists 39 (cli.github đủ 2 file); GST 269; cache 174; receipt
  `c87d8feb…` == sha256 ledger. POSTBOOT #155 CÓ cờ (poll0 20:53:56Z,
  hai log byte-identical md5 `3064e379`; bản sao đóng băng của T56-217
  md5 `e364fa61` == live == bản sao của T5).
- **KHÔNG CÓ REPAIR #154/#155 (xem §2):** ledger vẫn 1 dòng compacted
  ts 1795921463 (không có event mới append); 0 dòng TRIGGER/REPAIR
  thật trong replay-watch-216.log và replay-watch-217.log; 0 marker
  `repaired-` cho #154/#155.
- **FOLD #146 VẪN LÀ FOLD DUY NHẤT (xem §2):** re-fold live ledger
  trên bản sao → byte-identical, rc 0. Ledger mtime vẫn 05:03:04Z —
  KHÔNG có fold mới trên #154/#155.
- **Lists 39 cả #154 và #155** (cli.github đủ 2 file — khác #151/#152
  chỉ 37). Mẫu lists: 39/37/37/39/39/39 (#150–#155).
- **libevent-2.1-7 VẪN KHÔNG CANDIDATE (lần thứ 7 đo trực tiếp);**
  libevent-2.1-7t64 đã cài; ghostscript + libwoff1 đã cài.

## §2. Hòa giải lệch số fold — 173 vs 106 — ĐÃ XÁC MINH LẠI LẦN THỨ NĂM (đợt 217)

Verify bằng `hidden_files/round217-t5/verify-t5-217.py`, **98/98 PASS**
lúc 21:04:09Z (0 FAIL — xem §10). Đếm trực tiếp lại từ đầu, không dùng
lại số của T5-213/T5-214/T5-215/T5-216 hay T10-212 làm tiền đề (chỉ đối
chiếu sau khi đếm xong). **LƯU Ý:** lần chạy verify 1 (20:59Z) cho 88
PASS / 2 FAIL — cả 2 đều do aggregate-216 bị viết lại giữa chừng
(79.635 B → 93.286 B lúc 21:00:09Z, xem §8/F-217-T5-8), KHÔNG phải lỗi
đếm; lần chạy 2 sau khi sửa kỳ vọng theo bản parent: 97 PASS / 1 FAIL
— 1 lỗi nhẩm epoch của chính T5 (1795983609 thay vì 1795986009 — cùng
lớp lỗi F-216-T5-10); lần chạy 3 sau khi sửa: **98/98 PASS, 0 FAIL**
(xem F-217-T5-5).

### 2.1. Hai số đo hai đối tượng khác nhau (đếm lại đợt 217)

| Số | Đối tượng | Cách đếm (T5-217, trực tiếp) | Kết quả |
|---|---|---|---|
| **173** | Ledger SAU FOLD (dòng compacted duy nhất, ts 1795921463) | `len(added)` trên live ledger + trên bản sao fold-idem-217 + re-fold | **173, khớp T10-212 + T5-213 + T5-214 + T5-215 + T5-216 từng số** |
| **106** | Dòng SỰ KIỆN của riêng repair #146 (dòng 2 trước khi fold — nay đã mất) | Apt log repair #146 còn sống (xem 2.2) + đối chiếu dòng line-2 repair #144 còn sống + apt log repair #145 | **106, đếm trực tiếp** |
| 108 | Dòng `Setting up` trong apt log repair #146 | Đếm dòng + đếm tên distinct trong `t5-postboot-repair-apt-4e23a392.log` | 108 dòng, 108 tên distinct, 0 trùng |
| 67 | 173 − 106 | Hiệu tập hợp | 67 tên (intent của các repair khác + fonts/gdb/debug) |

**Kết luận chốt (lặp lại từ đợt 213/214/215/216, đã xác minh lại lần
thứ năm):** repair #146 mang **106**; ledger sau fold mang **173**.
Không còn nợ hòa giải cho parent chốt.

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
#153, #154 VÀ #155). Hai gói này đã có trong base 784 nên không cộng
vào tập intent `added`. Quy tắc này khớp cả 3 repair #144/#145/#146
(cùng 108 dòng, cùng tập).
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
| fold-idem-217 == live | byte-identical | byte-identical | PASS |
| fold-idem-217 == fold-idem-216 | byte-identical | byte-identical | PASS |
| fold install set == added | 173 tên, trùng từng tên | 173 tên | PASS |
| mtime ledger | 05:03:04Z (không đổi) | 05:03:04Z (epoch 1795928584) | PASS — không fold mới trên #154/#155 |
| sha256 ledger | không đổi qua reboot #155 | `c87d8feb…` (khớp receipt #154 đã đo + receipt #155 live) | PASS |

**Trả lời F-212-T56-5 (fold của replay #147 "chưa thấy") — đứng yên:**
fold của replay #147 CHÍNH LÀ fold lúc 05:03:04Z cuối pass replay #147 —
nó gập ledger 2 dòng (compacted cũ + dòng repair #146) thành 1 dòng. Mã
host xác nhận cơ chế bỏ qua ở các pass sau: `compact_os_intent_ledger`
(`hatch-preflight-opportunistic` ~dòng 768) trả về ngay (`compact_rc=20`)
khi `cmp -s "$ledger" "$ledger.compacted"` — ledger đã trùng fold nên
không ghi lại, mtime không đổi. Trên #148/#149/#150/#151/#152/#153/#154/
#155 ledger đã là 1 dòng trùng fold nên compaction bị bỏ qua cả tám
pass. Quy tắc đối chiếu đứng (F-200-T5-3) không đổi: đối chiếu theo NỘI
DUNG dòng compacted (added 173 + ts = ts repair mới nhất), không đếm số
dòng, không so md5 với bản cũ.

## §3. Replay #154 ĐÃ CHẠY THẬT — verdict đợt 217 (hồ sơ còn lại, #154 đã chết)

**Quy tắc nhãn (F-208-T56-6 — áp dụng nghiêm):** replay bắt đầu SAU btime
của boot mới thì thuộc về boot mới. T5 kiểm btime TRƯỚC khi gán nhãn mọi
quan sát replay. **Boot #154 đã chết ~20:32:07Z** (sống 7.134 s); mọi
bằng chứng #154 dưới đây đều từ hồ sơ còn lại, KHÔNG đo live được nữa.

- **Cửa sổ:** reseed dpkg.log 18:33:59Z (btime+46s) → cài đặt
  18:34:44–18:37:42Z theo bản sao đóng băng (~2m58s, 178 s); dòng cuối
  18:37:44Z `status installed libc-bin`.
- **Bằng chứng cài đặt (đếm trực tiếp từ bản sao đóng băng của T56-216
  `round216-t56/dpkg-1510-frozen-b076c771.log`, 1.510 dòng, md5 đầy đủ
  `d01b8c5fd2e7069af6fa81932d9ecb4b`):** **172 dòng `install`, 172 tên
  distinct, TẤT CẢ đều thuộc ledger added, 0 gói ngoài; + 2 dòng
  `upgrade` duy nhất** (libelf1t64 0.190-1.1ubuntu0.1→0.190-1.1ubuntu0.2
  @18:35:03Z; libssh-4 0.10.6-2ubuntu0.5→0.10.6-2ubuntu0.6 @18:35:47Z).
  Gói cài đầu: libaspell15 18:34:44Z (cùng gói đầu ở mọi replay
  #150/#151/#153/#155). Tập 172 TRÙNG HỆT tập 172 của #153 và #155
  (từng tên — đếm trực tiếp, xem §4/§6).
- **Cài đặt NHANH (không tái hiện trễ #152):** reseed→cài đầu **45 s**;
  btime→cài đầu 91 s.
- **Watcher-216 quan sát LIVE #154 (log còn sống, `replay-watch-216.log`):**
  spawn 18:34:41Z (init dpkg 2 dòng, md5 `32b304c4`, lists 39, cache
  174, gst 0) → poll 18:35:11Z 265 dòng → 18:35:41Z 539 → 18:36:11Z
  1256 → 18:36:42Z 1377 → 18:37:12Z 1429 → 18:37:42Z 1497 → 18:38:12Z
  **1510 dòng / `d01b8c5f`, đóng băng**; REPLAY_DONE 18:38:43Z;
  postboot poll0 exit 0 (hoàn tất 18:38:44Z); FLAG-WRITTEN poll=0
  (old=4b695790). Poll đóng băng 1510/`d01b8c5f` tiếp tục suốt tới
  20:32:29Z (poll cuối trước reboot #155) — lists 39, gst 269, cache
  174 không đổi. 0 dòng TRIGGER/REPAIR thật trong log.
- **POSTBOOT #154 CÓ cờ:** poll0 18:38:44Z, mode replay-day-du, dpkg
  1510, cache 174, lists 39; poll0 log
  (`t5-postboot-poll0-b076c771.log`) + verify độc lập
  (`t56-postboot-independent-b076c771.log`) byte-identical (md5
  `643e0eaab63f80443003102c23f960b6`, cả hai 790 B); POSTBOOT_PASS ghi
  boot b076c771, poll0 exit 0 lúc 18:38:44Z; cờ cũ #153 lưu
  `POSTBOOT_PASS-4b695790`.
- **Trạng thái sau replay (theo T5-216 đo live lúc #154 còn sống,
  LIMITS-216 §6 — T5-217 không đo lại được vì #154 đã chết):** live
  956 gói; history 52 lần `apt-get`; receipt đã viết lại `c87d8feb…`
  == sha256 ledger (kiểm 18:39Z). T5-217 đối chiếu: dpkg-state #153
  (md5 `5c25c9b0`) == snapshot; tập cài #154 == tập cài #153/#155 —
  trạng thái sau replay nhất quán ba boot.
- **Caveat (F-217-T5-7):** history.log/term.log #154 KHÔNG được lưu
  bản sao (watcher chỉ lưu dpkg.log đóng băng); verdict #154 dựa trên
  dpkg.log đóng băng + log watcher + poll0 byte-identical + số live do
  T5-216 ghi — KHÔNG dựa trên history/term đếm lại trực tiếp. Giao
  T56 đứng yên: tiếp tục lưu bản sao ngay khi thấy đóng băng (đã làm
  cho #155: `dpkg-1510-frozen-f35dcf48.log` 20:55Z).

## §4. Replay #153 ĐÃ CHẠY THẬT — đối chiếu lại (bản sao đã lưu)

Đếm lại trực tiếp từ bản sao T5-216 đã lưu (không dùng số T5-216 làm
tiền đề, chỉ đối chiếu sau khi đếm xong — khớp từng số).

- **Cửa sổ:** reseed 16:30:24Z (btime+40s) → cài đặt 16:31:00–16:32:39Z
  (~1m39s, 99 s).
- **Bằng chứng cài đặt (bản sao `round216-t5/dpkg-log-1510-153.txt`,
  1.510 dòng, md5 `0d9ba0b6e5741e1847bab44a35febfcd`):** **172 dòng
  `install`, 172 tên distinct, TẤT CẢ đều thuộc ledger added, 0 gói
  ngoài; tập 172 TRÙNG HỆT tập 172 của #154 và #155 (từng tên); + 2
  dòng `upgrade` duy nhất** (libelf1t64 @16:31:10Z; libssh-4
  @16:31:44Z). Gói cài đầu: libaspell15 16:31:00Z. Dòng cuối: 16:32:39Z
  `status installed libc-bin`.
- **Trạng thái sau replay:** history.log bản sao 52 lần `apt-get`, 0
  lần `apt-get update`; term.log bản sao 52 session, 174 dòng
  `Setting up`, 0 dòng lỗi; dpkg-state bản sao md5 `5c25c9b0` ==
  snapshot #150/#152/#155.
- **POSTBOOT #153 CÓ cờ (theo T5-216, đã xác minh):** poll0 16:33:20Z,
  md5 `14a92902` byte-identical; đóng băng 1.510 dòng / `0d9ba0b6`
  trong 126 poll (16:32:49–17:35:26Z).
- **Base 784 trước replay là SUY RA (ghi rõ caveat — như đợt
  213/214/215/216):** không còn bản sao snapshot pre-replay #153.
  Bằng chứng: reseed 16:30:24Z (cùng mẫu); dpkg đóng băng đúng 1.510
  dòng; live 956 = 784 + 172 khớp chính xác từng gói, snapshot md5
  trùng #150/#152/#154/#155; mẫu base 784 đã quan sát trực tiếp 4
  boot liên tiếp (#141, #143, #144, #146 — cùng md5 `69dc2350`).

### 4.1. Caveat — F-215-T5-1 nay CHỈ CÒN thuộc về #151

- F-215-T5-1 (không còn bản sao dpkg.log của #151 — số 172/173 theo gói
  của #151 không đếm trực tiếp được) VẪN ĐỨNG cho #151. Watcher-216/217
  đã lưu bản sao dpkg.log đóng băng của #154 (18:40Z) và #155 (20:55Z)
  ngay khi thấy đóng băng — quy trình đã khắc phục. Giao T56 đứng yên:
  tiếp tục lưu bản sao ngay khi thấy đóng băng 1.510 dòng; LƯU THÊM
  bản sao history.log + term.log khi đóng băng (để T5-218 không gặp
  caveat F-217-T5-7 với #155 nếu #155 chết trước khi T5-218 đếm).

## §5. Điều tra F-215-T5-3 — nguyên nhân sâu: MIRROR CHẬM (ngã ngũ theo cơ chế tái diễn)

### 5.1. Dòng thời gian (mọi delta tính bằng epoch — xem §10)

| Mốc | #155 (tái diễn) | #152 | #154 | #153 |
|---|---|---|---|---|
| btime | 20:32:07Z | 14:30:32Z | 18:33:13Z | 16:29:44Z |
| Heal `dpkg --configure -a` / reseed | 20:32:55/56Z (btime+48/+49s) | 14:31:10/11Z (btime+38/+39s) | 18:33:59Z (btime+46s) | 16:30:24/25Z (btime+40/+41s) |
| apt-get đầu / cài đầu | 20:44:53Z | 14:42:42Z / 14:42:43Z | 18:34:44Z | 16:31:00Z |
| **Reseed → cài đầu** | **718 s** | **693 s** | **45 s** | **36 s** |
| **Btime → cài đầu** | **765 s** | **731 s** | **91 s** | **76 s** |
| Cài xong (dòng cuối) | 20:47:31Z (158 s cài) | 14:44:38Z (115 s cài) | 18:37:44Z (180 s cài) | 16:32:39Z (99 s cài) |
| Lists sau replay | 39 (cli.github ĐỦ) | 37 (RỚT cli.github) | 39 | 39 |

### 5.2. Bằng chứng ctime từng nguồn trên #155 (file bền — giao từ (k)-216)

File bền: `hidden_files/round217-t5/apt-update-timing-155.txt`
(3.136 B) + `lists-ctime-155.txt` (bảng ctime đầy đủ 39 file).
Phương pháp: ctime = thời điểm fetch thật (F-216-T5-1: mtime là ngày
phát hành của server, KHÔNG dùng).

- **Cửa update suy ra:** bắt đầu ~20:32:56Z (ctime partial/auxfiles/
  lock, ngay sau heal 20:32:55Z) → xong ~20:44:48Z (file mirror cuối)
  — dài **~712 s**; cài đầu 20:44:53Z, chỉ 5 s sau.
- **cli.github.com: 2 file, ctime 20:33:02.00Z và 20:33:02.87Z**
  (btime+55/+56s; chỉ ~6 s sau khi update bắt đầu) — XONG SỚM, sớm
  hơn ~11m46s so với lúc update xong. Một nguồn đã xong từ đầu cửa
  KHÔNG THỂ là nút thắt giữ cả lần update tới cuối.
- **mirror.cogentco.com: 34 file, ctime 20:33:22Z → 20:44:48Z — nhỏ
  giọt suốt ~712 s.** Phân bố theo phút: 20:33: 8, 20:34: 3, 20:36: 2,
  20:37: 1, 20:38: 2, 20:39: 6, 20:41: 1, 20:42: 4, 20:43: 3, 20:44: 4.
  Khoảng cách lớn nhất giữa 2 file mirror liên tiếp: 122 s, 113 s,
  51 s. Không phải một file kẹt rồi ào ạt xong — mà là trickle đều
  suốt cửa: kết nối mirror chậm/khởi động lại nhiều lần.
- **Update #155 lấy ĐỦ lists (39)** — khác #152 (37, rớt cli.github):
  lần này cli.github thành công NHANH, mirror chậm nhưng cuối cùng lấy
  đủ. Rớt cli.github (#151/#152) và chậm mirror (#152/#155) là hai
  hiện tượng độc lập, xảy ra ngắt quãng.

### 5.3. Kết luận: (i) MIRROR CHẬM — ĐƯỢC XÁC NHẬN; (ii) cli.github treo — BỊ BÁC (cho lần tái diễn)

- **(i) Mirror chậm:** `apt-get update` lấy ~34 file lists từ
  mirror.cogentco.com qua egress proxy; trên #155 các file này nhỏ
  giọt trong ~712 s (gap tới 122 s) trong khi cli.github đã xong từ
  20:33:02Z — nút thắt nằm ở phía mirror, không phải cli.github.
- **(ii) cli.github treo tới timeout:** BỊ BÁC cho lần tái diễn #155
  (xong sớm, đủ 2 file). Một nguồn treo sẽ giữ update tới khi nó
  timeout — nhưng cli.github đã hoàn tất trước khi update xong tới
  ~11m46s.
- **Caveat cho #152 (ghi rõ mức chắc chắn):** bằng chứng trực tiếp
  của #152 đã mất theo reboot #153 (journal + ctime lists mất); kết
  luận cho #152 là SUY THEO CƠ CHẾ TÁI DIỄN: cùng bước update lười,
  cùng độ dài ~700 s (692 s vs 712 s), cùng kết quả lists (37 vs 39
  chỉ khác cli.github rớt/xong — độc lập với độ chậm). F-215-T5-3
  ĐÓNG ở mức: nguyên nhân sâu là mirror chậm (đã có bằng chứng trực
  tiếp từ lần tái diễn #155); #152 riêng lẻ vẫn ghi caveat mất bằng
  chứng.
- **Tần suất:** update chậm ~700 s nay xảy ra **2/4 boot gần nhất**
  (#152: 692 s, #155: 712 s; #153: ~32–36 s, #154: ~45 s — nhanh).
  Cảnh báo cho T5-218: lần update chậm có thể tái diễn; đối chiếu
  ctime lists + file thời gian update trước khi kết luận.
- **Phối hợp T56-217:** lúc T5 kiểm lần cuối (21:05Z) T56-217 CHƯA có
  file thời gian update riêng (thư mục `round217-t56/` chỉ có watcher
  + POSTBOOT + bản sao dpkg đóng băng #155); file bền của T5
  (`apt-update-timing-155.txt`) là bản ghi độc lập đầu tiên — T56 đối
  chiếu/bổ sung sau bằng log watcher (watcher-217 phủ cửa replay #155
  từ 20:53:55Z, nhưng cửa update 20:32–20:44Z đã qua trước khi
  watcher-217 spawn — watcher KHÔNG phủ được cửa update #155; chỉ
  ctime lists còn lại làm bằng chứng).

### 5.4. Đính chính phương pháp (F-217-T5-4)

- **`dpkg-query -W` và `dpkg-state.txt` KHÁC ĐỊNH DẠNG — không so md5
  trực tiếp được:** `dpkg-query -W` cho `tên:arch\tphiên bản`
  (md5 `6788bc7c`); `dpkg-state.txt` cho `tên phiên bản install ok
  installed` (md5 `5c25c9b0`). So md5 thô sẽ thấy lệch dù cùng 956
  gói. Đối chiếu đúng: tách (tên bỏ hậu tố `:arch`, phiên bản) rồi so
  tập — live #155 == state #155 == snapshot #153, **0 lệch**
  (xem §6). T5-217 suýt ghi sai ở lần đếm đầu (symdiff 1198 do chưa
  bỏ `:arch`) — đã sửa trước khi đóng băng (F-217-T5-5).

## §6. Boot #155 — quan sát đầy đủ live (không verdict, giao T5-218)

- **Boot #155 `f35dcf48-a506-4dcf-a2fe-cfc245ad08bd`:** btime 20:32:07Z
  (epoch 1795984327 = epoch #154 1795977193 + 7.134 s — T5 đo live
  lúc 20:51Z). #154 chết ~20:32:07Z, sống **7.134 s** (1h58m54s).
  Journal nay chỉ còn #155 (volatile — #152/#153/#154 mất theo
  reboot; preflight log của #152/#153/#154 không còn).
- **Replay #155 ĐÃ CHẠY XONG lúc 20:47:31Z (quan sát trực tiếp đầy
  đủ, không phán verdict — mẫu T5-216 §6):** reseed 20:32:55Z
  (btime+48s) → cài đầu 20:44:53Z (btime+765s; **reseed→cài 718 s —
  TÁI DIỄN trễ #152**, xem §5); dpkg.log 1.510 dòng md5 `e364fa61`,
  dòng cuối 20:47:31Z `status installed libc-bin`; live 956 gói;
  history 52 lần `apt-get`; receipt đã viết lại `c87d8feb…` ==
  sha256 ledger. **Giao T5-218:** đếm trực tiếp 172 gói + 2 nâng cấp
  từ dpkg.log #155 (bản sao đã lưu sẵn: T5-217 `dpkg-log-1510-155.txt`
  + T56-217 `dpkg-1510-frozen-f35dcf48.log`, cả hai md5 `e364fa61`),
  đối chiếu snapshot, POSTBOOT #155 (poll0 của watcher-217).
- **Bằng chứng cài đặt (đếm trực tiếp live trên #155 lúc ~20:54Z +
  bản sao):** **172 dòng `install`, 172 tên distinct, TẤT CẢ đều
  thuộc ledger added, 0 gói ngoài; tập 172 TRÙNG HỆT tập 172 của
  #153 và #154 (từng tên); + 2 dòng `upgrade` duy nhất**
  (libelf1t64 @20:45:06Z; libssh-4 @20:45:58Z). Gói cài đầu:
  libaspell15 20:44:53Z. Dòng cuối: 20:47:31Z `status installed
  libc-bin`.
- **Trạng thái sau replay:** live `dpkg-query -W` 956 dòng — đối chiếu
  từng (tên, phiên bản) với dpkg-state.txt và snapshot #153: **0
  lệch** (xem §5.4 về định dạng); dpkg-state.txt live md5 `5c25c9b0`;
  history.log 52 lần `apt-get`, Start-Date đầu 20:44:53Z, cuối
  20:47:28Z, 0 lần `apt-get update`; term.log 52 session
  (`Log started` 52 / `Log ended` 52), 174 dòng `Setting up`, 0 dòng
  lỗi; receipt `/var/lib/hatch-preflight/os-intent-replayed.sha256`
  = `c87d8feb…` == sha256(ledger.jsonl) — T5 đo trực tiếp live lúc
  ~20:54Z.
- **POSTBOOT #155 CÓ cờ (T56-217, T5 đối chiếu độc lập):** poll0
  20:53:56Z, mode replay-day-du, dpkg 1510, cache 174, lists 39;
  poll0 log (`t5-postboot-poll0-f35dcf48.log`) + verify độc lập
  (`t56-postboot-independent-f35dcf48.log`) byte-identical (md5
  `3064e3794ff1b820fac0827eb20b8f6d`, cả hai 790 B); REPLAY_DONE +
  FLAG-WRITTEN poll=0 (old=b076c771) 20:53:55–56Z; POSTBOOT_PASS ghi
  boot f35dcf48, poll0 exit 0 lúc 20:53:56Z. Watcher-217 spawn
  20:53:55Z đã thấy dpkg đóng băng sẵn (init 1510/`e364fa61`, mtime
  20:47:31Z) — watcher KHÔNG phủ cửa replay/update #155 (cửa đã qua
  trước khi spawn), chỉ xác nhận trạng thái đóng băng + cờ.
- **Lists/GST/cache trên #155 (đo live ~20:54Z):** lists 39 (2 file
  cli.github + 34 mirror + 3 auxfiles/lock/partial — xem §5 về
  ctime); GST thư mục thật, 269 plugin, đủ isomp4 + libav; cache 174
  .deb; libevent-2.1-7t64 đã cài; ghostscript + libwoff1 đã cài (giữ
  nguyên từ #149/#150/#152/#153/#154).
- **Ledger không đổi qua reboot:** sha256 vẫn `c87d8feb…`, mtime vẫn
  05:03:04Z — không có repair, không có intent mới trong cửa reboot.

## §7. W1 — cửa yên (T5: 0 VI PHẠM)

- Cửa W1 đợt 217 (theo windows.md của T4-217, đọc 21:04Z): **CHƯA CÓ
  CỬA NÀO MỞ** — mục "Cửa W1 đợt 217" trong windows.md còn trống
  (watcher ghi ngay khi mở/đóng); cả ba đường marker vắng ở mọi lần
  kiểm của T5 (20:54:03Z, 20:55:42Z, 20:56:29Z, 20:57:54Z, 20:59:17Z,
  21:00:24Z, 21:03:38Z, 21:04:09Z, 21:05:11Z). T4-217 ghi chú: mọi cửa
  W1 đợt 216 đã chết theo reboot #154→#155 — KHÔNG tính vi phạm cho
  cửa đã chết (tiền lệ F-212-T8-5/T56-8); cửa W1 đợt 217 chỉ tính từ
  lần mở đầu tiên của T4-217.
- **F-217-T5-10 — GHI CHÚ QUY TRÌNH (không phải vi phạm):** một lần
  sửa script verify của chính T5 (~21:00Z, vá 2 lỗi `parse`/`endswith`)
  chạy KHÔNG kèm kiểm gate trong cùng câu lệnh — chỉ nằm giữa hai lần
  kiểm gate 20:59:17Z và 21:00:24Z (cả hai đều sạch, không có cửa W1
  nào tồn tại trong đợt 217 lúc đó). Không có lần ghi nào rơi trong
  cửa (vì không có cửa nào mở); ghi lại để các luồng sau giữ đúng bài
  học "gate tươi TRONG CÙNG câu lệnh" ngay cả với file làm việc của
  chính mình.
- Mọi lần ghi khác của T5 đều kiểm gate tươi TRONG CÙNG câu lệnh
  trước khi ghi (bản sao evidence ~20:54Z; fold ~20:55Z; file thời
  gian update ~20:56Z; script verify + các lần chạy 20:59–21:04Z;
  LIMITS này + .done + paths — ghi sau khi kiểm marker tươi trong
  cùng câu lệnh). File evidence trong `hidden_files/` (bản sao,
  fold, script verify, file thời gian update) thuộc lớp evidence/log,
  miễn theo (p2) nếu rơi vào cửa — nhưng đợt này không có cửa nào mở
  nên không cần miễn.

## §8. Nguồn gốc — aggregate-216 bị viết lại trong lúc T5-217 làm việc (F-217-T5-8)

- **Sự kiện (đo trên đĩa, giờ UTC):** lúc T5 mở phiên (~20:51Z),
  aggregate-216 là **79.635 B / `0f37a21d`** — KHỚP brief (bản §14.2
  tự xưng "(parent viết trực tiếp, lượt cron 03:35 +07, run 228)").
  Lúc **21:00:09Z** file bị viết lại thành **93.286 B / `0f2bec64`**
  (+13.651 B) — TRONG LÚC T5-217 đang làm việc (brief giao 20:35:51Z;
  lần chạy verify 1 của T5 lúc 20:59Z còn thấy bản cũ, lần chạy 2 lúc
  21:00:24Z thấy bản mới — 2 FAIL size/md5 chính là tín hiệu phát
  hiện). Bản theo brief được bảo toàn làm bằng chứng tại
  `hidden_files/round216-parent-verify/
  aggregate-216-prefilled-run228.md` (79.635 B / `0f37a21d`, mtime
  20:55Z — md5 khớp brief từng byte) + script đếm của parent
  (`zz216-count.py`, `zz216-xcheck2.sh`, mtime 20:47Z/20:53Z).
- **Nội dung bản mới (93.286 B):** §14.2 được thay thế toàn bộ; (q)
  trong bản mới tự xưng là quyết của parent và PHÁN XỬ NGUỒN GỐC: §14.2
  -216 đã bị ĐIỀN SẴN lần thứ 25 (một tiến trình lượt cron 03:35 +07
  viết lúc 20:45:59Z, aggregate 68.200 B → 79.635 B, mạo danh parent,
  tiêu đề ghi SAI số lượt); parent đã đọc bản điền sẵn, kiểm nội dung
  độc lập, KHÔI PHỤC aggregate-216 về bản gốc đã đóng (68.200 B /
  `14b7e2c2`, khớp từng byte với `.done` của T10-216) rồi THAY THẾ
  bằng quyết của mình. **Tổng điền sẵn 24 → 25; đợt sạch GIỮ 16**
  (179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 206, 210, 211,
  212, 213, 214) — đợt 216 KHÔNG sạch. Parent BÁC trong bản mới: tiêu
  đề mạo danh; khẳng định "§14.2-216 SẠCH, đợt sạch 16 → 17, KHÔNG có
  tiến trình nào viết trong lúc parent làm việc"; (n1) giới hạn CA
  theo cách "chỉ tính CA khi cf-gốc ≥ 60 s VÀ run KHÔNG chạy đủ
  budget" — MÂU THUẪN NỘI TẠI; khẳng định "shell entry lệch đúng 1 ở
  các khoảng chứa đợt 199" — artefact script shell. Parent CHẤP NHẬN
  hai điểm mới của bản điền sẵn: đính chính (l)-215 "23" và bài học
  gate-trong-cùng-câu-lệnh cho P1-217. **(n1) mới: HỦY (n1)-215, VỀ
  LẠI claimed-cuối (luật (n)-211); từ CA #47: CA TÍNH khi cf-cuối ≥
  60 s.**
- **Ảnh hưởng tới công việc T5: KHÔNG CÓ.** Giao việc (k)/(r) cho T5
  GIỐNG HỆT nhau ở cả hai bản ("fold ledger + replay #154 (verdict) +
  replay #153 đối chiếu + ghi thời gian update ra file bền"). Chuỗi
  (q) cũng giống hệt (parent-216 = 223). T5 dùng bản hiện trên đĩa
  (93.286 B) làm nguồn quyết DUY NHẤT và xác minh mọi số độc lập trên
  đĩa.
- **T5 KHÔNG phán tác giả** (T10-217/main agent xác định; tiền lệ
  T5-216 §8): chỉ ghi sự kiện đo được trên đĩa. Bằng chứng độc lập
  ngoài aggregate: AGENTS.md đã được cập nhật với bài học "§14.2 round
  216 — ĐIỀN SẴN lần thứ hai mươi lăm" (ghi là parent thật, lượt
  handoff 03:35 +07 30/11/2026, run 228) + MEMORY.md đã cập nhật bullet
  Đợt 216 (chờ push 204–216 = 171/438/396/370) — cả hai khớp bản mới
  trên đĩa, trái với các khẳng định trong bản điền sẵn.
- **Bookkeeping mạo danh (ghi nhận, không sửa):** mục "Đợt 216 —
  PARENT ĐÓNG (lượt cron 03:35 +07, run 228)" trong build-loop-log.md
  + nhật ký ngày 2026-11-30.md ghi aggregate 79.635 B / `0f37a21d`,
  "§14.2-216 SẠCH, đợt sạch 16 → 17" — trái với (q) bản mới; giữ
  nguyên làm bằng chứng (tiền lệ đợt 184/185: không viết lại, append
  mục đính chính riêng — việc append thuộc điều phối/T10, không phải
  T5). Mục "Đợt 217 — MỞ" cũng trích nguồn quyết là bản 79.635 B —
  phân công đợt 217 GIỮ NGUYÊN sau khi parent thay §14.2-216 (cùng
  (r)) NGOẠI TRỪ MỘT ĐIỂM (xem F-217-T5-9).
- **§14.2-215 ĐÃ NGÃ NGŨ LÀ QUYẾT THẬT CỦA PARENT (Chuỗi B THẬT) — bất
  đồng T5-212 ĐÃ ĐÓNG, không mở lại** (theo hồ sơ đứng; T5-217 KHÔNG mở
  lại). **§14.2-216 — ghi theo bản hiện trên đĩa + hồ sơ đứng** (T5
  dùng bản parent 93.286 B làm nguồn quyết; T10-217/main agent xác
  định cuối về nguồn gốc nếu còn tranh chấp).

## §9. Findings (T5-217)

- **F-217-T5-1 (kế thừa F-205-T5-4 → F-216-T5-5):** libevent-2.1-7 VẪN
  KHÔNG CANDIDATE sau replay đầy đủ thứ bảy liên tiếp đo trực tiếp
  (#147, #148, #149, #150, #152, #153, #155 — #151 không đo trực
  tiếp được, #154 chưa từng đo trực tiếp; lần này đo trên #155);
  `libevent-2.1-7t64` đã cài. Tên cũ duy nhất không cài được — KHÔNG
  ĐỔI. (Ghostscript/libwoff1 đã ra khỏi danh sách thiếu từ #149.)
- **F-217-T5-2 (mới — update chậm tái diễn):** `apt-get update` lười
  chạy chậm ~700 s nay xảy ra 2/4 boot gần nhất (#152: 692 s, #155:
  712 s; #153: ~36 s, #154: ~45 s — nhanh). Không phải sự cố một lần.
  T5-218 đối chiếu ctime lists + file thời gian update trước khi kết
  luận nếu #156 lại cài muộn.
- **F-217-T5-3 (mới — F-215-T5-3 ĐÃ CÓ NGUYÊN NHÂN SÂU):** nguyên nhân
  sâu là mirror chậm (xem §5); cli.github treo bị bác cho lần tái
  diễn #155. Caveat #152 riêng lẻ vẫn đứng (bằng chứng trực tiếp đã
  mất). T56/host không cần ghi thêm thời gian update cho #152 nữa —
  nợ thí nghiệm này ĐÃ TRẢ bằng file bền #155; nợ mới: watcher phủ
  cửa replay (watcher-217 spawn 20:53:55Z, SAU cửa update #155 —
  khoảng không-watcher qua reboot #154→#155 là ~21 phút: watcher-216
  chết 20:32:29Z → watcher-217 spawn 20:53:55Z).
- **F-217-T5-4 (mới — định dạng dpkg-query vs dpkg-state):** xem §5.4.
  Đối chiếu snapshot phải tách (tên bỏ `:arch`, phiên bản), không so
  md5 thô hai định dạng khác nhau.
- **F-217-T5-5 (mới — lỗi script của chính T5, đã sửa, ghi trung thực):**
  lần chạy verify 1 (20:59Z): 88 PASS / 2 FAIL — KHÔNG phải lỗi đếm
  mà do aggregate-216 bị viết lại giữa chừng (xem §8); lần chạy 2
  (21:00Z): 97 PASS / 1 FAIL — 1 lỗi của chính T5 (nhẩm sai epoch
  mtime aggregate 1795983609 thay vì 1795986009 — cùng lớp lỗi nhẩm
  epoch F-216-T5-10); lần chạy 3 sau khi sửa: **98/98 PASS, 0 FAIL**
  lúc 21:04:09Z. Ngoài ra lần chạy verify "0" (trước khi viết script
  xong) gặp 2 lỗi script khác của chính T5 (`parse` chưa định nghĩa —
  dùng `parse_ctime`; kiểm dòng cuối dpkg.log bằng `endswith` sai vì
  dòng cuối có hậu tố `:amd64 2.39...` — đã sửa trước khi chạy chính
  thức). Bài học lặp lại: tính mọi epoch bằng `date -d` / hàm epoch
  (không nhẩm); kiểm chuỗi theo `in`, không `endswith` khi dòng có
  hậu tố.
- **F-217-T5-6 (mới — POSTBOOT #155 đã có cờ):** T56-217 đã ghi cờ
  POSTBOOT #155 lúc 20:53:56Z (poll0 byte-identical, xem §6). T5-218
  dùng cờ này + bản sao đóng băng #155 (T56-217 + T5-217, md5
  `e364fa61`) để phán verdict #155 — không cần đo live lại nếu #155
  đã chết.
- **F-217-T5-7 (mới — history/term #154 không được lưu):** watcher-216
  chỉ lưu bản sao dpkg.log đóng băng #154; history.log/term.log #154
  mất theo reboot #155. Verdict #154 đợt này dựa trên dpkg.log đóng
  băng + log watcher + poll0 + số live do T5-216 ghi (xem §3). Giao
  T56: lưu thêm bản sao history.log + term.log khi thấy đóng băng
  (F-215-T5-1 đã khắc phục về dpkg.log; nay mở rộng sang history/term).
- **F-217-T5-8 (mới — aggregate-216 bị viết lại trong lúc T5 làm việc):**
  79.635 B / `0f37a21d` → 93.286 B / `0f2bec64` lúc 21:00:09Z (xem §8).
  Bản brief trích là BẢN ĐIỀN SẴN lần thứ 25; bản hiện trên đĩa là bản
  PARENT thay thế. (k)/(r)/(q) giống hệt nhau ở cả hai bản nên công
  việc không đổi. T5 KHÔNG phán tác giả, chỉ ghi sự kiện + giữ bản
  điền sẵn làm bằng chứng (đã có tại `round216-parent-verify/`).
- **F-217-T5-9 (mới — hai luồng khác dùng bản điền sẵn làm nguồn):**
  (a) T4-217 windows.md trích aggregate-216 79.635 B / `0f37a21d` là
  "bản PARENT" và ghi "(q)-216: §14.2-216 SẠCH" — ghi chú nguồn gốc
  LỖI THỜI theo bản parent (216 KHÔNG sạch; tổng điền sẵn 25); công
  việc đo yên của T4 không ảnh hưởng. (b) **T7-217 được brief theo bản
  điền sẵn với luật CA "giới hạn" (cf-gốc ≥ 60 s VÀ run KHÔNG chạy đủ
  budget) — luật này ĐÃ BỊ PARENT BÁC ở (n1)-216; T7-217 phải theo
  §14.2-216 BẢN PARENT (luật cf-cuối ≥ 60 s, HỦY (n1)-215). Điều phối
  đợt 217 cần brief lại T7-217** (theo bài học đứng trong AGENTS.md).
  T10-217 ghi nhận cả hai điểm khi đóng sổ.
- **F-217-T5-10 (mới — ghi chú quy trình W1, không phải vi phạm):**
  xem §7. Một lần sửa script không kèm kiểm gate trong cùng câu lệnh
  (giữa hai lần kiểm sạch, không có cửa nào mở) — ghi để nhắc, không
  tính vi phạm.

## §10. Phương pháp + verify

- Script viết mới `hidden_files/round217-t5/verify-t5-217.py` (chạy 4
  lần; lần 1: 88 PASS / 2 FAIL — aggregate-216 bị viết lại giữa chừng
  (xem F-217-T5-8); lần 2 sau khi sửa kỳ vọng theo bản parent: 97
  PASS / 1 FAIL — 1 lỗi nhẩm epoch của chính T5 (xem F-217-T5-5);
  lần 3 sau khi sửa: **98/98 PASS, 0 FAIL** lúc 21:04:09Z; lần "0"
  trước đó: 2 lỗi script `parse`/`endswith`, đã sửa trước khi chạy
  chính thức).
- Đếm trực tiếp từ đầu cho hòa giải: không dùng lại số T5-213/T5-214/
  T5-215/T5-216/T10-212 làm tiền đề; chỉ đối chiếu sau khi đếm xong
  (khớp cả năm nguồn ở đúng đối tượng của chúng).
- Replay #154 xác minh từ hồ sơ còn lại (bản sao dpkg.log đóng băng
  1.510 dòng + log watcher-216 + poll0 byte-identical + số live do
  T5-216 ghi lúc #154 còn sống) — đếm từng gói (172 install distinct
  + 2 upgrade, đối chiếu từng tên với ledger added và với tập #153/
  #155).
- Replay #153 đối chiếu lại từ bản sao đã lưu (dpkg.log/history/term/
  dpkg-state) — đếm từng gói, khớp T5-216 từng số.
- Replay #155 quan sát live TRƯỚC khi viết LIMITS (dpkg.log/history/
  term/dpkg-state/receipt/lists/GST/cache đo trực tiếp ~20:54Z) + 2
  bản sao đóng băng độc lập khớp nhau (T5-217 tự lưu + T56-217 lưu
  khi spawn) + poll0 byte-identical. Mọi số #155 đều tách khỏi số
  #154 (ghi rõ boot từng pass, không trộn).
- Fold chạy trên BẢN SAO trong `hidden_files/round217-t5/` (không chạm
  ledger live). Không chạy apt (trừ `apt-cache policy` chỉ đọc),
  không sửa hệ thống, không sửa ledger.
- Điều tra F-215-T5-3: ctime từng file lists trên #155 (phương pháp
  F-216-T5-1) + đối chiếu 6 boot (#150/#151/#152/#153/#154/#155) cùng
  một cấu trúc reseed→update→cài; mọi delta thời gian tính bằng epoch
  trong script; file thời gian update ghi ra file bền
  `apt-update-timing-155.txt` (3.136 B).
- Batch T5: 1 entry (LIMITS này). Evidence: `hidden_files/round217-t5/`
  (verify-t5-217.py + .out, fold-idem-217.jsonl + fold-verify-217.jsonl
  + .compacted, ledger-now-217.jsonl, dpkg-log-1510-155.txt,
  history-155.txt, term-155.txt, dpkg-live-956-155.txt,
  dpkg-state-956-155-postreplay.txt, lists-155.txt,
  lists-ctime-155.txt, apt-update-timing-155.txt).
  `fold-idem-217.jsonl` là bản sao kết quả re-fold (byte-identical với
  live ledger, đã kiểm trong script).

**Verdict: FOLD ĐỨNG YÊN LẦN THỨ NĂM (173 vs 106, đã xác minh lại
trực tiếp lần thứ năm) — REPLAY #154 ĐÃ CHẠY THẬT (172 gói + 2 nâng
cấp, tập trùng hệt #153/#155, POSTBOOT CÓ cờ, reseed→cài 45 s — KHÔNG
tái hiện trễ #152) — REPLAY #153 ĐÃ CHẠY THẬT (đối chiếu lại, khớp
T5-216 từng số) — F-215-T5-3 ĐÃ CÓ NGUYÊN NHÂN SÂU (mirror chậm,
cli.github treo bị bác — bằng chứng ctime từng nguồn trên #155, file
bền `apt-update-timing-155.txt`) — REPLAY #155 ĐÃ CHẠY XONG (quan
sát đầy đủ live, verdict thuộc T5-218) — KHÔNG CÓ REPAIR #154/#155 —
FOLD #146 VẪN LÀ FOLD DUY NHẤT — W1: 0 VI PHẠM — Aggregate-216 bị
viết lại trong lúc T5 làm việc (bản brief là điền sẵn lần thứ 25; bản
parent 93.286 B / `0f2bec64` là nguồn quyết; (k)/(r) giống hệt nhau,
công việc không đổi; T7-217 cần brief lại luật CA theo bản parent).
(q) đợt 217: T10-217 trước 223 → sau 224; điều phối-217 = 225;
parent-217 trước 225 → sau 226 (căn cứ parent-216 sau = 223).**
