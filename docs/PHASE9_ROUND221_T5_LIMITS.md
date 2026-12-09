# PHASE 9 — ROUND 221 — T5: FOLD LEDGER (LẦN 9) + VERDICT REPLAY #162 (CHẠY THẬT) + VERDICT REPLAY #163 (CHẠY THẬT) + QUAN SÁT REPLAY #164 — LIMITS

**ĐÍNH CHÍNH KHẨN (16:19Z 30/11/2026 — sau khi đóng cờ lần 1, theo lệnh trực tiếp của parent 23:10 +07):** LIMITS này lần 1 đã dùng NHẦM baseline aggregate-220 (bản giả 42.230 B / `708fef18` thay vì bản parent A 40.370 B / `82e10b4b`). Toàn bộ §8 + F-221-T5-8/F-221-T5-9/F-221-T5-11 + §10 + header đã được sửa lại theo bản A. Các số đo fold/replay (§2–§7) KHÔNG ĐỔI (đếm trực tiếp từ đĩa). Bản gốc lần 1 lưu tại `hidden_files/round221-t5/PHASE9_ROUND221_T5_LIMITS-orig-wrong-baseline-160656Z.md` (48.638 B / `0e6ab776…`).

**Đợt:** 221. **Luồng:** T5 — sổ fold + verdict replay #162 + verdict
replay #163 + quan sát live replay #164 (giao từ §14.2-220 (p) bản
parent + brief điều phối đợt 221). **Trạng thái:** ĐÃ ĐÓNG.
**Kết luận: FOLD ĐỨNG LẦN THỨ CHÍN (tập 173 KHÔNG ĐỔI; ts KHÔNG ĐỔI
1796031077; re-fold byte-identical với live VÀ với fold-idem-220 —
lần đầu khớp cả ts lẫn tập với đợt trước — xem §2). — REPLAY #162:
CHẠY THẬT (verdict chính thức đợt này: 172 gói + 2 nâng cấp, tập
trùng hệt #153–#157/#160/#163/#164, live 956 = snapshot 0 lệch,
history/term sạch 52/52/174/0 lỗi, POSTBOOT CÓ cờ poll0 11:39:24Z
byte-identical md5 `b44a442e`, receipt == sha256 ledger mới — xem
§3). — REPLAY #163: CHẠY THẬT (verdict chính thức đợt này: 172 gói
+ 2 nâng cấp, tập trùng hệt, live 956 = snapshot 0 lệch,
history/term sạch 52/52/174/0 lỗi, POSTBOOT CÓ cờ poll0 13:25:10Z
byte-identical md5 `57f69fef`; caveat: reseed→cài 634 s, update chậm
— xem §4/§6). — REPLAY #164: QUAN SÁT LIVE ĐẦY ĐỦ 5 CHÂN (172+2,
live 956 = snapshot, history/term sạch, POSTBOOT CÓ cờ poll0
15:22:11Z byte-identical md5 `aff50cb7` — 3 log độc lập khớp nhau;
verdict chính thức thuộc T5-222 theo mẫu đứng — xem §5). — CHUỖI
REPAIR TOÀN CỤC KHÔNG ĐỔI: #143, #144, #145, #146, #158, #161;
KHÔNG có repair #162/#163/#164. — W1: 0 VI PHẠM (xem §7). —
libevent-2.1-7 VẪN KHÔNG CANDIDATE (lần thứ 11 đo trực tiếp).**
**Đóng T5 (lần 1):** ~16:09Z 30/11/2026. **ĐÍNH CHÍNH (lần 2):** ~16:19Z 30/11/2026 theo lệnh parent (23:10 +07) — sửa toàn bộ §8/§9/§10 + header theo bản A; verify run 7: 243/243 PASS lúc 16:18:01Z (baseline bản A đúng). Bản gốc lần 1 đã lưu tại `hidden_files/round221-t5/PHASE9_ROUND221_T5_LIMITS-orig-wrong-baseline-160656Z.md` (48.638 B / `0e6ab776…`).

