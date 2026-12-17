# PHASE9 ROUND 264 — P4 LIMITS (parity / đối chiếu chéo)

Đợt 264 = đợt thứ 72 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 05:35:51Z 09/12/2026 (12:35:51 +07 09/12). Hạn nộp sớm
~07:35:51Z, hạn cứng 08:35:51Z 09/12/2026 (15:35:51 +07). KHÔNG PUSH.
Nộp sau hạn sớm (P2/T4/T5 chưa nộp lúc P4 chốt — xem §7; P4 chờ tới
07:46Z, còn ~49 phút tới hạn cứng).

**Neo parent-263 (§14.2-263, agg 66.356 B / `f6d26ea0`, ĐỢT SẠCH #44,
(q) parent-263 = 61).** r263 = 14/31/31/28; 204–263 = 762/3.194/2.998/2.954.
DECODE 130; STALE 25; Marker 154; (A) chuỗi GIỮ 0; sampler v2 KHÔNG CHẠY;
tone chuỗi 17 → 18 (max 0,051036 dB); H1 VẪN MỞ (arm F bị bác bỏ, F−B = +1,65).

**Boot:** mở đợt trên #236 (btime 1796793832 = 05:23:52Z, boot_id
`93a78179-24fb-4e81-b172-28d6d37c8005` — reboot #55 trước khi mở đợt;
#235 sống 5.405 s).
**Reboot #56** (#236→#237, ~05:49:44Z, btime 1796795384, boot_id
`992b3191-8f8b-4345-87d9-e8898dd6fe56`; **#236 sống 1.552 s**)
giữa cửa DECODE (S1 bị ngắt; rerun D1c, GO 06:58:58Z) — giết exec
session của P4 (runtime restart ~05:51Z), wipe /tmp lần 4, giết
daemon lan 1 của T9-264 + driver D1a/D1b của P3. Mọi đo sau #56
trên #237. Parent kiểm trực tiếp #56 lúc 07:21:40Z (boot_id +
btime khớp — handoff 14:50 +07). Parent CHƯA phán #55/#56
THẬT/KHÔNG (T01/T1/T7/T9/T2/T56/T8/P1/P3 xác minh độc lập KHỚP
TỪNG SỐ — xem §7). P4 tự kiểm lại lúc 07:50:14Z: boot_id hiện
tại vẫn `992b3191-…` (#237); mọi file out đối chiếu (§2–§4) đều
có mtime sau #56 (07:10–07:44Z) — KHÔNG số nào còn từ trước #56
ngoại trừ N2a run1 (05:40:43Z) đã được run2/run3 sau #56 xác
nhận bit-identical (xem §1).

## §0. Verdict — đối chiếu chéo độc lập P4-264 (parent quyết FINAL ở §14.2-264)

- **P1 — ARM G BỊ BÁC BỎ, KHỚP TỪNG SỐ TỚI 4 CHỮ SỐ (xem §2).** Pooled
  stab10 (13 run, rep1+rep2, 261+262+263+264): A 20,8142 / B 17,4114 /
  C 20,7572 / D 20,5541 / E 20,2561 / F 19,0596 / **G 17,9915** (sd 2,30,
  n=6, khoảng 16,09–21,40). G−B = **+0,58**; G−F = −1,07. **H1 VẪN MỞ**
  — không arm nào ≤ 15. FPS: G rep1 off 5,98 / rep2 12,36 — cả 2 SẬP;
  pooled 261–264 chỉ 1 clean run (261-B rep3, 0,85×) — **KHÔNG ĐẠT
  1,00×**. Reseed: rep1 26 drops / rep2 36 drops, **0 giữa lượt phát**,
  tailFull cùng playId 0 — KHỚP P1 §5.2. Per-slot §2.1/§2.2 KHỚP JSON
  từng số; noise controls KHỚP 263 (static 2,29 / noisy 5,25/4,81 /
  interlaced 2,40 / comb 6,00).
- **P2 — TONE ĐẠT, ĐỒNG HỒ KHÔNG ĐẠT, VOLKEY/KFVOL ĐẠT (xem §3).**
  Tone 0/56 ĐẠT, max **0,048732 dB** (b, wav-steps, −0,5) — tốt hơn
  263 (0,051036), biên 0,0063 dB. VID 0/28 ĐẠT, max 0,054600 dB. VID
  cửa sổ đầu **4/4 SẠCH** (a −0,012464 / b −0,045159 / c +0,027031 /
  d +0,034474) nhưng **0/4 yên** → chuỗi vid GIỮ 0 (tiền lệ 261).
  Đồng hồ (ii): **10/44** case ≥0,90×; **yên 0/11** (không pass nào
  load1 ≤3,0 + warmup ≥300 cùng lúc) → **KHÔNG ĐẠT**, chuỗi GIỮ 0.
  Volkey v2 8/8, max **0,1620 dB** (run4, [1,2) dR) — nhỉnh hơn 263
  (0,161) đúng 0,001 dB. Kfvol W1' [0,4, 0,8) 4/4 PASS, max
  **0,0295 dB** (run4 dR, v2) — ngang 263 (0,0296). Audiomix 6/6
  identical 263 (4 chữ số) + RMS đo lại khớp + wav/mp4 byte-identical.
  Postfix flat == nested **byte-identical** (render tươi 05:46:24Z) —
  dị biến 263 KHÔNG tái hiện (xem §3.5). Preview max |Δ| aligned
  **0,0139 dB** (263: 0,0065 — xấu hơn ~2×). Duck [1,3) ~−1,2 dB.
- **P3 — KHỚP HOÀN TOÀN, (A) ĐẠT, SAMPLER CHẠY LẦN ĐẦU (xem §4).**
  final264.py / analyze264.py (6/6) / clamp-scan264.py / jlive264.py /
  pf264.py rerun **byte-identical**; drift dive 5 cụm + 5 log
  **identical**; early-rate **11/20 = 55,0%** → sampler v2 CHẠY.
  N11b: n=84, 0 điểm mới, median 2,369, mean 3,008, DAT 76/84 — KHỚP
  final264. (A) **0 mẫu RMS=0** mọi pass — ĐẠT, chuỗi đề xuất 0 → 1.
  Drift **106/694/679** — tệ hơn đợt thứ 3 liên tiếp, chuỗi GIỮ 0.
  Clamp driver 22 bước Δ23, (i) = 0 — VỀ 0.
- **N2a #66 — HOLD UNMET, chuỗi 65 → 66 đề xuất (xem §1).** 3 run,
  55/56 ĐẠT, chỉ FAIL **N2a-pitch-artifact-440** (worst_err_st
  0,39800236722239146; AM 0,533859756390392; sideband 0,16009137668798298),
  bit-identical 263 và giữa 3 run (trừ 4 thời gian decode ffmpeg).
- **DECODE — quét độc lập KHỚP P3 từng nhóm từng cửa (xem §8).**
  S1: T56 1; G1: 0 F; D1a: T56 1 (birth — cùng nhóm S1, không thêm F);
  D1b: 0; D1c: T5 4 + T4 3 + **P4 1**; repo-1 0; dist/ 0. Đề xuất
  **130 → 134 (4 F)** — đồng ý với P3. **P4 TỰ BÁO 1 F:** file
  `round264-p4/scratch/wait-p3-264.log` mtime 06:46:12Z trong D1c.
  Thêm: `wait-p123-t9-264.log` ghi 4 lần trong D1c nhưng mtime hiện
  07:22:02Z (sau GO) nên thoát quét mtime — parent phán (xem §8.3).
- **Guards — TẤT CẢ ĐẠT (xem §5).** Fail-stop rc=3; tsc-fromroot rc=0;
  tsc-appsweb rc=0; **vite CỐ Ý KHÔNG chạy** (bundle xác minh trực tiếp:
  `index-BxpVwgFl.js` md5 `d02b0425fcdd21253de025f71e6c4e8c`);
  parity-test **PASS 40**; wide **20/20**; playfalse rc=0 (FIX (A) đã
  kiểm chứng); playfalse-ab PASS.
- **Luồng khác (xem §7):** T2: (m) #235 = 1 FINAL, #236 = 0 FINAL,
  #237 RAW = 1; ENOSPC #233/#234/#235/#236 UNDETERMINED (chuỗi
  135 → 139); Replay #232 FULL (chuỗi 6 → 7); OUTAGE không mới (23).
  T56: POSTBOOT #235/#236 PASS FINAL, #237 PASS (repair tay); harness
  5/5 KHÔNG FAIL; 86n2-clean 9 → 10; 84l10-clean GIỮ 0; STALE GIỮ 25;
  Marker 154 → 155. T9: pin #235/#236 số liệu đầy đủ (T5-265 phán);
  RAM-min 263 đầy đủ 231.660/258.224; B2 #74 đầy đủ 417; live #82
  KHÔNG ĐẠT (tổng 8.799); B2 #75 frozen 519; live #83 frozen KHÔNG
  ĐẠT (tổng 8.915); E-247 GIỮ 11. T8: LIMITS đã nộp nhưng §1/§7/§8/§9
  còn placeholder [CHỜ-HARNESS-O8] (harness chạy 07:39:02Z) — P4
  KHÔNG phán thay O8/E4/84l10-clean đợt này.
- **CHƯA NỘP lúc P4 chốt (07:46Z): P2, T4, T5 LIMITS; T8 bản cuối
  (harness/O8); T9 .done.** P4 đối chiếu bằng dữ liệu gốc đã đọc
  trực tiếp (T4 analyze attempt1, T8 LIMITS một phần, T9 LIMITS đầy
  đủ) và ghi rõ chỗ nào chưa có verdict chính thức — xem §7.
