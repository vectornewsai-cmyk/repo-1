# PHASE 9 — ROUND 234 — T2 LIMITS (mù / ENOSPC / (m)-FINAL / evidence)

T2-234 — session `f781d58e-0f6d-4d5d-bda9-16b1e53630ea`, thư mục làm việc
`~/workspace/goals/capcut-clone-video-editor/hidden_files/round234-t2/`.
Hạn cứng 12:35:51 +07 05/12/2026 (05:35:51Z). Nộp cờ ~12:00 +07.

## §0. Nguồn parent + boot + sự kiện reboot giữa đợt

- **Số parent-233 đã chốt (DÙNG, không dùng số T10-233 nếu khác):** đợt 233 =
  13/121/121/119 (batch/entry/đường dẫn/file mới); 111–233 = 1.326/3.641/3.236/3.033;
  204–233 = 389/1.713/1.653/1.626; 1–233 = 1.948/9.290/5.794/5.794. Tập loại trừ
  = 4 entry (parent-231). Chuỗi khớp = 7 (T10-233 = 5, coordinator-233 = 6,
  parent-233 = 7).
- **Đợt 233 đã đóng (parent, 03:23Z 05/12/2026):** §14.2-233 viết trực tiếp, 19 bullet
  (a)–(s); aggregate-233 = 66.301 B / md5 `8eb3ae5a`. **Đợt 233 = đợt sạch thứ 25**
  (§14.2 TRỐNG khi T10 đóng và khi parent đọc); tổng điền sẵn GIỮ 32; viết lại sau
  khi đóng GIỮ 7 đợt. Verdict đợt 233: CHẤP NHẬN CÓ ĐIỀU KIỆN; FULL PASS: KHÔNG.
- **Boot #184 (boot hiện tại — xác minh trực tiếp):** btime 1796439335 = 02:55:35Z
  05/12/2026; boot_id `e0c65b44-bbbb-402a-bce2-096e986f1bce` (`/proc/stat` btime +
  `/proc/sys/kernel/random/boot_id`). Boot #183 (btime 1796431715 = 00:48:35Z
  05/12/2026, boot_id `c934e821-...`) sống 7.620 s rồi chết 02:55:35Z. Boot #182
  sống **4.119 s** (1796431715 − 1796427596; số 2.919 s trong T01/T2/T56-233 là SAI
  — parent (f)-233). Boot #181 sống 50.216 s (09:43:00Z → 23:39:56Z 04/12/2026).
- **REBOOT GIỮA ĐỢT 234 (02:55:35Z):** reboot #183 → #184, 20 phút sau khi đợt 234
  mở (02:35:51Z), giết toàn bộ các luồng đợt 234 đang chạy trên #183. T2-234 được
  spawn SAU reboot (thư mục round234-t2 tạo 03:26Z) nên không mất việc. Các luồng
  khác đã respawn và quan sát thấy hoạt động sau reboot: T4-234 (cửa W1 03:31–
  ~03:41Z), P3-234 (nhiều cửa DECODE), T9-234 (ram-sampler live tới 04:24Z),
  T56-234 (boot-check log 03:52Z). **Trạng thái respawn đầy đủ của 11 luồng còn
  lại vẫn KHÔNG RÕ với T2-234** — parent kiểm tra trước khi đóng đợt (xem §11).

## §1. (m) FINAL #181 + #183 — ĐỀ XUẤT (parent quyết)

- **Thô #181 (muse.db, `scheduler.events`, epoch [1796368881, 1796427596)):**
  eid 13269 `requeued_after_restart` @1796377441.357158, eid 13270 `succeeded`
  @1796377451.549542 (10,192 s sau requeue), run 264 rid
  `68223e3e-f7af-4969-b9f6-5985c5df9446`. **THÔ #181 = 61,357 s (61,357158 exact),
  CHỈ 1 leg.** Không có dispatched/reattached sau requeue; đây là event đầu tiên
  trong cửa sổ [btime #181, btime #182).
- **Thô #183 (muse.db, epoch [1796431715, 1796439335)):** eid 13335
  `requeued_after_restart` @1796431765.191283, eid 13336 `dispatched`
  @1796431765.269167, eid 13337 `reattached_after_restart` @1796431765.299607, run
  `c2d2b185`. **THÔ #183 = 50,191 / 50,269 / 50,300 s** (exact 50,191283 /
  50,269167 / 50,299607).
- **(m) #182 RỖNG:** zero requeued/reattached trong [1796427596, 1796431715); chỉ
  có dispatched/succeeded thường của các run khác + dispatch gốc eid 13318 của run
  `c2d2b185` @1796427710.222 (không phải event phục hồi sau restart).