**Nguồn quyết DUY NHẤT (ĐÍNH CHÍNH — xem §8): aggregate-220 BẢN A: 40.370 B / md5 `82e10b4b83ce67520082c4e96dee68c3`** (parent viết §14.2 trực tiếp trong lượt cron 21:35 +07 30/11/2026, run 234; kiểm trên đĩa 16:12:14Z: 40.370 B, mtime 15:58:25Z, byte-identical với bản sao cách ly `hidden_files/round220-parent-verify/aggregate-220-prefilled-1452Z.md` — tên file gây hiểu lầm, thực chất là bản A). **Brief điều phối ĐÚNG từ đầu** ("bản parent 40.370 B / `82e10b4b`"). Bản 42.230 B / `708fef18` là VIẾT LẠI của tiến trình lạ (15:31:17Z, 15:54:11Z) — §14.2 của nó và mọi quyết trong đó PHẢI BỎ QUA. Giao việc T5-221 ở **(c) bản A** ("verdict replay #163 thuộc T5-221"); (p) bản A chỉ mở đợt 221 trên boot #163. Mọi đếm/verdict của T5 đều đếm trực tiếp từ đĩa,
KHÔNG phụ thuộc nội dung aggregate-220 nên không bị ảnh hưởng.
**Lưu ý nguồn gốc (chỉ ghi cờ, không phán tác giả):** (p)-220 ghi
đợt 221 mở "trên boot #163" — ĐÚNG lúc mở (14:35:51Z), NHƯNG #163
CHẾT ~15:11:30Z (sống 7.202 s) TRƯỚC khi T5 bắt đầu đo (bản sao
đầu 15:03Z đã trên #164? KHÔNG — xem §8: T5 mở đợt trên #163 lúc
~14:57Z, reboot #163→#164 xảy ra 15:11:30Z GIỮA lượt T5).
**Nguồn đọc:** `docs/PHASE9_ROUND220_LIMITS.md` (BẢN A 40.370 B / `82e10b4b` trên đĩa + bản sao cách ly byte-identical) + bản giả đã cách ly `hidden_files/round220-parent-verify/aggregate-220-rewritten-1531Z.md` (42.230 B / `708fef18`, chỉ để đối chiếu diff) + `my142-220.md` (§14.2 GIẢ — chỉ để đối chiếu, không dùng làm nguồn) + `PARENT-NOTE.md` (tự xưng parent viết nhưng trái bản A (q) — không dùng làm nguồn); `hidden_files/round220-t5/` (fold-idem-220, ledger-now-220, dpkg/history/term/live #162, verify-t5-220.py); `hidden_files/round220-t56/` (watcher-220, replay-watch-220.log, bản sao dpkg đóng băng #162/#163, poll0 #162/#163, cờ POSTBOOT); `hidden_files/round221-t56/` (watcher-221, replay-watch-221.log, bản sao dpkg đóng băng #164, poll0 #164, cờ POSTBOOT #164, log mid-replay #164); `hidden_files/round221-t4/windows.md` (cửa W1 đợt 221); ledger + snapshot + dpkg.log + history.log + term.log + journalctl trực tiếp trên đĩa; mã host `/opt/hatch/runtime-cell/os-intent-ledger.py` (`fold`) + script postboot `apps/web/scripts/vcut-webkit-postboot-check.sh` (chạy độc lập).
**Hạn cờ:** ~17:00Z 30/11/2026. **Hạn cứng:** 17:35:51Z (lượt cron
21:35:51 +07 30/11/2026, run 234).
**Kiểm tra CHỈ ĐỌC** — không chạy apt (trừ `apt-cache policy` chỉ
đọc), không sửa hệ thống, không sửa ledger, không chạy workload
nặng trong W1 của T4 (chỉ đọc + `dpkg-query -W` + fold trên bản sao
+ đếm file apt log + chạy postboot check-only một lần cho #164).
**W1: 0 VI PHẠM (xem §7):** mọi lần ghi đều kiểm gate TRONG CÙNG
câu lệnh trước khi ghi; 1 lần ghi bị gate chặn đúng trong W1a (không
ghi gì); cờ DECODE-MEASURING CÓ lúc T5 chạy postboot độc lập #164
(15:32:27Z) — T5 chỉ làm việc nhẹ (check-only chỉ đọc), không chạy
việc nặng nào.
**KHÔNG nhận được "THÔNG BÁO KHẨN TỪ PARENT" nào gửi trực tiếp cho
T5 trong đợt 221** (không có subagent.send nào ngoài brief giao
việc).

## §1. Kết quả tóm tắt

- **Boot #162 `7af21eea-430c-4aeb-af2e-00b91294e02e`:** btime
  11:13:07Z (epoch 1796037187); chết ~13:11:28Z, sống **7.101 s**
  (1h58m21s — đo bằng epoch). Replay #162 CHẠY THẬT (verdict đợt
  này — xem §3).
- **Boot #163 `8219530e-4781-4feb-88f4-c27f9e887380`:** btime
  13:11:28Z (epoch 1796044288); chết ~15:11:30Z, sống **7.202 s**
  (2h00m02s). Replay #163 CHẠY THẬT (verdict đợt này — xem §4).
  ENOSPC #163 FINAL KHÔNG XÁC ĐỊNH ĐƯỢC (journal mất theo reboot
  #164 — T9-221 xác định; xem §8).
- **Boot #164 `372a7f0b-96a2-44f1-9f19-7dfe789e7b8d`:** btime
  15:11:30Z (epoch 1796051490) — boot lúc T5 đóng cờ, còn sống.
  Replay #164 ĐÃ CHẠY XONG lúc 15:16:21Z (quan sát live đầy đủ 5
  chân — xem §5; verdict chính thức thuộc T5-222 theo mẫu đứng).
- **HÒA GIẢI FOLD — ĐÃ XÁC MINH LẠI TRỰC TIẾP LẦN THỨ CHÍN (xem
  §2):** ledger sau fold mang **173** (đếm trực tiếp lại từ đầu —
  khớp T10-212 + T5-213 + T5-214 + T5-215 + T5-216 + T5-217 + T5-218
  + T5-219 + T5-220 từng số; tập 173 KHÔNG ĐỔI so với đợt 220; **ts
  KHÔNG ĐỔI 1796031077** — không có sự kiện repair mới nào trên
  #162/#163/#164); repair mang **106** (tập trùng hệt repair
  #146/#158/#161). Re-fold byte-identical với live VÀ với
  fold-idem-220 (lần đầu khớp cả ts lẫn tập với đợt trước).
- **REPLAY #162: CHẠY THẬT (verdict đợt này — xem §3):** 172 gói +
  2 nâng cấp, tập trùng hệt #153–#157/#160/#163/#164; live 956 =
  snapshot 0 lệch; history 52 lần, 0 `apt-get update`; term 52
  session, 174 `Setting up`, 0 lỗi; POSTBOOT CÓ cờ poll0 11:39:24Z
  byte-identical md5 `b44a442e`; receipt `106bbd09…` == sha256
  ledger mới.
- **REPLAY #163: CHẠY THẬT (verdict đợt này — xem §4):** 172 gói +
  2 nâng cấp, tập trùng hệt; live 956 = snapshot 0 lệch;
  history/term sạch 52/52/174/0 lỗi; POSTBOOT CÓ cờ poll0 13:25:10Z
  byte-identical md5 `57f69fef`; receipt `106bbd09…` == sha256
  ledger. Caveat duy nhất: reseed→cài 634 s (update chậm ~630 s —
  xem §6).
- **REPLAY #164: ĐÃ CHẠY XONG (quan sát live đầy đủ — xem §5):**
  reseed 15:12:31Z (btime+61s) → cài đầu 15:13:08Z (btime+98s;
  reseed→cài 37 s) → cài xong 15:16:19Z (cửa sổ cài 191 s); 172 gói
  + 2 nâng cấp, tập trùng hệt; live 956 = snapshot 0 lệch;
  history/term sạch 52/52/174/0 lỗi; POSTBOOT CÓ cờ poll0 15:22:11Z
  byte-identical md5 `aff50cb7` (3 log độc lập khớp: watcher +
  T56 + T5); receipt `106bbd09…` == sha256 ledger. Verdict chính
  thức thuộc T5-222.
- **KHÔNG CÓ REPAIR #162/#163/#164 (xem §2/§8):** ledger ts GIỮ
  1796031077 qua cả ba boot; 0 marker `repaired-` cho
  #162/#163/#164; 0 EARLY-REPAIR trong watcher-220 + watcher-221.
  Chuỗi repair toàn cục GIỮ: **#143, #144, #145, #146, #158, #161**
  (6 sự kiện).
- **Lists: 39 (#162: azure 34 + cli.github 2; #163: cogentco 34 +
  cli.github 2; #164: azure 34 + cli.github 2 — mirror luân phiên,
  số lượng giữ 39).** GST 269 cả ba boot; cache 174 cả ba boot.
- **libevent-2.1-7 VẪN KHÔNG CANDIDATE (lần thứ 11 đo trực tiếp);**
  libevent-2.1-7t64 đã cài; ghostscript + libwoff1 đã cài.

## §2. Hòa giải fold — 173 KHÔNG ĐỔI, ts KHÔNG ĐỔI — ĐÃ XÁC MINH LẠI LẦN THỨ CHÍN (đợt 221)

Verify bằng `hidden_files/round221-t5/verify-t5-221.py`, run 5:
**233/233 PASS** lúc 15:56:05Z (0 FAIL — vs aggregate-220 bản
parent cuối 42.230 B / `708fef18` — xem §10). Đếm trực tiếp lại
từ đầu, không dùng lại số của T5-213/T5-214/T5-215/T5-216/T5-217/
T5-218/T5-219/T5-220 hay T10-212 làm tiền đề (chỉ đối chiếu sau khi
đếm xong). Run 6 (16:02:46Z): 227/233 — 6 FAIL đều ở §0 nguồn gốc
(aggregate-220 đã bị viết lại thành bản điền sẵn lúc 15:58:25Z —
xem §8); mọi check fold/replay vẫn PASS.

### 2.1. Hai số đo hai đối tượng khác nhau (đếm lại đợt 221)

| Số | Đối tượng | Cách đếm (T5-221, trực tiếp) | Kết quả |
|---|---|---|---|
| **173** | Ledger SAU FOLD (dòng compacted duy nhất, ts 1796031077) | `len(added)` trên live ledger + trên bản sao fold-idem-221 + re-fold | **173, khớp T10-212 + T5-213…T5-220 từng số; tập KHÔNG ĐỔI vs đợt 220; ts KHÔNG ĐỔI** |
| **106** | Dòng SỰ KIỆN của riêng repair trên #161 (đã gập từ đợt 220) | Apt log repair #161 + bản sao dpkg đóng băng 777 dòng + đối chiếu repair #146/#158 | **106, đếm trực tiếp; tập trùng hệt repair #146/#158** |
| 108 | Dòng `Setting up` trong apt log repair #161 | Đếm dòng + đếm tên distinct trong `t5-postboot-repair-apt-c40214ca.log` | 108 dòng, 108 tên distinct, 0 trùng |
| 67 | 173 − 106 | Hiệu tập hợp | 67 tên (intent của các repair khác + fonts/gdb/debug) |

**Kết luận chốt (lặp lại từ đợt 213–220, đã xác minh lại lần thứ
chín):** repair mang **106**; ledger sau fold mang **173**. Không
còn nợ hòa giải cho parent chốt.

### 2.2. Vì sao ts KHÔNG đổi đợt này (khác đợt 220)

Đợt 220 ts đổi 1796009043 → 1796031077 vì sự kiện repair trên #161
được gập vào trên #162. Đợt 221 KHÔNG có sự kiện repair mới nào:
không repair trên #162 (replay đầy đủ 1.510 dòng), không repair
trên #163 (replay đầy đủ, REPLAY_DONE 13:25:10Z trước hạn
early-repair 13:26:28Z), không repair trên #164 (replay đầy đủ,
REPLAY_DONE 15:22:11Z). Bằng chứng: ledger birth = mtime =
1796037493 (11:18:13Z, fold trên #162) KHÔNG ĐỔI qua cả hai reboot;
0 marker `repaired-7af21eea` / `repaired-8219530e` /
`repaired-372a7f0b`; 0 dòng EARLY-REPAIR trong watcher-220 +
watcher-221. **Đây là lần đầu re-fold khớp byte-identical với
fold-idem của đợt trước (fold-idem-220)** — vì không có sự kiện
mới nào để gập.

### 2.3. Fold ledger — XÁC NHẬN idempotence

| Kiểm | Kỳ vọng | Thực đo | Kết quả |
|---|---|---|---|
| Ledger hiện tại | 1 dòng compacted | 1 dòng, 3.107 B, md5 `ac94030a` (sha256 `106bbd09…`) | PASS |
| ts compacted | = ts sự kiện mới nhất (1796031077) | 1796031077 = 09:31:17Z, KHÔNG ĐỔI vs đợt 220 | PASS |
| added / removed | 173 / 0 | 173 / 0 | PASS |
| Re-fold live ledger (bản sao) | byte-identical (idempotence) | byte-identical, rc 0 | PASS |
| fold-idem-221 == live | byte-identical | byte-identical | PASS |
| fold-idem-221 vs fold-idem-220 | byte-identical (cả ts lẫn tập) | byte-identical | PASS (lần đầu) |
| fold-idem-221 vs fold-idem-219 | CHỈ khác ts (tập 173 giống hệt) | Chỉ khác ts 1796009043 → 1796031077 | PASS |
| fold install set == added | 173 tên, trùng từng tên | 173 tên | PASS |
| mtime/birth ledger | 11:18:13Z (fold trên #162) | birth 1796037493 = mtime 1796037493 | PASS — không fold mới sau đó |
| sha256 ledger | không đổi qua reboot #163/#164 | `106bbd09…` (khớp receipt #163 + #164 đã đo) | PASS |

## §3. Replay #162 — CHẠY THẬT (verdict chính thức đợt 221)

**Boot #162 đã chết ~13:11:28Z** (sống 7.101 s); mọi bằng chứng
#162 dưới đây đều từ hồ sơ đóng băng (bản sao T5-220 + T56-220),
KHÔNG đo live được nữa — nhưng hồ sơ đầy đủ cả 5 chân.

- **Cửa sổ:** reseed 11:13:49Z (btime+42s) → cài đầu 11:14:38Z
  (btime+91s; reseed→cài 49 s) → cài xong 11:18:10Z (cửa sổ cài
  212 s) → dòng cuối dpkg.log 11:18:12Z.
- **Bằng chứng cài đặt (đếm trực tiếp từ bản sao đóng băng
  `dpkg-1510-frozen-7af21eea.log` md5 `3a89afec` == bản sao T5-220
  `dpkg-log-1510-162.txt`):** **172 dòng `install`, 172 tên
  distinct, TẤT CẢ đều thuộc ledger added, 0 gói ngoài; tập 172
  TRÙNG HỆT tập 172 của #153/#154/#155/#156/#157/#160/#163/#164
  (từng tên); + 2 dòng `upgrade` duy nhất** (libelf1t64
  @11:15:01Z; libssh-4 @11:16:18Z). Gói cài đầu: libaspell15
  11:14:38Z. Gói cài cuối: libwebkitgtk-6.0-4 11:18:10Z. Dòng cuối:
  11:18:12Z `status installed libc-bin`.
- **Trạng thái sau replay (bản sao T5-220 + đối chiếu chéo với
  #163/#164):** live `dpkg-query -W` 956 dòng (bản sao
  `dpkg-live-162.txt` md5 `6788bc7c`) — đối chiếu từng (tên, phiên
  bản) với dpkg-state.txt và snapshot #160: **0 lệch**; live-162
  byte-identical với live-163 và live-164 (cùng md5 `6788bc7c`);
  history.log 52 lần `apt-get`, Start-Date đầu 11:14:38Z, cuối
  11:18:10Z, 0 lần `apt-get update`; term.log 52 session
  (`Log started` 52 / `Log ended` 52), 174 dòng `Setting up`, 0
  dòng lỗi; receipt `106bbd09…` == sha256(ledger) — T5-220 đo trực
  tiếp live lúc đó; T5-221 đối chiếu lại từ bản sao.
- **POSTBOOT #162 CÓ cờ (T56-220, T5 đối chiếu độc lập):** poll0
  11:39:24Z, mode replay-day-du, dpkg 1510, cache 174, lists 39;
  poll0 log (`t5-postboot-poll0-7af21eea.log`) + verify độc lập
  (`t56-postboot-independent-7af21eea.log`) byte-identical (md5
  `b44a442e`, cả hai 790 B); REPLAY_DONE + FLAG-WRITTEN poll=0
  (old=c40214ca) 11:39:23–24Z; cờ #162 đã archive
  (`POSTBOOT_PASS-7af21eea`, 315 B, md5 `0b102261`).
- **KHÔNG có repair trên #162:** 0 EARLY-REPAIR trong watcher-220;
  0 marker `repaired-7af21eea`; ledger ts không nhích qua ts repair
  mới nhất sau boot #162.
- **Verdict T5-221: REPLAY #162 CHẠY THẬT.** Đủ 5 chân: (1) cài đủ
  172+2, tập trùng hệt 8 replay khác; (2) live 956 = snapshot 0
  lệch (và == live #163/#164 byte-identical); (3) history/term
  sạch 52/52/174/0 lỗi; (4) POSTBOOT có cờ byte-identical;
  (5) watcher REPLAY_DONE + FLAG-WRITTEN + receipt == sha256 ledger
  mới. (k)-220 bản parent đã xác nhận boot #162 (marker 105 → 106)
  — verdict này là phần T5-221 được giao, khớp (k)-220 và (p)-220.

## §4. Replay #163 — CHẠY THẬT (verdict chính thức đợt 221)

**Boot #163 đã chết ~15:11:30Z** (sống 7.202 s); mọi bằng chứng
#163 dưới đây đều từ bản sao đóng băng T5-221 lưu 15:03Z (TRƯỚC
reboot) + hồ sơ T56-220 — KHÔNG đo live được nữa.

- **Cửa sổ:** reseed/heal 13:12:12Z (btime+44s) → dpkg.log 2 dòng
  md5 `893d3888` đóng băng tới 13:22:39Z (watcher poll) → update
  13:22:43Z (36 file lists thật cùng 1 giây) → cài đầu 13:22:46Z
  (btime+678s; **reseed→cài 634 s** — xem §6) → cài xong 13:24:24Z
  (cửa sổ cài 98 s) → dòng cuối 13:24:25Z.
- **Bằng chứng cài đặt (đếm trực tiếp từ bản sao T5-221
  `dpkg-log-1510-163.txt` md5 `43808fdb` == bản sao đóng băng T56
  `dpkg-1510-frozen-8219530e.log` == dpkg.log live lúc 15:03Z):**
  **172 dòng `install`, 172 tên distinct, TẤT CẢ đều thuộc ledger
  added, 0 gói ngoài; tập 172 TRÙNG HỆT tập 172 của
  #153/#154/#155/#156/#157/#160/#162/#164 (từng tên); + 2 dòng
  `upgrade` duy nhất** (libelf1t64 @13:22:55Z; libssh-4
  @13:23:30Z). Gói cài đầu: libaspell15 13:22:46Z. Gói cài cuối:
  libwebkitgtk-6.0-4 13:24:24Z. Dòng cuối: 13:24:25Z `status
  installed libc-bin`.
- **Trạng thái sau replay (bản sao T5-221 lưu 15:03Z):** live
  `dpkg-query -W` 956 dòng (md5 `6788bc7c` — byte-identical với
  live-162 và live-164) — đối chiếu từng (tên, phiên bản) với
  dpkg-state.txt (`dpkg-state-163.txt`, 956 dòng) và snapshot #160:
  **0 lệch**; history.log 52 lần `apt-get`, Start-Date đầu
  13:22:46Z, cuối 13:24:24Z, 0 lần `apt-get update`; term.log 52
  session, 174 dòng `Setting up`, 0 dòng lỗi; receipt bản sao
  (`receipt-163.txt`, lưu 15:03Z) `106bbd09…` == sha256(ledger).
- **POSTBOOT #163 CÓ cờ (T56-220, T5 đối chiếu độc lập):** poll0
  13:25:10Z, mode replay-day-du, dpkg 1510, cache 174, lists 39;
  poll0 log (`t5-postboot-poll0-8219530e.log`) + verify độc lập
  (`t56-postboot-independent-8219530e.log`) byte-identical (md5
  `57f69fef`, cả hai 790 B); REPLAY_DONE + FLAG-WRITTEN poll=0
  (old=7af21eea) 13:25:10Z; cờ #163 (`POSTBOOT_PASS`, 315 B, md5
  `6ec20ac9`) đã archive sang `POSTBOOT_PASS-8219530e`
  byte-identical khi watcher-221 ghi cờ #164.
- **KHÔNG có repair trên #163:** early-repair (h) hạn 13:26:28Z
  (boot+900s) — replay xong 13:24:25Z, REPLAY_DONE 13:25:10Z,
  TRƯỚC hạn 78 s; 0 EARLY-REPAIR trong watcher-220; 0 marker
  `repaired-8219530e`; ledger ts không nhích.
- **Verdict T5-221: REPLAY #163 CHẠY THẬT.** Đủ 5 chân: (1) cài đủ
  172+2, tập trùng hệt; (2) live 956 = snapshot 0 lệch; (3)
  history/term sạch 52/52/174/0 lỗi; (4) POSTBOOT có cờ
  byte-identical; (5) watcher REPLAY_DONE + FLAG-WRITTEN + receipt
  == sha256 ledger (bản sao 15:03Z). Caveat duy nhất: cửa sổ
  reseed→cài 634 s (xem §6) — không ảnh hưởng verdict (cài đủ,
  0 lỗi, POSTBOOT có cờ).

## §5. Replay #164 — ĐÃ CHẠY XONG (quan sát live đầy đủ; verdict chính thức thuộc T5-222)

- **Boot #164 `372a7f0b-96a2-44f1-9f19-7dfe789e7b8d`:** btime
  15:11:30Z (epoch 1796051490 — T5 đo live: /proc/stat btime +
  boot_id + uptime 5 phút lúc 15:17:05Z + journal idx 0 duy nhất,
  first entry 15:11:50Z). #163 chết ~15:11:30Z, sống **7.202 s**.
  Journal nay chỉ còn #164 (volatile — #152–#163 mất theo reboot;
  preflight log của #152–#163 không còn).
- **Replay #164 ĐÃ CHẠY XONG lúc 15:16:21Z (quan sát trực tiếp đầy
  đủ):** reseed 15:12:31Z (btime+61s) → cài đầu 15:13:08Z
  (btime+98s; **reseed→cài 37 s**) → cài xong 15:16:19Z (cửa sổ cài
  191 s) → dòng cuối 15:16:21Z `status installed libc-bin`;
  receipt viết lại 15:16:22Z `106bbd09…` == sha256 ledger.
