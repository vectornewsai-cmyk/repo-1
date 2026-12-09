# Đợt 204 P4 — Kiểm chứng độc lập: parity harness (N12a-wide P1-203, longA-202/204, σ̂ theo dải)

**Nhiệm vụ (quyết (r)-203 (4) + (a2)/(a5) + (a4)):** (1) chạy N12a-wide
trên headed JSON P1-203; (2) phán longA-202 theo luật cụm parent chốt ở
(a5)-203; (3) kiểm lại longA-203 dưới tải thường; (4) chạy lại harness đầy
đủ, N2a CHƯA 8 đợt liên tiếp; (5) đồng bộ harness sang σ̂ theo dải (gate đã
ship, nợ P2-203 §8.2).
**Verdict: harness 54/55 ĐẠT (CHƯA chỉ N2a, đợt thứ 8 liên tiếp); 11 GHI
NHẬN. N12a-wide 20/20 trên headed JSON P1-203 (caveat: 2 run giống hệt —
bằng chứng độc lập thực chất 10 điểm, như 202/203). longA-202 CHƯA — BẢN
CHẤT ĐÃ RÕ: 1 lần đóng băng vật lý 5,41 s bị tách thành 6 cụm bởi drift dao
động qua bar, KHÔNG phải 6 lần kẹt ở 6 biên keyframe. longA-204-normal
(kiểm lại longA dưới tải thường): CHƯA ĐẠT — 87 mẫu vượt bar, 9 cụm, max
0,811 s, kẹt ở 2 biên keyframe; longA-203 ĐẠT dưới tải nhẹ KHÔNG khái quát
được. σ̂ theo dải ĐÃ ĐỒNG BỘ: N10 6,101/0,074 + N5b 6,810/0,109 ĐẠT, số
y hệt 203 (gate không kích hoạt trên fixture harness).**

## §0. Tóm tắt số đo

| Hạng mục | Đợt 203 | Đợt 204 | Thay đổi |
|---|---|---|---|
| Harness tổng | 54/55 ĐẠT | **54/55 ĐẠT** | y hệt (CHƯA chỉ N2a) |
| CHƯA ĐẠT | N2a | **N2a** | đợt thứ 8 liên tiếp |
| GHI NHẬN | 11 | 11 | không đổi |
| N10 (cap 1,05) | 6,101 / 0,074 | **6,101 / 0,074** | y hệt (σ̂ gated 8,000/7,065/7,138) |
| N5b (cap 1,05) | 6,810 / 0,109 | **6,810 / 0,109** | y hệt (σ̂ gated 7,452/7,061/7,119) |
| N12a autocorr tệ nhất | 0,054 st | **0,054 st** | y hệt, gate_fail 0/20 |
| N12a-wide | 20/20 (JSON P1-202) | **20/20 (JSON P1-203)** | đã có JSON mới, caveat 10 điểm vẫn đứng |
| N11a longA-202 | CHƯA (6 cụm) | **CHƯA (bản chất: 1 freeze 5,41 s)** | verdict đứng, cơ chế đã rõ |
| N11a longA-203/204-normal | 203 ĐẠT (tải nhẹ) | **204-normal CHƯA** | tải thường: 87 mẫu, 9 cụm, max 0,811 |
| N11b decode longA | 2.798 ms | **4.984 ms** | ĐẠT, sát biên 16 ms |
| N11a harness (waveform-200) | ĐẠT | **ĐẠT** | fallback (chưa có waveform-204) |

- Runner harness 204: exit 1 (đúng kỳ vọng — 1 CHƯA), report
  `hidden_files/parity204/parity204-report.json` tạo 2026-11-28T06:15:35Z
  (chạy lại lần 2 sau khi sửa 3 chuỗi nhãn; lần 1 06:12:38Z cùng headline
  54/55 — xem §7 về chồng lấn W1 của lần 2).
- `npx tsc --noEmit` (apps/web): **0 lỗi** (chạy 2 lần: lần 1 bắt 14 lỗi
  type do thiếu field rows, đã sửa — xem §5).
