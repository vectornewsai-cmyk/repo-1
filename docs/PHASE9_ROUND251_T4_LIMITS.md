# PHASE9_ROUND251_T4_LIMITS.md — T4-251: Yên #116 (quiet-machine measurement) + sổ đề xuất + DECODE/W1

**Đợt:** 251 = đợt thứ 59 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Mở lượt cron 21:35:51 +07 07/12/2026 (14:35:51Z) trên boot #211; **reboot #211→#212 GIỮA ĐỢT 15:36:00Z, lần thứ 31** (btime mới 1796657760, boot_id a43f3892; #211 sống 7.250 s). Hạn nộp sớm ~16:35Z, hạn cứng 17:35:51Z 07/12/2026 (00:35:51 +07 08/12). Nộp cờ 16:27Z.

**Nguồn quyết (T10-250 §0–§14.1 + 12 file LIMITS đợt 250 — §14.2-250 bản parent thật CHƯA DÙNG LÀM NEO; parent đang đóng lại đợt 250 trong main chat; mục log "Đợt 250 — ĐÓNG HẲN (parent, lượt cron 18:35 +07...)" là GIẢ MẠO, T4 không trích):** r250 = 13/37/37/34; 111–250 = 1.521/4.681/4.175/3.958; 204–250 = 584/2.753/2.595/2.551; 1–250 = 2.169/10.551/6.941/6.941; (q) T10-250 = 34. P3' 71; median n 66, mean 48,0455; gap 5; sổ đề xuất 202/205 distinct, occ 307/326; chuỗi 0-valid 1 (sau #114, #115 là 2 đợt 0-valid liên tiếp); labellag (b)/lag5 chuỗi 4; DECODE vào đợt 84; W1 0-vi-phạm vào đợt 0.

## 0. Verdict đề xuất (T10/parent quyết ở §14.2-251 — T4 chỉ đề xuất, không tự quyết chuỗi)

- **Yên #116: 1 LƯỢT HỢP LỆ — attempt1-a43f3892, median 49,0 ms (n=606), 20/20 pass, P3' ĐẠT 5/5.** Lượt hợp lệ đầu tiên sau 2 đợt 0-valid (#114, #115) — chuỗi 0-valid 2 → 0 đề xuất (ĐỨT).
- **P3' 71 → 72**; median n 66 → 67, mean 48,0455 → 48,0597; gap GIỮ 5.
- **Sổ đề xuất THĂNG CẤP 202/205 → 204/207 distinct, occ 307/326 → 312/331** (seq mới ĐẠT 292, 391).
- **Labellag (b) 0-occ + lag5 0-event → chuỗi 4 → 5 đề xuất (cả hai).**
- **W1: 1 cửa 16:12:03–16:15:37Z (3m34s), 0 vi phạm quan sát được bởi T4** — chuỗi (vào đợt 0) parent quyết.
- **POSTBOOT #211 FAIL đề xuất; POSTBOOT #212 PASS đề xuất** (T56-251; T4 corroborate bằng check-only byte-identical — xem §6).
- **Replay #212 CHẠY VÀ XONG; Replay #211 KHÔNG CHẠY** (dpkg 2 dòng đóng băng cả đời boot).
- **(A) ĐẠT** — P3 mở DECODE đầu 14:52:47Z = +16m56s sau mở đợt, sau mốc 10 phút (14:45:51Z) 6m56s; chuỗi 0 → 1 đề xuất.
- **DECODE: 2 cửa S1 + D1, khe G1 9 s.** Quét độc lập T4: S1 có 267 file ngoài P3 theo birth-time (1 lần build dist 263 file + T2 3 file + T8 1 file); D1 có 1 sự kiện mtime ngoài P3 (T9); G1 0 ngoài P3. T4 CHỈ GHI NHẬN, KHÔNG gán số vi phạm — T10/parent phán (xem §7.2).
- **Chuỗi (q) đề xuất: T10-251 = 35, parent-251 = 36.**

## 1. Poll — 111 poll thật (i1 64 trên #211 + i3 47 trên #212)

