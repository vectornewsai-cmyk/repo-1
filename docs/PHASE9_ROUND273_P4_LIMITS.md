# PHASE9_ROUND273_P4_LIMITS — P4-273 (N2a / PAIRS / headed-parity / DECODE-đối-chiếu / recon)

Đợt 273 mở 02:35:51Z 11/12/2026 (09:35:51 +07); hạn cứng 05:35:51Z (12:35:51 +07); FREEZE ~04:35:51Z. P4 nộp TRƯỚC FREEZE (file này ~04:20Z). Boot lúc mở đợt: #258 (btime 1796956433 = 02:33:53Z, boot_id `2829eaa7-51b5-47e1-ab3e-5c26264d4920`); **reboot #78 (#258→#259, btime 1796958386 = 03:06:26Z, boot_id `efb47299-e6c6-48f7-a056-dc5761fff48d` — kiểm trực tiếp `/proc/sys/kernel/random/boot_id` + `/proc/stat` btime lúc 03:19Z) TRONG đợt, trong cửa DECODE S1** — xem §6. /tmp WIPE #24 sau #77 + WIPE #25 sau #78 — LIMITS này viết TRỰC TIẾP sang docs/, KHÔNG nháp /tmp. Neo: aggregate 272 96.674 B / md5 `d112fe09`, parent §14.2-272 (d)/(e)/(q). (q) parent-272 = 77. KHÔNG push, KHÔNG release/tag, KHÔNG code giả/mock. Gate CLEAR kiểm trước mỗi lần ghi file chung (check-gate273.sh: DECODE vắng + W1 vắng ×3 đường; lần cuối 04:18:17Z). Kit P4: `hidden_files/round273-p4/`.

**Tóm tắt một dòng:** N2a #74 HOLD UNMET 55/56 (giống hệt #70–#73, chỉ fail artifact-440); arm O pooled stab10 **16,57 — tốt nhất từ trước tới nay nhưng KHÔNG ĐẠT bar ≤15 → H1 VẪN MỞ**; DECODE hợp 3 lane = 695 file unique, đề xuất **1 F** (P1 build/test trong S1, tính theo nguyên nhân — xem §6, parent quyết định nghĩa S1); recon P2 tươi: tone ĐẠT 0/56 (chuỗi 26→27), volkey 8/8, W1' 4/4, đồng hồ KHÔNG ĐẠT 4/44; yên #137 = 0 lượt hợp lệ.

## §1. N2a #74 — HOLD UNMET 55/56 (xong 02:44Z, boot #258, trước reboot #78)