- **d+φ MISSING cho cả #181 và #183** (tìm toàn bộ thư mục round233-*: không luồng
  nào đo drift/phi). d+φ quan sát được [+0,515, +1,390] (T2-232/T2-233); khoảng rộng
  lịch sử [0,447, 1,818] (T2-228).
- **Envelope (phương pháp T2-223, E = THÔ − (d+φ), envelope [E−3,51, E+0,13], cửa
  [33, 49,8]):**
  - **#181: envelope hẹp [56,457, 60,972]; rộng [56,029, 61,040]; biên cực đoan
    [−2,+4] → [53,847, 63,487] — TẤT CẢ nằm hoàn toàn TRÊN [33, 49,8] → FINAL #181
    = 0, robust STRONG dưới cả hai cách đọc (đề xuất — parent quyết).** Lật sang 1
    cần d+φ ≥ 11,687 s (8,4× max từng quan sát). Caveat 1 leg: tiền lệ #173 (1 leg,
    39,791 ms) đã được phán FINAL=1 qua neighbor-envelope và parent chấp nhận
    ((b)-228) — 1 leg không ép UNDETERMINED; biên ở đây lớn hơn mọi sai số d+φ
    có thể.
  - **#183: envelope hẹp leg1 [45,291, 49,806] (vượt cap 0,006 s); leg2 [45,369,
    49,884] (+0,084); leg3 [45,400, 49,915] (+0,115). Khoảng rộng tới [44,972,
    49,983]. Lật sang 1 cần d+φ ≥ 0,521/0,599/0,630; lật sang 0 cần d+φ <
    −3,119/−3,041/−3,010 → FINAL #183 = UNDETERMINED (fail-closed, đề xuất —
    parent quyết).** Tiền lệ #176 (envelope straddle cap 0,615 s → UNDETERMINED;
    parent bác cách đọc chỉ lấy biên trên, (d)-230) và #167. Biên 6 ms nhỏ hơn xa
    độ chính xác đồng hồ (wall clock chạy nhanh ≥ 33 s).
- **n-count: 90/105 → 90/106** (#181 = 0 chỉ cộng mẫu số; #183 UNDETERMINED không
  cộng gì — tiền lệ T2-230: #175 U, #176 U, #177 0 → 87/101 → 87/102).

## §2. ENOSPC

- **FINAL #181 + #182 ENOSPC = UNDETERMINED (parent (d)/(n)-233, CHÍNH THỨC — ghi
  nhận):** chuỗi 84 → 86, tập 29 → 31, liên tiếp 19 → 21. T9-234 chưa nộp LIMITS
  lúc T2-234 đóng (kiểm 04:24Z) nên đối chiếu #181/#182 dùng số parent-233; không
  đo thêm.
- **#183 prefreeze (T9-233 §6.3):** 13/13/13 @01:04:57Z → 60/56/54 @01:20:18Z →
  91/87/85 @01:55:19Z → **93/89/87 @01:57:28Z** (đọc tay; ba grep lệch nhau từ giữa
  — 6 dòng lẻ @01:17:37–01:18:05Z, systemd/logind/dbus). #183 chết 02:55:35Z; đuôi
  mù 01:57:28Z → 02:55:35Z = **3.487 s (58m07s)** không quan sát.
- **T9-234 pin #183 (`t9-234-pin183.out`, 03:28Z — đối chiếu trực tiếp):** main-233 +
  live-233 n=60, 00:58:03–01:57:06Z, CEIL=0; max bal 5.903.576 kB = 91,62%
  @01:48:05Z; min avail 440.200 kB @01:01:03Z; last bal 5.563.220 = 86,33%, avail
  1.045.508 kB @01:57:06Z; bal≥6M: 0; avail<512k: 1; avail<300k: 0; gap_to_CEIL
  880.604 kB; đuôi mù (wall) 3.509 s (từ sample sampler cuối 01:57:06Z — dài hơn
  22 s so với đuôi mù 3.487 s tính từ lần đọc tay 01:57:28Z; cả hai đều là điểm quan
  sát cuối hợp lệ, kết luận không đổi); climb 60 s nhanh nhất +342.864 kB/phút
  (01:09:04→01:10:04Z); re-pin cần 154,1 s ở tốc độ đó; burst @60s cần 1,60× burst
  #173; sustained trên toàn đuôi mù 251,0 kB/s = 15.057 kB/phút — thấp hơn xa
  climb nhanh nhất từng quan sát → **re-pin trong đuôi mù KHÔNG loại trừ được,
  và cũng không quan sát được → FINAL #183 ENOSPC = UNDETERMINED (fail-closed,
  đề xuất — parent quyết).**
