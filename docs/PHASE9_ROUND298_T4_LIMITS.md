# T4-298 — Yên #162 + W1 + DECODE — LIMITS

Đợt 298 mở 08:35:51Z 14/12/2026; FREEZE 10:35Z; hạn cứng 11:35Z. Lane T4 nộp đủ 3 cờ TRƯỚC FREEZE (khắc phục nộp muộn T4-297b). Neo: aggregate 297 §14.2(l)(n)(o)(q) (yên #161 0 attempt, chuỗi 0-valid 31; DECODE GIỮ 303; W1 0 cửa, suppressed GIỮ 179, chuỗi 0-vi-phạm GIỮ 2; (q) giao T4-298 yên #162 + W1, vá marker 5 đường + monitor full-path giữ, gate0 phụ thuộc POSTBOOT GST, nộp trước FREEZE); T4-297 LIMITS; P3-298 §13 (DECODE); T9-298 (W1/suppressed lúc nộp).

## §0. Verdict (parent phán FINAL)

- **Yên #162: 3 ATTEMPT, 0 LƯỢT HỢP LỆ — cả 3 attempt 20/20 + lớp B ĐẠT 5/5 nhưng tickCost median vượt bar 60 ms.** Poller khởi 08:38:16Z (kit `round298-t4/` clone từ round297-t4, deadline tự đặt 10:12Z, poll 45 s): **96 poll (#1 08:38:16Z → #96 09:57:54Z)**. Gate0: khong-dat 50/96 (poll #1–#50, gồm khe tách-pha + DECODE, check-only bỏ qua), **T4-check-only ĐẠT 46/96 từ poll #51 09:15:57Z** (postboot_exit=0 ở 46 dòng, 0 dòng postboot_exit=1; cờ T5 `chua-co` 96/96 — gate0 đạt bằng dự phòng check-only của chính T4 theo quyết 143(j), không phải cờ POSTBOOT_PASS của T56). POSTBOOT GST trên boot này PASS thật: log check-only poll #51 plugin hệ thống 269, đủ isomp4 + libav, dpkg_lines 1.475 (poll #1) → 1.569 (từ poll #2, giữ suốt). Cửa yên mở muộn vì gate A (load/RAM/lock/blockers) sau GO, không phải gate0: attempt1 mở poll #94 09:48:57Z, attempt2 poll #95 09:53:31Z, attempt3 poll #96 09:57:54Z (retry poll lại gate, quyết 149(h)). RAMavail poll 253–2.555 MB; tree preview.tsx YES md5=0160a9e2 ở 96/96 poll.
  - attempt1-a9b2b1fe [09:48:57Z, 09:52:46Z] exit=0: tickCost total n=489 **median 70,0 ms**, p90 97,0, max 152, min 52; hậu flip+2000ms n=361 median 68,0; webkit 27.2, pageErrs=[].
  - attempt2-a9b2b1fe [09:53:31Z, 09:57:16Z] exit=0: n=501 **median 70,0 ms**, p90 95,0, max 168, min 52; hậu flip n=368 median 71,0.
  - attempt3-a9b2b1fe [09:57:54Z, 10:01:42Z] exit=0: n=498 **median 69,0 ms**, p90 95,3, max 173, min 52; hậu flip n=374 median 67,5.
  - Cả 3: lớp B ĐẠT 5/5 (B3 không reboot, B4 pgrep-x/ps exact-comm/dpkg delta đều 0, B5 RAM min 794/1.571/654 MB, 0 mẫu <500 MB). Poller thoát có verdict 10:02:26Z "DA HET 3 ATTEMPT/DT, khong co luot hop le"; monitor full-path xác nhận "poller da thoat CO VERDICT, khong khoi dong lai" 10:03:21Z — không restart, 1 poller duy nhất suốt đợt. Bar tickCost GIỮ 60 ms (không hạ); P3' GIỮ 82 ((c2)=0 cả 3 attempt, không seq kiểm P3'); chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 31 → 32** (3 attempt nhưng 0 hợp lệ; parent quyết); sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10, lag5 (b) GIỮ 0 (lag>=+5f: 0 occurrence cả 3 attempt; (c2) seqs=[] cả 3).
