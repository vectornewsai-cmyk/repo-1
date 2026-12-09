# [2026-12-07T06:58:01.775Z] GATE248 clear before write docs/PHASE9_ROUND248_T2_LIMITS.md (waits=0, final re-check clean)
# PHASE9_ROUND248_T2_LIMITS.md

# T2-248 ((m)/ENOSPC/evidence) — Đợt 248 (đợt thứ 56 thực chạy theo hướng mới, lệnh user 25/11)

Mở đợt: 05:35:51Z 07/12/2026 (12:35:51 +07). Hạn cờ ~07:35Z, hạn cứng 08:35:51Z 07/12/2026 (15:35:51 +07). KHÔNG PUSH, KHÔNG release/tag. Repo: ~/workspace/repo-1.

## §0. Provenance + baseline (T2 kiểm trực tiếp trên đĩa)

- **Aggregate-247 bản parent THẬT: 67.431 B / md5 `3014ee52`, 426 dòng, 17 bullet (a)–(q)** — T2 đọc trực tiếp §14.2-247 đầy đủ. **§14.2-247 TRỐNG khi T10 đóng và khi parent đọc — ĐỢT SẠCH #30; tổng điền sẵn GIỮ 39; (q) parent-247 = 29.** r247 = 13/61/38/34.
- **Neo ADOPTED (m): n = 104/121; ENOSPC chuỗi 108, tập 53, liên tiếp 43; (m) #56 tổng GIỮ 222; Blind #86 ĐÚNG; EPERM #162 sóng TẮT (lần 26); Evidence #109 0/6; Hole #42 0 lỗ mới thật.**
- **Boot lúc mở đợt: #207** (btime 1796621179 = 05:26:19Z, boot_id `e6adf81d-9fc8-4968-81e2-56c09a163c93` — kiểm trực tiếp /proc/stat). **REBOOT #206→#207 lúc 05:26:19Z (lần 26, 9m32s TRƯỚC khi mở đợt); #206 sống 6.909 s.** Mọi phán quyết về #206 giờ FINAL-eligible (boot đã chết).
- **GAP lúc T2 viết: §175 đã append** (T01-248 append 05:45Z, 1.892.483 B / `d4d7cb17` — T5-248/T56-248/P3-248 xác minh md5).
- **LIMITS 248 đã nộp lúc T2 viết file này:** T01, T5, T56, T7, P3, P2, T8 (7/11). **CHƯA nộp: P1, P4, T4, T9** — T2 không dùng số của các luồng đó làm nguồn quyết; parent/T10 tổng hợp sau (tiền lệ T2-247). (Đính chính: T8-248 nộp 06:57Z, sau bản đầu của T2 — T2 đã bổ sung §10.6/§11 trước khi nộp cờ.)
- **Lệ đứng áp dụng:** epoch KHÔNG BAO GIỜ gõ tay (mọi epoch từ python/`date -d`, kiểm lại hai lần); (m) dùng btime NGUYÊN /proc/stat, không phân số (chênh 262 ms ở đợt 246); kiểm gate TRƯỚC MỌI lần ghi (6 marker: 3 W1 + 3 DECODE).

## §1. (m) FINAL #206 = 1 (ĐỀ XUẤT — parent quyết)

- **Legs thô (tính lại ĐỘC LẬP từ eids + btime nguyên): 53,663 / 53,737 / 53,775 ms.**
  - Eids **13858/59/60** @03:32:03.663245/.736568/.774704Z, run `fa6949e4-753a-4761-b170-ba59e88d5adb`, btime NGUYÊN /proc/stat **1796614270 = 03:31:10Z**.
  - Run **SUCCEEDED, finished 1796619051 = 04:50:51Z, attempt 1, timed_out false, cf 7 s → FINAL-eligible** (parent đã kiểm eids + btime ở đợt 247).
  - **T7-248 §1 khớp từng số** (53,663/53,737/53,775 ms) — đối chiếu độc lập.
- **Verdict: (m) #206 = 1 → n (m): 104/121 → 105/122.**
- CA #79 = run fa6949e4 KHÔNG TÍNH (nhạy, cf 7 s) — parent đã quyết ở (c)-247; T7-248 chỉ ghi lại chính thức. Không ảnh hưởng (m).

## §2. ENOSPC #206 = UNDETERMINED (ĐỀ XUẤT FINAL)

