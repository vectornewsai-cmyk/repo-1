# PHASE9_ROUND288_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / sampler v2 / DECODE. Đợt 288.**
Đợt mở 23:35:51Z 12/12/2026 (06:35:51 +07 13/12); FREEZE 01:35Z 13/12; hạn cứng 02:35Z.
Boot mở đợt khả năng **#285** (uptime -s 23:34:27Z 12/12, boot_id `2111f9e5-5dac-460f-86ab-2495887b8207`, btime 1797118467; khả năng reboot #104, #284→#285, 84 s trước khi đợt mở). **KHÔNG reboot trong cửa DECODE, không reboot tới lúc nộp** — boot #285 khả năng giữ nguyên qua GO 00:14:59Z và lúc scan xong 00:30:02Z; parent/T01 phán số thứ tự.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round288-p3/`.
Neo: aggregate đợt 287 `docs/PHASE9_ROUND287_LIMITS.md` §9+§14.2 (k)/(n)/(q); P3-287 LIMITS. DECODE neo **303**, (A) chuỗi **0**, drift S2 287 = 61/425/365.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-288-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` + check-gate288.sh (8 marker, gồm /tmp) cùng lệnh, trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở HF + repo-1 + /tmp, gỡ khi xong); analysis output giữ trong biến, chỉ ghi khi gate sạch sau bước.

## §0. Nền

- **Kit:** copy 26 script `round287-p3` → `round288-p3`, sed 287→288 rồi sửa tay các bẫy: (1) `flush-pool288.py` tuple thêm lại 287 (…286, 287, 288); (2) `r2p288.py` thêm lại glob `round287-p3`; (3) `final288.py` N11b base n=118 qua đợt 287 (+2 điểm đợt 287: b 2,226, c 2,733; median 2,449, mean 2,882, ĐẠT 109/118 — kiểm lại bằng script khớp từng số); (4) **sed mù đổi số liệu `5.287` → `5.288` trong base N11b — đã khôi phục `5.287`** (quét token chứa 287 toàn kit: chỉ 1 số liệu bị đổi); (5) test repo: sed đổi ph dữ liệu 287,0 → 288,0 — đã khôi phục 287,0 (diff với 287 chỉ còn ref đợt).
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse288/audio-probe-288.mjs`, `apps/web/src/lib/reverseAudio288P3.test.ts` (chỉ đổi ref đợt). `node --check` + py_compile + bash -n OK.
- **Build:** att1 23:38:04–23:39:23Z **exit=0**, bundle **MỚI `index-DkcwVePQ.js`**, md5 `fded71f6d2d237f8bc63c6b11e3d5720`, 1.863.593 B (khác bundle CsOB1g06 của 287 do thay đổi lane khác trong đợt). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio288P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 23:41:50Z, JSON done 23:43:51Z, exit 23:44:50Z. First decode **2.298 ms** (flush 1.822, demux 283) dưới loadPreClick 5,36/3,11/1,41; records 2.148, `boot.num=285` đúng.
  **S1 = [23:41:50Z, 23:43:51Z] = [1797118910, 1797119031] — THEO MARKER.**
- **Driver:** bắt đầu 23:44:55Z trên #285 khả năng (`setsid nohup`, BOOT_NUM=285): long OK att1 23:50:07, a OK att1 23:56:44, b OK att1 00:01:48, c OK att1 00:07:54, d OK att1 00:14:59, **GO 00:14:59Z**, **5/5 OK att1**, không reboot trong cửa, không supersede/ghi đè.
  **G1 = [23:43:51Z, 23:44:55Z] = [1797119031, 1797119095] (64 s).**
  **D1 = [23:44:55Z, 00:14:59Z] = [1797119095, 1797120899] (30m04s, GO 00:14:59Z).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 9/12 + a 5/7 = **14/19 = 73,7% → SAMPLER288-ON 23:56:52Z** (log T9 `round288-t9/early-rate288.log`); sampler bao b/c/d (conc n=49/49/49). P3 không chạy watcher riêng.
