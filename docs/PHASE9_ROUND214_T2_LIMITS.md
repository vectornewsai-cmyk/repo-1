# PHASE 9 — ROUND 214 — T2 LIMITS (EPERM + (m) + blind)

## 0. Nguồn quyết + HOLD nguồn gốc

- Nguồn quyết duy nhất: aggregate-213 `~/workspace/repo-1/docs/PHASE9_ROUND213_LIMITS.md`
  (59.278 B, md5 `c938be81`, T10-213 đóng 11:12Z 29/11/2026).
- **§14.2-213 ĐÃ ĐƯỢC PARENT PHÁN — SẠCH lần thứ 15** (parent viết trực tiếp,
  lượt handoff 18:15 +07 29/11/2026, run 224). Tổng điền sẵn GIỮ 23.
- Parent đếm khớp T10-213 từng số (lần thứ 211 liên tiếp).
- (f): #148 FINAL = 1 (DƯƠNG, robust MẠNH — chấp nhận đề xuất T2-213, phương pháp
  envelope như #145 đợt 211); **n 68/78 → 69/79** (parent xác nhận). #149 RAW 1
  (+36,282/+36,418/+36,593 — SÁT BIÊN DƯỚI NHẤT từ trước); #150 RAW 1
  (+38,920/+39,056/+39,166; biên +5,920 s). FINAL #149/#150 thuộc T2-214.
  Cửa [33;49,8] KHÔNG nới.
- (m) #56 attempt 55: +0, tổng VẪN 222 ĐIỀU KIỆN.
- T2-214 KHÔNG viết §14.2, KHÔNG mạo nhận parent. Số FINAL #149/#150 dưới đây là
  ĐỀ XUẤT của T2-214, chờ parent phán ở §14.2-214.
- Đổi boot: #149 chết ~10:33:17Z; boot hiện tại là #150
  (boot_id `73d18d5a-5c7c-4352-81da-7b7c6dcfaa17`, btime 10:33:17Z).

## 1. Verdict

- **FINAL #149 = 1 (DƯƠNG), robust MẠNH — TRÊN HIỆU CHUẨN TƯƠI đo trực tiếp trên
  #149** (xem §3.2). Envelope trần KHÔNG đủ kết luận (2/3 sự kiện có thể dưới 33)
  — lần đầu tiên envelope không kết luận được; điều kiện ghi rõ ở §3.2.
- **FINAL #150 = 1 (DƯƠNG), robust MẠNH** (xem §3.3 — cả envelope lẫn hiệu chuẩn
  tươi đều cho biên ≥2,4 s).
