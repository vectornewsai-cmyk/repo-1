# PHASE 9 — ROUND 247 LIMITS (aggregate)

- Đợt 247 — đợt thứ 55 thực chạy theo hướng mới (user 25/11: ưu tiên 6 mảng, Editing Core trước).
- Mở đợt: 02:35:51Z 07/12/2026 (09:35:51 +07). Hạn cứng: 05:35:51Z (12:35:51 +07).
- Run mở đợt 247: `fa6949e4-753a-4761-b170-ba59e88d5adb` (lượt cron 09:35 +07).
- Closer: T10-247. Aggregate này tổng hợp từ 12 LIMITS (§0–§14.1); §14.2 CHỈ CÓ TIÊU ĐỀ, TRỐNG HOÀN TOÀN — parent viết trực tiếp ở main chat.
- **Reboot giữa đợt: #205 → #206 lúc 03:31:10Z (lần 25 liên tiếp, giữa đợt).** #205 sống 13.549 s. Boot lúc T10 đóng sổ: **#206** (btime 1796614270, boot_id `1f81f691-e3f3-48cb-97a1-e729009265dd`, `uptime -s` 2026-12-07 03:31:10). Không có reboot mới trong lúc T10 viết aggregate.
- **CA #79 = run fa6949e4 (run mở đợt 247) CHƯA PHÁN** — run vẫn RUNNING lúc T10 đóng sổ (muse.db: status `running`, started 03:32:03Z sau requeue vì reboot); T7-248 phán khi run kết thúc.
- **T8 nộp muộn ~4 phút so với mốc sớm 04:35Z** (nộp ~04:39Z, trước hạn cứng 05:35:51Z — reboot + cửa DECODE dài + cửa W1 chặn ghi).
- **T4 tự viết mục log của mình** (parent chỉ xác minh trên đĩa).
- Aggregate-246 KHÔNG ĐỔI lúc đóng sổ: 115.686 B / `6da42b56`. GAP KHÔNG ĐỔI sau §174: 1.873.975 B / `4c052e57` (3.206 dòng).

## §0.1 — Cờ đã đủ 12/12 + T10 = 13th

| Luồng | LIMITS (size / md5) | Dòng | Paths entry | Nộp |
|---|---|---|---|---|
| P1 | 24.704 B / `ff09531676d0f5890661099354e09f34` | 393 | 7 | ~03:57Z |
| P2 | 53.633 B / `bcbd42e25d00da5d871ac2b6de54aa1e` | 349 | 2 | ~04:08Z |
| P3 | 42.269 B / `516233b401fd6033c8a9f48b68969fbc` | 662 | 4 | ~03:45Z |
| P4 | 40.917 B / `34b1d556478a17893515a36d705aebec` | 636 | 6 | 03:37:34Z |
| T01 | 24.620 B / `da92d514aa0b076b9155c9b94eed65c8` | 158 | 3 | ~02:44Z |
| T2 | 27.023 B / `cf2c8ead95798b291bd92a0e68b43d29` | 454 | 2 | ~04:10Z |
| T4 | 43.986 B / `6f6b46aaec9d6f43299a211f525524f8` | 195 | 2 | ~04:25Z |
| T5 | 26.866 B / `988e6addf6eeba55db7ccf65a0a9a79e` (v2) | 166 | 2 | ~03:36Z |
| T56 | 23.601 B / `fa2dca0394dd008bd3ff036c3932a998` | 66 | 2 | ~04:33Z |
| T7 | 24.570 B / `23104b17a9b8094690c262491472ead5` | 322 | 2 | ~03:28Z |
| T8 | 27.027 B / `2cf61ed9983aef97c5614e3b584aa95c` | 416 | 25 (2 docs + 23 script ngoài repo-1, lệ r228) | ~04:39Z (muộn ~4 phút) |
| T9 | 32.816 B / `8128dad953d3548caafb3ee9cfff7080` | 494 | 2 | ~04:14Z (freeze 04:10:39Z) |

T10 đã kiểm lại md5/size cả 12 LIMITS trước khi dùng — KHỚP TỪNG SỐ với brief. Cả 12 `.done` đều 0 B. Paths files: P1 272 B / 7 entry, P2 73 B / 2, P3 158 B / 4, P4 196 B / 6, T01 98 B / 3, T2 73 B / 2, T4 73 B / 2, T5 73 B / 2, T56 75 B / 2, T7 73 B / 2, T8 1.168 B / 25, T9 73 B / 2 — tổng 59 entry trước closing.

## §0.2 — Tóm tắt verdict (ĐỀ XUẤT của các luồng — parent quyết ở §14.2)

- **Editing Core (P1):** smoothing theo cửa sổ thời gian CHƯA ĐỦ (MAE stab21 20,22 > mục tiêu ≤15,00); fix-zoom mới cải thiện bal 17,38 → 12,70 và stab15 21,13 → 20,49 — vẫn chưa đạt mục tiêu. MAE tĩnh giữ 2,29. Denoise/deinterlace khớp chính xác 244/245/246. FPS preview stab10 0,77× — KHÔNG ≥1,00× (246 báo 1,00×, không tái hiện được). Estimator nhanh hơn 3,79×.
- **Tone/volkey/đồng hồ (P2):** TONE 0/56 ĐẠT (max 0,047270 dB; chuỗi 0/56 1 → 2 — đợt sạch thứ 2 liên tiếp); VID 0/28 ĐẠT (max 0,079108 dB); volkey A 1/2 (run 2 vượt 0,006 dB — F-247-P2-2 đề xuất; run 3 cross-check ĐẠT); volkey B ĐẠT cả 2 run; F-243-P2-1 VẪN ĐÓNG (đợt thứ 4 liên tiếp không tái diễn). Đồng hồ: WATCH — 1/2 quiet pass 4/4; đề xuất GIỮ warmup ≥300 (không hạ xuống ≥290). (A): cơ chế ĐẠT lần 10; đồng hồ WATCH → (A) chưa đủ cả hai tiêu chí; (A) giữ nguyên lệ đứng.
- **Guard (A) + J/N11b (P3):** guard (A) 0 clamp (i) ở mép dưới — clamp duy nhất của 246 KHÔNG tái diễn; J live 38/38; J15 0/1078, biên 0,318 s KHÔNG ĐỔI (lần 12 liên tiếp); N11b 0 điểm mới (giữ n=60, median 2,559 s, ĐẠT 53/60); RMS=0 (A) 0 mẫu ở cả 5 pass driver — chuỗi driver 0 → 1 HỒI PHỤC; PFR 0/255; re-decode 2/5 nhanh hơn (lũy kế 111/145); drift S2 TỐT HƠN (99 cụm / 674 thô / 663 lọc).
- **Harness (P4):** N2a 55/56 ×3 (chỉ N2a trượt) — N2a GIỮ CHƯA ĐẠT (lần 49); F-240-P4-1 fail-stop VẪN GIỮ; P3↔P4 cross-check 17/17 MATCH; sampler v2 minh oan độc lập — nợ (15.4)-246 ĐÓNG.
- **Boot/GAP (T01):** boot #205 survey 12/12 nguồn MATCH; GAP §174 đã append 02:43Z; đề xuất marker 135 → 136 (chỉ +#205).
- **(m)/ENOSPC (T2):** (m) FINAL #203 = 1 và (m) FINAL #205 = 1 (đề xuất; #205 64,553/64,753/64,855 ms — CHẬM NHẤT TỪ TRƯỚC ĐẾN NAY); ENOSPC #204 và #205 = UNDETERMINED (đề xuất); (m) #206 thô → T2-248.
- **Yên (T4):** yên #112: 1/2 lượt hợp lệ — ĐẠT; P3' 69 → 70; chuỗi 0-hợp-lệ 2 → 0 (RESET — lượt hợp lệ đầu tiên kể từ đợt 244); F-247-T4-20 monitor fix ĐÃ XONG + ĐÃ XÁC MINH hiệu quả.
- **Replay/pin (T5/T9 — khớp từng số):** replay #205 = FULL 172/172 EXACT (đề xuất); pin-final #205 = KHÔNG GHIM (đề xuất FINAL, biên RỘNG); E-247: KHÔNG có lần ghìm mới, VẪN MỞ.
- **Watcher/infra (T56):** POSTBOOT #205 = PASS (đã FINAL ở (g)-246, chỉ tái xác nhận); POSTBOOT #206 = PASS (đề xuất); STALE 19 → 20; DR VẪN TẮT.
- **CA/OUTAGE (T7):** CA #78 = run d93170b1 SUCCEEDED cf 7 s → KHÔNG TÍNH (nhạy) — parent ĐÃ phán ở §14.2-246; CA #79 CHƯA PHÁN (run đang chạy); OUTAGE: KHÔNG MỚI trong cửa sổ đầy đủ đợt 246 — tổng GIỮ 21; F-218 31 → 32; (c2) 8 → 9; F-219: lệ "<" THẮNG, mô hình cửa sổ "min = max − 604800" KHÔI PHỤC.
- **Harness/O8 (T8):** harness 6/6 trên #206; O8 FULL PASS trên #206 (chuỗi đề xuất 1 → 2); kẹt 86n2 P1-phaseA KHÔNG tái diễn — chuỗi sạch 0 → 1 (HỒI PHỤC); tự báo F-247-T8-1 (8 file trong DECODE S1) và F-247-T8-2 (2 file trong W1a).
- **Pin/RAM/B2 (T9):** pin-final #205 = KHÔNG GHIM (đề xuất FINAL); pin #206 CHƯA PHÁN (boot còn sống lúc freeze); RAM-min toàn cửa sổ đợt 247: 462,296 kB (main) / 496,848 kB (live) — KHÔNG phải kỷ lục; B2 #57 (đông) = 416 spike; live-check #65 (đông) = KHÔNG ĐẠT; ENOSPC close-247 05:30Z CHƯA CHẠY (thuộc T9-248).
- **Số đếm đợt 247 (T10, đếm độc lập): 13 batch / 61 entry / 38 đường dẫn / 34 file mới** (xem §14.1). (q) T10-247 = 28.

## §1 — P1 (stabilize parity phase 3)

**Kết quả chính.** Smoothing theo cửa sổ thời gian MỘT MÌNH KHÔNG ĐỦ: MAE run 1 — stab10 23,50 (W=0,33 s) → stab15 21,13 (0,50 s) → stab21 20,22 (0,70 s); mục tiêu ≤15,00 KHÔNG đạt ở run nào. **Đính chính tiền đề 245/246:** vidstab smoothing=10 → cửa sổ 21 frame ≈ 0,70 s @30fps, CENTERED, optalgo=gauss — tiền đề "vidstab smooths ~0,33 s" là SAI. **Fix-zoom (phát hiện trong đợt, §5):** vidstab optzoom=1 áp zoom hiệu dụng ~1,04; preview zoom = max(zoom từng frame, zoom từ max |correction| tới nay) — xấp xỉ zoom tối ưu toàn clip của vidstab. Kết quả: bal 17,38 → 12,70; stab15 21,13 → 20,49; stab10 KHÔNG có số run-2 hợp lệ (tracked=1, chỉ seed). MAE tĩnh giữ 2,29 (run 1 2,2931; run 2 2,2951). Denoise/deinterlace re-check KHỚP CHÍNH XÁC 244/245/246 ở cả 2 run: 5,2311 / 2,4000 / 5,9243 / 4,7582.

