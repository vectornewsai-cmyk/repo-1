# PHASE9_ROUND285_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / sampler v2 / DECODE. Đợt 285.**
Đợt mở 14:35:51Z 12/12/2026 (21:35:51 +07); FREEZE ~16:35:51Z; hạn cứng 17:35:51Z.
Boot mở đợt khả năng **#280** (uptime -s 14:35:07Z, boot_id `c5dd0fcf-b62f-4b89-b09b-fba0da6ea22f`, btime 1797086107; khả năng reboot #99, #279→#280). **KHÔNG reboot giữa cửa DECODE** — boot giữ nguyên tới lúc nộp (kiểm trực tiếp sau GO).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round285-p3/`.
Neo: aggregate đợt 284 `docs/PHASE9_ROUND284_LIMITS.md` §14.2 (k)/(n)/(q); P3-284 LIMITS. DECODE neo **303**, (A) chuỗi **0**, drift S2 284 = 65/464/401.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-285-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check `|| exit 1` thật sự cùng lệnh; analysis output giữ trong biến, chỉ ghi khi gate sạch sau bước (không output ghi trong W1 — bài học F-275-P3-1).

## §0. Nền

- **Kit:** copy 26 script `round284-p3` → `round285-p3`, sed 284→285; sửa 3 bẫy: `flush-pool285.py` tuple thêm lại 284, `r2p285.py` thêm lại glob `round284-p3`, `final285.py` N11b base n=111 qua đợt 284 (+1 điểm d 2,402; median 2,430, mean 2,897, ĐẠT 102/111 — kiểm lại bằng script khớp từng số). **Pool pre-check: 355 file / cold 337 / rebuild 2.156 / re-decode 332 / demux>900 = 90 — khớp pool cuối 284 từng số.**
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse285/audio-probe-285.mjs`, `apps/web/src/lib/reverseAudio285P3.test.ts` (chỉ đổi ref đợt). `node --check` OK.
- **Build:** att1 14:39:09–14:39:59Z exit=2 (tsc: `src/preview.tsx(1656,37)` TS2345 — lane khác đang sửa giữa chừng; dist giữ nguyên DXaPSjKo lúc đó). att2 14:42:27–14:43:33Z **exit=0**, bundle **MỚI `index-81gEgalN.js`**, md5 `05fd5eb7e75bab42f984771a87559125`, 1.863.861 B (khác bundle DXaPSjKo của 282–284 do thay đổi lane khác trong đợt). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio285P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 14:43:35Z, JSON done 14:45:45Z, exit 14:46:45Z. First decode **11.098 ms** (flush 10.056, demux 647) dưới loadPreClick 0,49/1,99/1,33; records 1.986, `boot.num=280` đúng.
  **S1 = [14:43:35Z, 14:45:45Z] = [1797086615, 1797086745] — THEO MARKER.**
- **Driver:** bắt đầu 14:46:51Z trên #280 (`setsid nohup`, BOOT_NUM=280): long OK att1 14:52:06, a OK att1 14:59:10, b OK att1 15:04:12, c OK att1 15:12:15, d OK att1 15:18:20, **GO 15:18:20Z**, **5/5 OK att1**, không reboot, không supersede/ghi đè.
  **G1 = [14:45:45Z, 14:46:51Z] = [1797086745, 1797086811] (66 s).**
  **D1 = [14:46:51Z, 15:18:20Z] = [1797086811, 1797088700] (31m29s, GO 15:18:20Z).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 4/12 + a 4/7 = **8/19 = 42,1% → SAMPLER285-ON 14:59:18Z** (log T9 `round285-t9/early-rate285.log`); sampler bao b/c/d (conc n=49/49/49). P3 không chạy watcher riêng.
- **Phân tích:** 15:22:17–15:31:54Z, mọi bước exit=0 attempt 1, **W1 chưa mở trong suốt phân tích**; output chỉ ghi khi gate sạch sau bước.
- **DECODE scan:** 15:32:22–15:34:24Z, 303.746 file; stderr có 1 dòng stat không thấy file scratch P1 `headed-parity-seek/noisy720__d05.rgb` (file biến mất giữa scan — chính file bị gate chặn ghi, §13); epoch tính từ ISO bằng `datetime`.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 284 | Đợt 285 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 9, a 6, b 5, c 7, d 6, smoke 1) | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 7, a 6, b 7, c 5, d 7, smoke 2)** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 80,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 42,1%; 1 watcher T9; bao b/c/d) | ON 18 → **19** |
| Drift S2 (clusters/raw/kept) | 65/464/401 | **82/626/479 — xấu hơn cả 3** | cải thiện 1 → **0** |
| N11b | n 111 (median 2,430, mean 2,897, ĐẠT 102/111) | **n 113** (+2: b 2,222, c 2,283; median 2,402, mean 2,886, ĐẠT 104/113) | — |
| J live ph1 | 35/35 | **34/34, 0 trượt** | — |
| J15 | 1/2.240, biên 0,318 s lần 48 | **1/2.274, biên 0,318 s KHÔNG ĐỔI lần 49** | — |
| Clamp (i) | 0, chuỗi 17 → 18 | **(i)=0** (37 bước, 35 MEP-TREN-300.x(iii) + 2 KHAC ph1, replay 20) | 18 → **19** |
| Re-decode [270,300] | 245/325 | **250/330** (5/5 nhanh hơn) | — |
| PFR | 0 | **0** (6/6 file; 19.722 records) | — |
| Demux >900 ms (pool) | 90 | **90 GIỮ** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 27/40 / 38/59 | **18/39 / 28/58** | — |
| DECODE | GIỮ 303 (0 F; caveat P1 bị marker chặn + daemon T9) | **đề xuất GIỮ 303 (0 F; caveat P1 bị marker chặn + daemon T9 + T4 ở G1)** — parent quyết | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở khi phân tích + scan xong 15:34:24Z; tự kiểm mtime §14) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ năm liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass

- **RMS=0 sau tiếng đầu: long 7, a 6, b 7, c 5, d 7, smoke 2** (extract + final + analyze khớp). First-sound idx: long 201, a 88, b 183, c 149, d 129, smoke 203. (B) chuỗi ≥3: 0 mọi pass (cặp 2 mẫu: long 466–467, a 883–884, b 481–482 + 988–989). `playFalse` Δ=0 mọi pass cả 2 pha; `holdBranchRestart`/`partialFail` Δ=0 mọi pass, cả 2 pha (pf285/extract285).
- Mẫu RMS=0 vẫn nằm gần các mốc cửa sổ (ph ≈ 300,4/299,9/290,5/289,9/280,5/270,4–270,5/260,4/250,4/240,1–240,4/230,4/210,3/200,3/180,2) — cùng hình học biên cửa sổ như 281–284. Khoảng mẫu median 20,7–28,6 ms ở long/a/b/c/d, smoke 31,0; max 1.184–1.862 ms (smoke 2.402); n>100 ms 318–553/pass; flush ≥6 s ph1 18/39 (early-rate 42,1%); loadPreClick long 2,82, a 2,15, b 1,18, c 0,60, d 1,50, smoke 0,49. **Bundle đã đổi** (81gEgalN, md5 `05fd5eb7…`, build att2 sau khi lane khác sửa preview.tsx) so với DXaPSjKo của 282–284; drift xấu hơn cả 3 cùng đợt (§10.5), suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — không tự kết luận hồi quy code hay nền tải.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 18 → 19

Early-rate 8/19 = 42,1% (long 4/12, a 4/7), cờ 14:59:18Z bởi watcher T9 duy nhất; conc b/c/d n=49/49/49, decode có sampler n=58 (script). Tương quan flush~chromeCpu **r=+0,332 (n=32)** (284: +0,505 n=32); flush~busy +0,184, flush~iowait +0,191, flush~steal +0,054, flush~disk-await +0,014 (n=32).

## §10.3 N11b — n 111 → 113

a KHÔNG (loadPreClick 2,15; 1,772 ms), b **TÍNH** (1,18; 2,222), c **TÍNH** (0,60; 2,283), d KHÔNG (1,50; 3,329); long không eligible (2,82; 2,506 — không tính vào n chính). **n=113, median 2,402, mean 2,886, ĐẠT 104/113.**

## §10.4 J live / J15

J live ph1 **34/34, 0 trượt**; biên hẹp nhất b 5,569 s. Max decode ph1: long 12,367, a 13,025, b 9,858, c 8,400, d 12,800 (s). **J15: 1/2.274 — cùng trượt 270-long #9, biên 0,318 s không đổi lần 49.** J15>15 s: 1.142 (từ 1.117), true-distinct 13 GIỮ; J12>12 s: 1.323, phân-biệt-thật 131 (script). Vọt >2×: 246 cặp (10 mới). D12 5/2.274, D15 3/2.274, D18 1/2.274 GIỮ; K8 72/2.274 (+4: a/b/c/long).

## §10.5 Drift S2 — XẤU HƠN CẢ 3: 82/626/479 (284: 65/464/401)

Raw ph1 (FROZEN+MOVING): long 203 (189+14), a 144 (138+6), b 124 (120+4), c 49 (47+2), d 106 (98+8). Kept (overBar S2): long 111, a 120, b 108, c 39, d 101. Clusters: long 26, a 19, b 13, c 7, d 17. Raw−kept = 147 mẫu bị lọc lag/stale khỏi over-bar (284: 63). Drift med/p90/max FROZEN: long 0,209/0,496/0,721, a 0,348/0,515/0,628, b 0,267/0,529/0,628, c 0,209/0,448/0,628, d 0,267/0,496/2,477. Clusters +17, raw +162, kept +78 — xấu hơn cả 3, chuỗi cải thiện 1 → 0.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **18/39**, mọi pha **28/58**. Pool: 360 file (+5); cold n=342 med 2.210 mean 2.971; rebuild n=2.190 med 4.674 mean 5.053; re-decode n=337 med 1.811; ph1 n=2.532 med 3.826. Pearson flush~load1 +0,186, flush~cpu +0,219 (n=3.707). Demux >900: **0 mới, pool GIỮ 90**. Clamp **(i)=0** (37 bước: 35 MEP-TREN-300.x(iii) + 2 KHAC ph1 — a idx 88 ph=299,667 và d idx 1254 ph=260,367 dhlr=+1; replay ph≤270,6 = 20; chuỗi 0-(i) 18 → 19). Re-decode **5/5 nhanh hơn → 250/330** (long −495 ms, a −18, b −501, c −472, d −1.936). PFR 0 ở 6/6 file, tổng 19.722 records (driver 17.736 + smoke 1.986).

## §10.9 Records / intervals

Records: long 4.707, a 3.160, b 3.323, c 3.218, d 3.328, smoke 1.986. ph1: 3.601/2.065/2.177/2.079/2.182/854. Sample interval med/max/n>100ms: long 20,7/1.428,3/553; a 26,1/1.184,1/338; b 24,8/1.270,7/331; c 28,6/1.436,5/349; d 25,2/1.862,0/318; smoke 31,0/2.402,1/138. playOk ph1 Δ driver 1.010 (long 298, a 180, b 179, c 175, d 178), smoke 69.

## §11. Đối chiếu / nợ cũ

- (q)-284 giao P3-285 "(A) chuỗi 0/drift/DECODE, gate-check `|| exit 1`": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần năm, chuỗi GIỮ 0 (§10.1); drift xấu hơn cả 3 thành 82/626/479, chuỗi cải thiện 1 → 0; DECODE §13; mọi ghi qua gate-check `|| exit 1` cùng lệnh.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=280 mọi pass — kiểm lại boot_id/btime lúc nộp, không reboot giữa cửa.

## §12. Smoke (S1, att1)

Marker 14:43:35Z, JSON 14:45:45Z, exit 14:46:45Z. First decode 11.098 ms (flush 10.056/11.098) dưới loadPreClick 0,49. Records 1.986, ph1 854, first-sound idx 203, (A) smoke 2 RMS=0 sau tiếng đầu.

## §13. DECODE — đề xuất: GIỮ 303 (0 F; caveat P1 + daemon T9 + T4 ở G1); parent quyết FINAL

- **Cửa:** S1 [14:43:35Z, 14:45:45Z] theo marker, G1 [14:45:45Z, 14:46:51Z] (66 s), D1 [14:46:51Z, 15:18:20Z] (31m29s, GO 15:18:20Z, 5/5 att1, không reboot). Scan 303.746 file; stderr 1 dòng stat file scratch P1 biến mất giữa scan (xem dưới).
- **S1: 2 file, toàn P3** (probe smoke log + smoke JSON). **G1: 6 file = 5 P3 + 1 T4** `round285-t4/postboot-t4-285-gate0wait-i1-14.log` (birth=mtime 14:46:50Z, nội dung là output postboot check-only của boot 14:35:07Z; nằm trong khe G1 sau khi marker smoke đã gỡ 14:46:45Z và trước khi marker driver đặt 14:46:51Z — không nằm trong cửa DECODE đang mở; ghi nhận để parent/T4 đối chiếu).
- **D1: 18 file = 16 file thư mục P3** (gồm cờ `SAMPLER285-ON` T9 tạo 14:59:18Z trong thư mục P3) **+ 1 P1** `round285-p1/run-Z-rep1-decode-blocked.log` (birth=mtime 14:46:58Z) **+ T9 `early-rate285.log` mtime 14:59:18Z** (append của watcher daemon lúc đặt cờ — caveat daemon 0 F theo tiền lệ 280–284). File P1: nội dung là log probe run Z rep1 chạy 14:41:05–14:44:13Z, bị `GATE-277 BLOCKED mid-run` bởi chính marker DECODE của P3 lúc 14:44:13Z (trong S1) và dừng ngay, không ghi file rgb; file log tự nó chỉ materialize lúc 14:46:58Z trong D1 (dump log đệm sau khi probe thoát) — cùng họ caveat P1 bị marker chặn như 283/284, khác ở chỗ birth nằm trong D1 thay vì S1; parent quyết. Repo-1 đổi trong cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong cả 3 cửa theo scan birth/mtime — lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai. Phân biệt caveat daemon/bị-chặn với F ghi tay của lane không kiểm gate (F-282-T8-1): các caveat đợt này đều có nội dung/log chứng minh cơ chế tự động, không có file nội dung sản phẩm nào sinh trong cửa.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Không reboot giữa cửa:** boot #280 khả năng giữ nguyên 14:35:07Z → lúc nộp; driver 5/5 att1 không resume.
- **Build att1 exit=2** do tsc lỗi ở `preview.tsx` lane khác đang sửa; att2 exit=0 bundle mới 81gEgalN — đã ghi §0, không phải F của P3 (không ghi gì trong cửa; build xong trước S1).
- **Tự kiểm mtime file P3 so với W1:** phân tích xong 15:31:54Z, scan xong 15:34:24Z; W1-ACTIVE không tồn tại ở bất kỳ vị trí nào trong suốt 15:18:20Z (GO) → lúc nộp (kiểm trực tiếp, gate CLEAR ngay trước khi ghi LIMITS). Mọi output P3 có mtime ngoài mọi cửa W1 (chưa có cửa nào) và ngoài DECODE (GO 15:18:20Z). **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round285-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND285_P3_LIMITS.md`, `benchmarks/reverse285/audio-probe-285.mjs`, `apps/web/src/lib/reverseAudio285P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND285_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
