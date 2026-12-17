# T4-289 — Yên #153 + W1 + DECODE — LIMITS

Đợt 289 mở 02:35:51Z 13/12/2026; FREEZE 04:35Z; hạn cứng 05:35Z. Poller deadline tự đặt 04:12:00Z.
Boot mở đợt khả năng **#286** (btime 02:34:52Z, boot_id `7af61380-9d95-448a-a6ae-2663c1148d9c`); **REBOOT GIỮA ĐỢT 03:25:31Z** → boot khả năng **#287** (`f2190a67-2e7b-4a26-a46e-33a72198d70c`, kiểm trực tiếp lúc mở, lúc resume và lúc nộp; reboot giữa cửa DECODE, khớp P3-289/T9-289/T56-289). Parent/T01 phán số thứ tự.
Neo: aggregate đợt 288 §11+§14.2 (l)/(n)/(o)/(q); T4-288 LIMITS; P3-289 §13 cho cửa DECODE; T9-289 §2/§7 cho suppressed; T56-289 §2/§7 cho POSTBOOT + tự báo W1.

## §0. Verdict (parent phán FINAL)

- **Yên #153: 1 ATTEMPT, 0 LƯỢT HỢP LỆ — cửa yên MỞ 1 lần (poll #94, 03:47:37Z, ngay sau DECODE GO 03:47:33Z) nhưng attempt1 NHIỄM TẢI lớp B.** Gate0 đạt lần đầu ở poll #94 (T4-check-only exit=0, pb_age=0; cờ POSTBOOT_PASS của T56 không xuất hiện — T56 phán POSTBOOT #287 PASS/OBSERVE-ONLY, không ghi cờ), gateA đủ (RAM 2.081 MB, blockers=0, lock trống, load1 0,73/load5 1,59). Attempt1-f2190a67 chạy 20/20 pass (WebKit 27.2, tickCost median 73,0 ms n=480, hậu flip+2000 ms median 70,0 ms n=355 — trên bar 60 ms, nhưng KHÔNG dùng verdict vì lớp B VI PHẠM: B2 load1_max=4,26 > 4 (B1/B3/B4/B5 ĐẠT; sampler n=110, RAM_min 892 MB, 24/110 mẫu RAM<1024 MB). Retry poll lại gate #95–#120 không mở lại (blockers/lock T56→T8, load5 cao, RAM tụt) tới deadline 04:12Z, poller thoát exit 11 có verdict. Bar tickCost GIỮ 60 ms; P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 22 → 23** (parent quyết — 1 attempt nhiễm tải, 0 lượt hợp lệ); sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN ((c2)=0 attempt này, không seq mới).
- **W1-289: 1 CỬA THẬT [03:47:37Z, ~03:51:25Z] (marker attempt1, 3 đường; T9 marker-watch PRESENT 03:47:49–03:51:09Z, 11 poll), suppressed +27 (152 → 179, T9-289 §2/§7).** Quét độc lập của T4 trong cửa: repo-1 0 file; hidden mtime=16/birth=16 gồm 11 file T4 của chính attempt + cooldown-t4 (lock queue, mtime 03:51:24Z) + **4 file kit T56 birth/mtime 03:47:58Z** (`o8-driver-289t56.sh`, `run-webkit-289t56.sh`, `run-webkit-289t56-5pha.sh`, `run-chromium-289t56.sh` — T56 tự báo 1 lần ghi kit trong cửa W1 do gate chỉ kiểm /tmp, §7 T56-289) + **P2 `round289-p2/render289-run.log` birth 03:48:31Z** (mtime 03:53:35Z; P2 chưa nộp lúc T4 quét — ứng viên chưa tự khai, parent đối chiếu). **Đề xuất: tính vi phạm W1 đợt này (ít nhất sự kiện T56 tự báo) → chuỗi 0-vi-phạm 1 → 0; số F từng lane parent quyết.** Vá race-284 (ngủ 15 s + wait_markers_clear sau analyzer) giữ trong kit và đã thực thi sau attempt1 (analyzer xong ~03:52:21Z, poll retry bắt đầu 03:52:37Z, không race).
- **DECODE-289: S1 [02:42:12, 02:44:40]Z theo marker, G1 [02:44:40, 02:45:42]Z (62 s), D1 [02:45:42, 03:25:31]Z (39m49s, reboot cuối cửa), R1 [03:25:31, 03:31:16]Z (reboot→resume), D2 [03:31:16, 03:47:33]Z (16m17s, GO 03:47:33Z, 5/5 att1 qua hai boot) — mốc P3-289 §13.** Quét độc lập của T4 (339.849 file mtime / 339.848 birth, rc=0, stderr rỗng, chạy 04:13:57–04:15:10Z gate CLEAR): repo-1 **0 file** mọi cửa; S1 hidden mtime=0/birth=1 (P3 smoke log); G1 mtime=2/birth=1 (toàn P3); D1 mtime=4/birth=6 (toàn P3); D2 mtime=8/birth=8 (toàn P3); R1 mtime=8/birth=6 (P1 run-AD log birth, P4 means + pycache, T56 gen53 script + spawn log, T9 early-rate log daemon, P3 SAMPLER289-ON + a/b log, T4 poll-t4.err.log mtime 03:26:02Z). **Đề xuất T4 khớp P3: DECODE GIỮ 303 (0 F trong S1/G1/D1/D2; R1 reboot-gap caveat — parent quyết FINAL).** Lưu ý bài học 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác.
- **tree-md5: preview.tsx 412344ed không đổi suốt đợt** (khớp tree-md5.txt từ check-files setup 02:37Z tới poll cuối #120; không cập nhật tree-md5 giữa đợt).

## §1. Boot

- **#286 khả năng:** btime 02:34:52Z, boot_id `7af61380…`, poll #1–#65. Replay tiến triển thật: dpkg_lines 2 (poll #9) → 327 (#1) → 1.569 (từ poll #11) đứng yên; apt về 0 sau khe đầu. Gate0 không đạt poll nào trên boot này (check-only bỏ qua khe tách-pha + DECODE, postboot_exit=chua-chay 93/93 poll đầu gồm cả đầu boot #287 trong D2).
- **Reboot giữa đợt 03:25:31Z** (giữa cửa DECODE D1, sau a JSON của P3): poller + monitor chết theo reboot; T4 resume poller POLL_RESUME=65 POLL_INST=i2 lúc 03:26:31Z (stderr → /dev/null, không truncate trong cửa), monitor resume cùng lúc. **#287 khả năng:** btime 03:25:31Z, boot_id `f2190a67…`, poll #66–#120, còn sống lúc nộp. Check-only chạy đầu tiên sau GO ở poll #94 cho exit=0 và giữ 0 tới #120 (27 poll); T56-289 phán POSTBOOT #287 PASS/OBSERVE-ONLY (poll0 exit=0 03:51:48Z), #286 KHÔNG PASS FINAL-trên-quan-sát, #285 FAIL/STALL FINAL.
- Nguyên nhân reboot: CHƯA XÁC MINH ĐƯỢC từ phía T4.

## §2. Poller

- Poller khởi 02:37:18Z (gate CLEAR `|| exit 1` cùng lệnh clone kit + khởi; monitor khởi riêng ~02:37Z sau gate CLEAR), deadline 04:12Z, phase-split 02:45:51Z; chết theo reboot 03:25:31Z, resume 03:26:31Z (POLL_RESUME=65, i2). Tổng **120 poll** (#1–#65 trên #286 khả năng, #66–#120 trên #287 khả năng), thoát có verdict exit 11 ở deadline sau 1 attempt nhiễm tải + retry không mở lại gate.
- RAMavail 210–2.296 MB toàn đợt; decode-flag=1 ở 85 poll (#8–#11 + #13–#93 theo checkpoint, gồm khe marker stale qua reboot); t5flag chưa có suốt 120/120; gate0 đạt 27 poll (#94–#120, T4-check-only), không đạt 93 poll đầu.
- Checkpoint: `~/.cache/vcut-t4-checkpoints/round289-t4-log-checkpoint.log` 106.654 B, md5 `0a42581c…`; poll-t4.log 34.951 B / `a6828469…`; chain-t4.log 54.042 B; decode-windows-289.txt trích 2 khung DECODE theo poll (02:42:38–02:45:40Z và 03:26:31–03:47:37Z — khung poll thô, mốc chính xác theo P3 §13 ở §6).
- Kit clone từ round288-t4 (sed 288→289, fallback T56 288; deadline 04:12Z 13/12, phase-split 02:45:51Z, monitor END 04:22Z; check-files setup ĐẠT 02:37Z trước poller, preview.tsx 412344ed khớp tree-md5.txt; sửa tay t4-attempt-inner/check-classb còn sót round288 → round289 trước khi khởi). **Vá race-284 giữ nguyên (sau run-analyzers ngủ 15 s + wait_markers_clear trước eval/retry) — đã thực thi sau attempt1, không race.** Gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` (kèm gate289.sh 6 marker lúc setup) trước clone kit + khởi poller/monitor + resume sau reboot + quét DECODE/W1 + viết LIMITS này (CLEAR mọi lần; resume 03:26Z /tmp đã wipe nên CLEAR, marker hidden stale của DECODE còn — poller tự đệm log, stderr /dev/null).

## §3. Attempt — 1/3, nhiễm tải lớp B, không lượt hợp lệ

- Attempt1-f2190a67 mở ở poll #94 03:47:37Z (gate0 T4-check-only + gateA đủ, check-files ĐẠT), marker W1 đặt 03:47:37Z, 20/20 pass xong 03:49:25Z, attempt-done 03:51:25Z, analyzer xong ~03:52:21Z, poller đánh giá 03:52:36Z: **20/20 NHƯNG LỚP B VI PHẠM — lượt nhiễm tải, KHÔNG dùng verdict** (B2 load1_max=4,26 > 4; B1 load5 cuối 1,81 ĐẠT, B3 không reboot ĐẠT, B4 apt/dpkg delta=0 ĐẠT, B5 RAM_min 892 MB ĐẠT).
- Số đo attempt (chỉ ghi nhận, không verdict): tickCost median 73,0 ms (n=480, p90 103,1, max 178), hậu flip+2000 ms median 70,0 ms (n=355) — trên bar 60 ms trong điều kiện nhiễm tải; (c2)=0, không seq coverage; labellag/lag5/P3' không có occurrence mới.
- Retry: poll #95–#120 (03:52:37–04:11:59Z) gate không mở lại (lock t56-round289 rồi t8-round289, blockers 1–7, load5 1,13–7,86, RAM có poll <1024 MB) → hết hạn 04:12Z exit 11. Ngân sách còn 2 attempt không dùng được vì hết thời gian.
- Đề xuất: chuỗi 0-valid 22 → 23 (parent quyết); bar tickCost GIỮ 60 ms. Không kết luận hồi quy/cải thiện tickCost từ attempt nhiễm tải.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN ((c2)=0 attempt1). Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 1 cửa thật, ứng viên vi phạm T56 (tự báo) + P2

- Cửa W1 [03:47:37Z, ~03:51:25Z]: marker 3 đường đặt lúc attempt mở, gỡ khi attempt kết thúc (attempt-done 03:51:25Z); T9 marker-watch PRESENT 03:47:49–03:51:09Z (11 poll), CLEAR từ 03:51:29Z; b2watch suppressed +27 (first 03:48:53Z, last 03:49:55Z), **tổng suppressed 152 → 179** (T9-289 §2/§7, khớp phía T4: 1 cửa thật).
- Quét W1 của T4 (trong lần quét §6): repo-1 mtime=0; hidden mtime=16/birth=16 = 11 file T4 của attempt (postboot gate0wait, ps-before/after, dpkg/apt before, marker, vite log, load-mid, run-webkit log, preview JSON, stop-sampler) + cooldown-t4 mtime + 4 file kit T56 (birth/mtime 03:47:58Z) + P2 render289-run.log birth 03:48:31Z (chỉ birth trong cửa, mtime 03:53:35Z sau cửa).
- T56 tự báo đúng sự kiện kit 03:47:58Z trong cửa W1 (gate chỉ kiểm /tmp, marker W1 lúc đó ở repo-1/hidden_files — T4 ghi nhận marker /tmp/W1-ACTIVE không từng được đặt bởi kit T4, chỉ 3 đường repo-1/hidden_files/round289-t4). P2 chưa nộp lúc T4 quét/nộp nên chưa có tự khai để đối chiếu.
- **T4 đề xuất: W1 đợt này CÓ vi phạm (sự kiện T56 tự báo; P2 render log là ứng viên thứ hai chờ tự khai/parent), chuỗi 0-vi-phạm 1 → 0 — parent quyết FINAL số F từng lane.**

## §6. DECODE — quét độc lập của T4

- Cửa DECODE (mốc P3-289 §13): S1 [02:42:12Z, 02:44:40Z] theo marker; G1 [02:44:40Z, 02:45:42Z] (62 s); D1 [02:45:42Z, 03:25:31Z] (39m49s, reboot cuối cửa); R1 [03:25:31Z, 03:31:16Z]; D2 [03:31:16Z, 03:47:33Z] (16m17s, GO 03:47:33Z, 5/5 att1 qua hai boot). Khung poll của T4 khớp thô: DECODE flag=1 poll #8–#11, flag=0 poll #12 (khe G1/đầu D1 theo poll), flag=1 lại từ poll #13 tới #93 (gồm R1 marker stale + D2), flag=0 poll #94 ngay sau GO.
- Quét `scan-windows-289-run.py` chạy 04:13:57–04:15:10Z (gate CLEAR `|| exit 1` trước khi ghi cửa sổ + output, sau GO, sau W1 đóng, sau khi poller thoát): 339.849 file mtime / 339.848 birth, rc=0, stderr rỗng. S1: repo-1=0, hidden mtime=0, birth=1 (P3 smoke log). G1: repo-1=0, mtime=2, birth=1 (toàn P3). D1: repo-1=0, mtime=4, birth=6 (toàn P3). R1: repo-1=0, mtime=8, birth=6 (P1/P4/T56/T9/P3 + T4 poll-t4.err.log mtime — chi tiết §0). D2: repo-1=0, mtime=8, birth=8 (toàn P3). W1: §5.
- Đối chiếu P3: khớp kết luận repo-1 0 file mọi cửa và tập ứng viên R1 (P3 đếm hợp 11 file R1, T4 báo riêng mtime/birth với birth cắt giây — cùng tập, chênh lệch chỉ cách đếm); S1/G1/D1/D2 toàn P3 khớp P3 §13.
- **Đề xuất: DECODE GIỮ 303 (0 F trong S1/G1/D1/D2, R1 reboot-gap caveat) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc ~04:15Z)

Đã có LIMITS: P3, T01, T1, T2, T5, T56, T7, T9 (8 lane; .done đã có: P3, T01, T1, T2, T5, T7). Chưa có: P1, P2, P4, T4 (file này), T8, T10. Số DECODE/boot trích từ P3-289; boot kiểm trực tiếp (`uptime -s` + boot_id lúc mở, resume, nộp); suppressed trích T9-289 §2/§7; POSTBOOT + tự báo W1 trích T56-289 §2/§7.

## §8. Chuỗi / neo

Yên #153: 1 attempt nhiễm tải lớp B (B2 load1_max 4,26), 0 lượt hợp lệ, P3' GIỮ 82, 0-valid đề xuất 22 → 23; bar tickCost GIỮ 60 (attempt median 73,0 ms không dùng verdict). W1 1 cửa thật, suppressed 152 → 179, ứng viên vi phạm T56 (tự báo) + P2 render log → chuỗi 0-vi-phạm đề xuất 1 → 0 (parent quyết). DECODE đề xuất GIỮ 303 (0 F S1/G1/D1/D2, R1 caveat, khớp P3). Preview.tsx 412344ed không đổi. Reboot giữa đợt 03:25:31Z (#286→#287 khả năng).

## §9. F tự báo

Ứng viên F-289-T4 cần parent xét: **poll-t4.err.log mtime 03:26:02Z trong R1** — stderr của poller instance đầu (khởi 02:37Z gate CLEAR) bị ghi khi poller chết theo reboot/resume hệ thống, không phải ghi tay của agent trong cửa đo (không probe nào đo trong R1, marker /tmp đã wipe); T4 đề xuất caveat reboot-gap như P3, parent quyết. Ngoài ra: kit tạo 02:37Z trước mọi marker (gate CLEAR `|| exit 1` trước mọi lần ghi của agent, gồm clone kit, khởi poller/monitor, resume 03:26Z với stderr /dev/null, quét 04:13:57Z, viết LIMITS này trong cùng lệnh sau gate-check); trong cửa DECODE poller không lưu snapshot blocker và log qua checkpoint ngoài cây quét — quét §6 xác nhận hidden trong S1/G1/D1/D2 chỉ có P3, không file T4 nào; check-only không chạy trong cửa DECODE (bỏ qua đúng quy trình, lần đầu chạy sau GO ở poll #94 cho exit=0). Marker W1 chỉ đặt ở 3 đường repo-1/hidden_files/round289-t4, không đặt /tmp/W1-ACTIVE — ghi nhận để parent cân khi phán sự kiện T56 (gate /tmp của T56 CLEAR thật lúc 03:47:58Z).

---
Batch stage: phase9-round289-t4.txt (LIMITS này + .done).