- **Chuỗi/tập ENOSPC sau #183: chuỗi 86 → 87, tập 31 → 32** ({#150–#157}=8 +
  {#159,#160}=2 + {#162–#183}=22), **liên tiếp 21 → 22** (#162–#183).
- Lưu ý: "59 dòng @01:18:57Z" của T56-233 là phép đo khác (journal `-b` grep),
  không phải chuỗi grep của T9 — T9-234 đối chiếu khi nộp LIMITS. LIMITS T9-234
  chưa lên lúc T2-234 đóng; parent/T10 đối chiếu lại số pin183 với LIMITS T9-234
  khi nó lên.

## §3. Blind #75

- **Gen:** B0 = 2026-11-21T11:15:18Z (1795259718, frozen); B1 = 2026-12-05T04:01:38Z
  (1796443298); cửa sổ 1.183.580 s. repo-1: **14.211** file (+162 so với 233, 1 s,
  stderr 0); hidden_files: **38.707** (+1.308, 1 s, stderr 0); outside: **33.787**
  (+929, 46 s, stderr 1 dòng: find `/home/hatch/.stagged-uploads`: Permission
  denied — lành tính, như 227/231/232/233); tmp: **697** file (0 s; tăng từ 13 —
  tmp được tạo lại sau reboot #184). DECODE chờ 2×60 s trước repo-1 (cùng cửa với
  probe). Gen xong 04:04:27Z.
- **Merged #75 (xong 04:05:43Z, log 12.966 B):** unique second-marks **26.250**
  (+638 so với 25.612). Gap không đổi: **R 1.344 s OPEN; S 3.235 s OPEN; T 627 s
  CLOSED; U max gap 43.248 s OPEN** (2026-12-02T11:43:11 → 2026-12-02T23:43:59).
  U top-8 thay đổi: gap #2 MỚI 42.993 s (2026-12-04T11:45:07 → 2026-12-04T23:41:40
  — cửa sổ scheduler chết, OUTAGE parent (e)-233 đã đếm 4); gap #6 nới 21.113 →
  21.350 s (mark cuối dời 17:39:05 → 17:43:02Z 03/12). R marks 53 file-marks; T
  marks 598.
- **Content #75 (xong 04:05:56Z, log 31.012 B):** file second-marks 26.250; UNION-A
  U 45.102 marks; UNION-B U **45.188** marks (+638 so với 44.550), max gap 43.248 s
  OPEN. R UNION-A 12 marks, max 1.222 s OPEN; R UNION-B 13 marks, max 1.211 s OPEN;
  S UNION-A 647 marks; S UNION-B 648 marks, max 591 s CLOSED; T UNION-A 356 marks.
  Per-source (trong U): replay-watch-228: 56; 229: 221; 230: 272; 232: 70 (không
  đổi); **233: 142** (lúc T2-233 đọc chưa tồn tại — file xuất hiện sau, nay 142
  dòng); **234: 42** (live, T56-234 đang chạy); ram-sampler-228: 124; 229: 130;
  230: 125; 232: 82 (không đổi); **233: 67** (lúc T2-233 đọc chỉ có 7); **234: 21**
  (live); ram-sampler-224 MISSING (không có trong source list, như 214/180 trước
  đây); 231 không bao giờ gồm trong source list. "System marks" vẫn dừng ở #103
  (stale, như đợt 233).
- **Sessions #75 (xong 04:05:37Z, log 2.491 B):** exec-logs mtime trong cửa sổ:
  **266** (so với 202 đợt 233 — tăng do burst đợt 234 + reboot); skipped
  own-session marker logs: **14** (xác minh từng file — xem dưới); **jump witness
  #64–#86: TẤT CẢ 0**; exec-logs có content timestamp trong R-gap: **0**; trong
  U-gap: **0**; exec-logs mtime trong R/S/T: 0/0/0; trong U: 266. R-head 0/0/0/0/0;
  R-tail 2/51/0/0/0; S-head 5/118/9/0/0; S-tail 0/38/0/0/0; T-head 4/135/98/0/0;
  T-tail 1/42/1/0/0; U-head 0/5/0/0/0; U-tail 27/131/1367/65/1 (outside 1.367 =
  burst hoạt động đợt 234, 03:42–04:01Z).
  - 14 log bị skip (đều là quote phân tích, không phải activity — tái tạo độc lập
    = 14/14, khớp sessions.py): 9 quote "round233-t2": `proc_148b2ceee270.log`,
    `proc_af3e8173b492.log`, `proc_e43b4dbf82a6.log` (agent 0f74b293),
    `proc_992aaab7bbed.log` (agent 7bffd52a), `proc_24bc982c0b61.log` +
    `proc_914a57e169e5.log` (agent 876f9d10), `proc_cd55be022d1f.log` (agent
    aba3efee), `proc_1dc7aa8159d5.log` (agent ce8c58c4), `proc_7aa3edbd4c5b.log`
    (agent d30e723f); 4 quote "round232-t2" (cả 4 đã có trong 6 log của đợt 233):
    `proc_7c85fd3c28b4.log` (agent 2d027821), `proc_38732ad26e43.log` (agent
    d21bcfa6), `proc_2a2f6abc38dc.log` (agent e2faa44e), `proc_4530ad07d0ba.log`
    (agent ee1fdc1b); 1 quote "m-check189": `proc_95a0f76ce779.log` (agent
    ec470fb2, cũng đã có đợt 233). Ngoài ra 30 log trong các thư mục MY_AGENT_DIR_*
    của T2-231/232/233/234 bị skip theo thư mục (không tính vào 14).
