# PHASE9_ROUND205_P4_LIMITS.md — P4 đợt 205 (kiểm chứng độc lập: parity harness + chủ N2a)

**Đợt 205** (mở lượt cron 15:35:51 +07 28/11/2026 = 08:35:51Z; hạn cờ ~11:00Z, hạn cứng 11:35:51Z). Đợt thứ 15 theo hướng mới (lệnh user 15:03 25/11), chủ đề Editing Core — preview/render parity. Aggregate 204 bản thật đã xác minh: 57.310 B, md5 `140c0a53c3f8bc222c98c7ceeb72ab97` (§14.2-204; bản giả 53.362 B cách ly tại `hidden_files/round204-fabricated-0850Z/` — mọi trích dẫn dưới đây chỉ dùng bản thật).

**TIẾN ĐỘ SẢN PHẨM:** harness 54/55 ĐẠT (chỉ N2a, đợt thứ 9 liên tiếp); N12a-wide 20/20 với bằng chứng độc lập thực chất **40 điểm** (tinh chỉnh caveat, §3); P1 sửa xong dH3 lõi (3,62 → −0,4, đã ship); P2 ship hold-có-guard; P3 quyết KHÔNG triển khai schedule-ahead bằng số đo mới (im lặng chính là rebuild chậm, không phải gap nối đoạn). longA-205 cả 3 probe CHƯA theo luật cụm — bản chất đã rõ: playhead đóng băng thật ở biên keyframe (im lặng 7,4 s + đóng băng 4,8 s ở pass normal), luật cụm tách 1 lần đóng băng thành nhiều cụm. Mirror hold vào harness xong (tsc 0 lỗi, test 35/35); chạy lại lần 2 đang chờ W1 của T4 đóng (xem §2/§10).

## §1. Chẩn đoán N2a — đợt thứ 9 liên tiếp CHƯA (owner: P4 từ đợt này)

**Kết luận: N2a rớt ở AM, không phải errSt, không phải fixture đóng băng — là trade-off đã quyết từ đợt 193, không sửa được bằng chỉnh tham số.** Sim tái triển khai khớp harness 204 **từng số**: worstErr 0,39800236722239146, worstAM 0,533859756390392, worstSB 0,16009137668798298. errSt 0,398 ≤ bar 0,5 (ĐẠT); AM 0,534 > bar 0,35 (RỚT). Sim khớp Chrome headed trong ~0,01 st về errSt; headed AM @440 còn tệ hơn sim (+12: 0,37; −12: 0,72; +7: 0,42; −7: 0,61 — dữ liệu headed-voice195).

**Cơ chế:** triệt tiêu chồng lấn tại điểm crossfade 50/50 khi hai bản delay ngược pha; AM là cộng hưởng theo f0·W. Quét W (cos, comp 50/43) trên lưới đầy đủ 24 điểm (f0 220/330/440/550/660/880 × n ±12/±7): **không W nào qua lưới** — W chỉ dời điểm rớt giữa các f0. W=0,04 ĐẠT N2a (AM 0,127) nhưng −12@220 err +1,361 st; W=0,06 ĐẠT N2a (AM 0,145) nhưng −12@220 −1,138 st; W=0,08 CHƯA (AM 0,534, rớt 8 điểm 440/660); W=0,09 ĐẠT N2a nhưng rớt 880 (5 điểm); W=0,10 ĐẠT N2a nhưng rớt 330/550 (8 điểm); W=0,11 rớt 880 + SB (7 điểm).

**Các núm đã thử, đều không sửa được:** `SAW_GAIN_COMP=1.0` gây thảm họa (errSt 2,28 st) — comp là bắt buộc, không phải núm vặn. Crossfade cos² hầu như không giúp (AM 0,528). Square-crossfade qua lưới 24 điểm trong sim (0 rớt, worstAM 0,114) NHƯNG tạo click ~1,9 (17–66× dốc tự nhiên của sine, 6–12 mẫu >3×) — không phải hướng sửa.

