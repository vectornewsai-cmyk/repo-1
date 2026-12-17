# PHASE9_ROUND303_P2_LIMITS — P2-303 (tone / VID / vid head / volkey / kfvol thước P2 / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, tone ĐẠT chuỗi 7→8 đề xuất, đồng hồ 1/44 trigger vẫn kích hoạt đợt mười ba, vid head 2/4, kfvol max 0,0286 ≤0,0315, postfix 7/8 SẠCH start_time=0 TÁI PHÁT run7 nested, 0 ứng viên DECODE/W1 tự khai — kiểm birth/mtime đối chiếu cửa trước khi nộp)

Đợt 303 mở 23:35:51Z 14/12/2026 (06:35:51 +07 15/12); FREEZE 01:35Z; hạn cứng 02:35Z. Đo 00:34:46–01:11:26Z 15/12 (trước FREEZE), sau DECODE marker gỡ (poll P2 thấy sạch 00:33:42Z); postfix mix 8 run 01:08:52–01:10:51Z, duck/1clip/preview tới 01:11:26Z.
Nộp: .done tạo SAU lần sửa LIMITS cuối; mọi lần ghi/chạy nặng gate-check `|| exit 1` MỌI đường marker DECODE/W1 + biến thể MEASURING (26 đường) trong CÙNG lệnh, trước redirect; log stdout ra /tmp/round303-p2(-postfix) rồi mới copy vào kit sau gate CLEAR. KHÔNG PUSH. Bài học P2_LIMITS-301: LIMITS soạn ở /tmp, chỉ copy vào hidden/docs sau gate CLEAR và kiểm birth/mtime trên đĩa đối chiếu cửa W1 trước khi tự khai 0 ứng viên.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 302 (§14.2 (i)+(q)):** tone ĐẠT max 0,049290 dB 0/56 bundle Dv4FYc5Y, chuỗi 7; VID 0/28 max 0,062606; vid head 2/4 (a/d sạch), chuỗi GIỮ 0; volkey 8/8 max 0,159; kfvol lệch thước: P2 max 0,0307 đạt, P4 run1 0,0325 vượt 0,0315 — chuỗi ≤0,0315 GIỮ 0 theo thước chặt; đồng hồ 4/44, trigger (f)-266 kích hoạt tiếp đợt mười hai; postfix 7/8, start_time=0 tái phát run3 nested, chuỗi sạch GIỮ 0; W1 0 ứng viên, chuỗi 0-vi-phạm 0 → 1. Việc P2-303 theo (q): tone bundle Dv4FYc5Y chuỗi 7 + đồng hồ 4/44 trigger kích hoạt + vid head 2/4 + kfvol lệch thước theo dõi (ngưỡng 0,0315) + postfix 7/8 start_time=0 run3 theo dõi + volkey + gate mọi đường marker, **không ghi LIMITS khi W1 sắp mở/đang mở**.
- **Boot: ĐỔI so với neo 302 — uptime -s 23:28:55Z 14/12, boot_id `b1fccf62-1889-4fd0-983e-2637c601f4b3`** (kiểm trực tiếp 23:36Z, 00:34Z và 01:13Z, không đổi suốt đợt đo; boot 302 cuối là 22cd3e57 btime 21:35:56Z). Số thứ tự reboot do T01/T2/parent phán.
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B) suốt đợt: kiểm 23:36Z, poll DECODE/W1/bundle stdout 23:38–00:50Z (bundle không đổi, poller timeout 00:50Z vì P1 chưa .done lúc đó), pan/clock JSON `bundle=index-Dv4FYc5Y.js` cả 11 pass, profile bundle Dv4FYc5Y, P1 .done đã có lúc kiểm 01:13Z mà bundle vẫn Dv4FYc5Y cùng md5. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI (kiểm 01:13Z).
- **DECODE-303 (P3 thẩm quyền):** marker DECODE-MEASURING birth 00:02:34Z (stat /tmp/DECODE-MEASURING; poll P2 thấy 00:02:53Z), **gỡ trước 00:33:42Z** (poll P2 thấy sạch 00:33:42Z; gate CLEAR kiểm trực tiếp 00:34:37Z). P2 setup/verify 23:37–23:38Z TRƯỚC marker; trong cửa DECODE chỉ poll stdout, không ghi file, không chạy nặng. **Tự khai process redirect stdout: không process redirect-file nào của P2 còn sống khi marker DECODE lên** (verify303-out.txt ghi xong 23:38:01Z, trước marker ~24 phút; poller chỉ ghi stdout).
- **W1-303: marker W1-ACTIVE KHÔNG thấy trong poll stdout P2 (chu kỳ 45 s, 23:38–00:50Z) và gate-check CLEAR trước mọi lần ghi/chạy nặng tới lúc soạn LIMITS 01:14Z; P2 0 ứng viên tự khai, chờ kiểm birth/mtime LIMITS trên đĩa đối chiếu cửa W1 thật (T4 thẩm quyền) trước khi FINAL.** P2 KHÔNG chạy nặng/ghi file trong cửa W1 nào đã thấy — đo bắt đầu 00:34:46Z sau DECODE gỡ + gate CLEAR; postfix chỉ chạy 01:08:52Z (DECODE sạch bền ~35 phút từ lúc poll thấy gỡ). Watcher mọi run nặng: 0 watch-log. Số cửa/vi phạm do T4/T10/parent phán.
- **Kit:** `hidden_files/round303-p2/` + `round303-p2-postfix/`, clone từ kit 302, dữ kiện 302 → `ref302/` (53 file) + `ref302pf/` (23 file), rename digit-safe 302→303 (hằng số click/sleep 302 giữ nguyên); `head303-analysis.py` sửa tay nhãn 302 (2/4) + ref302; GATE_MARKERS mọi script đo + gate303.sh + watch-flag303 đủ 26 đường marker.
- **Verification kit: KHỚP 6/6** trên dữ kiện 302 thật (23:37:42–23:38:01Z, gate CLEAR, trước DECODE; dữ kiện 302 stage dưới tên 303 + khóa render r302→r303 + copy rvk302.wav→rvk303.wav chỉ để verify rồi dọn): (1) analyze tone 0,049 / vid 0,063, dropout thực [0,0,0,0] (thô [0,0,2,0]); (2) max tone 0,049290 / vid 0,062606 khớp từng số; (3) clock 4/44, diff +0,044 (lần đầu thiếu args a b c d q1..q7 nên ZeroDivision, chạy lại đủ args khớp); (4) volkey run4 v2 max 0,159; (5) kfvol run3 W1' v2 +0,0151/−0,0307; (6) head mean ct 302 = 0,638/0,365/0,310/0,473. Bằng chứng: `round303-p2/verify303-out.txt`.