- 3 run `scripts/parity273-run.mjs` (sed từ bản 272, gate CLEAR trước mỗi lần ghi repo): run1 02:42:54Z, run2 02:43:55Z, run3 02:44:37Z; mỗi report 101.919 B.
- Cả 3 đều **55/56 ĐẠT, noted 11, chỉ fail N2a-pitch-artifact-440** (worst_err_st 0,398; worst_AM_depth 0,534 — giống hệt #70/#71/#72/#73). 3 report chỉ khác `generatedAt` + 4 giá trị `ffmpeg_audio_only_decode_s` (timing noise); verdicts giống hệt.
- Reports (kit `round273-p4/`): `parity273-report-run1.json` md5 `8cb642160387d0045586b72bac072a7e`, run2 `f2aed81e854226be5f5a843bc806aa43`, run3 `796baa84033751d07d5623130d8b9e35`.
- Repo scripts mới (sed từ bản 272): `scripts/parity273-run.mjs`, `parity273-run-test.mjs`, `playfalse273-run.mjs`, `playfalse-trigger273.test.ts`.

## §2. Guards (xong ~02:49Z, boot #258)

- **tsc rc=0** (từ `apps/web`, log 0 B). **parity-test 40 PASS.** **Playfalse FIX (A) đã kiểm chứng** (fingerprint CÓ). **fail-stop rc=3** như kỳ vọng.
- **wide-rederive 20/20** — NHƯNG từ file round206 duy nhất (`chrome-2026-11-28T11-49-11-642Z.json`, −12 maxAM=0,240, max|errSt|=0,030) — KHÔNG phải dữ liệu 273 (caveat như 270/271/272: wide-rederive chỉ chứng minh script chạy được, không chứng minh gì về đợt 273).

## §3. W1 (T4) — 3 attempt đều KHÔNG hợp lệ, yên #137 = 0 lượt

- W1-ACTIVE lên 02:50:02Z. Attempt1 xong 02:53:54Z, tickCost median 77,0 ms; attempt2 xong 02:58:04Z, median 73,0 ms; attempt3 xong 03:02:13Z, median 71,0 ms — cả 3 đều >60 ms nên KHÔNG hợp lệ (poller log T4 03:02:36Z: "DA HET 3 ATTEMPT/DT, khong co luot hop le - thoat poller"). P3 smoke lần 1 dừng 02:51:06Z vì W1-ACTIVE.
- Gate BLOCKED trong lúc W1 chạy — P4 không ghi gì trong thời gian đó. **Yên #137 = 0 lượt hợp lệ.**
- P2 tự báo **F-273-P2-1**: 39 file trong cửa W1 att1 (GATE ĐỎ 1 lần 02:50:02Z, P2 phát hiện muộn 02:54Z, dừng mọi ghi ngay) — xem LIMITS P2 §0/§8.2.4 (P2 chưa .done lúc P4 đóng).

## §4. PAIRS / pooled — arm O (K + mid-res 256×144), OLD-method, means-273-p4.py v2

- Preregister P1 (~03:00Z): arm O = K + mid-res 256×144 (shift 24/block 40×36; cờ `STABILIZE_MIDRES_O` mặc định false; bench 128×72 median 2,3 ms vs 256×144 median 26,6 ms, ~11,6×, dưới budget 33 ms). Tiêu chí: O ĐẠT bar nếu pooled stab10 ≤15 VÀ INVALID ≤1; O TỐT HƠN K nếu pooled stab10 <16,69 VÀ stab9v ≤18,19 VÀ INVALID ≤1; O BÁC nếu pooled stab10 ≥16,69. Neo: B 18,46 (n=30); J 16,93; K 16,69; L 18,60; M 17,01; N 18,44; stab9v B 18,24 / J 17,88 / K 18,19 / M 16,58 / N 16,45. Trục gaussian ĐÃ CẠN.
- P1 chạy: B rep1 (B-verify, bundle DA3R7cKv, 03:44:42Z) → O rep1 all (03:45:44–03:53:23Z) → O rep2 main-only (03:53–03:58:46Z). P1 LIMITS đã .done 04:10:07Z (26.373 B).
- Snapshot P4 (`round273-p4/snap-p1/`, md5 đã đối chiếu với gốc): O rep1 (compare NEW `39040956…`, OLD `fe631699…`, probe `ac9a3e16…`, seek `51a2fd3f…`), O rep2 (compare NEW `1f870006…`), B rep1 (compare NEW `f7957172…`). Lưu ý bài học F-272-P4-3: snapshot rep1 TRƯỚC khi rep2 ghi đè (rep1 đã được đổi tên thành `headed-parity-runO-retry1` khi rep2 xong).
- means-273-p4.py ĐÃ REBUILD ĐÚNG từ means-272-p4.py (bản sed ban đầu SAI: RUNS chứa N-273 không tồn tại, thiếu O, thiếu 272; đã sửa): RUNS gồm 261–271 như cũ + ("272","B",1/2), ("272","N",1/2) đọc từ `round272-p4/snap-p1` + ("273","B",1), ("273","O",1/2) đọc từ snap-p1 273; ARMNAME thêm O; mt=8 cho ("272","N") và ("273","O"); FPS thêm clean273 + tổng gồm 273. Output `scratch/means273-p4-out.txt` (v2, 04:04:25Z, exit 0).

### §4.1 Arm O — pooled

- **O pooled: stab10 16,57 (sd 2,05; khoảng 13,11–18,63; n=6), stab9v 16,98 (sd 2,86), bal 17,14, none 7,77.** Tốt nhất stab10 từ trước tới nay (O 16,57 < K 16,69 đúng 0,12) nhưng **KHÔNG ĐẠT bar ≤15 → H1 VẪN MỞ**.
- O rep1: stab10 17,22 (15,24/17,79/18,63), stab15 17,99, stab21 15,20, stab9v 16,80, bal 16,81, none 13,59; FPS off 11,47 SAP (loại); rfMean stab 128,46 ms; validity 15/16 (1 INVALID: shaky1080/bal tracked=6); settle 5 exact/11 stable; probe when 03:51:00Z.
- O rep2: stab10 15,91 (17,80/16,83/13,11), stab15 17,59, stab21 17,95, stab9v 17,15, bal 17,47, none 1,95; FPS off 17,62 SAP (loại, sát ngưỡng 18); rfMean 173,31 ms; validity 15/15; settle 1 exact/14 stable; probe when 03:57:35Z. Spread rep1↔rep2 = 1,30 (nhỏ hơn N 4,15; tương đương K 1,11).
- Validity O tổng: **1 INVALID / 31 played** → thỏa tiêu chí "INVALID ≤1"; stab10 <16,69 ✓; stab9v ≤18,19 ✓ → theo tiêu chí preregister, O đủ điều kiện "TỐT HƠN K" (danh nghĩa), nhưng chênh 0,12 nằm trong nhiễu (sd 2,05; spread rep 1,30) và vẫn cách bar 1,57 — parent quyết diễn giải. P1 §4.1 đồng ý: "hiệu ứng nhỏ hơn noise liên-rep; độ phân giải ước lượng không phải nút thắt chính; trục estimator cạn".
- Diffs (stab10 pooled): O−K −0,12; O−M −0,45; O−J −0,37; O−N −1,88; O−B −1,71 (P4) / −1,74 (P1 — do pooled B khác nhau, xem §4.2). O−K stab9v −1,22; O−N stab10 −1,88.
- **Đối chiếu độc lập P1:** means-273-p1-out.txt cho O pooled stab10 16,57 (sd 2,05, n=6), stab9v 16,98, bal 17,14, none 7,77; O rep1 17,22 / rep2 15,91 — **KHỚP TUYỆT ĐỐI với P4 tới 2 chữ số thập phân** (P1: "stab10 4 chu so: 16,5668"). Pooled O là số đã double-validated.

### §4.2 B đối chứng + pooled B (chênh nhỏ giữa P1/P4 — đã rõ nguyên nhân)

- 273-B rep1: stab10 16,76 (18,77/16,30/15,21), stab15 14,67, stab21 17,13, stab9v 16,18, bal 20,60 (cao bất thường vs neo B bal 18,35), none 13,59; FPS off 24,46 SẠCH, tỉ lệ 0,41; validity 15/15; settle 4/11; static 2,0371 (khớp neo cứng 2,037). Bundle staging `index-DA3R7cKv.js` 1.861.794 B md5 `2ae285d9c9916a07b478cbd5914fb3ab` — TRÙNG bundle tone đã đo (§7) và dist/ lúc mở đợt. P1 §4.2 khớp từng số.
- Pooled B: **P4 18,27 (sd 3,01, n=33) vs P1 18,31 (sd 3,33, n=33)** — chênh 0,04, nguyên nhân đã xác minh: tập rep B khác nhau 2 rep — P4 gồm B rep1/rep2 đợt 270, P1 gồm B rep1/rep2 đợt 271 (cùng n=33, cùng khoảng 12,20–25,26; stab9v P4 18,66 vs P1 18,05; bal P4 19,14 vs P1 18,56; none P4 10,00 vs P1 6,44). B chỉ là arm đối chứng, chênh này không đổi bất kỳ verdict nào; T10/parent chọn một tập rep chuẩn cho các đợt sau. P4 dùng số của mình làm chính (18,27), ghi số P1 làm đối chiếu.
- Arm khác (khớp neo): K 16,69; M 17,01; N 18,44; L 18,60; J 16,93. Tốt nhất stab9v: N 16,45.
- Rect-fix (a'): static O rep1 2,0371 / O rep2 2,04 / B rep1 2,0375 — neo 2,037 giữ nguyên; control slots O rep1 khớp N rep1 tới 2 chữ số (noisy720/d05 5,77; noisy1080/d05 4,74; comb720/deint-d05 6,38) — pipeline đo ổn định, phép đo O hợp lệ (P1 §4.3).
- **Caveat manifest (QUAN TRỌNG):** probe JSON của P1 KHÔNG chứa key `midresO` (top keys đã kiểm: when/window/playhead/labelMode/blurHalf/estimateMode/stride/center/gaussian/windowH/noDelay/stride1/fullres/phase/...; `'midresO' not in json`) dù `probe-273-p1-parity.mjs` dòng 660 có `midresO: MIDRES_O` trong buildManifest — merge script làm rơi key (P1 §4.4 xác nhận: merge-273-p1.mjs dòng 55 danh sách field cố định KHÔNG gồm midresO). Bằng chứng flag O bật trong lúc chạy: `run-O-rep1.log` dòng 1 (`midresO=true`) + dòng 29 (`722:export const STABILIZE_MIDRES_O = true;`). Phép đo O vẫn hợp lệ (control slots khớp N), nhưng manifest đã merge thiếu trường — P1 tự xác nhận, T10 ghi nhận.
- Caveat settle: overshoot O rep1/rep2 mean 0,204/0,196 (gấp ~2,4× B-273 0,085) — tick chậm (~128–173 ms) làm playhead vượt target nhiều hơn trước khi pause; snapshot vẫn settle exact/stable, 0 budget/unknown, nhưng số đo O mang nhiễu settle lớn hơn các arm trước (P1 §4.1).

### §4.3 FPS

- FPS sạch đợt 273: **1 run sạch (B rep1, 0,41) — KHÔNG ĐẠT 1,00×**. Tổng (261–273): **6 run sạch, mean 0,67** (0,85 + 1,01 + 0,67 + 0,66 + 0,39 + 0,41; khớp phép đếm trực tiếp từ các dòng SẠCH).
- O rep1 FPS off 11,47 SAP (loại); O rep2 17,62 SAP (loại, sát ngưỡng 18).

## §5. Headed-parity P4 run O — KHÔNG CHẠY (quyết định có ghi rõ lý do)

- Scripts ĐÃ SẴN, syntax OK (`bash -n` / `node --check`): `run273-p4.sh` + `run273-p4-norestore.sh` đã thêm case O (MODE=frame, STRIDE=2, CENTER=false, GAUSSIAN=false, WINDOW_H=false, NO_DELAY=true, STRIDE1=true, FULLRES=false, MIN_TRACKED=8, MIDRES_O=true), flip + verify `STABILIZE_MIDRES_O`, env `P1_273_MIDRES_O` ở cả 2 lần gọi probe, nhánh compare-seek O; `probe-273-p4-parity.mjs` đã thêm `const MIDRES_O` + `midresO` trong manifest; `compare-273-p4-seek-runO.mjs` đã tạo từ runN (5 ref runO, 0 runN); khôi phục baseline trong run273-p4.sh đã bổ sung `STABILIZE_MIDRES_O` vào vòng lặp restore + grep verify.
- KHÔNG CHẠY vì 3 lý do, quyết lúc 04:11Z: (1) P2 vẫn đang chạy headed Chrome (volkey run8 lúc 04:10Z, rồi kfvol 4 run tới 04:14Z, rồi render rvk273 tới 04:15Z) — chạy headed song song sẽ nhiễm cả phép đo P2 lẫn phép đo của mình; (2) pooled O đã được double-validated (P1 means vs P4 means khớp tuyệt đối tới 2 chữ số, §4.1) — giá trị biên của một run headed P4 nữa là thấp; (3) FREEZE 04:35Z — một run all ~8 phút sau khi P2 xong (~04:16Z) sẽ đẩy việc viết LIMITS + nộp 3 cờ sát FREEZE. Tiền lệ đợt 272: P4 cũng không chạy headed-parity khi dữ liệu P1 đã đủ. Scripts sẵn sàng cho đợt 274 nếu parent yêu cầu run độc lập.

## §6. DECODE 273 — GO THẬT 03:40:34Z; hợp 3 lane = 695 file; đề xuất 1 F (parent quyết định nghĩa S1)

### §6.1 Cửa + GO (P4 xác định từ log P3 + marker stat trực tiếp; P3 là authority — đối chiếu sau)

- Marker smoke birth **1796958307 = 03:05:07Z** (cả 2 đường HF + repo-1). Smoke JSON mtime **1796958587 = 03:09:47Z**; smoke exit 03:10:47Z.
- **Bẫy GO GIẢ tái diễn (bài học (p)(14)-272 áp dụng thành công):** marker vắng lúc kiểm 03:11:08Z, nhưng xuất hiện lại trước 03:12:25Z — driver đặt lại marker **1796958686 = 03:11:26Z** (khoảng trống ~39 s: 03:10:47–03:11:26Z). Xác nhận 2 lần cách 60 s đã bắt đúng bẫy.
- Driver 5/5 OK att1: long 03:16:23Z, a 03:23:29Z, b 03:29:52Z, c 03:35:44Z, d 03:40:34Z; "ket thuc binh thuong"; dòng "(trap,...)" trong nohup.out chỉ là handler EXIT chung. **GO THẬT 03:40:34Z = 1796960434**. Xác nhận lần 1 marker vắng 03:41:22Z, lần 2 vắng 03:42:56Z (>60 s), gate CLEAR.
- Cửa P4 (marker-based, như 272): S1 whole-phase [1796958307, 1796958686); S1a [1796958307, 1796958587); G1 [1796958587, 1796958686); D1 [1796958686, 1796960434). **Reboot #78 (03:06:26Z) NẰM TRONG S1**, không trong D1.

### §6.2 Scan P4 (03:46:40–03:48:07Z, gate-run, exit 0; 291.446 file)

- Script `scratch/decode-scan273.py` (W đã sửa sang epoch 273; header comment cũ sai giờ đã sửa; syntax OK), output `scratch/decode-scan273-out.txt`, dump `scratch/birth-scan273-all.txt` (43.527.501 B, 291.446 dòng).
- Kết quả (trừ P3/P4, trừ node_modules): **S1a mtime hidden_files 671 file** = P1 670 + T7 1; **G1 mtime 1 file** (T56); **D1 mtime 0 file**; **dist 0 file**; repo-1 mtime 0 file mọi cửa; S1 birth repo-1: 1 file (T2 LIMITS).
- Chi tiết S1a 671 file: P1 `dist273-bverify/` 323 file (03:05:11–03:05:13Z, build B-verify); P1 `tone/web/dist/` 323 file (03:05:39Z, build tone); P1 `test-cjs/` 21 file (mtime 03:06:09–03:06:52Z, birth 03:06:09–03:06:21Z); `build273-bverify.log` (birth 03:04:38Z — build BẮT ĐẦU TRƯỚC marker, mtime 03:05:13Z); `run-tests273.sh` (mtime 03:06:02Z); `tests273.log` (1 file); T7 `waiter273.log` (mtime 03:07:00Z, birth 02:48:19Z — append log waiter). G1: T56 `t5-postboot-poll0-efb47299.log` (03:11:22Z, birth=mtime — log poll postboot sau reboot #78). S1-birth repo-1: `docs/PHASE9_ROUND273_T2_LIMITS.md` (birth 03:05:33Z, mtime 03:47:07Z — xem §6.4, T2 tự báo).

### §6.3 Hợp 3 lane (decode-union273.py, W đã sửa sang epoch 273 marker-based; chạy 04:07:29Z)

- P3 scan (03:53:47Z, 269.021 file): S1 2 / G1 5 / D1a 18 file. T4 scan: 21 file unique. P4 scan: 694 file unique.
- **HỢP: 695 file unique** (owner: round273-p1 672, round273-p3 20, round273-t56 1, round273-t7 1, repo-1 1; theo cửa: S1 675 / G1 5 / D1 18 — file có thể ở 2 cửa kề do P3 dùng khoảng ĐÓNG).
- P3-only: 1 file (`round273-p3/conc273-d.log` — birth=mtime=03:40:34Z = đúng giây GO; P3 khoảng đóng tính, P4 nửa-mở loại — cùng mẫu 271/272, parent đã xử lý tiền lệ). T4-only: 0. P4-only: 673 (672 P1 + 1 T2 LIMITS).
- Trừ 20 file của chính P3 (thiết bị đo: driver/probe/audio-probe JSON/conc/SAMPLER/early-rate/smoke) → **675 file không phải P3**: P1 672 + T56 1 + T7 1 + T2 1.

### §6.4 Phân tích từng nhóm (đề xuất F — parent quyết)

- **P1 — 672 file trong S1a (03:05:11–03:06:52Z): MỘT vi phạm kỷ luật theo nguyên nhân.** Timeline: build B-verify bắt đầu 03:04:38Z (TRƯỚC marker 03:05:07Z 29 s); copy dist273-bverify 03:05:11–13Z (sau marker 4–6 s); tone build 03:05:39Z; test run 03:06:02–52Z — tất cả trước reboot #78 (03:06:26Z giết mọi tiến trình; riêng test-cjs mtime tới 03:06:52Z là file ghi trước reboot? — mtime 03:06:52Z SAU reboot 03:06:26Z: cần lưu ý, có thể do clock/file flush, P1 giải thích thêm). P1 khởi động lại sau reboot, waiter `wait-decode273b` bắt đầu 03:07:49Z, thấy marker HIỆN, quan sát vắng 03:10:49Z + 03:11:09Z (chỉ 2/3, KHÔNG tuyên GO — đúng), rồi vắng 03:40:51/03:41:11/03:41:31Z (3/3, debounce 60 s) → GO-THẬT 03:41:31Z. Waiter P1 hành xử ĐÚNG sau reboot; vi phạm nằm ở pipeline build/test trước reboot chạy xuyên qua lúc marker lên mà không gate-check (PREREG P1 §3.4 chỉ gate-check cho ghi repo-1, không cho build trong kit). **P4 đề xuất: tính 1 F cho cả nhóm (theo nguyên nhân, KHÔNG đếm 672 F riêng lẻ — đếm theo file sẽ cho DECODE 292→964, vô nghĩa và sai ý đồ kỷ luật).** Nếu parent bác cách đếm theo nguyên nhân thì số file thô là 672, ghi rõ tại đây để parent chọn.
- **T56 — 1 file trong G1 (`t5-postboot-poll0-efb47299.log`, 03:11:22Z, birth=mtime): caveat 0 F.** Log poll postboot tự động sau reboot #78 (daemon, không ghi tay) — cùng mẫu tiền lệ poller-log 271 / b2-spikes.log 270 (daemon tự log sau resume do reboot ép buộc ≠ lane ghi tay). Khác F-260-T7-1 (ghi tay của lane không kiểm gate) và khác F-272-T56-1 (file sinh TRƯỚC cửa 79 s rồi ghi trong cửa — ở đây sinh TRONG cửa do reboot, không có ý định ghi trong cửa).
- **T7 — 1 file trong S1a (`waiter273.log`, mtime 03:07:00Z, birth 02:48:19Z): caveat 0 F.** Log waiter append liên tục (daemon-like), không bằng chứng ghi TAY trong cửa — theo quy tắc daemon-caveat đứng (chỉ tính nếu có bằng chứng ghi tay).
- **T2 — 1 file, birth trong S1a (`docs/PHASE9_ROUND273_T2_LIMITS.md`, birth 03:05:33Z, mtime 03:47:07Z): T2 TỰ BÁO, parent quyết có tính F hay không.** T2 §5: bản đầu mtime 03:05:33.540Z, 26 s SAU khi cửa mở 03:05:07.514Z — lệnh ghi đang bay lúc cửa mở; nội dung đã kiểm chứng xong TRƯỚC khi cửa mở (truy vấn 02:41–03:02Z, gate CLEAR lúc bắt đầu ghi); T2 không ghi thêm gì trong lúc cửa mở; bản sửa chỉ viết SAU khi cửa đóng. T2 đề xuất ghi nhận là đính chính thủ tục (cùng mẫu (p)(2)-272 về .done đảo thứ tự). P4 đồng ý đây là tự báo trung thực, KHÔNG phải vi phạm giấu giếm; parent quyết: nếu tính F thì DECODE +1 nữa (294), nếu không thì giữ 293.
- **Tranh cãi định nghĩa S1 — ĐIỂM QUAN TRỌNG NHẤT cho parent:** P3 và T4 đều dùng S1 HẸP (att2-only, từ 03:07:45Z — smoke att2 trên boot #259; att1 03:05:07Z chết theo reboot #78, KHÔNG có JSON nên P3 coi như không đo). P4 dùng S1 marker-based (từ 03:05:07Z, như 272 — marker đã lên, smoke att1 đã chạy phase 1 xuôi + phase 2 bắt đầu trước khi reboot giết). **Dưới định nghĩa P3/T4: 0 F (DECODE giữ 292)** — 672 file P1 nằm ngoài S1 hẹp; chỉ còn T56 G1 (caveat) + T2 birth (T2 tự báo). **Dưới định nghĩa P4: 1 F (DECODE 292→293)** (chưa tính T2). P4 giữ định nghĩa marker-based vì: (a) tiền lệ 272 — S1 bắt đầu từ lúc marker lên, không từ lúc JSON xong; (b) marker v1 đã lên 03:05:07Z và P1 đã viết trong lúc marker hiện — đó chính là điều kỷ luật DECODE cấm, bất kể att1 có ra JSON hay không; (c) att1 đã đo được một phần (phase 1 xuôi, phase 2 bắt đầu) — dữ liệu bị mất do reboot không làm cho cửa đo biến mất. Parent/T10 quyết định nghĩa nào; P4 đã trình cả hai con số.
- D1: 0 file ngoài P3 (18 file D1 đều là file P3). G1 ngoài T56: 4 file đều là P3 (driver log birth, smoke JSON biên, nohup, smoke probe log mtime) — thiết bị đo.

### §6.5 Đề xuất DECODE 273 (tóm tắt)

- **Đề xuất chính (P4): DECODE 292 → 293 (1 F: F-273-P1-1, build/test trong S1).** T56 + T7 caveat 0 F. T2 tự báo — parent quyết thêm hay không (294 nếu tính). Số file thô trong hợp: 695 unique (P3 20 + P1 672 + T56 1 + T7 1 + T2 1).
- Nếu parent theo định nghĩa S1 hẹp của P3/T4: DECODE giữ 292 (0 F), chỉ ghi nhận T2 tự báo + T56 caveat.

## §7. Recon P2 (tươi — đo lại từ dữ kiện 273, KHÔNG dùng số cũ)

Lưu ý: P2 LIMITS chưa .done lúc P4 đóng (bản nháp 31.336 B, mtime 04:03:53Z; §3 volkey/kfvol vẫn "(điền sau)"); recon dưới đây đọc dữ kiện tươi TRỰC TIẾP từ kit P2, không chờ LIMITS P2. P2 chạy pan song song với P1 O rep2 (cạnh tranh CPU/Chrome) — ghi caveat tải.

### §7.1 Tone / VID (tone273-p4.py, từ pan273{a-d,q1-q7}-results.json tươi; pass a startedZ 03:46:23Z)

- **TONE ngoài cửa sổ đầu: 0/56 vượt 0,055, max CHÍNH XÁC 0,048223 dB** (pass d, stereo-wav-steps, pan −0,5) → **TONE ĐẠT, chuỗi 26 → 27.** Top: d wav-steps −0,5 +0,048223; c mp3-steps −0,5 +0,047342; b mp3-steps −0,5 +0,047268; d wav-steps −0,5 +0,046280; b mp3-steps −0,5 +0,045917. Gồm cửa sổ đầu: 0/64, max 0,048223.
- **VID ngoài cửa sổ đầu: 0/28 vượt 0,12, max 0,074323 dB** (pass c, vid-mp4-steps-long, pan 0, −0,074323) → VID ĐẠT. Gồm cửa sổ đầu: 0/32, max 0,087870.
- VID cửa sổ đầu từng pass (ngưỡng chuỗi 0,05): a −0,012539 (ĐẠT); **b −0,087870 (VƯỢT)**; c +0,030765 (ĐẠT); d +0,023074 (ĐẠT) — 1/4 pass vượt ở cửa sổ đầu, ghi nhận (không đổi verdict tone ngoài cửa sổ đầu).
- SWEEP dropout thực [0, 0, 0, 0] (thô [0, 1, 0, 0]) — không có dropout thực.
- Bundle tone: `index-DA3R7cKv.js` md5 `2ae285d9c9916a07b478cbd5914fb3ab` — trùng bundle B-verify (§4.2).

### §7.2 Đồng hồ (clock273-results.txt tươi, mtime 03:56:36Z, 11 pass a–d + q1–q7)

- **TỔNG: 4/44 case ≥0,90× | diff trung bình +0,035 (min −0,057 / max +0,128) → Đồng hồ KHÔNG ĐẠT chuẩn (ii).** Không pass nào ĐẠT TRỌN 4/4 (a: 2/4; q7: 2/4; còn lại 0/4). Trigger (f)-266 KHÔNG kích hoạt (4/44 < 5/44). Giả thuyết rAF vẫn đứng (diff trung bình dương +0,035, cùng dấu 272: +0,027).
- Chi tiết: a 2/4 (rAF tb 52,1 fps, diff +0,006); b 0/4 (44,6 fps, +0,045); c 0/4 (49,6 fps, +0,039); d 0/4 (43,1 fps, +0,108); q1 0/4 (33,4 fps, +0,070); q2 0/4 (37,2 fps, +0,063); q3 0/4 (43,6 fps, −0,048); q4 0/4 (38,5 fps, +0,004); q5 0/4 (36,2 fps, +0,010); q6 0/4 (35,7 fps, +0,049); q7 2/4 (51,4 fps, +0,043). Pass a/q7 có 2 case stereo-steps DAT (0,92–0,93×) — trần ~0,87× của 272 đã gãy từ 272, nhưng không pass nào trọn 4/4 đợt này.

### §7.3 Volkey v2 (volkey273-p4.py, từ preview-run{1..8}.json tươi + render rvk273.wav tươi 04:15Z)

- Render đối chiếu: P2 chạy render273-vk.mjs 04:14:59–04:15:03Z (`rvk273.spec.json` + `out/rvk273.mp4` + `out/rvk273.wav` 1.536.078 B + `render273-vk-results.json` spec `rvk273`); windows [0] −28,67/−28,66, [1] −33,73/−33,60, [2] −34,30/−34,31 — khớp 272. Lưu ý: các file `volkey273-analyze-runN.txt` trong kit P2 lúc 04:12Z vẫn là bản copy stale 272 (mtime 02:47:57Z, header "render rvk272") — P2 chạy analyze tươi sau khi render xong (04:15Z); recon P4 KHÔNG dùng các file stale đó.
- **Volkey v2 MAX ngoài cửa sổ đầu: run1 0,1446; run2 0,1433; run3 0,1555; run4 0,1595; run5 0,1612; run6 0,1591; run7 0,1617; run8 0,1570 dB → 8/8 ĐẠT (max 0,1617 dB, ngang 272: max 0,161 dB).** Max đều ở window [1,2) kênh R (−0,14…−0,16 dB) — mẫu lag W1 quen thuộc. Window [0,1) lớn (0,79–1,10 dB) như mọi đợt — cửa sổ đầu loại khỏi verdict theo chuẩn v2.
- Lưu ý nhỏ: P2-272 verify ghi volkey run4 v2 max 0,159 — recon P4 đợt 273 cho run4 là 0,1595, khớp (chênh 0,0005 do làm tròn).

### §7.4 Kfvol / W1' (kfvol273-p4.py, từ kfvol273-xcheck-results-run{1..4}.json tươi, startedZ 04:12:26–04:13:56Z)

- **W1' v2: run1 R −0,0265; run2 R −0,0245; run3 R −0,0275; run4 R −0,0298 → max |W1'| = 0,0298 dB (v2) / 0,0307 (v1) → 4/4 ĐẠT, chuỗi ≤0,0315 dB 5 → 6.** (Neo 272: max 0,0297 dB.)
- W1' v1 từng run: run1 +0,0189/−0,0263; run2 +0,0206/−0,0243; run3 +0,0191/−0,0276; run4 +0,0188/−0,0307. MAX 5 cửa sổ (v1): run1 0,0614; run2 0,0261; run3 0,0649; run4 0,0289.
- **W1-head — CỜ VÀNG, cần P2/parent phán:** v2 run1 −0,1652/−0,1546; run2 −0,0167/−0,0099; run3 −0,1665/−0,1600; run4 −0,0162/−0,0158 — **mẫu xen kẽ: run lẻ ≈ −0,165, run chẵn ≈ −0,016 (gấp ~10×).** Neo 272: W1-head v2 +0,0072/+0,0168 (run4) và "spike KHÔNG tái phát (đợt thứ 9)". Đợt 273 run1/run3 lớn gấp ~10× neo — có thể spike tái phát ở run lẻ, hoặc do warmup/xen kẽ điều kiện. P2-273 tự phân tích tươi (kfvol273-analyze-run1.txt 04:15:23Z) khớp từng số với recon P4 (W1 dL −0,0345/dR −0,0614; W1-head v2 −0,1652/−0,1546; W1' v2 +0,0185/−0,0265 — khớp tuyệt đối). P4 chỉ ghi số + mẫu xen kẽ, KHÔNG phán spike — P2 phán trong LIMITS của mình, parent quyết.
- Ramp R1 (chẩn đoán, run1): dL −0,0490 / dR −0,2446.

## §8. Push #12 — kiểm chứng số (chỉ đọc, không stage)

- merge-273-push12.py (chạy 04:18:17Z, chỉ đọc paths-loop + kiểm tồn tại): tập 264–271 = **99 batch / 251 entry / 217 distinct / 207 new**; theo đợt: r264 14/33, r265 14/33, r266 14/32, r268 14/32, r269 14/36, r270 15/35, r271 14/50 — khớp từng số với MEMORY.md.
- Cộng đợt 272 (14 batch / 31 entry theo r272 = 14/31/31/28) → **113 batch / 282 entry** — khớp MEMORY.md ("đợt 264–272, 113 batch / 282 entry"). Multi-round paths: 3 (`PHASE9_GAP_ANALYSIS.md`; `stabilizePreview.ts`; `preview.tsx`).
- MISSING_LIVE: 20 đường kit tuyệt đối (toàn bộ là script `round271-p4/…` — đã biết từ (7)-272, thuộc PERSISTENT_EXCLUDED; 0 đường relative thiếu dưới repo-1). Không stage thêm gì đợt này ngoài file lane của P4 (xem §9).

## §9. File lane P4 đợt 273 (nộp 3 cờ + dữ kiện kit)

- **Cờ 1 (file này):** `docs/PHASE9_ROUND273_P4_LIMITS.md` — viết trực tiếp sang docs/ sau gate CLEAR; md5/size/mtime kiểm sau khi viết (xem cuối file — P4 cập nhật sau lần sửa cuối, trước khi tạo .done).
- **Cờ 2:** `docs/PHASE9_ROUND273_P4_LIMITS.md.done` (0 B, tạo SAU lần sửa LIMITS cuối).
- **Cờ 3:** `~/workspace/repo-1-push/paths-loop/phase9-round273-p4.txt` (NUL-delimited, chỉ file text): LIMITS + .done + `scripts/parity273-run.mjs` + `scripts/parity273-run-test.mjs` + `scripts/playfalse273-run.mjs` + `scripts/playfalse-trigger273.test.ts`.
- Kit (`hidden_files/round273-p4/`, không stage): scripts `parity273-run*.mjs`, `playfalse273-run.mjs`, `playfalse-trigger273.test.ts` (bản repo), `run273-p4.sh`, `run273-p4-norestore.sh`, `probe-273-p4-parity.mjs`, `compare-273-p4-seek-runO.mjs`, `merge-273-p4.mjs`, `merge-273-push12.py`, `snap-p1/` (O rep1/rep2 + B rep1), `scratch/` (decode-scan273.py/out, birth-scan273-all.txt 43.527.501 B, decode-union273.py/txt, means-273-p4.py/out, tone273-p4.py/out, volkey273-p4.py/out, kfvol273-p4.py/out, check-gate273.sh, gate-run273.sh, gate273.sh, wide-rederive-273.mjs/out, failstop273-test.sh/log, tsc273.log, n2a-run{1,2,3}-stdout.log, parity273-test-stdout.log, playfalse273-run-stdout.log).
- Reboot #78 (T01-273 báo cáo sự kiện; parent quyết THẬT/KHÔNG ở §14.2-273 theo tiền lệ): #258→#259, btime 03:06:26Z, boot_id `efb47299-e6c6-48f7-a056-dc5761fff48d`; /tmp WIPE #25. N2a + guards của P4 chạy trên boot #258 (trước reboot) nên vẫn hợp lệ; P1/P2/P3 đo sau reboot trên boot #259.

## §10. Đề xuất cho parent/T10 (cần quyết ở §14.2-273)

1. **H1 VẪN MỞ.** Arm O tốt nhất stab10 từ trước tới nay (16,57) nhưng không đạt bar ≤15; chênh vs K (−0,12) trong nhiễu. Trục estimator cạn (P1 §4.1 đồng ý). Arm tiếp theo (P) cần hướng khác, không phải tinh chỉnh độ phân giải nữa.
2. **DECODE: parent chọn định nghĩa S1** (marker-based → 293, 1 F P1; att2-only → giữ 292, 0 F) + quyết T2 tự báo có tính F không (294 nếu tính). P4 đề xuất marker-based (1 F).
3. **Tone chuỗi 26→27; volkey 8/8; W1' 4/4 (chuỗi 5→6); đồng hồ KHÔNG ĐẠT 4/44 (giữ chuẩn (ii)).**
4. **W1-head xen kẽ (run lẻ −0,165 / run chẵn −0,016):** P2 phán spike có tái phát không; P4 chỉ ghi số.
5. **Yên #137 = 0 lượt hợp lệ** (3 attempt, tickCost 77/73/71 ms > 60).
6. **Push #12:** 264–272 = 113 batch / 282 entry đã kiểm chứng khớp; chờ user "push đi".
7. **Pooled B:** P1 (18,31) vs P4 (18,27) chênh do tập rep B (270 vs 271) — T10 chọn một tập chuẩn cho các đợt sau.
8. **Manifest P1 thiếu key `midresO`** (merge script làm rơi) — sửa merge-273-p1.mjs cho đợt sau; phép đo O vẫn hợp lệ (control slots khớp N, flag bật có bằng chứng log).

---
*Kiểm cờ sau khi nộp (04:22Z, trước FREEZE): LIMITS 28.788 B / md5 `77c31d00f442e992a36a14d1222b32fb` / mtime 04:22:11Z; .done 0 B / md5 `d41d8cd98f00b204e9800998ecf8427e` / mtime 04:22:20Z (tạo SAU lần sửa LIMITS cuối); paths file 196 B / md5 `178306bf2e31168e4ba76028b56cb43d` / mtime 04:22:20Z, NUL-delimited, 6 entry, tất cả tồn tại trên đĩa. (md5 LIMITS đổi sau lần sửa này — xem báo cáo cuối gửi parent để lấy số cuối.)*
