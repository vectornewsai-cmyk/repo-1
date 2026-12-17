# PHASE9_ROUND281_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / sampler v2 / DECODE. Đợt 281.**
Đợt mở 02:35:51Z 12/12/2026 (09:35:51 +07); FREEZE ~04:35:51Z; hạn cứng 05:35:51Z.
Boot mở đợt **#273** (uptime -s 02:35:06Z, boot_id `af33f0dc-9e15-49fc-b835-2fa70720de9f`, btime 1797042906; reboot ngay trước khi đợt mở, khả năng #92, #272→#273). **REBOOT GIỮA CỬA DECODE:** boot mới 03:11:46Z, boot_id `7b3f9312-19cc-42e9-8785-934d0c16a00c`, btime 1797045106 (**#274**, khả năng reboot #93) — cắt driver lúc đang chờ pass d; resume pass d trên #274, GO 03:19:57Z (chi tiết §0/§13).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round281-p3/`.
Neo: aggregate đợt 280 `docs/PHASE9_ROUND280_LIMITS.md` §14.2 (k)/(n)/(q); P3-280 LIMITS. DECODE neo **302**, (A) chuỗi **1**, drift S2 280 = 83/707/602.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-281-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check `|| exit 1` thật sự; analysis output giữ trong biến, chỉ ghi khi gate sạch sau bước (không output ghi trong W1 — bài học F-275-P3-1).

## §0. Nền

