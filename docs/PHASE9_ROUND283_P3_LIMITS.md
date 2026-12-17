# PHASE9_ROUND283_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / sampler v2 / DECODE. Đợt 283.**
Đợt mở 08:35:51Z 12/12/2026 (15:35:51 +07); FREEZE ~10:35:51Z; hạn cứng 11:35:51Z.
Boot mở đợt khả năng **#277** (uptime -s 08:34:59Z, boot_id `fbb07eeb-e9ab-4a32-a2ce-990f4c2b60b8`, btime 1797064499; khả năng reboot #96, #276→#277). **REBOOT GIỮA CỬA DECODE:** boot mới 09:01:13Z, boot_id `0fdc00b1-e4ce-4088-a870-7e18e816632d`, btime 1797066073 (khả năng **#278**, reboot #97) — cắt driver lúc pass a đang chờ tải; resume a/b/c/d trên boot mới, GO 09:28:07Z (chi tiết §0/§13).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round283-p3/`.
Neo: aggregate đợt 282 `docs/PHASE9_ROUND282_LIMITS.md` §14.2 (k)/(n)/(q); P3-282 LIMITS. DECODE neo **303** (parent quyết F-282-T8-1 TÍNH), (A) chuỗi **0**, drift S2 282 = 52/423/317.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-283-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check `|| exit 1` thật sự; analysis output giữ trong biến, chỉ ghi khi gate sạch sau bước (không output ghi trong W1 — bài học F-275-P3-1).

## §0. Nền

