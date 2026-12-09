# PHASE9_ROUND216_T7_LIMITS.md — T7 đợt 216 (scheduler: verdict run 226 + CA #46 + đối chiếu (m) #152 FINAL)

## §0. Bối cảnh + nguồn quyết + tóm tắt

- **Đợt 216** — đợt thứ 26 theo hướng mới (Editing Core — Audio Mixer: drift thử 3/3 + J15 + nợ đuôi PSOLA), mở lượt cron 00:35 +07 30/11/2026 (run 227), boot mở đợt #153. Hạn cờ ~20:00Z, hạn cứng 20:35:51Z 29/11/2026. T7 đóng cờ 19:52Z, trong hạn cờ.
- **Nguồn quyết DUY NHẤT: aggregate-215 BẢN PARENT — 83.105 B, md5 `b6424fc1`, mtime 18:15:12Z, 336 dòng** (xác minh lúc mở đợt). Bản brief giao ban đầu (81.656 B / `f8928869`) là **bản điền sẵn lần thứ 24** (tiến trình run 227 viết 18:00–18:08Z trong lúc parent làm việc); parent đã thay thế bằng quyết của mình. Mọi quyết dưới đây lấy từ bản parent: **parent-215 = 219** (lần thứ 219 liên tiếp); **tổng điền sẵn 23 → 24; đợt sạch GIỮ 16** (179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 206, 210, 211, 212, 213, 214); mục (s) về "mâu thuẫn 206–209 CHƯA NGÃ NGŨ" bị **BÁC HOÀN TOÀN** (Chuỗi B THẬT); **(n1) ĐỔI ĐỊNH NGHĨA CA từ CA #46: quyết theo claimed GỐC** (claimed tại dispatch), không hồi tố #43/#44.
- **Verdict tóm tắt: run 226 TIMEOUT; CA #46 TÍNH (cf_gốc 11.034 s, cf_cuối 234 s); họ CA 41 → 42 = 25S/12T/5F; (m) FINAL #152 = 1 (đề xuất — đối chiếu T7 KHỚP TỪNG SỐ với T2-216, robust STRONG); slot lành 6/6 + 3/3 + 4/4 (đề xuất chuỗi lành 11 → 12); max gap 1.579,753 s < ngưỡng 1.580 s — KHÔNG lặng, KHÔNG OUTAGE; yên #84 0/1 lượt hợp lệ; reboot #154 giữa đợt (18:33:13Z).**
- Appendix số học: `hidden_files/round216-t7/appendix216.py` → `appendix216.txt` (**0 FAIL — ALL PASS**, 18.528 B / `4efe9260`, txt 6.290 B / `b7e44262`).

## §1. Verdict run 226 — TIMEOUT + CA #46 TÍNH

