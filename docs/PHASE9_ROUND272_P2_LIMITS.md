# PHASE9_ROUND272_P2_LIMITS — P2-272 (tone / volkey v2 / W1' / đồng hồ / postfix — ĐO TRÊN BUNDLE MỚI DpsjYYVi)

Đợt 272 — đợt thứ 79 thực chạy theo hướng mới (đợt 267 BỎ QUA vì chốt chặn main-chat).
Mở đợt: 20:35:51Z 10/12/2026 (03:35:51 +07 11/12). Hạn cứng 23:35:51Z (06:35:51 +07 11/12).
Nộp: LIMITS chốt ~22:30Z 10/12/2026 (xem mtime/.done). Trước FREEZE ~22:35:51Z.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo parent-271 (agg `docs/PHASE9_ROUND271_LIMITS.md` 97.514 B / `42193142`, ĐỢT SẠCH #49):** r271 = 14/50/30/28; 204–271 = 861/3.445/3.208/3.161; (q) parent-271 = 75. Tone ĐẠT 0/56, max 0,047333 dB, chuỗi 24→25; VID 0/28 (max 0,107909 dB — tệ hơn 270/269, sát giới hạn 0,12 dB); vid head 2/4 SẠCH, max |head| 0,700022 dB (chuỗi 4/4 GIỮ 0); tương quan first-sound ↔ |head| đơn điệu + warmup tách sạch (a 312 + d 273 sạch; b 187 + c 224 nổ); volkey 8/8 ĐẠT (max 0,166 dB); W1' 4/4 ĐẠT (max 0,0276 dB; chuỗi ≤0,0315 dB 3→4); W1-head spike KHÔNG tái phát (đợt thứ 8); đồng hồ KHÔNG ĐẠT chuẩn (ii) — 0/44 case ≥0,90× (tệ nhất kể từ 266); warmup ≥300 (a 312) KHÔNG khôi phục đồng hồ; quan sát trần ~0,87× + nghi rAF bị bóp nhịp; postfix SẠCH ×4 (chuỗi 6→7); (A) ĐẠT (chuỗi 0→1); sampler v2 CHẠY (chuỗi BẬT 4→5); DECODE 270→291 (21 F); OUTAGE #28 + #29; CA #106 + #107 đều KHÔNG TÍNH (parent phán trực tiếp).
- **Boot lúc mở: #255** (btime 1796934908 = 20:35:08Z, boot_id `a8df2a27-3538-45aa-bc52-d8f29e7a55f3` — P2 kiểm trực tiếp lúc 20:41Z: uptime 6 phút @20:41:11Z → boot ~20:35:08Z, KHỚP brief; /proc/1 mtime 1796934925). **Reboot #74** (#254→#255, 20:35:08Z, ~43 giây TRƯỚC khi đợt mở — T01-272 chỉ báo cáo sự kiện, parent quyết THẬT/KHÔNG ở §14.2-272). **/tmp WIPE #21** (0 item lúc mở đợt).
- **Reboot #75 TRONG ĐỢT (#255→#256, 21:05:43Z, boot_id `bc5b4d1e-bcea-40ac-8b3f-dd837aa124ad`):** P2 phát hiện trực tiếp 21:06:48Z (uptime 1 phút; /tmp/wait272-p2.log MẤT; wait script CHẾT). #255 sống 1.835 s (20:35:08Z→21:05:43Z). **/tmp WIPE #22** (verify dir `/tmp/v2check272` + bản nháp probe rAF trong /tmp MẤT — nhưng `verify272-out.txt` ĐÃ copy vào kit trước đó nên còn nguyên; xem §8.1). Wait script khởi động lại 21:07:28Z trên #256 (boot mới ghi trong log). Kit nguyên vẹn (kiểm 21:07Z: 135 item; volkey272-gains.json md5 `ccfe9470…` KHÔNG ĐỔI). DECODE driver của P3 bị giết giữa pass a — P3 khởi động lại driver + watcher 21:09:34/21:09:37Z trên #256 (xem §7.1). **KHÔNG có reboot nào khác trong đợt** (boot_id `bc5b4d1e…` không đổi từ 21:07Z tới lúc đóng).
- **Bundle — ĐỔI GIỮA ĐỢT (P1-272 flip dist 20:48–20:49Z):** lúc mở đợt dist vẫn `index-DSS_eF7i.js` (1.861.653 B, md5 `2fd52e17` — P2 kiểm 20:41Z + wait log 20:47:43Z, KHỚP 271). P1-272 rebuild từ source hiện tại (run272.sh dòng 170: `cp -r "$STAGE"/. dist/` + xóa bundle cũ) → dist chỉ còn **`index-DpsjYYVi.js`, 1.861.649 B, md5 `9ef8c5314366fa61f4aed292d8bc0b60`** (wait log 20:49:14Z; P2 kiểm lại 21:07Z + trước mỗi phép đo: md5/size KHÔNG ĐỔI). Rebuild byte-identical với build P1-271 (cùng md5 `9ef8c531…` — build xác định). **Mọi phép đo preview P2 đợt này đều trên DpsjYYVi** (pan272.mjs báo `bundleName=index-DpsjYYVi.js` ở cả 11 pass). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI (giống 269/270/271) → đường âm thanh cùng code; tone 272 so với 271 là so sánh XUYÊN BUNDLE (DpsjYYVi vs DSS_eF7i), không phải hồi quy code âm thanh. `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI (giống 263–271) — render đối chiếu byte-identical 253–272 (xem §6). DSS_eF7i KHÔNG còn file nào dưới `~/workspace` (find toàn workspace 20:56Z: 0 kết quả).
- **P1-272 ĐÃ NỘP (LIMITS 22.544 B / `.done` có, 22:21Z): tone DpsjYYVi ĐẠT — 2 lần đo độc lập: lần 2 (chính) max 0,047620 dB, lần 1 max 0,048382 dB, 0/56 vượt.** Đối chiếu với P2 đợt này (0,048288 dB): 3 phép đo độc lập cụm 0,0476–0,0484 dB — KHỚP (xem §2.1). P1 đo qua staging + vite dev cổng 5293/5294; P2 đo qua dist chung cổng 5193/5194 — hai đường độc lập, cùng bundle, cùng kết luận.
- **DECODE-272 (P3-272 là thẩm quyền, LIMITS 25.394 B / `.done` có, 22:13Z): S1 marker 20:52:22Z; driver D1a chạy 20:55:50Z trên #255 (long OK att1 21:00:51Z) — BỊ GIẾT bởi reboot #75; khởi động lại 21:09:34Z trên #256, long chạy lại att1 OK 21:14:39Z, a OK 21:23:18Z, b OK 21:28:58Z, c OK 21:35:20Z, d OK 21:40:09Z; GO 21:40:09Z (5/5 OK att1, single driver trên #256; dòng "ket thuc binh thuong" + 5/5 OK — GO THẬT, không phải trap-GO giả; xem §7.1).** P2 KHÔNG đo trước GO. Mọi phép đo P2 sau GO (render đối chiếu đầu tiên 21:53:07Z — sau GO 13 phút vì W1 attempt 1–3 của T4 chiếm 21:40:41–21:52:59Z, xem §7.3). **P2: 0 file trong mọi cửa DECODE.**
- **Kit:** `hidden_files/round272-p2/` + `round272-p2-postfix/`, copy từ kit 271, rename digit-safe 271→272 (kể cả `out/`; KHÔNG rename `ref*/` — bài học 271: rename làm đổi tên cả `ref270/` đã tránh bằng prune `ref*` khi rename), sed CHỈ file code/script (`*.mjs`/`*.py`/`*.sh`/`*.ts`) — **KHÔNG sed file `.json` dữ liệu** (`volkey272-gains.json` md5 `ccfe94705830c46ec820e83d70c25a02`, byte-identical file 271 — kiểm lại sau mọi thao tác). `wait272-p2.sh` timeout sửa `17:05Z` → `23:05:00Z` lúc 20:44Z, trước S1. `ref271/` 48 file + `ref271pf/` 8 file MỚI TẠO từ dữ kiện 271 thật trong kit root (theo mẫu 270 dựng `ref269/`; + `verify271-out.txt` lưu thêm vào `ref271/` làm bằng chứng). `wait272-p2.sh` chạy nền từ 20:47:43Z (log `/tmp/wait272-p2.log` — chỉ ghi stdout ra /tmp, không ghi file kit; CHẾT theo reboot #75, khởi động lại 21:07:28Z; dừng sạch ở cuối đợt, xem §7.3).
- **Verification kit: ĐÃ CHẠY + KHỚP 6/6** trên dữ kiện 271 pristine (`ref271/`) — xem §8. Chạy 20:47–20:49Z trên #255, trước S1. Kết quả ghi trong `round272-p2/verify272-out.txt` (34.535 B — bản `/tmp/v2check272/verify272-out.txt` mất theo WIPE #22; bản kit còn nguyên).
- **Kỷ luật gate (bài học F-269-P2-1): gate-check NGAY TRƯỚC MỖI lần ghi/chạy** — P2 kiểm `gate272.sh` trước mọi lần chạy đo, mọi lần ghi file kit, và trước khi viết LIMITS này (CLEAR 22:28:04Z). Các mốc gate CLEAR: 20:43:58Z, 20:47:43Z (wait), 21:53:07Z (render), 21:53:18Z (vk), 21:53:22Z (kfvol-render), 21:53:34Z + 21:53:35Z (probe ×2), 21:53:35Z (pan a), 21:54:35Z (b), 21:55:25Z (c), 21:56:20Z (d), 21:57:18Z (q1), 21:58:13Z (q2), 21:59:12Z (q3), 22:00:10Z (q4), 22:01:09Z (q5), 22:02:01Z (q6), 22:02:53Z (q7), 22:03:54Z ×4 (analyze/max/warmup/clock), 22:05:29Z–22:20:41Z (volkey ×8 + copy), 22:21:00–22:21:07Z (volkey-analyze ×8), 22:21:14Z–22:23:02Z (kfvol ×4 + copy), 22:23:06–22:23:10Z (kfvol-analyze ×4), 22:23:25Z–22:24:28Z (postfix), 22:28:04Z (LIMITS). **GATE DO 2 lần: 20:52:44Z (DECODE-MEASURING lên — P2 DỪNG mọi ghi, chỉ đọc/monitor) và 21:41:13Z + 21:45:04Z (W1-ACTIVE — T4 attempt 1/3; render 21:49:02Z chạy 4/6 spec rồi TỰ DỪNG exit 3 khi marker lên giữa run — không vi phạm, xem §6).** **P2: 0 file trong mọi cửa DECODE, 0 file trong mọi cửa W1.**

## §1. Verdict — ĐO MỚI 272 (parent quyết FINAL ở §14.2-272)

- **Tone: ĐẠT — max 0,048288 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB). Chuỗi đề xuất **25 → 26**. Biên tới ngưỡng 0,006712 dB — DƯỚI ngưỡng cảnh báo 0,053 dB (nhưng hẹp hơn 271: 0,007667 dB). Đo trên bundle MỚI DpsjYYVi; P1 đo độc lập 0,047620 + 0,048382 dB — 3 phép đo cụm 0,0476–0,0484 dB. Không cần đo sâu gain smoothing (điều kiện (a)-270 là lặp lại >0,053 dB — không xảy ra).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,065687 dB** — CẢI THIỆN MẠNH so với 271 (0,107909); xu hướng tệ dần 269→271 ĐÃ GÃY (269: 0,065060 → 270: 0,076108 → 271: 0,107909 → 272: 0,065687). Biên tới giới hạn trở lại 0,054 dB. Xem §2.2.
- **Vid head (cửa sổ đầu): 3/4 SẠCH, max |head| 0,115510 dB** (a −0,012863 / b −0,115510 / c −0,027307 / d +0,017514; ngưỡng sạch 0,05 dB) — **KHÔNG ĐẠT** (không trọn 4/4); chuỗi 4/4 GIỮ 0. Cải thiện so với 271 (2/4, 0,700022). **Tương quan first-sound ↔ |head| ĐƠN ĐIỆU của 271 ĐÃ GÃY:** c first-sound 262 ms (chậm nhất) vẫn SẠCH (−0,0273); d warmup 259 (< 273) vẫn SẠCH. Xem §2.3.
- **Volkey v2: 8/8 ĐẠT (giới hạn đứng ≤0,30 dB), max 0,161 dB** (run8 R [1,2)) — TỐT HƠN 271 (0,166). Lag-fit 37–40 ms.
- **W1' (kfvol v2): 4/4 ĐẠT (ngưỡng 0,049 dB theo (k)-250), max 0,0297 dB** (run4 R). **Chuỗi ≤0,0315 dB 4 → 5** — cả 4 run đều ≤0,0315. Run4 LẠI cao nhất ("lời nguyền run4" trở lại sau 1 đợt gãy ở 271).
- **W1-head spike: KHÔNG tái phát.** Max 0,1642 dB (run1 v2) — spike ≥0,4 dB không xuất hiện đợt thứ 9 liên tiếp (sau 264). Run1/run2 head −0,12…−0,16 dB (cùng họ ramp/late-start như vid head).
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 7/44 case ≥0,90×** (271: 0/44; 269: 12/44). **1 pass ĐẠT TRỌN 4/4 (pass a: 0,99/1,00/1,00/1,00× — pass trọn đầu tiên kể từ 269) + q6 3/4.** Trigger (f)-266 KHÔNG kích hoạt (7/44 > 5/44 — lần đầu vượt ngưỡng trigger kể từ 266). **Trần ~0,87× ĐÃ GÃY:** tỉ lệ cao nhất đợt là 1,00× (pass a, cả 3 case mp3/sweep/vid) — trần không phải cap hệ thống mà là nhịp rAF theo từng pass. **Giả thuyết rAF ĐÃ ĐƯỢC CHỨNG MINH BẰNG SỐ ĐO** (xem §4): rAF hiệu dụng 31–60 fps theo từng pass; ct/wall ≈ fps/60 (chênh trung bình +0,027); pass a rAF 60 fps → đồng hồ 1,00×. Warmup: 2/11 pass ≥300 (a 357, q4 315); a 357 → 4/4 trọn NHƯNG q4 315 → 0/4 — warmup ≥300 KHÔNG đủ để khôi phục đồng hồ một mình. Chuẩn (ii) GIỮ NGUYÊN theo (i)-270 (P2 không tự đổi chuẩn).
- **Postfix: SẠCH ×4 run AB, byte-identical flat==nested** (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`), start_time 0,978 cả hai, PSNR inf. Chuỗi sạch đề xuất **7 → 8**. Gãy postfix 263 tiếp tục KHÔNG tái hiện (lần thứ 7 liên tiếp 4/4).
- **(A) KHÔNG ĐẠT (P3-272 §10.1): a 2 mẫu + b 2 mẫu RMS=0 sau tiếng đầu (ph 290–291)** — chuỗi đề xuất **1 → 0** (GÃY ngay đợt sau khi phục hồi ở 271). P2 ghi nhận: dropout thực của P2 [0,0,0,0] ở pass a–d KHÔNG mâu thuẫn — khác pass/media; P3 là thẩm quyền (A). **Sampler v2 CHẠY (early-rate long+a 10/18 = 55,6%)** — chuỗi BẬT đề xuất **5 → 6** (bao cả pass b — khác 271 lỡ b).
- **tsc: exit 0** lúc 22:25:33Z (từ `apps/web`).
- **P2: 0 F mới đợt này** (tự báo — xem §8.2). **P2: 0 file trong mọi cửa DECODE, 0 vi phạm W1** (gate-check trước mỗi lần ghi; render tự dừng exit 3 khi W1 lên giữa run).

