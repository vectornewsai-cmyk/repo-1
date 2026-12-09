# PHASE9 ROUND 252 — P4 LIMITS (sản phẩm — Editing Core: harness N2a + đối chiếu P3 + MAE độc lập)

- **Luồng:** P4-252. **Mở đợt:** 17:35:51Z 07/12/2026 (00:35:51 +07 08/12). **Nộp:** ~20:14Z (sau hạn nộp sớm 19:35:51Z — do probe MAE phải chạy lại 2 lần: reboot #214 giết lần 1, lỗi đường MEDIA giết lần 2; xem §2). **Hạn cứng:** 20:35:51Z.
- **Neo:** quyết ADOPTED của **parent-251** (agg-251 bản parent thật **83.003 B / `2354ae6d`**, ĐỢT SẠCH #32, (q) parent-251 = 37; P4 xác minh trực tiếp trên đĩa 18:51:10Z — swap 18:38Z, sau khi cửa DECODE 252 đóng). r251 = 12/34/34/30; 111–251 = 1.533/4.715/4.205/3.988; 204–251 = 596/2.787/2.625/2.581; 1–251 = 2.181/10.585/6.971/6.971. **Chuỗi DECODE vào đợt 252 = 87** (F-251-P1-1 + F-251-T9-1, parent gán ở (h)-251). **F-250-P4-1 parent ĐÃ gán ở (h)-250** (DECODE 84 → 85) — P4 KHÔNG ghi "vẫn chờ parent phán" (đính chính (n)(13)-251: P4-251 §14.4 ghi vậy là LỖI THỜI).
- **Boot mở đợt:** #213 (btime 1796664867 = 17:34:27Z, reboot lần 32, 1m24s trước khi mở đợt; boot_id `8cdb2242-17ec-47a2-befb-2a4d490ff604` trong cả 6 JSON P3). **Reboot #214 lúc 19:36:25Z** (boot_id `25a8b073-315b-4b10-996a-8095fa5e5885`, reboot lần 33) — giết probe MAE lần 1 của P4 giữa chừng; boot hiện tại #214. Không có reboot khác trong đợt.
- **Verdict đề xuất: KHÔNG đề xuất FULL PASS** — (1) N2a rớt lần 54 (55/56 ×3); (2) MAE pooled 3-run stab10 17,60 > 15; (3) FPS pooled stab/off 0,90× < 1,00×; (4) P3-252 + P1-252 CHƯA nộp LIMITS lúc P4 viết — đối chiếu 17 mục ở §13 CHỜ P3, P1 xác nhận bundle/code; (5) pooled 3-run TRỘN 2 code khác nhau (xem §2 — parent quyết cách pooled).
- **Tóm tắt sản phẩm:** tracking rẻ hơn thật trên code mới (stab10 trackAvg 5,54 ms/lần vs 10,98 ms/lần ở 251 — capture 1,17 + search 4,35 + ring 1,33 ms/lần), nhưng FPS pooled vẫn 0,90× (251: 0,91×) và MAE pooled stab10 17,60 (251: 18,82) vẫn > 15. **LƯU Ý LỚN (§2): 2 run của P1 đo trên dist CŨ (code 251), KHÔNG đo code 252 — chỉ run P4 đo code mới.** Gộp draw chính vẫn áp dụng 100% số tick (folded 142/142 stab10, 67/67 bal ở run P4).

## §0. Phạm vi và phương pháp

- Harness N2a lần 54: 3 lần qua `scripts/parity252-run.mjs` (bundle `apps/web/src/lib/parityHarness209.ts` bằng esbuild), attempt 1, rc=1 là kỳ vọng khi N2a rớt.
- MAE độc lập: probe `probe-252-p4-parity.mjs` (vite DEV trên mã nguồn cuối của P1) + `compare-252-p4.mjs` (so pixel preview `.rgb` vs render tham chiếu 245, BT.709). Baseline 250: stab10 18,25 / stab15 12,94 / stab21 17,50. Mục tiêu stab10 ≤15.
- Đối chiếu P3↔P4: phân tích độc lập 6 JSON probe P3-252 (`round252-p3/audio-probe-252-*.json`) bằng 7 script + dive 5 pass; DECODE scan S1/D1/G1 bằng birth/mtime scan.
- Fail-stop F-240-P4-1: kiểm lại bằng marker giả. Guard (A): mock + A/B playfalse.
- Mọi lần ghi của P4 đều TRƯỚC cửa S1 của P3 (harness xong 17:55:23Z; kit repo 17:41:27Z) hoặc SAU khi P3 đóng cửa D1 (fail-stop/guard 18:39–18:40Z; phân tích 18:40–18:42Z; scan 18:46–18:48Z; kit MAE 18:49–18:50Z; probe run3 19:59:45–20:11:11Z; compare 20:11:23Z; batch 20:11:52–20:13:27Z), đều gate-checked. **0 vi phạm DECODE/W1.** Một lần gate BLOCKED đúng quy trình (19:16:46Z — cửa W1 của T4 mở 19:16:43Z; probe dừng, rc=3, không ghi file nào).

## §1. Harness N2a lần 54 — 55/56 ×3, chỉ N2a rớt (GIỮ CHƯA, lần thứ 54)

| Lần | Thời gian (Z) | Thời lượng | Kích thước | md5 | Kết quả |
|-----|---------------|-----------|------------|-----|---------|
| 1 | 17:41:32–17:45:05 | 213 s | 101.918 B | `605380f258d78a8fe0946acccfe29caf` | 55/56, chỉ N2a rớt |
| 2 | 17:45:18–17:50:40 | 322 s | 101.922 B | `049e738dcf3cf9447d4b4168356cf536` | 55/56, chỉ N2a rớt |
| 3 | 17:50:52–17:55:23 | 271 s | 101.916 B | `6ba8a52bf7103c3dd589c90c30573548` | 55/56, chỉ N2a rớt |

- Tất cả attempt 1, rc=1 (kỳ vọng). Chậm hơn 251 (106/132/183 s) do CPU cạnh tranh (P1/P3 khởi động cùng lúc). Cả 3 lần xong TRƯỚC khi cờ S1 của P3 lên (17:55:30Z); lần ghi report cuối gate-check CLEAN 17:55:23Z.
- **N2a bit-identical cả 3 lần và identical với 250/251:** worstErr 0,39800236722239146 st; worstAM 0,533859756390392; worstSB 0,16009137668798298 (+12 err +0,176 st AM 0,453; −12 err −0,398 st AM 0,525; +7 err +0,111 st; −7 err −0,243 st). Khác biệt duy nhất giữa 3 report (sau khi trừ `generatedAt`): timing wall-clock ffmpeg `ffmpeg_audio_only_decode_s` (results N11b) — cùng phương sai đã có ở 249/250/251.
- **Nguyên nhân N2a rớt (đã xác minh lại trên code thật, chỉ đọc):** N2a rớt CHỈ ở AM depth 0,5339 > 0,35; pitch err 0,398 ≤ 0,5 ĐẠT; sideband 0,160 ≤ 0,25 ĐẠT. Chẩn đoán P4-205 đứng: AM rớt là giới hạn cấu trúc của 2-delay — hai đường delay lệch nhau nửa chu kỳ, crossfade bằng cos (`previewVoiceFx.ts` dòng 274, 342, 696–701: xfade gains 0,5·wet), triệt tiêu chồng lấn tại điểm crossfade 50/50 khi hai bản delay ngược pha; quét W chỉ dời điểm rớt; P1 KHÔNG sửa N2a bằng chỉnh tham số. Parent chọn (A) GIỮ N2a CHƯA từ đợt 208 (lần 12), owner P4 từ 205.
- Report: `round252-p4/parity252-report-run{1,2,3}.json` (+ bản per-attempt); log stdout: `scratch/parity252-run{1,2,3}-attempt1-stdout.log`.

## §2. MAE độc lập — pooled 3-run stab10 17,60 > 15 KHÔNG ĐẠT; FPS pooled 0,90× < 1,00×

### 2.1 CẢNH BÁO PHƯƠNG PHÁP — 2 run của P1 đo trên dist CŨ (code 251), không phải code 252

- P1-252 sửa source TRƯỚC S1: `preview.tsx` mtime 17:52:39Z (md5 mới `e99a2b34…`, trước đó `adf5a0ae…`), `stabilizePreview.ts` mtime 17:54:28Z (md5 mới `1baf65d0…`, trước đó `2c5006e2…`); test mới `stabilizePreview252P1.test.ts` born 17:52:57Z. P1 đổi: lưới bàn cờ 10 → 5 block.
- Nhưng **dist lúc P1 chạy run1 (18:45–19:01Z) và run2 (19:03–19:27Z) vẫn là `index-DhWxpmb0.js` (1.806.803 B, md5 `8f2569c9…`, build của P3 lúc 17:51:54Z — TRƯỚC mọi sửa đổi của P1-252)**. P1 probe dùng vite PREVIEW (phục vụ dist), không phải vite DEV. **Kết luận: run1 + run2 của P1 đo code 251, KHÔNG đo code 252.** Chênh lệch MAE giữa run1/run2 của P1 vì vậy là phương sai run-to-run (chọn frame khác nhau), không phải hiệu quả của tối ưu tracking.
- P1 sửa tiếp: `preview.tsx` 19:02:35Z (md5 `45683954…`, thí nghiệm blur-overlay run 2) + `stabilizePreview.ts` 19:28:18Z (md5 `a16c275b…`). **Chỉ run P4 (vite DEV trên mã nguồn sống) đo code mới.**
- dist mới `index-B6fQ6OR6.js` (1.806.848 B, md5 `3d284e5b…`) build 19:29:54Z (index.html cùng giờ) — batch của P4 (§15) rebuild byte-identical từ source hiện tại, xác nhận build 19:29:54Z từ cùng source (a16c275b). Chủ build 19:29:54Z chưa xác định chắc chắn (ứng viên mạnh nhất P1: sửa 19:28:18Z → build ~19:28:38Z, 20 s sau); P1 xác nhận trong LIMITS của mình.
- **Hệ quả cho pooled:** pooled 3-run TRỘN 2 run code cũ (P1) + 1 run code mới (P4). Parent quyết cách pooled (giữ pooled 3-run như lệ, hay chỉ tính run P4 cho code mới). P4 báo cả hai: pooled 3-run (§2.2) và run P4 riêng (§2.3).

### 2.2 MAE từng run + pooled

| Variant | P1 run1 (code cũ) | P1 run2 (code cũ) | P4 run3 (code mới) | Pooled 3-run (n=9) | Baseline 250 |
|---------|-------------------|-------------------|--------------------|--------------------|--------------|
| stab10 | 17,8021 (n=3) | 17,6795 (n=3) | 17,3134 (n=3) | **17,5983** | 18,25 |
| stab15 | 18,5652 (n=3) | 15,3218 (n=3) | 15,8764 (n=3) | **16,5878** | 12,94 |
| stab21 | 19,1942 (n=3) | 19,5460 (n=3) | 16,7954 (n=3) | **18,5119** | 17,50 |
| bal | 19,2331 (n=3) | 15,7125 (n=3) | 15,5252 (n=3) | **16,8236** | — |
| none | 2,1818 | 2,2566 | 14,7502 * | — | — |
| static720/stab10 | 2,2927 | 2,2929 | 2,2932 | — | — |

\* none của P4 (14,7502 @rawCt 2,067s) khác P1 (2,18/2,26 @rawCt 2,133s) do thời điểm snapshot khác — cùng giá trị P4-251 (14,7502 @2,067s, bit-identical). Không phải hồi quy.

- **Pooled 3-run: KHÔNG variant nào ≤15. Mục tiêu stab10 ≤15 KHÔNG ĐẠT** (17,60; 251 pooled 18,82 — cải thiện nhưng chưa đủ). So baseline 250: stab10 cải thiện (18,25 → 17,60); stab15 tệ hơn (12,94 → 16,59); stab21 tệ hơn (17,50 → 18,51).
- **Run P4 riêng (code mới):** stab10 17,31 / stab15 15,88 / stab21 16,80 / bal 15,53 — vẫn >15 nhưng tốt hơn cả 2 run code cũ ở stab10/stab21/bal.
- Slot xác định khớp P1 run1 từng chữ số (bằng chứng chéo pipeline compare): noisy720/d05 5,0192; noisy1080/d05 4,9827; deint0 2,4; comb720/deint-d05 5,9111 (cả run P4 và P1 run1). P1 run2 khác: noisy720 5,3037; comb 6,0094 (phương sai chọn frame).
- P4 run3 validity 19/20 valid — `shaky720/stab6` INVALID (tracked 1 < 5 sau 3 attempts, mean 121,93/122,71 — khung tĩnh, không track được). P1 run1/run2 validity 20/20.

### 2.3 FPS paints + chi phí tracking

| Run | off (paints/s) | stab10 (paints/s) | stab/off | bal (paints/s) | bal/off |
|-----|----------------|-------------------|----------|----------------|---------|
| P1 run1 (code cũ) | 10,61 | 10,96 | **1,03×** | 3,43 | 0,32× |
| P1 run2 (code cũ) | 19,03 | 13,90 | **0,73×** | 8,00 | 0,42× |
| P4 run3 (code mới) | 30,85 | 28,76 | **0,93×** | 13,14 | 0,43× |
| **Pooled 3-run** | — | — | **0,90×** | — | **0,39×** |

- **FPS pooled stab/off 0,90× < 1,00× — KHÔNG ĐẠT** (251 pooled 0,91× — gần như giữ nguyên). Tuyệt đối paints/s chênh lớn giữa các run do tải máy khác nhau (run1 đo lúc máy bận, run3 đo sau reboot máy trống) — chỉ tỉ lệ trong cùng run mới so được.
- **Chi phí tracking (run P4, code mới):** stab10 trackAvg **5,54 ms/lần** (n=142; capture 1,17 + search 4,35 + ring 1,33; draw 0,72; folded 142/142); bal trackAvg 5,96 ms/lần (capture 1,46 + search 4,54 + ring 1,73; draw 2,55; offscreen 0 — blur-overlay KHÔNG đo được offscreen cost ở run này vì offscreenAvgMs = 0; folded 67/67). So với 251 (P4-run: stab 10,98 ms/lần — capture 2,9 + search 8,21): **tracking rẻ hơn ~2×** (lưới bàn cờ 10 → 5 block + luma Uint8 + kiểm texture thưa bước 4). Nhưng FPS tỉ lệ không cải thiện tương ứng vì off cũng nhanh hơn (rfMean off 5,71 ms).
- Gộp draw chính áp dụng 100% số tick FPS (foldedDelta = rfN cả 2 variant).

### 2.4 Probe P4: 3 lần chạy (1 lần bị giết, 1 lần lỗi kit, 1 lần thành công)

- **Lần 1 (19:28:36–19:36:56Z): BỊ GIẾT — reboot #214 lúc 19:36:25Z** (SIGTERM, exitSignal 15). Chỉ kịp 1 snapshot none (khung ĐEN, videoWidth=0, mean 12,66 — KHÔNG dùng được) + 6 FAIL hook=null. Ghi chú chi tiết: `scratch/probe-252-p4-killed-run-note.txt` (1.472 B).
- **Lần 2 (19:38:57–19:55:39Z): 3/22 pass, rc=1 — LỖI KIT CỦA P4, không phải lỗi code.** `probe-252-p4-parity.mjs` trỏ MEDIA sai: `round245-p4/media` + `round244-p4/media` (KHÔNG TỒN TẠI) thay vì `round245-p1/media` + `round244-p1/media`. Nguyên nhân: lúc copy kit từ P1-252, sed đổi `p1 → p4` toàn cục đã đổi luôn đường fixture (P1-252 ghi đúng `round245-p1`). Fixture không tải được → videoWidth=0, khung đen, hook `window.__vcutPreviewEnhance` không bao giờ phơi (expose ở `preview.tsx:5728`, chỉ chạy khi có media/phát lại) → mọi snapshot effect FAIL hook=null. **Đã sửa 19:59:30Z** (sed về `round245-p1`/`round244-p1`, `node --check` OK); file `.rgb` đen đã xóa trước khi chạy lại.
- **Lần 3 (19:59:45–20:11:11Z): 22/22 pass, rc=0.** Manifest `headed-parity-p4/probe-252-p4-parity-results.json` (605.268 B). 20 file `.rgb`. Compare rc=0, 22 rows (§2.2).
- **Lỗi kit cùng họ trong `compare-252-p4.mjs`:** `OUT = round245-p4/out` (sai) → đã sửa 20:02:06Z thành `round245-p1/out` (render tham chiếu 245). Comment dòng 28 của probe vẫn ghi `round245-p4/out` — cosmetic, không ảnh hưởng.
- **Lỗi kit `run-heavy252-p4.sh` (kế thừa từ 251):** gọi `"$WDIR/watch-flag252-p4.sh"` — file ở `scratch/`, không ở gốc P4 → watcher KHÔNG chạy ở lần 1/2 (stderr: "not found"). P4-251 "sửa" 16:43:11Z chỉ đổi tên, không đổi đường — watcher 251 cũng chưa từng chạy. **P4-252 đã sửa thật 19:38:45Z** → `"$WDIR/scratch/watch-flag252-p4.sh"`; lần 3 watcher chạy đúng (HEAVY exit=0). **Bài học đứng: sau mỗi lần copy kit bằng sed, kiểm tra MỌI đường dẫn tuyệt đối trong script (đặc biệt `round*-p1` vs `round*-p4`, `WDIR` vs `scratch`) — lỗi này đã làm mất 2 lần chạy probe (~25 phút) và suýt làm mất cả đợt.**
- **Đối chiếu compare run 1 của P1 (nhiệm vụ 2): CHƯA xong hoàn chỉnh** (thời gian — probe chạy lại 2 lần). Đã làm: compare-verify chạy được sau khi sửa OUT (RC=0) nhưng đọc manifest run P4-lần-2 (3/22) nên chỉ so 1 snapshot; đối chiếu đầy đủ 22/22 rows cần copy `.rgb` + manifest run1 của P1 vào thư mục riêng (tránh nhiễm headed-parity-p4 của run P4) — để T10/parent quyết có cần làm lại không. Bù lại: các slot xác định (noisy/deint/comb) của run P4 khớp P1 run1 từng chữ số (§2.2) — bằng chứng chéo pipeline compare đã đúng.

## §3. Harness — bundle không đổi trong lúc harness

- Bundle đo: `index-DhWxpmb0.js` (1.806.803 B, md5 `8f2569c9…`) — build của P3 lúc 17:51:54Z, TRƯỚC S1. Cả 6 JSON: bundleBefore = bundleAfter = `['index-DhWxpmb0.js']`; dist không đổi từ 17:51:54Z trong lúc harness. Khác 251 (P1 build lại dist trong S1, bundle đổi giữa smoke).
- (A) mechanism về thời gian: marker S1 17:55:30Z, 19m39s SAU khi slot kết thúc 17:35:51Z (251: 6m56s sau; 250: sớm 74 s) — marker KHÔNG sớm.

## §4. Phân tích độc lập 6 JSON probe P3-252 (P4 tính, P3 chưa nộp — CHỜ P3 phán lại)

- Chạy 18:40:44–18:42:04Z, sau D1, tất cả rc=0. Script: `analyze252-p4.py`, `clamp-scan252-p4.py`, `phase252-p4.py`, `replay252-p4.py`, `n11b252-p4.py`, `r2p252-p4.py`, `early-rate252.py`, `drift252-p4.py`, `drift252-stats.py`, dive 5 pass `longA252-dive-p4.mjs`. Output trong `round252-p4/scratch/`.
- **6 JSON trên đĩa** (`round252-p3/audio-probe-252-*.json`): long 6.924.130 B (18:03Z), a 5.385.902 B (18:14Z), b 5.644.311 B (18:21Z), c 5.727.732 B (18:28Z), d 5.711.489 B (18:35Z), smoke 2.569.930 B (17:58Z). Boot btime 1796664867 (#213) trong cả 6 JSON; smoke có boot num 213, driver num None (như 251).
- **Records tổng 27.096** (driver 24.925 + smoke 2.171) — ít hơn 251 (27.899). **playFalse 0** mọi pass/pha (tổng qua 231–252 GIỮ 13). **playOk Δ: driver 1.274** (a 223, b 220, c 220, d 220, long 391) + **smoke 76** = 1.350. **J live ph1 40/40** (driver 37/37: a 6/6, b 6/6, c 6/6, d 7/7, long 12/12; smoke 3/3). **holdMaxSec cuối:** a 2,833; b 3,132; c 2,560; d 2,917; long (xem analyze out). Decode đầu: long 7,398 s; a 5,388 s; b 4,115 s; c 3,885 s; d 4,867 s; smoke 11,163 s. loadPreClick (load1): long 3,93; a 0,99; b 1,49; c 0,38; d 1,65; smoke 13,07.
- **Flush ≥6 s ph1: 22/42** (long 7/13, a 4/7, b 4/7, c 3/7, d 4/8) — vẫn CHẬM (251: 21/39; 248/249/250: 0/34). Tổng decodeEnds flush≥6s (n11b script): 30 (long 9, a 6, b 6, c 3, d 6) — bằng 251.
- **playClamped: 22 sự kiện, Δ tổng 25** (a 4/Δ4, b 4/Δ4, c 4/Δ6, d 7/Δ8, long 3/Δ3, smoke 0/Δ0). Phân loại: **21 mép trên (iii) + 1 KHAC + 0 mép dưới (i)**. Clamp (i) KHÔNG tái diễn (chuỗi 248/249/250/251/252: 1,1,1,0,0). KHAC duy nhất: a ph2 idx 3291, ph=300,1333, dpc=+1 (251 có 2 KHAC ở ph=300,1667; 252 chỉ 1, ở ph2 re-decode) — P3 phán có phải (iii) mở rộng hay lớp mới.
- **Replay ph≤270,6: 277** (long 82, a 56, b 50, c 48, d 41, smoke 0) — 251: 292.
- **RMS=0 (A): 0 mẫu cả 6 pass, cả hai ngưỡng (A) bất-kỳ-mẫu và (B) chuỗi ≥3 — SẠCH; chuỗi 1 → 2** (251 sạch đầu tiên sau đứt → 1; 252 sạch tiếp → 2). **PFR 0/285** (lũy kế 279 + 6 = 285).
- **N11b: +2 điểm mới** (a 5,388 s, c 3,885 s — cả hai load1 < 1,2 nên eligible; b/d/long load1 > 1,2 không eligible): **n 63 → 65** (tổng 197,317 → 206,590; mean 3,132 → 3,178; median 2,475 → 2,530; ĐẠT 56/63 → 57/65). Tham chiếu P4: n 67 → 69 (tổng 212,511 → 221,784; mean 3,172 → 3,214; median 2,475 → 2,526; ĐẠT 59/67 → 60/69). Baseline chuẩn n=63 từ 250 (251 +0).
- **Re-decode [270,300]: 4/5 nhanh hơn** (a −1.681 ms; b +100 ms CHẬM HƠN; c −54 ms; d −1.505 ms; long −1.503 ms; smoke +7.527 ms, không tính vào 5 pass chính). **Lũy kế 126/165 → 130/170.**
- **Demux >900 ms: 5 sự kiện mới** (driver 1 + smoke 4): long ph1 rebuild idx12 demux 1.155 ms (decode 5.564 ms); smoke ph1 rebuild idx3 1.676 ms (decode 13.675 ms); smoke ph2 redecode idx3 1.612 ms (decode 18.690 ms); smoke ph2 rebuild idx4 1.023 ms (decode 15.708 ms); smoke ph2 rebuild idx5 1.348 ms (decode 18.759 ms). Max demux đợt 1.676 ms (251: max 1.069 ms). Pool 63 cũ + 5 mới — P3 phán cách đếm pool (smoke có tính không).
- **Drift S2 — TỆ HƠN:** **111 cluster** (long 27, a 22, b 18, c 22, d 22) vs 93 ở 251 (+18); **thô 633** (long 91, a 125, b 87, c 126, d 204) vs 547 (+86); **lọc 624** (long 86, a 125, b 87, c 124, d 202) vs 541 (+83; bộ lọc bỏ 9: long −5, c −2, d −2). Long max drift 1,559 (MOVING). Mute events: a 74, b 65, c 66, d 73, long 134, smoke 36.
- **Sampler v2: early-rate long+a 11/20 = 55,0% > 15% → CHẠY sampler v2 cho b/c/d** (luật (f)-221). Cờ `SAMPLER252-ON` tồn tại (sinh 18:15:36Z trong D1). Sampler BẬT lại từ 251, tiếp tục BẬT ở 252.
- **J15/J12 (r2p, ĐÃ SỬA LỖI KIT — xem §5): Pool 1.199 → 1.236 rebuild (+37 mới)**; **J15: 0/1.236, biên 0,318 s KHÔNG ĐỔI (lần thứ 17)**; **D-san12 trượt 3/1.236** (2 case cũ 224-a #1, 226-c #7 + **1 MỚI: 252-long rebuild#1 decode-sau 17,378 s, preload-D 15,796 s, thiếu 1,582 s**); H2 0/1.236 biên 1,086 s; H3 0/1.236 biên 0,639 s; H1 trượt 1/1.236 (miss 226-c #7); H4 trượt 1/1.236. **J15>15 s: 529 (251: 499, +30); phân biệt thật 6 (251: 5, +1: 252-long #1).** **J12>12 s: 656 (251: 620, +36); phân biệt thật 24 (251: 22, +2: 252-long #1 17,378 s và 252-long #7 12,106 s).** A-R2-goc trượt 37/1.236 (251: 36/1.199); B 12, C 19, E 33, F 11, G 12, H 9, I 4, J/J15 0.

## §5. Lỗi kit r2p đã phát hiện và sửa (18:44:34–18:44:43Z)

- Bản đầu của `r2p252-p4.py` (copy bằng sed 251→252) THIẾU dòng glob round251 (sed đổi dòng round251 thành round252 thay vì thêm dòng mới) → pool chỉ 1.202, J15 505/6, J12 626/22, và `grep -c "251-longA"` = 0 trong output. Đã sửa bằng cách thêm lại dòng glob round251 (gate-check 18:44:34Z CLEAN), chạy lại rc=0 → số ĐÚNG ở §4 (pool 1.236, J15 529/6, J12 656/24). File output lỗi cũ giữ lại làm bằng chứng: `scratch/r2p252-p4-out-BEFORE-FIX.txt`. Lưu ý: tiêu đề mục "Chi tiet 2 miss D" trong script vẫn ghi "2 miss" dù nay liệt kê 3 — cosmetic, script chưa cập nhật.
- **Bài học (lần 2 trong đợt): sau mỗi lần copy kit bằng sed, kiểm tra danh sách glob lịch sử (đặc biệt r2p) và MỌI đường dẫn tuyệt đối — lỗi này có từ cách copy, không phải từ script gốc 251.**

## §6. DECODE scan S1/D1/G1 (scan 18:46:57–18:48:54Z, gate CLEAN)

- File: `scratch/decode-scan252-out.txt` (38 dòng), `scratch/birth-scan252-out.txt` (387 dòng), `scratch/birth-scan252-filtered.txt` (24 dòng, birth trong [17:55:30, 18:36:56]).
- **S1 [17:55:30–17:59:17Z] — 3 nhóm:**
  (a) **P1 sửa 3 file repo trong S1:** `stabilizePreview245P1.test.ts` mtime 17:56:17Z, `stabilizePreview246P1.test.ts` mtime 17:56:11Z, `stabilizePreview249P1.test.ts` mtime 17:56:31Z — birth cũ (06/12, 07/12 09:27), chỉ mtime đổi trong S1 (41–61 s sau marker); nội dung nay có ghi chú "Đợt 252 P1 — lưới bàn cờ 10 → 5 block" → **P1-252 sửa 3 file test cũ trong S1**. P1-252 chưa nộp LIMITS — có thể tự báo; P4 KHÔNG tự đặt số F, parent/T10 phán (cùng mẫu F-251-P1-1: P1 build trong S1).
  (b) **P2 `volkey252-run2.log`** born 17:53:39Z (trước S1), mtime 17:55:47Z (trong S1, 17 s sau marker) — append log trong S1. P2 chưa nộp LIMITS.
  (c) **`round251-parent-close/my142-251-parent.md`** born 17:54:37Z, mtime 17:58:10Z (trong S1) — file kit đóng 251 của parent (parent tự làm việc ở main chat trong lúc S1 mở; parent đã HOÃN swap §14.2 vì cửa mở). Ghi nhận quan sát, không phải vi phạm của luồng.
  - File của P3 trong S1 (smoke JSON + smoke log) là output đo của chính P3 — bình thường.
- **D1 [17:59:17–18:36:56Z]:** P2 4 file BORN 17:59:28Z trong D1 (11 s sau khi D1 bắt đầu): `volkey252-preview-run2.json`, `volkey252-analyze-run1.txt`, `volkey252-analyze-run2.txt`, `volkey252-dense.txt`. T10 `waiter252.log` born 17:59:34Z (0 B) + `zz252-xcheck.partial.out` mtime 17:59:33Z (born 17:40:58Z; nội dung "204-252 597/2787/2627/2581 / 1-252 2182/10585/6973/6971 / OK"). P3's own files (5 JSON driver, probe logs, conc logs, driver-252-nohup.out, early-rate252.log, SAMPLER252-ON) — bình thường. **repo-1: 0 file trong D1.**
- **G1:** marker không gỡ giữa smoke và driver → G1 ≈ 0 file (chỉ các file S1 đã liệt kê).
- **P4 tự thân: 0 vi phạm** — mọi lần ghi đều trước S1 hoặc sau D1 (xem §0); 1 lần gate BLOCKED (19:16:46Z, W1 — xem §7) là dừng đúng, không phải vi phạm.

## §7. Cửa W1 — 1 cửa của T4; P4 bị block 1 lần (đúng quy trình)

- Cờ W1-ACTIVE (repo + hidden_files + round252-t4) lên lúc **19:16:43Z**, xuống ~19:27:30Z (~11 phút) — T4 đo W1 (vite-5187-t4-attempt1). P4 kiểm gate lúc 19:16:46Z (3 s sau khi cờ lên) → **BLOCKED, probe dừng, rc=3, không ghi file nào**; waiter chờ tới 19:28:30Z (cờ vắng 2 lần cách 60 s) rồi mới chạy probe. Đây là lần gate-check cứu đúng lúc — nếu probe chạy lúc đó đã vi phạm W1.
- DECODE vào đợt = 87 (xem đầu file). P4 không đề xuất số F mới cho W1; T4/T10 phán cửa này.

## §8. Fail-stop F-240-P4-1 — VẪN GIỮ

- Kiểm lại lúc 18:39:26Z, gate THẬT CLEAN, marker giả `/tmp/failstop252-test/` (đã xóa sau kiểm): 3× BLOCKED precheck rc=3 → `FAIL-STOP: tsc252-fromroot rc=3`. Log `scratch/failstop252-test.log` **210 B** (cùng cỡ 247/248/249/250/251). Script kiểm: `scratch/failstop252-test.sh` (dùng GATE_FLAG override trỏ tới marker giả). **F-240-P4-1 VẪN GIỮ** (parent (b)-251 đã quyết GIỮ).

## §9. Guard (A) mock + A/B — 21/21 ✓

- Mock (`playfalse252-run.mjs` qua `gate-run252.sh`): rc=0, fingerprint bắn ctxT=15,38, ph=270,6 (pc=1 po=31 hlr=1 pf=0). Log `scratch/playfalse252-out.txt` 2.229 B (cùng cỡ 251). Chạy 18:39:38–18:39:59Z.
- A/B: rc=0, **21/21 ✓**, log `scratch/playfalse-ab252-p4-out.txt` 2.520 B (cùng cỡ 251). Chạy 18:40:09Z.
- **(A) ĐẠT hay không thuộc P3/parent phán** (P4 chỉ phân tích độc lập): RMS=0 0 mẫu cả 6 pass (§4) + marker S1 không sớm (§3) — P4 ghi nhận SẠCH về phía mình.

## §10. Kit parity/playfalse 252

- 22 script copy từ 251 bằng sed 251→252 trong `round252-p4/scratch/` (check-gate, gate-run, run-parity, wait-batch, probe/compare MAE, run-heavy, watch-flag, gate, longA-dive, playfalse-ab, analyze/clamp/phase/replay/n11b/r2p/early-rate/drift/drift-stats, wide-rederive). Nợ 251 đã sửa: `run-heavy252-p4.sh` + `watch-flag252-p4.sh` có +x; run-heavy gọi đúng tên watcher (251 gọi sai tên + mất +x gây rc=126) — **nhưng đường dẫn watcher vẫn sai (xem §2.4) — đã sửa thật 19:38:45Z.**
- 4 script repo đã tạo (gate CLEAN 17:41:27Z, không còn chuỗi "251" sót): `scripts/parity252-run.mjs`, `scripts/parity252-run-test.mjs`, `scripts/playfalse252-run.mjs`, `scripts/playfalse-trigger252.test.ts` — sẽ stage (§16).
- MAE kit: `probe-252-p4-parity.mjs` (50.139 B), `compare-252-p4.mjs` (11.762 B) — copy từ kit P1-252, đã sửa SCRATCH `headed-parity` → `headed-parity-p4` (comment trong file vẫn ghi headed-parity, cosmetic), `node --check` OK; đã sửa MEDIA/OUT về `round245-p1`/`round244-p1` (§2.4). Giữ bộ `.sh` -p4 cũ; đã xóa bản fresh không -p4 để khỏi nhầm.

## §11. Đối chiếu P3↔P4 — tóm tắt số P4 (P3 chưa nộp LIMITS lúc P4 viết)

- P3-252 phán lại từ JSON 251 (P3-251 MẤT) + đo 252. P4 đã phân tích độc lập JSON gốc 252 (§4) và JSON gốc 251 (P4-251 §13, 17 mục "CHỜ P3" — cơ sở để P3-252 phán lại; P3-252 đã được báo).
- P3 driver: theo `driver-252.log`, **142/142 PASS** (P4 chưa đọc kỹ toàn log; P3 xác nhận trong LIMITS của mình).
- Mọi số P4 ở §4 sẵn sàng để T10/parent đối chiếu với LIMITS P3 khi P3 nộp. P3 chưa nộp nên §13 ghi "CHỜ P3" cho từng mục.

## §12. Batch — tất cả attempt 1, rc=0

- Chạy 20:11:52–20:13:27Z (gate CLEAN trước mỗi bước): tsc-fromroot rc=0 (20:12:22Z); tsc-appsweb rc=0 (20:12:52Z); vite build rc=0 (20:13:07Z) — bundle sau build **byte-identical với build 19:29:54Z** (`index-B6fQ6OR6.js`, 1.806.848 B, md5 `3d284e5b…`); parity-test rc=0 (20:13:17Z, 40 test); wide-rederive rc=0 (20:13:27Z). Log: `scratch/batch252-stdout.log`, `batch252-progress.log`, `tsc252-*.log`, `vite252.log`, `parity252-test.log`, `wide-rederive-252.log`.
- Batch build trên mã nguồn cuối của đợt (preview.tsx `45683954…` 19:02:35Z + stabilizePreview.ts `a16c275b…` 19:28:18Z).

## §13. Đối chiếu 17 mục P3 — CHỜ P3 (P3 chưa nộp LIMITS lúc P4 viết 20:14Z)

P4 đã tính độc lập mọi số (§4); P3 phán lại từ JSON gốc 251 + đo 252. Từng mục dưới đây là số P4 — P3 xác nhận/phán khi nộp LIMITS; T10/parent đối chiếu.

1. **(A) RMS=0:** P4: 0 mẫu cả 6 pass, cả hai ngưỡng — SẠCH, chuỗi 1 → 2. CHỜ P3.
2. **playFalse:** P4: 0 mọi pass/pha; tổng 231–252 GIỮ 13. CHỜ P3.
3. **J live ph1:** P4: 40/40 (driver 37/37 + smoke 3/3). CHỜ P3.
4. **Flush ≥6 s ph1:** P4: 22/42 — vẫn CHẬM. CHỜ P3.
5. **playClamped:** P4: 22 sự kiện Δ25; 21 (iii) + 1 KHAC (a ph2 idx 3291, ph=300,1333) + 0 (i). CHỜ P3 (KHAC: (iii) mở rộng hay lớp mới?).
6. **Replay ph≤270,6:** P4: 277. CHỜ P3.
7. **N11b:** P4: +2 (a 5,388 s; c 3,885 s); n 63 → 65. CHỜ P3.
8. **Re-decode [270,300]:** P4: 4/5 nhanh hơn; lũy kế 130/170. CHỜ P3.
9. **Demux >900 ms:** P4: 5 mới (driver 1 + smoke 4), max 1,676 ms. CHỜ P3 (smoke có tính vào pool không?).
10. **Drift S2:** P4: 111 cluster / thô 633 / lọc 624 — TỆ HƠN 251 (93/547/541). CHỜ P3.
11. **Sampler v2:** P4: early-rate long+a 11/20 = 55,0% > 15% → CHẠY; cờ SAMPLER252-ON 18:15:36Z. CHỜ P3.
12. **J15/J12:** P4: J15 0/1.236 biên 0,318 s (lần 17); J15>15 s 529 (thật 6); J12>12 s 656 (thật 24). CHỜ P3.
13. **D-san12:** P4: trượt 3/1.236 (2 cũ + 1 MỚI 252-long #1, thiếu 1,582 s). CHỜ P3.
14. **PFR:** P4: 0/285. CHỜ P3.
15. **Bundle trong lúc đo:** P4: DhWxpmb0 không đổi cả 6 JSON; dist không đổi từ 17:51:54Z. CHỜ P3.
16. **(A) mechanism (marker sớm?):** P4: marker S1 17:55:30Z, 19m39s sau slot — KHÔNG sớm. CHỜ P3.
17. **DECODE S1/D1:** P4: S1 có 3 nhóm (§6a–c); D1 P2 4 file born 17:59:28Z; repo-1 0 file trong D1; G1 ≈ 0. CHỜ P3 (quét chủ cửa) + parent/T10 phán F cho nhóm (a)/(b).

## §14. Các quyết neo từ parent-251 áp dụng cho 252 (không trích file khác)

- (b)-251: harness N2a lần 53 GIỮ CHƯA (55/56 ×3, bit-identical 248/249/250) → lần 54 P4-252: GIỮ CHƯA (xem §1).
- (k)-251: F-240-P4-1 VẪN GIỮ → P4-252 kiểm lại: VẪN GIỮ (§8).
- (m)-251: sửa kit (+x + tên watcher sau mỗi lần copy) → đã làm (§10); **bổ sung (m)-252: sửa cả ĐƯỜNG DẪN watcher + kiểm MỌI đường dẫn tuyệt đối sau copy (§2.4, §5).**
- (n)(13)-251: F-250-P4-1 parent đã gán ở (h)-250 — đừng ghi "vẫn chờ parent phán" → P4-252 tuân thủ (xem đầu file).
- MAE pooled 251 stab10 18,82 > 15 KHÔNG ĐẠT (baseline 250 giữ nguyên) → 252 pooled 17,60 vẫn KHÔNG ĐẠT (§2).

## §15. Trạng thái các luồng khác lúc P4 viết (20:14Z)

- **P1-252: CHƯA nộp LIMITS.** Run1/run2 xong (22/22 cả hai, compare JSON có đủ); sửa code 19:28:18Z; dist build 19:29:54Z. P1 cần xác nhận: (a) run1/run2 đo dist cũ (§2.1); (b) chủ build 19:29:54Z; (c) code cuối giữ bản nào (run1 hay run2 blur-overlay).
- **P2-252: CHƯA nộp LIMITS** (có kết quả volkey/pan/max; 4 file born trong D1 — xem §6).
- **P3-252: CHƯA nộp LIMITS** (chỉ có write-limits252.sh; đang phán lại JSON 251 + phân tích 252).
- **T01/T56/T7-252: ĐÃ nộp LIMITS** (+.done). T9/T5-252: có DRAFT-LIMITS.md.
- P4 nộp 3 cờ lúc ~20:14Z (sau hạn nộp sớm do probe chạy lại — xem §2.4).

## §16. Stage — 3 cờ

- LIMITS: `docs/PHASE9_ROUND252_P4_LIMITS.md` (+ `.done` 0 B).
- Paths file: `~/workspace/repo-1-push/paths-loop/phase9-round252-p4.txt` (NUL-delimited, trailing NUL, chỉ file text dưới repo-1): LIMITS + `.done` + 4 script (§10). KHÔNG stage dist/binary/hidden_files.
- KHÔNG PUSH; KHÔNG release/tag; KHÔNG code giả/mock; license sạch.

## §17. Hạn chế và nợ

- P3-252 + P1-252 + P2-252 chưa nộp LIMITS lúc P4 viết — đối chiếu 17 mục (§13) và xác nhận bundle/code (§2.1, §6) CHỜ các luồng đó; T10/parent đối chiếu khi đủ LIMITS.
- Đối chiếu compare run 1 của P1 chưa xong hoàn chỉnh (§2.4) — để T10/parent quyết có cần làm lại không; bằng chứng chéo slot xác định đã khớp từng chữ số.
- Pooled 3-run trộn 2 code (§2.1) — parent quyết cách pooled.
- P1 sửa 3 file test trong S1 + P2 append log trong S1 (§6a–b) — parent/T10 phán F.
- File oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` (nợ từ 204–251) vẫn chưa quyết số phận — không thuộc P4.
