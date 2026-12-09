# PHASE9_ROUND236_T4_LIMITS.md — T4-236 (đo yên #103 + sổ đề xuất)

- Đợt: 236 (đợt thứ 46 theo hướng mới — Editing Core, Audio Mixer tiếp tục)
- Luồng: T4 (đo yên #103 + sổ đề xuất)
- Boot lúc mở đợt: #186; boot lúc đo: #186 (không reboot trong lúc đo); reboot #186→#187 lúc 09:29:46Z TRONG LÚC HẬU XỬ LÝ (xem §6/F-236-T4-6)
- Hạn cứng: 11:35:51Z 05/12/2026. LIMITS này soạn xong TRƯỚC, kiểm gate CLEAR 10:00:42Z rồi ghi ngay (bài học F-235-T4-13 — không lặp race 98 s của đợt 235). Mtime file là giờ ghi thật của bản này; T4 KHÔNG ghi số mtime vào nội dung file (tránh sai như F-235-T4-13) — số đo stat sau khi ghi báo trong bản nộp cờ của T4.
- Mốc đợt 235 (parent §14.2-235 bản 19 bullet, aggregate 79.738 B / `69282eb7`, đọc lúc ~09:00Z): yên #102 1/1 ĐẠT; chuỗi 0-valid 1 → 0; P3' 65; median n=60, mean 48,0917; sổ đề xuất 183/186 distinct, occ 271/290, CHƯA THĂNG CẤP; labellag (b) + lag5 đều chuỗi 0; DECODE chuỗi 37; W1 chuỗi 0. LƯU Ý — aggregate-234/235 + GAP ĐỔI TRONG LÚC T4 ĐO (xem §7.3/F-236-T4-14): các số nền trên trùng khớp cả hai bản §14.2-235 (19 bullet đọc lúc ~09:00Z và 17 bullet sau 09:23:41Z).

## §1. Verdict — Yên #103: 1/1 — ĐẠT (attempt2 hợp lệ; attempt1 wedged, retry)

- **F-236-T4-1: Yên #103 1/1 ĐẠT.** Attempt1 exit 2 (PAGE-WEDGED sau pass 2, 2/20 — writePartial c2DrawLog TIMEOUT 30 s, cả 3 fetch timeout; KHÔNG phải nhiễm tải: load1 max 1,75, LOP B ĐẠT 5/5) → lượt wedged, KHÔNG tính verdict, retry đúng luật. Attempt2 exit 0 (20/20) + LOP B ĐẠT 5/5 + tickCost median 51,0 ms ≤ 60 → **LUOT HOP LE**. Chuỗi 0-valid GIỮ 0 (đề xuất, parent quyết).
- Sổ đề xuất: **187/190 distinct, occ 276/295 — CHƯA THĂNG CẤP** (đề xuất, parent quyết riêng; xem §3).
- Labellag (b) att2 (hợp lệ): 0 occ ≥5f + lag5 0 event — cả hai chuỗi 0 GIỮ 0 (xem §4).
- **F-236-T4-5: P3-A1 ĐÚNG (5/5, p=0,00090)** — chuỗi ĐÚNG tiếp tục (234: 2/5 SAI; 235: 6/7 ĐÚNG; 236: 5/5 ĐÚNG). P1 ĐÚNG (5/5, p=2,9e-05). P7 ĐÚNG.
- **F-236-T4-13: T4 TỰ BÁO 1 VI PHẠM DECODE — hậu xử lý ghi trong cửa** (quét + distinct-seq re-run ghi 09:26:20–09:29:09Z trong cửa DECODE mở 09:26:18Z; xem §7.3). Đề xuất parent phán VI PHẠM (chuỗi DECODE đang 37). Nội dung các file đều đúng (số liệu đã kiểm độc lập; chỉ thời điểm ghi vi phạm).
- **F-236-T4-14: Aggregate-234/235 + GAP ĐỔI TRONG LÚC T4 ĐO** (ghi nhận, KHÔNG phán nguồn gốc — parent quyết; xem §7.3).
- **F-236-T4-6: Reboot #186→#187 lúc 09:29:46Z** (btime 1796462986, boot_id `d41699ba-…`) — xảy ra TRONG LÚC HẬU XỬ LÝ của T4 (sau khi poller thoát 09:23:00Z); đo yên không ảnh hưởng; mọi file T4 còn nguyên trên /home (đã kiểm lại sau reboot 09:32:45Z).

## §2. Attempt 1/2 — bảng chi tiết (boot #186, `ab53b4ba`)

### Attempt1 — exit 2, PAGE-WEDGED sau pass 2 (2/20), KHÔNG tính verdict

| Hạng mục | Giá trị |
|---|---|
| Cửa W1a | 09:16:39–09:18:37Z (marker att1 09:16:39.194Z; W1-ACTIVE xoa lúc trap EXIT 09:18:37Z) |
| Probe-start | 09:16:41Z |
| Partial JSON | pass 1 09:16:59Z; pass 2 09:18:33Z (258.130 B) |
| Wedge | writePartial c2DrawLog TIMEOUT sau 30.000 ms (sau pass 2) — cả 3 FETCH ĐỀU TIMEOUT; PAGE-WEDGED, thoát sau pass 2 |
| Inner-end | 09:18:37Z (attempt-done), probe_exit=2; sampler mẫu cuối 09:18:34Z |
| tickCost (partial) | n=26, median 62,0 ms (p90 79,0; max 85; min 33) — KHÔNG tính verdict |
| Hậu flip | n=0 (không có flip — wedged trước flip) |
| Coverage | (c2)=0 — không có seq |
| LOP B | **ĐẠT 5/5** (load1 max 1,75; RAM min 1.380 MB) — wedge KHÔNG do tải |

- (c2) seqs: [] (không có); stall: không kiểm được; P1/P3-A1/P7: không kiểm được (không có flip).
- Wedge cùng failure mode với yên #101 đợt 234 (cả 3 attempt wedged); khác: lần này chỉ 1 attempt wedged rồi retry thành công.
- F6': không kiểm lại trong đợt này (ngoài phạm vi đo yên/sổ của T4-236); trạng thái ĐÓNG từ 233 giữ nguyên.

### Attempt2 — exit 0, 20/20, LUOT HOP LE

| Hạng mục | Giá trị |
|---|---|
| Cửa W1b | 09:18:39–09:22:21Z (marker att2 09:18:39.648Z) |
| Probe-start | 09:18:54Z |
| Flip | wallMs=27.517 (sau pass 5) |
| JSON 20/20 | 09:20:18Z (3.369.876 B) |
| Inner-end | 09:22:15Z (sampler) / 09:22:21Z (attempt-done), probe_exit=0 |
| tickCost | n=613, median 51,0 ms (p90 74,0; max 103; min 28) |
| Hậu flip | n=448, median 51,0 ms |
| Coverage | 5/5 |
| LOP B | **ĐẠT 5/5** |

#### LOP B attempt2 — ĐẠT 5/5

| Lớp | Kết quả | Chi tiết |
|---|---|---|
| B1 | ĐẠT | load5 cuối 1,66 |
| B2 | ĐẠT | load1 max 2,24 ≤ 4; 0 spike ≥3,0 (xem §5) |
| B3 | ĐẠT | không reboot trong attempt |
| B4 | ĐẠT | dpkg delta 0, pgrep apt/dpkg 0 |
| B5 | ĐẠT | RAM min 953 MB, 0 mẫu <500 MB, 1 mẫu <1024 MB |

- (c2) seqs **[226, 324, 373, 396, 448]**; stall **5/5 ĐẠT** (stall_truoc 5, 3, 5, 2, 7).
- **P1 ĐÚNG** (5/5, p=2,92772e-05).
- **P3-A1 ĐÚNG** (5/5, p=0,000898271).
- **P7 ĐÚNG** (tre ≥+1f: 0).

## §3. Sổ đề xuất — 187/190 distinct, occ 276/295 (CHƯA THĂNG CẤP)

- **F-236-T4-2: Sổ đề xuất 187/190 distinct, occ 276/295.** Ghi union (c2) cả 2 attempt (tiền lệ F-232-T4-2: lượt không hợp lệ vẫn ghi seq vào proposed):
  - Att1 (wedged, chẩn đoán): seqs [] — 0 seq mới, không đổi sổ.
  - Att2 (hợp lệ): seqs [226, 324, 373, 396, 448], stall 5/5 ĐẠT, occ 5/5 — mới [226, 373, 396, 448] (proposed) / [226, 373, 396, 448] (variant); 324 đã có trong sổ.
  - Cộng dồn: distinct 183/186 → 187/190 (+4/+4); occ 271/290 → 276/295 (+5/+5). **CHƯA THĂNG CẤP** (đề xuất — parent quyết riêng).
- Cách ghi: chạy `distinct-seq-236.py` 2 lần nối tiếp — att1 trước (ledger 235-proposed → trung gian), att2 sau (trung gian → 236-proposed) — để `per_round[236]` là attempt hợp lệ att2; `valid_rounds_p3` trong sổ 58 → 60 (số lượt-chạy-đóng-góp, KHÔNG phải số lượt hợp lệ đứng — xem §3 đợt 235). Lần chạy đầu (09:23:55Z, khe sạch) và lần chạy lại để lưu console output (09:29:09Z — TRONG cửa DECODE, xem F-236-T4-13) cho kết quả Y HỆT nhau (định trị — đã đối chiếu: proposed 187/190, occ 276/295 cả hai lần).
- Biến thể nếu không chấp nhận 230-proposed (chạy nối từ ledger-235-variant-no230): **181/184 distinct, occ 268/287**.
- File: `distinct-seq-ledger-236-proposed.json`, `distinct-seq-ledger-236-variant-no230.json`, `distinct-seq-236-out.txt` (log 4 lần chạy: 2 proposed + 2 variant).

## §4. Median chain / labellag / lag5

- **F-236-T4-3: Median chain n 60 → 61, mean 48,0917 → 48,1393 ms; min 39,0; max 60,0; over_60 0. P3' 65 → 66 (đề xuất, parent quyết); gap với P3' (66) GIỮ 5.** Lượt hợp lệ mới: att2 median 51,0 ms. Chuỗi 0-valid GIỮ 0 (đề xuất, parent quyết).
- Ledger xcheck: khop 10/47, lech 2 (lịch sử 141/142 — giống hệt 234/235); problems chỉ là các round 128–129 thiếu attempt-done (đã biết) + round 190/223 không có thư mục (đã biết).
- **F-236-T4-4: Labellag (b) att2 (hợp lệ) 0 occ ≥5f + lag5 0 event — cả hai chuỗi 0 GIỮ 0.**
  - Labellag (b): 0 occ ≥5f (skippedLatest=0: n=576, median 1f, p90 3f, max 4f, min −12f, ≥5f: 0, ≥10f: 0, lag<0: 57). Phân phối (a): n=576, median 1f, p90 3f, max 4f, min −12f, ≥5f: 0, ≥10f: 0, lag<0: 57.
  - Lag5: **0 event** (0 occ lag ≥+5f).
  - Att1 (wedged, chẩn đoán): không có flip — không phân tích được lag5; labellag không có skippedLatest=0 — không tính vào chuỗi.
- File: `median-chain-236.json` (ghi 09:24:47Z, khe sạch), `distinct-seq-236-out.txt`.

## §5. B2 / spike

- Spike report (ngưỡng load1 ≥3,0):
  - Att1: **0 spike** (sampler n=56, load1 max 1,75). Không spike nào ≥3,0.
  - Att2: **0 spike** (sampler n=100, load1 max 2,24). Không spike nào vượt 4; không có cửa đo nào bị nhiễm.
- File: `spike-report-236-out.txt` (ghi 09:23:59Z, khe sạch).
- Cửa W1 (spike-report xác nhận từ sampler): att1 09:16:39–09:18:37Z (probe-start 09:16:41Z, JSON 20/20 None — wedged); att2 09:18:39–09:22:21Z (probe-start 09:18:54Z, JSON 20/20 09:20:18Z, inner-end 09:22:15Z).

## §6. Boot / POSTBOOT / REDO / scripts

- **F-236-T4-6: Không reboot trong lúc đo.** Boot #186 suốt 2 attempt: btime 1796455733 = 07:28:53Z, boot_id `ab53b4ba-7a62-4d75-98a8-f228ee4920fb` (T4 xác minh trực tiếp từ /proc).
- **Reboot #186→#187 lúc 09:29:46Z** (btime 1796462986, boot_id `d41699ba-d4d8-48df-bc43-8e76beb67bc0`; systemd PID 1 start 09:29:46Z — T4 xác minh trực tiếp sau reboot). Boot #186 sống **7.253 s** (1796462986 − 1796455733). Reboot xảy ra TRONG LÚC HẬU XỬ LÝ (sau khi poller thoát 09:23:00Z, giữa lần chạy distinct-seq đầu 09:23:55Z và lần chạy lại 09:29:09Z), KHÔNG lên kế hoạch, lần thứ 6 liên tiếp; đo yên KHÔNG ảnh hưởng. Mọi file T4 còn nguyên trên /home (đã kiểm lại sau reboot 09:32:45Z: ledger 187/190 + median-chain n=61 khớp nội dung đã báo). POSTBOOT #187 thuộc T56-237; P3 driver bị giết giữa long att1 (pha 2, 11 s) rồi khởi động lại 09:31:26Z trên #187 (xem §7.1).
- **F-236-T4-7: Gate0 = T5 PASS cả 22 poll** (cờ T56 `round236-t56/POSTBOOT_PASS`, 315 B, mtime 08:59Z ≥ boot, ghi boot_id khớp #186; POSTBOOT #186 PASS — xem LIMITS T56-236). Check-only của chính T4 chạy poll #13 (PB=0) + #21 (PB=0) — chỉ làm dự phòng, gate0 chính vẫn là cờ T5.
- **F-236-T4-8: Poller 1 instance đo thật (22 poll, exit 0 lúc 09:23:00Z) + 0 test.** KHÔNG CHẠY POLL_TEST — bỏ qua có ý để tránh tải WebKit trong khe tách pha P2 10 phút đầu đợt (thử nghiệm (A), parent (n)-235): poller giữ cửa đóng + bỏ qua check-only đến 09:10:00Z (các poll #1–#12 đều ghi "check-only BO QUA (khe tach-pha P2)"). Cửa mở lần đầu poll #21 09:16:38Z (sau khi DECODE đóng 09:16:38Z — W1a mở 09:16:39Z, 1 s sau). Hạn cắt poller 10:30Z không tới.
- **F-236-T4-10: Không có lỗi setup.** `check-files-236.sh` PASS trước attempt1 và attempt2 (mọi md5 khớp: probe 4291e539, b.json 078938cf, vite config e3e874e1, 10 analyzer; preview.tsx 4ee77197 == tree-md5.txt) — quy tắc đợt 158 đã tuân thủ (kiểm trước khi poller chạy: `check-files-236.sh setup` PASS lúc ~09:01Z).
- **F-236-T4-11: 5 script T4-227 md5 nguyên** (f9b49ec0 run-attempt-227.sh, ca232bcc run-analyzers-227.sh, 65d26aa2 distinct-seq-227.py, adadb0d5 spike-report-227.py, 9825de19 check-files-227.sh — kiểm lại trong `round227-t4/`).
- REDO: T4 không kiểm thêm trong đợt này (F-226-T8-9 ĐÃ ĐÓNG WONTFIX-by-design bởi parent (k)-233).

## §7. Poll / W1 / DECODE

### §7.1 Poller

- Instance 1 (đo thật): 22 poll, 09:01:34–09:18:39Z; RAM 713–3.074 MB (≥1024: 20/22; <500: 0/22); load1<2 8/22, load5<2 5/22, blockers>0: 4, apt>0: 0; gate0 T5 22/22; dpkg 1519 → 1519; load1<2 + load5<2 + RAM≥1024 đồng thời: 3/22 (#20, #21, #22).
- Không có instance test (xem F-236-T4-8).
- Cửa DECODE quan sát trong phiên poll (poll flag): **#1 09:13:37–09:16:38Z (~181 s)** — xem `decode-windows-236.txt` (poller ghi lúc thoát 09:23:00Z). Đây là cửa DECODE duy nhất trong phiên poll (P3 pass — T4 không phán pass nào; xem LIMITS P3-236).
- Cửa DECODE sau phiên poll (quan sát bằng kiểm marker + log P3): **#2 09:26:18Z–09:29:46Z** (P3 driver-236 chạy lại sau lần đo yên; marker stale qua reboot #186→#187 09:29:46Z — driver bị giết giữa long att1 pha 2, 11 s) + **#3 09:31:26–09:59:02Z** (P3 khởi động lại driver trên #187: long att1 xong 09:36:34Z, normal-a 09:42:29Z, normal-b 09:47:55Z, normal-c 09:52:52Z, normal-d chạy đến 09:59:02Z; marker gỡ bởi trap khi driver kết thúc). T4 KHÔNG ghi file nào trong cửa #3 (chỉ chờ + kiểm marker, xem §7.3); các lần ghi trong cửa #2 là vi phạm tự báo (xem F-236-T4-13).

### §7.2 Quét W1 (2 cửa W1a/W1b)

- Quét trong: **365.408 file**; quét ngoài độc lập: **365.418 file** (chênh 10 file do file mới sinh giữa hai lần quét).
- mtime trong cửa: repo-1: W1a=0, W1b=0 cả hai lần quét. hidden_files (trừ round236-t4): W1a=1, W1b=1 cả hai lần quét — CÙNG 2 file của parent (xem F-236-T4-9).
- Birth-time trong cửa (độ hạt giây): W1a 11, W1b 16 cả hai lần quét (10 file của chính T4 + 1 file P1 ở W1a; 5 file analyzer att1 + 10 file att2 của chính T4 + 1 file parent ở W1b — xem chi tiết dưới).
- **F-236-T4-9: 2 ứng viên W1 — parent/T10 phán, T4 không tự phán:**
  1. **Parent**: `round235-parent-verify/my142-235-parent.md`, mtime **09:18:13.320Z** trong W1a (09:16:39–09:18:37Z); birth 09:11:56.588Z (ngoài cửa).
  2. **Parent**: `round235-parent-verify/write142-235-parent.py`, birth = mtime **09:21:29.108Z** trong W1b (09:18:39–09:22:21Z).
  Cả hai đều là file trong thư mục verify của parent (liên quan đóng lại đợt 234/235 — xem F-236-T4-14). Lần ghi aggregate-234 (mtime 09:16:22Z) và aggregate-235 (mtime 09:23:41Z) đều NGOÀI 2 cửa W1 của T4 — T4 ghi rõ để parent/T10 khỏi mất công.
- Không phải vi phạm (ghi rõ để parent/T10 khỏi mất công — đã chứng minh bằng birth time phụ-giây, cùng mẫu F-235-T4-9):
  - 5 file analyzer att1 (`analyze-t4-attempt1-*-perpass/c2coverage/stall/p1p3p7.txt`, `coverage-check-attempt1-*.txt`) có birth 09:18:39.138–.436Z — nhìn ở độ hạt giây thì rơi vào W1b (mở 09:18:39Z), nhưng ở độ hạt phụ-giây chúng sinh TRƯỚC `marker-t4-attempt2` (09:18:39.648Z) — tức trong khe giữa 2 attempt, do chính run-analyzers att1 ghi (poller đã chờ marker sạch trước khi chạy analyzer; analyzers att1 chạy 09:18:37–09:18:39Z, trước khi W1-ACTIVE att2 được tạo).
  - 1 file P1 (`round236-p1/out/s-soloV3.mp4`, 72.499 B) có birth **09:16:39.179Z** — nhìn ở độ hạt giây thì rơi vào W1a (mở 09:16:39Z), nhưng ở độ hạt phụ-giây nó sinh TRƯỚC `marker-t4-attempt1` (09:16:39.194Z) 15 ms — tức trước khi W1-ACTIVE att1 được tạo — trong khe trước cửa, do P1 render (file tiếp tục được ghi đến mtime 09:24:44Z, ngoài cửa).
- File quét: `scan-windows-236-out.txt` (xong ghi 09:26:20Z — TRONG cửa DECODE #2, xem F-236-T4-13), `scan-windows-236-outer-out.txt` (xong ghi 09:26:55Z — TRONG cửa DECODE #2, xem F-236-T4-13).

### §7.3 DECODE — T4 TỰ BÁO 1 VI PHẠM (hậu xử lý ghi trong cửa) + aggregate đổi trong lúc đo

- **F-236-T4-13: T4 TỰ BÁO — hậu xử lý ghi TRONG cửa DECODE #2 của P3 (mở 09:26:18.782Z).**
  - Cửa DECODE #2: mở **09:26:18.782Z** (P3 driver-236 touch `DECODE-MEASURING` cho driver chạy lại sau lần đo yên) — marker stale qua reboot 09:29:46Z (driver bị giết giữa long att1); P3 gỡ marker cũ + khởi động lại driver 09:31:26Z trên #187.
  - Các lần ghi vi phạm (cùng 1 phiên hậu xử lý, 1 cửa DECODE — T4 báo gộp 1 F-number, parent có thể tách):
    1. `scan-windows-236-out.txt` — xong ghi **09:26:20.705Z** (1,9 s sau khi marker mở; lệnh quét chạy từ 09:25:14Z lúc gate CLEAR — quét xong TRỄ vào cửa).
    2. `scan-windows-236-outer-out.txt` — xong ghi **09:26:55.209Z** (lệnh chạy hoàn toàn trong cửa).
    3. `distinct-seq-ledger-236-intermediate-att1.json` + `distinct-seq-ledger-236-proposed.json` + `distinct-seq-ledger-236-intermediate-att1-variant-no230.json` + `distinct-seq-ledger-236-variant-no230.json` + `distinct-seq-236-out.txt` — ghi **09:29:09.690–09:29:09.910Z** (lần chạy lại distinct-seq để lưu console output).
  - Nguyên nhân — **kiểm gate gộp chung với lệnh ghi trong cùng 1 exec, T4 nhận trách nhiệm đầy đủ:** lần kiểm gate trước lệnh quét (09:25:14Z) CLEAR đúng lúc đó; marker được tạo 09:26:18Z — GIỮA lúc quét đang chạy; lệnh quét ngoài + distinct-seq re-run chạy tiếp mà KHÔNG kiểm gate lại trước mỗi lần ghi (exec gộp "kiểm + ghi" nên kết quả kiểm đến quá muộn để chặn ghi). Đúng mẫu lỗi của F-235-T4-13 nhưng qua biên khác (lần này không phải file-tool trễ 98 s mà là exec gộp kiểm+ghi + tiến trình quét dài 65 s chạy xuyên qua biên marker).
  - **Đề xuất parent phán VI PHẠM** (chuỗi DECODE đang 37). Nội dung các file đều đúng (số liệu đã kiểm độc lập ở §2–§6; lần chạy lại distinct-seq cho kết quả Y HỆT lần chạy đầu 09:23:55Z — đã đối chiếu: proposed 187/190, occ 276/295 cả hai lần; chỉ thời điểm ghi vi phạm).
  - Các lần ghi khác của T4 **SẠCH** (đã kiểm độc lập bằng mtime + cửa DECODE):
    - Trước cửa DECODE #1 (09:13:37Z): setup round236-t4 08:59–09:01Z (gate CLEAR); sửa script 09:00:37–09:01:13Z (gate CLEAR); poller chạy 09:01:34Z (log đệm khi DECODE bật — cơ chế log_write F-227-T4-2); check-files setup ~09:01Z (chỉ đọc).
    - Trong cửa DECODE #1 (09:13:37–09:16:38Z): poller chỉ ghi qua log_write có đệm — các dòng poll #17–#20 được đệm trong bộ nhớ và xả ra file SAU khi marker gỡ (poll #21 09:16:38Z); check-only BỎ QUA ở poll #17–#20 (không chạy postboot-check, không ghi gate0wait log); snapshot ps chỉ chạy qua pipe (không ghi file); không có lần ghi file nào của T4 trong cửa #1.
    - Sau cửa #1, trước cửa #2 (09:16:38–09:26:18Z): ledger/median/spike/stats 09:23:41–09:25:14Z (gate CLEAR trước mỗi lần chạy — median-chain 09:24:47Z, stats 09:25:14Z); lệnh quét trong BẮT ĐẦU 09:25:14Z (gate CLEAR — nhưng xong ghi 09:26:20Z, xem vi phạm trên).
    - Trong cửa DECODE #3 (09:31:26–09:59:02Z): T4 CHỈ chờ + kiểm marker (read-only, không ghi file nào); LIMITS này viết SAU khi marker gỡ 09:59:02Z (kiểm gate CLEAR 10:00:42Z, ghi ngay).
  - Khắc phục / bài học (ghi để đời sau không lặp): (1) KHÔNG BAO GIỜ gộp "kiểm gate + ghi" trong cùng 1 exec — kiểm gate ở 1 bước riêng, chỉ ghi ở bước sau khi đã thấy CLEAR; (2) với tiến trình dài (quét ~65 s), kiểm gate LẠI ngay trước lúc nó ghi file ra (hoặc tách quét thành 2 bước: tính toán rồi ghi riêng sau khi kiểm); (3) sau mỗi lần ghi, kiểm lại mtime file + marker ngay (như T4 đã làm ở đây — phát hiện vi phạm lúc 09:29:23Z, chỉ 14 s sau lần ghi cuối).
  - **F-236-T4-12 (quy trình gate của T4):** kiểm 6 marker + abort từng pha/lần chạy; 0 lần kiểm gate BLOCKED trong lúc đo (mọi lần kiểm đều CLEAR — NHƯNG 1 lần kiểm HIỆN marker lúc 09:29:09Z đã không chặn được lệnh ghi đi kèm trong cùng exec — xem F-236-T4-13). LIMITS này soạn xong trước, kiểm gate CLEAR 10:00:42Z rồi ghi ngay.
- **F-236-T4-14: Aggregate-234/235 + GAP ĐỔI TRONG LÚC T4 ĐO — ghi nhận, KHÔNG phán nguồn gốc.**
  - Lúc T4 đọc baseline (~09:00Z): agg-234 61.380 B / `3ecd4bd9` (19 bullet (a)–(s)); agg-235 79.738 B / `69282eb7` (19 bullet (a)–(s)); GAP 1.662.337 B / `917a7a44`.
  - Lúc T4 kiểm lại (09:24:29Z): agg-234 **61.789 B / `006b7c5d`** (mtime 09:16:22Z); agg-235 **82.393 B / `bb7c312c`** (17 bullet (a)–(q), mtime 09:23:41Z); GAP **1.668.249 B / `5f602483`** (mtime 09:16:29Z).
  - MEMORY.md trong lúc đó ghi 2 mục mới nói §14.2-234/235 trên đĩa là GIẢ MẠO (pre-fill #36/#37) và parent đã đóng lại trong "phiên proactive 16:08 +07 05/12" — T4 KHÔNG xác minh được khẳng định này (không thuộc phạm vi T4) và KHÔNG phán: ghi lại đúng những gì thấy trên đĩa để parent quyết. Các số nền T4 dùng (yên #102 1/1 ĐẠT; P3' 65; median n=60, mean 48,0917; sổ 183/186, occ 271/290; DECODE 37; W1 0; CA #66; OUTAGE #18) trùng khớp cả hai bản §14.2-235 — đo yên KHÔNG ảnh hưởng. File T4 không đổi trong lúc đó (attempt chạy 09:16:39–09:22:21Z; mọi file T4 đã kiểm lại sau 09:24Z).
  - Lưu ý thời gian: lần ghi agg-234 (09:16:22Z) TRƯỚC khi W1a mở (09:16:39Z) 17 s; lần ghi agg-235 (09:23:41Z) SAU khi W1b đóng (09:22:21Z) 80 s — cả hai lần ghi aggregate đều NGOÀI cửa W1 của T4. Chỉ 2 file nháp/script của parent rơi vào trong cửa (xem F-236-T4-9).

## §8. Nguồn / F-numbers / handoff cho T10 và parent

### F-numbers T4-236 (tóm tắt)

| Số | Nội dung |
|---|---|
| F-236-T4-1 | Yên #103 1/1 ĐẠT — att2 hợp lệ (20/20, LOP B 5/5, median 51,0); att1 wedged (exit 2, PAGE-WEDGED sau pass 2), retry |
| F-236-T4-2 | Sổ đề xuất 187/190, occ 276/295 — CHƯA THĂNG CẤP; biến thể 181/184, occ 268/287 |
| F-236-T4-3 | Median n 60 → 61, mean 48,0917 → 48,1393; P3' 65 → 66; gap GIỮ 5; chuỗi 0-valid GIỮ 0 |
| F-236-T4-4 | Labellag (b) att2 0 occ + lag5 0 event — cả hai chuỗi 0 GIỮ 0 |
| F-236-T4-5 | P3-A1 ĐÚNG (5/5, p=0,00090); P1 ĐÚNG (5/5); P7 ĐÚNG |
| F-236-T4-6 | Không reboot trong lúc đo; boot #186 suốt đợt đo (sống 7.253 s); reboot #186→#187 09:29:46Z trong lúc hậu xử lý — đo không ảnh hưởng |
| F-236-T4-7 | Gate0 = T5 PASS cả 22 poll (cờ T56 round236-t56, boot khớp #186) |
| F-236-T4-8 | Poller 1 instance đo thật (22 poll, exit 0) + 0 test (bỏ qua có ý, khe tách pha P2) |
| F-236-T4-9 | W1a/W1b có 2 ứng viên (2 file parent) — parent/T10 phán |
| F-236-T4-10 | Không lỗi setup (check-files PASS trước cả 2 attempt; 5 script T4-227 md5 nguyên — xem F-236-T4-11) |
| F-236-T4-11 | 5 script T4-227 md5 nguyên (f9b49ec0/ca232bcc/65d26aa2/adadb0d5/9825de19) |
| F-236-T4-12 | Quy trình gate của T4: kiểm 6 marker + soạn trước/ghi ngay; 1 lần kiểm HIỆN marker (09:29:09Z) không chặn được ghi đi kèm — xem F-236-T4-13 |
| F-236-T4-13 | T4 TỰ BÁO DECODE — hậu xử lý (quét trong/ngoài + distinct-seq re-run) ghi 09:26:20–09:29:09Z trong cửa DECODE #2 (mở 09:26:18Z); đề xuất VI PHẠM |
| F-236-T4-14 | Aggregate-234/235 + GAP đổi trong lúc T4 đo — ghi nhận, KHÔNG phán nguồn gốc; baseline T4 dùng trùng khớp cả hai bản |

### Trạng thái nộp cờ (lúc T4 đóng, ~10:01Z)

- 7/12 LIMITS đã có trong `docs/`: P2, T01, T2, T56, T5, T7 + T4 (luồng này). Chưa nộp: P1, P3, P4, T8, T9.
- Đề xuất T10/parent khi đóng đợt 236:
  - (a) Yên #103 1/1 ĐẠT; P3' 65 → 66; median n 60 → 61, mean 48,0917 → 48,1393; chuỗi 0-valid GIỮ 0.
  - (b) Sổ đề xuất 187/190, occ 276/295 — CHƯA THĂNG CẤP (giữ nguyên quy tắc đứng); biến thể 181/184, occ 268/287.
  - (c) Phán chuỗi labellag (b) 0-occ và chuỗi lag5 0-event: att2 (hợp lệ) 0 occ + 0 event → cả hai GIỮ 0.
  - (d) Phán 2 ứng viên W1 F-236-T4-9 (2 file parent trong W1a/W1b).
  - (e) Phán F-236-T4-13 (T4 tự báo DECODE, hậu xử lý ghi trong cửa #2) — đề xuất VI PHẠM (chuỗi DECODE 37 → 38 nếu phán).
  - (f) Ghi nhận attempt1 PAGE-WEDGED (cùng failure mode yên #101 đợt 234) — không phải nhiễm tải; poller retry đúng luật.
  - (g) Ghi nhận thử nghiệm tách pha (A): T4 giữ cửa đóng + bỏ qua check-only đến 09:10Z, không chạy POLL_TEST — không ghi nhận vi phạm nào của T4 trong khe đó.
  - (h) Ghi nhận reboot #186→#187 09:29:46Z trong lúc hậu xử lý (đo không ảnh hưởng) + P3 driver bị giết giữa long att1 rồi khởi động lại 09:31:26Z.
  - (i) Ghi nhận aggregate-234/235 + GAP đổi trong lúc T4 đo (F-236-T4-14) — parent quyết nguồn gốc; baseline T4 không ảnh hưởng.
  - (j) Ghi nhận bản LIMITS này đã đính chính đầy đủ bài học F-235-T4-13 (soạn trước, kiểm gate CLEAR 10:00:42Z, ghi ngay; không ghi số mtime vào nội dung file).

### Nguồn

- GAP: `~/workspace/repo-1/PHASE9_GAP_ANALYSIS.md`; aggregate-235 bản T4 đọc: `docs/PHASE9_ROUND235_LIMITS.md` (§14.2 parent, 79.738 B / `69282eb7`, 19 bullet — đọc ~09:00Z; nay đã đổi, xem F-236-T4-14).
- Thư mục làm việc: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round236-t4/` (xem Phụ lục B).
- Bằng chứng attempt: `attempt-done-attempt{1,2}-ab53b4ba`, `classb-t4-attempt{1,2}-ab53b4ba.txt`, `analyze-t4-attempt{1,2}-ab53b4ba-*.txt` (10 file/attempt), `preview-b-f3-flip-webkit-t4-attempt{1,2}-ab53b4ba.json` (binary, KHÔNG stage).
- Bằng chứng DECODE: `decode-windows-236.txt` (1 cửa 09:13:37–09:16:38Z trong phiên poll); cửa #2/#3 theo marker stat + log P3 driver-236.log.

## Phụ lục A — Poll stats

- Instance 1 (đo thật): 22 poll, 09:01:34–09:18:39Z, boot ab53b4ba; RAM 713–3.074 MB (≥1024: 20/22; <500: 0/22); load1<2 8/22, load5<2 5/22, blockers>0: 4, apt>0: 0; gate0 T5 22/22; lock không 22/22; dpkg 1519 → 1519.
- Tổng poll thật: 22. RAM toàn phiên: min 713, max 3.074 MB, ≥1024: 20/22, <500: 0/22.
- Không có instance test (F-236-T4-8).
- File: `stats-236-out.txt`, `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `decode-windows-236.txt`, `postboot-t4-236-gate0wait-i1-13.log`, `postboot-t4-236-gate0wait-i1-21.log`.

## Phụ lục B — Danh sách file round236-t4/ (stage — chỉ file text, KHÔNG binary)

- Script: `gate236.sh`, `poll-wait-t4-236.sh`, `run-attempt-236.sh`, `run-analyzers-236.sh`, `check-files-236.sh`, `check-classb-t4.sh`, `t4-attempt-inner.sh`, `analyze-t4-*.py` (10), `distinct-seq-236.py`, `spike-report-236.py`, `stats-236.py`, `build-median-chain-236.py`, `scan-windows-236.py`, `scan-windows-236-outer.py`, `tree-md5.txt`, `probe121t3-ghost-k7.webkit.mjs`, `b.json`, `vite.t4-temp.config.mjs`.
- Ledger: `distinct-seq-ledger-235-proposed.json`, `distinct-seq-ledger-235-variant-no230.json`, `distinct-seq-ledger-212-proposed-att2.json`, `distinct-seq-ledger-236-intermediate-att1.json`, `distinct-seq-ledger-236-intermediate-att1-variant-no230.json`, `distinct-seq-ledger-236-proposed.json`, `distinct-seq-ledger-236-variant-no230.json`, `median-chain-235.json`, `median-chain-236.json`.
- Output: `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `attempt-done-attempt{1,2}-ab53b4ba`, `classb-t4-attempt{1,2}-ab53b4ba.txt`, `analyze-t4-attempt{1,2}-ab53b4ba-*.txt` (10 file/attempt), `coverage-check-attempt{1,2}-ab53b4ba.txt`, `distinct-seq-236-out.txt`, `median-chain-236-out.txt`, `stats-236-out.txt`, `spike-report-236-out.txt`, `scan-windows-236-out.txt`, `scan-windows-236-outer-out.txt`, `decode-windows-236.txt`, `postboot-t4-236-gate0wait-i1-13.log`, `postboot-t4-236-gate0wait-i1-21.log`, `blockers-ps/list-*.txt`, `apt-history-before-attempt{1,2}-ab53b4ba.txt`, `dpkg-lines-before-attempt{1,2}-ab53b4ba.txt`, `load-mid-t4-attempt{1,2}-ab53b4ba.log`, `marker-t4-attempt{1,2}-ab53b4ba`, `ps-before/after-t4-attempt{1,2}-ab53b4ba.txt`, `run-webkit-t4-attempt{1,2}-ab53b4ba.log`, `vite-5187-t4-attempt{1,2}-ab53b4ba.log`, `stop-sampler-t4-attempt{1,2}-ab53b4ba`.
- KHÔNG stage: `preview-b-f3-flip-webkit-t4-attempt{1,2}-ab53b4ba.json` (bằng chứng tại chỗ, T10 đọc trực tiếp nếu cần).
