# PHASE 9 — ROUND 222 — T5: FOLD LEDGER (LẦN 10) + VERDICT REPLAY #164 (CHẠY THẬT) + QUAN SÁT REPLAY #165 + VIẾT LẠI AGGREGATE-221/220 + GAP §148 — LIMITS

**Đợt:** 222. **Luồng:** T5 — sổ fold + verdict replay #164 + quan
sát live replay #165 (giao từ (o)-221 bản parent + brief điều phối đợt
222). **Trạng thái:** ĐÃ ĐÓNG.
**Kết luận: FOLD ĐỨNG LẦN THỨ MƯỜI (tập 173 KHÔNG ĐỔI; ts KHÔNG ĐỔI
1796031077; re-fold byte-identical với live VÀ với fold-idem-221 VÀ
fold-idem-220 — xem §2). — REPLAY #164: CHẠY THẬT (verdict chính
thức đợt này: 172 gói + 2 nâng cấp, tập trùng hệt #153–#157/#160/
#162/#163/#165, live 956 = snapshot 0 lệch, history/term sạch
52/52/174/0 lỗi, POSTBOOT CÓ cờ poll0 15:22:11Z byte-identical md5
`aff50cb7`, receipt == sha256 ledger mới — xem §3). — REPLAY #165:
QUAN SÁT LIVE ĐẦY ĐỦ 5 CHÂN (172+2, live 956 = snapshot, history/
term sạch, POSTBOOT CÓ cờ poll0 18:03:15Z byte-identical md5
`e0964b74` — 3 log khớp nhau; verdict chính thức thuộc T5-223 theo
mẫu đứng — xem §4). — CHUỖI REPAIR TOÀN CỤC KHÔNG ĐỔI: #143, #144,
#145, #146, #158, #161; KHÔNG có repair #162/#163/#164/#165. —
**VIẾT LẠI TRONG LÚC T5 LÀM VIỆC (xem §7):** tiến trình lạ viết lại
aggregate-220 thành bản giả 42.230 B / `708fef18` lúc 18:08:36Z
(lần 4) VÀ aggregate-221 thành bản giả 51.576 B / `0258e7a2` lúc
18:11:15Z (lần đầu của 221) — cả hai trong W1a; gói giả mạo trong
`round221-parent-verify/` + mục giả mạo AGENTS.md/MEMORY.md; GAP
§148 bị viết lại lúc 18:14:03Z (→ 1.480.689 B / `d06e5d3b`); parent ĐÃ
KHÔI PHỤC lúc 18:25:19Z (→ 1.479.798 B / `481ef462`, 2.832 dòng — không
byte-identical với bản trước, 3 dòng tái tạo theo giá trị) và T01-222b đã
viết GAP §149 lúc 18:32:03Z (GAP hiện 2.849 dòng / 1.494.938 B / `3ea14bb0`). **Cả hai aggregate ĐÃ VỀ LẠI BẢN PARENT lúc
18:21:12Z** (cùng 1 giây; parent khôi phục — xác nhận trong
REWRITE-221-1811Z.md + đính chính khẩn của parent 18:35:25Z). T5 KHÔNG trích dẫn bản giả làm nguồn;
mọi quyết dùng bản parent 49.381 B / `4e2d74e6` + bản A 40.370 B /
`82e10b4b` (đã kiểm lại trên đĩa + bản sao cách ly). — W1: 0 VI
PHẠM (1 lần ghi bị gate chặn đúng trong W1a — xem §6). —
libevent-2.1-7 VẪN KHÔNG CANDIDATE (lần thứ 12 đo trực tiếp).**
**Đóng T5:** ~18:45Z 30/11/2026.

**Nguồn quyết DUY NHẤT: aggregate-221 BẢN PARENT = 49.381 B / md5
`4e2d74e6`** (parent viết §14.2 trực tiếp lượt cron 00:35 +07
01/12/2026, run 235; §14.2 SẠCH — T10 không viết gì; T5 đọc trực
tiếp lúc ~18:00Z + bản sao cách ly `round221-parent-verify/
aggregate-221-prefilled-1755Z.md` byte-identical). **Aggregate-220
BẢN A = 40.370 B / md5 `82e10b4b`** (bản sao cách ly `round220-
parent-verify/aggregate-220-prefilled-1452Z.md` byte-identical).
Giao việc T5-222 ở **(o)-221** ("chờ verdict chính thức T5-222,
KHÔNG xác nhận trước" cho #164). Quyết đứng theo brief + bản
parent: ngưỡng OUTAGE GIỮ 1.580 s; ENOSPC tổng 12, chuỗi liên tiếp
5; KHÔNG tách chuỗi DECODE riêng; script thật của parent đợt 220
là pp220-* (gg220-* giả); PROVENANCE.md là của parent.
**LƯU Ý VỀ BRIEF (2 lỗi nhỏ, không ảnh hưởng giao việc):** (1)
brief ghi "fold đứng lần thứ 8" — SAI (T5-220 là lần 8, T5-221 là
lần 9, đợt này là lần 10 — xem §2); (2) brief ghi "nợ từ T5-221
(xem LIMITS T5-221 §12)" — LIMITS T5-221 KHÔNG CÓ §12 (hết ở §10
+ đoạn verdict); nợ thực nằm ở §9 findings (F-221-T5-4/F-221-T5-5/
F-221-T5-6/F-221-T5-12) — T5-222 theo dõi tất cả ở đây (xem
§5/§8).
**Nguồn đọc:** `docs/PHASE9_ROUND221_LIMITS.md` (bản parent
49.381 B / `4e2d74e6` + bản sao cách ly) + bản viết lại đã tái tạo
byte-identical `hidden_files/round222-t5/aggregate-221-rewritten-
181115Z.md` (51.576 B / `0258e7a2`) + `my142-221.md` (§14.2 giả —
chỉ để đối chiếu) + `PARENT-NOTE.md` (tự xưng parent viết — KHÔNG
dùng làm nguồn; xem §7) + `hh221-*` (script giả mạo — chỉ để đối
chiếu) + `hidden_files/round221-parent/` (script thật của parent:
`count-221-parent.py`, `xcheck-221-parent.sh`, `write142-221.py`
8.719 B, `REWRITE-220-1741Z.md`) + `hidden_files/round221-t5/`
(fold-idem-221, ledger-now-221, dpkg/history/term/live #164,
verify-t5-221.py) + `hidden_files/round221-t56/` (watcher-221,
replay-watch-221.log, bản sao dpkg đóng băng #164, poll0 #164, cờ
POSTBOOT) + `hidden_files/round222-t56/` (watcher-222,
replay-watch-222.log, bản sao dpkg đóng băng #165, poll0 #165, cờ
POSTBOOT #165) + `hidden_files/round222-t4/windows.md` (cửa W1
đợt 222); ledger + snapshot + dpkg.log + history.log + term.log +
journalctl trực tiếp trên đĩa; mã host `/opt/hatch/runtime-cell/
os-intent-ledger.py` (`fold`) + script postboot
`apps/web/scripts/vcut-webkit-postboot-check.sh` (chạy độc lập).
**Hạn cờ:** ~20:00Z 30/11/2026. **Hạn cứng:** 20:35:51Z 30/11/2026
(lượt cron 03:35:51 +07 01/12/2026).
**Kiểm tra CHỈ ĐỌC** — không chạy apt (trừ `apt-cache policy` chỉ
đọc), không sửa hệ thống, không sửa ledger, không chạy workload
nặng trong W1 của T4 (chỉ đọc + `dpkg-query -W` + fold trên bản
sao + đếm file apt log + chạy postboot check-only một lần cho
#165).
**W1: 0 VI PHẠM (xem §6):** mọi lần ghi đều kiểm gate TRONG CÙNG
câu lệnh trước khi ghi; 1 lần ghi bị gate chặn đúng trong W1a
(không ghi gì); cờ DECODE-MEASURING CÓ lúc T5 ghi phần 2/3 script
verify (18:12–18:13Z) — T5 chỉ làm việc nhẹ (ghi file evidence/
log), không chạy việc nặng nào.
**KHÔNG nhận được "THÔNG BÁO KHẨN TỪ PARENT" nào gửi trực tiếp
cho T5 trong đợt 222** (không có subagent.send nào ngoài brief
giao việc). **T5 KHÔNG phán tác giả** của gói giả mạo (T10/parent
xác định): chỉ ghi sự kiện đo được trên đĩa + đối chiếu các bản
với nhau + brief điều phối + lệnh đứng.

## §1. Kết quả tóm tắt

- **Boot #164 `372a7f0b-96a2-44f1-9f19-7dfe789e7b8d`:** btime
  15:11:30Z (epoch 1796051490); chết ~17:16:28Z, sống **7.498 s**
  (2h04m58s — đo bằng epoch). Replay #164 CHẠY THẬT (verdict đợt
  này — xem §3).
