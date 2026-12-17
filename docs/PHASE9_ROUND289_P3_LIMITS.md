# PHASE9_ROUND289_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / sampler v2 / DECODE. Đợt 289.**
Đợt mở 02:35:51Z 13/12/2026 (09:35:51 +07); FREEZE 04:35Z; hạn cứng 05:35Z.
Boot mở đợt khả năng **#286** (uptime -s 02:34:52Z, boot_id `7af61380-9d95-448a-a6ae-2663c1148d9c`, btime 1797129292). **REBOOT GIỮA CỬA DECODE 03:25:31Z** → boot khả năng **#287** (`f2190a67-2e7b-4a26-a46e-33a72198d70c`, btime 1797132331, kiểm trực tiếp lúc nộp); driver resume b/c/d trên boot mới, GO 03:47:33Z. Parent/T01 phán số thứ tự reboot.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round289-p3/`.
Neo: aggregate đợt 288 `docs/PHASE9_ROUND288_LIMITS.md` §9+§14.2 (k)/(n)/(q); P3-288 LIMITS. DECODE neo **303**, (A) chuỗi **0** (không đạt 8 lần), drift S2 288 = 77/701/611.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-289-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` + check-gate289.sh (8 marker, gồm /tmp) cùng lệnh, trừ marker DECODE của chính lane theo quy trình (smoke/driver/resume đặt ở HF + repo-1 + /tmp, gỡ khi xong); analysis output giữ trong biến, chỉ ghi khi gate sạch sau bước.

## §0. Nền

- **Kit:** copy 26 script `round288-p3` → `round289-p3`, sed 288→289 rồi sửa tay các bẫy: (1) `flush-pool289.py` tuple thêm lại 288 (…287, 288, 289); (2) `r2p289.py` thêm lại glob `round288-p3`; (3) `final289.py` N11b base n=120 qua đợt 288 (+2 điểm đợt 288: c 1,994, d 2,541; median 2,449, mean 2,871, ĐẠT 111/120 — kiểm lại bằng script khớp từng số); (4) **sed mù đổi số liệu `2.288` → `2.289` (2 chỗ) trong base N11b — đã khôi phục `2.288`** (quét token chứa 288 toàn kit sau sửa: chỉ base + glob r2p + tuple flush); (5) test repo diff với 288 chỉ còn ref đợt (ph 287,0 không bị đổi).
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse289/audio-probe-289.mjs`, `apps/web/src/lib/reverseAudio289P3.test.ts` (chỉ đổi ref đợt). `node --check` + py_compile + bash -n OK.
- **Build:** att1 02:37:21–02:39:33Z **exit=0**, bundle **MỚI `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (khác bundle DkcwVePQ của 288 do thay đổi lane khác trong đợt). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio289P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 02:42:12Z, JSON done 02:44:40Z, exit 02:45:39Z. First decode **10.602 ms** (flush 9.302, demux 919) dưới loadPreClick 7,03/5,25/2,61; records 2.023, `boot.num=286` đúng.
  **S1 = [02:42:12Z, 02:44:40Z] = [1797129732, 1797129880] — THEO MARKER.**
- **Driver:** bắt đầu 02:45:42Z trên #286 khả năng (`setsid nohup`, BOOT_NUM=286): long OK att1 02:51:27Z; a chờ load hết 900 s (best-effort 03:06:14Z, GOOD2 tiếp) rồi chạy, JSON 03:25:02Z, **a OK att1 ghi log 03:26:01Z — SAU reboot 03:25:31Z** (exit line cùng giây; mtime các log dồn 03:26:01 sau reboot). **G1 = [02:44:40Z, 02:45:42Z] (62 s). D1 = [02:45:42Z, 03:25:31Z] (39m49s, kết thúc bằng reboot).**
- **Resume:** 03:31:16Z đặt lại marker /tmp (marker HF + repo-1 còn stale từ trước reboot, /tmp bị wipe), chạy tiếp b/c/d bằng `run-normal-once289-w1safe.sh` (BOOT_NUM=287): b OK att1 03:36:23Z, c OK att1 03:41:59Z, d OK att1 03:47:33Z, **GO 03:47:33Z**, gỡ cả 3 marker. **R1 (khoảng reboot→resume) = [03:25:31Z, 03:31:16Z]; D2 = [03:31:16Z, 03:47:33Z] (16m17s).** Tổng 5/5 pass att1, không supersede/ghi đè; long/a trên #286, b/c/d trên #287.
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 9/11 + a 6/7 = **15/18 = 83,3% → SAMPLER289-ON 03:26:03Z** (log T9 `round289-t9/early-rate289.log`, trong R1); sampler bao b/c/d (conc n=50/49/49). P3 không chạy watcher riêng.
- **Phân tích:** W1 mở ngay sau GO (gate BLOCKED `repo-1/W1-ACTIVE` 03:49:00Z), W1 CLEAR 03:51:32Z; phân tích 03:51:34–04:03:13Z, mọi bước exit=0 attempt 1, output chỉ ghi khi gate sạch sau bước.
- **DECODE scan:** 04:03:19–04:04:49Z, 315.629 file, stderr rỗng; epoch tính từ ISO bằng `datetime`.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 288 | Đợt 289 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 10, a 8, b 3, c 5, d 9, smoke 3) | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 10, a 9, b 4, c 7, d 6, smoke 2)** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 73,7%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 83,3%; 1 watcher T9; bao b/c/d) | ON 22 → **23** |
| Drift S2 (clusters/raw/kept) | 77/701/611 | **94/680/589 — clusters xấu hơn, raw/kept tốt hơn (hỗn hợp)** | cải thiện 0 → **0 GIỮ đề xuất** |
| N11b | n 120 (median 2,449, mean 2,871, ĐẠT 111/120) | **n 121** (+1: c 2,674; median 2,467, mean 2,870, ĐẠT 112/121) | — |
| J live ph1 | 36/36 | **35/35, 0 trượt** | — |
| J15 | 1/2.383, biên 0,318 s lần 52 | **J15>15 s: 1.254, phân-biệt-thật 20** (từ 1.225/14); J12 1.438/169 | — |
| Clamp (i) | 0 đề xuất, chuỗi 21 → 22 | **(i)=0 đề xuất** (12 clamp, tất cả MEP-TREN-300.x(iii), 0 KHAC; replay ph≤270,6 = 20) | 22 → **23 đề xuất** |
| Re-decode [270,300] | 263/345 | **4/5 nhanh hơn** (a +2.047 ms chậm hơn; long/b/c/d −1.154…−2.577 ms) | — |
| PFR | 0 | **0** (6/6 file; 20.398 records) | — |
| Demux >900 ms (pool) | 90 | **90 GIỮ** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 28/41 / 40/60 | **30/40 / 43/61** | — |
| DECODE | GIỮ 303 (0 F; caveat P1 gate-wait + daemon T9) | **đề xuất GIỮ 303 (0 F trong S1/G1/D1/D2; R1 reboot-gap có ghi lane khác — parent quyết)** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (cả 5 cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 ~03:48–03:51Z sau GO; phân tích chỉ bắt đầu sau CLEAR 03:51:32Z) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ chín liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass

- **RMS=0 sau tiếng đầu: long 10, a 9, b 4, c 7, d 6, smoke 2** (extract + final + analyze khớp; tổng driver 36 mẫu vs 35 ở 288). First-sound idx: long 233, a 183, b 168, c 179, d 138, smoke 243. (B) chuỗi ≥3: **0 mọi pass** (cặp 2 mẫu: a 417–418, c 1505–1506, d 391–392). `playFalse` Δ=0 mọi pass cả 2 pha; `holdBranchRestart`/`partialFail` Δ=0 mọi pass, cả 2 pha (pf289/extract289).
- Khoảng mẫu median 14,6–24,4 ms ở long/a/b/c/d, smoke 17,6; max 1.500–2.734 ms (smoke 4.326); n>100 ms 311–671/pass; flush ≥6 s ph1 30/40 (early-rate 83,3%); loadPreClick long 2,39, a 3,56, b 1,75, c 0,70, d 2,10, smoke 7,03. **Bundle đã đổi** (Dv4FYc5Y, md5 `42d07fbf…`, build att1) so với DkcwVePQ của 288; drift hỗn hợp (§10.5), (A) có ở mọi pass + smoke cả hai boot, suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — không tự kết luận hồi quy code hay nền tải.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 22 → 23

Early-rate 15/18 = 83,3% (long 9/11, a 6/7), cờ 03:26:03Z bởi watcher T9 duy nhất (trong khoảng R1 sau reboot); conc b/c/d n=50/49/49, decode có sampler n=35 (tương quan). Tương quan flush~chromeCpu **r=+0,396 (n=35)** (288: +0,284 n=33); flush~busy +0,293, flush~iowait +0,285, flush~steal +0,132, flush~disk-await +0,200 (n=35).

## §10.3 N11b — n 120 → 121

a KHÔNG (loadPreClick 3,56; 3,335 ms), b KHÔNG (1,75; 3,985), c **TÍNH** (0,70; 2,674), d KHÔNG (2,10; 3,213); long không eligible (2,39; 4,993). **n=121, median 2,467, mean 2,870, ĐẠT 112/121.**

## §10.4 J live / J15

J live ph1 **35/35, 0 trượt**; biên hẹp nhất long 6,162 s. Max decode ph1: long 15,805, a 15,730, b 12,132, c 11,350, d 12,616 (ms→s: 15,805/15,730/12,132/11,350/12,616). **J15>15 s: 1.254 (từ 1.225), phân-biệt-thật 20 (từ 14); J12>12 s: 1.438, phân-biệt-thật 169.** Vọt >2×: 274 cặp (5 mới đợt 289). D12 5/2.418, D15 3/2.418, D18 1/2.418 GIỮ; K8 84/2.418 (+2: a/c-289).

## §10.5 Drift S2 — 94/680/589 (288: 77/701/611) — HỖN HỢP

Raw ph1 (FROZEN+MOVING): long 305 (290+15), a 97 (90+7), b 138 (133+5), c 90 (85+5), d 50 (43+7). Kept (overBar S2): long 259, a 79, b 121, c 85, d 45. Clusters: long 39, a 14, b 22, c 11, d 8. Raw−kept = 91 mẫu bị lọc lag/stale khỏi over-bar (288: 90). Drift med/p90/max FROZEN: long 0,267/0,544/1,585, a 0,290/0,463/0,632, b 0,334/0,513/1,077, c 0,242/0,463/1,442, d 0,175/0,428/1,475. Clusters +17 xấu hơn, raw −21 và kept −22 tốt hơn — không cải thiện trọn, chuỗi cải thiện GIỮ 0 đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **30/40**, mọi pha **43/61**. Pool: 380 file (+5); cold n=362 med 2.220 mean 2.945; rebuild n=2.334 med 5.049 mean 5.239; re-decode n=357 med 1.779; ph1 n=2.696 med 4.124. Pearson flush~load1 +0,181, flush~cpu +0,187 (n=3.947). Demux >900: **0 mới, pool GIỮ 90**. Clamp **(i)=0 đề xuất** (12 clamp: a 1, b 4, c 6, long 1, d/smoke 0 — tất cả MEP-TREN-300.x(iii), 0 KHAC; replay ph≤270,6 = 20; chuỗi 0-(i) 22 → 23 đề xuất). Re-decode **4/5 nhanh hơn** (long −1.390 ms, a **+2.047**, b −2.577, c −1.167, d −1.154). PFR 0 ở 6/6 file, tổng 20.398 records (driver 18.375 + smoke 2.023).

## §10.9 Records / intervals

Records: long 4.847, a 3.302, b 3.366, c 3.410, d 3.450, smoke 2.023. ph1: 3.587/2.144/2.203/2.265/2.176/848. Sample interval med/max/n>100ms: long 14,6/2.734,7/671; a 15,1/2.384,1/393; b 22,0/1.499,8/328; c 19,7/1.663,2/313; d 24,4/1.662,6/311; smoke 17,6/4.326,3/160. playOk ph1 Δ driver 990 (long 284, a 167, b 180, c 184, d 175), smoke 61.

## §11. Đối chiếu / nợ cũ

- (q)-288 giao P3-289 "(A) chuỗi 0/drift/DECODE": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần chín, chuỗi GIỮ 0 (§10.1); drift 94/680/589 hỗn hợp; DECODE §13; mọi ghi qua gate-check `|| exit 1` cùng lệnh.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=286 (smoke/long/a) và 287 (b/c/d) — kiểm lại boot_id/btime lúc nộp: boot hiện tại f2190a67 từ 03:25:31Z, reboot giữa cửa đã resume đủ 5/5.

## §12. Smoke (S1, att1)

Marker 02:42:12Z, JSON 02:44:40Z, exit 02:45:39Z. First decode 10.602 ms (flush 9.302/10.602) dưới loadPreClick 7,03. Records 2.023, ph1 848, first-sound idx 243, (A) smoke 2 RMS=0 sau tiếng đầu.

## §13. DECODE — đề xuất: GIỮ 303 (0 F trong cửa đo; R1 reboot-gap để parent quyết); parent quyết FINAL

- **Cửa:** S1 [02:42:12Z, 02:44:40Z] theo marker, G1 [02:44:40Z, 02:45:42Z] (62 s), D1 [02:45:42Z, 03:25:31Z] (39m49s, reboot cuối cửa), R1 [03:25:31Z, 03:31:16Z] (reboot→resume), D2 [03:31:16Z, 03:47:33Z] (16m17s, GO 03:47:33Z, 5/5 att1 qua hai boot). Scan 315.629 file, stderr rỗng.
- **S1: 2 file, toàn P3** (smoke log + smoke JSON). **G1: 5 file, toàn P3. D1: 6 file, toàn P3** (driver/long/a log + long/a JSON + nohup). **D2: 11 file, toàn P3** (b/c/d JSON/log/conc + driver log + resume nohup). Repo-1 đổi trong mọi cửa: **0 file**. dist: 0.
- **R1: 11 file** = 5 P3 (b log birth 03:26:01, SAMPLER289-ON 03:26:03, resume nohup 03:31:16, a log mtime, early-rate thuộc T9) + **ghi lane khác trong khoảng reboot-gap**: P1 `round289-p1/run-AD-rep1.log` birth 03:26:26Z, P4 `means-289-p4.py` mtime 03:26:29Z (+ pycache), T56 `replay-watch-289-gen53.sh` + spawn log 03:26:39Z, T9 `early-rate289.log` mtime 03:26:03Z (daemon watcher), T4 `poll-t4.err.log` mtime 03:26:02Z. Trong R1 không probe nào đang đo, marker /tmp đã bị wipe bởi reboot, marker HF/repo-1 còn stale; P3 đề xuất caveat reboot-gap 0 F như họ daemon-append/resume-sau-reboot, **parent quyết FINAL** — nếu parent tính R1 là cửa DECODE còn hiệu lực thì các ghi trên là ứng viên F của lane tương ứng, P3 không tự phán.
- Không ứng viên F nào khác trong S1/G1/D1/D2 theo scan birth/mtime — lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Reboot:** khả năng #105 (#286→#287) 03:25:31Z **giữa cửa DECODE** (sau a JSON 03:25:02Z, trước b); driver gốc chết, resume 03:31:16Z chạy nốt b/c/d att1, GO 03:47:33Z. Parent/T01 phán số thứ tự.
- **Tự kiểm mtime file P3 so với W1:** GO 03:47:33Z, W1 mở ngay sau (gate BLOCKED 03:49:00Z), W1 CLEAR 03:51:32Z; phân tích 03:51:34–04:03:13Z + scan xong 04:04:49Z, mọi output P3 ngoài cửa W1 và ngoài DECODE. **Ứng viên tự báo: không có.** Nếu W1 mở lại sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round289-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND289_P3_LIMITS.md`, `benchmarks/reverse289/audio-probe-289.mjs`, `apps/web/src/lib/reverseAudio289P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND289_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
