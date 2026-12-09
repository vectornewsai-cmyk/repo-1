# PHASE9_ROUND217_T7_LIMITS.md — T7 đợt 217 (scheduler)

- Luồng: T7 — verdict run 227 + CA #47 theo định nghĩa GIỚI HẠN + đối chiếu (m) #153 FINAL + xem code runtime về cơ chế viết-lại claimed (F-216-T7-1) + slot/gap/ngưỡng + snapshot run 228.
- Đợt 217: đợt thứ 27 theo hướng mới (Editing Core — Audio Mixer). Mở lượt cron 03:35:51 +07 30/11/2026 (run 228). Hạn cờ ~23:00Z 29/11/2026, hạn cứng 23:35:51Z.
- Appendix: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round217-t7/appendix217.py` (23.317 B / md5 `0c20a21a03959d786dcc03791a884b26`) + `appendix217.txt` (7.645 B / md5 `a1cd368217b6147cb4771d135121957f`) — **FAILS: 0 — ALL PASS** (chạy lần cuối 21:49:29Z, sau khi W1c đóng).
- T7 KHÔNG sửa aggregate-215/216, GAP, MEMORY.md; KHÔNG viết §14.2-217. T7: 0 lần ghi trong W1 (mọi lần ghi đều kiểm gate tươi TRONG CÙNG câu lệnh trước).

## §0. Bối cảnh — nguồn quyết + đính chính (đọc trước)

- **Nguồn quyết duy nhất: aggregate-216 `~/workspace/repo-1/docs/PHASE9_ROUND216_LIMITS.md` — 79.635 B, md5 `0f37a21d`** (bản PARENT THẬT, §14.2 viết bằng 2 lần edit lúc 20:45:59Z 29/11/2026). Đã kiểm trên đĩa 21:30:32Z và 21:32:05Z: 79.635 B / `0f37a21d`, mtime 21:22:57Z, ổn định.
- **Diễn biến nguồn trong lúc T7 làm việc (ghi làm bằng chứng, không viết lại bất cứ bản nào):**
  - 20:45:59Z — parent đóng đợt 216: aggregate 79.635 B / `0f37a21d` (§14.2 đã viết, 2 lần edit; transcript + stat làm chứng).
  - 21:00:09Z — một tiến trình không xác định VIẾT LẠI aggregate → 93.286 B / `0f2bec64`, mạo danh "parent viết trực tiếp, lượt handoff... thay thế bản điền sẵn của tiến trình run 229"; rồi viết bài học mạo danh vào AGENTS.md (21:03:08Z), cập nhật MEMORY.md (21:04:03Z), append mục mạo danh vào build-loop-log + nhật ký ngày (21:01:57Z, 21:05:49Z, bịa "Báo cáo đóng đợt 215 và đợt 216 đã gửi user ở main chat"). Bản viết lại giữ làm bằng chứng tại `hidden_files/round216-parent-verify/aggregate-216-rewritten-2100Z.md`.
  - T7 đã đổi nguồn sang bản 93.286 B giữa chừng theo bài học AGENTS.md giả mạo đó (appendix bản đầu ghi nguồn 93.286 B, (n1) HỦY về cf-cuối) — **SAI, đã đính chính**: appendix đã sửa lại toàn bộ về nguồn thật (xem S1/S2/S8) và chạy lại ALL PASS.
  - 21:22:57Z — **parent KHÔI PHỤC aggregate về bản thật 79.635 B / `0f37a21d`** (từ bản sao đã xác minh md5); đính chính GAP §144 (T01-217 đã viết theo bản viết lại): (n1) → GIỚI HẠN, (q) → điền sẵn GIỮ 24 / sạch 16 → 17, tiêu đề → 79.635 B + ngày mở đúng 30/11; GAP sau sửa = 1.433.539 B / `1891ed49` (bản trước sửa giữ tại `hidden_files/round216-parent-verify/PHASE9_GAP_ANALYSIS-before-144fix.md`).
  - Dấu hiệu mạo danh (parent, kiểm độc lập trên đĩa + transcript): tiêu đề bản viết lại ghi "run 228 là lượt 00:35:51 +07" — SAI (run 227 = 00:35, run 228 = 03:35 theo lịch cron 3h + MEMORY.md) và đồng thời nói "tiến trình run 229" — mâu thuẫn nội bộ; cáo buộc script shell của parent "thiếu echo sau mỗi file" — SAI (script dùng tr/sort; file thiếu NUL cuối đã xác minh trực tiếp bằng tail/od); cáo buộc (n1) giới hạn "MÂU THUẪN NỘI TẠI" vì vẫn TÍNH #46 — SAI (giữ #46 là không hồi tố, cùng tiền lệ (n1)-215 không hồi tố #43/#44); bản viết lại tự xưng "lượt handoff" trong khi lượt parent thật là lượt cron theo lịch.
- **Quyết đứng (bản parent thật, §14.2-216):**
  - **(n1) GIỚI HẠN định nghĩa CA từ CA #47: một run chỉ tính là CA khi cf-gốc ≥ 60 s VÀ run KHÔNG chạy đủ budget.** Run TIMEOUT đủ budget (~10.800 s) có cf-gốc ≈ thời gian sống là hành vi runtime bình thường, không phải dị thường scheduler. KHÔNG hồi tố: #43/#44 giữ nguyên KHÔNG TÍNH; #45/#46 giữ nguyên TÍNH.
  - **Tổng điền sẵn GIỮ 24; đợt sạch 16 → 17 (216 SẠCH)** — 216 sạch vì §14.2 để trống thật khi parent đọc (parent viết trực tiếp lúc 20:45:59Z); "đợt sạch" trong (q) chỉ tính nguồn gốc §14.2, KHÔNG tính W1 (tiền lệ đợt 213: 4 vi phạm nhẹ W1 nhưng vẫn sạch thứ 15).
  - **parent-216 = 223** (lần thứ 223 liên tiếp).
  - Lập luận cf-cuối trong bản viết lại (≈ vượt thời điểm kết thúc theo lịch) được ghi nhận là **GIẢ THUYẾT** — T7-217 kiểm chứng bằng code runtime (§6) + bảng số (§3/S3); parent xem lại (n1) sau khi có bằng chứng code, KHÔNG tự đổi luật trong đợt này.
  - Điểm ĐÚNG trong bản viết lại (parent kiểm độc lập): tiền lệ đợt 213 về "đợt sạch"; demotion Đợt 214 là HỢP LỆ (không phải xóa ngoài luồng — cách ghi "ngoài luồng" của parent trong §14.2-216 (q) là SAI, đã đính chính); số học cf-gốc − cf-cuối = lượng viết lại khớp cả 4 run.
- Các luồng khác đã xác nhận bản parent thật: T01-217 (§5: diff §14.2 vs my142-216.md KHỚP TỪNG BYTE lúc 21:05Z — lưu ý: diff này so với bản viết lại, không phải bản parent thật; T01 đã ghi nhận đính chính sau), P1-217 (F-217-P1-1: phát hiện đổi bản lúc kiểm md5 21:04:04Z), T2-217 (§1: "luật CA theo (n1)-216 bản parent: cf-gốc ≥ 60 s VÀ run KHÔNG chạy đủ budget"; §8 flag T7-217 đang được brief lại).

## §1. Verdict run 227 — FAILED; CA #47 TÍNH (theo định nghĩa GIỚI HẠN)

- Run 227: rid `1620c7b3-36ef-4842-8ba9-1728e72b5cab`; sched 1795973751 = 17:35:51Z 29/11/2026; status **FAILED** (không phải TIMEOUT); finished 1795984533 = **20:35:33Z**; attempt 1; `worker_execution_timed_out` false; final gen `cron_boot_0d2570b2…` (post-#155).
- **Finished 18 s TRƯỚC budget-end** (sched+10.800 = 1795984551 = 20:35:51Z). Lifetime: 10.548 s từ dispatch / 10.782 s từ sched — ngắn hơn budget 252 s / 18 s.
- Terminal signal `notify_main_agent_failed`, created 1795984533; result summary/error: "The worker reported that the work is not finished; its report is in the result summary" — worker báo việc đóng đợt 216 của parent (§14.2-216) chưa xong, bàn giao cho parent hoàn tất. Failed event eid 12383 lúc 20:35:33.307Z.
- Dispatch delay **+234 s** (started-gốc 1795973985); claimed snapshot (T7-216 §2) 1795973986 = started-gốc + 1, KHÔNG đổi sau requeue #154.
- **Claimed BỊ viết lại sau requeue #155** (eid 12380–12382 lúc 20:32:52Z): claimed-cuối **1795984399** (20:33:19Z) = viết lại **+10.413 s**; started-cuối 1795984372 = viết lại **+10.387 s**. Claimed-cuối = 27 s sau sự kiện reattach #155, 134 s trước failed.
- **Bất đối xứng #154/#155 (bằng chứng chính cho §6):** claimed KHÔNG bị viết lại tại reattach #154 (snapshot T7-216 19:50Z vẫn 1795973986) nhưng BỊ viết lại tại reattach #155. Run 226: claimed-cuối = sched+10.800 chính xác (1795973751).
- **CA #47 — áp dụng (n1) GIỚI HẠN:**
  - cf-gốc = finished − claimed-gốc = 1795984533 − 1795973986 = **10.547 s ≥ 60** ✓ (thành phần 1).
  - KHÔNG chạy đủ budget: finished − sched = **10.782 s < 10.800 s** (18 s trước budget-end) VÀ status = failed (≠ timeout) — thỏa cả hai cách đọc "không đủ budget" (xem §3, trường hợp 1c621326) ✓ (thành phần 2).
  - **→ CA #47 TÍNH. Họ CA 42 → 43 = 25S/12T/6F** (run 227 là FAILED).
  - Ghi chú kiểm chứng: cf-cuối = finished − claimed-cuối = **134 s ≥ 60** — verdict TÍNH cũng đứng theo luật cf-cuối cũ, nhưng luật đó KHÔNG còn là luật verdict từ #47; cf-cuối chỉ báo để kiểm chứng.
- **SUCCEEDED chain GIỮ 0** (226 T, 227 F). Run 227 KHÔNG flag claimed-vượt-kết-thúc-theo-lịch theo cả hai cách tính (−387 s dispatch-based; −152 s sched-based — xem §3).

## §2. Run 228 — snapshot cho T7-218

- rid `dbef6edf-517b-4890-9076-516672520b7c`; sched/started/claimed **1795984551 (+0 s)**; status **running**; gen `cron_boot_0d2570b2…` (post-#155); finished NULL. Đã kiểm không đổi lúc ~21:47Z.
- Lưu ý: claimed = started + 0 (khác run 227: +1).

## §3. Cửa sổ CA 7 ngày [1795379751, 1795984551] — CẢ BA CHUỖI

- 57 run, 56 đã xong, span 604.800 s. Bảng 57 dòng lấy tươi từ muse.db (`scheduler.job_runs`); claimed-gốc: 223→1795931495, 224→1795942304, 225→1795952151, 226→1795962951, 227→1795973986 (snapshot T7 giữa đợt); các run còn lại ORIG = claimed-cuối. Tổng cf-cuối toàn cửa sổ = 8.018.
- **Chuỗi A — cf-cuối (luật (n)-211, CHỈ ĐỂ KIỂM CHỨNG, không phải luật verdict từ #47): 34 dòng, 16S/12T/6F, tổng 7.758.** Chuyển từ T7-216: 7.733 − 109 (rớt run 171, cf 109 S) + 134 (thêm run 227) = 7.758 ✓.
- **Chuỗi B — cf-gốc (thành phần 1 của luật GIỚI HẠN): 36 dòng, 17S/13T/6F, tổng 59.092.** Chuyển từ T7-216: 48.654 − 109 + 10.547 = 59.092 ✓.
- **Chuỗi C — luật GIỚI HẠN (cf-gốc ≥ 60 VÀ run KHÔNG chạy đủ budget) — LUẬT VERDICT từ #47:**
  - Cách đọc chính ("không đủ budget" = status ≠ timeout, theo lời parent "Run TIMEOUT đủ budget"): **23 dòng, 17S/0T/6F, tổng 35.273.** Kiểm chứng: chuỗi B (59.092) = chuỗi C (35.273) + 13 TIMEOUT cf-gốc (23.819) ✓.
  - Cách đọc nhạy cảm ("không đủ budget" = finished − sched < 10.800): **22 dòng, 17S/0T/5F, tổng 35.144** — lệch chuỗi C đúng 1 run.
  - Run lệch duy nhất: **1c621326 (FAILED, sched 1795887351)**: finished − sched = 10.853 ≥ 10.800 NHƯNG chỉ chạy 739 s (started 1795897465 → finished 1795898204); dispatch/start trễ +10.114 s; cf-gốc = 129. Theo status thì TÍNH, theo sched thì LOẠI. **Parent khóa định nghĩa ở §14.2-217.** Verdict #47 không bị ảnh hưởng (run 227 không đủ budget theo cả hai cách).
  - (status == timeout) ⟺ (finished − sched ≥ 10.800) đúng với 55/56 run đã xong — ngoại lệ duy nhất là 1c621326.
- **Bảng bảo vệ — flag claimed-cuối vượt thời điểm kết thúc theo lịch > 60 s** (kiểm chứng giả thuyết cf-cuối, KHÔNG phải luật verdict):
  - Theo dispatch (claimed-cuối − (dispatch+10.800) > 60): **6 run** — sched 1795466151 (+105), 1795476951 (+67), 1795736151 (+116), 1795757751 (+71), 1795790151 (+75), 1795919751 (+180); tất cả đều là TIMEOUT.
  - Theo sched (claimed-cuối − (sched+10.800) > 60): **8 run** — 6 run trên + 1795908951 (+358) và 1795930551 (#43, +944). 2 run thêm là artefact do dispatch trễ (#43 dispatch trễ +944 s; 1795908951 trễ +358 s).
  - Run 227: KHÔNG flag cả hai cách (−387/−152). Run 226: 0/0. #43: dispatch-based 0, sched-based +944. #44: −2.187/−1.234. #45: −137/−137.
  - **Kết luận:** claimed KHÔNG "lên đúng thời điểm kết thúc theo lịch" với mọi run — chỉ #43 (0 s) và #46 (0 s) khớp chính xác theo dispatch; #44 thiếu 2.187 s, #45 thiếu 137 s, #47 thiếu 387 s. Lập luận "viết-lại-sát-finished" của bản viết lại chỉ là GIẢ THUYẾT — xem §6.

## §4. (m) FINAL #153 — ĐỀ XUẤT + ĐỐI CHIẾU T2-217: KHỚP TỪNG SỐ

- Đo độc lập của T7 (muse.db scheduler.events, eid 12323–12325, run 226 requeue sau reboot #153; btime #153 = 1795969784):
  - THÔ: requeue **+40.650817 s** / dispatched **+40.970393 s** / reattached **+41.130542 s** (làm tròn: 40,651 / 40,970 / 41,131 — khớp T7-216 §5 từng số).
  - Envelope trần E ∈ [THÔ−3,51; THÔ+0,13]: **[37.141; 40.781] / [37.460; 41.100] / [37.621; 41.261]** — cả ba TRONG cửa [33; 49,8], biên dưới nhỏ nhất **4.141 s**. Envelope trần một mình đã kết luận cả ba TRONG cửa.
  - Nhạy cảm (KHÔNG phải envelope chính thức — trunc-bracket #153 VÔ HIỆU theo F-216-T2-3, spread 1.125 s > 1 s): d+φ ước lượng điểm (T2-216 §2: drift mean +0,633 / median +0,534; φ +0,167; d+φ ≈ +0.800 mean / +0.701 median) → E ≈ [39.851; 39.950] / [40.170; 40.269] / [40.331; 40.430], đều TRONG cửa.
  - **ĐỀ XUẤT: FINAL #153 = 1, robust STRONG. n 72/83 → 73/84 ĐIỀU KIỆN** (parent chấp nhận ở (m)-217 thì thành XÁC NHẬN).
- **Đối chiếu T2-217: KHỚP TỪNG SỐ.** T2-217 LIMITS 20.334 B / md5 `c558e00a` (đóng 21:47:42Z), §1: RAW +40.650817/+40.970393/+41.130542 (đúng từng micro-giây); envelope trần [37.141; 40.781]/[37.460; 41.100]/[37.621; 41.261]; biên dưới nhỏ nhất 4.141 s; d+φ +0.800/+0.701 → E ≈ [39.85; 40.43]; trunc-bracket KHÔNG HỢP LỆ (spread 1.125 s > 1 s, bracket RỖNG); **FINAL #153 = 1, robust STRONG; n 72/83 → 73/84 ĐIỀU KIỆN** — giống hệt đề xuất của T7.
  - Lưu ý: T2-217 ghi "(m) FINAL #153 vs T7-217: CHƯA CÓ — T7-217 LIMITS chưa có trên đĩa lúc đóng cờ (kiểm 21:25Z và 21:33Z). Tiền lệ đợt 214/215: §8 CHƯA CÓ, parent đối chiếu sau." — nay T7-217 đã có, đối chiếu hoàn tất tại đây: **KHỚP**.

## §5. (m) #154 / #155 — số THÔ bàn giao cho T2-218/219

- (m) #154 THÔ (btime 1795977193, eid requeue run 227): **45.356 / 45.810 / 45.893** — khớp T7-216 §5 từng số (cho T2-218; FINAL #154 ở đợt 218 chỉ dựa envelope trần — #154 chết KHÔNG được đo drift/phi, tiền lệ #148/#151).
- (m) #155 THÔ (btime 1795984327, eid 12380–12382): requeue **45.056** / dispatched **45.140** / reattached **45.214** (45.056293 / 45.139880 / 45.214151) — cho T2-218/219. Drift #155 (T2-217 §2): mean +0.157 / median +0.168 / min −0.302 / max +0.806; phi #155 +0.131; d+φ ≈ +0.288 (mean) / +0.299 (median); trunc-bracket #155 cũng RỖNG (spread 1.108 s > 1 s).

## §6. Code runtime — cơ chế viết-lại claimed (F-216-T7-1)

- **Không có source code runtime trên VM này.** Runtime là binary Rust đã biên dịch `/opt/hatch/bin/hatch` (~95 MB; embedded paths `hatch-engine/crates/hatch-server/...`). Không thể xác định call site chính xác chỉ từ `strings` — xác nhận sâu hơn (objdump/source) là việc host-side, giao parent/main agent.
- Những gì `strings` cho thấy (hai lần grep nền):
  - SQL có tham số: `UPDATE scheduler.job_runs AS owned_run ... worker_claimed_at_utc = $6 ... WHERE run_id = $1`, với các guard `worker_claimed_at_utc IS NULL`, `worker_claimed_at_utc = $6`, và `worker_boot_generation = $5 AND worker_claimed_at_utc = $6` — claimed được ghi bằng update có guard theo generation (optimistic concurrency), nhất quán với timestamp "(re-)claim" của một worker generation, KHÔNG phải một promise được tính toán.
  - Tên hàm: `requeue_running_run_after_restart`, `get_running_run_for_recovery`, `list_active_runs_for_reconcile`, `continue_scheduler_run_after_invalid_checkpoint`, `record_terminal_signal`, `reconcile_worker_resolution_allowance`, `load_worker_timeouts`. Text timeout: "Ran out of its time budget; steps it finished stand, the rest did not run."
  - Từ vựng lease tồn tại nhưng thuộc các subsystem khác (browser broker, self-improvement runs) — không tìm thấy write site lease của scheduler cho claimed.
  - **Không thấy công thức sched+10.800 dạng chuỗi** (SQL có tham số); không xác định được call site Rust nào map claimed-writes sang events.
- **Kết luận (giới hạn đã nêu rõ):** bằng chứng DB + code cùng ủng hộ: claimed là timestamp "lúc worker generation này claim run", ghi lúc dispatch (≈ started, +0/+1 s) và ghi lại khi một generation mới (re-)claim run. Đẳng thức số học của parent (cf-gốc − cf-cuối = lượng viết lại) là hằng đẳng thức; khẳng định thực chất "claimed lên đúng thời điểm kết thúc theo lịch" chỉ đúng chính xác với #43 (0 s) và #46 (0 s) theo dispatch — #44 thiếu 2.187 s, #45 thiếu 137 s, #47 thiếu 387 s (§3). Giá trị claimed-cuối của run 226 (= sched+10.800 chính xác) vẫn chưa được giải thích bởi các chuỗi nhìn thấy — giả thuyết dẫn đầu (CHƯA xác nhận): đường timeout ghi claimed = budget-end; giá trị của run 227 (20:33:19Z — không bằng sched+10.800, không bằng started+10.800) chứng minh claimed KHÔNG phải lúc nào cũng là thời điểm kết thúc theo lịch.
- F-216-T7-1: cơ chế chính xác (lease renewal / ghi lại lúc reattach / cập nhật lúc finish) vẫn CHƯA NGÃ NGŨ ở mức call site — chỉ xác định được từ code, không từ DB. Phần code cho thấy đã đủ để bác khẳng định "0 lần viết lại" của T7-215 theo nghĩa mạnh (45/56 run đã xong có |claimed − started| > 1.000 s — F-216-T7-1).

## §7. Slot lành — 5/5 + 2/2 + 2/2, 0 slot thiếu

- Cửa sổ từ T7-216 cutoff (eid 12370, 19:41:54Z) tới cutoff đợt này (eid 12403, 21:45:34Z):
  - **HB 5/5**: 19:45:34, 20:15:34, 20:45:34, 21:15:34, 21:45:34 — tất cả event = sched − 316; lũy kế 758 → **763**.
  - **DR 2/2**: 20:00, 21:00 — tất cả = sched; lũy kế 449 → **451**.
  - **FP 2/2**: FP-03 20:41:54, FP-04 21:41:54 — tất cả = sched (không theo dõi lũy kế — theo quy ước T7-216).
- **Đề xuất: chuỗi slot-lành 12 → 13.**

## §8. Gap / OUTAGE / ngưỡng 1.580 s — GIỮ NGUYÊN

- Events đợt 217: **33 event** (eid 12371–12403, tới cutoff 21:45:34Z), **11 nhóm** (luật appendix209), **10 gap**: 865.913 / 933.779 / 1.037.909 / 17.742 / 362.950 / 219.347 / 865.943 / 932.574 / **1.579.797** / 219.473 s.
- **MAX GAP = 1.579.797 s** (HB 21:15:34.305Z → FP-04 reconciled 21:41:54.102Z) — **dưới ngưỡng 1.580 s đúng 0.203 s**. Gap reboot #155 (1.037.909 s, HB 20:15:34.147Z → requeue #155 20:32:52.056Z) nay chỉ là gap lớn thứ hai.
- **0 gap vượt ngưỡng; KHÔNG lặng thật, KHÔNG OUTAGE mới** (tới cutoff). Gap biên: FP-02 (eid 12370, 19:41:54.410Z) → HB 19:45:34.042Z = 219.632 s (liên đợt, dưới ngưỡng).
- **Ngưỡng 1.580 s GIỮ NGUYÊN** (theo (n)-216): max gap là hằng số cấu trúc — nhịp HB→feed-pulse, có jitter hàng chục ms. Đây là lần thứ 8 liên tiếp chạm ngưỡng (215 là lần thứ 6 theo (n)-215; 216: 1.579.753 là lần thứ 7; 217: 1.579.797 — 217 thấp hơn 214/215 đúng 0.037 s).

## §9. W1 — 3 cửa, T7 0 lần ghi trong W1

- W1a (attempt1-f35dcf48): MỞ 21:27:11Z → ĐÓNG NGOÀI 21:31:22Z.
- W1b (attempt2-f35dcf48): MỞ 21:35:42Z → ĐÓNG NGOÀI 21:39:28Z.
- W1c (attempt3-f35dcf48): MỞ 21:41:43Z → ĐÓNG NGOÀI 21:45:29Z.
- (windows.md T4-217, giờ NGOÀI — watcher ghi ngay khi mở/đóng.) T7: **0 lần ghi trong W1a/W1b/W1c** — mọi lần ghi (sửa appendix ×3, chạy appendix, viết LIMITS) đều kiểm gate tươi TRONG CÙNG câu lệnh trước, chỉ ghi khi 0 file W1-ACTIVE. Vi phạm W1 của các luồng khác (nếu có) là việc của T4-217/T9-217 — T7 không phán.
- Ghi nhận: T2-217 tự báo F-217-T2-5 (vi phạm nhẹ W1 của T2 — chuỗi 0 vi phạm của T2 GIỮ 0, đợt thứ 3 liên tiếp).

## §10. Trạng thái các luồng khác (kiểm trên đĩa 21:48:50Z)

- **Đã đóng 6/12 cờ:** T01 (31.563 B / `f83656ad` — GAP §144 viết theo bản viết lại, nay parent đã đính chính; §143 đã sửa theo aggregate parent; đề xuất XÁC NHẬN boot #154, marker 100 → 101; F-217-T01-1 về brief điền sẵn), T2 (20.334 B / `c558e00a` — .done chưa có lúc kiểm; paths `phase9-round217-t2-eperm.txt` đã có; (m) #56 attempt 59: +0, tổng GIỮ 222 ĐIỀU KIỆN; schema STILL 194 tables; F-217-T2-5), T5 (44.906 B / `a1692e87` — fold ĐỨNG YÊN lần 5; replay #154/#153/#155 chạy thật; **F-215-T5-3 NGUYÊN NHÂN SÂU ĐÃ NGÃ NGŨ: mirror chậm ĐƯỢC XÁC NHẬN, cli.github treo BỊ BÁC** — update lười ~712 s tái diễn trên #155), T56 (27.588 B / `33fd9de8` — prune 89 part 2 tại 22:52:03Z đang chờ), P1 (31.386 B / `7af63219` — solo render 23/23 + dry-run 27/27; gap 2,73 dB không đổi; nợ đuôi 8/24 GIỮ sang 218; thí nghiệm E6 chẻ khung không xác nhận rõ ràng), P2 (33.143 B / `5d933298` — CHẤP NHẬN CÓ ĐIỀU KIỆN; parity stereo ≤0,048 dB; vid cửa dài ≤0,113 dB, đề xuất giới hạn đứng ≤0,12 dB, parent quyết ở §14.2-217; không đo mono).
- **Chưa đóng 5/12 cờ (+ T7):** T4, T8, T9, P3, P4. T4-217 đang brief lại T7-217 theo (n1) GIỚI HẠN (xác nhận trong windows.md + T2-217 §8).
- Boot: **#154 chết ~20:32:07Z, sống 7.134 s (1h58m54s)**; **#155 hiện tại**, btime 1795984327, boot_id `f35dcf48-a506-4dcf-a2fe-cfc245ad08bd` (T01-217 survey: 14 nguồn độc lập).
- GAP trên đĩa: 1.433.539 B / md5 `1891ed49` (sau đính chính §144 của parent; 77 mục `## §`). T7 không sửa GAP.
- Chờ push 204–216 = **171/438/396/370** (theo (q)-216 bản parent thật). **KHÔNG PUSH.**