- Test harness 204: **32/32 PASS** (29 cũ + 3 mới cho helper σ̂).

## §1. N12a — autocorr ĐẠT; wide 20/20 trên headed JSON P1-203

### 1.1 Autocorr (sim, dữ liệu sẵn có)

N12a-psola-sim **ĐẠT**: autocorr tệ nhất ở −12 là **0,054 st** (bar
0,1 st), gate_fail **0/20**, nan 0, weak_fundamental 3/20. Y hệt
199/200/201/202/203 — sim ổn định qua 6 đợt.

### 1.2 Wide — 20/20 trên headed JSON P1-203 (quyết (a4)-203: chạy lại)

- File dùng: `hidden_files/round204-p1/chrome-2026-11-28T00-59-14-996Z.json`
  (31.141 B — P1-204 publish lại; **md5 8dd0942a9e86aebdb890e1aa23015081,
  KHỚP TỪNG BYTE bản gốc round203-p1**). Script:
  `hidden_files/round204-p4/scratch/wide-rederive-204.mjs` (quét 204-p1
  trước, fallback 203→202→201→200→199).
- Kết quả: **KẾT HỢP 20/20 | band 20/20 | WIDE 20/20**; mỗi run 10/10
  (run1 và run2 đều 10/10, minus12Fallback=false). Max |errSt| 0,03;
  max |errStWide| 0,03; max AM 0,22; non-m12 band-only 70/70.
- **Caveat trung thực (như 202/203):** 2 run có pitchCurve/harmonicCurve
  giống hệt từng số (đã verify bằng python: `pitchCurve identical: True`,
  `harmonicCurve identical: True`); chỉ khác counters tích lũy
  (psolaUpgraded 80 vs 160, twoStageRenders 10 vs 20, elapsedMs 42115 vs
  39829). Bằng chứng độc lập thực chất là **10 điểm, không phải 20** —
  con số 20/20 ghi đúng theo luật đếm của harness, nhưng parent đọc cần
  biết 2 run không độc lập. **P1 flip cờ fallback theo quyết (a2)-203
  sau xác nhận này — N12a-wide trên JSON P1-203 nay ĐÃ CÓ, caveat giữ
  nguyên như 202/203.**

## §2. Harness 204 — 54/55; σ̂ theo dải đã đồng bộ; N2a CHƯA lần 8

### 2.1 σ̂ theo dải có gate (nợ P2-203 §8.2 — ĐÃ LÀM)

- Helper thuần mới `sigmaHatBandGatedFromRgba` trong
  `parityHarness204-core.ts`: 3 dải ngang y ≈ 0,2/0,5/0,8 chiều cao, mỗi
  dải 12 dòng — ĐÚNG vị trí + đúng hàm thuần production
  (`meanAbsLumaNeighborDiff` + `noiseSigmaFromMeanAbsDiff` trên từng dải,
  rồi `gatedNoiseSigmaFromBandSigmas`: min khi mean−min > 3,0 VÀ
  min ≤ 11,0). Code sản phẩm KHÔNG đổi — helper chỉ gộp các hàm thuần
  production đúng như `preview.tsx estimateEnhanceNoiseSigma` làm.
- Đổi 4 chỗ dùng: N10 (`deint-motion`), N5b (`deint`), S2-warmup
  (`sigmaHatOf` trong `denoise`), R_rel theo σ (`psola`). Verdict dùng
  σ̂ gated; σ̂ toàn khung giữ trong numbers (`sigma_hat_full_*`) + 3 dải
  (`sigma_hat_bands_*`) để đối chiếu.
