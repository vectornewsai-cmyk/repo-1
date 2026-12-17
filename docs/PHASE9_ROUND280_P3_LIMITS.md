# PHASE9_ROUND280_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / sampler v2 / DECODE. Đợt 280.**
Đợt mở 23:35:51Z 11/12/2026 (06:35:51 +07 12/12); FREEZE ~01:35:51Z 12/12; hạn cứng 02:35:51Z.
Boot mở đợt **#271** (uptime -s 23:35:05Z 11/12, boot_id `5621a351-a246-4e1f-8f0a-1a7bbb9f6239`, btime 1797032105; reboot #90 ngay trước khi đợt mở, #270→#271). **Không reboot trong cửa DECODE** — boot giữ nguyên tới lúc nộp, `boot.num=271` mọi pass.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round280-p3/`.
Neo: aggregate đợt 279 `docs/PHASE9_ROUND279_LIMITS.md` §14.2 (k)/(n)/(q); P3-279 LIMITS. DECODE neo **302**, (A) chuỗi **0**, drift S2 279 = 85/799/695.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-280-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check `|| exit 1` thật sự; analysis output giữ trong biến, chỉ ghi khi gate sạch sau bước (không output ghi trong W1 — bài học F-275-P3-1).

## §0. Nền

- **Kit:** copy 25 script `round279-p3` → `round280-p3` (+ `mp4AudioDemux.ts` bổ sung sau khi AB-NOFIX lần 1 thiếu module — exit 1, chạy lại PASS), sed 279→280; sửa 3 bẫy: `flush-pool280.py` tuple thêm lại 279, `r2p280.py` thêm lại glob `round279-p3`, `final280.py` N11b base n=106 qua đợt 279 (+2: b 2,497, c 2,467; kiểm python: median 2,413, mean 2,916, ĐẠT 97/106 — khớp §10.3-279; giá trị base 2,278 nguyên vẹn). **Pool pre-check: 330 file / cold 312 / rebuild 1.981 / re-decode 307 / demux>900 = 90 — khớp pool cuối 279 từng số.**
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse280/audio-probe-280.mjs`, `apps/web/src/lib/reverseAudio280P3.test.ts` (chỉ đổi ref đợt). `node --check` OK.
- **Build:** `npm run build` exit=0, 23:38:00–23:39:45Z; bundle **MỚI `index-DtJ4oPfW.js`**, md5 `9f3ebdd67c10a3b3dff20269aeecd1ca`, 1.863.147 B. Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio280P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 23:44:14Z, JSON done 23:46:07Z, exit 23:47:07Z. First decode **2.489 ms** (flush 2.033, demux 214) dưới loadPreClick 1,82/3,10/2,03; records 2.465, `boot.num=271` đúng.
  **S1 = [23:44:14Z, 23:46:07Z] = [1797032654, 1797032767] — THEO MARKER.**
- **Driver:** bắt đầu 23:47:14Z trên #271 (`setsid nohup`, BOOT_NUM=271): long OK 23:52:10, a OK 23:58:49, b OK 00:03:40, c OK 00:09:18, d OK 00:15:40, **GO 00:15:40Z**, **5/5 OK att1, không reboot**.
  **G1 = [23:46:07Z, 23:47:14Z] = [1797032767, 1797032834] (67 s).**
  **D1a = [23:47:14Z, 00:15:40Z] = [1797032834, 1797034540] (28m26s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 6/12 + a 2/7 = **8/19 = 42,1% → SAMPLER280-ON 23:59:05Z** (log T9 `round280-t9/early-rate280.log`); sampler bao b/c/d (conc n=46/47/46). P3 không chạy watcher riêng.
- **Phân tích:** 00:16:09–00:25:23Z, mọi bước exit=0 attempt 1, **W1 chưa mở trong suốt phân tích**; output chỉ ghi khi gate sạch sau bước.
- **DECODE scan:** 00:26:24–00:28:44Z, 288.865 file; epoch tính từ ISO bằng `datetime`. Stderr có 1 file `vite.l10.config.mjs` biến mất giữa quét (không thuộc cửa nào).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 279 | Đợt 280 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — b 3 mẫu | **ĐẠT — 0 mẫu mọi pass + smoke** | 0 → **1** |
| Sampler v2 | CHẠY (early-rate 44,4%; bao b/c/d) | **CHẠY** (early-rate 42,1%; 1 watcher T9; bao b/c/d) | ON 13 → **14** |
| Drift S2 (clusters/raw/kept) | 85/799/695 | **83/707/602 — cả 3 tốt −2/−92/−93** | cải thiện 0 → **1** |
| N11b | n 106 (median 2,413, mean 2,916, ĐẠT 97/106) | **n 107** (+1: b 2,488; median 2,430, mean 2,912, ĐẠT 98/107) | — |
| J live ph1 | 33/33 | **35/35, 0 trượt** | — |
| J15 | 1/2.065, biên 0,318 s lần 43 | **1/2.100, biên 0,318 s KHÔNG ĐỔI lần 44** | — |
| Clamp (i) | 0, chuỗi 13 | **0** (34 bước, 0 KHAC, replay 0) | 0-(i) 13 → **14** |
| Re-decode [270,300] | 224/300 | **228/305** (4/5 nhanh hơn) | — |
| PFR | 0 | **0** (6/6 file; 23.591 records) | — |
| Demux >900 ms (pool) | 90 | **90 GIỮ** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 13/38 / 15/56 | **18/40 / 25/58** | — |
| DECODE | GIỮ 302 (0 F; caveat P1+T9+T56) | **đề xuất GIỮ 302 (0 F; 2 caveat P1+T9)** — parent quyết | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở khi phân tích xong 00:25:23Z; tự kiểm mtime §14) | parent/T4 phán |

## §10.1 (A) — ĐẠT, chuỗi 0 → 1; 0 mẫu mọi pass

- **0 mẫu RMS=0 sau tiếng đầu ở cả long/a/b/c/d + smoke** (extract + final + analyze khớp). First-sound: long 135, a 164, b 132, c 138, d 168, smoke 141. (B) chuỗi ≥3: 0. `holdBranchRestart`/`partialFail` Δ=0 mọi pass; **`playFalse` Δ=3 ở c pha 2** (idx 265–267, ph≈300,47→300,23, ngay đầu pha 2 — pf280; ph1 Δ=0 mọi pass), còn lại Δ=0.
- Khoảng trống mẫu lớn nhất: a **739,3 ms**, long 605,7, d 534,2, c 522,4, b 469,2, smoke 442,4 — đều dưới ngưỡng từng sinh RMS=0 (279 b 1.893,7 ms → 3 mẫu). Parent phán verdict.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 13 → 14

Early-rate 8/19 = 42,1% (long 6/12, a 2/7), cờ 23:59:05Z bởi watcher T9 duy nhất; conc b/c/d n=46/47/46, decode có sampler n=58 (script). Tương quan flush~chromeCpu **r=+0,471 (n=32)** (279: +0,436 n=30); flush~busy +0,057, flush~steal −0,360, flush~disk-await −0,021 (n=32).

## §10.3 N11b — n 106 → 107

b TINH (loadPreClick 0,64; 2,488 ms); a KHÔNG (1,35; 2,483), c KHÔNG (1,57; 2,453), d KHÔNG (2,28; 3,282), long không eligible (3,50; 1,848 — không tính vào n chính). **n=107, median 2,430, mean 2,912, ĐẠT 98/107.**

## §10.4 J live / J15

J live ph1 **35/35, 0 trượt**; biên hẹp nhất a 6,287 s. Max decode ph1: long 11,293, a 11,257, c 10,420, b 8,599, d 8,394 (s). **J15: 1/2.100 — cùng trượt 270-long #9, biên 0,318 s không đổi lần 44.** J15>15 s: 1.010 (từ 986), true-distinct 13 GIỮ; J12>12 s: 1.187, true-distinct 98 GIỮ. Vọt >2×: 206 cặp (11 mới). D12 5/2.100, D15 3/2.100, D18 1/2.100 GIỮ; K8 59/2.100 (+4).

## §10.5 Drift S2 — CẢ 3 TỐT: 83/707/602 (279: 85/799/695)

Raw ph1 (FROZEN+MOVING): long 136 (130+6), a 109 (105+4), b 169 (168+1), c 106 (103+3), d 187 (184+3); smoke 93. Kept (overBar S2): long 112, a 106, b 118, c 104, d 162. Clusters: long 20, a 19, b 13, c 12, d 19. Lag filter loại 105 mẫu over-bar (279: 104). Drift med/p90/max FROZEN: long 0,223/0,463/0,761, a 0,256/0,463/0,632, b 0,187/0,513/0,761, c 0,256/0,496/0,895, d 0,256/0,530/0,688. Clusters −2, raw −92, kept −93 — cải thiện cả 3, chuỗi cải thiện 0 → 1.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **18/40**, mọi pha **25/58** (xấu hơn 279 — early-rate 42,1% nhất quán). Pool: 335 file (+5); cold n=317 med 2.203 mean 3.021; rebuild n=2.016 med 4.224 mean 4.853; re-decode n=312 med 1.877; ph1 n=2.333 med 3.617. Pearson flush~load1 +0,197, flush~cpu +0,264 (n=3.412). Demux >900: **0 mới, pool GIỮ 90**. Clamp **(i)=0, chuỗi 13→14** (34 bước, tất cả MEP-TREN-300.x(iii), 0 KHAC, replay ph≤270,6 = 0). Re-decode **4/5 nhanh hơn → 228/305** (long chậm hơn +327 ms; a −882, b −88, c −324, d −1.536). PFR 0 ở 6/6 file, tổng 23.591 records (driver 21.126 + smoke 2.465).

## §10.9 Records / intervals

Records: long 5.694, a 3.880, b 3.976, c 3.839, d 3.737, smoke 2.465. ph1: 4.349/2.542/2.561/2.489/2.412/1.135. Sample interval med/max/n>100ms: long 22,5/605,7/214; a 21,8/739,3/162; b 21,1/469,2/151; c 22,4/522,4/177; d 25,3/534,2/172; smoke 19,3/442,4/68. playOk ph1 Δ driver 1.014 (long 299, a 176, b 177, c 181, d 181), smoke 73.

## §11. Đối chiếu / nợ cũ

- (q)-279 giao P3-280 "N11b/(A) (chuỗi GIỮ 0)/drift/DECODE": **ĐÃ LÀM** — (A) ĐẠT 0 mẫu, chuỗi 0 → 1 (§10.1); drift cả 3 tốt 83/707/602; DECODE §13.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=271 mọi pass.
- Lane đã nộp lúc P3 đóng (~00:29Z): T01, T1, T2, T5, T7 có LIMITS (T01/T1/T2/T5/T7 .done có mặt).

## §12. Smoke (S1, att1)

Marker 23:44:14Z, JSON 23:46:07Z, exit 23:47:07Z. First decode 2.489 ms (flush 2.033/2.489) dưới loadPreClick 1,82. Records 2.465, ph1 1.135, first-sound idx 141, (A) smoke 0 RMS=0 sau tiếng đầu. Re-decode: 2.346 ms.

## §13. DECODE — đề xuất: GIỮ 302 (0 F); parent quyết FINAL

- **Cửa:** S1 [23:44:14Z, 23:46:07Z], G1 [23:46:07Z, 23:47:14Z] (67 s), D1a [23:47:14Z, 00:15:40Z] (28m26s, GO 00:15:40Z). Scan 288.865 file.
- **S1: 3 file = 2 P3 + P1 `probe-runU-rep1-main-stdout.log`** (birth/mtime 23:44:15–23:44:17Z; nội dung chỉ 4 dòng FLAG-HIEN ghi marker DECODE đang hiện, dừng ngay — caveat MARKER-HOLD/waiter 0 F theo tiền lệ (n)-279/278/277). **G1: 6 file = 5 P3 + T4 `postboot-t4-280-gate0wait-i1-13.log`** (birth/mtime 23:47:09–23:47:10Z — ghi trong khe G1 sau khi marker smoke gỡ 23:47:07Z, trước khi marker driver đặt 23:47:14Z; ngoài cả S1 lẫn D1a; nội dung postboot check — parent phán, P3 không tính F).
- **D1a: 17 file = 15 P3 + T9 `SAMPLER280-ON` (birth 23:59:05Z, trong thư mục P3) + T9 `early-rate280.log` mtime 23:59:05Z** (append của watcher daemon lúc đặt cờ — caveat daemon 0 F theo tiền lệ waiter/early-rate 279). Repo-1 đổi trong cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong cả 3 cửa — đợt DECODE sạch thứ ba liên tiếp kể từ 278 (parent xác nhận).

## §14. Kit / batch / incidents / tự kiểm mtime

- **Không reboot, không sự cố driver:** 5/5 att1 trên #271, GO 00:15:40Z. AB-NOFIX lần 1 exit 1 do thiếu `mp4AudioDemux.ts` trong kit copy — bổ sung, chạy lại PASS (trước S1, ngoài cửa).
- **Tự kiểm mtime file P3 so với W1:** phân tích xong 00:25:23Z, scan xong 00:28:44Z; W1-ACTIVE không tồn tại ở bất kỳ vị trí nào trong suốt 00:15:40Z (GO) → lúc nộp (kiểm trực tiếp). Mọi output P3 có mtime ngoài mọi cửa W1 (chưa có cửa nào) và ngoài DECODE (GO 00:15:40Z). **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round280-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND280_P3_LIMITS.md`, `benchmarks/reverse280/audio-probe-280.mjs`, `apps/web/src/lib/reverseAudio280P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND280_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