- **Kit:** copy 26 script `round280-p3` → `round281-p3`, sed 280→281; sửa 3 bẫy: `flush-pool281.py` tuple thêm lại 280, `r2p281.py` thêm lại glob `round280-p3`, `final281.py` N11b base n=107 qua đợt 280 (+1: b 2,488; kiểm python: median 2,430, mean 2,912, ĐẠT 98/107 — khớp §10.3-280). **Pool pre-check: 335 file / cold 317 / rebuild 2.016 / re-decode 312 / demux>900 = 90 — khớp pool cuối 280 từng số.**
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse281/audio-probe-281.mjs`, `apps/web/src/lib/reverseAudio281P3.test.ts` (chỉ đổi ref đợt). `node --check` OK.
- **Build:** `npm run build` exit=0, 02:37:38–02:39:24Z; bundle **GIỮ `index-DtJ4oPfW.js`**, md5 `9f3ebdd67c10a3b3dff20269aeecd1ca`, 1.863.147 B (trùng bundle 280). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio281P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 02:44:34Z, JSON done 02:46:36Z, exit 02:47:36Z. First decode **1.982 ms** (flush 1.737, demux 136) dưới loadPreClick 1,55/2,84/1,91; records 2.114, `boot.num=273` đúng.
  **S1 = [02:44:34Z, 02:46:36Z] = [1797043474, 1797043596] — THEO MARKER.**
- **Driver:** bắt đầu 02:47:41Z trên #273 (`setsid nohup`, BOOT_NUM=273): long OK 02:52:56, a OK 03:00:01, b OK 03:05:33, c OK 03:12:05 (JSON c xong 03:11:05Z, trước reboot), **REBOOT 03:11:46Z (#273→#274) cắt driver lúc chờ pass d** (d log chỉ 1 dòng poll 03:12:05Z; marker stale còn trên đĩa). Resume 03:13:05Z trên #274 (BOOT_NUM=274, marker đặt lại): d OK, **GO 03:19:57Z**, **5/5 OK att1** (d là resume att1 sau reboot, không phải retry của pass đã ghi).
  **G1 = [02:46:36Z, 02:47:41Z] = [1797043596, 1797043661] (65 s).**
  **D1a = [02:47:41Z, 03:12:05Z] = [1797043661, 1797045125] (24m24s).**
  **G2 = [03:12:05Z, 03:13:05Z] = [1797045125, 1797045185] (60 s, khe reboot/resume; marker stale vẫn trên đĩa suốt G2).**
  **D1b = [03:13:05Z, 03:19:57Z] = [1797045185, 1797045597] (6m52s, GO 03:19:57Z).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 7/12 + a 5/7 = **12/19 = 63,2% → SAMPLER281-ON 03:00:14Z** (log T9 `round281-t9/early-rate281.log`); sampler bao b/c/d (conc n=49/48/50). P3 không chạy watcher riêng.
- **Phân tích:** 03:20:15–03:30:44Z, mọi bước exit=0 attempt 1, **W1 chưa mở trong suốt phân tích**; output chỉ ghi khi gate sạch sau bước.
- **DECODE scan:** 03:31:22–03:34:11Z, 292.046 file; epoch tính từ ISO bằng `datetime`. Stderr có file `round281-p1/headed-parity-main/shaky720__stab10-t2.rgb` biến mất giữa quét (không thuộc cửa nào).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 280 | Đợt 281 | Chuỗi |
|---|---|---|---|
| (A) | ĐẠT — 0 mẫu mọi pass + smoke | **KHÔNG ĐẠT — mẫu RMS=0 mọi pass + smoke (long 10, a 5, b 8, c 4, d 7, smoke 4)** | 1 → **0** |
| Sampler v2 | CHẠY (early-rate 42,1%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 63,2%; 1 watcher T9; bao b/c/d) | ON 14 → **15** |
| Drift S2 (clusters/raw/kept) | 83/707/602 | **83/714/628 — clusters GIỮ, raw +7, kept +26 (xấu hơn)** | cải thiện 1 → **0** |
| N11b | n 107 (median 2,430, mean 2,912, ĐẠT 98/107) | **n 109** (+2: b 1,776, c 2,707; median 2,430, mean 2,900, ĐẠT 100/109) | — |
| J live ph1 | 35/35 | **34/34, 0 trượt** | — |
| J15 | 1/2.100, biên 0,318 s lần 43→44 | **1/2.134, biên 0,318 s KHÔNG ĐỔI lần 45** | — |
| Clamp (i) | 0, chuỗi 14 | **(i)=0** (19 bước, 18 MEP-TREN-300.x(iii) + 1 KHAC ph2, replay 20) — parent phán chuỗi | đề xuất 14 → **15** nếu (i) chỉ đếm nhánh (i) |
| Re-decode [270,300] | 228/305 | **231/310** (3/5 nhanh hơn) | — |
| PFR | 0 | **0** (6/6 file; 20.056 records) | — |
| Demux >900 ms (pool) | 90 | **90 GIỮ** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 18/40 / 25/58 | **22/39 / 32/60** | — |
| DECODE | GIỮ 302 (0 F; caveat P1+T9) | **đề xuất GIỮ 302 (0 F; 1 caveat T9)** — parent quyết | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở khi phân tích xong 03:30:44Z; tự kiểm mtime §14) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT, chuỗi 1 → 0; mẫu RMS=0 mọi pass

- **RMS=0 sau tiếng đầu: long 10, a 5, b 8, c 4, d 7, smoke 4** (extract + final + analyze khớp). First-sound idx: long 89, a 175, b 138, c 161, d 143, smoke 143. (B) chuỗi ≥3: 0 mọi pass (mẫu đơn, b có 1 cặp 2 mẫu idx 397–398). `playFalse`/`holdBranchRestart`/`partialFail` Δ=0 mọi pass, cả 2 pha (pf281).
- Mẫu RMS=0 nằm gần các mốc cửa sổ (ph ≈ 300,5/290,5/280,5/270,5/260,5/250/240/230) — cùng hình học biên cửa sổ như các đợt trước, nhưng đợt này xuất hiện ở **mọi** pass kể cả smoke, trong khi 280 có 0. Khác biệt nền: khoảng mẫu lớn hơn hẳn (median 26,0–27,3 ms ở long/a/b/c, d 18,9; max 1.277–1.696 ms; n>100 ms 334–540/pass — 280: median 21,1–25,3, max 469–739) và flush ≥6 s tăng (early-rate 63,2%). P3 ghi nhận số đo, parent phán verdict/cơ chế — không tự kết luận hồi quy code (bundle trùng 280 từng byte md5).

## §10.2 Sampler v2 — CHẠY, chuỗi ON 14 → 15

Early-rate 12/19 = 63,2% (long 7/12, a 5/7), cờ 03:00:14Z bởi watcher T9 duy nhất; conc b/c/d n=49/48/50, decode có sampler n=60 (script). Tương quan flush~chromeCpu **r=+0,277 (n=33)** (280: +0,471 n=32); flush~busy +0,253, flush~steal −0,027, flush~disk-await −0,094 (n=33).

## §10.3 N11b — n 107 → 109

b TINH (loadPreClick 0,76; 1,776 ms), c TINH (0,93; 2,707 ms); a KHÔNG (2,37; 2,718), d KHÔNG (3,38; 3,116 — pass resume trên #274), long không eligible (3,57; 2,638 — không tính vào n chính). **n=109, median 2,430, mean 2,900, ĐẠT 100/109.**

## §10.4 J live / J15

J live ph1 **34/34, 0 trượt**; biên hẹp nhất c 7,210 s. Max decode ph1: long 13,008, a 12,844, b 12,423, d 12,339, c 7,790 (s). **J15: 1/2.134 — cùng trượt 270-long #9, biên 0,318 s không đổi lần 45.** J15>15 s: 1.036 (từ 1.010), true-distinct 13 GIỮ; J12>12 s: 1.213, true-distinct 105 (từ 98). Vọt >2×: 214 cặp (8 mới). D12 5/2.134, D15 3/2.134, D18 1/2.134 GIỮ; K8 61/2.134 (+2).

## §10.5 Drift S2 — XẤU HƠN: 83/714/628 (280: 83/707/602)

Raw ph1 (FROZEN+MOVING): long 257 (246+11), a 127 (120+7), b 119 (118+1), c 98 (91+7), d 113 (106+7). Kept (overBar S2): long 232, a 124, b 76, c 93, d 103. Clusters: long 22, a 20, b 12, c 14, d 15. Lag filter loại 86 mẫu over-bar (280: 105). Drift med/p90/max FROZEN: long 0,248/0,555/0,961, a 0,267/0,530/0,596, b 0,301/0,507/0,607, c 0,301/0,482/1,325, d 0,242/0,474/1,258. Clusters GIỮ 83, raw +7, kept +26 — không cải thiện cả 3, chuỗi cải thiện 1 → 0.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **22/39**, mọi pha **32/60** (xấu hơn 280 — early-rate 63,2% nhất quán). Pool: 340 file (+5); cold n=322 med 2.210 mean 3.006; rebuild n=2.050 med 4.350 mean 4.893; re-decode n=317 med 1.862; ph1 n=2.372 med 3.640. Pearson flush~load1 +0,191, flush~cpu +0,256 (n=3.472). Demux >900: **0 mới, pool GIỮ 90**. Clamp **(i)=0** (19 bước: 18 MEP-TREN-300.x(iii) + 1 KHAC ở d ph2 idx 2374 ph=299,467; replay ph≤270,6 = 20 — khác 280 replay 0; parent phán chuỗi 0-(i)). Re-decode **3/5 nhanh hơn → 231/310** (long chậm hơn +381 ms, b +141; a −601, c −744, d −1.397). PFR 0 ở 6/6 file, tổng 20.056 records (driver 17.942 + smoke 2.114).

## §10.9 Records / intervals

Records: long 4.800, a 3.226, b 3.217, c 3.312, d 3.387, smoke 2.114. ph1: 3.588/2.073/2.118/2.133/2.158/1.010. Sample interval med/max/n>100ms: long 26,0/1.695,8/540; a 26,8/1.382,7/354; b 27,3/1.276,8/336; c 26,0/1.293,6/334; d 18,9/1.402,3/351; smoke (analyze không tách riêng trong bảng này — xem extract). playOk ph1 Δ driver 1.016 (long 315, a 172, b 176, c 183, d 170), smoke 82.

## §11. Đối chiếu / nợ cũ

- (q)-280 giao P3-281 "N11b/(A)/drift/DECODE; gate-check `|| exit 1`": **ĐÃ LÀM** — (A) KHÔNG ĐẠT, chuỗi 1 → 0 (§10.1); drift xấu hơn 83/714/628; DECODE §13; mọi ghi qua gate-check `|| exit 1`.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=273 ở smoke/long/a/b/c, 274 ở d (reboot giữa cửa, ghi rõ).
- Lane đã nộp lúc P3 đóng (~03:34Z): T01, T1, T2, T5, T7 có LIMITS + .done.

## §12. Smoke (S1, att1)

Marker 02:44:34Z, JSON 02:46:36Z, exit 02:47:36Z. First decode 1.982 ms (flush 1.737/1.982) dưới loadPreClick 1,55. Records 2.114, ph1 1.010, first-sound idx 143, (A) smoke 4 RMS=0 sau tiếng đầu. Re-decode: 3.458 ms.

## §13. DECODE — đề xuất: GIỮ 302 (0 F); parent quyết FINAL

- **Cửa:** S1 [02:44:34Z, 02:46:36Z], G1 [02:46:36Z, 02:47:41Z] (65 s), D1a [02:47:41Z, 03:12:05Z] (24m24s), G2 [03:12:05Z, 03:13:05Z] (60 s, reboot/resume), D1b [03:13:05Z, 03:19:57Z] (6m52s, GO 03:19:57Z). Scan 292.046 file.
- **S1: 2 file, toàn P3** (probe smoke log + smoke JSON). **G1: 5 file, toàn P3** (smoke JSON/log biên + driver log/nohup + probe long log biên D1a).
- **D1a: 15 file = 14 P3 + T9 `early-rate281.log` mtime 03:00:14Z** (append của watcher daemon lúc đặt cờ SAMPLER281-ON — caveat daemon 0 F theo tiền lệ waiter/early-rate 280). **G2: 2 file, toàn P3** (probe d log birth 03:12:05 + resume nohup birth 03:13:05 biên D1b). **D1b: 5 file, toàn P3** (resume nohup, d JSON, conc d, driver log + probe d log mtime GO). Repo-1 đổi trong cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong cả 5 cửa — đợt DECODE sạch thứ tư liên tiếp kể từ 278 (parent xác nhận), dù reboot cắt giữa D1a.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Reboot giữa cửa:** #273→#274 lúc 03:11:46Z, cắt driver khi chờ pass d (long/a/b/c đã OK att1, JSON c xong trước reboot). Marker stale còn trên đĩa; P3 resume pass d 03:13:05Z trên #274, GO 03:19:57Z. Không pass nào bị supersede/ghi đè (d chưa ghi JSON trước reboot).
- **Tự kiểm mtime file P3 so với W1:** phân tích xong 03:30:44Z, scan xong 03:34:11Z; W1-ACTIVE không tồn tại ở bất kỳ vị trí nào trong suốt 03:19:57Z (GO) → lúc nộp (kiểm trực tiếp). Mọi output P3 có mtime ngoài mọi cửa W1 (chưa có cửa nào) và ngoài DECODE (GO 03:19:57Z). **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round281-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND281_P3_LIMITS.md`, `benchmarks/reverse281/audio-probe-281.mjs`, `apps/web/src/lib/reverseAudio281P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND281_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