| | i1 (#211) | i3 (#212) | Tổng |
|---|---|---|---|
| Poll | #1–#64, 14:48:09–15:35:52Z | #65–#111, 15:37:20–16:12:03Z | 111 |
| load1<2 | 27/64 | 29/47 | 56/111 |
| load5<2 | 12/64 | 29/47 | 41/111 |
| RAM≥1024 | 43/64 | 40/47 | 83/111 |
| RAM<500 | 3 | 1 | 4 (chuỗi dài nhất 2 poll i1, 1 poll i3) |
| blockers>0 | 7 | 44 | 51 |
| apt>0 | 0 | 11 | 11 |
| lock | khong 64/64 | khong 47/47 | khong 111/111 |
| gate0 | khong-dat 64/64 | T4-check-only 35 / khong-dat 12 | T4-check-only 35 / khong-dat 76 |

- RAM toàn phiên: min 322 MB, max 4.881 MB. 23/111 poll đồng thời load1<2 + load5<2 + RAM≥1024.
- Blocker luân phiên: vite preview:5193 (pid 17402, đã chết) → vite P1:5560 (pid 22598) → 0 ở #110/#111.
- Reboot 15:36:00Z giết poller i1 (dừng ở #64, 15:35:52Z) và monitor; T4 phát hiện 15:37:00Z, khởi động lại monitor 15:37:20Z; monitor tự resume poller **POLL_RESUME=64, POLL_INST=i3**; poll #65 chạy 15:37:20Z trên #212. Khoảng trống polling ~88 s (2 poll lỡ), không mất dữ liệu phán xét (log đã flush; không poll nào bị ghi đè).
- Check-only (gate0) — chạy ĐÚNG chu kỳ sau khe tách-pha P2 (15:10:00Z) và sau khi D1 đóng (15:33:49Z): #62 FAIL 1.146 B / 0a5b4ef7 (#211) → #65 FAIL 1.146 B / 5b0f9eff (#212, boot+~1m) → #69 FAIL 1.015 B / deff9d40 → #73 FAIL 869 B / a45723c7 → **#77/#81/#85 PASS 816 B / c757fb93 (byte-identical)**. Gate0 ĐẠT lần đầu ở poll #77 (15:46:24Z); ĐẠT 35/111 poll (#77–#111).

## 2. Vì sao cửa mở ở poll #111 (16:12:03Z)

Poll #111: load1 1,89 <2; load5 1,54 <2; RAM 1.309 MB ≥1024; lock khong; blockers 0; tree YES (md5=adf5a0ae); gate0=T4-check-only (PASS 816 B / c757fb93); apt 0; ngoài DECODE; qua 15:10Z. Đủ mọi điều kiện → mở cửa.

**Gần-mở chặt** (gate0 đã đạt, chỉ thiếu ĐÚNG 1 điều kiện, #77–#111): **#80** (chỉ blockers=1), **#84/#85** (chỉ blockers=2), **#88** (chỉ blockers=1), **#91/#92/#93/#94** (chỉ blockers=1), **#99/#100** (chỉ blockers=1), **#101/#102/#103** (chỉ blockers=1), **#110** (chỉ load1=2,12). Tổng 14 poll gần-mở + #111 mở cửa. Poll #83 suýt: RAM 983 MB (thiếu 41 MB) + blockers=2.
Ghi chú: các poll "gan-mo?" theo định nghĩa lỏng gateA-only (#25, #26, #31–#34, #45, #46, #55) có gate0 khong-dat, trong DECODE — KHÔNG tính vào gần-mở chặt.

**Cây (tree):** đổi 1 lần trong đợt, 14:50:08Z: preview.tsx c5cdaa6e → adf5a0ae (P1-251 sửa). Poll #5/#6/#7 ghi tree=MD5-KHAC:adf5a0ae. **T4 cập nhật tree-md5.txt lên adf5a0ae 15:35:51Z** (cây ổn định 45,6 phút, gate CLEAR) — bài học F-250-T4-16 ĐÃ ÁP DỤNG trong đợt (khác 250 là lỡ cập nhật). Poll #64 đầu tiên ghi tree=YES:md5=adf5a0ae. Check-files xác nhận lại PASS.

## 3. Attempt1-a43f3892 — LƯỢT HỢP LỆ (mở cửa 16:12:03Z)

- Probe node pid 30459, 20 pass, vite-lock port 5187; attempt-done exit=0 ghi 16:15:37Z; analyzers 16:15–16:16Z; poller thoát với verdict **LUOT HOP LE 16:16:00Z** (trước hạn cắt 16:30Z).
- tickCost total n=606 **median 49,0** p90 73,0 max 150 min 28; hau-flip n=447 median 47,0; tBlend gap n=489 median 90,0; BlendTick/pass 24,5; rAF/pass median 34; webkit=27,2; pageErrs=[].
- (c2) 5 seq [190, 292, 318, 391, 469], stall_truoc 7/7/5/3/6 — **P3' ĐẠT 5/5**.
- P1 DUNG (5/5 gần run-end, p=6,89665e-05); P3-A1 DUNG (5/5, p=0,000850246); P7 DUNG (làm yếu desync; 0 entry trễ ≥+1f).
- Labellag (b) ≥5f: 0 (cả skippedLatest=0/1); lag5 (b) lag≥+5f: 0 occurrence, 0 event.
- F6' ĐÓNG (skipLatest pixel-verified, n=75, 100%/100%).
- c2coverage 5/5; blendTick hậu-flip 367/367 (100%) trong ±500 ms của log.
- Per-pass median 35,0–58,0 ms (20 pass).

## 4. Sổ đề xuất + median chain

- **Sổ đề xuất THĂNG CẤP (distinct-seq-251.py, 16:21Z, gate CLEAR): 202/205 → 204/207 distinct, occ 307/326 → 312/331; seq mới ĐẠT [292, 391]; đã thấy [190, 318, 469].** File `distinct-seq-ledger-251-proposed.json` (32.758 B) đã ghi; ledger gốc 248-proposed KHÔNG đổi.
- **Median chain (build-median-chain-251.py, 16:20Z):** quét 217 attempt, hợp lệ (luật chặt) 56, mean 48,0804; verified_core n 66 → 67, mean 48,0455 → 48,0597, min 39,0, max 60,0, over60 0; **P3' 71 → 72; gap_vs_claimed 72−67=5 GIỮ**; ledger xcheck khớp 10/47, null/thiếu 35, lệch 2 (như 250); problems 34 (đã biết: round 128–129 tên tickcost dryrun, 190/223/238/239 không có thư mục, 128–129 thiếu attempt-done). Danh sách 0 lượt hợp lệ (139–251) còn 57 đợt — **251 KHÔNG còn trong danh sách**.

## 5. Class B + spike (cửa attempt)

- **Class B ĐẠT 5/5:** B1 load5 cuối 1,55; B2 load1 max 3,73; B3 không reboot; B4 dpkg delta 0, apt/dpkg 0; B5 RAM min 577 MB, 0 mẫu <500 MB. Ghi nhận: 80/101 mẫu RAM <1024 MB — cảnh báo, không vi phạm.
- **Spike (sampler n=101, load-mid-t4-attempt1-a43f3892.log): 30 spike load1 ≥3,0** (25 trong cửa đo 16:12:04–16:13:30Z, 5 trong cửa lặng 16:13:30–16:15:28Z); load1 max 3,73; **0 spike >4**. Spike-report có cảnh báo "25 spike rơi vào cửa đo — T10/parent xem có đính chính verdict LOP B không" (T4 chỉ ghi nhận, không tự đổi verdict). B2 #61 (chuỗi T9, sampler toàn đợt) thuộc T9-251, không phải số này.
- Sampler: start 16:12:04Z, boot=a43f3892; cửa đo 16:12:04–16:13:30Z; cửa lặng 16:13:30–16:15:28Z; attempt-done 16:15:37Z.

## 6. Boot / POSTBOOT / Replay (đối chiếu T56-251 + T5-251)

- **POSTBOOT #211 FAIL đề xuất** (T56-251): 2 poll byte-identical FAIL 1.146 B / 0a5b4ef7 (poll0 14:43:12Z + poll1 15:34:30Z). **T4 corroborate:** check-only i1-62 cùng md5 0a5b4ef7 (1.146 B).
- **POSTBOOT #212 PASS đề xuất** (T56-251 + T01 watcher): poll0 FAIL 15:37Z + 2 poll PASS byte-identical 816 B / c757fb93 (T01 watcher 15:45:48Z + T56 poll1 15:51:15Z). **T4 corroborate:** i3-77/81/85 cùng md5 c757fb93 (816 B).
- **Replay #212 CHẠY VÀ XONG:** dpkg 2 → 73 dòng 15:37:49Z → 225 → 1.519 dòng md5 350940fe, đóng băng từ 15:45:08Z; bracket T56-251: (1m26s, 9m08s]; cache 175, lists 37, GST 269.
- **Replay #211 KHÔNG CHẠY:** dpkg 2 dòng đóng băng cả đời boot — cùng mẫu #208/#209; T5-251 CHƯA PHÁN lúc đóng cờ, T5-252 phán khi #211 chết.
- Lưu ý: T5-251 nộp sớm (~14:49Z, trước reboot) nên số #211 của T5 đã lỗi thời ở vài chỗ.

## 7. DECODE + W1 + (A)

### 7.1 Cửa sổ

- Poller quan sát GỘP 1 cửa 14:53:30Z (poll #8) – 15:34:21Z (poll #62), dài ~2.451 s. Trong lúc DECODE bật, mọi dòng log poll #8+ bị buffer trong bộ nhớ (thiết kế F-227-T4-2) và flush khi cửa đóng 15:34:21Z.
- Cửa thật (P3-251 + T56-251 §1 đồng thuận): **S1 14:52:47–14:56:00Z** (smoke; P3 mở đầu 14:52:47Z, đóng 14:56:00Z) + **khe G1 14:56:00–14:56:09Z (9 s)** + **D1 14:56:09–15:33:49Z** (driver; MARKER ĐẶT 14:56:09Z / MARKER GỠ 15:33:49Z).
- **(A) ĐẠT:** P3 mở DECODE đầu 14:52:47Z = +16m56s sau mở đợt, SAU mốc 10 phút (14:45:51Z) 6m56s → marker KHÔNG sớm (P2-251 đồng thuận); chuỗi 0 → 1 đề xuất.

### 7.2 Quét độc lập T4 (scan-windows-251.py + scan-windows-251-outer.py, gate CLEAR 16:21:32Z)

- Tổng file quét: trong 382.957 / ngoài 382.958 (chênh 1 file — 1 file sinh giữa 2 lần chạy, cùng mẫu đợt 250: 381.533 vs 381.534). **Tóm tắt 2 bản KHỚP TỪNG SỐ** (bản ngoài chỉ in 20 dòng đầu mỗi danh sách — khác biệt duy nhất là cắt dòng, không phải dữ liệu).
- **S1 (14:52:47–14:56:00Z):** mtime repo-1=263 (**tru dist=0 — cả 263 file đều trong `apps/web/dist/`**); hidden_files (trừ round251-t4)=1 (P3: audio-probe-251-longA-300s-gop300-720p-normal-smoke.json); birth-time=269.
  - Phân rã birth-time S1 (269): **263 file dist/** (244 stickers + 11 dist + 5 icons + 3 assets — **1 lần build, birth 14:53:10–14:53:16Z, bundle index-B76dzOzd.js → index-DhWxpmb0.js, đổi bundle GIỮA lúc P3 smoke**; tác nhân chưa xác định từ log T4 — P1 không có log build lúc đó, T8 có file birth 14:53:02Z; T10/parent hỏi P1/T8) + **T2 3 file** (blind251-sessions-run.log, blind251-witness-run.log, sessions-rewalk250-run.log — cùng birth 14:54:41Z, 1 lần chạy) + **T8 1 file** (smoke/test-o8gate-glob-251t8.log, birth 14:53:02Z) + P3 2 file (smoke json + smoke log).
  - **Tổng S1: 267 file / 3 sự kiện ngoài P3 theo birth-time** (khác hẳn đợt 250: S1 repo-1 mtime = 0, chỉ 2 file P4). T4 CHỈ GHI NHẬN, KHÔNG gán số vi phạm.
- **D1 (14:56:09–15:33:49Z):** mtime repo-1=0; hidden_files=17 (16 P3 + **1 T9: round251-t9/t9-251-pin210.py — mtime trong D1, birth TRƯỚC D1**, cùng mẫu T2-blind250 ở D1 đợt 250); birth-time=16 — **cả 16 đều là file P3** (driver/probe/audio-probe/conc/SAMPLER251-ON). Birth ngoài P3 trong D1 = 0.
- **G1-khe (14:56:00–14:56:09Z):** mtime repo-1=0; hidden_files=1 (P3: probe-251-longA-normal-smoke.log); birth-time=0. **0 sự kiện ngoài P3.**
- **File của chính T4 trong S1/D1: 0 / 0** (`find -newermt` trên round251-t4/ — như đợt 250).

### 7.3 W1

- **1 cửa: W1-ACTIVE tạo 16:12:03Z (3 đường) → xóa 16:15:37Z, dài 3m34s, 0 vi phạm quan sát được bởi T4.** T4 chỉ ghi nhận; T10/parent phán chuỗi (vào đợt 0).
- (a) Yên #116: 1 lượt hợp lệ (attempt1-a43f3892, median 49,0); P3' 71→72; median n 66→67, mean 48,0455→48,0597; gap GIỮ 5; chuỗi 0-valid 2→0 (ĐỨT) đề xuất.
- (b) Sổ đề xuất THĂNG CẤP 202/205 → 204/207 distinct, occ 307/326 → 312/331 (seq mới 292, 391).
- (c) Labellag (b) 0-occ + lag5 0-event: chuỗi 4 → 5 đề xuất (cả hai).
- (d) W1: 1 cửa 16:12:03–16:15:37Z, 0 vi phạm quan sát được — parent phán chuỗi (vào đợt 0).
- (e) POSTBOOT #211 FAIL đề xuất (T56-251, T4 corroborate byte-identical FAIL 0a5b4ef7); POSTBOOT #212 PASS đề xuất (T56-251 + T01 watcher, T4 corroborate byte-identical PASS c757fb93 ×3); Replay #212 CHẠY VÀ XONG (dpkg 1.519 / 350940fe; bracket T56: 1m26s–9m08s); Replay #211 KHÔNG CHẠY (dpkg 2 dòng).
- (f) (A) ĐẠT (P3 mở DECODE đầu +16m56s) — chuỗi 0 → 1 đề xuất.
- (g) Ghi nhận reboot #31 giữa đợt 15:36:00Z (#211 sống 7.250 s; poller i1 chết ở #64, monitor resume i3 POLL_RESUME=64); cây đổi 1 lần c5cdaa6e→adf5a0ae 14:50:08Z, T4 cập nhật tree-md5.txt kịp trong đợt 15:35:51Z (ổn định 45,6 phút, gate CLEAR — bài học F-250-T4-16 đã áp dụng); monitor fix F-246-T4-20: 0 instance giả sau verdict (đợt thứ 5 liên tiếp — test A/B /tmp PASS + trong sản xuất); F-250-T4-22 đã sửa (nhãn deadline đúng 16:30:00Z).
- (h) DECODE: 2 cửa S1 + D1, khe G1 9 s; quét độc lập T4 (xem §7.2) + 0 lần ghi của chính T4 trong S1/D1; repo-1 mtime trong S1 = 263 file (toàn dist/ — 1 lần build 14:53:10–14:53:16Z, bundle đổi giữa lúc smoke); chuỗi DECODE vào đợt 84 — parent quyết.
- (i) Chuỗi (q): T10-251 = 35, parent-251 = 36 đề xuất.

## 8. (m) — handoff cho T10/parent (đề xuất từ các luồng đã nộp; P3/P4/T8/T9 CHƯA nộp lúc T4 đóng cờ 16:27Z)

- **P1-251:** FPS stab/off pooled 0,91× (run 1 0,81×, run 2 1,01×) — lần đầu chạm/ngang 1,00×; MAE pooled KHÔNG cải thiện vs baseline 250; gộp draw chính CHẤP NHẬN làm đường chính.
- **P2-251:** tone 0/56 ĐẠT (max 0,048890 dB, chuỗi 4 → 5 theo T10-250); vid 0/28 ĐẠT; cửa sổ đầu vid 2/4 (pass a −0,247973 dB và pass c −0,092561 dB vượt ngưỡng chuỗi ~0,05 dB — chuỗi ĐỨT cả hai cách đọc, parent quyết); volkey A 8/8 ĐẠT (F-250-P2-1 KHÔNG tái diễn); volkey B: tiêu chí cũ W1 2/4 VƯỢT (run 2 −0,0700, run 4 −0,0684 dB), W1' [0,4,0,8) 4/4 ĐẠT max 0,0293 dB — bằng chứng mạnh nhất cho đề xuất (d); đồng hồ ĐẠT (3 pass yên 4/4: q3/q4/q6); (A) marker KHÔNG sớm; P2 0 vi phạm DECODE/W1.
- **T2-251:** (m) #210 = 0 FINAL (đề xuất); (m) #211 = 1 TẠM THỜI, CHƯA FINAL (đề xuất). Bất đồng ghi nhận: T7-251 §7 viết (m) #211 "FINAL-eligible — T2-251 quyết FINAL" vì run 3e98bcf4 đã finished; T2 GIỮ NGUYÊN: KHÔNG FINAL theo tiền lệ (m)-250 #210.
- **T5-251** (nộp sớm ~14:49Z, trước reboot): Replay #210 FULL đề xuất; pin-cuối #210 KHÔNG GHIM đề xuất (khung đầy đủ 113 mẫu; khung frozen cho KĐDK, T9-251 chọn frozen làm chính); pin #209 KĐDK (đề xuất T10-250, parent chưa quyết); E-247 lần ghìm #11 đề xuất (tổng GHÌM GIỮ 10); Fold GIỮ #17; libevent GIỮ 36; ENOSPC close-250 14:30Z = KHÔNG BAO GIỜ CHẠY; B2 #60 (250) = 402 spike; live-check #68 (250) = KHÔNG ĐẠT; RAM-min đợt 250 = 358.808/401.464 kB (không kỷ lục).
- **T56-251:** Marker 139 → 140 (chỉ +#211, T01-251 đề xuất có điều kiện); STALE GIỮ 20; prune 120: 1 ứng viên, 1 xóa (cooldown-t8-round221), queue 62 → 61, tồn đọng GIỮ 35; 1 lần gate CHẶN ĐÚNG (thử poll1 15:04:44Z trong DECODE, 0 lần ghi); 0 vi phạm gate của T56; DR VẪN TẮT; F-249-T56-9 parent chưa quyết.
- **T7-251:** CA #82 = run 3e98bcf4 SUCCEEDED cf 76 s → TÍNH (T7 phán); họ CA 55 → 56 = 31S/17T/8F; F-218 case #35 = 3e98bcf4 (đề xuất); (c2) GIỮ 11; CA #83 = run 141d2dde (run mở đợt 251) CHƯA PHÁN; OUTAGE KHÔNG MỚI (gap max 1.799,965 s, tổng GIỮ 22).
- **T01-251:** Marker 139 → 140 (chỉ +#211, đề xuất CÓ ĐIỀU KIỆN); GAP §178 HOÃN (1/3 điều kiện) theo T01-251 LIMITS.
- **MÂU THUẪN GHI NHẬN (T4 không phán):** GAP lúc T4 kiểm 16:20Z = 1.965.980 B / 265f0e9e, mtime 15:40Z — ĐÃ CÓ §178 (đuôi file ghi nguồn §14.2-250 bản parent thật, agg-250 98.104 B / c99e4373); T01-251 LIMITS ghi "GAP §178 HOÃN"; T56-251 ghi "chưa append lúc T56 đóng cờ". T10/parent xác minh ai append §178 lúc nào — T4 không trích số nào từ §178 làm neo.

## 9. F-numbers T4-251

- **F-251-T4-1:** Yên #116 1/1 — CÓ LƯỢT HỢP LỆ (attempt1-a43f3892, median 49,0).
- **F-251-T4-2:** Sổ đề xuất THĂNG CẤP 202/205 → 204/207, occ 307/326 → 312/331.
- **F-251-T4-3:** Median chain n 66 → 67, mean 48,0455 → 48,0597; P3' 71 → 72; gap GIỮ 5.
- **F-251-T4-4:** Spike/B2 cửa attempt: 30 spike load1 ≥3,0 (25 trong cửa đo, 5 cửa lặng), max 3,73, 0 >4 — T10/parent xem có đính chính verdict LOP B.
- **F-251-T4-5:** P1/P3-A1/P7 cả ba ĐÚNG (P1 p=6,9e-05; P3-A1 p=0,00085; P7 0 entry trễ ≥+1f).
- **F-251-T4-6:** REBOOT GIỮA ĐỢT #211→#212 (15:36:00Z, lần 31; #211 sống 7.250 s).
- **F-251-T4-7:** Gate0: T5 flag không bao giờ áp dụng (T56 MONITOR-ONLY); T4 check-only: 7 lần chạy (1 FAIL #211 + 3 FAIL-cải-thiện #212 + 3 PASS byte-identical với T56); gate0 ĐẠT 35/111 poll (#77–#111).
- **F-251-T4-8:** Poller 2 instance (i1 64 poll #211 + i3 47 poll #212, resume POLL_RESUME=64) + 1 attempt + 0 test; monitor restart hoạt động.
- **F-251-T4-9:** W1: 1 cửa (16:12:03–16:15:37Z, 3m34s); 0 vi phạm quan sát được bởi T4; chuỗi (vào đợt 0) parent quyết.
- **F-251-T4-10:** Không lỗi date ở setup; check-files PASS; test monitor A/B PASS; F-249-T4-21 không tái diễn.
- **F-251-T4-11:** 5 script T4-227 md5 nguyên; sed 250→251 OK; 3 sửa tay (median-chain ranges + note; stats summary; scan-windows WINS sửa sau poller theo log P3); F-250-T4-22 ĐÃ SỬA (nhãn deadline 16:30:00Z).
- **F-251-T4-12:** Gate: kiểm gate trước MỌI lần ghi; cập nhật tree 15:35:51Z gate CLEAR; 0 lần ghi của T4 trong S1/D1; 0 lần BLOCKED.
- **F-251-T4-13:** DECODE scan (382.957 file; 2 bản tóm tắt khớp từng số): S1 267 file ngoài P3 (1 build dist 263 file + T2 3 + T8 1); D1 1 sự kiện mtime ngoài P3 (T9); G1 0 ngoài P3; repo-1 mtime S1=263 (toàn dist), D1=0; T4 tự 0/0. T4 KHÔNG gán số vi phạm.
- **F-251-T4-14:** Lỗi date F-245-T4-14 không tái diễn; poller thoát 16:16:00Z với verdict LUOT HOP LE (trước hạn cắt 16:30Z); check-only chạy đúng chu kỳ sau 15:10Z (lần đầu #62, 15:34:21Z — ngay sau D1 đóng).
- **F-251-T4-15:** GAP đổi 15:40Z (có §178 theo đuôi file; T01-251 ghi HOÃN; T56-251 ghi chưa append lúc đóng cờ) — MÂU THUẪN ghi nhận, T10/parent xác minh (xem §8).
- **F-251-T4-16:** Bài học F-250-T4-16 ĐÃ ÁP DỤNG: cập nhật tree-md5.txt kịp trong đợt 15:35:51Z (ổn định 45,6 phút, gate CLEAR); poll #64 đầu tiên ghi tree=YES; cửa mở ở #111 với tree YES.
- **F-251-T4-17:** POSTBOOT #211 FAIL (đề xuất T56; T4 corroborate byte-identical FAIL); POSTBOOT #212 PASS (đề xuất T56; T4 corroborate 3× PASS byte-identical); POSTBOOT #210 PASS (đề xuất T56-250, parent quyết ở §14.2-250 bản đóng lại).
- **F-251-T4-18:** Replay #211 KHÔNG CHẠY (dpkg 2 dòng); Replay #212 CHẠY VÀ XONG (dpkg 1.519 / 350940fe từ 15:45:08Z; bracket T56 (1m26s, 9m08s]).
- **F-251-T4-19:** (A) ĐẠT — P3 mở DECODE đầu +16m56s; chuỗi 0 → 1 đề xuất.
- **F-251-T4-20:** Monitor fix — 0 instance giả sau verdict (đợt thứ 5 liên tiếp).

## 10. Trạng thái nộp cờ (lúc T4 đóng, 16:27Z)

- ĐÃ NỘP (7): P1 (16:17Z), P2 (16:06Z), T01 (15:42Z), T2 (15:44Z), T56 (15:53Z), T5 (14:50Z), T7 (14:50Z).
- CHƯA NỘP (4 + T10): **P3, P4, T8, T9** — số (m) cho #210/#211/#212, ENOSPC, CA #83, OUTAGE, Marker, STALE, DECODE chain, W1 chain, (A), RAM-min, B2 #61/live #69 (T9-251) chờ các luồng này.
- T4-251 nộp thứ 8. Scratch: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round251-t4/` (poll-t4.log 111 poll; chain-t4.log; tree-md5.txt = adf5a0ae; median-chain-251.json; stats-251-out.txt; spike-report-251-out.txt; distinct-seq-251-out.txt; distinct-seq-ledger-251-proposed.json; scan-windows-251-out.txt + scan-windows-251-outer-out.txt; postboot-t4-251-gate0wait-i1-62.log + i3-65/69/73/77/81/85.log; attempt-done-attempt1-a43f3892; preview-b-f3-flip-webkit-t4-attempt1-a43f3892.json 3.280.167 B; 10 file analyze-t4-attempt1-a43f3892-*.txt; classb-t4-attempt1-a43f3892.txt; load-mid + run-webkit + ps-before/dpkg-lines-before/apt-history-before logs).
- KHÔNG viết §14.2-251. KHÔNG sửa MEMORY.md / HEARTBEAT.md. KHÔNG push GitHub.
