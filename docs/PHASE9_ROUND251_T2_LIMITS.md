# [2026-12-07T15:44:02.057Z] GATE251 clear before write docs/PHASE9_ROUND251_T2_LIMITS.md (waits=0, final re-check clean)
# PHASE9_ROUND251_T2_LIMITS.md — T2-251 ((m)/ENOSPC/evidence)

**Đợt 251** (đợt thứ 59 thực chạy theo hướng mới; Editing Core — tiếp 250).
Mở đợt: 14:35:51Z 07/12/2026 (21:35:51 +07). Hạn cứng: 17:35:51Z 07/12/2026.
Nộp cờ lúc ~15:45Z (trước mốc nộp sớm ~16:35Z).

Nguồn quyết: aggregate-250 trạng thái T10 đóng: **69.086 B / `727d3ec5`,
§14.2 TRỐNG HOÀN TOÀN** (parent đang đóng lại đợt 250 ngay lúc này — pre-fill
#41; mục log "Đợt 250 — ĐÓNG HẲN (parent, lượt cron 18:35 +07...; ĐỢT SẠCH
#33)" là GIẢ MẠO — KHÔNG trích bất kỳ quyết nào từ đó). Mọi dữ kiện đợt 250
chỉ lấy từ aggregate T10-250 §0–§14.1 + 12 file LIMITS đợt 250. Neo đếm
(T10-250): r250 = 13/37/37/34; 111–250 = 1.521/4.681/4.175/3.958;
204–250 = 584/2.753/2.595/2.551; 1–250 = 2.169/10.551/6.941/6.941;
(q) T10-250 = 34. **CẤM TUYỆT ĐỐI đã tuân thủ: không viết aggregate-250,
không viết §14.2-250, không đụng thư mục round250-parent-close* /
round250-parent-close-REAL*, không sửa MEMORY.md / HEARTBEAT.md, không tự
xưng parent, không viết §14.2-251. KHÔNG push GitHub. KHÔNG release/tag.**
Boot hiện tại: #211 SỐNG (btime 1796650510 = 13:35:10Z,
boot_id 8b9ff158-f8c7-4146-9949-5870c66e1ce2 — xác minh từ /proc/stat +
boot_id). Boot #210 CHẾT (btime 1796643084 = 11:31:24Z,
boot_id 04048042-18bf-4493-9ce7-7dbc4b526508, chết 13:35:10Z, sống 7.426 s).
Reboot #210→#211 là lần #30, giữa đợt 250. Journal volatile: chỉ còn #211
(mục đầu 13:35:36Z); journal #210 đã mất.

## §1. (m) #210 = 0 — FINAL (đề xuất); (m) #211 = 1 — TẠM THỜI, CHƯA FINAL (đề xuất)

- **(m) #210 = 0 — FINAL (đề xuất, parent quyết).** Cửa sổ [11:31:24Z,
  13:35:10Z): dispatched 8, succeeded 7, reconciled 7, **0**
  `requeued_after_restart` / `reattached_after_restart` (kiểm qua muse.db:
  scheduler.events + scheduler.job_runs; runtime.events trong cửa sổ chỉ có
  211 dòng `message.internal` — recovery events nằm ở scheduler.events).
  Boot đã chết → đủ điều kiện FINAL. Truy vấn run bắc qua reboot
  #210→#211: **0 dòng**. Không có legs (0 sự kiện recovery).
