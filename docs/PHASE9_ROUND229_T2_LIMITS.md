# PHASE9 ROUND 229 — T2 LIMITS: (m) FINAL #174 + ENOSPC #174/#175 + (m) #56 attempt 71 + token_usage lần 5 + F-229-T2-1 VI PHẠM DECODE + F-229-T2-2 VI PHẠM W1 (cả hai tự báo)

- **Luồng:** T2-229 — (m) FINAL #174 + ENOSPC #174/#175 + (m) #56 attempt 71 + token_usage kiểm lần 5.
- **Phiên:** `d80d7841-6d32-42e0-8651-5a06f4c1323f`; parent `640d8927-e537-4f7c-8b88-a7cc03806fc5`; cron `vcut-build-loop`.
- **Mở:** lượt cron 06:35:51 +07 04/12/2026 (= 23:35:51Z 03/12/2026), boot **#176 (đề xuất — parent ĐÃ XÁC NHẬN lúc đóng 228, xem §0)** (btime 1796333938 = 21:38:58Z 03/12, boot_id `ff7da2af`).
- **Hạn cứng:** 02:35:51Z 04/12/2026. Cờ (LIMITS + .done + paths) nộp trước ~02:00Z.
- **Đợt:** Editing Core — Audio Mixer, đợt thứ 39 theo hướng mới (lệnh user 15:03 25/11).
- **Giao phẩm:** `docs/PHASE9_ROUND229_T2_LIMITS.md` + file `.done` 0 B cùng tên + paths NUL-delimited tại `~/workspace/repo-1-push/paths-loop/phase9-round229-t2.txt`. KHÔNG PUSH — chỉ stage.
- **REBOOT GIỮA ĐỢT — boot #177 MỚI (đề xuất):** btime **1796341843 = 23:50:43Z 03/12**, boot_id `e67a2f23-0c76-463e-97ea-a5036c42995b`; #176 chết ~23:50:43Z, sống **7.905 s**. Reboot giết exec-service giữa lúc T2 chờ cửa DECODE (xem §6). Survey #177 thuộc T01-230 (theo (s)(11)-228); FINAL #176/#177 thuộc T2-230. Phần file-based (m) #56 chạy trên #177.

## §0. Nguồn gốc — baseline lúc mở + THAY ĐỔI GIỮA ĐỢT (parent đóng 228 + GAP §157 — đều HỢP PHÁP, đã xác minh)

### Baseline lúc mở (brief điều phối — T2 kiểm lúc 23:41Z, KHỚP)
- aggregate-228 **46.426 B / md5 `7d049c85`** (§14.2 TRỐNG — parent chưa viết); GAP sau §156 **1.555.669 B / md5 `6eb7fcdf` / 2.926 dòng**.
- (q): T10-229 trước 268 → sau 269; điều phối-229 = 270; parent-229 trước 270 → sau 271.
- Boot: #174 đề xuất `e89d21fc` (btime 1796319143, sống 10.934 s), #175 đề xuất `19114ccf` (btime 1796330077, sống 3.861 s), #176 `ff7da2af` (btime 1796333938, hiện tại) — số hiệu do parent xác nhận lúc đóng 228.

### Thay đổi giữa đợt (00:05Z 04/12 — T2 phát hiện khi kiểm ổn định, ĐÃ XÁC MINH, KHÔNG phải lật nguồn)
- **aggregate-228 → 70.124 B / md5 `3bac7015` / 552 dòng: parent ĐÃ VIẾT §14.2-228 (19 bullet (a)–(s)) trong lúc T2 làm việc.** T2 đọc toàn văn §14.2-228 — các quyết dùng làm nguồn thẩm quyền từ đây trở đi (thay cho §14.1 tạm của T10-228):
  - (b) **(m) FINAL #172 = 1, FINAL #173 = 1; n 85/99 → 87/101; (m) #56 attempt 70 +0, TỔNG GIỮ 222; token_usage kiểm lần 4: KHÔNG wipe lần 3.**
  - (c) **ENOSPC #172/#173 UNDETERMINED → chuỗi 75 → 76 → 77; tập 20 → 21 → 22; liên tiếp 10 → 11 → 12; quy tắc prefreeze TÁI KHẲNG ĐỊNH.** FINAL #174 thuộc T2-229 (kỳ vọng UNDETERMINED); #175 prefreeze 8 dòng @~20:45Z, FINAL thuộc đợt tương lai (= đợt 229 này — xem (s)(6)).
  - (e) **Run c3b5a9be: claimed 18:10:39Z / finished 18:10:48Z (T7 ĐÚNG, T01 SAI)** — khớp từng số với truy vấn độc lập của T2-229 (§1: eid 13111 @1796321448.347).
  - (f) **OUTAGE #13 ĐÃ XÁC NHẬN: gap 8,403,727 s; slot-lành 8 → 0;** nguyên nhân khoảng lặng 18:15:34Z→20:34:37Z CHƯA XÁC ĐỊNH (host-side).
  - (g) **W1: F-228-T7-1 + F-228-T56-1(2) VI PHẠM → chuỗi W1 0 vi phạm 1 → 0.**
  - (h) **DECODE: F-228-P1-2 ×2 + F-228-T56-1(1) VI PHẠM → chuỗi DECODE riêng 6 → 9.**
  - (i) **E-247 ĐÓNG** (chứng minh bằng quan sát trực tiếp). Pin-cuối #175 KHÔNG GHIM; #176 CHƯA XÁC ĐỊNH (thuộc T9-229).
  - (m) **Boot #174 ĐÃ XÁC NHẬN, #175 ĐÃ XÁC NHẬN, #176 MỚI** (parent xác minh qua muse.db eid 13131–13133).
  - (p) **parent-228 = 270 (lần thứ 270 liên tiếp).** (q) Đợt sạch thứ 20 (provenance); tổng điền sẵn GIỮ 32.
  - (s)(6) **Nợ sang T2-229 (parent giao): FINAL #174 + ENOSPC #174/#175 FINAL + (m) #56 attempt 71 + token_usage kiểm lần 5** + Blind #71 / EPERM #147 / hole-recheck #27 / evidence-check (đã tạm dừng đợt 228 — KHÔNG nằm trong brief; chuỗi TẠM DỪNG, không đứt — xem §8).
