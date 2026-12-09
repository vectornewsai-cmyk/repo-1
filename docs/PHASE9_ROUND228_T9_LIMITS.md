# Đợt 228 — T9 LIMITS (headroom / balloon / ENOSPC / E-247 / B2 / live-check)

Đợt 228 mở lượt cron 03:35:51 +07 04/12/2026 (= 20:35:51Z, run d7b65d91) trên boot #175 (đề xuất);
**reboot giữa đợt 21:38:58Z → boot #176 (đề xuất)** (daemon T9-228 chết theo reboot, respawn sạch
21:43:33–21:47:28Z). Hạn cờ ~23:00Z, hạn cứng 23:35:51Z 03/12/2026. Luồng NỀN: headroom/balloon/ENOSPC +
E-247 + B2 #39 + live-check #47 + pin-cuối #173 + pin-cuối #175 + cổng DECODE cho driver.
Chủ đề đợt 228: Editing Core — Audio Mixer tiếp (đợt thứ 38 theo hướng mới). **Cổng DECODE ĐÃ ĐƯỢC
CHỨNG MINH bằng test có kiểm soát (F-228-T9-1 — nợ (p)-227 ĐÃ TRẢ); b2watch spawn bằng LỆNH RIÊNG +
xác minh ngay (F-226-T9-4 — đã sửa, giữ nguyên).**

**Nguồn quyết:** aggregate-227 BẢN PARENT **105.561 B / `c2ec0f08`** — T9 xác minh trên đĩa lúc mở
(20:38Z + 20:41Z), sau reboot (21:42Z) và trước khi viết LIMITS này (23:00Z) — KHỚP TỪNG SỐ,
KHÔNG ĐỔI. GAP: **1.549.162 B / `48ef7da2`** lúc mở → **GAP §156 APPEND HỢP PHÁP (T01-228,
20:49:51Z) → 1.555.669 B / `6eb7fcdfe0a406d29b0e663a639e9be4`, 2.926 dòng** — T9 đọc đuôi GAP: §156
"survey 2 boot mới + mở đợt 228" (dòng 2920; #174 = e89d21fc, #175 = 19114ccf đề xuất; đính chính
#173 sống 201.998 s; đính chính dòng cuối §155) khớp quyết parent §14.2-227; T2-228/T5-228/T7-228
xác minh độc lập cùng kết luận (prefix md5 khớp, tail == section156.md). Đây là baseline GAP mới
cho mọi kiểm sau. KHÔNG dùng MEMORY.md hay AGENTS.md làm nguồn quyết (theo brief).

- **VERDICT: 🚨 E-247 — PIN LẦN ĐẦU ĐƯỢC QUAN SÁT TRỰC TIẾP: balloon boot #176 (đề xuất) chạm
  ĐÚNG CEIL 6.443.824 kB trong 35 mẫu chính + 36 mẫu live, thành 4 đợt liên tiếp (dài nhất 14 phút:
  22:19:34–22:32:35Z chính / 22:19:25–22:32:25Z live), hai sampler độc lập KHỚP nhau từng đợt.**
  Lần ghim đầu 22:04:25Z (live) / 22:04:34Z (chính); lần ghim cuối 22:48:25Z (live) / 22:48:35Z
  (chính); sau đó balloon xả về 95,9–99,0% CEIL lúc đóng băng. **Pin-cuối #173 = KHÔNG XÁC ĐỊNH
  ĐƯỢC (fail-closed)** — T9-228 kết luận sơ bộ độc lập (điều tra 20:42–20:50Z) và T5-228 §3 xác
  nhận độc lập cùng kết luận (mù 55h55m52s; xem §2). **Pin-cuối #175 = KHÔNG GHIM** (0 CEIL trong
  55+53 mẫu; mẫu cuối 70,4% CEIL ~giây trước khi chết). **Pin-cuối #176 = CHƯA XÁC ĐỊNH** (boot còn
  sống lúc đóng băng — thuộc T9-229/T2-229). E-247 VẪN MỞ cho tới khi parent phán (hiện tượng ghim
  đã chứng minh trực tiếp lần đầu; còn pin-cuối #176 + tái diễn). **RAM min chính 400.004 kB —
  KHÔNG phá kỷ lục 196.692 kB (đợt 220); kỷ lục GIỮ 196.692 kB** (live min 402.776 kB — KHÔNG tính
  kỷ lục). **RAM<512k: 22/26 — TĂNG từ 16/16 đợt 227** (toàn bộ trên #176; <300k = 0).
  **B2 #39 = 155 spike (toàn bộ trên #175, 0 trên #176) — GIẢM MẠNH so với #38 = 280.**
  **Live-check #47 KHÔNG ĐẠT** (avail max toàn đợt 3.417.172 kB = 54,3% GUARD; live consec=0 cả 120
  mẫu; 0 FIRE). **Yên #95: 1/1 lượt hợp lệ (T4-228, att2)** — 2 đợt hợp lệ liên tiếp (#94 + #95).
  **ENOSPC #175 số cuối biết 13 @20:51:04Z** (prefreeze, cả ba grep khớp); **ENOSPC #176 = 55
  @22:51:48Z** (prefreeze, cả ba grep khớp). **Birefnet 0 lần chạy thành công — lần thứ 77 (GIỮ).**
  Reboot 21:38:58Z cắt phép đo #175 — gap quan sát 256 s (chính) / 394 s (live) do respawn daemon;
  mid-228 21:40Z BỊ LỠ (driver chết trước 21:40Z), reopen-228 21:47:28Z thay thế. Watcher-228 +
  POSTBOOT #175 đã có (T56-228, 21:11:32Z, poll0); POSTBOOT #176 CHƯA CÓ (nợ T56-229 — T8-228
  đã gửi note xin REDO lúc 21:45Z, không luồng nào làm).

## §1. Headroom + ENOSPC (probe K8, cap 30.000; trần inotify 63.737 KHÔNG ĐỔI)

| Lần đo | Thời điểm (Z) | Boot | headroom | ENOSPC (các grep khớp) |
|---|---|---|---|---|
| open-228 | 20:47:28 | #175 | 0 | 10/10/10 |
| gate-test-clear | 20:51:04 | #175 | 0 | 13/13/13 |
| reopen-228 | 21:47:28 | #176 | 0 | 6/6/6 |
| close-228 | 22:45:10 | #176 | 0 | 50/50/50 |
| prefreeze-228 | 22:51:48 | #176 | 0 | 55/55/55 |

- **Headroom 0/0/0/0/0** — trở lại 0 cả 5 probe (như đợt 227; đợt 226 có close/prefreeze = 2).
  Trần inotify 63.737 KHÔNG ĐỔI (cả 5 probe). Không probe nào bị DEFER (cổng DECODE kiểm gate sạch
  trước mọi probe — xem §7; test cổng chạy riêng trong khe, xem F-228-T9-1).
