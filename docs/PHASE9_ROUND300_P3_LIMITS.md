# PHASE9_ROUND300_P3_LIMITS.md

**Lane P3 — (A) / clamp / drift / DECODE. Đợt 300.**
Đợt mở 14:35:51Z 14/12/2026 (FREEZE 16:35Z, hạn cứng 17:35Z). Boot mở đợt khả năng **#307** (uptime -s 14:35:08Z, boot_id `172c9691-d270-419a-8492-5756ebadc2ef` — reboot 43 s trước khi đợt mở, sau boot khả năng #306 `2675acc6` của đợt 299). Cả 6 JSON nộp đều trên khả năng #307 (`boot.num=307`, boot_id/btime 1797258908 khớp kiểm trực tiếp). Parent/T01 phán số thứ tự boot/reboot. Không reboot nào khác tới lúc nộp (kiểm trực tiếp 16:00Z, boot_id không đổi).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round300-p3/`.
Neo: aggregate 299 §14.2 (k)(q); P3-299 LIMITS. DECODE neo **303** (0 F), (A) chuỗi **0** (không đạt 19 lần), clamp (i)=2 chuỗi **0**, drift S2 299 = 87/661/599 (xấu 0/3).
Tất cả giờ UTC. F tự báo dạng `F-300-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh `|| exit 1` (`check-gate300.sh`: 5 base {repo-1, hidden_files, /tmp, repo-1/hidden_files, hidden_files/round300-t4} × {DECODE,W1} × {ACTIVE,MEASURING} = 20 đường), trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở **cả 4 đường** hidden_files + repo-1 + repo-1/hidden_files + /tmp, gỡ sạch khi xong/GO; log driver ghi mốc đặt/gỡ). `has_w1` trong mọi script + probe mở rộng đủ 10 đường W1. Tự khai process redirect stdout còn sống khi marker lên: driver nohup (`driver-300-nohup.out`, birth = giây đặt marker D), các probe log/JSON của chính lane — toàn bộ là file P3 trong scan §13; không process redirect nào khác của P3.

## §0. Nền

- **Kit:** copy 27 script `round299-p3` → `round300-p3`, sed 299→300 rồi sửa tay: (1) `flush-pool300.py` tuple thêm lại 299 (…298, 299, 300); (2) `r2p300.py` thêm lại glob `round299-p3`; (3) `final300.py` base N11b n=134 qua đợt 299 (+2 điểm c 2,153, d 2,407; median 2,474, mean 3,174, ĐẠT 122/134 — kiểm lại bằng script trước khi chạy); (4) gate/has_w1 20/10 đường như trên; (5) `decode-scan300.py` cửa 300 (§13, epoch tính từ ISO bằng `datetime`). `node --check` + py_compile + bash -n OK.
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse300/audio-probe-300.mjs` (W1 guard mở rộng, W1_BASES gồm `round300-t4`), `apps/web/src/lib/reverseAudio300P3.test.ts`.
- **Build:** 14:39:16–14:40:00Z **exit=0**, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt 291–299). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio300P3` 9/9), 14:40:05–14:42:10Z. **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke exit=0:** marker 14:42:44Z, JSON done 14:44:47Z, exit 14:45:47Z. First decode **2.614 ms** (flush 2.103, path partial, framesFed 1387) dưới loadPreClick 2,46; records 2.183, `boot.num=307`.
  **S1 = [14:42:44Z, 14:44:47Z] — THEO MARKER.**
- **Chờ W1:** W1 attempt1 mở 14:46:35Z (sau smoke), attempt2/3 nối tiếp; gate BLOCKED ở các lần thử khởi driver 14:54–14:58Z — không ghi gì. Gate sạch 14:58:53Z mới khởi driver.
- **Driver:** bắt đầu 14:58:53Z trên khả năng #307 (`setsid nohup`, BOOT_NUM=307), marker DECODE đặt 1 lần ở cả 4 đường: long OK att1 15:04:10Z; a OK att1 15:10:12Z; b OK att1 15:29:44Z (chờ yên dài); c OK att1 15:38:34Z; d OK att1 15:44:38Z, **GO 15:44:38Z**, gỡ cả 4 marker. Tổng 5/5 pass att1, không supersede/ghi đè JSON nào.
  **G1 = [14:44:47Z, 14:58:53Z] (14m06s, chứa 3 attempt W1 của T4). D = [14:58:53Z, 15:44:38Z] (45m45s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9** (restart 14:39:31Z): early-rate long 9/13 + a 4/7 = **13/20 = 65,0% → SAMPLER300-ON 15:10:18Z** (log T9 `round300-t9/early-rate300.log`); sampler bao b/c/d (conc n=49/49/49). P3 không chạy watcher riêng.
- **Phân tích:** 15:44:50–15:55:42Z, jlive/pf/extract/analyze/drule/r2p/final/clamp-scan/flush-pool/dive exit=0, attempt 1 mọi bước (không W1 mở giữa bước).
- **DECODE scan:** 15:56:18–16:00:07Z, 353.886 file, epoch tính từ ISO bằng `datetime`; stderr trống.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 299 | Đợt 300 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 6, a 5, b 5, c 5, d 6, smoke 3); 0 chuỗi ≥3; playFalse Δ=0 cả hai pha | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 11, a 4, b 7, c 7, d 7, smoke 2); 0 chuỗi ≥3; playFalse Δ=0 cả hai pha mọi pass** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 68,4%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 65,0%; 1 watcher T9; bao b/c/d) | ON 33 → **34 đề xuất** |
| Drift S2 (clusters/raw/kept) | 87/661/599 | **86/617/545 — tốt 3/3 (clusters −1, raw −44, kept −54)** | parent phán |
| N11b | n 134 (median 2,474, mean 3,174, ĐẠT 122/134) | **n 135** (+1 điểm a 2,150; median 2,473, mean 3,167, ĐẠT 123/135) | — |
| J live ph1 | 35/35, 0 trượt | **37/37, 0 trượt** (biên hẹp nhất b 7,685 s) | — |
| J15 | 1.514, phân-biệt-thật 37 | **J15>15 s: 1.540, phân-biệt-thật 37**; J12 1.731/241 | — |
| Clamp (i) | (i)=2 (30 clamp: 28 MEP-TREN-300 + 2 KHAC; replay ph≤270,6 = 22) | **(i)=1 đề xuất** (29 clamp: 28 MEP-TREN-300 + **1 KHAC** long ph1; replay ph≤270,6 = 20) | 0 → **0 GIỮ đề xuất** |
| Re-decode [270,300] | 4/5 nhanh hơn | **5/5 nhanh hơn** (long −1.185, a −434, b −13, c −331, d −240 ms) | — |
| partialFail Δ | 0 | **0** (6/6 file; PFR records 0 theo probe log) | — |
| Demux >900 ms (pool) | 93 | **93 GIỮ** (+0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 27/40 / 35/59 | **27/42 / 38/59** | — |
| DECODE | GIỮ 303 (0 ứng viên ngoài P3/daemon T4+T9) | **ứng viên T4 trong D (§13) — parent phán; GIỮ 303 nếu caveat, tăng nếu tính F** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (mọi cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1** (chờ gate sạch mới khởi driver; §0) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ hai mươi liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass, 0 chuỗi ≥3, playFalse Δ=0 cả hai pha

- **RMS=0 sau tiếng đầu: long 11, a 4, b 7, c 7, d 7, smoke 2** (extract + final + analyze khớp; tổng driver 36 mẫu, 299: 27). First-sound idx: long 178, a 174, b 160, c 146, d 148, smoke 148. (B) chuỗi ≥3: **0 chuỗi** (cặp đôi ở long 1832–1833). `playFalse` Δ: **0 cả ph1 lẫn ph2 ở mọi pass + smoke**. `holdBranchRestart` Δ: 0 mọi pass; `partialFail` Δ: **0 mọi pass** (như 299).
- Decode đầu ph1: long 3.198, a 2.150, b 2.470, c 2.718, d 2.018 ms (smoke 2.614); rebuild max ph1: long 13.061, a 12.553, b 11.678, c 12.576, d 10.775 ms. loadPreClick long 3,07, a 0,62, b 2,28, c 1,24, d 2,80, smoke 2,46. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`) như 291–299; suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — RMS=0 rời rạc vẫn còn ở mọi pass nên (A) không đạt theo thước hiện hành, dù 0 chuỗi ≥3 và playFalse về 0 cả hai pha.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 33 → 34 đề xuất