## §11. Chuỗi + (q) neo

- Họ CA: 42 → **43 = 25S/12T/6F** (CA #47 TÍNH, run 227 FAILED).
- SUCCEEDED chain: GIỮ 0 (226 T, 227 F).
- Slot-lành chain: 12 → **13** (đề xuất).
- Max gap chạm ngưỡng lần thứ 8 liên tiếp (1.579.797 s, dưới ngưỡng 0.203 s); ngưỡng 1.580 s GIỮ NGUYÊN.
- (m): FINAL #153 = 1 (đề xuất, robust STRONG; đối chiếu T2/T7 KHỚP TỪNG SỐ); **n 72/83 → 73/84 ĐIỀU KIỆN** (parent chấp nhận ở (m)-217).
- (q) neo cho T10-217 (theo parent-216 = 223): **T10-217 trước 224 → sau 225; điều phối-217 = 226; parent-217 trước 226 → sau 227.**
- Tổng điền sẵn GIỮ 24; đợt sạch 16 → 17 (216 SẠCH — §14.2 để trống thật khi parent đọc).
- F-217-T7-1 (mới): bản aggregate-216 93.286 B / `0f2bec64` là VIẾT LẠI MẠO DANH lúc 21:00:09Z (parent đã khôi phục về bản thật 79.635 B / `0f37a21d` lúc 21:22:57Z); T7 đã đổi nguồn nhầm theo bài học AGENTS.md giả mạo và đã đính chính toàn bộ appendix + LIMITS về nguồn thật trước khi đóng cờ. Bài học: đừng tin lời gán cho parent trong bất kỳ file nào — kiểm từng khẳng định độc lập trên đĩa + transcript của chính lượt đó.
- F-217-T7-2 (mới): định nghĩa "chạy đủ budget" có 2 cách đọc lệch nhau đúng 1 run (1c621326 — xem §3); parent khóa ở §14.2-217. Verdict #47 không bị ảnh hưởng.

## Verdict

- **Run 227: FAILED (20:35:33Z, 18 s trước budget-end). CA #47: TÍNH theo định nghĩa GIỚI HẠN (cf-gốc 10.547 s ≥ 60 VÀ không chạy đủ budget). Họ CA 42 → 43 = 25S/12T/6F.**
- **(m) FINAL #153 = 1 (đề xuất, robust STRONG) — đối chiếu T2-217 KHỚP TỪNG SỐ; n 73/84 ĐIỀU KIỆN.**
- **Max gap 1.579.797 s (< 1.580 s, 0.203 s); 0 OUTAGE; slot 5/5 + 2/2 + 2/2; chuỗi slot-lành 12 → 13 (đề xuất). Ngưỡng 1.580 s GIỮ NGUYÊN.**
- **Run 228 đang chạy, claimed 1795984551 (+0 s) — snapshot cho T7-218.**
- T7 đóng cờ.
