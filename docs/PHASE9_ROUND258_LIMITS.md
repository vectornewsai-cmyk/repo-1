# PHASE9_ROUND258_LIMITS.md — Aggregate đợt 258 (T10-258 đóng)

> Đợt 258 = đợt thứ 66 thực chạy theo hướng mới (user 25/11; đợt 238 + 239 MẤT LƯỢT).
> Mở lượt cron 18:35:51 +07 08/12/2026 (11:35:51Z) trên boot #223.
> Hạn cứng 14:35:51Z (21:35:51 +07); hạn nộp sớm ~13:35:51Z.
> **§14.2 TRỐNG — để trống cho parent** (xem cuối file).
> Neo: parent-257 (agg `5c22c701`, 95.228 B, ĐỢT SẠCH #38, (q) parent-257 = 49).
> Reboot trong đợt: **#42** (#222→#223, 11:10:19Z, 25m32s TRƯỚC khi mở đợt —
> TRANH CÃI: di-chuyển-phiên vs reboot thật, xem §14.1 (b)); **#43** (#223→#224,
> 11:42:49Z, 6m58s sau khi mở đợt — ĐÃ XÁC MINH thật, xem §14.1 (c)).
> EDQUOT: 0 lần mới trong đợt 258 (T8 + T56 đồng thuận); disk 51G trống lúc
> 12:25:07Z (T56).
> **13/13 LIMITS + 13/13 .done đã có trên đĩa lúc đóng (P4 nộp cuối 13:20:13Z —
> trước hạn nộp sớm ~13:35:51Z); không có T56B đợt này.**
> Số đếm §14.1 là số cuối đã xác minh sau khi aggregate + .done của T10 đã có
> trên đĩa (MISSING_LIVE_258 = [aggregate 258, .done 258] lúc đếm trước khi
> ghi; [] lúc đếm lại sau khi ghi).

## §0. Tóm tắt đợt (đọc trước — tiến độ sản phẩm theo hướng user 25/11)

1. **Editing Core — P1 SỬA GỐC PROBE XONG, A/B/C ĐẦY ĐỦ LẦN ĐẦU KỂ TỪ 256:**
   3/3 run, 0 lần chết ở seek/denoise; run A att4, B, C đều main 17/17 + seek
   9/9 pass; merge 23 snaps, 26/26 cases, `partial=false` cả 3 run. MAE
   stab10: A time-33 = 17,89; B frame-2 = 18,86; C off = 15,85 — KHÔNG arm nào
   ≤ 15; **H1 VẪN MỞ**. `tracked=1` TÌM RA GỐC: reseed muộn do nhãn frame
   giật lùi ±1–2 frame sau khi pause (bằng chứng trajDiag ở cả 3 run).
   Seek-compare tái hiện chính xác ở cả 3 arm (5,7087 / 5,9985 / 6,2161).
   **GIỮ REVERT frame-2** (bundle cuối `index-CRvYlVlt.js`, byte-identical
   256/257, md5 `5f134995`); unit 145/145 PASS; click-test 8/8 PASS.
   P4: N2a lần 60 vẫn HOLD UNMET (55/56 ×3); recon độc lập 25/25 hàng × 11
   trường × 3 arm, 0 sai khác. **O8 FULL PASS của T8 chạy TRÊN BUNDLE CUỐI
   frame-2 (`5f134995`) — lần pass đầu tiên trên bundle ĐÚNG bundle giao kể
   từ 255; chuỗi O8 7 → 8 đề xuất (xem §14.1 (m)).**
2. **Audio Mixer (P2):** tone 0/56 ĐẠT lần 13 (max 0,047294 dB); VID 0/28
   ĐẠT; **cửa sổ đầu vid 3/4 SẠCH — pass d −0,201782 dB VƯỢT ngưỡng chuỗi
   0,05 dB → chuỗi sạch 5 → 0 (ĐỨT)**; volkey A 8/8 ĐẠT v2 lần 4 (max
   0,161 dB — lần thứ 4 liên tiếp v2 max 0,161–0,163 dB); volkey B / W1' 4/4
   ĐẠT trên arm B frame-2 **LẦN ĐẦU** (chuỗi ≤0,0315 dB 13 → 17 đề xuất);
   đồng hồ ĐẠT theo chuẩn (ii) (chuỗi 0 → 1 đề xuất — caveat pass a, parent
   phán); postfix mix 2/2 SẠCH; dị thường start_time KHÔNG tái diễn (0/2).
3. **(A) KHÔNG ĐẠT (P3):** RMS=0 2 mẫu đơn ở pass c [674] + d [673], 0 chuỗi
   ≥3; chuỗi (A) GIỮ 0. Sampler v2 KHÔNG CHẠY (early-rate 0/15 ≤ 15%) —
   chuỗi BẬT GIỮ 0. Drift S2 TỆ HƠN (74/676/676, từ 71/554/552) — chuỗi cải
   thiện 1 → 0 (ĐỨT) đề xuất. J live ph1 28/28, 0 trượt; N11b +3 (n 72 → 75);
   J15 0/1.426, biên 0,318 s KHÔNG ĐỔI lần 23; re-decode lũy kế 154/200.
   **CẢNH BÁO BUNDLE: driver đo hoàn toàn trên bundle time `6d3aec53`,
   KHÔNG phải bundle cuối frame-2 — parent quyết xem các verdict (A)/drift/
   J/N11b có mang sang bundle cuối hay không (tiền lệ O8-257).** DECODE đề
   xuất 101 → 107 (6 F).
4. **Yên #123 (T4): 1 LƯỢT HỢP LỆ** (attempt2 median 48,0 ≤ 60); P3' 76 → 77;
   Sổ đề xuất 211/214 → 213/216; chuỗi lượt hợp lệ 1 → 2; Lag5 (b) chuỗi
   1 → 0 (ĐỨT). W1: 2 cửa, CẢ 2 CÓ SỰ KIỆN; F-258-T4-1 + F-258-T4-2 mới.
5. **Harness/O8 (T8):** O8-258 FULL PASS trên #224 + bundle cuối frame-2
   `5f134995` (21/21 ×3, 12:46–12:49Z) — chuỗi 7 → 8 đề xuất. Harness #224
   5/5 PASS (lần đầu đầy đủ kể từ trước 257); 86n2 clean 3 → 4; stall 85m4
   sạch đợt thứ 4 liên tiếp; 84l10-clean 8 → 9 đề xuất; POSTBOOT #224 PASS
   (chưa FINAL), #222 PASS FINAL, #223 KHÔNG PASS (khóa).
6. **Hạ tầng:** 2 reboot trong đợt — #42 (11:10:19Z, TRƯỚC mở đợt 25m32s;
   TRANH CÃI: di-chuyển-phiên vs reboot thật) + #43 (11:42:49Z, GIỮA đợt;
   ĐÃ XÁC MINH thật; #223 sống chỉ 1.950 s — NGẮN NHẤT chuỗi gần đây);
   /tmp wipe theo #43 (lần 5 theo T01/T56; P1 nói lần 4 CHƯA XÁC NHẬN; P3
   nói không bị wipe — các file P3 tạo sau #43 nên cả hai đều có thể đúng);
   EDQUOT 0 lần mới; disk 51G trống. Không luồng nào mất số đo (P4 mất 1
   report JSON /tmp — run 2 attempt 1, đã chạy lại; T5 mất 5 daemon đợt 1 —
   đã chạy lại trên #224; P2 chỉ mất lệnh sleep chờ slot).
7. **Số đếm (T10 đếm độc lập, python + shell crosscheck — xem §14.1):**
   r258 = **14/31/31/30** (13 luồng + closing); 204–258 = **692/3.044/2.859/2.815**;
   111–258 = 1.629/4.972/4.439/4.222; 1–258 = 2.277/10.842/7.205/7.205.
   Neo parent-253/254/255/256/257 tái hiện CHÍNH XÁC (20/20 dòng neo khớp).

## §1. T1-258 — Backfill / phantom / sub-60 / CA (LIMITS 10.700 B, md5 `aa8795c7`, .done 11:40:13Z)

- Đọc #7 (11:39–11:40Z, muse.db trực tiếp): **revert VẪN ĐỨNG** — cả 3 run
  trio vẫn NULL claimed, lần thứ 4 liên tiếp sau REVERT #2 (255→257→258);
  chưa có FILL #3.
- **Phantom 21 → 20** (run 221634a3 ĐÃ BỊ PRUNE — không phải lật trạng thái).
- **Sub-60 W258 = 27 run / tổng cf 286**.
- Run 268 vẫn 0 hàng. `claimed = finished` = 0 hàng toàn bảng.
- Run đợt 258 f07ed8aa đang chạy lúc đọc.
- T1 KHÔNG phán CA nào.
- Paths: 1 entry (LIMITS only — không liệt kê `.done`, mẫu đứng).

## §2. T01-258 — Survey / GAP / DECODE (LIMITS 65.253 B, md5 `ef26c11c`, .done 12:23:49Z)

- Bản đầu 59.883 B / `a21fbd87` (11:47Z); đã cập nhật 2 lần. Bản cuối 65.253 B
  / `ef26c11c`, 12:23Z.
- Survey **#223 12/12** (§2) và **#224 12/12** (§12.2).
- GAP §185 append 11:42:38Z, 11 s TRƯỚC #43; GAP nay **2.149.814 B / md5
  9a606af9, 3.418 dòng**, tới §185; còn nguyên sau #43 (T10 kiểm lại 13:32:50Z:
  size/md5 KHÔNG ĐỔI).
- GAP §185 ghi đề xuất marker 147 → 148 (chỉ +#223, viết trước #43) — nay T01
  cập nhật đề xuất **147 → 149 (+#223, +#224)**; GAP §185 KHÔNG viết lại.
- Cell #223 CHƯA REPLAY XONG lúc đo; cell #224 CHƯA REPLAY XONG.
- ENOSPC #223 mở 3 @11:39Z → 4 @11:44Z; ENOSPC #224 mở 2 @~11:46Z.
- §13 (mới, 12:21Z): **.done v1 (11:47:40Z) sinh TRONG S1 (cả birth lẫn
  mtime) → T01 TỰ XÓA 11:49:33Z**, nộp lại sau khi D1 đóng (gate CLEAR
  12:21:41Z); LIMITS bị sửa trong S1 theo mtime (11:47:37Z) nhưng birth 11:44Z
  (trước S1) → 0 F theo quy ước birth.
- **Mâu thuẫn cần ghi vào (p):** P3 quét thấy T01 1 file trong S1
  (`selfcheck-postboot-258t01-boot-246141d5.txt`, birth+mtime 11:47:37Z) trong
  khi T01 §13 nói không còn file T01 nào sinh trong S1/D1.
- Bài học mới: reboot có thể xảy ra ĐÚNG lúc nộp cờ — T01 các đợt sau nên kiểm
  btime TRONG CÙNG exec nộp cờ.
- Paths: 2 entries (GAP + LIMITS).

## §3. T56-258 — POSTBOOT / STALE / watcher (LIMITS 35.199 B, md5 `04046989`, .done 12:34:44Z)

- **.done 12:34:44Z TRƯỚC LIMITS mtime 12:35Z** — mẫu lặp lại (xem §14.1 (p)).
- **POSTBOOT #224 PASS (đề xuất, CHƯA FINAL)** — poll0 FAIL 11:44:18Z
  (1.146 B / `08701200`) → replay xong boot+14m14s → verify PASS 12:23:26Z
  (816 B / `66a96618`) + poll2 + watcher check-only byte-identical + cờ
  `POSTBOOT_PASS-246141d5` 12:23:41Z (728 B / `687f8df4`).
- **POSTBOOT #222 PASS FINAL** (xác nhận); **POSTBOOT #223 KHÔNG PASS**
  (verdict khóa — poll0 FAIL + replay chết theo #43 trước verify).
- **F-258-T56-4 (đính chính):** câu "(T56-257b đề xuất PASS, #223 đã chết)"
  trong handoff là **SAI** — T56-257b đề xuất PASS cho **#222**.
- **STALE 22 → 23** — orphan mới t8-round257 10:36:07Z port 5560 do reboot
  #42; không orphan mới do #43; ACQ 1.345/REL 1.322.
- **Prune 127: 0 ứng viên, 0 xóa, queue GIỮ 62, tồn đọng GIỮ 35.**
- **DR vẫn TẮT.**
- DECODE: DAT 11:49:49Z → GO 12:20:59Z (31m10s, 5 attempt exit=0).
  W1: DAT 12:25:04Z → GO 12:29:10Z (4m06s, T4 attempt1).
- **F-258-T56-16:** T56 viết LIMITS/.done/paths bản đầu ~12:27Z TRONG cửa W1
  — TỰ XÓA 12:28:08Z và làm lại sau GO; 0 file sinh trong cửa còn tồn tại lúc
  nộp cờ; T4-258 đánh giá attempt1 có bị ảnh hưởng không (xem §12).
- **F-258-T56-8:** verify #224 lần đầu chạy 12:01:58Z TRONG cửa DECODE — tự
  xóa, chạy lại sau GO, byte-identical.
- **Marker 147 → 149 đề xuất** (T01 đề xuất, T56 đồng thuận; #222 KHÔNG cộng
  — chưa từng survey 12/12).
- ENOSPC #224: **3 @11:47:45Z → 21 @12:23:50Z**.
- EDQUOT 0 trên #224; disk 51G trống lúc 12:25:07Z.
- **Watcher-258 pid 24590 ĐANG CHẠY** (spawn 12:23:41Z, END 14:35:51Z →
  T56-259 tiếp quản).
- Replay #224 bracket (boot+1m01s, boot+14m14s], dpkg 2 → 1.519/`8e203680`,
  cache 181 → 181, lists 3 → 32, gst 0 → 269, KHÔNG repair.
- Replay #223 bắt đầu muộn boot+25m26s (dị thường chưa rõ nguyên nhân).
- Paths: 1 entry (LIMITS only, không liệt kê `.done` — theo mẫu T01-257/T1/T56).

## §4. T5-258 — (m) / Replay / pin / RAM-min (LIMITS 65.385 B, md5 `28ceb637`, .done 13:15:54Z)

- **#42 = DI CHUYỂN PHIÊN (đề xuất — TRANH CÃI, xem §14.1 (b)):** bằng chứng:
  watcher-257b pid 15967 poll liên tục 11:10:08Z → 11:24:40Z cadence 30 s,
  không dòng RESTART; sampler main cadence 60 s đúng pha:16s tới 11:24:17Z;
  marker-watch CLEAR mỗi 20 s tới 11:24:39Z; cả 3 daemon dừng trong vòng 23 s
  quanh ~11:24:17–40Z = host #222 bị thu hồi ~11:24:39–40Z; #222 sống
  **6.211 s theo wall** (5.351 s theo btime). (m) #223 = 0 không chứng minh
  được hướng nào (không run nào đang chạy lúc 11:10:19Z).
- **#43 = REBOOT THẬT** (triple requeue 14219/14220/14221 @11:43:45.510/.614/
  .662Z, run f07ed8aa, legs 56,510/56,614/56,662 ms — KHỚP T01/T7/T9 từng số).
- **Replay #222 = FULL — ĐỀ XUẤT FINAL** (REPLAY_DONE 09:59:28Z, dpkg 1.519/
  `30d2945c`, verify/poll2/check-only PASS 816 B/`e8e82731` byte-identical, 169
  poll ổn định tới 11:24:40Z, KHÔNG repair; chuỗi FULL 2 → 3).
- **(m) #222 = 1 — ĐỀ XUẤT FINAL** (triple 14190/14191/14192, legs
  45,283/45,388/45,451 ms — T5 kiểm độc lập muse.db, KHỚP T2-257/T2-258/
  parent (d)-257 từng số); **n (m) 114/132 → 115/133** (T5 theo T2, không
  theo T7 — xem §14.1 (d)).
