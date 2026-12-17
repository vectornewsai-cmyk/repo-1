# PHASE9_ROUND268_P2_LIMITS — P2-268 (tone / volkey v2 / W1' / đồng hồ / postfix)

Đợt 268 — đợt thứ 75 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT; đợt 267 BỎ QUA vì chốt chặn main-chat).
Mở đợt: 17:35:51Z 09/12/2026 (00:35:51 +07 10/12). Hạn cứng 20:35:51Z (03:35:51 +07).
Nộp: LIMITS chốt 20:13Z 09/12/2026 (xem mtime/.done). Trước hạn cứng ~23 phút.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo parent-266 (agg `docs/PHASE9_ROUND266_LIMITS.md` 107.942 B / `85af5269`, ĐỢT SẠCH #47, (q) parent-266 = 67):** r266 = 14/32/32/29; 204–266 = 804/3.292/3.088/3.044. Tone chuỗi 20 → 21; (A) chuỗi 2 → 3; sampler v2 CHẠY (chuỗi BẬT 0 → 1 HỒI PHỤC); đồng hồ KHÔNG ĐẠT (0/44); O8 GIỮ 13; 84l10-clean 2 → 3; 86n2-clean 10 → 11; DECODE 137 → 139 (F-266-T01-1 + F-266-T4-1); F-266-P2-1 + F-266-T9-1 TÍNH (W1); chuỗi 0-vi-phạm GIỮ 0; Yên #131 0 lượt hợp lệ (chuỗi 1 → 0 GÃY); CA #98 KHÔNG TÍNH (cf 14 s, NHẠY), F-218 50 → 51; Reboot #59/#60 đều THẬT.
- **Boot lúc mở: #242** (btime 1796837706 = 17:35:06Z, boot_id `b062a815-f7c5-41fe-a1a7-28f72747e7d8` — P2 kiểm trực tiếp lúc 17:41:18Z, KHỚP brief + T1-268 §4). Reboot #61 (#241 → #242) ~45 s TRƯỚC khi đợt mở — parent phán THẬT/KHÔNG.
- **5 REBOOT TRONG ĐỢT (xem §7.2): #62 (17:52:26Z → #243), #63 (18:25:14Z → #244), #64 (18:36:22Z → #245), #65 (19:26:23Z → #246), #66 (19:54:41Z → #247).** Số hiệu theo chuỗi liên tục (#61 ở mở đợt — T1-268 §4; P3-268 §13.2 ghi #62/#63/#64 khớp). Mọi phép đo P2 đều ghi rõ boot (xem §1/§7): pan a/b/c + render + postfix trên #245; pan d + q1–q7 + volkey 8 run + kfvol run1 trên #246; kfvol run2–4 trên #247. KHÔNG phép đo nào vắt qua reboot (pan d + kfvol run2-attempt1 bị giết thì CHẠY LẠI, xem §7.2).
- **Bundle MỚI: `index-QY2RDq0S.js`, md5 `7e086c23e9f85cb70736fa73ef5fdf9d`, 1.859.263 B** — P1-268 build lại 17:48:48Z (v4 UI; wait268-p2 ghi nhận đổi bundle Cc5lvLA9 → QY2RDq0S lúc 17:48:48Z; Cc5lvLA9 md5 `61bdfe57` chỉ sống 17:35–17:48Z, P2 chưa đo gì trên đó). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI. `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI (giống 263–266). Render đối chiếu byte-identical 253–268 (xem §6) — bundle mới không đổi âm thanh render.
- **Kit:** `hidden_files/round268-p2/` + `round268-p2-postfix/`, copy từ kit 266, rename digit-safe 266→268 (kể cả `out/` — bài học §8.1-266), **0 leftover 266** trong code (trừ `ref*/`); `ref266/` 48 file mới tạo từ dữ kiện 266 pristine; `ref265/` 48 file, `ref264/` 48 file, `ref263/` 48 file, `ref265pf/` 7 file. `volkey268-gains.json` **đã bị sed làm hỏng lúc copy** (xem §8.2 mục 8 — 2 giá trị gain 0,266 → 0,268; đã khôi phục byte-identical file 266, md5 `ccfe9470`; **max volkey không bị ảnh hưởng** vì max lấy ở cửa [1,2), không phải [2,3)). **Sửa trong lúc setup:** `wait268-p2.sh` timeout stale `14:05Z` (kế thừa từ sed-copy — đợt 268 mở 17:35:51Z) → sửa tay thành `20:05:00Z` lúc 17:43Z, trước S1.
- **Verification kit: ĐÃ CHẠY + KHỚP 6/6** trên dữ kiện 266 pristine (`ref266/`) — xem §8. Chạy trước GO (17:43–17:50Z, trên #242).

## §1. Verdict — ĐO MỚI 268 (parent quyết FINAL ở §14.2-268)

- **Tone: ĐẠT — max 0,049051 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB). Chuỗi đề xuất **21 → 22**. Tệ hơn 266 (0,046872); biên thu lại 0,0081 → **0,0059 dB** — mỏng nhất kể từ 264. Top 5 toàn mp3 pan −0,5. Chưa vượt 0,053 dB nên chưa cần xem lại gain smoothing (đề xuất (q)-266), nhưng biên mỏng + bundle mới → theo dõi sát ở 269.
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,070592 dB** — TỐT HƠN 266 (0,075901) và 265 (0,068863) — xu hướng tệ dần 3 đợt (0,0546 → 0,0689 → 0,0759) ĐÃ ĐẢO CHIỀU. Pass c vid max 0,070592 dưới load1 0,82 (yên nhất đợt) — không còn tương quan tải rõ như 266.
- **Vid head (cửa sổ đầu): 3/4 SẠCH, max |head| 0,118365 dB** (a −0,036403 / b −0,008442 / c −0,118365 / d −0,012635; ngưỡng sạch 0,05 dB) — TỐT HƠN 266 (0/4, max 2,678009) nhưng CHƯA 4/4 → chuỗi GIỮ 0. **Phát hiện chính (trả lời (c)-266): pass c nổ (−0,118) ở load THẤP NHẤT đợt (0,82) với first-sound NHANH (165 ms) — KHÔNG phải do tải, cũng KHÔNG phải ramp khởi động muộn.** Mẫu cửa sổ đầu của c thưa nhất (n=21 vs 26/31/36) — xem §2.3.
- **Volkey v2: 8/8 ĐẠT (giới hạn đứng ≤0,30 dB), max 0,163 dB** (run1–8: 0,153 / 0,148 / 0,152 / 0,145 / 0,148 / 0,139 / 0,163 / 0,145). Dải 0,159–0,163 chỉ còn run7 (0,163) nằm trong; 7 run còn lại 0,139–0,153 (DƯỚI band cũ). Lag-fit 36–41 ms. KHÔNG outlier như run2-266 (0,219).
- **W1' (kfvol v2): 4/4 ĐẠT (ngưỡng 0,049 dB theo (k)-250), max 0,0291 dB** (run1–4 R: −0,0291 / −0,0261 / −0,0268 / −0,0217). **Chuỗi ≤0,0315 dB TÍNH LẠI: 0 → 1** — cả 4 run đều ≤0,0315. **"Lời nguyền run4" GÃY:** run4 R −0,0217 là THẤP NHẤT đợt (264/265/266 run4 đều cao nhất: −0,0293/−0,0293/−0,0330).
- **W1-head spike: KHÔNG tái phát.** Max 0,1660 dB (run1 v2) — trong dải 0,16 dB quen thuộc; spike ≥0,4 dB không xuất hiện đợt thứ 5 liên tiếp (sau 264).
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 10/44 case ≥0,90×** (tốt nhất kể từ 264 (10/44); 266: 0/44; 265: 4/44). **2 pass ĐẠT TRỌN 4/4 (d, q1 — đều 1,00×)** — lần đầu có pass trọn kể từ khi đo theo (ii); cả hai đều warmup 358 frame + load thấp. Warmup ≥300: 2/11 pass. Chuỗi GIỮ 0 (chưa ĐẠT chuẩn (ii)).
- **Postfix: SẠCH ×4 run AB, byte-identical flat==nested** (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`), start_time 0,978 cả hai, PSNR inf. Chuỗi sạch đề xuất **3 → 4**. Gãy postfix 263 tiếp tục KHÔNG tái hiện (lần thứ 3 liên tiếp 4/4).
- **(A) ĐẠT (P3-268): 0 mẫu RMS=0 ở mọi pass** — chuỗi đề xuất **3 → 4**. **Sampler v2 CHẠY (early-rate 15/17 = 88,2%)** — chuỗi BẬT đề xuất **1 → 2** (lần 2 liên tiếp).
- **tsc: exit 0** lúc 19:59:45Z (từ `apps/web`).
- **P2: 0 file trong mọi cửa DECODE** (theo quét của P3-268: DECODE 139 → 139, 0 F). **W1-268: 0 cửa — KHÔNG CÓ SỰ KIỆN** (T4-268 §8) → P2 KHÔNG thể vi phạm W1 đợt này; chuỗi 0-vi-phạm đề xuất GIỮ 0. Mọi phép đo P2 đều SAU GO (19:11:29Z), toàn bộ trên #245/#246/#247 — không phép đo nào vắt qua reboot (trừ 2 lần chạy lại, xem §7.2).