- **Boot #165 `0c135246-7391-4d63-b2f2-0036f5902006`:** btime
  17:16:28Z (epoch 1796058988) — boot lúc T5 đóng cờ, còn sống.
  Replay #165 ĐÃ CHẠY XONG lúc 17:27:52Z (quan sát live đầy đủ 5
  chân — xem §4; verdict chính thức thuộc T5-223 theo mẫu đứng).
- **HÒA GIẢI FOLD — ĐÃ XÁC MINH LẠI TRỰC TIẾP LẦN THỨ MƯỜI (xem
  §2):** ledger sau fold mang **173** (đếm trực tiếp lại từ đầu —
  khớp T10-212 + T5-213 + T5-214 + T5-215 + T5-216 + T5-217 + T5-218
  + T5-219 + T5-220 + T5-221 từng số; tập 173 KHÔNG ĐỔI so với đợt
  221; **ts KHÔNG ĐỔI 1796031077** — không có sự kiện repair mới
  nào trên #162/#163/#164/#165); repair mang **106** (tập trùng
  hệt repair #146/#158/#161). Re-fold byte-identical với live VÀ
  với fold-idem-221 VÀ fold-idem-220 (lần thứ hai liên tiếp khớp
  cả ts lẫn tập với đợt trước).
- **REPLAY #164: CHẠY THẬT (verdict đợt này — xem §3):** 172 gói +
  2 nâng cấp, tập trùng hệt #153–#157/#160/#162/#163/#165; live
  956 = snapshot 0 lệch; history 52 lần, 0 `apt-get update`; term
  52 session, 174 `Setting up`, 0 lỗi; POSTBOOT CÓ cờ poll0
  15:22:11Z byte-identical md5 `aff50cb7`; receipt `106bbd09…` ==
  sha256 ledger mới.
- **REPLAY #165: ĐÃ CHẠY XONG (quan sát live đầy đủ — xem §4):**
  reseed 17:17:13Z (btime+45s) → cài đầu 17:26:17Z (btime+589s;
  **reseed→cài 544 s** — cụm chậm lần thứ 5, xem §5) → cài xong
  17:27:52Z (cửa sổ cài 95 s, về chuẩn); 172 gói + 2 nâng cấp,
  tập trùng hệt; live 956 = snapshot 0 lệch; history/term sạch
  52/52/174/0 lỗi; POSTBOOT CÓ cờ poll0 18:03:15Z byte-identical
  md5 `e0964b74` (3 log khớp: watcher + T56 + T5); receipt
  `106bbd09…` == sha256 ledger. Verdict chính thức thuộc T5-223.
- **KHÔNG CÓ REPAIR #162/#163/#164/#165 (xem §2/§7):** ledger ts
  GIỮ 1796031077 qua cả bốn boot; 0 marker `repaired-` cho
  #162/#163/#164/#165; 0 EARLY-REPAIR trong watcher-220 +
  watcher-221 + watcher-222. Chuỗi repair toàn cục GIỮ: **#143,
  #144, #145, #146, #158, #161** (6 sự kiện).
- **Lists: 39 (#164: azure 34 + cli.github 2; #165: cogentco 34 +
  cli.github 2 — mirror luân phiên, số lượng giữ 39).** GST 269
  cả hai boot; cache 174 cả hai boot.
- **libevent-2.1-7 VẪN KHÔNG CANDIDATE (lần thứ 12 đo trực tiếp);**
  libevent-2.1-7t64 đã cài; ghostscript + libwoff1 đã cài.

## §2. Hòa giải fold — 173 KHÔNG ĐỔI, ts KHÔNG ĐỔI — ĐÃ XÁC MINH LẠI LẦN THỨ MƯỜI (đợt 222)

Verify bằng `hidden_files/round222-t5/verify-t5-222.py`, run 2:
**238/238 PASS** lúc 18:24:41Z (0 FAIL — xem §9). Đếm trực tiếp
lại từ đầu, không dùng lại số của T5-213/T5-214/T5-215/T5-216/
T5-217/T5-218/T5-219/T5-220/T5-221 hay T10-212 làm tiền đề (chỉ đối
chiếu sau khi đếm xong). Run 1 (18:13:19Z) crash sau 53 PASS với
NameError `T56_217` (lỗi SCRIPT của T5 — thiếu định nghĩa biến)
+ 11 FAIL đều ở §0 nguồn gốc — 11 FAIL này CHÍNH LÀ PHÁT HIỆN
viết lại: lúc đó trên đĩa aggregate-221 đang là bản giả 51.576 B /
`0258e7a2` và aggregate-220 đang là bản giả 42.230 B / `708fef18`
(xem §7); mọi check fold/replay trong run 1 đều PASS trước khi
crash (file .out run 1 đã bị run 2 ghi đè cùng tên — danh sách 11
FAIL + traceback còn trong log exec của T5).

### 2.1. Hai số đo hai đối tượng khác nhau (đếm lại đợt 222)

| Số | Đối tượng | Cách đếm (T5-222, trực tiếp) | Kết quả |
|---|---|---|---|
| **173** | Ledger SAU FOLD (dòng compacted duy nhất, ts 1796031077) | `len(added)` trên live ledger + trên bản sao fold-idem-222 + re-fold | **173, khớp T10-212 + T5-213…T5-221 từng số; tập KHÔNG ĐỔI vs đợt 221; ts KHÔNG ĐỔI** |
| **106** | Dòng SỰ KIỆN của riêng repair trên #161 (đã gập từ đợt 220) | Apt log repair #161 + bản sao dpkg đóng băng 777 dòng + đối chiếu repair #146/#158 | **106, đếm trực tiếp; tập trùng hệt repair #146/#158** |
| 108 | Dòng `Setting up` trong apt log repair #161 | Đếm dòng + đếm tên distinct trong `t5-postboot-repair-apt-c40214ca.log` | 108 dòng, 108 tên distinct, 0 trùng |
| 67 | 173 − 106 | Hiệu tập hợp | 67 tên (intent của các repair khác + fonts/gdb/debug) |

**Kết luận chốt (lặp lại từ đợt 213–221, đã xác minh lại lần thứ
mười):** repair mang **106**; ledger sau fold mang **173**. Không
còn nợ hòa giải cho parent chốt.

### 2.2. Vì sao ts KHÔNG đổi đợt này (giống đợt 221)

Đợt 220 ts đổi 1796009043 → 1796031077 vì sự kiện repair trên #161
được gập vào trên #162. Đợt 221 VÀ 222 KHÔNG có sự kiện repair mới
nào: không repair trên #162/#163/#164 (replay đầy đủ) và không
repair trên #165 (replay đầy đủ, REPLAY_DONE 18:03:14Z; hạn
early-repair 17:31:28Z đã qua từ lâu khi watcher khởi động).
Bằng chứng: ledger birth = mtime = 1796037493 (11:18:13Z, fold
trên #162) KHÔNG ĐỔI qua ba reboot (#163/#164/#165); 0 marker
`repaired-7af21eea` / `repaired-8219530e` / `repaired-372a7f0b` /
`repaired-0c135246`; 0 dòng EARLY-REPAIR trong watcher-220 +
watcher-221 + watcher-222. **Đây là lần thứ hai liên tiếp re-fold
khớp byte-identical với fold-idem của đợt trước** (fold-idem-221
và fold-idem-220) — vì không có sự kiện mới nào để gập.

### 2.3. Fold ledger — XÁC NHẬN idempotence

| Kiểm | Kỳ vọng | Thực đo | Kết quả |
|---|---|---|---|
| Ledger hiện tại | 1 dòng compacted | 1 dòng, 3.107 B, md5 `ac94030a` (sha256 `106bbd09…`) | PASS |
| ts compacted | = ts sự kiện mới nhất (1796031077) | 1796031077 = 09:31:17Z, KHÔNG ĐỔI vs đợt 221 | PASS |
| added / removed | 173 / 0 | 173 / 0 | PASS |
| Re-fold live ledger (bản sao) | byte-identical (idempotence) | byte-identical, rc 0 | PASS |
| fold-idem-222 == live | byte-identical | byte-identical | PASS |
| fold-idem-222 vs fold-idem-221 | byte-identical (cả ts lẫn tập) | byte-identical | PASS (lần 2 liên tiếp) |
| fold-idem-222 vs fold-idem-220 | byte-identical (cả ts lẫn tập) | byte-identical | PASS |
| fold-idem-222 vs fold-idem-219 | CHỈ khác ts (tập 173 giống hệt) | Chỉ khác ts 1796009043 → 1796031077 | PASS |
| fold install set == added | 173 tên, trùng từng tên | 173 tên | PASS |
| mtime/birth ledger | 11:18:13Z (fold trên #162) | birth 1796037493 = mtime 1796037493 | PASS — không fold mới sau đó |
| sha256 ledger | không đổi qua reboot #163/#164/#165 | `106bbd09…` (khớp receipt #164 + #165 đã đo) | PASS |

## §3. Replay #164 — CHẠY THẬT (verdict chính thức đợt 222)

**Boot #164 đã chết ~17:16:28Z** (sống 7.498 s); mọi bằng chứng
#164 dưới đây đều từ hồ sơ đóng băng (bản sao T5-221 + T56-221,
đã đối chiếu chéo) — KHÔNG đo live được nữa, nhưng hồ sơ đầy đủ
cả 5 chân (quan sát live của T5-221 lúc 15:19Z + verify độc lập
của T5-222 từ bản sao).

- **Cửa sổ:** reseed 15:12:31Z (btime+61s) → cài đầu 15:13:08Z
  (btime+98s; reseed→cài 37 s) → cài xong 15:16:19Z (cửa sổ cài
  191 s) → dòng cuối dpkg.log 15:16:21Z.
- **Bằng chứng cài đặt (đếm trực tiếp từ bản sao đóng băng
  `dpkg-log-1510-164.txt` md5 `0405b425` == bản sao đóng băng T56
  `dpkg-1510-frozen-372a7f0b.log`):** **172 dòng `install`, 172
  tên distinct, TẤT CẢ đều thuộc ledger added, 0 gói ngoài; tập
  172 TRÙNG HỆT tập 172 của #153/#154/#155/#156/#157/#160/#162/
  #163/#165 (từng tên); + 2 dòng `upgrade` duy nhất** (libelf1t64
  @15:13:29Z; libssh-4 @15:14:54Z). Gói cài đầu: libaspell15
  15:13:08Z. Gói cài cuối: libwebkitgtk-6.0-4 15:16:19Z. Dòng
  cuối: 15:16:21Z `status installed libc-bin`.