- **Đính chính trình parent (xem §7.5):** (1) T7-264 §3/§6: run
  73bcb82d finished "05:14:30Z" SAI → **05:07:30Z**; "trước #55 562 s"
  SAI → **982 s** (T2 + T8 xác minh độc lập, khớp parent (h)-263).
  (2) T9-264 §7: balloon mẫu đầu #236 "90,86%" → **90,85%** (T9 tự
  đính chính ở §3.9). (3) T9-264 §0: "/tmp KHONG bi wipe hoan toan
  theo #55" — sai câu chữ (T2 §0: file tạo SAU #55). (4) T56-263:
  cờ POSTBOOT #235 "1.329 B" → **1.328 B**. (5) T8-263 §6: W2 run-1
  wk 84l10 "Δ=0" → **restartDeltaNatural=3** (W2 vẫn PASS).
  (6) T2-264 §2: brief ghi relaunch #233 "3 @23:40:30Z" là của
  relaunch-262-231, KHÔNG phải #233 (#233: 0 điểm đo).
  (7) T9-263 §3.7/§3.8: maxbal #234 97,31% → **97,29%**; mẫu đầu
  #235 74,25% → **74,24%**; min bal #234 81,50% → **81,49%**.
  (8) T5-262/T4-262: tổng live "8.637" → **8.523** (T2 §9).
  Câu hỏi mở: T9 quan sát W1 mở lúc poll 07:35:59Z nhưng marker
  birth trên đĩa là 07:34:51Z (lệch 68 s) — chờ T4 xác nhận cửa W1
  chính xác (xem §9).

## §1. N2a lần 66 — HOLD UNMET (chuỗi 65 → 66 đề xuất)

3 run, attempt 1 mỗi run, gate CLEAN trước mỗi run. Tất cả rc=1
(kỳ vọng — có case CHƯA ĐẠT). Chỉ FAIL `N2a-pitch-artifact-440`;
55/56 ĐẠT; ghi nhận (không verdict): 11.

- run1: xong 05:40:43.141Z, md5 `b985564a09c1db29cb15dc55fb4a4d74`,
  101.919 B. run2: xong 07:05:02.998Z, md5
  `802984ded304a497d169b01f5777bbe7`, 101.919 B. run3: xong
  07:07:45.255Z, md5 `4098025f5dc593bb069f85190b5672a9`, 101.918 B.
  (Report JSON gốc ở /tmp, đã mất theo wipe #56 — stdout log 3 run
  còn trong scratch `parity264-runrun{1,2,3}-attempt1-stdout.log`,
  ghi "TỔNG: 55/56 ĐẠT; CHƯA ĐẠT: N2a-pitch-artifact-440" cả 3 run;
  md5/size trên ghi lúc chạy.)
- N2a-440: worst_err_st 0,39800236722239146; worst_AM_depth
  0,533859756390392; worst_sideband_ratio 0,16009137668798298
  (bit-identical 263 và giữa 3 run).
- ffmpeg decode (chirp/longA/polluted/longB): run1 0,502/1,344/1,884/
  1,643 s; run2 1,098/6,473/7,056/6,132 s (chậm hẳn — máy bận lúc
  07:05Z); run3 0,484/2,056/2,22/1,791 s. Chỉ 4 thời gian wall-clock
  này khác nhau giữa các run — mọi số đo khác bit-identical.
- **Verdict: HOLD UNMET (chuỗi 65 → 66 đề xuất).** Parent phán ở §14.2-264.

## §2. Đối chiếu P1-264 — arm G (means độc lập, 13 run, rep1+rep2)

Script `means-264-p4.py` (sửa tay 17/17 patch từ bản sed-copy sai:
pool đúng 13 run 261+262+263+264 theo RUNS của `means-264-p1.py`,
arm G = "frame-2-gauss-center", đọc ĐỦ rep1+rep2). Chạy 07:30:12Z,
gate CLEAN. Kết quả `means264-p4-out.txt`.

### §2.1 Pooled A–G — KHỚP P1 TỚI 4 CHỮ SỐ

| Arm | Định nghĩa | stab10 pooled (P4) | P1-264 §3 | Khớp |
|-----|-----------|-------------------|-----------|------|
| A | time-33 | 20,8142 (sd 1,18, n=3) | 20,8142 | ✓ |
| B | frame-2 (baseline) | 17,4114 (sd 2,11, n=6) | 17,4114 | ✓ |
| C | off | 20,7572 (sd 1,41, n=6) | 20,7572 | ✓ |
| D | frame-1 | 20,5541 (sd 3,66, n=6) | 20,5541 | ✓ |
| E | frame-3 | 20,2561 (sd 1,43, n=6) | 20,2561 | ✓ |
| F | frame-2-center | 19,0596 (sd 2,95, n=6) | 19,0596 | ✓ |
| **G** | **frame-2-gauss-center** | **17,9915 (sd 2,30, n=6, 16,09–21,40)** | **17,9915** | ✓ |

- Chênh lệch: G−B = **+0,58**; G−F = −1,07; G−A = −2,82; G−C = −2,77;
  G−D = −2,56; G−E = −2,26 — KHỚP P1 §3 từng số. stab9v: G 17,46
  vs B 17,79 (−0,33) — KHỚP P1. **Arm G: BỊ BÁC BỎ** (không ≤ 15,
  không tốt hơn B). **H1 VẪN MỞ.**
- Per-rep G (P4 đo lại từ compare JSON): rep1 stab10 **18,1500**
  (t1 16,9091 / t2 16,1404 / t3 21,4004); rep2 **17,8329** (t1 16,0885 /
  t2 17,0168 / t3 20,3935) — KHỚP P1 §2.1/§2.2 từng số. stab15 rep1
  14,2468 / rep2 18,6981; stab21 rep1 18,1181 / rep2 17,7399; bal
  rep1 17,6785 / rep2 17,4743 — KHỚP P1.
- **Kiểm từng slot §2.1/§2.2:** 25 rows/rep trong compare JSON;
  mọi MAE P1 trích (stab10/15/21 × t1/t2/t3, stab6, none, 5 noise
  controls) KHỚP JSON tới 4 chữ số cả 2 rep. Noise controls:
  static720/stab10 2,2926/2,2931; noisy720/d05 5,2495; noisy1080/d05
  4,8134; interlaced720/deint0 2,4000; comb720/deint-d05 5,9985 —
  KHỚP 263 tới 2 chữ số (pipeline đo ổn định).
- Seek-compare: rep1 "when" 2026-12-09T07:07:04.713Z; rep2
  07:14:44.659Z — KHỚP P1. Seek comb @1/2/3 s: 5,7087 / 5,9985 /
  6,2161, byte-identical 2 rep — KHỚP P1 §2.2.

### §2.2 FPS — KHỚP P1 (cả 2 rep SẬP)

- G rep1: off **5,98** / stab10 4,23 / bal 1,67 (rfMean stab 93,06,
  trackCalls 18, rfN 20). G rep2: off **12,36** / stab10 8,18 / bal
  3,47 (rfMean stab 60,39, trackCalls 38, rfN 41) — KHỚP P1 §4.
- FPS sạch 261–264: chỉ 261-B rep3 (off 26,70, tỉ lệ 0,85×) — KHỚP
  P1 §4.3. **FPS KHÔNG ĐẠT 1,00×** (pooled 0,85×).
- Validity: 16/16 played valid cả 2 rep (P1 ghi 23/23 snapshots =
  15 main + 8 seek — cùng dữ liệu, mẫu số khác nhau do đếm played
  vs snapshot). Attempts rep1 {1: 23}; rep2 {1: 22, 2: 1} (slot
  attempt-2: shaky1080/bal) — KHỚP P1 §5.1.
- Settle (16 played/rep): rep1 exact=3 / stable=13, overshoot
  0,165; rep2 exact=3 / stable=13, overshoot 0,183 — KHỚP P1 §5.1.

### §2.3 Reseed scan — KHỚP P1 §5.2

Chạy `reseed-scan264.py` từ kit P1-264 (RUNS đã sửa thành
[("G",1),("G",2)] — xem §6) lúc 07:30:27Z, gate CLEAN.

- rep1: 16 played; **26 drops — GIỮA LUỢT PHÁT: 0; BIÊN playId: 26**;
  tailFull bước lùi CÙNG playId: **0**.
- rep2: 16 played; **36 drops — GIỮA LUỢT PHÁT: 0; BIÊN playId: 36**;
  tailFull cùng playId: **0**.
- Chi tiết khớp P1: static720/stab10 rep1 có gap −73 (frame 37 ← 110,
  playId 14→15 — biên playId, không phải giữa lượt phát).
- **0 bước lùi cùng playId cả 2 rep** — RESEED=4 + tracked=1 vẫn giữ.

### §2.4 Slot `none` rep2 — KHỚP P1 §2.3

- none rep1 2,2566 / rep2 **20,4488** (P4 đo lại từ JSON: 2,26 /
  20,45) — cùng mẫu F rep2 263 (22,46). Slot đã loại làm đối chứng
  nhiễu từ các đợt trước — không ảnh hưởng pooled stab10. P4 đồng ý
  với P1: không dùng `none` để kết luận gì thêm.
- Field-diff đầy đủ (P4 chạy compare độc lập): **KHÔNG chạy được ở
  264** — script `mae-fielddiff264-p4.py` còn PAIRS F của 263 và
  P4-side compare JSONs chưa được tạo (xem §6.3). Thay thế bằng:
  kiểm từng slot §2.1 (§2.1 trên) + means độc lập + reseed +
  seek-compare — tất cả KHỚP. Ghi nhận trung thực, không giấu.

### §2.5 P1-264 còn lại (đọc từ LIMITS 30.139 B / `a990ddcb`, 07:27:54Z)

- DECODE waiter: 2 lần false GO (05:52:54Z, 06:11:33Z — khoảng trống
  giữa D1 chết/restart; P1 không hành động theo false GO nào) — đúng
  quy ước; xác minh P1 §6.