Early-rate 13/20 = 65,0% (long 9/13, a 4/7), cờ 15:10:18Z bởi watcher T9 duy nhất (restart 14:39:31Z); conc b/c/d n=49/49/49, decode có sampler n=32 (tương quan). Tương quan flush~chromeCpu **r=+0,270 (n=32)** (299: +0,435 n=33); flush~busy +0,168, flush~steal +0,215, flush~iowait +0,125, flush~dstate −0,141, flush~disk-await +0,056 (n=32).

## §10.3 N11b — n 134 → 135 (+1 điểm)

**a TÍNH (0,62; 2,150)**, b KHÔNG (2,28; 2,470), c KHÔNG (1,24; 2,718), d KHÔNG (2,80; 2,018); long không eligible (3,07; 3,198). **n=135, median 2,473, mean 3,167, ĐẠT 123/135** (299: 122/134).

## §10.4 J live / J15

J live ph1 **37/37, 0 trượt**; biên hẹp nhất: b 7,685 s, a 8,568 s, c 7,980 s, d 8,126 s, long 8,192 s. Max decode ph1: long 13.061, a 12.553, b 11.678, c 12.576, d 10.775 ms. **J15>15 s: 1.540 (từ 1.514), phân-biệt-thật 37 (giữ); J12>12 s: 1.731, phân-biệt-thật 241.** Vọt >2×: 356 cặp (11 mới đợt 300: a#1/#6, b#1/#6, c#1/#4, d#1/#5, long#1/#4/#7 — toàn rebuild sau decode nhanh).

## §10.5 Drift S2 — 86/617/545 (299: 87/661/599) — TỐT 3/3

Raw ph1 (FROZEN+MOVING vượt bar): long 180 (172+8), a 107 (99+8), b 105 (101+4), c 138 (135+3), d 87 (81+6). Kept (overBar S2): long 160, a 95, b 103, c 117, d 70. Clusters: long 26, a 17, b 12, c 19, d 12. Raw−kept = 72 mẫu bị lọc lag/stale khỏi over-bar (299: 62). Drift med/p90/max FROZEN: long 0,282/0,496/0,653, a 0,267/0,496/0,750, b 0,175/0,496/0,621, c 0,323/0,528/0,609, d 0,234/0,463/0,631. Clusters −1, raw −44, kept −54 — tốt cả ba số; chuỗi cải thiện là quyền parent phán, P3 chỉ báo số.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, partialFail, Demux

Flush ≥6 s: ph1 **27/42**, mọi pha **38/59**. Pool: 440 file (+10); cold n=417 med 2.223 mean 3.121; rebuild n=2.718 med 5.630 mean 5.536; re-decode n=411 med 1.743 mean 2.386; Pearson flush~load1 +0,136, flush~cpu +0,121 (n=4.579). Demux >900: **+0 mới, pool GIỮ 93**. Clamp **(i)=1 đề xuất** (29 clamp: long 3, a 7, b 4, c 5, d 6, smoke 4 — 28 MEP-TREN-300.x(iii) + **1 KHAC: long ph1 idx 178 ph=299,2 dpc=+1 dpo=+2 dpf=0**; replay ph≤270,6 = 20; chuỗi 0-(i) GIỮ 0 đề xuất theo tiền lệ KHAC = (i), parent phán). Re-decode **5/5 nhanh hơn** (long −1.185, a −434, b −13, c −331, d −240 ms). partialFail Δ tổng **0** ở 6/6 file.

## §10.9 Records / intervals

Records: long 4.676, a 3.203, b 3.236, c 3.288, d 3.260, smoke 2.183. ph1: 3.563/2.070/2.137/2.166/2.125/992. Sample interval med/max/n>100ms: long 24,5/1.350,5/591; a 28,3/1.188,9/355; b 26,4/1.691,1/340; c 21,6/1.232,8/348; d 26,4/1.394,6/338; smoke 18,3/1.263,9/161. playOk ph1 Δ driver 1.009 (long 289, a 177, b 172, c 180, d 191), smoke 81.

## §11. Đối chiếu / nợ cũ

- (q)-299 giao P3-300 "(A) chuỗi 0/clamp (i)=2/drift/DECODE, gate-check `|| exit 1` mọi marker": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần hai mươi, chuỗi GIỮ 0 (§10.1, 0 chuỗi ≥3, playFalse Δ=0 cả hai pha); clamp (i)=1 đề xuất (1 KHAC), chuỗi 0-(i) GIỮ 0 đề xuất (§10.6); drift 86/617/545 tốt 3/3 (§10.5); DECODE §13 (ứng viên T4 trong D, parent phán); mọi ghi qua gate-check 20 đường marker `|| exit 1` cùng lệnh, marker DECODE đặt đủ 4 đường quy định.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=307 cả 6 JSON — kiểm lại boot_id/btime trong JSON khớp boot đo; không reboot nào khác tới lúc nộp.

## §12. Smoke

Marker 14:42:44Z, JSON 14:44:47Z, exit 14:45:47Z. First decode 2.614 ms (flush 2.103/2.614, path partial) dưới loadPreClick 2,46. Records 2.183, ph1 992, first-sound idx 148, (A) smoke 2 RMS=0 sau tiếng đầu.

## §13. DECODE — ứng viên T4 trong D; parent phán GIỮ 303 hay tính F

- **Cửa:** S1 [14:42:44Z, 14:44:47Z] theo marker, G1 [14:44:47Z, 14:58:53Z] 14m06s (chứa 3 attempt W1 của T4 — 84 file trong G1, phần lớn file T4 của attempt W1, ngoài cửa DECODE), D [14:58:53Z, 15:44:38Z] 45m45s, GO 15:44:38Z. Scan 353.886 file lúc 15:56:18Z; stderr trống.
- **S1: 2 file, toàn P3** (smoke log + smoke JSON). **D: 23 file** = 16 P3 (driver log/nohup, long/a/b/c/d log + JSON, SAMPLER300-ON, conc b/c/d) + **2 daemon-append ứng viên** (`round300-t4/monitor-300.out.log` birth 14:38:19Z mtime 15:20:25Z; `round300-t9/early-rate300.log` birth 14:39:31Z mtime 15:10:18Z — birth trước S1, họ daemon-append, tiền lệ các đợt trước 0 F; parent quyết) + **5 file T4 birth trong D**: `round300-t4/analyze-t4-attempt3-172c9691-labellag.txt` birth=mtime 14:59:04Z, `analyze-t4-attempt3-172c9691-skiplatest.txt` 15:14:13Z, `analyze-t4-attempt3-172c9691-lag5.txt` 15:29:22Z, `analyze-t4-attempt3-172c9691-tickcost.txt` 15:44:23Z, `decode-windows-300.txt` birth 15:20:05Z mtime 15:44:59Z (mtime sau GO 21 s). P3 không rõ các file analyze-t4 này do lane ghi tay hay daemon/script nền của T4 ghi — **báo ứng viên, parent/T4 đối chiếu tự khai và phán F/caveat; DECODE GIỮ 303 chỉ nếu caveat**. Repo-1 đổi trong mọi cửa: **0 file**. dist: 0.
- Lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Reboot:** khả năng #126 (#306→#307) btime 14:35:08Z, **43 s trước khi đợt mở**; mọi số đo nộp trên #307. Không reboot nào khác tới lúc nộp (boot_id kiểm trực tiếp 16:00Z không đổi). Parent/T01 phán số thứ tự.
- **Tự kiểm mtime file P3 so với W1:** smoke xong trước W1 attempt1 (14:46:35Z); driver chỉ khởi khi gate sạch 14:58:53Z sau cả 3 attempt W1; phân tích attempt 1 mọi bước, không W1 mở giữa. Mọi output P3 ngoài cửa W1 và ngoài DECODE (trừ file đo của chính lane trong cửa DECODE theo quy trình). **Ứng viên tự báo: không có** (clone kit/build/suite/AB đều trước S1, gate CLEAR; py_compile sinh `__pycache__` trong kit trước S1). Parent/T4 kiểm mtime LIMITS/.done/paths đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round300-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND300_P3_LIMITS.md`, `benchmarks/reverse300/audio-probe-300.mjs`, `apps/web/src/lib/reverseAudio300P3.test.ts`.
- `.done`: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round300-p3/P3_LIMITS.md.done` + `~/workspace/repo-1/docs/PHASE9_ROUND300_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối). LIMITS ở cả hai nơi, nội dung giống hệt.