- **(m) #223 = 0 — ĐỀ XUẤT RAW** (0 sự kiện recovery trong [11:10:19Z,
  11:42:49Z); KHỚP T2-258 §4 từng số; **đính chính:** T7 §7 viết "T2-258
  quyết FINAL (= 0)" — SAI QUYỀN: T2-258 ghi RAW = 0, T2-259 phán FINAL).
- **(m) #224 = 1 — ĐỀ XUẤT RAW** (triple 14219/14220/14221, legs
  56,510/56,614/56,662 ms, run f07ed8aa); **n (m) 115/133 → 116/134 NẾU FINAL**.
- **Pin-cuối #222 = KHÔNG GHIM — ĐỀ XUẤT FINAL, BIÊN** (#218-class, tin cậy
  thấp): 6 mẫu CEIL, runs [3, 3], mẫu cuối gap 473.536 kB (7,35%), tái ghim
  @max-rise 125 s = 2,0× đuôi off40, burst 0,83× off40. Lựa chọn khác: KĐDK
  nếu parent giữ C3 tuyệt đối ở khung off40.
- **Pin #223 = CHỈ QUAN SÁT** (4 mẫu, 0 CEIL).
- **E-247: KHÔNG CÓ LẦN GHÌM MỚI — tổng GIỮ 11** (run CEIL dài nhất 3 < 10;
  cảnh báo: lần chạm trần đầu tiên kể từ #215, 2 run CEIL riêng biệt + 25 mẫu
  bal≥6M; nếu ngưỡng ≥10 được xem lại, tổng có thể thành 12 — parent quyết).
- **RAM-min 257 (đầy đủ) = 264.780 main / 410.024 live — THAY THẾ số frozen**
  (429.236/426.740; 71 mẫu main + 26 mẫu live sau freeze hạ min mạnh; KHÔNG
  kỷ lục; **số frozen parent-257 đã dùng KHÔNG ĐỨNG**).
- **B2 #67 (257, HOÀN CHỈNH) = 319 spike** (frozen 311 + 8 sau freeze).
- **Live-check #75 (257, HOÀN CHỈNH) = KHÔNG ĐẠT** (116 mẫu, max 59,46%
  GUARD, 0 lần chạm GUARD; tổng live = 7.962).
- **Replay #223 = KHÔNG CHẠY** (chết yểu — poll0 FAIL 11:39:49Z, replay bắt
  đầu muộn 11:35:46Z, bị #43 giết 11:42:49Z sau ~7 phút).
- **Fold GIỮ #17** (kiểm lần thứ 44 — ledger đã COMPACT 2 dòng → 1 dòng,
  union vẫn 173, fold 2.686 B / `6d9c3c49` byte-identical).
- **libevent-2.1-7: KHÔNG ĐẾM ĐƯỢC lần thứ 44** (cell #224 trần, lists VẮNG,
  apt-cache stdout RỖNG — số đứng GIỮ 40).
- **RAM-min 258 frozen = 412.624 main / 750.164 live** (FREEZE 13:13:20Z, boot
  #224; n=54/54; main min @12:25:33Z trong cửa W1-1; cửa D1 có n=0 mẫu —
  daemon chết theo #43, relaunch sau khi D1 đóng).
- ENOSPC: #223 mở 4 @11:40:13Z (T5) / T2 đếm 6 @11:42:47Z; #224: 3 @11:47:45Z
  → 21 @12:23:50Z → mid-258-224 = 53 @13:10:05Z; close-258-224 ~14:30Z đang chờ.
- T5 tự báo 0 vi phạm DECODE/W1.
- **T5 §7 lỗi stale: "O8 #222 KHÔNG CHẠY đợt 258" — SAI:** T8-258 ĐÃ chạy
  O8-258 FULL PASS trên frame-2 (xem §13).
- Paths: 2 entries (LIMITS + .done).

## §5. T7-258 — CA / F-218 / F-219 / OUTAGE / (m) (LIMITS 66.698 B, md5 `672bc794`, .done 12:21:34Z)

- **CA #89 KHÔNG TÍNH** (parent đã quyết ở (h)-257; T7 kiểm lại độc lập KHỚP
  từng số, không phán lại).
- **CA #90 = run f07ed8aa CHƯA PHÁN** (đang chạy; dispatch +0,098 s; started
  bị viết lại sau #43, claimed VẪN = sched+1; T7-259/parent phán khi run kết thúc).
- **ĐÍNH CHÍNH BRIEF: sched CA #90 đúng = 1796729751** (brief T7 ghi sai
  1796727351; worker đã đính chính trong handoff).
- **OUTAGE KHÔNG MỚI** trong cửa sổ đầy đủ đợt 257 [08:35:51Z, 11:35:51Z):
  gap max **1.799,957 s < 1.900 s**; tổng **GIỮ 23**; HB 6/6 đúng giờ, FP 3/3,
  DR 0/3 — cửa sổ **KHÔNG LÀNH**; chuỗi slot-lành 0 → 0; HB lũy kế 1.017 →
  1.023, DR 482 → 482.
- Backfill VẪN REVERT (đọc #7, KHỚP T1 từng số; **0 đính chính T1 — lần đầu
  kể từ 256**).
- Phantom 21 → 20; sub-60 27/286.
- **F-218 41 → 42** (case #42 = d617361b, ADOPTED ở (h)-257).
- **(c2) GIỮ 11**; chuỗi 21 → 22.
- **F-219: luật "≤" THẮNG, 30–5 → 30–6 (đề xuất)** — chấm dứt chuỗi 11 lần
  thắng liên tiếp của "<" (247–257); **mô hình cửa sổ "min = max − 604800"
  VỠ lần đầu kể từ 246** (span thật 594.000 s, thiếu 10.800 s = đúng 1 slot
  3h; 221634a3 ở đúng biên max−604800 đã bị prune).
- (m) thô: #222 45,283/45,388/45,451 ms; #223 = 0; #224 56,510/56,614/56,662
  ms; **n (m) đề xuất 114/132 → 115/134** (MÂU THUẪN với T2/T5 — xem
  §14.1 (d)).
- **Lệch quy chiếu của T7:** §7 ghi "(m) #223 = 0... T2-258 quyết FINAL" —
  SAI: T2-258 viết RAW = 0, T2-259 phán FINAL.
- Paths: 2 entries (LIMITS + .done).

## §6. T9-258 — Pin / RAM-min / B2 / live / ENOSPC (LIMITS 72.205 B, md5 `3189cf32`, .done 13:18:15Z)

- **Header ghi nộp ~13:35Z — mtime đĩa 13:18Z** (chênh giờ cần ghi nhận).
- **#42: T9 đồng thuận với T5 — DI CHUYỂN PHIÊN** (xem §14.1 (b)).
- Đính chính phương pháp: T9 kiểm đầu tra nhầm bảng `runtime.events` (0
  dòng); recovery events nằm ở **`scheduler.events`**; đã kiểm lại đúng bảng:
  eids 14190/14191/14192 (#41) KHỚP T2-258 §1; cửa sổ 11:09–11:35Z KHÔNG có
  requeue/reattach — kết luận "không requeue quanh #42" ĐỨNG, chỉ sai bảng
  trích dẫn.
- **#43 = REBOOT THẬT** (triple (m) #224 kiểm lại KHỚP TỪNG SỐ).
- **Pin #222 = KHÔNG GHIM — ĐỀ XUẤT, BIÊN / tin cậy thấp.** 6 mẫu CEIL trong
  2 run × 3; maxbal 6.443.824 = 100,00% CEIL; 25 mẫu bal≥6M; mẫu cuối 92,65%
  CEIL, gap 473.536 kB; tái ghim @max-rise 125 s = 2,0× đuôi off40 (62 s);
  burst cần 0,83× burst-max — C3 KHÔNG ĐẠT. (C1) YẾU; (C2) ĐẠT HẸP trên main
  (2,0×; tiền lệ #220 3,6–3,8×, #221 8,3–8,5×); (C3) KHÔNG ĐẠT (0,83× <
  1,0×); (C4) verdict MONG MANH. T5-258 đối chiếu, đồng thuận (28/28 PASS).
- Khung B (btime-cut): n=86, CEIL 3, mẫu cuối 93,89%, gap 393.736 kB, tái ghim
  104 s = 2,4×, burst 1,00× (0,995× — ngay biên, dưới 1,0× một cách sít sao).
  Verdict KHÔNG ĐỔI dù khung nào.
- **E-247: KHÔNG tính lần ghìm mới trên #222 — tổng GIỮ 11.** Lần chạm trần
  đầu tiên kể từ #215, lần đầu có 2 run CEIL riêng biệt + 25 mẫu bal≥6M +
  mean avail #222 chỉ 851.373 kB — parent/T2 cân nhắc lại ngưỡng ≥10.
- **RAM-min đợt 257 (ĐẦY ĐỦ) = 264.780 kB main / 410.024 kB live — THAY THẾ
  số frozen** (429.236/426.740). Khung B: main 327.852 / live 410.024.
- **B2 #67 (đợt 257, đầy đủ) = 319 spike** (frozen 311 + 8 sau freeze; +8 =
  **chrome +7, ffmpeg +1**).
- **Đính chính T5-258 §5b: T5 ghi delta sau freeze "chrome +7,
  WebKitWebProces +1" — SAI; đúng là chrome +7, ffmpeg +1** (T9 kiểm lại trực
  tiếp từ log).
- **B2 #68 (đợt 258, frozen) = 184 spike** (#223 40 + #224 144; cuối
  13:11:12Z; load1 max 12,6). Trong DECODE-258: S1/G1/D1 0 spike (toàn bộ cửa
  nằm trong khe mù #43). W1-1: 26 spike, load1max 6,83; W1-2: 0 spike.
- **Live-check #76 (đợt 258, frozen) = KHÔNG ĐẠT** (54 mẫu; max 2.892.988 kB
  = 45,99% GUARD; 0 lần chạm GUARD; tổng live = 7.962 + 54 = **8.016**).
- Birefnet 258 frozen: 0 WOULD-FIRE, tổng FIRE giữ 2.
- ENOSPC close-257-222 = KHÔNG ĐO ĐƯỢC (driver chết ~11:24Z trước mốc close
  11:30Z ~6 phút; journal #222 đã mất). ENOSPC #223 → T2-259 (open-258 = 4 +
  T2 đo 6 @11:42:47Z). ENOSPC #224: relaunch-258-224 = 24 @12:29:23Z;
  mid-258-224 = 53 @13:10:05Z; close-258-224 ~14:30Z → T2-259.
- Cell đóng băng trên #222: KHÔNG tái diễn.
- Live daemon T9-257 lần 2 **CHẾT SỚM ~10:38:16Z** (nguyên nhân KHÔNG XÁC ĐỊNH
  ĐƯỢC — journal #222 đã mất; không kiểm được OOM-killer); live #224 KHÔNG
  chết sớm (54/54 mẫu tới freeze) → giả thuyết lỗi hệ thống
  sampler-autotrigger YẾU ĐI.
- Khe mù #43: toàn bộ cửa DECODE-258 nằm trong khe daemon chết (11:43:09Z →
  12:23:33Z) — sampler/live/b2watch T9-258 có 0 mẫu trong S1/G1/D1.
- **T9 tự báo ghi phi-append trong cửa W1-1: 7 file** (T4-258 §7.3 đếm độc
  lập: 5 file birth + START.txt + t9-258-driver-relaunch.sh; T9 ghi trong lúc
  W1 đang mở mà không gate; bài học cho T9-259). W1-2: 0 file. DECODE 258:
  0 file phi-append.
- **T9 header ghi "tổng điền sẵn GIỮ 39" — SAI; đúng là 41** (theo agg
  parent-257 + T5).
- **T9 §10 trích T4 là 33.232 B lúc 13:11Z — bản nháp cũ** (T4 cuối 45.565 B,
  13:14Z); **T9 §10 nói "yên #123 KHÔNG HỢP LỆ (W1-1)" — SAI/STALE:** T4
  cuối phán yên #123 CÓ 1 lượt hợp lệ (attempt2). T9 §10 trích P3
  "early-rate 0/16" — P3 ghi **0/15**. T9 §11 trích n → 115/134 theo T7-258
  cho (m) #223 = 0.
- Paths: 2 entries (LIMITS + .done).

## §7. T2-258 — (m) / ENOSPC / Replay (LIMITS 13.643 B, md5 `d2012145`, .done 11:44:44Z)

- **(m) #222 = 1 FINAL (đề xuất):** triple eids 14190/14191/14192
  @09:41:53.283/.388/.451Z, run d617361b, legs **45,283/45,388/45,451 ms**
  (KHỚP T2-257 + parent (d)-257 từng số); **n (m) 114/132 → 115/133**.
- **ENOSPC #222 = UNDETERMINED FINAL (đề xuất):** chuỗi **124 → 125;
  set 69 → 70; consecutive 59 → 60**.
- **Replay #222 = FULL FINAL (đề xuất):** sóng 1 tự hoàn tất, KHÔNG repair
  (dpkg 1.519 dòng md5 `30d2945c`, cache 179→181, lists 3→37, gst 0→269);
  **chuỗi FULL 2 → 3**; caveat: 1.519 dòng ÍT HƠN #221 (1.786), lists 37 < 75
  — khác phạm vi replay, không phải thiếu package.
- **(m) #223 RAW = 0 — ĐÍNH CHÍNH BRIEF** (brief ghi RAW = 1; 0 sự kiện
  requeue/reattach trong [11:10:19Z, 11:40:00Z)).
