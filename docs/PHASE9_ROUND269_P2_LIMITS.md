# PHASE9_ROUND269_P2_LIMITS — P2-269 (tone / volkey v2 / W1' / đồng hồ / postfix)

Đợt 269 — đợt thứ 76 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT; đợt 267 BỎ QUA vì chốt chặn main-chat).
Mở đợt: 02:35:51Z 10/12/2026 (09:35:51 +07). Hạn cứng 05:35:51Z (12:35:51 +07).
Nộp: LIMITS chốt 04:34Z 10/12/2026 (xem mtime/.done). Sát FREEZE ~04:35:51Z (chậm do chờ cửa W1 đóng — xem §7.3).

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo parent-268 (agg `docs/PHASE9_ROUND268_LIMITS.md` 123.625 B / `7ce42729`, KHÔNG SẠCH):** r268 = 14/32/32/29; 204–268 = 818/3.324/3.117/3.073. Tone chuỗi 21 → 22; (A) chuỗi 3 → 4; sampler v2 CHẠY (chuỗi BẬT 1 → 2); đồng hồ KHÔNG ĐẠT (10/44) nhưng 2 pass trọn 4/4 lần đầu; O8 0/3 — F-268-T8-4 TÍNH (TrackPanel vắng, hồi quy v4 UI); DECODE 139 → 142 (3 F); OUTAGE #24 TÍNH (gap 4.803,312 s cửa 267); CA #99 + #100 đều KHÔNG TÍNH (nhạy); F-218 51 → 53; (m) #240/#241 = 1 FINAL; Marker 157 → 161; STALE 27 → 29; Yên #132 0 lượt hợp lệ (chuỗi 0-valid 1 → 2); Reboot #61–#66 đều THẬT.
- **Boot lúc mở: #248** (btime 1796870107 = 02:35:07Z, boot_id `be72c7f7-f8fc-4e1b-89f4-3b987929946e` — P2 kiểm trực tiếp lúc 02:41:30Z, KHỚP brief).
- **1 REBOOT TRONG ĐỢT: #249** (btime 1796871124 = 02:52:04Z, boot_id `bb895581-e9fb-434c-bca7-c4625ccea1d0`). Boot #248 sống 1.017 s. Giết: wait269-p2 #1 (SIGTERM 02:52:04Z) + P3 smoke run + /tmp WIPE (thư mục verify `/tmp/v2check269` MẤT — verification đã xong TRƯỚC đó 02:46–02:50Z, số đã ghi; xem §8). Mọi phép đo P2 đều trên #249, sau GO thật 03:29:41Z. Kit setup + verification chạy trên #248, trước S1 (marker lên 02:50:04Z).
- **Bundle: `index-a5iXP8B5.js`, md5 `7e02af2e`, 1.861.463 B** — build Polish 01:54:25Z (trước đợt); mtime đổi 02:47Z (P1-269 build lại, output byte-identical — md5 không đổi, wait script không báo đổi md5). **Mọi phép đo âm thanh P2 (pan/volkey/kfvol) đều trên a5iXP8B5.** P1-269 build lại **04:03:14Z → `index-DSS_eF7i.js`, md5 `2fd52e17`** (arm K + sửa gốc TrackPanel); `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI (kiểm lại 04:08Z) → đường âm thanh trong bundle mới giống hệt bundle cũ. Preview đa-lá (04:06:04Z) chạy trên DSS_eF7i; tsc trên source hiện tại (sau build P1). `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI (giống 263–268). Render đối chiếu byte-identical 253–269 (xem §6).
- **Kit:** `hidden_files/round269-p2/` + `round269-p2-postfix/`, copy từ kit 268, rename digit-safe 268→269 (kể cả `out/`), sed CHỈ file code/script (`*.mjs`/`*.py`/`*.sh`/`*.ts`) — **KHÔNG sed file `.json` dữ liệu** (`volkey269-gains.json` md5 `ccfe9470`, byte-identical file 268 đã khôi phục — kiểm lại sau mọi thao tác). `ref268/` 48 file + `ref268pf/` 8 file MỚI TẠO từ dữ kiện 268 thật trong kit root (P2-268 nói "ref268 cho đợt sau sẽ là dữ kiện thật" nhưng KHÔNG tạo thư mục `ref268/` — P2-269 tự dựng; xem §8.2). `wait269-p2.sh` timeout sửa `20:05Z` → `05:05:00Z` lúc 02:48Z, trước S1; 2 kiếp (#1 chết theo reboot #249; #2 chạy 02:53:21Z → exit 0 lúc 04:09:14Z khi P1 `.done` xuất hiện).
- **Verification kit: ĐÃ CHẠY + KHỚP 6/6** trên dữ kiện 268 pristine (`ref268/`) — xem §8. Chạy 02:46–02:50Z trên #248, trước S1.

## §1. Verdict — ĐO MỚI 269 (parent quyết FINAL ở §14.2-269)

- **Tone: ĐẠT — max 0,046882 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB). Chuỗi đề xuất **22 → 23**. TỐT HƠN 268 (0,049051); biên nới lại 0,0059 → **0,0081 dB**. KHÔNG chạm ngưỡng cảnh báo 0,053 dB nên chưa cần xem lại gain smoothing ở pan −0,5 (chỉ thị (i)-268).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,065060 dB** — TỐT HƠN 268 (0,070592). Xu hướng tệ dần đã đảo chiều đợt thứ 2 liên tiếp.
- **Vid head (cửa sổ đầu): 4/4 SẠCH, max |head| 0,023684 dB** (a +0,023684 / b −0,011052 / c −0,012885 / d −0,013633; ngưỡng sạch 0,05 dB) — LẦN ĐẦU 4/4 sạch; chuỗi đề xuất **0 → 1**. **Tương quan n–head BỊ BÁC** (xem §2.3): pass b n=18 (thưa nhất) vẫn sạch.
- **Volkey v2: 8/8 ĐẠT (giới hạn đứng ≤0,30 dB), max 0,163 dB** (run1–8: 0,157 / 0,163 / 0,146 / 0,162 / 0,160 / 0,154 / 0,152 / 0,158). Bằng max 268 (0,163); KHÔNG outlier. Lag-fit 37–39 ms.
- **W1' (kfvol v2): 4/4 ĐẠT (ngưỡng 0,049 dB theo (k)-250), max 0,0287 dB** (run1–4 R: −0,0287 / −0,0252 / −0,0234 / −0,0248). **Chuỗi ≤0,0315 dB 1 → 2** — cả 4 run đều ≤0,0315. Run4 R −0,0248 không còn cao nhất ("lời nguyền run4" tiếp tục gãy).
- **W1-head spike: KHÔNG tái phát.** Max 0,1687 dB (run4 v2) — trong dải 0,16 dB quen thuộc; spike ≥0,4 dB không xuất hiện đợt thứ 6 liên tiếp (sau 264).
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 12/44 case ≥0,90×** (tốt nhất kể từ 264; 268: 10/44). **2 pass ĐẠT TRỌN 4/4 (c, d — đều 1,00×)** — lần thứ 2 liên tiếp có pass trọn. Warmup ≥300: 5/11 pass. Chuỗi GIỮ 0 (chưa ĐẠT chuẩn (ii)).
- **Postfix: SẠCH ×4 run AB, byte-identical flat==nested** (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`), start_time 0,978 cả hai, PSNR inf. Chuỗi sạch đề xuất **4 → 5**. Gãy postfix 263 tiếp tục KHÔNG tái hiện (lần thứ 4 liên tiếp 4/4).
- **(A) ĐẠT (P3-269): 0 mẫu RMS=0 ở mọi pass** — chuỗi đề xuất **4 → 5**. **Sampler v2 CHẠY (early-rate 15/18 = 83,3%)** — chuỗi BẬT đề xuất **2 → 3**.
- **tsc: exit 0** lúc 04:07:16Z (từ `apps/web`).
- **P2: 0 file trong mọi cửa DECODE** (theo quét của P3-269: DECODE 142 → 219, 77 F — P2 không trong đó; mọi lần ghi của P2 đều NGOÀI cửa: setup kit + verify trước S1 02:50:04Z, mọi phép đo SAU GO 03:29:41Z). **W1-269: P2 VI PHẠM khi viết LIMITS trong cửa #1** (mở 04:14:59Z — xem §7.3/§8.2 mục 10); mọi phép đo đều ngoài cửa W1; chuỗi 0-vi-phạm KHÔNG còn GIỮ 0 — parent phán (F-269-P2-1).

## §2. Tone / VID / vid head (pan a–d, 03:33:08–03:36:20Z; q1–q7, 03:36:20–03:42:39Z; UI 5/5, boot #249, bundle a5iXP8B5)

### §2.1 Tone — max 0,046882 dB, 0/56 ĐẠT

| pass | tone max (dB) | tại | load1 lúc bắt đầu |
|---|---|---|---|
| a | 0,046103 | wav −0,5 L | 4,53 |
| b | **0,046882** | mp3 −0,5 L | 7,07 |
| c | 0,045215 | mp3 −0,5 L | 6,55 |
| d | 0,044490 | mp3 −0,5 R | 4,39 |

- Max toàn đợt **0,046882 dB** (pass b, mp3 −0,5 L). Top 5 toàn pan −0,5: b L 0,046882; b R 0,046468 (exact — P4 tính lại độc lập, xem §7.3); a L 0,046103; c L 0,045215; a R ≈0,045 (bảng analyze 3 chữ số; d R 0,044490 exact đứng sau). Tốt hơn 268 (0,049051); biên tới ngưỡng 0,055 dB nới lại 0,0059 → **0,0081 dB**. KHÔNG vượt 0,053 dB nên chưa xem lại gain smoothing ở pan −0,5 theo (q)-266 — tiếp tục theo dõi ở 270.
- Input RMS: wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,065060 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 lúc bắt đầu |
|---|---|---|---|
| a | **0,065060** | −0,5 L | 4,53 |
| b | 0,052161 | +0,0 R | 7,07 |
| c | 0,028917 | +0,0 R | 6,55 |
| d | 0,031066 | +0,0 R | 4,39 |

- Tốt hơn 268 (0,070592) và 266 (0,075901) — xu hướng tệ dần ĐÃ ĐẢO đợt thứ 2 liên tiếp. Pass tệ nhất (a, 0,065060) chạy lúc load 4,53; pass tốt nhất (c, 0,028917) chạy lúc load 6,55 (cao nhất nhóm a–d). Không còn tương quan tải — VID đợt này giống nhiễu pass hơn là xu hướng hệ thống (như 268).

### §2.3 Vid head (cửa sổ đầu) — 4/4 SẠCH; tương quan n–head BỊ BÁC

| pass | head (dB) | n mẫu cửa sổ đầu vid | load1 | first sound (ms) | warmup (frame) |
|---|---|---|---|---|---|
| a | +0,023684 | 30 | 4,53 | 99 | 356 |
| b | −0,011052 | 18 | 7,07 | 34 | 309 |
| c | −0,012885 | 36 | 6,55 | 32 | 307 |
| d | −0,013633 | 36 | 4,39 | 28 | 354 |

- Max |head| **0,023684 dB** — **4/4 SẠCH** (ngưỡng 0,05 dB), lần đầu 4/4 sạch; chuỗi đề xuất **0 → 1**.
- **Trả lời (c)-268 — giả thuyết n–head BỊ BÁC:** (1) pass b có n THƯA NHẤT (n=18 — thưa hơn cả pass c-268 n=21) nhưng head SẠCH (−0,011052); (2) |head| lớn nhất đợt là pass a (+0,023684) với n=30, không phải n thấp nhất; (3) gộp 8 pass 268+269: n=18 → −0,011; n=21 → −0,118; n=26 → −0,036; n=30 → +0,024; n=31 → −0,008; n=36 → −0,013/−0,013 — KHÔNG có quan hệ đơn điệu nào giữa n và |head|. Kết luận: nổ head c-268 (−0,118365) là outlier đơn lẻ, không phải hiệu ứng hệ thống của lấy mẫu thưa; **ngừng theo dõi tương quan n–head**. Cả 4 pass đợt này chạy dưới tải cao (load1 4,39–7,07) với first-sound nhanh (28–99 ms) mà vẫn 4/4 sạch → hai giả thuyết tải/ramp-muộn tiếp tục bị loại.
- Cửa sổ đầu tone SẠCH cả 4 pass (wav L +0,0172/+0,0218/+0,0192/+0,0184; mp3 L +0,0211/+0,0208/+0,0210/+0,0200 — theo `warmup269-results.txt`). Tone max GỒM cửa sổ đầu = 0,046882 dB (bằng max ngoài cửa sổ đầu); vid max GỒM cửa sổ đầu = 0,065060 dB (vẫn ≤0,12).
- Dropout thực **[0,0,0,0]** (thô [0,0,0,0]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 (gate CLEAR trước mỗi run)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,163 dB; KHÔNG outlier

| run | xong (Z) | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) | load1 cuối run | boot |
|---|---|---|---|---|---|---|---|---|
| 1 | 03:46:52 | 3.973 | 175,9 | 0,157 | 38 | 0,023 | 1,00 | #249 |
| 2 | 03:48:58 | 3.850 | 110,1 | **0,163** | 37 | 0,030 | 2,40 | #249 |
| 3 | 03:51:03 | 3.162 | 99,4 | 0,146 | 39 | 0,042 | 8,72 | #249 |
| 4 | 03:53:03 | 4.824 | 16,8 | 0,162 | 37 | 0,023 | 6,08 | #249 |
| 5 | 03:54:59 | 3.756 | 97,8 | 0,160 | 37 | 0,018 | 1,21 | #249 |
| 6 | 03:57:05 | 3.137 | 28,3 | 0,154 | 38 | 0,023 | 2,69 | #249 |
| 7 | 03:59:04 | 4.687 | 12,3 | 0,152 | 39 | 0,035 | 4,19 | #249 |
| 8 | 04:01:01 | 3.899 | 187,2 | 0,158 | 38 | 0,020 | 5,97 | #249 |

- Max v2 toàn đợt **0,163 dB** (run2) lấy ở cửa [1,2) cả 8 run. **Tất cả 8 run ≤0,30 dB → 8/8 ĐẠT.** Dải ổn định cũ 0,159–0,163 dB: 3 run trong band (run2 0,163; run4 0,162; run5 0,160), 2 run sát dưới (run1 0,157; run8 0,158), 3 run dưới band (run3 0,146; run6 0,154; run7 0,152) — band hồi phục một phần so với 268 (chỉ run7 trong band); KHÔNG cố ép số về band cũ.
- **KHÔNG outlier đợt này:** phân bố mẫu [1,2) cân bằng (n=59–71, mean_ct 1,492–1,520). Lag-fit residual 0,018–0,042 dB (268: 0,021–0,064).
- Frame dao động 3.137–4.824 (268: 3.042–5.401) và firstSound 12,3–187,2 ms (268: 39,3–279,3 ms) — cùng mẫu nhiễu tải. Không run nào vắt qua reboot (tất cả trên #249, bundle a5iXP8B5).
- Cửa sổ [0,1) Δ (lag tiếng đầu, không tính verdict): run1 −0,945/−0,953; run2 −0,719/−0,728; run3 −1,016/−1,028; run4 −0,986/−0,996; run5 −1,203/−1,211; run6 −1,019/−1,028; run7 −0,774/−0,783; run8 −0,827/−0,841 dB.

### §3.2 Kfvol / W1' — 4/4 ĐẠT (ngưỡng 0,049); chuỗi ≤0,0315 1 → 2

Chạy 04:01:23–04:03:47Z (cả 4 run trên #249, bundle a5iXP8B5 — run4 bắt đầu 04:03:10.916Z, 3 s TRƯỚC khi P1 đổi bundle 04:03:14Z; bundle ghi trong results run4 là a5iXP8B5). Gate CLEAR trước mỗi run.

| run | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | max \|Δ\| 5 cửa sổ (v1) | W1 cũ [0,2, 0,8) v1 |
|---|---|---|---|---|
| 1 | +0,0148 / **−0,0287** | −0,1638 / −0,1567 | 0,1103 | −0,0835 / −0,1103 (VƯỢT) |
| 2 | +0,0197 / **−0,0252** | −0,0187 / −0,0039 | 0,0227 | ĐẠT (head v1 ≈0) |
| 3 | +0,0172 / **−0,0234** | −0,0725 / −0,0759 | 0,0343 | ĐẠT (head v1 −0,06) |
| 4 | +0,0185 / **−0,0248** | −0,1687 / −0,1576 | 0,0918 | VƯỢT (head v1 −0,27) |

- **W1' max 0,0287 dB (run1 R) — 4/4 ĐẠT** (ngưỡng 0,049 dB theo (k)-250). **Chuỗi ≤0,0315 dB 1 → 2:** cả 4 run đều ≤0,0315 (max 0,0287, cách ngưỡng 0,0028 dB).
- **Run4 KHÔNG còn cao nhất:** run4 R −0,0248 — "lời nguyền run4" (264/265/266 run4 đều cao nhất) tiếp tục gãy (268 run4 thấp nhất; 269 run4 thứ 3).
- **W1-head: KHÔNG spike ≥0,4 dB.** Max 0,1687 dB (run4 v2) — trong dải 0,16 dB quen thuộc (261/262/263/265/266/268); run2 sạch 0,0187. Spike −0,42 dB run3-264 KHÔNG lặp lại đợt thứ 6 liên tiếp.
- W1 cũ (v1, [0,2, 0,8)): 2/4 ĐẠT (run2, run3) — bị kéo bởi W1-head; W1' là verdict đứng (4/4).
- Ramp R1 (chẩn đoán): run1 +0,0409 / −0,1607; run2 +0,2792 / +0,0764; run3 +0,1877 / −0,0107; run4 +0,2258 / +0,0184.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 12/44 case ≥0,90× (pan q1–q7 + a–d, 03:33:08–03:42:39Z, UI 5/5)

| pass | case ≥0,90× | warmup (frame) | load1 lúc bắt đầu | boot |
|---|---|---|---|---|
| a | 0/4 | 356 | 4,53 | #249 |
| b | 0/4 | 309 | 7,07 | #249 |
| c | **4/4** | 307 | 6,55 | #249 |
| d | **4/4** | 354 | 4,39 | #249 |
| q1 | 2/4 | 353 | 3,03 | #249 |
| q2 | 0/4 | 236 | 3,17 | #249 |
| q3 | 0/4 | 233 | 1,54 | #249 |
| q4 | 0/4 | 227 | 0,61 | #249 |
| q5 | 0/4 | 230 | 0,45 | #249 |
| q6 | 2/4 | 211 | 6,89 | #249 |
| q7 | 0/4 | 244 | 7,72 | #249 |

- **Tổng 12/44 case ≥0,90×** — tốt nhất kể từ 264 (10/44 ở 264 và 268; 266: 0/44; 265: 4/44). **2 pass ĐẠT TRỌN 4/4 (c, d)** — lần thứ 2 liên tiếp có pass trọn. Vẫn **KHÔNG ĐẠT** chuẩn (ii) (chưa đủ pass trọn), chuỗi GIỮ 0. Tỉ lệ cao nhất ngoài c/d/q1/q6 chỉ 0,89× (q7 vid) và 0,85× (q1 mp3-steps).
- **Warmup ≥300 KHÔNG đủ:** 5/11 pass warmup ≥300 (a 356, b 309, c 307, d 354, q1 353) nhưng chỉ c/d trọn 4/4; a/b 0/4 dù warmup cao nhất nhóm (356/309). Load lúc bắt đầu cũng không giải thích: c trọn 4/4 ở load 6,55 trong khi a 0/4 ở load 4,53. Yếu tố quyết định pass trọn vẫn chưa rõ (không phải warmup, không phải load lúc bắt đầu) — 270 đo tiếp, không đổi chuẩn.
- **Chi tiết pass trọn:** c 0,93/1,00/1,00/1,00×; d 0,99/0,96/0,99/1,00×. q1 2/4 (0,94/0,85/0,93/0,69× — vid 0,69× lag); q6 2/4 (0,60/0,77/0,98/0,98×).
- **Đề xuất (f)-266 KHÔNG kích hoạt:** 12/44 > 5/44 nên CHƯA đề xuất xem lại chuẩn (ii). Giữ chuẩn (ii) + mục tiêu warmup ≥300; đo vào khe yên, đặc biệt ngay sau reboot khi máy yên nhất.

## §5. Postfix — SẠCH ×4 run AB + ducking + 1-clip + preview đa-lá

### §5.1 AB mix flat240/nested240 — 4/4 byte-identical (04:04:08–04:05:42Z)

- flat240 == nested240 mọi run (cả 4 run, so sánh ngữ nghĩa sau khi loại timestamp + ffmpeg metadata — 4 run giống hệt nhau và giống hệt run1-268): wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0`; **start_time 0,978 cả hai**; PSNR inf; W1/W2/W3 dL = dR = 0,0000 (cả aligned); S1/S2 dL = dR = 0,0000; frames t=2 đỏ 253 / t=4 xanh 254 / t=0,5 đen / t=6,2 xanh 254 / t=7,5 đen (khớp 268); grid [5,50,5,75) L −31,6847 / R −31,7637.
- Chuỗi sạch đề xuất **4 → 5**. Gãy postfix 263 tiếp tục KHÔNG tái hiện (lần thứ 4 liên tiếp 4/4 render byte-identical) — điều tra đóng, chỉ mở lại nếu gãy tái xuất.
- **Lưu ý chạy AB (trung thực):** lần này chạy ĐÚNG driver `render269pf-mix.mjs` 4 lần ngay từ đầu (không gọi nhầm `measure269pf.mjs` như 268 — bài học §8.2-268 mục 5 đã nhớ).

### §5.2 Ducking + 1-clip

- Ducking M1: **−1,2185 / −1,2381 dB** (268: −1,2185 / −1,2381 — KHỚP TUYỆT ĐỐI tới 4 chữ số); M0 0,0000.
- 1-clip grid: −21,06…−21,08 dBFS tới 5,5 s ([0,00–0,25) L −21,4948 / R −21,4716; [5,25–5,50) L −21,0793 / R −21,0591 — khớp 268 tới 4 chữ số sau dấu phẩy ở các ô đã đối chiếu); số đuôi **[5,50, 5,75) L −31,6955 / R −31,7589** (268: −31,6955/−31,7589 — khớp tuyệt đối); [5,75–6,00) null (im sau khi clip hết).

### §5.3 Preview đa-lá (04:06:04Z — TRÊN BUNDLE MỚI DSS_eF7i)

- Max |Δ| aligned **0,0135 dB** (W1 +0,0065/−0,0114; W2 +0,0070/+0,0033; W3 +0,0135/+0,0094); warmup-throwaway 324 frame (268: 324). Raw max 2,9161 dB (chưa aligned — không phải verdict).
- Preview là phép đo duy nhất của P2 trên bundle mới DSS_eF7i (P1 đổi bundle 04:03:14Z, trước khi preview chạy 04:06:04Z); AB/duck/1clip là render server-side, không phụ thuộc bundle.

## §6. Render đối chiếu 6-spec + tsc

- Render đối chiếu 03:32:28Z: 6-spec khớp 263/264/265/266/268 tới 4 chữ số; wav md5 byte-identical 253–269 (pm1 `921be1f1`, pm0.5 `02f78807`, p0 `450a043c`, p0.5 `42f8927e`, p1 `c9943822`, vid-p−0,5 `d646d1db5`); mp4 vid-p−0,5 `43665a55` (đã kiểm). `rvk269` windows [0] −28,67/−28,66, [1] −33,73/−33,60, [2] −34,30/−34,31 (khớp 268); `kfvol237` render rms −25,3343/−25,3393 (268: −25,33/−25,34).
- RMS (dBFS, 4 chữ số — từ `render269-results.json`):

| spec | L | R |
|---|---|---|
| pm1 | −27,1118 | — (mono L) |
| pm0.5 | −27,8237 | −35,4800 |
| p0 | −27,1095 | −27,1260 |
| p0.5 | −35,4752 | −27,7771 |
| p1 | — (mono R) | −27,1176 |
| vid-p−0,5 | −33,8378 | −41,5572 |

- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 04:07:16Z** (sau khi P1 build xong — trên source hiện tại).

## §7. DECODE / W1 / reboot — timeline + đối chiếu luồng khác

### §7.1 DECODE-269 (P3-269 là thẩm quyền; P3 đã nộp — LIMITS mtime 04:01Z, `.done` có)

- S1 smoke bị reboot #249 giết (P3 khởi động lại driver 02:54:02Z trên #249). D1 (driver-269): long OK 02:59:19Z, a OK 03:06:44Z, b OK 03:11:35Z, c OK 03:19:16Z, d OK 03:29:41Z — **5/5 OK att1**. **GO THẬT 03:29:41Z** ("ket thuc binh thuong"). Marker VẮNG lúc 03:30:09Z (wait269-p2 log), gate CLEAR 03:31:51Z.
- **Lưu ý trap-GO (phân biệt rõ với 268):** driver log có cả dòng trap `MARKER DECODE-MEASURING GO (trap, driver-269 ket thuc/bi kill)` — đó là handler EXIT chung, kích hoạt cả khi kết thúc bình thường; GO thật được xác nhận bằng dòng `GO (driver-269 ket thuc binh thuong)` + 5/5 OK att1. Đợt này KHÔNG có GO giả (S1 bị giết trước khi ghi GO nào). P2 KHÔNG đo trước GO.
- Đề xuất DECODE 269 (P3-269 §13.2): **142 → 219 (77 F)** — P3 + 77 file lane khác (T1/T2 tự báo "0 lần ghi" — SAI trên đĩa, theo P3); parent/T10 phán FINAL. P2: **0 file trong mọi cửa DECODE**.
- **(A) ĐẠT — 0 mẫu RMS=0 ở mọi pass** (P3 §10.1: long/a/b/c/d/smoke, ph1, sau first sound; 0 chuỗi ≥3). Chuỗi (A) đề xuất **4 → 5**. **Sampler v2 CHẠY (early-rate long+a 15/18 = 83,3% > 15%)** — `SAMPLER269-ON` 03:06:47Z; chuỗi BẬT đề xuất **2 → 3**. **Drift S2: 75/542/517 — TỆ HƠN cả 3 số** (268: 67/435/430), chuỗi cải thiện **1 → 0 GÃY** (P3). **N11b n 88 → 90** (P3 — kiểm lại ở T10). Re-decode 186/245 → 190/250 (4/5 nhanh hơn; P3).
- **Yên #133:** 0 attempt tới lúc P3 chốt (poller SỐNG, gate chưa mở); P3' GIỮ 82; chuỗi 0-valid đề xuất 2 → 3 nếu T4 xác nhận 0 attempt tới hạn 05:00Z (P3; T4 là thẩm quyền).

### §7.2 Reboot #249 — 1 reboot trong đợt

| # | btime mới | boot mới | boot cũ sống | boot_id mới | giết (liên quan P2) |
|---|---|---|---|---|---|
| #249 | 02:52:04Z | #249 | #248: 1.017 s | `bb895581-e9fb-434c-bca7-c4625ccea1d0` | wait269-p2 #1 (SIGTERM) + P3 smoke run + /tmp WIPE (thư mục verify `/tmp/v2check269` MẤT — xem §8) |

- Số hiệu #249 theo chuỗi liên tục (#248 ở mở đợt — T1-269 §4 nếu khớp; P3-269 ghi boot #249). Parent/T10 phán THẬT/KHÔNG.
- P2 phát hiện reboot độc lập bằng kiểm lại `/proc/stat` btime + boot_id sau khi session chờ bị SIGTERM (cùng mẫu 265/266/268) — không tin kết quả cũ.
- Lệch đồng hồ giữa các boot ~20–40 s (tiền lệ 266/268) — mọi mốc giờ sát reboot ghi rõ theo đồng hồ nào; P2 ghi mốc theo `date -u` lúc quan sát.

### §7.3 W1-269 + đối chiếu luồng khác (kiểm trên đĩa lúc P2 đóng, ~04:11Z)

- **W1-269: T4 CHƯA NỘP lúc P2 đóng** — P2 không phán số cửa W1 (T4 là thẩm quyền). Gate `gate269.sh` CLEAR ở mọi lần kiểm TRƯỚC khi đo của P2 (03:31:51Z trước đo; trước mỗi volkey run 03:44:54Z; trước mỗi kfvol run; 04:04:07Z trước postfix; 04:08:50Z trước khi viết LIMITS). **Mọi phép đo của P2 đều NGOÀI cửa W1** (cửa #1 mở 04:14:59Z, sau phép đo cuối 04:07:16Z). **NHƯNG P2 VI PHẠM khi viết LIMITS trong cửa #1** (xem §8.2 mục 10 + bullet P4 dưới). Chuỗi 0-vi-phạm KHÔNG còn GIỮ 0 — parent phán (F-269-P2-1).
- **P1-269 ĐÃ NỘP (LIMITS 28.182 B mtime 04:08Z, `.done` 04:09:14Z):** TrackPanel sửa gốc (chỉ mount ở tab Animation, không có ở tab Video — đã sửa); **H1 arm K VẪN MỞ** (chỉ chạy được thành phần (c) MIN_TRACKED 5 → 8); **FPS 1 CLEAN RUN, 1,01× ĐẠT (≥1,00×)**. Bundle mới DSS_eF7i (build 04:03:14Z).
- **P3-269 ĐÃ NỘP (LIMITS 38.933 B mtime 04:01Z, `.done` có)** — xem §7.1.
- **T1/T2/T5/T7/T01 ĐÃ NỘP đủ 3 cờ** (`.done` có lúc P2 kiểm 04:10:52Z).
- **P4-269 ĐÃ NỘP (LIMITS 24.573 B mtime 04:13:11Z, `.done` 04:13:20Z) — đối chiếu P2 KHỚP trên dữ liệu TƯƠI** (P4 §6): tone max 0,046882; VID max 0,065060; volkey 8/8 ĐẠT (run7 0,1521; run8 0,1581 — khớp file analyze của P2); clock 12/44 KHÔNG ĐẠT; VID cửa sổ đầu 4/4 SẠCH — lần đầu. P4 đối chiếu qua file analyze/clock/volkey trực tiếp của P2 (P2 LIMITS chưa nộp lúc P4 chốt 04:12Z). **Lưu ý:** P4 KHÔNG đối chiếu kfvol (kfvol VẪN STALE lúc P4 đọc — run1–4 startedZ 19:54–19:57Z 09/12, bundle QY2RDq0S; P2 đã chạy lại kfvol tươi 04:01:23–04:03:47Z SAU lúc P4 đọc — số kfvol §3.2 chưa có đối chiếu độc lập). P4 cũng tính lại độc lập top tone: b −0,5 +0,046882/+0,046468 (xem §2.1).
- **Cửa W1-269 #1 (mở 04:14:59Z, đóng ~04:33Z — T4 attempt3): P2 VI PHẠM — xem F-269-P2-1 ở §8.2 mục 10.** P2 kiểm gate CLEAR lần cuối 04:08:50Z (trước khi viết LIMITS), nhưng cửa W1 mở 04:14:59Z trong lúc P2 đang sửa LIMITS (3 lần sửa 04:12–04:17Z) — ít nhất 1 lần sửa (file mtime 04:17:03Z) rơi trong cửa. P2 DỪNG viết ngay khi phát hiện (04:17:13Z) và chỉ viết tiếp sau khi cửa đóng + gate CLEAR 04:34:02Z. Chuỗi 0-vi-phạm KHÔNG còn GIỮ 0 — parent phán (F-269-P2-1).
- **T4/T9/T10 CHƯA NỘP lúc P2 đóng** — (m)/ENOSPC/Replay/pin/CA/Yên #133 FINAL chờ các luồng đó + T10 tổng hợp. T56/T8 ĐÃ NỘP (`.done` có lúc P2 kiểm 04:33:43Z). P2 chỉ ghi quan sát trực tiếp của mình (§7).

## §8. Verification kit + thiếu sót

### §8.1 Verification — KHỚP 6/6 trên dữ kiện 268 pristine (ref268/)

Chạy 02:46–02:50Z trên #248 (`/tmp/v2check269`: copy ref268 → rename 268→269, key render JSON `r268-*` → `r269-*` (chỉ nhãn), sed WDIR đầy đủ; wav tham chiếu `rvk269.wav`/`kfvol237.wav` byte-identical 253–269 nên dùng làm reference cho 268 là hợp lệ):

| thành phần | tái hiện | đã công bố 268 |
|---|---|---|
| analyze (tone/vid/vid head) | TÓM TẮT stereo 0,049 dB / vid 0,071 dB / gồm head 0,118 dB; dropout thực [0,0,0,0] (thô [0,0,1,0]); stripped-diff exit 0 | KHỚP §2-268 |
| max (6 chữ số) | diff stdout-vs-268 exit 0 | khớp hoàn toàn (0 dòng diff) |
| warmup | vid head L −0,036403/−0,008442/−0,118365/−0,012635 | khớp từng số (chỉ khác nhãn `ĐỢT 269`→`ĐỢT 268`, `pass 269a`→`pass 268a`) |
| clock (a–d, q1–q7) | 0/4, 0/4, 0/4, 4/4, 4/4, 1/4, 0/4, 1/4, 0/4, 0/4, 0/4 (10/44); diff exit 0 | khớp |
| volkey run4 | v2 max 0,145 dB; [0,1) Δ −1,023/−1,032; lag-fit 38 ms, residual 0,034 dB | khớp §3.1-268 từng số (run4 = 0,145) |
| kfvol run4 | W1' v2 R −0,0217 dB; W1-head v2 −0,1209/−0,1223; ramp R1 −0,1008/−0,3021 | khớp §3.2-268 từng số |

- **Ghi chú analyze (trung thực):** số tone verify đúng trên dữ kiện 268 là **0,049051 dB (pass b, mp3 −0,5 R)** theo max269.py (diff exit 0); vid max 0,070592 dB; head c −0,118365 dB — khớp §2-268 từng số. (Con số 0,046872 trong bảng §8.1-268 là số của 266 — P2-268 verify trên ref266, không phải số 268; P2-269 không lặp lại.)
- **/tmp WIPE do reboot #249 (02:52:04Z):** thư mục `/tmp/v2check269` + toàn bộ stdout verify MẤT HOÀN TOÀN. Verification đã xong TRƯỚC đó (02:46–02:50Z) và số đã ghi trong LIMITS này; kit `ref268/` trong hidden_files còn nguyên nên đợt sau verify lại được. Bài học: kết quả verify chỉ tin khi đã ghi vào LIMITS/kit, không để duy nhất ở /tmp.

### §8.2 Thiếu sót (trung thực)

1. **P4/T4/T56/T8/T9/T10 chưa nộp lúc P2 đóng** — chưa có đối chiếu độc lập cho P2 đợt này; DECODE/W1/Yên/CA/O8/(m) chờ các luồng đó; P2 chỉ ghi quan sát trực tiếp của mình (§7).
2. **Mọi phép đo âm thanh trên bundle a5iXP8B5 (pre-round); bundle mới DSS_eF7i chỉ được đo ở preview đa-lá + tsc** — `audioEngine.ts` không đổi (4cc961dd) nên đường âm thanh giống hệt, nhưng P2 không đo lại tone/volkey trên DSS_eF7i (hạn FREEZE 04:35:51Z). 270 nên đo lại tone trên bundle mới nếu P1 còn build.
3. **Kfvol run4 bắt đầu 04:03:10.916Z, 3 s trước khi P1 đổi bundle (04:03:14Z)** — bundle ghi trong results là a5iXP8B5 (trang đã load trước khi đổi); số run4 hợp lệ trên a5iXP8B5, không phải số trên bundle mới.
4. **`ref268/` KHÔNG tồn tại trong kit 268** — P2-268 viết "ref268 cho đợt sau sẽ là dữ kiện thật" nhưng không tạo thư mục `ref268/` (kit 268 chỉ có ref258–ref266); P2-269 tự dựng `ref268/` (48 file) + `ref268pf/` (8 file) từ kết quả 268 trong kit root. Nay ref268/ref268pf đã có thật — 270 verify trên đó.
5. **Cạm bẫy gặp khi setup verify (bổ sung §8.1-268):** (a) `volkey269-analyze.py` cần `volkey269-gains.json` + `media/tone-stereo-8s.wav` trong thư mục verify (ref268 không chứa — phải copy tay từ kit root; lần đầu chạy thiếu gains → FileNotFoundError, phát hiện ngay và chạy lại — exit 0); (b) analyze/max/warmup/clock scripts KHÔNG có trong ref268 (chỉ có results txt) — phải copy từ kit root vào thư mục verify; (c) `kfvol269-xcheck-analyze.py` cần `out/kfvol237.wav` + `probe269-kfvol.json` trong thư mục verify (như 268).
6. **Media 8s gốc từ 221, không phải 213/214:** header `render268.mjs`/`render269.mjs` nói "media gốc 213/214" chỉ đúng cho `tone-stereo.wav`/`black.mp4`/`vid-audio.mp4`; file 8s (`tone-stereo-8s.wav` md5 `71809604`, `tone-stereo-8s.mp3`, `vid-audio-8s.mp4`, `black-8s.mp4`) byte-identical với kit 268 và với `round221-p2/media` (gốc 8s từ 221). Không ảnh hưởng số đo (file dùng để đo giống hệt 268).
7. **Tone biên 0,0081 dB** (nới lại từ 0,0059) — vẫn theo dõi sát ở 270; ngưỡng hành động 0,053 dB giữ nguyên.
8. **Clock: warmup ≥300 không đủ** (a/b 0/4 dù warmup 356/309) — yếu tố quyết định pass trọn chưa rõ; không đổi chuẩn (ii), 270 đo tiếp.
9. **Tone top-5:** ô thứ 5 (b R) nay đã có exact **0,046468** nhờ P4 tính lại độc lập (§7.3) — `max269.py` chỉ in max từng pass; 270 nên in top-5 exact 6 chữ số trong max script nếu cần đối chiếu chặt.
10. **F-269-P2-1 — VI PHẠM W1 (P2 tự báo, trung thực): P2 viết LIMITS trong cửa W1-269 #1.** Dòng thời gian: gate CLEAR lần cuối 04:08:50Z (P2 kiểm marker VẮNG trước khi viết LIMITS); cửa W1 #1 mở **04:14:59Z** (cả 3 đường W1-ACTIVE, mtime 04:14:59.18–19Z; T4 attempt3); P2 viết LIMITS lần đầu ~04:12Z (TRƯỚC cửa) rồi sửa 3 lần 04:12–04:17Z — ít nhất 1 lần sửa (file mtime **04:17:03Z**) rơi TRONG cửa. P2 phát hiện cửa lên lúc 04:17:13Z (gate DO) và DỪNG viết ngay; chỉ viết tiếp sau khi cửa đóng (~04:33Z) + gate CLEAR 04:34:02Z. Nguyên nhân gốc: P2 chỉ kiểm gate TRƯỚC KHI viết lần đầu, không kiểm lại trước mỗi lần sửa — bài học đứng: **gate-check NGAY TRƯỚC MỖI lần ghi (kể cả sửa LIMITS), không chỉ trước lần ghi đầu** (mở rộng F-266-P2-1). Mọi phép đo của P2 đều ngoài cửa W1 (phép đo cuối 04:07:16Z, cửa mở 04:14:59Z) — vi phạm chỉ ở khâu viết LIMITS, không ảnh hưởng số đo. Chuỗi 0-vi-phạm KHÔNG còn GIỮ 0 — parent phán; số file P2 ghi trong cửa: 1 file (LIMITS, 1–2 lần sửa).

## §9. Đề xuất cho 270 (P2)

- (a) **Tone:** chuỗi 22 → 23 (đề xuất). Biên 0,0081 dB — nới lại từ 0,0059. Giữ ngưỡng hành động 0,053 dB (xem lại gain smoothing ở pan −0,5 nếu vượt).
- (b) **VID:** 0,065060 — tốt hơn 2 đợt liền. Giữ đo vào khe yên; nếu 270 VID lại >0,07 ở pass yên thì mới xem là xu hướng thật.
- (c) **Vid head:** 4/4 SẠCH lần đầu (chuỗi 0 → 1 đề xuất). **Tương quan n–head BỊ BÁC — ngừng theo dõi.** Nổ c-268 coi là outlier đơn lẻ.
- (d) **Volkey:** giữ nguyên 8 run; max 0,163 dB giữ 2 đợt; band 0,159–0,163 có 3 run trong band đợt này — KHÔNG cố ép số về band cũ.
- (e) **W1':** chuỗi ≤0,0315 1 → 2 (đề xuất); max 0,0287 dB. Run4 không còn cao nhất — hết theo dõi "lời nguyền run4".
- (f) **Đồng hồ:** 12/44 (tốt nhất kể từ 264) + 2 pass trọn — CHƯA đề xuất xem lại chuẩn (ii) (12/44 > 5/44, ngưỡng (f)-266 không kích hoạt). Giữ chuẩn (ii) + warmup ≥300 mục tiêu; đo vào khe yên, ĐẶC BIỆT ngay sau reboot khi máy yên nhất.
- (g) **Postfix:** chuỗi sạch 4 → 5 (đề xuất). Gãy 263 đóng điều tra (4 đợt liền 4/4 không tái hiện).
- (h) **Kit verification:** chạy ĐẦU đợt như 265/266/268/269 — và NHỚ: (1) redirect stdout vào file kết quả ngay (đừng để duy nhất ở /tmp — reboot wipe); (2) rename cả `out/` khi copy kit; (3) kiểm timeout trong `wait*-p2.sh` sau mỗi lần sed-copy; (4) `clock*.py` phải truyền đủ suffix argv; (5) verify volkey/kfvol trên dữ kiện ĐỢT TRƯỚC THẬT (refNNN) và đối chiếu với số đã công bố trong LIMITS, KHÔNG tin file `*-analyze-run*.txt` trong kit nếu chưa kiểm; (6) KHÔNG gọi `node measure*pf.mjs` trực tiếp (chỉ là thư viện) — driver AB là `render*pf-mix.mjs`, chạy 4 lần; (7) **KHÔNG sed file dữ liệu số** — `volkey*-gains.json` và mọi file `.json` dữ liệu phải copy nguyên, chỉ sed file code/script; (8) verify cần copy thêm `volkey*-gains.json` + `media/tone-stereo-8s.wav` + `probe*-kfvol.json` + `probe*-rvk.json` vào thư mục verify (ref không chứa); (9) `ref268/`/`ref268pf/` nay đã có thật — 270 verify trên đó, đừng dựng lại từ kit root.
- (i) **Reboot:** đợt này 1 reboot (#249, #248 sống 1.017 s) — mẫu đúng: đợi GO thật rồi mới đo (KHÔNG đo theo trap-GO giả của driver bị giết — đợt này không có GO giả; phân biệt trap handler chung với GO giả bằng dòng "ket thuc binh thuong" + 5/5 OK); mọi lần chạy bị giết thì CHẠY LẠI và LOẠI attempt lỗi hoàn toàn; kiểm lại btime/boot_id sau mỗi lần session bị gián đoạn.

---
*P2-269 nộp: `docs/PHASE9_ROUND269_P2_LIMITS.md` + `.done` + `paths-loop/phase9-round269-p2.txt`. Không viết §14.2. Không sửa MEMORY.md.*
