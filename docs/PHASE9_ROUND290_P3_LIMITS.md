# PHASE9_ROUND290_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / sampler v2 / DECODE. Đợt 290.**
Đợt mở 05:35:51Z 13/12/2026 (12:35:51 +07); FREEZE 07:35Z; hạn cứng 08:35Z.
Boot mở đợt khả năng **#288** (uptime -s 05:32:39Z, boot_id `8342a40f-2f18-4727-a2e5-d5da3771fc1c`, btime 1797139959 — reboot ngay trước khi đợt mở, sau boot #287 của đợt 289; parent/T01 phán số thứ tự). Không reboot giữa đợt tới lúc nộp (kiểm trực tiếp lúc nộp: boot không đổi).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round290-p3/`.
Neo: aggregate đợt 289 `docs/PHASE9_ROUND289_LIMITS.md` §9+§14.2(k)(n)(q); P3-289 LIMITS. DECODE neo **303**, (A) chuỗi **0** (không đạt 9 lần), drift S2 289 = 94/680/589.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-290-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh (`check-gate290.sh`, 8 marker gồm /tmp + repo-1 + hidden_files + round290-t4) `|| exit 1`, trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở HF + repo-1 + /tmp, gỡ khi xong); analysis output giữ trong biến, chỉ ghi khi gate sạch sau bước.

## §0. Nền

- **Kit:** copy 26 script `round289-p3` → `round290-p3`, sed 289→290 rồi sửa tay các bẫy: (1) `flush-pool290.py` tuple thêm lại 289 (…288, 289, 290); (2) `r2p290.py` thêm lại glob `round289-p3`; (3) `final290.py` N11b base n=121 qua đợt 289 (+1 điểm đợt 289: c 2,674; median 2,467, mean 2,870, ĐẠT 112/121 — kiểm lại bằng script khớp); (4) **sed mù đổi số liệu `2.289` → `2.290` trong base N11b — đã khôi phục `2.289`**; (5) nhãn legacy "decode 285" trong flush-pool giữ nguyên như các đợt trước (số liệu là của đợt hiện tại).
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse290/audio-probe-290.mjs`, `apps/web/src/lib/reverseAudio290P3.test.ts` (chỉ đổi ref đợt). `node --check` + py_compile + bash -n OK.
- **Build:** att1 05:37:08–05:38:34Z **exit=0**, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt bundle đợt 289). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio290P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 05:40:53Z, JSON done 05:42:56Z, exit 05:43:55Z. First decode **2.861 ms** (flush 2.618, demux 136) dưới loadPreClick 3,76/2,49/1,19; records 2.221, `boot.num=288` đúng.
  **S1 = [05:40:53Z, 05:42:56Z] = [1797140453, 1797140576] — THEO MARKER.**
- **Driver:** bắt đầu 05:43:58Z trên #288 khả năng (`setsid nohup`, BOOT_NUM=288), marker DECODE đặt 1 lần ở HF + repo-1 + /tmp, gỡ khi toàn bộ driver xong: long OK att1 05:49:12Z; a chờ tải, trip 05:53:29Z, OK att1 05:58:01Z; b trip 06:00:33Z, OK att1 06:05:09Z; c OK att1 06:10:42Z; d OK att1 06:17:30Z, **GO 06:17:30Z**, gỡ cả 3 marker. Tổng 5/5 pass att1, không supersede/ghi đè, không reboot giữa cửa.
  **G1 = [05:42:56Z, 05:43:58Z] (62 s). D1 = [05:43:58Z, 06:17:30Z] (33m32s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 9/13 + a 5/7 = **14/20 = 70,0% → SAMPLER290-ON 05:58:12Z** (log T9 `round290-t9/early-rate290.log`); sampler bao b/c/d (conc n=50/49/49). P3 không chạy watcher riêng.
- **Phân tích:** 06:17:38–06:23:59Z, mọi bước exit=0 attempt 1, output chỉ ghi khi gate sạch sau bước; W1 chưa mở tới lúc phân tích xong (gate sạch suốt).
- **DECODE scan:** 06:24:30–06:27:08Z, 319.145 file, stderr rỗng; epoch tính từ ISO bằng `datetime`.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 289 | Đợt 290 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 10, a 9, b 4, c 7, d 6, smoke 2) | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 6, a 5, b 6, c 9, d 10, smoke 4)** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 83,3%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 70,0%; 1 watcher T9; bao b/c/d) | ON 23 → **24** |
| Drift S2 (clusters/raw/kept) | 94/680/589 | **88/688/608 — clusters tốt hơn, raw/kept xấu hơn (hỗn hợp)** | cải thiện 0 → **0 GIỮ đề xuất** |
| N11b | n 121 (median 2,467, mean 2,870, ĐẠT 112/121) | **n 122** (+1: a 2,170; median 2,449, mean 2,864, ĐẠT 113/122) | — |
| J live ph1 | 35/35 | **36/36, 0 trượt** | — |
| J15 | 1.254, phân-biệt-thật 20 | **J15>15 s: 1.281, phân-biệt-thật 20**; J12 1.465/175 | — |
| Clamp (i) | 0, chuỗi 22 → 23 | **(i)=1 đề xuất** (40 clamp: 39 MEP-TREN-300.x(iii) + 1 KHAC ở b ph2; replay ph≤270,6 = 22) | 23 → **0 đề xuất** |
| Re-decode [270,300] | 4/5 nhanh hơn | **4/5 nhanh hơn** (a +2 ms chậm hơn; long/b/c/d −140…−1.745 ms) | — |
| PFR | 0 | **0** (6/6 file; 20.453 records) | — |
| Demux >900 ms (pool) | 90 | **90 GIỮ** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 30/40 / 43/61 | **28/41 / 39/60** | — |
| DECODE | GIỮ 303 (0 F; caveat reboot-gap R1) | **đề xuất GIỮ 303 (0 F; S1/G1 toàn P3, D1 chỉ thêm daemon early-rate T9)** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (cả 3 cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở tới lúc phân tích/scan xong 06:27Z) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ mười liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass

- **RMS=0 sau tiếng đầu: long 6, a 5, b 6, c 9, d 10, smoke 4** (extract + final + analyze khớp; tổng driver 36 mẫu như 289). First-sound idx: long 146, a 141, b 152, c 163, d 178, smoke 153. (B) chuỗi ≥3: **0 mọi pass** (cặp 2 mẫu: c 1288–1289, c 1856–1857, d 460–461, d 1510–1511). `playFalse` Δ=0 mọi pass cả 2 pha; `holdBranchRestart`/`partialFail` Δ=0 mọi pass, cả 2 pha (pf290/extract290).
- Khoảng mẫu median 19,4–26,2 ms ở long/a/b/c/d, smoke 15,7; max 1.290–4.246 ms; n>100 ms 318–537/pass; flush ≥6 s ph1 28/41 (early-rate 70,0%); loadPreClick long 2,06, a 0,60, b 1,39, c 1,35, d 2,08, smoke 3,76. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`, build att1) như 289; drift hỗn hợp (§10.5), (A) có ở mọi pass + smoke, suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — không tự kết luận hồi quy code hay nền tải.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 23 → 24

