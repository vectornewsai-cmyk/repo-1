# PHASE9_ROUND276_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / sampler v2 / DECODE. Đợt 276.**
Đợt mở 11:35:51Z = 18:35:51 +07 11/12/2026; FREEZE ~13:35:51Z; hạn cứng 14:35:51Z.
Boot **#263** (uptime -s 11:30:26Z, boot_id `1dedbcc6-6fa4-4524-b496-597a6d432450`, btime 1796988626) — tự xác minh trực tiếp; reboot #82 sau #262 của đợt 275.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round276-p3/`.
Neo: aggregate đợt 275 `docs/PHASE9_ROUND275_LIMITS.md` §14.2 (k)/(n)/(o)/(q) + §9; P3-275 LIMITS. DECODE neo **299**, (A) chuỗi **0**, drift S2 275 = 71/510/428.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-276-P3-n`.
**Kỷ luật cửa đợt này (bài học F-275-P3-1/drule):** mọi lệnh ghi qua gate-check `|| exit 1` thật sự; `run-analysis276.sh` được sửa để output giữ trong biến và **chỉ ghi file khi gate sạch SAU bước** — nếu W1 mở giữa bước, output bị hủy và chạy lại, không file nào ghi trong W1. Tự kiểm mtime cuối đợt ở §14.

## §0. Nền

- **Kit:** copy 27 script `round275-p3` → `round276-p3`, sed 275→276; sửa 3 bẫy: `flush-pool276.py` tuple thêm lại 275, `r2p276.py` thêm lại glob `round275-p3`, `final276.py` N11b base n=98 qua đợt 275 (+2: b 2,225, c 3,169; kiểm python: median 2,3875, mean 2,9562, ĐẠT 89/98 — khớp §10.3-275). Hằng domain `271 ms`/270,6/270,5333 còn nguyên. **Pool pre-check: 310 file / cold 292 / rebuild 1.848 / re-decode 287 / demux>900 = 89 — khớp pool cuối 275 từng số.**
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse276/audio-probe-276.mjs`, `apps/web/src/lib/reverseAudio276P3.test.ts` (chỉ đổi ref đợt). `node --check` OK.
- **Build:** `npm run build` exit=0, 11:38:29–11:39:52Z; bundle **MỚI `index-CFSnJYnR.js`**, md5 `d642632c7f490603a639ba9907c68ef2`, 1.861.806 B. Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio276P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 11:45:48Z, JSON done 11:47:51Z, exit 11:48:51Z. First decode **22.717 ms** (flush 22.023, demux 495) dưới loadPreClick 11,59/6,75/3,17 — load rất cao lúc smoke; records 2.044, `boot.num=263` đúng.
  **S1 = [11:45:48Z, 11:47:51Z] = [1796989548, 1796989671] — THEO MARKER.**