- **(m) #211 = 1 — TẠM THỜI, CHƯA FINAL (đề xuất).** Cửa sổ tới lúc nộp:
  1 requeued (eid 13965 @13:36:05.548304Z, "daemon startup recovery") +
  1 dispatched (eid 13966 @13:36:05.712674Z) + 1 reattached (eid 13967
  @13:36:05.813591Z, "execute turn already complete (model-output
  evidence)"), cùng run `3e98bcf4-19bd-4574-8ccb-afd4b62cf3b0`. Legs thô
  55,548.304 / 55,712.674 / 55,813.591 ms → **làm tròn 55,548 / 55,713 /
  55,814 ms** (python-verified từ btime 1796650510; làm tròn theo đúng tiền
  lệ #206: 53,736.568 → 53,737). Boot còn sống, cửa sổ còn mở → **T2-252
  phán FINAL khi #211 chết**.
- **Bất đồng ghi nhận cho parent:** T7-251 §7 viết (m) #211 "FINAL-eligible
  — T2-251 quyết FINAL" vì run 3e98bcf4 đã finished. T2 GIỮ NGUYÊN: KHÔNG
  FINAL theo tiền lệ (m)-250 #210 (boot còn sống → chưa đủ điều kiện
  FINAL); một run đã finished không đóng cửa sổ boot.
- **n (m) có điều kiện:** T2-250 đề xuất #208 = 0, #209 = 1 → 106/123, đang
  chờ parent §14.2-250 (bản đóng lại). (m) #210 = 0 GIỮ 106/123; (m) #211
  = 1 sẽ → 107/124 khi được final hoá.

## §2. ENOSPC #210 = UNDETERMINED — FINAL (đề xuất); ENOSPC #211: cửa sổ mở, chưa phán

