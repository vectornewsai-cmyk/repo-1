# PHASE9_ROUND271_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / DECODE. Đợt 271.**
Đợt mở 14:35:51Z = 21:35:51 +07 10/12/2026; hạn cứng 17:35:51Z (00:35:51 +07 11/12); FREEZE ~16:35:51Z.
Boot **#253** (btime 1796913106 = 14:31:46Z, boot_id `ce8080be-2d4a-4c26-98f1-917a37bf4c2a`, reboot #72).
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round271-p3/`.
Neo: aggregate đợt 270 `docs/PHASE9_ROUND270_LIMITS.md` (98.333 B, md5 `d200b925`), §14.2 parent — đã đọc trực tiếp trên đĩa.
Tất cả giờ trong file này là UTC, trừ khi ghi rõ +07. Số đo thật, có nguồn; F tự báo dạng `F-271-P3-n`.

## §0. Nền

- **Kit:** copy `round270-p3` → `round271-p3`, xóa dữ liệu 270, đổi tên + sed nội dung 270→271. Sửa sed làm hỏng hằng domain: khôi phục cửa re-decode `[270,300]` trong `analyze271.py`/`r2p271.py` và các hằng clamp 270.53/270.54/270.5333/270.6 trong `clamp-scan271.py` (đối chiếu diff với kit 270).
- **Sửa vĩnh viễn lỗi range (đính chính (p)(21)-270):** `drule271.py` + `final271.py` dùng `range(208, 272)` (bao đúng 271); `flush-pool271.py` tuple khôi phục `..., 269, 270, 271)` (sed đã làm rớt 270); `r2p271.py` khôi phục dòng glob round270 (sed đã ghi đè bằng 271); `final271.py` cập nhật base N11b lên n=89 (thêm điểm 5,062). **Pool pre-check trước khi có dữ liệu mới: 290 file / 1.765 rebuild — khớp đúng pool 270.**
- **Repo file tạo trước S1** (gate CLEAR mỗi lần): `benchmarks/reverse271/audio-probe-271.mjs` (chỉ đổi ref đợt; giữ poll 270 ms, cửa [270,300], ruler slopes) và `apps/web/src/lib/reverseAudio271P3.test.ts` (chỉ đổi ref đợt; giữ hằng domain 270.5333/270.6/270.5/270.8333). `node --check` OK. `ab-nofix271.ts` cập nhật test/wiring 271, giữ 270.6/270.5333.
- **Build:** `npm run build` exit=0, 29,61 s; bundle byte-identical `index-DSS_eF7i.js`, md5 `2fd52e1706bd350bf65c1642c08ed715`, 1.861.653 B.
- **Suite:** **148/148 PASS, 0 bad** (18 file; `reverseAudio271P3` 9/9). **AB-NOFIX: PASS** — wiring pre-fix tái hiện đúng signature hit-241.
- **Smoke (S1):** marker 14:51:12Z, JSON done 14:53:28Z, script exit 14:54:26Z, exit=0, att1, trên #253. JSON smoke: 2.047 record (recCount 2.046, len=recCount+1), first decode 4.388 ms, loadPreClick 4,70.
  **S1 = [14:51:12Z, 14:53:28Z] = [1796914272, 1796914408].**
- **Driver (D1a):** chạy 14:55:44Z, GO 15:32:33Z, **5/5 OK att1**, single driver trên #253, không reboot. long OK 15:01:03, a OK 15:11:46, b OK 15:17:15, c OK 15:25:02, d OK 15:32:33. Marker xóa (cả hai dòng GO cùng giây, như 270).
  **G1 = [14:53:28Z, 14:55:44Z] = [1796914408, 1796914544] (136 s).**
  **D1a = [14:55:44Z, 15:32:33Z] = [1796914544, 1796916753].**
- **Phân tích:** `run-analysis271.sh` rc=0, 15:36:53–15:46:41Z, mọi bước exit=0 (jlive, pf, extract, analyze, drule, r2p, final, clamp-scan, flush-pool, dive ×5). Không có W1 interruption nào được log.
- **Sự cố watcher (xem §14, F-271-P3-1):** watcher early-rate đầu (chạy 14:55:52, pid 26060) chết lặng — nghi do session exec chạy launcher lỗi `output_drain_timeout` (launcher shell pid 25878 còn sống; `run-all271.sh` pid 25881 sống sót). Khởi động lại bằng `setsid nohup` lúc 15:20:54Z; tìm thấy "normal-a OK"; chạy `early-rate271.py`: **long 10/11 + a 4/6 = 14/17 = 82,4% → QUYẾT: CHẠY sampler v2**, tạo `SAMPLER271-ON` 15:20:54Z. **Hậu quả: sampler lỡ pass b** (b chạy 15:11–15:17, trước cờ); c có sampler (`conc271-c.log`, 49 dòng, từ 15:21:03Z), d có sampler (`conc271-d.log`).
- **DECODE scan:** chạy 15:33:13–15:35:08Z (2m35s sau GO), 262.541 file.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 270 | Đợt 271 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT (long 61 mẫu RMS=0, 1,75 s) | **ĐẠT** — 0 RMS=0 sau tiếng đầu ở cả 6 pass | 0 → **1** |
| Sampler v2 | CHẠY (ON 3→4) | **CHẠY** (early-rate 14/17 = 82,4%) | ON 4 → **5** |
| Drift S2 (clusters/raw/kept) | 99/713/694 | 95/812/692 — MIXED (raw tệ hơn, kept/clusters tốt hơn) | cải thiện **GIỮ 0** |
| N11b | n 89 (median 2,395, mean 3,015, ĐẠT 80/89) | **GIỮ 89** — 0 điểm mới | — |
| J live ph1 | 32/33 (1 trượt: long #9) | **33/33, 0 trượt** | — |
| J15 | 1/1.765 (trượt đầu trong pool) | **1/1.798** — cùng 1 trượt (270-long #9), biên 0,318 s KHÔNG ĐỔI lần thứ 35 | — |
| Clamp (i) | 0, chuỗi 0-(i) 3→4 | **0** | 0-(i) 4 → **5** |
| Re-decode [270,300] | 194/255 | **196/260** (2/5 nhanh hơn) | — |
| PFR | 0/387 | **0/393** | — |
| Demux >900 ms (pool) | 87 | **89** (+2, cả hai long rebuild ph1) | — |
| Flush ≥6 s ph1 / mọi pha | 31/38 / 41/59 | **31/38 / 42/56** | — |
| DECODE | 219 → 270 (51 F) | **270 → 291 (21 F)** = S1 19 + G1 1 + D1a 1 | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **3 file** (preview.tsx S1, T1 LIMITS S1, P1 LIMITS G1) | — |
| Yên #135 (góc P3) | #134 0 lượt hợp lệ | poller T4 alive poll #93 (15:55:09Z), **0 attempt**, gate chưa mở; POSTBOOT #253 PASS; FINAL do T4/T5 phán | 0-lượt-hợp-lệ 5 → 6 nếu T4 xác nhận 0 attempt tới 17:00Z |

## §2. Yên #135 (góc P3, tới lúc đóng 15:56Z — T4 phán FINAL)

- **T4 poller còn sống:** poll #93 lúc 15:55:09Z; 179 dòng `poll #` trong `round271-t4/poll-t4.log`, 95 số poll riêng biệt (#1–#95). Checkpoint `~/.cache/vcut-t4-checkpoints/round271-t4-log-checkpoint.log` 44.176 B, md5 `448d949dea8625740384490529a0a0da`, 181 dòng, cùng 95 số poll — **0 mất, 0 trùng số**.
- **Gate A chưa mở:** poll #93: load1=7,20 load5=4,64, RAMavail=761 MB, blockers=4 (comm-based, legacy=9), lock T8 round271 (pid 51558, port 5490). **0 attempt** — không có file run-attempt/classb/marker nào; grep `CUA YEN MO` 0 dòng. Poller deadline 17:00:00Z.
- **POSTBOOT #253 = PASS:** cờ `round271-t56/POSTBOOT_PASS-ce8080be` 1.379 B, md5 `f4461fdc08dbf97800add351a599aa89`, mtime 15:35:55Z (3m22s sau GO); `t5flag=PASS` trong poller; poll0 mtime 14:50:38Z, poll2 mtime 15:34:08Z, md5 poll0 = poll2 = `5eb27311cf2544fc2c411fc954d16199` (byte-identical). T56 còn `POSTBOOT_FINAL` cho #251 (`0a46ad2b`) và #252 (`39eb89b3`) — FINAL do T5/T56 phán.
- **W1:** không có `W1-ACTIVE` ở bất kỳ vị trí nào (repo-1, hidden_files, round271-t4) lúc đóng.
- **Đề xuất P3:** P3' GIỮ 82; chuỗi 0-lượt-hợp-lệ 5 → 6 nếu T4 xác nhận 0 attempt tới 17:00Z.

