# PHASE9_ROUND257_LIMITS.md — Aggregate đợt 257 (T10-257 đóng)

> Đợt 257 = đợt thứ 65 thực chạy theo hướng mới (user 25/11; đợt 238 + 239 MẤT LƯỢT).
> Mở lượt cron 15:35:51 +07 08/12/2026 (08:35:51Z) trên boot #221.
> Hạn cứng 11:35:51Z (18:35:51 +07); hạn nộp sớm ~10:35:51Z.
> **§14.2 TRỐNG — để trống cho parent** (xem cuối file).
> Neo: parent-256 (agg `730ab427`, 102.606 B, ĐỢT SẠCH #37, (q) parent-256 = 47).
> Reboot trong đợt: **#41** (#221→#222, ~09:41:08Z, 1h05m17s sau khi mở).
> EDQUOT mới ~10:38:46–~10:39:36Z (~50 s, trong lúc T8 flush cuối O8) — xem §14.1 (r).
> T56-256b ĐÃ XONG: POSTBOOT #221 = PASS (chưa FINAL), xác minh 08:42:53Z.
> T8-256b ĐÃ XONG: O8 #221 KHÔNG CHẠY (bundle `5f134995` mất khỏi dist/ ~09:37Z
> + #221 chết 09:41:08Z); O8 FULL PASS chuỗi GIỮ 7 (theo §14.2-256).
> **13/13 LIMITS + 14/14 .done đã có trên đĩa lúc đóng (P1 nộp 10:52Z, P4 nộp
> 10:53Z — cả hai sau hạn nộp sớm ~10:35:51Z nhưng trước hạn cứng 11:35:51Z);
> T56-257b nộp bổ sung (POSTBOOT #222).** T10 chờ P1 tới ~11:00Z theo chỉ thị
> worker 10:42Z; P1 nộp 10:52Z (trước mốc chờ) nên đợt đóng đủ 13/13 luồng.
> Số đếm §14.1 là số cuối đã xác minh sau khi aggregate + .done của T10 đã có
> trên đĩa (MISSING_LIVE_257 = [] lúc đếm lại).

## §0. Tóm tắt đợt (đọc trước — tiến độ sản phẩm theo hướng user 25/11)

1. **Editing Core — P1 NỘP MUỘN 10:52Z (A/B KHÔNG HOÀN THÀNH):** 5 attempt run
   A (time-33) đều chết ở phase seek/denoise trước khi ghi manifest; không có
   run B/C; MAE không tính được; H1 VẪN MỞ. Bù lại: chẩn đoán skip XONG dứt
   điểm (gate time-33 khóa trên wall dt + gap 1–2 + tracked≥3; tỉ lệ skip tăng
   theo mật độ paints: ~3,5% → ~30% → ~41%; 256 skippedDelta=0 là hành vi
   đúng, không phải bug) + FPS 2 run sạch 1,03× / 0,95× (trung bình 0,99× —
   đích ≥1,00× không chứng minh được). Bundle cuối = frame-2
   (`index-CRvYlVlt.js`, byte-identical với bundle cuối 256); unit 145/145
   PASS; click-test 8/8 PASS (attempt 2, trên bundle cuối frame). **O8 FULL
   PASS của T8 chạy trên bundle time `6d3aec53`, KHÔNG phải bundle cuối frame-2
   — chuỗi O8 7 → 8 KHÔNG mang sang bundle cuối (P1/T8/parent quyết — xem
   §14.1 (m)).** P4 NỘP 10:53Z: N2a lần 59 vẫn HOLD UNMET (55/56 ×3); đối
   chiếu recon độc lập trên 2 attempt run A: stab10 mean 17,00 / 19,94 (không
   arm nào ≤ 15); skip kích hoạt mạnh trong snapshot (184 / 243 lần ở 9 slot
   stab) — KHỚP P1 từng số.
2. **Audio Mixer (P2):** tone 0/56 ĐẠT lần 12 (max 0,048546 dB); cửa sổ đầu vid
   4/4 SẠCH lần 5; volkey A 8/8 ĐẠT cả v1 và v2 lần 3 — P2 đề xuất v2 làm
   phương pháp đứng cho volkey từ 257; W1' 4/4 ĐẠT (chuỗi ≤0,0315 dB 9 → 13
   đề xuất); đồng hồ: parent phán (q2+q3 KHÔNG cùng 4/4 → KHÔNG ĐẠT theo chuẩn
   (ii); nhưng pass a/b yên và 4/4 → ĐẠT nếu tính cả a/b); postfix mix 2/2
   SẠCH; dị thường start_time KHÔNG tái diễn (0/2).
3. **(A) KHÔNG ĐẠT (P3):** RMS=0 2 mẫu đơn ở pass c [712] + d [648], 0 chuỗi ≥3;
   chuỗi (A) GIỮ 0. Sampler v2 KHÔNG CHẠY (early-rate 0/16 ≤ 15%) — chuỗi BẬT
   1 → 0 (ĐỨT) đề xuất. Drift S2 CẢI THIỆN MẠNH (71/554/552, từ 128/964/947)
   — chuỗi cải thiện 0 → 1 đề xuất. J live ph1 29/29, 0 trượt; N11b +3 (n 69 →
   72); J15 0/1.398, biên 0,318 s KHÔNG ĐỔI lần 22; re-decode lũy kế 149/195;
   DECODE đề xuất 99 → 101 (2 F).
4. **Yên #122 (T4): 1 LƯỢT HỢP LỆ** — lần đầu tiên kể từ 255 có lượt hợp lệ
   (attempt1 median 49,0 ≤ 60); P3' 75 → 76; Sổ đề xuất 208/211 → 211/214;
   chuỗi 0-valid 59 → 0 (ĐỨT); W1-1 CÓ SỰ KIỆN (P2 4 file + P3 7 file),
   F-257-T4-2 mới.
5. **Harness/O8 (T8):** O8-257 FULL PASS trên #222 + bundle time `6d3aec53` (21/21
   ×3) — chuỗi 7 → 8 đề xuất (T8) NHƯNG P1 phản đối mang sang bundle cuối (bundle
   cuối là frame-2 `CRvYlVlt`, O8 trên đó chưa chạy — parent phán, xem §14.1 (m)). Harness #221 4/5, #222 4/5 (cả 2 lần
   fail đều là measurement failure, không phải fail sản phẩm); 86n2 clean
   2 → 3; stall 85m4 sạch đợt thứ 3 liên tiếp; 84l10-clean GIỮ 8; POSTBOOT
   #221 PASS FINAL đề xuất, #222 PASS (chưa FINAL).
6. **Hạ tầng:** reboot #41 giữa đợt (#221→#222, 09:41:08Z) + EDQUOT mới ~50 s
   lúc ~10:38:46Z + /tmp bị wipe lần 3. Không luồng nào mất số đo (P2 kiểm
   30/30 JSON kit chính + 5/5 postfix còn nguyên; T8 dọn 11M chrome-userdata
   của mình để gỡ EDQUOT).
7. **Số đếm (T10 đếm độc lập, python + shell crosscheck — xem §14.1):**
   r257 = **15/34/34/33** (13 luồng + closing); 204–257 = **678/3.013/2.829/2.785**;
   111–257 = 1.615/4.941/4.409/4.192; 1–257 = 2.263/10.811/7.175/7.175.
   Neo parent-253/254/255/256 tái hiện CHÍNH XÁC (16/16 dòng neo khớp).

## §1. T1-257 — Backfill / phantom / sub-60 / CA (LIMITS 10.634 B, md5 `573ea45c`, .done 08:40:41Z)

- Backfill claimed 3 run **VẪN NULL ở lần đọc #6 (08:40Z)** — revert đứng, lần
  thứ 3 liên tiếp sau REVERT #2 (255 → 256 → 257); không có FILL #3.
- Phantom GIỮ 21.
- Sub-60: **26 run / 236** — đính chính số của T1-256 (27/250 là số sổ cũ W255:
  −2b7decfc cf 18 đã rời cửa sổ, −c51c499b cf 8 đã rời cửa sổ, +0ba28ac4 cf 12
  finished sau lần đọc của T1-256; 250−18−8+12 = 236; 27−2+1 = 26).
- **CA #87 đính chính = run 31ae1aea cf 64** (T1-256 ghi "fa6949e4 cf 7" là SAI).
- `claimed = finished` = 0 rows trong toàn bảng; run 268 vẫn chưa có row.

## §2. T01-257 — Survey boot #221 + GAP §184 (LIMITS 37.078 B, md5 `a3298906`, .done 09:22:14Z)

- Survey boot #221 **12/12 nguồn KHỚP**, 0 mâu thuẫn.
- #220 chết ~07:40:26Z, sống 7.219 s; reboot #40.
- Marker đề xuất **146 → 147** (chỉ +#221); #220 KHÔNG cộng (chưa từng survey
  12/12).
- **GAP §184 ĐÃ APPEND 09:21Z** (GAP nay 2.120.167 B / `081404e988393b53173ec679b19210f2`,
  3.398 dòng; trước: 2.097.486 B / `5c171868`, 3.378 dòng); nguồn là §14.2-256
  bản parent thật; kit `round256-parent-close-REAL/` ff256-* là của parent;
  KHÔNG tồn tại `round256-parent-close/` hay `round256-parent-verify/`.
- ENOSPC #221 mở 10 @08:40:39Z.
- Wall clock chạy NHANH ~33 s (đứng, theo T01-247 §9).

## §3. T56-257 — POSTBOOT / watcher / STALE / prune (LIMITS 29.129 B, md5 `e6905ac4`, .done 09:24:59Z)

- POSTBOOT #221 **PASS đề xuất (chưa FINAL — #221 còn sống lúc nộp)**;
  POSTBOOT #220 PASS FINAL (parent đã quyết).
- STALE **21 → 22** (1 orphan mới t8-round256 07:34:58Z port 5560, do reboot #40).
- Prune 126 (1 ứng viên, 1 xóa `cooldown-t8-round227`, queue 62 → 61,
  tồn đọng GIỮ 35).
- DR vẫn TẮT; watcher-257 pid 103311 chạy trên #221 (chết theo reboot #41).
- ENOSPC 47 @09:22:03Z; EDQUOT không tái phát (lúc nộp); lists #221 = 75;
  cache 172 → 179.

### T56-257b — POSTBOOT #222 (luồng bổ sung, KHÔNG phải 1 trong 13 cờ; LIMITS 6.411 B, md5 `7df43f81`, .done 10:00:39Z)

- POSTBOOT #222 **PASS đề xuất (chưa FINAL — #222 còn sống lúc verify
  09:57:47Z)**; poll0 FAIL boot+5m57s (1.146 B / `7d900835`); verify PASS
  09:57:47Z (816 B / `e8e82731`, libs 5/5, GST 269, apt 13/13) + poll2
  byte-identical + watcher check-only byte-identical; REPLAY_DONE 09:59:28Z.
- Watcher-257b pid 15967 **ĐANG CHẠY** (spawn 09:59:28Z, END 11:35:51Z →
  T56-258 tiếp quản); cờ `POSTBOOT_PASS-3cd0cb61` (732 B, 09:58:33Z).
- Replay #222 bracket (boot+0m48s, boot+16m15s]: dpkg 1.519/`30d2945c`,
  cache 179 → 181, lists 3 → 37, gst 0 → 269; **cache SỐNG QUA reboot #41**
  (179 = đúng số #221 sau repair — khác #218→#219 cache 175 mất sạch).
- ENOSPC #222 mở: 3 @~09:47Z; Replay #222 FULL hay chưa → T5-258/T2-258 phán.

## §4. T5-257 — (m) / Replay / pin / RAM-min (LIMITS 50.980 B, md5 `83f280bf`, .done 09:23:33Z)

- Replay #220 **FULL đề xuất FINAL** (chuỗi FULL 0 → 1).
- (m) #220 = **1 đề xuất FINAL**; (m) #221 = **1 đề xuất RAW** (nay FINAL theo
  T2 — xem §7).
- Pin #220 **KHÔNG GHIM đề xuất FINAL** (trường hợp rõ ràng: 0 mẫu CEIL,
  maxbal 5.550.320 kB = 86,13% CEIL, mẫu cuối 48,77% CEIL, gap 3.301.248 kB;
  re-pin tại max-rise 504 s).
- Pin #221 chỉ quan sát (42 mẫu interim).
- E-247 GIỮ 11; RAM-min 256 đầy đủ 415.120/397.512 — **BẰNG số frozen** (không
  thay thế); B2 #66 = 537 spike; Live #74 KHÔNG ĐẠT (116 mẫu, tổng live 7.846).

## §5. T7-257 — CA / OUTAGE / (m) / backfill (LIMITS 55.980 B, md5 `63520374`, .done 09:24:35Z)

- CA #88 **KHÔNG TÍNH** (parent đã quyết; T7 kiểm lại); CA #89 = run d617361b
  **CHƯA PHÁN** (đang chạy lúc nộp).
- OUTAGE **không mới** trong cửa sổ đầy đủ 256 (gap max 1.799,922 s < ngưỡng
  1.900 s); tổng GIỮ 23.
- HB 6/6 đúng giờ, FP 3/3, DR 0/3 — cửa sổ KHÔNG HEALTHY; chuỗi healthy-slot
  0 → 0; HB lũy kế 1.011 → 1.017, DR 482 → 482.