- **Lần quan sát cuối trên #206: 28 @ 04:09:18Z** (giữa đợt 247, T9-247 `driver.out` — T2 xác minh trực tiếp); mở đợt 247 03:32:56Z = 0.
- **Đuôi mù: 04:09:18Z → 05:26:19Z (chết #206) = 4.621 s (~77m01s).**
- **Journal #206 ĐÃ MẤT** (`journalctl --list-boots` chỉ còn #207, entry đầu 05:26:36Z; T01-248 §1 xác nhận 7/12 điểm survey #206 không khôi phục được).
- **Driver close-247 của T9-248 KHÔNG BAO GIỜ chạy trên #206** (4 daemon pid của T9-247 chết theo reboot; T9-248 driver open-248 05:41:51Z chạy trên #207, enospc=3 — số liệu #207, không phải #206).
- **Verdict: UNDETERMINED → chuỗi 108 → 109, tập 53 → 54, liên tiếp 43 → 44.**

## §3. (m) #56 attempt 87 = +0 (lần thứ 26 liên tiếp, các đợt 62–87)

- **DB totals (muse.db, đo mới — totals TRƯỚC W-counts, theo F-202-T2-2):** thread_actions 11.351→**11.393** (+42); message_threads 1.005→**1.013** (+8); user_state 4 (=); embedding_models 1 (=); client_rendering 1 (=); null_state_seed 1 (=); chat_preferences 1 (=); message_mailbox 4.361→**4.471** (+110); token_usage 0 (=); agent_message_token_usage 2.519→**2.551** (+32); resume_projection 78.436→**78.937** (+501, count(*) chạy tốt, không timeout). Kiểu cột kiểm lại từ table docs trước (khớp ADDENDUM 82 đầy đủ).
- **18 W-counts TẤT CẢ = 0** (15 UNION ALL trong một lần chạy + 3 resume_projection: created-as-s=0, created-as-ms=0, updated_at=0). W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217].
- **token_usage check #21:** 0 rows, min/max NULL — wipe #2 vẫn giữ, không có bằng chứng wipe #3.
- **File-based (m56-248.py run 1, log 51.550 B = 51.433 stdout + 117 gate header):** (vii) **330 file** trong D, list byte-identical với các đợt 245/246/247; (viii) 0 exec-log; (vii-b)/(vii-c) trống; max mtime trong D **2026-11-20T20:15:33.130Z**.
- **Tổng (m) #56 GIỮ 222, VẪN CONDITIONAL.** ADDENDUM 87 đã append vào m56-248.py (gate-checked 06:31:18Z; file nay 70.258 B).

## §4. Blind #87 = ĐÚNG

- **B1-248 = 2026-12-07T05:43:20Z (1796622200)**, cửa sổ 1.362.482 s (B0 2026-11-21T11:15:18Z = 1795259718).
- **Phạm vi:** repo-1 **15.306** (+28); hidden_files **47.761** (+715); ngoài **59.767** (+95); tmp **171** (so với 22 — reboot đã xóa /tmp); phạm vi thứ năm **34**; merged unique second-marks **32.620** (+353 so với 32.267).
- **File-gap KHÔNG ĐỔI so với 247:** R max **1.344 s MỞ**; S max **3.235 s MỞ**; T max **627 s ĐÓNG**; U max **43.248 s MỞ**.
- **UNION-A R12/S647/T356/U54.512** (+603 U); **UNION-B R13/S648/U54.601** (+603 U); R VARIANT 14 mark, max gap 1.211 s MỞ (không đổi).
- **SYS-e6ad head #207 đo trực tiếp bởi T2-248:** journal entry đầu **05:26:36Z (+17s)**, /proc/1 mtime **05:26:36.134Z (+17,134s)**, wtmp bắt đầu 05:26; giây 1796621196 chưa phải union mark → **UNION-B U = 54.602** (+604 = +603 + head).
- **Sessions live-248: 416 exec-log** (247: 424, −8 prune); 18 log marker của session chính bị bỏ qua; witness **#64–#86 tất cả 0**; witness **#87–#170 tất cả 0** → #64–#170 tất cả 0 (107 witness). Re-walk B1-247: **391** so với live-247 424 (−33 prune; +25 mới = live-248 416).
- **Nội dung:** replay-watch-244 **168** FINAL; 245 **124** FINAL; 246 **204** FINAL; 247 **190** FINAL (lúc live là 18); 248 **5** live. ram-sampler-244 **244**; 245 **114**; 246 **175**; 247 **145** FINAL (lúc live là 52); 248 **2** live.