- Bundle cuối đổi hash trong đợt: dist hiện `index-BxpVwgFl.js`
  (1.814.120 B, md5 `d02b0425fcdd21253de025f71e6c4e8c`, mtime
  05:43:51Z); hash cũ kGV2iAMw `ca7c2bf1` KHÔNG còn trên đĩa (find
  ~/workspace = 0 kết quả) — KHỚP P1 §9. P1 verify build cuối
  07:23:58Z byte-identical với dist đang chạy; P1 KHÔNG flip dist
  (COPY_DIST=0 cả 2 run; bundle thử nghiệm G `index-DD7FUU9B.js`
  md5 `fb3b6004` chỉ ở /tmp). P1 đề xuất GIỮ BxpVwgFl — parent quyết
  ở §14.2-264 (P1 §9(d)).
- Final checks P1 (đã đọc, không chạy lại — P1 là chủ): tsc exit 0;
  tests 245–264 PASS, FAIL=0; vite build exit 0; click-test
  enhance-preview 8/8 PASS — KHỚP P1 §8.
- Đề xuất hướng 265 của P1 (parent quyết, P1 §9(e)): (1) thay đổi
  cửa sổ W (≠ 10); (2) chọn display-frame/delay; (3) estimator.
  P4 không thêm hướng mới.

## §3. Đối chiếu P2-264 — tone / clock / volkey / kfvol / postfix / preview / duck

**P2 LIMITS CHƯA NỘP lúc P4 chốt (07:46Z).** Mọi mục dưới là đo độc
lập của P4 trên dữ liệu gốc P2-264 — P4 đã kiểm freshness TRƯỚC khi
đo (bài học 263): pan264a–d startedZ 07:08:11/07:09:08/07:10:12/
07:11:12Z, md5 khác 263; volkey run1–8 startedZ 07:20:03–07:39:14Z,
bundle `index-BxpVwgFl.js` xuyên suốt; render264-results.json md5
`032fcbcc` (263: `ebf30082`); kfvol237.wav render tươi 07:07:53Z
(md5 `ded03b96` — xem §3.4).

### §3.1 Tone — 0/56 ĐẠT, max 0,048732 dB

Script `tone264-p4.py` (đo lại độc lập từ pan264a–d render kết quả),
chạy 07:13:12Z, gate CLEAN. Kết quả `tone264-p4-out.txt`.

- **TONE ngoài cửa sổ đầu: n=56, vượt 0,055: 0/56 — ĐẠT.** Max CHÍNH
  XÁC **0,048732 dB** (lan b, stereo-wav-steps, pan −0,5) — tốt hơn
  263 (0,051036 dB) 0,002304 dB; biên ngưỡng 0,006268 dB.
- Top 5: b wav-steps −0,5 +0,048732; d mp3-steps −0,5 +0,047796;
  d mp3-steps −0,5 +0,046135; d mp3-steps +0,5 +0,045913;
  c mp3-steps −0,5 +0,045304.
- Gom cửa sổ đầu: n=64, 0/64 vượt, max 0,048732 dB (đồng nhất).
- Sweep dropout thực [0, 0, 0, 0] (thô [1, 1, 0, 1]) — không có
  dropout thật nào.
- **VID: n=28, vượt 0,12: 0/28 — ĐẠT.** Max **0,054600 dB** (lan b,
  vid-mp4-steps-long, pan −0,5). Top: b +0,054600; a +0,048075;
  d −0,047100; c +0,045112; a (pan 0) +0,044538.
- **VID cửa sổ đầu (ngưỡng chuỗi 0,05): 4/4 SẠCH** — a −0,012464 /
  b −0,045159 / c +0,027031 / d +0,034474 (tất cả < 0,05).
  Nhưng **0/4 yên** → theo tiền lệ 261 (4/4 sạch nhưng 0/4 yên →
  GIỮ) → **chuỗi vid GIỮ 0**. Parent phán.

### §3.2 Đồng hồ (ii) — 10/44, yên 0/11: KHÔNG ĐẠT

Chạy `clock264.py` của P2 độc lập (cả 11 pass: a/b/c/d/q1–q7),
07:11:44Z, gate CLEAN. Kết quả `clock264-p4-out.txt`.

| Pass | ≥0,90× /4 | load1 | warmup | Yên? |
|------|-----------|-------|--------|------|
| a | 2/4 | 3,16 | 290 | KHÔNG |
| b | 0/4 | 2,64 | 248 | KHÔNG |
| c | 0/4 | 1,25 | 255 | KHÔNG |
| d | 0/4 | 1,64 | 263 | KHÔNG |
| q1 | 0/4 | 7,36 | 250 | KHÔNG |
| q2 | 0/4 | 10,8 | 270 | KHÔNG |
| q3 | 4/4 | 9,98 | 353 | KHÔNG |
| q4 | 3/4 | 6,62 | 246 | KHÔNG |
| q5 | 1/4 | 4,04 | 266 | KHÔNG |
| q6 | 0/4 | 3,75 | 278 | KHÔNG |
| q7 | 0/4 | 2,23 | 206 | KHÔNG |

- Tổng **10/44** case ≥0,90× (263: 1 pass yên; 264: **0/11 yên** —
  mọi pass đều fail load1 ≤3,0 và/hoặc warmup ≥300). **Đồng hồ
  KHÔNG ĐẠT (ii), chuỗi GIỮ 0.** Tệ hơn 263 (có 1 pass yên q4).
- q3: 4/4 ≥0,90× nhưng load1 9,98 → không yên; q4: 3/4 nhưng load1
  6,62. Chuỗi yên 0 → 0 (không tính lại từ 1 — chưa có pass yên nào).

### §3.3 Volkey v2 — 8/8, max 0,1620 dB

Script `volkey264-p4.py` (đo lại độc lập từ preview264pf-results
run1–8, startedZ 07:20:03–07:39:14Z), gate CLEAN.
Kết quả `volkey264-p4-out5.txt` (lần chạy cuối tổng hợp đủ 8 run;
`volkey264-p4-out.txt` … `-out4.txt` là các lần chạy trước đó).

| Run | v2 MAX ngoài cửa sổ đầu | Cửa sổ |
|-----|------------------------|--------|
| 1 | 0,1518 dB | [1,2) dR |
| 2 | 0,1561 dB | [1,2) dR |
| 3 | 0,1536 dB | [1,2) dR |
| 4 | **0,1620 dB** | [1,2) dR −0,1620 |
| 5 | 0,1612 dB | [1,2) dR |
| 6 | 0,1618 dB | [1,2) dR |
| 7 | 0,1602 dB | [1,2) dR |
| 8 | 0,1548 dB | [1,2) dR |

- **Max toàn bộ: 0,1620 dB (run4)** — nhỉnh hơn 263 (0,161 dB) đúng
  0,001 dB; tất cả 8 run max ở cửa sổ [1,2) dR. Gom max: run6
  1,0336 dB (cửa sổ [0,1), loại khỏi verdict v2 theo quy ước).
- **Verdict v2: ĐẠT** (max 0,1620 dB, mọi run < 0,20 dB). P2 phán
  chuỗi ở LIMITS của P2 (chưa nộp).

### §3.4 Kfvol — W1' 4/4 PASS, max 0,0295 dB; run3 W1-head bất thường

Script `kfvol264-p4.py`, chạy lại 07:43–07:44Z sau khi sửa lỗi tham
chiếu (xem §6.2). Kết quả `kfvol264-p4-out.txt`.

- **Tham chiếu đúng: `kfvol237.wav`** (spec 10-keyframe, render tươi
  07:07:53Z trong 264, md5 `ded03b96` — IDENTICAL 263; RMS L
  −25,3343 / R −25,3393 — khớp 263 "−25,33/−25,34").
- **W1' [0,4, 0,8) (v2):** run1 +0,0167/−0,0217; run2 +0,0204/−0,0244;
  run3 +0,0199/−0,0254; run4 +0,0190/−0,0293. **Max 0,0295 dB**
  (run4 dR) — ngang 263 (0,0296). **4/4 PASS ≤0,0315.**
