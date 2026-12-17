# T4-275 — Yên #139 + W1 + DECODE — LIMITS

Đợt 275 mở 08:35:51Z 11/12/2026; FREEZE ~10:35:51Z; hạn cứng 11:35:51Z. Poller deadline 11:00:00Z.
Boot lúc mở #261 (btime 07:06:48Z, boot_id `eab773e5-46cd-43d5-8a33-d06d45dcf8a5`). **Reboot #81 lúc 09:07:30Z → boot #262 (`8dabb4a4-c1ea-4f1c-9c21-fe72376ac974`), GIỮA cửa DECODE; toàn bộ 3 attempt chạy trên #262 sau GO.**

## §0. Verdict (parent phán FINAL)

- **Yên #139: 0 LƯỢT HỢP LỆ — 3/3 attempt INVALID vì tickCost median 70,0 / 70,0 / 73,0 ms > bar 60 ms.** Cả 3 attempt 20/20 pass, exit=0, **class B ĐẠT 5/5 cả 3** (khác 274: attempt1 vi phạm B5). Đây là đợt thứ 4 liên tiếp 12/12 attempt vượt bar (272: 75/69/70; 273: 77/73/71; 274: 70/71/73; 275: 70/70/73) — tickCost cao là tính chất ổn định của webkit 27,2 + preview.tsx fc77a247, không phải nhiễu. **Quyết điều chỉnh bar thuộc parent/T10; T4 không tự đổi bar.** P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; chuỗi 0-valid 8 → 9 (đợt 0-valid thứ 7 liên tiếp sau #133–#138); sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ (n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN.
- **W1-275: 3 cửa, 0 SPIKE (T4 phán FINAL theo tiêu chí spike).** GATE-SUPPRESSED 2 dòng mới (count=6 cửa 2 + count=2 cửa 3 = 8; tổng suppressed 135 → 143). **Kỷ luật ghi-trong-cửa: 1 ứng viên — `round275-p3/drule275-out.txt` mtime 09:47:58Z nằm TRONG marker attempt3 thật [09:47:17Z, 09:51:09Z]** (cùng mẫu F-274-P3-1 mà parent đã tính vi phạm ở (o)-274). Nếu parent tính F-275-P3-1 là vi phạm kỷ luật W1 thì chuỗi 0-vi-phạm **GIỮ 0**; nếu caveat 0 F thì 0 → 1. Các file P3 còn lại (5 file 09:42:41–44Z) nằm trong khe nhấp nháy giữa marker attempt1 dọn (09:42:37Z) và marker attempt2 lên (09:43:06Z) — không trong marker thật. `r275-pm1.spec.json` của P2 (mtime 09:51:34Z) nằm SAU khi marker attempt3 dọn (09:51:09Z).
- **DECODE-275: cửa liên tục 08:46:12Z–09:38:36Z (S1 theo marker), reboot #81 09:07:30Z trong cửa, driver resume 09:08:50Z, GO 09:38:36Z.** Quét độc lập của T4 (296.725 file): repo-1 **0 file** trong mọi cửa; T4 **0 file**. Ứng viên F duy nhất cần parent xét: **P4 `means-275-p4.py`** (birth 08:45:43Z TRƯỚC marker, mtime 08:46:12,296Z cùng giây marker lên + `__pycache__` birth trong S1) — lệnh ghi đang bay khi cửa mở (mẫu caveat T2-273) hay 1 F, parent quyết. T7 waiter log birth 08:46:20Z trong S1 = caveat daemon 0 F theo tiền lệ (n)-274. Còn lại toàn file driver P3 (0 F) + append daemon T7/T9 (0 F). **Đề xuất T4: DECODE 299 → 299 (0 F) nếu P4 là caveat; 299 → 300 (1 F) nếu tính P4.** P3 chưa nộp LIMITS lúc T4 chốt nên chưa đối chiếu đề xuất P3.
- **tree-md5: preview.tsx fc77a247 KHÔNG ĐỔI cả đợt** (kiểm setup 08:37Z + tree=YES cả 82 poll + kiểm lại 10:00Z) — P1-275 không sửa preview.tsx, không cần cập nhật tree-md5.txt.

