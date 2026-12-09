# PHASE9 ROUND 227 — T2 LIMITS: (m) FINAL #171 + ENOSPC #171 + BLIND #70 + EPERM #146 + LUẬT HỢP NHẤT

- **Luồng:** T2-227 — (m) FINAL #171 + ENOSPC #171 + BLIND + EPERM + LUẬT HỢP NHẤT.
- **Phiên:** `f4c07034-dbf4-49fd-bb36-0922d3d45007`; parent `eb7385cf-7aa9-4033-bdc3-19fcf2d79d63`; cron `vcut-build-loop`, run 240.
- **Mở:** lượt cron 15:35:51 +07 01/12/2026 (= 08:35:51Z), boot **#172** (btime 1796109936 = 07:25:36Z, boot_id `11d65114-e662-4d31-9e15-8bab439d8480`). Boot #171 chết ~07:25:36Z, sống 7.295 s (ĐÃ XÁC NHẬN, marker 111→112).
- **Hạn cứng:** 11:35:51Z 01/12/2026 (= 18:35:51 +07). Cờ (LIMITS + .done + paths) nộp trước ~11:00Z.
- **Đợt:** Editing Core — Audio Mixer, đợt thứ 37 theo hướng mới (lệnh user 15:03 25/11).
- **Giao phẩm:** `docs/PHASE9_ROUND227_T2_LIMITS.md` + file `.done` 0 B cùng tên + paths NUL-delimited tại `~/workspace/repo-1-push/paths-loop/phase9-round227-t2.txt`. KHÔNG PUSH — chỉ stage.

## Nguồn gốc (baseline lúc mở, điều phối xác minh ~08:36Z — KHỚP bản parent; kiểm lại 09:03:20Z trước khi viết LIMITS này — TẤT CẢ KHỚP)

- agg-220 `708fef18`, agg-221 `0258e7a2`, agg-222 `7044a2ed`, agg-223 `82964e95`, agg-224 `306a214b`, agg-225 `bc290ee2`, agg-226 `0af70ac3`.
- GAP lúc mở: 1.534.003 B / `46838cd5` (2.904 dòng).
- **GAP §154 append HỢP PHÁP** (T01-227, xác nhận 08:40–08:41Z bởi điều phối + T2-227 tự kiểm 08:41:03Z): GAP hiện **1.541.235 B / md5 `79c8fa637b909c65e5024868fd42c086` / 2.911 dòng (§154 ở dòng 2905)**. Đây là APPEND HỢP PHÁP, KHÔNG phải lật nguồn — mọi trích GAP trong LIMITS này dùng GAP mới này.
- MEMORY.md KHÔNG phải nguồn quyết định; không bao giờ sửa. Ghi nhận: MEMORY.md đổi trên đĩa ~08:49Z (một dòng bị gỡ — bullet "Đợt 225"; grep chỉ còn "Đợt 226" ở dòng 21). Không hành động; chỉ ghi provenance.
- **LUẬT DỪNG (đứng):** trước MỌI lần ghi, kiểm lại md5 các nguồn đã trích; nếu nguồn nào đổi so với baseline trên (trừ append GAP §154 hợp pháp), DỪNG VIẾT NGAY, giữ bằng chứng, báo cáo; KHÔNG tự "khôi phục" gì. Lần kiểm trước LIMITS này: 09:03:20Z — tất cả khớp (xem trên).

## Quyết của parent §14.2-226 (aggregate-226 `0af70ac3`, nguồn thẩm quyền — T2-226 LIMITS (q) và số ENOSPC SAI −3/−1 vì dựng trên baseline bị lật)