**Hiệu năng.** FPS preview stab10 0,77× ở cả 2 run — KHÔNG ≥1,00× (246 báo 1,00×, không tái hiện được). Estimator: tối ưu 217,9 ms vs full-search 826,3 ms = nhanh hơn 3,79× (246: 2,94×, cùng code, tải máy khác). Unit 14/14 (11 cũ + 3 fix-zoom); regression 245: 15/15; 246: 10/10; tsc 0 lỗi; vite build PASS; click-test 8/8.

**Nhiễu harness (đo được trong đợt).** Tracked tại snapshot dao động 1–52 giữa các run; snapshot tracked ≤1 là KHÔNG HỢP LỆ; so sánh MAE ±5 là nhiễu. Diag: render-vs-source best-shift floor ~17 MAE; sau khi khớp zoom+shift, residual floor ~6,7 MAE (double resample blur + ~1–4 chưa giải thích được).

**Gate.** 0 ghi trong DECODE (02:48:26–~03:30Z, ~42 phút) và 0 ghi trong W1 (04:00:51–~04:11Z, ~10 phút); cả hai lần chặn đều đúng qua `&&`.

**Batch 7 file:** `apps/web/src/lib/stabilizePreview.ts`, `apps/web/src/lib/stabilizePreview247P1.test.ts`, `apps/web/src/preview.tsx`, `apps/web/src/lib/enhancePreview.ts`, `apps/web/src/test/clicktest-enhance-preview247-pipe.mjs`, LIMITS + `.done`.

**Nợ / đề xuất cho parent.** Harness snapshot validity (P1-248 ưu tiên cao); floor ~6,7 MAE; causal vs centered phase lag; FPS 0,77×; quyết định: ánh xạ smoothing→W (0,33 s trong brief vs 0,70 s span thực) và fix-zoom có giữ làm mặc định không — parent quyết.

## §2 — P2 (tone / volkey / đồng hồ media, ngưỡng 0,055 dB + chuẩn đồng hồ (ii))

**Tone.** TONE 0/56 ĐẠT, max 0,047270 dB (pass b wav −0,5 R); chuỗi 0/56 1 → 2 — đợt sạch thứ 2 liên tiếp; đồng thời 0/56 cả dưới ngưỡng cũ 0,049 dB (lần đầu kể từ 243). Render 6-spec byte-identical 242–246. **VID 0/28 ĐẠT**, max 0,079108 dB (pass b −0,5 R) — cao nhất kể từ 244 (0,060187) nhưng dưới giới hạn 0,12 dB.

**Volkey.** A: 1/2 — run 1 0,208 dB ĐẠT; run 2 0,306 dB VƯỢT ≤0,30 đúng 0,006 dB (**F-247-P2-2 đề xuất**); run 3 cross-check 0,198 dB ĐẠT (cùng bundle mới — vượt là nhiễu đo, không phải hồi quy bundle). B (kfvol237): ĐẠT cả 2 run (0,0305 / 0,0406 dB ≤0,049). **F-243-P2-1 VẪN ĐÓNG** (đợt thứ 4 liên tiếp không tái diễn).

**Parity postfix.** 0,0126 dB ĐẠT; mix flat↔nested 0,0000 dB byte-identical; ducking ΔM1 −1,2185/−1,2381 dB byte-identical postfix-241..246; flat240 start_time giữ 0,978.

**Đồng hồ.** WATCH — 1/2 quiet pass 4/4 (q1 sạch 4/4: 1,00/0,98/1,00/0,99×; q3 2/4: 0,86/0,86/1,00/1,00×). Lần đầu có 2 quiet pass dưới chuẩn (ii) để phán (246 chỉ có 1 → KHÔNG PHÁN). Đề xuất **GIỮ warmup ≥300** (không hạ xuống ≥290 — bằng chứng: 247-a 317 frame → 0/4 bác bỏ 246-b 294 frame → 3/4).

**(A).** Cơ chế ĐẠT (P3 không DECODE trong slot 02:35:51–02:45:51Z; marker đầu tiên 02:48:26,670Z, 2m35s sau slot); đồng hồ WATCH → (A) KHÔNG đủ cả hai tiêu chí; (A) giữ nguyên lệ đứng.

**F-247-P2-1 tự báo:** 1 run pan-q1 attempt 1 rơi vào DECODE (marker lên 12,6 s sau khi run bắt đầu; run hạ xuống cross-check; phán q1 là attempt 2 sạch 03:28:28–03:29:15Z). Lỗ hổng thiết kế watcher-chỉ-log-không-kill tồn tại từ F-245-P2-2/F-246-P2-1.

**F-242-P2-3 GIỮ:** unit test 22 nhóm assert ĐẠT trong stdout nhưng vitest exit 1 ("No test suite found") — KHÔNG viết "22/22 vitest ĐẠT".

**Vid outlier cửa sổ đầu:** pass d −0,555 dB (lớn nhất từ trước đến nay) — chuỗi "4/4 sạch cửa sổ đầu (vid)" ĐỨT LẠI (sạch 243 → đứt 244 → vẫn đứt 245 → sạch 246 → đứt 247).

**Reboot.** #205→#206 03:31:10Z giết volkey run 1 attempt 1 giữa run (không ghi file; chạy lại sạch 03:33:00Z). Không có cửa DECODE nào bắc qua reboot.