- **Phân tích:** 00:16:49–00:26:47Z, mọi bước exit=0 attempt 1, **W1 chưa mở trong suốt phân tích**; output chỉ ghi khi gate sạch sau bước.
- **DECODE scan:** 00:26:52–00:30:02Z, 312.979 file; stderr có dòng stat file scratch P1 biến mất giữa scan (`round288-p1/headed-parity-main/chrome-userdata/BrowserMetrics/BrowserMetrics-6B1DE665-B154.pma` bị cắt); epoch tính từ ISO bằng `datetime`.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 287 | Đợt 288 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 13, a 6, b 4, c 4, d 5, smoke 2) | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 10, a 8, b 3, c 5, d 9, smoke 3)** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 75,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 73,7%; 1 watcher T9; bao b/c/d) | ON 21 → **22** |
| Drift S2 (clusters/raw/kept) | 61/425/365 | **77/701/611 — xấu hơn cả 3** | cải thiện 0 → **0 GIỮ** |
| N11b | n 118 (median 2,449, mean 2,882, ĐẠT 109/118) | **n 120** (+2: c 1,994, d 2,541; median 2,449, mean 2,871, ĐẠT 111/120) | — |
| J live ph1 | 35/35 | **36/36, 0 trượt** | — |
| J15 | 1/2.347, biên 0,318 s lần 51 | **1/2.383, biên 0,318 s KHÔNG ĐỔI lần 52** | — |
| Clamp (i) | 0, chuỗi 20 → 21 | **(i)=0 đề xuất** (33 bước: 32 MEP-TREN-300.x(iii) + 1 KHAC c ph1, replay 18) — parent phán KHAC | 21 → **22 đề xuất** |
| Re-decode [270,300] | 259/340 | **263/345** (4/5 nhanh hơn, c +65 ms) | — |
| PFR | 0 | **0** (6/6 file; 19.943 records) | — |
| Demux >900 ms (pool) | 90 | **90 GIỮ** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 24/40 / 35/59 | **28/41 / 40/60** | — |
| DECODE | GIỮ 303 (0 F; chỉ caveat daemon T9 ở D1) | **đề xuất GIỮ 303 (0 F; caveat P1 gate-wait ở S1 + daemon T9 ở D1)** — parent quyết | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở khi phân tích + scan xong 00:30:02Z; tự kiểm mtime §14) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ tám liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass

- **RMS=0 sau tiếng đầu: long 10, a 8, b 3, c 5, d 9, smoke 3** (extract + final + analyze khớp; tổng driver 35 mẫu vs 32 ở 287). First-sound idx: long 105, a 164, b 196, c 162, d 169, smoke 162. (B) chuỗi ≥3: **0 mọi pass** (cặp 2 mẫu: a 452–453, d 1033–1034, d 1569–1570). `playFalse` Δ=0 mọi pass cả 2 pha; `holdBranchRestart`/`partialFail` Δ=0 mọi pass, cả 2 pha (pf288/extract288).
- Khoảng mẫu median 20,5–27,3 ms ở long/a/b/c/d, smoke 14,9; max 1.310–2.526 ms (smoke 1.299); n>100 ms 324–559/pass; flush ≥6 s ph1 28/41 (early-rate 73,7%); loadPreClick long 1,65, a 1,76, b 1,89, c 0,34, d 0,83, smoke 5,36. **Bundle đã đổi** (DkcwVePQ, md5 `fded71f6…`, build att1) so với CsOB1g06 của 287; drift xấu hơn cả 3 (§10.5), (A) có ở mọi pass + smoke, suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — không tự kết luận hồi quy code hay nền tải.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 21 → 22

Early-rate 14/19 = 73,7% (long 9/12, a 5/7), cờ 23:56:52Z bởi watcher T9 duy nhất; conc b/c/d n=49/49/49, decode có sampler n=33 (tương quan). Tương quan flush~chromeCpu **r=+0,284 (n=33)** (287: +0,482 n=32); flush~busy +0,053, flush~iowait +0,003, flush~steal −0,114, flush~disk-await +0,181 (n=33).

## §10.3 N11b — n 118 → 120

a KHÔNG (loadPreClick 1,76; 3,499 ms), b KHÔNG (1,89; 2,826), c **TÍNH** (0,34; 1,994), d **TÍNH** (0,83; 2,541); long không eligible (1,65; 2,394). **n=120, median 2,449, mean 2,871, ĐẠT 111/120.**

## §10.4 J live / J15

J live ph1 **36/36, 0 trượt**; biên hẹp nhất a 7,871 s. Max decode ph1: long 12,425, a 12,709, b 11,054, c 12,169, d 12,077 (s). **J15: 1/2.383 — cùng trượt 270-long #9, biên 0,318 s không đổi lần 52.** J15>15 s: 1.225 (từ 1.200), true-distinct 14 GIỮ; J12>12 s: 1.408, phân-biệt-thật 154. Vọt >2×: 269 cặp (10 mới). D12 5/2.383, D15 3/2.383, D18 1/2.383 GIỮ; K8 82/2.383 (+4: b/c/d/long).

## §10.5 Drift S2 — 77/701/611 (287: 61/425/365) — XẤU HƠN CẢ 3

