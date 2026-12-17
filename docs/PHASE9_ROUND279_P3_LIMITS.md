# PHASE9_ROUND279_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / sampler v2 / DECODE. Đợt 279.**
Đợt mở 20:35:51Z 11/12/2026 (03:35:51 +07 12/12); FREEZE ~22:35:51Z; hạn cứng 23:35:51Z.
Boot mở đợt **#269** (uptime -s 20:31:53Z, boot_id `1fec3d06-4dcc-441b-87ed-747bb9e39aec`, btime 1797021113; reboot sau khi đóng 278, trước khi mở 279). **Không reboot trong cửa DECODE** — boot giữ nguyên tới lúc nộp, `boot.num=269` mọi pass.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round279-p3/`.
Neo: aggregate đợt 278 `docs/PHASE9_ROUND278_LIMITS.md` §14.2 (k)/(n)/(q); P3-278 LIMITS. DECODE neo **302**, (A) chuỗi **0**, drift S2 278 = 74/835/724.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-279-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check `|| exit 1` thật sự; analysis output giữ trong biến, chỉ ghi khi gate sạch sau bước (không output ghi trong W1 — bài học F-275-P3-1).

## §0. Nền

- **Kit:** copy 26 script `round278-p3` → `round279-p3`, sed 278→279; sửa 3 bẫy: `flush-pool279.py` tuple thêm lại 278, `r2p279.py` thêm lại glob `round278-p3`, `final279.py` N11b base n=104 qua đợt 278 (+2: b 2,768, c 2,397; kiểm python: median 2,396, mean 2,925, ĐẠT 95/104 — khớp §10.3-278). **Thêm 1 sửa sed:** giá trị base 2,278 bị sed đổi thành 2,279 — đã khôi phục. **Pool pre-check: 325 file / cold 307 / rebuild 1.948 / re-decode 302 / demux>900 = 90 — khớp pool cuối 278 từng số.**
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse279/audio-probe-279.mjs`, `apps/web/src/lib/reverseAudio279P3.test.ts` (chỉ đổi ref đợt). `node --check` OK.
- **Build:** `npm run build` exit=0, 20:40:42–20:42:00Z; bundle **MỚI `index-CALLX-R9.js`**, md5 `036751f14ba9ece8dc9a7db633b68522`, 1.863.044 B. Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio279P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 20:44:26Z, JSON done 20:46:25Z, exit 20:47:25Z. First decode **2.025 ms** (flush 1.624, demux 305) dưới loadPreClick 1,75/2,79/1,62; records 2.266, `boot.num=269` đúng.
  **S1 = [20:44:26Z, 20:46:25Z] = [1797021866, 1797021985] — THEO MARKER.**
- **Driver:** bắt đầu 20:47:31Z trên #269 (`setsid nohup`, BOOT_NUM=269): long OK 20:52:32, a OK 21:01:25, b OK 21:07:34, c OK 21:14:42, d OK 21:20:02, **GO 21:20:02Z**, **5/5 OK att1, không reboot**.
  **G1 = [20:46:25Z, 20:47:31Z] = [1797021985, 1797022051] (66 s).**
  **D1a = [20:47:31Z, 21:20:02Z] = [1797022051, 1797024002] (32m31s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 5/11 + a 3/7 = **8/18 = 44,4% → SAMPLER279-ON 21:01:26Z** (log T9); sampler bao b/c/d (conc n=47/47/46). P3 không chạy watcher riêng.
- **Phân tích:** 21:20:38–21:29:46Z, mọi bước exit=0 attempt 1, **W1 chưa mở trong suốt phân tích**; output chỉ ghi khi gate sạch sau bước.
- **DECODE scan:** 21:29:53–21:31:58Z, 286.528 file; epoch tính từ ISO bằng `datetime`. Stderr có 1 file chrome-userdata của P1 biến mất giữa quét (không thuộc cửa nào).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 278 | Đợt 279 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — c 1 mẫu | **KHÔNG ĐẠT — b 3 mẫu idx 200, 413, 414** | GIỮ **0** |
| Sampler v2 | CHẠY (early-rate 38,9%; bao b/c/d) | **CHẠY** (early-rate 44,4%; 1 watcher T9; bao b/c/d) | ON 12 → **13** |
| Drift S2 (clusters/raw/kept) | 74/835/724 | **85/799/695 — clusters xấu +11, raw/kept tốt −36/−29** | cải thiện GIỮ **0** |
| N11b | n 104 (median 2,396, mean 2,925, ĐẠT 95/104) | **n 106** (+2: b 2,497, c 2,467; median 2,413, mean 2,916, ĐẠT 97/106) | — |
| J live ph1 | 34/34 | **33/33, 0 trượt** | — |
| J15 | 1/2.032, biên 0,318 s lần 42 | **1/2.065, biên 0,318 s KHÔNG ĐỔI lần 43** | — |
| Clamp (i) | 0, chuỗi 12 | **0** (37 bước, 0 KHAC, replay 0) | 0-(i) 12 → **13** |
| Re-decode [270,300] | 220/295 | **224/300** (4/5 nhanh hơn) | — |
| PFR | 0 | **0** (6/6 file; 23.402 records) | — |
| Demux >900 ms (pool) | 90 | **90 GIỮ** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 16/39 / 22/57 | **13/38 / 15/56** | — |
| DECODE | GIỮ 302 (0 F; 2 caveat) | **đề xuất GIỮ 302 (0 F; 2 caveat P1+T9)** — parent quyết | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở khi phân tích xong 21:29:46Z; tự kiểm mtime §14) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT, chuỗi GIỮ 0; 3 mẫu ở b

- **3 mẫu RMS=0 sau tiếng đầu ở pass b (idx 200 t=18.516 ms ctxT=9,802 ph=298,133; idx 413 t=28.408 ctxT=18,312 ph=290,533; idx 414 t=28.450 ctxT=18,361 ph=290,533)**; long/a/c/d + smoke 0 mẫu (extract + final + analyze khớp). First-sound: long 173, a 183, b 167, c 176, d 92, smoke 110. (B) chuỗi ≥3: 0 (413+414 là chuỗi 2). `playFalse`/`holdBranchRestart`/`partialFail` Δ=0 mọi pass.
- Khoảng trống mẫu lớn nhất ph1: b **1.893,7 ms** (pass có 3 mẫu 0 — lớn nhất đợt, cùng họ cơ chế khoảng trống tick: 276 1.575/1.137 ms → RMS=0; 278 c 960,0 ms → 1 mẫu), a 678,3, smoke 678,0, c 619,0, long 616,6, d 505,0. Parent phán verdict.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 12 → 13

Early-rate 8/18 = 44,4% (long 5/11, a 3/7), cờ 21:01:26Z bởi watcher T9 duy nhất; conc b/c/d n=47/47/46, decode có sampler n=56 (script). Tương quan flush~chromeCpu **r=+0,436 (n=30)** (278: +0,432 n=32); flush~busy +0,154, flush~steal +0,029, flush~disk-await +0,298 (n=30).

## §10.3 N11b — n 104 → 106

b TINH (loadPreClick 0,64; 2,497 ms), c TINH (0,49; 2,467 ms); a KHÔNG (1,63; 2,557), d KHÔNG (1,68; 1,916), long eligible tham chiếu (1,09; 4,162 — không tính vào n chính). **n=106, median 2,413, mean 2,916, ĐẠT 97/106.** Tham chiếu cộng long: n=107, median 2,430, mean 2,928, ĐẠT 98/107.

## §10.4 J live / J15

J live ph1 **33/33, 0 trượt**; biên hẹp nhất long 6,885 s. Max decode ph1: long 11,232, b 11,028, c 8,798, a 8,113, d 6,387 (s). **J15: 1/2.065 — cùng trượt 270-long #9, biên 0,318 s không đổi lần 43.** J15>15 s: 986 (từ 962), true-distinct 13 GIỮ; J12>12 s: 1.162, true-distinct 98 GIỮ. Vọt >2×: 195 cặp (8 mới). D12 5/2.065, D15 3/2.065, D18 1/2.065 GIỮ; K8 55/2.065 (+4).

## §10.5 Drift S2 — HỖN HỢP: 85/799/695 (278: 74/835/724)

Raw ph1 (FROZEN+MOVING): long 161 (156+5), a 114 (110+4), b 79 (76+3), c 196 (188+8), d 249 (245+4); smoke 40. Kept (overBar S2): long 128, a 111, b 66, c 148, d 242. Clusters: long 18, a 16, b 10, c 17, d 24. Lag filter loại 104 mẫu over-bar (278: 111). Drift med/p90/max FROZEN: long 0,215/0,463/0,621, a 0,204/0,496/0,683, b 0,242/0,463/0,640, c 0,282/0,530/0,747, d 0,301/0,574/0,961. Clusters +11 (xấu), raw −36, kept −29 (tốt) — không cải thiện cả 3, chuỗi cải thiện GIỮ 0.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **13/38**, mọi pha **15/56**. Pool: 330 file (+5); cold n=312 med 2.224 mean 3.034; rebuild n=1.981 med 4.195 mean 4.838; re-decode n=307 med 1.887; ph1 n=2.293 med 3.597. Pearson flush~load1 +0,199, flush~cpu +0,269 (n=3.354). Demux >900: **0 mới, pool GIỮ 90**. Clamp **(i)=0, chuỗi 12→13** (37 bước, tất cả MEP-TREN-300.x(iii), 0 KHAC, replay ph≤270,6 = 0). Re-decode **4/5 nhanh hơn → 224/300** (b chậm hơn +121 ms; long −1.884, a −450, c −292, d −323). PFR 0 ở 6/6 file, tổng 23.402 records (driver 21.136 + smoke 2.266).

## §10.9 Records / intervals

Records: long 5.438, a 3.886, b 3.999, c 3.947, d 3.866, smoke 2.266. ph1: 4.074/2.500/2.607/2.596/2.478/1.076. Sample interval ph1 med/max/n>100ms: long 22,9/616,6/326; a 24,4/678,3/144; b 22,0/1.893,7/129; c 22,4/619,0/155; d 27,0/505,0/140; smoke 19,6/678,0/102. playOk ph1 Δ driver 1.036 (long 301, a 181, b 183, c 182, d 189), smoke 80.

## §11. Đối chiếu / nợ cũ

- (q)-278 giao P3-279 "N11b/(A)/drift/DECODE": **ĐÃ LÀM** — (A) KHÔNG ĐẠT 3 mẫu ở b, chuỗi GIỮ 0 (§10.1); drift hỗn hợp 85/799/695; DECODE §13.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=269 mọi pass.
- Lane đã nộp lúc P3 đóng (~21:32Z): T01, T1, T2, T5, T7 có LIMITS+.done.

## §12. Smoke (S1, att1)

Marker 20:44:26Z, JSON 20:46:25Z, exit 20:47:25Z. First decode 2.025 ms (flush 1.624/2.025) dưới loadPreClick 1,75. Records 2.266, ph1 1.076, first-sound idx 110, (A) smoke 0 RMS=0 sau tiếng đầu. Re-decode: 3.523 ms.

## §13. DECODE — đề xuất: GIỮ 302 (0 F); parent quyết FINAL

- **Cửa:** S1 [20:44:26Z, 20:46:25Z], G1 [20:46:25Z, 20:47:31Z] (66 s), D1a [20:47:31Z, 21:20:02Z] (32m31s, GO 21:20:02Z). Scan 286.528 file.
- **S1: 3 file = 2 P3 + P1 `probe-runT-rep1-seek-stdout.log`** (birth/mtime 20:44:28–20:44:46Z; nội dung chỉ 20 dòng FLAG-HIEN ghi marker DECODE đang hiện, dừng ngay — caveat MARKER-HOLD/waiter 0 F theo tiền lệ T56 (n)-278 + (n)-277). **G1: 5 file, toàn P3.**
- **D1a: 17 file = 16 P3 + T9 `early-rate279.log` mtime 21:01:26Z** (append của watcher daemon lúc đặt cờ SAMPLER279-ON — caveat daemon 0 F theo tiền lệ waiter/early-rate 278). Repo-1 đổi trong cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong cả 3 cửa — đợt DECODE sạch thứ hai liên tiếp kể từ 278 (parent xác nhận).

## §14. Kit / batch / incidents / tự kiểm mtime

- **Không reboot, không sự cố driver:** 5/5 att1 trên #269, GO 21:20:02Z.
- **Tự kiểm mtime file P3 so với W1:** phân tích xong 21:29:46Z, scan xong 21:31:58Z; W1-ACTIVE không tồn tại ở bất kỳ vị trí nào trong suốt 21:20:02Z (GO) → lúc nộp (kiểm trực tiếp). Mọi output P3 có mtime ngoài mọi cửa W1 (chưa có cửa nào) và ngoài DECODE (GO 21:20:02Z). **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round279-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND279_P3_LIMITS.md`, `benchmarks/reverse279/audio-probe-279.mjs`, `apps/web/src/lib/reverseAudio279P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND279_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
