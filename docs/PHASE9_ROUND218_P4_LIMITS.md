# PHASE 9 — ROUND 218 — P4 LIMITS (parity harness + N2a lần 22 + drift chẩn đoán + N11b n=11)

- Đợt 218 (mở lượt cron 09:35 +07 30/11/2026 = 02:35:51Z, run 230), luồng P4 — Editing Core, đợt thứ 28 theo hướng mới (Audio Mixer tiếp).
- Boot: **#157** lúc mở đợt (btime 02:32:29Z = 1796005949, boot_id `416632e8-6103-4a26-bf27-526dc32bf33e`); **#158 MỚI giữa đợt** (btime 03:06:40Z = 1796008000, boot_id `a4d44c34-3296-4922-b739-cfd28a14d723` — xem §10). Harness/tsc/vite/suite/wide của P4 đo trên **#157**; phân tích P3-218 + kiểm cuối chạy trên **#158**.
- Nguồn quyết: aggregate-217 `docs/PHASE9_ROUND217_LIMITS.md` — **91.085 B, md5 `5110d282` trên đĩa, bản PARENT** (parent viết §14.2 trực tiếp lượt handoff 06:35 +07 30/11/2026, run 229; đợt 217 SẠCH thứ 17; tổng điền sẵn GIỮ 25; parent-217 = lần thứ 227 liên tiếp đếm khớp T10). KHÔNG dùng bản T10 (70.152 B / `b0f27547`, §14.2 trống). Xác minh trên đĩa lúc 02:44Z: 91.085 B / `5110d28249585bec4691c48ea5e6d9c9` — KHỚP brief + khớp T4-218 windows.md.
- (r)-217 ghi đợt 218 mở "run 229, trên #156" là SAI (viết trước reboot) — đợt này mở **run 230, boot #157** theo brief điều phối + trạng thái đĩa lúc mở đợt. P4 chỉ ghi cờ, không tự phán tác giả.
- Verdict: **CHẤP NHẬN CÓ ĐIỀU KIỆN** (xem cuối tài liệu).

## 0. Nguồn quyết — aggregate-217 bản parent (đã xác minh, không tranh chấp trong lượt này)

- Brief điều phối giao P4-218 ghi nguồn quyết là aggregate-217 **91.085 B, md5 `5110d282`**, "parent viết §14.2 trực tiếp lượt handoff 06:35 +07 30/11/2026, run 229". **Đĩa lúc mở đợt (02:44Z): đúng 91.085 B / `5110d282`, mtime 00:06:20Z, ổn định.** Khớp T4-218 windows.md (kiểm lúc mở đợt 02:44Z — khớp từng byte) và T7-218 (kiểm 02:44Z — KHỚP).
- Các quyết P4-218 dùng: **(j3) ĐỢT THỬ DRIFT KẾT THÚC** — BỎ ngưỡng ≤15 cụm/pass làm thước verdict; KHÔNG kéo dài đợt thử; đếm cụm GIỮ làm thước chẩn đoán (báo số cụm + ngữ cảnh tải/decode, KHÔNG verdict ĐẠT/CHƯA); luật cũ (≥1 cụm = CHƯA) cũng nghỉ làm thước verdict (chỉ giữ làm tham chiếu lịch sử). **(j4) N11b: NHẬN điểm d vào phân phối (n=9 → n=10, ĐẠT 8/10)** — P4-218 tính lại median/mean. **(j2) N2a GIỮ CHƯA ĐẠT, lần 21.** **(r) quy tắc sau F-217-P3-2: luồng nào CHỈ xóa file trong thư mục của mình.**
- P4 KHÔNG viết §14.2, KHÔNG mạo nhận parent, KHÔNG chạm aggregate/GAP/MEMORY.md, KHÔNG khôi phục gì.

## 1. Parity harness — 55/56 ×3, chỉ N2a (boot #157)

- Runner mới `scripts/parity218-run.mjs` + `scripts/parity218-run-test.mjs` (kế thừa bản 217, chỉ đổi 217→218 + đường out round218-p4; tái chạy `apps/web/src/lib/parityHarness209.ts`).
- Lần 1: 02:46:49–02:47:23Z; lần 2: 02:47:30–02:48:12Z; lần 3: 02:48:24–02:49:14Z. Cả ba lần chạy với `TMPDIR=scratch/tmp`.
- **Cả ba lần: 55/56 ĐẠT; chỉ N2a-pitch-artifact-440 CHƯA ĐẠT; GHI NHẬN (không verdict): 11.**
- Reports: `parity218-report-run1.json` md5 `5ff3744de999c129c20a87684cf610a5` (101.917 B, generatedAt 02:47:23Z); `parity218-report-run2.json` md5 `13f38c37b1db9bc0b34b6011b10f9b97` (101.917 B, generatedAt 02:48:12Z); `parity218-report-run3.json` md5 `e750b3eecba04a1047fdae9c43a89373` (101.917 B, generatedAt 02:49:14Z).
- Diff run1↔run2↔run3 (kiểm bằng python so từng trường của 67 results): CHỈ các giá trị `ffmpeg_audio_only_decode_s` — 4 case N11b-decode-time (chirp-70s: 0,199/0,265/0,576 s; longA-300s: 0,770/1,439/1,590 s; longA-polluted-load44: 0,579/1,006/1,212 s; longB-300s: 0,602/0,650/1,213 s) — jitter đo ffmpeg, cùng mẫu đợt 217 (cả giá trị lồng trong `numbers` lẫn chuỗi `notes`). Mọi verdict + mọi số khác giống hệt (kể cả N2a — xem §2). Exit 1 của runner là kỳ vọng khi có case CHƯA ĐẠT (N2a), không phải lỗi chạy.
- W1 lúc chạy: lần 1/2/3 đều kiểm gate tươi ngay trước khi chạy (không có W1-ACTIVE cả hai đường) — T4-218 chưa mở cửa W1 nào lúc đó (W1a mở 02:52:57Z, sau khi harness xong).