**Bối cảnh bar:** bar AM 0,35 đặt từ đo P1-192 ở W=0,04 (AM 0,10–0,30); W→0,08 đợt 193 (để sửa −12@220 từ +1,51 st về −0,40 st) đã đẩy AM lên 0,37–0,72 — bar được giữ có chủ ý ("trade-off đã quyết"). Bối cảnh đường đo: 2-delay chỉ là fallback từ đợt 196; `PSOLA_MINUS12_USE_FALLBACK = false` từ (a2)-204 (đã xác minh trong code, `previewVoiceFx.ts` dòng 127); N2a đo đường đi chỉ chạy khi PSOLA upgrade thất bại hoàn toàn.

**Đề xuất cho parent (chưa quyết):** (A) giữ N2a CHƯA như trade-off đã biết; (B) nới bar AM cho đường fallback (0,35 → 0,55); (C) hạ N2a/N2-headed xuống GHI NHẬN, verdict chính về N12a; (D) hướng sửa code cần kiểm chứng headed, không nên làm vội. **P1 KHÔNG sửa N2a bằng chỉnh tham số** (W, SAW_GAIN_COMP, dạng crossfade đều đã chứng minh không sửa được hoặc gây click).

Bằng chứng: `hidden_files/round205-p4/scratch/n2a-diag-205.{mjs,log,json}`, `n2a-grid-205.{mjs,log,json}`, `n2a-grid-square-205.{mjs,log,json}`, `n2a-click-205.{mjs,log}`.

## §2. Harness parity 205 — CHẠY 1: 54/55 ĐẠT (chỉ N2a); CHẠY 2: đang chờ W1

**Chạy 1** (09:33:14–09:35:04Z, trước mirror hold): **54/55 ĐẠT, CHƯA chỉ N2a, 11 GHI NHẬN** — headline y hệt 204. `npx tsc --noEmit`: 0 lỗi ngay lần đầu. Test harness: 32/32 PASS. Report: `hidden_files/parity205/parity205-report.json` (generated 09:35:04.808Z; bản sao lưu chạy 1 tại `hidden_files/round205-p4/parity205-report-run1.json`). Diff với report 204: chỉ 5 case khác, đều giữ verdict (4× N11b ffmpeg wall-clock decode tăng: 0,17→1,571; 0,654→5,484; 0,76→4,903; 0,639→6,036 s; N13 `limits_has_fps_claim` None→0 vì LIMITS P2-205 nay đã tồn tại).

**Chồng lấn chạy 1:** harness chạy trùng lúc P3-205 chạy probe moderate (pass ngược 09:34:00–09:35:31Z) — tranh CPU hai chiều, KHÔNG phải vi phạm W1 (không có W1 nào mở). Timing wall-clock ffmpeg của harness và timing của probe moderate có thể bị thổi phồng; các số xác định không ảnh hưởng.

**Chạy 2 (sau mirror hold, §6)** — 10:01:37Z (chạy sau khi T4 đóng W1 attempt3 lúc ~10:00Z; kiểm cả hai đường trước khi chạy, đều vắng): **54/55 ĐẠT, CHƯA chỉ N2a, 11 GHI NHẬN** — headline y hệt chạy 1 và 204. Diff chạy 2 vs chạy 1 (66/66 case, không case nào đổi verdict): chỉ 2 nhóm key số đổi, ngoài ra mọi số cũ bit-identical — (i) **N12a-psola-sim nhích theo đúng cảnh báo của P1** (code ship mới: notch lõi 2 lượt Q=6): worst_AM_depth 0,301→0,322 (AM_220_m12 0,301→0,322; AM_330 0,169→0,210; AM_440 0,075→0,089); worst_err_acorr_m12_st 0,05419 (≈ 0,054 st đợt 204); verdict vẫn ĐẠT. (ii) **N11b ffmpeg wall-clock decode giảm về gần mức 204** (1,571→0,192; 5,484→1,056; 4,903→0,774; 6,036→0,792 s) — chạy 1 bị thổi phồng do tranh CPU với probe moderate của P3; timing wall-clock, không phải số verdict. **Mirror hold chứng minh là no-op: hold_active_count = 0 tại mọi điểm (N10/N5b/R_rel ×3/warmup ×4/flat15/P2-flat15); σ̂ sau hold == σ̂ thô từng số ở mọi điểm.** N2a chạy 2 bit-identical chạy 1 (worstErr 0,39800236722239146 / AM 0,533859756390392 / SB 0,16009137668798298). Report chạy 2 ghi đè `hidden_files/parity205/parity205-report.json` (generated 10:01:37.092Z); bản chạy 1 lưu tại `hidden_files/round205-p4/parity205-report-run1.json`.