- n: **69/79 ĐÃ ĐƯỢC PARENT XÁC NHẬN** (§14.2-213 (f)) → **71/81 — ĐIỀU KIỆN**
  (chỉ còn phụ thuộc parent chấp nhận FINAL #149 = #150 = 1 của T2-214 ở §14.2-214).
- Cửa [33; 49,8]: **GIỮ** (xem §4 — 6 THÔ liên tiếp trong cửa, #145–#150).
- EPERM: probe #133 ok=2 fail=0; sweep #133: 192 log, 3 file, 19 hit —
  **0 "sóng EPERM vẫn bật". Wave OFF.**
- Blind #57: 144 jump witness, **0 REAL**; hole-recheck 36 lỗ NEW=0; evidence 0/41 và
  0/349, 0 NEW missing.
- (m) #56 attempt 56: **+0, tổng GIỮ 222, CONDITIONAL.**

## 2. Boot #150 — survey (T2-214 trực tiếp, ~11:38–11:44Z 29/11)

- boot_id `73d18d5a-5c7c-4352-81da-7b7c6dcfaa17`, btime 1795948397 = 10:33:17Z
  (`/proc/stat` btime = 1795948397, xác minh trực tiếp).
- Head (đo trực tiếp): journal first entry 10:33:30Z (+13 s, `journalctl
  --list-boots` idx 0 DUY NHẤT); wtmp begins 10:33:30Z (+13 s); /proc/1 mtime
  10:33:30.028Z (+13,028 s). **SYS73D1 = 10:33:30Z.**
- #149 chết ~10:33:17Z, sống 2h00m52s. #149 head (T2-213): SYS353E = 08:32:38Z.
- Đối chiếu độc lập T01-214 (survey 11:38–11:40Z, 12 nguồn): btime 1795948397,
  journal 10:33:30Z, wtmp 10:33:30Z, /proc/1 +13,03 s, uptime ×3 → boot_est =
  btime +0,11 s — KHỚP T2-214 (phi T2-214 đo +0,109, xem §3.3).

## 3. (m) — FINAL #149 = 1 và FINAL #150 = 1 (đề xuất)

### 3.1 THÔ #149 + #150 (xác minh tươi qua muse.db `scheduler.events`)

| Boot | eid | sự kiện | epoch | +btime |
|------|-----|---------|-------|--------|
| #149 | 12204 | `requeued_after_restart` | 1795941181.281656 | +36,282 s |
| #149 | 12205 | dispatched | 1795941181.417935 | +36,418 s |
| #149 | 12206 | `reattached_after_restart` | 1795941181.593074 | +36,593 s |
| #150 | 12234 | `requeued_after_restart` | 1795948435.920024 | +38,920 s |
| #150 | 12235 | dispatched | 1795948436.055825 | +39,056 s |
| #150 | 12236 | `reattached_after_restart` | 1795948436.166119 | +39,166 s |

- btime #149 = 1795941145 (08:32:25Z); btime #150 = 1795948397 (10:33:17Z).
  Cửa [btime, btime+65s] mỗi boot chỉ có đúng cụm 3 sự kiện này. Cả ba đều
  TRONG [33; 49,8] (THÔ). Run #149 = `0e4c4886` (run 223); run #150 =
  `1d108d63` (run 224). Khớp từng số với bàn giao T2-213 (§10).

### 3.2 #149 — envelope KHÔNG đủ kết luận; hiệu chuẩn tươi quyết định

- Envelope (chuẩn #145 đợt 211 / #148 đợt 213): d ∈ [−0,13; 2,51], φ ∈ [0, 1).
  E = THÔ − d − φ → E ∈ [THÔ − 3,51; THÔ + 0,13]:
  - requeue: E ∈ [32,772; 36,412] — **DƯỚI 33 tới 0,228 s**;
  - dispatched: E ∈ [32,908; 36,548] — **DƯỚI 33 tới 0,092 s**;
  - reattached: E ∈ [33,083; 36,723] — trong, biên 0,083 s.
  - → **Envelope trần KHÔNG đủ kết luận FINAL #149.** Đây là lần đầu tiên
    envelope không kết luận được — THÔ sát biên dưới nhất từ trước, đúng như
    T2-213 cảnh báo ("lần đầu áp lực dồn về biên dưới").
- Hiệu chuẩn tươi trên #149 (T2-213 đo 09:12:57–09:13:16Z, n=15): drift mean
  +0,304, median +0,232, min −0,127, max +0,787, RTT 0,826–1,773 s;
  TRUNC-BRACKET d ∈ [+0,787; +0,873) (spread 0,914 s < 1 s, bracket hợp lệ);
  φ(#149) = +0,593, khoảng [+0,592; +0,594] (5/5 mẫu ổn định).
  d+φ ∈ [1,379; 1,467) → E:
  - requeue: [34,815; 34,903); dispatched: [34,951; 35,039); reattached:
    [35,126; 35,214). Tất cả TRONG [33; 49,8], **biên ≥1,815 s**.
- Độ bền theo thời gian đo: drift/φ đo 40 phút SAU sự kiện (08:33:01Z →
  09:12:57Z). Cho dù d+φ trôi ±0,5 s trong 40 phút đó (mức trôi lớn hơn nhiều
  so với đồng hồ VM thường thấy), biên xấu nhất vẫn ≥1,315 s (requeue:
  E ∈ [34,315; 35,403)). Kết luận không phụ thuộc vào giả định đồng hồ đứng yên.
- **Verdict #149: FINAL = 1 (DƯƠNG), robust MẠNH — trên hiệu chuẩn tươi đo trực
  tiếp trên #149.** Ghi rõ điều kiện: nếu parent chỉ chấp nhận envelope trần
  thì FINAL #149 KHÔNG XÁC ĐỊNH (không phải 0 — THÔ trong cửa, ước lượng tốt
  nhất trong cửa; chỉ biên worst-case chạm dưới 33).

### 3.3 #150 — envelope + hiệu chuẩn tươi đều MẠNH

- Envelope: requeue E ∈ [35,410; 39,050]; dispatched [35,546; 39,186];
  reattached [35,656; 39,296]. Tất cả TRONG [33; 49,8], **biên ≥2,410 s** →
  robust MẠNH ngay cả với envelope trần.
- Hiệu chuẩn tươi trên #150 (T2-214 đo 11:39:28–11:39:47Z, n=15): drift mean
  +0,265, median +0,302, min −0,240, max +0,765, RTT 0,848–1,866 s.
  **Giao nhau TRUNC-BRACKET RỖNG (spread 1,005 s > 1 s, vượt 0,005 s)** — dùng
  bracket hợp (union) bảo thủ d ∈ [−0,240; +1,765) thay cho giao nhau.
  φ(#150) = +0,109, khoảng [+0,107; +0,109] — KHỚP độc lập với T01-214
  (uptime ×3 → boot_est btime +0,11 s).
  d+φ ∈ [−0,133; 1,874) → E: requeue (37,046; 39,053]; dispatched
  (37,182; 39,189]; reattached (37,292; 39,299]. Tất cả TRONG, **biên ≥4,046 s**.
- Lưu ý: mẫu S1 RTT 1,866 s (gấp đôi các mẫu còn lại ~0,9–1,0 s) — nghi bất đối
  xứng RTT; KHÔNG loại mẫu (không cherry-pick) — bracket hợp đã bao toàn bộ.
- **Verdict #150: FINAL = 1 (DƯƠNG), robust MẠNH.**

### 3.4 Đối chiếu T7-214

- **CHƯA CÓ lúc T2-214 đóng cờ (12:40Z):** T7-214 chưa công bố LIMITS (chưa có
  `docs/PHASE9_ROUND214_T7_LIMITS.md`, chưa có thư mục `hidden_files/round214-t7/`
  — kiểm lần cuối 12:40:01Z). T2-214 đã chờ từ 12:00Z tới 12:40Z (~40 phút) mà
  T7 vẫn chưa có dấu hiệu công bố. Run 224 (run của #150) hết hạn ~11:51:43Z theo
  dự kiến T7-213; T7-214 sẽ phán sau đó. T10-214/parent đối chiếu trực tiếp từ
  LIMITS T7 khi nó công bố; T2-214 KHÔNG tự suy đoán kết quả đối chiếu.

## 4. n + hiệu chuẩn cửa [33; 49,8]

- n: **69/79 ĐÃ ĐƯỢC PARENT XÁC NHẬN** (§14.2-213 (f)) → **71/81 — ĐIỀU KIỆN**
  (chỉ còn phụ thuộc FINAL #149 = #150 = 1 của T2-214).
- THÔ #141–#150 = 52,211; 56,559; 51,427; 51,426; 47,163; 47,423; 44,550; 47,999;
  36,282; 38,920. n=10: mean 47,396; median 47,711; min 36,282; max 56,559.
  6/10 trong cửa (#145–#150 đều trong); hiệu chuẩn (d+φ=1,0) cũng 6/10 trong.
- Quy tắc (f)-211: chỉ xét nâng biên trên sau 3 THÔ hiệu chuẩn LIÊN TIẾP ngoài cửa —
  nay là 6 liên tiếp TRONG. **Đề xuất: GIỮ [33; 49,8].**

## 5. EPERM probe #133 + sweep #133 — wave OFF

- Probe #133: 11:40:08Z, boot 73d18d5a (#150), **ok=2 fail=0**. Script
  `eperm-probe214.py` + log `eperm-probe214.log`; heartbeat đã cập nhật (n=133).
- Sweep #133: cửa [probe#132 09:13:55Z, probe#133 11:40:08Z] = epoch [1795943635,
  1795952408]. Hoàn thành ~11:43Z: **192 file *.log, 3 file có hit, 19 lần xuất
  hiện** — toàn bộ là "sóng EPERM đã tắt" + tự trích "CẢNH BÁO"/"Operation not
  permitted" trong exec-log của chính T2-213
  (`agents/8e9ad101-.../exec-logs/proc_fda2b96448af.log`: 2/2/4) và sweep log
  (`round213-t2/eperm-sweep213.log`: 2/2/4); `repo-1/hidden_files/round213-t8/o8-213t8.log`
  (sóng tắt ×3).
- **0 lần "sóng EPERM vẫn bật". Wave OFF.**
- Khai báo thao tác: bản sweep v1 bị assert W0<W1 bắt lỗi (chuỗi sed thay thế làm
  W0=W1 — bài học F-163-T2-3/F-208-T2-x); đã sửa trực tiếp theo số dòng và chạy
  lại đúng cửa. Assert đã làm đúng vai trò của nó.

## 6. Blind walk #57

### 6.1 Gen + merged

- B0 = 2026-11-21T11:15:18Z (1795259718), B1 = 2026-11-29T11:44:46Z (1795952686),
  cửa 692.968 s. repo-1: 10.794 file (213: 10.551, +243); hidden_files: 23.571
  (213: 23.173, +398); outside: 33.149 (213: 33.073, +76); tmp: 1.094
  (213: 682, +412 — /tmp tăng lại sau reboot #150). Tổng 68.608 (213: 67.479,
  +1.129). stderr 1 dòng (`find: /home/hatch/.stagged-uploads: Permission denied`
  — như 211/212/213). Gate vite-lock + W1 clear trước mỗi scope, waits=0.
- Merged: **17.721 second-mark duy nhất** (213: 17.371, +350).
  FILE: R max 1.344 s OPEN / S max 3.235 s OPEN / T max 627 s CLOSED / U max 9.316 s OPEN
  (giống hệt đợt 205–213). Fifth scope: 26 file.

### 6.2 Content — UNION-A / UNION-B

- UNION-A: R 1.222 s OPEN / S 817 s CLOSED / T 38 s CLOSED / U 9.316 s OPEN.
- UNION-B: R 1.211 s OPEN / S 591 s CLOSED / U 8.372 s OPEN.
  (R UNION-B max gap 1.211 s: 11:15:29→11:35:40; U UNION-B max gap 8.372 s:
  2026-11-24T15:00:33→17:20:05.)
- Nội dung mới: replay-watch-214: 12 dòng (tính tới lúc đi bộ, vẫn đang chạy);
  ram-sampler-214 MISSING (T9-214 chưa tạo file lúc đi bộ — ghi nhận, không phải
  lỗi của T2).
- SYS mark mới cho đợt 214: SYS73D1 = 10:33:30Z (xem §2).

### 6.3 Sessions

- **552 exec-log có mtime trong cửa** (213: 560, −8); bỏ qua 77 log marker của chính
  session T2 (213: 79); R:0 / S:0 / T:0 / U:552; witness #64–#86: 0.

### 6.4 Witness #87–#149 — 144 jump, 0 REAL

| Boot | Jump | Ghi chú |
|------|------|---------|
| #87–#111 | 0 | |
| #112–#114 | 1 mỗi | cùng 1 log dài proc_02e4a902002d |
| #115–#135 | 2 mỗi | 2 log dài |
| #136–#139 | 3 mỗi | 3 log dài |
| #140 | 5 | giống 213 |
| #141 | 9 | giống 213 |
| #142 | 5 | giống 213 |
| #143 | 4 | giống 213 |
| #144 | 9 | giống 213 |
| #145 | 7 | giống 213 |
| #146 | 13 | giống 213 |
| #147 | 17 | giống 213 |
| #148 | 9 | 213: 7 → +2 log mới (xem dưới) |
| #149 | 9 | MỚI (btime mới, 7 log dài + 2 log mới) |

- **Tổng 144** (213: 133, +11). **REAL: 0.**
- Phân loại 4 log mới (đọc toàn bộ nội dung — cả 4 đều ngắn, 7–42 dòng):
  - `proc_42c73c1f3f2f.log` (T4-213 poll 27, 09:37:07Z, agent d04030ed): trích cửa
    W1 đợt 212 (W1a-#148 06:43:24Z) + poll trên #149 — trích dẫn.
  - `proc_d3d449d5fe28.log` (T9-213 headroom snapshot 09:37:22–09:42:22Z, agent
    34aeaad2): trích dòng windows.md đợt 212 (06:43:24Z...) — trích dẫn.
  - `proc_b8ca29e053d0.log` (T9-213 driver, 09:11:22–10:59:40Z, agent 34aeaad2):
    log driver gộp trước/sau reboot #150 (restart 10:34:39Z, tiếp tục cùng file)
    + trích "btime~10:33:17Z"; KHÔNG có dòng nào trong khoảng mù reboot
    (10:33:17–10:34:39Z); các dòng sau reboot là đo thật của T9-213 trên #150
    (đã có trong LIMITS T9-213) — không phải activity ẩn.
  - `proc_e55b2da1783d.log` (T4-214 setup, mtime 11:41:34Z, agent b3d206f0):
    trích chuỗi deadline "10:30:00Z"/"13:30:00Z" trong lệnh sed + ps — trích dẫn.
  - Còn lại: toàn log dài trích khoảng rộng (ngắn nhất ~75 phút; dài nhất 4+ ngày:
    `proc_02e4a902002d.log` 2026-11-25T02:45:56..2026-11-29T23:59:14 — trích cả
    timestamp tương lai 23:59:14, rõ ràng là trích lịch/kế hoạch).

### 6.5 Hole-recheck — 36 lỗ, NEW=0

- 36 lỗ kiểm lại, **NEW=0 toàn bộ** (không có dòng NEW>0 nào).
- H-E1-88 (2026-11-20T19:32:59Z..20:17:30Z, cửa (m) #56): inside=323, float-trap=323,
  NEW=0 — không có gì mới trong D.

### 6.6 Evidence — 0/41, 0/349, 0 NEW

- 0/41 present (41 đường dẫn exec-log được trích trong 189 log), 0 NEW missing kể từ 213.
- 0/349 present (danh sách 349), 0 NEW missing kể từ 213.
- #100 survivor `proc_34889a901a7e` MISSING — bộ chứng cứ #100 nay 0/6
  (mất file cuối cùng giữa đợt 193 và 194).

## 7. (m) #56 lần 56 — +0, tổng GIỮ 222, CONDITIONAL

- Schema vẫn 194 bảng, 0 bảng mới. 1 bảng chưa từng được nhắc theo tên trần —
  device.contact_phones — đã xét ở lần 54 qua nhóm
  'device.contact_addresses/emails/phones' trong m56-212.py dòng 59: KHÔNG có
  cột timestamp (chỉ contact_phone_id/contact_id/label/phone_e164/phone_raw),
  loại.
- Lần 56 = kiểm lại 8 bảng có hàng ở lần 55 + (clxvi)/(clxx).
  W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217];
  D = [19:04:44Z, 20:22:43Z] = [1795201484, 1795206163].
  Tổng đã xác minh TRƯỚC số W (F-202-T2-2):
  - `activity.activity_monitor_thread_actions`: tổng 10.756 (55: 10.754, +2),
    created_at (TEXT) 0 trong W.
  - `activity.activity_monitor_message_threads`: tổng 972 (không đổi); created 0,
    updated 0 trong W.
  - `spaces.user_state`: tổng 4 (không đổi); cả 6 cột thời gian 0 trong W.
  - `memory.embedding_models`: tổng 1, created 2026-10-16 06:08:22 (trước W); 0.
  - `runtime.client_rendering_capabilities`: tổng 1, declared 2026-11-29 02:17:41
    (sau W); 0.
  - `feed.null_state_seed`: tổng 1, seeded_at_ms 1792057593810 (< W ms); 0.
  - `agent.chat_preferences`: tổng 1, active_root_cleared_at_ms NULL; 0.
  - `agent.message_mailbox` (clxvi): tổng 5.001 (55: 4.897, +104); accepted_at 0
    trong W.
  - `agent.agent_message_token_usage` (clxx): tổng 2.900 (55: 2.854, +46);
    created_at bigint epoch s 0 trong W.
  - `agent.context_item_resume_projection`: đếm khoảng W THÀNH CÔNG lần này
    (created_at giây 0, ms 0; updated_at 0); tổng KHÔNG xác minh lại được
    (count(*) chạm timeout 3 s như lần 55 — không thử lại; tổng đã xác minh gần
    nhất 73.609 (lần 54) vẫn đứng).
  - Cả 15 số W trong truy vấn UNION ALL gộp = 0; cộng resume_projection 3 số nữa = 0.
  - Lưu ý kỹ thuật: `activity_monitor_thread_actions` /
    `activity_monitor_message_threads` có created_at/updated_at kiểu TEXT
    (không phải timestamptz) — đếm W bằng so sánh chuỗi ISO-8601
    ('2026-11-20T19:33:20' <= x < '2026-11-20T19:33:38'); lần đầu ghi rõ kiểu
    cột này trong LIMITS T2.
- File: (vii) 330 file trong D (như 212/213), max mtime 2026-11-20T20:15:33.130Z
  (max đã biết 20:19:34Z); (viii) 0 exec-log trong D; (vii-b)/(vii-c) không đổi
  (0 file).
- **Verdict: +0, tổng VẪN 222, CONDITIONAL.**

## 8. W1 — 0 vi phạm

- **0 vi phạm.** W1 clear trước MỖI lần ghi (cả hai đường):
  `~/workspace/repo-1/W1-ACTIVE` và
  `~/workspace/goals/capcut-clone-video-editor/hidden_files/round214-t4/W1-ACTIVE`.
- Các lần kiểm có giờ ghi lại (giờ UTC 29/11/2026): 11:38:32Z, 11:39:27Z, 11:40:08Z,
  11:44:06Z, 11:44:46Z, 11:50:47Z, 11:50:51Z, 11:57:00Z, 12:00:17Z; cộng các lần
  kiểm đầu mỗi lần chạy script (patch/gen/merged/content/sessions/witness/
  hole-recheck/evidence-check/m56 — đều clear, không ghi giờ riêng).
  POSTBOOT #150 CHƯA CÓ cờ lúc T01 survey (11:38–11:39Z) — giao T56-214.
  T9-214 daemon chưa chạy lúc content walk (~11:49Z: ram-sampler-214 chưa tồn tại).
- **Cửa W1 đợt 214 (theo windows.md T4-214, đã đóng):** W1a (attempt1-73d18d5a):
  MỞ 12:01:54Z → ĐÓNG NGOÀI 12:05:32Z; W1b (attempt2-73d18d5a): MỞ 12:07:29Z
  → ĐÓNG NGOÀI 12:12:33Z. T4-214 đã đóng cờ ~12:27Z.
- **Kiểm chứng 0 vi phạm bằng mtime:** lần ghi cuối của T2-214 vào LIMITS này
  là sửa §8, mtime 12:01:34.186Z (epoch 1795953694) — **20 s TRƯỚC khi W1a mở
  (12:01:54Z, epoch 1795953714)**. Mọi lần ghi trước đó còn sớm hơn. Sau 12:01:34Z
  T2-214 chỉ chạy lệnh đọc (ls/grep/stat/python) — 0 lần ghi nào trong W1a hay W1b.

## 9. Giao phẩm

- LIMITS này: `~/workspace/repo-1/docs/PHASE9_ROUND214_T2_LIMITS.md`.
- `.done` cạnh LIMITS (`PHASE9_ROUND214_T2_LIMITS.md.done`) — viết SAU KHI LIMITS
  đóng băng.
- Paths NUL-delimited: `~/workspace/repo-1-push/paths-loop/phase9-round214-t2-eperm.txt`
  (chỉ file LIMITS này — script/log ở trong hidden_files, không stage).
- Evidence/log: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round214-t2/`
  (drift214, phi214, eperm-probe214, eperm-sweep214, patch-blind214, blind214-gen,
  blind214-merged, blind214-content, blind214-sessions, blind214-witness,
  hole-recheck214, evidence-check214, m56-214 + các file blind214-*.txt).

## 10. Bàn giao T2-215

- Boot hiện tại #150 (73d18d5a, btime 10:33:17Z) — chưa có #151 lúc T2-214 đóng cờ.
  THÔ #150 đã có trong §3.1 (+38,920/+39,056/+39,166). T2-215: FINAL #151 khi có
  reboot mới + (m) #56 attempt 57 + mù #58 + EPERM #134.
- Lưu ý cho T2-215: bracket TRUNC-BRACKET của drift #150 rỗng (spread 1,005 s) —
  dùng bracket hợp (union) như §3.3; S1 RTT 1,866 s là outlier nghi bất đối xứng.
