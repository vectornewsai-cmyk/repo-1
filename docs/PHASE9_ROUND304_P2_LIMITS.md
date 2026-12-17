# PHASE9_ROUND304_P2_LIMITS — P2-304 (tone / VID / vid head / volkey / kfvol thước P2 / đồng hồ / probe / postfix — bundle Dv4FYc5Y không flip, tone ĐẠT chuỗi 8→9 đề xuất biên hẹp 0,002763, đồng hồ 1/44 trigger vẫn kích hoạt đợt mười bốn, vid head 2/4, kfvol max 0,0314 ≤0,0315 sát ngưỡng, postfix 7/8 start_time=0 TÁI PHÁT run8 CẢ HAI PHÍA flat+nested, 0 ứng viên DECODE/W1 tự khai — kiểm birth/mtime đối chiếu cửa trước khi nộp)

Đợt 304 mở 02:35:51Z 15/12/2026 (09:35:51 +07); FREEZE 04:35Z; hạn cứng 05:35Z. Đo 03:13:44–03:48:38Z (trước FREEZE), sau DECODE marker gỡ (poll P2 thấy sạch 03:13:26Z); postfix mix 8 run 03:45:11–03:47:56Z, duck/1clip/preview tới 03:48:38Z. W1-ACTIVE xuất hiện sau đo (gate ĐỎ lúc ~03:49Z khi định chạy tsc — P2 hoãn, không ghi gì trong cửa W1; poll thấy W1 gỡ 03:52:39Z; LIMITS soạn ở /tmp, copy sau gate CLEAR).
Nộp: .done tạo SAU lần sửa LIMITS cuối; mọi lần ghi/chạy nặng gate-check `|| exit 1` MỌI đường marker DECODE/W1 + biến thể MEASURING (26 đường) trong CÙNG lệnh, trước redirect; log stdout ra /tmp/round304-p2(-postfix) rồi mới copy vào kit sau gate CLEAR. KHÔNG PUSH. Bài học P2_LIMITS-301: LIMITS soạn ở /tmp, chỉ copy vào hidden/docs sau gate CLEAR và kiểm birth/mtime trên đĩa đối chiếu cửa W1 trước khi tự khai 0 ứng viên.

## §0. Nền — provenance (P2 kiểm trực tiếp trên đĩa)