- **Kết quả đo:** gate **KHÔNG kích hoạt trên bất kỳ fixture harness nào**
  (gap mean−min lớn nhất 1,56 < 3,0 — N10 f3). Band-mean thấp hơn toàn
  khung một cách hệ thống trên các fixture này: N10 avg 7,401 vs 7,886;
  N5b avg 7,211 vs 8,146; R_rel σ=5/10/15 avg 4,001/5,616/7,211 vs
  4,872/6,516/8,146. **Nhưng KHÔNG verdict nào lật:** N10 MAD/R_rel y
  hệt 203 từng số (6,101/0,074), N5b y hệt (6,810/0,109) — thay đổi α
  nhỏ không lật làm tròn 8-bit trên các fixture này. S2-warmup vẫn ĐẠT
  cả 4 (noiseSigma 9,841/9,735/9,843 vs 9,798/9,726/9,809 toàn khung;
  delta đổi ≤ 0,17 điểm). Đồng bộ đã đo xong: σ̂ harness nay = σ̂
  production; chênh lệch toàn khung↔dải đã lượng hóa (~0,5–1,0 trên
  fixture harness), không còn là nợ ẩn.
- Test mới cho helper (3 test): dải đều → gated ≈ full; 1 dải sạch tách
  xa → gated = min; khung quá thấp → gated = full, bands rỗng. 32/32 PASS.
- Cap m 1,05: đã verify `DENOISE_MOTION_MULTIPLIER_MAX = 1.05` tại
  `enhancePreview.ts:644` lúc harness chạy. Đường đối chiếu cap 1,12:
  N10 6,126/0,082 — y hệt 203.

### 2.2 N2a CHƯA — đợt thứ 8 liên tiếp, số Y HỆT 203, không manh mối mới

- **N2a CHƯA** (worst_err_st **0,398**, AM **0,534**) — bit-identical
  với 203 (worst_err_st 0,39800236722239146, AM 0,533859756390392;
  err_m12_st −0,398, AM_m12 0,525). Sim xác định, không có code nào ở
  mảng này đổi trong đợt 204 (P1-204 làm notch/dH3, không đụng cửa sổ
  pitch-shifter) nên số giống hệt là đúng kỳ vọng, không phải lỗi đo.
- Nguyên nhân vẫn như đã ghi: sai số lượng tử hoá — domFreq dính răng
  lược comb (fLfo = |r−1|/W, W=0,08 s); n=−12/440 Hz là điểm tệ nhất.
  Không ai nhận sửa N2a trong các đợt gần đây; P4-204 không sửa trong
  đợt này (chưa rõ sửa sim hay sửa thuật toán — quyết thuộc parent/P1).

### 2.3 Các mục còn lại

- N11a harness trên waveform-200 (fallback — P3-204 chưa publish
  `audio-waveform-204-*.json`): longA-200 **ĐẠT**, longB **ĐẠT**,
  chirp GHI NHẬN — 0 số đổi so với 203.
- N11b decode (harness, ffmpeg): chỉ timing wall-clock đổi (longA
  1,219→1,526 s; longB 1,485→1,28 s) — vẫn ĐẠT bar 5 s.
- N13 GHI NHẬN (P2-204 chưa đóng cờ lúc harness chạy — chưa có
  `docs/PHASE9_ROUND204_P2_*.md`). P2-204 vẫn đang chạy lúc viết LIMITS
  này (probe 06:00Z, recovery-patch 06:06Z); `enhancePreview.ts` mtime
  05:52Z — harness đã đo code hiện tại; nếu P2-204 đổi hằng số gate sau
  đó, cần chạy lại harness (ghi rõ để T10 khỏi quên).

## §3. longA-202 — CHƯA; bản chất đã rõ: 1 freeze 5,41 s, không phải 6 kẹt

Script `hidden_files/round204-p4/scratch/longA202-dive-204.mjs` (dive sâu
trên probe-202 JSON, cùng luật S1/S2 + cụm của harness) → output
`hidden_files/round204-p4/longA202-clusters.json`.

- **Đóng băng dài nhất: 145 mẫu in-pass liên tiếp, playhead EXACTLY
  290,4333, t 39757,9→45169,4 ms = 5,412 s wall** (trước: 290,4667; sau:
  290,3333 — playhead tiếp tục giảm sau đó). P4-203 ghi "5,5 s" là làm
  tròn khung 39758→45258 ms (mẫu đầu sau freeze).