- **Driver:** bắt đầu 11:48:55Z (`setsid nohup`, BOOT_NUM=263): long OK 11:54:02, a OK 12:03:23, b OK 12:10:50, c OK 12:17:26, d OK 12:22:19, **GO 12:22:19Z**, **5/5 OK att1**, không reboot giữa chừng.
  **G1 = [11:47:51Z, 11:48:55Z] = [1796989671, 1796989735] (64 s).**
  **D1a = [11:48:55Z, 12:22:19Z] = [1796989735, 1796991739] (33m24s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** watcher khởi động 11:38:40Z; early-rate long 9/12 + a 2/7 = **11/19 = 57,9% → SAMPLER276-ON 12:03:27Z**; sampler bao b/c/d (conc n=47/46/47), không bao long/a. P3 không chạy watcher riêng, chỉ đọc log T9.
- **Phân tích:** 12:26:54–12:31:56Z, mọi bước exit=0 attempt 1, **W1 chưa mở trong suốt phân tích** (T4 gate0 chưa đạt); output chỉ ghi khi gate sạch sau bước. Lần khởi động đầu 12:26:36Z segfault do `log_safe` đệ quy (regex sửa script tự thay chính nó) — **F-276-P3-1 tự báo**, sửa xong chạy lại, không mất dữ liệu, không ghi trong cửa.
- **DECODE scan:** 12:32:49–12:35:25Z, 277.473 file, stderr rỗng; epoch tính từ ISO bằng `datetime`.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 275 | Đợt 276 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — d 2 mẫu RMS=0 | **KHÔNG ĐẠT — b 2 mẫu (idx 419/420) + d 1 mẫu (idx 428)** | GIỮ **0** |
| Sampler v2 | CHẠY (27,8%; bao 5 pass) | **CHẠY** (early-rate 57,9%; 1 watcher T9; bao b/c/d) | ON 9 → **10** |
| Drift S2 (clusters/raw/kept) | 71/510/428 | **76/644/537 — xấu đi cả 3** | cải thiện GIỮ **0** |
| N11b | n 98 (median 2,388, mean 2,956, ĐẠT 89/98) | **n 100** (+2: a 2,288, c 2,479; median 2,388, mean 2,945, ĐẠT 91/100) | — |
| J live ph1 | 33/33 | **33/33, 0 trượt** | — |
| J15 | 1/1.932, biên 0,318 s lần 39 | **1/1.965, biên 0,318 s KHÔNG ĐỔI lần 40** | — |
| Clamp (i) | 0, chuỗi 9 | **0** (36 bước, 0 KHAC, replay 0) | 0-(i) 9 → **10** |
| Re-decode [270,300] | 210/280 | **214/285** (4/5 nhanh hơn) | — |
| PFR | 0 | **0** (6/6 file; 21.965 records) | — |
| Demux >900 ms (pool) | 89 | **89** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 19/38 / 26/58 | **19/38 / 29/58** | — |
| DECODE | 299 (0 F) | **đề xuất 338 (39 file P1 trong S1)** — phương án 300/299 ở §13, parent quyết | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | — |
| W1 (góc P3) | 1 vi phạm (drule) | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở khi phân tích xong 12:31:56Z; tự kiểm mtime §14) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần 2 liên tiếp, chuỗi GIỮ 0; cơ chế khoảng trống tick TÁI HIỆN

- **Pass b: 2 mẫu RMS=0 sau tiếng đầu idx 419/420** (t=30.022/30.125 ms, ctxT 19,772/19,870, ph 290,467, loaded=1, frozen=True). **Pass d: 1 mẫu idx 428** (t=27.098, ctxT 16,112, ph 290,5). long/a/c/smoke: 0. Kiểm độc lập Python đọc trực tiếp JSON + extract + analyze khớp từng idx. First-sound: long 237, a 125, b 137, c 151, d 107, smoke 501. (B) chuỗi ≥3: 0.
- **Cơ chế tái hiện đúng mẫu 275:** b — khoảng trống mẫu **1.575 ms** ngay trước idx 419 (t 28.447 → 30.022; ctxT nhảy 18,207 → 19,772 = 1,565 s), ph đóng băng 290,467; 2 mẫu RMS=0 đầu sau khoảng trống, idx 421 rms=0,3182 kèm `playOk`+1 + `restart`+1. d — khoảng trống **1.137 ms** (t 25.961 → 27.098; ctxT 15,110 → 16,112), 1 mẫu RMS=0, idx 429 rms=0,3192 kèm `holdLoopRestart`+1 + `playOk`+1. Cả hai ở vùng ph 290–291, frozen, loaded=1; `playFalse`/`holdBranchRestart`/`partialFail` Δ=0 mọi pass.
- Vùng ph 290–291 ph1: long 198, a 153, b 157 (2 RMS=0), c 166, d 179 (1 RMS=0) mẫu.
- Kết luận đo: khoảng trống tick ≥~1,1 s ở ph~290,5 → RMS=0 ở 1–2 mẫu đầu sau khoảng trống, rồi cơ chế khôi phục nổ. Đây là lần thứ 2 liên tiếp (275: 2,9 s → 2 mẫu; 276: 1,58 s → 2 mẫu, 1,14 s → 1 mẫu). Parent phán verdict sản phẩm; P3 báo số đo + cơ chế.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 9 → 10

