# PHASE9 ROUND 228 — T2 LIMITS: (m) FINAL #172 + #173 + ENOSPC #172/#173 + LUẬT HỢP NHẤT + (m) #56 attempt 70 + token_usage lần 4

- **Luồng:** T2-228 — (m) FINAL #172 + #173 + ENOSPC + LUẬT HỢP NHẤT W1/DECODE.
- **Phiên:** `b5e6f54d-0c8f-4d25-bd8d-d524756af3ea`; parent `15a7d2f3-8463-4719-afc9-197867123668`; cron `vcut-build-loop`, run `d7b65d91-0326-428c-b58b-9d06f2d01c8b`.
- **Mở:** lượt cron 03:35:51 +07 04/12/2026 (= 20:35:51Z 03/12/2026), boot **#175 (đề xuất T01-228 §156 — parent quyết lúc đóng 228)** (btime 1796330077 = 20:34:37Z, boot_id `19114ccf-6283-4c84-9e4b-0c588eb6c2c6`).
- **Hạn cứng:** 23:35:51Z 03/12/2026. Cờ (LIMITS + .done + paths) nộp trước ~23:00Z.
- **Đợt:** Editing Core — Audio Mixer, đợt thứ 38 theo hướng mới (lệnh user 15:03 25/11).
- **Giao phẩm:** `docs/PHASE9_ROUND228_T2_LIMITS.md` + file `.done` 0 B cùng tên + paths NUL-delimited tại `~/workspace/repo-1-push/paths-loop/phase9-round228-t2.txt`. KHÔNG PUSH — chỉ stage.

## §0. Nguồn gốc (baseline lúc mở, điều phối xác minh — kiểm lại trước khi viết LIMITS này — TẤT CẢ KHỚP)

- aggregate-227 BẢN PARENT **105.561 B / md5 `c2ec0f08`** (§14.2-227, 19 bullet (a)–(s)); kiểm lúc mở 20:40Z, kiểm lại 20:57:39Z — KHỚP.
- GAP lúc mở: **1.549.162 B / md5 `48ef7da2` / 2.919 dòng** (§155 append hợp pháp của parent).
- **GAP §156 append HỢP PHÁP** (T01-228, 20:49:51Z): GAP hiện **1.555.669 B / md5 `6eb7fcdfe0a406d29b0e663a639e9be4` / 2.926 dòng (§156 ở dòng 2920; +6.507 B, +7 dòng)**. Nội dung §156 đối chiếu §14.2-227 bản parent — KHỚP (số đếm đợt 227 = 13/112/112/111; chuỗi W1 0→1, DECODE 5→6; ENOSPC 74→75; parent-227 = 267). Đây là APPEND HỢP PHÁP, KHÔNG phải lật nguồn — mọi trích GAP trong LIMITS này dùng GAP sau §156.
- MEMORY.md / AGENTS.md KHÔNG phải nguồn quyết định; không bao giờ sửa. muse.db chỉ dùng cho phương pháp (m) #56 + kiểm token_usage (truy vấn mới, ghi rõ từng số — xem §4/§5), KHÔNG dùng làm nguồn quyết cho baseline/aggregate/GAP.
- **LUẬT DỪNG (đứng):** trước MỌI lần ghi, kiểm lại md5 các nguồn đã trích; nếu nguồn nào đổi so với baseline trên (trừ append GAP §156 hợp pháp), DỪNG VIẾT NGAY, giữ bằng chứng, báo cáo; KHÔNG tự "khôi phục" gì. Lần kiểm trước LIMITS này: 20:57:39Z — tất cả khớp (xem trên).

## Quyết của parent §14.2-227 (aggregate-227 bản parent — nguồn thẩm quyền cho đợt 228)