- 55 mẫu vượt bar, **6 cụm, tất cả playhead 290,4333**; mỗi ranh giới cụm
  trùng đúng 1 lần tăng holdLoopRestart (4→10). Giữa các cụm: 58 mẫu
  |drift| ≤ 0,5, TẤT CẢ ở cùng playhead đóng băng 290,4333 — drift dao
  động −0,189/−0,267/−0,348/−0,430 (dưới bar) rồi −0,537/−0,619/−0,696
  (trên bar) theo từng bước bin FFT (peakHz 366→345→323→301 Hz, bin
  21,53 Hz ≈ 0,08 s drift mỗi bin) khi đoạn chirp 0,5 s lặp lại.
- **Chỉ có ĐÚNG 1 keyframe trong toàn bộ khoảng pass 281,2–298,4 s:
  290,619271** (30 keyframe, đều đặn mỗi 10,021354 s). Playhead đóng băng
  nằm 0,186 s dưới keyframe đó.
- **Kết luận (trả lời (a5)-203): 6 cụm là MỘT lần đóng băng bị tách bởi
  lấy mẫu** — về playhead chỉ có 1 lần đóng băng duy nhất; việc tách
  thành 6 là do drift (đo bằng peakHz của đoạn chirp đang lặp) dao động
  qua bar 0,5 s trong lúc playhead đứng yên. **6 lần kẹt riêng ở 6 biên
  keyframe là KHÔNG THỂ** — chỉ có 1 biên trong khoảng pass. Nhưng mỗi
  ranh giới cụm là 1 lần C3 holdLoopRestart THẤT BẠI thật (6 lần seek lại
  từ keyframe, không lần nào đẩy được playhead khỏi 290,4333) — nên 6 cụm
  vẫn phản ánh kẹt lặp lại thật ở biên keyframe, không phải nhiễu lấy mẫu
  thuần túy.
- **Verdict CHƯA đứng theo cả hai cách đọc** (quyết (a5)-203): đóng băng
  5,41 s vượt bar thời gian, và 6 lần restart thất bại là stall lặp lại
  thật. Quyết GIỮ luật cụm của parent là nhất quán với bằng chứng này;
  chỉ tinh chỉnh mô tả cơ chế: "1 freeze + 6 restart thất bại", không
  phải "6 lần kẹt riêng". Không đề nghị sửa luật thêm.

## §4. longA-204-normal — kiểm lại dưới tải thường: CHƯA ĐẠT

P3-204 đã chạy pass A normal (không cần P4 chạy lại — tránh đụng độ
probe; P4 tái tính độc lập từ JSON P3-204 publish). File:
`hidden_files/round204-p3/audio-probe-204-longA-300s-gop300-720p-normal.json`
(1.060.577 B); log `probe-204-longA-normal.log`; bundle
index-DRK8soQ6.js (build đợt 204); load 2,59→1,71 (tải thường, hog=false,
abortedW1=false); ph 300,33→276,93. Script tái tính:
`hidden_files/round204-p4/scratch/probe204-n11.mjs` → output
`hidden_files/round204-p4/probe204-n11.json`.

- **CHƯA ĐẠT.** Dense: inPass 925/1133, THO median 0,137 / p90 0,463 /
  **max 0,811**; S2 y hệt; **87 mẫu vượt bar, 9 cụm**; thinned-100ms:
  18 mẫu, 9 cụm — cùng verdict. Số headline KHỚP TỪNG SỐ log P3
  (med/p90/max) — P3 và P4 đo cùng một dữ liệu.
