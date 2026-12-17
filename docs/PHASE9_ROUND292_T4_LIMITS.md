# T4-292 — Yên #156 + W1 + DECODE — LIMITS

Đợt 292 mở 11:35:51Z 13/12/2026; FREEZE 13:35Z; hạn cứng 14:35Z. Poller deadline tự đặt 13:12:00Z.
Boot mở đợt khả năng **#292** (btime 11:33:42Z, 2m09s trước đợt mở, boot_id `33648f3b-0c5e-43fe-9449-fb08ae65fc72`, kiểm trực tiếp lúc mở; P3-292 §14 ghi khả năng #111 (#291→#292) — parent/T01 phán số thứ tự); không reboot trong đợt tới lúc nộp (kiểm trực tiếp).
Neo: aggregate đợt 291 §11+§14.2(l)(o)(q); T4-291 LIMITS; P3-292 §13 cửa DECODE; T9-292 §2/§7 suppressed; P4-292 tự khai.

## §0. Verdict (parent phán FINAL)

- **Yên #156: 0 ATTEMPT, 0 LƯỢT HỢP LỆ — cửa yên KHÔNG mở lần nào tới deadline poller 13:12Z. Nguyên nhân chính: gate0 KHÔNG ĐẠT ở cả 124/124 poll** (t5flag=chua-co suốt đợt — không cờ POSTBOOT_PASS nào khớp boot 33648f3b ở round292-t56/ lẫn fallback round291-t56/; postboot check-only exit=1 ở mọi lần chạy sau DECODE GO — libs đã đủ nhưng FAIL GST thiếu isomp4 + chưa cài gstreamer1.0-plugins-bad/gl/libav + libwebkitgtk-6.0-4, dù dpkg_lines tiến 2 → 1.688 trong đợt, khác stall đóng băng đợt 291). GateA có lúc đủ phần lock/blockers/RAM (44 poll lock trống/blockers=0/RAM≥1024, vd poll #1/#4–#7) nhưng gate0 chặn; sau GO còn lock t8/t56 + blockers 4–7. Poller 124 poll (#1–#124, 1 instance duy nhất), verdict "HET HAN CHO 13:12Z — 0 attempt" tại poll cuối #124 13:11:40Z. Bar tickCost GIỮ 60 ms; P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 25 → 26** (parent quyết); sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN.
- **W1-292: 0 CỬA THẬT, suppressed +0 (GIỮ 179, khớp T9-292 §2/§7 snapshot ~12:26Z; T4 xác nhận 0 attempt nên 0 marker W1 từng đặt).** Vá marker 5 đường giữ nguyên trong kit (round292-t4/ + hidden_files/ + repo-1/ + **/tmp/W1-ACTIVE** + repo-1/hidden_files/, đặt khi attempt mở, gỡ cả 5 khi đóng); gate292 kiểm **9 marker** (5 W1 + 4 DECODE gồm /tmp) `|| exit 1` trước mọi lần ghi của agent; **monitor pgrep đường-dẫn-đầy-đủ giữ nguyên — 1 poller duy nhất suốt đợt, 0 instance trùng, monitor không spawn thừa.** Vá race-284 giữ nguyên — không attempt nên không thực thi. **Đề xuất: 0 vi phạm W1; chuỗi 0-vi-phạm GIỮ 0** (0 cửa thật, tiền lệ đợt 0-cửa).
- **DECODE-292: S1 [11:42:21Z, 11:44:44Z] theo marker, G1 [11:44:44Z, 11:45:49Z] (65 s), D1 [11:45:49Z, 12:25:58Z] (40m09s, GO 12:25:58Z, 5/5 att1, không reboot giữa cửa) — mốc P3-292 §13.** Quét độc lập của T4 (350.358 file mtime/350.361 birth, rc=0, stderr rỗng, chạy từ 13:14:08Z gate CLEAR, sau GO): repo-1 **0 file** mọi cửa; S1 mtime hidden=1/birth=1 — **1 ứng viên P4** `round292-p4/scratch/playfalse292-run-stdout.log` (birth 11:42:15Z trước marker 6 s, mtime 11:42:29Z sau marker 8 s; P4-292 tự khai playfalse xong trước marker + 0 F — T4 báo ứng viên, parent phán F hay caveat flush của process mở trước marker; nếu tính F thì DECODE 303 → 304, nếu caveat thì GIỮ 303); G1 mtime=2/birth=1 toàn P3; D1 mtime=14/birth=15 (13–14 P3 + **1 daemon T9 early-rate292.log** mtime — họ daemon-append, tiền lệ 0 F); file round292-t4 mtime trong S1/G1/D1 = 0 (scan loại trừ round292-t4, poller log đóng băng trong DECODE, chỉ checkpoint ngoài cây). **Đề xuất T4: DECODE GIỮ 303 nếu parent caveat ứng viên P4, 304 nếu tính F — parent quyết FINAL.** Bài học 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (check-files setup 11:37Z khớp sau khi sửa md5 probe bị sed clone làm lệch 4291e539→4292e539 rồi khôi phục; mọi poll tree=YES).

## §1. Boot

- **#292 khả năng:** btime 11:33:42Z (2m09s trước đợt mở), boot_id `33648f3b…`, poll #1–#124, còn sống lúc nộp. Replay TIẾN trong đợt (dpkg_lines 2 → 67 @poll #19 → 643 @poll #58–#80 → 1.688 @poll #118–#124; apt/dpkg hoạt động nhiều poll) nhưng postboot check-only vẫn exit=1 tới cuối (thiếu plugin GST isomp4 + 4 gói apt chưa cài) và không cờ POSTBOOT_PASS khớp boot — gate0 vẫn chặn như (q)-291 cảnh báo, dù không còn stall đóng băng như #290.