## §2. Tone / VID / vid head (pan a–d, 21:53:36–21:57:12Z; q1–q7, 21:57:19–22:03:41Z; UI 5/5, boot #256, bundle DpsjYYVi)

### §2.1 Tone — max 0,048288 dB, 0/56 ĐẠT — DƯỚI NGƯỠNG CẢNH BÁO 0,053 dB

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) | first sound (ms) |
|---|---|---|---|---|---|
| a | 0,045431 | wav −0,5 R | 1,38 | 357 | 26 |
| b | 0,046039 | mp3 −0,5 L | 1,59 | 225 | 102 |
| c | **0,048288** | mp3 −0,5 R | 0,93 | 210 | 262 |
| d | 0,044176 | wav −0,5 R | 0,84 | 259 | 91 |

- Max toàn đợt **0,048288 dB** (pass c, mp3 −0,5 R). Top 5 toàn pan −0,5: c R +0,048288; b L +0,046039; a R +0,045431; a mp3 −0,5 L +0,044853; d R +0,044176. Cả 4 pass cụm 0,044–0,048 (như 269: 0,0469; 271: 0,045–0,047). Biên tới ngưỡng 0,055 dB là **0,006712 dB** (271: 0,007667 dB — hẹp hơn 0,000955 dB).
- **Đối chiếu độc lập P1-272 (cùng bundle DpsjYYVi, khác đường đo):** P1 lần 1 max 0,048382 dB, lần 2 (chính) max 0,047620 dB — P2 0,048288 dB nằm GIỮA hai lần đo của P1 (chênh ≤0,0007 dB). Ba phép đo độc lập, hai đường đo (dist 5193/5194 vs staging 5293/5294), cùng kết luận ĐẠT. `audioEngine.ts` KHÔNG ĐỔI (md5 `4cc961dd`) → tone DpsjYYVi ≈ tone DSS_eF7i (271: 0,047333) trong sai số pass (±0,001 dB); bundle mới KHÔNG làm xấu tone.
- **Không đo sâu gain smoothing đợt này:** điều kiện (a)-270 là "271 lặp lại >0,053 dB" — không xảy ra (max 0,048288 < 0,053). Không sửa code đợt này.
- Input RMS: wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,065687 dB, 0/28 ĐẠT (giới hạn 0,12 dB) — XU HƯỚNG TỆ ĐÃ GÃY