Raw ph1 (FROZEN+MOVING): long 187 (174+13), a 280 (270+10), b 126 (123+3), c 59 (52+7), d 49 (44+5). Kept (overBar S2): long 158, a 241, b 120, c 55, d 37. Clusters: long 17, a 25, b 15, c 11, d 9. Raw−kept = 90 mẫu bị lọc lag/stale khỏi over-bar (287: 60). Drift med/p90/max FROZEN: long 0,223/0,496/0,961, a 0,382/0,574/0,847, b 0,290/0,529/0,620, c 0,301/0,496/0,655, d 0,267/0,463/0,674. Clusters +16, raw +276, kept +246 — xấu hơn cả 3, chuỗi cải thiện GIỮ 0, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **28/41**, mọi pha **40/60**. Pool: 375 file (+5); cold n=357 med 2.203 mean 2.942; rebuild n=2.299 med 4.943 mean 5.171; re-decode n=352 med 1.785; ph1 n=2.656 med 4.041. Pearson flush~load1 +0,173, flush~cpu +0,191 (n=3.886). Demux >900: **0 mới, pool GIỮ 90**. Clamp **(i)=0 đề xuất** (33 bước: 32 MEP-TREN-300.x(iii) + 1 KHAC — c ph1 idx 1550 ph=250,47 dhlr=+1; replay ph≤270,6 = 18; chuỗi 0-(i) 21 → 22 đề xuất, parent phán KHAC như tiền lệ 286/287). Re-decode **4/5 nhanh hơn → 263/345** (long −616 ms, a −1.124, b −300, c +65, d −755). PFR 0 ở 6/6 file, tổng 19.943 records (driver 17.795 + smoke 2.148).

## §10.9 Records / intervals

Records: long 4.589, a 3.243, b 3.298, c 3.334, d 3.331, smoke 2.148. ph1: 3.513/2.087/2.161/2.157/2.169/1.008. Sample interval med/max/n>100ms: long 27,3/1.310,2/559; a 21,2/2.526,2/359; b 20,5/2.207,0/337; c 25,8/1.782,8/324; d 26,4/1.340,7/336; smoke 14,9/1.298,7/154. playOk ph1 Δ driver 1.029 (long 296, a 185, b 188, c 185, d 175), smoke 77.

## §11. Đối chiếu / nợ cũ

- (q)-287 giao P3-288 "(A) chuỗi 0/drift/DECODE": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần tám, chuỗi GIỮ 0 (§10.1); drift 77/701/611 xấu hơn cả 3; DECODE §13; mọi ghi qua gate-check `|| exit 1` cùng lệnh.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=285 mọi pass — kiểm lại boot_id/btime lúc nộp: boot không đổi từ 23:34:27Z, không reboot trong cửa.

## §12. Smoke (S1, att1)

Marker 23:41:50Z, JSON 23:43:51Z, exit 23:44:50Z. First decode 2.298 ms (flush 1.822/2.298) dưới loadPreClick 5,36. Records 2.148, ph1 1.008, first-sound idx 162, (A) smoke 3 RMS=0 sau tiếng đầu.

## §13. DECODE — đề xuất: GIỮ 303 (0 F; caveat P1 gate-wait + daemon T9); parent quyết FINAL

- **Cửa:** S1 [23:41:50Z, 23:43:51Z] theo marker, G1 [23:43:51Z, 23:44:55Z] (64 s), D1 [23:44:55Z, 00:14:59Z] (30m04s, GO 00:14:59Z, 5/5 att1, không reboot trong cửa). Scan 312.979 file; stderr stat file scratch P1 biến mất giữa scan.
- **S1: 3 file = 2 P3** (probe smoke log + smoke JSON) **+ 1 P1** `round288-p1/probe-runAC-rep1-main-stdout.log` (birth=mtime 23:41:51Z, 290 B; nội dung là 3 dòng gate-wait `FLAG-HIEN` cho cả 3 marker DECODE của P3 — probe P1 run AC rep1 bị marker chặn ngay giây đầu S1, không ghi thêm gì; cùng họ caveat P1 bị marker chặn như 283–286; parent quyết). **G1: 5 file, toàn P3** (smoke JSON/log biên + driver log/nohup/long log ở giây biên driver bắt đầu). **D1: 17 file = 16 file thư mục P3** (gồm cờ `SAMPLER288-ON` T9 tạo 23:56:52Z trong thư mục P3) **+ T9 `early-rate288.log` mtime 23:56:52Z** (append của watcher daemon lúc đặt cờ — caveat daemon 0 F theo tiền lệ 280–287). Repo-1 đổi trong cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong cả 3 cửa theo scan birth/mtime — lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai. Caveat P1/daemon có log chứng minh cơ chế tự động (gate-wait/watcher append), không có file nội dung sản phẩm nào sinh trong cửa.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Reboot:** khả năng #104 (#284→#285) 84 s trước khi đợt mở; không reboot trong cửa DECODE hay tới lúc nộp, driver 5/5 att1 không resume. Parent/T01 phán số thứ tự.
- **Tự kiểm mtime file P3 so với W1:** phân tích xong 00:26:47Z, scan xong 00:30:02Z; W1-ACTIVE không tồn tại ở bất kỳ vị trí nào trong suốt 00:14:59Z (GO) → lúc nộp (kiểm trực tiếp, gate CLEAR ngay trước khi ghi LIMITS). Mọi output P3 có mtime ngoài mọi cửa W1 (chưa có cửa nào) và ngoài DECODE (GO 00:14:59Z). **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round288-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND288_P3_LIMITS.md`, `benchmarks/reverse288/audio-probe-288.mjs`, `apps/web/src/lib/reverseAudio288P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND288_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