- (c) ENOSPC #170 UNDETERMINED; chuỗi **73→74**; tập 18→19; liên tiếp 8→9.
- (q) Parent-226 = **lần thứ 263 liên tiếp** (T10-226 trước 260→sau 261; điều phối-226 = 262; parent-226 trước 262→sau 263). "257→258/259/259→260" của T10-226 và "260" của bản điền sẵn đều SAI −3.
- Chuỗi đếm đúng đợt 227: **T10-227 trước 263 → sau 264; điều phối-227 = 265; parent-227 trước 265 → sau 266.**
- (i) F-226-T4-1/F-226-P4-5 (W1): **VI PHẠM** → chuỗi 0 vi phạm W1 2→0.
- (j) F-226-T5-1 (DECODE): KHÔNG vi phạm (bookkeeping (d)-225).
- (k) F-226-T56-1 (DECODE): KHÔNG vi phạm theo luật đợt 226 (bookkeeping (d)-225; trích dẫn (o2)-218 của waiter là SAI) + **CẢNH BÁO chính thức**; chuỗi DECODE **GIỮ 5**. (T2-226 §7.6 ghi chuỗi 4 — sai; parent (f)-225 đã 4→5.)
- (l) F-226-T4-15 (DECODE): KHÔNG vi phạm (bookkeeping bất kể cửa sổ có tồn tại).
- (m) F-226-T9-1: KHÔNG vi phạm; F-226-T9-2: KHÔNG vi phạm + cảnh báo chính thức (driver thiếu cổng DECODE — T9-227 BẮT BUỘC thêm cổng DECODE; từ đợt 227 mẫu này LÀ vi phạm).
- (n) Sai lệch biên cửa sổ F-226-T4-15 → T10-227 đối chiếu (§13(13)).
- (p) Replay #170 = REPAIR (chính thức); Fold #14: chuỗi repair GIỮ 9; replay #171 = REPLAY (sơ bộ; verdict chính thức thuộc T5-227). E-247 VẪN MỞ. RAM min 506.532 kB; B2 #37 = 405 spike; live-check #45 KHÔNG ĐẠT; birefnet GIỮ lần 75; STALE = 14; prune 97 phần 2 XONG (queue 63→62); prune 98 → T56-227. T8 0/6 KHÔNG CHẠY — các chuỗi GIỮ NGUYÊN. Yên #93 0/1 — lần thứ 10 liên tiếp 0 lượt hợp lệ (#84–#93).
- (r) §14.2-226 BỊ ĐIỀN SẴN lần thứ 32 (worker run 239 ~08:23Z từ baseline đảo ngược); tổng điền sẵn 31→32; đợt sạch GIỮ 18; viết lại sau khi đóng GIỮ 7. **Tranh chấp tác giả ĐÃ NGÃ NGŨ từ (q)-223: narrative của parent là ĐÚNG.**
- (s) Nợ sang 227: T2-227 FINAL #171 + ENOSPC #171 + kiểm token_usage lần 3 + thi hành luật hợp nhất; T4-227 thêm analyzer vào check-files (F-226-T4-2) + đối chiếu biên DECODE; T9-227 thêm cổng DECODE (BẮT BUỘC) + spawn b2watch bằng lệnh riêng + verify ngay (F-226-T9-4) + theo dõi RAM<512k + headroom; T56-227 survey #172 + respawn watcher + POSTBOOT #172 ngay + prune 98; T5-227 verdict chính thức replay #171; T7-227 giám sát OUTAGE theo chuẩn l2f-only + ngưỡng 1.600 s; T8-227 kiểm boot trước khi chạy lại driver + harness 6/6 trên #172 sau POSTBOOT.
- **POSTBOOT #172: ĐÃ XONG** — POSTBOOT_PASS mtime 08:39:11Z (T56-227); `t5-postboot-poll0-11d65114.log` tồn tại. (Nợ đợt 226 đã trả.)

## §1. (m) FINAL #171 = 1 — n 84/98 → 85/99

