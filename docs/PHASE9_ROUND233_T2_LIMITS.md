# PHASE 9 — ROUND 233 — T2 LIMITS (mù / ENOSPC / (m)-FINAL / evidence)

T2-233 — session `d5f46889-8ee2-4efc-9443-1d571af6bb03`, thư mục làm việc
`~/workspace/goals/capcut-clone-video-editor/hidden_files/round233-t2/`.
Hạn cứng 09:35:51 +07 05/12/2026 (02:35:51Z). Nộp cờ ~09:00 +07.

## §0. Nguồn parent + boot + sự kiện reboot giữa đợt

- **Số parent-232 đã chốt (DÙNG, không dùng số T10-232 nếu khác):** đợt 232 =
  13/100/100/99 (batch/entry/đường dẫn/file mới); 111–232 = 1.313/3.520/3.113/2.910;
  204–232 = 376/1.592/1.529/1.503; 1–232 = 1.961/9.390/5.893/5.893. Tập loại trừ
  = 4 entry (3 × `hidden_files/round228-p4/...` + `hidden_files/round231-t2/.done`),
  không entry nào thuộc đợt 232. Chuỗi khớp = 4 (T10-232 = 2, coordinator+parent
  gộp = 3 → 4).
- **Đợt 232 đã đóng (parent, 00:32Z 05/12/2026):** §14.2-232 viết trực tiếp, 19 bullet
  (a)–(s); aggregate-232 = 106.944 B / md5 `0e06abba`. **Đợt 232 = đợt sạch thứ 24**
  (§14.2 TRỐNG khi T10 đóng và khi parent đọc); tổng điền sẵn GIỮ 32; viết lại sau
  khi đóng GIỮ 7 đợt. Verdict đợt 232: CHẤP NHẬN CÓ ĐIỀU KIỆN; FULL PASS: KHÔNG.
- **Boot #183 (boot hiện tại — xác minh trực tiếp):** btime 1796431715 = 00:48:35Z
  05/12/2026; boot_id `c934e821-b76d-421a-9fab-a08bc5fcca43` (`/proc/stat` btime +
  `/proc/sys/kernel/random/boot_id` + `/proc/1` mtime 00:48:51Z = btime +17 s).
  Boot #182 (btime 1796427596 = 23:39:56Z 04/12/2026, boot_id `bcc1b226-...`) sống
  2.919 s rồi chết 00:48:35Z. Boot #181 sống 50.216 s (09:43:00Z → 23:39:56Z).
- **REBOOT GIỮA ĐỢT 233 (00:48:35Z):** reboot #182 → #183 giết toàn bộ các luồng
  đợt 233 đang chạy trên #182. Session T2-233 tồn tại tiếp (persist). P3-233 đã
  resume và cửa DECODE #1 mở 00:45:45Z (trên #182, theo T01-233 — marker được chạm
  lại 00:48:44Z trên #183, 9 s sau boot, 0 B), đóng ~01:04:58Z (~19 phút, bắc qua reboot). **Trạng thái respawn của 11 luồng còn lại sau reboot là
  KHÔNG RÕ với T2-233** — parent phải kiểm tra trước khi đóng đợt (xem §11). Bằng
  chứng T56-233 chưa resume lúc 01:07Z: `round233-t56/replay-watch-233.log` CHƯA TỒN
  TẠI; `round233-t9/ram-sampler-233` chỉ có 7 dòng. Cửa DECODE #2 (P3) quan sát hiện
  01:12:23Z–~01:15:23Z (~3 phút).

## §1. (m) FINAL #180 — ĐỀ XUẤT = 1 (parent quyết)

- **Thô #180 (muse.db, `scheduler.events`, epoch [1796368881, 1796377380)):**
  eid 13242 `requeued_after_restart` @1796368924.802443, eid 13243 `dispatched`
  @1796368924.862638, eid 13244 `reattached_after_restart` @1796368924.923132, run
  `70303ecd-bbfa-4eaf-9a69-be1740572ac9` (run 263).