## §5. EPERM #163 = sóng TẮT (lần thứ 27 liên tiếp)

- **Probe 05:43:08Z trên #207** (e6adf81d, btime 1796621179), **ok=2 fail=0**; heartbeat n=163; log ghi boot ĐỔI 1f81f691 (#206) → e6adf81d (#207).
- **Cửa sổ sweep [probe#162 02:45:12Z = 1796611512, probe#163 05:43:08Z = 1796622188]** — epoch tính bằng python + `date -d`, kiểm hai lần, không gõ tay.
- **347 file *.log, 4 file / 10 lần xuất hiện, TẤT CẢ là quote lành tính:** proc_50f9c401cf36.log 1× "CẢNH BÁO raw frame shaky1080/bal" (cảnh báo video P1); proc_e8485432e192.log 2× "CẢNH BÁO raw frame static720/stab10 + shaky1080/bal" (cảnh báo P1); eperm-sweep247.log quote tự tham chiếu; o8-247t8.log 3× "sóng EPERM đã tắt" quote. **0 sự kiện sóng thật.**

## §6. Evidence #110 = 0/6

- **41-list: 0/41 present, MISSING 41, NEW kể từ 227/245/246/247 = 0; 349-list: 0/349, NEW = 0.**
- **#100 survivor proc_34889a901a7e vẫn missing; proc_e606d7b4f921 + proc_e0c4ed13d7cd vẫn missing.**

## §7. Hole #43 = 0 lỗ mới thật

- **Whole-tree: 148.635 file** có mtime trong union range (247: 146.770; +1.865).
- **Tất cả các cửa sổ NEW=0, TRỪ H-U26: NEW=74 — TẤT CẢ là artifact tmp-q6r3-debroot @18:55:00.000Z** (giống hệt các đợt 243–247, đã xác minh lại trực tiếp trên file: 74/74 debroot, 0 ngoài debroot).
- **holerecheck248-all.txt 22.707.262 B, md5 5ecc25ca4e954ce457486fbab17fbd93** (copy vào round248-t2 sau gate check mới theo F-217-T2-5, md5 khớp); hole-recheck248.log 9.918 B. find stderr 2 dòng (vite.lock mất giữa lúc find — race vô hại; .stagged-uploads permission denied — như mọi đợt).

## §8. File oversize

- `benchmarks/results/webkit-blob-flaky-96x3.json`: **6.370.678 B**, mtime 2026-11-12 10:06:09Z — không đổi, số phận **VẪN CHƯA QUYẾT** (chỉ ghi nhận, T2 không tự quyết).

## §9. Đối chiếu T7 về (m)/CA

- **T7-248 (17.672 B / f42afc03):** (m) raw #206 53,663/53,737/53,775 ms — **khớp T2 từng số**; #207 RỖNG. CA #79 = fa6949e4 KHÔNG TÍNH (nhạy, cf 7 s) — parent đã quyết ở (c)-247; T7 chỉ ghi chính thức. F-218 GIỮ 32; (c2) GIỮ 10. **CA #80 = run be881850 (đợt này) — CHƯA PHÁN (đang chạy) → T7-249.**
- **OUTAGE MỚI #22** (theo T7-248, trong cửa sổ ĐẦY ĐỦ của đợt 247): gap max **2.684,817 s (04:50:51.625Z → 05:35:36.442Z, chứa reboot #207)**; SQL lag() 2.684,816499 s — khớp; **tổng outage 21 → 22.** HB 5/6 đúng giờ + 1 trễ (+886 s), FP 3/3 đúng giờ, DR 0/3 — cửa sổ KHÔNG khỏe; chuỗi healthy-slot 0 → 0. Cumulative HB 957 → 963, DR 482 → 482. F-219 "<" thắng (20–5 → 21–5); mô hình cửa sổ "min = max − 604800" giữ (span 604.800 s, đợt thứ 2 liên tiếp).
- T7 ghi cửa DECODE là 05:46:02–05:49:33Z và 05:49:48–06:27:59Z (độ chính xác poll; log của chính P3 là chuẩn: GO 05:49:04Z / 06:27:44Z — xem §10).

## §10. Quét DECODE/W1 độc lập + tự báo vi phạm

### 10.1. Cửa marker DECODE (chủ cửa P3 — P3-248 §13.1 xác nhận từng biên)

| Cửa | Mở (Z) | Đóng (Z) | Pass |
|---|---|---|---|
| S1 (smoke) | 05:46:02 | 05:49:04 | smoke (#207, BOOT_NUM đúng), exit=0 |
| Khe G1 | 05:49:04 | 05:49:48 | 44 s, marker gỡ (không phải cửa) |
| D1 (driver run 1) | 05:49:48 | 06:27:44 | long+a+b+c+d (#207), exit=0, 5/5 OK att1 |

- S1 GO 05:49:04Z: run-smoke248.sh ghi "exit=0 05:49:04" (rm marker trước khi echo — marker gỡ ≤05:49:04Z); merged gate-check của T2: còn 05:48:33Z, sạch 05:49:33Z; T56 nói ~05:49:09Z theo watcher poll — **chênh do độ chính xác poll, lấy 05:49:04Z (log script) làm chuẩn**. G1 = 44 s (T56 nói 39 s dùng 05:49:09Z).
- Epoch (python, đã kiểm): S1 DAT 1796622362; S1 GO ~1796622485 (marker gỡ xác nhận lúc 1796622573); D1 DAT 1796622588; D1 GO 1796624864.
- **(A): marker DECODE đầu tiên 05:46:02Z (10m11s sau khi mở đợt)** — P3 KHÔNG mở DECODE trong 10 phút đầu đợt.

### 10.2. T2-248 tự thân: 0 vi phạm

- Merged run chờ 3×60s trên cửa S1 (05:46:33/05:47:33/05:48:33) rồi ghi sạch 05:49:33Z trong khe G1; merged.log ghi 05:49:39Z; D1 DAT 05:49:48Z (9 s sau). Mọi lần ghi khác của T2 đều trước 05:46:02Z.
- Mọi lần ghi đều qua `gate248.require_clear()` ngay trước open(); gate-write-248.py giữ stdout trong bộ nhớ và chỉ ghi sau khi kiểm clear mới. **T2-248: 0 vi phạm.**

### 10.3. Quét repo-1 độc lập của T2 (find chỉ đọc, xong 06:32:56Z)

- **Đúng 1 file** có mtime trong [05:46:02, 06:27:44]: `apps/web/scripts/clicktest-enhance-preview248-pipe.mjs` @ **05:49:23.488Z**, birth 05:49:23.487Z — **trong khe G1, SẠCH**. **0 file trong S1, 0 file trong D1. Repo-1: SẠCH.**
- P3-248 §13.1 quét độc lập (phạm vi rộng hơn: hidden_files toàn bộ + repo-1/docs + apps/web/src + benchmarks + apps/web/scripts + apps/web/dist) cũng kết luận **repo-1: 0 file trong cửa** — khớp.

### 10.4. Quét của P3-248 §13.1 (find `-newermt` theo 2 cửa + quét birth-time `stat` trên 701 file round248-* sửa sau 05:30Z)

- **Cửa S1: 6 file ngoài round248-p3** — P2 `round248-p2/volkey248-preview-run1-crosscheck.json`, birth+mtime 05:46:29Z; T4 `round248-t4/blockers-ps-2.txt` + `blockers-list-2.txt`, birth+mtime 05:46:02.590/.592Z — **CÙNG GIÂY với lúc marker lên (05:46:02, log chỉ có độ chính xác giây — KHÔNG xác định được trước/sau marker trong cùng giây)**; P1 `round248-p1/exp-floor248.py`, birth 05:46:05Z (mtime 05:49:44Z trong khe G1); P1 `round248-p1/probe-248-p1-parity.mjs`, birth 05:48:29Z (mtime 05:51:22Z trong D1); P1 `round248-p1/compare-248-p1.mjs`, birth 05:48:29Z (mtime 06:28:03Z sau D1 đóng).
- **Cửa D1: 3 sự kiện file ngoài round248-p3** — P1 `probe-248-p1-parity.mjs`, mtime 05:51:22Z (CÙNG FILE đã sinh trong S1); T01 `round248-t01/wait-gate-and-submit248.py`, mtime 05:50:37Z (birth 05:49:36Z trong khe G1); T01 `round248-t01/wait-gate-and-submit248.log`, birth 05:51:03Z (mtime 06:27:45Z — 1 s SAU khi D1 đóng).
- **Khe G1:** nhiều file (T2 blind, T8 scripts, T5 pin/fold, P1 exp-floor mtime) — khe, KHÔNG phải cửa, không vi phạm.
- **Tổng trong 2 cửa: 8 file riêng biệt** (P2×1, T4×2, P1×3, T01×2; P1 parity.mjs xuất hiện ở cả hai cửa — sinh S1, sửa D1).
- **P3 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm — T10/parent phán** (tiền lệ 241/242/243/244/245/246/247). Lưu ý cho parent: 3 file P1 chỉ lộ ra nhờ quét birth-time (mtime của chúng nằm ngoài cửa) — tiền lệ 247 (T8 planb, birth trong S1, mtime sau); 2 file T4 nằm đúng giây biên marker lên — cần parent phán riêng.

### 10.5. F-248-P2-1 — P2 TỰ BÁO VI PHẠM GATE (P2-248, 21.833 B / 19de8cac)

- **1 lần chạy volkey run 1 attempt 1 lọt cửa DECODE S1** (marker lên 05:46:02.788Z giữa run; file `volkey248-preview.json` ghi 05:46:29Z, 26,2 s sau marker — P3 §13.1 xác nhận birth+mtime 05:46:29Z; watcher bắt cờ đầu tiên 05:46:03.112Z). Run hạ xuống cross-check; volkey phán xét là 4 run sạch chạy lại sau GO 06:28:48Z.
- **Lỗ hổng thiết kế (watcher chỉ ghi log, không kill run) VẪN TỒN TẠI từ F-245-P2-2/F-246-P2-1/F-247-P2-1.** Đây là **đợt thứ 4 liên tiếp P2 vi phạm S1** (245, 246, 247, 248).
- **DECODE chain: 77 → 78 nếu parent chấp nhận F-248-P2-1** (các file §10.4 còn lại do parent phán riêng — xem §12).
- P2: 0 vi phạm gate nào khác đợt này (ngoài F-248-P2-1). P2 không sửa code repo nào.

### 10.6. Tự báo của các luồng khác (đọc trực tiếp)

- **T5-248: 0 vi phạm** (gate chặn đúng 2 lần viết 05:47Z + ~05:50Z).
- **T7-248: 0 vi phạm.**
- **T56-248: 0 vi phạm** (watcher bỏ qua 6 dòng poll trong S1 + 75 trong D1, 0 lần ghi).
- **P3-248: 0 vi phạm W1, 0 vi phạm DECODE (tự thân).**
- **P2-248: 1 vi phạm (F-248-P2-1, tự báo — xem §10.5).**
- **T8-248: 0 vi phạm DECODE, 0 vi phạm W1 (tự báo)** — F-248-T8-11: 0 lần ghi trong 2 cửa DECODE; T8 cũng ghi nhận 8 file §10.4 (P2×1, T4×2, P1×3, T01×2) — khớp P3.
- **P1/P4/T4/T9: CHƯA nộp lúc T2 viết** — tự báo của họ do parent/T10 tổng hợp.

### 10.7. Cửa W1 (chủ cửa T4)

- **KHÔNG có cửa W1 nào T2 gặp** (kiểm 6 marker trước mọi lần ghi; không marker nào xuất hiện lúc T2 kiểm).
- **T4-248 CHƯA nộp lúc T2 viết** (T4 vẫn đo yên #113 lúc kiểm cuối 06:50Z) — T2 không biết T4 có mở cửa W1 nào sau khi T2 viết hay không; ghi rõ để T10/parent khỏi tưởng T2 đã xác nhận toàn đợt. P3-248 §13.1 cũng ghi cùng giới hạn này.

## §11. Đối chiếu các luồng khác (đọc trực tiếp LIMITS của họ)

- **T01-248 (31.863 B / f6e98c31):** boot #206 survey **5/12 (KHÔNG phải 12/12** — journal/wtmp/dpkg/history mất; chỉ điểm 1,2,3,5,7 đóng băng); boot #207 **12/12**; chuỗi reboot 25→26; #206 sống 6.909 s; **đề xuất marker 136 → 137 (chỉ +#207, KHÔNG tính #206** — tiền lệ #202 không tính ở (g)-247); 4 daemon pid của T9-247 chết theo reboot; driver close-247 05:30Z không bao giờ chạy trên #206. GAP §175 đã append.
- **T5-248 (31.989 B / f5f65b6e):** Replay #206 = **FULL (ĐỀ XUẤT**, caveat: không có bản đóng băng dpkg-log — parent có thể hạ xuống KĐDK); chuỗi FULL 1 → 2 nếu chấp nhận. Pin-cuối #206 = **KĐDK (đề xuất**; mẫu cuối 99,94% CEIL đang tăng +61,916 kB/min; đuôi mù 1.220 s). E-247: **lần ghìm #10 trên #206 (đề xuất)**. Fold GIỮ #17 (check #34); libevent KHÔNG candidate #35. **T9-248 `t9-248-pin206.out` khớp từng số của T5** (n=94, CEIL 10, maxbal 6.443.824, mẫu cuối 99,94%, last-pair-rise 61,916, đuôi mù 1.220 s) — T5↔T9 đối chiếu chéo.
- **T56-248 (23.617 B / 3f29f287):** POSTBOOT #207 = **PASS (đề xuất)**: 3× byte-identical 816 B / fdda0715 (watcher check-only poll0 05:41:06Z + poll0 05:41:19Z + poll1 05:44:29Z); POSTBOOT #206 = PASS đã FINAL ở (g)-247. Watcher-248 pid 10121, START 05:41:05Z, END 08:35:51Z. Prune 117: 0 candidate, 0 xóa, queue 60 → 60, backlog GIỮ 35. **STALE 20 → 20 (GIỮ) + ĐÍNH CHÍNH NEO (F-248-T56-6): (g)-247 ghi "STALE 20 → 21" là ĐẾM TRÙNG** orphan ACQ 03:29:27Z port 5390 của T8-247 (đã tính trong 19 → 20 của T56-247; agg T10-247 dòng 228 cũng ghi 19 → 20); ACQ−REL thật trên đĩa = 20; parent sửa neo ở §14.2-248 (20, không phải 21). Marker 136 → 137 (+#207) — KHỚP T01. Chuỗi (q): parent-247 = 29 → T10-248 = 30.
- **P3-248 (45.083 B / c67194d6):** guard (A) **1 clamp (i) tại mép dưới — TÁI DIỄN sau 0 lần ở 247** (pass d ph1 idx 1791, ph 270,5333, dpc+1 dhlr+1 dpo+1 dpf+0); playFalse 0; **J live 29/29**; **J15 0/1107, biên 0,318 s KHÔNG ĐỔI (lần thứ 13)**; **N11b +2 điểm mới — n 60 → 62, median 2,559 → 2,502 s, ĐẠT 53/60 → 55/62**; drift TỐT HƠN MẠNH (56 cụm / 391 thô / 387 lọc, từ 99/674/663); flush NHANH HƠN MẠNH (ph1 1/34 ≥6 s, từ 25/43); **sampler v2 KHÔNG CHẠY (early-rate 1/16 = 6,2% ≤ 15%) — chuỗi BẬT 3 → 0 (ĐỨT)**; **RMS=0 (A) b 1 mẫu — chuỗi 5-pass-driver 1 → 0 (ĐỨT)**. P3 0 vi phạm tự thân.
- **P2-248 (21.833 B / 19de8cac):** **tone 0/56 ĐẠT** (chuỗi 0/56 2 → 3); **vid 0/28 ĐẠT**; **volkey A 2/4 ĐẠT** (run 2: 0,333 dB; run 3: 0,344 dB VƯỢT — F-248-P2-2 ĐỀ XUẤT, parent quyết); volkey B ĐẠT; đồng hồ WATCH (1/2 pass yên 4/4); cửa sổ đầu vid sạch lại 4/4; **(A) cơ chế ĐẠT lần 11**; đồng hồ THEO DÕI → (A) KHÔNG đạt cả hai tiêu chí đợt này. **F-248-P2-1 tự báo (xem §10.5).**
- **T8-248 (25.039 B / 8d720924):** **HARNESS 6/6 trên #207** (06:28:31–06:47:26Z); **O8 FULL PASS trên #207** (WebKit attempt1 21/21, attempt2 21/21, Chromium 21/21; O8 DONE 06:55:05Z); **O8 chuỗi đề xuất: 2 → 3**; 86n2 P1-phaseA KHÔNG tái diễn lần thứ 2 liên tiếp — 86n2-P1 sạch 1 → 2, E4 GIỮ 20, kẹt cộng dồn GIỮ 44, O8 2 → 3; F-248-T8-7 waiter bug (kiểm nhầm .done đợt 247, t4=1 GIẢ); F-248-T8-8 planb-b2-offline ĐỔI chỗ ghi log sang /tmp; **F-248-T8-11: DECODE 2 cửa — T8 0 lần ghi trong cửa**; T8 tự báo 0 vi phạm DECODE, 0 vi phạm W1; verdict đề xuất CHẤP NHẬN.
- **P1/P4/T4/T9: CHƯA nộp lúc T2 viết** — số của họ do parent/T10 tổng hợp.

## §12. Đề xuất cho parent / T10 (tổng hợp từ §1–§11)

- **(a) (m) FINAL #206 = 1** (legs 53,663/53,737/53,775 ms — T2 tính độc lập, T7 khớp từng số) → **n (m) 104/121 → 105/122.**
- **(b) ENOSPC #206 = UNDETERMINED** (đuôi mù 4.621 s, journal #206 mất, driver close-247 không chạy trên #206) → **chuỗi 108 → 109, tập 53 → 54, liên tiếp 43 → 44.**
- **(c) (m) #56 attempt 87 = +0** (lần 26 liên tiếp) → **tổng GIỮ 222, VẪN CONDITIONAL.**
- **(d) Blind #87 = ĐÚNG.** **(e) EPERM #163 = sóng TẮT (lần 27).** **(f) Evidence #110 = 0/6.** **(g) Hole #43 = 0 lỗ mới thật** (H-U26 NEW=74 toàn debroot).
- **(h) DECODE: F-248-P2-1 (P2 tự báo) → chuỗi 77 → 78 nếu parent chấp nhận.** 8 file §10.4: P2×1 đã là F-248-P2-1; **T4×2 (cùng giây biên marker lên — cần parent phán riêng trước/sau)**; **P1×3 (chỉ lộ nhờ quét birth-time — tiền lệ 247 T8 planb)**; **T01×2 (birth trong khe G1 / mtime 1 s sau D1 đóng — cần parent phán riêng)**. P4-248 chưa nộp — quét độc lập §14 của P4 do T10 đối chiếu sau.
- **(i) W1: T2 không gặp cửa nào; T8-248 tự báo 0 vi phạm W1; T4-248 chưa nộp** — chuỗi 0-vi-phạm W1 do parent/T10 phán sau khi T4 nộp.
- **(j) OUTAGE MỚI #22** (theo T7-248, gap 2.684,817 s trong cửa sổ đầy đủ đợt 247, chứa reboot #207) → **tổng outage 21 → 22.**
- **(k) STALE neo: 20, KHÔNG phải 21** — (g)-247 đếm trùng (F-248-T56-6); parent sửa neo ở §14.2-248.
- **(l) Marker: 136 → 137** (chỉ +#207 — T01 + T56 đồng thuận).
- **(m) File oversize 6.370.678 B `benchmarks/results/webkit-blob-flaky-96x3.json` — VẪN CHƯA QUYẾT số phận.**
- **(n) Chuỗi (q): parent-247 = 29 → T10-248 = 30 → parent-248 = 31** (nếu parent đếm lại khớp).

## §13. File làm việc của T2-248 (hidden_files/round248-t2/ — KHÔNG stage qua paths-loop)

adapt248.py, gate248.py, gate-write-248.py, blind248-gen.py/.log, blind248-{repo-1,hidden_files,outside,tmp,fifthscope}.txt, blind248-b1.txt, blind248-merged.py/.log, blind248-sessions.py/.log, sessions-248.txt, witness248.py/.log, sessions-rewalk247.py/.log, sessions-rewalk247.txt, blind248-content.py/.log, m56-248.py/.log, evidence-check248.py/.log + evidence-check248-{41missing,349,missing,newmissing}.txt, eperm-probe248.py, eperm-sweep248.py/.log, hole-recheck248.py/.log, holerecheck248-all.txt (22.707.262 B, md5 5ecc25ca4e954ce457486fbab17fbd93), write-limits248.py, limits248-body.txt.

Ghi chú: các thư mục luồng đợt 248 được seed bằng `cp -p` từ file đợt 247 (birth 05:39Z, mtime giữ nguyên) — ví dụ extract-248t8.py birth 05:39:31Z nhưng mtime 04:01:37.822Z giống hệt extract-247t8.py — là BẢN COPY, không phải lần ghi mới trong W1a-247; KHÔNG phải vi phạm mới.