**Mtime code phụ thuộc lúc chạy 1:** `previewVoiceFx.ts` 06:45:18Z, `enhancePreview.ts` 09:23:08Z (đã chứa hold-guard ship của P2), `psolaWorkletSource.ts` 06:06:52Z — không đổi trong lúc chạy. Hằng số đã xác minh: `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`, `DENOISE_SIGMA_HOLD_PREV_SIGMA_GUARD = 11.5`, `DENOISE_MOTION_MULTIPLIER_MAX = 1.05`, `PSOLA_MINUS12_USE_FALLBACK = false`. **Lưu ý:** P1-205 ship `psola.ts` (dH3 lõi) lúc 09:36:15Z — SAU chạy 1 (09:35:04Z) — nên chạy 1 đo code cũ; chạy 2 đo code ship mới (xem F-205-P4-4). P1 cảnh báo số sim N12a có thể nhích nhẹ so với 0,054 st đợt 204 (aggregate thật dòng 57: "N12a autocorr worst 0,054 st").

## §3. N12a-wide — 20/20, bằng chứng độc lập thực chất 40 điểm (tinh chỉnh caveat)

P1-205 **không publish headed JSON mới** (bundle headed không chứa `psola.ts`, worklet không đổi nên số headed không đổi — tiền lệ LIMITS 204 P1 §8: không publish bản trùng). P4 xác nhận lại trên JSON P1-204 (script `wide-rederive-205.mjs`, viết lại sạch sau khi bản đầu có lỗi fallback bỏ qua round204-p1 — xem F-205-P4-2).

File chính `chrome-2026-11-28T00-59-14-996Z.json`, md5 `8dd0942a9e86aebdb890e1aa23015081` (giống hệt ở round203-p1 và round204-p1): **20/20** (10/10 mỗi run), max|errSt| 0,03, max|errStWide| 0,03, maxAM 0,220, minus12Fallback=false cả 2 run, non-m12 band-only 70/70. Ba file P1-204 sau flip (06:30/06:33/06:39Z): mỗi file 20/20 (file 06:39 chỉ 1 run), maxAM 0,240. **Tổng trên đĩa: 70/70 trên 7 run.**

**Caveat tinh chỉnh (đề xuất sửa (a4)-204):** trong mỗi file, run2 == run1 từng số về pitchCurve/harmonicCurve (đã xác minh bằng python) — nhưng 4 file khác nhau có curve khác nhau → bằng chứng độc lập thực chất là **40 điểm** (4 file × 10), không phải 10 như các đợt trước. Tất cả đều ĐẠT. Đề xuất: **XÁC NHẬN N12a-wide 20/20 với caveat 40 điểm độc lập.**

## §4. longA-205 — cả 3 probe CHƯA theo luật cụm (a5)-204 (GIỮ luật cụm)

Tái tính độc lập từ 3 probe headed P3-205 (`probe205-n11.mjs` → `hidden_files/round205-p4/probe205-n11.json`; dive `longA205-dive-205.mjs` → `longA205-{normal,moderate,starved2}-clusters.json`). Số headline khớp từng số log KET LUAN của P3. Lưới keyframe: 260.555208 / 270.576563 / 280.597917 / 290.619271 (bước 10,021354 s).

**normal** (0 hog; loadStart 11,00/4,29/1,74 — tải môi trường cao; bundle cũ `index-fkFS3NqZ.js`): inPass 1297/1772, ph 300,1→260,2; THÔ med 0,115 / p90 0,330 / max 1,089; S2 max 1,089; 34 mẫu vượt bar; **9 cụm — CHƯA**. Dive: **194 record RMS=0 liên tiếp** (P3 đếm 196 tổng — gồm 2 record trước tiếng đầu), playhead đóng băng đúng tại 270,3667 trong 8,5 s wall (t 76119→84665), **im lặng ~7,4 s** (trùng window decode rebuild 11,175/6,726 ms); **đóng băng thứ hai 260,2667 trong 4,81 s wall** (t 100081→104889, 5 lần holdLoopRestart thất bại 28→32, drift dao động −0,452/−0,530 qua bar theo từng bin FFT). Cum 1 tại ph 274,5 (drift +0,770/+1,089, 2 mẫu) chỉ là transient, playhead tiến ngay sau đó. 260,2667 cách keyframe 0,289 s; 270,2 cách 0,377 s.

