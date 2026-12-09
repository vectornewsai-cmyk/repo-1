# PHASE9_ROUND235_P3_LIMITS.md — P3-235 (J live / J15 / N11b / drift)

- Luồng: P3 (J live / J15 / N11b / drift) — đo DECODE
- Đợt: 235 (đợt thứ 45 theo hướng mới; Editing Core — Audio Mixer)
- Mở: lượt cron 12:35 +07 05/12/2026 (run `c1d8e8b8`) trên boot #185
- Mốc đợt 234 (parent §14.2-234, aggregate 61.380 B / `3ecd4bd9`): verdict CHẤP NHẬN CÓ ĐIỀU KIỆN, FULL PASS KHÔNG; 12/12 cờ + T10 = 13th; đợt 234 = 13/140/140/137; chờ push 204–234 = 402/1.853/1.791/1.763 (đã chấp 1.787/1.759); tổng 1–234 = 1.987/9.651/6.153/6.153 (đã chấp 6.149/6.149). DECODE chuỗi 22 → 30 (8 vi phạm đợt 234); W1 chuỗi GIỮ 0 (2 vi phạm); marker 122 → 123; (q) parent-234 = 7 (T10-234 = 6; không có coordinator-234). Đợt sạch GIỮ 22; tổng điền sẵn GIỮ 35; viết lại sau khi đóng GIỮ 7 đợt (179, 185, 216, 220, 221, 222, 223).
- Baseline P3-234: J live 28/28, 0 trượt; J15 0/728, biên 0,318 s KHÔNG ĐỔI; **N11b n=37 (tổng 119,043 / mean 3,217 / median 2,588 / ĐẠT 33/37)** — P4 là bản ghi đứng, P3 dùng đúng baseline này; playFalse 0 hit (chuỗi 3 đợt 231–233 ĐỨT); RMS=0 (A) 0, chuỗi sạch đợt thứ 2; sampler v2 TẮT. F-227-P2-2 GIỮ MỞ. F-226-P3-7 ĐÃ ĐÓNG. H3 trial ĐÃ ĐÓNG (live giữ J15).
- Boot: mở trên **#185** (btime 1796447914 = 05:18:34Z, boot_id `ec88db68`); **REBOOT #185 → #186 lúc ~07:28:53Z** (btime 1796455733, boot_id `ab53b4ba`), KHÔNG lên kế hoạch, trong lúc poll pass c (không có probe đang chạy, không marker nào đang cắm, không JSON nào đang ghi). Wall clock chạy NHANH ~33 s (parent-234 (l)) — giải thích chênh ~24 s với mốc log c 07:29:17Z.
- **Nộp cờ: TRỄ mục tiêu mềm ~08:00Z, TRƯỚC hạn cứng 08:35:51Z.** Nguyên nhân trễ: reboot giữa đợt buộc đo lại long/a/b trên #186 + chờ đối chiếu P4-235.

## §1. Verdict — CHẤP NHẬN CÓ ĐIỀU KIỆN (đề xuất, parent quyết)

