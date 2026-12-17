# PHASE9_ROUND286_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / sampler v2 / DECODE. Đợt 286.**
Đợt mở 17:35:51Z 12/12/2026 (00:35:51 +07 13/12); FREEZE 19:35Z; hạn cứng 20:35Z.
Boot mở đợt khả năng **#282** (uptime -s 17:33:51Z, boot_id `192c7eb0-a3a7-4c87-9c7a-da60deec0860`, btime 1797096831; khả năng reboot #101, #281→#282, 2 phút trước khi đợt mở). **KHÔNG reboot giữa cửa DECODE** — boot giữ nguyên tới lúc nộp (kiểm trực tiếp sau GO + lúc phân tích).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round286-p3/`.
Neo: aggregate đợt 285 `docs/PHASE9_ROUND285_LIMITS.md` §9+§14.2 (k)/(n)/(q); P3-285 LIMITS. DECODE neo **303**, (A) chuỗi **0**, drift S2 285 = 82/626/479.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-286-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check `|| exit 1` thật sự cùng lệnh; analysis output giữ trong biến, chỉ ghi khi gate sạch sau bước (không output ghi trong W1 — bài học F-275-P3-1).

## §0. Nền

- **Kit:** copy 26 script `round285-p3` → `round286-p3`, sed đích danh 285→286 (không sed mù: giữ `width:1285`, `<285 s`, `~285 ms`, `1,285`); sửa 3 bẫy: `flush-pool286.py` tuple thêm lại 285+286, `r2p286.py` thêm lại glob `round285-p3`, `final286.py` N11b base n=113 qua đợt 285 (+2 điểm b 2,222, c 2,283; median 2,402, mean 2,886, ĐẠT 104/113 — kiểm lại bằng script khớp từng số). **Pool pre-check: 360 file / cold 342 / rebuild 2.190 / re-decode 337 / demux>900 = 90 — khớp pool cuối 285 từng số.**
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse286/audio-probe-286.mjs`, `apps/web/src/lib/reverseAudio286P3.test.ts` (chỉ đổi ref đợt). `node --check` + py_compile + bash -n OK.
- **Build:** att1 17:42:34–17:43:46Z **exit=0**, bundle **MỚI `index-CipW6z0L.js`**, md5 `b1be99bd4198d568d7a02254d64d7ba7`, 1.863.611 B (khác bundle 81gEgalN của 285 do thay đổi lane khác trong đợt). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio286P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 17:43:49Z, JSON done 17:45:52Z, exit 17:46:52Z. First decode **2.404 ms** (flush 1.886, demux 306) dưới loadPreClick 0,63/2,40/1,60; records 2.055, `boot.num=282` đúng.
  **S1 = [17:43:49Z, 17:45:52Z] = [1797097429, 1797097552] — THEO MARKER.**
- **Driver:** bắt đầu 17:46:55Z trên #282 (`setsid nohup`, BOOT_NUM=282): long OK att1 17:52:10, a OK att1 17:57:42, b OK att1 18:05:01, c OK att1 18:12:26, d OK att1 18:18:44, **GO 18:18:44Z**, **5/5 OK att1**, không reboot, không supersede/ghi đè.
  **G1 = [17:45:52Z, 17:46:55Z] = [1797097552, 1797097615] (63 s).**
  **D1 = [17:46:55Z, 18:18:44Z] = [1797097615, 1797099524] (31m49s, GO 18:18:44Z).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 7/13 + a 6/7 = **13/20 = 65,0% → SAMPLER286-ON 17:57:45Z** (log T9 `round286-t9/early-rate286.log`); sampler bao b/c/d (conc n=49/50/49). P3 không chạy watcher riêng.
- **Phân tích:** 18:20:04–18:30:03Z, mọi bước exit=0 attempt 1, **W1 chưa mở trong suốt phân tích**; output chỉ ghi khi gate sạch sau bước.
- **DECODE scan:** 18:30:26–18:33:56Z, 306.907 file; stderr có 1 dòng stat không thấy file scratch P1 `headed-parity-main/chrome-userdata/BrowserMetrics/BrowserMetrics-6B1D92DD-B404.pma` (file biến mất giữa scan); epoch tính từ ISO bằng `datetime`.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 285 | Đợt 286 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 7, a 6, b 7, c 5, d 7, smoke 2) | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 7, b 4, c 11, d 7, smoke 3)** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 42,1%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 65,0%; 1 watcher T9; bao b/c/d) | ON 19 → **20** |
| Drift S2 (clusters/raw/kept) | 82/626/479 | **60/596/463 — tốt hơn cả 3** | cải thiện 0 → **1** |
| N11b | n 113 (median 2,402, mean 2,886, ĐẠT 104/113) | **n 116** (+3: b 2,567, c 3,613, d 2,815; median 2,449, mean 2,888, ĐẠT 107/116) | — |
| J live ph1 | 34/34 | **38/38, 0 trượt** | — |
| J15 | 1/2.274, biên 0,318 s lần 49 | **1/2.312, biên 0,318 s KHÔNG ĐỔI lần 50** | — |
| Clamp (i) | 0, chuỗi 18 → 19 | **(i)=0** (29 bước, 28 MEP-TREN-300.x(iii) + 1 KHAC ph2, replay 22) | 19 → **20** |
| Re-decode [270,300] | 250/330 | **255/335** (5/5 nhanh hơn) | — |
| PFR | 0 | **0** (6/6 file; 20.198 records) | — |
| Demux >900 ms (pool) | 90 | **90 GIỮ** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 18/39 / 28/58 | **29/43 / 39/60** | — |
| DECODE | GIỮ 303 (0 F; caveat P1 + daemon T9 + T4 ở G1) | **đề xuất GIỮ 303 (0 F; caveat P1 gate-wait ở S1 + daemon T9 ở D1)** — parent quyết | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở khi phân tích + scan xong 18:33:56Z; tự kiểm mtime §14) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ sáu liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass

- **RMS=0 sau tiếng đầu: long 12, a 7, b 4, c 11, d 7, smoke 3** (extract + final + analyze khớp). First-sound idx: long 104, a 149, b 142, c 148, d 161, smoke 132. (B) chuỗi ≥3: **c có 1 chuỗi 3 mẫu 616–618** (ph 280,433, ctxT 34,281–34,331); còn lại 0 (cặp 2 mẫu: long 2657–2658, a 678–679, c 883–884 + 1984–1985). `playFalse` Δ=0 mọi pass cả 2 pha; `holdBranchRestart`/`partialFail` Δ=0 mọi pass, cả 2 pha (pf286/extract286).
- Mẫu RMS=0 vẫn nằm gần các mốc cửa sổ (ph ≈ 290,3–290,6/288,3/280,4–280,5/270,0–270,5/260,0–260,5/249,9–250,4/240,1–240,5/230,0–230,4/219,9/210,3/200,3/190,3/180,2) — cùng hình học biên cửa sổ như 281–285. Khoảng mẫu median 18,2–27,2 ms ở long/a/b/c/d, smoke 20,7; max 1.344–2.613 ms (smoke 1.189); n>100 ms 341–517/pass; flush ≥6 s ph1 29/43 (early-rate 65,0%); loadPreClick long 3,46, a 1,97, b 1,07, c 0,52, d 0,30, smoke 0,63. **Bundle đã đổi** (CipW6z0L, md5 `b1be99bd…`, build att1) so với 81gEgalN của 285; drift tốt hơn cả 3 cùng đợt (§10.5) nhưng (A) nặng hơn (tổng driver 41 mẫu vs 32 ở 285), suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — không tự kết luận hồi quy code hay nền tải.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 19 → 20

Early-rate 13/20 = 65,0% (long 7/13, a 6/7), cờ 17:57:45Z bởi watcher T9 duy nhất; conc b/c/d n=49/50/49, decode có sampler n=33 (script). Tương quan flush~chromeCpu **r=+0,583 (n=33)** (285: +0,332 n=32); flush~busy −0,041, flush~iowait −0,167, flush~steal +0,101, flush~disk-await +0,347 (n=33).

## §10.3 N11b — n 113 → 116

a KHÔNG (loadPreClick 1,97; 1,851 ms), b **TÍNH** (1,07; 2,567), c **TÍNH** (0,52; 3,613), d **TÍNH** (0,30; 2,815); long không eligible (3,46; 2,279 — không tính vào n chính). **n=116, median 2,449, mean 2,888, ĐẠT 107/116.**

## §10.4 J live / J15

J live ph1 **38/38, 0 trượt**; biên hẹp nhất b 7,887 s. Max decode ph1: long 12,664, a 12,506, b 12,471, c 12,535, d 11,295 (s). **J15: 1/2.312 — cùng trượt 270-long #9, biên 0,318 s không đổi lần 50.** J15>15 s: 1.173 (từ 1.142), true-distinct 13 GIỮ; J12>12 s: 1.354, phân-biệt-thật 140 (script). Vọt >2×: 252 cặp (6 mới). D12 5/2.312, D15 3/2.312, D18 1/2.312 GIỮ; K8 75/2.312 (+3: a/b/long).

## §10.5 Drift S2 — TỐT HƠN CẢ 3: 60/596/463 (285: 82/626/479)

Raw ph1 (FROZEN+MOVING): long 118 (113+5), a 141 (137+4), b 124 (121+3), c 144 (135+9), d 69 (66+3). Kept (overBar S2): long 76, a 92, b 121, c 120, d 54. Clusters: long 10, a 9, b 17, c 15, d 9. Raw−kept = 133 mẫu bị lọc lag/stale khỏi over-bar (285: 147). Drift med/p90/max FROZEN: long 0,230/0,415/0,663, a 0,301/0,507/0,666, b 0,290/0,547/0,707, c 0,334/0,555/1,005, d 0,290/0,463/0,605. Clusters −22, raw −30, kept −16 — tốt hơn cả 3, chuỗi cải thiện 0 → 1.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **29/43**, mọi pha **39/60**. Pool: 365 file (+5); cold n=347 med 2.216 mean 2.960; rebuild n=2.228 med 4.768 mean 5.107; re-decode n=342 med 1.794; ph1 n=2.575 med 3.894. Pearson flush~load1 +0,180, flush~cpu +0,209 (n=3.767). Demux >900: **0 mới, pool GIỮ 90**. Clamp **(i)=0** (29 bước: 28 MEP-TREN-300.x(iii) + 1 KHAC ph2 — b idx 2359 ph=299,4 dhlr=0; replay ph≤270,6 = 22; chuỗi 0-(i) 19 → 20). Re-decode **5/5 nhanh hơn → 255/335** (long −687 ms, a −212, b −938, c −1.045, d −1.075). PFR 0 ở 6/6 file, tổng 20.198 records (driver 18.143 + smoke 2.055).

## §10.9 Records / intervals

Records: long 4.932, a 3.360, b 3.308, c 3.219, d 3.324, smoke 2.055. ph1: 3.752/2.191/2.148/2.070/2.141/942. Sample interval med/max/n>100ms: long 18,2/1.529,3/517; a 22,8/1.389,5/346; b 25,2/1.483,7/360; c 27,2/2.613,4/366; d 24,2/1.343,6/341; smoke 20,7/1.188,9/164. playOk ph1 Δ driver 1.026 (long 297, a 182, b 180, c 181, d 186), smoke 75.

## §11. Đối chiếu / nợ cũ

- (q)-285 giao P3-286 "(A) chuỗi 0/drift/DECODE, gate-check `|| exit 1`": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần sáu, chuỗi GIỮ 0 (§10.1); drift tốt hơn cả 3 thành 60/596/463, chuỗi cải thiện 0 → 1; DECODE §13; mọi ghi qua gate-check `|| exit 1` cùng lệnh.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=282 mọi pass — kiểm lại boot_id/btime lúc nộp, không reboot giữa cửa.

## §12. Smoke (S1, att1)

Marker 17:43:49Z, JSON 17:45:52Z, exit 17:46:52Z. First decode 2.404 ms (flush 1.886/2.404) dưới loadPreClick 0,63. Records 2.055, ph1 942, first-sound idx 132, (A) smoke 3 RMS=0 sau tiếng đầu.

## §13. DECODE — đề xuất: GIỮ 303 (0 F; caveat P1 + daemon T9); parent quyết FINAL

- **Cửa:** S1 [17:43:49Z, 17:45:52Z] theo marker, G1 [17:45:52Z, 17:46:55Z] (63 s), D1 [17:46:55Z, 18:18:44Z] (31m49s, GO 18:18:44Z, 5/5 att1, không reboot). Scan 306.907 file; stderr 1 dòng stat file scratch P1 biến mất giữa scan.
- **S1: 3 file = 2 P3** (probe smoke log + smoke JSON) **+ 1 P1** `round286-p1/probe-runAA-rep1-seek-stdout.log` (birth 17:43:51Z, mtime 17:44:01Z; nội dung là 12 dòng gate-wait `FLAG-HIEN` poll marker DECODE của P3 mỗi ~2 s — probe P1 run AA rep1 seek bị marker chặn, dừng 17:44:01Z với `GATE-277 BLOCKED mid-run`, không ghi file rgb; log đầy đủ `run-AA-rep1-decode-blocked.log` chỉ materialize 18:18:59Z, 15 s sau GO — cùng họ caveat P1 bị marker chặn như 283–285; parent quyết). **G1: 5 file, toàn P3** (smoke JSON/log biên + driver log/nohup/long log ở giây biên driver bắt đầu). **D1: 17 file = 16 file thư mục P3** (gồm cờ `SAMPLER286-ON` T9 tạo 17:57:45Z trong thư mục P3) **+ T9 `early-rate286.log` mtime 17:57:45Z** (append của watcher daemon lúc đặt cờ — caveat daemon 0 F theo tiền lệ 280–285). Repo-1 đổi trong cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong cả 3 cửa theo scan birth/mtime — lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai. Phân biệt caveat daemon/bị-chặn với F ghi tay của lane không kiểm gate (F-282-T8-1): các caveat đợt này đều có nội dung/log chứng minh cơ chế tự động (gate-wait poll + watcher append), không có file nội dung sản phẩm nào sinh trong cửa.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Không reboot giữa cửa:** boot khả năng #282 giữ nguyên 17:33:51Z → lúc nộp; driver 5/5 att1 không resume. Reboot khả năng #101 xảy ra 2 phút trước khi đợt mở — parent/T01 phán số thứ tự.
- **Tự kiểm mtime file P3 so với W1:** phân tích xong 18:30:03Z, scan xong 18:33:56Z; W1-ACTIVE không tồn tại ở bất kỳ vị trí nào trong suốt 18:18:44Z (GO) → lúc nộp (kiểm trực tiếp, gate CLEAR ngay trước khi ghi LIMITS). Mọi output P3 có mtime ngoài mọi cửa W1 (chưa có cửa nào) và ngoài DECODE (GO 18:18:44Z). **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round286-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND286_P3_LIMITS.md`, `benchmarks/reverse286/audio-probe-286.mjs`, `apps/web/src/lib/reverseAudio286P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND286_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
