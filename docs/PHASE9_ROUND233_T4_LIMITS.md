# PHASE9_ROUND233_T4_LIMITS.md — T4-233 (đo yên #100 + sổ đề xuất)

- Đợt: 233 (đợt thứ 43 theo hướng mới — Editing Core, Audio Mixer tiếp tục)
- Luồng: T4 (đo yên #100 + sổ đề xuất)
- Boot lúc mở đợt: #182; boot lúc đo: #183 (reboot #182 → #183 giữa đợt, xem §6)
- Hạn cứng: 09:35:51 +07 05/12/2026 (02:35:51Z). LIMITS này viết lúc ~01:55Z sau khi kiểm gate CLEAR lúc 01:54:42Z (DECODE + W1 vắng).
- Mốc đợt 232 (parent §14.2-232, aggregate 106.944 B / `0e06abba`): yên #99 0/1 KHÔNG ĐẠT (LOP B vi phạm); chuỗi 0-valid 0 → 1; P3' GIỮ 63; median GIỮ n=58, mean 48,0086 ms; sổ đề xuất 176/179 distinct, occ 254/269, CHƯA THĂNG CẤP; lag5 0 sự kiện → chuỗi 1 → 2; DECODE chuỗi 16 → 19; W1 chuỗi 1 → 0.

## §1. Verdict — Yên #100: 1/1 — ĐẠT (attempt1 duy nhất)

- **F-233-T4-1: Yên #100 1/1 ĐẠT.** Attempt1 (boot #183, `c934e821`) hợp lệ đầy đủ: JSON 20/20, probe lặng 117 s đúng mẫu, LOP B ĐẠT 5/5, coverage 6/6, 0 spike ≥3,0. Đây là lượt hợp lệ đầu tiên kể từ #98 (đợt 231); chuỗi 0-valid 1 → 0 (reset).
- Không chạy attempt2/3 (không cần — attempt1 đã ĐẠT; ngân sách 3 attempt/đợt không dùng hết là đúng).
- Sổ đề xuất: 178/181 distinct, occ 258/275 — **CHƯA THĂNG CẤP** (đề xuất, parent quyết riêng; xem §3).
- Labellag (b) 2 occ ≥5f + lag5 1 event — cả hai chuỗi 0 đều ĐỨT (T4 đề xuất, parent quyết; xem §4).
- **T4 TỰ BÁO 1 ứng viên vi phạm DECODE** (F-233-T4-10, xem §7.3): file `scan-windows-233-out.txt` ghi lúc 01:37:26Z rơi trong cửa DECODE pass normal-c của P3 (~01:34:09–01:38:10Z) — check-then-write race. Đề xuất parent phán VI PHẠM (chuỗi DECODE đang 19).

## §2. Attempt1 — bảng chi tiết (boot #183, `c934e821`)

| Hạng mục | Giá trị |
|---|---|
| Cửa W1a | 01:23:54–01:27:27Z (213 s) |
| Probe-start | 01:23:56Z |
| JSON 20/20 | 01:25:23Z |
| Inner-end | 01:27:20Z |
| Probe lặng | 117 s đúng mẫu |
| Analyzers xong | 01:27:51Z; poller phán "LUOT HOP LE" rồi thoát |
| Run-attempt exit | 0 |
| tickCost | n=579, median 51,0 ms (p90 78,0; max 110; min 29) |
| Hậu flip | n=422, median 51,0 ms |
| Coverage | 6/6 |
| Per-pass median | 38,0–58,0 ms |
| Wallbands | 44,0–54,0 ms |
| Spike report | 0 spike ≥3,0 |

### LOP B — ĐẠT 5/5

| Lớp | Kết quả | Chi tiết |
|---|---|---|
| B1 | ĐẠT | — |
| B2 | ĐẠT | load1 max 2,32; sampler n=101 |
| B3 | ĐẠT | không reboot trong attempt |
| B4 | ĐẠT | dpkg delta 0 |
| B5 | ĐẠT | RAM min 688 MB, 0 mẫu <500 MB; ghi nhận 54/101 mẫu RAM <1024 MB — chỉ cảnh báo, không tính vi phạm |

### (c2) / P1 / P3-A1 / P7 / F6'

- (c2) seqs **[163, 212, 284, 284, 303, 328]**; stall **4/6 ĐẠT** (seq 284 stall_truoc=1 ×2 KHÔNG ĐẠT).
- **P1 ĐÚNG** (6/6, p=1,14e-05).
- **F-233-T4-5: P3-A1 SAI** (4/6, p=0,0396) — chẩn đoán, không ảnh hưởng tính hợp lệ của lượt (P1 ĐÚNG, P7 ĐÚNG). Lần đầu P3-A1 SAI sau chuỗi ĐÚNG ở đợt 232 (9/9).
- **P7 ĐÚNG** (tre ≥+1f: 0).
- **F6' ĐÓNG** (xác nhận lại: 72 tick skippedLatest=1 hậu flip, 100% nhận, 100% pixel-verified).

## §3. Sổ đề xuất — 178/181 distinct, occ 258/275 (CHƯA THĂNG CẤP)

- **F-233-T4-2: Sổ đề xuất 178/181 distinct, occ 258/275.** Mới ĐẠT [303, 328]; occ lượt này 4/6; valid_rounds_p3 54 → 55. Mốc đợt 232 là 176/179, occ 254/269 — tăng +2/+2 distinct, +4/+6 occ. **CHƯA THĂNG CẤP** (đề xuất — parent quyết riêng; ngưỡng thăng cấp chưa đạt theo quy tắc đứng).
- Biến thể nếu không chấp nhận 230-proposed (đã kiểm chứng bằng chạy nối 3 lượt từ merged-228-229): **171/174 distinct, occ 250/267**.
- File: `distinct-seq-ledger-233-proposed.json` (01:32:43Z), `distinct-seq-ledger-233-variant-no230.json` (01:33:49Z).

## §4. Median chain / labellag / lag5

- **F-233-T4-3: Median chain n=58 → 59, mean 48,0086 → 48,0593 ms; min 39,0; max 60,0; over_60 0.** Median lượt này 51,0 ms. **P3' 63 → 64**; gap với P3' (64) GIỮ 5. Chuỗi 0-valid 1 → 0 (reset).
- **F-233-T4-4: Labellag (b) 2 occ ≥5f + lag5 1 event — cả hai chuỗi 0 đều ĐỨT (T4 đề xuất, parent quyết).**
  - Labellag (b): 2 occ ≥5f (seq 283 + 284, đều lag +6f, cùng 1 event M=22). Phân phối (a)/(b): <0: 59, 0: 154, 1–2: 252, 3–4: 69, 5–9: 2.
  - Lag5: **1 event** (2 occ, tBlend 55366–55434, 68 ms). Chuỗi lag5 0-event (1 → 2 sau đợt 232) ĐỨT; chuỗi 0-occ labellag cũng ĐỨT.
- File: `median-chain-233.json` (01:32:57Z).

## §5. B2 / spike / F6' (đã nêu ở §2 — tóm tắt)

- B2 ĐẠT (load1 max 2,32, sampler n=101). Spike report: 0 spike ≥3,0 (`spike-report-233-out.txt`, 01:33:14Z).
- F6' ĐÓNG (xác nhận lại, xem §2).

## §6. Boot / POSTBOOT / REDO / scripts

- **F-233-T4-6: Reboot #182 → #183 giữa đợt.** #182 sống 23:39:56Z (04/12) → 00:48:35Z = 4.119 s. Boot mới #183: btime 1796431715, boot_id `c934e821-b76d-421a-9fab-a08bc5fcca43` (T4 xác minh trực tiếp).
  - Poller instance 1 (khởi 00:44:06Z, pid 137594, polls #1–3 trên #182, 0 attempt) chết theo reboot/runtime restart; đã relaunch instance 2 (POLL_INST=i2, pid 3270) lúc ~00:50:20Z.
  - Trên #183: dpkg.log reset 1694 → 2 dòng, các lib WebKit/GST biến mất; `preview.tsx` md5 không đổi 4ee77197 (= tree-md5.txt).
- **F-233-T4-7: Gate0 #183 không đạt tới poll #45 (01:23:54Z).** POSTBOOT #183 xuất hiện 01:21Z (`round233-t56/POSTBOOT_PASS`, 324 B); dpkg 2 → 889 dòng (T5 replay cài đủ lib: libwebkitgtk-6.0-4, libgtk-4-media-gstreamer, plugins-bad/ugly, libevent, plugins-base). Gate mở poll #45 lúc 01:23:54Z (postboot_exit=0, gate0=T5, RAM 1325 MB, load1 1,17, load5 1,70, blockers 0, apt 0, DECODE tắt).
- **F-233-T4-8: Poller instance 2 (POLL_INST=i2)** — bài học F-232-T4-11(b) đã áp dụng: tên file gate0wait theo instance (i1/i2) để tránh ghi đè. Instance 2: 45 poll trên #183; instance 1: 4 poll (1 test + 3) trên #182.
- **F-233-T4-11: 5 script T4-227 md5 nguyên** (f9b49ec0, ca232bcc, 65d26aa2, adadb0d5, 9825de19). `check-files-233.sh` PASS trước attempt1 (mọi md5 khớp: probe 4291e539, b.json 078938cf, vite config e3e874e1, 10 analyzer) — quy tắc đợt 158 đã tuân thủ.
- REDO: T4 không kiểm thêm trong đợt này (nợ thuộc T56-233; parent đã xác minh trực tiếp ở đợt 232: live test thất bại lần 3 + lần 4).

## §7. Poll / W1 / DECODE

### §7.1 Poller

- Instance 1 (#182): 4 poll (1 test + 3), 0 attempt, chết theo reboot.
- Instance 2 (#183): 45 poll. Cửa DECODE quan sát: **#1 00:50:44Z–01:05:02Z (~858 s)** — thực mở ~00:48Z theo mtime marker (marker sót của probe long đã chết, P3 gỡ 00:59Z sau khi kiểm W1 vắng, rồi resume bằng `run-resume233b.sh` 00:59:09Z); **#2 01:11:50Z–01:15:37Z (~227 s)**.
- Poller thoát 01:27:51Z sau khi phán attempt hợp lệ; `decode-windows-233.txt` ghi lúc 01:27:51Z (final_flush, trong khe sạch sau W1a).

### §7.2 Quét W1 (cửa W1a 01:23:54–01:27:27Z)

- Quét trong: **362.097 file**; quét ngoài độc lập: **362.103 file** (chênh 6 file do file mới sinh giữa hai lần quét); danh sách ứng viên khớp nhau (quy tắc T4-232 §7: 2 lần quét độc lập phải khớp).
- mtime trong cửa: repo-1 = 1, hidden_files (trừ round233-t4) = 2. Birth-time trong cửa: 14 (11 file của chính T4 + 3 file luồng khác).
- **F-233-T4-9: 3 ứng viên W1 — parent/T10 phán, T4 không tự phán:**
  1. **T7**: `docs/PHASE9_ROUND233_T7_LIMITS.md`, mtime **01:26:13.070Z** (trong cửa). T7 LIMITS §9 tự ghi "0 vi phạm W1, 0 vi phạm DECODE" + chuỗi W1 0→1 — **bị đĩa mâu thuẫn** (cùng mẫu F-232-P3-1: luồng tự nhận 0 vi phạm nhưng file của chính nó có mtime trong cửa).
  2. **T2**: `round233-t2/write-limits233.py`, mtime **01:27:19.240Z** (trong cửa, 8 s trước khi cửa đóng). Script tự ghi LIMITS có kiểm gate (theo header của nó).
  3. **P1**: `round233-p1/measure233-results.json`, mtime **01:23:54.335Z** (0,335 s sau khi cửa mở) — file kết quả đo E22 (JSON đo âm thanh).
- File quét: `scan-windows-233-out.txt` (01:37:26Z — xem §7.3), `scan-windows-233-outer-out.txt` (01:38:31Z).

### §7.3 DECODE — T4 TỰ BÁO 1 ứng viên vi phạm

- P3 passes sau khi poller thoát: long att1 xong 01:04:24Z; normal-a 01:15:08Z; normal-b 01:32:07Z; **normal-c 01:38:10Z**; normal-d đang chạy (probe-d.log polls tới 01:41:10Z+).
- **F-233-T4-10: T4 TỰ BÁO — `scan-windows-233-out.txt` (mtime 01:37:26.380Z) được ghi TRONG cửa DECODE pass normal-c của P3.**
  - Cửa pass c: mở ~**01:34:09Z** (probe-c.log: "01:34:09 ... launch probe normal-c"; runner `run-normal-long233.sh` touch `DECODE-MEASURING` ngay trước probe, rm ngay sau khi probe xong) — đóng ~**01:38:10Z** (probe-c `exit=0 01:38:10Z`).
  - Bằng chứng: marker HIỆN lúc ~01:37:57Z (ls trực tiếp trước khi chạy scan ngoài); marker VẮNG lúc 01:39:09Z; DECODE-END lúc [01:37:11Z]. Lần ghi 01:37:26Z rơi vào [01:34:09Z, 01:38:10Z].
  - Nguyên nhân: **check-then-write race** — gate được kiểm lúc bắt đầu lệnh (~01:34:02Z, marker VẮNG, 7 s trước khi cửa mở), scan chạy ~3,5 phút (362k file), output ghi ở cuối lệnh. Cùng mẫu F-232-T5-1.
  - **Đề xuất parent phán VI PHẠM** (chuỗi DECODE đang 19). Bài học: với scan dài, kiểm lại gate ngay trước khi ghi output (hoặc đệm output rồi xả khi gate sạch — theo mẫu poller `log_write`).
- Các lần ghi khác của T4 **SẠCH** (đã kiểm độc lập bằng mtime + cửa pass c):
  - Trước khi cửa pass c mở (01:34:09Z): `distinct-seq-ledger-233-proposed.json` 01:32:43.432Z; `median-chain-233.json` 01:32:57.628Z; `spike-report-233-out.txt` 01:33:14.173Z; `distinct-seq-ledger-233-variant-no230.json` 01:33:49.962Z.
  - Sau khi cửa pass c đóng (01:38:10Z), trong khe sạch (pass d vẫn load-wait, marker chưa touch; marker VẮNG lúc 01:39:09Z và 01:45:18Z): `stats-233.py` 01:38:17.552Z; `stats-233-out.txt` 01:38:17.606Z; `scan-windows-233-outer-out.txt` 01:38:31.644Z.
- Cửa pass d của P3: mở trong khoảng 01:45:18Z–01:52:25Z (marker VẮNG 01:45:18Z, HIỆN 01:52:25Z), đóng trước 01:54:42Z (gate CLEAR lúc 01:54:42Z). T4 KHÔNG ghi gì trong khoảng này (chỉ đọc/ls).
- LIMITS này được ghi ngay sau kiểm gate CLEAR lúc 01:54:42Z (DECODE + W1 vắng).

## §8. Nguồn / F-numbers / handoff cho T10 và parent

### F-numbers T4-233 (tóm tắt)

| Số | Nội dung |
|---|---|
| F-233-T4-1 | Yên #100 1/1 ĐẠT attempt1 (valid, LOP B 5/5) |
| F-233-T4-2 | Sổ đề xuất 178/181, occ 258/275 — CHƯA THĂNG CẤP; biến thể 171/174, occ 250/267 |
| F-233-T4-3 | Median n 58→59, mean 48,0086→48,0593; P3' 63→64; gap GIỮ 5; chuỗi 0-valid 1→0 |
| F-233-T4-4 | Labellag (b) 2 occ + lag5 1 event — cả hai chuỗi 0 đều ĐỨT (đề xuất, parent quyết) |
| F-233-T4-5 | P3-A1 SAI (4/6, p=0,0396) — chẩn đoán, không ảnh hưởng tính hợp lệ |
| F-233-T4-6 | Reboot #182→#183 giữa đợt (4.119 s); poller instance 1 chết; dpkg reset |
| F-233-T4-7 | Gate0 #183 không đạt tới poll #45 (01:23:54Z) — chờ POSTBOOT + libs |
| F-233-T4-8 | Poller instance 2 (POLL_INST=i2) — bài học F-232-T4-11(b) đã áp dụng |
| F-233-T4-9 | W1a có 3 file mtime từ luồng khác (T7/T2/P1) — ứng viên, parent/T10 phán |
| F-233-T4-10 | T4 TỰ BÁO DECODE — scan-windows-233-out.txt ghi 01:37:26Z trong cửa pass c của P3; đề xuất parent phán VI PHẠM |
| F-233-T4-11 | 5 script T4-227 md5 nguyên; check-files-233.sh PASS trước attempt1 |

### Trạng thái nộp cờ (lúc T4 đóng, ~01:55Z)

- 8/12 LIMITS đã có trong `docs/`: P1, P2, P3, T01, T2, T56, T5, T7. Chưa nộp: T4 (luồng này), T8, T9, P4.
- Đề xuất T10/parent khi đóng đợt 233:
  - (a) Chấp nhận yên #100 1/1 ĐẠT; P3' 64; median n=59, mean 48,0593.
  - (b) Sổ đề xuất 178/181 — CHƯA THĂNG CẤP (giữ nguyên quy tắc đứng).
  - (c) Phán chuỗi labellag 0-occ và chuỗi lag5 0-event (cả hai ĐỨT ở đợt này).
  - (d) Phán F-233-T4-10 (T4 tự báo DECODE) — đề xuất VI PHẠM (chuỗi DECODE 19 → 20 nếu phán).
  - (e) Phán 3 ứng viên W1 (T7/T2/P1) — đặc biệt T7 LIMITS mtime trong cửa nhưng T7 tự ghi 0 vi phạm.
  - (f) Ghi nhận reboot #182→#183 giữa đợt; POSTBOOT #183 01:21Z; gate mở 01:23:54Z.
  - (g) Lưu ý P3-A1 SAI lần đầu (4/6) — theo dõi ở đợt 234, không ảnh hưởng verdict đợt này.

### Nguồn

- GAP: `~/workspace/repo-1/PHASE9_GAP_ANALYSIS.md`; aggregate-232: `docs/PHASE9_ROUND232_LIMITS.md` (§14.2 parent, 106.944 B / `0e06abba`).
- Thư mục làm việc: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round233-t4/` (xem Phụ lục B).
- Bằng chứng attempt1: `attempt-done-attempt1-c934e821`, `classb-t4-attempt1-c934e821.txt`, `analyze-t4-attempt1-c934e821-*.txt` (10 file), `preview-b-f3-flip-webkit-t4-attempt1-c934e821.json` (3.237.770 B — binary, KHÔNG stage).
- Bằng chứng DECODE pass c: `round233-p3/probe-233-longA-normal-c.log` (launch 01:34:09Z, DECODE-END [01:37:11Z], exit 01:38:10Z), `round233-p3/run-normal-long233.sh` (dòng 23 touch / dòng 27 rm marker), `round233-p3/driver-233.log`.

## Phụ lục A — Poll stats

- Instance 1 (#182): 4 poll (1 test + 3), 0 attempt.
- Instance 2 (#183): 45 poll; gate mở poll #45 lúc 01:23:54Z.
- File: `stats-233-out.txt` (đã sửa 2 dòng tóm tắt cuối sang số đợt 233), `poll-t4.log`, `chain-t4.log`, `poll-test-233.log`, `postboot-t4-233-gate0wait-i1-1.log`, `postboot-t4-233-gate0wait-i2-*.log`.

## Phụ lục B — Danh sách file round233-t4/ (stage — chỉ file text, KHÔNG binary)

- Script: `poll-wait`, `run-attempt`, `run-analyzers`, `check-files`, `check-classb`, `t4-attempt-inner`, `analyze-t4-*.py` (10), `distinct-seq`, `spike-report`, `stats`, `build-median-chain`, `scan-windows` ×2, `ledgers`, `tree-md5.txt`, `probe121t3-ghost-k7.webkit.mjs`, `b.json`, `vite.t4-temp.config.mjs`.
- Output: `poll-t4.log`, `chain-t4.log`, `poll-test-233.log`, `attempt-done-attempt1-c934e821`, `classb-t4-attempt1-c934e821.txt`, `analyze-t4-attempt1-c934e821-{c2coverage,c2drawlog,labellag,lag5,p1p3p7,perpass,skiplatest,stall,tickcost,wallbands}.txt`, `distinct-seq-ledger-233-proposed.json`, `distinct-seq-ledger-233-variant-no230.json`, `median-chain-233.json`, `stats-233-out.txt`, `spike-report-233-out.txt`, `scan-windows-233-out.txt`, `scan-windows-233-outer-out.txt`, `decode-windows-233.txt`, `postboot-t4-233-gate0wait-i1-1.log`, `postboot-t4-233-gate0wait-i2-*.log`, `blockers-ps/list-*.txt`.
- KHÔNG stage: `preview-b-f3-flip-webkit-t4-attempt1-c934e821.json` (3.237.770 B, binary/JSON lớn — bằng chứng tại chỗ, T10 đọc trực tiếp nếu cần).
