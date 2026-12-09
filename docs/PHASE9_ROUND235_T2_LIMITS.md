# PHASE 9 — ROUND 235 — T2 LIMITS (mù / ENOSPC / (m)-FINAL / evidence)

T2-235 — session `b4871943-ae68-4b24-b22c-93f4b9e142b4`, thư mục làm việc
`~/workspace/goals/capcut-clone-video-editor/hidden_files/round235-t2/`.
Hạn cứng 15:35:51 +07 05/12/2026 (08:35:51Z). Nộp cờ trước ~15:00 +07.

## §0. Nguồn parent + boot + sự kiện reboot giữa đợt

- **Số parent-234 đã chốt (DÙNG, không dùng số T10-234 nếu khác):** đợt 234 =
  13/140/140/137 (batch/entry/đường dẫn/file mới); 111–234 = 1.339/3.781/3.374/3.170
  (chấp nhận 3.370/3.166); 204–234 = 402/1.853/1.791/1.763 (chấp nhận 1.787/1.759);
  1–234 = 1.987/9.651/6.153/6.153 (chấp nhận 6.149/6.149). Tập loại trừ = 4 entry
  (parent-231). Chuỗi khớp (q): parent-234 = 7 (T10-234 = 6; không có điều phối-234).
- **Đợt 234 đã đóng (parent, lượt cron 12:35 +07 05/12/2026, run c1d8e8b8):**
  §14.2-234 viết trực tiếp, 19 bullet (a)–(s); aggregate-234 = 61.380 B / md5
  `3ecd4bd9` (T2-235 xác minh trực tiếp lúc mở — KHỚP). §14.2 TRỐNG khi T10 đóng
  VÀ khi parent đọc — KHÔNG phải điền sẵn; KHÔNG phải đợt sạch (10 vi phạm gate +
  yên #101 không đạt); tổng điền sẵn GIỮ 35; đợt sạch GIỮ 22. Verdict đợt 234:
  CHẤP NHẬN CÓ ĐIỀU KIỆN; FULL PASS: KHÔNG.
- **Boot #185 (boot hiện tại — xác minh trực tiếp):** btime 1796447914 = 05:18:34Z
  05/12/2026; boot_id `ec88db68-5a85-4c0b-8450-d31d546227b4` (`/proc/stat` btime +
  `/proc/sys/kernel/random/boot_id`). Boot #184 sống **8.579 s** (02:55:35Z →
  05:18:34Z). Reboot #184 → #185 KHÔNG lên kế hoạch, **lần thứ 5 liên tiếp**
  (T7-235), xảy ra sau khi mọi cờ đợt 234 đã nộp, trước khi T10-234 đóng sổ.
- **Marker 123 → 124 (đề xuất T01-235, cách đọc A — parent quyết lúc đóng 235).**
  T01-235 survey #185 12/12 nguồn khớp (06:41–06:42Z). DECODE chuỗi 30, W1 chuỗi 0
  (theo (h)/(i)-234). T5-235 đề xuất replay #184 = REPLAY ĐẦY ĐỦ (FULL) CHÍNH THỨC
  (chuỗi replay đầy đủ liên tiếp khởi động lại = 1 tại #184) — parent quyết, T2
  chỉ ghi nhận.

## §1. (m) FINAL #184 = 1 — ĐỀ XUẤT (parent quyết)

- **Thô #184 (muse.db, `scheduler.events`, epoch [1796439335, 1796447914) — T2-235
  XÁC MINH ĐỘC LẬP, KHỚP T7-234 từng số:** eid 13359 `requeued_after_restart`
  @1796439378.015354, eid 13360 `dispatched` @1796439378.101039, eid 13361
  `reattached_after_restart` @1796439378.14686, run
  `7f614cad-7d9e-4879-98e9-06d6ad3a183f`. **THÔ #184 = 43,015 / 43,101 / 43,147 ms**
  (exact 43,015354 / 43,101039 / 43,14686 s). Chỉ 3 event phục hồi trong cửa sổ;
  các `dispatched` khác (eid 13363/13366/13369/13372/13375/13378) là dispatch
  thường của các run khác, không phải leg phục hồi.
- **d+φ MISSING cho #184** (tìm toàn bộ thư mục round234-*: không luồng nào đo
  drift/phi; các hit grep chỉ là "phi" âm thanh trong file P1/P2/P3). d+φ quan sát
  được [+0,515, +1,390] (T2-232/T2-233); khoảng rộng lịch sử [0,447, 1,818] (T2-228).
