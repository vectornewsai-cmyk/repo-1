# PHASE9_ROUND271_T2_LIMITS.md — T2 đợt 271: (m) #250 FINAL / ENOSPC #250/#252 / OUTAGE cửa 270

Đợt 271 mở 14:35:51Z 10/12/2026 (21:35:51 +07); hạn cứng 17:35:51Z (00:35:51 +07 11/12); FREEZE ~16:35:51Z. Boot lúc mở đợt: #253 (btime 1796913106 = 14:31:46Z, boot_id `ce8080be-2d4a-4c26-98f1-917a37bf4c2a`; reboot #72 #252→#253 ~4 phút trước khi đợt mở — kiểm trực tiếp `/proc/stat` btime + `/proc/sys/kernel/random/boot_id` lúc 14:44:28Z). Nộp 14:5xZ, TRƯỚC FREEZE. Neo: aggregate 270 98.333 B / md5 `d200b925`, parent §14.2-270 (d)/(e) — đọc trực tiếp trên đĩa trước khi phán. (q) parent-270 = 73. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock. Mọi phán dưới đây đều kiểm trực tiếp (muse.db + file kit trên đĩa), không phán theo lời lane khác.

## §1. (m) #250 = 1 FINAL (T2 PHÁN — chấp nhận triple đã quan sát)

- **Triple TỒN TẠI trong `scheduler.events`, kiểm trực tiếp bằng `muse.db` (truy vấn 14:40–14:44Z):**
  - eid **14685** `requeued_after_restart`, run `a683f8d1-4528-432d-904d-18d52edac7cd`, @ **04:53:17.097523Z**, detail `daemon startup recovery`.
  - eid **14686** `dispatched`, cùng run, @ **04:53:17.177207Z**, detail `scheduled`.
  - eid **14687** `reattached_after_restart`, cùng run, @ **04:53:17.284056Z**, detail `execute turn already complete (model-output evidence)`.
