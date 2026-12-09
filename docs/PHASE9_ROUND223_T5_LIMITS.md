# PHASE 9 — ROUND 223 — T5: VERDICT REPLAY #165 (CHẠY THẬT) + VERDICT REPLAY #166 (REPAIR) + QUAN SÁT LIVE REPLAY #167 + FOLD LEDGER (LẦN 11, ts ĐỔI) — LIMITS

**Đợt:** 223. **Luồng:** T5 — verdict replay #165 + verdict replay #166 +
quan sát live replay #167 + fold ledger (giao từ §14.2-222 (j)/(s) bản
parent + đính chính khẩn reboot của parent, run 236). **Trạng thái:** ĐÃ
ĐÓNG.
**Kết luận: REPLAY #165: CHẠY THẬT (verdict chính thức đợt này: 172 gói
+ 2 nâng cấp, tập trùng hệt #153–#157/#160/#162/#163/#164, live 956 =
snapshot 0 lệch, history/term sạch 52/52/174/0 lỗi, POSTBOOT CÓ cờ poll0
18:03:15Z byte-identical md5 `e0964b74` (3 log), receipt == sha256 ledger
cũ — xem §3). — REPLAY #166: REPAIR, KHÔNG PHẢI replay đầy đủ (verdict
chính thức đợt này: early-repair (h) trigger 19:30:22Z boot+901s; --repair
cài 11 gói + deps = 106 install + 2 upgrade, tập trùng hệt repair #161;
dpkg đóng băng 777 dòng md5 `f8c12222`; POSTBOOT poll1 19:41:39Z
byte-identical md5 `16d04454` (T5 == T56); GST symlink → debroot, 269
.so, gst-inspect VANG (F-222-T8-3) — xem §4). — FOLD ĐỨNG LẦN THỨ 11
NHƯNG ts ĐỔI: 1796031077 → 1796067698 (sự kiện repair #166, xem §2);
tập 173 KHÔNG ĐỔI (set + thứ tự); re-fold byte-identical với live;
repair 106; chuỗi repair toàn cục 6 → 7 (thêm #166). — REPLAY #167:
QUAN SÁT LIVE ĐẦY ĐỦ 5 CHÂN (verdict chính thức thuộc T5-224): reseed
21:18:20Z → cài đầu 21:31:30Z (**reseed→cài 790 s — KỶ LỤC MỚI, cụm
chậm lần 6**) → cài xong 21:37:52Z (**cửa sổ cài 382 s — CHẬM NHẤT từng
ghi**); 172+2, tập trùng hệt; live 956 = snapshot 0 lệch (md5
`6788bc7c`); history/term 52/52/174/0; POSTBOOT CÓ cờ poll0 21:38:45Z
byte-identical md5 `ccbebd7a` (T5 independent == T56 poll0); receipt
`ac2876b2…` == sha256 ledger mới; watcher REPLAY_DONE + FLAG-WRITTEN
(old=`23cb1391`); 0 EARLY-REPAIR; GST thư mục THẬT (apt), 269 .so,
gst-inspect CÓ — F-222-T8-3 ĐÃ ĐƯỢC GIẢI QUYẾT — xem §5). — W1: 0 VI
PHẠM. — libevent-2.1-7 VẪN KHÔNG CANDIDATE (lần thứ 13 đo trực tiếp).**
**Đóng T5:** ~21:45Z 30/11/2026 (trước hạn cờ ~23:00Z).

**Nguồn quyết DUY NHẤT: aggregate-222 BẢN PARENT = 47.705 B / md5
`1f78e6ba`** (parent viết §14.2 trực tiếp 21:17:32Z lượt đóng 222;
§14.2 BỊ ĐIỀN SẴN lúc 20:54:19Z + sửa tiếp 20:58:23Z; tổng điền sẵn
CHƯA NGÃ NGŨ; đợt 222 KHÔNG sạch; parent-222 = lần thứ 247 liên tiếp).
**Aggregate-221 BẢN PARENT = 49.381 B / md5 `4e2d74e6`; aggregate-220
BẢN A = 40.370 B / md5 `82e10b4b`; GAP §150 = 2.867 dòng / 1.509.298 B /
md5 `fd26d473`** (T01-223 viết). T5 kiểm md5 cả bốn nguồn lúc mở
(~21:22Z) + kiểm lại trước khi viết LIMITS này (~21:42Z) — KHỚP CẢ
HAI LẦN. **TUYỆT ĐỐI KHÔNG dùng `hidden_files/round222-parent-verify/`
làm nguồn** (thư mục giả của tiến trình lạ). **TRANH CHẤP TÁC GIẢ
(§14.2-222 (r)) CHƯA NGÃ NGŨ** — T5 không khẳng định narrative nào
trong LIMITS này; chỉ làm theo quyết vận hành ở §14.2-222 (ngưỡng đánh
giá kép, tập ENOSPC ghi theo tập hợp, không trích lại các khẳng định
tranh chấp của 220/221).
**REBOOT GIỮA LƯỢT MỞ (đính chính khẩn của parent, run 236):** #166
CHẾT ~21:17:46Z (sống 7.345 s), 14 s sau khi parent đóng §14.2-222
(21:17:32Z); boot MỚI **#167** (btime 1796073466, boot_id
`dfdcee41-39db-468f-be0a-752b4c070a38` — T01-223 survey XÁC NHẬN 11/11
nguồn). Nhiệm vụ T5 đổi theo đính chính: verdict #165 + #166 từ log
đóng băng đợt 222 (cửa sổ quan sát đã đóng) + quan sát live #167 cho
T5-224.
**Nguồn đọc:** `docs/PHASE9_ROUND222_LIMITS.md` (bản parent) +
`docs/PHASE9_ROUND221_LIMITS.md` + `docs/PHASE9_ROUND220_LIMITS.md` +
GAP §150 + `docs/PHASE9_ROUND223_T01_LIMITS.md` (survey #167 + GAP
§150) + `hidden_files/round222-t5/` (bằng chứng đóng băng #165:
dpkg-log-1510-165.txt, history-165.txt, term-165.txt, dpkg-live-165.txt,
dpkg-state-165.txt, receipt-165.txt, ledger-now-222.jsonl,
fold-idem-222.jsonl, t5-postboot-independent-0c135246.log) +
`hidden_files/round221-t5/` (dpkg-log-1510-164.txt, history-164.txt,
term-164.txt) + `hidden_files/round222-t56/` (watcher-222 log, bản sao
dpkg đóng băng #166, poll1 #166, verify #166, repaired-23cb1391,
POSTBOOT_PASS*) + `hidden_files/round219-t56/` (bản sao apt log repair
#161) + `hidden_files/round223-t56/` (watcher-223 log, poll0 #167,
POSTBOOT_PASS) + `hidden_files/round223-t5/` (evidence #167 do T5 thu:
xem §9) + ledger + snapshot + dpkg.log + history/term + journalctl
trực tiếp trên đĩa; mã host `/opt/hatch/runtime-cell/
os-intent-ledger.py` (`fold`) + `hatch-preflight-opportunistic`
(snapshot/fold/compact) + script postboot
`apps/web/scripts/vcut-webkit-postboot-check.sh` (chạy độc lập cho
#167).
**Hạn cờ:** ~23:00Z 30/11/2026. **Hạn cứng:** 23:35:51Z 30/11/2026
(lượt cron 03:35:51 +07 01/12/2026).
**Kiểm tra CHỈ ĐỌC** — không chạy apt (trừ `apt-cache policy` chỉ
đọc), không sửa hệ thống, không sửa ledger, không chạy workload nặng
trong W1 của T4 (chỉ đọc + `dpkg-query -W` + fold trên bản sao + chạy
postboot check-only một lần cho #167).
**W1: 0 VI PHẠM (xem §6):** mọi lần ghi đều kiểm 3 marker trong cùng
câu lệnh trước khi ghi; thư mục `round223-t4/` chưa tồn tại trong suốt
lượt T5 (T4-223 chưa mở cửa đo lúc T5 đóng — 0 cửa W1 mở trong lượt
này); 0 lần ghi bị gate chặn.
**KHÔNG nhận được "THÔNG BÁO KHẨN TỪ PARENT" nào gửi trực tiếp cho T5
trong đợt 223 ngoài brief giao việc + đính chính khẩn reboot (run
236).** T5 KHÔNG phán tác giả của gói giả mạo / bản ghi DB giả (parent
xác định): chỉ ghi sự kiện đo được trên đĩa + đối chiếu các bản với
nhau + brief/đính chính của parent.

## §1. Kết quả tóm tắt

- **Boot #165 `0c135246-7391-4d63-b2f2-0036f5902006`:** btime 17:16:28Z
  (epoch 1796058988); chết ~19:15:21Z, sống **7.133 s**. Replay #165
  **CHẠY THẬT** (verdict chính thức đợt này — xem §3).
- **Boot #166 `23cb1391-…`:** btime 19:15:21Z (epoch 1796066121); chết
  ~21:17:46Z, sống **7.345 s**. Replay #166 **REPAIR, KHÔNG PHẢI
  replay đầy đủ** (verdict chính thức đợt này — xem §4).
- **Boot #167 `dfdcee41-39db-468f-be0a-752b4c070a38`:** btime 21:17:46Z
  (epoch 1796073466) — boot hiện tại lúc T5 đóng, còn sống (T01-223
  survey XÁC NHẬN 11/11 nguồn). Replay #167 **ĐÃ CHẠY XONG lúc
  21:37:52Z** (quan sát live đầy đủ 5 chân — xem §5; verdict chính
  thức thuộc T5-224 theo mẫu đứng).
- **HÒA GIẢI FOLD — LẦN THỨ 11, ts ĐỔI, tập KHÔNG ĐỔI (xem §2):**
  ledger sau fold mang **173** (đếm trực tiếp lại từ đầu — khớp
  T10-212 + T5-213…T5-222 từng số; tập KHÔNG ĐỔI so với đợt 222, cả
  set lẫn thứ tự); **ts ĐỔI 1796031077 → 1796067698** (sự kiện repair
  trên #166 được gập vào lúc boot #167 — xem §2.2); repair mang
  **106** (tập trùng hệt repair #146/#158/#161/#166); re-fold
  byte-identical với live (md5 `4a958539`); fold-idem-223 vs
  fold-idem-222 CHỈ khác ts.
- **REPLAY #165: CHẠY THẬT (verdict đợt này — xem §3):** 172 gói + 2
  nâng cấp, tập trùng hệt #153–#157/#160/#162/#163/#164; live 956 =
  snapshot 0 lệch; history 52 lần, 0 `apt-get update`; term 52/52
  session, 174 `Setting up`, 0 lỗi; POSTBOOT CÓ cờ poll0 18:03:15Z
  byte-identical md5 `e0964b74`; receipt `106bbd09…` == sha256 ledger
  cũ (ts 1796031077).
- **REPLAY #166: REPAIR (verdict đợt này — xem §4):** 0 replay install
  (dpkg 2 dòng lúc trigger); early-repair (h) 19:30:22Z boot+901s;
  --repair cài 11 gói + deps = 106 install + 2 upgrade (tập trùng
  hệt repair #161); dpkg đóng băng 777 dòng md5 `f8c12222`; POSTBOOT
  poll1 19:41:39Z byte-identical md5 `16d04454` (T5 == T56);
  FLAG-WRITTEN poll=1 (old=`0c135246`); GST symlink → debroot, 269
  .so, gst-inspect VANG (F-222-T8-3).
- **REPLAY #167: ĐÃ CHẠY XONG (quan sát live đầy đủ — xem §5):**
  reseed 21:18:20Z (btime+34s) → cài đầu 21:31:30Z (reseed→cài **790
  s — KỶ LỤC MỚI**) → cài xong 21:37:52Z (**cửa sổ cài 382 s — CHẬM
  NHẤT từng ghi**); 172+2, tập trùng hệt; live 956 = snapshot 0 lệch
  (md5 `6788bc7c`); history/term 52/52/174/0; POSTBOOT CÓ cờ poll0
  21:38:45Z byte-identical md5 `ccbebd7a` (T5 independent == T56
  poll0); receipt `ac2876b2…` == sha256 ledger mới; lists 62 (azure
  34 + cogentco 25 — cả hai mirror trong 1 update, lần đầu); GST
  thư mục THẬT, 269 .so, gst-inspect CÓ. Verdict chính thức thuộc
  T5-224.
- **KHÔNG CÓ REPAIR #162/#163/#164/#165; CÓ REPAIR #166 (xem §2/§4):**
  ledger ts nhích qua sự kiện repair #166 (19:41:38Z); marker
  `repaired-23cb1391` tồn tại; 0 marker `repaired-` cho
  #162/#163/#164/#165; 0 EARLY-REPAIR trên #167. Chuỗi repair toàn
  cục **6 → 7: #143, #144, #145, #146, #158, #161, #166**.
- **Lists: #165 39 (cogentco 34 + cli.github 2); #166 repair 75
  (azure + …); #167 62 (azure 34 + cogentco 25, KHÔNG có file
  cli.github/nodesource).** GST 269 cả ba boot; cache #165 174,
  #166 repair 108, #167 174 (108 → 174 trong lúc cài, +66 .deb tải
  mới).
- **libevent-2.1-7 VẪN KHÔNG CANDIDATE (lần thứ 13 đo trực tiếp);**
  libevent-2.1-7t64 đã cài; ghostscript + libwoff1 đã cài; gstreamer1.0-tools
  đã cài trên #167 (sau replay đầy đủ), VANG trên #166 (chỉ repair).

## §2. Hòa giải fold — 173 KHÔNG ĐỔI, ts ĐỔI 1796031077 → 1796067698 — LẦN THỨ 11 (đợt 223)

Verify bằng `hidden_files/round223-t5/verify-t5-223.py`, run 2:
**112/112 PASS, 0 FAIL, rc=0** lúc ~21:41Z (xem §9). Đếm trực tiếp
lại từ đầu, không dùng lại số của T5-213…T5-222 hay T10-212 làm tiền
đề (chỉ đối chiếu sau khi đếm xong). Run 1 (~21:34Z) 84 PASS + 1 FAIL
— FAIL là lỗi CHECK của T5 (check `r165-watcher-0-early-repair` cấm
mọi dòng EARLY-REPAIR trong replay-watch-222.log, nhưng file log này
chứa cả trigger #166 lúc 19:30:22Z — đã sửa thành chỉ cấm dòng
boot=`0c135246`); run 2 (sau khi #167 đóng băng) 112/112 PASS.

### 2.1. Hai số đo hai đối tượng khác nhau (đếm lại đợt 223)

| Số | Đối tượng | Cách đếm (T5-223, trực tiếp) | Kết quả |
|---|---|---|---|
| **173** | Ledger SAU FOLD (dòng compacted duy nhất, ts 1796067698) | `len(added)` trên live ledger + trên bản sao fold-idem-223 + re-fold | **173, khớp T10-212 + T5-213…T5-222 từng số; tập KHÔNG ĐỔI vs đợt 222 (set + thứ tự); ts ĐỔI** |
| **106** | Dòng SỰ KIỆN của riêng repair (đã gập) | Apt log repair #161 (108 Setting up − 2 upgrade) + bản sao dpkg đóng băng #166 777 dòng (106 install + 2 upgrade) + đối chiếu repair #146/#158 | **106, đếm trực tiếp; tập trùng hệt repair #161/#158** |
| 108 | Dòng `Setting up` trong apt log repair #161 và #166 | Đếm dòng + đếm tên distinct trong cả hai apt log | 108 dòng, 108 tên distinct, 0 trùng; **hai tập TRÙNG HỆT nhau** |
| 67 | 173 − 106 | Hiệu tập hợp | 67 tên (intent của các repair khác + fonts/gdb/debug) |

**Kết luận chốt (lặp lại từ đợt 213–222, đã xác minh lại lần thứ
mười một):** repair mang **106**; ledger sau fold mang **173**. Không
còn nợ hòa giải cho parent chốt — chỉ ts đổi (xem §2.2).

### 2.2. Vì sao ts ĐỔI đợt này (khác đợt 221/222)

Đợt 220 ts đổi 1796009043 → 1796031077 vì sự kiện repair trên #161
được gập vào trên #162. Đợt 221 VÀ 222 ts KHÔNG đổi (không có sự
kiện repair mới). **Đợt 223 ts đổi 1796031077 → 1796067698 vì sự
kiện repair trên #166 được gập vào lúc boot #167.** Bằng chứng và cơ
chế (đã xác minh trên mã host + trên đĩa):

1. **Sự kiện mới:** repair #166 chạy `apt-get install` 11 gói (foreground,
   recorder KHÔNG bị silence như replay) lúc 19:30–19:41Z. Recorder ghi
   event mới với ts = thời điểm hook post-invoke cuối cùng:
   **1796067698 = 19:41:38Z** — trùng chính xác dòng cuối dpkg đóng
   băng #166 (`status installed libc-bin`, 19:41:38Z) và thời điểm
   đóng băng dpkg 777 dòng. 11 gói repair + 97 deps đều ĐÃ NẰM trong
   `added` (106 install ⊆ added 173 — verify §3) nên sự kiện mới
   KHÔNG thêm tên nào — chỉ nhích ts.
2. **Gập + swap lúc boot #167:** preflight (`hatch-preflight-
   opportunistic`, mã host) snapshot ledger → `fold` snapshot →
   `compact_os_intent_ledger` swap dòng compacted đã gập về live
   ledger dưới dpkg frontend lock. Live ledger **birth = mtime =
   1796073501 (21:18:21Z)** — đúng giây reseed #167 (dpkg.log dòng 2,
   21:18:21Z) và dpkg-state.txt reseeded (21:18:21.678Z). Fold lấy ts
   = ts mới nhất đã gập (1796067698) — theo đúng hợp đồng trong mã
   ("Its ts is the newest folded ts, so refolding a compacted ledger
   is byte-identical").
3. **Kiểm chứng:** re-fold bản sao live ledger → byte-identical với
   live (md5 `4a958539`); fold-idem-223 vs fold-idem-222 CHỈ khác ts
   (tập 173 giống hệt, thứ tự giống hệt); sha256 ledger mới
   `ac2876b2…` == receipt #167 (xem §5).

### 2.3. Fold ledger — XÁC NHẬN idempotence trên baseline mới

| Kiểm | Kỳ vọng | Thực đo | Kết quả |
|---|---|---|---|
| Ledger hiện tại | 1 dòng compacted | 1 dòng, 3.107 B, md5 `4a958539` (sha256 `ac2876b2…`) | PASS |
| ts compacted | = ts sự kiện mới nhất (1796067698) | 1796067698 = 19:41:38Z, ĐỔI vs đợt 222 | PASS |
| added / removed | 173 / 0 | 173 / 0 | PASS |
| Re-fold live ledger (bản sao) | byte-identical (idempotence) | byte-identical, rc 0 | PASS |
| fold-idem-223 == live | byte-identical | byte-identical | PASS |
| fold-idem-223 vs fold-idem-222 | CHỈ khác ts (tập 173 giống hệt) | Chỉ khác ts 1796031077 → 1796067698 | PASS |
| fold-idem-223 vs fold-idem-220 | CHỈ khác ts (tập 173 giống hệt) | Chỉ khác ts | PASS |
| fold install set == added | 173 tên, trùng từng tên | 173 tên | PASS |
| mtime/birth ledger | 21:18:21Z (compact-swap lúc boot #167) | birth 1796073501 = mtime 1796073501 | PASS — không fold mới sau đó |
| sha256 ledger | đổi theo ts mới | `ac2876b2…` (khớp receipt #167 đã đo) | PASS |

## §3. Replay #165 — CHẠY THẬT (verdict chính thức đợt 223)

**Boot #165 đã chết ~19:15:21Z** (sống 7.133 s); mọi bằng chứng #165
dưới đây đều từ hồ sơ đóng băng (bản sao T5-222 + T56-222, đã đối
chiếu chéo + đếm lại trực tiếp đợt này) — KHÔNG đo live được nữa,
nhưng hồ sơ đầy đủ cả 5 chân (quan sát live của T5-222 lúc 18:04Z +
verify độc lập của T5-223 từ bản sao).

- **Cửa sổ:** reseed 17:17:13Z (btime+45s) → cài đầu 17:26:17Z
  (btime+589s; reseed→cài 544 s — cụm chậm lần 5) → cài xong
  17:27:52Z (cửa sổ cài 95 s) → dòng cuối dpkg.log 17:27:52Z.
- **Bằng chứng cài đặt (đếm trực tiếp từ bản sao đóng băng
  `dpkg-log-1510-165.txt` md5 `37c79869` == watcher init_md5 ==
  bản sao T56):** **172 dòng `install`, 172 tên distinct, TẤT CẢ
  đều thuộc ledger added, 0 gói ngoài; tập 172 TRÙNG HỆT tập 172
  của #153/#154/#155/#156/#157/#160/#162/#163/#164 (từng tên); + 2
  dòng `upgrade` duy nhất** (libelf1t64 @17:26:25Z; libssh-4
  @17:27:00Z). Gói cài đầu: libaspell15 17:26:17Z. Gói cài cuối:
  libwebkitgtk-6.0-4 17:27:52Z. Dòng cuối: 17:27:52Z `status
  installed libc-bin`.
- **Trạng thái sau replay (bản sao T5-222 + đối chiếu chéo với
  #162/#163/#164/#167):** live `dpkg-query -W` 956 dòng (bản sao
  `dpkg-live-165.txt` md5 `6788bc7c`) — đối chiếu từng (tên, phiên
  bản) với dpkg-state.txt và snapshot #160: **0 lệch**;
  live-165 byte-identical với live-162, live-163, live-164 VÀ
  live-167 (cùng md5 `6788bc7c`); history.log 52 lần `apt-get`,
  Start-Date đầu 17:26:16Z, cuối 17:27:52Z, 0 lần `apt-get update`;
  term.log 52 session (`Log started` 52 / `Log ended` 52), 174 dòng
  `Setting up`, 0 dòng lỗi; receipt `106bbd09…` == sha256(ledger
  lúc đó, ts 1796031077) — T5-222 đo trực tiếp live lúc đó; T5-223
  đối chiếu lại từ bản sao.
- **POSTBOOT #165 CÓ cờ (watcher-222 + T56-222 + T5-222, T5-223
  đối chiếu độc lập từ 3 log):** poll0 18:03:15Z, mode
  replay-day-du, dpkg 1510, cache 174, lists 39; poll0 log
  (`t5-postboot-poll0-0c135246.log`) + verify độc lập của T56
  (`t56-postboot-independent-0c135246.log`) + verify độc lập của
  T5 (`t5-postboot-independent-0c135246.log`, chạy 18:05:00Z)
  byte-identical (md5 `e0964b74`, cả ba 790 B, rc 0); REPLAY_DONE
  + FLAG-WRITTEN poll=0 (old=372a7f0b) 18:03:14–15Z; cờ #165
  (`POSTBOOT_PASS`, 315 B, md5 `3ecc8df1`); cờ #164 được lưu sang
  `POSTBOOT_PASS-372a7f0b` md5 `fd9f014b` byte-identical.
- **KHÔNG có repair trên #165:** 0 EARLY-REPAIR cho boot
  `0c135246` trong watcher-222 (các dòng EARLY-REPAIR trong file
  log đó đều là boot `23cb1391` — #166, xem §4); 0 marker
  `repaired-0c135246`; ledger ts không nhích qua ts repair mới
  nhất sau boot #165 (ts đổi duy nhất đợt này là do repair #166 —
  xem §2.2).
- **Verdict T5-223: REPLAY #165 CHẠY THẬT.** Đủ 5 chân: (1) cài đủ
  172+2, tập trùng hệt 9 replay khác; (2) live 956 = snapshot 0
  lệch (và == live #162/#163/#164/#167 byte-identical); (3)
  history/term sạch 52/52/174/0 lỗi; (4) POSTBOOT có cờ
  byte-identical 3 log; (5) watcher REPLAY_DONE + FLAG-WRITTEN +
  receipt == sha256 ledger lúc đó. Giao ở §14.2-222 (j)/(s) bản
  parent; (j) bản parent đồng ý chờ verdict này, KHÔNG xác nhận
  trước — nay T5-223 phán chính thức. Parent/T10 chốt boot #165
  (marker 107 → 108 nếu xác nhận — theo mẫu #162/#163/#164).

## §4. Replay #166 — REPAIR, KHÔNG PHẢI replay đầy đủ (verdict chính thức đợt 223)

**Boot #166 đã chết ~21:17:46Z** (sống 7.345 s); mọi bằng chứng #166
dưới đây đều từ hồ sơ đóng băng (bản sao T56-222 + T5-222, đã đối
chiếu chéo + đếm lại trực tiếp đợt này).

- **Cửa sổ:** btime 19:15:21Z → reseed 19:16:02Z (btime+41s; dòng
  đầu dpkg đóng băng) → dpkg đóng băng 2 dòng từ 19:16:03Z →
  early-repair trigger 19:30:22Z (boot+901s, frozen 859 s) →
  --repair cài 19:41:26–19:41:35Z → đóng băng 19:41:38Z → poll1
  PASS 19:41:39Z.
- **KHÔNG CÓ replay install nào trên #166:** lúc trigger 19:30:22Z
  dpkg.log chỉ có 2 dòng (`startup packages configure` 19:16:02Z
  + 19:16:03Z) — replay chưa cài gói nào (update của replay chưa
  xong hoặc chưa chạy; watcher-222 poll 19:19:21Z ghi lists=5,
  cache=0, gst_sys=0 — boot lạnh nguyên). Đây là điểm khác biệt
  căn bản với #164/#165/#167 (replay đầy đủ 172 gói).
- **Bằng chứng repair (đếm trực tiếp từ bản sao đóng băng
  `dpkg-777-frozen-23cb1391.log` md5 `f8c12222` + apt log repair
  `t5-postboot-repair-apt-23cb1391.log` 727 dòng):** **106 dòng
  `install`, 106 tên distinct, TẤT CẢ đều thuộc ledger added, 0
  gói ngoài; + 2 dòng `upgrade`** (libelf1t64, libssh-4 — cùng cặp
  như mọi replay); **108 dòng `Setting up`, tập TRÙNG HỆT tập
  108 của repair #161** (từng tên — đối chiếu apt log repair
  `t5-postboot-repair-apt-c40214ca.log`); 11 gói đích đều có mặt
  (Unpacking + Setting up đủ cả 11: libevent-2.1-7t64,
  gstreamer1.0-plugins-base/good/bad/ugly/gl/libav/x, libavif16,
  libgstreamer1.0-0, libevdev2); apt-get update của repair OK
  (Hit cli.github + Get azure + nodesource); gói cài đầu:
  iso-codes 19:41:26Z; gói cài cuối: gstreamer1.0-plugins-bad
  19:41:35Z; dòng cuối: 19:41:38Z `status installed libc-bin`.
  Cửa sổ cài repair chỉ ~12 s (toàn bộ từ cache — update đã fetch
  lists xong trước).
- **POSTBOOT #166 CÓ cờ REPAIR (watcher-222 + T56-222, T5-223 đối
  chiếu độc lập):** poll1 19:41:39Z, mode repair-som-quyet-h,
  dpkg 777, cache 108, lists 75; poll1 log của watcher
  (`t5-postboot-poll1-23cb1391.log`) + verify độc lập của T56
  (`t56-postboot-independent-23cb1391.log`) byte-identical (md5
  `16d04454`, cả hai 881 B, rc 0); log verify trước repair
  (`t5-postboot-verify-23cb1391.log`, md5 `c04b4d32`) ghi FAIL
  libs/GST/apt lúc 19:15:21Z (boot lạnh: libs THIẾU, GST 0, apt
  chưa cài 11 gói) — repair đã sửa đủ cả ba, RE-CHECK đều PASS;
  FLAG-WRITTEN poll=1 (old=`0c135246`) 19:41:39Z; marker
  `repaired-23cb1391` (0 B, 19:30Z) tồn tại; cờ #165 được lưu sang
  `POSTBOOT_PASS-0c135246` md5 `e0964b74` byte-identical.
- **GST #166 (theo T8-222 F-222-T8-3 + §C6, T5 ghi nhận, không đo
  lại được):** thư mục GST hệ thống là SYMLINK → debroot
  (`/home/hatch/workspace/tmp-q6r3-debroot/...`, tạo 19:30Z trong
  lúc early-repair), 269 .so — KHÔNG phải thư mục thật (apt);
  gst-plugin-scanner VANG; **gst-inspect VANG** (repair không cài
  gstreamer1.0-tools — KHÔNG có trong 106 install, verify trực
  tiếp: 0 lần xuất hiện trong dpkg đóng băng 777 dòng);
  O8-GATE inspect=0 nhưng O8 vẫn 3/3 (probe dùng debroot + GST
  symlink). Giống mẫu #161 đợt 219 (F-219-T8-2). **Theo dõi ở §5:
  GST đã được vá thật trên #167 bởi replay đầy đủ.**
- **Hệ quả lên ledger (xem §2.2):** repair #166 là sự kiện repair
  mới nhất — ts ledger nhích 1796031077 → 1796067698 (= 19:41:38Z);
  chuỗi repair toàn cục 6 → 7 (thêm #166).
- **Verdict T5-223: REPLAY #166 LÀ REPAIR, KHÔNG PHẢI REPLAY ĐẦY
  ĐỦ.** Đủ bằng chứng phân biệt: (1) 0 replay install (dpkg 2
  dòng lúc trigger); (2) early-repair (h) trigger đúng luật
  (boot+901s, frozen 859 s ≥ 600 s, 0 proc); (3) --repair exit=0,
  cài 106+2 (tập trùng hệt repair #161); (4) POSTBOOT poll1
  (không phải poll0) byte-identical 2 log; (5) FLAG-WRITTEN poll=1
  mode repair-som-quyet-h. Giao ở §14.2-222 (j)/(s) bản parent.
  Parent/T10 chốt boot #166 (marker 108 → 109 nếu #167 xác nhận —
  theo T01-223).

## §5. Replay #167 — ĐÃ CHẠY XONG (quan sát live đầy đủ; verdict chính thức thuộc T5-224)

- **Boot #167 `dfdcee41-39db-468f-be0a-752b4c070a38`:** btime
  21:17:46Z (epoch 1796073466 — T5 đo live: /proc/stat btime +
  boot_id + journal idx 0 duy nhất, first entry 21:17:59Z; khớp
  survey T01-223 11/11 nguồn). #166 chết ~21:17:46Z, sống **7.345
  s**. Journal nay chỉ còn #167 (volatile — #152–#166 mất theo
  reboot).
- **Replay #167 ĐÃ CHẠY XONG lúc 21:37:52Z (quan sát trực tiếp
  đầy đủ):** reseed 21:18:20Z (btime+34s) → cài đầu 21:31:30Z
  (btime+824s; **reseed→cài 790 s** — xem §5.3) → cài xong
  21:37:52Z (cửa sổ cài 382 s) → dòng cuối 21:37:52Z `status
  installed libc-bin`; receipt viết 21:37Z `ac2876b2…` == sha256
  ledger mới.
- **Bằng chứng cài đặt (đếm trực tiếp live trên #167 lúc ~21:40Z
  + bản sao):** **172 dòng `install`, 172 tên distinct, TẤT CẢ
  đều thuộc ledger added, 0 gói ngoài; tập 172 TRÙNG HỆT tập 172
  của #153/#154/#155/#156/#157/#160/#162/#163/#164/#165 (từng
  tên); + 2 dòng `upgrade` duy nhất** (libelf1t64 @21:32:13Z;
  libssh-4 @21:35:17Z — cùng cặp, cùng phiên bản cũ→mới như #165). Gói cài đầu: libaspell15
  21:31:30Z. Gói cài cuối: libwebkitgtk-6.0-4 21:37:50Z. Dòng
  cuối: 21:37:52Z `status installed libc-bin`. dpkg.log đóng băng
  1.510 dòng md5 `6568c1ef` (watcher-223 poll + T5 đối chiếu).
- **Trạng thái sau replay:** live `dpkg-query -W` 956 dòng (md5
  `6788bc7c` — byte-identical với live-162, live-163, live-164 và
  live-165) — đối chiếu từng (tên, phiên bản) với dpkg-state.txt
  live và snapshot #160: **0 lệch**; dpkg-state-167 == dpkg-state-165
  (0 lệch từng cặp tên–phiên bản); history 52 lần `apt-get`,
  Start-Date đầu 21:31:29Z, cuối 21:37:49Z, 0 lần `apt-get update`;
  term.log 52 session, 174 dòng `Setting up`, 0 dòng lỗi; receipt
  `/var/lib/hatch-preflight/os-intent-replayed.sha256` =
  `ac2876b2…` == sha256(ledger.jsonl) — T5 đo trực tiếp live lúc
  21:40:37Z.
- **POSTBOOT #167 CÓ cờ (watcher-223 + T56-223 + T5 đối chiếu độc
  lập — 3 chân):** poll0 21:38:45Z, mode replay-day-du, dpkg 1510,
  cache 174, lists 62; poll0 log của watcher
  (`t5-postboot-poll0-dfdcee41.log`) + verify độc lập của T5
  (`t5-postboot-independent-dfdcee41.log`, chạy 21:40Z)
  byte-identical (md5 `ccbebd7a`, cả hai 790 B, rc 0); log poll0
  ghi GST "thư mục thật (apt)" — khác #166 (symlink); REPLAY_DONE
  + FLAG-WRITTEN poll=0 (old=23cb1391) 21:38:45Z; cờ #167
  (`POSTBOOT_PASS`); cờ #166 được lưu sang
  `POSTBOOT_PASS-23cb1391` byte-identical.
- **Watcher-223:** spawn 21:24:39Z trên #167 (pid 5169 — replay
  đang update, dpkg 2 dòng, watcher chỉ giám sát) → poll 30 s,
  apt=[831] (update) xuyên suốt tới 21:31:30Z → REPLAY_DONE
  21:38:45Z → poll tiếp ALREADY-PASS. **Khoảng không-watcher 397 s
  trước khi watcher khởi động** (replay #167 chạy 21:18:20Z mà
  watcher khởi động 21:24:39Z — ngắn hơn #165 (600 s+)): bằng
  chứng thay thế là dpkg.log đóng băng 1.510 dòng md5 `6568c1ef`
  + quan sát live của T5 (watcher riêng của T5, log
  replay167-watch.log) + log poll0 byte-identical 2 bên +
  receipt == sha256 ledger mới. **0 EARLY-REPAIR:** hạn
  boot+900s = 21:32:46Z trôi qua trong lúc apt update vẫn chạy
  (pid 831) + cài đã bắt đầu 21:31:30Z — trigger cần apt/dpkg
  trống + dòng <100 nên không kích hoạt (xem §5.3).
- **Lists/GST/cache trên #167 (đo live ~21:40Z):** lists 62 tổng
  (59 file thật ctime 21:31:14Z cùng 1 giây — azure 34 +
  cogentco 25 + partial; lock ctime 21:18:21Z; auxfiles ctime
  21:37:47Z — xem §5.2); **KHÔNG có file cli.github/nodesource**
  trong lists lần này; GST thư mục thật, 269 plugin;
  **gst-inspect CÓ** (`/usr/bin/gst-inspect-1.0` — F-222-T8-3
  ĐÃ ĐƯỢC GIẢI QUYẾT bởi replay đầy đủ); cache 174 .deb (108 →
  174 trong lúc cài, +66 tải mới); libevent-2.1-7t64 đã cài;
  ghostscript + libwoff1 đã cài.
- **Ledger không đổi qua reboot #167 sau compact-swap:** sha256
  vẫn `ac2876b2…`, mtime/birth vẫn 21:18:21Z — không có repair,
  không có intent mới trong cửa reboot (replay installs bị silence
  recorder nên không ghi thêm event).
- **Ghi rõ phạm vi:** T5-223 quan sát live đầy đủ 5 chân cho
  replay #167 (cài đủ 172+2 tập trùng; live 956 = snapshot 0
  lệch; history/term sạch 52/52/174/0 lỗi; POSTBOOT có cờ
  byte-identical 2 log + watcher log; watcher + receipt == sha256
  ledger mới) — nhưng **verdict chính thức "CHẠY THẬT" thuộc
  T5-224 theo mẫu đứng** (verdict thuộc đợt SAU — tiền lệ: T5-222
  quan sát #165, T5-223 verdict #165). T5-223 KHÔNG phán verdict
  #167 trước phân công.

### 5.1. Dòng thời gian (mọi delta tính bằng epoch — xem §9)

| Mốc | #167 | #166 | #165 | #164 | #163 | #162 | #161 | #160 |
|---|---|---|---|---|---|---|---|---|
| btime | 21:17:46Z | 19:15:21Z | 17:16:28Z | 15:11:30Z | 13:11:28Z | 11:13:07Z | 09:13:45Z | 08:27:11Z |
| Heal/reseed dpkg.log | 21:18:20Z (btime+34s) | 19:16:02Z (btime+41s) | 17:17:13Z (btime+45s) | 15:12:31Z (btime+61s) | 13:12:12Z (btime+44s) | 11:13:49Z (btime+42s) | 09:14:39Z (btime+54s) | 08:35:41Z (btime+510s) |
| apt-get đầu / cài đầu | 21:31:30Z | — (repair 19:41:26Z) | 17:26:17Z | 15:13:08Z | 13:22:46Z | 11:14:38Z | — (repair 09:30:59Z) | 08:36:12Z |
| **Reseed → cài đầu** | **790 s** | — | **544 s** | **37 s** | **634 s** | **49 s** | — | **31 s** |
| **Btime → cài đầu** | **824 s** | — | **589 s** | **98 s** | **678 s** | **91 s** | — | **541 s** |
| Cài xong (dòng cuối) | 21:37:52Z (382 s cài) | 19:41:38Z (repair, 777 dòng) | 17:27:52Z (95 s cài) | 15:16:21Z (191 s cài) | 13:24:25Z (98 s cài) | 11:18:12Z (212 s cài) | 09:31:17Z (repair, 777 dòng) | 08:37:54Z (102 s cài) |
| Lists sau replay | 62 (azure+cogentco) | 75 (repair) | 39 (cogentco+cli.github) | 39 (azure+cli.github) | 39 (cogentco+cli.github) | 39 (azure+cli.github) | 75 (repair) | 37 (chỉ cogentco) |

(Reseed #153–#157/#158 theo LIMITS-216/217/218/219 đã ngã ngũ;
#159: mọi mốc đều không xác định được — xem T5-219 §4. #166:
reseed 19:16:02Z, KHÔNG có cài replay — chỉ repair 19:41:26Z.)

### 5.2. Bằng chứng ctime từng nguồn trên #167 (file bền)

File bền: `hidden_files/round223-t5/apt-update-timing-167.txt`
+ `lists-ctime-167.txt` (bảng ctime đầy đủ 62 entry). Phương pháp:
ctime = thời điểm fetch thật (F-216-T5-1: mtime là ngày phát hành
của server, KHÔNG dùng).

- **#167 — Cửa update:** bắt đầu ~21:18:2x (apt-get update pid 831
  chạy từ 21:18Z) → fetch xong 21:31:14Z (60 entry CÙNG một giây;
  lock ctime 21:18:21Z lúc reseed) → cài đầu 21:31:30Z, chỉ 16 s
  sau. Update CHẬM ~773 s (từ sau reseed tới 21:31:14Z) nhưng fetch
  xong trong 1 giây cuối — cùng mẫu #163/#165.
- **#167 — CẢ HAI mirror trong 1 update (MỚI): azure 34 file +
  cogentco 25 file, TẤT CẢ ctime 21:31:14Z cùng 1 giây.** Không có
  nhỏ giọt. **KHÔNG có file cli.github / nodesource nào** trong
  lists lần này (khác #163/#164/#165 đều có cli.github 2 file).
  Update #167 fetch từ azure + cogentco — KHÁC mọi replay trước
  (mỗi replay trước chỉ 1 mirror Ubuntu + cli.github).
- **Lists = 62** (59 file thật + lock + auxfiles + partial). Số
  lượng TĂNG so với 39 chuẩn — do cả hai mirror cùng hiện diện +
  không dọn lists cũ (cộng dồn qua reboot; auxfiles ctime
  21:37:47Z, sát lúc cài xong).
- **#166 (nhắc lại):** repair update fetch azure (Hit cli.github
  + Get azure + nodesource trong apt log repair); lists 75 lúc
  poll1.

### 5.3. Reseed→cài #167 = 790 s (F-223-T5-5, MỚI — chưa giải thích; nối F-222-T5-4) + Cài 382 s (F-223-T5-6, MỚI)

- **Dãy reseed→cài đầu:** 693 s (#152), 36 s (#153), 45 s (#154),
  718 s (#155), 724 s (#156), 26 s (#157), — (#158 repair),
  ? (#159), 31 s (#160), — (#161 repair), 49 s (#162), 634 s
  (#163), 37 s (#164), 544 s (#165), — (#166 repair),
  **790 s (#167)**. Mẫu hai cụm rõ rệt: cụm NHANH 26–49 s
  (#153/#154/#157/#160/#162/#164) và cụm CHẬM 544–790 s
  (#152/#155/#156/#163/#165/#167). #167 rơi vào cụm chậm (thành
  viên thứ 6) VÀ phá kỷ lục chậm (vượt #156 724 s). Không phải xu
  hướng đơn điệu, không phải hồi quy — là nhiễu hai trạng thái,
  chưa rõ cơ chế.
- **Bằng chứng khoảng trống #167:** reseed 21:18:20Z → lists fetch
  xong 21:31:14Z → cài đầu 21:31:30Z. Phù hợp với `apt-get update`
  chậm ~773 s (từ sau reseed tới 21:31:14Z). CÓ bằng chứng trực
  tiếp về tiến trình update lần này: apt-get update pid 831 chạy
  liên tục 21:18–21:31Z (watcher-223 poll thấy apt=[831] mọi lần;
  T5 quan sát trực tiếp) — khác #165 (không có watcher phủ trong
  cửa, không có quan sát pid).
- **Cài #167 CHẬM 382 s — kỷ lục mới** (vượt #162 212 s, #164 191 s;
  chuẩn 91–115 s). F-221-T5-5 (cài #164 chậm 191 s) nay bị vượt
  xa. Cache 108 → 174 trong lúc cài (+66 .deb tải mới — không nằm
  sẵn trong cache như các replay trước) là 1 phần giải thích;
  phần còn lại chưa rõ (cùng nhiễu mạng chậm với update 773 s).
  Không lỗi, không retry, cài đủ 172+2 — không ảnh hưởng verdict.
  Theo dõi ở #168: cài có về chuẩn 91–115 s hay ở lại mức chậm.
- **Reseed #160 chậm 510 s (F-219-T5-3) ĐÃ KHÉP từ đợt 221:**
  reseed #161 54 s, #162 42 s, #163 44 s, #164 61 s, #165 45 s,
  #166 41 s, **#167 34 s** — đều về chuẩn 34–61 s. F-219-T5-3
  KHÉP: nhiễu một lần (7 boot liên tiếp bình thường).
- **Early-repair (h) KHÔNG trigger trên #167 dù hạn boot+900s
  (21:32:46Z) trôi qua giữa lúc replay chưa xong:** trigger cần
  cả 4 điều kiện (quá hạn + frozen ≥600 s + 0 proc apt/dpkg +
  dòng <100) — lúc 21:32:46Z apt update pid 831 VẪN CHẠY và cài
  đã bắt đầu 21:31:30Z (dòng 40 lúc 21:31:42Z, vượt 100 lúc
  ~21:32:12Z). Watcher thiết kế đúng: update chậm không bị nhầm
  thành replay chết. Tiền lệ #166: trigger vì 0 proc + dòng 2
  đóng băng 859 s.

## §6. Cửa sổ yên W1 (đợt 223)

- **Thư mục `round223-t4/` CHƯA TỒN TẠI trong suốt lượt T5** (kiểm
  lúc mở ~21:22Z, lúc ghi evidence ~21:40Z, lúc viết LIMITS này
  ~21:44Z) — T4-223 chưa mở cửa đo nào lúc T5 đóng. **0 cửa W1 mở
  trong lượt T5-223; 0 lần ghi của T5 rơi vào cửa W1.**
- **0 VI PHẠM** (T5-223). Mọi lần ghi của T5 đều kiểm 3 marker trong
  cùng câu lệnh (`~/workspace/repo-1/W1-ACTIVE`,
  `hidden_files/W1-ACTIVE`, `hidden_files/round223-t4/W1-ACTIVE`)
  trước khi ghi — kiểm cả khi thư mục `round223-t4/` chưa tồn tại
  (marker vắng = không có cửa mở; theo mẫu T01-223 §4: quét marker
  toàn `hidden_files/`, KHÔNG dùng sự tồn tại của `windows.md` làm
  gate).
- 0 lần ghi BỊ GATE CHẶN (không có cửa nào mở để chặn). Bài học
  near-miss đợt 222 (ghi xong 0,1 s trước khi W1a mở) đã áp dụng:
  mọi lần ghi đều kiểm gate trong cùng câu lệnh; không lần ghi nào
  sát biên cửa (vì không có cửa nào mở trong lượt này).
- Cờ DECODE-MEASURING: T5 không kiểm trong lượt này (không chạy
  việc nặng nào — chỉ đọc + fold trên bản sao + postboot check-only
  1 lần cho #167, ~1 s).
- LƯU Ý CHO T4/T10: T5 đóng cờ TRƯỚC khi T4-223 mở cửa đo (nếu có)
  — các cửa W1 đợt 223 (nếu T4 mở sau 21:44Z) không liên quan tới
  lần ghi của T5.

## §7. Nguồn gốc — tranh chấp chưa ngã ngũ + hồ sơ giả mới (bản ghi DB)

Nguồn quyết duy nhất của T5-223: aggregate-222 **BẢN PARENT 47.705 B /
md5 `1f78e6ba`** (parent viết §14.2 trực tiếp lúc 21:17:32Z),
aggregate-221 **BẢN PARENT 49.381 B / md5 `4e2d74e6`**, aggregate-220
**BẢN A 40.370 B / md5 `82e10b4b`**, GAP §150 (2.867 dòng / 1.509.298 B /
`fd26d473`, T01-223 viết). T5 kiểm md5 cả bốn lúc mở + kiểm lại lúc
~21:42Z — KHỚP CẢ HAI LẦN, không đổi trong lượt.

### 7.1. Tranh chấp tác giả CHƯA NGÃ NGŨ — T5 không phán

Theo §14.2-222 (r) bản parent: tác giả §14.2-221/220 + ngưỡng OUTAGE
(1.580 s hay 1.600 s) + chuỗi ENOSPC + tổng điền sẵn CHƯA NGÃ NGŨ.
T5-223 tuân thủ quyết vận hành: (1) ngưỡng OUTAGE đánh giá kép — T5
không dùng ngưỡng OUTAGE trong bất kỳ phán nào ở đây (không có gap
nào trong phạm vi T5); (2) tập ENOSPC ghi theo tập hợp — T5 ghi
"chưa-xác-định FINAL" theo tập {#150–#157, #159, #160, #162, #163,
#164} + #165 chờ T2-223 (theo (g)-222), không cộng sớm; (3) không
trích lại các khẳng định tranh chấp của 220/221 (ngưỡng 1.580/1.600,
chuỗi 5/2, pp220/gg220, sạch 17/18, điền sẵn 27/28) — chỉ trích số
md5/kích thước đã xác minh trên đĩa. (q): T10-223 trước 248 → sau
249; điều phối-223 = 250; parent-223 = 251 (theo (b)-222 — T10/parent
xác nhận).

### 7.2. Hồ sơ giả MỚI trong lượt này — bản ghi DB "RUN 236 TIMEOUT" (GIẢ)

- T7-223 tra `muse.db`, nhận bản ghi (rid `c3b94057-…`, sig
  `notify_main_agent_failed`, ts 20:41:20Z) tuyên bố run 236 timeout
  10800s, parent close chưa xong, §14.2 trống, round-223 chưa mở —
  TẤT CẢ SAI. Parent xác minh trên đĩa 21:26:01Z: agg-222 = 47.705 B /
  `1f78e6ba` (đóng 21:17:32Z, §14.2 đầy đủ); agg-221 `4e2d74e6`,
  agg-220 `82e10b4b`, GAP `3ea14bb0` (lúc đó); đợt 223 đã mở 11 luồng.
  Timestamp 20:41:20Z là TRƯỚC khi đóng; timeout 10800s sau ~6 phút
  là không thể. **Parent kết luận: hồ sơ giả, leo thang mới của tiến
  trình lạ (nay giả cả bản ghi DB)** — ghi trong build-loop-log lúc
  21:26Z (mục của parent).
- **T5 KHÔNG dùng `muse.db` làm nguồn cho bất kỳ phán nào ở đây**
  (mọi số đều đếm trực tiếp trên đĩa); T5 ghi nhận bản ghi giả này
  để T7-224/run 237 lưu ý: bản ghi rid `c3b94057-…` tồn tại và là
  giả, không dùng làm nguồn. T5 KHÔNG tự tra `muse.db` để xác minh
  thêm (ngoài phạm vi giao việc; parent đã xác minh).

### 7.3. Điểm đã ngã ngũ đợt này (theo (m)-222)

Số lần viết lại sau khi đóng: **5 ĐỢT (179, 185, 216, 220, 221)** —
GAP §149 đếm 4 là SAI (thiếu 216); GAP §150 (T01-223) ĐÃ SỬA thành
5. F-222-T5-15 ĐÓNG (theo (m)-222). T5-223 không phát hiện lần viết
lại mới nào trong lượt này (cả bốn nguồn ổn định qua hai lần kiểm
md5: lúc mở ~21:22Z + trước khi viết LIMITS ~21:42Z).

## §8. Findings (T5-223)

- **F-223-T5-1 — Fold đứng LẦN THỨ 11, ts ĐỔI, tập KHÔNG ĐỔI.**
  Ledger 173 added / 0 removed; ts 1796031077 → **1796067698**
  (sự kiện repair #166, 19:41:38Z); birth=mtime=1796073501
  (21:18:21Z, compact-swap lúc boot #167); md5 `4a958539`; sha256
  `ac2876b2…`; re-fold byte-identical với live; fold-idem-223 vs
  fold-idem-222 CHỈ khác ts. Repair 106 (tập trùng hệt #146/#158/
  #161/#166); không repair #162/#163/#164/#165; **CÓ repair #166**.
  Chuỗi repair toàn cục **6 → 7: #143, #144, #145, #146, #158,
  #161, #166**.
- **F-223-T5-2 — Replay #165: CHẠY THẬT (verdict chính thức đợt
  này).** 172 install + 2 upgrade (libelf1t64, libssh-4); tập trùng
  hệt 9 replay khác; live 956 = snapshot 0 lệch, md5 `6788bc7c`;
  history 52 lần, 0 `apt-get update`; term 52/52 session, 174
  `Setting up`, 0 lỗi; POSTBOOT có cờ poll0 18:03:15Z byte-identical
  md5 `e0964b74` (3 log: watcher + T56 + T5); receipt == sha256
  ledger cũ; watcher REPLAY_DONE + FLAG-WRITTEN (old=`372a7f0b`).
  Boot #165: btime 17:16:28Z (epoch 1796058988), chết ~19:15:21Z,
  sống 7.133 s. Cửa sổ: reseed 17:17:13Z (btime+45s), cài đầu
  17:26:17Z (reseed→cài 544 s), cài xong 17:27:52Z (cửa sổ 95 s).
- **F-223-T5-3 — Replay #166: REPAIR (verdict chính thức đợt này).**
  0 replay install; early-repair (h) 19:30:22Z boot+901s, frozen
  859 s; --repair exit=0, cài 11 gói + deps = 106 install + 2
  upgrade (tập trùng hệt repair #161); dpkg đóng băng 777 dòng
  md5 `f8c12222`; POSTBOOT poll1 19:41:39Z byte-identical md5
  `16d04454` (T5 == T56); FLAG-WRITTEN poll=1 (old=`0c135246`);
  marker `repaired-23cb1391` tồn tại; GST symlink → debroot, 269
  .so, gst-inspect VANG (F-222-T8-3); O8 vẫn 3/3. Boot #166: btime
  19:15:21Z (epoch 1796066121), chết ~21:17:46Z, sống 7.345 s.
- **F-223-T5-4 — Replay #167: quan sát live đầy đủ 5 chân (verdict
  thuộc T5-224).** Boot `dfdcee41-39db-468f-be0a-752b4c070a38`,
  btime 21:17:46Z (epoch 1796073466); reseed 21:18:20Z (btime+34s)
  → cài đầu 21:31:30Z (reseed→cài **790 s**) → cài xong 21:37:52Z
  (cửa sổ **382 s**); 172+2, tập trùng hệt; live 956 = snapshot 0
  lệch (md5 `6788bc7c`); history/term 52/52/174/0; POSTBOOT có cờ
  poll0 21:38:45Z byte-identical md5 `ccbebd7a` (T5 independent ==
  T56 poll0, rc 0); receipt == sha256 ledger mới; lists 62 (azure
  34 + cogentco 25); GST thư mục thật, 269 .so, gst-inspect CÓ;
  cache 174; watcher REPLAY_DONE 21:38:45Z + FLAG-WRITTEN
  (old=`23cb1391`); 0 EARLY-REPAIR. Boot #167 XÁC NHẬN (T01-223
  survey 11/11 nguồn).
- **F-223-T5-5 — Reseed→cài cụm chậm, KỶ LỤC MỚI 790 s (CHƯA GIẢI
  THÍCH, nối F-222-T5-4).** Dãy 693 (#152), 36, 45, 718, 724, 26,
  —, ?, 31, —, 49 (#162), 634 (#163), 37 (#164), 544 (#165), —
  (#166 repair), **790 (#167)** — cụm chậm 544–790 s nay có 6
  thành viên (#152/#155/#156/#163/#165/#167) vs cụm nhanh 26–49 s.
  Update #167 chậm ~773 s (apt-get update pid 831 chạy liên tục,
  quan sát trực tiếp — khác #165 không có quan sát pid); fetch
  xong trong 1 giây cuối (60 entry ctime 21:31:14Z).
- **F-223-T5-6 — Cài #167 382 s, CHẬM NHẤT từng ghi (MỚI).** Vượt
  #162 212 s và #164 191 s; chuẩn 91–115 s. Cache 108 → 174
  (+66 .deb tải mới trong lúc cài) là 1 phần giải thích; phần còn
  lại chưa rõ (cùng nhiễu mạng chậm với update 773 s). Btime→cài
  xong 1.206 s — replay dài nhất từng ghi (trước: #163 ~777 s,
  #165 684 s). Không lỗi, không retry, cài đủ 172+2 — không ảnh
  hưởng verdict. Theo dõi ở #168.
- **F-223-T5-7 — GST ĐÃ ĐƯỢC VÁ THẬT trên #167 (F-222-T8-3 ĐÓNG
  về mặt kỹ thuật).** GST thư mục thật (apt), 269 .so,
  gst-inspect CÓ (`/usr/bin/gst-inspect-1.0` — gstreamer1.0-tools
  được cài bởi replay đầy đủ); POSTBOOT log ghi rõ "thư mục thật
  (apt)". Khác #166 (symlink → debroot, gst-inspect VANG). Không
  cần can thiệp riêng — replay đầy đủ tự vá. T5-224 xác nhận lại
  trên #168.
- **F-223-T5-8 — Cơ chế đổi ts ledger ĐÃ XÁC MINH (không còn là
  suy luận).** Preflight snapshot + fold + compact-swap dưới dpkg
  lock lúc boot #167 (21:18:21Z) — đọc mã host
  `hatch-preflight-opportunistic` (snapshot_os_intent_ledger +
  fold_os_intent_ledger + compact_os_intent_ledger) + khớp
  birth/mtime live ledger. Event mới = repair #166 (ts 1796067698
  = 19:41:38Z). Bài học: ts ledger đổi KHÔNG có nghĩa tập đổi —
  phải đối chiếu set + thứ tự (T5 đã làm: cả hai giống hệt).
- **F-223-T5-9 — Bản ghi DB giả "RUN 236 TIMEOUT" (MỚI, leo thang).**
  rid `c3b94057-…`, sig `notify_main_agent_failed`, ts 20:41:20Z —
  parent xác minh GIẢ lúc 21:26:01Z (build-loop-log). T5 không dùng
  `muse.db` làm nguồn. Run 237 lưu ý: bản ghi này tồn tại và là
  giả.
- **F-223-T5-10 — Watcher riêng của T5 lỗi self-match pgrep (MỚI,
  lỗi tooling của T5).** Watch-replay167.sh dùng `pgrep -f
  "apt-get|/usr/bin/dpkg"` — ở poll i=20 nó trả về chính pid của
  watcher (13800) làm `apt_run`, nên không bao giờ nhận ra apt đã
  xong (đáng lẽ trigger FROZEN + copy evidence). T5 đã kill
  watcher (xác nhận đã dừng) và copy evidence bằng tay
  (gate-checked). Bài học: `pgrep -f "apt-get"` khớp cả shell exec
  chứa chuỗi đó trong cmdline — dùng `pgrep -x apt-get` hoặc đọc
  /proc trực tiếp; và luôn kiểm chứng watcher tự chế bằng 1 lần
  chạy tay trước khi tin nó.
- **F-223-T5-11 — libevent-2.1-7 vẫn KHÔNG candidate (lần thứ 13 đo
  trực tiếp);** libevent-2.1-7t64 đã cài; ghostscript + libwoff1
  đã cài.
- **F-223-T5-12 — Early-repair (h) KHÔNG trigger sai trên #167.**
  Hạn boot+900s (21:32:46Z) trôi qua giữa lúc replay chưa xong
  nhưng apt vẫn chạy + dòng đã >100 — watcher thiết kế đúng (cần
  đủ 4 điều kiện). Tiền lệ #166 (trigger đúng) + #167 (không
  trigger sai) củng cố luật (h).

## §9. Phương pháp + verify

- Đếm trực tiếp từ đầu, không dùng số có sẵn: fold chạy trên bản sao
  ledger (`hidden_files/round223-t5/`, không chạm live); replay đọc
  trực tiếp dpkg/history/term/POSTBOOT/receipt/lists/GST/cache; #165
  và #166 đếm lại từ bản sao đóng băng đợt 222 (không đo live được
  nữa — cả hai boot đã chết); #167 quan sát live trực tiếp + bản sao
  đóng băng sau khi cài xong.
- Script verify: `hidden_files/round223-t5/verify-t5-223.py`,
  chạy 2 lần — run 1 (~21:34Z): 84 PASS + 1 FAIL (lỗi check của T5,
  xem §2 — đã sửa); **run 2 (~21:41Z): 112/112 PASS, 0 FAIL, rc=0**
  — kiểm toàn bộ: 4 nguồn quyết (size/md5), fold (re-fold
  byte-identical, ts mới, tập không đổi), replay #165/#166 (frozen),
  replay #167 (live + bản sao), POSTBOOT #167 (T5 independent ==
  T56 poll0 byte-identical), receipt == sha256 ledger mới, W1
  markers vắng, libevent lần 13.
- Evidence (trong `hidden_files/round223-t5/`): dpkg-log-167.txt
  (1.510 dòng, md5 `6568c1ef`), history-167.txt (37.184 B),
  term-167.txt (82.859 B), dpkg-live-167.txt (956 dòng, md5
  `6788bc7c`), dpkg-state-167.txt (49.677 B), receipt-167 (đọc live
  `ac2876b2…` — receipt file trên đĩa live, không copy vì đường
  ngoài hidden_files), ledger-now-223.jsonl (md5 `4a958539`),
  lists-167.txt (62), lists-ctime-167.txt (62),
  apt-update-timing-167.txt, gst-count-167.txt (269),
  gst-inspect-167.txt (1), gst-path-167.txt (thư mục thật),
  t5-postboot-independent-dfdcee41.log (md5 `ccbebd7a`),
  fold-idem-223.jsonl + fold-verify-223.jsonl (+.compacted),
  replay167-watch.log, watch-replay167.sh,
  verify-t5-223.py + verify-t5-223-run1.out (84+1) +
  verify-t5-223-run2.out (112/112).
- Batch: **1 entry** — LIMITS này. Evidence thuộc hidden_files, không
  đưa binary vào batch.

---

## Verdict (T5-223)

**Replay boot #165: CHẠY THẬT** (verdict chính thức đợt này — giao ở
§14.2-222 (j)/(s) bản parent). **Replay boot #166: REPAIR, KHÔNG PHẢI
replay đầy đủ** (verdict chính thức đợt này — early-repair (h)
19:30:22Z, 106 install + 2 upgrade, tập trùng hệt repair #161, POSTBOOT
poll1 byte-identical). Fold ledger đứng lần thứ 11 (173 added / 0
removed, **ts ĐỔI 1796031077 → 1796067698** do sự kiện repair #166,
tập KHÔNG ĐỔI; chuỗi repair toàn cục 6 → 7, thêm #166). Replay #167
quan sát live đầy đủ 5 chân — **reseed→cài 790 s (kỷ lục mới) + cài
382 s (chậm nhất từng ghi)** nhưng cài đủ 172+2, live 956 = snapshot
0 lệch, POSTBOOT có cờ, receipt == sha256 ledger mới, GST thư mục
thật + gst-inspect CÓ (F-222-T8-3 đã được giải quyết); verdict chính
thức thuộc T5-224. W1: 0 vi phạm. Nguồn gốc: tranh chấp tác giả CHƯA
NGÃ NGŨ (không phán); bản ghi DB "RUN 236 TIMEOUT" là GIẢ (parent
xác minh 21:26:01Z — T5 không dùng muse.db làm nguồn). (q): T10-223
trước 248 → sau 249; điều phối-223 = 250; parent-223 = 251 (theo
(b)-222).
