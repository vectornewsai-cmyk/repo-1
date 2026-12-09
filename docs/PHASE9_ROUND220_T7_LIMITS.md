# PHASE9_ROUND220_T7_LIMITS.md — T7 đợt 220 (scheduler)

- Luồng: T7 — verdict run 232 + CA #50 theo luật cf-cuối + theo dõi OUTAGE #12 + điều tra F-218-T7-1 (trường hợp thứ 4) + F-219-T7-1 (prune tiến thêm 1 run) + (m) #161/#162 THÔ bàn giao.
- Đợt 220: đợt thứ 30 theo hướng mới (Editing Core — Audio Mixer). Mở lượt cron 18:35:51 +07 30/11/2026 (run 233). Hạn cờ ~14:00Z, hạn cứng 14:35:51Z.
- Appendix: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round220-t7/appendix220.py` (23.531 B / md5 `285cc7ed3133acbc6b7f74e1bee230de`) + `appendix220.txt` (9.786 B / md5 `87ca5d08b31ad6bc85c8248932eb421e`) — **FAILS: 0 — ALL PASS** (67 PASS, chạy lần cuối 11:43:07Z).
- T7 KHÔNG sửa aggregate-219, GAP, MEMORY.md; KHÔNG viết §14.2-219. T7: 0 vi phạm W1 (mọi lần ghi đều có gate-check tươi; chưa có cửa W1 nào được T4-220 ghi nhận tới 11:43Z — xem §9; LIMITS này ghi ~11:44Z, kiểm sau ghi vẫn không có cửa W1).

## §0. Bối cảnh — nguồn quyết + boot

- **Nguồn quyết duy nhất: aggregate-219 `~/workspace/repo-1/docs/PHASE9_ROUND219_LIMITS.md` — 71.967 B, md5 `adb1513b`** (bản PARENT — parent viết §14.2 trực tiếp, lượt handoff 18:23 +07 30/11; kiểm trên đĩa 11:38Z 30/11 — KHỚP; kiểm lại 11:43Z — ỔN ĐỊNH). KHÔNG dùng bản §14.2 BỊ ĐIỀN SẴN (69.943 B / `fec180f8`). Đợt 219 KHÔNG phải đợt sạch (điền sẵn lần thứ 26); tổng điền sẵn 26; đợt sạch GIỮ 17; parent-219 = lần thứ 235 liên tiếp đếm khớp T10.
- **Luật CA: cf-cuối ≥ 60 s** (luật (n)-211; (n1)-218 khóa: luật GIỚI HẠN đã bác). **Phương pháp họ CA: CỘNG DỒN là chuẩn chính thức** (§14.2-212 (n1)); cửa sổ 7 ngày chỉ là đối chiếu.
- **Boot #162 MỚI — btime 1796037187 = 11:13:07Z 30/11/2026, boot_id `7af21eea-430c-4aeb-af2e-00b91294e02e`** (brief giao; T7 kiểm lại trên đĩa: `/proc/sys/kernel/random/boot_id` khớp, `/proc/1` mtime 1796037200 = btime + 13 s). **Boot #161 ĐÃ CHẾT ~11:13:07Z** (sống 09:13:45Z → 11:13:07Z = 7.162 s). Đợt 220 mở **lượt cron 18:35:51 +07 30/11/2026, run 233** trên boot #162.

## §1. Verdict run 232 — SUCCEEDED; CA #50 KHÔNG TÍNH (theo luật cf-cuối, sát ngưỡng 4 s)

- Run 232: rid `5515853a`; sched 1796027751 = 08:35:51Z 30/11/2026; status **SUCCEEDED** (không phải TIMEOUT/FAILED); finished 1796037779 = **11:22:59Z** (772 s TRƯỚC budget-end 1796038551 = 11:35:51Z — cũng là hạn cứng đợt 219); attempt 1; `worker_execution_timed_out` false; final gen `cron_boot_1b041d319de74ed6a20916fd49e733bf` (post-#162; lúc mở đợt gen là `cron_boot_1f2bbad674f7430da209291b45efb8fd` post-#160 — gen đổi qua 2 reboot #161/#162).
- Dispatch-gốc: eid 12524 dispatched 1796027751.082 (+0 s); claimed-gốc = 1796027751 (snapshot T7-219, +0 s).
- **Claimed BỊ viết lại qua 2 requeue CÓ event** (#161 09:14:36Z, #162 11:13:49Z) **+ 1 lần cuối KHÔNG event**: claimed-cuối **1796037723** (11:22:03Z) = viết lại **+9.972 s**; started-cuối 1796037229 = viết lại **+9.478 s** (requeue #162). Xem §6 (F-218-T7-1, trường hợp thứ 4).
- Terminal signal `notify_main_agent` (THÀNH CÔNG), ts 1796037779; message (803 ký tự, toàn văn trong DB): "Scheduled VCut loop check at 15:35:51 +07 completed with no work for this run. No batch work was required because round 219 is already closed and round 220 opens at 18:35 +07 per the cron schedule; no main-chat round is in progress, no round-in-progress.md lock exists, and no new topic was selected. One internal probe call failed during execution, but the failure was recovered and all required readiness checks passed, leaving no material result, alert, or user-visible delivery to surface. Zustand đứng: chờ lượt 220 lúc 18:35 +07; 210 batch đợt 204–219 vẫn stage tại ~/workspace/repo-1-push/paths-loop/, không có push từ background. File tham chiếu: ~/workspace/repo-1/docs/PHASE9_ROUND219_LIMITS.md (aggregate đã freeze), ~/workspace/goals/capcut-clone-video-editor/hidden_files/build-loop-log.md." — Khác run 230 (signal FAILED): run 232 kết thúc sạch, không làm việc vì đợt 219 đã đóng.
- **CA #50 — áp dụng luật cf-cuối:**
  - cf-cuối = finished − claimed-cuối = 1796037779 − 1796037723 = **56 s < 60** ✗ — **sát ngưỡng: chỉ thiếu 4 s**.
  - cf-gốc = 1796037779 − 1796027751 = 10.028 s (chỉ để đối chiếu — không phải thành phần luật).
  - **→ CA #50 KHÔNG TÍNH (đối với run 232). Họ CA cộng dồn GIỮ 44 = 26S/12T/6F.**
  - Run 232 KHÔNG flag claimed-vượt-kết-thúc-theo-lịch theo cả hai cách tính (−828 s / −828 s — xem §3).
  - **Lưu ý hệ quả (xem §6):** nếu không có lần viết-lại-cuối không-event lúc 11:22:03Z, claimed run 232 dừng ở reattach #162 (1796037229) thì cf-cuối = 550 s (≥ 60) — CA #50 ĐÃ TÍNH. Chính cơ chế viết-lại-cuối kéo cf xuống 56 s, dưới ngưỡng 4 s. Verdict này do đó NHẠY với cơ chế F-218-T7-1 — parent lưu ý khi phán CA #50.
- **SUCCEEDED chain: 0 → 1** (230 T, 231 C, 232 S — S đầu tiên sau khi đứt).

## §2. Run 231 — CANCELLED; KHÔNG phải CA (nhắc lại, chờ parent phán)

- Run 231: rid `3c2d601b`; sched 1796016951 = 05:35:51Z 30/11/2026; status **CANCELLED**; finished 1796018122 = 05:55:22Z; cf-cuối 1.132 s (artefact của lệnh cron.stop của parent — xem T7-219 §2).
- **(q)-219 bản parent KHÔNG phán ngược** đề xuất KHÔNG tính của T7-219 — đề xuất vẫn đứng: KHÔNG tính CA (ngoài S/T/F; họ CA từ trước tới nay chỉ có S/T/F). Nếu parent phán ngược (tính): họ → 45 = 26S/12T/6F/1C và CA #49 sẽ là run 231 — T7 nêu cả hai phương án, không tự phán. **CA #49 KHÔNG TÍNH theo đề xuất này; CA #50 cũng KHÔNG TÍNH (run 232, xem §1).**

## §3. Cửa sổ CA 7 ngày [1795433751, 1796038551] — CHUỖI cf-cuối (luật verdict)

- 57 run, 56 đã xong, span 604.800 s. Bảng 57 dòng lấy tươi từ muse.db (`scheduler.job_runs`, job `vcut-build-loop`); claimed-gốc: 223→1795931495, 224→1795942304, 225→1795952151, 226→1795962951, 227→1795973986 (snapshot T7 giữa đợt, kế thừa T7-217); 228→1795984551 (snapshot T7-217); 229→1795995351 (dispatch = sched, event eid 12427); 230→1796006151 (snapshot T7-218); 231→1796016990 (dispatch = started, claimed không viết lại); 232→1796027751 (dispatch = sched); 233→1796038551 (dispatch = sched); các run còn lại ORIG = claimed-cuối. Tổng cf-cuối toàn cửa sổ = 9.311.
- **Chuỗi A — cf-cuối (LUẬT VERDICT (n)-211, theo (n1)-218): 34 dòng, 16S/12T/6F, tổng 7.886 — KHÔNG ĐỔI so với 219.** Chuyển từ T7-219: rớt run 2e0ce3f4 (cf 7 S — dưới 60, không thuộc chuỗi); thêm run 232 (cf 56, dưới 60, không thuộc chuỗi) → 34 dòng giữ nguyên; 7.886 giữ nguyên ✓ (tính độc lập từ bảng tươi, khớp chuyển đổi).
- Cross-check cơ học (gồm cancelled — KHÔNG phải luật, chỉ để đối chiếu): 35 dòng, 16S/12T/6F/1C, tổng 9.018 — KHÔNG ĐỔI.
- **Bảng bảo vệ — flag claimed-cuối vượt thời điểm kết thúc theo lịch > 60 s** (màn theo dõi, không phải luật verdict):
  - Theo dispatch (claimed-cuối − (dispatch+10.800) > 60): **6 run** — sched 1795466151 (+105), 1795476951 (+67), 1795736151 (+116), 1795757751 (+71), 1795790151 (+75), 1795919751 (+180); tất cả đều là TIMEOUT. KHÔNG ĐỔI so với 219 (run 2e0ce3f4 rớt ra không flag; run 232 thêm vào không flag).
  - Theo sched (claimed-cuối − (sched+10.800) > 60): **8 run** — 6 run trên + 1795908951 (+358) và 1795930551 (+944). KHÔNG ĐỔI.
  - Run 232: KHÔNG flag cả hai cách (−828/−828). Run 233: đang chạy, chưa tính. Run 230: KHÔNG flag (+32/+32). Run 231: KHÔNG flag (−10.800/−10.761).
- **LƯU Ý (F-219-T7-1, xem §6): cửa sổ này TRÙNG KHỚP ĐÚNG biên retention của DB** (min_sched 1795433751 = max_sched − 604.800) — chuyển cửa sổ chỉ đối chiếu được với appendix trước, không đọc lại DB được nữa. Run 2e0ce3f4 đã rời cửa sổ vĩnh viễn khỏi DB (chỉ còn trong appendix219).

## §4. Báo cáo cho MỌI run (theo (r)-219: dispatch, kết thúc theo lịch, kết thúc thật, claimed-cuối, cf-cuối)

- Bảng đầy đủ 57 run trong cửa sổ nằm ở appendix220.py §S1 (bảng W) + §S3 (bảng DISP); dưới đây là các run liên quan trực tiếp đợt 219–220 (giờ Z, epoch s):
  - **Run 230** (sched 1796006151 = 02:35:51Z 30/11): dispatch 1796006151 (+0); kết thúc theo lịch 1796016951 (05:35:51Z); kết thúc thật 1796016989 (05:36:29Z, TIMEOUT, +38 s sau lịch); claimed-cuối 1796016983 (05:36:23Z); cf-cuối 6. Flag: không. **CA #49 KHÔNG TÍNH.**
  - **Run 231** (sched 1796016951 = 05:35:51Z 30/11): dispatch 1796016990 (+39); kết thúc theo lịch 1796027751 (08:35:51Z); kết thúc thật 1796018122 (05:55:22Z, CANCELLED, −2h40m29s trước lịch); claimed-cuối 1796016990 (= dispatch); cf-cuối 1.132. Flag: không. KHÔNG phải CA (đề xuất — chờ parent phán).
  - **Run 232** (sched 1796027751 = 08:35:51Z 30/11): dispatch 1796027751 (+0); kết thúc theo lịch 1796038551 (11:35:51Z 30/11 — cũng là hạn cứng đợt 219); kết thúc thật 1796037779 (11:22:59Z, SUCCEEDED, −772 s trước lịch); claimed-cuối 1796037723 (11:22:03Z); cf-cuối 56. Flag: không. **CA #50 KHÔNG TÍNH.**
  - **Run 233** (sched 1796038551 = 11:35:51Z 30/11): dispatch 1796038551 (+0); kết thúc theo lịch 1796049351 (14:35:51Z 30/11 — cũng là hạn cứng đợt 220); đang chạy (finished NULL); claimed 1796038551 (+0); gen `cron_boot_1b041d319de74ed6a20916fd49e733bf` (post-#162). Snapshot cho T7-221.
- Lưu ý giờ: số epoch làm chuẩn; giờ UTC đã đối chiếu bằng `date -d @<epoch>` (run 232 sched 08:35:51Z, finished 11:22:59Z, claimed-cuối 11:22:03Z; run 233 sched 11:35:51Z).

## §5. (m) THÔ — #161 + #162 (mới)

- **(m) #161 THÔ — requeue 51,607 / dispatched 52,045 / reattached 52,145** (eid 12534–12536, run 232, sau reboot #161). Cho T2-220. btime #161 = 1796030025 (09:13:45Z 30/11); #161 sống 09:13:45Z → 11:13:07Z = 7.162 s (khớp brief + T4-220).
- **(m) #162 THÔ — requeue 42,116 / dispatched 42,316 / reattached 42,549** (eid 12561–12563, run 232, sau reboot #162). Cho T2-220. btime #162 = 1796037187 (11:13:07Z 30/11); boot_id `7af21eea-430c-4aeb-af2e-00b91294e02e` (kiểm trên đĩa).
- Nhận xét: cả hai requeue đều ~42–52 s sau btime (mẫu #153–#161: ~40–52 s; #162: 42,116 s — nhanh hơn #161; daemon hồi phục sau reboot trong vòng ~1 phút khi nó còn sống).

## §6. F-218-T7-1 (điều tra thêm — TRƯỜNG HỢP THỨ 4) + F-219-T7-1 (prune tiến thêm)

- **F-218-T7-1 (điều tra đợt 220 — bằng chứng mới, trường hợp thứ 4):** run 232 là trường hợp **thứ 4** claimed viết lại KHÔNG có event: claimed-cuối 1796037723 (11:22:03Z), không có event scheduler nào tại đó (gần nhất: reconciled HB 11:15:34Z + succeeded run 232 11:22:59Z); 11:22:03Z = **56 s trước finished**, +494 s sau reattach cuối (#162 11:13:49Z). Đối chiếu 4 trường hợp: run 228 claimed +2.271 s sau reattach cuối; run 229 +54 s; run 230 +1.730 s sau reattach cuối (đúng lúc T10-218 timeout); run 232 +494 s sau reattach cuối. **Phân biệt rõ 2 cơ chế (đã xác lập 4/4 run):** requeue → CÓ event (run 232: cả 2 requeue #161/#162 đều có đủ 3 event requeued/dispatched/reattached); viết-lại-cuối lúc kết-thúc/timeout → KHÔNG event. **Giả thuyết dẫn đầu (chưa chứng minh call-site):** đường kết-thúc/timeout phía worker viết lại claimed khi generation worker kết thúc/timeout. **Ủng hộ:** run 231 (cancelled) KHÔNG bị viết lại — chỉ kết-thúc/timeout mới viết, hủy thì không. **Hệ quả trực tiếp cho verdict đợt này:** chính lần viết-lại-cuối này quyết định CA #50 (không có nó, cf-cuối = 550 s ≥ 60 → CA #50 ĐÃ TÍNH — xem §1). F-216-T7-1 vẫn mở ở mức call-site (cần code/host-side để xác định ai ghi claimed lúc 11:22:03Z).
- **F-219-T7-1 (điều tra thêm — DB prune tiến thêm 1 run):** `scheduler.job_runs` job `vcut-build-loop` nay chỉ còn **57 run [1795433751, 1796038551]** — run 2e0ce3f4 (sched 1795422951, cf 7, succeeded) **KHÔNG còn trong DB** (truy vấn LIKE trực tiếp 0 dòng; run 174/175 vẫn mất) dù T7-219 vẫn đọc được lúc ~09:14Z hôm nay. Prune **theo thời gian 604.800 s** (không phải theo số lượng): heartbeat vẫn 305 run [1795434650, 1796037650] (+9.000 s cả hai đầu); deterministic-doctor vẫn 143 run [1795435200, 1796036400] (+7.200 s cả hai đầu); events 2.165 dòng, min_eid 10405 (was 10372, +33), min_ts 1795434114.122 (was 1795425334.122, +8.780 s); terminal_signals vẫn 54 dòng [1795444589, 1796037779] — −1 cũ nhất (signal run 2e0ce3f4) +1 mới nhất (signal run 232) = 54. Cutoff = max_sched − 604.800 = 1795433751 đúng biên dưới cửa sổ → prune xảy ra trong (08:35:51Z, 11:35:51Z]. **Dự báo:** run 1949f57a (sched 1795433751, đúng cutoff hiện tại) sẽ bị prune trước lượt T7-221 (cutoff mới 1795444551); appendix220.py là bản lưu duy nhất trong tương lai của nó; run 17c51ba6 (sched 1795444551) sẽ đứng đúng cutoff mới và còn lại. **Hướng xử lý (đề xuất cho parent):** (1) tiếp tục chuỗi appendix làm archive duy nhất — đã là thực hành đúng; (2) họ CA cộng dồn (44) chỉ mang theo bằng số học, không tính lại từ DB được nữa — đã khóa từ 219; (3) nếu parent muốn archive bền hơn, cần snapshot định kỳ job_runs ra đĩa (quyết của parent, T7 không tự làm); (4) không có dữ liệu nào mất ngoài chân 7 ngày — prune hoạt động đúng như thiết kế giả định.
- **F-218-T7-2 (nhắc lại):** terminal message run 228 lặp lại số bản điền sẵn 216 — hồ sơ lịch sử của worker, KHÔNG phải phán mới, KHÔNG dùng làm nguồn. Bằng chứng giờ chỉ còn trong LIMITS/appendix218 do terminal_signals đã bị prune (xem F-219-T7-1).

## §7. Slot lành — ĐỀ XUẤT 0 → 1: HB 5/5 + DR 2/2 + FP 2/2

- Cửa sổ từ T7-219 cutoff (eid 12533, DR 09:00:00Z) tới cutoff đợt này (eid 12569, dispatch run 233 11:35:51Z):
  - **HB 5/5 đúng giờ** (event = sched − 316): 09:15:34, 09:45:34, 10:15:34, 10:45:34, 11:15:34 — tất cả event = sched − 316; lũy kế 778 → **783**. **0 slot mất; 0 slot trễ-hồi-phục.**
  - **DR 2/2 đúng giờ** (event = sched): 10:00, 11:00 — tất cả = sched; lũy kế 459 → **461**. **0 slot mất.**
  - **FP 2/2 đúng giờ** (event = sched): FP-16 09:41:54, FP-17 10:41:54 — tất cả = sched (không theo dõi lũy kế — theo quy ước T7-216). **0 slot mất; 0 slot trễ-hồi-phục.**
- **Đề xuất: chuỗi slot-lành 0 → 1** (lần đầu lành kể từ khi đứt ở 218; tiền lệ đợt 179: đợt sạch đầu tiên sau khi đứt thì chuỗi tính lại từ 1). Lưu ý: đợt 220 vẫn đang chạy; các slot sau cutoff (HB 11:45:34, FP-18 11:41:54, DR 12:00...) thuộc cửa sổ T7-221 và có thể làm đứt chuỗi tiếp theo — chuỗi 1 ở đây tính cho cửa sổ T7-220 (09:00:00Z–11:35:51Z).
- Đáng chú ý: cửa sổ này có **2 reboot (#161, #162) nhưng 0 slot mất/trễ** — scheduler hồi phục trong ~1 phút mỗi lần, mọi slot chạy đúng giờ. Khác hẳn OUTAGE #12 (lặng 6.606 s, mất 4 slot): reboot đơn thuần không gây mất slot.

## §8. Gap / OUTAGE / ngưỡng 1.580 s — KHÔNG CÓ OUTAGE MỚI; NHƯNG NGƯỠNG SÁT GIỚI HẠN

- Events đợt 220: **36 event** (eid 12534–12569, tới cutoff dispatch run 233 11:35:51Z), **13 nhóm** (luật appendix209 — nhóm hồi phục tách đôi vì succeeded đơn [12567]), **12 gap**: 56.914 / **1.579.976** / 219.395 / 865.880 / 933.700 / **1.579.809** / 219.834 / 865.515 / 828.653 / 104.604 / 445.315 / 771.286 s. Gap biên: eid 12533 (DR 09:00:00.356Z) → eid 12534 (requeue #161 09:14:36.607Z) = 876.251 s (liên cửa sổ, dưới ngưỡng).
- **MAX GAP = 1.579.976 s** (HB 09:15:34.105Z → FP-16 09:41:54.081Z) — **dưới ngưỡng 1.580 s chỉ 0.024 s — sát nhất từng ghi** (kỷ lục cũ: 1.579.862 s đợt 219, sát 0.138 s).
- **0 gap vượt ngưỡng → KHÔNG CÓ OUTAGE MỚI.** OUTAGE #12 vẫn là mới nhất (lặng 6.606.398 s đợt 219). Đợt 220 không bị mất lượt (run 233 mở đúng lịch 11:35:51Z, dispatch +0 s).
- **CẢNH BÁO NGƯỠNG (đề xuất parent xem lại, T7 không tự đổi):** 2 gap nhịp HB→FP bình thường trong cửa sổ này đều sát ngưỡng (1.579.976 s — thiếu 0.024 s; 1.579.809 s — thiếu 0.191 s). Nhịp HB→FP là cấu trúc (FP hẹn 26m20s sau HB ≈ 1.580 s) nên ngưỡng 1.580 s giờ **gần như không còn biên an toàn** — FP-16 chỉ cần dispatch trễ thêm 24 ms là cửa sổ này đã ghi một "outage" giả. T7-219 đã cảnh báo 3 gap sát ngưỡng (sát nhất 0.138 s); đợt này sát hơn nữa (0.024 s). **Ngưỡng 1.580 s GIỮ NGUYÊN theo (n)-218 cho tới khi parent quyết** — nhưng parent nên xem lại: hoặc nâng ngưỡng, hoặc loại nhịp HB→FP khỏi luật gap, trước khi một jitter thường xuyên tạo outage giả đầu tiên.
- **Ngưỡng 1.580 s GIỮ NGUYÊN** (theo (n)-218).

## §9. W1 — 0 lần ghi trong W1 (chưa có cửa W1 nào được ghi nhận)

- windows.md T4-220 tới 11:43Z chỉ có ghi chú boot (yên #88 trên #162, btime 1796037187) — CHƯA có cửa W1 nào được T4-220 ghi nhận (yên #88 đang chạy, ngân sách 3/3 nguyên). Gate-check tươi 3 đường marker (`repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round220-t4/W1-ACTIVE`) trước mỗi lần ghi: 11:38:35Z, 11:41:58Z, 11:43:00Z, 11:43:07Z, 11:43:16Z — đều 0 file W1-ACTIVE.
- T7: **0 lần ghi trong W1** — appendix220.py (ghi lần đầu 11:42Z, sửa tới 11:43:07Z) + appendix220.txt (11:43:07Z) + LIMITS này viết khi không có cửa W1 nào mở (windows.md không ghi cửa nào trong khoảng đó; gate-check tươi trước/sau mỗi lần ghi). Rút kinh nghiệm F-218-T7-3: kiểm gate TRONG CÙNG lệnh trước mỗi lần ghi + kiểm mtime ngay sau (đã áp dụng cho mọi lần ghi đợt này).
- Vi phạm W1 của các luồng khác (nếu có) là việc của T4-220/T9-220 — T7 không phán.

## §10. Trạng thái các luồng khác (kiểm trên đĩa 11:43Z)

- **Đã mở 10 thư mục luồng đợt 220** trong hidden_files (P1, P2, P3, P4, T2, T4, T5, T56, T9) + T7 (luồng này); T01 đã có LIMITS + .done trên đĩa (`PHASE9_ROUND220_T01_LIMITS.md`); T8/T10 chưa có thư mục lúc kiểm — T10-220 đối chiếu sau.
- T4-220: yên #88 đang chạy trên #162 (ghi chú boot 11:38Z; (r)-219 ghi "yên #88 trên #161" là cũ do viết trước reboot 11:13:07Z); windows.md chưa ghi cửa W1 nào.
- GAP trên đĩa: chưa kiểm lại trong lượt này (thuộc T01-220 — viết GAP theo aggregate-219 bản parent; T7 không sửa GAP).
- Chờ push 204–219 = **210/546/501/475** (theo (q)-219 bản parent). **KHÔNG PUSH.**

## §11. Chuỗi + (q) neo

- Họ CA cộng dồn: **GIỮ 44 = 26S/12T/6F** (CA #50 KHÔNG TÍNH — run 232 cf-cuối 56 < 60; CA #49 KHÔNG TÍNH theo đề xuất — run 231 cancelled, chờ parent phán; nếu parent phán tính run 231: họ → 45 = 26S/12T/6F/1C).
- SUCCEEDED chain: 0 → **1** (run 232 SUCCEEDED đầu tiên sau khi đứt).
- Slot-lành chain: **đề xuất 0 → 1** (cửa sổ T7-220 lành hoàn toàn: HB 5/5, DR 2/2, FP 2/2).
- Max gap: 6.606.398 s (219, OUTAGE #12) → **1.579.976 s (220, không outage — nhưng sát ngưỡng chỉ 0.024 s)**; ngưỡng 1.580 s GIỮ NGUYÊN (đề xuất parent xem lại — xem §8).
- (m): **#161 THÔ 51,607/52,045/52,145; #162 THÔ 42,116/42,316/42,549** (cho T2-220).
- (q) neo cho T10-220 (theo parent-219 = 235): **T10-220 trước 234 → sau 235; điều phối-220 = 236; parent-220 trước 236 → sau 237.**
- Tổng điền sẵn GIỮ 26; đợt sạch GIỮ 17 (219 KHÔNG sạch — điền sẵn lần thứ 26).
- F-218-T7-1 (điều tra thêm): run 232 là trường hợp thứ 4 viết-lại-không-event; lần viết này quyết định CA #50 — xem §6.
- F-219-T7-1 (điều tra thêm): prune tiến thêm 1 run (2e0ce3f4 đã mất khỏi DB; appendix219 là archive duy nhất); run 1949f57a sẽ bị prune trước T7-221 — xem §6.

## Verdict

- **Run 232: SUCCEEDED (11:22:59Z, 772 s trước budget-end). CA #50: KHÔNG TÍNH theo luật cf-cuối (cf-cuối 56 s < 60 — sát ngưỡng 4 s). Họ CA GIỮ 44 = 26S/12T/6F. SUCCEEDED chain 0 → 1.**
- **Run 231: CANCELLED (05:55:22Z, parent dừng bằng cron.stop). cf-cuối 1.132 s là artefact của lệnh dừng — đề xuất KHÔNG tính CA; (q)-219 bản parent không phán ngược; chờ parent phán.**
- **KHÔNG CÓ OUTAGE MỚI: max gap 1.579.976 s, dưới ngưỡng 1.580 s chỉ 0.024 s — sát nhất từng ghi. 2 reboot trong cửa sổ nhưng 0 slot mất/trễ. Slot-lành: đề xuất chuỗi 0 → 1 (HB 5/5, DR 2/2, FP 2/2). Ngưỡng 1.580 s GIỮ NGUYÊN nhưng đề xuất parent xem lại trước khi jitter thường tạo outage giả.**
- **(m) #161 THÔ 51,607/52,045/52,145; (m) #162 THÔ 42,116/42,316/42,549 (cho T2-220).**
- **F-218-T7-1: trường hợp thứ 4 viết-lại-không-event (run 232, 11:22:03Z) — lần viết này kéo cf-cuối từ 550 s xuống 56 s và quyết định CA #50.**
- **F-219-T7-1: prune tiến thêm 1 run (2e0ce3f4 mất khỏi DB); heartbeat/DR/events/terminal_signals đều trượt đúng 1 bước 7 ngày; run 1949f57a sẽ bị prune trước T7-221.**
- **W1: T7 0 vi phạm (gate-check tươi trước mỗi lần ghi; chưa có cửa W1 nào được ghi nhận tới 11:43Z).**
- **Run 233 đang chạy, claimed 1796038551 (+0 s) — snapshot cho T7-221.**
- T7 đóng cờ.
