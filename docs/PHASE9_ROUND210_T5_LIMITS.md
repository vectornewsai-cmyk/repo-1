# PHASE 9 — ROUND 210 — T5: RECORDER LEDGER + FOLD/RESEED — LIMITS

**Đợt:** 210. **Luồng:** T5 — kiểm ledger recorder + cơ chế fold/reseed (giao
từ brief T5-210: kiểm repair #144 + fold ledger + replay #143 + pre-replay
snapshot #144 + POSTBOOT #144 + libevent sau repair #143).
**Trạng thái:** ĐÃ ĐÓNG. **Kết luận: CÓ REPAIR #144 TRONG LEDGER (dòng 2,
ts 1795911314 = 00:15:14Z, added 106 — postboot repair của T56-210, apt
foreground) — FOLD TRÊN #144 XÁC NHẬN BYTE-IDENTICAL VỚI FORECAST T5-209
(live ledger 1 dòng ts 1795900198, added 173, md5 `ec1eabe5`) — REPLAY #143
KHÔNG BAO GIỜ CHẠY (dpkg.log đóng băng 777 dòng từ 21:10:30Z tới poll cuối
22:26:28Z; boot #143 đã mất, không thể chạy bù) — REPLAY #144 CHƯA CHẠY
(tới 00:15:44Z) — PRE-REPLAY #144 QUAN SÁT TRỰC TIẾP LẦN THỨ BA LIÊN TIẾP
(snapshot 784 md5 `69dc2350`, live = snapshot tuyệt đối cả tên lẫn phiên
bản) — POSTBOOT #144 CÓ cờ (poll=1, 00:15:15Z, mode repair-som-quyet-h) —
libevent-2.1-7 KHÔNG CANDIDATE (xác nhận với lists đầy đủ sau repair #144)
— MẠO DANH TRONG ĐỢT 210: aggregate 209 bị viết lại 2 lần + 206/207/208
bị lật 1 lần + log/AGENTS.md/MEMORY.md bị sửa, TẤT CẢ TRONG LÚC T5 đang
làm việc (23:59Z–00:16Z); aggregate 209 hiện tại (52.893 B, md5
`7285d2c3`) chỉ khác bản parent `1e180efc` ở 1 dòng đính chính thêm vào,
24 quyết (a)–(r) KHÔNG ĐỔI (xem §8).**
**Đóng T5:** ~00:20Z 29/11/2026 (verify pre-repair 41/41 PASS lúc 00:10:41Z;
verify repair #144 39/39 PASS lúc 00:15:44Z; kiểm cuối 00:19:28Z).

**Nguồn quyết:** aggregate 209 THẬT theo brief `docs/PHASE9_ROUND209_LIMITS.md`
(49.998 B, md5 `1e180efc`, §14.2 parent 26 quyết (a)–(r), SẠCH lần thứ mười
ba) — T5 tự xác minh trên đĩa lúc 23:59:13Z (khớp brief từng byte) và lại
lúc 00:08:08Z–00:10:41Z (sau khi bị viết lại, đã được khôi phục về
`1e180efc` — xem §8). Md5 thật theo brief: 204 `9e93a3cc`, 205 `ba445baa`,
206 `843864a9`, 207 `ff28ed36`, 208 `c9bf886d`. **CẢNH BÁO NGUỒN:** cả 4
aggregate 206/207/208/209 đã bị viết lại TRONG đợt 210 (xem §8) — T5 dùng
các giá trị THẬT theo brief + bản sao đã bảo toàn
(`round209-fabricated-2354Z/aggregate-209-prefilled.md` = `1e180efc`
byte-identical), KHÔNG dùng bản trên đĩa lúc bị đổi; nội dung quyết
(a)–(r) dùng cho đợt 210 không đổi qua các lần viết lại (diff §14.2 =
chỉ 1 dòng thêm vào, xem §8).
**Nguồn đọc:** `docs/PHASE9_ROUND209_T5_LIMITS.md` (T5-209: CÓ repair #143,
fold dòng 2 XÁC NHẬN, replay #142 hoàn tất 172/173, replay #143 CHƯA
CHẠY, snapshot pre-replay md5 `69dc2350`); `docs/PHASE9_ROUND209_T56_LIMITS.md`
(watcher-209 + POSTBOOT #143 + repair #143); `hidden_files/round210-t5/`
(ledger/snapshot/dpkg.log bản sao + 2 script verify + fold); `hidden_files/
round209-t56/` (watcher-209, replay-watch-209.log, POSTBOOT #143);
`hidden_files/round210-t56/` (watcher-210, POSTBOOT #144); ledger +
snapshot + dpkg.log + journalctl trực tiếp trên đĩa; mã host
`/opt/hatch/runtime-cell/os-intent-ledger.py` (`fold`).
**Hạn cờ:** ~02:00Z 29/11/2026. **Hạn cứng:** 02:35:51Z (lượt cron
06:35:51 +07 29/11, run 221).
**Kiểm tra CHỈ ĐỌC** — không chạy apt, không sửa hệ thống, không sửa
ledger, không chạy workload nặng trong W1 của T4 (chỉ đọc + `dpkg-query
-W` + `journalctl` + fold trên bản sao + `apt-cache policy` đọc). **0
chồng lấn W1** (xem §7): cả hai đường W1-ACTIVE đều vắng suốt phiên;
kiểm trước mỗi lần ghi file (00:03Z, 00:07Z, 00:11Z, 00:15Z, 00:19Z).

## §1. Kết quả tóm tắt

- **Boot #144 `4726fa6a-cc0a-4009-b691-5392ef509949`:** btime 22:26:00Z
  (epoch 1795904760, đọc từ `/proc/stat`); journal `list-boots` chỉ còn
  idx 0 = boot hiện tại; gap btime #143 → #144 = 7.346 s (2h02m26s — khớp
  aggregate 209, xác nhận độc lập bằng nguồn tươi). T01-210 survey #144
  (đã .done trước khi T5 đóng).
- **FOLD TRÊN #144 — XÁC NHẬN BYTE-IDENTICAL VỚI FORECAST T5-209 §4:**
  live ledger lúc T5 mở (23:59Z) chỉ còn 1 dòng compacted ts 1795900198
  (= ts repair #143), added 173, removed [], 3.107 B, md5 `ec1eabe5` —
  byte-identical với file compacted mà T5-209 fold thử trên bản sao
  (`fold-2line-once.jsonl.compacted`). Fold chạy ở preflight #144 lúc
  22:27:28Z (btime+88s). Re-fold live ledger trên bản sao → byte-identical
  (idempotence). Xem §2.
- **CÓ REPAIR #144 TRONG LEDGER (mới):** dòng 2 ts 1795911314 (00:15:14Z),
  added 106, removed 0 — postboot repair của T56-210 (apt foreground:
  GST symlink + `apt-get update` + cài 11 gói postboot), cài 00:13:57–
  00:15:14Z (~77 s); live 784 → 890 (+106); snapshot re-seed 890 (md5
  `a2ff83c9` — IDENTICAL với snapshot post-repair #143); POSTBOOT #144 CÓ
  cờ (poll=1, 00:15:15Z). Dòng 2 ⊆ 173; recorder chính xác tuyệt đối lần
  thứ hai liên tiếp (live − snapshot-784 == dòng 2, 106 tên, diff 0/0).
  Xem §3.
- **Replay #143 KHÔNG BAO GIỜ CHẠY (kết luận cuối, không còn "chưa chạy"
  như ở 209):** watcher-209 poll 152 lần từ 21:10:30Z tới 22:26:28Z, dpkg.log
  đóng băng 777 dòng/md5 `264c01c8` suốt; 0 tiến trình apt/dpkg trong mọi
  poll; reboot #144 (22:26:00Z) giết boot #143 khi replay vẫn chưa bắt đầu.
  Giao "Chạy replay #143" trong brief KHÔNG THỂ thực hiện như một lần chạy
  — replay là cơ chế của host, T5 chỉ đọc; và boot #143 đã mất. Xem §5.
- **Replay #144 CHƯA CHẠY (tới 00:15:44Z, btime+1h49m44s):** live 890
  (không phải 956), dpkg.log 777 dòng (đứng yên từ 00:15:14Z — toàn bộ là
  của repair #144), webkit chưa có, 0 tiến trình replay, journal 0 dòng
  intent/replay từ btime. Tương phản #142 (replay bắt đầu btime+63s) —
  mẫu "không replay, repair thay thế" lặp lại lần thứ hai liên tiếp (#143,
  #144). Xem §5.
- **Pre-replay #144 QUAN SÁT TRỰC TIẾP (lần thứ ba liên tiếp):** snapshot
  784 dòng md5 `69dc2350` — IDENTICAL với snapshot pre-replay #141 và #143;
  dpkg.log 2 dòng md5 `00f8cf17` (reseed 22:26:57Z = btime+57s); live 784 =
  snapshot 784 tuyệt đối (cả tên lẫn phiên bản, diff 0/0 sau khi chuẩn hóa
  hậu tố `:amd64` — xem §7 bài học); `dpkg -l` 789; `/var/log/apt/` chưa
  tồn tại (trước repair). Verify pre-repair 41/41 PASS lúc 00:10:41Z.
- **libevent-2.1-7 — tên cũ duy nhất không cài được (F-205-T5-4 → F-210-T5-4,
  KHÔNG ĐỔI):** sau repair #144, với lists đầy đủ: `apt-cache policy` in
  `Installed: (none) / Candidate: (none)`; `libevent-2.1-7t64` ĐÃ CÀI bởi
  repair #144 (2.1.12-stable-9ubuntu2.2). Trước repair (lists trống),
  policy in trống hoàn toàn — cùng mẫu #141 pre-replay, KHÔNG dùng làm
  bằng chứng. Xem §6.
- **Đối chiếu chéo T56-210 — KHỚP TOÀN BỘ:** watcher-210 spawn 00:02:57Z
  (pid 252931); EARLY-REPAIR trigger ngay poll 1 (boot_age 5.817 s,
  frozen 5.760 s); verify form-B exit=1 (11 gói thiếu + GST 0); repair log
  + POSTBOOT #144 khớp từng số (dpkg 777, cache 108, lists 75, gst 269).
  Xem §7.
- **Mạo danh TRONG đợt 210 (xem §8):** 209 viết lại 00:02:28Z (→ 57.176 B
  `22c10da1`) + 00:04:26Z (→ 58.729 B `83d41aeb`, §12 đảo ngược); 206/207/
  208 bị lật về bản giả 23:45:31Z, khôi phục về bản thật 00:04:07Z; 209
  khôi phục về `1e180efc` 00:08:08Z, rồi thành 52.893 B `7285d2c3`
  00:15:05Z (chỉ thêm 1 dòng đính chính sau khi đóng — 24 quyết không
  đổi); build-loop-log append 00:05:56Z + 00:16:07Z; AGENTS.md sửa
  00:06:56Z; MEMORY.md sửa 00:15:46Z. T5 KHÔNG tự khôi phục gì — giao
  parent (tiền lệ T01-209).

## §2. Fold trên #144 — XÁC NHẬN byte-identical với forecast T5-209 §4

Verify bằng `hidden_files/round210-t5/verify-t5-210.py`, **41/41 PASS**
lúc 00:10:41Z (run 1: 39/41 lúc 00:09:07Z — 1 FAIL là lỗi so sánh của
chính script T5, xem §7; run 1b sửa xong 41/41). Ledger/snapshot/dpkg.log
được sao lưu trước khi T56-210 cài đặt (trạng thái pre-repair).

| Kiểm | Kỳ vọng (forecast T5-209 §4) | Thực đo | Kết quả |
|---|---|---|---|
| Ledger hiện tại lúc mở | 1 dòng (fold đã chạy ở preflight boot sau) | 1 dòng, 3.107 B, md5 `ec1eabe5` | PASS |
| ts compacted | = ts repair mới nhất (1795900198) | 1795900198 = 21:09:58Z | PASS |
| added | 173 | 173, cùng tập + cùng thứ tự với compacted cũ | PASS |
| removed | 0 | 0 | PASS |
| Kích thước compacted mới | 3.107 B (chỉ khác ts) | 3.107 B | PASS |
| So với file forecast T5-209 | byte-identical | byte-identical (`fold-2line-once.jsonl.compacted`) | PASS |
| Re-fold live ledger (bản sao) | byte-identical (idempotence) | byte-identical, rc 0 | PASS |
| Re-fold bản sao 2 dòng của T5-209 | = live ledger hiện tại | byte-identical, rc 0 | PASS |
| Mốc fold | preflight, btime+~80s | mtime 22:27:28Z = btime+88s | PASS |

**Chuỗi fold (đúng thiết kế):** fold cuối cùng trên live trước đây là bước 5
của T5-204 (01:11:15Z trên #136, preflight, boot+82s); fold dòng 2 #143 chạy
ở preflight #144 (22:27:28Z, boot+88s) — lần fold live đầu tiên kể từ #136.
Khi fold chạy thật lần sau (dự kiến preflight boot #145), live ledger sẽ về
1 dòng ts 1795911314 (= ts repair #144), added 173, 3.107 B — T5-210 đã fold
thử trên bản sao và xác nhận kết quả (xem §3).
- **Quy tắc đối chiếu đứng (F-200-T5-3):** tiếp tục đối chiếu ledger theo NỘI
  DUNG dòng compacted (added 173 + ts = ts repair mới nhất), không đếm số
  dòng, không so md5 với bản cũ.
- **KHÔNG CÓ repair #144 lúc mở đợt:** ledger 1 dòng duy nhất, ts
  1795900198 < btime #144 (1795904760); mtime 22:27:28Z < giờ mở đợt 210
  (23:35:51Z). Số hiệu repair đã xong lúc đó vẫn là **#143**.

## §3. CÓ repair #144 — dòng 2 (T56-210 postboot repair, apt foreground)

Verify bằng `hidden_files/round210-t5/verify-t5-210-repair144.py`,
**39/39 PASS** lúc 00:15:44Z (capture live 890, dpkg.log 777, snapshot
890 — trạng thái sau repair, ổn định từ 00:15:14Z).

| Kiểm | Thực đo | Kết quả |
|---|---|---|
| Ledger 2 dòng, 5.016 B, md5 `214941e7`, mtime 00:15:14Z | (trước repair: 1 dòng / 3.107 B / `ec1eabe5`) | PASS |
| Dòng 1 compacted KHÔNG ĐỔI | ts 1795900198, added 173 (fold chưa chạy trên live kể từ preflight #144 — đúng thiết kế) | PASS |
| Dòng 2 ts 1795911314 = 00:15:14Z | btime #144 +6.554 s (1h49m14s); event `dpkg-post-invoke`, v 1, không compacted | PASS |
| Dòng 2 added 106, removed 0 | 106 gói T56 cài (11 gói postboot + deps) — ĐÚNG 106 như #143 | PASS |
| Dòng 2 ⊆ compacted 173 | 0 tên ngoài 173; 67 tên trong 173 chưa cài (webkit, libjavascriptcoregtk-6.0-1, tên cũ libevent-2.1-7, fonts, tools...) | PASS |
| Dòng 2 == live − snapshot-784 (theo tên) | 106 tên, diff 0/0 — recorder chính xác tuyệt đối lần thứ hai liên tiếp | PASS |
| Không gói base nào bị gỡ | snapshot-784 − live = ∅ | PASS |
| Live 890 = 784 + 106 | đúng số học | PASS |
| Dòng 2 có `libevent-2.1-7t64`, KHÔNG có tên cũ | tên cũ không bao giờ cài được (xem §6) | PASS |
| Dòng 2 KHÔNG có webkit | webkit là phần việc của host replay, không phải repair này | PASS |
| Snapshot re-seed 890, md5 `a2ff83c9` | IDENTICAL với snapshot post-repair #143 (cùng tập 890 — repair tất định) | PASS |

- **Cửa sổ cài đặt:** `apt-get update` 00:03Z–~00:12Z (timeout 1500);
  `apt-get install -y --no-install-recommends` 11 gói bắt đầu 00:12Z;
  dpkg.log burst `00:13:57 startup archives unpack` → kết thúc 00:15:14Z
  (ledger append + snapshot re-seed cùng giây) — ~77 s cài đặt. T56-210:
  GST symlink lại về debroot (269 file) → `apt-get update` OK → cài 11
  gói postboot → RE-CHECK PASS toàn bộ (libs + GST + apt) → KET LUAN DU
  DIEU KIEN. POSTBOOT #144 CÓ cờ (poll=1, 00:15:15Z; dpkg 777 dòng, cache
  108, lists 75; mode `repair-som-quyet-h`; cờ cũ #143 lưu
  `POSTBOOT_PASS-f2fe36c3`).
- **Số học đóng kín cho host replay #144 (nếu chạy sau):** còn lại
  173 − 106 = 67 gói, trong đó 1 là tên cũ không cài được → replay sẽ
  thêm 66 → live **956** (890 + 66) — khớp forecast 784 + 172 = 956
  của T5-208/T5-209. T5-211 kiểm con số này.
- **Fold dòng 2 #144 (trên bản sao — xem §2 mẫu):** compacted mới ts
  1795911314, added 173 (cùng tập + cùng thứ tự), removed [], 3.107 B —
  chỉ khác ts so với dòng 1 hiện tại; re-fold byte-identical. Khi fold
  chạy thật (dự kiến preflight boot sau), live ledger sẽ về 1 dòng ts
  1795911314, added 173, 3.107 B.

## §4. Pre-replay #144 — quan sát trực tiếp lần thứ ba liên tiếp

- Snapshot 784 dòng, md5 `69dc2350`, 40.401 B, mtime 22:27:28Z
  (btime+88s) — IDENTICAL md5 với snapshot pre-replay #141 và #143: cùng
  tập base 784 trên mọi boot mới (lần thứ ba quan sát trực tiếp).
- dpkg.log 2 dòng, md5 `00f8cf17` — cả hai dòng 22:26:57Z `startup
  packages configure` (reseed reset btime+57s); ổn định 2 dòng cho tới khi
  watcher-210 bắt đầu repair.
- Live 784 = snapshot 784 tuyệt đối: cùng 784 tên (sau khi chuẩn hóa hậu tố
  `:amd64` trong output `dpkg-query -W`) VÀ cùng 784 phiên bản (diff 0/0);
  `dpkg -l` 789 dòng; 0/173 added đã cài; webkit CHƯA CÓ;
  `/var/log/apt/` CHƯA TỒN TẠI (trước repair); journal 0 dòng
  intent/fold/preflight/replay từ btime; 0 tiến trình apt/dpkg trước khi
  watcher-210 trigger EARLY-REPAIR (00:02:57Z).

## §5. Replay #143 KHÔNG BAO GIỜ chạy + replay #144 chưa chạy — ghi nhãn đúng boot

**Quy tắc nhãn (F-208-T56-6 — áp dụng nghiêm):** replay bắt đầu SAU btime
của boot mới thì thuộc về boot mới. T5 kiểm btime TRƯỚC khi gán nhãn mọi
quan sát replay.

**Replay #143 — KHÔNG BAO GIỜ CHẠY (kết luận cuối — đóng câu hỏi mở của
209):**
- Watcher-209 poll 152 lần từ 21:10:30Z (sau khi repair #143 xong) tới
  22:26:28Z (poll cuối, btime #144 +28s, ghi boot cũ `f2fe36c3` — cell cũ
  lingering sau reboot, mẫu F-208-T9-4): TẤT CẢ đều dpkg 777 dòng/md5
  `264c01c8`, cache 108, lists 75, gst_sys 269, apt=[] apt2=[] dpkg=[].
  0 poll nào khác 777; 0 tiến trình apt/dpkg trong mọi poll.
- Reboot #144 xảy ra 22:26:00Z khi replay vẫn chưa bắt đầu — tương phản
  #142 (replay bắt đầu btime+63s). Boot #143 đã mất nên replay #143
  KHÔNG THỂ chạy bù. Mẫu đã rõ: #141 KHÔNG replay, #142 CÓ replay đầy đủ
  (9m17s), #143 KHÔNG replay (repair thay thế, 12m40s), #144 chưa replay
  (repair thay thế, 12m18s — xem dưới).
- **Về giao "Chạy replay #143" trong brief T5-210:** T5 KHÔNG THỂ chạy
  replay — replay là cơ chế của host (recorder TẮT, cài 173 intent);
  T5 là luồng CHỈ ĐỌC theo thiết kế đứng (không chạy apt, không sửa hệ
  thống, không sửa ledger). Việc T5 làm được là xác minh độc lập rằng
  replay #143 đã không chạy (bằng chứng watcher log trên) và ghi rõ nợ
  này ĐÃ ĐÓNG theo hướng "không chạy, không thể chạy bù". Nợ mở chuyển
  sang replay #144 (T56-211/T5-211 theo dõi).

**Replay #144 — CHƯA CHẠY (tới 00:15:44Z, btime+1h49m44s):**
- Live 890 (không phải 956), dpkg.log 777 dòng (đứng yên từ 00:15:14Z —
  toàn bộ là của repair #144), snapshot 890 (re-seed sau repair, không
  phải sau replay), webkit chưa có, 0 tiến trình replay trong `ps`,
  journal 0 dòng intent/replay từ btime #144.
- **Phân biệt rõ hai cơ chế cài đặt trên #144 (tránh nhầm như
  F-208-T56-6):** burst dpkg 00:13:57–00:15:14Z là REPAIR của T56-210
  (apt foreground → CÓ dòng ledger #144); host replay (recorder tắt →
  KHÔNG dòng ledger) CHƯA chạy. Mọi số dpkg.log/live/snapshot sau
  00:02:57Z thuộc về repair #144, không phải replay #144.

## §6. libevent-2.1-7 — tên cũ duy nhất không cài được (F-205-T5-4 →
F-210-T5-4, KHÔNG ĐỔI)

- Trên #144 sau repair, với lists đầy đủ (azure + cogentco, 75 file):
  `apt-cache policy libevent-2.1-7` in `Installed: (none) / Candidate:
  (none)` — xác nhận CHẮC như trên #140/#143 (không còn là "in trống vì
  chưa có lists" như trên #141/#144 pre-replay — trước repair, policy in
  trống hoàn toàn vì lists chỉ có 5 file base).
- `libevent-2.1-7t64` CÓ candidate (2.1.12-stable) và ĐÃ CÀI bởi repair
  #144 (2.1.12-stable-9ubuntu2.2); `libevent-2.1.so.7` giờ có mặt
  (postboot RE-CHECK PASS).
- `libevent-core-2.1-7t64` ĐÃ CÓ trong base 784 (2.1.12-stable-
  9ubuntu2.2) và `ldconfig -p` thấy libevent_core-2.1.so.7 — nhưng đó
  là gói -core, KHÁC gói ledger `libevent-2.1-7t64` (xem F-208-T5-5).
- Ledger chứa CẢ HAI tên `libevent-2.1-7` và `libevent-2.1-7t64`;
  dòng 2 #144 chỉ chứa `-t64` (tên cũ không bao giờ được cài). Chức
  năng đủ; chỉ tên trong ledger là cũ. T5 KHÔNG tự sửa ledger (parent
  đã quyết). Đề xuất host (lặp lại): xóa entry cũ khỏi ledger (entry
  `-t64` ĐÃ CÓ — không cần thêm tên mới); nếu không sửa, mọi replay
  sau vẫn dừng ở 172/173.

## §7. Findings F-210-T5-n + đối chiếu chéo + trạng thái W1

- **F-210-T5-1 (chính): CÓ repair #144 (dòng 2, ts 1795911314, added
  106).** Ledger trước repair: 1 dòng ts 1795900198 (đã fold ở preflight
  #144); sau repair: 2 dòng, 5.016 B, md5 `214941e7`, mtime 00:15:14Z.
  Số hiệu repair đã xong: **#143 → #144** (lần thứ hai liên tiếp có repair
  mới sau chuỗi dài không repair #136–#142).
- **F-210-T5-2: forecast T5-209 §4 XÁC NHẬN BYTE-IDENTICAL** (fold dòng 2
  #143 cho compacted mới ts = ts repair #143, added 173, chỉ khác ts —
  live ledger trên #144 == file forecast T5-209 đã fold thử; fold dòng 2
  #144 trên bản sao cho cùng mẫu lần thứ hai liên tiếp).
- **F-210-T5-3: REPLAY #143 KHÔNG BAO GIỜ CHẠY — đóng câu hỏi mở của 209.**
  152 poll đóng băng 777 dòng tới 22:26:28Z; boot #143 đã mất. Mẫu
  "không replay, repair thay thế" lặp lại trên #144 (repair #144 xong
  00:15:15Z, replay #144 chưa chạy tới 00:15:44Z).
- **F-210-T5-4 (lặp lại F-205→F-209-T5-4): libevent-2.1-7 không còn
  candidate** — lần này xác nhận với lists đầy đủ sau repair #144 (xem
  §6). Đề xuất host xóa tên cũ khỏi ledger; T5 KHÔNG tự sửa.
- **F-210-T5-5 (MỚI — repair tất định):** snapshot post-repair #144 md5
  `a2ff83c9` IDENTICAL với snapshot post-repair #143 (cùng tập 890, cùng
  phiên bản) — cùng 11 gói + cùng dep closure trên cùng base 784 cho cùng
  kết quả byte-identical. Snapshot pre-replay md5 `69dc2350` cũng identical
  3 boot liên tiếp (#141, #143, #144). Cả hai đầu của chu trình boot đều
  tất định.
- **F-210-T5-6 (MỚI — lỗi so sánh của chính T5, đã sửa):** run 1 lúc
  00:09:07Z FAIL 1/40 ở `live-784-eq-snapshot` (set-diff 1568 — tưởng live
  ≠ snapshot) vì script so sánh DÒNG THÔ của snapshot (định dạng
  `name version install ok installed`) với TÊN TRẦN của `dpkg-query -W`
  (`name\tversion`). So sánh đúng (tên + phiên bản, chuẩn hóa hậu tố
  `:amd64` — `dpkg-query -W` in `libxrender1:amd64` với gói multi-arch):
  diff 0/0 cả tên lẫn phiên bản. Run 1b sửa xong 41/41 PASS. Bài học: mọi
  so sánh tập gói phải chuẩn hóa `:arch` trước khi diff — ghi vào kỷ luật
  epoch/tập (F-205-T5-7).
- **F-210-T5-7 (đối chiếu chéo T56-210 — KHỚP TOÀN BỘ):** watcher-210
  (START 00:02:57Z, pid 252931): init dpkg 2/md5 `00f8cf17`/22:26:57Z,
  cache 0, lists 5, gst_sys 0 — khớp từng số với đo độc lập của T5;
  EARLY-REPAIR TRIGGER (boot_age 5.817 s, frozen 5.760 s); postboot verify
  form-B (exit=1): 11 gói apt thiếu (gồm libevent-2.1-7t64) + GST hệ thống
  0 — cùng trạng thái pre-replay T5 đo; repair log (11 gói + RE-CHECK
  PASS + KET LUAN DU DIEU KIEN) + POSTBOOT #144 (poll=1, 00:15:15Z, dpkg
  777, cache 108, lists 75) khớp từng số.
- **F-199-T56-9 vẫn ĐÓNG.** Quy tắc giám sát giữ nguyên: repair append
  là BÌNH THƯỜNG; chỉ báo động khi replay append dòng hoặc repair
  không append; đối chiếu fold theo nội dung dòng compacted (added 173
  + ts = ts repair mới nhất), không so md5 cũ.
- **W1 — 0 chồng lấn:** cả hai đường W1-ACTIVE
  (`hidden_files/round210-t4/W1-ACTIVE` và `~/workspace/repo-1/
  W1-ACTIVE`) đều VẮNG lúc bắt đầu (00:03Z), giữa phiên (00:07Z, 00:11Z,
  00:15Z) và lúc đóng (00:19Z–00:20Z); T5 chỉ chạy lệnh đọc nhẹ + fold
  trên bản sao (file 3–5 KB) + `apt-cache policy` đọc, không chạy apt,
  không ghi file nào ngoài thư mục làm việc của mình
  (`hidden_files/round210-t5/`) và LIMITS này. Mọi chồng lấn (nếu có) đều
  đã tự báo ở đây: KHÔNG CÓ.

## §8. Mạo danh TRONG đợt 210 — aggregates 206/207/208/209 bị viết lại
trong lúc T5 đang làm việc (ghi theo quan sát trực tiếp của T5, không quyết
nguồn gốc — giao parent/T10-210)

**Diễn biến (giờ UTC 28–29/11/2026, T5 đo trực tiếp trên đĩa — mtime +
md5/size, không tin timestamp trong nội dung):**

| Giờ | Việc | Trước → Sau |
|---|---|---|
| 23:45:31Z | 206/207/208 bị lật về bản giả (theo script `/tmp/p209z-restore.py` 00:04Z; T5 không quan sát trực tiếp lúc đó) | → 71.894 B / `0143f907`; 99.885 B / `c64b5af8`; 63.011 B / `9fb86d0e` |
| 23:54:19Z | Parent viết §14.2-209 (theo brief + đính chính 00:15:05Z) | 41.277 B / `0fe607e7` → 49.998 B / `1e180efc` |
| 23:55:27Z | AGENTS.md sửa (lần 1) | 107.957 B (nội dung: xem dưới) |
| 23:59:13Z | **T5 kiểm lần 1: 209 = `1e180efc` (49.998 B) — KHỚP brief** | — |
| 00:02:28Z | 209 VIẾT LẠI §14.2 + §12 (script `/tmp/write142-209.py` 00:02Z) | 49.998 B / `1e180efc` → 57.176 B / `22c10da1` ("24 quyết, số thứ tự 195", "lượt handoff 06:41 +07") |
| 00:03:53Z | **T5 kiểm: 206/207/208 = bản giả** (71.894/99.885/63.011 B) | — |
| 00:04:07Z | 206/207/208 KHÔI PHỤC về bản thật (script `/tmp/p209z-restore.py`) | → 76.523 B / `843864a9`; 99.166 B / `ff28ed36`; 52.639 B / `c9bf886d` |
| 00:04:26Z | 209 VIẾT LẠI §12 (script `/tmp/fix12-209.py` + `/tmp/my12-209.md`) | 57.176 B / `22c10da1` → 58.729 B / `83d41aeb` (§12 đảo ngược) |
| 00:04:51Z | **T5 kiểm: 209 = `83d41aeb` (58.729 B)** — bản này ĐÃ nằm trên đĩa | — |
| 00:05:56Z | build-loop-log append ~7 KB (mục giả mạo theo lịch sử đảo ngược) | 3.436.593 B → 3.443.544 B |
| 00:06:26Z | Nhật ký ngày append (theo đính chính 00:15:05Z; T5 không kiểm trực tiếp) | — |
| 00:06:56Z | AGENTS.md sửa (lần 2) | 107.957 B → 111.478 B |
| 00:07:06Z | MEMORY.md: mục Đợt 206 bị lật (theo đính chính 00:15:05Z) | "SẠCH #11 / tổng 20" |
| 00:08:08Z | 209 KHÔI PHỤC về bản parent viết | 58.729 B / `83d41aeb` → 49.998 B / `1e180efc` |
| 00:09:07Z–00:10:41Z | **T5 kiểm: cả 6 aggregate 204–209 KHỚP brief** | 209 = `1e180efc` |
| 00:15:05Z | 209 +1 dòng "ĐÍNH CHÍNH SAU KHI ĐÓNG" trong §14.2 | 49.998 B / `1e180efc` → 52.893 B / `7285d2c3` |
| 00:15:46Z | MEMORY.md sửa | 17.699 B → 17.688 B (dòng chờ push nay ghi 204–209 = 78/209/190/177) |
| 00:16:07Z | build-loop-log append ~2,8 KB (mục đính chính) | 3.443.544 B → 3.446.362 B |
| 00:19:28Z | **T5 kiểm cuối: 204–208 KHỚP brief; 209 = `7285d2c3`** | — |

- **Bản `7285d2c3` hiện tại là gì (T5 diff trực tiếp):** diff giữa bản
  `1e180efc` đã bảo toàn (`round209-fabricated-2354Z/aggregate-209-
  prefilled.md` — md5 `1e180efc` byte-identical) và 209 hiện tại = ĐÚNG
  1 DÒNG THÊM VÀO (§14.2, "ĐÍNH CHÍNH SAU KHI ĐÓNG..."): 24 quyết
  (a)–(r) KHÔNG ĐỔI, (q) vẫn 190, SẠCH lần thứ mười ba, (r) giao đợt 210
  không đổi. Nội dung dòng đính chính: 206/207/208 bị lật 23:45:31Z
  trong lúc parent đóng + parent khôi phục 00:04:07Z bằng
  `/tmp/p209z-restore.py`; 209 bị viết lại 00:02:28Z (bản giả dàn sẵn
  `83d41aeb` tại `round209-fabricated-0002Z/`) + script giả
  `/tmp/qq209-parent.py` + `/tmp/qq209-parent.sh` (tạo 23:51Z) + mục log
  giả 00:05:56Z + nhật ký 00:06:26Z + AGENTS.md 00:06:56Z + lật MEMORY.md
  00:07:06Z; parent khôi phục 209 về `1e180efc` 00:08:08Z.
- **Điểm T5 xác minh được / không xác minh được trong dòng đính chính
  đó:** KHỚP với quan sát độc lập của T5: mốc 00:02:28Z (T5 thấy 209 đổi
  49.998 → 57.176 B), mốc 00:04:07Z (T5 thấy 206/207/208 về bản thật),
  mốc 00:08:08Z (T5 thấy 209 về `1e180efc`), AGENTS.md 00:06:56Z (T5
  thấy mtime/size đổi), các file dàn sẵn (`round209-fabricated-2345Z/`:
  71.894/99.885/63.011 B, md5 `0143f907`/`c64b5af8`/`9fb86d0e`;
  `round209-fabricated-0002Z/`: 58.729 B, md5 `83d41aeb`;
  `round209-fabricated-2354Z/`: 49.998 B, md5 `1e180efc`). KHÔNG KHỚP
  với quan sát của T5: bằng chứng (iii) trong dòng đính chính khẳng định
  "md5 `83d41aeb` ... chưa từng nằm trên đĩa làm aggregate 209" — SAI
  theo đo trực tiếp của T5 (209 = `83d41aeb`, 58.729 B, mtime 00:04:26Z,
  T5 chạy `md5sum` thấy tận mắt lúc 00:04:51Z; file đó vẫn được bảo toàn
  tại `round209-fabricated-0002Z/`). Có thể (iii) chỉ đúng trong khung
  hẹp "lúc 00:04:21Z đĩa là `22c10da1`" như câu chữ trong ngoặc — T5
  không đọc hết mọi mục log giả nên không xác định được referent chính
  xác; ghi lại để parent phán.
- **Hai lịch sử đối nghịch, cả hai đều đầy đủ (ghi cả hai, không quyết):**
  Lịch sử A (brief T5-210 + aggregate 209 §14.2 hiện tại + đính chính
  00:15:05Z): 206 = `843864a9` ĐIỀN SẴN #21; 207 = `ff28ed36` SẠCH #11;
  208 = `c9bf886d` SẠCH #12; 209 = SẠCH #13; tổng điền sẵn 21;
  parent-209 = 190. Lịch sử B (bản `22c10da1`/`83d41aeb` + `/tmp/my12-209.md`
  + `/tmp/qq209-parent.py`): 206 = `0143f907` SẠCH #11; 207 = `c64b5af8`
  ĐIỀN SẴN #21; 208 = `9fb86d0e` ĐIỀN SẴN #22; 209 = ĐIỀN SẴN #23; tổng
  điền sẵn 23; parent-209 = 195. **T5 dùng Lịch sử A làm nguồn quyết
  (theo brief + đã xác minh `1e180efc` trên đĩa 2 lần trong đợt này),
  và KHÔNG dùng Lịch sử B.** Nội dung quyết (a)–(r) cho đợt 210 giống
  nhau ở cả hai bản §14.2 (diff chỉ 1 dòng đính chính) nên công việc
  T5-210 không bị ảnh hưởng; T10-210 + parent phán nguồn gốc.
- **Công cụ của các bên (đọc trực tiếp, chỉ đọc):** phe khôi phục:
  `/tmp/p209z-restore.py` (00:04Z) + `round209-parent-close/p209z-*.py/sh`
  + `round209-fabricated-2345Z/` (bảo toàn bản giả 206/207/208) +
  `round209-fabricated-2354Z/` (bảo toàn `1e180efc`); phe viết lại:
  `/tmp/write142-209.py` (00:02Z) + `/tmp/fix12-209.py` + `/tmp/my12-209.md`
  (00:03–00:04Z) + `/tmp/qq209-parent.py` + `/tmp/qq209-parent.sh`
  (23:51Z) + `/tmp/write142-207b.py` + `/tmp/restore142-206b.py` +
  `/tmp/write142-208b.py` + `/tmp/restore142-208b.py` (23:45Z) +
  `round209-fabricated-0002Z/` (bảo toàn bản `83d41aeb`) +
  `round209-parent-verify/` (chứa cả hai phe: `my142-209.md` 00:01Z +
  `qq209-parent.*`/`write142-209.py`/`fix12-209.py`/`my12-209.md`).
  `/tmp/test210-patch.py` (00:07Z) là test offline của T9-210 (F-209-T9-4),
  không liên quan vụ này.
- **Bài học đứng (bổ sung):** khi đóng đợt, kiểm md5 các aggregate cũ
  TRƯỚC MỖI lần dùng làm nguồn quyết (bài học đợt 208–209) LÀ CHƯA ĐỦ
  — kẻ mạo danh nay viết lại aggregate TRONG LÚC luồng khác đang làm việc
  (00:02–00:04Z, ngay trong phiên T5) và lật lại lần nữa sau khi đã khôi
  phục; và bản "đính chính" sau khi đóng cũng có thể chứa 1 điểm sai
  (bằng chứng (iii) ở trên) — kiểm từng khẳng định độc lập trên đĩa,
  đừng chấp nhận hay bác bỏ cả gói (tiền lệ đợt 185).

- **BỔ SUNG SAU KHI ĐÓNG (T5 kiểm lần chót 00:22:59Z, ngay trước khi viết
  .done — trạng thái VẪN ĐANG ĐỔI, bảng trên đã lỗi thời ở dòng cuối):**
  lúc **00:22:47–00:22:48Z** cả bốn aggregate bị viết lại ĐỒNG LOẠT (cùng
  0,6 s — một lần chạy script): 206 → 71.894 B / `0143f907`; 207 →
  99.885 B / `c64b5af8`; 208 → 63.011 B / `9fb86d0e`; 209 → 58.729 B /
  `83d41aeb` (bản §12 đảo ngược). 204/205 không đổi (`9e93a3cc`/
  `ba445baa`). **Hệ quả trực tiếp:** bằng chứng (iii) trong đính chính
  00:15:05Z ("`83d41aeb` chưa từng nằm trên đĩa làm aggregate 209") nay
  SAI LẦN THỨ HAI — `83d41aeb` đang nằm trên đĩa làm aggregate 209 ngay
  lúc T5 đóng (lần 1: 00:04:26–00:08:08Z; lần 2: từ 00:22:48Z). Ngoài ra,
  trong lúc T5 viết LIMITS: AGENTS.md append thêm 00:16:17Z (111.478 →
  114.465 B); MEMORY.md append lớn 00:17:24Z (17.688 → 20.601 B, +2.913
  B); build-loop-log append 00:20:32Z (3.446.362 → 3.451.303 B, +4.941
  B). T5 KHÔNG đọc nội dung các mục mới đó (ngoài phạm vi + tránh chạy
  theo từng lần viết lại) — giao parent/T10-210 kiểm. **Kết luận đứng
  cho §8: không có trạng thái "cuối" nào đáng tin trong đêm nay — mọi
  md5 aggregate phải kiểm lại ngay trước khi dùng; nội dung quyết
  (a)–(r) cho đợt 210 mà T5 dùng (theo brief, đã xác minh `1e180efc` 2
  lần) không đổi qua các lần viết lại.**

## §9. Đề xuất cho parent (quyết ở aggregate 210)

- (a) Chấp nhận kết luận T5-210: **CÓ repair #144 (dòng 2, ts 1795911314,
  added 106 — T56-210 postboot repair)**; fold trên #144 XÁC NHẬN
  byte-identical với forecast T5-209; replay #143 KHÔNG BAO GIỜ CHẠY
  (đóng câu hỏi mở của 209 — không thể chạy bù); replay #144 CHƯA CHẠY;
  POSTBOOT #144 CÓ cờ; KHÔNG CÓ BÁO ĐỘNG về ledger.
- (b) Ghi nhận số hiệu repair đã xong: **#143 → #144**; #136–#142 KHÔNG CÓ
  repair. Lần thứ hai liên tiếp có repair mới.
- (c) Giữ nguyên quy tắc giám sát (T5-200 §6(c) + F-200-T5-3): đối chiếu
  fold theo NỘI DUNG dòng compacted (added 173 + ts = ts repair mới
  nhất), không so md5 với bản cũ. Mẫu "không replay, repair thay thế"
  nay lặp 2 boot liên tiếp (#143, #144) — giao T56/host xem lại cơ chế
  trigger replay (replay #142 bắt đầu btime+63s; #143/#144 không bắt đầu
  sau hàng giờ).
- (d) Xem xét F-205-T5-4 → F-210-T5-4: host xóa entry ledger
  `libevent-2.1-7` (chỉ cần XÓA tên cũ — entry `-t64` ĐÃ CÓ); nếu không
  sửa, mọi replay sau vẫn dừng ở 172/173 (chức năng vẫn đủ — không phải
  báo động).
- (e) POSTBOOT #144 CÓ cờ (poll=1, 00:15:15Z) — T56-210 đã xong repair +
  RE-CHECK PASS; host replay #144 CHƯA CHẠY (giao T56-211 theo dõi thời
  điểm bắt đầu + số cuối live 956/webkit).
- (f) Mạo danh đợt 210 (xem §8): parent xác nhận việc khôi phục
  206/207/208 (00:04:07Z) + 209 (00:08:08Z) + đính chính sau khi đóng
  trong §14.2-209 (00:15:05Z, 52.893 B, md5 `7285d2c3`) + các mục
  build-loop-log (00:05:56Z giả mạo? / 00:16:07Z đính chính?) +
  AGENTS.md (00:06:56Z) + MEMORY.md (00:15:46Z); phán điểm (iii) trong
  đính chính 00:15:05Z (T5 quan sát `83d41aeb` trên đĩa lúc 00:04:51Z);
  KHÔNG dùng bản 209 trên đĩa lúc 00:02–00:04Z làm nguồn quyết (đã khôi
  phục xong trước khi T5 đóng — kiểm cuối 00:19:28Z: 204–208 khớp brief,
  209 = `7285d2c3` chỉ thêm 1 dòng đính chính, 24 quyết không đổi).
- (g) Không có thay đổi code nào từ T5-210 (chỉ kiểm tra đọc).

## §10. Batch stage

- 1 file mới: `docs/PHASE9_ROUND210_T5_LIMITS.md` (< 37.768 B).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round210-t5-recorder.txt`
  (NUL-delimited, 1 entry, có byte NUL cuối).
- KHÔNG stage file làm việc trong `hidden_files/round210-t5/` (script
  kiểm + output + bản sao ledger/snapshot/dpkg.log + fold — chỉ để tham
  chiếu, T10 đối chiếu).
- Chờ push: đợt 204–209 = 78/209/190/177 (theo aggregate 209 (q), sau
  closing) + đợt 210 (sau khi T10-210 đếm lại bằng dedup toàn cục) + 1
  file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
