# PHASE9_ROUND291_P3_LIMITS.md

**Lane P3 — (A) / drift / sampler v2 / DECODE. Đợt 291.**
Đợt mở 08:35:51Z 13/12/2026 (15:35:51 +07); FREEZE 10:35Z; hạn cứng 11:35Z.
Boot mở đợt khả năng **#290** (uptime -s 08:35:06Z, boot_id `0fb50db0-77ee-47e0-ba54-75d1565067ac`, btime 1797150906 — reboot ngay trước khi đợt mở, sau boot khả năng #289 cuối đợt 290; parent/T01 phán số thứ tự). Không reboot giữa đợt tới lúc nộp (kiểm trực tiếp lúc nộp: boot không đổi).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round291-p3/`.
Neo: aggregate đợt 290 `docs/PHASE9_ROUND290_LIMITS.md` §9+§14.2(k)(n)(q); P3-290 LIMITS. DECODE neo **303**, (A) chuỗi **0** (không đạt 10 lần), clamp (i)=1 chuỗi 0, drift S2 290 = 88/688/608.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-291-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh (`check-gate291.sh`, 8 marker gồm /tmp + repo-1 + hidden_files + round291-t4) `|| exit 1`, trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở HF + repo-1 + /tmp, gỡ khi xong); analysis output giữ trong biến, chỉ ghi khi gate sạch sau bước.

## §0. Nền

- **Kit:** copy 26 script `round290-p3` → `round291-p3`, sed 290→291 rồi sửa tay các bẫy: (1) `flush-pool291.py` tuple thêm lại 290 (…289, 290, 291); (2) `r2p291.py` thêm lại glob `round290-p3`; (3) `final291.py` N11b base n=122 qua đợt 290 (+1 điểm đợt 290: a 2,170; median 2,449, mean 2,864, ĐẠT 113/122 — kiểm lại bằng script khớp); nhãn legacy "decode 285" trong flush-pool giữ nguyên như các đợt trước (số liệu là của đợt hiện tại).
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse291/audio-probe-291.mjs`, `apps/web/src/lib/reverseAudio291P3.test.ts` (chỉ đổi ref đợt). `node --check` + py_compile + bash -n OK.
- **Build:** att1 08:37:08–08:38:29Z **exit=0**, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt bundle đợt 290). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio291P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 08:40:55Z, JSON done 08:42:56Z, exit 08:43:56Z. First decode **2.188 ms** (flush 1.858, demux 274) dưới loadPreClick 1,65/1,48/0,76; records 2.098, `boot.num=290` đúng.
  **S1 = [08:40:55Z, 08:42:56Z] — THEO MARKER.**
- **Driver:** bắt đầu 08:44:01Z trên khả năng #290 (`setsid nohup`, BOOT_NUM=290), marker DECODE đặt 1 lần ở HF + repo-1 + /tmp, gỡ khi toàn bộ driver xong: long OK att1 08:49:13Z; a OK att1 08:54:45Z; b OK att1 09:01:31Z; c OK att1 09:08:22Z; d OK att1 09:13:57Z, **GO 09:13:57Z**, gỡ cả 3 marker. Tổng 5/5 pass att1, không supersede/ghi đè, không reboot giữa cửa.
  **G1 = [08:42:56Z, 08:44:01Z] (65 s). D1 = [08:44:01Z, 09:13:57Z] (29m56s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 10/13 + a 5/7 = **15/20 = 75,0% → SAMPLER291-ON 08:54:49Z** (log T9 `round291-t9/early-rate291.log`); sampler bao b/c/d (conc n=48/49/49). P3 không chạy watcher riêng.
- **Phân tích:** 09:16:57–09:26:49Z, mọi bước exit=0 attempt 1, output chỉ ghi khi gate sạch sau bước; W1 chưa mở tới lúc phân tích xong (gate sạch suốt).
- **DECODE scan:** 09:27:17–09:29:00Z, 322.560 file; epoch tính từ ISO bằng `datetime`. stderr có 1 dòng stat không thấy file `round291-p1/headed-parity-main/shaky720__none.rgb` (file biến mất giữa lúc quét — không phải ứng viên trong cửa).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 290 | Đợt 291 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 6, a 5, b 6, c 9, d 10, smoke 4) | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 7, a 3, b 4, c 3, d 7, smoke 3)** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 70,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 75,0%; 1 watcher T9; bao b/c/d) | ON 24 → **25** |
| Drift S2 (clusters/raw/kept) | 88/688/608 | **64/597/450 — tốt hơn cả 3** | cải thiện 0 → **1 đề xuất** |
| N11b | n 122 (median 2,449, mean 2,864, ĐẠT 113/122) | **n 124** (+2: b 3,019, c 2,493; median 2,470, mean 2,862, ĐẠT 115/124) | — |
| J live ph1 | 36/36 | **37/37, 0 trượt** | — |
| J15 | 1.281, phân-biệt-thật 20 | **J15>15 s: 1.310, phân-biệt-thật 20**; J12 1.495/176 | — |
| Clamp (i) | 1, chuỗi 23 → 0 | **(i)=2 đề xuất** (32 clamp: 30 MEP-TREN-300.x(iii) + 2 KHAC; replay ph≤270,6 = 18) | 0 → **0 GIỮ đề xuất** |
| Re-decode [270,300] | 4/5 nhanh hơn | **2/5 nhanh hơn** (a/b −777/−1.308 ms; long/c/d +178/+747/+371 ms) | — |
| PFR | 0 | **0** (6/6 file; 20.363 records) | — |
| Demux >900 ms (pool) | 90 | **90 GIỮ** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 28/41 / 39/60 | **29/42 / 39/61** | — |
| DECODE | GIỮ 303 (0 F) | **đề xuất GIỮ 303 (0 F; S1/G1 toàn P3, D1 chỉ thêm daemon early-rate T9)** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (cả 3 cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở tới lúc phân tích/scan xong 09:29Z) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ mười một liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass

- **RMS=0 sau tiếng đầu: long 7, a 3, b 4, c 3, d 7, smoke 3** (extract + final + analyze khớp; tổng driver 24 mẫu, 290: 36). First-sound idx: long 139, a 164, b 162, c 154, d 158, smoke 141. (B) chuỗi ≥3: **0 mọi pass** (cặp 2 mẫu: d 1830–1831, smoke 667–668). `playFalse` Δ=0 mọi pass cả 2 pha; `holdBranchRestart`/`partialFail` Δ=0 mọi pass, cả 2 pha (pf291/extract291).
- Khoảng mẫu median 20,3–27,7 ms ở long/a/b/c/d, smoke 19,8; max 1.116–2.083 ms; n>100 ms 282–492/pass; flush ≥6 s ph1 29/42 (early-rate 75,0%); loadPreClick long 3,60, a 2,75, b 0,76, c 0,60, d 1,24, smoke 1,65. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`, build att1) như 290; drift tốt hơn cả 3 (§10.5), (A) có ở mọi pass + smoke, suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — không tự kết luận hồi quy code hay nền tải.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 24 → 25