- **W1-298: 3 CỬA** (marker 5 đường: round298-t4/ + hidden_files/ + repo-1/ + /tmp/ + repo-1/hidden_files/, đặt/gỡ đúng 3 attempt ở trên, gỡ sạch rc=0; marker-watch T9 thấy PRESENT 4 đường nó theo dõi trong cả 3 cửa, CLEAR sau 10:01:42Z). Vá marker 5 đường + monitor pgrep full-path giữ nguyên và đã kiểm chứng bằng cửa thật đợt này. Suppressed: b2-spikes.log vẫn 11 dòng GATE-SUPPRESSED, dòng cuối vẫn 13/12 (count 27), **+0 đợt này, tổng đề xuất GIỮ 179** (khớp T9-298 lúc nộp ~09:18Z; T4 kiểm lại trực tiếp sau cửa W1 cuối). **Chuỗi 0-vi-phạm đề xuất 2 → 3 NẾU parent không tính ứng viên P2 dưới đây** (3 cửa thật, 0 vi phạm của T4); nếu parent tính ứng viên đó là vi phạm W1 thì chuỗi về 0 — parent phán.
  - **Ứng viên W1 của lane khác (T4 scan độc lập, báo để parent/P2 phán):** trong cửa W1 attempt2, 2 file `round298-p2-postfix/nested240s.spec.json` (mtime 09:53:31,047Z) và `round298-p2-postfix/out/nested240s.mp4` (mtime 09:53:33,088Z) có mtime trong cửa [09:53:31Z, 09:57:16Z]; chuỗi render postfix của P2 chạy liên tục 09:53:18–09:53:33Z xuyên mốc marker đặt (09:53:31Z, độ chính xác giây trong chain log — sub-giây của marker không còn trên đĩa để đối chiếu file đầu). Repo-1 trong cả 3 cửa W1: 0 file. Cửa attempt1/attempt3: ngoài round298-t4 không file hidden_files nào đổi mtime. T4 không tự phán F cho P2 (P2 chưa nộp lúc T4 chốt; tự khai của P2 + parent quyết).
- **DECODE-298 (khung poll T4, khớp P3-298 §13): mở giữa poll #5 08:41:17Z (flag=0) và poll #6 08:42:02Z (flag=1); đóng giữa poll #50 09:15:12Z (flag=1) và poll #51 09:15:57Z (flag=0); dài ~2.035 s theo poll** (`chain-t4.log`/`decode-windows-298.txt` ghi DECODE-WINDOW-MO/DONG đúng mốc này; decode-flag=1 ở 45 poll #6–#50). Khớp P3-298 §13: S1 [08:41:25Z, 08:43:27Z], G1 66 s, D [08:44:33Z, 09:15:27Z], GO 09:15:27Z, scan P3 347.230 file, 0 ứng viên ngoài P3/daemon T9, repo-1 0 file. **T4 scan độc lập** (mtime, 371.345 file repo-1 + hidden_files, chạy sau GO): S1 repo 0/hidden 0 (file P3 trong S1 đã bị ghi đè mtime sau), G1 repo 0/hidden 2 toàn round298-p3, D repo 0/hidden 16 (15 round298-p3 + 1 round298-t9 early-rate log) — khớp P3 về ứng viên (chênh số do mtime ghi đè sau cửa, không phải ứng viên mới). **Đề xuất T4: DECODE GIỮ 303 (0 F) — parent quyết FINAL.** Bài học 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác.
- **tree-md5: preview.tsx GIỮ 0160a9e2 suốt đợt** (96/96 poll; kiểm lại trực tiếp lúc chốt).

## §1. Boot / reboot

