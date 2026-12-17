# PHASE9_ROUND270_P4_LIMITS — P4-270 (N2a / recon P1 / guards / DECODE / đối chiếu P3 + P2)

Đợt 270 mở 08:35:51Z 10/12/2026 (15:35:51 +07); hạn cứng 11:35:51Z (18:35:51 +07); FREEZE ~10:35:51Z.
P4-270 nộp 3 cờ: LIMITS này + `.done` 0 byte (sau lần sửa LIMITS cuối) + paths-loop/phase9-round270-p4.txt.
KHÔNG PUSH, KHÔNG release/tag, KHÔNG code giả. Chỉ T10 viết aggregate; §14.2 để trống cho parent.

## §0. Mốc giờ + boot + bundle (kiểm trực tiếp trên đĩa)

- Boot lúc mở đợt: **#251** — boot_id `39eb89b3-501f-4915-9adc-a7b80b27f974`, btime 1796891301 = **08:28:21Z**;
  kernel 7.0.0-56-generic; vẫn #251 tới lúc chốt LIMITS này (không reboot thêm trong đợt).
- Bundle live lúc chốt: **`index-DSS_eF7i.js`, 1.861.653 B, md5 `2fd52e1706bd350bf65c1642c08ed715`**,
  dist mtime 08:48Z; source consts baseline đã khôi phục (`stabilizePreview.ts` md5
  `fd553a3261bc9e0b71eaa608ab8b8b75`, NO_DELAY/STRIDE1/FULLRES đều false, mtime 03:59:01Z);
  `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI so với 269; `parityHarness209.ts` md5 `3ebfd58e…` (đóng băng từ 28/11).
- DECODE-270 mở **08:51:37Z** (marker birth 08:51:37.436Z, cả 2 đường mới của P3-270);
  **GO THẬT 09:33:10Z** (driver 5/5 OK att1: long 09:00:52, a 09:12:08, b 09:17:53, c 09:26:09, d 09:33:10;
  dòng `MARKER DECODE-MEASURING GO (driver-270 ket thuc binh thuong)`).
  Cửa: S1 [08:51:37Z, 08:53:57Z), G1 [08:53:57Z, 08:55:42Z), D1a [08:55:42Z, 09:33:10Z).
  Epochs: 1796892697 / 1796892837 (smoke JSON mtime 08:53:57Z) / 1796892942 / 1796895190.
- Kit P4 lập 09:37:07Z tại `hidden_files/round270-p4/` (scratch/ + snap-p1/).
  Mọi lần ghi file phân tích đều gate-check trước (check-gate270.sh, 7 đường marker); không ghi trong cửa W1/DECODE.

## §1. N2a #71 — HOLD UNMET 55/56 (giống hệt #70)

- 3 run độc lập trên bundle DSS_eF7i (gate-run270.sh, mỗi run ~4–6 phút — chậm hơn ~2 phút của 269 do
  CPU contention với P1 chạy B1 song song): run1 09:37:58–09:42:04Z, run2 09:43:44–09:49:37Z (attempt2),
  run3 09:49:37–09:52:52Z; cả 3 rc=1 (1 fail trong 56, như mọi đợt).
- Kết quả cả 3 run **bit-identical**: **passed 55/56, noted 11**; chỉ fail duy nhất
  **N2a-pitch-artifact-440 CHƯA ĐẠT** — worst_err_st 0,39800236722239146, worst_AM_depth 0,533859756390392,
  worst_sideband_ratio 0,16009137668798298 (giống hệt #70, giống hệt cả 3 run).
  generatedAt: run1 09:42:03.315Z, run2 09:49:35.929Z, run3 09:52:51.400Z.
- **Phán: N2a #71 = HOLD UNMET 55/56** (chuỗi HOLD tiếp tục; không có thay đổi nào ở pitch-artifact-440).
- Lưu ý quy trình (bài học đợt này): harness ghi report vào tên CỐ ĐỊNH `parity209-report.json` — run sau ghi đè
  run trước. Run2 attempt1 (09:42:04Z) đã bị P4 kill giữa chừng sau khi phát hiện nguy cơ ghi đè (log giữ lại
  `scratch/parity270-runrun2-attempt1-stdout.log`); run1 đã kịp lưu trước khi kill (md5 `8da49442…`, 101.923 B).
  Run2/run3 attempt2 chạy lại với copy report ngay sau mỗi run: run2 md5 `297ac772…` (101.925 B),
  run3 md5 `eea265a2…` (101.919 B). Cả 3 report giữ trong kit P4 (`parity270-report-runrun{1,2,3}.json`).

## §2. PAIRS — arm L: KHÔNG ĐẠT bar, KHÔNG tốt hơn K; H1 VẪN MỞ. Đề xuất arm M = J + gaussian

- Arm L = frame-2-no-delay-stride1-minTracked6 (nền J, gate validity 6; preregister P1-270 §1).
  Pooled P4 (phương pháp MỚI, chuẩn hoá 1280×720 — xem §4; n=6 giá trị mỗi level, 2 rep):
  **stab10 18,2543 (sd 1,81, khoảng 16,22–20,86); stab9v 18,3780 (sd 2,32); bal 17,37**.
  Phương pháp CŨ (rect-verify từ .rgb-raw, đối chiếu với 261–269): L pooled stab10 **18,6025**
  (rep1 18,9494; rep2 18,2555). Cả hai phương pháp cùng kết luận.
- Đối chiếu tiêu chí preregister P1-270 §1.3:
  - L ĐẠT bar (pooled stab10 ≤ 15)? **KHÔNG** — 18,25/18,60, cách bar 3,25.
  - L TỐT HƠN K (stab10 ≤ 16,6881 VÀ stab9v ≤ 17,88 VÀ 0 INVALID)? **KHÔNG cả ba**:
    stab10 18,25 > 16,69; stab9v 18,38 > 17,88; **1 INVALID** (bal-t1 rep1, tracked 5/5/4 sau 3 attempt —
    cùng slot bal-t1 như INVALID duy nhất của K ở 269, nhưng tracked còn tệ hơn: K là 6, L là 4).
  - L vs B (pooled): stab10 −0,37 (18,25 vs 18,63 MỚI; −0,61 CŨ: 18,60 vs 19,22), stab9v −0,81,
    bal −3,70 — cải thiện nhỏ, trong nhiễu rep (B lệch rep max 2,95).
  - L vs J: stab10 +1,32, stab9v +0,50 (tệ hơn J); L vs K: +1,57/+0,19 (tệ hơn K).
  - Validity: L 30/31 played valid (rep1 14/15, rep2 16/16) — bằng K 30/31 ở 269, không tốt hơn.
  - FPS: 270 KHÔNG có run sạch nào (off 5,58/10,77/4,69; B rep1 không đọc được off từ log — xem §4);
    pooled FPS sạch 261–270 vẫn **0,93× trên đúng 2 clean run** (261-B rep3 0,85× + 269-B rep1 1,01×).
- **Kết luận: H1 VẪN MỞ.** Gate 6 không tái tạo được lợi của gate 8 (K): L nằm giữa J(5) và K(8) về gate
  nhưng kết quả stab10 gần B hơn J/K → **gate MIN_TRACKED không phải đòn bẩy chính** (hoặc lợi của K ở 269
  một phần là may mắn rep: K sd 3,16, rep1 16,13 / rep2 17,24).
- **Đề xuất arm M (sau L): M = J + gaussian** — nền J (ổn định nhất: sd stab10 1,30, lệch rep 0,14)
  + GAUSSIAN_SMOOTHING=true (G giữ stab9v tốt nhất 17,46). Lý do: L chứng minh đổi gate không đủ;
  trục còn lại chưa kết hợp với J là gaussian/center (G tốt nhất stab9v nhưng stab10 17,99 một mình).
  Phương án dự phòng nếu M không hơn J: quay về J=5 nguyên bản, thử trục khác (không phải gate).
  P1-270 §1.3 nói P1 không tự đề xuất arm M trong đợt này — parent/T1 quyết.

## §3. Headed-parity phía P4 — KHÔNG CHẠY ĐƯỢC (P1 xong muộn); bằng chứng thay thế: rect-verify + means

- Headed-parity pre-DECODE KHÔNG chạy được lần nữa (cùng nguyên nhân cấu trúc như 269): lúc DECODE mở
  08:51:37Z arm L chưa tồn tại (P1 còn setup tới 09:34Z). Kế hoạch chạy SAU khi P1 xong L2 + restore +
  final build cũng KHÔNG kịp: P1 chạy arm thật muộn (B1 09:55–10:00, L1 ~10:01–10:07, B2 ~10:07–10:13,
  L2 10:15–10:23, restore xong ~10:26) — chạy rep P4 (~6 phút) sẽ vượt FREEZE 10:35:51Z.
  **P4 quyết định ưu tiên 3 cờ + recon đầy đủ, không chạy headed-parity P4 đợt này.**
  Kit headed-parity P4 đã chuẩn bị sẵn (run270-p4.sh, probe/compare/merge-270-p4, exp-traj/skip/reseed-270-p4)
  — dùng được nguyên cho đợt 271; script đã có bước khôi phục baseline cuối.
- Bằng chứng thay thế (độc lập, trên dữ liệu tươi của P1):
  - Snapshot đầy đủ 4 rep của P1 vào `snap-p1/` TRƯỚC khi rep2 ghi đè rep1 (B rep1/L rep1 10:06–10:07Z,
    B rep2 10:15:43Z, L rep2 10:24:20Z; B rep1 snapshot md5 khớp byte-identical với
    `headed-parity-runB-retry1/compare-270-p1-results.json` của P1 — `f47b2c82…`).
  - Rect-verify độc lập (script /tmp/rect-verify270.py, đọc .rgb-raw + render tham chiếu):
    MAE-cũ tái tạo file -OLD của P1 cho B rep1 KHỚP TỪNG SỐ tới 4 chữ số (vd none 20,6862;
    stab10-t1 22,6400; static 4,2010) — phương pháp đối chiếu đã kiểm chứng.

## §4. Recon P1 — arm L (means-270-p4.py, 29 run pooled 261–270; khớp P4-269 tới 4 chữ số ở các arm cũ)

- Bảng means pooled (phương pháp MỚI cho 270, CŨ cho 261–269 — TRỘN phương pháp, xem cảnh báo dưới):
  A 20,8142; **B 18,6270** (269: 18,5748 — nhích +0,05 do 270 dùng phương pháp MỚI);
  C 20,7572; D 20,5541; E 20,2561; F 19,0596; G 17,9915; H 19,9425; I 19,6458;
  J 16,9342; K 16,6881 (các arm C–K KHỚP HỆT P4-269 tới 4 chữ số — pipeline recon đã kiểm chứng);
  **L 18,2543**. Tốt nhất stab10: K 16,69; tốt nhất stab9v: G 17,46. KHÔNG arm nào ≤ 15.
- Chi tiết 270 (MỚI): B rep1 stab10 18,25/stab9v 20,73/bal 20,99 (15/15 valid);
  B rep2 19,32/20,69/21,15 (16/16); L rep1 18,60/18,51/18,13 (14/15, bal-t1 INVALID);
  L rep2 17,90/18,25/16,86 (16/16). Lệch rep stab10: L 0,70; B 2,95 (lịch sử).
- **CẢNH BÁO PHƯƠNG PHÁP (quan trọng):** pooled trên TRỘN 2 phương pháp — 261–269 đo bằng phương pháp CŨ
  (sample theo rect thật), 270 đo bằng phương pháp MỚI (chuẩn hoá 1280×720). Độ lệch phương pháp đo được:
  static NEW−OLD ≈ +0,55 (B rep1: 4,7527 vs 4,2010; L rep1: 4,9319 vs 4,3772);
  stab10 NEW−OLD: B rep1 −0,63, L rep1 −0,35, B rep2 −0,23, L rep2 −0,35. So sánh LIÊN-ARM TRONG 270
  (cùng phương pháp MỚI) là sạch; so sánh L với K/J pooled mang sai số phương pháp ~0,3–0,6 — không đủ
  đảo ngược kết luận (L thua K/J 1,3–1,6, lớn hơn sai số). P1 đã chuyển pooled 270 sang file -OLD
  (means-270-p1.py) để so được với 261–269; P4 dùng file MỚI từ snap-p1 vì -OLD chỉ có B rep1.
- **Rect-fix THẤT BẠI — kiểm chứng độc lập (P4 đồng ý với ghi chú của P1 trong means-270-p1.py):**
  verify V1 (2560×1440, rectRaw 1406×791) vs V2 (1920×1080, rectRaw 766×431), cùng arm B main-only:
  static MAE-mới 4,7523 vs 7,3736 (|Δ|=2,62 — tiêu chí P1 là <0,1); MAE-cũ 4,2005 vs 5,5302 (|Δ|=1,33).
  Hầu hết slot: |ΔMAE-mới| ≥ |ΔMAE-cũ| (none 2,74 vs 1,12; bal-t2 4,27 vs 3,32; stab10-t2 8,22 vs 8,54).
  Phương pháp mới KHÔNG khử được phụ thuộc rect — thậm chí nhạy hơn ở static (resample drawImage từ rect
  nhỏ mất chi tiết). Rect thật đợt này: 1406×791 (không đổi so với 268/269); mọi row compare đều ghi
  rect/rectRaw/norm/sampled 640×360. Pooled 271 nên tiếp tục dùng phương pháp CŨ (-OLD) để so sánh liên đợt.
- Static/seek (noise-control, MỚI): static 270 B 4,75/L 4,93 (spread liên-arm 0,18);
  noisy720/d05 rep2 6,23 (269: 5,67); interlaced720/deint0 rep2 3,11 (269: 2,67);
  comb720/deint-d05 rep2 6,59 (269: 6,33), seek1 6,40 / seek2 6,59 / seek3 6,78 (269: 6,05/6,33/6,55).
  Tất cả tăng ~+0,3–0,6 so với 269 — đúng cỡ độ lệch phương pháp, B=L y hệt ở rep2 → KHÔNG phải hồi quy
  sản phẩm. `none` lệch liên-arm do khung lấy mẫu (270 rep1 spread 6,77; rep2 0,00) — đã biết, không phải nhiễu pipeline.
- FPS: B rep1 off KHÔNG đọc được (pattern `off X paints/s` không khớp trong run-B-rep1.log — P4 ghi nhận,
  không bịa số); B rep2 off 5,58 (tỉ lệ 0,44); L rep1 off 10,77 (0,71); L rep2 off 4,69 (1,32).
  Settle: L rep1 overshoot mean 0,378 (tệ nhất đợt); L rep2 0,211.

## §5. Guards — PASS (trừ 2 caveat ghi rõ); guard bundle MỚI: DSS_eF7i

- `npx tsc --noEmit` (apps/web): **rc=0** 09:47:58Z (chậm ~3,7 phút do contention, vẫn pass).
- Parity-test `scripts/parity270-run-test.mjs`: **rc=0, PASS 40 test** 09:48:17Z.
- Playfalse FIX (A): lần 1 fingerprint KHÔNG nổ (09:48:36Z, trigger lệch 1 tick: rebuild ở n=88 thay vì n=89,
  segStartAbs 14910 vs 29870, outsideBy 14960); **chạy lại lần 2: fingerprint CÓ** (09:50:49Z,
  triggerCtxT 15,13 / source 270,6 / segStart 29870 / baseMoi 30040 / outsideBy 170 — y hệt 269) →
  **FIX (A) ĐÃ KIỂM CHỨNG**. Test logic byte-identical với 269 (diff chỉ 3 dòng comment) + code sản phẩm
  không đổi → lần 1 là flake nhạy thời gian (lastDecodeMs 4683 vs 4553), không phải hồi quy.
  Playfalse-AB: **PASS** (09:48:49Z — fix (A) đổi chu kỳ 241 đúng như mô tả).
- Fail-stop: **rc=3 như kỳ vọng** (09:48:49Z; 3 attempt BLOCKED precheck, batch dừng đúng).
- Wide-rederive headed two-stage -12: **20/20 NHƯNG từ file round206 (28/11), KHÔNG phải dữ liệu 270**
  (không có file chrome-*.json nào của đợt 270 trên đĩa — P1 không sinh/không giữ lại; find toàn cây rỗng).
  Caveat: con số 20/20 chỉ chứng minh code tái tính chạy được, không phải số đo 270. Đợt 269 cũng 20/20 —
  parent kiểm tra xem 269 có cùng nguồn fallback không.
- Vite lúc guards: **ĐANG chạy** (pid 200664, vite.m4.config.mjs — của lane khác, P1/P2 đang đo), khác 269
  ("vite không chạy" lúc đó P1 đang giữa 2 run). Không phải lỗi P4.
- **Guard bundle MỚI: `index-DSS_eF7i.js`** (thay QY2RDq0S — đã lỗi thời từ trước đợt 269, quyết (j)-269).
  Lý do: dist live đúng DSS_eF7i (md5 `2fd52e17…`, 1.861.653 B); P1-270 build B/L đều ra DSS_eF7i
  (build270-runB-rep1.log: 1,861.65 kB, build 26,23 s); P2-270 đo âm thanh trên DSS_eF7i ở cả 11 pass
  (bundleName index-DSS_eF7i.js, md5 `2fd52e1706bd`); source consts = baseline sau khôi phục.
  Guards trên đã chạy trên đúng bundle này (tsc/parity-test/playfalse đều dùng source hiện tại).

## §6. Recon P2 — tone/VID/head/clock/volkey/W1' trên dữ liệu TƯƠI (đã bắt 3 bẫy file stale)

- **Bẫy stale (bài học đợt này — P2 tái sinh file muộn, kit copy 269 còn nằm đó):**
  (1) `analyze270-results.txt` + `clock270-results.txt` + `warmup270-results.txt` + `max270-results.txt`
  đều mtime 08:47Z (trước GO) — là bản sao 269 (pan269*, bundle a5iXP8B5, startedZ 03:33Z).
  P4 KHÔNG dùng chúng; clock tính lại từ pan270 JSON tươi (dưới).
  (2) Volkey run2–8: lần đọc 09:54Z vẫn là bản sao 269 (P2 tái sinh 09:55–10:08Z). Phát hiện nhờ
  đối chiếu với analyze txt tươi của P2 (run2 P2: 0,166 vs P4-lần-1: 0,1630) → **chạy lại toàn bộ 10:14:58Z**
  trên file tươi (out-r2). (3) Kfvol xcheck JSONs: lần đọc 10:04Z là bản sao 269 (startedZ 04:01–04:03Z);
  P2 tái sinh 10:09–10:12Z → **chạy lại 10:14:58Z** (out-r2). File out lần-1 giữ lại làm bằng chứng bẫy.
- **Tone: 0/56 vượt 0,055 dB, max 0,054786 dB** (lan d, stereo-mp3-steps, pan −0,5) — ĐẠT nhưng SÁT ngưỡng:
  biên chỉ 0,000214 dB; **vượt đường hành động 0,053 dB**. So 269: max 0,046882. Gồm cửa sổ đầu: 1/64 vượt,
  max 0,095087. Top-5 toàn pan −0,5 mp3 (0,0548/0,0476/0,0467/0,0465/0,0462) — cùng họ ô như 269, chỉ cao hơn.
- **VID: 0/28 vượt 0,12 dB, max 0,076108 dB** (lan b) — ĐẠT. So 269: max 0,065060.
- **Vid head: 1/4 SẠCH (chuỗi 1 → 0)** — chỉ lan b đạt (+0,0183); a −0,4134, c −0,1938, d −0,1380 (ngưỡng 0,05).
  Nguyên nhân: đồng hồ vid chạy chậm 0,46–0,55× đợt này (xem clock) kéo transient tấn công (attack) vào cửa
  sổ đầu định nghĩa theo wall-time [0,4s, 1,0s); phương pháp theo cell pan −1 còn tệ hơn (−1,30 đến −1,53 dB).
  VID ngoài cửa sổ đầu vẫn 0/28 ĐẠT → đây là artifact đồng hồ chậm, không phải lỗi tone — parent phán
  head có tính vào verdict sạch không.
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max-ngoài-cửa-sổ-đầu 0,1309–0,1663 dB** (run1 0,1519; run2 0,1663;
  run3 0,1316; run4 0,1371; run5 0,1427; run6 0,1370; run7 0,1309; run8 0,1350; max toàn đợt 0,1663).
  Đối chiếu với analyze txt tươi của P2: khớp tới 4 chữ số mọi run (vd run2 0,1663 vs 0,166).
- **W1' (kfvol): 4/4 ĐẠT, max |v2| 0,0267 dB** (run1 0,0262; run2 0,0267; run3 0,0244; run4 0,0258) —
  chuỗi ≤0,0315 dB tiếp tục (2 → 3). Max 5 cửa sổ (v1): 0,0472/0,0244/0,0553/0,0229 — khớp P2 tới 4 chữ số.
  W1-head v2: −0,0506..+0,0352. startedZ kfvol tươi 10:08:36–10:11:59Z, warmup 367/373/373/413.
- **Đồng hồ: 1/44 case ≥0,90×; 0/11 pass trọn 4/4 — KHÔNG ĐẠT chuẩn (ii)**, tệ hẳn so với 269 (12/44, 2 pass
  trọn). Tốc độ điển hình 0,40–0,65× (chỉ 1 case 0,92×: q3 sweep). Nguyên nhân: CPU contention — 8 lane chạy
  chồng trên VM 1,5 CPU (P1 B rep9 + N2a + P2 11 pass + T8 O8 cùng lúc; loadavg 9,19 lúc P1 B1 lên).
- Sweep dropout thực [0, 0, 0, 0] (thô [2, 1, 0, 1]).

## §7. DECODE — hợp 3 lần quét: 76 unique − 21 file P3 = 55 = 51 F + 4 caveat → đề xuất 219 → 270

- Phạm vi từng lần quét (cùng cửa S1/G1/D1a, epoch §0):
  - P3 (09:36:28Z, 260.070 file, khoảng đóng [a,b]): S1 41 + G1 13 + D1a 28 = 76 distinct.
    P3 tự đề xuất 51 F (S1 38 + G1 3 + D1a 10) + 4 daemon-caveat (LIMITS P3-270 §13.2).
  - T4 (09:50Z, scan-windows-270-out.txt): S1 hid 10/birth 39; G1 hid 5/birth 7; D1a hid 25/birth 20;
    74 distinct; repo-1 mtime = 0 mọi cửa.
  - P4 (09:58–10:00Z, decode-scan270.py, khoảng nửa-mở [a,b), trừ P3/P4): S1 mtime 39/birth 41;
    G1 mtime 3/birth 4; D1 mtime 9/birth 4; repo-1 0; dist 0; 32 distinct.
- **Hợp (union) do P4 tính độc lập từ 3 file out: 76 file** (P3 76, T4 74, P4 32; P3-only 2, T4-only 0,
  P4-only 0 — quét của P3 là siêu tập). Trừ 21 file của chính P3 (driver/probe/audio-probe JSON/conc/
  SAMPLER/early-rate/smoke — thiết bị đo) → **55 file**.
  Breakdown 55: T4 32, P1 16, T10 2, T01 2, T56 1, T8 1, round265-t9 1 (b2-spikes.log).
- Caveat 0 F (4 file, theo tiền lệ 269 replay-watch-269.log + bài học 7-264 — log daemon append liên tục,
  mtime luôn là "hiện tại" nên thoát quét mtime): T4 poll-t4.log + chain-t4.log + phase-gate-270.log
  (birth 08:55:37Z, append tới 09:59:29Z) + T9 b2-spikes.log (round265-t9, loadavg, append tới 09:59:38Z).
  → **51 F**. Nếu parent tính cả 4 caveat → 55 F → 274; nếu loại toàn bộ G1 → 48 F → 267.
- **Đề xuất: DECODE 219 → 270 (51 F)** — khớp đúng đề xuất của P3 (§13.2: 51 F).
  P3-only 2 file (chỉ quét 09:36Z của P3 bắt được, do mtime trôi khỏi cửa trước khi T4/P4 quét):
  `round265-t9/b2-spikes.log` (mtime 09:32:56 lúc P3 quét) + `round270-t10/wait-threads-270.log`
  (mtime 09:18:45 lúc P3 quét) — mẫu "file bị viết lại sau quét" (tiền lệ F-268-T56-2).
  Repo-1: 0 file đổi trong mọi cửa (lần đầu không có sửa source trong cửa DECODE).
  P2/P4/T5/T7: 0 file mọi cửa. T10: 2 file (wait-threads + xcheck-270-t10-anchor.txt).

## §8. Ghi chú cho parent/T10 (quyết ở §14.2 aggregate — P4 không tự quyết)

- (a) N2a #71 HOLD UNMET 55/56 (như #70). (b) Arm L KHÔNG ĐẠT bar, KHÔNG tốt hơn K; H1 VẪN MỞ;
  đề xuất arm M = J + gaussian (parent/T1 quyết). (c) Rect-fix THẤT BẠI (kiểm chứng độc lập V1/V2);
  pooled 271 nên dùng phương pháp CŨ. (d) Headed-parity P4 KHÔNG chạy được đợt này (P1 xong 10:23–10:26Z,
  quá muộn so với FREEZE); kit đã sẵn cho 271. (e) Tone ĐẠT nhưng max 0,054786 dB vượt đường hành động
  0,053; head 1/4 (chuỗi 1→0) do đồng hồ chậm — parent phán có tính vào verdict sạch không.
  (f) Đồng hồ 1/44, 0/11 full — KHÔNG ĐẠT chuẩn (ii), tệ nhất kể từ khi đo (contention).
  (g) DECODE đề xuất 219 → 270 (51 F) — khớp P3; phương án 55 F → 274 nếu tính 4 caveat.
  (h) Guard bundle mới DSS_eF7i (thay QY2RDq0S). (i) Wide 20/20 chỉ từ file round206 — không phải số 270.
  (j) P4 không stage/chạm gì ngoài kit P4 + LIMITS + paths; 6 file polish Giai đoạn 1 + 3 file chờ push #12
  do T10 xử lý (không thuộc P4).

## §9. File nộp (3 cờ)

- LIMITS này: `docs/PHASE9_ROUND270_P4_LIMITS.md` (xem footer md5/size sau khi chốt).
- `.done`: `docs/PHASE9_ROUND270_P4_LIMITS.md.done` (0 byte, tạo SAU lần sửa LIMITS cuối).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round270-p4.txt` (NUL-delimited, text only):
  LIMITS + `scripts/parity270-run.mjs` + `scripts/parity270-run-test.mjs` +
  `scripts/playfalse270-run.mjs` + `scripts/playfalse-trigger270.test.ts`.
- Bằng chứng trong kit P4 (`hidden_files/round270-p4/`): parity270-report-runrun{1,2,3}.json;
  snap-p1/ (8 file compare/probe/seek/exp-traj B/L rep1/rep2); scratch/means-270-p4.py + out;
  tone270-p4.py/out, volkey270-p4.py/out-r2, kfvol270-p4.py/out-r2 (out lần-1 stale giữ làm bằng chứng bẫy);
  decode-scan270.py/out + decode-union270.txt + birth-scan270-all.txt; gate-run270.sh/check-gate270.sh/gate270.sh.