- **Kẹt ở 2 biên keyframe** (dive `longA204-dive-204.mjs` →
  `longA204-clusters.json`):
  - Biên 290,619271: 2 cao nguyên đóng băng liên tiếp — ph 290,5667
    (101 mẫu, 2,465 s, t 28521,9→30986,6) rồi 290,4667 (88 mẫu, 2,089 s,
    t 31017,8→33106,6), playhead chỉ nhích từng bước 1–2 frame giữa hai
    cao nguyên; cụm 1–3 (drift −0,570..−0,811) nằm trên cao nguyên
    290,4667, cách keyframe 0,153 s.
  - Biên 280,597917: ph 280,5333 **165 mẫu liên tiếp, 4,433 s**
    (t 43083,6→47516,8); cụm 4–9, drift đúng −0,530 (vừa qua bar, 1 lần
    mỗi chu kỳ quét chirp), cách keyframe 0,065 s.
- **0 mẫu rms>0 mà peakHz=0** — F-203-P4-2 KHÔNG ảnh hưởng probe này;
  max 0,811 là thật, không phải artefact khởi động.
- **N11b: decode 4.984 ms ≤ bar 5.000 ms → ĐẠT, nhưng SÁT BIÊN 16 ms.**
  holdMaxSec 2,699 s; holdLoopRestart 13; restartExact 5; playOk 78.
- **Đối chiếu 2 pass starved của P3-204** (tái tính độc lập cùng script
  → `probe204-starved-n11.json`):
  - Starved (hog từ đầu): **CHƯA** — 48 mẫu vượt bar, 9 cụm, S2 max
    0,619; decode **14.770 ms → N11b CHƯA**; holdMaxSec 5,010 s; kẹt ở
    biên 290,6 (ph 290,4).
  - Starved2 (hog delay 25 s): **CHƯA** — 47 mẫu vượt bar, 10 cụm, S2
    max 1,096; decode đầu 3.925 ms ĐẠT nhưng rebuild 9.403 ms; kẹt ở
    biên 300,6 (khởi động, ph 300,3), 280,6 (ph 280,3), 278,8
    (drift +1,096 ×2 — gần biên wrap của thước tuần hoàn, ghi nhận
    không phán sâu), 270,6 (ph 270,4).
- **Gradient theo tải (bằng chứng mới, rõ ràng):** tải nhẹ 203
  (load ~1,1): 0 biên kẹt; tải thường 204-A (load 1,7–2,6): **2 biên**;
  tải đói (hog): **4 biên** (300,6/290,6/280,6/270,6 — mọi biên pass đi
  qua). Stall biên keyframe là vấn đề của đường seek-từ-keyframe +
  decode dưới áp lực CPU, không phải lỗi cố định của media. **longA-203
  ĐẠT SẠCH dưới tải nhẹ KHÔNG được đọc thành "đã sửa xong stall biên
  keyframe"** — đúng như cảnh báo ở (a5)-203; đợt này chứng minh điều đó
  bằng số đo. P3-204 quyết KHÔNG triển khai schedule-ahead đợt này
  (đắt, chỉ giảm nhẹ — xem .done P3-204); hướng sửa stall biên vẫn là nợ
  mở cho đợt sau.

## §5. Harness 204 — nhân bản + patch σ̂ (không đổi số verdict)

- Nhân bản bằng `hidden_files/round204-p4/scratch/rename203to204.py`
  (copy 10 file tách + test + 2 runner, chỉ đổi identifier/path gắn với
  đợt — KHÔNG sed -i file gốc 203), rồi
  `hidden_files/round204-p4/scratch/patch204.py`: header đợt 204, dữ
  liệu 204 (thêm thư mục 203 vào searchDirs/fallback, regex
  `(204|203|202|201|200|199)`), σ̂ theo dải (§2.1), test helper mới,
  tsconfig exclude thêm `parityHarness204.test.ts`.
- File mới (đều < 37.768 B): core 18.244 B; denoise 27.215 B; voice
  28.662 B; reverse 36.694 B; deint 29.009 B; deint-motion 19.263 B;
  headed 16.553 B; drift 36.522 B; psola 25.961 B; entry 13.740 B; test
  24.472 B. Tổng ~276 KB.