- **Boot mở đợt: `a9b2b1fe-e5a0-4c53-ad95-ecc8b39d8883`, btime 08:35:08Z** (43 s trước đợt mở 08:35:51Z; khả năng #304 theo P3-298, reboot khả năng #123; parent/T01 phán số thứ tự) — cả 96 poll + 3 attempt cùng boot này, không reboot trong cửa đo; kiểm trực tiếp `uptime -s` + boot_id lúc chốt không đổi. Boot trước ae1de9bb (khả năng #303) chết trước đợt mở.

## §2. Poller / kit

- Kit `round298-t4/` clone từ round297-t4 lúc 08:37Z (26 file script/analyzer/probe/b.json/vite config/tree-md5; sed 297→298, fallback T5FLAG giữ round297-t56, deadline 04:12→10:12Z, monitor END 10:22Z, khe tách-pha 08:45:51Z, #161→#162; bash -n + py_compile OK). Check-files bắt buộc (quyết đợt 158) chạy trước khi khởi poller và trước mỗi attempt: **ĐỦ FILE, md5 đúng** cả 4 lần (probe/b.json/vite config/10 analyzer/preview.tsx 0160a9e2). Gate298 20 marker CLEAR trước mọi ghi của lane (clone/sed/khởi poller+monitor/LIMITS/paths/.done đều `|| exit 1` thật cùng lệnh).
- Poller khởi 08:38:16Z trước marker DECODE, deadline 10:12Z, gateA RAM>=1024 không hạ, ngân sách 3 attempt/đợt dùng hết 3/3. Monitor `monitor-298.sh` (pgrep đường-dẫn-đầy-đủ) chạy song song, log xác nhận poller thoát có verdict 10:03:21Z, không restart thừa. `poll-t4.log` 52.840 B, `chain-t4.log` 168.299 B, `phase-gate-298.log` 51 dòng (poll ngoài DECODE), err log poller/monitor 0 B.
- Tự khai process redirect stdout: poller/monitor khởi 08:38Z trước marker DECODE (08:41:25Z theo P3); trong DECODE poller chỉ đệm log vào bộ nhớ + checkpoint ngoài cây quét, không ghi snapshot blocker/log postboot (log postboot đầu tiên poll #51 09:15:57Z, sau GO 09:15:27Z); trong W1 chỉ file attempt của chính T4 trong kit. Một lần py_compile sinh `__pycache__` trong kit lúc 08:38Z trước DECODE (gate CLEAR kiểm ngay trước/sau, đã xóa trước khi khởi poller) — ngoài mọi cửa, tự khai cho đủ.

## §3. Attempt — 3/3, median 70/70/69 ms > bar 60

Gate0 đạt từ poll #51 bằng check-only dự phòng (cờ T56 không xuất hiện suốt 96 poll — POSTBOOT_PASS không có trong round298-t56/round297-t56 khớp boot theo poller; nhưng check-only PASS thật: GST 269 plugin, isomp4+libav đủ). Cửa yên chỉ mở 09:48:57Z khi gate A đủ (load1 0,71/load5 1,96/RAM 1.460 MB/blockers 0/lock trống). Ba attempt liên tiếp đều sạch lớp B nhưng median tickCost 70/70/69 ms — vượt bar 60 ms ổn định cả 3, không phải một attempt nhiễu; hậu flip median 68/71/67,5 ms cũng trên bar. Không attempt nào hợp lệ, ngân sách hết, poller thoát trước deadline tự đặt. Đề xuất: chuỗi 0-valid 31 → 32; bar GIỮ 60 ms.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82 ((c2)=0, baseline P(stall>=2) 0,355/0,348/0,376 chỉ là nền, không seq); sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 3 cửa, suppressed GIỮ 179 đề xuất

Marker 5 đường đặt/gỡ đúng 3 attempt (§0), gỡ sạch, gate CLEAR 20/20 kiểm trực tiếp trước khi viết LIMITS này. Suppressed +0 trên b2-spikes.log kiểm trực tiếp sau cửa cuối (11 dòng, tổng 179 giữ), khớp T9-298. Ứng viên P2-postfix trong cửa attempt2 báo ở §0 để parent/P2 phán; chuỗi 0-vi-phạm đề xuất 2 → 3 nếu không tính ứng viên đó, về 0 nếu tính. Vá 5 đường + monitor full-path đã kiểm chứng bằng cửa thật.

## §6. DECODE — khung poll T4 + scan độc lập khớp P3-298 §13

- Khung poll: mở (08:41:17Z, 08:42:02Z], đóng (09:15:12Z, 09:15:57Z], ~2.035 s. P3-298 §13: S1 [08:41:25Z, 08:43:27Z], G1 [08:43:27Z, 08:44:33Z], D [08:44:33Z, 09:15:27Z], GO 09:15:27Z, scan 347.230 file, 0 ứng viên ngoài P3/daemon T9, repo-1 0 file.
- Scan độc lập T4 (mtime, 371.345 file): S1 0/0, G1 0 repo/2 P3, D 0 repo/16 (15 P3 + 1 daemon T9) — không ứng viên mới; chênh với P3 (S1 2, D 17) do mtime bị ghi đè sau cửa khi T4 quét muộn hơn.
- **Đề xuất: DECODE GIỮ 303 (0 F) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc T4 chốt ~10:05Z)

Đã có LIMITS/.done: P1, P3, T01, T1, T2, T5, T56, T7, T8, T9 (10 lane). Chưa thấy lúc chốt: P2, P4, T4 (file này), T10. DECODE khớp P3-298 §13; W1/suppressed khớp T9-298 + kiểm trực tiếp; ứng viên P2-postfix trong W1 attempt2 chưa có tự khai P2 lúc chốt.

## §8. Chuỗi / neo

Yên #162: 3 attempt, 0 lượt hợp lệ (median 70/70/69 ms > bar 60, lớp B 5/5 cả 3), P3' GIỮ 82, 0-valid đề xuất 31 → 32; bar tickCost GIỮ 60. W1 3 cửa, suppressed đề xuất GIỮ 179 (+0), chuỗi 0-vi-phạm đề xuất 2 → 3 (caveat ứng viên P2, parent phán). DECODE đề xuất GIỮ 303 (scan độc lập T4 khớp P3). Preview.tsx GIỮ 0160a9e2. Boot a9b2b1fe btime 08:35:08Z (khả năng #304), không reboot trong cửa.

## §9. F tự báo

- Không ứng viên F ghi-trong-cửa/W1 của T4: poller/monitor khởi trước DECODE, trong DECODE không ghi snapshot/log postboot, trong W1 chỉ file attempt của chính lane; mọi ghi tay qua gate298 20 marker `|| exit 1` thật cùng lệnh. `__pycache__` py_compile 08:38Z trước DECODE, gate CLEAR hai phía, đã xóa — tự khai §2.
- Ứng viên lane khác trong W1 (P2-postfix, §0/§5) báo để parent phán, T4 không tự kết luận F.
- Nộp trước FREEZE: 3 cờ T4-298 nộp ~10:05Z < FREEZE 10:35Z.

---
Batch stage: phase9-round298-t4.txt (LIMITS này + .done).