- **THÔ #180 = 43.802 / 43.863 / 43.923 s** — khớp parent (s)-231 + T7-232 chính xác
  (phép đo độc lập thứ ba).
- **Envelope (phương pháp T2-223, E = THÔ − (d+φ), envelope [E−3,51, E+0,13], cửa
  [33, 49,8]):** d+φ MISSING cho #180; d+φ quan sát được [+0,515, +1,390]. Leg1
  [38,902, 43,417]; leg2 [38,963, 43,478]; leg3 [39,023, 43,538] — cả ba nằm hoàn
  toàn trong [33, 49,8] → **FINAL #180 = 1, robust STRONG dưới cả hai cách đọc
  (đề xuất — parent quyết); n 89/104 → 90/105.**
- Ngưỡng lật: d+φ > 7,292/7,353/7,413 hoặc < −5,868/−5,807/−5,747 (leg1/2/3).

## §2. ENOSPC

- **FINAL #180 ENOSPC = UNDETERMINED (parent (e)-232, CHÍNH THỨC);** chuỗi 83 → 84,
  tập 28 → 29, liên tiếp 18 → 19.
- **#181 prefreeze (T9-232 §6):** 48/48/48 @10:41:22Z trên #181. FINAL #181 ENOSPC
  thuộc T9-233 — T2-233 không đo thêm ENOSPC trong đợt này (nhiệm vụ: (m)-FINAL /
  blind / evidence); xem §11 bàn giao.

## §3. Blind #74

- **Gen:** B0 = 2026-11-21T11:15:18Z (1795259718, frozen); B1 = 2026-12-05T00:56:50Z
  (1796432210); cửa sổ 1.172.492 s. repo-1: **14.049** file (+103 so với 232, 23 s,
  stderr 0); hidden_files: **37.399** (+1.007, 16 s, stderr 0); outside: **32.858**
  (87 s, stderr 1 dòng: find `/home/hatch/.stagged-uploads`: Permission denied —
  lành tính, như 227/231/232); tmp: **13** file (0 s; giảm từ 77 — tmp bị xóa bởi
  reboot #183). DECODE chờ 8×60 s trước repo-1 (cùng cửa với probe). Gen xong
  01:06:56Z.
- **Merged #74 (xong 01:07:28Z):** unique second-marks **25.612** (+383 so với
  25.229). Gap không đổi: **R 1.344 s OPEN; S 3.235 s OPEN; T 627 s CLOSED; U max gap
  43.248 s OPEN** (2026-12-02T11:43:11 → 2026-12-02T23:43:59). R marks 53 file-marks;
  T marks 598.
- **Content #74 (xong 01:07:43Z, log 30.890 B):** UNION-A U 44.220 marks; UNION-B U
  44.306 marks, max gap 43.248 s. R UNION-A 12 marks, max 1.222 s OPEN; R UNION-B
  13 marks, max 1.211 s OPEN; S UNION-A 647 marks; S UNION-B 648 marks, max 591 s
  CLOSED; T UNION-A 356 marks, max 38 s CLOSED. Per-source (trong U):
  replay-watch-228: 56; 229: 221; 230: 272; **232: 70** (lúc T2-232 đọc 09:26Z chỉ
  có 7 — file lớn lên trong phần còn lại của đợt 232); **233: MISSING** (file
  `round233-t56/replay-watch-233.log` chưa tồn tại); ram-sampler-228: 124; 229: 130;
  230: 125; **232: 82** (lúc T2-232 đọc chỉ có 4); **233: 7 dòng**; ram-sampler-214
  MISSING (từ trước); số 231 lấy từ §3.3-232 (replay-watch-231: 36,
  ram-sampler-231: 18 — source lists của content.py không bao giờ gồm 231).
  "System marks" vẫn dừng ở #103 (stale, như đợt 232).
