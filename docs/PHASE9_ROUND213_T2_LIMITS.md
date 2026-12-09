# PHASE 9 — ROUND 213 — T2 LIMITS (EPERM + (m) + blind)

## 0. Nguồn quyết + HOLD nguồn gốc

- Nguồn quyết duy nhất: aggregate-212 `~/workspace/repo-1/docs/PHASE9_ROUND212_LIMITS.md`
  (70.669 B, md5 `742eb32b`, T10-212 đóng 08:41:32Z 29/11/2026).
- **§14.2-212 ĐÃ ĐƯỢC PARENT PHÁN — HOLD ĐÃ GIẢI** (điều phối cập nhật 16:44 +07 29/11/2026;
  T2-213 xác minh độc lập trên đĩa: aggregate-212 = 86.037 B, md5 `2c5e9a1e`, mtime 09:04:35Z,
  §14.2 đủ 24 bullet (a)–(r), header "(parent viết trực tiếp, lượt handoff 15:51 +07 29/11/2026,
  run 223 TIMEOUT)").
- Parent đếm khớp T10-212 từng số (lần thứ 207 liên tiếp); **§14.2-212 SẠCH — lần sạch thứ 14;
  tổng điền sẵn GIỮ 23.**
- (f): #146 FINAL = 1, #147 FINAL = 1 (cả hai DƯƠNG, robust MẠNH); **n 66/76 → 68/78**
  (parent xác nhận). #148 RAW 1 — FINAL thuộc T2-213 (nhiệm vụ của T2-213, không đổi).
  Cửa [33;49,8] KHÔNG nới.
- **Bất đồng nguồn gốc T5-212 ĐÃ ĐÓNG: §14.2-211 LÀ quyết thật của parent (Chuỗi B THẬT)** —
  4 mâu thuẫn T5 nêu đều đã giải (xem §14.2-212 (q)); T5 báo qua đúng kênh HOLD, KHÔNG có
  hình phạt nào cho T5. T2-213 ghi theo phán xử này, không giữ khung "chưa ngã ngũ" cho 211 nữa.
- T2-213 KHÔNG viết §14.2, KHÔNG mạo nhận parent. Số FINAL #148 dưới đây là ĐỀ XUẤT của
  T2-213, chờ parent phán ở §14.2-213.
- Chuỗi B là THẬT, chuỗi A là GIẢ (parent phán đợt 211).
- Chuỗi (q) đúng (T4b đính chính 07:17Z 29/11/2026): T10-212 trước 204 → sau 205;
  parent-212 trước 206 → sau 207. Các số 202→203 trong LIMITS T7/T8 là LỖI THỜI —
  không dùng.
- Đổi boot: #148 chết ~08:32:25Z; boot hiện tại là #149
  (boot_id `353ef3b3-50bc-4ebf-bd56-a8efae128a25`, btime 08:32:25Z).

## 1. Verdict