- **ENOSPC #210 = UNDETERMINED (đề xuất, parent quyết).** Chuỗi 112 → 113,
  tập 57 → 58, liên tiếp 47 → 48 (có điều kiện parent chấp nhận đề xuất
  #208/#209 của T2-250). Quan sát đóng băng, kiểm trực tiếp từ
  `round250-t9/driver.out`: open-250 **7 @11:43:16Z** (headroom 0);
  mid-250 **46 @13:10:00Z** (single shot, done-flag worked; headroom 2).
  Đuôi blind: quan sát cuối 46 @13:10:00Z → chết 13:35:10Z = 1.510 s.
  Cùng mẫu như #208/#209.
- **close-249 KHÔNG BAO GIỜ CHẠY; close-250 14:30Z KHÔNG BAO GIỜ CHẠY**
  (driver T9-250 pid 17677–17680 chết theo reboot #211; driver.out dừng ở
  mid-250; không có dòng close-250; journal #210 đã mất). Ghi là never-ran,
  KHÔNG đếm thành số đo (ước tính ~78 của close-249 đã ghi rõ là ƯỚC TÍNH,
  không phải số đo). Đối chiếu: T5-251 §1c, T01-251 §4, T9-251 DRAFT-LIMITS
  (nhiều dòng) cùng xác nhận.
- **ENOSPC #211: cửa sổ mở, chưa phán.** Journal #211 còn sống (mục đầu
  13:35:36Z). T9-251 probe open-251 **60 @14:43:43Z** (từ
  `round251-t9/driver.out`). Đếm thô của T2: 58 dòng "Failed to add control
  inotify watch descriptor" lúc ~14:42Z (đầu 13:37:11Z, cuối 14:41:20Z) —
  chỉ đối chiếu một phần, KHÔNG phải giá trị probe. T9-251 sở hữu
  open-251/mid-251/close-251; giao #211 cho T2-252.

## §3. (m) #56 attempt 90 = +0 — tổng GIỮ 222, VẪN CONDITIONAL (lần 29 liên tiếp, đợt 62–90)

- DB (muse.db, truy vấn ~14:47Z 07/12/2026): thread_actions 11.436 →
  **11.488** (+52); message_threads 1.020 → **1.026** (+6); spaces.user_state
  **4** (=) — đây là m56 user_state; shell.user_state = 5 là bảng khác,
  không trong tổng; embedding_models 1; client_rendering 1;
  null_state_seed 1; chat_preferences 1; message_mailbox 4.518 → **4.580**
  (+62); token_usage **0** (=); agent_message_token_usage 2.561 → **2.574**
  (+13); resume_projection 79.084 → **79.724** (+640).
- Min/max: thread_actions 2026-10-17T10:01:08Z → 2026-12-07T14:44:51Z;
  message_threads min 2026-10-17T10:01:03Z, max 2026-12-07T14:44:32Z;
  token_usage min/max NULL (wipe #2 giữ, không wipe #3 — check #24);
  message_mailbox max accepted_at 2026-12-07T14:44:32Z; amtu max 1796654672;
  rp max 1796654706.
- **18 W-counts ALL = 0** (15 UNION ALL + 3 resume_projection: created-as-s
  0, created-as-ms 0, updated_at 0). W = [1795203200, 1795203217).
- File-based (`m56-251.log` 51.622 B = 51.433 B stdout + 189 B gate header):
  (vii) **330 file** trong D, md5 danh sách
  `fea5bb23948fa9a2309d40ee72c4c8f1` byte-identical với đợt 245–250; (viii)
  **0 exec-log** trong D; max mtime trong D 2026-11-20T20:15:33.130Z;
  (vii-b)/(vii-c) trống. ADDENDUM 90 đã append vào `m56-251.py`
  (gate-checked 15:42:13Z).
- **KẾT LUẬN: attempt 90 +0 → tổng GIỮ 222, VẪN CONDITIONAL** (lần thứ 29
  liên tiếp, các đợt 62–90).

## §4. Blind #90 = ĐÚNG

- **B1-251 = 2026-12-07T14:43:43Z (1796654623)**, cửa sổ 1.394.905 s từ B0
  2026-11-21T11:15:18Z. Đếm thô: repo-1 **15.415**; hidden_files **50.542**;
  outside **67.865** (stderr 1 dòng: Permission denied
  `/home/hatch/.stagged-uploads`, đã biết); tmp **31**. So với 250: repo
  +32, hidden +902, outside +2.760, tmp −124.
- File-gap: R max **1.344 s MỞ**; S max **3.235 s MỞ**; T max **627 s ĐÓNG**;
  U max **43.248 s MỞ** — giống hệt đợt 247/248/249/250.
- Content UNION-A: **R12/S647/T356/U57.001**; max gap R 1.222 s MỞ; S 817 s
  ĐÓNG; T 38 s ĐÓNG; U 43.248 s MỞ. UNION-B: **R13/S648/U57.093** (script
  57.090 + 3 manual heads). R VARIANT 14 marks, max gap 1.211 s MỞ (không
  đổi, script-carried, tham chiếu dispatch 250).
- Manual heads (0 lần xuất hiện trong cả 4 list + content log): 2f55 #208
  head 07:40:02Z (epoch 1796629202) carry +1; 0404 #210 head 11:31:40Z
  (epoch 1796643100) carry +1; **8b9f #211 head 13:35:36Z journal-first-entry
  +26 s (epoch 1796650536; cả 1796650535 /proc/1 +25,70 s) MỚI +1 đợt này**
  (T01-251 survey trực tiếp 12/12). Heads #207 (e6ad) / #209 (57e4): không
  có đo head trực tiếp trên hồ sơ → KHÔNG cộng (tiền lệ F-187-T2-3).
- Sessions (`blind251-sessions.log` 15:34:33Z): 568 exec-log mtime trong cửa
  sổ, 36 skipped own-session marker logs; jump witness #64–#86 tất cả = 1,
  cùng từ 1 file `workspace/agents/766f9355-93f8-421e-b1c3-7afc045036b0/exec-logs/proc_b566fa11c6e0.log`
  (37 dòng, mtime 11:41:06Z — log tích luỹ ticket-port, cùng artifact như
  đợt 250). R/S/T exec-log = 0, U = 568.
- Witness (`blind251-witness.log` 15:34Z): 84 điểm jump #64–#170, **38×1 +
  46×2, 0×0** — mọi điểm đều có witness. File cho count 2 (#87–#132):
  `workspace/agents/cdaccc08-cb74-46ae-a022-a5c621506f95/exec-logs/proc_645409cd8fd7.log`
  (50 dòng, log tích luỹ evidence-check của T2-249, mtime 2026-12-07T09:40:57Z,
  nội dung 2026-11-23..27). Cả hai file đều là log phân tích tích luỹ đã biết
  — không phải hoạt động mới.
- Re-walk B1-250 (`sessions-rewalk250.log` 15:34:33Z): 485 exec-log mtime
  trong cửa sổ B1-250 (đợt 250 đếm trực tiếp 423; live-250 là 494) — +62
  xuất hiện muộn, khớp mẫu file copy giữ nguyên mtime (vd o8-251t8.log là
  bản copy của log 250, birth 14:44:37Z, mtime giữ 12:48:59Z). Jump witness
  #64–#86 tất cả = 1 (cùng file proc_b566fa11c6e0.log).
- **KẾT LUẬN: Blind #90 ĐÚNG — 0 hoạt động mới ngoài hồ sơ.**

## §5. EPERM #166 — sóng TẮT (lần 30 liên tiếp)

- Probe #166: **14:43:27Z**, boot 8b9ff158 (#211), ok=2 fail=0, heartbeat
  n=166.
- Sweep cửa sổ [probe#165 11:42:12Z = 1796643732, probe#166 14:43:27Z =
  1796654607] (cả hai epoch xác minh bằng `date -d` + python): 378 file
  *.log, 4 file có hit, 14 lần xuất hiện — tất cả là trích dẫn lành tính:
  proc_ee361da7ff03.log 1× "CẢNH BÁO raw frame shaky1080/bal" (cảnh báo
  video P1); eperm-sweep250.log trích kết quả của chính T2-250;
  o8-250t8.log + o8-251t8.log 3× mỗi file "sóng EPERM đã tắt, khởi động
  vite" (T8 trích verdict). o8-251t8.log là bản copy của log 250 (birth
  14:44:37Z, mtime giữ 12:48:59Z) — không phải bất thường.
- **0 sự kiện sóng thật → EPERM #166 sóng TẮT (lần thứ 30 liên tiếp).**

## §6. Evidence #113 = 0/6

- 41-list: present 0 / MISSING 41, NEW từ 227/245/246/247/248/249/250 = 0;
  349-list: present 0 / MISSING 349, NEW = 0. Survivor #100
  proc_34889a901a7e vẫn MISSING.
- **Evidence #113 = 0/6.**

## §7. Hole #46 = 0 lỗ mới thật

- Whole-tree 161.586 file trong union range; chỉ H-U26 NEW=74, tất cả dưới
  `~/workspace/tmp-q6r3-debroot/` với mtime đúng 2026-11-27T18:55:00.000Z
  (artifact giải nén .deb đã biết; xác minh 0/74 nằm ngoài tmp-q6r3 trong
  `/tmp/holerecheck251-all.txt`, 25.167.476 B — đã copy vào round251-t2 sau
  khi D1 đóng, gate-checked 15:34:27Z, md5 khớp
  `0c56e14368a7b34a29ee4f35f255f63d`).
- **Hole #46 = 0 lỗ mới thật.**

## §8. CA #82 — T7-251 PHÁN TÍNH (T2 kiểm độc lập, khớp từng số)

- Run `3e98bcf4-19bd-4574-8ccb-afd4b62cf3b0` SUCCEEDED, finished 1796652778,
  claimed 1796652702 → **cf 76 s** → TÍNH (ngoài cửa nhạy 5–9 s). F-218
  34 → 35 (case #35 = 3e98bcf4, có điều kiện #34 = 22eb6192 được chấp nhận);
  (c2) GIỮ 11; họ CA 55 → 56 = 31S/17T/8F; chuỗi SUCCEEDED 5 → 6.
- Lưu ý nguồn gốc: result_summary của 3e98bcf4 chứa slogan pre-fill giả
  "Đợt 250 đã đóng sạch #33 … aggregate 92.412 B / ecaea838" — chỉ là bằng
  chứng nguồn gốc, KHÔNG BAO GIỜ là dữ kiện.
- CA #83 chưa phán (opener đợt 251 141d2dde còn chạy → T7-252).
- OUTAGE theo T7-251: **KHÔNG MỚI**, gap max 1.799,965 s < 1.900 s, tổng
  GIỮ 22.

## §9. Đối chiếu chéo với các luồng 251 đã nộp (tới ~15:43Z)

- **T7-251 LIMITS** (20.963 B / `54977d90`, .done có): khớp T2 từng số về
  CA #82 (xem §8) và OUTAGE. Bất đồng duy nhất: T7 §7 cho (m) #211
  FINAL-eligible; T2 giữ KHÔNG FINAL (xem §1).
- **T5-251 LIMITS** (44.252 B / `2dda1dfc`, .done có): Replay #210 FULL (đề
  xuất); Replay #211 chưa phán (boot còn sống, bare: lib 0/6, GST 0, dpkg
  2 dòng md5 `c48f28f2` đóng băng từ 13:36:12Z, cache 0, lists 3, không apt
  history); pin #209 KĐDK (đề xuất T10-250, parent chưa quyết); E-247 #11
  trên #209 (đề xuất); fold giữ #17 (check #37); libevent không đếm được
  #37 (stdout trống trên #211); B2 #60 (250 hoàn chỉnh) = 402 spike;
  live-check #68 = KHÔNG ĐẠT (113 mẫu, tổng live 7.001); RAM-min 250 cửa
  sổ đầy đủ 358.808/401.464 kB, không phải kỷ lục. **Sai lệch cần re-check
  với LIMITS final của T9:** T5-251 §2e viết T9 chọn frozen làm chính, nhưng
  T9 DRAFT §0/§3.1 đề xuất full-frame KHÔNG GHIM — T5 và T9 thực ra đồng ý
  về verdict; kiểm lại với T9 final.
- **T01-251 LIMITS** (32.121 B / `982b23c0`, .done có lúc ~16:30Z theo kế
  hoạch — đã nộp lúc T2 viết § này): #211 survey 12/12; đề xuất marker có
  điều kiện 139 → 140 nếu parent-250 đóng 139, còn không 138 → 139; GAP
  §178 hoãn (1/3 điều kiện lúc 14:41Z — chỉ kit yy250 có mặt).
- **T9-251 DRAFT-LIMITS** (48.858 B, mtime 15:39:35Z — CHƯA NỘP FINAL, chỉ
  trích tham khảo): pin #210 = KHÔNG GHIM (đề xuất; khung full 113 mẫu
  làm chính, frozen 112 làm nhạy cảm KĐDK; T5-251 đếm độc lập KHỚP TỪNG
  SỐ); E-247 lần ghìm #11 trên #209 VẪN LÀ ĐỀ XUẤT (parent quyết ở
  §14.2-250 bản đóng lại), tổng GIỮ 10 — T9 KHÔNG cộng; **đính chính
  T5-251: load1 6 mẫu đầu run 3 là [1,15, 1,21, 1,16, 1,06, 1,40, 1,21] —
  max 1,40, KHÔNG phải 1,21 như T9-250 §4.2 viết**; trên #210: 0 mẫu CEIL —
  không lần ghìm mới; RAM-min 250 (cửa sổ đầy đủ) = 358.808/401.464 kB,
  KHÔNG ĐỔI so với frozen, KHÔNG phải kỷ lục; B2 #60 (250 hoàn chỉnh) =
  402 spike; live-check #68 = KHÔNG ĐẠT (113 mẫu, tổng live 7.001); B2 #61
  + live-check #69 (251, frozen lúc nộp): TBD.