Early-rate 14/20 = 70,0% (long 9/13, a 5/7), cờ 05:58:12Z bởi watcher T9 duy nhất; conc b/c/d n=50/49/49, decode có sampler n=33 (tương quan). Tương quan flush~chromeCpu **r=+0,460 (n=33)** (289: +0,396 n=35); flush~busy +0,277, flush~iowait −0,091, flush~steal −0,058, flush~disk-await +0,282 (n=33).

## §10.3 N11b — n 121 → 122

a **TÍNH** (loadPreClick 0,60; 2,170 ms), b KHÔNG (1,39; 3,476), c KHÔNG (1,35; 1,967), d KHÔNG (2,08; 2,688); long không eligible (2,06; 2,449). **n=122, median 2,449, mean 2,864, ĐẠT 113/122.**

## §10.4 J live / J15

J live ph1 **36/36, 0 trượt**; biên hẹp nhất a 8,012 s. Max decode ph1: long 12,480, a 12,245, b 11,306, c 13,154, d 12,703 s. **J15>15 s: 1.281 (từ 1.254), phân-biệt-thật 20 (giữ); J12>12 s: 1.465, phân-biệt-thật 175.** Vọt >2×: 282 cặp (8 mới đợt 290). D12 5/2.454, D15 3/2.454, D18 1/2.454 GIỮ; K8 88/2.454 (+4: a/c/d/long-290).

## §10.5 Drift S2 — 88/688/608 (289: 94/680/589) — HỖN HỢP