- **ENOSPC #176 = 55 @22:51:48Z** (prefreeze-228, cả BA grep khớp). Chuỗi đo #176: 6 @21:47:28Z →
  50 @22:45:10Z → 55 @22:51:48Z. Nhịp ~0,76 dòng/phút (49 dòng / 64,3 phút) — NHANH, ngang #173 đợt
  227 (~0,88) và #170 đợt 225 (~0,85). Boot còn sống lúc đóng băng — số này sẽ còn tăng; FINAL #176
  thuộc đợt tương lai (khi #176 chết).
- **ENOSPC #175: số cuối biết 13 @20:51:04Z** (gate-test-clear, cả ba grep khớp). Đối chiếu độc lập:
  T2-228 đếm tay 8 @~20:45Z; T01-228 §156 đếm 11 @20:48:27Z và 13 @20:50:52Z (3 dòng @20:38Z,
  9 @20:46Z, 11 @20:48Z, 13 @20:50Z — ~1 dòng/phút); T9 open-228 10 @20:47:28Z — TẤT CẢ khớp
  một nhịp ~1 dòng/60–70 s. Journal #175 đã mất theo reboot 21:38:58Z — không đo ngược được; FINAL
  #175 kỳ vọng UNDETERMINED (fail-closed, ~48 phút không quan sát 20:51:04Z → 21:38:58Z) — thuộc
  T2-229 (T2-228 §3 đã ghi quy tắc: prefreeze trên boot chưa có số chỉ là số thô, KHÔNG phải FINAL).
- **Chuỗi ENOSPC baseline: 75 → 76 → 77 theo T2-228** (#172 UNDETERMINED + #173 UNDETERMINED; tập
  20 → 21 → 22; chuỗi liên tiếp 10 → 11 → 12). T9 không quyết thêm FINAL nào (FINAL #174 thuộc
  T2-229, kỳ vọng UNDETERMINED; FINAL #175 thuộc T2-229; FINAL #176 thuộc đợt tương lai) — T2/T10
  phán cập nhật chuỗi.
- Đối chiếu T56-228: POSTBOOT #175 PASS 21:11:32Z (poll0, replay-day-du, 315 B / `77fac86a`);
  watcher-228 spawn 21:11:32Z (khoảng không-watcher 58h24m08s — dài nhất từng ghi); POSTBOOT #176
  CHƯA CÓ (T56 đóng cờ 21:29Z, TRƯỚC reboot — nợ T56-229).

### §1.1. Ba grep ENOSPC (đồng thuận)
- (1) `journalctl -b | grep -c 'No space left on device'`
- (2) `journalctl -b | grep -c 'inotify.*No space left on device'`
- (3) `journalctl -b | grep -c 'Failed to add control inotify watch descriptor'`
- Cả ba cho cùng số ở mọi probe đợt này (10/10/10, 13/13/13, 6/6/6, 50/50/50, 55/55/55). Đếm trên
  boot hiện tại (`-b`); journal boot cũ mất theo reboot nên không đếm ngược được.
  `journalctl --list-boots` chỉ còn boot hiện tại (journal volatile); /var/log không có
  syslog/kern.log — không còn đường nào khác để đếm FINAL boot cũ.

## §2. E-247 — balloon / CEIL (CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; sàn GIỮ 6, sag GIỮ 9)

- **#176 (21:43:33–22:51:35Z chính, 69 mẫu; 21:45:25–22:51:25Z live, 67 mẫu): GHIM — 35 mẫu chính +
  36 mẫu live == CEIL, thành 4 đợt liên tiếp.** 0 mẫu == CEIL trên #175 (55+53 mẫu). Bal≥6M: 62
  chính / 62 live (toàn bộ trên #176). Balloon max (sampler) **6.443.824 kB = 100% CEIL** — lần đầu
  tiên một boot chạm ĐÚNG CEIL trong lúc quan sát (kỷ lục cũ 99,96% trên #173, đợt 227).
  - Đợt ghim 1: chính 22:04:34–22:07:34Z n=4; live 22:04:25–22:07:25Z n=4.
  - Đợt ghim 2: chính 22:11:34–22:15:34Z n=5; live 22:11:25–22:16:25Z n=6.
  - Đợt ghim 3: chính 22:19:34–22:32:35Z n=14 (DÀI NHẤT — 13 phút liên tục); live 22:19:25–
    22:32:25Z n=14.
  - Đợt ghim 4: chính 22:37:35–22:48:35Z n=12; live 22:37:25–22:48:25Z n=12.
  - Hai sampler độc lập (tiến trình khác nhau, lệch pha ~10 s) KHỚP nhau từng đợt (biên lệch ≤ 1 mẫu)
    — không phải lỗi đọc một phía. Avail trong lúc ghim 434–560k; load1 0,06–0,42 (máy gần như lặng
    — ghim KHÔNG do tải). Sau mỗi đợt ghim balloon xả về đúng **6.247.216 kB (SAG−1)** rồi leo lại
    (22:08:34Z + 22:16:34Z chính; 22:08:25Z + 22:16:25Z live) — sàn xả nhất quán sau ghim.
  - Diễn biến tới ghim đầu: 21:43:33Z bal 5.313.056 (82,5%) → 21:50:33Z 6.059.644 (94,0%) →
    22:03:34Z 6.414.712 (99,5%, avail min đợt 400.004 kB) → **22:04:34Z 6.443.824 (100%)**.
  - Sau ghim cuối: 22:49:35Z bal 6.181.680 (95,9%) → 22:50:35Z 6.286.012 (97,6%) → 22:51:35Z
    6.378.680 (99,0%) → prefreeze 22:51:48Z 6.378.680 (99,0%, avail 533.024 kB, load1 0,19) → đọc
    tay 22:52:00Z 6.313.144 (98,0%) — dao động sát CEIL lúc đóng băng, KHÔNG ghim ở mẫu cuối.
  - Bal min #176: chính 5.313.056 kB = 82,5% CEIL @21:43:33Z (mẫu đầu sau respawn); live 5.335.020
    = 82,8% CEIL @21:45:25Z. Mẫu đầu #176 bal đã 82,5–82,8% CEIL (cao như #172 lúc mở đợt 227).
  - **Pin-cuối #176: CHƯA XÁC ĐỊNH** — boot còn sống lúc đóng băng 22:52:18Z (đang ở 98–99% CEIL,
    dao động); T9-229 theo dõi khi #176 chết. **E-247 VẪN MỞ cho tới khi parent phán** — hiện tượng
    ghim đã chứng minh trực tiếp lần đầu; chuỗi không-pin GIỮ 0 (#176 đã ghim — không có chuỗi sạch
    nào được lập; parent/T10 quyết cách ghi chuỗi).
- **#175 (20:45:15–21:39:17Z chính, 55 mẫu; 20:46:50–21:38:51Z live, 53 mẫu): KHÔNG ghim trong lúc
  quan sát.** 0 mẫu == CEIL cả hai sampler; bal≥6M: 0 chính / 0 live. Balloon max (sampler)
  **5.131.716 kB = 79,6% CEIL** (chính, 21:10:16Z — trùng giờ đóng W1b; avail 1.535.040 kB,
  load1 0,56); live max **5.078.020 kB = 78,8% CEIL** (21:09:50Z; avail 1.213.068 kB, load1 0,29).
  **Đo tay của T5-228 (độc lập, cùng phương pháp):** 20:45:52Z bal 2.949.112 = 45,8% CEIL;
  20:48:53Z 2.923.540 = 45,4%; 20:56:29Z 3.413.120 = 53,0%; 20:59:11Z 3.639.984 = 56,5% — KHÔNG
  GHIM ở điểm nào; đối chiếu sampler T9 cùng giờ cùng chiều (điểm tay 20:45:52Z 45,8% nằm giữa hai
  mẫu sampler kề 54,1% → 41,7% — phương pháp đo khớp). **Pin-cuối #175: KHÔNG GHIM** — mẫu cuối
  chính 21:39:17Z (clock cũ) bal 4.537.972 = 70,4% CEIL (avail 1.648.956 kB, load1 1,50); mẫu cuối
  live 21:38:51Z (clock cũ) bal 4.468.932 = 69,3% CEIL (avail 1.693.736 kB, load1 2,28); clock cũ
  nhanh hơn clock mới ~19–26 s (mẫu timestamp SAU btime mới 21:38:58Z) → mù đuôi ≤ ~30 s, balloon
  lúc mẫu cuối 70,4% CEIL, tốc độ leo cuối ~0,3%/phút — không thể tới CEIL trong cửa mù đó. Quan
  sát liên tục tới ~giây trước khi chết (như #172 đợt 227).
- **#173: PIN CUỐI KHÔNG XÁC ĐỊNH ĐƯỢC (fail-closed — phán chính thức đợt này, T5-228 §3 đồng ý
  độc lập).** Bằng chứng: mẫu cuối quan sát được 10:36:23–24Z 01/12 bal 6.441.420 kB = 99,96% CEIL
  (chính + live) — KHÔNG ghim (đang leo ~27.580 kB/3 s cuối); sau đó KHÔNG CÓ quan sát nào
  10:36:31Z 01/12 (T9-227 đóng băng) → ~17:32:23Z 03/12 (#173 chết) = **cửa mù ~55h55m52s**
  (T5-228 tính chính xác; T9-228 tính ~55h56m — cùng cửa). T9-228 đã kiểm hết các nguồn có thể
  (20:42–20:50Z, xem baseline-notes): (a) log đóng băng round227-t9 — mẫu cuối đúng 10:36:23–24Z,
  0 CEIL trong 118+118 mẫu (grep trực tiếp); (b) mọi thư mục round227-* trên đĩa — grep
  "balloon_kB|MemAvailable|6443824" = 0 kết quả ngoài round227-t9 (T2 chỉ có tên asset
  `fluent-balloon.png`, KHÔNG phải dữ liệu bộ nhớ); (c) round227-t56/t5/t4/t2/t8/t7/t01/p1–p4 — 0
  dữ liệu balloon/meminfo; (d) journal #173 — đã mất (volatile; `journalctl --list-boots` chỉ còn
  boot hiện tại); (e) /var/log — không có syslog/kern.log; (f) replay-watch-227.log: entry cuối
  10:47:24Z 01/12, chỉ poll dpkg — 0 dòng balloon/meminfo; (g) /tmp: chỉ thư mục round228, không
  log sampler nào từ cửa mù; (h) `ps`: KHÔNG còn daemon round227 nào sống sót. **T5-228 kiểm lại
  độc lập từng nguồn (cùng phương pháp) và kết luận cùng UNDETERMINABLE** — hai kết luận độc lập
  KHỚP nhau, không sao chép. Ngoại suy tuyến tính từ đợt leo cuối KHÔNG phải bằng chứng (balloon
  KHÔNG tuyến tính — chính #176 đợt này đã xả sau mỗi đợt ghim về đúng SAG−1 rồi leo lại; #172 đã
  xả 96,9% → 78,6% trong ~1 phút). **T9 KHÔNG khẳng định #173 có ghim hay không — E-247 VẪN MỞ
  về pin-cuối #173.**
- **Cửa mù đợt này:** #176 mù đầu đời 21:38:58Z → 21:43:33Z (~4m35s, chỉ 2 điểm đo tay lúc respawn:
  bal 82,5% CEIL @21:43:33Z) — daemon T9-228 chết theo reboot, respawn 21:43:33Z; #175 mù đuôi
  ≤ ~30 s (xem trên — ngắn nhất từng ghi cùng #172 đợt 227, nhờ sampler chạy tới sát lúc chết);
  #173 mù đuôi ~55h56m (xem trên). Trong lúc T9-228 quan sát #176 sau respawn: gap lớn nhất 61 s
  — cadence 60 s + jitter 1 s (ngoài gap reboot 256 s/394 s).
- **Chuỗi không-pin: GIỮ 0.** #173 KHÔNG đủ chuẩn sạch (mù đuôi ~55h56m — fail-closed); #175 KHÔNG
  đủ chuẩn sạch theo nghĩa hẹp (chết giữa đợt — nhưng pin-cuối đã xác định KHÔNG GHIM, xem trên);
  #176 ĐÃ GHIM trong lúc quan sát (35+36 mẫu == CEIL) — không có chuỗi sạch nào được lập.

## §3. Birefnet — KHÔNG chạy lại (chẩn đoán đã xong đợt 210)

- Không chạy chẩn đoán thủ công, không chạy bgremove tay. **0 lần chạy thành công — lần thứ 77 (GIỮ).**
- Autotrigger live chạy suốt đợt (dry-run); `birefnet-trigger.log` KHÔNG TỒN TẠI trong
  autotrigger-live/round228-t9/; mọi mẫu trigger=watch consec=0 (120/120 mẫu live; consec tối đa 0
  — avail toàn đợt max 3.417.172 kB, dưới GUARD 6.291.456 kB); không có file fired-flag nào cho
  #175/#176.
- Tổng live: **4.404 (qua 227) + 120 = 4.524 mẫu** (chỉ tính log đóng băng). Tổng FIRE: **GIỮ 2**
  (không FIRE mới đợt này).

## §4. RAM — thống kê sampler (chính n=124, live n=120; 20:45:15Z → 22:51:35Z, hai boot #175 + #176)

- **Chính:** #175 n=55, min 768.664, max 3.341.616, mean 2.013.980,4, gateA 50/55, load1max 7,84,
  <512k=0, <300k=0, bal≥6M=0, ceil=0, guard=0, bal==0: 0 mẫu. Bal min 1.942.172, max 5.131.716.
  SwapFree đầu 762.876 → cuối 734.848. #176 n=69, min 400.004, max 1.513.596, mean 629.999,9,
  gateA 5/69, load1max 1,54, <512k=22, <300k=0, bal≥6M=62, ceil=35, guard=0, bal==0: 0 mẫu. Bal
  min 5.313.056, max 6.443.824. SwapFree đầu 849.524 → cuối 632.636.
- **Live:** #175 n=53, min 995.620, max 3.417.172, mean 2.019.816,5, gateA 50/53, load1max 7,72,
  <512k=0, <300k=0, bal≥6M=0, ceil=0, guard=0, bal==0: 0 mẫu. Bal min 1.942.172, max 5.078.020.
  #176 n=67, min 402.776, max 1.450.652, mean 608.680,8, gateA 3/67, load1max 1,63, <512k=26,
  <300k=0, bal≥6M=62, ceil=36, guard=0, bal==0: 0 mẫu. Bal min 5.335.020, max 6.443.824.
- Gap lớn nhất: **256 s (chính) / 394 s (live)** — gap reboot 21:39:17Z #175 → 21:43:33Z #176
  (chính) / 21:38:51Z → 21:45:25Z (live); các gap còn lại ≤ 61 s (cadence + jitter).
- **RAM min — KHÔNG phá kỷ lục (quy ước (l)-214: kỷ lục giữ bằng sampler CHÍNH):** chính **400.004
  kB** (22:03:34Z #176, bal 6.414.712 = 99,5% CEIL, load1 0,27) **CAO HƠN kỷ lục đứng 196.692 kB
  (đợt 220) 203.312 kB — KỶ LỤC GIỮ: 196.692 kB**; live **402.776 kB** (21:54:25Z #176, bal
  6.433.700 = 99,8% CEIL, load1 0,19) ghi là min sampler live đợt này, KHÔNG tính kỷ lục. Kỷ lục
  169.860 kB (đợt 210, do chẩn đoán tự gây ra) vẫn thấp hơn — VẪN CHƯA QUYẾT có tính hay không (nợ
  đứng của parent từ đợt 210).
- **RAM<512k: 22 mẫu chính / 26 mẫu live — TĂNG từ 16/16 đợt 227** (đợt 226: 1/1; đợt 224–225: 0/0;
  đợt 223: 8/10; đợt 222: 17/16). Toàn bộ 22/26 mẫu đều trên #176 (0 mẫu trên #175), thành 12 dải
  chính / 10 dải live (dài nhất chính 22:03:34–22:07:34Z n=5 — trùng đợt ghim 1; live
  22:11:25–22:15:25Z n=5 + 22:28:25–22:32:25Z n=5 — trùng đợt ghim 2/3). **<300k = 0** (chính
  400.004 kB; live 402.776 kB) — không có mẫu <300k đợt này (đợt 227 có 1 mẫu 259.760 kB).
  Avail toàn đợt giữ ≥ 400.004 kB dù balloon ghim CEIL 35+36 mẫu.
- **Avail rơi cuối đợt #176:** avail min chính 400.004 kB @22:03:34Z; bal max 6.443.824 kB (CEIL)
  35 mẫu; mẫu cuối chính 22:51:35Z avail 606.204 kB (bal 99,0% CEIL, đang dao động); mẫu cuối live
  22:51:25Z avail 641.776 kB (bal 98,5% CEIL).
- **Mẫu cuối chính 22:51:35Z:** bal **6.378.680 kB = 99,0% CEIL**, avail 606.204 kB, load1 0,23 —
  KHÔNG GHIM (thiếu 65.144 kB). Mẫu cuối live 22:51:25Z: bal 6.348.424 kB = 98,5% CEIL, avail
  641.776 kB — KHÔNG GHIM.

## §5. B2 #39 — 155 SPIKE (toàn bộ trên #175, 0 trên #176)

- **Tổng 155 spike**, đầu 20:47:14Z, cuối 21:36:27Z. load1 max (b2watch) **8,51**; sampler load1max
  7,84 (chính) / 7,72 (live). Theo giờ: 20:xx 67; 21:xx 88. **B2 #39 = 155 — GIẢM MẠNH so với #38
  = 280** (#37 = 405, #36 = 294, #35 = 236, #34 = 354, #33 = 243, #32 = 270, #31 = 179, #30 = 487,
  #29 = 392, #28 = 457, #27 = 201, #26 = 332, #25 = 343). Tải tập trung lúc mở đợt (12 luồng spawn
  đồng loạt + P3 smoke/long + T2 blind scan — load1 7–8 lúc 20:47–20:52Z); sau 21:00Z tải lặng dần
  (load1 < 2); **0 spike sau 21:36:27Z** (~16 phút lặng trước reboot dù b2watch vẫn chạy tới
  21:38:58Z; và 0 spike suốt 21:46–22:52Z sau respawn dù b2watch vẫn chạy — tải sau reboot rất thấp,
  load1 0,25 lúc respawn).
- **Top comm (top-1 mỗi spike, đã lọc `ps` theo phương pháp T9-213 §5):** chrome 115, hatch 21,
  WebKitWebProces 8, privsep-test-fu 6, MainThread 4, npm 1 (tổng 155, khớp; ps top-1 = 0).
- **Theo boot:** #175 (n=155, load1max 8,51): spike đầu 20:47:14Z, spike cuối 21:36:27Z (trước
  reboot); #176 (n=0, load1max —): không spike nào sau respawn (load1 < 3,0 suốt 21:46–22:52Z).
- **Phương pháp đếm (như 212–227):** b2watch poll load1 mỗi 2 s; spike khi load1 ≥ 3,0; sau mỗi spike
  sleep 5 s; top comm từ `ps -eo pid,comm,%cpu --sort=-%cpu` đã lọc `ps`; header mỗi spike ghi
  boot= (8 ký tự đầu boot_id); đếm theo boot từ header, KHÔNG theo timestamp.
- **0 spike trong cửa W1 (xem §7):** W1a 0, W1b 0 — khớp T4-228 ("0 spike ≥3,0 cả hai attempt";
  T4 load1 max 1,87/0,99). Ngoài cửa: 155 spike.
- **141 spike trong cửa DECODE (xem §7):** D1 60 (load1max 7,39), D2 0, D3 23 (4,19), D4 26 (5,11),
  D5 32 (8,51) — đều là GHI LOG của b2watch khi load1 ≥ 3,0, thuộc lớp đo lường đứng (miễn theo
  (p2)/§7.4(a)). Ngoài cửa: 14 spike (7 trước D1 20:47–20:48Z + 7 trong khe giữa các cửa).
- **CAVEAT:** b2watch chết theo reboot 21:38:58Z, respawn 21:46:xxZ — **khoảng trống ~7 phút
  (21:38:58–21:46:xxZ)** đúng lúc hệ thống đang khởi động lại (tải thấp, load1 0,25 lúc respawn);
  155 là tổng spike QUAN SÁT ĐƯỢC, không ước tính phần lỡ (phần lỡ nếu có là nhỏ — lúc reboot không
  có tải đo nào chạy). `privsep-test-fu` top-1 6 spike (mới — công cụ test của luồng khác);
  `chrome` dẫn đầu 12 đợt liên tiếp (217: 172, 218: 181, 219: 204, 220: 107, 221: 126, 222: 133,
  223: 166, 224: 142, 225: 121, 226: 141, 227: 124, 228: 115). Đây là tải của chính vòng lặp, không
  phải tín hiệu suy thoái sản phẩm.

## §6. Yên #95 + live-check #47

- **Yên #95: 1/1 lượt hợp lệ (T4-228 LIMITS 44.289 B, đóng 21:25Z).** att1 (W1a): 4/20 exit 3
  (wedged — kẹt rAF/renderer ở pass 5, KHÔNG do tải; median 48,0 ms ≤ 60; LOP B ĐẠT 5/5) → KHÔNG
  HỢP LỆ; att2 (W1b): 20/20 exit 0, median 48,0 ms ≤ 60 + LOP B ĐẠT 5/5 (load1 max 0,99 — lượt
  sạch nhất từng ghi về tải) → HỢP LỆ. Poller thoát sớm sau att2 (ngân sách dùng 2/3 — KHÔNG có
  attempt thứ 3, KHÔNG có W1c). **2 đợt hợp lệ liên tiếp (#94 đợt 227 + #95 đợt này)** — chuỗi 0
  lượt hợp lệ GIỮ 0 (đợt 227 đã đứt ở lần thứ 10, #84–#93). Lag5: 0 event ở att2 — chuỗi 0 event
  MỚI = 1 (đợt 227 có 1 event ở att2). P3' 61 → 62 lượt; chuỗi median n=56 → 57, mean 47,9732 →
  47,9737. Cả hai attempt đều median 48,0 — lần đầu hai attempt một đợt cùng median 48,0.
  T9 không quan sát trực tiếp cửa nào bằng sampler ngoài daemon (sampler chạy suốt cả 2 cửa; mẫu
  sampler trong cửa: W1a 4+4, W1b 4+4 mẫu chính + live, xem §4-analyzer).
- **Đối chiếu độc lập B2/LOP B (ngưỡng đứng ≥ 3,0 — (h)-225):** W1a load1 max b2watch **0 spike**
  (T4 load1 max 1,87 — lượt sạch); W1b **0 spike** cả hai phía (T4 load1 max 0,99). T4 sampler
  (cadence dày) thấy load1 max cao hơn sampler T9 (W1a 1,87 vs 1,53 chính / 1,33 live; W1b 0,99 vs
  0,73 chính / 0,60 live) — cùng chiều (tải thấp), cadence dày hơn bắt được đỉnh cao hơn; KHÔNG
  mâu thuẫn. Corroborate LOP B ĐẠT cả hai attempt.
- **Đối chiếu RAM att2 (B5):** T4 sampler (cadence dày) RAM min 827 MB trong W1b; T9 sampler chính
  min trong W1b 906.452 kB = 885 MB @21:08:16Z; live min trong W1b 995.620 kB @21:07:50Z — cùng
  cửa, cùng chiều (RAM ~0,9–1,0 GB, không sụt), cadence khác nhau giải thích chênh ~100 MB.
  Corroborate B5 ĐẠT, không mâu thuẫn.
- **Live-check #47 — KHÔNG ĐẠT.** Avail max toàn đợt **3.417.172 kB** (live, 20:55:50Z #175) =
  **54,3% GUARD** — xa dưới GUARD 6.291.456 kB (đợt 227: 49,0%; đợt 226: 59,7%; đợt 225: 93,2%);
  chính max 3.341.616 kB = 53,1% GUARD @20:52:15Z #175 (bal 1.942.172 = 30,1% CEIL lúc đó);
  trigger=watch consec=0 cả 120 mẫu live (consec tối đa 0); trigger log không tồn tại. Không FIRE
  nào trong đợt. Balloon giữ avail thấp là nguyên nhân cấu trúc, không phải lỗi trigger — đợt này
  balloon ghim CEIL 36 mẫu live mà avail vẫn không chạm GUARD (avail lúc ghim chỉ 434–560k).

## §7. Kỷ luật W1 + cờ DECODE — các lần ghi của T9 trong cửa (luật hợp nhất T2-226 §7, hiệu lực từ đợt 227)

- **Các cửa W1 (T4-228 LIMITS §2):** W1a 21:02:29–21:06:36Z (inner-end 21:06:31Z); W1b
  21:06:38–21:10:20Z (inner-end 21:10:13Z) — cả hai trên boot #175, KHÔNG có W1c (chỉ 2 attempt).
  Cả hai cửa đều SAU khi daemon T9 khởi động 20:45:15Z (sampler/live/b2watch ĐANG CHẠY trong cả 2 cửa).
- **Các cửa DECODE-MEASURING trong đợt (P3-228 + T56-228 + T4 poller):** D1 20:48:03–20:56:27Z
  (smoke+long; marker mtime 20:48:03Z; đóng theo poll-t4 #15→#16); D2 ~21:13:10–~21:17:24Z (pass a);
  D3 ~21:18:07–~21:22:00Z (pass b); D4 ~21:23:47–~21:28:02Z (pass c); D5 ~21:31–~21:36Z (pass d —
  P3 §1, T56 đóng cờ 21:29Z nên không có ước tính watcher). Chỉ D1 có phủ poller T4 đầy đủ (11 poll
  DECODE #5–#15); D2–D5 chỉ có nguồn P3/T56.
- **Cổng DECODE trong driver T9-228 (F-227-T9-6 — BẮT BUỘC, nợ (p)-227): ĐÃ CHỨNG MINH BẰNG TEST
  CÓ KIỂM SOÁT (xem F-228-T9-1 dưới).** Driver kiểm cả 4 đường (`repo-1/W1-ACTIVE`,
  `hidden_files/W1-ACTIVE`, `hidden_files/round228-t4/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`)
  trước MỌI probe; khi bị chặn KHÔNG GHI GÌ (không có dòng DEFER nào trong lúc marker hiện — defer
  count giữ trong bộ nhớ, chỉ log sau khi gate clear). Driver: `t9-228-driver.sh` (md5 xem §11) +
  bản respawn `t9-228-driver-respawn.sh` (md5 xem §11; chỉ đổi tag open→reopen + ghi chú boot +
  mid→reopen). **Kết quả: 0 lần DEFER trong các probe thật** (mọi probe rơi vào khe giữa các cửa:
  open 20:47:28Z trước D1; gate-test-clear 20:51:04Z trong D1 — XEM LƯU Ý; reopen 21:47:28Z sau D5;
  close 22:45:10Z + prefreeze 22:51:48Z sau D5) — NHƯNG cổng đã chặn thật 1 lần trong test có kiểm
  soát (xem F-228-T9-1), nên cổng nay được chứng minh ở mức "chặn khi bẩn", không chỉ "kiểm + cho
  qua khi sạch".
  - **LƯU Ý gate-test-clear 20:51:04Z:** probe này chạy trong cửa D1 theo giờ poller (D1 đóng
    20:55:42–20:56:27Z) — NHƯNG driver gate-test đã kiểm gate_clear TRƯỚC khi probe và gate SẠCH
    lúc đó (marker TẠM VẮNG 20:51:03–20:51:10Z: D1 marker gỡ sau smoke ~20:51:03Z, marker long
    tạo lại 20:51:10Z — T2-228 §8 ghi marker mtime 20:51:10Z chặn lệnh ghi của T2 lúc 20:53:39Z).
    Probe chạy trong khe marker-vắng 7 giây giữa smoke và long — gate kiểm đúng luật (§7.2: kiểm
    marker ngay trước khi phát lệnh ghi; marker vắng lúc kiểm → được ghi). Ghi rõ để T10/parent
    đối chiếu: đây KHÔNG phải ghi trong lúc marker hiện.
- **Analyzer xác nhận:** mẫu sampler trong cửa W1 (chính + live): W1a 4+4, W1b 4+4 — đều là append
  của daemon (lớp đo lường đứng, miễn theo §7.4(a)); mẫu sampler trong cửa DECODE: D1 8+8 (theo
  giờ poller — gồm cả mẫu trong khe marker-vắng, xem lưu ý trên), D2–D5: xem bảng dưới — cùng lớp
  miễn. **0 spike B2 trong W1a/W1b** (xem §5); **141 spike B2 trong các cửa DECODE** (D1 60 + D2 0
  + D3 23 + D4 26 + D5 32 — cùng lớp miễn). **T9: 0 lần ghi TAY trong bất kỳ cửa W1 hay DECODE nào**
  (xem bảng dưới — mọi lần ghi tay đều ngoài mọi cửa; lần ghi tay gần cửa nhất là patch analyzer
  21:50:13Z, sau D5 đóng ~21:36Z và sau W1b đóng 21:10:20Z). Daemon append trong đợt:
  ram-sampler.log chính 124 mẫu; live 120 mẫu; b2-spikes.log 155 spike. build-loop-log: 0 append
  của T9 trong đợt (T9 không ghi log vòng lặp — parent/T10 ghi).
- **Bảng mọi lần ghi tay của T9 đối chiếu cửa (giờ Z 03/12/2026):**

| Lần ghi | Thời điểm | Trong cửa nào? |
|---|---|---|
| Setup scripts + driver (mkdir/cp/heredoc) | 20:42–20:44Z | Ngoài (trước D1 20:48:03Z) |
| Launch sampler/live/b2watch/driver | 20:45:15–20:47:28Z | Ngoài (trước D1) |
| baseline-notes.md | ~20:45Z | Ngoài (trước D1) |
| Gate test (marker thật ~1 s + evidence SAU khi gỡ) | 20:51:03–04Z | Xem F-228-T9-1 (khe marker-vắng giữa smoke/long; evidence ghi sau khi marker gỡ) |
| Gate-test ABORT (lần thử 20:48:13Z) | 20:48:13Z | KHÔNG GHI GÌ (abort trước khi chạm marker; marker lúc đó là của P3 thật) |
| Baseline-notes append (gate-test + §156 + reboot) | 21:51:56Z | Ngoài (sau D5 ~21:36Z; sau W1b 21:10:20Z) |
| Respawn driver script | ~21:43Z | Ngoài (sau D5; sau W1b; gate CLEAR lúc ghi) |
| Respawn 4 daemon (launch riêng) | 21:43:33–21:47:28Z | Ngoài (sau D5; sau W1b) |
| Patch analyzer (sed) + windows.py | 21:50:13–21:51:56Z | Ngoài (sau D5; sau W1b) |
| Prefreeze (probe + ENOSPC + bal) | 22:51:48Z | Ngoài (sau D5 ~21:36Z; sau W1b 21:10:20Z) |
| Freeze logs (kill + cp -FROZEN) | 22:52:18Z | Ngoài (sau D5/W1b) |
| Analyzer outputs (4 file) | ~22:54Z | Ngoài (sau D5/W1b) |
| LIMITS này + .done + paths | ~23:02–23:10Z | Ngoài (sau D5/W1b; gate kiểm lại trước khi ghi) |

- **w1scan (mtime full-depth, repo-1 + hidden_files, cửa thật 228):** 23 file có mtime trong cửa —
  W1a 10 (toàn bộ T4-tự) + W1b 13 (toàn bộ T4-tự); **0 file phi-T4 theo mtime**; **0 file nào của
  T9 có mtime trong cửa W1** (daemon logs có mtime cuối 22:52Z, sau khi cửa cuối đóng 21:10:20Z).
  **Birth-time (kiểm độc lập bằng stat, F-228-T4-14):** P2 LIMITS birth 21:04:49Z TRONG W1a
  (mtime 21:12:11Z ngoài cửa) — **ĐỐI CHIẾU ĐƯỢC F-228-T4-7** (file được TẠO trong cửa yên);
  T7 LIMITS birth 21:08:24Z TRONG W1b (mtime 21:26:03Z ngoài cửa) — **ĐỐI CHIẾU ĐƯỢC F-228-T4-8 /
  F-228-T7-1** (T7 tự báo vi phạm W1: tạo LIMITS + sửa DR mtime 21:08:46Z trong cửa). Lưu ý: bảng
  quét của T4 ghi "W1b 1 file (T7 LIMITS)" ở cột mtime — theo stat trực tiếp của T9, mtime của file
  này là 21:26:03Z (ngoài cửa); cái nằm trong cửa là BIRTH-time 21:08:24Z — T4 ghi đúng sự kiện,
  sai nhãn cột (mtime/birth); không đổi bản chất ứng viên vi phạm (tạo file = ghi trong cửa).
  Đối chiếu độc lập với quét của T4 (356.190/356.191 file: W1a 0 file mtime phi-T4; W1b 1 file
  T7 LIMITS) — KHỚP VỀ SỰ KIỆN (0 file mtime phi-T4 của T9; 2 file birth-time của luồng khác),
  chỉ khác nhãn cột mtime/birth ở 1 ô. **F-228-T4-14 (T9 đối chiếu khi đóng) — ĐÃ ĐỐI CHIẾU.**
- **Kiểm đuôi W1b mở rộng (nhạy):** T7-228 §9 nói marker "xác nhận hết lúc 21:17:52Z" — đó là giờ
  T7 KIỂM lần tiếp, không phải giờ marker gỡ (T4 teardown xong 21:10:20Z — vite-lock RELEASED).
  T9 quét thêm mtime 21:10:20–21:17:52Z: có file (P1 JSONs e10/halves/e13-228.json + T4 analyzer
  att2 + vite.lock.queue/cooldown-t4) — NHƯNG đều ngoài cửa theo biên ngoài của T4 (21:10:20Z);
  KHÔNG thêm ứng viên vi phạm nào nếu lấy biên T4. Nếu parent lấy biên 21:17:52Z thì các file P1
  cần xem lại — T9 ghi rõ để parent quyết, không tự phán.
- **Không có marker W1-ACTIVE hay DECODE-MEASURING nào tồn tại lúc bất kỳ probe nào của T9 hoàn
  thành** (driver guard kiểm cả 4 đường trước mỗi probe: open 20:47:28Z, reopen 21:47:28Z, close
  22:45:10Z — 0 lần DEFER; prefreeze 22:51:48Z kiểm tay 4 đường — vắng; gate-test-clear 20:51:04Z
  kiểm bằng driver gate-test — sạch lúc kiểm, xem lưu ý trên). Không có lần ghi nào bị gate chặn
  ngoài test có kiểm soát (xem F-228-T9-1).

## §8. Các phát hiện (F-228-T9-*)

- **F-228-T9-1 — Cổng DECODE: CHỨNG MINH ĐƯỢC "CHẶN KHI BẨN" — nợ (p)-227 / F-227-T9-6 ĐÃ TRẢ.**
  Test có kiểm soát 20:51:03–04Z (t9-228-gate-test.sh): waiter nền chờ marker D1 của P3 biến mất
  20:51:03Z (D1 smoke kết thúc ~20:51:03Z), đặt marker DECODE-MEASURING THẬT trong 1 giây
  (20:51:03Z → 20:51:04Z), gọi driver sản xuất ở chế độ gate-test → rc=3, "DEFERRED-TEST
  blocked-by=.../DECODE-MEASURING"; headroom-log.txt byte-identical (1 dòng, md5
  d7c22084054e13414c8e3a3f56c3b25d trước = sau); gỡ marker rồi mới ghi bằng chứng; control khi
  sạch: probe chạy (rc=0, headroom 1→2 dòng). Lần thử trước đó 20:48:13Z ABORT đúng thiết kế (P3
  vừa tạo marker thật 20:48:03Z — test từ chối đặt marker giả đè lên cửa thật). Đường W1 cùng phép
  hội gate_clear — kiểm bằng code inspection (3 ref round228-t4/W1-ACTIVE, 5 ref DECODE-MEASURING
  trong driver), không đặt marker W1 thật để tránh nhiễu logic cửa yên của T4-228. Bằng chứng:
  gate-test-228.out (PASS cả 2 phần) + driver md5 §11. **Từ đợt này, cổng DECODE của driver T9
  được chứng minh ở mức "chặn khi bẩn" — lần chặn thật đầu tiên đã có (trong test, không phải
  trong probe thật — 0 probe thật nào bị defer đợt này).**
- **F-228-T9-2 — Balloon #176 GHIM CEIL — lần đầu tiên quan sát được.** 35 mẫu chính + 36 mẫu live
  == CEIL, 4 đợt liên tiếp, dài nhất 14 phút (22:19:34–22:32:35Z); hai sampler độc lập khớp từng đợt;
  avail lúc ghim 434–560k; load1 0,06–0,42 (ghim KHÔNG do tải). Sau mỗi đợt ghim balloon xả về đúng
  6.247.216 kB (SAG−1) rồi leo lại. Đây là lần đầu tiên hiện tượng ghim được chứng minh trực tiếp
  (kỷ lục cũ: 99,96% CEIL trên #173, chưa chạm). **E-247: hiện tượng ghim ĐÃ CÓ BẰNG CHỨNG TRỰC
  TIẾP — parent quyết E-247 ĐÓNG hay VẪN MỞ** (còn pin-cuối #176 khi boot chết + tái diễn ở boot sau).
  Nợ: T9-229 theo dõi #176 ngay đầu đợt (pin-cuối #176 thuộc T9-229/T2-229).
- **F-228-T9-3 — REBOOT giữa đợt giết cả 4 daemon T9-228 + sleep chờ dài của T9.** Reboot 21:38:58Z
  (#175 → #176, btime 1796333938) giết sampler (pid 24723), live (27144), b2watch (27799), driver
  (28150) + exec sleep chờ 7.050 s của T9 (runtime restart). Sleep chỉ là chờ — không side effect,
  không cần chạy lại. Respawn sạch 21:43:33–21:47:28Z bằng lệnh riêng từng daemon + xác minh ngay
  (sampler 21:43:33Z; live 21:45:25Z; b2watch pid 2938 21:46Z, load 0,25 lúc spawn nên chưa có spike
  mới — đúng luật; driver-respawn 21:47:28Z, reopen-228 headroom=0, ENOSPC #176 6/6/6). Hệ quả:
  gap sampler 256 s (chính) / 394 s (live); gap b2watch ~7 phút (21:38:58–21:46:xxZ); **mid-228
  21:40Z BỊ LỠ** (driver chết trước 21:40Z), reopen-228 thay thế. Nguồn sau reboot KHỚP baseline
  (agg-227 c2ec0f08 + GAP 6eb7fcdfe post-§156) — không lật, được phép viết tiếp.
- **F-228-T9-4 — RAM<512k TĂNG MẠNH 22/26 + RAM min 400.004 kB.** Từ 16/16 đợt 227 lên 22 chính /
  26 live đợt này — toàn bộ trên #176 (boot đã ghim CEIL), thành 12/10 dải; mẫu <300k = 0. RAM min
  400.004 kB @22:03:34Z (bal 99,5% CEIL, ngay trước đợt ghim đầu) — CAO HƠN kỷ lục 196.692 kB nên
  kỷ lục GIỮ. Avail giữ ≥ 400.004 kB dù balloon ghim CEIL 35+36 mẫu. T10/parent theo dõi đợt 229
  (có phải nới lỏng thật hay nhiễu — tiếp F-227-T9-4).
- **F-228-T9-5 — ENOSPC #176 nhịp nhanh + headroom trở lại 0.** ENOSPC #176 6 → 55 trong ~64 phút
  ≈ 0,76 dòng/phút — nhanh ngang #173 đợt 227 (~0,88); headroom 0 cả 5 probe (đợt 226 có
  close/prefreeze = 2). Hai tín hiệu trái chiều (ENOSPC nhanh + headroom 0) — T10/parent theo dõi
  đợt 229 (tiếp F-227-T9-5).
- **F-228-T9-6 — B2 #39 GIẢM MẠNH 155 (từ 280) + 0 spike trên #176.** Toàn bộ 155 spike trên #175;
  sau reboot tải lặng hẳn (0 spike 21:46–22:52Z dù b2watch vẫn chạy). Giảm này phản ánh tải đợt
  (các luồng nặng đóng sớm / reboot cắt tải) chứ không phải b2watch hỏng — b2watch đã xác minh sống
  sau respawn (pid 2938) và load < 3,0 suốt thời gian đó (sampler load1max #176 chỉ 1,54/1,63).
  Chrome dẫn đầu 12 đợt liên tiếp (115).
- **F-228-T9-7 — T56-228 tự báo 3 lần TRỄ GATE (F-228-T56-1) + T7-228 tự báo VI PHẠM W1
  (F-228-T7-1).** T56: (1) muse.write 20:48:14Z trong D1; (2) 2 printf test-marker trong W1a
  ~21:02:5xZ; (3) viết LIMITS 21:23:58Z trong D4. T7: tạo LIMITS birth 21:08:24Z + sửa DR mtime
  21:08:46Z trong W1b (T9 đối chiếu độc lập bằng stat — xem §7). Đây là ứng viên vi phạm cho
  parent/T10 phán (T2-228 đóng cờ ~21:00Z nên không bao quát các F sau đó; chuỗi W1 GIỮ 1 / DECODE
  GIỮ 6 của T2-228 là tới lúc T2 đóng). T9: 0 vi phạm của chính mình (xem §7).
- **F-228-T9-8 — POSTBOOT #176 CHƯA CÓ + O8 KHÔNG CHẠY.** T56-228 đóng cờ 21:29:33Z (TRƯỚC reboot
  21:38:58Z); watcher chết theo reboot; T8-228 gửi note xin POSTBOOT #176 REDO lúc 21:45Z nhưng
  không luồng nào làm — O8 không chạy đợt này; POSTBOOT #176 + watcher-229 thuộc T56-229/T01-229.
  Nợ đứng từ (s)-227 (POSTBOOT boot mới ngay đầu đợt) chỉ trả được nửa đợt (POSTBOOT #175 PASS
  21:11:32Z; #176 chưa có).
- **F-228-T9-9 — GHI NHẬN NGOÀI PHẠM VI T9 (chỉ ghi sự kiện, không xác minh độc lập):** (a) T2-228:
  **(m) FINAL #172 = 1; n 85/99 → 86/100; (m) FINAL #173 = 1 (phương pháp thay thế); n 86/100 →
  87/101**; ENOSPC #172/#173 UNDETERMINED, chuỗi 75 → 76 → 77, tập 20 → 21 → 22, liên tiếp 10 →
  11 → 12; (m) #56 TỔNG GIỮ 222, attempt 70 +0; token_usage không wipe lần 4; **0 vi phạm W1,
  0 vi phạm DECODE trong phạm vi T2-228 (tới lúc T2 đóng ~21:00Z)** — chuỗi W1 GIỮ 1, DECODE GIỮ 6;
  (b) T5-228: **replay #172 = REPLAY ĐẦY ĐỦ (chính thức, 172/172); replay #173 = REPAIR (chính
  thức, 106/106 == tập repair #170); chuỗi repair toàn cục 9 → 10**; pin-cuối #173 UNDETERMINABLE
  (độc lập, khớp T9-228); (c) T7-228: **CA #58 TÍNH** (run 240 SUCCEEDED, cf-cuối 3.038 s — đề xuất,
  parent phán; NHẠY NGƯỢC với cơ chế viết-lại, lần thứ 3 liên tiếp); CA #59 đề xuất KHÔNG TÍNH
  (run 259 SUCCEEDED, cf-cuối 9 s); họ CA 49 → 50 = 27S/15T/8F (nếu parent chấp nhận); **OUTAGE:
  CÓ — gap max 8.403,727 s** (HB 18:15:34Z → FP-02+HB 20:35:37Z, 2h20m03s; vượt 1.600 s là
  6.803,727 s); ngưỡng 1.600 s TÁI KHẲNG ĐỊNH; slot-lành 8 → 0 (ĐỨT); 18 run phantom 241–258;
  (d) T4-228: yên #95 1/1 (xem §6); F-228-T4-14 đối chiếu T9 — ĐÃ ĐỐI CHIẾU (xem §7); (e) T8-228:
  **harness KHÔNG HOÀN THÀNH (2/6 trên #175 + 1 pha dở + 3 chưa chạy)** do reboot; O8 KHÔNG CHẠY;
  **kẹt #36 KHÔNG tái diễn ở 84l10-W2** (lần 1, có caveat); (f) P1/P2/P3/P4 đã đóng (xem §10);
  **T56: POSTBOOT #175 PASS 21:11:32Z; prune 99 XONG 1 phần (queue 61 → 60)**; 21 file khác quá
  mốc — để điều phối quyết.

### §8.1. Ghi chú kiểm chứng mẫu cuối + RAM min + CEIL runs (viết trong lúc đóng, sau khi đóng băng LIMITS)
- Mẫu đầu #175 (dòng log đóng băng, kiểm trực tiếp bằng grep): chính **20:45:15Z avail 2.728.508 kB,
  bal 3.487.008 = 54,1% CEIL, load1 4,46**; live **20:46:50Z avail 2.620.740 kB, bal 2.818.040 =
  43,7% CEIL, load1 4,59** — KHÔNG GHIM.
- Mẫu cuối #175 (dòng log đóng băng, kiểm trực tiếp bằng grep): chính **21:39:17Z avail 1.648.956 kB,
  bal 4.537.972 = 70,4% CEIL, load1 1,50**; live **21:38:51Z avail 1.693.736 kB, bal 4.468.932 =
  69,3% CEIL, load1 2,28** — KHÔNG GHIM.
- Bal max #175 (dòng log đóng băng, kiểm trực tiếp bằng grep): chính **21:10:16Z bal 5.131.716 kB =
  79,6% CEIL, avail 1.535.040 kB, load1 0,56**; live **21:09:50Z bal 5.078.020 kB = 78,8% CEIL,
  avail 1.213.068 kB, load1 0,29**.
- Mẫu đầu #176 (dòng log đóng băng, kiểm trực tiếp bằng grep): chính **21:43:33Z avail 1.480.836 kB,
  bal 5.313.056 = 82,5% CEIL, load1 0,58**; live **21:45:25Z avail 1.450.652 kB, bal 5.335.020 =
  82,8% CEIL, load1 0,87** — KHÔNG GHIM.
- Mẫu cuối #176 (dòng log đóng băng, kiểm trực tiếp bằng grep): chính **22:51:35Z avail 606.204 kB,
  bal 6.378.680 = 99,0% CEIL, load1 0,23**; live **22:51:25Z avail 641.776 kB, bal 6.348.424 =
  98,5% CEIL, load1 0,27** — KHÔNG GHIM (thiếu 65.144 kB / 95.400 kB).
- Bal max #176 (dòng log đóng băng, kiểm trực tiếp bằng grep): chính + live **6.443.824 kB = 100%
  CEIL** — 35 mẫu chính + 36 mẫu live, 4 đợt (xem §2). Mẫu ghim đầu chính **22:04:34Z avail
  484.484 kB, bal 6.443.824, load1 0,23**; live **22:04:25Z avail 447.256 kB, bal 6.443.824,
  load1 0,28**. Mẫu ghim cuối chính **22:48:35Z avail 556.132 kB, bal 6.443.824, load1 0,42**; live
  **22:48:25Z avail 538.396 kB, bal 6.443.824, load1 0,31**. Bal min #176: chính **21:43:33Z bal
  5.313.056 kB = 82,5% CEIL, avail 1.480.836 kB, load1 0,58**.
- RAM min chính (dòng log đóng băng, kiểm trực tiếp bằng grep): **22:03:34Z avail 400.004 kB, bal
  6.414.712 = 99,5% CEIL, load1 0,27** — CAO HƠN kỷ lục 196.692 kB. RAM min live: **21:54:25Z
  avail 402.776 kB, bal 6.433.700 = 99,8% CEIL, load1 0,19**.
- Mẫu ≥ GUARD (kiểm trực tiếp bằng grep): chính 0 mẫu; live 0 mẫu (consec=0 cả 120 mẫu live). Avail
  max toàn đợt: chính 3.341.616 kB (20:52:15Z #175) = 53,1% GUARD; live 3.417.172 kB (20:55:50Z
  #175) = 54,3% GUARD.
- Mẫu cuối #173 (dòng log đóng băng round227-t9, kiểm trực tiếp bằng grep): chính **10:36:24Z
  01/12 avail 501.156 kB, bal 6.441.420 = 99,96% CEIL, load1 0,09**; live **10:36:23Z 01/12 avail
  491.900 kB, bal 6.441.420, load1 0,09** — KHÔNG GHIM (thiếu 2.404 kB).
- Bài học (F-219-T9-1 — LẶP LẠI): không ghi số từ trí nhớ khi chưa grep dòng đó — mọi số CEIL/RAM-min
  trong LIMITS này đều đã grep trực tiếp trên log đóng băng trước khi viết.

## §9. Dòng thời gian đợt 228 (giờ Z, 03/12/2026)

- 17:32:23Z boot #174 bắt đầu (e89d21fc, sống 10.934 s). 20:34:37Z reboot → boot #175 (19114ccf).
  **20:35:51Z đợt 228 mở (lượt cron 03:35:51 +07, run d7b65d91) trên boot #175.**
- 20:45:15Z sampler chính khởi động (mẫu đầu bal 54,1% CEIL). 20:46:50Z live sampler khởi động.
  20:47:14Z spike B2 đầu tiên. 20:47:28Z open-228: headroom 0, ENOSPC #175 10. **20:49:51Z T01-228
  append GAP §156 (hợp pháp) → GAP 1.555.669 B / `6eb7fcdfe`.** 20:51:03–04Z test cổng DECODE (PASS).
  20:51:04Z gate-test-clear: headroom 0, ENOSPC #175 13.
- 20:48:03Z cửa DECODE D1 mở (P3 smoke+long tới ~20:56:27Z). 21:02:29Z W1a mở (T4 att1). 21:06:36Z
  W1a đóng. 21:06:38Z W1b mở (T4 att2). 21:10:20Z W1b đóng (poller thoát 21:10:50Z — LUOT HOP LE).
  21:11:32Z POSTBOOT #175 PASS + watcher-228 spawn. 21:13:10Z cửa DECODE D2 mở (pass a tới
  ~21:17:24Z). 21:18:07Z D3 mở (pass b tới ~21:22:00Z). 21:23:47Z D4 mở (pass c tới ~21:28:02Z).
  21:31Z D5 mở (pass d tới ~21:36Z).
- **21:38:58Z REBOOT → boot #176 (ff7da2af, btime 1796333938) — #175 chết, sống 3.861 s; cả 4
  daemon T9 chết theo; sleep chờ của T9 bị runtime restart giết.** 21:39:17Z mẫu cuối chính #175
  (bal 70,4% CEIL). 21:38:51Z mẫu cuối live #175 (bal 69,3% CEIL). 21:40Z mid-228 BỊ LỠ (driver
  chết). 21:43:33Z sampler + live respawn trên #176 (mẫu đầu bal 82,5% CEIL). 21:46:xxZ b2watch
  respawn (load 0,25 — chưa có spike mới). 21:47:28Z reopen-228: headroom 0, ENOSPC #176 6.
- 21:50:33Z bal #176 vượt 6M lần đầu (6.059.644). 21:54:33Z dải RAM<512k đầu tiên. 22:03:34Z RAM min
  đợt 400.004 kB (bal 99,5% CEIL). **22:04:25–34Z bal #176 chạm ĐÚNG CEIL lần đầu (đợt ghim 1,
  n=4+4).** 22:11:25–34Z đợt ghim 2 (n=5+6). **22:19:25–34Z đợt ghim 3 (n=14+14 — dài nhất).**
  22:37:25–35Z đợt ghim 4 (n=12+12). 22:48:25–35Z mẫu ghim cuối. 22:49:35Z bal xả về 95,9% CEIL.
- **22:45:10Z close-228: headroom 0, ENOSPC #176 50. 22:51:35Z mẫu cuối chính (bal 99,0% CEIL).
  22:51:48Z prefreeze-228: headroom 0, ENOSPC #176 55, bal 99,0% CEIL. 22:52:00Z đọc tay bal
  98,0% CEIL (đang dao động). 22:52:18Z đóng băng log + kill daemon T9-228** (124 chính + 120 live
  + 155 spike). 23:00:04Z kiểm md5 lần cuối trước khi viết LIMITS này — KHỚP TỪNG SỐ (GAP
  `6eb7fcdfe`, agg-227 `c2ec0f08`).
- Đính chính §14.2-227 (xem §0): brief đợt 228 viết "#173 sống 7.209 s" — SAI; 7.209 s là tuổi thọ
  của #172; **#173 sống 201.998 s** (≈56,1 giờ — §156 + T5-228 + T2-228 đều xác nhận). Baseline-notes
  của T9-228 ghi ~201.758 s — SAI 240 s (tính nhẩm); lấy 201.998 s làm chuẩn.

## §10. Các luồng khác đã đóng (đọc .done/LIMITS lúc ~23:00Z)

- **P1 ĐÃ ĐÓNG (E17 ĐẠT — sidechain nhận mức giọng SAU trackVol; |E17flat − C2flat| = 0,00 dB;
  độ sâu duck 2,91 dB; ducking×kfvol ✓ E16, ducking×trackVol ✓ E17; còn ducking×pan chưa đo).**
- **P2 ĐÃ ĐÓNG (warm-up CHUẨN từ đợt này — tone 0/56 SẠCH, chuỗi = 2; vid sạch, KHÔNG tái diễn ramp;
  F-220-P2-2 XÁC NHẬN ĐÓNG; F-227-P2-2 GIỮ MỞ).**
- **P3 ĐÃ ĐÓNG (6/6 pass OK att1 — smoke/long/a/b/c/d trên #175; J live 29/29; J15 offline 0/512;
  drift tổng 74 (giảm từ 79); D-sàn12 2/512, 0 miss mới — H3 THỬ NGHIỆM; sampler v2 KHÔNG chạy
  (early-rate 0/15); playFalse 0 cả hai pha).**
- **P4 ĐÃ ĐÓNG (CHẤP NHẬN CÓ ĐIỀU KIỆN; harness 55/56 ×3 (+1 lần chạy kiểm chứng fix log) — chỉ N2a,
  lần 32, bit-identical; N11b n=28; D-sàn12 H3 thử nghiệm; F-227-P4-6 đã fix).**
- **T01 ĐÃ ĐÓNG (HOÀN THÀNH; GAP §156 ĐÃ APPEND — GAP hiện 1.555.669 B / `6eb7fcdfe`; boot #175
  survey 11/12 nguồn khớp; đề xuất #174/#175, parent quyết marker lúc đóng 228).**
- **T2 ĐÃ ĐÓNG ((m) FINAL #172 = 1; n 85/99 → 86/100; (m) FINAL #173 = 1 (phương pháp thay thế);
  n 86/100 → 87/101; ENOSPC #172/#173 UNDETERMINED, chuỗi 75 → 76 → 77; (m) #56 TỔNG GIỮ 222,
  attempt 70 +0; token_usage không wipe lần 4; 0 vi phạm W1/DECODE trong phạm vi T2-228 — chuỗi W1
  GIỮ 1, DECODE GIỮ 6).**
- **T4 ĐÃ ĐÓNG (yên #95 1/1 — xem §6; F-228-T4-14 đối chiếu T9 — ĐÃ ĐỐI CHIẾU, xem §7).**
- **T5 ĐÃ ĐÓNG (replay #172 = REPLAY ĐẦY ĐỦ — verdict chính thức, 172/172; replay #173 = REPAIR —
  verdict chính thức, 106/106; chuỗi repair toàn cục 9 → 10; pin-cuối #173 UNDETERMINABLE — độc
  lập, khớp T9-228).**
- **T56 ĐÃ ĐÓNG (CHẤP NHẬN; watcher-228 + POSTBOOT #175 PASS 21:11:32Z poll0; prune 99 XONG 1 phần
  (queue 61 → 60); F-228-T56-1 tự báo 3 lần trễ gate; POSTBOOT #176 CHƯA CÓ — nợ T56-229).**
- **T7 ĐÃ ĐÓNG (CA #58 TÍNH — đề xuất, parent phán; CA #59 đề xuất KHÔNG TÍNH; OUTAGE CÓ — gap max
  8.403,727 s, vượt 1.600 s; ngưỡng 1.600 s TÁI KHẲNG ĐỊNH; slot-lành 8 → 0 (ĐỨT); F-228-T7-1 tự báo
  VI PHẠM W1).**
- **T8 ĐÃ ĐÓNG (harness KHÔNG HOÀN THÀNH — 2/6 trên #175 + 1 pha dở + 3 chưa chạy — do reboot;
  O8 KHÔNG CHẠY (không POSTBOOT #176); kẹt #36 KHÔNG tái diễn ở 84l10-W2 (lần 1, có caveat)).**
- **T10: CHƯA SPAWN lúc T9 viết (~23:00Z)** — T10 spawn sau (~23:20Z theo GAP §156). FULL PASS đợt
  228: KHÔNG (chân harness T8 không hoàn thành ✗; chân yên ĐẠT ✓) — theo T8-228 §0 + T4-228 §1.

## §11. Tóm tắt + giao phẩm

- **E-247: PIN LẦN ĐẦU ĐƯỢC QUAN SÁT TRỰC TIẾP — balloon #176 == CEIL trong 35 mẫu chính + 36 mẫu
  live, 4 đợt liên tiếp (dài nhất 14 phút), hai sampler độc lập khớp từng đợt; E-247 VẪN MỞ cho tới
  khi parent phán (pin-cuối #176 chưa xác định — boot còn sống; pin-cuối #173 UNDETERMINABLE).**
  Pin-cuối #175 KHÔNG GHIM (quan sát tới ~giây trước khi chết, mẫu cuối 70,4% CEIL).
- **Cổng DECODE ĐÃ CHỨNG MINH "CHẶN KHI BẨN" (F-228-T9-1 — nợ (p)-227 ĐÃ TRẢ):** test có kiểm soát
  20:51:03–04Z — driver từ chối ghi khi marker thật hiện (rc=3, headroom-log byte-identical);
  control khi sạch: probe chạy. Driver md5: `t9-228-driver.sh` = `b33dfc5256ba815ae96078c167328684`;
  `t9-228-driver-respawn.sh` = `593bcfa12914de7ab459870b94b7e971`; `t9-228-gate-test.sh` =
  `a376cfef494a45218db33dca29b9d63c`; `sampler-autotrigger.py` = `ae337f5c75936d2612e0e8916f4db8c1`
  (bản round 213, giữ nguyên).
- **b2watch spawn LỆNH RIÊNG + xác minh ngay (F-226-T9-4 — giữ nguyên):** chạy ngay sau respawn,
  load 0,25 lúc spawn nên chưa có spike mới — đúng luật (chỉ ghi khi load1 ≥ 3,0).
- **RAM min chính 400.004 kB — KHÔNG phá kỷ lục 196.692 kB (đợt 220); kỷ lục GIỮ: 196.692 kB**.
  Live min 402.776 kB (KHÔNG tính kỷ lục). Kỷ lục 169.860 kB (đợt 210) vẫn CHƯA QUYẾT.
- **RAM<512k: 22/26 — TĂNG từ 16/16 đợt 227; <300k = 0.**
- **B2 #39 = 155 spike (toàn bộ #175, 0 trên #176) — GIẢM MẠNH so với #38 = 280.** 0 spike trong
  cửa W1 (W1a 0, W1b 0 — khớp T4); 141 spike trong các cửa DECODE (lớp đo lường đứng). Chrome dẫn
  đầu 12 đợt liên tiếp (115).
- **Live-check #47: KHÔNG ĐẠT** (avail max 54,3% GUARD; consec=0 cả 120 mẫu; 0 FIRE). **Birefnet
  GIỮ lần 77** (0 thành công).
- **Yên #95: 1/1 hợp lệ — 2 đợt hợp lệ liên tiếp (#94 + #95).** Lag5 0 event ở att2.
- **ENOSPC #176 số cuối biết 55 @22:51:48Z (prefreeze, cả ba grep khớp); #175 số cuối biết 13
  @20:51:04Z.** Chuỗi theo T2-228: 75 → 76 → 77 (#172/#173 UNDETERMINED); tập 20 → 21 → 22; chuỗi
  liên tiếp 10 → 11 → 12.
- **Tự kiểm W1/DECODE: 0 vi phạm của chính T9 (xem §7)** — 0 lần ghi tay trong bất kỳ cửa W1 hay
  DECODE nào (trừ test cổng có kiểm soát trong khe marker-vắng — xem lưu ý §7); w1scan độc lập
  KHỚP quét của T4 về sự kiện (0 file mtime phi-T4; 2 file birth-time của luồng khác: P2 trong W1a,
  T7 trong W1b — ứng viên vi phạm cho parent/T10 phán; T7 đã tự báo). T10/parent phán cuối; nếu
  phán khác → chuỗi W1 1 / DECODE 6 đổi theo.
- **Reboot #175 → #176 @21:38:58Z** giữa đợt (daemon chết theo, respawn sạch 21:43:33–21:47:28Z;
  gap sampler 256 s/394 s; gap b2watch ~7 phút; mid-228 BỊ LỠ, reopen-228 thay thế); watcher-228 +
  POSTBOOT #175 đã có (T56-228); POSTBOOT #176 CHƯA CÓ (nợ T56-229).
- **FULL PASS: KHÔNG** (chân harness T8 không hoàn thành ✗; chân yên ĐẠT ✓) — theo T8-228 §0 +
  T4-228 §1.
- Scratch: `hidden_files/round228-t9/` — sampler.sh, b2watch.sh, probe-once.py,
  sampler-autotrigger.py (md5 `ae337f5c`, bản round 213), t9-228-driver.sh, t9-228-driver-respawn.sh,
  t9-228-gate-test.sh + gate-test-228.out (PASS), t9-228-baseline-notes.md, headroom-log.txt +
  -FROZEN.txt (5 dòng), ram-sampler.log + ram-sampler-FROZEN.log (124 dòng chính),
  autotrigger-live/round228-t9/ram-sampler.log + ram-sampler-FROZEN.log (120 dòng live),
  b2-spikes.log + -FROZEN.log (2.170 dòng), *.out (sampler, sampler-respawn, sampler-autotrigger,
  sampler-autotrigger-respawn, b2watch, b2watch-respawn, driver-run, driver-respawn-run,
  driver-FROZEN, driver-respawn-FROZEN), t9-228-analyze.py + output, t9-228-live-analyze.py +
  output, t9-228-b2-analyze.py + output, t9-228-w1scan.py + output, t9-228-windows.py (W1a/b thật
  từ T4-228).