- **Neo đợt 303 (§14.2 (i)+(q)):** tone ĐẠT max 0,047127 dB 0/56 bundle Dv4FYc5Y, chuỗi 8; VID 0/28 max 0,074327; vid head 2/4 (a/b sạch), chuỗi GIỮ 0; volkey 8/8 max 0,158; kfvol lệch thước: P2 max 0,0286 đạt, P4 run2 0,0320 vượt 0,0315 — chuỗi ≤0,0315 GIỮ 0 theo thước chặt; đồng hồ 1/44, trigger (f)-266 kích hoạt tiếp đợt mười ba; postfix 7/8, start_time=0 tái phát run7 nested, chuỗi sạch GIỮ 0; W1 0 cửa, chuỗi 0-vi-phạm GIỮ 1. Việc P2-304 theo (q): tone bundle Dv4FYc5Y chuỗi 8 + đồng hồ 1/44 trigger kích hoạt + vid head 2/4 + kfvol lệch thước theo dõi (ngưỡng 0,0315) + postfix 7/8 start_time=0 run7 theo dõi + gate mọi đường marker, **không ghi LIMITS khi W1 sắp mở/đang mở**.
- **Boot: ĐỔI so với neo 303 — uptime -s 00:12:28Z 15/12, boot_id `9657dc45-e658-4513-a30d-6e7c653c7850`** (kiểm trực tiếp 02:36Z và trong poll; boot 303 là b1fccf62 btime 23:28:55Z 14/12). Số thứ tự reboot do T01/T2/parent phán.
- **Bundle: KHÔNG FLIP — `index-Dv4FYc5Y.js`** (md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B) suốt đợt: kiểm 02:37Z, poll DECODE/W1/bundle stdout 02:38–03:13Z (bundle không đổi), pan/clock JSON `bundle=index-Dv4FYc5Y.js` cả 11 pass, profile bundle Dv4FYc5Y. `audioEngine.ts` md5 `4cc961dd…` KHÔNG ĐỔI; `server/render/src/render.js` md5 `fac778ec…` KHÔNG ĐỔI (kiểm 02:38Z và 03:52Z).
- **DECODE-304 (P3 thẩm quyền):** marker DECODE-MEASURING xuất hiện giữa 02:40:51–02:41:21Z (poll P2 chu kỳ 30 s thấy 02:41:21Z, 4 đường), **gỡ trước 03:13:26Z** (poll P2 thấy sạch 03:13:26Z; gate CLEAR kiểm trực tiếp 03:13:41Z). P2 setup/verify 02:37:19–02:37:55Z TRƯỚC marker; trong cửa DECODE chỉ poll stdout, không ghi file, không chạy nặng. **Tự khai process redirect stdout: không process redirect-file nào của P2 còn sống khi marker DECODE lên** (verify304-out.txt ghi xong 02:37:55Z, trước marker ~3 phút; poller chỉ ghi stdout).
- **W1-304: marker W1-ACTIVE KHÔNG thấy trong poll stdout P2 (chu kỳ 30 s, 02:38–03:13Z) và gate-check CLEAR trước mọi lần ghi/chạy nặng suốt đo 03:13:44–03:48:42Z; W1-ACTIVE xuất hiện SAU khi đo xong (gate ĐỎ 5 đường lúc ~03:49Z khi định chạy tsc — lệnh `gate || exit 1` chặn thật, tsc KHÔNG chạy, không ghi gì). P2 0 ứng viên tự khai, chờ kiểm birth/mtime LIMITS trên đĩa đối chiếu cửa W1 thật (T4 thẩm quyền) trước khi FINAL.** Watcher mọi run nặng: 0 watch-log. Số cửa/vi phạm do T4/T10/parent phán.
- **Kit:** `hidden_files/round304-p2/` + `round304-p2-postfix/`, clone từ kit 303, dữ kiện 303 → `ref303/` (53 file) + `ref303pf/` (23 file), rename digit-safe 303→304 (hằng số click/sleep 302 giữ nguyên); `head304-analysis.py` sửa tay nhãn 303 (2/4) + ref303; GATE_MARKERS mọi script đo + gate304.sh + watch-flag304 đủ 26 đường marker.
- **Verification kit: KHỚP 6/6** trên dữ kiện 303 thật (02:37:41Z, gate CLEAR, trước DECODE; dữ kiện 303 stage dưới tên 304 + khóa render r303→r304 + copy rvk303.wav→rvk304.wav chỉ để verify rồi dọn): (1) analyze tone 0,047 / vid 0,074, dropout thực [0,0,0,0] (thô [0,0,0,1]); (2) max tone 0,047127 / vid 0,074327 khớp từng số; (3) clock 1/44, diff +0,048; (4) volkey run8 v2 max 0,158; (5) kfvol run2 W1' v2 +0,0214/−0,0286; (6) head mean ct 303 = 0,475/0,348/0,339/0,277. Bằng chứng: `round304-p2/verify304-out.txt`.

## §1. Verdict — ĐO MỚI 304 (parent quyết FINAL ở §14.2-304)

