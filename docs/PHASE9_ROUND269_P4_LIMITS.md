# PHASE9_ROUND269_P4_LIMITS — P4-269 (N2a / recon P1 / guards / DECODE / đối chiếu P3 + P2)

Đợt 269 mở 02:35:51Z 10/12/2026 (09:35:51 +07); hạn cứng 05:35:51Z; FREEZE ~04:35:51Z.
P4 chốt LIMITS lúc ~04:12Z. Boot lúc mở đợt: **#248** (btime 1796870107 = 02:35:07Z,
boot_id `be72c7f7-f8fc-4e1b-89f4-3b987929946e` — khớp brief). **Một reboot trong đợt:
#68 (#248→#249, 02:52:04Z, btime 1796871124, boot_id
`bb895581-e9fb-434c-bca7-c4625ccea1d0`)**; #248 sống **1.017 s**
(1796871124 − 1796870107 = 1.017 s). Tới lúc P4 chốt: vẫn #249, không reboot thêm.
LƯU Ý: P3-269 gọi reboot này là "#67" — LỆCH 1 so với chuẩn P4 (P3 bỏ sót reboot #67
trước đợt mở, cùng mẫu lỗi ở 268); parent (b)-268 dùng cách đánh số của P4.

## §0. Verdict

- **N2a #70 — HOLD UNMET lần 70 (55/56).** Cả 3 run đều 55/56, chỉ
  pitch-artifact-440 CHƯA ĐẠT; số bit-identical cả 3 run
  (worst_err_st 0.39800236722239146, worst_AM_depth 0.533859756390392,
  worst_sideband_ratio 0.16009137668798298 — giống hệt 268).
- **PAIRS arm K — KHÔNG CÓ cặp đối chứng độc lập phía P4 (THIEU).** Headed-parity
  phía P4 không chạy được (không có build K trước khi DECODE mở; không được flip cờ
  trong lúc P1 chạy rep2). Thay thế: means độc lập từ JSON gốc của P1 (xem §2).
- **Headed-parity phía P4 — KHÔNG CHẠY** (cùng lý do trên; chỉ thị (q)-268 không
  thực hiện được vì P1 đang chạy rep2 và DECODE đã mở trước khi có build K).
- **Recon P1 — arm K tốt nhất từ trước tới nay nhưng H1 VẪN MỞ.** K pooled
  stab10 = **16,6881** (P4 tính lại độc lập, khớp P1 tới 4 chữ số thập phân trên
  cả 11 arm); K−B = −1,89, K−J = −0,25, K−I = −2,96; cách bar ≤15 là 1,69.
  (b) full-res chỉ được bench, KHÔNG chạy thành arm (bench: 18.000 ms/ước lượng
  ở 1280×720 — không khả thi).
- **Guards — TẤT CẢ PASS** (tsc rc=0, parity-test 40 PASS, wide 20/20,
  playfalse FIX (A) đã kiểm chứng, fail-stop rc=3, vite không chạy).
  Bundle live lúc mở đợt KHÁC guard QY2RDq0S (xem §3); bundle cuối đợt là
  `index-DSS_eF7i.js` (1.861.653 B, md5 `2fd52e17…`) — parent phán guard bundle.
- **DECODE — đề xuất 77 F → 142→219.** P3 đề xuất 77 F; P4 tính hợp (union)
  chính xác từ 3 lần quét cho ra đúng 77 (xem §4). Parent phán FINAL.
- **Đối chiếu P3 — KHỚP các số đã kiểm độc lập** ((A) ĐẠT 4→5, sampler v2 CHẠY
  2→3, drift 75/542/517, N11b n=88 median 2.388 mean 2.992 ĐẠT 80/88).
- **Đối chiếu P2 — KHỚP trên dữ liệu TƯƠI** (tone max 0.046882, VID max 0.065060,
  volkey 8/8 ĐẠT, clock 12/44 KHÔNG ĐẠT). VID cửa sổ đầu **4/4 SẠCH — lần đầu**.
  kfvol VẪN STALE (dữ liệu 268) — không dùng làm kết luận 269.

## §1. N2a #70 — HOLD UNMET 55/56 (lần 70)