- `npx tsc --noEmit`: lần 1 bắt **14 lỗi** — rows10/rows thiếu field
  `sigmaHatFull`/`sigmaHatBands` trong khai báo type tường minh (patch
  thêm field vào push/numbers mà quên type) — đã sửa bằng cách thêm 2
  field vào type; lần 2 **0 lỗi**.
- Test: lần 1 **31/32** — 1 test mới sai giả định (khung chỉ nhiễu trong
  3 dải thì σ̂ toàn khung thấp hơn σ̂ dải là ĐÚNG — helper đúng, test sai;
  đã sửa test: nhiễu phủ toàn khung thì gated ≈ full). Lần 2 **32/32
  PASS**, exit 0.
- Harness chạy 2 lần (lần 2 chỉ để report khớp code sau khi sửa 3 chuỗi
  nhãn P2-203→P2-204 trong notes): cả 2 lần **54/55, 11 GHI NHẬN**; mọi
  số xác định giống hệt trừ 2 timing ffmpeg wall-clock.
- `parityHarness203*.ts` KHÔNG đụng (đợt đã đóng). File 203 vẫn vượt
  trần ở bản đơn backup — cần ENABLE_PRIVSEP=0 lúc push (như 203).

## §6. Phối hợp T4 — F-204-P4-1 (P4 tự báo: chồng lấn W1 attempt2)

- **F-204-P4-1 (P4 tự báo): harness lần 2 (~06:15:03–06:15:35Z, ~32 s,
  ffmpeg+esbuild+node) + tái tính starved (~06:15:45–06:16:00Z, nhẹ
  ~0,2 s CPU) chạy trong lúc W1 attempt2 của T4-204 đang mở
  (marker 06:12:49Z → done 06:16:39Z) — VI PHẠM NHẸ, cùng lớp
  F-203-P4-1.** Nguyên nhân: P4 kiểm W1 ở `~/workspace/repo-1/W1-ACTIVE`
  (quy ước đợt 203) trong khi **T4-204 đặt W1-ACTIVE tại
  `hidden_files/round204-t4/W1-ACTIVE`** (`run-attempt-204.sh`:
  `W=.../round204-t4`) — kiểm sai đường nên báo "no W1" giả. Các lệnh
  nặng khác (tsc ×2 ~06:09–06:11, test, harness lần 1 06:11:37–06:12:38)
  đều nằm giữa 2 attempt, sạch (lần 1 kết thúc 11 s trước khi attempt2
  mở).
- Tác động đã xác minh: load1 trong lúc harness lần 2 chạy chỉ
  2,70–3,22 (< 4); attempt2 bị phán lớp B VI PHẠM với load1_max 4,91
  đạt lúc ~06:14:31 — **TRƯỚC khi harness lần 2 bắt đầu**, do
  P1-204 chạy `frames204.mjs` + tải nền — P4 không gây ra vi phạm đó và
  không đổi verdict attempt2 (20/20 nhưng lớp B không hợp lệ, T4 retry
  attempt3). Chồng lấn vẫn là vi phạm kỷ luật W1, tự báo để parent phán.
- Sửa quy trình: từ đợt sau, kiểm **CẢ HAI đường** W1 trước mọi lệnh nặng
  (repo-root + `hidden_files/round<N>-t4/W1-ACTIVE`). Lưu ý cho parent:
  probe P3-204 cũng chỉ kiểm đường repo-root — guard W1 của P3 có cùng
  lỗ hổng này (probe P3 chạy 05:47/05:50/06:03, không trùng attempt nào
  nên không gây chồng lấn đợt này, nhưng guard cần sửa).

## §7. Phát hiện mới / nợ sang đợt 205

1. **N12a-wide trên JSON P1-203: 20/20 (caveat 10 điểm độc lập)** — P1
   flip cờ fallback theo (a2)-203; parent phán cuối ở (a2)-204.
