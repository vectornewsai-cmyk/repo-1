# PHASE9_ROUND218_T7_LIMITS.md — T7 đợt 218 (scheduler)

- Luồng: T7 — verdict run 228 + run 229 + CA #48 theo luật cf-cuối + báo cáo cho MỌI run (dispatch, thời điểm kết thúc theo lịch, thời điểm kết thúc thật, claimed-cuối, cf-cuối) + slot/gap/OUTAGE + (m) #154/#156/#157 THÔ bàn giao.
- Đợt 218: đợt thứ 28 theo hướng mới (Editing Core — Audio Mixer). Mở lượt cron 09:35:51 +07 30/11/2026 (run 230). Hạn cờ ~05:00Z, hạn cứng 05:35:51Z.
- Appendix: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round218-t7/appendix218.py` (22.657 B / md5 `e68e2315732f2592a78b3d3712498c6f`) + `appendix218.txt` (8.665 B / md5 `41ff2aae862c6c38c55b467d22c101de`) — **FAILS: 0 — ALL PASS** (66 PASS, chạy lần cuối 03:00:50Z, sau khi W1a đóng).
- T7 KHÔNG sửa aggregate-216/217, GAP, MEMORY.md; KHÔNG viết §14.2-217. T7: 1 VI PHẠM NHẸ tự báo (F-218-T7-3 — LIMITS bản đầu ghi 03:03:13Z, trong W1b; xem §9); các lần ghi khác đều ngoài cửa W1 (gate-check tươi trước mỗi lần ghi).

## §0. Bối cảnh — nguồn quyết + thay đổi boot

- **Nguồn quyết duy nhất: aggregate-217 `~/workspace/repo-1/docs/PHASE9_ROUND217_LIMITS.md` — 91.085 B, md5 `5110d282`** (bản PARENT — parent viết §14.2 trực tiếp lượt handoff 06:35 +07 30/11/2026, run 229; kiểm trên đĩa 02:44Z 30/11 — KHỚP). KHÔNG dùng bản T10 (70.152 B / `b0f27547`, §14.2 trống). Đợt 217 SẠCH thứ 17; tổng điền sẵn GIỮ 25; parent-217 = lần thứ 227 liên tiếp đếm khớp T10.
- **Luật CA: cf-cuối ≥ 60 s** (luật (n)-211; (n1)-217 khóa: câu hỏi "chạy đủ budget" là MOOT đối với phân loại CA). Luật GIỚI HẠN đã bị parent bác ở (n1)-216 bản parent — KHÔNG dùng làm luật verdict. KHÔNG hồi tố: #43/#44 giữ KHÔNG TÍNH; #45/#46/#47 giữ TÍNH.
- **Boot #157 MỚI — btime 02:32:29Z 30/11 (1796005949), boot_id `416632e8-6103-4a26-bf27-526dc32bf33e`; boot #156 ĐÃ CHẾT ~02:32:29Z** (sống 14.218 s = 3h56m58s). Đợt này mở **lượt cron 09:35 +07 30/11, run 230** — (r)-217 ghi "run 229, trên #156" là SAI (viết trước reboot). Nếu file nào khẳng định khác — đó là hồ sơ sai/trước reboot; nguồn quyết của đợt này là aggregate-217 bản parent + trạng thái đĩa lúc mở đợt ghi trong brief. T7 chỉ ghi cờ, không tự phán tác giả.
- **Đính chính btime #156 (T7 tự sửa trong lượt):** btime #156 = **1795991731** (22:35:31Z 29/11) — KHÔNG phải 1795990531 (22:15:31Z, giờ event heartbeat). Số 1795990531 xuất hiện trong tính toán nháp ban đầu của T7 và đã được sửa trước khi đóng cờ; mọi số (m) #156 dưới đây dùng btime đúng 1795991731 (đối chiếu: #156 sống 14.218 s, khớp T4-218 windows.md).

## §1. Verdict run 228 — SUCCEEDED; CA #48 TÍNH (theo luật cf-cuối)

- Run 228: rid `dbef6edf-517b-4890-9076-516672520b7c`; sched 1795984551 = 20:35:51Z 29/11/2026; status **SUCCEEDED** (không phải TIMEOUT/FAILED); finished 1795994264 = **23:17:44Z**; attempt 1; `worker_execution_timed_out` false; final gen `cron_boot_e75c3d3dd3…` (post-#156).
- **Finished 1.087 s TRƯỚC budget-end** (sched+10.800 = 1795995351 = 23:35:51Z). Lifetime từ sched: 9.713 s; từ dispatch: 9.713 s (dispatch-gốc = sched, +0 s).
- Dispatch-gốc: eid 12385 dispatched 1795984551 (+0 s); claimed-gốc = 1795984551 (snapshot T7-217, +0 s).
- **Claimed BỊ viết lại sau requeue #156** (eid 12410–12412 lúc 22:36:17Z): claimed-cuối **1795994048** (23:14:08Z) = viết lại **+9.497 s**; started-cuối 1795991777 = viết lại **+7.226 s**. Requeue sau btime #156 chỉ **46,054 s** (eid 12410, 22:36:17Z; dispatched eid 12411 + reattached eid 12412 cùng giây).
- **Điểm mới (F-218-T7-1, xem §6): claimed-cuối 23:14:08Z = 2.271 s SAU sự kiện reattach cuối (22:36:17Z) — KHÔNG có event scheduler nào tại 23:14:08Z.** Claimed đã bị viết lại lần nữa sau reattach mà không phát event.
- Terminal signal `notify_main_agent`, ts 1795994264; message: "Run 228 (cron 03:35 +07 30/11) completed..." — NHƯNG nội dung message lặp lại số của bản điền sẵn 216 (aggregate 79.635 B / `0f37a21d`; "pre-fill total stays 24, clean rounds 16→17") — TRÁI với (q)-217 bản parent (93.286 B / `0f2bec64`; 24 → 25; GIỮ 16). Message là ghi nhận của worker (viết theo bản điền sẵn lúc chạy), KHÔNG phải phán quyết mới — xem F-218-T7-2 (§6). T7 chỉ ghi cờ.
- **CA #48 — áp dụng luật cf-cuối:**
  - cf-cuối = finished − claimed-cuối = 1795994264 − 1795994048 = **216 s ≥ 60** ✓.
  - cf-gốc = 1795994264 − 1795984551 = 9.713 s (chỉ để đối chiếu — không phải thành phần luật).
  - **→ CA #48 TÍNH. Họ CA 43 → 44 = 26S/12T/6F** (run 228 là SUCCEEDED).
  - Run 228 KHÔNG flag claimed-vượt-kết-thúc-theo-lịch theo cả hai cách tính (−1.303 s dispatch-based; −1.303 s sched-based — xem §3).
- **Lưu ý thời gian (ghi nhận, không ảnh hưởng verdict):** run 228 SUCCEEDED lúc 23:17:44Z, nhưng T10-217 (do parent spawn trực tiếp lượt handoff run 228 lúc ~23:26Z) chỉ đóng sổ lúc ~23:49Z — tức aggregate-217 chỉ tồn tại SAU khi run 228 đã kết thúc ~31 phút. Run 228 kết thúc khi T10 còn đang chạy; việc đóng đợt 217 hoàn tất ngoài cửa sổ thực thi của run 228 (trong lượt handoff run 229 của parent). Parent xem xét khi cần.

## §2. Run 229 — SUCCEEDED; KHÔNG phải CA (cf-cuối 10 < 60)

- Run 229: rid `69c6ca43-210d-4e73-8460-76e35c3a3fee`; sched 1795995351 = 23:35:51Z 29/11/2026 (lượt handoff 06:35 +07 30/11 — lượt parent đóng đợt 217); status **SUCCEEDED**; finished 1795995415 = **23:36:55Z** (chỉ 64 s sau sched); attempt 1; gen `cron_boot_e75c3d3dd3…` (post-#156).
- Dispatch +0 s (eid 12427 dispatched = sched; started = claimed-gốc = sched).
- **Claimed BỊ viết lại +54 s** (1795995351 → 1795995405) — **KHÔNG có event requeue/reattach nào cho run 229** (chỉ 2 event: dispatched eid 12427 + succeeded eid 12428). Đây là trường hợp thứ hai của F-218-T7-1 (cùng run 228): claimed viết lại mà không phát event.
- cf-cuối = 1795995415 − 1795995405 = **10 s < 60 → KHÔNG phải CA.** Không có CA #49. Run 229 KHÔNG đổi họ CA.
- Terminal signal `notify_main_agent`, ts 1795995415; message xác nhận: không có đợt main-chat đang chạy; T10-217 đang chạy (spawn bởi parent lượt handoff run 228 lúc ~23:26Z, còn hoạt động <1 phút trước); hạn cứng 23:35:51Z đã qua ~1 phút; 12/12 cờ đã đóng trên đĩa, aggregate-217 chưa được viết; lượt này KHÔNG spawn thêm T10-217 (bài học đợt 178).
- **SUCCEEDED chain: 0 → 2** (run 226 T, 227 F, **228 S, 229 S**). Run 229 là run handoff của parent nhưng vẫn là một scheduler run của cùng job nên vẫn tính vào chuỗi (cùng cách đếm các đợt trước).

## §3. Cửa sổ CA 7 ngày [1795401351, 1796006151] — CHUỖI cf-cuối (luật verdict)

- 57 run, 56 đã xong, span 604.800 s. Bảng 57 dòng lấy tươi từ muse.db (`scheduler.job_runs`, job `vcut-build-loop`); claimed-gốc: 223→1795931495, 224→1795942304, 225→1795952151, 226→1795962951, 227→1795973986 (snapshot T7 giữa đợt, kế thừa T7-217); 228→1795984551 (snapshot T7-217); 229→1795995351 (dispatch = sched, event eid 12427); các run còn lại ORIG = claimed-cuối. Tổng cf-cuối toàn cửa sổ = 8.220.
- **Chuỗi A — cf-cuối (LUẬT VERDICT (n)-211, theo (n1)-217): 35 dòng, 17S/12T/6F, tổng 7.974.** Chuyển từ T7-217: rớt run 172 (cf 13) + run 173 (cf 11) — cả hai dưới 60, không thuộc chuỗi; thêm run 228 (cf 216 S) + run 229 (cf 10, dưới 60, không thuộc chuỗi) → 34 + 1 = 35 dòng; 7.758 + 216 = 7.974 ✓ (tính độc lập từ bảng tươi, khớp chuyển đổi).
- **Bảng bảo vệ — flag claimed-cuối vượt thời điểm kết thúc theo lịch > 60 s** (màn theo dõi, không phải luật verdict):
  - Theo dispatch (claimed-cuối − (dispatch+10.800) > 60): **6 run** — sched 1795466151 (+105), 1795476951 (+67), 1795736151 (+116), 1795757751 (+71), 1795790151 (+75), 1795919751 (+180); tất cả đều là TIMEOUT. KHÔNG ĐỔI so với 217 (run 172/173 rớt ra không flag; run 228/229 thêm vào không flag).
  - Theo sched (claimed-cuối − (sched+10.800) > 60): **8 run** — 6 run trên + 1795908951 (+358) và 1795930551 (#43, +944). KHÔNG ĐỔI.
  - Run 228: KHÔNG flag cả hai cách (−1.303/−1.303). Run 229: KHÔNG flag cả hai cách (−10.746/−10.746). Run 227: KHÔNG flag (−387/−152). Run 226: 0/0. #43: dispatch-based 0, sched-based +944 (artefact do dispatch trễ +944 s). #44: −2.187/−1.234. #45: −137/−137.
  - **Kết luận (giữ nguyên từ 217):** claimed KHÔNG "lên đúng thời điểm kết thúc theo lịch" với mọi run — chỉ #43 (0 s) và #46 (0 s) khớp chính xác theo dispatch; #44 thiếu 2.187 s, #45 thiếu 137 s, #47 thiếu 387 s, #48 thiếu 1.303 s. Xem §6.

## §4. Báo cáo cho MỌI run (theo (r)-217: dispatch, kết thúc theo lịch, kết thúc thật, claimed-cuối, cf-cuối)

- Bảng đầy đủ 57 run trong cửa sổ nằm ở appendix218.py §S1 (bảng W) + §S3 (bảng DISP); dưới đây là các run liên quan trực tiếp đợt 217–218 (giờ Z, epoch s):
  - **Run 226** (sched 1795962951 = 14:35:51Z 29/11): dispatch 1795962951 (+0); kết thúc theo lịch 1795973751 (17:35:51Z); kết thúc thật 1795973985 (17:39:45Z, TIMEOUT, +234 s sau lịch); claimed-cuối 1795973751 (= sched+10.800 chính xác); cf-cuối 234. Flag: không.
  - **Run 227** (sched 1795973751 = 17:35:51Z 29/11): dispatch 1795973986 (+235); kết thúc theo lịch 1795984551 (20:35:51Z); kết thúc thật 1795984533 (20:35:33Z, FAILED, −18 s trước lịch); claimed-cuối 1795984399 (20:33:19Z); cf-cuối 134. Flag: không. CA #47 TÍNH.
  - **Run 228** (sched 1795984551 = 20:35:51Z 29/11): dispatch 1795984551 (+0); kết thúc theo lịch 1795995351 (23:35:51Z 29/11); kết thúc thật 1795994264 (23:17:44Z, SUCCEEDED, −1.087 s trước lịch); claimed-cuối 1795994048 (23:14:08Z); cf-cuối 216. Flag: không. **CA #48 TÍNH.**
  - **Run 229** (sched 1795995351 = 23:35:51Z 29/11): dispatch 1795995351 (+0); kết thúc theo lịch 1796006151 (02:35:51Z 30/11); kết thúc thật 1795995415 (23:36:55Z, SUCCEEDED, −10.736 s trước lịch); claimed-cuối 1795995405 (23:36:45Z); cf-cuối 10. Flag: không. KHÔNG phải CA.
  - **Run 230** (sched 1796006151 = 02:35:51Z 30/11): dispatch 1796006151 (+0); kết thúc theo lịch 1796016951 (05:35:51Z 30/11 — cũng là hạn cứng đợt 218); đang chạy (finished NULL); claimed 1796006151 (+0); gen `cron_boot_c14f840963…` (post-#157). Snapshot cho T7-219.
- Lưu ý giờ: số epoch làm chuẩn; giờ UTC đã đối chiếu bằng `date -d @<epoch>` (run 226 sched 14:35:51Z; run 227 sched 17:35:51Z; run 228 sched 20:35:51Z; run 229 sched 23:35:51Z; run 230 sched 02:35:51Z 30/11). Bản đầu của §4 ghi sai giờ UTC của run 226/227 (lệch +3 giờ) — đã sửa trong lượt này (xem F-218-T7-4); các số epoch và cf-cuối không đổi.

## §5. (m) THÔ — #154 (xác minh lại) + #156 (mới) + #157 (KHÔNG ĐO ĐƯỢC)

- **(m) #154 THÔ — xác minh lại từ DB (eid 12353–12355, run 227): requeue 45,356 / dispatched 45,810 / reattached 45,893 — KHỚP T7-216 §5 / T7-217 §5 từng số.** Cho T2-218 FINAL #154 (envelope trần — #154 chết không được đo drift/phi, tiền lệ #148/#151). btime #154 = 1795977193 (18:33:13Z 29/11).
- **(m) #156 THÔ (mới — eid 12410–12412, run 228): requeue 46,054 / dispatched 46,147 / reattached 46,200.** Cho T2-219 FINAL #156. btime #156 = 1795991731 (22:35:31Z 29/11); requeue chỉ 46,054 s sau btime — nhanh nhất trong các (m) gần đây (#153: 40,651; #154: 45,356; #155: 45,056; #156: 46,054 — cả bốn đều ~40–46 s, cho thấy daemon hồi phục sau reboot trong vòng ~1 phút khi nó còn sống).
- **(m) #157 KHÔNG ĐO ĐƯỢC:** không có event `requeued_after_restart` nào sau btime #157 (1796005949); không có run nào chạy xuyên reboot #157 (run 229 xong 23:36:55Z; run 230 dispatch 02:35:51Z, sau reboot). Chỉ có đúng 1 requeue event từ 22:35:31Z tới nay: eid 12410 (run 228, sau #156). T2-219 ghi nhận: FINAL #157 không có số THÔ từ requeue — cần cách đo khác hoặc ghi KHÔNG ĐO ĐƯỢC (tiền lệ: #154 chết không được đo drift/phi nhưng vẫn có requeue; #157 còn không có requeue).

## §6. Code runtime + 2 cờ mới (F-218-T7-1, F-218-T7-2)

- **F-216-T7-1 (ĐÓNG ở mức cơ chế — (n1)-217; giá trị run 226 vẫn chưa giải thích):** cơ chế viết-lại claimed đã có lời giải ở mức DB + code (claimed là timestamp "(re-)claim" của worker generation, ghi lúc dispatch và ghi lại khi generation mới claim run; đẳng thức cf-gốc − cf-cuối = lượng viết lại là hằng đẳng thức). Giá trị claimed-cuối của run 226 (= sched+10.800 chính xác) VẪN CHƯA ĐƯỢC GIẢI THÍCH (giả thuyết dẫn đầu — đường timeout ghi claimed = budget-end — CHƯA xác nhận; giá trị run 227 chứng minh claimed KHÔNG phải lúc nào cũng là thời điểm kết thúc theo lịch).
- **F-218-T7-1 (MỚI — claimed viết lại KHÔNG có event):** run 228: claimed-cuối 1795994048 (23:14:08Z) nằm 2.271 s SAU event claim cuối cùng (reattach eid 12412, 22:36:17Z); không có event scheduler nào tại 23:14:08Z (các event gần nhất: reconciled 23:00:00Z và 23:15:34Z). Run 229: claimed +54 s (1795995351 → 1795995405) mà KHÔNG có bất kỳ event requeue/reattach nào (chỉ dispatched + succeeded). Kết luận: cơ chế viết-lại claimed ghi DB mà KHÔNG phát event tương ứng — ít nhất 2/2 run mới đều thể hiện điều này (run 227 là ngoại lệ một phần: claimed-cuối 20:33:19Z nằm 27 s sau reattach, vẫn gắn được với chu kỳ requeue #155). Hệ quả: KHÔNG thể tái dựng đầy đủ lịch sử claimed chỉ từ bảng events — phải đọc `job_runs.worker_claimed_at_utc` (cuối) đối chiếu snapshot dispatch (gốc), như T7 đã làm. F-216-T7-1 vẫn mở ở mức call site (cần code/host-side để xác định ai ghi claimed lúc 23:14:08Z và 23:36:45Z).
- **F-218-T7-2 (MỚI — terminal message run 228 lặp lại số bản điền sẵn):** `terminal_signals` run 228 (ts 1795994264, `notify_main_agent`) khẳng định "Round 216 closed by parent: aggregate=79.635 B md5 `0f37a21d`, CHẤP NHẬN CÓ ĐIỀU KIỆN, pre-fill total stays 24, clean rounds 16→17" — TRÁI với (q)-217 bản parent (aggregate-216 bản parent 93.286 B / `0f2bec64`; điền sẵn 24 → 25; đợt sạch GIỮ 16). Message này do worker run 228 viết lúc 23:17:44Z theo bản điền sẵn nó đọc lúc chạy (trước khi parent khôi phục aggregate-216 về bản parent lúc 23:25:56Z trong lượt đóng 217) — là ghi nhận lịch sử của worker, KHÔNG phải phán quyết mới và KHÔNG làm thay đổi nguồn quyết (aggregate-217 bản parent 91.085 B / `5110d282`). T7 chỉ ghi cờ để parent/T10-218 không dùng message này làm nguồn khi đối chiếu. (So sánh: terminal message run 229 ghi đúng tiến trình T10-217 đang chạy + không spawn thêm — khớp thực tế trên đĩa.)
- T7-218 KHÔNG chạy lại strings/objdump (F-216-T7-1 đã đóng ở mức cơ chế; phần call site là việc host-side, giao parent/main agent).

## §7. Slot lành — ĐỨT: HB 6/10 + DR 3/5 + FP 4/5; chuỗi 13 → 0

- Cửa sổ từ T7-217 cutoff (eid 12403, 21:45:34Z) tới cutoff đợt này (eid 12459, 02:45:34Z):
  - **HB 6/10 đúng giờ** (event = sched − 316): 22:15:34, 22:45:34, 23:15:34, 23:45:34, 01:45:34, 02:45:34 — tất cả event = sched − 316; lũy kế 763 → **769**. **2 slot trễ-hồi-phục (KHÔNG tính lành):** 01:15:34 (sched 1796001650, started 01:41:44Z, trễ 1.570 s); 02:15:34 (sched 1796005250, started 02:35:39Z, trễ 1.205 s). **2 slot mất hẳn:** 00:15:34 (sched 1795998050) + 00:45:34 (sched 1795999850) — KHÔNG có run nào trong `job_runs`.
  - **DR 3/5 đúng giờ** (event = sched): 22:00, 23:00, 00:00 — tất cả = sched; lũy kế 451 → **454**. **2 slot mất hẳn:** 01:00 + 02:00 — KHÔNG có run nào trong `job_runs`.
  - **FP 4/5 đúng giờ** (event = sched): FP-05 22:41:54, FP-06 23:41:54, FP-08 01:41:54, FP-09 02:41:54 — tất cả = sched (không theo dõi lũy kế — theo quy ước T7-216). **1 slot trễ-hồi-phục (KHÔNG tính lành):** FP-07 (sched 1795999314 = 00:41:54Z, started 01:41:44Z, trễ 3.590 s).
- **Đề xuất: chuỗi slot-lành 13 → 0 (ĐỨT).** Lần đầu tiên chuỗi đứt kể từ khi lập (đợt 217 đề xuất 12 → 13, parent chấp nhận ở (n)-217). Nguyên nhân đứt là 2 đợt im lặng của scheduler (xem §8), không phải lỗi đo của T7.

## §8. Gap / OUTAGE / ngưỡng 1.580 s — OUTAGE MỚI (2 gap vượt ngưỡng)

- Events đợt 218: **56 event** (eid 12404–12459, tới cutoff 02:45:34Z), **20 nhóm** (luật appendix209), **19 gap**: 933.813 / 1.242.862 / 336.859 / 219.840 / 865.898 / 933.873 / 130.174 / 1.086.751 / 298.403 / 219.878 / 865.719 / **6.104.545** / 0.043 / 8.974 / 219.968 / **3.004.911** / 11.734 / 363.005 / 219.795 s.
- **MAX GAP = 6.104.545 s** (DR 00:00:00.208Z → reconciled hồi phục 01:41:44.753Z) — **vượt ngưỡng 1.580 s tới 4.524.545 s**. Đây là gap lớn nhất từng ghi trong chuỗi (các đợt trước max ~1.579,8 s, luôn dưới ngưỡng đúng ~0,2 s).
- **2 gap vượt ngưỡng → OUTAGE MỚI (lần đầu kể từ OUTAGE scheduler 8,406 s đợt 179):**
  - **Im lặng 1: 00:00:00Z → 01:41:44Z (6.104.545 s).** KHÔNG có reboot trong khoảng này (VM sống — bằng chứng: aggregate-217 được parent viết lúc 00:06:20Z, GIỮA im lặng). Scheduler không tạo run mới trong im lặng: DR 01:00 + HB sched 00:20:50/00:50:50 KHÔNG có run nào; chỉ 2 run được tạo trễ ở lần hồi phục 01:41:45Z (FP-07 sched 00:41:54 + HB sched 01:20:50, reconciled eid 12438 `new_runs=2`), dispatch ngay và trễ 3.590 s / 1.570 s. Nguyên nhân CHƯA XÁC ĐỊNH (host-side hoặc daemon-side — cùng mẫu OUTAGE đợt 179, nguyên nhân chưa xác định).
  - **Im lặng 2: 01:45:34Z → 02:35:39Z (3.004.911 s).** Bắt đầu 47 phút TRƯỚC reboot #157 (02:32:29Z) nên reboot KHÔNG giải thích được im lặng (reboot chỉ giải thích ~190 s cuối: 02:32:29Z → 02:35:39Z). DR 02:00 + FP ~02:11:54 KHÔNG có run nào; chỉ HB sched 02:20:50 được tạo trễ ở lần hồi phục 02:35:39Z (dispatch ngay, trễ 1.205 s). Sau hồi phục, scheduler chạy lại đúng giờ (run 230 dispatch 02:35:51Z +0 s; FP-09 02:41:54 +0 s; HB 02:45:34 +0 s).
- **0 gap vượt ngưỡng NẾU loại 2 im lặng trên; các gap còn lại đều < 1.580 s** (lớn thứ ba: 1.242.862 s — requeue #156, dưới ngưỡng). Gap biên: eid 12403 (21:45:34.861Z) → eid 12404 (22:00:00.068Z) = 865.208 s (liên đợt, dưới ngưỡng).
- **Ngưỡng 1.580 s GIỮ NGUYÊN** (theo (n)-217): ngưỡng là hằng số cấu trúc (nhịp HB→feed-pulse); 2 gap vượt ngưỡng lần này là OUTAGE thật (scheduler im lặng + không tạo run), không phải jitter nhịp — ngưỡng không đổi, chỉ ghi nhận OUTAGE.
- **Hệ quả cho đợt 218:** đợt mở (run 230) bị trễ hồi phục sau im lặng 2 — nhưng run 230 dispatch +0 s so với sched (02:35:51Z), đúng giờ theo lịch; đợt 218 không bị mất lượt (8 lượt/ngày vẫn đủ: run 230 là lượt 09:35 +07). Hai im lặng nằm GIỮA các lượt (00:00–02:35Z), không nuốt lượt vcut nào (run 229 xong 23:36:55Z; run 230 mở 02:35:51Z đúng lịch).

## §9. W1 — 1 cửa, T7 0 lần ghi trong W1

- W1a (attempt1-416632e8): MỞ 02:52:57Z → ĐÓNG NGOÀI 02:56:47Z (windows.md T4-218).
- T7: **0 lần ghi trong W1a** — appendix218.py (03:00:43Z) + appendix218.txt (03:00:50Z) viết SAU khi W1a đóng (02:56:47Z), gate-check tươi 02:57:56Z và 03:00:59Z đều 0 file W1-ACTIVE. Các truy vấn muse.db trong lúc W1a mở (02:52–02:56Z) chỉ đọc, không ghi file.
- **F-218-T7-3 (VI PHẠM NHẸ của chính T7 — tự báo): LIMITS này (bản đầu, 24.014 B) ghi lúc 03:03:13Z — TRONG W1b (mở 03:01:43Z, đóng 03:04:33Z).** Lệnh ghi được phát ngay sau gate-check 03:00:59Z (W1a đã đóng, W1b chưa mở) nhưng file chỉ hạ xuống đĩa lúc 03:03:13Z — sau khi W1b đã mở 90 s. Cùng lớp F-216-T4-6 (T5 ghi LIMITS trong W1c) và F-217-T4-3 (T01 ghi GAP trong W1a): file deliverable trong cửa W1 TÍNH vi phạm. Đề xuất: **VI PHẠM NHẸ** (tự báo; quét mtime thắng khi mâu thuẫn). Các lần sửa §4/§9 sau đó (03:06–03:07Z) viết sau khi W1b đã đóng, gate-check tươi 03:06:32Z — ngoài cửa. T7-219 rút kinh nghiệm: ghi deliverable ngay sau gate-check, không để lệnh ghi treo qua biên mở cửa W1 (kiểm lại W1-ACTIVE ngay trước khi phát lệnh ghi + kiểm mtime ngay sau).
- Vi phạm W1 của các luồng khác (nếu có) là việc của T4-218/T9-218 — T7 không phán.

## §10. Trạng thái các luồng khác (kiểm trên đĩa 03:01Z)

- **Đã mở 12 luồng đợt 218** (theo build-loop-log, spawn 02:37–02:40Z): P1, P2, P3, P4, T01, T2, T4, T5, T56, T8, T9, T7. Lúc T7 kiểm (03:01Z) chưa có LIMITS/.done nào của đợt 218 trên đĩa (các luồng mới mở ~25 phút) — T10-218 đối chiếu sau.
- T4-218: windows.md đã có (W1a đóng 02:56:47Z; yên #86 đo trên #157, không phải #156 như (r)-217; POSTBOOT #157 CÓ cờ 02:46:39Z).
- T9-218: sampler đang chạy trên #157 (ram-sampler.log từ 02:46:34Z); T56-218: POSTBOOT #157 CÓ cờ (`round218-t56/POSTBOOT_PASS`, boot `416632e8-6103-4a26-bf27-526dc32bf33e`).
- GAP trên đĩa: chưa kiểm lại trong lượt này (thuộc T01-218 — SỬA §144 theo aggregate-216 bản parent; T7 không sửa GAP).
- Chờ push 204–217 = **184/474/431/405** (theo (q)-217 bản parent). **KHÔNG PUSH.**

## §11. Chuỗi + (q) neo

- Họ CA: 43 → **44 = 26S/12T/6F** (CA #48 TÍNH, run 228 SUCCEEDED). Run 229 KHÔNG phải CA (cf-cuối 10).
- SUCCEEDED chain: 0 → **2** (228 S, 229 S).
- Slot-lành chain: 13 → **0** (ĐỨT — HB 6/10, DR 3/5, FP 4/5; 2 im lặng scheduler).
- Max gap: 1.579.797 s (217) → **6.104.545 s (218, OUTAGE MỚI — 2 gap vượt ngưỡng 1.580 s)**; ngưỡng 1.580 s GIỮ NGUYÊN.
- (m): #154 THÔ 45,356/45,810/45,893 (xác minh lại, cho T2-218 FINAL #154); **#156 THÔ 46,054/46,147/46,200** (mới, cho T2-219); **#157 KHÔNG ĐO ĐƯỢC** (không có requeue event — không run nào xuyên reboot #157).
- (q) neo cho T10-218 (theo parent-217 = 227): **T10-218 trước 228 → sau 229; điều phối-218 = 230; parent-218 trước 230 → sau 231.**
- Tổng điền sẵn GIỮ 25; đợt sạch 17 (217 SẠCH — §14.2-218 do parent phán).
- F-218-T7-1 (mới): claimed viết lại KHÔNG có event (run 228 +2.271 s sau reattach; run 229 +54 s không có requeue) — xem §6.
- F-218-T7-2 (mới): terminal message run 228 lặp lại số bản điền sẵn 216 — xem §6.
- F-218-T7-3 (mới, tự báo): T7 VI PHẠM NHẸ W1 — LIMITS bản đầu (24.014 B) ghi 03:03:13Z, trong W1b (03:01:43–03:04:33Z); lệnh ghi phát lúc W1 chưa mở nhưng file hạ đĩa sau khi W1b đã mở — xem §9.
- F-218-T7-4 (mới, tự sửa): bản đầu §4 ghi sai giờ UTC run 226/227 (lệch +3 giờ; số epoch + cf-cuối đúng) — đã sửa 03:06–03:07Z, ngoài cửa W1.

## Verdict

- **Run 228: SUCCEEDED (23:17:44Z, 1.087 s trước budget-end). CA #48: TÍNH theo luật cf-cuối (cf-cuối 216 s ≥ 60). Họ CA 43 → 44 = 26S/12T/6F.**
- **Run 229: SUCCEEDED (23:36:55Z, 64 s sau sched). cf-cuối 10 s < 60 — KHÔNG phải CA. SUCCEEDED chain 0 → 2.**
- **OUTAGE MỚI: 2 gap vượt ngưỡng 1.580 s (max 6.104.545 s, 00:00:00Z → 01:41:44Z; 3.004.911 s, 01:45:34Z → 02:35:39Z, spans reboot #157 nhưng bắt đầu 47 phút trước reboot). Scheduler im lặng + không tạo run (DR 01:00/02:00, HB 00:15:34/00:45:34 mất hẳn); nguyên nhân CHƯA XÁC ĐỊNH (host-side/daemon-side). Slot-lành chain 13 → 0 (ĐỨT). Ngưỡng 1.580 s GIỮ NGUYÊN.**
- **(m) #156 THÔ 46,054/46,147/46,200 (cho T2-219); (m) #157 KHÔNG ĐO ĐƯỢC (không run nào xuyên reboot #157).**
- **W1: T7 1 VI PHẠM NHẸ tự báo (F-218-T7-3 — LIMITS bản đầu trong W1b); appendix + các lần sửa sau đều ngoài cửa.**
- **Run 230 đang chạy, claimed 1796006151 (+0 s) — snapshot cho T7-219.**
- T7 đóng cờ.
