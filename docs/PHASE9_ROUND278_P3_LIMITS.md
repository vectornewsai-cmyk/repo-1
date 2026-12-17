# PHASE9_ROUND278_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / sampler v2 / DECODE. Đợt 278.**
Đợt mở 17:35:51Z = 00:35:51 +07 12/12/2026; FREEZE ~19:35:51Z; hạn cứng 20:35:51Z.
Boot mở đợt **#267** (uptime -s 17:32:23Z, boot_id `e5d35a51-1acd-4b96-956c-f88ba71f604b`, btime 1797010343; reboot sau khi đóng 277, trước khi mở 278). **Không reboot trong cửa DECODE** — boot giữ nguyên tới lúc nộp.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round278-p3/`.
Neo: aggregate đợt 277 `docs/PHASE9_ROUND277_LIMITS.md` §14.2 (k)/(n)/(q); P3-277 LIMITS. DECODE neo **302**, (A) chuỗi **1**, drift S2 277 = 72/633/543.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-278-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check `|| exit 1` thật sự; analysis output giữ trong biến, chỉ ghi khi gate sạch sau bước (không output ghi trong W1 — bài học F-275-P3-1).

## §0. Nền

- **Kit:** copy 26 script `round277-p3` → `round278-p3`, sed 277→278; sửa 3 bẫy: `flush-pool278.py` tuple thêm lại 277, `r2p278.py` thêm lại glob `round277-p3`, `final278.py` N11b base n=102 qua đợt 277 (+2: a 1,996, c 2,511; kiểm python: median 2,3875, mean 2,9312, ĐẠT 93/102 — khớp §10.3-277). **Thêm 1 sửa sed:** giá trị base 2,277 bị sed đổi thành 2,278 — đã khôi phục (quét số chứa "277" trong kit 277: chỉ 1 chỗ này). **Pool pre-check: 320 file / cold 302 / rebuild 1.914 / re-decode 297 / demux>900 = 90 — khớp pool cuối 277 từng số.**
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse278/audio-probe-278.mjs`, `apps/web/src/lib/reverseAudio278P3.test.ts` (chỉ đổi ref đợt). `node --check` OK.
- **Build:** `npm run build` exit=0, 17:39:51–17:41:40Z; bundle **MỚI `index-Bi4c_brg.js`**, md5 `0afdb30f8108ed35dc6ae6fe16d342a0`, 1.863.273 B. Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio278P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 17:44:08Z, JSON done 17:46:04Z, exit 17:47:03Z. First decode **2.390 ms** (flush 2.050, demux 180) dưới loadPreClick 0,62/1,60/1,06; records 2.522, `boot.num=267` đúng.
  **S1 = [17:44:08Z, 17:46:04Z] = [1797011048, 1797011164] — THEO MARKER.**
- **Driver:** bắt đầu 17:47:07Z trên #267 (`setsid nohup`, BOOT_NUM=267): long OK 17:52:04, a OK 17:56:54, b OK 18:04:16, c OK 18:10:38, d OK 18:15:29, **GO 18:15:29Z**, **5/5 OK att1, không reboot**.
  **G1 = [17:46:04Z, 17:47:07Z] = [1797011164, 1797011227] (63 s).**
  **D1a = [17:47:07Z, 18:15:29Z] = [1797011227, 1797012929] (28m22s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 6/12 + a 1/6 = **7/18 = 38,9% → SAMPLER278-ON 17:56:56Z** (log T9); sampler bao b/c/d (conc n=46/47/46). P3 không chạy watcher riêng.
- **Phân tích:** 18:19:34–18:27:35Z, mọi bước exit=0 attempt 1, **W1 chưa mở trong suốt phân tích**; output chỉ ghi khi gate sạch sau bước.
- **DECODE scan:** 18:28:27Z, 283.642 file; epoch tính từ ISO bằng `datetime`. Stderr có 1 file chrome-userdata của P1 biến mất giữa quét (không thuộc cửa nào).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 277 | Đợt 278 | Chuỗi |
|---|---|---|---|
| (A) | ĐẠT — 0 mẫu RMS=0 | **KHÔNG ĐẠT — c 1 mẫu idx 453** | 1 → **0** |
| Sampler v2 | CHẠY (82,4%; bao 5/5 đoạn 2) | **CHẠY** (early-rate 38,9%; 1 watcher T9; bao b/c/d) | ON 11 → **12** |
| Drift S2 (clusters/raw/kept) | 72/633/543 | **74/835/724 — xấu đi cả 3** | cải thiện GIỮ **0** |
| N11b | n 102 (median 2,388, mean 2,931, ĐẠT 93/102) | **n 104** (+2: b 2,768, c 2,397; median 2,396, mean 2,925, ĐẠT 95/104) | — |
| J live ph1 | 33/33 | **34/34, 0 trượt** | — |
| J15 | 1/1.998, biên 0,318 s lần 41 | **1/2.032, biên 0,318 s KHÔNG ĐỔI lần 42** | — |
| Clamp (i) | 0, chuỗi 11 | **0** (46 bước, 0 KHAC, replay 0) | 0-(i) 11 → **12** |
| Re-decode [270,300] | 217/290 | **220/295** (3/5 nhanh hơn) | — |
| PFR | 0 | **0** (6/6 file; 23.300 records) | — |
| Demux >900 ms (pool) | 90 | **90 GIỮ** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 11/38 / 20/55 | **16/39 / 22/57** | — |
| DECODE | 302 (2 F P1+P4) | **đề xuất GIỮ 302 (0 F; 1 caveat T9)** — parent quyết | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở khi phân tích xong 18:27:35Z; tự kiểm mtime §14) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT, chuỗi 1 → 0; 1 mẫu ở c

- **1 mẫu RMS=0 sau tiếng đầu ở pass c (idx 453, t=27.336 ms, ctxT=15,891, ph=290,533)**; long/a/b/d + smoke 0 mẫu (extract + final + analyze khớp). First-sound: long 89, a 176, b 155, c 112, d 176, smoke 151. (B) chuỗi ≥3: 0. `playFalse`/`holdBranchRestart`/`partialFail` Δ=0 mọi pass; c có holdLoopRestart Δ=1 tại idx 454 (ngay sau mẫu 0 — loop restart cứu).
- Khoảng trống mẫu lớn nhất ph1: c 960,0 ms (pass có mẫu 0), b 600,4, d 527,8, long 527,7, a 482,2, smoke 483,3 — mẫu 0 ở c đi cùng khoảng trống lớn nhất đợt, cùng họ cơ chế khoảng trống tick (276: 1.575/1.137 ms → RMS=0; 277: tối đa 1.026 ms không sinh mẫu 0). Tick drought ctxT ≥100 ms: 0 mọi pass. Parent phán verdict.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 11 → 12

Early-rate 7/18 = 38,9% (long 6/12, a 1/6), cờ 17:56:56Z bởi watcher T9 duy nhất; conc b/c/d n=46/47/46, decode có sampler n=57 (script). Tương quan flush~chromeCpu **r=+0,432 (n=32)** (277: +0,020 n=55); flush~busy −0,007, flush~steal +0,112, flush~disk-await +0,184 (n=32).

## §10.3 N11b — n 102 → 104

b TINH (loadPreClick 0,40; 2,768 ms), c TINH (0,72; 2,397 ms); a KHÔNG (2,80; 2,336), d KHÔNG (3,09; 2,358), long KHÔNG eligible (2,23; 1,979). **n=104, median 2,396, mean 2,925, ĐẠT 95/104.**

## §10.4 J live / J15

J live ph1 **34/34, 0 trượt**; biên hẹp nhất a 5,434 s, long 8,021, c 8,201, d 8,201, b 8,585 s. Max decode ph1: long 11,417, b 11,022, c 10,569, a 10,287, d 8,019 (s). **J15: 1/2.032 — cùng trượt 270-long #9, biên 0,318 s không đổi lần 42.** J15>15 s: 962 (từ 936), true-distinct 13 GIỮ; J12>12 s: 1.136, true-distinct 98 GIỮ. Vọt >2×: 187 cặp (9 mới). D12 5/2.032, D15 3/2.032, D18 1/2.032 GIỮ; K8 51/2.032 (+4).

## §10.5 Drift S2 — XẤU ĐI CẢ 3: 74/835/724 (277: 72/633/543)

Raw ph1 (FROZEN+MOVING): long 335 (329+6), a 48 (46+2), b 190 (183+7), c 111 (104+7), d 151 (148+3); smoke 16. Kept (overBar S2): long 280, a 40, b 158, c 102, d 144. Clusters: long 23, a 8, b 13, c 10, d 20. Lag filter loại 111 mẫu over-bar (277: 90). Drift med/p90/max FROZEN: long 0,256/0,539/0,961, a 0,209/0,430/0,596, b 0,290/0,540/0,895, c 0,209/0,496/0,961, d 0,230/0,528/0,721. Clusters +2, raw +202, kept +181 — xấu đi cả 3, chuỗi cải thiện GIỮ 0.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **16/39**, mọi pha **22/57**. Pool: 325 file (+5); cold n=307 med 2.258 mean 3.048; rebuild n=1.948 med 4.130 mean 4.821; re-decode n=302 med 1.898; ph1 n=2.255 med 3.535. Pearson flush~load1 +0,198, flush~cpu +0,274 (n=3.298). Demux >900: **0 mới, pool GIỮ 90**. Clamp **(i)=0, chuỗi 11→12** (46 bước, tất cả MEP-TREN-300.x(iii), replay ph≤270,6 = 0). Re-decode **3/5 nhanh hơn → 220/295** (long chậm hơn +402 ms, d +52; a −534, b −673, c −434). PFR 0 ở 6/6 file, tổng 23.300 records (driver 20.778 + smoke 2.522).

## §10.9 Records / intervals / tick drought

Records: long 5.394, a 3.902, b 3.678, c 3.825, d 3.979, smoke 2.522. ph1: 4.174/2.518/2.444/2.518/2.564/1.144. Sample interval ph1 med/max/n>100ms: long 19,6/527,7/325; a 20,9/482,2/184; b 23,3/600,4/186; c 22,3/960,0/187; d 21,1/527,8/168; smoke 16,1/483,3/84. Tick drought ctxT ≥100 ms: 0 mọi pass. Median RMS sounding ~0,316 mọi pass. playOk ph1 Δ driver 1.044 (long 307, a 173, b 192, c 190, d 182), smoke 78.

## §11. Đối chiếu / nợ cũ

- (q)-277 giao P3-278 "N11b/(A)/drift/DECODE": **ĐÃ LÀM** — (A) KHÔNG ĐẠT 1 mẫu ở c, chuỗi đề xuất 1→0 (§10.1); drift xấu đi cả 3 74/835/724; DECODE §13.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=267 mọi pass.
- Lane đã nộp lúc P3 đóng (~18:29Z): T01, T1, T2, T5, T7 có LIMITS+.done.

## §12. Smoke (S1, att1)

Marker 17:44:08Z, JSON 17:46:04Z, exit 17:47:03Z. First decode 2.390 ms (flush 2.050/2.390) dưới loadPreClick 0,62. Records 2.522, ph1 1.144, first-sound idx 151, (A) smoke 0 RMS=0 sau tiếng đầu. Re-decode: 2.587 ms.

## §13. DECODE — đề xuất: GIỮ 302 (0 F); parent quyết FINAL

- **Cửa:** S1 [17:44:08Z, 17:46:04Z], G1 [17:46:04Z, 17:47:07Z] (63 s), D1a [17:47:07Z, 18:15:29Z] (28m22s, GO 18:15:29Z). Scan 283.642 file.
- **S1: 2 file, toàn P3** (smoke log + JSON, biên). **G1: 5 file, toàn P3.**
- **D1a: 17 file = 16 P3 + T9 `early-rate278.log` mtime 17:56:56** (append của watcher daemon lúc đặt cờ SAMPLER278-ON — caveat daemon 0 F theo tiền lệ waiter/early-rate 277). Repo-1 đổi trong cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong cả 3 cửa — đợt DECODE sạch đầu tiên kể từ khi chuỗi F bắt đầu lại ở 273 (parent xác nhận).

## §14. Kit / batch / incidents / tự kiểm mtime

- **Không reboot, không sự cố driver:** 5/5 att1 trên #267, GO 18:15:29Z.
- **Tự kiểm mtime file P3 so với W1:** phân tích xong 18:27:35Z, scan xong 18:28:59Z; W1-ACTIVE không tồn tại ở bất kỳ vị trí nào trong suốt 18:15:29Z (GO) → lúc nộp (kiểm trực tiếp). Mọi output P3 có mtime ngoài mọi cửa W1 (chưa có cửa nào) và ngoài DECODE (GO 18:15:29Z). **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round278-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND278_P3_LIMITS.md`, `benchmarks/reverse278/audio-probe-278.mjs`, `apps/web/src/lib/reverseAudio278P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND278_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