- Backfill VẪN REVERT (đọc #6 liên tiếp NULL); Phantom GIỮ 21; sub-60 26 run /
  232 → 236; F-218 **40 → 41** (case #41 = 0ba28ac4, ADOPTED); (c2) GIỮ 11;
  F-219 "<" thắng, 29–5 → 30–5 đề xuất; DR vẫn TẮT.
- Tự đính chính: bản nháp appendix ghi sai finished/claimed của 0ba28ac4
  (+400 s), đã sửa trước S1; cf = 12 s không đổi.
- Đính chính T1-257: W256 sub-60 "27/250" là số của T1-256, parent đã sửa ở
  (n)(3)-256 thành 26/232.
- Lưu ý: claim "không reboot trong 257" của T7 (viết trước 09:41Z) nay LỖI THỜI
  (reboot #41 09:41:08Z).

## §6. T9-257 — Pin / RAM-min / cell đóng băng / DECODE quan sát (LIMITS 64.458 B, md5 `552a6d4f`, .done 10:21:21Z)

- Pin #220 **KHÔNG GHIM** đề xuất (trường hợp rõ ràng); Pin #221 **KHÔNG GHIM**
  đề xuất (trường hợp rõ ràng: 0 CEIL, maxbal 5.162.340 kB = 80,11% CEIL, mẫu
  cuối 49,87% CEIL, gap 3.230.608 kB; re-pin max-rise 516 s; burst 5,66–5,76×).
- Pin #222 chưa phán; E-247 không pin mới, tổng GIỮ 11.
- RAM-min 256 đầy đủ = frozen (415.120/397.512); B2 #66 = 537; Live #74 KHÔNG
  ĐẠT (tổng live 7.846).
- RAM-min 257 frozen lúc nộp 10:12:36Z = **429.236 main / 426.740 live** (cả 2
  min trên #222 @10:08:14/15Z); B2 #67 frozen = 311 spike; Live #75 frozen =
  KHÔNG ĐẠT (90 mẫu; tổng live 7.936); birefnet 257 frozen: 0 WOULD-FIRE,
  FIRE GIỮ 2.
- ENOSPC: close-256 không đo được; #221 mở-257 = 11 @08:40:48Z; mid+close-257
  trên #221 KHÔNG đo được; #222 relaunch-257 = 2 @09:44:17Z; mid-257-222
  10:10:18Z enospc = 14; close-257-222 ~11:30Z (driver vẫn chạy sau khi nộp).
- Cell freeze #220 NGHI NGỜ — không kết luận được; #221 KHÔNG tái diễn.
- 5 daemon T9-257 (đợt 1) chết theo reboot #41; chạy lại 5 daemon mới trên #222
  09:44:13–17Z; /tmp bị wipe (lần 3).
- DECODE theo P3 §13.1; W1-1 [08:47:15Z, 08:50:42Z]; T9 tự báo 0 lần ghi
  không-append trong DECODE 257 và W1.

## §7. T2-257 — (m) / ENOSPC / Replay / Evidence / Blind / EPERM / Hole (LIMITS 26.230 B, md5 `3906115f`, .done 09:44:53Z)

- **(m) #221 = 1 FINAL đề xuất** (legs 46.209/46.261/46.319 ms; n (m) 113/131 →
  114/132).
- **ENOSPC #220 = UNDETERMINED FINAL đề xuất** (chuỗi 122 → 123; set 67 → 68;
  consecutive 57 → 58); **ENOSPC #221 = UNDETERMINED FINAL đề xuất** (chuỗi
  123 → 124; set 68 → 69; consecutive 58 → 59).
- **Replay #221 = FULL FINAL đề xuất** (chuỗi FULL 1 → 2 nếu #220 FULL);
  caveat trung thực: FULL chỉ đạt được nhờ T56-256b REPAIR (sóng 2); replay hệ
  thống (sóng 1) một mình dừng ở 1.679 dòng với 4 package thiếu.
- **(m) #222 RAW = 1** (legs 45.283/45.388/45.451 ms) — T2-258 phán FINAL.
- (m) #56 attempt 96 = +0, tổng GIỮ 222 CONDITIONAL lần 35; Evidence #119 =
  0/6; Blind #96 không hole mới; EPERM #172 sóng TẮT (lần 36); Hole #52 không
  hole mới.
- DECODE đề xuất 99 → 101 (2 F: F-257-T4-1, F-257-P1-1); G1 0 F; D1 0 F ngoài
  P3; (A) KHÔNG ĐẠT, chuỗi GIỮ 0.
- **Reboot #41 xác minh độc lập** (uptime -s 09:41:08Z, boot_id mới, journal
  chỉ còn idx 0 = #222, triple requeue @09:41:53Z cho run d617361b).
- Compaction purge đang chạy: eid 12887 mất khỏi muse.db giữa 09:21Z–09:37Z;
  exec-log 724 → 668 → 659 (cùng mẫu purge ledger/mailbox/resume_projection).

## §8. P1-257 — A/B KHÔNG HOÀN THÀNH; skip chẩn đoán xong; FPS chia đôi (LIMITS 24.942 B, md5 `f4968f26`, nộp 10:52Z — LIMITS; .done + paths 10:53Z; sau hạn nộp sớm ~10:35:51Z, trước hạn cứng 11:35:51Z)

- **A/B time-33 vs frame-2 KHÔNG HOÀN THÀNH:** 5 attempt run A (time) đều chết
  ở phase seek/denoise trước khi ghi manifest; **không có run B (frame), không
  có run C (off); không có manifest nào; MAE stab10 không tính được.** H1 VẪN
  MỞ (xem §14.1 (j)).
- **Chẩn đoán skip — XONG (§3, nhiệm vụ 2):** nhánh skip CHẠY ĐÚNG, không phải
  bug. Gate time-33 khóa trên **wall dt (`performance.now()`, đã xác minh trong
  code)** + gap 1–2 + tracked≥3; tỉ lệ skip tăng theo mật độ paints: ~3,5%
  (paints 5–9/s, att1) → ~30% (paints ~20/s, att3) → ~41% (paints ~31/s,
  att5). 256 skippedDelta=0 vì paints chỉ 7–16/s (dt 60–140 ms > 33 ms) nên
  gate hợp lệ không kích hoạt — hành vi đúng. Hệ quả quan sát (chưa chứng
  minh): dưới paints dày, time-33 bỏ ~30–41% ước lượng thật, quỹ đạo thưa còn
  ~1 mẫu/64 ms trong lúc phát — ứng viên cơ chế cho MAE time tệ hơn frame ở
  256 (20,70 vs 16,99).
- **FPS — 2 run sạch, tỉ lệ chia đôi (§4):** att3 off 19,81 / stab10 20,39 =
  **1,03×** (ĐẠT ≥1,00×); att5 off 32,75 / stab10 31,01 = **0,95×** (KHÔNG
  ĐẠT, sát nút); trung bình 0,99×. Đích FPS sạch ≥1,00× KHÔNG chứng minh được
  (1/2 run đạt). FPS time-33 ≈ off trong biên độ nhiễu.
- **MAE — KHÔNG TÍNH ĐƯỢC (§5):** không manifest nào trong cả 5 attempt →
  compare/exp-traj/means không chạy được. Số đo 256 vẫn là mới nhất: MAE
  stab10 A time 20,70 / B frame 16,99 / C off 17,14 (không arm nào ≤ 15).
- **Bundle cuối = frame-2:** MODE flip về frame + rebuild ra lại
  `index-CRvYlVlt.js` 1.811.983 B, md5 `5f134995b367bd5c2fdd30239df4fc2e`
  (**byte-identical với bundle cuối 256**; worker xác minh độc lập dist trên
  đĩa: chỉ còn CRvYlVlt, md5 5f134995). **Unit 145/145 PASS; tsc exit 0;
  click-test 8/8 PASS** (attempt 2, 10:51:37Z, trên bundle cuối frame).
  rVFC + BLUR_HALF_RES GIỮ; seek-compare KHÔNG ĐO LẠI ĐƯỢC (không manifest).
- **Bundle run A (time-33, KHÔNG phải bundle cuối):** `index-DADCQ5Ks.js`
  1.812.256 B, md5 `6d3aec53dc0e029341b848e8377afc7c` (khớp bundle time-33 đợt
  256). **T8 chạy O8 FULL PASS trên bundle này 10:36–10:38Z — nhưng đây KHÔNG
  phải bundle cuối; O8 trên bundle cuối frame-2 chưa chạy đợt này → chuỗi O8
  7 → 8 KHÔNG mang sang bundle cuối (T8/parent quyết: giữ 7 chờ chạy lại O8
  trên frame-2, hoặc tính lần pass trên bundle time).**
- **5 attempt run A — TẤT CẢ chết ở phase seek/denoise (hệ thống, không phải
  ngẫu nhiên):** att1 (09:22–09:36, #221) FAIL waitIdle timeout comb-seek1;
  att2 (09:37–09:41) chết cùng reboot #41 giữa stab15-t1; att3 (09:43–09:55,
  #222) FAIL waitIdle timeout comb-seek2 + renderer crash 09:52:56Z (crashpad
  `.dmp` lỗi `Disk quota exceeded` — EDQUOT thoáng qua); att4 (09:59–10:09)
  chạy bằng `bash run257.sh A &` (**DETACHED — sai lầm**): cả cây tiến trình bị
  giết lặng ~10:09:15Z, không log, không exit code; att5 (10:15–10:43) **TREO
  THẬT — node pid 23345 sống, Chrome chết, CDP treo** (`evalJs` không timeout —
  bare await treo vô hạn khi Chrome chết; worker xác minh) — 17 phút im lặng,
  load 0,07; worker kiểm kẹt 10:42Z; P1 kill 10:43:26Z (exit=143). Mẫu chung:
  cả 5 attempt đều chết ở phase seek (snapshot không-phát: comb-seek,
  noisy/d05) — snapshot phát (shaky/static) luôn qua.
- **Bài học đứng mới (P1 §7): KHÔNG bao giờ chạy run bằng `&` detached — chỉ
  chạy qua exec có runtime theo dõi.** Nợ 258: (a) timeout cho MỌI
  `await cdp.evalJs`; (b) ghi manifest TĂNG DẦN (sau mỗi snapshot); (c) điều
  tra vì sao Chrome/renderer chết ở seek comb/noisy + deinterlace.
- **Dị thường `tracked=1`:** nhiều attempt có trackDelta lớn (19–31 estimate
  thật) nhưng tracked=1 (quỹ đạo reset muộn, chưa rõ nguyên nhân);
  validity-gate retry thường cứu được.
- **EDQUOT thoáng qua 09:52:56Z** (crashpad không ghi được `.dmp`); đã giải
  phóng 3 profile Chrome đợt 256 (667M) lúc 08:41:24Z; `chrome-userdata`
  (~222M) xóa sau mỗi attempt 257. Không mất bằng chứng nào do quota đợt này.
- **P1 stage 0 batch sản phẩm** (không run nào hoàn thành để stage; chỉ nộp
  LIMITS + .done). DECODE: P1 ghi 0 lần vào repo-1 trong cửa DECODE; waiter v1
  báo GO GIẢ 08:50:20Z (khoảng trống S1→D1 >60 s do driver bị kill + chờ W1)
  — waiter v2 mới cho GO thật 09:20:18Z.

## §9. P2-257 — Audio Mixer: tone/volkey/W1'/đồng hồ/postfix (LIMITS 54.624 B, md5 `0482e387`, LIMITS mtime 10:05:12Z; .done 10:02:42Z — .done TRƯỚC khi LIMITS chốt nội dung cuối, mẫu lặp lại, xem §14.1 (p))

- Tone **0/56 ĐẠT** max 0,048546 dB (chuỗi 11 → 12 đề xuất); VID 0/28 ĐẠT max
  0,042511 dB; cửa sổ đầu vid **4/4 SẠCH lần 5** (chuỗi 4 → 5).
- Volkey A **8/8 ĐẠT cả v1 (max 0,196 dB) và v2 (max 0,163 dB) lần 3**; W1'
  4/4 (v1 max 0,0293 / v2 max 0,0294); chuỗi ≤0,0315 dB 9 → 13 đề xuất.
- Tiêu chí cũ W1: 3/4 ĐẠT (run 1: 0,0762 VƯỢT — lần đầu tiêu chí cũ đạt 3 run
  trong 1 đợt).
- **Đồng hồ: parent phán cách tính.** Theo q2+q3 (2 pass yên đầu theo chuẩn
  (ii)): q3 chỉ 2/4 (sweep 0,85×, vid 0,62×) → KHÔNG ĐẠT, chuỗi 2 → 0 đề
  xuất. Nhưng pass a/b yên và đều 4/4; q1/q4/q5 không yên nhưng đều 4/4;
  35/44 case ≥0,90×. Nếu parent tính cả pass a/b (yên, 4/4, theo thứ tự thời
  gian) thì đồng hồ ĐẠT (chuỗi 2 → 3).
- Postfix mix 2/2 SẠCH; dị thường start_time KHÔNG tái diễn (0/2; hồ sơ gộp
  251–257: 2/14 lần chạy dị thường). Nợ setup ĐÃ TRẢ: `rms257pf.py` copy CẢ
  `*.py` ngay từ đầu.
- P1 rebuild arm A 3 lần byte-identical DADCQ5Ks `6d3aec53`; pan a–d trên
  CRvYlVlt; volkey/W1'/đồng hồ/postfix trên DADCQ5Ks.
- (A): marker DECODE lên 08:48:21Z (+12m30s) — KHÔNG SỚM; P2 KHÔNG chạy tải
  nặng trong slot (A) đợt này.
- 2 sự cố nhỏ: (a) volkey run 8 attempt1 ENOENT do P1 rebuild (chạy lại thành
  công; bản copy sai đã xóa); (b) "service restart ~09:41:59Z wipe /tmp" —
  đính chính ở §9 dưới: thực chất là reboot #41.
- **P2 đề xuất v2 làm phương pháp đứng cho volkey từ 257** (bằng chứng 24 run,
  3 đợt 255–257: v2 max ổn định tuyệt đối 0,162–0,163 dB, dao động 0,001 dB;
  v1 max dao động 0,196–0,235 dB; v2 [1,2) L ≈ 0,00 dB cả 24 run — loại được
  thiên lệch phân bố mẫu; W1' v1/v2 tương đương; lag-fit cross-check khớp:
  trễ 37–42 ms cả 8 run). Đề xuất cụ thể: từ 257, verdict volkey (A + W1')
  chỉ cần v2 (+ lag-fit cross-check); v1 giữ lại 1–2 đợt để đối chiếu rồi bỏ
  (258–259 vẫn in v1 kèm; từ 260 chỉ in v2 trừ khi parent quyết khác).

### §9 bổ sung — REBOOT #41 (P2 ghi sau khi nộp 3 cờ lúc 10:02:42Z; xác minh độc lập trên đĩa ~10:04Z)

- **Reboot #41 THẬT, ~09:41:08Z:** boot #221 chết (btime 1796715626 →
  1796722868; #221 sống 7.242 s); boot mới #222, boot_id
  `3cd0cb61-0e3c-49c0-b450-638e5da2077b` (P2 xác minh trực tiếp: `uptime -s`
  = 09:41:08, `/proc/stat` btime 1796722868, boot_id khớp; `journalctl
  --list-boots` chỉ còn idx 0 = #222 — journal #221 ĐÃ MẤT). Bằng chứng
  reboot thật: triple requeue @09:41:53Z cho run d617361b (theo worker xác
  minh 09:45:20Z, P2 ghi lại).
- **ĐÍNH CHÍNH 1:** dòng đầu file "KHÔNG reboot trong đợt" là **SAI** — có
  reboot #41 lúc ~09:41:08Z, giữa kfvol run 1 (xong 09:41:07Z) và kfvol run 2
  (chạy lại 09:42:17Z). §2 đoạn Boot "KHÔNG reboot trong đợt" cũng SAI theo
  cùng lý do. Giữ nguyên văn bản cũ làm bằng chứng, đọc kèm §9 này.
- **ĐÍNH CHÍNH 2 — "Sự cố 2" (§6):** "service restart ~09:41:59Z wipe /tmp"
  thực chất LÀ reboot #41 (/tmp là tmpfs, bị wipe khi boot mới lên 09:41:08Z;
  P2 phát hiện /tmp trống lúc ~09:41:59Z). Kfvol run 2 attempt1 bị gián đoạn
  vì reboot giết tiến trình — không phải service restart riêng lẻ.
- **Quy chiếu boot theo mtime file (ranh giới 09:41:08Z):** Boot #221: render
  6-spec + rvk + kfvol (08:46:48–08:46:58Z), probe (08:47:11Z), pan a–d
  (09:20:27–09:23:43Z), volkey run 1–8 (09:23:54–09:40:35Z), kfvol run 1
  (09:40:41–09:41:07Z). Boot #222: kfvol run 2–4 (09:42:17–09:43:53Z), q1–q7
  (09:43:58–09:49:38Z), toàn bộ file phân tích, toàn bộ postfix, tsc, unit
  test. Cột "boot #221" trong các bảng §3.4/§3.6/§3.7 đọc theo bảng quy chiếu
  này.
- **Kiểm kê pass — CÒN 100%, MẤT 0:** 30/30 JSON kit chính parse OK; 5/5 JSON
  postfix parse OK; volkey đủ 36.970 sample; kfvol run 1 nguyên vẹn (xong
  09:41:07.852Z — trước khi boot chết ~0,15 s); render md5 còn nguyên.
- **KHÔNG chạy lại pass nào trên #222** (không cần): đo tone/volkey là đo biên
  độ, không nhạy boot; bundle và file render giống hệt hai bên reboot; verdict
  đồng hồ tính trên q — cả 7 pass q đều chạy trên #222, không lẫn boot.

## §10. P3-257 — Reverse audio: (A) / sampler v2 / J / drift / DECODE (LIMITS 46.990 B, md5 `402bbf87`, .done 09:39:00Z)

- **(A) KHÔNG ĐẠT** — 2 mẫu đơn (pass c [712], pass d [648]), 0 chuỗi ≥3;
  chuỗi (A) GIỮ 0 đề xuất. Cơ chế (xem §13.1 P3): khoang đói tick 1,56 s / 1,93
  s, playhead đóng băng ở ph 290,533; load1 NHẸ (0,36 ở pass d) nhưng cpuBusy%
  vọt 85–94% — nghiêng về **Chrome main-thread scheduling (GC / renderer
  work)** hơn tải hệ thống; KHÔNG phải chữ ký disconnect 254.
- **Sampler v2 KHÔNG CHẠY** (early-rate long+a: 0/16 = 0,0% ≤ 15% → QUYẾT KHÔNG
  CHẠY theo luật (f)-221; watcher tính đúng và quyết đúng 09:04:22Z; KHÔNG có
  cờ `SAMPLER257-ON`); chuỗi sampler BẬT **1 → 0 (ĐỨT)** đề xuất.
  `concurrency257.py` CÓ trong kit (compile OK, kiểm `comm` 26/26 trước khi
  chạy) — lỗi 255 không tái diễn; chỉ là early-rate không đủ ngưỡng. KHÔNG tự
  sửa luật sampler (f)-221. Decode 257 có 49 sự kiện decode, tất cả KHÔNG có
  số liệu sampler ("?"); không có hệ số Pearson nào để báo cáo (n=0 mẫu).
- LoopAheadScheduled 2.046 / smoke 234; Adopted 501/60; holdLoopRestart 2 (lần
  đầu >0); playOk Δ 1.548/174; decode đầu 1.765–3.798 ms; flush ≥6 s ph1 0/34,
  mọi pha 0/49 (nhanh lại do máy yên).
- **Drift S2 CẢI THIỆN MẠNH: 71 / 554 / 552** (256: 128/964/947) — đề xuất chuỗi
  cải thiện **0 → 1**. Nguyên nhân dẫn đầu: máy yên (load1 lúc đo 0,32–4,05;
  256: 1,4–8,8); decode đầu nhanh gần gấp đôi; FROZEN med giảm 0,23–0,36 →
  0,13–0,17. Drift và (A) độc lập lần nữa (drift cải thiện mạnh trong khi (A)
  vẫn 2 mẫu).
- J live ph1 **29/29, 0 trượt** (biên hẹp nhất 11,7 s trở lên mọi pass);
  **N11b +3, n 69 → 72** (median 2,473 → 2,413 s; mean 3,125 → 3,083 s; ĐẠT
  64/72 — lần đầu sau 2 đợt 0 điểm lại có điểm mới); **J15 0/1.398**, biên
  0,318 s KHÔNG ĐỔI (lần thứ 22); J12 phân biệt thật GIỮ 25; re-decode lũy kế
  **149/195** (4/5 nhanh hơn); clamp (i) = 0 đợt thứ 7 liên tiếp; PFR 0/315.
- Suite **148/148 PASS**; AB-NOFIX PASS.
- Cửa DECODE thật: S1 [08:50:56Z, 08:53:53Z], G1 15 s [08:53:53Z, 08:54:08Z],
  D1 [08:54:08Z, 09:19:34Z] (5/5 OK att1); ABORTED [08:48:21Z, 08:49:35Z]
  (driver bị kill do W1). Cửa ước tính ban đầu LỆCH ~3 phút do sự cố W1
  attempt1 đẩy smoke thật muộn — cửa thật lấy bằng marker thật trên đĩa.
- Quét DECODE: ABORTED 7 / S1 12 / G1 4 / D1 14 file; repo-1 0 file đổi trong
  S1/D1; dist 0 đổi (bundle giữ CRvYlVlt cả hai cửa). Kit kiểm `comm` 26/26
  KHỚP; chromium-1255 mất, dùng 1254; bundle CRvYlVlt byte-identical.
- W1 attempt1 08:47:15Z giết smoke attempt 1 (exit 3) + driver; chạy lại xong
  bình thường.
- **Lưu ý: claim "không reboot trong đợt 257" (viết 09:36Z) nay LỖI THỜI**
  (reboot #41 09:41:08Z — xem §14.1 (b)).
- **P3 đối chiếu lại 17/17 mục §11-256 KHỚP P3-256 từng số** (đếm lại độc lập
  từ JSON gốc 256 bằng kit 256, chạy 09:28–09:31Z) — nợ đối chiếu 17/17 từ
  §11-256 **ĐÃ ĐÓNG ở phía P3**. P4-256 chỉ ghi 1/17 mục và ghi SAI (A)
  ("0 mẫu, chuỗi 1 → 2" — đúng: 2 mẫu [578,579], chuỗi 1 → 0; parent đã đính
  chính ở (k)-256).

## §11. P4-257 — N2a lần 59 HOLD UNMET; đối chiếu recon P1 run A; (A) khớp P3 từng số (LIMITS 30.518 B, md5 `47282e86` — bản cập nhật sau nộp 10:54–10:56Z; bản nộp đầu 24.923 B / md5 `de35c03a`; .done 10:52:59Z, nộp đầu ~10:53Z — sau hạn nộp sớm ~10:35:51Z, trước hạn cứng 11:35:51Z)

- **N2a lần 59 — HOLD UNMET, lần thứ 59:** chạy 08:40:21–08:44:03Z trên boot
  #221, gate CLEAN mọi lần, rc=1 mỗi lần (đúng kỳ vọng khi HOLD UNMET):
  **55/56 ×3** (11 GHI NHẬN, 1 CHƯA ĐẠT mỗi run). Failing case giống hệt
  254/255/256 ở cả 3 run: "pitch artifact @440Hz (sim)"; worst_err_st
  0,39800236722239146 (PASS ≤0,5); worst_AM_depth 0,533859756390392 (FAIL
  >0,35); worst_sideband_ratio 0,16009137668798298 (PASS ≤0,25). Reports md5
  `be071c68` / `ac6ff757` / `0c98b34a`; 63/67 kết quả giống hệt 256 bit-for-bit;
  chỉ 4 khác mỗi run — đều là wall-clock ffmpeg (máy yên hơn 256 rõ rệt).
- **Đối chiếu P1 run A — recon độc lập trên 2 attempt chưa chính thức** (P1
  chưa nộp lúc P4 viết §2; P1 nộp 10:52Z ngay sau khi P4 nộp — bổ sung §2.5:
  P1 xác nhận A/B không hoàn thành; các số skip/FPS của P1 KHỚP recon của P4
  từng số). Phương pháp: copy `.rgb` (KHÔNG copy `chrome-userdata`) về
  `headed-parity-p1run1` (attempt 4, 19 file) / `headed-parity-p1run1b`
  (attempt 5, 15 file); tái tạo manifest TỐI THIỂU từ log P1 (ghi rõ là file
  `...-P4-RECONSTRUCTED.json` — KHÔNG phải file của P1); chạy compare độc lập
  bằng script P4. Hạn chế ghi rõ: 2 attempt CHƯA CHÍNH THỨC của run A, không
  có run B/C để so arm; seek-compare chỉ có seek1 ở attempt 4 nhưng file
  `.rgb` bị cắt (180.224 B vs 887.400 B) nên LOẠI; FPS window chưa chạy ở cả
  hai attempt nên KHÔNG có FPS/skippedDelta cửa sổ 4 s.
- **MAE recon (số MAE duy nhất đợt 257 — KHÔNG phải MAE chính thức của P1):**
  stab10 mean **17,00 (attempt 4) / 19,94 (attempt 5)** — KHÔNG arm nào ≤ 15.
  Chênh lệch giữa 2 attempt cùng arm: stab10 2,94; stab9v 0,96 — biên độ dao
  động liên-attempt LỚN. Noise-control 4/4 slot KHỚP 256 từng số (static
  2,2925/2,2927; noisy 5,2495; interlaced 2,40; comb 5,9985) → pipeline đo ổn
  định. KHÔNG có "pooled-3" (chỉ có 1 arm, 2 attempt cùng arm — gộp là sai
  phương pháp).
- **Skip từng snapshot — bằng chứng trực tiếp đầu tiên:** nhánh skip KÍCH HOẠT
  MẠNH trong phase snapshot trên arm time-33: **184 lần (attempt 4) và 243 lần
  (attempt 5) ở 9 slot stab** — trong khi ở cửa sổ FPS 4 s của 256 nó KHÔNG
  BAO GIỜ chạy (skippedDelta = 0). Tỉ lệ skip: att4 184/524 = 35,1%; att5
  243/591 = 41,1%. Bal KHÔNG skip lần nào (0/115 và 0/119). paintsSnap trong
  phase snapshot CỰC THƯA: 0,25–1,25 paints/s (mỗi snapshot mất 30+ s — lý do
  P1 chạy rất chậm đợt này). Hệ quả cho H1: skip CÓ kích hoạt trong snapshot
  (nơi MAE được đo) — nhưng stab15/stab21 lại ngược hướng với stab10 (attempt
  5 tốt hơn dù skip nhiều hơn) — **chưa đủ để kết luận nhân quả; cần run B
  (frame-2) cùng đợt để so.** (Bản nộp đầu của P4 ghi nhầm tổng track attempt
  5 là 358 — đúng là 348; đã sửa ở bảng §2.4 + §2.5.)
- **FPS: P4 xác minh độc lập từ log P1 (§2.5, KHỚP P1 từng số):** att1 off 12,7
  SẬP / stab10 8,3 / 0,65× / bal 5,86 / 0,46×; att3 off 19,81 SẠCH / stab10
  20,39 / **1,03×** / bal 14,61 / 0,74×; att5 off 32,75 SẠCH / stab10 31,01 /
  **0,95×** / bal 16,07 / 0,49×. Đích FPS sạch ≥1,00×: 1/2 run đạt — KHÔNG
  chứng minh được (trung bình 0,99×). FPS-window skippedDelta: stab10 att1 2
  (trackCalls 32); att3 31 (65); att5 63 (84); bal 0 cả 3 attempt — tỉ lệ skip
  trong cửa sổ FPS att3 32,3% / att5 42,9%, khớp tỉ lệ skip snapshot
  (29,6% / 41,1%). Skip snapshot att1: 8/144 (P1 §3: "skip ≈ 8" — KHỚP).
  P4 xác minh số file .rgb: att1 19, att3 20, att4 19, att5 15 (P1 §5 ghi
  "15–20 file mỗi attempt"). Seek-compare KHÔNG làm được (seek1 .rgb cắt;
  seek2/3 chưa chụp) — seek 5,71/6,00/6,22 của 256 CHƯA được kiểm lại ở 257
  (nợ 258).
- **(A) theo P3-257 (P4 KHÔNG tự suy diễn — bài học sai số (A) ở 256):** 2 mẫu
  đơn lẻ (c 712, d 648), 0 chuỗi ≥3 — KHÔNG ĐẠT, chuỗi GIỮ 0.
- **Đối chiếu P3↔P4 đợt 257 — P4 đếm lại độc lập từ JSON gốc 257 (kit P3-257),
  KHỚP P3-257 TỪNG SỐ:** records driver 40.304 (long 10.587 / a 7.464 / b
  7.155 / c 7.321 / d 7.777); smoke 4.273; tổng 44.577. playOk Δ toàn-pass
  driver 1.548 / smoke 174; playOk Δ ph1-only driver 1.076 / smoke 77.
  loopAhead Scheduled 2.046 / smoke 234; Adopted 501 / smoke 60;
  holdLoopRestart 2 (c 1, d 1 — lần đầu > 0) / smoke 0. Clamp (iii) driver 53
  bước Δ59; smoke 11 bước Δ12; KHAC 0; (i) 0; replay ph≤270,6: 0. RMS=0 (A)
  ph1: 2 [c 712, d 648]; 0 chuỗi ≥3; tiếng đầu long 155 / a 169 / b 154 / c
  169 / d 162 / smoke 200 — KHỚP P3-257 §10.7 từng số. playFalse 0;
  PFR 0/315.
- **F-240-P4-1 (fail-stop) VẪN GIỮ** (3× BLOCKED precheck, rc=3). Guard (A)
  mock rc=0; guard (A) A/B rc=0, **27 ✓** (giữ nguyên 256).
- `reverseAudio.ts` KHÔNG ĐỔI (md5 `3130b485`); `reverseAudioWiring.ts`
  KHÔNG ĐỔI (md5 `af64718c`). Đính chính cách đếm của P4-256:
  `reverseAudio.ts`: `playSegment` 15 lần, `counters` 0;
  `reverseAudioWiring.ts`: `playSegment` 11 lần, `counters` 45 (44 dòng).
  Còn 1 `setTimeout` sống tại `reverseAudio.ts:644` (dọn fade-out crossfade)
  — P3-254 đã phán LÀNH.
- tsc-fromroot rc=0, tsc-appsweb rc=0, parity-test **40/40 PASS**,
  wide-rederive rc=0 (20/20 mỗi mục). KHÔNG build vite (P1 rebuild bundle
  theo từng run). Lỗi thủ tục: lần tsc-fromroot đầu dùng bare
  `npx tsc --noEmit` tại repo root (không có tsconfig.json ở root → rc=1);
  chạy lại đúng mẫu 256 → rc=0. Bài học: tsc-fromroot =
  `npx tsc --project apps/web/tsconfig.json`.
- **Bundle (P4 §4 — bản nộp đầu viết TRƯỚC khi P1 flip MODE 10:44:59Z, đã
  sửa trong bản cập nhật sau nộp):** "P1 chưa flip MODE — MODE vẫn 'time'"
  nay đã sửa: bundle CUỐI đợt = `index-CRvYlVlt.js` 1.811.983 B, md5
  `5f134995` (P1 flip về frame + rebuild 10:44:59Z — byte-identical với bundle
  cuối 256; P4 xác minh độc lập trên đĩa: MODE=`"frame"` dòng 283, dist md5
  khớp). Bundle run A (MODE=time): dist `index-DADCQ5Ks.js` 1.812.256 B, md5
  `6d3aec53` (mtime 10:16Z — byte-identical với build run A 256). T8 chạy O8
  FULL PASS 10:36–10:38Z trên bundle time `6d3aec53` — KHÔNG phải bundle cuối
  frame; chuỗi O8 7 → 8 KHÔNG mang sang bundle cuối (T8/parent quyết).
- Disk quota: hidden_files = 75G lúc mở đợt (trần ~76G — SÁT TRẦN). P4 KHÔNG
  copy `chrome-userdata` khi copy headed-parity của P1; P1 tự xóa
  `chrome-userdata` run A sau mỗi attempt. **EDQUOT thoáng qua phía P1 lúc
  09:52:56Z** (crashpad không ghi được `.dmp` lúc renderer crash attempt 3;
  kiểm ghi 09:57Z OK; P1 đã giải phóng 667M — 3 profile Chrome đợt 256 — lúc
  08:41:24Z; `df` còn 48G) — ghi trong §5 bổ sung; không mất bằng chứng nào.
- Reboot #41: mọi run P4 trên #221 đã xong dưới dạng file trên đĩa (N2a md5
  kiểm lại sau reboot: run1 `be071c68` KHỚP); không run nào còn sống để bị
  giết; lệnh sleep-chờ duy nhất bị SIGTERM (không side-effect). Các run đối
  chiếu P1 chạy HOÀN TOÀN trên #222.
- Script repo mới đợt này (4 file, đều qua kiểm tra): `scripts/parity257-run.mjs`,
  `scripts/parity257-run-test.mjs`, `scripts/playfalse257-run.mjs`,
  `scripts/playfalse-trigger257.test.ts`.
- **CẬP NHẬT SAU NỘP 10:54–10:56Z (trước khi parent đóng §14.2; .done GIỮ
  NGUYÊN timestamp nộp đầu 10:52:59Z):** thêm §2.5 (đối chiếu P1-257 LIMITS
  nộp 10:52Z — skip/FPS KHỚP từng số), sửa tổng track attempt 5 358 → 348
  (§2.4), sửa bundle cuối frame + O8 (§4), EDQUOT 09:52:56Z (§5), kill attempt
  5 exit=143 (§6).

## §12. T4-257 — Yên #122 + Sổ đề xuất + DECODE/W1 (LIMITS 34.845 B, md5 `fcefc6de`, LIMITS mtime 09:50:09Z; .done 09:47:13Z — .done TRƯỚC khi LIMITS chốt nội dung cuối, mẫu lặp lại, xem §14.1 (p))

- Yên #122: **1 LƯỢT HỢP LỆ** (attempt1-f881ee35, exit 0, 20/20, lớp B 5/5,
  tickCost median 49,0 ≤ 60). Budget 1/3. **Lần đầu có 1 lượt hợp lệ kể từ
  255** (256: 0).
- **P3' 75 → 76** (verified_core n 70 → 71, mean 48,1429 → 48,1549; gap 5).
- **Sổ đề xuất 208/211 → 211/214 distinct**, occ 324/343 → 329/348.
  Labellag (b) chuỗi 8 → 9. Lag5 (b) chuỗi 0 → 1. Chuỗi lượt hợp lệ 0 → 1;
  **chuỗi 0-valid 59 → 0 (ĐỨT)**.
- W1: 1 cửa, **CÓ SỰ KIỆN (W1-1 [08:47:15Z, 08:50:42Z])**: P2 4 file +
  P3 7 file (birth) trong cửa attempt1; repo-1 0; hậu quả 0 với phép đo yên
  (attempt1 HỢP LỆ); P3 smoke attempt 1 bị chặn (exit 3) + driver bị kill —
  hậu quả thuộc P3. **F-257-T4-2 MỚI** (W1-1, P2+P3). Chuỗi 0-vi-phạm GIỮ 0
  đề xuất.
- (A) KHÔNG ĐẠT (P3: 2 mẫu c/d; chuỗi GIỮ 0).
- DECODE: neo 99 → 101 đề xuất (2 F: F-257-T4-1, F-257-P1-1). T4: ABORTED 2
  file + S1 9 file (9 file analyzer do race wait_markers_clear — F-257-T4-1);
  D1 0; G1 0; repo-1 0. Quét lần 1 + lần 2 KHỚP nhau + KHỚP P3 từng số đếm đầu
  mục (trừ quy ước biên — 5 file biên).
- POSTBOOT #221 PASS đề xuất; #220 PASS FINAL. Replay #220 FULL đề xuất
  FINAL; #221 FULL đề xuất FINAL. ENOSPC #220+#221 UNDETERMINED đề xuất FINAL
  (chuỗi 122 → 124; set 67 → 69; consecutive 57 → 59). (m) #220 = 1 FINAL đề
  xuất; (m) #221 = 1 FINAL đề xuất (n 113/131 → 114/132). (m) #222 RAW = 1.
  Pin #220 KHÔNG GHIM đề xuất FINAL. E-247 GIỮ 11. RAM-min 256 đầy đủ = frozen.
  Marker 146 → 147 đề xuất. STALE 21 → 22 đề xuất.
- (q) đề xuất: **T10-257 = 48, parent-257 = 49** (parent-256 = 47; +1 T10, +1
  parent theo lệ).
- Poll: 10 poll thật; cửa mở poll #9 08:47:15Z; attempt1 hợp lệ 08:51:18Z.
  preview.tsx 0 lần đổi md5 (`b4c2c092`).
- Claim "không reboot trong 257" của P3-257/T7-257 (viết trước 09:41Z) nay LỖI
  THỜI — parent/T10 ghi reboot #41 (xem §14.1 (b)).

## §13. T8-257 — O8 / gate / harness (LIMITS 25.070 B, md5 `24ff2e9c`, .done 10:41:47Z)

- **O8-257 FULL PASS** trên boot #222 + bundle `6d3aec53` (P1 run A, MODE
  time): webkit attempt1 21/21 (10:36:09–10:37:04Z), webkit attempt2 21/21
  (10:37:04–10:37:55Z), chromium 21/21 (10:37:55–10:38:45Z); chuỗi O8 FULL
  PASS **7 → 8 đề xuất**. **Caveat (T8, viết lúc P1 chưa nộp):** nếu P1 đổi
  bundle sau, parent phán lại chuỗi (tiền lệ: O8 #220 trên bundle bị thay thế
  KHÔNG tăng chuỗi). **Nay điều kiện đã xảy ra:** P1 nộp 10:52Z, bundle cuối
  là frame-2 `CRvYlVlt` — O8 trên bundle cuối chưa chạy; tranh chấp hai phía
  ở §14.1 (m), parent phán.