- **Legs (giây kể từ btime #250 = 1796878357 = 04:52:37Z): 40.098 / 40.177 / 40.284** — tính lại: 40.097523 / 40.177207 / 40.284056 s, làm tròn 3 chữ số. **KHỚP TỪNG SỐ với T1-270 + T2-270** ("legs 40.098/40.177/40.284 ms" — nhãn "ms" trong aggregate là quy ước cũ; độ lớn là giây kể từ btime, như mọi triple #243–#249 trước đó).
- **Run:** `a683f8d1-4528-432d-904d-18d52edac7cd` = run 269, CA #103, SUCCEEDED cf-final 8 s (T1-270 §1; (h)-270). Chuỗi đầy đủ của run này trong DB: dispatched eid 14657 @02:35:51Z (mở đợt 269) → triple #249 (eids 14664/14665/14666 @02:52:54Z) → triple #250 (eids 14685/14686/14687 @04:53:17Z) → `succeeded` eid 14691 @05:16:51.485772Z (terminal). Triple #250 là triple THỨ HAI của cùng run (sau triple #249) — đúng mẫu: một run bị requeue/reattach sau mỗi reboot (#69→#249, #70→#250); không trùng lặp eid, không nhầm với triple #249.
- **Phán: (m) #250 = 1 FINAL.** Đủ điều kiện FINAL: triple tồn tại, 3 legs khớp, cùng run, terminal SUCCEEDED. **n (m) 134/160 → 135/161** (theo đúng (d)-270).
- Xung đột (m) #243: ĐÃ GIẢI QUYẾT ở 270 (T2 thắng, T4 sai vì dùng neo tiền-270 stale + tự nhận KHÔNG ĐO (m)) — KHÔNG mở lại, chỉ ghi nối theo brief.

## §2. ENOSPC #250 = NO DATA (xác nhận lại (e)-270 — 0/3 điểm)

- **KHÔNG CÓ driver nào chạy trên #250.** Bằng chứng đĩa độc lập 3 hướng:
  1. Không tồn tại script driver cho #250: `hidden_files/round270-t9/` chỉ có `t9-270-driver-251.sh` + `t9-270-driver-252.sh` (không có `t9-270-driver-250.sh`).
  2. Không mẫu sampler nào trong đời #250 (04:52:37–08:28:21Z): `ram-sampler-269FULL.log` kết thúc 04:52:26Z trên #249; `ram-sampler-270FROZEN.log` bắt đầu 08:49:11Z trên #251 — khe 04:52:26Z → 08:49:11Z bao trọn đời #250, 0 mẫu. T5-270 xcheck (`t5-270-xcheck.sh` dòng 42) đếm `grep -c 'boot=398d5f2e'` = 0 mẫu cả hai sampler.
  3. Không watcher / replay / cờ POSTBOOT nào trên #250: T5-270 draft §2e + §6c — 0 lần nhắc `398d5f2e` trong replay-watch log 269/270; không file poll0/POSTBOOT cho `398d5f2e`; apt history 0 entry trong đời #250; dpkg.log #250 đã bị ghi đè bởi #251. T56-270 §12 đồng ý: POSTBOOT #250 = KHÔNG PASS.
- **Phán: ENOSPC #250 = NO DATA (0/3 điểm).** Không phán bừa; chuỗi/set ENOSPC không đổi vì điểm này (xem §5).

## §3. ENOSPC #252 = 0 FINAL (3/3 điểm — dữ liệu driver-252 của T9-270)

- **Nguồn:** `hidden_files/round270-t9/driver-252.out` (5 dòng) + `headroom-252-log.txt` (3 dòng), đọc trực tiếp 14:40Z. Cả 3 điểm đều `boot=0a46ad2b` (= boot_id #252, khớp T4/T8/T9-270):
  - relaunch-270-252 @ **10:32:16Z**: `enospc=0 enospc-inotify=0 enospc-failed=0`; headroom 30000, cap 30000, ceiling 64256.
  - mid-270-252 @ **10:57:18Z**: `enospc=0 enospc-inotify=0 enospc-failed=0`; headroom 30000, cap 30000, ceiling 64256.
  - close-270-252 @ **11:12:19Z**: `enospc=0 enospc-inotify=0 enospc-failed=0`; headroom 30000, cap 30000, ceiling 64256.
- (Ghi chú giờ: brief ghi mid ~10:57:15Z / close ~11:12:15Z; file ghi 10:57:18Z / 11:12:19Z — dùng giờ trong file, chênh 3–4 s không ảnh hưởng phán.)
- **Phán: ENOSPC #252 = 0 FINAL (3/3 điểm, đủ 3 điểm như #251).** Cùng phương pháp 3 điểm relaunch/mid/close như ENOSPC #251 = 0 của T9-270 (driver-251.out: relaunch 08:49:20Z, mid 09:33:25Z, close 09:33:47Z — đều 0; mid-251 từng DEFERRED 19x vì DECODE gate, không phải ENOSPC).
- **Phối hợp T9-271: KHÔNG XUNG ĐỘT.** T9-271 đã ghi trong `hidden_files/round271-t9/START-271.txt` (14:44Z): "ENOSPC #252: driver-252 đủ 3/3 điểm = 0 (relaunch 10:32:16Z, mid 10:57:18Z, close 11:12:19Z; headroom 30.000, ceiling 64.256)". Hai lane phán độc lập từ CÙNG dữ liệu driver-252, khớp từng số + từng timestamp. (T9-271 chưa nộp LIMITS lúc T2 viết; nếu LIMITS FINAL của T9-271 khác, parent quyết — hiện tại đồng thuận.)
- T9-271 driver-253 đã chạy relaunch @14:44:33Z trên #253 (enospc=0) — ngoài phạm vi brief T2-271 (chỉ #250/#252); T2 KHÔNG phán ENOSPC #253.

## §4. OUTAGE — cửa 270 KHÔNG outage; cửa liên-đợt sau hạn cứng 270 có HAI outage mới (#28 + #29)

- **Phương pháp:** quét `scheduler.events` bằng `muse.db` (CTE + `lag()` theo `scheduler_event_id`, gap = giây giữa 2 event liên tiếp), cửa quét [08:30:00Z, 14:40:00Z) 10/12/2026 — bao cửa 270 [08:35:51Z, 11:35:51Z) + cửa liên-đợt sau hạn cứng 270 [11:35:51Z, 14:35:51Z). Ngưỡng gap **1.900 s** (neo (e)-270). Chứng minh không-prune bằng eid LIÊN TIẾP (prev_eid = eid − 1).
- **Cửa 3h chính của 270: KHÔNG outage.** Gap lớn nhất trong cửa = **1.800,025 s** (08:45:34.178Z → 09:15:34.203Z, eids 14713→14714) < 1.900 s. Các gap lớn khác: 1.799,922 s (10:45:34→11:15:34), 1.799,319 s (09:45:34→10:15:34), 1.579,703 s (09:15:34→09:41:54) — đều là nhịp heartbeat 30 phút bình thường (1.800 s + jitter) như 269 (max 1.799,212 s). Reboot #71 (~10:29:52Z) KHÔNG tạo gap >1.900 s: gap 10:15:34→10:30:43 (requeued_after_restart, run 270) = 908,589 s.
- **Cửa liên-đợt sau hạn cứng 270 [11:35:51Z, 14:35:51Z): HAI gap > 1.900 s — HAI OUTAGE MỚI.**
  - **OUTAGE #28 (đề xuất): gap 2.523,420 s, eids 14749→14750 LIÊN TIẾP.** Từ heartbeat `succeeded` eid 14749 (run 013f7219, @11:45:34.194916Z) tới `reconciled` eid 14750 (@12:27:37.615038Z, detail `jobs=27 changed_jobs=1 ...`). Slot heartbeat 12:15:34 VẮNG (1 slot thiếu). Dấu hiệu scheduler (re)start ở cuối gap: reconciled 12:27:37.615 → heartbeat dispatched eid 14751 @12:27:37.771 (+156 ms) → succeeded eid 14752 @12:27:37.815 — cùng mẫu wake-up như đầu đợt 270/271. Không có reboot nào trong khoảng này (boot vẫn #252 tới 14:31:46Z) — im lặng là do scheduler, không phải reboot.
  - **OUTAGE #29 (đề xuất): gap 7.682,164 s, eids 14752→14753 LIÊN TIẾP.** Từ heartbeat `succeeded` eid 14752 (@12:27:37.815241Z) tới `reconciled` eid 14753 (@14:35:39.979578Z, detail `jobs=27 changed_jobs=2 ...` — changed_jobs=2, khác mọi reconciled khác trong cửa = 1). 4 slot heartbeat VẮNG: 12:45:34, 13:15:34, 13:45:34, 14:15:34. Wake-up ở cuối gap: reconciled 14:35:39.980 → heartbeat dispatched eid 14754 @14:35:40.105 (+125 ms) → succeeded eid 14755 @14:35:40.170 → reconciled eid 14756 @14:35:51.035 → vcut-build-loop dispatched eid 14757 @14:35:51.052 (mở đợt 271). **Reboot #72 (14:31:46Z, #252→#253) nằm TRONG gap này nhưng KHÔNG giải thích được nó:** im lặng bắt đầu 12:27:37Z, ~2h04m TRƯỚC reboot; reboot chỉ giải thích ~4 phút cuối (daemon restart sau reboot → reconcile 14:35:39Z).
  - Hai gap tách nhau bởi đúng 1 cặp heartbeat ở 12:27:37Z (daemon restart, chạy 1 heartbeat, rồi lại im) — HAI khoảng im lặng riêng biệt → HAI outage, theo tiền lệ #25 + #26 (hai gap trong cùng cửa 268 → hai số outage).
- **Tổng OUTAGE: 27 → 29.** Gap max toàn cục GIỮ 10.206,039 s (#27) — 7.682,164 s < 10.206,039 s, kỷ lục KHÔNG đổi. Chữ ký khớp #27 (slot heartbeat thiếu + wake-up bằng reconciled rồi heartbeat ngay sau).
- **Caveat kiểm tra:** lượt cron 11:35:51Z (18:35:51 +07) có run thật trong DB: vcut-build-loop dispatched eid 14740 @11:35:51.057Z, succeeded eid 14741 @11:37:08.342Z (run `8b061543-562f-4fed-a686-a8ce156ca5ed`, 77 s) — là lượt worker ghi log "bỏ qua vì parent đang đóng 270" (theo MEMORY.md), KHÔNG phải đợt. Không ảnh hưởng quét outage (event nằm trong cửa, gap trước/sau đều < 1.900 s).

## §5. Chuỗi / set — đề xuất cho parent (§14.2-271)

- **(m): n 134/160 → 135/161** (chỉ #250 = 1 FINAL; không có boot (m) mới nào khác trong đợt này — #251/#252/#253 thuộc T5/T56/T1-271 theo (q)-270).
- **ENOSPC:** #250 = NO DATA (0/3, không driver); #252 = 0 FINAL (3/3). Chuỗi UNDETERMINED: (e)-270 đã phán GÃY (0→1 rồi 1→0 sau #248/#249) — #250 NO DATA không nối chuỗi (tiền lệ: NO DATA không tính là UNDETERMINED); set ENOSPC GIỮ 87 (chỉ #248 UNDETERMINED + #249/#251/#252 = 0; #250 không có dữ liệu nên không vào set). Parent quyết nếu muốn đếm khác.
- **OUTAGE: tổng 27 → 29** (#28 gap 2.523,420 s + #29 gap 7.682,164 s, cả hai trong cửa liên-đợt sau hạn cứng 270; cửa 270 chính không outage). Gap max toàn cục GIỮ 10.206,039 s (#27).
- **(m) #243:** không mở lại (xem §1).

## §6. F mới + kỷ luật ghi file

- **F-271-T2-n: 0 F mới từ T2-271.** T2-271 không ghi file nào trong bất kỳ cửa DECODE nào (toàn bộ công việc là đọc `muse.db` + đọc kit T9-270/T5-270 trên đĩa); gate-check trước mỗi lần ghi: `DECODE-MEASURING` VẮNG + marker-watch CLEAR (14:45:49Z) lúc viết LIMITS — điều kiện hóa bằng `&&` theo bài học F-270-T8-1. Không chạy fail-loud, không kill tiến trình nào (bài học F-270-T8-2: không chạy test chồng driver live; T2-271 không chạy driver nào).
- Đính chính nhỏ (không phải F): brief ghi giờ driver-252 mid ~10:57:15Z / close ~11:12:15Z; file ghi 10:57:18Z / 11:12:19Z (xem §3). Nhãn "ms" cho legs trong aggregate là giây kể từ btime (xem §1) — giá trị khớp từng số, chỉ nhãn đơn vị là quy ước cũ.

## §7. Nguồn + giờ UTC (mọi giờ trong file là UTC trừ khi ghi rõ +07)

- `scheduler.events` qua `muse.db`: eids 14657–14691 (run a683f8d1), eids 14705–14757 (quét gap), truy vấn 14:40–14:44Z 10/12/2026.
- `~/workspace/goals/capcut-clone-video-editor/hidden_files/round270-t9/driver-252.out` (5 dòng), `headroom-252-log.txt` (3 dòng), `driver-251.out` (6 dòng), `headroom-251-log.txt`, `ram-sampler-269FULL.log` (kết 04:52:26Z), `ram-sampler-270FROZEN.log` (đầu 08:49:11Z).
- `~/workspace/goals/capcut-clone-video-editor/hidden_files/round270-t5/t5-270-xcheck.sh` (dòng 42) + `t5-270-LIMITS-DRAFT.md` (§2e, §6c).
- `~/workspace/goals/capcut-clone-video-editor/hidden_files/round271-t9/START-271.txt` (14:44Z — đồng thuận ENOSPC #252) + `driver-253.out`.
- Neo: `~/workspace/repo-1/docs/PHASE9_ROUND270_LIMITS.md` (98.333 B / md5 `d200b925`, §14.2 (d)/(e)/(q)).
- Boot hiện tại kiểm trực tiếp: btime 1796913106, boot_id `ce8080be-2d4a-4c26-98f1-917a37bf4c2a` (14:44:28Z).

Batch stage / Tổng batch: T2-271 — 1 batch, 2 entry (LIMITS + .done), 2 đường dẫn distinct, 2 file mới (LIMITS mới; .done mới).