- **Witness #75 (xong 04:05:33Z, log 4.627 B):** 266 exec-logs; 14 skipped
  quote-marker logs; **jump witness #87–#170: TẤT CẢ 0 (84 dòng).**
- **Triage (quan trọng):** log false-witness duy nhất `proc_cade6b00631e.log` (mảnh
  m56 T2-229 — FALSE WITNESS đợt 232) **VẪN BỊ PRUNE** (`find` xác nhận không còn
  file). Số 1-each ở #64–#170 đợt 232 đều là một log đó; nay = 0. **Không tồn tại
  true jump witness nào. Kết luận blind #75: không jump witness, không R/U-gap
  content hit — blind đứng.**

## §4. EPERM #151

- **Probe #151:** bắt đầu 04:01:38Z, chờ DECODE 2×60 s, ghi sạch 04:03:38Z;
  **ok=2 fail=0, boot `e0c65b44` (#184)**, heartbeat n=151 (ts=2026-12-05T04:01:38Z).
  Log ghi: `boot changed c934e821 -> e0c65b44 (reboot 02:55:35Z, #184)`. Hai nhãn
  `probe#150` cũ trong script đã sửa sau khi chạy (cosmetic; nội dung file đã ghi
  đúng probe#151 — xem §8).
- **Sweep #151:** cửa sổ [2026-12-05T00:56:58Z, 2026-12-05T04:01:38Z], epoch
  [1796432218, 1796443298]; 324 file `*.log` có mtime trong cửa sổ; **2 file có
  hit, tổng 3 occurrence — ĐỀU LÀ QUOTE:** `proc_0c237322f39f.log` (agent 09c604b5,
  1× "Operation not permitted" — dòng `dmesg: read kernel buffer failed: Operation
  not permitted` trong boot-check của T56-234, lỗi dmesg thiếu quyền chuẩn, không
  phải sóng EPERM) + `round233-t2/eperm-sweep233.log` (1× "Operation not permitted"
  + 1× "sóng EPERM đã tắt" — quote lại kết quả sweep-233); **0 hit "sóng EPERM vẫn
  bật" → sóng TẮT, lần thứ 15 liên tiếp TẮT** (#136–#146 + #148 + #149 + #150 +
  #151; #147 bỏ qua, sweep-covered).

## §5. Hole-recheck #31

- **36 hole, NEW=0 sau phân loại** (script đếm cơ học NEW=74 ở H-U26 — xem dưới).
  Known merged marks 21.111; known #88? base 557. Whole-tree files mtime trong
  union range: **107.779** (+2.109 so với 105.670); find stderr 1 dòng
  (`.stagged-uploads` Permission denied).
- **H-U26 (2026-11-27T18:26:49Z..2026-11-27T20:36:01Z): inside=74, float-trap=0,
  NEW=74 (cơ học) — PHÂN LOẠI: KHÔNG PHẢI HOLE MỚI.** Cả 74 đều là file
  `libgst*.so` trong `/home/hatch/workspace/tmp-q6r3-debroot/usr/lib/.../gstreamer-1.0/`,
  cùng mtime **2026-11-27T18:55:00.000000000Z** (giống nhau tới nanosecond — timestamp
  của package), và cùng **sinh ra (btime) trong cửa sổ 134 ms
  2026-12-05T01:21:14.058–01:21:14.192Z** — MỘT lần giải nén .deb duy nhất trong
  đợt 233. mtime 27/11 là timestamp package được bảo toàn, KHÔNG phải activity
  trong hole. T2-233 bỏ lỡ chúng vì find hole của 233 chạy 01:14:46–01:17:21Z,
  giải nén xảy ra 01:21:14Z — 4 phút sau (LIMITS-233 §5 ghi NEW=0 đúng lúc đó;
  chúng cũng vắng trong `blind233-outside.txt` và `holerecheck233-all.txt`).
- Float-traps tổng **350** (khớp pattern đợt 233): H-S3 1, H-U2 1, H-U3 10, H-E1-88
  323, H-U9 1, H-U11 1, H-S4 1, H-T2 1, H-U12 1, H-U13 2, H-U14 3, H-U15 1, H-U16 3,
  H-U23 1; các hole còn lại 0.
- Output `holerecheck234-all.txt` 15.181.886 B / md5
  `3da8a4594c8ad97428f752cbdb8eb5d3` (107.779 dòng), copy từ /tmp vào round234-t2
  sau gate check mới (F-217-T2-5).
- Lưu ý: T2-233 ghi "37 hole" ở LIMITS-233 §5 nhưng script hole-recheck233 trên đĩa
  cũng chỉ có 36 entry (như script 234) — có thể T2-233 đếm nhầm; số hole thực tế
  cả hai đợt đều là 36. Và **`hole-recheck30.log` của T2-233 VẮNG trong round233-t2**
  (chỉ còn .py + all-file) — thiếu bằng chứng log ở đợt 233; log hole-recheck31 của
  đợt này tồn tại đầy đủ (`hole-recheck31.log` 9.675 B stdout). Docstring script
  kế thừa mâu thuẫn cosmetic từ 233 ("SIXTY-SIXTH time" ở header vs "FORTY-NINTH
  check" ở H-E1-88) — không phải lỗi adapt của đợt này.

## §6. Evidence-check

- **41-list: present 0/41, MISSING 41, NEW missing since 227: 0.**
- **349-list: present 0/349, MISSING 349, NEW missing since 227: 0.**
- Survivor #100 `proc_34889a901a7e` MISSING — bộ chứng cứ #100 nay **0/6** (không
  đổi; file cuối cùng mất giữa đợt 193 và 194).
- Outputs (round234-t2, chạy 04:23:50Z, waits=0 — tái dùng blind lists 189 nên chỉ
  mất 0,5 s): `evidence-check234-349.txt` 34.202 B / md5
  `72bc2a2e91e345f194a0c5ffbe4dce15` (byte-identical với 233);
  `evidence-check234-missing.txt` 34.202 B / md5 `72bc2a2e91e345f194a0c5ffbe4dce15`;
  `evidence-check234-41missing.txt` 4.018 B / md5
  `6b4bfa0e61780caa0e0d044180bc8605` (byte-identical với 233);
  `evidence-check234-newmissing.txt` 1 B / md5
  `68b329da9893e34099c7d8ad5cb9c940` (byte-identical với 233).

## §7. (m) #56 attempt 75

- **Attempt 75: +0 (lần thứ 14 liên tiếp, đợt 62–75); TỔNG GIỮ 222, STILL CONDITIONAL.**
- DB totals (muse.db fresh, ~03:37Z 05/12/2026, kiểm TRƯỚC W-counts): thread_actions
  10.845 → **10.848** (+3); message_threads 1.005 → **1.002** (−3); spaces.user_state
  4 (=); embedding_models 1; client_rendering 1; null_state_seed 1; chat_preferences
  1; message_mailbox 4.615 → **4.634 (+19)**; agent.token_usage 0 (=);
  agent_message_token_usage 2.567 → **2.561 (−6)**; resume_projection 77.184 →
  **77.097 (−87)**; shell.user_state 5 (=).
  - Hai bảng giảm (−6/−87) trong khi mailbox tăng (+19) — không phải pattern
    purge/compaction 3-bảng-giảm của lần 74; ghi trung thực, không ảnh hưởng phán W
    (W = 0 ở mọi đợt trước đó).
- **token_usage check #10: 0 rows, min/max created_at NULL/NULL — wipe lan 2 vẫn tồn
  tại, KHÔNG có bằng chứng wipe lan 3.**
- **18 W-counts ALL = 0** (15 UNION ALL + 3 resume_projection, gồm (clxvi)
  message_mailbox accepted_at và (clxx) agent_message_token_usage created_at;
  W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217]).
- Kiểu cột KIỂM LẠI từ table docs trước khi chạy (như lan 73/74, KHỚP TOÀN BỘ).
  Schema: 194 tables (không đổi). Never-mentioned grep: **0 bảng** (84 file m56 —
  pool cạn hoàn toàn).
- File-based (xong 04:04:44Z, `m56-234.log` 51.543 B / md5
  `d847e1e537f551ee74a3180955506fd7`): (vii) **330 file** trong D (find stderr 0;
  danh sách byte-identical với lan 74 — diff vs m56-233.log chỉ 2 dòng gate header
  + DONE, 0 dòng file-list); (viii) **0 exec-log** trong D; (vii-b) R lower-anchor
  trống; (vii-c) max-marker neighbourhood trống; max mtime trong D
  2026-11-20T20:15:33.130Z (round156-t10.done — khớp lan 74).
- Chi tiết đầy đủ trong ADDENDUM 75 của `m56-234.py` (md5
  `d7f46d35c195cb4da91c746fea4ab507` sau khi append).

## §8. Gate wrapper + lỗi adapt trong đợt

- **Gate wrapper:** `gate234.py` / `gate-write-234.py` adapt từ gate233; `gate234.py`
  sửa tay 5 cặp (module label, `round233-t4`→`round234-t4`,
  `GATE233_MARKERS`→`GATE234_MARKERS`, `GATE233 `→`GATE234 `, docstring
  `gate-write-233.py`→`gate-write-234.py`). Selftest **ALL PASS (A/B/C)**; Test C:
  wrapper chờ 8,2 s (lệnh 5 s + marker tới 8 s) và chỉ ghi sau khi marker sạch.
  Selftest log `gate-selftest234.log` 1.300 B / md5
  `9d6da8ad6e4e68ea85f7b06dcd0dc037`, waits=4 (cửa DECODE 04:00:32–04:04:32Z).
- **Lỗi adapt #0 — `adapt234.py` (phát hiện ngay lần chạy đầu):** assert bắt lỗi
  typo của chính T2-234 ở cặp eperm-probe ts (old string ghi `nn=151` thay vì
  `nn=150`); `eperm-probe234.py` KHÔNG được ghi ở lần chạy lỗi; 6 file đầu đã
  adapt xong. Đã sửa dòng 143 bằng sed gate-checked, copy lại toàn bộ script mới +
  chạy lại adapt → **ADAPT DONE 03:58:23Z** (gate-write 13, gen 16, merged 12,
  content 9, sessions 12, witness 5, eperm-probe 20, eperm-sweep 6, hole-recheck 19,
  evidence-check 15, m56 2 replacements). Hai lần sửa tay của F-233-T2-1/2 đã đưa
  vào thành cặp tường minh lần này (sessions gate import/require_clear/
  sessions-234.txt; evidence-check output dir + gate import).
- **Kiểm tra sau adapt (03:58:51Z):** grep leftover đầy đủ, không cắt `head`, không
  exclusion rộng — mọi "233"/"232" còn lại đều là lịch sử hợp lệ (MY_AGENT_DIR_233,
  marker tuples, replay-watch-232/233 + ram-sampler-232/233 source lists, ADDENDUM
  73/74, docstring "T2-232 brief"). Token 234 mới đã xác minh: replay-watch-234 /
  ram-sampler-234 trong content.py; MY_AGENT_DIR_234 = session id của đợt này +
  skip blocks trong sessions/witness; sessions-234.txt; evidence-check234 output
  trong round234-t2; probe#151/n=151; W234; placeholder `__PROBE151_TS__` trong
  sweep; M56-234 DONE print. **py_compile ALL OK.**
- **Lỗi adapt #1 (cosmetic) — `eperm-probe234.py`:** 2 nhãn gate cũ `probe#150`
  chưa được adapt (`probe#150 append eperm-probe-v2.log`,
  `probe#150 write eperm-probe-v2.heartbeat`) — phát hiện từ log probe#151 sau khi
  chạy; đã sửa 04:04:26Z (gate-clean). Phép đo không bị ảnh hưởng (nội dung file đã
  ghi đúng probe#151). Cùng loại với lỗi cosmetic của T2-233.
- **Lỗi quy trình #1 — content chạy song song với merged:** lần chạy content đầu
  FAIL `FileNotFoundError: blind234-fifthscope.txt` (merged chưa ghi xong file đó
  — T2-234 chạy song song 4 job); chạy lại sau khi merged xong → thành công
  04:05:56Z. **Lần chạy lỗi không ghi gì** (wrapper exit 1, output KHÔNG được ghi).
  Bài học: merged phải xong TRƯỚC content (phụ thuộc tuần tự); không chạy song
  song hai job có phụ thuộc file.
- **Quy trình đứng đã tuân thủ:** spawn nền KHÔNG redirect ra file; kiểm gate tường
  minh TRƯỚC mọi lần ghi adapt; không ghi trước khi kiểm gate lần đầu.
- **Đề xuất cờ F-234-T2 (parent quyết):** F-234-T2-1 (2 nhãn gate `probe#150` cũ —
  lỗi adapt cosmetic, đã sửa, phép đo không ảnh hưởng); F-234-T2-2 (chạy content
  song song với merged — lỗi quy trình, không ghi gì, đã chạy lại thành công).
  **Không có ứng viên vi phạm W1/DECODE nào trong đợt này** — xem §10.

## §9. Ghi chú sản phẩm

- Đợt 234 (đợt thứ 44 theo hướng mới). Luồng T2 không đóng góp code sản phẩm trong
  đợt này — chỉ đo đạc / bằng chứng / phán (m)-FINAL. Không có ghi chú sản phẩm mới
  từ T2-234.

## §10. Self-check marker log (mọi lần ghi của T2-234)

| # | Lần ghi | Thời gian (Z) | Gate | Kết quả |
|---|---------|---------------|------|---------|
| 1 | Adapt: cp 13 script round233-t2 → round234-t2 | 03:43:09 | Gate-checked, sạch | Sạch |
| 2 | Sửa tay gate234.py (5 cặp) | Trước gate check #3 (03:44:57Z) — trước khi cửa DECODE được quan sát lần đầu; giờ chính xác không khôi phục được (mtime bị ghi đè bởi adapt lần 2, 03:58:24Z) | Sạch theo thứ tự ghi |
| 3 | Viết adapt234.py (12.328 B) | 03:58:03Z (mtime) — sau all-clear 03:54:34Z | Ghi sạch |
| 4 | Adapt lần 1 (FAIL ở cặp eperm-probe ts) | ~03:51–03:55 | Gate-checked | KHÔNG ghi eperm-probe234.py (assert bắt); 6 file đầu đã adapt |
| 5 | Sửa sed dòng 143 adapt234.py + copy lại + chạy lại adapt | 03:58:24Z (mtime toàn bộ 13 script) — sau all-clear 03:54:34Z | ADAPT DONE 03:58:23Z |
| 6 | Kiểm tra sau adapt (grep + py_compile) | 03:58:51 | Sạch (DECODE #2 mở 03:59:40Z, sau bước này) | Sạch |
| 7 | Gate selftest log | 04:00:32–04:04:32 | DECODE chờ 4×60 s | Ghi sạch 04:04:32Z, 1.300 B |
| 8 | EPERM probe #151 (log + heartbeat) | 04:01:38–04:03:38 | DECODE chờ 2×60 s | Ghi sạch 04:03:38Z, ok=2 fail=0 |
| 9 | Blind gen (5 file) | 04:01:38–04:04:27 | DECODE chờ 2×60 s trước repo-1 | Ghi sạch |
| 10 | m56 file-based (log) | 04:01:46–04:04:44 | waits=0 | Ghi sạch 04:04:44Z, 51.543 B |
| 11 | Sửa 2 nhãn probe#150 trong eperm-probe234.py | 04:04:26 | Sạch | Sạch (cosmetic) |
| 12 | Điền W1 sweep = ts probe#151 | 04:05:17 | Sạch | Sạch |
| 13 | Blind merged (log) | 04:05:34–04:05:43 | waits=0 | Ghi sạch 04:05:43Z, 12.966 B |
| 14 | Blind sessions (log + sessions-234.txt) | 04:05:33–04:05:37 | waits=0 | Ghi sạch 04:05:37Z, 2.491 B |
| 15 | Blind witness (log) | 04:05:33 | waits=0 | Ghi sạch, 4.627 B |
| 16 | Blind content lần 1 (FAIL FileNotFoundError) | 04:05:33 | — | KHÔNG ghi gì (wrapper exit 1) |
| 17 | Blind content lần 2 | 04:05:56 | waits=0 | Ghi sạch 04:05:56Z, 31.012 B |
| 18 | EPERM sweep #151 (log) | 04:06–04:15:19 | DECODE chờ 2×60 s | Ghi sạch 04:15:19Z, 1.024 B |
| 19 | Hole-recheck (/tmp all-file + stderr) | 04:18:27–04:18:28 | waits=0 | Ghi sạch vào /tmp |
| 20 | Hole-recheck (log) | 04:18:29 | waits=0 | Ghi sạch, 9.792 B |
| 21 | Copy holerecheck234-all.txt /tmp → round234-t2 | 04:23:39 | Sạch (gate check mới) | Sạch, md5 khớp |
| 22 | Evidence-check (4 output + log) | 04:23:50 | waits=0 | Ghi sạch 04:23:50Z |
| 23 | ADDENDUM 75 (m56-234.py) | 04:26:09 | Sạch | Sạch |
| 24 | Tạo write-limits234.py (script ghi LIMITS này) | 04:39:26Z (mtime) — sau gate check sạch 04:37:46Z; marker vắng lại lúc 04:40:02Z | Sạch |
| 25 | LIMITS-234 này | (xem §12/§13) | (xem §12/§13) | (xem §12/§13) |

- **Cửa W1 quan sát trong đợt:** 1 cửa 03:31:34–~03:41Z (T4-234 calm measurement
  attempts 2/3; marker mtime 03:31:34.9Z). Sau đó 0 cửa W1 quan sát. **Cửa DECODE
  quan sát:** #1 ~03:44:57–~03:51:18Z (marker mtime 03:47:16Z); #2 ~03:59:40–
  ~04:03:38Z (probe chờ 2×60 s; selftest chờ 4×60 s tới 04:04:32Z); #3 ~04:13–
  04:15:19Z (sweep chờ 2×60 s); #4 mở ~04:34:31Z (đang mở lúc T2-234 chuẩn bị ghi
  LIMITS — chờ đóng mới ghi, xem §12).
- **Kết luận tự kiểm: 0 lần ghi đo đạc nào của T2-234 rơi vào cửa W1/DECODE.** Hai lỗi
  adapt/quy trình (§8) không phải vi phạm gate. Mọi lần ghi đều qua gate234 /
  gate-write-234.py với re-check ngay trước ghi.

## §11. Bàn giao cho T2-235

- (m) FINAL #184 khi #184 chết (thô T7-234: 43,015/43,101/43,147 ms — cho T2-235;
  envelope như §1). ENOSPC #184 thô 37 dòng @03:42:07Z (T56-234) — cho FINAL đợt sau.
- ENOSPC #184 FINAL (T9-234 đo + T9-235 đề xuất; đối chiếu pin183 của T9-234 khi
  LIMITS T9-234 lên).