- **Kit:** copy 26 script `round282-p3` → `round283-p3`, sed 282→283; sửa 3 bẫy: `flush-pool283.py` tuple thêm lại 282, `r2p283.py` thêm lại glob `round282-p3`, `final283.py` N11b base n=109 qua đợt 282 (0 điểm mới đợt 282; median 2,430, mean 2,900, ĐẠT 100/109 — khớp §10.3-282). **Pool pre-check: 345 file / cold 327 / rebuild 2.088 / re-decode 322 / demux>900 = 90 — khớp pool cuối 282 từng số.**
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse283/audio-probe-283.mjs`, `apps/web/src/lib/reverseAudio283P3.test.ts` (chỉ đổi ref đợt). `node --check` OK.
- **Build:** `npm run build` exit=0, 08:39:50–08:41:32Z; bundle **GIỮ `index-DXaPSjKo.js`**, md5 `d756f41b60a599b2ae99c1e1791aceb3`, 1.863.178 B — trùng từng byte với bundle 282, nên (A) đợt này là so sánh cùng-bundle với 282. Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio283P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 08:44:02Z, JSON done 08:46:13Z, exit 08:47:13Z. First decode **5.070 ms** (flush 4.322, demux 366) dưới loadPreClick 5,22/5,22/2,77; records 2.205, `boot.num=277` đúng.
  **S1 = [08:44:02Z, 08:46:13Z] = [1797065042, 1797065173] — THEO MARKER.**
- **Driver:** bắt đầu 08:47:14Z trên #277 (`setsid nohup`, BOOT_NUM=277): long OK 08:52:55, **REBOOT 09:01:13Z (#277→#278) cắt driver lúc pass a đang poll chờ tải** (a log poll cuối 09:01:40Z; marker stale còn trên đĩa). Resume 09:02:20Z trên #278 (BOOT_NUM=278, marker đặt lại): a OK 09:11:10, b OK 09:17:27, c OK 09:23:04, d OK 09:28:07, **GO 09:28:07Z**, **5/5 OK att1** (a/b/c/d là resume att1 sau reboot, không phải retry của pass đã ghi; long không supersede/ghi đè).
  **G1 = [08:46:13Z, 08:47:14Z] = [1797065173, 1797065234] (61 s).**
  **D1a = [08:47:14Z, 09:01:40Z] = [1797065234, 1797066100] (14m26s).**
  **G2 = [09:01:40Z, 09:02:20Z] = [1797066100, 1797066140] (40 s, khe reboot/resume; marker stale vẫn trên đĩa suốt G2).**
  **D1b = [09:02:20Z, 09:28:07Z] = [1797066140, 1797067687] (25m47s, GO 09:28:07Z).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 8/11 + a 4/7 = **12/18 = 66,7% → SAMPLER283-ON 09:11:20Z** (log T9 `round283-t9/early-rate283.log`; watcher relaunch 09:02:20Z sau reboot); sampler bao b/c/d (conc n=49/49/49). P3 không chạy watcher riêng.
- **Phân tích:** 09:30:24–09:38:26Z, mọi bước exit=0 attempt 1, **W1 chưa mở trong suốt phân tích**; output chỉ ghi khi gate sạch sau bước.
- **DECODE scan:** 09:38:44–09:41:45Z, 298.613 file; epoch tính từ ISO bằng `datetime`. Stderr có file `round283-p1/headed-parity-main/chrome-userdata/BrowserMetrics/BrowserMetrics-6B1D1634-7D4E.pma` biến mất giữa quét (không thuộc cửa nào).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 282 | Đợt 283 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 14, a 5, b 6, c 7, d 7, smoke 2)** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 71,4%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 66,7%; 1 watcher T9; bao b/c/d) | ON 16 → **17** |
| Drift S2 (clusters/raw/kept) | 52/423/317 | **93/806/669 — xấu hơn cả 3** | cải thiện 1 → **0** |
| N11b | n 109 (median 2,430, mean 2,900, ĐẠT 100/109) | **n 110** (+1: b 3,080; median 2,449, mean 2,901, ĐẠT 101/110) | — |
| J live ph1 | 38/38 | **33/33, 0 trượt** | — |
| J15 | 1/2.172, biên 0,318 s lần 46 | **1/2.205, biên 0,318 s KHÔNG ĐỔI lần 47** | — |
| Clamp (i) | 0, chuỗi 15 → 16 | **(i)=0** (19 bước, 18 MEP-TREN-300.x(iii) + 1 KHAC ph1, replay 17) | 16 → **17** |
| Re-decode [270,300] | 236/315 | **240/320** (4/5 nhanh hơn) | — |
| PFR | 0 | **0** (6/6 file; 20.227 records) | — |
| Demux >900 ms (pool) | 90 | **90 GIỮ** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 31/43 / 41/61 | **24/38 / 33/57** | — |
| DECODE | 302 → **303** (F-282-T8-1 TÍNH) | **đề xuất GIỮ 303 (0 F; caveat T9)** — parent quyết | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở khi phân tích + scan xong 09:41:45Z; tự kiểm mtime §14) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ ba liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass

- **RMS=0 sau tiếng đầu: long 14, a 5, b 6, c 7, d 7, smoke 2** (extract + final + analyze khớp). First-sound idx: long 191, a 156, b 155, c 146, d 103, smoke 235. (B) chuỗi ≥3: 0 mọi pass (mẫu đơn + cặp 2 mẫu: long 435–436/1303–1304/1902–1903, c 392–393, d 1999–2000). `playFalse` ph1 Δ=0 mọi pass; long ph2 `playFalse` Δ=4 (3 hit ghi ở pf283, ph≈300,4/300,4/300,2 — pha 2, ngoài thước (A) ph1); `holdBranchRestart`/`partialFail` Δ=0 mọi pass, cả 2 pha (pf283).
- Mẫu RMS=0 vẫn nằm gần các mốc cửa sổ (ph ≈ 300,3/290,4/280,5/270,5/260,4/250,4/240,4/230,4/220,3/210,3/200,3/189,5) — cùng hình học biên cửa sổ như 281/282. Nền tải vẫn nặng: khoảng mẫu median 15,6–27,8 ms ở long/a/b/c/d, smoke 14,6; max 1.150–3.245 ms; n>100 ms 321–657/pass; flush ≥6 s ph1 24/38 (early-rate 66,7%); loadPreClick long 1,96, a 4,52, b 0,44, c 1,40, d 1,80, smoke 5,22. **Bundle trùng từng byte với 282** (DXaPSjKo, md5 `d756f41b…`) nên không có yếu tố đổi code giữa hai đợt; drift xấu đi mạnh cùng đợt (§10.5) và suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — không tự kết luận hồi quy code hay nền tải.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 16 → 17

Early-rate 12/18 = 66,7% (long 8/11, a 4/7), cờ 09:11:20Z bởi watcher T9 duy nhất (relaunch sau reboot 09:02:20Z); conc b/c/d n=49/49/49, decode có sampler n=57 (script). Tương quan flush~chromeCpu **r=+0,646 (n=32)** (282: −0,035 n=34); flush~busy +0,138, flush~steal −0,156, flush~disk-await −0,349 (n=32).

## §10.3 N11b — n 109 → 110

a KHÔNG (loadPreClick 4,52; 2,802 ms), b **TÍNH** (0,44; 3,080), c KHÔNG (1,40; 1,760), d KHÔNG (1,80; 1,983); long không eligible (1,96; 5,335 — không tính vào n chính). **n=110, median 2,449, mean 2,901, ĐẠT 101/110.**

## §10.4 J live / J15

J live ph1 **33/33, 0 trượt**; biên hẹp nhất b 6,176 s. Max decode ph1: long 14,970, d 13,330, a 12,386, c 12,135, b 10,142 (s). **J15: 1/2.205 — cùng trượt 270-long #9, biên 0,318 s không đổi lần 47.** J15>15 s: 1.091 (từ 1.066), true-distinct 13 GIỮ; J12>12 s: 1.270, phân-biệt-thật 122 (script). Vọt >2×: 228 cặp (8 mới). D12 5/2.205, D15 3/2.205, D18 1/2.205 GIỮ; K8 67/2.205 (+3: a/c/d).

## §10.5 Drift S2 — XẤU HƠN CẢ 3: 93/806/669 (282: 52/423/317)

Raw ph1 (FROZEN+MOVING): long 313 (298+15), a 188 (185+3), b 114 (109+5), c 142 (141+1), d 49 (45+4). Kept (overBar S2): long 222, a 169, b 110, c 137, d 31. Clusters: long 27, a 27, b 13, c 17, d 9. Lag filter loại 137 mẫu over-bar (282: 106). Drift med/p90/max FROZEN: long 0,267/0,515/0,666, a 0,367/0,530/0,674, b 0,301/0,496/0,813, c 0,290/0,530/0,674, d 0,221/0,415/0,640. Clusters +41, raw +383, kept +352 — xấu hơn cả 3, chuỗi cải thiện 1 → 0.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **24/38**, mọi pha **33/57**. Pool: 350 file (+5); cold n=332 med 2.220 mean 2.992; rebuild n=2.121 med 4.522 mean 4.997; re-decode n=327 med 1.836; ph1 n=2.453 med 3.729. Pearson flush~load1 +0,192, flush~cpu +0,234 (n=3.590). Demux >900: **0 mới, pool GIỮ 90**. Clamp **(i)=0** (19 bước: 18 MEP-TREN-300.x(iii) + 1 KHAC ở d ph1 idx 103 ph=299,6; replay ph≤270,6 = 17; chuỗi 0-(i) 16 → 17). Re-decode **4/5 nhanh hơn → 240/320** (long −2.251 ms, a −1.274, b −806, c −25, d +463). PFR 0 ở 6/6 file, tổng 20.227 records (driver 18.022 + smoke 2.205).

## §10.9 Records / intervals

Records: long 4.738, a 3.347, b 3.369, c 3.356, d 3.212, smoke 2.205. ph1: 3.441/2.216/2.199/2.158/2.089/951. Sample interval med/max/n>100ms: long 15,6/2.615,6/657; a 19,3/1.150,5/336; b 20,2/1.319,5/343; c 27,8/3.244,9/321; d 27,5/1.413,5/324; smoke 14,6/1.776,6/172. playOk ph1 Δ driver 983 (long 269, a 180, b 177, c 181, d 176), smoke 74.

## §11. Đối chiếu / nợ cũ

- (q)-282 giao P3-283 "(A) chuỗi 0/drift/DECODE": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần ba, chuỗi GIỮ 0 (§10.1); drift xấu hơn cả 3 thành 93/806/669; DECODE §13; mọi ghi qua gate-check `|| exit 1`.
- Sampler một watcher T9: giữ đúng (kể cả relaunch sau reboot). DECODE S1 theo marker: đã dùng. boot.num=277 (smoke/long), 278 (a/b/c/d) — kiểm lại boot_id/btime sau reboot trước resume (bài học F-273-P3-2).

## §12. Smoke (S1, att1)

Marker 08:44:02Z, JSON 08:46:13Z, exit 08:47:13Z. First decode 5.070 ms (flush 4.322/5.070) dưới loadPreClick 5,22. Records 2.205, ph1 951, first-sound idx 235, (A) smoke 2 RMS=0 sau tiếng đầu. Re-decode: 5.559 ms.

## §13. DECODE — đề xuất: GIỮ 303 (0 F; caveat T9); parent quyết FINAL

- **Cửa:** S1 [08:44:02Z, 08:46:13Z] theo marker, G1 [08:46:13Z, 08:47:14Z] (61 s), D1a [08:47:14Z, 09:01:40Z] (14m26s), G2 [09:01:40Z, 09:02:20Z] (40 s, reboot/resume), D1b [09:02:20Z, 09:28:07Z] (25m47s, GO 09:28:07Z). Scan 298.613 file.
- **S1: 2 file, toàn P3** (probe smoke log + smoke JSON). **G1: 5 file, toàn P3** (smoke JSON/log biên + driver log/nohup + probe long log biên D1a). **D1a: 5 file, toàn P3** (driver log/nohup, probe long/a log, long JSON). **G2: 1 file, toàn P3** (resume nohup birth 09:02:20 biên D1b).
- **D1b: 15 file = 13 P3 + cờ `SAMPLER283-ON` (T9 tạo 09:11:20Z trong thư mục P3) + T9 `early-rate283.log` mtime 09:11:20Z** (append của watcher daemon lúc đặt cờ — caveat daemon 0 F theo tiền lệ 280/281/282). Repo-1 đổi trong cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong cả 5 cửa theo scan mtime — lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Reboot giữa cửa:** #277→#278 lúc 09:01:13Z, cắt driver khi pass a đang poll chờ tải (long đã OK att1, JSON long xong trước reboot; a chưa ghi JSON). Marker stale còn trên đĩa; P3 resume a/b/c/d 09:02:20Z trên #278, GO 09:28:07Z. Không pass nào bị supersede/ghi đè.
- **Tự kiểm mtime file P3 so với W1:** phân tích xong 09:38:26Z, scan xong 09:41:45Z; W1-ACTIVE không tồn tại ở bất kỳ vị trí nào trong suốt 09:28:07Z (GO) → lúc nộp (kiểm trực tiếp, gate CLEAR ngay trước khi ghi LIMITS). Mọi output P3 có mtime ngoài mọi cửa W1 (chưa có cửa nào) và ngoài DECODE (GO 09:28:07Z). **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round283-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND283_P3_LIMITS.md`, `benchmarks/reverse283/audio-probe-283.mjs`, `apps/web/src/lib/reverseAudio283P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND283_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
