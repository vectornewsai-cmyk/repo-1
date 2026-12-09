# PHASE 9 — ROUND 214 — T5: RECORDER LEDGER + FOLD/RESEED — LIMITS

**Đợt:** 214. **Luồng:** T5 — kiểm ledger recorder sau fold + replay +
hòa giải lệch số fold (giao từ §14.2-213 (k)/(r)). **Trạng thái:** ĐÃ ĐÓNG.
**Kết luận: HÒA GIẢI FOLD ĐỨNG YÊN — ĐÃ XÁC MINH LẠI TRỰC TIẾP: repair
#146 mang 106 (dòng sự kiện — đếm lại từ apt log: 108 dòng `Setting up`,
108 tên distinct, trừ 2 gói nâng cấp base = 106, tập trùng khớp từng tên
với dòng line-2 của repair #144 và với repair #145); ledger sau fold mang
173 (hợp tích lũy — đếm trực tiếp lại từ đầu, khớp T10-212/T5-213 từng
số). Cả hai số đều đúng, khác đối tượng đo — không còn mâu thuẫn treo.
— REPLAY #150 ĐÃ CHẠY THẬT (mới, lần thứ 4 liên tiếp có replay thật sau
#147/#148/#149): reseed 10:33:57Z (btime+40s), cài 10:35:01–10:37:31Z
(~2m30s, cache nóng), 172/173 intent, live 956 = 784 + 172; ghostscript
+ libwoff1 ĐÃ CÀI (cả hai); chỉ còn libevent-2.1-7 không candidate
(F-205-T5-4 → F-214-T5-3, KHÔNG ĐỔI — lần thứ 4 liên tiếp sau replay đầy
đủ); libevent-2.1-7t64 ĐÃ CÀI — REPLAY #149 ĐÃ CHẠY THẬT (đứng yên trên
bản sao T5-213 — dpkg.log live đã reset 2 lần kể từ đó) — KHÔNG CÓ REPAIR
#150 (ledger vẫn 1 dòng; 0 dòng TRIGGER/REPAIR; 0 marker repaired) —
POSTBOOT #150 CÓ CỜ (poll0 11:39:12Z, mode replay-day-du, verify độc lập
byte-identical md5 `31d7fb35`) — FOLD #146 VẪN LÀ FOLD DUY NHẤT (re-fold
live ledger byte-identical; #148/#149/#150 bỏ qua compaction vì ledger
đã trùng fold — đã xác nhận bằng mã host, xem §2) — §14.2-211 ĐÃ NGÃ NGŨ
LÀ QUYẾT THẬT CỦA PARENT (Chuỗi B THẬT) — bất đồng T5-212 ĐÃ ĐÓNG,
không mở lại (xem §8).**
**Đóng T5:** ~11:44Z 29/11/2026 (verify 74/74 PASS lúc 11:43:37Z — script
viết mới `hidden_files/round214-t5/verify-t5-214.py`; kiểm W1 cuối
11:43:52Z).