- (b) **(m) FINAL #171 = 1, n 84/98 → 85/99.** **#172 raw (parent xác minh): 46,689/46,779/46,845** (eid 12857–12859, created 07:26:22.689/.779/.845Z − btime 1796109936); FINAL #172 thuộc T2-228. **#173:** btime 1796117145 = 09:25:45Z, boot_id `ea6a7aec`; restart events eid 12887 (requeued 09:26:24.79Z) + 12888 (succeeded 09:26:29.90Z, run 240); FINAL #173 thuộc T2-228. **Boot mới:** btime 1796319143 = 17:32:23Z 03/12, boot_id `e89d21fc`; số hiệu CHƯA XÁC ĐỊNH — survey thuộc T01-228/T56-228. **(m) #56: tổng GIỮ 222, attempt 69 +0. token_usage: KHÔNG có wipe lần 3** (vẫn 0 hàng; kiểm lần 4 thuộc T2-228).
- (c) **ENOSPC #171 = UNDETERMINED (fail-closed)** — số cuối biết 52 @07:17:06Z prefreeze; đuôi 8m30s không quan sát được; tiền lệ #164–#170 đều UNDETERMINED dù có số prefreeze. **Chuỗi 74 → 75; tập 19 → 20 = {#150–#157, #159, #160, #162–#171}; liên tiếp 9 → 10 (#162–#171); quy tắc prefreeze TÁI KHẲNG ĐỊNH.** **ENOSPC #172 số cuối biết 34 @08:39:29Z; ENOSPC #173 = 61 @10:36:20Z prefreeze — FINAL cả hai thuộc T2-228.**
- (g) **F-227-P2-1 = VI PHẠM DECODE — chuỗi DECODE riêng 5 → 6.** (h) **F-227-T4-8 / F-227-T4-12 / F-227-P4-6 / F-227-T56-1 đều KHÔNG vi phạm → chuỗi W1 0 vi phạm 0 → 1.**
- (n) Boot #172 ĐÃ XÁC NHẬN (marker 112 → 113); #172 sống 7.209 s. **#173 MỚI** (btime 1796117145, boot_id `ea6a7aec`); POSTBOOT #173 PASS 09:53:47Z. **Boot mới (btime 1796319143, boot_id `e89d21fc`) CHƯA CÓ SỐ HIỆU — T56-228 + T01-228 survey ngay đầu đợt 228.**
- (q) **parent-227 = 267 (lần thứ 267 liên tiếp).** Chuỗi đếm đúng đợt 228: **T10-228 trước 267 → sau 268; điều phối-228 = 269; parent-228 trước 269 → sau 270.**
- (s) Nợ sang 228 cho T2-228: FINAL #172 + FINAL #173 + ENOSPC #172/#173 FINAL + kiểm token_usage lần 4. Đợt 228 mở trên boot mới (btime 1796319143 — đã đính chính ở GAP §156: thực mở trên boot btime 1796330077 sau reboot 20:34:37Z).

## §1. (m) FINAL #172 = 1 — n 85/99 → 86/100

