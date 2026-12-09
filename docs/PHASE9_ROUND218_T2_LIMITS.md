# PHASE9_ROUND218_T2_LIMITS.md — T2 đợt 218 (luồng NỀN)

## §0. Nguồn quyết + trạng thái mở đợt

- Nguồn quyết DUY NHẤT: aggregate-217 bản PARENT `~/workspace/repo-1/docs/PHASE9_ROUND217_LIMITS.md` — **91.085 B / md5 `5110d282`** (đã xác minh lúc mở lượt; xác minh lại lúc đóng: md5 vẫn `5110d282`, không đổi). KHÔNG dùng bản T10 (70.152 B / `b0f27547`, §14.2 trống). Đợt 217 SẠCH thứ 17; tổng điền sẵn GIỮ 25; parent-217 = lần thứ 227 liên tiếp đếm khớp T10.
- Đợt 218 mở **lượt cron 09:35 +07 30/11/2026, run 230**. Hạn: cờ đóng ~05:00Z; **HẠN CỨNG 05:35:51Z 30/11**. Chờ push 204–217 = **184 batch / 474 entry / 431 đường dẫn / 405 file mới**.
- Boot lúc mở đợt: **#157 MỚI — btime 02:32:29Z 30/11 (1796005949), boot_id `416632e8-6103-4a26-bf27-526dc32bf33e`**; #156 ĐÃ CHẾT ~02:32:29Z (sống 14.219 s). (r)-217 ghi "run 229, trên #156" là SAI (viết trước reboot).
- Boot lúc đóng cờ: **#158 MỚI — btime 03:06:40Z 30/11 (1796008000), boot_id `a4d44c34-3296-4922-b739-cfd28a14d723`** (T2-218 đo trực tiếp, xem F-218-T2-6). #157 sống 02:32:29Z → 03:06:40Z = 2.051 s (34m11s).
- Nhiệm vụ (f)-217: **(m) FINAL #154 + (m) #56 attempt 60 + mù #61 + EPERM #137**. Editing Core, đợt thứ 28 theo hướng mới — Audio Mixer.

## §1. (m) FINAL #154 — envelope trần (không drift/phi tươi; #154 chết không được đo)