## §10.1 (A) — ĐẠT

- **0 mẫu RMS=0 sau tiếng đầu ở cả 6 pass** (long/a/b/c/d/smoke). Kiểm độc lập bằng Python heredoc đọc trực tiếp JSON (không qua `analyze271.py`): first-sound idx ph1 long 415, a 224, b 158, c 174, d 237, smoke 195; chuỗi 0 dài nhất sau tiếng đầu = 0 mọi pass. `playFalse` Δ=0 và `holdBranchRestart` Δ=0 mọi pass (`pf271-out.txt`); `partialFail`=0.
- **Chuỗi (A) sạch: 0 → 1** — đợt đầu tiên sạch sau khi 270 gãy (long 61 mẫu, 1,75 s).
- **Vùng ph 290–291 (ph1):** driver 1.021 mẫu (long 267, a 195, b 194, c 171, d 194); RMS=0: long **106 — TẤT CẢ trước tiếng đầu** (idx lớn nhất 414 < fs 415); a/b/c/d 0. Smoke 223 mẫu, 0 RMS=0 (270: 112 — tất cả trước tiếng đầu).

## §10.2 Sampler v2 — CHẠY, chuỗi ON 4 → 5

- Early-rate 14/17 = 82,4% (long 10/11, a 4/6); `SAMPLER271-ON` tạo 15:20:54Z.
- **Caveat (F-271-P3-1):** watcher chết → sampler lỡ pass b. conc: long n=0, a n=0, b n=0, c n=48, d n=48; decode 271 có sampler n=56.
- Tương quan flush~chromeCpu: **r=+0,298 (n=22)** — dương lần thứ 2 liên tiếp (270: +0,263, n=34; 269: −0,209). flush~nodeCpu r=+0,580, flush~busy r=−0,521 (n=22).

