# PHASE9_ROUND234_T4_LIMITS.md — T4-234 (đo yên #101 + sổ đề xuất)

- Đợt: 234 (đợt thứ 44 theo hướng mới — Editing Core, Audio Mixer tiếp tục)
- Luồng: T4 (đo yên #101 + sổ đề xuất)
- Boot lúc mở đợt: #184; boot lúc đo: #184 (không reboot trong đợt)
- Hạn cứng: 05:35:51Z 05/12/2026. LIMITS này viết lúc ~04:04Z sau khi kiểm gate CLEAR lúc 04:03:37Z (DECODE + W1 vắng).
- Mốc đợt 233 (parent §14.2-233, aggregate 66.301 B / `8eb3ae5a`): yên #100 1/1 ĐẠT; chuỗi 0-valid 0; P3' 64; median n=59, mean 48,0593; sổ đề xuất 178/181 distinct, occ 258/275, CHƯA THĂNG CẤP; labellag (b) + lag5 đều ĐỨT (chuỗi 0); DECODE chuỗi 22; W1 chuỗi 0.

## §1. Verdict — Yên #101: 0/1 — KHÔNG ĐẠT (0 lượt hợp lệ trong 3 attempt)

- **F-234-T4-1: Yên #101 0/1 KHÔNG ĐẠT.** Attempt1 exit 2 (14/20 pass, wedged sau pass), attempt2 exit 3 (2/20 pass, wedged trong pass), attempt3 exit 3 (3/20 pass, wedged trong pass). Cả 3 attempt đều wedged (fetch tickCost/blendTick/c2DrawLog timeout 30 s, trang WebKit không đáp) — không lượt nào hoàn thành 20/20. Ngân sách 3 attempt/đợt dùng hết. Chuỗi 0-valid 0 → 1 (đề xuất, parent quyết).
- Sổ đề xuất: 178/181 distinct (KHÔNG ĐỔI), occ 261/280 — **CHƯA THĂNG CẤP** (đề xuất, parent quyết riêng; xem §3).
- Labellag (b) att1 (partial): 2 occ ≥5f + lag5 1 event — cả hai chuỗi 0 GIỮ 0 (đã đứt từ 233; xem §4).
- **T4 TỰ BÁO 1 ứng viên vi phạm DECODE** (F-234-T4-10, xem §7.3): 5 file ghi trong cửa DECODE smoke/long của P3 (03:44:18.939Z–~03:52:23Z). Đề xuất parent phán VI PHẠM (chuỗi DECODE đang 22).

## §2. Attempt 1/2/3 — bảng chi tiết (boot #184, `e0c65b44`)

### Attempt1 — exit 2, partial 14/20 (wedged sau pass)

| Hạng mục | Giá trị |
|---|---|
| Cửa W1a | 03:28:29–03:31:11Z (162 s) |
| Probe-start | 03:28:31Z |
| Flip | wallMs=27978 (sau pass 5) |
| Partial JSON | 14/20 pass lúc 03:31:07Z (sau pass, tickCost timeout n=373, blendTick timeout n=296, c2DrawLog timeout n=722) |
| Inner-end | 03:31:08Z, probe_exit=2 |
| tickCost | n=373, median 51,0 ms (p90 77,8; max 107; min 29) |
| Hậu flip | n=219, median 50,0 ms |
| Coverage | 5/5 (kiểm trên partial) |
| LOP B | DAT 5/5 (trên dữ liệu partial — không tính verdict) |

#### LOP B attempt1 — DAT 5/5

| Lớp | Kết quả | Chi tiết |
|---|---|---|
| B1 | ĐẠT | load5 cuối 0,93 |
| B2 | ĐẠT | load1 max 1,96; sampler n=78 |
| B3 | ĐẠT | không reboot trong attempt |
| B4 | ĐẠT | dpkg delta 0 |
| B5 | ĐẠT | RAM min 664 MB, 0 mẫu <500 MB; ghi nhận 75/78 mẫu RAM <1024 MB — chỉ cảnh báo, không tính vi phạm |

#### (c2) / P1 / P3-A1 / P7 — attempt1 (chẩn đoán trên partial, không tính verdict)

- (c2) seqs **[164, 184, 261, 262, 262]**; stall **3/5 ĐẠT** (seq 262 stall_truoc=1 ×2 KHÔNG ĐẠT).
- **P1 ĐÚNG** (5/5, p=0,000136).
- **F-234-T4-5: P3-A1 SAI** (2/5, p=0,340) — chẩn đoán, không ảnh hưởng tính hợp lệ của lượt (lượt đã không hợp lệ vì wedged). Lần thứ 2 liên tiếp P3-A1 SAI (233: 4/6) — theo dõi ở đợt 235.
- **P7 ĐÚNG** (tre ≥+1f: 0).
- F6': không kiểm lại trong đợt này (không có lượt hợp lệ); trạng thái ĐÓNG từ 233 giữ nguyên.

### Attempt2 — exit 3, partial 2/20 (wedged trong pass)

| Hạng mục | Giá trị |
|---|---|
| Cửa W1b | 03:31:34–03:35:35Z (241 s) |
| Probe-start | 03:31:36Z |
| Partial JSON | 2/20 pass lúc 03:35:27Z (pass-timeout; CA 3 FETCH ĐỀU TIMEOUT, tickCost timeout n=56, blendTick timeout n=45, c2DrawLog timeout n=110) |
| Inner-end | 03:35:28Z, probe_exit=3 |
| tickCost | n=56, median 51,0 ms (p90 72,5; max 100; min 30) |
| Hậu flip | n=0 (KHÔNG CÓ FLIP) |
| (c2) seqs | [] — không có seq để tính P1/P3-A1/P7 |
| LOP B | DAT 5/5 (sampler n=115, load1 max 2,54, RAM min 1189 MB, 0 mẫu <500 MB, 0 mẫu <1024 MB; dpkg delta 0) |

### Attempt3 — exit 3, partial 3/20 (wedged trong pass)

| Hạng mục | Giá trị |
|---|---|
| Cửa W1c | 03:35:37–03:39:52Z (255 s) |
| Probe-start | 03:35:51Z |
| Partial JSON | 3/20 pass lúc 03:39:46Z (pass-timeout; tickCost timeout n=81, blendTick timeout n=67, c2DrawLog timeout n=160) |
| Inner-end | 03:39:47Z, probe_exit=3 |
| tickCost | n=81, median 50,0 ms (p90 67,0; max 87; min 29) |
| Hậu flip | n=0 (KHÔNG CÓ FLIP) |
| (c2) seqs | [] — không có seq để tính P1/P3-A1/P7 |
| LOP B | DAT 5/5 (sampler n=117, load1 max 1,68, RAM min 577 MB, 0 mẫu <500 MB, 112/117 mẫu RAM <1024 MB — chỉ cảnh báo; dpkg delta 0) |

## §3. Sổ đề xuất — 178/181 distinct, occ 261/280 (CHƯA THĂNG CẤP)

- **F-234-T4-2: Sổ đề xuất 178/181 distinct, occ 261/280.** Att1 (partial 14/20) seqs [164, 184, 261, 262, 262]; stall: 164: 3, 184: 3, 261: 4, 262: 1; DAT [164, 184, 261]; occ lượt này 3/5. **0 seq mới** (cả 4 seq đã có trong sổ) → distinct GIỮ 178/181; occ 258/275 → 261/280 (+3/+5). **CHƯA THĂNG CẤP** (đề xuất — parent quyết riêng).
- Tiền lệ áp dụng (F-232-T4-2): lượt không hợp lệ vẫn ghi seq vào proposed (như đợt 229/230/232 — 0-valid vẫn ghi union (c2) các attempt). Att2/att3 có 0 seq nên không đóng góp.
- `valid_rounds_p3` trong sổ (script-run) 55 → 56 — là số lượt-chạy-đóng-góp, KHÔNG phải số lượt hợp lệ đứng (P3' GIỮ 64, xem §4).
- Biến thể nếu không chấp nhận 230-proposed (chạy nối từ ledger-233-variant-no230): **171/174 distinct (GIỮ), occ 250/267 → 253/272**.
- File: `distinct-seq-ledger-234-proposed.json` (ghi 03:44:54Z — xem §7.3: thời điểm ghi vi phạm, nội dung đã kiểm đúng), `distinct-seq-ledger-234-variant-no230.json` (ghi 03:53:01Z, khe sạch).

## §4. Median chain / labellag / lag5

- **F-234-T4-3: Median chain n GIỮ 59, mean GIỮ 48,0593 ms; min 39,0; max 60,0; over_60 0.** Không lượt hợp lệ mới. **P3' GIỮ 64**; gap với P3' (64) GIỮ 5. Chuỗi 0-valid 0 → 1 (đề xuất, parent quyết).
- **F-234-T4-4: Labellag (b) att1 (partial) 2 occ ≥5f + lag5 1 event — cả hai chuỗi 0 GIỮ 0 (đã đứt từ 233; T4 đề xuất, parent quyết).**
  - Labellag (b): 2 occ ≥5f (seq 262 ×2, đều lag +6f, cùng 1 event M=20). Phân phối (a): n=286, median 1f, p90 2f, max 6f, min −11f, ≥5f: 2, ≥10f: 0, lag<0: 32.
  - Lag5: **1 event** (2 occ, tBlend 50889–50982, 93 ms). Att2/att3: không flip → không phân tích được (0 occ / 0 event — không tính vào chuỗi).
- File: `median-chain-234.json` (03:53:11Z, khe sạch; xcheck ledger: lech 2 lịch sử 141/142 — giống hệt 233).

## §5. B2 / spike

- Spike report: **0 spike ≥3,0 cả 3 attempt** (load1 max 1,96 / 2,54 / 1,68). Không spike nào vượt 4; không có cửa đo 20/20 để phân loại IN-PROBE (JSON 20/20 không tồn tại ở attempt nào).
- B2 ĐẠT cả 3 attempt (phần load); LOP B DAT 5/5 cả 3 (trên dữ liệu partial — không tính verdict).
- File: `spike-report-234-out.txt` (03:53:51Z, khe sạch).

## §6. Boot / POSTBOOT / REDO / scripts

- **F-234-T4-6: Không reboot trong đợt.** Boot #184 suốt đợt: btime 1796439335 = 02:55:35Z, boot_id `e0c65b44-bbbb-402a-bce2-096e986f1bce` (T4 xác minh trực tiếp từ /proc).
- **F-234-T4-7: Gate0 trong cả 3 poll đều = T4-check-only** (postboot_exit=0, pb_age 0–2). Cờ T5 round234-t56 chưa có lúc poll: T56-234 ghi `POSTBOOT_PASS` #184 (315 B) lúc 03:40:40Z — SAU khi poller thoát (03:39:54Z). Fallback check-only theo quyết parent 143-j. dpkg 1.519 dòng không đổi (T56-234: replay-day-du poll0, khớp).
- **F-234-T4-8: Poller 1 instance duy nhất** (process POLL_TEST=1 trở thành poller thật — hành vi đã biết F-155-T4-1: poll #1 mở cửa nên attempt thật chạy thay vì thoát 7). 3 poll (03:28:29Z, 03:31:34Z, 03:35:36Z), gate mở ngay poll đầu mỗi vòng; load1<2 3/3, load5<2 3/3, RAM 1493–2209 MB, blockers 0, apt 0, lock không. Hạn cắt poller 04:30Z không tới (ngân sách 3 attempt hết trước, thoát exit 3 lúc 03:39:54Z). Lưu ý cosmetic: dòng header log của poller còn ghi "deadline=2026-12-05T02:00:00Z" (chuỗi cứng từ bản 233 chưa sửa) — DEADLINE_S thật là 04:30Z, không ảnh hưởng hành vi.
- **F-234-T4-11: 5 script T4-227 md5 nguyên** (f9b49ec0 run-attempt-227.sh, ca232bcc run-analyzers-227.sh, 65d26aa2 distinct-seq-227.py, adadb0d5 spike-report-227.py, 9825de19 check-files-227.sh — kiểm lại trong `round227-t4/`). `check-files-234.sh` PASS trước attempt1 và trước attempt2/3 (mọi md5 khớp: probe 4291e539, b.json 078938cf, vite config e3e874e1, 10 analyzer; preview.tsx 4ee77197 == tree-md5.txt) — quy tắc đợt 158 đã tuân thủ.
- REDO: T4 không kiểm thêm trong đợt này (F-226-T8-9 ĐÃ ĐÓNG WONTFIX-by-design bởi parent (f)-233; T56-234 xác minh unit còn nhưng runtime chết — đúng nguyên nhân gốc).

## §7. Poll / W1 / DECODE

### §7.1 Poller

- Instance 1 (POLL_TEST=1 → poller thật): 3 poll, 3 attempt, 0 lượt hợp lệ, thoát exit 3 lúc 03:39:54Z.
- Cửa DECODE quan sát trong phiên poll: **không có** (`decode-windows-234.txt`, 123 B — P3-234 bắt đầu đo sau khi poller thoát).
- Cửa DECODE sau phiên poll (quan sát bằng kiểm marker 10 s/lần + log P3): smoke 03:44:18Z–03:47:16Z + long 03:47:16Z–~03:52:23Z (marker lên tục theo quan sát; sạch 03:52:31Z), rồi pass-a (mở ~04:01Z, sạch 04:03:37Z).

### §7.2 Quét W1 (3 cửa W1a/b/c)

- Quét trong: **363.110 file**; quét ngoài độc lập: **363.120 file** (chênh 10 file do file mới sinh giữa hai lần quét); danh sách ứng viên khớp nhau (quy tắc T4-232 §7: 2 lần quét độc lập phải khớp).
- mtime trong cửa: repo-1 = 0 cả 3 cửa; hidden_files (trừ round234-t4) = 2 (chỉ W1a).
- Birth-time trong cửa: W1a 15 (14 file của chính T4 + 1 file T9), W1b 15 (toàn T4), W1c 10 (toàn T4).
- **F-234-T4-9: 1 ứng viên W1 — parent/T10 phán, T4 không tự phán:**
  1. **T9**: `round234-t9/t9-234-pin183.py`, mtime **03:28:54.787Z** + `round234-t9/t9-234-pin183.out`, mtime **03:28:55.054Z** — cả hai trong W1a (03:28:29–03:31:11Z).
- File quét: `scan-windows-234-out.txt` (03:56:59Z), `scan-windows-234-outer-out.txt` — cả hai ghi trong khe sạch (xem §7.3).

### §7.3 DECODE — T4 TỰ BÁO 1 ứng viên vi phạm (5 file)

- **F-234-T4-10: T4 TỰ BÁO — 5 file ghi TRONG cửa DECODE của P3-234 (smoke + long).**
  - Cửa DECODE: mở **03:44:18.939Z** (P3 `run-smoke234.sh` touch `DECODE-MEASURING`; log "03:44:18 co DECODE-MEASURING da dat (smoke)") — đóng ~**03:52:23Z** (long pass exit=0; marker VẮNG lúc 03:52:31Z). Giữa smoke và long có thể có khe dưới 1 s lúc 03:47:16Z (smoke rm + long touch cùng giây) — không quan sát được ở độ hạt poll 10 s; T4 ghi nhận cửa là lên tục theo quan sát.
  - 5 file (mtime trong cửa):
    1. `distinct-seq-ledger-212-proposed-att2.json` — **03:44:42.445Z** (cp từ round233-t4)
    2. `build-median-chain-234.py` — **03:44:42.650Z** (sửa)
    3. `scan-windows-234.py` — **03:44:42.651Z** (sửa)
    4. `scan-windows-234-outer.py` — **03:44:42.652Z** (sửa)
    5. `distinct-seq-ledger-234-proposed.json` — **03:44:54.466Z** (ghi bởi distinct-seq-234.py)
  - Nguyên nhân — **2 lỗi chồng, T4 nhận trách nhiệm đầy đủ:**
    (a) Kiểm gate lúc 03:44:42Z bị SAI do `ls <4 marker> 2>&1 | head -2`: stderr (2 dòng lỗi W1-ACTIVE vắng) chiếm hết head-cut, che dòng stdout chứng minh `DECODE-MEASURING` tồn tại (P3 đã touch từ 03:44:18Z, tức 24 s trước). T4 đọc nhầm "không thấy dòng DECODE" thành "marker vắng" rồi ghi 4 file.
    (b) Kiểm gate lúc 03:44:54Z ĐÃ ĐÚNG (in rõ "MARKER HIEN: .../DECODE-MEASURING") nhưng lệnh chạy distinct-seq KHÔNG có cơ chế dừng khi marker hiện (chỉ echo, không abort) — script vẫn chạy và ghi ledger (file thứ 5).
  - **Đề xuất parent phán VI PHẠM** (chuỗi DECODE đang 22). Nội dung 5 file đều đúng (số liệu sổ/median đã kiểm độc lập ở §3/§4; 4 script sửa đúng nội dung); chỉ thời điểm ghi vi phạm. Cùng họ F-233-T4-10 (check-then-write race) nhưng nặng hơn: lần này kiểm gate đã thấy marker mà lệnh vẫn chạy.
  - Bài học (ghi để đời sau không lặp): (1) KHÔNG BAO GIỜ dùng `head`/cắt ngắn khi kiểm marker — kiểm từng marker bằng `[ -f ]` riêng, in kết quả đầy đủ; (2) kiểm gate phải GẮN với abort (`&&`/`|| exit`), không bao giờ chỉ echo; (3) với lệnh dài, đệm output rồi xả khi gate sạch (mẫu poller `log_write`) — T4 đã áp dụng cho scan-windows đợt này (chạy scan chỉ-đọc 03:54:19–03:56:05Z, ghi 2 file output sau khi kiểm gate sạch 03:56:59Z).
- Các lần ghi khác của T4 **SẠCH** (đã kiểm độc lập bằng mtime + cửa DECODE):
  - Trước khi cửa DECODE mở (03:44:18Z): setup round234-t4 03:27:45Z (marker vắng 03:27:26Z); poller + 3 attempt 03:28:29–03:39:54Z.
  - Sau khi cửa đóng (~03:52:23Z), trong khe sạch (marker VẮNG 03:52:31Z, 03:53:30Z, 03:53:51Z, 03:56:20Z, 03:57:07Z; pass-a của P3 mở ~04:01Z): `distinct-seq-ledger-234-variant-no230.json` 03:53:01Z; `median-chain-234.json` 03:53:11Z; `spike-report-234-out.txt` + `stats-234-out.txt` 03:53:51Z; `scan-windows-234-out.txt` 03:56:59Z; `scan-windows-234-outer-out.txt` 03:57:37Z.
  - LIMITS này được ghi ngay sau kiểm gate CLEAR lúc 04:03:37Z (DECODE + W1 vắng; pass-a vừa đóng).
- DECODE pass-a của P3: mở ~04:01Z, đóng trước 04:03:37Z (gate CLEAR lúc 04:03:37Z). T4 KHÔNG ghi gì trong khoảng này (chỉ đọc/ls + chờ marker sạch).

## §8. Nguồn / F-numbers / handoff cho T10 và parent

### F-numbers T4-234 (tóm tắt)

| Số | Nội dung |
|---|---|
| F-234-T4-1 | Yên #101 0/1 KHÔNG ĐẠT — 3 attempt wedged (exit 2/3/3; 14/20, 2/20, 3/20) |
| F-234-T4-2 | Sổ đề xuất 178/181, occ 261/280 — CHƯA THĂNG CẤP; biến thể 171/174, occ 253/272 |
| F-234-T4-3 | Median n GIỮ 59, mean GIỮ 48,0593; P3' GIỮ 64; gap GIỮ 5; chuỗi 0-valid 0 → 1 |
| F-234-T4-4 | Labellag (b) att1 2 occ + lag5 1 event — cả hai chuỗi 0 GIỮ 0 |
| F-234-T4-5 | P3-A1 SAI (2/5, p=0,340) — lần thứ 2 liên tiếp; chẩn đoán, theo dõi ở 235 |
| F-234-T4-6 | Không reboot trong đợt; boot #184 suốt đợt (btime 1796439335) |
| F-234-T4-7 | Gate0 = T4-check-only cả 3 poll (cờ T5 đến 03:40:40Z, sau khi poller thoát) |
| F-234-T4-8 | Poller 1 instance (POLL_TEST=1 → poller thật, F-155); 3 poll, hết ngân sách exit 3 |
| F-234-T4-9 | W1a có 2 file mtime của T9 (pin183.py/.out) — ứng viên, parent/T10 phán |
| F-234-T4-10 | T4 TỰ BÁO DECODE — 5 file ghi 03:44:42–03:44:54Z trong cửa smoke/long của P3; đề xuất parent phán VI PHẠM |
| F-234-T4-11 | 5 script T4-227 md5 nguyên; check-files-234.sh PASS trước cả 3 attempt |

### Trạng thái nộp cờ (lúc T4 đóng, ~04:04Z)

- 3/12 LIMITS đã có trong `docs/`: T01, T56, T5. Chưa nộp: T4 (luồng này), P1, P2, P3, P4, T2, T7, T8, T9.
- Đề xuất T10/parent khi đóng đợt 234:
  - (a) Yên #101 0/1 KHÔNG ĐẠT; P3' GIỮ 64; median n GIỮ 59, mean 48,0593; chuỗi 0-valid 0 → 1.
  - (b) Sổ đề xuất 178/181, occ 261/280 — CHƯA THĂNG CẤP (giữ nguyên quy tắc đứng); biến thể 171/174, occ 253/272.
  - (c) Phán chuỗi labellag (b) 0-occ và chuỗi lag5 0-event: att1 (partial) 2 occ + 1 event → cả hai GIỮ 0.
  - (d) Phán F-234-T4-10 (T4 tự báo DECODE, 5 file) — đề xuất VI PHẠM (chuỗi DECODE 22 → 23 nếu phán).
  - (e) Phán ứng viên W1 F-234-T4-9 (T9 2 file trong W1a).
  - (f) Ghi nhận 3 attempt wedged liên tiếp (WebKit page wedged — fetch timeout 30 s cả 3 lần; att1 wedged sau pass 14, att2 sau pass 2, att3 sau pass 3); không reboot trong đợt; gate0 = T4-check-only.
  - (g) P3-A1 SAI lần thứ 2 liên tiếp — theo dõi ở đợt 235, không ảnh hưởng verdict đợt này.

### Nguồn

- GAP: `~/workspace/repo-1/PHASE9_GAP_ANALYSIS.md`; aggregate-233: `docs/PHASE9_ROUND233_LIMITS.md` (§14.2 parent, 66.301 B / `8eb3ae5a`).
- Thư mục làm việc: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round234-t4/` (xem Phụ lục B).
- Bằng chứng attempt: `attempt-done-attempt{1,2,3}-e0c65b44`, `classb-t4-attempt{1,2,3}-e0c65b44.txt`, `analyze-t4-attempt{1,2,3}-e0c65b44-*.txt` (10 file/attempt), `preview-b-f3-flip-webkit-t4-attempt{1,2,3}-e0c65b44.json` (2.227.416 B / 308.846 B / 446.484 B — binary, KHÔNG stage).
- Bằng chứng DECODE smoke/long: `round234-p3/probe-234-longA-normal-smoke.log` ("03:44:18 co DECODE-MEASURING da dat (smoke)", exit=0 03:47:16), `round234-p3/run-smoke234.sh` (dòng 11 touch / dòng 14 rm marker), `round234-p3/probe-234-longA-normal-long.log` ("03:47:16 bat dau pass normal-long", exit=0 03:52:23), `round234-p3/run-normal-long234.sh` (dòng 23 touch / dòng 27 rm marker).

## Phụ lục A — Poll stats

- Instance 1-test (POLL_TEST=1 → poller thật): 3 poll, 03:28:29–03:35:36Z, boot e0c65b44; RAM 1493–2209 MB (3/3 ≥1024); load1<2 3/3, load5<2 3/3, blockers 0, apt 0, lock không; gate0 T4-check-only 3/3; dpkg 1519 → 1519.
- File: `stats-234-out.txt` (đã sửa 2 dòng tóm tắt cuối sang số đợt 234), `poll-t4.log`, `chain-t4.log`, `poll-test-234.log`, `postboot-t4-234-gate0wait-i1-1.log`, `decode-windows-234.txt`.

## Phụ lục B — Danh sách file round234-t4/ (stage — chỉ file text, KHÔNG binary)

- Script: `poll-wait-t4-234.sh`, `run-attempt-234.sh`, `run-analyzers-234.sh`, `check-files-234.sh`, `check-classb-t4.sh`, `t4-attempt-inner.sh`, `analyze-t4-*.py` (10), `distinct-seq-234.py`, `spike-report-234.py`, `stats-234.py`, `build-median-chain-234.py`, `scan-windows-234.py`, `scan-windows-234-outer.py`, `tree-md5.txt`, `probe121t3-ghost-k7.webkit.mjs`, `b.json`, `vite.t4-temp.config.mjs`.
- Ledger: `distinct-seq-ledger.json` (base as_of 227), `distinct-seq-ledger-233-proposed.json`, `distinct-seq-ledger-233-variant-no230.json`, `distinct-seq-ledger-merged-228-229.json`, `distinct-seq-ledger-212-proposed-att2.json`, `distinct-seq-ledger-234-proposed.json`, `distinct-seq-ledger-234-variant-no230.json`, `median-chain-233.json`, `median-chain-234.json`.
- Output: `poll-t4.log`, `poll-test-234.log`, `chain-t4.log`, `attempt-done-attempt{1,2,3}-e0c65b44`, `classb-t4-attempt{1,2,3}-e0c65b44.txt`, `analyze-t4-attempt{1,2,3}-e0c65b44-*.txt` (10 file/attempt), `coverage-check-attempt{1,2,3}-e0c65b44.txt`, `distinct-seq-ledger-234-proposed.json`, `distinct-seq-ledger-234-variant-no230.json`, `median-chain-234.json`, `stats-234-out.txt`, `spike-report-234-out.txt`, `scan-windows-234-out.txt`, `scan-windows-234-outer-out.txt`, `decode-windows-234.txt`, `postboot-t4-234-gate0wait-i1-1.log`, `blockers-ps/list-*.txt` (nếu có), `apt-history-before-attempt{1,2,3}-e0c65b44.txt`, `dpkg-lines-before-attempt{1,2,3}-e0c65b44.txt`, `load-mid-t4-attempt{1,2,3}-e0c65b44.log`, `marker-t4-attempt{1,2,3}-e0c65b44`, `ps-before/after-t4-attempt{1,2,3}-e0c65b44.txt`, `run-webkit-t4-attempt{1,2,3}-e0c65b44.log`, `vite-5187-t4-attempt{1,2,3}-e0c65b44.log`, `stop-sampler-t4-attempt{1,2,3}-e0c65b44`.
- KHÔNG stage: `preview-b-f3-flip-webkit-t4-attempt{1,2,3}-e0c65b44.json` (2.227.416 B / 308.846 B / 446.484 B — bằng chứng tại chỗ, T10 đọc trực tiếp nếu cần).
