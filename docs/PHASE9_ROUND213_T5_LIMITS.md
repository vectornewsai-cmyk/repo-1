# PHASE 9 — ROUND 213 — T5: RECORDER LEDGER + FOLD/RESEED — LIMITS

**Đợt:** 213. **Luồng:** T5 — kiểm ledger recorder + fold ledger + replay +
hòa giải lệch số fold (giao từ §14.1-212 (q) + phụ lục đóng sổ đợt 212 mục
(c)). **Trạng thái:** ĐÃ ĐÓNG. **Kết luận: LỆCH SỐ FOLD ĐÃ HÒA GIẢI —
CẢ HAI SỐ ĐỀU ĐÚNG, KHÁC NHAU Ở ĐỐI TƯỢNG ĐO: repair #146 mang 106 (dòng
sự kiện của riêng repair — nay đếm TRỰC TIẾP từ apt log còn sống: 108 dòng
`Setting up` − 2 gói nâng cấp base = 106, tập trùng khớp từng tên với dòng
line-2 của repair #144 đo trực tiếp); ledger sau fold mang 173 (hợp tích
lũy). Chốt 1 số theo từng đối tượng — xem §2. — REPLAY #149 ĐÃ CHẠY THẬT
(mới, lần thứ 3 liên tiếp có replay thật sau #147/#148): reseed 08:33:02Z,
cài 08:47:34–08:49:17Z (~1m44s, cache nóng), 172/173 intent, live 956 =
784 + 172; ghostscript + libwoff1 NAY ĐÃ CÀI (chỉ còn libevent-2.1-7 không
candidate) — REPLAY #148 ĐÃ CHẠY THẬT (xác minh lại: 06:34:17–06:35:48Z,
237 poll, đóng băng 1510/`4ebfc9a1`) — KHÔNG CÓ REPAIR #147/#148/#149
(ledger vẫn 1 dòng; 0 dòng TRIGGER/REPAIR; 0 marker repaired) — POSTBOOT
#148/#149 ĐỀU CÓ CỜ (poll0 + verify độc lập byte-identical) — FOLD #146
VẪN LÀ FOLD DUY NHẤT (re-fold live ledger byte-identical; #148/#149 bỏ
qua compaction vì ledger đã trùng fold — đã xác nhận bằng mã host, xem §2)
— §14.2-212 ĐÃ ĐƯỢC ĐIỀN TRONG LÚC ĐỢT 213 ĐANG CHẠY (09:04:35Z, 70.669 B
→ 86.037 B, md5 `742eb32b` → `2c5e9a1e`; T5 tự đo trạng thái TRỐNG lúc mở
phiên — NGUỒN GỐC CHƯA NGÃ NGŨ, HOLD, T5 KHÔNG chấp nhận làm nguồn quyết,
xem §8).**
**Đóng T5:** ~09:25Z 29/11/2026 (verify 73/73 PASS lúc 09:2xZ — script viết
mới `hidden_files/round213-t5/verify-t5-213.py`; kiểm W1 cuối 09:21:33Z).

