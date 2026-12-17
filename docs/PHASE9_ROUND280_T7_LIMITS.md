# PHASE9 ROUND 280 — T7 LIMITS (CA #118 = RUN 280 CHƯA PHÁN — ĐANG CHẠY + CA #117 KIỂM LẠI KHỚP PARENT cf 7 s + TRIPWIRE (a) ĐẾM #8 = 0 + SUB-60 W280 TẠM 51/607)

Đợt 280 mở 23:35:51Z 11/12/2026 (06:35:51 +07 12/12); FREEZE ~01:35:51Z
12/12; hạn cứng 02:35:51Z. Boot hiện tại: btime 1797032105 = 23:35:05Z
11/12, boot_id `5621a351-a246-4e1f-8f0a-1a7bbb9f6239`, kernel
7.0.0-56-generic — T7 xác minh trực tiếp uptime -s + boot_id + /proc/stat
btime lúc 23:37:37Z, KHÔNG ĐỔI tới lúc nộp. Đây là boot mới sau #270
(btime 1797024897 = 21:34:57Z theo aggregate 279 §14.2 (b), parent kiểm
còn sống lúc đóng 279) — reboot giữa hai đợt, 46 s trước sched run 280;
#270 sống 7.208 s nếu btime hiện tại là mốc chết của nó. Đánh số
boot/reboot chính thức thuộc T01-280/T2-280, T7 chỉ ghi số đo (nếu đếm
tiếp: #271 / reboot #90).
Nguồn: muse.db đọc tươi ~23:37–23:38Z 11/12/2026 (scheduler.job_runs /
scheduler.events / scheduler.terminal_signals / agent.agents /
agent.subagent_spawns, chỉ SELECT; schema đọc trước tại
/opt/muse/skills/muse_db/references/schema.md + bảng con) + kiểm trực
tiếp trên đĩa (boot, marker) + docs/PHASE9_ROUND279_T7_LIMITS.md +
aggregate 279 §14.2 (h)(q) bản parent (agg 47.362 B / `dbf31c97`;
(h): CA #117 KHÔNG TÍNH cf-final 7 s NHẠY, nhạy 29→30, SUCCEEDED 12→13,
F-218 69→70, (c2) 20→21, worker đổi muộn 28→29, họ CA GIỮ đóng băng 57,
tripwire đếm #7 = 0, W279 FINAL 51/607; (q): parent-279 = 91, giao
T7-280 phán CA #118 (run 280) + tripwire (a) 1 COUNT) + tự kiểm
`hidden_files/round280-t7/appendix280.py` (21 check, 0 FAIL).
Phạm vi brief T7-280: (1) CA #118 — run 280 ĐANG CHẠY nên T7 KHÔNG phán
cf-final trong file này (parent/T7-281 phán khi run kết thúc, cùng mẫu
#111–#117); ghi hồ sơ TẠM + theo dõi phương án A; (2) kiểm lại CA #117
khớp parent (h)-279; (3) tripwire backfill (a) đếm #8 — 1 COUNT
claimed = finished (neo đếm #7 = 0 đợt 279, phantom GIỮ 3); (4) sub-60
W280 TẠM (neo W279 FINAL 51/607; T1-280 chưa nộp lúc T7 viết 23:38Z —
chưa đối chiếu được, ghi rõ §9); (5) spawn đợt 280.

## §1. Verdict — CA #118 CHƯA PHÁN (ĐANG CHẠY); CA #117 KHỚP PARENT; TRIPWIRE (a) #8 = 0

- **CA #118 — RUN 280 (51027edb) CHƯA PHÁN (RUN ĐANG CHẠY; cf-final CHƯA
  TỒN TẠI).** rid `51027edb-8834-40f6-b2eb-2624f3bdd0a2`; sched 1797032151 =
  **23:35:51Z 11/12**; status **running**; finished NULL; claimed = started =
  sched (chưa viết lại); hist NULL; worker
  `75f2bc5b-a02b-42bb-8e6b-76a5e2095755` (created 1797032151 = sched, kind
  root, depth 0, parent NULL, status running lúc T7 đọc). T7 KHÔNG dùng
  cf-chưa-final suy đoán verdict, KHÔNG bịa cf. Parent/T7-281 phán khi run
  kết thúc. Số **#118 theo đếm cơ học phương án A**: query job vcut-build-loop
  sched >= 1797021351 trả ĐÚNG 2 hàng (run 279, run 280), cách nhau đúng
  10.800 s — không run trung gian.
- **CA #117 — RUN 279 (d9d86a1a) KIỂM LẠI KHỚP PARENT (h)-279 TỪNG SỐ,
  KHÔNG PHÁN LẠI.** SUCCEEDED, cf-final **7 s** < 60 → KHÔNG TÍNH; cf
  không-viết-lại **6.749 s** ≥ 60 → NHẠY; (c2) cf 7 ∈ [5,9] → (c2) 20→21;
  worker đổi muộn 28→29; **F-218 case #70 = run 279** (0 event ±2 s quanh
  claimed-cuối, T7 kiểm trực tiếp) → F-218 69→70. Xem §3.
- **Chuỗi sau parent phán #117 (T7 kiểm lại số học):** nhạy **30**;
  SUCCEEDED **13**; F-218 **70**; (c2) **21**; worker đổi muộn **29**; họ CA
  **GIỮ 57** (đóng băng). #118 chưa cộng vào chuỗi nào.
- **TRIPWIRE BACKFILL (a) — LẦN ĐẾM #8: `claimed = finished` = 0 hàng**
  toàn bảng job vcut-build-loop (tổng 57 hàng; oldest sched 1796427351,
  newest 1797032151 = run 280). Lane backfill vẫn ĐÓNG — chỉ đếm, không đọc
  trio/phantom (phantom GIỮ 3 chỉ xu hướng). Xem §9.
- **SUB-60 W280 TẠM = 51 run / tổng cf 607** (đo trực tiếp: 46 succeeded
  (536) + 4 timeout (62) + 1 failed (9) = 51/607). Bằng đúng W279 FINAL
  51/607: run 280 đang chạy chưa vào danh sách, không thành viên sub-60
  nào bị prune (tổng hàng 56 → 57 = +run 280, oldest không đổi, §9). Công
  thức chốt: cf-final Z của run 280 < 60 → W280 = 52/(607+Z); Z ≥ 60 →
  51/607; trừ prune thêm nếu có.
- **Spawn đợt 280 = 14** (sid 3137–3150, parent worker 75f2bc5b, tất cả
  created 1797032219 = 23:36:59Z = sched +68 s; kiểm ~23:37Z, spawn sau đó
  thuộc T10/parent).
- **DECODE/W1 tự kiểm: 0 cửa mở tới lúc nộp; T7 = 0 ghi trong cửa;
  F-280-T7-* = 0 tự báo.** Xem §8.
- **Boot hiện tại (btime 23:35:05Z) CÒN SỐNG lúc T7 nộp** — không reboot
  mới trong đợt tới lúc nộp.

## §2. Run 280 (51027edb) — ĐANG CHẠY; CA #118 CHƯA PHÁN

- rid `51027edb-8834-40f6-b2eb-2624f3bdd0a2`; sched 1797032151 =
  23:35:51Z 11/12; status running; attempt 1; `worker_execution_timed_out`
  false; worker `75f2bc5b-a02b-42bb-8e6b-76a5e2095755` (created = sched,
  kind root, running); worker_history_agent_id NULL; error_text NULL;
  result_summary rỗng (length 0).
- claimed = started = sched (dispatch đúng giờ trên boot hiện tại, chưa
  viết lại — chưa reboot nào trong đợt 280 tới lúc đọc).
- Events: 1 event — dispatched eid 15082 @23:35:51.045Z (detail
  "scheduled") = sched +0,045 s. Terminal signal: chưa có (query 2 run chỉ
  trả signal của run 279).
- Spawn: worker 75f2bc5b spawn 14 lần, sid 3137–3150, tất cả @1797032219
  (23:36:59Z). Caveat spawn sau ~23:37Z: T10/parent.
- **Theo dõi phương án A:** #118 là run cron tiếp theo theo sched sau #117,
  không run trung gian — đánh số cơ học đứng. Khi run kết thúc,
  parent/T7-281 đo cf-final, cf không-viết-lại, (c2) [5,9], worker đổi
  muộn (hist khi kết thúc), F-218 (0 event ±2 s quanh claimed-cuối) rồi mới
  cộng chuỗi.

## §3. CA #117 — KIỂM LẠI KHỚP PARENT (h)-279, KHÔNG PHÁN LẠI

- Run d9d86a1a: rid `d9d86a1a-affe-4060-8829-65b04ecb7667`; sched 1797021351
  = 20:35:51Z; status succeeded; attempt 1; timed_out false; error NULL;
  result_summary length 698. claimed-cuối 1797028093 = **22:28:13Z**;
  finished 1797028100 = **22:28:20Z**; **cf-final = 7 s** < 60 → KHÔNG TÍNH
  — khớp parent. cf không-viết-lại = 1797028100 − 1797021351 = **6.749 s**
  ≥ 60 → NHẠY — khớp parent. (c2): 7 ∈ [5,9] → 20→21 — khớp parent.
  started_at_utc nay 1797024955 = 21:35:55Z (requeue sau reboot #89, btime
  #270 21:34:57Z — started = btime + 58 s).
- worker `bb96188d-9e69-40c9-857e-dfdc02a60584` (created 1797028093 =
  claimed-cuối, root, shutdown); hist `119e0bda-bbf1-47b8-9ddf-d3541ac64ecd`
  (created 1797021351 = sched, root, shutdown) — worker đổi muộn #117,
  chuỗi 28→29 khớp parent.
- Events run 279 (5): dispatched eid 15049 @20:35:51.046Z;
  requeued_after_restart eid 15059 @21:35:54.380Z ("daemon startup
  recovery"); dispatched eid 15060 @21:35:55.077Z; reattached_after_restart
  eid 15061 @21:35:55.165Z ("execute turn already complete (model-output
  evidence)"); succeeded eid 15077 @22:28:20.006Z = finished +0,006 s.
  1 requeue duy nhất.
- Terminal signal: created_at_utc 1797028099 = 22:28:19Z = finished − 1 s;
  producer worker bb96188d; signal_type notify_main_agent. (Khác mẫu
  #116: signal = finished; parent (h)-279 không nêu điểm này — T7 ghi số
  đo, không suy diễn.)
- **0 event ±2 s quanh claimed-cuối** (query epoch [1797028091, 1797028095]
  = 0 hàng, kiểm trực tiếp) → F-218 case #70 = run 279; F-218 69→70 khớp
  parent. Event gần nhất sau claimed: succeeded eid 15077 (+7,006 s, ngoài
  cửa).

## §4. Đánh số CA — phương án A (cơ học) đứng; không run trung gian

- Thứ tự sched sau run 279: chỉ run 280 51027edb (1797032151, đang chạy).
  Query job vcut-build-loop sched >= 1797021351 = đúng 2 hàng. (q)-279 giao
  "T7-280 phán CA #118 (run 280)" — gán ĐÚNG, T7 xác minh từ DB không tin
  brief suông.
- Tiền lệ phương án A parent đã chọn liên tục (h)-269…(h)-279 cho
  #101–#117; mọi run cron theo sched đều là case CA.

  | | Phương án A (đã chọn) |
  |---|---|
  | #118 | run 280 — CHƯA PHÁN (đang chạy) |
  | Nhạy | 30 (sau #117; #118 chưa cộng) |
  | SUCCEEDED | 13 |
  | F-218 | 70 |
  | (c2) | 21 |
  | Họ CA | GIỮ 57 (đóng băng; T7 không tự mở băng) |
  | Worker đổi muộn | 29 |

## §5. Worker đổi muộn — chuỗi 29 (parent đã phán tới #117) + run 280 theo dõi

- #117 kiểm trực tiếp đợt này: hist 119e0bda (created = sched), worker
  bb96188d (created = claimed-cuối), khác nhau, cả hai root/shutdown — nối
  chuỗi 28→29 khớp parent. Bảng các case trước ở T7-279 §5 trở về trước
  (parent đã phán từng đợt); T7-280 không đọc lại từng agent cũ, ghi rõ
  giới hạn.
- Run 280: hist NULL lúc đang chạy (cùng mẫu mọi run trước: hist điền khi
  kết thúc); worker hiện tại created = sched. Nếu khi kết thúc worker ≠
  hist và worker created = claimed-cuối → chuỗi thành 30; parent quyết.
- Giới hạn đứng: không bảng audit, không suy diễn cơ chế/nguyên nhân đổi
  worker ngoài bằng chứng created_at.

## §6. (m) — ghi nhận, T7 không phán

- (m) #269 FINAL + #270 + boot hiện tại thuộc T2-280 theo (q)-279. Run 280
  dispatched tươi trên boot hiện tại @23:35:51.045Z, không requeue tới lúc
  nộp; boot hiện tại còn sống nên chưa FINAL-eligible. T7 chỉ đo, không
  phán.

## §7. Boot hiện tại — xác minh trực tiếp (0 reboot trong đợt tới lúc nộp)

- **Boot hiện tại: btime 1797032105 = 23:35:05Z 11/12, boot_id
  `5621a351-a246-4e1f-8f0a-1a7bbb9f6239`, kernel 7.0.0-56-generic**
  (boot_id + btime + uptime -s kiểm 23:37:37Z). Boot này mở 46 s trước
  sched run 280; boot trước #270 (btime 21:34:57Z, aggregate 279 §14.2 (b))
  sống 7.208 s nếu btime hiện tại là mốc chết của nó. Đánh số chính thức
  (#271/reboot #90 nếu đếm tiếp) thuộc T01-280/T2-280. Boot còn sống lúc
  nộp.

## §8. DECODE/W1 tự kiểm — chưa cửa nào mở; T7 = 0 ghi trong cửa

- Marker kiểm 8 đường dẫn (repo-1/, hidden_files/, round280-t4/,
  round280-p3/ × DECODE-MEASURING/W1-ACTIVE):
  - Gate #1 23:37:37Z: CLEAR (12/12 absent, kiểm cả round279-t4/p3) — trước
    mọi ghi của T7.
  - Gate #2 23:38:12Z: CLEAR — trong cùng exec có `|| exit 1` thật sự
    (không phải in cảnh báo) ngay trước mkdir kit + ghi check-gate280.py +
    appendix280.py (21 check, 0 FAIL). T7-280 KHÔNG chạy waiter (tránh log
    daemon-append trong cửa như caveat 271/272/275/276).
  - Gate #3: CLEAR — check-gate280.py `|| exit 1` trong cùng exec ngay
    trước lệnh ghi LIMITS này (thời điểm ở báo cáo cuối).
  - Gate cuối: check-gate280.py `|| exit 1` trong cùng exec tạo .done +
    paths, sau lần sửa LIMITS cuối (mtime ở báo cáo cuối).
- Sổ ghi T7-280: hidden_files/round280-t7/ (check-gate280.py +
  appendix280.py, 23:38:12Z sau gate CLEAR); file LIMITS này; .done +
  paths-loop/phase9-round280-t7.txt tạo cuối cùng.
- **Kết luận: 0 ghi công việc trong cửa DECODE/W1 — F-280-T7-* = 0.** Cửa
  mở sau khi T7 nộp thuộc T10/parent/P3/T4 phán FINAL. T7 không tự ghi
  chuỗi 0-vi-phạm.

## §9. Tripwire (a) đếm #8 + sub-60 W280 TẠM

- **Tripwire (a) đếm #8 (~23:37Z, muse.db trực tiếp): claimed = finished =
  0 hàng** toàn bảng job vcut-build-loop (57 hàng; oldest sched 1796427351,
  newest 1797032151 = run 280). Đợt 273 đếm #1 = 0, đợt 274 #2 = 0, đợt
  275 #3 = 0, đợt 276 #4 = 0, đợt 277 #5 = 0, đợt 278 #6 = 0, đợt 279
  #7 = 0, đợt này #8 = 0. Lane backfill ĐÓNG; phantom GIỮ 3 chỉ xu hướng
  (không đếm lại).
- **Sub-60 W280 TẠM = 51/607** (query trực tiếp: 51 hàng cf ∈ [0,60),
  SUM = 607; breakdown 46 succeeded (536) + 4 timeout (62) + 1 failed (9)
  = 51/607). Bằng đúng W279 FINAL 51/607 (parent (h)-279): W279 TẠM
  50/600 + run 279 cf 7 = 51/607, và không thành viên sub-60 nào bị prune
  sau đó. Tổng hàng 56 → 57 (+run 280, oldest sched giữ nguyên 1796427351
  — 0 hàng bị prune đợt này; succeeded breakdown 45/529 → 46/536 đúng
  +1/+7 của run 279; hàng sub-60 cũ nhất c2d2b185 cf 8 còn nguyên, kiểm
  trực tiếp). Query sub-60 không lọc status (định nghĩa đứng T1-262 §3).
  **Đối chiếu T1-280: chưa nộp lúc T7 viết (kiểm đĩa 23:38:16Z, chưa có
  PHASE9_ROUND280* nào) — T10/parent đối chiếu khi T1 nộp; cảnh báo prune
  −1/−8 (c2d2b185) lúc chốt giữ nguyên theo mẫu T1-279.**
- **W280 chưa chốt:** run 280 đang chạy; cf-final Z < 60 → 52/(607+Z);
  Z ≥ 60 → 51/607; trừ prune thêm. Parent cộng Z lúc đóng (mẫu (h)-279).

## §10. Nguồn + bàn giao

- Aggregate 279 §14.2 (h)(q) bản parent (47.362 B / `dbf31c97`, ĐỢT KHÔNG
  SẠCH, §14.2 trống thật khi parent đọc): neo chuỗi nhạy 30 / SUCCEEDED 13
  / F-218 70 / (c2) 21 / worker 29 / họ 57 / W279 FINAL 51/607 / tripwire
  #7 = 0 / (q) parent-279 = 91.
- T7-279 LIMITS: hồ sơ #117 chưa phán + W279 TẠM 50/600 + tripwire #7 —
  T7-280 kiểm lại #117 khớp parent từng số (§3).
- **Bàn giao đợt 281:** T7-281/parent phán CA #118 (run 280) khi kết thúc
  theo phương án A + tripwire (a) đếm #9 + sub-60 W281 (W280 chốt theo §9)
  + theo dõi chuỗi (nhạy 30, SUCCEEDED 13, F-218 70, (c2) 21, worker 29).
- Kit: hidden_files/round280-t7/ (check-gate280.py + appendix280.py).
  Nộp 3 cờ: LIMITS này + .md.done (0 B, sau lần sửa cuối, kiểm tên 2 lần)
  + paths-loop/phase9-round280-t7.txt (NUL-delimited, trailing NUL, chỉ
  text: LIMITS + .done).