- MAX 5 cửa sổ: run1 0,0216; run2 0,0242; run3 0,1428; run4 0,0280.
- **Run3 W1-head bất thường: v2 −0,4227/−0,4161** (run1/2/4 ≈ −0,02)
  — lệch ~0,4 dB ở đầu cửa sổ, MAX run3 0,1428 cũng từ đó. P4
  **cờ cho parent/P2** (không tự phán nguyên nhân — có thể là render
  run3 lệch một mẫu đầu). Các cửa sổ khác của run3 bình thường
  (W1' +0,0199/−0,0254).
- **rvk264.wav (render-vk, đo riêng):** spec khác 263 CHỈ ở trường
  name → md5 byte-identical 263 (`e332aa90`) là **KỲ VỌNG**
  (deterministic), không phải stale. RMS/peak/8 cửa sổ khớp
  `render264-vk-results.json` tới 4 chữ số: RMS L −30,7558 / R
  −30,7441; lr_ratio 0,0117 dB; Goertzel 440 L −28,02 / R −94,24;
  660 L −99,06 / R −28,02.

### §3.5 Audiomix — 6/6 identical 263; Postfix — flat == nested byte-identical

- **Audiomix** (`audiomix264-p4.py` viết tươi cho 264, chạy
  07:14:15Z, gate CLEAN; `audiomix264-p4-out.txt`): JSON 264 == 263
  tới 4 chữ số cả 6 spec; RMS đo lại từ WAV khớp JSON (<0,0005 dB);
  **6 wav + 6 mp4 byte-identical 263** (p0 `450a043c`/`34f3d604`,
  p0.5 `42f8927e`/`a6c9a27c`, p1 `c9943822`/`737405b3`, pm0.5
  `02f78807`/`5f97ac06`, pm1 `921be1f1`/`0c5bc256`, vid-p-05
  `d646d1db`/`43665a55`).
- **Postfix** (render tươi 05:46:24–05:46:38Z, TRƯỚC S1):
  **flat == nested BYTE-IDENTICAL** — wav `9247185e`, mp4
  `6318429b`, shorts `63f9fad3`/`999499c0`; start_time cả 2 = 0,978;
  PSNR inf; W1/W2/W3 dL=dR=dLa=dRa=0. **Dị biến 263 (nested mất
  0,978 s offset) KHÔNG tái hiện** — nested đã trở lại 0,978.
  Chuỗi sạch đề xuất **0 → 1** (parent quyết — xem (i)-263: chuỗi
  8 GÃY → 0 ở 263).

### §3.6 Preview — max |Δ| aligned 0,0139 dB; Duck — [1,3) ~−1,2 dB

- **Preview** (`preview264-p4.py`, đo lại độc lập; `preview264-p4-out.txt`):
  W1 +0,0057/−0,0083; W2 +0,0000/−0,0081; W3 +0,0139/+0,0094;
  **max |Δ| aligned 0,0139 dB** (263: 0,0065 — xấu hơn ~2×);
  warmup 343. KHỚP `preview264pf-results.json` của P2 (startedZ
  07:06:17Z) tới 4 chữ số.
- **Duck** (`duck264-p4.py`, chạy 07:17:41Z, gate CLEAN;
  `duck264-p4-out.txt`): ON vs OFF trong voice [1,3): dL/dR
  ≈ −1,20/−1,20 … −1,23/−1,24; ngoài cửa sổ ≈0,00; [3,3.5) −0,23.
  **Oneclip264pf.wav md5 `1b0e264c` == 263**: [0,1) −21,19;
  [1,5) ~−21,07; [5,6) −23,89; [6,7)/[7,8) SILENT (cùng hành vi
  render như 263, không phải hồi quy).

## §4. Đối chiếu P3-264 — N11b / (A) / drift (LIMITS 55.651 B / `424787f6`, 07:20:44Z)

P3 đã nộp đầy đủ 3 cờ. P4 đọc toàn bộ LIMITS P3 + chạy lại độc lập
từ kit P3-264 (KHÔNG dùng bản copy cũ — kit đã verify bằng `comm`
27/27 trước khi chạy, P3 kiểm lại sau #56 lúc 07:12Z).

### §4.1 Rerun byte-identical (P4 chạy độc lập, gate CLEAN)

| Script | Kết quả P4 | Ghi chú |
|--------|-----------|---------|
| final264.py | **BYTE-IDENTICAL** md5 `76a48b296af1839ff4a7cddff1448e6b` | `final264-p4-out.txt` |
| analyze264.py | **6/6 section byte-identical** | Chỉ khác thứ tự nối (P4 chạy long,a,b,c,d,smoke; P3 chạy a,b,c,d,long,smoke — md5 khác vì thứ tự nối, nội dung từng section identical) |
| clamp-scan264.py | **BYTE-IDENTICAL** md5 `1f45ea284afa068a68c0a3a7379c6ebc` | `clamp-scan264-p4-out.txt` |
| jlive264.py | **BYTE-IDENTICAL** | `jlive264-p4-out.txt` |
| pf264.py | **BYTE-IDENTICAL** | `pf264-p4-out.txt` |
| longA264-dive-264.mjs | **5 cụm JSON IDENTICAL + 5 dive log IDENTICAL** | Copy sang scratch P4 (chỉ đổi thư mục out; cùng input tuyệt đối); kích thước khớp P3 từng byte |

### §4.2 (A) — ĐẠT, 0 mẫu RMS=0; sampler v2 CHẠY lần đầu

- **(A): 0 mẫu RMS=0 sau âm thanh đầu tiên ở mọi pass** (long/a/b/c/
  d/smoke) — **ĐẠT**. Chuỗi đề xuất **0 → 1** (parent quyết).
  Khoảng mẫu lớn nhất: long 1346,7 / a 711,4 / b 1885,1 / c 903,7 /
  d 1506,3 / smoke 432,3 ms (tất cả < 3.000 ms) — KHỚP P3 §10.
- Records: long 6.126 (ph1 4.514 + ph2 1.612), a 4.657 (3.041+1.616),
  b 4.740 (3.068+1.672), c 4.546 (2.898+1.648), d 4.461 (2.967+1.494),
  smoke 3.850 (1.735+2.115); **tổng 28.380** — KHỚP P3 §10.
- playOk Δ ph1-only: long 268 / a 160 / b 154 / c 168 / d 162 = 912
  driver; smoke 80. ph2: 84/76/77/73/78 = 388 driver; smoke 91.
  playFalse=0 mọi nơi; PFR 0 — KHỚP P3.
- J live ph1: **36 rebuild, 0 trượt** (263: 27/27); biên hẹp nhất
  a 7,255 s / b 6,719 s / c 8,616 s / d 8,107 s / long 7,314 s.
  J15: 660 rebuild, 6 truly distinct (không đổi). J12: 817 rebuild,
  26 truly distinct (không đổi). Vọt >2×: 91 cặp; 2 mới ở 264
  (a #4, long #10). flush ≥6 s: ph1 21/41; mọi phase 28/59.
  demux >900 ms: 2 (d rebuild 1008, long rebuild 1308).
  Re-decode: long −2.552 / a +787 / b −1.150 / c −21 / d −757 ms.
  — KHỚP P3 §10/§13.1.
- **Early-rate: 11/20 = 55,0% > 15% → sampler v2 CHẠY** (a 4/7,
  long 7/13) — KHỚP `early-rate264.log` của P3 từng số.
  SAMPLER264-ON tạo 06:33:29Z; conc264-b/c/d.log tồn tại.
- Bundle mới `index-BxpVwgFl.js` md5 `d02b0425` — KHỚP P1/P2/T8.
  abortedW1=False, hog=False mọi nơi.
- **Sampler Pearson flush~chromeCpu r=−0,051 (n=31)** — không tương
  quan; chromeCpu mean 132,2% (P3 §0).

### §4.3 N11b — n=84 GIỮ, DAT 76/84

- Script `n11b264-p4.py` (sửa tay base n=84: 83-list + 2.535 chèn
  sau 2.530; tổng 252.633; median 2,369; mean 3,008 — verify bằng
  python trước khi chạy). Chạy 07:28:14Z: **n=84, 0 điểm mới, median
  2,369, mean 3,008, DAT 76/84 — KHỚP final264 từng số.**
- N11b từng pass (P3 §10, P4 đối chiếu JSON): a decode 3,875 ms
  loadPreClick 2,42; b 4,282 ms 2,49; c 4,412 ms 4,04; d 4,344 ms
  3,60; long 6,078 ms 7,49 — tất cả KHÔNG đủ điều kiện, n giữ 84.
- Clamp: driver 22 (a 4, b 6, c 4, d 4, long 4), smoke 11,
  **TỔNG 33**, replay-ph≤270.6 = 0 (263: driver 38) — KHỚP P3.
- **(i) (P3' yên): 0** — VỀ 0 (xem §9: stall không có seq để kiểm).

### §4.4 Drift — tệ hơn đợt thứ 3 liên tiếp

- Clusters **106** (long 36 / a 17 / b 19 / c 18 / d 16) vs 88 ở 263.
  Over-bar kept **679** (long 179 / a 117 / b 110 / c 160 / d 113)
  vs 628 ở 263. **Drift TỆ HƠN** — chuỗi GIỮ 0.
- inPass long 4.263 / a 2.841 / b 2.853 / c 2.709 / d 2.732
  (tổng 15.398); kept sau lag filter 4.202/2.822/2.833/2.690/2.713
  (tổng 15.260; lag-filtered 138) — KHỚP P3 §10.
- Over-bar FROZEN/MOVING: long FROZEN 172 med 0,530 / MOVING 7 max
  1,278; a FROZEN 115 / MOVING 2 max 0,619; b FROZEN 104 / MOVING 6
  max 0,852; c FROZEN 160 / MOVING 0 max 0,659; d FROZEN 110 /
  MOVING 3 max 1,807 — KHỚP P3 §10.

### §4.5 Cửa DECODE thật (P3 §13.2/§14 — P4 verify epoch bằng `date -d`)

- S1 [05:47:35Z, 05:49:32Z]; G1 [05:49:32Z, 05:51:25Z] 113 s;
  D1a [05:51:25Z, 05:52:09Z] ABORTED (BOOT_NUM=236 sai trên #237);
  D1b [05:53:01Z, 06:10:46Z] KILLED BY DISK QUOTA (long OK 05:58:13Z,
  probes a/b/c/d chết lặng EDQUOT; P3 kill driver 06:10:36Z);
  D1c [06:14:38Z, 06:58:58Z] (rerun sạch — long + a/b/c/d, 5/5 OK
  att1, GO 06:58:58Z).
- Driver log (đọc-only): smoke 05:47:35Z (boot #236); driver attempt
  1 start 05:51:25Z (boot #237), long att1 exit=0 05:52:07 nhưng
  KHÔNG OK (thiếu JSON hoặc abortedW1) → GO trap 05:52:09;
  restart 05:53:01, long OK 05:58:13; restart LẠI 06:14:38, long OK
  06:20:02; normal-a OK 06:33:19; b OK 06:42:36; c OK 06:50:21;
  d OK 06:58:58; marker GO 06:58:58.
- **Orphan run-once-d (hậu quả kill D1b):** sống sót sau kill
  (reparented), trip GOOD2 ~06:24, probe d hoàn thành 06:27:55Z
  (d.json 5.623.076 B, boot 237, loadPreClick 1,62 — không đủ điều
  kiện N11b); rerun D1c ghi đè d.json lúc 06:57:59Z — JSON cuối là
  của D1c sạch.
- P3 §0: S1 marker +11m44s sau mở đợt, TRỄ 1m53s so với mốc 10 phút
  05:45:51Z (build vite ~112 s vì P1-264 sửa nhiều file nguồn;
  smoke trễ 1m44s so với slot (A) end). Watcher restart 05:52:56Z
  trên #237. Chromium 1255 vẫn thiếu (lần thứ 8); probe dùng
  chromium-1254 (Chrome for Testing 158.0.8127.18). Suite 148/148
  PASS. AB-NOFIX PASS.

## §5. Guards (chạy 07:31–07:33Z, gate CLEAN mỗi lần)

| Guard | Lệnh / file | Kết quả |
|-------|-------------|---------|
| fail-stop | `failstop264-test.sh` (marker giả, 3 precheck) | **rc=3 — BLOCKED ✓** |
| tsc-fromroot | `npx tsc --project apps/web/tsconfig.json` (từ repo root) | **rc=0, log trống ✓** |
| tsc-appsweb | `cd apps/web && npx tsc` | **rc=0, log trống ✓** |
| vite | **CỐ Ý KHÔNG chạy** (novite — theo quy ước 263) | Bundle xác minh trực tiếp: dist `index-BxpVwgFl.js` md5 `d02b0425fcdd21253de025f71e6c4e8c` — KHỚP P1/P2/P3/T8 |
| parity-test | `node scripts/parity264-run-test.mjs` | **PASS 40 test, rc=0 ✓** (`parity264-test.log`) |
| wide | `node wide-rederive-264.mjs` | **20/20** — KẾT HỢP 20/20 \| band 20/20 \| WIDE 20/20 ✓ |
| playfalse | `playfalse264-run.mjs` | **rc=0 — VERDICT: FIX (A) ĐÃ KIỂM CHỨNG ✓** (fingerprint=CO, unitControl=OK, negativeControl=OK; clamp C3-loop fires đúng tại trigger, playFalse giữ 0) |
| playfalse-ab | `playfalse-ab264-run.mjs` | **PASS ✓** (NOFIX loop1 pf+1, hbr+1, po+1, pc+1, hlr+0; loop2 pc=0, hlr=1, pf=0) |

- Lưu ý: lần chạy đầu tsc-fromroot của P4 dùng `npx tsc --noEmit`
  trần từ root → rc=1 + help text (không có tsconfig ở root) — đó là
  **lỗi lệnh của P4**, không phải lỗi kiểu; lệnh đúng (có
  `--project apps/web/tsconfig.json`) rc=0.

## §6. Kit + bẫy đã gặp trong đợt (ghi lại để 265 tránh)

1. **2 file kit THIẾU lúc mở đợt (sed-copy bỏ sót):** `parity264-run-test.mjs`
   và `playfalse-trigger264.test.ts` không tồn tại (mọi đợt 191–263 đều
   có cả 2). Đã tạo bằng sed từ 263 lúc 07:31–07:33Z: parity264-run-test.mjs
   1.414 B / `57174321` (07:31:27Z); playfalse-trigger264.test.ts 17.507 B /
   `4c062d6f` (07:33:19Z); 0 leftover "263"; `node --check` OK; cả 2 chạy
   PASS sau đó (§5). **Bài học: sau sed-copy, liệt kê kit 264 và đối
   chiếu với kit 263 file-by-file trước khi chạy — đừng tin sed-copy.**
2. **kfvol264-p4.py — lỗi của P4, đã sửa 07:43–07:44Z:** P4 "sửa" đường
   render từ `out/kfvol237.wav` thành `out/rvk264.wav` — SAI. Kfvol
   xcheck dùng spec 10-keyframe (t=0/1/1.5/2.5/3/4/4.5/5.5/6/8) trong
   khi rvk264.spec.json là spec 5-keyframe (t=0/2/4/6/8) — so preview
   với rvk264.wav cho delta +5,5 dB vô nghĩa. Tham chiếu đúng là
   `kfvol237.wav` (render tươi 07:07:53Z, md5 `ded03b96` identical 263).
   Đã revert đường dẫn; kết quả đúng ở §3.4. **Bài học: đừng đổi
   tham chiếu chỉ vì tên file trông "cũ" — spec quyết định, không phải
   tên.**
3. **decode-scan264.py — sửa tay WINDOWS theo cửa thật 264** (S1
   1796795255–1796795372, G1 1796795372–1796795485, D1a
   1796795485–1796795529, D1b 1796795581–1796796646, D1c
   1796796878–1796799538 — epoch verify độc lập bằng `date -d`).
   Chạy 07:24:18Z — xem §8.
4. **means-264-p4.py — sửa tay 17/17 patch** (pool 13 run theo RUNS
   của P1; đọc ĐỦ rep1+rep2; arm G = "frame-2-gauss-center").
   Syntax OK; kết quả khớp P1 tới 4 chữ số (§2.1).
5. **n11b264-p4.py — sửa tay base n=84** (83-list + 2,535 chèn sau
   2,530; tổng 252.633; median 2,369; mean 3,008 — verify bằng python
   trước khi chạy). Kết quả khớp final264 (§4.3).
6. **reseed-scan264-p4.py bản sed-copy là stub 0-byte — đã xóa.**
   Chạy từ kit P1-264 (`round264-p1/reseed-scan264.py`, RUNS sửa
   thành G) — kết quả khớp P1 §5.2 (§2.3).
7. **audiomix/duck/oneclip/perpass:** script .py không còn trong
   scratch 263 (chỉ còn -out.txt) — audiomix264-p4.py, duck264-p4.py,
   preview264-p4.py viết tươi cho 264.
8. **wait-batch264-novite.sh dòng 101 hardcode md5 bundle `ca7c2bf1`
   (của 263) trong log message — STALE.** Bundle hiện là
   `index-BxpVwgFl.js` md5 `d02b0425`. Verify bundle trực tiếp bằng
   md5 thay vì tin log. Định nghĩa step trong script vẫn chuẩn:
   tsc-fromroot / tsc-appsweb / parity-test / wide (xem §5).
9. **wait-p123-t9-264.sh (poll 1 s, cap 2 h) — P4 tự KILL lúc
   07:36:55Z** để tránh ghi trong W1; lần ghi cuối 07:32:08Z,
   trước khi W1 mở 07:34:51Z. wait-p3-264.sh (poll 30 s, cap 55 phút)
   TIMEOUT 06:46:12Z — lần ghi cuối rơi vào D1c (xem §8.3, P4 TỰ BÁO F).

## §7. Luồng khác — tóm tắt + đính chính (P4 đã đọc toàn bộ LIMITS đã nộp)

### §7.1 T2-264 (34.193 B / `887e87aa`, 07:21:35Z)

- **(m) #235 = 1 FINAL (đề xuất):** triple 14402/03/04, legs
  56,240/56,360/56,431 ms, run 73bcb82d SUCCEEDED finished
  1796792850 = **05:07:30Z**, cf 14 s. n(m) 122/145 → 123/146.
- **(m) #236 = 0 FINAL (đề xuất — mở rộng ngoài brief, tiền lệ
  T2-263 phán (m) #234):** 0 recovery events trong cửa sổ #236;
  n 123/146 → 123/147.
- **(m) #237 RAW = 1:** triple 14426/27/28, legs 63,786/64,025/
  64,109 ms, run 4cc87e3e đang chạy.
- **ENOSPC #233/#234/#235/#236 = UNDETERMINED FINAL (đề xuất):**
  chuỗi **135 → 139** (nếu cả 4 được chấp nhận), set 80 → 84,
  liên tiếp 70 → 74. #233: 0 điểm đo (brief ghi "relaunch 3
  @23:40:30Z" là relaunch-262-231, KHÔNG phải #233 — đính chính
  brief, xem §7.5). #234: relaunch 3 @02:39:41Z, mid 43
  @03:26:02Z, close LOST. #235: relaunch 0 @03:55:40Z, mid 27
  @04:26:02Z, close LOST. #236: relaunch 2 @05:39:16Z, mid/close
  LOST.
- **Replay #232 = FULL FINAL (đề xuất):** chuỗi FULL 6 → 7.
  CẢNH BÁO: T5-264 chưa nộp; T5 là authority — nếu T5-264 phán
  khác, parent lấy T5.
- OUTAGE: không mới (tổng 23); gap max cửa sổ 263 = 1.799,908 s
  < 1.900 s. CA #95 đã xác nhận (parent đã phán (h)-263).
- (p)(8)-263 đính chính ĐÃ XÁC NHẬN: W1 attempt1-1590cd9a kết thúc
  03:44:25Z exit 0, 9m22s TRƯỚC #54 — "#54 killed attempt1" là SAI.
- T2 §9: tổng live của 261 full = **8.523** (parent (p)(6)-262
  đính chính; "8.637" trong T5-262 §5b/§11 + T4-262 §0 là SAI do
  đếm trùng 114 mẫu frozen).
- T2 §9 đối chiếu: T01 6.630 B / `4f60bce3`; T1 15.730 B /
  `02b88392`; T7 25.938 B / `9b47426e`; T9 LIMITS 15.483 B /
  `78c9553c` (lúc T2 đọc, chưa .done); T56 watcher gen 8 spawn
  05:41:38Z pid 82913; POSTBOOT #236 flag 1.097 B / `8c0085a2`;
  POSTBOOT #235 flag 1.328 B / `46300636`.

### §7.2 T56-264 (24.778 B / `2bb7534c`, 07:33:32Z)

- **POSTBOOT #235 = PASS FINAL** (cờ 1.328 B / `46300636` — đính
  chính lỗi "1.329 B" của T56-263); **#236 = PASS FINAL** (cờ
  1.097 B / `8c0085a2`; poll0 816 B / `b9fcbb42`); **#237 = PASS**
  (chưa FINAL; cờ 1.832 B / `8c8c2827`; sửa tay 06:59:32–07:14:20Z,
  14m48s; dpkg 2→889 md5 `543eab51`; libc-bin.12 không phải .13).
- Replay #236: xong 05:35:41–05:37:53Z (2m12s), dpkg 1.569 md5
  `3e244c05`, cache 180, lists 37, GST 269. Replay #237: STALLED
  1h09m48s (F-264-T56-2), 0 apt tới khi sửa tay.
- Watcher: gen 8 chết theo #55; gen 9 (pid 82913, spawn 05:41:38Z)
  chết — nguyên nhân CHƯA RÕ (F-264-T56-1: turn-end hay #56);
  gen 10 (pid 3459, spawn 05:51:35Z) đang chạy trên #237.
  **Đính chính watcher-gen:** brief + cập nhật parent nói "gen 7
  đang chạy trên #235 — spawn gen 8 trên #236" — SAI theo đĩa:
  gen 8 đã chạy trên #235, gen 9 spawn trên #236 (header script
  ghi "kiep 7" do tái dùng).
- Harness trên #237: **5/5 KHÔNG FAIL, ALL DONE 07:30:19Z**
  (wk 84l10 E4 PASS, wk 85m4 P5 PASS, cr 84l10 E4 PASS,
  cr 85m4 P5 PASS, cr 86n2 P6 NO-STUCK). **86n2-clean đề xuất
  9 → 10; 84l10-clean GIỮ 0** (T56 PASS không phục hồi — owner T8).
  **STALE GIỮ 25** (ACQ 1.439, REL 1.414, orphans 25). Marker
  154 → 155. Suites: fail-loud 29/0/0, bootcheck-waiter 16/0/0,
  o8gate 9/0, waiter-glob 21/0/0. Quota chặn 06:12Z → dọn
  ~07:14Z; hidden_files 73G → 52G.
- T56-264 chỉ ra (P4 đã xác minh): T9-264 "T9-263 §3.7 #234
  maxbal 97,31%" → 97,29%; "§3.8 #235 first 74,25%" → 74,24%;
  T9-263 §3.7 #234 min bal 81,50% → 81,49% (xem §7.5).

### §7.3 T9-264 (LIMITS hiện tại md5 `a30cfdbe`, 07:44:49Z; FREEZE 07:35:51Z; .done CHƯA có)

- FREEZE 07:35:51Z (gate CLEAR; W1-ACTIVE mở 07:35:59Z theo poll
  của T9, 8 s SAU FREEZE; merge FREEZE tới khi W1 đóng).
  **Lưu ý P4 (xem §9):** marker birth trên đĩa là 07:34:51Z —
  T9 quan sát theo poll (lệch 68 s).
- **Pin #235 — số liệu đầy đủ (88 mẫu/sampler), T5-265 phán:**
  12 mẫu CEIL, 3 run (9 @04:54:43–05:02:43Z, 1 @05:12:43Z,
  2 @05:16:43–05:17:43Z), run dài nhất 9 < 10; mẫu cuối 96,25%
  CEIL, gap 241.772 kB (3,75%); max bal 6.443.824 (100,00% CEIL)
  @04:54:43Z; min avail 231.660 main @05:17:43Z / 258.224 live
  @05:17:41Z. (C1) nghiêng PIN; (C2) FAIL (re-pin @max-rise 50 s
  = 0,45× dưới off40); (C3) FAIL (burst 2.218,1 kB/s = 0,241×);
  (C4) mong manh. Xcheck method 2 khớp mọi số.
- **Pin #236 — số liệu đầy đủ (12 mẫu/sampler), T5-265 phán:**
  0 CEIL, mẫu cuối 72,48% CEIL, gap 1.773.352 kB (27,52%);
  max bal 90,85% CEIL @ mẫu đầu; min avail 532.044 main
  @05:43:16Z. (C1) KHÔNG PIN; re-pin 437 s. Quan sát ngắn (11 phút).
- **Pin #237 — đang theo dõi (104 mẫu/sampler tới FREEZE):**
  0 CEIL; đầu 63,64% CEIL @05:52:14Z → đỉnh 88,60% @06:11:15Z
  (maxbal 5.709.204) → cuối frozen 72,30% CEIL @07:35:24Z.
  T9-265 phán khi #237 chết.
- **E-247: không pin mới — đề xuất tổng GIỮ 11** (#235 run dài
  nhất 9 < 10; #236 0 CEIL; #237 0 CEIL tới FREEZE).
- **RAM-min 263 (ĐẦY ĐỦ, quan sát) = 231.660 main / 258.224 live**
  — THẤP HƠN frozen 316.780/382.476; KHÔNG phải kỷ lục (kỷ lục
  đứng 156.960 kB đợt 254). RAM-min 264 (frozen 07:35:51Z) =
  257.700 main / 522.580 live.
- **B2 #74 (263, ĐẦY ĐỦ) = 417 spike** (frozen 395 + 22 sau
  FREEZE; #234 268 + #235 149; top-comm cộng đủ 417: chrome 177,
  WebKitWebProces 69, hatch 57, MainThread 45, ffmpeg 28, bash 25,
  apt-get 7, find 3, MiniBrowser 2, npm 1, dpkg-deb 1, ffprobe 1,
  python3 1). **Live-check #82 (263, ĐẦY ĐỦ) = KHÔNG ĐẠT**
  (163 mẫu; max 2.555.132 kB = 40,61% GUARD; 0 mẫu ≥ GUARD;
  tổng live = 8.752 + 47 = **8.799**). Birefnet 263: 0 WOULD-FIRE,
  tổng FIRE GIỮ 2.
- **B2 #75 (264, frozen) = 519 spike** (#236 49 + #237 470; theo
  giờ 05:xx 92, 06:xx 230, 07:xx 197; load1max 12,12; top-comm
  cộng đủ 519). Theo cửa DECODE: S1 0, G1 0, D1a 0, D1b 34,
  D1c 222. **Live #83 (264, frozen) = KHÔNG ĐẠT** (116 mẫu;
  tổng live = 8.799 + 116 = **8.915**). Birefnet 264: 0 WOULD-FIRE,
  tổng FIRE GIỮ 2.
- **W1-1 (marker-quan sát):** W1-ACTIVE xuất hiện poll 07:35:59Z,
  CLEAR từ poll 07:40:00Z → cửa ước lượng [07:35:5xZ, 07:39:5xZ].
  6 B2 spike trong cửa marker-quan sát (07:39:27–07:39:57Z, SAU
  FREEZE — không tính vào B2 #75 frozen). Chờ T4-264 xác nhận cửa
  chính xác + verdict.
- **ENOSPC #237 (cho T2-265):** relaunch-264-237 = 0 @05:52:16Z;
  mid-264-237 = 15 @06:59:21Z (DEFERRED 37× bởi DECODE);
  close-264-237 ~08:30Z (driver-237 vẫn chạy).
- T9 gate-5: merge FREEZE dùng dedupe theo nội dung (`set`) —
  MẤT ~462 dòng `b2-spikes.log`; đã phát hiện và rebuild (kit
  b2-spikes.log = 7.476 dòng, 534 block, mỗi spike timestamp xuất
  hiện đúng 1 lần). Bài học: merge log theo số dòng/offset, KHÔNG
  BAO GIỜ dedupe theo nội dung.
- Lập trường của T9 về F của T9 (parent quyết, không tự quyết):
  (a) lan-1 append trong S1 chỉ đổi mtime tạm thời — mtime cuối
  trước merge là 05:50:16/17Z (G1, 0 F theo tiền lệ); (b) lan-2
  ghi vào /tmp (ngoài phạm vi quét), snapshot của chúng (T5 copy
  06:17:31Z) ĐÃ tính là F của T5 ở D1c — tính thêm T9 là đếm trùng
  cùng dữ liệu; (c) T9 không ghi file kit/docs nào trong cửa nào
  (chỉ daemon append + /tmp). Parent phán FINAL.

### §7.4 T8-264 (24.362 B / `e0a4ad93`, 07:40:24Z) — CHƯA ĐẦY ĐỦ

- T56-263 đối chiếu: cả 8 JSON khớp (0 lệch). T8-263 đối chiếu:
  cả 5 JSON khớp. T8-263 wk 84l10 trên #235: ok=False, E4 FAIL
  (reachedEnd=false, finalCt=3.967, finalEnded=false, restart
  8→10); T56 wk 84l10 PASS trên cùng #235 — cả 2 JSON đều thật;
  khác biệt là thời điểm launch (T8 04:03:55Z trước khi replay
  xong; T56 04:20:20Z sau khi verify PASS). Verdict parent (m)-263
  (GÃY 1 → 0) không đổi.
- Harness T56-264 đối chiếu từ đĩa: cả 5 JSON size/md5 khớp T56 §5.
- Cờ POSTBOOT xác nhận: #235 1.328 B / `46300636`; #236 1.097 B /
  `8c0085a2`; #237 1.832 B / `8c8c2827`; #234 1.489 B / `02a7f4c0`;
  #232 1.080 B / `0695831e`; #230 1.129 B / `d6f5c57f`.
- F-264-T8-1 đã giải quyết: 0 F (selfcheck ghi trong khoảng
  [05:52:09Z, 05:53:01Z] giữa D1a và D1b, ngoài mọi cửa).
- Harness của T8: attempt 1 fail 07:27:37Z (Xvfb:199 bận — của
  T56, pid 59862); attempt 2 giữ 180 s trong W1, bắt đầu
  07:39:02Z. **§1/§7/§8/§9 vẫn là placeholder [CHỜ-HARNESS-O8]/
  [CHỜ-HARNESS]/[CHỜ-O8] — O8, E4, 84l10-clean CHƯA có verdict
  lúc P4 chốt.** P4 KHÔNG phán thay; T8 cập nhật sau thì parent/
  T10 ghi nhận.
- T8 §12 đính chính (xem §7.5): (1) T7-264 §3/§6 sai giờ
  finished; (2) T8-263 §6 sai W2 run-1.

### §7.5 Đính chính + câu hỏi mở trình parent (p)-264

1. **T7-264 §3/§6: run 73bcb82d finished = "05:14:30Z" SAI → đúng
   05:07:30Z** (epoch 1796792850; T1-264 verify trực tiếp bằng
   `date -d`). **"Trước #55 562 s" SAI → đúng 982 s**
   (05:23:52Z − 05:07:30Z). Xác minh độc lập bởi BA luồng: T2-264
   §1 (trực tiếp `scheduler.job_runs` + eid 14414), T8-264 §12(1)
   (verify bằng `date -d @epoch`), và ghi chú của P1. cf=14 s
   không đổi → CA #95 KHÔNG TÍNH không đổi.
2. **T9-264 §7: balloon mẫu đầu #236 "90,86%" → đúng 90,85%**
   (5.854.312/6.443.824 = 90,8515%). T9 đã tự đính chính ở §3.9
   ("Max bal 5.854.312 (90,85% CEIL)").
3. **T9-264 §0: "/tmp KHONG bi wipe hoan toan theo #55" — sai câu
   chữ.** T2 §0/§9: file đó tạo SAU #55 (sau khi #55 wipe),
   nên "không bị wipe hoàn toàn" gây hiểu nhầm là file sống sót
   qua #55. Đúng: /tmp bị wipe bởi #55; file tạo sau đó.
4. **T56-263: cờ POSTBOOT #235 "1.329 B" → đúng 1.328 B /
   `46300636`** (T56-264 + T01-264 đo trực tiếp và khớp; T8-264
   §10 xác nhận lần nữa).
5. **T8-263 §6: W2 run-1 wk 84l10 của T56 ghi "Δ=0" → JSON nói
   restartDeltaNatural=3** (W2 vẫn PASS). Khoảng giờ "03:44–03:48Z"
   cũng lệch — JSON startedAt 03:46:03.897Z. Chỉ sai số/giờ;
   verdict không đổi (T8-264 §12(2)).
6. **T2-264 §2 đính chính brief:** brief ghi "#233 (relaunch 3
   @23:40:30Z?)" — số đó là relaunch-262-231, KHÔNG phải #233.
   #233 có 0 điểm đo.
7. **T9-263 §3.7/§3.8 (T9-264 đính chính):** maxbal #234
   6.269.020 = 97,29% CEIL (không phải 97,31%); mẫu đầu #235
   74,25% → **74,24%**; min bal #234 81,50% → **81,49%**
   (5.251.144/6.443.824 = 81,4911%).
8. **T5-262 §5b/§11 + T4-262 §0: tổng live "8.637" → đúng 8.523**
   (T2-264 §9; đếm trùng 114 mẫu frozen).
9. **Câu hỏi mở — W1 bắt đầu lúc nào?** T9 quan sát W1-ACTIVE
   xuất hiện ở poll 07:35:59Z; marker birth trên đĩa là
   **07:34:51Z** (P4 đọc stat trực tiếp lúc 07:36:46Z: t4
   .049844582, hf .052844582, repo .056844582). Lệch 68 s — có thể
   do chu kỳ poll của marker-watch. **T4-264 xác nhận cửa W1
   chính xác** (T4 LIMITS chưa nộp lúc P4 chốt).
10. **Câu hỏi mở — T56 run-3 times:** T56 §3.3 ghi "attempt3 ...
    normal-a 06:29:39Z; normal-d 06:55:11Z" trong khi P3 §13.2
    ghi normal-a OK 06:33:19Z, normal-d OK 06:58:58Z — có thể
    T56 ghi giờ bắt đầu probe, P3 ghi giờ hoàn thành. T4/T56 xác
    nhận nếu cần; không ảnh hưởng verdict.
11. **P4-263 §10 (đã biết):** "11 luồng = 23 entry" SAI số học —
    đúng 21 entry (4+1+3+2+1+2+2+2+2+1+1); tổng 13 luồng = 29
    entry (21 + P4 6 + T5 2). Lần này P4 đếm trực tiếp từ paths
    files (xem §10).

## §8. DECODE cross-check — quét độc lập KHỚP P3 từng nhóm từng cửa

Script `decode-scan264.py` (sửa tay WINDOWS theo cửa thật §4.5,
epoch verify bằng `date -d`), chạy 07:24:18Z, quét 267.071 file
(P3 quét 07:12:15Z, 249.768 file — P4 quét sau ~12 phút nên số file
lớn hơn do file sinh thêm sau GO). Kết quả `decode-scan264-out.txt`.

### §8.1 Bảng đối chiếu P4 vs P3 (trừ P3/P4 — P4 tự báo ở §8.3)

| Cửa | P3 (LIMITS §13.2) | P4 (quét độc lập) | Khớp? |
|-----|-------------------|-------------------|-------|
| S1 | 3 file (P3 2 + T56 1) | 1 file — T56 `round264-t56/smoke/test-waiter-glob-264t56.log`, mtime 05:48:06.480Z (birth 05:44:05Z, trước S1 nhưng ghi TRONG S1) | ✓ (P3 2 file là của P3, P4 trừ P3) |
| G1 | 5 file (tất cả P3) | 0 | ✓ (0 F theo tiền lệ) |
| D1a | 4 file (P3 3 + T56 1 birth) | 1 file — T56 `round264-t56/replay-watch-264-spawn2.log`, birth 05:51:35.074Z, size 0, mtime 06:13:44Z (ngoài mọi cửa) | ✓ (cùng nhóm T56 với S1 — không thêm F) |
| D1b | 2 file (tất cả P3) | 0 | ✓ |
| D1c | 25 file (P3 17 + T5 4 + T4 3 + P4 1) | 7 file — T5 4 + T4 3 (xem §8.2) | ✓ |
| repo-1 | 0 file mọi cửa | 0 | ✓ |
| dist/ | 0 file mọi cửa | 0 | ✓ |

**Quy ước biên:** P3 tính file có mtime đúng bằng mốc cuối cửa là
TRONG cửa (inclusive); P4 dùng half-open [t0, t1) nên gán chúng
sang cửa sau. Đã verify từng file — cùng tập hợp: smoke JSON/log
mtime 05:49:32Z (cuối S1 / đầu G1); file driver birth 05:51:25Z
(cuối G1 / đầu D1a); 17 file D1c của P3 = 14 file của P4 (half-open)
+ 3 file mtime đúng bằng GO 06:58:58Z (conc264-d.log,
driver-264.log, probe-264-longA-normal-d.log).

### §8.2 Chi tiết 7 file D1c (trừ P3/P4)

- **T5 (4 file, birth+mtime 06:17:31Z):** `lan2-snapshot-0617Z/
  ram-sampler.log` 3.352 B; `lan2-snapshot-0617Z/b2-spikes.log`
  38.117 B; `lan2-snapshot-0617Z/marker-watch.log` 7.298 B;
  `autotrigger-live/round264-t9-lan2/ram-sampler.log` 2.727 B.
- **T4 (3 file):** `poll-wait-t4-264.sh` 30.002 B, `monitor-264.sh`
  2.463 B (birth+mtime 06:23:49Z); `monitor-264.log` 108 B
  (birth 05:40:26Z, mtime 06:23:55Z).

### §8.3 P4 TỰ BÁO — 1 F trong D1c (+ 1 trường hợp thoát quét)

- **F-264-P4-1 (TÍNH — 1 F):** `round264-p4/scratch/wait-p3-264.log`
  (birth 05:44:55.864Z, **mtime 06:46:12.922Z**, 27 B, nội dung
  "P3-TIMEOUT 55min 06:46:12Z"). Loop wait-p3 của P4 (poll 30 s,
  cap 55 phút từ ~05:44:55Z) ghi dòng cuối TRONG D1c. **Đây là vi
  phạm cửa DECODE của P4 — tính 1 F.**
- **Trường hợp thoát quét (parent/T10 phán):**
  `wait-p123-t9-264.log` ghi 4 lần TRONG D1c (06:21:25Z, 06:31:30Z,
  06:41:34Z, 06:51:37Z — dòng interval 600 s) nhưng mtime hiện tại
  07:22:02Z (sau GO) nên thoát quét mtime — cùng cơ chế như caveat
  daemon của P3/T9. Loop đã KILL 07:36:55Z (lần ghi cuối 07:32:08Z,
  trước W1). **Parent/T10 quyết có tính thêm không.**
- S1/G1/D1a/D1b: **0 file P4** có mtime trong cửa (verify bằng stat
  trực tiếp + dump của P4).

### §8.4 Đề xuất DECODE (đồng ý với P3)

- **DECODE 130 → 134 (4 F):** T56 qua S1; T5 + T4 + P4 qua D1c;
  T56 ở D1a cùng nhóm với S1 nên không thêm F; G1 0 F theo tiền lệ.
- Caveat cho parent: (a) log daemon T9 thoát quét mtime (mtime
  07:04:04Z sau GO; nếu "daemon sống + ghi trong cửa" tính → +1 F
  = 135); (b) `wait-p123-t9-264.log` của P4 như §8.3; (c) P4 quét
  ~12 phút sau P3 (07:24Z vs 07:12Z) nên quét muộn có thể đếm thiếu
  file bị ghi đè sau GO.

## §9. W1-264 — attempt1 của T4 (quan sát trực tiếp; T4 LIMITS chưa nộp)

- **W1 mở 07:34:51Z** (cả 3 marker W1-ACTIVE: repo / hidden_files /
  round264-t4, birth 07:34:51.049–.056Z). T4 attempt1
  (preview-b-f3-flip-webkit, webkit 27.2, flip afterPass=5,
  wallMs=33296). Gate check của P4 lúc 07:36:43Z **BLOCKED đúng**
  (rc=3, không file nào được ghi — fail-stop hoạt động).
- **W1 đóng ~07:39–07:40Z** (marker biến mất ở lần check 07:40:59Z;
  T9 marker-watch: PRESENT 07:35:59Z, CLEAR từ 07:40:00Z; T8 ghi
  W1 đóng ~07:39Z, attempt kéo dài ~5 phút, log kết thúc 07:36:43Z —
  ngắn bất thường cho một attempt yên).
- File phân tích attempt1 của T4 (đọc-only, 07:38–07:39Z):
  labellag skippedLatest=1: (a)/(b) median 0f, max 3f, ≥5f 0,
  (c2)=0; skippedLatest=0: median 0f, max 4f, ≥5f 0, (c2)=0 →
  attempt sạch nhưng KHÔNG thêm (b) mới → theo quy ước 260/261
  **(b) GIỮ 10**. Per-pass: 17+ pass, load1 0,96 → 0,40 → 1,32
  (yên trong W1). Stall (P3'): "(c2)=0 — khong co seq de kiem P3'"
  — **yên #129 verdict chờ T4 LIMITS** (chưa nộp lúc P4 chốt).
- T4 poller chết 05:55–06:23Z do #56 (resume 06:23:55Z);
  DECODE-WINDOW mở 06:23:55Z / đóng 06:59:27Z theo poll 45 s;
  poll-t4.log tới poll #100 lúc 07:11:49Z, vẫn đang poll (theo
  P3 §13.2).

## §10. Nộp cờ + bằng chứng + nợ cho 265

- **3 cờ nộp:** (1) `docs/PHASE9_ROUND264_P4_LIMITS.md` (file này);
  (2) `docs/PHASE9_ROUND264_P4_LIMITS.md.done` (0 byte, tạo SAU khi
  LIMITS chốt); (3) `~/workspace/repo-1-push/paths-loop/
  phase9-round264-p4.txt` (NUL-delimited, đường dẫn TƯƠNG ĐỐI từ
  repo root, trailing NUL, chỉ file text đã đổi/thêm — 6 entry:
  LIMITS + .done + 4 script: parity264-run.mjs,
  parity264-run-test.mjs, playfalse264-run.mjs,
  playfalse-trigger264.test.ts).
- **Đếm paths-loop 264 (P4 đếm trực tiếp từ paths files, 07:45:21Z):**
  8 luồng đã nộp paths (P1 5, P3 3, T01 2, T1 1, T2 2, T56 2, T7 2,
  T9 2) = **19 entry**; + P4 6 entry → **25 entry** (P2, T4, T5, T8
  chưa nộp paths lúc P4 chốt — T10 đối chiếu khi đủ). Đếm bằng
  `tr '\0' '\n' | grep -c .` từng file — không cộng nhẩm.
- **Bằng chứng (kit `~/workspace/goals/capcut-clone-video-editor/
  hidden_files/round264-p4/`):** `parity264-report-runrun{1,2,3}-
  attempt1-stdout.log` (N2a 3 run — JSON gốc ở /tmp đã mất theo
  wipe #56, xem §1) + `scratch/` — final264-p4-out.txt,
  analyze264-p4-out.txt, clamp-scan264-p4-out.txt,
  n11b264-p4-out.txt, early-rate264-p4-out.txt,
  drift264-p4-out.txt, drift264-stats-p4-out.txt,
  decode-scan264-out.txt,
  means264-p4-out.txt, reseed264-p4-out.txt,
  tone264-p4-out.txt, clock264-p4-out.txt,
  volkey264-p4-out.txt, volkey264-p4-out2.txt,
  volkey264-p4-out3.txt, volkey264-p4-out4.txt,
  volkey264-p4-out5.txt, kfvol264-p4-out.txt,
  audiomix264-p4-out.txt, duck264-p4-out.txt (gồm oneclip264pf —
  không có file oneclip riêng ở 264), preview264-p4-out.txt,
  playfalse264-p4-out.txt, playfalse-ab264-p4-out.txt,
  failstop264-test.log, tsc264-fromroot.log, tsc264-appsweb.log,
  parity264-test.log, wide264-p4-out.txt,
  wait-batch264-novite.sh, status264-p4.md,
  check-gate264.sh, gate-run264.sh, wait-p123-t9-264.log,
  wait-p3-264.log, means-264-p4.py, n11b264-p4.py,
  decode-scan264.py, tone264-p4.py,
  volkey264-p4.py, kfvol264-p4.py, audiomix264-p4.py,
  duck264-p4.py, preview264-p4.py, drift264-p4.py,
  drift264-stats.py, early-rate264.py, clock264.py (kit P2-264,
  `round264-p2/clock264.py` — không copy về scratch P4).
- **Đính chính sau khi nộp (07:51–07:52Z, theo handoff #56 của
  parent 14:50 +07):** (a) header thêm #235 sống 5.405 s / #236
  sống 1.552 s + parent kiểm trực tiếp #56 lúc 07:21:40Z +
  P4 tự kiểm lại boot #237 lúc 07:50:14Z; (b) §3.3 sửa trích dẫn
  volkey thành `volkey264-p4-out5.txt`; (c) danh sách bằng chứng
  trên sửa 9 tên file sai so với đĩa thật (means/reseed/tone/
  volkey/playfalse/playfalse-ab/wide) + bỏ 2 file không tồn tại
  ở 264 (`oneclip264-p4b-out.txt`, `batch264-progress.log` — của
  đợt 263). Mọi số đo không đổi; chỉ sửa trích dẫn + bổ sung
  số boot. LIMITS mới (md5 ở báo cáo handoff) thay bản đã báo
  07:49:42Z.
- **Nợ cho 265:** P2-264 phán tone/clock/volkey/kfvol + chuỗi
  (tone 0/56, clock 10/44, volkey max 0,1620, kfvol W1' max
  0,0295 — P4 đã đo độc lập, chờ P2 xác nhận); T4-264 phán yên
  #129 + W1 + labellag (b)/(c2); T5-264 phán Replay #232 FULL +
  pin #234 FINAL + RAM-min 263 đầy đủ + B2 #74 / live #82;
  T8-264 bản cuối: O8 + E4 + 84l10-clean; T9-264 .done;
  T2-265 phán (m) #237 FINAL + ENOSPC #237; T9-265 phán pin
  #237 + theo dõi daemon lan 2; parent phán Reboot #55/#56
  THẬT/KHÔNG, DECODE 130/134/135, 84l10-clean, (q) parent-264.
- **Bài học đợt này (ghi lại để 265 tránh):**
  1. Sed-copy làm hỏng dữ liệu: N11b base, decode-scan WINDOWS,
     means RUNS pool, fielddiff PAIRS, compare script paths.
     Sau sed-copy PHẢI sửa tay windows/pool/pairs và kiểm lại với
     dữ liệu thật của đợt nguồn (như 263 — và P4 vẫn dính 2 lỗi
     mới ở 264: thiếu 2 file kit + kfvol sai tham chiếu).
  2. Liệt kê kit mới và đối chiếu file-by-file với kit đợt trước
     TRƯỚC khi chạy (bẫy §6.1).
  3. Đừng đổi tham chiếu chỉ vì tên file trông "cũ" — spec quyết
     định, không phải tên (bẫy §6.2).
  4. Loop wait/poll của chính mình cũng ghi file trong cửa
     DECODE — kill mọi loop ghi log trước khi DECODE mở, hoặc
     chuyển log sang /tmp (bẫy §8.3 — P4 dính 1 F).
  5. Quét DECODE muộn có thể đếm thiếu file bị ghi đè sau GO —
     quét ngay sau GO, và ghi rõ giờ quét.

## §11. Batch / stage (T10 tổng hợp ở §14.2-264)

- P4-264 stage 6 entry (xem §10): LIMITS + .done + 4 script.
  Không push. Không release/tag. Không code giả/mock.
- r264 và 204–264 cumulative: **T10 tính từ paths files** (P2/T4/
  T5/T8 chưa nộp lúc P4 chốt — P4 không cộng nhẩm tổng chưa đủ).
  Neo 204–263: 762 batch / 3.194 entry / 2.998 đường dẫn /
  2.954 file mới (parent-263 (c)).
- **Tiến độ sản phẩm đợt 264 (theo hướng user 25/11 — 6 mảng):**
  (1) Editing Core: arm G (frame-2-gauss-center) bị bác bỏ —
  H1 VẪN MỞ, không arm nào ≤ 15; FPS cả 2 rep SẬP (5,98/12,36).
  (2) Hiệu suất: FPS pooled 0,85× — chưa đạt 1,00×; RAM-min 263
  đầy đủ 231.660/258.224 kB (không phải kỷ lục).
  (3) AI Director: N2a #66 HOLD UNMET (chỉ FAIL N2a-440).
  (4) Creative Intelligence: tone 0/56 ĐẠT (tốt hơn 263);
  postfix flat==nested byte-identical trở lại (dị biến 263 đã hết).
  (5) Production QA: (A) ĐẠT 0 mẫu (chuỗi 0 → 1 đề xuất); sampler
  v2 CHẠY lần đầu (11/20 = 55%); đồng hồ KHÔNG ĐẠT (10/44, yên
  0/11); drift tệ hơn (106/679).
  (6) Release Engineering: bundle `index-BxpVwgFl.js` (md5
  `d02b0425`) — P1 đề xuất GIỮ, parent quyết; tsc + tests +
  click-test xanh.
