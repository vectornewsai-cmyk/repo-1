# PHASE9_ROUND293_P3_LIMITS.md

**Lane P3 — (A) / drift / sampler v2 / DECODE. Đợt 293.**
Đợt mở 14:35:51Z 13/12/2026 (21:35:51 +07); FREEZE 16:35Z; hạn cứng 17:35Z.
Boot mở đợt khả năng **#293** (uptime -s 14:35:08Z, boot_id `002c376c-8ae0-4905-9939-3da91723111d`, btime 1797172508 — reboot 43 s trước khi đợt mở, sau boot #292 cuối đợt 292; parent/T01 phán số thứ tự). Không reboot giữa đợt tới lúc nộp (kiểm trực tiếp lúc nộp: boot không đổi).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round293-p3/`.
Neo: aggregate đợt 292 `docs/PHASE9_ROUND292_LIMITS.md` §9+§14.2(k)(n)(q); P3-292 LIMITS. DECODE neo **303** (ứng viên P4-292 phán caveat flush 0 F), (A) chuỗi **0** (không đạt 12 lần), clamp (i)=1 chuỗi 0, drift S2 292 = 127/1.068/871.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-293-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check mọi đường marker cùng lệnh (`check-gate293.sh`, 8 marker gồm /tmp + repo-1 + hidden_files + round293-t4) `|| exit 1`, trừ marker DECODE của chính lane theo quy trình (smoke/driver đặt ở HF + repo-1 + /tmp, gỡ khi xong); analysis output giữ trong biến, chỉ ghi khi gate sạch sau bước.

## §0. Nền

