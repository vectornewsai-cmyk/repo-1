# T4-291 — Yên #155 + W1 + DECODE — LIMITS

Đợt 291 mở 08:35:51Z 13/12/2026; FREEZE 10:35Z; hạn cứng 11:35Z. Poller deadline tự đặt 10:12:00Z.
Boot mở đợt khả năng **#290** (btime 08:35:06Z, 45 s trước đợt mở, boot_id `0fb50db0-77ee-47e0-ba54-75d1565067ac`, kiểm trực tiếp lúc mở); **REBOOT CUỐI ĐỢT 10:02:34Z** → boot khả năng **#291** (`1e4a2f3f-d3f8-4544-9763-8e33d4060ecc`, kiểm trực tiếp 10:03:29Z; poller+monitor chết theo reboot sau poll #113 10:02:28Z, ~9,5 phút trước deadline). Parent/T01 phán số thứ tự.
Neo: aggregate đợt 290 §11+§14.2(l)(o)(q); T4-290 LIMITS; P3-291 §13 cửa DECODE; T9-291 §2/§7 suppressed; T56-291 POSTBOOT #290 STALL-OBSERVED; T5-291 Replay.

## §0. Verdict (parent phán FINAL)

- **Yên #155: 0 ATTEMPT, 0 LƯỢT HỢP LỆ — cửa yên KHÔNG mở lần nào tới reboot/deadline. Nguyên nhân chính: gate0 KHÔNG ĐẠT suốt đợt vì replay/POSTBOOT trên boot khả năng #290 bị STALL** (dpkg_lines=2 đóng băng mọi poll, gst_sys=0, postboot check-only exit=1 ở mọi lần chạy sau DECODE GO — thiếu libevent/libEGL/libavif/libdw/libevdev + plugin GST hệ thống; t5flag=chua-co suốt 113 poll, không cờ POSTBOOT_PASS nào khớp boot 0fb50db0 ở round291-t56/ lẫn fallback round290-t56/). GateA có lúc đủ hoàn toàn (vd poll #91 09:45:53Z lock trống/blockers=0/RAM 2.013 MB/load1 1,44; poll #96/#98/#100 tương tự) nhưng gate0 chặn. Poller 113 poll (#1–#113, 1 instance duy nhất), chết theo reboot 10:02:34Z trước deadline 10:12Z, không verdict exit. Bar tickCost GIỮ 60 ms; P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 24 → 25** (parent quyết); sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN.
- **W1-291: 0 CỬA THẬT, suppressed +0 (GIỮ 179, khớp T9-291 §2/§7 snapshot ~09:18Z; T4 xác nhận 0 attempt nên 0 marker W1 từng đặt, T56-291 cũng không thấy marker tới ~09:46Z).** Vá lỗ hổng đợt 289 giữ nguyên trong kit: marker W1 đặt ở **5 đường** khi attempt mở (round291-t4/ + hidden_files/ + repo-1/ + **/tmp/W1-ACTIVE** + repo-1/hidden_files/) và gỡ cả 5 khi đóng; gate291 kiểm **9 marker** (5 W1 + 4 DECODE gồm /tmp) `|| exit 1` trước mọi lần ghi của agent; poller markers_on + DECODEF cũng kiểm /tmp. **Sửa monitor pgrep đợt này (giao (q)-290): pattern đường-dẫn-đầy-đủ `^bash /home/hatch/.../round291-t4/poll-wait-t4-291\.sh$` + restart cũng full-path + poller khởi bằng full-path — kết quả: 1 poller duy nhất suốt đợt, 0 instance trùng (đợt 290 có 6 poll trùng), monitor không spawn thừa.** Vá race-284 (ngủ 15 s + wait_markers_clear sau analyzer) giữ nguyên — không attempt nên không thực thi. **Đề xuất: 0 vi phạm W1; chuỗi 0-vi-phạm GIỮ 0** (0 cửa thật, tiền lệ đợt 0-cửa).
- **DECODE-291: S1 [08:40:55Z, 08:42:56Z] theo marker, G1 [08:42:56Z, 08:44:01Z] (65 s), D1 [08:44:01Z, 09:13:57Z] (29m56s, GO 09:13:57Z, 5/5 att1, không reboot giữa cửa) — mốc P3-291 §13.** Quét độc lập của T4 (347.036 file mtime/birth, rc=0, stderr rỗng, chạy 10:03:41–10:04:10Z gate CLEAR, sau GO + sau reboot cuối đợt): repo-1 **0 file** mọi cửa; S1 mtime=0/birth=1 (P3 smoke log); G1 mtime=2/birth=1 (toàn P3); D1 mtime=14/birth=15 (13–15 P3 + **1 daemon T9 early-rate291.log** mtime — họ daemon-append, tiền lệ 0 F); file round291-t4 mtime trong S1/G1/D1 = 0 (kiểm riêng). **Đề xuất T4 khớp P3: DECODE GIỮ 303 (0 F).** Bài học 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (cập nhật tree-md5.txt đầu đợt từ 412344ed → 0160a9e2 vì preview đã đổi trong đợt 290 và stage qua P1; check-files setup 08:37Z khớp, mọi poll tree=YES, kiểm trực tiếp lúc nộp vẫn 0160a9e2).

