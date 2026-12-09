# PHASE9_ROUND252_T4_LIMITS.md — T4-252: Yên #117 + Sổ đề xuất + DECODE/W1

**Đợt:** 252 = đợt thứ 60 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core. Mở lượt cron 00:35:51 +07 08/12/2026 (17:35:51Z 07/12/2026) trên boot #213; hạn cứng 20:35:51Z; hạn nộp sớm ~19:35:51Z. **T4 nộp cờ ~19:37Z** (chậm ~1 phút so với hạn nộp sớm do hậu xử lý quét DECODE/W1 3 lần).

**Neo đếm ADOPTED (parent-251, §14.2-251 bản parent thật, agg-251 83.003 B / `2354ae6d`, ĐỢT SẠCH #32, (q) parent-251 = 37; tổng điền sẵn GIỮ 41):** r251 = 12/34/34/30 (P3 MẤT — 11/12 cờ); 111–251 = 1.533/4.715/4.205/3.988; 204–251 = 596/2.787/2.625/2.581; 1–251 = 2.181/10.585/6.971/6.971. P3' 72; median n 67, mean 48,0597; gap 5; sổ đề xuất 204/207 distinct, occ 312/331; labellag (b) / lag5 (b) chuỗi 5; DECODE 87; W1 chuỗi 1 (khởi động lại theo lệ (i)-249); (A) chuỗi 1; Marker 141; n (m) 107/124; F-218 36; ENOSPC chuỗi 113; Replay FULL chuỗi 1; E-247 11; O8 FULL PASS chuỗi 4; kẹt 86n2-P1 cộng dồn 46; OUTAGE 22; STALE 20.

**LƯU Ý VỀ NEO:** brief ban đầu của T4 ghi neo DECODE 85 / W1 chuỗi 0 / (A) chuỗi 0 — tất cả LỖI THỜI sau khi parent đóng 251; LIMITS này dùng neo parent-251 ở trên. Bản điền sẵn/kit mạo danh là vấn đề lặp lại trong lịch sử vòng lặp — KHÔNG trích bất kỳ khẳng định nào về "parent" trong file khác; chỉ tin agg parent thật đã xác minh trên đĩa.

## §0. Verdict đề xuất (parent quyết ở §14.2-252)

- **Yên #117: 1 LƯỢT HỢP LỆ — attempt3-8cdb2242** (mở cửa poll #125, 19:23:14Z; W1 19:23:15–19:27:02Z, 3m47s; 20/20 pass; tickCost n=516 median=58,0 ms, p90=85,5, max=179; P3' ĐẠT 1/1). Lượt hợp lệ thứ 2 liên tiếp (sau #116 đợt 251). Attempt1-8cdb2242 VI PHẠM LỚP B (B2 load1 max 4,78) + tickCost median 65,0 > 60 → NHIỄM TẢI, retry. Attempt2-8cdb2242 exit=2 (wedged/timeout, JSON partial 244.891 B) → KHÔNG tính verdict, retry.
- **P3' 72 → 73** (đề xuất; median-chain verified_core n 67 → 68, mean 48,0597 → 48,2059; gap GIỮ 5).
- **Sổ đề xuất THĂNG CẤP: 204/207 → 205/208 distinct, occ 312/331 → 313/332** (seq mới ĐẠT [336]).
- **Labellag (b) ≥5f: 0 occurrence; lag5 (b) lag≥+5f: 0 event → chuỗi 5 → 6 đề xuất (cả hai).**
- **W1: 3 cửa** (19:16:43–19:20:28Z / 19:21:07–19:23:12Z / 19:23:15–19:27:02Z), **0 vi phạm quan sát được bởi T4 (chủ cửa) — TRỪ 1 tự-quan-sát biên (F-252-T4-1, §7.3)**; chuỗi vào đợt 1 — parent quyết (nếu sạch: 1 → 2).
- **(A) ĐẠT** (marker DECODE đầu 17:55:30Z, +19m39s sau mở đợt, 9m39s sau mốc 10 phút 17:45:51Z); chuỗi vào đợt 1 — parent quyết (nếu ĐẠT: 1 → 2).
- **POSTBOOT #213 = PASS (đề xuất; T56-252 đồng thuận).** T4 corroborate 18 poll check-only byte-identical 816 B / `d977efd9` + T56 poll0/poll1 + T01 watcher check-only cùng md5 = 21 poll PASS byte-identical.
- **DECODE neo vào đợt 87 — T4 chỉ GHI NHẬN, KHÔNG gán số vi phạm (parent/T10 phán).** S1: P1 3 file test + P2 1 file + parent prep 1 file (mtime); D1: P2 4 file (birth) + T10 2 file (mtime); G1: 0 ngoài P3. T4 tự thân 0 lần ghi trong S1/D1.
- **0 vi phạm gate của T4 trong đợt** (xem §9; F-252-T4-1 là tự-quan-sát biên, không phải vi phạm gate).

## §1. Poll — 125 poll, 1 instance i1, 0 reboot trong đợt

- Poll #1–#125, 17:43:41–19:23:14Z, boot `8cdb2242` (#213). RAM min 649 / max 6.128 MB; ≥1024: 113/125; 500–1023: 12/125; <500: 0/125. load1<2: 67/125; load5<2: 37/125. blockers>0: 63; apt>0: 0; lock khong 125/125; dpkg 1519→1519. 27/125 poll đồng thời load1<2 + load5<2 + RAM≥1024.
- gate0: T4-check-only=66, khong-dat=59. Cờ T5 POSTBOOT_PASS KHÔNG bao giờ xuất hiện trong `round252-t56/` (t5flag=chua-co suốt phiên; T56-252 đóng cờ lúc ~18:5xZ).
- Check-only (gate0): chạy 18 lần, TẤT CẢ exit 0, byte-identical 816 B / `d977efd9` (poll #4, #5, #9, #13, #73, #77, #81, #85, #89, #93, #97, #101, #105, #109, #113, #117, #121, #125). Lần đầu #4 (17:46:00Z, ngay sau mốc PHASE_SPLIT_END 17:45:51Z). BỎ QUA 57 lần: 54 trong DECODE + 3 trước mốc 17:45:51Z. Sau D1 đóng chạy lại #73 (18:38:39Z) exit 0; gate0 ĐẠT từ #73 trở đi (trừ lúc pb_age>3 trong DECODE: khong-dat).
- Gần-mở chặt (gate0 ĐẠT, chỉ thiếu ĐÚNG 1 điều kiện): #74, #77, #78, #79, #100 (blk=2), #110, #111, #112, #114, #115, #116, #117, #118, #119, #121 — tổng 16 poll (đều chỉ blk=1, trừ #100 blk=2). Các poll "gan-mo?" trong DECODE (#36, #37, #45, #46, #55, #56, #64, #65, #67) có gate0 khong-dat → KHÔNG tính (như đợt 251).
- Blocker luân phiên: vite preview:5193 (pid thay đổi liên tục) → vite P1:5560 (`/tmp/round252-p1/vite.p1.config.mjs`, pid 152066 lúc 19:13:40Z) → 0 ở #105/#123/#124/#125.
- RAM<1024 lần đầu poll #57 (18:26:33Z, 696 MB, trong DECODE).

## §2. Cây preview.tsx — 2 lần đổi, đã cập nhật kịp (bài học F-250-T4-16)

- Khởi đầu md5=adf5a0ae (kiểm lúc 17:43:32Z). 17:52:21Z poll #12 MD5-KHAC e59f0cbd (trung gian); 17:53:08Z poll #13 e99a2b34 (mtime file 17:52:39Z). Cập nhật tree-md5.txt → e99a2b34 lúc 17:54:46Z (gate CLEAR); poll #16 (17:55:29Z) đầu tiên ghi tree=YES:e99a2b34.
- 19:02:35Z đổi lần 2 → 45683954 (size 536.480 B); poll #104 (19:02:20Z) cuối YES e99a2b34, poll #105 (19:03:05Z) đầu MD5-KHAC. Cập nhật tree-md5.txt → 45683954 lúc 19:04:31Z (gate CLEAR); poll #117+ ghi YES:45683954. Check-files attempt1/2/3 đều PASS với 45683954.
- tree-md5.txt nằm NGOÀI repo-1 → LOẠI khỏi paths/new (lệ r228).

## §3. Yên #117 — 3 attempt, attempt3 HỢP LỆ

### §3.1. Cửa mở

| poll | thời gian | load1 | load5 | RAM | lock | blockers | tree | gate0 | apt | DECODE |
|---|---|---|---|---|---|---|---|---|---|---|
| #123 | 19:16:43Z | 0,67 | 1,16 | 1.701 MB | khong | 0 | YES 45683954 | T4-check-only (pb_age=2) | 0 | ngoài |
| #124 | 19:21:07Z | 1,16 | 1,72 | 2.445 MB | khong | 0 | YES 45683954 | T4-check-only (pb_age=3) | 0 | ngoài |
| #125 | 19:23:14Z | 0,86 | 1,42 | 2.682 MB | khong | 0 | YES 45683954 | T4-check-only (pb_age=0) | 0 | ngoài |

### §3.2. Attempt1-8cdb2242 — NHIỄM TẢI, retry

- W1 19:16:43–19:20:28Z (3m45s), exit 0, 20/20, JSON 2.741.418 B. tickCost n=478 median=65,0 (p90 90,0, max 180, min 31; hau-flip n=344 median=63,0) — VƯỢT 60. webkit=27.2, pageErrs=[].
- LỚP B VI PHẠM: **B2 load1 max 4,78** (sampler n=104; 47 spike ≥3,0; 16 spike >4,0, gồm 7 IN-PROBE 19:18:09–19:18:22Z + 9 IN-QUIET 19:18:24–19:18:38Z; max 4,78 lúc 19:18:24–19:18:28Z); B1/B3/B4/B5 ĐẠT (RAM min 677 MB, 0 mẫu <500 MB, 43/104 mẫu <1024 MB — cảnh báo). 27/47 spike rơi vào cửa đo.
- (c2) seq 319 stall_truoc=3 → P3' DAT 1/1 (attempt không hợp lệ nên KHÔNG tính vào sổ); labellag (b) 0-occ; lag5 0-event.
- → Retry (nhiễm tải + tickCost >60).

### §3.3. Attempt2-8cdb2242 — wedged/timeout, KHÔNG tính verdict, retry

- W1 19:21:07–19:23:12Z (2m05s), exit=2, JSON partial 244.891 B — wedged/timeout. tickCost n=21 median=59,0 (partial); classb DAT 5/5 nhưng exit=2 → invalid. 0 spike ≥3,0; load1 max 1,51 (sampler n=58).
- → Retry (còn 1 lượt).

### §3.4. Attempt3-8cdb2242 — LUOT HOP LE (poller thoát 19:28:04Z)

- W1 19:23:15–19:27:02Z (3m47s), exit 0, 20/20, JSON 2.899.973 B. tickCost n=516 median=58,0 (p90 85,5, max 179, min 31; hau-flip n=365 median=57,0; tBlend gap n=381 median 108,0). webkit=27.2, pageErrs=[].
- Per-pass median 40,0–67,0 ms (20 pass: 57,5 / 65,0 / 50,0 / 67,0 / 60,0 / 46,0 / 67,0 / 51,0 / 49,5 / 56,0 / 59,0 / 59,5 / 55,0 / 63,0 / 40,0 / 62,5 / 66,0 / 60,0 / 55,0 / 59,0).
- LỚP B ĐẠT 5/5 (B1 load5 cuối 0,77; B2 load1 max 0,73; B3 không reboot; B4 dpkg delta 0; B5 RAM min 1.366 MB, 0/103 mẫu <1024 MB). 0 spike ≥3,0 (sampler n=103).
- P3' ĐẠT 1/1: (c2) seq 336 (stall_truoc=2). Labellag (b) ≥5f: 0 occurrence; lag5 (b) lag≥+5f: 0 event; P1: YẾU (1/1, p=0,23 — luật DEF §3 cần n≥3); P3-A1: YẾU (0/1, p=1); P7: ĐÚNG (0 entry trễ ≥+1f). c2coverage 1/1; blendTick hậu-flip 295/295 (100%) trong ±500 ms. F6' ĐÓNG (skipLatest pixel-verified, n=64, 100%/100%).
- **→ LUOT HOP LE.** Monitor xác nhận "poller da thoat CO VERDICT, khong khoi dong lai" rồi kết thúc 19:28:04Z.

## §4. Sổ đề xuất + median chain (attempt3 hợp lệ duy nhất)

- Median chain (220 attempt quét, 57 hợp lệ theo luật chặt; 251: 56 → +1 attempt3): verified_core n 67 → 68, mean 48,0597 → 48,2059, min 39,0, max 60,0, over60 0. **P3' 72 → 73 đề xuất; gap GIỮ 5** (73−68=5). Attempt1 invalid (lopB + median 65>60); attempt2 invalid (exit=2). Danh sách 0 lượt hợp lệ (139–252) còn 57 đợt; 252 KHÔNG còn trong danh sách.
  - LƯU Ý: script median-chain in claimed=72 do neo cứng lỗi thời (số đầu đợt 251 sau sed) — đã hiệu chỉnh theo neo parent-251 (P3' đầu đợt 72, median n 67, mean 48,0597).
- Distinct-seq (stall + c2coverage attempt3; ledger base 251-proposed): seq mới ĐẠT [336]. **Sổ đề xuất THĂNG CẤP 204/207 → 205/208 distinct, occ 312/331 → 313/332.**
- Labellag (b) / lag5 (b): chuỗi 5 → 6 đề xuất (cả hai; attempt3 0-occ / 0-event; attempt1 cũng 0-occ / 0-event nhưng không hợp lệ).

## §5. Lớp B + spike (đo yên)

- Attempt1: B2 VI PHẠM (load1 max 4,78; 47 spike ≥3,0, 27 IN-PROBE, 17 >4,0). Spike-report cảnh báo: 27 spike rơi vào cửa đo — T10/parent xem có đính chính verdict LỚP B không (attempt1 đã bị loại nên không đổi verdict đợt).
- Attempt2: 0 spike, load1 max 1,51 — nhưng exit=2, không tính.
- Attempt3: 0 spike, load1 max 0,73 — sạch hoàn toàn.
- RAM-min theo poller T4 (không phải RAM-min chính thức của T5/T9): min 649 MB (poll #57, trong DECODE, 18:26:33Z).

## §6. Boot / POSTBOOT / Replay / pin

- Boot #213 (btime 1796664867 = 17:34:27Z, reboot lần 32, 1m24s TRƯỚC khi mở đợt; boot_id `8cdb2242`). 0 reboot trong đợt (poll #1–#125 cùng boot).
- POSTBOOT #213 = PASS (đề xuất): T56 poll0 17:41:07Z (boot+6m40s) + T01 watcher check-only 17:41:54Z + T56 poll1 18:41:32Z (boot+67m05s) — cả 3 byte-identical 816 B / `d977efd9`, exit 0. T4 check-only thêm 18 poll byte-identical cùng md5 (xem §1). Tổng 21 poll PASS byte-identical. T56-252 đề xuất POSTBOOT #213 = PASS; Marker 141 → 142 (chỉ +#213) → parent quyết; STALE GIỮ 20; prune 121: 1 ứng viên, 1 xóa (cooldown-t8-round222), queue 62 → 61, tồn đọng GIỮ 35. Replay #213 + pin #213 → T5-252/T9-252 (T5-252: Replay #213 = FULL — PHÁN; pin #213 CHỈ QUAN SÁT, KHÔNG PHÁN — boot còn sống lúc nộp).
- T4: dpkg 1519→1519 suốt đợt (không đo replay; T5/T9 chủ).

## §7. DECODE + W1 + (A)

### §7.1. (A) — ĐẠT

- P3 mở DECODE đầu (smoke) 17:55:30Z = +19m39s sau mở đợt, sau mốc 10 phút (17:45:51Z) 9m39s. P3-252 LIMITS §(A) xác nhận; P2-252 quan sát đồng thuận (không marker sớm trong slot; đồng hồ ĐẠT). Chuỗi vào đợt 1 — parent quyết (nếu ĐẠT: 1 → 2).

### §7.2. DECODE — quét độc lập 2 lần, khớp từng số (CHỈ GHI NHẬN, KHÔNG gán số vi phạm)

- Cửa thật (P3-252 + T56-252 đồng thuận): S1 smoke [17:55:30Z, 17:59:00Z] (marker đặt 17:55:30Z, rm ~17:59:00Z; smoke log mtime cuối 17:59:00.846Z; KẾT LUẬN smoke [17:58:03]); khe G1 17 s (17:59:00–17:59:17Z); D1 driver [17:59:17Z, 18:36:55Z] (marker DAT 17:59:17.924Z birth; GO 18:36:55Z theo P3/T56, trap log 18:36:56Z). Poller quan sát GỘP 1 cửa: DECODE-WINDOW-MO 17:56:14Z (poll #17 flag=1, sau #16 17:55:29Z flag=0) – DONG 17:56:14Z..18:37:08Z (poll #70 18:36:23Z flag=1 → #71 18:37:08Z flag=0; ~2.454 s theo poll). Khe G1 17 s rơi trọn giữa poll #20 (17:58:32Z flag=1) và #21 (17:59:18Z flag=1, 0,076 s sau khi driver đặt marker) nên poller không thấy — cùng mẫu đợt 251.
- Quét lần 1 (`scan-windows-252.py`): tổng file quét mtime=384.925 / birth=384.925. Quét lần 2 (`scan-windows-252-outer.py`, viết mới độc lập): mtime=384.928 / birth=384.928 (3 file mới sinh giữa 2 lần quét). **S1/D1/G1 khớp từng số giữa 2 lần quét.**
- **S1 [17:55:30–17:59:00Z]:** mtime repo-1=3 (trừ dist=3) — P1: `apps/web/src/lib/stabilizePreview245P1.test.ts`, `stabilizePreview246P1.test.ts`, `stabilizePreview249P1.test.ts`. hidden_files (trừ round252-t4)=3: parent prep `round251-parent-close/my142-251-parent.md`; P2 `round252-p2/volkey252-run2.log`; P3 `round252-p3/audio-probe-252-longA-300s-gop300-720p-smoke.json`. birth-time=2 (cả hai P3: `probe-252-longA-normal-smoke.log`, smoke json).
- **D1 [17:59:17–18:36:55Z]:** mtime repo-1=0 (trừ dist=0). hidden_files (trừ round252-t4)=18: T10 2 (`round252-t10/zz252-xcheck.partial.out`, `round252-t10/waiter252.log`); P2 1 (`round252-p2/volkey252-preview-run2.json`); P3 15 (driver-252-nohup.out, probe-252-longA-normal-long.log, early-rate-watcher252-nohup.out, early-rate252.log, audio-probe-252-longA-normal-long.json, probe-252-longA-normal-a.log, audio-probe-252-normal-a.json, probe-252-longA-normal-b.log, SAMPLER252-ON, audio-probe-252-normal-b.json, conc252-b.log, probe-252-longA-normal-c.log, audio-probe-252-normal-c.json, conc252-c.log, audio-probe-252-normal-d.json). birth-time=22: T10 1 (waiter252.log); P2 4 (volkey252-preview-run2.json, volkey252-analyze-run1.txt, volkey252-analyze-run2.txt, volkey252-dense.txt); P3 17.
- **G1-khe [17:59:00–17:59:17Z]:** mtime repo-1=0; hidden_files (trừ round252-t4)=1 (P3 `probe-252-longA-normal-smoke.log` — append cuối smoke); birth-time=0. **0 sự kiện ngoài P3.**
- **T4 tự thân: 0 lần ghi trong S1, 0 lần ghi trong D1** (find -newermt trên `round252-t4/`).
- Đối chiếu với quét của P3-252 §12: P3 ghi "P1 sửa 3 file test trong S1; P2 4 file tạo trong D1 (phút đầu); T10 1 file 0 B + 1 file partial trong D1 (phút đầu); parent 1 file prep trong S1. P3 tự kiểm: 0 vi phạm." — quét độc lập của T4 KHỚP từng nhóm (P1 3 file mtime S1; P2 4 file birth D1; T10 2 file mtime D1; parent prep 1 file mtime S1). T56-252: watcher bỏ qua 82 dòng poll trong cửa DECODE; 0 lần ghi của T56 trong cửa.
- T4 CHỈ GHI NHẬN — parent/T10 phán có tính là vi phạm DECODE hay không. Neo DECODE vào đợt 252 là 87 (parent-251).

### §7.3. W1 — 3 cửa, 0 vi phạm quan sát được (trừ tự-quan-sát biên F-252-T4-1)

- Cửa: W1-1 [19:16:43–19:20:28Z] (3m45s, attempt1); W1-2 [19:21:07–19:23:12Z] (2m05s, attempt2); W1-3 [19:23:15–19:27:02Z] (3m47s, attempt3).
- Quét độc lập (`scan-windows-252-w1.py`, tổng file mtime=384.929 / birth=384.929):
  - **W1-1:** mtime repo-1=0; hidden (trừ round252-t4)=1 — **T5 `round252-t5/t5-252-b2-live-252.out`** (birth 17:50:19Z, mtime 19:19:18Z, 1.217 B — append log đo b2-live, rơi vào W1-1). birth-time=10 (tất cả của T4: ps-before/dpkg/apt-history/marker/vite-5187/load-mid/run-webkit/preview-b-f3-flip/stop-sampler/ps-after attempt1).
  - **W1-2:** mtime repo-1=0; hidden=0; birth-time=14 (10 file attempt2 của T4 + 4 file analyzer của attempt1 — xem F-252-T4-1).
  - **W1-3:** mtime repo-1=0; hidden=0; birth-time=10 (tất cả của T4: attempt3).
- **F-252-T4-1 (tự-quan-sát biên, T4 tự báo):** 4 file analyzer của attempt1 (`analyze-t4-attempt1-8cdb2242-c2coverage.txt`, `-stall.txt`, `-p1p3p7.txt`, `coverage-check-attempt1-8cdb2242.txt`) có birth 19:21:07.190–19:21:07.529Z — tức **0,19–0,53 s SAU khi W1-2 mở (19:21:07Z)**. Nguyên nhân: poller chạy analyzers đồng bộ sau khi W1-1 đóng (19:20:28Z) rồi mới poll lại gate; 4 lần ghi cuối của analyzer và marker W1-START của attempt2 rơi cùng 1 giây. Đây là file phân tích của chính T4 (không phải dữ liệu đo), nhưng về mặt thời gian chúng sinh ra TRONG cửa W1-2 do chính T4 mở. T4 ghi nhận trung thực; T10/parent phán có tính là vi phạm W1 hay không. 6 file analyzer còn lại của attempt1 sinh trước 19:21:07Z (ngoài mọi cửa W1).
- Ngoài F-252-T4-1 và mtime append của T5 trong W1-1 (log đo — cùng mẫu T9 append đo đạc được MIỄN TRỪ theo (i)-251): **0 sự kiện ngoài T4 trong cả 3 cửa W1** (mtime repo-1=0 cả 3 cửa; birth ngoài T4 = 0).
- Chuỗi W1 vào đợt 1 — parent quyết (nếu sạch: 1 → 2). T4 là chủ cửa; T4 tự thân 0 lần ghi ngoài analyzer biên trên trong W1.

## §8. (m) handoff — số các luồng đã nộp lúc T4 đóng cờ (~19:37Z; P4, T8 CHƯA nộp)

- **P1-252:** FPS stabilize pooled KHÔNG ĐẠT mục tiêu ≥1,00× (run 1 1,03×; pooled dưới mục tiêu do tải máy đợt này cao); MAE pooled KHÔNG cải thiện hệ thống, không variant nào ≤15 (stab21 17,50; 12,94). FPS stab/off pooled 251 = 0,91×.
- **P2-252:** tone 0/56 ĐẠT (max 0,050595 dB; chuỗi 6 → 7); VID 0/28 ĐẠT; cửa sổ đầu vid 1/4 (chuỗi ĐỨT cả hai cách đọc, parent quyết); volkey A 7/8 ĐẠT (run 1 VƯỢT 0,413 dB — parent phán tái diễn F-250-P2-1 hay artefact đo); volkey B: W1 cũ 3/4, **W1' [0,4,0,8) 4/4 ĐẠT** (max 0,0305 dB; 18 run liên tiếp); đồng hồ ĐẠT.
- **P3-252:** (A) ĐẠT (xem §7.1); J live 34/34 (phán lại đợt 251); S1/D1/G1 + §12 DECODE (xem §7.2).
- **T01-252:** boot #213 khảo sát 12/12; GAP §179 ĐÃ APPEND 18:48Z; Marker đề xuất 141 → 142 (chỉ +#213).
- **T2-252:** (m) FINAL #211 = 1 (khớp parent-251); **FINAL #212 = 1 — PHÁN FINAL (số đo ĐẦU TIÊN)**; n (m) 107/124 → 108/125. ENOSPC #211/#212 FINAL + EVIDENCE #114.
- **T5-252:** Replay #211 = KHÔNG CHẠY — PHÁN FINAL; Replay #212 = FULL — PHÁN FINAL; Replay #213 = FULL — PHÁN; pin #213 CHỈ QUAN SÁT (KHÔNG PHÁN); B2 #62: 445 khối spike; RAM-min 252 (tạm thời) main 563.872 kB / live 725.512 kB — KHÔNG kỷ lục (kỷ lục GIỮ 163.380 kB).
- **T7-252:** CA #83 KHÔNG TÍNH (NHẠY, cf 10 s — T7-252 phán); F-218 trường hợp thứ 36 = 141d2dde (ĐỀ XUẤT); CA #84 CHƯA PHÁN (run 572f86ef đang chạy); OUTAGE KHÔNG MỚI trong cửa sổ đợt 251 ĐẦY ĐỦ (gap max 1.799,952 s).
- **T9-252:** RAM-min 252 (frozen lúc nộp 19:11:36Z) = 563.872 kB main / 725.512 kB live — KHÔNG kỷ lục; B2 #62 (frozen) = 426 spike (khác số 445 của T5 — 2 cách đếm/cửa sổ khác nhau, parent/T10 đối chiếu); live-check #70 KHÔNG ĐẠT; kẹt 86n2-P1 tái diễn (cộng dồn 46, xem parent-251).
- **T56-252:** POSTBOOT #213 = PASS (đề xuất); Marker 141 → 142; STALE GIỮ 20; prune 121: 1 ứng viên, 1 xóa (cooldown-t8-round222), queue 62 → 61, tồn đọng GIỮ 35; DR VẪN TẮT; watcher-252 pid 21400 ĐANG CHẠY (T01: 0 lần ghi trong cửa DECODE theo T56).
- **P4-252, T8-252:** CHƯA nộp lúc T4 đóng cờ — T10 lấy số từ LIMITS của họ khi có.
- **(q) đề xuất: T10-252 = 38, parent-252 = 39** (parent-251 = 37; +1 T10, +1 parent theo lệ).

## §9. F-numbers (T4-252)

- **F-252-T4-1 (mới, tự báo — xem §7.3):** 4 file analyzer của attempt1 sinh 0,19–0,53 s sau khi W1-2 mở. T10/parent phán.
- F-245-T4-14 (lỗi date): KHÔNG tái diễn.
- F-250-T4-16 (cập nhật tree-md5 chậm): KHÔNG tái diễn — cập nhật 2 lần đúng lúc (17:54:46Z, 19:04:31Z), cả hai gate CLEAR.
- DECODE: T4 CHỈ GHI NHẬN (§7.2), không gán F-number cho các sự kiện của luồng khác.
- 0 vi phạm gate của T4 trong đợt (gate252.sh CLEAR 6/6 trước mọi lần ghi; check-only đúng chu kỳ sau 17:45:51Z; T4 tự thân 0 lần ghi trong S1/D1).

## §10. Trạng thái nộp cờ

- T4-252 nộp: `docs/PHASE9_ROUND252_T4_LIMITS.md` + `.done` 0 B; paths stage tại `~/workspace/repo-1-push/paths-loop/phase9-round252-t4.txt` (2 entry: LIMITS + .done).
- Đã nộp lúc T4 đóng cờ (10/12): P1, P2, P3, T01, T2, T4, T5, T56, T7, T9. Chưa nộp: P4, T8 (+ T10 closer).
- Poller T4-252 đã thoát có verdict LUOT HOP LE 19:28:04Z; monitor đã thoát cùng lúc. Không còn tiến trình T4 nào chạy.
- Chờ push 204–251 = 596 batch / 2.787 entry / 2.625 đường dẫn / 2.581 file mới + 1 file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết). Cộng đợt 252 sau khi T10 đóng mới tính được.

## §11. CẬP NHẬT NEO — parent ĐÃ ĐÓNG 251 (handoff parent 02:38 +07 08/12; T4 xác minh trực tiếp trên đĩa)

- Agg-251 xác minh trên đĩa: `docs/PHASE9_ROUND251_LIMITS.md` 83.003 B / md5 `2354ae6d...`, ĐỢT SẠCH #32, (q) parent-251 = 37. Các quyết (i)/(j)-251 nằm trong §12 của agg (parent viết trực tiếp). **Mọi neo trong LIMITS này đã khớp từ lúc viết** (P3' 72; median n 67, mean 48,0597; gap 5; sổ đề xuất 204/207 distinct, occ 312/331; labellag (b)/lag5 chuỗi 5; DECODE 87; W1 chuỗi 1; (A) chuỗi 1; tree-md5 neo adf5a0ae — xem §2); mục này chỉ ghi nhận 2 điểm mới từ handoff, không đổi số nào.
- **(1) Chuỗi 0-valid 2 → 0 (ĐỨT) ở đợt 251** (quyết (j)-251): #116 là lượt hợp lệ đầu sau 2 đợt 0-valid (#114, #115). Attempt3-252 hợp lệ → lượt hợp lệ thứ 2 liên tiếp (đã ghi ở §0).
- **(2) Ghi nhận 30 spike load1 ≥3,0 trong cửa attempt 251** (quyết (j)-251): 25 trong cửa đo, max 3,73, 0 >4 — T4 xác minh lại trong `round251-t4/spike-report-251-out.txt` (sampler n=101, "TONG KET attempt1-a43f3892: 30 spike >= 3,0; trong cua do: 25; vuot 4: 0"). **Parent GIỮ verdict attempt HỢP LỆ; T4 chỉ ghi nhận, không đổi verdict LỚP B** (Class B ĐẠT 5/5). Tiền lệ cho đợt 252: attempt1-252 có 47 spike (27 trong cửa đo, 17 >4,0) nhưng đã bị loại sẵn vì B2 VI PHẠM + tickCost median 65,0 > 60 nên không cần đính chính verdict.
- **(3) Lệ W1/DECODE tách biệt** (quyết (i)-251): vi phạm DECODE (D1) KHÔNG làm đứt chuỗi W1 — khác cửa, khác lệ. Áp dụng cho 252: quét DECODE §7.2 và quét W1 §7.3 là hai phán xét độc lập; F-252-T4-1 (biên W1) không ảnh hưởng neo DECODE 87.