- **Kit:** copy 26 script `round292-p3` → `round293-p3`, sed 292→293 rồi sửa tay các bẫy: (1) `flush-pool293.py` tuple thêm lại 292 (…291, 292, 293); (2) `r2p293.py` thêm lại glob `round292-p3`; (3) `final293.py` N11b base n=125 qua đợt 292 (+1 điểm đợt 292: d 5,308; median 2,473, mean 2,882, ĐẠT 115/125 — kiểm lại bằng script khớp); nhãn legacy "decode 285" trong flush-pool giữ nguyên như các đợt trước (số liệu là của đợt hiện tại).
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse293/audio-probe-293.mjs`, `apps/web/src/lib/reverseAudio293P3.test.ts` (chỉ đổi ref đợt). `node --check` + py_compile + bash -n OK.
- **Build:** att1 14:37:39–14:39:07Z **exit=0**, bundle **GIỮ `index-Dv4FYc5Y.js`**, md5 `42d07fbf09c5054e2bd685b06d8590fe`, 1.863.604 B (giống hệt bundle đợt 291/292). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio293P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 14:41:33Z, JSON done 14:43:41Z, exit 14:44:41Z. First decode **3.147 ms** (flush 2.712, demux 285) dưới loadPreClick 5,01/2,00/0,92; records 2.152, `boot.num=293` đúng.
  **S1 = [14:41:33Z, 14:43:41Z] — THEO MARKER.**
- **Driver:** bắt đầu 14:44:51Z trên khả năng #293 (`setsid nohup`, BOOT_NUM=293), marker DECODE đặt 1 lần ở HF + repo-1 + /tmp, gỡ khi toàn bộ driver xong: long OK att1 14:50:05Z; a OK att1 14:55:20Z; b OK att1 15:00:24Z; c OK att1 15:07:13Z; d OK att1 15:13:07Z, **GO 15:13:07Z**, gỡ cả 3 marker. Tổng 5/5 pass att1, không supersede/ghi đè, không reboot giữa cửa. Pass a/b/c/d chờ máy rảnh (load1<1,2 và load5<2,0) trước khi chạy như tiền lệ.
  **G1 = [14:43:41Z, 14:44:51Z] (70 s). D1 = [14:44:51Z, 15:13:07Z] (28m16s).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 9/13 + a 2/7 = **11/20 = 55,0% → SAMPLER293-ON 14:55:32Z** (log T9 `round293-t9/early-rate293.log`); sampler bao b/c/d (conc n=49/49/50). P3 không chạy watcher riêng.
- **Phân tích:** 15:13:43–15:23:02Z, mọi bước exit=0 attempt 1, output chỉ ghi khi gate sạch sau bước; W1 chưa mở tới lúc phân tích xong (gate sạch suốt).
- **DECODE scan:** 15:23:10–15:25:55Z, 331.016 file (quét lại 15:25:59–15:26:12Z, 331.114 file, cùng kết quả S1/G1/D1 — lần quét đầu output stdout ghi đè file out của chính script, quét lại để lấy chi tiết; không ảnh hưởng cửa đo); epoch tính từ ISO bằng `datetime`. stderr có dòng stat không thấy file (file biến mất giữa lúc quét, không phải ứng viên trong cửa).

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 292 | Đợt 293 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 9, b 10, c 6, d 8, smoke 1) | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 9, a 3, b 10, c 8, d 4, smoke 3)** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 78,9%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 55,0%; 1 watcher T9; bao b/c/d) | ON 26 → **27 đề xuất** |
| Drift S2 (clusters/raw/kept) | 127/1.068/871 | **73/559/423 — tốt hơn cả 3** | cải thiện 0 → **1 đề xuất** |
| N11b | n 125 (median 2,473, mean 2,882, ĐẠT 115/125) | **n 126** (+1: c 4,346; median 2,474, mean 2,893, ĐẠT 116/126) | — |
| J live ph1 | 33/33 | **38/38, 0 trượt** (biên hẹp nhất a 6,001 s) | — |
| J15 | 1.340, phân-biệt-thật 32 | **J15>15 s: 1.369, phân-biệt-thật 32**; J12 1.557/203 | — |
| Clamp (i) | 1 (15 clamp: 14 MEP + 1 KHAC) | **(i)=0 đề xuất** (26 clamp: 26 MEP-TREN-300.x(iii) + 0 KHAC; replay ph≤270,6 = 22) | 0 → **1 đề xuất** |
| Re-decode [270,300] | 3/5 nhanh hơn | **3/5 nhanh hơn** (a/c/d −452/−2.537/−636 ms; long/b +304/+37 ms) | — |
| PFR | 0 | **0** (6/6 file; 20.072 records) | — |
| Demux >900 ms (pool) | 90 | **90 GIỮ** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 30/38 / 42/56 | **28/43 / 38/61** | — |
| DECODE | GIỮ 303 (0 F, ứng viên P4 caveat) | **1 ứng viên trong S1 của lane khác (P1 bench out, §13) — parent phán; nếu tính F thì 303 → 304** | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** (cả 3 cửa theo scan) | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở tới lúc phân tích/scan xong 15:26Z) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ mười ba liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass

- **RMS=0 sau tiếng đầu: long 9, a 3, b 10, c 8, d 4, smoke 3** (extract + final + analyze khớp; tổng driver 34 mẫu, 292: 45). First-sound idx: long 135, a 127, b 149, c 158, d 144, smoke 125. (B) chuỗi ≥3: **b 1 chuỗi (1261–1263, 3 mẫu)**, còn lại 0 (cặp 2 mẫu: b 1818–1819, c 383–384/937–938). `playFalse` Δ=0 mọi pass cả 2 pha (pf293/extract293 — khác đợt 292 ph1 b=3, ph2 a=6/b=2); `holdBranchRestart`/`partialFail` Δ=0 mọi pass, cả 2 pha.
- Khoảng mẫu median 21,8–26,2 ms ở long/a/b/c/d, smoke 16,5; max 1.189,6–2.127,1 ms; n>100 ms 309–564/pass; flush ≥6 s ph1 28/43 (early-rate 55,0%); loadPreClick long 1,61, a 2,12, b 1,30, c 1,09, d 1,57, smoke 5,01. **Bundle giữ nguyên** Dv4FYc5Y (md5 `42d07fbf…`, build att1) như 291/292; drift tốt hơn cả 3 (§10.5), (A) có ở mọi pass + smoke, suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — không tự kết luận hồi quy code hay nền tải.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 26 → 27 đề xuất

Early-rate 11/20 = 55,0% (long 9/13, a 2/7), cờ 14:55:32Z bởi watcher T9 duy nhất; conc b/c/d n=49/49/50, decode có sampler n=33 (tương quan). Tương quan flush~chromeCpu **r=+0,104 (n=33)** (292: −0,229 n=30); flush~busy +0,431, flush~iowait +0,351, flush~steal +0,356, flush~disk-await +0,099 (n=33).

## §10.3 N11b — n 125 → 126

c **TÍNH** (loadPreClick 1,09; 4,346 ms — dưới ngưỡng ĐẠT 5 s nên ĐẠT tăng 115→116), a KHÔNG (2,12; 2,266), b KHÔNG (1,30; 2,193), d KHÔNG (1,57; 3,314); long không eligible (1,61; 2,387). **n=126, median 2,474, mean 2,893, ĐẠT 116/126.**

## §10.4 J live / J15

J live ph1 **38/38, 0 trượt**; biên hẹp nhất a 6,001 s (rebuild #4 decode 8,999 s, preload 15 s). Max decode ph1: long 12,433, a 12,162, b 13,769, c 11,899, d 13,387 s. **J15>15 s: 1.369 (từ 1.340), phân-biệt-thật 32 (giữ); J12>12 s: 1.557, phân-biệt-thật 203.** Vọt >2×: 301 cặp (8 mới đợt 293). D12 6/2.562, D15 4/2.562, D18 2/2.562 (không mới); K8 96/2.562 (+3: a/b/long-293 rebuild#1).

## §10.5 Drift S2 — 73/559/423 (292: 127/1.068/871) — TỐT HƠN CẢ 3

Raw ph1 (FROZEN+MOVING): long 154 (139+15), a 176 (174+2), b 41 (38+3), c 94 (91+3), d 94 (88+6). Kept (overBar S2): long 91, a 136, b 28, c 87, d 81. Clusters: long 22, a 18, b 5, c 14, d 14. Raw−kept = 136 mẫu bị lọc lag/stale khỏi over-bar (292: 197). Drift med/p90/max FROZEN: long 0,267/0,482/0,618, a 0,334/0,530/0,688, b 0,267/0,430/0,588, c 0,299/0,482/0,607, d 0,290/0,480/0,639. Clusters −54, raw −509, kept −448 — tốt trọn cả 3, chuỗi cải thiện 0 → 1 đề xuất, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **28/43**, mọi pha **38/61**. Pool: 400 file (+5); cold n=382 med 2.220 mean 2.972; rebuild n=2.478 med 5.421 mean 5.416; re-decode n=377 med 1.779; ph1 n=2.860 med 4.352. Pearson flush~load1 +0,166, flush~cpu +0,168 (n=4.185). Demux >900: **0 mới, pool GIỮ 90**. Clamp **(i)=0 đề xuất** (26 clamp: a 4, b 8, c 1, d 0, long 7, smoke 6 — 26 MEP-TREN-300.x(iii) + **0 KHAC**; replay ph≤270,6 = 22; chuỗi 0-(i) 0 → 1 đề xuất, parent phán). Re-decode **3/5 nhanh hơn** (long **+304 ms**, a −452, b **+37**, c −2.537, d −636). PFR 0 ở 6/6 file, tổng 20.072 records (driver 17.920 + smoke 2.152).

## §10.9 Records / intervals

Records: long 4.720, a 3.352, b 3.353, c 3.293, d 3.202, smoke 2.152. ph1: 3.636/2.204/2.150/2.140/2.105/1.008. Sample interval med/max/n>100ms: long 25,3/1.383,2/564; a 21,8/1.556,2/309; b 23,1/1.835,1/341; c 22,1/1.189,6/347; d 26,2/2.127,1/334; smoke 16,5/1.646,6/136. playOk ph1 Δ driver 1.026 (long 293, a 181, b 190, c 180, d 182), smoke 74.

## §11. Đối chiếu / nợ cũ

- (q)-292 giao P3-293 "(A) chuỗi 0/clamp (i)=1/drift/DECODE": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần mười ba, chuỗi GIỮ 0 (§10.1); clamp (i)=0 đề xuất, chuỗi 0 → 1 đề xuất (§10.6); drift 73/559/423 tốt hơn cả 3; DECODE §13 (1 ứng viên lane khác trong S1); mọi ghi qua gate-check mọi đường marker `|| exit 1` cùng lệnh.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=293 cả 6 file — kiểm lại boot_id/btime lúc nộp: boot hiện tại 002c376c từ 14:35:08Z, không reboot giữa cửa.

## §12. Smoke (S1, att1)

Marker 14:41:33Z, JSON 14:43:41Z, exit 14:44:41Z. First decode 3.147 ms (flush 2.712/3.147) dưới loadPreClick 5,01. Records 2.152, ph1 1.008, first-sound idx 125, (A) smoke 3 RMS=0 sau tiếng đầu.

## §13. DECODE — 1 ứng viên lane khác trong S1; parent quyết FINAL

- **Cửa:** S1 [14:41:33Z, 14:43:41Z] theo marker, G1 [14:43:41Z, 14:44:51Z] (70 s), D1 [14:44:51Z, 15:13:07Z] (28m16s, GO 15:13:07Z, 5/5 att1). Scan 331.114 file (quét lại); stderr có dòng stat file biến mất giữa quét (ngoài cửa).
- **S1: 3 file** = 2 P3 (smoke log + smoke JSON) + **1 ứng viên P1**: `round293-p1/bench-293b-out.txt` birth 14:39:09Z (trước marker 144 s), **mtime 14:41:50Z — 17 s SAU khi marker DECODE đặt 14:41:33Z**. P3 báo cáo ứng viên, không tự gán F cho lane khác; parent/T4 đối chiếu tự khai P1 (ghi tiếp vào file đã mở trước marker hay ghi mới trong cửa) rồi phán — nếu tính F thì DECODE 303 → 304, nếu caveat flush thì GIỮ 303 (tiền lệ ứng viên P4-292).
- **G1: 5 file, toàn P3. D1: 17 file** = 16 P3 (driver/long/a/b/c/d log + 5 JSON + SAMPLER293-ON + conc b/c/d + nohup) + **1 daemon T9**: `round293-t9/early-rate293.log` mtime 14:55:32Z (watcher sampler duy nhất ghi cờ early-rate — họ daemon-append, tiền lệ các đợt trước 0 F; parent quyết). Repo-1 đổi trong mọi cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong S1/G1/D1 theo scan birth/mtime — lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Reboot:** khả năng #112 (#292→#293) 14:35:08Z **trước khi đợt mở** (14:35:51Z); không reboot giữa cửa DECODE. Parent/T01 phán số thứ tự.
- **Tự kiểm mtime file P3 so với W1:** GO 15:13:07Z; W1 chưa mở tới lúc phân tích (15:13:43–15:23:02Z) + scan (xong 15:26:12Z) kết thúc, gate sạch suốt; mọi output P3 ngoài cửa W1 và ngoài DECODE. **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round293-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND293_P3_LIMITS.md`, `benchmarks/reverse293/audio-probe-293.mjs`, `apps/web/src/lib/reverseAudio293P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND293_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