- Harness #221: **4/5 PASS** (cr 86n2 exit 1 measurement failure, browser
  chết trước P6-after-landing). Harness #222: **4/5 PASS** (wk 84l10 exit 124
  TIMEOUT measurement failure; cr 86n2 PASS).
- **86n2 clean chuỗi 2 → 3 đề xuất** (N2 PASS thật trên #222, P6-after-landing
  n=49/50; tiền lệ 256: loại measurement failure rồi tính chuỗi trên lần PASS).
- **Stall 85m4 KHÔNG tái diễn — đợt sạch thứ 3 liên tiếp đề xuất**
  (P1 extraCount=0 ở cả 3 lần đo m4 còn chi tiết; P5 extraCount=1 duy nhất ở
  wk #221 là ended ở ct=30 — hết clip, không phải stall).
- **84l10-clean GIỮ 8 đề xuất** (wk 84l10 #221 PASS; cr 84l10 PASS cả 2 boot;
  wk 84l10 #222 FAIL do browser chết sau W1 3/3 PASS — measurement failure,
  không phải fail sản phẩm thật).
- POSTBOOT #221 **PASS FINAL đề xuất** (#221 đã chết; T56-257 đề xuất PASS,
  T2-257 đồng thuận FINAL-eligible); POSTBOOT #222 **PASS đề xuất (chưa
  FINAL)** — #222 còn sống lúc đóng.
