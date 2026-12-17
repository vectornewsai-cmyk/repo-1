# PHASE9_ROUND271_T9_LIMITS.md — T9-271 (sampler / daemon / pin / ENOSPC / FREEZE)

## §0. Verdict (parent phán FINAL ở §14.2-271)

- **Pin #251 = KHÔNG GHIM (T5-271 + T9-271 NHẤT TRÍ TUYỆT ĐỐI — 4 phương pháp độc lập).** Script pin T9 + xcheck T9 + analyzer T5 + xcheck T5 KHỚP TỪNG SỐ: 102 mẫu/sampler, 0 CEIL, runs [], maxbal 86,68% @09:22:13Z, minavail 612.080/449.188, max-rise 315.164 kB/min, cặp cuối +212.700/+218.324 kB/min (đang leo nhanh nhưng gap 23–24% quá lớn). C2/C3/C4 ĐẠT (không thể ghim lại) trên MỌI khung, biên ≥3× ngay cả khung bảo thủ nhất (repin 282 s = 47,05× naive / 6,14× off40; burst 26,865× / 3,504×; bound C4 83,55% — xa CEIL). Khác #249 KĐDK (C2/C3 lật theo khung, biên 2 s) — #251 không có điểm mơ hồ nào. Parent quyết FINAL.
- **RAM-min 270 ĐẦY ĐỦ = 341.796 main / 394.392 live (166/166 mẫu)** — KHỚP T5-271 TUYỆT ĐỐI (sau khi sửa lỗi END của script v1 — xem §12c/F-271-T9-2). **KHÔNG KỶ LỤC** (live 394.392 > kỷ lục 156.960). **B2 #80 ĐẦY ĐỦ = 598 spike** (0 spike sau FREEZE). **Live #88 ĐẦY ĐỦ = KHÔNG ĐẠT, tổng 9.710** (9.544 + 166). Birefnet 270 ĐẦY ĐỦ 0 WOULD-FIRE, tổng FIRE GIỮ 2.
- **RAM-min 271 LIVE (snapshot 15:34:51Z, 51/51 mẫu — CHƯA đóng băng) = 395.296 main / 378.796 live. B2 #81 LIVE = 289 spike. Live #89 LIVE = KHÔNG ĐẠT, tổng 9.701.** Birefnet 271 LIVE 0 WOULD-FIRE. KHÔNG KỶ LỤC. Số đóng băng thuộc T10-271/T9-272 (FREEZE ~16:35:51Z).
- **ENOSPC #252 = 0 FINAL (3/3 điểm — KHỚP T2-271 TUYỆT ĐỐI). ENOSPC #253 = 0 (3/3 điểm — mid DEFERRED 23× vì DECODE, close 15:33:01Z). ENOSPC #250 = NO DATA (0/3 điểm, xác nhận T2-271).**
- **Daemon lan 270b CHẾT GIỮA ĐỜI #252 ~12:02:13–12:02:35Z — KHÔNG chết theo reboot #72; mẫu "chết không do reboot" TÁI PHÁT lần thứ 3 (sau lan 268f/lan 4).** Lan 271 ĐANG CHẠY trên #253 (relaunch 14:44:29–14:44:33Z, 5/6 tiến trình còn sống lúc nộp — driver-253 đã done 15:33:01Z).
- **Sampler v2 271 CHẠY** (early-rate long+a 14/17 = 82,4%; `SAMPLER271-ON` 15:20:54Z; chuỗi BẬT 4 → 5).
- **Gate b2watch 271: 0 cửa W1 tới 15:34:51Z — "0 lọt, CHƯA chứng minh chặn thành công"** (không có poll nào cần chặn; lần kiểm chứng chặn-thành-công gần nhất vẫn là 266, 81 poll).
- **DECODE-271: T9 1 file trong cửa — F-271-T9-1 (tự báo).** `t9-271-live271.out` viết 15:25:32Z trong D1a (marker present 14:55:44Z–15:32:33Z). Các lần ghi khác của T9 đều TRƯỚC S1 (14:51:45Z). Daemon-append là caveat 0 F theo tiền lệ.
- **/tmp WIPE #19 sau #72** (đếm trực tiếp).
- **BẢN NỘP SAU GO (15:32:33Z), TRƯỚC FREEZE (~16:35:51Z).** `.done` tạo SAU lần sửa LIMITS cuối cùng (theo mẫu T9-269 §15 + T4-269 (p)(15)). **Đính chính v1 (F-271-T9-2):** script full270 v1 dùng END = giờ FREEZE nên chỉ đếm lại số đóng băng — đã sửa END = 11:35:51Z (cuối cửa W270) và chạy lại v2 15:36:54Z, KHỚP T5-271 từng số (xem §6a/§12c).

## §1. Sampler v2 — CHẠY (early-rate 14/17 = 82,4%); (A) thuộc P3

