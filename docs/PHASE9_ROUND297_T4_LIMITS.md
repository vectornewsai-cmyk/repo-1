# T4-297 — Yên #161 + W1 + DECODE — LIMITS (lane retry T4-297b, NỘP MUỘN)

Đợt 297 mở 02:35:51Z 14/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z — **cả hai đã qua khi file này được viết (~07:35Z 14/12, sau reboot 07:31:52Z sang boot `ae1de9bb-28a8-4c53-9a11-74a359003bb7`, kiểm trực tiếp `uptime -s` + boot_id)**. Lane T4 gốc bị cron timeout cắt trước khi đóng sổ/nộp cờ; lane retry này chỉ kiểm chứng trên đĩa những gì lane gốc đã thật sự làm trong cửa 297 và đóng sổ trung thực — **không chạy đo mới, không gán số đo nào cho cửa đã qua**. 11/13 lane khác đã nộp trước đó (kiểm đĩa: P1/P2/P3/P4/T01/T2/T5/T56/T7/T8/T9 có đủ LIMITS/.done/paths; thiếu T4 — file này — và T10).
Neo: aggregate đợt 296 §14.2(l)(o)(q) (yên #160 0 attempt, chuỗi 0-valid 30; W1 0 cửa, suppressed GIỮ 179, chuỗi 0-vi-phạm GIỮ 2; (q) giao T4-297 yên #161 + W1, gate0 phụ thuộc POSTBOOT GST); T4-296 LIMITS (phương pháp/định dạng); P3-297 §13 (DECODE); T9-297 (W1/suppressed).

## §0. Verdict (parent phán FINAL)

- **Yên #161: 0 ATTEMPT, 0 LƯỢT HỢP LỆ — gate0 không đạt suốt 121 poll.** Poller lane gốc khởi 02:37:09Z (kit `round297-t4/`, clone từ round296-t4), deadline tự đặt 04:12Z, poll 45 s: **121 poll (#1 02:37:09Z → #121 04:08:15Z), gate0=khong-dat 121/121, t5flag=chua-co 121/121**. Khe tách-pha: poll #1–#5 check-only bỏ qua (trước 02:45:51Z); DECODE-MEASURING bật poll #6–#49 nên check-only bỏ qua trong cửa; sau GO check-only chạy đều **postboot_exit=1** (72 dòng poll mang postboot_exit=1, poll #50–#121, 0 dòng postboot_exit=0). POSTBOOT GST tiến thật nhưng không đủ: dpkg_lines 2 → 1.770 suốt đợt, plugin GST hệ thống 32 (log postboot poll #50) → 119 (poll #121), nhưng log cuối vẫn FAIL GST (thiếu isomp4/libav) + FAIL apt chưa cài `gstreamer1.0-plugins-bad`, `gstreamer1.0-libav` — đúng phụ thuộc gate0/POSTBOOT GST trong brief (q)-296. **Không attempt nào mở**: trên đĩa chỉ có script kit `run-attempt-297.sh`/`t4-attempt-inner.sh`, không file attempt-done/JSON kết quả nào; grep poll log chỉ có 1 dòng chứa "attempt" là dòng start (ngân sách 3 attempt còn nguyên trên đĩa). Bar tickCost GIỮ 60 ms; P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 30 → 31** (parent quyết); sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0. Không số tickCost hợp lệ đợt này.
- **Poller bị cắt giữa chừng, không verdict:** poll cuối #121 lúc 04:08:15Z, **không dòng HET HAN CHO/verdict nào** trong `poll-t4.log` (54.548 B, mtime 04:08:15Z) dù deadline tự đặt 04:12Z — khớp lane gốc bị cron timeout cắt trước deadline; monitor (`monitor-297.sh`, END 04:22Z, pgrep đường-dẫn-đầy-đủ) log out/err đều 0 B, **không bằng chứng restart nào trên đĩa** sau 04:08:15Z. Từ 04:08:15Z tới FREEZE/hạn cứng, T4 không quan sát thêm được gì — ghi rõ khoảng mù này, không suy diễn gate0 có đạt sau đó hay không (dù có đạt cũng không attempt nào chạy, ngân sách còn nguyên trên đĩa).
- **W1-297: 0 CỬA** (0 attempt nên marker W1 không đặt lần nào; khớp T9-297: 0 poll W1-ACTIVE trong marker-watch-297 tính tới lúc T9 nộp ~03:18Z, 0 suppressed mới); suppressed không quan sát được từ T4, **tổng đề xuất GIỮ 179 (+0 trên quan sát)**, **chuỗi 0-vi-phạm đề xuất GIỮ 2** (0 cửa, tiền lệ giữ chuỗi khi 0 cửa; parent quyết). Vá marker 5 đường giữ nguyên trong kit; gate297 kiểm **20 marker** (5 base × {DECODE,W1} × {ACTIVE,MEASURING}) — lane retry kiểm trực tiếp trước khi viết file này: **CLEAR 20/20** `|| exit 1` cùng lệnh. Monitor full-path giữ nguyên trong kit; 1 poller duy nhất trên đĩa (không poll trùng/trùng instance nào trong log), nhưng chưa được kiểm chứng bằng cửa W1 thật đợt này. Đuôi sau ~03:18Z: T4 không attempt (poller chết 04:08:15Z, gate0 không đạt tới poll cuối) nên không cửa W1 nào do T4 mở; nếu b2watch ghi suppressed nào sau lúc T9 nộp thì thuộc T9-298 đếm theo bàn giao T9-297.
- **DECODE-297 (khung poll T4, khớp P3-297 §13): mở giữa poll #5 02:40:10Z (flag=0) và poll #6 02:40:55Z (flag=1); đóng giữa poll #49 03:13:20Z (flag=1) và poll #50 03:14:06Z (flag=0); dài ~1.991 s theo poll** (`chain-t4.log` ghi DECODE-WINDOW-MO/DONG đúng các mốc này). Khớp P3-297: S1 [02:40:29Z, 02:42:33Z], GO 03:13:23Z, scan 343.859 file, **0 ứng viên ngoài P3/daemon T9, repo-1 0 file, đề xuất GIỮ 303**. T4 gốc **không kịp quét độc lập** (chỉ có script `scan-windows-297.py` trong kit, không output scan nào trên đĩa) và lane retry không quét bù rồi gán cho cửa đã qua — DECODE dựa trên scan P3-297 §13. **Đề xuất T4: DECODE GIỮ 303 (0 F) — parent quyết FINAL.** Bài học 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (tree=YES:md5=0160a9e2 ở 121/121 poll; lane retry kiểm lại trực tiếp `apps/web/src/preview.tsx` lúc chốt: 0160a9e2).

## §1. Boot / reboot

- **Boot trong cửa 297: `428fff07-6846-4a84-8cb0-b5ad27c3e683`, btime 02:34:56Z** (55 s trước đợt mở; khả năng #302 theo P3-297; parent phán số thứ tự) — cả 121 poll cùng boot này, không reboot giữa cửa quan sát của T4.
- **Reboot sau cửa: 07:31:52Z 14/12** sang boot `ae1de9bb-28a8-4c53-9a11-74a359003bb7` (kiểm trực tiếp khi lane retry chốt) — sau FREEZE/hạn cứng, chỉ liên quan việc nộp muộn này, không đổi số đo nào của cửa 297 (mọi log lane gốc ghi trước 04:08:15Z trên boot 428fff07).

## §2. Poller / kit lane gốc (bằng chứng trên đĩa)

- Kit `round297-t4/` clone từ round296-t4 lúc ~02:37Z (mtime script 02:37Z): analyzer, `poll-wait-t4-297.sh`, `monitor-297.sh`, `gate297.sh` (20 marker), `run-attempt-297.sh`, `scan-windows-297.py` đều có mặt; check-files/tree-md5 (0160a9e2) có mặt.
- Poller khởi 02:37:09Z, deadline 04:12Z, gateA_RAM>=1024 (không hạ), ngân sách 3 attempt/đợt. Tổng **121 poll**, RAMavail 356–2.704 MB, decode-flag=1 ở 44 poll (#6–#49), gate0=khong-dat 121/121, t5flag=chua-co 121/121, postboot_exit=1 ở 72 dòng. Snapshot blocker ghi từ poll #51 (03:14Z, sau GO) tới #116 (04:04Z) — không snapshot nào trong cửa DECODE; log postboot check-only từ poll #50 (03:14Z) tới #121. `phase-gate-297.log` 77 dòng (poll ngoài DECODE), gate0=khong-dat 77/77.
- Poller dừng sau poll #121 04:08:15Z không verdict (xem §0); `poll-t4.err.log`, `monitor-297.out/err.log` đều 0 B. Không bằng chứng trên đĩa về nguyên nhân dừng ngoài khớp thời gian với cron timeout của lane gốc — ghi nguyên trạng, không suy diễn thêm.
- Tự khai process redirect stdout: poller/monitor khởi ~02:37Z, **trước** marker DECODE (02:40:29Z theo P3); trong DECODE poller bỏ check-only + không ghi snapshot blocker/log postboot (file đầu tiên của hai loại đều 03:14Z, sau GO 03:13:23Z), log poll qua đệm (phase-gate thiếu đúng 44 poll trong DECODE). Lane retry không spawn process nền/redirect nào.

## §3. Attempt — 0/3, gate0 chặn suốt quan sát

Không attempt nào mở trong 121 poll: gate0 không đạt vì POSTBOOT GST chưa đủ trên boot 428fff07 suốt quan sát (replay/apt tiến thật — dpkg_lines 2 → 1.770, plugin hệ thống 32 → 119 — nhưng tới poll cuối #121 vẫn thiếu isomp4/libav + 2 gói apt `gstreamer1.0-plugins-bad`/`gstreamer1.0-libav`, postboot_exit=1). Ngân sách 3 attempt còn nguyên trên đĩa. Khoảng mù 04:08:15Z → hạn cứng không quan sát được (poller bị cắt); không claim gì về khoảng đó ngoài 0 attempt trên đĩa. Đề xuất: chuỗi 0-valid 30 → 31 (parent quyết); bar tickCost GIỮ 60 ms.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0. Không chạy build-median-chain/distinct-seq (0 attempt; lane retry cũng không chạy bù).

## §5. W1 — 0 cửa, suppressed GIỮ 179 đề xuất

Marker W1 không đặt lần nào (0 attempt; không file marker nào trong kit; gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này). Suppressed: khớp T9-297 (W1 chưa mở tính tới ~03:18Z, 0 suppressed mới, tổng GIỮ 179, b2watch sống trên boot 428fff07 lúc T9 nộp) — đề xuất tổng GIỮ 179, chuỗi 0-vi-phạm GIỮ 2 (parent quyết). Vá 5 đường + monitor full-path giữ nguyên trong kit, chưa kiểm chứng bằng cửa thật đợt này.

## §6. DECODE — khung poll T4 khớp P3-297 §13

- Khung poll: mở (02:40:10Z, 02:40:55Z], đóng (03:13:20Z, 03:14:06Z], dài ~1.991 s theo poll (`chain-t4.log`). P3-297 §13: S1 [02:40:29Z, 02:42:33Z], G1 63 s, D [02:43:36Z, 03:13:23Z], GO 03:13:23Z, scan 343.859 file, 0 ứng viên ngoài P3/daemon T9, repo-1 0 file.
- T4 không có scan độc lập đợt này (lane gốc bị cắt trước khi quét; lane retry không quét bù cho cửa đã qua) — khác tiền lệ T4-296 có scan riêng, ghi rõ thiếu sót này.
- **Đề xuất: DECODE GIỮ 303 (0 F) theo P3-297 §13 — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc lane retry chốt ~07:35Z)

Đã có LIMITS/.done/paths: P1, P2, P3, P4, T01, T2, T5, T56, T7, T8, T9 (11 lane). Chưa thấy: T4 (file này, nộp muộn), T10. DECODE khớp P3-297 §13; W1/suppressed khớp T9-297; boot/reboot kiểm trực tiếp.

## §8. Chuỗi / neo

Yên #161: 0 attempt, 0 lượt hợp lệ (gate0 POSTBOOT GST không đạt suốt 121 poll quan sát được, poller bị cắt 04:08:15Z trước deadline tự đặt 04:12Z), P3' GIỮ 82, 0-valid đề xuất 30 → 31; bar tickCost GIỮ 60. W1 0 cửa, suppressed đề xuất GIỮ 179, chuỗi 0-vi-phạm đề xuất GIỮ 2. DECODE đề xuất GIỮ 303 (theo P3-297, T4 không scan độc lập). Preview.tsx GIỮ 0160a9e2. Boot cửa 297: 428fff07 btime 02:34:56Z (khả năng #302); reboot 07:31:52Z sang ae1de9bb sau hạn cứng.

## §9. F tự báo

- **Nộp muộn sau hạn cứng (ứng viên quy trình, tự khai):** 3 cờ T4-297 nộp ~07:35Z, sau FREEZE 04:35Z và hạn cứng 05:35Z, do lane gốc bị cron timeout cắt (poller dừng 04:08:15Z không verdict, không đóng sổ). Nội dung chỉ đóng sổ bằng chứng trên đĩa, không đo mới.
- Không ứng viên F ghi-trong-cửa/W1: marker W1 không đặt, 0 cửa W1; poller/monitor khởi trước marker DECODE, trong DECODE không ghi snapshot/log postboot (bằng chứng §2); mọi ghi của lane retry (LIMITS này, .done, paths) qua gate297 20 marker `|| exit 1` thật cùng lệnh, CLEAR.
- Thiếu sót tự khai: T4 không scan DECODE độc lập đợt này (§6); khoảng mù 04:08:15Z → hạn cứng không quan sát được (§0/§3).

---
Batch stage: phase9-round297-t4.txt (LIMITS này + .done).