- **Tone: ĐẠT — max 0,052237 dB, 0/56 vượt** (ngưỡng 0,055 dB) trên bundle Dv4FYc5Y (không flip), biên **0,002763 dB — hẹp nhất chuỗi** (303: 0,007873). Max ở pass d, stereo-wav-steps pan −0,5 R +0,052237; pass a/b/c/d max lần lượt 0,045418 / 0,044734 / 0,048671 / 0,052237 dB. Chuỗi đề xuất **8 → 9**. Gồm cửa sổ đầu vẫn 0/64 vượt (max gồm đầu = max ngoài đầu 0,052237).
- **VID: 0/28 ĐẠT (giới hạn 0,12 dB), max 0,060383 dB** (pass d, +0,0 R) — biên 0,059617 dB (rộng hơn 303: 0,045673). VID gồm đầu = 0,173856 dB (pass d cửa sổ đầu; 2/32 vượt gồm đầu: c −0,148730, d −0,173856; a +0,023487 / b −0,013927 trong 0,12 gồm đầu).
- **Vid head: 2/4 SẠCH — chuỗi 4/4 GIỮ 0** (303: 2/4). Head a **+0,023 (sạch)** / b **−0,014 (sạch)** / c −0,149 / d −0,174 dB (ngưỡng sạch 0,05). Mean ct đầu 0,457/0,604/0,294/0,274 s — hai pass mean ct cao (a/b) sạch, hai pass mean ct thấp (c/d) bẩn nặng — lag-ct đúng chiều ở mức cặp; warmup 360/186/208/207, load1 đầu pass 1,44/0,99/0,51/10,73. Dropout thực [0,0,0,0] (thô [1,0,1,2]).
- **Volkey v2: 8/8 ĐẠT (≤0,30 dB), max 0,163 dB** (run8). Lag-fit 36–40 ms, residual 0,019–0,055 dB. `probe304-rvk.json` start_time 0,0.
- **Kfvol / W1' (v2, thước P2): 4/4 ĐẠT ngưỡng 0,049 dB, max 0,0314 dB** (run2 R −0,0314) — **≤ ngưỡng chuỗi 0,0315 ngay trên thước P2 nhưng sát ngưỡng (cách 0,0001), chuỗi đề xuất 0 → 1 chỉ nếu thước chặt P4 cũng đạt** (P4 recon phán; 303 lệch thước P4 vượt). `probe304-kfvol.json` start_time 0,0. Lưu ý trung thực: parity 5 cửa sổ run3 max 0,0908 dB (cửa sổ W1 gồm head — head run3 −0,1651 v2 kéo theo; W1' run3 vẫn +0,0187/−0,0269 đạt).
- **W1-head spike: KHÔNG tái phát đợt thứ 41.** Max 0,1651 dB (run3 v2), xa ngưỡng 0,4 dB.
- **Đồng hồ: KHÔNG ĐẠT chuẩn (ii) — 1/44 case ≥0,90×** (303: 1/44) — rAF trung bình pass 31,0–47,9 fps, warmup 179–360. **Trigger (f)-266 KÍCH HOẠT TIẾP** (1/44 ≤ 5/44) đợt thứ mười bốn liên tiếp. Diff trung bình +0,045 (min −0,036 / max +0,136). Chuẩn (ii) GIỮ NGUYÊN; chuỗi chuẩn (ii) GIỮ 0 (parent quyết). Case đạt duy nhất ở pass a stereo-wav-steps 0,92× (warmup 360, rAF pass 47,9 fps); b–d/q1–q7 đều 0/4.
- **Probe rAF: 56,9 fps idle / 60,0 fps loaded** (569/601 frame, gap max 50,0/33,4 ms, load1 3,69 lúc 03:44Z). **Profile app: 59,9 idle / 48,7 loaded fps, longtask 0/3** (bundle Dv4FYc5Y, load1 3,31 — loaded tụt + 3 longtask 75/56/52 ms dưới tải, khác 303 60,1/60,0 longtask 0/0 ở load1 1,5; ghi trung thực, không đo lại chọn lọc).
- **Postfix: 7/8 SẠCH — chuỗi sạch GIỮ 0. Bất thường start_time=0 TÁI PHÁT BIẾN THỂ MỚI: run8 CẢ flat240 VÀ nested240 start_time=0** (run1–7: 0,978 hai phía) — run8 flat==nested byte-identical nhưng CẢ HAI cùng chữ ký md5 bẩn (wav `5fc2ecd2`, mp4 `af1e35a4` — đúng chữ ký nested bẩn của 303 run7); run1–7 flat==nested byte-identical sạch (wav `9247185e`, mp4 `6318429b`, start_time 0,978); bản s sạch cả 8 run (`63f9fad3`/`999499c0`). Không đo lại chọn lọc. Ducking M1 −25,297/−25,320 (khớp); 1-clip đuôi [5,50,5,75) −31,70/−31,76 (khớp 295–303); preview đa-lá max |Δ| aligned 0,0056 dB (ref nested run8 start_time 0).
- **tsc: exit 0** (03:53Z, từ `apps/web`, sau W1 gỡ 03:52:39Z).
- **P2 tự khai: 0 ứng viên DECODE, 0 ứng viên W1** (chờ kiểm birth/mtime đối chiếu cửa W1 thật — T4/T10/parent phán FINAL).

