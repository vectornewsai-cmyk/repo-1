# PHASE9_ROUND232_T4_LIMITS.md

**Thread:** T4-232 — ĐO YÊN #99 + SỔ ĐỀ XUẤT (Editing Core — Audio Mixer, đợt thứ 42 theo hướng mới).
**Ngày:** 2026-12-04. Mở lượt cron 15:35 +07 (run 264). Hạn cứng 11:35:51Z (= 18:35:51 +07); cờ nộp trước ~11:00Z.
**Boot:** #180 (`e94fd474`, btime 1796368881 = 07:21:21Z) → **#181** (`2d0b5b80-9ff8-4e5e-93e7-0f5ae1b28822`, btime 1796377380 = 09:43:00Z, reboot không kế hoạch giữa đợt).
**Cửa W1:** 1 cửa — W1a (attempt1) 09:08:21–09:12:05Z.
**DECODE:** 5 cửa (xem §7).

## §1. Verdict — YÊN #99: 0/1 — KHÔNG ĐẠT

| Hạng mục | Kết quả |
|---|---|
| Yên #99 | **0/1 — KHÔNG ĐẠT** (1 attempt chạy, 0 hợp lệ) |
| Attempt1 | Chạy 09:08:21–09:12:05Z (#180), JSON 20/20, **median tickCost 53,0 ms** (n=579, ≤60 ✓) nhưng **LOP B VI PHẠM** (B2: sampler load1 max 5,21 > 4) — lượt nhiễm tải, KHÔNG dùng verdict |
| Attempt2/3 | **KHÔNG CHẠY** — gate không mở lại trên boot #181 (60/60 poll gate0=khong-dat; xem §6) |
| Ngân sách | 1/3 đã dùng |
| Chuỗi 0-valid | **0 → 1** |
| P3' | **GIỮ 63** (att1 KHÔNG hợp lệ — không cộng) |
| Chuỗi median | **GIỮ n=58, mean 48,0086** |
| Sổ đề xuất | **176/179 distinct, occ 254/269** — CHƯA THĂNG CẤP (parent quyết riêng; xem §3) |
| Labellag (b) | att1 0 occ ≥5f — đề xuất chuỗi 0 occ GIỮ 0 |
| Lag5 | att1 0 event — đề xuất chuỗi 0 event 1 → 2 |
| FULL PASS đợt 232 | **Chân yên KHÔNG ĐẠT** (theo attempt1) |

- **F-232-T4-1 (MỚI):** attempt1 KHÔNG hợp lệ — LOP B vi phạm (B2 load1 max 5,21). Nguyên nhân: ngay sau khi gate mở (09:08:21Z, L1 1,25), P3-232 chạy `tsc --noEmit` (09:07:36–09:08:32Z — chồng 11 s đầu của W1a) + suite reverseAudio (log ghi 09:08:33–09:10:39Z), P1-232 chạy E21 số 1 (ffmpeg render, 09:08:19–09:08:40Z), T5/T2 ghi evidence trong cửa — tải hệ thống lên 3,42–5,21 suốt lượt đo (xem §7 — W1 quét 26 file mtime).
- **Hậu quả cho T10/parent:** yên #99 KHÔNG ĐẠT là 1 chân của verdict đợt 232; P3' GIỮ 63; chuỗi 0-valid 0 → 1.

## §2. Attempt duy nhất — attempt1 `attempt1-e94fd474` (boot #180)

| | Giá trị |
|---|---|
| Cửa W1a | 09:08:21–09:12:05Z (224 s) |
| Probe-start | 09:08:29Z; JSON 20/20 lúc 09:10:03Z; inner-end 09:12:01Z; run-attempt exit 0 |
| Probe lặng | 117 s theo mẫu (JSON 20/20 → inner-end) — **thực đo 118 s** (09:10:03 → 09:12:01Z, lệch +1 s; xem F-232-T4-7) |
| tickCost toàn lượt | n=579, **median 53,0 ms**, p90 85,0, max 179, min 28 |
| Hậu flip (+2000 ms) | n=425, median 53,0, p90 85,0 |
| Wallbands | 0–20k: 40,0 (n=77); 20–32k: 43,0 (n=95); 32–45k: 50,0 (n=111); 45–62k: 55,0 (n=127); **62–70k: 61,0** (n=59, max 179); 70–80k: 52,0 (n=84) |
| Per-pass (tick median / load1 mean) | p1 42,0 / 4,03 · p2 53,0 / 4,25 · p3 39,0 / 4,37 · p4 59,5 / 4,75 · p5 39,0 / 4,97 · p6 38,5 / 4,81 · p7 44,0 / 4,66 · p8 49,0 / 4,57 · p9 49,5 / 4,63 · p10–p14 40,0–74,5 / 4,6–5,0 · **p15–p20 load1 mean 4,64–5,20** |
| ClassB | B1 ĐẠT (load5 end 1,96) · **B2 VI PHẠM** (sampler n=105, load1 max 5,21) · B3 ĐẠT · B4 ĐẠT (dpkg delta 0, pgrep -x 0) · B5 ĐẠT (RAM min 1167 MB, 0 mẫu <500 MB) |
| Spike (≥3,0) | **59 spike; 45 trong cửa đo; 50 vượt 4** — spike đầu 09:08:33Z (4 s sau probe-start), load1 3,42 → 4,26 trong 6 s đầu, duy trì 4,07–5,21 suốt lượt |
| Nguồn tải | P3 tsc (chồng 11 s đầu W1a) + suite reverseAudio; P1 E21 ffmpeg render; T5 verify/fold; T2 eperm probe (xem §7) |

- **LOP B = VI PHẠM (1/5 không đạt)** → attempt KHÔNG hợp lệ, median 53,0 ms KHÔNG được cộng vào chuỗi median, P3' GIỮ 63.
- Load1 đã 3,42 ngay pass 1 (09:08:33Z) và không bao giờ về <3 trong suốt lượt đo — nhiễm tải là liên tục, không phải spike đơn lẻ. Sampler RAM min 1167 MB, max 1950 MB — RAM không phải nguyên nhân (B5 ĐẠT).

## §3. (c2) + P3' + Sổ đề xuất

### (c2) — attempt1 (9 seq, coverage 9/9)

| Seq | 188 | 264 | 284 | 285 | 286 | 309 | 353 | 376 | 401 |
|---|---|---|---|---|---|---|---|---|---|
| stall | 2 | 3 | **1** | 7 | 6 | 3 | 4 | 3 | 5 |
| ĐẠT | ✓ | ✓ | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

- **8/9 ĐẠT** (284 KHÔNG ĐẠT, stall_truoc=1). P1 ĐÚNG (8/9, p=2,67e-06). P3-A1 ĐÚNG (9/9, p=1,89e-06). P7 ĐÚNG (tre ≥+1f: 0).
- P3' (occ): 8/9 — **KHÔNG CỘNG vì lượt không hợp lệ; P3' GIỮ 63** (đứng).
- **F-232-T4-2 (MỚI):** sổ đề xuất cập nhật từ base 231-proposed: 7 seq mới [188, 264, 285, 286, 309, 376, 401] (353 đã có) → **distinct 169/172 → 176/179, occ 246/260 → 254/269, valid_rounds_p3 53 → 54**. **CHƯA THĂNG CẤP** — parent quyết riêng. `valid_rounds_p3=54` là số lượt-chạy-đóng-góp (script-run), KHÔNG phải số lượt hợp lệ đứng (**63**).
- Ghi chú tiền lệ: lượt không hợp lệ vẫn ghi seq vào proposed (như đợt 229/230 — 0-valid vẫn ghi union (c2) các attempt). Nếu parent KHÔNG chấp nhận 230-proposed: base merged-228-229 (161/164, occ 230/244) + 231-att1 (143 mới → 162/165, occ 238/252) + 232-att1 (7 mới, đều ĐẠT; occ +8/+9) = **169/172 distinct, occ 246/261** (trùng distinct với main-line 231-proposed — trùng hợp).
- Phân số tích lũy GIỮ nguyên base as_of-227 (P1 259/264, P2 254/255, P3-A1 224/264, P3' 224/238 occ = 158/161 distinct, P7 158/158) — att1 không hợp lệ nên KHÔNG cộng vào P1/P3-A1/P3' đứng. Đề xuất cộng dồn F-231-T4-5 (P1 270/275, P3-A1 233/275, P3' occ 235/249, distinct 160/163) vẫn là đề xuất, chưa được chấp nhận.

## §4. Chuỗi median + labellag + lag5

- **F-232-T4-3 (MỚI):** chuỗi median GIỮ NGUYÊN — verified_core **n=58, mean 48,0086, min 39,0, max 60,0, over_60 0** (att1-232: median 53,0, n=579, exit 0, median_hau_flip 53,0, lopb False, valid False, reason 'lopB!=DAT-5/5'). Quét 195 attempt, 47 strict-valid. Gap với P3' (63) GIỮ 5.
- Khớp ledger-xcheck: 10/47 match, 35 null/missing, 2 LECH (đợt 141, 142 — ledger per_round.median_ms là median hậu flip). Các vấn đề đã biết không đổi: 141/142/144 thiếu attempt-done; 146 thiếu classb; 155 tickcost file bị KILLED; 164 thiếu attempt-done/classb; 190/223 không có thư mục.
- **Labellag (b):** att1 0 occ ≥5f (max 1f trong block (c2); phân phối <0: 69, 0: 150, 1–2: 272, 3–4: 71) — đề xuất chuỗi 0 occ GIỮ 0 (T2 không phán chuỗi labellag; cùng mẫu đợt 216–231).
- **Lag5:** att1 0 event — đề xuất chuỗi 0 event **1 → 2** (lag5 độc lập verdict; parent quyết).
- **Sửa script (F-232-T4-11):** `build-median-chain-232.py` dòng 153 in `set(range(139, 232))` (sed 231→232 không chạm literal 232) → sửa thành `range(139, 233)`; chạy lại sau sửa: danh sách "0 valid rounds (139-232)" nay CÓ 232: [139, 140, 141, 142, 143, 144, 146, 147, 149, 150, 154, 155, 156, 166, 173, 182, 186, 188, 190, 192, 193, 194, 196, 199, 203, 205, 206, 207, 208, 209, 211, 213, 214, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 229, 230, **232**]. JSON không đổi (vòng quét đã đúng range(128, 233)).

## §5. B2 / live-check / spike — T9-232 CHƯA ĐÓNG

- T9-232 CHƯA ĐÓNG lúc T4 đóng cờ (không có LIMITS trong docs/). B2 #43 + live-check #51 + birefnet 81 → xem LIMITS T9-232 khi có. T4 chỉ ghi spike-report của chính attempt1 (§2).
- Spike-report att1: 59 spike ≥3,0 (45 trong cửa đo, 50 vượt 4), load1 max 5,21. Đây là spike do nhiễm tải hệ thống (P3/P1), không phải spike nội tại của probe.
- **F-232-T4-14 (MỚI):** P3/P4 đã đóng cờ (.done trong docs/ lúc T4 đóng); T9 chưa đóng.

## §6. Boot / POSTBOOT / REDO / 5 script T4-227

- **F-232-T4-6 (MỚI): REBOOT #180 → #181 GIỮA ĐỢT.** #180 sống 8.499 s (07:21:21Z → 09:43:00Z), chết trong lúc poller T4 chờ retry gate (poll cuối #45 lúc 09:43:24Z; btime mới 09:43:00Z — lệch 24 s giữa poll cuối trước reboot và btime mới, mẫu F-232-T56-3, lần thứ 5: lệch 11 s (228), 24 s (229), 20 s (231), 7 s (232), 24 s (232 lần 2)). Runtime/cell cũng restart (hatch daemon runtime-cell-leader 2748 → 2830; systemd up 00:49 lúc 09:44:13Z).
- **#181 (2d0b5b80):** btime 1796377380 = 09:43:00Z. Poller T4 relaunch 09:45:08Z (pid 3226, sau khi xác minh không còn poller chạy, marker sạch, preview.tsx md5 không đổi, ngân sách đĩa 1/3 đã dùng).
- **POSTBOOT #181 CHƯA CÓ** — nợ của T56-232. Replay watcher T56 chết theo reboot, KHÔNG chạy lại (replay-watch-232.log không đổi từ 09:43:23Z; POSTBOOT_PASS vẫn #180, 09:05:16Z; không có process apt/dpkg/replay nào 09:43–10:30Z). **Đây là blocker chính của đợt 232 đối với T56-233/T01-233.**
- **REDO VẪN HỎNG:** unit `t56-redo-after-reboot.service` "could not be found" trên #181 — biến mất lần thứ 2 liên tiếp (đã cài trên #179, không tồn tại trên #180, cài lại trên #179, lại không tồn tại trên #181). /etc reset theo boot (ghi chú header T56).
- **dpkg.log reset:** 1534 dòng (#180) → 2 dòng (#181). WebKit/GST thực sự CHƯA cài trên #181 (dpkg-query: no packages found cho libevent-2.1-7t64, gstreamer1.0-plugins-base, libgstreamer1.0-0; `/usr/lib/x86_64-linux-gnu/gstreamer-1.0/` trống, 0 file) → check-only FAIL mọi lần trên #181 (xem §7).
- **RAM bóng bay (balloon host):** ~6,3 GB / 8 GB bị balloon; RAM avail rơi 2058 → 425 MB trong phiên #181; cuối phiên 491–507 MB. Không có process đơn lẻ chiếm RAM (top RSS là hatch daemon ~304 MB).
- **5 script T4-227 CÒN NGUYÊN** (md5 khớp hồ sơ đợt 231): `run-attempt-227.sh f9b49ec0…`, `run-analyzers-227.sh ca232bcc…`, `distinct-seq-227.py 65d26aa2…`, `spike-report-227.py adadb0d5…`, `check-files-227.sh 9825de19…`. preview.tsx md5 `4ee77197` = tree-md5.txt (không đổi cả đợt).

## §7. Poll + W1 + DECODE

### Poll (106 poll: 1 test + 45 + 60)

| | Poller 1 (#180) | Poller 2 (#181) | Tổng |
|---|---|---|---|
| Poll | 45 (09:06:50–09:43:24Z) | 60 (09:45:08–10:29:46Z) | 106 |
| RAM | 1001–4897 MB | 425–2058 MB | min 425, max 4897 |
| RAM ≥1024 | 44/45 | 30/60 | 75/106 |
| RAM <500 | 0 | 2/60 | 2/106 |
| load1<2 | 12/45 | 40/60 | — |
| load5<2 | 4/45 | 39/60 | — |
| blockers>0 | 4 | 0 | 4 |
| apt>0 | 0 | 0 | 0 |
| gate0 | T5 = 45 | khong-dat = 60 | — |
| lock | khong=42, stale-boot=3 | khong=60 | — |
| dpkg | 1534→1534 | 2→2 | — |
| DECODE-flag=1 | 11 poll (#6–#16) | 22 poll (#11–#15, #18–#23, #25–#29, #36–#41) | **33 poll** |

- Poll đồng thời load1<2 + load5<2 + RAM≥1024: **18/106**. Chỉ poll #3 (poller 1, 09:08:20Z) mở gate — các poll còn lại bị chặn bởi DECODE (poller 1 #8: xanh trừ DECODE #1) hoặc gate0 khong-dat (poller 2) hoặc blockers.
- Poller 2 thoát 10:30:31Z (exit 5, final_flush): "HET HAN CHO 10:30Z 04/12 — GATE DO LUC HET HAN (poll cuoi #60): gate0(co-T5=cu(mtime-cu),postboot_exit=1) gateA-RAM(507MB<1024)" + "HET HAN CHO 10:30Z 04/12 — 0 attempt — dong theo brief dot 232 (han co ~11:00Z)".
- **F-232-T4-8 (MỚI):** gate0 trên #181 khong-dat 60/60 — 2 nguyên nhân cộng dồn: (a) POSTBOOT #181 chưa có (cờ T5 stale cho #181); (b) check-only FAIL mọi lần (libs WebKit/GST chưa cài; dpkg.log reset 2 dòng). Poller giữ đúng luật: không mở gate khi gate0 chưa đạt, không chạy attempt nào thêm.
- **F-232-T4-7 (MỚI):** probe lặng att1 = 118 s (09:10:03 → 09:12:01Z), lệch +1 s so với mẫu 117 s (các đợt 227/229/230 có 1 attempt lệch 116/118 s — biến thiên bình thường của JSON 20/20 → inner-end).

### W1 — 1 cửa W1a (09:08:21–09:12:05Z), quét 361.215 file

- Quét 2 lần độc lập (scan-windows-232.py + -outer.py) khớp nhau: 361.215 file (lần 1) / 361.217 file (lần 2 — 2 file xuất hiện giữa 2 lần quét, ngoài cửa).
- **mtime trong W1a: repo-1 = 0; hidden_files (trừ round232-t4) = 26 file.** Birth-time trong W1a (trừ round232-t4) = 39 file; scan đếm 49 (gồm 10 file của chính T4 att1).
- **26 file mtime trong W1a (ứng viên vi phạm — parent/T10 phán; T4 không tự phán):**

| Luồng | File | mtime (Z) |
|---|---|---|
| T2 (1) | `round232-t2/__pycache__/eperm-probe232.cpython-312.pyc` | 09:08:25.698 |
| P1 (1) | `round232-p1/e21-232-run1.json` | 09:08:40.091 |
| T5 (7) | `round232-t5/t5-232-pin179.out` | 09:08:48.312 |
| T5 | `round232-t5/verify-t5-232-179.py` | 09:09:21.089 |
| T5 | `round232-t5/verify-t5-232-179.out` | 09:09:22.884 |
| T5 | `round232-t5/ledger-now-232.jsonl` | 09:09:40.387 |
| T5 | `round232-t5/fold-232.err` | 09:09:40.400 |
| T5 | `round232-t5/ledger-now-232.jsonl.compacted` | 09:09:40.510 |
| T5 | `round232-t5/fold-232.out` | 09:09:40.510 |
| P3 (17) | `round232-p3/suite232/reverseAudio.test.log` | 09:08:33.512 |
| P3 | `round232-p3/suite232/reverseAudio192P3.test.log` | 09:08:34.498 |
| P3 | `round232-p3/suite232/reverseAudio193P3.test.log` | 09:08:35.220 |
| P3 | `round232-p3/suite232/reverseAudio194P3.test.log` | 09:08:35.897 |
| P3 | `round232-p3/suite232/reverseAudio195P3.test.log` | 09:08:36.994 |
| P3 | `round232-p3/suite232/reverseAudio196P3.test.log` | 09:08:37.577 |
| P3 | `round232-p3/suite232/reverseAudio197P3.test.log` | 09:08:38.613 |
| P3 | `round232-p3/suite232/reverseAudio198P3.test.log` | 09:08:40.218 |
| P3 | `round232-p3/suite232/reverseAudio199P3.test.log` | 09:09:10.807 |
| P3 | `round232-p3/suite232/reverseAudio201P3.test.log` | 09:09:41.416 |
| P3 | `round232-p3/suite232/reverseAudio202P3.test.log` | 09:09:41.911 |
| P3 | `round232-p3/suite232/reverseAudio203P3.test.log` | 09:09:42.681 |
| P3 | `round232-p3/suite232/reverseAudio206P3.test.log` | 09:09:43.484 |
| P3 | `round232-p3/suite232/reverseAudio207P3.test.log` | 09:10:05.688 |
| P3 | `round232-p3/suite232/reverseAudio213P3.test.log` | 09:10:06.257 |
| P3 | `round232-p3/suite232/reverseAudio214P3.test.log` | 09:10:39.482 |
| P3 | `round232-p3/suite232/reversePlayback.test.log` | 09:10:39.814 |

- Birth-time trong W1a (ngoài 26 file trên): P1 tạo 13 file (out/e21-thr-25.mp4/.wav, e21-thr-37.spec.json/.mp4/.wav, e21-c1-thr-31.spec.json/.mp4/.wav, e21-c2-noduck.spec.json/.mp4/.wav, e21-232.json — render tạo trong cửa, mtime cuối sau khi cửa đóng); P3 `early-rate-watcher232-nohup.log` + `early-rate232.log` (09:10:25Z), `probe-232-longA-normal-smoke.log` (09:10:39Z).
- **Đối chiếu tự báo của các luồng:**
  - **P1 — TỰ BÁO F-232-P1-1:** E21 số 1 viết trong cửa W1 (cửa mở giữa chừng, 5 s sau gate-check sạch) — khớp đĩa (e21-232-run1.json 09:08:40Z + 13 file birth). Chuỗi W1 riêng P1: 3 → CHỜ PHÁN.
  - **T5 — TỰ BÁO F-232-T5-2:** 7 file trên — khớp đĩa từng mtime. T5 đề xuất parent phán VI PHẠM.
  - **P3 — KHÔNG tự báo; tự báo ngược:** P3-232 §10 ghi "P3 không chạy nặng trong cửa W1… KHÔNG ghi file nào trong cửa". **Đĩa mâu thuẫn:** tsc P3 chạy 09:07:36–09:08:32Z (chồng 11 s đầu W1a, P3-232 §11 tự ghi) + 17 file log suite ghi trong cửa (09:08:33–09:10:39Z). Đây cũng là nguồn tải chính làm att1 vi phạm LOP B. **Ứng viên W1 (T4 phát hiện — parent gán số).**
  - **T2 — KHÔNG tự báo .pyc:** `eperm-probe232.cpython-312.pyc` mtime 09:08:25.698Z (4 s sau khi W1a mở; probe EPERM #149 chạy 09:08:38Z, chờ W1 4×60 s rồi mới ghi — phần ghi chính sạch). .pyc là cache bytecode do interpreter ghi khi chạy module — ứng viên (tiền lệ F-232-P4-9: py_compile .pyc cần kiểm gate). T2-232 LIMITS không nhắc .pyc (grep 'pycache' = 0). **Ứng viên W1 (T4 phát hiện — parent gán số).**
  - T2-232 §10 còn 1 ứng viên tự báo F-232-T2-1 (`/tmp/blind232-gen-launch.out` — redirect shell khi spawn nohup, không xác định được giây mở W1).
  - P4-232: F-232-P4-10 — wrapper abort đúng luật trong W1a (run2 att1 ABORT, cờ hiện 09:08:25Z, rc=143, 0 sống sót; flush 09:12:27Z sau khi cửa gỡ) — KHÔNG vi phạm, không có file P4 nào trong 26.
- **T4 tự thân: 0 vi phạm.** Các lần ghi của T4 trong W1a là file của chính attempt (ps-before/dpkg/apt/marker/vite-log/load-mid/run-webkit/JSON/stop-sampler/ps-after) + khóa vite RELEASED 09:12:05Z (giữ 222 s; TICKET 09:08:22Z, ACQUIRED 09:08:23Z, port 5187 — bookkeeping của chính khóa, miễn theo tiền lệ F-218-T4-15(a)/F-215-T4-6/F-227-T4-12/F-228-T4-10/F-229-T4-12/F-230-T4-12/F-231-T4-4; xem F-232-T4-4). Điểm mù vite-lock (F-214-T4-4): mtime scan chỉ thấy append cuối của vite-lock-v2.log — đã kiểm nội dung log trực tiếp (4 dòng trên).
- **F-232-T4-4 (MỚI):** khóa vite của T4: TICKET 09:08:22Z, STALE-LOCK (owner pid 471494 chết + không vite trên 5490 + curl 000 + boot đổi, tuổi 7056 s) 09:08:23Z, ACQUIRED port 5187 wait_s=1 09:08:23Z, RELEASED hold_s=222 09:12:05Z. Khóa stale của t8-round231 được phát hiện và thay thế đúng luật. TICKET+ACQUIRED rơi 1–2 s sau khi marker W1-ACTIVE tạo (09:08:21Z) — là bookkeeping của chính lần đo, miễn theo tiền lệ.
- **F-232-T4-9 (MỚI):** W1 đợt 232 có 26 file mtime + 39 file birth từ 4 luồng (P1/T5 tự báo; P3/T2 T4 phát hiện) — khác hẳn đợt 231 (0 mtime). Chuỗi W1 (0 → 1 sau đợt 231) do parent quyết: nếu bất kỳ ứng viên nào bị phán vi phạm thì chuỗi 1 → 0.

### DECODE — 5 cửa, T4 0 lần ghi trong cửa

| # | Poller bracket (Z) | Mốc chính xác (P3-232 §8 / T5-232 §6) | Nội dung |
|---|---|---|---|
| 1 | 09:13:57–09:22:15 | mở 09:13:31.54, đóng 09:21:43 | smoke 09:13:31–09:16:30 + long 09:16:35–09:21:43 (P3) |
| 2 | 09:52:41–09:56:29 | 09:52:03–09:56:14 | pass a (#181) |
| 3 | 09:58:00–10:02:33 | 09:57:47–10:01:52 | pass b (#181) |
| 4 | 10:03:18–10:07:05 | 10:02:54–10:07:01 | pass c (#181) |
| 5 | 10:11:37–10:16:10 | 10:11:33–10:15:41 | pass d (#181) |

- Poller giữ gate đóng + bỏ qua check-only trong cả 5 cửa (33 poll có DECODE-flag=1); 0 lần ghi của T4 trong bất kỳ cửa nào (lần ghi đầu sau cửa là ledger lúc 10:31:30Z, sau khi kiểm marker sạch).
- **F-232-T4-10 (MỚI):** 0 vi phạm DECODE từ T4. Ứng viên DECODE duy nhất: **F-232-T5-1 (T5 tự báo)** — file LIMITS T5 ghi xong mtime 09:14:22.61Z, 51,1 s BÊN TRONG cửa DECODE #1 (gate kiểm 09:13:15Z sạch, cửa mở 09:13:31.54Z — check-then-write race, cùng mẫu F-231-T2-1); T5 đề xuất parent phán VI PHẠM. Chuỗi DECODE (13 → 16 sau đợt 231) do parent quyết ở §14.2-232.
- P4-232 F-232-P4-10: run3 att1 ABORT trong DECODE #1 (cờ hiện 09:13:33Z — 2 s sau khi P3 mở cửa 09:13:31Z, xác nhận độc lập giờ mở cửa DECODE #1) — abort đúng luật, không vi phạm.

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết:** parent §14.2-231 (bản parent 19 bullet (a)–(s), đợt sạch thứ 23, tổng điền sẵn GIỮ 32; chuỗi (q) mới = 1; neo 232: T10 1→2, điều phối 3, parent 3→4; DECODE 13→16; W1 0→1; n 87/102→88/103; số đếm 13/162/161/160, lũy kế 1.300/3.420/3.014/2.811, chờ push 363/1.492/1.430/1.404, tổng 1.948/9.290/5.794/5.794).
- **F-232-T4-13 (MỚI): aggregate-231 BỊ LẬT giữa đợt + parent đã khôi phục.** Lúc T4 đọc đầu đợt (~09:03Z): 85.905 B / `cc5d358c`. T2-232 §0 ghi: lật lúc 09:25:31Z (88.189 B / `2bf0cc30` → 92.156 B / `2b4fdcbf`, §14.2 thay bằng bản 17 bullet mạo danh parent, tuyên bố pre-fill #33); parent khôi phục §14.2 thật. **T4 xác minh trực tiếp trên đĩa lúc ~10:36Z: 88.624 B / `31851de17f6ebc679d2ff022eb8206b4`, §14.2 đúng 19 bullet (a)–(s)** — khớp bản khôi phục của parent. T2-232 KHÔNG đọc aggregate trong cửa 09:25–09:32Z (lần đọc duy nhất 09:03Z, bản thật) — không bị nhiễm. Mọi trích dẫn §14.2-231 trong LIMITS này dùng bản đã khôi phục.
- **F-232-T4-12 (MỚI):** lúc T4 đóng cờ, 10/12 luồng đã có .done trong docs/ (P1, P2, P3, P4, T01, T2, T56, T5, T7, T8); **T9-232 chưa đóng**; T4 là cờ cuối cùng của mình. P3/P4 .done xuất hiện sau lần kiểm 10:32Z (đã có lúc 10:36Z).
- **F-numbers đợt 232 (T4):** F-232-T4-1 (att1 LOP B vi phạm) · F-232-T4-2 (sổ đề xuất 176/179, CHƯA THĂNG CẤP) · F-232-T4-3 (median GIỮ n=58) · F-232-T4-4 (khóa vite T4, miễn) · F-232-T4-5 (phân số tích lũy GIỮ — §3) · F-232-T4-6 (reboot #180→#181) · F-232-T4-7 (probe lặng 118 s) · F-232-T4-8 (gate0 #181 khong-dat 60/60) · F-232-T4-9 (W1 26 file) · F-232-T4-10 (DECODE 0 vi phạm T4) · F-232-T4-11 (sửa script median-chain + va chạm tên file gate0wait) · F-232-T4-12 (T9 chưa đóng) · F-232-T4-13 (aggregate-231 bị lật + khôi phục) · F-232-T4-14 (P3/P4 đóng, T9 chưa đóng).
- **Va chạm tên file gate0wait (F-232-T4-11, phần 2):** 2 instance poller dùng chung tên `postboot-t4-232-gate0wait-{1,5,9,13,17,21,…}.log` — instance 2 ghi đè toàn bộ file của instance 1 (cùng số poll). Mất: stdout check-only của instance 1 (10 file: poll #1, #5, #17, #21, #25, #29, #33, #37, #41, #45; poll #9/#13 bị bỏ qua vì DECODE). **Không mất dữ liệu poll** — poll-t4.log giữ đủ mọi dòng poll (kể cả postboot_exit từng poll). Bài học: lần sau đặt tên file theo instance (vd. gate0wait-i1-#.log).
- **Hệ quả cho T10/parent:**
  1. Yên #99 KHÔNG ĐẠT (0/1) — chân yên của verdict đợt 232 là KHÔNG.
  2. P3' GIỮ 63; chuỗi median GIỮ n=58; chuỗi 0-valid 0 → 1; labellag (b) đề xuất GIỮ 0; lag5 đề xuất 1 → 2.
  3. Sổ đề xuất proposed 176/179 (occ 254/269) — CHƯA THĂNG CẤP; variant nếu không chấp nhận 230-proposed: 169/172, occ 246/261.
  4. W1: 26 file mtime + 39 birth từ 4 luồng — parent/T10 phán từng ứng viên (P1-1, T5-2 tự báo; P3 + T2 .pyc do T4 phát hiện). Chuỗi W1 1 → ? do parent quyết.
  5. DECODE: 1 ứng viên (F-232-T5-1, T5 tự báo) — chuỗi 16 → ? do parent quyết.
  6. POSTBOOT #181 CHƯA CÓ + replay T56 chết sau reboot + REDO unit mất trên #181 — nợ lớn nhất chuyển sang 233 (T56-233/T01-233).
  7. (q) neo: T10-232 trước 1 → sau 2; điều phối-232 = 3; parent-232 trước 3 → sau 4. (Lưu ý: (q) của T4-231 sai −2 — dùng neo parent đã xác nhận ở trên, KHÔNG dùng (q) T4-231.)
  8. Đợt 232 KHÔNG có attempt hợp lệ nào — không có số liệu yên mới nào để cộng vào chuỗi median/P3'.

## Phụ lục A. Số liệu poll (stats-232.py — `stats-232-out.txt`)

- Tổng 106 poll (1 test + 45 + 60). Boot e94fd474: 46 poll; RAM≥1024 cuối 09:43:24Z #45; RAM<1024 đầu 09:07:35Z #2 (1001 MB). Boot 2d0b5b80: 60 poll; RAM≥1024 cuối 10:22:14Z #50; RAM<1024 đầu 09:48:55Z #6 (1001 MB).
- RAM min 425, max 4897; ≥1024: 75/106; <500: 2/106. Poll đủ 3 điều kiện (load1<2 + load5<2 + RAM≥1024): 18/106.
- Instance 1: RAM 1001–4897 (≥1024: 44/45), load1<2: 12/45, load5<2: 4/45, blockers>0: 4, apt>0: 0, gate0 T5=45, lock khong=42/stale-boot=3, dpkg 1534→1534, RAM<1024 đầu #2 09:07:35Z (1001 MB).
- Instance 2: RAM 425–2058 (≥1024: 30/60; 500–1023: 28/60; <500: 2/60), load1<2: 40/60, load5<2: 39/60, blockers>0: 0, apt>0: 0, gate0 khong-dat=60, lock khong=60, dpkg 2→2, chuỗi RAM<500 dài nhất: 2 poll.
- Cửa DECODE (poller): #1 09:13:57–09:22:15Z (~498 s, #180) · #2 09:52:41–09:56:29Z (~228 s) · #3 09:58:00–10:02:33Z (~273 s) · #4 10:03:18–10:07:05Z (~227 s) · #5 10:11:37–10:16:10Z (~273 s) — 4 cửa sau trên #181.

## Phụ lục B. File làm việc (hidden_files/round232-t4/)

- `poll-t4.log` (106 poll + 1 test) · `poll-test-232.log` · `chain-t4.log` · `attempt-done-attempt1-e94fd474` · `classb-t4-attempt1-e94fd474.txt` · `tickcost-t4-attempt1-e94fd474.txt` · analyzer outputs `analyze-t4-attempt1-e94fd474-*.txt` · `decode-windows-232.txt` · `stats-232-out.txt` · `spike-report-232-out.txt` · `scan-windows-232-out.txt` + `scan-windows-232-outer-out.txt` · `median-chain-232.json` · `distinct-seq-ledger-232-proposed.json` (md5 `8eb9fd05…`) · scripts: `poll-wait-t4-232.sh`, `run-attempt-232.sh`, `t4-attempt-inner.sh`, `run-analyzers-232.sh`, `check-files-232.sh`, `check-classb-t4.sh`, `analyze-t4-*.py`, `distinct-seq-232.py`, `spike-report-232.py`, `stats-232.py`, `build-median-chain-232.py`, `scan-windows-232.py` + `scan-windows-232-outer.py`, `distinct-seq-ledger.json` (base 227), `distinct-seq-ledger-231-proposed.json`, `distinct-seq-ledger-merged-228-229.json`, `distinct-seq-ledger-212-proposed-att2.json`.
