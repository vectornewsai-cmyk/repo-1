# PHASE 9 — ROUND 220 — T5: FOLD LEDGER (LẦN 8) + VERDICT REPLAY #161 (REPAIR) + SỐ THỨ TỰ REPAIR #158 + QUAN SÁT REPLAY #162 — LIMITS

**Đợt:** 220. **Luồng:** T5 — sổ fold + verdict replay #161 + xác định số thứ
tự toàn cục sự kiện repair #158 (F-219-T5-9) + theo dõi replay #161 + quan
sát live replay #162 (giao từ §14.2-219 (r)/(k) bản parent + brief điều phối
đợt 220). **Trạng thái:** ĐÃ ĐÓNG.
**Kết luận: FOLD ĐỨNG LẦN THỨ TÁM (tập 173 KHÔNG ĐỔI; re-fold
byte-identical; ts đổi 1796009043 → 1796031077 do sự kiện repair trên
#161 được gập vào trên #162 — xem §2). — REPLAY #161: REPAIR ĐÃ CHẠY,
KHÔNG PHẢI REPLAY ĐẦY ĐỦ (early-repair (h) 09:29:01Z, verify form-B FAIL
như thiết kế, --repair cài 106 gói mới + 2 nâng cấp, tập trùng hệt repair
#146/#158, poll1 PASS 09:31:18Z, md5 `1877b508` byte-identical, dpkg đóng
băng 777 dòng tới khi #161 chết; KHÔNG có replay đầy đủ nào trên #161 —
xem §3). — SỐ THỨ TỰ TOÀN CỤC SỰ KIỆN REPAIR #158 ĐÃ XÁC ĐỊNH: LÀ #158
(quy ước = số boot chạy repair — 6 mốc độc lập #143/#144/#145/#146/#158/
#161 đều khớp; F-219-T5-9 ĐÓNG — xem §4). — REPLAY #162 ĐÃ CHẠY XONG
(quan sát live đầy đủ: 172 gói + 2 nâng cấp, tập trùng hệt #153–#157/#160,
live 956 = snapshot 0 lệch, history/term sạch 52/52/174/0 lỗi, POSTBOOT CÓ
cờ poll0 11:39:24Z byte-identical md5 `b44a442e`, receipt `106bbd09…` ==
sha256 ledger mới; verdict chính thức thuộc T5-221 theo (r)-220 — xem §5).
— RESEED #162 VỀ 42 s (F-219-T5-3 không tái diễn); LISTS #162 VỀ 39
(F-219-T5-4 là nhiễu một lần); CÀI #162 CHẬM 212 s (chậm nhất từ trước,
chưa giải thích — xem §6). — W1: 0 VI PHẠM (xem §7). — libevent-2.1-7 VẪN
KHÔNG CANDIDATE (lần thứ 10 đo trực tiếp).**
**Đóng T5:** ~11:45Z 30/11/2026 (verify 160/160 PASS lúc 11:44:04Z —
script viết mới `hidden_files/round220-t5/verify-t5-220.py`).

**Nguồn quyết DUY NHẤT:** aggregate-219 `docs/PHASE9_ROUND219_LIMITS.md`
**bản PARENT: 71.967 B, md5 `adb1513b` (mtime 11:31:51Z 30/11)** — kiểm
lúc mở đợt 11:38Z, kiểm lại 11:44:04Z (verify) — ỔN ĐỊNH suốt lượt, không
bị viết lại trong lúc T5-220 làm việc. KHÔNG dùng bản §14.2 BỊ ĐIỀN SẴN
(69.943 B / `fec180f8`). **Lưu ý nguồn gốc (chỉ ghi cờ, không phán tác
giả):** (r)-219 ghi "yên #88 trên #161" — LỖI THỜI về boot (viết trước
reboot #161→#162 lúc 11:13:07Z): đợt này mở **lượt cron 18:35 +07
30/11, run 233, trên boot #162** (btime 11:13:07Z, boot_id
`7af21eea-430c-4aeb-af2e-00b91294e02e`); boot #161 CHẾT ~11:13:07Z, sống
7.162 s. T4-220 đã ghi đính chính này trong windows.md lúc 11:38Z (xem
§8). **(e)-219 đã chấp nhận verdict follow-up của T5-218 làm verdict
CHÍNH THỨC cho replay #157 — CHẠY THẬT** — nên T5-220 KHÔNG verdict lại
#157 (chỉ ghi nhận).
**Nguồn đọc:** `docs/PHASE9_ROUND219_T5_LIMITS.md` (T5-219: hòa giải 173
vs 106 lần 7, verdict #158/#159/#160, F-219-T5-9); `hidden_files/
round220-t5/` (bản sao dpkg/history/term/lists + ctime + file thời gian
update #162 + script verify viết mới + fold); `hidden_files/round219-t56/`
(watcher-219, replay-watch-219.log, bản sao dpkg đóng băng #161 (777),
poll1 #161, marker `repaired-c40214ca`); `hidden_files/round220-t56/`
(watcher-220, replay-watch-220.log, bản sao dpkg đóng băng #162 (1.510),
poll0 #162, POSTBOOT_PASS-c40214ca đã archive); `hidden_files/round218-t56/`
(watcher-218, dpkg đóng băng #158 (777), apt log repair #158);
`hidden_files/round211-t56/` (apt log repair #146) + `round210-t5/` (ledger
2 dòng repair #144); `docs/PHASE9_ROUND210_T5_LIMITS.md`,
`PHASE9_ROUND211_T5_LIMITS.md`, `PHASE9_ROUND212_T5_LIMITS.md` (chuỗi
đánh số repair #143→#146); `hidden_files/round220-t4/windows.md` (cửa W1
đợt 220); ledger + snapshot + dpkg.log + history.log + term.log +
journalctl trực tiếp trên đĩa; mã host `/opt/hatch/runtime-cell/
os-intent-ledger.py` (`fold`) + `/opt/hatch/runtime-cell/
hatch-preflight-opportunistic` (`compact_os_intent_ledger`, replay,
receipt).
**Hạn cờ:** ~14:00Z 30/11/2026. **Hạn cứng:** 14:35:51Z (lượt cron
18:35:51 +07 30/11, run 233).
**Kiểm tra CHỈ ĐỌC** — không chạy apt (trừ `apt-cache policy` chỉ
đọc — thực tế không cần chạy), không sửa hệ thống, không sửa ledger,
không chạy workload nặng trong W1 của T4 (chỉ đọc + `dpkg-query -W`
+ fold trên bản sao + đếm file apt log). **W1: 0 VI PHẠM (xem §7):**
kiểm gate TRONG CÙNG câu lệnh trước mọi lần ghi; cờ DECODE-MEASURING
CÓ lúc T5 verify (11:44:04Z) — T5 chỉ làm việc nhẹ trong lúc cờ có
(đọc + `dpkg-query` + fold trên bản sao), không chạy việc nặng nào.
**KHÔNG nhận được "THÔNG BÁO KHẨN TỪ PARENT" nào gửi trực tiếp cho T5
trong đợt 220** (không có subagent.send nào ngoài brief giao việc).

## §1. Kết quả tóm tắt

- **Boot #161 `c40214ca-b37a-4ff1-a82c-7b526b843ea4`:** btime 09:13:45Z
  (epoch 1796030025); chết ~11:13:07Z theo reboot #162, sống **7.162 s**
  (1h59m22s — đo bằng epoch, xem §4). Trên #161 KHÔNG có replay đầy
  đủ — chỉ có early-repair (h) (xem §3).
- **Boot #162 `7af21eea-430c-4aeb-af2e-00b91294e02e`:** btime 11:13:07Z
  (epoch 1796037187) — boot lúc mở đợt, còn sống lúc T5 đóng cờ.
  Replay #162 ĐÃ CHẠY XONG lúc 11:18:12Z (quan sát live đầy đủ — xem
  §5; verdict chính thức thuộc T5-221).
- **HÒA GIẢI FOLD — ĐÃ XÁC MINH LẠI TRỰC TIẾP LẦN THỨ TÁM (xem §2):**
  ledger sau fold mang **173** (đếm trực tiếp lại từ đầu — khớp
  T10-212 + T5-213 + T5-214 + T5-215 + T5-216 + T5-217 + T5-218 + T5-219
  từng số; tập 173 KHÔNG ĐỔI so với đợt 219); repair trên #161 mang
  **106** (tập trùng hệt repair #146/#158 — đếm trực tiếp từ apt log
  repair #161 còn sống + bản sao dpkg đóng băng 777 dòng). Re-fold
  byte-identical (vs live). **ĐIỂM MỚI DUY NHẤT: ts của dòng compacted
  đổi 1796009043 (30/11 03:24:03Z) → 1796031077 (30/11 09:31:17Z)** —
  đây là ts của sự kiện repair trên #161, được gập vào khi preflight
  #162 fold ledger lúc 11:18:13Z (birth-time chứng minh). Không còn
  nợ hòa giải.
- **REPLAY #161: REPAIR ĐÃ CHẠY, KHÔNG PHẢI REPLAY ĐẦY ĐỦ (verdict
  đợt này — xem §3, từ hồ sơ còn lại của T56-219):** early-repair (h)
  kích hoạt boot+916s (09:29:01Z), verify form-B FAIL như thiết kế,
  --repair cài **106 gói mới + 2 nâng cấp** (tập 106 trùng hệt repair
  #146/#158, từng tên), dpkg.log đóng băng 777 dòng md5 `887407f3`,
  poll1 PASS 09:31:18Z, POSTBOOT CÓ cờ (poll1 log + verify độc lập
  byte-identical md5 `1877b508`). **KHÔNG có replay đầy đủ trên #161:**
  dpkg dừng ở 777 dòng từ 09:31:18Z tới 11:13:18Z (poll cuối của
  watcher-219), không có REPLAY_DONE, không có 1.510 dòng.
- **SỐ THỨ TỰ TOÀN CỤC SỰ KIỆN REPAIR #158: LÀ #158 (verdict đợt này
  — xem §4):** quy ước đánh số = số boot chạy repair (6 mốc độc lập
  #143/#144/#145/#146/#158/#161 đều khớp; mỗi ts sự kiện nằm trong
  đời boot mang số đó). F-219-T5-9 ĐÓNG. Theo cùng quy ước, sự kiện
  repair trên #161 là **repair #161**.
- **REPLAY #162 ĐÃ CHẠY XONG (quan sát live đầy đủ — xem §5):** reseed
  11:13:49Z (btime+42s — VỀ BÌNH THƯỜNG sau 510 s của #160) → cài đầu
  11:14:38Z (btime+91s; **reseed→cài 49 s**); dpkg.log 1.510 dòng md5
  `3a89afec`, **172 gói + 2 nâng cấp**, tập trùng hệt #153/#154/#155/
  #156/#157/#160; history 52 lần, 0 `apt-get update`; term 52 session,
  174 `Setting up`, 0 lỗi; live 956 = snapshot (đối chiếu từng tên +
  phiên bản 0 lệch); lists 39 (azure + cli.github — VỀ 39); GST 269;
  cache 174; receipt `106bbd09…` == sha256 ledger mới. POSTBOOT #162
  CÓ cờ (poll0 11:39:24Z, byte-identical md5 `b44a442e` — T56-220).
  Caveat duy nhất: cửa sổ cài 212 s (chậm nhất từ trước — xem §6).
- **KHÔNG CÓ REPAIR #159/#160/#162 (xem §2/§4):** ledger ts không
  nhích qua ts repair mới nhất sau mỗi boot đó; 0 marker `repaired-`
  cho #159/#160/#162; watcher-220 không có EARLY-REPAIR cho #162.
- **Lists: 39 (#162).** Mẫu lists: 39/37/37/39/39/39/32/39/37/75/
  39 (#150–#162 — #161 là 75 của repair, #162 về 39 như #153–#157).
- **libevent-2.1-7 VẪN KHÔNG CANDIDATE (lần thứ 10 đo trực tiếp);**
  libevent-2.1-7t64 đã cài; ghostscript + libwoff1 đã cài.

## §2. Hòa giải fold — 173 KHÔNG ĐỔI, ts đổi lần thứ hai — ĐÃ XÁC MINH LẠI LẦN THỨ TÁM (đợt 220)

Verify bằng `hidden_files/round220-t5/verify-t5-220.py`, **160/160
PASS** lúc 11:44:04Z (0 FAIL — xem §10). Đếm trực tiếp lại từ đầu,
không dùng lại số của T5-213/T5-214/T5-215/T5-216/T5-217/T5-218/T5-219
hay T10-212 làm tiền đề (chỉ đối chiếu sau khi đếm xong).

### 2.1. Hai số đo hai đối tượng khác nhau (đếm lại đợt 220)

| Số | Đối tượng | Cách đếm (T5-220, trực tiếp) | Kết quả |
|---|---|---|---|
| **173** | Ledger SAU FOLD (dòng compacted duy nhất, ts 1796031077) | `len(added)` trên live ledger + trên bản sao fold-idem-220 + re-fold | **173, khớp T10-212 + T5-213…T5-219 từng số; tập KHÔNG ĐỔI vs đợt 219** |
| **106** | Dòng SỰ KIỆN của riêng repair trên #161 (nay đã gập) | Apt log repair #161 còn sống + bản sao dpkg đóng băng 777 dòng + đối chiếu repair #146/#158 | **106, đếm trực tiếp; tập trùng hệt repair #146/#158** |
| 108 | Dòng `Setting up` trong apt log repair #161 | Đếm dòng + đếm tên distinct trong `t5-postboot-repair-apt-c40214ca.log` | 108 dòng, 108 tên distinct, 0 trùng |
| 67 | 173 − 106 | Hiệu tập hợp | 67 tên (intent của các repair khác + fonts/gdb/debug) |

**Kết luận chốt (lặp lại từ đợt 213–219, đã xác minh lại lần thứ
tám):** repair mang **106**; ledger sau fold mang **173**. Không còn
nợ hòa giải cho parent chốt.

### 2.2. Vì sao ts đổi 1796009043 → 1796031077 (điểm mới duy nhất của đợt 220)

Chuỗi sự kiện (mỗi mốc đều có bằng chứng độc lập — xem §3/§5):

1. **09:29:01–09:31:17Z trên #161:** early-repair (h) chạy
   `apt-get install` foreground 11 gói WebKit/GST → apt kéo theo
   closure 108 gói (106 mới + 2 nâng cấp base). **Recorder
   DPkg::Post-Invoke** (chạy foreground, KHÔNG bị silence như trong
   replay — xem mã host §2.4 đợt 219) append một dòng sự kiện vào
   ledger với ts = lúc dpkg chạy xong. Dòng cuối bản sao dpkg đóng
   băng 777: `2026-11-30 09:31:17 status installed libc-bin` — **đúng
   bằng ts mới của ledger: 1796031077 = 09:31:17Z** (verify epoch
   trực tiếp).
2. **09:31:18Z:** poll1 PASS; POSTBOOT #161 có cờ (mode
   repair-som-quyet-h). Ledger lúc này có 2 dòng (compacted cũ ts
   1796009043 + sự kiện repair ts 1796031077) — nhưng T5-219 đã đóng
   cờ trước đó nên không đo được trạng thái 2 dòng này (không có bản
   sao ledger 2 dòng nào còn lại — ghi nhận, không suy đoán thêm).
3. **11:18:13Z trên #162 (btime+306s):** pass preflight #162 chạy
   tới bước compact (`compact_os_intent_ledger`) và viết lại ledger
   thành 1 dòng: ts = max(ts các dòng) = **1796031077**, added = hợp
   tập = **173** (106 của repair đã có sẵn trong 173). Bằng chứng:
   **birth-time = mtime = 1796037493 = 11:18:13Z** (file được tạo mới
   lúc fold; `stat -c %W %Y` đo trực tiếp) — đúng 1 s sau dòng cuối
   dpkg.log replay #162 (11:18:12Z).
4. **11:18:13Z trên #162:** receipt được viết lại `106bbd09…` ==
   sha256(ledger mới) — ledger mới đã được replay thành công một pass
   đầy đủ (xem §5).

**Vì sao 108 dòng mà chỉ 106 gói mới:** 2 trong 108 gói là nâng cấp
base (libelf1t64 0.190→0.2, libssh-4 0.10.6-2ubuntu0.5→0.6 — đúng 2
dòng `upgrade` duy nhất trong dpkg.log đóng băng 777 của #161 VÀ
trong dpkg.log 1.510 của replay #162). Hai gói này đã có trong base
784 nên không cộng vào tập intent `added`. Quy tắc này khớp cả 5
repair #144/#145/#146/#158/#161 (cùng 108 dòng, cùng tập).
**Số thứ tự toàn cục của sự kiện repair trên #161: LÀ #161** (theo
quy ước đã xác minh ở §4 — cùng quy ước với repair #158).

### 2.3. Fold ledger — XÁC NHẬN idempotence + vì sao không có fold mới

| Kiểm | Kỳ vọng | Thực đo | Kết quả |
|---|---|---|---|
| Ledger hiện tại | 1 dòng compacted | 1 dòng, 3.107 B, md5 `ac94030a` (sha256 `106bbd09…`) | PASS |
| ts compacted | = ts sự kiện mới nhất (1796031077) | 1796031077 = 09:31:17Z | PASS |
| added / removed | 173 / 0 | 173 / 0 | PASS |
| Re-fold live ledger (bản sao) | byte-identical (idempotence) | byte-identical, rc 0 | PASS |
| fold-idem-220 == live | byte-identical | byte-identical | PASS |
| fold-idem-220 vs fold-idem-219 | CHỈ khác ts (tập 173 giống hệt) | Chỉ khác ts 1796009043 → 1796031077 | PASS (như kỳ vọng) |
| fold-idem-220 vs fold-idem-218 | CHỈ khác ts (tập 173 giống hệt) | Chỉ khác ts 1795921463 → 1796031077 | PASS (như kỳ vọng) |
| fold install set == added | 173 tên, trùng từng tên | 173 tên | PASS |
| mtime/birth ledger | 11:18:13Z (fold trên #162) | birth 1796037493 = mtime 1796037493 | PASS — fold trên #162, không fold mới sau đó |
| sha256 ledger | không đổi qua reboot #162 | `106bbd09…` (khớp receipt #162 đã đo) | PASS |

## §3. Replay #161 — REPAIR ĐÃ CHẠY, KHÔNG PHẢI REPLAY ĐẦY ĐỦ (verdict đợt 220)

**Boot #161 đã chết ~11:13:07Z** (sống 7.162 s); mọi bằng chứng #161
dưới đây đều từ hồ sơ còn lại của T56-219, KHÔNG đo live được nữa.

- **Cửa sổ:** reseed/heal 09:14:39Z (btime+54s) → dpkg.log 2 dòng md5
  `335b1781`, lists 3, cache 0, GST 0 (watcher-219 respawn 09:16:25Z đo
  trực tiếp; poll 09:21:57Z vẫn 2 dòng) → early-repair (h) kích hoạt
  09:29:01Z (boot+916s) → poll1 PASS 09:31:18Z.
- **Bằng chứng repair (đếm trực tiếp từ hồ sơ T56-219):**
  watcher-219 log: `EARLY-REPAIR TRIGGER boot=c40214ca boot_age=916s
  frozen=861s dpkg_lines=2` 09:29:01Z → `verify form-B postboot
  check-only exit=1` (FAIL như thiết kế — thiếu 5 lib + GST + 11
  package) → `--repair exit=0` → `postboot poll1 sau repair exit=0
  dpkg_lines=777 cache=108 lists=75` (hoàn tất 09:31:18Z) →
  `FLAG-WRITTEN boot=c40214ca mode=repair-som-quyet-h poll=1
  (old=59b34880)`. Bản sao dpkg đóng băng 777 dòng md5 `887407f3`:
  **106 dòng `install`, 106 tên distinct, TẤT CẢ đều thuộc ledger
  added, 0 gói ngoài; + 2 dòng `upgrade` duy nhất** (libelf1t64
  @09:31:xx; libssh-4); gói cài đầu iso-codes 09:30:59Z, gói cài
  cuối gstreamer1.0-plugins-bad 09:31:14Z; dòng cuối 09:31:17Z
  `status installed libc-bin`. Apt log repair: **108 dòng `Setting
  up`, 108 tên distinct, tập trùng hệt repair #146 VÀ repair #158
  (từng tên — symdiff rỗng cả hai)**. POSTBOOT #161 CÓ cờ: poll1 log
  (`t5-postboot-poll1-c40214ca.log`) + verify độc lập
  (`t56-postboot-independent-c40214ca.log`) byte-identical (md5
  `1877b508`, cả hai 881 B); cờ lưu `POSTBOOT_PASS` (324 B, md5
  `67256639`, đã archive sang round220-t56/POSTBOOT_PASS-c40214ca
  byte-identical). Marker `repaired-c40214ca` (0 B, mtime 09:29:01Z
  — lúc trigger).
- **KHÔNG có replay đầy đủ trên #161:** watcher poll dpkg 777 dòng
  md5 `887407f3` đóng băng liên tục 09:31:48Z → 11:13:18Z (poll cuối,
  283 dòng log); 0 dòng REPLAY_DONE cho c40214ca; 0 lần dpkg đạt
  1.510 dòng; cache dừng ở 108 (không phải 174); lists dừng ở 75
  (do repair update fetch cả azure + cogentco + cli.github +
  nodesource — khác lists chuẩn 39 của replay).
- **Verdict T5-220: REPLAY #161 LÀ REPAIR, KHÔNG PHẢI REPLAY ĐẦY ĐỦ.**
  Đủ 5 chân cho NHÃN "repair" (cùng mẫu verdict #158 của T5-219):
  (1) trigger early-repair (h) đúng ngưỡng boot+900s, dpkg đóng băng
  2 dòng 861 s; (2) verify form-B FAIL như thiết kế rồi --repair exit
  0; (3) cài đủ 106+2, tập trùng hệt repair #146/#158; (4) poll1 PASS
  09:31:18Z, POSTBOOT có cờ byte-identical; (5) trạng thái đóng băng
  777/`887407f3` ổn định tới 11:13:18Z + sự kiện repair để lại dấu vết
  bền trong ledger (ts 09:31:17Z, xem §2.2). (c)-219 đã chấp nhận cờ
  #161 VỚI caveat repair — verdict này là phần T5-220 được giao,
  khớp (c)-219. **Theo dõi replay #161: ĐÓNG** — verdict đã phán
  xong trong đợt này; không còn gì để theo dõi thêm cho #161 (boot
  đã chết; hồ sơ đã đóng băng đầy đủ). Nhiệm vụ theo dõi chuyển sang
  replay #162 ở T5-221 theo (r)-220.

## §4. Số thứ tự toàn cục sự kiện repair #158 — ĐÃ XÁC ĐỊNH: LÀ #158 (F-219-T5-9 ĐÓNG)

**Kết luận: sự kiện repair trên #158 mang số thứ tự toàn cục #158.**
Quy ước đánh số = **số boot chạy repair**. Bằng chứng: 6 mốc độc lập,
mỗi mốc ts sự kiện nằm TRONG đời boot mang số đó (btime < ts < btime
boot sau):

| Repair | ts sự kiện (UTC) | Boot chạy | btime boot | ts − btime | Nguồn |
|---|---|---|---|---|---|
| #143 | (trước #144) | #143 | — | — | T5-210 §3: "Số hiệu repair đã xong lúc đó vẫn là #143" |
| #144 | 1795911314 = 00:15:14Z 29/11 | #144 | 1795904760 | +6.554 s | T5-210 §3 (dòng 2 ledger, đo live) |
| #145 | 1795913077 = 00:44:37Z 29/11 | #145 | 1795911932 | +1.145 s | T5-211 §2 (compacted ts; < btime #146 1795919337) |
| #146 | 1795921463 = 03:04:23Z 29/11 | #146 | 1795919337 | +2.126 s | T5-212 §3 ("repair event lúc 03:04:23Z trên #146"; < btime #147 1795926387) |
| #158 | 1796009043 = 03:24:03Z 30/11 | #158 | 1796008000 | +1.043 s | T5-219 §2.2/§3 (< btime #159 1796015208) |
| #161 | 1796031077 = 09:31:17Z 30/11 | #161 | 1796030025 | +1.052 s | T5-220 §2.2/§3 (< btime #162 1796037187) |

- **Giả thuyết "bộ đếm riêng" BỊ BÁC:** nếu #144/#145/#146 là bộ đếm
  tuần tự thì repair thứ 4 phải là #4, không phải #158; và các số
  144/145/146/158/161 trùng KHỚP số boot trong cả 6 trường hợp (xác
  suất trùng ngẫu nhiên không đáng kể). Quy ước boot-số cũng khớp
  cách đánh số replay (#142/#143/#144 không bắt đầu — T5-210 §(a);
  replay #153–#162 đều theo boot).
- **Không có repair nào khác trong chuỗi:** ts compacted GIỮ
  1795921463 (repair #146) từ fold trên #147 tới hết T5-218
  (fold-idem-218 ts 1795921463 — verify §10) — nếu có repair trên bất
  kỳ boot #147–#157 nào, ts sự kiện của nó (muộn hơn 1795921463)
  đã thành ts compacted ở lần fold sau. Không có. Không có repair
  trên #159/#160: ledger ts GIỮ 1796009043 tới hết T5-219; 0 marker
  `repaired-` cho #159/#160 (verify §10). Không có repair trên #162:
  replay đầy đủ 1.510 dòng, 0 EARLY-REPAIR trong watcher-220, 0
  marker `repaired-7af21eea`.
- **Hệ quả:** chuỗi repair toàn cục tới nay: **#143, #144, #145,
  #146, #158, #161** (6 sự kiện; không có #147–#157, #159, #160,
  #162). F-219-T5-9 ĐÓNG — không còn giao parent/T10 quyết cách đánh
  số nữa.

## §5. Replay #162 ĐÃ CHẠY XONG — quan sát live đầy đủ (verdict chính thức thuộc T5-221)

- **Boot #162 `7af21eea-430c-4aeb-af2e-00b91294e02e`:** btime
  11:13:07Z (epoch 1796037187 — T5 đo live lúc 11:38Z: uptime 25 phút
  → boot_est = btime +0 s; who -b; journal idx 0 duy nhất). #161 chết
  ~11:13:07Z, sống **7.162 s** (1h59m22s). Journal nay chỉ còn #162
  (volatile — #152–#161 mất theo reboot; preflight log của #152–#161
  không còn).
- **Replay #162 ĐÃ CHẠY XONG lúc 11:18:12Z (quan sát trực tiếp đầy
  đủ):** reseed 11:13:49Z (btime+42s — xem §6) → cài đầu 11:14:38Z
  (btime+91s; **reseed→cài 49 s**); dpkg.log 1.510 dòng md5 `3a89afec`,
  dòng cuối 11:18:12Z `status installed libc-bin`; live 956 gói;
  history 52 lần `apt-get`; receipt đã viết lại `106bbd09…` == sha256
  ledger mới.
- **Bằng chứng cài đặt (đếm trực tiếp live trên #162 lúc ~11:38–
  11:44Z + bản sao):** **172 dòng `install`, 172 tên distinct, TẤT
  CẢ đều thuộc ledger added, 0 gói ngoài; tập 172 TRÙNG HỆT tập 172
  của #153/#154/#155/#156/#157/#160 (từng tên); + 2 dòng `upgrade`
  duy nhất** (libelf1t64 @11:15:01Z; libssh-4 @11:16:18Z). Gói cài đầu:
  libaspell15 11:14:38Z. Gói cài cuối: libwebkitgtk-6.0-4 11:18:10Z.
  Dòng cuối: 11:18:12Z `status installed libc-bin`. Tên duy nhất trong
  ledger KHÔNG được cài: `libevent-2.1-7` (không candidate — xem §6;
  `libevent-2.1-7t64` đã cài thay thế).
- **Trạng thái sau replay:** live `dpkg-query -W` 956 dòng — đối chiếu
  từng (tên, phiên bản) với dpkg-state.txt live và snapshot #160:
  **0 lệch**; history.log 52 lần `apt-get`, Start-Date đầu 11:14:38Z,
  cuối 11:18:10Z, 0 lần `apt-get update`; term.log 52 session
  (`Log started` 52 / `Log ended` 52), 174 dòng `Setting up`, 0 dòng
  lỗi; receipt `/var/lib/hatch-preflight/os-intent-replayed.sha256` =
  `106bbd09…` == sha256(ledger.jsonl) — T5 đo trực tiếp live.
- **POSTBOOT #162 CÓ cờ (T56-220, T5 đối chiếu độc lập):** poll0
  11:39:24Z, mode replay-day-du, dpkg 1510, cache 174, lists 39;
  poll0 log (`t5-postboot-poll0-7af21eea.log`) + verify độc lập
  (`t56-postboot-independent-7af21eea.log`) byte-identical (md5
  `b44a442e`, cả hai); REPLAY_DONE + FLAG-WRITTEN poll=0
  (old=c40214ca) 11:39:23–24Z; POSTBOOT_PASS ghi boot 7af21eea, poll0
  exit 0 lúc 11:39:24Z. Watcher-220 spawn 11:39:23Z đã thấy dpkg đóng
  băng sẵn (init 1510/`3a89afec`, mtime 11:18:12Z) — watcher KHÔNG phủ
  cửa replay/update #162 (cửa đã qua trước khi spawn), chỉ xác nhận
  trạng thái đóng băng + cờ (cùng mẫu watcher-217 với #155,
  watcher-218 với #157, watcher-219 với #160).
- **Lists/GST/cache trên #162 (đo live ~11:38–11:44Z):** lists 39
  (azure 34 + cli.github 2 — xem §6); GST thư mục thật, 269 plugin;
  cache 174 .deb; libevent-2.1-7t64 đã cài; ghostscript + libwoff1
  đã cài (giữ nguyên từ #149/#150/#152/#153/#154/#155/#156/#157/
  #160).
- **Ledger không đổi qua reboot #162:** sha256 vẫn `106bbd09…`,
  mtime/birth vẫn 11:18:13Z — không có repair, không có intent mới
  trong cửa reboot.
- **Ghi rõ phạm vi:** T5-220 quan sát live đầy đủ 5 chân cho replay
  #162 (cài đủ 172+2 tập trùng; live 956 = snapshot 0 lệch;
  history/term sạch 52/52/174/0 lỗi; POSTBOOT có cờ byte-identical;
  watcher + receipt == sha256 ledger mới) — nhưng **verdict chính
  thức "CHẠY THẬT" thuộc T5-221 theo (r)-220** (phân công verdict
  theo đợt: T5-220 verdict #161; T5-221 verdict #162). T5-220 không
  phán verdict #162 trước phân công.

## §6. Điều tra update/reseed/lists — #162 về bình thường, cài chậm 212 s

### 6.1. Dòng thời gian (mọi delta tính bằng epoch — xem §10)

| Mốc | #162 | #161 | #160 | #159 | #158 | #157 | #156 | #155 | #154 | #153 | #152 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| btime | 11:13:07Z | 09:13:45Z | 08:27:11Z | 05:06:48Z | 03:06:40Z | 02:32:29Z | 22:35:31Z | 20:32:07Z | 18:33:13Z | 16:29:44Z | 14:30:32Z |
| Heal/reseed dpkg.log | 11:13:49Z (btime+42s) | 09:14:39Z (btime+54s) | 08:35:41Z (btime+510s) | ? | 03:07:35Z (btime+55s) | 02:35:41Z (btime+192s) | 22:36:18Z (btime+47s) | 20:32:55Z (btime+48s) | 18:33:59Z (btime+46s) | 16:30:24Z (btime+40s) | 14:31:10Z (btime+38s) |
| apt-get đầu / cài đầu | 11:14:38Z | — (repair 09:30:59Z) | 08:36:12Z | ? | — (repair 03:23:45Z) | 02:36:07Z | 22:48:22Z | 20:44:53Z | 18:34:44Z | 16:31:00Z | 14:42:42Z / 14:42:43Z |
| **Reseed → cài đầu** | **49 s** | — | **31 s** | ? | — | **26 s** | **724 s** | **718 s** | **45 s** | **36 s** | **693 s** |
| **Btime → cài đầu** | **91 s** | — | **541 s** | ? | — | **218 s** | **771 s** | **766 s** | **91 s** | **76 s** | **731 s** |
| Cài xong (dòng cuối) | 11:18:12Z (212 s cài) | 09:31:17Z (repair, 777 dòng) | 08:37:54Z (102 s cài) | ? | 03:24:03Z (repair, 777 dòng) | 02:37:46Z (99 s cài) | 22:49:53Z (91 s cài) | 20:47:31Z (158 s cài) | 18:37:44Z (180 s cài) | 16:32:39Z (99 s cài) | 14:44:38Z (115 s cài) |
| Lists sau replay | 39 (azure+cli.github) | 75 (repair) | 37 (chỉ cogentco) | ? | 75 (repair) | 39 | **32** | 39 | 39 | 39 | 37 (RỚT cli.github) |

(Reseed #153/#154/#155/#156/#157/#158/#160 theo LIMITS-216/217/218/
219 đã ngã ngũ; reseed #161/#162 từ dpkg.log live + bản sao trong đợt
này. #159: mọi mốc đều không xác định được — xem T5-219 §4.)

### 6.2. Bằng chứng ctime từng nguồn trên #162 (file bền)

File bền: `hidden_files/round220-t5/apt-update-timing-162.txt`
+ `lists-ctime-162.txt` (bảng ctime đầy đủ 39 file).
Phương pháp: ctime = thời điểm fetch thật (F-216-T5-1: mtime là ngày
phát hành của server, KHÔNG dùng).

- **Cửa update:** bắt đầu ~11:14:29Z (36 file lists thật CÙNG một
  giây; lock ctime 11:13:49Z lúc reseed) → cài đầu 11:14:38Z, chỉ
  9 s sau. Update NHANH, cùng mẫu #160 (28 s, 1 giây).
- **azure.archive.ubuntu.com: 34 file, ctime 11:14:29Z — TẤT CẢ cùng
  một giây. cli.github.com: 2 file, cùng giây.** Không có nhỏ giọt.
- **mirror.cogentco.com: 0 file.** Update #162 fetch lại từ azure +
  cli.github (đầy đủ như #153–#157) — khác #160 (chỉ cogentco) và
  khác #158/#161-repair (fetch cả azure + cogentco + cli.github +
  nodesource, 75 file).
- **Lists #162 = 39** — về đúng 39 như #153–#157 (cùng số, cùng
  thành phần azure+cli.github). F-219-T5-4 (lists #160 chỉ 37, chỉ
  cogentco) là nhiễu một lần, không tái diễn. POSTBOOT poll0 vẫn
  PASS với lists 39.
- **auxfiles ctime 11:18:07Z** (closing, 5 s trước khi cài xong) —
  không phải file lists thật; `partial/` trống.

### 6.3. Reseed #162 về 42 s — F-219-T5-3 không tái diễn (chưa khép hẳn)

- **Dãy btime→reseed:** 38 s (#152), 40 s (#153), 46 s (#154),
  48 s (#155), 47 s (#156), 192 s (#157), 55 s (#158), ? (#159),
  **510 s (#160)**, 54 s (#161 — heal, không cài), **42 s (#162)**.
  510 s của #160 vẫn là ngoại lệ duy nhất (gấp ~10× mức chuẩn
  38–55 s); #161 và #162 đều về bình thường. Chưa khép hẳn (cần thêm
  1–2 boot nữa mới kết luận như T5-219 đã ghi), nhưng bằng chứng
  nghiêng về "nhiễu một lần".
- **Cài #162 CHẬM 212 s (F-220-T5-4, MỚI — chưa giải thích):** cửa sổ
  cài 11:14:38Z → 11:18:10Z = 212 s, chậm nhất từ trước tới nay (cũ
  #154: 180 s; #160: 102 s; chuẩn 91–115 s). 52 lần `apt-get` riêng
  lẻ (mỗi gói một lần gọi, như mọi replay) — không có lỗi, không có
  retry, không có gói nào cài lẻ chậm bất thường (upgrade libssh-4
  @11:16:18Z là mốc giữa bình thường). Tải máy lúc 11:38Z load
  1,61/0,80/0,60 (không cao bất thường); vòng lặp đợt 220 đang chạy
  song song có thể góp phần nhưng không chứng minh được. Không ảnh
  hưởng verdict replay (cài đủ 172+2, 0 lỗi, POSTBOOT có cờ). Ghi là
  quan sát mở cho T5-221: đối chiếu cửa sổ cài #163.

## §7. W1 — cửa yên (T5: 0 VI PHẠM)

- Cửa W1 đợt 220 (theo windows.md của T4-220): **chưa ghi cửa nào
  lúc T5 verify (11:44:04Z)** — file chỉ có tiêu đề "Cua so W1 —
  T4 dot 220 (yên #88, boot #162)" + ghi chú boot 11:38Z; T4-220
  chưa mở attempt nào (windows-watcher chạy từ 11:39:56Z). T5 kiểm
  lại windows.md trước khi ghi LIMITS (xem §10/.done) — nếu T4 mở
  cửa sau 11:44Z, T5 ghi bổ sung ở .done.
- **0 VI PHẠM NHẸ:** mọi lần ghi deliverable/evidence của T5-220
  đều kiểm gate TRONG CÙNG câu lệnh trước khi ghi (exec + kiểm 3
  đường marker + grep windows.md, abort nếu marker có hoặc cửa đã
  mở — xem §10): evidence 11:41Z (fold), timing file + lists
  11:43:45Z, verify lần 1/lần 2 11:44:04Z — cả ba lần cả 3 đường
  marker đều vắng, windows.md chưa có cửa. LIMITS này + .done +
  paths cũng ghi bằng exec có gate trong cùng câu lệnh (xem .done).
  Lưu ý trung thực: các file evidence đầu lượt (bản sao ledger/dpkg/
  history/term lúc ~11:39–11:40Z) được ghi TRƯỚC khi T5 kiểm
  windows.md lần đầu (11:38Z đã đọc windows.md — chỉ có tiêu đề +
  ghi chú boot, chưa có cửa; windows-watcher mới start 11:39:56Z)
  — không có cửa nào mở trong lúc đó, không vi phạm.
- **Cờ DECODE-MEASURING (luật (o2)-218):** cờ CÓ lúc T5 kiểm
  11:44:04Z (P3 đang đo decode — file
  `hidden_files/DECODE-MEASURING` tồn tại); T5 KHÔNG chạy việc nặng
  nào trong lúc cờ có — toàn bộ công việc T5 là đọc + `dpkg-query
  -W` + fold trên bản sao (nhẹ, không phải vite/ffmpeg/tsc). Không
  có xung đột decode nào do T5 gây ra.
- Mọi file evidence trong `hidden_files/` (bản sao, fold, script
  verify, file thời gian update) thuộc lớp evidence/log, miễn theo
  (p2) nếu rơi vào cửa — nhưng đợt này không có file nào rơi vào
  cửa W1 (chưa có cửa nào mở lúc T5 ghi).

## §8. Nguồn gốc — (r)-219 lỗi thời về boot; aggregate-219 ổn định suốt lượt

- **(r)-219 lỗi thời (ghi nhận, không phán tác giả):** (r)-219 ghi
  "Đợt 220 (mở lượt cron 18:35 +07 30/11/2026, run 233, trên boot
  #161 — kiểm boot lại lúc mở vì có thể reboot thêm)" — SAI về boot
  (viết trước reboot #161→#162 lúc 11:13:07Z): đợt 220 mở **lượt
  cron 18:35 +07 30/11/2026, run 233, trên boot #162** (btime
  11:13:07Z, boot_id `7af21eea-430c-4aeb-af2e-00b91294e02e`) — theo
  brief điều phối đợt 220 + trạng thái đĩa lúc mở đợt (uptime 25
  phút lúc 11:38:41Z → boot 11:13:07Z; who -b; journal idx 0 duy
  nhất 7af21eea). T4-220 đã ghi đính chính này trong windows.md lúc
  11:38Z. Phân công các luồng theo (r)-219 GIỮ NGUYÊN về nội dung
  (chỉ đổi boot #161 → #162 cho các luồng đo trên boot lúc mở đợt:
  T01/T4/T8/T9). Mẫu lặp lại của (r)-217 lỗi thời ở đợt 218 và (r)-218
  lỗi thời ở đợt 219.
- **Aggregate-219 bản parent ỔN ĐỊNH suốt lượt T5-220:** kiểm
  11:38Z (mở đợt), 11:44:04Z (verify) — luôn 71.967 B / md5
  `adb1513b`. Không có lần viết lại nào trong lúc T5-220 làm việc
  (kiểm lại lần cuối trước khi đóng cờ — xem .done).
- **Replay #157 — KHÔNG verdict lại:** (e)-218 đã chấp nhận verdict
  follow-up của T5-218 (03:39Z, kiểm lại đầy đủ 5 chân từ bản sao)
  làm verdict CHÍNH THỨC — **CHẠY THẬT**. T5-220 không mở lại
  (chỉ ghi nhận để T10-220 khỏi giao trùng).
- **T5 KHÔNG phán tác giả** (T10-220/main agent xác định; tiền lệ
  T5-216 §8/T5-217 §8/T5-218 §8/T5-219 §8): chỉ ghi sự kiện đo được
  trên đĩa.

## §9. Findings (T5-220)

- **F-220-T5-1 (mới — ledger ts đổi lần thứ hai, ĐÃ GIẢI THÍCH):**
  ts compacted 1796009043 → 1796031077 (09:31:17Z) do sự kiện repair
  trên #161 được gập vào trên #162 (11:18:13Z). Tập 173 KHÔNG ĐỔI;
  re-fold byte-identical. Không phải lỗi, không phải viết lại trái
  phép — xem §2.2.
- **F-220-T5-2 (mới — replay #161 LÀ REPAIR, verdict đợt này):**
  repair #161: 106 gói mới + 2 nâng cấp, tập trùng hệt #146/#158;
  poll1 PASS 09:31:18Z, POSTBOOT có cờ byte-identical; dpkg đóng
  băng 777 dòng tới khi #161 chết; KHÔNG có replay đầy đủ trên #161.
  Verdict cuối cùng trừ khi host có log ngoài phạm vi T5.
- **F-220-T5-3 (mới — số thứ tự toàn cục repair #158 ĐÃ XÁC ĐỊNH,
  F-219-T5-9 ĐÓNG):** repair #158 — quy ước = số boot chạy repair
  (6 mốc độc lập #143/#144/#145/#146/#158/#161; xem §4). Chuỗi repair
  toàn cục tới nay: #143, #144, #145, #146, #158, #161. Theo cùng
  quy ước, sự kiện repair trên #161 là repair #161.
- **F-220-T5-4 (mới — cửa sổ cài #162 chậm 212 s, CHƯA GIẢI THÍCH):**
  chậm nhất từ trước (cũ #154: 180 s). Không lỗi, không retry, cài
  đủ 172+2 — không ảnh hưởng verdict. Theo dõi ở #163.
- **F-220-T5-5 (mới — reseed #162 về 42 s):** F-219-T5-3 (reseed
  #160 chậm 510 s) không tái diễn ở #161 (54 s, heal) và #162
  (42 s) — nghiêng về nhiễu một lần; chưa khép hẳn (cần thêm 1–2
  boot).
- **F-220-T5-6 (mới — lists #162 về 39):** F-219-T5-4 (lists #160
  chỉ 37, chỉ cogentco) là nhiễu một lần; #162 fetch lại azure +
  cli.github đầy đủ, 36 file thật cùng 1 giây 11:14:29Z.
- **F-220-T5-7 (mới — libevent-2.1-7 vẫn không candidate):** lần thứ
  10 đo trực tiếp (#147, #148, #149, #150, #152, #153, #155, #157,
  #160, #162 — #151 không đo trực tiếp được, #154/#156/#158/#159/
  #161 chưa từng đo trực tiếp); `libevent-2.1-7t64` đã cài; tên cũ
  duy nhất không cài được — KHÔNG ĐỔI. (Ghostscript/libwoff1 đã ra
  khỏi danh sách thiếu từ #149.)
- **F-220-T5-8 (mới — (r)-219 lỗi thời về boot):** xem §8. Đợt 220
  mở trên #162, không phải #161 (reboot 11:13:07Z). Mẫu lặp lại của
  (r)-217/(r)-218.
- **F-220-T5-9 (mới — vị trí archive cờ POSTBOOT):** cờ #161 lưu ở
  round219-t56/POSTBOOT_PASS, được watcher-220 archive sang
  round220-t56/POSTBOOT_PASS-c40214ca (byte-identical) — KHÔNG nằm
  ở round219-t56/POSTBOOT_PASS-c40214ca như script verify v1 của T5
  giả định (verify lần 1 FAIL 1 check duy nhất vì lỗi SCRIPT này,
  không phải lỗi đếm; đã sửa và verify lại 160/160 PASS). Bài học:
  cờ được archive bởi watcher của ĐỢT SAU, không phải đợt hiện tại.
- **F-220-T5-10 (mới — DECODE-MEASURING, 0 xung đột):** cờ có lúc
  11:44:04Z; T5 chỉ làm việc nhẹ trong lúc cờ có, không chạy việc
  nặng nào. Luật (o2)-218 được tuân thủ.

## §10. Phương pháp + verify

- Script viết mới `hidden_files/round220-t5/verify-t5-220.py` (chạy 2
  lần; lần 1: 158 PASS / 1 FAIL — FAIL duy nhất là lỗi SCRIPT của T5
  (tìm cờ POSTBOOT #161 sai thư mục — xem F-220-T5-9); lần 2 sau khi
  sửa script: **160/160 PASS, 0 FAIL** lúc 11:44:04Z — xem .done).
- Đếm trực tiếp từ đầu cho hòa giải: không dùng lại số T5-213/
  T5-214/T5-215/T5-216/T5-217/T5-218/T5-219/T10-212 làm tiền đề; chỉ
  đối chiếu sau khi đếm xong (khớp cả tám nguồn ở đúng đối tượng của
  chúng).
- Replay #161 xác minh từ hồ sơ còn lại (bản sao dpkg.log đóng băng
  777 dòng + log watcher-219 + poll1 byte-identical + apt log repair
  + marker `repaired-c40214ca`) — đếm từng gói, đối chiếu từng tên
  với ledger added và với tập repair #146/#158; ghi rõ KHÔNG có
  replay đầy đủ trên #161.
- Số thứ tự repair #158 xác minh từ 6 mốc độc lập (T5-210/T5-211/
  T5-212/T5-219 + đợt này): mỗi ts sự kiện nằm trong đời boot mang
  số đó; kiểm chuỗi ts compacted ổn định 1795921463 qua các fold
  212–218 (không có repair #147–#157) và 1796009043 qua đợt 219
  (không có repair #159/#160); giả thuyết bộ đếm riêng bị bác bằng
  đối chiếu số thứ tự với số boot.
- Replay #162 quan sát live TRƯỚC khi viết LIMITS (dpkg.log/history/
  term/dpkg-state/receipt/lists/GST/cache đo trực tiếp ~11:38–11:44Z)
  + 2 bản sao đóng băng độc lập khớp nhau (T5-220 tự lưu + T56-220
  lưu khi spawn) + poll0 byte-identical. Mọi số #162 đều tách khỏi
  số #161 (ghi rõ boot từng pass, không trộn). Verdict chính thức
  #162 thuộc T5-221 — T5-220 chỉ ghi quan sát.
- Fold chạy trên BẢN SAO trong `hidden_files/round220-t5/` (không chạm
  ledger live). Không chạy apt, không sửa hệ thống, không sửa ledger.
- Điều tra update/reseed/lists: ctime từng file lists trên #162
  (phương pháp F-216-T5-1, `%z` — đã rút kinh nghiệm F-219-T5-6) +
  đối chiếu 11 boot (#152/#153/#154/#155/#156/#157/#158/#159/#160/
  #161/#162) cùng một cấu trúc reseed→update→cài; mọi delta thời
  gian tính bằng epoch trong script; file thời gian update ghi ra
  file bền `apt-update-timing-162.txt`.
- Batch T5: 1 entry (LIMITS này). Evidence: `hidden_files/round220-t5/`
  (verify-t5-220.py + .out, fold-idem-220.jsonl + fold-verify-220.jsonl
  + .compacted, ledger-now-220.jsonl, dpkg-log-1510-162.txt,
  history-162.txt, term-162.txt, dpkg-live-162.txt,
  lists-162.txt, lists-ctime-162.txt, apt-update-timing-162.txt).
  `fold-idem-220.jsonl` là bản sao kết quả re-fold (byte-identical
  với live ledger, đã kiểm trong script). Số đếm (q) chuỗi đợt 220
  thuộc T10-220/parent — T5 không tự đếm chuỗi.
- Ghi LIMITS/.done/paths bằng exec có kiểm gate TRONG CÙNG câu lệnh
  (xem .done) — khắc phục F-218-T5-7.

**Verdict: FOLD ĐỨNG LẦN THỨ TÁM (173 KHÔNG ĐỔI, re-fold
byte-identical; ts đổi 1796009043 → 1796031077 do sự kiện repair trên
#161 được gập vào trên #162 — tập repair 106 trùng hệt #146/#158) —
REPLAY #161 LÀ REPAIR, KHÔNG PHẢI REPLAY ĐẦY ĐỦ (106 gói mới + 2 nâng
cấp, poll1 PASS 09:31:18Z, md5 `1877b508` byte-identical; dpkg đóng
băng 777 dòng; KHÔNG có replay đầy đủ trên #161) — SỐ THỨ TỰ TOÀN CỤC
REPAIR #158 ĐÃ XÁC ĐỊNH: LÀ #158 (quy ước = số boot; F-219-T5-9 ĐÓNG;
chuỗi repair: #143, #144, #145, #146, #158, #161) — REPLAY #162 ĐÃ
CHẠY XONG (quan sát live: 172 gói + 2 nâng cấp, tập trùng hệt
#153–#157/#160, live 956 = snapshot, POSTBOOT CÓ cờ 11:39:24Z
byte-identical md5 `b44a442e`, receipt == sha256 ledger mới; verdict
chính thức thuộc T5-221; caveat: cửa sổ cài 212 s, chậm nhất từ
trước) — RESEED #162 VỀ 42 s (F-219-T5-3 không tái diễn); LISTS #162
VỀ 39 (F-219-T5-4 là nhiễu một lần) — KHÔNG CÓ REPAIR #159/#160/#162
— W1: 0 VI PHẠM (kiểm gate trong cùng câu lệnh trước mọi lần ghi;
DECODE-MEASURING tuân thủ) — (r)-219 lỗi thời về boot (đợt 220 mở
trên #162, không phải #161); aggregate-219 bản parent ổn định suốt
lượt (71.967 B / `adb1513b`).**