## §2. Tone / VID / vid head (render 03:13:44Z; pan a–d 03:13:52–03:17:49Z; q1–q7 03:17:49–03:25:23Z; UI PASS 5/5 mọi pass, bundle Dv4FYc5Y)

### §2.1 Tone — max 0,052237 dB, 0/56 ĐẠT, biên hẹp nhất chuỗi
| pass | tone max (dB) | load1 đầu | warmup |
|---|---|---|---|
| a | 0,045418 | 1,44 | 360 |
| b | 0,044734 | 0,99 | 186 |
| c | 0,048671 (mp3 −0,5 R) | 0,51 | 208 |
| d | **0,052237** (wav −0,5 R) | 10,73 | 207 |
Biên toàn đợt 0,002763 dB, hẹp hơn nhiều biên 303 (0,007873) — pass d dưới load1 10,73. Chuỗi đề xuất 8 → 9. Gồm cửa sổ đầu: 0/64 vượt. Input RMS 0,0442 (−27,09 dBFS).

### §2.2 VID — max 0,060383 dB, 0/28 ĐẠT
a 0,026596 (gồm đầu 0,026596) / b 0,052163 (+0,5 L; gồm đầu 0,052163) / c 0,059065 (+0,5 L; gồm đầu 0,148730) / d **0,060383** (+0,0 R; gồm đầu 0,173856) (max ngoài đầu từng pass). Biên 0,059617 dB — rộng lại so với 303 (0,045673).

### §2.3 Vid head — 2/4 SẠCH, chuỗi GIỮ 0
| pass | head (dB) | mean ct đầu (s) | warmup |
|---|---|---|---|
| a | **+0,023** | 0,457 | 360 |
| b | **−0,014** | 0,604 | 186 |
| c | −0,149 | 0,294 | 208 |
| d | −0,174 | 0,274 | 207 |
Hai pass sạch (a/b như 303) nhưng chưa 4/4. Mean ct a/b (0,457/0,604) cao hơn hẳn c/d (0,294/0,274) khớp cặp sạch/bẩn — lag-ct đúng chiều ở mức cặp. Dropout thực **[0,0,0,0]** (thô [1,0,1,2]); loop-wrap 0.

## §3. Volkey v2 8/8 + kfvol 4/4 max 0,0314 ≤0,0315 sát ngưỡng (volkey 03:25:41–03:41:28Z; kfvol 03:41:43–03:44:05Z)
Volkey v2 max từng run: 0,141 / 0,141 / 0,150 / 0,154 / 0,139 / 0,156 / 0,160 / **0,163** dB — **8/8 ĐẠT**. Lag-fit 36–40 ms; residual 0,019–0,055 dB. `probe304-rvk.json` start_time 0,0.
Kfvol W1' v2 (L/R): run1 +0,0165/−0,0292; run2 +0,0180/**−0,0314**; run3 +0,0187/−0,0269; run4 +0,0178/−0,0218 — **4/4 ĐẠT ngưỡng 0,049, max 0,0314 ≤ 0,0315 (cách ngưỡng 0,0001), chuỗi ≤0,0315 đề xuất 0 → 1** (thước chặt P4 phán). W1-head v2: +0,0058/+0,0166; −0,0223/−0,0177; **−0,1651/−0,1650**; +0,0365/+0,0386 — max 0,1651, **không spike đợt 41** (parity 5 cửa sổ run3 0,0908 do head này). Ramp R1 dL/dR: +0,1493/−0,0525; −0,0239/−0,2269; −0,0577/−0,2602; +0,0337/−0,1758.