Early-rate 11/19 = 57,9% (long 9/12, a 2/7), cờ 12:03:27Z bởi watcher T9 duy nhất; conc b/c/d n=47/46/47. Tương quan flush~chromeCpu **r=+0,492 (n=31)** — dương trở lại sau lần đảo dấu 275 (−0,301, n=58 gồm cả long); flush~busy −0,070, flush~steal +0,235, flush~disk-await +0,183 (n=31, chỉ b/c/d).

## §10.3 N11b — n 98 → 100

a TINH (loadPreClick 0,96; 2,288 ms), c TINH (0,64; 2,479 ms); b KHÔNG (1,51; 3,244), d KHÔNG (1,49; 2,230), long KHÔNG eligible (3,99; 6,415). **n=100, median 2,388 GIỮ, mean 2,945, ĐẠT 91/100.**

## §10.4 J live / J15

J live ph1 **33/33, 0 trượt**; biên hẹp nhất d 5,718 s, long 6,789 s, c 7,909 s. Max decode ph1: long 12,429, b 11,699, c 10,607, d 9,718, a 9,165 (s). **J15: 1/1.965 — cùng trượt 270-long #9, biên 0,318 s không đổi lần 40.** J15>15 s: 911 (từ 885), true-distinct 13 GIỮ; J12>12 s: 1.084, true-distinct 98 (từ 95). Vọt >2×: 169 cặp (8 mới), >3×: 33 (từ 32; a #6 3,37×), >4×: 6 GIỮ. D12 5/1.965, D15 3/1.965, D18 1/1.965 GIỮ; K8 42/1.965 (+3 mới a/c/d #1).

## §10.5 Drift S2 — XẤU ĐI cả 3: 76/644/537 (275: 71/510/428)

Raw ph1 (FROZEN+MOVING): long 154 (144+10), a 94 (89+5), b 151 (146+5), c 126 (123+3), d 119 (112+7); smoke 73. Kept: long 119, a 91, b 106, c 125, d 96. Clusters: long 21, a 18, b 16, c 12, d 9. Lag filter loại 107 mẫu over-bar (275: 82). Drift med/p90/max FROZEN: long 0,201/0,488/0,639, a 0,323/0,496/0,707, b 0,256/0,507/0,828, c 0,290/0,496/0,895, d 0,198/0,496/0,861.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **19/38**, mọi pha **29/58**. Pool: 315 file (+5); cold n=297 med 2.294 mean 3.083; rebuild n=1.881 med 3.969 mean 4.785; re-decode n=292 med 1.904; ph1 n=2.178 med 3.490. Pearson flush~load1 +0,207, flush~cpu +0,288 (n=3.186). Demux >900: **0 mới, pool GIỮ 89**. Clamp **(i)=0, chuỗi 9→10** (36 bước, tất cả MEP-TREN-300.x(iii), replay ph≤270,6 = 0). Re-decode **4/5 nhanh hơn → 214/285** (a chậm hơn +190 ms; long −2.494, b −1.289, c −90, d −264). PFR 0 ở 6/6 file, tổng 21.965 records (driver 19.921 + smoke 2.044).

## §10.9 Records / intervals / tick drought

Records: long 4.773, a 3.772, b 3.774, c 3.834, d 3.768, smoke 2.044. ph1: 3.593/2.432/2.366/2.474/2.455/828. Sample interval ph1 med/max/n>100ms: long 19,7/957,9/570; a 23,6/545,4/182; b 27,5/**2.445,3**/178; c 24,0/508,9/166; d 24,1/1.136,9/169; smoke 27,7/781,2/172. Tick drought ctxT ≥100 ms: 0 mọi pass (khoảng trống mẫu ở §10.1 không hiện ở phép đo này vì ctxT nhảy cùng lúc). Median RMS sounding ~0,316 mọi pass. playOk ph1 Δ driver 1.051 (long 317, a 187, b 175, c 187, d 185), smoke 40.

## §11. Đối chiếu / nợ cũ

