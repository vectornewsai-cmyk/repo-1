# T4-293 — Yên #157 + W1 + DECODE — LIMITS

Đợt 293 mở 14:35:51Z 13/12/2026; FREEZE 16:35Z; hạn cứng 17:35Z. Poller deadline tự đặt 16:12Z.
Boot mở đợt khả năng **#293** (btime 14:35:08Z, 43 s trước đợt mở, boot_id `002c376c-8ae0-4905-9939-3da91723111d`); **reboot trong đợt 16:02:12Z** sang boot `c97ba2d7-0ea9-4f66-a524-e965911b5ee0` (khả năng #294; parent/T01 phán số thứ tự) — poller bị giết ở poll #113, agent resume POLL_RESUME=113 POLL_INST=i2 lúc 16:03:11Z + monitor khởi lại.
Neo: aggregate đợt 292 §11+§14.2(l)(o)(q); T4-292 LIMITS; P3-293 §13 cửa DECODE; T9-293 §2/§7 suppressed snapshot; P1-293 §7 tự khai.

## §0. Verdict (parent phán FINAL)

- **Yên #157: 2 ATTEMPT, 0 LƯỢT HỢP LỆ — cả hai attempt nhiễm tải lớp B (B5 RAM), không dùng verdict.** Trên boot #293 khả năng gate0 KHÔNG ĐẠT suốt 113 poll đầu (không cờ POSTBOOT_PASS khớp boot 002c376c; postboot check-only exit=1 ở 68 poll sau GO — FAIL GST thiếu isomp4/gói apt như (q)-292 cảnh báo, dù dpkg_lines tiến 2 → 1.768). Sau reboot 16:02:12Z, gate0 ĐẠT qua T4-check-only dự phòng trên boot c97ba2d7 (postboot_exit=0 ở 3 poll): **attempt1 mở 16:06:12Z (poll #118, RAM 1.356 MB), 20/20 nhưng lớp B VI PHẠM B5** (RAM min 408 MB, 1/107 mẫu <500 MB, 55/107 <1.024 MB; tickCost median 68,0 ms — số nhiễm tải, không tính); **attempt2 mở 16:10:32Z (poll #119, RAM 1.382 MB), 20/20 nhưng lớp B VI PHẠM B5 nặng hơn** (RAM min 292 MB, 40/111 mẫu <500 MB, 109/111 <1.024 MB; tickCost median 69,0 ms — nhiễm tải). Poller hết hạn 16:12Z trong lúc chờ retry attempt3, exit 11, verdict 0 lượt hợp lệ. Bar tickCost GIỮ 60 ms; P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 26 → 27** (parent quyết); sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0.
- **W1-293: 2 CỬA THẬT (attempt1 [16:06:12Z, 16:09:56Z] + attempt2 [16:10:32Z, 16:14:26Z] theo marker/attempt-done), suppressed chưa đếm được phía T4** (T9-293 snapshot ~15:18Z trước cửa: GIỮ 179, +0 tới snapshot; suppressed trong 2 cửa thuộc T9-294 phán). Vá marker 5 đường giữ nguyên (round293-t4/ + hidden_files/ + repo-1/ + **/tmp/W1-ACTIVE** + repo-1/hidden_files/, đặt khi attempt mở, gỡ cả 5 khi đóng); gate293 kiểm **9 marker** (5 W1 + 4 DECODE gồm /tmp) `|| exit 1` trước mọi lần ghi của agent; **monitor pgrep đường-dẫn-đầy-đủ giữ nguyên — 1 poller duy nhất mỗi instance, 0 instance trùng.** Quét độc lập 2 cửa W1 (354.916 file): repo-1 **0 file**, hidden_files chỉ file của chính round293-t4 (10 + 11 mtime) — **0 ghi của lane khác trong cửa W1 theo scan**. **Đề xuất: 0 vi phạm W1; chuỗi 0-vi-phạm đề xuất 0 → 1** (đợt đầu có cửa thật sạch kể từ khi đứt ở 289; parent quyết).
- **DECODE-293: S1 [14:41:33Z, 14:43:41Z] theo marker, G1 [14:43:41Z, 14:44:51Z] (70 s), D1 [14:44:51Z, 15:13:07Z] (28m16s, GO 15:13:07Z, 5/5 att1, không reboot giữa cửa) — mốc P3-293 §13.** Quét độc lập của T4 (354.916 file mtime/birth, rc=0, stderr rỗng, chạy 16:19:17Z gate CLEAR, sau GO): repo-1 **0 file** mọi cửa; S1 mtime hidden=1 — **1 ứng viên P1** `round293-p1/bench-293b-out.txt` (birth 14:39:09Z trước marker 144 s, mtime 14:41:50Z sau marker 17 s; P1-293 §7 tự khai bench 14:37–14:41Z, marker lên ~14:42Z thì dừng mọi ghi — T4 báo ứng viên, parent phán F hay caveat flush của process mở trước marker, tiền lệ ứng viên P4-292 phán caveat; nếu tính F thì DECODE 303 → 304, nếu caveat thì GIỮ 303); G1 mtime=2/birth=1 toàn P3; D1 mtime=14/birth=15 (13–14 P3 + **1 daemon T9 early-rate293.log** mtime — họ daemon-append, tiền lệ 0 F); file round293-t4 mtime trong S1/G1/D1 = 0 (poller log đóng băng trong DECODE, chỉ checkpoint ngoài cây). **Đề xuất T4: DECODE GIỮ 303 nếu parent caveat ứng viên P1, 304 nếu tính F — parent quyết FINAL.** Bài học 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (check-files setup + cả 2 attempt khớp; mọi poll tree=YES).