- Run1 02:45:22–02:47:24Z (md5 `cb53d8848280cc374eee4d8922ead45c`), run2
  02:47:45–02:49:22Z (md5 `613f497c02520bef4c9df1f040f37436`), run3 attempt2
  post-GO 03:42:20Z (md5 `701e30a4cc9762e241cbc59c09947d30`). Cả 3 run 55/56,
  chỉ pitch-artifact-440 CHƯA ĐẠT. File:
  `parity269-report-runrun{1,2,3}.json` (+ bản `-attempt1`/`-attempt2`)
  trong kit `round269-p4/`.
- Run3 attempt1 bị gate ABORT 02:50:05Z (S1 mở 02:50:04Z, gate kill process group
  -153958); wrapper chết theo SIGTERM ở reboot #68 trước khi flush bản ghi ABORT.
  P4 đã flush thủ công post-GO (gate CLEAN 03:40:24Z) vào cuối
  `scratch/parity269-runrun3-attempt1-stdout.log` (68 dòng + 2 dòng flush, ghi rõ
  nguồn gốc), rồi chạy lại run3 dạng attempt2 bằng `gate-run269.sh` trực tiếp
  (wrapper sẽ từ chối vì log attempt1 đã tồn tại — quy tắc F-227-P4-6).
- **Tự báo:** mtime cuối của log attempt1 là 02:50:05Z (1 s trong S1 — artifact
  của chính cơ chế gate kill: log được ghi bởi gate, không phải thao tác tay
  trong cửa). File P4 được loại khỏi đếm F theo tiền lệ, nhưng ghi rõ ở đây
  (xem §4.3).

## §2. Recon P1 — arm K (c-only), means độc lập, FPS

### §2.1 Arm K thực tế

- Arm K của P1: **(c) MIN_TRACKED 8 trên nền J, fullres=false**
  (means-269-p1.py: K = "frame-2-no-delay-stride1-minTracked8(c-only;
  fullres=false)"). (b) full-res chỉ được bench (`bench-k269.mjs`, frame thật
  shaky720, 3 khổ) chứ KHÔNG chạy thành arm. Cờ `STABILIZE_FULLRES_K` đã có
  trong source (dòng 710, = false) + helper
  `stabilizeEstimateSize/MaxShift/Block`.
- Bench (b) theo P1-269 §2.1: **18.000 ms/ước lượng ở 1280×720 — KHÔNG KHẢ THI**
  (vòng live không chịu nổi full-res). P4 không chạy lại bench (không có
  script bench trong kit P4; số này là của P1, ghi rõ nguồn).
- K rep1 (snapshot P4 `snap-p1/compare-269-p1-runK-rep1.json`, `when` 03:41:32Z):
  stab10-t1 13.5841 / t2 19.7020 / t3 15.1139 → mean **16.1333**; none 4.2318;
  static720/stab10 4.3768; bal-t1 SKIP (tracked 6 < 8, gate K=8); bal-t2 16.2732,
  bal-t3 18.2530.
- K rep2 (`when` 03:57:13Z, snapshot `snap-p1/compare-269-p1-runK-rep2.json`):
  stab10 mean **17.24**; none 4.23; static720/stab10 4.38; main 17/17 + seek 9/9
  (run ĐẦY ĐỦ; rep1 main 16/17, seek BỊ BỎ QUA do main fail → merge main-only).
- B rep1 (đọc từ `compare-runB-rep1-stdout.log` vì compare JSON đã bị rep2 ghi đè,
  `when` 03:51:20Z; JSON rep1 còn nguyên trong `headed-parity-runB-retry1`):
  stab10 mean **18.9484**; none 3.7976; static 4.2011. B rep2: stab10 **18.66**,
  none **20.69** (lệch lớn so với rep1 3.80 — slot none là control khung lấy mẫu,
  không phải nhiễu pipeline; xem §2.3).
- **K−B cùng đợt (rep1): −2.8151** (tốt hơn J rep1 vs B rep1 ở 268 là −2.7133).

### §2.2 Means độc lập (P4, 25 run, pooled 261+262+263+264+265+266+268+269)

Script `scratch/means-269-p4.py` (đã sửa: RUNS 269 J→K, khôi phục lại 4 run 268
mà bản sed-copy đã làm mất, gate MIN_TRACKED=8 cho K). Đọc DU rep1+rep2 từ
`-retry1` + dir chính (P1 giữ rep1 ở `-retry1` — P4 đọc đúng, không đọc nhầm
rep2 sau merge). Kết quả **khớp P1-269 (means269.log) tới 4 chữ số thập phân
trên mọi arm**:

| arm | stab10 pooled | sd | khoang | n | stab9v | bal | none |
|-----|--------------|----|--------|---|--------|-----|------|
| A (time-33) | 20.8142 | 1.18 | 19.56–21.90 | 3 | 18.14 | 16.10 | 2.32 |
| B (frame-2) | 18.5748 | 3.24 | 12.20–25.26 | 18 | 18.68 | 19.26 | 6.27 |
| C (off) | 20.7572 | 1.41 | 18.67–23.01 | 6 | 20.16 | 18.72 | 2.10 |
| D (frame-1) | 20.5541 | 3.66 | 15.99–24.97 | 6 | 20.72 | 19.02 | 7.60 |
| E (frame-3) | 20.2561 | 1.43 | 17.87–21.61 | 6 | 19.45 | 19.28 | 2.44 |
| F (frame-2-center) | 19.0596 | 2.95 | 14.87–23.96 | 6 | 19.21 | 16.03 | 12.58 |
| G (frame-2-gauss-center) | 17.9915 | 2.30 | 16.09–21.40 | 6 | 17.46 | 17.58 | 11.35 |
| H (frame-2-W5) | 19.9425 | 4.47 | 15.24–28.38 | 6 | 20.29 | 19.50 | 8.54 |
| I (frame-2-no-delay) | 19.6458 | 1.17 | 18.72–21.84 | 6 | 19.14 | 17.34 | 7.44 |
| J (frame-2-no-delay-stride1) | 16.9342 | 1.30 | 14.66–18.42 | 6 | 17.88 | 18.19 | 4.18 |
| **K (frame-2-no-delay-stride1-minTracked8)** | **16.6881** | 3.16 | 13.00–19.92 | 6 | 18.19 | 16.78 | 4.23 |

- Chênh lệch: K−B = **−1.89**; K−J = **−0.25**; K−I = **−2.96**; J−B = −1.64;
  J−I = −2.71; J−G = −1.06. Arm tốt nhất stab10: **K (16.69)**; stab9v tốt
  nhất: G (17.46) — K stab9v 18.19 TỆ HƠN J (17.88).
- Mục tiêu stab10 ≤ 15: **mọi arm KHÔNG ĐẠT** — K cách bar 1,69; J cách 1,93.
  **H1 VẪN MỞ.**
- Lặp lại rep (stab10): K rep1 16.13 / rep2 17.24, lệch max 1.11; J lệch max 0.14;
  B lệch max 2.95 (6 rep: 18.05/16.77/19.72/19.30/18.95/18.66); H lệch max 3.18.
- Đối chứng tĩnh: static720/stab10 = 2.29 mọi run 261–265, 2.49 ở 266-I rep1;
  269: B=4.20 / K=4.38 ở CẢ 2 rep — giống hệt 268 (B=4.20 / J=4.38).
  Seek comb720 6.05/6.33/6.55 giống hệt ở B và K, rep1 và rep2 (deterministic,
  không phải nhiễu — theo P1-269 §0; P4 xác nhận các số trong JSON seek rep1/rep2
  của B và K trùng nhau).
- **CẢNH BÁO cấu trúc (như 268):** P1 ghi đè cùng thư mục `headed-parity-run{R}`
  cho rep2 — means phải đọc rep1 từ `-retry1`/snapshot, không đọc trực tiếp dir
  P1 sau merge. P4 đã snapshot K rep1/rep2 + B rep2 (`snap-p1/`); B rep1 còn
  trong `headed-parity-runB-retry1`.

### §2.3 FPS

- Chỉ **1 run SẠCH đợt 269: 269-B rep1** — off **20.07 paints/s**, stab/off
  **1.01× (ĐẠT ≥ 1,00×)**; clean run đầu tiên kể từ 261-B rep3. B rep2 off 7.63,
  K rep1 off 6.64, K rep2 off 8.24 — đều SAP (< 18).