- **Sessions #74 (xong 01:10:26Z, log 2.569 B):** exec-logs mtime trong cửa sổ: **202**
  (so với 248 đợt 232 — đã prune); skipped own-session marker logs: **6** (xác minh
  từng file — xem dưới); **jump witness #64–#86: TẤT CẢ 0**; exec-logs có content
  timestamp trong R-gap: **0**; trong U-gap: **0**; exec-logs mtime trong R/S/T:
  0/0/0; trong U: 202. R-head 0/0/0/0/0; R-tail 2/51/0/0/0; S-head 5/118/9/0/0;
  S-tail 0/38/0/0/0; T-head 4/135/98/0/0; T-tail 1/42/1/0/0; U-head 0/5/0/0/0;
  U-tail 41/247/619/13/0 (outside 619 = burst sau reboot: exec-logs + file
  proactivity 00:37–00:56Z — đếm lại độc lập = 619, khớp).
  - 6 log bị skip (đều là quote phân tích, không phải activity):
    `proc_7c85fd3c28b4.log` (agent 2d027821, "round232-t2");
    `proc_914a57e169e5.log` (agent 876f9d10, "round233-t2");
    `proc_38732ad26e43.log` (agent d21bcfa6, "round232-t2");
    `proc_2a2f6abc38dc.log` (agent e2faa44e, "round232-t2");
    `proc_95a0f76ce779.log` (agent ec470fb2, "m-check189");
    `proc_4530ad07d0ba.log` (agent ee1fdc1b, "round232-t2").
- **Witness #74 (xong 01:15:23Z, log 4.503 B):** 202 exec-logs; 6 skipped quote-marker
  logs; **jump witness #87–#170: TẤT CẢ 0 (84 dòng).**
- **Triage (quan trọng):** log false-witness duy nhất `proc_cade6b00631e.log` (mảnh
  m56 T2-229 — FALSE WITNESS đợt 232) và false hit U-gap `proc_6289e2be52b9.log`
  (deadline được quote) **ĐỀU ĐÃ BỊ PRUNE** (`ls` xác nhận "No such file or directory").
  Số 1-each ở #64–#170 đợt 232 đều là một log đó; nay = 0. **Không tồn tại true jump
  witness nào. Kết luận blind #74: không jump witness, không R/U-gap content hit —
  blind đứng.**

## §4. EPERM #150