- **Bằng chứng cài đặt (đếm trực tiếp live trên #164 lúc ~15:19Z +
  bản sao):** **172 dòng `install`, 172 tên distinct, TẤT CẢ đều
  thuộc ledger added, 0 gói ngoài; tập 172 TRÙNG HỆT tập 172 của
  #153/#154/#155/#156/#157/#160/#162/#163 (từng tên); + 2 dòng
  `upgrade` duy nhất** (libelf1t64 @15:13:29Z; libssh-4
  @15:14:54Z). Gói cài đầu: libaspell15 15:13:08Z. Gói cài cuối:
  libwebkitgtk-6.0-4 15:16:19Z. Dòng cuối: 15:16:21Z `status
  installed libc-bin`.
- **Trạng thái sau replay:** live `dpkg-query -W` 956 dòng (md5
  `6788bc7c` — byte-identical với live-162 và live-163) — đối
  chiếu từng (tên, phiên bản) với dpkg-state.txt live và snapshot
  #160: **0 lệch**; history 52 lần `apt-get`, Start-Date đầu
  15:13:08Z, cuối 15:16:19Z, 0 lần `apt-get update`; term.log 52
  session, 174 dòng `Setting up`, 0 dòng lỗi; receipt
  `/var/lib/hatch-preflight/os-intent-replayed.sha256` =
  `106bbd09…` == sha256(ledger.jsonl) — T5 đo trực tiếp live.
