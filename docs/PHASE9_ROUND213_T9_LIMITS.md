# Đợt 213 — T9 LIMITS (headroom / balloon / ENOSPC / E-247 / B2 / live-check)

Đợt 213 mở lượt cron 15:35:51 +07 29/11/2026 (= 08:35:51Z, run 224). Hạn cờ ~11:00Z, hạn cứng 11:35:51Z 29/11/2026. Luồng NỀN: headroom/balloon/ENOSPC + E-247 + B2 #24 + live-check #32 + pin watch #149/#150. Chủ đề đợt 213: Editing Core — Audio Mixer (tiếp) (đợt thứ 23 theo hướng mới).

**Nguồn quyết:** aggregate-212 (86.037 B, md5 `2c5e9a1e`, §14.2-212 do parent viết — **SẠCH lần thứ mười bốn, tổng điền sẵn GIỮ 23, HOLD đã giải**; điều phối xác minh độc lập + cập nhật cho T9 lúc 09:34Z; T9 xác minh (q) độc lập bằng cách chạy lại `/tmp/vv212-count.py` + `/tmp/vv212-xcheck2.sh` — khớp T10-212 từng số, xem §8/F-213-T9-4). T9 KHÔNG viết §14.2, KHÔNG mạo nhận parent.

- **VERDICT: ⚠️ E-247 — BALLOON GHIM CEIL LIÊN TỤC TRÊN #150 (13 mẫu == CEIL liên tiếp, 1 run duy nhất 10:47:40–10:59:40Z, VẪN GHIM lúc đóng băng — theo định nghĩa mới (h)-212: bất kỳ mẫu == CEIL nào cũng TÍNH LÀ GHIM). #149: 0 mẫu == CEIL (KHÔNG ghim). Birefnet 0 lần chạy thành công — lần thứ 62 (GIỮ). ENOSPC chuỗi 59 → 60 đề xuất (#149 FINAL 66, #150 3 và đang tăng). Yên #81 0/1 hợp lệ (theo T4-213). B2 #24 ĐO ĐƯỢC (321 spike: #149 311 / #150 10; W1a mù b2watch, W1b/W1c n=0 — khớp T4 từng số). Live-check #32 KHÔNG ĐẠT. Reboot #150 giữa đợt (10:33:17Z) giết daemon T9 lần 2. F-213-T9-2 MỚI (setup lần 1 bị W1a chặn — đúng luật, không vi phạm).**

## §1. Headroom + ENOSPC (probe K8, cap 30.000; trần inotify 63.737 KHÔNG ĐỔI)

| Lần đo | Thời điểm (Z) | Boot | headroom | ENOSPC (cả hai grep khớp) |
|---|---|---|---|---|
| open-213 | 09:11:25 | #149 | 0 | 23/23 |
| mid-213 | 10:00:03 | #149 | 0 | 66/66 |
| postboot-213 | 10:34:42 | #150 | 0 | 0/0 |
| close-213 | 11:00:00 | #150 | 2 | 3/3 |
| prefreeze-213 | 11:00:17 | #150 | 2 | 3/3 |