- F-251-T8-1 kiểm chứng lại TẤT CẢ PASS cả 2 boot: #221 16/16+9/9+21/21+29/29;
  #222 16/16+9/9+21/21+30/30 (fail-loud +1, chưa rõ nguyên nhân — script không
  đổi giữa 2 lần chạy; có thể là case chỉ chạy theo trạng thái môi trường trên
  boot mới; T8 ghi số đo đúng như chạy, không suy diễn).
- **EDQUOT MỚI ~10:38:46–~10:39:36Z (~50 s)** trong lúc O8 flush cuối; không
  mất bằng chứng; T8 dọn 11M chrome-userdata của mình. EDQUOT KHÔNG gộp vào
  chuỗi ENOSPC.
- Wart kit (ghi nhận, không ảnh hưởng verdict): (1) `smoke/baseline-meminfo.txt`
  444 (từ lần #221) làm `cp` baseline #222 lỗi Permission denied — baseline
  #222 chỉ có trong /tmp; (2) chi tiết P1–P5 của chromium 85m4 #221 ĐÃ MẤT:
  driver 5 pha dùng chung scratch dir cho cả 2 boot nên lần #222 ghi đè JSON
  #221 (chỉ còn verdict ok=True + exit 0) — bài học: lần sau tách scratch theo
  boot (hoặc copy JSON ngay sau mỗi pha); (3) fail-loud #222 = 30/30 vs #221 =
  29/29 (+1 chưa rõ nguyên nhân).
- 0 lần ghi vào repo-1 ngoài LIMITS này + .done (gate-check 2/2 trước mỗi lần
  ghi; trong cửa DECODE: 0 lần ghi). 0 W1 window quan sát được bởi T8.

## §14.1 Số đếm + phán quyết đề xuất (T10-257 — parent phán ở §14.2)

### (q) Đếm độc lập — script mới + shell crosscheck mới
- Script python VIẾT MỚI: `hidden_files/round257-t10/cc257-count.py`; shell
  crosscheck VIẾT MỚI: `hidden_files/round257-t10/cc257-xcheck.sh`.
  Quy ước đứng: 40 mục loại trừ + chuẩn hóa tiền tố `/home/hatch/workspace/repo-1/` và
  `repo-1/` + dedup toàn cục + live-check chỉ đợt hiện tại; python là thẩm quyền.
- **Neo parent-253/254/255/256 tái hiện CHÍNH XÁC — 16/16 dòng neo khớp** (chạy
  với MISSING_LIVE_256 = [] — mọi entry đợt 256 đều tồn tại dưới repo-1):
  r253 = 13/36/36/34; 111–253 = 1.559/4.790/4.272/4.055; 204–253 = 622/2.862/2.692/2.648;
  1–253 = 2.207/10.660/7.038/7.038; r254 = 13/40/40/34; 111–254 = 1.572/4.830/4.306/4.089;
  204–254 = 635/2.902/2.726/2.682; 1–254 = 2.220/10.700/7.072/7.072;
  r255 = 14/39/39/35; 111–255 = 1.586/4.869/4.341/4.124; 204–255 = 649/2.941/2.761/2.717;
  1–255 = 2.234/10.739/7.107/7.107; r256 = 14/38/38/35; 111–256 = 1.600/4.907/4.376/4.159;
  204–256 = 663/2.979/2.796/2.752; 1–256 = 2.248/10.777/7.142/7.142.
  **(q) T10-257 = 48** (parent-256 = 47, +1 theo lệ); parent-257 = 49 nếu parent
  chấp nhận.
- **r257 (đợt này): 15 batch / 34 entry / 34 đường dẫn / 33 file mới** — số cuối,
  đếm lại sau khi aggregate + .done của T10 đã có trên đĩa (MISSING_LIVE_257
  lúc đếm lại = [] — mọi entry đợt 257 đều tồn tại dưới repo-1).
- Lũy kế (số cuối): **111–257 = 1.615/4.941/4.409/4.192**;
  **204–257 = 678/3.013/2.829/2.785**; **1–257 = 2.263/10.811/7.175/7.175**.
- Per-file r257 (entry): P1 2, P2 2, P3 4, P4 6, T01 2, T1 1, T2 2, T4 2, T5 2, T56 1, T56B 2,
  T7 2, T8 2, T9 2 = 32 entry luồng + closing 2 = **34 entry**; batches 14 + 1 = **15**.
  Đường dẫn không-mới trong r257 (đã có từ đợt trước): `PHASE9_GAP_ANALYSIS.md`
  (1 đường dẫn — T01 append §184 vào file đã có).
  0 mục trong 40 mục loại trừ xuất hiện ở đợt 257; 0 entry đường dẫn tuyệt đối;
  trailing NUL OK cả 14 file r257 (+ closing).
- Shell crosscheck (cc257-xcheck.sh, đã sửa 2 lỗi của bản 256 — xem dưới):
  r257 trên đĩa 14 batch / 32 entry / 32 distinct (chưa có closing: +1 batch/+2
  entry/+2 distinct = 15/34/34 ✓); 204–257 shell: 677 batch / 3.012 entry /
  2.868 distinct vs python (chưa closing) 677/3.011/2.827: entry +1, distinct
  +41; 111–257 shell: 1.614 batch / 4.940 entry / 4.448 distinct vs python
  1.614/4.939/4.407: entry +1, distinct +41; 1–257 shell: 2.262 batch / 10.810
  entry / 7.214 distinct vs python 2.262/10.809/7.173: entry +1, distinct +41.
  **Chênh distinct +41 giải thích đầy đủ, không còn dư:** 39 entry loại-trừ
  dạng 1 dòng (228×3, 231×1, 242×1, 246×11, 247×23 — shell đếm, python loại)
  + 1 dòng đầu của entry r240 gate-note chứa newline thật (shell tách thành 2
  dòng) + 1 đường `docs/PHASE9_ROUND240_T2_LIMITS.md` (python loại cả entry
  hỏng; shell đếm dòng thứ 2 của nó riêng). Chênh entry +1 = entry r240
  gate-note (shell tách 1 entry thành 2 dòng). **Crosscheck chẩn đoán đầy đủ;
  python là thẩm quyền.****
- **Đính chính chẩn đoán shell đợt 256 (T10-257 kiểm lại bằng set-diff trực
  tiếp trên đĩa):** agg-256 (q) ghi "chênh 39 = 38 đường dẫn loại-trừ-distinct
  + 1 entry r240 gate-note" và "python 1–256 = 7.182" — cả hai đều SAI.
  (1) Python 1–256 đúng là **7.142**, không phải 7.182 (lỗi đánh máy).
  (2) Chênh thực (cùng cơ số, đã tính closing, shell đã sửa lỗi gộp dòng) là
  **+41** = 39 loại-trừ + gate-note + LIMITS-240. Bản 256 so shell
  chưa-closing (2.835) với python đã-closing (2.796) nên được 39 — đúng tổng
  cho cơ số lệch đó, nhưng phân rã "38 + 1" là sai: trên cơ số đó các thành
  phần đúng là 39 loại-trừ + 1 gate-note + 1 LIMITS-240 − 2 closing = 39; bản
  256 ghi thiếu 1 loại-trừ (38 thay vì 39), bỏ sót LIMITS-240 (+1), và không
  trừ 2 đường closing (−2) — ba sai số bù nhau đúng bằng 0 nên tổng 39 trùng
  một cách ngẫu nhiên. T10-257 đã kiểm lại: shell (đã sửa) cho 204–256 =
  2.837 distinct vs python 2.796 (chênh +41); 1–256 = 7.183 vs 7.142 (chênh
  +41). Parent kiểm lại ở §14.2-257 nếu cần.
  (chênh +41). Parent kiểm lại ở §14.2-257 nếu cần.
- **Chờ push 204–257 = 678 batch / 3.013 entry / 2.829 đường dẫn / 2.785 file mới**
  + 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
- **Kiểm trên đĩa trước khi đóng (T10-257):** md5 từng LIMITS luồng khớp báo
  cáo (T1 `573ea45c`, T01 `a3298906`, T56 `e6905ac4`, T56B `7df43f81`, T5
  `83f280bf`, T7 `63520374`, T9 `552a6d4f`, T2 `3906115f`, P2 `0482e387`, P3
  `402bbf87`, T4 `fcefc6de`, T8 `24ff2e9c`, P1 `f4968f26` (nộp 10:52Z), P4 `47282e86` (nộp đầu 10:53Z; LIMITS cập nhật 10:54–10:56Z)); agg-256 KHÔNG ĐỔI (102.606 B /
  `730ab427`); GAP 2.120.167 B / `081404e9` (sau §184 của T01); boot hiện tại
  #222 (btime 1796722868, kiểm lúc đóng); .done: **14/14** (0 B).
  **Gate trước khi ghi aggregate:** DECODE-MEASURING VẮNG + W1-ACTIVE VẮNG
  (kiểm lúc ghi; cửa DECODE đóng 09:19:34Z, cửa W1 đóng ~08:50Z — không marker
  nào lên lại sau đó).

### (a) Tiến độ sản phẩm đợt 257 (mở đầu theo hướng user 25/11)
- Editing Core: **P1 NỘP MUỘN 10:52Z (A/B KHÔNG HOÀN THÀNH):** 5 attempt run
   A (time-33) đều chết ở phase seek/denoise trước khi ghi manifest; không có
   run B/C; MAE không tính được; H1 VẪN MỞ. Bù lại: chẩn đoán skip XONG dứt
   điểm (gate time-33 khóa trên wall dt + gap 1–2 + tracked≥3; tỉ lệ skip tăng
   theo mật độ paints: ~3,5% → ~30% → ~41%; 256 skippedDelta=0 là hành vi
   đúng, không phải bug) + FPS 2 run sạch 1,03× / 0,95× (trung bình 0,99× —
   đích ≥1,00× không chứng minh được). Bundle cuối = frame-2
   (`index-CRvYlVlt.js`, byte-identical với bundle cuối 256); unit 145/145
   PASS; click-test 8/8 PASS (attempt 2, trên bundle cuối frame). **O8 FULL
   PASS của T8 chạy trên bundle time `6d3aec53`, KHÔNG phải bundle cuối frame-2
   — chuỗi O8 7 → 8 KHÔNG mang sang bundle cuối (P1/T8/parent quyết — xem
   §14.1 (m)).** P4 NỘP 10:53Z: N2a lần 59 vẫn HOLD UNMET (55/56 ×3); đối
   chiếu recon độc lập trên 2 attempt run A: stab10 mean 17,00 / 19,94 (không
   arm nào ≤ 15); skip kích hoạt mạnh trong snapshot (184 / 243 lần ở 9 slot
   stab) — KHỚP P1 từng số.
- Audio Mixer (P2): tone lần 12, vid đầu sạch lần 5, volkey A lần 3, W1' 4/4,
  postfix sạch; đồng hồ chờ parent phán cách tính; v2 đề xuất thành phương pháp
  đứng cho volkey từ 257.
- Reverse audio (P3): (A) vẫn 2 mẫu đơn (chuỗi GIỮ 0); sampler v2 không chạy
  (chuỗi BẬT đứt); drift cải thiện mạnh; J live 29/29; N11b +3 điểm mới.
- Yên (T4): 1 lượt hợp lệ đầu tiên kể từ 255; P3' 75 → 76; Sổ đề xuất +3/+3.
- Harness/O8 (T8): O8 FULL PASS chuỗi 7 → 8 đề xuất (caveat: O8 chạy trên bundle time, không phải bundle cuối frame-2 — xem (m));
  harness 4/5 cả 2 boot (measurement failure); 86n2 clean 2 → 3; stall 85m4
  sạch đợt 3; 84l10-clean GIỮ 8.

### (b) Reboot #41 (#221→#222, ~09:41:08Z) — ĐÃ XÁC MINH, không tranh cãi
- #221 sống 7.242 s (07:40:26Z → 09:41:08Z); boot mới #222, boot_id
  `3cd0cb61-0e3c-49c0-b450-638e5da2077b`. Bằng chứng reboot THẬT (không phải di
  chuyển phiên như #38): triple requeue @09:41:53Z cho run d617361b (T2 kiểm
  trực tiếp 09:42:24Z: uptime -s = 09:41:08Z, boot_id MỚI, journal chỉ còn idx
  0 = #222) — KHỚP T4/P2/T8/T56B từng số. Journal #221 ĐÃ MẤT.
- #41 giết: attempt đang chạy của P1/P2/P4/T8/T9 (đã chạy lại trên #222);
  toàn bộ /tmp (lần 3); 5 daemon T9-257 đợt 1; watcher-257 pid 103311;
  driver O8 #221. Không luồng nào mất số đo (P2 kiểm 30/30 JSON + 5/5 postfix
  còn nguyên; T8/T9 chạy lại xong).
- Các claim "không reboot trong đợt 257" của P3-257 (§0/§14), T7-257, P2-257
  (§0/§2 — đã đính chính ở P2 §9) đều viết TRƯỚC 09:41:08Z nên nay LỖI THỜI —
  ghi nhận, không coi là sai cố ý.

### (c) P1 + P4 nộp muộn — đợt đóng đủ 13/13 luồng (+ T56B bổ sung)
- Đã nộp đủ 3 cờ: T1, T01, T5, T7, T56, P3, T2, T4, P2, T9, T8, **P1 (10:52Z)**,
  **P4 (10:53Z)** — cả hai sau hạn nộp sớm ~10:35:51Z nhưng trước hạn cứng
  11:35:51Z. T56-257b nộp bổ sung (POSTBOOT #222).
- P1 kẹt attempt 5 (treo CDP 17 phút, worker interrupt 10:42Z; T10 chờ tới
  ~11:00Z theo chỉ thị worker); P1 nộp 10:52Z (trước mốc chờ) nên đợt đóng đủ
  13/13. P4 đối chiếu recon 2 attempt run A xong 10:51Z, nộp 10:53Z.
- Số đếm §14.1 (q) là số cuối với 13 luồng + closing.

### (d) (m) — đề xuất FINAL (T2/T5 đồng thuận; T7 ghi nhận)
- **(m) #221 = 1 FINAL** (T2 §1; T4/T8 đồng thuận): triple eids
  14166/14167/14168 @07:41:12.208971/.260654/.31881Z, run 0ba28ac4, btime #221
  1796715626 → legs 46.209/46.261/46.319 ms (T2 kiểm độc lập 3 lần, KHỚP
  parent từng số). **n (m) 113/131 → 114/132.**
- **(m) #222 RAW = 1** (T2 §0): triple eids 14190/14191/14192 @09:41:53.283211/
  .388094/.450567Z, run d617361b, btime #222 1796722868 → legs
  45.283/45.388/45.451 ms — T2-258 phán FINAL khi #222 chết. CA #89 (run
  d617361b) vẫn CHƯA PHÁN (T7-258).

### (e) ENOSPC — đề xuất UNDETERMINED FINAL (T2)
- **ENOSPC #220 = UNDETERMINED FINAL** (T2 §2): điểm cuối đo được 43
  (@07:10:13Z, T9-256); close-256 KHÔNG ĐO ĐƯỢC (driver chết cùng reboot #40,
  journal #220 ĐÃ MẤT). Chuỗi 122 → 123; set 67 → 68; consecutive 57 → 58.
- **ENOSPC #221 = UNDETERMINED FINAL** (T2 §3; T4 đồng thuận): điểm cuối đo
  được 47 (@09:22:03Z, T56); close-257 KHÔNG ĐO ĐƯỢC (journal #221 ĐÃ MẤT sau
  reboot #41). Chuỗi 123 → 124; set 68 → 69; consecutive 58 → 59.
- EDQUOT 07:49:20–07:51:44Z (đợt 256) và EDQUOT mới ~10:38:46Z (đợt 257)
  KHÔNG gộp vào chuỗi ENOSPC (hiện tượng khác — xem (r)).

### (f) Replay / pin / E-247 / RAM-min
- **Replay #220 = FULL FINAL đề xuất** (T5; T2/T4 đồng thuận) — chuỗi FULL
  0 → 1. **Replay #221 = FULL FINAL đề xuất** (T2 §4; T4 đồng thuận) — chuỗi
  FULL 1 → 2 nếu #220 FULL; caveat: FULL chỉ đạt được nhờ T56-256b REPAIR
  (sóng 2); replay hệ thống (sóng 1) một mình dừng ở 1.679 dòng với 4 package
  thiếu (poll1 FAIL @08:37:03Z). Replay #222: chỉ bracket + số (T56B/T8 §10);
  FULL → T5-258/T2-258 phán.
- **Pin #220 = KHÔNG GHIM đề xuất FINAL** (T5/T9 đồng thuận, trường hợp rõ
  ràng); **Pin #221 = KHÔNG GHIM đề xuất** (T9; T5 observe-only — 42 mẫu
  interim). Pin #222 chưa phán. **E-247 GIỮ 11** (không lần ghìm mới).
- **RAM-min 256 đầy đủ 415.120 main / 397.512 live (T5/T9 khớp) — BẰNG số
  frozen, KHÔNG thay thế.** RAM-min 257 frozen lúc T9 nộp = 429.236 main /
  426.740 live (chưa phải số đầy đủ — T5/T9-258 hoàn thiện). B2 #66 = 537
  spike; Live #74 KHÔNG ĐẠT (tổng live 7.846); B2 #67 frozen = 311; Live #75
  frozen = KHÔNG ĐẠT (tổng live 7.936); birefnet 257 frozen: 0 WOULD-FIRE,
  FIRE GIỮ 2.

### (g) POSTBOOT / Marker / STALE
- **POSTBOOT #220 = PASS FINAL** (parent-256 đã quyết). **POSTBOOT #221 =
  PASS đề xuất** (T56; T2/T4/T8 đồng thuận — #221 đã chết nên FINAL-eligible;
  T56-256b verify PASS 08:42:53Z, T5 check-only PASS, watcher REPLAY_DONE
  08:42:15Z). **POSTBOOT #222 = PASS đề xuất, CHƯA FINAL** (T56B verify PASS
  09:57:47Z; T8 đồng thuận — #222 còn sống lúc đóng).
- **Marker 146 → 147 đề xuất** (T01; chỉ +#221; #220 KHÔNG cộng — chưa từng
  survey 12/12). **STALE 21 → 22 đề xuất** (T56; +1 orphan t8-round256
  07:34:58Z port 5560 do reboot #40; T4/T8 đồng thuận).

### (h) CA / F-218 / (c2) / OUTAGE
- **CA #88 = KHÔNG TÍNH** (parent-256 đã quyết; T7 kiểm lại). **CA #89 = run
  d617361b CHƯA PHÁN** (đang chạy; T7-258 phán — run đã restart trên #222).
- **F-218 40 → 41** (case #41 = 0ba28ac4, ADOPTED — T7; T1 đính chính CA #87
  liên quan: run 31ae1aea cf 64). **(c2) GIỮ 11.**
- **OUTAGE KHÔNG MỚI** (T7: gap max 1.799,922 s < 1.900 s trong cửa sổ đầy đủ
  256); tổng GIỮ 23. HB 6/6 đúng giờ, FP 3/3, DR 0/3 — cửa sổ KHÔNG HEALTHY;
  chuỗi healthy-slot 0 → 0; HB lũy kế 1.011 → 1.017, DR 482 → 482.
- Backfill VẪN NULL lần đọc #6 (T1/T7); Phantom GIỮ 21; sub-60 **26 run /
  236** (T7 đính chính số 27/250 của T1-256 — xem §1).

### (i) Tone / volkey / W1' / đồng hồ / postfix (P2)
- Tone 0/56 ĐẠT (chuỗi 11 → 12 đề xuất); VID 0/28 ĐẠT; vid đầu cửa sổ 4/4
  SẠCH lần 5 (chuỗi 4 → 5); volkey A 8/8 cả hai estimator lần 3; W1' 4/4
  (chuỗi ≤0,0315 dB 9 → 13 đề xuất); tiêu chí cũ W1 3/4 ĐẠT đợt này (run 1:
  0,0762 VƯỢT — lần đầu tiêu chí cũ đạt 3 run trong 1 đợt) — GIỮ W1' làm
  chuẩn duy nhất (như 253/254/255/256), tiêu chí cũ chỉ ghi nhận, KHÔNG cần
  F mới.
- **Đồng hồ: parent phán cách tính** (xem §9): theo q2+q3 → KHÔNG ĐẠT (chuỗi
  2 → 0); tính cả pass a/b (yên, 4/4) → ĐẠT (chuỗi 2 → 3). Tiền lệ 255/256:
  parent tính theo q2+q3 (2 pass yên đầu).
- **Volkey v2: P2 đề xuất CHẤP NHẬN làm phương pháp đứng từ 257** (bằng chứng
  24 run, 3 đợt — xem §9). Nếu parent KHÔNG chấp nhận, P2 tiếp tục in cả hai
  như 255–257.
- Postfix mix 2/2 SẠCH; dị thường start_time KHÔNG tái diễn (0/2; hồ sơ gộp
  2/14).

### (j) P1 A/B time-33 — KHÔNG HOÀN THÀNH; H1 VẪN MỞ; skip chẩn đoán xong (P1/P4 đồng thuận)
- **A/B KHÔNG HOÀN THÀNH** (P1 §1/§6; P4 §2 đồng thuận): 5 attempt run A đều
  chết ở phase seek/denoise trước khi ghi manifest; không có run B/C; không có
  MAE chính thức nào. **H1 VẪN MỞ** — phán quyết 256 đứng nguyên: hồi quy 255
  KHÔNG được chứng minh là do time-stride — nhưng time-stride cũng KHÔNG được
  minh oan.
- **Chẩn đoán skip XONG (P1 §3; P4 §2.4 recon KHỚP từng số):** gate time-33
  khóa trên wall dt + gap 1–2 + tracked≥3; skip kích hoạt mạnh trong snapshot
  (184 / 243 lần ở 9 slot stab — bằng chứng trực tiếp đầu tiên cho giả thuyết
  skip-sau-seek của P1-256 §3.4); tỉ lệ skip tăng theo mật độ paints (~3,5%
  → ~30% → ~41%). 256 skippedDelta=0 là hành vi đúng (paints 7–16/s, dt
  60–140 ms > 33 ms). Hệ quả quan sát: dưới paints dày, time-33 bỏ ~30–41%
  ước lượng thật — ứng viên cơ chế cho MAE time tệ hơn frame ở 256, NHƯNG
  chưa chứng minh được (P4: stab10 att4 tốt hơn att5 dù skip ít hơn — phù hợp
  hướng "skip nhiều → MAE tệ hơn"; nhưng stab15/stab21 lại ngược — chưa đủ
  kết luận nhân quả; cần run B cùng đợt để so).
- **FPS 2 run sạch 1,03× / 0,95× (trung bình 0,99×)** — đích ≥1,00× KHÔNG chứng
  minh được (1/2 run đạt); FPS time-33 ≈ off trong biên độ nhiễu (P1 §4; P4
  xác minh độc lập từ log P1).
- **MAE recon duy nhất đợt này (P4, KHÔNG phải MAE chính thức):** stab10
  17,00 (att4) / 19,94 (att5) — không arm nào ≤ 15. Noise-control 4/4 slot
  KHỚP 256 từng số → pipeline đo ổn định.
- **Quyết cuối: GIỮ REVERT về frame-2** (quyết (j)-256). Không có bằng chứng mới
  nào đảo ngược nó; A/B 257 không hoàn thành nên không thay đổi quyết. Bundle
  cuối `CRvYlVlt` byte-identical 256; unit 145/145 PASS; click-test 8/8 PASS.
- Nợ 258: sửa gốc probe chết ở phase seek (timeout mọi `evalJs`; ghi manifest
  tăng dần; điều tra Chrome/renderer chết ở seek comb/noisy + deinterlace);
  KHÔNG chạy run bằng `&` detached (bài học đứng mới); chạy lại A/B khi probe
  đã sửa; điều tra dị thường `tracked=1`.

### (k) (A) — KHÔNG ĐẠT (P3 là thẩm quyền; sampler đứt; drift cải thiện)
- **(A) KHÔNG ĐẠT — RMS=0 2 mẫu đơn lẻ [c 712, d 648], 0 chuỗi ≥3; chuỗi (A)
  GIỮ 0** (P3 §10.7/§13.1; T2/T4 đồng thuận). Cơ chế: khoang đói tick 1,56 s /
  1,93 s, playhead đóng băng ở ph 290,533 (cùng vùng hold với 256: ph
  290,333); tải NHẸ (load1 0,36 ở pass d) nhưng cpuBusy% vọt 85–94% — nghiêng
  về Chrome main-thread scheduling hơn tải hệ thống; KHÔNG phải chữ ký
  disconnect 254; fix 255 vẫn tại chỗ.
- **Sampler v2 KHÔNG CHẠY** (early-rate 0/16 ≤ 15%); **chuỗi sampler BẬT 1 → 0
  (ĐỨT)** đề xuất (P3). Kit 258 giữ `concurrency258.py` + kiểm `comm`.
- **Drift S2 cải thiện mạnh (71/554/552)** — đề xuất chuỗi cải thiện 0 → 1
  (P3 §10.9; tính lại độc lập bằng python theo đúng luật dive, KHỚP dive từng
  pass). J live ph1 29/29, 0 trượt; N11b +3 (n 69 → 72); J15 0/1.398, biên
  0,318 s KHÔNG ĐỔI lần 22; re-decode lũy kế 149/195; clamp (i) = 0 đợt thứ 7
  liên tiếp; PFR 0/315.
- P3 đối chiếu lại 17/17 mục §11-256 KHỚP P3-256 từng số — nợ đối chiếu ĐÃ
  ĐÓNG ở phía P3. **P4-257 đã đối chiếu xong đợt 257: đếm lại độc lập từ JSON
  gốc 257 (kit P3-257), KHỚP P3-257 TỪNG SỐ** (records driver 40.304; playOk Δ
  1.548/174 toàn-pass, 1.076/77 ph1-only; loopAhead 2.046/234, Adopted 501/60,
  holdLoopRestart 2; clamp 53 bước Δ59; (A) 2 mẫu [712, 648]; PFR 0/315) — xem
  §11. Nợ đối chiếu 17/17 ĐÃ ĐÓNG cả hai phía.

### (l) Yên #122 / P3' / Sổ đề xuất (T4)
- **Yên #122: 1 lượt hợp lệ — P3' 75 → 76** (verified_core n 70 → 71, mean
  48,1429 → 48,1549; gap 5). Lần đầu có lượt hợp lệ kể từ 255 (256: 0 lượt).
  Chuỗi lượt hợp lệ 0 → 1; chuỗi 0-valid 59 → 0 (ĐỨT).
- **Sổ đề xuất 208/211 → 211/214 distinct**, occ 324/343 → 329/348.
  Labellag (b) chuỗi 8 → 9; lag5 (b) chuỗi 0 → 1.
- W1-1 CÓ SỰ KIỆN (xem (o)); F-257-T4-2 mới; chuỗi 0-vi-phạm GIỮ 0 đề xuất.

### (m) O8 / harness / 84l10 / 86n2 (T8)
- **O8-257 FULL PASS trên #222 + bundle `6d3aec53` (MODE time) — chuỗi 7 → 8
  đề xuất (T8 §11 (a); T56B corroborate POSTBOOT #222 PASS) — NHƯNG P1 PHẢN
  ĐỐI VIỆC MANG CHUỖI SANG BUNDLE CUỐI (hai phía, parent phán):** (1) T8:
  O8 FULL PASS 21/21 ×3 trên bundle run A `6d3aec53` lúc 10:36–10:38Z; caveat
  lúc chạy là P1 chưa nộp. (2) P1 (§1, nộp 10:52Z — SAU khi T8 chạy O8):
  bundle run A KHÔNG phải bundle cuối; bundle cuối là frame-2 `CRvYlVlt`
  (flip + rebuild 10:44:59Z, byte-identical 256; worker xác minh độc lập dist
  trên đĩa: chỉ còn CRvYlVlt, md5 5f134995); O8 trên bundle cuối frame-2
  CHƯA CHẠY đợt này → **chuỗi O8 7 → 8 KHÔNG mang sang bundle cuối; giữ 7 chờ
  chạy lại O8 trên frame-2, hoặc tính lần pass trên bundle time** — T8/parent
  quyết. P4 §4 (viết trước khi P1 flip) cũng ghi MODE vẫn "time" — nay lỗi
  thời theo P1.
- **86n2 clean chuỗi 2 → 3 đề xuất** (N2 PASS thật trên #222). **Stall 85m4:
  đợt sạch thứ 3 liên tiếp đề xuất.** **84l10-clean GIỮ 8 đề xuất** (wk 84l10
  #222 là measurement failure, không phải fail sản phẩm; cr 84l10 PASS cả 2
  boot).
- Harness #221 4/5, #222 4/5 (cả 2 lần fail đều measurement failure).
  F-251-T8-1 ALL PASS cả 2 boot (fail-loud #222 = 30/30 vs #221 = 29/29 — +1
  chưa rõ nguyên nhân, T8 ghi số đúng như chạy).
- **O8 #221 (đợt 256) KHÔNG CHẠY** (T8-256b đã xong — xem đầu file); O8 FULL
  PASS chuỗi GIỮ 7 trong §14.2-256.

### (n) DECODE — ghi nhận, parent phán (P3/T4/T2 quét; không luồng nào gán số F)
- Cửa thật: S1 [08:50:56Z, 08:53:53Z], G1 15 s, D1 [08:54:08Z, 09:19:34Z];
  ABORTED [08:48:21Z, 08:49:35Z] (driver bị kill do W1). Cửa ước tính ban đầu
  LỆCH ~3 phút do sự cố W1.
- Quét P3 (đồng thời 09:21:27Z, 377.491 file): ABORTED 7 (P3 5 + T4 2); S1 12
  (P3 2 + T4 9 + P1 1); G1 4 (toàn P3); D1 14 (toàn P3). T4 quét độc lập 2 lần
  KHỚP P3 từng số đếm đầu mục (trừ quy ước biên — 5 file biên). T2 tự quét
  (mtime-only, strict bounds): ABORTED 4, S1 11, G1 1, D1 13 — chênh lệch giải
  thích đầy đủ từng file (6 file birth-only + 3 file biên).
- **Đề xuất DECODE 99 → 101 (2 F: F-257-T4-1, F-257-P1-1 — 1 F mỗi nhóm, tiền
  lệ 255).** F-257-T4-1: T4 9 file analyzer trong S1 (do race
  wait_markers_clear) + 2 file trong ABORTED; hậu quả 0 với phép đo DECODE của
  P3 (repo-1 0; driver 5/5 OK). F-257-P1-1: P1 1 file `wait-decode257b.sh`
  (birth 08:51:16Z) trong S1. G1 = 0 F (tiền lệ 254/255); D1 = 0 F ngoài P3.
  repo-1: 0 file đổi trong S1/D1; dist: 0 đổi.

### (o) W1 — 1 cửa, CÓ SỰ KIỆN (T4; P2/P3 corroborate)
- W1-1 [08:47:15Z, 08:50:42Z] (attempt1 yên #122): **CÓ SỰ KIỆN — 11 file
  ngoài T4**: P2 4 (render257-run.log, render257-vk-run.log,
  render257-kfvol-run.log, probe257-run.log — đều born 08:47:27Z, 12 s sau khi
  W1 mở) + P3 7 (birth: orchestrator257.log 08:48:06, smoke.log 08:48:06,
  driver-257-nohup.out 08:48:21, early-rate-watcher257-nohup.out 08:48:21,
  early-rate257.log 08:48:21, driver-257.log 08:48:21, recovery.log
  08:49:46). repo-1: 0.
- Hậu quả với phép đo yên: **0** (attempt1 exit 0, 20/20, lớp B 5/5, median
  49,0 HỢP LỆ). Hậu quả với P3: smoke attempt 1 bị chặn exit=3 + driver bị
  kill (P3 tự ghi §13.2; T4 ghi nhận, không phán).
- **F-257-T4-2 (mới, W1-1, P2+P3)** — parent phán mức độ (tiền lệ F-256-T4-1:
  F NHẸ). Chuỗi 0-vi-phạm GIỮ 0 (đề xuất).

### (p) Các lệch nhỏ đã ghi (parent ghi nhận, không cần phán nội dung)
1. Lệch thứ tự nộp cờ (mẫu lặp lại): .done tạo TRƯỚC khi LIMITS chốt nội dung
   cuối ở P2 (10:02:42Z → 10:05:12Z), T4 (09:47:13Z → 09:50:09Z) — nội dung bổ
   sung đã ghi rõ và đối chiếu; T10 ghi nhận để parent biết — không coi là vi
   phạm nộp cờ, nhưng các đợt sau nên tạo .done SAU khi LIMITS chốt.
2. T01/T1/T56 không liệt kê `.done` của mình trong paths file (T01: GAP +
   LIMITS; T1: chỉ LIMITS; T56: chỉ LIMITS) — .done vẫn có trên đĩa (0 B);
   số entry đếm theo đúng paths file đã liệt kê.
3. P3 §0/§14 + T7 §0 + P2 §0/§2 ghi "không reboot trong đợt 257" — viết TRƯỚC
   reboot #41 (09:41:08Z) nên nay LỖI THỜI (xem (b)); P2 đã đính chính ở §9.
4. T2 §11: T01 §3 "CELL ĐÃ REPLAY XONG" VỘI (đo 08:40:39Z, trước repair
   08:41:21Z; libEGL + 4 package vẫn thiếu lúc đó — T5 đính chính).
5. T8 wart kit: baseline-meminfo.txt làm `cp` baseline #222 lỗi Permission
   denied; chi tiết chromium 85m4 #221 ĐÃ MẤT do scratch dir chung 2 boot bị
   ghi đè (bài học: tách scratch theo boot); fail-loud #222 = 30/30 vs #221 =
   29/29 (+1 chưa rõ nguyên nhân).
6. T9 marker-watch cho S1/D1 lệch vài chục giây so với marker chính xác của P3
   (cadence 20 s — lấy mốc P3 làm chuẩn; tiền lệ 256).
7. Compaction purge đang chạy (T2 §1/§7): eid 12887 mất khỏi muse.db giữa
   09:21Z–09:37Z; exec-log 724 → 668 → 659; mailbox/resume_projection giảm —
   chỉ ảnh hưởng số đếm, không ảnh hưởng cấu trúc witness/gap (Blind #96:
   không hole mới).
8. P1 run-A.log (10:25Z) không còn trong kit lúc T10 kiểm 10:51Z (P1 đang
   viết `build257-final.log`, `tests257.log` — có thể đã đổi tên/di chuyển;
   T10 không suy diễn).

9. P4 tsc-fromroot lần đầu dùng bare `npx tsc --noEmit` tại repo root (không có
   tsconfig.json ở root → rc=1); chạy lại đúng mẫu 256 → rc=0. Bài học:
   tsc-fromroot = `npx tsc --project apps/web/tsconfig.json`.
10. P4 §4 bản nộp đầu ghi "P1 chưa flip MODE — MODE vẫn 'time'" — viết TRƯỚC
    khi P1 flip 10:44:59Z; P4 đã sửa trong bản cập nhật sau nộp (§4: bundle
    cuối frame-2 + O8 — xem §11).
11. P4 bản nộp đầu ghi nhầm tổng track attempt 5 là 358 (đúng 348) — đã sửa ở
    bảng §2.4 + §2.5. P1 §7: waiter v1 báo GO GIẢ 08:50:20Z (khoảng trống
    S1→D1 >60 s) — waiter v2 mới cho GO thật 09:20:18Z.

### (q) (q) — T10-257 = 48; parent-257 = 49 (nếu parent chấp nhận)
- Neo (q): parent-253 = 41, T10-254 = 42, parent-254 = 43, T10-255 = 44,
  parent-255 = 45, T10-256 = 46, parent-256 = 47. **T10-257 = 48.**
  Parent-257 = 49 khi parent đóng đợt 257.

### (r) EDQUOT mới + /tmp wipe lần 3 — sự cố hạ tầng
- **EDQUOT mới ~10:38:46–~10:39:36Z (~50 s)** trong lúc T8 flush cuối O8:
  mọi ghi file mới lỗi `Disk quota exceeded` dù `df` còn 48G; append vẫn được;
  tự hết. T8 dọn 11M chrome-userdata của mình để gỡ. Không mất bằng chứng nào
  do EDQUOT. Đây là lần EDQUOT thứ 3 trong ngày (sau 07:49:20–07:51:44Z ở đợt 256 và 09:52:56Z — crashpad của P1 không ghi được `.dmp` lúc renderer crash attempt 3). EDQUOT KHÔNG gộp vào chuỗi ENOSPC.
- **/tmp bị wipe lần 3** (theo reboot #41, 09:41:08Z): P2 mất 2 log /tmp chưa kịp
  copy (volkey run 8 attempt1 ENOENT + kfvol run 2 attempt1) — chỉ log chạy,
  không mất kết quả JSON; T9 mất 5 daemon đợt 1 (chạy lại 5 daemon mới trên
  #222 09:44:13–17Z).
- Bài học đứng (từ 256, vẫn giá trị): **KHÔNG copy `chrome-userdata` khi copy
  headed-parity của P1 (222M/run).** Cần dọn/tăng quota trước đợt 258, nếu
  không mọi luồng headed đều có nguy cơ crash Chrome + không ghi được paths.

### Nợ cho 258 (tổng hợp từ LIMITS các luồng)
1. P1-258: sửa gốc probe chết ở phase seek/denoise TRƯỚC khi chạy lại A/B (timeout mọi `evalJs`; ghi manifest tăng dần; điều tra Chrome/renderer chết ở seek comb/noisy + deinterlace); KHÔNG chạy run bằng `&` detached (bài học đứng mới); chạy lại A/B time vs frame + MAE stab10 khi probe đã sửa; FPS ≥1,00× đo lại khi máy yên; điều tra dị thường `tracked=1`.
2. P4-258: N2a lần 60; MAE chính thức khi P1 có run B/C (P4-257 chỉ có MAE recon 17,00/19,94 trên 2 attempt chưa chính thức); O8 trên bundle cuối frame-2 (T8-258 hoặc T8-257b — xem (m)); đối chiếu P3 17/17 mục đợt 257 ĐÃ CÓ (P4-257 đếm lại KHỚP P3-257 từng số).
3. P3-258: base N11b trong final258.py GIỮ NGUYÊN n=72 (3 điểm mới a 1,948 /
   b 2,098 / d 2,316 — kiểm median 2,413 / mean 3,083 KHỚP §10.3-257 trước khi
   chạy); kiểm kit bằng `comm` trước khi chạy; kiểm đường dẫn Chrome trước
   smoke (chromium-1255 đã mất — bài học 257); KHÔNG tự sửa luật sampler
   (f)-221; khi đọc "drought 0 khoang", đối chiếu thêm sample-interval max +
   ctxT jump; khi tính lại bộ ba drift, dùng đúng luật dive (thô = over-bar
   trước lọc lag; kept = `nOverBar` trong clusters JSON; KHÔNG dùng "S2 kept"
   của dive log).
4. P2-258: parent quyết estimator v2 có thành phương pháp đứng cho volkey từ
   257 hay không (xem (i)); nếu chấp nhận: verdict volkey chỉ cần v2 (+
   lag-fit cross-check); v1 giữ lại 258–259 để đối chiếu rồi bỏ.
5. T2-258: phán (m) #222 FINAL + ENOSPC #222 + Replay #222 (FULL hay chưa).
6. T56-258: tiếp quản watcher-257b pid 15967 (END 11:35:51Z); xác nhận
   POSTBOOT #222 FINAL + STALE (orphan mới sau reboot #41?); T01-258 GAP §185
   từ §14.2-257 bản parent thật.
7. T8-258: tách scratch harness theo boot (hoặc copy JSON ngay sau mỗi pha) —
   bài học mất chi tiết chromium 85m4 #221; điều tra fail-loud +1 trên #222
   (30/30 vs 29/29).
8. Dọn/tăng disk quota trước đợt 258 + KHÔNG copy chrome-userdata (xem (r)).
9. Nợ đứng: backfill claimed bị revert (T1-255 quyết cơ chế); file oversize
   6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` chưa quyết số phận;
   TTS 39 cấm kiểm lại; ci-security.yml vẫn 403 chờ user; OUTAGE scheduler
   8.406 s đợt 179 nguyên nhân chưa xác định (host-side); DR vẫn TẮT.

## §14.2 — Quyết của parent (đợt 257)

(a) **CHẤP NHẬN CÓ ĐIỀU KIỆN — A/B P1 KHÔNG HOÀN THÀNH (5 attempt run A chết ở seek/denoise, không manifest, không run B/C, không MAE chính thức; H1 VẪN MỞ); chẩn đoán skip XONG (gate time-33 khóa trên wall dt + gap 1–2 + tracked≥3; skip 184/243 lần ở 9 slot stab — bằng chứng trực tiếp đầu tiên cho giả thuyết skip-sau-seek của P1-256 §3.4; tỉ lệ skip tăng theo mật độ paints ~3,5% → ~30% → ~41%; 256 skippedDelta=0 là hành vi đúng); FPS 2 run sạch 1,03×/0,95× (trung bình 0,99× — đích ≥1,00× KHÔNG chứng minh được); GIỮ REVERT về frame-2 (quyết (j)-256 đứng nguyên; bundle cuối CRvYlVlt byte-identical 256, md5 5f134995 — prep kiểm trên đĩa; unit 145/145 PASS; click-test 8/8 PASS); P2 tone lần 12, vid sạch lần 5, volkey A lần 3, W1' 4/4, postfix sạch, đồng hồ KHÔNG ĐẠT (chuỗi 2 → 0 — xem (i)); P3 (A) 2 mẫu đơn, chuỗi GIỮ 0, sampler v2 KHÔNG CHẠY (chuỗi BẬT 1 → 0), drift cải thiện mạnh 71/554/552 (chuỗi 0 → 1), J live 29/29, N11b +3 (n 69 → 72); Yên #122 1 lượt hợp lệ đầu tiên kể từ 255, P3' 75 → 76; harness 4/5 cả 2 boot (measurement failure), 86n2 clean 2 → 3, stall 85m4 sạch đợt 3, 84l10-clean GIỮ 8; O8 GIỮ 7 (xem (m)).**
(b) **Reboot #41 (#221→#222, ~09:41:08Z) — ĐÃ XÁC MINH, không tranh cãi.** #221 sống 7.242 s (07:40:26Z → 09:41:08Z); boot mới #222, boot_id `3cd0cb61-0e3c-49c0-b450-638e5da2077b`. Bằng chứng reboot THẬT (không phải di chuyển phiên như #38): triple requeue @09:41:53Z cho run d617361b (T2 kiểm trực tiếp 09:42:24Z: uptime -s = 09:41:08Z, boot_id MỚI, journal chỉ còn idx 0 = #222) — KHỚP T4/P2/T8/T56B từng số. Journal #221 ĐÃ MẤT. #41 giết: attempt đang chạy của P1/P2/P4/T8/T9 (đã chạy lại trên #222); toàn bộ /tmp (lần 3); 5 daemon T9-257 đợt 1; watcher-257 pid 103311; driver O8 #221. Không luồng nào mất số đo. Các claim "không reboot trong đợt 257" của P3-257 (§0/§14), T7-257, P2-257 (§0/§2 — đã đính chính ở P2 §9) đều viết TRƯỚC 09:41:08Z nên nay LỖI THỜI — ghi nhận, không coi là sai cố ý. Reboot #38 (đợt 256) VẪN LÀ DI CHUYỂN PHIÊN như parent đã quyết — không mở lại tranh chấp.
(c) **Số đếm (parent gg257-* — python KHỚP T10 từng số; neo parent-256 tái hiện CHÍNH XÁC): r257 = 15/34/34/33; 111–257 = 1.615/4.941/4.409/4.192; 204–257 = 678/3.013/2.829/2.785; 1–257 = 2.263/10.811/7.175/7.175.** Thread-only 14 batch / 32 entry; closing +1 batch/+2 entry/+2 đường dẫn/+2 file mới. Per-file: P1 2, P2 2, P3 4, P4 6, T01 2, T1 1, T2 2, T4 2, T5 2, T56 1, T56B 2, T7 2, T8 2, T9 2, closing 2. Đường dẫn không-mới duy nhất: `PHASE9_GAP_ANALYSIS.md`. Không có đường dẫn thiếu live, không có entry loại-trừ. Chờ push 204–257 = 678 batch / 3.013 entry / 2.829 đường dẫn / 2.785 file mới + 1 file oversize 6,4 MB chưa quyết. T10 đóng 11:03:28Z (agg .done mtime; worker ghi 11:02:37Z là SAI — xem (n)).
(d) **(m) #221 = 1 FINAL (parent kiểm muse.db); (m) #222 RAW = 1.** (m) #221: triple eids 14166/14167/14168 @07:41:12.208971Z/.260654Z/.31881Z, run 0ba28ac4, btime #221 1796715626 → legs 46,209/46,261/46,319 ms (T2 kiểm độc lập 3 lần, KHỚP parent từng số); #221 CHẾT 09:41:08Z → FINAL. n (m) 113/131 → 114/132. (m) #222 RAW = 1: triple eids 14190/14191/14192 @09:41:53.283211Z/.388094Z/.450567Z, run d617361b, btime #222 1796722868 → legs 45,283/45,388/45,451 ms (KHỚP agg dòng 660) — T2-258 phán FINAL khi #222 chết. LƯU Ý: event 14194 @09:41:54.030849Z là dispatched của run KHÁC (5e04bb4e) — KHÔNG phải phần của (m) #222, T2-258 đừng nhầm.
(e) **ENOSPC #220 = UNDETERMINED FINAL; ENOSPC #221 = UNDETERMINED FINAL (chấp nhận đề xuất T2).** #220: điểm cuối đo được 43 (@07:10:13Z, T9-256); close-256 KHÔNG ĐO ĐƯỢC (driver chết cùng reboot #40, journal #220 ĐÃ MẤT). Chuỗi 122 → 123; set 67 → 68; consecutive 57 → 58. #221: điểm cuối đo được 47 (@09:22:03Z, T56); close-257 KHÔNG ĐO ĐƯỢC (journal #221 ĐÃ MẤT sau reboot #41). Chuỗi 123 → 124; set 68 → 69; consecutive 58 → 59. EDQUOT (07:49:20–07:51:44Z đợt 256 và mới ~10:38:46Z đợt 257) KHÔNG gộp vào chuỗi ENOSPC (hiện tượng khác — xem (p)).
(f) **Replay #220 = FULL FINAL; Replay #221 = FULL FINAL; pin #220 = KHÔNG GHIM FINAL; pin #221 = KHÔNG GHIM (chấp nhận đề xuất T5/T9/T2/T4).** Replay #220 FULL FINAL — chuỗi FULL 0 → 1. Replay #221 FULL FINAL — chuỗi FULL 1 → 2; caveat: FULL chỉ đạt được nhờ T56-256b REPAIR (sóng 2); replay hệ thống (sóng 1) một mình dừng ở 1.679 dòng với 4 package thiếu (poll1 FAIL @08:37:03Z). Replay #222: chỉ bracket + số (T56B/T8 §10); FULL → T5-258/T2-258 phán. Pin #220 KHÔNG GHIM FINAL (T5/T9 đồng thuận, trường hợp rõ ràng); pin #221 KHÔNG GHIM (T9; T5 observe-only — 42 mẫu interim). Pin #222 chưa phán. E-247 GIỮ 11 (không lần ghìm mới). RAM-min 256 đầy đủ 415.120 main / 397.512 live (T5/T9 khớp) — BẰNG số frozen, KHÔNG thay thế. RAM-min 257 frozen lúc T9 nộp = 429.236 main / 426.740 live (chưa phải số đầy đủ — T5/T9-258 hoàn thiện). B2 #66 = 537 spike; Live #74 KHÔNG ĐẠT (tổng live 7.846); B2 #67 frozen = 311; Live #75 frozen = KHÔNG ĐẠT (tổng live 7.936); birefnet 257 frozen: 0 WOULD-FIRE, FIRE GIỮ 2.
(g) **POSTBOOT #221 = PASS FINAL; POSTBOOT #222 = PASS đề xuất, CHƯA FINAL; Marker 146 → 147; STALE 21 → 22 (chấp nhận đề xuất T56/T56B/T01/T2/T4/T8).** POSTBOOT #221 PASS FINAL: T56-256b verify PASS 08:42:53Z, T5 check-only PASS, watcher REPLAY_DONE 08:42:15Z; #221 đã chết 09:41:08Z → FINAL-eligible. POSTBOOT #222 PASS đề xuất, CHƯA FINAL (T56B verify PASS 09:57:47Z; T8 đồng thuận; #222 còn sống lúc đóng — boot hiện tại, btime 1796722868 parent kiểm 11:09:26Z). Marker 146 → 147 (chỉ +#221; #221 survey 12/12 — prep kiểm T01-257 §2; #220 KHÔNG cộng — chưa từng survey 12/12, journal đã mất, tiền lệ (g)-254/#209). STALE 21 → 22 (+1 orphan t8-round256 07:34:58Z port 5560 do reboot #40; ACQ 1.334/REL 1.312 — prep kiểm T56-257 §2; T4/T8 đồng thuận; lock cũ đã reclaim nhưng không ghi REL nên log-method vẫn 22). Prune 126: 1 ứng viên, 1 xóa, queue 62 → 61, tồn đọng GIỮ 35.
(h) **CA #89 = KHÔNG TÍNH (parent kiểm muse.db); OUTAGE KHÔNG MỚI (parent kiểm muse.db); backfill VẪN NULL lần đọc thứ 6.** CA #89: run d617361b SUCCEEDED, sched 1796718951, claimed 1796728104, finished 1796728154, cf-final = 50 s < 60 (luật CA đứng: cf ≥ 60 mới TÍNH). Chuỗi nhạy 1 → 2; chuỗi SUCCEEDED 12 → 13; họ CA GIỮ 57 = 32S/17T/8F; F-218 41 → 42 (case #42 = d617361b), chuỗi liên tiếp 21 → 22; (c2) GIỮ 11 (cf 50 s ngoài khoảng 5..9 s). T7-257 KHÔNG phán được (run còn chạy lúc nộp — cùng mẫu CA #88 đợt 256); T7-258 KHÔNG phán lại. OUTAGE KHÔNG MỚI: cửa sổ đầy đủ đợt 256 [05:35:51Z, 08:35:51Z): gap max 1.799,922 s tại event 14175 (created 08:15:34.03052Z) < ngưỡng 1.900 s; tổng GIỮ 23; KHỚP T7 từng số (1.799,922016 s). Backfill claimed VẪN REVERT (lần đọc thứ 6 liên tiếp NULL — T1/T7); Phantom GIỮ 21; sub-60 W257 đúng = 26 run / 236 (T7 đính chính số 27/250 của T1-256 — xem (n)). F-219: 29–5 → 30–5 (210e4d88 ở đúng biên max−604800 KHÔNG BỊ PRUNE; mô hình cửa sổ "min = max − 604800" GIỮ, lần 11 liên tiếp — prep kiểm neo 29–5 từ (h)-256). HB 6/6 đúng giờ, FP 3/3, DR 0/3 — cửa sổ KHÔNG HEALTHY; chuỗi healthy-slot 0 → 0; HB lũy kế 1.011 → 1.017, DR 482 → 482.
(i) **Tone 0/56 ĐẠT (chuỗi 11 → 12); VID 0/28 ĐẠT; vid đầu cửa sổ 4/4 SẠCH lần 5 (chuỗi 4 → 5); volkey A 8/8 cả hai estimator lần 3; W1' 4/4 (chuỗi ≤0,0315 dB 9 → 13); tiêu chí cũ W1 3/4 — GIỮ W1' làm chuẩn duy nhất (như 253–256), tiêu chí cũ chỉ ghi nhận, KHÔNG cần F mới; postfix mix 2/2 SẠCH (start_time KHÔNG tái diễn, 0/2; hồ sơ gộp 2/14).** Tone max 0,048546 dB (pass b); volkey A v1 max 0,196 dB / v2 max 0,163 dB; W1' max v1 0,0293 / v2 0,0294 dB. **Đồng hồ: KHÔNG ĐẠT (chuỗi 2 → 0) — parent tính theo q2+q3 (tiền lệ 255/256): q2 4/4, q3 2/4; q3 yên lúc bắt đầu (load1 1,55) nhưng máy không giữ được yên suốt pass; pass a/b yên 4/4 chỉ là bối cảnh, không đổi verdict (tiền lệ pass c ở 256).** Tiền lệ 255/256: parent tính theo q2+q3 (2 pass yên đầu theo chuẩn (ii) tính trên q). Dữ kiện (P2 §3.7): 4 pass yên q (q2, q3, q6, q7); q2 4/4, q3 chỉ 2/4 (sweep 0,85×, vid 0,62×), q6/q7 4/4; pass a/b YÊN theo chuẩn (load1 0,64/0,47 + warmup 359/361) và đều 4/4; q1/q4/q5 không yên nhưng đều 4/4; 35/44 case ≥0,90× (256: 30/44); q3 yên lúc bắt đầu (load1 1,55) nhưng máy không giữ được yên suốt pass. **Volkey v2: CHẤP NHẬN làm phương pháp đứng từ 257 (đề xuất P2 — bằng chứng 24 run, 3 đợt); v1 giữ lại 258–259 để đối chiếu rồi bỏ.** (Parent đã quyết ở (i)-256: v2 là verdict chính từ 256; đây là xác nhận.) Lưu ý: P2 KHÔNG tái tạo được dãy số đồng hồ volkey của 256 từ dữ kiện preview 256 đã lưu — phương pháp tính mới đã ghi rõ, KHÔNG dùng dãy 256 làm baseline so sánh.
(j) **P1 A/B time-33 — KHÔNG HOÀN THÀNH; H1 VẪN MỞ; skip chẩn đoán xong (P1/P4 đồng thuận).** 5 attempt run A đều chết ở phase seek/denoise trước khi ghi manifest; không có run B/C; không có MAE chính thức nào. H1 VẪN MỞ — phán quyết 256 đứng nguyên: hồi quy 255 KHÔNG được chứng minh là do time-stride — nhưng time-stride cũng KHÔNG được minh oan. Chẩn đoán skip XONG (P1 §3; P4 §2.4 recon KHỚP từng số): gate time-33 khóa trên wall dt + gap 1–2 + tracked≥3; skip kích hoạt mạnh trong snapshot (184/243 lần ở 9 slot stab — bằng chứng trực tiếp đầu tiên cho giả thuyết skip-sau-seek của P1-256 §3.4); tỉ lệ skip tăng theo mật độ paints (~3,5% → ~30% → ~41%). 256 skippedDelta=0 là hành vi đúng (paints 7–16/s, dt 60–140 ms > 33 ms). Hệ quả quan sát: dưới paints dày, time-33 bỏ ~30–41% ước lượng thật — ứng viên cơ chế cho MAE time tệ hơn frame ở 256, NHƯNG chưa chứng minh được (P4: stab10 att4 tốt hơn att5 dù skip ít hơn — phù hợp hướng "skip nhiều → MAE tệ hơn"; nhưng stab15/stab21 lại ngược — chưa đủ kết luận nhân quả; cần run B cùng đợt để so). FPS 2 run sạch 1,03×/0,95× (trung bình 0,99×) — đích ≥1,00× KHÔNG chứng minh được (1/2 run đạt); FPS time-33 ≈ off trong biên độ nhiễu. MAE recon duy nhất đợt này (P4, KHÔNG phải MAE chính thức): stab10 17,00 (att4) / 19,94 (att5) — không arm nào ≤ 15. Noise-control 4/4 slot KHỚP 256 từng số → pipeline đo ổn định. Quyết cuối: GIỮ REVERT về frame-2 (quyết (j)-256). N2a lần 59 vẫn HOLD UNMET (55/56 ×3). Nợ 258: sửa gốc probe chết ở phase seek (timeout mọi `evalJs`; ghi manifest tăng dần; điều tra Chrome/renderer chết ở seek comb/noisy + deinterlace); KHÔNG chạy run bằng `&` detached (bài học đứng mới); chạy lại A/B khi probe đã sửa; điều tra dị thường `tracked=1`.
(k) **(A) KHÔNG ĐẠT — RMS=0 2 mẫu đơn lẻ [c 712, d 648], 0 chuỗi ≥3; chuỗi (A) GIỮ 0 (P3 §10.7/§13.1; T2/T4 đồng thuận).** Cơ chế: khoang đói tick 1,56 s / 1,93 s, playhead đóng băng ở ph 290,533 (cùng vùng hold với 256: ph 290,333); tải NHẸ (load1 0,36 ở pass d) nhưng cpuBusy% vọt 85–94% — nghiêng về Chrome main-thread scheduling hơn tải hệ thống; KHÔNG phải chữ ký disconnect 254; fix 255 vẫn tại chỗ. **Sampler v2 KHÔNG CHẠY (early-rate 0/16 ≤ 15%); chuỗi sampler BẬT 1 → 0 (ĐỨT).** Kit 258 giữ `concurrency258.py` + kiểm `comm`. Drift S2 cải thiện mạnh (71/554/552) — chuỗi cải thiện 0 → 1 (P3 §10.9; tính lại độc lập bằng python theo đúng luật dive, KHỚP dive từng pass). J live ph1 29/29, 0 trượt; N11b +3 (n 69 → 72); J15 0/1.398, biên 0,318 s KHÔNG ĐỔI lần 22; re-decode lũy kế 149/195; clamp (i) = 0 đợt thứ 7 liên tiếp; PFR 0/315. P3 đối chiếu lại 17/17 mục §11-256 KHỚP P3-256 từng số; P4-257 đối chiếu xong đợt 257: đếm lại độc lập từ JSON gốc 257 (kit P3-257), KHỚP P3-257 TỪNG SỐ — nợ đối chiếu 17/17 ĐÃ ĐÓNG cả hai phía.
(l) **Yên #122: 1 lượt hợp lệ — P3' 75 → 76 (verified_core n 70 → 71, mean 48,1429 → 48,1549; gap 5).** Lần đầu có lượt hợp lệ kể từ 255 (256: 0 lượt). Chuỗi lượt hợp lệ 0 → 1; chuỗi 0-valid 59 → 0 (ĐỨT). Sổ đề xuất 208/211 → 211/214 distinct, occ 324/343 → 329/348. Labellag (b) chuỗi 8 → 9; lag5 (b) chuỗi 0 → 1. W1-1 CÓ SỰ KIỆN (xem (o)); F-257-T4-2 mới; chuỗi 0-vi-phạm GIỮ 0.
(m) **O8-257 FULL PASS trên #222 + bundle 6d3aec53 (MODE time) — CHUỖI GIỮ 7 (parent phán: lần pass KHÔNG xác thực bundle sẽ giao).** Hai phía: (1) T8: O8 FULL PASS 21/21 ×3 trên bundle run A `6d3aec53` lúc 10:36–10:38Z (webkit att1 21/21 10:36:09–10:37:04Z, webkit att2 21/21 10:37:04–10:37:55Z, chromium 21/21 10:37:55–10:38:45Z; gate poll 1 PASS 10:36:09Z trên cờ POSTBOOT_PASS-3cd0cb61; T56B corroborate POSTBOOT #222 PASS) — chuỗi 7 → 8 đề xuất. (2) P1 (§1, nộp 10:52Z — SAU khi T8 chạy O8): bundle run A KHÔNG phải bundle cuối; bundle cuối là frame-2 `CRvYlVlt` (flip + rebuild 10:44:59Z, byte-identical 256; prep kiểm trên đĩa: chỉ còn CRvYlVlt trong dist/assets, md5 5f134995, index.html trỏ CRvYlVlt); O8 trên bundle cuối frame-2 CHƯA CHẠY đợt này → chuỗi O8 7 → 8 KHÔNG mang sang bundle cuối; giữ 7 chờ chạy lại O8 trên frame-2, hoặc tính lần pass trên bundle time. Tiền lệ: đợt 255 parent CHẤP NHẬN O8 chạy trên bundle run A vì bundle cuối đã chốt và byte-identical với nó; đợt này NGƯỢC LẠI — bundle được đo (time, 6d3aec53) KHÁC bundle cuối (frame-2, 5f134995). Parent phán: lần pass KHÔNG xác thực bundle sẽ giao (bundle đo là time, bundle giao là frame-2 — NGƯỢC tiền lệ 255); GIỮ 7 và chạy lại O8 trên frame-2 (T8-257b hoặc T8-258). Lần pass trên bundle time được ghi nhận làm bằng chứng (nó xác thực bundle time), không nâng chuỗi. O8 #221 (đợt 256) KHÔNG CHẠY (T8-256b; bundle mất ~09:37Z + boot #221 chết 09:41:08Z) — chuỗi GIỮ 7 trong §14.2-256. Harness #221 4/5, #222 4/5 (cả 2 lần fail đều measurement failure). 86n2 clean chuỗi 2 → 3 (N2 PASS thật trên #222). Stall 85m4: đợt sạch thứ 3 liên tiếp. 84l10-clean GIỮ 8 (wk 84l10 #222 là measurement failure, không phải fail sản phẩm; cr 84l10 PASS cả 2 boot). F-251-T8-1 ALL PASS cả 2 boot (fail-loud #222 = 30/30 vs #221 = 29/29 — +1 chưa rõ nguyên nhân, T8 ghi số đúng như chạy).
(n) **DECODE 99 → 101 (2 F: F-257-T4-1, F-257-P1-1 — 1 F mỗi nhóm, tiền lệ 255).** Cửa thật: S1 [08:50:56Z, 08:53:53Z], G1 15 s, D1 [08:54:08Z, 09:19:34Z]; ABORTED [08:48:21Z, 08:49:35Z] (driver bị kill do W1). Quét P3 (đồng thời 09:21:27Z, 377.491 file): ABORTED 7 (P3 5 + T4 2); S1 12 (P3 2 + T4 9 + P1 1); G1 4 (toàn P3); D1 14 (toàn P3). T4 quét độc lập 2 lần KHỚP P3 từng số đếm đầu mục (trừ quy ước biên — 5 file biên). T2 tự quét (mtime-only, strict bounds): ABORTED 4, S1 11, G1 1, D1 13 — chênh lệch giải thích đầy đủ từng file (6 file birth-only + 3 file biên). **Prep kiểm độc lập trên đĩa bằng stat -c %W (birth) + mtime:** P1 `wait-decode257b.sh` birth 08:51:16.69Z trong S1 ✓; T4 analyzer — 8 file trong S1 theo birth chặt (mốc S1 08:50:56Z) + 2 file trong khe hở (c2drawlog birth 08:50:42.86Z, labellag birth 08:50:50.77Z — sau khi W1-1 đóng 08:50:42Z, trước khi S1 mở 08:50:56Z); số "9" của T4 có lẽ tính labellag từ lúc relaunch smoke ~08:50:46Z — quy ước biên khác nhau, số F KHÔNG đổi; repo-1: 0 file đổi trong S1/D1 (prep find theo mtime); dist: 0 đổi. F-257-T4-1: T4 9 file analyzer trong S1 (race wait_markers_clear) + 2 file trong ABORTED; hậu quả 0 với phép đo DECODE của P3 (repo-1 0; driver 5/5 OK). F-257-P1-1: P1 1 file `wait-decode257b.sh` (birth 08:51:16Z) trong S1. G1 = 0 F (tiền lệ 254/255); D1 = 0 F ngoài P3.
(o) **W1-1 [08:47:15Z, 08:50:42Z] (attempt1 yên #122): CÓ SỰ KIỆN — 11 file ngoài T4: P2 4 (render257-run.log, render257-vk-run.log, render257-kfvol-run.log, probe257-run.log — đều born 08:47:27Z, 12 s sau khi W1 mở) + P3 7 (birth: orchestrator257.log 08:48:06, smoke.log 08:48:06, driver-257-nohup.out 08:48:21, early-rate-watcher257-nohup.out 08:48:21, early-rate257.log 08:48:21, driver-257.log 08:48:21, recovery.log 08:49:46). repo-1: 0.** Prep spot-check trên đĩa (stat birth): P2 render257-run.log + probe257-run.log birth 08:47:27.24Z ✓; P3 orchestrator257.log birth 08:48:06.65Z, driver-257.log birth 08:48:21.67Z ✓ — tất cả trong W1-1. Hậu quả với phép đo yên: 0 (attempt1 exit 0, 20/20, lớp B 5/5, median 49,0 HỢP LỆ). Hậu quả với P3: smoke attempt 1 bị chặn exit=3 + driver bị kill (P3 tự ghi §13.2; T4 ghi nhận, không phán). **F-257-T4-2 (mới, W1-1, P2+P3) — F NHẸ (tiền lệ F-256-T4-1). Chuỗi 0-vi-phạm GIỮ 0.**
(p) **Đính chính (parent ghi): (1) T10 "13 luồng + closing" (agg dòng 64, 651; (c)) là SAI — có 14 luồng (13 luồng chính + T56B bổ sung) + closing = 15 batch; số batch 15 là đúng. Worker "13 thread" lặp lại cùng lỗi (15 file .done trên đĩa). (2) T10 close time: worker ghi 11:02:37Z là SAI; agg .done mtime 11:03:28.780879857Z mới đúng. (3) T1-257 ghi W256 sub-60 "27/250" là SAI (đó là số của T1-256); đúng W256 = 26/232 (T7 đính chính; parent (n)(3)-256); W257 đúng = 26/236. (4) Driver pid 12664: T8-256 đã KILL lúc 08:19:39Z sau 15 lần poll gate (LIMITS T8-256 §6); T56-256b chỉ quan sát thấy chết lúc 08:34:43Z. Quyết "GIỮ driver O8 #221 pid 12664" ở §14.2-256 đã MOOT TỪ LÚC VIẾT (parent đóng 08:34:16Z, driver chết 08:19:39Z) — đừng đổ lỗi cho T56-256b. (5) Agg (h) ghi lại F-218 40 → 41 (case #41 = 0ba28ac4) là quyết của đợt 256 (ADOPTED); quyết mới đợt 257 là F-218 41 → 42 (case #42 = d617361b) — xem (h). (6) P3 §0/§14 + T7 §0 + P2 §0/§2 ghi "không reboot trong đợt 257" — viết TRƯỚC reboot #41 (09:41:08Z) nên nay LỖI THỜI (xem (b)); P2 đã đính chính ở §9. (7) T2 §11: T01 §3 "CELL ĐÃ REPLAY XONG" VỘI (đo 08:40:39Z, trước repair 08:41:21Z; libEGL + 4 package vẫn thiếu lúc đó — T5 đính chính). (8) P4 bản nộp đầu ghi "P1 chưa flip MODE — MODE vẫn 'time'" — viết TRƯỚC khi P1 flip 10:44:59Z; P4 đã sửa trong bản cập nhật sau nộp. P4 bản nộp đầu ghi nhầm tổng track attempt 5 là 358 (đúng 348) — đã sửa ở bảng §2.4 + §2.5. (9) Lệch thứ tự nộp cờ (mẫu lặp lại): .done tạo TRƯỚC khi LIMITS chốt nội dung cuối ở P2 (10:02:42Z → 10:05:12Z), T4 (09:47:13Z → 09:50:09Z) — nội dung bổ sung đã ghi rõ và đối chiếu; T10 ghi nhận để parent biết — không coi là vi phạm nộp cờ, nhưng các đợt sau nên tạo .done SAU khi LIMITS chốt. (10) T01/T1/T56 không liệt kê `.done` của mình trong paths file — .done vẫn có trên đĩa (0 B); số entry đếm theo đúng paths file đã liệt kê. (11) T8 wart kit: baseline-meminfo.txt làm `cp` baseline #222 lỗi Permission denied; chi tiết chromium 85m4 #221 ĐÃ MẤT do scratch dir chung 2 boot bị ghi đè (bài học: tách scratch theo boot); fail-loud #222 = 30/30 vs #221 = 29/29 (+1 chưa rõ nguyên nhân). (12) T9 marker-watch cho S1/D1 lệch vài chục giây so với marker chính xác của P3 (cadence 20 s — lấy mốc P3 làm chuẩn; tiền lệ 256). (13) Compaction purge đang chạy (T2 §1/§7): eid 12887 mất khỏi muse.db giữa 09:21Z–09:37Z; exec-log 724 → 668 → 659; mailbox/resume_projection giảm — chỉ ảnh hưởng số đếm, không ảnh hưởng cấu trúc witness/gap (Blind #96: không hole mới). (14) P1 run-A.log (10:25Z) không còn trong kit lúc T10 kiểm 10:51Z (P1 đang viết `build257-final.log`, `tests257.log` — có thể đã đổi tên/di chuyển; T10 không suy diễn). (15) P4 tsc-fromroot lần đầu dùng bare `npx tsc --noEmit` tại repo root (không có tsconfig.json ở root → rc=1); chạy lại đúng mẫu 256 → rc=0. Bài học: tsc-fromroot = `npx tsc --project apps/web/tsconfig.json`. (16) P1 §7: waiter v1 báo GO GIẢ 08:50:20Z (khoảng trống S1→D1 >60 s) — waiter v2 mới cho GO thật 09:20:18Z. (17) T56-257 kiểm lại đã ghi đè 3 file evidence của lần chạy đầu (F-257-T56-10) — đã khôi phục thủ công; bài học: kiểm lại chỉ chạy phần STALE read-only (tách script hoặc cờ --stale-only), không chạy lại toàn bộ script prune. (18) EDQUOT mới ~10:38:46–~10:39:36Z (~50 s) trong lúc T8 flush cuối O8 (lần EDQUOT thứ 3 trong ngày); /tmp bị wipe lần 3 (theo reboot #41, 09:41:08Z): P2 mất 2 log /tmp chưa kịp copy (chỉ log chạy, không mất kết quả JSON); T9 mất 5 daemon đợt 1 (chạy lại 5 daemon mới trên #222 09:44:13–17Z). EDQUOT KHÔNG gộp vào chuỗi ENOSPC. Disk quota 75G/76G — dọn/tăng TRƯỚC đợt 258. (19) GAP §184 HỢP LỆ (T01-257 append 09:21Z trích đúng §14.2-256 bản thật 730ab427; parent kiểm). GAP §177 nhiễm (trích §14.2-249 bản giả) vẫn ghi nhận — không viết lại. (20) Worker handoff ghi "P1 A/B chưa hoàn thành, revert về frame-2 bundle index-CRvYlVlt.js md5 5f134995" — prep kiểm trên đĩa: ĐÚNG (dist/assets chỉ còn CRvYlVlt, md5 5f134995, mtime 10:44Z, index.html trỏ CRvYlVlt; DADCQ5Ks đã biến mất khỏi dist/assets) — P1 rebuild lại sau khi T8-256b kiểm 09:45:36Z thấy nó đã biến mất. (21) T4-257 acquire trong cửa S1 (08:47:15Z→08:50:42Z, cặp sạch) — hoạt động lock, không phải ghi repo-1; ghi nhận, không phán thêm.**
(q) **(q) parent-257 = 49 (parent-256 = 47, T10-257 = 48, +1). Bàn giao đợt 258: T2-258 phán (m) #222 FINAL + ENOSPC #222 + Replay #222; T5-258 phán Replay #222 FULL + (m) #222; T56-258 tiếp quản watcher-257b pid 15967 (END 11:35:51Z), xác nhận POSTBOOT #222 FINAL + STALE (orphan mới sau reboot #41?); T01-258 GAP §185 từ §14.2-257 bản parent thật; P1-258 sửa gốc probe chết ở phase seek (timeout mọi `evalJs`; ghi manifest tăng dần; điều tra Chrome/renderer chết ở seek comb/noisy + deinterlace), KHÔNG chạy run bằng `&` detached, chạy lại A/B time vs frame + MAE stab10 khi probe đã sửa, FPS ≥1,00× đo lại khi máy yên, điều tra dị thường `tracked=1`; P4-258 N2a lần 60, MAE chính thức khi P1 có run B/C, O8 trên bundle cuối frame-2 (T8-258 hoặc T8-257b — xem (m)); P3-258 base N11b trong final258.py GIỮ NGUYÊN n=72 (3 điểm mới a 1,948 / b 2,098 / d 2,316 — kiểm median 2,413 / mean 3,083 KHỚP §10.3-257 trước khi chạy), kiểm kit bằng `comm` trước khi chạy, kiểm đường dẫn Chrome trước smoke (chromium-1255 đã mất — bài học 257), KHÔNG tự sửa luật sampler (f)-221, khi đọc "drought 0 khoang" đối chiếu thêm sample-interval max + ctxT jump, khi tính lại bộ ba drift dùng đúng luật dive (thô = over-bar trước lọc lag; kept = `nOverBar` trong clusters JSON; KHÔNG dùng "S2 kept" của dive log); P2-258: parent ĐÃ CHẤP NHẬN estimator v2 làm phương pháp đứng cho volkey từ 257 (xem (i)); verdict volkey chỉ cần v2 (+ lag-fit cross-check); v1 giữ lại 258–259 để đối chiếu rồi bỏ; T8-258 tách scratch harness theo boot (hoặc copy JSON ngay sau mỗi pha), điều tra fail-loud +1 trên #222 (30/30 vs 29/29); dọn/tăng disk quota TRƯỚC đợt 258 + KHÔNG copy chrome-userdata; nợ đứng: backfill claimed bị revert (T1-255 quyết cơ chế); file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` chưa quyết số phận; TTS 39 cấm kiểm lại; ci-security.yml vẫn 403 chờ user; OUTAGE scheduler 8.406 s đợt 179 nguyên nhân chưa xác định (host-side); DR vẫn TẮT.**