**moderate** (1 hog delay 25 s; bundle mới `index--a3DtPzk.js`, build vite P2-205): inPass 1585/1800, ph 300,3→252,8; THÔ med 0,126 / p90 0,363 / max 1,137; S2 max 0,552; 38 mẫu; **13 cụm — CHƯA**. **RMS=0: 0 record — không im lặng:** C3 hold-loop giữ âm thanh trong lúc playhead đóng băng. 9 cụm tại ph 270,3333 (drift −0,519, restart 25→33) + 4 cụm tại ph 260,3667 (drift −0,552, restart 40→43). Freeze dài nhất 270,33: 7,7 s wall.

**starved2** (2 hog): inPass 1378/1796, ph 300,4→260,3; THÔ med 0,219 / p90 0,470 / max 1,804; S2 max 1,804; 121 mẫu; **18 cụm — CHƯA**. RMS=0: 248 record. Đóng băng tại mọi biên keyframe trong pass: khởi động 300,33; 290,43/290,37 (**trùng playhead kẹt longA-202**); 280,47/280,37/280,33; 270,43/270,37/270,27; 260,47/260,4/260,33. Transient +1,756/+1,804 tại 273,5/273,4 (gần biên wrap, không phải đóng băng).

**Mẫu chung (đứng từ đợt 204):** 1 lần đóng băng vật lý bị tách thành nhiều cụm (drift dao động qua bar theo từng bin FFT + restart thất bại lặp lại) — luật cụm đếm cụm, không đếm lần đóng băng. longA-202 đã rõ bản chất (1 freeze 5,41 s) nhưng verdict CHƯA đứng theo luật cụm; longA-205 cũng vậy. **Đề xuất: GIỮ luật cụm; longA-205 CHƯA (cả 3 probe).**

## §5. N11b decode — normal CHƯA (11,175 ms); moderate/starved2 ĐẠT theo decode đầu

Decode đầu (bar 5.000 ms): normal **11,175 ms — CHƯA** (204-normal: 4,984 ms ĐẠT, margin chỉ 16 ms); moderate 4,548 ms ĐẠT; starved2 3,331 ms ĐẠT (nhưng decode cuối 18,622 ms — rebuild dưới hog ×2). Window rebuild normal: decode sau 6,726 ms. **Không có số N11b tải thường mới đợt này** (P3-205 §8): tải nền không xuống ~1 trong cả 3 pass (load 11,00 / 3,43 / 5,27); số 4,984 ms đợt 204 vẫn là số tải thường gần nhất; **nợ P3-206 đo lại khi tải nền thấp.** Nợ schedule-ahead (a6)-204: P3-205 đã quyết (xem §7).

## §6. Mirror hold-có-guard vào harness + hợp nhất helper σ̂ (theo P2-205 §5)

**Mirror đúng 6 điểm harness tính σ̂ từng khung** (quyết (r)-204 (1)): N10 (`parityHarness205-deint-motion.ts`), N5b (`parityHarness205-deint.ts`), R_rel σ (`parityHarness205-psola.ts`), S2-warmup + N3 flat15 + P2-flat15 (`parityHarness205-denoise.ts`). Tại mỗi điểm: tính motion TRƯỚC σ̂ (đổi thứ tự, production P2-205 cũng reorder như vậy), prevGate = σ̂ gate THÔ khung k−1 (không phải giá trị đã hold), gọi `heldNoiseSigmaForCut(gate, prevGate, M)` qua helper mới `sigmaHatHeld` (`parityHarness205-core.ts`), dùng σ̂ SAU hold cho k/warmup/α/vbW. Số `sigma_hat_held_*` + `sigma_hat_prev_*` + `hold_active_count` ghi thêm vào numbers để kiểm chứng được; σ̂ thô vẫn giữ nguyên key cũ để đối chiếu xuyên đợt.