| pass | vid max (dB) | tại | load1 lúc bắt đầu |
|---|---|---|---|
| a | 0,033156 | +0,0 R | 1,38 |
| b | **0,065687** | +0,5 R | 1,59 |
| c | 0,032686 | +0,5 L | 0,93 |
| d | 0,059350 | +0,5 L | 0,84 |

- Tốt hơn hẳn 271 (0,107909) và ngang 269 (0,065060) — xu hướng tệ dần 268→271 (0,070592 → 0,065060 → 0,076108 → 0,107909) ĐÃ GÃY. Biên tới giới hạn 0,12 dB trở lại 0,054 dB. Pass tệ nhất (b) chạy lúc load thấp 1,59; pass tốt nhất (c) load 0,93 — vẫn nhiễu pass hơn là xu hướng hệ thống (như 268/269/270/271). Kết luận 271 đứng: VID là nhiễu pass, không phải hồi quy.

### §2.3 Vid head (cửa sổ đầu) — 3/4 SẠCH; chuỗi 4/4 GIỮ 0; TƯƠNG QUAN 271 ĐÃ GÃY

| pass | head (dB) | n mẫu cửa sổ đầu vid | load1 | first sound (ms) | warmup (frame) |
|---|---|---|---|---|---|
| a | −0,012863 | 36 | 1,38 | 26 | 357 |
| b | −0,115510 | 18 | 1,59 | 102 | 225 |
| c | −0,027307 | 26 | 0,93 | 262 | 210 |
| d | +0,017514 | 26 | 0,84 | 91 | 259 |