- Blind #76 / EPERM #152 / hole-recheck #32 / evidence-check — chạy lại đầy đủ.
- (m) #56 attempt 76, token_usage check #11.
- U-gaps 01–03/12: EXAMINED-NOT-ADDED làm hole (chỉ mở lại khi có bằng chứng activity
  trong gap).
- Gate wrapper: `gate234.py` / `gate-write-234.py` (đã sửa + kiểm thử xong).
- **Adapt:** kiểm provenance label + UUID bằng tay, KHÔNG sed mù; sau adapt chạy grep
  leftover KHÔNG exclusion rộng + KHÔNG `head` cắt ngắn; smoke-import từng script
  trước khi chạy; **merged phải xong TRƯỚC content** (phụ thuộc tuần tự — F-234-T2-2);
  kiểm cả nhãn gate của log-append/heartbeat khi adapt probe (F-234-T2-1).
- **Hole H-U26:** 74 file debroot (born 01:21:14Z 05/12, mtime package 18:55:00.000Z
  27/11) là artifact giải nén .deb — nếu xuất hiện lại ở đợt sau, phân loại như cũ,
  không tính hole mới.
- **Bằng chứng thiếu ở đợt 233:** `hole-recheck30.log` vắng trong round233-t2 (chỉ
  còn .py + all-file) — T2-235 không cần sửa lại, chỉ ghi nhận.