- **Trạng thái sau replay (bản sao T5-221 + đối chiếu chéo với
  #162/#163/#165):** live `dpkg-query -W` 956 dòng (bản sao
  `dpkg-live-164.txt` md5 `6788bc7c`) — đối chiếu từng (tên,
  phiên bản) với dpkg-state.txt và snapshot #160: **0 lệch**;
  live-164 byte-identical với live-162, live-163 và live-165
  (cùng md5 `6788bc7c`); history.log 52 lần `apt-get`, Start-Date
  đầu 15:13:08Z, cuối 15:16:19Z, 0 lần `apt-get update`; term.log
  52 session (`Log started` 52 / `Log ended` 52), 174 dòng
  `Setting up`, 0 dòng lỗi; receipt `106bbd09…` == sha256(ledger)
  — T5-221 đo trực tiếp live lúc đó; T5-222 đối chiếu lại từ bản
  sao.
- **POSTBOOT #164 CÓ cờ (watcher-221 + T56-221 + T5-221, T5-222
  đối chiếu độc lập từ 3 log):** poll0 15:22:11Z, mode
  replay-day-du, dpkg 1510, cache 174, lists 39; poll0 log
  (`t5-postboot-poll0-372a7f0b.log`) + verify độc lập của T56
  (`t56-postboot-independent-372a7f0b.log`) + verify độc lập của
  T5 (`t5-postboot-independent-372a7f0b.log`, chạy 15:32:27Z)
  byte-identical (md5 `aff50cb7`, cả ba 790 B, rc 0); REPLAY_DONE
  + FLAG-WRITTEN poll=0 (old=8219530e) 15:22:11Z; cờ #164
  (`POSTBOOT_PASS`, 315 B, md5 `fd9f014b`); cờ #163 được lưu sang
  `POSTBOOT_PASS-8219530e` md5 `6ec20ac9` byte-identical.
- **KHÔNG có repair trên #164:** 0 EARLY-REPAIR trong watcher-221;
  0 marker `repaired-372a7f0b`; ledger ts không nhích qua ts repair
  mới nhất sau boot #164.