## §2. Tone / VID / vid head (pan a–d, 19:23:42–19:28:57Z, UI 5/5, boot #245/#246)

### §2.1 Tone — max 0,049051 dB, 0/56 ĐẠT

| pass | tone max (dB) | tại | load1 lúc bắt đầu |
|---|---|---|---|
| a | 0,047320 | mp3 −0,5 R | 3,11 |
| b | **0,049051** | mp3 −0,5 R | 1,77 |
| c | 0,048634 | mp3 −0,5 R | 0,82 |
| d | 0,044958 | mp3 −0,5 L | 3,40 |

- Max toàn đợt **0,049051 dB** (pass b, mp3 −0,5 R). Top 5 toàn mp3 pan −0,5 (b R +0,049051; c R +0,048634; a R +0,047320; b L +0,046480; c L +0,045394) — giống 266 (wav chiếm 4/5 top) thì đợt này mp3 chiếm 5/5 top. Tệ hơn 266 (0,046872); biên tới ngưỡng 0,055 dB thu lại 0,0081 → **0,0059 dB**. Chưa vượt 0,053 dB nên chưa xem lại gain smoothing ở pan −0,5 theo (q)-266 — nhưng biên mỏng nhất kể từ 264 (0,0063) và bundle đã đổi (v4 UI) → 269 theo dõi sát: nếu tone vượt 0,053 thì xem lại gain smoothing ngay.
- Input RMS: wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,070592 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 lúc bắt đầu |
|---|---|---|---|
| a | 0,049484 | −0,5 L | 3,11 |
| b | 0,051551 | −0,5 R | 1,77 |
| c | **0,070592** | +0,0 R | 0,82 |
| d | 0,031765 | +0,0 R | 3,40 |

- Tốt hơn 266 (0,075901) — xu hướng tệ dần 3 đợt (0,0546 → 0,0689 → 0,0759) ĐÃ ĐẢO CHIỀU. Pass tệ nhất (c, 0,070592) chạy lúc load THẤP NHẤT (0,82); pass yên nhất (d, warmup 358, clock 1,00×) lại tốt nhất (0,031765). Không còn tương quan tải rõ như 266 — VID đợt này giống nhiễu pass hơn là xu hướng hệ thống. Đề xuất (b)-266 (đo vid vào khe yên) ĐÃ ĐẠT ĐƯỢC một phần: 3/4 pass chạy lúc load1 ≤3,40.

### §2.3 Vid head (cửa sổ đầu) — 3/4 SẠCH, GÃY ở pass c (load thấp nhất)

| pass | head (dB) | load1 | first sound (ms) | warmup (frame) | n mẫu cửa sổ đầu vid |
|---|---|---|---|---|---|
| a | −0,036403 | 3,11 | 98 | 193 | 26 |
| b | −0,008442 | 1,77 | 137 | 243 | 31 |
| c | **−0,118365** | 0,82 | 165 | 219 | 21 |
| d | −0,012635 | 3,40 | 100 | 358 | 36 |