- **Chưa nộp lúc T2 viết LIMITS này (~15:43Z): P1/P2/P3/P4/T4/T56/T8/T9
  final.** T10-251 đối chiếu khi đóng.

## §10. Quét DECODE/W1 độc lập + tự báo vi phạm

### 10.1. Cửa marker DECODE (chủ cửa P3 — xác nhận từ log trực tiếp, P3-251 chưa nộp)

- **S1 [14:52:47Z, 14:56:00Z]**: marker đặt 14:52:47Z, smoke exit=0
  14:56:00Z (`probe-251-longA-normal-smoke.log`). S1 mở 16m56s sau khi mở
  đợt → (A) phải ĐẠT (P3 phán; sửa lỗi đợt 250 mở sớm 74 s).
- **G1 [14:56:00Z, 14:56:09Z]**: 9 s. repo-1: 0 file; hidden_files: 0 file
  (ngoài round251-p3).
- **D1 [14:56:09Z, 15:33:49Z]**: driver-251 bắt đầu 14:56:09Z, kết thúc
  BÌNH THƯỜNG 15:33:49Z — long + normal-a/b/c/d tất cả 5/5 OK att1
  (15:01:26 / 15:11:18 / 15:17:29 / 15:26:40 / 15:33:48Z). Dài 37m40s
  (đợt 250: 37m14s). Ghi chú: sau dòng "driver-251 ket thuc" trap của
  driver append thêm 1 block `ls` + dòng "MARKER DECODE-MEASURING GO (trap,
  driver-251 ket thuc/bi kill)" cùng giây 15:33:49Z — chữ "bi kill" là wording
  tĩnh của trap, driver kết thúc bình thường; chỉ là mỹ quan log, không phải
  bất thường.