Early-rate 15/20 = 75,0% (long 10/13, a 5/7), cờ 08:54:49Z bởi watcher T9 duy nhất; conc b/c/d n=48/49/49, decode có sampler n=33 (tương quan). Tương quan flush~chromeCpu **r=+0,496 (n=33)** (290: +0,460 n=33); flush~busy +0,247, flush~iowait +0,208, flush~steal −0,020, flush~disk-await +0,062 (n=33).

## §10.3 N11b — n 122 → 124

b **TÍNH** (loadPreClick 0,76; 3,019 ms), c **TÍNH** (0,60; 2,493), a KHÔNG (2,75; 2,362), d KHÔNG (1,24; 2,358); long không eligible (3,60; 2,240). **n=124, median 2,470, mean 2,862, ĐẠT 115/124.**

## §10.4 J live / J15

J live ph1 **37/37, 0 trượt**; biên hẹp nhất long 5,394 s. Max decode ph1: long 11,524, a 12,399, b 9,805, c 10,914, d 11,911 s. **J15>15 s: 1.310 (từ 1.281), phân-biệt-thật 20 (giữ); J12>12 s: 1.495, phân-biệt-thật 176.** Vọt >2×: 290 cặp (8 mới đợt 291). D12 5/2.491, D15 3/2.491, D18 1/2.491 GIỮ; K8 92/2.491 (+4: a/c/d/long-291).

## §10.5 Drift S2 — 64/597/450 (290: 88/688/608) — TỐT HƠN CẢ 3

