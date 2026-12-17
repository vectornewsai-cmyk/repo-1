# PHASE9_ROUND284_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / sampler v2 / DECODE. Đợt 284.**
Đợt mở 11:35:51Z 12/12/2026 (18:35:51 +07); FREEZE ~13:35:51Z; hạn cứng 14:35:51Z.
Boot mở đợt khả năng **#279** (uptime -s 11:33:29Z, boot_id `397c96f1-ff17-4079-bb4c-c9fa08d296e1`, btime 1797075209; khả năng reboot #98, #278→#279). **KHÔNG reboot giữa cửa DECODE** — boot giữ nguyên tới lúc nộp (kiểm trực tiếp 12:32:14Z).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round284-p3/`.
Neo: aggregate đợt 283 `docs/PHASE9_ROUND283_LIMITS.md` §14.2 (k)/(n)/(q); P3-283 LIMITS. DECODE neo **303**, (A) chuỗi **0**, drift S2 283 = 93/806/669.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-284-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check `|| exit 1` thật sự cùng lệnh; analysis output giữ trong biến, chỉ ghi khi gate sạch sau bước (không output ghi trong W1 — bài học F-275-P3-1).

## §0. Nền

- **Kit:** copy 26 script `round283-p3` → `round284-p3`, sed 283→284; sửa 3 bẫy: `flush-pool284.py` tuple thêm lại 283, `r2p284.py` thêm lại glob `round283-p3`, `final284.py` N11b base n=110 qua đợt 283 (+1 điểm b 3,080; median 2,449, mean 2,901, ĐẠT 101/110 — kiểm lại bằng script khớp từng số). **Pool pre-check: 350 file / cold 332 / rebuild 2.121 / re-decode 327 / demux>900 = 90 — khớp pool cuối 283 từng số.**
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse284/audio-probe-284.mjs`, `apps/web/src/lib/reverseAudio284P3.test.ts` (chỉ đổi ref đợt). `node --check` OK.
- **Build:** `npm run build` exit=0, 11:37:16–11:39:04Z; bundle **GIỮ `index-DXaPSjKo.js`**, md5 `d756f41b60a599b2ae99c1e1791aceb3`, 1.863.178 B — trùng từng byte với bundle 282/283, nên (A) đợt này là so sánh cùng-bundle với 283. Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio284P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 11:43:33Z, JSON done 11:45:34Z, exit 11:46:33Z. First decode **2.480 ms** (flush 2.031, demux 349) dưới loadPreClick 2,43/4,32/2,72; records 2.112, `boot.num=279` đúng.
  **S1 = [11:43:33Z, 11:45:34Z] = [1797075813, 1797075934] — THEO MARKER.**
- **Driver:** bắt đầu 11:46:39Z trên #279 (`setsid nohup`, BOOT_NUM=279): long OK att1 11:51:50, a OK att1 12:00:41, b OK att1 12:06:27, c OK att1 12:13:17, d OK att1 12:20:31, **GO 12:20:31Z**, **5/5 OK att1**, không reboot, không supersede/ghi đè.
  **G1 = [11:45:34Z, 11:46:39Z] = [1797075934, 1797075999] (65 s).**
  **D1 = [11:46:39Z, 12:20:31Z] = [1797075999, 1797078031] (33m52s, GO 12:20:31Z).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 10/13 + a 6/7 = **16/20 = 80,0% → SAMPLER284-ON 12:00:50Z** (log T9 `round284-t9/early-rate284.log`, watcher từ 11:37:33Z); sampler bao b/c/d (conc n=48/49/48). P3 không chạy watcher riêng.
- **Phân tích:** 12:21:10–12:29:19Z, mọi bước exit=0 attempt 1, **W1 chưa mở trong suốt phân tích**; output chỉ ghi khi gate sạch sau bước.
- **DECODE scan:** 12:29:25–12:32:05Z, 300.020 file, stderr rỗng; epoch tính từ ISO bằng `datetime`.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 283 | Đợt 284 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 14, a 5, b 6, c 7, d 7, smoke 2) | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 9, a 6, b 5, c 7, d 6, smoke 1)** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 66,7%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 80,0%; 1 watcher T9; bao b/c/d) | ON 17 → **18** |
| Drift S2 (clusters/raw/kept) | 93/806/669 | **65/464/401 — cải thiện cả 3** | cải thiện 0 → **1** |
| N11b | n 110 (median 2,449, mean 2,901, ĐẠT 101/110) | **n 111** (+1: d 2,402; median 2,430, mean 2,897, ĐẠT 102/111) | — |
| J live ph1 | 33/33 | **35/35, 0 trượt** | — |
| J15 | 1/2.205, biên 0,318 s lần 47 | **1/2.240, biên 0,318 s KHÔNG ĐỔI lần 48** | — |
| Clamp (i) | 0, chuỗi 16 → 17 | **(i)=0** (18 bước, 17 MEP-TREN-300.x(iii) + 1 KHAC ph2, replay 22) | 17 → **18** |
| Re-decode [270,300] | 240/320 | **245/325** (5/5 nhanh hơn) | — |
| PFR | 0 | **0** (6/6 file; 20.247 records) | — |
| Demux >900 ms (pool) | 90 | **90 GIỮ** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 24/38 / 33/57 | **27/40 / 38/59** | — |
| DECODE | GIỮ 303 (0 F; caveat daemon T9) | **đề xuất GIỮ 303 (0 F; caveat P1 bị marker chặn + daemon T9)** — parent quyết | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở khi phân tích + scan xong 12:32:05Z; tự kiểm mtime §14) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ tư liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass

- **RMS=0 sau tiếng đầu: long 9, a 6, b 5, c 7, d 6, smoke 1** (extract + final + analyze khớp). First-sound idx: long 193, a 138, b 184, c 158, d 166, smoke 161. (B) chuỗi ≥3: 0 mọi pass (cặp 2 mẫu: a 2068–2069, d 429–430). `playFalse` Δ=0 mọi pass cả 2 pha; `holdBranchRestart`/`partialFail` Δ=0 mọi pass, cả 2 pha (pf284/extract284).
- Mẫu RMS=0 vẫn nằm gần các mốc cửa sổ (ph ≈ 300,0/290,5/280,5/270,5/260,4/250,4/240,1–240,4/230,4/220,3/210,4/200,1/190,3) — cùng hình học biên cửa sổ như 281–283. Nền tải vẫn nặng: khoảng mẫu median 18,1–25,6 ms ở long/a/b/c/d, smoke 16,0; max 1.268–1.359 ms; n>100 ms 460–730/pass; flush ≥6 s ph1 27/40 (early-rate 80,0%); loadPreClick long 3,35, a 1,98, b 2,68, c 1,97, d 0,62, smoke 2,43. **Bundle trùng từng byte với 282/283** (DXaPSjKo, md5 `d756f41b…`) nên không có yếu tố đổi code giữa các đợt; drift cải thiện mạnh cùng đợt (§10.5) nhưng (A) vẫn không đạt, suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — không tự kết luận hồi quy code hay nền tải.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 17 → 18

Early-rate 16/20 = 80,0% (long 10/13, a 6/7), cờ 12:00:50Z bởi watcher T9 duy nhất; conc b/c/d n=48/49/48, decode có sampler n=59 (script). Tương quan flush~chromeCpu **r=+0,505 (n=32)** (283: +0,646 n=32); flush~busy +0,431, flush~iowait +0,369, flush~steal +0,147, flush~disk-await −0,078 (n=32).

## §10.3 N11b — n 110 → 111

a KHÔNG (loadPreClick 1,98; 3,184 ms), b KHÔNG (2,68; 2,703), c KHÔNG (1,97; 3,709), d **TÍNH** (0,62; 2,402); long không eligible (3,35; 3,326 — không tính vào n chính). **n=111, median 2,430, mean 2,897, ĐẠT 102/111.**

## §10.4 J live / J15

J live ph1 **35/35, 0 trượt**; biên hẹp nhất b 5,774 s. Max decode ph1: long 12,719, a 13,131, b 9,226, c 12,801, d 11,147 (s). **J15: 1/2.240 — cùng trượt 270-long #9, biên 0,318 s không đổi lần 48.** J15>15 s: 1.117 (từ 1.091), true-distinct 13 GIỮ; J12>12 s: 1.298, phân-biệt-thật 128 (script). Vọt >2×: 236 cặp (8 mới). D12 5/2.240, D15 3/2.240, D18 1/2.240 GIỮ; K8 68/2.240 (+1: d).

## §10.5 Drift S2 — CẢI THIỆN CẢ 3: 65/464/401 (283: 93/806/669)

Raw ph1 (FROZEN+MOVING): long 99 (91+8), a 81 (81+0), b 118 (112+6), c 115 (113+2), d 51 (50+1). Kept (overBar S2): long 77, a 72, b 105, c 97, d 50. Clusters: long 16, a 13, b 18, c 10, d 8. Raw−kept = 63 mẫu bị lọc lag/stale khỏi over-bar (283: 137). Drift med/p90/max FROZEN: long 0,215/0,395/0,910, a 0,290/0,463/0,653, b 0,301/0,480/0,607, c 0,290/0,463/0,674, d 0,267/0,482/0,607. Clusters −28, raw −342, kept −268 — cải thiện cả 3, chuỗi cải thiện 0 → 1.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **27/40**, mọi pha **38/59**. Pool: 355 file (+5); cold n=337 med 2.223 mean 2.986; rebuild n=2.156 med 4.610 mean 5.037; re-decode n=332 med 1.818; ph1 n=2.493 med 3.778. Pearson flush~load1 +0,190, flush~cpu +0,225 (n=3.649). Demux >900: **0 mới, pool GIỮ 90**. Clamp **(i)=0** (18 bước: 17 MEP-TREN-300.x(iii) + 1 KHAC ở a ph2 idx 2404 ph=300,03; replay ph≤270,6 = 22; chuỗi 0-(i) 17 → 18). Re-decode **5/5 nhanh hơn → 245/325** (long −1.641 ms, a −1.034, b −796, c −1.800, d −1.021). PFR 0 ở 6/6 file, tổng 20.247 records (driver 18.135 + smoke 2.112).

## §10.9 Records / intervals

Records: long 4.835, a 3.228, b 3.327, c 3.394, d 3.351, smoke 2.112. ph1: 3.669/2.142/2.197/2.220/2.200/972. Sample interval med/max/n>100ms: long 18,1/1.335,1/730; a 25,6/1.354,7/530; b 24,4/1.267,8/495; c 18,5/1.358,8/528; d 24,1/1.324,9/460; smoke 16,0/1.277,3/334. playOk ph1 Δ driver 1.006 (long 290, a 178, b 179, c 178, d 181), smoke 84.

## §11. Đối chiếu / nợ cũ

- (q)-283 giao P3-284 "(A) chuỗi 0/drift/DECODE, gate-check `|| exit 1`": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần tư, chuỗi GIỮ 0 (§10.1); drift cải thiện cả 3 thành 65/464/401; DECODE §13; mọi ghi qua gate-check `|| exit 1` cùng lệnh.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=279 mọi pass — kiểm lại boot_id/btime lúc nộp, không reboot giữa cửa.

## §12. Smoke (S1, att1)

Marker 11:43:33Z, JSON 11:45:34Z, exit 11:46:33Z. First decode 2.480 ms (flush 2.031/2.480) dưới loadPreClick 2,43. Records 2.112, ph1 972, first-sound idx 161, (A) smoke 1 RMS=0 sau tiếng đầu.

## §13. DECODE — đề xuất: GIỮ 303 (0 F; caveat P1 + daemon T9); parent quyết FINAL

- **Cửa:** S1 [11:43:33Z, 11:45:34Z] theo marker, G1 [11:45:34Z, 11:46:39Z] (65 s), D1 [11:46:39Z, 12:20:31Z] (33m52s, GO 12:20:31Z, 5/5 att1, không reboot). Scan 300.020 file, stderr rỗng.
- **S1: 3 file = 2 P3** (probe smoke log + smoke JSON) **+ 1 P1** `round284-p1/probe-runY-rep1-main-stdout.log` (birth 11:43:33Z cùng giây marker đặt, mtime 11:43:35Z; nội dung duy nhất 4 dòng `FLAG-HIEN` cho cả hai đường DECODE-MEASURING — probe P1 bị marker chặn và dừng ngay, cùng tiền lệ P1-283 ở §14.1 (n) aggregate 283; caveat, không phải ghi tay của lane không kiểm gate). **G1: 5 file, toàn P3** (smoke JSON/log biên + driver log/nohup + probe long log biên D1).
- **D1: 17 file = 15 P3 + cờ `SAMPLER284-ON` (T9 tạo 12:00:50Z trong thư mục P3) + T9 `early-rate284.log` mtime 12:00:50Z** (append của watcher daemon lúc đặt cờ — caveat daemon 0 F theo tiền lệ 280–283). Repo-1 đổi trong cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong cả 3 cửa theo scan birth/mtime — lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai. Phân biệt caveat daemon/bị-chặn với F ghi tay của lane không kiểm gate (F-282-T8-1): cả hai caveat đợt này đều có nội dung/log chứng minh cơ chế tự động, không có file nội dung sản phẩm nào sinh trong cửa.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Không reboot giữa cửa:** boot #279 khả năng giữ nguyên 11:33:29Z → lúc nộp; driver 5/5 att1 không resume.
- **Tự kiểm mtime file P3 so với W1:** phân tích xong 12:29:19Z, scan xong 12:32:05Z; W1-ACTIVE không tồn tại ở bất kỳ vị trí nào trong suốt 12:20:31Z (GO) → lúc nộp (kiểm trực tiếp, gate CLEAR ngay trước khi ghi LIMITS). Mọi output P3 có mtime ngoài mọi cửa W1 (chưa có cửa nào) và ngoài DECODE (GO 12:20:31Z). **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round284-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND284_P3_LIMITS.md`, `benchmarks/reverse284/audio-probe-284.mjs`, `apps/web/src/lib/reverseAudio284P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND284_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