- **Run 226: TIMEOUT.** rid `4a4bc21d-1c81-4506-a2df-3c7d21b758ec`; sched 1795962951 (14:35:51Z 29/11); dispatch **+0 s** (started gốc = sched, snapshot T7-215); finished 1795973985 (**17:39:45Z**, event timeout eid 12339 lúc 17:39:45.687Z, "Ran out of its 10800s time budget"); attempt 1; `worker_execution_timed_out` true; gen cuối `cron_boot_5d4fd99f…` (post-#153).
- **Timeout ghi muộn 234 s** sau budget-end (17:35:51Z); run 227 dispatch theo đó muộn +234 s — chuỗi dispatch đúng giờ (+0 s, 2 đợt) đứt.
- **Claimed viết lại +10.800 s:** gốc 1795962951 (snapshot T7-215) → cuối **1795973751** (= sched run 227 = budget-end, đúng bằng budget 10.800 s). Started viết lại **+6.873 s** sau requeue #153 (1795962951 → 1795969824).
- **CA #46 TÍNH:** cf_gốc = 11.034 s, cf_cuối = 234 s — cả hai ≥ 60 → **robust cả hai cách đọc**; theo định nghĩa mới (n1)-215 thì cf_gốc quyết. Mẫu claimed-viết-lại-sát-finished lần thứ **4 liên tiếp** (#43 cf 8, #44 cf 37, #45 cf 89, #46 cf 234 — cf_cuối tăng dần; cf_gốc 10.808 / 8.650 / 10.752 / 11.034).
- **Chuỗi SUCCEEDED 2 → 0** (run 224 S, 225 S, 226 T). **Họ CA 41 → 42 = 25S/12T/5F** (run 226 là TIMEOUT).

## §2. Run 227 — snapshot cho T7-217

- rid `1620c7b3-36ef-4842-8ba9-1728e72b5cab`; sched 1795973751 (17:35:51Z); **status running, finished NULL** lúc T7 đóng cờ 19:50Z.
- Started gốc 1795973985 (dispatch **+234 s** — theo timeout muộn của run 226); started hiện **1795977238** (viết lại **+3.253 s** sau requeue #154); gen hiện `cron_boot_170221fd…` (post-#154).
- **Claimed 1795973986 (= started gốc + 1, KHÔNG đổi sau requeue #154)** — snapshot cho T7-217: nếu run 227 viết lại claimed về sau, claimed-gốc đã neo ở đây. Timeout dự kiến ~20:35:51Z (hạn cứng đợt 216) nếu chạy đủ budget.

## §3. CA — cửa sổ 7 ngày [1795368951, 1795973751] (hai định nghĩa)

- SQL anchors (muse.db, xác minh trong lượt): **57 run, 56 finished, span 604.800 s, sum cf (claimed-cuối) toàn cửa sổ 7.993.**
- **Định nghĩa cũ (cf_cuối, để đối chiếu): 34 dòng, 17S/12T/5F, sum 7.733** (run 170 cf 82 S lăn ra khỏi cửa sổ; run 226 cf_cuối 234 T thêm vào).
- **Định nghĩa mới (cf_gốc; gốc snapshot: 223 → 1795931495, 224 → 1795942304, 225 → 1795952151, 226 → 1795962951; các run khác gốc = cuối): 36 dòng, 18S/13T/5F, sum 48.654** (223/224 thành CA với cf_gốc 10.808/8.650 — cf_cuối chỉ 8/37; 225/226 đổi cf 89 → 10.752, 234 → 11.034).
- Họ CA cộng dồn (phương pháp chính thức của parent): **41 → 42 = 25S/12T/5F**.

## §4. (m) FINAL #152 — đo độc lập + đối chiếu T2-216: KHỚP TỪNG SỐ

- Events eid 12293–12295 (requeue run 225 sau reboot #152, btime #152 = 1795962632): THÔ **+39,110297 / +39,463986 / +39,553028 s**.
- **Envelope trần chuẩn** (d ∈ [−0,13; 2,51], φ ∈ [0, 1) → E ∈ [THÔ − 3,51; THÔ + 0,13]): **[35,600; 39,240] / [35,954; 39,594] / [36,043; 39,683]** — cả ba TRONG [33; 49,8], biên dưới min **2,600 s**.
- **Envelope hiệu chuẩn tươi** (d+φ #152 đã đo đợt 215, cùng boot, d+φ ∈ [1,544; 1,601) → E ∈ [THÔ − 1,601; THÔ − 1,544]): **[37,509; 37,566] / [37,863; 37,920] / [37,952; 38,009]** — cả ba TRONG [33; 49,8], biên dưới min **4,509 s**, biên trên min 11,791 s.
- **Đối chiếu T2-216 (LIMITS 29.204 B / `b04213e7` + .done 1.113 B, 18:59:17Z): KHỚP TỪNG SỐ** — RAW T2 39,110/39,464/39,553 (làm tròn 3 chữ số); envelope trần T2 [35,600; 39,240]/[35,954; 39,594]/[36,043; 39,683]; envelope tươi T2 [37,509; 37,566]/[37,863; 37,920]/[37,952; 38,009]; hai envelope kết luận độc lập, không cần hiệu chuẩn thêm.
- **Kết luận: FINAL #152 = 1 (đề xuất), robust STRONG. n 71/82 → 72/83 ĐIỀU KIỆN** (parent chấp nhận FINAL #152 = 1 ở (m)-216). Cửa [33; 49,8] KHÔNG nới (theo (m)-215). §8 T2-216 "Đối chiếu với T7-216 — CHƯA CÓ" nay đã có: T7 đồng ý FINAL #152 = 1.

## §5. (m) #153 / #154 — số THÔ để lại (không phán)

- **(m) #153** (eid 12323–12325, btime #153 = 1795969784): THÔ **+40,651 / +40,970 / +41,131 s** — cho T2-217. Lưu ý: drift #153 trunc-bracket KHÔNG HỢP LỆ (T2-216 F-216-T2-3, spread 1,125 s > 1 s) — T2-217 chỉ dùng thống kê, không dùng bracket; φ #153 = +0,167.
- **(m) #154** (eid 12353–12355, btime #154 = 1795977193): THÔ **+45,356 / +45,810 / +45,893 s** — cho T2-218.

## §6. Nguyên nhân scheduler viết-lại claimed — điều tra theo (r)-215

- **F-216-T7-1 (phát hiện chính): claimed DỊCH CHUYỂN trong hầu hết mọi run — 45/56 run đã xong trong cửa sổ có |claimed − started| > 1.000 s.** Ví dụ: run 209 +10.675 s; run 217 +9.925 s; run 214 **−1.797 s** (claimed = finished của run 213). "Viết lại" không phải dị thường của riêng 223–226; T7 chỉ phát hiện ở đó vì tình cờ snapshot giữa đợt. Khẳng định "0 lần viết lại" của T7-215 cho runs 209–222 là SAI theo nghĩa mạnh (hai snapshot đều sau khi run xong nên không thấy dịch chuyển trong đợt chạy).
- **Cơ chế chính xác (lease renewal / ghi lại lúc reattach / cập nhật lúc finish) KHÔNG xác định được chỉ từ DB** — không có event nào ghi lại lần viết claimed; cần xem code runtime — giao parent/main agent. Đây là giới hạn ghi thật, không phải kết luận.
- **Hệ quả cần parent quyết:** dưới định nghĩa claimed-gốc, cf_gốc ≈ thời gian sống của run (~10.800 s với run chạy đủ budget) nên **hầu như mọi run chạy dài đều thành CA** — họ CA sẽ tăng ~1/run về sau, và ý nghĩa phân biệt của CA (run "chết" lâu mới được tính) bị loãng. Parent cần quyết ở (n)-216: giữ định nghĩa claimed-gốc nguyên, hay giới hạn (ví dụ chỉ tính CA khi cf_gốc ≥ 60 VÀ run không chạy đủ budget, hoặc đặt ngưỡng cf_gốc cao hơn).

## §7. Slot lành

- Cửa sổ từ lúc T7-215 đóng ~16:31Z. **HB 6/6** (16:50:50, 17:20:50, 17:50:50, 18:20:50, 18:50:50, 19:20:50 — tất cả **−316**, 0× −315, 0× −320); lũy kế 752 + 6 = **758**; HB thiếu GIỮ 65.
- **DR 3/3** (17:00, 18:00, 19:00 — tất cả = sched); lũy kế 446 + 3 = **449**; DR thiếu GIỮ 66.
- **FP 4/4** (FP-23 16:41:54, FP-00 17:41:54, FP-01 18:41:54, FP-02 19:41:54 — tất cả = sched, mỗi cái 1 run).
- Chưa có slot thiếu; reboot #154 (18:33:13Z) rơi giữa các slot nên không giết slot nào.
- **Đề xuất: chuỗi lành 11 → 12.**

## §8. Lặng / max gap / OUTAGE

- Events đợt 216: **48 event (eid 12323–12370)**, 16 nhóm theo luật appendix209 (nhóm mới tại `reconciled`, kết tại `succeeded`; sự kiện lạc thành nhóm riêng), **15 gap**.
- **Max gap = 1.579,753 s** (HB 19:15:34.279Z → FP-02 19:41:54.032Z — nhịp HB → feed-pulse quen thuộc). **0 gap vượt ngưỡng 1.580 s — KHÔNG lặng, KHÔNG OUTAGE đợt 216.** Tổng lặng 29/11 UTC: 0 s (S12 = OUTAGE #10 đứng từ 28/11).
- **F-216-T7-3:** max gap nhỏ hơn 214/215 (1.579,834 s) **0,081 s** — "hằng số cấu trúc" có jitter hàng chục ms giữa các đợt, không phải bit-identical. Biên dưới ngưỡng còn **0,247 s** (214/215: 0,166 s). **Ngưỡng 1.580 s GIỮ NGUYÊN** theo (n)-215 (gap là nhịp cấu trúc HB → feed-pulse, không phải lặng thật).
- Gap biên (không tính vào danh sách): HB 16:15:34.175Z (eid 12322) → requeue 16:30:24.651Z = 890,476 s — chứa reboot #153, không phải lặng. Gap 1.104,130 s (HB 18:15:34Z → requeue #154 18:33:58Z) chứa reboot #154 — dưới ngưỡng, không phải lặng.

## §9. W1 — cửa yên (theo T4-216 §7/§8; parent phán vi phạm)

- **W1a** (attempt1-4b695790, #153): MỞ 18:19:56Z → ĐÓNG NGOÀI 18:24:22Z (gỡ thực 18:24:19Z). **W1b** (attempt2, #154): 18:43:30–18:48:21Z (gỡ thực 18:48:18Z). **W1c** (attempt3, #154): 18:49:06–18:52:36Z (gỡ thực 18:52:36Z). Poller T4 thoát 18:53:00Z (exit 11 — hết attempt) — không còn cửa yên nào mở thêm đợt này.
- **T7: 0 lần ghi trong W1.** Các tác vụ đĩa duy nhất của T7 gần cửa: mkdir `hidden_files/round216-t7/` 18:41:54Z + ghi `/tmp/t7-216-verify.py` 18:42:12Z — cả hai **giữa W1a đóng (18:24:22Z) và W1b mở (18:43:30Z)**, ngoài mọi cửa; `/tmp` cũng không thuộc phạm vi quét W1. Mọi lần ghi giao phẩm (appendix 19:52Z, LIMITS sau đó) đều sau W1c đóng, gate kiểm tươi W1-ABSENT trước mỗi lần ghi.
- **Các sự kiện W1 đợt 216 (T4-216 ghi, parent phán):** F-216-T4-1 (P4 `tsc` trong W1a, 78,3% CPU); F-216-T4-2 (P2 Chromium trong W1a, 36 dòng spike, max 19,6% CPU + ghi pan216b-results.json 18:21:36Z); F-216-T4-3 (P1 ffmpeg + 70 file ghi trong W1a — render solo nặng xuyên cửa); F-216-T4-4 (T2 ghi 10 file .py + 12 .pyc trong W1a); F-216-T4-5 (P3 + T01 ghi file trong W1a); F-216-T4-6 (T5 ghi LIMITS trong W1c, mtime 18:50:01Z — cùng lớp F-215-T2-2 = VI PHẠM NHẸ); F-216-T4-7 (P3 Chrome xuyên W1c, đóng góp tải attempt3, B2 vi phạm sát biên 4,09); F-216-T4-8 (T5 ghi fold-idem-216.jsonl trong W1b, 18:45:55Z). File log daemon trong cửa (b2-spikes 43/12/9 entry; ram-sampler 5/5/3 mẫu) MIỄN theo (p2).
- **Chuỗi 0 vi phạm GIỮ 0** (đã = 0 từ đợt 215 sau 3 vi phạm nhẹ; đợt 216 có sự kiện W1 → không thể sạch; parent phán mức độ từng F).
- **Yên #84: 0/1 lượt hợp lệ** (T4-216 LIMITS 33.322 B / `9cbb398c`, verdict KHÔNG ĐẠT — cả 3 attempt không hợp lệ, hết ngân sách 3/3; attempt1 trên #153, attempt2/3 trên #154). **Chuỗi 0 lượt hợp lệ khởi động lại = 1** (sau #83 1/1 đã đứt chuỗi cũ); chuỗi median n=55 + P3' 60 GIỮ (không có lượt hợp lệ mới).

## §10. Boot #153/#154 + trạng thái các luồng

- **Boot #153** (`4b695790-bf88-4da7-b919-c7f72fada588`, btime 16:29:44Z) **CHẾT ~18:33:13Z, sống 7.409 s (2h03m29s)**. **Boot hiện tại #154** (`b076c771-82c3-4ee5-b5d4-9ca5d5867f04`, btime 1795977193 = 18:33:13Z) — xác minh 19:42Z, up 56 phút lúc 19:29Z. Run 227 requeue eid 12353–12355 lúc 18:33:58Z.
- Reboot #154 giết: T4 poller (khởi động lại 18:37:22Z), T2 hole-recheck lần 1 (chạy lại 18:37:40Z, kết quả KHỚP HỆT đợt 215), T9 daemon (F-216-T9-1, khởi động lại 18:34:58Z), T56 replay-watch (respawn 18:34Z), T7-216 (re-attach giữa đợt — số liệu DB không mất). Số liệu các luồng đo TRƯỚC reboot đều trên #153, không trộn boot (tag attempt<N>-b076c771 cho phần sau reboot).
- **Đã đóng lúc T7 đóng cờ (19:52Z): 10/12** — T01, P1, P2, P3, P4, T2, T4, T5, T56, T8 (T8 LIMITS `2aad3745` + .done). **T9 còn chạy** (chưa có LIMITS T9-216 trên đĩa). T10-216 chưa spawn (spawn sau khi 12/12 cờ đóng).

## §11. Chuỗi + (q) neo cho T10-216 + cờ GAP §143

- **Chuỗi (đề xuất):** SUCCEEDED 2 → 0; slot lành 11 → 12; 0 vi phạm GIỮ 0; 0 lượt hợp lệ (yên) khởi động lại = 1; họ CA 41 → 42 = 25S/12T/5F; n 71/82 → 72/83 ĐIỀU KIỆN (FINAL #152 = 1); ENOSPC/RAM min/E-247 theo T9-216 (chưa đóng).
- **(q) neo cho T10-216** (theo parent-215 = 219): T10-216 trước 220 → sau 221; điều phối-216 = 222; parent-216 trước 222 → sau 223.
- **F-216-T7-2 (cờ đỏ — GAP §143 viết theo bản brief lỗi thời):** T01-216 ghi (q) parent-215 = 218, điền sẵn GIỮ 23, sạch = 17, (s) CHƯA NGÃ NGŨ (F-216-T01-1 đã ghi nhận biến động aggregate giữa lúc survey). Các số này trái với aggregate hiện trên đĩa (219 / điền sẵn 24 / sạch 16 / (s) bị bác). T01 không tự đổi nguồn giữa chừng; **chỉ parent/T01-217 mới được sửa GAP** — T7 chỉ flag, không động vào GAP.
- **Giao phẩm:** LIMITS này + `.done` (viết sau khi LIMITS đóng băng) + paths NUL-delimited `phase9-round216-t7-scheduler.txt` (LIMITS + .done). Appendix số học tại `hidden_files/round216-t7/appendix216.py` / `appendix216.txt` (0 FAIL).
- **Hạn chế (ghi thật):** (1) Cơ chế viết-lại claimed KHÔNG xác định được từ DB — cần xem code runtime (giao parent). (2) FINAL #152 và n 72/83 chỉ là ĐỀ XUẤT cho tới khi parent phán ở (m)-216. (3) T7 KHÔNG đếm cuối đợt 216 (thuộc T10-216 + parent (q)-216). (4) T9-216 chưa đóng lúc T7 đóng cờ — các số ENOSPC/E-247/B2 #27/live-check #35 theo T9-216.

## Verdict (đóng cờ)

- **Run 226 TIMEOUT. CA #46 TÍNH (cf_gốc 11.034 s, cf_cuối 234 s — robust cả hai cách đọc). Họ CA 41 → 42 = 25S/12T/5F.**
- **(m) FINAL #152 = 1 (đề xuất, robust STRONG) — đối chiếu T7 KHỚP TỪNG SỐ với T2-216 (cả hai envelope). n 71/82 → 72/83 ĐIỀU KIỆN.**
- **Slot lành 6/6 + 3/3 + 4/4 (đề xuất chuỗi lành 11 → 12). Max gap 1.579,753 s < 1.580 s — KHÔNG lặng, KHÔNG OUTAGE.**
- **W1: T7 0 ghi trong cửa; các sự kiện F-216-T4-1..8 chờ parent phán; chuỗi 0 vi phạm GIỮ 0. Yên #84 0/1 lượt hợp lệ.**
- **Reboot #154 giữa đợt (18:33:13Z); boot hiện tại #154. Run 227 đang chạy (claimed 1795973986, snapshot cho T7-217).**