**Đã đo chứng minh bằng chạy 2: hold KHÔNG kích hoạt ở bất kỳ điểm nào** — hold_active_count = 0 tại cả 6 điểm (N10 M 14,87/14,73/11,81; N5b M 8,19/6,54/6,85; warmup/flat15 fixture tĩnh M ≈ 0); σ̂ sau hold == σ̂ thô từng số. Mirror là no-op đã xác minh (xem §2).

**Hợp nhất helper σ̂:** `sigmaHatBandGatedFromRgba` nay gọi ĐÚNG hàm production `noiseSigmaBandSigmasFromRgba` (3 dải y ≈ 0,2/0,5/0,8, mỗi dải 12 dòng; guard w < 4 hoặc h < 36 → không dải nào — y hệt preview.tsx). Trước đây helper P4 tự lặp dải bằng MOTION_BAND_FRACTIONS + subarray — cùng vị trí/công thức nên số không đổi (test mới khóa: bands == production tới 1e-9). Helper cũ `sigmaHatOf` trong denoise.ts đã bỏ (không còn chỗ dùng).

**Kiểm chứng code:** `npx tsc --noEmit` 0 lỗi (sau mirror). Test harness **35/35 PASS** (32 cũ + 3 mới: bands == production; hold kích hoạt khi M≥60 và prevGate≤11,5; hold không kích hoạt khi M<60 / prevGate>11,5 / thiếu khung trước / thiếu motion — gồm ca M=13,8 fixture N10).

## §7. P3-205 survey đối chiếu — P4 đồng ý: KHÔNG triển khai schedule-ahead

P3-205 (LIMITS đã đóng 09:44Z): verdict **KHÔNG TRIỂN KHAI schedule-ahead** — số đo mới cho thấy nó chỉ sửa được tối đa ~12% im lặng (lạc quan), 0% cơ chế chính. Im lặng do rebuild tái hiện mạnh hơn đợt 204: 3,92 s ctxT (pass A, 0 hog, tải nền ~10) + 7,07 s ctxT (pass B, 2 hog) + 0 s (pass C, 1 hog); tổng 10,99 s ctxT. Im lặng nối đoạn (sim) chỉ ~1,0 s ctxT cả 3 pass — rebuild lớn hơn ~10×. Ngưỡng rebuild: decode wall ≳ ~5 s (= preload 5 s tính theo wall, không theo ctxT — đính chính framing 204 §7.1).

**Đối chiếu độc lập P4:** số im lặng khớp từng số với dive của P4 (A: 196 record RMS=0 tổng / 194 sau tiếng đầu; B: 248 record; C: 0 record). Cơ chế P3 nêu khớp dive P4: pass A = chờ decode 0,91 s + playhead đóng băng 3,03 s SAU KHI rebuild xong (hold tick không restart khi segActive=false); pass B decode rebuild 18,622 ms wall (lớn nhất từng đo — khớp số decode cuối starved2 của P4). Gap nối đoạn lớn nhất sim 561,7 ms @275,47 (vượt 204: 181 ms) — P4 ghi nhận, không dùng phán (sim không mô hình decode).

**P4 đồng ý với quyết KHÔNG triển khai:** cơ chế chính là decode rebuild chậm + playhead đóng băng chờ frame (đo trực tiếp ở cả 3 pass), schedule-ahead chỉ chạm tới phần nối đoạn (~12% im lặng, lạc quan). **GIỮ schedule-ahead là nợ (tùy chọn).** Nợ P3-206: đo lại N11b tải thường (§5).

## §8. P1-205 đối chiếu — dH3 lõi xong, parity gap đảo chiều