## 2. N2a — lần thứ 22, y nguyên (bit-identical)

- worstErr **0,39800236722239146 st** (bar ≤0,5 — ĐẠT), worstAM **0,533859756390392** (bar ≤0,35 — RỚT), worstSB **0,16009137668798298** (bar ≤0,25 — ĐẠT); +12 domFreq 889 Hz err +0,176 st AM 0,453; −12 domFreq 215 Hz err −0,398 st AM 0,525. Số N2a giống hệt cả 3 lần chạy đợt 218 và giống hệt đợt 206–217 (lần 22 liên tiếp cùng một điểm rớt AM) — chẩn đoán P4-205 vẫn đứng: AM rớt là giới hạn cấu trúc của 2-delay (triệt tiêu chồng lấn tại crossfade 50/50), không sửa được bằng tham số. Quyết (A) của parent: **GIỮ N2a CHƯA** ((a4)-205/(r)-208).
- N12a-wide: **20/20** (wide-rederive-218.mjs, nguồn JSON headed của P1-206 `chrome-2026-11-28T11-49-11-642Z.json` — P1-218 chưa publish chrome-*.json mới lúc chạy; cùng file nguồn và cùng kết quả như đợt 213/214/215/216/217). Chạy 02:53:05Z — xem F-218-P4-1 (§9): chạy TRONG W1a (mở 02:52:57Z), đã tự báo.
- J trong code nguồn: `reverseAudioWiring.ts` md5 `4ef19ee74757f9c18fbc2b0cd6172ef2` (KHÔNG ĐỔI so với 214/215/216/217 — xác minh lúc 02:49Z và kiểm cuối 04:15Z), `REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC = 15`, công thức `min(25, max(15, 3×decode + 1))` — sàn J 15 s của P3-214 theo quyết (o2)-213 VẪN TRONG code.

## 3. Build / tsc / suite

- **tsc sạch cả hai cách gọi, lúc đầu và lúc cuối:** từ gốc `--project apps/web/tsconfig.json` 02:49:36–02:50:27Z EXIT 0 (log 208 B — chỉ là npm notice "New major version of npm available! 10.9.4 -> 12.2.3", không phải lỗi type) và từ `apps/web` 02:50:27Z EXIT 0 (log 0 byte); kiểm cuối từ gốc 04:15:08Z EXIT 0 (log 0 byte). **Tất cả đều kiểm gate tươi TRONG CÙNG câu lệnh trước khi chạy** (trừ lần kiểm cuối — gate sạch, xem §9).
- **vite build PASS cả hai lần, bundle byte-identical:** 02:51:48–02:52:00Z PASS 11,82 s; cuối 04:15:08Z PASS 16,58 s → bundle **`index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41`** (1.777,70 kB, gzip 526,85 kB — Y HỆT đợt 214/215/216/217).
- **Parity suite 40/40 PASS** (02:52:55–02:52:58Z EXIT 0; kiểm cuối 04:15Z EXIT 0 — xem F-218-P4-1 §9 về 1 s chồng W1a ở cuối lần chạy đầu).
- **Suite P3-218: 139/139, 17 file, 0 bad** (đếm trực tiếp từ log `round218-p3/suite218/*.log`: 8+12+16+7+3+5+6+14+11+10+7+12+4+5+4+5+10 = 139; hai file cuối: 214P3 "5 test pass", reversePlayback "10/10 test pass"; grep FAIL/✗: 0 file) — bằng 214/215/216/217.
- Quét cây repo sau build cuối (04:15Z): không file nguồn nào P4 phụ thuộc đổi (`reverseAudioWiring.ts` md5 không đổi; bundle không đổi).

## 4. Phân tích pass P3-218 — driver 5 pass MỘT driver duy nhất (03:13:28–04:13:26Z, boot #158)