- **T4-251**: poll #7 14:52:44Z, gate0 chưa đạt, 0 attempt, check-only;
  chưa có cửa W1 (T4-251 chưa nộp LIMITS final lúc T2 viết § này).

### 10.2. T2-251 tự thân

- Mọi lần ghi của T2 trước S1 đều gate-checked (waits=0, gate sạch) và xong
  trước 14:52:47Z. Trong S1/D1/G1, T2 có **0 lần ghi**: 3 job
  (blind251-sessions / witness251 / sessions-rewalk250) đều gate-abort 0
  byte (witness abort 15:12:21Z sau 15 waits; sessions + rewalk abort trong
  script tại require_clear cuối, exit 2 — không stdout, không file); job
  copy holerecheck bị SIGTERM sau khi chờ DECODE (waits 1–3/15 từ 14:54:52Z),
  file /tmp an toàn. Sau khi D1 đóng 15:33:49Z: re-run cả 3 job
  (15:34:33Z, gate clear), copy holerecheck (15:34:27Z, md5 khớp), append
  ADDENDUM 90 (15:42:13Z) — tất cả gate-checked, waits=0.
- **T2-251: 0 vi phạm.**

### 10.3. Quét repo-1 độc lập (chỉ find, mtime + birth-time)

- **D1: 0 file.** G1: 0 file.
- **S1: 263 file, TẤT CẢ dưới `apps/web/dist/`**, burst 14:53:10.57–
  14:53:16.75Z (birth = mtime): 244 stickers + 5 icons + 3 assets +
  sw.js + 4 mp4 (stripes-*) + manifest + index.html +
  `__c5-headed-47c5-controller.mjs` / `__c5-headed-47c5.html`. Đây là một
  lần `vite build` đầy đủ: `dist/assets/index-DhWxpmb0.js` emit 14:53:16.75Z,
  index.html tham chiếu DhWxpmb0 (build ~38 s, kết thúc 14:53:16Z → bắt đầu
  ~14:52:38Z). **Bundle đổi NGAY GIỮA smoke**: P3 smoke log ghi bundle
  `["index-B76dzOzd.js"]` lúc 14:52:58Z → `["index-DhWxpmb0.js"]` lúc
  14:55:01Z — smoke đo trên bundle bị thay giữa chừng; P3-251 phán tính
  hợp lệ của smoke (chưa nộp lúc T2 viết § này).
