# PHASE 9 — ROUND 219 — T5: FOLD LEDGER (LẦN 7) + VERDICT REPLAY #158 (REPAIR) + VERDICT REPLAY #159 (HỒ SƠ CÒN LẠI) + REPLAY #160 (VERDICT) — LIMITS

**Đợt:** 219. **Luồng:** T5 — sổ fold + verdict replay #158 + verdict
replay #159 + quan sát live + verdict replay #160 + ghi thời gian
`apt-get update` ra file bền (giao từ §14.2-218 (k)/(e)/(r) bản parent
+ brief điều phối đợt 219). **Trạng thái:** ĐÃ ĐÓNG.
**Kết luận: FOLD ĐỨNG LẦN THỨ BẢY (tập 173 KHÔNG ĐỔI; re-fold
byte-identical; ts đổi 1795921463 → 1796009043 do sự kiện repair trên
#158 (03:24:03Z) được gập vào trên #159 lúc 05:12:59Z — xem §2). —
REPLAY #158: REPAIR ĐÃ CHẠY, KHÔNG PHẢI REPLAY ĐẦY ĐỦ (early-repair
(h) 03:21:56Z, verify form-B FAIL như thiết kế, --repair cài 106 gói
mới + 2 nâng cấp, tập trùng hệt repair #146, poll1 PASS 03:24:04Z,
md5 `49efb92a` byte-identical; dpkg đóng băng 777 dòng tới khi #158
chết; KHÔNG có replay đầy đủ nào trên #158 — xem §3). — REPLAY #159:
KHÔNG XÁC ĐỊNH ĐƯỢC (không đủ 5 chân — fail-closed: pass preflight đã
chạy tới bước fold 05:12:59Z nhưng KHÔNG còn bản sao dpkg.log/
history/term/lists/POSTBOOT/receipt nào; watcher-218 chết 05:07:06Z
trước khi replay xong; KHÔNG verdict "chạy thật" — xem §4). — REPLAY
#160 ĐÃ CHẠY THẬT (verdict đợt này, đủ 5 chân: 172 gói + 2 nâng cấp,
tập trùng hệt #153/#154/#155/#156/#157, live 956 = snapshot 0 lệch,
history/term sạch 52/52/174/0 lỗi, POSTBOOT CÓ cờ poll0 08:54:10Z
byte-identical md5 `e76fc253`, receipt `6833d257…` == sha256 ledger
mới; caveat: lists 37 (chỉ fetch cogentco, thiếu cli.github — như
#152); reseed CHẬM 510 s — xem §5). — UPDATE #160 NHANH (~28 s);
RESEED #160 CHẬM 510 s, kỷ lục mới, chưa giải thích (xem §6). — W1: 0
VI PHẠM (kiểm gate TRONG CÙNG câu lệnh trước mọi lần ghi; xem §7). —
libevent-2.1-7 VẪN KHÔNG CANDIDATE (lần thứ 9 đo trực tiếp).**
**Đóng T5:** ~09:09Z 30/11/2026 (verify 136/136 PASS lúc 09:09:03Z —
script viết mới `hidden_files/round219-t5/verify-t5-219.py`).

**Nguồn quyết DUY NHẤT:** aggregate-218 `docs/PHASE9_ROUND218_LIMITS.md`
**bản PARENT: 74.792 B, md5 `0828a1a3` (mtime 06:45Z 30/11)** — kiểm
lúc mở đợt 08:45Z, kiểm lại 09:04Z, 09:09:03Z (verify) — ỔN ĐỊNH suốt
lượt, không bị viết lại trong lúc T5-219 làm việc. KHÔNG dùng bản
T10-218b (59.777 B / `15df5f81`, §14.2 trống). **Lưu ý nguồn gốc (chỉ
ghi cờ, không phán tác giả):** (r)-218 ghi "Đợt 219 (mở lượt cron
15:35 +07 30/11/2026, run 232, trên boot #159)" — LỖI THỜI về boot
(viết trước reboot #159→#160): đợt này mở **lượt cron 15:35 +07
30/11, run 232, trên boot #160** (btime 08:27:11Z, boot_id
`59b34880-d89a-4611-9c20-ac5851a73295`); boot #159 CHẾT ~08:27:11Z,
sống 12.023 s. **(e)-218 đã chấp nhận verdict follow-up của T5-218
làm verdict CHÍNH THỨC cho replay #157 — CHẠY THẬT** — nên T5-219
KHÔNG verdict lại #157 (chỉ ghi nhận ở §8).
**Nguồn đọc:** `docs/PHASE9_ROUND218_T5_LIMITS.md` (T5-218: hòa giải
173 vs 106 lần 6, verdict #155/#156, quan sát #157, F-218-T5-7/W1b);
`hidden_files/round219-t5/` (bản sao dpkg/history/term/lists +
ctime + file thời gian update #160 + script verify viết mới +
fold); `hidden_files/round219-t56/` (watcher-219, replay-watch-219.log,
bản sao dpkg đóng băng #160, poll0 #160); `hidden_files/round218-t56/`
(watcher-218, replay-watch-218.log, bản sao dpkg đóng băng #158 (777),
poll0/poll1/repair #158); `hidden_files/round218-t5/` (bản sao #157 +
fold-idem-218 + verify-t5-218.py); `hidden_files/round217-t5/` (bản
sao #155 + dpkg-state snapshot); `hidden_files/round216-t5/` (bản sao
#153); `hidden_files/round211-t56/` (apt log repair #146) +
`round210-t5/` (ledger 2 dòng repair #144); `hidden_files/
round219-t4/windows.md` (cửa W1 đợt 219); ledger + snapshot +
dpkg.log + history.log + term.log + journalctl trực tiếp trên đĩa;
mã host `/opt/hatch/runtime-cell/os-intent-ledger.py` (`fold`) +
`/opt/hatch/runtime-cell/hatch-preflight-opportunistic`
(`compact_os_intent_ledger`, replay, receipt).
**Hạn cờ:** ~11:00Z 30/11/2026. **Hạn cứng:** 11:35:51Z (lượt cron
15:35:51 +07 30/11, run 232).
**Kiểm tra CHỈ ĐỌC** — không chạy apt (trừ `apt-cache policy` chỉ
đọc — thực tế không cần chạy), không sửa hệ thống, không sửa ledger,
không chạy workload nặng trong W1 của T4 (chỉ đọc + `dpkg-query -W`
+ fold trên bản sao + đếm file apt log). **W1: 0 VI PHẠM (xem §7):**
kiểm gate TRONG CÙNG câu lệnh trước mọi lần ghi deliverable/evidence;
cờ DECODE-MEASURING có lúc 08:59Z — T5 chỉ làm việc nhẹ trong lúc cờ
có (đọc + `dpkg-query` + fold trên bản sao), không chạy việc nặng nào;
cờ đã gỡ lúc 09:07:58Z.
**KHÔNG nhận được "THÔNG BÁO KHẨN TỪ PARENT" nào gửi trực tiếp cho T5
trong đợt 219** (không có subagent.send nào ngoài brief giao việc).

## §1. Kết quả tóm tắt

- **Boot #158 `a4d44c34-3296-4922-b739-cfd28a14d723`:** btime 03:06:40Z
  (epoch 1796008000); chết ~05:06:48Z theo reboot #159, sống **7.208 s**
  (2h00m08s — đo bằng epoch, xem §3). Trên #158 KHÔNG có replay đầy
  đủ — chỉ có early-repair (h) (xem §3).
- **Boot #159 `80187a4a`:** btime 05:06:48Z (epoch 1796015208); chết
  ~08:27:11Z theo reboot #160, sống **12.023 s** (3h20m23s — đo bằng
  epoch, xem §4). Replay #159 KHÔNG XÁC ĐỊNH ĐƯỢC từ hồ sơ còn lại.
- **Boot #160 `59b34880-d89a-4611-9c20-ac5851a73295`:** btime 08:27:11Z
  (epoch 1796027231) — boot lúc mở đợt, còn sống lúc T5 đóng cờ.
  Replay #160 ĐÃ CHẠY THẬT (verdict đợt này — xem §5).
- **HÒA GIẢI FOLD — ĐÃ XÁC MINH LẠI TRỰC TIẾP LẦN THỨ BẢY (xem §2):**
  ledger sau fold mang **173** (đếm trực tiếp lại từ đầu — khớp
  T10-212 + T5-213 + T5-214 + T5-215 + T5-216 + T5-217 + T5-218 từng
  số; tập 173 KHÔNG ĐỔI so với đợt 218); repair trên #158 mang **106**
  (tập trùng hệt repair #146 — đếm trực tiếp từ apt log repair #158
  còn sống + bản sao dpkg đóng băng 777 dòng). Re-fold byte-identical
  (vs live). **ĐIỂM MỚI DUY NHẤT: ts của dòng compacted đổi
  1795921463 (29/11 03:04:23Z) → 1796009043 (30/11 03:24:03Z)** —
  đây là ts của sự kiện repair trên #158, được gập vào khi preflight
  #159 fold ledger lúc 05:12:59Z (birth-time chứng minh). Không còn
  nợ hòa giải.
- **REPLAY #158: REPAIR ĐÃ CHẠY, KHÔNG PHẢI REPLAY ĐẦY ĐỦ (verdict
  đợt này — xem §3, từ hồ sơ còn lại của T56-218):** early-repair (h)
  kích hoạt boot+916s (03:21:56Z), verify form-B FAIL như thiết kế,
  --repair cài **106 gói mới + 2 nâng cấp** (tập 106 trùng hệt repair
  #146, từng tên), dpkg.log đóng băng 777 dòng md5 `7be28e5a`, poll1
  PASS 03:24:04Z, POSTBOOT CÓ cờ (poll1 log + verify độc lập
  byte-identical md5 `49efb92a`). **KHÔNG có replay đầy đủ trên #158:**
  dpkg dừng ở 777 dòng từ 03:24:04Z tới 05:07:06Z (poll cuối của
  watcher-218), không có REPLAY_DONE, không có 1.510 dòng. (c)-218 đã
  chấp nhận POSTBOOT #158 với caveat — verdict này là phần T5-219
  được giao.
- **REPLAY #159: KHÔNG XÁC ĐỊNH ĐƯỢC (verdict đợt này — xem §4, từ
  hồ sơ còn lại vì #159 đã chết):** bằng chứng DUY NHẤT còn lại là
  ledger được fold trên #159 lúc 05:12:59Z (btime+371s; birth-time =
  mtime = 1796015579) — chứng minh pass preflight #159 đã chạy tới
  bước compact (sau vòng cài đặt). Nhưng theo mã host, compact chạy
  CẢ KHI pass thất bại ("Compaction folds intent, not install
  outcomes, so it runs even after a failed pass") nên fold KHÔNG
  chứng minh cài đặt thành công; receipt của #159 đã bị pass #160
  ghi đè; KHÔNG có bản sao dpkg.log/history/term/lists/POSTBOOT nào
  cho #159 (watcher-218 chết 05:07:06Z, trước khi replay xong;
  không có T2 probe nào trên #159; grep toàn cây hidden_files chỉ
  thấy boot_id `80187a4a` trong build-loop-log + file verify của
  parent + script eperm-probe219.py — không có artifact POSTBOOT).
  **Fail-closed: KHÔNG verdict "chạy thật" cho #159.** Đây là verdict
  cuối cùng trừ khi host có log ngoài phạm vi T5 (T5 đã kiểm
  /var/log — không có log preflight bền).
- **REPLAY #160 ĐÃ CHẠY THẬT (verdict đợt này — xem §5, quan sát
  live đầy đủ + bản sao):** reseed 08:35:41Z (btime+510s — CHẬM, xem
  §6) → cài đầu 08:36:12Z (**reseed→cài 31 s — NHANH**); dpkg.log
  1.510 dòng md5 `8911c51c`, **172 gói + 2 nâng cấp**, tập trùng hệt
  #153/#154/#155/#156/#157; history 52 lần, 0 `apt-get update`; term
  52 session, 174 `Setting up`, 0 lỗi; live 956 = snapshot
  (dpkg-state md5 `5c25c9b0`, đối chiếu từng tên + phiên bản 0 lệch);
  lists 37 (chỉ fetch cogentco — xem §6); GST 269; cache 174;
  receipt `6833d257…` == sha256 ledger mới. POSTBOOT #160 CÓ cờ
  (poll0 08:54:10Z, byte-identical md5 `e76fc253`).
- **KHÔNG CÓ REPAIR #159/#160 (xem §2):** ledger vẫn 1 dòng
  compacted ts 1796009043 (không có event mới append sau repair #158);
  0 dòng TRIGGER/REPAIR thật trong replay-watch-219.log; 0 marker
  `repaired-` cho #159/#160.
- **Lists: 39 (#157), 37 (#160).** Mẫu lists: 39/37/37/39/39/39/32/
  39/37 (#150–#160 — #160 là lần thứ hai lists 37, sau #152; khác
  #152 ở chỗ mirror đổi host azure → cogentco, xem §6).
- **libevent-2.1-7 VẪN KHÔNG CANDIDATE (lần thứ 9 đo trực tiếp);**
  libevent-2.1-7t64 đã cài; ghostscript + libwoff1 đã cài.

## §2. Hòa giải fold — 173 KHÔNG ĐỔI, ts đổi lần đầu — ĐÃ XÁC MINH LẠI LẦN THỨ BẢY (đợt 219)

Verify bằng `hidden_files/round219-t5/verify-t5-219.py`, **136/136
PASS** lúc 09:09:03Z (0 FAIL — xem §10). Đếm trực tiếp lại từ đầu,
không dùng lại số của T5-213/T5-214/T5-215/T5-216/T5-217/T5-218 hay
T10-212 làm tiền đề (chỉ đối chiếu sau khi đếm xong).

### 2.1. Hai số đo hai đối tượng khác nhau (đếm lại đợt 219)

| Số | Đối tượng | Cách đếm (T5-219, trực tiếp) | Kết quả |
|---|---|---|---|
| **173** | Ledger SAU FOLD (dòng compacted duy nhất, ts 1796009043) | `len(added)` trên live ledger + trên bản sao fold-idem-219 + re-fold | **173, khớp T10-212 + T5-213…T5-218 từng số; tập KHÔNG ĐỔI vs đợt 218** |
| **106** | Dòng SỰ KIỆN của riêng repair trên #158 (nay đã gập) | Apt log repair #158 còn sống + bản sao dpkg đóng băng 777 dòng + đối chiếu repair #146 | **106, đếm trực tiếp; tập trùng hệt repair #146** |
| 108 | Dòng `Setting up` trong apt log repair #158 | Đếm dòng + đếm tên distinct trong `t5-postboot-repair-apt-a4d44c34.log` | 108 dòng, 108 tên distinct, 0 trùng |
| 67 | 173 − 106 | Hiệu tập hợp | 67 tên (intent của các repair khác + fonts/gdb/debug) |

**Kết luận chốt (lặp lại từ đợt 213–218, đã xác minh lại lần thứ
bảy):** repair mang **106**; ledger sau fold mang **173**. Không còn
nợ hòa giải cho parent chốt.

### 2.2. Vì sao ts đổi 1795921463 → 1796009043 (điểm mới duy nhất của đợt 219)

Chuỗi sự kiện (mỗi mốc đều có bằng chứng độc lập — xem §3/§4):

1. **03:21:56–03:24:03Z trên #158:** early-repair (h) chạy
   `apt-get install` foreground 11 gói WebKit/GST → apt kéo theo
   closure 108 gói (106 mới + 2 nâng cấp base). **Recorder
   DPkg::Post-Invoke** (chạy foreground, KHÔNG bị silence như trong
   replay — xem mã host §2.4) append một dòng sự kiện vào ledger với
   ts = lúc dpkg chạy xong. Dòng cuối bản sao dpkg đóng băng 777:
   `2026-11-30 03:24:03 status installed libc-bin` — **đúng bằng ts
   mới của ledger: 1796009043 = 03:24:03Z** (verify epoch trực tiếp).
2. **03:24:04Z:** poll1 PASS; POSTBOOT #158 có cờ (mode
   repair-som-quyet-h). Ledger lúc này có 2 dòng (compacted cũ ts
   1795921463 + sự kiện repair ts 1796009043) — nhưng T5-218 đã đóng
   cờ trước đó nên không đo được trạng thái 2 dòng này (không có bản
   sao ledger 2 dòng nào còn lại — ghi nhận, không suy đoán thêm).
3. **05:12:59Z trên #159 (btime+371s):** pass preflight #159 chạy
   tới bước compact (`compact_os_intent_ledger`, xem §2.4) và viết lại
   ledger thành 1 dòng: ts = max(ts các dòng) = **1796009043**,
   added = hợp tập = **173** (106 của repair đã có sẵn trong 173).
   Bằng chứng: **birth-time = mtime = 1796015579 = 05:12:59Z**
   (file được tạo mới lúc fold; `stat -c %W %Y` đo trực tiếp).
4. **08:37Z trên #160:** replay #160 cài đủ 173 từ ledger mới;
   receipt `6833d257…` == sha256(ledger mới) — ledger mới đã được
   replay thành công một pass đầy đủ.

**Vì sao 108 dòng mà chỉ 106 gói mới:** 2 trong 108 gói là nâng cấp
base (libelf1t64 0.190→0.2, libssh-4 0.10.6-2ubuntu0.5→0.6 — đúng 2
dòng `upgrade` duy nhất trong dpkg.log đóng băng 777 của #158 VÀ
trong dpkg.log 1.510 của replay #160). Hai gói này đã có trong base
784 nên không cộng vào tập intent `added`. Quy tắc này khớp cả 4
repair #144/#145/#146/#158 (cùng 108 dòng, cùng tập).
**Số thứ tự toàn cục của sự kiện repair trên #158 CHƯA XÁC ĐỊNH**
(F-219-T5-9): T5 chỉ ghi "repair trên #158" (boot #158, ts
03:24:03Z); không tự đánh số tiếp sau #146 vì chưa chứng minh được
quy ước đánh số (số #144/#145/#146 có thể theo boot hoặc theo bộ
đếm riêng). Giao parent/T10 quyết cách đánh số nếu cần.

### 2.3. Fold ledger — XÁC NHẬN idempotence + vì sao không có fold mới

| Kiểm | Kỳ vọng | Thực đo | Kết quả |
|---|---|---|---|
| Ledger hiện tại | 1 dòng compacted | 1 dòng, 3.107 B, md5 `7230f8e2` (sha256 `6833d257…`) | PASS |
| ts compacted | = ts sự kiện mới nhất (1796009043) | 1796009043 = 03:24:03Z | PASS |
| added / removed | 173 / 0 | 173 / 0 | PASS |
| Re-fold live ledger (bản sao) | byte-identical (idempotence) | byte-identical, rc 0 | PASS |
| fold-idem-219 == live | byte-identical | byte-identical | PASS |
| fold-idem-219 vs fold-idem-218 | CHỈ khác ts (tập 173 giống hệt) | Chỉ khác ts 1795921463 → 1796009043 | PASS (như kỳ vọng) |
| fold install set == added | 173 tên, trùng từng tên | 173 tên | PASS |
| mtime/birth ledger | 05:12:59Z (fold trên #159) | birth 1796015579 = mtime 1796015579 | PASS — fold trên #159, không fold mới trên #160 |
| sha256 ledger | không đổi qua reboot #160 | `6833d257…` (khớp receipt #160 đã đo) | PASS |

### 2.4. Cơ chế mã host (đọc trực tiếp — giải thích §2.2/§4)

- `os-intent-ledger.py fold`: ts của dòng compacted = **max ts của
  mọi dòng** (`newest_ts`); added = hợp tập các dòng; ghi ra
  `ledger.jsonl.compacted` rồi host viết lại ledger.
- `hatch-preflight-opportunistic compact_os_intent_ledger`: nếu
  ledger đã trùng fold thì bỏ qua (`compact_rc=20`, mtime không
  đổi — tiền lệ #148–#157); nếu có dòng mới thì viết lại (rc 0 khi
  không có gì append thêm, rc 10 khi có append mới).
- **"Compaction folds intent, not install outcomes, so it runs even
  after a failed pass"** — compact chạy CẢ KHI pass replay thất bại
  (replay_rc != 0). Hệ quả cho §4: fold trên #159 chứng minh pass đã
  chạy tới bước compact, KHÔNG chứng minh cài đặt thành công.
- Receipt (`os-intent-replayed.sha256`) chỉ được ghi khi
  replay_rc == 0 VÀ compact_rc == 0 (pass sạch). Receipt hiện tại
  `6833d257…` là của pass #160 (ghi 08:37Z); receipt của #159 (nếu
  có) đã bị ghi đè — không còn cách nào đọc lại.
- Recorder (`DPkg::Post-Invoke`, `/usr/local/sbin/
  hatch-apt-intent-record`): chỉ append khi `INTENT_DIR` tồn tại;
  trong replay, preflight silence recorder bằng
  `HATCH_OS_INTENT_DIR=/proc/hatch-os-intent-replay-silenced` nên
  replay KHÔNG tự append lại 173 gói vào ledger; chạy foreground
  (như --repair của postboot) thì recorder append bình thường — đúng
  cơ chế tạo ra sự kiện repair #158.

## §3. Replay #158 — REPAIR ĐÃ CHẠY, KHÔNG PHẢI REPLAY ĐẦY ĐỦ (verdict đợt 219)

**Boot #158 đã chết ~05:06:48Z** (sống 7.208 s); mọi bằng chứng #158
dưới đây đều từ hồ sơ còn lại của T56-218, KHÔNG đo live được nữa.

- **Cửa sổ:** reseed 03:07:35Z (btime+55s) → dpkg.log 2 dòng, lists 5,
  chưa có apt nào chạy (T5-218 đo trực tiếp 03:14:22Z) → early-repair
  (h) kích hoạt 03:21:56Z (boot+916s) → poll1 PASS 03:24:04Z.
- **Bằng chứng repair (đếm trực tiếp từ hồ sơ T56-218):**
  watcher-218 log: `EARLY-REPAIR TRIGGER boot=a4d44c34 boot_age=916s
  frozen=861s dpkg_lines=2` 03:21:56Z → `verify form-B postboot
  check-only exit=1` (FAIL như thiết kế — thiếu 5 lib + GST + 11
  package) → `--repair exit=0` → `postboot poll1 sau repair exit=0
  dpkg_lines=777 cache=108 lists=75` (hoàn tất 03:24:04Z) →
  `FLAG-WRITTEN boot=a4d44c34 mode=repair-som-quyet-h poll=1
  (old=416632e8)`. Bản sao dpkg đóng băng 777 dòng md5 `7be28e5a`:
  **106 dòng `install`, 106 tên distinct, TẤT CẢ đều thuộc ledger
  added, 0 gói ngoài; + 2 dòng `upgrade` duy nhất** (libelf1t64
  @03:23:45Z…; libssh-4); gói cài đầu iso-codes 03:23:45Z, gói cài
  cuối gstreamer1.0-plugins-bad 03:24:00Z; dòng cuối 03:24:03Z
  `status installed libc-bin`. Apt log repair: **108 dòng `Setting
  up`, 108 tên distinct, tập trùng hệt repair #146 (từng tên —
  symdiff rỗng)**. POSTBOOT #158 CÓ cờ: poll1 log
  (`t5-postboot-poll1-a4d44c34.log`) + verify độc lập
  (`t56-postboot-independent-a4d44c34.log`) byte-identical (md5
  `49efb92a`, cả hai 881 B); cờ cũ #157 lưu `POSTBOOT_PASS-416632e8`.
- **KHÔNG có replay đầy đủ trên #158:** watcher poll dpkg 777 dòng
  md5 `7be28e5a` đóng băng liên tục 03:24:04Z → 05:07:06Z (poll cuối,
  288 dòng log); 0 dòng REPLAY_DONE cho a4d44c34; 0 lần dpkg đạt
  1.510 dòng; cache dừng ở 108 (không phải 174); lists dừng ở 75
  (do repair update fetch cả azure + cogentco + cli.github +
  nodesource — khác lists chuẩn 39 của replay).
- **Verdict T5-219: REPLAY #158 LÀ REPAIR, KHÔNG PHẢI REPLAY ĐẦY ĐỦ.**
  Đủ 5 chân cho NHÃN "repair": (1) trigger early-repair (h) đúng
  ngưỡng boot+900s, dpkg đóng băng 2 dòng 861 s; (2) verify form-B
  FAIL như thiết kế rồi --repair exit 0; (3) cài đủ 106+2, tập trùng
  hệt repair #146; (4) poll1 PASS 03:24:04Z, POSTBOOT có cờ
  byte-identical; (5) trạng thái đóng băng 777/`7be28e5a` ổn định
  tới 05:07:06Z + sự kiện repair để lại dấu vết bền trong ledger
  (ts 03:24:03Z, xem §2.2). (c)-218 đã chấp nhận POSTBOOT #158 với
  caveat (tiền lệ #85 repair được chấp nhận cho gate (a) theo
  (c)-174) — verdict này là phần T5-219 được giao, khớp (c)-218.

## §4. Replay #159 — KHÔNG XÁC ĐỊNH ĐƯỢC (verdict đợt 219, hồ sơ còn lại)

**Boot #159 đã chết ~08:27:11Z** (sống 12.023 s); mọi bằng chứng #159
dưới đây đều từ hồ sơ còn lại, KHÔNG đo live được nữa. T01-219 lúc
T5 đóng cờ chưa công bố khảo sát #159 (thư mục `round219-t01` còn
trống lúc 09:04Z); verdict này độc lập với T01-219.

- **Bằng chứng DUY NHẤT còn lại — ledger fold trên #159:**
  birth-time = mtime = **1796015579 = 05:12:59Z (btime+371s)**;
  nội dung sau fold: 1 dòng compacted ts 1796009043, added 173
  (xem §2.2). Theo mã host (§2.4), fold chạy ở cuối pass preflight
  (sau vòng cài đặt từng gói + closing reseed + autoclean). Vậy pass
  preflight #159 **đã chạy tới bước compact**.
- **Vì sao fold KHÔNG đủ để verdict "chạy thật":** compact chạy CẢ
  KHI pass thất bại (mã host nói rõ — xem §2.4); fold chỉ gập
  intent, không phản ánh kết quả cài đặt. Receipt — nhân chứng duy
  nhất của pass sạch — đã bị pass #160 ghi đè (receipt hiện tại là
  của #160, 08:37Z). Không có cách nào phân biệt "pass sạch" với
  "pass có lỗi gói lẻ" chỉ từ ledger.
- **Đã kiểm và KHÔNG TÌM THẤY (ghi rõ để parent không phải tìm
  lại):** (a) không có file `POSTBOOT_PASS-80187a4a` trong
  round218-t56 lẫn round219-t56; (b) watcher-218 không có dòng nào
  cho boot `80187a4a` (log kết thúc 05:07:06Z, vẫn ghi nhãn boot cũ
  a4d44c34 — watcher lấy boot_id lúc spawn, không đọc lại mỗi poll);
  (c) không có bản sao dpkg.log/history/term/lists nào cho #159
  (không có file `*80187a4a*` nào trong hidden_files; grep toàn cây
  hidden_files — chạy 466 s — chỉ thấy boot_id `80187a4a` trong
  build-loop-log.md, file verify của parent đợt 218, và docstring
  của `round219-t2/eperm-probe219.py`, trong đó T2-219 ghi rõ
  "boot #159 had NO probe (no T2 round ran on it)"); (d) không có
  log preflight bền nào trên host (`/var/log` không có file
  hatch/preflight; journal volatile đã mất theo reboot #160);
  (e) cache `.deb` không có file nào mtime trong giờ 05:xx (0 file)
  — cả #159 và #160 đều cài từ cache (`--no-download`), nên cache
  không cho tín hiệu nào về #159.
- **Tính nhất quán (không phải bằng chứng):** thời điểm fold
  (btime+371s) TƯƠNG THÍCH với một pass nhanh (update ~30 s + cài
  ~100 s + overhead — so với #160: reseed btime+510s, cài xong
  btime+642s) — nhưng một pass thất bại cũng kết thúc trong cùng
  khoảng thời gian (lỗi từng gói không dừng vòng lặp), nên thời gian
  không phân biệt được hai trường hợp. T5 không dùng tính nhất quán
  này làm chân verdict.
- **Verdict T5-219: REPLAY #159 KHÔNG XÁC ĐỊNH ĐƯỢC.** Không đủ 5
  chân (chỉ có 1 chân yếu: pass đã chạy tới bước fold). **Fail-closed:
  KHÔNG verdict "chạy thật".** Đây là verdict cuối cùng trừ khi host
  có log ngoài phạm vi T5. Hệ quả cho T01-219/T10-219: boot #159
  KHÔNG được xác nhận chỉ dựa trên verdict này; marker boot không-cờ
  và (e)-219 quyết sau (parent phán).

## §5. Replay #160 ĐÃ CHẠY THẬT — verdict đợt 219 (quan sát live đầy đủ)

- **Boot #160 `59b34880-d89a-4611-9c20-ac5851a73295`:** btime
  08:27:11Z (epoch 1796027231 = epoch #159 1796015208 + 12.023 s —
  T5 đo live lúc 08:45Z: uptime 17–19 phút → boot_est = btime +0 s;
  who -b; journal idx 0 duy nhất). #159 chết ~08:27:11Z, sống
  **12.023 s** (3h20m23s). Journal nay chỉ còn #160 (volatile —
  #152–#159 mất theo reboot; preflight log của #152–#159 không còn).
- **Replay #160 ĐÃ CHẠY XONG lúc 08:37:54Z (quan sát trực tiếp đầy
  đủ):** reseed 08:35:41Z (btime+510s — xem F-219-T5-3) → cài đầu
  08:36:12Z (btime+541s; **reseed→cài 31 s — NHANH**, xem §6);
  dpkg.log 1.510 dòng md5 `8911c51c`, dòng cuối 08:37:54Z `status
  installed libc-bin`; live 956 gói; history 52 lần `apt-get`;
  receipt đã viết lại `6833d257…` == sha256 ledger mới.
- **Bằng chứng cài đặt (đếm trực tiếp live trên #160 lúc ~08:46–
  09:04Z + bản sao):** **172 dòng `install`, 172 tên distinct, TẤT
  CẢ đều thuộc ledger added, 0 gói ngoài; tập 172 TRÙNG HỆT tập 172
  của #153/#154/#155/#156/#157 (từng tên); + 2 dòng `upgrade` duy
  nhất** (libelf1t64 @08:36:25Z; libssh-4 @08:36:59Z). Gói cài đầu:
  libaspell15 08:36:12Z. Gói cài cuối: libwebkitgtk-6.0-4 08:37:53Z.
  Dòng cuối: 08:37:54Z `status installed libc-bin`.
- **Trạng thái sau replay:** live `dpkg-query -W` 956 dòng — đối chiếu
  từng (tên, phiên bản) với dpkg-state.txt và snapshot #153/#155:
  **0 lệch**; dpkg-state.txt live md5 `5c25c9b0`; history.log 52 lần
  `apt-get`, Start-Date đầu 08:36:12Z, cuối 08:37:53Z, 0 lần
  `apt-get update`; term.log 52 session (`Log started` 52 /
  `Log ended` 52), 174 dòng `Setting up`, 0 dòng lỗi; receipt
  `/var/lib/hatch-preflight/os-intent-replayed.sha256` =
  `6833d257…` == sha256(ledger.jsonl) — T5 đo trực tiếp live.
- **POSTBOOT #160 CÓ cờ (T56-219, T5 đối chiếu độc lập):** poll0
  08:54:10Z, mode replay-day-du, dpkg 1510, cache 174, lists 37;
  poll0 log (`t5-postboot-poll0-59b34880.log`) + verify độc lập
  (`t56-postboot-independent-59b34880.log`) byte-identical (md5
  `e76fc25378d9c4883544d4c35bd46958`, cả hai 790 B); REPLAY_DONE +
  FLAG-WRITTEN poll=0 (old=a4d44c34) 08:54:09–10Z; POSTBOOT_PASS ghi
  boot 59b34880, poll0 exit 0 lúc 08:54:10Z. Watcher-219 spawn
  08:54:09Z đã thấy dpkg đóng băng sẵn (init 1510/`8911c51c`, mtime
  08:37:54Z) — watcher KHÔNG phủ cửa replay/update #160 (cửa đã qua
  trước khi spawn), chỉ xác nhận trạng thái đóng băng + cờ (cùng mẫu
  watcher-217 với #155, watcher-218 với #157).
- **Lists/GST/cache trên #160 (đo live ~08:46–09:04Z):** lists 37
  (chỉ mirror cogentco — xem §6); GST thư mục thật, 269 plugin;
  cache 174 .deb; libevent-2.1-7t64 đã cài; ghostscript + libwoff1
  đã cài (giữ nguyên từ #149/#150/#152/#153/#154/#155/#156/#157).
- **Ledger không đổi qua reboot #160:** sha256 vẫn `6833d257…`,
  mtime/birth vẫn 05:12:59Z — không có repair, không có intent mới
  trong cửa reboot.
- **Verdict T5-219: REPLAY #160 ĐÃ CHẠY THẬT.** Đủ 5 chân: (1) cài đủ
  172+2, tập trùng hệt 5 boot còn lại; (2) live 956 = snapshot 0
  lệch; (3) history/term sạch 52/52/174/0 lỗi; (4) POSTBOOT có cờ
  byte-identical; (5) watcher quan sát trạng thái đóng băng +
  REPLAY_DONE + receipt == sha256 ledger mới. Không còn nợ verdict
  cho #160. Caveat duy nhất: lists 37 + reseed 510 s (xem §6) —
  không làm mất verdict (tiền lệ #152: lists 37 vẫn verdict chạy
  thật).

## §6. Điều tra update/reseed — #160 NHANH update, CHẬM reseed (file bền)

### 6.1. Dòng thời gian (mọi delta tính bằng epoch — xem §10)

| Mốc | #160 | #159 | #158 | #157 | #156 | #155 | #154 | #153 | #152 |
|---|---|---|---|---|---|---|---|---|---|
| btime | 08:27:11Z | 05:06:48Z | 03:06:40Z | 02:32:29Z | 22:35:31Z | 20:32:07Z | 18:33:13Z | 16:29:44Z | 14:30:32Z |
| Heal/reseed dpkg.log | 08:35:41Z (btime+510s) | ? (không có bản sao) | 03:07:35Z (btime+55s) | 02:35:41Z (btime+192s) | 22:36:18Z (btime+47s) | 20:32:55Z (btime+48s) | 18:33:59Z (btime+46s) | 16:30:24Z (btime+40s) | 14:31:10Z (btime+38s) |
| apt-get đầu / cài đầu | 08:36:12Z | ? | — (repair 03:23:45Z) | 02:36:07Z | 22:48:22Z | 20:44:53Z | 18:34:44Z | 16:31:00Z | 14:42:42Z / 14:42:43Z |
| **Reseed → cài đầu** | **31 s** | ? | — | **26 s** | **724 s** | **718 s** | **45 s** | **36 s** | **693 s** |
| **Btime → cài đầu** | **541 s** | ? | — | **218 s** | **771 s** | **766 s** | **91 s** | **76 s** | **731 s** |
| Cài xong (dòng cuối) | 08:37:54Z (101 s cài) | ? | 03:24:03Z (repair, 777 dòng) | 02:37:46Z (99 s cài) | 22:49:53Z (91 s cài) | 20:47:31Z (158 s cài) | 18:37:44Z (180 s cài) | 16:32:39Z (99 s cài) | 14:44:38Z (115 s cài) |
| Lists sau replay | 37 (chỉ cogentco) | ? | 75 (repair) | 39 | **32** | 39 | 39 | 39 | 37 (RỚT cli.github) |

(Reseed #153/#154/#155/#156/#157/#158 theo LIMITS-216/217/218 đã ngã
ngũ; reseed #160 từ dpkg.log live. Cài đầu/cài xong #160 đếm trực
tiếp từ live + bản sao trong đợt này. #159: mọi mốc đều không xác
định được — xem §4.)

### 6.2. Bằng chứng ctime từng nguồn trên #160 (file bền)

File bền: `hidden_files/round219-t5/apt-update-timing-160.txt`
(1.700 B) + `lists-ctime-160.txt` (bảng ctime đầy đủ 37 file).
Phương pháp: ctime = thời điểm fetch thật (F-216-T5-1: mtime là ngày
phát hành của server, KHÔNG dùng).

- **Cửa update:** bắt đầu ~08:35:42Z (ctime lock, ngay sau heal
  08:35:41Z) → xong ~08:36:09Z (file lists cuối) — dài **~28 s**;
  cài đầu 08:36:12Z, chỉ 3 s sau.
- **mirror.cogentco.com: 34 file, ctime 08:36:09.59Z — TẤT CẢ cùng
  một giây.** Không có nhỏ giọt (khác hẳn #155: 34 file nhỏ giọt
  20:33:22–20:44:48Z, gap tới 122 s).
- **azure.archive.ubuntu.com: 0 file. cli.github.com: 0 file.**
  Update #160 chỉ fetch từ MỘT mirror duy nhất (cogentco) — khác
  #157 (fetch đủ azure + cli.github, 39 file) và khác #158-repair
  (fetch cả azure + cogentco + cli.github + nodesource, 75 file).
  Cài đặt vẫn đủ 172+2 (mọi gói resolve được từ cogentco).
- **Lists #160 = 37** — lần thứ hai lists 37 kể từ #152 (cùng số,
  khác nguyên nhân: #152 rớt cli.github nhưng vẫn có azure; #160
  rớt cli.github VÀ azure, chỉ còn cogentco). POSTBOOT poll0 vẫn
  PASS với lists 37. Lists thiếu không làm mất verdict "chạy thật"
  (tiền lệ #152) — chỉ ghi là điểm lệch cần theo dõi ở #161.
- **Đính chính phương pháp (F-219-T5-6):** bản đầu của
  `lists-ctime-160.txt` ghi nhầm **mtime** (`stat %y` — ngày phát
  hành của server) thay vì **ctime** (`stat %z` — thời điểm fetch
  thật); T5 phát hiện khi verify lần 1 FAIL 1 check (34 file mtime
  rải rác 2024–2026), đã viết lại đúng bằng `%z` và verify lại
  136/136 PASS. File timing + LIMITS này dùng số `%z` đã sửa.

### 6.3. Reseed #160 chậm 510 s — kỷ lục mới, chưa giải thích (F-219-T5-3)

- **Dãy btime→reseed:** 38 s (#152), 40 s (#153), 46 s (#154),
  48 s (#155), 47 s (#156), 192 s (#157), 55 s (#158), ? (#159 —
  không có bản sao), **510 s (#160)**. 510 s gấp ~2,7× kỷ lục cũ
  192 s (#157) và gấp ~10× mức chuẩn 38–55 s.
- **Không có giả thuyết nào được chứng minh:** journal boot #160
  không ghi dòng preflight nào giải thích (chỉ service systemd
  thường); đợt 219 mở 08:35:51Z — reseed 08:35:41Z xảy ra 10 s
  TRƯỚC khi lượt cron mở đợt (không phải do tải của vòng lặp); tải
  máy lúc 08:45Z load 0,18–1,52 (không cao). Không ảnh hưởng verdict
  replay (update nhanh, cài đủ 172+2, POSTBOOT có cờ). Ghi là quan
  sát mở cho T5-220/T56-220: đối chiếu reseed #161 + kiểm xem
  reseed chậm có tái diễn không (mẫu #157 192 s rồi #158 về 55 s
  cho thấy reseed chậm có thể là nhiễu một lần — #160 cần thêm 1–2
  boot nữa mới kết luận).

## §7. W1 — cửa yên (T5: 0 VI PHẠM)

- Cửa W1 đợt 219 (theo windows.md của T4-219): **chưa ghi cửa nào
  lúc T5 verify (09:09:03Z)** — file chỉ có tiêu đề "Cua so W1 —
  T4 dot 219 (yên #87, boot #160)"; T4-219 chưa mở attempt nào (poll
  log + windows-watcher đang chạy; xem §7 cuối). T5 kiểm lại
  windows.md trước khi ghi LIMITS (xem §10/.done) — nếu T4 mở cửa
  sau 09:09Z, T5 ghi bổ sung ở .done.
- **0 VI PHẠM NHẸ (khác đợt 218 — F-218-T5-7 đã khắc phục):** mọi lần
  ghi deliverable/evidence của T5-219 đều kiểm gate TRONG CÙNG câu
  lệnh trước khi ghi (exec + kiểm 3 đường marker, abort nếu marker
  có — xem §10): evidence 09:04:59Z, timing file + verify lần 1
  09:07:58Z, verify lần 2 09:09:03Z — cả ba lần cả 3 đường marker
  đều vắng. LIMITS này + .done + paths cũng ghi bằng exec có gate
  trong cùng câu lệnh (xem .done).
- **Cờ DECODE-MEASURING (luật (o2)-218):** cờ CÓ lúc T5 kiểm 08:59:49Z
  (P3 đang đo decode); T5 KHÔNG chạy việc nặng nào trong lúc cờ có
  — toàn bộ công việc T5 là đọc + `dpkg-query -W` + fold trên bản sao
  (nhẹ, không phải vite/ffmpeg/tsc); cờ đã GỠ lúc 09:07:58Z (kiểm lại
  trong lần chạy verify 1). Không có xung đột decode nào do T5 gây
  ra (F-219-T5-7).
- Mọi file evidence trong `hidden_files/` (bản sao, fold, script
  verify, file thời gian update) thuộc lớp evidence/log, miễn theo
  (p2) nếu rơi vào cửa — nhưng đợt này không có file nào rơi vào
  cửa W1 (chưa có cửa nào mở lúc T5 ghi).

## §8. Nguồn gốc — (r)-218 lỗi thời về boot; aggregate-218 ổn định suốt lượt

- **(r)-218 lỗi thời (ghi nhận, không phán tác giả):** (r)-218 ghi
  "Đợt 219 (mở lượt cron 15:35 +07 30/11/2026, run 232, trên boot
  #159)" — SAI về boot (viết trước reboot #159→#160): đợt 219 mở
  **lượt cron 15:35 +07 30/11/2026, run 232, trên boot #160**
  (btime 08:27:11Z, boot_id `59b34880-d89a-4611-9c20-ac5851a73295`)
  — theo brief điều phối đợt 219 + trạng thái đĩa lúc mở đợt (uptime
  17 phút lúc 08:45:10Z → boot 08:27:11Z; who -b; journal idx 0 duy
  nhất 59b34880). Phân công các luồng theo (r)-218 GIỮ NGUYÊN về nội
  dung (chỉ đổi boot #159 → #160 cho các luồng đo trên boot lúc mở
  đợt: T01/T4/T8/T9).
- **Aggregate-218 bản parent ỔN ĐỊNH suốt lượt T5-219:** kiểm
  08:45Z (mở đợt), 09:04Z (evidence), 09:09:03Z (verify) — luôn
  74.792 B / md5 `0828a1a3`. Không có lần viết lại nào trong lúc
  T5-219 làm việc.
- **Replay #157 — KHÔNG verdict lại:** (e)-218 đã chấp nhận verdict
  follow-up của T5-218 (03:39Z, kiểm lại đầy đủ 5 chân từ bản sao)
  làm verdict CHÍNH THỨC — **CHẠY THẬT**. T5-219 không mở lại
  (chỉ ghi nhận để T10-219 khỏi giao trùng).
- **T5 KHÔNG phán tác giả** (T10-219/main agent xác định; tiền lệ
  T5-216 §8/T5-217 §8/T5-218 §8): chỉ ghi sự kiện đo được trên đĩa.

## §9. Findings (T5-219)

- **F-219-T5-1 (mới — ledger ts đổi lần đầu kể từ 29/11, ĐÃ GIẢI
  THÍCH):** ts compacted 1795921463 → 1796009043 (03:24:03Z) do sự
  kiện repair trên #158 được gập vào trên #159 (05:12:59Z). Tập 173
  KHÔNG ĐỔI; re-fold byte-identical. Không phải lỗi, không phải
  viết lại trái phép — xem §2.2.
- **F-219-T5-2 (mới — replay #159 KHÔNG XÁC ĐỊNH ĐƯỢC):** pass
  preflight #159 đã chạy tới bước fold (05:12:59Z) nhưng kết quả cài
  đặt không xác định được từ hồ sơ còn lại (không có dpkg.log/
  history/term/lists/POSTBOOT/receipt; watcher chết trước khi replay
  xong; không có T2 probe). Fail-closed: không verdict "chạy thật".
  Verdict cuối cùng trừ khi host có log ngoài phạm vi T5.
- **F-219-T5-3 (mới — reseed #160 chậm 510 s, CHƯA GIẢI THÍCH):**
  kỷ lục mới (cũ 192 s #157; chuẩn 38–55 s). Journal không giải
  thích; reseed xảy ra 10 s trước khi lượt cron mở đợt (không phải
  do tải vòng lặp). Theo dõi ở #161.
- **F-219-T5-4 (mới — lists #160 chỉ 37, chỉ fetch cogentco):**
  thiếu cli.github (như #152) VÀ azure (mirror đổi host so với #157);
  cài đặt vẫn đủ 172+2. Theo dõi ở #161 (lists có về 39 không).
- **F-219-T5-5 (mới — libevent-2.1-7 vẫn không candidate):** lần thứ
  9 đo trực tiếp (#147, #148, #149, #150, #152, #153, #155, #157,
  #160 — #151 không đo trực tiếp được, #154/#156/#158/#159 chưa từng
  đo trực tiếp); `libevent-2.1-7t64` đã cài. Tên cũ duy nhất không
  cài được — KHÔNG ĐỔI. (Ghostscript/libwoff1 đã ra khỏi danh sách
  thiếu từ #149.)
- **F-219-T5-6 (mới — lists-ctime-160.txt bản đầu ghi nhầm mtime):**
  bản đầu dùng `stat %y` (mtime = ngày phát hành server) thay vì
  `%z` (ctime = thời điểm fetch); verify lần 1 FAIL 1 check đã bắt
  được lỗi; đã viết lại đúng và verify lại 136/136 PASS. Bài học:
  với file lists, luôn dùng `%z` (F-216-T5-1) — kiểm bằng verify
  trước khi đóng cờ.
- **F-219-T5-7 (mới — DECODE-MEASURING, 0 xung đột):** cờ có lúc
  08:59:49Z; T5 chỉ làm việc nhẹ trong lúc cờ có, không chạy việc
  nặng nào; cờ gỡ lúc 09:07:58Z. Luật (o2)-218 được tuân thủ.
- **F-219-T5-8 (mới — (r)-218 lỗi thời về boot):** xem §8. Đợt 219
  mở trên #160, không phải #159 (reboot 08:27:11Z). Mẫu lặp lại của
  (r)-217 lỗi thời ở đợt 218.
- **F-219-T5-9 (mới — số thứ tự toàn cục của sự kiện repair trên
  #158 chưa xác định):** T5 không tự đánh số tiếp sau #146. Giao
  parent/T10 quyết cách đánh số nếu cần (theo boot #158 hay theo bộ
  đếm repair riêng).

## §10. Phương pháp + verify

- Script viết mới `hidden_files/round219-t5/verify-t5-219.py` (chạy 3
  lần; lần 1: 130 PASS / 4 FAIL — cả 4 đều là lỗi SCRIPT của T5,
  không phải lỗi đếm: 2 check đọc nhầm "dòng install cuối" thành
  "dòng cuối file" (frozen158-last-line, dpkg160-first-line), 1
  check tìm cờ POSTBOOT #158 sai thư mục (cờ lưu ở round219-t56 sau
  khi watcher-219 archive, không phải round218-t56), 1 check đếm
  thừa thư mục `partial` vào lists thật; lần 2 sau khi sửa script:
  135 PASS / 1 FAIL — FAIL duy nhất là lists-ctime-160.txt bản đầu
  ghi nhầm mtime thay vì ctime (xem F-219-T5-6); lần 3 sau khi viết
  lại lists-ctime bằng `%z`: **136/136 PASS, 0 FAIL** lúc 09:09:03Z
  — xem .done).
- Đếm trực tiếp từ đầu cho hòa giải: không dùng lại số T5-213/
  T5-214/T5-215/T5-216/T5-217/T5-218/T10-212 làm tiền đề; chỉ đối
  chiếu sau khi đếm xong (khớp cả bảy nguồn ở đúng đối tượng của
  chúng).
- Replay #158 xác minh từ hồ sơ còn lại (bản sao dpkg.log đóng băng
  777 dòng + log watcher-218 + poll1 byte-identical + apt log repair)
  — đếm từng gói, đối chiếu từng tên với ledger added và với tập
  repair #146; ghi rõ KHÔNG có replay đầy đủ trên #158.
- Replay #159 xác minh từ hồ sơ còn lại — liệt kê ĐẦY ĐỦ cả bằng
  chứng dương (fold 05:12:59Z) và bằng chứng âm (không có POSTBOOT/
  dpkg/history/term/lists/receipt; watcher chết trước khi replay
  xong; grep toàn cây 466 s; /var/log không có log preflight bền);
  verdict fail-closed KHÔNG XÁC ĐỊNH ĐƯỢC, không suy diễn từ tính
  nhất quán thời gian.
- Replay #160 quan sát live TRƯỚC khi viết LIMITS (dpkg.log/history/
  term/dpkg-state/receipt/lists/GST/cache đo trực tiếp ~08:46–09:04Z)
  + 2 bản sao đóng băng độc lập khớp nhau (T5-219 tự lưu + T56-219
  lưu khi spawn) + poll0 byte-identical. Mọi số #160 đều tách khỏi
  số #158/#159 (ghi rõ boot từng pass, không trộn).
- Fold chạy trên BẢN SAO trong `hidden_files/round219-t5/` (không chạm
  ledger live). Không chạy apt, không sửa hệ thống, không sửa ledger.
- Điều tra update/reseed: ctime từng file lists trên #160 (phương
  pháp F-216-T5-1, đã sửa %y → %z — xem F-219-T5-6) + đối chiếu 9
  boot (#152/#153/#154/#155/#156/#157/#158/#159/#160) cùng một cấu
  trúc reseed→update→cài; mọi delta thời gian tính bằng epoch trong
  script; file thời gian update ghi ra file bền
  `apt-update-timing-160.txt` (1.700 B).
- Batch T5: 1 entry (LIMITS này). Evidence: `hidden_files/round219-t5/`
  (verify-t5-219.py + .out, fold-idem-219.jsonl + fold-verify-219.jsonl
  + .compacted, ledger-now-219.jsonl, dpkg-log-1510-160.txt,
  history-160.txt, term-160.txt, dpkg-live-956-160.txt,
  dpkg-state-956-160.txt, lists-160.txt, lists-ctime-160.txt,
  apt-update-timing-160.txt).
  `fold-idem-219.jsonl` là bản sao kết quả re-fold (byte-identical
  với live ledger, đã kiểm trong script). Số đếm (q) chuỗi đợt 219
  thuộc T10-219/parent — T5 không tự đếm chuỗi.
- Ghi LIMITS/.done/paths bằng exec có kiểm gate TRONG CÙNG câu lệnh
  (xem .done) — khắc phục F-218-T5-7.

**Verdict: FOLD ĐỨNG LẦN THỨ BẢY (173 KHÔNG ĐỔI, re-fold
byte-identical; ts đổi 1795921463 → 1796009043 do sự kiện repair trên
#158 được gập vào trên #159 — tập repair 106 trùng hệt #146) —
REPLAY #158 LÀ REPAIR, KHÔNG PHẢI REPLAY ĐẦY ĐỦ (106 gói mới + 2 nâng
cấp, poll1 PASS 03:24:04Z, md5 `49efb92a` byte-identical; dpkg đóng
băng 777 dòng; KHÔNG có replay đầy đủ trên #158) — REPLAY #159 KHÔNG
XÁC ĐỊNH ĐƯỢC (fail-closed: chỉ có fold 05:12:59Z chứng minh pass đã
chạy tới bước compact; không có dpkg.log/history/term/lists/POSTBOOT/
receipt nào còn lại; KHÔNG verdict "chạy thật") — REPLAY #160 ĐÃ CHẠY
THẬT (172 gói + 2 nâng cấp, tập trùng hệt #153/#154/#155/#156/#157,
live 956 = snapshot, POSTBOOT CÓ cờ 08:54:10Z byte-identical md5
`e76fc253`, receipt == sha256 ledger mới; caveat: lists 37, reseed
510 s) — UPDATE #160 NHANH (~28 s); RESEED #160 CHẬM 510 s (kỷ lục
mới, chưa giải thích) — KHÔNG CÓ REPAIR #159/#160 — W1: 0 VI PHẠM
(kiểm gate trong cùng câu lệnh trước mọi lần ghi; DECODE-MEASURING
tuân thủ) — (r)-218 lỗi thời về boot (đợt 219 mở trên #160, không
phải #159); aggregate-218 bản parent ổn định suốt lượt (74.792 B /
`0828a1a3`).**