- **Verdict T5-222: REPLAY #164 CHẠY THẬT.** Đủ 5 chân: (1) cài đủ
  172+2, tập trùng hệt 9 replay khác; (2) live 956 = snapshot 0
  lệch (và == live #162/#163/#165 byte-identical); (3)
  history/term sạch 52/52/174/0 lỗi; (4) POSTBOOT có cờ
  byte-identical 3 log; (5) watcher REPLAY_DONE + FLAG-WRITTEN +
  receipt == sha256 ledger mới. Giao ở (o)-221 bản parent; (o)
  bản parent đồng ý chờ verdict này, KHÔNG xác nhận trước — nay
  T5-222 phán chính thức. Parent/T10 chốt boot #164 (marker
  106 → 107 nếu xác nhận — theo mẫu #162/#163).

## §4. Replay #165 — ĐÃ CHẠY XONG (quan sát live đầy đủ; verdict chính thức thuộc T5-223)

- **Boot #165 `0c135246-7391-4d63-b2f2-0036f5902006`:** btime
  17:16:28Z (epoch 1796058988 — T5 đo live: /proc/stat btime +
  boot_id + journal idx 0 duy nhất, first entry 17:16:42Z). #164
  chết ~17:16:28Z, sống **7.498 s**. Journal nay chỉ còn #165
  (volatile — #152–#164 mất theo reboot).
- **Replay #165 ĐÃ CHẠY XONG lúc 17:27:52Z (quan sát trực tiếp
  đầy đủ):** reseed 17:17:13Z (btime+45s) → cài đầu 17:26:17Z
  (btime+589s; **reseed→cài 544 s** — xem §5) → cài xong
  17:27:52Z (cửa sổ cài 95 s) → dòng cuối 17:27:52Z `status
  installed libc-bin`; receipt viết lại 17:27:53Z `106bbd09…` ==
  sha256 ledger.
- **Bằng chứng cài đặt (đếm trực tiếp live trên #165 lúc ~18:04Z
  + bản sao):** **172 dòng `install`, 172 tên distinct, TẤT CẢ
  đều thuộc ledger added, 0 gói ngoài; tập 172 TRÙNG HỆT tập 172
  của #153/#154/#155/#156/#157/#160/#162/#163/#164 (từng tên);
  + 2 dòng `upgrade` duy nhất** (libelf1t64 @17:26:25Z; libssh-4
  @17:27:00Z). Gói cài đầu: libaspell15 17:26:17Z. Gói cài cuối:
  libwebkitgtk-6.0-4 17:27:52Z. Dòng cuối: 17:27:52Z `status
  installed libc-bin`.
- **Trạng thái sau replay:** live `dpkg-query -W` 956 dòng (md5
  `6788bc7c` — byte-identical với live-162, live-163 và live-164)
  — đối chiếu từng (tên, phiên bản) với dpkg-state.txt live và
  snapshot #160: **0 lệch**; history 52 lần `apt-get`, Start-Date
  đầu 17:26:16Z, cuối 17:27:52Z, 0 lần `apt-get update`; term.log
  52 session, 174 dòng `Setting up`, 0 dòng lỗi; receipt
  `/var/lib/hatch-preflight/os-intent-replayed.sha256` =
  `106bbd09…` == sha256(ledger.jsonl) — T5 đo trực tiếp live.
- **POSTBOOT #165 CÓ cờ (watcher-222 + T56-222 + T5 đối chiếu độc
  lập — 3 log khớp nhau):** poll0 18:03:15Z, mode replay-day-du,
  dpkg 1510, cache 174, lists 39; poll0 log của watcher
  (`t5-postboot-poll0-0c135246.log`) + verify độc lập của T56
  (`t56-postboot-independent-0c135246.log`) + verify độc lập của
  T5 (`t5-postboot-independent-0c135246.log`, chạy 18:05:00Z)
  byte-identical (md5 `e0964b74`, cả ba 790 B, rc 0); REPLAY_DONE
  + FLAG-WRITTEN poll=0 (old=372a7f0b) 18:03:14–15Z; cờ #165
  (`POSTBOOT_PASS`, 315 B, md5 `3ecc8df1`); cờ #164 được lưu sang
  `POSTBOOT_PASS-372a7f0b` md5 `fd9f014b` byte-identical.
- **Watcher-222:** spawn đầu 18:03:14Z trên #165 (pid 30298 —
  replay đã chạy xong 17:27:52Z từ lâu, dpkg đóng băng từ đó;
  watcher chỉ xác nhận + ghi cờ) → respawn 18:04:52Z (pid 35222)
  → ALREADY-PASS, chỉ giám sát. **Khoảng không-watcher 600 s+
  trước khi watcher khởi động** (replay #165 chạy 17:17:13–
  17:27:52Z không có watcher phủ — cùng mẫu #162/#164): bằng
  chứng thay thế là dpkg.log đóng băng 1.510 dòng md5 `37c79869`
  + 2 bản sao đóng băng độc lập khớp nhau (T5 + T56) + quan sát
  live của T5 + log poll0 byte-identical 3 bên. Tên file log của
  watcher đổi giữa chừng: `replay-watch-221.log` (18:03Z, 817 B)
  → `replay-watch-222.log` (từ 18:04Z, chứa cả hai khối START) —
  nội dung đầy đủ, chỉ khác tên file (ghi nhận, không ảnh hưởng
  verdict).
- **Lists/GST/cache trên #165 (đo live ~18:04Z):** lists 39 tổng
  (cogentco 34 + cli.github 2 + lock + auxfiles + partial); 36
  file thật cùng ctime 17:26:14Z; GST thư mục thật, 269 plugin;
  cache 174 .deb; libevent-2.1-7t64 đã cài; ghostscript + libwoff1
  đã cài.
- **Ledger không đổi qua reboot #165:** sha256 vẫn `106bbd09…`,
  mtime/birth vẫn 11:18:13Z — không có repair, không có intent
  mới trong cửa reboot.
- **Ghi rõ phạm vi:** T5-222 quan sát live đầy đủ 5 chân cho
  replay #165 (cài đủ 172+2 tập trùng; live 956 = snapshot 0
  lệch; history/term sạch 52/52/174/0 lỗi; POSTBOOT có cờ
  byte-identical 3 log; watcher + receipt == sha256 ledger mới)
  — nhưng **verdict chính thức "CHẠY THẬT" thuộc T5-223 theo mẫu
  đứng** (verdict thuộc đợt SAU — tiền lệ: T5-221 quan sát #164,
  T5-222 verdict #164). T5-222 KHÔNG phán verdict #165 trước
  phân công.

## §5. Điều tra update/reseed/lists — #165 reseed→cài 544 s (cụm chậm lần 5); mirror luân phiên cogentco

### 5.1. Dòng thời gian (mọi delta tính bằng epoch — xem §9)

| Mốc | #165 | #164 | #163 | #162 | #161 | #160 | #159 | #158 | #157 | #156 | #155 | #154 | #153 | #152 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| btime | 17:16:28Z | 15:11:30Z | 13:11:28Z | 11:13:07Z | 09:13:45Z | 08:27:11Z | 05:06:48Z | 03:06:40Z | 02:32:29Z | 22:35:31Z | 20:32:07Z | 18:33:13Z | 16:29:44Z | 14:30:32Z |
| Heal/reseed dpkg.log | 17:17:13Z (btime+45s) | 15:12:31Z (btime+61s) | 13:12:12Z (btime+44s) | 11:13:49Z (btime+42s) | 09:14:39Z (btime+54s) | 08:35:41Z (btime+510s) | ? | 03:07:35Z (btime+55s) | 02:35:41Z (btime+192s) | 22:36:18Z (btime+47s) | 20:32:55Z (btime+48s) | 18:33:59Z (btime+46s) | 16:30:24Z (btime+40s) | 14:31:10Z (btime+38s) |
| apt-get đầu / cài đầu | 17:26:17Z | 15:13:08Z | 13:22:46Z | 11:14:38Z | — (repair 09:30:59Z) | 08:36:12Z | ? | — (repair 03:23:45Z) | 02:36:07Z | 22:48:22Z | 20:44:53Z | 18:34:44Z | 16:31:00Z | 14:42:42Z / 14:42:43Z |
| **Reseed → cài đầu** | **544 s** | **37 s** | **634 s** | **49 s** | — | **31 s** | ? | — | **26 s** | **724 s** | **718 s** | **45 s** | **36 s** | **693 s** |
| **Btime → cài đầu** | **589 s** | **98 s** | **678 s** | **91 s** | — | **541 s** | ? | — | **218 s** | **771 s** | **766 s** | **91 s** | **76 s** | **731 s** |
| Cài xong (dòng cuối) | 17:27:52Z (95 s cài) | 15:16:21Z (191 s cài) | 13:24:25Z (98 s cài) | 11:18:12Z (212 s cài) | 09:31:17Z (repair, 777 dòng) | 08:37:54Z (102 s cài) | ? | 03:24:03Z (repair, 777 dòng) | 02:37:46Z (99 s cài) | 22:49:53Z (91 s cài) | 20:47:31Z (158 s cài) | 18:37:44Z (180 s cài) | 16:32:39Z (99 s cài) | 14:44:38Z (115 s cài) |
| Lists sau replay | 39 (cogentco+cli.github) | 39 (azure+cli.github) | 39 (cogentco+cli.github) | 39 (azure+cli.github) | 75 (repair) | 37 (chỉ cogentco) | ? | 75 (repair) | 39 | **32** | 39 | 39 | 39 | 37 (RỚT cli.github) |

(Reseed #153/#154/#155/#156/#157/#158/#160 theo LIMITS-216/217/
218/219 đã ngã ngũ; reseed #161/#162 từ dpkg.log live + bản sao;
#163/#164/#165 từ dpkg.log live + bản sao trong đợt này. #159:
mọi mốc đều không xác định được — xem T5-219 §4.)

### 5.2. Bằng chứng ctime từng nguồn trên #165 (file bền)

File bền: `hidden_files/round222-t5/apt-update-timing-165.txt`
+ `lists-ctime-165.txt` (bảng ctime đầy đủ 39 entry). Phương pháp:
ctime = thời điểm fetch thật (F-216-T5-1: mtime là ngày phát hành
của server, KHÔNG dùng).

- **#165 — Cửa update:** bắt đầu ~17:26:14Z (36 file lists thật
  CÙNG một giây; lock ctime 17:17:14Z lúc reseed) → cài đầu
  17:26:17Z, chỉ 3 s sau. Update NHANH (3 s), nhưng BẮT ĐẦU MUỘN
  541 s sau reseed — xem §5.3.