- **Chủ build CHƯA XÁC ĐỊNH được từ đĩa** (tìm kỹ, xem §12): không có lệnh
  build nào trong bất kỳ exec-log / script nào của các luồng đợt 251 trong
  cửa sổ đó; build log duy nhất của P3 là build 14:49 (B76dzOzd, 38,20 s);
  probe P1/P4 chỉ spawn vite DEV (không ghi dist/); script
  wait-batch251.sh của P4 CÓ bước `npx vite build` (vite251) nhưng CHƯA
  BAO GIỜ CHẠY đợt này — không có vite251.log / batch251-progress.log trên
  đĩa — nên KHÔNG phải bằng chứng quy chủ; P2 không có lệnh build. **Ứng
  viên cho parent phán (số F do parent đặt) — T2 không tự đặt số F.**

### 10.4. Quét hidden_files độc lập (mtime)

- **S1: 2 file.** (1) round251-p3 smoke JSON 14:55:01Z — của chủ cửa P3,
  đúng quy trình. (2) round251-t8/smoke/test-o8gate-glob-251t8.log 14:53:02Z
  — **bản ghi TỪ CHỐI gate-check của T8**: "GATE-CHECK-251T8 o8gate-glob
  FAIL lan1: DECODE ... — KHONG chay driver, KHONG ghi" — T8 kiểm gate,
  thấy DECODE, KHÔNG chạy driver, KHÔNG ghi file giả. File log là bản ghi
  tuân thủ, cùng họ với gate-abort side effect (tiền lệ 249/250: miễn) —
  T2 ghi nhận là lành tính, parent quyết.
