# PHASE9 ROUND208 — T9 LIMITS (headroom / balloon / ENOSPC + auto-trigger + E-247)

- Luồng: T9-208 (nền: headroom/balloon/ENOSPC + auto-trigger + E-247). Đợt thứ 18 theo hướng mới (Editing Core — preview/render parity).
- Nguồn quyết duy nhất: aggregate đợt 207 THẬT docs/PHASE9_ROUND207_LIMITS.md (99.166 B, md5 ff28ed36ab97a8ecde3233acc1b870b1, §14.2 parent 25 quyết (a)–(s), SẠCH lần thứ mười một — kiểm trên đĩa lúc mở phiên). Aggregate 206 THẬT 76.523 B md5 843864a9; 205 THẬT 74.724 B md5 ba445baa; 204 THẬT 53.362 B md5 9e93a3cc. KHÔNG trích bản giả aggregate 204 (57.310 B, md5 140c0a53).
- Đợt 208 mở lượt cron 00:35 +07 29/11/2026 (run 219). Hạn cờ ~20:00Z, hạn cứng 20:35:51Z 28/11/2026.
- File đổi: `docs/PHASE9_ROUND208_T9_LIMITS.md` (file này). Stage: `phase9-round208-t9-headroom.txt` (1 entry / 1 đường dẫn / 1 file mới — xem §11).
- **REBOOT GIỮA PHIÊN 18:27:55Z — boot #141 kết thúc, boot mới `dca512b6` bắt đầu** (số hiệu chờ T01/T10 xác nhận — dự kiến #142; T01-208 survey lại). Mọi số dưới đây tách theo từng boot.

## §1. Headroom / ENOSPC