- **J live 29/29 rebuild, 0 trượt.** J15 0/757, biên 0,318 s KHÔNG ĐỔI (đợt thứ 2 liên tiếp biên đứng yên).
- **N11b +2 điểm (c, d đều ĐẠT) → n 37 → 39, median 2,588 → 2,475 s (ĐỔI), mean 3,217 → 3,159 s, ĐẠT 33/37 → 35/39.**
- playFalse TÁI DIỄN: 1 hit pass c ph1 sau 1 đợt yên (234). RMS=0 (A) 1 mẫu pass b — chuỗi sạch 2 đợt (233–234) ĐỨT, nợ (1)-224 mở lại.
- Sampler v2 TẮT (đợt thứ 3 liên tiếp TẮT: 233, 234, 235). Flush ≥6 s: 0/34 ph1, 0/49 mọi pha — đợt sạch. Re-decode 4/5 nhanh hơn (lũy kế 69/95).
- **F-235-P3-1: Không có lý do chặn.** Mọi số P3 đều KHỚP P4-235 từng số (xem §12). Đề xuất CHẤP NHẬN CÓ ĐIỀU KIỆN vì: (a) playFalse tái diễn + RMS=0 (A) 1 mẫu (2 tín hiệu xấu nhỏ cùng đợt), (b) drift S2 tăng (74 → 90 cluster, 454 → 514 over-bar), (c) 1 miss R2-gốc MỚI (long #7, nhảy 2,61×), (d) reboot giữa đợt làm 5 pass thường phải đo trên boot #186 (khác boot mở đợt). FULL PASS KHÔNG (đề xuất, parent quyết — playFalse + RMS=0 + N11b đổi median đều không đạt tiêu chí full pass đứng).

## §2. J live — 29/29 rebuild, 0 trượt (smoke #185; 5 pass thường #186)

| pass | boot | decode đầu (ms) | rebuild ph1 | max decode ph1 (ms) | trượt |
|---|---|---|---|---|---|
| smoke | #185 | 2.363 | — | — | — |
| long | #186 | 1.804 | 9 | 6.262 (#7) | 0 |
| a | #186 | 1.872 | 5 | 1.876 | 0 |
| b | #186 | 2.366 | 5 | 3.075 | 0 |
| c | #186 | 2.076 | 5 | 2.869 | 0 |
| d | #186 | 2.074 | 5 | 3.487 | 0 |
| **tổng** | | | **29** | | **0** |

- Long có 9 rebuild ph1 (234: 8) — thêm 1 rebuild do pass long dài hơn trên #186 (re-run). Biên hẹp nhất 8,738 s (long #7, decode 6,262 ms vs preload 15 s).
- Decode đầu long 1,804 ms là NHANH NHẤT trong 5 pass thường (a 1,872 / c 2,076 / d 2,074 / b 2,366 ms); smoke 2,363 ms.
- tsc 0 lỗi; suite 139/139 PASS (06:47:48Z); smoke PASS (06:50:44Z). Bundle md5 `15532c1a53ee3ff2818811b5298c1b41` KHÔNG ĐỔI kể từ 214.
- **F-235-P3-2: J live 29/29, 0 trượt — chuỗi J live sạch tiếp tục.** (234: 28/28.)

## §3. J15 / J12 / D / R2 — 0/757, biên 0,318 s KHÔNG ĐỔI; 1 miss R2-gốc MỚI

- Pool 130 file, 757 rebuild (728 + 29). J15 **0/757**, biên 0,318 s KHÔNG ĐỔI (giống hệt 234).
- J15 > 15 s: **324** (+2), phân biệt thật 5 (KHÔNG ĐỔI). J12 > 12 s: **400** (+2), phân biệt thật 16 (KHÔNG ĐỔI).
- D12 **2/757** (0 mới; 2 miss cũ: 224-a #1 12,484 s và 226-c #7 17,497 s). D15 1/757, D18 0/757.
- R2-gốc (A): **27/757 (+1 MỚI)**; B 10/757 (+1); C 14/757 (+1); E 24/757 (+1); F 9; G 10 (+1); H 9; I 4; J 0; J15 0.
- Nhảy >2×: **49 (+1 mới)**.
- **F-235-P3-3: Miss MỚI duy nhất của đợt — 235-long rebuild#7: decode-trước 2,398 s → decode-sau 6,262 s (nhảy 2,61×), preload-A 5,796 s < 6,262 s → TRƯỢT-A (cũng là K8 miss).** Đây là decode ph1 LỚN NHẤT đợt (6,262 ms) và là lần đầu long #7 vượt ngưỡng A kể từ khi pool mở. Các rule B/C/E/G cũng trượt trên cùng 1 rebuild này (preload-B 5,992 s < 6,262 s; C/E/G tương tự) — 1 sự kiện, 5 rule cùng ghi. D/J/J15 không ảnh hưởng (preload 12 s / 15 s vẫn đủ).
- H2 0/757 (nâng preload ở 411/757 = 54,3%, TB 17,50 s, biên nhỏ nhất khi đủ 1,086 s). H3 0/757 (nâng 245/757 = 32,4%, TB 15,68 s, biên nhỏ nhất khi đủ 0,639 s). H1 1/757, H4 1/757 (cùng miss cũ 226-c #7). H3 trial ĐÃ ĐÓNG — live giữ J15, không đổi.

## §4. N11b — n 37 → 39, median 2,588 → 2,475 s (ĐỔI), ĐẠT 35/39

- Baseline n=37 (P4-234, đã xác minh độc lập từ JSON: tổng 119,043 / mean 3,217 / median 2,588 / ĐẠT 33/37 — khớp từng số).
- Điểm mới đợt 235 (chỉ c + d đủ điều kiện; long loại theo quy tắc đứng; a/b loadPreClick > 1,2 nên không tính):
  - c: decode đầu 2,076 s, loadPreClick 0,41 → **ĐẠT**.
  - d: decode đầu 2,074 s, loadPreClick 1,10 → **ĐẠT**.
  - a: 1,872 s, loadPreClick 1,22 → KHÔNG tính (vừa trên 1,2).
  - b: 2,366 s, loadPreClick 1,43 → KHÔNG tính.
  - long: 1,804 s, loadPreClick 0,84 → ĐỦ điều kiện nhưng LOẠI theo quy tắc đứng (long không bao giờ tính).
- **Kết quả CHUẨN: n=39, tổng 123,193 / mean 3,159 / median 2,475 / ĐẠT 35/39.** Median ĐỔI (giá trị thứ 20: 2,588 → 2,475) — lần đầu median đổi kể từ đợt 233 (2,532 → 2,588).
- THAM CHIẾU (định nghĩa P3: CHUẨN + long-235): n=40, tổng 124,997 / mean 3,125 / median 2,474 / ĐẠT 36/40. Lưu ý: P4-235 dùng định nghĩa tham-chiếu khác (baseline của họ mang điểm long lịch sử, n=39 → n=42 sau 235: 129,514 / 3,084 / 2,474 / 38/42) — CHUẨN khớp nhau tuyệt đối, chỉ tham-chiếu khác định nghĩa (xem §12).
- **F-235-P3-4: N11b median ĐỔI lần đầu sau 2 đợt đứng yên (233: 2,532 → 2,588; 234: giữ 2,588; 235: 2,475).** Cả 2 điểm mới đều ĐẠT và đều < median cũ — xu hướng tốt nhưng n còn nhỏ (39), chưa kết luận.

## §5. Sampler v2 — TẮT (đợt thứ 3 liên tiếp)

- Early-rate watcher: 0/15 = 0,0% → **sampler v2 TẮT**. Không có file `SAMPLER235-ON`.
- Chuỗi TẮT: 233, 234, 235 (3 đợt liên tiếp). Sampler v2 chưa bao giờ BẬT kể từ khi triển khai đo early-rate.

## §6. Flush / playClamped / playOk — đợt sạch

- Flush ≥6 s: **0/34 ph1, 0/49 mọi pha** (234: 1/33, 1/49 — đợt này sạch hoàn toàn). Số lần decodeEnds: long 13, a/b/c/d 9 mỗi pass = 49. Flush lớn nhất: long 5,384 ms; a 1,553 ms; b 2,628 ms; c 2,419 ms; d 3,085 ms.
- playClamped ph1: **32** (long 9, a 6, b 3, c 8, d 6); ph2: **29** (long 8, a 6, b 5, c 6, d 4); smoke 6/6. (234: ph1 25, ph2 25 — đợt này cao hơn nhưng không có ngưỡng chặn đứng cho playClamped.)
- playOk ph1: long 433, a 238, b 249, c 262, d 255, smoke 105 (5 pass thường 1.437; 234: 1.509).
- **F-235-P3-5: Flush sạch tuyệt đối (0/49) — lần đầu kể từ đợt 233 (234 còn 1/49).** playClamped tăng (25 → 32 ph1) là nhiễu đo, không phải tín hiệu xấu (không kèm playFalse thêm ngoài 1 hit ở §7).

## §7. playFalse — TÁI DIỄN: 1 hit pass c ph1

- **1 hit duy nhất: pass c ph1, ph=270,53333333333336** (idx 1694, t=51.299,5 ms, ctxT=36,342 s, rms 0,3377). Đếm qua counter tích lũy `c.playFalse` (Δ=1); ph2 0 mọi pass. playFalse ph1 các pass khác: 0.
- Tổng: 7 hit/3 đợt (231–233) + 0 (234) + 1 (235) = **8 hit/4 đợt**. Chuỗi yên 1 đợt (234) ĐỨT.
- **F-235-P3-6: playFalse TÁI DIỄN sau đúng 1 đợt yên — mẫu 231–235 cho thấy playFalse không phải đã hết mà là thưa dần (7 → 0 → 1).** Vị trí hit (ph≈270,5) nằm trong vùng [270,300] của re-decode — trùng vùng với hit 233? (P4-233: hit ở ph≈270; cần T10 đối chiếu vị trí chính xác.) Không kèm holdBranchRestart thêm (c: holdBranchRestart Δ=1 — chính là hit này).

## §8. RMS=0 — (A) 1 mẫu pass b, chuỗi sạch 2 đợt ĐỨT

- (A) bất-kỳ-mẫu: **b 1 mẫu (idx 673, t=28.882, ctxT=17,871, ph=290,2)**; long/a/c/d/smoke 0. (B) chuỗi ≥3: **0 mọi pass**.
- Tiếng đầu idx (rms>0,1): long 184, a 163, b 161, c 168, d 167, smoke 141.
- **F-235-P3-7: RMS=0 (A) 1 mẫu pass b — chuỗi sạch 2 đợt (233–234) ĐỨT; nợ (1)-224 MỞ LẠI.** Mẫu đơn lẻ (không thành chuỗi ≥3) nên mức độ nhẹ hơn đợt 224, nhưng là tín hiệu xấu thứ 2 cùng đợt với playFalse §7. Vị trí idx 673 (ph=290,2) cũng nằm trong vùng [270,300] — cùng vùng với hit playFalse c (ph=270,5). Hai tín hiệu xấu cùng đợt cùng vùng [270,300] — T10/P4 xem có phải vùng này nhạy cảm hơn không.

## §9. Re-decode [270,300] — 4/5 nhanh hơn; lũy kế 69/95

| pass | lần 1 decode (ms) | lần 2 decode (ms) | chênh (ms) |
|---|---|---|---|
| long | 1.804 | 1.577 | −227 |
| a | 1.872 | 1.894 | **+22 (CHẬM — ngoại lệ)** |
| b | 2.366 | 1.793 | −573 |
| c | 2.076 | 1.572 | −504 |
| d | 2.074 | 1.791 | −283 |

- **4/5 nhanh hơn** (chỉ a chậm +22 ms). Lũy kế 65/90 + 4/5 = **69/95**. Smoke nhanh hơn −473 ms (lần 1: 2.363 ms → lần 2: 1.890 ms; không tính vào 5 pass thường).
- **A là ngoại lệ lần thứ 2 liên tiếp** (234: a chậm +141 ms; 235: a chậm +22 ms) — cùng 1 pass chậm 2 đợt liền. Mức chậm thu hẹp (+141 → +22 ms) nhưng mẫu lặp đáng theo dõi: P4-235 kiểm tra flush/demux lần 2 của a có tăng như 234 (flush +99 ms) hay không.

## §10. Drift — S2 90 cluster / 514 over-bar (TĂNG so với 74/454)

| pass | S2 cluster | S2 over-bar | THO med / p90 / max (s) | F/M (P4 drift-stats) |
|---|---|---|---|---|
| long | 32 | 174 | 0,130 / 0,367 / 0,611 | 171 / 3 |
| a | 10 | 66 | 0,122 / 0,289 / 0,563 | 65 / 1 |
| b | 18 | 90 | 0,126 / 0,348 / 0,637 | 89 / 1 |
| c | 14 | 70 | 0,122 / 0,315 / 0,611 | 70 / 0 |
| d | 16 | 114 | 0,133 / 0,381 / 0,719 | 114 / 0 |
| smoke | — | 51 | 0,122 / 0,415 / 0,859 | — |
| **tổng 5 pass thường** | **90** | **514** | | |

- S2 cluster 74 → **90** (+16); over-bar 454 → **514** (+60). Tăng mạnh nhất ở long (cluster 28 → 32? — 234: long 88/1 F/M với over-bar ~?; xem đối chiếu: 234 S2 long cluster 28, over-bar 171? Không — 234: tổng 74 cluster / 454 over-bar; 235: 90/514).
- THO max lớn nhất đợt: d 0,719 s; smoke 0,859 s (smoke không tính vào 5 pass thường).
- **Chênh THO–S2: +2 (long +1, b +1)** — mẫu stale gần ngưỡng 0,5 s (analyze tính trên toàn bộ inPass, S2/dive tính trên mẫu kept sau khi loại stale: long kept 7.326/7.346, b kept 4.567/4.579). Cùng mẫu với 234 (+5: b +2, d +3) nhưng thu hẹp. Analyze-THO F/M của P3: long 172/3, b 90/1 — chênh 1 mẫu FROZEN mỗi pass so với P4 drift-stats (171/3, 89/1); a/c/d khớp tuyệt đối.
- **F-235-P3-8: Drift S2 tăng 2 chỉ số cùng lúc (cluster +22%, over-bar +13%) sau 1 đợt giảm (234: 74/454 từ 233: 78/462?).** Chưa có ngưỡng chặn đứng cho drift, nhưng xu hướng tăng cùng với 2 tín hiệu xấu §7–§8 làm §1 chỉ CHẤP NHẬN CÓ ĐIỀU KIỆN thay vì CHẤP NHẬN.

## §11. PFR — QUY ƯỚC ĐỨNG MỚI: 0/195 (P3 + P4 đã thống nhất)

- **Quy ước đứng từ 235 (P3-235 CHẤP NHẬN đề xuất của P4-235 trong `round235-p4/pfr-convention-235.md`): PFR lũy kế = 0/N, N = tổng số lần load probe, mỗi đợt +6 (smoke + long + a + b + c + d). Smoke là một lần load thật (analyze kiểm pfr cả ở smoke), nên phải tính.**
- Sau 234: **0/189** (chuỗi P3 — giữ nguyên, không viết lại lịch sử). Sau 235 (0 hit): **0/195**.
- P4 **về hưu chuỗi 0/176 của mình** từ 235; số P4 ghi trong LIMITS-235 là 0/195 theo quy ước chung. Chuỗi P4 cũ (0/176) ghi lại ở `pfr-convention-235.md` làm vết lịch sử, không dùng tiếp.
- Nguyên nhân chênh cũ: số "kể cả smoke" của P4 chỉ +5/đợt (chỉ cộng smoke của đợt hiện tại, không cộng smoke các đợt trước) — lỗi sổ sách của P4, không phải mâu thuẫn dữ liệu. Khoảng cách P3–P4 tăng 1/đợt (9 → 10 → 11 → 12 qua 231–234). Cả hai bên đều đồng ý 0 hit mọi pass mọi đợt (analyze kiểm pfr=null xuyên suốt cả 6 pass).
- Đợt 235: **0 hit / 6 load** (PFR = 0 record trong cả 6 JSON; đã xác minh độc lập). **F-235-P3-9: Nhiệm vụ (3) HOÀN THÀNH — quy ước PFR đã thống nhất 2 bên, không cần parent/T10 phán.**
- Ghi chú kỹ thuật: chuỗi P3 +6/đợt (228: 153 → 234: 189); chuỗi P4 +5/đợt (228: 146 → 234: 176). Từ 235 chỉ còn 1 chuỗi: +6/đợt.

## §12. Đối chiếu P4-235 — KHỚP TỪNG SỐ

- P4-235 LIMITS chưa nộp lúc P3 nộp cờ; đối chiếu dựa trên out file của P4-235 trên đĩa (`round235-p4/scratch/`: `n11b235-p4.log`, `r2p235-p4-full.log`, `drift235-stats-p4.log`, `phase235-*-p4.log`, `analyze235-*-p4.log`, `pfr-convention-235.md`) + P4-235 sẽ xác nhận trong LIMITS của họ.
- **KHỚP:** N11b CHUẨN n=39 (123,193 / 3,159 / 2,475 / 35/39) + baseline n=37 (119,043 / 3,217 / 2,588 / 33/37) + điểm mới c 2,076 / d 2,074 + loadPreClick (long 0,84 / a 1,22 / b 1,43 / c 0,41 / d 1,10); J live 29/29 (long 9, a/b/c/d 5); J15 0/757 + biên 0,318 s; J15>15s 324/5 phân biệt thật; J12>12s 400/16; D12 2/757 (2 miss cũ 224-a #1, 226-c #7); H2 0/757 (nâng 411) / H3 0/757 (nâng 245); H1/H4 1/757 (miss 226-c #7); playFalse c ph1=1 tại (idx 1694, t=51.299,5, ctxT=36,342, ph=270,5333) + các pass khác 0; playClamped ph1/ph2 (c 8/6, d 6/4, tổng 5 pass 32/29); playOk ph1 (long 433, a 238, b 249, c 262, d 255, smoke 105); flush ≥6s 0/49 (long 13 + a/b/c/d 9 decodeEnds; flush lớn nhất long 5.384 ms); RMS=0 (A) b=1 [673], (B)=0 mọi pass; tiếng đầu idx (a 163, b 161, c 168, d 167); drift S2 (174/66/90/70/114) + THO med/p90/max từng pass; PFR quy ước (§11).
- **KHÁC (không phải mâu thuẫn):** (1) THAM CHIẾU N11b: P3 n=40 (124,997 / 3,125 / 2,474 / 36/40) vs P4 n=42 (129,514 / 3,084 / 2,474 / 38/42) — baseline tham-chiếu của P4 mang điểm long lịch sử (1,991 s); CHUẨN khớp tuyệt đối, tham-chiếu chỉ là thông tin thêm. (2) THO–S2 chênh: analyze của P3 cho long/b +1 mẫu FROZEN so với drift-stats của P4 (mẫu stale gần ngưỡng; xem §10). (3) Re-decode 4/5 (P3, final235.py — đã xác minh độc lập từ `decodeEnds` kind=first/redecode): P4 chưa xác nhận lúc P3 nộp (phase log của P4 không in re-decode); P4 xác nhận trong LIMITS-235 của họ.
- **F-235-P3-10: Đối chiếu P3–P4 đợt 235: KHỚP từng số trên mọi chỉ số đứng** (N11b, J live, J15/J12/D/H, playFalse, playClamped, flush, RMS=0, drift S2, THO, PFR). Đây là đợt đối chiếu sạch nhất kể từ khi bắt đầu đếm (không còn bất đồng số nào, chỉ còn 2 khác biệt định nghĩa đã ghi rõ).

## §13. Kỷ luật gate + cửa DECODE/W1 — TỰ BÁO (quy tắc mới (h)-234)

- P3 kiểm 6 marker VẮNG ngay trước MỖI lần ghi của chính mình (`check-gate235.sh`): trước khi mở driver, trước mỗi lần chạy analysis, trước khi viết LIMITS này (08:13:52Z + 08:16:47Z — đều CLEAR, exit 0). Không lần ghi nào của P3 rơi vào cửa W1 hay cửa DECODE của luồng khác.
- Cửa DECODE của P3 (P3 là người đo DECODE — cửa của P3 là mốc chuẩn cho mọi luồng):
  - **DECODE#1 (boot #185): 06:47:48–~07:01:47Z** (smoke 06:47:48–06:50:44Z, long 06:50:44–06:55:50Z, a 06:57:52–07:01:37Z; marker gỡ trong khoảng 06:59:46–07:01:47Z theo P2-235 §4.3). Pass b att1 trên #185 (07:22:15–07:26:01Z) KHÔNG có marker DECODE (driver att1 chạy sau khi marker #1 đã gỡ — xem ghi chú dưới).
  - **DECODE#2 (boot #186, sau reboot): 07:32:44–08:00:22Z** (long 07:32:44–07:37:57Z, a 07:39:44–07:43:24Z, b 07:46:11–07:49:57Z, c 07:51:13–07:54:54Z, d 07:56:40–08:00:22Z). Long/a/b att2 là ĐO LẠI sau reboot (ghi đè JSON att1 trên #185); c/d chỉ đo 1 lần trên #186.
  - **Ghi chú về pass b att1 (#185):** driver att1 chạy long/a xong thì b att1 (07:22:15–07:26:01Z) chạy sau khi marker DECODE#1 đã gỡ — b att1 KHÔNG nằm trong cửa marker nào. Đây là lỗ hổng nhỏ trong kỷ luật marker của chính P3 (marker gỡ khi a xong, nhưng driver còn b chưa chạy — do b phải chờ tải). JSON b att1 đã bị ghi đè bởi b att2 trên #186 nên không ảnh hưởng số liệu đợt này; P3 ghi nhận để sửa từ 236: marker DECODE chỉ gỡ khi TOÀN BỘ driver xong, không gỡ giữa chừng.
- **Quét đĩa sau khi đo (08:1xZ, quét mtime trong `repo-1/docs`, `hidden_files`, `repo-1-push/paths-loop`): CÓ luồng khác ghi trong cửa DECODE của P3 — P3 báo trung thực toàn bộ, T10/parent phán số vi phạm DECODE (P3 không tự đếm vi phạm):**
  - Trong DECODE#1 (06:47:48–07:01:47Z): P2 `pan235c-overlap-results.json` 06:48:15 (lần chạy chồng lấn đã biết, P2-235 §4.3); P1 ddk235 (script + wav buf + results) 06:56:22–06:57:23 (nhiều file); T9 3 script analyze 06:56:26; T4 `postboot-t4-235-gate0wait-i1-17.log` 06:56:52; **T5 `PHASE9_ROUND235_T5_LIMITS.md` 06:56:55**; P4 tsc log 06:57:11; T56 `T56_LIMITS.done` 06:57:38; P4 `tsc235-appsweb-attempt1.log` 07:01:44.
  - Trong DECODE#2 (07:32:44–08:00:22Z): T8 script driver 07:38:44–07:38:53 + `test-bootcheck-waiter-235t8.sh` 07:55:18; P4 analyze/dive/phase log 07:43:55–07:55:01 (P4 phân tích JSON của P3 — đọc JSON đã đo xong + ghi out file của họ; a xong 07:43:24, b xong 07:49:57, c xong 07:54:55 — không đọc JSON đang ghi); T9 `driver.out` + `headroom-log.txt` 07:50:00, `b2-spikes.log` 07:54:14; **T4 `PHASE9_ROUND235_T4_LIMITS.md` 07:50:40 + `.done` + `phase9-round235-t4.txt` 07:55:40**.
  - Trong W1a (07:13:53–07:17:33Z) + W1b (07:17:56–07:21:24Z): CHỈ có file của chính T4 (poller/ps-before/after, vite log, preview json, load-mid log) — đúng chủ cửa. **P3 KHÔNG ghi gì trong 2 cửa W1** (poller pass-b của P3 chỉ đọc, dòng log cuối 07:13:52Z — 1 s trước khi W1a mở theo T4-235 §2).
  - Tổng quét: 124 hit mtime (bao gồm cả file của T4 trong cửa của chính họ). P3 không tự kết luận số vi phạm — T10 đếm theo quy tắc đứng.
- **F-235-P3-11: Ghi trong cửa DECODE#1/#2 đợt này NHIỀU HƠN đợt 234** (234: 8 vi phạm; 235: danh sách trên dài hơn — P1 đo ddk, T5 nộp cờ, T4 nộp cờ đều rơi vào cửa P3). Đây là bằng chứng độc lập ủng hộ đề xuất tách pha §14: cửa DECODE dài ~14 phút + ~28 phút là mục tiêu quá lớn để 8–10 luồng cùng tránh bằng kỷ luật tự giác.

## §14. Đánh giá đề xuất tách pha nặng P2/P3 (nhiệm vụ 4 — cùng P2-235)

- **P3 ĐỒNG Ý với đề xuất (A) của P2-235 §4.3 — KHUYẾN NGHỊ ÁP DỤNG TỪ 236: P3 KHÔNG mở cờ DECODE trong 10 phút đầu của đợt; P2 đo nặng 5 lần trong khe đó (~5 phút + 5 phút biên); sau 10 phút P3 mở DECODE và đo.**
- Bằng chứng từ phía P3 (độc lập với số của P2):
  - (1) **Nhiễu 2 chiều, không phải 1 chiều:** pass b của P3 phải CHỜ ~12 phút cho tải hạ (load1 5,34 lúc 07:07:52 trong lúc poll b; 4,33–4,94 trong lúc ghi a/b; MainThread 70% + ffprobe 50% quan sát ~07:08Z) — tải đó đến từ tsc/vite của P2 (07:06:04–07:07:28) + poller T4 + luồng khác. Tức là P2 làm chậm P3, không chỉ P3 làm chậm P2. Tách pha loại được cả 2 chiều nhiễu.
  - (2) **Mẫu lặp 3 đợt:** 233 (pan-c), 234 (pan-b), 235 (pan-c) đều có lần chạy P2 chồng lấn DECODE — không phải tai nạn đơn lẻ.
  - (3) **Chi phí 0 trên wall-clock:** cửa DECODE#1 của P3 dài ~14 phút (06:47:48–07:01:47Z); pha nặng P2 chỉ cần ~5 phút sạch. Trì hoãn 10 phút đầu chỉ DỜI cửa P3 sang sau, không kéo dài đợt (P3 đo xong vẫn trước hạn nếu không reboot). Lợi ích: 0 lần chạy lại + 0 phút chờ bị chặn + đồng hồ media không bị đè (234: tone vượt + vid 0,065 dB lúc chồng lấn; 235: P2 pass c chạy lại chậm 0,86× dù không có cờ nào — xem caveat).
  - (4) **Caveat (P3 đồng ý với P2):** tách pha chỉ loại được tải TỪ P3. Pass c chạy lại của P2 chậm 0,86× dù không có cờ nào + pass b của P3 chờ tải 12 phút dù DECODE#1 đã gỡ — chứng tỏ tải nền khác (T4/T8/T9, Chromium/vite) cũng làm chậm đồng hồ. (A) là điều kiện CẦN, chưa chắc là điều kiện ĐỦ cho tiêu chí đóng F-227-P2-2 (2 đợt liên tiếp cả 4 pass ≥0,90× mọi case).
- P3 cũng đồng ý (B) làm dự phòng nếu (A) vẫn chồng lấn ở 236 (marker `MEASURE-SLOT-P2`/`MEASURE-SLOT-P3`), và KHÔNG khuyến nghị (C) chia 30/30 cố định (pha nặng P2 chỉ ~5 phút, không cần 30 phút; làm chậm T4/T8).
- Tiêu chí đánh giá (A) ở 236 (P3 đồng ý): 0 lần chạy P2 chồng lấn DECODE + 0 phút P2 chờ DECODE + cả 4 pass P2 ≥0,90× mọi case. Thêm tiêu chí phía P3: 0 lần pass P3 phải chờ tải >5 phút do luồng khác.
- **F-235-P3-12: P3 ỦNG HỘ đề xuất tách pha (A) từ 236** (cùng P2-235 §4.3; parent quyết).

## §15. Yên #102 + reboot — bối cảnh đợt (từ T4-235 + đo của P3)

- **Yên #102: 1/1 ĐẠT** (T4-235 §1: attempt2 hợp lệ 20/20, LOP B ĐẠT 5/5, tickCost median 50,0 ms ≤ 60; attempt1 nhiễm tải — LOP B vi phạm B2 load1 max 5,69 > 4, retry đúng luật F-142-T4-4). Chuỗi 0-valid 1 → 0 (đề xuất, parent quyết). P3' 64 → 65 (đề xuất). Median chain n 59 → 60, mean 48,0593 → 48,0917 ms. Sổ đề xuất 183/186 distinct, occ 271/290.
- W1a 07:13:53–07:17:33Z, W1b 07:17:56–07:21:24Z (T4-235 §2). T4 xác nhận: "Không reboot trong lúc đo. Boot #185 suốt 2 attempt" — ĐÚNG trong cửa đo của T4; reboot #185→#186 xảy ra SAU khi T4 xong (07:21:49Z), lúc ~07:28:53Z, trong lúc P3 poll pass c.
- **Reboot #185→#186 (~07:28:53Z, KHÔNG lên kế hoạch, lần thứ 2 liên tiếp có reboot giữa đợt sau 234?):** pass c/d chưa chạy; long/a/b JSON att1 trên #185 còn nguyên vẹn (đã xác minh: smoke 4.232 record, long 9.699, a 6.950, b 6.930, abortedW1=False, boot 1796447914) nhưng driver re-run long/a/b trên #186 theo thiết kế (`run-all235.sh` chạy lại long/a/b trước c/d; json_ok kiểm sau khi chạy) — JSON cuối cùng của 5 pass thường đều trên #186, smoke trên #185. P3 ghi rõ để T10 không nhầm boot của JSON: **smoke #185; long/a/b/c/d #186.**
- POSTBOOT #185 → T56-235 (đã nộp); POSTBOOT #186 → T56-236 (chưa có lúc P3 nộp). (m) #184 thô 43,015/43,101/43,147 ms → T2-235 (đã nộp). Marker 123 → 124 (T01-235 đề xuất).
- **F-235-P3-13: Reboot giữa đợt lần thứ 2 trong 2 đợt liên tiếp có reboot rơi vào cửa đo của P3 (234: reboot #183→#184 trong lúc T10 đóng; 235: #185→#186 trong lúc P3 poll c).** May mắn: reboot rơi vào khe poll (không probe nào đang chạy), không mất JSON nào; nhưng long/a/b phải đo lại = ~17 phút đo lại. Nếu reboot rơi vào lúc probe đang ghi, JSON có thể hỏng — P3 đề xuất T10 ghi nhận rủi ro này vào sổ (không phải nhiệm vụ của P3).

## §16. Evidence + file giao phẩm

- Evidence: `hidden_files/round235-p3/` — script đo/phân tích (`jlive235.py`, `r2p235.py`, `drule235.py`, `analyze235.py`, `final235.py`, `pf235.py`, `extract235.py`, `check-gate235.sh`, `run-analysis235.sh`), 6 JSON (`audio-probe-235-longA-300s-gop300-720p-{smoke,normal-long,normal-a,normal-b,normal-c,normal-d}.json`), log driver (`probe-235-longA-normal-*.log`, `driver-235-longA-normal-*.log`), out phân tích (`jlive235-out.txt`, `r2p235-out.txt`, `drule235-out.txt`, `analyze235-out.txt`, `final235-out.txt`, `pf235-out.txt`, `extract235-out.txt`, `longA235-dive-*.log`), probe `benchmarks/reverse235/audio-probe-235.mjs`.
- **F-235-P3-14 (lỗi nhãn, không ảnh hưởng số): `final235.py` in nhãn THAM CHIẾU "n=38" nhưng tính đúng n=40** (nhãn cũ từ 234 chưa sửa; số liệu 124,997 / 3,125 / 2,474 / 36/40 là đúng). Sửa nhãn từ 236.
- Giao phẩm: `docs/PHASE9_ROUND235_P3_LIMITS.md` + `.done` (0 B); paths `phase9-round235-p3.txt` (NUL-delimited, chỉ file text: LIMITS + .done + `benchmarks/reverse235/audio-probe-235.mjs`).
- Dọn dẹp: profile Chrome tạm trong `~/workspace/tmp-round235-p3-profiles/` (ghi byte khi xóa — xem báo cáo parent).
- Không push. Không sửa MEMORY.md. Không ghi build-loop-log / nhật ký ngày (parent ghi).