- **THÔ (truy vấn độc lập qua muse.db):** run `2b7decfc-2107-4c11-831a-0413e0556abe` (= run 238): **48,828 / 48,895 / 48,958** (eid 12827–12829; created 05:24:49.827645 / .894854 / .958277Z; sự kiện requeued_after_restart / dispatched / reattached_after_restart). Cả ba sự kiện đều có mặt. Khớp T2-226 §1 + T7-226 từng số.
- **d+φ #171 (từ `drift226.log` / `phi226.log` trên đĩa):** drift n=14 mean +0,428 median +0,497 min −0,076 max +0,813; TRUNC-BRACKET d ∈ [+0,813, +0,924); phi median +0,893 range [+0,892, +0,894]; d+φ mean +1,321 / median +1,390; bracket [1,705, 1,818).
- **E mean 47,507 / 47,574 / 47,637; envelope [E−3,51, E+0,13] chóp 47,637 / 47,704 / 47,767 — tất cả trong [33, 49,8] → FINAL = 1, biên ~2,0–2,2 s (KHÔNG marginal, so với #170 chỉ 0,227–0,334 s).** Lật cần d+φ < −0,842 (không thể). Trường hợp xấu nhất của bracket chóp 47,253–47,383, biên 2,417–2,547 s.
- **SYS #171 = 1796102659** (btime +18 s).
- Lưu ý: docstring `drift226.py` ghi "live boot #170" — lỗi nhãn copy-paste; dữ liệu là của #171 (boot_est 1796102641.89x).
- **(m) n hiện 84/98 → 85/99.**

## §2. ENOSPC #171 = UNDETERMINED (fail-closed) — chuỗi 74→75; tập 19→20; liên tiếp 9→10

- **Số cuối biết: 52 @07:17:06Z prefreeze** (T9-226, cả ba grep 52/52/52). Chuỗi: 23 @05:51:58Z → 23 @05:52:32Z → 44 @06:45:18Z → 52 @07:15:19Z → 52 @07:17:06Z. #171 chết 07:25:36Z; **đuôi 8m30s không quan sát được.**
- Căn cứ: T2-220 / GAP §149 + (j)-221 — "prefreeze KHÔNG phải FINAL đã xác định"; prefreeze chỉ là số cuối biết khi boot còn sống lúc đo. Tiền lệ #164/#165/#166/#167/#168/#169/#170 đều UNDETERMINED dù có số prefreeze; đuôi của #168 chỉ 3m32s mà vẫn UNDETERMINED.
- **Căng thẳng ghi nhận, không xét lại:** #161 = 94 từng được chấp nhận là FINAL đã xác định ở đợt 219/220 dù khoảng prefreeze→chết ~10 phút. T2-227 giữ nguyên phán fail-closed theo tiền lệ đa số (#164–#170).
- **Kết quả: chuỗi 74→75; tập 19→20 = {#150–#157, #159, #160, #162–#171}; liên tiếp 9→10 (#162–#171).**

## §3. (m) #56 — attempt 69: +0; TỔNG GIỮ 222, STILL CONDITIONAL

- **W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217]; D = [19:04:44Z, 20:22:43Z] 20/11/2026 = [1795201484, 1795206163].**
- **DB totals (truy vấn mới ~08:50Z 01/12/2026, kiểm TRƯỚC khi đếm W theo F-202-T2-2):** thread_actions **10.840** (=); message_threads **1.002** (=); user_state 4; embedding_models 1; client_rendering 1; null_state_seed 1; chat_preferences 1; message_mailbox **5.580 → 5.561 (−19, purge/compaction)**; **agent.token_usage 0** (=, min/max created_at NULL/NULL — wipe lần 2 vẫn tồn tại, xem §4); agent_message_token_usage **3.020 → 3.012 (−8)**; resume_projection **81.587 → 81.583 (−4; count(*) chạy được, không timeout)**.
- **18 W-counts ALL = 0** (15 UNION ALL + 3 resume_projection: created-s / created-ms / updated; gồm (clxvi) message_mailbox accepted_at và (clxx) agent_message_token_usage created_at). Schema **194 tables** (đếm từ schema.md — không đổi).
- **File-based (m56-227.py; lần chạy đầu 08:51:27Z chết lặng — không có log, process biến mất, nhiều khả năng bị cắt bởi output_drain_timeout session cleanup; relaunch ~08:53Z qua runtime-backgrounded exec, DONE 08:59:03Z, log `m56-227.log`):** (vii) **330** file có mtime trong D (find stderr 0 dòng); (viii) **0** exec-log trong D; (vii-b) R lower-anchor trống; (vii-c) max-marker neighbourhood trống; max mtime trong D **2026-11-20T20:15:33.130Z** (round156-t10.done — khớp lần 68). (vii)/(viii)/(vii-b)/(vii-c) IDENTICAL với mọi lần chạy từ lần 54 — không đổi.
- **Kết luận: TỔNG GIỮ 222, STILL CONDITIONAL, attempt 69: +0.** Chi tiết DB + file-based: xem ADDENDUM 69 trong `m56-227.py`.
- **Sửa chuỗi addendum (T2-227):** ADDENDUM 68 được bổ sung từ LIMITS-226 §6 (T2-226 không ghi vào script dù LIMITS-226 §6 trích "ADDENDUM 68 trong m56-226.py" — file không có); ADDENDUM 67 dòng file-based được sửa về `m56-225.py` / `m56-225.log` (bản adapt toàn cục đã viết sai thành `m56-227.py` / `m56-227.log` — xem F-227-T2-1 §6).

## §4. token_usage kiểm lần 3: KHÔNG có bằng chứng wipe lần 3

- `agent.token_usage` vẫn **0 hàng** (min/max created_at NULL/NULL — wipe lần 2 vẫn tồn tại; liên tục 0 từ attempt 67 / đợt 225). Không có chữ ký khôi phục. **Kết luận: không có wipe lần 3.**

## §5. Blind #70 — B0 2026-11-21T11:15:18Z (đóng băng), B1 2026-12-01T08:43:18Z, cửa sổ 854.880 s

- Gen chạy 08:43:18Z, chờ 8×60 s trên DECODE-1 trước repo-1 (đúng luật). repo-1 **12.972** file (16 s, stderr 0); hidden_files **31.727** (17 s, stderr 0); outside **34.144** (141 s, stderr 1: `find: '/home/hatch/.stagged-uploads': Permission denied` — như mọi đợt); tmp **644** (0 s, stderr 0); fifth **25** file.
- **Merged unique second-marks 23.376** (đợt 226: 23.059, **+317**). Merged gaps: R **1.344 s MỞ** (11:15:18→11:37:42); S **3.235 s MỞ** (13:01:51→13:55:46); T **627 s ĐÓNG**; U **9.316 s MỞ** (15:00:33→17:35:49 24/11).
- UNION-A: R 12 marks max 1.222 s MỞ; S 647 marks 817 s ĐÓNG; T 356 marks 38 s ĐÓNG; U 40.675 marks 9.316 s MỞ.
- UNION-B: R 13 marks max 1.211 s MỞ; S 648 marks 591 s ĐÓNG; T = UNION-A (không có section riêng); U **40.759 marks max 8.372 s MỞ** (+517 so với 226: +516 file/content + 1 head 11d6-head 07:25:49Z #172).
- R VARIANT UNION-B + dispatch 11:35:51Z: 14 marks, max 1.211 s MỞ.

## §6. Sessions + witness (blind #70) — ĐÃ SỬA SAU LỖI ADAPT (xem F-227-T2-1)

- **Exec-logs có mtime trong cửa sổ: 569** (đợt 226: 521; +48 — hoạt động đợt 227). Mtime trong R/S/T: 0/0/0; trong U: 569.
- **Skipped own-session marker logs (T2 analysis output, không phải hoạt động): 1** (đợt 226: 4 — giảm vì thư mục c5454da0 nay bị loại theo đường dẫn, không tính vào marker-skip; script không ghi tên log bị skip).
- **Jump witness #64–#68: 0; #69–#86: 1 mỗi cái** — cùng một log `proc_51e34bd803ac` (agent `93d0058d`, điều phối-224; content 2026-11-21T19:16:47–2026-11-30T08:59:30, mtime 2026-11-30T09:00:17). Khớp đợt 226 từng số.
- **#100: 1** (đợt 226: 1); **#167: 3** (=); **#168: 5** (=); **#169: 4** (đợt 226: 3 — +1 HỢP LỆ: `proc_fb9d2621562e.log` agent `e033d2dd` (main agent), content 2026-12-01T01:18:39..07:11:38, mtime 08:25:19Z — log mới xuất hiện sau B1-226); **#170: 9** (đợt 226: 7 — +2 HỢP LỆ: `proc_fb9d2621562e` + `proc_baed4dcc9416.log` agent `62c66943`, content 03:48:31..06:03:22, mtime 06:08:40Z — cả hai đều có mtime sau B1-226).
- Exec-logs có content timestamp trong R union max gap (11:15:29–11:35:40): **0**. Trong U file max gap (15:00:33–17:35:49 24/11): **1** (`proc_a6a1bc9e3946`, 2026-11-24T15:29:48Z — như đợt 225/226; stamp time-only được định ngày bằng carry-over last_day 2026-11-24, không phải ngày mtime file).
- Lưu ý: `proc_3f732e6cee9a` content-span end 23:53:14Z là artefact trích dẫn của bản điền sẵn §14.2-223 (timestamp không ngày), không phải sự kiện 01/12 (như đợt 225/226).
- **F-227-T2-1 — LỖI ADAPT TOÀN CỤC (T2-227 tự phát hiện + sửa, 08:55–09:00Z):** `/tmp/adapt227.py` dùng `.replace("226", "227")` toàn cục, gây 6 hỏng: (a) loại trừ lịch sử `MY_AGENT_DIR_226` bị mất (c5454da0 → ID của tôi) → `proc_f327fff8a6da.log` (output hole-recheck của T2-226 REDO, trích dẫn các đầu mút hole) tạo **chứng nhảy GIẢ ở #64–#103** (lần chạy đầu: #64–#68: 1, #69–#86: 2, #100: 2); (b) UUID `MY_AGENT_DIR_221` hỏng (`2261c68d` → `2271c68d`, thư mục không tồn tại); (c) comment bảng boot trong `witness227.py` bịa đặt (eid 12266→12276, run 226→227, T2-226→T2-227); (d) `evidence-check227.py` đọc chính output chưa tồn tại của nó thay vì file đợt 226; (e) `hole-recheck227.py` sót `blind226-b1.txt` + `holerecheck226-find-stderr.txt` + NOTE "DURING round 227 opening"; (f) `m56-227.py` ADDENDUM 67 bị viết lại thành `m56-227.py/log`. **Đã sửa tất cả (12 điểm) + chạy lại sessions/witness với argv đúng** (R-gap 1795259729–1795260940; U-gap 1795532433–1795541749) — các số trên là số SAU sửa. **Bài học cho T2-228: KHÔNG BAO GIỜ replace toàn cục số đợt — chỉ thay token có neo (`roundNNN-t2`, `blindNNN`, `m-checkNNN`); sau adapt phải diff từng script và kiểm UUID + comment provenance.** (Lưu ý: thay marker `round226-t2` ×5 → `round227-t2` ×5 KHÔNG phải lỗi — đó là mẫu đứng: mỗi đợt chỉ giữ marker của đợt hiện tại.)
- **Bẫy argv sessions.py (ghi nhận):** chạy `blind227-sessions.py` KHÔNG argv cho in-gap = 0/0 giả (script vẫn ghi sessions-227.txt). `sessions-226.txt` trên đĩa cũng 0/0 vì cùng lý do — số đúng của đợt 226 (U-gap = 1) nằm trong LIMITS-226 §sessions, từ lần chạy CÓ argv. Đợt 227 đã chạy lại CÓ argv — số trên là đúng.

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

### §7.6 Chuỗi hiện hành (đợt 227)
- **W1 0-vi phạm = 0** (sau vi phạm F-226-T4-1/P4-5, 2→0). **DECODE riêng = 5** (sau F-225-P4-4; mọi cờ F-226 đều không vi phạm).
- Luật này có hiệu lực từ đợt 227. T2-227 tự kiểm ở §13: **0 vi phạm.**

## §8. Hole-recheck #26 — TẤT CẢ các hole NEW=0

- Chạy 09:01:06–09:01:45Z (find read-only toàn cây + /var/log; output `/tmp/holerecheck227-all.txt` trước, theo F-217-T2-5). Whole-tree files có mtime trong union range: **99.673** (find stderr 1 dòng: `.stagged-uploads` Permission denied — như mọi đợt).
- **Tất cả 37 hole NEW=0:** H-R1, H-R1-old, H-S1–S4, H-T1–T2, H-U1–U26, H-E1-88. Float-trap đã biết khớp đợt 226 từng số (H-S3 1, H-U2 1, H-U3 10, H-E1-88 323, H-U9 1, H-U11 1, H-S4 1, H-T2 1, H-U12 1, H-U13 2, H-U14 3, H-U15 1, H-U16 3, H-U17 3, H-U22 3, H-U23 1; còn lại 0).
- `/tmp/holerecheck227-all.txt` = **14.091.105 B / 99.673 dòng — KHÔNG đưa vào batch (>1 MB)**; giữ tại /tmp để T10 đối chiếu. Log `hole-recheck227.log` (đủ verdict từng hole) nằm trong `round227-t2/`.
- Ghi chú: `hole-recheck227.py` từng crash lần đầu (FileNotFoundError `blind226-b1.txt` — adapt sót, xem F-227-T2-1); đã sửa 3 điểm + chạy lại thành công.

## §9. Evidence-check — 41-list 0/41, 349-list 0/349, NEW missing 0/0; survivor #100 vẫn MẤT — 0/6

- 41-list: present **0** / MISSING **41**; NEW missing từ 226: **0**.
- 349-list: present **0** / MISSING **349**; NEW missing từ 226: **0**.
- Survivor #100 `proc_34889a901a7e` (agent `f2d919d6`) **vẫn MISSING — 0/6** (mất file cuối cùng giữa đợt 193 và 194).
- Ghi chú: `evidence-check227.py` từng trỏ input về chính output chưa tồn tại của nó (lỗi adapt, F-227-T2-1); đã sửa về `round226-t2/evidence-check226-*.txt` rồi chạy lại thành công (exit=0, 09:01:57Z).

## §10. EPERM #146 — sóng TẮT, lần thứ 11 liên tiếp (#136–#146)

- Probe 08:41:49Z boot #172 (11d65114): tmp+ws **ok=2 fail=0**, gate check passed (waits=0) — script nay ĐÃ CÓ gate check (nợ F-226-T2-1 / caveat T2-226 §5+§8 đã trả: probe #145 không kiểm marker trước khi ghi, lần ghi của nó rơi ~63 s sau khi DECODE đóng chỉ nhờ may mắn thời gian).
- Sweep cửa sổ [06:03:22Z, 08:41:49Z]: lần đầu 230 file *.log, chạy lại 229 file (một log live đổi mtime ra khỏi cửa sổ — đúng dự kiến); 2 file có hit, cả hai đều "sóng EPERM đã tắt" ×1 mỗi file (exec-log `proc_baed4dcc9416.log` agent `62c66943-eea5-4843-a7b1-cceeda50095b` + `round226-t2/eperm-sweep226.log`); tổng 2 lần xuất hiện, tất cả "đã tắt"; **0 "vẫn bật", 0 "CẢNH BÁO", 0 "Operation not permitted"**.
- (Đã bắt + sửa bẫy sed W0=W1 trong sweep script theo F-208 trước khi chạy.)

## §11. Drift/phi #172 — bàn giao cho T2-228 (TRUNC-BRACKET KHÔNG DÙNG ĐƯỢC)

- Drift n=15 mean **+0,238** median **+0,262** min −0,310 max +0,952; **TRUNC-BRACKET d ∈ [+0,952, +0,690) — KHÔNG HỢP LỆ / RỖNG (spread 1,262 > 1)**.
- Phi median **+0,759** range [+0,757, +0,765]; boot_est 1796109936.757–765.
- d+φ #172 mean +0,997 / median +1,021; **bracket KHÔNG HỢP LỆ — cờ cho T2-228 (không dùng trunc-bracket cho FINAL #172; dùng envelope + next-boot cross-check).**
- **SYS #172 = 1796109949** (btime +13; /proc/1 mtime +13,546 s).
- #172 head (đo trực tiếp ~08:39:50Z): journal first entry 1796109949.888Z = btime +13,888 s; wtmp begins 07:25:49.711Z = +13,711 s; /proc/1 mtime 07:25:49.546Z = +13,546 s; `journalctl --list-boots` chỉ còn #172. SYS11D6 = 1796109949 đã thêm vào `blind227-content.py` union_b.

## §12. Cửa DECODE đợt 227 — ĐÃ TÁI DỰNG ĐỦ 5 CỬA (xem §12.6 tổng kết)

### §12.1 DECODE-1 (smoke+long) — 08:42:29Z → ~08:50:46Z (MỘT cửa sổ)
- Mở 08:42:29Z (log smoke P3-227 "08:42:29 co DECODE-MEASURING da dat (smoke)" + marker mtime 08:42:29.928Z).
- Smoke 08:42:29–08:44:29Z, exit=0 08:45:29Z. Long bắt đầu 08:45:32Z ("bat dau pass normal-long 150 s"), phase 2 kết thúc 08:48:50Z + 45.000 ms nữa, exit=0 08:50:45Z. Marker vắng mặt lúc kiểm 08:51:19Z.
- **Đóng ∈ (08:50:45Z, 08:51:19Z], ước tốt nhất ~08:50:46Z** (wrapper rm ngay sau khi node exit).
- Marker tụt/xuống rồi lên lại 08:45:29–08:45:32Z giữa smoke exit và long start (`run-smoke227.sh` dòng 14 rm; `run-normal-long227.sh` dòng 23 touch) — khoảng ~3 s; ghi là MỘT cửa sổ (smoke+long, như cách xử lý DECODE-1 đợt 226) với chu kỳ này ghi chú + liệt kê sub-period (smoke 08:42:29–08:45:29Z; long 08:45:32–08:50:46Z).
- **Poller T4-227 KHÔNG có log trong DECODE-1** (poller bắt đầu 08:51:16Z; poll #1–#15 08:51:16–09:01:52Z đều `decode-flag=0`) — ghi chú để đối chiếu.

### §12.2 DECODE-2 (pass a) — ~09:07:47Z → ~09:11:43Z (MỘT cửa sổ, ~236 s)
- GOOD2 đạt good=3/3 lúc **09:07:46Z** (load1=0,80, load5=1,80 — "kiem lai load sau cho-W1 ... launch probe normal-a"); wrapper chạm marker ngay sau → mở ≈ 09:07:47Z. App ready 09:07:52Z.
- Probe: DECODE-END rebuild #7 09:10:44Z; exit=0 **09:11:43Z** → đóng ≈ 09:11:43Z (wrapper rm ngay sau exit).
- **Đối chiếu poller T4 (đầy đủ):** poll #22 09:07:09Z flag=0 → #23 09:07:54Z flag=1 (mở giữa hai poll); flag=1 liên tục #23–#28 (09:07:54–09:11:40Z); #29 09:12:25Z flag=0. Poller tự ghi "DECODE-WINDOW-MO 09:07:54Z" và "DECODE-WINDOW-DONG 09:07:54Z..09:12:25Z (~271 s theo poll)". Poll #27/#28 có "check-only BO QUA (DECODE-MEASURING dang bat — no F-227-T4-2)" — poller bỏ qua ghi check-only trong cửa sổ, ĐÚNG §7.2.
- Early-rate sau pass a (driver 09:11:43Z): EARLY-RATE long+a 0/16 = 0,0% (ngưỡng 15%); "khong bat sampler v2 cho b/c/d".

### §12.3 DECODE-3 (pass b) — ~09:20:41Z → ~09:24:37Z (MỘT cửa sổ, ~236 s)
- Wrapper bắt đầu GOOD2 09:11:43Z (sau pass a); GOOD2 đạt good=3/3 lúc **09:20:40Z** (load1=0,54, load5=1,26 — "launch probe normal-b") → mở ≈ 09:20:41Z. App ready 09:20:46Z; 09:20:55 bấm ngược ghi 90.000 ms; pha 2 09:22:43Z (+45.000 ms); DECODE-END rebuild #6/#7 09:23:38Z; exit=0 **09:24:37Z** ("normal-b att1 xong exit=0", "normal-b OK att1") → đóng ≈ 09:24:37Z.
- **KHÔNG có phủ poller T4:** poller T4 đã thoát 09:20:22Z ("attempt2-11d65114 chay xong, exit=0, da-dung-ngan-sach=2/3; 20/20 + LOP B DAT 5/5 + tickCost median=53,0ms <=60 — LUOT HOP LE, thoat poller") — 19 s TRƯỚC khi marker pass b lên. Lần đọc flag cuối của poller là #29 09:12:25Z flag=0. Cửa sổ này chỉ có nguồn P3 (wrapper log + probe log). T4 attempt 1 chạy 09:12:26Z–~09:1xZ và attempt 2 xong 09:20:22Z (W1 mở trong lúc pass b chờ GOOD2 — giải thích load5 cao 2,02–2,52 lúc 09:11:58–09:12:13Z).

### §12.4 DECODE-4 (pass c) — ~09:30:22Z → ~09:34:16Z (MỘT cửa sổ, ~234 s)
- Wrapper bắt đầu GOOD2 09:24:37Z (sau pass b); GOOD2 đạt good=3/3 lúc **09:30:21Z** (load1=0,35, load5=0,95 — "launch probe normal-c") → mở ≈ 09:30:22Z. App ready 09:30:29Z; 09:30:38 bấm ngược ghi 90.000 ms; pha 2 09:32:24Z (+45.000 ms); DECODE-END rebuild #7 09:33:18Z; exit=0 **09:34:16Z** → đóng ≈ 09:34:16Z.
- **KHÔNG có phủ poller T4** (poller đã thoát 09:20:22Z — xem §12.3). Chỉ có nguồn P3 (wrapper log + probe log).
- Driver log chưa ghi pass c lúc kiểm 09:36:52Z (dòng cuối vẫn 09:24:37Z "normal-b OK att1") — driver ghi log sau khi khởi động pass d hoặc chưa flush; không ảnh hưởng cửa sổ (probe log + exit=0 là nguồn chính).

### §12.5 DECODE-5 (pass d) — ~09:45:20Z → ~09:49:17Z (MỘT cửa sổ, ~237 s)
- Wrapper bắt đầu GOOD2 09:34:17Z (sau pass c); GOOD2 đạt good=3/3 lúc **09:45:19Z** (load1=0,65, load5=1,49 — "launch probe normal-d") → mở ≈ 09:45:20Z. App ready 09:45:26Z; 09:45:36 bấm ngược ghi 90.000 ms; pha 2 09:47:24Z ("da End, playhead=null (ky vong ~300)" + bấm ngược lại ghi thêm 45.000 ms); DECODE-END rebuild #6/#7 09:48:18Z; exit=0 **09:49:17Z** → đóng ≈ 09:49:17Z.
- **KHÔNG có phủ poller T4** (poller đã thoát 09:20:22Z — xem §12.3). Chỉ có nguồn P3 (wrapper log + probe log).
- Driver log KHÔNG ghi pass c/d (dòng cuối vẫn 09:24:37Z "normal-b OK att1" lúc kiểm 09:52:09Z) — driver `run-abcd227-redo.sh` dường như chỉ log đến pass b; probe log + exit=0 của từng pass là nguồn chính cho DECODE-4/5.

### §12.6 Tổng kết cửa DECODE đợt 227 — 5 cửa sổ (đã tái dựng đủ)
| Cửa | Pass | Mở (≈) | Đóng (≈) | Dài | Phủ poller T4 |
|---|---|---|---|---|---|
| DECODE-1 | smoke+long | 08:42:29Z | ~08:50:46Z | ~497 s | KHÔNG (poller chưa chạy) |
| DECODE-2 | a | ~09:07:47Z | ~09:11:43Z | ~236 s | ĐẦY ĐỦ (#23–#28) |
| DECODE-3 | b | ~09:20:41Z | ~09:24:37Z | ~236 s | KHÔNG (poller thoát 09:20:22Z) |
| DECODE-4 | c | ~09:30:22Z | ~09:34:16Z | ~234 s | KHÔNG |
| DECODE-5 | d | ~09:45:20Z | ~09:49:17Z | ~237 s | KHÔNG |
- Tổng 5 cửa sổ; tất cả 6 pass P3 (smoke + long + a/b/c/d) đều chạy exit=0. Chỉ DECODE-2 có phủ poller đầy đủ (T4 poller chạy 08:51:16–09:20:22Z rồi thoát sau attempt 2 hợp lệ — "LUOT HOP LE, thoat poller"); DECODE-1 không có poller vì poller chưa khởi động; DECODE-3/4/5 không có poller vì poller đã thoát. Nợ F-226-T4-15 đã trả: đợt này ghi đủ mọi cửa để T10-227 đối chiếu — nhưng T10 lưu ý: 4/5 cửa chỉ có nguồn P3, không có đối chiếu độc lập từ poller.

### §12.3 Sổ cái đợt 226 đã sửa (để T10-227 đối chiếu §13(13); parent (l)-226 cho phép chỉ sửa sổ cái cửa sổ)
- Đợt 226 có **NĂM cửa sổ, không phải hai**: DECODE-1 smoke+long ~05:52:42–06:02:35Z; DECODE-2 pass a 06:29:08–06:33:16Z (poller T4 #50–55: 06:29:20–06:33:09Z); DECODE-3 pass b 06:42:34–06:46:46Z (poller #59–64: 06:42:37–06:46:26Z; T9 tương tự); DECODE-4 pass c 06:57:48–07:02:06Z (KHÔNG có phủ poller — poller exit 06:56:01Z); DECODE-5 pass d 07:09:24–07:13:32Z (T4 ghi nhận tái xuất 07:09:24Z; F-226-T4-15 là T4 ghi LIMITS 07:11:38Z trong cửa sổ này). P3-226 §8: marker dựng trước mỗi probe, gỡ ngay sau (6/6 pass).

## §13. Tự kiểm W1/DECODE của T2-227 — 0 vi phạm (CUỐI — đóng cờ 09:52Z)

- Probe EPERM gate-checked. Blind gen: 8×60 s chờ DECODE trước repo-1 (đúng), mọi lần ghi đều gate-checked.
- Chuỗi merged/content/sessions/witness 08:55:31–08:56:06Z: kiểm cổng sạch trước TỪNG script, tất cả exit=0.
- Sweep chạy lại + relaunch m56 phát 08:51:27Z / ~08:53Z với cổng sạch TRƯỚC khi marker pass-a mở — quy tắc độ trễ §7.1(2) bao phủ hoàn thành trong cửa sổ (deliverable đã khai báo, cổng kiểm sạch lúc phát).
- Mọi lần sửa script (sessions/witness/evidence-check/hole-recheck/m56) đều gate-checked trong cùng lệnh; các lần chạy lại sessions/witness 08:57:22–08:57:26Z và 09:00:4xZ đều lúc marker vắng (kiểm DECODE vắng 08:51:19Z–09:03:20Z).
- **Bản nháp LIMITS viết 09:03–09:04Z lúc mọi marker vắng. Các lần cập nhật §12 (09:26:40Z DECODE-2/3; 09:36:56Z DECODE-4; 09:52:13Z DECODE-5) đều lúc mọi marker vắng (kiểm trong cùng lệnh trước mỗi edit).** Một lần ĐỊNH sửa lúc 09:14:26Z đã HỦY vì W1 đang bật (T4 attempt 1) — chờ gap rồi mới sửa (đúng §7.5; không có lần ghi nào trong lúc marker hiện).
- Lần chạy hole-recheck (09:01:06Z), evidence-check (09:01:57Z), m56 relaunch (~08:53Z) đều gate-checked; m56 lần đầu 08:51:27Z chết lặng (không log, process biến mất — nhiều khả năng output_drain_timeout session cleanup; monitor sleep 240 s lúc ~09:25Z cũng bị SIGTERM tương tự — ghi nhận, không ảnh hưởng kết quả).
- **Tổng kết: 0 vi phạm W1, 0 vi phạm DECODE trong toàn bộ đợt 227. Chuỗi W1 0-vi phạm GIỮ 0; chuỗi DECODE riêng GIỮ 5.**

## §14. (q) Chuỗi đếm + bàn giao + provenance

- **(q) Chuỗi đếm đúng:** T10-227 trước 263 → sau 264; điều phối-227 = 265; parent-227 trước 265 → sau 266. (KHÔNG dùng "257→258/259/259→260" của T10-226 — SAI −3.)
- **(m) n: 84/98 → 85/99** (FINAL #171 = 1). **ENOSPC: chuỗi 74→75; tập 19→20; liên tiếp 9→10. (m) #56: tổng GIỮ 222, attempt 69 +0. token_usage: không wipe lần 3. Blind #70: B1 2026-12-01T08:43:18Z; merged 23.376 marks (+317); U UNION-B 40.759 marks, max gap 8.372 s MỞ. EPERM #146: ok=2 fail=0; sóng TẮT lần thứ 11. W1 chuỗi 0; DECODE chuỗi 5.**
- **Bàn giao cho T2-228:** (1) drift/phi #172 bracket KHÔNG HỢP LỆ — không dùng trunc-bracket cho FINAL #172; (2) adapt script chỉ thay token có neo, diff từng file sau adapt (F-227-T2-1); (3) sessions.py PHẢI chạy CÓ argv gap (R 1795259729–1795260940 → cập nhật theo merged đợt 228; U 1795532433–1795541749) — chạy không argv cho in-gap 0/0 giả; (4) ADDENDUM 67/68/69 đã đủ trong `m56-227.py` — đợt 228 tiếp tục ADDENDUM 70; (5) hole-recheck #26 TẤT CẢ NEW=0; evidence-check survivor #100 vẫn MẤT 0/6.
- **File bằng chứng đợt 227** (`hidden_files/round227-t2/`): `blind227-{repo-1,hidden_files,outside,tmp,fifthscope}.txt`, `blind227-b1.txt`, `blind227-{gen,merged,content,sessions,witness}.log`, `sessions-227.txt`, `drift227.log`, `phi227.log`, `eperm-sweep227.log`, `hole-recheck227.log`, `evidence-check227.{log,349.txt,missing.txt,newmissing.txt,41missing.txt}`, `m56-227.log`, `m56-227.py` (ADDENDUM 67/68/69). `/tmp/holerecheck227-all.txt` (14.091.105 B) KHÔNG stage.
- **Đóng cờ:** LIMITS này hoàn tất 09:52Z; §12 đủ 5 cửa DECODE; §13 tự kiểm cuối 0 vi phạm; nguồn kiểm lại lần cuối 09:52:13Z — tất cả khớp baseline (agg 220–226 + GAP §154). Cờ nộp trước ~11:00Z (hạn cứng 11:35:51Z).