- **Early-rate long+a (D1a, trên #253) = long 10/11 + a 4/6 = 14/17 = 82,4% > 15%** → `SAMPLER271-ON` tạo **15:20:54Z** (P3-271 `early-rate271.log`: "EARLY-RATE long+a: 14/17 = 82,4% (nguong 15%)"; "QUYET: CHAY sampler v2 cho b/c/d (vuot 15%)"; "15:20:54 da tao co SAMPLER271-ON"; "15:20:54 watcher ket thuc"). Birth trên đĩa `SAMPLER271-ON` = 15:20:54.520697221Z.
- **(A) 271:** thuộc P3-271 — P3 chưa nộp LIMITS lúc T9 viết bản này; T9 không phán thay.
- **Chuỗi BẬT đề xuất: 4 (270) → 5 (271)** — lần thứ năm liên tiếp BẬT (266: 58,8%; 268: 88,2%; 269: 83,3%; 270: 82,4%; 271: 82,4%). Parent phán FINAL.

## §2. b2watch gate — 0 cửa W1 tới 15:34:51Z; "0 lọt, CHƯA chứng minh chặn thành công"

- **Gate chạy trên lan 271** (`round271-t9/b2watch-gated-271.sh`, kế thừa từ 270 — gate mọi poll bằng W1-ACTIVE tại 6 đường: `~/workspace/repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `round271-t4/W1-ACTIVE`, `round270-t4/W1-ACTIVE`, `round269-t4/W1-ACTIVE`, `round268-t4/W1-ACTIVE`; khi marker PRESENT thì KHÔNG ghi spike nào cả — chỉ đếm trong bộ nhớ, flush 1 dòng GATE-SUPPRESSED sau khi marker dọn).
- **W1-271: 0 cửa tới 15:34:51Z.** T4-271 poller chạy từ 14:44:55Z (poll 45 s, deadline 17:00:00Z, ngân sách 3 attempt); gate chưa mở — poll #66 15:34:09Z: blockers=0, load1 1,68, postboot_exit=0, t5flag chưa có, gate0=T4-check-only. Poller TẠM DỪNG ghi poll trong lúc DECODE (poll-t4.log dừng ở poll #15 14:55:34Z, poller vẫn sống pid 16125 — buffer/flush sau GO: poll #16–#64 flush 15:32:38Z; xem §9). **0 attempt tới 15:34:51Z.** Các cửa W1 (nếu mở sau 15:34:51Z, trước deadline T4 17:00:00Z) thuộc T4 phán FINAL.
- **Hệ quả:** 0 spike trong cửa W1 (không có cửa); 0 poll bị chặn (không có dòng GATE-SUPPRESSED mới — tổng vẫn 3 dòng, tất cả từ đợt 266: 57+19+5 = 81 poll; xem `t9-271-live271-final.out`).
- **Nói chính xác (theo (o)-269/(o)-270):** đây là kiểm chứng "0 lọt" ở mức 0 cửa — KHÔNG phải kiểm chứng "chặn thành công" (không có poll load1 ≥ 3,0 nào trong cửa W1 để chặn, vì chưa có cửa nào). Lần kiểm chứng chặn-thành-công gần nhất vẫn là 266 (81 poll).
- **Tự báo: 0 vi phạm b2watch trong đợt 271 (tới 15:34:51Z).** Chuỗi 0-vi-phạm W1: parent phán (270 GIỮ 0 vì 0 cửa — tiền lệ (o)-270: 0 cửa nghĩa là gate chưa bao giờ được kiểm chứng, chuỗi chỉ tính lại từ 1 ở đợt đầu tiên CÓ cửa W1 và 0 vi phạm sau khi đứt; 271 cũng chưa có cửa tới lúc nộp nên chưa tính).

## §3. Daemon — lan 270b CHẾT GIỮA ĐỜI #252 (lần thứ 3); lan 271 đang chạy trên #253

### §3a. Lan 270b chết giữa đời #252 ~12:02:13–12:02:35Z — KHÔNG chết theo reboot #72

- **Bằng chứng đĩa (ghi cuối của cả 4 log độc lập, cùng kẹt trong ~22 s):** sampler main 12:02:13Z (avail 739.284, bal 5.972.556, load1 0,61); sampler live 12:02:15Z (avail 734.076, bal 5.972.556, load1 0,56); marker-watch cũ (`round265-t9/marker-watch.log`) 12:02:34Z CLEAR; marker-watch-270 (`round270-t9/marker-watch.log`) 12:02:35Z CLEAR. **#252 sống tới 14:31:46Z** — lan chết trước khi boot chết **2h29m11s**. Không có mẫu nào của lan 270b sau 12:02:35Z (kiểm trực tiếp cả hai sampler log + cả hai marker log).
- **Nguyên nhân CHƯA RÕ:** `journalctl --since 12:00 --until 12:10` + `dmesg`: **0 dòng OOM/kill/signal** (kiểm 14:42Z). Không có bằng chứng OOM-killer (khác với kỳ vọng — balloon lúc chết ~5,97M, avail ~735k, không phải mức cực đoan). Không có can thiệp tay nào được ghi nhận trong khoảng 12:02Z (không lane nào chạy — đợt 270 đã đóng 11:45Z, đợt 271 chưa mở).
- **Mẫu "chết không do reboot" TÁI PHÁT lần thứ 3:** lan 268f (~00:53:06Z giữa đời #247) → lan 4 (~15:51:39Z giữa đời #241) → lan 270b (~12:02Z giữa đời #252). Hai lan trước đó (269b, 270) đều sống tới khi boot chết — mẫu này đã tưởng dứt sau 2 lan, nay tái phát. **T9-272 cần theo dõi lan 271 có tái phát lần thứ 4 không** (đặc biệt sau mỗi lần lan chết, kiểm tra ngay 4 log + journalctl/dmesg trong vòng 10 phút quanh giờ chết để bắt nguyên nhân khi còn nóng — T9-271 kiểm journalctl lúc 14:42Z, đã muộn 2h40m).
- **Hệ quả:** khe mù gộp 12:02:13Z → 14:44:29Z (mẫu đầu #253) = **9.736 s nominal** (2h42m16s). Trong đó: đuôi mù pin #252 8.973 s (12:02:13Z→14:31:46Z, xem §5); đầu mù W271 518 s (14:35:51Z–14:44:29Z). Không có watcher nào trên #252 (gen 21 chết theo #71; gen 22 spawn ~14:47Z trên #253 — T5-271 §0); khoảng không-watcher ~4h17m (10:29:52Z→~14:47Z).
- **B2watch trong khe mù:** b2-spikes.log không có spike nào sau 10:24:36Z trên #251 — nhưng b2watch cũng chết ~12:02Z cùng lan; spike trên #252 sau 12:02Z (nếu có) KHÔNG được ghi — B2 #80 ĐẦY ĐỦ = 598 chỉ đếm tới 11:35:51Z (xem §6/§7; T5-271 đồng ý 598 — không có spike nào trong (10:35:51Z, 11:35:51Z) dù b2watch còn sống tới 12:02Z).

### §3b. Lan 271 trên #253 (relaunch sau #72)

| Lan | Boot | Relaunch | Pids ps-xác-minh (sampler / b2watch / marker-watch-cũ / marker-watch-271 / autotrigger / driver) | Mẫu main đầu (avail / balloon / load1) |
|---|---|---|---|---|
| 271 | #253 | 14:44:29–14:44:33Z | 13501 / 13474 / 13478 / 13477 / 13476 / 13475 (driver-253, đã done 15:33:01Z) | 14:44:29Z: 1.479.996 / 5.029.752 (78,06%) / 3,71 |

- **Gate-check trước relaunch:** 14:44:15Z — marker CLEAR (không W1-ACTIVE/DECODE-MEASURING nào ở 12 đường; P3-271 chưa mở S1 — S1 mở 14:51:45Z, sau relaunch 7 phút 16 giây).
- **Launch với `nohup ... >/dev/null 2>&1` — 0 file `*-nohup.out`** (như lan 270/270b). Kit `round271-t9/` lúc relaunch chỉ có file tạo TRƯỚC S1: `START-271.txt`, `b2watch-gated-271.sh`, `marker-watch-271.sh`, `t9-271-driver-253.sh`, `probe-once.py` (copy), `driver-253.out`, `headroom-253-log.txt`, `marker-watch.log` (mới, append).
- **Lưu ý pids:** lệnh launch echo pids 13466–13471 (pid của subshell `cd && nohup ... &`); pids trên bảng là pids thật xác minh bằng `ps` lúc 14:44:5xZ (sampler.sh 13501, b2watch-gated-271.sh 13474, marker-watch.sh cũ 13478, marker-watch-271.sh 13477, sampler-autotrigger.py 13476, t9-271-driver-253.sh 13475). Cùng quirk subshell như T9-270 ghi pids echo — dùng pids ps làm chuẩn.
- **Autotrigger LIVE** (`--live` + `T9_AUTOTRIGGER_LIVE=1`, `--round-dir` tuyệt đối `.../round265-t9/autotrigger-live/round265-t9`; log live tiếp nối `autotrigger-live/round265-t9/ram-sampler.log`; 51 mẫu live tới 15:34:30Z, kiểm trực tiếp).
- **Xác minh trực tiếp 14:44:53Z + 15:32:49Z:** cả 6 tiến trình sống (lúc 15:32:49Z đếm = 6). **Driver-253 thoát bình thường 15:33:01Z** sau close (không phải chết bất thường) — 5 tiến trình daemon còn lại vẫn sống lúc T9 nộp.
- **START-271.txt** viết 14:44Z (gate CLEAR, trước S1); mục bổ sung lan 271 + driver append 14:50:01Z (gate CLEAR — TRƯỚC S1 14:51:45Z đúng 104 s; bài học F-269-T9-3 — không sửa file tay trong cửa DECODE).

### §3c. /tmp wipe

- **WIPE #19 sau #72 — đếm TRỰC TIẾP lúc 14:44Z** (không chỉ trích tiền lệ): `find /tmp ! -newermt "2026-12-10 14:31:46 UTC"` = **0 kết quả**; /tmp chỉ còn 4 thư mục socket (`.ICE-unix` / `.X11-unix` / `.XIM-unix` / `.font-unix`, đều tạo 14:32Z sau boot 14:31:46Z); **0 file nào còn từ trước boot**. Tổng wipe: #17 sau #70, #18 sau #71, **#19 sau #72 (T9-271 đếm trực tiếp — hoàn tất chuỗi)**. T01-271 xác nhận độc lập bằng birth /tmp 14:32:09.784103590Z = boot+23,8 s.
- T9-271 không dùng /tmp cho dữ liệu (script + output đều trong kit `round271-t9/`); không mất gì theo wipe. (T5-271 viết nháp ở /tmp trong lúc DECODE — file của T5, không phải T9.)

## §4. Pin #251 — KHÔNG GHIM (T9 + T5 NHẤT TRÍ TUYỆT ĐỐI; parent quyết FINAL)

Boot `39eb89b3`, chết ~10:30:29Z thật theo #71 (btime ghi sổ #252 10:29:52Z — đồng hồ VM lag ~37 s, xem dưới). Script `t9-271-pin251.py` (copy nguyên `t9-270-pin249.py`, END = btime+40 s = 10:30:32Z theo tiền lệ T9-266 cho #239) + xcheck `t9-271-xcheck-pin251.py` (split-based, không regex) — **KHỚP TỪNG SỐ** (xem `t9-271-pin251-death.out` + `t9-271-xcheck-pin251-death.out`); **T5-271 §2a KHỚP T9 từng số headline** (hai phương pháp độc lập + xcheck awk/grep của T5 — xem T5-271 §2a/§6b). **Lưu ý nhãn:** header script ghi "(T5-268 phan; T9 KHONG phan truoc)" là nhãn template cũ — verdict KHÔNG GHIM dưới đây là phán của T9-271, T5-271 cùng phán, parent quyết FINAL.

- **102 mẫu main / 102 mẫu live** (08:49:11Z–10:30:26Z main / 08:49:15Z–10:30:17Z live). **0 CEIL cả hai sampler (0%); runs []; run dài nhất 0.** Mẫu đầu 76,43% @08:49:11Z (bal 4.924.940, avail 1.543.192 main / 1.621.740 live, load1 1,90/2,23). Mẫu cuối **76,99% @10:30:26Z** (bal 4.960.900, gap 1.482.924 = 23,01%, avail 1.596.016, load1 0,30) / **75,90% @10:30:17Z** (bal 4.890.816, gap 1.553.008 = 24,10%, avail 1.650.692, load1 0,17).
- Maxbal 86,68% @09:22:13Z (main) / @09:22:15Z (live) — KHỚP (f)-270. Minavail 612.080 @09:10:13Z (bal 4.461.980 = 69,24%) / live 449.188 @09:10:15Z (bal 4.461.980). Max-rise 315.164 kB/min cả hai (@09:49:18Z main / @09:49:16Z live); maxfall −1.572.864 kB/min (T5). Cặp cuối **+212.700 kB/min (main) / +218.324 kB/min (live) — ĐANG LEO NHANH**. Load1 ≥3 ở 51/102 mẫu.
- **Quỹ đạo (main):** 4.924.940 (08:49:11Z) → 5.585.720 đỉnh 86,68% (09:22:13Z) → 2.782.336 (43,18%, 09:40:16Z, load1 12,82 — máy rất bận, balloon rơi mạnh) → hồi lên 4.960.900 (76,99%, 10:30:26Z).
- **Khung đuôi — lệch đồng hồ ≥34 s, KHÔNG dùng btime thô:** btime ghi sổ #252 (10:29:52Z) SỚM HƠN mẫu cuối #251 (10:30:26Z/10:30:17Z) — naive tính bằng btime thô = **−34 s (main) / −25 s (live), ÂM, VÔ NGHĨA** (chính là bằng chứng lệch). T9 dùng END = btime + 40 s = 10:30:32Z (tiền lệ T9-266): naive 6 s main / 15 s live; off33 39/48 s; off40 46/55 s. T5 dùng thêm khung true-est 10:30:29Z (uptime #252, naive 3 s/12 s) — **cả ba khung đều cho cùng verdict** (xem dưới). Hai cách neo là một: naive của T9 = off40 của T5 (6 s/15 s; repin 282 s 47,05×; burst 247.154,0 kB/s — KHỚP từng số).
- **C1:** mẫu cuối 76,99%/75,90% — **XA CEIL (gap 23,01%/24,10%)**, khác hẳn #241 (96,58%) / #243 (96,96%) / #249 (96,45%). Dù cặp cuối đang leo nhanh, leo từ 77% lên CEIL cần **418 s (main) / 427 s (live)** ở tốc cặp cuối — gấp ~70× đuôi mù dài nhất.
- **C2: ĐẠT (không thể ghim lại) trên MỌI khung.** Repin @max-rise = **282 s (main) / 296 s (live)**. T9-naive (6 s/15 s): **47,05× / 19,71×**. True-est (3 s/12 s): 94,10× / 24,64×. T9-off40 (46 s/55 s, bảo thủ nhất): **6,14× / 5,38×** — vẫn ĐẠT hơn 5×. Không có khung nào lật (khác #243/#249: repin 42 s so với đuôi 44–55 s, biên 2 s).
- **C3: ĐẠT trên MỌI khung.** Burst-need trên T9-naive: 247.154,0 kB/s (main) / 103.533,9 kB/s (live) = **26,865× / 11,254×** BURST_MAX (9.200 kB/s). Trên T9-off40 (bảo thủ nhất): 32.237,5 / 28.236,5 kB/s = **3,504× / 3,069×** — vẫn ĐẠT hơn 3×.
- **C4: ĐẠT trên MỌI khung.** Bound = bal cuối + 9.200 × đuôi: T9-naive 5.016.100 (77,84%) / 5.028.816 (78,04%); T9-off40 (bảo thủ nhất) 5.384.100 (83,55%) / 5.396.816 (83,75%) — **xa CEIL 16–22%**, khác hẳn #249 (bound 98,02%/98,59% — gần như chạm CEIL).
- **Trạng thái lúc chết (ước lượng):** ở tốc cặp cuối (+212.700 kB/min): ~77,3% (main, 6 s) / ~76,6% (live, 15 s); ở tốc tối đa 315.164 kB/min: ~77,5% / ~77,2%; trên T9-off40: ~79,6% / ~79,4%. **Mọi ước lượng đều ở ~77–80%, xa CEIL.**
- **Kết luận: KHÔNG GHIM.** Balloon chưa bao giờ tới CEIL trên #251 (maxbal 86,68%), mẫu cuối xa CEIL 23%, và không thể ghim lại trong đuôi mù trên bất kỳ khung vật lý nào (C2/C3/C4 đều ĐẠT, biên ≥3× ngay cả ở khung bảo thủ nhất). **Điểm quyết cho parent (§14.2-271):** chấp nhận KHÔNG GHIM — không có điểm mơ hồ kiểu #243/#249 (không lật theo khung).
- **E-247:** #251 run CEIL dài 0 (< 10) — 0 ghìm mới trên #251; E-247 trên #252 xem §5 (T5-271 đề xuất +2 → 23, parent quyết).

## §5. Pin #252 — HỒ SƠ (T5-272/T9-272 phán FINAL); Pin #250 — KHÔNG CÓ DỮ LIỆU

- **Pin #250: KHÔNG CÓ DỮ LIỆU** (0 mẫu cả hai sampler — không daemon, không driver trên #250; T5-271 §2b + T2-271 §2 xác nhận). Không phán GHIM/KHÔNG GHIM/KĐDK trên dữ kiện trống.
- **Pin #252 (HỒ SƠ — #252 đã chết 14:31:46Z theo #72; T5-272/T9-272 phán FINAL): 91 mẫu/sampler** (10:32:10Z–12:02:13Z main / 10:32:14Z–12:02:15Z live — lan 270b chết giữa đời, xem §3a). **32 CEIL cả hai sampler (35,16%); runs [2, 13, 11, 6]** (main: run 2 @10:51:11–10:52:11Z; run 13 @10:56:11–11:08:11Z; run 11 @11:14:11–11:24:12Z; run 6 @11:51:13–11:56:13Z; live lệch +4 s). Maxbal 100,00% CEIL. Minavail **228.228 @11:53:13Z** main (bal CEIL, load1 0,49) / **258.608 @11:53:15Z** live (bal CEIL, load1 0,45) — cả hai trong run 6.
- Mẫu đầu 10:32:10Z bal 5.232.228 (81,20%) / avail 1.345.996 main (load1 1,62) / 10:32:14Z avail 1.431.540 live (load1 1,57). Mẫu cuối **12:02:13Z bal 5.972.556 (92,69%) / avail 739.284 main (load1 0,61)** / **12:02:15Z bal 5.972.556 / avail 734.076 live (load1 0,56)**. Cặp cuối **−97.280 kB/min (main) / −97.280 kB/min (live) — ĐANG RƠI** (12:01:13Z bal 6.069.836 → 12:02:13Z bal 5.972.556).
- **Đuôi mù 8.973 s** (12:02:13Z → chết 14:31:46Z) do lan 270b chết giữa đời — pin #252 không phán được chắc chắn từ dữ liệu quan sát (tiền lệ #247: đuôi mù 6.067–6.121 s → KĐDK-ish; #252 đuôi mù dài hơn).
- **Đính chính nhỏ cho T5-271 §2c (T9 kiểm trực tiếp bằng grep log thô):** T5 ghi "mẫu cuối 94,20% đang leo" — **94,20% = mẫu 12:01:13Z (bal 6.069.836), KHÔNG phải mẫu cuối**; mẫu cuối thật 12:02:13Z là 92,69% và ĐANG RƠI (−97.280 kB/min). T5-272 kiểm lại khi phán pin #252 FINAL. Không ảnh hưởng E-247 (các ghìm đều trong W270, trước đuôi mù).
- **E-247 (T5-271 §3 đề xuất, parent quyết): +2 → 23** — 2 ghìm mới trên #252 trong W270 (Ghìm I: run 2 + dip 3 @96,95% + run 13; Ghìm II: run 11). Run 6 (11:51–11:56Z) nằm NGOÀI W270 (kết thúc 11:35:51Z) nên không tính trong đợt 270. 2 là CẬN DƯỚI (đuôi mù 8.973 s). E-247 VẪN MỞ.

## §6. RAM-min — 270 ĐẦY ĐỦ (T9 v2 KHỚP T5 TUYỆT ĐỐI) + 271 LIVE

### §6a. RAM-min 270 ĐẦY ĐỦ = 341.796 main / 394.392 live (166/166 mẫu) — KHÔNG KỶ LỤC

- **Main: min 341.796 kB @10:59:11Z** (bal 6.443.824 = 100,00% CEIL, load1 0,30, #252) — **THAY frozen 612.080** (−270.284 kB; mẫu trong run CEIL 13 của #252, sau FREEZE-270). **Live: min 394.392 kB @10:59:15Z** (bal CEIL, load1 0,28) — **THAY frozen 449.188** (−54.796 kB).
- Chi tiết (từ `t9-271-full270-v2.out`, END sửa 11:35:51Z): main n=166 (08:49:11Z–11:35:12Z), maxavail 2.755.608 @10:06:22Z (43,80% GUARD), maxbal 6.443.824 (100,00%), mean 1.218.607,6, gateA 92/166, <512k 28, <300k 0, CEIL 26, ≥6M 46, load1max 15,62, maxgap 104 s (khe #71). Live n=166 (08:49:15Z–11:35:15Z), maxavail 3.050.708 @10:06:16Z (48,49% GUARD), mean 1.219.954,4, gateA 91/166, <512k 30, <300k 0, CEIL 26, ≥6M 45, load1max 15,62, maxgap 117 s.
- <512k bands (main): [4, 14, 2, 8] — band 14 là run CEIL 13 + dip (10:56–11:08Z); band 8 là run 11 (11:14–11:24Z). (Live): [1, 1, 4, 14, 2, 8].
- Theo boot (main): #251 n=102, min 612.080 @09:10:13Z; #252 n=64 (10:32:10Z–11:35:12Z), min 341.796 @10:59:11Z, CEIL 26. (Live tương tự: #251 min 449.188; #252 n=64, min 394.392 @10:59:15Z, CEIL 26.)
- **PHÁN KỶ LỤC: KHÔNG KỶ LỤC** (quy tắc parent (f)-266/(f)-268: kỷ lục đứng chỉ định nghĩa trên live 156.960 kB; RAM-min live đầy đủ 270 = 394.392 kB, cao hơn kỷ lục live tới 237.432 kB). Main 341.796 kB cũng không phải main thấp nhất từng quan sát (145.280 kB đợt 266 thấp hơn 196.516 kB). T5-271 §4 đồng ý KHÔNG KỶ LỤC; hai phương pháp độc lập KHỚP từng số (xem T5-271 §4a/§6b).
- **Đính chính v1 (F-271-T9-2):** `t9-271-full270.out` (v1, chạy 14:48Z) dùng END = 10:35:51Z (giờ FREEZE, copy từ script freeze) nên chỉ đếm lại số đóng băng (n=106, min 612.080/449.188) — SAI cửa sổ FULL (W270 kết thúc 11:35:51Z, theo tiền lệ FULL-269 của T9-270: n=112 gồm 17 mẫu sau FREEZE-269). T5-271 §6b(4b) phát hiện; T9 sửa END = 11:35:51Z trong script (dòng 20, ghi rõ FIX) và chạy lại v2 15:36:54Z (`t9-271-full270-v2.out`) — **KHỚP T5-271 từng số** (n=166, min 341.796/394.392, mean, gateA, bands, B2 598, live tổng 9.710, birefnet 0). File v1 giữ nguyên trong kit làm bằng chứng lỗi; v2 là bản đúng.
- **Khoảng mù trong W270:** đầu mù 1.250 s (#251, 08:28:21Z–08:49:11Z); khe #71 104 s main / 117 s live; #252 n=64 trong cửa (91 mẫu đời #252, 27 mẫu sau 11:35:51Z ngoài cửa). Min chỉ tính trên mẫu quan sát được.

### §6b. RAM-min 271 LIVE (snapshot 15:34:51Z, 51/51 mẫu — CHƯA đóng băng) = 395.296 main / 378.796 live

- **Main: min 395.296 kB @15:21:33Z** (bal 5.070.524 = 78,69%, load1 3,61, #253); maxavail 2.911.212 @14:54:31Z (46,27% GUARD); maxbal 5.545.252 (86,06%) @15:32:33Z; mean 1.470.650,3; gateA 37/51; <512k 1 (band [1]); <300k 0; CEIL 0; bal≥6M 0; load1max 9,18; maxgap 61 s. **Live: min 378.796 kB @15:10:30Z** (bal 4.537.924 = 70,42%, load1 2,42); maxavail 2.907.624 @14:54:30Z (46,22% GUARD); maxbal 5.495.156 (85,28%); mean 1.453.371,2; gateA 36/51; <512k 3 (bands [1, 1, 1]); <300k 0; CEIL 0; load1max 9,18; maxgap 60 s.
- Theo boot: chỉ #253 (n=51/51, đầu 14:44:29Z/14:44:30Z, cuối 15:34:33Z/15:34:30Z). **Đầu mù W271 518 s** (14:35:51Z–14:44:29Z, lan 270b đã chết + #72). **PHÁN KỶ LỤC (live): KHÔNG KỶ LỤC** (live 378.796 > kỷ lục 156.960; main 395.296 > main thấp nhất 145.280 đợt 266).
- Snapshot 15:25:32Z (41/42 mẫu) cho cùng min 395.296/378.796 — min ỔN ĐỊNH giữa hai snapshot; chỉ n/maxbal/mean thay đổi theo mẫu mới. Số ĐÓNG BĂNG (FREEZE ~16:35:51Z) thuộc T10-271/T9-272.
- Frozen copies 270 (đối chiếu): `ram-sampler-270FROZEN.log` 106 dòng / `live-270FROZEN.log` 106 dòng / `b2-270FROZEN.log` 598 block — v2 KHỚP frozen trong cửa freeze, và mở rộng thêm 60 mẫu #252 tới 11:35:51Z.

## §7. B2 / live / birefnet — 270 ĐẦY ĐỦ + 271 LIVE

### §7a. B2 #80 ĐẦY ĐỦ = 598 spike (KHÔNG ĐỔI so với đóng băng)

- Tổng 598 spike trong W270 [08:35:51Z, 11:35:51Z); đầu 08:50:32Z, cuối 10:24:36Z; load1max 16,00. **0 spike sau FREEZE-270 tới cuối cửa** (spike cuối 10:24:36Z < FREEZE 10:35:51Z) — FULL = FROZEN. Theo boot: #251 598, #252 0. Theo giờ: 08: 91, 09: 331, 10: 176. Top comm (13 mục, tổng 598 ✓): chrome 292, MainThread 96, WebKitWebProces 83, ffmpeg 48, hatch 32, python3 25, bash 15, stat 2, grep 1, privsep-test-fu 1, pgrep 1, exe 1, ffprobe 1. ps-still-top: 0.
- **Theo cửa DECODE-270 (spike, từ v2):** S1 27 (load1max 7,39; chrome 26, MainThread 1), G1 10 (load1max 3,71; bash 6, hatch 3, grep 1), D1a 187 (load1max 7,92; chrome 144, hatch 29, MainThread 13, privsep-test-fu 1). **Tổng trong cửa = 224; ngoài cửa = 374.** (Khác §8: §8 đếm FILE trong quét P3 — S1 38 / G1 3 / D1a 10 file; đây đếm SPIKE trong cửa.)
- **CAVEAT:** 598 là số quan sát được. B2 #80 có khe mù: đầu mù #251 1.250 s + khe #71 104/117 s; b2watch chết ~12:02Z cùng lan 270b nhưng sau cuối cửa W270 nên không ảnh hưởng #80. T9 không cộng bù.

### §7b. B2 #81 LIVE (271) = 289 spike (snapshot 15:34:51Z)

- Tổng 289 spike trong W271 tới 15:34:51Z; đầu 14:44:29Z, cuối 15:34:40Z; load1max 10,05. Theo boot: #253 289. Theo giờ: 14: 124, 15: 165. Top comm (7 mục, tổng 289 ✓): chrome 188, hatch 52, MainThread 34, find 6, ffmpeg 5, python3 3, ffprobe 1. ps-still-top: 0.
- Theo cửa DECODE-271: breakdown SKIPPED (P3 chưa chạy quét chính thức lúc T9 nộp — xem §8).

### §7c. Live #88 ĐẦY ĐỦ = KHÔNG ĐẠT (tổng 9.710); Live #89 LIVE = KHÔNG ĐẠT (tổng 9.701)

- **Live #88 ĐẦY ĐỦ:** 166 mẫu live trong W270, max avail **3.050.708 kB @10:06:16Z (#251) = 48,49% GUARD**; **0 lần chạm GUARD** → **KHÔNG ĐẠT** theo tiêu chí 2-liên-tiếp parent (f)-252 quyết. **Tổng live = 9.710** (9.544 + 166 mẫu live trong W270 = 9.710 ✓ — cộng từ mốc TRƯỚC frozen 9.544, không cộng từ tổng frozen 9.650; T5-271 §5/§6b đồng ý; kiểm bằng 2 cách: 9.544+166 = 9.710 và 9.650 frozen + 60 mẫu sau FREEZE = 9.710 ✓ — hai đường cộng KHỚP nhau).
- **Live #89 LIVE (271, snapshot 15:34:51Z): KHÔNG ĐẠT, tổng 9.701** (9.650 + 51 mẫu live trong W271; maxavail 2.907.624 kB @14:54:30Z = 46,22% GUARD, 0 lần chạm GUARD). **Birefnet 271 LIVE: 0 WOULD-FIRE** (51 mẫu live, consec≥1 = 0, max-consec 0); **tổng FIRE GIỮ 2.**
- **Birefnet:** 270 ĐẦY ĐỦ 0 WOULD-FIRE (166 mẫu live, consec≥1 = 0, max-consec 0); 270 đóng băng 0 WOULD-FIRE (106 mẫu). **Tổng FIRE GIỮ 2.**

## §8. DECODE-271 — P3 chưa quét chính thức lúc T9 nộp; T9 1 file trong cửa (F-271-T9-1)

- **Cửa (T4 chain-t4.log, poll-based + marker mtimes — P3 chưa công bố `decode-271-windows.txt`):** **S1 [14:51:45Z, 14:54:49Z]** (marker flag 0→1 giữa poll #9 14:51:00Z và #10 14:51:45Z; 1→0 giữa poll #13 14:54:04Z và #14 14:54:49Z; dài ~184 s theo poll); **G1 [14:54:49Z, ~14:55:44Z]** (marker vắng — file `DECODE-MEASURING` birth 14:55:44.344735819Z cả hai đường `hidden_files/` + `repo-1/`); **D1a [14:55:44Z, 15:32:33Z]** (driver-271 log: "15:32:33 MARKER DECODE-MEASURING GO (trap, driver-271 ket thuc/bi kill)"; marker-watch-271 ghi PRESENT 15:32:32Z → CLEAR 15:32:52Z; poll-based DONG 15:32:38Z giữa poll #63 flag=1 15:31:52Z và #64 flag=0 15:32:38Z — DONG poll trễ hơn GO thật 5 s do granularity 45 s). Driver long/a/b/c/d 5/5 OK att1 (long 15:01:03Z, a 15:11:46Z, b 15:17:15Z, c 15:25:02Z, d ~15:31Z — xem driver-271.log).
- **Quét chính thức của P3 CHƯA CHẠY lúc T9 nộp** (không có `decode-scan271-out.txt` / `decode-271-windows.txt` trên đĩa lúc 15:36Z) — số F do P3/T10 phán từ file quét đó. T9 tự báo trước 1 file dưới đây để T10 đối chiếu.
- **T9: 1 file ghi tay trong cửa (F-271-T9-1, xem §12a).** `round271-t9/t9-271-live271.out` — viết 15:25:32Z bởi job nền sleep (đặt trước lúc 14:50Z), RƠI TRONG D1a (marker present 14:55:44Z–15:32:33Z). Mọi file T9 khác tạo/sửa đều TRƯỚC S1 mở 14:51:45Z: kit + script 14:44–14:49Z; pin/full270/live271-script 14:46:52–14:49:43Z; START-271.txt append 14:50:01Z (TRƯỚC S1 đúng 104 s; gate CLEAR kiểm 14:50:01Z).
- **Driver-253 mid/close KHÔNG rơi trong cửa (đúng thiết kế):** mid DEFERRED 23× (first-blocked 15:09:35Z, gate-clear 15:32:35Z) rồi probe 15:32:38Z; close probe 15:33:01Z — cả hai SAU GO thật 15:32:33Z (chỉ DONG poll 15:32:38Z trễ hơn mid 3 s do granularity — xem §10). Dòng "DEFERRED 23x" ghi 15:32:35Z cũng sau GO thật.
- **Daemon-append trong cửa (caveat, 0 F):** `round265-t9/b2-spikes.log` (spike ghi liên tục trong D1a — b2watch chỉ gate bởi W1, không gate bởi DECODE), `ram-sampler.log` / `autotrigger-live/.../ram-sampler.log` / `marker-watch.log` (cả hai lan) ghi liên tục qua các cửa. Mtime của các log này tại lúc P3 quét sẽ quyết định chúng có xuất hiện trong quét không — **caveat đứng theo bài học (7)-264 + (n)-269/(n)-270: log daemon liên tục thoát quét mtime, KHÔNG cộng F** (tiền lệ: `b2-spikes.log` caveat 0 F ở (n)-270; `replay-watch-269.log` caveat 0 F ở (n)-269). T9 ghi rõ để T10/parent áp caveat — không tự báo F cho daemon-append.
- **Lưu ý cho T10/parent:** file `t9-271-live271.out` (v1 snapshot) được GIỮ NGUYÊN mtime 15:25:32Z làm bằng chứng F-271-T9-1; snapshot mới viết vào file KHÁC (`t9-271-live271-final.out`, 15:34:51Z, sau GO) — không ghi đè để xóa dấu vết.

## §9. W1-271 — 0 cửa tới 15:34:51Z (T4 phán FINAL)

- **W1-271: 0 cửa tới 15:34:51Z.** T4-271 poller chạy từ 14:44:55Z (poll 45 s, deadline 17:00:00Z, ngân sách 3 attempt); gate chưa mở (poll #66 15:34:09Z: blockers=0, load1 1,68, load5 2,68, RAMavail 842 MB, postboot_exit=0, t5flag chưa có, gate0=T4-check-only). `chain-t4.log` chưa có dòng attempt nào tới 15:34:51Z.
- **Poller TẠM DỪNG trong DECODE (giải thích, không phải chết):** poll-t4.log dừng ở poll #15 (14:55:34Z) trong lúc marker DECODE present; poller vẫn sống (pid 16125, `do_wait`, con `sleep 45` đang chạy); sau GO, các poll #16–#64 flush dồn lúc 15:32:38Z (poll #64 15:32:38Z) — poller buffer trong lúc DECODE theo thiết kế `markers_on` + `log_write` (tránh F-227-T4-2: không lưu snapshot trong DECODE). T4-271 giải thích chi tiết trong LIMITS của mình; T9 chỉ ghi nhận quan sát.
- **T9 xác nhận độc lập:** 0 spike b2watch trong cửa W1 (không có cửa); marker W1-ACTIVE vắng ở mọi lần kiểm của T9 (14:41Z, 14:44Z, 14:46Z, 14:48Z, 14:49Z, 14:50Z, 15:25Z, 15:26Z, 15:27Z, 15:32Z, 15:34Z, 15:36Z); 0 lần ghi T9 trong W1.
- **FINAL (tới 15:34:51Z): 0 cửa W1.** Các cửa W1 (nếu mở sau 15:34:51Z, trước deadline T4 17:00:00Z) thuộc T4 phán FINAL; T9-272 không cần cập nhật W1-271 nữa (trừ khi T10 yêu cầu).

## §10. ENOSPC / driver

- **ENOSPC #252 = 0 FINAL (đủ 3/3 điểm)** — driver-252 (T9-270, pid 2330, khởi 10:32:15Z, gate CLEAR): relaunch 0 @10:32:16Z, mid 0 @10:57:18Z, close 0 @11:12:19Z; headroom 30.000 xuyên suốt, ceiling 64.256; enospc=0/inotify=0/failed=0 cả 3 điểm; "driver-252 done 11:12:19Z". **KHỚP T2-271 §3 TUYỆT ĐỐI** (T2 phán độc lập từ cùng dữ liệu driver-252, khớp từng số + từng timestamp — T2-271 §3 ghi rõ "KHÔNG XUNG ĐỘT" với T9-271). T9-271 phán lại độc lập từ file gốc (đọc trực tiếp 14:40Z), không phán theo lời T2.
- **ENOSPC #250 = NO DATA (0/3 điểm)** — không driver nào từng chạy trên #250 (không có `t9-*-driver-250.sh` / `driver-250.out` / `headroom-250-log.txt` nào; 0 mẫu sampler trên #250; khoảng liên-đợt 04:52:37Z–08:28:21Z không có T9 nào trực). Xác nhận T2-271 §2 (3 bằng chứng đĩa độc lập) + (e)-270. Cùng loại với #242/#247.
- **ENOSPC #253 = 0 (đủ 3/3 điểm)** — driver-253 (pid 13475, khởi 14:44:29Z, gate CLEAR): relaunch 0 @14:44:33Z, mid 0 @15:32:38Z, close 0 @15:33:01Z; headroom 30.000 xuyên suốt, ceiling 64.256; enospc=0/inotify=0/failed=0 cả 3 điểm; "driver-253 done 15:33:01Z".
  - **Mid bị DEFERRED 23× (đúng thiết kế):** mid_epoch 15:09:29Z rơi trong lúc DECODE PRESENT — `wait_gate` chặn từ 15:09:35Z tới gate-clear 15:32:35Z, rồi probe chạy 15:32:38Z. **Deadline TƯƠNG ĐỐI (như driver-251/252) đã cứu mid khỏi bị bỏ qua** — với cửa sổ HM== cố định của driver-248/249, mid đã mất. Close (epoch 15:24:29Z, cũng đã qua lúc gate clear) chạy ngay sau mid 15:33:01Z. Cả hai điểm vẫn đo được, chỉ trễ giờ — ghi rõ thời gian thật, không ghi theo kế hoạch.
  - **Caveat giờ (ghi rõ, không giấu):** DONG poll của D1a là 15:32:38Z (poll #64 đầu tiên thấy flag=0) — mid probe 15:32:38Z trùng giờ này, nhưng GO THẬT là 15:32:33Z (driver-271 log) và gate-clear của driver là 15:32:35Z — cả hai đều SAU GO thật; mid/close KHÔNG rơi trong cửa DECODE thật, chỉ trùng giờ poll do granularity 45 s. Dòng "DEFERRED 23x" ghi 15:32:35Z cũng sau GO thật.
- **ENOSPC #248 = UNDETERMINED (1/3 điểm, relaunch 0 duy nhất); ENOSPC #249 = 0 FINAL (đủ 3/3 điểm)** — T2-270 đã phán (khớp đề xuất T9-269; xem T2-270 LIMITS §1/§2). Chuỗi/set theo T2-271 §5: #250 NO DATA không nối chuỗi (tiền lệ: NO DATA không tính là UNDETERMINED); set ENOSPC GIỮ 87 (chỉ #248 UNDETERMINED + #249/#251/#252/#253 = 0; #250 không có dữ liệu nên không vào set). Parent quyết nếu muốn đếm khác.
- Driver script trong kit `hidden_files/round271-t9/`: `t9-271-driver-253.sh` (header btime ĐÚNG 1796913106 = 14:31:46Z — đã verify bằng `date -d`, như driver-251/252), `probe-once.py` (copy từ round270-t9; inotify headroom probe, cap 30.000, dùng /tmp tạm thời rồi dọn — /tmp đã wipe sau #72, probe không giữ trạng thái trong /tmp).

## §11. Reboot — #72 (trước đợt mở, #252→#253)

| Reboot | Thời điểm (giờ mới) | Boot chết → boot mới | Sống của boot chết | Ghi chú |
|---|---|---|---|---|
| #70 | 08:28:21Z | #250 → #251 | #250: 12.944 s | TRƯỚC đợt 270; parent (b)-270 đã phán THẬT |
| #71 | 10:29:52Z (ghi sổ; ~10:30:29Z thật) | #251 → #252 | #251: 7.291 s (ghi sổ) / ~7.308 s (thật) | GIỮA đợt 270; parent (b)-270 đã phán THẬT; giết lan 270 + session sleep của T9 |
| #72 | 14:31:46Z | #252 → #253 | #252: 14.514 s | ~4 phút TRƯỚC khi đợt 271 mở (14:35:51Z); giết lan 270b? KHÔNG — lan 270b đã chết trước đó ~12:02Z (xem §3a) |

- Kernel GIỮ 7.0.0-56-generic xuyên suốt #247–#253. Boot_id: #251 `39eb89b3-501f-4915-9adc-a7b80b27f974` (btime 1796891301), #252 `0a46ad2b-dcb0-413c-8074-895c13b77000` (btime 1796898592 — ghi sổ; giờ chết thật ~10:30:29Z theo uptime #252, T5-271 §2a), #253 `ce8080be-2d4a-4c26-98f1-917a37bf4c2a` (btime 1796913106 — kiểm trực tiếp `/proc/stat` + `/proc/sys/kernel/random/boot_id` lúc 14:40Z; T01-271/T2-271/T5-271 khớp từng số).
- **#72 THẬT/KHÔNG thuộc parent** (T01-271 chỉ BÁO CÁO sự kiện, KHÔNG phán — tiền lệ #67/#68/#70/#71; T01-271 §3). T9 ghi nhận: #252 sống 14.514 s (4h01m54s) rồi chết 4 phút trước khi đợt mở; không có dữ kiện nào cho thấy #72 là giả (không có can thiệp tay nào trong khoảng liên-đợt được ghi nhận; không có lane nào chạy lúc 14:31:46Z — đợt 270 đã đóng, đợt 271 chưa mở); ổ đĩa KHÔNG đầy (driver-253 relaunch headroom 30.000, enospc=0). **Nguyên nhân #72 CHƯA XÁC MINH ĐƯỢC** (T01-271 §3 — journal volatile chỉ giữ boot hiện tại; không kit nào ghi trigger reboot).
- **Lệch đồng hồ đo được: #251→#252 ≥34 s** (mẫu cuối #251 10:30:26Z đồng hồ cũ vs btime #252 10:29:52Z đồng hồ mới; T5-271 bổ sung bằng chứng uptime: #252 uptime 2 phút lúc 10:32:29Z → boot ~10:30:29Z thật, lag ~37 s). #252→#253: chưa đo trực tiếp (mẫu cuối #252 12:02:13Z đồng hồ cũ, btime #253 14:31:46Z — không kề nhau, không đo được lệch; T9-272 đo khi có cơ hội).
- **Máy đang reboot ~1 lần/2–4 giờ quanh đợt 270–271** (#70→#71 cách nhau 2h01m31s; #71→#72 cách nhau 4h01m54s); nhịp đã chậm lại so với đợt 269 (8 reboot trong ~11h).

## §12. F tự báo + đính chính của T9

### §12a. F tự báo: F-271-T9-1 (1 file trong D1a) + F-271-T9-2 (sai cửa sổ FULL v1, đã sửa)

- **F-271-T9-1 — 1 file T9 trong cửa D1a-271 (MỚI, tự báo):** `round271-t9/t9-271-live271.out` viết **15:25:32Z** trong D1a (marker DECODE-MEASURING present 14:55:44Z–15:32:33Z; cửa D1a poll-based [14:56:19Z, 15:32:38Z]). Nguyên nhân: job nền `sleep 2120` đặt trước lúc 14:50Z (khi chưa biết D1a sẽ kéo dài tới 15:32Z) chạy snapshot + ghi .out mà KHÔNG kiểm marker trước khi ghi — đúng mẫu F-269-T9-1 (viết output phân tích trong cửa DECODE). File là output phân tích (snapshot RAM-min/B2/live), không phải source repo-1; số đo trong file vẫn đúng (min 395.296/378.796 ổn định qua cả hai snapshot) — nhưng lỗi kỷ luật ghi file thì đứng. **Bài học:** không đặt job nền ghi file mù trong lúc vòng lặp đang chạy; job chờ phải CHỈ ĐỌC (như waiter GO 15:28–15:32Z đã làm đúng), và lần ghi nào cũng phải gate-check NGAY TRƯỚC khi ghi. File v1 giữ nguyên mtime làm bằng chứng (không ghi đè để xóa dấu vết — xem §8).
- **F-271-T9-2 — script full270 v1 sai cửa sổ FULL (MỚI, tự báo; ĐÃ SỬA trước khi nộp):** `t9-271-full270.py` v1 dùng `END270 = 10:35:51Z` (giờ FREEZE, copy từ script freeze `t9-270-freeze270.py`) thay vì `11:35:51Z` (cuối cửa W270) — v1 chỉ đếm lại số đóng băng (n=106, min 612.080/449.188). T5-271 §6b(4b) phát hiện khi đối chiếu; T9 sửa END trong script (ghi rõ FIX) và chạy lại v2 15:36:54Z — **KHỚP T5-271 từng số** (n=166, min 341.796/394.392, live tổng 9.710). File v1 giữ nguyên trong kit làm bằng chứng lỗi. **Bài học (theo T5-271 §7b):** khi copy script freeze sang script "full", kiểm END của script T9 trước khi trích — đừng tin tên file.
- **F-269-T9-1/2/3 KHÔNG tái phát theo nghĩa cũ, nhưng F-271-T9-1 là TÁI PHÁT MẪU:** (1) F-269-T9-1 (sửa script phân tích trong cửa) — tái phát dưới dạng mới: job nền ghi .out trong D1a (không phải sửa script, mà là ghi output — cùng gốc: ghi file trong cửa mà không gate-check ngay trước); (2) không tạo script driver nào trong cửa (driver-253 viết 14:44Z, TRƯỚC S1); (3) không sửa `START-271.txt` trong cửa (append 14:50:01Z, TRƯỚC S1 104 s).
- **Không có lần ghi TAY nào khác của T9 trong bất kỳ cửa S1/G1/D1a hay cửa W1 nào:** mọi file T9 khác tạo trước S1 (14:51:45Z) hoặc sau GO (15:32:33Z); daemon-append thoát quét mtime (xem §8).
- **Sau GO (15:32:33Z), T9 viết/chạy:** snapshot final `t9-271-live271-final.out` (15:34:51Z, gate CLEAR kiểm 15:34:51Z) + sửa script full270 + chạy v2 (15:36:54Z, gate CLEAR kiểm 15:36:54Z) + LIMITS này (gate CLEAR — xem §12b). **0 F mới sau GO.**

### §12b. Gate-check trước khi viết LIMITS/.done/paths (bài học F-266-T9-1 + F-269-P2-1 + (o)-270)

- **Gate-check 14:41:17Z** (trước khi kiểm tra trạng thái daemon): CLEAR — không marker nào (ls trực tiếp 12 đường).
- **Gate-check 14:44:15Z** (ngay trước khi tạo kit + viết START-271.txt + relaunch lan 271): CLEAR.
- **Gate-check 14:46:52Z** (ngay trước khi copy + chạy pin/xcheck #251): CLEAR — S1 mở 14:51:45Z, sau đó ~5 phút.
- **Gate-check 14:48:11Z** (ngay trước khi viết + chạy full270 v1): CLEAR.
- **Gate-check 14:49:43Z** (ngay trước khi viết live271 script): CLEAR.
- **Gate-check 14:50:01Z** (ngay trước khi append START-271.txt): CLEAR — S1 mở 14:51:45Z, sau đó 104 s.
- **Gate-check 15:34:51Z** (ngay trước khi chạy snapshot final — snapshot ghi `t9-271-live271-final.out`): CLEAR — GO 15:32:33Z, W1 chưa mở.
- **Gate-check 15:36:54Z** (ngay trước khi sửa script full270 + chạy v2): CLEAR.
- **Gate-check TRƯỚC KHI VIẾT LIMITS NÀY: xem báo cáo nộp của T9** (kiểm ngay trước khi ghi; marker đã dọn từ GO 15:32:33Z, W1 chưa mở — T4 poll #66 15:34:09Z gate chưa mở).
- `.done` tạo SAU khi LIMITS này chốt; `.done` tạo LẠI sau lần sửa LIMITS cuối cùng (nếu có) — xem §15.

### §12c. Đính chính (T9-271 tự phát hiện + T5-271 phát hiện)

1. **Full270 v1 sai cửa sổ (F-271-T9-2, xem §12a):** v1 (END = FREEZE) chỉ đếm lại số đóng băng; v2 (END = 11:35:51Z) mới là FULL đúng — đã sửa và khớp T5 từng số. T5-271 §6b(4b) phát hiện; T9 xác nhận và sửa.
2. **T5-271 §2c "mẫu cuối #252 94,20% đang leo" — KIỂM LẠI BẰNG GREP TRỰC TIẾP, KHÔNG KHỚP:** 94,20% = mẫu 12:01:13Z (bal 6.069.836); mẫu cuối thật 12:02:13Z là 92,69% (bal 5.972.556) và ĐANG RƠI (−97.280 kB/min). T5-272 kiểm lại khi phán pin #252 FINAL (xem §5). Không ảnh hưởng E-247 hay RAM-min 270 FULL.
3. **Pids lan 271 (đính chính phương pháp ghi):** lệnh launch echo pids 13466–13471 là pid subshell; pids thật xác minh bằng `ps` là sampler 13501 / b2watch 13474 / marker-cũ 13478 / marker-271 13477 / autotrigger 13476 / driver-253 13475 (xem §3b). START-271.txt ghi pids echo — dùng pids ps trong LIMITS này làm chuẩn.
4. **Đính chính đợt 270 — KIỂM LẠI, TẤT CẢ ĐÚNG (như T9-270 §12c đã ghi):** không có đính chính mới cho đợt 270 ngoài F-271-T9-2 (về cách đếm FULL của chính T9-271, không phải số của T9-270).

## §13. Theo dõi F-269-T9-1/2/3 + F-270-* (bàn giao (q)-270)

- **F-269-T9-1: TÁI PHÁT DƯỚI DẠNG MỚI (F-271-T9-1)** — job nền ghi .out trong D1a mà không gate-check ngay trước khi ghi (xem §12a). Bài học đứng (mở rộng): gate-check phải ĐIỀU KIỆN HÓA lần ghi bằng `&&`/exit tường minh, không bao giờ nối bằng `;` — và KHÔNG đặt job nền ghi file mù trong lúc vòng lặp đang chạy; job chờ phải chỉ đọc.
- **F-269-T9-2/3: KHÔNG tái phát trong 271** (không tạo script driver trong cửa; không sửa `START-271.txt` trong cửa).
- **F-270-T4-1/T4-2, F-270-T56-1, F-270-T8-1/T8-2, F-270-T1-1/T1-2, F-270-T01-1:** thuộc các lane tương ứng (T4/T56/T8/T1/T01-271 theo dõi; T9 không phán thay). **F-270-T8-2** (T2 fail-loud chạy chồng driver live): T8-271 sửa test theo (q)-270 — T9 ghi nhận, không phán.
- **F-269-T4-1/2/3:** thuộc T4-271 (T4-271 kit đã có `check-files-271.sh`; T9 không phán thay).

## §14. Handoff cho T9-272

- **RAM-min 271 ĐẦY ĐỦ / B2 #81 ĐẦY ĐỦ / live #89 ĐẦY ĐỦ — CHƯA ĐÓNG BĂNG (snapshot LIVE tới 15:34:51Z):** RAM-min 271 LIVE = 395.296 main / 378.796 live (51/51); B2 #81 LIVE = 289 spike; live #89 LIVE = KHÔNG ĐẠT, tổng 9.701; birefnet 271 LIVE = 0 WOULD-FIRE, tổng FIRE GIỮ 2. **FREEZE-271 ~16:35:51Z — T10-271 freeze; T9-272 đếm FULL với cửa W271 = [14:35:51Z, 17:35:51Z) (lưu ý bài học F-271-T9-2: END = cuối cửa, KHÔNG phải giờ FREEZE).** Đầu mù W271 518 s; #253 n=51 tới 15:34:51Z (lan 271 còn chạy).
- **Pin #251: KHÔNG GHIM (T5-271 + T9-271 nhất trí tuyệt đối)** — parent quyết FINAL ở §14.2-271 (điểm quyết: chấp nhận KHÔNG GHIM; không có điểm mơ hồ kiểu #243/#249 — xem §4).
- **Pin #252: T5-272/T9-272 phán FINAL — #252 ĐÃ CHẾT 14:31:46Z theo #72** (hồ sơ đầy đủ §5: 91 mẫu/sampler, 32 CEIL, runs [2, 13, 11, 6], maxbal CEIL, minavail 228.228/258.608, mẫu cuối 92,69% đang rơi −97.280 kB/min, đuôi mù 8.973 s). **Lưu ý khung đuôi:** lệch đồng hồ #251→#252 ≥34 s (btime ghi sổ SỚM HƠN mẫu cuối) — tính khung đuôi bằng off33/off40 + khung T9-END (btime+40 s) như #251, không dùng btime thô; và đối chiếu đính chính §12c(2) (94,20% là mẫu 12:01:13Z, không phải mẫu cuối).
- **Pin #253: T5-272/T9-272 phán FINAL khi #253 chết** (lan 271 đang chạy; driver-253 đã done).
- **E-247: T5-271 đề xuất +2 → 23 (parent quyết)** — 2 ghìm mới trên #252 trong W270 (Ghìm I: run 2 + dip 3 @96,95% + run 13; Ghìm II: run 11). E-247 VẪN MỞ (quyết thuộc parent/T1).
- **ENOSPC #253 = 0 (3/3 điểm — T9-271 phán, §10).** Driver-253 đã done 15:33:01Z; không còn driver nào chạy trên #253. T9-272 chỉ cần driver-254 khi có reboot mới (dùng deadline TƯƠNG ĐỐI start+1500s/+2400s như driver-251/252/253; gate-check trước mỗi probe — mid/close defer đúng thiết kế khi DECODE present).
- **Daemon lan 271 ĐANG CHẠY trên #253** (5 tiến trình còn sống lúc nộp: sampler 13501 / b2watch-gated-271 13474 / marker-watch-cũ 13478 / marker-watch-271 13477 / autotrigger 13476; driver-253 đã done 15:33:01Z). Nếu #253 chết, relaunch lan mới (0 file nohup.out — redirect → /dev/null; autotrigger PHẢI dùng `--round-dir` tuyệt đối + `T9_AUTOTRIGGER_LIVE=1`).
- **Lan 270b có chết giữa đời #252 không? — CÓ (ĐÃ TRẢ LỜI, xem §3a).** Mẫu "chết không do reboot" TÁI PHÁT lần thứ 3 (lan 268f → lan 4 → lan 270b). **T9-272 theo dõi lan 271 sát:** nếu lan 271 chết giữa đời #253, kiểm tra NGAY 4 log + journalctl/dmesg trong vòng 10 phút quanh giờ chết để bắt nguyên nhân khi còn nóng (T9-271 kiểm muộn 2h40m, không còn dấu vết).
- **W1-271: 0 cửa tới 15:34:51Z.** T4 deadline 17:00:00Z, ngân sách 3 attempt — các cửa (nếu mở sau 15:34:51Z) thuộc T4 phán FINAL; T9-272 không cần cập nhật W1-271 nữa (trừ khi T10 yêu cầu).
- **Reboot #72 + WIPE #19:** #72 (14:31:46Z, #252→#253) thuộc parent/T01-272 phán THẬT/KHÔNG; /tmp WIPE #19 đếm trực tiếp 14:44Z (0 file tiền-boot). **Lệch đồng hồ #251→#252 ĐÃ ĐO: ≥34 s** (mẫu cuối #251 10:30:26Z đồng hồ cũ vs btime #252 10:29:52Z đồng hồ mới; T5 bổ sung uptime → chết thật ~10:30:29Z, lag ~37 s) — dùng khi T9-272 tính khung đuôi pin #252.
- **DECODE-271 caveat:** daemon-append trong D1a (xem §8) — T10/parent áp caveat 0 F. **F-271-T9-1 (1 file trong D1a)** — T10 đếm từ quét P3 (chưa chạy lúc T9 nộp).
- **Nợ đứng (không đổi):** RAM-min 169.860 kB đợt 210 (live, #144) kỷ lục-hay-không chưa quyết; oversize 6,4 MB chưa quyết; TTS 39 cấm kiểm lại; `ci-security.yml` 403 chờ user; OUTAGE 8.406 s đợt 179 nguyên nhân chưa rõ (host-side); DR vẫn off; G1 deinterlace chờ quyết user.
- **Bài học mới cho T9-272:** (1) KHÔNG đặt job nền ghi file mù trong lúc vòng lặp đang chạy — job chờ phải CHỈ ĐỌC; mọi lần ghi đều gate-check NGAY TRƯỚC khi ghi (F-271-T9-1). (2) Khi copy script freeze sang script "full", kiểm END = cuối cửa W, KHÔNG phải giờ FREEZE (F-271-T9-2). (3) Khi lan daemon chết giữa đời, kiểm journalctl/dmesg NGAY trong vòng 10 phút quanh giờ chết (T9-271 kiểm muộn 2h40m, mất dấu vết). (4) Ghi pids daemon bằng `ps`, không dùng pids echo của lệnh launch (subshell quirk). (5) DONG poll của DECODE trễ hơn GO thật ~5 s (granularity 45 s) — đối chiếu giờ ghi file với GO thật trong driver log, đừng chỉ dùng giờ poll.

## §15. Trạng thái nộp — BẢN NỘP SAU GO (15:32:33Z), TRƯỚC FREEZE (~16:35:51Z)

- [x] LIMITS → `~/workspace/repo-1/docs/PHASE9_ROUND271_T9_LIMITS.md` — viết SAU GO (15:32:33Z), gate CLEAR (xem §12b). Stat cuối cùng của file xem báo cáo nộp của T9 (parent kiểm độc lập bằng `stat`/`md5sum`).
- [x] `.done` (0 B) tạo SAU khi LIMITS chốt (xem dưới).
- [x] Paths `~/workspace/repo-1-push/paths-loop/phase9-round271-t9.txt` (NUL-delimited, chỉ file text — LIMITS + .done, theo mẫu 269/270: 2 entry).
- [x] **BẢN NỘP SAU GO, TRƯỚC FREEZE:** snapshot final chạy 15:34:51Z (gate CLEAR) — §6b/§7b/§7c đã điền số LIVE 271; full270 v2 chạy 15:36:54Z (gate CLEAR) — §6a/§7a/§7c đã điền số ĐẦY ĐỦ 270 KHỚP T5-271; §2/§9 cập nhật W1-271 = 0 cửa tới 15:34:51Z; §3/§10/§11 thêm lan 271 + driver-253 + reboot #72 + WIPE #19; `.done` tạo SAU lần sửa LIMITS cuối cùng (xem dưới). Nộp trước hạn cứng 17:35:51Z.

## Phụ lục — dấu vết dữ liệu gốc (mọi số đều truy được)

- Sampler/live log: `round265-t9/ram-sampler.log` (1.151 dòng lúc 14:41Z: #251 102, #252 91, #253 từ 14:44:29Z) + `round265-t9/autotrigger-live/round265-t9/ram-sampler.log` (1.152 dòng lúc 14:41Z: #251 102, #252 91, #253 từ 14:44:30Z).
- B2: `round265-t9/b2-spikes.log` (GATE-SUPPRESSED vẫn 3 dòng từ 266: 57+19+5 = 81).
- Marker: `round271-t9/marker-watch.log` (CLEAR 14:44:29Z–14:51:25Z; PRESENT DECODE 14:51:45Z–15:32:32Z; CLEAR từ 15:32:52Z — theo T5-271 §7b; T9 kiểm trực tiếp lúc 15:32:49Z) + `round265-t9/marker-watch.log` (lan cũ; ghi cuối 12:02:34Z) + `round270-t9/marker-watch.log` (ghi cuối 12:02:35Z).
- Pin: `round271-t9/t9-271-pin251.py` + `t9-271-pin251-death.out` + `t9-271-xcheck-pin251.py` + `t9-271-xcheck-pin251-death.out` (script + xcheck KHỚP từng số headline; T5-271 §2a/§6b KHỚP T9 từng số).
- Full-270: `round271-t9/t9-271-full270.py` (END sửa 11:35:51Z — FIX F-271-T9-2) + `t9-271-full270-v2.out` (RAM-min 270 FULL / B2 #80 FULL / live #88 FULL; KHỚP T5-271 từng số) + `t9-271-full270.out` (v1, END sai — giữ làm bằng chứng lỗi). Frozen copies 270: `round270-t9/ram-sampler-270FROZEN.log` (106 dòng) + `live-270FROZEN.log` (106 dòng) + `b2-270FROZEN.log` (598 block).
- Live-271: `round271-t9/t9-271-live271.py` + `t9-271-live271-final.out` (snapshot 15:34:51Z, gate CLEAR — số LIVE 271) + `t9-271-live271.out` (snapshot 15:25:32Z — F-271-T9-1, giữ nguyên mtime làm bằng chứng).
- DECODE: `round271-p3/decode-scan271.py` (quét chính thức CHƯA CHẠY lúc T9 nộp) + `round271-p3/early-rate271.log` (14/17 = 82,4%, SAMPLER271-ON 15:20:54Z) + `round271-p3/driver-271.log` (long/a/b/c/d 5/5 OK att1; GO 15:32:33Z) + `round271-t4/chain-t4.log` (S1 [14:51:45Z, 14:54:49Z]; D1a [14:56:19Z, 15:32:38Z] poll-based) + `round271-t4/poll-t4.log` (poll #66 15:34:09Z).
- ENOSPC: `round271-t9/driver-253.out` + `headroom-253-log.txt` + `t9-271-driver-253.sh` (relaunch 0 @14:44:33Z; mid DEFERRED 23×, probe 0 @15:32:38Z; close 0 @15:33:01Z; done 15:33:01Z); driver-252: `round270-t9/driver-252.out` + `headroom-252-log.txt` (relaunch/mid/close đều 0).
- Lan 271: relaunch 14:44:29–14:44:33Z trên #253 (pids ps 13501/13474/13478/13477/13476/13475); mẫu đầu main 14:44:29Z (avail 1.479.996, bal 5.029.752 = 78,06%, load1 3,71); /tmp WIPE #19 đếm trực tiếp 14:44Z; lan 270b chết giữa đời #252 ~12:02:13–12:02:35Z (4 log độc lập + journalctl/dmesg 0 dòng OOM/kill).
- Đối chiếu: T5-271 LIMITS `docs/PHASE9_ROUND271_T5_LIMITS.md` (49.145 B — pin #251 KHÔNG GHIM FINAL, #250 KHÔNG CÓ DỮ LIỆU, #252 hồ sơ 91 mẫu/32 CEIL/runs [2,13,11,6], RAM-min 270 FULL 341.796/394.392 KHỚP T9 v2, E-247 +2 → 23 đề xuất, Replay #251 FULL FINAL, POSTBOOT #251/#252 PASS FINAL); T2-271 LIMITS `docs/PHASE9_ROUND271_T2_LIMITS.md` (12.233 B — (m) #250 = 1 FINAL, ENOSPC #250 NO DATA / #252 0 FINAL KHỚP T9, OUTAGE #28 + #29 trong cửa liên-đợt sau hạn cứng 270); T01-271 LIMITS `docs/PHASE9_ROUND271_T01_LIMITS.md` (16.626 B — #72 báo cáo sự kiện, GAP §197 append 14:46:13Z, survey #252/#253); T1-271 LIMITS (CA #106 — T9 không phán thay).
- Boot: `/proc/stat` btime 1796891301 (#251, 08:28:21Z) → 1796898592 (#252, 10:29:52Z ghi sổ; chết thật ~10:30:29Z) → 1796913106 (#253, 14:31:46Z).

---
*Batch stage / Tổng batch: đợt 271 T9 — 2 file text (LIMITS + .done).*