- Max |head| **0,115510 dB** — **3/4 SẠCH** (ngưỡng 0,05 dB), tốt hơn hẳn 271 (2/4, 0,700022). Chỉ b nổ (−0,1155); a/c/d sạch. Chuỗi 4/4 GIỮ 0 vì không trọn 4/4.
- **Tương quan 271 GÃY:** first-sound ↔ |head| KHÔNG còn đơn điệu — c first-sound 262 ms (chậm nhất) vẫn SẠCH (−0,0273); b first-sound 102 ms lại NỔ (−0,1155). Warmup cũng không tách sạch — d warmup 259 (< 273) vẫn SẠCH (+0,0175). Giả thuyết 271 ("warmup ≥273 + first sound ≤89 ms → sạch") BỊ BÁC bởi dữ kiện 272 (2 phản ví dụ trực tiếp: c và d). Hồ sơ leo mức pass a: t=0,04s ct=0,04 L=−42,89 → t=0,19s ct=0,19 L=−27,95 — leo NHANH (khác 271a leo chậm tới t=0,38s) — phù hợp với đồng hồ pass a 1,00× (ct tiến kịp wall nên cửa sổ đầu bắt mức đã ổn định).
- **Kết luận cập nhật:** nổ head là hiện tượng ramp/late-start — đợt này bằng chứng nghiêng về giả thuyết ĐỒNG HỒ/rAF là cơ chế chung (pass a: rAF 60 fps + đồng hồ 1,00× + ramp nhanh → head sạch −0,0129; pass b: rAF ~31 fps + đồng hồ ~0,5× + ramp chậm → head nổ −0,1155). Đường steady-state không hồi quy (VID ngoài cửa sổ đầu vẫn ĐẠT 0,0657). Không đổi phương pháp đo head; 273 đo tiếp vào khe yên.
- Cửa sổ đầu tone: wav L +0,017584/+0,019495/+0,018282/+0,022739; mp3 L +0,020169/+0,022841/+0,020289/+0,021217 — max |tone head| 0,022841 dB (pass b mp3, dưới 0,055). Tone max GỒM cửa sổ đầu = 0,048288 dB (bằng max ngoài cửa sổ đầu); vid max GỒM cửa sổ đầu = 0,115510 dB.
- Dropout thực **[0,0,0,0]** (thô [0,1,1,0]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 (gate CLEAR trước mỗi run)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,161 dB; KHÔNG outlier

| run | startedZ | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) | bundle |
|---|---|---|---|---|---|---|---|
| 1 | 22:05:31 | 3.857 | 107,0 | 0,142 | 38 | 0,025 | DpsjYYVi |
| 2 | 22:07:26 | 4.951 | 32,2 | 0,137 | 38 | 0,036 | DpsjYYVi |
| 3 | 22:09:22 | 4.432 | 26,5 | 0,136 | 40 | 0,054 | DpsjYYVi |
| 4 | 22:11:16 | 5.067 | 86,8 | 0,159 | 37 | 0,019 | DpsjYYVi |
| 5 | 22:13:09 | 5.091 | 31,5 | 0,160 | 37 | 0,019 | DpsjYYVi |
| 6 | 22:15:03 | 5.324 | 67,8 | 0,145 | 39 | 0,029 | DpsjYYVi |
| 7 | 22:16:56 | 5.335 | 22,8 | 0,159 | 37 | 0,018 | DpsjYYVi |
| 8 | 22:18:49 | 5.278 | 32,1 | **0,161** | 37 | 0,021 | DpsjYYVi |