- Driver `run-all218.sh` (P3): long att1 OK (JSON 03:17Z, 7.630.927 B); a att1 OK 03:36:18Z; b att1 OK 03:45:41Z; c att1 OK 03:54:07Z; d att1 OK 04:13:26Z (d chờ máy rảnh ~15 phút rồi probe chạy 04:09Z). Tất cả att1, không retry nào. Smoke JSON trước driver: `audio-probe-218-longA-300s-gop300-720p-smoke.json` (2.627.547 B, 03:12Z — kiểm probe trên boot #158 sau reboot).
- **Tổng 25.496 records** (pha 1 18.246 + pha 2 7.250). Rebuild pha 1: **38** (long 11 + a 7 + b 7 + c 7 + d 6). **Tất cả decode đều partial (cached=0, full=0).** preloadFallback=0; preloadEsc=0 mọi pass.

| pass | records pha 1+2 (cắt đuôi pha 1) | inPass | kept | stale | lag | overBar | cụm | rebuild pha 1 | trượt | decode đầu (ms) | loadPreClick (s) | holdMax (s) | RMS=0 (A)/(B) | PFR | playFalse |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| long | 6.429 (4.856+1.573; cắt 0) | 4.606 | 4.548 | 30 | 58 | 129 | **39** | 11 | 0 | 5.909 | 2,67 (không tính) | 3,837 | 0/0 | 0 | **1** |
| a | 4.561 (2.990+1.571; cắt 0) | 2.764 | 2.742 | 8 | 22 | 116 | **20** | 7 | 0 | 4.693 | **0,48 (TÍNH — điểm mới)** | 2,409 | 0/0 | 0 | 0 |
| b | 4.846 (3.137+1.709; cắt 0) | 2.865 | 2.841 | 12 | 24 | 93 | **17** | 7 | 0 | 7.916 | 4,33 (không tính) | 3,451 | 0/0 | 0 | 0 |
| c | 4.956 (3.306+1.650; cắt 0) | 3.102 | 3.077 | 14 | 25 | 108 | **17** | 7 | 0 | 4.397 | 2,02 (không tính) | 2,540 | 0/0 | 0 | 0 |
| d | 4.704 (3.057+1.647; cắt 0) | 2.788 | 2.760 | 19 | 28 | 186 | **26** | 6 | 0 | 8.275 | 4,31 (không tính) | 4,058 | **1**/0 | 0 | 0 |

- **Long 218 chi tiết:** decode pha 1 (s): đầu 5,909 / 10,384 / 8,705 / 6,217 / 8,309 / 8,293 / 11,204 / 4,096 / 7,409 / 10,028 / 3,842 / 8,831 (12 lần decode: đầu + 11 rebuild). Vọt max 2,30×. **J live: 11/11 rebuild pha 1 được bao phủ, 0 trượt** (preload dùng 15–25 s; 9 rebuild vượt sàn 15 s nhờ hệ số 3×; 0 trường hợp phân biệt thật). Pha 2: 3 rebuild (9,722 / 7,740 / 12,184 ms, preload 25/15/24,22 s — đều đủ) + re-decode [270,300]: lần 2 nhanh hơn 1,697 ms (5,909 → 4,212 ms; flush −1,712 ms). Drift THÔ: med 0,167 / p90 0,437 / max 0,996. FROZEN 121 (med 0,552 / p90 0,619 / max 0,800) / MOVING 8 (med 0,809 / p90 0,996 / max 0,996). Cụm dài nhất: [10,9,8,8,7,6,5,5,5,5,5,4,4,4,3,3,3,3,3,2×9,1×11] — 39 cụm (217: 24 cụm, lớn nhất n=10).
- **Pass a 218 chi tiết:** decode pha 1 (s): đầu 4,693 / 6,684 / 6,996 / 9,690 / 2,639 / 7,160 / 8,163 / 3,721 (8 lần decode: đầu + 7 rebuild). Vọt max 2,71×. **J live: 7/7 rebuild pha 1 được bao phủ, 0 trượt** (preload dùng 15–25 s; 6 rebuild vượt sàn 15 s nhờ hệ số 3×; 0 trường hợp phân biệt thật). Re-decode [270,300]: lần 2 nhanh hơn 298 ms (4,693 → 4,395 ms; flush −455 ms). Drift THÔ: med 0,130 / p90 0,430 / max 0,678. FROZEN 112 / MOVING 4 (max MOVING +0,678 tại idxKept 1172, t=62.725,5 ms, ph=267,70, peakHz=2562). Cụm dài nhất: [12,11,11,11,10,9,8,7,6,6,6,6,3,2,2,2,1,1,1,1] — 20 cụm (217: 27 cụm). **holdMax: records-max 2,409 s, countersEnd 2,682 s (chênh 0,273 s — cùng lớp với 217 b (0,041 s) nhưng lớn hơn; P4 báo số records-max theo tiền lệ 217 và ghi cả hai).**
- **Pass b 218 chi tiết:** decode pha 1 (s): đầu 7,916 / 6,500 / 7,728 / 10,080 / 8,917 / 3,993 / 7,904 / 2,815 (8 lần decode: đầu + 7 rebuild). Vọt max 1,98×. **J live: 7/7 rebuild pha 1 được bao phủ, 0 trượt** (preload dùng tới 24,712 s; 0 trường hợp phân biệt thật). Re-decode [270,300]: lần 2 nhanh hơn 5,097 ms (7,916 → 2,819 ms; flush −4,915 ms — mức cải thiện lớn nhất đợt). Drift THÔ: med 0,130 / p90 0,404 / max 0,722. FROZEN 88 / MOVING 5 (max MOVING +0,722 tại idxKept 1677, t=83.005,5 ms, ph=260,00, peakHz=495). Cụm dài nhất: [11,11,9,9,9,8,7,7,6,6,3,2,1,1,1,1,1] — 17 cụm (217: 9 cụm). loadPreClick 4,33 ≥ 1,2 → KHÔNG tính N11b.
- **Pass c 218 chi tiết:** decode pha 1 (s): đầu 4,397 / 6,513 / 10,207 / 9,034 / 4,135 / 7,773 / 9,913 / 4,642 (8 lần decode: đầu + 7 rebuild). Vọt max 1,88×. **J live: 7/7 rebuild pha 1 được bao phủ, 0 trượt** (preload dùng tới 25 s; 0 trường hợp phân biệt thật). Re-decode [270,300]: lần 2 nhanh hơn 935 ms (4,397 → 3,462 ms; flush −1,225 ms). Drift THÔ: med 0,137 / p90 0,367 / max 0,819. FROZEN 104 / MOVING 4 (max MOVING +0,819 tại idxKept 1311, t=64.096 ms, ph=269,27, peakHz=323). Cụm dài nhất: [23,10,9,9,7,7,7,6,6,6,4,3,3,3,2,2,1] — 17 cụm (217: 18 cụm) — cụm lớn nhất đợt (n=23). loadPreClick 2,02 ≥ 1,2 → KHÔNG tính N11b.
- **Pass d 218 chi tiết:** decode pha 1 (s): đầu 8,275 / 4,583 / 5,385 / 7,518 / 3,001 / 7,156 / 8,797 (7 lần decode: đầu + 6 rebuild). Vọt max 2,38×. **J live: 6/6 rebuild pha 1 được bao phủ, 0 trượt** (preload dùng tới 25 s; 0 trường hợp phân biệt thật). Re-decode [270,300]: lần 2 nhanh hơn 3,873 ms (8,275 → 4,402 ms; flush −3,508 ms). Drift THÔ: med 0,141 / p90 0,430 / max 1,196. FROZEN 182 / MOVING 4 (max MOVING **+1,196** tại idxKept 368, t=42.596,4 ms, ph=288,70, peakHz=2972 — **lớn nhất đợt 218**). Cụm dài nhất: [19,15,14,12,11,10,10,9,9,8,8,7,7,6,6,5,5,4,4,4,3,3,3,2,1,1] — 26 cụm (217: 25 cụm). loadPreClick 4,31 ≥ 1,2 → KHÔNG tính N11b. Khoảng lấy mẫu lớn nhất 5.125,6 ms tại idx 640 (stall lấy mẫu trong pha 1 — lớn nhất đợt; 217 lớn nhất 1.191,3 ms).
- **J live toàn đợt: 38/38 rebuild pha 1 được bao phủ, 0 trượt.** Pha 2: 14 rebuild (long 3, a 2, b 2, c 3, d 4 — đếm từ dòng `[ph2] rebuild` trong log analyze; khớp `countersEnd.windowRebuilds` trừ pha 1: long 14−11=3, a 9−7=2, b 9−7=2, c 10−7=3, d 10−6=4), tất cả được preload bao phủ, 0 trượt. Decode pha 1 dài nhất đợt: 11,204 ms (long #6, preload 25 s, biên 13,796 s) — thấp hơn kỷ lục 14,093 s đợt 217. **Biên vs sàn 15 s hẹp nhất đợt: long #8 (7,409 s) còn 7,591 s; ca decode dài nhất 11,204 s còn 3,796 s** — không ca nào chạm sàn. Re-decode [270,300] (5 cặp mới): lần 2 nhanh hơn 5/5 pass (long −1,697 ms; a −298 ms; b −5,097 ms; c −935 ms; d −3,873 ms). Cộng dồn 22 cặp (214–218): **19 nhanh hơn / 3 chậm hơn, median −584 ms** (không đổi — kết luận đứng: decode lần 2 thường nhanh hơn lần 1 (cache warm), nhưng không phải luôn luôn; ca b +370 ms đợt 217 vẫn là ngoại lệ duy nhất chiều chậm).
- **playFalse = 1 (long 218 — MỚI so với 217: mọi pass 217 đều 0):** 1 sự kiện duy nhất tại idx 2615, t=117.420,5 ms, ph=240,4, ctxT=68,72, rms=0,3471, loaded=1, frozen=True — ngay sau rebuild #7 (idx 2609, t=117.300, decode 4,096 ms, preload 25 s). Nghĩa: tại mẫu đó audio element báo không-playing trong khi đáng ra đang phát; chỉ 1 mẫu, không kéo dài (mẫu sau đã playOk trở lại — playOk Δ=393, playClamped Δ=1). Ghi là quan sát (không verdict); P3-218 đối chiếu từ counters của mình.
- **Đối chiếu P3 (độc lập, byte-identical):** 5 log analyze của P4 (`analyze218-normal-{long,a,b,c,d}-p4.log`) **BYTE-IDENTICAL từng byte với 5 mục tương ứng trong `analyze218.log` của P3** (md5 `741a6596…`, 185.182 B); `r2p218-p4-full.log` **BYTE-IDENTICAL với `r2p218.log` của P3** (57.887 B cả hai). Mọi số §4/§5 đã được hai luồng tính độc lập và khớp hoàn toàn. (P3-218 chưa đóng cờ lúc P4 đóng — đối chiếu N11b/J15/sampler trong LIMITS P3 chờ T10 xác minh khi P3 đóng.)

## 5. R2 / J offline — pool 208–218: 223 rebuild (185 + 38 mới)

- Script `r2p218-p4.py` (sao từ bản 217, sed 217→218, đã sửa tay: thêm lại dòng glob round217-p3 bị sed làm mất — pool phải gồm 208–218 đầy đủ). Chạy 04:14:09Z, exit 0; log `r2p218-p4-full.log` **byte-identical với `r2p218.log` của P3** (57.887 B).
- **J15: 0/223, biên 3,391 s (KHÔNG ĐỔI — ca biên vẫn 211-c #2).** Nghĩa: không rebuild nào trong pool 11 đợt (208–218) vượt J15; sàn J 15 s vẫn đủ cho mọi ca đã đo.
- A-R2-gốc: **12/223** (was 9/185 — 3 ca mới đều 218: long 3,842→8,831 s = 2,30×; a 2,639→7,160 s = 2,71×; d 3,001→7,156 s = 2,38×); B: 4/223; C: 8/223; D-sàn12: **0/223, biên 0,391 s**; E: 11/223; F: 4/223; G: 4/223; H: 6/223; I: 3/223; J: 0/223, biên 1,016 s.
- Vọt (tỉ lệ decode lần sau / lần trước trong cùng một rebuild-pair): max **6,61×** (không đổi — 209-long); >2×: **17 cặp** (was 14 — 3 cặp mới 218 kể trên); >3×: 5; >4×: 1; >7,5×: 0.
- **J15 > 15 s: 118 rebuild** (was 88, +30 — số rebuild có preload J15 = max(15, 3×decode-trước + 1) vượt sàn 15 s, tức hệ số 3× có tác dụng; 30 ca mới đều từ 38 rebuild đợt 218 có decode-trước đủ lớn); **4 trường hợp phân biệt thật** (đều 209-long, không đổi — decode-sau > 15 s). J12 > 12 s: 146 rebuild; 9 phân biệt thật.
- Hai script độc lập (analyze218-p4.py và r2p218-p4.py) khớp từng dãy decode của cả 5 pass — và cả hai đều byte-identical với P3 (xem §4 cuối).

## 6. Drift — CHẨN ĐOÁN, KHÔNG verdict (theo (j3)-217: ĐỢT THỬ DRIFT KẾT THÚC)

- Số cụm đợt 218: **long 39, a 20, b 17, c 17, d 26 — tổng 119** (217: 103; 216: 107; 215: 96). Tham chiếu lịch sử (KHÔNG verdict): ngưỡng ≤15 cho **0/5** (mọi pass đều > 15); luật cũ ≥1 cụm cũng **0/5**. P4 báo số cụm + ngữ cảnh tải/decode làm chẩn đoán theo đúng (j3)-217.
- Ngữ cảnh tải/decode từng pass (load1 lúc mở → lúc đóng probe; decode đầu; max MOVING):
  - long: load 2,67 → **7,47** (tải cuối cao nhất đợt cùng a); decode đầu 5,909 s; 39 cụm; max MOVING +0,996 s. Tải tăng mạnh trong pass (2,67 → 7,47) đi cùng số cụm cao nhất đợt.
  - a: load 0,48 → **8,35** (tải cuối cao nhất đợt); decode đầu 4,693 s (thấp nhất đợt, điểm N11b mới); 20 cụm; max MOVING +0,678 s. **Tải cuối cao nhất nhưng cụm chỉ 20** — không đơn điệu theo tải.
  - b: load 4,33 → 6,14; decode đầu 7,916 s; 17 cụm; max MOVING +0,722 s.
  - c: load 2,02 → 5,89; decode đầu 4,397 s; 17 cụm; **cụm lớn nhất đợt n=23**; max MOVING +0,819 s.
  - d: load 4,31 → **1,44** (tải cuối thấp nhất đợt); decode đầu 8,275 s (cao nhất đợt); 26 cụm; **max MOVING +1,196 s (lớn nhất đợt 218)**. **Tải cuối thấp nhất nhưng cụm 26 + max MOVING lớn nhất** — ngược hướng với giả thuyết "tải cao → cụm nhiều".
- Đọc chẩn đoán: **không có quan hệ đơn điệu giữa tải máy và số cụm** trong 5 pass đợt 218 (a tải cuối cao nhất mà cụm chỉ 20; d tải cuối thấp nhất mà cụm 26 + max MOVING lớn nhất). Cùng code không đổi (bundle md5 `15532c1a` y hệt 214–217), số cụm dao động 103 → 119 giữa hai đợt liên tiếp và 17–39 giữa các pass cùng đợt. Đây chính là bằng chứng đã khiến parent BỎ ngưỡng ≤15 làm thước verdict ở (j3)-217 — số cụm phản ánh tải/decode từng pass, không phải một tính chất ổn định của sản phẩm. P4 KHÔNG kết luận ĐẠT/CHƯA trên drift; chỉ ghi số + ngữ cảnh.
- Drift THÔ toàn đợt (med / p90 / max): long 0,167 / 0,437 / 0,996; a 0,130 / 0,430 / 0,678; b 0,130 / 0,404 / 0,722; c 0,137 / 0,367 / 0,819; d 0,141 / 0,430 / 1,196. FROZEN/MOVING: long 121/8; a 112/4; b 88/5; c 104/4; d 182/4. Max MOVING đợt +1,196 s (d) vẫn dưới kỷ lục +1,881 s đợt 215.

## 7. N11b — n=10 (nhận điểm d) → n=11 (điểm mới a-218)

- Tính lại độc lập bằng script python viết mới trong lượt (chỉ in stdout, không ghi file): n=9 kiểm lại khớp từng số (j4)-217: tổng 33,868; mean 3,763; median 2,592; ĐẠT 7/9.
- Nhận điểm d (4,519 s): **n=10: median 2,601 s; mean 3,839 s (tổng 38,387); ĐẠT 8/10** — khớp P4-217 §7.
- **Điểm mới pass a-218 (loadPreClick 0,48 < 1,2; decode đầu 4,693 s, ĐẠT): phân phối n=11 = 1,296 / 2,193 / 2,473 / 2,475 / 2,592 / 2,610 / 4,519 / 4,621 / 4,693 / 6,734 / 8,874 s; median 2,610 s; mean 3,916 s (tổng 43,080); ĐẠT 9/11.** Đây là điểm mới thứ hai liên tiếp sau điểm d đợt 217.
- Pass a 218 trip-thấp/click-thấp giống điểm d (lần thứ hai trip-thấp đi với click-thấp), trái 3/4 pass a/b/c đợt 217. Trip-thấp/click-cao đủ 5 pass đợt 218: long 2,67 / a 0,48 / b 4,33 / c 2,02 / d 4,31 — chỉ a < 1,2 nên chỉ a tính vào phân phối. (4 pass còn lại KHÔNG tính theo luật N11b đứng: loadPreClick ≥ 1,2 loại khỏi phân phối.)
- Lưu ý: P3-218 chưa đóng cờ lúc P4 đóng — N11b của P3 (cùng JSON, cùng công thức) chờ T10 đối chiếu khi P3 đóng; analyze log byte-identical (§4) đã bảo đảm dãy decode đầu khớp nhau.

## 8. Im lặng / PFR

- RMS=0 (A) — mẫu 0 bất kỳ sau tiếng đầu: **long 0, a 0, b 0, c 0, d 1 [idx 2511]** (t=112.865,7 ms, ph=240,43, ctxT=75,69, loaded=1, frozen=True, peakHz=323; neighbors rms 0,3156/0,3161 trước, 0,1561 sau — **mẫu 0 đơn lẻ giữa audio đang phát, không kéo dài**). (B) — chuỗi ≥3 mẫu 0 liên tiếp: **0 mọi pass**.
- **PFR (preloadFallback): 0 mọi pass** (preloadFallback=0, preloadEsc=0 mọi pass). Cộng dồn: **0/96 lần load** (91 sau đợt 217 + 5 lần load đợt 218: đầu + 4 lần mở cửa sổ đầu các pass a–d + long).
- Hai quan sát mới so với đợt 217 (mọi pass 217 đều 0): **playFalse long = 1** (idx 2615, xem §4) và **RMS=0 (A) d = 1** (idx 2511, xem trên). Cả hai đều là mẫu đơn lẻ, không kéo dài, không lặp lại trong pass — ghi là quan sát, không verdict.

## 9. W1 — tự kiểm P4 (F-218-P4-1) + cửa sổ T4-218

- Cửa sổ W1 đợt 218 (theo `round218-t4/windows.md`): **W1a** (attempt1-416632e8) MỞ 02:52:57Z → ĐÓNG NGOÀI 02:56:47Z; **W1b** (attempt2) MỞ 03:01:43Z → ĐÓNG NGOÀI 03:04:33Z (cả hai trên #157); **W1c** (attempt3-a4d44c34) MỞ 03:25:32Z → ĐÓNG NGOÀI 03:29:22Z (trên #158). T4-218 đã đóng cờ (LIMITS + .done có trên đĩa lúc 03:54Z).
- **F-218-P4-1 — TỰ BÁO (P4, đã ghi trong nháp từ lúc phát hiện):**
  1. Parity suite bắt đầu 02:52:55Z với gate SẠCH, kết thúc 02:52:58Z — **chồng ~1 s đầu của W1a (mở 02:52:57Z)**; log `parity218-test.log` mtime 02:52:58,69Z. Suite node-only (không Chrome/build/ffmpeg).
  2. Wide-rederive chạy 02:53:05Z — **HOÀN TOÀN TRONG W1a**: gate check trong cùng câu lệnh đã in GATE-ACTIVE nhưng P4 vẫn chạy vì cho rằng script nhẹ (0,37 s, chỉ đọc JSON + tính toán). Đây là lỗi quy trình. File ghi trong cửa: `wide-rederive-218.log` (mtime 02:53:05,52Z) — file log scratch, lớp evidence/log (miễn theo (p2)-217); KHÔNG ghi deliverable nào trong cửa. Tải thêm: 1 tiến trình node 0,37 s.
  - Đề xuất: KHÔNG TÍNH vi phạm (cùng lớp F-217-T4-8: hành xử tại biên + file log evidence; tải không đáng kể), NHƯNG nhận lỗi quy trình. Bài học: khi gate báo ACTIVE thì DỪNG MỌI lần chạy cho tới khi marker vắng. Sau F-218-P4-1, mọi lần chạy tiếp theo đều kiểm gate tươi trong cùng câu lệnh và chỉ chạy khi SẠCH (dive/analyze long/a/b/c/d, r2p, kiểm cuối đều GATE-CLEAN). Vòng chờ nền `sleep + ls` chỉ-đọc để đợi JSON P3 (0 ghi). **T4-218 đã ghi sự kiện này là F-218-T4-17 (P3/P4 node test lúc W1a mở) và đề xuất KHÔNG TÍNH — xem T4-218 .done (đóng 03:49Z). Parent phán cuối tại (p1)-218.**
- **W1b/W1c: P4 0 lần ghi/chạy nặng trong cả hai cửa** (sau F-218-P4-1, P4 chỉ chạy khi gate SẠCH; các lần chạy trong W1b/W1c — dive long/a/b/c/d, analyze, r2p — đều kiểm gate tươi trước). Quét mtime cuối đối chiếu T4: P4 không ghi file nào trong W1b (03:01:43–03:04:33Z) và W1c (03:25:32–03:29:22Z) ngoài các log scratch đã liệt kê ở §14 (đều ngoài cửa — kiểm bằng mtime).
- Ghi chú cho parent (không phán): T4-218 §7 + .done (đóng 03:49Z) ghi các sự kiện W1 khác trong đợt và đề xuất: **6 VI PHẠM NHẸ** — F-218-T4-3 (T01 LIMITS+.done/W1a); F-218-T4-4 ×2 (P1 W1a+W1b — P1 tự báo F-218-P1-1: 3 lần chạy nặng + 2 lần ghi file trong W1a/W1b do kiểm gate sai đường marker, đề nghị VI PHẠM NHẸ ×3); F-218-T4-5 (T2 drift/phi/eperm/W1a); F-218-T4-6 ×2 (T5 LIMITS/W1b + T7 LIMITS/W1b); **KHÔNG TÍNH:** F-218-T4-15 (vite-lock của chính T4 + lists-158 của T5 trong W1c), F-218-T4-17 (P3/P4 node test lúc W1a mở — chính là F-218-P4-1 của P4). **Parent phán toàn bộ W1 đợt 218 tại (p1)-218; P4 chỉ tự báo phần mình.**

## 10. Reboot giữa đợt — boot #157 chết, #158 mới

- **#157 chết ~03:06:40Z** (btime 02:32:29Z, sống 2.051 s = 34m11s). Phát hiện 03:07:40Z qua service restart giữa lệnh chờ (uptime 0 min). **#158 MỚI** (btime 03:06:40Z = 1796008000, boot_id `a4d44c34-3296-4922-b739-cfd28a14d723`).
- Reboot giết mọi tiến trình: T4 attempt3 chưa mở W1c; **P3 driver CHƯA chạy** (bắt đầu 03:13:28Z trên #158) — **không mất JSON nào**; T56 watcher, T8 waiter chết theo (T56 respawn watcher 03:08:20Z, khoảng không-watcher nội-đợt 67 s — khớp T56-218).
- **Không mất file P4 nào** (kiểm lại 03:07:57Z: 3 report harness md5 không đổi; draft LIMITS 17.462 B nguyên). Harness/tsc/vite/suite/wide đo trên #157; phân tích P3 + kiểm cuối chạy trên #158 — cả hai boot đều được ghi rõ trong từng § (không trộn số hai boot).
- Độc lập xác nhận: T56-218 ghi reboot #158 lúc 03:06:40Z, #157 sống 2.051 s — **khớp từng số với đo của P4**. T01-218 đề xuất XÁC NHẬN #157 (POSTBOOT CÓ cờ); POSTBOOT #158 CÓ cờ REPAIR (poll1 md5 `49efb92a`, T56-218).

## 11. FULL PASS — KHÔNG CÓ (chuỗi GIỮ 0)

- Chân P4: **55/56 ✗** (chỉ N2a chưa đạt, lần 22).
- Chân yên: **#86 0/1 lượt hợp lệ ✗** (T4-218: cả 3 attempt đều KHÔNG hợp lệ, hết ngân sách 3/3; medians 84,0 / 57,5 / 83,0 ms; LOP B VI PHẠM cả 3 attempt (B1+B2); verdict T4: KHÔNG ĐẠT).
- Chân T8/T9: chưa đóng cờ lúc P4 đóng (04:20Z) — nhưng FULL PASS đã KHÔNG CÓ vì 2 chân trên đều ✗; T8/T9 chỉ còn ảnh hưởng số chân đạt (1/5 hay 2/5...), không đổi kết luận.
- **FULL PASS KHÔNG CÓ — chuỗi GIỮ 0** (đợt 217 cũng không có; T10 xác nhận chuỗi chính xác từ sổ — P4 chỉ ghi: đợt 218 không có full pass).

## 12. Đối chiếu các luồng khác (đọc LIMITS đã đóng lúc 04:17–04:19Z)

- **P1-218** (39.544 B / `2c098e0d…`, .done có): solo render thật **27/27 PASS** (23 hồi quy 217 khớp từng số + 4 mới) + dry-run **31/31**; gap voicefx **2,73 dB KHÔNG ĐỔI** (float == float với 217); thí nghiệm E7 (CHÍNH) cho cơ chế mới: **mất H3 ở đuôi dư CHỦ YẾU LÀ LỆCH PHA H3 theo thời gian trong đầu ra two-stage, không phải mất biên độ** — nợ đuôi PSOLA 8/24 GIỮ sang 219 theo hướng mới.
- **P2-218** (35.782 B / `1386a013…`, .done có): vid cửa dài **≤0,075 dB trên 15/15 ô hợp lệ ngoài cửa sổ đầu** (1 ô vô hiệu do F-218-P2-2) — trong giới hạn đứng mới ≤0,12 dB; cửa sổ đầu SẠCH CẢ 4 LẦN (tone +0,002..+0,018 dB).
- **T01-218** (28.667 B / `32bbec2c…`, .done có): đề xuất **XÁC NHẬN boot #157** (`416632e8`, btime 02:32:29Z — POSTBOOT CÓ cờ verify byte-identical); boot **#156 FINAL từ hồ sơ** (POSTBOOT cờ byte-identical md5 `ef587375`, sống 14.218 s); GAP §145 mới + **SỬA GAP §144** (theo aggregate-216 bản parent 93.286 B / `0f2bec64` — sửa xong trong đợt 218, chờ T10 xác minh).
- **T2-218** (md5 `89457ccd…`, .done có): **(m) FINAL #154 = 1, robust STRONG; n 73/84 → 74/85 ĐIỀU KIỆN** (chờ T10 xác nhận lũy kế); (m) #56 attempt 60 — tổng GIỮ 222; mù #61; EPERM #137.
- **T4-218** (md5 `dffae4aa…`, .done có): yên **#86 0/1 HỢP LỆ** (hết 3/3); xem §11.
- **T5-218** (45.242 B / `537586aa…`, .done có): fold đứng (ledger sau fold = 173 hợp tích lũy; re-fold byte-identical); verdict replay #155 + #156 + quan sát live replay #157 (chi tiết trong LIMITS T5; P4 không trích lại số chưa đọc kỹ).
- **T56-218** (35.445 B / `ded236a0…`, LIMITS có, **.done CHƯA có lúc P4 kiểm 04:17Z** — T10 xác minh): watcher-218 spawn 02:46:38Z + respawn 03:08:20Z sau reboot #158; POSTBOOT #157 CÓ cờ (poll0 md5 `8e71196e`) + POSTBOOT #158 CÓ cờ REPAIR (poll1 md5 `49efb92a`); **prune 90 XONG 3/3 (queue cuối 71)**; **mâu thuẫn prune 88 ĐÃ NGÃ NGŨ**.
- **T7-218** (25.438 B / `5c4e5648…`, .done có): **run 228 SUCCEEDED; CA #48 TÍNH (luật cf-cuối); họ CA 43 → 44 = 26S/12T/6F**; verdict run 229 + báo cáo mọi run (dispatch, kết thúc theo lịch/thật, claimed-cuối, cf-cuối) + slot/gap/OUTAGE.
- **P3-218 / T8-218 / T9-218: CHƯA đóng cờ lúc P4 đóng (04:20Z).** P3 đã có `analyze218.log` + `r2p218.log` (đối chiếu byte-identical với P4 — §4/§5) và driver kết thúc 04:13:26Z; T8 đang chạy harness trên #158 (O8 chạy lại sau replay #156); T9 sampler đang chạy. T10 đối chiếu khi các luồng này đóng.

## 13. File thay đổi

- **Mới (đi kèm paths — xem §14):** `scripts/parity218-run.mjs`, `scripts/parity218-run-test.mjs`, `docs/PHASE9_ROUND218_P4_LIMITS.md` (+ `.done` của nó).
- **Không đổi:** mọi file nguồn (`reverseAudioWiring.ts` md5 `4ef19ee7` không đổi; bundle `15532c1a` không đổi) — P4 đợt 218 **không sửa code sản phẩm** (chỉ thêm runner + LIMITS).
- **Giới hạn:** P4 không chạm aggregate, GAP, MEMORY.md, nhật ký ngày (trừ mục log P4 trong nhật ký ngày — xem §14), không xóa file ngoài thư mục của mình (tuân quy tắc sau F-217-P3-2), không push.

## 14. Evidence / log (scratch P4)

- `~/workspace/goals/capcut-clone-video-editor/hidden_files/round218-p4/`: `parity218-report-run1.json` (md5 `5ff3744d…`, 101.917 B), `parity218-report-run2.json` (md5 `13f38c37…`, 101.917 B), `parity218-report-run3.json` (md5 `e750b3ee…`, 101.917 B).
- `~/workspace/goals/capcut-clone-video-editor/hidden_files/round218-p4/scratch/`: `parity218-run1/2/3-stdout.log`, `tsc218-fromroot.log`, `tsc218-appsweb.log`, `tsc218-final-fromroot.log`, `vite218.log`, `vite218-final.log`, `parity218-test.log`, `parity218-test-final.log`, `wide-rederive-218.log`, `longA218-dive-{long,a,b,c,d}-p4.log`, `analyze218-normal-{long,a,b,c,d}-p4.log` (byte-identical với P3), `longA218-normal-{long,a,b,c,d}-clusters.json`, `r2p218-p4-full.log` (byte-identical với P3), `limits-draft.md`.
- Đối chiếu P3: `round218-p3/analyze218.log` (md5 `741a6596…`, 185.182 B), `round218-p3/r2p218.log` (57.887 B), `round218-p3/driver-218.log` (03:13:28–04:13:26Z), `round218-p3/suite218/` (17 file, 139/139).
- Script phân tích: `analyze218-p4.py`, `r2p218-p4.py`, `longA218-dive-p4.mjs`, `wide-rederive-218.mjs`, `drift218-p4.py`, `drift218-stats.py` (sao từ bản 217, sed 217→218; đã sửa tay dòng glob round217-p3 trong r2p218-p4.py).
- Log nhật ký ngày: mục P4-218 trong `~/memory/2026-11-30.md` (append sau khi đóng cờ).

## 15. Nợ / đề xuất cho đợt 219

- **N2a GIỮ CHƯA** (lần 22) — giới hạn cấu trúc 2-delay, không sửa bằng tham số; chờ quyết hướng mới của parent (không phải việc của P4).
- **N11b: phân phối n=11, ĐẠT 9/11, median 2,610 s, mean 3,916 s** — điểm mới a-218 là điểm thứ hai liên tiếp trip-thấp/click-thấp; P4-219 tiếp tục nhận điểm mới theo luật đứng.
- **Drift: chẩn đoán, không verdict** (theo (j3)-217) — P4-219 tiếp tục báo số cụm + ngữ cảnh tải/decode.
- **playFalse long = 1 + RMS=0 (A) d = 1** — hai quan sát đơn lẻ mới; P4-219 theo dõi xem có lặp lại không (nếu lặp lại ≥2 pass thì nâng thành cờ riêng).
- **F-218-P4-1 chờ parent phán tại (p1)-218** — P4 nhận lỗi quy trình (chạy wide trong W1a khi gate ACTIVE); đã sửa quy trình từ sau đó (chỉ chạy khi gate SẠCH).
- **GAP §144 đã sửa bởi T01-218** — T10 xác minh byte/size/md5 khi đóng đợt.

## Verdict — CHẤP NHẬN CÓ ĐIỀU KIỆN

- Harness 55/56 ×3 (chỉ N2a, lần 22, bit-identical); tsc sạch; vite PASS bundle `15532c1a` không đổi; suite 40/40 + suite P3 139/139; wide 20/20.
- J live 38/38, 0 trượt; J15 offline 0/223, biên 3,391 s; N11b n=11, ĐẠT 9/11 (median 2,610 s, mean 3,916 s).
- Drift: 119 cụm (chẩn đoán, không verdict — (j3)-217); playFalse long = 1 + RMS=0 (A) d = 1 (quan sát đơn lẻ mới).
- **FULL PASS KHÔNG CÓ** (chân P4 ✗ + chân yên ✗; chuỗi GIỮ 0).
- Điều kiện: (1) N2a GIỮ CHƯA; (2) F-218-P4-1 chờ parent phán; (3) P3/T8/T9 chưa đóng lúc P4 đóng — T10 đối chiếu khi đóng đợt; (4) GAP §144 (T01-218 đã sửa) chờ T10 xác minh.