- **QUAN TRỌNG: LIMITS của T2 viết TRƯỚC khi biết #43 nên không nhắc #43**
  (nộp 11:44Z, sau #43 11:42:49Z) — các verdict về #222 không bị ảnh hưởng,
  nhưng (m) #223 = 0 của T2 nay đã FINAL-eligible.
- Paths: 2 entries (LIMITS + .done).

## §8. P1-258 — Probe sửa gốc / A/B/C / H1 (LIMITS 28.847 B, md5 `b758ad60`, .done 13:18:21Z)

- **Probe sửa gốc LÀM XONG — 3/3 run, 0 lần chết ở seek/denoise.** Run A att4,
  B, C đều main 17/17 + seek 9/9 pass; merge 23 snaps, 26/26 cases,
  `partial=false` cả 3 run. Lần đầu tiên kể từ đợt 256 có A/B/C đầy đủ trong
  một đợt.
- **A/B/C MAE stab10: A time-33 = 17,89; B frame-2 = 18,86; C off = 15,85 —
  KHÔNG arm nào ≤ 15.** **H1 VẪN MỞ — KHÔNG kết luận được.**
- Thứ tự arm đảo ngược so với đợt 256 (256: frame tốt hơn time 3,71; 258: time
  tốt hơn frame 0,97) và noise-control `none` lệch 3,44 > ngưỡng 0,5 → chênh
  lệch arm nhỏ hơn nhiễu đo.
- **FPS sạch KHÔNG ĐẠT ≥ 1,00×:** run A SẬP (off 11,25 paints/s < 18, loại);
  B sạch 0,77×; C sạch 0,91×; trung bình sạch 0,84×.
- **`tracked=1` TÌM RA GỐC:** reseed muộn do nhãn frame giật lùi ±1–2 frame
  sau khi pause (bằng chứng trajDiag ở cả 3 run); validity-gate retry thường
  cứu được; shaky1080/bal run B là ca duy nhất cả 3 attempt đều dính → INVALID.
- **Seek-compare TÁI HIỆN CHÍNH XÁC ở cả 3 arm: 5,7087 / 5,9985 / 6,2161**
  (Δ ≤ 0,004; byte-identical giữa các arm).
- **Quyết cuối: GIỮ REVERT frame-2 (MODE="frame").** Bundle cuối
  `index-CRvYlVlt.js` 1.811.983 B, md5
  `5f134995b367bd5c2fdd30239df4fc2e` — byte-identical với bundle cuối 256/257.
- tsc exit 0; unit tests 145/145 PASS; click-test 8/8 PASS trên bundle cuối
  frame (13:15:33Z).
- **2 lần ghi dist vào trong cửa đo (tự khai trung thực):** att1 run A ghi dist
  trong DECODE (11:47:04Z); att3 run A ghi dist trong W1 (12:26:27Z). Cả 2
  lần probe đều từ chối chạy nhờ gate riêng; `run258.sh` đã sửa 12:27:26Z
  (kiểm gate TRƯỚC khi copy dist); att4 chạy sạch.
- Run A att2 chết do bug TMPDIR của chính P1 (socket path too long) — đã sửa
  sang `/home/hatch/workspace/chrome-tmp-258`.
- Không đổi code sản phẩm nào ngoài 1 dòng const MODE.
- Paths: chỉ 2 entries (LIMITS + .done) — MODE đầu/cuối đợt đều `frame`,
  bundle cuối byte-identical 256/257.

## §9. P2-258 — Tone / VID / volkey / đồng hồ / postfix (LIMITS 51.003 B, md5 `a659702e`, .done 13:09:07Z)

- **Tone 0/56 ĐẠT — max 0,047294 dB** (ngưỡng 0,055 dB); chuỗi **12 → 13**
  (đề xuất).
- **VID 0/28 ĐẠT — max 0,064884 dB** (giới hạn 0,12 dB).
- **Cửa sổ đầu vid 3/4 SẠCH — pass d −0,201782 dB VƯỢT ngưỡng chuỗi 0,05 dB
  → chuỗi 5 → 0** (warmup pass d chỉ 228 frame, thấp nhất đợt; giá trị gần
  bằng mốc không-warm-up 227a −0,211298 dB).
- **Volkey A 8/8 ĐẠT v2 (max 0,161 dB) và v1 kèm (max 0,227 dB)** — lần thứ 4
  liên tiếp v2 max 0,161–0,163 dB (255: 0,163 / 256: 0,162 / 257: 0,163 /
  258: 0,161). Cả 8 run trên arm A DADCQ5Ks.
- **Volkey B / W1': 4/4 ĐẠT trên arm B frame-2 (v1 max 0,0301 dB; v2 max
  0,0302 dB) — LẦN ĐẦU ĐO TRÊN ARM B FRAME-2 (CRvYlVlt).** Chuỗi ≤0,0315 dB:
  **13 → 17** (đề xuất). Tiêu chí cũ W1 3/4 ĐẠT (run 1: 0,0673 VƯỢT).
- **Đồng hồ: ĐẠT theo chuẩn (ii)** — 2 pass yên đầu q1+q2 đều 4/4 → **chuỗi
  0 → 1** (đề xuất); q3–q5 cũng 4/4, chỉ q6 0/4 (yên lúc bắt đầu nhưng máy mất
  yên giữa pass); **caveat: pass a YÊN theo chuẩn (load1 1,90 + warmup 352)
  nhưng chỉ 1/4 — nếu parent tính a là pass yên đầu theo thứ tự thời gian thì
  đồng hồ KHÔNG ĐẠT**; q7 không yên (load1 3,62) nhưng vẫn 4/4.
- **25/44 case ≥0,90×** (257: 35/44).
- **Postfix mix 2/2 SẠCH — dị thường start_time KHÔNG tái diễn** (0/2; hồ sơ
  gộp 251–258: 2/16 lần chạy dị thường).
- P2: 0 file đổi code; `audioEngine.ts` md5 `4cc961dd` KHÔNG ĐỔI so với
  254–257; GAIN_SMOOTHING_TC = 0,005 GIỮ.
- tsc exit 0; unit test `media.fpsProbe94P2.test.ts` PASS 12/12.
- Gate 0 vi phạm; W1 chặn đúng P2 2 lần (pan-c 12:25:04Z, mix postfix
  12:56:51Z).
- Reboot #43: P2 chỉ mất lệnh sleep chờ slot (A); mọi lần đo đều trên #224;
  không có reboot #44 tính tới 13:09:39Z.
- P2 đo trên cả 3 bundle: volkey trên arm A time-33; kfvol + q trên arm B
  frame-2; postfix preview trên arm C off (CmzBH1Ly).
- Paths: 2 entries (LIMITS + .done).

## §10. P3-258 — (A) / sampler / drift / J / N11b / DECODE (LIMITS 54.779 B, md5 `8a38f720`, .done 12:41:28Z)

- **(A) KHÔNG ĐẠT — 2 mẫu đơn lẻ (c 674, d 673), 0 chuỗi ≥3, chuỗi GIỮ 0.**
  Lần thứ 3 liên tiếp sự kiện (A) ở cùng ph 290,533 (256: ph 290,333; 257 +
  258: ph 290,533); khoang đói tick 1,03 s cả hai; playhead đóng băng ở ph
  290,533; KHÔNG phải chữ ký disconnect 254.
- **Sampler v2 KHÔNG CHẠY** (early-rate **0/15** = 0,0% ≤ 15%; long 0/9 + a
  0/6); chuỗi BẬT GIỮ 0.
- **CẢNH BÁO BUNDLE — quan trọng nhất đợt:** driver đo HOÀN TOÀN trên bundle
  **TIME `index-DADCQ5Ks.js` (md5 `6d3aec53`)**, KHÔNG PHẢI bundle frame-2
  `index-CRvYlVlt.js` (md5 `5f134995`) mà parent đã quyết GIỮ (REVERT
  frame-2); P1-258 run A rebuild dist lúc **11:47:04Z, giữa smoke**, lật bundle
  ngay trong S1. Smoke đo trên cả hai bundle (13 s CRvYlVlt + ~27 s
  DADCQ5Ks) nên các số smoke chỉ là tham chiếu hỗn hợp. Parent quyết xem các
  verdict (A)/drift/J/N11b có được mang sang bundle frame-2 cuối hay không
  (tiền lệ O8-257).
- Suite **148/148 PASS**; AB-NOFIX PASS.
- Cửa DECODE thật: S1 [11:46:30Z, 11:49:34Z], G1 15 s, D1 [11:49:49Z,
  12:20:59Z] (31m10s); driver 5/5 OK att1.
- Records: P3 ghi driver 39.852 / tổng 43.612 — **SAI +500** so với
  len(records) đếm trực tiếp từ JSON gốc (39.352 / 43.112) — P4 đính chính
  (xem §11). **Số đúng: driver 39.352, tổng 43.112.**
- J live ph1 **28/28, 0 trượt**; J15 **0/1.426, biên 0,318 s KHÔNG ĐỔI lần
  thứ 23**; J15>15 s: 591 (GIỮ); J12>12 s: 729 (GIỮ); phân biệt thật 25 (GIỮ).
- **N11b: +3 điểm mới** (a 2,289 s; b 2,230 s; d 2,097 s); **n 72 → 75;
  median 2,413 → 2,380 s; mean 3,083 → 3,048 s; ĐẠT 67/75**.
- Re-decode lũy kế **149/195 → 154/200**.
- PFR **0/321**. Clamp: 54 bước driver, Δ62 — 54 (iii) + 0 KHAC + 0 (i);
  **clamp (i) = 0 đợt thứ 8 liên tiếp**.
- Flush ≥6 s: ph1 0/33, mọi pha 0/48. Demux >900 ms: 0 sự kiện mới → **pool
  GIỮ 70**.
- **Drift S2: 74 cụm / 676 thô / 676 lọc — TỆ HƠN** (257: 71/554/552) — đề
  xuất chuỗi cải thiện **1 → 0 (ĐỨT)**; nguyên nhân dẫn đầu: máy bận trong D1.
- Quét DECODE (12:35:18Z, 372.746 file): S1 23 file (P3 3 + 20 ngoài P3: P1 7,
  T5 7, T7 3, T01 1, T56 1, P4 1); G1 9 file (P3 7 + T5 1 + T4 1, 0 F); D1
  17 file (P3 15 + T5 2). **Đề xuất DECODE 101 → 107 (6 F — 1 F mỗi nhóm có
  file trong S1: P1, T5, T7, T01, T56, P4; D1 không thêm nhóm mới)**.
- **NHƯNG quét bỏ sót dist rebuild 11:47:04Z trong S1** (P1 rebuild lại
  12:26–12:30Z làm birth/mtime bị ghi đè trước khi quét 12:35Z chạy) — lần đầu
  tiên quét DECODE bỏ sót một lần ghi repo-1 trong cửa do ghi đè mtime.
- Kit 27/27 `comm` KHỚP trước khi chạy + kiểm lại sau #43. Chromium 1255 vẫn
  vắng; dùng chromium-1254.
- 17/17 đối chiếu 257 đã đóng cả hai phía (P4-257 + parent-257 (k) +
  P3-258 §11).
- Batch P3: 4 entries (LIMITS + .done + audio-probe-258.mjs +
  reverseAudio258P3.test.ts), 4 file mới.

## §11. P4-258 — N2a / recon A/B/C / đính chính P3 (LIMITS 29.131 B, md5 `7219c6cd`, .done 13:20:13Z)

- **N2a lần 60 vẫn HOLD UNMET (55/56 ×3, AM 0,5339 > 0,35 — số y hệt
  254/255/256/257, bit-for-bit).**
- Run 1 trên #223 (xong 11:42:16Z, 31 s trước #43); run 2 attempt 1 CHẾT THEO
  #43 (report JSON trong /tmp MẤT do wipe); run 2 attempt 2 + run 3 trên #224.
- **Đối chiếu P1 A/B/C độc lập: 25/25 hàng × 11 trường × 3 arm, 0 sai khác.**
- MAE stab10 A 17,89 / B 18,86 / C 15,85 — không arm nào ≤ 15. H1 VẪN MỞ.
- FPS sạch KHÔNG ĐẠT (B 0,77×, C 0,91×, A SẬP loại; tb sạch 0,84×).
- Seek-compare tái hiện chính xác 5,7087/5,9985/6,2161 cả 3 arm.
- **ĐÍNH CHÍNH SỐ P3: P3-258 ghi records driver 39.852 / tổng 43.612 — SAI
  +500 so với len(records) đếm trực tiếp từ JSON gốc (39.352 / 43.112).**
  P4 đếm lại: long 10.146 / a 7.314 / b 7.421 / c 7.419 / d 7.052 = 39.352;
  smoke 3.760. **Số đúng: driver 39.352, tổng 43.112.**
- Các số đếm lại khác KHỚP P3 §1/§10: playOk 1.518/172; ph1-only 1.050/79;
  Scheduled 2.053/224; Adopted 537/52; holdLoopRestart 2/0; clamp 54 Δ62 /
  smoke 4 Δ5; (A) 2 [c 674, d 673]; playFalse 0; PFR 0/321.
- Skip: A 37/306, B 167/419, C 0/545 (stab9: A 37/215 = 14,7%, B 116/241 =
  32,5%, C 0/317). Giả thuyết "skip nhiều → MAE tệ hơn" (P4-257 §2.4)
  KHÔNG được 258 ủng hộ (B skip nhiều hơn A gần 3× nhưng stab15/stab9v tốt
  hơn).
- Tone cross-check KHỚP P2 từng số (0/56, max 0,047294; vid 0/28 max
  0,064884; cửa sổ đầu d −0,201782; volkey v2 max 0,161).
- F-240-P4-1 VẪN GIỮ (3× BLOCKED rc=3).
- Guard (A) mock rc=0; P4-AB 27 ✓ PASS.
- P4 1 file trong S1: `playfalse258-out.txt` (mtime 11:46:36Z, 6 s sau khi
  marker lên — flush cuối lúc mock kết thúc; gate CLEAN lúc bắt đầu 11:46:21Z;
  khai báo trung thực).
- **P4 §6 ghi "#223 sống 2.150 s" — SAI; đúng là 1.950 s.**
- **P4 nói "LIMITS P1 chỉ 58 dòng, không có §5" — STALE:** P4 đọc bản nháp P1
  (md5 `eb8f9078`, 58 dòng); LIMITS P1 cuối (b758ad60, 28.847 B) CÓ §5 đầy đủ.
- **P4 §6(4) "O8 chưa chạy đợt này" — STALE:** T8-258 ĐÃ chạy O8 FULL PASS
  trên frame-2.
- Paths: 5 entries.

## §12. T4-258 — Yên #123 / P3' / Sổ đề xuất / W1 / DECODE (LIMITS 45.565 B, md5 `541496e9`, .done 13:13:05Z)