## §1. Boot / reboot

- **#293 khả năng:** btime 14:35:08Z (43 s trước đợt mở), boot_id `002c376c…`, poll #1–#113. Replay tiến thật (dpkg_lines 2 → 487 @poll #46 → 646 @poll #79 → 1.768 @poll #112–#113) nhưng postboot check-only vẫn exit=1 tới cuối đời boot (thiếu plugin GST isomp4 + gói apt chưa cài) và không cờ POSTBOOT_PASS khớp boot — gate0 chặn suốt boot này.
- **Reboot 16:02:12Z** sang `c97ba2d7…` (khả năng #294) giết poller+monitor ở poll #113 (16:02:13Z là dòng cuối trước reboot theo checkpoint). Agent phát hiện khi kiểm trạng thái, resume poller POLL_RESUME=113 POLL_INST=i2 16:03:11Z (gate CLEAR `|| exit 1` cùng lệnh) + monitor khởi lại 16:03:17Z. Trên boot mới gate0 đạt qua T4-check-only (postboot_exit=0) và 2 cửa yên mở được — nhưng RAM sụt giữa attempt làm cả hai nhiễm B5.

## §2. Poller

- Poller khởi 14:37:18Z bằng đường-dẫn-đầy-đủ (gate CLEAR 9/9 `|| exit 1` cùng lệnh clone kit + khởi; check-files setup ĐẠT trước khởi), deadline 16:12Z, phase-split 14:45:51Z. Monitor khởi 14:37:20Z pgrep full-path — 1 poller duy nhất, 0 poll trùng; sau reboot cả hai khởi lại như §1, vẫn 1 instance. Tổng **119 poll** (#1–#119), RAMavail 323–2.906 MB, decode-flag=1 ở 42 dòng poll, gate0=khong-dat 116 dòng / đạt 3 dòng trên boot mới, t5flag=chua-co suốt đợt, postboot_exit=1 ở 68 dòng, =0 ở 3 dòng.
- Kit clone từ round292-t4 (sed 292→293, fallback POSTBOOT round292-t56, deadline 16:12Z, phase-split 14:45:51Z, monitor END 16:22Z); check-files setup ĐẠT ngay (không md5 nào chứa chuỗi 292 nên không lệch như đợt 292). Marker 5 đường/gate 9 marker/race-284/monitor full-path giữ nguyên. Gate-check 9 marker `|| exit 1` trước clone kit, khởi poller/monitor, resume sau reboot, quét DECODE/W1, viết LIMITS này (CLEAR mọi lần).
- Tự báo nhỏ: sed clone sót 3 chuỗi nhãn giờ cũ "13:12Z" trong dòng log hết-hạn-retry của poller + 1 chuỗi echo của monitor (chỉ nhãn log, deadline thật 16:12Z đúng; monitor vẫn không khởi lại thừa và thoát đúng 16:15:17Z sau verdict). Không ảnh hưởng số đo; sửa nhãn ở kit đợt sau.

## §3. Attempt — 2/3, cả hai nhiễm B5

- Attempt1-c97ba2d7: cửa mở poll #118 16:06:12Z (gate0 T4-check-only pb_age=1 + gateA đủ RAM 1.356 MB), check-files ĐẠT, run-attempt exit=0, xong 16:10:32Z. 20/20 nhưng **lớp B VI PHẠM B5**: sampler n=107, RAM min 408 MB (1 mẫu <500 MB, 55/107 <1.024 MB), B1–B4 ĐẠT (load5 cuối 1,35; load1 max 2,16; không reboot; dpkg delta 0). tickCost median 68,0 ms (n=494) — nhiễm tải, không dùng verdict, không vào sổ.
- Attempt2-c97ba2d7: retry poll lại gate, cửa mở poll #119 16:10:32Z (RAM 1.382 MB), exit=0, xong 16:15:02Z. 20/20 nhưng **lớp B VI PHẠM B5**: n=111, RAM min 292 MB (40 mẫu <500 MB, 109/111 <1.024 MB), B1–B4 ĐẠT. tickCost median 69,0 ms (n=487) — nhiễm tải.
- Poller hết hạn 16:12Z trong lúc chờ gate mở lại cho attempt3 → exit 11, 0 lượt hợp lệ. Đề xuất: chuỗi 0-valid 26 → 27 (parent quyết); bar tickCost GIỮ 60 ms; không số đo tickCost hợp lệ đợt này — gate0 chỉ mở sau reboot sát deadline và RAM không giữ được ≥500 MB suốt attempt.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ; coverage-check cả 2 attempt (c2)=0).

## §5. W1 — 2 cửa thật, 0 vi phạm theo scan, suppressed chờ T9-294

- Marker W1 đặt ở cả 5 đường trong 2 attempt, gỡ cả 5 khi đóng (gate CLEAR kiểm trực tiếp sau attempt2 + trước quét/viết LIMITS). T9-293 snapshot ~15:18Z (trước cửa): marker-watch 0 poll PRESENT, suppressed GIỮ 179 — khớp phía T4 tới thời điểm đó; suppressed phát sinh trong 2 cửa (nếu có) thuộc T9-294 đếm.
- Quét độc lập cửa W1a/W1b: repo-1 0 file cả hai; hidden_files mtime 10/11 file toàn bộ của chính round293-t4 (ps/dpkg/apt snapshot, marker, vite/webkit log, JSON, phase-gate log) — 0 file lane khác. Đề xuất 0 vi phạm, chuỗi 0-vi-phạm 0 → 1 (parent quyết). Vá 5 đường + monitor full-path kiểm chứng lại đợt này (cửa thật đầu tiên kể từ 290, 0 instance trùng).

## §6. DECODE — quét độc lập của T4

- Cửa (P3-293 §13): S1 [14:41:33Z, 14:43:41Z], G1 [14:43:41Z, 14:44:51Z], D1 [14:44:51Z, 15:13:07Z], GO 15:13:07Z. Khung poll T4 khớp thô: decode-flag=1 ở 42 dòng poll, flag=0 sau GO.
- Quét `scan-windows-293-run.py` từ 16:19:17Z (gate CLEAR `|| exit 1` trước ghi cửa sổ + output, sau GO và sau W1): 354.916/354.916 file, rc=0, stderr rỗng. S1 repo-1=0, hidden mtime=1 (ứng viên P1 bench-293b-out, birth trước marker 144 s/mtime sau marker 17 s), birth=1 P3. G1 repo-1=0, mtime=2/birth=1 toàn P3. D1 repo-1=0, mtime=14/birth=15 = P3 + T9 early-rate daemon (mtime).
- **Đề xuất: DECODE GIỮ 303 nếu caveat P1, 304 nếu tính F — parent quyết FINAL (khớp khung P3-293 §13).**

## §7. Đối chiếu lane (đĩa lúc ~16:19Z)

Đã có LIMITS: P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T8, T9 (12 lane). Chưa thấy: T4 (file này), T10. Số DECODE trích P3-293 §13; suppressed trích T9-293; tự khai ứng viên trích P1-293 §7; boot/reboot kiểm trực tiếp.

## §8. Chuỗi / neo

Yên #157: 2 attempt, 0 lượt hợp lệ (cả hai B5 RAM), P3' GIỮ 82, 0-valid đề xuất 26 → 27; bar tickCost GIỮ 60. W1 2 cửa thật, suppressed GIỮ 179 tại snapshot T9 (trong cửa chờ T9-294), 0 vi phạm theo scan, chuỗi 0-vi-phạm đề xuất 0 → 1. DECODE đề xuất GIỮ 303/304 tùy phán ứng viên P1 (parent quyết). Preview.tsx GIỮ 0160a9e2. Reboot trước đợt mở 14:35:08Z (#292→#293 khả năng) + reboot trong đợt 16:02:12Z (khả năng #294). Gate0 chặn suốt boot #293 khả năng (POSTBOOT GST), chỉ mở trên boot mới sát deadline.

## §9. F tự báo

Không ứng viên F tự báo đợt này ngoài nhãn giờ cũ trong log (§2, không ảnh hưởng đo): monitor full-path giữ (0 instance trùng, cả sau resume); mọi ghi của agent qua gate 9 marker `|| exit 1` cùng lệnh (clone kit, khởi/resume poller+monitor, quét, LIMITS này); trong DECODE poller không ghi snapshot blocker, log qua checkpoint ngoài cây quét; 0 file round293-t4 mtime trong cửa DECODE theo scan + log đóng băng; trong cửa W1 chỉ ghi file của chính attempt.

---
Batch stage: phase9-round293-t4.txt (LIMITS này + .done).