## §1. Boot

- **#290 khả năng:** btime 08:35:06Z (45 s trước đợt mở, reboot khả năng #109 #289→#290), boot_id `0fb50db0…`, poll #1–#113. Replay STALL: dpkg_lines=2 từ poll đầu tới poll cuối, apt/dpkg=0, không cờ POSTBOOT; T56-291: #290 STALL-OBSERVED 09:14:01Z (boot_age 2.335 s, frozen 2.301 s, gen 55 monitor-only không repair); T5-291: Replay #288 FULL/#289 FAIL, boot hiện tại để T5-292 phán.
- **Reboot cuối đợt 10:02:34Z** (trước FREEZE, trước deadline poller ~9,5 phút): poller + monitor + mọi daemon boot cũ chết; boot khả năng **#291** `1e4a2f3f…` còn sống lúc nộp (kiểm trực tiếp). Nguyên nhân: CHƯA XÁC MINH ĐƯỢC từ phía T4.

## §2. Poller

- Poller khởi 08:37:36Z bằng đường-dẫn-đầy-đủ (gate CLEAR 9/9 `|| exit 1` cùng lệnh clone kit + khởi; check-files setup ĐẠT trước khởi, preview 0160a9e2 khớp tree-md5 mới), deadline 10:12Z, phase-split 08:45:51Z. Monitor khởi 08:37:41Z với **pgrep pattern đường-dẫn-đầy-đủ đã sửa** — 1 poller duy nhất, 0 poll trùng, monitor không spawn thừa suốt đợt (khác đợt 290). Tổng **113 poll**, RAMavail 304–2.364 MB, decode-flag=1 ở 44 dòng poll (poll #6 08:41:22Z → #49 09:13:48Z, gồm khe G1 poller vẫn thấy marker ở đường nào đó nên bảo thủ check-only), gate0=khong-dat 113/113 dòng poll, t5flag=chua-co suốt đợt, postboot_exit=chua-chay trong phase-split/DECODE rồi =1 ở mọi check-only sau GO (poll #50 09:14:33Z trở đi).
- Kit clone từ round290-t4 (sed 290→291, deadline 10:12Z, phase-split 08:45:51Z, monitor END 10:22Z) + sửa monitor pgrep full-path + fallback POSTBOOT round288-t56 → **round290-t56** (đợt trước; primary round291-t56) + tree-md5 0160a9e2. Marker 5 đường/gate 9 marker/race-284 giữ nguyên. Gate-check 9 marker `|| exit 1` trước clone kit, khởi poller, quét DECODE, viết LIMITS này (CLEAR mọi lần).

## §3. Attempt — 0/3, cửa không mở

- Sau GO 09:13:57Z: lock t8/t56-round291 + blockers 2–7 giai đoạn đầu, sau đó nhiều poll gateA đủ (lock trống/blockers=0/RAM≥1024/load<2: #91, #96, #98, #100…) nhưng **gate0 không đạt ở poll nào** — postboot check-only exit=1 (thiếu libs/GST hệ thống, replay stall dpkg=2) + không cờ T5/T56 khớp boot. Đây là phụ thuộc gate0→replay/POSTBOOT đúng như (q)-290 cảnh báo: boot stall thì yên không thể mở dù máy yên. Reboot 10:02:34Z cắt poller trước deadline.
- Đề xuất: chuỗi 0-valid 24 → 25 (parent quyết); bar tickCost GIỮ 60 ms; không số đo tickCost đợt này.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 0 cửa thật, suppressed GIỮ 179

- 0 attempt ⇒ marker W1 không từng đặt ở bất kỳ đường nào (T9 marker-watch 0 poll PRESENT tới snapshot ~09:18Z, T56 không thấy marker tới ~09:46Z, P3 gate sạch suốt phân tích/scan — khớp phía T4). Suppressed +0, **tổng GIỮ 179** (T9-291 §2/§7).
- Kit giữ vá 5 đường gồm /tmp/W1-ACTIVE + repo-1/hidden_files/W1-ACTIVE, gate 9 marker; monitor pgrep đã sửa và kiểm chứng thực tế đợt này (0 instance trùng). Vẫn chưa có cửa thật để kiểm chứng marker 5 đường trên lane khác kể từ đợt 290.

## §6. DECODE — quét độc lập của T4

- Cửa (P3-291 §13): S1 [08:40:55Z, 08:42:56Z], G1 [08:42:56Z, 08:44:01Z], D1 [08:44:01Z, 09:13:57Z], GO 09:13:57Z. Khung poll T4 khớp thô: decode-flag=1 poll #6–#49, flag=0 từ poll #50 sau GO.
- Quét `scan-windows-291-run.py` 10:03:41–10:04:10Z (gate CLEAR `|| exit 1` trước ghi cửa sổ + output, sau GO, sau reboot): 347.036 file, rc=0, stderr rỗng. S1 repo-1=0, birth=1 P3. G1 repo-1=0, mtime=2/birth=1 toàn P3. D1 repo-1=0, mtime=14/birth=15 = P3 + T9 early-rate daemon (mtime). File round291-t4 trong 3 cửa = 0.
- **Đề xuất: DECODE GIỮ 303 (0 F, khớp P3) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc ~10:04Z)

Đã có LIMITS+.done: P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T8, T9 (12 lane). Chưa thấy: T4 (file này), T10. Số DECODE trích P3-291 §13; suppressed trích T9-291; POSTBOOT trích T56-291; Replay trích T5-291; boot kiểm trực tiếp.

## §8. Chuỗi / neo

Yên #155: 0 attempt, 0 lượt hợp lệ, P3' GIỮ 82, 0-valid đề xuất 24 → 25; bar tickCost GIỮ 60. W1 0 cửa thật, suppressed GIỮ 179, 0 vi phạm, chuỗi 0-vi-phạm GIỮ 0. DECODE đề xuất GIỮ 303 (0 F, khớp P3). Preview.tsx GIỮ 0160a9e2. Reboot trước đợt mở 08:35:06Z (#289→#290 khả năng) + reboot cuối đợt 10:02:34Z (#290→#291 khả năng). Gate0 chặn bởi replay/POSTBOOT STALL trên #290.

## §9. F tự báo

Không ứng viên F tự báo đợt này: monitor pgrep đã sửa (0 instance trùng — lỗi đợt 290 không tái phát); mọi ghi của agent qua gate 9 marker `|| exit 1` cùng lệnh (clone kit, khởi poller/monitor, quét, LIMITS này); trong DECODE poller không ghi snapshot blocker, log qua checkpoint ngoài cây quét; 0 file round291-t4 mtime trong cửa DECODE theo kiểm riêng.

---
Batch stage: phase9-round291-t4.txt (LIMITS này + .done).