- **THÔ (parent xác minh §14.2-227 (b); T7-227 §5):** **46,689 / 46,779 / 46,845** ms (eid 12857–12859: requeued 07:26:22.689Z, dispatched 07:26:22.779Z, reattached 07:26:22.845Z — btime 1796109936). T2-228 tự tính lại số học từ timestamp: 07:26:22.689 − 07:25:36 = 46,689 ms ✓; .779 → 46,779 ✓; .845 → 46,845 ✓.
- **d+φ #172 (tính lại ĐỘC LẬP từ `drift227.log` / `phi227.log` trên đĩa — KHỚP từng số với SUMMARY của T2-227):** drift n=15 mean **+0,238** median **+0,262** min **−0,310** max **+0,952**; phi median **+0,759** range **[+0,757, +0,765]**.
- **Vì sao TRUNC-BRACKET KHÔNG DÙNG ĐƯỢC:** bracket [max, min+1) = **[+0,952, +0,690) — RỖNG**, vì spread drift = 0,952 − (−0,310) = **1,262 s > 1 s** (giả định đối xứng RTT 1 giây của phương pháp vỡ: mẫu S1 RTT 1,685 s drift +0,952; mẫu S9 RTT 2,192 s drift −0,310 — hai mẫu RTT cao kéo hai đầu).
- **Phương pháp thay thế — full-range envelope (KHÔNG giả định bound 1 s):** lấy min/max quan sát làm bound cứng (rộng hơn bracket chuẩn, bảo thủ hơn). d+φ ∈ **[+0,447, +1,717]** (min drift + min phi = −0,310+0,757; max drift + max phi = 0,952+0,765). Điểm ước: d+φ mean **+0,997** / median **+1,021**.
- **E = thô − (d+φ):** E mean **45,692 / 45,782 / 45,848**; E median **45,668 / 45,758 / 45,824**; E envelope **[44,972, 46,242] / [45,062, 46,332] / [45,128, 46,398]** — **tất cả trong [33, 49,8] → FINAL = 1.** Biên: tới cap 49,8 ≥ **3,402 s** (E max 46,398); tới floor 33 ≥ **11,972 s** (E min 44,972). **Lật cần d+φ < −2,955 s hoặc > +13,689 s** — ngoài mọi d+φ từng quan sát trong lịch sử ([0,447, 1,818]).
- **Cross-check (T2-227 §11 — KHÔNG đo lại được, journal/wtmp #172 đã mất theo reboot):** SYS #172 = 1796109949 (btime +13); journal first entry +13,888 s; wtmp begins +13,711 s; /proc/1 mtime +13,546 s — nhất quán boot bình thường ~13–14 s tới userspace đầu tiên. #172 sống 7.209 s (07:25:36Z → 09:25:45Z), chết do reboot sang #173.
- **Độ tin cậy: CAO** — envelope rộng hơn bracket chuẩn (bề rộng 1,27 s) mà biên tới cap (3,40 s) vẫn lớn hơn bề rộng envelope.
- **(m) n hiện 85/99 → 86/100.**

## §2. (m) FINAL #173 = 1 (phương pháp thay thế — KHÔNG có đo drift/phi cùng-boot) — n 86/100 → 87/101

- **THÔ (parent xác minh §14.2-227 (b)/(e); T7-227):** eid **12887 requeued 09:26:24.79Z** + eid **12888 succeeded 09:26:29.90Z** (run 240); btime **1796117145**. T2-228 tự tính lại: requeue **39,790 ms** (09:26:24.79 − 09:25:45); succeeded **44,900 ms** (09:26:29.90 − 09:25:45). **CHỈ CÓ 2 event** — không có dispatched/reattached như #171/#172 (run 240 được requeue sau restart rồi succeeded 5,11 s sau; event "succeeded" là run kết thúc, không phải reattach).
- **KHÔNG có dữ liệu drift/phi cho #173 — đã tìm hết:** không có drift173/phi173 trong bất kỳ thư mục round227-* nào (round227-t2/t5/t7/t9/t56); T2-227 đo drift lúc 08:41Z trên #172, TRƯỚC khi #173 ra đời 09:25:45Z; T56-227 §2 survey #173 không ghi clock offset nào. Journal volatile #173 đã mất (`journalctl --list-boots` hiện chỉ còn boot hiện tại 19114ccf); wtmp chỉ còn boot hiện tại (begins 20:34:55Z 03/12). **Không thể đo lại — #173 đã chết.**
- **Phương pháp thay thế — neighbor-envelope + ngưỡng lật** (cùng logic T2-227 §1 cho #171: "lật cần d+φ < −0,842 (không thể)"): d+φ lịch sử: #171 bracket [1,705, 1,818); #172 envelope [0,447, 1,717]. Lấy hợp bao rộng [0,447, 1,818] → **E_requeue ∈ [37,972, 39,343] s; E_succeeded ∈ [43,082, 44,453] s — cả hai trong [33, 49,8] → FINAL = 1.** **Lật cần d+φ < −10,010 s hoặc > +6,790 s.** Ngay cả bound cực rộng [−2, +4] (rộng hơn mọi quan sát ~3 lần) vẫn cho E ∈ [35,79, 41,79] ⊂ [33, 49,8].
- **Độ tin cậy: TRUNG BÌNH-CAO — thấp hơn #171/#172 vì không có đo cùng-boot; verdict robust vì biên lật ≥ 6,79 s, gấp ~4 lần mọi d+φ từng quan sát.** Ghi rõ cho parent: nếu parent yêu cầu chuẩn đo cùng-boot thì #173 = UNDETERMINABLE vĩnh viễn (không thể đo lại); T2-228 phán 1 theo logic ngưỡng-lật đã dùng cho #171.
- **#173 sống 201.998 s** (09:25:45Z 01/12 → 17:32:23Z 03/12 ≈ 56,1 giờ) — đính chính: 7.209 s là tuổi thọ của #172, không phải #173 (T01-228 §156).
- **(m) n hiện 86/100 → 87/101.**

## §3. ENOSPC — #172 UNDETERMINED + #173 UNDETERMINED; chuỗi 75 → 76 → 77; tập 20 → 21 → 22; liên tiếp 10 → 11 → 12

### #172 — UNDETERMINED (fail-closed)
- **Số cuối biết: 48 @08:55:43Z** (T56-227 §5; dòng cuối 08:55:22Z). Chuỗi: 34 @08:39:29Z (T9 open) → 36 @08:42:08Z → 47 @08:54:47Z → 48 @08:55:43Z. Service retry ~70 s/dòng.
- **#172 chết 09:25:45Z; đuôi 30m23s (1.823 s) không quan sát được** — ~26 dòng có thể đã tăng mà không thấy. Journal #172 đã mất theo reboot — không đếm lại được.
- Căn cứ: T2-220 / GAP §149 + (j)-221 + parent (c)-227 — "prefreeze KHÔNG phải FINAL đã xác định"; tiền lệ #164–#170 đều UNDETERMINED dù có số prefreeze (đuôi #168 chỉ 3m32s mà vẫn UNDETERMINED).

### #173 — UNDETERMINED (fail-closed)
- **Số cuối biết: 67 @~10:43Z** (T56-227 §5; dòng cuối 10:42:52Z). Chuỗi: 1 @09:27:35Z (T9 reopen) → 12 @09:40:15Z → 24 @09:54:48Z → 60 @10:35:17Z → 61 @10:36:20Z (T9 prefreeze) → 67 @~10:43Z.
- **#173 chết 17:32:23Z 03/12; đuôi 54h49m31s (197.371 s) không quan sát được.** Journal mất theo reboot — không đếm lại được.

### Kết quả đợt 228
- **Chuỗi 75 → 76 (#172) → 77 (#173); tập 20 → 21 → 22 = {#150–#157, #159, #160, #162–#173}; liên tiếp 10 → 11 → 12 (#162–#173). Quy tắc prefreeze TÁI KHẲNG ĐỊNH** (parent (c)-227 + tiền lệ #164–#173).
- **Quy tắc đếm khi boot chưa có số (ghi rõ theo brief):** boot chỉ vào chuỗi/tập ENOSPC khi FINAL của nó được xác định trong một đợt (đánh số bởi survey T01/T56 trước, trích bằng btime/boot_id trong lúc chưa có số); prefreeze trên boot đang sống/chưa có số chỉ ghi là số thô prefreeze, KHÔNG bao giờ là FINAL; boot chết trước khi được survey thì FINAL thuộc đợt đầu tiên survey nó (fail-closed UNDETERMINED nếu đuôi không quan sát được).
  - **#174 (đề xuất T01-228 §156, parent quyết lúc đóng 228)** = boot `e89d21fc` (btime 1796319143 = 17:32:23Z 03/12, sống 10.934 s): chết 20:34:37Z 03/12, **74 s TRƯỚC khi đợt 228 mở** (20:35:51Z); trong đời nó không có đo ENOSPC nào (T9-227 đã đóng băng 01/12; T9-228 đo trên #175); journal mất theo reboot. **FINAL #174 thuộc T2-229 (nợ), kỳ vọng UNDETERMINED** (fail-closed, toàn bộ đời 10.934 s không quan sát được) — KHÔNG tính vào chuỗi đợt 228.
  - **#175 (đề xuất T01-228 §156, parent quyết lúc đóng 228)** = boot `19114ccf` (btime 1796330077 = 20:34:37Z 03/12, boot hiện tại): **prefreeze lúc mở đợt = 8 dòng @~20:45Z** (đếm tay T2-228, cả ba grep khớp 8/8/8; T01-228 §156 đếm 11 dòng @20:48:27Z, dòng đầu btime +115 s — khớp nhịp retry ~70 s/dòng: 8 → 11 trong ~3 phút ✓); trần inotify **63.737 KHÔNG ĐỔI**. FINAL #175 thuộc đợt tương lai (khi #175 chết).

## §4. (m) #56 — attempt 70: +0; TỔNG GIỮ 222, STILL CONDITIONAL

- **W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217]; D = [19:04:44Z, 20:22:43Z] 20/11/2026 = [1795201484, 1795206163].**
- **DB totals (truy vấn mới ~20:47Z 03/12/2026, kiểm TRƯỚC khi đếm W theo F-202-T2-2):** thread_actions **10.840** (=); message_threads **1.002** (=); user_state 4; embedding_models 1; client_rendering 1; null_state_seed 1; chat_preferences 1; message_mailbox **5.561 → 4.681 (−880, purge/compaction)**; **agent.token_usage 0** (=, min/max created_at NULL/NULL — wipe lần 2 vẫn tồn tại, xem §5); **agent_message_token_usage 3.012 → 2.624 (−388)**; resume_projection **81.583 → 76.644 (−4.939; count(*) chạy được, không timeout)**.
- **18 W-counts ALL = 0** (15 UNION ALL + 3 resume_projection: created-s / created-ms / updated; gồm (clxvi) message_mailbox accepted_at và (clxx) agent_message_token_usage created_at). Schema **194 tables** (đếm từ schema.md — không đổi). Pool fully exhausted (không có bảng chưa từng nhắc).
- **File-based (m56-228.py; chạy 20:47:52Z–~20:52:23Z, EXIT=0, log `m56-228.log` 338 dòng):** (vii) **330** file có mtime trong D (find stderr 0 dòng; **DANH SÁCH byte-identical với lan 69 — diff 0 dòng**); (viii) **0** exec-log trong D; (vii-b) R lower-anchor trống; (vii-c) max-marker neighbourhood trống; max mtime trong D **2026-11-20T20:15:33.130Z** (round156-t10.done — khớp lan 69). (vii)/(viii)/(vii-b)/(vii-c) IDENTICAL với mọi lần chạy từ lần 54 — không đổi.
- **Lưu ý chạy:** lần chạy nohup đầu chết lặng (không có log, process biến mất — cùng mẫu T2-227: session cleanup giết process group); chạy lại qua runtime-backgrounded exec, DONE ~20:52:23Z (270.971 ms ≈ 4m31s), EXIT=0.
- **Kết luận: TỔNG GIỮ 222, STILL CONDITIONAL, attempt 70: +0.** Chi tiết DB + file-based: xem ADDENDUM 70 trong `m56-228.py`.

## §5. token_usage kiểm lần 4: KHÔNG có bằng chứng wipe lần 3

- `agent.token_usage` vẫn **0 hàng** (min/max created_at NULL/NULL — wipe lần 2 vẫn tồn tại; liên tục 0 từ attempt 67 / đợt 225). Không có chữ ký khôi phục. **Kết luận: không có wipe lần 3.**

## §6. F-227-T2-1 — XÁC NHẬN ĐÃ TUÂN THỦ (bài học bắt buộc)

- **Adapt m56-227.py → m56-228.py: KHÔNG dùng replace toàn cục.** Chỉ 2 sửa có neo bằng muse.edit: (a) dòng docstring `T2 round 227 - (m) #56 directions (file-based, round 69)` → `T2 round 228 - ... (file-based, round 70)`; (b) print `M56-227 FILE-BASED DONE` → `M56-228 FILE-BASED DONE`. `diff -u` xác minh: **ĐÚNG 2 dòng đổi**; toàn bộ ADDENDUM lịch sử (67/68/69) nguyên vẹn; script này không chứa UUID boot hay comment provenance boot nên không có gì để hỏng thêm.
- **ADDENDUM 70** được append sau khi có đủ số DB + file-based (không viết trước kết quả).
- **m56-228.py chạy có đầy đủ tham số** (script tự chứa cửa sổ D/W cố định; không có sessions.py trong phạm vi brief đợt 228 — xem §9). Bài học argv của T2-227 được ghi nhận cho đợt sau: script nào nhận gap qua argv thì PHẢI chạy có argv, chạy không argv cho số 0/0 giả.
- **Ghi nhận:** lần chạy nohup đầu chết lặng (xem §4) — đã chạy lại đúng mẫu T2-227 (runtime-backgrounded exec), không mất dữ liệu, log đầy đủ.

## §7. LUẬT W1/DECODE HỢP NHẤT — có hiệu lực từ đợt 227 (thi hành + ghi vào §7 theo lệnh)

### §7.1 Quy tắc độ trễ (delay rule)
- Kiểm marker ngay trước khi phát lệnh ghi, trong cùng một lệnh (cả 3 đường W1 + DECODE-MEASURING).
- Lệnh ghi đã phát TRƯỚC khi marker mở nhưng hoàn thành SAU = KHÔNG vi phạm (điều kiện: cổng đã kiểm sạch ngay trước khi phát + deliverable đã khai báo trước).
- Với file lớn, kiểm lại marker ngay trước khi ghi, thu nhỏ tối đa khoảng kiểm→ghi (bài học F-225-T2-1: độ trễ công cụ ~97 s).
- Đo lường bắt đầu trước cờ và kết thúc trước cờ vẫn đứng (tiền lệ (e)-225).

### §7.2 Waiter gắn cổng cho MỌI lần ghi
- MỌI lần ghi phải qua waiter gắn cổng — không chỉ .done/paths mà cả LIMITS.md, log, script, output, delete.
- Ghi trong lúc marker hiện = VI PHẠM bất kể kích thước, TRỪ ghi đóng cờ (.done/paths/LIMITS của deliverable đã khai báo) với cổng đã kiểm sạch trước khi marker mở.
- Poller/waiter không được ghi trong cửa sổ (T4-226 đã sửa — bỏ qua ghi check-only khi DECODE bật).
- KHÔNG có ngoại lệ "không phải việc nặng" — kiểm thấy marker hiện mà vẫn ghi/xóa = VI PHẠM (đóng lỗ F-226-T56-1).

### §7.3 Kill theo process group
- Cổng chạy đo lường qua setsid (PGID riêng); khi có cờ, TERM rồi KILL tới `-- -PGID`, không chỉ PID cha; verify 0 sống sót (kill -0 toàn group; test-victim P4-226 05:50:39Z: 0 sống sót).
- Cổng kiểm hai lần cách nhau 5 s; cờ ở lần nào → DỪNG, exit 3, không chạy.

### §7.4 Luật DECODE
- Mọi lần ghi trong cửa sổ DECODE-MEASURING mà không kiểm marker trước = VI PHẠM (xét hành vi, không xét hậu quả — F-224-T2-1).
- Kiểm thấy marker hiện mà vẫn ghi = VI PHẠM (mới từ 227).
- Dữ liệu đo lường ghi trong cửa sổ = vi phạm (F-225-P4-4).
- Miễn trừ bookkeeping HẸP: (a) log tầng đo lường đứng (daemon sampler / b2watch / replay-watch append theo nhịp — 0 vi phạm (p)-204..208 + (p2)-212); (b) bookkeeping luồng thường CHỈ khi đã kiểm marker trước khi ghi và vắng mặt lúc kiểm, hoặc read-only + 0 dữ liệu đo lường + không chạm đường đo — và phải TỰ BÁO CÁO (tiền lệ (d)-225 F-225-T4-14, (e)-225 F-225-P2-1). Miễn trừ KHÔNG áp dụng cho ghi sau khi kiểm thấy marker hiện.

### §7.5 Luật W1
- Mọi lần ghi log phải là deliverable đã khai báo trước; ghi trong lúc W1 hiện = vi phạm trừ ghi đóng cờ với cổng đã kiểm sạch trước khi marker mở.
- Việc nặng dừng khi marker mở giữa chừng; miễn trừ W1 đứng (p2)-218: file log/bằng chứng được miễn, log daemon, workload đã bắt đầu trước cửa sổ, ghi sau khi cửa sổ CHẾT (reboot).
- Tải nặng trong cửa sổ LÀ vi phạm nhẹ; kiểm cổng trong cùng lệnh trước mọi lần ghi/chạy nặng; kiểm CẢ BA đường marker (bài học F-218-P1-1).

### §7.6 Chuỗi hiện hành (sau parent §14.2-227 (g)/(h) — T2-228 thi hành, không tự phán)
- **F-227-P2-1 = VI PHẠM DECODE** (parent (g)-227): gate #5a sạch 08:42:26Z; cờ DECODE xuất hiện 08:42:29.928Z; gate #5b BÁO ĐỎ 08:42:41Z (exit 1); P2 vẫn chạy pass c 08:42:43–08:43:30Z toàn bộ trong cửa do lỗi nối lệnh `;` thay vì `&&` (gate fail không chặn lần chạy) + ghi `pan227c-results.json` trong cửa. Theo §7.4: "kiểm thấy marker hiện mà vẫn ghi = VI PHẠM" — lỗi nối lệnh giải thích CÁCH xảy ra, không thay đổi BẢN CHẤT; P2 tự báo và tự nhận là vi phạm. Đây là vi phạm DECODE đầu tiên dưới luật hợp nhất, và là vi phạm đầu tiên của chính P2. Lần c CHẠY LẠI được CHẤP NHẬN làm pass c hợp lệ. Biện pháp ngăn tái diễn của P2 (`&&` + kiểm gate bằng lượt exec riêng trước mỗi lần chạy nặng) được ghi nhận làm quy tắc đứng. → **chuỗi DECODE riêng 5 → 6.**
- **F-227-T4-8 KHÔNG vi phạm** (dương tính giả ở độ phân giải 1 s; quy tắc độ trễ §7.1(2)). **F-227-T4-12 KHÔNG vi phạm** (khóa vite của chính người đo, bookkeeping). **F-227-P4-6 KHÔNG vi phạm** (ghi đè log run3 attempt-1 khi retry = lỗi quy trình, không mất dữ liệu đo; lệnh ghi phát ra trước khi marker mở — quy tắc độ trễ; nợ P4-228: mỗi attempt dùng tên log riêng). **F-227-T56-1 KHÔNG vi phạm** (lỗi liveness của gate waiter v1 — không ghi/xóa gì trong lúc marker hiện; v2 đã sửa). → **chuỗi W1 0 vi phạm 0 → 1.**
- **F-228 mới (tới lúc T2-228 đóng cờ ~21:00Z): CHƯA CÓ cờ vi phạm W1/DECODE nào được báo trên đĩa.** Ghi nhận: `F-228-P1-2` xuất hiện trong scratch của P1-228 (`round228-p1/scratch/e16-228.mjs`: "Cờ nhiễm bước nhảy đuôi AAC (F-228-P1-2): w3 lệch > 1,0 dB") — đây là cờ artefact ĐO của P1 (tiếp nối F-227-P1-2), KHÔNG liên quan W1/DECODE; chưa có LIMITS P1-228 chính thức lúc T2 viết — parent/T10 phán nếu cần. P2-228 đã sửa `;`→`&&` theo (g)-227 (GAP §156 ghi "P2 warm-up chuẩn + sửa `;`→`&&`"); xác minh sơ bộ: `pan228a-results.json` đã có (pass a chạy) — chi tiết cổng thuộc P2-228 LIMITS. T4-228/T9-228 đang chạy (poller/driver); mọi F-228 W1/DECODE phát sinh sau khi T2 đóng cờ thuộc T10-228/parent.

## §8. Tự kiểm W1/DECODE của T2-228 — 0 vi phạm (CUỐI — đóng cờ ~21:00Z)

- Mọi lần ghi đều gate-checked: mkdir + cp m56 (20:46:31Z, markers vắng); 2 edit adapt m56-228.py (20:46Z, markers vắng — kiểm ngay trước); chạy m56-228.py (gate sạch 20:47:52Z trong cùng lệnh; deliverable đã khai báo; lần chạy nohup đầu chết lặng không ghi gì); append ADDENDUM 70 (markers vắng — kiểm ngay trước).
- **Một lần ĐỊNH ghi lúc 20:53:39Z đã HỦY vì DECODE-MEASURING đang hiện** (marker mtime 20:51:10Z — cửa P3-228) — chờ cửa đóng (marker vắng 20:57:18Z) rồi mới ghi LIMITS này (đúng §7.2/§7.5; không có lần ghi nào trong lúc marker hiện).
- Các lần đọc (md5, grep, muse.db SELECT, journalctl grep, drift recompute, poll marker) đều read-only, không ghi.
- DECODE-228 không thuộc brief T2-228 (P3-228 là chủ cửa DECODE đợt này — T10 đối chiếu từ P3/T4 LIMITS).
- **Tổng kết: 0 vi phạm W1, 0 vi phạm DECODE trong phạm vi T2-228. Chuỗi W1 0-vi phạm GIỮ 1; chuỗi DECODE riêng GIỮ 6** (chờ parent phán mọi F-228 nếu có).

## §9. Phạm vi KHÔNG thuộc brief đợt 228 (ghi rõ để T10/parent phân công nếu cần)

- **Blind #71, EPERM #147, hole-recheck #27, evidence-check: KHÔNG nằm trong brief T2-228 (nhiệm vụ 1–6) và không nằm trong nợ (s)-227 cho T2-228 — T2-228 KHÔNG chạy.** Trạng thái cuối biết (đợt 227): blind #70 B1 08:43:18Z 01/12, merged 23.376 marks (+317); EPERM #146 ok=2 fail=0, sóng TẮT lần thứ 11 liên tiếp (#136–#146); hole-recheck #26 TẤT CẢ NEW=0; evidence-check 41-list 0/41, 349-list 0/349, NEW missing 0/0, survivor #100 vẫn MẤT 0/6. Nợ sang T2-229 nếu parent muốn tiếp tục chuỗi.
- **Drift/phi cho boot #175 (hiện tại): chưa đo** (không thuộc brief; T2-229 đo khi cần FINAL #175).
- **FINAL #174 (đề xuất): thuộc T2-229** (xem §3).

## §10. (q) Chuỗi đếm + bàn giao + provenance

- **(q) Chuỗi đếm đúng:** T10-227 trước 264 → sau 265; điều phối-227 = 266; parent-227 trước 266 → sau 267 (lần thứ 267 liên tiếp). Đợt 228: **T10-228 trước 267 → sau 268; điều phối-228 = 269; parent-228 trước 269 → sau 270** (T10-228/parent xác nhận; T2-228 chỉ nhắc lại từ §14.2-227 (q)).
- **(m) n: 85/99 → 86/100 (#172 = 1) → 87/101 (#173 = 1, phương pháp thay thế).** **ENOSPC: chuỗi 75 → 76 → 77; tập 20 → 21 → 22; liên tiếp 10 → 11 → 12. (m) #56: tổng GIỮ 222, attempt 70 +0. token_usage: không wipe lần 3 (kiểm lần 4). W1 chuỗi 0-vi phạm GIỮ 1; DECODE chuỗi GIỮ 6.**
- **Bàn giao cho T2-229:** (1) FINAL #174 (đề xuất) — kỳ vọng UNDETERMINED fail-closed (toàn bộ đời 10.934 s không quan sát được); (2) drift/phi #175 khi cần FINAL #175; (3) blind #71 / EPERM #147 / hole-recheck #27 / evidence-check nếu parent muốn tiếp tục chuỗi (xem §9); (4) sessions.py PHẢI chạy CÓ argv gap khi dùng lại (bẫy T2-227 §6); (5) ADDENDUM 70 đã đủ trong `m56-228.py` — đợt 229 tiếp tục ADDENDUM 71; (6) F-228-P1-2 chờ P1-228 LIMITS chính thức.
- **File bằng chứng đợt 228** (`hidden_files/round228-t2/`): `m56-228.py` (ADDENDUM 70), `m56-228.log` (338 dòng, md5 `6de186edc6e6542f6d8131efb8754f11`).
- **Đóng cờ:** LIMITS này hoàn tất ~21:00Z; §8 tự kiểm cuối 0 vi phạm; nguồn kiểm lại lần cuối 20:57:39Z — tất cả khớp baseline (agg-227 `c2ec0f08` + GAP sau §156 `6eb7fcd...`). Cờ nộp trước ~23:00Z (hạn cứng 23:35:51Z).