- **Probe #150:** bắt đầu 00:56:58Z, chờ DECODE 8×60 s, ghi sạch 01:04:58Z;
  **ok=2 fail=0, boot `c934e821` (#183)**, heartbeat n=150. Log ghi: `boot changed
  e94fd474 -> c934e821 (reboots 09:43:00Z #181, 23:39:56Z #182, 00:48:35Z #183)`.
  Hai nhãn `probe#149` cũ trong script đã sửa sau khi chạy (cosmetic; phép đo không
  bị ảnh hưởng).
- **Sweep #150:** cửa sổ [2026-12-04T09:08:38Z, 2026-12-05T00:56:58Z], epoch
  [1796375318, 1796432218]; 248 file `*.log` có mtime trong cửa sổ; **1 file có hit:
  `round232-t2/eperm-sweep232.log`** (2× "Operation not permitted" + 2× "sóng EPERM
  đã tắt" — đều là quote lại kết quả sweep-231/228); tổng 4 occurrence; **0 hit "sóng
  EPERM vẫn bật" → sóng TẮT, lần thứ 14 liên tiếp TẮT** (#136–#146 + #148 + #149 +
  #150; #147 bỏ qua, sweep-covered).

## §5. Hole-recheck #30

- 37 hole, **NEW=0** (như đợt 232). Known merged marks 21.111; known #88? base 557.
  Whole-tree files mtime trong union range: **105.670** (+1.425 so với 104.245);
  find stderr 1 dòng (`.stagged-uploads` Permission denied).
- Float-traps tổng **350** (khớp pattern đợt 232): H-S3 1, H-U2 1, H-U3 10, H-E1-88
  323, H-U9 1, H-U11 1, H-S4 1, H-T2 1, H-U12 1, H-U13 2, H-U14 3, H-U15 1, H-U16 3,
  H-U23 1; các hole còn lại 0.
- Output `holerecheck233-all.txt` 14.844.032 B / md5 `e4666dc6820faee25f0d96e0b30f1e76`
  (105.670 dòng), copy từ /tmp vào round233-t2 sau gate check mới (F-217-T2-5).

## §6. Evidence-check

- **41-list: present 0/41, MISSING 41, NEW missing since 227: 0.**
- **349-list: present 0/349, MISSING 349, NEW missing since 227: 0.**
- Survivor #100 `proc_34889a901a7e` MISSING — bộ chứng cứ #100 nay 0/6.
- Outputs (round233-t2): `evidence-check233-349.txt` 34.202 B / md5
  `72bc2a2e91e345f194a0c5ffbe4dce15`; `evidence-check233-missing.txt` 34.202 B / md5
  `72bc2a2e91e345f194a0c5ffbe4dce15`; `evidence-check233-41missing.txt` 4.018 B /
  md5 `6b4bfa0e61780caa0e0d044180bc8605`; `evidence-check233-newmissing.txt` 1 B /
  md5 `68b329da9893e34099c7d8ad5cb9c940`.
- **Sự cố adapt (đã khắc phục — xem §8):** lần chạy đầu (01:15:47Z, gate-clean) ghi
  nhầm 4 output vào `round232-t2` (đường dẫn tuyệt đối trong script chưa được adapt).
  Đã sửa script, chạy lại 01:22:41Z (waits=0) — 4 output mới byte-identical (md5
  khớp) — rồi xóa 4 file đặt nhầm khỏi round232-t2 (gate-checked 01:22:58Z, waits=0)
  và xác minh round232-t2 còn 0 file `evidence-check233-*`, các file 232 nguyên vẹn.

## §7. (m) #56 attempt 74

- **Attempt 74: +0 (lần thứ 13 liên tiếp, đợt 62–74); TỔNG GIỮ 222, STILL CONDITIONAL.**
- DB totals (muse.db fresh, ~01:00Z 05/12/2026, kiểm TRƯỚC W-counts): thread_actions
  10.840 → **10.845** (+5); message_threads 1.002 → **1.005** (+3); spaces.user_state
  4 (=); embedding_models 1; client_rendering 1; null_state_seed 1; chat_preferences
  1; message_mailbox 4.807 → **4.615 (−192)**; agent.token_usage 0 (=);
  agent_message_token_usage 2.675 → **2.567 (−108)**; resume_projection 77.564 →
  **77.184 (−380)**; shell.user_state 5 (=).
  - Ba bảng giảm cùng lúc (−192/−108/−380) — cùng pattern với lan 69 (−19/−8/−4,
    purge/compaction); lớn hơn nhưng cùng dạng — ghi trung thực, không ảnh hưởng
    phán W (W = 0 ở mọi đợt trước đó).
- **token_usage check #9: 0 rows, min/max created_at NULL/NULL — wipe lan 2 vẫn tồn
  tại, KHÔNG có bằng chứng wipe lan 3.**
- **18 W-counts ALL = 0** (15 UNION ALL + 3 resume_projection, gồm (clxvi)
  message_mailbox accepted_at và (clxx) agent_message_token_usage created_at;
  W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217]).
- Schema: 194 tables (không đổi). Never-mentioned grep: **0 bảng** (194 bảng × 84 file
  m56 — pool cạn hoàn toàn).
- File-based (xong 01:08:22Z, `m56-233.log` 51.543 B / md5
  `b6f646c98068442467653090990b72b7`): (vii) **330 file** trong D (find stderr 0;
  danh sách byte-identical với lan 73 — diff 0 dòng); (viii) **0 exec-log** trong D;
  (vii-b) R lower-anchor trống; (vii-c) max-marker neighbourhood trống; max mtime
  trong D 2026-11-20T20:15:33.130Z (round156-t10.done).
- Chi tiết đầy đủ trong ADDENDUM 74 của `m56-233.py`.

## §8. Gate wrapper + lỗi adapt trong đợt

- **Gate wrapper:** `gate233.py` / `gate-write-233.py` adapt từ gate232. Selftest **ALL
  PASS (A/B/C)** sau khi sửa bug biến môi trường (`GATE232_MARKERS` → `GATE233_MARKERS`;
  prefix `gate232-test-` → `gate233-test-`); Test C: wrapper chờ 8,1 s (lệnh 5 s +
  marker tới 8 s) và chỉ ghi sau khi marker sạch. Selftest log `gate-selftest233.log`
  424 B, 01:05Z. Lần selftest đầu FAIL (Test B) vì bug này + cửa DECODE thật đang mở
  lúc đó — không ghi gì (assert trước mọi lần ghi; chỉ dùng marker giả /tmp).
- **Lỗi adapt #1 — sessions.py (phát hiện 01:08:52Z):** lần chạy sessions đầu FAIL
  `ModuleNotFoundError: No module named 'gate232'` (`blind233-sessions.py` dòng 26
  `import gate232`; dòng 498 `gate232.require_clear("write sessions-232.txt")`; dòng
  499 mở `sessions-232.txt`). Nguyên nhân: edit reorder trong `adapt233.py` làm rơi 3
  cặp của section sessions. Đã sửa trực tiếp 3 chỗ, `py_compile` OK, chạy lại
  01:10:26Z thành công. **Lần chạy lỗi không ghi gì** (wrapper exit 1, output KHÔNG
  được ghi).
- **Lỗi adapt #2 — evidence-check233.py (phát hiện 01:18Z):** 5 tham chiếu
  `round232-t2` chưa được adapt (sys.path dòng 7 + 4 đường dẫn output dòng 63–66) —
  xem §6. Đã sửa + chạy lại + dọn sạch round232-t2.
- **Lỗi adapt #3 (cosmetic):** `gate233.py` dòng 27 docstring `gate-write-232.py` →
  `gate233.py`; đã sửa.
- **Nguyên nhân gốc của việc BỎ SÓT:** (a) grep leftover sau adapt bị cắt bởi
  `head -20` (chỉ hiện adapt233.py); (b) pattern loại trừ `round232\b` trong grep
  cũng khớp `round232-t2` (word boundary trước `-`), che luôn các tham chiếu sai thư
  mục. **Bài học mới (bổ sung §8.4-232):** sau adapt, grep leftover KHÔNG dùng
  exclusion rộng + KHÔNG dùng `head` cắt ngắn; smoke-import từng script trước khi
  chạy (py_compile không bắt được tên module sai).
- **Đề xuất cờ F-233-T2 (parent quyết):** F-233-T2-1 (adapt làm rơi 3 cặp sessions —
  lỗi quy trình, không vi phạm gate, đã sửa + chạy lại); F-233-T2-2 (evidence-check
  ghi nhầm thư mục round232-t2 — lỗi quy trình, đã khắc phục + dọn sạch, không vi
  phạm gate). **Không có ứng viên vi phạm W1/DECODE nào trong đợt này** — xem §10.

## §9. Ghi chú sản phẩm (từ (b)/(s)-232)

- Đợt 232 (đợt thứ 41 theo hướng mới): Editing Core — Audio Mixer. P1 **E21 ĐẠT**
  (đường cong duck-threshold: thr −25 → 0,51/0,52; −31 → 2,93/2,94; −37 → 5,59/5,56
  dB; 0,04 dB trong kết luận P1 là độ lệch model, KHÔNG phải độ sâu duck — đính
  chính của parent). Verdict: CHẤP NHẬN CÓ ĐIỀU KIỆN; FULL PASS: KHÔNG.
- Luồng T2 không đóng góp code sản phẩm trong đợt này — chỉ đo đạc / bằng chứng /
  phán (m)-FINAL. Không có ghi chú sản phẩm mới từ T2-233.

## §10. Self-check marker log (mọi lần ghi của T2-233)

| # | Lần ghi | Thời gian (Z) | Gate | Kết quả |
|---|---------|---------------|------|---------|
| 1 | Adapt 12 script (cp + adapt233.py) | ~00:44–00:47 | Chưa chạy gate check tường minh lúc đó (*) | Sạch (bằng chứng sau) |
| 2 | Gate selftest (lần 1, FAIL Test B) | ~00:50 | DECODE thật đang mở | KHÔNG ghi gì (assert trước ghi) |
| 3 | Gate selftest (lần 2, ALL PASS) | ~01:05 | waits=0 | Ghi `gate-selftest233.log` 424 B, sạch |
| 4 | Blind gen (5 file) | 00:56:50–01:06:56 | DECODE chờ 8×60 s | Ghi sạch |
| 5 | EPERM probe #150 (log) | 00:56:58–01:04:58 | DECODE chờ 8×60 s | Ghi sạch |
| 6 | EPERM sweep #150 (log) | 01:05:39–01:06:42 | waits=0 | Ghi sạch |
| 7 | m56 file-based (log) | 01:05:30–01:08:22 | waits=0 | Ghi sạch |
| 8 | Blind merged (log) | 01:07:17–01:07:28 | waits=0 | Ghi sạch |
| 9 | Blind content (log) | 01:07:39–01:07:43 | waits=0 | Ghi sạch |
| 10 | Sessions (lần 1, FAIL ModuleNotFoundError) | 01:08:52 | — | KHÔNG ghi gì (wrapper exit 1) |
| 11 | Sessions (lần 2) | 01:10:25–01:10:26 | waits=0 | Ghi sạch |
| 12 | Witness | 01:12:22–01:15:23 | DECODE chờ 3×60 s | Ghi sạch |
| 13 | Hole-recheck (/tmp + copy) | 01:14:46–01:17:21 | waits=0 cả hai bước | Ghi sạch |
| 14 | Evidence-check (lần 1) | 01:14:46–01:15:47 | DECODE chờ 1×60 s | Ghi sạch nhưng SAI THƯ MỤC (round232-t2) |
| 15 | Evidence-check (lần 2) | 01:22:40–01:22:41 | waits=0 | Ghi sạch, đúng thư mục |
| 16 | Xóa 4 file đặt nhầm khỏi round232-t2 | 01:22:58 | waits=0 | Xóa sạch, round232-t2 nguyên vẹn |
| 17 | ADDENDUM 74 (m56-233.py) | 01:23:33 | waits=0 | Ghi sạch |
| 18 | LIMITS-233 này | 01:27:22–01:32:22 | W1 chờ 1×60 s + DECODE chờ 4×60 s (waits=5) | Ghi sạch 01:32:22Z, 18.976 B (trước §12/§13) |

(*) Ghi chú (1): các lần ghi adapt (~00:44–00:47Z) diễn ra trước lần gate check tường
minh đầu tiên của T2-233. Bằng chứng không có cửa nào mở lúc đó: marker
DECODE-MEASURING được tạo 00:48:44Z (SAU khi adapt xong — mtime chứng minh); các
marker W1 vắng khi kiểm 00:52:33Z và không luồng nào báo cáo cửa W1 trong khoảng
đó. Ghi trung thực để parent phán.
- **Cửa DECODE quan sát trong đợt:** #1 00:45:45Z–~01:04:58Z (~19 phút, P3; mở trên
  #182, marker chạm lại 00:48:44Z trên #183, bắc qua reboot); #2 hiện 01:12:23Z–
  ~01:15:23Z (~3 phút, P3). **Cửa W1: 0 lần quan
  sát, 0 vi phạm.**
- **Kết luận tự kiểm: 0 lần ghi đo đạc nào của T2-233 rơi vào cửa W1/DECODE.** Hai lỗi
  adapt (§8) là lỗi quy trình, không phải vi phạm gate.

## §11. Bàn giao cho T2-234

- (m) FINAL #181 khi #181 chết (thô → T7-233; envelope như §1).
- ENOSPC #181 FINAL (T9-233 đo + đề xuất).
- Blind #75 / EPERM #151 / hole-recheck #31 / evidence-check — chạy lại đầy đủ.
- U-gaps 01–03/12: EXAMINED-NOT-ADDED làm hole (chỉ mở lại khi có bằng chứng activity
  trong gap).
- (m) #56 attempt 75, token_usage check #10.
- Gate wrapper: `gate233.py` / `gate-write-233.py` (đã sửa + kiểm thử xong).
- **Adapt:** kiểm provenance label + UUID bằng tay, KHÔNG sed mù; sau adapt chạy grep
  leftover KHÔNG exclusion rộng + KHÔNG `head` cắt ngắn; smoke-import từng script
  trước khi chạy (bài học F-233-T2-1/2). `adapt233.py` đã ghi chú cả hai lần sửa tay.
- **Witness:** log false-witness `proc_cade6b00631e.log` đã bị prune — số witness nay là
  0 thật, không còn 1-false như đợt 232. Nếu log này xuất hiện lại, triage lại như
  đợt 232 (FALSE WITNESS — quote phân tích m56, không phải activity).
- **Reboot #183:** đợt 233 có reboot giữa đợt; parent cần xác nhận trạng thái respawn
  của các luồng khác trước khi đóng đợt 233 (T56-233 chưa thấy replay-watch lúc
  01:07Z; T2-233 không nắm được).

## §12. Cờ đã nộp

- `.done` 0 B (`docs/PHASE9_ROUND233_T2_LIMITS.md.done`) tạo 01:32:56Z, gate-clean (waits=0).
- Paths file `repo-1-push/paths-loop/phase9-round233-t2.txt` 73 B, 2 entry NUL-delimited
  (`docs/PHASE9_ROUND233_T2_LIMITS.md` + `.done`), tạo 01:32:56Z, gate-clean (waits=0).
- Log build-loop: xem `build-loop-log.md` (ghi ngay sau khi LIMITS hoàn thiện, gate-checked).
- Cờ nộp ~01:33Z 05/12/2026 (08:33 +07) — trước hạn nộp ~09:00 +07, trước hạn cứng 02:35:51Z.
- Ghi chú cửa lúc đóng: lúc ghi LIMITS (01:27:22Z) có cửa W1 của T4-233 đang mở
  (3 marker: repo-1/W1-ACTIVE, hidden_files/W1-ACTIVE, round233-t4/W1-ACTIVE) + cửa
  DECODE của P3 (01:28:22–01:31:22Z) — gate chờ đủ 5×60 s rồi mới ghi sạch.

## §13. Kiểm chứng sau ghi

- LIMITS lúc ghi lần đầu (trước §12/§13): 18.976 B / md5
  `da9f51033a751503d0a2189fd6e039ca` (01:32:22Z, gate waits=5 — W1 1× + DECODE 4×).
- `.done`: 0 B, tạo 01:32:56Z — xác minh `ls -l` (0 B).
- Paths file: 73 B, 2 entry NUL-delimited, tạo 01:32:56Z — xác minh `od -c`
  (`docs/PHASE9_ROUND233_T2_LIMITS.md\0docs/PHASE9_ROUND233_T2_LIMITS.md.done\0`).
- §12/§13 fill sau (gate-checked, xem log script); md5/size CUỐI của LIMITS xem
  build-loop-log.md (đo sau khi fill, tránh tự tham chiếu).