P1-205 (LIMITS đã đóng): **dH3 lõi Mai Anh 3,62 → −0,4** (notch 2 lượt Q=6, mỗi lượt cap 15 dB, không nâng cap 18/20); pooled 2,34 → −0,64; |errSt| med pooled 0,146; H2−H1 pooled −5,6 (bar ≥ −6). **Cả 4 thước ĐẠT trên 243 khung giọng thật; code ship bit-identical với WAV chẩn đoán q6c15x2 (md5 3/3 clip).** Test 90/90 (psola 25/25 incl. test mới khóa 2 lượt Q=6; worklet198 11/11; previewVoiceFx 46/46; audioEngineVoiceFx 8/8); tsc 0 lỗi; vite build PASS 11,08 s; render-server self-test PASS. **(r)-204 (2) XONG.**

**Parity gap đảo chiều:** preview 2,38 (worklet, không đổi) vs render −0,4 — chênh 2,78 dB (đợt 204: 1,24 dB, preview tốt hơn; nay render tốt hơn). Cả hai đều DƯỚI bar 3 với biên (preview 0,62; render 3,4) — gap không còn là fail, nhưng hướng đảo cho thấy hai đường notch nay cắt khác nhau về bản chất (worklet: notch theo lane trên hạt; core: 2 lượt post-filter). Ghi nhận, không ép bằng nhau trong đợt này. P1 không publish headed JSON mới — P4 dùng lại JSON P1-204 (§3).

## §9. P2-205 đối chiếu — hold-có-guard đã ship, số khớp harness từng số

P2-205 (LIMITS đã đóng 09:34:20Z): **hold-có-guard ĐÃ SHIP** — hàm thuần mới `heldNoiseSigmaForCut(current, prev, motion, guard = 11.5)` trong `enhancePreview.ts`; `preview.tsx` tính motion TRƯỚC σ̂ + cache σ̂ thô khung trước; guard chặt 9,0 có hằng riêng `DENOISE_SIGMA_HOLD_PREV_SIGMA_GUARD_STRICT = 9.0`. Số: tally 41/53 không đổi, N10 6,102/0,074, N5b 6,810/0,109 — **khớp harness 205 chạy 1 từng số**. All-frame w4s 4→0 khung CHƯA cả hai guard. Guard 9,0 đo trên 7 sequence clip khác: không có ca phân biệt nào; mặc định ship vẫn 11,5 theo (r)-204, parent quyết. §3: 7 khung nhiễu cao giữa shot vẫn CHƯA (không phải hồi quy) — **nợ P2-206**. **(r)-204 (1) XONG (ship); mirror P4 xong (§6).**

## §10. W1-ACTIVE — 0 vi phạm (P4); harness chạy 2 đang chờ T4 đóng W1

P4 kiểm **cả hai đường** `hidden_files/round205-t4/W1-ACTIVE` và `~/workspace/repo-1/W1-ACTIVE` trước mọi việc nặng: 09:18, 09:31, 09:33, 09:35Z — đều sạch; harness chạy 1 + tsc + test đều chạy ngoài W1. **0 vi phạm (P4).** P1/P2/P3 tự báo 0 vi phạm trong LIMITS của họ (P3 đính chính: probe 204 chỉ kiểm đường repo-root là sai theo (p)-204; probe 205 kiểm cả hai — đã sửa).

T4-205 mở W1 attempt2 lúc 09:53:28Z (boot f05ecfa6, tag attempt2-f05ecfa6); attempt2 wedged sau pass 14/20 lúc 09:56:24Z (PAGE-WEDGED, partial JSON 14/20 pass); attempt3 chạy 09:56–~10:00Z rồi đóng W1. P4 kiểm lại cả hai đường lúc 10:00:56Z (đều vắng) rồi chạy harness lần 2 — 10:01:37Z, 54/55 ĐẠT (xem §2). P4 **không chạy chồng lên W1** trong cả đợt (bài học F-204-P4-1: harness lần 2 chạy trong W1b là VI PHẠM NHẸ đã xác minh).

## §11. Flag P4 đợt 205