- Max |head| **0,118365 dB** — 3/4 SẠCH (ngưỡng 0,05 dB), tốt hơn 266 (0/4, max 2,678009) nhưng chưa 4/4 → **chuỗi GIỮ 0**.
- **Trả lời (c)-266:** head KHÔNG sạch 4/4 khi load bình thường — pass c nổ ở load thấp nhất đợt (0,82), first-sound nhanh (165 ms, so với 276–620 ms ở 266). Cả hai giả thuyết cũ đều bị loại cho pass c: (1) KHÔNG phải tải (load 0,82 là thấp nhất); (2) KHÔNG phải ramp khởi động muộn (first-sound 165 ms, trong dải bình thường 98–165 ms đợt này; warmup 219 frame cũng bình thường). Manh mối còn lại: **mẫu cửa sổ đầu của c thưa nhất (n=21)** — ít mẫu nhất trong 4 pass (a 26 / b 31 / d 36); cửa sổ đầu là trung bình trên ít mẫu nên nhạy nhiễu hơn. Đây là nhiễu lấy mẫu cửa sổ đầu, không phải hồi quy sản phẩm (verdict ngoài cửa sổ đầu vẫn ĐẠT cả tone lẫn VID; render đối chiếu byte-identical). Không đo sâu thêm đợt này — 269 theo dõi: nếu head lại nổ ở pass có n cửa sổ đầu thấp thì xác nhận tương quan n–head.
- Cửa sổ đầu tone SẠCH cả 4 pass (wav L +0,0191/+0,0188/+0,0191/+0,0196; mp3 L +0,0200/+0,0201/+0,0209/+0,0217 — theo `warmup268-results.txt`). Tone max GỒM cửa sổ đầu = 0,049051 dB (bằng max ngoài cửa sổ đầu); vid max GỒM cửa sổ đầu = 0,118365 dB (vẫn ≤0,12).
- Dropout thực **[0,0,0,0]** (thô [0,0,1,0] — 1 mẫu thô ở pass c TRƯỚC first sound, loại theo F-217-P2-2); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 (gate CLEAR trước mỗi run)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,163 dB; KHÔNG outlier

| run | xong (Z) | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) | load1 cuối run | boot |
|---|---|---|---|---|---|---|---|---|
| 1 | 19:39:42 | 3.243 | 196,8 | 0,153 | 38 | 0,033 | 4,85 | #246 |
| 2 | 19:41:45 | 3.898 | 258,5 | 0,148 | 39 | 0,048 | 10,62 | #246 |
| 3 | 19:43:48 | 3.042 | 202,4 | 0,152 | 37 | 0,040 | 9,13 | #246 |
| 4 | 19:46:00 | 3.303 | 279,3 | 0,145 | 38 | 0,034 | 2,92 | #246 |
| 5 | 19:48:09 | 4.239 | 94,2 | 0,148 | 41 | 0,063 | 4,46 | #246 |
| 6 | 19:50:06 | 4.943 | 108,5 | 0,139 | 38 | 0,035 | 2,99 | #246 |
| 7 | 19:51:58 | 5.401 | 39,3 | **0,163** | 36 | 0,021 | 1,12 | #246 |
| 8 | 19:53:50 | 5.329 | 83,3 | 0,145 | 41 | 0,064 | 0,82 | #246 |

- Max v2 toàn đợt **0,163 dB** (run7) lấy ở cửa [1,2) (kênh R) cả 8 run. **Lưu ý gains (xem §8.2 mục 8):** 2 mẫu gain tại ct≈2,01/2,03 s đã chạy với 0,268 thay vì 0,266 (+0,065 dB/mẫu) — chỉ ảnh hưởng cửa [2,3) với độ lệch RMS ≈ +0,002 dB (Δ [2,3) đo được +0,004…+0,043, không phải max); max v2 và verdict **không đổi**. Chạy lại analyze run7 với gains đã khôi phục: diff exit 0 (số y hệt).