**Nguồn quyết DUY NHẤT:** aggregate 213 `docs/PHASE9_ROUND213_LIMITS.md`
(59.278 B, md5 `c938be81` — T5 tự đo lúc mở phiên ~11:38Z, KHỚP brief;
§14.2-213 SẠCH — lần sạch thứ 15; tổng điền sẵn GIỮ 23; parent-213 trước
210 → sau 211). **206–209 KHÔNG DÙNG làm nguồn quyết (HOLD — ghi nguyên
trạng trên đĩa, không chọn phe).**
**Nguồn đọc:** `docs/PHASE9_ROUND213_T5_LIMITS.md` (T5-213: hòa giải
173 vs 106, replay #149 chạy thật, replay #148 xác minh lại);
`docs/PHASE9_ROUND213_T56_LIMITS.md` (watcher-213 + POSTBOOT #148/#149
+ replay #149); `hidden_files/round214-t5/` (ledger/snapshot/dpkg.log/
history.log bản sao + script verify viết mới + fold);
`hidden_files/round213-t5/` (bản sao #149 + verify-t5-213.py);
`hidden_files/round210-t5/` (ledger 2 dòng repair #144 còn sống);
`hidden_files/round211-t56/` (apt log repair #146) +
`round210-t56/` (apt log repair #145); `hidden_files/round213-t56/`
(watcher-213, replay-watch-213.log, POSTBOOT #149);
`hidden_files/round214-t56/` (watcher-214, replay-watch-214.log,
POSTBOOT #150); `hidden_files/round214-t4/windows.md` (cửa W1 đợt 214);
ledger + snapshot + dpkg.log + history.log + term.log + journalctl trực
tiếp trên đĩa; mã host `/opt/hatch/runtime-cell/os-intent-ledger.py`
(`fold`) + `/opt/hatch/runtime-cell/hatch-preflight-opportunistic`
(`compact_os_intent_ledger`, ~dòng 768).
**Hạn cờ:** ~14:00Z 29/11/2026. **Hạn cứng:** 14:35:51Z (lượt cron
18:35:51 +07 29/11, run 225).
**Kiểm tra CHỈ ĐỌC** — không chạy apt, không sửa hệ thống, không sửa
ledger, không chạy workload nặng trong W1 của T4 (chỉ đọc + `dpkg-query
-W` + `journalctl` + fold trên bản sao + đếm file apt log). **0 chồng lấn
W1** (xem §7): chưa có cửa W1 nào mở lúc T5 làm việc (poller T4-214 chưa
chạy — xem windows.md 11:41Z); mọi lần ghi của T5 đều kiểm cả ba đường
marker trước khi ghi.
**KHÔNG nhận được "THÔNG BÁO KHẨN TỪ PARENT" nào gửi trực tiếp cho T5
trong đợt 214** (không có subagent.send nào ngoài brief giao việc).

## §1. Kết quả tóm tắt

- **Boot #150 `73d18d5a-5c7c-4352-81da-7b7c6dcfaa17`:** btime 10:33:17Z
  (epoch 1795948397, đọc từ `/proc/stat`); journal `list-boots` chỉ còn
  idx 0 = boot hiện tại; gap btime #149 → #150 = 7.241 s (2h00m41s). Boot
  #149 (353ef3b3, btime 08:32:25Z) đã chết 10:33:17Z. T01-214 survey #150
  (giao T01-214; T5 chỉ ghi btime/boot_id đã đo).
- **HÒA GIẢI FOLD — ĐÃ XÁC MINH LẠI TRỰC TIẾP (xem §2):** ledger sau fold
  mang **173** (đếm trực tiếp lại từ đầu — khớp T10-212 + T5-213); repair
  #146 mang **106** (dòng sự kiện của riêng repair — đếm trực tiếp từ
  apt log repair #146 còn sống: 108 dòng `Setting up`, 108 tên distinct,
  trừ 2 gói nâng cấp base (libelf1t64, libssh-4) = 106; tập 106 trùng khớp
  từng tên với dòng line-2 của repair #144 và với tập setup của repair
  #145 — closure tất định). Hai số đo hai đối tượng khác nhau nên KHÔNG
  mâu thuẫn; ghi đủ nhãn từ đợt 213: "repair #N: 106 (dòng sự kiện)" vs
  "ledger sau fold: 173 (hợp tích lũy)". Không còn nợ hòa giải.
- **REPLAY #150 ĐÃ CHẠY THẬT (mới — lần thứ 4 liên tiếp có replay thật,
  sau #147, #148, #149):** reseed dpkg.log 10:33:57Z (btime+40s — cùng
  mẫu #146 btime+52s, #147 +46s, #149 +37s) → cài 10:35:01–10:37:31Z
  (~2m30s); dpkg.log 1.510 dòng (md5 `b730f4479ecd3c3a4602e2216c55b5bc`);
  172 gói mới cài distinct, TẤT CẢ đều thuộc ledger added, 0 gói ngoài;
  live 956 = 784 + 172; snapshot 956 dòng (live = snapshot tuyệt đối,
  0 tên + 0 phiên bản lệch); history.log 52 lần `apt-get` (reset trên
  #150, TẤT CẢ 52 `Start-Date` đều trong đoạn 10:35:01–10:37:31Z, 0 lần
  `apt-get update`); term.log 52 session, 0 dòng lỗi. **ghostscript +
  libwoff1 ĐÃ CÀI** — 3 intent bị skip sau replay #147 nay chỉ còn 1
  (libevent-2.1-7 không candidate — đã biết); libevent-2.1-7t64 ĐÃ CÀI.
  POSTBOOT #150 CÓ cờ (poll0 11:39:12Z, mode replay-day-du, md5
  `31d7fb35` — poll0 + verify độc lập byte-identical). Xem §3.
- **REPLAY #149 ĐÃ CHẠY THẬT (đứng yên — xem §4):** kết luận T5-213 giữ
  nguyên trên bản sao còn sống (`round213-t5/dpkg-log-1510-149.txt`
  1.510 dòng, md5 `57857159` — đã kiểm lại md5 khớp; history-149.txt
  md5 `c7d1cb6e`). dpkg.log live đã reset 2 lần kể từ đó nên không đo
  lại live được — ghi rõ, không suy đoán.
- **KHÔNG CÓ REPAIR #150 (mới — xem §5):** ledger vẫn 1 dòng compacted
  ts 1795921463 (không có event mới append); 0 dòng TRIGGER/REPAIR trong
  replay-watch-213.log + replay-watch-214.log; 0 marker `repaired-`
  cho #150; watcher-214 (spawn 11:39:12Z) thấy dpkg đã 1510 đóng băng,
  apt không chạy — không trigger repair.
- **FOLD #146 VẪN LÀ FOLD DUY NHẤT (xem §2):** re-fold live ledger trên
  bản sao → byte-identical (idempotence), rc 0. Ledger mtime vẫn
  05:03:04Z — KHÔNG có fold mới trên #148/#149/#150. Cơ chế đã xác nhận
  bằng mã host: `compact_os_intent_ledger` bỏ qua khi ledger đã trùng
  file `.compacted` (`cmp -s` → rc 20).
- **Lists 37 → 39 (+2, CHƯA RÕ — xem F-214-T5-2):** watcher-214 đếm
  `ls /var/lib/apt/lists/ | wc -l` = 39 (cùng phương pháp watcher-213 đếm
  37 trên #149); KHÔNG có file lists nào được tạo/sửa trong cửa sổ #150
  (mọi mtime ≤ 03:22:59Z 29/11); 2 file thêm chưa xác định được (không
  còn bản kê lists của #149 để đối chiếu). Ghi là quan sát mở, không
  ảnh hưởng verdict replay (dpkg/cache/GST/snapshot đều khớp).

## §2. Hòa giải lệch số fold — 173 vs 106 — ĐÃ XÁC MINH LẠI (đợt 214)

Verify bằng `hidden_files/round214-t5/verify-t5-214.py`, **74/74 PASS**
lúc 11:43:37Z (0 FAIL — xem §10). Đếm trực tiếp lại từ đầu, không dùng
lại số của T5-213 hay T10-212 làm tiền đề (chỉ đối chiếu sau khi đếm xong).

### 2.1. Hai số đo hai đối tượng khác nhau (đếm lại đợt 214)

| Số | Đối tượng | Cách đếm (T5-214, trực tiếp) | Kết quả |
|---|---|---|---|
| **173** | Ledger SAU FOLD (dòng compacted duy nhất, ts 1795921463) | `len(added)` trên live ledger + trên bản sao fold-idem-214 + re-fold | **173, khớp T10-212 + T5-213 từng số** |
| **106** | Dòng SỰ KIỆN của riêng repair #146 (dòng 2 trước khi fold — nay đã mất) | Apt log repair #146 còn sống (xem 2.2) + đối chiếu dòng line-2 repair #144 còn sống + apt log repair #145 | **106, đếm trực tiếp** |
| 108 | Dòng `Setting up` trong apt log repair #146 | Đếm dòng + đếm tên distinct trong `t5-postboot-repair-apt-4e23a392.log` (regex T5-213: `^Setting up (\S+?)(?::amd64)? \() | 108 dòng, 108 tên distinct, 0 trùng |
| 67 | 173 − 106 | Hiệu tập hợp | 67 tên (intent của các repair khác + fonts/gdb/debug) |

**Kết luận chốt (lặp lại từ đợt 213, đã xác minh lại):** repair #146 mang
**106**; ledger sau fold mang **173**. Không còn nợ hòa giải cho parent
chốt.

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
`upgrade` duy nhất trong dpkg.log của replay #147, #149 VÀ #150). Hai gói
này đã có trong base 784 nên không cộng vào tập intent `added`. Quy tắc
này khớp cả 3 repair #144/#145/#146 (cùng 108 dòng, cùng tập).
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
| fold install set == added | 173 tên, trùng từng tên | 173 tên | PASS |
| mtime ledger | 05:03:04Z (không đổi) | 05:03:04Z (epoch 1795928584) | PASS — không fold mới trên #148/#149/#150 |

**Trả lời F-212-T56-5 (fold của replay #147 "chưa thấy") — đứng yên:**
fold của replay #147 CHÍNH LÀ fold lúc 05:03:04Z cuối pass replay #147 —
nó gập ledger 2 dòng (compacted cũ + dòng repair #146) thành 1 dòng. Mã
host xác nhận cơ chế bỏ qua ở các pass sau: `compact_os_intent_ledger`
(`hatch-preflight-opportunistic` ~dòng 768) trả về ngay (`compact_rc=20`)
khi `cmp -s "$ledger" "$ledger.compacted"` — ledger đã trùng fold nên
không ghi lại, mtime không đổi. Trên #148/#149/#150 ledger đã là 1 dòng
trùng fold nên compaction bị bỏ qua cả ba pass. Quy tắc đối chiếu đứng
(F-200-T5-3) không đổi: đối chiếu theo NỘI DUNG dòng compacted (added 173
+ ts = ts repair mới nhất), không đếm số dòng, không so md5 với bản cũ.
Ghi chú: thư mục live `/var/lib/hatch/os-intent/` chỉ chứa `ledger.jsonl`
+ `dpkg-state.txt` (không có file `.compacted` trong cell — fold chạy ở
staging host-side, `fold_os_intent_ledger` `rm -f "$1.compacted"` trước
mỗi lần fold; xem mã host dòng 322–337).

## §3. Replay #150 ĐÃ CHẠY THẬT — lần thứ 4 liên tiếp (mới)

**Quy tắc nhãn (F-208-T56-6 — áp dụng nghiêm):** replay bắt đầu SAU btime
của boot mới thì thuộc về boot mới. T5 kiểm btime TRƯỚC khi gán nhãn mọi
quan sát replay.

- **Cửa sổ:** reseed dpkg.log 10:33:57Z (btime+40s — cùng mẫu #146
  btime+52s, #147 btime+46s, #149 btime+37s) → cài đặt 10:35:01Z
  (btime+104s) → 10:37:31Z (btime+254s), **~2m30s cài đặt** — tương đương
  #149 (~1m44s) và nhanh hơn hẳn #147 (23m36s). Lý do nhanh: cache NÓNG —
  cả 173 .deb đã có trong cache từ #147/#148/#149 (cache-first, không tải
  lại; xem dưới). T5 ghi là GIẢI THÍCH HỢP LÝ theo bằng chứng cache, không
  phải đo trực tiếp từng lần tải.
- **Bằng chứng cài đặt:** dpkg.log reset 10:33:57Z → 1.510 dòng (md5
  `b730f4479ecd3c3a4602e2216c55b5bc` — khác md5 #149 `57857159` do timestamp
  khác nhau, cùng 1.510 dòng + cùng 111.736 B); 172 gói mới cài distinct
  (regex ` install <pkg> <none> `), TẤT CẢ đều thuộc ledger added, 0 gói
  ngoài; + 2 gói base được nâng cấp (libelf1t64, libssh-4 — đúng 2 dòng
  `upgrade` duy nhất, cùng cặp với replay #147/#149); history.log reset
  trên #150: 52 lần `apt-get`, TẤT CẢ 52 `Start-Date` đều trong đoạn
  10:35:01–10:37:31Z, **0 lần `apt-get update`**; term.log 52 session,
  0 dòng lỗi (xem §3.1 về 2.070 dòng).
- **Live = snapshot tuyệt đối:** live `dpkg-query -W` 956 = snapshot 956
  dòng (md5 `5c25c9b05e7e3849340656eac5768b79`, mtime 10:37:33Z — trùng
  md5 snapshot #149), cùng 956 tên VÀ cùng 956 phiên bản (diff 0/0 sau
  khi chuẩn hóa định dạng: snapshot là định dạng `dpkg -l` "tên phiên bản
  install ok installed", live là định dạng tab `dpkg-query -W` — xem
  F-214-T5-4). **956 = 784 + 172.**
- **3 intent bị skip sau replay #147 — nay chỉ còn 1 (không đổi từ #149):**

  | Gói | Trước (#147) | Nay (#150) | Bằng chứng |
  |---|---|---|---|
  | ghostscript | .deb trong cache nhưng KHÔNG cài | **ĐÃ CÀI** 10.02.1~dfsg1-0ubuntu7.10 | live `dpkg-query -W` + ` install ` trong dpkg.log #150 |
  | libwoff1 | candidate có, .deb KHÔNG trong cache, KHÔNG cài | **ĐÃ CÀI** 1.0.2-2build1 (cài 10:37:18Z trong replay) | như trên; cache nay 174 .deb (173 + libwoff1) |
  | libevent-2.1-7 | Không candidate | **VẪN KHÔNG CÀI** (không candidate — đã biết) | `dpkg-query -W`: 0 dòng; `libevent-2.1-7t64` ĐÃ CÀI 2.1.12-stable-9ubuntu2.2 |

  Cơ chế skip của replay #147 đối với ghostscript/libwoff1 VẪN CHƯA RÕ
  (stderr replay nằm ở log preflight host-side — F-212-T5-6 vẫn mở), nhưng
  replay #149/#150 đã cài bù cả hai nên **nợ giải thích còn, nợ chức năng
  hết**: giao T56-214 trong (r)-213 ("kiểm 3 intent bị skip") nay chỉ còn
  1 gói (libevent-2.1-7, đã biết không candidate).
- **POSTBOOT #150 poll0 11:39:12Z PASS** (md5 `31d7fb35` — poll0 + verify
  độc lập byte-identical). Watcher-214 spawn 11:39:12Z (pid 144305) chỉ
  XÁC NHẬN replay đã xong (dpkg đã đóng băng 1510/`b730f447` từ 10:37:32Z),
  không phải người chạy replay — replay chạy trước khi watcher spawn
  (khoảng không-watcher trên #150: 10:33:17Z → 11:39:12Z, 1h05m55s).
- **Base 784 trước replay là SUY RA (ghi rõ caveat — như đợt 213):**
  không còn bản sao snapshot pre-replay #150 (file live đã bị reseed sau
  replay — hook post-invoke trong chính Commandline của history.log ghi
  rõ cơ chế reseed: `dpkg-query -W ... | sort > .dpkg-state.replay-reset
  && mv -f ... dpkg-state.txt`). Bằng chứng: reseed 10:33:57Z (cùng mẫu
  #146/#147/#149); live 956 = 784 + 172 khớp chính xác từng gói; 172
  install đều là intent; mẫu base 784 đã quan sát trực tiếp 4 boot liên
  tiếp (#141, #143, #144, #146 — cùng md5 `69dc2350`). T5-215 ghi nhận
  nếu có bằng chứng ngược.

### 3.1. term.log 2.070 dòng (ghi chú — không phải bất thường)

term.log live nay 2.070 dòng, trong khi T5-213 ghi term.log #149 là 977
dòng. Giải thích đã xác minh: (1) term.log **đã reset trên #150** — dòng
đầu tiên là `Log started: 2026-11-29  10:35:01`, 0 dòng nào mang giờ
08:xx (không còn nội dung #149); (2) **821 dòng chứa ký tự `\r`**
(progress-bar `(Reading database ... 5%...100%` của apt) — số dòng phình
lên do progress, không phải do thêm session; (3) vẫn đúng 52 session,
khớp 52 lần `apt-get` trong history.log; 0 dòng lỗi. T5-213 đếm "1 phiên"
cho #149 là đếm theo cửa sổ thời gian (08:47:33–08:49:18Z), không phải số
session — không mâu thuẫn.

## §4. Replay #149 ĐÃ CHẠY THẬT (đứng yên — bản sao, không đo lại live)

- Bản sao T5-213 còn sống và đã kiểm lại md5 khớp:
  `round213-t5/dpkg-log-1510-149.txt` 1.510 dòng, md5 `57857159`;
  `round213-t5/history-149.txt` md5 `c7d1cb6e`;
  `round213-t5/dpkg-state-956-149-postreplay.txt` md5 `5c25c9b0` (trùng
  snapshot #150 — cùng 956 tên + phiên bản).
- Kết luận "replay #149 chạy thật 08:47:34–08:49:17Z, 172/173 intent"
  ĐỨNG YÊN. dpkg.log live đã reset 2 lần kể từ đó (reseed #150
  10:33:57Z) nên T5-214 không đo lại live được — ghi rõ, không suy đoán.
- Replay #148: xác minh lại đợt 213 từ replay-watch-212.log (REPLAY_DONE
  06:35:48Z, 237 poll, đóng băng 1510/`4ebfc9a1`) — ĐỨNG YÊN, không đo lại
  đợt này (log đã kiểm đợt 213, không thay đổi).

## §5. KHÔNG có repair #150

| Bằng chứng | Thực đo |
|---|---|
| Ledger live | Vẫn 1 dòng compacted ts 1795921463 (không event mới append) |
| replay-watch-213.log | 0 dòng TRIGGER, 0 dòng REPAIR (toàn bộ log) |
| replay-watch-214.log | 0 dòng TRIGGER/REPAIR (REPLAY_DONE 11:39:12Z + các poll đóng băng 1510/`b730f447`, apt=[] ) |
| Marker `repaired-` | Không có `repaired-73d18d5a` trong round213-t56/round214-t56 |
| Watcher-214 trên #150 | Spawn 11:39:12Z thấy dpkg đã 1510 ổn định, apt=[] — không trigger repair |
| POSTBOOT #150 | poll0 (không phải poll1) — không có repair nào trước đó trên #150 |

Đánh số repair xong: #145 → #146 (T5-212). Không có repair mới để đánh số
đợt này. Lưu ý: khoảng không-watcher trên #150 (10:33:17Z → 11:39:12Z)
nằm ngoài tầm quan sát của watcher-214, nhưng ledger (không đổi) +
dpkg.log (reset + replay đầy đủ) + history.log (52 apt-get toàn replay,
0 update) đã loại trừ repair trong khoảng đó: một repair sẽ append dòng
ledger mới và chỉ cài ~11 gói postboot, không reset dpkg.log.

## §6. POSTBOOT #150 + trạng thái live trên #150

- **POSTBOOT #150 CÓ cờ (mới):** poll0 11:39:12Z, mode replay-day-du,
  dpkg 1510, cache 174, lists 39; poll0 log
  (`t5-postboot-poll0-73d18d5a.log`) + verify độc lập
  (`t56-postboot-independent-73d18d5a.log`) byte-identical (md5
  `31d7fb35cda5a674a1865e9cbdb30f76`); POSTBOOT_PASS cũ #149
  (`POSTBOOT_PASS-353ef3b3`) được bảo toàn. KET LUAN DU DIEU KIEN.
- **POSTBOOT #149 CÓ cờ (đứng yên):** poll0 09:09:30Z, md5 `17f3254d`
  (đợt 213).
- **Kiểm độc lập của T5-214 trên live #150 (cùng chuẩn với T5-213):**
  GST là thư mục thật (không symlink), 269 plugin, đủ isomp4 + libav;
  cache 174 .deb; lists 39 (xem F-214-T5-2); libevent-2.1-7t64 đã cài;
  ghostscript + libwoff1 đã cài (mới từ #149, giữ nguyên #150);
  live = snapshot 956/956 (0 tên + 0 phiên bản lệch).
- **Tổng boot-không-cờ:** theo (c)-213 đề xuất là VẪN 35 (#146/#147/#148/
  #149 đều có cờ; #150 nay cũng có cờ — tổng không đổi vì #150 có cờ;
  parent phán ở §14.2-214).

## §7. W1 — cửa yên (T5: 0 chồng lấn)

- Cửa W1 đợt 214 (theo windows.md của T4-214, đọc 11:41Z): **CHƯA CÓ CỬA
  NÀO MỞ** lúc T5 làm việc — poller T4-214 chưa chạy (preflight chưa
  xong), gate chưa mở; load1 3,63 lúc 11:38Z rồi 7,87 lúc 11:42Z (P4-214
  harness đang chạy + T5-214 kiểm replay). T4-214 công bố: `repo-1/
  W1-ACTIVE` KHÔNG tồn tại; `round214-t4/W1-ACTIVE` KHÔNG tồn tại (kiểm
  11:42Z) — không có marker stale nào từ đợt 213; mọi cửa đợt 213 đã đóng
  ngoài (W1a 09:04:06–09:08:05Z, W1b 09:30:33–09:33:09Z, W1c
  09:33:32–09:35:32Z).
- **Mọi lần ghi của T5 đều NGOÀI cửa (không có cửa nào mở):** bản sao
  ledger/snapshot/dpkg.log + fold-idem + script verify lúc ~11:43Z;
  LIMITS/.done/paths lúc ~11:44Z trở đi. Kiểm cả ba đường
  (`repo-1/W1-ACTIVE`, `/tmp/W1-ACTIVE`,
  `hidden_files/round214-t4/W1-ACTIVE`) ngay trước mỗi lần ghi:
  11:42:49Z (vắng ×3, trước khi viết script), 11:43:37Z (vắng ×3, trước
  khi chạy verify lần 2), 11:43:52Z (vắng ×3, trước khi viết LIMITS). Cả
  ba đường đều vắng trong mọi lần kiểm.
- Lưu ý: T4-214 có thể mở cửa yên SAU khi T5 đóng (poller chưa chạy lúc
  T5 đóng) — các lần ghi của T5 đã xong trước đó; T10-214 đối chiếu giờ
  cửa cuối với giờ ghi của T5 nếu cần (LIMITS này mtime ~11:44Z).

## §8. Nguồn gốc — §14.2-211 ĐÃ NGÃ NGŨ, bất đồng T5-212 ĐÃ ĐÓNG

- §14.2-211 đã ngã ngũ là quyết thật của parent (Chuỗi B THẬT) — parent
  phán ở §14.2-212 (b)/(q) và nhắc lại ở §14.2-213 (q) (T10-213 để trống
  hoàn toàn; §14.2-213 do parent viết trực tiếp, SẠCH lần 15). **Bất đồng
  T5-212 ĐÃ ĐÓNG — T5-214 KHÔNG mở lại.**
- T5-214 xác minh nguồn quyết của mình trên đĩa: aggregate-213 59.278 B /
  md5 `c938be81` (mtime 11:21:16Z — khớp md5 + kích thước trong brief;
  §14.2-213 đủ các bullet (a)–(r) theo §14.2-213 đã đọc). T5 dùng bản này
  làm nguồn quyết DUY NHẤT; không dùng bất kỳ bản aggregate nào khác.
- Ghi chú (quan sát, không phán): mtime aggregate-213 là 11:21:16Z trong
  khi lượt handoff ghi 18:15 +07 (= 11:15Z) — chênh ~6 phút; nội dung
  (md5/size) khớp brief nên T5 chấp nhận làm nguồn quyết. T10-214 đối
  chiếu nếu cần.

## §9. Findings (T5-214)

- **F-214-T5-1 (HÒA GIẢI — ĐÃ XÁC MINH LẠI):** lệch số fold 173 vs 106
  đã xác minh lại trực tiếp đợt này (74/74 PASS): 173 = hợp tích lũy sau
  fold, 106 = dòng sự kiện repair #146. Cả hai số đứng; ghi đủ nhãn đối
  tượng. Không còn nợ hòa giải.
- **F-214-T5-2 (mới — lists 37 → 39, CHƯA RÕ):** watcher-214 đếm
  `ls /var/lib/apt/lists/ | wc -l` = 39 (cùng phương pháp watcher-213 đếm
  37 trên #149); KHÔNG có file lists nào được tạo/sửa trong cửa sổ #150
  (`find -newermt 10:33:17Z` chỉ ra auxfiles/lock/partial — metadata
  thư mục, không phải file lists; mọi file lists đều có mtime ≤
  03:22:59Z 29/11, tức từ thời #146 trở về trước; không có dotfile ẩn —
  `ls -a` = 41 = 39 + `.` + `..`). 2 file thêm chưa xác định được vì
  không còn bản kê lists của #149 để đối chiếu. Không ảnh hưởng verdict
  replay (dpkg/cache/GST/snapshot đều khớp). Giao T56-215: lưu bản kê
  đầy đủ `ls -l /var/lib/apt/lists/` lúc watcher start để lần sau đối
  chiếu được từng file.
- **F-214-T5-3 (kế thừa F-205-T5-4 → F-213-T5-4):** libevent-2.1-7 VẪN
  KHÔNG CANDIDATE sau replay đầy đủ thứ tư liên tiếp (#147, #148, #149,
  #150); `libevent-2.1-7t64` đã cài cả 4 lần. Tên cũ duy nhất không cài
  được — KHÔNG ĐỔI. (Ghostscript/libwoff1 đã ra khỏi danh sách thiếu từ
  #149.)
- **F-214-T5-4 (mới — lỗi script của chính T5, đã sửa, ghi trung thực):**
  lần chạy verify 1 (11:43Z) cho 65 PASS / 7 FAIL — cả 7 đều là lỗi của
  chính script T5-214, KHÔNG phải lỗi số liệu: (a) 4 FAIL do regex tách
  tên gói trong apt log không strip hậu tố `:amd64` (regex đúng của
  T5-213: `^Setting up (\S+?)(?::amd64)? \(`); (b) 3 FAIL do T5 tính
  sai epoch mtime (ghi 1795949852 thay vì 1795948652 cho 10:37:32Z —
  lệch +1200 s). Lần chạy 2 sau khi sửa: **74/74 PASS, 0 FAIL**. Bài học:
  khi so live (`dpkg-query -W`, định dạng tab) với snapshot (định dạng
  `dpkg -l`), PHẢI chuẩn hóa định dạng trước khi so — so thô từng dòng
  cho "khác" giả (lỗi T5-214 lần 1 khi kiểm tay: live 956 vs snapshot
  956 nhưng sorted-equal=False do khác định dạng; sau chuẩn hóa tên +
  phiên bản: 0 lệch).
- **F-214-T5-5 (mới — F-212-T5-6 thu hẹp):** cơ chế skip ghostscript/
  libwoff1 của replay #147 VẪN CHƯA RÕ (stderr host-side), nhưng replay
  #149/#150 đã cài bù cả hai → nợ chức năng HẾT, chỉ còn nợ giải thích
  cho 1 trường hợp lịch sử. Giao T56-215/host tra log preflight nếu còn
  cần.

## §10. Phương pháp + verify

- Script viết mới `hidden_files/round214-t5/verify-t5-214.py` (chạy 2 lần;
  lần 1: 65 PASS / 7 FAIL — tất cả 7 đều là lỗi của chính script (xem
  F-214-T5-4: 4 lỗi regex `:amd64`, 3 lỗi epoch mtime); lần 2 sau khi
  sửa: **74/74 PASS, 0 FAIL**).
- Đếm trực tiếp từ đầu cho hòa giải: không dùng lại số T5-213/T10-212 làm
  tiền đề; chỉ đối chiếu sau khi đếm xong (khớp cả hai nguồn ở đúng đối
  tượng của chúng).
- Fold chạy trên BẢN SAO trong `hidden_files/round214-t5/` (không chạm
  ledger live). Không chạy apt, không sửa hệ thống, không sửa ledger.
- Batch T5: 1 entry (LIMITS này). Evidence: `hidden_files/round214-t5/`
  (verify-t5-214.py + .out, fold-idem-214.jsonl + .compacted,
  fold-verify-214.jsonl.compacted, ledger-now-214.jsonl,
  dpkg-log-1510-150.txt, history-150.txt,
  dpkg-state-956-150-postreplay.txt, dpkg-live-956-150.txt).