Raw ph1 (FROZEN+MOVING): long 171 (163+8), a 95 (89+6), b 116 (112+4), c 139 (127+12), d 76 (75+1). Kept (overBar S2): long 135, a 61, b 89, c 97, d 68. Clusters: long 17, a 13, b 10, c 14, d 10. Raw−kept = 147 mẫu bị lọc lag/stale khỏi over-bar (290: 80). Drift med/p90/max FROZEN: long 0,248/0,496/1,428, a 0,214/0,448/0,775, b 0,209/0,455/0,655, c 0,315/0,513/0,721, d 0,228/0,448/0,607. Clusters −24, raw −91, kept −158 — cải thiện trọn cả 3, chuỗi cải thiện 0 → 1 đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **29/42**, mọi pha **39/61**. Pool: 390 file (+5); cold n=372 med 2.201 mean 2.923; rebuild n=2.407 med 5.317 mean 5.304; re-decode n=367 med 1.754; ph1 n=2.779 med 4.198. Pearson flush~load1 +0,172, flush~cpu +0,174 (n=4.068). Demux >900: **0 mới, pool GIỮ 90**. Clamp **(i)=2 đề xuất** (32 clamp: a 10, b 4, c 5, d 3, long 6, smoke 4 — 30 MEP-TREN-300.x(iii) + **2 KHAC: long ph1 idx 1741, ph=240,367, dpc=+1 dhlr=+1 dpo=+1; smoke ph2 idx 1138, ph=299,567, dpc=+1 dpo=+2**; replay ph≤270,6 = 18; chuỗi 0-(i) GIỮ 0 đề xuất, parent phán KHAC). Re-decode **2/5 nhanh hơn** (long **+178 ms**, a −777, b −1.308, c **+747**, d **+371**). PFR 0 ở 6/6 file, tổng 20.363 records (driver 18.265 + smoke 2.098).

## §10.9 Records / intervals

Records: long 4.759, a 3.351, b 3.384, c 3.386, d 3.385, smoke 2.098. ph1: 3.609/2.188/2.227/2.263/2.197/955. Sample interval med/max/n>100ms: long 27,7/1.652,9/492; a 24,0/1.422,3/312; b 22,0/1.116,5/315; c 20,3/2.083,4/282; d 26,8/1.421,8/303; smoke 19,8/1.215,7/157. playOk ph1 Δ driver 1.020 (long 302, a 183, b 179, c 177, d 179), smoke 80.

## §11. Đối chiếu / nợ cũ

- (q)-290 giao P3-291 "(A) chuỗi 0/clamp (i)=1/drift/DECODE, gate-check `|| exit 1` mọi marker": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần mười một, chuỗi GIỮ 0 (§10.1); clamp (i)=2 đề xuất, chuỗi GIỮ 0 (§10.6); drift 64/597/450 tốt hơn cả 3; DECODE §13; mọi ghi qua gate-check mọi đường marker `|| exit 1` cùng lệnh.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=290 cả 6 file — kiểm lại boot_id/btime lúc nộp: boot hiện tại 0fb50db0 từ 08:35:06Z, không reboot giữa cửa.

## §12. Smoke (S1, att1)

Marker 08:40:55Z, JSON 08:42:56Z, exit 08:43:56Z. First decode 2.188 ms (flush 1.858/2.188) dưới loadPreClick 1,65. Records 2.098, ph1 955, first-sound idx 141, (A) smoke 3 RMS=0 sau tiếng đầu.

## §13. DECODE — đề xuất: GIỮ 303 (0 F); parent quyết FINAL

- **Cửa:** S1 [08:40:55Z, 08:42:56Z] theo marker, G1 [08:42:56Z, 08:44:01Z] (65 s), D1 [08:44:01Z, 09:13:57Z] (29m56s, GO 09:13:57Z, 5/5 att1). Scan 322.560 file; stderr 1 dòng stat file p1 biến mất giữa quét (ngoài cửa).
- **S1: 2 file, toàn P3** (smoke log + smoke JSON). **G1: 5 file, toàn P3. D1: 17 file** = 16 P3 (driver/long/a/b/c/d log + 5 JSON + SAMPLER291-ON + conc b/c/d + nohup) + **1 daemon T9**: `round291-t9/early-rate291.log` mtime 08:54:49Z (watcher sampler duy nhất ghi cờ early-rate — họ daemon-append, tiền lệ các đợt trước 0 F; parent quyết). Repo-1 đổi trong mọi cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong S1/G1/D1 theo scan birth/mtime — lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Reboot:** khả năng #109 (#289→#290) 08:35:06Z **trước khi đợt mở** (08:35:51Z); không reboot giữa cửa DECODE. Parent/T01 phán số thứ tự.
- **Tự kiểm mtime file P3 so với W1:** GO 09:13:57Z; W1 chưa mở tới lúc phân tích (09:16:57–09:26:49Z) + scan (xong 09:29:00Z) kết thúc, gate sạch suốt; mọi output P3 ngoài cửa W1 và ngoài DECODE. **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round291-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND291_P3_LIMITS.md`, `benchmarks/reverse291/audio-probe-291.mjs`, `apps/web/src/lib/reverseAudio291P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND291_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
