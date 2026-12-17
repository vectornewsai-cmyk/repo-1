# PHASE9_ROUND301_P2_LIMITS — P2-301 (tone / VID / vid head / volkey / kfvol thước P2 / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, tone ĐẠT chuỗi 5→6 đề xuất, đồng hồ 5/44 trigger vẫn kích hoạt, vid head 2/4, kfvol max 0,0303 ≤0,0315, postfix 6/8 SẠCH start_time=0 TÁI PHÁT run1+run8, 0 ứng viên DECODE/W1)

Đợt 301 mở 17:35:51Z 14/12/2026 (00:35:51 +07 15/12); FREEZE 19:35Z; hạn cứng 20:35Z. Đo 18:22:43–18:56:18Z 14/12 (trước FREEZE), sau DECODE GO 18:13:31Z; postfix mix 8 run 18:53:52–18:55:43Z, duck/1clip/preview tới 18:56:18Z.
Nộp: .done tạo SAU lần sửa LIMITS cuối; mọi lần ghi/chạy nặng gate-check `|| exit 1` MỌI đường marker DECODE/W1 + biến thể MEASURING (26 đường) trong CÙNG lệnh, trước redirect; log stdout ra /tmp/round301-p2(-postfix) rồi mới copy vào kit sau gate CLEAR. KHÔNG PUSH.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 300 (§14.2 (i)+(q)):** tone ĐẠT max 0,050363 dB 0/56 bundle Dv4FYc5Y, chuỗi 5; VID 0/28 max 0,080211; vid head 2/4, chuỗi GIỮ 0; volkey 8/8 max 0,161; kfvol lệch thước ngược: P2 max 0,0344 vượt 0,0315, P4 max 0,0294 đạt — chuỗi ≤0,0315 GIỮ 0 theo thước chặt; đồng hồ 0/44, trigger (f)-266 kích hoạt tiếp đợt mười; postfix 8/8 SẠCH, chuỗi sạch 2. Việc P2-301 theo (q): tone bundle Dv4FYc5Y chuỗi 5 + đồng hồ 0/44 trigger kích hoạt + vid head 2/4 + kfvol lệch thước ngược theo dõi + postfix 8/8 sạch chuỗi 2 theo dõi tái phát start_time=0 + gate mọi đường marker, chờ sạch bền dài trước postfix, không ghi trong cửa W1.
- **Boot: ĐỔI hai lần — 17:35:05Z / `45de28aa-6886-4573-a7c3-df7a22ea6c15` (46 s trước khi đợt mở), rồi reboot 18:28:09Z / `22840421-c113-4522-8c1c-c073a40d7d8c`** (kiểm trực tiếp `uptime -s` + boot_id). Pan a–d + q1 trên boot 45de28aa; reboot giết pan q2 giữa chừng (file 277 B, cases rỗng — chạy lại q2 trọn trên boot mới, không chọn lọc), q2–q7 + volkey/kfvol/probe/profile/postfix trên boot 22840421. Log stdout render/pan a–q1 trong /tmp mất theo reboot (kết quả JSON trong kit còn nguyên). Số thứ tự reboot do T01/T2/parent phán.
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B) suốt đợt: kiểm 17:36Z, poll DECODE/W1/bundle stdout 17:37–18:28Z (bundle không đổi, poller chết theo reboot 18:28:09Z), pan/clock JSON `bundle=index-Dv4FYc5Y.js` cả 11 pass, profile bundle Dv4FYc5Y, P1 .done đã có trước 18:53Z mà bundle vẫn Dv4FYc5Y, kiểm lại sau đo 18:56Z vẫn cùng md5. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI.
- **DECODE-301 (P3 thẩm quyền):** marker DECODE-MEASURING thấy từ poll 17:40:43Z (smoke), sạch 17:43:43Z; cửa chính marker lên 17:44:28Z, **GO 18:13:31Z** (dòng MARKER GO trong driver-301.log của P3, poll P2 thấy marker sạch 18:13:47Z). P2 setup/verify 17:36–17:37Z TRƯỚC marker; trong cửa DECODE chỉ poll stdout, không ghi file, không chạy nặng. **Tự khai process redirect stdout: không process redirect-file nào của P2 còn sống khi marker DECODE lên** (verify301-out.txt ghi xong 17:37:39Z, trước marker ~3 phút; poller chỉ ghi stdout).
- **W1-301: marker W1-ACTIVE KHÔNG thấy trong poll stdout P2 (chu kỳ 45 s, 17:37–18:28Z); cửa W1 muộn thấy 18:58:38Z (gate-check trước khi copy LIMITS sang docs báo GATE ĐỎ 5 đường W1) → sạch 19:02:08Z, P2 0 ứng viên.** P2 KHÔNG chạy nặng/ghi file trong cửa W1 — đo xong 18:56:18Z trước cửa W1 muộn, LIMITS hidden ghi 18:57:42Z sau gate CLEAR, rồi chờ W1 sạch mới copy docs/stage paths/tạo .done. Đo bắt đầu 18:22:43Z sau DECODE GO + gate CLEAR; postfix chỉ chạy 18:53:52Z (DECODE sạch bền ~40 phút từ GO). Watcher mọi run nặng: 0 watch-log. Số cửa/vi phạm do T4/T10/parent phán.
- **Kit:** `hidden_files/round301-p2/` + `round301-p2-postfix/`, clone từ kit 300, dữ kiện 300 → `ref300/` (55 file) + `ref300pf/` (23 file), rename digit-safe 300→301; `head301-analysis.py` sửa tay nhãn 300 (2/4) + ref300; GATE_MARKERS mọi script đo + gate301.sh + watch-flag301 đủ 26 đường marker.
- **Verification kit: KHỚP 6/6** trên dữ kiện 300 thật (17:37:27Z, gate CLEAR, trước DECODE; dữ kiện 300 stage dưới tên 301 + khóa render r300→r301 + copy rvk300.wav→rvk301.wav chỉ để verify rồi dọn): (1) analyze tone 0,050 / vid 0,080, dropout thực [0,0,0,0] (thô [1,1,0,1]); (2) max tone 0,050363 / vid 0,080211 khớp từng số; (3) clock 0/44, diff +0,036; (4) volkey run6 v2 max 0,161; (5) kfvol run2 W1' v2 +0,0188/−0,0344; (6) head mean ct 300 = 0,300/0,312/0,349/0,343. Bằng chứng: `round301-p2/verify301-out.txt`.