- FPS SẠCH TỔNG (261–269): **2 run sạch, mean tỉ lệ 0.93×** ((0.85 + 1.01)/2).
- Noise-control liên-arm: 269 rep1 none B=3.80 / K=4.23, spread 0.43; 269 rep2
  none B=20.69 / K=4.23, spread 16.45 — slot none lệch do khung lấy mẫu, KHÔNG
  phải nhiễu pipeline (tiền lệ các đợt: none rep2 thường vọt 12–22).
  static720/stab10 269: rep1 B=4.20/K=4.38, rep2 B=4.20/K=4.38, spread 0.18.
  noisy720/d05 269: rep1 B=5.67/K=? (K rep1 slot d05 thiếu — probe K rep1 chỉ
  15 played), rep2 B=5.67/K=5.67, spread 0.00.

### §2.4 Fix TrackPanel (F-268-T8-4) — recon file

- `Inspector.tsx` md5 `cfa30cda9dcbd944b19ebc2468bd3875`, mtime 01:53:54Z
  (trước khi đợt mở — sửa trước đợt, tác giả chưa xác minh, theo P1-269 §1.1);
  thêm `<TrackPanel />` ở tab Video.
- `preview.tsx` md5 `fde1482c3864ae85d6eee6a5f3459c22` (268: `6b1aec47`),
  mtime 03:01:30Z — TRONG D1 (xem §4, file này tính F).
- `EnhancePanel.tsx` md5 `025123ffbacaace63bbcd20380f3a01b`, `MotionPanel.tsx`
  md5 `88149cb7e18f6f4e06ef22c1241d2372`, cùng mtime 03:14:56Z — TRONG D1
  (sửa xung đột class `.mask-panel`, nguyên nhân 2 do P1-269 tìm ra; tính F).
- `stabilizePreview.ts` md5 hiện tại `fd553a3261bc9e0b71eaa608ab8b8b75`
  (268: `0592855a`; lúc K rep2 chạy ~03:52Z là `a2666854` — P1 sửa lại khi
  khôi phục baseline 03:59:01Z). Consts sau khôi phục: MODE `frame`, STRIDE 2,
  MIN_INTERVAL_MS 33, RESEED_MAX_BACKSTEP 4, CENTER false, GAUSSIAN false,
  WINDOW_H false, BLUR_HALF_RES true, **NO_DELAY_I=false, STRIDE1_J=false,
  FULLRES_K=false** — baseline đã khôi phục đúng.
- Verify O8 của P1 (03:17:28Z, webkit, vite dev): **21/21 pass, exit=0**
  (S2/S3/S4/S5/S6/S7/E0). O8 chính thức của T8-269: **chưa nộp lúc P4 chốt**
  (04:12Z) — P4 không phán O8-269, chỉ ghi verify của P1.

## §3. Guards + bundle

- Guards chạy 03:43–03:44Z, tất cả PASS: tsc apps/web rc=0, log rỗng;
  parity-test PASS 40; wide KẾT HỢP 20/20 | band 20/20 | WIDE 20/20
  (non-m12 band-only 70/70; −12 maxAM 0.240, max|errSt| 0.030); playfalse FIX (A)
  đã kiểm chứng (fingerprint=CO, unitControl=OK, negativeControl=OK);
  playfalse-ab PASS (fix (A) đổi chu kỳ 241 thành (pc+1,hlr+1,pf 0));
  fail-stop rc=3 (đúng mã). Vite KHÔNG chạy (như 264/265/266/268).
- Bundle live lúc mở đợt: `apps/web/dist/assets/index-a5iXP8B5.js`
  (1.861.463 B, md5 `7e02af2ef8c601a2cc8308550f1ce9f9`) — **KHÁC guard QY2RDq0S**
  (1.859.263 B, md5 `7e086c23`); build 01:54:25Z (trước đợt), rồi build lại
  02:47:17Z byte-identical (cùng tên/size/md5) TRƯỚC S1 (02:50:04Z). Tác giả 2
  lần build chưa xác định được trên đĩa (không file nào trong hidden_files sửa
  01:30–02:35Z; file `__c5-headed-47c5-*` trong dist chỉ là code app bundle).
  **Parent phán guard bundle.**
- Bundle cuối đợt (kiểm 04:08Z): `index-DSS_eF7i.js` (**1.861.653 B**,
  md5 `2fd52e1706bd350bf65c1642c08ed715`), dist cập nhật 04:03:11Z,
  `dist/index.html` trỏ đúng file này; file `index-a5iXP8B5.js` cũ đã bị dọn
  khỏi dist (chỉ còn 1 file index-*.js). Khớp P1-269 §0. P2 dùng bundle
  a5iXP8B5 cho dữ liệu tươi (xem §6) — bundle P2 dùng KHÁC bundle cuối đợt;
  parent lưu ý khi đọc số P2.