- **.done 13:13:05Z TRƯỚC LIMITS chốt 13:14Z** — mẫu lặp lại (xem §14.1 (p)).
- **Yên #123: 1 LƯỢT HỢP LỆ — attempt2-246141d5** (exit 0, 20/20, lớp B
  ĐẠT 5/5, tickCost median **48,0 ms ≤ 60**). Attempt1 KHÔNG HỢP LỆ (B2+B5 vi
  phạm: load1 max 6,83, RAM min 445 MB). Ngân sách dùng 2/3.
- **P3' 76 → 77** (verified_core n 71 → 72, mean 48,1549 → 48,1528; gap
  GIỮ 5).
- **Sổ đề xuất 211/214 → 213/216 distinct, occ 329/348 → 333/352.** Seq mới
  DAT [179, 489].
- **Labellag (b): chuỗi 9 → 10. Lag5 (b): chuỗi 1 → 0 (ĐỨT — 6 occurrence, 1
  event, toàn bộ skp=0; tiền lệ 255).**
- Chuỗi lượt hợp lệ 1 → 2; chuỗi 0-valid GIỮ 0.
- **W1: 2 cửa — CẢ 2 CÓ SỰ KIỆN. F-258-T4-1 mới (W1-1, P1+P2+T56+T9)** — P1
  rebuild dist 262 file birth trong repo-1 + P1 run258.sh + P2 1 file + T56
  1 file mtime + T56 3 file birth (đã TỰ XÓA) + T9 7 file mtime / 5 file
  birth. **F-258-T4-2 mới (W1-2, P1+P2-postfix)** — P1 8 file birth +
  P2-postfix 1 file mtime + P1 run-B.log mtime. Chuỗi 0-vi-phạm GIỮ 0
  (đề xuất).
- T4 trả lời câu hỏi của T56: 3 lần ghi của T56 (~32 KB) là tải ghi nhỏ, KHÔNG
  phải nguyên nhân chính của attempt1; nguyên nhân chính là tải CPU/RAM tổng
  hợp, P1 rebuild dist là thành phần nặng nhất.
- DECODE: quét của T4 KHỚP P3 từng số đếm đầu mục (S1 23, G1 9, D1 17); đề xuất
  **101 → 107** (6 F).
- T4 tự thân: S1 0 file + G1 1 file (postboot-t4-258-gate0wait-i3-12.log, trong
  khe marker tắt — G1 0 F theo tiền lệ) + D1 0 file.
- **(q) đề xuất của T4: T10-258 = 49, parent-258 = 50 — SAI 1** (đúng kỳ vọng:
  T10-258 = 50, parent-258 = 51).
- T4 §8 ghi early-rate P3 là "0/16" — P3 ghi **0/15** (mâu thuẫn nhỏ).
- Poll: 95 poll thật (1 test + 94), 2 instance, resume sau #43 (POLL_RESUME=4,
  instance i3).
- preview.tsx md5 b4c2c092 không đổi.
- Paths: 2 entries (LIMITS + .done).

## §13. T8-258 — O8 / harness / 84l10 / 86n2 (LIMITS 25.139 B, md5 `82284ba8`, .done 12:52:03Z)

- **O8-258 FULL PASS trên #224 + bundle cuối frame-2 5f134995** — webkit
  attempt1 21/21 (12:46:25–12:47:25Z), webkit attempt2 21/21 (12:47:31–
  12:48:30Z), chromium 21/21 (12:48:35–12:49:29Z); exit 0/0/0. Bundle
  `index-CRvYlVlt.js` 1.811.983 B, P1-258 run B, MODE frame; md5 xác minh 5
  lần quanh cửa O8 đều giống hệt; P1 KHÔNG rebuild trong lúc O8 chạy.
  **Chuỗi O8 FULL PASS 7 → 8 (đề xuất)** — lần pass đầu tiên trên bundle ĐÚNG
  bundle giao kể từ đợt 255.
- **Caveat: P1-258 CHƯA NỘP khi O8 chạy** — run B probe MAIN đang chạy lúc
  12:49:54Z; run C (MODE off) có thể build sau và flip dist sang bundle thứ
  ba; bundle đó là bundle THÍ NGHIỆM (control off), KHÔNG phải bundle giao
  (frame-2 theo parent (m)-257) — parent quyết.