## §1. Verdict — ĐO MỚI 301 (parent quyết FINAL ở §14.2-301)

- **Tone: ĐẠT — max 0,050343 dB, 0/56 vượt** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip), biên 0,004657 dB (300: 0,004637). Max ở pass a, stereo-wav-steps pan −0,5 R +0,050343; pass a/b/c/d max lần lượt 0,050343 / 0,045775 / 0,046036 / 0,046689 dB. Chuỗi đề xuất **5 → 6**. Gồm cửa sổ đầu vẫn 0/64 vượt (max gồm đầu = max ngoài đầu 0,050343).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,072011 dB** (pass a, −0,5 R) — biên 0,047989 dB (rộng hơn 300: 0,080211). VID gồm đầu = 0,169995 dB (pass b cửa sổ đầu; 2/32 vượt gồm đầu: b −0,169995, c −0,142497; a −0,031936 / d −0,007745 trong 0,12 gồm đầu).
- **Vid head: 2/4 SẠCH — chuỗi 4/4 GIỮ 0** (300: 2/4). Head a **−0,032 (sạch)** / b −0,170 / c −0,142 / d **−0,008 (sạch)** dB (ngưỡng sạch 0,05). Mean ct đầu 0,382/0,292/0,320/0,636 s — pass sạch nhất d mean ct cao nhất, pass bẩn nhất b mean ct thấp nhất — lag-ct đúng chiều ở cực trị. Warmup 179/190/198/262, load1 đầu pass 9,52/11,25/10,05/5,08 (load rất cao do lane khác). Dropout thực [0,0,0,0] (thô [0,0,1,0]).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,160 dB** (run4). Lag-fit 37–41 ms, residual 0,020–0,043 dB. `probe301-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT ngưỡng 0,049 dB, max 0,0303 dB** (run3 R −0,0303) — **≤ ngưỡng chuỗi 0,0315 ngay trên thước P2, chuỗi đề xuất 0 → 1 nếu thước chặt P4 cũng đạt** (P4 recon phán; 300 lệch thước ngược, 299 lệch thước xuôi). `probe301-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 38.** Max 0,1099 dB (run4 v2), xa ngưỡng 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 5/44 case ≥0,90×** (300: 0/44) — rAF trung bình pass 33,1–53,9 fps, warmup 179–307. **Trigger (f)-266 KÍCH HOẠT TIẾP** (5/44 ≤ 5/44) đợt thứ mười một liên tiếp. Diff trung bình +0,039 (min −0,055 / max +0,124). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) GIỮ 0 (parent quyết). 5 case đạt đều ở q2–q6 (sau reboot, load thấp hơn).
- **Probe rAF: 49,1 fps idle / 58,0 fps loaded** (491/580 frame, gap max 66,8/66,7 ms, load1 3,24 lúc 18:52Z) — idle tụt bất thường so với loaded. **Profile app: 59,6 idle / 58,0 loaded fps, longtask 0/1 (86 ms)** (bundle Dv4FYc5Y, load1 3,03).
- **Postfix: 6/8 SẠCH — chuỗi sạch đề xuất 2 → 0. Bất thường start_time=0 TÁI PHÁT: run1 flat240 start_time=0 (nested 0,978), run8 nested240 start_time=0 (flat 0,978)** — hai run bẩn flat≠nested (wav `5fc2ecd2` phía bẩn vs `9247185e` phía sạch, mp4 `af1e35a4` vs `6318429b`); run2–run7 flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, start_time 0,978 hai phía); bản s sạch cả 8 run (`63f9fad3`/`999499c0`). Không đo lại chọn lọc. Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 295–300); preview đa-lá max |Δ| aligned 0,0106 dB (ref nested là bản run8 start_time=0 nên aligned = raw).
- **tsc: exit 0** (18:57Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên DECODE, 0 ứng viên W1.**

## §2. Tone / VID / vid head (render 18:22:43Z; pan a–d 18:23:31–18:27:31Z; q1 18:27:31Z, reboot 18:28:09Z giết q2, q2–q7 chạy lại 18:29:09–18:34:25Z; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y)

### §2.1 Tone — max 0,050343 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | **0,050343** (wav −0,5 R) | 9,52 | 179 |
| b | 0,045775 (mp3 −0,5 L) | 11,25 | 190 |
| c | 0,046036 (mp3 −0,5 L) | 10,05 | 198 |
| d | 0,046689 (mp3 −0,5 L) | 5,08 | 262 |
Biên toàn đợt 0,004657 dB, xấp xỉ biên 300 (0,004637). Chuỗi đề xuất 5 → 6. Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,072011 dB, 0/28 ĐẠT
a **0,072011** (−0,5 R; gồm đầu 0,072011) / b 0,062235 (+0,5 L; gồm đầu 0,169995) / c 0,064671 (+0,0 R; gồm đầu 0,142497) / d 0,042372 (+0,0 L; gồm đầu 0,042372) (max ngoài đầu từng pass). Biên 0,047989 dB — rộng lại so với 300 (0,039789).

### §2.3 Vid head — 2/4 SẠCH, chuỗi GIỮ 0; lag-ct đúng chiều ở cực trị
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,032** | 0,382 | 179 |
| b | −0,170 | 0,292 | 190 |
| c | −0,142 | 0,320 | 198 |
| d | **−0,008** | 0,636 | 262 |
Hai pass sạch (300: 2/4, khác pass sạch) nhưng chưa 4/4. d mean ct cao nhất + head sạch nhất; b mean ct thấp nhất + head bẩn nhất — cùng chiều lag-ct. Load1 đầu pass rất cao (5,08–11,25). Dropout thực **[0,0,0,0]** (thô [0,0,1,0]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol 4/4 max 0,0303 ≤0,0315 (volkey 18:34:44–18:50:15Z; kfvol 18:50:15–18:52:33Z)
Volkey v2 max từng run: 0,158 / 0,138 / 0,152 / **0,160** / 0,144 / 0,150 / 0,159 / 0,159 dB — **8/8 ĐẠT**. Lag-fit 37–41 ms; residual 0,020–0,043 dB. `probe301-rvk.json` start_time 0,0.
Kfvol W1' v2 (L/R): run1 +0,0199/−0,0238; run2 +0,0201/−0,0223; run3 +0,0171/**−0,0303**; run4 +0,0221/−0,0273 — **4/4 ĐẠT ngưỡng 0,049, max 0,0303 ≤ 0,0315, chuỗi ≤0,0315 đề xuất 0 → 1** (thước chặt P4 phán). W1-head v2 max 0,1099 (run4) — **không spike đợt 38**. Ramp R1 dL/dR: +0,0250/−0,1799; −0,1822/−0,3779; +0,0795/−0,1256; −0,1273/−0,3278.

## §4. Đồng hồ — 5/44, trigger (f)-266 kích hoạt tiếp đợt mười một (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 0/4 | 179 | 38,7 | +0,049 |
| b | 0/4 | 190 | 33,1 | +0,074 |
| c | 0/4 | 198 | 36,5 | +0,105 |
| d | 0/4 | 262 | 47,0 | +0,083 |
| q1 | 0/4 | 225 | 33,1 | −0,034 |
| q2 | 1/4 | 278 | 50,1 | +0,007 |
| q3 | 1/4 | 307 | 52,8 | +0,010 |
| q4 | 1/4 | 299 | 53,9 | +0,025 |
| q5 | 1/4 | 228 | 48,9 | +0,033 |
| q6 | 1/4 | 240 | 46,0 | +0,022 |
| q7 | 0/4 | 257 | 40,4 | +0,055 |
Tổng **5/44** (300: 0/44); diff toàn đợt **+0,039** (min −0,055 / max +0,124). Chuẩn (ii) GIỮ NGUYÊN. 5 case đạt ở q2–q6 sau reboot.
Probe rAF (18:52Z, load1 3,24): idle **49,1** / loaded **58,0 fps**, gap max 66,8/66,7 ms. Profile app (18:53Z, load1 3,03, Dv4FYc5Y): **59,6 idle / 58,0 loaded, longtask 0/1**.

## §5. Postfix — 6/8 SẠCH, start_time=0 tái phát run1+run8 (mix 8 run 18:53:52–18:55:43Z; duck/1clip/preview 18:55:43–18:56:18Z)
Run2–run7 flat==nested byte-identical (md5 như §1, start_time 0,978 hai phía, bản s sạch cả 8 run); **run1 flat240 start_time=0, run8 nested240 start_time=0** — bất thường start_time=0 của 295/298 TÁI PHÁT sau hai đợt sạch 299/300, **chuỗi sạch đề xuất 2 → 0**. render.js không đổi `fac778ec`. Postfix chạy khi DECODE sạch bền ~40 phút từ GO và chưa thấy marker W1 nào tới lúc đó, gate CLEAR trước từng run, 0 watch-log.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0106 dB** (ref nested run8 start_time=0 nên aligned = raw 0,0106 dB).

## §6. Render đối chiếu + tsc
Render 18:22:43Z: RMS khớp 263–300 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0.**

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker smoke thấy 17:40:43Z → sạch 17:43:43Z → cửa chính 17:44:28Z → GO 18:13:31Z (driver P3; poll P2 thấy sạch 18:13:47Z); số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 0 ứng viên:** marker W1-ACTIVE không thấy trong poll stdout P2 17:37–18:28Z (chu kỳ 45 s); cửa W1 muộn 18:58:38–19:02:08Z (gate-check của P2 bắt được, P2 chờ sạch mới copy docs/stage/.done) — đo bắt đầu 18:22:43Z sau DECODE GO + gate CLEAR, postfix 18:53:52Z khi DECODE sạch bền ~40 phút, đo xong trước cửa W1 muộn; watcher mọi run nặng 0 watch-log. Số cửa W1 thật do T4 (thẩm quyền)/T10/parent phán.
Boot đổi 17:35:05Z (trước đợt mở) + reboot 18:28:09Z (giữa pan q2 — q2 chạy lại trọn trên boot mới; log stdout render/pan a–q1 trong /tmp mất theo reboot, kết quả JSON còn nguyên). Đã nộp .done lúc P2 đóng: P1, P3, T1, T2, T5 (5 lane). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate.

## §8. Verification + thiếu sót
Verification kit KHỚP 6/6 trên dữ kiện 300 (§0). Thiếu sót trung thực: (1) **Postfix 6/8, start_time=0 tái phát run1 (flat) + run8 (nested)** — chuỗi sạch đề xuất 2 → 0. (2) **Đồng hồ 5/44, trigger kích hoạt tiếp đợt mười một** — khá hơn 0/44 của 300 nhưng vẫn ≤5/44, chuẩn (ii) vẫn xa. (3) **Vid head 2/4** — chuỗi 4/4 GIỮ 0; load1 đầu pass rất cao. (4) Tone ĐẠT chuỗi 5→6 đề xuất nhưng biên vẫn hẹp 0,004657 dB. (5) Kfvol thước P2 max 0,0303 ≤0,0315 — chuỗi đề xuất 0 → 1 chờ thước chặt P4. (6) Reboot 18:28:09Z làm mất log stdout render/pan a–q1 trong /tmp và giết pan q2 lần đầu; kết quả JSON + q2 chạy lại trọn là bằng chứng nộp. (7) Probe rAF idle 49,1 fps tụt bất thường so với loaded 58,0.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 302 (parent quyết FINAL ở §14.2-301)
1. Tone chuỗi **5 → 6** (max 0,050343, 0/56, bundle Dv4FYc5Y không flip; biên hẹp 0,004657).
2. VID 0,072011 (0/28). Vid head 2/4, chuỗi **GIỮ 0**; lag-ct đúng chiều ở cực trị.
3. Volkey 8/8 max 0,160. Kfvol thước P2 4/4 max 0,0303 ≤0,0315, chuỗi ≤0,0315 **đề xuất 0 → 1** (thước chặt P4 phán). W1-head không spike đợt 38.
4. Đồng hồ **5/44, trigger (f)-266 kích hoạt tiếp đợt mười một**, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,039; probe 49,1/58,0 + app 59,6/58,0 fps (longtask 0/1).
5. Postfix **6/8 SẠCH, start_time=0 tái phát run1+run8, chuỗi sạch đề xuất 2 → 0** — tiếp tục theo dõi tái phát start_time=0.
6. **W1/DECODE: 0 ứng viên — gate mọi marker + chờ sạch bền dài trước postfix giữ nguyên.** DECODE/reboot số do T10/parent.

---
**Phụ lục — dữ kiện P2 đợt 301:** `round301-p2/{pan301{a,b,c,d,q1..q7}-results.json, analyze301-results.txt, max301-results.txt, clock301-results.txt, head301-analysis.{py,txt}, warmup301-results.txt, volkey301-preview-run{1..8}.json, volkey301-analyze-run{1..8}.txt, kfvol301-xcheck-results-run{1..4}.json, kfvol301-analyze-run{1..4}.txt, render301{-vk,-kfvol-xcheck}-results.json, probe301-{rvk,kfvol}.json, raf301-probe-results.json, profile301-results.json, tsc301.out, verify301-out.txt, ref300/}` (log stdout render/pan a–q1 mất theo reboot 18:28:09Z — xem §7) + `round301-p2-postfix/{measure301pf-ab-results-run{1..8}.json, measure301pf-ab-results.json, render301pf-mix-run{1..8}.log, render301pf-duck-results.json + -run.log, render301pf-1clip-results.json + -run.log, preview301pf-results.json + -run.log}`.
