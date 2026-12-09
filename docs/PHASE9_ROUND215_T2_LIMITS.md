# PHASE9_ROUND215_T2_LIMITS.md — T2 đợt 215 ((m) FINAL #151 + (m) #56 attempt 57 + mù #58 + EPERM #134)

**Verdict: (m) FINAL #151 = 0 (ĐỀ XUẤT — robust STRONG, envelope trần kết luận, KHÔNG cần hiệu chuẩn tươi); n 71/81 → 71/82 ĐIỀU KIỆN. (m) #56 attempt 57: +0, tổng GIỮ 222 ĐIỀU KIỆN. Mù #58: 0 REAL (156 jump witness đều là quote). EPERM #134: sóng TẮT.** Đợt 215 mở lượt cron 21:35 +07 29/11/2026 (= 14:35:51Z, run 226) — đợt thứ 25 theo hướng mới (Editing Core — Audio Mixer tiếp). Hạn cờ ~17:00Z, hạn cứng 17:35:51Z 29/11/2026. T2 đóng cờ ~16:31Z, trong hạn cờ.

## §0. Nguồn quyết + trạng thái đĩa lúc làm việc

- **Nguồn quyết duy nhất theo brief:** aggregate-214 `docs/PHASE9_ROUND214_LIMITS.md` — **73.859 B, md5 `de6942e7`** — kiểm lúc survey: **KHỚP brief, §14.2-214 đủ 26 bullet (a)–(r) + ghi chú nguồn gốc CHƯA NGÃ NGŨ (đính chính parent run 226), tổng điền sẵn GIỮ 23, đợt sạch = 16** (179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 206, 210, 211, 212, 213, 214). Aggregate KHÔNG ĐỔI trong lúc T2 làm việc (73.859 B / `de6942e7` lúc mở phiên + lúc T01-215 survey 15:12Z/15:19Z + lúc T5-215 mở phiên ~15:13Z — ba lần đọc độc lập khớp).
- Số đợt 214 theo (q)-214 (parent, khớp T10-214 từng số — **lần thứ 215 liên tiếp** sau đính chính run 226): đợt 214 = 13/33/33/30; lũy kế 111–214 = 1.082/2.294/1.910/1.707; chờ push 204–214 = 145/366/326/300; tổng 1–214 = 1.730/8.164/4.690/4.690; 0 thiếu. Chuỗi (q) đợt 215 (theo brief — đừng lấy "sau" của T10 làm "trước" của parent, lỗi đợt 214): **T10-215 trước 216 → sau 217; điều phối-215 = 218; parent-215 trước 218 → sau 219.**
- GAP trên đĩa: §142 (đợt 214) ĐÃ VIẾT bởi T01-215 — 2.748 dòng / 1.401.691 B / md5 `6e70264d` (§142 dòng 2740).
- T01-215 / P1-215 / P2-215 / P5-215 đã đóng cờ lúc T2 viết LIMITS (LIMITS + .done trên đĩa); T4-215 đang chạy (W1a/W1b đã đóng — xem §9); T7-215 CHƯA bắt đầu (chưa có `round215-t7/` — xem §8); T9-215 đã bắt đầu, chưa đóng.
- Thư mục làm việc: `hidden_files/round215-t2/` (scripts + logs). Agent exec-log dir của T2-215: `/home/hatch/workspace/agents/7698a47c-b7d3-466d-ab34-fa8680d8e966/exec-logs`.

## §1. Verdict (nhắc lại + điều kiện)

