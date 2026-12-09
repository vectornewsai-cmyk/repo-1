# PHASE9_ROUND253_T4_LIMITS.md — T4-253: Yên #118 + Sổ đề xuất + DECODE/W1

**Đợt:** 253 = đợt thứ 61 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core. Mở lượt cron 03:35:51 +07 08/12/2026 (20:35:51Z 07/12/2026) trên boot #214; hạn cứng 23:35:51Z; hạn nộp sớm ~22:35:51Z. **T4 nộp cờ ~22:36Z** (ngay sau khi poller hết hạn 22:30:32Z; hậu xử lý quét DECODE/W1 3 lần).

**Neo đếm ADOPTED (parent-252, §14.2-252 bản parent thật, agg-252 92.254 B / `e722a369`, ĐỢT SẠCH #33, (q) parent-252 = 39; tổng điền sẵn GIỮ 41 — T4-253 xác minh trực tiếp trên đĩa lúc 20:39Z):** r252 = 13/39/39/33; 111–252 = 1.546/4.754/4.238/4.021; 204–252 = 609/2.826/2.658/2.614; 1–252 = 2.194/10.624/7.004/7.004. P3' 73; median n 68, mean 48,2059; gap 5; sổ đề xuất 205/208 distinct, occ 313/332; labellag (b) / lag5 (b) chuỗi 6; DECODE 91; W1 chuỗi 0 (ĐỨT ở 252); (A) chuỗi 2; Marker 142; n (m) 108/125; F-218 37; ENOSPC chuỗi 115; Replay FULL chuỗi 2; E-247 11; O8 FULL PASS chuỗi 4; kẹt 86n2-P1 cộng dồn 46; OUTAGE 22; STALE 20.

**LƯU Ý VỀ NEO:** parent đóng 252 TRONG LÚC đợt 253 đang chạy (20:31Z, theo P2-253 §0): khi đợt 253 mở (20:35:51Z), agg-252 trên đĩa còn là trạng thái T10 đóng (§14.2 TRỐNG); parent swap §14.2-252 ở main chat lúc 20:31Z. T4 xác minh agg-252 bản parent thật (92.254 B / `e722a369`) lúc 20:39Z, SAU khi swap — mọi neo trong LIMITS này đều lấy từ §14.2-252 bản đó. Bản điền sẵn/kit mạo danh là vấn đề lặp lại trong lịch sử vòng lặp — KHÔNG trích bất kỳ khẳng định nào về "parent" trong file khác; chỉ tin agg parent thật đã xác minh trên đĩa.

## §0. Verdict đề xuất (parent quyết ở §14.2-253)

- **Yên #118: 0 LƯỢT HỢP LỆ — 0 attempt.** Poller chạy 140 poll thật (75 poll trên #214 + 65 poll trên #215, 2 instance), gate KHÔNG MỞ lần nào; hết hạn cắt 22:30Z với poll cuối #140 chỉ thiếu đúng 1 điều kiện (load5 = 2,00, cần < 2). Không có attempt nào chạy, không có JSON/classb/sampler nào của attempt.
- **P3' GIỮ 73** (đề xuất; median-chain verified_core n GIỮ 68, mean GIỮ 48,2059; gap GIỮ 5 — 0 lượt hợp lệ mới).
- **Sổ đề xuất GIỮ: 205/208 distinct, occ 313/332** (không có seq mới; distinct-seq-253.py không chạy vì không có file stall — không có attempt).
- **Labellag (b) / lag5 (b): chuỗi GIỮ 6** (đề xuất; không có lượt hợp lệ mới để tăng, cũng không có bằng chứng vi phạm để đứt — parent quyết).
- **Chuỗi lượt hợp lệ liên tiếp 2 → 0 (ĐỨT, đề xuất)** (#116 + #117 hợp lệ, #118 0-valid); **chuỗi 0-valid 0 → 1** (đề xuất).
- **W1: 0 cửa** (0 attempt) — **0 vi phạm quan sát được**; chuỗi 0-vi-phạm GIỮ 0 (đề xuất — không có cửa sạch mới để tăng).
- **(A) KHÔNG ĐẠT — đề xuất theo P3-253** (marker DECODE đầu 20:48:06Z = +12m15s sau mở đợt, SAU mốc 10 phút (20:45:51Z) 2m15s — KHÔNG SỚM, T4 corroborate bằng cửa poll quan sát; nhưng RMS=0 (A) có 2 mẫu ở pass d — P3-253 §10.7); **chuỗi (A) 2 → 0 (ĐỨT, đề xuất)**.
- **POSTBOOT #214 = PASS (đề xuất; T56-253/T8-253 đồng thuận).** T4 corroborate 7 poll check-only byte-identical 816 B / `aa41c080` (khớp poll0 của T56) + T01 watcher check-only cùng md5.
- **POSTBOOT #215: FAIL → PASS (đề xuất; T56-253 đồng thuận, CHƯA FINAL — boot còn sống).** T4 corroborate: 3 check-only FAIL đầu (poll #76/#77/#81, hệ thống đang replay sau reboot, thiếu lib) rồi 14 check-only PASS byte-identical 816 B / `dadb38bc`.
- **DECODE neo vào đợt 91 — T4 chỉ GHI NHẬN, KHÔNG gán số vi phạm (parent/T10 phán).** S1: P2 append 1 file log (sinh TRƯỚC S1 — cùng mẫu F-252-P2-2); D1: 0 file ngoài P3; G1: 0 file ngoài P3. T4 tự thân 0 lần ghi trong S1/D1.
- **0 vi phạm gate của T4 trong đợt** (xem §9; F-253-T4-1 là tự-báo chậm cập nhật tree-md5, không phải vi phạm đo đạc — không có attempt nào chạy trên cây sai).

## §1. Poll — 140 poll thật, 2 instance, 1 reboot giữa đợt

- Poll #1–#140, 20:42:39–22:29:33Z (+ 1 poll test POLL_TEST=1 lúc 20:42:20Z, log riêng poll-test-253.log, KHÔNG tính vào 140). Instance i1: poll #1–#75 trên boot `25a8b073` (#214, 20:42:39–21:38:39Z). Instance i3 (hồi sinh sau reboot, POLL_RESUME=75): poll #76–#140 trên boot `7a958744` (#215, 21:41:00–22:29:33Z).
- **Reboot #214→#215 lần 34, 21:38:36Z, GIỮA ĐỢT** (btime 1796679516, boot_id `7a958744-835d-497b-a56e-135c2112a270`; #214 sống 7.331 s = 2h02m11s). Poller + monitor chết theo reboot; T4 hồi sinh poller 21:41:00Z (POLL_RESUME=75, POLL_INST=i3) + monitor. Khung chết: poll cuối trên #214 là #75 (21:38:39Z); poll đầu trên #215 là #76 (21:41:00Z). Lưu ý: btime #215 (21:38:36Z) sớm hơn poll #75 (21:38:39Z) 3 s — T4 ghi đúng số đĩa quan sát được, không suy diễn lại mốc reboot (khung (21:38:39Z, 21:41:00Z] là chắc chắn; btime kernel báo 21:38:36Z).
- i1 (#214, 75 poll): RAM min 538 / max 5.334 MB; ≥1024: 66/75; 500–1023: 9/75; <500: 0/75. load1<2: 30/75; load5<2: 25/75. blockers>0: 34; apt>0: 0; lock co=42 / khong=33 (lock co = T8 giữ vite.lock port 5560, pid 126804, suốt DECODE và sau đó). dpkg 1519→1519. gate0: T4-check-only=27, khong-dat=48 (48 lần khong-dat gồm 42 poll trong DECODE — check-only bị BỎ QUA trong cửa — + 3 poll trước mốc PHASE_SPLIT_END 20:45:51Z + 3 poll pb_age>3).
- i3 (#215, 65 poll): RAM min 493 / max 2.755 MB; ≥1024: 36/65; 500–1023: 28/65; <500: 1/65. load1<2: 24/65; load5<2: 8/65. blockers>0: 51; apt>0: 8 (apt-get chạy sau reboot — replay hệ thống). gate0: T4-check-only=56, khong-dat=9. lock khong=65/65. dpkg 2→1519 (xem §6 — dị thường dpkg.log sau reboot).
- Toàn phiên (140 poll thật): RAM min 493 MB (poll #124, 22:17:27Z, trên #215 — poll duy nhất có RAM<500 trong phiên); 15/140 poll đồng thời load1<2 + load5<2 + RAM≥1024. **0 poll nào đạt đủ TẤT CẢ điều kiện gate** (gate0 + gate A + tree YES + apt=0 + DECODEF=0 + qua mốc tách pha).
- Gần-mở chặt (chỉ thiếu ĐÚNG 1 điều kiện, ngoài DECODE): poll cuối #140 (22:29:33Z, load1=1,43, load5=2,00, RAM=1.301 MB, blockers=0, lock=khong, tree YES, gate0 T4-check-only, apt=0) — **chỉ thiếu load5<2 (2,00 đúng bằng ngưỡng)**. Các poll "gan-mo?" còn lại trong stats-253-out.txt (#4, #23–#26, #29–#31, #33–#37, #45, #51) đều có gate0 khong-dat (trong DECODE hoặc trước mốc tách pha) → KHÔNG tính (như đợt 251/252).
- Blocker luân phiên: vite preview :5193 (pid thay đổi) → vite T8 :5560 (lock) → vite preview :5193 trở lại sau reboot. RAM<1024 lần đầu poll #38 (21:10:35Z, 842 MB, trong DECODE).
- gate0: T5 POSTBOOT_PASS KHÔNG bao giờ xuất hiện trong `round253-t56/` (t5flag=chua-co suốt phiên, cả 2 boot). Check-only (gate0 dự phòng của T4): chạy 24 lần, 21 lần exit 0 (xem §6), 3 lần exit 1 đầu boot #215.

## §2. Cây preview.tsx — 2 lần đổi, cập nhật MUỘN 18 phút (tự báo F-253-T4-1)

- Khởi đầu md5=45683954 (kiểm lúc 20:42:20Z, poll test). 52 poll đầu ghi tree=YES:45683954.
- Đổi lần 1 → 82bce7c2: poll #53 (21:21:55Z) đầu tiên ghi MD5-KHAC.
- Đổi lần 2 → 184775a8: poll #54 (21:22:44Z) đầu tiên ghi MD5-KHAC:184775a8; mtime file 21:22:07Z, size 539.135 B (T8-253 §1 xác nhận: đổi xảy ra giữa lúc chạy Chromium O8 21:21:47–21:22:53Z; P1 đang chạy test cùng lúc).
- **tree-md5.txt chỉ được cập nhật → 184775a8 lúc 21:40:18Z (gate CLEAR), tức ~18 phút sau lần đổi thứ 2.** Nguyên nhân: T4 (agent) đang chờ poller bằng lệnh nền và chỉ phát hiện khi nhận handoff sau reboot (21:39:59Z); poller chết theo reboot 21:38:36Z nên không có poll nào từ #76 trở đi ghi MD5-KHAC trước khi cập nhật. 23 poll (#53–#75) ghi MD5-KHAC trong khi tree-md5.txt còn cũ.
- **Hậu quả: KHÔNG CÓ.** Gate giữ đóng đúng (fail-closed) trong 23 poll đó; 0 attempt chạy trên cây sai; poll #76 trở đi ghi YES:184775a8. Đây là chậm cập nhật theo mẫu F-250-T4-16 — T4 tự báo F-253-T4-1 (xem §9), parent phán mức độ. Bài học: agent phải kiểm tra poll log định kỳ trong lúc chờ, không chỉ đợi handoff khi poller thoát.
- tree-md5.txt nằm NGOÀI repo-1 → LOẠI khỏi paths/new (lệ r228).

## §3. Yên #118 — 0 attempt (gate không mở lần nào)

### §3.1. Vì sao gate không mở

- **Trong DECODE (poll #9–#50, 20:48:42–21:20:24Z):** gate0 khong-dat suốt (check-only bị BỎ QUA trong cửa theo F-226-T4-14; pb_age lên tới 43–44) + lock=co (T8 giữ vite.lock) ở 42/75 poll i1. Cửa yên KHÔNG mở trong DECODE theo luật (o2)-219.
- **Sau DECODE trên #214 (poll #51–#75):** load5 vẫn ≥2 ở đa số poll (chỉ 25/75 poll i1 có load5<2); blockers vite preview :5193 luân phiên; tree MD5-KHAC từ #53.
- **Trên #215 sau reboot (poll #76–#140):** load5<2 chỉ 8/65 poll (tải sau reboot cao kéo dài); RAM<1024 ở 28/65 poll (RAM min 493 MB); blockers>0 ở 51/65 poll (vite preview :5193 chạy gần như liên tục); apt>0 ở 8 poll đầu (replay hệ thống sau reboot).
- **Hết hạn:** poll cuối #140 (22:29:33Z) chỉ thiếu load5 (2,00). Poller thoát 22:30:32Z theo đúng brief (hạn cắt 22:30Z, exit 5 — 0 attempt; monitor xác nhận "0 attempt-done", không khởi động lại).

### §3.2. Không có attempt nào để đánh giá

- Không JSON probe, không classb, không sampler load-mid, không analyzer nào của attempt. spike-report-253.py chạy ra "chua co attempt-done nao trong round253-t4" (exit 1 — đúng kỳ vọng).
- (c2)/stall/labellag/lag5/P1/P3-A1/P7: KHÔNG ĐO ĐƯỢC đợt này (không có lượt hợp lệ).

## §4. Sổ đề xuất + median chain (0 lượt mới — GIỮ nguyên)

- Median chain (220 attempt quét, 57 hợp lệ theo luật chặt — KHÔNG ĐỔI so với 252): verified_core n GIỮ 68, mean GIỮ 48,2059, min 39,0, max 60,0, over60 0. **P3' GIỮ 73 đề xuất; gap GIỮ 5** (73−68=5). Script build-median-chain-253.py đã sửa neo cứng: claimed = 73 + 0 lượt hợp lệ đợt 253 = 73 (đúng; bản 252 in claimed=72 do neo cũ — đã hiệu chỉnh từ đợt 252, xem LIMITS-252 §4).
- Danh sách 0 lượt hợp lệ (139–253) nay có 58 đợt (thêm 253); 253 KHÔNG còn trong danh sách hợp lệ.
- Distinct-seq: KHÔNG CHẠY (không có file stall/c2coverage). **Sổ đề xuất GIỮ 205/208 distinct, occ 313/332** (ledger-252-proposed.json giữ nguyên làm cơ sở cho 254).
- Labellag (b) / lag5 (b): chuỗi GIỮ 6 đề xuất (cả hai; không có lượt hợp lệ mới).

## §5. Lớp B + spike (không có attempt — không đo được)

- Không có file load-mid/classb nào của attempt. spike-report-253.py: 0 spike (không có sampler để báo).
- RAM-min theo poller T4 (không phải RAM-min chính thức của T5/T9): min 493 MB (poll #124, 22:17:27Z, trên #215 — poll duy nhất có RAM<500 trong phiên).

## §6. Boot / POSTBOOT / Replay / pin

- Boot #214 (btime 1796672185 = 19:36:25Z, reboot lần 33, 59m26s TRƯỚC khi mở đợt; boot_id `25a8b073-315b-4b10-996a-8095fa5e5885`). Sống 7.331 s (19:36:25–21:38:36Z). **Reboot #214→#215 lần 34 lúc 21:38:36Z, GIỮA ĐỢT 253.**
- Boot #215 (btime 1796679516 = 21:38:36Z, boot_id `7a958744-835d-497b-a56e-135c2112a270`). Còn sống lúc T4 nộp cờ.
- POSTBOOT #214 = PASS (đề xuất): T56 poll0 20:40:10Z (boot+63m45s, 816 B / `aa41c080`, exit 0) + watcher check-only 20:41:00Z cùng md5 + **T4 corroborate 7 check-only byte-identical 816 B / `aa41c080`** (poll i1-6, 53, 57, 61, 65, 69, 73 — tất cả exit 0). Poll1 #214 KHÔNG CHẠY (reboot giết trước giờ hẹn 21:40:10Z — theo T56-253). T5/T56 KHÔNG tạo file POSTBOOT_PASS (t5flag=chua-co suốt phiên) — gate0 của T4 chạy hoàn toàn bằng check-only dự phòng.
- POSTBOOT #215: FAIL → PASS (đề xuất, CHƯA FINAL): T56 poll0 FAIL boot+2m14s (1.146 B / `e7f95f9e`) → poll1 PASS boot+23m15s + watcher check-only 816 B / `dadb38bc`. **T4 corroborate: 3 check-only FAIL đầu** (poll i3-76: 1.146 B / `e7f95f9e`, exit 1; i3-77: 1.098 B / `27b27b7a`, exit 1 — FAIL libs: thiếu libevent-2.1.so.7, libavif.so.16, libevdev.so.2; FAIL apt: 11 package chưa cài, "replay hệ thống có thể đang cài dần"; i3-81: 869 B / `faa2fd98`, exit 1) **rồi 14 check-only PASS byte-identical 816 B / `dadb38bc`** (poll i3-85, 89, 93, 97, 101, 105, 109, 113, 117, 121, 125, 129, 133, 137 — tất cả exit 0). Tổng: 24 check-only, 21 PASS + 3 FAIL; postboot_exit toàn phiên: 126×0, 9×1 (9 poll #76–#84 mang exit=1 do 3 lần check FAIL), 5×trống (trước lần check đầu).
- **Dị thường dpkg.log trên #215 (ghi nhận cho T5/T9):** dpkg_lines leo 2 → 232 → 416 → 559 → 1.204 → 1.338 → 1.429 → 1.486 → 1.519 qua các poll #76–~#85 (apt=1 ở #76, apt>0 ở 8 poll i3) rồi GIỮ 1.519 tới hết phiên. Trên #214 dpkg_lines GIỮ 1.519 suốt 75 poll. T4 không suy diễn nguyên nhân (có thể logrotate + apt replay sau reboot); B4 không đo được vì 0 attempt.
- Replay/pin: T5-253 PHÁN FINAL — Replay #213 = FULL, #214 = FULL; pin-cuối #213/#214 = KHÔNG GHIM; Replay #215 ĐANG CHẠY → T5-254; E-247 KHÔNG có lần ghìm mới, tổng GIỮ 11. T4 không đo replay (dpkg 1519→1519 suốt đợt trên #214).
- T4: dpkg 1519→1519 (#214) / 2→1519 (#215).

## §7. DECODE + W1 + (A)

### §7.1. (A) — KHÔNG ĐẠT (đề xuất theo P3-253; T4 corroborate mốc thời gian)

- P3 mở DECODE đầu (smoke) 20:48:06Z = +12m15s sau mở đợt, sau mốc 10 phút (20:45:51Z) 2m15s — KHÔNG SỚM. P3-253 §13.1 xác nhận; P2-253 đồng thuận marker không sớm.
- Poller T4 quan sát độc lập: DECODE-WINDOW-MO 20:48:42Z (mở giữa poll #8 20:47:57Z flag=0 và poll #9 20:48:42Z flag=1) — khớp marker 20:48:06Z (nằm trong khoảng 45 s giữa 2 poll). DECODE-WINDOW-DONG 21:20:24Z (đóng giữa poll #50 21:19:39Z flag=1 và poll #51 21:20:24Z flag=0; ~1.902 s theo poll) — khớp marker GO 21:20:21Z của P3.
- RMS=0 (A) 2 mẫu ở pass d (P3-253 §10.7 — T4 không đo lại, chỉ ghi nhận phán của P3) → (A) KHÔNG ĐẠT; chuỗi vào đợt 2 — parent quyết (nếu KHÔNG ĐẠT: 2 → 0, ĐỨT).

### §7.2. DECODE — quét độc lập 2 lần, khớp từng số (CHỈ GHI NHẬN, KHÔNG gán số vi phạm)

- Cửa thật (P3-253 §13.1 + T56-253 đồng thuận): S1 smoke [20:48:06Z, 20:51:11Z] (smoke exit=0); khe G1 16 s (20:51:11–20:51:27Z); D1 driver [20:51:27Z, 21:20:21Z] (marker GO 21:20:21Z).
- Quét lần 1 (`scan-windows-253.py`): tổng file quét mtime=387.580 / birth=387.580. Quét lần 2 (`scan-windows-253-outer.py`, viết mới độc lập): mtime=387.581 / birth=387.581 (1 file mới sinh giữa 2 lần quét — chính file output của lần quét 1). **S1/D1/G1 khớp từng số giữa 2 lần quét.**
- **S1 [20:48:06–20:51:11Z]:** mtime repo-1=0 (trừ dist=0). hidden_files (trừ round253-t4)=2: P2 `round253-p2/volkey253-run2.log` (append trong S1) + P3 `round253-p3/audio-probe-253-longA-300s-gop300-720p-smoke.json`. birth-time=2 (cả hai P3: `probe-253-longA-normal-smoke.log`, smoke json). **Ngoài P3: chỉ 1 file — P2 append log** (sinh TRƯỚC S1, 20:47:27Z — cùng mẫu F-252-P2-2; parent phán).
- **D1 [20:51:27–21:20:21Z]:** mtime repo-1=0 (trừ dist=0). hidden_files (trừ round253-t4)=11 — TẤT CẢ của P3 (early-rate253.log, driver-253-nohup.out, probe-253-longA-normal-long.log, audio-probe-253-longA-normal-long.json, probe-253-longA-normal-a/b/c.log + json, audio-probe-253-normal-d.json). birth-time=12 (tất cả P3). **0 sự kiện ngoài P3.**
- **G1-khe [20:51:11–20:51:27Z]:** mtime repo-1=0; hidden_files (trừ round253-t4)=2 (cả hai P3: probe-253-longA-normal-smoke.log, early-rate-watcher253-nohup.out); birth-time=2 (cả hai P3). **0 sự kiện ngoài P3.**
- **T4 tự thân: 0 lần ghi trong S1, 0 lần ghi trong D1** (find -newermt + find birth-time trên `round253-t4/` — cả hai đều 0).
- Đối chiếu với quét của P3-253 §13.2: P3 ghi "S1: P2 append 1 file log (sinh TRƯỚC S1); D1: 0 file; G1: 0; birth 0; repo-1 0; dist 0 đổi" — quét độc lập của T4 KHỚP từng nhóm (P2 1 file mtime S1; D1/G1 0 ngoài P3; repo-1 0 cả 3 cửa; dist 0 đổi). T2-253 §8 đồng thuận (T2 tự thân 0 lần ghi trong cửa). T56-253: watcher bỏ qua 64 dòng poll trong cửa DECODE.
- T4 CHỈ GHI NHẬN — parent/T10 phán có tính là vi phạm DECODE hay không. Neo DECODE vào đợt 253 là 91 (parent-252).

### §7.3. W1 — 0 cửa, 0 vi phạm quan sát được

- 0 attempt → 0 cửa W1 (không có marker W1-ACTIVE nào được tạo trong đợt; T56-253 cũng ghi "0 cửa W1 quan sát được tới lúc đóng cờ").
- Quét W1 (`scan-windows-253-w1.py`, WINS={} — 0 cửa): tổng file quét mtime=387.584 / birth=387.584, không có cửa nào để quét.
- Chuỗi W1 vào đợt 0 — parent quyết (nếu GIỮ: 0 → 0 — không có cửa sạch mới để tăng).

## §8. (m) handoff — số các luồng đã nộp lúc T4 đóng cờ (~22:36Z; T9 CHƯA nộp)

- **P1-253** (29.304 B, đóng 22:29Z): rVFC ĐÚNG — GIỮ auto (720p pooled A+B: rVFC 0,595 px vs tick 0,771 px, n=525, thắng 18/23 slot); comb seek ổn định (MAE 5,62/5,91/6,13 — số cũ 9,55/10,75 là do so khung sai thiết kế, đã sửa); 3 run headed parity + bench offline + 4 build giải thích bundle + click-test.
- **P2-253** (52.448 B): tone 0/56 ĐẠT (max 0,048702 dB; chuỗi 7 → 8); VID 0/28 ĐẠT; **cửa sổ đầu vid 4/4 SẠCH (lần đầu kể từ 249)**; volkey A 7/8 (run 5 VƯỢT 0,398 dB — trễ hằng số ~108 ms, KHÔNG phải lấy mẫu thưa — parent phán F-250-P2-1); volkey B: W1 cũ 3/4, **W1' 4/4 ĐẠT** (max 0,0263 dB; 22 run liên tiếp ≤0,0315 dB); **đồng hồ KHÔNG ĐẠT** (0 pass yên — chuỗi ĐẠT 3 → ĐỨT); (A) KHÔNG ĐẠT (P3 báo RMS=0); postfix mix 2/2 SẠCH (dị thường 251 không tái diễn); 1 file log append trong S1 (parent phán).
- **P3-253:** (A) KHÔNG ĐẠT (RMS=0 2 mẫu pass d); Smoke S1 [20:48:06Z, 20:51:11Z] exit=0 (records 3.294); Driver D1 [20:51:27Z, 21:20:21Z] 5/5 OK; G1 16 s; S1/D1/G1 quét §13.2 (xem §7.2).
- **P4-253** (50.454 B): **N2a GIỮ CHƯA lần 55** (55/56 ×3); MAE run P4 tệ hơn 252 do tải nặng (stab10 19,10 vs 17,31); pooled-2 stab10 19,17; pooled-3 CHỜ P1 run2; **cơ chế serve ĐÃ LÀM RÕ** (DEV ≠ PREVIEW; 252 run1 = code 252 thuần, KHÔNG hỗn hợp — P4-252 §2.1 sai tiền đề); **P3↔P4 đối chiếu KHỚP 17/17 mục**; 2 mục lệch 252 đã giải quyết (records: P3 đúng; playOk: khác định nghĩa); (A) KHÔNG ĐẠT; flush 0/33 + drift 68/436/431 cải thiện mạnh; bundle mới B6KfUCUQ (md5 `72b27b59`).
- **T01-253** (35.446 B): #214 survey 12/12; **GAP §180 ĐÃ APPEND 20:43Z**; **Marker đề xuất 142 → 143 (chỉ +#214)**; STALE GIỮ 20.
- **T2-253** (29.810 B): (m) **#214 = 1 — PHÁN (chưa FINAL, boot còn sống lúc nộp)** (triple eids 14031/14032/14033 @19:37:12,769544/.851036/.912984Z, run 572f86ef, legs 47,770/47,851/47,913 ms); **n (m) 108/125 → 109/126 (đề xuất)**; ENOSPC **#213 = UNDETERMINED — FINAL** (chuỗi 115 → 116; tập 60 → 61; liên tiếp 50 → 51); (m) #56 attempt 92 +0 (tổng GIỮ 222, VẪN CONDITIONAL); Blind #92 ĐÚNG; EPERM #168 TẮT (lần 32); Evidence #115 0/6; Hole #48 0 lỗ mới thật; CA #84 KHÔNG TÍNH (parent-252 đã quyết); F-218 GIỮ 37; (c2) GIỮ 11; OUTAGE KHÔNG MỚI (gap max 1.799,929 s).
- **T5-253** (30.862 B, nộp ~22:30Z): Replay **#213 = FULL — FINAL**; Replay **#214 = FULL — FINAL** (dpkg 9d925950, REPLAY_DONE 20:40:59Z); Pin-cuối #213/#214 = KHÔNG GHIM — FINAL; Replay #215 ĐANG CHẠY → T5-254; **E-247 KHÔNG có lần ghìm mới, tổng GIỮ 11, VẪN MỞ**; Fold GIỮ #17; libevent NO-candidate 38; B2 #62 (252, HOÀN CHỈNH) = 458; Live-check #70 (252, HOÀN CHỈNH) = KHÔNG ĐẠT; RAM-min 252 (đầy đủ) = 563.872/725.512 kB — KHÔNG kỷ lục; B2 #63 + live #71 (253, FROZEN) → T5-254 hoàn chỉnh; T5 tự báo 0 vi phạm DECODE/W1 (trừ 1 lần ghi .out lúc freeze — tự báo §6).
- **T56-253** (28.273 B, nộp ~22:03Z): POSTBOOT #214 = PASS (đề xuất); POSTBOOT #215 FAIL → PASS (đề xuất, CHƯA FINAL); watcher-253 2 kiếp (pid 112171 #214, pid 4452 #215); Prune 122: 1 ứng viên, 1 xóa, queue 61 → 60, tồn đọng GIỮ 35; STALE GIỮ 20; 1 cửa DECODE; 0 cửa W1 quan sát được; 0 vi phạm gate của T56.
- **T7-253** (41.087 B, nộp ~21:22Z): CA #84 KHÔNG TÍNH (parent-252 đã quyết; T7 kiểm lại khớp); **CA #85 (run 5d8d1aaa) CHƯA PHÁN → T7-254**; F-218 GIỮ 37; (c2) GIỮ 11; OUTAGE KHÔNG MỚI (gap max 1.799,929 s trong cửa sổ đầy đủ đợt 252).
- **T8-253** (24.297 B, nộp ~21:31Z): **O8 FULL PASS trên #214 — PHÁN** (WebKit 21/21 ×2 + Chromium 21/21; **chuỗi 4 → 5 ĐỀ XUẤT — CÓ LƯU Ý SKEW**: preview.tsx đổi 21:22:07Z giữa lúc chạy Chromium; attempt1+2 chạy hoàn toàn trên 45683954 — sạch; Chromium vắt qua mốc đổi — parent quyết Chromium có tính FULL PASS không); POSTBOOT #214 = PASS (đề xuất); harness 84l10/85m4/86n2 KHÔNG CHẠY (gate không đạt sau reboot — T8 đóng cờ đúng hạn thay vì chờ mù).
- **T9-253:** CHƯA nộp lúc T4 đóng cờ — T10 lấy số từ LIMITS của họ khi có (RAM-min 253 đầy đủ, B2 #63 + live #71 hoàn chỉnh, ENOSPC close-253 → T9-254).
- **(q) đề xuất: T10-253 = 40, parent-253 = 41** (parent-252 = 39; +1 T10, +1 parent theo lệ).

## §9. F-numbers (T4-253)

- **F-253-T4-1 (mới, tự báo — xem §2):** cập nhật tree-md5.txt chậm ~18 phút sau 2 lần đổi preview.tsx (21:21:55Z → 82bce7c2; 21:22:07Z → 184775a8; cập nhật 21:40:18Z, sau khi hồi sinh poller). Cùng mẫu F-250-T4-16 (cập nhật tree-md5 chậm). Hậu quả: KHÔNG CÓ (gate giữ đóng fail-closed; 0 attempt chạy trên cây sai). Parent phán mức độ.
- F-252-T4-1 (analyzer trong W1): KHÔNG tái diễn — 0 attempt, 0 analyzer chạy trong đợt.
- F-250-T4-16 (cập nhật tree-md5 chậm): TÁI DIỄN dạng nhẹ — xem F-253-T4-1.
- F-245-T4-14 (lỗi date): KHÔNG tái diễn.
- DECODE: T4 CHỈ GHI NHẬN (§7.2), không gán F-number cho các sự kiện của luồng khác.
- 0 vi phạm gate của T4 trong đợt (gate253.sh CLEAR 6/6 trước mọi lần ghi tay; poller port-bound waiter F-227-T4-2 giữ log trong bộ nhớ khi marker bật; T4 tự thân 0 lần ghi trong S1/D1).

## §10. Trạng thái nộp cờ

- T4-253 nộp: `docs/PHASE9_ROUND253_T4_LIMITS.md` + `.done` 0 B; paths stage tại `~/workspace/repo-1-push/paths-loop/phase9-round253-t4.txt` (2 entry: LIMITS + .done).
- Đã nộp lúc T4 đóng cờ (11/13): P1, P2, P3, P4, T01, T2, T4, T5, T56, T7, T8. Chưa nộp: T9 (+ T10 closer).
- Poller T4-253 đã thoát có verdict HẾT HẠN 0 attempt 22:30:32Z; monitor đã thoát cùng lúc (ghi "0 attempt-done"). Không còn tiến trình T4 nào chạy.
- Chờ push 204–252 = 609 batch / 2.826 entry / 2.658 đường dẫn / 2.614 file mới + 1 file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết). Cộng đợt 253 sau khi T10 đóng mới tính được.

## §11. CẬP NHẬT NEO — parent ĐÃ ĐÓNG 252 TRONG LÚC ĐỢT 253 ĐANG CHẠY

- Agg-252 xác minh trên đĩa lúc 20:39Z: `docs/PHASE9_ROUND252_LIMITS.md` 92.254 B / md5 `e722a369...`, ĐỢT SẠCH #33, (q) parent-252 = 39, §14.2 đầy 17 bullet (a)–(q). **Mọi neo trong LIMITS này đã khớp từ lúc viết** (P3' 73; median n 68, mean 48,2059; gap 5; sổ đề xuất 205/208 distinct, occ 313/332; labellag (b)/lag5 chuỗi 6; DECODE 91; W1 chuỗi 0; (A) chuỗi 2; tree-md5 neo 45683954 — xem §2).
- **Reboot #214→#215 lần 34 lúc 21:38:36Z GIỮA ĐỢT** (xem §1/§6): poller + monitor chết theo reboot; T4 hồi sinh sau reboot và nộp cờ 22:36Z; T56 hồi sinh watcher kiếp 2; T8 không tự poll thay T56; T9 hồi sinh daemon trên #215 (theo T5-253). Tiền lệ đợt 252 (reboot #213→#214 giữa đợt, T4 hồi sinh và nộp cờ).
- **(1) Chuỗi lượt hợp lệ liên tiếp 2 → 0 (ĐỨT, đề xuất)** ở đợt 253 (#118 0-valid sau #116 + #117 hợp lệ — tiền lệ (j)-251: #116 là lượt hợp lệ đầu sau 2 đợt 0-valid #114/#115).
- **(2) Dị thường dpkg.log trên #215** (xem §6): dpkg_lines leo 2 → 1.519 qua ~10 poll sau reboot — ghi nhận cho T5/T9, T4 không suy diễn nguyên nhân.
- **(3) Lệ W1/DECODE tách biệt** (quyết (i)-251): vi phạm DECODE (nếu có) KHÔNG làm đứt chuỗi W1 — khác cửa, khác lệ. Áp dụng cho 253: quét DECODE §7.2 và quét W1 §7.3 là hai phán xét độc lập; 0 cửa W1 nên chuỗi W1 GIỮ 0.