**Khác.** W1: 0 cửa. DECODE: 2 cửa (P3: #1 02:48:26–~02:51:45Z; #2 02:51:56–~03:28:05Z; gap ~5 s). tsc exit 0; vite build ĐẠT (03:46:27–03:46:53Z, byte-identical Cu9SxG-G `80d1006f`). P2 không đổi code repo. Batch 2 entry (LIMITS + `.done`).

## §3 — P3 (guard (A) trên driver thật + J live / J15 / N11b / playFalse / RMS=0 / PFR / re-decode / sampler v2 + flush / drift)

**Guard (A).** 0 clamp (i) ở mép dưới — clamp duy nhất của 246 KHÔNG tái diễn; 283 replay tại ph ≤270,6 đều sạch, playFalse 0; mock A/B/C 3/3 ĐẠT + AB-NOFIX ĐẠT.

**J.** J live ph1: 38/38 + smoke 2/2 (246: 36). Suite 142/142 ĐẠT, tsc 0 lỗi. **J15: 0/1078, biên 0,318 s KHÔNG ĐỔI (lần thứ 12 liên tiếp).** J15>15s: 469, thực-sự-phân-biệt 5 (KHÔNG ĐỔI); J12>12s: 580, thực-sự-phân-biệt 20 (**+2 mới, cả hai đều pass a: #5 12,099 s, #6 12,023 s — lần đầu có mới kể từ 243**).

**N11b.** 0 điểm mới — GIỮ n=60, median 2,559 s, ĐẠT 53/60 (cả 4 lần pass đều loadPreClick load1 > 1,2 — đợt đầu tiên 0 điểm mới).

**RMS=0 (A).** 0 mẫu ở cả 5 pass driver; smoke 1 mẫu idx 716 (ph 289,6, không phải mép) — chuỗi 6-pass GIỮ 0; **chuỗi 5-pass-driver 0 → 1 HỒI PHỤC** (lần đầu driver sạch kể từ 245).

**PFR 0/255** (0 bản ghi pfr ở cả 6 pass). **Re-decode [270,300]: 2/5 nhanh hơn, lũy kế 109/140 → 111/145.** **Drift S2 TỐT HƠN:** 99 cụm / 674 over-bar (thô) / 663 (lọc) — so với 246 (129/863/852). **Flush ≥6 s:** ph1 25/43, tất cả các phase 32/62 (≈246: 26/41, 37/64). Sampler v2 BẬT lần thứ 3 liên tiếp (early-rate 50,0% > 15%). playClamped Δ tổng 31 (ph1 14, ph2 17), cả 31 đều ở mép TRÊN 300,2–300,5 (nhánh (iii)); 0 ở mép dưới. HoldMax (countersEnd): long 3,140, a 3,010, b 2,667, c 2,972, d 5,050, smoke 4,438.

**(A).** Cơ chế ĐẠT lần thứ 10; đồng hồ chờ P2-247. (A) GIỮ nguyên lệ đứng.

**Gate.** P3 tự báo 0 vi phạm DECODE, 0 vi phạm W1. Quét: 1 file ngoài round247-p3 trong S1 (P2); D1 0; repo-1 0 file trong các cửa.

**Reboot.** Giết lần chạy phân tích đầu tiên (03:29:15Z) giữa final247.py; chạy lại đầy đủ 03:32:50–03:36:17Z trên #206 (13 bước, exit 0).

**Lưu ý.** P1-247 sửa `stabilizePreview.ts` lúc 02:44:54Z TRONG cửa build của P3; P3 không xác định được từ bundle một mình liệu sửa đó có trong C5Xb7cL3.js không — mọi đo của P3 đều trên cùng một bundle nên kết luận guard không bị ảnh hưởng.

**Batch 4 entry:** LIMITS + `.done` + `benchmarks/reverse247/audio-probe-247.mjs` + `apps/web/src/test/reverseAudio247P3.test.ts`.

## §4 — P4 (harness N2a lần 49 + cross-check độc lập P3)

**Harness.** N2a lần 49: **55/56 ×3** (chỉ N2a trượt, worstErr +0,398 st, bit-identical cả 3 run) — N2a GIỮ CHƯA ĐẠT (lần 49). **F-240-P4-1 fail-stop VẪN GIỮ** (fake marker test: 3× BLOCKED → FAIL-STOP rc=3).

**P3↔P4 cross-check: 17/17 MATCH** (analyze byte-identical; clamp-scan byte-identical md5 `b73765a8…`; J/N11b/guard/flush/re-decode/demux/RMS=0/PFR/drift/sampler/holdMax/quét DECODE/reboot).

**Hai phát hiện mới (chỉ prose/label, không lệch số).** (1) P3 §3 "thiếu 12,484 s / 17,497 s" thực ra là decode-after — thiếu thực là 0,484 s / 5,287 s. (2) Script drift-stats của P4 gán nhãn sai — "THO 663" là số ĐÃ LỌC, thô là 674 (cùng lỗi nhãn đã có ở 246).

**Sampler v2.** BẬT lần thứ 3 liên tiếp; minh oan độc lập (Pearson flush~samplerON r=+0,005, n=62) — **nợ (15.4)-246 ĐÓNG**.

**Khác.** N11b 0 điểm mới (giữ 60/2,559/53/60). Re-decode 2/5. Demux >900ms 4 mới (pool 59 → 63). Drift 99/674/663. J15 0/1078. RMS=0 driver 0, smoke idx 716. PFR 0/255.

**Batch.** XONG 03:37:34Z, BATCH-RC=0, toàn bộ attempt 1 (trên #206): tsc rc=0 ×2, vite rc=0 → bundle `index-Cu9SxG-G.js` 1.795.844 B md5 `80d1006f`; parity-test 40 ĐẠT; wide KET HOP 20/20 | band 20/20 | WIDE 20/20. Bundle đã xác minh byte-identical 3× (rebuild ~03:35Z của luồng khác + batch P4 03:37:12Z + rebuild P2 03:46:27Z). Run 3: attempt 1 ABORT đúng tại marker DECODE 02:48:26Z; attempt 2 bị reboot giết ~03:31Z (log dở, không dùng); attempt 3 (03:34:29Z) là run được phán (55/56).

**Gate.** P4 tự báo 0 W1, 0 DECODE. Quét DECODE khớp P3 từng file (S1 1 file P2, D1 0, G1 0, repo-1 0).

**Batch 6 entry:** `parity247-run.mjs`, `parity247-run-test.mjs`, `playfalse247-run.mjs`, `playfalse-trigger247.test.ts`, LIMITS + `.done`.

## §5 — T01 (survey boot #205 + GAP §174)

**Survey boot #205: 12/12 nguồn MATCH** (btime 1796600721 = 23:45:21Z, boot_id `27c587da-14c8-4d8a-8c44-e6455b2fd292`). Sống 10.230 s lúc mở đợt; 10.494 s lúc đo. Cell #205 KHỎE lúc đo (lib 6/6, GST 1.624/269 .so, dpkg.log 1.519 dòng, cache 175 .deb — mẫu cache-sống thứ 3 sau #199/#204; replay xong 23:54:15Z, ~2h42m trước khi đợt 247 mở). Chuỗi reboot GIỮ lần 24 (tại thời điểm nộp; reboot #204→#205 23:45:21Z).

**Khẳng định "không có reboot mới trong đợt 247" nay ĐÃ LỖI THỜI** (reboot 03:31:10Z xảy ra sau khi T01 nộp ~02:44Z — cùng mẫu như 246, không phải lỗi phương pháp).

**4 daemon pid của T9-246 (10421–10424) đã CHẾT** lúc kiểm 02:41Z — T9-247 không cần giết chúng. (T9-247 báo giết 3 pid sampler/live/b2watch lúc 02:41:03Z, driver 10424 đã chết trước — thứ tự trong vài giây, xem §12.)

**Marker đề xuất 135 → 136** (chỉ +#205; #202/#203 vẫn thiếu dữ kiện; #189/#190 giữ là khoảng trống đã biết).

**GAP §174 ĐÃ APPEND 02:43Z** (+16.389 B / +19 dòng → 1.873.975 B / `4c052e57`, 3.206 dòng) từ §14.2-246 bản parent thật. #202/#203 vẫn thiếu dữ kiện cho survey 12/12.

**Gate:** 0 vi phạm. **Batch 3 entry:** GAP + LIMITS + `.done`.

## §6 — T2 ((m) / ENOSPC / bằng chứng)

**(m) FINAL #203 = 1 (đề xuất):** 46.051/46.100/46.140 ms; run 661f01ed SUCCEEDED, không có caveat TIMEOUT; n (m) 102/119 → 103/120. T7 khớp từng số thô độc lập.

**(m) FINAL #205 = 1 (đề xuất):** 64.553/64.753/64.855 ms, btime nguyên /proc/stat 1796600721; run d93170b1 SUCCEEDED; **CHẬM NHẤT TỪ TRƯỚC ĐẾN NAY**, vượt kỷ lục #202 61.650 ms đúng 2.903 ms ở leg 1; n (m) 103/120 → 104/121.

**ENOSPC #204 = UNDETERMINED (đề xuất):** fail-closed; đuôi mù 230 s, journal #204 mất; chuỗi 106 → 107, tập 51 → 52, liên tiếp 41 → 42.

**ENOSPC #205 = UNDETERMINED (đề xuất):** fail-closed; đuôi mù 2.986 s, journal #205 mất sau reboot #206; chuỗi 107 → 108, tập 52 → 53, liên tiếp 42 → 43. #205 là boot đầu tiên chết GIỮA ĐỢT mà T2 phán ENOSPC FINAL trong cùng đợt.

**(m) #56 attempt 86: +0** (lần thứ 25 liên tiếp, đợt 62–86); TOTAL GIỮ 222, VẪN CÓ ĐIỀU KIỆN.

**Blind #86: ĐÚNG.** File-gap R/S/T/U KHÔNG ĐỔI vs 246 (R max 1,344 s OPEN / S max 3,235 s OPEN / T max 627 s CLOSED / U max 43,248 s OPEN); UNION-A R12/S647/T356/U53.909 (+903 U); UNION-B R13/S648/U53.998 (+904 U, gồm head SYS1F81 mới của #206). Session sống 424 exec-log; witness #64–#170 đều 0 (107 witness).

**EPERM #162: wave TẮT** (lần thứ 26 liên tiếp); probe ok=2 fail=0 trên #205. **ĐÍNH CHÍNH:** sweep #161 của T2-246 W1 SAI 2.400 s (gõ tay epoch 1796601571 = 23:59:31Z, không phải ts probe#161 00:39:31Z = 1796603971) — khoảng 40 phút [23:59:31Z, 00:39:31Z] CHƯA BAO GIỜ được quét; T2-247 quét bù: 83 file, 0 hit — kết luận wave-TẮT không đổi, lỗ đếm đã vá. Bài học đứng: KHÔNG BAO GIỜ gõ tay epoch.

**Bằng chứng #109 = 0/6** (danh sách 41: 0/41 có mặt; danh sách 349: 0/349 có mặt; MỚI mất kể từ 246: 0 cả hai danh sách; #100 survivor proc_34889a901a7e VẪN MẤT).

**Hố #42:** 0 hố thực mới (H-U26 NEW=74 — cùng artifact tmp-q6r3-debroot như 243/244/245/246).

**(m) #206 thô → T2-248:** 53.663/53.737/53.775 ms (eid 13858/59/60, run fa6949e4; btime nguyên 1796614270; run đang chạy → CHƯA đủ điều kiện FINAL).

**Reboot.** #205→#206 03:31:10Z giữa đợt (lần 25 liên tiếp) + runtime restart giết gen run 2 của T2; gen run 1 ABORT theo lệ vì cửa DECODE (exit 2, 0 byte).

**Gate.** T2 tự báo 0 vi phạm. Vi phạm DECODE đã biết lúc nộp: 1 (F-247-P2-1); P1/T4/T56/T8/T9 chưa nộp lúc ~04:10Z.

**File oversize 6,4 MB vẫn chưa quyết** (6.370.678 B, mtime 12/11). **Batch 2 entry:** LIMITS + `.done`.

## §7 — T4 (yên #112 + sổ đề xuất + fix monitor F-246-T4-20)

**Yên #112: 1/2 lượt hợp lệ — ĐẠT.** Poller 98 poll thật (2 instance), 2 cửa; cả hai attempt đều exit 0 (probe 20/20): attempt1 VI PHẠM class B (B5 — RAM min 390 MB, 1 mẫu <500 MB) → không hợp lệ; attempt2 class B ĐẠT 5/5 + tickCost median 45,0 ms ≤ 60 → LƯỢT HỢP LỆ (04:08:45Z, poller exit 0). **P3' 69 → 70; median n 64 → 65, mean 48,125 → 48,0769; gap GIỮ 5; chuỗi 0-hợp-lệ 2 → 0 (RESET — lượt hợp lệ đầu tiên kể từ đợt 244).**

**Sổ đề xuất:** 197/200 → 199/202 distinct, occ 296/315 → 302/321 (đề xuất; 2 seq DAT mới 311, 387 từ attempt2 hợp lệ).

**Labellag (b) + lag5:** attempt2 hợp lệ có (b) ≥5f = 0 và lag5 = 0 occurrence / 0 event → cả hai chuỗi 2 → 3.

**F-247-T4-20: fix monitor cho F-246-T4-20 ĐÃ XONG + ĐÃ XÁC MINH hiệu quả** (test A/B trong /tmp + trong production: 0 instance giả sau verdict; poller thoát với verdict LUOT HOP LE 04:08:45Z, monitor KHÔNG khởi động lại nó).

**DECODE.** 2 cửa marker (S1/D1); quét độc lập: 1 file ngoài round247-p3 trong S1 (P2, khớp P3 §13.1) + **8 bằng chứng birth-time MỚI** (8 log `planb-b2-*.log` của T8 SINH 02:49:21–22Z trong S1, mtime 03:39:31–32Z — P3 chỉ quét mtime nên bỏ sót) + D1 0 file ngoài; G1: 1 file (của chính P3, chủ cửa); repo-1: 0 file. T4 tự báo 0 ghi file trong các cửa. T4 chỉ ghi nhận, không gán số vi phạm.

**W1.** 2 cửa (attempt1/2, 04:00:51–04:08:20Z); T8 ghi trong W1a (`round247-t8/extract-247t8.py` mtime 04:01:37,823Z); W1b sạch. T4 chỉ ghi nhận.

**Reboot.** #205→#206 03:31:10Z giữa đợt (lần 25); #205 sống 13.549 s; poller instance 1 bị giết sau poll #60, khởi động lại 03:33:33Z với POLL_RESUME=60 (instance 2); caveat 4 s (poll #60 log 03:31:14Z trên boot cũ vs btime mới 03:31:10Z — cùng mẫu caveat 5 s của F-246-T4-6).

**Gate0.** Cờ T5 KHÔNG BAO GIỜ áp dụng; check-only của chính T4 là nguồn gate0 duy nhất — ĐẠT 5/11. T4 KHÔNG tự chạy --repair.

**POSTBOOT.** #205 = ĐẠT (FINAL — parent (g)-246); #206 CHƯA PHÁN (T56-247 chưa nộp lúc T4 đóng; T4 corroborate: check-only FAIL ×6 rồi ĐẠT ×4 sau replay ~03:49Z).

**Replay #206** chạy 03:33:33Z–~03:49Z, dpkg 2 → 1.519, md5 `69231c03`; replay #205 đã xong từ 246.

**tree-md5.txt CẬP NHẬT 7b2fc204 → ff16bbce giữa đợt** (03:34:57Z, sau 60+ poll ổn định); tree ĐẠT từ poll #63. File nằm NGOÀI repo-1 → loại khỏi paths/new theo lệ r228 (mục loại trừ thứ 6 — KHÔNG nằm trong paths file đợt này; paths file T4-247 chỉ có 2 entry).

**GAP đổi trong lúc T4 đo** — đã xác minh hợp lệ (T01-247 append §174 02:43:15Z theo §14.2-246 bản parent thật).

**Khác.** Không lỗi setup ngày (F-245-T4-14 đã sửa, không tái diễn). 5 script T4-227 md5 nguyên vẹn; bulk sed 246→247 không hỏng gì đợt này.

**Batch 2 entry:** LIMITS + `.done`. Nộp ~04:25Z (cờ thứ 9).

## §8 — T5 (replay / pin)

**Replay #205 = FULL 172/172 EXACT — ĐỀ XUẤT** (install set == set #167, thứ tự == #199; cửa install 23:47:31–23:54:09Z, 398 s; quan sát trực tiếp lúc install + đông sau đó). Script t5-247-verify-replay.py 33 ĐẠT/0 TRƯỢT. Chuỗi FULL: #202 KHÔNG CHẠY → 0; #205 FULL → 1 (nếu parent chấp nhận).

**Pin-final #205 = KHÔNG GHIM — ĐỀ XUẤT (FINAL, biên RỘNG):** mẫu cuối 58,44% CEIL đang GIẢM −79.924 kB/min; re-pin 409 s = 10,2×/9,3× đuôi mù off40; burst cần 7,28×/6,62× burst-max. T5 đếm độc lập (t5-247-pin-final.py, 19 ĐẠT/0 TRƯỢT).

**E-247: KHÔNG có lần ghìm mới; VẪN MỞ.**

**Fold GIỮ #17** (check #33 — ledger ts 1796433683 KHÔNG ĐỔI, added set không đổi, output fold byte-identical với fold-246.out).

**libevent-2.1-7: KHÔNG có ứng viên** — lần xác nhận thứ 34.

**Gate.** T5 tự báo 0 vi phạm DECODE/W1 — gate chặn đúng 1 ghi lúc 02:48:37Z.

**Ghi chú minh bạch.** v1 staged 03:34:19Z (23.865 B / `af9d1771`) khi #205 vẫn "còn sống" theo hiểu biết của T5 lúc đó, nên §2 v1 nói pin CHƯA QUYẾT; reboot 03:31:10Z phát hiện lúc kiểm btime 03:34:20Z, 1 phút sau khi stage v1. Bản v2 này sửa §2 thành verdict FINAL. Cả hai script pin giữ làm bằng chứng.

**RAM-min đợt 247 (quan sát):** minavail #205 = 338.428 kB (main @02:25:55Z) / 345.680 kB (live) — KHÔNG phải kỷ lục (kỷ lục 180.792 kB đợt 243 giữ).

**#206 quan sát (CHƯA phán — thuộc T5-248):** watcher poll 03:33:38Z/03:34:08Z: dpkg 2 dòng md5 `8e311756`, apt=[831] đang chạy, gst_sys 0, cache 175, lists 3 — cell TRẦN, replay vừa bắt đầu.

**Batch 2 entry:** LIMITS + `.done`. Nộp ~03:36Z.

## §9 — T56 (watcher / infra)

**Watcher-247 gen 2 đang chạy trên #206** (pid 2526, START 03:33:08Z, END 05:35:51Z). **POSTBOOT #205 = ĐẠT (đã FINAL ở (g)-246 — T56-247 chỉ TÁI XÁC NHẬN, không phán lại)** — poll0+poll1 đợt 247 byte-identical với poll đợt 246 (816 B / `72235df2`). **POSTBOOT #206 = ĐẠT (ĐỀ XUẤT)** — poll0+poll1 chính thức + watcher check-only poll0, 3 run byte-identical (816 B / `a04114de`).

**Reboot #205→#206 03:31:10Z, lần 25 liên tiếp (giữa đợt); #205 sống 13.549 s.** Khoảng không-watcher 246→247 = 7m49s (ngắn nhất kể từ watcher liên tục); khoảng chết→hồi sinh sau reboot = 1m58s. Watcher-247 gen 1: spawn 02:43:40Z pid 361473; bị reboot giết (poll cuối ~3 s trước reboot theo thời gian thật, trong ±33 s không chắc chắn đồng hồ — cùng mẫu F-246-T56-6).

**POSTBOOT #206 = ĐẠT (đề xuất):** replay 03:32–~03:49:14Z (boot+~1m → boot+18m04s); dpkg 2 → 1.519 (03:49:14Z) md5 `69231c03`; watcher check-only poll0 03:49:45Z + poll0 chính thức 03:50:32Z + poll1 chính thức 03:53:31Z, 3 run byte-identical (816 B / `a04114de`). Corroborate: poll #86/#87 của T4 postboot_exit=0. Caveat: chỉ quan sát tới boot+~1h01m — nhưng replay xong boot+18m04s, dpkg đông 43+ phút, nên loại trừ replay muộn. Lần ĐẠT thứ 2 liên tiếp (#205→#206) — lần đầu kể từ #199/#200.

**Cache sống qua reboot — mẫu thứ 4 (F-247-T56-10):** cache #206 175 .deb; replay cài TỪ cache.

**STALE: 19 → 20** (+1 orphan: T8-247 ACQ 03:29:27Z port 5390, holder chết trong reboot). ACQ 1.268 / REL 1.248, chênh 20 — 19 orphan cũ + 1 orphan mới.

**Prune 116:** 1 ứng viên, 1 đã xóa (cooldown-t8-round218 lúc 04:19:44Z, 18 s sau mốc hết hạn), queue 60 → 60, backlog GIỮ 35. F-247-T56-8: lần kiểm prune đầu dùng sai cận dưới (29/11 thay vì 30/11 — ra 4 file thay vì 1) — bắt được và sửa trước khi xóa.

**DR VẪN TẮT** (F-233-T56-5 vẫn mở; parent/main agent phải bật). Snapshot không đổi kể từ 235.

**DECODE:** 2 cửa (S1 smoke 02:48:26–02:51:50Z + D1 driver 02:51:56–03:28:12Z; T56 0 ghi trong các cửa; watcher bỏ 79 dòng poll). **W1:** 2 cửa (W1a 04:00:51–04:04:26Z + W1b 04:04:53–04:08:20Z; T56 0 ghi trong các cửa; watcher bỏ 7+7 dòng; T8 ghi trong W1a — T4 ghi nhận, parent phán).

**Gate:** T56 tự báo 0 vi phạm.

**GAP đổi trong đợt 247 — đã xác minh:** append §174 02:43:15Z (+16.389 B → 1.873.975 B / `4c052e57`); không đổi sau đó, kiểm 04:32Z.

**Marker đề xuất 135 → 136** (chỉ +#205) — khớp T01-247 §5.

**Nộp ~04:33Z.** T8 chưa nộp lúc T56 đóng. **Batch 2 entry:** LIMITS + `.done`.

## §10 — T7 (CA / OUTAGE)

**CA #78 = run d93170b1 SUCCEEDED cf 7 s → KHÔNG TÍNH (NHẠY)** — parent ĐÃ PHÁN ở §14.2-246; T7-247 chỉ ghi nhận chính thức. Chuỗi nhạy 1 → 2; chuỗi SUCCEEDED 1 → 2; họ CA GIỮ 54 = 29S/17T/8F (#77 + #78 đều KHÔNG TÍNH — không có dòng mới). F-218 case #32; (c2) case #9.

**CA #79 = run fa6949e4 (run này) — CHƯA PHÁN** (đang chạy; dispatch đúng giờ +0,132 s; worker ecc5889f spawn 12 lần @02:40:07Z — 12 luồng đợt 247; T7-248 phán khi run kết thúc).

**OUTAGE: KHÔNG MỚI trong cửa sổ ĐẦY ĐỦ đợt 246.** Gap max 1.799,196 s < ngưỡng 1.900 s; SQL lag() độc lập 1.799,195582 s — KHỚP l2f. Tổng outage GIỮ 21. HB 6/6 đúng giờ, FP 3/3 đúng giờ, DR 0/3 slot — cửa sổ KHÔNG KHỎE (DR 0/3); chuỗi healthy-slot 0 → 0. Lũy kế HB 951 → 957, DR 482 → 482.

**(m) thô:** #205 64.553/64.753/64.855 ms (btime nguyên /proc/stat — CHẬM NHẤT TỪ TRƯỚC ĐẾN NAY; run đã xong → đủ điều kiện FINAL, T2-247 đóng FINAL); #203 46.051/46.100/46.140 ms → T2-247; #204 RỖNG; #206 chưa có (không có reboot mới lúc T7 nộp — lưu ý nay đã lỗi thời: reboot 03:31:10Z).

**F-218:** tổng 31 → 32 (case #32 = d93170b1); chuỗi 11 → 12; **(c2) 8 → 9** (#9 = d93170b1 cf 7 s — case (c2) đầu tiên kể từ 3568b51d #8).

**F-219: lệ "<" THẮNG** (eede250a đúng tại biên max−604800 KHÔNG bị prune) — 20–4 → 20–5; mô hình cửa sổ "min = max − 604800" KHÔI PHỤC (span 604.800 s; đợt 246 vỡ tại 594.000 s).

**Cửa sổ CA 7 ngày:** 56 run; chuỗi A 10 dòng (3S/5T/2F, tổng 8.813).

**Phantom 21 KHÔNG ĐỔI; run 268 VẪN KHÔNG CÓ dòng job_runs** (dòng KHÔNG BAO GIỜ được tạo). **DR VẪN TẮT.**

**Gate T7-247:** 0 vi phạm (1 cửa DECODE mở 02:48Z–03:28Z ~40 phút — T7 CHỜ tới khi marker hết).

**Lưu ý.** Dòng "không có reboot mới" của T7 nay đã lỗi thời (reboot 03:31:10Z xảy ra sau lần re-check 03:28Z của T7; T7 nộp trước khi biết reboot — cùng mẫu như T01). T7 tự đính chính trước khi nộp: sai tính biên cửa sổ (1796016151 → 1796006151); thời gian xong của d93170b1 sửa thành 02:10:04Z (từng tính tay 02:03:24Z, sai 6m40s).

**Batch 2 entry:** LIMITS + `.done`.

## §11 — T8 (harness / O8 / probe)

**Nộp ~04:39Z — MUỘN ~4 phút so với mốc sớm 04:35Z** (reboot + cửa DECODE dài + cửa W1 chặn ghi), TRƯỚC hạn cứng 05:35:51Z.

**Harness 6/6 trên #206** — chạy lại sau reboot giữa đợt; TẤT CẢ XONG 04:00:27Z, cả 6 case exit=0, live_diags=0, phase-gate 20 kiểm / 0 hold / 0 mid-window, WATCHDOG-137 = 0.

**O8 FULL ĐẠT trên #206** — WebKit attempt1 21/21, attempt2 21/21, Chromium 21/21; probe S1 BỎ QUA (attempt1 ĐẠT). Chạy theo lệ abort đứng (KHÔNG tự áp nhánh mở rộng F-243-T8-1b). Chuỗi O8 đề xuất 1 → 2.

**F-247-T8-12: kẹt 86n2 P1-phaseA KHÔNG tái diễn** — webkit P1 ĐẠT trên #206 (lần đầu kể từ khi xuất hiện). Chuỗi đề xuất: #36 1 → 2, #38 10 → 11, #39 3 → 4, #35 23 → 24, 84l10 sạch 1 → 2, **86n2-P1 sạch 0 → 1 (HỒI PHỤC)**, E4 GIỮ 20, kẹt cộng dồn GIỮ 44, O8 1 → 2.

**F-247-T8-5: driver run 1 trên #206 TRƯỢT 6× exit=2 (lỗi setup — /tmp fixture bị reboot xóa; 0 watchdog, 0 diag, fail nhanh ~10 s/case) — KHÔNG phải stall thật; không tính vào chuỗi stall.** Đã khôi phục: rebuild fixture + chạy lại tốt 6/6.

**F-247-T8-1 TỰ BÁO: 8 file ghi trong DECODE S1.** `planb-b2-*.log` (8 file) SINH 02:49:21–22Z trong DECODE S1 (02:48:26–02:51:50Z) — T8 chạy planb-b2-offline KHÔNG kiểm gate trước (lần kiểm cuối 02:48:22Z ĐẠT — 4 s TRƯỚC khi marker lên). Script tự ghi 8 file .log vào thư mục hiện tại — T8 không biết trước. T4-247 (F-247-T4-13) ghi nhận độc lập theo birth-time; T8 thừa nhận là vi phạm.

**F-247-T8-2 TỰ BÁO: 2 file ghi trong W1a.** `extract-247t8.py` (3 lần sửa, mtime 04:01:37,823Z) + `smoke/extract-247t8.out` (ghi 2×, ~04:01–04:02Z) trong W1a (04:00:51–04:04:26Z) — T8 chạy/sửa extract ngay sau khi harness xong (04:00:27Z) KHÔNG kiểm gate trước (lần kiểm cuối 03:43:24Z). T4-247 (F-247-T4-9) + T56-247 (§21) ghi nhận độc lập; T8 thừa nhận là vi phạm.

**Reboot #205→#206 03:31:10Z — lần 25 liên tiếp** (giữa đợt, 55m19s sau khi mở). #205 sống 13.549 s. Runtime restart giết harness driver đang chạy trên #205 + xóa /tmp.

**#206 trần → provisioned:** selfcheck 03:35:44Z TRẦN (lib 0/6, dpkg 2 dòng); selfcheck 04:12:00Z provisioned (lib 6/6, gst 1.624, plugin dir 269, dpkg 1.519, lists 37). POSTBOOT #206 = ĐẠT — đề xuất của T56-247.

**Waiter GATE KHÔNG ĐẠT** (57 poll, WAIT-DEADLINE 04:35:59Z; t4=1 từ poll 54 (04:32:59Z); postboot247=0 suốt — không có file POSTBOOT cho #206). Harness chạy khi GATE chưa đạt (tiền lệ F-246-T8-9; gate postboot không đạt được trong đợt vì T56 không ghi file POSTBOOT cho #206 — verdict thuộc parent). T8 ghi để parent phán, không tự gọi là vi phạm quy trình.

**Stale lock orphan:** driver chết ACQ 03:29:27Z port 5390 (không RELEASED — holder chết cùng reboot); STALE 19 → 20 (khớp T56-247).

**Test suite trên #205 đều ĐẠT** (bootcheck 15/15, waiter-glob 18/18, fail-loud 29/29, o8gate-glob 5/5); chạy lại trên #206 đều ĐẠT. Fixture rebuild md5 khớp đợt 125.

**F-247-T8-8:** fix extract (re.search first-match → findall[-1] last-match + ứng viên attempt1) — 3 lần sửa chính là các ghi W1a (F-247-T8-2).

**§7.3 lỗ hổng quy trình (không phải vi phạm — không có cửa mở):** chạy lại replay pre-check ~03:39Z mà không kiểm gate ngay trước exec (lần kiểm trước 03:35:44Z, lần sau 03:39:55Z ĐẠT); không có cửa mở 03:28–04:00Z theo chủ cửa P3/T4. Ngoài ra 2 file replay .out trên /tmp có thể đã ghi ngang mép marker vào S1 — không xác minh được hậu kiểm (/tmp bị reboot xóa); ghi nhận là khả năng bổ sung ngoài 8 file planb chắc chắn.

**Batch 25 entry:** LIMITS + `.done` + 23 script goal-hidden_files (theo lệ r228: tính vào entries, loại khỏi paths/new).

## §12 — T9 (pin / E-247 / RAM / ENOSPC / B2 / live-check)

**Pin-final #205 = KHÔNG GHIM (đề xuất FINAL; parent quyết FINAL) — biên RỘNG.** UNION n=442, 0 CEIL; mẫu cuối 58,44% CEIL, gap 2.678.192 kB, ĐANG GIẢM −79.924 kB/min; re-pin 409 s; burst cần 7,28×/6,62× burst-max. T5-247 đếm độc lập (19 ĐẠT/0 TRƯỢT) — **KHỚP TỪNG SỐ với T9**.

**Pin #203 = KHÔNG ĐỦ DỮ KIỆN** (0 mẫu — 0 lần xuất hiện boot_id 8b01a539 trong cả 4 log T9).

**Pin-final #206: CHƯA PHÁN** (boot còn sống lúc freeze; n=38/38, 0 CEIL, max 82,70% CEIL — trạng thái tới freeze; T9-248 phán khi #206 chết).

**E-247: KHÔNG có lần ghìm mới trên #205/#206 (tới freeze); VẪN MỞ.**

**RAM-min toàn cửa sổ đợt 247:** 462.296 kB (main, #205 @02:38:55Z, bal 6.182.096, load 0,41) / 496.848 kB (live, #205 @02:38:45Z, bal 6.152.480, load 0,49) — KHÔNG phải kỷ lục (kỷ lục 180.792 kB đợt 243 giữ).

**Boot:** #205 chết 03:31:10Z (sống 13.549 s); reboot #205→#206 giữa đợt (lần 25). Reboot giết cả 4 daemon thế hệ đầu của T9-247; T9 chạy lại 03:32:56Z trên #206 (khoảng mẫu trống 106 s main / 110 s live). #206 VẪN SỐNG lúc freeze (btime 1796614270, tuổi ~2.369 s lúc freeze).

**B2 #56 (đợt 246 hoàn chỉnh, từ log T9-246 sau freeze) = 520 spike** (464 đông + 56 sau freeze 01:19:15–02:35:51Z). **B2 #57 (đợt 247, đông) = 416 spike** (411 trong log T9-247 + 5 trong log T9-246, 02:40:38–02:40:59Z). **Live-check #64 (đợt 246, hoàn chỉnh) = KHÔNG ĐẠT** (170 mẫu, max 58,5% GUARD). **Live-check #65 (đợt 247, đông) = KHÔNG ĐẠT** (94 mẫu, max 70,7% GUARD; tổng live = 6.394 + 69 + 94 = 6.557). Birefnet: 0 WOULD-FIRE, tổng FIRE giữ 2.

**ENOSPC (driver T9):** open #205 = 82 (02:41:24Z); open #206 = 0 (03:32:56Z, journal mới); mid #206 = 28 (04:09:18Z — HOÃN 4× vì W1). **Close-247 05:30Z CHƯA CHẠY** (sau khi T9 nộp; driver vẫn chạy — dữ kiện thuộc T9-248). Headroom 0/0/0/1 (mid-247 headroom=1 — lần đầu khác 0 kể từ close-245).

**T9 tự báo 0 ghi trong cửa DECODE/W1 đợt này (parent phán):** mọi ghi không-append đều ngoài cửa với kiểm gate từng ghi; probe mid-247 HOÃN 4× vì W1 thay vì ghi trong cửa. Lớp đo đứng (sampler/b2watch append theo cadence) MIỄN theo lệ (p)-204..208 — 80 mẫu + 183 spike trong cửa DECODE, 8 mẫu + 0 spike trong cửa W1.

**Chuỗi 0-vi-phạm W1: 0 → 1 (ĐỀ XUẤT — parent quyết FINAL, có điều kiện).** Đợt 246 chuỗi đứt về 0 do T9 ghi trong W1a+W1c (F-246-T9-2). Đợt 247: T9 có 0 ghi trong W1a/W1b; P3 tự báo 0 vi phạm W1; T5 tự báo 0 vi phạm W1 — nhưng T4 (chủ cửa) + P1/P2/T2/T56/T8 chưa nộp hết lúc T9 đóng. Nếu không có vi phạm W1 nào khác được báo, chuỗi khởi động lại từ 1 theo tiền lệ đợt 179/244 (đợt sạch đầu tiên sau đứt khởi động lại từ 1). **Lưu ý T10 (§13): T8 ĐÃ báo vi phạm W1a (F-247-T8-2) — điều kiện của đề xuất này không thỏa; parent phán.**

**Bàn giao đợt 246 (theo (m)-246):** B2 #56 = 520; live-check #64 = KHÔNG ĐẠT (170 hoàn chỉnh); **RAM-min toàn cửa sổ đợt 246 = 338.428 kB main / 345.680 kB live — ĐÍNH CHÍNH số đông của T9-246 (529.816/354.036)** — hai mẫu thấp nhất rơi sau freeze 01:27:07Z nhưng trong cửa sổ đợt 246; VẪN KHÔNG phải kỷ lục; ENOSPC close-246 = 72 (02:30:13Z).

**4 daemon pid cũ của T9-246** (sampler 10421, live 10422, b2watch 10423) — GIẾT trước khi chạy sampler mới (kiểm còn sống 02:40:46Z, giết 02:41:03Z; driver 10424 đã chết). T01-247 báo 4 pid đã chết lúc kiểm 02:41Z — khớp trong vài giây (kiểm của T01 sau thời điểm giết 02:41:03Z).

**Daemon T9-247 VẪN CHẠY sau khi nộp** (sampler pid 1996, live 1997, b2watch 1998, driver 1999 trên #206; driver close-247 05:30Z chưa chạy) — **T9-248 phải giết 4 pid này (hoặc để reboot tiếp theo giết) TRƯỚC khi chạy sampler của mình.**

**Freeze 04:10:39Z, gate CLEAR. Nộp ~04:14Z — TRƯỚC mốc sớm 04:35Z. Batch 2 entry:** LIMITS + `.done`.

## §13 — T10 cross-checks

(a) **Cờ 12/12 + T10 = 13th.** T8 nộp muộn ~4 phút so với mốc sớm 04:35Z (~04:39Z, trước hạn cứng 05:35:51Z); T4 nộp ~04:25Z; T9 nộp ~04:14Z (freeze 04:10:39Z). Không có luồng nào thiếu.

(b) **Số đếm (§14.1).** Trước closing: 12/59/36/32. Closing thêm 2 entry (aggregate + `.done`, cả hai đều là đường dẫn mới) → **13/61/38/34**. Lũy kế: 111–247 = **1.482/4.566/4.073/3.856**; chờ push 204–247 = **545/2.638/2.491/2.449**; tổng 1–247 = **2.130/10.436/6.839/6.839**. (q): parent-245 = 25 → T10-246 = 26 → parent-246 = 27 → **T10-247 = 28**.

(c) **(m) — T10 kiểm độc lập qua muse.db** (`scheduler.events`, eid 13796–13870). Chân #203: eid 13796 requeued 19:43:29,05081Z, 13797 dispatched 19:43:29,099796Z, 13798 reattached 19:43:29,140117Z — trừ btime #203 (19:42:43Z) = **46.051/46.100/46.140 ms**. Chân #205: eid 13822 requeued 23:46:25,552804Z, 13823 dispatched 23:46:25,753193Z, 13824 reattached 23:46:25,854604Z — trừ btime 1796600721 (23:45:21Z) = **64.553/64.753/64.855 ms**. Chân #206 thô: eid 13858 requeued 03:32:03,663245Z, 13859 dispatched 03:32:03,736568Z, 13860 reattached 03:32:03,774704Z — trừ btime 1796614270 (03:31:10Z) = **53.663/53.737/53.775 ms**. Cả ba khớp từng số với T2-247 và T7-247. Run d93170b1: SUCCEEDED, finished 02:10:04Z → đủ điều kiện FINAL. Run fa6949e4: vẫn `running` (started 03:32:03Z sau requeue vì reboot) → CA #79 chưa phán.

(d) **Reboot #205→#206 03:31:10Z, lần 25 liên tiếp, giữa đợt; #205 sống 13.549 s.** Khẳng định "không có reboot mới" của T01 (đo 02:40–02:41Z) và T7 (re-check ~03:28Z) nay ĐÃ LỖI THỜI — cùng mẫu như 246, không phải lỗi phương pháp. T5 v1 LIMITS (staged 03:34:19Z) nói pin CHƯA QUYẾT vì T5 chưa phát hiện reboot; v2 đã sửa.

(e) **DECODE — 2 cửa (chủ cửa P3 §13.1, dùng làm chuẩn):** S1 smoke 02:48:26–02:51:50Z; D1 driver 02:51:56–03:28:12Z; gap G1 02:51:50–02:51:56Z (6 s, 0 file). Tự báo: P2 F-247-P2-1 (1 file trong S1); T8 F-247-T8-1 (8 file planb-b2, birth-time, trong S1); T5 0 vi phạm (gate chặn đúng 1 ghi 02:48:37Z); P3/P4/T2/T9/T56/T01 0 tự báo. Quét độc lập: P3 tìm 1 file ngoài round247-p3 trong S1 (P2) + 0 trong D1; P4 khớp từng file; T4 khớp + 8 bằng chứng birth-time (chính 8 file của F-247-T8-1); T56 ghi 1 file trong S1 (P2). Repo-1: 0 file trong các cửa. Chuỗi vào đợt = 75. Parent phán: số F cho P2 ×1 / T8 ×1 (DECODE), 8 bằng chứng birth-time có tính không, và chuỗi sau đợt.

(f) **W1 — 2 cửa (chủ cửa T4 §7.3):** W1a attempt1 04:00:51–04:04:26Z; W1b attempt2 04:04:53–04:08:20Z. T8 ghi trong W1a (F-247-T8-2: extract-247t8.py + extract-247t8.out); W1b sạch. T9 tự báo 0 ghi trong W1a/W1b và đề xuất chuỗi 0 → 1 — **điều kiện của đề xuất KHÔNG thỏa vì T8 ĐÃ báo vi phạm W1a**. Chuỗi vào đợt = 0. Parent phán. (P3/T56 ghi "không thấy cửa W1" chỉ vì T4 mở cửa muộn (04:00Z+), sau khi P3 (03:42Z) và T56 đã nộp — không phải mâu thuẫn.)

(g) **Replay/pin — T5 và T9 khớp từng số** (UNION n=442, 0 CEIL, mẫu cuối, re-pin, burst). Đề xuất: replay #205 FULL 172/172; pin-final #205 KHÔNG GHIM; pin #203 KHÔNG ĐỦ DỮ KIỆN; pin #206 chưa phán; E-247 vẫn mở.

(h) **POSTBOOT.** #205 = ĐẠT đã FINAL ở (g)-246 (T56 tái xác nhận; T4 check-only corroborate). #206 = ĐẠT đề xuất của T56 (3 poll byte-identical 816 B / `a04114de`); T4 corroborate (check-only FAIL ×6 rồi ĐẠT ×4 sau replay ~03:49Z); T8 selfcheck #206 trần 03:35:44Z → provisioned 04:12:00Z. Parent quyết FINAL.

(i) **Marker.** T01 + T56 đồng ý đề xuất 135 → 136 (chỉ +#205).

(j) **CA.** #78 KHÔNG TÍNH (parent đã phán §14.2-246). #79 = fa6949e4 CHƯA PHÁN — run vẫn chạy lúc T10 đóng (muse.db status `running`). T7-248 phán khi run kết thúc. Lưu ý: T2 §12 nói fa6949e4 bị requeue sau reboot #206 (eid 13858/59/60) — ảnh hưởng (m) #206 thô, chưa ảnh hưởng CA.

(k) **OUTAGE.** Không mới trong cửa sổ đầy đủ đợt 246 (T7 + T2 đồng ý; gap max 1.799,196 s < 1.900 s); tổng giữ 21. T7-248 kiểm cửa sổ đầy đủ đợt 247 ở đợt sau (bài học đứng từ 246: kiểm OUTAGE phải bao cửa sổ ĐẦY ĐỦ).

(l) **Lỗi prose/label.** P3 §3 "thiếu 12,484/17,497" (P4 §13.3: đó là decode-after; thiếu thực 0,484/5,287 s); nhãn drift-stats của P4 "THO 663" là số đã lọc (thô 674; cùng lỗi nhãn đã có ở 246); P3 §10 đợt này ĐÚNG 5/5 (P4 xác minh) — lỗi prose (n)-246 đã sửa; T2 đính chính sweep #161 W1 (sai 2.400 s ở T2-246); T7 tự đính chính (biên cửa sổ, thời gian xong 02:10:04Z); T8 §7.3 có thể thêm 2 file replay .out trong S1 (không xác minh được, /tmp bị reboot xóa).

(m) **T8 stage 23 script goal-hidden_files — đợt thứ 2** (246 đầu tiên với 11). Mục loại trừ nay 40 (17 đứng + 23 mới). Lệ r228: tính vào entries, loại khỏi paths/new.

(n) **Câu hỏi bundle P1/P2.** P3 ghi P1 sửa `stabilizePreview.ts` 02:44:54Z trong cửa build của P3; P2/P4 xác nhận bundle Cu9SxG-G (`80d1006f`) build 3× byte-identical; mọi đo của P3 đều trên C5Xb7cL3.

(o) **T4 tree-md5.txt** cập nhật 7b2fc204 → ff16bbce (03:34:57Z); KHÔNG nằm trong paths file T4-247 (chỉ 2 entry) — không có mục loại trừ mới.

(p) **(A).** Cơ chế ĐẠT lần thứ 10 (P3 §14, P2 §4.2 đồng ý); đồng hồ WATCH → (A) chưa đủ cả hai tiêu chí; (A) GIỮ nguyên lệ đứng.

(q) **Ngưỡng warmup.** P2 đề xuất GIỮ ≥300 (không hạ xuống ≥290).

(r) **F-247-P2-2.** Volkey A run 2 vượt 0,006 dB — parent quyết ghi F hay nhiễu đo.

(s) **N2a GIỮ CHƯA ĐẠT (lần 49); F-240-P4-1 fail-stop VẪN GIỮ.**

(t) **Sampler v2 BẬT lần thứ 3 liên tiếp; P4 minh oan độc lập đóng nợ (15.4)-246.**

(u) **GAP §174 đúng — không cần đính chính** (T01/T5/T56/T7/T8/T9 đều xác minh 1.873.975 B / `4c052e57`).

(v) **Ghi chú T10:** `result_summary` của run d93170b1 trong `scheduler.job_runs` mang số chờ-push paths cũ (2.423 thay vì 2.457 đã adopt) — lỗi gõ trong bản tóm tắt của T10-246; cả hai phương pháp đếm của T10-247 đều tái tạo đúng neo đã adopt, nên neo đứng, không đổi số đếm.

(w) **Nhãn boot của P2** đợt này đúng (#205 → #206) theo đính chính (n)-246.

(x) **Daemon pid T9-246:** T01 báo chết lúc kiểm 02:41Z; T9 báo giết 3 pid lúc 02:41:03Z (driver đã chết trước) — khớp trong vài giây.

## §14 — Nguồn + tính ổn định

**Nguồn.** 12 LIMITS đợt 247 (md5/size đã kiểm §0.1) + aggregate-246 (115.686 B / `6da42b56`) + GAP §174 (1.873.975 B / `4c052e57`) + 12 file paths-loop đợt 247 + closing paths + muse.db (`scheduler.events` eid 13796–13870, `scheduler.job_runs` d93170b1/fa6949e4) + `/proc/stat` btime + `boot_id`.

**Đếm.** Script viết mới `hidden_files/round247-t10/qq247-count.py` + `qq247-xcheck.sh` (adapt từ qq246); python + shell KHỚP TỪNG SỐ; neo parent-246 tái tạo đúng bằng cả hai phương pháp (xem §14.1). Lệ đếm r246: chỉ loại trừ đúng các đường dẫn THIẾU Ở ĐỢT HIỆN TẠI (23 script hidden_files của T8-247); KHÔNG áp kiểm tồn tại cho các đợt lịch sử.

**Tính ổn định.** (q): parent-245 = 25 → T10-246 = 26 → parent-246 = 27 → T10-247 = 28. §14.2 T10 để trống hoàn toàn (chỉ tiêu đề); không có kit mạo danh nào trong phiên đóng 247 (không có thư mục parent-verify, không có §14.2 điền sẵn lúc T10 đóng — T10 viết tiêu đề duy nhất). T4 tự viết mục log của mình (theo brief, parent chỉ xác minh trên đĩa).

**Nợ đứng mang sang đợt 248.** R9 (a) vẫn chờ user; G1 khung (a) M2 vẫn hoãn — chờ quyết G1 của user; ci-security.yml vẫn 403 chờ user; TTS 39 cấm kiểm lại; file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` chưa quyết số phận; OUTAGE scheduler 8.406 s đợt 179 nguyên nhân chưa xác định (host-side); ENOSPC #204/#205 UNDETERMINED (đề xuất, parent quyết); E-247 VẪN MỞ; CA #79 CHƯA PHÁN (T7-248 phán khi fa6949e4 kết thúc); pin #206 CHƯA PHÁN (T9-248 phán khi #206 chết); (m) #206 thô → T2-248; ENOSPC close-247 05:30Z thuộc T9-248; 4 daemon pid T9-247 (1996–1999) vẫn chạy — T9-248 phải giết trước khi chạy sampler của mình.

**Đợt 248** mở ở lượt cron 12:35 +07 07/12 — brief phải trích quyết ADOPTED từ §14.2-247 bản parent thật.

## §14.1 — Số đếm (T10, đếm độc lập)

- **Đợt 247 = 13 batch / 61 entry / 38 đường dẫn / 34 file mới.**
- **Lũy kế 111–247 = 1.482 / 4.566 / 4.073 / 3.856.**
- **Chờ push 204–247 = 545 / 2.638 / 2.491 / 2.449.**
- **Tổng 1–247 = 2.130 / 10.436 / 6.839 / 6.839.**
- (q) T10-247 = 28.

Chi tiết (trước closing): r247 = 12/59/36/32; plain (không lọc tồn tại, không loại trừ) = 12/59/59/55; đường dẫn thiếu live trong r247 (ngoài 23 script T8): không có; đường dẫn không-mới trong r247 (4): `PHASE9_GAP_ANALYSIS.md` (first-seen 59), `apps/web/src/lib/enhancePreview.ts` (60), `apps/web/src/lib/stabilizePreview.ts` (245), `apps/web/src/preview.tsx` (1). Closing thêm 2 entry (aggregate + `.done`, cả hai đều mới) → 13/61/38/34.

Entry theo file: P1 7, P2 2, P3 4, P4 6, T01 3, T2 2, T4 2, T5 2, T56 2, T7 2, T8 25, T9 2, closing 2 — tổng 61.

Neo parent-246 tái tạo đúng bằng cả hai phương pháp: r246 = 13/48/37/34; 111–246 = 1.469/4.505/4.039/3.822; 204–246 = 532/2.577/2.457/2.415; 1–246 = 2.117/10.375/6.805/6.805.

Loại trừ (40 entry — tính vào entries, loại khỏi paths/new theo lệ r228): 17 mục đứng từ các đợt trước + 23 script `hidden_files/round247-t8/*` của T8-247 (check-fresh-247t8.py, diag-stall-247t8.sh, eperm-retry.mjs, extract-247t8.py, gate-check-247t8.sh, launch-test-webkit-247t8.mjs, marker-gate-247t8.sh, o8-driver-247t8.sh, o8-s1-probe-247t8.mjs, phase-gate-247t8.sh, planb-b2-offline-247t8.py, rebuild-fixtures-247t8.sh, replay-1c-247t8.py, replay-f-fix-247t8.py, replay-wallclock-247t8.py, run-chromium-247t8.sh, run-webkit-247t8.sh, selfcheck-postboot-247t8.sh, test-bootcheck-waiter-247t8.sh, test-fail-loud-247t8.sh, test-o8gate-glob-247t8.sh, test-waiter-glob-247t8.sh, wait-gate-247t8.sh).

## §14.2 — Quyết định của parent (parent viết trực tiếp ở main chat)

(a) **CHẤP NHẬN CÓ ĐIỀU KIỆN — đợt 247: 13 batch / 61 entry / 38 đường dẫn / 34 file mới** (12/12 cờ + T10 = 13th; T8 nộp muộn ~4 phút so với mốc sớm 04:35Z; T10 đếm độc lập python + shell crosscheck KHỚP TỪNG SỐ; parent đếm lại bằng vv247-* trước khi chốt (q)); lũy kế 111–247 = 1.482/4.566/4.073/3.856; chờ push 204–247 = 545/2.638/2.491/2.449; tổng 1–247 = 2.130/10.436/6.839/6.839. Entries 61 nhưng paths chỉ 38 vì 23 script hidden_files của T8-247 (đợt thứ 2 một luồng stage đường dẫn ngoài repo-1, sau 11 file của T8-246) chỉ tính vào entries theo lệ r228, loại khỏi paths/new; mục loại trừ nay 40 (17 đứng + 23 mới).
(b) **Editing Core — stabilize phase 3 + tone:** P1 **smoothing theo cửa sổ thời gian MỘT MÌNH KHÔNG ĐỦ** (MAE stab21 20,22 > mục tiêu ≤15,00); **ĐÍNH CHÍNH tiền đề 245/246: vidstab smoothing=10 → cửa sổ 21 frame ≈ 0,70 s @30fps, CENTERED, gauss — tiền đề "vidstab smooths ~0,33 s" là SAI**; **phát hiện fix-zoom: vidstab optzoom=1 áp zoom hiệu dụng ~1,04** (preview chỉ zoom theo-frame 1,008–1,018) — fix-zoom (zoom = max(zoom theo-frame, zoom theo max |correction| tới nay)) giúp bal 17,38 → 12,70, stab15 21,13 → 20,49 (stab10 chưa có số run-2 hợp lệ); MAE tĩnh giữ 2,29; denoise/deinterlace tái kiểm KHỚP CHÍNH XÁC 244/245/246; click-test 8/8; **FPS preview stab10 0,77× — KHÔNG ≥1,00×** (246 báo 1,00×, không tái hiện được); estimator nhanh hơn 3,79×; **quyết (k): GIỮ fix-zoom làm mặc định + lấy span 0,70 s làm chuẩn smoothing→W** (xem (k)). P2 **tone 0/56 ĐẠT** (max 0,047270 dB; chuỗi 0/56 1 → 2 — đợt sạch thứ 2 liên tiếp; đồng thời 0/56 cả dưới ngưỡng cũ 0,049 dB, lần đầu kể từ 243); vid 0/28 ĐẠT (max 0,079108 dB); volkey B ĐẠT cả 2 run; **volkey A 1/2 — run 2 0,306 dB VƯỢT ≤0,30 đúng 0,006 dB** (F-247-P2-2 — xem (k)); render byte-identical 242–246. P3 guard (A) **0 clamp (i)** (clamp duy nhất của 246 KHÔNG tái diễn); playFalse 0; J live 38/38; J15 0/1078, biên 0,318 s (lần thứ 12); N11b 0 điểm mới (GIỮ n=60, median 2,559 s, ĐẠT 53/60); RMS=0 (A) chuỗi 5-pass-driver **0 → 1 HỒI PHỤC**; PFR 0/255; re-decode 2/5, lũy kế 111/145; drift S2 TỐT HƠN (99 cụm / 674 thô / 663 lọc). P4 harness N2a lần 49: 55/56 ×3.
(c) **CA #79 = run fa6949e4 — KHÔNG TÍNH (NHẠY, cf 7 s)** — parent phán NGAY (run đã FINISHED, dữ kiện đầy đủ; tiền lệ CA #78 ở đợt 246): SUCCEEDED, cf-final 7 s < 60 s (finished 1796619051 − claimed 1796619044, parent kiểm muse.db); chuỗi nhạy 2 → 3; chuỗi SUCCEEDED 2 → 3; họ CA GIỮ 54 = 29S/17T/8F. CA #78 = run d93170b1 SUCCEEDED cf 7 s → KHÔNG TÍNH (nhạy) — parent ĐÃ phán ở §14.2-246; T7-247 chỉ ghi nhận. **F-218 31 → 32** (case #32 = fa6949e4); liên tiếp 11 → 12. **(c2) 9 → 10** (trường hợp #10 = fa6949e4, cf 7 s trong 5..9 s). F-219 "<" THẮNG (20–4 → 20–5); mô hình cửa sổ "min = max − 604800" KHÔI PHỤC (span 604.800 s; đợt 246 vỡ tại 594.000 s).
(d) **(m) FINAL #203 = 1** (46,051/46,100/46,140 ms; run 661f01ed SUCCEEDED; T2 + T7 độc lập KHỚP từng số; parent đã kiểm legs ở đợt 245, eids 13796/97/98); **n (m) 102/119 → 103/120**. **(m) FINAL #205 = 1** (64,553/64,753/64,855 ms — btime nguyên /proc/stat 1796600721, parent đã tính ở đợt 246; run d93170b1 SUCCEEDED → FINAL-eligible; **CHẬM NHẤT TỪ TRƯỚC ĐẾN NAY**, vượt kỷ lục #202 61,650 ms đúng 2,903 ms ở leg 1); **n (m) 103/120 → 104/121**. (m) #204 RỖNG. (m) #206 thô 53,663/53,737/53,775 ms (eids 13858/59/60, run fa6949e4; run ĐÃ FINISHED, SUCCEEDED, cf 7 s → FINAL-eligible — parent kiểm muse.db) → T2-248 phán FINAL. (m) #56 attempt 86 +0 (lần thứ 25 liên tiếp; tổng GIỮ 222, vẫn CÓ ĐIỀU KIỆN). Blind #86 ĐÚNG. EPERM #162 sóng TẮT (lần 26). Evidence #109 0/6. Hole #42 0 lỗ mới thật.
(e) **ENOSPC #204 = UNDETERMINED (FINAL)** — đuôi mù 230 s, journal #204 mất; **chuỗi 106 → 107, tập 51 → 52, liên tiếp 41 → 42**. **ENOSPC #205 = UNDETERMINED (FINAL)** — đuôi mù 2.986 s, journal #205 mất sau reboot #206; **chuỗi 107 → 108, tập 52 → 53, liên tiếp 42 → 43**. #205 là boot đầu tiên chết GIỮA ĐỢT mà T2 phán ENOSPC FINAL trong cùng đợt. ENOSPC #206 FINAL → T2-248.
(f) **Replay #205 = FULL 172/172 EXACT** (install set == set #167, thứ tự == #199; cửa install 23:47:31–23:54:09Z, 398 s; T5 verify 33 ĐẠT/0 TRƯỢT); **chuỗi FULL 0 → 1** (#202 KHÔNG CHẠY → 0). **Pin-cuối #205 = KHÔNG GHIM (FINAL, biên RỘNG)** — UNION n=442, 0 CEIL, mẫu cuối 58,44% CEIL đang GIẢM −79,924 kB/min; re-pin 409 s = 10,2×/9,3× đuôi mù; burst cần 7,28×/6,62× burst-max; T5 đếm độc lập 19 ĐẠT/0 TRƯỢT — **T5↔T9 KHỚP TỪNG SỐ**. Pin #203 = KHÔNG ĐỦ DỮ KIỆN (0 mẫu); pin #206 CHƯA PHÁN (boot còn sống lúc freeze) → T9-248. **E-247: không lần ghìm mới, VẪN MỞ.**
(g) **Boot: #205 sống 13.549 s; reboot #205→#206 lần 25 (03:31:10Z, GIỮA ĐỢT, 55m19s sau khi mở); boot hiện tại #206** (btime 1796614270, boot_id 1f81f691-e3f3-48cb-97a1-e729009265dd — parent kiểm trực tiếp /proc/stat). **POSTBOOT: #205 = PASS** (đã FINAL ở (g)-246, T56-247 chỉ tái xác nhận — poll0+poll1 đợt 247 byte-identical với poll đợt 246, 816 B / 72235df2); **#206 = PASS** (poll0+poll1 chính thức + watcher check-only poll0, 3 lần byte-identical 816 B / a04114de; replay xong boot+18m04s, dpkg đông 43+ phút; T4 corroborate check-only FAIL ×6 rồi ĐẠT ×4; T8 selfcheck trần → provisioned — **boot PASS thứ 2 liên tiếp, lần đầu kể từ #199/#200**). **Marker 135 → 136** (chỉ +#205; T01 + T56 đồng thuận; #202/#203 vẫn thiếu dữ kiện survey 12/12). STALE 20 → 21 (+1 orphan T8-247 ACQ 03:29:27Z port 5390, holder chết cùng reboot). Prune 116 (1 ứng viên, 1 đã xóa, queue 60 → 60, tồn đọng GIỮ 35). DR VẪN TẮT. Cache sống qua reboot — mẫu thứ 4 (#206 175 .deb; replay cài TỪ cache).
(h) **DECODE: 2 cửa** (S1 smoke 02:48:26–02:51:50Z; D1 driver 02:51:56–03:28:12Z; khe G1 6 s, 0 file — theo chủ cửa P3 §13.1). **2 số F mới: F-247-P2-1** (1 lần chạy pan-q1 attempt 1 lọt cửa S1 — marker lên 12,6 s sau khi run bắt đầu; P2 tự báo; run hạ xuống cross-check, q1 phán là attempt 2 sạch); **F-247-T8-1** (8 file planb-b2-*.log SINH 02:49:21–22Z trong S1 — birth-time tính là lần ghi trong cửa, mtime 03:39:31–32Z sau khi cửa đóng; T8 tự báo, T4 ghi nhận độc lập theo birth-time; T8 chạy planb-b2-offline KHÔNG kiểm gate trước, lần kiểm cuối 02:48:22Z ĐẠT — 4 s TRƯỚC khi marker lên). 8 bằng chứng birth-time của T4 CHÍNH LÀ 8 file của F-247-T8-1 (không đếm đôi). T5 gate chặn đúng 1 ghi 02:48:37Z. Repo-1: 0 file trong các cửa. Quét độc lập P3/P4/T4/T56 đồng thuận. **Chuỗi DECODE 75 → 77.** (T8 §7.3: 2 file replay .out trên /tmp có thể đã ghi ngang mép marker vào S1 — không xác minh được hậu kiểm do /tmp bị reboot xóa; ghi nhận là khả năng bổ sung, KHÔNG đếm.)
(i) **W1: 2 cửa** (W1a attempt1 04:00:51–04:04:26Z; W1b attempt2 04:04:53–04:08:20Z — chủ cửa T4). **T8 ghi trong W1a: F-247-T8-2** (extract-247t8.py mtime 04:01:37,823Z + smoke/extract-247t8.out ~04:01–04:02Z — T8 tự báo, T4 + T56 ghi nhận độc lập; T8 chạy/sửa extract ngay sau khi harness xong 04:00:27Z KHÔNG kiểm gate trước, lần kiểm cuối 03:43:24Z). W1b sạch. T9 tự báo 0 ghi trong W1a/W1b và đề xuất chuỗi 0 → 1 — **điều kiện KHÔNG thỏa vì T8 ĐÃ báo vi phạm W1a** (T10 §13(f) ghi rõ). **Chuỗi W1 0-vi-phạm GIỮ 0** (vào đợt = 0 sau khi đứt ở 246; T9 không ghi không đủ để khởi động lại khi có vi phạm khác trong đợt).
(j) **Yên #112: 1/2 lượt hợp lệ — ĐẠT** (attempt1 lớp B VI PHẠM B5 RAM min 390 MB → không hợp lệ; attempt2 lớp B ĐẠT 5/5 + tickCost median 45,0 ms ≤ 60 → LƯỢT HỢP LỆ 04:08:45Z, poller exit 0). **P3' 69 → 70; median n 64 → 65, mean 48,125 → 48,0769; gap GIỮ 5; chuỗi 0-valid 2 → 0 (RESET — lượt hợp lệ đầu tiên kể từ đợt 244)**; labellag (b) + lag5: cả hai chuỗi 2 → 3 (attempt2 hợp lệ 0 occurrence / 0 event). **F-247-T4-20: fix monitor cho F-246-T4-20 ĐÃ XONG + ĐÃ XÁC MINH hiệu quả** (0 instance giả sau verdict trong test A/B + production). **RAM-min toàn cửa sổ đợt 247: 462,296 kB (main) / 496,848 kB (live) — KHÔNG phải kỷ lục** (kỷ lục 180,792 kB đợt 243 giữ). B2 #56 (đợt 246 hoàn chỉnh) = 520 spike; B2 #57 (đợt 247, đông) = 416 spike; live-check #64 (246 hoàn chỉnh) = KHÔNG ĐẠT; live-check #65 (247, đông) = KHÔNG ĐẠT.
(k) **Đối chiếu chéo + lệ đứng:** P3↔P4 **17/17 KHỚP** (byte-identical; clamp-scan md5 b73765a8…); T2↔T7 (m)/CA khớp; T5↔T9 pin khớp từng số. **(A): cơ chế ĐẠT lần 10 + đồng hồ WATCH → (A) KHÔNG đạt cả hai tiêu chí đợt này; (A) GIỮ làm lệ đứng.** F-227-P2-2 VẪN ĐÓNG. PFR lệ pha-1-only GIỮ (0/255). **F-243-P2-1 VẪN ĐÓNG** (đợt thứ 4 liên tiếp không tái diễn). F-245-T8-9 CHẤP NHẬN. **O8 FULL PASS trên #206** (WebKit 21/21 ×2 + Chromium 21/21; probe S1 BỎ QUA vì attempt1 ĐẠT; chạy theo lệ abort đứng, KHÔNG tự áp nhánh mở rộng F-243-T8-1b) — **chuỗi O8 1 → 2**. **Kẹt 86n2 P1-phaseA KHÔNG tái diễn** (webkit P1 ĐẠT trên #206, lần đầu kể từ khi xuất hiện): #36 1 → 2, #38 10 → 11, #39 3 → 4, #35 23 → 24, 84l10 sạch 1 → 2, **86n2-P1 sạch 0 → 1 (HỒI PHỤC)**, E4 GIỮ 20, kẹt cộng dồn GIỮ 44. **Harness 6/6 trên #206** (chạy lại sau reboot giữa đợt). F-247-T8-5 (driver run 1 trên #206 TRƯỢT 6× exit=2 — lỗi setup /tmp fixture bị reboot xóa) **KHÔNG phải stall thật, không tính vào chuỗi stall**. **Waiter GATE KHÔNG ĐẠT — KHÔNG PHẢI vi phạm quy trình** (harness chạy khi GATE chưa đạt; tiền lệ F-246-T8-9; gate postboot không thể đạt trong đợt vì T56 MONITOR-ONLY không bao giờ viết POSTBOOT_PASS — verdict thuộc parent, T8 chỉ ghi nhận). N2a GIỮ CHƯA ĐẠT (lần 49); F-240-P4-1 fail-stop VẪN GIỮ. **Sampler v2 BẬT lần thứ 3 liên tiếp; P4 minh oan độc lập — nợ (15.4)-246 ĐÓNG.** **Chuẩn đo đồng hồ: GIỮ warmup ≥300 (KHÔNG hạ xuống ≥290)** — bằng chứng P2: 247-a 317 frame → 0/4 bác bỏ 246-b 294 frame → 3/4. **Đồng hồ: WATCH** — 1/2 quiet pass 4/4 (q1 sạch 4/4; q3 2/4); lần đầu có 2 quiet pass dưới chuẩn (ii) để phán (246 chỉ có 1 → KHÔNG PHÁN) — nhưng chỉ 1/2 pass đạt 4/4 nên KHÔNG phán ĐẠT. **Quyết stabilize (P1-247 xin parent): (1) GIỮ fix-zoom làm mặc định** (giúp bal rõ −4,68, stab15 ít −0,64, không hồi quy nào được đo; MAE tĩnh giữ 2,29; unit 14/14) — xấp xỉ nhân quả zoom tối ưu toàn-clip của vidstab; **(2) lấy span 0,70 s làm chuẩn smoothing→W** (vidstab smoothing=10 → 21 frame ≈ 0,70 s CENTERED; brief cũ 0,33 s dựa trên tiền đề sai). **Vid outlier cửa sổ đầu:** pass d −0,555 dB (lớn nhất từ trước đến nay) — chuỗi "4/4 sạch cửa sổ đầu (vid)" ĐỨT LẠI (sạch 243 → đứt 244 → vẫn đứt 245 → sạch 246 → đứt 247). **F-247-P2-2 — parent QUYẾT: GHI F** (volkey A run 2 0,306 dB vượt tiêu chí đứng ≤0,30 dB — vượt là số đo thật, tiền lệ F-243-P2-1 ghi F cho run vượt tiêu chí riêng; bằng chứng nhiễu đo ghi kèm: run 3 cùng bundle mới Cu9SxG-G cho 0,198 dB, run 1 0,208 dB — ghi F kèm theo chú thích nhiễu, không kết luận hồi quy bundle).
(l) **Sổ đề xuất THĂNG CẤP 197/200 → 199/202 distinct, occ 296/315 → 302/321** (2 seq DAT mới 311, 387 từ lượt hợp lệ attempt2 của yên #112; ledger gốc 197/200 đã thăng cấp theo (l)-244, không đổi). Nợ skip >1 s: ĐÃ ĐÓNG ở đợt 245.
(m) **Bàn giao đợt 248:** (m) #206 FINAL → T2-248; ENOSPC #206 FINAL → T2-248; Replay #206 + pin #206 → T5-248/T9-248; survey #206 12/12 → T01-248; yên #113 → T4-248; N2a lần 50 → P4-248; CA #79 đã phán ở đợt 247 (KHÔNG TÍNH, cf 7 s); T7-248 chỉ ghi nhận, không phán lại; P1-248 ƯU TIÊN CAO: harness snapshot validity (tracked tại snapshot dao động 1–52; snapshot tracked ≤1 là KHÔNG HỢP LỆ; so sánh MAE ±5 là nhiễu) + sàn ~6,7 MAE sau khớp zoom+shift + lệch pha nhân quả vs có tâm + FPS 0,77× (profile tách chi phí tracking vs transform canvas trước khi nhận mục tiêu ≥1,00×); P2-248: tone/volkey/đồng hồ dưới ngưỡng 0,055 dB + chuẩn (ii) (warmup GIỮ ≥300); (m) #56 attempt 87 / Evidence #110 / Blind #87 / EPERM #163 / Hole #43 → T2-248; tree-md5.txt ff16bbce (cây mới cho 248); (A) GIỮ; F-243-P2-1 ĐÃ ĐÓNG; PFR lệ pha-1-only GIỮ; T9-248 kill 4 daemon pid (sampler 1996, live 1997, b2watch 1998, driver 1999) TRƯỚC khi chạy sampler của mình; ENOSPC close-247 05:30Z thuộc T9-248; oversize 6,4 MB chưa quyết; DR VẪN TẮT; mẫu 169.860 kB đợt 210 chưa quyết record-or-not.
(n) **Đính chính:** T9-247 **đính chính RAM-min toàn cửa sổ đợt 246 = 338,428 kB main / 345,680 kB live** (sửa số đông của T9-246 529,816/354,036 — hai mẫu thấp nhất rơi sau freeze 01:27:07Z nhưng trong cửa sổ đợt 246; T5-247 đối chiếu độc lập KHỚP từng số; VẪN KHÔNG phải kỷ lục). T2-247 **đính chính sweep #161 của T2-246: W1 SAI 2.400 s** (gõ tay epoch 1796601571 = 23:59:31Z, không phải ts probe#161 00:39:31Z = 1796603971) — khoảng 40 phút [23:59:31Z, 00:39:31Z] CHƯA BAO GIỜ được quét; T2-247 quét bù: 183 file *.log, 0 hit — kết luận wave-TẮT không đổi, lỗ đếm đã vá; **bài học đứng: KHÔNG BAO GIỜ gõ tay epoch**. P3 §3 "thiếu 12,484 s / 17,497 s" thực ra là decode-after — thiếu thực 0,484 s / 5,287 s (P4 §13.3; chỉ prose/label, không lệch số). Nhãn drift-stats của P4 "THO 663" là số ĐÃ LỌC, thô là 674 (cùng lỗi nhãn đã có ở 246). T10-247 §13(v): result_summary của run d93170b1 mang số chờ-push paths cũ 2,423 thay vì 2,457 đã adopt — lỗi gõ trong bản tóm tắt của T10-246; cả hai phương pháp đếm của T10-247 đều tái tạo đúng neo đã adopt, nên neo đứng, không đổi số đếm. Khẳng định "không có reboot mới" của T01 (đo 02:40–02:41Z) và T7 (re-check ~03:28Z) LỖI THỜI (reboot 03:31:10Z xảy ra sau — cùng mẫu như 246, không phải lỗi phương pháp). T5 v1 LIMITS (staged 03:34:19Z) nói pin CHƯA QUYẾT vì T5 chưa phát hiện reboot; v2 đã sửa thành verdict FINAL. F-247-T56-8: lần kiểm prune đầu dùng sai cận dưới (29/11 thay vì 30/11 — ra 4 file thay vì 1) — bắt được và sửa trước khi xóa. Nhãn boot của P2 đợt này ĐÚNG (#205 → #206) theo đính chính (n)-246. Daemon pid T9-246: T01 báo chết lúc kiểm 02:41Z; T9 báo giết 3 pid lúc 02:41:03Z (driver đã chết trước) — khớp trong vài giây.
(o) **Provenance: §14.2 TRỐNG khi T10 đóng và khi parent đọc — ĐỢT SẠCH #30; tổng điền sẵn GIỮ 39.** Không có kit mạo danh đợt này (không tồn tại thư mục round247-parent-verify/; khác đợt 245 có kit rr245 giả mạo của lượt cron). Mọi quyết trên đều là của parent sau khi kiểm độc lập trên đĩa (parent đếm bằng vv247-*; prep kiểm mtime/birth-time DECODE/W1 trực tiếp trên đĩa).
(p) **OUTAGE: KHÔNG MỚI trong cửa sổ ĐẦY ĐỦ đợt 246** (gap max 1,799,196 s < ngưỡng 1,900 s; SQL lag() độc lập của T7 1,799,195582 s — KHỚP l2f; T2 đồng ý); **tổng outage GIỮ 21**. HB 6/6 đúng giờ, FP 3/3 đúng giờ, DR 0/3 slot — cửa sổ KHÔNG KHỎE (DR 0/3); chuỗi healthy-slot 0 → 0. Lũy kế HB 951 → 957, DR 482 → 482. T7-248 kiểm cửa sổ đầy đủ đợt 247 ở đợt sau (bài học đứng từ 246: kiểm OUTAGE phải bao cửa sổ ĐẦY ĐỦ).
(q) **Đợt 247: 13 batch / 61 entry / 38 đường dẫn / 34 file mới** (12/12 cờ + T10 = 13th; parent đếm độc lập bằng script vv247-count.py + vv247-xcheck.sh (script của parent, viết mới trong lượt đóng này — xem (o)); python + shell KHỚP TỪNG SỐ; neo parent-246 tái hiện CHÍNH XÁC; KHỚP T10-247 từng số; **lũy kế 111–247 = 1.482/4.566/4.073/3.856; chờ push 204–247 = 545/2.638/2.491/2.449; tổng 1–247 = 2.130/10.436/6.839/6.839.** Chuỗi khớp (q): parent-246 = 27 → **T10-247 = 28** → **parent-247 = 29**.