## §2. Poller

- Poller khởi 11:37:30Z bằng đường-dẫn-đầy-đủ (gate CLEAR 9/9 `|| exit 1` cùng lệnh clone kit + khởi; check-files setup ĐẠT trước khởi), deadline 13:12Z, phase-split 11:45:51Z. Monitor khởi 11:37:33Z với pgrep full-path — 1 poller duy nhất, 0 poll trùng. Tổng **124 poll**, RAMavail 347–3.130 MB, decode-flag=1 ở 58 dòng poll (#8–#65, gồm khe G1 poller bảo thủ check-only), gate0=khong-dat 124/124, t5flag=chua-co suốt đợt, postboot_exit=chua-chay 65 dòng (phase-split/DECODE) rồi =1 ở 60 dòng sau GO.
- Kit clone từ round291-t4 (sed 291→292, fallback POSTBOOT round291-t56, deadline 13:12Z, phase-split 11:45:51Z, monitor END 13:22Z) + sửa md5 probe bị sed làm lệch (4292e539 → 4291e539, check-files setup ĐẠT lại trước khởi poller). Marker 5 đường/gate 9 marker/race-284/monitor full-path giữ nguyên. Gate-check 9 marker `|| exit 1` trước clone kit, khởi poller/monitor, quét DECODE, viết LIMITS này (CLEAR mọi lần).

## §3. Attempt — 0/3, cửa không mở

- Sau GO 12:25:58Z: lock t8-round292 rồi t56-round292 + blockers 4–7, và **gate0 không đạt ở poll nào** — postboot check-only exit=1 (FAIL GST isomp4/thiếu gói) + không cờ T5/T56 khớp boot. Đây là phụ thuộc gate0→replay/POSTBOOT đúng như (q)-291 cảnh báo: replay tiến nhưng chưa xong thì yên không thể mở. Poller hết hạn 13:12Z với verdict 0 attempt (poll cuối #124: gate0 + RAM 618 MB + load5 2,39 + blockers 5 + lock).
- Đề xuất: chuỗi 0-valid 25 → 26 (parent quyết); bar tickCost GIỮ 60 ms; không số đo tickCost đợt này.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 0 cửa thật, suppressed GIỮ 179

- 0 attempt ⇒ marker W1 không từng đặt ở bất kỳ đường nào (T9 marker-watch 0 poll PRESENT tới snapshot ~12:26Z, P3/P4 gate sạch — khớp phía T4). Suppressed +0, **tổng GIỮ 179** (T9-292 §2/§7).
- Kit giữ vá 5 đường gồm /tmp/W1-ACTIVE + repo-1/hidden_files/W1-ACTIVE, gate 9 marker, monitor full-path kiểm chứng lại đợt này (0 instance trùng). Vẫn chưa có cửa thật để kiểm chứng marker 5 đường trên lane khác kể từ đợt 290.

## §6. DECODE — quét độc lập của T4

- Cửa (P3-292 §13): S1 [11:42:21Z, 11:44:44Z], G1 [11:44:44Z, 11:45:49Z], D1 [11:45:49Z, 12:25:58Z], GO 12:25:58Z. Khung poll T4 khớp thô: decode-flag=1 poll #8–#65, flag=0 sau GO.
- Quét `scan-windows-292-run.py` từ 13:14:08Z (gate CLEAR `|| exit 1` trước ghi cửa sổ + output, sau GO): 350.358/350.361 file, rc=0, stderr rỗng. S1 repo-1=0, hidden mtime=1 (ứng viên P4 playfalse stdout, birth trước marker/mtime sau marker 8 s), birth=1 P3. G1 repo-1=0, mtime=2/birth=1 toàn P3. D1 repo-1=0, mtime=14/birth=15 = P3 + T9 early-rate daemon (mtime).
- **Đề xuất: DECODE GIỮ 303 nếu caveat P4, 304 nếu tính F — parent quyết FINAL (khớp khung P3-292 §13).**

## §7. Đối chiếu lane (đĩa lúc ~13:14Z)

Đã có LIMITS+.done: P1, P3, P4, T01, T1, T2, T5, T7, T8, T9 (10 lane). Chưa thấy: P2, T56, T4 (file này), T10. Số DECODE trích P3-292 §13; suppressed trích T9-292; tự khai ứng viên trích P4-292; boot kiểm trực tiếp.

## §8. Chuỗi / neo

Yên #156: 0 attempt, 0 lượt hợp lệ, P3' GIỮ 82, 0-valid đề xuất 25 → 26; bar tickCost GIỮ 60. W1 0 cửa thật, suppressed GIỮ 179, 0 vi phạm, chuỗi 0-vi-phạm GIỮ 0. DECODE đề xuất GIỮ 303/304 tùy phán ứng viên P4 (parent quyết). Preview.tsx GIỮ 0160a9e2. Reboot trước đợt mở 11:33:42Z (#291→#292 khả năng), không reboot trong đợt tới lúc nộp. Gate0 chặn bởi POSTBOOT chưa đủ (GST isomp4/gói apt) dù replay tiến dpkg 2→1.688.

## §9. F tự báo

Không ứng viên F tự báo đợt này: monitor full-path giữ (0 instance trùng); mọi ghi của agent qua gate 9 marker `|| exit 1` cùng lệnh (clone kit, sửa md5 probe trong check-files, khởi poller/monitor, quét, LIMITS này); trong DECODE poller không ghi snapshot blocker, log qua checkpoint ngoài cây quét; 0 file round292-t4 mtime trong cửa DECODE theo scan loại trừ + log đóng băng.

---
Batch stage: phase9-round292-t4.txt (LIMITS này + .done).