## §1. Verdict — ĐO MỚI 303 (parent quyết FINAL ở §14.2-303)

- **Tone: ĐẠT — max 0,047127 dB, 0/56 vượt** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip), biên 0,007873 dB (302: 0,005710). Max ở pass a, stereo-wav-steps pan −0,5 R +0,047127; pass a/b/c/d max lần lượt 0,047127 / 0,046333 / 0,045827 / 0,046077 dB. Chuỗi đề xuất **7 → 8**. Gồm cửa sổ đầu vẫn 0/64 vượt (max gồm đầu = max ngoài đầu 0,047127).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,074327 dB** (pass c, +0,5 L) — biên 0,045673 dB (hẹp hơn 302: 0,057394). VID gồm đầu = 0,225013 dB (pass d cửa sổ đầu; 1/32 vượt gồm đầu: d −0,225013; a −0,005404 / b −0,009696 / c −0,051491 trong 0,12 gồm đầu).
- **Vid head: 2/4 SẠCH — chuỗi 4/4 GIỮ 0** (302: 2/4). Head a **−0,005 (sạch)** / b **−0,010 (sạch)** / c −0,051 / d −0,225 dB (ngưỡng sạch 0,05; c vượt sát ngưỡng). Mean ct đầu 0,475/0,348/0,339/0,277 s — thứ tự mean ct giảm dần khớp thứ tự |head| tăng dần cả 4 pass — lag-ct đúng chiều toàn bộ. Warmup 193/212/191/178, load1 đầu pass 1,38/5,93/8,82/12,61. Dropout thực [0,0,0,0] (thô [0,0,0,1]).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,158 dB** (run8). Lag-fit 37–43 ms, residual 0,022–0,100 dB. `probe303-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT ngưỡng 0,049 dB, max 0,0286 dB** (run2 R −0,0286) — **≤ ngưỡng chuỗi 0,0315 ngay trên thước P2, chuỗi đề xuất 0 → 1 nếu thước chặt P4 cũng đạt** (P4 recon phán; 302 lệch thước P4 vượt, 301 lệch thước xuôi, 300 lệch thước ngược). `probe303-kfvol.json` start_time 0,0.
- **W1-head spike: KHÔNG tái phát đợt thứ 40.** Max 0,1653 dB (run4 v2), xa ngưỡng 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 1/44 case ≥0,90×** (302: 4/44) — rAF trung bình pass 30,1–41,3 fps, warmup 167–227. **Trigger (f)-266 KÍCH HOẠT TIẾP** (1/44 ≤ 5/44) đợt thứ mười ba liên tiếp. Diff trung bình +0,048 (min −0,019 / max +0,103). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) GIỮ 0 (parent quyết). Case đạt duy nhất ở pass a vid-mp4-steps-long 0,94× (load1 1,38, rAF case 56,6 fps); b–d/q1–q7 đều 0/4.
- **Probe rAF: 60,1 fps idle / 60,1 fps loaded** (601/601 frame, gap max 16,8/16,8 ms, load1 0,9 lúc 01:06Z). **Profile app: 60,1 idle / 60,0 loaded fps, longtask 0/0** (bundle Dv4FYc5Y, load1 1,5).
- **Postfix: 7/8 SẠCH — chuỗi sạch GIỮ 0. Bất thường start_time=0 TÁI PHÁT: run7 nested240 start_time=0 (flat 0,978)** — run7 flat≠nested (wav nested `5fc2ecd2` vs flat `9247185e`, mp4 nested `af1e35a4` vs flat `6318429b`, cùng chữ ký md5 bẩn của 302 run3); run1–6,8 flat==nested byte-identical (wav `9247185e`, mp4 `6318429b`, start_time 0,978 hai phía); bản s sạch cả 8 run (`63f9fad3`/`999499c0`). Không đo lại chọn lọc. Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 295–302); preview đa-lá max |Δ| aligned 0,0178 dB (ref nested run8 start_time 0,978).
- **tsc: exit 0** (01:14Z, từ `apps/web`).
- **P2 tự khai: 0 ứng viên DECODE, 0 ứng viên W1** (chờ kiểm birth/mtime đối chiếu cửa W1 thật — T4/T10/parent phán FINAL).

## §2. Tone / VID / vid head (render 00:34:46Z; pan a–d 00:34:54–00:38:51Z; q1–q7 00:38:51–00:46:37Z; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y)

### §2.1 Tone — max 0,047127 dB, 0/56 ĐẠT
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | **0,047127** (wav −0,5 R) | 1,38 | 193 |
| b | 0,046333 (wav −0,5 R) | 5,93 | 212 |
| c | 0,045827 (mp3 −0,5 L) | 8,82 | 191 |
| d | 0,046077 (mp3 −0,5 L) | 12,61 | 178 |
Biên toàn đợt 0,007873 dB, rộng hơn biên 302 (0,005710). Chuỗi đề xuất 7 → 8. Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,074327 dB, 0/28 ĐẠT
a 0,049147 (+0,0 L; gồm đầu 0,049147) / b 0,064675 (−0,5 L; gồm đầu 0,064675) / c **0,074327** (+0,5 L; gồm đầu 0,074327) / d 0,041240 (+0,5 R; gồm đầu 0,225013) (max ngoài đầu từng pass). Biên 0,045673 dB — hẹp lại so với 302 (0,057394).

### §2.3 Vid head — 2/4 SẠCH, chuỗi GIỮ 0; lag-ct đúng chiều toàn bộ
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **−0,005** | 0,475 | 193 |
| b | **−0,010** | 0,348 | 212 |
| c | −0,051 | 0,339 | 191 |
| d | −0,225 | 0,277 | 178 |
Hai pass sạch (302: 2/4, a/d sạch; 303: a/b sạch, c sát ngưỡng) nhưng chưa 4/4. Mean ct giảm dần a→d khớp |head| tăng dần a→d — cùng chiều lag-ct cả 4 pass. Dropout thực **[0,0,0,0]** (thô [0,0,0,1]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol 4/4 max 0,0286 ≤0,0315 (volkey 00:47:28–01:04:02Z; kfvol 01:04:11–01:06:57Z)
Volkey v2 max từng run: 0,148 / 0,142 / 0,127 / 0,148 / 0,126 / 0,151 / **0,156** / **0,158** dB — **8/8 ĐẠT**. Lag-fit 37–43 ms; residual 0,022–0,100 dB. `probe303-rvk.json` start_time 0,0.
Kfvol W1' v2 (L/R): run1 +0,0148/−0,0278; run2 +0,0214/**−0,0286**; run3 +0,0166/−0,0277; run4 +0,0173/−0,0277 — **4/4 ĐẠT ngưỡng 0,049, max 0,0286 ≤ 0,0315, chuỗi ≤0,0315 đề xuất 0 → 1** (thước chặt P4 phán). W1-head v2 max 0,1653 (run4) — **không spike đợt 40**. Ramp R1 dL/dR: +0,0975/−0,0991; +0,1981/−0,0042; −0,0902/−0,2918; +0,0293/−0,1755.

## §4. Đồng hồ — 1/44, trigger (f)-266 kích hoạt tiếp đợt mười ba (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 1/4 | 193 | 41,3 | −0,011 |
| b | 0/4 | 212 | 35,1 | +0,033 |
| c | 0/4 | 191 | 32,0 | +0,039 |
| d | 0/4 | 178 | 31,5 | +0,067 |
| q1 | 0/4 | 227 | 35,0 | +0,058 |
| q2 | 0/4 | 186 | 31,9 | +0,085 |
| q3 | 0/4 | 187 | 32,6 | +0,033 |
| q4 | 0/4 | 167 | 30,1 | +0,059 |
| q5 | 0/4 | 174 | 30,5 | +0,054 |
| q6 | 0/4 | 179 | 30,6 | +0,035 |
| q7 | 0/4 | 189 | 31,6 | +0,069 |
Tổng **1/44** (302: 4/44); diff toàn đợt **+0,048** (min −0,019 / max +0,103). Chuẩn (ii) GIỮ NGUYÊN. Case đạt duy nhất: a vid-mp4-steps-long 0,94×.
Probe rAF (01:06Z, load1 0,9): idle **60,1** / loaded **60,1 fps**, gap max 16,8/16,8 ms. Profile app (01:07Z, load1 1,5, Dv4FYc5Y): **60,1 idle / 60,0 loaded, longtask 0/0**.

## §5. Postfix — 7/8 SẠCH, start_time=0 tái phát run7 nested (mix 8 run 01:08:52–01:10:51Z; duck/1clip/preview 01:10:51–01:11:26Z)
Run1–6,8 flat==nested byte-identical (md5 như §1, start_time 0,978 hai phía, bản s sạch cả 8 run); **run7 nested240 start_time=0** — bất thường start_time=0 của 295/298/301/302 TÁI PHÁT, **chuỗi sạch GIỮ 0**. render.js không đổi `fac778ec`. Postfix chạy khi DECODE sạch bền ~35 phút từ lúc poll thấy gỡ và chưa thấy marker W1 nào tới lúc đó, gate CLEAR trước từng run, 0 watch-log.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0178 dB**.

## §6. Render đối chiếu + tsc
Render 00:34:46Z: RMS khớp 263–302 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0.**

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker birth 00:02:34Z → gỡ trước 00:33:42Z (poll P2; gate CLEAR 00:34:37Z); số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 0 ứng viên tự khai:** marker W1-ACTIVE không thấy trong poll stdout P2 23:38–00:50Z (chu kỳ 45 s), gate CLEAR trước mọi ghi/chạy nặng sau đó tới 01:14Z; LIMITS soạn ở /tmp và chỉ copy vào hidden/docs sau gate CLEAR, kiểm birth/mtime trên đĩa đối chiếu cửa W1 thật trước khi tự khai FINAL (bài học P2_LIMITS-301). Đo bắt đầu 00:34:46Z sau DECODE gỡ + gate CLEAR, postfix 01:08:52Z khi DECODE sạch bền ~35 phút; watcher mọi run nặng 0 watch-log. Số cửa W1 thật do T4 (thẩm quyền)/T10/parent phán.
Boot đổi trước đợt mở: uptime -s 23:28:55Z 14/12, boot_id b1fccf62-1889-4fd0-983e-2637c601f4b3, không đổi suốt đợt đo (kiểm 23:36Z/00:34Z/01:13Z). Đã nộp .done lúc P2 đóng: P1, P3, T2, T5 (4 lane). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate.

## §8. Verification + thiếu sót
Verification kit KHỚP 6/6 trên dữ kiện 302 (§0). Thiếu sót trung thực: (1) **Postfix 7/8, start_time=0 tái phát run7 (nested)** — chuỗi sạch GIỮ 0. (2) **Đồng hồ 1/44, trigger kích hoạt tiếp đợt mười ba** — kém hơn 4/44 của 302, vẫn ≤5/44, chuẩn (ii) vẫn xa; chỉ 1 case ở pass a đạt. (3) **Vid head 2/4** — chuỗi 4/4 GIỮ 0 (c sát ngưỡng −0,051, d bẩn nặng −0,225). (4) Tone ĐẠT chuỗi 7→8 đề xuất, biên 0,007873 dB. (5) Kfvol thước P2 max 0,0286 ≤0,0315 — chuỗi đề xuất 0 → 1 chờ thước chặt P4. (6) DECODE mở muộn (marker 00:02:34Z, ~27 phút sau đợt mở) nên đo dồn sau GO; số đo là số thật không đo lại chọn lọc.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 304 (parent quyết FINAL ở §14.2-303)
1. Tone chuỗi **7 → 8** (max 0,047127, 0/56, bundle Dv4FYc5Y không flip; biên 0,007873).
2. VID 0,074327 (0/28). Vid head 2/4, chuỗi **GIỮ 0**; lag-ct đúng chiều toàn bộ.
3. Volkey 8/8 max 0,158. Kfvol thước P2 4/4 max 0,0286 ≤0,0315, chuỗi ≤0,0315 **đề xuất 0 → 1** (thước chặt P4 phán). W1-head không spike đợt 40.
4. Đồng hồ **1/44, trigger (f)-266 kích hoạt tiếp đợt mười ba**, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,048; probe 60,1/60,1 + app 60,1/60,0 fps (longtask 0/0).
5. Postfix **7/8 SẠCH, start_time=0 tái phát run7 nested, chuỗi sạch GIỮ 0** — tiếp tục theo dõi tái phát start_time=0.
6. **W1/DECODE: 0 ứng viên tự khai — gate mọi marker + kiểm birth/mtime LIMITS đối chiếu cửa W1 + chờ sạch bền dài trước postfix giữ nguyên.** DECODE/reboot số do T10/parent.

---
**Phụ lục — dữ kiện P2 đợt 303:** `round303-p2/{pan303{a,b,c,d,q1..q7}-results.json, analyze303-results.txt, max303-results.txt, clock303-results.txt, head303-analysis.{py,txt}, warmup303-results.txt, volkey303-preview-run{1..8}.json, volkey303-analyze-run{1..8}.txt, kfvol303-xcheck-results-run{1..4}.json, kfvol303-analyze-run{1..4}.txt, render303{-vk,-kfvol-xcheck}-results.json, probe303-{rvk,kfvol}.json, raf303-probe-results.json, profile303-results.json, tsc303.out, verify303-out.txt, ref302/}` + `round303-p2-postfix/{measure303pf-ab-results-run{1..8}.json, measure303pf-ab-results.json, render303pf-mix-run{1..8}.log, render303pf-duck-results.json + -run.log, render303pf-1clip-results.json + -run.log, preview303pf-results.json + -run.log}`.