## §4. DECODE — đề xuất 77 F → 142→219 (parent phán FINAL)

### §4.1 Cửa (P4 xác định; P3 là authority)

- S1 smoke: marker đặt 02:50:04Z; att1 chạy 02:50:04–02:52:13Z (log smoke, giờ
  đồng hồ boot cũ; lệch đồng hồ giữa các boot ~9–40 s theo mẫu 266/268).
  Reboot #68 cắt smoke ngay sau khi smoke JSON ghi xong (02:52:13Z giờ cũ),
  trước khi script kịp gỡ marker.
- G1 [02:52:13Z, 02:54:02Z) — lưu ý: marker FILE không hề hạ xuống giữa S1 và
  D1 (birth 02:50:04Z, tồn tại liên tục tới GO); G1 ghi theo pha, không theo
  marker.
- D1 [02:54:02Z, 03:29:41Z) trên #249, 1 boot duy nhất, 5/5 OK att1 (long
  02:59:19Z, a 03:06:44Z, b 03:11:35Z, c 03:19:16Z, d 03:29:41Z). **GO THẬT
  03:29:41Z** (driver kết thúc bình thường). Không có trap-GO. Gate CLEAN trở
  lại, kiểm 03:40:24Z.
- W1: chưa quan sát cửa nào (không file W1-ACTIVE nào xuất hiện tới lúc P4 chốt).

### §4.2 Quét và đối chiếu 3 lần quét

- Quét P4 (`scratch/decode-scan269.py`, chạy 03:46:00Z, rc=0): **280.782 file**;
  dump `scratch/birth-scan269-all.txt` (280.782 dòng); output
  `scratch/decode-scan269-out.txt`. Cửa P4: S1 whole-phase [02:50:04, 02:54:02),
  S1a [02:50:04, 02:52:13), G1 [02:52:13, 02:54:02), D1 [02:54:02, 03:29:41),
  nửa-mở [a,b).
- Đếm P4 (trừ P3/P4, trừ node_modules): S1 mtime 12, S1a mtime 6, G1 mtime 6,
  **D1 mtime 60 + birth-only `means-269-p1.py`** (birth 03:11:05Z trong D1,
  mtime 03:36:58Z sau GO). Repo-1 trong D1: 9 file — T2 LIMITS +.done
  (03:00:23/37Z), T1 LIMITS +.done (03:06:26/34Z), `preview.tsx` edit 03:01:30Z,
  EnhancePanel.tsx + MotionPanel.tsx + clicktest-59p8-enhance-presets.mjs
  (03:14:56Z), stabilizePreview269P1.test.ts (03:16:04Z). dist/ 0 file.
  S1 repo-1: 0 file.
- Quét P3 (chính thức, 03:31:53Z, 258.002 file — phạm vi hẹp hơn P4): cùng biên
  cửa (S1 att-only [02:50:04,02:52:13], G1, D1a); S1 11 file, G1 14, D1a 79.
  P3 đề xuất **142→219 (77 F)**. P3 ghi "T1/T2 tự báo '0 lần ghi' — SAI trên đĩa".
- Quét T4 (`round269-t4/scan-windows-269-out.txt`, 280.664 mtime / 280.670 birth):
  cùng biên cửa; S1 4 hidden + 2 T4-riêng + 1 birth (khớp P4 S1a 6 file);
  G1 9 mtime; D1a repo-1 9 file (khớp P4); D1a hidden 66 (trừ T4, gồm P3).
- **Tính hợp (union) chính xác (P4 chạy 04:00Z, script python trên 3 output):**
  P3 scan: 98 file distinct, 20 file P3-riêng, **78 file lane khác**.
  P4 dump union (mtime|birth, trừ P3/P4): **74 file**. P4 thiếu đúng 4 file mà
  P3 bắt được, vì cả 4 bị **viết lại sau quét P3** (mtime mới sau GO nên quét
  muộn của P4 bỏ sót) — cùng mẫu F-268-T56-2 (bằng chứng duy nhất là quét sớm):
  `round269-p1/merge-269-p1.mjs` (P3: 03:11:05Z trong D1 → viết lại 03:45:10Z),
  `round269-t4/monitor-269.sh` (P3: 02:50:43Z trong S1a → viết lại 03:32:54Z),
  `round269-t4/poll-wait-t4-269.sh` (P3: 02:50:12Z trong S1a → viết lại
  03:32:54Z), `xvfb-199/PROTOCOL.md` (P3: 02:50:33Z trong S1a → viết lại
  03:37:08Z). P4 KHÔNG có file nào mà P3 thiếu.
  → **Union thật = 78 file lane khác.**
