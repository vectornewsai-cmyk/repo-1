# PHASE9_ROUND282_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / sampler v2 / DECODE. Đợt 282.**
Đợt mở 05:35:51Z 12/12/2026 (12:35:51 +07); FREEZE ~07:35:51Z; hạn cứng 08:35:51Z.
Boot mở đợt khả năng **#275** (uptime -s 05:30:43Z, boot_id `7b13ed33-1a54-44d1-8d40-53171bbbfcc9`, btime 1797053443; khả năng reboot #94, #274→#275). **Không reboot giữa cửa DECODE** (boot_id giữ nguyên lúc GO 06:22:33Z, lúc phân tích và lúc nộp).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round282-p3/`.
Neo: aggregate đợt 281 `docs/PHASE9_ROUND281_LIMITS.md` §14.1 (k)/(n)/(q) (§14.2 còn trống khi P3 đọc); P3-281 LIMITS. DECODE neo **302**, (A) chuỗi **0**, drift S2 281 = 83/714/628.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-282-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check `|| exit 1` thật sự; analysis output giữ trong biến, chỉ ghi khi gate sạch sau bước (không output ghi trong W1 — bài học F-275-P3-1).

## §0. Nền

- **Kit:** copy 26 script `round281-p3` → `round282-p3`, sed 281→282; sửa 3 bẫy: `flush-pool282.py` tuple thêm lại 281, `r2p282.py` thêm lại glob `round281-p3`, `final282.py` N11b base n=109 qua đợt 281 (+2: b 1,776, c 2,707; kiểm python: median 2,430, mean 2,900, ĐẠT 100/109 — khớp §10.3-281). **Pool pre-check: 340 file / cold 322 / rebuild 2.050 / re-decode 317 / demux>900 = 90 — khớp pool cuối 281 từng số.**
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse282/audio-probe-282.mjs`, `apps/web/src/lib/reverseAudio282P3.test.ts` (chỉ đổi ref đợt). `node --check` OK.
- **Build:** `npm run build` exit=0, 05:39:10–05:40:06Z; bundle **ĐỔI `index-DXaPSjKo.js`**, md5 `d756f41b60a599b2ae99c1e1791aceb3`, 1.863.178 B (281: `index-DtJ4oPfW.js`, 1.863.147 B — code lane khác đã vào trước build đợt này, nên (A) đợt này KHÔNG còn là so sánh cùng-bundle như 281). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio282P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 05:42:32Z, JSON done 05:44:42Z, exit 05:45:42Z. First decode **24.689 ms** (flush 23.820, demux 715) dưới loadPreClick 4,22/3,64/1,89 — nền tải rất nặng lúc smoke; records 1.982, `boot.num=275` đúng.
  **S1 = [05:42:32Z, 05:44:42Z] = [1797054152, 1797054282] — THEO MARKER.**
- **Driver:** bắt đầu 05:45:45Z trên #275 (`setsid nohup`, BOOT_NUM=275): long OK 05:51:00, a OK 05:58:36, b OK 06:06:43, c OK 06:17:31, d OK 06:22:33, **GO 06:22:33Z**, **5/5 OK att1**, không reboot/retry.
  **G1 = [05:44:42Z, 05:45:45Z] = [1797054282, 1797054345] (63 s).**
  **D1 = [05:45:45Z, 06:22:33Z] = [1797054345, 1797056553] (36m48s, GO 06:22:33Z).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 9/13 + a 6/8 = **15/21 = 71,4% → SAMPLER282-ON 05:58:40Z** (log T9 `round282-t9/early-rate282.log`); sampler bao b/c/d (conc n=49/49/48). P3 không chạy watcher riêng.
- **Phân tích:** 06:23:12–06:32:18Z, mọi bước exit=0 attempt 1, **W1 chưa mở trong suốt phân tích**; output chỉ ghi khi gate sạch sau bước.
- **DECODE scan:** 06:32:43–06:35:39Z, 295.982 file; epoch tính từ ISO bằng `datetime`. Stderr có file `hidden_files/vite.lock` biến mất giữa quét (không thuộc cửa nào).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 281 | Đợt 282 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 7, a 8, b 6, c 3, d 6, smoke 1)** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 63,2%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 71,4%; 1 watcher T9; bao b/c/d) | ON 15 → **16** |
| Drift S2 (clusters/raw/kept) | 83/714/628 | **52/423/317 — cải thiện cả 3** | cải thiện 0 → **1** |
| N11b | n 109 (median 2,430, mean 2,900, ĐẠT 100/109) | **n 109 GIỮ** (0 điểm mới; c loadPreClick đúng 1,20 không < 1,2) | — |
| J live ph1 | 34/34 | **38/38, 0 trượt** | — |
| J15 | 1/2.134, biên 0,318 s lần 45 | **1/2.172, biên 0,318 s KHÔNG ĐỔI lần 46** | — |
| Clamp (i) | 0, chuỗi đề xuất 14 → 15 | **(i)=0** (22 bước, 21 MEP-TREN-300.x(iii) + 1 KHAC ph2, replay 20) — parent phán chuỗi | đề xuất 15 → **16** nếu parent nhận đề xuất 281 |
| Re-decode [270,300] | 231/310 | **236/315** (5/5 nhanh hơn) | — |
| PFR | 0 | **0** (6/6 file; 19.750 records) | — |
| Demux >900 ms (pool) | 90 | **90 GIỮ** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 22/39 / 32/60 | **31/43 / 41/61** | — |
| DECODE | đề xuất GIỮ 302 (0 F; 1 caveat T9) | **đề xuất GIỮ 302 (0 F; 1 ứng viên poller P1 trong S1 + caveat T9)** — parent quyết | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở khi phân tích + scan xong 06:35:39Z; tự kiểm mtime §14) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ hai liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass

- **RMS=0 sau tiếng đầu: long 7, a 8, b 6, c 3, d 6, smoke 1** (extract + final + analyze khớp). First-sound idx: long 160, a 165, b 169, c 125, d 165, smoke 482. (B) chuỗi ≥3: 0 mọi pass (mẫu đơn, a có 2 cặp 2 mẫu idx 450–451 và 2045–2046, d có 1 cặp 431–432). `playFalse`/`holdBranchRestart`/`partialFail` Δ=0 mọi pass, cả 2 pha (pf282).
- Mẫu RMS=0 vẫn nằm gần các mốc cửa sổ (ph ≈ 300,3/290,5/280,5/270,5/260,4/250,4/240,4/230,4/190,3/180,2) — cùng hình học biên cửa sổ như 281. Nền tải vẫn nặng: khoảng mẫu median 23,6–24,7 ms ở long/a/b/c, d 19,2, smoke 38,4; max 1.166–2.230 ms (smoke 3.608); n>100 ms 329–586/pass; flush ≥6 s tăng tiếp (early-rate 71,4%, ph1 31/43); loadPreClick mọi pass ≥1,20 (smoke 4,22, first decode 24,689 s). **Khác 281: bundle đã đổi** (DXaPSjKo ≠ DtJ4oPfW) nên không loại trừ được yếu tố code bằng lập luận trùng-bundle; nhưng drift cải thiện mạnh cùng đợt (§10.5) và suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — không tự kết luận hồi quy code hay nền tải.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 15 → 16

Early-rate 15/21 = 71,4% (long 9/13, a 6/8), cờ 05:58:40Z bởi watcher T9 duy nhất; conc b/c/d n=49/49/48, decode có sampler n=61 (script). Tương quan flush~chromeCpu **r=−0,035 (n=34)** (281: +0,277 n=33); flush~busy +0,277, flush~steal +0,180, flush~disk-await +0,449 (n=34).

## §10.3 N11b — n GIỮ 109, 0 điểm mới

a KHÔNG (loadPreClick 3,03; 4,085 ms), b KHÔNG (3,65; 2,632), c KHÔNG (**1,20 đúng ngưỡng, không < 1,2**; 2,515), d KHÔNG (2,05; 2,910); long không eligible (2,91; 2,618 — không tính vào n chính). **n=109, median 2,430, mean 2,900, ĐẠT 100/109 — giữ nguyên.**

## §10.4 J live / J15

J live ph1 **38/38, 0 trượt**; biên hẹp nhất b 7,408 s. Max decode ph1: b 13,789, long 13,363, d 12,494, a 12,372, c 11,309 (s). **J15: 1/2.172 — cùng trượt 270-long #9, biên 0,318 s không đổi lần 46.** J15>15 s: 1.066 (từ 1.036), true-distinct 13 GIỮ; J12>12 s: 1.245, phân-biệt-thật 111 (script). Vọt >2×: 220 cặp (6 mới). D12 5/2.172, D15 3/2.172, D18 1/2.172 GIỮ; K8 64/2.172 (+3: b/c/long).

## §10.5 Drift S2 — CẢI THIỆN CẢ 3: 52/423/317 (281: 83/714/628)

Raw ph1 (FROZEN+MOVING): long 91 (81+10), a 58 (51+7), b 75 (70+5), c 92 (87+5), d 107 (102+5). Kept (overBar S2): long 43, a 54, b 67, c 64, d 89. Clusters: long 10, a 9, b 10, c 7, d 16. Lag filter loại 106 mẫu over-bar (281: 86). Drift med/p90/max FROZEN: long 0,167/0,382/0,605, a 0,256/0,430/1,666, b 0,315/0,463/1,244, c 0,256/0,472/0,761, d 0,282/0,496/0,640. Clusters −31, raw −291, kept −311 — cải thiện cả 3, chuỗi cải thiện 0 → 1, dù flush/(A) xấu đi cùng đợt.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **31/43**, mọi pha **41/61** (xấu hơn 281 — early-rate 71,4% nhất quán). Pool: 345 file (+5); cold n=327 med 2.216 mean 2.999; rebuild n=2.088 med 4.430 mean 4.946; re-decode n=322 med 1.836; ph1 n=2.415 med 3.693. Pearson flush~load1 +0,190, flush~cpu +0,243 (n=3.533). Demux >900: **0 mới, pool GIỮ 90**. Clamp **(i)=0** (22 bước: 21 MEP-TREN-300.x(iii) + 1 KHAC ở long ph2 idx 3751 ph=299,4; replay ph≤270,6 = 20; parent phán chuỗi 0-(i), §14.2-281 còn trống nên chuỗi 281 vẫn là đề xuất). Re-decode **5/5 nhanh hơn → 236/315** (long −790 ms, a −1.989, b −747, c −600, d −896). PFR 0 ở 6/6 file, tổng 19.750 records (driver 17.768 + smoke 1.982).

## §10.9 Records / intervals

Records: long 4.618, a 3.303, b 3.254, c 3.279, d 3.314, smoke 1.982. ph1: 3.545/2.151/2.055/2.134/2.185/829. Sample interval med/max/n>100ms: long 24,7/2.230,4/586; a 24,4/1.616,2/329; b 23,6/1.804,4/355; c 24,7/1.165,5/351; d 19,2/1.250,7/343; smoke 38,4/3.607,7/157. playOk ph1 Δ driver 1.035 (long 313, a 171, b 190, c 188, d 173), smoke 43.

## §11. Đối chiếu / nợ cũ

- (q)-281 giao P3-282 "N11b/(A) (chuỗi 1→0, mọi pass RMS=0)/drift/DECODE; gate-check `|| exit 1`": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần hai, chuỗi GIỮ 0 (§10.1); drift cải thiện cả 3 thành 52/423/317; DECODE §13; mọi ghi qua gate-check `|| exit 1`.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=275 mọi pass, không reboot giữa cửa.
- Lane đã nộp lúc P3 đóng (~06:36Z): T01, T1, T2, T5, T7 có LIMITS + .done.

## §12. Smoke (S1, att1)

Marker 05:42:32Z, JSON 05:44:42Z, exit 05:45:42Z. First decode 24.689 ms (flush 23.820/24.689) dưới loadPreClick 4,22. Records 1.982, ph1 829, first-sound idx 482, (A) smoke 1 RMS=0 sau tiếng đầu. Re-decode: 2.062 ms.

## §13. DECODE — đề xuất: GIỮ 302 (0 F; 1 ứng viên poller P1 + caveat T9); parent quyết FINAL

- **Cửa:** S1 [05:42:32Z, 05:44:42Z] theo marker, G1 [05:44:42Z, 05:45:45Z] (63 s), D1 [05:45:45Z, 06:22:33Z] (36m48s, GO 06:22:33Z). Scan 295.982 file.
- **S1: 3 file = 2 P3 + 1 P1** — P1 `round282-p1/probe-runW-rep1-seek-stdout.log` birth 05:42:32,488Z (0,23 s sau birth log smoke/marker) mtime 05:43:09,266Z, nội dung chỉ là dòng poll `FLAG-HIEN …/DECODE-MEASURING` mỗi ~2 s (watcher chờ cờ, không ghi dữ liệu đo). P3 đề xuất caveat poller 0 F theo tinh thần tiền lệ daemon/early-rate, nhưng ghi rõ ứng viên để parent/T4 phán — không tự tuyên sạch. **G1: 5 file, toàn P3** (smoke JSON/log biên + driver log/nohup + probe long log biên D1).
- **D1: 17 file = 15 P3 + cờ `SAMPLER282-ON` (T9 tạo 05:58:40Z trong thư mục P3) + T9 `early-rate282.log` mtime 05:58:40Z** (append của watcher daemon lúc đặt cờ — caveat daemon 0 F theo tiền lệ 280/281). Repo-1 đổi trong cửa: **0 file**. dist: 0.
- Ngoài ứng viên P1 ở S1, không ứng viên F nào khác trong cả 3 cửa.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Không reboot giữa cửa:** boot #275 giữ nguyên từ mở đợt tới lúc nộp; driver 5/5 att1, không pass supersede/ghi đè.
- **Tự kiểm mtime file P3 so với W1:** phân tích xong 06:32:18Z, scan xong 06:35:39Z; W1-ACTIVE không tồn tại ở bất kỳ vị trí nào trong suốt 06:22:33Z (GO) → lúc nộp (kiểm trực tiếp, gate CLEAR 06:36:07Z ngay trước khi ghi LIMITS). Mọi output P3 có mtime ngoài mọi cửa W1 (chưa có cửa nào) và ngoài DECODE (GO 06:22:33Z). **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round282-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND282_P3_LIMITS.md`, `benchmarks/reverse282/audio-probe-282.mjs`, `apps/web/src/lib/reverseAudio282P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND282_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
