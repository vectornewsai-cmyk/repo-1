# PHASE9_ROUND227_T7_LIMITS.md — T7 đợt 227 (scheduler)

- Luồng: T7 — verdict run 239 + CA #57 theo luật cf-cuối + OUTAGE THEO CHUẨN L2F DUY NHẤT + NGƯỠNG 1.600 s TÁI KHẲNG ĐỊNH (theo quyết (e)-226 BẢN PARENT — đánh giá kép ĐÓNG) + điều tra F-218-T7-1 (trường hợp thứ 11) + F-219-T7-1 (prune: 6d832bfb đã bị prune — dự báo T7-226 đã xảy ra, lần thứ 5 liên tiếp).
- Đợt 227: đợt thứ 37 theo hướng mới. Mở lượt cron 15:35:51 +07 01/12/2026 (run 240, boot #172). Hạn cờ ~11:00Z, hạn cứng 11:35:51Z.
- Appendix: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round227-t7/appendix227.py` (33.476 B / md5 `e237cd692d48be57c824d8f239d5b2e0`) + `appendix227.txt` (16.489 B / md5 `cfb2b0d72d0af84ebda80c3648355bcd`) — **FAILS: 0 — ALL PASS** (chạy lần đầu 08:43Z — 0 lỗi đếm của chính T7, không cần đính chính).
- T7 KHÔNG sửa aggregate-226/225/224/223/222/221/220, GAP, MEMORY.md, AGENTS.md; KHÔNG viết §14.2-226. T7: **0 lần ghi trong W1** (gate-check tươi trước mỗi lần ghi; T4-227 chưa mở cửa W1 nào lúc T7 viết — xem §9).

## §0. Bối cảnh — nguồn quyết + boot + GAP §154 HỢP PHÁP (đọc trước mọi trích dẫn)

- **Nguồn quyết duy nhất: aggregate-226 BẢN PARENT 54.459 B / md5 `0af70ac35156099167f23397192db612`** (§14.2-226, 19 bullet (a)–(s); parent viết §14.2 trực tiếp, đóng lượt run 239; §14.2 BỊ ĐIỀN SẴN lần thứ 32 lúc ~08:23Z bởi worker run 239 từ baseline đảo ngược — parent cách ly bản điền sẵn (51.206 B / `7ff28cd0`) và thay §14.2 bằng quyết của mình → aggregate bản parent 54.459 B / `0af70ac3`; **đợt 226 KHÔNG sạch**; tổng điền sẵn 31 → 32; đợt sạch GIỮ 18; parent-226 = 263). T7 kiểm md5 trên đĩa lúc mở + trước khi viết LIMITS — **KHỚP, ổn định**.
- **Aggregate-225 BẢN PARENT 46.629 B / md5 `bc290ee2`** (kiểm — KHỚP). **Aggregate-224 BẢN PARENT 64.039 B / md5 `306a214b`** (kiểm — KHỚP). **Aggregate-223 BẢN PARENT 58.225 B / md5 `82964e95`** (kiểm — KHỚP). **Aggregate-222 BẢN PARENT 43.004 B / md5 `7044a2ed`** (kiểm — KHỚP). **Aggregate-221 BẢN PARENT 51.576 B / md5 `0258e7a2`** (kiểm — KHỚP). **Aggregate-220 BẢN PARENT 42.230 B / md5 `708fef18`** (kiểm — KHỚP). **GAP 1.541.235 B / md5 `79c8fa63` / 2.911 dòng (sau §154 — xem dưới)**.
- **GAP §154 — APPEND HỢP PHÁP, KHÔNG PHẢI LẬT.** T01-227 append §154 xong (08:40Z, T01 đã đóng cờ: LIMITS 9.758 B / `4f1a9be3`, .done 0 B, paths 3 entry): GAP lúc mở = 1.534.003 B / `46838cd5` (§153); GAP hiện tại = **1.541.235 B / `79c8fa63` / 2.911 dòng (§154 ở dòng 2905)**. T7 kiểm trên đĩa 08:40Z: tail GAP (7 dòng cuối) md5 == `section154.md` (`dc029479`); §154 trích đúng aggregate-226 bản parent 54.459 B + (q) kỳ vọng T10-227 263→264. Các nguồn khác KHÔNG đổi. T7 trích GAP md5 mới `79c8fa63` trong LIMITS này.
- **KHÔNG DÙNG:** aggregate-226 51.206 B / `7ff28cd0` (bản điền sẵn #32), `hidden_files/round226-parent/` (chứa file lật sóng 7 + script khôi phục giả — KHÔNG dùng), `hidden_files/round225-parent-verify/` (giả mạo, tạo 05:59Z đợt 225), mục log giả trong build-loop-log.
- **Boot #172 — btime 1796109936 = 07:25:36Z 01/12/2026, boot_id `11d65114-e662-4d31-9e15-8bab439d8480`** (theo (s)-226 BẢN PARENT + brief). T7 kiểm độc lập trên đĩa: btime + boot_id + /proc/1 mtime 1796109949 = btime + 13 s. **Boot #171 ĐÃ CHẾT ~07:25:36Z** (sống 7.295 s). **POSTBOOT #172 — T56-227 (nợ, chưa kiểm lúc T7 viết).** Đợt 227 mở **lượt cron 15:35:51 +07 01/12/2026, run 240** trên boot #172 (worker khởi động cùng trên #172 — không reboot giữa dispatch và worker-start).
- **Luật CA: cf-cuối ≥ 60 s** (luật (n)-211; (n1)-218 khóa: luật GIỚI HẠN đã bác). **Phương pháp họ CA: CỘNG DỒN là chuẩn chính thức** (§14.2-212 (n1)); cửa sổ 7 ngày chỉ là đối chiếu.
- **Ngưỡng OUTAGE: CHUẨN DUY NHẤT last-to-first + NGƯỠNG 1.600 s TÁI KHẲNG ĐỊNH** (quyết (e)-226 BẢN PARENT: last-to-first làm chuẩn duy nhất; first-to-first chỉ tham chiếu; LOẠI nominal; KHÔNG DÙNG succeeded-to-succeeded; đánh giá kép ĐÓNG — KHÔNG mở lại khung "CHƯA NGÃ NGŨ"). Verdict outage đợt này chỉ dùng ngưỡng 1.600 s theo phương pháp chuẩn (gap max 1.579,378 s — xem §8).
- **Tranh chấp tác giả ĐÃ NGÃ NGŨ từ (q)-223: narrative của parent là ĐÚNG, của tiến trình lạ là SAI.** T7 làm theo quyết vận hành ở §14.2-226 BẢN PARENT.

### §0.1. BẢN GHI TERMINAL-SIGNAL c3b94057 — THẬT, CHỈ SAI NHÃN (theo parent (h)-224 BẢN PARENT — KHÔNG DÙNG MESSAGE LÀM NGUỒN)

- Parent (h)-224 BẢN PARENT: bản ghi rid `c3b94057-…` là **bản ghi TIMEOUT THẬT của run 235** (finished 1796071280 = 20:41:20Z, sched 17:35:51Z 30/11); summary tự ghi sai nhãn thành "Run 236 (03:35:51 +07)". **KHÔNG phải hồ sơ giả** — T7 KHÔNG gọi nó là giả, KHÔNG trích message, KHÔNG dùng nó làm nguồn cho bất kỳ verdict nào. Verdict run 239 (§1) dựa trên **job_runs + events + terminal_signals — ba nguồn khớp nhau** (SUCCEEDED; finished 1796113423; succeeded event eid 12872 @1796113423.596; signal run 239 @1796113423).

## §1. Verdict run 239 — SUCCEEDED; CA #57 KHÔNG TÍNH (theo luật cf-cuối) — NHƯNG NHẠY VỚI CƠ CHẾ VIẾT-LẠI, LẦN THỨ 2 LIÊN TIẾP

- Run 239: rid `c51c499b-1548-418f-bfa0-773c317e3e5d`; sched 1796103351 = **05:35:51Z** (cron 12:35:51 +07 01/12); status **SUCCEEDED** (không phải TIMEOUT/FAILED); finished 1796113423 = **08:23:43Z** (728 s TRƯỚC budget-end 1796114151 = 08:35:51Z — cũng là hạn cứng đợt 226); attempt 1; `worker_execution_timed_out` false; worker_boot_generation `cron_boot_3b90ef19b9034e32a2e332812ad6054d` (gen #172 — cùng gen với run 240).
- Dispatch-gốc: eid 12835 dispatched 1796103826.819 (+475 s sau sched — trễ vì run 238 TIMEOUT 05:43:46Z); claimed-gốc 1796103827 = dispatch + 1 s (snapshot T7-226).
- Requeue: **#172 07:26:22Z** (eid 12857–12859, +46,7 s sau btime #172). started-cuối 1796109982 = 07:26:22Z (reattach #172). Run 239 trải qua **1 reboot trong một đợt** (#172 07:25:36Z).
- Succeeded event: eid 12872 @1796113423.596; dispatch run 240 eid 12874 @1796114151.079 (0,039 s sau reconciled 08:35:51Z). Terminal-signal run 239 tồn tại, created_at_utc 1796113423 = finished (chỉ dùng metadata, xem §2c).
- **CA #57 — áp dụng luật cf-cuối:**
  - cf-cuối = finished − claimed-cuối = 1796113423 − 1796113415 = **8 s < 60** — **CA #57 KHÔNG TÍNH (SUCCEEDED)**. Khớp (d)-226 BẢN PARENT (parent đã phán).
  - claimed-cuối 1796113415 = 08:23:35Z = claimed-gốc + **9.588 s** (KHÔNG phải +10.800 — mẫu +10.800 đúng của 237/238 BỊ PHÁ VỠ ở run 239, xem §6).
  - **NHẠY CẢM — verdict LẬT theo cơ chế viết-lại-cuối (LẦN THỨ 2 LIÊN TIẾP, sau CA #56):** nếu claimed dừng ở dispatch-gốc (1796103827) thì cf = 9.596 s (≥ 60) — CA TÍNH (SUCCEEDED); nếu claimed = reattach #172 (1796109982) thì cf = 3.441 s (≥ 60) — CA TÍNH; chỉ claimed-cuối 1796113415 mới cho cf 8 s < 60. **LẦN ĐẦU TIÊN viết-lại lật verdict của một run SUCCEEDED ra khỏi chuỗi A** (CA #56 lật một run TIMEOUT).
  - **Tiền lệ CA #50 (đợt 220):** parent áp luật máy móc — KHÔNG TÍNH khi cf-cuối < 60 dù cơ chế viết-lại làm giảm cf. **Đề xuất của T7: CA #57 KHÔNG TÍNH + ghi nhạy cảm đầy đủ cho parent phán ở §14.2-227.** T7 KHÔNG tự đổi luật.
  - **→ Họ CA cộng dồn GIỮ 49 = 26S/15T/8F.**
  - Run 239: KHÔNG flag claimed-vượt-kết-thúc-theo-lịch theo dispatch (−1.211 s) lẫn theo sched (−736 s) — xem §3.
- **SUCCEEDED chain: 0 → 1** (run 239 SUCCEEDED — lần đầu có S kể từ run 233; run 234 T, run 235 T, run 236 F, run 237 T, run 238 T trước đó).
- **Lưu ý về bản ghi c3b94057 (xem §0.1):** T7 KHÔNG dùng terminal-signal message làm nguồn.

## §2. Run 238 — TIMEOUT; CA #56 KHÔNG TÍNH (nhắc lại, parent (d)-226 BẢN PARENT đã phán)

- Run 238: rid `2b7decfc-2107-4c11-831a-0413e0556abe`; sched 1796092551 = 02:35:51Z 01/12; status **TIMEOUT**; finished 1796103826 = 05:43:46Z; cf-cuối 18 s < 60 — **CA #56 KHÔNG TÍNH** (parent (d)-226 BẢN PARENT đã phán; họ CA lúc đó GIỮ 49).

## §3. Cửa sổ CA 7 ngày [1795509351, 1796114151] — CHUỖI cf-cuối (luật verdict)

- 57 run, 56 đã xong, span 604.800 s. Bảng 57 dòng lấy tươi từ muse.db (`scheduler.job_runs`, job `vcut-build-loop`); kiểm đối chiếu từng dòng với appendix226.py (56 run trùng khớp từng số; chỉ 6d832bfb ra + run 240 thêm + run 239 cập nhật finished/claimed/started). Claimed-gốc: 239→1796103827 (dispatch + 1 s, snapshot T7-226); 240→1796114151 (dispatch eid 12874, tươi); các run còn lại ORIG = claimed-cuối. Tổng cf-cuối toàn cửa sổ = 10.085 (đã đối chiếu bằng tính trực tiếp từ bảng tươi trong appendix227.py).
- **Chuỗi A — cf-cuối (LUẬT VERDICT (n)-211, theo (n1)-218): 35 dòng, 14S/13T/8F, tổng 8.656.** Chuyển từ T7-226: 6d832bfb RA (SUCCEEDED, cf 85) (−1S); run 239 vào nhưng cf 8 < 60 (không thuộc chuỗi A) → 36 − 1 + 0 = 35 dòng; 8.741 − 85 + 0 = 8.656 ✓ (tính độc lập từ bảng tươi, khớp chuyển đổi).
- Cross-check cơ học (gồm cancelled — KHÔNG phải luật, chỉ để đối chiếu): 36 dòng, 14S/13T/8F/1C, tổng 9.788.
- **Bảng bảo vệ — flag claimed-cuối vượt thời điểm kết thúc theo lịch > 60 s** (màn theo dõi, không phải luật verdict):
  - Theo dispatch (claimed-cuối − (dispatch+10.800) > 60): **4 run** — sched 1795736151 (+116), 1795757751 (+71), 1795790151 (+75), 1795919751 (+180); tất cả đều là TIMEOUT. GIỮ 4 so với 226 (6d832bfb ra không flag; run 239 vào không flag, −1.211 s).
  - Theo sched (claimed-cuối − (sched+10.800) > 60): **9 run** — 4 run trên (với giá trị sched: +346, +71, +75, +679) + 1795908951 (+358), 1795930551 (+944), run 235 (+104), run 237 (+145) **và run 238 (+457)**. GIỮ 9 so với 226 (6d832bfb ra không flag; run 239 vào không flag, −736 s).
  - Run 239: KHÔNG flag theo dispatch (−1.211 s); **KHÔNG flag theo sched (−736 s)**. Run 238: KHÔNG flag theo dispatch (+0 s); FLAG theo sched (+457 s). Run 237: KHÔNG flag theo dispatch (+1 s); FLAG theo sched (+145 s). Run 236: KHÔNG flag cả hai cách (−358/−29). Run 234: KHÔNG flag cả hai cách (−401/−176). Run 233: KHÔNG flag (+1/+1).
- **LƯU Ý (F-219-T7-1, xem §7): span cửa sổ này = 604.800 s CHÍNH XÁC (min = max − 604.800) — nhưng đó chỉ là trùng hợp một-vào-một-ra (1 prune + 1 thêm); mô hình "min = max − 604.800" đã BỊ BÁC ở 221 và KHÔNG được phục hồi.**

## §4. Báo cáo cho MỌI run (theo (r)-219: dispatch, kết thúc theo lịch, kết thúc thật, claimed-cuối, cf-cuối)

- Bảng đầy đủ 57 run trong cửa sổ nằm ở appendix227.py §S1 (bảng W) + §S3 (bảng DISP); dưới đây là các run liên quan trực tiếp đợt 226–227 (giờ Z, epoch s):
  - **Run 235** (sched 1796060151 = 17:35:51Z 30/11): dispatch 1796060255 (+104 — trễ vì run 234 FAILED 17:37:35Z); kết thúc theo lịch 1796070951 (20:35:51Z 30/11 — cũng là hạn cứng đợt 222); kết thúc thật 1796071280 (20:41:20Z, TIMEOUT, +329 s sau lịch); claimed-cuối 1796071055 (20:37:35Z); cf-cuối 225. Flag: không theo dispatch (0 s); FLAG theo sched (+104 s). **CA #53 TÍNH (TIMEOUT).**
  - **Run 236** (sched 1796070951 = 20:35:51Z 30/11): dispatch 1796071280 (+329 — trễ vì run 235 TIMEOUT 20:41:20Z); kết thúc theo lịch 1796081751 (23:35:51Z 30/11 — cũng là hạn cứng đợt 223); kết thúc thật 1796081895 (23:38:15Z, FAILED, +144 s sau lịch); claimed-cuối 1796081722 (23:35:22Z); cf-cuối 173. Flag: không (−358/−29). **CA #54 TÍNH (FAILED).**
  - **Run 237** (sched 1796081751 = 23:35:51Z 30/11): dispatch 1796081895 (+144 — trễ vì run 236 FAILED 23:38:15Z); kết thúc theo lịch 1796092551 (02:35:51Z 01/12 — cũng là hạn cứng đợt 224); kết thúc thật 1796093008 (02:43:28Z, TIMEOUT, +457 s sau lịch); claimed-cuối 1796092696 (02:38:16Z); cf-cuối 312. Flag: không theo dispatch (+1 s); FLAG theo sched (+145 s). **CA #55 TÍNH (TIMEOUT).**
  - **Run 238** (sched 1796092551 = 02:35:51Z 01/12): dispatch 1796093008 (+457 — trễ vì run 237 TIMEOUT 02:43:28Z); kết thúc theo lịch 1796103351 (05:35:51Z 01/12 — cũng là hạn cứng đợt 225); kết thúc thật 1796103826 (05:43:46Z, TIMEOUT, +475 s sau lịch); claimed-cuối 1796103808 (05:43:28Z); cf-cuối **18**. Flag: không theo dispatch (+0 s); FLAG theo sched (+457 s). **CA #56 KHÔNG TÍNH (parent (d)-226 BẢN PARENT đã phán).**
  - **Run 239** (sched 1796103351 = 05:35:51Z 01/12): dispatch 1796103826 (+475 — trễ vì run 238 TIMEOUT 05:43:46Z); kết thúc theo lịch 1796114151 (08:35:51Z 01/12 — cũng là hạn cứng đợt 226); kết thúc thật 1796113423 (08:23:43Z, **SUCCEEDED**, −728 s TRƯỚC lịch); claimed-cuối 1796113415 (08:23:35Z); cf-cuối **8**. Flag: không (−1.211/−736). **CA #57 KHÔNG TÍNH (đề xuất — parent phán; xem §1).**
  - **Run 240** (sched 1796114151 = 08:35:51Z 01/12): dispatch 1796114151 (+0,079 s — **ĐÚNG GIỜ**, không trễ; lần đầu dispatch đúng giờ kể từ run 236 vì run 239 kết thúc sớm 728 s); kết thúc theo lịch 1796124951 (11:35:51Z 01/12 — cũng là hạn cứng đợt 227); **đang chạy** (started 1796114151 = 08:35:51Z; claimed 1796114151); **KHÔNG PHÁN** — snapshot cho T7-228.

## §5. (m) THÔ — #172 (mới, cho T2-228) + #171/#170 (mang theo)

- **#172 MỚI: 46,689 / 46,779 / 46,845** (ms từ btime 1796109936 tới 3 event requeue eid 12857–12859: requeued 07:26:22.689Z, dispatched 07:26:22.779Z, reattached 07:26:22.845Z — requeue sớm hơn #171 ~2 s). Cho T2-228.
- **#171 mang theo: 48,828 / 48,895 / 48,958** (eid 12827–12829, snapshot T7-226 — tính lại từ timestamp tươi, khớp từng ms).
- **#170 mang theo: 50,346 / 50,417 / 50,453** (eid 12800–12802, snapshot T7-225).
- #169 mang theo 44,203/44,339/44,605 (T7-225); #168 mang theo 44,255/44,373/44,473 (T7-224).
- #171 sống 7.295 s; #170 sống 7.451 s; #169 sống 7.271 s — ba boot liên tiếp đều sống ~7,2–7,5 nghìn giây (~2 giờ), mẫu reboot ~2 giờ/lần vẫn giữ.

## §6. F-218-T7-1 — trường hợp thứ 11 viết-lại-không-event; LẦN ĐẦU LẬT VERDICT CỦA MỘT RUN SUCCEEDED

- Run 239 claimed-cuối 1796113415 (08:23:35Z) **KHÔNG có event nào** (gần nhất: HB succeeded eid 12871 08:15:34.140Z, −480,860 s; run 239 succeeded eid 12872 08:23:43.596Z, +8,596 s sau claimed) — trường hợp thứ 11.
- **Hệ quả cho verdict đợt này — NHẠY (LẦN THỨ 2 LIÊN TIẾP, sau CA #56):** không có viết-lại-cuối, claimed run 239 dừng ở dispatch-gốc (1796103827) thì cf-cuối = 9.596 s (≥ 60) — CA #57 TÍNH (SUCCEEDED); thậm chí claimed = reattach #172 (1796109982) thì cf = 3.441 s — verdict NHẠY với cơ chế (giống CA #50/#56, KHÁC CA #51/#52/#53/#54/#55).
- **11/11 run mới nhất đều viết-lại-không-event lúc kết-thúc/timeout/failed** (228: +2.271 s; 229: +54 s; 230: +1.730 s; 232: +494 s; 233: +5.021 s; 234: +942 s; 235: +4.892 s; 236: +997 s; 237: +4.732 s; 238: +1.119 s sau reattach cuối; 239: +9.588 s từ claimed-gốc, +3.433 s sau reattach #172 cuối); run 231 (cancelled) KHÔNG bị viết lại — chỉ kết-thúc/timeout/failed mới viết.
- **MỚI — mẫu +10.800 đúng BỊ PHÁ VỠ:** claimed-cuối run 239 = claimed-gốc + 9.588 s CHÍNH XÁC — **KHÔNG phải +10.800** như 237/238. Giải thích khả dĩ: 237/238 TIMEOUT (claimed bị đẩy tới đúng budget-end tính từ dispatch = dispatch + 10.800), còn 239 SUCCEEDED trước budget-end 728 s nên claimed dừng ở finished − 8 s. Cần thêm mẫu SUCCEEDED để khẳng định (T7-228 theo dõi run 240 — nếu run 240 SUCCEEDED, kiểm claimed-cuối của nó có dừng ở finished − vài giây hay không).

## §7. F-219-T7-1 — prune TIẾN ở vcut (6d832bfb đã prune — dự báo đúng lần 5); các bảng khác net 0

- job_runs vcut vẫn 57 run [1795509351, 1796114151]; run 6d832bfb (sched 1795498551, min cũ) **ĐÃ BỊ PRUNE** — dự báo T7-226 đã xảy ra, **lần thứ 5 liên tiếp**; chỉ thêm run 240. Run 174/175 vẫn mất. appendix227.py giờ là bản lưu DUY NHẤT cập nhật của cửa sổ (kế thừa appendix226).
- Span vcut = 604.800 s CHÍNH XÁC — mô hình "min = max − 604.800" lại ĐÚNG về số học đợt này, NHƯNG đây chỉ là trùng hợp một-vào-một-ra; mô hình đã BỊ BÁC và KHÔNG được phục hồi. Đợt này run ở max−604.800 (b8fc08e4, sched 1795509351) SỐNG — ủng hộ luật "<" lần thứ 5.
- Hai luật max-based — "<=" đúng 2 đợt (221, 223), sai 5 đợt (222, 224, 225, 226, 227); "<" đúng 5 đợt (222, 224, 225, 226, 227), sai 2 đợt (221, 223) — "<" DẪN TRƯỚC 5–2 NHƯNG mẫu chỉ 7 đợt, KHÔNG PHỤC HỒI MÔ HÌNH NÀO; cơ chế prune (theo thời gian? theo lần tạo run mới của từng bảng? theo created_at? chạy riêng từng bảng, không đồng bộ?) VẪN CHƯA XÁC ĐỊNH.
- heartbeat 308 run [1795510250, 1796113250] span 603.000 s (was 308 [1795501250, 1796104250]): min +9.000 s, max +9.000 s — cân bằng, +0 ròng (5 mới − 5 prune); DR 145 run [1795510800, 1796112000] span 601.200 s (was 145 [1795503600, 1796104800]): min +7.200 s (2 slot), max +7.200 s (2 slot) — +0 ròng (2 mới − 2 prune).
- events 2187 dòng (was 2187; +0 ròng), min_eid 10688 (was 10655, +33), max_eid 12874 (was 12841, +33) — 33 mới − 33 prune = +0.
- terminal_signals 54 dòng (was 54) [1795518967, 1796113423]: min +10.930 s (signal cũ nhất bị prune) + 1 mới nhất (signal run 239 @1796113423) = 54 — COUNT KHÔNG ĐỔI (1 mới − 1 prune). Hàng c3b94057 (bản ghi THẬT của run 235, chỉ sai nhãn summary — xem §0.1) vẫn được đếm, nội dung KHÔNG dùng.
- Hướng xử lý (đề xuất cho parent — không đổi): (1) tiếp tục chuỗi appendix làm archive duy nhất; (2) họ CA cộng dồn (49) chỉ mang theo bằng số học, không tính lại từ DB được nữa — đã khóa từ 219; (3) nếu parent muốn archive bền hơn, cần snapshot định kỳ job_runs ra đĩa (quyết của parent, T7 không tự làm); (4) T7-228 tiếp tục theo dõi min mới bảng (DỰ BÁO: b8fc08e4 (sched 1795509351, min hiện tại) có thể bị prune trước/khi T7-228 kiểm — kiểm chứng được).

## §8. OUTAGE — CHUẨN DUY NHẤT last-to-first + NGƯỠNG 1.600 s (quyết (e)-226 BẢN PARENT)

- Events đợt 227 (đến cutoff dispatch run 240 08:35:51Z): 45 event (eid 12830–12874); 17 nhóm (1 reconciled đơn [12830] + 12 reconciled-triple + 1 requeue-triple [12857–12859] + 1 timeout/dispatch [12834, 12835] + 1 succeeded đơn [12872] + 1 mở [12873, 12874]); 16 gap theo phương pháp chuẩn appendix209 (last-to-first).
- **Gap max = 1.579,378 s (HB 06:15:34 → FP-37 06:41:54)** — dưới ngưỡng 1.600 s với biên **20,621 s**. Kiểm chứng độc lập bằng SQL lag(): max gap liên tiếp = **1.579,378556 s** — khớp.
- **VERDICT CHUẨN DUY NHẤT: 0 gap vượt 1.600 s — KHÔNG CÓ OUTAGE MỚI, KHÔNG CÓ OUTAGE GIẢ.**
- **Đánh giá kép ĐÓNG theo (e)-226 BẢN PARENT — T7-227 KHÔNG đánh giá lại dưới 1.600 s hay 1.580 s làm verdict thứ hai.** Chỉ ghi biên tham chiếu: gap max dưới 1.580 s là 0,621 s (xem §8.1) — con số lịch sử, KHÔNG dùng để phán outage đợt này.
- Gap thứ 2 lớn nhất: 933,883 s = DR 08:00:00 → HB 08:15:34; gap thứ 3: 932,058 s = DR 07:00:00 → HB 07:15:34; gap 648,383 s = HB 07:15:34 → requeue #172 07:26:22 (cùng mẫu gap HB→requeue: 306,178 s đợt 226, 228,976 s đợt 225, 191,059 s đợt 224 — đợt này lớn hơn vì reboot rơi vào ~10 phút sau HB); gap 931,269 s = requeue #172 → FP-38 07:41:54. 1 reboot trong cửa sổ (#172 07:25:36Z), 0 slot mất — xem §10. Không còn hiện tượng FP chạy 2 run (FP-36/37/38 mỗi slot 1 run duy nhất).
- Ranh giới cửa sổ: dispatch run 239 (12835) vừa là event cuối của sổ T7-226 vừa là nhóm giữa của sổ T7-227; gap 363,000 s + 112,517 s xuất hiện ở cả hai cửa sổ (quy ước ranh giới giống T7-225/T7-226).

### §8.1. First-to-first CHỈ THAM CHIẾU (quyết (e)-226 BẢN PARENT); nominal LOẠI; s2s KHÔNG DÙNG

- **First-to-first (tham chiếu):** FP-37 reconciled − HB reconciled = **1.579,826 s**; f2f − l2f = **0,448 s = ĐÚNG ĐỘ DÀI EVENT HB 06:15:34** (succeeded − reconciled = 1796105734.730 − 1796105734.282 = 0,448 s). **Cơ chế lệch phương pháp giữ nguyên đợt thứ 4 liên tiếp** (224: 0,405 s; 225: 0,127 s; 226: 0,151 s; 227: 0,448 s) — chênh lệch luôn bằng đúng độ dài event của nhóm trước.
- **Biên tham chiếu dưới 1.580 s (KHÔNG phải verdict):** gap max 1.579,378 s dưới 1.580 s là 0,621 s — rộng hơn đợt 226 (0,250 s) ~2,5 lần; thứ tự biên hẹp 8 đợt gần nhất: 225: 0,013 s; 220: 0,024 s; 222: 0,089 s; 221: 0,103 s; 226: 0,250 s; **227: 0,621 s**; 224: 0,631 s; 223: 0,679 s.
- **LOẠI nominal / KHÔNG DÙNG succeeded-to-succeeded (quyết (e)-226 BẢN PARENT):** nominal suy biến, luôn đúng 1.580,000 s (khoảng danh nghĩa HB slot → FP slot = 26 phút 20 s theo thiết kế lịch, 0 thông tin); s2s đo khoảng trống + độ dài nhóm sau, không phải gap — T7-227 KHÔNG tính hai cách đọc này.

## §9. W1 — 0 lần ghi trong W1 (T4-227 chưa mở cửa nào lúc T7 viết)

- T4-227 ĐÃ MỞ thư mục (round227-t4) nhưng **chưa mở cửa W1 nào** lúc T7 làm việc (kiểm marker 3 đường `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round227-t4/W1-ACTIVE` lúc 08:41Z + 08:42:13Z + 08:42:28Z + 08:43:16Z — sạch cả 3 đường, cả 4 lần).
- T7 gate-check tươi 3 đường marker trước mỗi lần ghi: **08:42:28Z (trước khi tạo thư mục round227-t7) — sạch; 08:43Z (trước khi ghi appendix227.py) — sạch; 08:43:16Z (trước khi ghi LIMITS này) — sạch.** Mọi lần ghi đều có gate-check tươi và ngoài cửa W1.
- **Luật W1/DECODE hợp nhất (hiệu lực từ đợt 227, T2-226 §7) đã áp dụng:** quy tắc độ trễ + waiter gắn cổng cho MỌI lần ghi (gate-check đi kèm điều kiện dừng ghi, không bao giờ dùng `;` nối lệnh ghi sau lệnh kiểm) + kill theo process group (không áp dụng — T7 không kill process nào) + SIẾT: kiểm thấy marker hiện mà vẫn ghi/xóa = VI PHẠM — T7 không gặp marker nào trong suốt lượt. **Mọi lần ghi log của T7 đều là deliverable đã khai báo** (appendix227.py, appendix227.txt, LIMITS này, .done, paths). **Tự kiểm W1/DECODE: 0 VI PHẠM.**
- Nếu T4-227 mở cửa W1 sau thời điểm này, T7 đã đóng cờ — các lần ghi sau (nếu có) phải gate-check lại. Vi phạm W1 của các luồng khác (nếu có) là việc của T4-227/T9-227 — T7 không phán.

## §10. Trạng thái các luồng khác (kiểm trên đĩa ~08:43Z)

- **Đã mở 10 thư mục luồng đợt 227** trong hidden_files (P1, P2, P3, P4, T01, T2, T4, T5, T56, T9) + thư mục T7 luồng này; **T01-227 và T5-227 đã đóng cờ** trong docs/ lúc kiểm (T01: LIMITS 9.758 B / `4f1a9be3` + .done 0 B + paths 3 entry; T5: LIMITS / `9dacb796` + .done 0 B); các luồng còn đang làm việc (hạn cờ ~11:00Z). T8 chưa có dấu vết trên đĩa lúc kiểm; T10-227 đối chiếu sau.
- T4-227: đo yên #94 trên boot #172 (chưa mở cửa W1 lúc kiểm — xem §9); T2-227: (m) #171 FINAL + ENOSPC; T56-227: watcher-227 + POSTBOOT #172 + prune 98; T5-227: verdict chính thức replay #171 (đã đóng cờ); T9-227: cổng DECODE bắt buộc + B2 #38 + E-247.
- Chờ push 204–226 = **298/784/731/705** (theo (s)-226 BẢN PARENT). **KHÔNG PUSH.**

## §11. Chuỗi + (q) neo

- Họ CA cộng dồn: **GIỮ 49 = 26S/15T/8F** (CA #57 KHÔNG TÍNH — run 239 SUCCEEDED, cf-cuối 8 < 60; CA #56 KHÔNG TÍNH theo (d)-226 BẢN PARENT).
- SUCCEEDED chain: **0 → 1** (run 239 SUCCEEDED — lần đầu có S kể từ run 233).
- Slot-lành chain: **đề xuất 7 → 8** (cửa sổ T7-227 lành hoàn toàn: HB 6/6, DR 3/3, FP 3/3; parent (e)-226 BẢN PARENT đã chấp nhận 6 → 7). Lũy kế HB 819 → 825; DR 479 → 482.
- Max gap: 1.579,750 s (226, không outage — sát 0,250 s dưới 1.580 s / 20,250 s dưới 1.600 s) → **1.579,378 s (227, không outage dưới ngưỡng 1.600 s — sát 20,621 s; tham chiếu dưới 1.580 s là 0,621 s; f2f tham chiếu = 1.579,826 s; nominal LOẠI; s2s KHÔNG DÙNG — xem §8/§8.1)**; ngưỡng 1.600 s TÁI KHẲNG ĐỊNH theo (e)-226 BẢN PARENT (đánh giá kép ĐÓNG).
- (m): **#172 THÔ 46,689/46,779/46,845** (cho T2-228); #171 mang theo 48,828/48,895/48,958; #170 mang theo 50,346/50,417/50,453; #169 mang theo 44,203/44,339/44,605; #168 mang theo 44,255/44,373/44,473.
- **(q) neo cho T10-227 — BRIEF ĐÚNG: T10-227 trước 263 → sau 264; điều phối-227 = 265; parent-227 trước 265 → sau 266.** Căn cứ: parent-226 sau = 263 (§14.2-226 (q) BẢN PARENT); T10-227 trước 263 = parent-226 sau 263 (quy tắc: T10-N trước = parent-(N−1) sau, rồi +1 mỗi bước chuyển giao). (q) của T10-226 "257→258/259/259→260" và của bản điền sẵn "260" đều SAI −3 — KHÔNG dùng.
- Tổng điền sẵn 32; đợt sạch GIỮ 18 (đợt 226 KHÔNG sạch — bị điền sẵn #32). Tranh chấp tác giả ĐÃ NGÃ NGŨ từ (q)-223: narrative của parent là ĐÚNG.
- **ENOSPC — GHI NHẬN MÂU THUẪN, KHÔNG PHÁN:** (p)-226 BẢN PARENT chấp nhận chuỗi 73 → 74; narrative đối trọng (69 → 70) tồn tại trong MEMORY.md — T7 ghi cả hai, để parent/T2-227 phán. Các giá trị khác của (p) không tranh chấp: tổng tập chưa-xác-định 18 → 19, chuỗi liên tiếp 8 → 9 (#162–#170), quy tắc prefreeze tái khẳng định.
- DECODE: **F-226-T56-1 KHÔNG vi phạm** theo luật đợt 226 (miễn trừ bookkeeping (d)-225; trích dẫn (o2)-218 của waiter là SAI) — kèm CẢNH BÁO chính thức (theo (i)-226 BẢN PARENT); **F-226-T5-1, F-226-T4-15, F-226-T9-1, F-226-T9-2 KHÔNG vi phạm** (T9-2 kèm cảnh báo chính thức + nợ cổng DECODE bắt buộc cho T9-227); **chuỗi DECODE riêng GIỮ 5** (F-225-P4-4 VI PHẠM → 4; F-226-P4-5 VI PHẠM → 5 — theo (f)/(i)-226 BẢN PARENT).
- F-218-T7-1 (điều tra thêm): run 239 là trường hợp thứ 11 viết-lại-không-event; **LẦN ĐẦU verdict CA của một run SUCCEEDED NHẠY với cơ chế** (không có viết-lại, CA #57 TÍNH) — xem §6. **MỚI:** mẫu claimed-cuối = claimed-gốc + 10.800 s CHÍNH XÁC BỊ PHÁ VỠ ở run 239 (+9.588 s) — giả thuyết mới: TIMEOUT thì claimed bị đẩy tới dispatch + 10.800 (budget-end), SUCCEEDED thì claimed dừng ở finished − vài giây; cần thêm mẫu SUCCEEDED (T7-228 theo dõi run 240).
- F-219-T7-1 (điều tra thêm): prune TIẾN ở vcut (6d832bfb bị prune — dự báo T7-226 đã xảy ra, lần thứ 5 liên tiếp); các bảng khác net 0. Mô hình biên retention VẪN CHƯA XÁC ĐỊNH ("<" dẫn 5–2, mẫu 7 đợt — không phục hồi mô hình nào) — xem §7.
- Boot #172 MỚI 07:25:36Z (btime 1796109936, T7 kiểm độc lập: btime + boot_id + /proc/1 mtime); #171 chết ~07:25:36Z (sống 7.295 s); **run 239 trải qua 1 reboot trong một đợt** (#172); POSTBOOT #172 chưa kiểm lúc T7 viết (nợ T56-227); run 240 đang chạy trên #172, dispatch đúng giờ (+0,079 s).
- **BẢN GHI DB c3b94057 (xem §0.1):** bản ghi TIMEOUT THẬT của run 235, chỉ sai nhãn summary — T7 KHÔNG gọi là giả, KHÔNG trích message, KHÔNG dùng làm nguồn; verdict run 239 dựa trên job_runs + events + terminal_signals.
- **(q) neo: T10-227 trước 263 → sau 264; điều phối-227 = 265; parent-227 trước 265 → sau 266 (brief đúng; (q) T10-226/bản điền sẵn SAI −3 — xem §11).**
- **Đính chính của chính T7 trong lượt này:** KHÔNG CÓ — appendix227.py chạy lần đầu **ALL PASS** (08:43Z), không lỗi đếm nào cần sửa (khác T7-226: 2 lỗi đếm, đã sửa trong lúc làm).
- **SỰ CỐ NGUỒN TRONG LƯỢT NÀY:** KHÔNG CÓ lật nguồn. GAP đổi md5 một lần trong lúc làm việc do append §154 HỢP PHÁP của T01-227 (08:40Z, xem §0) — không phải lật nguồn; 7 aggregate KHÔNG đổi trong suốt lượt (kiểm lúc mở + trước khi viết — KHỚP).
- **W1/DECODE: T7 0 lần ghi trong W1, 0 VI PHẠM** — gate-check tươi trước mỗi lần ghi (xem §9); T4-227 chưa mở cửa nào lúc T7 viết.
- T7 đóng cờ.

## Verdict

- **Run 239: SUCCEEDED (08:23:43Z, 728 s TRƯỚC budget-end). CA #57: KHÔNG TÍNH theo luật cf-cuối (cf-cuối 8 s < 60) — ĐỀ XUẤT, parent phán ở §14.2-227; NHẠY: không có viết-lại-cuối, CA #57 TÍNH (SUCCEEDED) — lần thứ 2 liên tiếp một verdict CA bị quyết định bởi lần viết-lại-không-event cuối cùng, lần đầu đối với một run SUCCEEDED (tiền lệ CA #50: áp luật máy móc). Họ CA GIỮ 49 = 26S/15T/8F. SUCCEEDED chain 0 → 1.**
- **Run 238: TIMEOUT (05:43:46Z). CA #56: KHÔNG TÍNH (parent (d)-226 BẢN PARENT đã phán).**
- **KHÔNG CÓ OUTAGE MỚI, KHÔNG CÓ OUTAGE GIẢ (chuẩn duy nhất last-to-first, ngưỡng 1.600 s tái khẳng định): max gap 1.579,378 s — dưới 1.600 s là 20,621 s; SQL lag() độc lập 1.579,378556 s. Slot-lành: đề xuất chuỗi 7 → 8 (HB 6/6, DR 3/3, FP 3/3; lũy kế HB 819→825, DR 479→482). Đánh giá kép ĐÓNG theo (e)-226 BẢN PARENT — không đánh giá lại dưới 1.580 s (chỉ ghi biên tham chiếu 0,621 s).**
- **First-to-first CHỈ THAM CHIẾU: 1.579,826 s; f2f − l2f = 0,448 s = đúng độ dài event HB 06:15:34 — cơ chế lệch phương pháp giữ nguyên đợt thứ 4 liên tiếp (224: 0,405 s; 225: 0,127 s; 226: 0,151 s; 227: 0,448 s). Nominal LOẠI; s2s KHÔNG DÙNG (quyết (e)-226 BẢN PARENT).**
- **(m) #172 THÔ 46,689/46,779/46,845 (cho T2-228 — requeue sớm hơn #171 ~2 s); #171 mang theo 48,828/48,895/48,958; #170 mang theo 50,346/50,417/50,453.**
- **F-218-T7-1: trường hợp thứ 11 viết-lại-không-event (run 239, 08:23:35Z, +9.588 s từ claimed-gốc / +3.433 s sau reattach #172 cuối) — LẦN ĐẦU verdict CA của một run SUCCEEDED NHẠY với cơ chế (không có viết-lại, cf vẫn 9.596 s ≥ 60). MỚI: mẫu +10.800 đúng BỊ PHÁ VỠ ở run 239 (+9.588 s) — giả thuyết mới: TIMEOUT thì claimed bị đẩy tới dispatch + 10.800, SUCCEEDED thì claimed dừng ở finished − vài giây; cần thêm mẫu SUCCEEDED (T7-228 theo dõi run 240).**
- **F-219-T7-1: prune TIẾN ở vcut (6d832bfb bị prune — dự báo T7-226 đã xảy ra, lần thứ 5 liên tiếp); các bảng khác net 0. Mô hình "min = max − 604.800" KHÔNG được phục hồi ("<" dẫn 5–2, mẫu 7 đợt).**
- **Boot #172 MỚI 07:25:36Z (btime 1796109936, T7 kiểm độc lập); #171 chết 07:25:36Z (sống 7.295 s); run 239 trải qua 1 reboot trong một đợt; POSTBOOT #172 chưa kiểm lúc T7 viết (nợ T56-227); run 240 đang chạy trên #172, dispatch đúng giờ (+0,079 s).**
- **BẢN GHI DB c3b94057 (xem §0.1): bản ghi TIMEOUT THẬT của run 235, chỉ sai nhãn summary — T7 KHÔNG gọi là giả, KHÔNG trích message, KHÔNG dùng làm nguồn; parent (h)-224 BẢN PARENT đã đính chính nhãn.**
- **(q) neo: T10-227 trước 263 → sau 264; điều phối-227 = 265; parent-227 trước 265 → sau 266 (brief đúng; (q) T10-226/bản điền sẵn SAI −3 — xem §11).**
- **GAP §154: append HỢP PHÁP của T01-227 (08:40Z) — GAP sau §154 = 1.541.235 B / `79c8fa63` (2.911 dòng); 7 aggregate KHÔNG đổi trong suốt lượt; KHÔNG CÓ lật nguồn.**
- **W1/DECODE: T7 0 lần ghi trong W1, 0 VI PHẠM (gate-check tươi trước mỗi lần ghi; T4-227 chưa mở cửa nào lúc T7 viết).**
- **Run 240 đang chạy, dispatch đúng giờ (+0,079 s) vì run 239 kết thúc sớm 728 s — snapshot cho T7-228; KHÔNG PHÁN.**
- T7 đóng cờ.

## Phụ lục (08:40Z) — GAP đổi md5 TRONG lúc T7 làm việc: append §154 HỢP PHÁP của T01-227, KHÔNG phải lật nguồn

- Lúc T7 kiểm lúc mở, GAP = 1.534.003 B / `46838cd5c9882a98212f93c5a33797aa` (§153, 2.904 dòng). Lúc T7 kiểm lại trước khi viết LIMITS (08:40Z), GAP = **1.541.235 B / `79c8fa637b909c65e5024868fd42c086`** — đổi md5. T7 DỪNG viết và xác minh trước khi kết luận (theo luật brief).
- **Kết quả xác minh: append HỢP PHÁP, không phải lật nguồn.** T01-227 đã append §154: `hidden_files/round227-t01/section154.md` (7 dòng, md5 `dc029479e89c45744fe23325e4a98a1a`) + `append154.py`. Kiểm trên đĩa: tail GAP (7 dòng cuối) md5 == section154.md; GAP 1.541.235 B / `79c8fa63`, 2.911 dòng, §154 tại dòng 2905, nội dung nhất quán với §14.2-226 BẢN PARENT (trích aggregate-226 54.459 B, (q) kỳ vọng T10-227 263→264) và ghi nhận POSTBOOT #172 (nợ). 7 aggregate KHÔNG đổi trong suốt lượt (220 `708fef18`, 221 `0258e7a2`, 222 `7044a2ed`, 223 `82964e95`, 224 `306a214b`, 225 `bc290ee2`, 226 `0af70ac3` — kiểm lại 08:43Z). Mọi số trong LIMITS này (đếm từ §14.2-226 BẢN PARENT + DB tươi) không bị ảnh hưởng bởi append §154.
- Ghi nhận cho T10-227/parent: **GAP hiện tại = 1.541.235 B / `79c8fa63` (sau §154)** — không còn là `46838cd5`; các luồng mở sau thời điểm này brief GAP theo md5 mới.