- Trừ caveat daemon: `round269-t56/replay-watch-269.log` (birth 02:53:51Z trong
  G1, mtime 03:46:11Z — daemon log ghi liên tục, caveat 0 F theo tiền lệ (n)-268)
  → **77 F**. **P4 đề xuất 142→219 (77 F) — khớp đúng đề xuất của P3.**
  Số đếm thô 75–76 của P4 lúc checkpoint là SAI (thiếu 4 file bị viết lại);
  đã sửa bằng tính hợp chính xác trên.

### §4.3 Phân loại file ngoài P3 (để parent phán F)

- (A) Sửa source repo-1 trong cửa: preview.tsx, EnhancePanel, MotionPanel,
  clicktest presets, test 269P1 (5 file).
- (B) Nộp LIMITS/.done trong D1: T1, T2 (4 file).
- (C) Kit script/setup trong cửa: T8 ×4–5, T1 pixel-ab ×3, T4 ×2–4, T9, T56
  replay-watch-269.sh edit 02:51:36Z, P1 bulk copy ~15 file 03:11:05Z +
  run269.sh/probe/means edit 03:19–03:20Z, T10 anchor, xvfb claim ×2 + PROTOCOL.
- (D) Daemon log: T56 replay-watch-269.log (birth 02:53:51Z trong S1/G1, mtime
  03:46:11Z sau GO — ghi liên tục, caveat 0 F); T9 driver-249-nohup.out 0 B
  (birth=mtime 03:10:20Z — file MỚI, không phải truncate như F-268-T56-1).
  **Borderline để parent phán:** file 0 B này P3 đếm trong 77; nếu parent áp
  caveat daemon như 268 (truncate 0 B → 0 F) thì số F là 76 — nhưng file này
  là file MỚI tạo bởi spawn redirect, không phải truncate, nên P4 giữ 77
  và nêu rõ để parent phán.
- (E) Dữ liệu/screenshot sinh ra: P1 bench.gray ×6, o8-verify PNG/JSON, T2 verify
  log, T9 START-269.txt/autotrigger.
- **Tự báo P4:** log run3 attempt1 của P4 có 1 lần ghi mtime 02:50:05Z trong S1a
  (gate kill viết, xem §1) — đã loại khỏi đếm F theo tiền lệ (file của P4),
  nhưng ghi rõ ở đây; lần ghi này hiện đã bị che bởi lần flush post-GO
  (mtime nay 03:40:48Z), chỉ còn bằng chứng trong process log của gate.
- **LƯU Ý về LIMITS P3:** file P3 LIMITS chỉ có 101 dòng, kết thúc ở §10.9 —
  **không có §13.2** dù bảng tổng kết ghi "chi tiết §13.2". Dẫn xuất 77 F của P3
  chỉ còn trong `decode-scan269-out.txt` (quét 03:31:53Z). P4 đã đối chiếu
  trực tiếp file quét đó (không dựa vào §13.2).

## §5. Đối chiếu P3 — KHỚP các số đã kiểm độc lập

Dữ liệu: `round269-p3/analyze269-out.txt`, `final269-out.txt`, `drule269-out.txt`,
`jlive269-out.txt`, `clamp-scan269-out.txt`, `flush-pool269-out.txt`,
`decode-scan269-out.txt`. P3 LIMITS nộp 03:58:00Z (19.084 B, đã có .done).

- **(A) ĐẠT, chuỗi 4→5.** Cả 6 pass (long/a/b/c/d/smoke) đều "0 mau rms==0 lien
  tuc" ở ph1 (header `==` trong analyze269-out.txt) — P4 kiểm trực tiếp.
  First-sound idx P3 ghi (long 185, a 156, b 170, c 229, d 135, smoke 300):
  P4 KHÔNG tìm thấy trong analyze269-out.txt/final269-out.txt nên không tái
  kiểm được — ghi rõ nguồn P3, không coi là P4 đã kiểm.