## §10.3 N11b — GIỮ 89 (0 điểm mới)

- Tất cả 4 pass loadPreClick > 1,2 nên không đủ điều kiện: a 3,53; b 3,10; c 3,02; d 3,90.
- First decode: a 3.638 ms, b 4.011 ms, c 3.478 ms, d 5.324 ms; long 20.337 ms (loadPreClick 3,81, không đủ điều kiện). Long first flush 19.538 ms — rất chậm dưới tải (load1 6,73 lúc first decode).
- **n GIỮ 89, median 2,395, mean 3,015, ĐẠT 80/89** (không đổi). `final271.py` base list n=89 khớp `final270-out.txt` (median 2,395, mean 3,015, ĐẠT 80/89) — kiểm bằng chính script cuối, không chép tay.

## §10.4 J live / J15

- **J live ph1: 33/33, 0 trượt** (270: 32/33). Biên hẹp nhất: long 5,708 s (rebuild #2 decode 19.292 ms vs preload 25 s), a 6,987 s (#1 8.013 vs 15), b 5,851 s (#1 9.149 vs 15), c 6,776 s (#1 8.224 vs 15), d 7,271 s (#1 9.701 vs 16,972). Max decode ph1: long 20.337, a 12.505, b 13.695, c 13.014, d 13.549 (s). Smoke ph1 n=1 (rebuild #1 8.753 ms, preload 25 s — không tính vào 33).
- **J15: 1/1.798 — cùng 1 trượt duy nhất (270-long #9, 24,561 s), KHÔNG có trượt mới trong 271. Biên 0,318 s KHÔNG ĐỔI lần thứ 35.** Pool 295 file / 1.798 rebuild (+5/+33 so với 270 — range fix đã hoạt động).
- D12 5/1.798 GIỮ, D15 3/1.798 GIỮ, D18 1/1.798 GIỮ (tất cả 270-long #9). K8 21/1.798 (từ 19; +2 mới: 271-b #1 9,149 s, 271-c #1 8,224 s — cả hai rebuild #1, điểm yếu đã biết của K8 với hist 1 mẫu). H2 908/1.798 (50,5%), H3 484/1.798 (26,9%). Cả 33 rebuild mới "đủ cả 3" D12/H3/H2 (270: 31/33).
- J15>15 s: 790 (từ 761, +29), true-distinct 13 (từ 8, +5: long rebuild #1–#5, decode 18,901/19,292/17,284/15,879/16,995 s > 15 s với preload J15 25,000 s). J12>12 s: 958 (từ 928, +30), true-distinct 87 (từ 63, +24).
- **Vọt >2×: 119 cặp** (từ 115); 4 mới trong 271: a #1 2,20× (3,638→8,013 s), a #4 2,24× (3,521→7,886 s), b #1 2,28× (4,011→9,149 s), c #1 2,36× (3,478→8,224 s). >3×: 13 GIỮ (0 mới), >4×: 4 GIỮ, >7,5×: 1 GIỮ (270-long #9, 8,43× — max pool không đổi).

## §10.5 Drift S2 — MIXED: clusters/raw/kept = 95/812/692 (270: 99/713/694)

- Raw +99 (tệ hơn), kept −2 (tốt hơn), clusters −4 (tốt hơn). **Chuỗi cải thiện GIỮ 0** (không cải thiện toàn diện).
- Raw ph1-only (FROZEN+MOVING, từ `analyze271-out.txt`): long 336 (322+14), a 92 (88+4), b 110 (106+4), c 124 (113+11), d 150 (143+7); smoke 52 (47+5).
- Kept (overBar S2 / clusters JSON `n`): long 248, a 89, b 95, c 114, d 146. Clusters: long 34, a 12, b 15, c 15, d 19.
- So với 270 theo pass — long tệ hơn hẳn (raw 163→336, kept 159→248), a tốt hơn (raw 162→92, kept 159→89), b tốt hơn (raw 167→110, kept 161→95), c tốt hơn (raw 144→124, kept 141→114), d tệ hơn (raw 77→150, kept 74→146).
- **Lag filter loại 120 mẫu over-bar** (long 88, a 3, b 15, c 10, d 4) — 270 chỉ loại 19. Long chiếm 88/120. Dive S2 kept/stale/lag: long 2900/120/162, a 1889/37/65, b 1963/54/77, c 1933/49/83, d 1893/48/78; tổng mẫu lag 465 (270: 447).
- Drift med/p90/max (analyze, ph1): long FROZEN n=2317 0,282/0,540/1,410, MOVING n=745 0,091/0,254/1,744; a FROZEN n=1253 0,234/0,463/0,640, MOVING n=701 0,088/0,194/1,085; b FROZEN n=1414 0,313/0,496/0,655, MOVING n=626 0,095/0,230/0,592; c FROZEN n=1365 0,261/0,496/0,861, MOVING n=651 0,096/0,233/1,102; d FROZEN n=1347 0,256/0,530/0,621, MOVING n=624 0,097/0,223/0,696; smoke FROZEN n=582 0,323/0,463/0,574, MOVING n=242 0,115/0,263/0,793.

## §10.6 Flush

- **Flush ≥6 s: ph1 31/38 (GIỮ y 270), mọi pha 42/56** (270: 41/59).
- Flush-pool: 290 file (+5); cold n=272 med 2,418 mean 3,173 max 19,538; rebuild n=1.714 med 3,564 mean 4,623 max 23,697; re-decode n=267 med 1,988 mean 2,472 max 11,486; mọi ph1 n=1.986 med 3,290 mean 4,424 max 23,697.
- Pearson flush~load1mean +0,231, flush~cpumean +0,333 (n=2.898). flush/decode med 0,85 mean 0,85 (n=2.898).
- **Demux >900 ms: 2 sự kiện mới → pool 87 → 89.** Cả hai long rebuild ph1: 1.485 ms và 1.089 ms (`flush-pool271-out.txt` kết thúc bằng 2 entry 271 này).

## §10.7 Clamp

- **(i)=0, chuỗi 0-(i) 4 → 5.** Tổng 22 bước (a 5, b 3, c 4, d 6, long 3, smoke 1). ph1 driver Δ: a 2, b 1, c 2, d 2, long 0 = 7 bước, tất cả MEP-TREN-300.x(iii). Chỉ 1 sự kiện KHAC: a ph2 idx 2538 (ph 300,0667, dưới (iii) 300,1 đúng 0,033). Replay ph≤270,6 = 0 mọi nơi (c-ph2 idx 3295 của 270 đã hết). CountersEnd playClamped: long 3, a 6, b 3, c 4, d 7, smoke 1 (toàn file; ph1 Δ khớp clamp-scan).

## §10.8 Re-decode / PFR / Demux

- **Re-decode [270,300]: 2/5 nhanh hơn → tích lũy 194/255 → 196/260.** long −17.530 ms (20.337→2.807), d −2.053 ms (5.324→3.271); a +178 ms CHẬM HƠN (3.638→3.816), b +1.276 ms CHẬM HƠN (4.011→5.287), c +257 ms CHẬM HƠN (3.478→3.735).
- **PFR: 0/393** (387+6; 0 rec có pfr ở cả 6 file, `pfr=null` xuyên suốt — 6/6 dòng `PFR: 0 rec` trong `analyze271-out.txt`).
- Demux: xem §10.6 — pool 89.

## §10.9 Records / playOk / schedule-ahead / THO

- **Records:** driver long 4.679 (recCount 4.679, len=recCount), a 3.456/3.455 (+1), b 3.346/3.345 (+1), c 3.339/3.338 (+1), d 3.344/3.343 (+1); smoke 2.047/2.046 (+1). Tổng driver 18.164 + smoke 2.047 = **20.211** (270: 20.537). ph1: long 3.477, a 2.178, b 2.197, c 2.190, d 2.208, smoke 1.019.
- **playOk:** ph1 Δ driver 923 (long 262, a 163, b 168, c 159, d 171), smoke 76; ph2 Δ driver 401 (long 79, a 80, b 74, c 78, d 90), smoke 57. Whole-file countersEnd: long 341, a 243, b 242, c 237, d 261, smoke 133.
- **Schedule-ahead countersEnd:** loopAheadScheduled long 444/a 305/b 307/c 308/d 322 (driver 1.686), smoke 168; loopAheadAdopted long 103/a 62/b 65/c 71/d 61 (driver 362), smoke 35. (270: driver 1.706/373, smoke 132/39.)
- **Sample intervals ph1 (t, ms):** long med 17,5 max 1.616,0 n>100ms 574; a 17,6/900,7/340; b 16,7/560,9/377; c 16,4/1.316,1/350; d 15,7/720,0/379; smoke 15,9/1.071,1/159. Max gaps tệ hơn ở long (1.616 vs 802,5 ở 270) và c (1.316,1 vs 909,4); **tất cả max gaps SOUNDING (rms>0,3)**. Long gap lớn nhất idx 1132: 1.616 ms, ctxT nhảy 0,900 s (vòng lấy mẫu đói, không phải lỗ im lặng).
- **Tick drought:** 0 khoang ctxT ≥300 ms và 0 ≥100 ms ở mọi pass (phương pháp frozen-ctxT-run). Số khoang tick=0 (analyze): long 760, a 484, b 529, c 496, d 535, smoke 263; top wall 63–74 ms.
- **THO (analyze, ph1 — drift med/p90/max, số over-bar):** long FROZEN 0,282/0,540/1,410 (322), MOVING 0,091/0,254/1,744 (14); a FROZEN 0,234/0,463/0,640 (88), MOVING 0,088/0,194/1,085 (4); b FROZEN 0,313/0,496/0,655 (106), MOVING 0,095/0,230/0,592 (4); c FROZEN 0,261/0,496/0,861 (113), MOVING 0,096/0,233/1,102 (11); d FROZEN 0,256/0,530/0,621 (143), MOVING 0,097/0,223/0,696 (7); smoke FROZEN 0,323/0,463/0,574 (47), MOVING 0,115/0,263/0,793 (5).
- **Median RMS sounding ~0,316 mọi pass:** long 0,3158, a 0,3165, b 0,3163, c 0,3161, d 0,3160, smoke 0,3165.

## §11. Đối chiếu / nợ cũ

- **(p)(21)-270 (range fix): ĐÃ SỬA VĨNH VIỄN.** `drule271.py` + `final271.py` dùng `range(208, 272)`; pool pre-check 290 file / 1.765 rebuild khớp 270; pool cuối 295 file / 1.798 rebuild (+5/+33) — 271 đã vào pool.
- **Bài học GO giả (o)-270:** GO kết luận từ log P3 + vắng liên tục, không từ 1 lần kiểm vắng marker — driver log + marker lines cùng giây, 5/5 OK att1, không reboot.
- **F-270-T56-1 (poll2 mtime trong S1): không lặp lại** — poll2 mtime 15:34:08Z nằm ngoài mọi cửa (xem §2).
- **F-271-P3-1 (mới, tự báo):** early-rate watcher chết lặng → sampler lỡ pass b (xem §14).
- **Các lane đã nộp lúc P3 đóng (15:56Z):** T01, T2, P1, T1, T5, T7, T9 đã có LIMITS + `.done`; P2, P4, T4, T56, T8, T10 chưa nộp. P3 không phán thay các lane khác.
- **Repo-1:** 3 file đổi trong cửa DECODE (xem §13) — so với 0 ở 270.

## §12. Smoke (S1)

- S1 att1 exit=0 trên #253; marker 14:51:12Z, JSON done 14:53:28Z, exit 14:54:26Z.
- First decode 4.388 ms (flush 3.657, demux 546, assemble 180), loadPreClick 4,70. Rebuild #1 8.753 ms (preload 25 s — đủ), ph2 rebuild n=2 max 21.806 ms.
- (A) smoke: first-sound idx 195, 0 RMS=0 sau tiếng đầu; ph 290–291: 223 mẫu, 0 RMS=0.
- Records 2.047 (recCount 2.046, len=recCount+1); ph1 1.019. playOk ph1 Δ 76, ph2 Δ 57; countersEnd playOk 133, playClamped 1, loopAheadScheduled 168, loopAheadAdopted 35.
- Sample intervals ph1: med 15,9 ms, max 1.071,1 ms, n>100ms 159 (max gap SOUNDING).

## §13. (A) mechanism + DECODE

### (A) mechanism

(A) ĐẠT vì 0 RMS=0 sau tiếng đầu ở mọi pass — xem §10.1 (kiểm độc lập bằng Python heredoc đọc trực tiếp JSON, không qua analyze). Chuỗi 0 → 1. Không có cơ chế mới nào được chứng minh hay bác bỏ thêm trong đợt này.

### DECODE — đề xuất: 270 → 291 (21 F)

- **Cửa:** S1 [14:51:12Z, 14:53:28Z] = [1796914272, 1796914408]; G1 [14:53:28Z, 14:55:44Z] = [1796914408, 1796914544] (136 s); D1a [14:55:44Z, 15:32:33Z] = [1796914544, 1796916753]. Scan chạy 15:33:13–15:35:08Z (2m35s sau GO), 262.541 file.
- **Tổng: 47 dòng / 42 unique = 19 P3 (0 F) + 23 lane khác; trừ 2 caveat daemon → 21 F = S1 19 + G1 1 + D1a 1.**
- **Kiểm độc lập (Python heredoc đọc lại `decode-scan271-out.txt`):** S1 21 dòng/21 unique, G1 6/6, D1a 20/20; tổng unique 42; P3 19; lane khác 23; 23 − 2 caveat = 21 F. Khớp hoàn toàn với đếm của `decode-scan271.py`.

#### S1 — 19 F

| # | File | Owner | Thời gian (UTC) |
|---|---|---|---|
| 1 | `hidden_files/round271-t56/gate-check-271t56.sh` | T56 | 14:51:18 |
| 2 | `hidden_files/round271-t56/marker-gate-271t56.sh` | T56 | 14:51:18 |
| 3 | `hidden_files/round271-t56/selfcheck-postboot-271t56.sh` | T56 | 14:51:18 |
| 4 | `hidden_files/round271-p4/run-heavy271.sh` | P4 | 14:51:29 |
| 5 | `hidden_files/round271-p4/compare-271-p4-seek-runB.mjs` | P4 | 14:51:29–14:52:14 |
| 6 | `hidden_files/round271-p4/compare-271-p4-seek-runM.mjs` | P4 | 14:51:29–14:52:14 |
| 7 | `hidden_files/round271-p4/compare-271-p4-seek.mjs` | P4 | 14:51:29–14:52:14 |
| 8 | `hidden_files/round271-p4/compare-271-p4.mjs` | P4 | 14:51:29–14:52:14 |
| 9 | `hidden_files/round271-p4/exp-traj271-p4.py` | P4 | 14:51:29–14:52:14 |
| 10 | `hidden_files/round271-p4/merge-271-p4.mjs` | P4 | 14:51:29–14:52:14 |
| 11 | `hidden_files/round271-p4/probe-271-p1-parity.mjs` | P4 | 14:51:29–14:52:14 |
| 12 | `hidden_files/round271-p4/probe-271-p4-parity.mjs` | P4 | 14:51:29–14:52:14 |
| 13 | `hidden_files/round271-p4/reseed-scan271.py` | P4 | 14:51:29–14:52:14 |
| 14 | `hidden_files/round271-p4/run271-p4.sh` | P4 | 14:51:29–14:52:14 |
| 15 | `hidden_files/round271-p4/scratch/gate271.sh` | P4 | 14:51:29–14:52:14 |
| 16 | `hidden_files/round271-p4/scratch/wide-rederive-271.mjs` | P4 | 14:51:29–14:52:14 |
| 17 | `hidden_files/round271-p4/skip-271-p4.py` | P4 | 14:51:29–14:52:14 |
| 18 | `repo-1/docs/PHASE9_ROUND271_T1_LIMITS.md` | T1 | birth 14:52:36, mtime 14:52:45 |
| 19 | `repo-1/apps/web/src/preview.tsx` | (xem ghi chú) | **MTIME 14:51:55**, birth 12:02:56 |

Ghi chú preview.tsx: md5 hiện tại `e70753417b4b8a3aa00958f67267b528`, 547.440 B, mtime 14:51:55 (không đổi sau đó); tree-md5 của T4 là `fde1482c` — đổi trong S1, xác nhận trực tiếp bằng `md5sum` + `stat`.

#### G1 — 1 F

| # | File | Owner | Thời gian (UTC) |
|---|---|---|---|
| 1 | `repo-1/docs/PHASE9_ROUND271_P1_LIMITS.md` | P1 | 14:55:27 |

#### D1a — 1 F

| # | File | Owner | Thời gian (UTC) |
|---|---|---|---|
| 1 | `hidden_files/round271-t9/t9-271-live271.out` | T9 | birth+mtime 15:25:32/33 |

#### Caveat daemon — 0 F (trừ TRƯỚC khi đếm owner)

| File | Lý do |
|---|---|
| `hidden_files/round265-t9/b2-spikes.log` | MTIME 15:32:14 trong D1a, vẫn append — 1.524.180 B lúc 15:34:59; tiền lệ (n)-269/(n)-270 |
| `hidden_files/round271-t10-poll.log` | MTIME 15:31:00 trong D1a, birth 14:40:55, 3.681 B / 169 dòng, vẫn append lúc 15:36:01 — log poller append liên tục, cùng loại với `poll-t4.log`/`chain-t4.log`/`phase-gate-270.log` của 270 |

#### P3 files trong cửa — 19 unique, 0 F (theo tiền lệ)

Smoke log + smoke JSON, long/a/b/c/d probe logs + JSONs, `driver-271.log`, `driver-271-nohup.out`, `SAMPLER271-ON`, `early-rate-watcher271-nohup.out`, `early-rate271.log`, `conc271-c.log`, `conc271-d.log`. (Một số file P3 xuất hiện ở cả 2 cửa kề nhau do birth/mtime rơi vào 2 cửa — vẫn tính 1 unique.)

#### Alternatives cho parent

- Đếm cả 2 caveat daemon → 23 F → **293**.
- Loại toàn bộ G1 → 20 F → **290**.

#### Repo-1 đổi trong cửa — 3 file

`preview.tsx` (S1), T1 LIMITS (S1), P1 LIMITS (G1); 0 trong D1a. So với 0 ở 270.

#### Lưu ý scan

stderr: `stat: cannot statx '.../round271-t8/check-fresh-271t8.py': No such file or directory` — file bị T8 xóa giữa lúc quét; timestamps không rõ, **không đếm**.

## §14. Kit / batch / incidents

- **Kit:** `round271-p3` (copy `round270-p3`, sửa 270→271; sửa sed làm hỏng hằng domain; range fix; flush-pool tuple; r2p round270 glob; final271.py N11b base n=89). Script đã sửa vĩnh viễn lỗi range: `drule271.py`, `final271.py` dùng `range(208, 272)`.
- **F-271-P3-1 (mới, tự báo) — early-rate watcher chết lặng, sampler lỡ pass b.** Watcher đầu (pid 26060, chạy 14:55:52) chết không log; nguyên nhân nghi ngờ: session exec chạy launcher lỗi `output_drain_timeout`, watcher con chết theo trong khi `run-all271.sh` (pid 25881) sống sót. Phát hiện lúc 15:20:54Z khi kiểm lại; khởi động lại bằng `setsid nohup`; early-rate long 10/11 + a 4/6 = 14/17 = 82,4% → sampler ON. Hậu quả: sampler lỡ pass b (`conc271-b.log` không tồn tại); c/d có sampler (n=48 mỗi pass). Không ảnh hưởng (A)/drift/J: đo sau khi watcher chết vẫn đầy đủ (5/5 OK att1, 33 rebuild ph1).
- **Batch stage:** 3 file (xem §15).

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round271-p3.txt` (NUL-delimited, chỉ file text): 3 entry —
  `docs/PHASE9_ROUND271_P3_LIMITS.md`,
  `benchmarks/reverse271/audio-probe-271.mjs`,
  `apps/web/src/lib/reverseAudio271P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND271_P3_LIMITS.md.done` (0 byte, tên kiểm 2 lần — bài học 270: P3 từng sai tên `.done`).
- **KHÔNG push.** Push chờ user nói "push đi" từ main chat.