- **Harness #224: 5/5 PASS (lần đầu đầy đủ kể từ trước 257).**
- **86n2 clean 3 → 4** (N2 PASS thật trên #224).
- **Stall 85m4: KHÔNG tái diễn — đợt sạch thứ 4 liên tiếp.**
- **84l10-clean 8 → 9.**
- POSTBOOT #224 PASS (đề xuất, CHƯA FINAL); #222 PASS FINAL; #223 KHÔNG PASS.
- F-251-T8-1 trên #224: 16/16 + 9/9 + 21/21 + 29/29; fail-loud +1 ĐÃ GIẢI
  (29 là số ổn định; 30/30 của #222 là ngoại lệ môi trường).
- STALE 22 → 23; Marker 147 → 149.
- (m): #222=1 FINAL, #223=0 FINAL, #224 RAW=1; n 114/132 → 115/134 (T2/T7
  đề xuất — **lưu ý: T8 ghi "(đề xuất T2-258/T7-258)" nhưng T2 viết 115/133,
  chỉ T7 viết 115/134** — gán sai nhẹ).
- Replay #224 bracket (boot+1m01s, boot+14m14s]: dpkg 2 → 1.519 md5 8e203680;
  cache 181 → 181; lists 3 → 32; gst 0 → 269; KHÔNG repair.
- EDQUOT 0 lần mới trong đợt 258.
- DECODE-258: DAT 11:49:49Z → GO 12:20:59Z; W1-258: 12:25:04Z → ~12:29:38Z
  (T4 attempt1 yên #123).
- Paths: 2 entries (LIMITS + .done).

## §14.1 — Số đếm + phán quyết đề xuất (T10-258)

### (q) Đếm độc lập (T10-258, python + shell crosscheck — script viết mới trong lượt này)

- Script: `hidden_files/round258-t10/cc258-count.py` (python, chuyển từ
  cc257-count.py: đợt 258, CLOSING_EXTRA cho 258, neo thêm 4 dòng parent-257)
  + `hidden_files/round258-t10/cc258-xcheck.sh` (shell, chuyển từ
  cc257-xcheck.sh: đợt 258). Quy ước đứng: 40 mục loại trừ + chuẩn hóa tiền
  tố `/home/hatch/workspace/repo-1/` và `repo-1/` trước dedup + dedup toàn
  cục + live-check chỉ đợt hiện tại; entries = tổng entry NUL-delimited RAW;
  paths = DISTINCT đường dẫn đã chuẩn hóa TỒN TẠI dưới repo-1; new = đường
  dẫn có lần đầu xuất hiện toàn cục trong khoảng.
- **Neo parent-253/254/255/256/257 tái hiện CHÍNH XÁC 20/20 dòng:**
  r253 13/36/36/34; 111–253 1559/4790/4272/4055; 204–253 622/2862/2692/2648;
  1–253 2207/10660/7038/7038; r254 13/40/40/34; 111–254 1572/4830/4306/4089;
  204–254 635/2902/2726/2682; 1–254 2220/10700/7072/7072; r255 14/39/39/35;
  111–255 1586/4869/4341/4124; 204–255 649/2941/2761/2717; 1–255
  2234/10739/7107/7107; r256 14/38/38/35; 111–256 1600/4907/4376/4159;
  204–256 663/2979/2796/2752; 1–256 2248/10777/7142/7142; r257 15/34/34/33;
  111–257 1615/4941/4409/4192; 204–257 678/3013/2829/2785; 1–257
  2263/10811/7175/7175.
- Đếm trước khi ghi aggregate (closing chưa có trên đĩa): r258 = 14/31/29/28 —
  MISSING_LIVE_258 = [`docs/PHASE9_ROUND258_LIMITS.md`,
  `docs/PHASE9_ROUND258_LIMITS.md.done`] (2 entry closing, chưa tồn tại);
  paths 29, new 28 (`PHASE9_GAP_ANALYSIS.md` là đường dẫn duy nhất không mới
  trong đợt — T01 append §185).
- **Đếm lại sau khi aggregate + .done + closing đã có trên đĩa: r258 =
  14/31/31/30; 111–258 = 1.629/4.972/4.439/4.222; 204–258 = 692/3.044/2.859/
  2.815; 1–258 = 2.277/10.842/7.205/7.205.**
- Per-file r258 entries: P1 2, P2 2, P3 4, P4 5, T01 2, T1 1, T2 2, T4 2,
  T5 2, T56 1, T7 2, T8 2, T9 2 = 29 thread + closing 2 = 31. 0 entry EXCLUDED
  trong r258; 0 entry đường dẫn tuyệt đối.
- Shell crosscheck (trước closing): r258 trên đĩa 13 batch / 29 entry / 29
  distinct; 204–258 shell 691/3.043/2.898 vs python 691/3.042/2.857 (chưa
  closing) → entry +1, distinct +41; 111–258 shell 1.628/4.971/4.478 vs
  python 1.628/4.970/4.437 → +1/+41; 1–258 shell 2.276/10.841/7.244 vs
  python 2.276/10.840/7.203 → +1/+41. Chênh lệch giải thích đầy đủ theo
  chẩn đoán đứng (40 mục loại trừ + entry r240 gate-note chứa newline thật);
  python là thẩm quyền.
- **Chờ push 204–258 = 692 batch / 3.044 entry / 2.859 đường dẫn / 2.815 file
  mới** + 1 file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json`
  (số phận chưa quyết).
- Kiểm trên đĩa trước khi đóng (T10-258, 13:32:50Z): boot vẫn **#224**
  (btime 1796730169, boot_id `246141d5-b95c-43b6-84c9-afc1d1fd7c54`) — KHÔNG
  có reboot #44; cả 4 marker (DECODE-MEASURING, W1-ACTIVE ở repo-1 và
  hidden_files) đều **VẮNG — gate CLEAR**; mọi md5 LIMITS **không đổi** kể từ
  lúc đọc; GAP 2.149.814 B / `9a606af9` KHÔNG ĐỔI.

### (a) Tiến độ sản phẩm (đề xuất — xem §0)

- **Editing Core:** P1 sửa gốc probe xong; A/B/C đầy đủ lần đầu kể từ 256
  (3/3 run, 0 chết seek/denoise); MAE stab10 A 17,89 / B 18,86 / C 15,85 —
  KHÔNG arm nào ≤ 15; **H1 VẪN MỞ**; `tracked=1` TÌM RA GỐC (reseed muộn do
  nhãn frame giật lùi ±1–2 frame sau pause); seek-compare tái hiện chính xác
  5,7087/5,9985/6,2161; **GIỮ REVERT frame-2** (bundle cuối CRvYlVlt
  byte-identical 256/257, md5 5f134995; unit 145/145; click-test 8/8). P4:
  N2a lần 60 vẫn HOLD UNMET (55/56 ×3); recon độc lập 25/25×11×3 arm, 0 sai
  khác. **O8 FULL PASS trên bundle cuối frame-2 — chuỗi 7 → 8 đề xuất (xem
  (m)).**
- **Audio Mixer (P2):** tone 0/56 ĐẠT lần 13 (chuỗi 12 → 13 đề xuất); VID
  0/28 ĐẠT; **cửa sổ đầu vid 3/4 — pass d −0,201782 dB VƯỢT ngưỡng chuỗi
  0,05 dB → chuỗi sạch 5 → 0 (ĐỨT)**; volkey A 8/8 v2 lần 4 (max 0,161 dB);
  volkey B / W1' 4/4 trên arm B frame-2 **LẦN ĐẦU** (chuỗi ≤0,0315 dB
  13 → 17 đề xuất); đồng hồ ĐẠT theo chuẩn (ii) (chuỗi 0 → 1 đề xuất —
  caveat pass a, parent phán); postfix 2/2 SẠCH; dị thường start_time KHÔNG
  tái diễn (0/2).
- **(A) KHÔNG ĐẠT (P3):** 2 mẫu đơn (c 674, d 673), chuỗi GIỮ 0; sampler v2
  KHÔNG CHẠY (chuỗi BẬT GIỮ 0); drift S2 TỆ HƠN (chuỗi cải thiện 1 → 0,
  ĐỨT); J live 28/28; N11b +3 (n 72 → 75); J15 0/1.426, biên 0,318 s KHÔNG
  ĐỔI lần 23; re-decode 154/200; **CẢNH BÁO BUNDLE: driver đo hoàn toàn trên
  bundle time `6d3aec53`, KHÔNG phải bundle cuối frame-2 — parent quyết xem
  các verdict có mang sang bundle cuối hay không (tiền lệ O8-257).**
- **Yên #123 (T4):** 1 lượt hợp lệ (attempt2 median 48,0); P3' 76 → 77; Sổ đề
  xuất 211/214 → 213/216; chuỗi lượt hợp lệ 1 → 2; Lag5 (b) chuỗi 1 → 0
  (ĐỨT); W1 2 cửa, CẢ 2 CÓ SỰ KIỆN (F-258-T4-1 + F-258-T4-2 mới).
- **Harness/O8 (T8):** O8-258 FULL PASS trên #224 + bundle cuối frame-2
  (21/21 ×3) — chuỗi 7 → 8 đề xuất; harness #224 5/5 PASS; 86n2 clean 3 → 4;
  stall 85m4 sạch đợt 4 liên tiếp; 84l10-clean 8 → 9 đề xuất; POSTBOOT #224
  PASS (chưa FINAL), #222 PASS FINAL, #223 KHÔNG PASS (khóa).

### (b) Reboot #42 (#222→#223, 11:10:19Z) — TRANH CÃI, parent phán

- Xảy ra 25m32s TRƯỚC khi đợt mở; #222 sống 5.351 s theo btime (6.211 s theo
  wall). §14.2-257 của parent KHÔNG nhắc tới #42 (parent đóng 257 lúc
  11:19:02Z trên #223 mới mà không biết).
- **Phía di-chuyển-phiên (T5-258 + T9-258 đề xuất):** watcher-257b pid 15967
  poll liên tục 11:10:08Z → 11:24:40Z cadence 30 s, không dòng RESTART;
  sampler main cadence 60 s đúng pha:16s tới 11:24:17Z; marker-watch CLEAR
  mỗi 20 s tới 11:24:39Z; cả 3 daemon dừng trong vòng 23 s quanh
  ~11:24:17–40Z = host #222 bị thu hồi ~11:24:39–40Z. T9 (đã kiểm lại đúng
  bảng `scheduler.events` sau khi tra nhầm `runtime.events`): cửa sổ
  11:09–11:35Z KHÔNG có requeue/reattach.
- **Phía reboot thật (T2-258 + T01-258 phán):** btime mới 1796728219 =
  11:10:19Z; boot_id mới `01d82b30-8cbf-4717-8637-dcf1f78bb85f`; journal #222
  ĐÃ MẤT (chỉ còn idx 0 = #223 — T2 kiểm trực tiếp).
- **(m) #223 = 0 không chứng minh được hướng nào** (không run nào đang chạy
  lúc 11:10:19Z).
- Pin/RAM-min được tính theo CẢ HAI khung — verdict KHÔNG GHIM và E-247
  KHÔNG ĐỔI dù khung nào; chỉ RAM-min main đổi (264.780 khung quan sát vs
  327.852 khung btime-cut).
- Tiền lệ: #38 di-chuyển-phiên ở 256; #41 reboot thật ở 257. Parent phán.

### (c) Reboot #43 (#223→#224, 11:42:49Z) — ĐÃ XÁC MINH, không tranh cãi

- **#223 sống chỉ 1.950 s** (32m30s — NGẮN NHẤT trong chuỗi gần đây). Boot mới
  **#224**: btime 1796730169, boot_id
  `246141d5-b95c-43b6-84c9-afc1d1fd7c54`.
- Reboot THẬT, xác minh độc lập bởi T01, T7, T5, T9: triple requeue eids
  **14219/14220/14221 @11:43:45.510/.614/.662Z** cho run worker đợt 258
  f07ed8aa, legs **56,510/56,614/56,662 ms** → **(m) #224 RAW = 1**; (m) #223
  = 0 nay FINAL-eligible.
- Replay #223 bị giết sau ~7 phút (KHÔNG HOÀN THÀNH).
- /tmp wipe (T01/T56 nói lần 5 sau #43; P1 nói wipe lần 4 CHƯA XÁC NHẬN; P3
  nói /tmp KHÔNG bị wipe — các file của P3 tạo sau #43 nên cả hai đều có thể
  đúng). P4 mất 1 report JSON /tmp (run 2 attempt 1 — đã chạy lại); T5 mất 5
  daemon đợt 1 (đã chạy lại trên #224); P2 chỉ mất lệnh sleep chờ slot (A).
- **KHÔNG có reboot #44** tính tới 13:32:50Z (T10 kiểm btime trước khi ghi
  aggregate).

### (d) (m) — #222 = 1 FINAL; #223 = 0 FINAL-eligible; #224 RAW = 1; MÂU THUẪN n (m)

- **(m) #222 = 1 FINAL (đề xuất)** — T2/T5/T7/T8/T9 đồng thuận từng số
  (triple 14190/14191/14192, legs 45,283/45,388/45,451 ms, run d617361b).
- **(m) #223 = 0 FINAL-eligible** — T2-258 ghi RAW = 0, T2-259 phán FINAL;
  T5/T7 đồng thuận RAW = 0.
- **(m) #224 RAW = 1** — T5/T7/T8/T9 đồng thuận (triple 14219/14220/14221,
  legs 56,510/56,614/56,662 ms, run f07ed8aa).
- **MÂU THUẪN n (m) — parent phán:** T2-258 + T5-258: **114/132 → 115/133**
  (chỉ +#222 = 1 FINAL). T7-258 + T8-258 + T9-258 (§11): **114/132 →
  115/134** (cộng thêm #223 = 0). Phân tích của T10: số +1 ở mẫu số của T7
  là **#223 = 0** (T7 đếm #223 vào n vì #223 đã chết 11:42:49Z →
  FINAL-eligible), KHÔNG phải #224 raw. Tiền lệ: n chỉ đếm boot được phán
  FINAL trong đợt đó (257: chỉ #221 → 114/132; #222 RAW không đếm; 256: chỉ
  #220). Nếu parent phán cả #222 = 1 FINAL và #223 = 0 FINAL trong đợt này
  → 115/134 (T7); nếu chỉ phán #222, để #223 cho T2-259 → 115/133 (T2).

### (e) ENOSPC

- **ENOSPC #222 = UNDETERMINED FINAL (đề xuất, T2 §2):** chuỗi **124 → 125;
  set 69 → 70; consecutive 59 → 60**.
- ENOSPC #223/#224 → T2-259: #223 mở 4 @11:40:13Z (T5) / T2 đếm 6
  @11:42:47Z; #224: 3 @11:47:45Z → 21 @12:23:50Z → 53 @13:10:05Z;
  close-258-224 ~14:30Z đang chờ.
- ENOSPC close-257-222 = KHÔNG ĐO ĐƯỢC (T9: driver chết ~11:24Z trước mốc
  close 11:30Z ~6 phút; journal #222 đã mất).

### (f) Replay / pin / E-247 / RAM-min

- **Replay #222 = FULL FINAL đề xuất** (T2/T5/T7 đồng thuận) — chuỗi FULL
  2 → 3. **Replay #223 = KHÔNG CHẠY** (chết yểu theo #43). Replay #224 →
  T5-259/T2-259 phán (bracket + số đã có: dpkg 2 → 1.519/`8e203680`, cache
  181 → 181, lists 3 → 32, gst 0 → 269, KHÔNG repair).
- **Pin #222 = KHÔNG GHIM — đề xuất FINAL, BIÊN** (T5/T9 đồng thuận, tin cậy
  thấp; C3 KHÔNG ĐẠT — 0,83× < 1,0×). Pin #223 = CHỈ QUAN SÁT.
  **E-247 GIỮ 11** (cảnh báo: lần chạm trần đầu tiên kể từ #215 + 2 run CEIL
  + 25 mẫu bal≥6M — parent/T2 cân nhắc lại ngưỡng ≥10).
- **RAM-min 257 đầy đủ 264.780 main / 410.024 live — THAY THẾ số frozen**
  (429.236/426.740; **số frozen parent-257 đã dùng KHÔNG ĐỨNG**). B2 #67 =
  319; Live #75 = KHÔNG ĐẠT (tổng live 7.962).
- RAM-min 258 frozen = 412.624 main / 750.164 live (T5/T9 khớp); B2 #68
  frozen = 184; Live #76 frozen = KHÔNG ĐẠT (tổng live 8.016).
- Fold GIỮ #17 (kiểm lần thứ 44). libevent-2.1-7 KHÔNG ĐẾM ĐƯỢC lần thứ 44
  (số đứng GIỮ 40).

### (g) POSTBOOT / Marker / STALE

- **POSTBOOT #222 = PASS FINAL** (xác nhận, T56/T8). **POSTBOOT #223 =
  KHÔNG PASS** (verdict khóa). **POSTBOOT #224 = PASS đề xuất, CHƯA FINAL**
  (T56 verify 12:23:26Z; T8 đồng thuận).
- **Marker 147 → 149 đề xuất** (T01/T56/T8 đồng thuận; #222 KHÔNG cộng —
  chưa từng survey 12/12). **STALE 22 → 23 đề xuất** (T56; +1 orphan
  t8-round257 10:36:07Z port 5560 do #42; T8 đồng thuận).

### (h) CA / F-218 / (c2) / OUTAGE

- **CA #89 = KHÔNG TÍNH** (parent-257 đã quyết; T7 kiểm lại KHỚP).
  **CA #90 = run f07ed8aa CHƯA PHÁN** (đang chạy; sched đúng 1796729751 —
  đính chính brief; T7-259/parent phán khi run kết thúc).
- **F-218 41 → 42** (case #42 = d617361b, ADOPTED ở (h)-257).
  **(c2) GIỮ 11** (chuỗi 21 → 22).
- **F-219: luật "≤" THẮNG, 30–5 → 30–6 (đề xuất)** — chấm dứt chuỗi 11 lần
  thắng liên tiếp của "<" (247–257); mô hình cửa sổ "min = max − 604800"
  VỠ lần đầu kể từ 246.
- **OUTAGE KHÔNG MỚI** (T7: gap max 1.799,957 s < 1.900 s trong cửa sổ đầy đủ
  257); tổng GIỮ 23. HB 6/6 đúng giờ, FP 3/3, DR 0/3 — cửa sổ KHÔNG LÀNH;
  chuỗi slot-lành 0 → 0; HB lũy kế 1.017 → 1.023, DR 482 → 482.
- Backfill VẪN REVERT (0 đính chính T1 — lần đầu kể từ 256); Phantom
  21 → 20; sub-60 27/286.

### (i) Tone / volkey / W1' / đồng hồ / postfix (P2)

- Tone 0/56 ĐẠT (chuỗi 12 → 13 đề xuất); VID 0/28 ĐẠT; vid đầu cửa sổ 3/4
  SẠCH — pass d −0,201782 dB VƯỢT ngưỡng chuỗi 0,05 dB → **chuỗi sạch 5 → 0
  (ĐỨT)**.
- Volkey A 8/8 ĐẠT v2 (max 0,161 dB) lần 4; volkey B / W1' 4/4 ĐẠT trên arm B
  frame-2 **LẦN ĐẦU** (chuỗi ≤0,0315 dB 13 → 17 đề xuất); tiêu chí cũ W1 3/4
  ĐẠT (run 1: 0,0673 VƯỢT) — GIỮ W1' làm chuẩn duy nhất, tiêu chí cũ chỉ ghi
  nhận, KHÔNG cần F mới.
- **Đồng hồ: parent phán cách tính** (xem §9): theo q1+q2 (2 pass yên đầu
  4/4) → ĐẠT (chuỗi 0 → 1 đề xuất); tính cả pass a (yên theo chuẩn nhưng chỉ
  1/4, là pass yên đầu theo thứ tự thời gian) → KHÔNG ĐẠT. Tiền lệ 255/256:
  parent tính theo q2+q3 (2 pass yên đầu).
- **Volkey v2: P2 đề xuất CHẤP NHẬN làm phương pháp đứng từ 257** (bằng chứng
  24 run, 3 đợt — xem §9-257; nay thêm 258: v2 max 0,161 lần thứ 4 liên tiếp
  0,161–0,163 dB). Nếu parent KHÔNG chấp nhận, P2 tiếp tục in cả hai như
  255–258.
- Postfix mix 2/2 SẠCH; dị thường start_time KHÔNG tái diễn (0/2; hồ sơ gộp
  2/16).

### (j) P1 A/B time-33 — H1 VẪN MỞ; tracked=1 TÌM RA GỐC (P1/P4 đồng thuận)

- **Probe sửa gốc XONG (P1 §1; P4 §2 đồng thuận):** 3/3 run, 0 lần chết ở
  seek/denoise; run A att4, B, C đều main 17/17 + seek 9/9 pass; merge 23
  snaps, 26/26 cases, `partial=false` cả 3 run. Lần đầu tiên kể từ đợt 256 có
  A/B/C đầy đủ trong một đợt.
- **MAE stab10: A time-33 = 17,89; B frame-2 = 18,86; C off = 15,85 — KHÔNG
  arm nào ≤ 15. H1 VẪN MỞ** — không kết luận được (thứ tự arm đảo ngược so
  với 256 + noise-control `none` lệch 3,44 > ngưỡng 0,5 → chênh lệch arm nhỏ
  hơn nhiễu đo).
- **FPS sạch KHÔNG ĐẠT ≥ 1,00×:** run A SẬP (off 11,25 paints/s < 18, loại);
  B sạch 0,77×; C sạch 0,91×; trung bình sạch 0,84×.
- **`tracked=1` TÌM RA GỐC:** reseed muộn do nhãn frame giật lùi ±1–2 frame
  sau khi pause (bằng chứng trajDiag ở cả 3 run); validity-gate retry thường
  cứu được; shaky1080/bal run B là ca duy nhất cả 3 attempt đều dính →
  INVALID.
- **Seek-compare TÁI HIỆN CHÍNH XÁC ở cả 3 arm: 5,7087 / 5,9985 / 6,2161**
  (Δ ≤ 0,004; byte-identical giữa các arm).
- **Quyết cuối: GIỮ REVERT về frame-2** (quyết (j)-256 đứng nguyên). Bundle
  cuối `CRvYlVlt` byte-identical 256/257; unit 145/145 PASS; click-test 8/8
  PASS.
- Nợ 259: ổn định currentTime-settling/raw-wait rồi chạy lại A/B với nhiều
  lần lặp; đề xuất sửa tracked=1 (dung sai ±1–2 frame, cần đợt riêng).

### (k) (A) — KHÔNG ĐẠT (P3 là thẩm quyền; sampler đứt; drift tệ hơn)

- **(A) KHÔNG ĐẠT — RMS=0 2 mẫu đơn lẻ [c 674, d 673], 0 chuỗi ≥3; chuỗi (A)
  GIỮ 0** (P3 §10.7/§13.1; T2/T4 đồng thuận). Cơ chế: khoang đói tick 1,03 s
  cả hai; playhead đóng băng ở ph 290,533 (cùng vùng hold với 256/257);
  KHÔNG phải chữ ký disconnect 254.
- **Sampler v2 KHÔNG CHẠY** (early-rate 0/15 ≤ 15%); **chuỗi sampler BẬT
  GIỮ 0** (P3).
- **Drift S2 TỆ HƠN (74/676/676, từ 71/554/552)** — đề xuất chuỗi cải thiện
  1 → 0 (ĐỨT) (P3 §10.9; nguyên nhân dẫn đầu: máy bận trong D1).
- J live ph1 28/28, 0 trượt; N11b +3 (n 72 → 75; median 2,413 → 2,380;
  mean 3,083 → 3,048; ĐẠT 67/75); J15 0/1.426, biên 0,318 s KHÔNG ĐỔI lần
  23; re-decode lũy kế 154/200; clamp (i) = 0 đợt thứ 8 liên tiếp; PFR 0/321.
- **CẢNH BÁO BUNDLE: driver đo hoàn toàn trên bundle time `6d3aec53`,
  KHÔNG phải bundle cuối frame-2 — parent quyết xem các verdict (A)/drift/
  J/N11b có mang sang bundle cuối hay không (tiền lệ O8-257).**
- **Đính chính records P3 (P4 đếm lại từ JSON gốc): driver 39.852 → 39.352;
  tổng 43.612 → 43.112** (sai +500 — xem §11).
- P3 đối chiếu lại 17/17 mục §11-257 KHỚP P3-257 từng số — nợ đối chiếu ĐÃ
  ĐÓNG ở phía P3. **P4-258 đã đối chiếu xong đợt 258: đếm lại độc lập từ JSON
  gốc 258 (kit P3-258), KHỚP P3-258 TỪNG SỐ trừ records (39.352/43.112)** —
  xem §11. Nợ đối chiếu 17/17 ĐÃ ĐÓNG cả hai phía (với đính chính records).

### (l) Yên #123 / P3' / Sổ đề xuất (T4)

- **Yên #123: 1 lượt hợp lệ — P3' 76 → 77** (verified_core n 71 → 72, mean
  48,1549 → 48,1528; gap 5). Chuỗi lượt hợp lệ 1 → 2; chuỗi 0-valid GIỮ 0.
- **Sổ đề xuất 211/214 → 213/216 distinct**, occ 329/348 → 333/352.
  Labellag (b) chuỗi 9 → 10; lag5 (b) chuỗi 1 → 0 (ĐỨT).
- W1-1 + W1-2 CÓ SỰ KIỆN (xem (o)); F-258-T4-1 + F-258-T4-2 mới; chuỗi
  0-vi-phạm GIỮ 0 đề xuất.

### (m) O8 / harness / 84l10 / 86n2 (T8)

- **O8-258 FULL PASS trên #224 + bundle cuối frame-2 `5f134995` — chuỗi 7 →
  8 đề xuất (T8 §13; T56/T5 corroborate POSTBOOT #224 PASS) — lần pass đầu
  tiên trên bundle ĐÚNG bundle giao kể từ đợt 255.** Caveat: P1-258 CHƯA NỘP
  khi O8 chạy (run B probe MAIN đang chạy lúc 12:49:54Z; run C (MODE off) có
  thể build sau và flip dist sang bundle thứ ba — bundle đó là bundle THÍ
  NGHIỆM (control off), KHÔNG phải bundle giao (frame-2 theo parent (m)-257)
  — parent quyết.
- **86n2 clean chuỗi 3 → 4 đề xuất** (N2 PASS thật trên #224). **Stall 85m4:
  đợt sạch thứ 4 liên tiếp đề xuất.** **84l10-clean 8 → 9 đề xuất.**
- Harness #224 5/5 PASS (lần đầu đầy đủ kể từ trước 257).
  F-251-T8-1 ALL PASS trên #224 (fail-loud #224 = 29/29 — +1 trên #222 đã
  giải: 29 là số ổn định, 30/30 là ngoại lệ môi trường).
- **O8 #222 (đợt 256) KHÔNG CHẠY** — T5 §7 ghi "O8 #222 KHÔNG CHẠY đợt 258"
  là SAI (T8-258 ĐÃ chạy O8-258 FULL PASS trên frame-2 — xem §13).

### (n) DECODE — ghi nhận, parent phán (P3/T4/T2 quét; không luồng nào gán số F)

- Cửa thật: S1 [11:46:30Z, 11:49:34Z], G1 15 s, D1 [11:49:49Z, 12:20:59Z]
  (31m10s).
- Quét P3 (12:35:18Z, 372.746 file): S1 23 (P3 3 + 20 ngoài P3: P1 7, T5 7,
  T7 3, T01 1, T56 1, P4 1); G1 9 (P3 7 + T5 1 + T4 1, 0 F); D1 17 (P3 15 +
  T5 2). T4 quét độc lập KHỚP P3 từng số đếm đầu mục.
- **Đề xuất DECODE 101 → 107 (6 F: 1 F mỗi nhóm có file trong S1 — P1, T5,
  T7, T01, T56, P4; D1 không thêm nhóm mới).**
- **NHƯNG quét bỏ sót dist rebuild 11:47:04Z trong S1** (P1 rebuild lại
  12:26–12:30Z làm birth/mtime bị ghi đè trước khi quét 12:35Z chạy) — lần
  đầu tiên quét DECODE bỏ sót một lần ghi repo-1 trong cửa do ghi đè mtime;
  parent ghi nhận.
- T01 §13: LIMITS bị sửa trong S1 theo mtime (11:47:37Z) nhưng birth 11:44Z
  (trước S1) → 0 F theo quy ước birth; .done v1 sinh TRONG S1 → TỰ XÓA, nộp
  lại sau D1 đóng.
- T56: F-258-T56-8 (verify #224 lần đầu 12:01:58Z trong DECODE — tự xóa, chạy
  lại sau GO, byte-identical).
- T4 tự thân: S1 0, G1 1 (trong khe marker tắt — 0 F), D1 0.
- P4: 1 file trong S1 (playfalse258-out.txt, mtime 11:46:36Z — flush cuối lúc
  mock kết thúc; gate CLEAN lúc bắt đầu 11:46:21Z).

### (o) W1 — 2 cửa, CẢ 2 CÓ SỰ KIỆN (T4; P2/P3 corroborate)

- W1-1 [12:25:04Z, ~12:29:38Z] (attempt1 yên #123): **CÓ SỰ KIỆN —
  F-258-T4-1 mới (P1+P2+T56+T9):** P1 rebuild dist 262 file birth trong
  repo-1 + P1 run258.sh + P2 1 file + T56 1 file mtime + T56 3 file birth (đã
  TỰ XÓA) + T9 7 file mtime / 5 file birth.
- W1-2 [~12:29:38Z, ...] (attempt2 yên #123): **CÓ SỰ KIỆN — F-258-T4-2 mới
  (P1+P2-postfix):** P1 8 file birth + P2-postfix 1 file mtime + P1
  run-B.log mtime.
- Hậu quả với phép đo yên: attempt1 KHÔNG HỢP LỆ (B2+B5 — load1 max 6,83,
  RAM min 445 MB); nguyên nhân chính là tải CPU/RAM tổng hợp, P1 rebuild dist
  là thành phần nặng nhất; 3 lần ghi của T56 (~32 KB) là tải ghi nhỏ, KHÔNG
  phải nguyên nhân chính (T4 trả lời T56). Attempt2 HỢP LỆ (median 48,0).
- **Chuỗi 0-vi-phạm GIỮ 0 (đề xuất)** — F-258-T4-1 + F-258-T4-2 là F NHẸ
  (tiền lệ F-257-T4-2).
- T56 F-258-T56-16: LIMITS/.done/paths bản đầu ~12:27Z TRONG W1-1 — TỰ XÓA
  12:28:08Z, làm lại sau GO. T9 tự báo 7 file trong W1-1 (ghi trong lúc W1 mở
  mà không gate; bài học cho T9-259). P2: W1 chặn đúng 2 lần (pan-c
  12:25:04Z, mix postfix 12:56:51Z) — 0 vi phạm.

### (p) Các lệch nhỏ đã ghi (parent ghi nhận, không cần phán nội dung)

1. Lệch thứ tự nộp cờ (mẫu lặp lại): .done tạo TRƯỚC khi LIMITS chốt nội dung
   cuối ở T56 (12:34:44Z → 12:35Z), T4 (13:13:05Z → 13:14Z) — nội dung đã
   chốt và đối chiếu; T10 ghi nhận để parent biết — không coi là vi phạm nộp
   cờ, nhưng các đợt sau nên tạo .done SAU khi LIMITS chốt.
2. T56 không liệt kê `.done` của mình trong paths file (chỉ LIMITS) — .done
   vẫn có trên đĩa (0 B); số entry đếm theo đúng paths file đã liệt kê.
   (T1 cũng chỉ LIMITS — mẫu đứng.)
3. T2 LIMITS viết TRƯỚC khi biết #43 nên không nhắc #43 (nộp 11:44Z, sau #43
   11:42:49Z) — các verdict về #222 không bị ảnh hưởng.
4. P4 đọc bản nháp P1 cũ (md5 `eb8f9078`, 58 dòng) nên ghi "LIMITS P1 chỉ 58
   dòng, không có §5" — STALE; LIMITS P1 cuối (b758ad60, 28.847 B) CÓ §5 đầy
   đủ.
5. P4 §6 ghi "#223 sống 2.150 s" — SAI; đúng là 1.950 s.
6. P4 §6(4) "O8 chưa chạy đợt này" + T5 §7 "O8 #222 KHÔNG CHẠY đợt 258" —
   STALE/SAI: T8-258 ĐÃ chạy O8-258 FULL PASS trên frame-2 (12:46–12:49Z).
7. T9 header ghi "tổng điền sẵn GIỮ 39" — SAI; đúng là 41 (theo agg
   parent-257 + T5).
8. T9 §10 trích T4 là 33.232 B lúc 13:11Z — bản nháp cũ (T4 cuối 45.565 B,
   13:14Z); T9 §10 nói "yên #123 KHÔNG HỢP LỆ (W1-1)" — SAI/STALE: T4 cuối
   phán yên #123 CÓ 1 lượt hợp lệ (attempt2).
9. T9 §10 trích P3 "early-rate 0/16" — P3 ghi 0/15 (T4 §8 cũng ghi 0/16 —
   mâu thuẫn nhỏ, P3 là thẩm quyền).
10. T9 header ghi nộp ~13:35Z — mtime đĩa 13:18Z (chênh giờ cần ghi nhận).
11. T7 §7 ghi "(m) #223 = 0... T2-258 quyết FINAL" — SAI QUYỀN: T2-258 ghi
    RAW = 0, T2-259 phán FINAL (T5 §5 đính chính).
12. T8 gán n (m) 115/134 cho "đề xuất T2-258/T7-258" — gán sai nhẹ: T2 viết
    115/133, chỉ T7 viết 115/134.
13. T4 (q) đề xuất "T10-258 = 49, parent-258 = 50" — SAI 1 (đúng kỳ vọng:
    T10-258 = 50, parent-258 = 51).
14. T5 §5b ghi delta B2 sau freeze "chrome +7, WebKitWebProces +1" — SAI;
    đúng là chrome +7, ffmpeg +1 (T9 kiểm lại trực tiếp từ log).
15. Mâu thuẫn T01 §13 vs quét P3 về file T01 trong S1: P3 quét thấy T01 1 file
    trong S1 (`selfcheck-postboot-258t01-boot-246141d5.txt`, birth+mtime
    11:47:37Z) trong khi T01 §13 nói không còn file T01 nào sinh trong S1/D1.
16. Compaction purge đang chạy (tiền lệ 257): eid 12887 vẫn mất khỏi muse.db;
    exec-log giảm — chỉ ảnh hưởng số đếm, không ảnh hưởng witness/gap.
17. T9 marker-watch cho S1/D1 lệch vài chục giây so với marker chính xác của
    P3 (cadence 20 s — lấy mốc P3 làm chuẩn; tiền lệ 256/257).
18. T01/T56/P3 nói khác nhau về /tmp wipe sau #43 (lần 5 / lần 4 CHƯA XÁC
    NHẬN / không bị wipe) — xem §14.1 (c); các file của P3 tạo sau #43 nên cả
    hai đều có thể đúng.

### (q) (q) — T10-258 = 50; parent-258 = 51 (nếu parent chấp nhận)

- Neo (q): parent-253 = 41, T10-254 = 42, parent-254 = 43, T10-255 = 44,
  parent-255 = 45, T10-256 = 46, parent-256 = 47, T10-257 = 48,
  parent-257 = 49. **T10-258 = 50.**
  Parent-258 = 51 khi parent đóng đợt 258.

### (r) EDQUOT mới + /tmp wipe — sự cố hạ tầng

- **EDQUOT 0 lần mới trong đợt 258** (T8 + T56 đồng thuận); disk 51G trống
  lúc 12:25:07Z (T56). Disk quota 75G/76G — dọn/tăng TRƯỚC đợt 259 (tiền lệ
  257: EDQUOT 3 lần trong ngày 08/12; đợt này may mắn 0 lần).
- **/tmp bị wipe theo #43** (lần 5 theo T01/T56; P1 nói lần 4 CHƯA XÁC NHẬN;
  P3 nói không bị wipe — xem §14.1 (c)): P4 mất 1 report JSON /tmp (run 2
  attempt 1 — đã chạy lại); T5 mất 5 daemon đợt 1 (đã chạy lại trên #224);
  P2 chỉ mất lệnh sleep chờ slot (A).
- Bài học đứng (từ 256, vẫn giá trị): **KHÔNG copy `chrome-userdata` khi copy
  headed-parity của P1 (222M/run).**

### Nợ cho 259 (tổng hợp từ LIMITS các luồng)

1. P1-259: H1 vẫn mở — ổn định currentTime-settling/raw-wait rồi chạy lại A/B
   với nhiều lần lặp; đề xuất sửa tracked=1 (dung sai ±1–2 frame, cần đợt
   riêng); kiểm gate TRƯỚC khi copy dist (run258.sh đã sửa — giữ nguyên).
2. P4-259: N2a lần 61; MAE chính thức khi P1 có run B/C; đối chiếu P3 17/17
   mục đợt 258 (với đính chính records P3 39.352/43.112).
3. P3-259: base N11b trong final259.py GIỮ NGUYÊN n=75 (3 điểm mới a 2,289 /
   b 2,230 / d 2,097 — kiểm median 2,380 / mean 3,048 KHỚP §10.3-258 trước khi
   chạy); kiểm kit bằng `comm` trước khi chạy; kiểm đường dẫn Chrome trước
   smoke (chromium-1255 đã mất — bài học 257); KHÔNG tự sửa luật sampler
   (f)-221; khi đọc "drought 0 khoang", đối chiếu thêm sample-interval max +
   ctxT jump; khi tính lại bộ ba drift, dùng đúng luật dive (thô = over-bar
   trước lọc lag; kept = `nOverBar` trong clusters JSON; KHÔNG dùng "S2 kept"
   của dive log).
4. P2-259: parent quyết estimator v2 có thành phương pháp đứng cho volkey từ
   257 hay không (xem (i)); nếu chấp nhận: verdict volkey chỉ cần v2 (+
   lag-fit cross-check); v1 giữ lại 258–259 để đối chiếu rồi bỏ.
5. T2-259: phán (m) #223 FINAL + (m) #224 FINAL khi #224 chết + ENOSPC
   #223/#224 + CA #90.
6. T5-259: phán Replay #224 + pin #224 + RAM-min 258 đầy đủ + B2 #68 / live
   #76.
7. T56-259: tiếp quản watcher-258 pid 24590 (END 14:35:51Z); xác nhận POSTBOOT
   #224 FINAL khi #224 chết + STALE (orphan mới sau #43?); T01-259 GAP §186
   từ §14.2-258 bản parent thật.
8. T8-259: chạy lại O8 trên bundle cuối frame-2 (nếu P1 flip dist sau run C);
   fail-loud +1 trên #222 ĐÃ GIẢI (29 ổn định) — đóng.
9. T9-259: pin #224 + RAM-min 258 đầy đủ + close-258-224 ~14:30Z; KHÔNG ghi
   file phi-append trong cửa W1 khi chưa gate (bài học F-258-T4-1).
10. T01-259: kiểm btime TRONG CÙNG exec nộp cờ (bài học #43 đúng lúc nộp cờ).
11. Dọn/tăng disk quota trước đợt 259 + KHÔNG copy chrome-userdata (xem (r)).
12. Nợ đứng: backfill claimed bị revert (T1-255 quyết cơ chế); file oversize
    6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` chưa quyết số phận;
    TTS 39 cấm kiểm lại; ci-security.yml vẫn 403 chờ user; OUTAGE scheduler
    8.406 s đợt 179 nguyên nhân chưa xác định (host-side); DR vẫn TẮT.

## §14.2 — Quyết của parent (đợt 258)

## §14.2 — Quyết của parent (đợt 258)

(a) **CHẤP NHẬN — A/B/C P1 HOÀN THÀNH (lần đầu kể từ 256; 3/3 run, 0 chết ở seek/denoise), H1 VẪN MỞ (MAE stab10 A 17,89 / B 18,86 / C 15,85 — không nhánh nào ≤ 15); GIỮ REVERT frame-2 (bundle CRvYlVlt md5 5f134995); fix tracked=1 đã tìm ra gốc (reseed muộn do nhãn frame giật ±1–2 frame sau pause).** FPS sạch 0,84× trung bình (B 0,77×, C 0,91×, A sập) — KHÔNG ĐẠT ≥ 1,00×. Seek-compare tái hiện 5,7087/5,9985/6,2161. N2a lần 60 vẫn HOLD UNMET (55/56 ×3). Probe-death đã sửa gốc (timeout mọi evalJs; manifest tăng dần; tách phase seek/denoise ra khỏi probe chính).
(b) **Reboot #42 (#222→#223, 11:10:19Z) — DI CHUYỂN PHIÊN, theo tiền lệ #38 (đợt 256).** Bằng chứng: watcher-257b pid 15967 poll liên tục 11:10:08Z → 11:24:40Z cadence 30 s, không dòng RESTART; sampler main cadence 60 s đúng pha :16s tới 11:24:17Z; marker-watch CLEAR mỗi 20 s tới 11:24:39Z; cả 3 daemon dừng trong vòng 23 s quanh ~11:24:17–40Z = host #222 bị thu hồi ~11:24:39–40Z. #222 sống mồ côi ~14m20s sau khi boot record #223 được tạo lúc 11:10:19Z — đúng mẫu #38. Btime mới/boot_id mới/journal mất cũng phù hợp với di chuyển phiên. **Chuỗi reboot VẪN ĐẾM #42** (tiền lệ #38: boot record mới được tạo; sống mồ côi là chồng lấn, không phủ định chuyển boot). #222 sống 5.351 s theo btime (09:41:08Z → 11:10:19Z), 6.211 s theo wall (→ ~11:24:39Z). **Reboot #43 (#223→#224, 11:42:49Z) — ĐÃ XÁC MINH, không tranh cãi** (btime #224 1796730169 = 11:42:49Z; triple requeue 11:43:45Z). #223 sống 1.950 s (11:10:19Z → 11:42:49Z) — NGẮN NHẤT chuỗi gần đây. Boot hiện tại #224 (btime 1796730169, parent kiểm 13:42:54Z).
(c) **Số đếm (parent hh258-* — python KHỚP T10 từng số; neo parent-257 tái hiện CHÍNH XÁC): r258 = 14/31/31/30; 111–258 = 1.629/4.972/4.439/4.222; 204–258 = 692/3.044/2.859/2.815; 1–258 = 2.277/10.842/7.205/7.205.** Thread-only 13 batch / 29 entry; closing +1 batch/+2 entry/+2 đường dẫn/+2 file mới. Per-file: P1 2, P2 2, P3 4, P4 5, T01 2, T1 1, T2 2, T4 2, T5 2, T56 1, T7 2, T8 2, T9 2, closing 2. Đường dẫn không-mới duy nhất: PHASE9_GAP_ANALYSIS.md. Không có đường dẫn thiếu live, không có entry loại-trừ. T10 ghi "13 luồng + closing" (agg dòng 66) là ĐÚNG đợt này — 13 luồng, KHÔNG có T56B (đợt 257 có T56B là luồng thứ 14).
(d) **(m) #222 = 1 FINAL (parent kiểm muse.db); (m) #224 RAW = 1; (m) #223 = 0 FINAL (parent phán — xem cuối bullet).** (m) #222: triple eids 14190/14191/14192 @09:41:53.283211Z/.388094Z/.450567Z, run d617361b, btime #222 1796722868 → legs 45,283/45,388/45,451 ms (T2 kiểm độc lập, KHỚP parent từng số); #222 CHẾT ~11:10:19Z → FINAL. (m) #224 RAW = 1: triple eids 14219/14220/14221 @11:43:45.510058Z/.613666Z/.661835Z, run f07ed8aa, btime #224 1796730169 → legs 56,510/56,614/56,662 ms — T2-259 phán FINAL khi #224 chết. (m) #223 = 0: KHÔNG có requeue/reattach nào trong [11:09Z, 11:35Z) — không run nào đang chạy lúc 11:10:19Z (d617361b finished 11:09:14Z; f07ed8aa scheduled 11:35:51Z); (m) #223 = 0 KHÔNG chứng minh được hướng nào cho tranh cãi #42. (m) #223 = 0 FINAL (parent phán): #223 đã chết 11:42:49Z → FINAL-eligible; (m) #223 = 0 đã đo chắc chắn (không run nào đang chạy lúc 11:10:19Z); tiền lệ 254/256 đếm FINAL = 0 vào mẫu số → n (m) 114/132 → **115/134** (T7/T8/T9 đề xuất; T2/T5 đề xuất 115/133 — KHÔNG theo vì #223 đã chết và (m) = 0 đã đo chắc chắn, phải đếm vào mẫu số).
(e) **ENOSPC #222 = UNDETERMINED FINAL (chấp nhận đề xuất T2).** Chuỗi 124 → 125; set 69 → 70; consecutive 59 → 60. Disk lúc T56 nộp cờ (12:25:07Z): /home/hatch 51G trống (67%) — đã dọn TRƯỚC đợt (xóa 35 thư mục chrome-userdata trong kit đợt 250–256 = 4,7G); EDQUOT 0 lần mới trong đợt 258.
(f) **Replay #222 = FULL FINAL; pin #222 = KHÔNG GHIM FINAL (BIÊN, tin cậy thấp); E-247 GIỮ 11; RAM-min 257 đầy đủ (khung quan sát — parent phán, xem cuối bullet); RAM-min 258 frozen 412.624 main / 750.164 live; B2 #67 = 319; B2 #68 frozen = 184; Live #75 KHÔNG ĐẠT; Live #76 frozen KHÔNG ĐẠT.** Replay #222 FULL FINAL — chuỗi FULL 2 → 3 (đóng băng 09:41:57Z → 09:52:28Z 10m31s do apt-get update chậm, rồi chạy bù xong 09:57:23Z; KHÔNG repair như #221). Replay #223 KHÔNG CHẠY (chết cùng #43); Replay #224 → T5-259/T2-259. Pin #222 KHÔNG GHIM FINAL (marginal): main ĐẦY ĐỦ 100 mẫu (09:44:13–11:24:17Z), live chỉ 55 mẫu (chết sớm, TRƯỚC cả 2 run CEIL); C3 KHÔNG ĐẠT (0,83× < 1,0×); T5 đối chiếu KHỚP từng số; mốc chết dùng 11:24:39Z (quan sát). Pin #223 chỉ quan sát (không phán); E-247 GIỮ 11 (cảnh báo: lần đầu chạm trần kể từ #215 — parent/T2 xem lại ngưỡng ≥10). RAM-min 257 đầy đủ: khung quan sát 264.780 main / 410.024 live (parent phán: nhất quán với phán DI CHUYỂN PHIÊN #42 — #222 sống tới 11:24:39Z theo wall; khung btime-cut 327.852 main @11:04:16Z cắt bỏ giai đoạn mồ côi, KHÔNG dùng; số frozen 429.236/426.740 parent-257 đã dùng KHÔNG ĐỨNG). RAM-min 258 frozen = 412.624 main / 750.164 live (FREEZE 13:13:20Z, boot #224; T5/T9 KHỚP từng số). B2 #67 (đợt 257, hoàn chỉnh) = 319 spike; B2 #68 (đợt 258, frozen) = 184 spike (#223 40 + #224 144); Live #75 KHÔNG ĐẠT; Live #76 frozen KHÔNG ĐẠT.
(g) **POSTBOOT #222 = PASS FINAL; POSTBOOT #223 = KHÔNG PASS (verdict khóa); POSTBOOT #224 = PASS đề xuất, CHƯA FINAL; Marker 147 → 149; STALE 22 → 23 (chấp nhận đề xuất T56/T01/T8).** POSTBOOT #222 PASS FINAL: T56-257b verify PASS 09:57:47Z (boot+16m39s) + #222 chết ~11:10:19Z → FINAL-eligible (T56-258 xác nhận). POSTBOOT #223 KHÔNG PASS — verdict khóa: poll0 T56-258 11:39:49Z (boot+29m30s, exit 1, 1.146 B / edf15b74) + replay bắt đầu muộn boot+25m26s (11:35:46Z) + #223 chết 11:42:49Z; cell-health #223 lúc đo (11:40–11:45Z): lib 0/6 MISS, GST 0 .so, dpkg 2 dòng — cell CHƯA REPLAY XONG. POSTBOOT #224 PASS đề xuất, CHƯA FINAL: poll0 check-only 11:44:18Z (boot+1m29s, FAIL, exit 1) → verify PASS 12:23:26Z (T56-258); #224 còn sống lúc đóng → T56-259 xác nhận FINAL. Marker 147 → 149 (+#223, +#224; #222 KHÔNG ĐẾM — chưa bao giờ survey 12/12; prep kiểm độc lập: #223 survey 12/12 theo T01-258 §2, #224 T56 verify PASS). STALE 22 → 23 (+1 orphan t8-round257 10:36:07Z port 5560 do #42; ACQ 1,345/REL 1,322; KHÔNG có orphan mới do #43; T4/T8 đồng thuận).
(h) **CA #90 = KHÔNG TÍNH (parent kiểm muse.db); OUTAGE KHÔNG MỚI (parent kiểm muse.db); backfill VẪN NULL lần đọc thứ 7; F-219: "≤" THẮNG, 30–5 → 30–6.** CA #90: run f07ed8aa SUCCEEDED, sched 1796729751, claimed 1796737308, finished 1796737355, cf-final = 47 s < 60 (luật CA đứng: cf ≥ 60 mới TÍNH). Chuỗi nhạy 2 → 3; chuỗi SUCCEEDED 13 → 14; họ CA GIỮ 57 = 32S/17T/8F; F-218 42 → 43 (case #43 = f07ed8aa), chuỗi liên tiếp 22 → 23; (c2) GIỮ 11 (cf 47 s ngoài khoảng 5..9 s). T7-258 KHÔNG phán được (run còn chạy lúc nộp — cùng mẫu CA #88/#89); T7-259 KHÔNG phán lại. OUTAGE KHÔNG MỚI trong cửa sổ đầy đủ đợt 257 [08:35:51Z, 11:35:51Z): gap max 1.799,957 s tại event 14187 < ngưỡng 1.900 s; tổng GIỮ 23. Backfill claimed VẪN NULL (lần đọc thứ 7; 0 đính chính bởi T1 — lần đầu kể từ 256; cơ chế claimed vẫn chưa quyết). F-219: "≤" THẮNG, 30–5 → 30–6 — chấm dứt chuỗi 11 lần thắng của "<" (247–257); mô hình cửa sổ "min = max − 604800" GÃY lần đầu kể từ 246. Phantom 21 → 20 (221634a3 bị prune — KHÔNG phải lật trạng thái); sub-60 27/286 (T7 đính chính, KHỚP T1-258 từng số).
(i) **Tone 0/56 ĐẠT (chuỗi 12 → 13); VID 0/28 ĐẠT; vid đầu cửa sổ 3/4 — pass d VƯỢT → chuỗi sạch 5 → 0 (GÃY); volkey A 8/8 estimator v2 lần 4; W1' 4/4 trên arm B frame-2 LẦN ĐẦU (chuỗi ≤0,0315 dB 13 → 17); tiêu chí cũ W1 3/4 — GIỮ W1' làm chuẩn duy nhất; postfix mix 2/2 SẠCH; Đồng hồ: ĐẠT (chuỗi 0 → 1 — parent phán, xem cuối bullet).** Tone 0/56 ĐẠT — max 0,047294 dB (lan b, stereo-mp3-steps, pan −0,5 L), ngưỡng 0,055 dB (P4 đếm lại KHỚP P2). VID 0/28 ĐẠT — max 0,064884 dB (lan d, +0,5 R), giới hạn 0,12 dB (P4 đếm lại KHỚP P2). Vid đầu cửa sổ max |Δ| = 0,201782 dB (pass d) — 3/4 sạch theo ngưỡng chuỗi 0,05 dB; pass d VƯỢT (257: 4/4, max 0,018601 dB) → chuỗi sạch 5 → 0. Volkey A 8/8 v2 lần 4 (max 0,161 dB); volkey B / W1' 4/4 trên arm B frame-2 LẦN ĐẦU (chuỗi ≤0,0315 dB 13 → 17); tiêu chí cũ W1 3/4 — GIỮ W1' làm chuẩn duy nhất (như 253–257); postfix mix 2/2 SẠCH. Volkey v2 là verdict đứng (đã chấp nhận ở (i)-257); v1 giữ lại 259 để đối chiếu rồi bỏ. Đồng hồ: ĐẠT (parent phán): P2 §3.7 — 6 pass yên q (q1–q6), q1–q5 đều 4/4, q6 0/4; 2 pass yên đầu theo luật đứng là q2+q3, đều 4/4 → ĐẠT theo chuẩn (ii) (tiền lệ 255/256/257), chuỗi 0 → 1 (q1–q5 đều 4/4 nên mọi cặp đều ĐẠT). Pass a yên theo chuẩn nhưng chỉ 1/4 — là pass tone, KHÔNG phải pass q, chỉ làm bối cảnh (như pass c ở 256, a/b ở 257); tính cả pass a sẽ lật thành KHÔNG ĐẠT nhưng luật đứng không tính pass tone vào verdict đồng hồ. 25/44 case ≥0,90× (257: 35/44).
(j) **P1 A/B/C — HOÀN THÀNH (lần đầu kể từ 256); H1 VẪN MỞ; tracked=1 TÌM RA GỐC.** MAE stab10 (t1/t2/t3): A 16,85/22,08/14,73 → 17,89; B 15,82/21,96/18,80 → 18,86; C 18,44/15,51/13,59 → 15,85 — KHÔNG nhánh nào ≤ 15. H1 VẪN MỞ: thứ tự nhánh đảo so với 256 + noise-control `none` lệch 3,44 > 0,5 → chênh lệch giữa các nhánh nhỏ hơn nhiễu đo. FPS sạch: B 0,77×; C 0,91×; A loại (sập); trung bình sạch 0,84× — KHÔNG ĐẠT ≥ 1,00×. tracked=1: reseed muộn do nhãn frame giật lùi ±1–2 frame sau khi pause (trajDiag ở cả 3 run: run B stab10@3 att1 drop `frameIdx 97 ← prev 98, gap -1`; run C stab21@1 att1 reseed `gap -2`); P1-259 đề xuất fix (±1–2 frame, cần lượt riêng). Seek-compare: 5,7087/5,9985/6,2161 (cả 3 nhánh giống hệt). N2a lần 60 vẫn HOLD UNMET (55/56 ×3). P1-258 đã sửa gốc probe chết ở phase seek: timeout mọi evalJs; manifest tăng dần (saveManifest(true) sau mỗi snapshot + sau mục FPS); tách phase seek/denoise ra khỏi probe chính (env P1_258_PHASE). P4 recon MAE = P1 chính thức, 0 sai khác (P4 không chạy probe MAE headed riêng — headline A/B/C là của P1).
(k) **(A) KHÔNG ĐẠT (2 mẫu đơn lẻ c 674, d 673; chuỗi GIỮ 0); sampler v2 KHÔNG CHẠY (chuỗi BẬT GIỮ 0); drift S2 TỆ HƠN (chuỗi cải thiện 1 → 0); J live 28/28; N11b +3 (n 72 → 75); J15 0/1,426, biên 0,318 s KHÔNG ĐỔI lần 23; re-decode 154/200; clamp (i) = 0 lần 8; P4 đếm lại sửa tổng records P3: driver 39,852 → 39,352, tổng 43,612 → 43,112; verdict P3 trên bundle time ĐƯỢC CHẤP NHẬN (có caveat — parent phán).** (A) KHÔNG ĐẠT — RMS=0 2 mẫu đơn lẻ [c 674, d 673], 0 chuỗi ≥3; lần thứ 3 liên tiếp sự kiện (A) ở cùng ph 290,533 (256: ph 290,333; 257 + 258: ph 290,533); chuỗi (A) GIỮ 0. Sampler v2 KHÔNG CHẠY thật (early-rate 0/15 ≤ 15% — P3 là chuẩn, T9/T4 ghi "0/16" là sai); chuỗi BẬT GIỮ 0. Drift S2 TỆ HƠN (74/676/676; chuỗi cải thiện 1 → 0) — máy bận là nguyên nhân dẫn đầu (loadPreClick smoke 7,85 vs 257: 0,65; không có fix code mới ở 258). J live ph1: 28/28, 0 trượt. N11b: +3 điểm mới (a 2,289 s; b 2,230 s; d 2,097 s); n 72 → 75. J15: 0/1,426, biên 0,318 s KHÔNG ĐỔI (lần thứ 23); J15>15 s: 591 (GIỮ); J12>12 s: 729 (GIỮ). Re-decode 154/200. Clamp (i) = 0 lần 8. P4 đếm lại độc lập từ JSON gốc 258: records driver (len(records)) long 10,146 / a 7,314 / b 7,421 / c 7,419 / d 7,052 → **driver 39,352**; smoke 3,760; tổng 43,112 — P3-258 §1 dòng 223 và §11 dòng 506 ghi "39,852 / 43,612" là **SAI +500** (sai số duy nhất). Driver P3 ((A)/drift/J/N11b) chạy toàn bộ trên bundle time 6d3aec53, KHÔNG phải bundle frame-2 cuối — parent phán: verdict P3 ĐƯỢC CHẤP NHẬN cho đợt 258 (về (A)/drift/J/N11b — đo hành vi decode/driver, không phụ thuộc bundle: sự kiện (A) ở cùng ph 290,533 như 257 là chữ ký hệ thống, không phải artifact bundle; drift/J/N11b là đo decode/driver). Caveat: mọi verdict phụ thuộc bundle (MAE, stabilize) lấy từ P1/P4, không từ driver P3. Tiền lệ: đợt 256 P3 cũng đo trên bundle time khi bundle cuối là frame-2, parent đã chấp nhận. O8-257 chỉ áp cho O8 (test đầu-cuối phải chạy trên bundle giao), không áp cho đo driver của P3. P3-259 nên chạy driver trên bundle cuối khi có thể.
(l) **Yên #123: 1 lượt hợp lệ — P3' 76 → 77 (verified_core n 71 → 72, mean 48,1549 → 48,1528; gap 5).** Attempt2-246141d5 HỢP LỆ (exit 0, 20/20, class B ĐẠT 5/5, tickCost median 48,0 ms ≤ 60); attempt1 KHÔNG HỢP LỆ (B2+B5). Chuỗi lượt hợp lệ 1 → 2; chuỗi 0-valid GIỮ 0. Sổ đề xuất 211/214 → 213/216 distinct, occ 329/348 → 333/352. Labellag (b) chuỗi 9 → 10; lag5 (b) chuỗi 1 → 0 (GÃY).
(m) **O8-258 FULL PASS trên #224 + bundle frame-2 5f134995 — chuỗi 7 → 8 (parent phán).** T8: O8 FULL PASS 21/21 ×3 trên bundle frame-2 (12:46–12:49Z) — lần chạy lại trên frame-2 mà §14.2-257 (m) đã ra lệnh. Prep kiểm độc lập trên đĩa: dist/ hiện chỉ còn `index-CRvYlVlt.js`, md5 5f134995, mtime 13:13:25Z; index.html trỏ đúng bundle này; bundle off của run C (CmzBH1Ly) đã biến mất. Caveat: P1 chưa nộp khi T8 chạy (run B probe MAIN còn chạy 12:49:54Z). Chuỗi 7 → 8 (parent phán): bundle được đo byte-identical với bundle cuối sẽ giao — parent kiểm trên đĩa 14:03Z: dist/ chỉ còn index-CRvYlVlt.js, md5 5f134995, mtime 13:13:25Z; index.html trỏ đúng; bundle off run C (CmzBH1Ly) đã biến mất; P2 xác nhận rebuild 13:13Z md5 5f134995 KHỚP bundle T8 đã đo. Caveat P1 chưa nộp khi T8 chạy (run B probe MAIN còn chạy 12:49:54Z) không đổi verdict — rebuild sau đó byte-identical, khác đợt 257 nơi P1 flip sang bundle KHÁC sau khi T8 chạy. Harness 5/5 PASS trên #224 (lần đầu đầy đủ kể từ trước 257); 86n2 clean 3 → 4; stall 85m4 sạch đợt thứ 4; 84l10-clean 8 → 9. F-251-T8-1 ALL PASS trên #224 (fail-loud 29/29 — số +1 trên #222 đã giải quyết: 29 là ổn định, 30/30 là ngoại lệ môi trường).
(n) **DECODE 101 → 107 (6 F — NHIỀU NHẤT từ trước; 1 F mỗi nhóm có file trong S1, tiền lệ 255).** Cửa thật: S1 [11:46:30Z, 11:49:34Z], G1 [11:49:34Z, 11:49:49Z] 15 s, D1 [11:49:49Z, 12:20:59Z]; KHÔNG có cửa ABORTED (smoke att1 exit=0, driver 5/5 att1 — khác 257). Quét P3 (12:35:18Z, 372.746 file): S1 23 (P3 3 + P1 7, T5 7, T7 3, T01 1, T56 1, P4 1); G1 9 (P3 7 + T5 1 + T4 1, 0 F); D1 17 (P3 15 + T5 2). Prep kiểm độc lập trên đĩa bằng stat -c %W (birth) + mtime, KHỚP P3 từng file: P1 6 birth + 1 mtime-only (wait-decode258b.sh, birth 11:39:36Z, mtime 11:47:39Z); T5 5 birth + 2 mtime-only (b2-analyze .py/.out, birth 11:46:25Z/11:46:27Z, mtime 11:46:35Z/11:46:37Z); T7 1 birth + 2 mtime-only (appendix .py/.txt, birth 11:44:45Z/11:45:51Z, mtime 11:48:09Z/11:48:15Z); T01 1 birth (selfcheck txt 11:47:37Z); T56 1 birth (replay-watch-258.sh 11:47:39Z); P4 1 mtime-only (playfalse258-out.txt, birth 11:46:21Z, mtime 11:46:36Z). Caveat: quét BỎ SÓT dist rebuild 11:47:04Z trong S1 (P1 rebuild lại 12:26–12:30Z làm birth/mtime bị ghi đè trước khi quét 12:35Z chạy) — lần đầu quét DECODE bỏ sót write repo-1 trong cửa do ghi đè mtime; P1 đã có 1 F cho S1 nên số F không đổi; P2 log xác nhận rebuild ~11:47Z sang DADCQ5Ks (md5 6d3aec53).
(o) **W1: 2 cửa, CẢ HAI ĐỀU CÓ SỰ KIỆN — F-258-T4-1 + F-258-T4-2 (cả hai F NHẸ, tiền lệ F-257-T4-2); chuỗi 0-vi-phạm GIỮ 0.** W1-1 [12:25:04Z, ~12:29:38Z] (attempt1 yên #123): P1 rebuild dist (262 file trong repo-1) + P1 run258.sh (mtime) + P2 1 file + T56 1 file (mtime) + T56 3 file (birth, tự xóa) + T9 7 file (mtime) / 5 file (birth) → F-258-T4-1 (W1-1: P1+P2+T56+T9). W1-2 (attempt2): P1 8 file (birth) + P2-postfix 1 file (mtime) + P1 run-B.log (mtime) → F-258-T4-2 (W1-2: P1+P2). Hệ quả: attempt1 đã KHÔNG HỢP LỆ (B2+B5 — không tách được phần đóng góp của W1-1); attempt2 vẫn HỢP LỆ (hệ quả 0). Chuỗi 0-vi-phạm GIỮ 0 (sau 257 chuỗi = 0).
(p) **Đính chính (parent ghi): (1) §14.2-257 (parent) KHÔNG nhắc tới #42 — parent đóng 257 lúc 11:19:02Z trên #223 mới mà không biết #42 đã xảy ra lúc 11:10:19Z (25m32s TRƯỚC khi đợt 258 mở) — ghi vào (b) như đính chính/làm rõ (không phải lỗi). (2) Watcher-257b pid 15967 bị giết do host bị thu hồi ~11:24:39Z (trước END 11:35:51Z ở (q)-257). (3) T10 "13 luồng + closing" là ĐÚNG đợt này (khác 257 — xem (c)). (4) T10 close time 13:36:35Z (agg .done mtime; worker ghi 13:37Z là làm tròn). (5) Worker ghi tracking item goal_f45296f13191 (đợt 257) thành trạng thái "Đợt 258 đóng sổ" — SAI VỊ TRÍ (item 257 phải giữ trạng thái đợt 257; parent khôi phục + tạo item 258 riêng). (6) T9 tra nhầm bảng runtime.events rồi sửa lại (ghi nhận). (7) /tmp wipe lần 4 hay 5 — tranh cãi (T01/T56 nói lần 5 sau #43; P1 nói lần 4 CHƯA XÁC NHẬN; P3 nói không bị wipe — file P3 tạo sau #43, cả hai đều có thể đúng). (8) T9 header "pre-fill stays 39" — sai, 41; T9 trích T4 cũ (33.232 B) và nói sai yên #123 không hợp lệ; T9/T4 trích P3 early-rate "0/16" vs P3 "0/15" (P3 là chuẩn); T9 header time ~13:35Z vs disk mtime 13:18Z. (9) T7 §7 "(m) #223 = 0... T2-258 quyết FINAL" — sai thẩm quyền (T2-258 ghi RAW = 0; T2-259 phán FINAL). (10) T8 gán nhầm n (m) 115/134 cho "T2-258/T7-258" (chỉ T7 ghi 115/134; T2 ghi 115/133). (11) T4 (q) đề xuất "T10-258 = 49, parent-258 = 50" — sai 1 (đúng: 50/51). (12) T5 §5b B2 delta "chrome +7, WebKitWebProces +1" — sai, "chrome +7, ffmpeg +1". (13) T01 có 2 file trong S1 (selfcheck txt 11:47:37Z + .done v1 11:47:40Z tự xóa); quét P3 chỉ thấy 1 (selfcheck txt) vì .done v1 đã xóa trước khi quét 12:35Z chạy — số F T01 vẫn 1, không đổi. (14) Compaction purge vẫn chạy (eid 12887 vẫn mất khỏi muse.db; exec-log co lại — chỉ ảnh hưởng số đếm, không ảnh hưởng witness/gap). (15) T9 marker-watch lệch hàng chục giây so với P3 (P3 là chuẩn). (16) P4 đọc nháp P1 cũ (md5 eb8f9078); P4 ghi "#223 sống 2.150 s" — sai, 1.950 s; P4 §6(4)/T5 §7 "O8 chưa chạy" — CŨ/SAI (T8 chạy O8-258 FULL PASS 12:46–12:49Z). (17) T56/T4 .done trước khi LIMITS xong (mẫu lặp lại); T56/T1 chỉ liệt kê LIMITS trong paths (mẫu đứng); T2 LIMITS viết trước khi biết #43. (18) T7 brief sched CA #90 = 1796727351 — SAI (đúng 1796729751, parent kiểm muse.db). (19) T01 §13: LIMITS bị sửa trong S1 (mtime 11:47:37Z, birth 11:44Z → 0 F theo quy ước birth); .done v1 sinh TRONG S1 → TỰ XÓA, nộp lại sau D1 đóng; marker DECODE xuất hiện GIỮA 2 lần gate-check liên tiếp (khoảng 11:46:14Z → 11:47:40Z) — bài học mới đợt 258.**
(q) **(q) parent-258 = 51 (parent-257 = 49, T10-258 = 50, +1). Đợt 258 là ĐỢT SẠCH #39 (tổng điền sẵn GIỮ 41; §14.2 TRỐNG khi T10 đóng và khi parent đọc — không có kit mạo danh). Bàn giao đợt 259: T2-259 phán (m) #224 FINAL + ENOSPC #223/#224 + Replay #223/#224 (CA #90 parent đã phán KHÔNG TÍNH — KHÔNG phán lại); T5-259 phán Replay #224 FULL + (m) #224 + RAM-min 258 đầy đủ + B2 #68 / live #76; T56-259 tiếp quản watcher-258 pid 24590 (END 14:35:51Z), xác nhận POSTBOOT #224 FINAL + STALE; T01-259 GAP §186 từ §14.2-258 bản parent thật; P1-259 ổn định currentTime-settling/raw-wait rồi chạy lại A/B/C nhiều iteration hơn, đề xuất fix tracked=1 (±1–2 frame, cần lượt riêng) + MAE stab10; P2-259 v1 giữ lại 259 để đối chiếu rồi bỏ (v2 là verdict đứng); T8-259 chạy lại O8 trên bundle cuối frame-2 nếu P1 flip dist sau run C; T9-259 pin #224 + RAM-min 258 đầy đủ + close-258-224 ~14:30Z; T01-259 kiểm btime trong cùng exec với nộp cờ. Nợ đứng: backfill claimed vẫn REVERT; file oversize 6,4 MB chưa quyết số phận; TTS 39 cấm kiểm lại; ci-security.yml vẫn 403 chờ user; OUTAGE scheduler 8.406 s đợt 179 nguyên nhân chưa xác định (host-side); DR vẫn TẮT.**