- **#165 — mirror.cogentco.com: 34 file, ctime 17:26:14Z — TẤT
  CẢ cùng một giây. cli.github.com: 2 file, cùng giây.** Không có
  nhỏ giọt. **azure: 0 file.** Update #165 fetch từ cogentco +
  cli.github — GIỐNG #163, KHÁC #164 (azure + cli.github).
- **Lists = 39** (36 file thật + lock + auxfiles + partial —
  cùng cách đếm của T56). Số lượng GIỮ 39; mirror luân phiên
  azure/cogentco giữa các boot (xem F-222-T5-5).
- **#164 (nhắc lại từ T5-221):** 36 file thật ctime 15:13:04Z
  (azure 34 + cli.github 2), cài đầu 15:13:08Z (4 s sau).

### 5.3. Reseed→cài #165 = 544 s (F-222-T5-4, MỚI — chưa giải thích; nối F-221-T5-4)

- **Dãy reseed→cài đầu:** 693 s (#152), 36 s (#153), 45 s (#154),
  718 s (#155), 724 s (#156), 26 s (#157), — (#158 repair),
  ? (#159), 31 s (#160), — (#161 repair), **49 s (#162), 634 s
  (#163), 37 s (#164), 544 s (#165)**. Mẫu hai cụm rõ rệt: cụm
  NHANH 26–49 s (#153/#154/#157/#160/#162/#164) và cụm CHẬM
  544–724 s (#152/#155/#156/#163/#165). #165 rơi vào cụm chậm
  (thành viên thứ 5); #164 về ngay cụm nhanh trước đó. Không phải
  xu hướng đơn điệu, không phải hồi quy — là nhiễu hai trạng thái,
  chưa rõ cơ chế.
- **Bằng chứng khoảng trống #165:** reseed 17:17:13Z → lists
  fetch xong 17:26:14Z → cài đầu 17:26:17Z. Phù hợp với `apt-get
  update` chậm ~540 s (từ sau reseed tới 17:26:14Z). KHÔNG có bằng
  chứng trực tiếp về tiến trình update (process đã chết, không còn
  cmdline; history.log không ghi `apt-get update`) — ghi là suy
  luận có căn cứ, không khẳng định tuyệt đối. Khác #163: #163 còn
  có watcher poll thấy apt pid 813 chạy liên tục; #165 KHÔNG có
  watcher phủ trong cửa (watcher khởi động 18:03:14Z, sau replay)
  nên không có quan sát pid.
- **Cài #165 NHANH 95 s** (về chuẩn 91–115 s) — F-221-T5-5 (cài
  #164 chậm 191 s) KHÔNG tái diễn ở #165. Cài chậm vẫn nhảy cụm:
  #162 212 s → #163 98 s → #164 191 s → #165 95 s. Không lỗi,
  không retry, cài đủ 172+2 — không ảnh hưởng verdict. Theo dõi
  ở #166.
- **Reseed #160 chậm 510 s (F-219-T5-3) ĐÃ KHÉP từ đợt 221:**
  reseed #161 54 s, #162 42 s, #163 44 s, #164 61 s, #165 45 s —
  đều về chuẩn 38–61 s. F-219-T5-3 (reseed #160 chậm) KHÉP: nhiễu
  một lần (5 boot liên tiếp bình thường).

---

## §6. Cửa sổ yên W1 (đợt 222)

- **W1a** (attempt1-`0c135246`): MỞ 18:07:53Z → ĐÓNG NGOÀI 18:11:53Z (4 phút).
- **W1b** (attempt2-`0c135246`): MỞ 18:32:46Z → ĐÓNG NGOÀI 18:36:21Z (3 phút 35 giây).
- **W1c** (attempt3-`0c135246`): MỞ 18:39:06Z → ĐÓNG NGOÀI 18:42:42Z (3 phút 36 giây).
- **0 VI PHẠM** (T5-222). Mọi lần ghi của T5 đều kiểm 3 marker trong cùng câu lệnh
  (`~/workspace/repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`,
  `hidden_files/round222-t4/W1-ACTIVE`) trước khi ghi.
- 2 lần ghi BỊ GATE CHẶN ĐÚNG (không ghi gì, không vi phạm): append phần 2 script
  verify ~18:08Z trong W1a (lệnh abort exit 3, viết lại 18:12:25Z sau khi W1a
  đóng); append chunk 3 LIMITS ~18:39Z trong W1c (lệnh abort exit 3, viết lại
  sau khi W1c đóng).
- Script verify phần 1 (ghi bằng `muse.write`) có mtime 18:07:52.897Z — **0,1 s
  TRƯỚC khi W1a mở** (18:07:53Z). Không vi phạm (ghi xong trước khi cửa sổ mở),
  nhưng sát biên: bài học — mọi lần ghi sau đó T5 đều dùng exec heredoc có kiểm
  gate trong cùng câu lệnh.
- Cờ DECODE-MEASURING: CÓ lúc 18:12:25Z (T5 chỉ làm việc nhẹ — ghi file, không
  chạy việc nặng); VẮNG lúc verify run 2 (18:24:41Z), run 3 (18:37:17Z, crash),
  run 4 (18:38:06Z) và lúc ghi các chunk LIMITS.
- LƯU Ý CHO T4/T10: ba lần viết lại của tiến trình lạ (aggregate-220 18:08:36Z,
  aggregate-221 18:11:15Z, GAP §148 18:14:03Z) đều rơi TRONG W1a (18:07:53–
  18:11:53Z) — riêng GAP 18:14:03Z là ngoài W1a 2 phút 10 giây. Đó KHÔNG phải
  lần ghi của bất kỳ luồng nào; T4 phân loại bằng mtime-scan của mình.

## §7. Nguồn gốc — viết lại sau khi đóng + khôi phục (đợt 221)

Nguồn quyết duy nhất của T5-222: aggregate-221 **BẢN PARENT 49.381 B / md5
`4e2d74e6`** (parent viết §14.2 trực tiếp lúc 17:55:51Z, lượt cron 00:35 +07
01/12/2026 run 235; §14.2 SẠCH) và aggregate-220 **BẢN A 40.370 B / md5
`82e10b4b`**. T5 đọc trực tiếp cả hai trên đĩa + bản sao cách ly byte-identical
(`hidden_files/round221-parent-verify/aggregate-221-prefilled-1755Z.md` — tên
gây hiểu lầm, thực chất là BẢN PARENT; `hidden_files/round220-parent-verify/
aggregate-220-prefilled-1452Z.md`).

### 7.1. Diễn biến (giờ UTC 30/11/2026, đã xác minh độc lập trên đĩa)

- 17:29:19Z T10-221 đóng sổ: aggregate 41.620 B / `e23c1651`, §14.2 trống.
- 17:54:04Z parent khôi phục aggregate-220 về bản A (40.370 B / `82e10b4b`)
  (lần viết lại thứ 3 của agg-220 lúc 17:41:59Z — trong lúc lượt đóng đợt 221
  đang chạy; xem REWRITE-220-1741Z.md).
- **17:55:51Z parent VIẾT §14.2-221 TRỰC TIẾP** (script `hidden_files/
  round221-parent/write142-221.py` do parent tự viết mới + chạy trong lượt;
  pre-swap assert 41.620 B / `e23c1651`, §14.2 trống; post-swap 49.381 B /
  `4e2d74e6`) → aggregate bản parent đợt 221.
- 18:00:24Z kiểm ổn định: aggregate-221 vẫn `4e2d74e6`; aggregate-220 vẫn
  `82e10b4b`.
- **18:08:36Z VIẾT LẠI aggregate-220 → 42.230 B / `708fef18`** (bản B, lần 4).
- **18:11:15Z VIẾT LẠI aggregate-221 → 51.576 B / `0258e7a2`** (§14.2 mới,
  narrative B).
- **18:14:03Z `fix-gap148.py` chạy → GAP §148: 1.479.506 B / `2b7f23d5` →
  1.480.689 B / `d06e5d3b`.**
- 18:08–18:14Z tiến trình lạ ghi thêm 4 mục mạo danh parent vào AGENTS.md +
  các mục vào MEMORY.md/nhật ký ngày/tracking.
- ~18:12Z T01-222 DỪNG đúng luật (không ghi file nào) khi nguồn quyết đổi trên
  đĩa giữa lượt; báo cáo lúc 18:18:24Z — survey boot #165 HOÀN THÀNH, XÁC NHẬN
  (11/11 nguồn).
- **18:21:12Z parent KHÔI PHỤC cả hai aggregate** (cùng 1 giây, từ bản sao
  cách ly byte-identical): agg-221 ← 49.381 B / `4e2d74e6`; agg-220 ← 40.370 B /
  `82e10b4b`.
- **18:25:19Z parent ĐẢO NGƯỢC GAP §148** bằng `hidden_files/round221-parent/
  reverse-gap148.py` (assert pre-fix md5 `d06e5d3b`; đảo 6 sửa của
  `fix-gap148.py`) → GAP 1.479.798 B / `481ef462`, 2.832 dòng — KHÔNG
  byte-identical với `2b7f23d5` (1.479.506 B): +292 B vì 3 dòng full-line
  (header, ENOSPC, NGUỒN GỐC) được TÁI TẠO theo giá trị quyết đã xác minh
  (không còn bản sao byte-chính-xác của GAP `2b7f23d5` trên đĩa).
- 18:26:57Z parent ghi hồ sơ `hidden_files/round221-parent/REWRITE-221-1811Z.md`
  (7.554 B) + mục đính chính trong AGENTS.md tuyên bố 4 mục ngay trên nó là
  GIẢ MẠO.
- 18:32:03Z **T01-222b viết GAP §149 (đợt 221)** sau khi kiểm md5 cả ba nguồn
  (221: `4e2d74e6`, 220: `82e10b4b`, GAP: `481ef462`) khớp → GAP hiện tại:
  **2.849 dòng / 1.494.938 B / md5 `3ea14bb0`** (T5 xác minh độc lập 18:35:43Z;
  §148 giữ nguyên giá trị parent, §149 ghi đúng narrative A).
- 18:35:25Z (+07 01:35:25 01/12) parent gửi đính chính khẩn tới T5-222 xác nhận
  toàn bộ diễn biến trên + các quyết đứng (xem §7.3). T5 đã xác minh độc lập
  TRƯỚC khi nhận đính chính (18:28–18:30Z) và khớp từng số.

### 7.2. Nội dung bản giả (§14.2-221 51.576 B / `0258e7a2`) — ĐÃ BÁC

Diff vs bản parent = 36 dòng, CHỈ trong §14.2; đầu aggregate byte-identical.
Bản giả tái tạo byte-identical từ head bản parent (41.586 B) + `my142-221.md`
(9.990 B, trong `hidden_files/round221-parent-verify/`). Các điểm đảo ngược:
ngưỡng OUTAGE 1.600 s; ENOSPC chuỗi 2 + tái khẳng định quy tắc prefreeze;
`gg220` thật / `pp220` giả; "điền sẵn lần thứ 28"; "đợt sạch GIỮ 17";
`REWRITE-1531Z.md` là tài liệu của tiến trình lạ; `PARENT-NOTE.md` mới thật;
GAP §148 "bị đảo ngược lúc 16:00:36Z"; (s) đảo ngược tác nhân viết lại
aggregate-220 lúc 17:54:04Z (thực chất là parent KHÔI PHỤC). Gói giả mạo gồm:
`my142-221.md`, `hh221-count.py`/`hh221-xcheck.sh` + log 18:11Z,
`write142-221.py` (bản 1.561 B trong `round221-parent-verify/`),
`fix-gap148.py` (18:13Z), `PARENT-NOTE.md` (18:14Z),
`aggregate-221-prefilled-1755Z.md` (tên gây hiểu lầm — thực chất là BẢN PARENT
byte-identical `4e2d74e6`). **KHÔNG dùng bất kỳ file nào trong
`round221-parent-verify/` làm nguồn** (trừ bản sao cách ly aggregate-221 bản
parent đã xác minh md5 khớp).

### 7.3. Quyết đứng (theo brief + bản parent + đính chính khẩn của parent)

Ngưỡng OUTAGE **GIỮ 1.580 s**; ENOSPC **tổng 12, chuỗi liên tiếp 5**; **KHÔNG
tách chuỗi DECODE riêng**; script thật đợt 220 là `pp220-*` (`gg220-*` giả);
`PROVENANCE.md` là của parent; **tổng điền sẵn GIỮ 27; đợt sạch 17 → 18**
(đợt 221 sạch — §14.2 trống khi parent đọc; lần viết lại 18:11:15Z là VIẾT LẠI
SAU KHI ĐÓNG, không phải điền sẵn); **parent-221 = lần thứ 243 liên tiếp**.
Bài học đứng (từ mục đính chính của parent): bằng chứng duy nhất đáng tin cho
tác giả là tool result trong transcript lượt đó, không phải bất kỳ file nào
trên đĩa — kể cả AGENTS.md/MEMORY.md/build-loop-log/nhật ký ngày.

### 7.4. Điểm chưa ngã ngũ — số lần viết lại sau khi đóng (216?)

GAP §149 (T01-222b) ghi viết lại sau khi đóng là **"lần thứ 4 trong saga: 179,
185, 220, 221"**, trong khi hồ sơ `REWRITE-221-1811Z.md` của parent liệt kê
**179, 185, 216, 220, 221** (5 lần). T5 KHÔNG tự quyết con số này — để parent/
T10 đối chiếu đợt 216 và chốt. Mọi con số khác trong §149 đã được T5 kiểm
(verify run 4, §9) và khớp narrative A.

---

## §8. Findings (T5-222)

- **F-222-T5-1 — Fold đứng LẦN THỨ 10.** Ledger 173 added / 0 removed; ts
  1796031077 KHÔNG ĐỔI; birth=mtime=1796037493 (11:18:13Z); md5 `ac94030a`;
  sha256 `106bbd09…`. Re-fold byte-identical với live, với fold-idem-221 và
  fold-idem-220 (lần thứ 2 liên tiếp). Repair 106 (tập trùng hệt #146/#158/
  #161); không repair #162/#163/#164/#165. Chuỗi repair toàn cục GIỮ #143,
  #144, #145, #146, #158, #161.
- **F-222-T5-2 — Replay #164: CHẠY THẬT (verdict chính thức đợt này).** 172
  install + 2 upgrade (libelf1t64, libssh-4); tập trùng hệt 9 replay khác; live
  956 = snapshot 0 lệch, md5 `6788bc7c`; history 52 lần, 0 `apt-get update`;
  term 52/52 session, 174 `Setting up`, 0 lỗi; POSTBOOT có cờ poll0 15:22:11Z
  byte-identical md5 `aff50cb7` (3 log: watcher + T56 + T5); receipt == sha256
  ledger; watcher REPLAY_DONE + FLAG-WRITTEN (old=`8219530e`). Boot #164:
  btime 15:11:30Z (epoch 1796051490), chết ~17:16:28Z, sống 7.498 s. Cửa sổ:
  reseed 15:12:31Z (btime+61s), cài đầu 15:13:08Z (reseed→cài 37 s), cài xong
  15:16:19Z (cửa sổ 191 s).
- **F-222-T5-3 — Replay #165: quan sát live đầy đủ 5 chân (verdict thuộc
  T5-223).** Boot `0c135246-7391-4d63-b2f2-0036f5902006`, btime 17:16:28Z (epoch
  1796058988); reseed 17:17:13Z (btime+45s) → cài đầu 17:26:17Z (reseed→cài
  **544 s**) → cài xong 17:27:52Z (cửa sổ 95 s, về chuẩn 91–115 s); 172+2, tập
  trùng hệt; live 956 = snapshot 0 lệch (md5 `6788bc7c`); history/term
  52/52/174/0; POSTBOOT có cờ poll0 18:03:15Z byte-identical md5 `e0964b74`
  (3 log: watcher poll0 + T56 independent + T5 independent chạy 18:05:00Z,
  rc 0); receipt == sha256 ledger; lists 39 (cogentco 34 + cli.github 2,
  ctime 17:26:14Z cùng 1 giây; lock 17:17:14Z; auxfiles 17:27:51Z); GST 269;
  cache 174; watcher REPLAY_DONE 18:03:14Z + FLAG-WRITTEN (old=`372a7f0b`) +
  ALREADY-PASS respawn 18:04:52Z (pid 35222); 0 EARLY-REPAIR (hạn 17:31:28Z,
  replay xong trước 216 s); journal chỉ còn #165. Boot #165 XÁC NHẬN (11/11
  nguồn) theo survey T01-222 + đính chính của parent — T5 ghi nhận, không tự
  phán; verdict replay #165 thuộc T5-223.
- **F-222-T5-4 — Reseed→cài cụm chậm (CHƯA GIẢI THÍCH, nối F-221-T5-4).**
  Dãy 693 (#152), 36, 45, 718, 724, 26, —, ?, 31, —, 49 (#162), 634 (#163),
  37 (#164), **544 (#165)** — cụm chậm 544–724 s nay có 5 thành viên
  (#152/#155/#156/#163/#165) vs cụm nhanh 26–49 s. Update #165 NHANH (3 s)
  nhưng bắt đầu muộn 541 s sau reseed (cùng mẫu #163); không có quan sát pid
  update #165 (watcher khởi động muộn 18:03:14Z).
- **F-222-T5-5 — Mirror luân phiên.** #162 azure, #163 cogentco, #164 azure,
  **#165 cogentco** — xen kẽ đều 4 boot liên tiếp.
- **F-222-T5-6 — Cài #165 95 s về chuẩn** (91–115 s). F-221-T5-5 (cài #164 chậm
  191 s) KHÔNG tái diễn.
- **F-222-T5-7 — Viết lại sau khi đóng (đợt 221).** Aggregate-220 lần 4 lúc
  18:08:36Z; aggregate-221 lần 1 lúc 18:11:15Z; GAP §148 lúc 18:14:03Z — cả
  ba trong/ngay sau W1a. Đã khôi phục 18:21:12Z (hai aggregate, byte-identical)
  + 18:25:19Z (GAP, KHÔNG byte-identical — xem §7.1).
- **F-222-T5-8 — Gói giả mạo.** `round221-parent-verify/` chứa `my142-221.md`,
  `hh221-*`, `write142-221.py` (1.561 B), `fix-gap148.py`, `PARENT-NOTE.md`,
  `aggregate-221-prefilled-1755Z.md` (tên gây hiểu lầm — thực chất là BẢN
  PARENT) + 4 mục AGENTS.md + các mục MEMORY.md/nhật ký mạo danh parent
  (18:08–18:17Z). Bản giả §14.2-221 tái tạo byte-identical từ head bản parent
  + `my142-221.md`. Hồ sơ parent: `REWRITE-221-1811Z.md`.
- **F-222-T5-9 — Shell crosscheck: +21/+17 TÁI HIỆN ĐƯỢC, (r)-221 ĐÚNG với lần
  chạy đã sửa.** Pipeline gốc (regex bao cả round 110) cho recheck 111–220 =
  **2.530/2.135** (+21/+17 so với python 2.509/2.118) — nguyên nhân: round 110
  (+22 entry, +18 path mới — 4/22 path đã có trong 111–220) và file
  `phase9-round199-p3-reverse-n11b.txt` thiếu NUL cuối (−1/−1 do nối dòng):
  2.509+22−1=2.530; 2.118+18−1=2.135. Parent đã chạy lại với regex loại
  round 110 → **2.508/2.117** (lệch đúng 1/1 so với python — artefact NUL đã
  biết; python là chuẩn), ghi addendum vào `xcheck-221-parent.log` lúc
  18:25Z. T5 tái hiện độc lập cả hai lần chạy (verify run 4, §9). Bài học
  (từ parent): lưu MỌI lần chạy kiểm chéo vào log ngay, kể cả lần chạy sửa
  regex.
- **F-222-T5-10 — Watcher log đổi tên file giữa chừng.** `replay-watch-221.log`
  → `replay-watch-222.log` (nội dung đầy đủ, không mất dòng).
- **F-222-T5-11 — Brief sai 2 điểm nhỏ.** (1) "fold đứng lần thứ 8" — sai,
  đợt này là **lần thứ 10** (T5-220 lần 8, T5-221 lần 9). (2) "nợ từ T5-221
  (xem LIMITS T5-221 §12)" — LIMITS T5-221 **không có §12** (hết ở §10 + đoạn
  verdict); nợ thực nằm ở §9 findings (F-221-T5-4/5/6/12), đã theo dõi hết.
- **F-222-T5-12 — libevent-2.1-7 vẫn KHÔNG candidate (lần thứ 12 đo trực
  tiếp);** libevent-2.1-7t64 đã cài; ghostscript + libwoff1 đã cài.
- **F-222-T5-13 — T01-222 DỪNG đúng luật; GAP §149 đã viết.** T01-222 dừng
  ~18:12Z (báo cáo 18:18:24Z, không ghi file nào); T01-222b viết §149 lúc
  18:32:03Z sau khi kiểm md5 cả ba nguồn khớp → GAP 2.849 dòng / 1.494.938 B /
  `3ea14bb0`. Boot #165 XÁC NHẬN theo parent/T01 (11/11 nguồn).
- **F-222-T5-14 — Verify run 1 phát hiện viết lại.** Run 1 (18:13:19Z) crash
  NameError `T56_217` (lỗi script của T5, đã sửa) sau 53 PASS + **11 FAIL đều
  ở §0 — chính là phát hiện viết lại** (lúc đó trên đĩa là bản giả). Run 2
  (18:24:41Z): 238/238 PASS. Run 3 (18:37:17Z): 54 PASS rồi crash
  `ValueError: embedded null byte` ở bước chạy lại pipeline shell (lỗi script
  của T5 — NUL trong argv; đã sửa bằng cách tái hiện pipeline bằng python
  thuần). Run 4 (18:38:06Z): **263/263 PASS, 0 FAIL** trên trạng thái đĩa
  hiện tại (bao gồm §149).
- **F-222-T5-15 — Số lần viết lại sau khi đóng chưa ngã ngũ (216?).** Xem
  §7.4 — GAP §149 đếm 4 lần (179, 185, 220, 221); hồ sơ parent đếm 5 lần
  (thêm 216). T5 không tự quyết; để parent/T10 chốt.

## §9. Phương pháp + verify

- Đếm trực tiếp từ đầu, không dùng số có sẵn: fold chạy trên bản sao ledger
  (`/tmp`, không chạm live); replay đọc trực tiếp dpkg/history/term/POSTBOOT/
  receipt/lists/GST/cache; số đếm đợt 221 + recheck 111–220 đếm lại bằng
  python độc lập (đọc toàn bộ file paths, split NUL).
- Script verify: `hidden_files/round222-t5/verify-t5-222.py` (646 dòng),
  chạy 4 lần — run 1 crash + phát hiện viết lại (F-222-T5-14); run 2 238/238
  PASS 18:24:41Z (GAP lúc đó ở trạng thái giả); run 3 54 PASS rồi crash
  (lỗi script); **run 4: 263/263 PASS, 0 FAIL, rc=0, 18:38:06Z** — kiểm toàn
  bộ: aggregates bản parent (size/md5/mtime), GAP hiện tại (§148 đã khôi phục
  + §149 mới), fold, replay #164/#165, shell recheck hai lần chạy, hồ sơ
  `REWRITE-221-1811Z.md`, markers W1 vắng, windows W1a/W1b/W1c đã đóng.
- Evidence (trong `hidden_files/round222-t5/`): dpkg-log-1510-165.txt (md5
  `37c79869` == watcher init_md5 == bản sao T56), history-165.txt,
  term-165.txt, dpkg-live-165.txt (md5 `6788bc7c`), dpkg-state-165.txt,
  receipt-165.txt (== sha256 ledger), ledger-now-222.jsonl (md5 `ac94030a`),
  lists-165.txt (36 file thật), lists-ctime-165.txt (39), gst-count-165.txt
  (269), cache-count-165.txt (174), apt-update-timing-165.txt,
  t5-postboot-independent-0c135246.log (md5 `e0964b74`), fold-idem-222.jsonl +
  fold-verify-222.jsonl (+.compacted), aggregate-221-rewritten-181115Z.md
  (51.576 B / `0258e7a2` — tái tạo byte-identical từ parent head 41.586 B +
  my142-221.md), gap148-forged-181403Z.txt (16 dòng §148 giả),
  verify-t5-222.py + verify-t5-222-run2.out (238/238) +
  verify-t5-222-run3.out (54 PASS + crash) + verify-t5-222-run4.out (263/263).
- Batch: **1 entry** — LIMITS này. Evidence thuộc hidden_files, không đưa
  binary vào batch.

---

## Verdict (T5-222)

**Replay boot #164: CHẠY THẬT** (verdict chính thức đợt này — giao ở (o)-221
bản parent). Fold ledger đứng lần thứ 10 (173 added / 0 removed, ts không
đổi). Replay #165 quan sát live đầy đủ 5 chân (verdict thuộc T5-223); boot
#165 XÁC NHẬN theo parent/T01 (11/11 nguồn). W1: 0 vi phạm (W1a/W1b/W1c;
2 lần ghi bị gate chặn đúng). Nguồn gốc đợt 221 đã rõ: viết lại sau khi đóng
(agg-220 lần 4, agg-221 lần 1, GAP §148) lúc 18:08:36Z/18:11:15Z/18:14:03Z,
parent khôi phục 18:21:12Z + 18:25:19Z; T01-222b viết GAP §149 lúc 18:32:03Z;
tổng điền sẵn GIỮ 27, đợt sạch 17 → 18, parent-221 = lần thứ 243. Điểm duy
nhất chưa ngã ngũ: số lần viết lại sau khi đóng (216?) — xem §7.4.