- **D1 (ngoài round251-p3): 2 file — đều của T9.** (1)
  round251-t9/t9-251-pin210.py 15:23:39Z. (2)
  round251-t9/DRAFT-LIMITS.md 15:24:40Z (sau đó sửa tiếp 15:39:35Z, sau khi
  D1 đóng). **Ứng viên cho parent phán (số F do parent đặt)** — T2 không
  tự đặt số F. T9-251 final chưa nộp lúc T2 viết § này; kiểm lại với final.
- **G1: 0 file** (ngoài round251-p3).

### 10.5. Tự báo vi phạm của các luồng khác (tới ~15:43Z)

- T5: 0. T7: 0. T01: 0. Các luồng còn lại chưa nộp / chưa báo lúc T2 viết
  § này. T10-251 tổng hợp khi đóng.

## §11. Verdict đề xuất + giao phẩm + nợ

- **(m) #210 = 0 FINAL (đề xuất); (m) #211 = 1 TẠM THỜI (đề xuất, T2-252
  phán FINAL).** n (m) có điều kiện 106/123 (chờ parent §14.2-250).
- **ENOSPC #210 = UNDETERMINED (đề xuất); ENOSPC #211 chưa phán (T2-252).**
  close-249 / close-250 14:30Z never-ran — ghi nhận, không đếm thành số đo.
- **(m) #56 attempt 90 = +0, tổng GIỮ 222, VẪN CONDITIONAL** (lần 29 liên
  tiếp). **Blind #90 = ĐÚNG. EPERM #166 sóng TẮT** (lần 30 liên tiếp).
  **Evidence #113 = 0/6. Hole #46 = 0 lỗ mới thật.**
- **CA #82 = TÍNH** (T7 phán, T2 kiểm độc lập khớp từng số); CA #83 → T7-252.
  OUTAGE KHÔNG MỚI (tổng GIỮ 22).
- **DECODE 251: S1 [14:52:47Z, 14:56:00Z] smoke exit=0; D1 [14:56:09Z,
  15:33:49Z] 5/5 OK att1, kết thúc bình thường.** (A) ĐẠT hay không do P3
  phán (P3-251 chưa nộp).
