# PHASE9_ROUND275_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / sampler v2 / DECODE. Đợt 275.**
Đợt mở 08:35:51Z = 15:35:51 +07 11/12/2026; FREEZE ~10:35:51Z; hạn cứng 11:35:51Z.
Boot lúc mở **#261** (btime 1796972808 = 07:06:48Z, boot_id `eab773e5-46cd-43d5-8a33-d06d45dcf8a5`, reboot #80). **Reboot #81 lúc 09:07:30Z GIỮA D1a → boot #262** (btime 1796980050, boot_id `8dabb4a4-c1ea-4f1c-9c21-fe72376ac974`; #261 sống 7.242 s) — xem §14, F-275-P3-1.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round275-p3/`.
Neo: aggregate đợt 274 `docs/PHASE9_ROUND274_LIMITS.md` (78.178 B, md5 `f7f587fd`, §14.2 parent, ĐỢT SẠCH #52; (q) parent-274 = 81) — đã đọc trực tiếp trên đĩa, gồm (k)(n)(o)(q).
Tất cả giờ trong file này là UTC, trừ khi ghi rõ +07. Số đo thật, có nguồn; F tự báo dạng `F-275-P3-n`.
**Mọi lệnh ghi file đợt này đều qua gate-check với `|| exit 1` THẬT SỰ** (bài học F-274-P3-1/(o)-274): gate báo BLOCKED thì lệnh ghi không chạy — đã xảy ra thật 09:41Z (W1-ACTIVE lên, phân tích không khởi động) và r2p bị bỏ qua khi gate đỏ 120 s rồi chạy lại tay sau khi CLEAR.

## §0. Nền

- **Kit:** copy script `round274-p3` → `round275-p3` (27 file script, không copy dữ liệu 274), đổi tên + sed nội dung 274→275. Đối chiếu diff với kit 274: mọi hunk chỉ là 274→275, trừ 3 sửa bẫy đã biết: `flush-pool275.py` tuple thêm lại `274` (…, 273, 274, 275), `r2p275.py` thêm lại dòng glob `round274-p3`, `final275.py` cập nhật base N11b n=96 qua đợt 274 (+3: a 2,727, c 2,102, d 1,983 — kiểm bằng python: n=96, median 2,3875→2,388, mean 2,962, ĐẠT 87/96, khớp §10.3-274). Hằng domain còn nguyên: `271 ms` (×3) + ruler `271` trong `analyze275.py`, ghi chú `SUA DOT 271` trong `clamp-scan275.py`, `FIX 271` trong audio-probe/test, hằng 270.5333/270.6. **Pool pre-check trước khi có dữ liệu mới: flush-pool 305 file / cold 287 / rebuild 1.815 / re-decode 282 — khớp đúng pool cuối 274 từng số.**
- **Repo file tạo trước S1** (gate CLEAR mỗi lần): `benchmarks/reverse275/audio-probe-275.mjs` và `apps/web/src/lib/reverseAudio275P3.test.ts` (chỉ đổi ref đợt; diff với bản 274 không có hunk nào ngoài 274→275). `node --check` OK. `ab-nofix275.ts` cập nhật test/wiring 275, giữ 270.6/270.5333.
- **Build:** `npm run build` exit=0, 08:41:16–08:43:37Z (2m21s, vite 23,84 s); bundle **MỚI `index-C8GarxbG.js`**, md5 `748c70b480895a605de6b97a09fb2c82`, 1.861.705 B (khác bundle DA3R7cKv của 272–274 — src đã đổi trước lúc P3 build; cả 6 JSON probe đều ghi bundle C8GarxbG trước/sau, không đổi giữa chừng).
- **Suite:** **148/148 PASS, 0 bad** (18 file; `reverseAudio275P3` 9/9). **AB-NOFIX: PASS** — wiring pre-fix tái hiện đúng signature hit-241 (outsideBy=67; lần lặp 1: pf+1, hbr+1, po+1, pc+1, hlr+0).
- **Smoke att1 exit=0 trên #261 (không att2):** marker 08:46:12Z, JSON done 08:48:06Z, script exit 08:49:05Z. JSON smoke: 2.480 record (recCount 2.479, len=recCount+1), first decode 2.303 ms (flush 1.904, demux 232, assemble 108), loadPreClick 3,79/3,29/2,08, `boot.num=261` đúng.
  **S1 = [08:46:12Z, 08:48:06Z] = [1796978772, 1796978886] — THEO MARKER (quyết parent (n)-273).**
- **Driver (D1a) — HAI ĐOẠN do reboot #81:** đoạn 1 chạy 08:49:09Z trên #261: long OK 08:54:06, a OK 08:59:40, b OK 09:04:32, pass c bị reboot #81 (09:07:30Z) cắt khi đang chờ tải (poll load trong log c tới 09:07:47Z của đồng hồ cũ). Marker stale còn nguyên (trap không chạy). Đoạn 2 khởi động lại 09:08:50Z trên #262 bằng `setsid nohup` đường dẫn tuyệt đối, BOOT_NUM=262 (tiền lệ F-272-P3-1: chạy lại toàn bộ driver): long OK 09:14:01, a OK 09:19:55, b OK 09:26:34, c OK 09:32:56, d OK 09:38:36, **GO 09:38:36Z** (cả hai dòng GO cùng giây), **5/5 OK att1 ở đoạn 2**. JSON long/a/b đoạn 1 bị ghi đè bởi đoạn 2 (cùng tên file) — số đo cuối đợt toàn bộ trên #262, smoke trên #261.
  **G1 = [08:48:06Z, 08:49:09Z] = [1796978886, 1796978949] (63 s).**
  **D1a = [08:49:09Z, 09:38:36Z] = [1796978949, 1796981916] (49m27s, gồm reboot #81 + chạy lại driver).**
- **Sampler v2 — MỘT watcher duy nhất, thuộc T9** (theo (p)(11)-274 gộp watcher): T9 launch watcher 08:38:21Z (log ở kit T9, cờ `SAMPLER275-ON` ở kit P3); P3 KHÔNG chạy watcher riêng (không tồn tại `round275-p3/early-rate275.log`). Watcher bắt "normal-a OK" (đoạn 1) 08:59:53Z, early-rate long 5/12 + a 0/6 = **5/18 = 27,8% → sampler ON 08:59:53Z**. Vì cờ đã có trước khi driver đoạn 2 chạy, sampler bao **cả 5 pass đoạn 2** (long/a/b/c/d đều có conc log) — khác mẫu thường (bao b/c/d).
- **Phân tích:** `run-analysis275.sh` khởi động 09:42:41Z sau gate CLEAR (lần thử 09:41Z bị gate chặn thật vì W1-ACTIVE — không ghi gì). jlive/pf/extract/analyze exit=0; drule xong 09:43:28 nhưng W1 mở giữa bước → chờ W1 xóa, chạy lại xong 09:47:58; **r2p BỊ BỎ** (gate đỏ sau 120 s, 09:49:58) rồi chạy lại tay 09:57:04–09:58:53 sau gate CLEAR (rc=0); final/clamp-scan/flush-pool/dive ×5 exit=0, kết thúc 09:54:19Z.
- **DECODE scan:** chạy 09:59:03–10:00:02Z, 274.003 file, stderr rỗng (không lỗi `stat`). **Epoch tính từ chuỗi ISO bằng `datetime` trong script (sửa lỗi 274: epoch cuối D1a 1796969228 = 06:07:08Z thay vì 1796970428 = 06:27:08Z)** và kiểm chéo bằng `date -u -d` — khớp từng epoch: S1 1796978772/1796978886, G1 1796978886/1796978949, D1a 1796978949/1796981916.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 274 | Đợt 275 | Chuỗi |
|---|---|---|---|
| (A) | ĐẠT — 0 RMS=0 sau tiếng đầu ở cả 6 pass | **KHÔNG ĐẠT — pass d có 2 mẫu RMS=0 sau tiếng đầu (idx 433/434, ph 290,433)** | 2 → **0** |
| Sampler v2 | CHẠY (ON 7→8; early-rate 52,6%; 2 watcher) | **CHẠY** (early-rate 5/18 = 27,8%; **1 watcher duy nhất thuộc T9**; bao cả 5 pass đoạn 2) | ON 8 → **9** |
| Drift S2 (clusters/raw/kept) | 52/508/361 — cải thiện lần 3 liên tiếp | 71/510/428 — **xấu đi ở clusters + kept, raw gần như giữ** | cải thiện 3 → **0** |
| N11b | n 96 (median 2,388, mean 2,962, ĐẠT 87/96) | **n 98** (+2: b 2,225, c 3,169; median 2,388, mean 2,956, ĐẠT 89/98) | — |
| J live ph1 | 34/34 (0 trượt) | **33/33, 0 trượt** (long 11 rebuild ph1) | — |
| J15 | 1/1.899 (trượt 270-long #9, biên 0,318 s, lần thứ 38) | **1/1.932** — cùng 1 trượt, biên 0,318 s KHÔNG ĐỔI lần thứ 39 | — |
| Clamp (i) | 0, chuỗi 0-(i) 7→8 | **0** | 0-(i) 8 → **9** |
| Re-decode [270,300] | 206/275 | **210/280** (4/5 nhanh hơn) | — |
| PFR | 0 rec có pfr | **0 rec có pfr** (6/6 file; tổng records 22.688) | — |
| Demux >900 ms (pool) | 89 | **89** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 18/39 / 24/58 | **19/38 / 26/58** | — |
| DECODE | 299 (5 F) | **299 (0 F)** — ĐỀ XUẤT (xem §13; ứng viên P4 biên giây, phương án 300; parent quyết FINAL) | — |
| Repo-1 đổi trong cửa DECODE | 2 file | **0 file** | — |
| Yên #139 (góc P3) | #138 0 lượt hợp lệ | 3/3 attempt INVALID vì tickCost 70,0/70,0/73,0 ms > 60 (LOP B ĐẠT 5/5 cả 3); POSTBOOT #261 PASS+FINAL, #262 PASS (FINAL chưa có); FINAL do T4/T56 phán | 0-lượt-hợp-lệ 8 → 9 nếu T4 xác nhận |

## §2. Yên #139 (góc P3, tới lúc đóng ~10:0xZ — T4 phán FINAL)

- **T4 poller đã thoát:** attempt3 xong 09:51:37Z (`da-dung-ngan-sach=3/3`); "DA HET 3 ATTEMPT/DT, khong co luot hop le - thoat poller" trong `poll-t4.log`. Poll mở cửa: #80 09:38:53Z, #81 09:43:06Z, #82 09:47:17Z — cả 3 attempt chạy trên #262 sau GO.
- **Cả 3 attempt đều KHÔNG hợp lệ:** attempt1 20/20 + LOP B ĐẠT 5/5 NHƯNG tickCost median 70,0 ms > 60; attempt2 20/20 + LOP B ĐẠT 5/5 NHƯNG tickCost 70,0 ms; attempt3 20/20 + LOP B ĐẠT 5/5 NHƯNG tickCost 73,0 ms (cùng F-146-T4-1). **0 lượt hợp lệ.** Khác 274: không attempt nào vi phạm LOP B.
- **Checkpoint** `~/.cache/vcut-t4-checkpoints/round275-t4-log-checkpoint.log` 200.274 B, md5 `7a9a6560c06c1d2fb5ef6f77683ee823`, 3 dòng `CUA YEN MO` — khớp `poll-t4.log` (poll #80/#81/#82).
- **POSTBOOT #261 (`eab773e5`) = PASS + FINAL đã có** (`POSTBOOT_FINAL-eab773e5-T56-275.txt`, 09:52Z — boot đã chết theo #81). **#262 (`8dabb4a4`) = PASS đã có** (`POSTBOOT_PASS-8dabb4a4`, 09:52Z), **FINAL CHƯA CÓ** lúc P3 đóng — T56 phán (boot còn sống).
- **W1:** không có `W1-ACTIVE` ở bất kỳ vị trí nào lúc đóng — poller đã thoát. W1-275 mở 09:38:53Z (17 s sau GO), 3 cửa attempt; phân tích P3 bị W1 chặn/chạy lại đúng quy trình (xem §0/§14) — **0 lần ghi trong W1**.
- **Đề xuất P3:** P3' GIỮ 82; chuỗi 0-lượt-hợp-lệ 8 → 9 nếu T4 xác nhận (đợt 0-valid thứ 7 liên tiếp sau #133–#138).

## §10.1 (A) — KHÔNG ĐẠT, chuỗi 2 → 0

- **Pass d có 2 mẫu RMS=0 sau tiếng đầu: idx 433/434** (t=29.527/29.594 ms, ctxT 18,660/18,733, ph 290,433, loaded=1, frozen=True). 5 pass còn lại (long/a/b/c/smoke): 0 mẫu. Kiểm độc lập bằng Python heredoc đọc trực tiếp JSON (ph1 = `ph2==1`, cắt đuôi RMS=0, ngưỡng tiếng đầu rms>0,1) + `extract275-out.txt` + `analyze275-out.txt` khớp đúng từng idx.
- First-sound idx ph1: long 173, a 162, b 147, c 169, d 158, smoke 148. **Chuỗi (A) gãy: 2 → 0** — ĐẠT ở 273/274, KHÔNG ĐẠT ở 275.
- **Cơ chế (số đo, không suy diễn):** ngay trước idx 433 là một khoảng trống mẫu 2.900 ms (idx 432 t=26.627 → idx 433 t=29.527; ctxT nhảy 15,821 → 18,660 = 2,839 s) — sample interval max của pass d; ph đóng băng ở 290,433 suốt khoảng trống. RMS=0 ở 2 mẫu đầu sau khoảng trống, rồi idx 435 rms=0,2477 kèm `holdLoopRestart` +1 và `playOk` +1 (cơ chế khôi phục nổ), idx 436 ph chạy lại 290,400. `rms<0,1` kéo dài idx 433..459 (427 ms wall theo analyze). `playFalse` Δ=0 và `holdBranchRestart` Δ=0 mọi pass (`pf275-out.txt`); `partialFail`=0. (B) chuỗi ≥3: 0 mọi pass (chỉ 2 mẫu liên tiếp).
- **Vùng ph 290–291 (ph1):** driver 827 mẫu (long 158, a 181, b 160, c 148, d 180); RMS=0: **2** (cả 2 ở d, đúng idx 433/434). Smoke 114 mẫu, 0 RMS=0.
- So với lần gãy (A) đợt 270 (61 mẫu/1,75 s im lặng thật): lần này 2 mẫu sau một khoảng trống tick 2,9 s — ngắn hơn nhiều nhưng vẫn là RMS=0 sau tiếng đầu theo định nghĩa (A), nên chuỗi gãy. Parent phán verdict sản phẩm; P3 chỉ báo số đo.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 8 → 9; MỘT watcher duy nhất (T9)

- Early-rate 5/18 = 27,8% (long 5/12, a 0/6 — trên dữ liệu đoạn 1); `SAMPLER275-ON` tạo 08:59:53Z bởi watcher T9 (poll 15 s sau khi pass a đoạn 1 OK 08:59:40Z). P3 không chạy watcher riêng — gộp watcher theo (p)(11)-274 đã thực hiện đúng: 1 watcher, 1 log, 1 lần tạo cờ.
- **Sampler bao cả 5 pass đoạn 2** (cờ có sẵn từ đoạn 1): conc long n=63, a/b/c/d n=47 mỗi pass; decode 275 có sampler n=58.
- Tương quan flush~chromeCpu: **r=−0,301 (n=58)** — đảo dấu, đứt chuỗi dương 5 đợt liên tiếp (270: +0,263 → 274: +0,500). flush~busy r=+0,252, flush~nodeCpu r=−0,118, flush~steal r=+0,330, flush~disk-await r=+0,316 (n=58). Lưu ý n=58 gồm cả pass long (chromeCpu ~97–110%) lẫn a/b/c/d (~133–139%) — hai cụm khác nhau có thể chi phối dấu r; P3 không kết luận cơ chế từ r này.

## §10.3 N11b — n 96 → 98 (+2 điểm mới)

- b TINH (loadPreClick 0,49; first decode 2,225 ms), c TINH (0,75; 3,169 ms). a KHÔNG (2,96; 2,300 ms), d KHÔNG (1,75; 2,178 ms). Long KHÔNG eligible (5,53; 2,910 ms).
- **n=98, median 2,388 (GIỮ), mean 2,956 (từ 2,962), ĐẠT 89/98** (từ 87/96). `final275.py` base list n=96 khớp §10.3-274 — kiểm bằng chính script cuối, không chép tay.
- First decode so với 274: a 2,300 vs 2,727 (nhanh hơn); b 2,225 vs 1,938 (chậm hơn); c 3,169 vs 2,102 (chậm hơn); d 2,178 vs 1,983 (chậm hơn); long 2,910 vs 3,076 (nhanh hơn).

## §10.4 J live / J15

- **J live ph1: 33/33, 0 trượt** (274: 34/34 — long có 11 rebuild ph1 như 274). Biên hẹp nhất: long 7,022 s (rebuild #1 decode 7,978 vs preload 15), a 7,475 s (#5 7,525 vs 15), b 8,200 s (#1 6,800 vs 15), c 8,192 s (#6 6,808 vs 15), d 6,496 s (#4 8,504 vs 15). Max decode ph1: long 13,113, a 7,525, b 11,216, c 8,058, d 8,504 (ms). Smoke ph1 rebuild n=2 max 6,174 ms (không tính vào 33).
- **J15: 1/1.932 — cùng 1 trượt duy nhất (270-long #9, 24,561 s), KHÔNG có trượt mới trong 275. Biên 0,318 s KHÔNG ĐỔI lần thứ 39.** Pool 315 file / 1.932 rebuild (+5/+33 so với 274).
- D12 5/1.932 GIỮ, D15 3/1.932 GIỮ, D18 1/1.932 GIỮ (tất cả 270-long #9 và các trượt cũ). K8 39/1.932 (từ 35; +4 mới: 275-a #1 6,221, 275-b #1 6,800, 275-d #1 6,136, 275-long #1 7,978 — toàn rebuild #1, điểm yếu đã biết của K8 với hist 1 mẫu). H2 1.001/1.932 (51,8%), H3 536/1.932 (27,7%). Cả 33 rebuild mới "đủ cả 3" D12/H3/H2.
- J15>15 s: 885 (từ 862, +23), true-distinct 13 GIỮ (0 mới). J12>12 s: 1.058 (từ 1.034, +24), true-distinct 95 (từ 89, +6 mới — các rebuild long 12,284–13,113 s của 275).
- **Vọt >2×: 161 cặp** (từ 151); 10 mới trong 275: a #1 2,70× (2,300→6,221), a #5 2,99× (2,518→7,525), b #1 3,06× (2,225→6,800), b #6 3,47× (1,818→6,308), c #1 2,03× (3,169→6,419), c #6 3,30× (2,060→6,808), d #1 2,82× (2,178→6,136), d #4 2,21× (3,844→8,504), long #1 2,74× (2,910→7,978), long #8 3,30× (2,104→6,939). **>3×: 32 (từ 28, +4), >4×: 6 GIỮ, >7,5×: 1 GIỮ (270-long #9, 8,43× — max pool không đổi).**

## §10.5 Drift S2 — XẤU ĐI: clusters/raw/kept = 71/510/428 (274: 52/508/361)

- Clusters 52→71 và kept 361→428 đều xấu đi rõ; raw 508→510 gần như giữ. **Chuỗi cải thiện toàn diện 3 đợt liên tiếp GÃY: 3 → 0.**
- Raw ph1-only (FROZEN+MOVING, từ `analyze275-out.txt`): long 125 (112+13), a 104 (102+2), b 105 (104+1), c 112 (112+0), d 64 (61+3); smoke 85 (79+6).
- Kept (overBar S2 / clusters JSON `nOverBar`): long 83, a 95, b 104, c 106, d 40. Clusters: long 19, a 15, b 15, c 13, d 9.
- So với 274 theo pass — long xấu đi toàn diện (raw 150→125 tốt hơn nhưng kept 34→83, clusters 10→19 xấu hơn); a lẫn (raw 131→104, kept 120→95 tốt hơn, clusters 18→15 tốt hơn — a thực ra tốt hơn toàn diện); b xấu đi toàn diện (raw 44→105, kept 42→104, clusters 7→15); c xấu đi (raw 62→112, kept 55→106, clusters 8→13); d tốt hơn toàn diện (raw 121→64, kept 110→40, clusters 9→9 giữ).
- **Lag filter loại 82 mẫu over-bar** (long 42, a 9, b 1, c 6, d 24) — 274 loại 147.
- Drift med/p90/max (analyze, ph1): long FROZEN n=2213 0,215/0,474/0,640, MOVING n=1201 0,081/0,190/0,952; a FROZEN n=1342 0,242/0,463/0,607, MOVING n=1017 0,090/0,174/0,547; b FROZEN n=1369 0,209/0,463/0,640, MOVING n=1003 0,086/0,162/0,529; c FROZEN n=1304 0,242/0,496/0,655, MOVING n=959 0,090/0,181/0,463; d FROZEN n=1344 0,256/0,463/0,655, MOVING n=1022 0,091/0,174/0,538; smoke FROZEN n=534 0,290/0,530/0,961, MOVING n=451 0,113/0,205/0,847.

## §10.6 Flush

- **Flush ≥6 s: ph1 19/38 (274: 18/39), mọi pha 26/58** (274: 24/58).
- Flush-pool: 310 file (+5); cold n=292 med 2.295 mean 3.086 max 19.538; rebuild n=1.848 med 3.829 mean 4.745 max 23.697; re-decode n=287 med 1.904 mean 2.410 max 11.486; mọi ph1 n=2.140 med 3.424 mean 4.518 max 23.697.
- Pearson flush~load1mean +0,220, flush~cpumean +0,297 (n=3.128). flush/decode med 0,86 mean 0,85 (n=3.128).
- **Demux >900 ms: 0 sự kiện mới → pool GIỮ 89.**

## §10.7 Clamp

- **(i)=0, chuỗi 0-(i) 8 → 9.** Tổng 40 bước (events) (a 4, b 9, c 7, d 7, long 5, smoke 8). ph1 events: a 2, b 5, c 3, d 2, long 2 = 14 bước, tất cả MEP-TREN-300.x(iii). 0 sự kiện KHAC. Replay ph≤270,6 = 0 mọi nơi. CountersEnd playClamped: long 7, a 4, b 10, c 9, d 10, smoke 11 (toàn file).

## §10.8 Re-decode / PFR / Demux

- **Re-decode [270,300]: 4/5 nhanh hơn → tích lũy 206/275 → 210/280.** long +46 ms (2,910→2,956), a −301 ms (2,300→1,999), b −359 ms (2,225→1,866), c −949 ms (3,169→2,220), d −690 ms (2,178→1,488). Smoke: lan 2 nhanh hơn 279 ms (2,303→2,024).
- **PFR: 0 rec có pfr ở cả 6 file** (`pfr=null` xuyên suốt — 6/6 dòng `PFR: 0 rec` trong `analyze275-out.txt`); tổng records kiểm tra 22.688.
- Demux: xem §10.6 — pool GIỮ 89.

## §10.9 Records / playOk / schedule-ahead / THO

- **Records:** driver long 4.738 (recCount 4.738, len=recCount), a 3.853/3.852 (+1), b 3.910/3.909 (+1), c 3.800/3.799 (+1), d 3.907/3.906 (+1); smoke 2.480/2.479 (+1). Tổng driver 20.208 + smoke 2.480 = **22.688** (274: 22.558). ph1: long 3.587, a 2.521, b 2.519, c 2.432, d 2.526, smoke 1.133.
- **playOk:** ph1 Δ driver 1.028 (long 303, a 178, b 184, c 181, d 182), smoke 83; ph2 Δ driver 457 (long 91, a 90, b 94, c 89, d 93), smoke 89. Whole-file countersEnd: long 394, a 268, b 278, c 270, d 275, smoke 172.
- **Schedule-ahead countersEnd:** loopAheadScheduled long 491/a 336/b 335/c 336/d 346 (driver 1.844), smoke 214; loopAheadAdopted long 98/a 68/b 57/c 66/d 72 (driver 361), smoke 42. (274: driver 1.850/343, smoke 224/34.)
- **Sample intervals ph1 (t, ms):** long med 22,1 max 1.090,6 n>100ms 523; a 24,6/565,6/137; b 21,8/715,1/149; c 22,9/466,9/182; d 22,8/2.900,2/162; smoke 20,8/515,2/77.
- **Tick drought:** 0 khoang ctxT ≥300 ms và 0 ≥100 ms ở mọi pass (phương pháp frozen-ctxT-run). Số khoang tick=0 (analyze): long 792, a 544, b 596, c 564, d 615, smoke 291; top wall 64–74 ms. Lưu ý: khoảng trống mẫu 2,9 s ở pass d (§10.1) không xuất hiện trong tick-drought vì ctxT nhảy cùng lúc — hai phép đo khác nhau.
- **THO (analyze, ph1 — drift med/p90/max, số over-bar):** long FROZEN 0,215/0,474/0,640 (112), MOVING 0,081/0,190/0,952 (13); a FROZEN 0,242/0,463/0,607 (102), MOVING 0,090/0,174/0,547 (2); b FROZEN 0,209/0,463/0,640 (104), MOVING 0,086/0,162/0,529 (1); c FROZEN 0,242/0,496/0,655 (112), MOVING 0,090/0,181/0,463 (0); d FROZEN 0,256/0,463/0,655 (61), MOVING 0,091/0,174/0,538 (3); smoke FROZEN 0,290/0,530/0,961 (79), MOVING 0,113/0,205/0,847 (6).
- **Median RMS sounding ~0,316 mọi pass:** long 0,3161, a 0,3164, b 0,3161, c 0,3161, d 0,3163, smoke 0,3164.
- **Mute records/events (p_zcr>0,05):** long 1.041/115, a 774/64, b 681/60, c 642/64, d 839/62, smoke 353/24.

## §11. Đối chiếu / nợ cũ

- **(q)-274 giao P3-275 "N11b/(A)/drift/DECODE; (A) chuỗi 1→2 — theo dõi": ĐÃ LÀM.** (A) KHÔNG ĐẠT ở 275 (2 mẫu RMS=0 ở pass d) — chuỗi 2 → 0, xem §10.1.
- **(q)-274 giao "sửa epoch cuối D1a trong decode-scan (lỗi 1796969228)": ĐÃ SỬA GỐC.** `decode-scan275.py` tính epoch từ chuỗi ISO bằng `datetime`, in cả epoch lẫn ISO để kiểm, và P3 kiểm chéo bằng `date -u -d` — khớp từng epoch (xem §0/§13). Không còn epoch gõ tay.
- **(q)-274 giao "gate-check phải `|| exit 1` thật sự": ĐÃ THỰC HIỆN.** Mọi lệnh ghi của P3 đợt này đều nằm sau gate-check chặn thật; hai lần gate đỏ đã chặn/bỏ bước thật (phân tích 09:41Z không khởi động; r2p bỏ qua 09:49:58 rồi chạy lại sau CLEAR). **F-274-P3-1 KHÔNG lặp lại: 0 lần ghi trong DECODE/W1.**
- **(p)(11)-274 "gộp về một watcher ở 275": ĐÃ THỰC HIỆN.** Watcher duy nhất thuộc T9; P3 không chạy watcher riêng; T9 LIMITS xác nhận cùng kết luận từ phía T9.
- **DECODE S1 theo marker (quyết parent (n)-273): ĐÃ DÙNG.** S1 = [08:46:12Z, 08:48:06Z] từ lúc marker lên.
- **F-273-P3-2 (nhãn `boot.num` sai): KHÔNG lặp lại.** Smoke ghi `boot.num=261` đúng; 5 JSON driver đoạn 2 ghi `boot.num=262` đúng (BOOT_NUM kiểm lại sau reboot trước khi chạy lại — bài học 273).
- **Các lane đã nộp lúc P3 đóng (~10:02Z):** T01, T1, T2, T5, T7, T4 đã có LIMITS + `.done`; P1, T9 đã có LIMITS (chưa thấy `.done`); P2, P4, T56, T8, T10 chưa nộp. P3 không phán thay các lane khác.
- **Repo-1:** 0 file đổi trong cửa DECODE (khác 274: 2 file).

## §12. Smoke (S1, att1)

- S1 att1 exit=0 trên #261; marker 08:46:12Z, JSON done 08:48:06Z, exit 08:49:05Z. Không có att2.
- First decode 2.303 ms (flush 1.904, demux 232, assemble 108), loadPreClick 3,79/3,29/2,08 — nhanh hơn 274 (3.040 ms) và 273 (3.896 ms). Rebuild ph1 n=2 max 6,174 ms; ph2 rebuild n=2 max 7,024 ms. Re-decode lan 2 2.024 ms (nhanh hơn 279 ms).
- (A) smoke: first-sound idx 148, 0 RMS=0 sau tiếng đầu; ph 290–291: 114 mẫu, 0 RMS=0.
- Records 2.480 (recCount 2.479, len=recCount+1); ph1 1.133. playOk ph1 Δ 83, ph2 Δ 89; countersEnd playOk 172, playClamped 11, loopAheadScheduled 214, loopAheadAdopted 42.
- Sample intervals ph1: med 20,8 ms, max 515,2 ms, n>100ms 77.
- `boot.num`=261 đúng; `bootId`/`btime` đúng; bundle C8GarxbG cả trước/sau.

## §13. (A) mechanism + DECODE

### (A) mechanism

(A) KHÔNG ĐẠT vì pass d có 2 mẫu RMS=0 sau tiếng đầu (idx 433/434) — xem §10.1 (kiểm độc lập bằng Python heredoc đọc trực tiếp JSON, khớp extract + analyze). Cơ chế quan sát được: khoảng trống mẫu 2,9 s (ctxT nhảy 2,839 s, ph đóng băng 290,433), 2 mẫu RMS=0 ngay sau khoảng trống, rồi `holdLoopRestart`+`playOk` khôi phục ở idx 435. Chuỗi (A) 2 → 0. Không có `playFalse`/`holdBranchRestart`/`partialFail` nào đi kèm.

### DECODE — đề xuất: 299 → 299 (0 F)

- **Cửa:** S1 [08:46:12Z, 08:48:06Z] = [1796978772, 1796978886] (THEO MARKER — quyết parent (n)-273); G1 [08:48:06Z, 08:49:09Z] = [1796978886, 1796978949] (63 s); D1a [08:49:09Z, 09:38:36Z] = [1796978949, 1796981916] (49m27s, gồm reboot #81 09:07:30Z + driver chạy lại đoạn 2, GO 09:38:36Z). Epoch tính từ ISO bằng `datetime`, kiểm chéo `date -u -d` khớp. Scan chạy 09:59:03–10:00:02Z (~20m sau GO), 274.003 file, stderr rỗng.
- **Tổng: 31 dòng / 25 unique = 21 P3 (0 F) + 4 lane khác; 0 F theo nguyên nhân** (1 ứng viên biên giây P4 — xem dưới).
- **Kiểm độc lập (Python đọc lại `decode-scan275-out.txt`):** S1 5 dòng, G1 5, D1a 21; tổng unique 25; P3 21; lane khác 4 (P4 means + pycache, T7 waiter, T9 early-rate log). Khớp hoàn toàn với đếm của `decode-scan275.py`.
- **Đối chiếu T4 (quét độc lập, 296.725 file, đã nộp LIMITS):** cửa liên tục 08:46:12–09:38:36Z khớp; repo-1 0 file; T4 0 file; ứng viên duy nhất P4 means-275-p4.py; T7 waiter caveat daemon; đề xuất T4: 299 → 299 (0 F) nếu P4 là caveat, 300 nếu tính P4. **P3 khớp đề xuất T4 từng điểm.**
- **Đối chiếu T9 (đã nộp LIMITS):** T9 0 file ghi tay trong cửa; daemon-append + cờ SAMPLER275-ON là thiết bị đo; relaunch append-only 09:08:42Z khi marker stale PRESENT, 0 file mới. Scan P3 chỉ thấy `early-rate275.log` của T9 (mtime trong D1a, append daemon) — khớp.
- **Đối chiếu P4:** P4 chưa nộp LIMITS lúc P3 đóng — chờ P4 giải trình means-275-p4.py (xem dưới).

#### S1 — 0 F (1 ứng viên biên giây)

| # | File | Owner | Thời gian (UTC) |
|---|---|---|---|
| 1 | `hidden_files/round275-p4/scratch/means-275-p4.py` | P4 | birth 08:45:43,985 (TRƯỚC marker), mtime 08:46:12,296 |
| 2 | `hidden_files/round275-p4/scratch/__pycache__/means-275-p4.cpython-312.pyc` | P4 | birth+mtime 08:46:12,356/.358 |

Ghi chú P4: cả hai timestamp đều nằm trong giây marker lên (08:46:12) nhưng **trước** birth của smoke log P3 (08:46:12,411) — mà marker được đặt sau dòng log đầu tiên đó, nên theo thứ tự dưới-giây, lần ghi/chạy script P4 hoàn tất trước khi marker tồn tại. P3 đề xuất **caveat 0 F** (lệnh đang bay/hoàn tất trước khi cửa mở — mẫu đính chính thủ tục T2-273; khác F-274-P4-1, khi means-274-p4.py birth+mtime 08:54:03 nằm hẳn trong S1). P4 chưa tự báo lúc P3 đóng (chưa nộp LIMITS); parent quyết FINAL — nếu tính là F thì DECODE = 300.
Caveat S1: T7 `waiter275.log` (birth 08:46:20, mtime 09:07:41 — chết theo reboot #81) = caveat daemon 0 F theo tiền lệ parent (n)-274 (waiter birth trong S1 vẫn caveat; T7 LIMITS ghi waiter khởi động ~08:37Z sau gate CLEAR, log sinh khi poll marker).

#### G1 — 0 F

5 file, toàn P3 (smoke JSON ở biên, smoke log mtime ở biên, driver-275.log + driver-275-nohup.out + probe long log ở biên D1a).

#### D1a — 0 F

21 file: 19 P3 (driver log/nohup/nohup2, probe logs + JSONs long/a/b/c/d, SAMPLER275-ON, conc275-long/a/b/c/d.log) + T9 `early-rate275.log` (birth 08:38:21 trước cửa, mtime 08:59:53 append daemon — caveat 0 F) + T7 `waiter275.log` (append daemon — caveat 0 F). Không file lane nào khác, kể cả trong khoảng reboot #81 + driver chạy lại (09:07:30–09:08:50Z) và relaunch append-only của T9 (09:08:42Z, 0 file mới — scan không liệt kê file T9 nào khác).

#### Caveat daemon — 0 F

| File | Lý do |
|---|---|
| T7 `waiter275.log` | Birth trong S1, append daemon poll marker, mtime dừng ở reboot #81 — tiền lệ (n)-274. |
| T9 `early-rate275.log` + relaunch 09:08:42Z | Log có từ trước cửa, chỉ append; relaunch append-only khi marker stale, 0 file mới — tiền lệ daemon-append (n)-269/(n)-270/(n)-272/(n)-273/(n)-274. |
| `SAMPLER275-ON` | Thiết bị đo (watcher T9 tạo 08:59:53Z sau kiểm W1) — như SAMPLER274-ON caveat 0 F ở (n)-274. |

#### P3 files trong cửa — 21 unique, 0 F (theo tiền lệ)

Smoke log + smoke JSON, long/a/b/c/d probe logs + JSONs, `driver-275.log`, `driver-275-nohup.out`, `driver-275-nohup2.out`, `SAMPLER275-ON`, conc275-long/a/b/c/d.log. (Một số file P3 xuất hiện ở cả 2 cửa kề nhau do birth/mtime rơi vào 2 cửa — vẫn tính 1 unique. JSON long/a/b mang birth đoạn 1 + mtime đoạn 2 do ghi đè khi chạy lại.)

#### Alternatives cho parent

- Tính P4 means-275-p4.py (+pycache) là 1 F (bỏ qua thứ tự dưới-giây) → 300.
- Tính T7 waiter birth-trong-S1 là 1 F (trái tiền lệ (n)-274) → 300 (hoặc 301 nếu tính cả P4).

#### Repo-1 đổi trong cửa — 0 file

S1/G1/D1a repo-1: 0 file. dist/: 0 file. (Khác 274: 2 file T5 LIMITS + .done trong D1a.)

#### Lưu ý scan

Không lỗi `stat` file bị xóa giữa lúc quét (khác 271/273/274). D1a dài 49m27s (dài hơn 274: 30m55s — gồm reboot #81 + chạy lại toàn bộ driver đoạn 2) nên cửa rộng hơn, nhưng tập file lane khác vẫn chỉ 4 file — các lane chờ gate đúng kỷ luật đợt này.

## §14. Kit / batch / incidents

- **Kit:** `round275-p3` (copy script `round274-p3`→`round275-p3`, sửa 274→275; sửa sed làm hỏng hằng domain — không có: `271 ms`/ruler `271`/`FIX 271` còn nguyên; flush-pool tuple thêm lại 274; r2p glob round274; final275.py N11b base n=96 qua đợt 274; `decode-scan275.py` epoch tính từ ISO — sửa gốc lỗi epoch 274).
- **F-275-P3-1 (mới, tự báo) — reboot #81 giữa pass c, driver đoạn 1 chết.** Reboot 09:07:30Z (#261→#262, btime 1796980050, boot_id `8dabb4a4-c1ea-4f1c-9c21-fe72376ac974`; #261 sống 7.242 s). Driver đoạn 1 (pid 150422, chạy từ 08:49:09) + probe c đang chờ tải đều chết theo reboot — không phải lỗi session/exec. Marker DECODE-MEASURING stale còn nguyên (trap không chạy). JSON long/a/b đoạn 1 còn nguyên vẹn lúc đó. Khởi động lại driver 09:08:50Z trên #262 bằng `setsid nohup` đường dẫn tuyệt đối, BOOT_NUM=262 kiểm lại sau reboot; driver cảnh báo marker stale, đặt lại marker, chạy lại đủ long/a/b/c/d att1, GO 09:38:36Z (tiền lệ F-272-P3-1). Watcher T9 đã xong trước reboot (cờ SAMPLER275-ON đã tạo 08:59:53Z) nên sampler bao cả 5 pass đoạn 2. Hậu quả: D1a kéo dài 49m27s; số đo cuối đợt đầy đủ trên #262 (33 rebuild ph1, 5/5 OK att1 đoạn 2); early-rate tính trên dữ liệu đoạn 1 (long/a) — ghi rõ để parent xét, quyết định sampler không đổi vì đoạn 2 vẫn chạy sampler.
- **F-274-P3-1 (sửa script trong W1 khi gate báo BLOCKED): KHÔNG lặp lại.** Mọi lệnh ghi đợt này qua `|| exit 1` thật sự; gate đỏ đã chặn thật 2 lần (phân tích 09:41Z, r2p 09:49:58Z) và không lần ghi nào rơi trong DECODE/W1. Chuỗi 0-vi-phạm W1 do T4/parent phán (274: GIỮ 0 vì F-274-P3-1).
- **F-273-P3-1 (reboot giữa smoke): không lặp lại ở smoke** — reboot #81 rơi vào D1a (xem F-275-P3-1). **F-273-P3-2 (boot.num sai): KHÔNG lặp lại** (261 smoke / 262 driver đều đúng).
- **Batch stage:** 3 file (xem §15).

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round275-p3.txt` (NUL-delimited, chỉ file text): 3 entry —
  `docs/PHASE9_ROUND275_P3_LIMITS.md`,
  `benchmarks/reverse275/audio-probe-275.mjs`,
  `apps/web/src/lib/reverseAudio275P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND275_P3_LIMITS.md.done` (0 byte, tạo SAU lần sửa LIMITS cuối — kiểm tên 2 lần, bài học 270).
- **KHÔNG push.** Push chờ user nói "push đi" từ main chat.
*Kiểm cờ khi nộp (2026-12-11T10:03:06Z, trước FREEZE): nội dung trên dòng footer này 29975 B / md5 7e504ff55263652861780ad90b3739fe; md5 toàn file sau khi thêm footer được báo trong báo cáo lane cho parent (footer không tự chứa md5 của chính nó).*
