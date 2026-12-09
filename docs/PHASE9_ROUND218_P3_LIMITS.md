# PHASE9_ROUND218_P3_LIMITS.md — P3 (REVERSE/J15): J15 + sampler v2 + N11b + F-217-P3-9

**Đợt 218 — Editing Core, đợt thứ 28 theo hướng mới (Audio Mixer). Mở lượt cron 09:35 +07 30/11/2026, run 230.**
**Boot: #157 (btime 02:32:29Z) → #158 (btime 03:06:40Z, boot_id `a4d44c34-3296-4922-b739-cfd28a14d723`).**
**Đóng: 04:32Z 30/11/2026 (trước hạn cờ ~05:00Z; hạn cứng 05:35:51Z).**
**Bundle: `index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41` — KHÔNG ĐỔI từ đợt 214.**
**Sàn J15: 15 s + hệ số 3× GIỮ NGUYÊN (theo (o2)-217). `REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC = 15` (dòng 123 `apps/web/src/lib/reverseAudioWiring.ts`).**

**VERDICT: CHẤP NHẬN CÓ ĐIỀU KIỆN** — J15 giữ vững (live 38/38, offline 0/223, biên không đổi 3,391 s); N11b n=11 ĐẠT 9/11; sampler v2: nodeCpu CHẾT (r=−0,088) — ứng viên 217 là artefact; drift chỉ chẩn đoán (theo (j3)-217). Hai artefact đơn mẫu mới (playFalse=1 ở long, 1 mẫu rms=0 ở d) — ghi nợ theo dõi, không phải lỗi sản phẩm. Điều kiện: (a) luật phối hợp đo decode gửi điều phối (F-217-P3-9); (b) theo dõi playFalse/rms=0 đơn mẫu ở 219.

## §1. Kết quả chính (tóm tắt)