## §4. Đồng hồ — 1/44, trigger (f)-266 kích hoạt tiếp đợt mười bốn (pan a–d + q1–q7)
| pass | ≥0,90× | warmup | rAF tb (fps) | diff tb |
|---|---|---|---|---|
| a | 1/4 | 360 | 47,9 | +0,071 |
| b | 0/4 | 186 | 40,4 | +0,030 |
| c | 0/4 | 208 | 34,5 | +0,075 |
| d | 0/4 | 207 | 35,9 | +0,111 |
| q1 | 0/4 | 179 | 31,0 | −0,013 |
| q2 | 0/4 | 187 | 32,1 | −0,005 |
| q3 | 0/4 | 197 | 32,9 | +0,039 |
| q4 | 0/4 | 218 | 33,2 | +0,038 |
| q5 | 0/4 | 186 | 33,1 | +0,053 |
| q6 | 0/4 | 179 | 32,9 | +0,067 |
| q7 | 0/4 | 203 | 32,2 | +0,027 |
Tổng **1/44** (303: 1/44); diff toàn đợt **+0,045** (min −0,036 / max +0,136). Chuẩn (ii) GIỮ NGUYÊN. Case đạt duy nhất: a stereo-wav-steps 0,92×.
Probe rAF (03:44Z, load1 3,69): idle **56,9** / loaded **60,0 fps**, gap max 50,0/33,4 ms. Profile app (03:44Z, load1 3,31, Dv4FYc5Y): **59,9 idle / 48,7 loaded, longtask 0/3** (75/56/52 ms) — loaded tụt dưới tải, ghi trung thực.

## §5. Postfix — 7/8 SẠCH, start_time=0 tái phát run8 cả hai phía (mix 8 run 03:45:11–03:47:56Z; duck/1clip/preview 03:47:56–03:48:38Z)
Run1–7 flat==nested byte-identical sạch (md5 như §1, start_time 0,978 hai phía, bản s sạch cả 8 run); **run8 flat240 VÀ nested240 cùng start_time=0** — biến thể mới của bất thường start_time=0 (295/298/301/302/303 chỉ một phía nested/flat lệch), flat==nested vẫn byte-identical nhưng cả hai mang chữ ký md5 bẩn `5fc2ecd2`/`af1e35a4`, **chuỗi sạch GIỮ 0**. render.js không đổi `fac778ec`. Postfix chạy khi DECODE sạch bền ~32 phút từ lúc poll thấy gỡ và chưa thấy marker W1 nào tới lúc đó, gate CLEAR trước từng run, 0 watch-log.
Ducking M1 −25,297/−25,320 dB (khớp tuyệt đối). 1-clip đuôi [5,50,5,75) L −31,70 / R −31,76. Preview đa-lá aligned max |Δ| **0,0056 dB** (ref run8 start_time 0).

## §6. Render đối chiếu + tsc
Render 03:13:44Z: RMS khớp 263–303 — pm1 L −27,11; pm0.5 L −27,82/R −35,48; p0 L −27,11/R −27,13; p0.5 L −35,48/R −27,78; p1 R −27,12; vid-p-05 L −33,84/R −41,56. **tsc exit 0.**

## §7. DECODE / W1 / reboot + các luồng khác (lúc P2 đóng)
DECODE marker thấy 02:41:21Z (poll; xuất hiện 02:40:51–02:41:21Z) → gỡ trước 03:13:26Z (poll P2; gate CLEAR 03:13:41Z); số DECODE F do T10/parent. **P2: 0 file trong cửa DECODE, 0 process redirect còn sống khi marker lên.**
**W1 — 0 ứng viên tự khai:** marker W1-ACTIVE không thấy trong poll stdout P2 02:38–03:13Z (chu kỳ 30 s), gate CLEAR trước mọi ghi/chạy nặng suốt đo tới 03:48:42Z; W1-ACTIVE xuất hiện sau đo (~03:49Z, gate ĐỎ chặn tsc thật bằng `|| exit 1`); LIMITS soạn ở /tmp và chỉ copy vào hidden/docs sau gate CLEAR, kiểm birth/mtime trên đĩa đối chiếu cửa W1 thật trước khi tự khai FINAL (bài học P2_LIMITS-301). Đo bắt đầu 03:13:44Z sau DECODE gỡ + gate CLEAR, postfix 03:45:11Z khi DECODE sạch bền ~32 phút; watcher mọi run nặng 0 watch-log. Số cửa W1 thật do T4 (thẩm quyền)/T10/parent phán.
Boot đổi trước đợt mở: uptime -s 00:12:28Z 15/12, boot_id 9657dc45-e658-4513-a30d-6e7c653c7850. Đã nộp .done lúc P2 đóng: P1, P3, T2, T5 (4 lane). P2 không phán thay luồng khác; recon P4 đối chiếu ở aggregate.