- **Headroom 0/0/0/2/2** (open/mid/postboot/close/prefreeze) — thực chất KHÔNG CÓ headroom (0–2 watch so với cap 30.000; 2 watch ở close/prefreeze là nhiễu — 2 watch được giải phóng nhất thời, xem F-213-T9-6). Trần inotify 63.737 KHÔNG ĐỔI.
- **ENOSPC #148 FINAL = 77 @08:10:12Z** (T9-212 pre-freeze, số cuối đo được; journal #148 ĐÃ MẤT theo reboot #149 — T56-213 §6 xác nhận không đếm được, FINAL thuộc T9-213; đuôi 08:10→08:32 không kiểm chứng được).
- **ENOSPC #149 FINAL = 66 @10:00:03Z** (mid probe, số cuối đo được; journal #149 ĐÃ MẤT theo reboot #150 10:33:17Z — T56-213 đếm 58 @09:50:55Z, sớm hơn, nhất quán; đuôi 10:00→10:33 không kiểm chứng được). First line 08:34:26Z = boot+2m01s.
- **ENOSPC #150 = 3 @11:00:00Z/11:00:17Z** (first line 10:35:01Z = boot+1m44s — sớm nhất từ trước: #147 +1m51s, #148 +1m52s, #149 +2m01s; cả 3 dòng trong 10:35:01–10:37:06Z, sau đó 0 dòng mới tới lúc đóng băng — nhịp không đều, khác mẫu tăng đều ~0,6–0,87 dòng/phút của #147/#148/#149; xem F-213-T9-8). Nguồn dòng: home-assistant-ensure.service (như các đợt trước).
- **Chuỗi ENOSPC: đề xuất 59 → 60** (chuỗi vào đợt 213 là 59 sau bước 58 → 59 của (l)-212 đã xác nhận; #149 có lỗi thật + #150 có lỗi thật). Ghi chú: điều phối cập nhật 09:34Z nói "đợt này dùng 58 → 59" — T9 ghi 58 → 59 là bước (l)-212 đã xác nhận (cơ số), và 59 → 60 là đề xuất mới từ lỗi #149/#150 đợt này; T56-213 độc lập cũng đề xuất 59 → 60 (§6/§9 T56). Parent/T10 chốt.

## §2. E-247 — balloon / CEIL (CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; sàn GIỮ 6, sag GIỮ 9)

- **#149 (phần đợt 213, 09:11:22Z → 10:33:25Z): KHÔNG ghim.** Balloon max **5.256.716 kB = 81,6% CEIL**; 0 mẫu == CEIL; bal≥6M: 0 mẫu. (Cả hai sampler khớp từng số.)
- **#150 (10:34:39Z → 10:59:40Z): GHIM — 13 mẫu == CEIL LIÊN TIẾP, 1 RUN DUY NHẤT 10:47:40Z → 10:59:40Z, VẪN GHIM LÚC ĐÓNG BĂNG.** Lần chạm đầu **10:47:40Z** (cả hai sampler, avail ~464k, load1 0,12). Balloon leo đều từ 5.085.900 (10:34:39Z) lên CEIL trong ~13 phút, load1 ~0,00–0,33 suốt lúc leo — balloon phồng KHÔNG do tải (host balloon driver), khác mẫu #148 (leo khi tải cao). bal≥6M: 17 mẫu (10:43:40Z → 10:59:40Z, gồm 4 mẫu leo 6,05–6,36M + 13 mẫu CEIL). Sau khi chạm CEIL: **KHÔNG XẢ** — 13/13 mẫu ở đúng CEIL, avail 463.868–510.740 kB (RAM<512k: 13 mẫu).
- **So sánh #148 (đợt 212):** 12 mẫu == CEIL, 6 runs (1/3/3/1/2/2), có xả giữa các runs (sâu nhất 6.279.748 kB). **#150: 13 mẫu, 1 run liên tục, KHÔNG xả — ghim DÍNH, nặng hơn #148 theo cả hai cách đọc "ghim"** (bất kỳ mẫu == CEIL nào, và kẹt liên tục không xả).
- **Chuỗi không-pin: GIỮ 0** (đã 0 từ #141 ghim đợt 209; (h)-212 đã phán). **E-247 VẪN MỞ — nay có 2 boot liên tiếp chạm CEIL (#148, #150), boot #150 ghim dính liên tục 13 phút.** Yêu cầu 3 boot sạch để đóng E-247: #149 KHÔNG ghim nhưng có cửa mù 35 phút đầu đợt + 74 s reboot nên cũng KHÔNG được tính là boot sạch hoàn toàn (theo chuẩn (h)-212: #147 cũng không được tính là không-pin vì cửa mù 54 phút); #150 GHIM → không tính.
- **#149 mù ghim 08:35:51Z (mở đợt) → 09:11:22Z (daemon khởi động, 35 phút — T9 spawn muộn + setup lần 1 bị W1a chặn) + 74 s reboot 10:33:25Z → 10:34:39Z.** Trong khoảng mù đầu đợt, balloon lúc daemon khởi động: 4.036.244 kB (62,6% CEIL) — không có dấu hiệu ghim kéo dài qua khoảng mù, nhưng đó chỉ là suy luận từ điểm đầu, không phải bằng chứng liên tục (như #147 đợt 212).

## §3. Birefnet — KHÔNG chạy lại (chẩn đoán đã xong đợt 210)

- Không chạy chẩn đoán thủ công, không chạy bgremove tay. **0 lần chạy thành công — lần thứ 62 (GIỮ).**
- Autotrigger live chạy suốt đợt; `birefnet-trigger.log` KHÔNG TỒN TẠI (0 dòng FIRE/WOULD-FIRE/defer — file không tồn tại vì chưa từng có sự kiện nào gọi log()); mọi mẫu trigger=watch consec=0 (avail luôn << GUARD 6.291.456 kB; guard=0 cả hai sampler).
- Tổng live: **2.778 (qua 212) + 109 = 2.887 mẫu** kể từ 03:14Z 25/11. Tổng FIRE: **GIỮ 2** (không FIRE mới đợt này).

## §4. RAM — thống kê sampler (n=109 mỗi sampler, 09:11:22Z → 10:59:40Z)

- **Chính:** #149 n=83, min 566.136, max 3.013.536, mean 1.870.123,4, gateA 75/83, load1max 12,78, <512k=0, <300k=0, bal≥6M=0. #150 n=26, min 463.868, max 1.870.624, mean 842.385,2, gateA 8/26, load1max 2,96, <512k=13, bal≥6M=17. **TOÀN ĐỢT: min 463.868 (10:47:40Z #150, đúng lúc chạm CEIL đầu), max 3.013.536, mean 1.624.974,9, gateA 83/109, <512k=13, <300k=0.**
- **Live:** #149 n=83, min 615.992, max 2.996.376, mean 1.858.477,8, gateA 74/83, load1max 12,78, <512k=0. #150 n=26, min 463.912, max 1.870.628, mean 841.210,2, gateA 8/26, load1max 2,96, <512k=13. **TOÀN ĐỢT: min 463.912, max 2.996.376, gateA 82/109, <512k=13.**
- Gap lớn nhất: **74 s (chính) / 77 s (live)** — reboot #150 10:33:17Z; còn lại 60–61 s.
- Kỷ lục RAM min 169.860 kB (đợt 210, do chẩn đoán tự gây ra) KHÔNG bị phá — min đợt 213 là 463.868 kB (chính), cao hơn cả kỷ lục 301.032 kB đợt 212 (không do chẩn đoán) nên KHÔNG phá kỷ lục nào.
- Balloon #149: min 3.004.428, max 5.256.716. Balloon #150: min 4.679.928, max 6.443.824 (= CEIL).

## §5. B2 #24 — ĐO ĐƯỢC (b2watch sống trong W1b/W1c; mù W1a)

- **Tổng 321 spike** (311 trên #149, 10 trên #150), đầu 09:11:22Z, cuối 10:35:53Z. load1 max (watcher) **12,78**. Theo giờ: 09:xx 157; 10:xx 164. Top comm: chrome 109, grep 85, WebKitWebProces 38, hatch 35, MainThread 31, ffmpeg 9, python3 6, find 6, privsep-test-fu 1, apt-get 1. ps top 0.
- **Phương pháp đếm (như 212):** b2watch poll load1 mỗi 2 s; spike khi load1 ≥ 3,0; sau mỗi spike sleep 5 s; top comm từ `ps -eo pid,comm,%cpu --sort=-%cpu` đã lọc `ps`; header mỗi spike ghi boot= (8 ký tự đầu boot_id); đếm theo boot từ header, KHÔNG theo timestamp (đồng hồ boot cũ chạy nhanh). Nhãn #24 theo brief T9-213 + cập nhật điều phối (B2 #23 = 183 spike đợt 212).
- **B2 #24 = 321 spike — cao thứ hai từ trước tới nay** (sau 328 của #22 đợt 211; cao hơn nhiều so với 183 của #23 đợt 212).
- **Nguồn tải:** chrome 109 (probe/render của P3/P4) + grep 85 — gồm 2 grep quét đệ quy dài của luồng khác (pid 90434 `grep -rl 2a4cc7a0|dd5c493f` + pid 92540 `grep -rl 353ef3b3`, theo F-213-T4-1: chạy 10–14 phút, ~12–19% CPU mỗi tiến trình) + WebKitWebProces 38 + MainThread 31. Tải B2 trong W1a chủ yếu từ các grep này + MainThread/WebKit của attempt1.
- **W1a: b2watch MÙ (n=0)** — setup bị W1a chặn, khởi động 09:11:22Z sau khi W1a đóng 09:08:05Z. Đối chiếu T4 load-mid: load1_max=5,31 → W1a CÓ tải mức B2 (khớp LOP B B2 VI PHẠM của attempt1).
- **W1b: 0 spike** (biên ngoài = biên trong = 0). Khớp T4 (load1_max=2,06 < 3,0).
- **W1c: 0 spike** (biên ngoài = biên trong = 0). Khớp T4 (load1_max=1,70 < 3,0).
- **Đợt tải cao 10:25–10:27Z:** load1 9,44 → 12,78 → 8,74 (3 mẫu sampler liên tiếp); load1 max đợt 12,78 lúc 10:26:25Z; balloon lúc đó CHỈ 3,12M (thấp nhất trong đợt tải cao) — tải cao đi kèm balloon XẢ, ngược mẫu #148 (tải cao + balloon cao).
- Reboot gap: b2watch chết theo reboot #150 (mù ~10:33:25Z → 10:34:39Z, ~74 s); load1 ở hai đầu khoảng mù: 1,41 (10:33:25Z) và 2,96 (10:34:39Z) — đều < 3,0 nên không có spike nào được biết là bỏ sót. Spikes trên #150: 10 (10:34:39Z → 10:35:53Z); sau 10:35:53Z load < 3,0 tới lúc đóng băng (balloon ghim CEIL nhưng load ~0).

## §6. Đối chiếu yên #81 + live-check #32 (T4-213 đã .done, LIMITS 24.011 B md5 ffb04736)

- **Yên #81: 0/1 lượt hoàn thành HỢP LỆ (theo T4-213).** W1a (attempt1-353ef3b3): MỞ 09:04:06Z (chain; watcher 09:06:00Z — khởi động muộn) → inner-end 09:07:50Z → ĐÓNG NGOÀI 09:08:05Z — tickCost median **89,5 ms** (n=400) — **KHÔNG HỢP LỆ** (LOP B VI PHẠM B1/B2/B5 + median >60). W1b (attempt2): MỞ 09:30:33Z → inner-end 09:33:03Z → ĐÓNG NGOÀI 09:33:09Z/12Z — probe 12/20, exit 2, WEDGED — KHÔNG TÍNH lượt. W1c (attempt3): MỞ 09:33:32Z → inner-end 09:35:29Z → ĐÓNG NGOÀI 09:35:32Z/37Z — probe 3/20, exit 2, WEDGED — KHÔNG TÍNH lượt. Ngân sách dùng 3/3.
- (c2) seqs: W1a [289] 1/1 COVERED (chỉ quan sát, KHÔNG cộng dồn vì attempt KHÔNG hợp lệ); W1b [198] 1/1 COVERED (chỉ quan sát); W1c [] 0 seq (không flip). Labellag (b) 0 occ ≥5f (W1a/W1b; W1c không phân tích được — không flip); lag5 0 event (W1a/W1b; W1c analyzer crash — xem F-213-T4-4). F6' ĐÓNG (W1a/W1b; W1c không đánh giá được).
- Sampler T9 theo cửa (biên ngoài rộng nhất, chain-mở → watcher-đóng): W1a chính n=0 (mù) / live n=0 (mù); W1b chính n=2 (avail 1.522.980–1.661.220, load1 1,50–1,86, gateA 2/2, ceil 0, balmax 4.373.240) / live n=2 (avail 1.520.148–1.652.948, load1max 1,86); W1c chính n=2 (avail 2.006.476–2.278.612, load1 0,98–1,00, gateA 2/2, ceil 0, balmax 3.801.288) / live n=2 (avail 2.004.180–2.303.096, load1max 0,98). T4 load-mid: W1a load1_max=5,31 (RAM min 369 MB); W1b load1_max=2,06 (RAM min 1.380 MB); W1c load1_max=1,70 (RAM min 1.934 MB). B2watch T9: W1a n=0 (mù), W1b n=0, W1c n=0 — khớp T4 (W1b/W1c load1_max < 3,0; W1a load1_max 5,31 > 3,0 nhưng b2watch mù).
- **Live-check #32 — KHÔNG ĐẠT (không quan sát được FIRE trong cửa).** Cả 3 cửa: avail trong cửa 1.520.148–2.303.096 kB (xa dưới GUARD 6.291.456 kB), trigger=watch consec=0 cả hai sampler, trigger log không tồn tại. Không FIRE nào trong cửa. Giống #31 (212), #30 (211), #29 (210). (Lưu ý: balloon chạm CEIL từ 10:47:40Z — NGOÀI mọi cửa W1 (cửa cuối đóng 09:35:37Z) — nên live-check #32 không bị ảnh hưởng; avail trong cửa vẫn thấp vì balloon lúc đó mới 3,8–4,4M.)
- **Hệ quả FULL-PASS:** live-check #32 không đạt → theo định nghĩa 5 chân đợt 195 (đã xác nhận ở (b)-212), FULL PASS KHÔNG đạt; chuỗi GIỮ 0. (Các chân khác: harness T8-213 5/6 (kẹt #34) + P4 55/56 ×3; O8 3/3 — T10 phán cuối.)

## §7. Chồng lấn W1 — kiểm mtime độc lập của T9 (script tự viết mới `t9-213-w1scan.py`, chạy 11:01Z)

- Biên ngoài rộng nhất (chain-mở → watcher-đóng): W1a 09:04:06–09:08:05Z, W1b 09:30:33–09:33:12Z, W1c 09:33:32–09:35:37Z. Quét `hidden_files` + `repo-1` (prune node_modules/.git/dist). Tổng **62 file** có mtime trong cửa (chủ yếu file T4-own).
- **W1a (18 file):** T4-own 11 file (postboot-gate0wait log, ps-before, dpkg-lines-before, apt-history-before, marker [T4-own], vite log, preview JSON, run-webkit log, load-mid, stop-sampler, ps-after) + **T8 2 file** (`repo-1/hidden_files/round213-t8/wait-t4-t5-213t8.sh` + `wait-t4-t5-213t8-late.sh`, 09:04:13Z) + **P4 1 file** (`round213-p4/scratch/tsc213.log`, 09:05:25Z) + **T56 2 file** (`round213-t56/gen-watcher-213.py` 09:06:05Z + `replay-watch-213.sh` 09:06:16Z) + `round212-parent-verify/my142-212.md` (09:04:18Z) + `repo-1/docs/PHASE9_ROUND212_LIMITS.md` (aggregate-212 BỊ VIẾT LẠI 09:04:35Z). (`build-loop-log.md` 09:05:22Z trong W1a theo quét sớm của T4 §7 — quét của T9 lúc 11:01Z KHÔNG thấy vì mtime-final đã dời qua các lần append sau — xem lưu ý phương pháp.)
- **W1b (13 file):** TOÀN file T4-own. Khớp T4 §7 (0 file luồng khác) — SẠCH.
- **W1c (31 file):** toàn file T4-own (analyze attempt2/3 + marker + vite + load-mid + ...) + `vite.lock.queue/cooldown-t4` 09:35:32Z (T4 release lock lúc đóng cửa). 0 file luồng khác trong quét của T9 (`build-loop-log.md` 09:35:04Z trong W1c theo quét sớm của T4 §7 — mtime-final đã dời; xem lưu ý).
- **T9: 0 lần ghi tay trong cửa** (setup lần 1 bị chặn đúng luật; baseline-notes viết 09:17Z NGOÀI cửa; mọi lần ghi khác đều ngoài cửa). Daemon append trong cửa (lớp đo lường đứng, đã phán 0 vi phạm ở (p)-204..208 + (p2)-212): ram-sampler.log + autotrigger-live/ram-sampler.log có mẫu trong W1b/W1c (W1a mù — daemon chưa chạy); b2-spikes.log có 0 spike trong cửa (W1a mù, W1b/W1c n=0). build-loop-log: 0 append của T9 trong cửa.
- Lưu ý phương pháp: mtime chỉ thấy lần ghi CUỐI của file append liên tục — T9 ghi nhận giới hạn này (build-loop-log.md: T4 bắt được ở 09:05:22Z/09:35:04Z bằng quét sớm; quét của T9 lúc 11:01Z không thấy vì file đã append thêm sau đó — tiền lệ F-212-T9-5/b2-spikes.log).

## §8. Findings (F-213-T9-* — số tạm của T9; parent/T10 chốt số cuối)

- **F-213-T9-1 — BALLOON GHIM CEIL LIÊN TỤC TRÊN #150 (E-247).** 13 mẫu == CEIL liên tiếp, 1 run duy nhất 10:47:40–10:59:40Z, VẪN GHIM lúc đóng băng; lần đầu 10:47:40Z; KHÔNG XẢ giữa các mẫu (khác #148: 6 runs + xả). Theo định nghĩa mới (h)-212: bất kỳ mẫu == CEIL nào cũng TÍNH LÀ GHIM → #150 GHIM (cả hai cách đọc). E-247 VẪN MỞ (2 boot liên tiếp chạm CEIL: #148, #150).
- **F-213-T9-2 — SETUP LẦN 1 BỊ W1a CHẶN (đúng luật, KHÔNG vi phạm).** T9 kiểm W1 lúc ~09:03Z thấy W1-ACTIVE đã tồn tại (marker tạo trước giờ mở chain 09:04:06Z) → hủy setup, không ghi gì. Khởi động lại 09:11:22Z sau khi W1a đóng 09:08:05Z. Hệ quả: mù B2 + mù sampler trong W1a (n=0 cả hai sampler + b2watch); đối chiếu bằng load-mid của T4 (load1_max=5,31). Không có lần ghi nào của T9 trong W1a.
- **F-213-T9-3 — REBOOT #150 (10:33:17Z) GIẾT CẢ 4 DAEMON T9 (lần thứ 2 liên tiếp một reboot giữa đợt giết daemon T9 — #148 đợt 212, #150 đợt 213); khoảng mù sampler 74 s (chính) / 77 s (live) theo timestamp; daemon khởi động lại 10:34:39Z (sampler2 pid 1999, b2watch2 pid 2000, live2 pid 2001, driver2 pid 2002).** Lệnh chờ nền của T9 bị SIGTERM theo reboot (sleep chờ probe đóng chết 10:33:xxZ). #149 sống 2h00m52s (08:32:25Z → ~10:33:17Z). Journal #149 MẤT theo reboot (list-boots chỉ còn #150) — #149 ENOSPC FINAL lấy số cuối đo được (66 @10:00:03Z), tiền lệ F-212-T9-6.
- **F-213-T9-4 — §14.2-212 ĐÃ ĐƯỢC ĐIỀN TRONG LÚC ĐỢT 213 ĐANG CHẠY (ghi đầy đủ, T9 không tự phán nguồn gốc cuối — điều phối đã phán SẠCH #14, xem §8.1).** Timeline: brief điều phối (viết ~08:57Z) nói §14.2 TRỐNG (đúng lúc đó — điều phối xác minh 08:47Z: 70.669 B / 742eb32b); aggregate bị viết lại 09:04:35Z → 86.037 B / 2c5e9a1e (TRONG cửa W1a, 29 s sau khi mở — F-213-T4-6); /tmp/vv212-count.py 08:55Z, vv212-xcheck.sh 08:56Z, vv212-xcheck2.sh 08:59Z; bản sao + my142-212.md trong hidden_files/round212-parent-verify/ 09:03–09:04Z; build-loop-log 09:05:22Z; MEMORY.md mục Đợt 212 thêm vào sau 09:00:18Z (vắng trong MEMORY.md inject lúc T9 bắt đầu, có lúc T9 grep ~09:12Z). T9 xác minh độc lập: chạy lại /tmp/vv212-count.py + /tmp/vv212-xcheck2.sh — KHỚP T10-212 từng số (đợt 212 = 14/40/39/23; lũy kế 111–212 = 1.055/2.221/1.850/1.647; chờ push 204–212 = 118/293/265/240; tổng 1–212 = 1.703/8.091/4.630/4.630; 0 thiếu; shell khớp trừ tổng batch 4.555 vs 1.703 — artefact glob-prefix đã tự ghi trong §14.2 (q)). Điều phối cập nhật cho T9 09:34Z: §14.2-212 là quyết thật của parent, SẠCH lần thứ mười bốn, tổng điền sẵn GIỮ 23, HOLD ĐÃ GIẢI. T9 dùng §14.2-212 làm nguồn quyết cho đợt này.
- **F-213-T9-5 — T56-213 ghi "nguồn gốc §14.2-212 chưa ngã ngũ" trong LIMITS T56 §2** (viết trước cập nhật của điều phối 09:34Z) — T9 ghi nhận sự khác biệt thời điểm; phán cuối thuộc parent/T10-213. (T56 không chạy lại vv212 — script có nguồn gốc đang tranh chấp lúc đó; số đã có 2 xác minh độc lập — nay có 3: T10-212 + điều phối zz212 + T9-213 chạy lại.)
- **F-213-T9-6 — HEADROOM close/prefreeze = 2 (không phải 0):** probe thêm được 2 watch rồi mới ENOSPC — 2 watch được giải phóng nhất thời; thực chất vẫn KHÔNG CÓ headroom (2/30.000). Ghi rõ để T10 không đọc 2 là "có headroom".
- **F-213-T9-7 — KHÔNG có "THÔNG BÁO KHẨN TỪ PARENT" nào gửi trực tiếp cho T9-213.** Mọi chỉ đạo T9 nhận đều qua điều phối (brief gốc, cập nhật 09:34Z). T9 không làm theo chỉ đạo ngoài luồng nào.
- **F-213-T9-8 — ENOSPC #150 chỉ 3 dòng, tất cả trong boot+1m44s → +4m (10:35:01–10:37:06Z), sau đó 0 dòng mới tới lúc đóng băng** — khác mẫu tăng đều ~0,6–0,87 dòng/phút của #147/#148/#149. Có thể do home-assistant-ensure.service chỉ thử watch lúc khởi động rồi thôi (3 lần thử trong 2 phút đầu). T9 ghi nhận, không suy diễn thêm.

### §8.1. Nguồn quyết + (q) (ghi cả hai bản như T9-212)

- Nguồn quyết: aggregate-212 bản 86.037 B, md5 `2c5e9a1e` (§14.2-212 đã phán — SẠCH lần thứ mười bốn, tổng điền sẵn GIỮ 23; parent-212 = 207, lần thứ 207 liên tiếp). Điều phối xác minh độc lập + cập nhật 09:34Z; T9 xác minh (q) độc lập (chạy lại vv212-count.py + vv212-xcheck2.sh, khớp T10-212 từng số — xem F-213-T9-4).
- Chuỗi (q) đợt 213: **T10-213 trước 208 → sau 209; parent-213 trước 210 → sau 211.**

## §9. Timeline (Z, 29/11/2026)

- 08:32:25 #148 CHẾT → #149 sinh (353ef3b3). 08:35:51 đợt 213 mở (run 224). 08:47 điều phối xác minh §14.2-212 TRỐNG (70.669 B / 742eb32b). 08:51 handoff parent 15:51 +07 (theo header §14.2). 08:55–08:59 script vv212-* tạo trong /tmp. 09:03 T9 setup lần 1 bị W1a chặn (hủy, không ghi). 09:04:06 W1a MỞ (attempt1). 09:04:18 my142-212.md. 09:04:35 aggregate-212 bị viết lại → 86.037 B / 2c5e9a1e (TRONG W1a). 09:05:22 build-loop-log. 09:08:05 W1a ĐÓNG NGOÀI (attempt1 89,5 ms KHÔNG HỢP LỆ). 09:09:30 POSTBOOT_PASS #149 (T56). 09:11:22 daemon T9-213 khởi động (pids 93768/93769/93770/93771). 09:11:25 open-213 headroom 0 + ENOSPC #149 23. 09:30:33 W1b MỞ → 09:33:09/12Z ĐÓNG NGOÀI (attempt2 wedged 12/20). 09:33:32 W1c MỞ → 09:35:32/37Z ĐÓNG NGOÀI (attempt3 wedged 3/20). 09:34 điều phối cập nhật cho T9: §14.2-212 là quyết thật, SẠCH #14, HOLD đã giải. 10:00:03 mid-213 headroom 0 + ENOSPC #149 66. 10:25:24–10:27:25 tải vọt load1 9,44 → 12,78 → 8,74 (balloon xả xuống 3,12M). 10:33:17 REBOOT → boot #150 (73d18d5a). 10:33:25 mẫu cuối #149. 10:34:39 daemon T9 KHỞI ĐỘNG LẠI (pids 1999/2000/2001/2002). 10:34:42 postboot-213 headroom 0 + ENOSPC #150 0. 10:35:01 dòng ENOSPC đầu tiên #150. **10:47:40 balloon #150 CHẠM CEIL LẦN ĐẦU (đợt này). 10:47:40–10:59:40 CEIL RUN n=13 liên tục, VẪN GHIM.** 11:00:00 close-213 headroom 2 + ENOSPC #150 3. 11:00:17 prefreeze-213 headroom 2 + ENOSPC #150 3; đóng băng log + kill daemon.

## §10. Caveats

- W1a mù hoàn toàn với T9 (sampler + b2watch n=0); đối chiếu W1a bằng load-mid của T4 (load1_max=5,31, RAM min 369 MB).
- #149 mù ghim 08:35:51Z → 09:11:22Z (35 phút đầu đợt) + 74 s reboot; #150 chỉ 1m22s đầu đời không sampler (daemon khởi động lại boot+1m22s sau reboot).
- Mtime-final có thể bỏ sót file ghi cả trong lẫn sau cửa (build-loop-log.md — xem §7).
- Chuỗi đếm cho T10 (NGUỒN GỐC ĐÃ PHÁN — §14.2-212 SẠCH #14): parent-212 = 207. Chuỗi (q) đợt 213: T10-213 trước 208 → sau 209; parent-213 trước 210 → sau 211.
- Các luồng khác (từ .done/LIMITS, để T10 tổng hợp): T4 yên #81 0/1 (att1 89,5 ms KHÔNG HỢP LỆ; att2/att3 wedged KHÔNG TÍNH); P4 harness 55/56 ×3 (N2a CHƯA); T8 harness vite 5/6 + O8 3/3 (kẹt #34, trên #149); T56: POSTBOOT #146/#147/#148/#149 CÓ cờ, holder t8-round213 (09:49:54Z), ENOSPC #149 58 @09:50:55Z, prune 85 ĐÃ CHẠY; T2: (m) #148 FINAL = 1 (DƯƠNG, robust MẠNH), n 68/78 → 69/79 ĐIỀU KIỆN; T01 survey #149 (xem LIMITS T01-213). P3: xem LIMITS riêng. T7 chưa đóng lúc T9 đóng.

## §11. Kích thước / stage

- File này: `docs/PHASE9_ROUND213_T9_LIMITS.md` (< 37.768 B — kiểm sau khi viết).
- Paths file: `phase9-round213-t9-headroom.txt` — 1 entry (LIMITS này), NUL-delimited, chỉ file text.
- Scratch: `hidden_files/round213-t9/` — sampler.sh, b2watch.sh, probe-once.py, sampler-autotrigger.py (md5 ae337f5c — giống hệt bản 212, copy nguyên), t9-213-driver.sh, pids-213.txt, driver.out, driver-run.out, driver-run2.out, headroom-log.txt, ram-sampler.log + ram-sampler-FROZEN.log (109 dòng), autotrigger-live/ram-sampler.log + autotrigger-live/ram-sampler-FROZEN.log (109 dòng), b2-spikes.log + b2-spikes-FROZEN.log (4.494 dòng), sampler.out, sampler2.out, sampler-autotrigger.out, sampler-autotrigger2.out, b2watch.out, b2watch2.out, t9-213-baseline-notes.md, t9-213-analyze.py + output, t9-213-live-analyze.py + output, t9-213-b2-analyze.py + output, t9-213-w1scan.py + output, t9-213-windows.py + output.
