# PHASE9_ROUND226_T7_LIMITS.md — T7 đợt 226 REDO (scheduler)

- Luồng: T7 — verdict run 238 + CA #56 theo luật cf-cuối + OUTAGE ĐÁNH GIÁ KÉP (cả hai ngưỡng, theo quyết (e)-223 BẢN PARENT + (g)-224 + (a)-225 BẢN PARENT) + **ĐIỀU TRA LỆCH PHƯƠNG PHÁP OUTAGE (nợ (r)(1)-225) — NGUYÊN NHÂN ĐÃ TÌM RA** + (m) #171 THÔ cho T2-227 + điều tra F-218-T7-1 (trường hợp thứ 10) + F-219-T7-1 (prune: 8d3c3cb4 đã bị prune — dự báo T7-225 đã xảy ra, lần thứ 4 liên tiếp).
- Đợt 226: đợt thứ 36 theo hướng mới. Mở lượt cron 12:35:51 +07 01/12/2026 (run 239, boot #171). Hạn cờ ~08:00Z, hạn cứng 08:35:51Z.
- Appendix: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round226-t7/appendix226.py` (37.423 B / md5 `027a062a79f7d562a6d58b9300d0ee7c`) + `appendix226.txt` (19.613 B / md5 `1c0165f47fe3b344e2ebff5dc688a968`) — **FAILS: 0 — ALL PASS** (80 PASS, chạy lần cuối 06:17Z — 2 lỗi đếm của chính T7 đã sửa trong lúc làm, xem §0.2).
- T7 KHÔNG sửa aggregate-225/224/223/222/221/220, GAP, MEMORY.md, AGENTS.md; KHÔNG viết §14.2-225. T7: **0 lần ghi trong W1** (gate-check tươi trước mỗi lần ghi; T4-226 chưa mở cửa W1 nào lúc T7 viết — xem §9).

## §0. Bối cảnh — nguồn quyết + boot + REDO + GAP §153 HỢP PHÁP (đọc trước mọi trích dẫn)

- **Nguồn quyết duy nhất: aggregate-225 BẢN PARENT 43.837 B / md5 `2daf2cdb6986760fb440f48a11a82f4c`** (§14.2-225, 19 bullet (a)–(s); parent viết §14.2 trực tiếp, đóng lượt run 238; §14.2 TRỐNG khi parent đọc lúc 05:33:15Z — **ĐỢT SẠCH THỨ 20** theo (s)-225; tổng điền sẵn VẪN CHƯA NGÃ NGŨ (28 hoặc 29) theo (k)/(s)-225). T7 kiểm md5 trên đĩa lúc mở + trước khi viết LIMITS — **KHỚP, ổn định**.
- **Aggregate-224 BẢN PARENT 59.224 B / md5 `b9a1833b`** (kiểm — KHỚP). **Aggregate-223 BẢN PARENT 58.614 B / md5 `33caa827`** (kiểm — KHỚP). **Aggregate-222 BẢN PARENT 47.705 B / md5 `1f78e6ba`** (kiểm — KHỚP). **Aggregate-221 BẢN PARENT 49.381 B / md5 `4e2d74e6`** (kiểm — KHỚP). **Aggregate-220 BẢN PARENT 40.370 B / md5 `82e10b4b`** (kiểm — KHỚP). **GAP 1.553.516 B / md5 `d15a231dd0f9a51a8cf9244b47fde827`** (sau §153 — xem dưới).
- **REDO — T7-226 gốc đã kiểm nguồn khớp lúc 05:47:54Z nhưng DỪNG đúng luật khi sóng lật thứ 6 (05:48–05:50Z) lật cả 7 nguồn — KHÔNG viết giao phẩm nào, không để lại nháp (thư mục round226-t7 trống lúc T7 REDO bắt đầu). Sau đó sóng thứ 7 (05:54–06:02Z) lật tiếp; parent đã KHÔI PHỤC XONG lúc 06:05:04Z về đúng bản brief lúc mở đợt. Bản này làm lại toàn bộ từ nguồn đã khôi phục; các số của T7-226 gốc (báo cáo đầy đủ, không giao phẩm) chỉ dùng làm ĐỐI CHIẾU ĐỘC LẬP — xem §11/S8b: 0 lệch.**
- **GAP §153 — APPEND HỢP PHÁP, KHÔNG PHẢI LẬT.** T01-226 REDO append §153 xong (06:13Z, parent/điều phối xác nhận): GAP hiện tại = **1.553.516 B / `d15a231d` / 2.920 dòng (§153 ở dòng 2909)** — trước đó 1.540.043 B / `da0ecc2e` (§152). T7 kiểm trên đĩa 06:13Z: md5 + size + dòng khớp; §153 trích đúng aggregate-225 bản parent 43.837 B + (q) kỳ vọng T10-226 257→258. Các nguồn khác KHÔNG đổi. T7 trích GAP md5 mới `d15a231d` trong LIMITS này. T01 đã đóng cờ (LIMITS 11.812 B / `ec209a92`, .done 288 B, paths 3 entry — parent đã xác minh trên đĩa).
- **KHÔNG DÙNG:** aggregate-225 46.629 B / `bc290ee2`, GAP 1.527.825 B / `b7d2bed1`, `hidden_files/round225-parent-verify/` (giả mạo, tạo 05:59Z), `hidden_files/round226-parent/` (chứa file lật sóng 7 + script khôi phục giả — KHÔNG dùng), mục log giả trong build-loop-log lúc ~06:0xZ.
- **Boot #171 MỚI — btime 1796102641 = 05:24:01Z 01/12/2026, boot_id `5a83b732-d6c2-4dcd-ad9c-4773b29eff57`** (theo (p)-225 BẢN PARENT + brief). T7 kiểm độc lập trên đĩa: btime + boot_id + /proc/1 mtime 1796102659 = btime + 18 s. **Boot #170 ĐÃ CHẾT ~05:24:01Z** (sống 7.451 s). **POSTBOOT #171 PASS 06:05:52Z (T56).** Đợt 226 mở **lượt cron 12:35:51 +07 01/12/2026, run 239** trên boot #171 (worker khởi động cùng trên #171 — không reboot giữa dispatch và worker-start, khác run 236).
- **Luật CA: cf-cuối ≥ 60 s** (luật (n)-211; (n1)-218 khóa: luật GIỚI HẠN đã bác). **Phương pháp họ CA: CỘNG DỒN là chuẩn chính thức** (§14.2-212 (n1)); cửa sổ 7 ngày chỉ là đối chiếu.
- **Ngưỡng OUTAGE: ĐÁNH GIÁ KÉP — cả 1.580 s VÀ 1.600 s** (quyết (e)-223 BẢN PARENT, (g)-224 tái khẳng định, (a)-225 BẢN PARENT: ngưỡng VẪN CHƯA NGÃ NGŨ — KHÔNG tái khẳng định 1.600 s). Verdict outage đợt này GIỐNG NHAU dưới cả hai ngưỡng theo phương pháp chuẩn (gap max 1.579,750 s — xem §8), biên dưới 1.580 s là **0,250 s** (rộng hơn đợt 225 ~19 lần) và dưới 1.600 s là 20,250 s.
- **Tranh chấp CHƯA NGÃ NGŨ (theo (k)-225 BẢN PARENT):** tác giả §14.2 + tổng điền sẵn (28 hoặc 29) + tổng viết-lại-sau-đóng (5 hoặc 7). T7 KHÔNG khẳng định một narrative nào; làm theo quyết vận hành ở §14.2-225 BẢN PARENT: ngưỡng đánh giá kép (xem §8).

### §0.1. BẢN GHI TERMINAL-SIGNAL c3b94057 — THẬT, CHỈ SAI NHÃN (theo parent (h)-224 BẢN PARENT — KHÔNG DÙNG MESSAGE LÀM NGUỒN)

- Parent (h)-224 BẢN PARENT: bản ghi rid `c3b94057-…` là **bản ghi TIMEOUT THẬT của run 235** (finished 1796071280 = 20:41:20Z, sched 17:35:51Z 30/11); summary tự ghi sai nhãn thành "Run 236 (03:35:51 +07)". **KHÔNG phải hồ sơ giả** — T7 KHÔNG gọi nó là giả, KHÔNG trích message, KHÔNG dùng nó làm nguồn cho bất kỳ verdict nào. Verdict run 238 (§1) dựa trên **job_runs + scheduler.events — hai nguồn khớp nhau** (TIMEOUT; finished 1796103826; timeout event eid 12834 @1796103826.780; dispatch run 239 eid 12835 @1796103826.819 ngay sau đó).

### §0.2. ĐÍNH CHÍNH CỦA CHÍNH T7 TRONG LƯỢT NÀY (2 lỗi đếm, đã sửa trước khi viết LIMITS — appendix chạy lại ALL PASS)

- **Lỗi 1 — đếm flag sched-based:** bản nháp appendix ghi sched-based = 8 (suy từ 8 đợt 225, trừ 8d3c3cb4, cộng run 238) — SAI: 8d3c3cb4 KHÔNG hề flag theo sched (flag sched của nó là −498 s), nên số đúng là **9 = 8 + 1 (run 238, +457 s)**. Dispatch-based GIỮ 4. Lỗi chỉ ở kỳ vọng viết tay trong check, dữ liệu DB đúng; đã sửa check, chạy lại: **80 PASS / 0 FAIL**.
- **Lỗi 2 — s2s đợt 225:** bản nháp dùng nhầm timestamp FP-33 (02:41:54.421) làm FP-31, cho s2s 225 = 1.580,320 s — SAI. FP-31 đúng là eid 12760, succeeded 00:41:54.596 → s2s 225 = **1.580,495 s** (vượt 1.580 s 0,495 s). Đã sửa, chạy lại ALL PASS. Kết luận điều tra KHÔNG đổi (s2s vẫn lật verdict ở 225/226, không lật ở 224) — chỉ đổi số.
- **(q) neo của brief đợt 226 là ĐÚNG** (T10-226 257→258; điều phối-226 = 259; parent-226 259→260 — xem §11). Bản giả ghi 260→261/262/262→263 là SAI +2 — KHÔNG dùng. T7-226 gốc cũng khẳng định neo này (đối chiếu §11).

## §1. Verdict run 238 — TIMEOUT; CA #56 KHÔNG TÍNH (theo luật cf-cuối) — NHƯNG NHẠY VỚI CƠ CHẾ VIẾT-LẠI

- Run 238: rid `2b7decfc-2107-4c11-831a-0413e0556abe`; sched 1796092551 = **02:35:51Z** (cron 09:35 +07 01/12); status **TIMEOUT** (không phải FAILED); finished 1796103826 = **05:43:46Z** (475 s SAU budget-end 1796103351 = 05:35:51Z — cũng là hạn cứng đợt 225); attempt 1; `worker_execution_timed_out` true; final gen post-#171 (requeue #171 05:24:50Z; gen lúc mở đợt là post-#169 — gen đổi 2 lần qua 2 reboot #170 03:19:50Z + #171 05:24:01Z; run 238 trải qua **2 reboot trong một đợt** — lần đầu kể từ run 236 đợt 224).
- Dispatch-gốc: eid 12790 dispatched 1796093008.222 (+457 s sau sched — trễ vì run 237 TIMEOUT 02:43:28Z); claimed lúc mở = 1796093008 (= dispatch, không +1 s, snapshot T7-225).
- Requeue: **#170 03:20:40Z** (eid 12800–12802, +50 s sau btime #170); **#171 05:24:50Z** (eid 12827–12829, +49 s sau btime #171). started-cuối 1796102689 = 05:24:49Z (reattach #171).
- Timeout event: eid 12834 @1796103826.780; dispatch run 239 eid 12835 @1796103826.819 (0,039 s sau đó). **Hai nguồn khớp: job_runs + events.** Terminal-signal run 238 tồn tại, created_at_utc 1796103826 = finished (chỉ dùng metadata, xem §2c).
- **CA #56 — áp dụng luật cf-cuối:**
  - cf-cuối = finished − claimed-cuối = 1796103826 − 1796103808 = **18 s < 60** — **CA #56 KHÔNG TÍNH (TIMEOUT)**.
  - claimed-cuối 1796103808 = 05:43:28Z = claimed-gốc + **10.800 s CHÍNH XÁC** (lần thứ 2 liên tiếp — run 237 cũng +10.800 đúng; xem §6).
  - **NHẠY CẢM — verdict LẬT theo cơ chế viết-lại-cuối (KHÁC CA #55):** nếu claimed dừng ở dispatch (1796093008) thì cf = 10.818 s (≥ 60) — CA TÍNH; nếu claimed = reattach #171 (1796102689) thì cf = 1.137 s (≥ 60) — CA TÍNH; chỉ claimed-cuối 1796103808 mới cho cf 18 s < 60. **Lần đầu tiên kể từ CA #50, verdict CA bị quyết định bởi lần viết-lại-không-event cuối cùng.**
  - **Tiền lệ CA #50 (đợt 220):** parent áp luật máy móc — KHÔNG TÍNH khi cf-cuối < 60 dù cơ chế viết-lại làm giảm cf. **Đề xuất của T7: CA #56 KHÔNG TÍNH + ghi nhạy cảm đầy đủ cho parent phán ở §14.2-226.** T7 KHÔNG tự đổi luật.
  - **→ Họ CA cộng dồn GIỮ 49 = 26S/15T/8F.**
  - Run 238: KHÔNG flag claimed-vượt-kết-thúc-theo-lịch theo dispatch (+0 s — claimed-cuối = dispatch + 10.800 đúng) nhưng **FLAG theo sched (+457 s)** — xem §3.
- **SUCCEEDED chain: GIỮ 0** (run 234 T, run 235 T, run 236 F, run 237 T, run 238 T — không có S nào để đứt thêm).
- **Lưu ý về bản ghi c3b94057 (xem §0.1):** T7 KHÔNG dùng terminal-signal message làm nguồn.

## §2. Run 237 — TIMEOUT; CA #55 TÍNH (nhắc lại, parent (p)-225 BẢN PARENT đã phán)

- Run 237: rid `76b53138-b6a4-4d94-8271-252f141a76cc`; sched 1796081751 = 23:35:51Z 30/11/2026; status **TIMEOUT**; finished 1796093008 = 02:43:28Z; cf-cuối 312 s ≥ 60 — **CA #55 TÍNH** (parent (p)-225 BẢN PARENT đã phán; họ CA lúc đó 48 → 49).

## §3. Cửa sổ CA 7 ngày [1795498551, 1796103351] — CHUỖI cf-cuối (luật verdict)

- 57 run, 56 đã xong, span 604.800 s. Bảng 57 dòng lấy tươi từ muse.db (`scheduler.job_runs`, job `vcut-build-loop`); kiểm đối chiếu từng dòng với appendix225.py (56 run trùng khớp từng số; chỉ 8d3c3cb4 ra + run 239 thêm + run 238 cập nhật finished). Claimed-gốc: 238→1796093008 (dispatch eid 12790, kế thừa T7-225); 239→1796103826 (dispatch eid 12835, tươi); các run còn lại ORIG = claimed-cuối. Tổng cf-cuối toàn cửa sổ = 10.162 (đã đối chiếu bằng tính trực tiếp từ bảng tươi trong appendix226.py).
- **Chuỗi A — cf-cuối (LUẬT VERDICT (n)-211, theo (n1)-218): 36 dòng, 15S/13T/8F, tổng 8.741.** Chuyển từ T7-225: 8d3c3cb4 RA (SUCCEEDED, cf 110) (−1S); run 238 vào nhưng cf 18 < 60 (không thuộc chuỗi A) → 37 − 1 + 0 = 36 dòng; 8.851 − 110 + 0 = 8.741 ✓ (tính độc lập từ bảng tươi, khớp chuyển đổi).
- Cross-check cơ học (gồm cancelled — KHÔNG phải luật, chỉ để đối chiếu): 37 dòng, 15S/13T/8F/1C, tổng 9.873.
- **Bảng bảo vệ — flag claimed-cuối vượt thời điểm kết thúc theo lịch > 60 s** (màn theo dõi, không phải luật verdict):
  - Theo dispatch (claimed-cuối − (dispatch+10.800) > 60): **4 run** — sched 1795736151 (+116), 1795757751 (+71), 1795790151 (+75), 1795919751 (+180); tất cả đều là TIMEOUT. GIỮ 4 so với 225 (8d3c3cb4 ra không flag; run 238 vào không flag, +0 s).
  - Theo sched (claimed-cuối − (sched+10.800) > 60): **9 run** — 4 run trên (với giá trị sched: +346, +71, +75, +679) + 1795908951 (+358), 1795930551 (+944), run 235 (+104), run 237 (+145) **và run 238 (+457)**. TĂNG 8 → 9 so với 225 (run 238 vào +1; xem đính chính §0.2 lỗi 1).
  - Run 238: KHÔNG flag theo dispatch (+0 s); **FLAG theo sched (+457 s)**. Run 237: KHÔNG flag theo dispatch (+1 s); FLAG theo sched (+145 s). Run 236: KHÔNG flag cả hai cách (−358/−29). Run 234: KHÔNG flag cả hai cách (−401/−176). Run 233: KHÔNG flag (+1/+1).
- **LƯU Ý (F-219-T7-1, xem §7): span cửa sổ này = 604.800 s CHÍNH XÁC (min = max − 604.800) — nhưng đó chỉ là trùng hợp một-vào-một-ra (1 prune + 1 thêm); mô hình "min = max − 604.800" đã BỊ BÁC ở 221 và KHÔNG được phục hồi.**

## §4. Báo cáo cho MỌI run (theo (r)-219: dispatch, kết thúc theo lịch, kết thúc thật, claimed-cuối, cf-cuối)

- Bảng đầy đủ 57 run trong cửa sổ nằm ở appendix226.py §S1 (bảng W) + §S3 (bảng DISP); dưới đây là các run liên quan trực tiếp đợt 225–226 (giờ Z, epoch s):
  - **Run 235** (sched 1796060151 = 17:35:51Z 30/11): dispatch 1796060255 (+104 — trễ vì run 234 FAILED 17:37:35Z); kết thúc theo lịch 1796070951 (20:35:51Z 30/11 — cũng là hạn cứng đợt 222); kết thúc thật 1796071280 (20:41:20Z, TIMEOUT, +329 s sau lịch); claimed-cuối 1796071055 (20:37:35Z); cf-cuối 225. Flag: không theo dispatch (0 s); FLAG theo sched (+104 s). **CA #53 TÍNH (TIMEOUT).**
  - **Run 236** (sched 1796070951 = 20:35:51Z 30/11): dispatch 1796071280 (+329 — trễ vì run 235 TIMEOUT 20:41:20Z); kết thúc theo lịch 1796081751 (23:35:51Z 30/11 — cũng là hạn cứng đợt 223); kết thúc thật 1796081895 (23:38:15Z, FAILED, +144 s sau lịch); claimed-cuối 1796081722 (23:35:22Z); cf-cuối 173. Flag: không (−358/−29). **CA #54 TÍNH (FAILED).**
  - **Run 237** (sched 1796081751 = 23:35:51Z 30/11): dispatch 1796081895 (+144 — trễ vì run 236 FAILED 23:38:15Z); kết thúc theo lịch 1796092551 (02:35:51Z 01/12 — cũng là hạn cứng đợt 224); kết thúc thật 1796093008 (02:43:28Z, TIMEOUT, +457 s sau lịch); claimed-cuối 1796092696 (02:38:16Z); cf-cuối 312. Flag: không theo dispatch (+1 s); FLAG theo sched (+145 s). **CA #55 TÍNH (TIMEOUT).**
  - **Run 238** (sched 1796092551 = 02:35:51Z 01/12): dispatch 1796093008 (+457 — trễ vì run 237 TIMEOUT 02:43:28Z); kết thúc theo lịch 1796103351 (05:35:51Z 01/12 — cũng là hạn cứng đợt 225); kết thúc thật 1796103826 (05:43:46Z, TIMEOUT, +475 s sau lịch); claimed-cuối 1796103808 (05:43:28Z); cf-cuối **18**. Flag: không theo dispatch (+0 s); FLAG theo sched (+457 s). **CA #56 KHÔNG TÍNH (đề xuất — parent phán; xem §1).**
  - **Run 239** (sched 1796103351 = 05:35:51Z 01/12): dispatch 1796103826 (+475 — trễ vì run 238 TIMEOUT 05:43:46Z); kết thúc theo lịch 1796114151 (08:35:51Z 01/12 — cũng là hạn cứng đợt 226); **đang chạy** (started 1796103826 = 05:43:46Z; claimed 1796103827 = dispatch + 1 s); **KHÔNG PHÁN** — snapshot cho T7-227.

## §5. (m) THÔ — #171 (mới, cho T2-227) + #170 (mang theo)

- **#171 MỚI: 48,828 / 48,895 / 48,958** (ms từ btime 1796102641 tới 3 event requeue eid 12827–12829: requeued 05:24:49.828Z, dispatched 05:24:49.895Z, reattached 05:24:49.958Z — requeue sớm hơn #170 ~1,5 s). Cho T2-227.
- **#170 mang theo: 50,346 / 50,417 / 50,453** (eid 12800–12802, snapshot T7-225 — tính lại từ timestamp tươi, khớp từng ms).
- #169 mang theo 44,203/44,339/44,605 (T7-225); #168 mang theo 44,255/44,373/44,473 (T7-224).
- #170 sống 7.451 s; #169 sống 7.271 s; #168 sống 7.238 s — ba boot liên tiếp đều sống ~7,2–7,5 nghìn giây (~2 giờ), mẫu reboot ~2 giờ/lần vẫn giữ.

## §6. F-218-T7-1 — trường hợp thứ 10 viết-lại-không-event; LẦN ĐẦU LẬT VERDICT CA

- Run 238 claimed-cuối 1796103808 (05:43:28Z) **KHÔNG có event nào** (gần nhất: FP-36 reconciled 05:41:54.039Z, −94 s; timeout eid 12834 05:43:46.780Z, +19 s; dispatched run 239 05:43:46.819Z, +19 s) — trường hợp thứ 10.
- **Hệ quả cho verdict đợt này — NHẠY (KHÁC CA #55):** không có viết-lại-cuối, claimed run 238 dừng ở dispatch (1796093008) thì cf-cuối = 10.818 s (≥ 60) — CA #56 TÍNH; thậm chí claimed = reattach #171 (1796102689) thì cf = 1.137 s — verdict NHẠY với cơ chế (giống CA #50, KHÁC CA #51/#52/#53/#54/#55).
- **10/10 run mới nhất đều viết-lại-không-event lúc kết-thúc/timeout/failed** (228: +2.271 s; 229: +54 s; 230: +1.730 s; 232: +494 s; 233: +5.021 s; 234: +942 s; 235: +4.892 s; 236: +997 s; 237: +4.732 s; 238: +1.119 s sau reattach cuối); run 231 (cancelled) KHÔNG bị viết lại — chỉ kết-thúc/timeout/failed mới viết.
- **MỚI — manh mối cơ chế mạnh lên:** claimed-cuối run 238 = claimed-gốc + 10.800 s CHÍNH XÁC — **lần thứ 2 liên tiếp** (run 237 cũng +10.800 đúng). Giả thuyết: claimed-cuối = dispatch + 10.800 theo luật (đẩy tới đúng budget-end tính từ dispatch), không phải tự nhiên. Call site vẫn mở (cần code/host-side); giả thuyết dẫn đầu không đổi: đường kết-thúc/timeout phía worker viết lại claimed.

## §7. F-219-T7-1 — prune TIẾN ở vcut (8d3c3cb4 đã prune — dự báo đúng lần 4); các bảng khác net 0

- job_runs vcut vẫn 57 run [1795498551, 1796103351]; run 8d3c3cb4 (sched 1795487751, min cũ) **ĐÃ BỊ PRUNE** — dự báo T7-225 đã xảy ra, **lần thứ 4 liên tiếp**; chỉ thêm run 239. Run 174/175 vẫn mất. appendix226.py giờ là bản lưu DUY NHẤT cập nhật của cửa sổ (kế thừa appendix225).
- Span vcut = 604.800 s CHÍNH XÁC — mô hình "min = max − 604.800" lại ĐÚNG về số học đợt này, NHƯNG đây chỉ là trùng hợp một-vào-một-ra; mô hình đã BỊ BÁC và KHÔNG được phục hồi. Đợt này run ở max−604.800 (6d832bfb, sched 1795498551) SỐNG — ủng hộ luật "<" lần thứ 4.
- Hai luật max-based — "<=" đúng 2 đợt (221, 223), sai 4 đợt (222, 224, 225, 226); "<" đúng 4 đợt (222, 224, 225, 226), sai 2 đợt (221, 223) — "<" DẪN TRƯỚC 4–2 NHƯNG mẫu chỉ 6 đợt, KHÔNG PHỤC HỒI MÔ HÌNH NÀO; cơ chế prune (theo thời gian? theo lần tạo run mới của từng bảng? theo created_at? chạy riêng từng bảng, không đồng bộ?) VẪN CHƯA XÁC ĐỊNH.
- heartbeat 308 run [1795501250, 1796104250] span 603.000 s (was 308 [1795492250, 1796095250]): min +9.000 s, max +9.000 s — cân bằng, +0 ròng (5 mới − 5 prune); DR 145 run [1795503600, 1796104800] span 601.200 s (was 145 [1795492800, 1796094000]): min +10.800 s (3 slot), max +10.800 s (3 slot) — +0 ròng (3 mới − 3 prune).
- events 2187 dòng (was 2187; +0 ròng), min_eid 10655 (was 10616, +39), max_eid 12841 (was 12802, +39) — 39 mới − 39 prune = +0.
- terminal_signals 54 dòng (was 54) [1795508037, 1796103826]: min +9.874 s (signal 8d3c3cb4 bị prune) + 1 mới nhất (signal run 238 @1796103826) = 54 — COUNT KHÔNG ĐỔI (1 mới − 1 prune). Hàng c3b94057 (bản ghi THẬT của run 235, chỉ sai nhãn summary — xem §0.1) vẫn được đếm, nội dung KHÔNG dùng.
- Hướng xử lý (đề xuất cho parent — không đổi): (1) tiếp tục chuỗi appendix làm archive duy nhất; (2) họ CA cộng dồn (49) chỉ mang theo bằng số học, không tính lại từ DB được nữa — đã khóa từ 219; (3) nếu parent muốn archive bền hơn, cần snapshot định kỳ job_runs ra đĩa (quyết của parent, T7 không tự làm); (4) T7-227 tiếp tục theo dõi min mới bảng (DỰ BÁO: 6d832bfb (sched 1795498551, min hiện tại) có thể bị prune trước/khi T7-227 kiểm — kiểm chứng được).

## §8. OUTAGE — ĐÁNH GIÁ KÉP + ĐIỀU TRA LỆCH PHƯƠNG PHÁP (nợ (r)(1)-225 — NGUYÊN NHÂN ĐÃ TÌM RA)

- Events đợt 226 (đến cutoff dispatch run 239 05:43:46Z): 46 event (eid 12790–12835); 17 nhóm (1 dispatched đơn [12790] + 13 reconciled-triple + 2 requeue-triple [12800–12802, 12827–12829] + 1 reconciled đơn [12830] + 1 mở [12834, 12835]); 16 gap theo phương pháp chuẩn appendix209 (last-to-first).
- **Gap max = 1.579,750 s (HB 04:15:34 → FP-35 04:41:54)** — dưới ngưỡng 1.580 s với biên **0,250 s**, dưới ngưỡng 1.600 s với biên **20,250 s**. Kiểm chứng độc lập bằng SQL lag(): max gap liên tiếp = **1.579,750033 s** — khớp.
- **ĐÁNH GIÁ KÉP: 0 gap vượt 1.580 s VÀ 0 gap vượt 1.600 s — KHÔNG CÓ OUTAGE MỚI, KHÔNG CÓ OUTAGE GIẢ DƯỚI CẢ HAI NGƯỠNG.**
- **Gap max KHÔNG rơi vào vùng tranh chấp 1.580–1.600 s THEO PHƯƠNG PHÁP CHUẨN (1.579,750 < 1.580) — hai ngưỡng ĐỒNG Ý: không outage.**
- **Biên an toàn:** dưới 1.580 s là 0,250 s — rộng hơn đợt 225 (0,013 s) gấp ~19 lần; thứ tự biên hẹp 7 đợt gần nhất: 225: 0,013 s; 220: 0,024 s; 222: 0,089 s; 221: 0,103 s; **226: 0,250 s**; 224: 0,631 s; 223: 0,679 s. FP-35 chỉ cần dispatch trễ thêm 250 ms là cửa sổ này đã ghi một "outage" giả (dưới 1.580 s; dưới 1.600 s vẫn an toàn 20,250 s). **T7 KHÔNG tự đổi ngưỡng** — ngưỡng CHƯA NGÃ NGŨ theo (a)-225 BẢN PARENT; T7-227 tiếp tục đánh giá kép.
- Gap thứ 2 lớn nhất: 1.273,638 s = reattach #170 → FP-34 03:41:54; gap 661,081 s = reattach #171 → reconciled 05:35:51Z (mốc budget-end run 238); gap 555,616 s = HB 05:15:34 → requeue #171 05:24:49 (cùng mẫu gap 306,178 s HB→requeue #170 đợt này, 228,976 s đợt 225, 191,059 s đợt 224); 2 reboot trong cửa sổ (#170 03:19:50Z, #171 05:24:01Z), 0 slot mất — xem §10. Không còn hiện tượng FP chạy 2 run (FP-34/35/36 mỗi slot 1 run duy nhất).

### §8.1. ĐIỀU TRA LỆCH PHƯƠNG PHÁP — BỐN CÁCH ĐỌC CHO CÙNG CẶP HB 04:15:34 → FP-35 04:41:54

| Cách đọc | Công thức | Giá trị | So với 1.580 s |
|---|---|---|---|
| **last-to-first (CHUẨN appendix209)** | FP reconciled − HB succeeded | **1.579,750 s** | dưới 0,250 s |
| first-to-first | FP reconciled − HB reconciled | 1.579,901 s | dưới 0,099 s |
| succeeded-to-succeeded | FP succeeded − HB succeeded | 1.580,175 s | **VƯỢT 0,175 s** |
| nominal (sched-to-sched; "finished-to-finished" của T7-225) | FP sched − HB sched | 1.580,000 s | **CHÍNH XÁC tại ngưỡng** |

- **NGUYÊN NHÂN ĐÃ TÌM RA: f2f − l2f = 0,151 s = ĐÚNG ĐỘ DÀI EVENT HB** (succeeded − reconciled của nhóm HB 04:15:34 = 1796098534.282 − 1796098534.131 = 0,151 s). **s2s − l2f = 0,424 s = ĐÚNG ĐỘ DÀI EVENT FP-35** (succeeded − reconciled = 1796100114.456 − 1796100114.032 = 0,424 s). Lệch phương pháp KHÔNG phải nhiễu đo thời gian — là hệ quả định nghĩa: mỗi cách đọc cộng thêm độ dài một event vào khoảng trống thật (last-to-first).
- **Kiểm chứng xuyên đợt (tính lại từ appendix224/225 trên đĩa):** đợt 224: f2f − l2f = 0,405 s = HB 22:15:34 duration (1796076934.729 − 1796076934.324); đợt 225: f2f − l2f = 0,127 s = HB 00:15:34 duration (1796084134.101 − 1796084133.974) — **KHỚP CẢ HAI ĐỢT**. Ba đợt liên tiếp, chênh lệch luôn bằng đúng độ dài event của nhóm trước.
- **Succeeded-to-succeeded cũng lật verdict ở 2/3 đợt:** đợt 225: s2s = FP-31 succeeded 00:41:54.596 − HB succeeded 00:15:34.101 = **1.580,495 s** (VƯỢT 1.580 s 0,495 s); đợt 224: s2s = FP-29 succeeded 22:41:54.659 − HB succeeded 22:15:34.729 = 1.579,930 s (dưới 1.580 s) — s2s chỉ lật verdict ở 225/226, không lật ở 224.
- **Nominal là SUY BIẾN, luôn đúng 1.580,000 s:** khoảng danh nghĩa giữa slot HB (:15:34) và slot FP kế tiếp (:41:54) = 26 phút 20 s = 1.580 s theo thiết kế lịch — bất kể event thật chạy lúc nào. Cách đọc "finished-to-finished" của T7-225 dùng mốc .000 (giờ slot) nên luôn cho 1.580,000 s, mang **0 thông tin** về sức khỏe scheduler.
- **Kết luận + đề xuất (parent phán ở §14.2-226):**
  1. **GIỮ last-to-first làm CHUẨN DUY NHẤT** — đo đúng khoảng trống thật (cuối hoạt động trước → đầu hoạt động sau), khớp SQL lag() trên event liên tiếp; là định nghĩa duy nhất mà "gap" có nghĩa là im lặng.
  2. first-to-first chỉ THAM KHẢO (đo khoảng trống + độ dài nhóm trước).
  3. **LOẠI finished-to-finished dạng nominal/sched-to-sched** — suy biến, luôn đúng 1.580,000 s, 0 thông tin.
  4. **KHÔNG DÙNG succeeded-to-succeeded** — đo khoảng trống + độ dài nhóm sau, không phải gap.
  5. Nếu parent muốn giữ ngưỡng 1.580 s, cần **khóa định nghĩa last-to-first bằng văn bản** — biên 13 ms đợt 225 đã cho thấy verdict đổi được nếu không khóa.
  6. Dưới ngưỡng 1.600 s, cả bốn cách đọc đều đồng ý không outage ở cả 3 đợt 224/225/226 (biên nhỏ nhất 19,886 s đợt 225) — tranh chấp ngưỡng chỉ ảnh hưởng verdict khi dùng 1.580 s.

## §9. W1 — 0 lần ghi trong W1 (T4-226 chưa mở cửa nào lúc T7 viết)

- T4-226 ĐÃ MỞ thư mục (round226-t4) nhưng **chưa mở cửa W1 nào** lúc T7 làm việc (kiểm marker 3 đường `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round226-t4/W1-ACTIVE` lúc 06:09Z + 06:12:39Z + 06:17:01Z — sạch cả 3 đường, cả 3 lần).
- T7 gate-check tươi 3 đường marker trước mỗi lần ghi: **06:12:39Z (trước khi tạo thư mục round226-t7) — sạch; 06:13Z (trước khi chạy appendix226.py) — sạch; 06:17:01Z (trước khi ghi LIMITS này) — sạch.** Mọi lần ghi đều có gate-check tươi và ngoài cửa W1.
- **Bài học F-222-T7-1 đã áp dụng:** gate-check đi kèm điều kiện dừng ghi (`test ! -e marker && write`), không bao giờ dùng `;` nối lệnh ghi sau lệnh kiểm.
- Nếu T4-226 mở cửa W1 sau thời điểm này, T7 đã đóng cờ — các lần ghi sau (nếu có) phải gate-check lại. Vi phạm W1 của các luồng khác (nếu có) là việc của T4-226/T9-226 — T7 không phán.

## §10. Trạng thái các luồng khác (kiểm trên đĩa ~06:17Z)

- **Đã mở 11 thư mục luồng đợt 226** trong hidden_files (P1, P2, P3, P4, T01, T2, T4, T5, T56, T7 luồng này, T9) + 1 thư mục `round226-parent` (giả mạo — KHÔNG dùng); **chỉ T01-226 đã đóng cờ** trong docs/ lúc kiểm (LIMITS 11.812 B / `ec209a92` + .done 288 B + paths 3 entry — parent đã xác minh); các luồng còn đang làm việc (hạn cờ ~08:00Z). T8 chưa có dấu vết trên đĩa lúc kiểm; T10-226 đối chiếu sau.
- T4-226: đo yên #93 trên boot #171 (chưa mở cửa W1 lúc kiểm — xem §9); T2-226: (m) #169/#170 FINAL + ENOSPC; T56-226: watcher-226 + POSTBOOT #171 (PASS 06:05:52Z) + prune 97 phần 2; T5-226: verdict chính thức replay #170 + kiểm lại token_usage (nợ (r)(8)-225).
- Chờ push 204–225 = **285/719/667/641** (theo (r)-225 BẢN PARENT). **KHÔNG PUSH.**

## §11. Chuỗi + (q) neo + đối chiếu T7-226 gốc

- Họ CA cộng dồn: **GIỮ 49 = 26S/15T/8F** (CA #56 KHÔNG TÍNH — run 238 TIMEOUT, cf-cuối 18 < 60; CA #55 TÍNH theo (p)-225 BẢN PARENT).
- SUCCEEDED chain: **GIỮ 0** (run 234 T, run 235 T, run 236 F, run 237 T, run 238 T).
- Slot-lành chain: **đề xuất 6 → 7** (cửa sổ T7-226 lành hoàn toàn: HB 6/6, DR 3/3, FP 3/3; parent (a)-225 BẢN PARENT đã chấp nhận 5 → 6). Lũy kế HB 813 → 819; DR 476 → 479.
- Max gap: 1.579,987 s (225, không outage — sát 0,013 s) → **1.579,750 s (226, không outage dưới CẢ HAI ngưỡng theo phương pháp chuẩn — sát 0,250 s dưới 1.580 s / 20,250 s dưới 1.600 s; ĐIỀU TRA: first-to-first = 1.579,901 s; succeeded-to-succeeded = 1.580,175 s VƯỢT 1.580 s; nominal = 1.580,000 s — xem §8.1)**; ngưỡng CHƯA NGÃ NGŨ theo (a)-225 BẢN PARENT (đánh giá kép — xem §8).
- (m): **#171 THÔ 48,828/48,895/48,958** (cho T2-227); #170 mang theo 50,346/50,417/50,453; #169 mang theo 44,203/44,339/44,605; #168 mang theo 44,255/44,373/44,473.
- **(q) neo cho T10-226 — BRIEF ĐÚNG: T10-226 trước 257 → sau 258; điều phối-226 = 259; parent-226 trước 259 → sau 260.** Căn cứ: parent-225 sau = 257 (§14.2-225 (q) BẢN PARENT); T10-226 trước 257 = parent-225 sau 257 (quy tắc: T10-N trước = parent-(N−1) sau, rồi +1 mỗi bước chuyển giao). Bản giả ghi 260→261/262/262→263 SAI +2 — KHÔNG dùng.
- Tổng điền sẵn / đợt sạch / ngưỡng OUTAGE CHƯA NGÃ NGŨ theo (k)/(s)-225 BẢN PARENT — T7 không khẳng định narrative nào. Đợt 225 SẠCH (thứ 20) theo (s)-225 BẢN PARENT.
- **ENOSPC — GHI NHẬN MÂU THUẪN, KHÔNG PHÁN:** (p)-225 BẢN PARENT chấp nhận chuỗi 72 → 73 → 74; narrative đối trọng (69 → 70) tồn tại trong MEMORY.md — T7 ghi cả hai, để parent/T2-226 phán. Các giá trị khác của (p) không tranh chấp: tổng tập chưa-xác-định 16 → 17 → 18, chuỗi liên tiếp 6 → 7 → 8 (#162–#169), quy tắc prefreeze tái khẳng định.
- DECODE: **F-225-P4-4 VI PHẠM → chuỗi DECODE riêng 3 → 4** (theo (f)-225 BẢN PARENT; nền đã đính chính: sau đợt 224 chuỗi là 3, không phải 4).
- F-218-T7-1 (điều tra thêm): run 238 là trường hợp thứ 10 viết-lại-không-event; **LẦN ĐẦU verdict CA NHẠY với cơ chế** (không có viết-lại, CA #56 TÍNH) — xem §6. **MỚI:** claimed-cuối = claimed-gốc + 10.800 s CHÍNH XÁC, lần thứ 2 liên tiếp (237, 238).
- F-219-T7-1 (điều tra thêm): prune TIẾN ở vcut (8d3c3cb4 bị prune — dự báo T7-225 đã xảy ra, lần thứ 4 liên tiếp); các bảng khác net 0. Mô hình biên retention VẪN CHƯA XÁC ĐỊNH ("<" dẫn 4–2, mẫu 6 đợt — không phục hồi mô hình nào) — xem §7.
- Boot #171 MỚI 05:24:01Z (btime 1796102641, T7 kiểm độc lập: btime + boot_id + /proc/1 mtime); #170 chết ~05:24:01Z (sống 7.451 s); **run 238 trải qua 2 reboot trong một đợt** (#170 + #171); run 239 mở trên #171, đang chạy — snapshot cho T7-227.
- **BẢN GHI DB c3b94057 (xem §0.1):** bản ghi TIMEOUT THẬT của run 235, chỉ sai nhãn summary — T7 KHÔNG gọi là giả, KHÔNG trích message, KHÔNG dùng làm nguồn; verdict run 238 dựa trên job_runs + events.
- **ĐỐI CHIẾU T7-226 GỐC — 0 LỆCH.** Mọi số T7-226 gốc đưa ra đều được bản REDO tra lại độc lập từ DB tươi và khớp từng số: run 238 TIMEOUT 05:43:46Z / claimed-cuối 05:43:28Z / cf-cuối 18 s; CA #56 KHÔNG TÍNH + họ CA GIỮ 49 + SUCCEEDED GIỮ 0; max gap 1.579,750 s + biên 0,250/20,250 s + SQL lag() 1.579,750033 s; f2f − l2f = 0,151 s = HB duration (224: 0,405 s; 225: 0,127 s); finished-to-finished suy biến 1.580,000 s; slot-lành 6 → 7 (HB 813→819, DR 476→479, FP 3/3); (m) #170 50,346/50,417/50,453 + #171 48,828/48,895/48,958; (q) neo 257→258/259/259→260; cửa sổ 57 run / tổng cf-cuối 10.162 / chuỗi A 36 dòng 15S/13T/8F tổng 8.741 / 8d3c3cb4 đã prune. **Phần bổ sung duy nhất của bản REDO:** succeeded-to-succeeded (1.580,175 s đợt 226 / 1.580,495 s đợt 225 — cả hai VƯỢT 1.580 s) + bảng xếp hạng biên an toàn 7 đợt + 2 đính chính của chính T7 (§0.2).
- **SỰ CỐ NGUỒN TRONG LƯỢT NÀY:** T7-226 gốc dừng đúng luật vì sóng lật thứ 6 (05:48–05:50Z) lật cả 7 nguồn; sóng thứ 7 (05:54–06:02Z) lật tiếp; parent khôi phục xong 06:05:04Z. Bản REDO kiểm lại toàn bộ 7 nguồn trên đĩa lúc mở + trước khi viết — **KHỚP, ổn định** trong lúc làm việc. GAP đổi md5 một lần trong lúc làm việc do append §153 HỢP PHÁP của T01-226 (06:13Z, xem §0) — không phải lật nguồn.
- **Đính chính của chính T7 trong lượt này:** appendix226.py chạy lần đầu **78 PASS / 2 FAIL** (06:14Z) — 2 lỗi đếm của chính T7 (§0.2: flag sched-based 8→9; s2s đợt 225 dùng nhầm timestamp FP-33) — đã sửa và chạy lại: **80 PASS / 0 FAIL — ALL PASS** (06:17Z). Mọi số trong LIMITS này dùng bản đã kiểm.
- **W1: T7 0 lần ghi trong W1** — gate-check tươi trước mỗi lần ghi (xem §9); T4-226 chưa mở cửa nào lúc T7 viết.
- T7 đóng cờ.

## Verdict

- **Run 238: TIMEOUT (05:43:46Z, 475 s sau budget-end). CA #56: KHÔNG TÍNH theo luật cf-cuối (cf-cuối 18 s < 60) — ĐỀ XUẤT, parent phán ở §14.2-226; NHẠY: không có viết-lại-cuối, CA #56 TÍNH (tiền lệ CA #50: áp luật máy móc). Họ CA GIỮ 49 = 26S/15T/8F. SUCCEEDED chain GIỮ 0.**
- **Run 237: TIMEOUT (02:43:28Z). CA #55: TÍNH (parent (p)-225 BẢN PARENT đã phán).**
- **KHÔNG CÓ OUTAGE MỚI, KHÔNG CÓ OUTAGE GIẢ DƯỚI CẢ HAI NGƯỠNG (phương pháp chuẩn): max gap 1.579,750 s — dưới 1.580 s là 0,250 s, dưới 1.600 s là 20,250 s; gap không rơi vào vùng tranh chấp 1.580–1.600 s theo phương pháp chuẩn nên hai ngưỡng đồng ý. Slot-lành: đề xuất chuỗi 6 → 7 (HB 6/6, DR 3/3, FP 3/3). Ngưỡng CHƯA NGÃ NGŨ theo (a)-225 BẢN PARENT — T7-227 tiếp tục đánh giá kép.**
- **ĐIỀU TRA LỆCH PHƯƠNG PHÁP — NGUYÊN NHÂN ĐÃ TÌM RA (nợ (r)(1)-225, xem §8.1): f2f − l2f = độ dài event của nhóm trước (đợt 226: 0,151 s = HB duration; 224: 0,405 s; 225: 0,127 s — khớp cả 3 đợt); s2s − l2f = độ dài event của nhóm sau (FP-35: 0,424 s). Bốn cách đọc cho cùng cặp HB→FP: l2f 1.579,750 s / f2f 1.579,901 s / s2s 1.580,175 s (VƯỢT 1.580 s) / nominal 1.580,000 s (SUY BIẾN, luôn đúng 1.580,000 s). ĐỀ XUẤT: GIỮ last-to-first làm chuẩn duy nhất; first-to-first chỉ tham khảo; LOẠI finished-to-finished dạng nominal; KHÔNG DÙNG succeeded-to-succeeded; khóa định nghĩa last-to-first bằng văn bản nếu giữ ngưỡng 1.580 s.**
- **(m) #171 THÔ 48,828/48,895/48,958 (cho T2-227 — requeue sớm hơn #170 ~1,5 s); #170 mang theo 50,346/50,417/50,453.**
- **F-218-T7-1: trường hợp thứ 10 viết-lại-không-event (run 238, 05:43:28Z, +1.119 s sau reattach cuối) — LẦN ĐẦU verdict CA NHẠY với cơ chế (không có viết-lại, cf vẫn 10.818 s ≥ 60). MỚI: claimed-cuối = claimed-gốc + 10.800 s chính xác, lần thứ 2 liên tiếp.**
- **F-219-T7-1: prune TIẾN ở vcut (8d3c3cb4 bị prune — dự báo T7-225 đã xảy ra, lần thứ 4 liên tiếp); các bảng khác net 0. Mô hình "min = max − 604.800" KHÔNG được phục hồi ("<" dẫn 4–2, mẫu 6 đợt).**
- **Boot #171 MỚI 05:24:01Z (btime 1796102641, T7 kiểm độc lập); #170 chết 05:24:01Z (sống 7.451 s); run 238 trải qua 2 reboot trong một đợt; POSTBOOT #171 PASS 06:05:52Z (T56); run 239 đang chạy trên #171, dispatch trễ +475 s.**
- **BẢN GHI DB c3b94057 (xem §0.1): bản ghi TIMEOUT THẬT của run 235, chỉ sai nhãn summary — T7 KHÔNG gọi là giả, KHÔNG trích message, KHÔNG dùng làm nguồn; parent (h)-224 BẢN PARENT đã đính chính nhãn.**
- **(q) neo: T10-226 trước 257 → sau 258; điều phối-226 = 259; parent-226 trước 259 → sau 260 (brief đúng; bản giả +2 là sai — xem §0.2/§11).**
- **ĐỐI CHIẾU T7-226 GỐC: 0 LỆCH — mọi số khớp từng số; bổ sung duy nhất của bản REDO là s2s + bảng biên an toàn + 2 đính chính (§0.2).**
- **W1: T7 0 lần ghi trong W1 (gate-check tươi trước mỗi lần ghi; T4-226 chưa mở cửa nào lúc T7 viết).**
- **Run 239 đang chạy, dispatch trễ +475 s (05:43:46Z) vì run 238 TIMEOUT — snapshot cho T7-227.**
- T7 đóng cờ.

## Phụ lục (06:13Z) — GAP đổi md5 TRONG lúc T7 làm việc: append §153 HỢP PHÁP của T01-226, KHÔNG phải lật nguồn

- Lúc T7 kiểm lúc mở, GAP = 1.540.043 B / `da0ecc2e52a3ab13030af5b419955640` (§152). Lúc T7 kiểm lại trước khi viết LIMITS (06:13Z), GAP = **1.553.516 B / `d15a231dd0f9a51a8cf9244b47fde827`** — đổi md5. T7 DỪNG viết và xác minh trước khi kết luận (theo luật brief + cập nhật của parent/điều phối 06:13Z).
- **Kết quả xác minh: append HỢP PHÁP, không phải lật nguồn.** T01-226 REDO đã append §153: `hidden_files/round226-t01/section153.md` (13.472 B) + `append153.py` (05:50Z). Kiểm trên đĩa: GAP 1.553.516 B / `d15a231d`, 2.920 dòng, §153 tại dòng 2909, nội dung nhất quán với §14.2-225 BẢN PARENT (trích aggregate-225 43.837 B, (q) kỳ vọng T10-226 257→258) và ghi nhận POSTBOOT #171. 6 aggregate KHÔNG đổi trong suốt lượt (220 `82e10b4b`, 221 `4e2d74e6`, 222 `1f78e6ba`, 223 `33caa827`, 224 `b9a1833b`, 225 `2daf2cdb` — kiểm lại 06:13Z). Mọi số trong LIMITS này (đếm từ §14.2-225 BẢN PARENT + DB tươi) không bị ảnh hưởng bởi append §153.
- Ghi nhận cho T10-226/parent: **GAP hiện tại = 1.553.516 B / `d15a231d` (sau §153)** — không còn là `da0ecc2e`; các luồng mở sau thời điểm này brief GAP theo md5 mới.