## §8. Verification + thiếu sót
Verification kit KHỚP 6/6 trên dữ kiện 303 (§0). Thiếu sót trung thực: (1) **Postfix 7/8, start_time=0 tái phát run8 cả hai phía** — chuỗi sạch GIỮ 0; biến thể mới flat+nested cùng bẩn. (2) **Đồng hồ 1/44, trigger kích hoạt tiếp đợt mười bốn** — bằng 303, vẫn ≤5/44, chuẩn (ii) vẫn xa; chỉ 1 case ở pass a đạt. (3) **Vid head 2/4** — chuỗi 4/4 GIỮ 0 (c/d bẩn nặng −0,149/−0,174). (4) Tone ĐẠT chuỗi 8→9 đề xuất nhưng biên 0,002763 dB hẹp nhất chuỗi (pass d load1 10,73). (5) Kfvol thước P2 max 0,0314 ≤0,0315 sát ngưỡng — chuỗi đề xuất 0 → 1 chờ thước chặt P4; parity run3 0,0908 do head. (6) Profile loaded 48,7 fps + longtask 3 dưới load1 3,31 — kém 303, không đo lại. (7) W1 mở ngay sau đo, tsc/LIMITS phải chờ gate CLEAR.
Không PUSH, không release/tag, không binary trong batch, không sửa code sản phẩm (chỉ kit), không đổi chuẩn đồng hồ/vid head/tone.

## §9. Đề xuất cho đợt 305 (parent quyết FINAL ở §14.2-304)
1. Tone chuỗi **8 → 9** (max 0,052237, 0/56, bundle Dv4FYc5Y không flip; biên 0,002763 hẹp nhất chuỗi — theo dõi sát).
2. VID 0,060383 (0/28). Vid head 2/4, chuỗi **GIỮ 0**; lag-ct đúng chiều mức cặp.
3. Volkey 8/8 max 0,163. Kfvol thước P2 4/4 max 0,0314 ≤0,0315 sát ngưỡng, chuỗi ≤0,0315 **đề xuất 0 → 1** (thước chặt P4 phán). W1-head không spike đợt 41.
4. Đồng hồ **1/44, trigger (f)-266 kích hoạt tiếp đợt mười bốn**, chuỗi chuẩn (ii) **GIỮ 0**; diff +0,045; probe 56,9/60,0 + app 59,9/48,7 fps (longtask 0/3).
5. Postfix **7/8 SẠCH, start_time=0 tái phát run8 cả hai phía, chuỗi sạch GIỮ 0** — tiếp tục theo dõi tái phát start_time=0 (kể cả biến thể hai phía).
6. **W1/DECODE: 0 ứng viên tự khai — gate mọi marker + kiểm birth/mtime LIMITS đối chiếu cửa W1 + chờ sạch bền dài trước postfix giữ nguyên.** DECODE/reboot số do T10/parent.

---
**Phụ lục — dữ kiện P2 đợt 304:** `round304-p2/{pan304{a,b,c,d,q1..q7}-results.json, analyze304-results.txt, max304-results.txt, clock304-results.txt, head304-analysis.{py,txt}, warmup304-results.txt, volkey304-preview-run{1..8}.json, volkey304-analyze-run{1..8}.txt, kfvol304-xcheck-results-run{1..4}.json, kfvol304-analyze-run{1..4}.txt, render304{-vk,-kfvol-xcheck}-results.json, probe304-{rvk,kfvol}.json, raf304-probe-results.json, profile304-results.json, tsc304.out, verify304-out.txt, ref303/}` + `round304-p2-postfix/{measure304pf-ab-results-run{1..8}.json, measure304pf-ab-results.json, render304pf-mix-run{1..8}.log, render304pf-duck-results.json + -run.log, render304pf-1clip-results.json + -run.log, preview304pf-results.json + -run.log}`.