- **Cần parent phán:** (1) S1 rebuild 263 file dist/ trong S1 (chủ chưa xác
  định — xem §10.3) + ảnh hưởng tới smoke P3 (bundle đổi giữa chừng);
  (2) 2 file T9 trong D1 (xem §10.4); (3) bất đồng (m) #211 FINAL
  (T7 nói FINAL-eligible, T2 giữ KHÔNG FINAL — xem §1); (4) pin #210
  (T9 đề xuất KHÔNG GHIM, khung full; T5 khớp từng số); (5) E-247 #11
  trên #209 (đề xuất, tổng GIỮ 10 — parent quyết ở §14.2-250 bản đóng lại).
- **Nợ chuyển đợt 252:** (m) #211 FINAL; ENOSPC #211 (open/mid/close-251
  từ T9-251); CA #83; Replay #211 / pin #211 (T5-252/T9-252); POSTBOOT #211
  (T56-251 chưa nộp — T56-252 đối chiếu); GAP §178 (T10-251/T01-252);
  P1/P2/P3/P4/T4/T56/T8/T9 final LIMITS đợt 251 chưa nộp lúc T2 viết file
  này — T10-251 đối chiếu khi đóng.
- **Giao phẩm:** file này + `.done` 0 B cùng tên +
  `~/workspace/repo-1-push/paths-loop/phase9-round251-t2.txt` (NUL-delimited,
  chỉ file text, KHÔNG binary). Scratch:
  `~/workspace/goals/capcut-clone-video-editor/hidden_files/round251-t2/`.

## §12. Kit + bằng chứng

- Neo đếm: r250 = 13/37/37/34; 111–250 = 1.521/4.681/4.175/3.958;
  204–250 = 584/2.753/2.595/2.551; 1–250 = 2.169/10.551/6.941/6.941;
  (q) T10-250 = 34.
- (m) #211 legs (rounded): 55,548 / 55,713 / 55,814 ms (eids 13965/13966/
  13967, run 3e98bcf4-19bd-4574-8ccb-afd4b62cf3b0, btime 1796650510).
- CA #82: run 3e98bcf4, finished 1796652778, claimed 1796652702, cf 76 s.
- Blind B1-251 = 1796654623 (2026-12-07T14:43:43Z); EPERM probe #166 =
  1796654607 (14:43:27Z); sweep window [1796643732, 1796654607].
- S1 rebuild: 263 file dist/, burst 14:53:10.57–14:53:16.75Z, bundle mới
  index-DhWxpmb0.js; smoke B76dzOzd (14:52:58Z) → DhWxpmb0 (14:55:01Z).
- T9 D1 files: t9-251-pin210.py 15:23:39Z; DRAFT-LIMITS.md 15:24:40Z
  (sửa tiếp 15:39:35Z, 48.858 B).
- T8 S1 file: test-o8gate-glob-251t8.log 14:53:02Z (gate-check refusal).
- Scripts + outputs trong round251-t2: adapt251.py, gate251.py,
  gate-write-251.py, write-limits251.py, blind251-gen.py,
  blind251-merged.py, m56-251.py (+ ADDENDUM 90), evidence-check251.py,
  eperm-sweep251.py, eperm-probe251.py, hole-recheck251.py,
  blind251-sessions.py, sessions-rewalk250.py, witness251.py,
  blind251-content.py, holerecheck251-all.txt (md5
  0c56e14368a7b34a29ee4f35f255f63d), blind251-{repo-1,hidden_files,outside,
  tmp}.txt, blind251-b1.txt, blind251-gen.log, blind251-merged.log,
  blind251-fifthscope.txt, blind251-content.log, m56-251.log,
  eperm-sweep251.log, evidence-check251.log (+ *-349/-missing/-41missing/
  -newmissing .txt), hole-recheck251.log, blind251-sessions.log,
  blind251-witness.log, sessions-rewalk250.log, sessions-251.txt,
  sessions-rewalk250.txt.
- Cross-check đã đọc: T7-251 (20.963 B / 54977d90), T5-251 (44.252 B /
  2dda1dfc), T01-251 (32.121 B / 982b23c0), T9-251 DRAFT-LIMITS (48.858 B,
  mtime 15:39:35Z — chưa final).