## §1. Boot

- **#261:** btime 07:06:48Z, boot_id `eab773e5-…`; chết theo **reboot #81 09:07:30Z** (sống 7.242 s), giữa DECODE (driver đang ở normal-c). Poller i1 + monitor chết theo reboot.
- **#262:** btime 09:07:30Z, boot_id `8dabb4a4-c1ea-4f1c-9c21-fe72376ac974` (kiểm trực tiếp 09:10Z). Poller resume i2 POLL_RESUME=41 lúc 09:10:13Z (checkpoint persistent nguyên vẹn qua reboot: 41 poll đầu còn đủ); monitor khởi động lại 09:10:35Z (log ra ~/.cache để không ghi kit trong DECODE). dpkg.log replay: 367 dòng ở poll #42 → 1.569 dòng từ poll #57 (apt chạy trong lúc DECODE, ngoài W1).
- **#260:** đã chết theo reboot #80 đợt 274; (m) #260 FINAL thuộc T2-275. POSTBOOT #261/#262 thuộc T56-275 (t5flag=chua-co suốt 82 poll — gate0 dựa check-only của T4).

## §2. Poller

- i1: poll #1–#41 (08:37:29–09:07:45Z, boot #261), chết theo reboot #81. i2: poll #42–#82 (09:10:13–09:47:17Z, boot #262), thoát có verdict 09:51:37Z ("DA HET 3 ATTEMPT/DT"). Monitor i1 chết theo reboot; monitor i2 canh tới khi poller thoát có verdict (không khởi động lại — đúng F-246-T4-20).
- 82 poll: load1 0,21–7,27; load5 1,25–3,48; RAMavail 167–2.281 MB; tree=YES 82/82; blockers>0 ở 7 poll (đầu đợt); decode-flag=1 ở 67 poll; gate0=T4-check-only ở 3 poll (#80/#81/#82 — cả 3 cửa yên).
- Gate A không mở trước DECODE: phase-split chặn tới 08:45:51Z, check-only đầu tiên (poll #12, 08:45:53Z) exit=1, DECODE mở 08:46:12Z ngay sau. Sau GO 09:38:36Z, check-only poll #80 exit=0 → gate mở 3 poll liên tiếp #80/#81/#82, 3 attempt back-to-back 09:38:53–09:51:37Z (giống 272/274).
- Checkpoint: `~/.cache/vcut-t4-checkpoints/round275-t4-log-checkpoint.log` 200.274 B, md5 `7a9a6560c06c1d2fb5ef6f77683ee823`, 1.850 dòng (kiểm 09:5xZ). Log chuỗi deadline trong poller còn ghi "08:00:00Z" (stale từ kit 274) nhưng DEADLINE_S thật = 11:00:00Z — chỉ là chuỗi log, không ảnh hưởng hành vi.
- decode-windows-275.txt thiếu dòng MO đầu (08:46:38Z) vì resume i2 ghi đè khung cửa (MO 09:10:13Z là artifact resume); mốc thật lấy từ checkpoint + driver-275.log: mở giữa poll #12 (08:45:53Z, flag=0) và #13 (08:46:38Z, flag=1), marker 08:46:12Z; đóng giữa poll #79 (09:38:08Z, flag=1) và #80 (09:38:53Z, flag=0), GO 09:38:36Z.

## §3. Attempt — 3/3, 0 hợp lệ

| Attempt | Tag | Cửa (marker) | Kết quả |
|---|---|---|---|
| 1 | attempt1-8dabb4a4 | 09:38:53–09:42:37Z | 20/20, B 5/5, INVALID tickCost median 70,0 ms |
| 2 | attempt2-8dabb4a4 | 09:43:06–09:46:53Z | 20/20, B 5/5, INVALID tickCost median 70,0 ms |
| 3 | attempt3-8dabb4a4 | 09:47:17–09:51:09Z | 20/20, B 5/5, INVALID tickCost median 73,0 ms |

## §4. Class B — ĐẠT 5/5 cả 3

- Attempt1: sampler n=108, load1_max=2,86, RAM 798–1.840 MB (27/108 mẫu <1.024 MB, 0 mẫu <500 MB — B5 ĐẠT, khác 274), load5 cuối 1,34, dpkg delta 0.
- Attempt2: n=109, load1_max=3,09, RAM 1.015–2.121 MB (1/109 <1.024), load5 cuối 1,75, dpkg delta 0. ps thấy `drule275.py` của P3 đang chạy (xem §8).
- Attempt3: n=112, load1_max=3,03, RAM 1.202–2.123 MB (0/112 <1.024), load5 cuối 1,45, dpkg delta 0. ps thấy `drule275.py` của P3 đang chạy.
- B2: process còn lại là daemon lan T9 (relaunch append-only trên #262, marker stale PRESENT — không tạo file mới) + vite của chính T4. Không reboot trong attempt; boot #262 xuyên suốt.

## §5. Số đo attempt INVALID (chẩn đoán, không vào sổ)

- Attempt1 (3.301.120 B): tickCost n=486 median=70,0 p90=99,0 max=164 min=52; hậu flip+2000ms n=363 median=70,0; tBlend gap median=132,0; rAF/pass median=30; webkit=27,2; pageErrs=[]. Labellag (b) ≥+5f: 0 (n=188, max 4f, âm 7).
- Attempt2 (3.417.012 B): tickCost n=488 median=70,0 p90=97,0 max=205 min=52; hậu flip median=70,0; tBlend median=131,0; rAF/pass median=31; labellag (b) ≥+5f: 0 (n=180, max 4f, âm 3).
- Attempt3 (3.389.101 B): tickCost n=476 median=73,0 p90=111,0 max=198 min=52; hậu flip median=69,0; tBlend median=134,0; rAF/pass median=30; labellag (b) ≥+5f: 0 (n=184, max 4f, âm 8).
- Chẩn đoán: 12/12 attempt vượt bar 60 ms trong 4 đợt liên tiếp, khoảng median 69–77 ms, min ổn định 51–53 ms, cùng preview.tsx fc77a247 + webkit 27,2, class B sạch. RAM không phải nguyên nhân (attempt3 RAM thoải mái nhất lại tickCost cao nhất 73,0). Bằng chứng tích lũy đủ để parent/T10 quyết điều chỉnh bar hoặc đóng yên lane theo tiêu chí hiện tại.

## §6. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §7. W1 — 3 cửa, 0 SPIKE

- Cửa theo marker thật: [09:38:53, 09:42:37], [09:43:06, 09:46:53], [09:47:17, 09:51:09]Z.
- b2-spikes.log (dùng chung): **0 dòng `=== SPIKE` trong [09:38:53, 09:51:37]Z**; spike gần nhất trước cửa 09:35:52Z (load1=3,15, trong DECODE), sau cửa 09:56:26Z (quét DECODE của chính T4 gây tải — ngoài mọi cửa). GATE-SUPPRESSED mới: first 09:44:16Z last 09:44:50Z count=6 (cửa 2) + first 09:48:27Z last 09:48:29Z count=2 (cửa 3); tổng suppressed 135 → **143**. Tải ức chế là của chính probe T4 (load1_max attempt2/3 = 3,09/3,03 khớp).
- Quét mtime độc lập (296.736 file, cửa quy ước gate→gate): W1a 5 file P3 (09:42:41–44Z — **khe nhấp nháy sau marker1 dọn 09:42:37Z, trước marker2 lên 09:43:06Z**); W1b 0 file — SẠCH; W1c 3 file: `drule275-out.txt` 09:47:58Z (**TRONG marker3 thật** — ứng viên F-275-P3-1, cùng mẫu F-274-P3-1 parent đã tính vi phạm (o)-274; ps attempt2/3 đều thấy drule275.py đang chạy xuyên cửa), `cooldown-t4` 09:51:09Z (lock của chính T4), `r275-pm1.spec.json` P2 09:51:34Z (sau marker3 dọn 09:51:09Z — ngoài cửa thật).
- **T4 phán FINAL 0 vi phạm theo tiêu chí spike; chuỗi 0-vi-phạm GIỮ 0 nếu parent tính F-275-P3-1 là vi phạm kỷ luật (tiền lệ (o)-274), 0 → 1 nếu caveat.**

## §8. DECODE — quét độc lập của T4

- Cửa (S1 theo marker, quyết parent (n)-273): S1 [08:46:12, 08:48:06]Z (marker smoke 08:46:12Z → smoke JSON 08:48:06Z); G1 [08:48:06, 08:49:09]Z; D1a [08:49:09, 09:38:36]Z (driver long/a/b trên #261, **reboot #81 09:07:30Z**, driver resume 09:08:50Z long/a/b/c/d trên #262, GO 09:38:36Z). Marker liên tục qua reboot (stale PRESENT, driver đặt lại 09:08:50Z).
- Quét `scan-windows-275-run.py` (296.725 file mtime+birth, rc=0, stderr trống): S1 mtime repo-1=0, hidden=2 (P4 means + pycache), birth=3 (+ P3 smoke log, T7 waiter); G1 repo-1=0, hidden=2 (P3 smoke log/JSON); D1a repo-1=0, hidden mtime=18 / birth=18 (P3 driver 16 + T7 waiter mtime + T9 early-rate mtime). **T4: 0 file mọi cửa.**
- Ứng viên: (1) **P4 means-275-p4.py** birth 08:45:43Z (29 s trước marker), mtime 08:46:12,296Z (cùng giây marker), pycache birth trong S1 — ghi đang bay khi cửa mở vs 1 F, parent quyết (khác 274: means-274 birth+mtime hẳn trong S1). (2) **T7 waiter275.log** birth 08:46:20Z trong S1, mtime 09:07:41Z — caveat daemon 0 F theo (n)-274. (3) T9 early-rate275.log append daemon 0 F. Còn lại P3 driver/smoke 0 F.
- **Đề xuất: DECODE 299 → 299 (0 F) hoặc 299 → 300 (1 F nếu tính P4).** P3 chưa nộp lúc chốt — T10/parent đối chiếu khi P3 nộp (lưu ý decode-scan275.py trong kit P3 lúc 09:5xZ vẫn mang cửa 274 cũ + epoch sai 1796969228 của 274, chưa cập nhật).

## §9. Đối chiếu lane (đĩa lúc 10:00Z)

Đã nộp .done: T01, T1, T2, T5, T7. Có LIMITS chưa .done: P1, T9. Chưa có LIMITS: P2, P3, P4, T8, T56, T10. T4 không trích số của lane chưa nộp.

## §10. Chuỗi / neo

Yên #139 0 valid → P3' GIỮ 82, 0-valid 8 → 9. W1 0 spike, suppressed 135 → 143, chuỗi 0-vi-phạm chờ parent phán F-275-P3-1 (GIỮ 0 theo tiền lệ (o)-274). DECODE 299 → 299/300 chờ parent phán P4. Reboot #81 trong DECODE; boot #262 đang sống lúc chốt.

## §11. F tự báo

Không có F-275-T4 nào: kit tạo 08:37Z trước mọi marker (gate CLEAR kiểm bằng `gate275.sh || exit 1` trước mọi lần ghi); poller log qua log_write đệm bộ nhớ + checkpoint ngoài cây quét; resume i2/monitor log ra ~/.cache trong DECODE; quét DECODE/W1 chạy sau GO + sau W1, gate CLEAR. Lỗi nhỏ tự ghi: chuỗi deadline stale "08:00:00Z" trong log poller (DEADLINE_S thật 11:00:00Z); decode-windows-275.txt thiếu dòng MO đầu do resume (mốc thật ở §2).

---
Batch stage: phase9-round275-t4.txt (LIMITS này + .done).