- **Sampler v2 CHẠY, chuỗi BẬT 2→3.** Early-rate long+a 15/18 = 83,3%;
  SAMPLER269-ON 03:06:47Z; conc b/c/d đủ mẫu (b n=46, c n=50, d n=47).
- **Drift S2 — 75/542/517, TỆ HƠN cả 3 số, chuỗi 1→0 GÃY — P4 KIỂM ĐỘC LẬP,
  KHỚP TỪNG SỐ.** Cộng FROZEN+MOVING "vuot bar 0,5 s" ph1 trong
  analyze269-out.txt: long 164+21=185, a 58+10=68, b 68+3=71, c 112+2=114,
  d 99+5=104 → **tổng 542**; kept 517, clusters 75 theo dive logs + clusters
  JSON (P3 §10.5). THO khớp: a FROZEN 0.256/0.430/0.652 (58), MOVING
  0.078/0.207/0.967 (10).
- **N11b — 0 điểm mới, n GIỮ 88 — P4 KIỂM ĐỘC LẬP, KHỚP.** Tính lại từ sorted
  list trong final269-out.txt: n=88, median (2.38+2.395)/2 = **2.3875 → 2.388**,
  mean **2.992**, ĐẠT (≤5 s) **80/88**. Sorted list 269 == 268 (chỉ khác trường
  "diem moi": 269 {} vs 268 {'b': 3.202, 'c': 2.692}). Cả 4 pass loadPreClick
  > 1,2 (a 2.04, b 1.59, c 4.82, d 1.95) → 0 điểm mới, lần đầu cả 4 pass đều
  trượt điều kiện load.