- **Headroom inotify (probe K8, cap 30.000): 4 lần đo, 2 boot — 0 / 0 / 2 / 2** (trần inotify **63.737 KHÔNG ĐỔI**). Headroom cuối phiên: 2.
  - open-208: 0 lúc 18:17:32Z (boot #141, boot+1h56m).
  - postboot-208: 0 lúc 18:32:47Z (boot mới, boot+4m52s — bắn tay ngay sau khi khởi động lại daemon sau reboot).
  - mid-208: **2 lúc 19:00:12Z** (boot mới; driver tự kiểm W1 — không defer, W1c đã đóng 18:59:29Z).
  - close-208: **2 lúc 19:50:15Z** (boot mới; driver tự kiểm W1 — không defer, W1 vắng).
- **Cửa sổ thoáng: KHÔNG QUAN SÁT ĐƯỢC ở cả 2 boot.** #141 (boot+61–92s ≈ 16:22:33–16:23:04Z) đã trôi qua trong lúc daemon T9-207 chết vì reboot đợt 207. Boot mới (boot+61–92s ≈ 18:28:56–18:29:27Z) trôi qua trong lúc daemon chết vì reboot đợt này (khởi động lại 18:30:10Z) — như #137/#139/#140 đợt 206, #141 đợt 207.
- **ENOSPC #141 ≥ 101 lúc đo cuối** (101 = 101 lúc mở 18:17:33Z; cả hai grep KHỚP). **Số cuối CHÍNH XÁC của #141 KHÔNG khôi phục được** (reboot 18:27:55Z xóa journal #141 — journal chỉ giữ boot hiện tại; `-b -1` không còn) — F-207-T9-4 tái diễn, xem F-208-T9-3. Ước tính theo nhịp (~0,89 dòng/phút) ≈ 110 lúc reboot — CHỈ LÀ ƯỚC TÍNH, không phải số đếm. Dòng đầu #141 16:23:38Z (boot+126s — từ đợt 207).
- **ENOSPC boot mới: 2 → 10 → 31 → 31** (2 lúc postboot 18:32:47Z → 10 lúc mid 19:00:12Z → 31 lúc close 19:50:15Z → **31 lúc pre-freeze 19:52:32Z**; cả hai grep KHỚP từng lần; nhịp postboot→mid ~0,29 dòng/phút, mid→close ~0,42 dòng/phút). Dòng đầu 18:30:51Z (boot+2m56s — muộn hơn #141 boot+126s, sớm hơn #140 boot+184s 8 giây).
- **Điểm "pre-freeze" MỚI theo quyết (l)-207:** đếm tay 31/31 lúc 19:52:32Z NGAY TRƯỚC khi đóng cờ — bằng số close (không tăng trong 2m17s). Điểm pre-freeze KHÔNG cứu được số cuối #141: reboot đánh vào GIỮA phiên (~10 phút sau điểm mở), không phải cuối phiên — bài học: pre-freeze chỉ bảo vệ đuôi cuối đợt, reboot giữa phiên vẫn mất số (xem F-208-T9-3).
- **Chuỗi đợt có lỗi thật 54 → 55 (ĐỀ XUẤT)** — cả 2 boot đợt này đều có lỗi ENOSPC thật (#141 ≥101, boot mới 31 và vẫn tăng).

## §2. E-247 (vẫn MỞ)

- **Boot #141: KHÔNG SẠCH — ĐÃ GHIM tại CEIL lúc 16:39:37Z trong đợt 207 (F-208-T9-2).** T8-207 LIMITS ghi "RAM balloon max 6.443.824 kB (100,0% trần)" lúc 16:39:37Z; T9-208 xác minh TRỰC TIẾP trên log thô của T8 (`~/workspace/repo-1/hidden_files/round207-t8/smoke/ram-207t8-webkit.log`, n=36 dòng): `16:39:37Z avail=446MB mem_used=7488MB balloon_kb=6443824 0.07 0.37 0.52`. Sampler T8 cadence 30 s, đọc CÙNG trường `/proc/meminfo` Balloon (xem run-webkit-207t8.sh). ĐÚNG 1 mẫu == CEIL trong toàn log (mẫu cao thứ hai 5.845.060). Mẫu T9-207 kẹp hai bên (cả hai sampler KHỚP): 16:38:52Z balloon 6.434.280 / avail 388.832; 16:39:52Z balloon 6.050.608 / avail 706.900. Avail tăng đơn điệu 389k → 457k (T8, 446 MB) → 707k — NHẤT QUÁN với balloon chạm CEIL rồi xả. **Kết luận: T9-207 với cadence 60 s đã BỎ LỠ đợt ghim thoáng qua này** — "0 CEIL / 25 mẫu" của T9-207 là giới hạn cadence, không phải bằng chứng boot sạch. Parent (h)-207 đã KHÔNG chấp nhận tính #141 là boot sạch 2/3 (phủ ngắn + balloon tăng); bằng chứng T8 nay cho lý do MẠNH HƠN: boot đã ghim thật. **#141 LOẠI KHỎI chuỗi sạch.**
- **Boot mới `dca512b6` (18:30:10–19:52:16Z): 0 CEIL / 83 mẫu chính + 83 mẫu live — 0 đợt ghim.** Balloon dao động 3.143.680–6.344.352 kB; **≥6,0M: 5 mẫu liên tiếp cuối phiên** (19:47:15 6.068.256 → 19:49:16 6.055.536 → 19:50:16 6.162.100 → 19:51:16 6.260.232 → 19:52:16 6.344.352); Balloon = 0: 0 lần. **Sàn 6.050.608 kB: 0 lần. Sag 6.247.216 kB: 0 lần** (balloon vượt sag giữa 2 mẫu 19:50:16 → 19:51:16, không quan sát đúng bằng sag).
- **Đỉnh balloon boot mới 6.344.352 kB (19:52:16Z) — chỉ thiếu 99.472 kB là chạm CEIL (98,46%) — và ĐANG TĂNG lúc đóng băng** (~+84k/phút trong 2 phút cuối). Cùng mẫu đó RAM avail min toàn đợt 451.940 kB. Mẫu hình Y HỆT #141 đợt 207 (đỉnh 99,85% CEIL, tăng lúc đóng băng) — áp chuẩn (h)-207: **ĐỀ XUẤT KHÔNG TÍNH boot mới là boot sạch 1/3 ở đợt này** (parent quyết); T9-209 theo dõi tiếp boot này với phủ dài hơn và đánh giá lại. Nếu boot ghim ngay sau khi T9 đóng băng, số 0 CEIL đợt này vẫn đứng nhưng boot vẫn không sạch.
- **Chuỗi không-pin: ĐỀ XUẤT GIỮ 1** (#139 tính 1/3 theo (h)-205; #141 ghim nên đứt chuỗi; boot mới chưa được tính). **E-247 VẪN MỞ** cho tới khi đủ 3 boot (boot mới nếu được tính sau sẽ là 1/3 của chuỗi MỚI sau khi #141 đứt).
- **Sàn GIỮ 6, sag GIỮ 9** (0 lần mỗi loại đợt này, cả hai sampler, cả hai boot).

## §3. Birefnet / auto-trigger

- **Birefnet: 0 lần chạy — lần thứ 60 liên tiếp.** Guard: 0 mẫu ≥ guard 6.291.456 kB (max avail 3.380.140 kB live / 3.379.120 kB chính — đều trên boot mới; #141 max 2.348.040 kB live / 2.035.468 kB chính).
- **Auto-trigger: LIVE 92 mẫu đợt này, tất cả `trigger=watch consec=0`, 0 FIRE.** Tổng live từ 03:14Z 25/11: **2.328 mẫu (2.236 + 92), 0 FIRE.** Không có file birefnet-trigger.log (0 sự kiện). 0 WOULD-FIRE / 0 DEFER / 0 MISSED-WINDOW. Live chạy suốt 3 cửa sổ T4, 0 FIRE trong W1a/W1b/W1c. Lần FIRE thật đầu tiên vẫn chưa verify end-to-end (điểm yếu (b) đợt 147).
- Live sampler khởi động đầu THIẾU `--round-dir` nên exit lỗi usage (F-208-T9-1); khởi động lại với `--round-dir autotrigger-live` thành công ngay, .out: "sampler-autotrigger start dry_run=False guard=6291456 consec=2". Mất ~35 s mẫu live đầu (chính 18:20:01Z → live 18:20:36Z); hai sampler lệch pha ~35 s đầu phiên, đồng bộ ~1 s sau khi khởi động lại vì reboot. Sau reboot, live khởi động lại 18:30:10Z cùng sampler chính, đồng bộ từng mẫu.
- Kiểm lại trước khởi động live: clip1.mp4 104.028 B md5 5dfbd51551392d2a6773d61b7087409b; bgremove.py 23.500 B md5 1221edd13d6560c76735cda4d048e8f9; birefnet-general.onnx 972.666.916 B; u2net.onnx 175.997.641 B — đều KHỚP T9-189..207. Code sampler-autotrigger.py / probe-once.py / sampler.sh / b2watch.sh KHÔNG ĐỔI so với đợt 207 (md5 IDENTICAL). GUARD_KB=6291456, CONSEC_NEEDED=2, LOAD1_MAX=4.0.

## §4. RAM (sampler chính + live)

- **92 mẫu chính + 92 mẫu live, 18:20:01–19:52:16Z, 2 boot.** Gap lớn nhất 128 s (chính) / 94 s (live): 18:28:02Z (#141) → 18:30:10Z (boot mới) / 18:28:37Z → 18:30:11Z — gap reboot, đã giải thích (F-208-T9-3); ngoài ra không có gap >61 s.
- **Boot #141:** n=9+9. Min **646.400 kB** (chính) / 846.660 kB (live); max 2.035.468 / 2.348.040 kB; mean 1.325.760 / 1.461.637 kB. Gate A (≥1.048.576 kB) 4/9 / 7/9. Load1 max 12,82 / 13,38. RAM <512.000 kB: 0 mẫu. RAM <300.000 kB: 0 mẫu.
- **Boot mới:** n=83+83. Min **451.940 kB** (chính, 19:52:16Z) / **450.628 kB** (live, 19:52:11Z) — **KHÔNG phá kỷ lục thấp nhất 325.284 kB** (đợt 204). Max 3.379.120 / 3.380.140 kB; mean 1.579.662 / 1.582.728 kB. Gate A 60/83 / 59/83. Load1 max 7,73 / 8,05. RAM <512.000 kB: 2 mẫu (19:51–19:52Z — cùng đợt balloon vọt cuối phiên). RAM <300.000 kB: 0 mẫu.
- **Toàn đợt:** min 450.628 kB (live); max 3.380.140 kB (live); gateA 64/92 (chính) / 66/92 (live); load1 <4,0: 79/92 (chính) / 78/92 (live); load1 max 12,82 / 13,38.
- RAM balloon T8 / các số khác thuộc T8 — không trích.

## §5. B2 (spike load1 ≥ 3,0 — b2watch, cadence 2 s)

- **277 spike THẬT** (93 trên #141 + 184 trên boot mới; 18:20:01–19:28:16Z — 0 spike sau 19:28:16Z tới lúc đóng băng). Load1 max (watcher) 13,65. Top comm: MainThread 87, WebKitWebProces 66, hatch 29, apt-get 29, chrome 26, find 22, dpkg 5, ffmpeg 5, privsep-test-fu 2, npm 2, python3 1, deb-systemd-hel 1, dpkg-preconfigu 1, pgrep 1. `ps` vẫn top: 0 lần (lọc F-198-T9-5 đứng).
- **W1a 23 / W1b 21 / W1c 0 spike — KHỚP T4 từng số** (windows.md + T4.done: B2 dữ kiện #20). Max theo cửa (b2watch): 5,02 @18:43:43Z / 5,50 @18:50:43Z / — (0 spike). Sampler T9 (cadence 60 s) theo cửa: chính 3,70 / 3,89 / 1,43; live 3,70 / 4,14 / 1,38.
- **F-208-T9-5:** số "Sampler load1_max" 5,02 / 5,50 trong windows.md T4 KHÔNG phải số sampler T9 — đó là max của **b2watch** (cadence 2 s). Sampler T9 (cadence 60 s) theo cửa: chính 3,70 / 3,89 / 1,43; live 3,70 / 4,14 / 1,38. W1c 1,43 thì KHỚP sampler (b2watch 0 spike nên T4 lấy số sampler). T10 không trích 5,02/5,50 thành số T9 (cùng lớp F-206-T9-5/F-207-T9-5 — T4 lặp lại lỗi nhãn đợt thứ ba liên tiếp).
- **W1c là cửa B2 sạch đầu tiên kể từ att3 #74** (0 spike — T4.done; T9 xác nhận độc lập từ b2-spikes-FROZEN.log) — nhưng attempt vẫn KHÔNG hợp lệ vì tickCost (xem §6).

## §6. Yên #76 / live-check #27 — đối chiếu với T4-208

- **Yên #76: 0/3 hợp lệ — KHÔNG CÓ LƯỢT HỢP LỆ** (T4.done 19:16Z + windows.md; T9 xác nhận độc lập qua B2 + sampler: W1a B1 ĐẠT + B2 VI PHẠM + tickCost median 77,0 ms (att1 17/20 WEDGED, probe_exit=2); W1b B1 ĐẠT + B2 VI PHẠM + 79,0 ms (20/20); W1c B1–B5 ĐẠT 5/5 NHƯNG tickCost median 80,0 ms > 60 (cổng F-146-T4-1, 20/20)). **Đợt thứ 4 liên tiếp 0 lượt hợp lệ** (#73 → #74 → #75 → #76). Đề xuất chuỗi yên hợp lệ **GIỮ 0**.
- **Live-check #27: KHÔNG ĐẠT (T4.done)** — 0 cửa sổ hợp lệ. T9 xác nhận: 0 FIRE auto-trigger trong cả 3 cửa; B2 23/21/0 spike. Đề xuất chuỗi live **GIỮ 0**.
- Labellag (b): 0 occ cả 3 attempt (T4.done) — quan sát, không cộng chuỗi; chuỗi 0 occ GIỮ 0. (c2) quan sát: att1 0, att2 0, att3 [288] ĐÃ CÓ trong sổ (P3' ĐẠT 1/1 stall 7; P7 ĐÚNG) — distinct KHÔNG ĐỔI, occ 212/226 (theo T4.done).
- P3' cộng dồn KHÔNG ĐỔI, 57 lượt hợp lệ (T4.done).
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `ccaf93b2` trong cả 3 attempt (T4).

## §7. Chồng lấn W1 + vi phạm (đề xuất — parent phán ở (p))

- Kiểm kê theo mtime (phương pháp đợt 205/206/207, theo windows.md T4 + tự kiểm T9):
  - **W1a (18:42:14–18:45:23Z): 6 file — `round208-t56/harness-end.txt` 18:42:18Z + `round208-t56/harness-run-208-stdout.log` append (MONITOR-END 18:42:15Z) + `round208-t56/run-harness-208-resume.sh` 18:43:25Z + `round208-t2.done` 18:44:10Z (T2 viết cờ .done TRONG cửa sổ — F-208-T4-2) + `round208-t10/progress.md` 18:45:17Z (T10 — đúng giây inner-end) + b2-spikes.log append ×23 + sampler chính/live append (T9 daemon).** 0 file round207-* nào bị sửa trong W1a.
  - **W1b (18:49:03–18:52:53Z): 7 file — `round208-t56/chunk3.out` 18:49:05Z (kết quả chunk 61-90 PASS=30 — chunk 3 chạy TRƯỚC W1b, file kết quả ghi vào 2 s sau khi W1b mở) + `round208-t56/harness-resume-end.txt` 18:49:11Z + `round208-t56/harness-resume-start.txt` 18:49:11Z + `round208-t56/harness-resume-208-stdout.log` append + `round208-p3/watcher2.out` 18:49:30Z (P3 kiểm W1, thấy W1-ACTIVE đang mở — log kiểm tra tuân thủ) + `round208-p3/driver2.out` 18:52:27Z + `round208-p3/run-normal-after-w1.sh` 18:52:22Z (P3 TẠO script chờ W1 đóng rồi mới chạy watcher — file script được tạo TRONG W1b) + b2-spikes.log append ×21 + sampler chính/live append (T9 daemon).** 0 file round207-* nào bị sửa trong W1b.
  - **W1c (18:55:45–18:59:29Z): 2 file — `round208-t56/harness-resume4-end.txt` 18:55:45Z (đúng giây W1c mở — chunk 4 (91-120) chạy 18:53:54–18:55:39Z, TRƯỚC khi W1c mở, PASS 30/30; chỉ marker kết thúc resume rơi vào đúng giây mở cửa) + `round208-t56/harness-resume4-208-stdout.log` append (MONITOR-END 18:55:41Z — TRƯỚC W1c; chỉ mtime file rơi vào W1c) + `round208-p3/driver2.out` 18:57:57Z (P3 kiểm W1, thấy W1-ACTIVE đang mở — log kiểm tra tuân thủ) + b2-spikes.log append ×0 (0 spike) + sampler chính/live append (T9 daemon).** 0 file round207-* nào bị sửa trong W1c.
- **Đề xuất:**
  - **T2 — VI PHẠM NHẸ** (F-208-T4-2): ghi file `.done` trong W1a (18:44:10Z, 116 s sau khi cửa mở 18:42:14Z); T2 LIMITS 18:43:27Z, không kiểm windows.md trước khi ghi — lặp đúng mẫu F-207-T4-2 (P4 đợt 207): `.done` là file cờ kết quả, không phải log kiểm tra tuân thủ, và có thể chờ 2 phút sau W1c. Parent phán cuối.
  - **T9 — KHÔNG VI PHẠM:** append b2-spikes.log + sampler chính/live trong cả 3 W1 là daemon đo lường đứng, cùng mẫu đã phán 0 vi phạm ở (p)-204/(p)-205/(p)-206/(p)-207; đợt này T9 KHÔNG có file viết tay nào trong W1 (probe mở/postboot/mid/close + pre-freeze đều ngoài cửa sổ; baseline notes 18:33:24 — trước W1a) — sạch hơn đợt 207 (không lặp F-207-T9-2).
  - **T56 — KHÔNG VI PHẠM (đề xuất):** harness (A) chunk 3/4 DỪNG đúng luật vì gate mở/lock T4 giữ, không chạy chunk nào trong W1; `chunk3.out` 18:49:05Z chỉ là đuôi của việc chạy TRƯỚC W1b, rơi vào 2 s sau khi cửa mở (race, không phải cẩu thả — khác T2 viết giữa cửa sổ sau 116 s); các marker resume là bookkeeping, không có workload nặng nào chạy trong W1. Race 2 s ghi rõ để parent phán.
  - **T10 — KHÔNG VI PHẠM (đề xuất):** `progress.md` 18:45:17Z đúng giây inner-end — probe đo đã xong; cùng lớp thời gian với log đóng cửa sổ của chính T4 đợt 207 (đã phán KHÔNG VI PHẠM ở (p)-207). Parent phán.
  - **P3 — KHÔNG VI PHẠM cho watcher2.out/driver2.out** (log kiểm tra tuân thủ W1, cùng lớp với w1-check-mid.log của T9 đợt 207 — đã phán KHÔNG VI PHẠM ở (p)-207); **`run-normal-after-w1.sh` TẠO TRONG W1b (18:52:22Z) ghi nhận riêng:** stub script nhỏ (chỉ chạy SAU khi W1 đóng, không thực thi trong W1, không tải đo) — đề xuất KHÔNG VI PHẠM, nhưng P3 là actor đã biết W1 đang mở (kiểm 18:49:30Z + 18:52:27Z) mà vẫn tạo file trong cửa sổ; parent phán có tính là vi phạm nhẹ không.
  - **T4 — KHÔNG VI PHẠM** (không có file T4 nào trong cửa sổ; windows.md cập nhật SAU khi cửa đóng).
  - Các luồng còn lại (P1/P2/T01/T5/T7/T8): tự báo 0 vi phạm; T9 chưa kiểm độc lập đầy đủ trong lượt này (thời gian dồn cho reboot) — T10 đối chiếu thêm trước khi phán.
  - **Chuỗi 0 vi phạm GIỮ 0 nếu parent chấp nhận T2 vi phạm (đã về 0 từ đợt 207); → 1 nếu parent bác T2 vi phạm** (đợt đầu tiên sạch kể từ khi đứt ở 207).

## §8. Findings T9 đợt 208

- **F-208-T9-1:** Live sampler khởi động đầu THIẾU `--round-dir` (tham số bắt buộc của script; .out đợt 207 không ghi lại lệnh khởi động đầy đủ nên đợt này lặp lỗi). Khởi động lại với `--round-dir autotrigger-live` thành công ngay. Mất ~35 s mẫu live đầu; hai sampler lệch pha ~35 s đầu phiên (đồng bộ ~1 s sau khi khởi động lại vì reboot). Bài học: ghi đầy đủ lệnh khởi động live vào baseline notes (đã làm đợt này).
- **F-208-T9-2:** #141 ĐÃ GHIM tại CEIL 16:39:37Z trong đợt 207 — xác minh từ log thô T8 (xem §2). T9-207 cadence 60 s bỏ lỡ đợt ghim thoáng qua; "0 CEIL / 25 mẫu" không phải bằng chứng boot sạch. Đề xuất "tính #141 là boot sạch 2/3" của T9-207 là SAI — parent (h)-207 đã không chấp nhận (với lý do khác); bằng chứng T8 củng cố quyết đó. Hệ quả: #141 loại khỏi chuỗi sạch; E-247 vẫn mở; chuỗi không-pin GIỮ 1. Lưu ý đường dẫn bằng chứng: T8 làm việc ở `~/workspace/repo-1/hidden_files/round207-t8/` (KHÔNG phải goals hidden_files như LIMITS T8 §E (q) ghi) — T10 lưu ý khi trích bằng chứng T8.
- **F-208-T9-3:** REBOOT 18:27:55Z giết cả 4 daemon T9 + sleep chờ mid (SIGTERM ~18:29:12Z); daemon khởi động lại 18:30:10Z bằng setsid (pids 2621–2624). Sampler gap: main 128 s / live 94 s (gap reboot). ENOSPC #141 số cuối mất (≥101). Điểm pre-freeze (l)-207 chỉ bảo vệ đuôi cuối đợt — reboot giữa phiên vẫn mất số. Bài học: daemon T9 chạy bằng setsid ngay từ đầu (đã áp dụng đợt này cho lần khởi động đầu 18:20Z — nhưng reboot giết cả setsid vì reboot giết toàn bộ cell, không phải process group; setsid chỉ chống kill theo nhóm, không chống reboot — xem F-207-T9-1).
- **F-208-T9-4:** Handover chồng lấn ~40–77 s sau reboot: sampler cũ vẫn ghi boot_id CŨ sau btime mới (main 18:28:02Z = btime+7s; live 18:28:37Z = btime+42s; sleep SIGTERM ~btime+77s). Phù hợp với cell cũ lingering sau khi cell mới boot (handover host-side), KHÔNG phải cutover tức thì. Giao T7/T56 đối chiếu (run 219 có requeue quanh 18:27:55–18:29Z không; F-207-T9-6 vẫn mở — balloon xả trước reboot #141).
- **F-208-T9-5:** Số "Sampler load1_max" 5,02/5,50 của T4 là max b2watch, không phải sampler (xem §5). T10 không trích thành số T9. T4 lặp lỗi nhãn đợt thứ ba liên tiếp (F-206-T9-5 → F-207-T9-5 → F-208-T9-5).
- **F-208-T9-6:** Headroom 2 ở mid + close — lần đầu khác 0 trong các đợt gần đây (207: 0/0/0/0). KHÔNG phải hồi phục: chỉ 2/30.000 cap, trần không đổi 63.737, ENOSPC vẫn tăng cả 2 boot. Không đọc là headroom trở lại.
- **F-208-T9-7:** W1c là cửa B2 sạch đầu tiên kể từ att3 #74 (0 spike) — nhưng attempt vẫn KHÔNG hợp lệ vì tickCost 80,0 ms. B2-sạch ≠ lượt hợp lệ; chẩn đoán F-205-T4-1 (chậm nội tại renderer + cell 1,5 CPU) vẫn đứng.

## §9. Timeline phiên T9-208 (giờ UTC)

- 18:14:41Z spawn (task); 18:17:32Z open probe headroom 0; 18:17:33Z ENOSPC mở #141 = 101/101; W1 kiểm lúc mở: cả hai đường vắng.
- 18:20:01Z daemon khởi động (setsid; sampler pid 270746, live pid 275714 sau restart --round-dir 18:20:36Z, b2watch pid 270748, driver pid 270749); mẫu đầu chính 18:20:01Z (avail 983.712, balloon 4.810.164, load1 12,26).
- **18:27:55Z REBOOT** (btime boot mới; journal first 18:28:14Z). 18:28:02Z mẫu cuối #141 (chính); 18:28:37Z (live). ~18:29:12Z sleep SIGTERM, daemon chết.
- 18:30:10Z khởi động lại daemon (setsid, pids 2621–2624), mẫu đầu boot mới cả hai sampler (boot+2m15s/2m16s).
- 18:32:47Z postboot probe tay: headroom 0; ENOSPC boot mới = 2/2.
- 18:42:14–18:45:23Z W1a; 18:49:03–18:52:53Z W1b; 18:55:45–18:59:29Z W1c (T4).
- 19:00:12Z mid probe (driver, không defer): headroom 2, ENOSPC boot mới = 10/10. 19:50:15Z close probe (driver, không defer): headroom 2, ENOSPC = 31/31; driver done.
- 19:52:32Z pre-freeze ENOSPC: 31/31. 19:52:xxZ đóng băng log (92/92/3878 dòng); kill daemon; phân tích; viết LIMITS.

## §10. Caveat

- W1-ACTIVE — quy tắc đứng từ (p)-204: kiểm CẢ HAI đường (`repo-1/W1-ACTIVE` VÀ `hidden_files/round208-t4/W1-ACTIVE`) trước mọi việc nặng. Đường đúng đợt này vẫn là `hidden_files/round208-t4/`.
- Số hiệu boot mới (`dca512b6`, btime 18:27:55Z) là ỨNG VIÊN #142, chờ T01/T10 xác nhận; marker 90 là gốc (theo (e)-207).
- E-247: boot mới đề xuất KHÔNG TÍNH là boot sạch 1/3 ở đợt này (xem §2) — parent quyết; T9-209 theo dõi tiếp.
- ENOSPC #141 chốt "≥101", không có số cuối chính xác (F-208-T9-3).
- T2 vi phạm nhẹ là ĐỀ XUẤT (F-208-T4-2) — parent phán cuối ở (p); chuỗi 0 vi phạm theo đó.
- Số "Sampler load1_max" 5,02/5,50 của T4 là max b2watch (F-208-T9-5).
- Headroom 2 không phải hồi phục (F-208-T9-6).
- T56 chưa thấy dữ kiện boot mới trong lượt này ngoài windows.md (POSTBOOT #142 CÓ theo T4.done — T10 đối chiếu thêm nếu T56 bổ sung watcher boot mới).

## §11. Kích thước LIMITS vs trần push + file stage

- **Trần push: 37.768 B/file.** LIMITS này: kiểm trên đĩa sau khi ghi (xem .done).
- Stage: `phase9-round208-t9-headroom.txt` — 1 entry / 1 đường dẫn / 1 file mới (`docs/PHASE9_ROUND208_T9_LIMITS.md`).