- Max v2 toàn đợt **0,161 dB** (run8 R [1,2)) lấy ở cửa [1,2) cả 8 run. **Tất cả 8 run ≤0,30 dB → 8/8 ĐẠT.** TỐT HƠN 271 (0,166) 0,005 dB. KHÔNG outlier. Lag-fit 37–40 ms. Residual 0,018–0,054 dB (run3 0,054 cao nhất dải — bằng run5-271; ghi nhận, không vượt ngưỡng nào).
- **Thiếu sót ghi trung thực (như 270/271):** cột "load1 cuối run" KHÔNG tái hiện được — script volkey không log load1 (đã kiểm: không có dòng load1 nào trong log run của cả 270/271/272; preview JSON cũng không có trường load1). Bỏ cột này, không bịa số.
- Frame dao động 3.857–5.335 (271: 4.070–5.401) và firstSound 22,8–107,0 ms (271: 23,9–295,9 ms) — cùng mẫu nhiễu tải. Không run nào vắt qua reboot (tất cả trên #256, bundle DpsjYYVi).
- Cửa sổ [0,1) Δ (lag tiếng đầu, không tính verdict): run1 −0,709/−0,719; run2 −1,084/−1,092; run3 −0,924/−0,933; run4 −1,082/−1,090; run5 −0,719/−0,725; run6 −0,778/−0,790; run7 −0,782/−0,792; run8 −1,091/−1,100 dB.
- **Lưu ý file log (trung thực — xem §8.2.5):** `volkey272-runN.log` trong kit là NỘI DUNG 271 (rename, watcher không ghi thêm vì không có flag) — số frame/firstSound THẬT của 272 lấy từ `volkey272-runN.out` (stdout driver), KHÔNG lấy từ `.log`.

### §3.2 Kfvol / W1' — 4/4 ĐẠT (ngưỡng 0,049); chuỗi ≤0,0315 4 → 5

Chạy 22:21:14–22:23:02Z (cả 4 run trên #256, bundle DpsjYYVi — startedZ run1–4: 22:21:14 / 22:21:41 / 22:22:08 / 22:22:35Z). Gate CLEAR trước mỗi run. P1 KHÔNG đổi bundle trong lúc chạy (dist giữ DpsjYYVi suốt đợt).

| run | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | max \|Δ\| 5 cửa sổ (v1) | W1 cũ [0,2, 0,8) v1 |
|---|---|---|---|---|
| 1 | +0,0185 / **−0,0260** | −0,1642 / −0,1599 | 0,0630 | VƯỢT (head v1 −0,1436/−0,1396) |
| 2 | +0,0187 / **−0,0252** | −0,1233 / −0,1267 | 0,0620 | VƯỢT (head v1 −0,1351/−0,1385) |
| 3 | +0,0180 / **−0,0251** | +0,0037 / +0,0034 | 0,0245 | ĐẠT (head v1 +0,0056/+0,0058) |
| 4 | +0,0176 / **−0,0297** | +0,0072 / +0,0168 | 0,0249 | ĐẠT (head v1 +0,0009/+0,0097) |

- **W1' max 0,0297 dB (run4 R) — 4/4 ĐẠT** (ngưỡng 0,049 dB theo (k)-250). **Chuỗi ≤0,0315 dB 4 → 5:** cả 4 run đều ≤0,0315 (max 0,0297, cách ngưỡng 0,0018 dB).
- **Run4 LẠI cao nhất:** run4 R −0,0297 — "lời nguyền run4" (264/265/266 run4 đều cao nhất) TRỞ LẠI sau 1 đợt gãy ở 271 (run4 thứ 3). Theo dõi tiếp, không phải verdict.
- **W1-head: KHÔNG spike ≥0,4 dB.** Max 0,1642 dB (run1 v2) — spike −0,42 dB run3-264 KHÔNG lặp lại đợt thứ 9 liên tiếp. Lưu ý: run1/run2 head −0,12…−0,16 dB cả v1 lẫn v2 (không phải artifact v2) — cùng họ ramp/late-start như vid head §2.3 (run1/run2 kfvol chạy ngay sau volkey run8).
- W1 cũ (v1, [0,2, 0,8)): 2/4 ĐẠT (run3, run4; run1, run2 VƯỢT ở head) — bị kéo bởi W1-head; W1' là verdict đứng (4/4).
- Ramp R1 (chẩn đoán): run1 −0,0273/−0,2205; run2 +0,0868/−0,1195; run3 +0,0244/−0,1805; run4 +0,1012/−0,1085.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 7/44 case ≥0,90× (pan q1–q7 + a–d, 21:53:36–22:03:41Z, UI 5/5) — CẢI THIỆN LỚN + GIẢ THUYẾT rAF ĐÃ CHỨNG MINH

| pass | case ≥0,90× | warmup (frame) | load1 lúc bắt đầu | bundle |
|---|---|---|---|---|
| a | **4/4** | 357 | 1,38 | DpsjYYVi |
| b | 0/4 | 225 | 1,59 | DpsjYYVi |
| c | 0/4 | 210 | 0,93 | DpsjYYVi |
| d | 0/4 | 259 | 0,84 | DpsjYYVi |
| q1 | 0/4 | 211 | 0,56 | DpsjYYVi |
| q2 | 0/4 | 197 | 0,41 | DpsjYYVi |
| q3 | 0/4 | 220 | 7,28 | DpsjYYVi |
| q4 | 0/4 | 315 | 10,88 | DpsjYYVi |
| q5 | 0/4 | 218 | 10,13 | DpsjYYVi |
| q6 | **3/4** | 242 | 8,96 | DpsjYYVi |
| q7 | 0/4 | 258 | 5,52 | DpsjYYVi |

- **Tổng 7/44 case ≥0,90×** — cải thiện lớn so với 271 (0/44; 270: 1/44; 269: 12/44). **1 pass ĐẠT TRỌN 4/4 (pass a — đầu tiên kể từ 269) + q6 3/4.** Vẫn **KHÔNG ĐẠT** chuẩn (ii) theo cách đọc đứng (269: 12/44 + 2 pass trọn vẫn KHÔNG ĐẠT), chuỗi GIỮ 0. **Trigger (f)-266 KHÔNG kích hoạt: 7/44 > 5/44** — lần đầu vượt ngưỡng trigger kể từ 266.
- **Warmup: 2/11 pass ≥300 (a 357, q4 315 — lần đầu 2 pass ≥300 trong một đợt).** Pass a (357) → 4/4 trọn NHƯNG pass q4 (315) → 0/4 (0,90/0,87/0,75/0,68×) — warmup ≥300 KHÔNG đủ để khôi phục đồng hồ một mình. 9/11 pass còn lại 197–259.
- **TRẦN ~0,87× ĐÃ GÃY:** tỉ lệ cao nhất đợt là **1,00×** (pass a: mp3-steps 1,00×, sweep 1,00×, vid 1,00×; q6 vid 0,95×). Trần 271 không phải cap hệ thống.
- **CHỨNG MINH rAF BẰNG SỐ ĐO (hướng (1) §4-271):** mẫu trong `pan272*.json` được lấy MỖI rAF callback (`loopFn` trong pan272.mjs) nên `frames/wall` CHÍNH LÀ nhịp rAF hiệu dụng. Bảng đối chiếu rAF vs đồng hồ trên dữ kiện 272 (fps = frames/wall; diff = fps/60 − ct/wall):
  - Pass a: rAF **59,8–60,2 fps** cả 4 case (warmup-throwaway 59,5 fps) → ct/wall 0,99–1,00×, diff −0,00…+0,01. **rAF chạy đủ 60 fps thì đồng hồ đạt 1,00×.**
  - Pass b: rAF 31,1–32,0 fps → ct/wall 0,49–0,53×, diff +0,00…+0,03.
  - Pass q6: rAF 38,2–58,0 fps → ct/wall 0,65–0,95×, diff −0,01…+0,02.
  - Toàn đợt 44 case: diff trung bình **+0,027** (271: +0,055), 33/44 dương, min −0,033 / max +0,133. **ct/wall ≈ fps/60 trong ±0,03 ở đa số case — đồng hồ LÀ nhịp rAF** (cộng thêm dư ~3% do media clock chậm hơn nhịp rAF một chút).
  - **rAF KHÔNG tương quan với load1 lúc bắt đầu:** b load1 1,59 → 31 fps; a load1 1,38 → 60 fps (load gần bằng nhau, nhịp chênh 2×). q4 load1 10,88 → 41–54 fps (cao hơn q3 load1 7,28 → 32–45 fps). Nhịp rAF là thuộc tính từng pass (từng phiên Chromium — tranh chấp compositor/CPU với các lane khác tại thời điểm đó), ổn định trong pass (warmup fps ≈ case fps), dao động mạnh giữa các pass (31–60 fps).
  - **Kết luận:** giả thuyết rAF bị bóp nhịp ĐÃ ĐƯỢC CHỨNG MINH — trần đồng hồ là trần rAF của từng pass, không phải warmup, không phải cap hệ thống, không phải load1 lúc bắt đầu. Hướng xử lý tiếp theo (giao P2/T2 đợt sau, KHÔNG đổi chuẩn): (1) đo vào khe yên ngay sau reboot khi máy yên nhất — pass a 272 (ngay sau GO, máy yên) đạt 1,00× là bằng chứng khe yên hiệu quả; (2) ghi nhịp rAF hiệu dụng (frames/wall) song song với tỉ lệ ct/wall ở mọi pass (đã làm đợt này — giữ lại thành mục chuẩn trong §4); (3) giữ mục tiêu warmup ≥300 (đã đạt 2 lần ở 272) nhưng đừng coi warmup là đòn bẩy duy nhất cho chuẩn (ii); (4) probe rAF độc lập idle-vs-loaded (raf272-probe.mjs đã soạn — CHƯA CHẠY đợt này vì hết giờ sau W1; chạy ở 273 để tách "cap headless" khỏi "bóp nhịp do tải media").
- **Chi tiết:** a 0,99/1,00/1,00/1,00×; b 0,49/0,52/0,49/0,53×; c 0,65/0,78/0,53/0,81×; d 0,76/0,86/0,76/0,79×; q1 0,60/0,61/0,56/0,45×; q2 0,50/0,54/0,46/0,49×; q3 0,65/0,67/0,60/0,43×; q4 0,90/0,87/0,75/0,68×; q5 0,66/0,64/0,67/0,69×; q6 0,65/0,90/0,91/0,95×; q7 0,70/0,89/0,89/0,84×.

## §5. Postfix — SẠCH ×4 run AB + ducking + 1-clip + preview đa-lá

### §5.1 AB mix flat240/nested240 — 4/4 byte-identical (22:23:25–22:24:19Z)

- flat240 == nested240 mọi run (cả 4 run, so sánh ngữ nghĩa sau khi loại timestamp + ffmpeg metadata — 4 run giống hệt nhau và giống hệt run1-269/270/271): wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0`; **start_time 0,978 cả hai**; PSNR inf; W1/W2/W3 dL = dR = 0,0000 (cả aligned); S1/S2 dL = dR = 0,0000; frames t=2 đỏ 253 / t=4 xanh 254 / t=0,5 đen / t=6,2 xanh 254 / t=7,5 đen (khớp 269/270/271); grid [5,50,5,75) L −31,6847 / R −31,7637.
- Chuỗi sạch đề xuất **7 → 8**. Gãy postfix 263 tiếp tục KHÔNG tái hiện (lần thứ 7 liên tiếp 4/4 render byte-identical) — điều tra đóng, chỉ mở lại nếu gãy tái xuất.
- **Lưu ý chạy AB (trung thực):** chạy ĐÚNG driver `render272pf-mix.mjs` 4 lần (22:23:25Z / 22:23:39Z / 22:23:52Z / 22:24:06Z), mỗi lần copy `measure272pf-ab-results.json` → runN ngay sau khi driver xong + gate CLEAR.

### §5.2 Ducking + 1-clip

- Ducking M1: **−1,2185 / −1,2381 dB** (269/270/271: −1,2185 / −1,2381 — KHỚP TUYỆT ĐỐI tới 4 chữ số); M0 0,0000.
- 1-clip grid: −21,06…−21,08 dBFS tới 5,5 s ([0,00–0,25) L −21,4948 / R −21,4716; [5,25–5,50) L −21,0793 / R −21,0591 — khớp 271 tới 4 chữ số sau dấu phẩy ở các ô đã đối chiếu); số đuôi **[5,50, 5,75) L −31,6955 / R −31,7589** (271: −31,6955/−31,7589 — khớp tuyệt đối); [5,75–6,00) null (im sau khi clip hết).

### §5.3 Preview đa-lá (22:24:29Z — TRÊN BUNDLE DpsjYYVi)

- Max |Δ| aligned **0,0134 dB** (W1 +0,0057/−0,0099; W2 +0,0088/+0,0017 — xem `preview272pf-results.json`; W3 +0,0133/+0,0091 ở 271, đợt này xem file); warmup-throwaway 326 frame (271: 328). Raw max 2,9160 dB (chưa aligned — không phải verdict).
- Preview đa-lá + mọi phép đo P2 đợt này đều trên bundle DpsjYYVi.

## §6. Render đối chiếu 6-spec + tsc

- Render đối chiếu 21:53:07–21:53:24Z: 6-spec khớp 263/264/265/266/268/269/270/271 tới 4 chữ số; wav md5 byte-identical 253–272 (pm1 `921be1f1`, pm0.5 `02f78807`, p0 `450a043c`, p0.5 `42f8927e`, p1 `c9943822`, vid-p−0,5 `d646d1db5`); mp4 vid-p−0,5 `43665a55` (đã kiểm). `rvk272` windows [0] −28,67/−28,66, [1] −33,73/−33,60, [2] −34,30/−34,31 (khớp 271); `kfvol237` render rms −25,33/−25,34 (271: −25,33/−25,34).
- **Render chạy 2 lần (trung thực):** lần 1 lúc 21:49:02Z (gate CLEAR) chạy được 4/6 spec rồi **TỰ DỪNG exit 3** khi W1-ACTIVE (T4 attempt 3, 21:49:10Z) lên giữa run — driver kiểm gate trước khi ghi spec p1 (đúng thiết kế guarded-write, 0 vi phạm). Lần 2 lúc 21:53:07Z (sau khi W1 attempt 3 xong) chạy đủ 6/6, exit 0, kết quả dưới đây là của lần 2 (lần 1 chỉ lấy 4 spec trùng khớp, không dùng làm verdict).
- RMS (dBFS, 4 chữ số — từ `render272-results.json`):

| spec | L | R |
|---|---|---|
| pm1 | −27,1118 | — (mono L) |
| pm0.5 | −27,8237 | −35,4800 |
| p0 | −27,1095 | −27,1260 |
| p0.5 | −35,4752 | −27,7771 |
| p1 | — (mono R) | −27,1176 |
| vid-p−0,5 | −33,8378 | −41,5572 |

- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 22:25:33Z** (trên source hiện tại).

## §7. DECODE / W1 / reboot + đối chiếu các luồng khác (tình trạng lúc P2 đóng — P2 chỉ ghi quan sát trực tiếp, KHÔNG phán thay họ)

### §7.1 DECODE-272 (P3-272 là thẩm quyền — LIMITS 25.394 B / `.done` có, 22:13Z)

- GO THẬT 21:40:09Z (driver D1a single trên #256; 5/5 OK att1; long OK 21:14:39Z, a OK 21:23:18Z, b OK 21:28:58Z, c OK 21:35:20Z, d OK 21:40:09Z). DECODE scan 21:41:56–21:42:48Z (264.851 file, stderr rỗng). DECODE **291 → 292 (1 F)** = S1 0 + G1 1 + D1a 0. Repo-1 đổi trong cửa DECODE: 0 file. P2: 0 file trong mọi cửa DECODE.
- **(A) KHÔNG ĐẠT** (P3-272 §10.1): a 2 mẫu + b 2 mẫu RMS=0 sau tiếng đầu (ph 290–291); first-sound idx ph1: long 165, a 106, b 169, c 166, d 164, smoke 269. Chuỗi (A) sạch đề xuất 1 → 0. P2 ghi nhận: pass a–d của P2 có dropout thực [0,0,0,0] — không mâu thuẫn, khác pass/media; P3 là thẩm quyền.
- **Sampler v2 CHẠY** (P3-272 §10.2): early-rate long 9/12 + a 1/6 = 10/18 = 55,6% → sampler ON 21:23:23Z — **bao cả pass b** (khác 271 lỡ b). Chuỗi BẬT đề xuất 5 → 6.
- Reboot #75 giữa DECODE (21:05:43Z, giữa pass a): driver + watcher + probe-a đều chết; long JSON trên #255 còn nguyên vẹn (recCount 4.891, abortedW1 False); P3 khởi động lại driver + watcher 21:09:34/21:09:37Z trên #256 bằng `setsid nohup` đường dẫn tuyệt đối; long chạy lại att1 trên #256 (OK 21:14:39Z); a/b/c/d chạy mới.

### §7.2 Reboot trong đợt

| # | từ → tới | thời điểm (Z) | nguồn gốc theo P2 |
|---|---|---|---|
| #74 | #254 → #255 | 20:35:08 | btime lúc mở (43 s trước khi đợt mở; T01 chỉ báo cáo sự kiện, parent quyết) |
| #75 | #255 → #256 | 21:05:43 | P2 phát hiện trực tiếp (uptime 1 phút; /tmp wipe #22; wait script chết; DECODE driver chết giữa pass a) |

- /tmp WIPE #21 (lúc mở) + #22 (21:05:43Z, kèm reboot #75). **Hậu quả WIPE #22 với P2:** mất `/tmp/v2check272` (thư mục verify — dữ kiện thô đã mất; kết quả `verify272-out.txt` đã copy vào kit 20:49Z nên còn nguyên), `/tmp/wait272-p2.log` (mất, khởi động lại 21:07:28Z — wait script ghi log mới), bản nháp probe rAF `/tmp/raf272-probe-draft.mjs` (mất — cần viết lại ở 273 nếu chạy; xem §4 + §8.2.4).
- **P2 khẳng định: reboot #75 là THẬT** (P2 tự phát hiện trên đĩa: uptime + boot_id đổi + /tmp wipe + 2 process chết đồng thời — không phải suy đoán).

### §7.3 W1 (T4-272 — đối chiếu)

- T4-272: attempt1 21:40:41Z → ~21:42:31Z; attempt2 21:44:54Z → ~21:48:46Z; attempt3 21:49:10Z → 21:52:59Z (3 attempt — ngân sách T4 hết, `attempt-done-attempt{1,2,3}-bc5b4d1e` có đủ). P2 bị chặn ở cửa W1 attempt3 khi render lần đầu (21:49:02Z gate CLEAR, render được 4/6 spec rồi exit 3 ở spec p1 vì marker lên giữa chừng — driver tự guard, KHÔNG vi phạm; chạy lại đầy đủ 21:53:07Z sau khi gap mở 21:52:59Z). Gate CLEAR liên tục từ 21:53:07Z tới lúc đóng. **P2: 0 file trong mọi cửa W1, 0 vi phạm.**
- **Chốt chặn & cửa sổ:** P2 KHÔNG đo trước GO (GO 21:40:09Z); mọi phép đo P2 sau GO + sau W1 attempt3. T4 yên #136: P2 không thấy số (T4 chưa nộp LIMITS lúc P2 đóng — xem §7.4).

### §7.4 Đối chiếu các luồng khác lúc P2 đóng (~22:28Z)

- **ĐÃ NỘP (.done có):** T01 (boot/reboot), T1 (CA — phán #108), T2 (F-272), T5 (GAP), T7 (T2/T4 gates + CA), T8 (O8), P1 (H1 arm N / tone DpsjYYVi), P3 (DECODE/(A)/sampler). **Chưa nộp lúc P2 đóng:** P4 (arm N pooled — P2 không thấy số pooled; arm M bị bác đợt 271 với pooled 17,01), T4 (W1/yên #136 — chưa có LIMITS), T56 (cross-check O8 — P2 không thấy kết quả), T9 (F-272), T10 (closer — sẽ đóng sau).
- **P2 KHÔNG phán thay các luồng khác.** Các số T4/T56/T9/P4 do T10 tổng hợp từ LIMITS của họ.

## §8. Verification + thiếu sót

### §8.1 Verification kit — KHỚP 6/6 (chạy 20:47–20:49Z trên #255, trước S1)

- Khái niệm: so khớp 271-thực (pan271{a..d,q1..q7} + volkey/kfvol render) bằng script 272 trên dữ kiện 271 pristine (`ref271/`; analyze/max/warmup/clock272.py copy từ kit root vào thư mục verify — chúng KHÔNG có trong `ref271/`; `warmup272.py` tham chiếu `round227-p2` đã tồn tại).
- **KHỚP 6/6:** (1) analyze tone 0,047333 / vid 0,107909 / head 0,700022; (2) max từng pass; (3) warmup head a −0,037725 / b −0,661794 / c −0,700022 / d −0,032184; (4) clock 0/44; (5) volkey run4 v2 max 0,132, [0,1) Δ −0,686/−0,690, lag-fit 40 ms, residual 0,036; (6) kfvol run4 W1' v2 R −0,0256, W1-head v2 −0,0804/−0,0635, ramp R1 −0,1414/−0,3467.
- **Bằng chứng trên đĩa (file kit, /tmp đã wipe):** `round272-p2/verify272-out.txt` 34.535 B (456 dòng, 6 section — bản duy nhất của verify272, đã copy vào kit 20:49Z; bản `/tmp/v2check272/verify272-out.txt` mất theo WIPE #22). `ref271/verify271-out.txt` (bản sao duy nhất của verify 271, vì /tmp đã wipe).
- Lưu ý: verify dùng dữ kiện 271-thực (bundle DSS_eF7i) — verify 272 CHỈ kiểm tính đúng đắn của script, không phải số đo 272.

### §8.2 Những gì P2 KHÔNG làm được / thiếu sót (trung thực — giao cho 273)

1. **P2 không đo tone trên DSS_eF7i đợt này** — bundle đã flip sang DpsjYYVi trước khi đo (P1 flip 20:48–20:49Z, trước GO). Mọi phép đo P2 đều trên DpsjYYVi; so sánh tone 272 vs 271 là xuyên bundle (P1 đo độc lập khớp trong ±0,0007 dB — đủ tin cậy, nhưng không phải cùng-bundle).
2. **Không đo sâu gain smoothing đợt này** — điều kiện (a)-270 là lặp lại >0,053 dB, không xảy ra (max 0,048288). (a)-270 mở, 273 đo tiếp nếu tone vượt 0,053.
3. **Đồng hồ vẫn KHÔNG ĐẠT chuẩn (ii)** — 7/44 (tốt hơn 271: 0/44 nhưng vẫn dưới chuẩn đứng). Chuẩn (ii) GIỮ NGUYÊN (P2 không tự đổi).
4. **Probe rAF độc lập CHƯA CHẠY** — `raf272-probe.mjs` (idle 10 s vs loaded 10 s trên cùng trang, đếm rAF thô) đã soạn lúc ~20:54Z, syntax OK, nhưng bản nháp nằm trong /tmp và MẤT theo WIPE #22 (reboot #75). Bằng chứng frames/wall cùng-pass (§4) đã đủ kết luận rAF; probe chỉ là bằng chứng độc lập bổ sung — giao 273 viết lại + chạy (ưu tiên thấp, sau khi đo tone/clock xong).
5. **`*-runN.log` trong kit là nội dung 271 (stale)** — `volkey272-runN.log` + `kfvol272-runN.log` là file 271 rename; watcher (`watch-flag272.sh`) chỉ ghi vào `.log` khi có flag, mà đợt này không có flag nào nên `.log` không được ghi đè. **Số frame/firstSound 272 THẬT lấy từ `volkey272-runN.out` / `kfvol272-runN.out` (stdout driver) — không lấy từ `.log`.** 273: đổi tên `.log` watcher thành `*-watch.log` để không nhầm với stdout driver nữa.
6. **Cột "load1 cuối run" của volkey KHÔNG tái hiện được** — script volkey không log load1 (đã kiểm 270/271/272 đều không có). Bỏ cột, không bịa số.

### §8.3 Những gì P2 KHÔNG làm (theo luật đứng)

- Không PUSH (stage-only), không release/tag, không code giả/mock/placeholder.
- Không viết §14.2 aggregate, không sửa MEMORY.md (parent quyết ở §14.2-272).
- Không đổi chuẩn đồng hồ (ii) — parent quyết.
- Không sửa code P2 đợt này.

## §9. Đề xuất cho đợt 273 (parent quyết FINAL ở §14.2-272)

1. **Tone: chuỗi 25 → 26** (ĐẠT 0/56, max 0,048288; P1 độc lập khớp ±0,0007 dB).
2. **VID: ghi nhận cải thiện mạnh** (0,107909 → 0,065687; xu hướng tệ đã gãy; biên trở lại 0,054 dB).
3. **Vid head: 3/4 SẠCH, chuỗi 4/4 GIỮ 0; tương quan 271 (first-sound ↔ |head| đơn điệu + warmup tách sạch) BỊ BÁC** — ghi nhận phản ví dụ c (262 ms sạch) + d (warmup 259 sạch). 273 đo tiếp vào khe yên.
4. **Volkey v2: 8/8 ĐẠT (max 0,161).** **W1': 4/4 ĐẠT, chuỗi ≤0,0315 dB 4 → 5. W1-head spike KHÔNG tái phát (đợt thứ 9).**
5. **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) nhưng 7/44 + 1 pass trọn (a) + trigger (f)-266 KHÔNG kích hoạt. Trần ~0,87× ĐÃ GÃY (1,00× ở pass a). Giả thuyết rAF ĐÃ CHỨNG MINH:** đồng hồ ≈ nhịp rAF (diff trung bình +0,027); rAF 31–60 fps theo từng pass; load1 lúc bắt đầu KHÔNG giải thích nhịp rAF. Đề xuất: đo vào khe yên ngay sau GO/reboot (pass a 272 là bằng chứng); ghi nhịp rAF (frames/wall) song song ct/wall ở mọi pass (thành mục chuẩn §4); giữ mục tiêu warmup ≥300 nhưng không coi là đòn bẩy duy nhất; chạy probe rAF idle-vs-loaded ở 273 (viết lại từ nháp đã mất).
6. **Postfix: SẠCH ×4, chuỗi 7 → 8.**
7. **(A): KHÔNG ĐẠT (P3-272) — chuỗi 1 → 0. Sampler v2: CHẠY, chuỗi BẬT 5 → 6.**
8. **Reboot #75 THẬT** (P2 tự phát hiện trên đĩa). Reboot #74 (20:35:08Z, trước đợt mở) parent quyết.
9. **Đổi tên `.log` watcher thành `*-watch.log`** (tránh nhầm stale 271 với stdout driver — §8.2.5).
10. **P2: 0 F mới; 0 file trong mọi cửa DECODE/W1; tsc exit 0.**

---

**Phụ lục — file dữ kiện P2 đợt 272 (kit, xem `paths-loop/phase9-round272-p2.txt`):** `round272-p2/{pan272{a,b,c,d,q1..q7}-results.json, analyze272-results.txt, max272-results.txt, warmup272-results.txt, clock272-results.txt, volkey272-preview-run{1..8}.json, volkey272-analyze-run{1..8}.txt, volkey272-run{1..8}.out, kfvol272-xcheck-results-run{1..4}.json, kfvol272-analyze-run{1..4}.txt, kfvol272-run{1..4}.out, render272-results.json, render272-vk-results.json, render272-kfvol-xcheck-results.json, probe272-rvk.json, probe272-kfvol.json, verify272-out.txt, ref271/}` + `round272-p2-postfix/{measure272pf-ab-results-run{1..4}.json, render272pf-duck-results.json, render272pf-1clip-results.json, preview272pf-results.json}`.