- **J live ph1 32/32, 0 trượt; J15 0/1.732, biên 0,318 s KHÔNG ĐỔI lần thứ 33;
  clamp (i)=0, chuỗi 0-(i) 2→3; re-decode 4/5 nhanh hơn → 190/250; PFR 0/381;
  demux pool 85→86; flush ph1 22/37 — P4 CHỈ ĐỐI CHIẾU TÍNH NHẤT QUÁN** (đọc
  final269-out.txt/drule269-out.txt: J15 733 rebuild, J12 899, vọt >2× 110 cặp
  với 7 cặp mới đúng như P3 liệt kê; flush ph1 22/37; demux 1 sự kiện mới long
  rebuild #3 1.274 ms) — không tính lại độc lập từng số như drift/N11b.
- **Yên #133: 0 attempt tới 03:51Z** (poller SỐNG, gate chưa mở); P3' GIỮ 82;
  chuỗi 0-valid đề xuất 2→3 nếu T4 xác nhận 0 attempt tới hạn 05:00Z.
  P4 không kiểm yên độc lập.
- **Sai số đánh số boot của P3:** P3 gọi reboot 02:52:04Z là "#67"; chuẩn P4
  là **#68** (P3 bỏ sót reboot #67 trước đợt mở). #248 sống 1.017 s — khớp P4.

## §6. Đối chiếu P2 — KHỚP trên dữ liệu TƯƠI (bundle a5iXP8B5)

Dữ liệu: pan269a–d + q1–q7 FRESH (startedZ 03:33:09–03:41:50Z, sau GO, bundle
a5iXP8B5). P2 LIMITS **chưa nộp lúc P4 chốt (04:12Z)** — đối chiếu qua file
analyze/clock/volkey trực tiếp của P2, không qua LIMITS P2.
LƯU Ý: file P2 lúc 02:46:42Z là bản sao byte-identical của dữ liệu 268
(vd pan269a md5 ed1a0e96 = pan268a, startedZ 19:23:42Z 09/12) — P2 đã chạy lại
tươi sau GO; P4 chỉ dùng file tươi. Kfvol VẪN STALE (run1–4 startedZ
19:54–19:57Z 09/12, bundle QY2RDq0S, dữ liệu 268) — P2 chưa chạy lại; số kfvol
P4 chỉ là dữ liệu 268 tính lại, KHÔNG dùng làm kết luận 269.

- **Tone — 0/56 ĐẠT, max 0.046882 dB** (P4 tính lại độc lập, script
  `scratch/tone269-p4.py`): lần b, stereo-mp3-steps, pan −0.5 — tốt hơn 268
  (0.049051); biên tới ngưỡng 0.055 còn 0.0081 dB. Top: b −0.5 +0.046882/+0.046468;
  a wav −0.5 +0.046103; b wav −0.5 +0.045759. Khớp P2 analyze (stereo max 0.047)
  tới 3 chữ số.
- **VID — 0/28 ĐẠT, max 0.065060 dB** (lần a, vid-mp4-steps-long, pan −0.5) —
  tốt hơn 268 (0.070592); khớp P2 (0.065). **VID cửa sổ đầu: 4/4 SẠCH**
  (a +0.0237, b −0.0111, c −0.0129, d −0.0136; ngưỡng 0.05) — **lần đầu 4/4**
  (268: 3/4, c −0.118365). Sweep dropout thực [0,0,0,0].
- **Volkey — 8/8 ĐẠT (≤0.30).** P4 đọc đúng file `volkey269-preview-run{N}.json`
  của P2 (cùng dữ liệu với P2 analyze — bài học (p)-268 (14) đã áp dụng):
  run1 0.1569, run2 0.1630, run3 0.1461, run4 0.1615, run5 0.1597, run6 0.1543,
  run7 0.1521, run8 0.1581. Khớp file `volkey269-analyze-run{N}.txt` của P2
  (run2 0.163, run3 0.146, run4 0.162, run5 0.160, run6 0.154, run7 0.152,
  run8 0.158) tới 3 chữ số. **CAVEAT DỮ LIỆU:** lần đọc đầu của P4 (03:54:01Z)
  cho run5–8 là 0.1480/0.1388/0.1630/0.1446 — SAI vì P2 viết lại preview JSON
  run5–8 lúc 03:54:59–04:01:01Z, sau lần đọc đó. P4 đã đọc lại 04:07:56Z
  (script `volkey269-p4.py`, out2) và khớp P2. Run9–11 không có file.
- **Clock — 12/44 case ≥0.90×, KHÔNG ĐẠT chuẩn (ii)**, tốt hơn 268 (10/44);
  2 pass trọn 4/4 (c, d). Chi tiết: a 0/4, b 0/4, c 4/4, d 4/4, q1 2/4, q2 0/4,
  q3 0/4, q4 0/4, q5 0/4, q6 2/4, q7 0/4.
- **Audiomix — IDENTICAL 4 chữ số (269 vs 264); RMS đo lại từ WAV khớp JSON.
  Duck: −1.2 dB đúng cửa voice 1–3 s** (dL −1.2028/−1.2034/−1.2336/−1.2248),
  ngoài cửa ~0. **Preview: maxAbsDeltaAlignedDb 0.015143392072587858**
  (giống hệt 268 — fixture/WAV tái dùng).

## §7. Chưa nộp / chưa kiểm lúc P4 chốt (04:12Z)

- Đã nộp LIMITS: T01, T1, T2, T5, T7, P1 (chưa có .done), P3 (+.done).
  Chưa nộp: P2, T4, T8, T9, T56, P4, T10.
- O8 chính thức T8-269 chưa nộp — P4 không phán O8-269.
- Yên #133: P3' GIỮ 82; chuỗi 0-valid 2→3 chờ T4 xác nhận 0 attempt tới 05:00Z.
- Reboot #68: P4 chỉ ghi nhận số đo trực tiếp; nguyên nhân thuộc T9/T5/T01.
  P3 đánh số lệch 1 (#67 thay vì #68).
- Bundle guard: live lúc mở đợt ≠ QY2RDq0S; bundle cuối đợt DSS_eF7i — parent phán.

## §8. Paths nộp (5 entries, NUL-delimited, chỉ file text)

1. `docs/PHASE9_ROUND269_P4_LIMITS.md` (file này)
2. `scripts/parity269-run.mjs`
3. `scripts/parity269-run-test.mjs`
4. `scripts/playfalse269-run.mjs`
5. `scripts/playfalse-trigger269.test.ts`

Kit P4 (không stage): `~/workspace/goals/capcut-clone-video-editor/hidden_files/round269-p4/`
— `parity269-report-runrun{1,2,3}.json`, `snap-p1/` (compare/probe/seek K rep1/rep2,
B rep2), `scratch/` (means-269-p4.py + out, decode-scan269.py + dump/out,
tone/volkey/audiomix/duck/preview/kfvol269-p4.py + out, mae-fielddiff269-p4.py
— PAIRS trỏ arm J cũ, không chạy được ở 269 vì không có runJ).