- **F-205-P4-1 (lỗi tài liệu, đã sửa):** chú thích trong `parityHarness204-voice.ts` ghi sai fLfo (n=−12: 12,5 Hz; n=−7: 6,24 Hz); thực tế sim in ra n=−12: 6,25 Hz, n=−7: 4,16 Hz; răng lược mạnh cách nhau ~2·fLfo (đo: 215 vs 227 Hz = 12 Hz ở fLfo 6,25; 889 vs 865 = 24 Hz ở fLfo 12,5). Đã sửa trong `parityHarness205-voice.ts` (qua patch205.py). Không đổi số.
- **F-205-P4-2 (lỗi script, đã sửa):** `wide-rederive-205.mjs` bản đầu có lỗi fallback bỏ qua round204-p1 (quét sai nguồn). Đã viết lại sạch; kết quả số không đổi (70/70 trên 7 run, §3).
- **F-205-P4-3 (bất thường MEMORY.md, P4 không sửa):** MEMORY.md trên đĩa **mất 2 mục "Đợt 202" và "Đợt 203" lúc 09:54Z** trong lúc P4-205 đang làm việc (file còn 13.961 B; `grep -c "Đợt 202\|Đợt 203"` = 0; chỉ còn mục "Đợt 204" ở dòng 21). P4 không viết MEMORY.md trong đợt này. Parent kiểm lại/khôi phục từ bản sao lưu — nội dung 2 mục vẫn còn trong bản MEMORY.md mà parent/main agent giữ lúc mở đợt. P4 ghi nhận, không suy đoán nguyên nhân.
- **F-205-P4-4 (thứ tự ship, ghi nhận):** P1-205 ship `psola.ts` lúc 09:36:15Z, sau harness chạy 1 (09:35:04Z). Chạy 1 đo code cũ; chạy 2 đo code ship mới. Chênh lệch N12a sim giữa 2 lần chạy (nếu có) là do P1 đổi notch lõi, không phải do mirror hold — phân biệt rõ khi đọc diff report.

## §12. Giao việc / nợ sang đợt 206

- **P1-206:** theo dõi parity gap đảo chiều 2,78 dB (§8) — ghi nhận, không ép bằng nhau; nếu publish headed JSON mới (worklet đổi) thì báo P4 chạy lại wide-rederive.
- **P2-206:** 7 khung nhiễu cao giữa shot vẫn CHƯA (§9); guard 9,0 vs 11,5 chờ quyết parent (mặc định ship vẫn 11,5).
- **P3-206:** đo lại N11b dưới tải thường (tải nền ~1); schedule-ahead GIỮ nợ (tùy chọn, §7).
- **P4-206:** N2a — chờ quyết parent trong (A)/(B)/(C)/(D) ở §1; longA — GIỮ luật cụm, phán theo cụm; N12a-wide — caveat 40 điểm độc lập (§3); chạy lại harness nếu P1/P2 đổi hằng số gate/cap sau khi harness chạy (N13).
- **Chung:** harness chạy 2 đợt 205 ĐÃ XONG (§2) — không còn nợ chạy lại.

## §13. Xác minh trích dẫn aggregate-204 của các luồng khác (bản thật md5 140c0a53...)

- **P1-205 ✓:** trích (r)-204 (2) đúng nhiệm vụ dH3 lõi; số "core15 maianh 3,62 / pooled 2,34 / |errSt| 0,150" và "ship204 worklet 2,38 / 0,20 / 0,145" khớp aggregate thật; "N12a autocorr worst 0,054 st" khớp aggregate thật dòng 57; file JSON `chrome-2026-11-28T06-33-36-545Z.json` đúng 46.139 B trên đĩa.
- **P2-205 ✓:** trích (r)-204 (1) + (a2)-204; số tally/N10/N5b khớp harness 205 chạy 1 từng số (§9).
- **P3-205 ✓:** trích (r)-204 (7) + (a6)-204 đúng nhiệm vụ survey + schedule-ahead; nêu đúng md5 aggregate thật; số 4,984 ms / 9,403 ms / im lặng 2,05 s / gap 181 ms khớp aggregate thật; đính chính framing 204 §7.1 là về LIMITS P3-204, không phải aggregate.
- **T01/T5/T7 ✓:** đều trích đúng md5 aggregate thật 140c0a53... (T01 có thêm 1 md5 khác là của file dữ liệu riêng, không phải aggregate).
- **Không luồng nào trích bản giả 53.362 B** (bản điền sẵn §14.2-204). Không phát hiện trích dẫn sai aggregate-204 trong đợt này.
