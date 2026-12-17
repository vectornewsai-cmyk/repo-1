# PHASE9_ROUND273_P2_LIMITS — P2-273 (tone / volkey v2 / W1' / đồng hồ / postfix — ĐO TRÊN BUNDLE MỚI DA3R7cKv)

Đợt 273 — đợt thứ 80 thực chạy theo hướng mới (đợt 267 BỎ QUA vì chốt chặn main-chat).
Mở đợt: 02:35:51Z 11/12/2026 (09:35:51 +07). Hạn cứng 05:35:51Z (12:35:51 +07 11/12).
Nộp: LIMITS chốt trước FREEZE ~04:35:51Z (xem mtime/.done). Bản này viết dần trong lúc đo (gate CLEAR); .done tạo SAU lần sửa LIMITS cuối.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo parent-272 (agg `docs/PHASE9_ROUND272_LIMITS.md` 96.674 B / `d112fe09`, ĐỢT SẠCH #50):** r272 = 14/31/31/28; 204–272 = 875/3.476/3.236/3.189; (q) parent-272 = 77. Tone ĐẠT 0/56, max 0,048288 dB, chuỗi 25→26; VID 0/28 (max 0,065687 dB); vid head 3/4 SẠCH, max |head| 0,115510 dB (chuỗi 4/4 GIỮ 0); volkey 8/8 ĐẠT (max 0,161 dB); W1' 4/4 ĐẠT (max 0,0297 dB; chuỗi ≤0,0315 dB 4→5); W1-head spike KHÔNG tái phát (đợt thứ 9); đồng hồ KHÔNG ĐẠT chuẩn (ii) — 7/44 case ≥0,90×, 1 pass ĐẠT TRỌN 4/4 (a — đầu tiên kể từ 269); trần ~0,87× ĐÃ GÃY (1,00× ở pass a); giả thuyết rAF ĐÃ CHỨNG MINH (diff trung bình +0,027); trigger (f)-266 KHÔNG kích hoạt (7/44 > 5/44); postfix SẠCH ×4 (chuỗi 7→8); (A) KHÔNG ĐẠT (chuỗi 1→0); sampler v2 CHẠY (chuỗi BẬT 5→6); DECODE 291→292 (1 F); OUTAGE #30; CA #108 + #109 đều KHÔNG TÍNH (parent phán trực tiếp); F-218 60→62; (c2) 14→15; backfill lane ĐÃ ĐÓNG (tripwire giao T7); sub-60 W272 FINAL 46/554.
- **Boot lúc mở: #258** (btime 1796956433 = 02:33:53Z, boot_id `2829eaa7-51b5-47e1-ab3e-5c26264d4920` — P2 kiểm trực tiếp lúc 02:41Z: `cat /proc/sys/kernel/random/boot_id` KHỚP; T01-273 survey 02:40:55–02:47:07Z cùng số). **Reboot #77** (#257→#258, 02:33:53Z, ~2 phút TRƯỚC khi đợt mở — T01 chỉ báo cáo sự kiện, parent quyết THẬT/KHÔNG ở §14.2-273). **/tmp WIPE #24** (0 item lúc mở đợt — T01 kiểm 02:40:55Z; P2 KHÔNG nháp /tmp, viết LIMITS trực tiếp sang docs/).
- **Reboot #78 TRONG ĐỢT (#258→#259, 03:06:26Z, boot_id `efb47299-e6c6-48f7-a056-dc5761fff48d`, btime 1796958386):** P3 phát hiện trực tiếp (smoke att1 chết — F-273-P3-1, tự báo); **P2 KHÔNG phát hiện trực tiếp lúc xảy ra** (chỉ kiểm bundle md5 trước mỗi lần chạy đo, không kiểm boot_id — xem §8.2.8). P2 phát hiện 04:19:15Z khi đọc P3-273 LIMITS, xác minh trực tiếp ngay: boot_id `efb47299…`, btime 1796958386, `uptime -s` 03:06:26Z. **/tmp WIPE #25** (kèm reboot #78; KHÔNG mất dữ kiện P2 — kit + verify trong hidden_files; `/tmp/round273-p2` tạo sau reboot 03:45:53Z). **Mọi phép đo P2 đợt này đều trên #259** (sau GO 03:40:34Z). **KHÔNG có reboot nào khác trong đợt** (boot_id `efb47299…` không đổi từ 03:06:26Z tới lúc đóng — P2 kiểm 04:19:15Z + 04:21:03Z).
- **Bundle — ĐỔI TRƯỚC KHI ĐO (P1-273 flip dist 02:46:21Z):** lúc mở đợt dist vẫn `index-DpsjYYVi.js` (P2 kiểm 02:41Z: 1.861.649 B, md5 `9ef8c531…`); P1-273 flip sang **`index-DA3R7cKv.js`, 1.861.794 B, md5 `2ae285d9c9916a07b478cbd5914fb3ab`** (stat 02:46:21Z; P2 kiểm lại trước mỗi phép đo: md5/size KHÔNG ĐỔI; P1-273 LIMITS §3.2 xác nhận cùng số). Đây là bundle object-fit fix của P1-272 (preview.tsx toProject content-rect + styles.css `object-fit: contain`; tsc/build staging exit 0 lúc 22:19:45Z 10/12). **Mọi phép đo preview P2 đợt này đều trên DA3R7cKv** (pan273*.json + render273 báo `bundleName=index-DA3R7cKv.js`). `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI (giống 269/270/271/272) → đường âm thanh cùng code; tone 273 so với 272 là so sánh XUYÊN BUNDLE (DA3R7cKv vs DpsjYYVi), không phải hồi quy code âm thanh. `server/render/src/render.js` md5 `fac778ec` KHÔNG ĐỔI (giống 263–272) — render đối chiếu byte-identical 253–273 (xem §6).
- **P1-273 ĐÃ NỘP lúc P2 chốt (.done có, kiểm 04:21Z):** arm O = K + mid-res 256×144 (KHÁC gaussian); B-verify run sau object-fit fix; tone/FPS trên máy yên. P2 KHÔNG chờ P1 lúc đo; tone đối chiếu độc lập của P1 do T10 tổng hợp khi đóng đợt.
- **DECODE-273 (P3-273 là thẩm quyền): S1 03:07:45Z** (DECODE-MEASURING lên cả 2 đường hidden + repo); driver D1a single trên #259 (sau reboot #78): long OK att1 03:16:23Z, a OK 03:23:29Z, b OK 03:29:52Z, c OK 03:35:44Z, d OK 03:40:34Z; **GO 03:40:34Z** ("driver-273 ket thuc binh thuong", 5/5 OK att1). **P2 KHÔNG đo trước GO.** P2 xác nhận GO THẬT bằng 2 lần kiểm marker vắng cách 60 s (03:44:15Z + 03:45:29Z — theo bài học bẫy GO giả (p)(14)-272: waiter GO phải xác nhận 2 lần cách 60 s). Sampler ON 03:23:42Z (early-rate long 2/11 + a 2/7 = 4/18 = 22,2% — bao cả pass b/c/d). DECODE scan 03:53:47–03:56:35Z (269.021 file, stderr 1 lỗi stat — P1 xóa file giữa scan, không đếm được). DECODE **292 → 294 (2 F)** = S1 1 + G1 1 + D1a 0. P3-273 LIMITS ĐÃ NỘP (27.259 B, 04:06:10Z, .done có) — số (A)/DECODE/sampler/N11b/drift xem §7.1. **P2: 0 file trong mọi cửa DECODE** (trừ F-273-P2-1 ở cửa W1 — xem §8.2).
- **W1-273 (T4-273): 3 attempt CHẠY HẾT TRƯỚC GO (KHÁC 272 — 272 chạy sau GO):** att1 02:50:02–02:53:54Z (exit 0; tickCost median 77,0 ms — vẫn > bar 60 ms như 272); att2 ~02:54–02:58Z (done); att3 02:58:29–~03:03Z (done; W1-ACTIVE hết lúc P2 kiểm 03:04:13Z). Gate A mở từ setup (T4 cập nhật tree-md5.txt lên fc77a247 — lựa chọn theo (q)-272; check-files setup PASS 02:45:25Z). P3 smoke att2 BỊ DỪNG 02:51:06Z vì W1-ACTIVE ("W1-ACTIVE co — DUNG smoke") rồi chạy lại sau khi W1 hết. P2 KHÔNG đo trong bất kỳ cửa W1 nào (mọi phép đo sau GO 03:40:34Z, sau khi cả 3 attempt đã xong).
- **Kit:** `hidden_files/round273-p2/` + `round273-p2-postfix/`, copy từ kit 272, rename digit-safe 272→273 (script `setup273-rename.py`: 161 file rename, 28 file sed 271 chỗ; 0 file code còn "272"; KHÔNG rename `ref*/`/`out/`/`media/`; KHÔNG sed file `.json` dữ liệu — `volkey273-gains.json` md5 `ccfe94705830c46ec820e83d70c25a02` byte-identical file 272). `ref272/` 45 file + `ref272pf/` 8 file MỚI TẠO từ dữ kiện 272 thật trong kit root. `wait273-p2.sh` timeout sửa `23:05Z` → `05:05:00Z` 11/12. **Wait script CHẾT theo reboot #78** (bắt đầu 03:04:30Z; reboot 03:06:26Z giết process — SIGTERM; P2 xác định nguyên nhân 04:19Z khi đọc P3-273 LIMITS — xem §8.2.2). P2 chuyển sang poll trực tiếp (kiểm bundle md5 trước mỗi lần chạy đo; pan driver báo bundleName+md5 từng pass). `watch-flag273.sh` viết lại sạch (bỏ các round225–234-t4 stale; chỉ giữ đường 273 + repo/hidden; log watcher `*-watch.log` — xem §8.2.4).
- **Verification kit: ĐÃ CHẠY + KHỚP 6/6** trên dữ kiện 272 pristine (`ref272/`) — xem §8.1. Chạy 02:50–02:53Z trên #258 (một phần lọt cửa W1 att1 — xem F-273-P2-1 §8.2.1; kết quả verify là tính toán thuần túy trên dữ kiện 272 nên không bị ảnh hưởng).
- **Kỷ luật gate (bài học F-269-P2-1): gate-check NGAY TRƯỚC MỖI lần ghi/chạy** — P2 kiểm `gate273.sh` trước mọi lần chạy đo và trước khi viết LIMITS này (CLEAR 03:45:53Z render; 03:46:22Z–03:55:26Z pan a–d/q1–q7; 03:57:08Z–… volkey). **GATE DO 1 lần: 02:50:02Z (W1-ACTIVE att1 lên giữa setup — P2 phát hiện muộn 02:54Z, dừng mọi ghi ngay; xem F-273-P2-1).** **P2: 0 file trong mọi cửa DECODE; 39 file trong cửa W1 att1 (tự báo F-273-P2-1).**

## §1. Verdict — ĐO MỚI 273 (parent quyết FINAL ở §14.2-273)

- **Tone: ĐẠT — max 0,048223 dB, 0/56 VƯỢT** (ngưỡng 0,055 dB). Chuỗi đề xuất **26 → 27**. Biên tới ngưỡng 0,006777 dB — tương đương 272 (0,006712 dB). Đo trên bundle MỚI DA3R7cKv; P1 đã nộp (.done có 04:21Z), số đối chiếu độc lập do T10 tổng hợp. Không cần đo sâu gain smoothing (điều kiện (a)-270 là lặp lại >0,053 dB — không xảy ra).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,074323 dB** — TỆ HƠN 272 (0,065687) 0,008636 dB nhưng vẫn ĐẠT, biên tới giới hạn 0,046 dB. Xu hướng tệ 269→271 (0,065060 → 0,076108 → 0,107909) vẫn GÃY (0,074323 < 0,107909). Xem §2.2.
- **Vid head (cửa sổ đầu): 3/4 SẠCH, max |head| 0,087870 dB** (a −0,012539 / b −0,087870 / c +0,030765 / d +0,023074; ngưỡng sạch 0,05 dB) — **KHÔNG ĐẠT** (không trọn 4/4); chuỗi 4/4 GIỮ 0. Tốt hơn 272 (max |head| 0,115510). Tương quan first-sound ↔ |head| vẫn KHÔNG đơn điệu (d 85 ms sạch, b 114 ms nổ; c 23 ms sạch). Xem §2.3.
- **Volkey v2: 8/8 ĐẠT (giới hạn đứng ≤0,30 dB), max 0,162 dB** (run7 R [1,2)). Tệ hơn 272 (0,161) 0,001 dB — tương đương. Lag-fit 37–39 ms. Run7 cao nhất (không phải run4 — "lời nguyền run4" gãy đợt này ở volkey).
- **W1' (kfvol v2): 4/4 ĐẠT (ngưỡng 0,049 dB theo (k)-250), max 0,0298 dB** (run4 R). **Chuỗi ≤0,0315 dB 5 → 6** — cả 4 run đều ≤0,0315. Run4 LẠI cao nhất ("lời nguyền run4" trở lại).
- **W1-head spike: KHÔNG tái phát.** Max 0,1665 dB (run3 v2) — spike ≥0,4 dB không xuất hiện đợt thứ 10 liên tiếp (sau 264). Run1/run3 head −0,15…−0,17 dB (cùng họ ramp/late-start như vid head).
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 4/44 case ≥0,90×** (272: 7/44; 271: 0/44; 269: 12/44). **KHÔNG pass nào ĐẠT TRỌN 4/4** (a 2/4, q7 2/4; còn lại 0/4). **Trigger (f)-266 KÍCH HOẠT (4/44 ≤ 5/44 — lần đầu kể từ 266; 272: 7/44 KHÔNG kích hoạt).** Không pass nào đạt rAF trung bình 60 fps (cao nhất a 52,1 / q7 51,4 fps) — khe yên sau GO KHÔNG tái hiện (load1 lúc pass a 4,10 vs 1,38 ở 272). Warmup: 2/11 pass ≥300 (a 352 → 2/4, q7 344 → 2/4) — warmup ≥300 vẫn KHÔNG đủ một mình. Giả thuyết rAF vẫn đứng: diff trung bình +0,035 (272: +0,027). Chuẩn (ii) GIỮ NGUYÊN theo (i)-270 (P2 không tự đổi chuẩn). Xem §4.
- **Postfix: SẠCH ×4 run AB, byte-identical flat==nested** (wav `9247185e`, mp4 `6318429b`, s `63f9fad3`/`999499c0`), start_time 0,978 cả hai, PSNR inf. Chuỗi sạch đề xuất **8 → 9**. Ducking M1 −1,2185/−1,2381 dB (khớp 272 tuyệt đối); 1-clip đuôi [5,50, 5,75) −31,6955/−31,7589 (khớp 272); preview đa-lá max |Δ| aligned 0,0135 dB, warmup-throwaway 326 frame.
- **(A): ĐẠT (P3-273 §10.1) — 0 mẫu RMS=0 sau tiếng đầu ở cả 6 pass.** Chuỗi đề xuất **0 → 1** (phục hồi ngay đợt sau khi gãy ở 272).
- **Sampler v2: CHẠY (early-rate 4/18 = 22,2%, ON 03:23:42Z, bao cả pass b/c/d).** Chuỗi BẬT đề xuất **6 → 7**.
- **tsc: exit 0** lúc 04:18:50Z (từ `apps/web`).
- **P2: 1 F mới đợt này (F-273-P2-1, tự báo — xem §8.2.1). P2: 0 file trong mọi cửa DECODE, 39 file trong cửa W1 att1.**

## §2. Tone / VID / vid head (pan a–d, 03:46:23–03:49:51Z; q1–q7, 03:49:53–03:56:23Z; UI 5/5, boot #259, bundle DA3R7cKv)

### §2.1 Tone — max 0,048223 dB, 0/56 ĐẠT — DƯỚI NGƯỠNG CẢNH BÁO 0,053 dB

| pass | tone max (dB) | tại | load1 lúc bắt đầu | warmup (frame) | first sound (ms) |
|---|---|---|---|---|---|
| a | 0,045461 | wav −0,5 L | 4,10 | 352 | 40 |
| b | 0,047268 | mp3 −0,5 L | 4,43 | 287 | 114 |
| c | 0,047342 | mp3 −0,5 L | 4,12 | 272 | 23 |
| d | **0,048223** | wav −0,5 R | 2,53 | 235 | 85 |

- Max toàn đợt **0,048223 dB** (pass d, wav −0,5 R). Top 5 toàn pan −0,5: d R +0,048223; c L +0,047342; b L +0,047268; d mp3 −0,5 L +0,046280; b R +0,045917. Cả 4 pass cụm 0,045–0,048 (như 272: 0,044–0,048; 271: 0,045–0,047). Biên tới ngưỡng 0,055 dB là **0,006777 dB** (272: 0,006712 dB — tương đương).
- **So sánh xuyên bundle:** 273 (DA3R7cKv) 0,048223 vs 272 (DpsjYYVi) 0,048288 — chênh 0,000065 dB (trong sai số pass ±0,001 dB). `audioEngine.ts` KHÔNG ĐỔI (md5 `4cc961dd`) → bundle mới (object-fit fix: preview.tsx + styles.css, không đụng đường âm thanh) KHÔNG làm xấu tone. P1-273 đã nộp (.done có 04:21Z); số đối chiếu độc lập do T10 tổng hợp.
- **Không đo sâu gain smoothing đợt này:** điều kiện (a)-270 là lặp lại >0,053 dB, không xảy ra (max 0,048223 < 0,053). Không sửa code đợt này.
- Input RMS: wav/mp3/vid 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,074323 dB, 0/28 ĐẠT (giới hạn 0,12 dB)

| pass | vid max (dB) | tại | load1 lúc bắt đầu |
|---|---|---|---|
| a | 0,051738 | +0,0 L | 4,10 |
| b | 0,048838 | −0,5 L | 4,43 |
| c | **0,074323** | +0,0 L | 4,12 |
| d | 0,034044 | −0,5 L | 2,53 |

- Tệ hơn 272 (0,065687) 0,008636 dB nhưng tốt hơn hẳn 271 (0,107909) — xu hướng tệ dần 269→271 ĐÃ GÃY từ 272 vẫn đứng (0,074323 < 0,107909). Biên tới giới hạn 0,12 dB là 0,046 dB. Pass tệ nhất (c) chạy lúc load 4,12; pass tốt nhất (d) load 2,53 — vẫn nhiễu pass hơn là xu hướng hệ thống (như 268/269/270/271/272). Kết luận đứng: VID là nhiễu pass, không phải hồi quy.

### §2.3 Vid head (cửa sổ đầu) — 3/4 SẠCH; chuỗi 4/4 GIỮ 0

| pass | head (dB) | n mẫu cửa sổ đầu vid | load1 | first sound (ms) | warmup (frame) |
|---|---|---|---|---|---|
| a | −0,012539 | 36 | 4,10 | 40 | 352 |
| b | −0,087870 | 27 | 4,43 | 114 | 287 |
| c | +0,030765 | 34 | 4,12 | 23 | 272 |
| d | +0,023074 | 27 | 2,53 | 85 | 235 |

- Max |head| **0,087870 dB** — **3/4 SẠCH** (ngưỡng 0,05 dB), tốt hơn 272 (3/4, 0,115510). Chỉ b nổ (−0,0879); a/c/d sạch. Chuỗi 4/4 GIỮ 0 vì không trọn 4/4.
- **Tương quan first-sound ↔ |head| vẫn KHÔNG đơn điệu** (như 272): c first-sound 23 ms (nhanh nhất) sạch (+0,0308); d first-sound 85 ms vẫn SẠCH (+0,0231); b first-sound 114 ms (chậm nhất) NỔ (−0,0879). Warmup cũng không tách sạch — d warmup 235 (< 273) vẫn SẠCH. Giả thuyết 271 ("warmup ≥273 + first sound ≤89 ms → sạch") tiếp tục BỊ BÁC (thêm phản ví dụ d: warmup 235 + first-sound 85 ms vẫn sạch).
- **Bằng chứng cơ chế ĐỒNG HỒ/rAF (tiếp 272):** pass b (rAF trung bình 44,6 fps, vid 0,54×) → head nổ −0,0879; pass a (rAF 52,1 fps, vid 0,92×) → head sạch −0,0125; pass c (rAF 49,6 fps) head sạch +0,0308. Hồ sơ leo mức pass a: t=0,01s ct=0,00 L=câm → t=0,19s ct=0,15 L=−28,46 — leo NHANH (như 272a), phù hợp đồng hồ pass a 0,83–0,93×. Đường steady-state không hồi quy (VID ngoài cửa sổ đầu vẫn ĐẠT 0,0743). Không đổi phương pháp đo head; 274 đo tiếp vào khe yên.
- Cửa sổ đầu tone: wav L +0,018233/+0,014600/+0,018533/+0,016795; mp3 L +0,021594/+0,023789/+0,026669/+0,018553 — max |tone head| 0,026669 dB (pass c mp3, dưới 0,055). Tone max GỒM cửa sổ đầu = 0,048223 dB (bằng max ngoài cửa sổ đầu); vid max GỒM cửa sổ đầu = 0,087870 dB.
- Dropout thực **[0,0,0,0]** (thô [0,1,0,0]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol / W1' 4/4 (volkey run1–8: 03:57:10–04:10:21Z; kfvol run1–4: 04:12:25–04:14:29Z; gate CLEAR trước mỗi run; boot #259, bundle DA3R7cKv)

### §3.1 Volkey v2 — 8/8 ĐẠT (≤0,30 dB), max 0,162 dB; KHÔNG outlier

| run | startedZ | frame | firstSound (ms) | v2 max (dB) | lag-fit (ms) | residual (dB) | bundle |
|---|---|---|---|---|---|---|---|
| 1 | 03:57:10 | 4.279 | 95,2 | 0,145 | 38 | 0,032 | DA3R7cKv |
| 2 | 03:59:07 | 4.476 | 193,6 | 0,143 | 39 | 0,042 | DA3R7cKv |
| 3 | 04:00:59 | 5.025 | 44,5 | 0,156 | 38 | 0,026 | DA3R7cKv |
| 4 | 04:02:52 | 5.066 | 31,4 | 0,159 | 38 | 0,017 | DA3R7cKv |
| 5 | 04:04:43 | 5.400 | 53,0 | 0,161 | 37 | 0,019 | DA3R7cKv |
| 6 | 04:06:38 | 5.399 | 46,6 | 0,159 | 38 | 0,027 | DA3R7cKv |
| 7 | 04:08:29 | 4.928 | 35,3 | **0,162** | 37 | 0,018 | DA3R7cKv |
| 8 | 04:10:21 | 5.229 | 87,7 | 0,157 | 38 | 0,020 | DA3R7cKv |

- Max v2 toàn đợt **0,162 dB** (run7 R [1,2)) lấy ở cửa [1,2) cả 8 run. **Tất cả 8 run ≤0,30 dB → 8/8 ĐẠT.** Tệ hơn 272 (0,161) 0,001 dB — tương đương. KHÔNG outlier. Lag-fit 37–39 ms. Residual 0,017–0,042 dB (run2 0,042 cao nhất dải — ghi nhận, không vượt ngưỡng nào).
- **Run7 cao nhất (không phải run4):** "lời nguyền run4" (264/265/266 + 272 run4 cao nhất) GÃY đợt này — run7 0,162 > run4 0,159. Theo dõi tiếp, không phải verdict.
- Cửa sổ [0,1) Δ (lag tiếng đầu, không tính verdict): run1 −0,944/−0,953; run2 −0,879/−0,890; run3 −1,016/−1,028; run4 −1,090/−1,101; run5 −0,779/−0,791; run6 −1,053/−1,063; run7 −1,082/−1,091; run8 −0,999/−1,009 dB.
- Frame dao động 4.279–5.400 (272: 3.857–5.335) và firstSound 31,4–193,6 ms (272: 22,8–107,0 ms) — run2 firstSound 193,6 ms cao nhất dải 272–273 (ghi nhận; v2 max run2 vẫn thấp nhất 0,143). Không run nào vắt qua reboot (tất cả trên #259, bundle DA3R7cKv).
- **Lưu ý file log (trung thực):** `volkey273-runN.out` trong kit là stdout driver 273 THẬT (frame/firstSound lấy từ đây); KHÔNG còn file `volkey273-runN.log` stale (đã xóa trước rename — xem §8.3); KHÔNG có file `*-watch.log` nào (0 flag trong mọi run — xem §8.3).
- Cột "load1 cuối run" KHÔNG tái hiện được (như 270/271/272 — xem §8.2.7).

### §3.2 Kfvol / W1' — 4/4 ĐẠT (ngưỡng 0,049); chuỗi ≤0,0315 dB 5 → 6

| run | exitZ | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | max \|Δ\| 5 cửa sổ (v1) | W1 cũ [0,2, 0,8) v1 |
|---|---|---|---|---|---|
| 1 | 04:12:54 | +0,0185 / **−0,0265** | −0,1652 / −0,1546 | 0,0614 | VƯỢT (head v1 −0,1438/−0,1337) |
| 2 | 04:13:23 | +0,0206 / **−0,0245** | −0,0167 / −0,0099 | 0,0261 | ĐẠT (head v1 −0,0319/−0,0256) |
| 3 | 04:13:54 | +0,0202 / **−0,0275** | −0,1665 / −0,1600 | 0,0649 | VƯỢT (head v1 −0,1481/−0,1416) |
| 4 | 04:14:29 | +0,0175 / **−0,0298** | −0,0162 / −0,0158 | 0,0289 | ĐẠT (head v1 −0,0220/−0,0216) |

- **W1' max 0,0298 dB (run4 R) — 4/4 ĐẠT** (ngưỡng 0,049 dB theo (k)-250). **Chuỗi ≤0,0315 dB 5 → 6:** cả 4 run đều ≤0,0315 (max 0,0298, cách ngưỡng 0,0017 dB).
- **Run4 LẠI cao nhất:** run4 R −0,0298 — "lời nguyền run4" (264/265/266 + 272 run4 đều cao nhất) TRỞ LẠI sau 1 đợt gãy ở volkey (run7 cao nhất volkey đợt này — hai "lời nguyền" tách nhau đợt này). Theo dõi tiếp, không phải verdict.
- **W1-head: KHÔNG spike ≥0,4 dB.** Max 0,1665 dB (run3 v2) — spike −0,42 dB run3-264 KHÔNG lặp lại đợt thứ 10 liên tiếp. Lưu ý: run1/run3 head −0,15…−0,17 dB cả v1 lẫn v2 (không phải artifact v2) — cùng họ ramp/late-start như vid head §2.3 (run1/run3 kfvol chạy ngay sau volkey run8).
- W1 cũ (v1, [0,2, 0,8)): 2/4 ĐẠT (run2, run4; run1, run3 VƯỢT ở head) — bị kéo bởi W1-head; W1' là verdict đứng (4/4).
- Ramp R1 (chẩn đoán): run1 −0,0490/−0,2446; run2 +0,1172/−0,0921; run3 +0,1111/−0,0908; run4 +0,1280/−0,0694.

## §4. Đồng hồ — KHÔNG ĐẠT chuẩn (ii), 4/44 case ≥0,90× (pan q1–q7 + a–d, 03:46:23–03:56:23Z, UI 5/5) — TRIGGER (f)-266 KÍCH HOẠT

| pass | case ≥0,90× | warmup (frame) | load1 lúc bắt đầu | rAF trung bình (fps) | diff trung bình | bundle |
|---|---|---|---|---|---|---|
| a | **2/4** | 352 | 4,10 | 52,1 | +0,006 | DA3R7cKv |
| b | 0/4 | 287 | 4,43 | 44,6 | +0,045 | DA3R7cKv |
| c | 0/4 | 272 | 4,12 | 49,6 | +0,039 | DA3R7cKv |
| d | 0/4 | 235 | 2,53 | 43,1 | +0,108 | DA3R7cKv |
| q1 | 0/4 | 221 | 1,10 | 33,4 | +0,070 | DA3R7cKv |
| q2 | 0/4 | 222 | 0,58 | 37,2 | +0,063 | DA3R7cKv |
| q3 | 0/4 | 188 | 0,26 | 43,6 | −0,048 | DA3R7cKv |
| q4 | 0/4 | 262 | 0,23 | 38,5 | +0,004 | DA3R7cKv |
| q5 | 0/4 | 193 | 5,78 | 36,2 | +0,010 | DA3R7cKv |
| q6 | 0/4 | 196 | 7,10 | 35,7 | +0,049 | DA3R7cKv |
| q7 | **2/4** | 344 | 9,94 | 51,4 | +0,043 | DA3R7cKv |

- **Tổng 4/44 case ≥0,90×** — tệ hơn 272 (7/44; 271: 0/44; 270: 1/44; 269: 12/44). **KHÔNG pass nào ĐẠT TRỌN 4/4** (a 2/4, q7 2/4; còn lại 0/4). Vẫn **KHÔNG ĐẠT** chuẩn (ii), chuỗi GIỮ 0. **Trigger (f)-266 KÍCH HOẠT: 4/44 ≤ 5/44** — lần đầu kể từ 266 (272: 7/44 KHÔNG kích hoạt). P2 chỉ ghi nhận kích hoạt; hệ quả của trigger do parent quyết ở §14.2-273 (P2 không tự đổi chuẩn hay hành động theo trigger).
- **Warmup: 2/11 pass ≥300 (a 352, q7 344 — lần thứ 2 liên tiếp 2 pass ≥300 trong một đợt).** Pass a (352) → 2/4, pass q7 (344) → 2/4 — warmup ≥300 KHÔNG đủ để khôi phục đồng hồ một mình (như 272: a 357 → 4/4 NHƯNG q4 315 → 0/4). 9/11 pass còn lại 188–287.
- **KHE YÊN SAU GO KHÔNG TÁI HIỆN:** pass a chạy ngay sau GO (03:46:23Z, 5 phút 49 giây sau GO 03:40:34Z) nhưng load1 lúc bắt đầu đã 4,10 (272: 1,38) — các lane khác (P1 arm O, P4 headed-parity, T8 O8, T56…) đã chạy nặng ngay sau GO. rAF trung bình pass a 52,1 fps (272: 60,0 fps) → đồng hồ chỉ 0,78–0,93×. q7 (load1 9,94 — cao nhất đợt) vẫn đạt 2/4 nhờ rAF steps 57,6/58,4 fps — nhịp rAF từng pass không giải thích được bằng load1 lúc bắt đầu (như 272: b load1 1,59 → 31 fps; a load1 1,38 → 60 fps).
- **rAF SONG SONG ct/wall — MỤC CHUẨN §4 (theo (q)-272; clock273.py in cả hai số):** fps = frames/wall; diff = fps/60 − ct/wall. Toàn đợt 44 case: diff trung bình **+0,035** (272: +0,027), min −0,057 / max +0,128. **ct/wall ≈ fps/60 trong ±0,06 ở đa số case — giả thuyết rAF vẫn đứng.** Chi tiết rAF theo pass (fps từng case — xem `clock273-results.txt`): a 49,8/47,6/55,6/55,3; b 46,6/44,5/49,4/37,9; c 44,9/49,3/54,5/49,7; d 39,6/40,1/44,1/48,6; q1 31,6/32,6/34,5/34,6; q2 37,3/38,0/37,2/36,2; q3 37,9/47,1/43,2/46,1; q4 36,1/36,8/39,0/42,0; q5 36,4/37,2/35,8/35,4; q6 32,8/41,9/32,4/35,6; q7 57,6/58,4/50,5/39,0. **KHÔNG pass nào đạt rAF trung bình 60 fps** (cao nhất a 52,1 / q7 51,4) — khác 272 (pass a 60,0 fps → đồng hồ 1,00×). **rAF KHÔNG tương quan với load1 lúc bắt đầu:** q7 load1 9,94 → steps 57,6/58,4 fps; q3 load1 0,26 → 37,9–47,1 fps (load thấp nhất mà nhịp không cao nhất). Nhịp rAF là thuộc tính từng pass (từng phiên Chromium — tranh chấp compositor/CPU với các lane khác tại thời điểm đó), ổn định trong pass, dao động mạnh giữa các pass (31–58 fps).
- **Kết luận:** đồng hồ = nhịp rAF từng pass (đã chứng minh 272, tái xác nhận 273 với diff +0,035). Hướng xử lý tiếp theo (giao P2/T2 đợt sau, KHÔNG đổi chuẩn): (1) đo vào khe yên thật sự — đợt này không có khe yên (load1 ≥4,10 ngay sau GO); cần phối hợp lịch các lane nặng sau GO hoặc đo trước khi các lane nặng khởi động; (2) giữ ghi nhịp rAF (frames/wall) song song ct/wall ở mọi pass (mục chuẩn §4 — đã làm); (3) giữ mục tiêu warmup ≥300 nhưng không coi là đòn bẩy duy nhất; (4) probe rAF idle-vs-loaded — ĐÃ CHẠY đợt này, xem §4.1 (kết quả mới: bóp nhịp là do công việc per-frame của app, không phải cap headless hay tải media).
- **Chi tiết:** a 0,83/0,78/0,93/0,92×; b 0,73/0,70/0,82/0,54×; c 0,71/0,79/0,88/0,77×; d 0,54/0,56/0,61/0,73×; q1 0,49/0,46/0,49/0,50×; q2 0,55/0,56/0,56/0,55×; q3 0,68/0,84/0,78/0,80×; q4 0,60/0,60/0,64/0,72×; q5 0,62/0,62/0,59/0,55×; q6 0,52/0,65/0,49/0,52×; q7 0,92/0,93/0,79/0,61×.

### §4.1 Probe rAF idle-vs-loaded — ĐÃ CHẠY THẬT (04:18:03–04:18:40Z), kết quả MỚI

- **Cách chạy:** `raf273-probe.mjs` (viết lại từ nháp đã mất theo wipe /tmp — theo (q)-272; cổng 5195, chạy TUẦN TỰ sau preview postfix) — trang trắng riêng (không dùng app), đếm rAF thô 10 s idle + 10 s loaded (video `vid-audio-8s.mp4` loop, phát thật có tiếng; load1 trước chạy 1,31). Gate CLEAR 04:18:03Z. File: `raf273-probe-results.json` + `raf273-probe-run.log`.
- **Kết quả:** idle 601 frame / 10,00 s = **60,1 fps** (gap median 16,7 ms, max 16,8 ms); loaded 601 frame / 9,999 s = **60,1 fps** (gap median 16,7 ms, max 16,8 ms). Video đang phát thật lúc đo (paused=false, ct=0,459 lúc kiểm). Verdict probe: "CẢ HAI ~60fps — không cap, không bop".
- **Ý nghĩa:** KHÔNG có cap headless (idle 60,1 fps) và KHÔNG có bóp nhịp do tải media thô (loaded 60,1 fps với video đang phát). Nhịp rAF 31–58 fps trong các pass pan của app KHÔNG đến từ decode media hay headless cap — mà từ công việc per-frame của chính trang app (React render, canvas, analyser, audio engine) + tranh chấp compositor với các lane khác. **Hướng xử lý tiếp theo (giao P2/T2 đợt 274):** profile công việc per-frame của trang app (đo thời gian JS/rAF callback trong app) thay vì nghi media decode; giữ probe này làm baseline (trang trắng = 60,1 fps).

## §5. Postfix — SẠCH ×4 run AB + ducking + 1-clip + preview đa-lá (04:16:37–04:17:57Z, boot #259, bundle DA3R7cKv)

### §5.1 AB mix flat240/nested240 — 4/4 byte-identical

- flat240 == nested240 mọi run (cả 4 run, so sánh ngữ nghĩa sau khi loại timestamp + ffmpeg metadata — 4 run giống hệt nhau và giống hệt run1-269/270/271/272): wav md5 `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0`; **start_time 0,978 cả hai**; PSNR inf; W1/W2/W3 dL = dR = 0,0000 (cả aligned); S1/S2 dL = dR = 0,0000; frames t=2 đỏ 253 / t=4 xanh 254 / t=0,5 đen / t=6,2 xanh 254 / t=7,5 đen (khớp 269–272); grid [5,50, 5,75) L −31,6847 / R −31,7637.
- Chuỗi sạch đề xuất **8 → 9**. Gãy postfix 263 tiếp tục KHÔNG tái hiện (lần thứ 8 liên tiếp 4/4 render byte-identical) — điều tra đóng, chỉ mở lại nếu gãy tái xuất.
- **Lưu ý chạy AB (trung thực):** chạy ĐÚNG driver `render273pf-mix.mjs` 4 lần (04:16:37Z / 04:16:54Z / 04:17:07Z / 04:17:21Z), mỗi lần copy `measure273pf-ab-results.json` → runN ngay sau khi driver xong + gate CLEAR.

### §5.2 Ducking + 1-clip

- Ducking M1: **−1,2185 / −1,2381 dB** (269/270/271/272: −1,2185 / −1,2381 — KHỚP TUYỆT ĐỐI tới 4 chữ số); M0 0,0000.
- 1-clip grid: −21,06…−21,08 dBFS tới 5,5 s ([0,00–0,25) L −21,4948 / R −21,4716 — khớp 272 tới 4 chữ số); số đuôi **[5,50, 5,75) L −31,6955 / R −31,7589** (272: −31,6955/−31,7589 — khớp tuyệt đối); [5,75–6,00) null (im sau khi clip hết).

### §5.3 Preview đa-lá (04:17:31–04:17:57Z — TRÊN BUNDLE DA3R7cKv)

- Max |Δ| aligned **0,0135 dB** (272: 0,0134); warmup-throwaway 326 frame (272: 326). Raw max 2,9161 dB (chưa aligned — không phải verdict).
- Preview đa-lá + mọi phép đo P2 đợt này đều trên bundle DA3R7cKv.

## §6. Render đối chiếu 6-spec + tsc

- Render đối chiếu 03:45:53–03:46:09Z (gate CLEAR 03:45:53Z): 6-spec khớp 263/264/265/266/268/269/270/271/272 tới 4 chữ số; wav md5 byte-identical 253–273 (pm1 `921be1f1`, pm0.5 `02f78807`, p0 `450a043c`, p0.5 `42f8927e`, p1 `c9943822`, vid-p−0,5 `d646d1db5` — kiểm từ `render273-results.json`); mp4 vid-p−0,5 `43665a55` (đã kiểm). `rvk273` windows [0] −28,67/−28,66, [1] −33,73/−33,60, [2] −34,30/−34,31 (khớp 272); `kfvol237` render rms −25,33/−25,34 (272: −25,33/−25,34).
- RMS (dBFS, 4 chữ số — từ `render273-results.json`):

| spec | L | R |
|---|---|---|
| pm1 | −27,1118 | — (mono L) |
| pm0.5 | −27,8237 | −35,4800 |
| p0 | −27,1095 | −27,1260 |
| p0.5 | −35,4752 | −27,7771 |
| p1 | — (mono R) | −27,1176 |
| vid-p−0,5 | −33,8378 | −41,5572 |

- **tsc: `npx tsc --noEmit` (từ `apps/web`) exit 0 lúc 04:18:50Z** (trên source hiện tại).

## §7. DECODE / W1 / reboot + đối chiếu các luồng khác (tình trạng lúc P2 đóng — P2 chỉ ghi quan sát trực tiếp, KHÔNG phán thay họ)

### §7.1 DECODE-273 (P3-273 là thẩm quyền — LIMITS ĐÃ NỘP 27.259 B, 04:06:10Z, .done có)

- GO THẬT 03:40:34Z (driver D1a single trên #259; 5/5 OK att1; long OK 03:16:23Z, a OK 03:23:29Z, b OK 03:29:52Z, c OK 03:35:44Z, d OK 03:40:34Z). Sampler ON 03:23:42Z (early-rate long 2/11 + a 2/7 = 4/18 = 22,2% — bao cả pass b/c/d; conc: b n=47, c n=46, d n=46; decode 273 có sampler n=57). Chuỗi BẬT đề xuất 6 → 7.
- **(A) ĐẠT (P3-273 §10.1): 0 mẫu RMS=0 sau tiếng đầu ở cả 6 pass.** First-sound idx ph1: long 112, a 148, b 163, c 165, d 178, smoke 133. Chuỗi (A) đề xuất **0 → 1** (phục hồi ngay đợt sau khi gãy ở 272 — 2+2 mẫu, trip ngưỡng đo). P2 ghi nhận: pass a–d của P2 có dropout thực [0,0,0,0] — không mâu thuẫn, khác pass/media; P3 là thẩm quyền (A).
- **DECODE 292 → 294 (2 F)** = S1 1 + G1 1 + D1a 0. DECODE scan 03:53:47–03:56:35Z (269.021 file, stderr 1 lỗi stat — P1 xóa file giữa scan, không đếm được). Repo-1 đổi trong cửa DECODE: 0 file.
- **N11b: n 91 → 93** (+2: b 2,143, c 2,529; median 2,395, mean 2,984, ĐẠT 84/93).
- **Drift S2: 57/548/492** (272: 72/722/566) — CẢI THIỆN TOÀN DIỆN lần 2 liên tiếp; chuỗi cải thiện đề xuất 1 → 2.
- **Reboot #78 trong DECODE:** smoke att1 của P3 chết theo reboot #78 (03:06:26Z); P3 dọn marker stale tay 03:07:44Z sau khi kiểm gate CLEAR; smoke att2 (S1) 03:07:45Z. Xem §7.2 + F-273-P3-1 (P3 tự báo).
- P2: 0 file trong mọi cửa DECODE.

### §7.2 Reboot trong đợt

| # | từ → tới | thời điểm (Z) | nguồn gốc theo P2 |
|---|---|---|---|
| #77 | #257 → #258 | 02:33:53 | btime lúc mở (T01-273 survey; ~2 phút trước khi đợt mở; parent quyết THẬT/KHÔNG) |
| #78 | #258 → #259 | 03:06:26 | P3 phát hiện trực tiếp (smoke att1 chết — F-273-P3-1, tự báo); P2 KHÔNG phát hiện trực tiếp lúc đó (chỉ kiểm bundle md5, không kiểm boot_id — xem §8.2.8); P2 xác minh lại 04:19:15Z: boot_id `efb47299…`, btime 1796958386; parent quyết THẬT/KHÔNG |

- /tmp WIPE #24 (lúc mở) + **#25 (03:06:26Z, kèm reboot #78 — KHÔNG mất dữ kiện P2: kit + verify trong hidden_files; `/tmp/round273-p2` tạo sau reboot 03:45:53Z; wait script chết theo reboot — xem §8.2.2).** **KHÔNG có reboot nào khác trong đợt** (boot_id `efb47299…` không đổi từ 03:06:26Z tới lúc đóng — P2 kiểm 04:19:15Z + 04:21:03Z).

### §7.3 W1 (T4-273 — đối chiếu)

- T4-273: attempt1 02:50:02Z → 02:53:54Z (done, exit 0; tickCost median 77,0 ms); attempt2 ~02:54Z → ~02:58Z (done); attempt3 02:58:29Z → ~03:03Z (done). **Cả 3 attempt CHẠY TRƯỚC GO** (khác 272 chạy sau GO) — ngân sách T4 hết trước DECODE. P2 bị chặn ở cửa W1 att1 trong lúc setup (F-273-P2-1, xem §8.2.1); mọi phép đo P2 sau GO + sau khi cả 3 attempt xong. Gate CLEAR liên tục từ 03:04:13Z tới lúc đóng. **P2: 0 file trong mọi cửa DECODE; 39 file trong cửa W1 att1 (tự báo).**
- **Chốt chặn & cửa sổ:** P2 KHÔNG đo trước GO (GO 03:40:34Z); mọi phép đo P2 sau GO. Yên #137: P2 không thấy số (T4 chưa nộp LIMITS lúc P2 đóng — xem §7.4).

### §7.4 Đối chiếu các luồng khác lúc P2 đóng

- **ĐÃ NỘP (.done có, lúc P2 kiểm 04:21Z):** T01 (boot/reboot), T5 (pin/Replay/RAM), P1 (arm O/tone/FPS — số do T10 tổng hợp), T1 (backfill/sub-60), T7 (CA #110/tripwire), P3 (DECODE/(A)/sampler — xem §7.1). **Chưa nộp lúc P2 đóng:** P4 (N2a/PAIRS/headed-parity/recon), T2 ((m)/ENOSPC/OUTAGE), T4 (W1/yên #137 — LIMITS-DRAFT có, chưa chính thức), T56 (POSTBOOT #257/watcher/O8 cross-check), T8 (O8 DA3R7cKv), T9 (daemon/ENOSPC/FULL 272), T10 (closer — sẽ đóng sau).
- **P2 KHÔNG phán thay các luồng khác.** Các số T4/T56/T9/P4/P3 do T10 tổng hợp từ LIMITS của họ.

## §8. Verification + thiếu sót

### §8.1 Verification kit — KHỚP 6/6 (chạy 02:50–02:53Z trên #258, trước S1)

- Khái niệm: so khớp 272-thực (pan272{a..d,q1..q7} + volkey/kfvol render) bằng script 273 trên dữ kiện 272 pristine (`ref272/`; analyze/max/warmup/clock/volkey-analyze/kfvol-analyze copy từ kit root vào thư mục verify `round273-p2/verify/` + đổi WDIR sang verify — chúng KHÔNG có trong `ref272/`; render JSON đổi tên key r272-* → r273-* BẰNG python (không sed text — giá trị float chứa "272" như −117,292727… sẽ hỏng nếu sed); `warmup273.py` tham chiếu `round227-p2` đã tồn tại).
- **KHỚP 6/6:** (1) analyze tone 0,048 / vid 0,066 / dropout [0,0,0,0] (thô [0,1,1,0]); (2) max tone 0,048288 / vid 0,065687 / gồm cửa sổ đầu 0,115510; (3) warmup head a −0,012863 / b −0,115510 / c −0,027307 / d +0,017514; (4) clock 7/44 (a 4/4 @ 59,8–60,2 fps, q6 3/4), diff trung bình +0,027 (min −0,033 / max +0,133); (5) volkey run4 v2 max 0,159, lag-fit 37 ms, residual 0,019; (6) kfvol run4 W1' v2 R −0,0297, W1-head v2 +0,0072/+0,0168, ramp R1 +0,1012/−0,1085.
- **Bằng chứng trên đĩa (file kit, /tmp đã wipe):** `round273-p2/verify273-out.txt` 36.195 B (455 dòng, 6 section). `ref272/verify272-out.txt` (bản sao duy nhất của verify 272, vì /tmp đã wipe).
- Lưu ý: verify dùng dữ kiện 272-thực (bundle DpsjYYVi) — verify 273 CHỈ kiểm tính đúng đắn của script, không phải số đo 273.
- **Hai lỗi setup đã sửa trong lúc verify (trung thực):** (a) lần chạy đầu analyze/max/warmup KeyError `r273-pm1` (render JSON copy còn key r272-*) + volkey FileNotFoundError `render273-vk-results.json` (copy thiếu do cwd sai) — sửa bằng python đổi tên key + copy đủ file; (b) volkey-analyze `_carrier()` FileNotFoundError `verify/media/tone-stereo-8s.wav` — copy media vào verify. Sau sửa, 6/6 khớp tuyệt đối.

### §8.2 Những gì P2 KHÔNG làm được / thiếu sót (trung thực — giao cho 274)

1. **F-273-P2-1 (TỰ BÁO): 39 file tạo trong cửa W1 attempt 1 (02:50:11–02:53:29Z).** W1-ACTIVE att1 lên 02:50:02Z — GIỮA lúc P2 setup (sau lần kiểm gate 02:41Z cho thấy mọi marker vắng, TRƯỚC DECODE GO — khác 272, W1 chạy sau GO nên setup 272 không lọt cửa nào). P2 KHÔNG kiểm lại gate trước các lần ghi setup (vi phạm bài học "gate-check NGAY TRƯỚC MỖI lần ghi/chạy" của chính P2 đợt 272) nên 6 đợt ghi lọt cửa: `raf273-probe.mjs` (02:50:11Z, 9 giây sau khi marker lên) + dựng thư mục verify (33 file, 02:50:45–02:52:42Z) + chạy verify (02:51–02:53Z) + gộp `verify273-out.txt` (02:53:29Z). Phát hiện 02:54Z (kiểm marker khi thấy T4 attempt1), **dừng mọi ghi ngay** — 0 file nào trong cửa W1 att2/att3 (lần ghi cuối 02:53:29Z; att2 bắt đầu ~02:54Z). **Tính chất:** ghi nhẹ (phân tích python thuần túy + copy file) CHỈ trong kit P2 (`hidden_files/round273-p2/`); 0 lần chạy Chromium, 0 server, 0 ghi vào repo-1/dist trong cửa W1. **Ảnh hưởng tới attempt 1 của T4:** T4 đo tickCost qua webkit preview — phân tích python của P2 không chạm preview server hay Chromium; chỉ có tạo file + I/O đĩa nhẹ. T4/parent quyết attempt 1 có bị nhiễu hay không; P2 báo đủ 39 file + mốc giờ để đối chiếu. **Bài học đứng:** gate-check trước MỌI lần ghi — kể cả ghi setup/verify, không chỉ ghi đo; và khi một lane khác có thể mở cửa W1 TRƯỚC GO (như 273), kiểm gate sau mỗi ~10 phút trong lúc setup, không chỉ một lần lúc mở đợt.
2. **Wait script chết theo reboot #78** (bắt đầu 03:04:30Z; reboot 03:06:26Z giết process — SIGTERM; P2 xác định nguyên nhân 04:19Z khi đọc P3-273 LIMITS — F-273-P3-1). P2 chuyển sang poll trực tiếp (kiểm bundle md5 trước mỗi lần chạy đo; pan driver báo bundleName+md5 từng pass). Không mất dữ kiện nào (wait script chỉ ghi stdout ra session, không ghi file).
3. **Đồng hồ vẫn KHÔNG ĐẠT chuẩn (ii)** — 4/44 (tệ hơn 272: 7/44). Trigger (f)-266 KÍCH HOẠT (4/44 ≤ 5/44). Chuẩn (ii) GIỮ NGUYÊN (P2 không tự đổi).
4. **Không có khe yên đợt này** — pass a load1 4,10 (272: 1,38); không pass nào đạt rAF trung bình 60 fps (cao nhất 52,1). Cần phối hợp lịch các lane nặng sau GO (xem §4).
5. **Tone so sánh xuyên bundle** (DA3R7cKv vs DpsjYYVi) — cùng code âm thanh (`audioEngine.ts` không đổi) nhưng không phải cùng-bundle; P1-273 đã nộp (.done có 04:21Z), số đối chiếu độc lập do T10 tổng hợp.
6. **P3-273 ĐÃ NỘP lúc P2 chốt** (LIMITS 27.259 B, 04:06:10Z, .done có) — số (A)/DECODE F/sampler/N11b/drift đã điền ở §7.1.
7. **Cột "load1 cuối run" của volkey KHÔNG tái hiện được** — script volkey không log load1 (đã kiểm 270/271/272/273 đều không có). Bỏ cột, không bịa số.
8. **Reboot #78 (03:06:26Z) P2 KHÔNG phát hiện trực tiếp lúc xảy ra** — P2 chỉ kiểm bundle md5 trước mỗi lần chạy đo, không kiểm boot_id; lần kiểm boot_id cuối trước reboot là 02:41Z (lúc mở). Phát hiện 04:19Z khi đọc P3-273 LIMITS (F-273-P3-1: smoke att1 chết theo reboot), xác minh trực tiếp ngay: boot_id `efb47299…`, btime 1796958386, `uptime -s` 03:06:26Z. Hậu quả với P2: wait script chết theo reboot (xem §8.2.2); KHÔNG mất dữ kiện (kit/verify trong hidden_files; `/tmp/round273-p2` tạo sau reboot); mọi phép đo P2 (sau GO 03:40:34Z) đều trên #259 — các mốc boot trong LIMITS này đã sửa lại cho đúng. **Bài học đứng: kiểm boot_id cùng lúc với kiểm bundle md5 trước mỗi lần chạy đo** (thêm vào checklist gate).

### §8.3 Đổi tên watcher `.log` → `*-watch.log` (theo (q)-272 — HOÀN THÀNH)

- **Cũ → mới:** `volkey272-runN.log` / `kfvol272-runN.log` (log watcher, nội dung stale 271) → **`volkey273-runN-watch.log` / `kfvol273-runN-watch.log`** (chỉ tạo khi có flag — theo quy ước run-heavy: log chỉ tồn tại nếu flag xuất hiện).
- **Thực hiện:** (1) KHÔNG copy file `.log` stale 271 sang kit 273 (xóa trước rename — nội dung 271 gốc còn trong kit round271-p2); (2) `watch-flag273.sh` viết lại sạch (bỏ round225–234-t4 stale); (3) `run-heavy273.sh` ghi rõ logfile watcher PHẢI là `*-watch.log`; (4) volkey/kfvol đợt này chạy qua run-heavy với log `/tmp/round273-p2/*-watch.log`, copy vào kit chỉ khi non-empty sau gate CLEAR.
- **Kiểm không còn tham chiếu cũ:** grep toàn kit 273 (`*.mjs`/`*.py`/`*.sh`/`*.ts`) — 0 tham chiếu `volkey272-run`/`kfvol272-run`/`*-runN.log` dạng watcher; `pan273*-run.log` / `render273-run.log` GIỮ NGUYÊN tên (đó là stdout driver redirect, tươi mỗi đợt — KHÔNG phải log watcher). **File watcher `*-watch.log` đợt này: 0 file nào được tạo** — watcher chạy trong mọi run volkey/kfvol qua run-heavy (log `/tmp/round273-p2/*-watch.log`) nhưng KHÔNG flag nào xuất hiện (gate CLEAR suốt đợt đo) nên không có file nào để copy vào kit (đúng quy ước "log chỉ tồn tại nếu flag xuất hiện"); `/tmp/round273-p2/` trống lúc P2 kiểm cuối 04:21Z. Đây là bằng chứng độc lập: 0 lần W1/DECODE lên giữa các run đo.
- **Kết quả kiểm chứng:** đợt này volkey/kfvol chạy qua run-heavy đúng quy ước mới; không còn file nào trong kit mang tên watcher cũ.

### §8.4 Những gì P2 KHÔNG làm (theo luật đứng)

- Không PUSH (stage-only), không release/tag, không code giả/mock/placeholder.
- Không viết §14.2 aggregate, không sửa MEMORY.md (parent quyết ở §14.2-273).
- Không đổi chuẩn đồng hồ (ii) — parent quyết (kể cả khi trigger (f)-266 kích hoạt).
- Không sửa code P2 đợt này (chỉ thêm `raf273-probe.mjs` mới + mở rộng `clock273.py` in thêm cột rAF — theo (q)-272).

## §9. Đề xuất cho đợt 274 (parent quyết FINAL ở §14.2-273)

1. **Tone: chuỗi 26 → 27** (ĐẠT 0/56, max 0,048223 trên DA3R7cKv; chênh 272 chỉ 0,000065 dB).
2. **VID: ghi nhận 0,074323 (tệ hơn 272 nhưng vẫn ĐẠT, biên 0,046 dB; xu hướng tệ 269→271 vẫn gãy).**
3. **Vid head: 3/4 SẠCH, chuỗi 4/4 GIỮ 0; tương quan first-sound ↔ |head| tiếp tục KHÔNG đơn điệu (phản ví dụ d: warmup 235 + first-sound 85 ms vẫn sạch). 274 đo tiếp vào khe yên.**
4. **Volkey v2: 8/8 ĐẠT (max 0,162 dB). W1': 4/4 ĐẠT, chuỗi ≤0,0315 dB 5 → 6. W1-head spike KHÔNG tái phát (đợt thứ 10).** Run7 cao nhất volkey (lời nguyền run4 gãy ở volkey) nhưng run4 lại cao nhất W1' (lời nguyền run4 trở lại) — hai "lời nguyền" tách nhau đợt này; theo dõi tiếp.
5. **Đồng hồ: KHÔNG ĐẠT chuẩn (ii), 4/44 + KHÔNG pass trọn + trigger (f)-266 KÍCH HOẠT (lần đầu kể từ 266). Giả thuyết rAF tái xác nhận (diff +0,035). Probe rAF idle-vs-loaded ĐÃ CHẠY đợt này (xem §4.1): trang trắng 60,1 fps cả idle lẫn loaded — bóp nhịp là do công việc per-frame của app, không phải cap headless hay tải media. Đề xuất 274: profile công việc per-frame của trang app; phối hợp khe yên thật sự sau GO (đợt này load1 ≥4,10 ngay sau GO); giữ mục chuẩn §4 (rAF song song ct/wall); giữ mục tiêu warmup ≥300 nhưng không coi là đòn bẩy duy nhất.**
6. **Postfix: SẠCH ×4, chuỗi 8 → 9.** Ducking M1 −1,2185/−1,2381 dB (khớp 272 tuyệt đối); 1-clip đuôi [5,50, 5,75) −31,6955/−31,7589 (khớp 272); preview đa-lá max |Δ| aligned 0,0135 dB, warmup-throwaway 326 frame.
7. **(A): ĐẠT (P3-273) — chuỗi 0 → 1. Sampler v2: CHẠY, chuỗi BẬT 6 → 7. DECODE 292 → 294 (2 F). N11b n 93. Drift S2 cải thiện toàn diện lần 2 liên tiếp (57/548/492).**
8. **F-273-P2-1 TỰ BÁO (39 file trong cửa W1 att1) — parent/T4 quyết ảnh hưởng tới attempt 1 của T4; bài học gate-check trước mọi lần ghi đã ghi ở §8.2.1.**
9. **Đổi tên watcher `.log` → `*-watch.log` ĐÃ XONG (xem §8.3).**
10. **P2: 1 F mới (F-273-P2-1); 0 file trong mọi cửa DECODE; tsc exit 0; reboot #78 trong đợt (P2 không phát hiện trực tiếp lúc xảy ra — xem §8.2.8; mọi phép đo P2 đều trên #259).**

---

**Phụ lục — file dữ kiện P2 đợt 273 (kit, xem `paths-loop/phase9-round273-p2.txt`):** `round273-p2/{pan273{a,b,c,d,q1..q7}-results.json, analyze273-results.txt, max273-results.txt, warmup273-results.txt, clock273-results.txt, volkey273-preview-run{1..8}.json, volkey273-analyze-run{1..8}.txt, volkey273-run{1..8}.out, kfvol273-xcheck-results-run{1..4}.json, kfvol273-analyze-run{1..4}.txt, kfvol273-run{1..4}.out, render273-results.json, render273-vk-results.json, render273-kfvol-xcheck-results.json, probe273-rvk.json, probe273-kfvol.json, raf273-probe-results.json, raf273-probe-run.log, verify273-out.txt, ref272/}` + `round273-p2-postfix/{measure273pf-ab-results-run{1..4}.json, render273pf-duck-results.json, render273pf-1clip-results.json, preview273pf-results.json}`.