Raw ph1 (FROZEN+MOVING): long 248 (240+8), a 186 (183+3), b 111 (108+3), c 86 (82+4), d 57 (54+3). Kept (overBar S2): long 206, a 182, b 105, c 62, d 53. Clusters: long 33, a 22, b 15, c 11, d 7. Raw−kept = 80 mẫu bị lọc lag/stale khỏi over-bar (289: 91). Drift med/p90/max FROZEN: long 0,240/0,521/0,707, a 0,348/0,540/0,674, b 0,290/0,482/0,628, c 0,209/0,463/0,607, d 0,209/0,382/0,607. Clusters −6 tốt hơn, raw +8 và kept +19 xấu hơn — không cải thiện trọn, chuỗi cải thiện GIỮ 0 đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **28/41**, mọi pha **39/60**. Pool: 385 file (+5); cold n=367 med 2.216 mean 2.935; rebuild n=2.370 med 5.195 mean 5.269; re-decode n=362 med 1.754; ph1 n=2.737 med 4.170. Pearson flush~load1 +0,176, flush~cpu +0,180 (n=4.007). Demux >900: **0 mới, pool GIỮ 90**. Clamp **(i)=1 đề xuất** (40 clamp: a 5, b 1, c 7, d 9, long 8, smoke 10 — 39 MEP-TREN-300.x(iii) + **1 KHAC: b ph2 idx 2399, ph=299,533, dpc=+1 dpo=+2**; replay ph≤270,6 = 22; chuỗi 0-(i) 23 → 0 đề xuất, parent phán KHAC). Re-decode **4/5 nhanh hơn** (long −605 ms, a **+2**, b −1.745, c −140, d −628). PFR 0 ở 6/6 file, tổng 20.453 records (driver 18.232 + smoke 2.221).

## §10.9 Records / intervals

Records: long 4.782, a 3.409, b 3.320, c 3.397, d 3.324, smoke 2.221. ph1: 3.620/2.181/2.214/2.250/2.174/1.062. Sample interval med/max/n>100ms: long 24,7/1.672,6/537; a 26,2/1.511,6/327; b 23,8/4.245,9/318; c 19,4/1.290,5/326; d 25,0/1.333,4/322; smoke 15,7/1.521,6/143. playOk ph1 Δ driver 1.029 (long 304, a 187, b 178, c 182, d 178), smoke 75.

## §11. Đối chiếu / nợ cũ

- (q)-289 giao P3-290 "(A) chuỗi 0/drift/DECODE": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần mười, chuỗi GIỮ 0 (§10.1); drift 88/688/608 hỗn hợp; DECODE §13; mọi ghi qua gate-check mọi đường marker `|| exit 1` cùng lệnh.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=288 cả 6 file — kiểm lại boot_id/btime lúc nộp: boot hiện tại 8342a40f từ 05:32:39Z, không reboot giữa cửa.

## §12. Smoke (S1, att1)

Marker 05:40:53Z, JSON 05:42:56Z, exit 05:43:55Z. First decode 2.861 ms (flush 2.618/2.861) dưới loadPreClick 3,76. Records 2.221, ph1 1.062, first-sound idx 153, (A) smoke 4 RMS=0 sau tiếng đầu.

## §13. DECODE — đề xuất: GIỮ 303 (0 F); parent quyết FINAL

- **Cửa:** S1 [05:40:53Z, 05:42:56Z] theo marker, G1 [05:42:56Z, 05:43:58Z] (62 s), D1 [05:43:58Z, 06:17:30Z] (33m32s, GO 06:17:30Z, 5/5 att1). Scan 319.145 file, stderr rỗng.
- **S1: 2 file, toàn P3** (smoke log + smoke JSON). **G1: 5 file, toàn P3. D1: 17 file** = 16 P3 (driver/long/a/b/c/d log + 5 JSON + SAMPLER290-ON + conc b/c/d + nohup) + **1 daemon T9**: `round290-t9/early-rate290.log` mtime 05:58:12Z (watcher sampler duy nhất ghi cờ early-rate — họ daemon-append, tiền lệ các đợt trước 0 F; parent quyết). Repo-1 đổi trong mọi cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong S1/G1/D1 theo scan birth/mtime — lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Reboot:** khả năng #107 (#287→#288) 05:32:39Z **trước khi đợt mở** (05:35:51Z); không reboot giữa cửa DECODE. Parent/T01 phán số thứ tự.
- **Tự kiểm mtime file P3 so với W1:** GO 06:17:30Z; W1 chưa mở tới lúc phân tích (06:17:38–06:23:59Z) + scan (xong 06:27:08Z) kết thúc, gate sạch suốt; mọi output P3 ngoài cửa W1 và ngoài DECODE. **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round290-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND290_P3_LIMITS.md`, `benchmarks/reverse290/audio-probe-290.mjs`, `apps/web/src/lib/reverseAudio290P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND290_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