2. **Stall biên keyframe TÁI DIỄN dưới tải thường (longA-204-normal
   CHƯA, 2 biên) và tải đói (4 biên)** — gradient theo tải đã rõ (§4);
   hướng sửa (ngoài schedule-ahead đã giữ nợ) thuộc đợt sau.
3. **N11b decode longA sát biên:** 4.984/5.000 ms (16 ms) dưới tải
   thường; 14.770 ms dưới tải đói — bar 5.000 ms mong manh khi tải tăng.
4. **N2a CHƯA 8 đợt liên tiếp** — chưa có luồng nào nhận sửa; số
   bit-identical với 203.
5. **Harness N11a vẫn fallback waveform-200** — chờ P3 publish
   `audio-waveform-204-*.json` (P3-204 chỉ publish probe JSON, không có
   waveform). Probe-204-normal đã tái tính độc lập ở §4.
6. **P2-204 chưa đóng cờ lúc viết LIMITS này** — nếu P2-204 đổi hằng số
   gate/cap sau 05:52Z, chạy lại harness 204 để xác minh (N13 vẫn GHI
   NHẬN).
7. **F-204-P4-2 — output kiểm tra trung gian mâu thuẫn với đọc tươi
   (ghi nhận, không kết luận cơ chế):** `patch204.py` in ra 12 lỗi
   "KHÔNG TIM THAY" nhưng đọc tươi sau đó (python, 28/28 kiểm tra) cho
   thấy mọi thay thế đó ĐÃ có trên đĩa; tương tự, một lệnh sed/grep giữa
   chừng hiện nội dung trước-patch trong khi đọc tươi sau đó cho nội
   dung sau-patch; 2 file (headed, entry) có mtime 06:07:27Z, muộn hơn
   đợt ghi chính 06:06:12Z ~75 s mà không rõ tiến trình nào ghi. P4
   KHÔNG dùng các output mâu thuẫn đó làm bằng chứng — mọi khẳng định
   trong LIMITS này chỉ dựa trên đọc tươi + tsc 0 lỗi + test 32/32 +
   harness 54/55 chạy 2 lần. Ghi lại để parent/T10 biết có hiện tượng
   đọc-ghi lệch pha trong lượt này (tiền lệ các đợt mạo danh — nhưng lần
   này KHÔNG có dấu hiệu mạo danh nội dung: không file lạ, không
   §14.2 bị đụng; chỉ là output kiểm tra không khớp đọc tươi).

## §8. File / bằng chứng

- Harness 204: `apps/web/src/lib/parityHarness204*.ts` (10 file) +
  `apps/web/src/lib/parityHarness204.test.ts` + `scripts/parity204-run.mjs`
  + `scripts/parity204-run-test.mjs` + `apps/web/tsconfig.json`
  (thêm test 204 vào exclude).
- Report: `hidden_files/parity204/parity204-report.json`
  (06:15:35Z; lần 1 06:12:38Z cùng headline).
- Wide: `hidden_files/round204-p4/scratch/wide-rederive-204.mjs` (+ `.log`).
- longA: `hidden_files/round204-p4/scratch/probe204-n11.mjs` (+ `.log`),
  `probe204-n11.json`, `probe204-starved-n11.json`,
  `scratch/longA202-dive-204.mjs` (+ `.log`), `longA202-clusters.json`,
  `scratch/longA204-dive-204.mjs` (+ `.log`), `longA204-clusters.json`,
  `scratch/parity204-run.log`, `scratch/parity204-run2.log`,
  `scratch/rename203to204.py` (+ `.log`), `scratch/patch204.py` (+ `.log`).
- Dữ liệu: headed JSON P1-203
  `hidden_files/round204-p1/chrome-2026-11-28T00-59-14-996Z.json`
  (md5 khớp bản gốc round203-p1); probe 204
  `hidden_files/round204-p3/audio-probe-204-longA-300s-gop300-720p-{normal,starved,starved2}.json`;
  probe-202 `hidden_files/round202-p3/audio-probe-202-longA-300s-gop300-720p.json`.