- (q)-275 giao P3-276 "N11b/(A) theo dõi cơ chế khoảng trống tick/drift/DECODE; gate `|| exit 1` + không để output ghi trong W1": **ĐÃ LÀM** — cơ chế tái hiện 2 lần trong 276 (§10.1); analysis sửa ghi-sau-gate-sạch; 0 ghi trong W1 tới lúc nộp (§14).
- F-275-P3-1 (drule ghi trong W1): không lặp lại theo tự kiểm mtime §14.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=263 đúng cả 6 JSON.
- Lane đã nộp lúc P3 đóng (~12:36Z): T01, T1, T2, T5, T7 có LIMITS+.done; P1 chưa nộp (liên quan ứng viên DECODE §13).

## §12. Smoke (S1, att1)

Marker 11:45:48Z, JSON 11:47:51Z, exit 11:48:51Z. First decode 22.717 ms dưới load 11,59 — chậm nhất pool smoke gần đây, nguyên nhân load (flush 22.023/22.717). Records 2.044, ph1 828, first-sound idx 501, (A) smoke 0 RMS=0 sau tiếng đầu. Re-decode lan 2: 3.114 ms.

## §13. DECODE — đề xuất: 299 → 338 (39 file P1 trong S1); parent quyết FINAL

- **Cửa:** S1 [11:45:48Z, 11:47:51Z], G1 [11:47:51Z, 11:48:55Z] (64 s), D1a [11:48:55Z, 12:22:19Z] (33m24s, GO 12:22:19Z). Scan 277.473 file, stderr rỗng.
- **S1: 41 file = 1 P3 (smoke JSON, biên) + 1 T7 waiter (caveat daemon) + 39 P1.** P1: `probe-runQ-rep1-seek-stdout.log` birth 11:45:48,588 (cùng giây marker; smoke log P3 birth 11:45:47,997, marker đặt ngay sau) mtime 11:46:19; 32 file `.rgb/.rgb-raw` + results JSON birth+mtime 11:46:20; merge/compare/exptraj logs 11:46:19–11:46:24; `run-Q-rep1.log` mtime 11:46:24. Tức chuỗi lệnh P1 tiếp tục ghi ~36 s trong S1 sau khi marker lên — khác mẫu biên-giây P4-275 (hoàn tất trước marker). P3 đề xuất tính **39 F → DECODE 338** theo đếm theo file (tiền lệ các đợt nhiều F); P1 chưa nộp LIMITS/tự báo lúc P3 đóng.
- **Alternatives cho parent:** tính 1 F theo nguyên nhân (một chuỗi lệnh run-Q) → **300**; caveat lệnh-đang-bay (khởi động trước/cùng giây marker) → **299**. P3 nghiêng 338 vì ghi kéo dài 36 s trong cửa, không phải một lần ghi biên.
- **G1: 5 file, toàn P3. D1a: 18 file = 16 P3 + T9 early-rate append daemon (caveat) + T7 waiter append daemon (caveat).** Repo-1 đổi trong cửa: **0 file**. dist: 0.

## §14. Kit / batch / incidents / tự kiểm mtime

- **F-276-P3-1 (tự báo):** `run-analysis276.sh` segfault lần khởi động đầu 12:26:36Z do `log_safe` đệ quy vô hạn (regex patch tự thay thân hàm). Sửa, chạy lại 12:26:54Z exit=0. Không ghi trong cửa nào (W1 chưa mở, DECODE đã GO), không mất số đo.
- **Tự kiểm mtime file P3 so với W1:** phân tích xong 12:31:56Z, scan xong 12:35:25Z; W1-ACTIVE không tồn tại ở bất kỳ vị trí nào trong suốt 12:22:19Z (GO) → lúc nộp (kiểm trực tiếp; T4 poll #76 12:35:03Z gate0 chưa đạt, chưa mở attempt). Mọi output P3 (analysis outs, dive logs/clusters, decode-scan out) có mtime 12:26:54–12:35:25Z, ngoài mọi cửa W1 (chưa có cửa nào) và ngoài DECODE (GO 12:22:19Z). **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round276-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND276_P3_LIMITS.md`, `benchmarks/reverse276/audio-probe-276.mjs`, `apps/web/src/lib/reverseAudio276P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND276_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