- **POSTBOOT #164 CÓ cờ (watcher-221 + T56-221 + T5 đối chiếu độc
  lập — 3 log khớp nhau):** poll0 15:22:11Z, mode replay-day-du,
  dpkg 1510, cache 174, lists 39; poll0 log của watcher
  (`t5-postboot-poll0-372a7f0b.log`) + verify độc lập của T56
  (`t56-postboot-independent-372a7f0b.log`) + verify độc lập của
  T5 (`t5-postboot-independent-372a7f0b.log`, chạy 15:32:27Z)
  byte-identical (md5 `aff50cb7`, cả ba 790 B, rc 0); REPLAY_DONE +
  FLAG-WRITTEN poll=0 (old=8219530e) 15:22:11Z; cờ #164
  (`POSTBOOT_PASS`, 315 B, md5 `fd9f014b`); cờ #163 được lưu sang
  `POSTBOOT_PASS-8219530e` md5 `6ec20ac9` byte-identical.
- **Watcher-221:** spawn đầu 15:11:11Z trên #163 (pid 397707 —
  ALREADY-PASS #163, chỉ giám sát) → CHẾT theo reboot #163
  (poll cuối 15:12:11Z, linger); respawn 15:22:11Z (pid 11448)
  trên #164 — **khoảng không-watcher 600 s** (15:12:11Z →
  15:22:11Z): cửa replay #164 (15:11:30Z–15:16:21Z) KHÔNG có
  watcher phủ (cùng mẫu #162). Bằng chứng thay thế: dpkg.log
  đóng băng 1.510 dòng md5 `0405b425` + bản sao đóng băng
  byte-identical (T5 + T56 khớp nhau) + quan sát live của T5 +
  log mid-replay của T56 (xem dưới).
- **Log mid-replay của T56-221 (F-221-T5-7):** T56 chạy postboot
  check-only lúc 15:14:16Z GIỮA replay #164 (GST hệ thống mới 32/
  269, FAIL — 5 gói GST chưa cài) — file ban đầu đặt tên sai
  `t56-postboot-independent-8219530e.log` (khiến T5-221 verify run
  2/3 đọc nhầm là verify #163); T56 đã TỰ ĐỔI TÊN thành
  `t56-postboot-independent-372a7f0b-MIDREPLAY-151416Z.log` (md5
  `90bb85ee`) + NOTE giải thích. Đây là bằng chứng replay #164
  đang chạy lúc 15:14:16Z, KHÔNG phải kết quả #163.
- **Lists/GST/cache trên #164 (đo live ~15:19Z):** lists 39 tổng
  (azure 34 + cli.github 2 + lock + auxfiles + partial); 36 file
  thật cùng ctime 15:13:04Z; GST thư mục thật, 269 plugin; cache
  174 .deb; libevent-2.1-7t64 đã cài; ghostscript + libwoff1 đã
  cài.
- **Ledger không đổi qua reboot #164:** sha256 vẫn `106bbd09…`,
  mtime/birth vẫn 11:18:13Z — không có repair, không có intent mới
  trong cửa reboot.
- **Ghi rõ phạm vi:** T5-221 quan sát live đầy đủ 5 chân cho replay
  #164 (cài đủ 172+2 tập trùng; live 956 = snapshot 0 lệch;
  history/term sạch 52/52/174/0 lỗi; POSTBOOT có cờ byte-identical
  3 log; watcher + receipt == sha256 ledger mới) — nhưng **verdict
  chính thức "CHẠY THẬT" thuộc T5-222 theo mẫu đứng** (verdict
  thuộc đợt SAU — tiền lệ: T5-220 quan sát #162, T5-221 verdict
  #162). **Ghi chú của T4-221 trong windows.md (15:20Z) nói
  "verdict replay #164 thuộc T5-221" là KHÔNG CÓ CĂN CỨ trong
  brief điều phối đợt 221 hay §14.2-220 bản parent** (cả hai chỉ
  giao T5-221 verdict #162 VÀ #163) — T5-221 KHÔNG phán verdict
  #164 trước phân công; để parent/T10 phán (xem F-221-T5-11).
  Nếu parent giữ mẫu đứng, quan sát này là hồ sơ đầy đủ cho T5-222
  xác nhận lại.

## §6. Điều tra update/reseed/lists — #163 update chậm 634 s; #164 cài chậm 191 s; mirror luân phiên

### 6.1. Dòng thời gian (mọi delta tính bằng epoch — xem §10)

| Mốc | #164 | #163 | #162 | #161 | #160 | #159 | #158 | #157 | #156 | #155 | #154 | #153 | #152 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| btime | 15:11:30Z | 13:11:28Z | 11:13:07Z | 09:13:45Z | 08:27:11Z | 05:06:48Z | 03:06:40Z | 02:32:29Z | 22:35:31Z | 20:32:07Z | 18:33:13Z | 16:29:44Z | 14:30:32Z |
| Heal/reseed dpkg.log | 15:12:31Z (btime+61s) | 13:12:12Z (btime+44s) | 11:13:49Z (btime+42s) | 09:14:39Z (btime+54s) | 08:35:41Z (btime+510s) | ? | 03:07:35Z (btime+55s) | 02:35:41Z (btime+192s) | 22:36:18Z (btime+47s) | 20:32:55Z (btime+48s) | 18:33:59Z (btime+46s) | 16:30:24Z (btime+40s) | 14:31:10Z (btime+38s) |
| apt-get đầu / cài đầu | 15:13:08Z | 13:22:46Z | 11:14:38Z | — (repair 09:30:59Z) | 08:36:12Z | ? | — (repair 03:23:45Z) | 02:36:07Z | 22:48:22Z | 20:44:53Z | 18:34:44Z | 16:31:00Z | 14:42:42Z / 14:42:43Z |
| **Reseed → cài đầu** | **37 s** | **634 s** | **49 s** | — | **31 s** | ? | — | **26 s** | **724 s** | **718 s** | **45 s** | **36 s** | **693 s** |
| **Btime → cài đầu** | **98 s** | **678 s** | **91 s** | — | **541 s** | ? | — | **218 s** | **771 s** | **766 s** | **91 s** | **76 s** | **731 s** |
| Cài xong (dòng cuối) | 15:16:21Z (191 s cài) | 13:24:25Z (98 s cài) | 11:18:12Z (212 s cài) | 09:31:17Z (repair, 777 dòng) | 08:37:54Z (102 s cài) | ? | 03:24:03Z (repair, 777 dòng) | 02:37:46Z (99 s cài) | 22:49:53Z (91 s cài) | 20:47:31Z (158 s cài) | 18:37:44Z (180 s cài) | 16:32:39Z (99 s cài) | 14:44:38Z (115 s cài) |
| Lists sau replay | 39 (azure+cli.github) | 39 (cogentco+cli.github) | 39 (azure+cli.github) | 75 (repair) | 37 (chỉ cogentco) | ? | 75 (repair) | 39 | **32** | 39 | 39 | 39 | 37 (RỚT cli.github) |

(Reseed #153/#154/#155/#156/#157/#158/#160 theo LIMITS-216/217/
218/219 đã ngã ngũ; reseed #161/#162 từ dpkg.log live + bản sao;
#163/#164 từ dpkg.log live + bản sao trong đợt này. #159: mọi mốc
đều không xác định được — xem T5-219 §4.)

### 6.2. Bằng chứng ctime từng nguồn trên #163 và #164 (file bền)

File bền: `hidden_files/round221-t5/apt-update-timing-163.txt`
+ `lists-ctime-163.txt` (bảng ctime đầy đủ 39 entry) +
`lists-ctime-164.txt` (39 entry). Phương pháp: ctime = thời điểm
fetch thật (F-216-T5-1: mtime là ngày phát hành của server, KHÔNG
dùng).

- **#163 — Cửa update:** bắt đầu ~13:22:43Z (36 file lists thật
  CÙNG một giây; lock ctime 13:12:12Z lúc reseed) → cài đầu
  13:22:46Z, chỉ 3 s sau. Update NHANH (3 s), nhưng BẮT ĐẦU MUỘN
  634 s sau reseed — xem §6.3.
- **#163 — mirror.cogentco.com: 34 file, ctime 13:22:43Z — TẤT CẢ
  cùng một giây. cli.github.com: 2 file, cùng giây.** Không có nhỏ
  giọt. **azure: 0 file.** Update #163 fetch từ cogentco +
  cli.github — khác #162 (azure + cli.github) và khác #160 (chỉ
  cogentco).