**Nguồn quyết:** aggregate 212 `docs/PHASE9_ROUND212_LIMITS.md` (70.669 B,
md5 `742eb32b` — T5 tự đo lúc mở phiên ~09:00Z, KHỚP brief; §14.2-212 TRỐNG
lúc mở phiên — xem §8: aggregate này đã bị viết thêm 09:04:35Z TRONG đợt
213, T5 dùng bản `742eb32b` làm nguồn quyết, KHÔNG dùng bản mới).
**206–209 KHÔNG DÙNG làm nguồn quyết (HOLD — ghi nguyên trạng trên đĩa,
không chọn phe).** Chuỗi (q): T10-212 trước 204 → sau 205 (theo
§14.1-212 (q)); parent-212 trước 206 → sau 207 CHỈ CÓ trong bản §14.2 đã
điền (HOLD — chờ T10-213/main agent xác minh; xem §8).
**Nguồn đọc:** `docs/PHASE9_ROUND212_T5_LIMITS.md` (T5-212: repair #146
added 106 suy ra, fold #146 byte-identical với forecast, replay #147 chạy
thật, replay #145/#146 không bao giờ chạy); `docs/PHASE9_ROUND212_T56_LIMITS.md`
(watcher-212 + POSTBOOT #146/#147/#148 + replay #148); `docs/PHASE9_ROUND212_LIMITS.md`
bản `742eb32b` (§7 T5/T56, §10 T10, §12, §14.1); `hidden_files/round213-t5/`
(ledger/snapshot/dpkg.log/history.log bản sao + script verify viết mới +
fold); `hidden_files/round210-t5/` (ledger 2 dòng repair #144 còn sống);
`hidden_files/round211-t56/` (apt log repair #146) + `round210-t56/` (apt
log repair #145); `hidden_files/round212-t56/` (watcher-212,
replay-watch-212.log, POSTBOOT #148); `hidden_files/round213-t56/`
(watcher-213, replay-watch-213.log, POSTBOOT #149); ledger + snapshot +
dpkg.log + history.log + term.log + journalctl trực tiếp trên đĩa; mã host
`/opt/hatch/runtime-cell/os-intent-ledger.py` (`fold`) +
`/opt/hatch/runtime-cell/hatch-preflight-opportunistic`
(`compact_os_intent_ledger`, ~dòng 768).
**Hạn cờ:** ~11:00Z 29/11/2026. **Hạn cứng:** 11:35:51Z (lượt cron
15:35:51 +07 29/11, run 224).
**Kiểm tra CHỈ ĐỌC** — không chạy apt, không sửa hệ thống, không sửa
ledger, không chạy workload nặng trong W1 của T4 (chỉ đọc + `dpkg-query
-W` + `journalctl` + fold trên bản sao + đếm file apt log). **0 chồng lấn
W1** (xem §7): W1a-#149 mở 09:04:06Z–đóng 09:08:05Z; mọi lần ghi của T5 đều
ngoài cửa (09:09Z trở đi); kiểm cả hai đường trước mỗi lần ghi.
**KHÔNG nhận được "THÔNG BÁO KHẨN TỪ PARENT" nào gửi trực tiếp cho T5
trong đợt 213** (không có subagent.send nào ngoài brief giao việc).

## §1. Kết quả tóm tắt

- **Boot #149 `353ef3b3-50bc-4ebf-bd56-a8efae128a25`:** btime 08:32:25Z
  (epoch 1795941145, đọc từ `/proc/stat`); journal `list-boots` chỉ còn
  idx 0 = boot hiện tại; gap btime #148 → #149 = 7.248 s (2h00m48s). Boot
  #148 (3e3dcf3d, btime 06:31:37Z) đã chết 08:32:25Z. T01-213 survey #148
  (giao T01-213; T5 chỉ ghi btime/boot_id đã đo).
- **HÒA GIẢI LỆCH SỐ FOLD — ĐÃ CHỐT (xem §2):** ledger sau fold mang
  **173** (đếm trực tiếp lại từ đầu, T10-212 kiểm 08:45Z + T5-213 đếm lại
  09:13Z — khớp); repair #146 mang **106** (dòng sự kiện của riêng repair
  — nay đếm TRỰC TIẾP từ apt log repair #146 còn sống:
  108 dòng `Setting up`, 108 tên distinct, trừ 2 gói nâng cấp base
  (libelf1t64, libssh-4) = 106; tập 106 trùng khớp từng tên với dòng line-2
  của repair #144 — dòng này còn sống trong ledger 2 dòng đợt 210 và được
  đo trực tiếp). Hai số đo hai đối tượng khác nhau nên KHÔNG mâu thuẫn;
  `.done` của T5-212 ghi "added 106 suy ra" là ĐÚNG cho dòng sự kiện,
  chỉ thiếu nhãn đối tượng (không phải sai số). Từ nay ghi đủ nhãn:
  "repair #N: 106 (dòng sự kiện)" vs "ledger sau fold: 173 (hợp tích lũy)".
- **REPLAY #149 ĐÃ CHẠY THẬT (mới — lần thứ 3 liên tiếp có replay thật,
  sau #147 và #148):** reseed dpkg.log 08:33:02Z (btime+37s) → cài
  08:47:34–08:49:17Z (~1m44s); dpkg.log 1.510 dòng (md5 `57857159`);
  172 gói mới cài distinct, TẤT CẢ đều thuộc ledger added, 0 gói ngoài;
  live 956 = 784 + 172; snapshot 956 dòng (live = snapshot tuyệt đối,
  0/0); history.log 52 lần `apt-get` (reset trên #149, xem §3); term.log
  977 dòng, 0 lỗi. **ghostscript + libwoff1 NAY ĐÃ CÀI** — 2 trong 3
  intent bị skip sau replay #147 nay đã vào (xem §3); chỉ còn
  libevent-2.1-7 không candidate (F-205-T5-4 → F-213-T5-4, KHÔNG ĐỔI).
  POSTBOOT #149 CÓ cờ (poll0 09:09:30Z, mode replay-day-du, md5
  `17f3254d` — poll0 + verify độc lập byte-identical). Xem §3.
- **REPLAY #148 ĐÃ CHẠY THẬT (xác minh lại — xem §4):** watcher-212
  respawn 06:34:17Z đã thấy replay đang chạy (dpkg 1.311 dòng, apt pid
  5292); 06:34:47Z 1.477 dòng; 06:35:17Z 1.510 dòng md5 `4ebfc9a1` (lần
  đầu đạt 1510); REPLAY_DONE 06:35:48Z; 237 poll trên #148, 234 poll sau
  DONE đều đóng băng 1510/`4ebfc9a1` tới poll cuối 08:32:35Z. POSTBOOT #148
  CÓ cờ (poll0 06:35:48Z, md5 `ef91de5a` — poll0 + verify độc lập
  byte-identical). Ghi chú: T56-212 §32 ghi "1.510 @~06:39:48Z" là LỖI
  NHÃN (log cho 06:35:17Z — xem §4/F-213-T5-2).
- **KHÔNG CÓ REPAIR #147/#148/#149 (mới — xem §5):** ledger vẫn 1 dòng
  compacted ts 1795921463 (không có event mới append); 0 dòng
  TRIGGER/REPAIR trong replay-watch-212.log; 0 marker `repaired-`
  cho #147/#148/#149; watcher-213 (spawn 09:09:28Z) cũng không trigger
  repair (dpkg đã 1510 ổn định, apt không chạy).
- **FOLD #146 VẪN LÀ FOLD DUY NHẤT (xem §2):** re-fold live ledger trên
  bản sao → byte-identical (idempotence), rc 0. Ledger mtime vẫn
  05:03:04Z — KHÔNG có fold mới trên #148/#149. Cơ chế đã xác nhận bằng
  mã host: `compact_os_intent_ledger` bỏ qua khi ledger đã trùng file
  `.compacted` (`cmp -s` → rc 20) — trả lời câu hỏi mở F-212-T56-5
  (fold của replay #147 CHÍNH LÀ fold 05:03:04Z cuối pass replay #147;
  các pass sau không còn gì để fold).
- **§14.2-212 ĐÃ ĐƯỢC ĐIỀN TRONG LÚC ĐỢT 213 ĐANG CHẠY (mới — xem §8):**
  T5 tự đo aggregate 70.669 B / md5 `742eb32b` lúc mở phiên (~09:00Z,
  KHỚP brief, §14.2 TRỐNG); bản đã điền xuất hiện 09:04:35Z (86.037 B /
  md5 `2c5e9a1e`), kèm script `/tmp/vv212-*` (bản sao tại
  `hidden_files/round212-parent-verify/`, my142-212.md khớp §14.2 từng
  dòng) + mục log "Đợt 212 — ĐÓNG HẲN (parent, lượt handoff 15:51 +07…)"
  + MEMORY.md/AGENTS.md/nhật ký ngày viết 09:05–09:09Z. **NGUỒN GỐC CHƯA
  NGÃ NGŨ — T5 KHÔNG chấp nhận làm nguồn quyết; mọi quyết parent đợt 212
  vẫn HOLD đối với T5; phán cuối thuộc main agent/T10-213.**

## §2. Hòa giải lệch số fold — 173 vs 106 — ĐÃ CHỐT

Verify bằng `hidden_files/round213-t5/verify-t5-213.py`, **73/73 PASS**
lúc 09:2xZ (0 FAIL — xem §10). Đếm trực tiếp lại từ đầu, không dùng lại
số của T5-212 hay T10-212 làm tiền đề (chỉ đối chiếu sau khi đếm xong).

### 2.1. Hai số đo hai đối tượng khác nhau

| Số | Đối tượng | Cách đếm (T5-213, trực tiếp) | Kết quả |
|---|---|---|---|
| **173** | Ledger SAU FOLD (dòng compacted duy nhất, ts 1795921463) | `len(added)` trên live ledger + trên bản sao fold-idem-212.jsonl + re-fold | **173, khớp T10-212 (08:45Z) từng số** |
| **106** | Dòng SỰ KIỆN của riêng repair #146 (dòng 2 trước khi fold — nay đã mất) | Apt log repair #146 còn sống (xem 2.2) + đối chiếu dòng line-2 repair #144 còn sống | **106, nay đếm trực tiếp (không còn là suy ra)** |
| 108 | Dòng `Setting up` trong apt log repair #146 | Đếm dòng + đếm tên distinct trong `t5-postboot-repair-apt-4e23a392.log` | 108 dòng, 108 tên distinct, 0 trùng |
| 67 | 173 − 106 | Hiệu tập hợp | 67 tên (intent của các repair khác + fonts/gdb/debug) |

**Kết luận chốt:** repair #146 mang **106**; ledger sau fold mang **173**.
`.done` T5-212 "added 106 suy ra" là ĐÚNG cho dòng sự kiện (nay đã có
bằng chứng trực tiếp, bỏ nhãn "suy ra"), SAI nếu hiểu là số của ledger sau
fold. Aggregate §7 đợt 212 đã ghi cả hai số nhưng chưa gắn nhãn đối tượng —
đó là gốc của lệch số, không phải lỗi đếm của bên nào.

### 2.2. Bằng chứng trực tiếp cho 106 của repair #146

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
`upgrade` duy nhất trong dpkg.log của replay #147 VÀ #149). Hai gói này đã
có trong base 784 nên không cộng vào tập intent `added`. Quy tắc này khớp
cả 3 repair #144/#145/#146 (cùng 108 dòng, cùng tập).
**Nguồn gốc số 106 của repair #144 (mốc trực tiếp):** ledger 2 dòng đợt
210 còn sống (`round210-t5/ledger-now-210-2line.jsonl`): dòng 0 compacted
ts 1795900198 added 173; dòng 1 ts 1795911314 (repair #144) added **106**,
removed 0 — đo trực tiếp, không suy ra. Tập 106 này ⊆ tập 173.
**Không còn bản sao dpkg.log 777 dòng của repair #146** (quét toàn bộ
`hidden_files/` theo md5 `2a4cc7a0`/`dd5c493f`: chỉ còn các file log/script
TRÍCH DẪN md5 đó, không còn file dpkg.log nào mang md5 đó) — nhưng apt log
repair #146 ở trên đã đủ để đếm trực tiếp, không cần dpkg.log đó.

### 2.3. Fold ledger — XÁC NHẬN idempotence + vì sao không có fold mới

| Kiểm | Kỳ vọng | Thực đo | Kết quả |
|---|---|---|---|
| Ledger hiện tại | 1 dòng compacted | 1 dòng, 3.107 B, md5 `bcd1dfb8` | PASS |
| ts compacted | = ts repair mới nhất (1795921463) | 1795921463 = 03:04:23Z | PASS |
| added / removed | 173 / 0 | 173 / 0 | PASS |
| Re-fold live ledger (bản sao) | byte-identical (idempotence) | byte-identical, rc 0 | PASS |
| fold-idem-212.jsonl == live | byte-identical | byte-identical | PASS |
| mtime ledger | 05:03:04Z (không đổi) | 05:03:04Z | PASS — không fold mới trên #148/#149 |

**Trả lời F-212-T56-5 (fold của replay #147 "chưa thấy"):** fold của
replay #147 CHÍNH LÀ fold lúc 05:03:04Z cuối pass replay #147 — nó gập
ledger 2 dòng (compacted cũ + dòng repair #146) thành 1 dòng. Mã host xác
nhận cơ chế bỏ qua ở các pass sau: `compact_os_intent_ledger`
(`hatch-preflight-opportunistic` ~dòng 768) trả về ngay (`compact_rc=20`)
khi `cmp -s "$ledger" "$ledger.compacted"` — ledger đã trùng fold nên
không ghi lại, mtime không đổi. Trên #148/#149 ledger đã là 1 dòng trùng
fold nên compaction bị bỏ qua cả hai pass. Quy tắc đối chiếu đứng
(F-200-T5-3) không đổi: đối chiếu theo NỘI DUNG dòng compacted (added 173
+ ts = ts repair mới nhất), không đếm số dòng, không so md5 với bản cũ.

## §3. Replay #149 ĐÃ CHẠY THẬT — lần thứ 3 liên tiếp (mới)

**Quy tắc nhãn (F-208-T56-6 — áp dụng nghiêm):** replay bắt đầu SAU btime
của boot mới thì thuộc về boot mới. T5 kiểm btime TRƯỚC khi gán nhãn mọi
quan sát replay.

- **Cửa sổ:** reseed dpkg.log 08:33:02Z (btime+37s — cùng mẫu #146
  btime+52s, #147 btime+46s) → cài đặt 08:47:34Z (btime+909s = 15m09s) →
  08:49:17Z (btime+1012s), **~1m44s cài đặt** — nhanh hơn hẳn #147
  (23m36s) và tương đương #148 (~1–3 phút). Lý do nhanh: cache NÓNG —
  cả 173 .deb đã có trong cache từ #147/#148 (cache-first, không tải lại;
  xem dưới). T5 ghi là GIẢI THÍCH HỢP LÝ theo bằng chứng cache, không
  phải đo trực tiếp từng lần tải.
- **Bằng chứng cài đặt:** dpkg.log reset 08:33:02Z → 1.510 dòng (md5
  `57857159`); 172 gói mới cài distinct (regex ` install <pkg> <none> `),
  TẤT CẢ đều thuộc ledger added, 0 gói ngoài; + 2 gói base được nâng cấp
  (libelf1t64, libssh-4 — đúng 2 dòng `upgrade` duy nhất, cùng cặp với
  replay #147); history.log reset trên #149: 52 lần `apt-get`, TẤT CẢ 52
  `Start-Date` đều trong đoạn 08:47:33–08:49:17Z (so với 50 lần của replay
  #147 — +2 lần, khớp 2 gói ghostscript/libwoff1 trước đây bị skip nay
  được cài riêng); term.log 977 dòng, 1 phiên 08:47:33–08:49:18Z, 0 dòng
  lỗi.
- **Live = snapshot tuyệt đối:** live `dpkg-query -W` 956 = snapshot 956
  dòng (md5 `5c25c9b0`, mtime 08:49:18Z), cùng 956 tên VÀ cùng 956 phiên
  bản (diff 0/0). **956 = 784 + 172.**
- **2 trong 3 intent bị skip nay ĐÃ CÀI (mới):**

  | Gói | Trước (#147) | Nay (#149) | Bằng chứng |
  |---|---|---|---|
  | ghostscript | .deb trong cache nhưng KHÔNG cài | **ĐÃ CÀI** 10.02.1~dfsg1-0ubuntu7.10 | live `dpkg-query -W` + ` install ` trong dpkg.log #149 |
  | libwoff1 | candidate có, .deb KHÔNG trong cache, KHÔNG cài | **ĐÃ CÀI** 1.0.2-2build1 | như trên; cache nay 174 .deb (173 + libwoff1) |
  | libevent-2.1-7 | Không candidate | **VẪN KHÔNG CÀI** (không candidate — đã biết) | `dpkg-query -W`: 0 dòng; `libevent-2.1-7t64` ĐÃ CÀI |

  Cơ chế skip của replay #147 đối với ghostscript/libwoff1 VẪN CHƯA RÕ
  (stderr replay nằm ở log preflight host-side — F-212-T5-6 vẫn mở), nhưng
  replay #149 đã cài bù cả hai nên **nợ giải thích còn, nợ chức năng hết**:
  giao T56-213 trong (r)-212 ("kiểm 3 intent bị skip") nay chỉ còn 1 gói
  (libevent-2.1-7, đã biết không candidate).
- **POSTBOOT #149 poll0 09:09:30Z PASS** (md5 `17f3254d`; GST thư mục
  thật, 269 plugin; 11 gói WebKit/GST đủ; KET LUAN DU DIEU KIEN) — xem §6.
  Watcher-213 spawn 09:09:28Z (pid 92684) chỉ XÁC NHẬN replay đã xong
  (dpkg đã đóng băng 1510/`57857159` từ 08:49:18Z), không phải người chạy
  replay — replay chạy trước khi watcher spawn (khoảng không-watcher trên
  #149: 08:32:25Z → 09:09:28Z, 37m03s).
- **Base 784 trước replay là SUY RA (ghi rõ caveat):** không còn bản sao
  snapshot pre-replay #149 (file live đã bị reseed sau replay). Bằng
  chứng: reseed 2 dòng 08:33:02Z (cùng mẫu #146/#147); live 956 =
  784 + 172 khớp chính xác từng gói; 172 install đều là intent; mẫu base
  784 đã quan sát trực tiếp 4 boot liên tiếp (#141, #143, #144, #146 —
  cùng md5 `69dc2350`). T5-214 ghi nhận nếu có bằng chứng ngược.

## §4. Replay #148 ĐÃ CHẠY THẬT (xác minh lại) + replay #147 (xác minh lại)

**Replay #148 — xác minh lại từ replay-watch-212.log (T56-212 đã ghi,
T5-213 đếm lại độc lập):**
- Watcher-212 respawn 06:34:17Z (pid 5298) đã thấy replay ĐANG CHẠY:
  dpkg 1.311 dòng (md5 `997706df`, mtime 06:34:17Z — đang tăng), apt pid
  5292 đang chạy, cache 173, lists 37, gst 269.
- 06:34:47Z: 1.477 dòng (md5 `bc8fe74b`), apt pid 6128, cache 173 → 174
  (.deb thứ 174 về trong lúc replay — khớp libwoff1).
- 06:35:17Z: **1.510 dòng, md5 `4ebfc9a1`, apt=[]** — lần đầu đạt 1510
  (T56-212 §32 ghi "1.510 @~06:39:48Z" là LỖI NHÃN — xem F-213-T5-2).
- 06:35:48Z: REPLAY_DONE + postboot poll0 exit 0 + FLAG-WRITTEN mode
  replay-day-du.
- **237 poll trên #148** (240 dòng `boot=` trừ 3 dòng không phải poll:
  START + REPLAY_DONE + FLAG-WRITTEN); 234 poll sau DONE đều đóng băng
  1510/`4ebfc9a1` tới poll cuối 08:32:35Z; 0 tiến trình apt/dpkg sau DONE.
- POSTBOOT #148 CÓ cờ (poll0 06:35:48Z, md5 `ef91de5a` — poll0 +
  verify độc lập byte-identical, md5 đầy đủ
  `ef91de5a210fb1ed8d5a5c51fd128791`).
- T56-212 §32 còn ghi "539 dòng @06:33:44Z" — KHÔNG có trong
  replay-watch-212.log (log bắt đầu 06:34:17Z); T5 không xác minh được
  con số này từ log (không mâu thuẫn — replay đã chạy trước khi watcher
  respawn nên dpkg tăng 539 → 1311 trước 06:34:17Z là hợp lý, chỉ chưa
  có bằng chứng trong file này). Ghi là CHƯA XÁC MINH, không suy đoán.

**Replay #147 — xác minh lại từ bản sao T5-212 (không đo lại live vì
dpkg.log đã reset 2 lần kể từ đó):** bản sao
`round212-t5/dpkg-log-1480-147.txt` 1.480 dòng, md5 `e34b5434` — khớp
T5-212 từng số. Kết luận "replay #147 chạy thật 04:39:27–05:03:03Z,
170/173 intent" ĐỨNG YÊN.

## §5. KHÔNG có repair #147 / #148 / #149

| Bằng chứng | Thực đo |
|---|---|
| Ledger live | Vẫn 1 dòng compacted ts 1795921463 (không event mới append) |
| replay-watch-212.log | 0 dòng TRIGGER, 0 dòng REPAIR (toàn bộ log) |
| Marker `repaired-` | Không có `repaired-98051e73` (#147), `repaired-3e3dcf3d` (#148), `repaired-353ef3b3` (#149) trong round211-t56/round212-t56 |
| Watcher-213 trên #149 | Spawn 09:09:28Z thấy dpkg đã 1510 ổn định, apt=[] — không trigger repair |
| POSTBOOT #149 | poll0 (không phải poll1) — không có repair nào trước đó trên #149 |

Đánh số repair xong: #145 → #146 (T5-212). Không có repair mới để đánh số
đợt này. Lưu ý: khoảng không-watcher trên #149 (08:32:25Z → 09:09:28Z)
nằm ngoài tầm quan sát của watcher-213, nhưng ledger (không đổi) + dpkg.log
(reset + replay đầy đủ) + history.log (52 apt-get toàn replay) đã loại
trừ repair trong khoảng đó: một repair sẽ append dòng ledger mới và chỉ
cài ~11 gói postboot, không reset dpkg.log.

## §6. POSTBOOT #148/#149 + trạng thái live trên #149

- **POSTBOOT #148 CÓ cờ:** poll0 06:35:48Z, mode replay-day-du, dpkg
  1510, cache 174, lists 37; poll0 log + verify độc lập byte-identical
  (md5 `ef91de5a210fb1ed8d5a5c51fd128791`).
- **POSTBOOT #149 CÓ cờ (mới):** poll0 09:09:30Z, mode replay-day-du,
  dpkg 1510, cache 174, lists 37; poll0 log
  (`t5-postboot-poll0-353ef3b3.log`) + verify độc lập
  (`t56-postboot-independent-353ef3b3.log`) byte-identical (md5
  `17f3254d611230d8289d929fdbf8cb67`); KET LUAN DU DIEU KIEN.
- **Kiểm độc lập của T5-213 trên live #149 (cùng chuẩn với T5-212):**
  GST là thư mục thật (không symlink), 269 plugin, đủ isomp4 + libav;
  cache 174 .deb; lists 37; libevent-2.1-7t64 đã cài; ghostscript +
  libwoff1 đã cài (mới); live = snapshot 956/956 (0/0).
- **Tổng boot-không-cờ:** theo (c)-212 đề xuất là VẪN 35 (#146/#147/#148
  đều có cờ; #149 nay cũng có cờ — tổng không đổi vì #149 có cờ; parent
  phán ở §14.2-213).

## §7. W1 — cửa yên (T5: 0 chồng lấn)

- Cửa W1a-#149 (T4-213 attempt1): MỞ 09:04:06Z → ĐÓNG NGOÀI 09:08:05Z
  (theo windows.md của T4-213; watcher-213 khởi động muộn nên ghi muộn —
  đã đính chính về chain-t4.log). Attempt1 KHÔNG hợp lệ theo T4 (chỉ
  quan sát, không cộng dồn) — verdict thuộc T4/T10, T5 chỉ ghi giờ cửa.
- **Mọi lần ghi của T5 đều NGOÀI cửa:** bản sao ledger/snapshot/dpkg.log
  + fold-idem lúc ~09:09Z; script verify + các lần sửa lúc ~09:10–09:20Z;
  LIMITS/.done/paths lúc ~09:21Z trở đi. Kiểm cả hai đường
  (`repo-1/W1-ACTIVE`, `/tmp/W1-ACTIVE`) ngay trước mỗi lần ghi:
  09:02Z (vắng), 09:12:44Z (vắng), 09:13Z (vắng, trước khi chạy verify),
  09:21:33Z (vắng, trước khi viết LIMITS). Cả hai đường đều vắng trong
  mọi lần kiểm.
- Lưu ý: §14.2-212 được điền 09:04:35Z — TRONG cửa W1a-#149
  (09:04:06–09:08:05Z). Việc ghi đó không phải của T5 (xem §8); T5 chỉ
  ghi nhận trùng giờ để T10-213 đối chiếu (tiền lệ F-212-T01b-7/P4-7/T9-3:
  ghi trong W1 là vi phạm nhẹ nếu là luồng của đợt — quyền phán thuộc
  parent, T5 không phán).

## §8. §14.2-212 ĐÃ ĐƯỢC ĐIỀN trong lúc đợt 213 đang chạy — NGUỒN GỐC CHƯA NGÃ NGŨ (HOLD)

**T5 ghi đúng những gì tự đo được, không suy diễn nguồn gốc ngoài bằng
chứng trên đĩa (theo brief).**

| Mốc | Thực đo trên đĩa |
|---|---|
| Brief giao T5-213 | "§14.2-212 ĐANG TRỐNG — parent chưa phán" (lượt handoff 15:51:44 +07 = 08:51:44Z) |
| T5 mở phiên ~09:00Z | Aggregate 70.669 B, md5 `742eb32b` — KHỚP brief; §14.2 TRỐNG (T5 đo bằng `md5sum` trực tiếp) |
| Script đếm "parent" | `vv212-count.py` + `vv212-xcheck2.sh` mtime 09:03:04Z (bản sao tại `hidden_files/round212-parent-verify/`) |
| Bản nháp my142 | `my142-212.md` mtime 09:04:18Z — khớp §14.2 đã điền từng dòng (đã diff, chỉ trừ dòng tiêu đề) |
| Aggregate bị điền | mtime **09:04:35Z** (16:04:35 +07): 70.669 B → **86.037 B**, md5 `742eb32b` → **`2c5e9a1e`** |
| Mục log "ĐÓNG HẲN" | build-loop-log dòng 9564, mtime file 09:05:22Z: "Đợt 212 — ĐÓNG HẲN (parent, lượt handoff 15:51 +07 29/11/2026, run 223 TIMEOUT)" — ghi aggregate 86.037 B / md5 2c5e9a1e (khớp đo của T5) |
| MEMORY.md / AGENTS.md / nhật ký ngày | mtime 09:06:24Z / 09:06:56Z / 09:09:41Z (viết sau khi điền aggregate) |
| T5 phát hiện | Verify lần 1 lúc 09:13:31Z: §14.2 ĐÃ ĐẦY (13.020 ký tự) |

**Nội dung bản đã điền (ghi lại trung thực, KHÔNG chấp nhận làm quyết):**
(a) CHẤP NHẬN CÓ ĐIỀU KIỆN; (b) FULL PASS KHÔNG CÓ, chuỗi GIỮ 0 (bác cách
đếm 3 chân của T8); (c) POSTBOOT #146/#147/#148 đều CÓ cờ, tổng
boot-không-cờ VẪN 35; (d1) parent chọn **(1) GIỮ balance** — P2-213 triển
khai balance pan trong preview; (d2) F-212-P2-1 XÁC NHẬN cộng-kẹp;
(e) #147 XÁC NHẬN marker 94 → 95, #148 ỨNG VIÊN; (f) (m) #146/#147 FINAL
= 1, n 66/76 → 68/78; (g1) harness 5 → 6; (g2) B1 7 → 8 / B2 8 → 9;
(h) E-247 VẪN MỞ + **định nghĩa mới: bất kỳ mẫu nào == CEIL cũng TÍNH LÀ
GHIM** (#148 bị tính là GHIM; chuỗi không-pin GIỮ 0); (i) holder 0, (A)
GIỮ 59; (j1) V5 13/13; (j2) N2a lần 16; (k) nợ GST ĐÃ TRẢ, nợ 0;
(l) ENOSPC 58 → 59; (m) yên #80 1/2, P3' 58 → 59, B2 #23 183 spike,
live-check #31 KHÔNG ĐẠT; (n) run 222 TIMEOUT, run 223 ĐANG CHẠY, chuỗi
slot khỏe 7 → 8; (n1) CA #42 TÍNH, họ 40 = 24S/11T/5F theo phương pháp
cộng dồn (chuẩn chính thức); (o1) N11b n=6 chuẩn (P4 n=5 SAI);
(o2) J đã triển khai, I trượt 1/55, hệ số 3× không còn đủ một mình;
(p1) 5 VI PHẠM NHẸ (P3-1, P3-2, T01b-7, P4-7, T9-3) + T8-5/T56-8 KHÔNG
TÍNH VI PHẠM, chuỗi 0 vi phạm GIỮ 0; (p2) evidence/log KHÔNG TÍNH VI
PHẠM; (q) đếm parent khớp T10-212 từng số, **parent-212 trước 206 → sau
207 (lần thứ 207 liên tiếp)**, "§14.2-212 SẠCH — lần sạch thứ mười bốn;
tổng điền sẵn GIỮ 23", phán xử bất đồng T5-212: "§14.2-211 LÀ quyết thật
của parent (Chuỗi B THẬT)", "T5 báo qua đúng kênh HOLD; KHÔNG có hình
phạt nào cho T5", "Bất đồng ĐÓNG tại đây"; (r) phân công đợt 213 (P2-213
triển khai balance pan; T56-213 kiểm 3 intent bị skip — nay chỉ còn
libevent-2.1-7, xem §3).

**Điểm T5 xác minh được / không xác minh được (tách riêng):**
- ĐÃ XÁC MINH: (q) trong bản điền ("parent-212 trước 206 → sau 207")
  KHỚP với §14.1-212 (q) của T10-212 — không có mâu thuẫn số ở (q).
  my142-212.md khớp §14.2 từng dòng. Các số đếm đợt 212 (14/40/39/23…)
  là số của T10-212 (§10 aggregate-212) — T5-213 KHÔNG đếm lại batch đợt
  212 (việc của T10-213).
- CHƯA XÁC MINH (HOLD): tác giả của bản điền. Tiêu đề ghi "(parent viết
  trực tiếp, lượt handoff 15:51 +07…)" — nhưng lượt handoff 15:51:44 +07
  là lượt brief giao việc cho T5-213 (phiên này mở 16:00:18 +07), và bản
  điền xuất hiện 09:04:35Z (16:04:35 +07), SAU khi phiên T5-213 đã mở.
  T5 không nhận được lượt parent nào lúc 16:04 +07, và brief giao việc
  nói §14.2 TRỐNG. T5 KHÔNG kết luận điền sẵn hay sạch — theo tiền lệ
  đợt 180/181/186/187, ghi CHƯA NGÃ NGŨ, giữ nguyên số đếm điền sẵn (23)
  và số đợt sạch (13) cho tới khi có phán xử. **T5 KHÔNG dùng bất kỳ
  quyết nào trong bản điền làm nguồn quyết đợt 213** (kể cả (d1) chọn
  balance, (h) định nghĩa GHIM mới, (n1) phương pháp cộng dồn, (q)
  parent-212 = 207): các luồng đợt 213 làm việc theo §14.1-212 (đề xuất)
  cho tới khi parent phán trực tiếp.
- Ghi chú thêm (quan sát, không phán): mục log "ĐÓNG HẲN" dòng 9572 ghi
  "Đợt 213 mở lượt cron 18:35 +07 29/11 (run 224, boot #148 hiện tại)"
  — lệch với thực tế T5 đo: đợt 213 mở lượt cron 15:35:51 +07 (run 224),
  boot hiện tại là #149 (btime 08:32:25Z). T5 ghi lại để T10-213 đối
  chiếu, không sửa mục log của người khác.

## §9. Findings (T5-213)

- **F-213-T5-1 (HÒA GIẢI — ĐÃ CHỐT):** lệch số fold 173 vs 106 đã hòa
  giải: 173 = hợp tích lũy sau fold (đếm trực tiếp), 106 = dòng sự kiện
  repair #146 (nay đếm trực tiếp từ apt log: 108 − 2 nâng cấp). Cả hai
  số đứng; `.done` T5-212 chỉ thiếu nhãn đối tượng. Đề xuất ghi nhãn đủ
  từ đợt này (xem §2.1). Không còn nợ hòa giải cho parent chốt — nhưng
  parent vẫn có thể ghi nhận cách chốt này ở §14.2-213.
- **F-213-T5-2 (nhãn):** T56-212 §32 ghi replay #148 "1.510 @~06:39:48Z"
  là SAI NHÃN — log cho lần đầu đạt 1510 là 06:35:17Z, REPLAY_DONE
  06:35:48Z. Số đo (1510 dòng, md5 4ebfc9a1) không bị ảnh hưởng.
- **F-213-T5-3 (mới):** replay #149 cài 172/173 chỉ trong ~1m44s (so
  với #147: 23m36s cho 170) — cache nóng là giải thích hợp lý (173 .deb
  đã có trong cache từ #147/#148; 52 lần apt-get toàn cache-first). Mẫu
  "replay chậm" của #147 là do tải lần đầu, không phải bản chất replay.
- **F-213-T5-4 (kế thừa F-205-T5-4 → F-212-T5-4):** libevent-2.1-7 VẪN
  KHÔNG CANDIDATE sau replay đầy đủ thứ ba liên tiếp (#147, #148, #149);
  `libevent-2.1-7t64` đã cài cả 3 lần. Tên cũ duy nhất không cài được —
  KHÔNG ĐỔI. (Ghostscript/libwoff1 đã ra khỏi danh sách thiếu sau #149.)
- **F-213-T5-5 (mới — F-212-T5-6 thu hẹp):** cơ chế skip ghostscript/
  libwoff1 của replay #147 VẪN CHƯA RÕ (stderr host-side), nhưng replay
  #149 đã cài bù cả hai → nợ chức năng HẾT, chỉ còn nợ giải thích cho
  1 trường hợp lịch sử. Giao T56-214/host tra log preflight nếu còn cần.
- **F-213-T5-6 (mới — §14.2-212 điền trong W1a):** bản điền §14.2-212
  (09:04:35Z) rơi TRONG cửa W1a-#149 (09:04:06–09:08:05Z). T5 chỉ ghi
  nhận trùng giờ; quyền phán thuộc parent (tiền lệ F-212-T01b-7/P4-7/T9-3).
- **F-213-T5-7 (kế thừa F-212-T56-5 — ĐÃ TRẢ LỜI):** fold của replay #147
  chính là fold 05:03:04Z; #148/#149 bỏ qua compaction theo mã host
  (`cmp -s` → rc 20). Không còn nợ câu hỏi này.

## §10. Phương pháp + verify

- Script viết mới `hidden_files/round213-t5/verify-t5-213.py` (chạy 2 lần;
  lần 1: 56 PASS / 6 FAIL — 3 lỗi kỳ vọng của chính script (cửa sổ cài
  08:47:33→08:47:34; poll #148 240→237; so md5 đầy đủ thay vì 8 ký tự),
  2 thay đổi trạng thái trong lúc chạy (POSTBOOT #149 xuất hiện 09:09:30Z;
  §14.2-212 được điền 09:04:35Z), 1 kiểm vacuous (term.log) — tất cả đã
  sửa và chạy lại; lần 2: **73/73 PASS, 0 FAIL**).
- Đếm trực tiếp từ đầu cho hòa giải: không dùng lại số T5-212/T10-212 làm
  tiền đề; chỉ đối chiếu sau khi đếm xong (khớp cả hai nguồn ở đúng đối
  tượng của chúng).
- Fold chạy trên BẢN SAO trong `hidden_files/round213-t5/` (không chạm
  ledger live). Không chạy apt, không sửa hệ thống, không sửa ledger.
- Batch T5: 1 entry (LIMITS này). Evidence: `hidden_files/round213-t5/`
  (verify-t5-213.py + .out, fold-idem-213.jsonl + .compacted,
  ledger-now-213.jsonl, dpkg-state-956-149-postreplay.txt,
  dpkg-log-1510-149.txt, history-149.txt).