- **Reboot #184:** đợt 234 có reboot giữa đợt (02:55:35Z); parent cần xác nhận trạng
  thái respawn của các luồng khác trước khi đóng đợt 234 (T2-234 chỉ quan sát được
  T4/P3/T9/T56 hoạt động sau reboot).

## §12. Cờ đã nộp

- `.done` 0 B (`docs/PHASE9_ROUND234_T2_LIMITS.md.done`) tạo 04:41:21Z, gate-clean (waits=0).
- Paths file `repo-1-push/paths-loop/phase9-round234-t2.txt` 73 B, 2 entry NUL-delimited
  (`docs/PHASE9_ROUND234_T2_LIMITS.md` + `.done`), tạo 04:41:21Z, gate-clean (waits=0).
- Log build-loop: xem `build-loop-log.md` (ghi ngay sau khi LIMITS hoàn thiện, gate-checked).
- Cờ nộp ~04:41Z 05/12/2026 (11:41 +07) — trước hạn nộp ~12:00 +07, trước hạn cứng 05:35:51Z.
- Ghi chú cửa lúc đóng: lúc ghi LIMITS (04:41:06Z) không có cửa nào mở (waits=0);
  cửa DECODE #4 mở ~04:34:31Z đã đóng trước gate check 04:37:46Z.

## §13. Kiểm chứng sau ghi

- LIMITS lúc ghi lần đầu (trước §12/§13): 27.023 B / md5
  `c561d4a6fb9fd9f0039f6ed8663450bf` (04:41:06Z, gate waits=0).
- `.done`: 0 B, tạo 04:41:21Z — xác minh `ls -l` (0 B).
- Paths file: 73 B, 2 entry NUL-delimited, tạo 04:41:21Z — xác minh `od -c`
  (`docs/PHASE9_ROUND234_T2_LIMITS.md\0docs/PHASE9_ROUND234_T2_LIMITS.md.done\0`).
- §12/§13 fill sau (gate-checked, xem log script); md5/size CUỐI của LIMITS xem
  build-loop-log.md (đo sau khi fill, tránh tự tham chiếu).