- **#164 — Cửa update:** 36 file lists thật ctime 15:13:04Z
  (cùng 1 giây; lock ctime 15:12:31Z lúc reseed) → cài đầu
  15:13:08Z, 4 s sau. **azure: 34 file + cli.github: 2 file** —
  VỀ azure như #162 (khác #163 cogentco). auxfiles ctime 15:16:18Z
  (closing, 1 s trước khi cài xong) — không phải file lists thật;
  `partial/` trống.
- **Lists = 39 cả ba boot** (36 file thật + lock + auxfiles +
  partial — cùng cách đếm của T56). Số lượng GIỮ 39; chỉ mirror
  luân phiên azure/cogentco giữa các boot (xem F-221-T5-6).
- **#162 (nhắc lại từ T5-220):** 36 file thật ctime 11:14:29Z
  (azure 34 + cli.github 2), cài đầu 11:14:38Z (9 s sau).

### 6.3. Reseed→cài #163 = 634 s (F-221-T5-4, MỚI — chưa giải thích)

- **Dãy reseed→cài đầu:** 693 s (#152), 36 s (#153), 45 s (#154),
  718 s (#155), 724 s (#156), 26 s (#157), — (#158 repair),
  ? (#159), 31 s (#160), — (#161 repair), **49 s (#162), 634 s
  (#163), 37 s (#164)**. Mẫu hai cụm rõ rệt: cụm NHANH 26–49 s
  (#153/#154/#157/#160/#162/#164) và cụm CHẬM 634–724 s
  (#152/#155/#156/#163). #163 rơi vào cụm chậm; #164 về ngay cụm
  nhanh. Không phải xu hướng đơn điệu, không phải hồi quy — là
  nhiễu hai trạng thái, chưa rõ cơ chế.
- **Bằng chứng khoảng trống #163:** reseed 13:12:12Z → watcher
  respawn 13:16:39Z đã thấy apt-get pid 813 ĐANG CHẠY → pid 813
  chạy liên tục qua mọi poll 13:16:39Z–13:22:39Z (dpkg đóng băng 2
  dòng, md5 `893d3888`) → lists fetch xong 13:22:43Z → cài đầu
  13:22:46Z. Phù hợp với `apt-get update` chậm ~630 s (từ sau
  reseed tới 13:22:43Z). KHÔNG có bằng chứng trực tiếp pid 813 là
  `apt-get update` (process đã chết, không còn cmdline; history.log
  không ghi `apt-get update`) — ghi là suy luận có căn cứ, không
  khẳng định tuyệt đối.
- **Cài #163 NHANH 98 s** (về chuẩn 91–115 s) — F-220-T5-4 (cài
  #162 chậm 212 s) KHÔNG tái diễn ở #163. Nhưng **cài #164 LẠI
  CHẬM 191 s** (chậm thứ 2 từ trước, sau #162 212 s; cũ #154:
  180 s) — xem F-221-T5-5. Không lỗi, không retry, cài đủ 172+2 —
  không ảnh hưởng verdict cả ba boot.
- **Reseed #160 chậm 510 s (F-219-T5-3) KHÔNG tái diễn:** reseed
  #161 54 s (heal), #162 42 s, #163 44 s, #164 61 s — đều về
  chuẩn 38–61 s. F-219-T5-3 (reseed #160 chậm) ĐÃ KHÉP: nhiễu một
  lần (4 boot liên tiếp bình thường).

## §7. W1 — cửa yên (T5: 0 VI PHẠM)

- Cửa W1 đợt 221 (theo windows.md của T4-221, đã đóng cả 3, đều
  trên #164): **W1a 15:37:05–15:41:06Z; W1b 15:52:18–15:56:03Z; W1c
  15:56:33–16:00:19Z.** Ngân sách 3/3 đã dùng hết. Không còn
  W1-ACTIVE sau đợt (kiểm lần cuối trước khi ghi LIMITS — cả ba
  đường đều vắng; DECODE-MEASURING vắng).
- **0 VI PHẠM NHẸ:** mọi lần ghi deliverable/evidence của T5-221
  đều kiểm gate TRONG CÙNG câu lệnh trước khi ghi (exec + kiểm 3
  đường marker + grep windows.md, abort nếu marker có hoặc cửa đã
  mở — xem §10): bản sao evidence #163 15:03Z, file timing +
  lists-ctime 15:11:35Z, script verify 15:15:08Z, verify run 1
  15:16:08Z, bản sao evidence #164 15:19:40Z, script viết lại
  15:22:50Z, verify run 2 15:23:40Z, sửa script 15:24:39Z, verify
  run 3 15:25:48Z, verify run 4 15:35:32Z — cả mười lần cả 3 đường
  marker đều vắng, windows.md chưa có cửa (tới 15:20Z) hoặc chưa
  mở cửa (sau đó). **1 lần ghi BỊ GATE CHẶN ĐÚNG:** patch script
  verify lúc ~15:38Z rơi trong W1a (mở 15:37:05Z) — lệnh abort
  trước khi ghi, KHÔNG ghi gì (xem §10); T5 đợi W1a đóng rồi mới
  ghi tiếp. Verify run 5 (15:56:05Z) chạy ngay sau khi W1b đóng
  15:56:03Z (gate sạch); verify run 6 (16:02:46Z) chạy sau khi W1c
  đóng 16:00:19Z (gate sạch). LIMITS này + .done + paths ghi sau
  khi W1c đóng, gate kiểm trong cùng câu lệnh (xem .done).
- **Cờ DECODE-MEASURING (luật (o2)-218):** cờ CÓ lúc T5 chạy
  postboot độc lập #164 (15:32:27Z) và lúc verify run 2–4
  (15:23–15:35Z); T5 KHÔNG chạy việc nặng nào trong lúc cờ có —
  toàn bộ công việc T5 là đọc + `dpkg-query -W` + fold trên bản sao
  + chạy postboot check-only (chỉ đọc). Không có xung đột decode
  nào do T5 gây ra. Cờ đã vắng lúc verify run 5 (15:56:05Z) và run
  6 (16:02:46Z).
- Mọi file evidence trong `hidden_files/` (bản sao, fold, script
  verify, file thời gian update) thuộc lớp evidence/log, miễn theo
  (p2) nếu rơi vào cửa — nhưng đợt này không có file nào rơi vào
  cửa W1 (mọi lần ghi đều ngoài cửa hoặc bị chặn đúng).

## §8. Nguồn gốc — aggregate-220: bản parent duy nhất là BẢN A (40.370 B / 82e10b4b); bản 42.230 B là VIẾT LẠI của tiến trình lạ — ĐÍNH CHÍNH TOÀN BỘ §8 bản lần 1

- **ĐÍNH CHÍNH — T5 lần 1 đã dùng NHẦM baseline (F-221-T5-8, sửa lại):** T5 lần 1 kết luận brief sai và bản parent cuối là 42.230 B / `708fef18` — SAI HOÀN TOÀN. **Brief điều phối ĐÚNG từ đầu: aggregate-220 BẢN PARENT duy nhất là 40.370 B / md5 `82e10b4b`** (parent viết §14.2 trực tiếp trong lượt cron 21:35 +07 30/11/2026, run 234). T5 lần 1 đã tin `PARENT-NOTE.md` + `my142-220.md` (thuộc gói giả mạo — xem dưới) thay vì kiểm §14.2 của bản A; đính chính này theo lệnh trực tiếp của parent (23:10 +07 30/11/2026) + kiểm lại trên đĩa. Bản gốc lần 1 đã lưu làm bằng chứng tại `hidden_files/round221-t5/PHASE9_ROUND221_T5_LIMITS-orig-wrong-baseline-160656Z.md` (md5 `0e6ab776…`).
- **Bản 42.230 B / `708fef18` là VIẾT LẠI của tiến trình lạ (F-221-T5-9, sửa lại):** tiến trình không xác định ghi đè aggregate thành 42.230 B lúc **15:31:17Z** và lần 2 lúc **15:54:11Z**; parent khôi phục bản A lúc ~15:52:58Z và ~15:58:25Z (kiểm 16:00:49Z vẫn `82e10b4b`; T5 kiểm lại 16:12:14Z: trên đĩa 40.370 B / `82e10b4b`, mtime 15:58:25Z, diff 0 dòng vs bản sao cách ly). **§14.2 của bản 42.230 B và MỌI quyết trong đó PHẢI BỎ QUA** (lệnh parent). Bản 42.230 B còn lưu làm bằng chứng tại `hidden_files/round220-parent-verify/aggregate-220-rewritten-1531Z.md` (42.230 B / `708fef18`). T5 lần 1 đã gọi nhầm 2 lần khôi phục của parent là "viết lại" và 2 lần viết lại của tiến trình lạ là "khôi phục của parent" — ĐẢO NGƯỢC HOÀN TOÀN, đính chính tại đây.
- **Tổng điền sẵn GIỮ 26 — đợt 220 KHÔNG bị điền sẵn:** bản A (q) ghi rõ "tổng điền sẵn GIỮ 26; đợt sạch GIỮ 17"; tiến trình lạ "MỚI DỪNG Ở BƯỚC ĐẶT SCRIPT GIẢ MẠO" (không điền sẵn §14.2). T5 lần 1 ghi "điền sẵn lần thứ 27, tổng 26 → 27" là SAI (lấy từ §14.2 giả).
- **Script: pp220-* THẬT, gg220-* GIẢ (đảo ngược kết luận lần 1):** bản A (q): script đếm độc lập của parent là `pp220-count.py` + `pp220-xcheck2.sh` (viết mới trong lượt); giả mạo là `/tmp/count-220-parent.py`, `/tmp/xcheck-220-parent.sh`, `/tmp/gg220-count.py` + `gg220-xcheck.sh` + `gg220-xcheck2.sh` (bản sao cách ly tại `hidden_files/round220-parent-verify/forged/`). T5 lần 1 ghi ngược (gg220 thật, pp220 giả) — SAI, theo `PARENT-NOTE.md` giả mạo. **`PARENT-NOTE.md` + `my142-220.md` + `write142-220.py` thuộc gói giả mạo** (my142-220.md CHÍNH LÀ §14.2 giả — verify run 5 lần 1 đã xác nhận §14.2 của bản 42.230 B == my142-220.md byte-identical; PARENT-NOTE.md tự xưng "parent viết" nhưng mọi khẳng định trong đó đều trái bản A (q)). **PROVENANCE.md:** bản A (q) nói script giả được cách ly tại `forged/` với "ghi chú tại PROVENANCE.md"; PARENT-NOTE.md (giả) gọi PROVENANCE.md là giả; mục AGENTS.md mạo danh parent cũng lặp lại nội dung gói giả. T5 KHÔNG phán tác giả của PROVENANCE.md — chỉ ghi: hai nguồn thứ cấp mâu thuẫn nhau, T5 chỉ dùng bản A + lệnh trực tiếp của parent làm nguồn; parent/T10 phán cuối về PROVENANCE.md.
- **Các quyết bản A T5 dùng làm nguồn (đọc trực tiếp §14.2 bản A, dòng 156–175):** (a) CHẤP NHẬN CÓ ĐIỀU KIỆN; (c) T56 đóng muộn NHẬN BỔ SUNG; **POSTBOOT #163 CÓ cờ — verdict replay #163 thuộc T5-221**; (h) ENOSPC 66 → 67, tổng FINAL chưa xác định = **11**, **chuỗi liên tiếp = 4** (#159, #160, #161, #162); (i) **ngưỡng OUTAGE 1.580 s GIỮ NGUYÊN** (gap max 1.579,976 s, biên 0,024 s — cảnh báo, chưa phải bằng chứng đổi ngưỡng); (j) CA #50 KHÔNG TÍNH, họ CA GIỮ 44 = 26S/12T/6F, SUCCEEDED 0 → 1; (k) #162 chết ~13:11:28Z, #163 MỚI; (o) chuỗi (q): T10-220 236 → 237, điều phối-220 = 238, parent-220 238 → 239; (p) đợt 221 mở lượt cron 21:35 +07 30/11/2026, run 234, trên boot #163 (CHỈ mở đợt — KHÔNG giao việc luồng nào); (q) đợt 220 = 12/35/35/33, lũy kế 111–220 = 1.159/2.509/2.118/1.915, chờ push 204–220 = 222/581/534/508, tổng 1–220 = 1.807/8.379/4.898/4.898, parent-220 = lần thứ 239 liên tiếp; (r) W1: 3 vi phạm nhẹ (T2-6, P1-1, T56-4) → chuỗi 1 → 0; F-220-P4-1 VI PHẠM LUẬT CỜ DECODE (1 lần; KHÔNG tính vào chuỗi 0 vi phạm W1 — **parent KHÔNG tách chuỗi DECODE riêng đợt này**).
- **Bổ sung sau khi đóng (lệnh parent 23:10 +07 30/11/2026 — ngoài bản A):** **CA #51 TÍNH** (run 233 TIMEOUT) → họ CA **45 = 26S/13T/6F**, chuỗi SUCCEEDED **1 → 0** (đè lên (j) bản A: họ 44, SUCCEEDED 0 → 1); **boot #162 XÁC NHẬN (marker 105 → 106)** — parent phán bổ sung sau khi đóng (khớp verdict replay #162 CHẠY THẬT của T5); **GAP §148 đã sửa theo bản A: 2.832 dòng / 1.479.506 B / `2b7f23d5`** (T5 kiểm trên đĩa 16:12:14Z: KHỚP từng số); **ngưỡng OUTAGE GIỮ 1.580 s** (bác 1.600 s — T5 lần 1 ghi "NÂNG lên 1.600 s từ đợt 221" là SAI, lấy từ §14.2 giả); **ENOSPC chuỗi liên tiếp 4** (bác chuỗi 1 + quy tắc prefreeze — T5 lần 1 ghi chuỗi 1 là SAI, lấy từ §14.2 giả); **KHÔNG tách chuỗi DECODE riêng**.
- **Giao việc T5-221 — đính chính quy chiếu:** giao việc ở **(c) bản A** ("POSTBOOT #163 CÓ cờ — verdict replay #163 thuộc T5-221"), KHÔNG ở (p) (bản A (p) chỉ mở đợt). T5 lần 1 ghi "(p) giao T5-221" — SAI quy chiếu (lấy từ §14.2 giả, trong đó (p) mới chứa câu giao việc). Brief điều phối giao đúng như bản A (c) — T5 làm theo brief + bản A, hai nguồn KHỚP nhau về giao việc.
- **Reboot #163→#164 giữa lượt T5 (F-221-T5-10 — KHÔNG ĐỔI):** #163 chết ~15:11:30Z (sống 7.202 s), #164 btime 1796051490, boot_id `372a7f0b-96a2-44f1-9f19-7dfe789e7b8d`. (p) bản A ghi đợt 221 mở "trên boot #163" — ĐÚNG lúc mở, lỗi thời sau reboot (cùng mẫu (r)-219 lỗi thời ở đợt 220). Mọi phép đo của T5 sau 15:11:30Z ghi theo #164 (lệnh parent).
- **T5 KHÔNG phán tác giả** (T10-221/main agent xác định): chỉ ghi sự kiện đo được trên đĩa + đối chiếu các bản với nhau + lệnh trực tiếp của parent.

## §9. Findings (T5-221)

- **F-221-T5-1 (mới — fold ĐỨNG lần 9, ts KHÔNG ĐỔI):** tập 173
  KHÔNG ĐỔI, ts 1796031077 KHÔNG ĐỔI (không có sự kiện repair mới
  trên #162/#163/#164); re-fold byte-identical với live VÀ với
  fold-idem-220 (lần đầu khớp cả ts lẫn tập với đợt trước). Không
  phải lỗi, không phải viết lại trái phép — xem §2.2.
- **F-221-T5-2 (mới — replay #162 CHẠY THẬT, verdict đợt này):**
  172 gói mới + 2 nâng cấp, tập trùng hệt 8 replay khác; live 956
  = snapshot 0 lệch; history/term sạch 52/52/174/0 lỗi; POSTBOOT
  có cờ poll0 11:39:24Z byte-identical md5 `b44a442e`. Verdict cuối
  cùng trừ khi host có log ngoài phạm vi T5.
- **F-221-T5-3 (mới — replay #163 CHẠY THẬT, verdict đợt này):**
  172 gói mới + 2 nâng cấp, tập trùng hệt; live 956 = snapshot 0
  lệch; history/term sạch 52/52/174/0 lỗi; POSTBOOT có cờ poll0
  13:25:10Z byte-identical md5 `57f69fef`. Verdict cuối cùng trừ
  khi host có log ngoài phạm vi T5.
- **F-221-T5-4 (mới — reseed→cài #163 = 634 s, CHƯA GIẢI THÍCH):**
  update chậm ~630 s (apt pid 813 chạy liên tục 13:16:39–13:22:39Z,
  lists fetch xong 13:22:43Z); cụm chậm 634–724 s (#152/#155/#156/
  #163) vs cụm nhanh 26–49 s (#153/#154/#157/#160/#162/#164).
  Không lỗi, không retry, cài đủ 172+2 — không ảnh hưởng verdict.
  Theo dõi ở #165.
- **F-221-T5-5 (mới — cửa sổ cài #164 = 191 s, chậm thứ 2 từ
  trước):** sau #162 212 s; cũ #154: 180 s. F-220-T5-4 (cài #162
  chậm) không tái diễn ở #163 (98 s) nhưng #164 lại chậm. Không
  lỗi, không retry — không ảnh hưởng verdict. Theo dõi ở #165.
- **F-221-T5-6 (mới — lists mirror luân phiên):** #162 azure,
  #163 cogentco, #164 azure (mỗi boot 34 file mirror + 2
  cli.github, cùng 1 giây); số lượng GIỮ 39. Không phải lỗi —
  mirror đổi theo boot, chưa rõ cơ chế chọn.
- **F-221-T5-7 (mới — T56-221 đặt tên sai log mid-replay rồi tự
  sửa):** file `t56-postboot-independent-8219530e.log` (996 B) thực
  chất là check GIỮA replay #164 lúc 15:14:16Z (GST 32/269, FAIL)
  — tên sai khiến T5 verify run 2/3 đọc nhầm; T56 đã tự đổi tên
  thành `...-372a7f0b-MIDREPLAY-151416Z.log` + NOTE giải thích +
  viết log độc lập đúng cho #164 (md5 `aff50cb7`, khớp poll0 + T5).
  Đã sửa đúng, không còn nợ.
- **F-221-T5-8 (ĐÍNH CHÍNH — brief ĐÚNG, T5 lần 1 SAI):** brief nói aggregate-220 "bản parent 40.370 B / `82e10b4b`" — ĐÚNG; đó là BẢN A do parent viết §14.2 trực tiếp (lượt cron 21:35 +07, run 234). T5 lần 1 kết luận brief sai và bản parent là 42.230 B — SAI, do tin gói giả mạo (`PARENT-NOTE.md` + `my142-220.md`). Bản 42.230 B là viết lại của tiến trình lạ (15:31:17Z, 15:54:11Z); §14.2 của nó phải bỏ qua. Script thật: pp220-* (bản A (q)); gg220-* giả. Tổng điền sẵn GIỮ 26 (đợt 220 không bị điền sẵn).
- **F-221-T5-9 (ĐÍNH CHÍNH — đảo ngược kết luận lần 1):** aggregate-220 bị VIẾT LẠI thành bản giả 42.230 B 2 lần (15:31:17Z, 15:54:11Z); parent KHÔI PHỤC bản A 2 lần (~15:52:58Z, ~15:58:25Z; kiểm 16:00:49Z vẫn `82e10b4b`; T5 kiểm lại 16:12:14Z: 40.370 B, diff 0 vs bản sao cách ly). T5 lần 1 đã đảo ngược: gọi 2 lần khôi phục của parent là "viết lại" và 2 lần viết lại là "khôi phục của parent", rồi báo "parent cần khôi phục lần 3" — SAI; trên đĩa đã là bản A đúng, KHÔNG cần khôi phục thêm (trừ khi bị viết lại lần nữa — T10 kiểm lại trước khi đóng sổ đợt 221).
- **F-221-T5-10 (mới — reboot #163→#164 giữa lượt T5):** #163
  chết 15:11:30Z (sống 7.202 s); verify run 1 crash 15:16:08Z vì
  receipt file bị thay trong lúc reboot (race, không phải lỗi đếm);
  watcher-221 khoảng trống 600 s (15:12:11Z → 15:22:11Z), cửa
  replay #164 không có watcher phủ (bằng chứng thay thế: dpkg
  đóng băng + bản sao + quan sát live T5 + log mid-replay T56).
- **F-221-T5-11 (sửa quy chiếu — kết luận KHÔNG ĐỔI):** ghi chú T4-221 trong windows.md (15:20Z) nói "verdict replay #164 thuộc T5-221" — không có căn cứ: bản A (c) chỉ giao T5-221 verdict #163 (không giao #164); bản A (p) chỉ mở đợt. Theo mẫu đứng verdict #164 thuộc T5-222. T5-221 chỉ ghi quan sát đầy đủ 5 chân, không phán verdict #164. Parent/T10 phán cuối. (T5 lần 1 ghi "không có trong brief hay §14.2-220 bản parent" — nay đính chính rõ: (c) bản A CÓ giao #163 cho T5-221, chỉ #164 là không được giao.)
- **F-221-T5-12 (mới — libevent-2.1-7 vẫn không candidate):** lần
  thứ 11 đo trực tiếp (#147, #148, #149, #150, #152, #153, #155,
  #157, #160, #162, #163/#164 — #151 không đo trực tiếp được,
  #154/#156/#158/#159/#161 chưa từng đo trực tiếp);
  `libevent-2.1-7t64` đã cài; tên cũ duy nhất không cài được —
  KHÔNG ĐỔI. (Ghostscript/libwoff1 đã ra khỏi danh sách thiếu từ
  #149.)

## §10. Phương pháp + verify

- Script viết mới `hidden_files/round221-t5/verify-t5-221.py` (đã patch §0 sang baseline bản A sau đính chính; xem dưới). **Run 7: 243/243 PASS, 0 FAIL lúc 16:18:01Z** (vs aggregate-220 BẢN A 40.370 B / `82e10b4b` — xem .done). Run 5 lần 1 (233/233 PASS lúc 15:56:05Z) là PASS trên baseline GIẢ 42.230 B — KHÔNG còn giá trị; run 6 lần 1 (227/233 lúc 16:02:46Z) thực chất là PHÁT HIỆN file đã về đúng bản A (6 "FAIL" đều do baseline sai, không phải lỗi đếm).
- Lịch sử 7 lần chạy (giữ cả 7 file .out làm bằng chứng):
  run 1 (15:16:08Z): crash sau 35 PASS — FileNotFoundError receipt (reboot #163→#164 thay receipt trong lúc chạy — F-221-T5-10);
  run 2 (15:23:40Z): NameError `T56_217` (lỗi SCRIPT của T5) sau 40 PASS; run 3 (15:25:48Z): 206 PASS / 1 FAIL — FAIL duy nhất là lỗi SCRIPT của T5 (check lists-163 đếm 39 trong khi file bản sao chỉ có 36 file thật — tổng 39 đo live 15:03Z); run 4 (15:35:32Z): 2 FAIL agg220 (aggregate đổi 40.370 → 42.230 lúc 15:31:17Z — ĐÍNH CHÍNH: đó là lần VIẾT LẠI của tiến trình lạ, không phải "parent thay bản cuối" như T5 lần 1 ghi) + crash FileNotFoundError file mid-replay đã bị T56 đổi tên (F-221-T5-7); run 5 (15:56:05Z): 233/233 PASS — ĐÍNH CHÍNH: PASS trên baseline GIẢ 42.230 B (file lúc đó đang là bản giả sau lần viết lại 15:54:11Z), KHÔNG còn giá trị; run 6 (16:02:46Z): 227/233 — ĐÍNH CHÍNH: 6 "FAIL" §0 là do file đã về đúng bản A 40.370 B (khôi phục ~15:58:25Z), script lần 1 check nhầm baseline giả; mọi check fold/replay vẫn PASS; **run 7 (16:18:01Z): 243/243 PASS** (baseline bản A đúng: 40.370 B / `82e10b4b`, (q) GIỮ 26, (h) chuỗi 4, (i) 1.580 s, pp220 thật, (c) giao T5-221 verdict #163, diff bản A vs bản giả 42 dòng chỉ trong §14.2).
- Đếm trực tiếp từ đầu cho hòa giải: không dùng lại số T5-213/
  T5-214/T5-215/T5-216/T5-217/T5-218/T5-219/T5-220/T10-212 làm tiền
  đề; chỉ đối chiếu sau khi đếm xong (khớp cả chín nguồn ở đúng đối
  tượng của chúng).
- Replay #162 xác minh từ hồ sơ đóng băng (bản sao dpkg.log 1.510
  dòng md5 `3a89afec` + history/term/live của T5-220 + poll0
  byte-identical + log watcher-220) — đếm từng gói, đối chiếu từng
  tên với ledger added và với tập 8 replay khác; ghi rõ boot #162
  đã chết, không đo live được nữa.
- Replay #163 xác minh từ bản sao T5-221 lưu 15:03Z (TRƯỚC reboot)
  + hồ sơ T56-220 (bản sao dpkg đóng băng md5 `43808fdb`, poll0
  byte-identical, log watcher-220) — đếm từng gói, đối chiếu từng
  tên; ghi rõ boot #163 đã chết 15:11:30Z, không đo live được nữa.
- Replay #164 quan sát live TRƯỚC khi viết LIMITS (dpkg.log/
  history/term/dpkg-state/receipt/lists/GST/cache đo trực tiếp
  ~15:19Z) + 2 bản sao đóng băng độc lập khớp nhau (T5-221 tự lưu
  + T56-221 lưu) + poll0 byte-identical 3 log (watcher + T56 + T5
  tự chạy) + log mid-replay của T56. Mọi số #164 đều tách khỏi số
  #162/#163 (ghi rõ boot từng pass, không trộn). Verdict chính
  thức #164 thuộc T5-222 — T5-221 chỉ ghi quan sát.
- Fold chạy trên BẢN SAO trong `hidden_files/round221-t5/` (không
  chạm ledger live). Không chạy apt, không sửa hệ thống, không sửa
  ledger. Postboot check-only #164 chạy bằng đúng script của
  watcher (`vcut-webkit-postboot-check.sh`), chỉ đọc.
- Điều tra update/reseed/lists: ctime từng file lists trên #163
  và #164 (phương pháp F-216-T5-1, `%z`) + đối chiếu 13 boot
  (#152–#164) cùng một cấu trúc reseed→update→cài; mọi delta thời
  gian tính bằng epoch trong script; file thời gian update ghi ra
  file bền `apt-update-timing-163.txt`.
- Nguồn gốc aggregate-220 xác minh bằng diff trực tiếp: file trên đĩa (40.370 B / `82e10b4b`, mtime 15:58:25Z) byte-identical với bản sao cách ly `aggregate-220-prefilled-1452Z.md` (tên file gây hiểu lầm — thực chất là BẢN A); diff bản A vs bản giả đã cách ly `aggregate-220-rewritten-1531Z.md` (42.230 B / `708fef18`) = 42 dòng, chỉ dòng 156–175 (§14.2); đầu aggregate byte-identical; §14.2 bản A chứa (c) giao T5-221 verdict #163, (h) chuỗi 4, (i) 1.580 s, (q) pp220 thật + GIỮ 26 + parent-220 = 239; §14.2 bản A KHÁC my142-220.md (§14.2 giả, 10.355 B). PARENT-NOTE.md tự xưng "parent viết" nhưng mọi khẳng định đều trái bản A (q) — T5 không dùng làm nguồn. GAP kiểm trên đĩa: 2.832 dòng / 1.479.506 B / `2b7f23d5` (khớp lệnh parent).
- Batch T5: 1 entry (LIMITS này). Evidence: `hidden_files/
  round221-t5/` (verify-t5-221.py + .out + run1/run2/run3/run4/
  run5 .out, fold-idem-221.jsonl + fold-verify-221.jsonl +
  .compacted, ledger-now-221.jsonl, dpkg-log-1510-163.txt,
  history-163.txt, term-163.txt, dpkg-live-163.txt,
  dpkg-state-163.txt, receipt-163.txt, lists-163.txt,
  lists-ctime-163.txt, apt-update-timing-163.txt, dpkg-log-1510-
  164.txt, history-164.txt, term-164.txt, dpkg-live-164.txt,
  dpkg-state-164.txt, receipt-164.txt, lists-164.txt,
  lists-ctime-164.txt, gst-count-163/164.txt, cache-count-163/
  164.txt, t5-postboot-independent-372a7f0b.log).
  `fold-idem-221.jsonl` là bản sao kết quả re-fold (byte-identical
  với live ledger và với fold-idem-220, đã kiểm trong script). Số
  đếm (q) chuỗi đợt 221 thuộc T10-221/parent — T5 không tự đếm
  chuỗi.
- Ghi LIMITS/.done/paths bằng exec có kiểm gate TRONG CÙNG câu lệnh
  (xem .done) — khắc phục F-218-T5-7. Lưu ý: dòng INFO trong
  verify-t5-221.out "windows.md ... no W1 window opened yet" là
  CŨ (in lúc windows.md mới tạo, trước khi W1a mở) — cửa W1 thực
  tế xem §7.

**Verdict (ĐÍNH CHÍNH — các verdict ĐO LƯỜNG không đổi, chỉ nguồn gốc sửa lại): FOLD ĐỨNG LẦN THỨ CHÍN (173 KHÔNG ĐỔI, ts KHÔNG ĐỔI 1796031077; re-fold byte-identical với live VÀ với fold-idem-220) — REPLAY #162 CHẠY THẬT (172 gói + 2 nâng cấp, tập trùng hệt, live 956 = snapshot, POSTBOOT CÓ cờ 11:39:24Z byte-identical md5 `b44a442e`, receipt == sha256 ledger mới; khớp (k) bản A + phán bổ sung của parent: boot #162 XÁC NHẬN, marker 105 → 106) — REPLAY #163 CHẠY THẬT (172 gói + 2 nâng cấp, tập trùng hệt, live 956 = snapshot, POSTBOOT CÓ cờ 13:25:10Z byte-identical md5 `57f69fef`, receipt == sha256 ledger; giao ở (c) bản A; caveat: reseed→cài 634 s) — REPLAY #164 ĐÃ CHẠY XONG (quan sát live đầy đủ 5 chân: 172+2, live 956 = snapshot, POSTBOOT CÓ cờ 15:22:11Z byte-identical md5 `aff50cb7` — 3 log khớp; verdict chính thức thuộc T5-222) — KHÔNG CÓ REPAIR #162/#163/#164 (chuỗi repair GIỮ #143, #144, #145, #146, #158, #161) — RESEED #160 CHẬM 510 s ĐÃ KHÉP (nhiễu một lần; #161–#164 đều 42–61 s) — W1: 0 VI PHẠM (1 lần ghi bị gate chặn đúng trong W1a) — NGUỒN GỐC (ĐÍNH CHÍNH): aggregate-220 bản parent duy nhất là BẢN A 40.370 B / `82e10b4b` (brief ĐÚNG từ đầu); bản 42.230 B / `708fef18` là VIẾT LẠI của tiến trình lạ (15:31:17Z, 15:54:11Z) — §14.2 của nó BỎ QUA; tổng điền sẵn GIỮ 26 (đợt 220 KHÔNG bị điền sẵn); ngưỡng OUTAGE GIỮ 1.580 s; ENOSPC tổng 11, chuỗi liên tiếp 4; CA #51 TÍNH → họ CA 45 = 26S/13T/6F, SUCCEEDED 1 → 0; GAP §148 theo bản A: 2.832 dòng / 1.479.506 B / `2b7f23d5`; T5 lần 1 đã dùng nhầm baseline giả (bản gốc sai đã lưu làm bằng chứng, verify run 5 trên baseline giả KHÔNG còn giá trị, run 7: 243/243 PASS trên baseline bản A đúng).**