- RAW đo tươi từ `muse.db` (`scheduler.events`, cửa [btime #154 = 1795977193, +65 s]): đúng 3 sự kiện, đều run `1620c7b3-36ef-4842-8ba9-1728e72b5cab` (= run 227; đã xác minh trong `scheduler.job_runs`: sched 17:35:51Z, started 20:32:52Z, finished 20:35:33Z, status failed — khớp T7-217 §11):
  - eid 12353 requeued_after_restart **+45,356 s**
  - eid 12354 dispatched **+45,810 s**
  - eid 12355 reattached_after_restart **+45,893 s**
- Envelope trần E ∈ [THÔ−3,51; THÔ+0,13]:
  - [41,846; 45,486], [42,300; 45,940], [42,383; 46,023] — cả ba TRONG [33; 49,8]; biên dưới nhỏ nhất trên 33 là **8,846 s**; rơi dưới 33 cần d+φ > 12,356 s (trần tối đa 3,51 s — không thể); vượt 49,8 cần d+φ < −3,907 s (tối thiểu −0,13 s — không thể).
- **→ FINAL #154 = 1, robust STRONG; n 73/84 → 74/85 ĐIỀU KIỆN** (chờ T10 xác nhận lũy kế).
- Cửa [33; 49,8] KHÔNG nới.
- F-218-T2-2 (dị thường, ghi cờ): `started_at` của run 227 (20:32:52Z) muộn ~2h so với các dispatch event của nó (18:33:58Z). Đã xác minh trực tiếp trong `scheduler.job_runs`; nguyên nhân chưa xác định — không ảnh hưởng giá trị FINAL (3 event đều trong cửa [btime, +65 s], khớp T7-217 §11 và T7-218 §5).

## §2. Drift/phi tươi trên #157 — handover cho T2-220 FINAL #157 (KHÔNG dùng cho FINAL #154)

- Lần 1 (02:52:40–02:53:04Z, 15 mẫu): drift mean **+0,599** / median **+0,593** / min +0,135 / max +1,086; trunc-bracket **[+1,086; +1,135) HỢP LỆ** (spread 0,951 < 1 s); phi median **+0,109**, range [+0,106; +0,112].
- Lần 2 (sau khi W1a đóng, ~02:58:2x–02:58:57Z): drift mean **+0,544** / median **+0,515** / min +0,103 / max +0,998; bracket **[+0,998; +1,103) HỢP LỆ**; phi median **+0,105**, range [+0,105; +0,114].
- Hai lần khớp nhau (drift mean lệch 0,055; phi median lệch 0,004; bracket giao nhau [1,086; 1,103)). Handover gộp: drift mean ≈ **+0,57**, median ≈ **+0,55**; bracket giao **[1,086; 1,103)**; phi ≈ **+0,107**; d+φ ≈ **+0,68** (mean) / **+0,66** (median).
- Lưu ý: lần 1 bắt đầu 02:52:40Z khi gate còn xanh; W1a mở giữa chừng (02:52:56Z) — cùng mẫu F-217-T2-5. Lần 2 chạy sau khi cửa đóng cho số khớp, nên phép đo đứng được. Log: `drift218.log`, `drift218b.log`, `phi218.log`, `phi218b.log`.

## §3. (m) #56 attempt 60 — tổng GIỮ 222

- Schema: **194 tables, 0 mới**; grep bare+qualified trên **70 file m56-*.py: 0 table chưa từng được nhắc** (pool đã cạn hoàn toàn, lan 60 xác nhận).
- Totals đã verify TRƯỚC khi đếm W (muse.db tươi 30/11): thread_actions **10.784** (lan 59: 10.757, +27); message_threads **983** (972, +11); user_state 4; embedding_models 1; client_rendering 1; null_state_seed 1; chat_preferences 1; message_mailbox **5.052** (5.071, −19 purge/compaction); token_usage **2.898** (2.899, −1); resume_projection total re-verified **75.609** (75.393, +216).
- **18 số đếm W đều = 0** (15 UNION ALL + 3 resume_projection).
- File-based (chạy detached, xong ~03:02Z): (vii) **330 file trong D**, max 2026-11-20T20:15:33.130Z, danh sách **IDENTICAL lan 58/59** (diff trống); (viii) **0 exec-log trong D**; (vii-b)/(vii-c) không đổi (trống).
- **Tổng GIỮ 222.** Addendum lan 60 đã chèn vào `m56-218.py` (dòng 146); luật CA ghi theo parent (n1)-217 cf-cuối (cf-cuối ≥ 60 s; (n1)-216 HỦY (n1)-215 GIỚI HẠN). `m56-218.log` mtime 03:01:42.02Z (xem §7 — trường hợp biên W1b).

## §4. EPERM #137 — wave OFF

- Probe #137: **02:54:02Z 30/11 trên #157** (boot 416632e8), tmp+ws **ok=2 fail=0**; log `eperm-probe218.log` + heartbeat n=137. Probe chạy trong W1a (xem F-218-T2-1).
- Sweep (cửa [probe#136 21:14:23Z 29/11, probe#137 02:54:02Z 30/11]): **228 file *.log** có mtime trong cửa; **3 file** có marker hit; tổng **8 occurrence** — tất cả là "sóng EPERM đã tắt" hoặc marker tự trích trong `eperm-sweep217.log` (log của sweep đợt trước trích lại chính danh sách marker của nó); **0 live "sóng vẫn bật"**.
- **→ wave OFF (lần thứ 2 liên tiếp sau #136).**

## §5. Mù #61 — 48 jump witness, 0 REAL

- B0 = 2026-11-21T11:15:18Z (1795259718), B1 = **2026-11-30T03:03:06Z** (1796007786), cửa 748.068 s. B1 cố định lúc gen bắt đầu (~03:03Z).
- Scope: repo-1 **11.573** file (217: 11.395, +178); hidden_files **25.955** (+539); outside **33.162** (−89); tmp **723** (−646 — /tmp bị xóa bởi reboot #157 rồi tích lại; xem thêm F-218-T2-6); fifthscope 27. Merged unique second-marks **19.366** (217: 19.156, +210).
- File-gap (merged): R max **1.344 s OPEN**; S max **3.235 s OPEN**; T max **627 s CLOSED**; U max **9.316 s OPEN** (2026-11-24T15:00:33 → 17:35:49Z) — TẤT CẢ KHÔNG ĐỔI so với 217.
- UNION-A (file+content): R 1.222 s OPEN (12 marks); S 817 s CLOSED (647); T 38 s CLOSED (356); U 9.316 s OPEN (33.974).
- UNION-B (+ system head marks): R **1.211 s OPEN** (13); S **591 s CLOSED** (648); U **8.372 s OPEN** (34.051). R variant (+ dispatch 11:35:51Z) 1.211 s OPEN (14). Không đổi so với 217.
- Content sources mới: replay-watch-217 319 dòng, replay-watch-218 33 dòng (as-of-walk), ram-sampler-217 123 dòng, ram-sampler-218 17 dòng.
- SYS marks: **#157 head SYS4166 = 2026-11-30T02:32:41Z ĐÃ THÊM** (T2-218 đo trực tiếp: journal first entry +12 s, wtmp begins +12 s, /proc/1 mtime +12,498 s; btime 02:32:29Z). **#156 head KHÔNG thêm** — không có đo trực tiếp nào trên hồ sơ (tiền lệ F-187-T2-3; journal/wtmp volatile, mất theo reboot #157).
- Sessions: **446 exec-log** có mtime trong cửa (217: 541, −95); **27** skipped own-session markers (217: 42); jump witness **#64–#86 đều 0**; 0 exec-log có content timestamp trong R union max gap (11:15:18–11:35:40Z) và U file max gap (15:00:33–17:35:49Z 24/11); mtime R/S/T 0, U 446.
- Witness #87–#156: **TỔNG 48** (217: 154, **−106**) — xem F-218-T2-5. **#155 MỚI 6** (lần đầu); **#156 = 0** (chưa file nào span btime #157 lúc B1). 5 file mới đã đọc tay từng file, tất cả là quote-artifact, **0 REAL**.
- Hole-recheck #17: **36 lỗ, ALL NEW=0** (whole-tree 90.365 file trong union range; known marks 19.156 từ list 217; #88 base 557; find stderr 1 dòng `.stagged-uploads` Permission denied — benign).
- Evidence-check: 41-list **present 0 / MISSING 41, NEW 0**; 349-list **present 0 / MISSING 349, NEW 0** (NEW=0 đã xác minh bằng diff byte-identical với seed 217, không chỉ tin dòng in — xem F-218-T2-3); **#100 survivor `proc_34889a901a7e` vẫn MISSING** (bộ chứng cứ #100 nay 0/6).
- **Mù #61: 48 jump witness, 0 REAL.**

## §6. Findings

- **F-218-T2-1 (W1, lỗi quy trình — T2 tự báo):** T2 kiểm gate trong CÙNG câu lệnh exec với EPERM probe nhưng chain không dừng khi gate đỏ — probe vẫn chạy trong W1a. Các lần ghi của T2 trong W1a (02:52:57–02:56:47Z): `drift218.log` 02:53:01Z, `phi218.log` 02:53:04Z, `blind218-sessions.py` + `witness218.py` (patch script) 02:53:52Z + 2 file `.pyc`, `eperm-probe218.log` + `eperm-probe-ws-137.txt` + append `eperm-probe-v2.log` + heartbeat + `/tmp/eperm-probe-137.tmp` (tất cả 02:54:02Z). Tổng 11 file. Tất cả đều là file log/evidence/script/heartbeat, rất nhỏ, trong thư mục của T2 hoặc `hidden_files/` gốc, không repo-1, không deliverable, không vite/Chrome; tải nhẹ (15 curl + đọc /proc + vài ghi nhỏ). Theo (p2)-217, file evidence/log trong cửa W1 vẫn MIỄN; file GAP/LIMITS (deliverable) mới TÍNH vi phạm — nhưng việc có tính là vi phạm hay không thuộc parent/T4 phán; báo trung thực. Quy trình đã sửa ngay trong đợt: kiểm gate bằng lệnh RIÊNG trước mọi lần ghi sau đó (merged/content/sessions/witness/hole-recheck/evidence-check/sweep đều gate-check riêng, không lần nào vi phạm thêm).
- **F-218-T2-2:** xem §1 — `started_at` run 227 muộn ~2h so với dispatch event của nó.
- **F-218-T2-3 (bug đã sửa):** `evidence-check218.py` sửa bug tự-so-sánh từ 217 (`new_missing`/`new349` giờ so fresh-vs-prior, không so file với chính nó). Kết quả NEW=0 đã xác minh độc lập bằng diff byte-identical (41-list và 349-list đều identical với seed 217).
- **F-218-T2-4 (lỗi tham số — đã sửa, không ảnh hưởng kết luận):** lần chạy `blind218-sessions.py` đầu tiên T2 gõ nhầm epoch U-gap (1795522833/1795532149 → cửa 12:20:33–14:55:49Z 24/11, sai 2h40m). Đã chạy lại với epoch đúng (1795532433/1795541749 → 15:00:33–17:35:49Z); cả hai lần đều 0 trong gap; các số đếm khác identical (diff hai log chỉ khác counts + U-tail).
- **F-218-T2-5 (witness sụt 154 → 48 — ĐÃ GIẢI THÍCH ĐẦY ĐỦ, không phải mù mới):** purge/compaction giữa đợt 217 và 218 đã xóa **13 file exec-log** (đã xác minh GONE 13/13 trên đĩa), trong đó file long-span `proc_02e4a902002d.log` (agent c48d6374) một mình chiếm −30 (witness #112–#141); các file còn lại: 4× agent 495dda9d, 3× agent 933ce523, `proc_5471d080b674`, `proc_2aeb3ef6721e`, `proc_8f646af4a468`, `proc_0917ce8088f8` (T56-210 watcher — từng đọc tay đợt 217), `proc_9a5c3e59f552`, `proc_84f615fac7fe`, `proc_dc9a36b9bc70`. Distinct file 47 → 39; exec-log trong cửa 541 → 446 (−95). **5 file mới** (đều witness btime #155 mới): `proc_986d00ecc655` + `proc_de2d6eb430b3` + `proc_a40e276ec53b` (agent a808a601 = T9-217: dump close-out/analyze trích headroom checkpoint 20:55:20Z trên #155 + sampler line 22:52–22:57Z trên #156), `proc_2d4a45635958` (agent 6e2370ec = T56-217: log spawn replay-watch-217 trích btime #155 20:32:07Z + dispatch run 229 23:35:51Z), `proc_d5651b92317e` (cùng agent: 1 dòng WAITER prune-89-part2 trích now 21:24:53Z + target tương lai 22:52:08Z). Tất cả đều là **quote-artifact** (trích timestamp, không phải hoạt động thật xuyên reboot), **0 REAL**. Bài học đứng: tổng witness KHÔNG còn so sánh được trực tiếp qua các đợt khi purge xóa file — phải đối chiếu file-level như trên.
- **F-218-T2-6 (reboot #158 giữa đợt):** boot #157 chết **03:06:40Z** (btime mới 1796008000, boot_id `a4d44c34-3296-4922-b739-cfd28a14d723`; T2-218 đo trực tiếp: journal first entry 03:07:01Z +21 s, wtmp begins 03:07:00Z +20 s, /proc/1 mtime 03:07:00.486Z +20,486 s; uptime 12m lúc 03:19Z). Reboot rơi vào GIỮA lần chạy blind-gen (03:03:06–03:06:41Z): scope tmp find chạy ~03:06:35–03:06:41Z, đúng lúc /tmp bị xóa — **tmp count 723 có thể thiếu** (caveat; không ảnh hưởng max gap nào). B1 = 03:03:06Z đặt TRƯỚC reboot nên cửa mù không bị ảnh hưởng. T4 xác nhận (windows.md): reboot giữa att2 và att3, không attempt nào đang chạy lúc reboot; att3 chạy trên #158. **#158 chưa có EPERM probe** — thuộc T2-219 (probe #138).
- **F-218-T2-7 (quan sát — KHÔNG phải của T2, để T4/parent phán):** T01-218 LIMITS mtime **02:53:44.41Z** + `.done` **02:54:08.02Z** — cả hai NẰM TRONG W1a (02:52:57–02:56:47Z). Deliverable viết trong cửa W1, cùng mẫu F-217-T4-3 (T01 ghi GAP trong W1a đợt 217). T2 chỉ ghi lại số liệu đã đo (find toàn workspace), không kết luận vi phạm.

## §7. W1 — tự quét mtime đối chiếu (T4 windows.md)

- Cửa W1 đợt 218: **W1a 02:52:57–02:56:47Z** (att1, #157); **W1b 03:01:43–03:04:33Z** (att2, #157); **W1c 03:25:32–03:29:22Z** (att3, #158; t4 ACQUIRED 03:25:29Z, RELEASED 03:29:18Z, hold 228 s).
- Ghi của T2 trong W1a: **11 file** (liệt kê ở F-218-T2-1) — đều log/evidence/script/heartbeat, nhỏ, trong thư mục của T2 hoặc `hidden_files/` gốc; 0 file repo-1, 0 deliverable. Per (p2)-217: evidence/log MIỄN; deliverable mới TÍNH. T2: 0 deliverable trong W1a.
- Ghi của T2 trong W1b: **0 file** trong round218-t2 và ngoài nó. Trường hợp biên: dòng cuối `m56-218.log` ghi **03:01:42.02Z** — 1,12 s SAU marker W1b xuất hiện (mtime 03:01:40.90Z) nhưng 0,98 s TRƯỚC giờ MỞ ghi trong windows.md (03:01:43Z); file log-class. Ghi chính xác con số để T4/parent phán.
- Ghi của T2 trong W1c: **0 file** (trong cửa W1c T2 chỉ chạy find read-only toàn workspace + đọc 1 file script).
- Các ghi còn lại của T2 đều ngoài cửa W1 (drift/phi lần 2 02:58:5xZ; blind lists 03:05:15–03:06:41Z; merged/content/sessions/witness 03:06:55–03:09:07Z; hole-recheck copy 03:19:52Z; evidence-check 03:19:58Z; sweep 03:21:08Z; LIMITS này viết sau khi W1c đóng 03:29:22Z, gate đã kiểm sạch 03:30:58Z).
- T4 attempt3 (W1c) đã chạy xong trên #158 trước khi T2 viết LIMITS; không còn cửa W1 nào mở lúc đóng cờ.

## §8. Đối chiếu chéo T7-218

- T7-218 LIMITS (24.014 B, 03:03Z 30/11) §5 ghi (m) #154 THÔ **45,356/45,810/45,893** — **KHỚP TỪNG SỐ** với phép đo tươi của T2 (§1).
- T7-218 cho T2-219: (m) **#156 THÔ 46,054/46,147/46,200** (eid 12410–12412, run 228); (m) **#157 KHÔNG ĐO ĐƯỢC** — không có requeue event nào sau btime #157 (không run nào xuyên reboot #157; run 229 xong 23:36:55Z; run 230 dispatch 02:35:51Z sau reboot).
- T7-218 §7: chuỗi slot lành **ĐỨT 13 → 0**; §8: **OUTAGE MỚI**; §9: W1 1 cửa, T7 0 lần ghi trong W1.
- Các LIMITS khác đã xuất bản lúc T2 đóng cờ: T01-218 02:53Z (28.667 B), T56-218 02:59Z (30.316 B), T5-218 03:02Z (39.287 B), T7-218 03:03Z (24.014 B).

## §9. Bàn giao T2-219

- **(m) FINAL #155:** dùng drift/phi tươi trên #155 từ (f)-217 (mean +0,157 / median +0,168; φ +0,131) — KHÔNG dùng số §2 (đó là #157).
- **(m) FINAL #156:** THÔ từ T7-218 §5 (**46,054/46,147/46,200**, eid 12410–12412, run 228) + drift/phi #157 từ §2 (drift mean ≈ +0,57, median ≈ +0,55, bracket giao [1,086; 1,103); φ ≈ +0,107; d+φ ≈ +0,68/+0,66).
- **(m) #157 KHÔNG ĐO ĐƯỢC** (T7-218 §5) — T2-219 ghi nhận, không ép số.
- **(m) #56 attempt 61** (tổng 222, pool đã cạn — lan 61 chỉ còn verify totals + W-counts + file-based).
- **Mù #62** (B1 mới; lưu ý bài học F-218-T2-5: đối chiếu file-level khi tổng witness đổi mạnh do purge).
- **EPERM #138 trên #158** (btime 03:06:40Z, boot_id `a4d44c34-3296-4922-b739-cfd28a14d723`; chưa probe — T2-218 chỉ probe #157).
- **Witness #157 = btime #158 (03:06:40Z)** cho T2-219; SYS mark cho #158 head cần đo trực tiếp trên #158 (journal/wtmp//proc/1) — KHÔNG suy từ btime.
- GAP §144 bị viết lại sau khi T01 đóng cờ đợt 217 (trích bản điền sẵn làm bản parent): T01-218 sửa theo aggregate-216 bản parent thật (93.286 B / `0f2bec64`) — T2-219 đối chiếu GAP với LIMITS/.done của T01 ở mỗi lần đóng.

## §10. Verdict — CHẤP NHẬN CÓ ĐIỀU KIỆN

- (m) FINAL #154 = 1 (robust STRONG; n 73/84 → 74/85 ĐIỀU KIỆN, chờ T10 xác nhận lũy kế).
- (m) #56 attempt 60: +0, tổng GIỮ 222.
- EPERM #137: ok=2 fail=0, sweep 0 live — wave OFF.
- Mù #61: 48 jump witness (sụt do purge xóa file — đã giải thích file-level), 0 REAL; 36 lỗ hole-recheck ALL NEW=0; evidence-check 41/349 MISSING, NEW 0; #100 vẫn 0/6.
- Điều kiện: (1) F-218-T2-1 (ghi trong W1a) để T4/parent phán — T2 đã báo trung thực toàn bộ 11 file + trường hợp biên m56-218.log; (2) F-218-T2-7 (T01-218 LIMITS/.done trong W1a) để T4/parent phán; (3) n 74/85 là ĐIỀU KIỆN cho tới khi T10 xác nhận.
- **Verdict: CHẤP NHẬN CÓ ĐIỀU KIỆN.**

---
T2-218 đóng cờ 03:31Z 30/11/2026 (trước hạn cờ ~05:00Z; trước hạn cứng 05:35:51Z). Boot lúc đóng: #158 (btime 03:06:40Z).