| Chỉ số | Đợt 218 | Đợt 217 | Ghi chú |
|---|---|---|---|
| J live (rebuild pha 1 được sàn bao phủ) | **38/38, 0 trượt** | 35/35 | long 11, a 7, b 7, c 7, d 6 |
| J15 offline (pool 208–218) | **0/223 trượt** | 0/185 | biên nhỏ nhất khi ĐỦ = 3,391 s (KHÔNG ĐỔI) |
| Decode pha 1 dài nhất | 11,204 s (long #6) | 14,093 s (long #0) | không còn kỷ lục mới |
| Decode pha 2 dài nhất | 12,184 s (long #14) | 17,159 s | thấp hơn 217 |
| N11b (loadPreClick < 1,2) | **n=11, median 2,610 s, mean 3,916 s, ĐẠT 9/11** | n=10, 2,601 / 3,839, 8/10 | điểm mới a-218: 4,693 s (boot #158) |
| Sampler v2 Pearson (218, n=62) | nodeCpu **−0,088 (CHẾT)**, chromeCpu −0,236, iowait +0,131, dstate +0,335 | nodeCpu +0,651 (n=59) | ứng viên 217 không tái hiện |
| Flush chậm (≥6 s) | **35/62 decode (56%)** | 28/59 (47%) | đợt chậm nhất về flush — mọi pass đều chậm |
| RMS=0 sau tiếng đầu (pha 1) | (A)=0 ở 4/5 pass; **d có 1 mẫu đơn lẻ** | (A)=0 cả 5 pass | d idx 2511 — artefact biên rebuild, xem §11 |
| PFR | **0/96 lần load** (cộng dồn) | 0/91 | 5 lần load mới, 0 partial fail |
| playFalse | **long Δ=1** (mới); a/b/c/d = 0 | 0 cả 5 pass | xem §11 |
| Drift clusters (chẩn đoán, KHÔNG verdict) | long 39, a 20, b 17, c 17, d 26 (tổng 119) | long 24, a 27, b 9, c 18, d 25 (103) | long 39 là cao nhất từ trước tới nay |
| RE-DECODE [270,300] lần 2 nhanh hơn | **5/5** (median −1,697 s) | 4/5 | cộng dồn 10 cặp: 9/10, median −1,175 s |
| tsc / suite | **0 lỗi** / **139/139 PASS** | 0 / 139/139 | tsc + suite trên boot #157 |
| Smoke | PASS (03:12Z, #158) | PASS | decode đầu 9,815 s (tải cao sau reboot) |
| Driver | **5/5 pass OK ngay lần 1** | 5/5 | không pass nào bị W1 hủy |

## §2. J15 live — 5 pass, 38 rebuild pha 1, 0 trượt

Driver chạy 03:13:28–04:13:26Z, toàn bộ trên boot #158. Long (150 s) + a/b/c/d (90 s), mỗi pass 1 attempt (att1), không retry.

| Pass | Click (loadPreClick) | Decode đầu (flush) | Rebuild pha 1 (max) | Rebuild pha 2 (max) | Biên hẹp nhất pha 1 | RMS=0 (A) | playFalse |
|---|---|---|---|---|---|---|---|
| long | 2,67 | 5,909 s (5,302) | 11 (11,204 s) | 3 (12,184 s) | **6,169 s** (#11: 8,831 s vs preload 15 s) | 0 | **1** |
| a | **0,48** | 4,693 s (4,036) | 7 (9,690 s) | 2 (10,945 s) | 7,842 s | 0 | 0 |
| b | 4,33 | 7,916 s (7,115) | 7 (10,080 s) | 2 (5,643 s) | 7,096 s | 0 | 0 |
| c | 2,02 | 4,397 s (3,809) | 7 (10,207 s) | 3 (8,363 s) | 7,227 s | 0 | 0 |
| d | 4,31 | 8,275 s (7,204) | 6 (8,797 s) | 4 (8,999 s) | 8,483 s | **1 mẫu** | 0 |

- Tất cả 38 rebuild pha 1 đều có decode ≤ preload (sàn 15 s hoặc 3×+1 vượt sàn). 0 trường hợp phân biệt (decode sau > 15 s).
- Pha 2: 14 rebuild + 5 redecode, tất cả được bao phủ (preload 15–25 s). Rede-code [270,300] lần 2: long 4,212 s (lần 1: 5,909 s), a 4,395 (4,693), b 2,819 (7,916), c 3,462 (4,397), d 4,402 (8,275) — lần 2 nhanh hơn ở cả 5 pass.
- Biên hẹp nhất pha 1 đợt này 6,169 s — gần như bằng đợt 217 (6,195 s). Sàn 15 s vẫn còn dư ≥ 6 s ở mọi rebuild.
- Ghi chú: pass d chạy best-effort (hết 900 s chờ, load1=2,45 lúc 04:08:53Z — không trip được); a/b/c trip đúng (giữ 3 lần < 1,2/< 2,0 rồi kiểm lại trước chạy).

## §3. J15 offline — pool 208–218 (223 rebuild)

`r2p218.py` trên 45 file JSON (pool 208–218, 223 rebuild):

| Ứng viên | Trượt | Biên nhỏ nhất khi ĐỦ |
|---|---|---|
| A-R2-gốc | 12/223 | 0,188 s |
| B-2max3+1 | 4/223 | 0,453 s |
| C-2med3+1 | 8/223 | 0,703 s |
| D-sàn12 | 0/223 | 0,391 s |
| E-sàn75pct-max | 11/223 | 0,107 s |
| F-2max5+1 | 4/223 | 0,453 s |
| G-B+sàn75pct | 4/223 | 0,453 s |
| H-2.5x+1 | 6/223 | 0,438 s |
| I-3x+1 | 3/223 | 0,226 s |
| J-max(12,3x+1) | 0/223 | 1,016 s |
| **J15-max(15,3x+1)** | **0/223** | **3,391 s (KHÔNG ĐỔI từ 217)** |

- Vọt decode sau/trước (223 cặp kề): max **6,61×** (không đổi — 213-a #2: 1,013 s → 6,691 s); >2×: 17 cặp; >3×: 5; >4×: 1; **>7,5×: 0** (vạch cảnh báo (o2)-213 chưa chạm).
- J15 > 15 s: **118 rebuild** (88 trước 218 + 30 mới); 4 trường hợp phân biệt thật (decode sau > 15 s) — KHÔNG ĐỔI, vẫn chỉ 4 trường hợp của 209-long.
- Baseline `r2p218.py` trên pool 208–217 tái hiện đúng 217 (88 rebuild J15 > 15 s, 0/185) trước khi chạy pool mới — script đã kiểm chứng.

## §4. N11b — n=10 → n=11 (ghi n=11 từ đầu, theo (j4)-217)

Điểm mới duy nhất đợt 218: **pass a, boot #158, loadPreClick 0,48, decode đầu 4,693 s** (trip 03:31:39, giữ 3 lần, kiểm lại 03:32:11 load1=0,57 → launch; click 0,48). Các pass khác không đủ điều kiện: b trip 0,43 → click 4,33; c trip 0,38 → click 2,02 (trip-thấp/click-cao tiếp diễn 2/3 pass trip được); d best-effort (click 4,31); long không tính.

Phân phối n=11 (s): 1,296 / 2,193 / 2,473 / 2,475 / 2,592 / **2,610** / 4,519 / 4,621 / 4,693 / 6,734 / 8,874.
**Median 2,610 s; mean 3,916 s; ĐẠT 9/11** (≤ 5 s; chỉ 6,734 s và 8,874 s trượt).

- So với n=10 (median 2,601, mean 3,839, 8/10): median +0,009 s, mean +0,077 s — điểm mới 4,693 s kéo mean lên nhẹ, median gần như đứng yên.
- Boot từng điểm: điểm mới a-218 trên **boot #158**. 10 điểm cũ (đợt 210–217) — LIMITS-217 không ghi boot từng điểm và JSON không mang trường boot, nên không xác định được boot cũ từ hồ sơ; ghi rõ ở đây để 219 bổ sung (P3-219 ghi boot vào JSON decode đầu).
- Mẫu trip-thấp/click-cao: a là điểm thứ hai liên tiếp trip VÀ click đều thấp (sau d-217: trip 0,36 → click 0,34). b/c cho thấy khoảng trống launch→click (~15–20 s, Chrome khởi động) vẫn đẩy load lên 2–4,3 dù đã trip ở 0,4.

## §5. Sampler v2 — nodeCpu CHẾT; iowait vẫn chết; không biến nào giải thích flush chậm đợt 218

Sampler chạy cùng mỗi pass (long 66 mẫu, a 50, b 50, c 50, d 52; decode 218 có sampler n=62). Pearson flush~X (chỉ 218):

| Biến | r (218, n=62) | r (217, n=59) | r (216, n=21) | Kết luận |
|---|---|---|---|---|
| chromeCpu | −0,236 | −0,579 | −0,331 | âm ổn định nhưng biên độ dao động — không phải luật |
| **nodeCpu** | **−0,088** | **+0,651** | +0,190 | **CHẾT — ứng viên 217 là artefact của điều kiện riêng đợt 217** |
| iowait | +0,131 | +0,029 | — | chết (đã chết từ 217) |
| steal | +0,076 | — | — | không |
| busy | +0,216 | — | — | yếu |
| dstate | +0,335 | +0,168 | — | lớn nhất đợt này nhưng không ổn định qua 2 đợt — chưa ứng viên |
| disk-await | −0,018 | — | — | không |
| disk-util | +0,051 | — | — | không |

- **Bằng chứng nodeCpu chết:** trong 35 decode chậm (flush ≥ 6 s) của 218, nodeCpu chỉ **0,4–0,7%** (a: 0,4–0,7; long pha 2: 0,5–0,6) — gần như bằng 0 — trong khi flush vẫn 6,1–11,4 s. ChromeCpu lúc đó **99–137%** (cao). Cơ chế 217 ("node đốt CPU làm Chrome đói") KHÔNG tái hiện: 218 chậm mà Chrome vẫn được cấp CPU đầy đủ.
- Flush pool 208–218 (n=273): lần đầu med 3,524 s / mean 3,849 / max 12,685; rebuild pha 1 med 4,199 / mean 4,735 / max 12,506; re-decode pha 2 (218) n=22 med 2,503 / mean 3,374 / max 11,486; tất cả pha 1 n=195 med 4,024 / mean 4,613 / max 12,685. flush~load1 r=+0,230; flush~cpu r=+0,373 (gần như 217: +0,291 / +0,339).
- **Đợt 218 là đợt chậm nhất về flush:** 35/62 decode ≥ 6 s (56%, so với 47% đợt 217) — và chậm ĐỀU ở cả 5 pass (a 6,6–9,7 s; b 7,7–10,1 s; c 7,8–10,2 s; d 7,2–9,0 s; long 6,2–12,2 s), không chỉ pass long. Không biến sampler nào giải thích được (mọi |r| ≤ 0,335). Flush/tổng decode med 0,86 — flush vẫn chiếm áp đảo thời gian decode.
- Demux > 900 ms: 15 lần cộng dồn (+3 mới, đều long-218: 963 / 951 / 993 ms).
- Bài học (o2)-217 được xác nhận: ứng viên cần n≥50 VÀ ≥3 pass — nodeCpu qua 3 pass (+0,190 / +0,651 / −0,088) KHÔNG giữ được. **Sampler v2 tiếp tục chạy nền ở 219 (để theo dõi dstate/busy), nhưng nodeCpu và iowait chính thức loại khỏi danh sách ứng viên.**

## §6. Drift clusters — CHỈ CHẨN ĐOÁN, KHÔNG VERDICT (theo (j3)-217)

Đợt thử drift đã kết thúc đợt 217: bỏ ngưỡng ≤15 cụm/pass làm thước verdict; luật cũ (≥1 cụm = CHƯA) cũng nghỉ. Số cụm dưới đây chỉ là chẩn đoán, kèm tải/decode.

| Pass | Cụm (218) | Cụm (217) | Bối cảnh tải/decode |
|---|---|---|---|
| long | **39** | 24 | cao nhất từ trước tới nay (215-long: 30, 216/217-long: 24); flush med ~8,3 s; load1 lúc decode 0,8–7,2 |
| a | 20 | 27 | decode đầu 4,693 s (load thấp 0,48) |
| b | 17 | 9 | decode đầu 7,916 s |
| c | 17 | 18 | decode đầu 4,397 s |
| d | 26 | 25 | decode đầu 8,275 s; best-effort |
| **Tổng** | **119** | 103 | bundle md5 y hệt 214–217 (`15532c1a`) — code không đổi, số cụm dao động theo tải máy |

## §7. Re-decode pha 2

- [270,300] cùng trang: 218 **5/5 nhanh hơn** (chênh tổng: long −1.697 s, a −0,298 s, b −5,097 s, c −0,935 s, d −3,873 s; median −1,697 s). Cộng dồn 217+218: **10 cặp, 9/10 nhanh hơn, median −1,175 s, mean −1,684 s** (cặp chậm duy nhất: 217, +0,400 s). Chênh flush lần 2 − lần 1: long −1.712 s, a −0,455 s, b −4.915 s, c −1,225 s, d −3,508 s — lần 2 nhanh chủ yếu nhờ flush giảm.
- Pha 2 rebuilds: long 3 (9,722 / 7,740 / 12,184 s), a 2 (8,030 / 10,945), b 2 (5,643 / 4,042), c 3 (6,857 / 8,363 / 4,839), d 4 (3,303 / 7,216 / 8,999 / 2,663) — tất cả được preload 15–25 s bao phủ.

## §8. F-217-P3-9 — xác định vite trong pass long đợt 217 (21:06–21:12Z 29/11)

Đối chiếu log các luồng (bằng chứng đầy đủ: `hidden_files/round218-p3/f-217-p3-9-evidence.md`).

**Kết luận 1 — giả thuyết "vite" BỊ BÁC đối với cửa sổ decode:** không có vite dev server nào chồng lên bất kỳ decode nào của P3 (mọi decode kết thúc trước 21:10:49Z).
- Vite preview của P2 (port 5193, pid 215850 + esbuild 215858 + Chrome 215872): còn sống ở snapshot ps 21:05:50Z, nhưng `pan217d-results.json` mtime 21:06:05 → vite bị kill ngay sau đó; sampler 21:06:15 cho thấy node count=2 (chỉ probe P3 + frames217nonotch của P1) → vite ĐÃ CHẾT trước khi probe P3 khởi động (21:06:15) và decode đầu (21:06:41). **Được minh oan.**
- Vite build của P2 (`npm exec vite build`, pid 219641 + node 219671 52–58% + esbuild 219697): gate 21:11:25, build 19,40 s, xong ~21:11:44–55 (khớp spike T9 21:11:39/44/49 + sampler 21:11:40/45/50). Xảy ra SAU decode cuối (21:10:49) và sau khi Chrome bị kill (21:11:07). Không ảnh hưởng decode nào. Đây là burst duy nhất có dạng vite trong cửa sổ, nhưng nằm ngoài cửa sổ decode.
- P4 vite: chỉ `vite build` (21:01:57, 34,59 s; cuối 22:27:02) — không dev server; P4 idle 21:06–22:18Z. Được minh oan.
- T8 vite: harness 22:13:57Z trở đi; T4 vite (port 5187): bắt đầu với attempt1 lúc W1a 21:27:11Z. Được minh oan.

**Kết luận 2 — cơ chế "luồng khác đốt CPU làm chậm decode của P3" ĐƯỢC XÁC NHẬN về bản chất, nhưng nhãn "vite" là SAI.** CPU đốt thật trong cửa sổ decode (sampler v2 mẫu 5 s + T9 `b2-spikes.log` + T4 `blockers-ps-13.txt` snapshot 21:05:50Z kèm cmdline đầy đủ):
- Burst A (21:06:09–59): pid 216429 MainThread 31–65% + pid 216197/216932 `strings` 20–42%. 216197 = **`strings /opt/hatch/bin/hatch`** (CHỨNG MINH bằng ps snapshot: `216197 216195 00:05 strings strings /opt/hatch/bin/hatch`; điều tra runtime T7-217, T7 LIMITS §78–79; 216932 = `strings` thứ hai cùng bash). 216429 = P1 `node scratch/frames217nonotch.mjs` (suy luận MẠNH: P1 &&-chain gate 21:05:19, frames217.mjs pid 215831 trong snapshot, frames217.json 21:06:09,7 → frames217nonotch.mjs bắt đầu ~21:06:09 → frames217-nonotch.json 21:06:59,3; pid 216429 xuất hiện 21:06:09 ở T9 với 58,3%, biến mất sau 21:06:55). Chồng lên decode đầu (14,093 s) + rebuild #1.
- Burst B (21:09:35–21:11:15): pid **218205 MainThread ổn định 33–51%** + pid 218179 `npm exec tsc --` ~2% (= tsc của P2, gate 21:09:02, ~114 s → kết thúc ~21:10:56; P2 LIMITS dòng 304/355 — chắc chắn). 218205 chồng lên các decode CHẬM NHẤT (#10 13,404 s, #11 pha 2 12,937 s, redecode 13,066 s, #12 11,375 s, #13 17,159 s). Chủ sở hữu KHÔNG chứng minh được bằng cmdline (không còn ps snapshot nào có cmdline cho 21:09–21:11; log T9 chỉ có comm 15 ký tự). Loại trừ (P2 đã tính; P4 idle; T8 đang chờ; T4 polling; T2 chỉ python, gate 21:10:56; T7 strings xong ~21:06:5x; T9 sampler; T5/T56/T01/T10 không có việc node) → ứng viên hàng đầu là **P1** (kfvol probe gate 21:09:00/21:09:17 → regression 21-spec gate 21:10:18) — cần P1/T10 xác nhận; báo cáo đúng mức tin cậy.
- Burst C (21:10:18–21:12:01): regression 21-spec của P1 — node ngắn hạn (218511/218526/218691/218779/218897) + ffmpeg/ffprobe (219758/219768/219829/219839/219921/219935) + `out/*.mp4/.wav` ghi 21:11:22–21:12:01 + spec.json 21:11:17–21:12:00 (`measure217.mjs` render từng spec qua render.js + đo RMS). Chồng lên rebuild #12/#13.
- Hatch daemon (pid 706) chạy 14–41% ở MỌI mẫu — hạ tầng runtime, không phải luồng sản phẩm.
- ChromeCpu của P3 trong cửa sổ chỉ 51–72% trong khi node khác đốt 34–51% + hatch ~20% trên VM 1,5 vCPU chia sẻ; decode chậm nhất tụ đúng lúc 218205 chạy.

**Đề xuất luật phối hợp (để điều phối/parent quyết, P3 không tự quyết):** cấm MỌI việc nặng (node render/measure, tsc, vite build, ffmpeg/ffprobe, strings/grep pipeline) trong lúc một luồng khác đang đo decode — hoặc chỉ đo khi máy thật sự rảnh (load1 < 1,2 giữ 3× + kiểm lại ngay trước khi chạy, như phương pháp N11b); vite dev server chỉ là một trường hợp riêng của luật chung này. Cơ chế đề xuất: luồng đang đo đặt file cờ/khóa (vd `DECODE-MEASURING`) trước pass; các luồng khác kiểm tra trước việc nặng.

## §9. Boot #157 → #158 — reboot giữa đợt, P3 không mất phép đo nào

- Mở đợt 02:36–02:37Z: **boot #157 MỚI** (btime 02:32:29Z, boot_id `416632e8-6103-4a26-bf27-526dc32bf33e`); #156 chết ~02:32:29Z.
- **Reboot lần 2 ~03:06:40Z → boot #158** (btime 1796008000, boot_id `a4d44c34-3296-4922-b739-cfd28a14d723`); #157 sống 2.051 s (34m11s). Xác nhận 4 nguồn (`boot_id`, `uptime -s`, btime `/proc/stat`, `who -b`) lúc 03:17:16Z.
- **Lúc reboot 03:06:40Z, P3 KHÔNG có tiến trình nào đang chạy — không gián đoạn, không cần chạy lại:** suite xong 02:53:37Z (#157); smoke 02:54:09Z bị W1a từ chối ngay (probe exit 3, không spawn Chrome); 02:54:09–03:06:40Z P3 chỉ chạy grep chỉ-đọc + ghi 1 file `/tmp`. Driver 5 pass khởi động 03:13:28Z — SAU reboot.
- **Ghi boot từng phép đo:** tsc 0 lỗi (02:50:15–02:51:16Z) + suite 139/139 (02:51:21–02:53:37Z) trên **#157**; smoke PASS (03:10–03:13Z) + toàn bộ driver 5 pass (03:13:28–04:13:26Z) + phân tích trên **#158**. Không có reboot nào nữa sau 03:06:40Z (kiểm lại 04:14:43Z: boot_id vẫn `a4d44c34-...`).
- Lưu ý: (r)-217 ghi "run 229, trên boot #156" là SAI (viết trước reboot) — đợt 218 là run 230, boot lúc mở là #157, boot lúc đo là #158. T4-218 cũng ghi yên #86 gồm att1+att2 trên #157 và att3 trên #158.

## §10. W1 — tự kiểm đối chiếu quét mtime (bài học đợt 213; F-217-T4-1 đợt 217)

Cửa W1 đợt 218 (T4-218 `windows.md`, đã đóng cả 3): **W1a 02:52:57–02:56:47Z (#157); W1b 03:01:43–03:04:33Z (#157); W1c 03:25:32–03:29:22Z (#158).** Không còn W1-ACTIVE sau đợt.

| Cửa | Tự kiểm P3 | Quét mtime T4 | Kết quả đối chiếu |
|---|---|---|---|
| W1a | Suite chạy 02:51:21–02:53:37Z, bắt đầu TRƯỚC khi W1a mở (gate sạch 02:51:21Z); 4 log test cuối rơi vào W1a: `reverseAudio207P3.test.log` 02:52:59,9Z, `reverseAudio213P3.test.log` 02:53:01,6Z, `reverseAudio214P3.test.log` 02:53:36,1Z, `reversePlayback.test.log` 02:53:37,5Z. Tải nhẹ (~7,5 CPU-s / 136 s ≈ 5,5% 1 CPU). tsc (02:50:15–02:51:16Z) và mọi `cp`/sed (02:44–02:50Z) đều trước W1a — sạch. | **KHỚP TỪNG FILE:** T4 ghi "P3 4 file (suite test log `reverseAudio207/213/214P3` + ...)" trong 19 file hidden_files W1a; ps-before att1 bắt được process test P3 (`node --experimental-strip-types src/lib/reverseAudio207P3.test.ts`, pid 25008) | **KHỚP.** Lỗi tự kiểm đợt 217 (bỏ sót F-217-T4-1) KHÔNG lặp lại. |
| W1b | Không hoạt động P3 nào trong cửa (smoke 03:10Z, driver 03:13:28Z — đều sau khi W1b đóng 03:04:33Z) | P3 không xuất hiện trong quét W1b (263 file repo-1 là vite build P1; 68 file hidden_files là P1/T5) | **KHỚP — sạch.** |
| W1c | Pass a đang WAIT (poll chỉ-đọc, `say()` ức chế ghi khi W1 mở); KHÔNG pass nào chạy trong cửa (pass a launch 03:35:19Z, sau khi W1c đóng 03:29:22Z); sampler ghi `/tmp` (không phải workspace) | P3 không xuất hiện trong quét W1c (4 file: bookkeeping của chính T4 — miễn; T5 evidence — miễn) | **KHỚP — sạch.** Kiểm trực tiếp: **0 dòng** trong `probe-218-longA-normal-a.log` có timestamp 03:25:32–03:29:22Z — `say()` ức chế đúng. |

- **Phán W1a của T4 — F-218-T4-17:** T4 KHUYẾN NGHỊ **không tính riêng** việc P3/P4 chạy node test lúc W1a mở thành vi phạm (đã phản ánh trong LOP B vi phạm của att1; cả hai đều là node test đơn luồng, nhẹ — không xuất hiện trong top CPU của b2-spikes W1a; đều bắt đầu TRƯỚC khi W1a mở; không có process nặng mới khởi động trong cửa); parent phán cuối. P3 đồng ý với đánh giá này: 4 file log là evidence (miễn theo (p2)-217) và tải tính toán nhẹ; nhưng ghi rõ sự kiện để parent phán.
- Smoke 02:54:09Z bị probe W1-guard từ chối đúng (exit 3, không ghi file) trong lúc W1a mở — W1-guard hoạt động.

## §11. Quan sát mới (không phải lỗi sản phẩm — nợ theo dõi 219)

1. **playFalse=1 ở pass long (mới so với 217: 0 ở cả 5 pass).** Counters Δ long: playFalse=1, playClamped=1, holdBranchRestart=1 — long là pass DUY NHẤT có holdBranchRestart=1. Một sự kiện playFalse trong 6.429 record, không kèm RMS=0 hay J trượt. Ghi nợ: P3-219 kiểm xem playFalse có tái hiện ở pass long không và có gắn với holdBranchRestart không.
2. **1 mẫu rms=0 đơn lẻ ở pass d (idx 2511).** (A) bất-kỳ-mẫu = 1 [2511]; (B) chuỗi ≥3 = 0. Mẫu này nằm ĐÚNG tại biên rebuild #5 (t=112866, ctxT=75,691, ph=240,43, decode 7,156 s, preload 15 s — được bao phủ): mẫu trước rms=0,3161, mẫu sau rms=0,1561 (chuyển tiếp), rồi 0,3142. Gap-ứng-viên: 1 rec, wall 0 ms — artefact đo tại thời điểm đổi cửa sổ, KHÔNG phải khoảng lặng nghe được. Lần đầu (A)=1 kể từ 217 (0/5 pass). Ghi nợ theo dõi ở 219.
3. **Đợt chậm đều về flush (§5):** median flush pha 1 4,024 s (217: ~3,6 s — pool 208–217 med 3,6 s); 35/62 decode ≥ 6 s. J15 vẫn bao phủ hết — sản phẩm giữ vững dưới tải xấu, nhưng flush chậm đều là tín hiệu cần P1/P4 xem (decode chậm không do sampler đo được).
4. **Pass d best-effort** (hết 900 s chờ) — đã ghi ở §2; không ảnh hưởng J15 (decode đầu không tính vào J live; 6 rebuild pha 1 của d đều được bao phủ).

## §12. Nợ cho đợt 219

- (a) F-217-P3-9: luật phối hợp đo decode (xem §8) — chờ điều phối/parent quyết.
- (b) Theo dõi playFalse (long) + mẫu rms=0 đơn lẻ (d) có tái hiện không.
- (c) Sampler v2: nodeCpu + iowait LOẠI khỏi ứng viên; tiếp tục chạy nền để theo dõi dstate/busy (dstate +0,335 đợt này — chưa đủ 3 pass để kết luận).
- (d) N11b: ghi boot vào JSON decode đầu (điểm cũ 210–217 thiếu boot trong hồ sơ).
- (e) W1: suite/test phải kiểm gate W1 TRƯỚC KHI chạy (không chỉ lúc bắt đầu) — đợt 218 suite bắt đầu trước W1a nhưng chạy xuyên cửa; lần sau nếu W1 mở giữa chừng thì dừng suite (không chỉ ức chế ghi log).

## §13. Hồ sơ + tệp

- Scratch: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round218-p3/` — scripts (`analyze218.py`, `r2p218.py`, `flush-pool218.py`, `concurrency218.py`, `longA218-dive-218.mjs`, `run-all218.sh`, `run-normal-long218.sh`, `run-normal-once218-w1safe.sh`, `run-suite218.sh`), JSON probe (5 pass + smoke), log probe (5), conc log (5), `analyze218.log`, `r2p218.log`, `flush-pool218.log`, `longA218-dive-*.log`, cluster JSON (5), `f-217-p3-9-evidence.md`, `driver-218.log`, `suite218/` (17 log).
- Probe: `~/workspace/repo-1/benchmarks/reverse218/audio-probe-218.mjs` (mới, copy từ `reverse217`).
- Nguồn quyết: aggregate-217 bản PARENT 91.085 B / md5 `5110d282` (đã kiểm md5 02:44Z 30/11).
- T4-218 LIMITS §7/§8 đã đối chiếu (F-218-T4-3/-4/-5/-6/-17); T4-218 `windows.md` đã đọc (3 cửa đã đóng).

## §14. VERDICT

**CHẤP NHẬN CÓ ĐIỀU KIỆN.** J15 giữ vững ở cả hai thước (live 38/38, offline 0/223, biên 3,391 s không đổi); N11b n=11 ĐẠT 9/11; sampler v2 giải quyết xong ứng viên nodeCpu (CHẾT — artefact 217); F-217-P3-9 xác định xong cơ chế chậm decode đợt 217 (không phải vite; là P1 node + T7 strings + P2 tsc + P1 ffmpeg/ffprobe + hatch) kèm đề xuất luật phối hợp. Hai artefact đơn mẫu (playFalse=1, rms=0 ×1) không phải lỗi sản phẩm. Điều kiện: nợ (a)–(e) ở §12 sang đợt 219.