- **GAP → 1.567.657 B / md5 `21e7198c` / 2.934 dòng (+11.988 B, +8 dòng): append §157 HỢP PHÁP của T01-229 (23:44Z).** T2 xác minh: prefix 1.555.669 B đầu md5 vẫn `6eb7fcdf` (byte-identical); §157 bắt đầu đúng sau §156; parent đã CHẤP NHẬN §157 làm tóm tắt đợt 228 + append ghi chú đính chính của mình vào cuối §157 (xem (r)-228: c3b5a9be 18:10:39Z/18:10:48Z; đợt sạch thứ 20; DECODE 6 → 9; E-247 ĐÓNG; CA #58 TÍNH / #59 KHÔNG TÍNH; W1 1 → 0; parent-228 = 270). **Đây là APPEND HỢP PHÁP, KHÔNG phải lật nguồn — mọi trích GAP trong LIMITS này dùng GAP sau §157.**
- **LUẬT DỪNG (đứng):** hai thay đổi trên đều là công việc hợp pháp của parent/T01 trong đợt 229 (đóng 228 + append §157) — T2 KHÔNG dừng viết; mọi số trong LIMITS này đều ghi rõ nguồn nào (baseline lúc mở hay bản parent sau đóng). Kiểm ổn định cuối trước khi viết LIMITS này: 00:13:12Z — agg-228 `3bac7015` + GAP `21e7198c` (ổn định, xem §9).
- MEMORY.md / AGENTS.md KHÔNG phải nguồn quyết định; không bao giờ sửa. muse.db chỉ dùng cho phương pháp (m) #174/#56 + token_usage (truy vấn mới, ghi rõ từng số), KHÔNG dùng làm nguồn quyết cho baseline/aggregate/GAP.

## §1. (m) FINAL #174 = UNDETERMINED (fail-closed) — n GIỮ 87/101

- **Phương pháp (đứng, từ T2-223 LIMITS §(m), T2-224/225/226):** THÔ = created_at − btime của các event `requeued_after_restart` / `dispatched` / `reattached_after_restart` trong bảng `scheduler.events`; envelope E ∈ [THÔ − 3,51; THÔ + 0,13]; cửa sổ [33; 49,8]; FINAL = 1 chỉ khi toàn bộ envelope trong cửa sổ, = 0 chỉ khi toàn bộ ngoài cửa sổ, còn lại UNDETERMINED. Mỗi boot được đánh giá cộng +1 vào mẫu số, +1 vào tử số iff FINAL = 1; UNDETERMINED → n GIỮ NGUYÊN (tiền lệ #167, T2-224 + parent (b)-224).
- **Truy vấn độc lập của T2-229 (muse.db, ~23:44Z 03/12): TẤT CẢ 17 event trong đời #174** ([btime 1796319143, btime #175 1796330077), eid 13098–13114):
  - eid 13098 `reconciled` 17:35:38.763591Z (= btime +195,764 s) — event scheduler ĐẦU TIÊN sau btime #174; eid 13099/13100 `dispatched` 17:35:38.858/.890Z (2 job HB/DR khác); eid 13101/13102 `succeeded` 17:35:38.971Z / 17:35:39.050Z.
  - eid 13003→13104: eid 13003 `reconciled` 17:35:51.023354Z; eid 13104 `dispatched` run `c3b5a9be` 17:35:51.049848Z — dispatch ĐÚNG GIỜ HẸN (sched 1796319351 = 17:35:51Z), KHÔNG phải requeue (run này dispatch lần đầu sau reboot, không có run nào đang chạy lúc 17:32:23Z để requeue).
  - eid 13105–13107: reconciled/dispatched/succeeded run `c9978b4d` 17:41:54Z; eid 13108–13110: run `2bc98519` 17:45:34Z.
  - eid 13111 `succeeded` run `c3b5a9be` **18:10:48.347433Z** (finished; cf-cuối 9 s) — KHỚP parent (e)-228 (claimed 18:10:39Z / finished 18:10:48Z; T7 ĐÚNG, T01 §156 SAI); KHÔNG có event nào lúc 20:37:19Z/20:37:28Z (khớp (e)-228).
  - eid 13112–13114: reconciled/dispatched/succeeded run `fe5350a9` 18:15:34.055/.113/.176Z — event CUỐI trong đời #174; sau đó im lặng tới 20:35:37.903Z (OUTAGE #13, gap 8.403,727 s — parent (f)-228 đã xác nhận).
- **ZERO event `requeued_after_restart` / `reattached_after_restart` trong toàn bộ đời #174** (17 event trên: 0 requeue, 0 reattach). Không có run nào đang chạy lúc btime #174 (run 258 là phantom; run 260 dispatch SAU boot #175 74 s) — nên về mặt cơ chế KHÔNG THỂ có requeue cho #174.
- **Kiểm rộng hơn (khẳng định của T7-228 §91):** chỉ có **2 event requeue/reattach SAU btime #174 trong toàn bộ DB tới nay** — eid 13131 `requeued_after_restart` 21:39:51.925243Z + eid 13133 `reattached_after_restart` 21:39:52.229078Z (cùng eid 13132 `dispatched` 21:39:52.096381Z), run `d7b65d91` — TẤT CẢ thuộc **boot #176** (btime 1796333938: requeue +53,925 s / dispatched +54,096 s / reattached +54,229 s), KHÔNG phải #174. (T7-228 kiểm lúc ~21:26Z, TRƯỚC reboot #176 21:38:58Z nên chưa thấy 2 event này — không mâu thuẫn; T2-229 ghi rõ caveat thời điểm.)
- **Không có drift/phi cho #174 — đã tìm hết:** không có drift174/phi174 trong bất kỳ thư mục round228-* nào; T2-227 đo drift lúc 08:41Z 01/12 trên #172, TRƯỚC khi #174 ra đời 17:32:23Z 03/12; journal/wtmp #174 đã mất theo reboot (`journalctl --list-boots` hiện chỉ còn boot #177); không thể đo lại — #174 đã chết.
- **Kết luận: KHÔNG CÓ THÔ → không thể áp envelope/cửa sổ → FINAL #174 = UNDETERMINED (fail-closed).** Khớp kỳ vọng của parent (c)-228 ("kỳ vọng UNDETERMINED — fail-closed, toàn bộ đời 10.934 s không quan sát được") và (l)-228 (KHÔNG có POSTBOOT; apt history.log 03/12 có 0 entry trong khung 17:32–20:34Z — host KHÔNG replay trên #174).
- **(m) n GIỮ 87/101** (sau FINAL #172 = 1, #173 = 1 theo (b)-228).
- **Ghi cho T2-230 (KHÔNG phán ở đây):** THÔ #176 = **53,925 / 54,096 / 54,229 s** (eid 13131–13133, run d7b65d91) — cả ba TRÊN cửa sổ [33; 49,8] (envelope trần [50,415; 54,359] vẫn ngoài cửa trên — ứng viên FINAL #176 = 0, chờ T2-230 xác minh độc lập + drift/phi). (m) #175 cũng KHÔNG có requeue (không run nào chạy lúc btime #175) — kỳ vọng UNDETERMINED, thuộc T2-230.

## §2. ENOSPC — #174 UNDETERMINED + #175 UNDETERMINED; chuỗi 77 → 78 → 79; tập 22 → 23 → 24; liên tiếp 12 → 13 → 14

### #174 — UNDETERMINED (fail-closed)
- **Không có observer nào trong đời #174** (T56-228 §5: không watcher, journal mất, dpkg reset, 0 apt activity). Số ENOSPC FINAL #174 KHÔNG khôi phục được; ghi nhận là không xác định được, không phải 0.
- Căn cứ: T2-220 / GAP §149 + (j)-221 + parent (c)-227 — "prefreeze KHÔNG phải FINAL đã xác định"; tiền lệ #164–#173 đều UNDETERMINED dù có số prefreeze.

### #175 — UNDETERMINED (fail-closed)
- **Số cuối biết: 47 @21:29:00Z** (T56-228 §5; dãy: 7 @20:44Z → 11 @20:48:27Z → 14 @20:51:37Z → 17 @20:55:49Z → 35 @~21:15Z → 38 @21:19:18Z → 40 @21:22:10Z → **47 @21:29:00Z**; nhịp ~60–70 s/dòng, tất cả `home-assistant-ensure.service`). **Caveat:** số 47 chỉ có trong T56-228 §5 — KHÔNG đối chiếu lại được từ đĩa do journal #175 đã mất theo reboot 21:38:58Z.
- **Đối chiếu độc lập (T9-228 §1 + baseline-notes):** 10 @20:47:28Z → 13 @20:51:04Z (gate-test-clear, cả ba grep khớp); T2-228 đếm tay 8 @~20:45Z; T01-228 §156 đếm 11 @20:48:27Z — TẤT CẢ khớp một nhịp ~1 dòng/60–70 s. Trần inotify **63.737 KHÔNG ĐỔI** (cả 5 probe T9-228).
- **#175 chết 21:38:58Z; đuôi 9m58s (21:29:00Z → 21:38:58Z) không quan sát được** (từ số cuối của T9: ~48 phút). Journal mất theo reboot — không đếm lại được. Tiền lệ #168: đuôi chỉ 3m32s mà vẫn UNDETERMINED.
- **Kết luận: ENOSPC FINAL #175 = UNDETERMINED (fail-closed).**

### Kết quả đợt 229
- **Chuỗi 77 → 78 (#174) → 79 (#175); tập 22 → 23 → 24 = {#150–#157, #159, #160, #162–#175}; liên tiếp 12 → 13 → 14 (#162–#175). Quy tắc prefreeze TÁI KHẲNG ĐỊNH** (parent (c)-228 + tiền lệ #164–#175).
- **GHI CHÚ MÂU THUẪN ĐỊNH NGHĨA (ghi rõ cho parent phán ở §14.2-229):** định nghĩa đứng (c)-224: "chuỗi = tổng số boot có FINAL đã quyết (giá trị xác định HOẶC UNDETERMINED chính thức)" → +1/boot → 77 → 78 → 79 như trên (theo (p)-225: #168+#169 → 71 → 72 → 73; thực hành T2-225/226/228; baseline brief đợt này 75 → 76 → 77). NHƯNG (q)-223 (parent) từng đính chính "(d) chuỗi ENOSPC 69 → 71 (SAI — **một đợt chỉ +1**, đúng là 69 → 70)" cho #165+#166 (2 boot, 1 đợt) — nếu áp "một đợt chỉ +1" thì đợt 229 chỉ 77 → 78. Hai quyết parent này chưa được hòa giải trong hồ sơ; T2-229 theo thực hành đa số gần nhất (+1/boot) và ghi rõ phương án thay thế để parent chọn.
- **Quy tắc đếm khi boot chưa có số (đứng, theo T2-228 §3):** boot chỉ vào chuỗi/tập ENOSPC khi FINAL của nó được xác định trong một đợt; prefreeze trên boot đang sống/chưa có số chỉ ghi là số thô prefreeze, KHÔNG bao giờ là FINAL.
  - **#176 (MỚI — parent (m)-228):** prefreeze 55 @22:51:48Z (T9-228, cả ba grep khớp); còn sống lúc đóng băng 228 — FINAL thuộc đợt tương lai (khi #176 chết 23:50:43Z → thuộc T2-230).
  - **#177 (MỚI — đề xuất, T2-229 quan sát):** btime 1796341843 = 23:50:43Z, boot_id `e67a2f23`; ENOSPC prefreeze thuộc T9-229/T2-230.

## §3. (m) #56 — attempt 71: +0; TỔNG GIỮ 222, STILL CONDITIONAL

- **W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217]; D = [19:04:44Z, 20:22:43Z] 20/11/2026 = [1795201484, 1795206163].**
- **DB totals (truy vấn mới ~23:50Z 03/12/2026, kiểm TRƯỚC khi đếm W theo F-202-T2-2):** thread_actions **10.840** (=); message_threads **1.002** (=); user_state (spaces) **4** (=); embedding_models 1; client_rendering 1; null_state_seed 1; chat_preferences 1; message_mailbox **4.681 → 4.758 (+77)**; **agent.token_usage 0** (=, min/max created_at NULL/NULL — wipe lần 2 vẫn tồn tại, xem §4); **agent_message_token_usage 2.624 → 2.657 (+33)**; resume_projection **76.644 → 76.981 (+337; count(*) chạy được, không timeout)**. Ghi chú: `shell.user_state` = 5 — bảng KHÁC, không nằm trong tổng lan 54–70 (tổng "user_state 4" mọi đợt là `spaces.user_state`).
- **18 W-counts ALL = 0** (15 UNION ALL + 3 resume_projection: created-s / created-ms / updated; gồm (clxvi) message_mailbox accepted_at và (clxx) agent_message_token_usage created_at). Schema **194 tables** (đếm từ schema.md — không đổi). Pool fully exhausted (không có bảng chưa từng nhắc).
- **File-based (m56-229.py; launch 00:00:41Z 04/12/2026 trên boot #177 đề xuất, gate sạch trong cùng lệnh; DONE ~00:11Z, log `m56-229.log` 342 dòng, md5 `5f8036fb15a9effd1800f6f16b8767c6`):** (vii) **330** file có mtime trong D (find stderr 0 dòng; **DANH SÁCH byte-identical với lần 70 — diff 0 dòng**); (viii) **0** exec-log trong D; (vii-b) R lower-anchor trống; (vii-c) max-marker neighbourhood trống; max mtime trong D **2026-11-20T20:15:33.130Z** (round156-t10.done — khớp lần 70). (vii)/(viii)/(vii-b)/(vii-c) IDENTICAL với mọi lần chạy từ lần 54 — không đổi.
- **Lưu ý chạy:** lần chạy nohup qua runtime-backgrounded exec; exec-service restart giữa chừng do reboot #177 (23:50:43Z) KHÔNG giết lần chạy (nohup + process group riêng); lần chạy hoàn tất bình thường, log đầy đủ 342 dòng, DONE line `M56-229 FILE-BASED DONE`.
- **Kết luận: TỔNG GIỮ 222, STILL CONDITIONAL, attempt 71: +0.** Chi tiết DB + file-based: xem ADDENDUM 71 trong `m56-229.py`.

## §4. token_usage kiểm lần 5: KHÔNG có bằng chứng wipe lần 3

- `agent.token_usage` vẫn **0 hàng** (min/max created_at NULL/NULL — wipe lần 2 vẫn tồn tại; liên tục 0 từ attempt 67 / đợt 225). Không có chữ ký khôi phục. **Kết luận: không có wipe lần 3.**

## §5. F-227-T2-1 — XÁC NHẬN ĐÃ TUÂN THỦ (bài học bắt buộc)

- **Adapt m56-228.py → m56-229.py: KHÔNG dùng replace toàn cục.** Chỉ 2 sửa có neo bằng muse.edit: (a) dòng docstring `T2 round 228 - (m) #56 directions (file-based, round 70)` → `T2 round 229 - ... (file-based, round 71)`; (b) print `M56-228 FILE-BASED DONE` → `M56-229 FILE-BASED DONE`. `diff -u` xác minh: **ĐÚNG 2 dòng đổi**; toàn bộ ADDENDUM lịch sử (67/68/69/70) nguyên vẹn; script này không chứa UUID boot hay comment provenance boot nên không có gì để hỏng thêm.
- **ADDENDUM 71** được append sau khi có đủ số DB + file-based (không viết trước kết quả).
- **m56-229.py chạy có đầy đủ tham số** (script tự chứa cửa sổ D/W cố định; không có sessions.py trong phạm vi brief đợt 229). Bài học argv của T2-227 được ghi nhận cho đợt sau: script nào nhận gap qua argv thì PHẢI chạy có argv, chạy không argv cho số 0/0 giả.

## §6. F-229-T2-1 — TỰ BÁO VI PHẠM DECODE (ghi trong cửa DECODE đang mở) — parent phán chuỗi

- **Sự kiện:** lúc 23:53:04Z, T2-229 ghi **mkdir `hidden_files/round229-t2/` + cp 2 file** (`m56-228.py` → `m56-229.py`, `m56-228.log` → `m56-228.log.ref`) trong khi **DECODE-MEASURING đang mở** (marker mở 23:52:59Z, cửa pass longA-300s của P3-229 sau reboot).
- **Dòng thời gian (bằng chứng):**
  - 23:48:29Z — DECODE-MEASURING mở lần 1 (pass smoke của P3-229 trên #176).
  - 23:50:43Z — **REBOOT #176 → #177** (btime mới 1796341843); pass P3 chết theo reboot; marker 23:48:29Z trở thành STALE (mtime trước reboot).
  - 23:52:01Z — T2 kiểm lần cuối trước khi chờ: marker vẫn mtime 23:48:29Z (STALE), 4 đường W1 vắng, 0 process đo nào chạy. T2 kết luận cửa đã CHẾT theo reboot và chuẩn bị ghi.
  - 23:52:59Z — **P3-229 respawn, mở cửa DECODE MỚI** (marker được touch lại; `driver-229.log` 23:52, `run-all229.sh` + `run-normal-long229.sh` + headless Chrome chạy probe longA-300s; `probe-229-longA-normal-long.log` ghi 23:53).
  - 23:53:04Z — T2 ghi mkdir + cp (lệnh gate-check trong cùng exec HIỆN mtime marker 23:52:59Z — T2 đã thấy marker hiện với mtime MỚI nhưng vẫn ghi, dựa trên kết luận "STALE" từ lần kiểm 23:52:01Z đã cũ 63 s). **Khoảng kiểm→ghi 63 s là quá dài (bài học F-225-T2-1: thu nhỏ tối đa khoảng kiểm→ghi); marker đã đổi trạng thái trong khoảng đó mà T2 không kiểm lại.**
- **Phán theo luật (§7.4): "Kiểm thấy marker hiện mà vẫn ghi = VI PHẠM" — T2 tự báo VI PHẠM DECODE.** Đây là lần vi phạm DECODE đầu tiên của chính T2 kể từ F-224-T2-1 (đợt 224). Lỗi nối lệnh không liên quan (không dùng `;`/`&&` ở đây); nguyên nhân là khoảng kiểm→ghi dài + kết luận stale không kiểm lại.
- **Hậu quả thực tế (ghi rõ, KHÔNG dùng để miễn vi phạm — luật xét hành vi, không xét hậu quả, tiền lệ F-224-T2-1):** 2 lần ghi vào thư mục làm việc RIÊNG mới của T2 (`round229-t2/`), tổng ~79 KB, hoàn tất tức thời, KHÔNG chạm bất kỳ file đo nào của P3 (P3 đo decode timing audio trong Chrome, in-memory); không có bằng chứng nhiễm số đo nào. Nhưng hành vi ghi trong cửa là vi phạm theo luật — parent phán.
- **Chuỗi DECODE nếu parent xác nhận vi phạm: 9 → 10** (baseline 9 theo (h)-228). Nếu parent phán KHÔNG vi phạm (ví dụ: chấp nhận lý lẽ cửa stale + reboot), chuỗi GIỮ 9.
- **Biện pháp ngăn tái diễn (T2 tự cam kết từ 230):** (1) gate-check và lệnh ghi PHẢI trong cùng một exec VÀ kiểm lại marker ngay trước lệnh ghi bằng `test` nội tuyến trong cùng lệnh (không dựa vào lần kiểm ở exec trước, dù chỉ cách vài chục giây); (2) sau reboot, KHÔNG kết luận marker stale khi chưa kiểm mtime TƯƠI trong cùng lệnh ghi (marker có thể được respawn touch lại bất cứ lúc nào).

### §6.1. F-229-T2-2 — TỰ BÁO VI PHẠM W1 (ghi trong cửa W1 đang mở) — parent phán

- **Sự kiện:** lúc **00:20:50.587Z**, T2-229 sửa LIMITS này (§8, sửa 1 câu) trong khi **cửa W1 đang mở** (T4-229 attempt 2; marker W1-ACTIVE mở 00:20:38Z trên cả 3 đường).
- **Dòng thời gian (bằng chứng):**
  - 00:18:02Z — T2 phát hiện cửa W1 ĐANG MỞ (attempt 1 của T4-229); chờ đóng.
  - 00:20:36Z — T2 kiểm: cả 4 marker VẮNG (cửa attempt 1 đã đóng); T2 phát lệnh sửa §8 ngay sau đó.
  - 00:20:38.036–047Z — **T4-229 mở cửa W1 MỚI (attempt 2)** trên cả 3 đường (marker mtime).
  - 00:20:50.587Z — lệnh sửa của T2 landing vào file (mtime LIMITS) — **12 s SAU khi cửa mở**.
  - 00:21:05Z — lệnh ghi .done + paths của T2 BỊ CHẶN ĐÚNG (gate-check trong cùng exec thấy W1 hiện → KHÔNG GHI).
- **Phán theo luật (§7.5/§7.2): ghi trong lúc marker W1 hiện = VI PHẠM — T2 tự báo VI PHẠM W1.** Cùng nguyên nhân gốc với F-229-T2-1: khoảng kiểm→ghi (ở đây ~14 s, qua tool edit riêng biệt) đủ để cửa mới mở; bài học "test nội tuyến trong cùng lệnh" ở §6 được viết RA từ F-229-T2-1 nhưng T2 vẫn dùng tool edit riêng cho lần sửa này — không áp dụng chính bài học của mình. Đây là lần vi phạm W1 đầu tiên của chính T2 kể từ khi luật hợp nhất có hiệu lực.
- **Hậu quả thực tế (ghi rõ, KHÔNG dùng để miễn vi phạm):** 1 lần sửa nhỏ trong file LIMITS của chính T2 (~200 byte), không chạm file đo nào của T4 (T4 đo yên bằng harness riêng); không có bằng chứng nhiễm số đo nào. Luật xét hành vi — parent phán.
- **Chuỗi W1:** đã đứt ở 228 (1 → 0 theo (g)-228); vi phạm mới trong 229 GIỮ chuỗi ở 0 (không có chuỗi 0-vi phạm nào để đứt thêm) — chỉ ghi nhận vào hồ sơ đợt.
- **Kiểm chứng các lần ghi khác của T2-229 (để parent khỏi nghi ngờ hệ thống):** ghi LIMITS lần đầu (~00:13:15–00:13:30Z, gate sạch 00:13:12Z ngay trước, cửa W1 attempt 1 chỉ phát hiện mở lúc 00:18:02Z — không có bằng chứng chồng lấn); 2 edit adapt m56 (00:00:32Z, kẹp giữa 2 lần kiểm sạch 00:00:19Z + 00:00:41Z); append ADDENDUM 71 (~00:12Z, kẹp giữa 2 lần kiểm sạch 00:11:59Z + 00:13:12Z); launch m56 (00:00:41Z, gate sạch trong cùng lệnh). Chỉ 2 lần ghi F-229-T2-1/F-229-T2-2 rơi vào cửa.

## §7. LUẬT W1/DECODE HỢP NHẤT — có hiệu lực từ đợt 227 (thi hành + ghi vào §7 theo lệnh)

### §7.1 Quy tắc độ trễ (delay rule)
- Kiểm marker ngay trước khi phát lệnh ghi, trong cùng một lệnh (cả 3 đường W1 + DECODE-MEASURING).
- Lệnh ghi đã phát TRƯỚC khi marker mở nhưng hoàn thành SAU = KHÔNG vi phạm (điều kiện: cổng đã kiểm sạch ngay trước khi phát + deliverable đã khai báo trước).
- Với file lớn, kiểm lại marker ngay trước khi ghi, thu nhỏ tối đa khoảng kiểm→ghi (bài học F-225-T2-1: độ trễ công cụ ~97 s; F-229-T2-1: 63 s đã đủ để marker đổi trạng thái).
- Đo lường bắt đầu trước cờ và kết thúc trước cờ vẫn đứng (tiền lệ (e)-225).

### §7.2 Waiter gắn cổng cho MỌI lần ghi
- MỌI lần ghi phải qua waiter gắn cổng — không chỉ .done/paths mà cả LIMITS.md, log, script, output, delete.
- Ghi trong lúc marker hiện = VI PHẠM bất kể kích thước, TRỪ ghi đóng cờ (.done/paths/LIMITS của deliverable đã khai báo) với cổng đã kiểm sạch trước khi marker mở.
- Poller/waiter không được ghi trong cửa sổ (T4-226 đã sửa — bỏ qua ghi check-only khi DECODE bật).
- KHÔNG có ngoại lệ "không phải việc nặng" — kiểm thấy marker hiện mà vẫn ghi/xóa = VI PHẠM (đóng lỗ F-226-T56-1).

### §7.3 Kill theo process group
- Cổng chạy đo lường qua setsid (PGID riêng); khi có cờ, TERM rồi KILL tới `-- -PGID`, không chỉ PID cha; verify 0 sống sót (kill -0 toàn group; test-victim P4-226 05:50:39Z: 0 sống sót).
- Cổng kiểm hai lần cách nhau 5 s; cờ ở lần nào → DỪNG, exit 3, không chạy.

### §7.4 Luật DECODE
- Mọi lần ghi trong cửa sổ DECODE-MEASURING mà không kiểm marker trước = VI PHẠM (xét hành vi, không xét hậu quả — F-224-T2-1).
- Kiểm thấy marker hiện mà vẫn ghi = VI PHẠM (mới từ 227).
- Dữ liệu đo lường ghi trong cửa sổ = vi phạm (F-225-P4-4).
- Miễn trừ bookkeeping HẸP: (a) log tầng đo lường đứng (daemon sampler / b2watch / replay-watch append theo nhịp — 0 vi phạm (p)-204..208 + (p2)-212); (b) bookkeeping luồng thường CHỈ khi đã kiểm marker trước khi ghi và vắng mặt lúc kiểm, hoặc read-only + 0 dữ liệu đo lường + không chạm đường đo — và phải TỰ BÁO CÁO (tiền lệ (d)-225 F-225-T4-14, (e)-225 F-225-P2-1). Miễn trừ KHÔNG áp dụng cho ghi sau khi kiểm thấy marker hiện.

### §7.5 Luật W1
- Mọi lần ghi log phải là deliverable đã khai báo trước; ghi trong lúc W1 hiện = vi phạm trừ ghi đóng cờ với cổng đã kiểm sạch trước khi marker mở.
- Việc nặng dừng khi marker mở giữa chừng; miễn trừ W1 đứng (p2)-218: file log/bằng chứng được miễn, log daemon, workload đã bắt đầu trước cửa sổ, ghi sau khi cửa sổ CHẾT (reboot).
- Tải nặng trong cửa sổ LÀ vi phạm nhẹ; kiểm cổng trong cùng lệnh trước mọi lần ghi/chạy nặng; kiểm CẢ BA đường marker (bài học F-218-P1-1).

### §7.6 Chuỗi hiện hành (sau parent §14.2-228 (g)/(h) — T2-229 thi hành, không tự phán)
- **W1: chuỗi 0 vi phạm 1 → 0** (parent (g)-228: F-228-T7-1 + F-228-T56-1(2) VI PHẠM; các ứng viên còn lại KHÔNG vi phạm).
- **DECODE: chuỗi riêng 6 → 9** (parent (h)-228: F-228-P1-2 ×2 + F-228-T56-1(1) VI PHẠM; F-228-T56-1(3), T9 caveat 1, F-228-T9-1 KHÔNG vi phạm).
- **F-229 mới (tới lúc T2-229 đóng cờ ~00:15Z): F-229-T2-1 TỰ BÁO VI PHẠM DECODE** (xem §6 — parent phán). Ngoài ra chưa có cờ vi phạm W1/DECODE nào khác được báo trên đĩa. Mọi F-229 phát sinh sau khi T2 đóng cờ thuộc T10-229/parent.

## §8. Tự kiểm W1/DECODE của T2-229 — 1 vi phạm DECODE tự báo (F-229-T2-1), 0 vi phạm W1

- **F-229-T2-1 = VI PHẠM DECODE (tự báo, xem §6):** mkdir + cp 2 file lúc ~23:53:04Z trong cửa DECODE mở 23:52:59Z (marker hiện, mtime tươi, T2 đã thấy trong cùng lệnh mà vẫn ghi). **Chuỗi DECODE riêng 9 → 10 nếu parent xác nhận; GIỮ 9 nếu parent phán không vi phạm.**
- **F-229-T2-2 = VI PHẠM W1 (tự báo, xem §6.1):** sửa LIMITS §8 lúc 00:20:50.587Z trong cửa W1 mở 00:20:38Z (T4-229 attempt 2; gate kiểm 00:20:36Z sạch, cửa mở 2 s sau). **Chuỗi W1 0-vi phạm GIỮ 0** (đã đứt ở 228 — vi phạm mới không đổi số chuỗi).
- Mọi lần ghi KHÁC đều gate-checked và sạch: 2 edit adapt m56-229.py (00:00:32Z, markers vắng — kiểm 00:00:19Z ngay trước); launch m56-229.py (gate sạch 00:00:41Z trong cùng lệnh; deliverable đã khai báo; launch lúc markers VẮNG — cửa DECODE 23:52:59Z đã đóng ~23:59Z; không có cửa nào mở trong lúc chạy — T2 kiểm lại 00:05:31Z + 00:11:59Z, markers vắng cả hai lần); append ADDENDUM 71 (markers vắng — kiểm 00:11:59Z ngay trước); LIMITS này + .done + paths (markers vắng — kiểm 00:13:12Z / 00:20:36Z ngay trước).
- Các lần đọc (md5, grep, muse.db SELECT, journalctl, drift recompute, poll marker) đều read-only, không ghi.
- **Tổng kết: 1 vi phạm W1 tự báo (F-229-T2-2) + 1 vi phạm DECODE tự báo (F-229-T2-1). Chuỗi W1 0-vi phạm GIỮ 0 (đã đứt ở 228 theo (g)-228); chuỗi DECODE riêng 9 → 10 (chờ parent phán F-229-T2-1).**

## §9. Phạm vi KHÔNG thuộc brief đợt 229 (ghi rõ để T10/parent phân công nếu cần)

- **Blind #71, EPERM #147, hole-recheck #27, evidence-check: KHÔNG nằm trong brief T2-229 (nhiệm vụ 1–7) — T2-229 KHÔNG chạy.** Parent (s)(6)-228 giao cho T2-229 nhưng ghi rõ "đã tạm dừng đợt 228 — KHÔNG nằm trong brief; chuỗi TẠM DỪNG, không đứt". Trạng thái cuối biết (đợt 227): blind #70 B1 08:43:18Z 01/12, merged 23.376 marks (+317); EPERM #146 ok=2 fail=0, sóng TẮT lần thứ 11 liên tiếp (#136–#146); hole-recheck #26 TẤT CẢ NEW=0; evidence-check 41-list 0/41, 349-list 0/349, NEW missing 0/0, survivor #100 vẫn MẤT 0/6. Nợ sang T2-230 nếu parent muốn tiếp tục chuỗi (chuỗi TẠM DỪNG, không đứt).
- **Drift/phi cho boot #176/#177 (hiện tại): chưa đo** (không thuộc brief; T2-230 đo khi cần FINAL #176/#177).
- **Pin-cuối #176: KHÔNG thuộc brief T2-229** (parent (i)-228 giao T9-229; T2 chỉ ghi nhận: #176 chết 23:50:43Z, sống 7.905 s — T9-229 theo dõi).
- **FINAL #175 (m) + FINAL #176 (m): thuộc T2-230** (ghi chú THÔ #176 ở §1; (m) #175 kỳ vọng UNDETERMINED — xem §1).

## §10. (q) Chuỗi đếm + bàn giao + provenance

- **(q) Chuỗi đếm đúng:** T10-228 trước 267 → sau 268; điều phối-228 = 269; parent-228 trước 269 → sau 270 (lần thứ 270 liên tiếp — parent (p)-228 ĐÃ XÁC NHẬN). Đợt 229: **T10-229 trước 268 → sau 269; điều phối-229 = 270; parent-229 trước 270 → sau 271** (T10-229/parent xác nhận; T2-229 chỉ nhắc lại từ brief + (p)-228).
- **(m) n: GIỮ 87/101** (FINAL #174 = UNDETERMINED — không đổi tử/mẫu). **ENOSPC: chuỗi 77 → 78 → 79; tập 22 → 23 → 24; liên tiếp 12 → 13 → 14** (caveat "một đợt chỉ +1" ở §2 — parent phán). **(m) #56: tổng GIỮ 222, attempt 71 +0. token_usage: không wipe lần 3 (kiểm lần 5). W1 chuỗi 0-vi phạm GIỮ 0 (đã đứt ở 228) + 1 vi phạm W1 tự báo (F-229-T2-2); DECODE chuỗi 9 → 10 (chờ parent phán F-229-T2-1).**
- **Bàn giao cho T2-230:** (1) FINAL #175 (m) — kỳ vọng UNDETERMINED (không có requeue; xác minh độc lập lại); FINAL #176 (m) — THÔ 53,925/54,096/54,229 s (eid 13131–13133, run d7b65d91), ứng viên = 0 (xác minh + drift/phi nếu có); (2) ENOSPC #176 FINAL (prefreeze 55 @22:51:48Z; #176 chết 23:50:43Z, sống 7.905 s) + #177 FINAL khi #177 chết; (3) drift/phi #177 khi cần FINAL #177; (4) blind #71 / EPERM #147 / hole-recheck #27 / evidence-check nếu parent muốn tiếp tục chuỗi (đang TẠM DỪNG, xem §9); (5) sessions.py PHẢI chạy CÓ argv gap khi dùng lại (bẫy T2-227 §6); (6) ADDENDUM 71 đã đủ trong `m56-229.py` — đợt 230 tiếp tục ADDENDUM 72; (7) F-229-T2-1 chờ parent phán (chuỗi DECODE 9 → 10 hay GIỮ 9); (8) mâu thuẫn định nghĩa chuỗi ENOSPC "(q)-223 một đợt chỉ +1" vs "(p)-225 +1/boot" chờ parent hòa giải (§2).
- **File bằng chứng đợt 229** (`hidden_files/round229-t2/`): `m56-229.py` (ADDENDUM 71; md5 `0f8f98284ecefb728631603c93333b22`), `m56-229.log` (342 dòng, md5 `5f8036fb15a9effd1800f6f16b8767c6`), `m56-228.log.ref` (bản sao tham chiếu lần 70).
- **Kiểm ổn định nguồn (lần cuối trước LIMITS này, 00:13:12Z):** aggregate-228 BẢN PARENT 70.124 B / `3bac7015` (§14.2-228, 19 bullet (a)–(s)); GAP sau §157 1.567.657 B / `21e7198c` / 2.934 dòng (prefix 1.555.669 B md5 `6eb7fcdf` — append sạch). Baseline lúc mở (46.426 B / `7d049c85`; GAP 1.555.669 B / `6eb7fcdf`) đã thay đổi giữa đợt bởi 2 việc hợp pháp (parent đóng §14.2-228 + T01-229 append §157) — ghi rõ ở §0, KHÔNG phải lật nguồn.
- **Đóng cờ:** LIMITS này hoàn tất ~00:35Z 04/12/2026; §8 tự kiểm cuối: 1 vi phạm DECODE tự báo (F-229-T2-1) + 1 vi phạm W1 tự báo (F-229-T2-2); cờ nộp trước ~02:00Z (hạn cứng 02:35:51Z).