- **Envelope (phương pháp T2-223, E = THÔ − (d+φ), envelope [E−3,51, E+0,13], cửa
  [33, 49,8]):**
  - **Leg1: E [41,625, 42,500]; envelope hẹp [38,115, 42,630]; rộng [37,687, 42,698];
    cực đoan [−2,+4] [36,115, 46,630].**
  - **Leg2: E [41,711, 42,586]; envelope hẹp [38,201, 42,716]; rộng [37,773, 42,784];
    cực đoan [36,201, 46,716].**
  - **Leg3: E [41,757, 42,632]; envelope hẹp [38,247, 42,762]; rộng [37,819, 42,830];
    cực đoan [36,247, 46,762].**
  - **TẤT CẢ nằm hoàn toàn TRONG [33, 49,8] dưới cả ba cách đọc → FINAL #184 = 1,
    robust STRONG (đề xuất — parent quyết).** Lật sang 0 cần d+φ < −6,66 s (âm —
    không thể); lật xuống dưới 33 cần d+φ ≥ 6,51 s (4,7× max từng quan sát 1,390;
    3,6× max lịch sử 1,818). 3 leg đầy đủ (mạnh hơn #181 chỉ 1 leg).
- **n-count: 90/106 → 90/107** (#184 = 1 cộng cả tử và mẫu).
- **(m) #185 RỖNG (T7-235 §5 — ghi nhận, T2-235 không đo thêm):** không event
  requeue/reattached nào sau btime #185 (1796447914); event đầu sau reboot là
  reconciled eid 13381 @05:35:35Z; run 7f614cad finished 04:56:10Z (TRƯỚC reboot
  05:18:34Z), run c1d8e8b8 sched 05:35:51Z (SAU reboot) — KHÔNG run nào nằm ngang
  reboot #185 (mẫu giống #182). → T2-236: #185 không có (m); (m) #186 thô thuộc
  T7-236.

## §2. ENOSPC #184 FINAL = UNDETERMINED — ĐỀ XUẤT (parent quyết)

- **Prefreeze #184 (T9-234 §6.2, ba grep KHỚP nhau cả 4 lần đo):** 36/36/36
  @03:41:28Z → 66/66/66 @04:15:10Z → 92/92/92 @04:45:11Z → **93/93/93 @04:46:10Z**
  (đọc tay). Tốc độ ~0,88/phút. Đối chiếu: T56-234 đếm **37 dòng @03:42:07Z**
  (25 @~03:28Z → 32 @03:35:56Z → 37; đầu 02:57:24Z; toàn
  home-assistant-ensure.service, lỗi inotify watch cgroup — khớp chuỗi T9:
  36 @03:41:28Z → 37 @03:42:07Z, +1 trong 39 s); T01-234 đếm 24 dòng @03:27Z.
- **Pin #184 — T2-235 tính độc lập từ `ram-sampler-FROZEN.log` (round234-t9) +
  đối chiếu `t9-235-pin184.out` (T9-235): KHỚP TỪNG SỐ, cả hai sampler:**
  main-234 n=65, 03:41:28–04:45:30Z, CEIL=0 (không mẫu CEIL); max bal 5.576.376 =
  86,54% @03:41:28Z; min avail 482.148 kB @03:49:28Z; last bal 5.385.592 = 83,58%
  @04:45:30Z; gap_to_CEIL 1.058.232 kB; blind tail (wall) 1.984 s; fastest 60-s
  climb **+316.880 kB/phút** (04:35:30→04:36:30Z, +316.880 kB trong 60 s);
  re-pin cần 200,4 s ở tốc độ đó. Live-234: cùng max/last, blind tail 1.986 s.
  Đọc tay prefreeze @04:46:10Z: bal 5.483.556 = 85,09% (T9 ghi 85,10% — làm tròn),
  gap 960.268 kB; đuôi mù từ mốc tay 04:46:10Z → #184 chết 05:18:34Z = **1.944 s**;
  re-pin cần **181,8 s** ở climb nhanh nhất; sustained trên toàn đuôi mù 494 B/s
  = 29,64 kB/phút — thấp hơn 10,7× so với climb nhanh nhất từng quan sát →
  **re-pin trong đuôi mù KHÔNG loại trừ được, và cũng không quan sát được →
  FINAL #184 ENOSPC = UNDETERMINED (fail-closed, đề xuất — parent quyết).**
- **Ghi chú đơn vị (tiền lệ):** T2-234 viết "251,0 kB/s = 15.057 kB/phút" cho #183
  — giá trị đúng là 251 B/s = 15,06 kB/phút (lệch đơn vị, kết luận "không loại trừ
  được" vẫn đúng vì 15,06 << 342,864). Tương tự ở đây: sustained 494 B/s =
  29,64 kB/phút (file `t9-235-pin184.out` ghi "494.0 kB/s = 29638 kB/min" — cùng
  kiểu lệch đơn vị, kết luận không đổi). T2-235 ghi đúng đơn vị ở đây.
- **Chuỗi/tập ENOSPC sau #184: chuỗi 87 → 88, tập 32 → 33** ({#150–#157}=8 +
  {#159,#160}=2 + {#162–#184}=23), **liên tiếp 22 → 23** (#162–#184).
- Lưu ý: LIMITS T9-235 CHƯA lên lúc T2-235 đóng (kiểm 07:11Z) — đối chiếu pin184
  dùng trực tiếp `t9-235-pin184.out`; parent/T10 đối chiếu lại với LIMITS T9-235
  khi nó lên. Bổ sung: T5-235 đã đối chiếu pin #184 với T9-235 độc lập — 18/18
  MATCH (parent xác minh 07:07Z, xem build-loop-log) — củng cố đề xuất
  UNDETERMINED ở đây.

## §3. Blind #76

- **Gen:** B0 = 2026-11-21T11:15:18Z (1795259718, frozen); B1 = 2026-12-05T07:04:19Z
  (1796454259); cửa sổ 1.194.541 s. repo-1: **14.387** file (+176 so với 234, 23 s,
  stderr 0); hidden_files: **39.234** (+527, 22 s, stderr 0); outside: **33.899**
  (+112, 97 s, stderr 1 dòng: find `/home/hatch/.stagged-uploads`: Permission
  denied — lành tính, như 227/231/232/233/234); tmp: **885** file (0 s; tăng từ 697
  — hoạt động đợt 235). DECODE chờ 0 s (cửa đã đóng trước khi gen chạy). Gen xong
  07:06:43Z.
- **Merged #76 (xong 07:07:11Z, log 13.049 B):** unique second-marks **26.825**
  (+575 so với 26.250). Gap không đổi: **R 1.344 s OPEN; S 3.235 s OPEN; T 627 s
  CLOSED; U max gap 43.248 s OPEN** (2026-12-02T11:43:11 → 2026-12-02T23:43:59).
  U top-2 không đổi: gap #2 42.993 s (2026-12-04T11:45:07 → 2026-12-04T23:41:40
  — cửa sổ scheduler chết, OUTAGE parent (p)-233 đã đếm 4). R marks 53 file-marks;
  T marks 598.
- **Content #76 (xong 07:07:28Z, log 31.198 B):** file second-marks 26.825; UNION-A
  U 45.843 marks; UNION-B U **45.929** marks (+741 so với 45.188), max gap 43.248 s
  OPEN. R UNION-A 12 marks, max 1.222 s OPEN; R UNION-B 13 marks, max 1.211 s OPEN;
  S UNION-A 647 marks; S UNION-B 648 marks, max 591 s CLOSED; T UNION-A 356 marks,
  max 38 s CLOSED. Per-source (trong U): replay-watch-230: 272; 232: 70 (không
  đổi); **233: 142** (không đổi); **234: 159** (lúc T2-234 đọc chỉ có 42 — file đã
  hoàn thiện sau đó); **235: 17** (live, T56-235 đang chạy); ram-sampler-230: 125;
  232: 82 (không đổi); **233: 67** (không đổi); **234: 65** (lúc T2-234 đọc chỉ có
  21 — đã hoàn thiện); **235: 21** (live); ram-sampler-224 MISSING (không có trong
  source list, như 214/180 trước đây); 231 không bao giờ gồm trong source list.
  "System marks" vẫn dừng ở #103 (stale, như đợt 234).
- **Sessions #76 (xong 07:07:48Z, log 2.576 B):** exec-logs mtime trong cửa sổ:
  **250** (so với 266 đợt 234 — giảm do thư mục dir-skip nay gồm cả round235-t2;
  tái tạo độc lập = 250/250, xem dưới); skipped own-session marker logs: **14**
  (tái tạo độc lập = 14/14, KHỚP TỪNG FILE với đợt 234 — xem dưới); **jump witness
  #64–#86: TẤT CẢ 0**; exec-logs có content timestamp trong R-gap: **0**; trong
  U-gap: **0**; exec-logs mtime trong R/S/T: 0/0/0; trong U: 250. R-head 0/0/0/0/0;
  R-tail 2/51/0/0/0; S-head 5/118/9/0/0; S-tail 0/38/0/0/0; T-head 4/135/98/0/0;
  T-tail 1/42/1/0/0; U-head 0/5/0/0/0; U-tail 47/216/1403/881/2 (outside 1.403 +
  tmp 881 = burst hoạt động đợt 235, 06:45–07:04Z).
  - 14 log bị skip (đều là quote phân tích, không phải activity — tái tạo độc lập
    = 14/14, khớp sessions.py): 9 quote "round233-t2": `proc_148b2ceee270.log`,
    `proc_af3e8173b492.log`, `proc_e43b4dbf82a6.log` (agent 0f74b293),
    `proc_992aaab7bbed.log` (agent 7bffd52a), `proc_24bc982c0b61.log` +
    `proc_914a57e169e5.log` (agent 876f9d10), `proc_cd55be022d1f.log` (agent
    aba3efee), `proc_1dc7aa8159d5.log` (agent ce8c58c4), `proc_7aa3edbd4c5b.log`
    (agent d30e723f); 4 quote "round232-t2": `proc_7c85fd3c28b4.log` (agent
    2d027821), `proc_38732ad26e43.log` (agent d21bcfa6), `proc_2a2f6abc38dc.log`
    (agent e2faa44e), `proc_4530ad07d0ba.log` (agent ee1fdc1b); 1 quote
    "m-check189": `proc_95a0f76ce779.log` (agent ec470fb2). Cùng tập 14 file với
    đợt 234 — không có log quote mới nào xuất hiện (các log T2-234/T2-235 nằm
    trong thư mục MY_AGENT_DIR_* nên bị skip theo thư mục, không tính vào 14).
  - Ghi chú tái tạo: lần đếm thô đầu bằng `find` cho 285 log / 25 quote-hit — SAI
    vì (1) find đếm cả log trong các thư mục MY_AGENT_DIR_* (script walk skip cả
    thư mục), (2) find đếm cả file không phải exec-log (call JSON/txt) do walk
    chỉ xét thư mục chứa "exec-logs". Tái tạo đúng luật walk của script (skip
    48 thư mục MY_AGENT_DIR_* + chỉ thư mục "exec-logs") cho đúng 250 log / 14
    skip — khớp sessions.py từng số.
- **Witness #76 (xong 07:07:48Z, log 4.711 B):** 250 exec-logs; 14 skipped
  quote-marker logs; **jump witness #87–#170: TẤT CẢ 0 (84 dòng).**
- **Triage (quan trọng):** log false-witness duy nhất `proc_cade6b00631e.log` (mảnh
  m56 T2-229 — FALSE WITNESS đợt 232) **VẪN BỊ PRUNE** (`find` xác nhận không còn
  file). Số 1-each ở #64–#170 đợt 232 đều là một log đó; nay = 0. **Không tồn tại
  true jump witness nào. Kết luận blind #76: không jump witness, không R/U-gap
  content hit — blind đứng.**

## §4. EPERM #152

- **Probe #152:** bắt đầu 07:04:19Z, ghi sạch 07:04:19Z (DECODE đã đóng — waits=0);
  **ok=2 fail=0, boot `ec88db68` (#185)**, heartbeat n=152 (ts=2026-12-05T07:04:19Z).
  Log ghi: `boot changed e0c65b44 -> ec88db68 (reboot 05:18:34Z, #185)`.
- **Sweep #152:** cửa sổ [2026-12-05T04:01:38Z, 2026-12-05T07:04:19Z], epoch
  [1796443298, 1796454259]; 232 file `*.log` có mtime trong cửa sổ; **3 file có
  hit, tổng 9 occurrence — ĐỀU LÀ QUOTE:** `proc_4345cfcf2a96.log` (agent f781d58e
  = T2-234, 2× "Operation not permitted" + 1× "sóng EPERM đã tắt" — log phiên
  T2-234 trích lại output sweep-151) + `round234-t2/eperm-sweep151.log` (2× "Operation
  not permitted" + 1× "sóng EPERM đã tắt" — trích lại sweep-233) +
  `round234-t8/o8-234t8.log` (3× "sóng EPERM đã tắt, khởi động vite" — dòng trạng
  thái của T8, không phải sóng); **0 hit "sóng EPERM vẫn bật" → sóng TẮT, lần thứ
  16 liên tiếp TẮT** (#136–#146 + #148 + #149 + #150 + #151 + #152; #147 bỏ qua,
  sweep-covered).

## §5. Hole-recheck #32

- **36 hole, NEW=0 sau phân loại** (script đếm cơ học NEW=74 ở H-U26 — xem dưới).
  Known merged marks 21.111; known #88? base 557. Whole-tree files mtime trong
  union range: **109.088** (+1.309 so với 107.779); find stderr 1 dòng
  (`.stagged-uploads` Permission denied).
- **H-U26 (2026-11-27T18:26:49Z..2026-11-27T20:36:01Z): inside=74, float-trap=0,
  NEW=74 (cơ học) — PHÂN LOẠI: KHÔNG PHẢI HOLE MỚI.** Cả 74 đều là file
  `libgst*.so` trong `/home/hatch/workspace/tmp-q6r3-debroot/usr/lib/.../gstreamer-1.0/`,
  cùng mtime **2026-11-27T18:55:00.000Z** (timestamp của package), đã xác minh lại
  độc lập qua all-file: đúng 74 file debroot, 0 file khác trong khoảng H-U26.
  Cùng tập 74 file với đợt 234 (T2-234 đã phân loại — một lần giải nén .deb duy
  nhất trong đợt 233, born 01:21:14Z 05/12). Log hole chỉ in 20 dòng NEW đầu
  (giới hạn in của script) — 54 dòng còn lại xác minh qua all-file, không phải
  thiếu bằng chứng.
- Float-traps tổng **350** (khớp pattern đợt 234): H-S3 1, H-U2 1, H-U3 10, H-E1-88
  323, H-U9 1, H-U11 1, H-S4 1, H-T2 1, H-U12 1, H-U13 2, H-U14 3, H-U15 1, H-U16 3,
  H-U23 1; các hole còn lại 0.
- Output `holerecheck235-all.txt` 15.347.888 B / md5
  `d5bb479e2b644440a909f8c5904f1984` (109.088 dòng), copy từ /tmp vào round235-t2
  sau gate check mới (F-217-T2-5).

## §6. Evidence-check

- **41-list: present 0/41, MISSING 41, NEW missing since 227: 0.**
- **349-list: present 0/349, MISSING 349, NEW missing since 227: 0.**
- Survivor #100 `proc_34889a901a7e` MISSING — bộ chứng cứ #100 nay **0/6** (không
  đổi; file cuối cùng mất giữa đợt 193 và 194).
- Outputs (round235-t2, chạy 07:10:50Z, waits=0 — tái dùng blind lists 189 nên chỉ
  mất 0,5 s): `evidence-check235-349.txt` 34.202 B / md5
  `72bc2a2e91e345f194a0c5ffbe4dce15` (byte-identical với 234);
  `evidence-check235-missing.txt` 34.202 B / md5 `72bc2a2e91e345f194a0c5ffbe4dce15`;
  `evidence-check235-41missing.txt` 4.018 B / md5
  `6b4bfa0e61780caa0e0d044180bc8605` (byte-identical với 234);
  `evidence-check235-newmissing.txt` 1 B / md5
  `68b329da9893e34099c7d8ad5cb9c940` (byte-identical với 234).

## §7. (m) #56 attempt 76

- **Attempt 76: +0 (lần thứ 15 liên tiếp, đợt 62–76); TỔNG GIỮ 222, STILL CONDITIONAL.**
- DB totals (muse.db fresh, ~06:50Z 05/12/2026, kiểm TRƯỚC W-counts): thread_actions
  10.848 → **10.943** (+95); message_threads 1.002 → **1.005** (+3); spaces.user_state
  4 (=); embedding_models 1; client_rendering 1; null_state_seed 1; chat_preferences
  1; message_mailbox 4.634 → **4.726 (+92)**; agent.token_usage 0 (=);
  agent_message_token_usage 2.561 → **2.601 (+40)**; resume_projection 77.097 →
  **77.856 (+759)**; shell.user_state 5 (=).
  - Nhiều bảng TĂNG mạnh (+95/+92/+40/+759) — hoạt động đợt 235 (12 luồng), không
    phải pattern purge/compaction (giảm) của các lần trước; ghi trung thực, không
    ảnh hưởng phán W (W = 0 ở mọi đợt trước đó).
- **token_usage check #11: 0 rows, min/max created_at NULL/NULL — wipe lan 2 vẫn tồn
  tại, KHÔNG có bằng chứng wipe lan 3.**
- **18 W-counts ALL = 0** (15 UNION ALL + 3 resume_projection, gồm (clxvi)
  message_mailbox accepted_at và (clxx) agent_message_token_usage created_at;
  W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217]).
- Kiểu cột KIỂM LẠI từ table docs trước khi chạy (như lan 73/74/75, KHỚP TOÀN BỘ;
  riêng thread_actions.created_at text đã lấy mẫu trực tiếp: ISO
  '2026-12-05T06:08:46Z' — so sánh chuỗi trực tiếp).
  Schema: 194 tables (không đổi). Never-mentioned grep: **0 bảng** (86 file m56 —
  pool cạn hoàn toàn).
- File-based (xong 07:08:06Z, `m56-235.log` 51.622 B / md5
  `22dccc4779108a9e8c96bc5ca5259e5e`): (vii) **330 file** trong D (find stderr 0;
  danh sách byte-identical với lan 75 — diff vs m56-234.log chỉ 2 dòng gate header
  + DONE, 0 dòng file-list); (viii) **0 exec-log** trong D; (vii-b) R lower-anchor
  trống; (vii-c) max-marker neighbourhood trống; max mtime trong D
  2026-11-20T20:15:33.130Z (round156-t10.done — khớp lan 75).
- Chi tiết đầy đủ trong ADDENDUM 76 của `m56-235.py` (43.341 B / md5
  `17bee86ea2abdffd9194f3e80b5fe013` sau khi append).

## §8. Gate wrapper + lỗi adapt trong đợt

- **Gate wrapper:** `gate235.py` / `gate-write-235.py` adapt từ gate234; `gate235.py`
  sửa tay (module label, `round234-t4`→`round235-t4`, `GATE234_MARKERS`→
  `GATE235_MARKERS`, `GATE234 `→`GATE235 `, docstring `gate-write-234.py`→
  `gate-write-235.py`) + **thêm marker thứ 6
  `hidden_files/round235-t4/DECODE-MEASURING`** (quy tắc mới parent (h)-234: kiểm
  marker theo từng pha/lần chạy). Selftest **ALL PASS (A/B/C)**; Test C: wrapper
  chờ 8,1 s (lệnh 5 s + marker tới 8 s) và chỉ ghi sau khi marker sạch.
  Selftest log `gate-selftest235.log` 503 B / md5
  `db4e747e49ec0a65b518f093bf1ba3bf`, waits=0 (DECODE đã đóng lúc chạy).
- **Lỗi adapt #0 — `adapt235.py` lần chạy 1 FAIL ở cặp sessions (phát hiện ngay lần
  chạy đầu):** assert bắt `gate234.` không còn trong `blind235-sessions.py` — hai
  cặp tường minh (`import gate234`, `gate234.require_clear("write sessions-234.txt")`)
  đã thay thế cả hai ref duy nhất, cặp generic cuối (`gate234.`→`gate235.`) thừa
  nên assert fail; 4 file đầu (gate-write/gen/merged/content) đã adapt xong.
  Sửa adapt235.py: bỏ cặp thừa + thêm skip idempotent (file đã adapt thì bỏ qua),
  chạy lại → **ADAPT DONE 07:03:28Z** (gate-write 14, gen 17, merged 12, content 9,
  sessions 12, witness 5, eperm-probe 22, eperm-sweep 6, hole-recheck 19,
  evidence-check 15, m56 2 replacements). Lần chạy lỗi KHÔNG ghi sai file nào
  (sub() chỉ ghi sau khi mọi cặp pass — sessions.py giữ nguyên bản 234 cho tới
  lần chạy 2).
- **Kiểm tra sau adapt (07:03:35Z):** grep leftover đầy đủ, không cắt `head`, không
  exclusion rộng — mọi "234" còn lại đều là lịch sử hợp lệ (MY_AGENT_DIR_234,
  marker tuples, replay-watch-234 + ram-sampler-234 source lists, ADDENDUM 75,
  docstring "T2-234 brief", old-string literals trong chính adapt235.py). Token
  235 mới đã xác minh: replay-watch-235 / ram-sampler-235 trong content.py;
  MY_AGENT_DIR_235 = session id của đợt này + skip blocks trong sessions/witness;
  sessions-235.txt; evidence-check235 output trong round235-t2; probe#152/n=152;
  W235; placeholder `__PROBE152_TS__` trong sweep (đã điền ts thật 07:09:24Z).
  **py_compile ALL OK.**
- **Lỗi quy trình #1 — 2 lần sửa tay adapt235.py KHÔNG kiểm gate riêng trước mỗi
  edit (T2-235 tự báo, xem §10 #5):** sau lần adapt 1 fail (gate clear 07:02:39Z),
  hai edit sửa adapt235.py được làm lúc ~07:03Z mà không chạy kiểm gate riêng
  trước từng edit (chỉ có đọc/grep xen giữa). Không có lần ghi nào rơi vào cửa:
  DECODE đã đóng 07:02:35Z, mọi kiểm gate sau đó (adapt lần 2, post-adapt,
  selftest, gen/probe/m56, merged/content/sessions/witness, sweep, hole,
  evidence, ADDENDUM, LIMITS) đều sạch waits=0. Bài học: kể cả sửa script bằng
  file tool cũng kiểm gate riêng ngay trước mỗi lần ghi — không dựa vào lần kiểm
  của lệnh trước.
- **Quy trình đứng đã tuân thủ (ngoại trừ #1 trên):** spawn nền KHÔNG redirect ra
  file; kiểm gate tường minh TRƯỚC mọi lần ghi adapt; merged xong TRƯỚC content
  (phụ thuộc tuần tự — F-234-T2-2); kiểm cả nhãn gate của log-append/heartbeat
  khi adapt probe (F-234-T2-1 — probe#152 labels đã đúng ngay từ adapt, không
  còn nhãn cũ).
- **Đề xuất cờ F-235-T2 (parent quyết):** F-235-T2-1 (adapt lần 1 FAIL ở cặp
  sessions thừa — lỗi adapt, không ghi sai, đã sửa + chạy lại thành công);
  F-235-T2-2 (2 lần sửa tay adapt235.py không kiểm gate riêng trước mỗi edit —
  lỗi quy trình, không lần ghi nào rơi vào cửa, đã rút bài học). **Không có ứng
  viên vi phạm W1/DECODE nào trong đợt này** — xem §10.

## §9. Ghi chú sản phẩm

- Đợt 235 (đợt thứ 45 theo hướng mới). Luồng T2 không đóng góp code sản phẩm trong
  đợt này — chỉ đo đạc / bằng chứng / phán (m)-FINAL. Không có ghi chú sản phẩm mới
  từ T2-235.

## §10. Self-check marker log (mọi lần ghi của T2-235)

| # | Lần ghi | Thời gian (Z) | Gate | Kết quả |
|---|---------|---------------|------|---------|
| 1 | Adapt: cp 13 script round234-t2 → round235-t2 | 06:44:44 | Gate-checked, sạch | Sạch |
| 2 | Sửa tay gate235.py (5 cặp + sed nhãn gate-write) | 06:44:51–06:45:27 | Kiểm gate trước edit đầu (06:44:51Z); sed sau kiểm mới 06:45:27Z | Sạch |
| 3 | Viết adapt235.py (12.543 B) | 06:46:52 | Kiểm gate 06:46:52Z ngay trước ghi | Sạch |
| 4 | Adapt lần 1 (FAIL ở cặp sessions) | 07:02:39 | Gate-checked | 4 file đầu đã adapt; sessions KHÔNG ghi (assert trước write) |
| 5 | Sửa adapt235.py (skip idempotent + bỏ cặp thừa) | ~07:03 | KHÔNG kiểm gate riêng (lỗi quy trình #1) | Không lần ghi nào rơi vào cửa (DECODE đóng 07:02:35Z; mọi kiểm sau đều sạch) |
| 6 | Adapt lần 2 (ADAPT DONE) | 07:03:28 | Gate-checked | Sạch |
| 7 | Kiểm tra sau adapt (grep + py_compile) | 07:03:35 | Sạch | Sạch |
| 8 | Gate selftest log | 07:04:01 | waits=0 | Ghi sạch 07:04:01Z, 503 B |
| 9 | EPERM probe #152 (log + heartbeat) | 07:04:19 | waits=0 | Ghi sạch 07:04:19Z, ok=2 fail=0 |
| 10 | Blind gen (5 file) | 07:04:19–07:06:43 | waits=0 (DECODE đã đóng) | Ghi sạch |
| 11 | m56 file-based (log) | 07:04–07:08:06 | waits=0 | Ghi sạch 07:08:06Z, 51.622 B |
| 12 | Blind merged (log) | 07:07:11 | waits=0 | Ghi sạch 07:07:11Z, 13.049 B |
| 13 | Blind content (log) | 07:07:28 | waits=0 | Ghi sạch 07:07:28Z, 31.198 B |
| 14 | Blind sessions (log + sessions-235.txt) | 07:07:48 | waits=0 | Ghi sạch 07:07:48Z, 2.576 B |
| 15 | Blind witness (log) | 07:07:48 | waits=0 | Ghi sạch 07:07:48Z, 4.711 B |
| 16 | Điền W1 sweep = ts probe#152 | 07:09:24 | Sạch | Sạch |
| 17 | EPERM sweep #152 (log) | 07:09:31 | waits=0 | Ghi sạch 07:09:31Z, 817 B |
| 18 | Hole-recheck (/tmp all-file + stderr) | 07:10:01–07:10:02 | waits=0 | Ghi sạch vào /tmp |
| 19 | Hole-recheck (log) | 07:10:02 | waits=0 | Ghi sạch, 9.878 B |
| 20 | Copy holerecheck235-all.txt /tmp → round235-t2 | 07:10:47 | Sạch (gate check mới) | Sạch, md5 khớp |
| 21 | Evidence-check (4 output + log) | 07:10:50 | waits=0 | Ghi sạch 07:10:50Z |
| 22 | ADDENDUM 76 (m56-235.py) | 07:11:31 | Sạch | Sạch |
| 23 | Tạo write-limits235.py (script ghi LIMITS này) | 07:26:34Z (mtime) — sau gate check sạch 07:26:27Z; sửa md5 selftest lúc 07:26:27Z | Sạch |
| 24 | LIMITS-235 này | 07:26:36Z (v1) + fill §12/§13 sau | waits=0 | (xem §12/§13) |

- **Cửa W1 quan sát trong đợt:** 0 cửa W1 quan sát trong lúc T2-235 làm việc.
  **Cửa DECODE quan sát:** #1 ~06:47:48Z–~07:02Z (P3-235 long att1; marker mtime
  06:47:48Z → 06:50:44Z → 06:57:38Z — re-touch theo pha); adapt lần 1 bị chặn
  ở gate 06:48:01Z (0 byte ghi — chờ cửa đóng mới chạy lại). Sau 07:02Z, mọi
  kiểm gate của T2-235 đều sạch waits=0 — không quan sát thêm cửa DECODE nào.
- **Kết luận tự kiểm: 0 lần ghi đo đạc nào của T2-235 rơi vào cửa W1/DECODE.**
  Hai lỗi adapt/quy trình (§8) không phải vi phạm gate. Mọi lần ghi (trừ #5 —
  xem ghi chú) đều qua gate235 / gate-write-235.py với re-check ngay trước ghi.
- **Ghi chú ngoài luồng:** hệ thống watcher báo MEMORY.md đổi trong lúc T2-235
  làm việc — parent đã xác minh 07:07Z (xem build-loop-log): 2 mục Đợt 230 +
  Đợt 231 bị gỡ lúc 06:52:45Z; nay 17.655 B / `bcbc508d`. T2-235 KHÔNG sửa
  MEMORY.md (cấm trong brief); chỉ ghi nhận làm bằng chứng.

## §11. Bàn giao cho T2-236

- (m) FINAL #185: RỖNG (T7-235 §5) — không có leg thô; #185 không có (m). T2-236
  nhận (m) #186 thô từ T7-236 khi #186 chết (nếu có run nằm ngang reboot).
- ENOSPC #185 thô 27 dòng @06:57:07Z (T56-235; 14 @06:41Z → 18 @06:46:41Z → 27;
  đầu 05:36:46Z, mới nhất 06:57:06Z; toàn home-assistant-ensure.service) — FINAL
  thuộc T2-236 (boot #185 còn sống lúc T2-235 đóng). T01-235 đếm 14 dòng @06:42Z
  (khớp chuỗi). T9-235/T56-235 đo thêm khi #185 chết.
- ENOSPC #185 FINAL (T9-235 đo + T9-236 đề xuất; đối chiếu pin184 của T9-235 khi
  LIMITS T9-235 lên — T2-235 đã đối chiếu `t9-235-pin184.out` trực tiếp, KHỚP
  từng số).
- Blind #77 / EPERM #153 / hole-recheck #33 / evidence-check — chạy lại đầy đủ.
- (m) #56 attempt 77, token_usage check #12.
- U-gaps 01–03/12: EXAMINED-NOT-ADDED làm hole (chỉ mở lại khi có bằng chứng activity
  trong gap).
- Gate wrapper: `gate235.py` / `gate-write-235.py` (6 marker, đã sửa + kiểm thử xong).
- **Adapt:** kiểm provenance label + UUID bằng tay, KHÔNG sed mù; sau adapt chạy grep
  leftover KHÔNG exclusion rộng + KHÔNG `head` cắt ngắn; smoke-import từng script
  trước khi chạy; **merged phải xong TRƯỚC content** (phụ thuộc tuần tự — F-234-T2-2);
  kiểm cả nhãn gate của log-append/heartbeat khi adapt probe (F-234-T2-1);
  **adapt phải idempotent** (skip file đã adapt) hoặc khôi phục từ nguồn trước khi
  chạy lại — sub() assert fail giữa chừng sẽ bỏ dở nửa bộ script (F-235-T2-1);
  **sửa script bằng file tool cũng kiểm gate riêng ngay trước mỗi lần ghi**
  (F-235-T2-2).
- **Hole H-U26:** 74 file debroot (born 01:21:14Z 05/12, mtime package 18:55:00.000Z
  27/11) là artifact giải nén .deb — nếu xuất hiện lại ở đợt sau, phân loại như cũ,
  không tính hole mới. Lưu ý: log hole chỉ in 20 dòng NEW đầu — xác minh đủ 74
  qua all-file.
- **Đính chính handover T01-235 §4:** mục §4 của T01-235 ghi bàn giao T2-236 là
  "(m) FINAL #184 + ENOSPC #184 FINAL + attempt 76 + blind #76..." — ĐÓ LÀ VIỆC
  CỦA T2-235, không phải T2-236. Bàn giao đúng cho T2-236 là mục §11 này ((m) #185
  RỖNG; ENOSPC #185 thô 27 dòng; blind #77 / EPERM #153 / hole #33 / attempt 77).
  T2-235 ghi nhận để parent/T10 sửa hồ sơ — không phải vi phạm của T2.
- **Bằng chứng thiếu ở đợt 234:** `hole-recheck30.log` vắng trong round233-t2 (chỉ
  còn .py + all-file) — T2-235 không cần sửa lại, chỉ ghi nhận (nhắc lại từ §11-234).
- **Reboot #184→#185:** lần thứ 5 liên tiếp không lên kế hoạch (T7-235); parent
  cần xác nhận trạng thái respawn của các luồng khác trước khi đóng đợt 235
  (T2-235 chỉ quan sát được T01/T5/T7/T9/T56/P3/P4 hoạt động sau reboot — xem §0).

## §12. Cờ đã nộp

- `.done` 0 B (`docs/PHASE9_ROUND235_T2_LIMITS.md.done`) tạo 07:26:43Z, gate-clean (waits=0).
- Paths file `repo-1-push/paths-loop/phase9-round235-t2.txt` 73 B, 2 entry NUL-delimited
  (`docs/PHASE9_ROUND235_T2_LIMITS.md` + `.done`), tạo 07:26:43Z, gate-clean (waits=0).
- Log build-loop: xem `build-loop-log.md` (ghi ngay sau khi LIMITS hoàn thiện, gate-checked).
- Cờ nộp ~07:26Z 05/12/2026 (14:26 +07) — trước hạn nộp ~15:00 +07, trước hạn cứng 08:35:51Z.
- Ghi chú cửa lúc đóng: lúc ghi LIMITS (07:26:36Z) không có cửa nào mở (waits=0);
  cửa W1 ~07:14–07:22Z và cửa DECODE #2 07:22:05–~07:26Z đã đóng trước gate check 07:26:27Z.

## §13. Kiểm chứng sau ghi

- LIMITS lúc ghi lần đầu (trước §12/§13): 28.465 B / md5
  `f246a39e2eda540e82b02617bc5f98f8` (07:26:36Z, gate waits=0).
- `.done`: 0 B, tạo 07:26:43Z — xác minh `ls -l` (0 B).
- Paths file: 73 B, 2 entry NUL-delimited, tạo 07:26:43Z — xác minh `od -c`
  (`docs/PHASE9_ROUND235_T2_LIMITS.md\0docs/PHASE9_ROUND235_T2_LIMITS.md.done\0`).
- §12/§13 fill sau (gate-checked, xem log script); md5/size CUỐI của LIMITS xem
  build-loop-log.md (đo sau khi fill, tránh tự tham chiếu).