- **FINAL #148 = 1 (DƯƠNG), robust MẠNH** (xem §3 — phương pháp envelope, như #145 đợt 211).
- n: **68/78 ĐÃ ĐƯỢC PARENT XÁC NHẬN** (§14.2-212 (f): #146 = #147 = 1) → **69/79 — ĐIỀU KIỆN**
  (chỉ còn phụ thuộc parent chấp nhận FINAL #148 = 1 của T2-213 ở §14.2-213).
- Cửa [33; 49,8]: **GIỮ** (xem §4 — 5 THÔ liên tiếp trong cửa, #145–#149).
- EPERM: probe #132 ok=2 fail=0; sweep #132: 282 log, 4 file, 15 hit — **0 "sóng EPERM
  vẫn bật". Wave OFF.**
- Blind #56: 133 jump witness, **0 REAL**; hole-recheck 36 lỗ NEW=0; evidence 0/41 và
  0/349, 0 NEW missing.
- (m) #56 attempt 55: **+0, tổng GIỮ 222, CONDITIONAL.**

## 2. Boot #149 — survey (T2-213 trực tiếp, ~09:01Z 29/11)

- boot_id `353ef3b3-50bc-4ebf-bd56-a8efae128a25`, btime 1795941145 = 08:32:25Z.
- Head (đo trực tiếp): journal first entry 1795941158.497282 = 08:32:38.497Z (+13,5 s);
  wtmp reboot record 08:32:38.304468Z (+13,3 s); /proc/1 mtime 08:32:38.150177Z
  (+13,150 s). **SYS353E = 08:32:38Z.**
- #148 chết ~08:32:25Z. #148 head (T7-212 + T56-212 đo trực tiếp): journal first entry
  06:31:50Z (+13 s). **SYS3E3D = 06:31:50Z.**

## 3. (m) — FINAL #148 = 1 (DƯƠNG), robust MẠNH

### 3.1 THÔ #148 (xác minh tươi qua muse.db `scheduler.events`)

| eid | sự kiện | epoch | +btime #148 |
|-----|---------|-------|-------------|
| 12177 | `requeued_after_restart` | 1795933944.998579 | +47,999 s |
| 12178 | dispatched | — | +48,178 s |
| 12179 | `reattached_after_restart` | — | +48,436 s |

- btime #148 = 1795933897 (06:31:37Z). Cửa [06:31:37Z, 06:32:40Z] chỉ có đúng cụm
  3 sự kiện này. Cả ba đều TRONG [33; 49,8].
- Tái gắn cách biên trên 1,364135 s — GẦN NHẤT từ trước (khớp T7-212).

### 3.2 Không có drift/φ tươi trên #148 — áp dụng phương pháp envelope (T2-211 §1.3)

- Đã lục toàn bộ hidden_files round212 + LIMITS: **không có số liệu drift/φ tươi nào
  trên #148** (T56-212 xác nhận "chưa có số liệu drift/φ tươi trên #148 lúc T56 đóng").
  Cùng tình huống như #145 đợt 211 → dùng envelope, không đo lại trên boot chết.
- Envelope: d ∈ [−0,13; 2,51] (trên 2,51 từ boot #134, đợt 202; dưới −0,13 từ #140,
  mẫu nhiễu đơn −0,125), φ ∈ [0, 1). E = THÔ − d − φ:
  - requeue: E ∈ [44,489; 48,129] (cách biên trên 1,671 s / biên dưới 11,489 s);
  - dispatched: E ∈ [44,668; 48,308] (1,492 s / 11,668 s);
  - reattached: E ∈ [44,926; 48,566] (1,234 s / 11,926 s).
  - Cả ba đều TRONG [33; 49,8] trên toàn bộ envelope. d+φ điển hình ≈ 1,0 →
    E_reattached ≈ 47,436 s.

### 3.3 Bằng chứng chéo: drift/φ tươi trên #149 (điểm dữ liệu thứ 7)

- Đo 09:12:57–09:13:16Z trên #149 (đang sống): drift n=15, mean +0,304, median +0,232,
  min −0,127, max +0,787, RTT 0,826–1,773 s; TRUNC-BRACKET d ∈ [+0,787; +0,873).
  φ(#149) = +0,593, khoảng [+0,592; +0,594].
- Bracket #149 nằm TRONG envelope; φ ∈ [0, 1). Envelope đứng.
- d+φ tươi #149 ∈ [1,380; 1,466) → E_reattached(#148) ∈ [46,970; 47,056) — sâu trong cửa.
- **Verdict: FINAL #148 = 1 (DƯƠNG), robust MẠNH.** Verdict không phụ thuộc vào
  hiệu chuẩn còn thiếu (như #145).

## 4. n + hiệu chuẩn cửa [33; 49,8]

- n: **68/78 ĐÃ ĐƯỢC PARENT XÁC NHẬN** (§14.2-212 (f)) → **69/79 — ĐIỀU KIỆN**
  (chỉ còn phụ thuộc FINAL #148 = 1 của T2-213).
- THÔ #141–#149 = 52,211; 56,559; 51,427; 51,426; 47,163; 47,423; 44,550; 47,999; 36,282.
  n=9: mean 48,338; median 47,999; min 36,282; max 56,559. 5/9 trong cửa
  (#145–#149 đều trong); hiệu chuẩn (d+φ=1,0) cũng 5/9 trong.
- Quy tắc (f)-211: chỉ xét nâng biên trên sau 3 THÔ hiệu chuẩn LIÊN TIẾP ngoài cửa —
  nay là 5 liên tiếp TRONG. **Đề xuất: GIỮ [33; 49,8].**

## 5. EPERM probe #132 + sweep #132 — wave OFF

- Probe #132: 09:13:55Z, boot 353ef3b3 (#149), **ok=2 fail=0**. Script
  `eperm-probe213.py` + log `eperm-probe213.log`; heartbeat đã cập nhật (n=132).
  Lưu ý: #148 (3e3dcf3d) KHÔNG có probe (T2-212 đóng 06:26Z, trước khi #148 boot 06:31:37Z).
- Sweep #132: cửa [probe#131 06:03:57Z, probe#132 09:13:55Z] = epoch [1795932237, 1795943635].
  Hoàn thành ~09:17Z: **282 file *.log, 4 file có hit, 15 lần xuất hiện** — toàn bộ là
  "sóng EPERM đã tắt" + tự trích "CẢNH BÁO"/"Operation not permitted" trong exec-log
  của chính T2-212 (`agents/01156fe7-.../exec-logs/proc_1ec97e192312.log`: 1/1/3) và
  sweep log (`round212-t2/eperm-sweep212.log`: 1/1/3); `repo-1/hidden_files/round212-t8/o8-212t8.log`
  (sóng tắt ×3); `repo-1/hidden_files/round212-t8/o8-gstexp.log` (sóng tắt ×2).
- **0 lần "sóng EPERM vẫn bật". Wave OFF.**

## 6. Blind walk #56

### 6.1 Gen + merged

- B0 = 2026-11-21T11:15:18Z (1795259718), B1 = 2026-11-29T09:24:37Z (1795944277),
  cửa 684.559 s. repo-1: 10.551 file (212: 10.362, +189); hidden_files: 23.173
  (212: 22.553, +620); outside: 33.073 (212: 33.067, +6); tmp: 682 (212: 1.532, −850
  — /tmp bị xóa bởi reboot #149). Tổng 67.479 (212: 67.514, −35). stderr 1 dòng
  (`find: /home/hatch/.stagged-uploads: Permission denied` — như 211/212).
  Gate vite-lock + W1 clear trước mỗi scope, waits=0.
- Merged: **17.371 second-mark duy nhất** (212: 16.939, +432).
  FILE: R max 1.344 s OPEN / S max 3.235 s OPEN / T max 627 s CLOSED / U max 9.316 s OPEN
  (giống hệt đợt 205–212). Fifth scope: 26 file.

### 6.2 Content — UNION-A / UNION-B

- UNION-A: R 1.222 s OPEN / S 817 s CLOSED / T 38 s CLOSED / U 9.316 s OPEN.
- UNION-B: R 1.211 s OPEN / S 591 s CLOSED / U 8.372 s OPEN.
  (R UNION-B max gap 1.211 s: 11:15:29→11:35:40; U UNION-B max gap 8.372 s:
  2026-11-24T15:00:33→17:20:05.)
- Nội dung mới: replay-watch-213: 31 dòng (tính tới lúc đi bộ, vẫn đang chạy);
  ram-sampler-213: 14 dòng.
- SYS mark mới cho đợt 213: SYS3E3D = 06:31:50Z, SYS353E = 08:32:38Z (xem §2).

### 6.3 Sessions

- **560 exec-log có mtime trong cửa** (212: 530, +30); bỏ qua 79 log marker của chính
  session T2 (212: 75); R:0 / S:0 / T:0 / U:560; witness #64–#86: 0.

### 6.4 Witness #87–#148 — 133 jump, 0 REAL

| Boot | Jump | Ghi chú |
|------|------|---------|
| #87–#111 | 0 | |
| #112–#114 | 1 mỗi | cùng 1 log dài proc_02e4a902002d |
| #115–#135 | 2 mỗi | 2 log dài |
| #136–#139 | 3 mỗi | 3 log dài |
| #140 | 5 | giống 212 |
| #141 | 9 | giống 212 |
| #142 | 5 | giống 212 |
| #143 | 4 | giống 212 |
| #144 | 9 | giống 212 |
| #145 | 7 | giống 212 |
| #146 | 13 | 212: 12 → +1 log mới |
| #147 | 17 | MỚI (btime mới) |
| #148 | 7 | MỚI (btime mới, chỉ log dài) |

- **Tổng 133** (212: 111, +22). **REAL: 0.**
- Chênh lệch so với 212: #137–#139: 4→3 (log `proc_d49a559793a6.log` đã BIẾN MẤT
  giữa hai đợt — không còn tồn tại dưới `~/workspace/agents/` lúc 09:28Z; thư mục
  session của agent đã bị dọn); #146: 12→13 (+ `proc_8bc6eda52078.log`, log đếm/kiểm
  lại của điều phối trích thời gian khôi phục giả 03:04:25Z + số liệu aggregate —
  trích dẫn, không phải activity thật); #147: 17 mới (log W1/poll của T4-212);
  #148: 7 mới (chỉ log dài).
- Phân loại tay (từng log hẹp nhất đã đọc nội dung):
  - `proc_f6ffbb650a63.log` (hẹp nhất, 3 phút — vòng chờ "still running" 60 s, check
    18:25:05–18:28:05 bắc qua #141): vòng CHỜ, không làm việc gì trong cửa mù; dòng
    sau reboot là runtime gắn lại lệnh chờ đã tách — không phải activity thật.
  - `proc_2aeb3ef6721e.log`: trích nguyên văn §14.2-210 (T9 20:02:51Z + hạn cứng
    20:35:51Z) — trích dẫn.
  - `proc_d67280321759.log` / `proc_b09130f75af3.log`: trích cửa W1 (mở 06:31:13Z) +
    check sau reboot — trích dẫn.
  - `proc_4974aeb33b51.log`: bắt đầu ĐÚNG tại btime #145 (02:28:57Z) — trích btime làm
    mốc đầu (tiền lệ 212: #146).
  - `proc_84f615fac7fe.log`: poll-wait T4-210 khởi động lại qua #144 — poller T4 khởi
    động lại theo quy trình (RETRY-POLL-LAI-GATE), không phải activity ẩn.
  - `proc_0a0482bf8386.log`: phân tích §7 poll/W1 trích thời gian sóng 02:46:43Z.
  - `proc_f214ceaf61ce.log`: driver T4 trích boot0=4e23a392.
  - Còn lại: toàn log dài trích khoảng rộng (ngắn nhất ~75 phút; dài nhất 4+ ngày:
    `proc_02e4a902002d.log` 2026-11-25T02:45:56..2026-11-29T23:59:14 — trích cả
    timestamp tương lai 23:59:14, rõ ràng là trích lịch/kế hoạch).

### 6.5 Hole-recheck — 36 lỗ, NEW=0

- 36 lỗ kiểm lại, **NEW=0 toàn bộ** (không có dòng NEW>0 nào).
- H-E1-88 (2026-11-20T19:32:59Z..20:17:30Z, cửa (m) #56): inside=323, float-trap=323,
  NEW=0 — không có gì mới trong D.

### 6.6 Evidence — 0/41, 0/349, 0 NEW

- 0/41 present (41 đường dẫn exec-log được trích trong 189 log), 0 NEW missing kể từ 212.
- 0/349 present (danh sách 349), 0 NEW missing kể từ 212.
- #100 survivor `proc_34889a901a7e` MISSING — bộ chứng cứ #100 nay 0/6
  (mất file cuối cùng giữa đợt 193 và 194).

## 7. (m) #56 lần 55 — +0, tổng GIỮ 222, CONDITIONAL

- Schema vẫn 194 bảng, 0 bảng mới. 7 bảng "tưởng mới" (so chỉ mục schema với tên đủ
  trong m56-*.py) đều đã xét bằng tên trần trong m56-212.py:
  `activity_monitor_agent_threads` / `runtime_work_threads` / `thread_sections`
  (TRỐNG ở lần 54); `agent_message_token_usage` (clxx), `message_mailbox` (clxvi);
  `device.contact_emails`/`phones` trong nhóm "device.contact_addresses/emails/phones"
  (không có cột timestamp, m56-212.py dòng 59).
- Lần 55 = kiểm lại 8 bảng có hàng ở lần 54 + (clxvi)/(clxx).
  W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217];
  D = [19:04:44Z, 20:22:43Z] = [1795201484, 1795206163].
  Tổng đã xác minh TRƯỚC số W (F-202-T2-2):
  - `activity.activity_monitor_thread_actions`: tổng 10.754 (không đổi),
    created_at 2026-10-17T10:01:08Z–2026-11-28T12:46:05Z; W=0.
  - `activity.activity_monitor_message_threads`: tổng 972 (không đổi); created 0,
    updated 0 trong W.
  - `spaces.user_state`: tổng 4 (không đổi); cả 6 cột thời gian 0 trong W.
  - `memory.embedding_models`: tổng 1, created 2026-10-16 06:08:22 (trước W); 0.
  - `runtime.client_rendering_capabilities`: tổng 1, declared 2026-11-29 02:17:41
    (sau W); 0.
  - `feed.null_state_seed`: tổng 1, seeded_at_ms 1792057593810 (< W ms); 0.
  - `agent.chat_preferences`: tổng 1, active_root_cleared_at_ms NULL; 0.
  - `agent.message_mailbox` (clxvi): tổng 4.897; accepted_at 0 trong W.
  - `agent.agent_message_token_usage` (clxx): tổng 2.854; created_at bigint epoch s
    khoảng 1792057797–1795943295; 0 trong W.
  - `agent.context_item_resume_projection`: tổng KHÔNG xác minh được lại (count(*) +
    đếm khoảng W đều chạm timeout statement 3 s hai lần — view security-barrier);
    lần thử lại: đếm khoảng W THÀNH CÔNG: created_at 0 trong W ở CẢ hai đơn vị
    (giây [1795203200,1795203217] = 0; ms [1795203200000,1795203217000] = 0);
    updated_at 0 trong W. Lưu ý: truy vấn khoảng rộng [1795203200, 1795203217000]
    trả 20.161 — là hàng tạo sau 2026-11-20T19:33:20Z theo cách hiểu giây (bảng đang
    lớn dần; tổng lần 54 là 73.609), KHÔNG phải hit trong W. Tổng đã xác minh gần nhất
    73.609 (lần 54) vẫn đứng.
  - Cả 13 số W trong truy vấn UNION ALL gộp = 0; cộng resume_projection 3 số nữa = 0.
- **Verdict: +0, tổng VẪN 222, CONDITIONAL.**
- Bài học đợt này: gọi muse.db song song chạm timeout pool — chạy tuần tự hoặc gộp
  UNION ALL.
- File: (vii) 330 file trong D (như 212), max mtime 2026-11-20T20:15:33.130Z
  (max đã biết 20:19:34Z); (viii) 0 exec-log trong D; (vii-b)/(vii-c) không đổi.

## 8. W1 — 0 vi phạm

- **0 vi phạm.** W1 clear trước MỖI lần ghi (cả hai đường):
  `~/workspace/repo-1/W1-ACTIVE` và
  `~/workspace/goals/capcut-clone-video-editor/hidden_files/round213-t4/W1-ACTIVE`.
- Các lần kiểm: 09:11:45Z, 09:12:18Z, 09:12:56Z, 09:13:32Z, 09:13:55Z, 09:14:20Z,
  09:17:55Z, 09:22:28Z, 09:24:03Z, 09:24:20Z, 09:24:37Z, 09:24:52Z, 09:26:45Z,
  09:27:04Z, 09:28:08Z, 09:28:17Z, 09:37:42Z, 09:39:44Z, 09:39:55Z, 09:41:27Z.
  POSTBOOT_PASS #149 tồn tại (round213-t56, PASS poll0 09:09:30Z). T9-213 daemon đang chạy.
- **Khai báo trung thực:** `mkdir -p round213-t2` chạy ~09:04Z, trùng lúc W1a
  (T4-213 attempt1, yên #81 trên #149) mở — marker tạo 09:04:06Z, đóng ngoài 09:08:05Z.
  Đó chỉ là tạo thư mục RỖNG, 0 lần ghi file nào trong W1a. Mọi lần ghi file sau đó
  đều sau kiểm W1 clear. Ghi nhận để parent phán, không giấu.

## 9. Giao phẩm

- LIMITS này: `~/workspace/repo-1/docs/PHASE9_ROUND213_T2_LIMITS.md`.
- `.done` cạnh LIMITS.
- Paths NUL-delimited: `~/workspace/repo-1-push/paths-loop/phase9-round213-t2-eperm.txt`
  (chỉ file LIMITS này — script/log ở trong hidden_files, không stage).
- Evidence/log: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round213-t2/`
  (drift213, phi213, eperm-probe213, eperm-sweep213, patch-blind213, blind213-gen,
  blind213-merged, blind213-content, blind213-sessions, witness213, hole-recheck213,
  evidence-check213, m56-213 + các file blind213-*.txt).

## 10. Bàn giao T2-214 — (m) #149 THÔ

- eid 12204 requeued 1795941181.281656 = btime #149 +36,282 s; eid 12205 dispatched
  +36,418 s; eid 12206 reattached +36,593 s; cửa [08:32:25Z, 08:33:30Z] chỉ có đúng
  cụm này. Cả ba TRONG [33; 49,8].
- Run `0e4c4886` = run 223 (timeout, kết thúc 1795942303 = 08:51:43Z); run 224 =
  run_id `1d108d63-fb45-4d5d-a4ad-d98f6a7bb737`, bắt đầu 1795942303, đang chạy
  (lên lịch 08:35:51Z → dispatch muộn +952 s — T7-213 xác minh).