- V2 max toàn đợt **0,163 dB** (run7). Tất cả 8 run ≤0,30 dB → **8/8 ĐẠT**. Dải ổn định cũ 0,159–0,163 dB: chỉ run7 (0,163) nằm trong; 7 run còn lại 0,139–0,153 (DƯỚI band) — band cũ đã gãy ở 266 và không hồi phục; KHÔNG cố ép số về band cũ.
- **KHÔNG outlier đợt này:** run2-266 (0,219 dB, phân bố mẫu [1,2) lệch) không lặp lại — phân bố mẫu [1,2) đợt này cân bằng hơn (n=59–70, mean_ct 1,481–1,524; run3 mean 1,524 cao nhất nhưng max chỉ 0,152). Lag-fit residual 0,021–0,064 dB (266: 0,015–0,219).
- Frame dao động 3.042–5.401 (266: 2.986–5.026) và firstSound 39,3–279,3 ms (266: 12,5–297,1 ms) — cùng mẫu nhiễu tải. Không run nào vắt qua reboot (tất cả trên #246).
- Cửa sổ [0,1) Δ (lag tiếng đầu, không tính verdict): run1 −0,721/−0,728; run2 −1,084/−1,093; run3 −0,483/−0,482; run4 −0,532/−0,541; run5 −0,650/−0,660; run6 −0,798/−0,807; run7 −1,051/−1,056; run8 −1,245/−1,253 dB.

### §3.2 Kfvol / W1' — 4/4 ĐẠT (ngưỡng 0,049); chuỗi ≤0,0315 TÍNH LẠI 0 → 1

Chạy 19:54–19:58:16Z (run1 ~19:54Z trên #246, trước reboot #66; run2–4 chạy lại 19:57:16–19:58:16Z trên #247 — xem §7.2). Gate CLEAR trước mỗi run.

| run | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | max \|Δ\| 5 cửa sổ (v1) | W1 cũ [0,2, 0,8) v1 |
|---|---|---|---|---|
| 1 | +0,0184 / **−0,0291** | −0,1660 / −0,1521 | 0,0581 | −0,0310 / −0,0581 (VƯỢT) |
| 2 | +0,0184 / **−0,0261** | −0,0440 / −0,0390 | 0,0327 | −0,0048 / −0,0327 (ĐẠT) |
| 3 | +0,0188 / **−0,0268** | −0,0179 / −0,0070 | 0,0237 | +0,0088 / −0,0181 (ĐẠT) |
| 4 | +0,0152 / **−0,0217** | −0,1209 / −0,1223 | 0,0585 | −0,0332 / −0,0585 (VƯỢT) |

- **W1' max 0,0291 dB (run1 R) — 4/4 ĐẠT** (ngưỡng 0,049 dB theo (k)-250). **Chuỗi ≤0,0315 dB TÍNH LẠI 0 → 1:** cả 4 run đều ≤0,0315 (max 0,0291, cách ngưỡng 0,0024 dB).
- **Run4 KHÔNG còn cao nhất:** run4 R −0,0217 là THẤP NHẤT đợt — "lời nguyền run4" (264/265/266 run4 đều cao nhất) GÃY ở 268. Kênh R W1' không còn trôi âm qua các run (run1 −0,0291 → run4 −0,0217, cải thiện dần).
- **W1-head: KHÔNG spike ≥0,4 dB.** Max 0,1660 dB (run1 v2) — trong dải 0,16 dB quen thuộc (261/262/263/265/266); run3 sạch 0,0179. Spike −0,42 dB run3-264 KHÔNG lặp lại đợt thứ 5 liên tiếp.
- W1 cũ (v1, [0,2, 0,8)): 2/4 ĐẠT (run2, run3) — bị kéo bởi W1-head; W1' là verdict đứng (4/4).
- Ramp R1 (chẩn đoán): run1 dL −0,0803 / dR −0,2807; run2 +0,1623 / −0,0386; run3 −0,0737 / −0,2642; run4 −0,1008 / −0,3021.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 10/44 case ≥0,90× (pan q1–q7 + a–d, 19:23:42–19:36:01Z, UI 5/5)

| pass | case ≥0,90× | warmup (frame) | load1 lúc bắt đầu | boot |
|---|---|---|---|---|
| a | 0/4 | 193 | 3,11 | #245 |
| b | 0/4 | 243 | 1,77 | #245 |
| c | 0/4 | 219 | 0,82 | #245 |
| d | **4/4** | 358 | 3,40 | #246 |
| q1 | **4/4** | 358 | 3,57 | #246 |
| q2 | 1/4 | 240 | 2,39 | #246 |
| q3 | 0/4 | 271 | 3,62 | #246 |
| q4 | 1/4 | 281 | 6,15 | #246 |
| q5 | 0/4 | 277 | 10,22 | #246 |
| q6 | 0/4 | 190 | 13,81 | #246 |
| q7 | 0/4 | 195 | 13,92 | #246 |

- **Tổng 10/44 case ≥0,90×** — tốt nhất kể từ 264 (10/44); 266: 0/44; 265: 4/44. **2 pass ĐẠT TRỌN 4/4 (d, q1)** — lần đầu có pass trọn kể từ khi đo theo chuẩn (ii). Vẫn **KHÔNG ĐẠT** chuẩn (ii) (chưa đủ pass trọn), chuỗi GIỮ 0. Tỉ lệ cao nhất ngoài d/q1 chỉ 0,94× (q4 sweep) và 0,91× (q2 mp3-steps).
- **Bằng chứng mới cho "tải là yếu tố áp đảo + warmup ≥300":** cả hai pass trọn (d, q1) đều warmup 358 frame (≥300) và chạy ngay sau reboot #65 lúc máy yên nhất (load1 3,40/3,57 lúc bắt đầu — thấp nhất đợt cho pass đo sau reboot); các pass warmup <300 đều ≤1/4 dù load thấp (c: load 0,82, warmup 219 → 0/4; q2: load 2,39, warmup 240 → 1/4). Warmup ≥300: **2/11 pass** (266: 0/11; 265: 3/11).
- **Đề xuất (f)-266 ĐÃ CÓ ĐÁP ÁN MỘT PHẦN:** 268 đo được 10/44 (không ≤5/44) nên CHƯA đề xuất xem lại chuẩn (ii) — nhưng 2 pass trọn 1,00× chứng tỏ chuẩn (ii) ĐẠT ĐƯỢC khi máy yên + warmup ≥300; đồng hồ KHÔNG phải điểm yếu đứng tuyệt đối. Giữ chuẩn (ii) + mục tiêu warmup ≥300; 269 đo tiếp vào khe yên (đặc biệt ngay sau reboot khi máy yên nhất).

## §5. Postfix — SẠCH ×4 run AB + ducking + 1-clip + preview đa-lá

### §5.1 AB mix flat240/nested240 — 4/4 byte-identical (19:19:43–19:22:29Z)

- flat240 == nested240 mọi run (cả 4 run): wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0`; **start_time 0,978 cả hai**; PSNR inf; W1/W2/W3 dL = dR = 0,0000 (cả aligned); S1/S2 dL = dR = 0,0000; frames t=2 đỏ 253 / t=4 xanh 254 / t=0,5 đen / t=6,2 xanh 254 / t=7,5 đen (khớp 266); grid [5,50,5,75) L −31,6847 / R −31,7637.
- Chuỗi sạch đề xuất **3 → 4**. Gãy postfix 263 tiếp tục KHÔNG tái hiện (lần thứ 3 liên tiếp 4/4 render byte-identical) — điều tra đóng, chỉ mở lại nếu gãy tái xuất.
- **Lưu ý chạy AB (trung thực):** lần chạy đầu P2 gọi nhầm `node measure268pf.mjs` (chỉ là thư viện export, không có driver — exit 0, log rỗng, file AB vẫn là bản 266 đổi tên). P2 phát hiện qua mtime file + log rỗng và chạy LẠI đúng driver `render268pf-mix.mjs` 4 lần (mỗi lần lưu `measure268pf-ab-results-runN.json` riêng). Preview đa-lá lần đầu chạy trên render 266 cũ nên cũng CHẠY LẠI sau khi AB tươi xong (xem §5.3).

### §5.2 Ducking + 1-clip

- Ducking M1: **−1,2185 / −1,2381 dB** (266: −1,2185 / −1,2381 — KHỚP TUYỆT ĐỐI tới 4 chữ số); M0 0,0000.
- 1-clip grid: −21,06…−21,08 dBFS tới 5,5 s ([0,00–0,25) L −21,4948 / R −21,4716; [5,25–5,50) L −21,0793 / R −21,0591 — khớp 266 tới 4 chữ số sau dấu phẩy ở các ô đã đối chiếu); số đuôi **[5,50, 5,75) L −31,6955 / R −31,7589** (266: −31,6955/−31,7589 — khớp tuyệt đối); [5,75–6,00) null (im sau khi clip hết).

### §5.3 Preview đa-lá (chạy LẠI trên render tươi 19:22:45Z)

- Max |Δ| aligned **0,0151 dB** (W1 +0,0070/−0,0094; W2 +0,0135/−0,0025; W3 +0,0151/+0,0086); warmup-throwaway 324 frame (266: 343).

## §6. Render đối chiếu 6-spec + tsc

- Render đối chiếu 19:14:31Z: 6-spec khớp 263/264/265/266 tới 2 chữ số; md5 byte-identical 253–268 (wav pm1 `921be1f1`, pm0.5 `02f78807`, p0 `450a043c`, p0.5 `42f8927e`, p1 `c9943822`, vid-p−0,5 `d646d1db5`; mp4 pm1 `0c5bc256`, pm0.5 `5f97ac06`, p0 `34f3d604`, p0.5 `a6c9a27c`, p1 `737405b3`, vid-p−0,5 `43665a55`). `rvk268.wav` `e332aa90`; `kfvol237.wav` `ded03b96`, rms −25,33/−25,34.
- RMS (dBFS, 4 chữ số — từ `render268-results.json`):

| spec | L | R |
|---|---|---|
| pm1 | −27,1118 | — (mono L) |
| pm0.5 | −27,8237 | −35,4800 |
| p0 | −27,1095 | −27,1260 |
| p0.5 | −35,4752 | −27,7771 |
| p1 | — (mono R) | −27,1176 |
| vid-p−0,5 | −33,8378 | −41,5572 |

- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 19:59:45Z** (sau khi W1 chưa mở — W1-268 0 cửa, xem §7.3).

## §7. DECODE / W1 / reboot — timeline + đối chiếu luồng khác

### §7.1 DECODE-268 (P3-268 là thẩm quyền; P3 đã nộp — LIMITS mtime 19:57:06Z)

- S1a **[17:51:55Z, 17:52:14Z]** (smoke att1 THẤT BẠI — probe selector không bấm được nút phát xuôi; trên #242). S1 **[17:53:54Z, 17:57:12Z]** (smoke att2 exit=0 trên #243). G1 **[17:57:12Z, 17:57:34Z]** (22 s — marker HẠ trong gap). D1a **[17:57:34Z, 18:25:52Z]** (driver lần 1 trên #243: long OK 18:02:50Z, a OK 18:10:47Z, bị reboot #63 cắt trong lúc chờ pass b; trap GO 18:25:52Z). D1b **[18:27:55Z, 18:36:55Z]** (driver lần 2 trên #244: long OK 18:33:19Z, bị reboot #64 cắt; trap GO 18:36:55Z). G2 **[18:36:55Z, 18:38:03Z]** (68 s). D1c **[18:38:03Z, 19:11:29Z]** (driver lần 3 trên #245: long OK 18:43:07Z, a OK 18:48:47Z, b OK 18:56:41Z, c OK 19:04:35Z, d OK 19:11:29Z). **GO 19:11:29Z (driver kết thúc bình thường), 5/5 OK att1.** P2 quan sát marker VẮNG lúc 19:13:21Z, gate CLEAR 19:13:32Z.
- **CẢNH BÁO trap-GO giả (P2 ghi nhận, P3 là thẩm quyền):** driver lần 1 và lần 2 đều ghi "MARKER DECODE-MEASURING GO (trap, driver-268 ket thuc/bi kill)" khi bị reboot giết (18:25:52Z, 18:36:55Z) dù chỉ xong 2/5 và 1/5 pass — GO này là artifact của trap EXIT, KHÔNG phải GO thật. P2 KHÔNG đo theo hai GO giả này (chờ driver lần 3 chạy lại + GO thật 19:11:29Z). Tiền lệ cùng mẫu: attempt-done exit=0 của T4 (F-266-T4-2).
- Đề xuất DECODE 268: **139 → 139 (0 F)** (P3-268 §13.2; chỉ P3 + 3 file daemon-append trong các cửa) — parent/T10 phán.
- **(A) ĐẠT — 0 mẫu RMS=0 ở mọi pass** (P3 §10.1: long/a/b/c/d/smoke, ph1, sau first sound; 0 chuỗi ≥3). Chuỗi (A) đề xuất **3 → 4**. **Sampler v2 CHẠY (early-rate long+a 15/17 = 88,2% > 15%)** — `SAMPLER268-ON` 18:10:56Z; chuỗi BẬT đề xuất **1 → 2 (lần 2 liên tiếp)**. **Drift S2: 67/435/430 — CẢI THIỆN cả 3 số** (266: 98/570/558), chuỗi cải thiện đề xuất **0 → 1**. **N11b n 86 → 88** (2 điểm mới b/c, median 2,388, mean 2,992, ĐẠT 80/88); re-decode 181/240 → 186/245 (5/5 nhanh hơn); PFR 0/375; demux pool GIỮ 85.
- **Sự kiện im lặng 13,7 s ở long #244 (P3 §10.10, bảo toàn — KHÔNG tính vào (A) chính thức):** 235 mẫu RMS=0 liên tiếp (idx 1524–1758), playhead đóng băng ~250,37, do rebuild #3 decode 43.654 ms dưới tải nặng (loadPreClick 5,42). Đây là sự kiện (A) thật đầu tiên quan sát được sau nhiều đợt — nhưng long #244 là pass bị supersede (JSON tại chỗ đã bị long #245 ghi đè) nên KHÔNG tính vào (A) chính thức theo quy ước đứng. P2 ghi nhận để T1/T5/T01 đối chiếu (decode 43,6 s có tái hiện không).
- P2: **0 file trong mọi cửa DECODE** — mọi lần ghi của P2 đều NGOÀI cửa: setup kit 17:42–17:45Z (trước S1a 17:51:55Z) + mọi phép đo SAU GO 19:11:29Z. Ghi vào /tmp (wait log, flag log) không tính (đã bị reboot wipe 5 lần).

### §7.2 Reboot #62/#63/#64/#65/#66 — 5 reboot trong đợt

| # | btime mới | boot mới | boot cũ sống | boot_id mới | giết (liên quan P2) |
|---|---|---|---|---|---|
| #62 | 17:52:26Z | #243 | #242: 1.040 s | `eece0fe8-2f72-4a80-8bfe-e564ed4eb88f` | wait268-p2 #1 (pid 59797) + smoke att1 của P3 (đã fail trước đó) + /tmp WIPE lần 1 (verify dir `/tmp/v2check268` MẤT — verification đã xong trước đó, số đã ghi; xem §8) |
| #63 | 18:25:14Z | #244 | #243: 1.968 s | `e2b6becf-568f-4d09-becc-7d4a8ee65a2b` | driver-268 lần 1 (trap GO giả 18:25:52Z) + wait268-p2 #2 + /tmp WIPE lần 2 |
| #64 | 18:36:22Z | #245 | #244: 668 s | `b7c32f06-5bfb-4639-8caf-2b2a8c5cbb52` | driver-268 lần 2 (trap GO giả 18:36:55Z) + wait268-p2 #3 + /tmp WIPE lần 3 |
| #65 | 19:26:23Z | #246 | #245: 3.001 s | `71f03a97-180d-4196-a33b-d688baac104f` | **pan d của P2 đang chạy** (chưa xong — CHẠY LẠI 19:28:06Z, exit=0) + wait268-p2 #4 + /tmp WIPE lần 4 (log pan d/q1–q7 + flag log MẤT — số trong JSON kết quả còn nguyên) |
| #66 | 19:54:41Z | #247 | #246: 1.698 s | `9018aeb3-3a0e-4a0e-9709-98e82104ac5d` | **kfvol run2-attempt1 của P2** (started 19:54:52Z — xem ghi chú dưới; cases {} rỗng, LOẠI, CHẠY LẠI 19:57:16Z) + wait268-p2 #5 + /tmp WIPE lần 5 |

- Số hiệu #62–#66 theo chuỗi liên tục (#61 ở mở đợt — T1-268 §4; P3-268 §13.2 ghi #62/#63/#64 khớp từng mốc). Parent/T10 phán THẬT/KHÔNG cho cả 5.
- **Ghi chú kfvol run2-attempt1 (trung thực — timeline chưa ngã ngũ hoàn toàn):** file `kfvol268-xcheck-results.json` (987 B, cases {}) có startedZ 19:54:52Z + finishedZ 19:55:16Z — SAU btime #247 (19:54:41Z). P2 không xác định được tiến trình nào đã chạy attempt này sau reboot (session exec của P2 bị service restart gián đoạn đúng lúc đó; có thể runtime đã chạy lại lệnh sau khi khởi động lại). P2 LOẠI attempt này (0 mẫu, không dùng làm dữ kiện) và chạy lại run2/3/4 sạch trên #247 (19:57:16–19:58:16Z, cases đầy đủ). Không có phép đo P2 nào khác bị ảnh hưởng.
- P2 phát hiện reboot độc lập bằng kiểm lại `/proc/stat` btime + boot_id sau mỗi lần session chờ bị gián đoạn (cùng mẫu 265/266) — không tin kết quả cũ.
- Lệch đồng hồ giữa các boot ~20–38 s (T4-268 §9.1: ~20 s; P3-268: ~40 s) — mọi mốc giờ sát reboot ghi rõ theo đồng hồ nào; P2 ghi mốc theo `date -u` lúc quan sát.

### §7.3 W1-268 — 0 cửa, KHÔNG CÓ SỰ KIỆN (P2 không vi phạm — không thể vi phạm)

- **W1-268: 0 cửa (0 attempt → không có cửa W1 nào)** — T4-268 §8 (T4 là thẩm quyền): không file W1-ACTIVE nào từng tồn tại trong đợt (grep poll-t4.log + chain-t4.log = 0; ls 3 đường = không có lúc T4 đóng 19:38:59Z). P2 tự kiểm: gate268.sh CLEAR ở mọi lần kiểm (17:43:26Z, 19:13:32Z, 19:27:57Z, 19:55:58Z); wait268-p2 (5 kiếp, qua 5 reboot) không ghi nhận W1-ACTIVE nào trong cả đợt.
- **P2: 0 lần ghi trong W1 (không thể có — không có cửa).** Chuỗi 0-vi-phạm đề xuất **GIỮ 0** (parent-266 đã phán GIỮ 0; đợt 268 không thêm vi phạm — parent phán). Bài học F-266-P2-1 (gate-check NGAY TRƯỚC khi viết) vẫn được P2 áp dụng: gate-check lần cuối ngay trước khi viết LIMITS này (xem §8.2).
- **Yên #132:** T4-268 là thẩm quyền (P2 không phán). T4 LIMITS đã nộp 19:38:59Z.
- P1-268 (arm J): **CHƯA NỘP lúc P2 đóng (20:13Z)** — P2 không đối chiếu được arm J tới 4 chữ số đợt này; T10/parent đối chiếu khi P1 nộp. P4-268 đã đối chiếu P2 từ `analyze268-results.txt` (viết lại 19:36Z): tone/VID/head/clock KHỚP từng số (xem §7.4).
- T7/T2/T5/T56/T8/T9/T10: T1/T2/T4/T5/T7/T01/P3/P4 đã nộp đủ 3 cờ lúc P2 đóng; T56/T8/T9/T10 chưa nộp lúc P2 kiểm 20:01Z — (m)/ENOSPC/Replay/pin/CA/Yên #132/O8 do các luồng đó + T10 tổng hợp.

### §7.4 Đối chiếu độc lập P4-268 (đã nộp — LIMITS mtime 20:00:17Z)

- P4-268 §4 đối chiếu P2 từ `analyze268-results.txt`: **tone 0/56 max 0,049051; VID 0/28 max 0,070592; vid head 3/4 SẠCH (c 0,118365); clock 10/44; audiomix IDENTICAL 4 chữ số; duck −1,2 dB; preview 0,0151 dB — KHỚP TỪNG SỐ với P2.** Volkey: P4 đo độc lập 8/8 ĐẠT, max 0,2189 dB (khác max của P2 0,163 dB — khác run/phương pháp, cùng verdict ĐẠT; P4 dùng `volkey268-p4.py` trên preview riêng). Kfvol của P4 là STALE (đọc file 266 trước khi P2 chạy lại) — P4 ghi rõ không dùng; số kfvol cuối là của P2 (§3.2).

## §8. Verification kit + thiếu sót

### §8.1 Verification — KHỚP 6/6 trên dữ kiện 266 pristine (ref266/)

Chạy trước GO 17:43–17:50Z (`/tmp/v2check268`: copy ref266 → rename 266→268, key render JSON `r266-*` → `r268-*` (chỉ nhãn), sed WDIR đầy đủ; wav tham chiếu `rvk268.wav`/`kfvol237.wav` byte-identical 253–268 nên dùng làm reference cho 266 là hợp lệ):

| thành phần | tái hiện | đã công bố 266 |
|---|---|---|
| analyze (tone/vid/vid head) | tone max 0,046872 (pass c wav −0,5 L); vid max 0,075901; vid head a −2,678009 | khớp từng số (chỉ khác nhãn `pan266a`→`pan268a`) |
| max (6 chữ số) | diff stdout-vs-266 exit 0 | khớp hoàn toàn (0 dòng diff) |
| warmup | a 203 / b 139 / c 182 / d 203 | khớp từng số (chỉ khác nhãn `ĐỢT 266`→`ĐỢT 268`) |
| clock (a–d, q1–q7) | 0/4, 0/4, 0/4, 0/4, 0/4, 0/4, 0/4, 0/4, 0/4, 0/4, 0/4 (0/44); diff exit 0 | khớp |
| volkey run4 | v2 max 0,161 dB; [0,1) Δ −1,023/−1,032 | khớp §3.1-266 từng số (run4 = 0,161) |
| kfvol run4 | W1' v2 R −0,0330 dB; W1-head v2 −0,1637/−0,1608; ramp R1 −0,0912/−0,2979 | khớp §3.2-266 từng số |

- **PHÁT HIỆN MỚI — file `*-analyze-run*.txt` trong kit là STALE chuỗi 265 (P2-266 §8.1 đã "khớp" nhầm nhãn):** `volkey266-analyze-run4.txt` + `kfvol266-analyze-run4.txt` trong kit 266 (mtime 11:39, giờ copy kit) chứa số của **265** (volkey 0,144 dB; kfvol W1' R −0,0293) chỉ đổi nhãn 265→266 — diff với file 265 gốc chỉ khác nhãn. P2-266 đã verify volkey/kfvol trên dữ kiện **265** (ref265) nên "khớp" của họ là khớp với 265, không phải tái hiện 266. P2-268 verify ĐÚNG CÁCH: chạy lại trên dữ kiện **266** (ref266) và đối chiếu với số đã công bố trong LIMITS §3.1/§3.2-266 — KHỚP từng số (volkey run4 0,161; kfvol run4 R −0,0330). **SỬA GỐC đợt này: P2-268 lưu stdout thật của MỌI lần analyze vào `volkey268-analyze-runN.txt` / `kfvol268-analyze-runN.txt` (xem §3), nên ref268 cho đợt sau sẽ là dữ kiện thật — chuỗi stale này DỪNG ở 268.**
- **Cạm bẫy gặp khi setup verify (bổ sung §8.1-266):** `clock268.py` KHÔNG in gì khi chạy không có argv — phải truyền đủ suffix `a b c d q1 q2 q3 q4 q5 q6 q7` (P2 chạy lần đầu quên argv, file verify rỗng, phát hiện ngay và chạy lại — diff exit 0). `kfvol268-xcheck-analyze.py` cần `out/kfvol237.wav` trong thư mục verify (file này KHÔNG có trong ref266 — phải copy tay từ kit root, như `out/rvk266.wav` ở 266).
- **/tmp WIPE 5 lần trong lúc verify/chờ (reboot #62–#66, mỗi lần wipe một lần):** thư mục `/tmp/v2check268` + log wait/flag MẤT HOÀN TOÀN sau reboot #62 (17:52:26Z). Verification đã xong TRƯỚC đó (17:43–17:50Z) và số đã ghi trong LIMITS này; kit `ref266/` trong hidden_files còn nguyên nên đợt sau verify lại được. Bài học: kết quả verify chỉ tin khi đã ghi vào LIMITS/kit, không để duy nhất ở /tmp.

### §8.2 Thiếu sót (trung thực)

1. **P1-268 chưa nộp lúc P2 đóng** — không đối chiếu được arm J tới 4 chữ số; P4 đã đối chiếu tone/volkey/clock của P2 (xem §7.4) nên phần lõi đã có đối chiếu độc lập.
2. **Vid head pass c (−0,118365) chưa đo sâu thêm** — chỉ có manh mối n mẫu thưa (n=21); không chạy pass lặp để xác minh (hạn nộp ~19:35Z đã qua khi đo xong; load đã lên 10–14 lúc cuối đợt). Verdict KHÔNG ĐẠT 4/4 đã đủ dữ kiện; tương quan n–head để 269 kiểm.
3. **T56/T8/T9/T10 chưa nộp lúc P2 nộp** — (m)/ENOSPC/Replay/pin/CA/Yên #132/O8 chờ các luồng đó; P2 chỉ ghi quan sát trực tiếp của mình (§7).
4. **Pan d + kfvol run2-attempt1 bị reboot giết, phải chạy lại** (xem §7.2) — số cuối đều là lần chạy lại sạch trên boot mới; attempt lỗi LOẠI hoàn toàn, không dùng làm dữ kiện.
5. **Lần chạy AB đầu gọi nhầm file thư viện** (xem §5.1) — phát hiện qua log rỗng + mtime stale, chạy lại đúng driver; số cuối đều từ 4 run AB tươi.
6. **W1-268 0 cửa nên gate b2watch của T9 không được kiểm chứng thêm đợt này** (T4-268 §8) — không phải thiếu sót của P2, ghi nhận để 269 theo dõi.
7. **Tone biên mỏng (0,0059 dB)** — tệ hơn 266 dù load thấp hơn; chưa rõ có phải do bundle v4 UI không (audioEngine không đổi, render byte-identical). 269 theo dõi: nếu tone vượt 0,053 dB thì xem lại gain smoothing ở pan −0,5 ngay.
8. **Lỗi sed làm hỏng `volkey268-gains.json` lúc copy kit (P2 tự phát hiện khi rà lại LIMITS trước khi nộp, 20:08Z):** `sed -i 's/266/268/g'` đã thay 2 giá trị gain `0,266` → `0,268` trong bảng gains (2 mẫu tại ct≈2,01/2,03 s, trong cửa [2,3)). Cả 8 preview run volkey đã chạy với gains này — mẫu preview tại 2 điểm đó cao hơn đúng +0,065 dB, làm RMS cửa [2,3) lệch ≈ +0,002 dB. **Max v2 và verdict KHÔNG đổi:** max lấy ở cửa [1,2) cả 8 run; Δ [2,3) đo được +0,004…+0,043. P2 đã khôi phục file bằng copy nguyên từ file 266 (md5 `ccfe9470`, byte-identical file 266) và chạy lại analyze run7: diff exit 0. **Bài học đứng:** KHÔNG sed toàn bộ file dữ liệu số — chỉ sed file code/script; file `.json` dữ liệu phải copy nguyên (xem §9 (h) mục 7). Ghi chú thêm: md5 `7c4289a8` mà P2-266 ghi là "byte-identical 263/264/265/266" KHÔNG khớp file 266 trên đĩa (`ccfe9470`) — con số đó đã sai từ 266, P2-268 không dùng nữa.

## §9. Đề xuất cho 269 (P2)

- (a) **Tone:** chuỗi 21 → 22 (đề xuất). Biên 0,0059 dB — mỏng nhất kể từ 264. Nếu 269 tone vượt 0,053 dB thì xem lại gain smoothing ở pan −0,5 ngay (ngưỡng hành động từ (q)-266).
- (b) **VID:** xu hướng tệ dần ĐÃ ĐẢO (0,0759 → 0,0706). Giữ đo vào khe yên; nếu 269 VID lại >0,07 ở pass yên thì mới xem là xu hướng thật.
- (c) **Vid head:** 3/4 sạch đợt này — pass c nổ ở load thấp nhất + first-sound nhanh → LOẠI cả hai giả thuyết tải/ramp-muộn. 269 kiểm tương quan n mẫu cửa sổ đầu – head: nếu head lại nổ ở pass có n thấp thì xác nhận nhiễu lấy mẫu cửa sổ đầu.
- (d) **Volkey:** giữ nguyên 8 run; band 0,159–0,163 đã gãy hẳn (chỉ run7 trong band) — KHÔNG cố ép số về band cũ. Theo dõi phân bố mẫu [1,2) như 266/268 (n<70 + mean_ct lệch >0,02 → ghi nhận là nhiễu tải, không phải lỗi gain).
- (e) **W1':** chuỗi ≤0,0315 TÍNH LẠI 0 → 1 (đề xuất). Run4 không còn cao nhất — hết theo dõi "lời nguyền run4", theo dõi max toàn đợt thay cho run4 riêng.
- (f) **Đồng hồ:** 10/44 (tốt nhất kể từ 264) + 2 pass trọn 1,00× — CHƯA đề xuất xem lại chuẩn (ii). Giữ chuẩn (ii) + warmup ≥300 mục tiêu; đo vào khe yên, ĐẶC BIỆT ngay sau reboot khi máy yên nhất (d/q1 đợt này là bằng chứng); nếu 269 lại ≤5/44 thì đề xuất parent xem lại chuẩn (ii) hay chấp nhận đồng hồ là điểm yếu đứng.
- (g) **Postfix:** chuỗi sạch 3 → 4 (đề xuất). Gãy 263 đóng điều tra (3 đợt liền 4/4 không tái hiện).
- (h) **Kit verification:** chạy ĐẦU đợt như 265/266/268 — và NHỚ: (1) redirect stdout vào file kết quả ngay; (2) rename cả `out/` khi copy kit; (3) kiểm timeout trong `wait*-p2.sh` sau mỗi lần sed-copy; (4) `clock*.py` phải truyền đủ suffix argv; (5) verify volkey/kfvol trên dữ kiện ĐỢT TRƯỚC THẬT (refNNN) và đối chiếu với số đã công bố trong LIMITS, KHÔNG tin file `*-analyze-run*.txt` trong kit (nay đã sửa gốc — ref268 là dữ kiện thật); (6) KHÔNG gọi `node measure*pf.mjs` trực tiếp (chỉ là thư viện) — driver AB là `render*pf-mix.mjs`, chạy 4 lần; (7) **KHÔNG sed file dữ liệu số** — `volkey*-gains.json` và mọi file `.json` dữ liệu phải copy nguyên, chỉ sed file code/script (lỗi sed 268: 0,266 → 0,268, xem §8.2 mục 8).
- (i) **Reboot:** đợt này 5 reboot (#62–#66) — mẫu đúng: đợi GO thật rồi mới đo (KHÔNG đo theo trap-GO giả của driver bị giết); mọi lần chạy bị giết thì CHẠY LẠI và LOẠI attempt lỗi hoàn toàn; kiểm lại btime/boot_id sau mỗi lần session bị gián đoạn.

---
*P2-268 nộp: `docs/PHASE9_ROUND268_P2_LIMITS.md` + `.done` + `paths-loop/phase9-round268-p2.txt`. Không viết §14.2. Không sửa MEMORY.md.*