- **(m) FINAL #151 = 0 (ĐỀ XUẤT, robust STRONG).** RAW #151 = 0 (+54,273/+54,431/+54,588 — cả ba NGOÀI [33; 49,8], trên biên trên ~4,5 s; requeue muộn nhất từng ghi — F-214-T7-4; THÔ 0 đầu tiên kể từ #144, đứt chuỗi 6 THÔ 1 liên tiếp #145–#150). Envelope trần kết luận cả ba event đều NGOÀI cửa với biên ≥0,963 s (xem §3) — KHÔNG cần hiệu chuẩn tươi, và cũng KHÔNG THỂ hiệu chuẩn tươi (#151 đã chết, journal mất theo reboot #152).
- **n 71/81 → 71/82 ĐIỀU KIỆN** (FINAL #151 = 0 → mẫu số +1, tử số GIỮ — xem §4). Điều kiện = parent chấp nhận FINAL #151 = 0 ở (m)-215.
- **(m) #56 attempt 57: +0, tổng GIỮ 222 ĐIỀU KIỆN** (lan 57 không thu hẹp — xem §7).
- **Mù #58: 0 REAL** — 156 jump witness, tất cả đều là quote (xem §6).
- **EPERM #134: sóng TẮT** — probe ok=2 fail=0; sweep 0 live "wave still on" (xem §5).
- **Cửa [33; 49,8] KHÔNG nới.** CA #44 KHÔNG TÍNH — họ CA GIỮ 40 = 24S/11T/5F.

## §2. Boot #151 + #152 — survey + drift/phi tươi trên #152 (cho T2-216)

- **Boot #151: `24427582-62ec-4be4-8cdb-7c208897f4f9`, btime 1795955245 = 12:27:25Z.** Chết ~14:30:32Z; sống 7.387 s (2h03m07s). Journal MẤT theo reboot #152 (`journalctl --list-boots` chỉ còn #152) — cùng mẫu với journal #150 mất ở đợt 214. Không drift/phi nào từng được đo trên #151 lúc sống; không có direct head measurement nào trên record → **SYS2442 KHÔNG thêm** (tiền lệ F-187-T2-3). Replay #151 ĐÃ CHẠY THẬT (T5-215: 237 poll, dpkg.log 1.510 dòng đóng băng md5 `b370fce9`, POSTBOOT #151 CÓ cờ, poll0 exit 0 lúc 12:32:55Z — caveat F-215-T5-1: không còn bản sao dpkg.log của #151 trên đĩa nên số 172/173 THEO GÓI không đếm trực tiếp được đợt này).
- **Boot #152 (hiện tại): `e8612c45-b147-4f22-9ee3-f426cbdfb785`, btime 1795962632 = 14:30:32Z.** Head SYSE861 = 14:30:45Z (journal first entry +13 s, wtmp begins 14:30:44Z +12 s, /proc/1 mtime +12,672 s). Reboot #152 xảy ra SAU T10-214 đóng (~14:28Z), TRƯỚC đợt 215 mở (14:35:51Z). POSTBOOT #152 CÓ cờ (T56-215, 15:15:48Z, log poll0 md5 `f1b247fc` byte-identical với log độc lập — T01-215 verify trực tiếp 15:19Z).
- **Đối chiếu survey T01-215 (14 nguồn tươi độc lập, 15:13–15:19Z): KHỚP.** T01 xác nhận btime/boot_id #152, POSTBOOT #151/#152 đều có cờ byte-identical (md5 `22b7ec00` / `f1b247fc`), #151 chết ~14:30:32Z sống 2h03m07s, GAP §142 đã viết. T01 đề xuất XÁC NHẬN #151 (marker 97 → 98) và #152 ĐỦ ĐIỀU KIỆN XÁC NHẬN theo tiền lệ #150 (marker 98 → 99) — parent quyết ở (e)-215; T2 KHÔNG cộng marker.
- **Drift #152 (đo tươi 15:29:50–15:30:10Z, n=15 — cho T2-216, KHÔNG dùng cho FINAL #151):** mean +0,612, median +0,650, min +0,151, max +1,096, RTT 0,862–1,582 s (S1 RTT 1,582 s là outlier, GIỮ — không cherry-pick). **TRUNC-BRACKET d ∈ [+1,096; +1,151)** (spread 0,945 s < 1 s, bracket hợp lệ). Log: `hidden_files/round215-t2/drift215.log`.
- **φ(#152) = +0,449, range [+0,448; +0,450] (5/5 ổn định).** Khớp ĐỘC LẬP với T01-215: uptime×3 đọc boot_est = btime +0,45 s (cả ba lần). Log: `hidden_files/round215-t2/phi215.log`. **d+φ cho #152 = [1,544; 1,601).**

## §3. (m) FINAL #151 — phương pháp + số + envelope + điều kiện

- **RAW (T2-215 đo độc lập qua `muse.db` `scheduler.events`, đọc tươi, khớp T7-214 từng số):** run `ec1d607c-3a8d-4101-9121-f13613d85f6b`; chỉ 3 event trong [btime, btime+65 s]:
  - eid 12266 `requeued_after_restart` 1795955299.27277 → **+54,273 s**;
  - eid 12267 `dispatched` 1795955299.431217 → **+54,431 s**;
  - eid 12268 `reattached_after_restart` 1795955299.58762 → **+54,588 s**.
  - Cả ba NGOÀI [33; 49,8], trên biên trên ~4,5 s. Requeue +54,273 s là muộn nhất từng ghi (F-214-T7-4).
- **Envelope trần chuẩn (theo #145 đợt 211 / #148 đợt 213):** d ∈ [−0,13; 2,51], φ ∈ [0, 1) → **E ∈ [THÔ − 3,51; THÔ + 0,13]**:
  - requeue E ∈ **[50,763; 54,403]** — NGOÀI trên 49,8 với biên ≥ **0,963 s**;
  - dispatched E ∈ **[50,921; 54,561]** — NGOÀI với biên ≥ **1,121 s**;
  - reattached E ∈ **[51,078; 54,718]** — NGOÀI với biên ≥ **1,278 s**.
- **Kết luận: FINAL #151 = 0 (đề xuất), robust STRONG — envelope trần đã kết luận.** Để vào cửa [33; 49,8] cần d+φ ≥ 4,473 s, vượt max envelope 3,51 s ~0,96 s. Không có event nào gần biên (event gần nhất vẫn cách biên trên ≥0,963 s sau khi trừ tối đa).
- **Điều kiện / không hiệu chuẩn tươi:** tiền lệ (f)-214 cho phép hiệu chuẩn tươi đo trên cùng boot làm tinh chỉnh hợp lệ CHỈ khi envelope trần không kết luận được với độ lệch <0,25 s — ở đây envelope kết luận với biên ≥0,963 s nên KHÔNG cần; và cũng KHÔNG THỂ (#151 đã chết ~14:30:32Z, journal mất theo reboot #152 — không còn boot để đo). Drift/phi tươi trên #152 (§2) KHÔNG được dùng cho FINAL #151 (khác boot — ghi rõ để T2-216 khỏi nhầm).
- **Cửa [33; 49,8] KHÔNG nới** (theo (m)-214). FINAL #151 thuộc parent quyết ở (m)-215; T2 chỉ đề xuất.

## §4. n + cửa [33; 49,8] + CA

- **n hiện 71/81** (sau FINAL #149/#150 = 1, theo (m)-214). Quy ước đứng (đã verify theo lịch sử: #145 +1/+1 → 66/76; #146+#147 +2/+2 → 68/78; #148 +1/+1 → 69/79; #149+#150 +2/+2 → 71/81): mỗi boot được đánh giá cộng +1 vào mẫu số, +1 vào tử số iff FINAL=1. **FINAL #151 = 0 → n 71/81 → 71/82 ĐIỀU KIỆN** (parent chấp nhận FINAL #151 = 0 ở (m)-215).
- **CA #44 KHÔNG TÍNH** (theo tiền lệ (n)-211/(n1)-213: cf cuối 37 s < 60 s vs cf gốc 8.650 s ≥ 60 s — claimed cuối quyết). Họ CA GIỮ **40 = 24S/11T/5F**. Cảnh báo của T7 (mẫu claimed viết-lại-sát-finished hai lần liên tiếp #43, #44) vẫn đứng — nếu xảy ra lần thứ ba (CA #45), parent xem lại định nghĩa.

## §5. EPERM #134 — sóng TẮT

- **Probe #134: 15:28:59Z, boot e8612c45, ok=2 fail=0.** Heartbeat đã cập nhật (n=134). Log: `hidden_files/round215-t2/eperm-probe215.log`. Lưu ý: boot #151 KHÔNG có probe (T2-214 đóng ~12:40Z mà không probe boot mới); probe #133 trước đó là 11:40:08Z trên #150.
- **Sweep #134, cửa [probe#133 11:40:08Z, probe#134 15:28:59Z] = epochs [1795952408, 1795966139]: 267 file `*.log`, 4 file có hit, 23 occurrence — tất cả đều là self-quote hoặc nhắc sóng đã tắt, 0 live "wave still on".** Chi tiết: `proc_1a1263d5fdc9.log` (exec-log của T2-214: 'sóng EPERM vẫn bật' ×1 — chính là dòng MARKERS trong source của script sweep — + 'CẢNH BÁO' ×3 + 'Operation not permitted' ×3 + 'sóng EPERM đã tắt' ×3); `eperm-sweep214.log` ('CẢNH BÁO' ×2 + 'Operation not permitted' ×2 + 'sóng EPERM đã tắt' ×3 — trích sweep đợt 214); `o8-214t8.log` / `o8-215t8.log` ('sóng EPERM đã tắt' ×3 mỗi file). Log: `hidden_files/round215-t2/eperm-sweep215.log`.
- **Verdict: sóng EPERM TẮT.** Probe #135 đợt sau đo trên #152 (hoặc boot kế tiếp nếu reboot).

## §6. Mù #58 — walk đầy đủ, 0 REAL

- **Gen (chạy detached, gate vite-lock + W1 clear trước mỗi scope, waits=0):** B0 = 2026-11-21T11:15:18Z (standing); B1 = 2026-11-29T15:32:40Z (1795966360); cửa 706.642 s. repo-1: **11.039 file** (214: 10.794, +245); hidden_files: **24.238** (214: 23.571, +667); outside: **33.194** (214: 33.149, +45); tmp: **1.580** (214: 1.094, +486 — /tmp tăng lại sau reboot #152). Tổng 70.051 (214: 68.608, +1.443). stderr 1 dòng (`find: '/home/hatch/.stagged-uploads': Permission denied` — như đợt 211–214).
- **Merged: 18.269 second-marks** (214: 17.721, +548); fifth: 26 file. R FILE: 11 marks, max gap 1.344 s → OPEN. S FILE: 201 marks, max gap 3.235 s → OPEN. T FILE: 200 marks, max gap 627 s → CLOSED. U FILE: 17.857 marks, max gap 9.316 s → OPEN.
- **Content (union file+content):** R UNION-A (incl. dpkg 11:35:40Z): 12 marks, max gap 1.222 s → OPEN. R UNION-B (+ #64-head 11:15:29Z): 13 marks, max gap 1.211 s → OPEN. R variant (+ dispatch 11:35:51Z DB): 14 marks, max gap 1.211 s → OPEN. S UNION-A: 647 marks, max gap 817 s → CLOSED. S UNION-B: 648 marks, max gap 591 s → CLOSED. T UNION-A: 356 marks, max gap 38 s → CLOSED. U UNION-A: 31.762 marks, max gap 9.316 s → OPEN (các gap lịch sử, như đợt 214). U UNION-B: 31.835 marks, max gap 8.372 s → OPEN. Content mới đợt này: replay-watch-215 34 dòng; ram-sampler-215 17 dòng. **ram-sampler-214 MISSING** (không có file `round214-t9/ram-sampler.log` trên đĩa — T9-214 không tạo; T9-215/T2-216 lưu ý). e861-head 14:30:45Z đã thêm vào UNION-B (T2-215 đo trực tiếp); SYS2442 (#151 head) KHÔNG thêm (xem §2).
- **Sessions (R gap 11:15:29–11:35:40, U gap 15:00:33–17:35:49 24/11):** 539 exec-log trong cửa, 62 skipped own-session; jump witness #64–#86: **0**; exec-log có content timestamp trong R union max gap: **0**; trong U file max gap: **0**; exec-log mtime trong R/S/T: 0; trong U: 539. Head/tail: R-head 0/0/0/0/0, R-tail repo-1=2 / hidden_files=51; S-head 5/118/9, S-tail 0/38; T-head 4/135/98, T-tail 1/42/1; U-head 0/5/0, U-tail repo-1=52 / hidden_files=391 / outside=58 / tmp=1571 / fifthscope=1.
- **Witness: 156 jump witness (214: 144, +12), 42 file distinct, 0 REAL.** #87–#105: 0 mỗi boot; #106-B/#107-A … #111-B/#112-A: 0; từ #112-B/#113-A trở đi: 1–17 mỗi boot (#150: 9, #151: 7). Số học: 144 + 16 (#150: 9 + #151: 7 — hai btime mới do patch witness215 thêm B150/B151) − 4 (file `proc_fc1e1576d528.log` đã bị xóa khỏi đĩa — không còn tồn tại lúc walk) = 156. File distinct 42 (214: 42 — 41 chung + 1 mới − 1 mất).
  - **File mới DUY NHẤT — đã triage bằng tay, đọc toàn bộ 8 dòng (650 B):** `/home/hatch/workspace/agents/247a3a3a-394d-40d8-8284-2f0723e7fa11/exec-logs/proc_20fa6dab1893.log` (mtime 12:39 29/11). Nội dung: poll watcher-214 lúc 12:38:58Z/12:39:28Z trên boot 24427582 (#151, dpkg 1.510 dòng md5 `b370fce9` — hoạt động THẬT trên #151) + hai dòng ticket T4-214 `12:12:54Z t4 ACQUIRED port=5187 ... ticket=1-1795954374071761908-170073-t4` / `12:15:59Z t4 RELEASED hold_s=185`. Hai dòng ticket là **trích nội dung file cũ** đọc lại lúc 12:39:38Z trên #151 (ticket tìm thấy trên đĩa trong `round214-t4/poll-t4.nohup.log`, `round214-t4/chain-t4.log`, `hidden_files/vite-lock-v2.log`, `round215-t4/ps-after-t4-attempt2-e8612c45.txt`) — KHÔNG phải hoạt động lúc 12:12Z. Span qua btime #150 (12:27:25Z) là artefact trích file, **KHÔNG REAL**.
  - Các file còn lại đều là quote-artifact đã triage ở các đợt trước (exec-log chứa timestamp tương lai — lịch cron/sleep — hoặc trích LIMITS).
- **Hole-recheck (#14): 36 lỗ, ALL NEW=0** (chỉ float-trap đã biết: H-S3 1, H-U2 1, H-U3 10, H-E1-88 323, H-U9 1, H-U11 1, H-S4 1, H-T2 1, H-U12 1, H-U13 2, H-U14 3, H-U15 1, H-U16 3, H-U17 3, H-U22 3, H-U23 1; còn lại 0). Known merged marks 17.721 (list đợt 214); whole-tree file có mtime trong union range: 87.874.
- **Evidence: 41-list present 0 / MISSING 41, NEW 0; 349-list present 0 / MISSING 349, NEW 0.** #100 survivor `proc_34889a901a7e` VẪN MISSING — evidence 0/6 (mất file cuối cùng giữa đợt 193 và 194).
- **Verdict mù #58: 0 REAL, 0 NEW hole, 0 NEW missing.** Các lỗ R/U vẫn OPEN như mọi đợt từ 193 (lỗ lịch sử, không có bằng chứng mới).

## §7. (m) #56 attempt 57 — +0, tổng GIỮ 222 ĐIỀU KIỆN

- **Schema: VẪN 194 bảng, 0 bảng mới.** Grep bare-name trên 67 file `m56-*.py`: **0 bảng chưa từng được nhắc** — pool đã cạn hoàn toàn (kể cả `device.contact_phones` nay đã được nhắc trong addendum của m56-214.py). Không còn hướng mới từ schema.
- **DB check tươi (`muse.db`, totals verify TRƯỚC W-counts, theo F-202-T2-2).** W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217]; D = [19:04:44Z, 20:22:43Z]. **Cả 18 W counts = 0** (15 trong một UNION ALL + 3 resume_projection):
  - `activity_monitor_thread_actions`: total **10.757** (lan 56: 10.756, +1); created_at TEXT 0 trong W.
  - `activity_monitor_message_threads`: total 972 (không đổi); created 0, updated 0.
  - `spaces.user_state`: total 4; cả 6 cột thời gian (accessed_at_ms, last_accessed_at, pinned_at, last_opened_at_ms, sharing_updated_at_ms, sharing_accept_reported_at_ms) 0 trong W.
  - `memory.embedding_models`: total 1; created 0. `runtime.client_rendering_capabilities`: total 1; declared 0. `feed.null_state_seed`: total 1; seeded 0. `agent.chat_preferences`: total 1; active_root_cleared_at_ms 0.
  - (clxvi) `agent.message_mailbox`: total **5.009** (lan 56: 5.001, +8); accepted_at 0 trong W.
  - (clxx) `agent.agent_message_token_usage`: total **2.892** (lan 56: 2.900, −8 — giảm, có thể purge/compaction; W count vẫn 0); created_at bigint s 0 trong W.
  - `agent.context_item_resume_projection`: created_s 0, created_ms 0, updated 0 trong W; **total count(*) thành công đợt này: 74.437** (lan 54 verify lần cuối: 73.609, +828 — không timeout như lan 55/56).
- **File-based (`m56-215.py`, chạy detached):** (vii) **330 file** có mtime trong D (như đợt 212/213/214); max mtime **2026-11-20T20:15:33.130Z** (known max 20:19:34Z — không đổi); (viii) **0 exec-log** có mtime trong D; (vii-b)/(vii-c) không đổi. Addendum lan 57 đã ghi vào docstring của `m56-215.py`.
- **Verdict: +0, tổng GIỮ 222, ĐIỀU KIỆN (lan 57 không thu hẹp).** Không hướng mới.

## §8. Đối chiếu (m) FINAL #151 với T7-215 — CHƯA CÓ

- **T7-215 CHƯA CÔNG BỐ lúc T2-215 viết LIMITS này** (chưa có thư mục `round215-t7/`, chưa có LIMITS T7-215 trên đĩa — kiểm lần cuối trước khi viết LIMITS). T2-215 KHÔNG tự bịa số của T7.
- Số của T2-215 để T7 đối chiếu: RAW #151 +54,273 (eid 12266, requeued_after_restart) / +54,431 (eid 12267, dispatched) / +54,588 (eid 12268, reattached_after_restart); run `ec1d607c-3a8d-4101-9121-f13613d85f6b`; btime #151 1795955245; envelope E ∈ [THÔ − 3,51; THÔ + 0,13]; FINAL #151 = 0 (đề xuất); n 71/81 → 71/82 ĐIỀU KIỆN.
- **Giao T10-215 + parent: đối chiếu từ LIMITS T7-215 khi T7 xuất bản** (tiền lệ đợt 214 — T2-214 cũng đóng với CHƯA CÓ và T10/parent đối chiếu sau). Nếu T7 lệch, ghi cả hai phía, không tự sửa số của nhau.

## §9. W1 + findings + hạn chế + giao phẩm

- **W1 đợt 215 (T4-215):** W1a (attempt1-e8612c45) MỞ 15:39:22Z → ĐÓNG NGOÀI 15:43:12Z (3m50s). W1b (attempt2-e8612c45) MỞ 15:45:53Z → ĐÓNG NGOÀI 15:49:28Z (3m35s). W1c (attempt3-e8612c45) MỞ 15:57:14Z → ĐÓNG NGOÀI 16:00:39Z (3m25s). Lúc T2 KIỂM gate cho LIMITS (15:56:27Z): không có W1-ACTIVE nào; NHƯNG file LIMITS ghi xuống đĩa lúc 16:00:26.959Z — TRONG W1c (xem F-215-T2-2 dưới).
- **Ghi của T2-215 so với cửa:** sessions log + sessions-215.txt mtime **15:39:01.857Z — 21 s TRƯỚC khi W1a mở (15:39:22Z) — sạch**. Hole-recheck writes (holerecheck-all.txt, find-stderr.txt, hole-recheck215.log) mtime **15:52:35Z — 3m07s SAU khi W1b đóng (15:49:28Z) — 0 write trong cửa**. Mọi ghi khác (gen, merged, content, witness, evidence-check) đều ngoài cửa — TRỪ LIMITS này (trong W1c, xem F-215-T2-2). Gen kiểm gate vite-lock + W1 trước mỗi scope (waits=0).
- **F-215-T2-1 (T2-215 tự ghi — near-miss / lỗi thủ tục gate, parent/T10 phán số và mức):** T2-215 **khởi chạy hole-recheck215 lúc 15:47:11Z trong lúc W1b đang MỞ** (W1b mở 15:45:53Z; lệnh `ls` kiểm gate trong cùng exec đã HIỆN file W1-ACTIVE, nhưng nối kiểm + chạy bằng `;` nên lệnh vẫn chạy — đúng lỗi T01-215 §6 đã cảnh báo: "không nối kiểm + ghi bằng `;` qua exec dài"). Kết quả: 0 write trong cửa — script find toàn cây trước (chỉ đọc) và chỉ ghi output lúc KẾT THÚC 15:52:35Z, sau khi W1b đóng — **là may mắn, không phải tuân thủ** (tiền lệ F-183-T2-7: "0 overlap is luck, not compliance"). Bài học đứng: kiểm gate trong exec RIÊNG, đọc kết quả, RỒI mới quyết chạy — không bao giờ nối kiểm + chạy dài bằng `;`. T2-215 đã đổi sang cách này cho evidence-check (kiểm riêng 15:54:31Z, chạy riêng sau khi thấy sạch). **Đính chính:** câu "và cho LIMITS này (kiểm riêng 15:56:27Z)" ở cuối đoạn F-215-T2-1 là SAI — xem F-215-T2-2 ngay dưới.
- **F-215-T2-2 (T2-215 tự ghi — VI PHẠM NHẸ W1, 1 file trong cửa W1c; parent/T10 phán mức):** LIMITS này được kiểm gate lúc 15:56:27Z (sạch), NHƯNG file chỉ ghi xuống đĩa lúc **16:00:26.959Z** — nằm TRONG cửa W1c [15:57:14Z, 16:00:39Z] (W1c mở 15:57:14Z, đóng 16:00:39Z) — tức write hoàn tất 13 s TRƯỚC khi W1c đóng, 3m12s SAU khi W1c mở. Nguyên nhân: khoảng trống ~4 phút giữa lúc kiểm gate (15:56:27Z) và lúc lệnh ghi thực thi (soạn nội dung LIMITS 22.489 B mất thời gian); trong khoảng đó W1c đã mở mà T2-215 không kiểm lại. Đây là VI PHẠM thật (1 file trong cửa), không phải near-miss như F-215-T2-1 — bài học: kiểm gate phải SÁT lúc ghi (vài giây, không phải vài phút); với file lớn cần soạn lâu, kiểm lại gate NGAY trước khi bấm ghi, hoặc chia nhỏ. T2-215 ghi nhận và chịu phán của parent/T10; không xóa dấu vết (mtime 16:00:26.959Z giữ nguyên trên đĩa).
- **Findings khác:** (1) Patch blind215 lúc 15:28:50Z gặp 1 assert failure lớn: gen "blind214" count 4 nhưng true occurrences 6 — `grep -c` đếm dòng, `str.count` đếm occurrence; dòng output-comment chứa 2 occurrence. Đã sửa thành 5 sau khi patch docstring; bài học đã ghi. (2) ram-sampler-214 MISSING trên đĩa (xem §6) — T9-214 không tạo file sampler; T9-215/T2-216 lưu ý khi đối chiếu content. (3) File witness đợt 214 `proc_fc1e1576d528.log` đã bị xóa khỏi đĩa (giải thích −4 trong số học witness 144 → 156).
- **Nguồn gốc:** T2-215 KHÔNG nhận "THÔNG BÁO KHẨN TỪ PARENT" trực tiếp nào trong lúc làm việc; chỉ nhận chỉ đạo từ điều phối đợt 215 qua brief. KHÔNG chạy script /tmp của các đợt trước. Mọi số trong file này đều đo/đọc trực tiếp trên đĩa hoặc qua `muse.db` trong lượt này (trừ phần trích rõ nguồn T01-215/T5-215/T4-215 trong §0/§2/§5). KHÔNG sửa aggregate/MEMORY.md/AGENTS.md/nhật ký ngày. KHÔNG PUSH. KHÔNG release/tag.
- **Hạn chế (ghi thật):** (1) Đối chiếu T7-215 CHƯA CÓ (xem §8) — FINAL #151 và n chỉ là ĐỀ XUẤT cho tới khi parent phán ở (m)-215. (2) Không có drift/phi nào đo được trên #151 lúc sống; SYS2442 không thêm được (journal mất). (3) (m) #151 FINAL thuộc parent quyết — T2 chỉ đề xuất. (4) ENOSPC #151 FINAL + E-247 theo dõi trên #152 thuộc T9-215. (5) T2 KHÔNG đếm CUỐI đợt 215 (thuộc T10-215 + parent (q)-215). (6) #152 vẫn đang live — vòng đời đầy đủ của #152 thuộc T01-216.
- **Giao phẩm:** LIMITS này (`docs/PHASE9_ROUND215_T2_LIMITS.md`); `.done` cạnh LIMITS (viết SAU KHI LIMITS đóng băng); paths `repo-1-push/paths-loop/phase9-round215-t2-eperm.txt` (NUL-delimited, LIMITS mới — scripts/logs ở lại `hidden_files`, không stage). **T2-215 KHÔNG đếm CUỐI đợt 215.**

## §10. Bàn giao cho T2-216

- Drift/phi tươi trên #152 (đo đợt này, dùng cho T2-216): d ∈ [+1,096; +1,151), φ = +0,449 (range +0,448..+0,450), d+φ = [1,544; 1,601). Boot #152 vẫn live lúc T2-215 đóng cờ.
- #151 đã chết — KHÔNG còn khả năng hiệu chuẩn tươi cho #151; mọi phán về #151 từ đợt 216 trở đi dùng envelope + số DB đã ghi ở §3.
- EPERM: probe #135 đợt sau đo trên #152 (hoặc boot kế tiếp nếu reboot); sóng đang TẮT.
- Mù: B0 giữ 2026-11-21T11:15:18Z; B1 đợt sau lấy lúc gen; ram-sampler-214 MISSING — kiểm xem T9-215 có tạo ram-sampler-215 không (có: 17 dòng — đã đếm trong content walk).
- (m) #56: pool schema đã cạn (0 bảng chưa nhắc); lan 58 tiếp tục theo hướng DB + file-based như lan 57; tổng đứng 222 ĐIỀU KIỆN chờ parent phán (m)-215.

**Verdict (nhắc lại): (m) FINAL #151 = 0 (ĐỀ XUẤT — robust STRONG, envelope trần kết luận, KHÔNG cần hiệu chuẩn tươi); n 71/81 → 71/82 ĐIỀU KIỆN. (m) #56 attempt 57: +0, tổng GIỮ 222 ĐIỀU KIỆN. Mù #58: 0 REAL (156 jump witness đều là quote). EPERM #134: sóng TẮT. Đối chiếu T7-215: CHƯA CÓ — giao T10-215 + parent đối chiếu sau.**
