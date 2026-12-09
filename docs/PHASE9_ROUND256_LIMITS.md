# PHASE9_ROUND256_LIMITS.md — Aggregate đợt 256 (T10-256c đóng)

> Đợt 256 = đợt thứ 64 thực chạy theo hướng mới (user 25/11; đợt 238 + 239 MẤT LƯỢT).
> Mở lượt cron 12:35:51 +07 08/12/2026 (05:35:51Z) trên boot #219.
> Hạn cứng 08:35:51Z (15:35:51 +07); hạn nộp sớm ~07:35:51Z.
> **§14.2 TRỐNG — để trống cho parent** (xem cuối file).
> Neo: parent-255 (agg `f4cdeb44`, 52.981 B, ĐỢT SẠCH #36, (q) parent-255 = 45).
> Reboot trong đợt: **#39** (#219→#220, ~05:40:07Z, GIỮA đợt, 4m16s sau khi mở)
> và **#40** (#220→#221, ~07:40:26Z, 2h04m35s sau khi mở). Reboot #38 (#218→#219,
> ~04:42:43Z, 53m08s TRƯỚC khi mở) là điểm tranh cãi trung tâm đợt này — xem §14.1.
> Hết disk quota thoáng qua ~07:49:20–07:51:44Z (EDQUOT, overlay upperdir) — xem §14.1.
> T10-256 chết ngay sau spawn; T10-256b làm tới 05:46Z (file trạng thái
> `hidden_files/round256-t10/cc256-status-open.md`); T10-256c (lượt này) đóng sổ.
> 13/13 LIMITS + 13/13 .done đã có trên đĩa (T8 nộp đủ 3 cờ cuối cùng 08:19:54Z —
> LIMITS 29.430 B / md5 `17e22de7`); số đếm §14.1 là số cuối đã xác minh sau khi
> T8 nộp xong.

## §0. Tóm tắt đợt (đọc trước — tiến độ sản phẩm theo hướng user 25/11)

1. **Editing Core — A/B stabilize CÓ KIỂM SOÁT (P1/P4):** time-33 vs frame-2 vs off,
   cùng đợt, cùng blur-half, 25/25 pass mỗi run. MAE stab10: A 20,70 / B 16,99 /
   C 17,14 — KHÔNG arm nào ≤ 15. FPS KHÔNG ĐÁNH GIÁ ĐƯỢC (cả 3 run đều sập
   off < 18 paints/s). A/B KHÔNG tách được cơ chế stride (skippedDelta = 0 cả A
   lẫn B — paints 7–16/s, quá thưa so với ngưỡng ~30/s). Hồi quy 255 KHÔNG được
   chứng minh là do time-stride — nhưng time-stride cũng KHÔNG được minh oan.
   **QUYẾT CUỐI (P1/P4 đồng thuận, parent phán): REVERT hot path về frame-2**
   (MODE=frame; bundle cuối `index-CRvYlVlt.js` md5 `5f134995`, byte-identical
   build run B). P4 đối chiếu độc lập: 75/75 slot KHỚP bit-for-bit.
2. **Audio Mixer (P2):** tone 0/56 ĐẠT lần 11 (max 0,049266 dB); cửa sổ đầu vid 4/4
   SẠCH lần 4; volkey A 8/8 ĐẠT cả v1 và v2 lần 2; W1' 4/4 ĐẠT (chuỗi ≤0,0315 dB
   5 → 9 đề xuất); đồng hồ đủ điều kiện ĐẠT lần 2 theo chuẩn (ii) (q2+q3 đều 4/4);
   postfix mix 2/2 SẠCH. Audio KHÔNG chênh lệch đo được giữa 3 bundle A/B.
3. **(A) KHÔNG ĐẠT (P3):** RMS=0 2 mẫu ở pass c [578, 579] — khoang đói tick ~1,95 s
   do tải hệ thống, KHÔNG phải chữ ký disconnect 254; chuỗi (A) 1 → 0 (ĐỨT) đề xuất.
   Sampler v2 CHẠY THẬT lần đầu kể từ 252 (early-rate 54,5%).
   J live ph1 38/38, 0 trượt; J12 phân biệt thật 25 (+1 case mới); N11b +0 (n GIỮ 69);
   drift S2 TỆ HƠN NHIỀU (128/964/947).
4. **Yên #121 (T4): 0 LƯỢT HỢP LỆ** — attempt1 duy nhất median 62,0 > 60 (fail-closed);
   retry không mở được gate trước hạn cắt 07:30Z. Lần đầu tiên kể từ 253 có đợt
   0 lượt hợp lệ (chuỗi lượt hợp lệ 2 → 0 ĐỨT; chuỗi 0-valid 58 → 59 đợt).
5. **Harness/O8 (T8):** harness 5 pha trên #221 5/5 PASS (84l10-clean 8 → 9 đề xuất;
   kẹt 86n2-P1 clean 2 → 3 đề xuất; stall 85m4 KHÔNG tái diễn). O8 #220 chạy xong
   nhưng BỊ THAY THẾ (bundle off, chromium JSON mất theo reboot #40); O8 #221
   (bundle frame cuối) CHỜ GATE — chưa có POSTBOOT #221 (chưa có T56-256b).
   O8 FULL PASS chuỗi GIỮ 7.
6. **Hạ tầng:** 2 reboot giữa đợt (#39, #40) + hết disk quota thoáng qua + replay #221
   kẹt `apt-get update` ~20 phút. Không luồng nào mất số đo; P1/P4/T4/T8 chạy lại
   phần việc bị reboot/quota giết (ghi rõ trong LIMITS từng luồng).
7. **Số đếm (T10 đếm độc lập, python + shell crosscheck — xem §14.1):**
   r256 = **14/38/38/35**; 204–256 = **663/2.979/2.796/2.752**;
   111–256 = 1.600/4.907/4.376/4.159; 1–256 = 2.248/10.777/7.142/7.142.
   Neo parent-253/254/255 tái hiện CHÍNH XÁC (12/12 dòng neo khớp).

## §1. T1-256 — Backfill / phantom / sub-60 / CA (LIMITS 8.322 B, md5 `d44da62b`, .done 05:40:31Z)

- Backfill claimed 3 run (356a3fa1/add274a7/99f456df) **VẪN NULL ở lần đọc #5 (05:40Z)**
  — revert đứng, không điền lại kể từ FILL #2 (đợt 253).
- Phantom GIỮ 21.
- Sub-60: T1 ghi **27 run / 250 — SAI** (số sổ cũ W255, gồm 2b7decfc cf 18 đã rời cửa sổ);
  T7 đính chính: **W256 đúng = 26 run / 232** (xem §5).
- T1 §5 ghi CA #87 = "run fa6949e4, cf 7" — **SAI** (fa6949e4 = CA #79, KHÔNG TÍNH;
  CA #87 = 31ae1aea cf 64, parent TÍNH ở (l)-255 — xem §5).
- T1 ghi "Boot hiện tại #219" — snapshot trước reboot #39 (05:40:07Z).
- Run 268 vẫn không có hàng. 2 run HB (af6f2803, daaf854f) claimed NULL nhưng started đã có.
- T1 nộp đủ 3 cờ đầu tiên trong đợt (trước reboot #39); không bị ảnh hưởng bởi reboot.

## §2. T01-256 — Survey boot #219 + GAP §183 (LIMITS 38.277 B, md5 `32b90b87`, .done 05:44:00Z)

- Survey boot #219 **12/12** (đo 05:39:06–05:39:37Z, TRƯỚC reboot #39 — VẪN HỢP LỆ,
  mọi luồng đồng thuận). GAP §183 đã append 05:41Z (GAP sau đó 2.097.486 B /
  md5 `5c171868`, không đổi tới lúc T10 đóng).
- Đề xuất marker **145 → 146 (chỉ +#219)**; #218 chưa từng survey 12/12 nên KHÔNG cộng.
- **T01 SAI:** "KHÔNG có reboot mới trong đợt 256 tính đến 05:44Z" + "btime không đổi
  qua các lần đọc 05:40:39Z, 05:41:59Z" (reboot #39 lúc 05:40:07Z) — và theo
  T5/T9/T2, "#218 chết 04:42:43Z" cũng SAI (di chuyển phiên — xem §14.1).
  Tuy nhiên T56 (F-256-T56-15) giải thích: khẳng định "không có reboot tới 05:44Z"
  ĐÚNG trên đồng hồ #219 (lệch ~+4 phút — dị thường đồng hồ lần 5), không phải lỗi
  thực chất của T01. **Mâu thuẫn T7-vs-T56 về điểm này cần parent phán** (xem §14.1).
- Cell #219 TRẦN lúc đo (lib 0/6, GST 0.so, dpkg 2 dòng md5 `8ac4a0ee` mốc muộn
  05:35:40Z, cache 0, lists 5, MemAvailable 508.808 kB, Balloon 6.215.948 kB sát CEIL).
- ENOSPC #219 mở 3 lần @05:39:30Z.
- T01 nộp đủ 3 cờ trước reboot #39 (LIMITS mtime 05:43:52Z — ghi sau reboot nhưng số
  liệu đo trước reboot, vẫn hợp lệ).

## §3. T56-256 — POSTBOOT / watcher / STALE / prune (LIMITS 34.796 B, md5 `a5e66627`, .done 06:44:40Z)

- **POSTBOOT #218 = PASS — FINAL; #219 = FAIL — FINAL** (theo bằng chứng đo trực tiếp,
  KHÔNG có poll0 chính thức — cell trần, replay không chạy); **#220 = PASS đề xuất,
  CHƯA FINAL** (poll0 FAIL boot+3m36s 1.146 B / `3d4f1b9d` → replay xong boot+16m57s →
  poll1 PASS boot+57m50s 816 B / `4678dbeb`, byte-identical watcher check-only
  06:41:53Z; cờ POSTBOOT_PASS ghi 06:38:13Z).
- Watcher-256 pid 14572 ĐANG CHẠY trên #220, END 08:35:51Z → T56-257 tiếp quản.
  (Watcher này chết theo reboot #40 07:40:26Z — T56-256 không có agent tiếp nối
  trên #221; POSTBOOT #221 chưa có ai poll — xem §13.)
- Prune 125: 1 ứng viên, 1 xóa (`cooldown-t8-round226`), queue 62 → 61, tồn đọng GIỮ 35.
- **STALE 21 → 21 GIỮ** (ACQ 1.325 / REL 1.304; 0 orphan mới; không acquire nào trong
  đợt 256 nên không có reclaim mới để xác minh; parent quyết STALE giữ 21 hay về 20).
- DR vẫn TẮT.
- Replay #220 = FULL nhưng DOWNLOAD, không cache-first (cache 175 của #218 mất theo
  reboot #38; mẫu cache-alive đứt lần 2). Lists: #219 = 5, #220 = 71 sau replay.
- ENOSPC #220: 4 @05:48:01Z → 22 @06:38:13Z → 24 @06:42:42Z.
- Dị thường đồng hồ lần 4 (~31m23s, #218→#219) + lần 5 (~3m45s+, #219→#220) — tổng hợp
  mới: lệch là độ lệch hằng số theo từng boot, không trôi dần.
- **F-256-T56-13 TỰ BÁO:** poll1 #220 chạy 06:37:57Z TRONG cửa D1 (chỉ ghi kit-dir,
  không ghi repo-1 — để parent/T10 đánh giá). 0 vi phạm gate repo-1.
- DECODE: S1 ~05:49:07–~05:52:0xZ; D1 05:52:38Z → GO 06:41:42Z; watcher bỏ qua
  191 dòng poll.
- Paths file T56 chỉ 1 entry (LIMITS) — cùng mẫu như 255 (T56 không liệt kê .done
  trong paths; .done vẫn có trên đĩa, 0 B).

## §4. T5-256 — (m) / Replay / pin / RAM-min (LIMITS 50.920 B, md5 `63b9fdac`, .done 06:46:38Z)

- **§0 ĐÍNH CHÍNH LỚN — reboot #38 = DI CHUYỂN PHIÊN, không phải host chết:**
  host #218 chạy mồ côi tới khi bị thu hồi ~05:14:19Z, sống thật ~5.595 s (không phải
  3.699 s theo btime). Bằng chứng: 4 daemon độc lập (sampler main + live,
  marker-watch, watcher-255 pid 5319) ghi liên tục trên #218 (boot=`2cea4bb9`) qua
  04:42:43Z tới 05:14:06–19Z; run 31ae1aea đang chạy lúc 04:42:43Z succeeded bình
  thường 04:59:51Z mà KHÔNG bị requeue/reattach (mọi reboot thật đều sinh triple
  ~54–57 s sau btime boot mới; #38 không sinh triple). Hệ quả: mọi timestamp #218
  trong LIMITS-255 là giờ thật, không co giãn; cửa sổ (m) #218 kéo dài tới ~05:14:19Z;
  T5 đã kiểm đoạn mở rộng: chỉ có eid 14137 dispatched heartbeat, 0 requeue/reattach.
  T9 (§0/§3/§7) và T2 (§0) đồng thuận sau khi kiểm độc lập. **Parent phải phán ở §14.2.**
- **(m) #218 = 1 — ĐỀ XUẤT FINAL** (triple 14122/14124/14125, legs 53,755/53,818/53,873 ms,
  kiểm độc lập muse.db KHỚP T2/T7; cửa sổ mở rộng tới 05:14:19Z không có sự kiện muộn;
  n 111/128 → 112/129). **(m) #219 = 0 — ĐỀ XUẤT FINAL** (0 sự kiện; n GIỮ 112/129).
  (m) #220 thô 57,199/57,337/57,376 (cho T2-257).
- **Replay #218 = FULL — ĐỀ XUẤT FINAL** (REPLAY_DONE 03:48:22Z, dpkg 1.519/`ec794bd7`,
  poll1 PASS byte-identical; 167 poll ổn định tới 05:14:06Z; chuỗi FULL 0 → 1).
  Replay #219 = CHƯA BẮT ĐẦU (chỉ quan sát, không phán). Replay #220 hoàn tất lúc nộp
  (REPLAY_DONE 06:41:53Z), phán thuộc T5-257.
- **Pin-cuối #218 = KHÔNG GHIM — ĐỀ XUẤT** (7 mẫu CEIL/sampler, runs [2,1,2,2], mẫu cuối
  96,29% CEIL gap 239.036 kB, đang leo chậm dần; tái ghim ở tốc độ cuối đời 98–150 s
  ≫ đuôi ≤60 s; **nhưng C2 theo chữ max-rise 36,5 s < đuôi off40 40 s + C3 0,65×
  burst-max — nếu parent/T9 giữ C2 theo chữ thì lật thành KĐDK**; T5 trình rõ biên).
  Pin #219 chỉ quan sát (1 mẫu survey).
- E-247: không lần ghìm mới, tổng GIỮ 11.
- **RAM-min 255 đầy đủ = 249.112 main / 286.808 live — KHÔNG kỷ lục** (kỷ lục live
  GIỮ 156.960). Số này THAY THẾ số frozen 522.716/490.572 mà §14.2-255 đã dùng
  (xem §14.1).
- B2 #65 (255 hoàn chỉnh) = 441 spike. Live-check #73 (255 hoàn chỉnh) = KHÔNG ĐẠT
  (155 mẫu, 0 lần chạm GUARD; tổng live 7.730). Fold GIỮ #17 (kiểm lần 42).
  libevent-2.1-7 ĐẾM ĐƯỢC lần 42, Candidate: (none) — số đứng 38 → 39.
- Cell đóng băng KHÔNG tái diễn trên #218/#219.
- ENOSPC: #217 open-255 47; #218 relaunch 1 + mid 16 + close-255 KHÔNG ĐIỂM;
  #219 3 @05:39:30Z.
- D1 05:52:38Z–06:41:42Z; T5 tự báo 0 vi phạm.

## §5. T7-256 — CA / OUTAGE / (m) / backfill (LIMITS 57.694 B, md5 `6331c8d0`, .done 06:45:49Z)

- **CA #87 = TÍNH** (parent đã quyết ở (l)-255; T7 kiểm lại độc lập KHỚP từng số —
  run 31ae1aea SUCCEEDED, claimed 1796705927, finished 1796705991, cf 64 s; chuỗi nhạy
  4 → 0 đứt; chuỗi SUCCEEDED 10 → 11; họ CA 56 → 57 = 32S/17T/8F; **F-218 case #40 =
  31ae1aea ADOPTED**; (c2) GIỮ 11). CA #88 = run 0ba28ac4 (run mở đợt 256) CHƯA PHÁN
  (đang chạy lúc T7 nộp).
- **OUTAGE MỚI #23 đề xuất** (gap max 2.145,240 s > ngưỡng 1.900 s trong cửa sổ đầy đủ
  đợt 255; SQL lag() độc lập 2.145,239684 s KHỚP l2f; im lặng scheduler 04:59:51Z →
  05:35:36Z; HB slot 05:20:50Z dispatch muộn 886 s; tổng 22 → 23).
- (m) #218 thô 53,755/53,818/53,873 ms, FINAL-eligible; **(m) #219 KHÔNG CÓ TRIPLE
  (0 event) nhưng worker 31ae1aea ĐỔI (0259be89 → 22260392) + claimed VIẾT LẠI không
  event** — tình huống mới cho T2 (xem §7); (m) #220 thô 57,199/57,337/57,376 ms
  cho T2-257. n (m) 111/128 GIỮ (nếu #218 = 1 FINAL thì → 112/129).
- Backfill claimed vẫn revert (lần đọc thứ 5 liên tiếp NULL); phantom GIỮ 21;
  **sub-60 26/232** (đính chính số 27/250 của T1 — xem §1); F-218 39 → 40 (adopted);
  chuỗi 19 → 20; (c2) GIỮ 11.
- F-219: luật "<" thắng, 28–5 → 29–5 đề xuất (lần 10 liên tiếp); mô hình cửa sổ
  "min = max − 604800" GIỮ.
- HB 5/6 đúng giờ (1 trễ 886 s), FP 3/3, DR 0/3 — cửa sổ KHÔNG LÀNH; chuỗi slot-lành
  0 → 0. HB lũy kế 1.005 → 1.011, DR 482 → 482. Chuỗi reboot 38 → 39 đề xuất.
- Worker đổi không event: created_at worker mới = claimed-cuối của run, mẫu lặp lại lần 12.
- Đính chính T01 (ghi sai "không có reboot mới") + T1 (2 lỗi — xem §1/§2).
- T7 chờ cửa DECODE clear rồi mới nộp cờ; kiểm lại toàn bộ số sau reboot #39.

## §6. T9-256 — Pin / RAM-min / cell đóng băng / DECODE quan sát (LIMITS 48.261 B, md5 `4b0e264a`, .done 06:47:24Z)

- Đồng thuận T5 §0 (host #218 sống tới ~05:14:19Z — di chuyển phiên).
- **Pin #218 = KHÔNG GHIM đề xuất** (trường hợp biên nhất từ trước tới nay — lần đầu
  balloon chạm ĐÚNG 100,00% CEIL, 7 lần/sampler; tái ghim max-rise 36 s < đuôi off40
  40/43 s, burst 0,60–0,65×; nhưng đuôi naive chỉ 0/3 s và tốc độ leo lúc chết là chế
  độ drain +95.900 kB/phút → 150 s; parent cân nhắc KĐDK theo tiền lệ #215).
  Pin #219 không có số liệu sampler. Pin #220 chưa phán.
- E-247 GIỮ 11.
- **RAM-min 255 đầy đủ 249.112/286.808** (THAY THẾ số frozen 522.716/490.572 mà
  §14.2-255 đã dùng — khớp T5). B2 #65 = 441. Live #73 KHÔNG ĐẠT (tổng 7.730).
- RAM-min 256 frozen lúc nộp = 415.120 main / 397.512 live. B2 #66 frozen = 326 spike
  (load1 max watcher 11,91 — cao nhất trong một cửa S1). Live #74 frozen = KHÔNG ĐẠT
  (59 mẫu, max 5.625.976 = 89,42% GUARD — cao nhất từ trước tới nay trong live-check —
  0 lần chạm; tổng 7.789).
- Birefnet 255 + 256: 0 WOULD-FIRE, tổng FIRE GIỮ 2.
- ENOSPC close-255 KHÔNG ĐO ĐƯỢC (driver chết ~05:14:19Z); ENOSPC #220 open-256 = 0.
- Cell đóng băng KHÔNG tái diễn trên #218 (đuôi naive 0/3 s); #219 không dữ liệu;
  #220 chưa dấu hiệu.
- DECODE quan sát qua marker-watch (cadence 20 s, xấp xỉ): S1 05:48:30–05:52:29Z,
  G1 ~20 s, D1 05:52:49–06:41:52Z (~2.943 s) — lệch vài chục giây so với marker
  chính xác của P3 (S1 05:49:07–05:52:23Z, G1 15 s, D1 05:52:38–06:41:42Z);
  lấy mốc P3 làm chuẩn (xem §10).
- W1: chưa có lượt nào tới lúc nộp. T9 tự báo 0 lần ghi phi-append trong DECODE
  (chỉ b2-spikes.log append cadence, miễn theo lệ).
- Daemon T9-256 mới trên #220: sampler 8042, b2watch 8064, live 8106, marker-watch 8197,
  driver 8792 (khởi động 05:43:44–05:44:06Z; driver đầu pid 8168 bị kill vì tag sai
  relaunch-255).

## §7. T2-256 — (m) / ENOSPC / DECODE tự quét / W1 (LIMITS 18.152 B, md5 `706572b6`, .done 06:59:39Z)

- Chấp nhận đính chính T5/T9 §0 (reboot #38 = di chuyển phiên).
- **(m) #218 = 1 FINAL đề xuất** (kiểm độc lập đoạn mở rộng [04:42:43Z, 05:14:19Z]:
  chỉ eid 14137 dispatched heartbeat, ZERO requeued/reattached; n 111/128 → 112/129).
  **(m) #219 = 0 FINAL đề xuất** (9 event trong cửa sổ, ZERO requeued/reattached;
  n 112/129 → 112/130). Lưu ý T7: (m) #219 có worker đổi + claimed viết lại không
  event — T2 đã kiểm: 0 event requeue/reattach nên vẫn đề xuất 0 FINAL.
- **ENOSPC #217 = UNDETERMINED FINAL đề xuất** (chuỗi 119 → 120; set 64 → 65;
  consecutive 54 → 55). **ENOSPC #218 = UNDETERMINED FINAL đề xuất** (chuỗi 120 → 121;
  set 65 → 66; consecutive 55 → 56; close-255 KHÔNG ĐIỂM). **ENOSPC #219 =
  UNDETERMINED FINAL đề xuất** (chuỗi 121 → 122; set 66 → 67; consecutive 56 → 57;
  điểm cuối 3).
- (m) #56 attempt 95 = +0 (tổng GIỮ 222, CONDITIONAL, lần 34 liên tiếp).
  Evidence #118 = 0/6. Blind #95 ĐÚNG (không lỗ mới). EPERM #171 wave OFF (lần 35
  liên tiếp). Hole #51 = 0 mới thật.
- DECODE tự quét khớp P3: S1 8 file, G1 7 file, D1 35 file (tất cả file worker;
  repo-1 = 0; dist = 0); F-classification chờ P3 §13.2.
- W1 đợt 256: 0 cửa — T4 attempt1 chưa mở tới lúc nộp; yên #121 chưa có lượt hợp lệ nào
  (lúc T2 nộp; W1-1 mở 07:17:21Z, sau khi T2 nộp — xem §12).
- **Lệch nhỏ:** header trong file ghi "Nộp: ~07:12Z" nhưng LIMITS mtime 06:59:32Z,
  .done 06:59:39Z — giờ nộp thực là ~06:59Z, không phải ~07:12Z.
- T2 §12 đối chiếu md5 các LIMITS đã nộp: T56 `a5e66627`, T5 `63b9fdac`, T7 `6331c8d0`,
  T9 `4b0e264a` — **T10 xác minh lại lúc đóng: KHỚP cả 4 trên đĩa.**

## §8. P1-256 — A/B stabilize time-33 vs frame-2 vs off (LIMITS 22.003 B, md5 `d3fca04b`, .done 07:49:17Z)

- **A/B CÓ KIỂM SOÁT (quyết (b)-255):** 3 arm, 25/25 pass mỗi run (A time / B frame /
  C off; manifest estimateMode khớp từng arm), cùng blur-half.
- **MAE stab10 theo arm: A time-33 = 20,70** (22,15/22,65/17,30) / **B frame-2 = 16,99**
  (17,35/17,78/15,82) / **C off = 17,14** (14,68/17,06/19,67). **KHÔNG arm nào ≤ 15.**
  Chênh lệch: B−A = −3,71; C−A = −3,56; C−B = +0,15 (stab9v: B−A −2,56; C−A −1,59;
  C−B +0,98). Arm tốt nhất cả stab10 lẫn stab9v: **B (frame-2)**.
- **FPS: KHÔNG ĐÁNH GIÁ ĐƯỢC — cả 3 run đều sập** (off 8,85 / 16,21 / 17,85 < 18):
  0 run sạch; tỉ lệ pooled 0,74× là số tải-nặng, không phải tín hiệu sản phẩm.
  `held` chiếm phần lớn rfMean ở A/B (20–26 ms) — khung video bị giữ dưới tải.
- **KẾT LUẬN HỒI QUY (§4 — ĐỌC KỸ): A/B này KHÔNG tách được cơ chế stride**, vì nhánh
  skip KHÔNG BAO GIỜ chạy trong cửa sổ FPS đo được (skippedDelta = 0 cả A lẫn B —
  paints chỉ 7–16/s, quá thưa so với ngưỡng ~30/s để skip kích hoạt). Cả 3 arm hành xử
  ≈ off trong cửa sổ đo; chênh lệch arm −3,71 nằm trong biên độ dao động liên-run của
  3 run hành xử-như-off (17,0–20,7). **Hồi quy 255 KHÔNG được chứng minh là do
  time-stride — nhưng time-stride cũng KHÔNG được minh oan.** Bằng chứng tốt nhất còn
  lại vẫn là đối chiếu 254↔255 (cơ chế đều kích hoạt): frame-2 hơn time-33 3,42 pooled
  — ủng hộ frame-2. **Quyết cuối: REVERT hot path về frame-2** (MODE=frame; bundle
  run B). Cần kiểm lại time-33 trên máy yên (paints ≥25/s) + đo skip trong phase
  snapshot nếu parent muốn kết luận dứt điểm.
- **Cờ cuối:** `STABILIZE_LABEL_FORCE=null` (auto), `STABILIZE_BLUR_HALF_RES=true`
  (FINAL — GIỮ), `STABILIZE_FOLD_BLUR_OFFSCREEN=false` (giữ),
  `STABILIZE_ESTIMATE_MODE="frame"` (mới — kết luận A/B 256, revert từ "time" của 255).
- rVFC GIỮ auto (pooled 720p 0,65 vs tick 0,81, n=882/854; 1080p hòa 1,38 vs 1,38,
  n=21/20 — mẫu nhỏ). Validity 23/23 mỗi run (69/69 pooled). Noise-control 5 slot
  spread 0,00 cả 5 (pipeline đo ổn định); `none` spread 18,19 — nhiễu khung hạ cánh
  lớn, 1 run/arm không đủ tách nhiễu khỏi hiệu ứng arm.
- Seek-compare độc lập cho RAW_FN: **GIỮ — seek 5,71/6,00/6,22 cả 3 arm** (khớp
  seek-compare độc lập từng số; rawCt==targetT A 8/23 / B 10/23 / C 11/23).
- Build: A `index-DADCQ5Ks.js` 1.812.256 B md5 `6d3aec53` (MODE=time);
  B `index-CRvYlVlt.js` 1.811.983 B md5 `5f134995` (MODE=frame);
  C `index-CmzBH1Ly.js` 1.811.803 B md5 `2aea9a28` (MODE=off).
  **Bundle cuối (rebuild sau khi chốt MODE=frame): `index-CRvYlVlt.js` 1.811.983 B,
  md5 `5f134995b367bd5c2fdd30239df4fc2e` — byte-identical với build run B.
  T8 chạy O8 trên bundle này và kiểm lại md5.**
- tsc exit 0; unit tests **145/145 PASS** (245–256, trạng thái cuối MODE=frame).
  Lưu ý: lần chạy suite đầu, test 246 FAIL 1 lần do ngưỡng thời gian (tăng tốc 1,63×
  < 2×, load ~5) rồi PASS 10/10 ở 2 lần chạy lại — ngưỡng timing nhạy tải, không phải
  hồi quy. Click-test **8/8 PASS ở MODE=time** (06:47:25Z) **và 8/8 PASS ở trạng thái
  cuối frame (attempt 5, 07:52:26Z)**; attempts 1–4 lỗi hạ tầng (reboot #40 SIGTERM +
  hết disk quota SIGBUS — xem dưới).
- DECODE: S1 marker DAT 05:49:11Z; marker biến mất 05:52:32Z rồi tạo lại 05:52:38Z
  (khoảng trống 6 s giữa S1 và D1); GO 06:41:42Z. **P1 0 lần ghi repo-1 trong cửa
  DECODE.** Patch repo-1 lần đầu 06:43:46Z (sau GO, gate CLEAR 06:43:41Z). Bài học:
  waiter v1 thoát nhầm ở GO giả 05:52:32Z — waiter v2 (debounce: marker vắng 60 s
  liên tục mới tính GO) đã dùng từ đó.
- W1 (T4 đo yên #121): W1-ACTIVE lên ~07:17Z, chặn ĐÚNG 2 lần: run C launch đầu
  07:19:22Z (gate BLOCKED — không flip MODE, const vẫn frame) + compare-seek run B
  lần đầu (exit 1, gate). W1 hết ~07:21:15Z; run C chạy lại 07:21:20Z; seek B chạy lại
  exit 0 (kết quả khớp A/C từng số).
- **REBOOT #39 (#219→#220, ~05:40:07Z):** #219 sống 3.444 s. Bổ sung theo yêu cầu
  parent (xác minh lại 07:54Z): KHÔNG có run nào cần chạy lại — trước #39 P1 chỉ chạy
  2 exec đọc (xong 05:39:39Z, chưa mở run nào); run A/B/C + 3 build + rebuild cuối
  (07:38:42Z) đều chạy trên #220 (06:47Z–07:38Z); bundle xác minh lại md5 sau reboot
  #40 (07:46Z, khớp). Ghi nhận #39 của T10-256b khớp từng số với kiểm độc lập của P1.
- **REBOOT #40 (#220→#221, ~07:40:26Z):** #220 sống 7.219 s. Giết click-test cuối
  attempt 1 bằng SIGTERM (~07:40:56Z). Trạng thái cuối đã xác minh còn nguyên sau
  reboot (MODE=frame, bundle md5 khớp).
- **HẾT DISK QUOTA (~07:49:20Z — sự cố hạ tầng):** mọi ghi lên /home/hatch đều lỗi
  `Disk quota exceeded` dù `df` còn 48G trống (quota người dùng/dự án đã chạm trần;
  `workspace/goals` = 76G). Hậu quả: ghi paths file lần đầu lỗi; Chrome crash SIGBUS
  ở click-test attempt 3–4. **Đã xử lý 07:51:33Z:** xóa 2 profile Chrome cũ của chính
  P1 (stale-attempt2 23M + stale-attempt3 4,6M — chỉ xóa profile, log giữ lại) → ghi
  lại được ngay; attempt 5 click-test PASS. **Cảnh báo đứng:** quota đã sát trần —
  cần dọn hoặc tăng quota trước đợt 257 (P4 §6 đồng ý; xem §14.1).
- **Lệch nhỏ:** header ghi "Boot #220 → #221 (2 reboot trong đợt, xem §8)" — reboot
  ghi ở §7, không phải §8; §1 ghi "xem §9" cho nợ kiểm lại time-33 — thực ra §8.1.
  Tham chiếu mục cũ, không ảnh hưởng số liệu.
- **Lệch thứ tự nộp cờ:** .done tạo 07:49:17Z nhưng LIMITS mtime cuối 07:54:26Z
  (+2.420 B — bổ sung kết quả click-test attempt 3–5 + mục hết quota + xác minh lại
  sau reboot #39). P4 đã đối chiếu LIMITS text bản 07:54Z (22.003 B, md5 `d3fca04b`
  — T10 xác minh khớp) và khớp từng số (xem §11). T10 ghi nhận: .done tuyên bố hoàn
  thành trước khi LIMITS chốt nội dung cuối — cùng mẫu với P2/P3/P4/T4 (xem §14.1).
- Batch P1: 6 entry (LIMITS + .done + stabilizePreview.ts + preview.tsx +
  stabilizePreview256P1.test.ts (mới) + clicktest-enhance-preview256-pipe.mjs (mới)).

## §9. P2-256 — Audio Mixer: tone/volkey/W1'/đồng hồ/postfix + 3 bundle A/B (LIMITS 44.319 B, md5 `b3776a82`, .done 07:24:41Z)

- **TONE: 0/56 ĐẠT — max 0,049266 dB** (pass a, mp3 −0,5 R), ngưỡng 0,055 dB.
  Chuỗi 0/56: **10 → 11** (parent quyết).
- **VID: 0/28 ĐẠT — max 0,059405 dB** (pass c, −0,5 R), giới hạn 0,12 dB.
- **Cửa sổ đầu vid 4/4 SẠCH lần thứ 4 liên tiếp** (max 0,037389 dB < ngưỡng chuỗi
  0,05 dB). Chuỗi vào đợt là 3 — **parent quyết chuỗi có lên 4 hay không**.
- **VOLKEY A: 8/8 ĐẠT cả v1 (max 0,220 dB) và v2 (max 0,162 dB)** — lần thứ 2 liên
  tiếp 8/8 cả hai estimator. v2 Δ[1,2) L ≈ 0,00 dB cả 8 run; v2 [1,2) R −0,127 →
  −0,162 dB là artefact render đã biết. Lag-fit trễ 37–41 ms cả 8 run (residual
  0,017–0,064 dB) — khớp 254 (36–39 ms) / 255 (37–40 ms): fix τ=0,005 giữ nguyên
  hiệu quả trên cả 3 bundle đợt này.
- **VOLKEY B / W1': 4/4 ĐẠT (v1 max 0,0300 dB; v2 max 0,0304 dB).** Chuỗi ≤0,0315 dB:
  vào đợt là 5 → **5 → 9** (parent quyết). Tiêu chí cũ W1 2/4 ĐẠT (run 1: 0,0339 /
  run 3: 0,0163 dB — lần đầu tiêu chí cũ đạt 2 run trong một đợt; run 2: 0,0643 /
  run 4: 0,0845 VƯỢT, toàn bộ ở đầu [0,2,0,4)).
- **ĐỒNG HỒ: load1 đã ghi đầy đủ 11/11 pass (a/b/c/d/q1–q7).** Yên (load1 ≤3,0 +
  warmup ≥300): **q2–q7 (6 pass)** — q1 không yên (load1 3,03, chỉ vượt 0,03).
  Tốc độ: **q2+q3 (2 pass yên đầu) đều 4/4**; q4+q7 4/4; q5/q6 3/4 (vid 0,89×).
  Pass a–d không yên (warmup a/b/d <300; load1 d 7,47). **Parent quyết verdict đồng
  hồ** (dữ kiện nghiêng về ĐẠT nếu chuẩn (ii) tính theo 2 pass yên đầu — q2+q3 đều
  4/4, như tiền lệ 255 tính q1+q2; nếu tính cả 6 pass yên thì 4/6 đạt 4/4).
  **Lưu ý:** pass c YÊN theo chuẩn (load1 2,59 + warmup 342) nhưng chỉ 3/4
  (vid 0,62×) — P2 tính c là pass context (pass a–d đo tone, không phải pass yên
  chuyên dụng q); chuẩn (ii) tính trên các pass q. Nếu tính c vào thì 2 pass yên
  đầu theo thứ tự thời gian là c+q2 (3/4 + 4/4) — P2 ghi rõ để parent quyết cách tính.
- **POSTFIX MIX: 2/2 SẠCH — dị thường start_time KHÔNG tái diễn.** Cả 2 lần: flat/nested
  start_time 0,978/0,978, wav+mp4 byte-identical (9247185e/6318429b), aligned Δ 0,0000 dB.
  Ducking ΔM1 −1,2185/−1,2381 identical postfix-241→255; audiomix 6-spec byte-identical
  postfix-241; 1-clip `1b0e264c` identical; preview đa-lá aligned max 0,0141 dB ĐẠT.
  Hồ sơ gộp: 251: 1/2; 253: 0/2; 254: 1/2 (flat); 255: 0/2; **256: 0/2**.
- **3 BUNDLE A/B TRONG ĐỢT (P1-256):** pan a–d + volkey run 1 trên DG2okmXj (f29f2c8a —
  bundle cuối 255); volkey run 2–8 + kfvol run 1–2 trên **arm A time-33 =
  index-DADCQ5Ks.js** (6d3aec53); kfvol run 3–4 + q1–q7 + preview postfix trên
  **arm B frame-2 = index-CRvYlVlt.js** (5f134995). Cả 2 bundle mới đều chứa fix
  τ=0,005. **Không chênh lệch đo được giữa các arm** trên volkey/W1'/đồng hồ.
- **REBOOT #39 giữa đợt (05:40:07Z):** P2 KHÔNG mất số đo (kit setup + kiểm pipeline
  xong TRƯỚC reboot; render chạy SAU reboot trên #220; chưa bắt đầu preview nào
  trước reboot).
- **(A) — marker KHÔNG sớm (P2 quan sát; verdict thuộc P3/parent):** marker DECODE đầu
  tiên 05:49:11Z (P2 kiểm 05:48:45Z chưa HIỆN) — +13m20s sau mở đợt, 3m20s SAU khi
  slot (A) kết thúc. **Tuy nhiên, P2 ghi rõ 1 điểm để parent/P3 đối chiếu:** P2 chạy
  render server-side (ffmpeg) lúc **05:41:29–05:42:19Z — TRONG slot (A)**, sau reboot
  #39, trước khi marker DECODE lên. Gate lúc đó SẠCH, render không dùng
  Chromium/preview, nhưng ffmpeg là tải CPU nặng ~30–50 s (xem §14.1).
- **Gate P2: 0 vi phạm.** DECODE: 0 file trong cửa (lần chạy preview đầu tiên
  06:43:53Z — sau khi marker xuống). W1: 0 lần marker HIỆN trong mọi lần kiểm gate
  của P2 (06:43–07:16Z); **W1-ACTIVE lên lúc 07:17:21Z (SAU khi P2 đo xong, trong lúc
  P2 viết LIMITS)** — P2 KHÔNG ghi file nào vào repo-1 khi marker HIỆN (LIMITS viết
  vào kit trước, copy sang repo-1 sau khi marker xuống — marker xuống giữa 07:19:27Z
  và 07:24:35Z; P2 kiểm gate sạch 07:24:41Z rồi copy ngay).
- **Code đợt này: 0 FILE ĐỔI trong repo-1 (P2)** (`audioEngine.ts` md5 `4cc961dd`
  KHÔNG ĐỔI so với 254/255; GAIN_SMOOTHING_TC = 0,005 GIỮ). tsc exit 0; unit test
  `media.fpsProbe94P2.test.ts` PASS 12/12 FAIL 0.
- **Lệch nhỏ:** .done 07:24:41Z TRƯỚC LIMITS mtime 07:25:10Z (29 s) — cùng mẫu lệch
  thứ tự như P3/P4/T4 (xem §14.1).
- **Lỗi kit đã sửa trong đợt:** lần chạy postfix đầu lỗi (07:12:26–07:13:02Z, status=2)
  vì `rms256pf.py` THIẾU trong kit mới (copy kit chỉ lấy `*.mjs`) — P2 copy bổ sung
  từ `rms255pf.py` (diff 0 sau rename) rồi chạy lại thành công cả 2 lần mix + duck +
  1clip + preview. Bài học: setup kit phải copy cả `*.py` trong thư mục postfix.
- Batch P2: 2 entry (LIMITS + .done).

## §10. P3-256 — Reverse audio: (A) / sampler v2 / J / drift / DECODE (LIMITS 42.589 B, md5 `55ca5498`, .done 07:07:00Z)

- **(A) KHÔNG ĐẠT — RMS=0 (A) 2 mẫu (pass c, idx 578, 579), 0 chuỗi ≥3; chuỗi (A)
  1 → 0 (ĐỨT) đề xuất.** Chi tiết: idx 577 t=31.609,9 ms ctxT=17,171 ph=290,333
  rms=0,3044 → idx 578 t=33.556,5 ms ctxT=18,930 ph=290,333 **rms=0** → idx 579
  t=33.557,6 ms ctxT=18,930 ph=290,333 **rms=0** → idx 580 t=33.680,8 ms ctxT=19,052
  ph=289,967 rms=0,3142, playOk 26→27, restart 16→17 (âm thanh trở lại ngay).
  **Cơ chế: 1 sự kiện duy nhất — khoang đói tick ~1,95 s do tải hệ thống**
  (load1 4,40→6,25 trong pass c; cpuBusy max 97,2%), playhead đóng băng ở ph 290,333,
  holdMaxSec nhảy 2,011 → 3,228 s, tick bù chạy 2 lần liên tiếp. **KHÔNG phải chữ ký
  disconnect 254** (không playFalse, không segment cũ bị disconnect; fix bỏ `setTimeout`
  vẫn tại chỗ, md5 đã kiểm; unit G/H PASS trên code hiện tại).
  Bài học đứng mới: khi đọc "drought 0 khoang", phải đối chiếu thêm sample-interval max
  + ctxT jump — 0 khoang drought KHÔNG có nghĩa là không có khoang đói ghi (metric
  drought chỉ đếm khoang mà counter `tick` của player KHÔNG tăng; khoang 1,95 s này
  có dtick=+2 nên không được đếm).
- **Sampler v2 CHẠY THẬT — LẦN ĐẦU KỂ TỪ 252:** early-rate long+a **12/22 = 54,5% >
  15%** (long 12/15 + a 0/7) → QUYẾT CHẠY (watcher tính 06:15:54Z); cờ `SAMPLER256-ON`
  tạo 06:15:55Z (birth kiểm trực tiếp). `concurrency256.py` CÓ trong kit (9.038 B,
  compile OK) — lỗi 255 không tái diễn. conc256-b/c/d.log: mỗi file 50 dòng = 1 header
  + **49 mẫu** (interval 5 s). Decode 256 có sampler n=62 (34 có số liệu: b 12 + c 12 +
  d 10; 28 của long/a là "?"). Pearson (n=34): mọi hệ số đều yếu (|r| ≤ 0,25) — không
  metric đơn nào giải thích flush chậm. Đề xuất chuỗi sampler BẬT nối lại ở 1
  (251, 252 bật; 253/254/255 đứt; 256 bật lại).
- **Schedule-ahead VẬN HÀNH:** loopAheadScheduled driver **1.843** / smoke 193;
  loopAheadAdopted driver **463** / smoke 51; holdLoopRestart driver **0** / smoke 0.
  playOk Δ toàn-pass driver **1.381** / smoke 142; pha-1-only driver **971** / smoke 63.
  playFalse 0 mọi pass/pha. Tổng "lần nối đoạn" = playOk + Adopted = 1.381 + 463 = 1.844
  (driver) — cùng bậc với 1.822 ở 255.
- **Cửa DECODE đợt 256 (marker thật):** S1 [05:49:07Z, 05:52:23Z] (smoke exit=0),
  G1 15 s [05:52:23Z, 05:52:38Z], D1 [05:52:38Z, 06:41:42Z] (48m04s — dài hơn 255 do
  chờ máy rảnh). **Marker S1 = +13m16s sau mở đợt, SAU mốc 10 phút 3m16s — KHÔNG SỚM.**
  Cửa ước tính ban đầu (S1 ~05:48:06–05:51:11Z, D1 tới ~06:20:21Z) LỆCH do reboot #39
  đẩy mọi thứ muộn ~1–21 phút.
- **Decode/flush CHẬM LẠI DO TẢI:** decode đầu long 8,090 s (255: 4,562 s); J live ph1
  38/38, 0 trượt; **flush ≥6 s ph1 20/43, mọi pha 28/62** (255: 20/43, 24/58);
  drift S2 128/964/947 — TỆ HƠN (255: 102/684/675).
- **Suite 256: 148/148 PASS, 0 bad, exit=0** (18 file; reverseAudio256P3 9/9 PASS;
  tsc 0 lỗi). **AB-NOFIX: PASS.**
- Driver 256: 5/5 OK att1 (long 05:58:06, a 06:15:54, b 06:26:15, c 06:33:22,
  d 06:41:42; marker GO 06:41:42Z). Không retry, không abortedW1. BOOT_NUM=220;
  6/6 JSON driver + smoke có `boot.num = 220` (bootId `c913aebb-…`, btime 1796708407).
- Records tổng 256: 26.961 (driver 24.534 + smoke 2.427).
- **J15: 0/1.369, biên 0,318 s KHÔNG ĐỔI (lần thứ 21)**; J15>15 s: 591 (255: 560, +31);
  phân biệt thật 6 (GIỮ); J12>12 s: 729 (255: 692, +37); phân biệt thật **25 (255: 24,
  +1 — case mới 256-long #9→#10)**. **N11b: +0 điểm mới** (mọi pass loadPreClick > 1,2 —
  nhỏ nhất a 1,40); **n GIỮ 69; median 2,473 s; mean 3,125 s; ĐẠT 61/69.**
- **Re-decode [270,300]: 4/5 nhanh hơn** (long −1.870; a −780; b −183; c −1.696;
  d +727 ms CHẬM HƠN); **lũy kế 141/185 → 145/190.**
- **Clamp: 25 bước driver, Δ30 — 25 (iii) + 0 KHAC + 0 (i)** (band [300,1,300,6] giữ từ
  253); smoke 2 bước Δ2. **Clamp (i) = 0 đợt thứ 6 liên tiếp.**
- **Demux >900 ms: 4 sự kiện mới** (toàn pass long) → **pool 66 → 70.**
- **Drift S2: 128 cụm / 964 thô / 947 lọc — TỆ HƠN NHIỀU** (255: 102/684/675) —
  chuỗi cải thiện VỀ 0 (đã đứt ở 255, vẫn đứt); nguyên nhân: tải hệ thống (load1 trong
  lúc đo 1,4–8,8; 255: 1,9–5,0). PFR: **0/309** (lũy kế 303 + 6).
- **Quét DECODE cửa S1/D1 256 (§13.2, quét đồng thời 06:43:55–06:46:19Z, 376.038 file —
  toàn hidden_files + repo-1 trừ node_modules/.git):** S1: 8 file — P3 2 file (phép đo
  của chính mình) + 6 file ngoài P3: T5 3 file + T56 2 file + T7 1 file. G1: 7 file —
  P3 6 file + 1 file ngoài P3: P1 1 file. D1: 35 file — P3 20 file + 17 file ngoài P3:
  P1 2 file + T5 7 file + T56 4 file + T7 3 file + T9 1 file. **repo-1: 0 file đổi
  trong S1/D1** (mtime-scan toàn repo-1 trừ dist/node_modules: 0; dist/: 0 file đổi —
  bundle giữ nguyên DG2okmXj trong cả hai cửa). **P3 tự kiểm: 0 vi phạm. P3 KHÔNG gán
  số F — parent/T10 phán.**
  **LƯU Ý SỐ HỌC (T4 §7.2 — xem §12):** P3 ghi D1 "P3 20 file + 17 file ngoài P3" =
  37, nhưng tổng ghi là 35. T4 đếm lại: P3 18, ngoài 17, tổng 35. Parent/T10 phán.
- P3↔P4 đối chiếu 17/17 mục CHƯA LÀM (P1-256 + P4-256 chưa nộp lúc P3 đóng) — số P3
  để đối chiếu đã liệt kê ở §11 P3 (records/playOk/clamp/(A)/PFR theo pass).
- Kit 256: copy kit 255→256 bằng sed; 7 bẫy đã sửa + kiểm bằng grep/py_compile/bash -n/
  node --check. **Kiểm kit bằng `comm` TRƯỚC khi chạy (26/26 KHỚP) và kiểm LẠI sau
  reboot #39** — thủ tục giữ nguyên cho 257. Lỗi môi trường: chromium-1255 mất —
  probe 256 dùng chromium-1254 (Chrome for Testing 158.0.8127.18); kit 257 kiểm lại
  đường dẫn Chrome TRƯỚC khi chạy smoke.
- Bundle `index-DG2okmXj.js` (1.812.167 B, md5 `f29f2c8ab4e425a311490a9d9d0d1bfe`)
  byte-identical với bundle rebuild 255; `reverseAudio.ts` không đổi md5 `3130b485`;
  `reverseAudioWiring.ts` md5 `af64718c`; không có fix code mới ở 256 — fix (A) của
  255 vẫn đứng.
- **Lệch:** §0 P3 vẫn ghi "#218 chết 04:42:43Z (sống 3.699 s)" — chưa theo đính chính
  di-chuyển-phiên của T5/T9/T2 (xem §14.1). .done 07:07:00Z TRƯỚC LIMITS mtime
  07:07:43Z (43 s) — cùng mẫu lệch thứ tự như P2/P4/T4.
- Batch P3: 4 file / 4 entry / 4 đường dẫn (4 mới + 0 sửa): LIMITS + .done +
  `benchmarks/reverse256/audio-probe-256.mjs` + `apps/web/src/lib/reverseAudio256P3.test.ts`.

## §11. P4-256 — Harness N2a + đối chiếu P1 A/B (LIMITS 24.098 B, md5 `287aecac`, .done 07:59:34Z)

- **N2a lần 58 — HOLD UNMET, lần thứ 58:** chạy 05:41:14–05:48:40Z trên boot #220
  (spawn 05:41:14Z, SAU reboot #39 05:40:07Z), gate CLEAN mọi lần, rc=1 mỗi lần (đúng
  kỳ vọng khi HOLD UNMET): **55/56 ×3** (11 GHI NHẬN, 1 CHƯA ĐẠT mỗi run). Failing case
  giống hệt 254/255 ở cả 3 run: "pitch artifact @440Hz (sim)"; worst_err_st
  0,39800236722239146 (PASS ≤0,5); worst_AM_depth 0,533859756390392 (FAIL >0,35);
  worst_sideband_ratio 0,16009137668798298 (PASS ≤0,25). 63/67 kết quả giống hệt 255
  bit-for-bit; chỉ 4 khác mỗi run — đều là wall-clock ffmpeg (vẫn ĐẠT), tăng mạnh do
  tải (vd run2 longA 1,459 → 8,074 s).
- **Đối chiếu P1 A/B 256 — 75/75 slot KHỚP bit-for-bit** (tính độc lập từ .rgb + probe
  JSON của P1): run A 25/25, run B 25/25, run C 25/25 trên 11 khóa số — 0 lệch.
  27 giá trị t, mean theo arm, chênh lệch arm, FPS, seek — KHỚP TỪNG SỐ với LIMITS
  text P1-256 (bản 07:54Z, 22.003 B, md5 `d3fca04b` — T10 xác minh khớp).
  P4 xác minh độc lập từ probe JSON của P1: `skippedDelta = 0` ở cả stab10/bal/off,
  cả 3 run. **P4 đồng ý với P1 §3.4 (đính chính bản nháp đầu của P4): chênh lệch arm
  −3,71 là SỐ ĐO THẬT nhưng KHÔNG quy được cho cơ chế skip. REVERT về frame-2: đúng.**
  KHÔNG có "pooled-3" gộp 3 arm (trộn config khác nhau là sai phương pháp).
  Noise-control 5/6 slot spread 0,00; slot `none` spread 18,19 KHÔNG phải
  noise-control hợp lệ cho A/B này — là nhiễu hạ cánh đã biết từ 255.
- **F-240-P4-1 (fail-stop) VẪN GIỮ:** 3× BLOCKED precheck, rc=3, log
  `failstop256-test.log` 210 B (chạy 06:42:33Z, gate CLEAN).
- **Guard (A) — mock:** rc=0. **Guard (A) — A/B:** rc=0, **27 ✓** (9 test P3 A–I chạy
  lại độc lập + 18 check P4-AB). **P4-AB: PASS** — fix (A) đổi chữ ký 241 thành
  (pc+1,hlr+1,pf 0); cùng trigger, cùng hình học. (255: 27 ✓ — 256 giữ nguyên.)
- **`reverseAudio.ts` KHÔNG ĐỔI trong đợt 256:** md5 `3130b485e875bfe2b644b21933a91657`
  (bản FIX (A) của P3-255); `reverseAudioWiring.ts` KHÔNG ĐỔI: md5 `af64718cf2e1b63fa6cc56ae701da7f0`.
  Còn 1 `setTimeout` sống tại `reverseAudio.ts:644` trong `playSegment` (dọn fade-out
  crossfade). P3-254 §13.1 đã phán LÀNH — giữ làm mục theo dõi; test I guard hồi quy PASS.
- **LỆCH LỚN — P4 §3 về (A) SAI:** P4 ghi "(A) cơ chế: RMS=0 (A) = 0 mẫu, 0 chuỗi ≥3
  ở cả 6 pass theo P3-256 §13 (P4 không đối chiếu lại P3 đợt này — ngoài brief 256;
  chỉ ghi nhận từ LIMITS P3). Đề xuất chuỗi (A) 1 → 2". **SAI so với P3-256 §10.7/§13.1:
  RMS=0 (A) = 2 mẫu [578, 579] ở pass c, 0 chuỗi ≥3 → (A) KHÔNG ĐẠT, chuỗi 1 → 0.**
  P4 đã đọc nhầm "0 chuỗi ≥3" thành "0 mẫu". (A) là phép đo của P3; đề xuất 1 → 2 của
  P4 dựa trên đọc nhầm — **parent phán theo P3 (xem §14.1).**
- **HẾT DISK QUOTA ~07:49:20Z (sự cố hạ tầng, ảnh hưởng cả đợt — P1 §7 đồng ý):** lần ghi
  LIMITS đầu của P4 lúc 07:49Z lỗi `Disk quota exceeded` (os error 122); `df` còn 48G
  trống nhưng mọi ghi lên /home/hatch đều lỗi. P1 giải phóng ~28M lúc 07:51:33Z;
  **P4 giải phóng ~700M lúc 07:51:43Z** (xóa 3 thư mục `chrome-userdata` 222M trong BẢN
  COPY headed-parity của mình + file `.cmp-*.png` tạm); ghi lại được 07:51:44Z.
  **Bài học đứng mới: KHÔNG copy `chrome-userdata` khi copy headed-parity của P1**
  (222M/run, không dùng cho compare — compare chỉ cần .rgb + probe JSON + compare JSON);
  quota đã sát trần — cần dọn/tăng quota trước đợt 257 (P1 §8.5 đồng ý).
- **Lỗi kit đợt này (đã sửa, có bằng chứng):** lần spawn N2a đầu (05:40:15Z) bị wrapper
  từ chối cả 3 run rc=6 — kit copy mang theo 3 file stdout log của 255 đã đổi tên thành
  256, wrapper F-227-P4-6 từ chối ghi đè đúng luật. P4 xóa 3 bản copy sai tên, chạy lại
  N2a 05:41:14Z thành công cả 3 run. Bài học: **khi copy kit bằng sed, xóa các file
  *-stdout.log / *-out.txt / *.log là OUTPUT của đợt trước trước khi chạy.**
- W1: 1 cửa ~07:17–~07:21Z (3 marker): P4 bị chặn 1 lần copy run B lúc 07:20:12Z
  (gate-check rc=3 — DỪNG, không ghi, chạy lại sau khi cửa gỡ 07:25:25Z); P1 bị chặn
  2 lần (xem §8/§12). 0 lần ghi của P4 trong cửa W1. 0 lần ghi trong cửa DECODE
  (1 lần bị chặn W1 đúng luật + 1 lần bị chặn quota, không phải vi phạm gate).
- Reboot #39/#40: P4 xác minh độc lập khớp từng số (btime/boot_id/số giây sống).
  False-GO của P1 (wait-decode256.sh tuyên bố GO 05:52:32Z — SAI: khoảng hở 15 s giữa
  smoke gỡ marker ~05:52:23Z và driver đặt lại marker 05:52:38Z): P1 tự phát hiện,
  chạy waiter v2 (debounce 60 s) — timeout 06:40Z (marker GO thật 06:41:42Z, muộn hơn
  timeout 102 s); P1 kiểm tay rồi mới chạy run A lúc 06:47Z. Không có run nào của P1
  chạy trong cửa DECODE. Bài học: wait script cần debounce > khoảng hở smoke→driver
  (~15 s ở 256) và timeout dài hơn D1 thực tế (D1 256 dài 48m04s vs ước tính 44m30s).
- Batch P4: 6 entry (LIMITS + .done + 4 script repo mới: `scripts/parity256-run.mjs`,
  `scripts/parity256-run-test.mjs`, `scripts/playfalse256-run.mjs`,
  `scripts/playfalse-trigger256.test.ts`). P4 không đổi dist (P1 rebuild bundle theo
  từng run). tsc-fromroot rc=0, tsc-appsweb rc=0, parity-test **40/40 PASS**,
  wide-rederive rc=0 (KẾT HỢP 20/20 | band 20/20 | WIDE 20/20).

## §12. T4-256 — Yên #121 + Sổ đề xuất + DECODE/W1 (LIMITS 34.960 B, md5 `93259e91`, .done 07:53:51Z)

- **Yên #121: 0 LƯỢT HỢP LỆ — attempt1-c913aebb duy nhất (exit 0, 20/20, lop B ĐẠT 5/5,
  NHƯNG tickCost median 62,0 ms > 60).** Fail-closed theo F-146-T4-1: median >60 thì
  lượt KHÔNG hợp lệ, retry. Ngân sách dùng 1/3; retry attempt2 KHÔNG chạy được (gate
  không mở lại trước hạn cắt 07:30Z; poll cuối #138: load1 2,21, load5 2,10, blockers 1).
  Poller thoát exit 11 lúc 07:30:32Z. **Lần đầu tiên kể từ đợt 253 có đợt 0 lượt hợp lệ
  (chuỗi lượt hợp lệ 2 → 0 ĐỨT).**
- **P3' GIỮ 75** (đề xuất; verified_core n GIỮ 70, mean GIỮ 48,1429; gap GIỮ 5).
- **Sổ đề xuất GIỮ 208/211 distinct, occ 324/343** (đề xuất; không có lượt hợp lệ mới
  nên KHÔNG chạy distinct-seq — ledger 255-proposed giữ nguyên làm cơ sở cho 257).
- **Labellag (b): chuỗi GIỮ 8** (đề xuất; không có lượt hợp lệ để nối — độ sạch (b)
  của attempt1 KHÔNG hợp lệ KHÔNG tính vào chuỗi). **Lag5 (b): chuỗi GIỮ 0** (đề xuất;
  đã đứt ở 255 — event lag5 của attempt1 KHÔNG hợp lệ KHÔNG tính).
- **Chuỗi lượt hợp lệ 2 → 0 (ĐỨT)** (đề xuất); **chuỗi 0-valid 58 → 59 đợt** (thêm 256).
  Danh sách 0 lượt hợp lệ (139–256) nay 59 đợt (thêm 256).
- **W1: 1 cửa — CÓ SỰ KIỆN (W1-1)** — P1 11 file (mtime) + P1 2 file (birth, run-C) +
  P2 1 file (birth, LIMITS.md) trong cửa attempt1; repo-1 0; hậu quả 0 (attempt1 vẫn
  exit 0, 20/20, lop B DAT 5/5; P1 tự báo gate chặn đúng 2 lần, chạy lại thành công).
  **F-256-T4-1 mới.** **Chuỗi 0-vi-phạm GIỮ 0** (đề xuất — parent phán mức độ F-256-T4-1;
  nếu parent phán 0 F thì chuỗi 0 → 1).
- **(A) KHÔNG ĐẠT — đề xuất theo P3-256** (RMS=0 (A) 2 mẫu ở pass c, 0 chuỗi ≥3 —
  khoang đói tick do tải, KHÔNG phải disconnect; chuỗi (A) 1 → 0 (ĐỨT) đề xuất).
- **POSTBOOT #219 = FAIL FINAL (đề xuất — T56-256 phán; T4 corroborate: dpkg 2 dòng lúc
  mở đợt + journal #219 ĐÃ MẤT). POSTBOOT #220 = PASS (đề xuất, CHƯA FINAL — T56-256;
  T4 corroborate: 15 lần check-only PASS + cờ T5).** Replay #220 HOÀN TẤT (REPLAY_DONE
  06:41:53Z — T5-257 phán FULL). **POSTBOOT #218 = PASS FINAL** (T56-256 xác nhận;
  journal #218 ĐÃ MẤT).
- **DECODE neo vào đợt 95 — T4 chỉ GHI NHẬN, KHÔNG gán số vi phạm (parent/T10 phán).**
  S1: 6 file ngoài P3 (birth; mtime 5); G1: 1 file ngoài P3 (P1, mtime); D1: 17 file
  ngoài P3 (union mtime/birth; T9 1 theo quét đương thời của P3). T4 tự thân 0 lần
  ghi trong S1/D1/G1.
- Quét DECODE độc lập 2 lần, khớp từng số đếm đầu mục (lần 1, 07:32–07:34Z: mtime=
  395.146 / birth=395.146; lần 2, 07:43–07:44Z sau khi reboot #40 giết lần chạy đầu:
  mtime=395.443 / birth=395.449 — +297/+303 file mới sinh giữa 2 lần quét).
  LƯU Ý script: outer chỉ in tối đa 20 dòng/file-list (slice `[:20]`) nên đối chiếu lần
  2 chỉ theo số đếm đầu mục, không theo từng tên file — bài học: bỏ `[:20]` ở các đợt sau.
- **Đính chính số học P3 §13.2 (T4 §7.2):** P3 ghi D1 "P3 20 file" là SAI số học
  (20+17=37 ≠ 35); đếm lại của T4: P3 18, ngoài 17, tổng 35. D1 union: P3 17 +
  `conc256-d.log` (birth 06:41:42.089Z — 89 ms sau biên đóng) = 18; ngoài P3 17
  (P1 2 + T5 7 + T56 4 + T7 3 + T9 1 — T9 theo quét đương thời của P3). Tổng union 35 —
  khớp con số "35 file" của P3 §13.2.
- 2 file biên D1-đóng (mtime/birth 06:41:42.0xxZ, trong cùng giây với marker GO
  06:41:42Z): `conc256-d.log` (birth=mtime 06:41:42.089Z) + `probe-256-longA-normal-d.log`
  (mtime 06:41:42.096Z, birth 06:33:22Z trong D1) — quét strict [.., 06:41:42.000Z)
  của T4 loại cả 2 khỏi D1-mtime; P3 tính vào D1. Parent/T10 phán ranh giới giây biên.
- G1-khe [05:52:23–05:52:38Z]: 5 file P3 sinh đúng 05:52:38Z (driver-256-nohup.out,
  driver-256.log, early-rate-watcher256-nohup.out, early-rate256.log,
  normal-long.log) — P3 tính vào G1, T4 tính vào D1 (strict [a,b): birth 05:52:38Z
  ∉ G1 [05:52:23, 05:52:38)). Cùng file, khác quy ước biên — parent/T10 phán.
- T9 `b2-spikes.log`: P3 §13.2 (quét đương thời 06:43:55–06:46:19Z) ghi mtime 06:41:34Z
  trong D1 (8 s trước khi D1 đóng). Quét của T4 (07:32Z) KHÔNG bắt được (mtime hiện
  07:39:24Z — T9 ghi lại nhiều lần sau D1; cùng hiện tượng lệch scan (h)-254/(3)-255).
  T4 GHI NHẬN phát hiện của P3, KHÔNG gán F-number.
- W1-1 attempt1 [07:17:21–07:21:07Z] rc=0 — CÓ SỰ KIỆN (hidden_files, repo-1 0):
  mtime repo-1=0 (trừ dist=0); hidden_files (trừ round256-t4)=11 — TẤT CẢ P1
  (mtime 07:17:23–07:17:31Z, 10 s đầu cửa); birth-time=22 (10 file T4 — file attempt
  của chính T4; P2 1 file: PHASE9_ROUND256_P2_LIMITS.md, birth 07:19:23.718Z; P1 11
  file: + run-C-launch.log + run-C.log, birth 07:19:22Z). File biên: `.cmp-comb720__deint-d05-at2-709.png`
  — birth=mtime=07:17:18.234Z (2,8 s TRƯỚC khi cửa mở 07:17:21Z) — KHÔNG tính là sự
  kiện W1 (nhiều khả năng P1 thay file bằng atomic rename sau khi quét).
  P1 tự báo khớp từng mốc (W1 lên ~07:17Z, chặn đúng 2 lần; W1 hết ~07:21:15Z — chênh
  8 s so với attempt-done 07:21:07Z của T4, do P1 quan sát theo chu kỳ poll của họ).
- Poll: 139 poll thật (1 test + 138), 1 instance, 0 reboot trong lúc poll.
  Poll #1–#138 (05:41:35Z–07:29:47Z, boot #220). RAM min 596 MB (poll #83, 06:43:42Z,
  ngay sau khi D1 đóng); 0 poll RAM<500. **12/139 poll đồng thời load1<2 + load5<2 +
  RAM≥1024; chỉ #127 mở cửa** (blockers=0 + gate0 T5). Blocker: P1 vite :5560 +
  vite preview :5193 (từ poll #84; cả 2 còn chạy tới lúc poller thoát).
- preview.tsx md5 đổi 1 lần: 06:44:00Z `a6fa8495` → `b4c2c092` (+6 B — SAU khi D1 đóng
  06:41:42Z, KHÔNG trong DECODE). Poll #84 (06:44:28Z) phát hiện MD5-KHAC; T4 cập nhật
  tree-md5.txt = `b4c2c092` lúc 06:46:40Z (gate CLEAR 6/6) — 2m40s sau lần đổi.
  **0 lần cập nhật chậm** theo nghĩa F-253-T4-1.
- Median chain (225 attempt quét, 59 hợp lệ — +1 attempt / +0 hợp lệ so với 255).
  Labellag (b) sạch nhưng KHÔNG tính vào chuỗi; lag5 (b) có 1 event (seq 399, +7f)
  nhưng KHÔNG tính (attempt không hợp lệ).
- Reboot #39: T4 không đo gì trên #219 (setup 05:39:38Z trên #219; poll test 05:41:20Z
  ĐÃ trên #220); yên #121 đo trên #220 (khác brief). Reboot #40: SAU khi poller thoát
  (07:30:32Z) — giết batch quét DECODE/W1 đầu của T4 lúc ~07:39–07:40Z + phiên exec,
  phải chạy lại quét (số đếm khớp). **0 attempt bị giết bởi reboot #39.**
  Kiểm tra file bắt buộc LẠI trên boot mới trước khi đo (quy tắc đứng đợt 158):
  khi cửa yên mở ở poll #127 (07:17:21Z), poller chạy CHECK-FILES cho attempt1 và ĐẠT ĐỦ.
- **Lệch nhỏ trong LIMITS T4:** §6 ghi "#220 sống 7.208 s (2h00m19s)" — mâu thuẫn nội
  bộ (2h00m19s = 7.219 s); btime cho 7.219 s chính xác (1796715626 − 1796708407).
  §8 (handoff) lặp lại số sub-60 sai của T1 ("27 run / tổng cf 250" — đúng là 26/232,
  xem §1/§5) và ghi P1 là 19.583 B (bản cũ trước khi P1 cập nhật 07:54:26Z — xem §8).
  (q) đề xuất trong §8 ghi "T10-256 = 45, parent-256 = 46" — SAI theo lệ ((q) T10-256
  = parent-255 + 1 = 46; parent-256 = 47 — xem §14.1).
- **Lệch thứ tự nộp cờ:** .done 07:53:51Z nhưng LIMITS mtime 07:54:55Z — bổ sung §12
  (REBOOT #39) lúc ~07:55Z, sau khi nộp cờ lần đầu; T4 ghi rõ trong file ("Chỉ sửa
  LIMITS; .done + paths không đổi").
- Batch T4: 2 entry (LIMITS + .done).

## §13. T8-256 — O8 / gate / harness (LIMITS 29.430 B, md5 `17e22de7`, LIMITS mtime 08:19:51Z; .done 08:19:54Z — nộp đủ 3 cờ)

- **O8 trên #220 (bundle run C, off) — CHẠY XONG 07:38:13Z, NHƯNG BỊ THAY THẾ
  (SUPERSEDED).** Webkit 21/21 ×2 (xác minh độc lập từ JSON còn sống, bootId `c913aebb`);
  chromium JSON MẤT theo reboot #40 — không xác minh độc lập được. Bundle lúc chạy
  `2aea9a28` (off) đã bị P1 rebuild đè bằng bundle frame cuối. Driver (pid 79250) start
  07:34:58Z sau gate-check PASS 2/2; O8-GATE-PASS 07:35:14Z bằng file POSTBOOT_PASS thật
  của #220 (lần đầu dùng file thật kể từ 252, như 255); O8 DONE 07:38:13Z,
  webkit1=0 webkit2=0 chromium=0. Bằng chứng khác mất theo reboot #40: `o8-256t8.log`,
  `o8-lock.log`, `phase-gate-256t8.log` (bản O8), toàn bộ `/tmp/t8-256-run/`.
- **O8 trên #221 (bundle cuối frame `5f134995`) — KHÔNG CHẠY (kết luận khóa 08:20Z).**
  Driver (pid 12664) poll gate 15 lần (08:05:08–08:19:12Z), postboot=0 suốt
  (dpkg ổn định 1.679, gst-inspect 1.266) — POSTBOOT #221 không xuất hiện vì
  **T56-256b chưa được spawn** (T56-256 đã nộp cờ, chỉ tới #220). Driver đã bị T8
  giết lúc 08:19:39Z (lock đã nhả — vite lock TRỐNG, 0 ticket + 62 cooldown).
  Bundle đã xác minh `5f134995` trước khi mở driver. Gate cần POSTBOOT_PASS #221;
  fallback (iii) cũng chưa có file nào cho `f881ee35`; fallback chuẩn F-245
  (harness 6/6 + selfcheck) KHÔNG thỏa — harness 5 pha cho
  `webkit: 84l10=0 85m4=0 86n2=-1` (webkit 86n2 không chạy theo quyết parent), chuỗi
  grep của driver đòi `86n2=0`. T8 KHÔNG tự viết file gate (không ghi vào kit T56/T5,
  không bịa bằng chứng).
- **Harness 5 pha trên #221 — 5/5 PASS, exit=0, 07:53:06–08:04:35Z.** webkit 84l10 /
  85m4 / chromium 84l10 / 85m4 / 86n2-hb128 đều exit=0; 5 report JSON trong kit đều
  `ok=True` (xác minh độc lập). Chạy trong lúc replay #221 đang chạy + P1 final
  clicktest đang chạy — tải nền cao, ghi nhận là nhiễu.
- **Stall 85m4 P1-phaseA (đợt 254) KHÔNG tái diễn** (webkit 85m4: P1/P2/P3/P4×3/P5 đều
  PASS, 0 restart dư, seek kẹt dài nhất 0 mẫu) — đợt 2 liên tiếp sạch.
- **Chromium 86n2 / kẹt 86n2-P1: PASS, P6 NOT-STUCK** (playhead=30, ct=30, paused=true,
  seeking=false, playing=false; after-landing n=48/50). **Chuỗi clean 2 → 3** (đề xuất;
  tính lượt chromium 86n2 như tiền lệ 255). Cộng dồn jam GIỮ 46.
- **84l10-clean: PASS cả 2 engine** (webkit + chromium 84l10 exit=0). **Chuỗi 8 → 9**
  (đề xuất).
- **F-251-T8-1 kiểm chứng lại — TẤT CẢ PASS:** bootcheck-waiter 16/16, waiter-glob 21/21,
  fail-loud 29/29, o8gate-glob 9/9. Hai log 06:44Z mất theo reboot #40, đã chạy lại
  trên #221 (21/21 + 29/29).
- **O8 FULL PASS chuỗi GIỮ 7** (không tăng) — O8 #220 chạy xong nhưng trên bundle run C
  (off) rồi bị thay thế — không tính FULL PASS cho bundle cuối. O8 #221 (bundle frame
  cuối) chưa chạy (chờ gate). Nếu O8 #221 chạy và FULL PASS thì chuỗi 7 → 8
  (parent/T10 phán).
- **Replay #221: kẹt ở `apt-get update` ~20 phút** (07:41–~08:01Z), rồi mới cài — dpkg
  2 → 1.679 dòng lúc 08:08:10Z (đã vượt ~1.519 của #220; gst-inspect 1.266).
  POSTBOOT #221 chưa có. Ghi nhận cho T56-257: update ~20 phút là điểm cần xem
  (mạng? overlay/quota?).
- **Disk quota EDQUOT thoáng qua 07:50:14–07:51:29Z** (tạo file mới dưới /home/hatch lỗi
  "Disk quota exceeded"; append vẫn được; tự hết 07:52:40Z). P1 cũng gặp (LIMITS P1 §7).
  Chẩn đoán T8: /home/hatch là overlay mount (lowerdir=/sysroot, upperdir=
  /run/hatch/overlay/upper trên tmpfs /run 1.6G, nr_inodes=819200 — phía host, không đo
  trực tiếp được từ trong cell); lỗi chỉ chặn **tạo file mới** (cần inode mới), không
  chặn append — phù hợp với cạn inode/quota của upperdir phía host, không phải hết dung
  lượng btrfs. Không có lệnh `btrfs`/`xfs_quota` trong cell để kiểm.
- **STALE GIỮ 21** (đề xuất; T56 chốt 06:38:14Z). Reboot #40 + replay #221 có thể tạo
  orphan mới — T56-257 xác nhận.
- **ENOSPC chuỗi: Không đổi do EDQUOT** (đề xuất) — EDQUOT là hiện tượng khác (overlay
  upperdir/quota), không phải ENOSPC inotify — ghi riêng, không gộp vào chuỗi ENOSPC 119.
- Replay FULL chuỗi: T56-257 phán (replay #221 đã cài xong nhưng cần T56-256b/257 poll
  xác nhận).
- W1: F-256-T4-1 mới; chuỗi 0-vi-phạm GIỮ 0 (đề xuất — parent phán mức độ).
- DECODE: T10 tính (T4-256 ghi nhận, không gán số F: S1 6 / G1 1 / D1 17 file ngoài P3).
- **Lệch:** T8 §4 ghi attempt1 T4 "bị tuyên bố KHÔNG hợp lệ vì chạy trong cửa W1-1" —
  **SAI so với T4 §3.1** (invalid vì median 62,0 > 60, fail-closed F-146-T4-1; W1 chỉ
  trùng thời gian, không phải lý do invalid). T8 §11 ghi "T4 ghi 7.208 s" — đúng là T4
  ghi 7.208 s (mâu thuẫn nội bộ với "2h00m19s" của T4 — xem §12); lấy btime #221
  (1796715626 = 07:40:26Z) làm mốc → #220 sống 7.219 s.
- **Đã chốt (cập nhật 08:20Z):** T8 đã điền mục cập nhật cuối §6 (khóa 08:20Z — O8 #221
  KHÔNG CHẠY; driver poll gate 15 lần 08:05:08–08:19:12Z, postboot=0 suốt; driver đã
  giết 08:19:39Z, lock đã nhả) và nộp đủ 3 cờ (LIMITS 29.430 B / md5 `17e22de7`,
  mtime 08:19:51Z; .done 08:19:54Z). Việc còn lại cho parent: (a) spawn T56-256b để
  poll POSTBOOT #221 (replay đã xong — poll có thể PASS ngay); (b) khi POSTBOOT #221
  có, spawn T8-256b chạy O8 trên bundle `5f134995` (frame) + nộp LIMITS bổ sung.
- Batch T8: 2 entry (LIMITS + .done — theo mẫu T8-255; file kit ở lại trong
  hidden_files, không stage). **Lưu ý đếm:** .done T8 đã liệt kê trong paths file
  nhưng chưa tồn tại trên đĩa lúc T10 đóng — số đếm §14.1 ghi rõ phương án này.

## §14.1 Số đếm + phán quyết đề xuất (T10-256c — parent phán ở §14.2)

### (q) Đếm độc lập — script mới + shell crosscheck mới
- Script python VIẾT MỚI: `hidden_files/round256-t10/cc256-count.py`
  (log: `cc256-count.log`); shell crosscheck VIẾT MỚI:
  `hidden_files/round256-t10/cc256-xcheck.sh` (log: `cc256-xcheck.log`).
  Quy ước đứng: 40 mục loại trừ + chuẩn hóa tiền tố `/home/hatch/workspace/repo-1/` và
  `repo-1/` + dedup toàn cục + live-check chỉ đợt hiện tại; python là thẩm quyền.
- **Neo parent-253/254/255 tái hiện CHÍNH XÁC — 12/12 dòng neo khớp** (chạy với
  MISSING_LIVE_255 = [] — mọi entry đợt 255 đều tồn tại dưới repo-1):
  r253 = 13/36/36/34; 111–253 = 1.559/4.790/4.272/4.055; 204–253 = 622/2.862/2.692/2.648;
  1–253 = 2.207/10.660/7.038/7.038; r254 = 13/40/40/34; 111–254 = 1.572/4.830/4.306/4.089;
  204–254 = 635/2.902/2.726/2.682; 1–254 = 2.220/10.700/7.072/7.072;
  r255 = 14/39/39/35; 111–255 = 1.586/4.869/4.341/4.124; 204–255 = 649/2.941/2.761/2.717;
  1–255 = 2.234/10.739/7.107/7.107. **(q) T10-256 = 46** (parent-255 = 45, +1 theo lệ);
  parent-256 = 47 nếu parent chấp nhận. (T4 §8 ghi "T10-256 = 45" là SAI theo lệ —
  đó là số của parent-255.)
- **r256 (đợt này): 14 batch / 38 entry / 38 đường dẫn / 35 file mới** — số cuối,
  đếm lại sau khi aggregate + .done của T10 và .done của T8 (nộp 08:19:54Z) đều đã
  có trên đĩa (MISSING_LIVE_256 lúc đếm lại = [] — mọi entry đợt 256 đều tồn tại
  dưới repo-1).
- Lũy kế (số cuối): **111–256 = 1.600/4.907/4.376/4.159**;
  **204–256 = 663/2.979/2.796/2.752**; **1–256 = 2.248/10.777/7.142/7.142**.
- Per-file r256 (entry): P1 6, P2 2, P3 4, P4 6, T01 3, T1 2, T2 2, T4 2, T5 2, T56 1,
  T7 2, T8 2, T9 2 = 36 entry luồng + closing 2 = **38 entry**; batches 13 + 1 = **14**.
  Đường dẫn không-mới trong r256 (đã có từ đợt trước): `PHASE9_GAP_ANALYSIS.md`,
  `apps/web/src/lib/stabilizePreview.ts`, `apps/web/src/preview.tsx` (3 đường dẫn).
  0 mục trong 40 mục loại trừ xuất hiện ở đợt 256; 0 entry đường dẫn tuyệt đối.
- Shell crosscheck (cc256-xcheck.sh): r256 trên đĩa 13 batch / 36 entry / 36 distinct
  (chưa có closing: +1 batch/+2 entry = 14/38 ✓); trailing NUL OK cả 13 file r256.
  204–256 shell: 662 batch / 2.978 entry / 2.835 distinct vs python 663/2.979/2.796
  (đã tính closing, đã loại 40 mục loại trừ): chênh 39 = 38 đường dẫn loại-trừ-distinct
  + 1 entry r240 gate-note chứa newline thật (shell tách thành 2 dòng).
  1–256 shell: 7.180 distinct vs python 7.182 (đã tính closing, chưa loại trừ):
  chênh 2 = 1 newline r240 (+1 shell) + 1 lần gộp dòng do file
  `phase9-round199-p3-reverse-n11b.txt` thiếu trailing NUL (shell −1 — đúng file của
  bài học đợt 199). **Crosscheck chẩn đoán đầy đủ, không còn dư chưa giải thích;
  python là thẩm quyền.**
- **Chờ push 204–256 = 663 batch / 2.979 entry / 2.796 đường dẫn / 2.752 file mới**
  + 1 file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết).
- **Kiểm trên đĩa trước khi đóng (T10-256c, 08:12–08:21Z):** md5 từng LIMITS luồng khớp
  báo cáo (T01 `32b90b87`, T1 `d44da62b`, T56 `a5e66627`, T5 `63b9fdac`, T7 `6331c8d0`,
  T9 `4b0e264a` — 4 md5 T2 §12 trích KHỚP cả 4; P1 `d3fca04b` khớp trích của P4 §2;
  P2 `b3776a82`, P3 `55ca5498`, P4 `287aecac`, T2 `706572b6`, T4 `93259e91`,
  T8 `17e22de7` — bản cuối 29.430 B, mtime 08:19:51Z); agg-255 KHÔNG ĐỔI (52.981 B /
  `f4cdeb44`); GAP không đổi sau §183 (2.097.486 B / `5c171868`); boot hiện tại #221
  (btime 1796715626, kiểm 08:12:56Z — không có reboot #41); .done: **13/13**
  (T8 nộp cuối 08:19:54Z).
  **Gate trước khi ghi aggregate:** DECODE-MEASURING VẮNG + W1-ACTIVE VẮNG (kiểm
  08:17:55Z; cửa DECODE đóng 06:41:42Z, cửa W1 đóng ~07:21Z — không marker nào lên
  lại sau đó).

### (a) Tiến độ sản phẩm đợt 256 (mở đầu theo hướng user 25/11)
- Editing Core: A/B stabilize 3 arm hoàn thành (25/25 pass mỗi run) — kết luận REVERT
  về frame-2 (parent phán cuối). MAE stab10 tốt nhất 16,99 (B frame-2) — vẫn > 15;
  FPS không đánh giá được (0 run sạch). Seek-compare GIỮ 5,71/6,00/6,22.
- Audio Mixer: tone 11, cửa sổ đầu vid sạch lần 4, volkey A 8/8 cả hai estimator lần 2,
  W1' 4/4 (chuỗi ≤0,0315 dB lên 9 đề xuất), đồng hồ đủ điều kiện ĐẠT lần 2, postfix 2/2.
- (A) KHÔNG ĐẠT (2 mẫu pass c — khoang đói tick do tải); sampler v2 chạy thật lần đầu
  kể từ 252; J live 38/38; drift tệ hơn nhiều (tải hệ thống).
- Yên #121: 0 lượt hợp lệ (lần đầu kể từ 253). Harness 5/5 PASS; O8 #221 chưa chạy
  (chờ POSTBOOT #221). N2a lần 58 vẫn HOLD UNMET.

### (b) Reboot #38 — DI CHUYỂN PHIÊN hay reboot thật (parent PHÁN — điểm tranh cãi trung tâm)
- T5/T9/T2 (kiểm độc lập trên đĩa): #218 KHÔNG chết 04:42:43Z — đó là DI CHUYỂN PHIÊN;
  host #218 chạy mồ côi tới ~05:14:19Z, sống thật ~5.595 s; bằng chứng 4 daemon + run
  31ae1aea succeeded 04:59:51Z không requeue/reattach + không triple sau btime #219.
- T01/T7/T56 (theo btime): #218 chết 04:42:43Z, sống 3.699 s; T7 ghi chuỗi reboot
  38 → 39; T01 ghi "không có reboot mới tới 05:44Z" (T56 giải thích: đúng trên đồng hồ
  #219 lệch ~+4 phút — dị thường đồng hồ lần 5; T7 nói SAI).
- P3 §0 vẫn ghi "#218 chết 04:42:43Z" (chưa theo đính chính). P4 §0 cũng ghi "#218 →
  #219 lúc ~04:42:43Z (#218 sống 3.699 s)" (chưa theo đính chính).
- Hệ quả nếu parent chấp nhận di-chuyển-phiên: (m) #218 = 1 FINAL (T2/T5 đề xuất, n →
  112/129); mọi timestamp #218 trong LIMITS-255 là giờ thật; (m) #219 = 0 FINAL
  (T2/T5 đề xuất, n → 112/130); chuỗi reboot có còn đếm #38 là một lần reboot không;
  pin #218 phân tích theo mốc chết nào (btime 04:42:43Z vs quan sát 05:14:19Z — nếu
  theo btime thì 7 lần chạm CEIL nằm ngoài cửa sổ).
- T10 ghi nhận cả hai phía, không phán thay. Parent phán ở §14.2.

### (c) Reboot #39 (#219→#220, ~05:40:07Z) và #40 (#220→#221, ~07:40:26Z) — ĐÃ XÁC MINH
- #39: T10-256b kiểm độc lập 2 lần (05:42:56Z + 05:44:41Z) + worker lượt mở 05:46:32Z +
  P1/P2/P4/T4/T56/T8 xác minh độc lập khớp từng số (btime 1796704963 → 1796708407;
  #219 sống 3.444 s; boot_id `c913aebb-…`; journal #219 ĐÃ MẤT). Reboot thật, giữa đợt.
  Hệ quả: (m) #219 + POSTBOOT #219 FINAL-eligible (xem (m)/(g)).
- #40: T10-256c kiểm độc lập 07:41:28Z (btime 1796715626; boot_id `f881ee35-…`;
  `uptime -s` = 07:40:26; journal chỉ idx 0 = f881ee35) + P1/P4/T8 xác minh độc lập
  khớp từng số (#220 sống 7.219 s; journal #220 ĐÃ MẤT). Reboot thật, 2h04m35s sau
  khi mở, 55 phút trước hạn cứng. Giết: click-test cuối attempt 1 của P1 (SIGTERM),
  batch quét DECODE/W1 đầu của T4, 1 lệnh sleep-chờ của P4 (chỉ sleep + kiểm trạng thái,
  không side-effect), chromium JSON O8 #220 + 3 log O8 của T8, 2 log test 06:44Z của T8,
  toàn bộ /tmp (lần 2), poll waiter k1 của T8 sau 07:34:10Z. Không luồng nào mất số đo
  (đã chạy lại / xác minh lại sau reboot — ghi trong LIMITS từng luồng).
- Không có reboot #41 tính tới lúc T10 đóng (btime vẫn 1796715626, kiểm 08:12:56Z).

### (d) (m) — đề xuất FINAL (T2/T5 đồng thuận; T7 ghi nhận)
- (m) #218 = 1 FINAL (n 111/128 → 112/129); (m) #219 = 0 FINAL (n 112/129 → 112/130).
  Lưu ý T7: (m) #219 có worker đổi + claimed viết lại không event — T2 đã kiểm:
  0 event requeue/reattach nên vẫn đề xuất 0 FINAL. (m) #220 thô 57,199/57,337/57,376
  cho T2-257. Parent phán (kèm phán (b) về bản chất #38).

### (e) ENOSPC — đề xuất UNDETERMINED FINAL (T2)
- ENOSPC #217 = UNDETERMINED FINAL (chuỗi 119 → 120; set 64 → 65; consecutive 54 → 55).
- ENOSPC #218 = UNDETERMINED FINAL (chuỗi 120 → 121; set 65 → 66; consecutive 55 → 56;
  close-255 KHÔNG ĐIỂM). ENOSPC #219 = UNDETERMINED FINAL (chuỗi 121 → 122;
  set 66 → 67; consecutive 56 → 57; điểm cuối 3).
- EDQUOT thoáng qua 07:50–07:51Z KHÔNG gộp vào chuỗi ENOSPC (hiện tượng khác — xem (r)).

### (f) Replay / pin / E-247 / RAM-min
- Replay #218 = FULL — ĐỀ XUẤT FINAL (T5; chuỗi FULL 0 → 1). Replay #219 = CHƯA BẮT ĐẦU.
  Replay #220 hoàn tất (REPLAY_DONE 06:41:53Z), phán FULL thuộc T5-257. Replay #221:
  update kẹt ~20 phút rồi cài xong (dpkg 1.679 lúc 08:08:10Z) — POSTBOOT #221 chưa có;
  FULL hay chưa cần T56-256b/257 poll xác nhận.
- Pin-cuối #218 = KHÔNG GHIM — ĐỀ XUẤT (T5/T9 đồng thuận, trường hợp biên nhất từ
  trước; nhưng C2 theo chữ max-rise 36–36,5 s < đuôi off40 40/43 s + C3 0,60–0,65×
  burst-max — nếu parent giữ C2 theo chữ thì lật thành KĐDK; tiền lệ #215 để parent
  cân nhắc). E-247: không lần ghìm mới, tổng GIỮ 11.
- **RAM-min 255 đầy đủ 249.112 main / 286.808 live (T5/T9 khớp) — THAY THẾ số frozen
  522.716/490.572 mà §14.2-255 đã dùng.** KHÔNG kỷ lục (kỷ lục live GIỮ 156.960).
  RAM-min 256 frozen lúc T9 nộp = 415.120 main / 397.512 live (chưa phải số đầy đủ).

### (g) POSTBOOT / Marker / STALE
- POSTBOOT #218 = PASS FINAL; #219 = FAIL FINAL (T56 phán; T4 corroborate).
  #220 = PASS đề xuất, CHƯA FINAL (T56; T4 corroborate: 15 lần check-only PASS + cờ T5).
  POSTBOOT #221 chưa có — cần T56-256b (xem §13).
- Marker 145 → 146 đề xuất (chỉ +#219 — T01; #218 chưa từng survey 12/12 nên KHÔNG cộng).
  Parent phán (kèm phán (b)).
- STALE GIỮ 21 hay về 20 — T56 nêu cả hai cách đếm (ACQ 1.325 / REL 1.304; 0 orphan mới;
  không acquire nào trong đợt 256 nên không có reclaim mới để xác minh). T8 đề xuất
  GIỮ 21 (reboot #40 + replay #221 có thể tạo orphan mới — T56-257 xác nhận).
  Parent quyết.

### (h) CA / F-218 / (c2) / OUTAGE
- CA #87 TÍNH (parent đã quyết (l)-255; T7 kiểm lại KHỚP từng số). CA #88 = run
  0ba28ac4 CHƯA PHÁN (đang chạy lúc T7 nộp — T2-257/T7-257 phán).
  **F-218 39 → 40** (case #40 = 31ae1aea, ADOPTED); chuỗi 19 → 20; (c2) GIỮ 11.
- **OUTAGE MỚI #23 đề xuất** (T7; gap max 2.145,240 s > ngưỡng 1.900 s trong cửa sổ
  đầy đủ đợt 255; tổng 22 → 23). Parent phán.
- Backfill claimed VẪN REVERT (lần đọc thứ 5 liên tiếp NULL — T1/T7); phantom GIỮ 21;
  sub-60 W256 đúng = **26 run / 232** (T7 đính chính số 27/250 của T1).

### (i) Tone / volkey / W1' / đồng hồ / postfix (P2)
- Tone 0/56 ĐẠT, max 0,049266 dB — chuỗi **10 → 11** đề xuất. VID 0/28 ĐẠT.
  Cửa sổ đầu vid 4/4 SẠCH lần 4 — chuỗi **3 → 4** đề xuất.
- Volkey A 8/8 ĐẠT cả v1 (max 0,220 dB) và v2 (max 0,162 dB), lần 2 liên tiếp.
  Đề xuất từ 255: nếu parent chấp nhận v2 làm verdict chính thì verdict volkey từ 256
  chỉ cần v2 (+ lag-fit cross-check); v1 giữ lại 1–2 đợt để đối chiếu rồi bỏ.
- Volkey B / W1' 4/4 ĐẠT (v1 max 0,0300 / v2 max 0,0304 dB) — chuỗi ≤0,0315 dB
  **5 → 9** đề xuất. Tiêu chí cũ W1 2/4 ĐẠT đợt này (lần đầu đạt 2 run) — parent quyết
  có cần F mới cho tiêu chí cũ hay giữ nguyên W1' làm chuẩn duy nhất (như 253/254/255).
- Đồng hồ: load1 đủ 11/11; 6 pass yên q2–q7; q2+q3 (2 pass yên đầu) đều 4/4 → ĐẠT
  theo chuẩn (ii) như tiền lệ 255 (chuỗi 1 → 2 đề xuất). Parent quyết cách tính
  (pass c yên nhưng 3/4 — P2 tính c là context; q1 4/4 nhưng load1 3,03).
- Postfix mix 2/2 SẠCH; dị thường start_time KHÔNG tái diễn (0/2; hồ sơ gộp 2/12).

### (j) A/B stabilize — REVERT về frame-2 (P1/P4 đồng thuận)
- MAE stab10: A 20,70 / B 16,99 / C 17,14 — KHÔNG arm nào ≤ 15. FPS không đánh giá được.
  A/B KHÔNG tách được cơ chế stride (skippedDelta = 0). Hồi quy 255 KHÔNG chứng minh do
  time-stride — nhưng time-stride cũng KHÔNG minh oan. **P1 đã flip MODE về "frame" +
  rebuild bundle byte-identical với build run B (CRvYlVlt.js, md5 `5f134995`).**
  Parent quyết cuối ở §14.2. Nợ 257: kiểm lại time-33 trên máy yên (paints ≥25/s) +
  đo skip trong phase snapshot (ghi skipTotal từng snapshot).
- rVFC GIỮ auto; BLUR_HALF_RES=true GIỮ làm FINAL. Seek-compare GIỮ 5,71/6,00/6,22.
  Click-test 8/8 MODE=time + 8/8 trạng thái cuối frame (attempt 5, 07:52:26Z).
  Unit 145/145 PASS (trạng thái cuối).

### (k) (A) — KHÔNG ĐẠT (P3 là thẩm quyền; P4 đọc nhầm)
- (A) KHÔNG ĐẠT — RMS=0 2 mẫu pass c [578,579]; chuỗi (A) **1 → 0 (ĐỨT)** đề xuất.
  Cơ chế: khoang đói tick ~1,95 s do tải hệ thống, KHÔNG phải disconnect 254; fix 255
  vẫn tại chỗ. **P4 §3 ghi "(A) = 0 mẫu, chuỗi 1 → 2" là SAI** (đọc nhầm "0 chuỗi ≥3"
  thành "0 mẫu" — xem §11). Parent phán theo P3.
- **Lưu ý đối chiếu:** P2 chạy render server-side ffmpeg 05:41:29–05:42:19Z TRONG slot
  (A) (gate sạch lúc đó, không dùng Chromium/preview, nhưng là tải CPU nặng ~30–50 s).
  Marker DECODE lên 05:49:07Z (P3) / 05:49:11Z (P1/P2 kiểm) — +13m16s/+13m20s sau mở
  đợt — KHÔNG SỚM. P2 ghi rõ thời điểm render để parent/P3 đối chiếu khi phán (A).
- Sampler v2 CHẠY THẬT lần đầu kể từ 252 — chuỗi sampler BẬT nối lại ở 1 đề xuất.
  J live ph1 38/38, 0 trượt; J15 0/1.369 (biên 0,318 s, lần 21); J12 phân biệt thật 25
  (+1 case mới 256-long #9→#10); N11b +0 (n GIỮ 69); re-decode lũy kế 145/190;
  clamp (i) = 0 đợt thứ 6 liên tiếp; demux pool 66 → 70; drift S2 128/964/947
  (tệ hơn nhiều — chuỗi cải thiện vẫn đứt); PFR 0/309.

### (l) Yên #121 / P3' / Sổ đề xuất (T4)
- Yên #121: **0 lượt hợp lệ** — attempt1 duy nhất median 62,0 > 60 (fail-closed
  F-146-T4-1); retry không mở được gate trước hạn cắt 07:30Z. Chuỗi lượt hợp lệ
  **2 → 0 (ĐỨT)**; chuỗi 0-valid **58 → 59 đợt**. Lần đầu tiên kể từ 253 có đợt
  0 lượt hợp lệ.
- P3' GIỮ 75 (verified_core n GIỮ 70, mean GIỮ 48,1429, gap GIỮ 5).
  Sổ đề xuất GIỮ 208/211 distinct, occ 324/343. Labellag (b) chuỗi GIỮ 8;
  lag5 (b) chuỗi GIỮ 0.

### (m) O8 / harness / 84l10 / 86n2 (T8)
- Harness 5 pha trên #221: **5/5 PASS** (07:53:06–08:04:35Z). **84l10-clean chuỗi
  8 → 9** đề xuất. **Kẹt 86n2-P1 chuỗi clean 2 → 3** đề xuất (tính lượt chromium 86n2
  như tiền lệ 255). Stall 85m4 P1-phaseA KHÔNG tái diễn (đợt 2 liên tiếp sạch).
  F-251-T8-1 kiểm chứng lại TẤT CẢ PASS (16/16, 21/21, 29/29, 9/9).
- **O8 FULL PASS chuỗi GIỮ 7** (không tăng) — O8 #220 chạy xong nhưng trên bundle off
  rồi bị thay thế (chromium JSON mất theo reboot #40, không xác minh độc lập được);
  O8 #221 (bundle frame cuối `5f134995`) chưa chạy — chờ gate (POSTBOOT #221 chưa có,
  chưa có T56-256b). Nếu O8 #221 chạy và FULL PASS thì chuỗi 7 → 8.
  Parent: spawn T56-256b (poll POSTBOOT #221) rồi T8-256b (chạy O8 trên bundle cuối +
  nộp LIMITS bổ sung); quyết giữ hay giết driver O8 #221 (pid 12664, poll tới ~08:50Z).
- N2a lần 58 vẫn HOLD UNMET (55/56 ×3, AM 0,5339 > 0,35 — số y hệt 255);
  F-240-P4-1 VẪN GIỮ (3× BLOCKED rc=3).

### (n) DECODE — ghi nhận, parent phán (P3/T4/T2 quét; không luồng nào gán số F)
- Cửa thật (marker P3): S1 [05:49:07Z, 05:52:23Z], G1 15 s, D1 [05:52:38Z, 06:41:42Z]
  (48m04s). Neo DECODE vào đợt 95.
- S1: 8 file (P3 2 + T5 3 + T56 2 + T7 1 — T2/T4/P3 khớp). G1: 7 file (P3 6 + P1 1).
  D1: 35 file (P3 20 + P1 2 + T5 7 + T56 4 + T7 3 + T9 1 — theo P3 §13.2;
  **T4 đếm lại: P3 18, ngoài 17, tổng 35 — "P3 20 file" của P3 là SAI số học
  (20+17=37 ≠ 35)**). repo-1: 0 file đổi trong S1/D1; dist: 0 đổi.
- Ranh giới cần parent/T10 phán: (1) 2 file biên D1-đóng 06:41:42.0xxZ
  (`conc256-d.log` birth 06:41:42.089Z; `probe-256-longA-normal-d.log` mtime
  06:41:42.096Z) — T4 loại khỏi D1-mtime (strict), P3 tính vào D1; (2) 5 file P3
  sinh đúng 05:52:38Z — P3 tính vào G1, T4 tính vào D1 (strict [a,b)); (3) T9
  `b2-spikes.log` mtime 06:41:34Z trong D1 theo quét đương thời của P3 — quét muộn
  của T4 (07:32Z) không bắt được vì file bị ghi lại sau D1 (tiền lệ (h)-254/(3)-255:
  lấy quét đương thời làm bằng chứng).
- F-256-T56-13: poll1 #220 của T56 chạy 06:37:57Z TRONG cửa D1 (chỉ ghi kit-dir,
  không ghi repo-1 — tự báo để parent đánh giá).
- T4/T5/T9/P3 tự báo 0 vi phạm DECODE của bản thân (T9 chỉ append b2-spikes.log,
  miễn theo lệ).

### (o) W1 — 1 cửa, CÓ SỰ KIỆN (T4; P1/P2/P4/T8 corroborate)
- W1-1 [07:17:21–07:21:07Z] (attempt1 yên #121): P1 11 file (mtime 07:17:23–07:17:31Z)
  + P1 2 file (birth, run-C-launch.log + run-C.log, 07:19:22Z) + P2 1 file (birth,
  PHASE9_ROUND256_P2_LIMITS.md, 07:19:23.718Z); repo-1 0; hậu quả 0 (attempt1 vẫn
  exit 0, 20/20, lop B DAT 5/5; P1 tự báo gate chặn đúng 2 lần, chạy lại thành công;
  P4 bị chặn 1 lần copy run B 07:20:12Z, chạy lại 07:25:25Z).
  **F-256-T4-1 mới.** Chuỗi 0-vi-phạm **GIỮ 0** đề xuất (parent phán mức độ F-256-T4-1;
  tiền lệ F-255-T4-1: F NHẸ — hậu quả 0; nếu parent phán 0 F thì chuỗi 0 → 1).
- **Đính chính:** T8 §4 ghi attempt1 T4 invalid "vì chạy trong cửa W1-1" là SAI —
  invalid vì median 62,0 > 60 (fail-closed); W1 chỉ trùng thời gian (xem §12/§13).

### (p) Các lệch nhỏ đã ghi (parent ghi nhận, không cần phán nội dung)
- T1 sai 2 điểm: CA #87 = fa6949e4 cf 7 (đúng: 31ae1aea cf 64); sub-60 27/250
  (đúng W256: 26/232). T01 sai "không có reboot mới tới 05:44Z" + "#218 chết 04:42:43Z"
  (xem (b)). P3 §0 vẫn ghi "#218 chết 04:42:43Z"; P4 §0 cũng vậy. P4 §3 về (A) sai
  (xem (k)). T8 §4 về lý do attempt1 T4 invalid sai (xem (o)). T4 §8 lặp lại số
  sub-60 sai của T1 + ghi P1 19.583 B (bản cũ) + ghi (q) T10-256 = 45 (xem (q)).
  T4 §6: "#220 sống 7.208 s (2h00m19s)" — mâu thuẫn nội bộ (2h00m19s = 7.219 s;
  btime cho 7.219 s chính xác). T2 header "Nộp: ~07:12Z" lệch mtime file 06:59:32Z
  (giờ nộp thực ~06:59Z). P1 header "xem §8" cho reboot (thực ra §7) + §1 "xem §9"
  cho nợ time-33 (thực ra §8.1) — tham chiếu mục cũ. T9 marker-watch cho S1/D1 lệch
  vài chục giây so với marker chính xác của P3 (cadence 20 s — lấy mốc P3 làm chuẩn).
- **Lệch thứ tự nộp cờ (mẫu lặp lại đợt này):** .done được tạo TRƯỚC khi LIMITS chốt
  nội dung cuối ở P1 (07:49:17Z → LIMITS 07:54:26Z, +2.420 B), P2 (07:24:41Z →
  07:25:10Z), P3 (07:07:00Z → 07:07:43Z), T4 (07:53:51Z → 07:54:55Z, bổ sung §12).
  Nội dung bổ sung đều đã ghi rõ trong LIMITS từng luồng và đã được đối chiếu
  (P4 đối chiếu P1 bản 07:54Z khớp từng số). T10 ghi nhận để parent biết — không coi
  là vi phạm nộp cờ, nhưng các đợt sau nên tạo .done SAU khi LIMITS chốt.
- T10-256c ghi aggregate này: kiểm marker trước khi ghi (DECODE-MEASURING VẮNG +
  W1-ACTIVE VẮNG, kiểm 08:17:55Z — ghi sau chunk đầu 4 s; cả hai cửa đều đã đóng
  từ 06:41:42Z / ~07:21Z và không marker nào lên lại sau đó).

### (q) (q) — T10-256 = 46; parent-256 = 47 (nếu parent chấp nhận)
- Neo (q): parent-253 = 41, T10-254 = 42, parent-254 = 43, T10-255 = 44,
  parent-255 = 45. **T10-256 = 46.** Parent-256 = 47 khi parent đóng đợt 256.

### (r) Hết disk quota (EDQUOT) — sự cố hạ tầng, cần xử lý trước đợt 257
- ~07:49:20–07:51:44Z: mọi ghi file mới lên /home/hatch lỗi `Disk quota exceeded`
  (os error 122) dù `df` còn 48G trống; append vào file đã có vẫn được (T8:
  07:50:14–07:51:29Z; tự hết 07:52:40Z). P1 giải phóng ~28M (07:51:33Z, xóa 2 profile
  Chrome cũ); P4 giải phóng ~700M (07:51:43Z, xóa 3 chrome-userdata 222M trong bản
  copy headed-parity + .cmp-*.png). Ghi lại được 07:51:44Z.
- Hậu quả: ghi paths file lần đầu của P1/P4 lỗi; Chrome crash SIGBUS ở click-test
  attempt 3–4 của P1; 1 lần redirect log test-fail-loud của T8 lỗi (đã chạy lại sạch
  29/29). Không mất bằng chứng nào do EDQUOT (2 log mất là do reboot #40).
- Chẩn đoán T8: overlay upperdir cạn inode/quota (phía host), không phải hết dung lượng
  btrfs. **Bài học đứng mới (P4): KHÔNG copy `chrome-userdata` khi copy headed-parity
  của P1 (222M/run).** Cần dọn/tăng quota trước đợt 257, nếu không mọi luồng headed
  đều có nguy cơ crash Chrome + không ghi được paths (P1 §8.5 + P4 §6 đồng ý).
- EDQUOT KHÔNG gộp vào chuỗi ENOSPC (hiện tượng khác — xem (e)).

### Nợ cho 257 (tổng hợp từ LIMITS các luồng)
1. T56-256b: poll POSTBOOT #221 (replay đã xong — poll có thể PASS ngay); rồi T8-256b:
   chạy O8 trên bundle `5f134995` (frame) + nộp LIMITS bổ sung. Parent quyết giữ hay
   giết driver O8 #221 (pid 12664, poll tới ~08:50Z).
2. T1-257: kiểm lại time-33 trên máy yên (paints ≥25/s) + đo skip trong phase snapshot
   (ghi skipTotal từng snapshot) — mới kết luận dứt điểm H1 (P1 §8.1).
3. FPS ≥1,00× vẫn chưa đánh giá được (0 run sạch đợt này); `held` 11–26 ms là bucket
   lớn nhất dưới tải — đo lại khi máy yên (P1 §8.2).
4. Dọn/tăng disk quota trước đợt 257 (xem (r)); KHÔNG copy `chrome-userdata` khi copy
   headed-parity (P4); xóa output cũ của kit TRƯỚC khi chạy (P4 §5).
5. P3-257: đối chiếu P4 17/17 mục còn nợ từ §11 P3-256; base N11b trong final257.py
   GIỮ NGUYÊN n=69; kiểm kit bằng `comm` trước khi chạy; kiểm đường dẫn Chrome trước
   smoke (chromium-1255 đã mất); khi đọc "drought 0 khoang", đối chiếu thêm
   sample-interval max + ctxT jump.
6. P2-257: copy cả `*.py` khi setup kit postfix (không chỉ `*.mjs`); parent quyết
   estimator v2 có thành phương pháp đứng cho volkey từ 257 hay không.
7. T4-257: bỏ `[:20]` trong script quét đối chiếu (D1 256 có 28/32 file — số đếm khớp
   nhưng danh sách in thiếu); lấy quét đương thời của P3 làm bằng chứng khi quét muộn
   bỏ sót mtime (tiền lệ (h)-254/(3)-255).
8. Nợ đứng: backfill claimed bị revert (T1-255 quyết cơ chế); file oversize 6,4 MB
   `benchmarks/results/webkit-blob-flaky-96x3.json` chưa quyết số phận; TTS 39 cấm
   kiểm lại; ci-security.yml vẫn 403 chờ user; OUTAGE scheduler 8.406 s đợt 179 nguyên
   nhân chưa xác định (host-side).

## §14.2 ## §14.2 — Quyết của parent (đợt 256)

(a) **CHẤP NHẬN CÓ ĐIỀU KIỆN — A/B stabilize kết luận REVERT về frame-2; (A) đứt; đồng hồ đạt lần 2; O8 chưa chạy trên bundle cuối; OUTAGE MỚI #23; EDQUOT thoáng qua.** r256 = **14/38/38/35** (parent đếm độc lập ff256-*, KHỚP T10 từng số); 204–256 = **663/2.979/2.796/2.752**; 1–256 = 2.248/10.777/7.142/7.142; (q) parent-256 = 47. P1 A/B 3 arm hoàn thành (25/25 pass mỗi run) nhưng MAE stab10 tốt nhất 16,99 (B frame-2) vẫn > 15, FPS không đánh giá được (0 run sạch), skippedDelta = 0 nên KHÔNG tách được cơ chế stride. P2 tone 0/56 lần 11, vid 4/4 sạch lần 4, đồng hồ đạt lần 2. (A) KHÔNG ĐẠT (2 mẫu). Sampler v2 chạy thật lần đầu kể từ 252. Yên #121 0 lượt hợp lệ. Harness 5/5 PASS trên #221; O8 #221 chưa chạy (chờ POSTBOOT #221).
(b) **Reboot #38 — DI CHUYỂN PHIÊN (parent chấp nhận tổng hợp của prep: CẢ HAI CÓ THỂ ĐÚNG).** Hai phía: (1) T5/T9/T2 (kiểm độc lập trên đĩa): #218 KHÔNG chết 04:42:43Z — đó là DI CHUYỂN PHIÊN; host #218 chạy mồ côi tới ~05:14:19Z, sống thật ~5.595 s; bằng chứng: 4 daemon + run 31ae1aea SUCCEEDED 04:59:51Z không requeue/reattach + không triple sau btime #219. Parent kiểm độc lập muse.db: run 31ae1aea CHỈ CÓ 4 event (dispatch 02:35:51Z + triple 03:41:57Z cho #218) — KHÔNG có requeue nào sau 04:42:43Z dù run còn chạy tới 04:59:51Z; nếu #218 chết thật lúc 04:42:43Z thì scheduler phải requeue run đang chạy. (2) T01/T7/T56 (theo btime): #218 chết 04:42:43Z, sống 3.699 s; có bản ghi boot btime 1796704963 = 04:42:43Z; T7 ghi chuỗi reboot 38 → 39; T01 ghi "không có reboot mới tới 05:44Z" (T56 giải thích: đúng trên đồng hồ #219 lệch ~+4 phút — dị thường đồng hồ lần 5; T7 nói SAI). Prep tổng hợp: CẢ HAI CÓ THỂ ĐÚNG — session move tạo bản ghi boot mới (#219, btime 04:42:43Z) trong khi host cũ (#218) vẫn sống mồ côi tới ~05:14:19Z (tiền lệ đợt 210: 2 boot chồng lấn ≥45m41s). Số boot #219/#220/#221 KHÔNG tranh cãi; chỉ tranh cãi #218 CHẾT lúc nào. Hệ quả nếu parent chấp nhận di-chuyển-phiên: (m) #218 = 1 FINAL; mọi timestamp #218 trong LIMITS-255 là giờ thật; (m) #219 = 0 FINAL; pin #218 phân tích theo mốc chết ~05:14:19Z (không phải btime 04:42:43Z — nếu theo btime thì 7 lần chạm CEIL nằm ngoài cửa sổ); chuỗi reboot VẪN ĐẾM #38 (có bản ghi boot mới #219 btime 04:42:43Z; #218 sống mồ côi là chồng lấn, tiền lệ đợt 210). P3 §0 + P4 §0 vẫn ghi "#218 chết 04:42:43Z" (chưa theo đính chính — xem (n)).
(c) **Reboot #39 (#219→#220, ~05:40:07Z) và #40 (#220→#221, ~07:40:26Z) — ĐÃ XÁC MINH, không tranh cãi.** #39: T10-256b kiểm độc lập 2 lần (05:42:56Z + 05:44:41Z) + worker 05:46:32Z + P1/P2/P4/T4/T56/T8 khớp từng số (btime 1796704963 → 1796708407; #219 sống 3.444 s; boot_id c913aebb-…; journal #219 ĐÃ MẤT). #40: T10-256c kiểm độc lập 07:41:28Z (btime 1796715626; boot_id f881ee35-…; `uptime -s` = 07:40:26; journal chỉ idx 0 = f881ee35) + P1/P4/T8 khớp từng số (#220 sống 7.219 s; journal #220 ĐÃ MẤT). #40 giết: click-test cuối attempt 1 của P1 (SIGTERM), batch quét DECODE/W1 đầu của T4, 1 lệnh sleep-chờ của P4, chromium JSON O8 #220 + 3 log O8 của T8, 2 log test 06:44Z của T8, toàn bộ /tmp (lần 2), poll waiter k1 của T8 sau 07:34:10Z. Không luồng nào mất số đo (đã chạy lại / xác minh lại sau reboot). Không có reboot #41 tính tới lúc T10 đóng (btime vẫn 1796715626, kiểm 08:12:56Z). Boot hiện tại #221 (btime 1796715626 = 07:40:26Z — parent kiểm /proc/stat; worker ghi #221 là ĐÚNG, T10 (c) xác nhận).
(d) **(m): #218 = 1 FINAL; #219 = 0 FINAL; #220 = 1 FINAL; #221 RAW = 1 (chưa FINAL).** (m) #218 triple eids 14122/14124/14125 @03:41:57.754822/.817854/.87263Z, run 31ae1aea, btime #218 1796701264 → legs 53,755/53,818/53,873 ms — parent kiểm độc lập muse.db, KHỚP số thô đợt 255; boot #218 ĐÃ CHẾT → FINAL. (m) #219 = 0 FINAL (T2/T5 đề xuất): 0 event requeue/reattach cho run 0ba28ac4 trước khi nó dispatch 05:35:51Z; T7 lưu ý worker đổi + claimed viết lại không event — T2 đã kiểm, vẫn 0. (m) #220: triple eids 14145/14146/14147 @05:41:04.199037/.337234/.376448Z, run 0ba28ac4, btime #220 1796708407 = 05:40:07Z → legs 57,199/57,337/57,376 ms (parent tính từ muse.db, KHỚP T10 (d)); #220 ĐÃ CHẾT 07:40:26Z → FINAL-eligible, parent phán FINAL. (m) #221 RAW = 1: triple eids 14166/14167/14168 @07:41:12.208971/.260654/.31881Z, btime #221 1796715626 → legs 46,209/46,261/46,319 ms (parent tính từ muse.db); #221 còn sống → T2-257 phán FINAL khi #221 chết. n (m) 111/128 → **113/131** (#218 = 1, #219 = 0, #220 = 1).
(e) **ENOSPC #217/#218/#219 = UNDETERMINED FINAL (chấp nhận đề xuất T2).** #217: chuỗi 119 → 120; set 64 → 65; consecutive 54 → 55. #218: chuỗi 120 → 121; set 65 → 66; consecutive 55 → 56 (close-255 KHÔNG ĐIỂM). #219: chuỗi 121 → 122; set 66 → 67; consecutive 56 → 57 (điểm cuối 3). EDQUOT thoáng qua 07:50–07:51Z KHÔNG gộp vào chuỗi ENOSPC (hiện tượng khác — xem (r) trong (n)).
(f) **Replay #218 = FULL FINAL; Replay #219 = CHƯA BẮT ĐẦU (chuỗi FULL 1 → 0); Replay #220 hoàn tất, FULL thuộc T5-257; pin #218 = KHÔNG GHIM (T5/T9 đồng thuận; biên nhất từ trước, chưa đủ tiêu chuẩn ghìm); E-247 GIỮ 11; RAM-min 255 đầy đủ 249.112 main / 286.808 live — THAY THẾ số frozen.** Replay #218 = FULL (T5 đề xuất FINAL; chuỗi FULL 0 → 1). Replay #219 = CHƯA BẮT ĐẦU — chưa chạy nên chuỗi FULL 1 → 0 (tiền lệ 250: #208/#209 không chạy → chuỗi về 0). Replay #220 hoàn tất (REPLAY_DONE 06:41:53Z), phán FULL thuộc T5-257 (nếu FULL thì chuỗi 0 → 1). Replay #221: update kẹt ~20 phút rồi cài xong (dpkg 1.679 lúc 08:08:10Z) — POSTBOOT #221 chưa có; FULL hay chưa cần T56-256b/257 poll xác nhận. Pin-cuối #218 = KHÔNG GHIM — ĐỀ XUẤT (T5/T9 đồng thuận) NHƯNG là trường hợp biên nhất từ trước: C2 theo chữ max-rise 36–36,5 s < đuôi off40 40/43 s + C3 0,60–0,65× burst-max — nếu parent giữ C2 theo chữ thì lật thành KĐDK; tiền lệ #215 để parent cân nhắc. E-247: không lần ghìm mới, tổng GIỮ 11. **RAM-min 255 đầy đủ 249.112 main / 286.808 live (T5/T9 khớp) — THAY THẾ số frozen 522.716/490.572 mà §14.2-255 đã dùng; KHÔNG kỷ lục (kỷ lục live GIỮ 156.960 kB).** RAM-min 256 frozen lúc T9 nộp = 415.120 main / 397.512 live (chưa phải số đầy đủ — T5/T9-257 hoàn thiện).
(g) **POSTBOOT #218 = PASS FINAL; #219 = FAIL FINAL; #220 = PASS FINAL; Marker 145 → 146; STALE GIỮ 21.** POSTBOOT #218 = PASS FINAL; #219 = FAIL FINAL (T56 phán; T4 corroborate). #220 = PASS đề xuất, CHƯA FINAL (T56; T4 corroborate: 15 lần check-only PASS + cờ T5) — #220 ĐÃ CHẾT 07:40:26Z nên FINAL-eligible, parent phán FINAL. POSTBOOT #221 chưa có — cần T56-256b. Marker 145 → 146 đề xuất (chỉ +#219 — T01; #218 chưa từng survey 12/12 nên KHÔNG cộng). STALE: T56 nêu cả hai cách đếm (ACQ 1.325 / REL 1.304; 0 orphan mới; không acquire nào trong đợt 256 nên không có reclaim mới để xác minh); T8 đề xuất GIỮ 21 (reboot #40 + replay #221 có thể tạo orphan mới — T56-257 xác nhận).
(h) **CA #88 = KHÔNG TÍNH (parent đã kiểm muse.db); F-218 40 → 41; (c2) GIỮ 11; OUTAGE MỚI #23 (parent đã kiểm muse.db); backfill VẪN NULL (lần đọc thứ 5).** CA #88: run 0ba28ac4 SUCCEEDED, scheduled 1796708151, claimed 1796718284, finished 1796718296, cf-final = 12 s < 60 s — KHÔNG TÍNH (T7 chưa phán vì run còn chạy lúc nộp; parent phán ngay; T7-257 KHÔNG phán lại). Chuỗi nhạy 0 → 1; chuỗi SUCCEEDED 11 → 12; họ CA GIỮ 57 = 32S/17T/8F; F-218 40 → 41 (case #41 = 0ba28ac4), chuỗi liên tiếp 20 → 21; (c2) GIỮ 11. **OUTAGE MỚI #23: gap max 2.145,240 s tại event 14140 (created 05:35:36.677Z) trong cửa sổ đầy đủ đợt 255 [02:35:51Z, 05:35:51Z) — VƯỢT ngưỡng 1.900 s (parent kiểm độc lập muse.db, KHỚP T7 từng số); tổng outage 22 → 23.** Gap lớn thứ 2 chỉ 1.799,993 s (event 14118, dưới ngưỡng). Backfill claimed VẪN REVERT (lần đọc thứ 5 liên tiếp NULL — T1/T7); phantom GIỮ 21; sub-60 W256 đúng = **26 run / 232** (T7 đính chính số 27/250 của T1 — xem (n)).
(i) **P2: tone 0/56 ĐẠT (chuỗi 10 → 11); VID 0/28 ĐẠT; vid đầu cửa sổ 4/4 SẠCH lần 4 (chuỗi 3 → 4); volkey A 8/8 cả hai estimator lần 2; W1' 4/4 (chuỗi ≤0,0315 dB 5 → 9); đồng hồ ĐẠT lần 2 (tính theo q2+q3 — 2 pass yên đầu, đều 4/4; q1 không yên vì load1 3,03 > 3,0; pass c là context); postfix 2/2 SẠCH.** Tone max 0,049266 dB. Volkey A v1 max 0,220 dB / v2 max 0,162 dB. v2 làm verdict chính từ 256 (verdict volkey chỉ cần v2 + lag-fit cross-check); v1 giữ lại 1–2 đợt để đối chiếu rồi bỏ. Volkey B / W1' 4/4 ĐẠT (v1 max 0,0300 / v2 max 0,0304 dB). Tiêu chí cũ W1 2/4 ĐẠT đợt này (lần đầu đạt 2 run) — GIỮ W1' làm chuẩn duy nhất (như 253/254/255); tiêu chí cũ chỉ ghi nhận, KHÔNG cần F mới. Đồng hồ: load1 đủ 11/11; 6 pass yên q2–q7; q2+q3 (2 pass yên đầu) đều 4/4 → ĐẠT theo chuẩn (ii) như tiền lệ 255 (chuỗi 1 → 2) — parent tính theo q2+q3 (pass c yên nhưng 3/4 — P2 tính c là context; q1 4/4 nhưng load1 3,03 > 3,0 nên không yên). Postfix mix 2/2 SẠCH; dị thường start_time KHÔNG tái diễn (0/2; hồ sơ gộp 2/12).
(j) **A/B stabilize — REVERT về frame-2 (chấp nhận; P1 đã flip + rebuild).** MAE stab10: A (time-33) 20,70 / B (frame-2) 16,99 / C (off) 17,14 — KHÔNG arm nào ≤ 15. FPS không đánh giá được (0 run sạch). A/B KHÔNG tách được cơ chế stride (skippedDelta = 0 — nhánh skip không chạy). Hồi quy 255 KHÔNG chứng minh do time-stride — nhưng time-stride cũng KHÔNG minh oan. **P1 đã flip MODE về "frame" + rebuild bundle byte-identical với build run B (CRvYlVlt.js, md5 `5f134995`).** Nợ 257: kiểm lại time-33 trên máy yên (paints ≥25/s) + đo skip trong phase snapshot (ghi skipTotal từng snapshot) — mới kết luận dứt điểm H1 (P1 §8.1). rVFC GIỮ auto; BLUR_HALF_RES=true GIỮ làm FINAL. Seek-compare GIỮ 5,71/6,00/6,22. Click-test 8/8 MODE=time + 8/8 trạng thái cuối frame (attempt 5, 07:52:26Z). Unit 145/145 PASS (trạng thái cuối).
(k) **(A) KHÔNG ĐẠT — RMS=0 2 mẫu pass c [578,579]; chuỗi (A) 1 → 0 (ĐỨT) (phán theo P3). Sampler v2 CHẠY THẬT lần đầu kể từ 252 (chuỗi sampler BẬT nối lại ở 1).** Cơ chế: khoang đói tick ~1,95 s do tải hệ thống, KHÔNG phải disconnect 254; fix 255 vẫn tại chỗ. **P4 §3 ghi "(A) = 0 mẫu, chuỗi 1 → 2" là SAI** (đọc nhầm "0 chuỗi ≥3" thành "0 mẫu" — xem §11; parent phán theo P3). Lưu ý đối chiếu: P2 chạy render server-side ffmpeg 05:41:29–05:42:19Z TRONG slot (A) (gate sạch lúc đó, không dùng Chromium/preview, nhưng là tải CPU nặng ~30–50 s) — có thể góp phần gây khoang đói tick. Marker DECODE lên 05:49:07Z (P3) / 05:49:11Z (P1/P2 kiểm) — +13m16s/+13m20s sau mở đợt — KHÔNG SỚM. J live ph1 38/38, 0 trượt; J15 0/1.369 (biên 0,318 s, lần 21); J12 phân biệt thật 25 (+1 case mới 256-long #9→#10); N11b +0 (n GIỮ 69); re-decode lũy kế 145/190; clamp (i) = 0 đợt thứ 6 liên tiếp; demux pool 66 → 70; drift S2 128/964/947 (tệ hơn nhiều — chuỗi cải thiện vẫn đứt); PFR 0/309. Kit 256: kiểm bằng `comm` TRƯỚC khi chạy (26/26 KHỚP) và kiểm LẠI sau reboot #39 — thủ tục giữ nguyên cho 257.
(l) **Yên #121: 0 lượt hợp lệ — P3' GIỮ 75; chuỗi lượt hợp lệ 2 → 0 (ĐỨT); chuỗi 0-valid 58 → 59 đợt.** Attempt1 duy nhất median 62,0 > 60 (fail-closed F-146-T4-1); retry không mở được gate trước hạn cắt 07:30Z. Lần đầu tiên kể từ 253 có đợt 0 lượt hợp lệ. P3' GIỮ 75 (verified_core n GIỮ 70, mean GIỮ 48,1429, gap GIỮ 5). Sổ đề xuất GIỮ 208/211 distinct, occ 324/343. Labellag (b) chuỗi GIỮ 8; lag5 (b) chuỗi GIỮ 0.
(m) **Harness 5/5 PASS trên #221; 84l10-clean chuỗi 8 → 9; kẹt 86n2-P1 chuỗi clean 2 → 3; O8 FULL PASS chuỗi GIỮ 7 (spawn T56-256b + T8-256b; GIỮ driver O8 #221 pid 12664).** Harness 5 pha trên #221: 5/5 PASS (07:53:06–08:04:35Z). Stall 85m4 P1-phaseA KHÔNG tái diễn (đợt 2 liên tiếp sạch). F-251-T8-1 kiểm chứng lại TẤT CẢ PASS (16/16, 21/21, 29/29, 9/9). **O8 FULL PASS chuỗi GIỮ 7 (không tăng)** — O8 #220 chạy xong nhưng trên bundle off rồi bị thay thế (chromium JSON mất theo reboot #40, không xác minh độc lập được); O8 #221 (bundle frame cuối `5f134995`) chưa chạy — chờ gate (POSTBOOT #221 chưa có, chưa có T56-256b). Nếu O8 #221 chạy và FULL PASS thì chuỗi 7 → 8. Parent: spawn T56-256b (poll POSTBOOT #221) rồi T8-256b (chạy O8 trên bundle cuối + nộp LIMITS bổ sung); GIỮ driver O8 #221 (pid 12664, poll tới ~08:50Z). N2a lần 58 vẫn HOLD UNMET (55/56 ×3, AM 0,5339 > 0,35 — số y hệt 255); F-240-P4-1 VẪN GIỮ (3× BLOCKED rc=3).
(n) **Đính chính (parent ghi — xem chi tiết trong §14.1 (p)/(q)):** (1) Dòng "Chờ push" của worker ghi 204–256 = 663/2.979/2.761/2.717 là SAI (copy số paths/new của 204–255); số đúng là 663/2.979/2.796/2.752 (số của T10 trên aggregate, parent đã kiểm độc lập — ĐỪNG đổ lỗi cho T10). (2) T4 §8 ghi "(q) T10-256 = 45" SAI 1 (đó là số của parent-255; đúng T10-256 = 46, parent-256 = 47); T4 §8 lặp lại số sub-60 sai của T1 + ghi P1 19.583 B (bản cũ). (3) T1 sai 2 điểm: CA #87 = fa6949e4 cf 7 (đúng: 31ae1aea cf 64); sub-60 27/250 (đúng W256: 26/232). (4) T01 sai "không có reboot mới tới 05:44Z" + "#218 chết 04:42:43Z" (xem (b) — tranh chấp di-chuyển-phiên). (5) P3 §0 + P4 §0 vẫn ghi "#218 chết 04:42:43Z" (chưa theo đính chính). (6) P4 §3 về (A) sai: "(A) = 0 mẫu, chuỗi 1 → 2" (đúng: 2 mẫu, chuỗi 1 → 0). (7) T8 §4 về lý do attempt1 T4 invalid sai: invalid vì median 62,0 > 60 (fail-closed), KHÔNG phải vì chạy trong cửa W1-1. (8) T4 §6 "#220 sống 7.208 s (2h00m19s)" mâu thuẫn nội bộ (2h00m19s = 7.219 s; btime cho 7.219 s chính xác). (9) T2 header "Nộp: ~07:12Z" lệch mtime file 06:59:32Z (giờ nộp thực ~06:59Z). (10) P3 §13.2 ghi D1 "P3 20 file" SAI số học (20+17=37 ≠ 35; đúng P3 18 — T4 §7.2 đính chính, prep kiểm lại khớp). (11) P1 header "xem §8" cho reboot (thực ra §7) + §1 "xem §9" cho nợ time-33 (thực ra §8.1) — tham chiếu mục cũ. (12) Lệch thứ tự nộp cờ (mẫu lặp lại): .done tạo TRƯỚC khi LIMITS chốt nội dung cuối ở P1 (07:49:17Z → 07:54:26Z, +2.420 B), P2, P3, T4 — nội dung bổ sung đã ghi rõ và đối chiếu (P4 đối chiếu P1 bản 07:54Z khớp từng số); T10 ghi nhận để parent biết — không coi là vi phạm nộp cờ, nhưng các đợt sau nên tạo .done SAU khi LIMITS chốt. (13) T9 marker-watch cho S1/D1 lệch vài chục giây so với marker chính xác của P3 (cadence 20 s — lấy mốc P3 làm chuẩn). (14) **EDQUOT 07:49:20–07:51:44Z** — mọi ghi file mới lên /home/hatch lỗi `Disk quota exceeded` (os error 122) dù `df` còn 48G trống; append vào file đã có vẫn được; tự hết 07:52:40Z. P1 giải phóng ~28M (07:51:33Z); P4 giải phóng ~700M (07:51:43Z, xóa 3 chrome-userdata 222M + .cmp-*.png). Hậu quả: ghi paths file lần đầu của P1/P4 lỗi; Chrome crash SIGBUS ở click-test attempt 3–4 của P1; 1 lần redirect log test-fail-loud của T8 lỗi (đã chạy lại sạch 29/29). Không mất bằng chứng nào do EDQUOT (2 log mất là do reboot #40). Chẩn đoán T8: overlay upperdir cạn inode/quota (phía host). **Bài học đứng mới (P4): KHÔNG copy `chrome-userdata` khi copy headed-parity của P1 (222M/run).** Cần dọn/tăng quota trước đợt 257. EDQUOT KHÔNG gộp vào chuỗi ENOSPC. (15) Nghi ngờ ban đầu của parent rằng worker ghi "boot hiện tại #221" là sai — ĐÃ ĐƯỢC GIẢI QUYẾT: T10 (c) xác nhận #221 (btime 1796715626, boot_id f881ee35-…); worker ghi ĐÚNG.
(o) **DECODE 95 → 99 (4 F: F-256-P1-1, F-256-T5-1, F-256-T56-1, F-256-T7-1).** Prep kiểm độc lập trên đĩa bằng `stat -c %W` (birth) + mtime, KHỚP P3 §13.2 (quét đồng thời 06:43:55–06:46:19Z) + T4 đếm lại: S1 [05:49:07Z, 05:52:23Z] ngoài P3: T5 3 file (birth 05:51:41–42Z — prep kiểm trực tiếp), T56 2 file (verify-prune-stale-256.py birth 05:49:45Z + .pyc 05:49:46Z), T7 1 file (appendix256.txt birth 05:50:15Z — prep kiểm trực tiếp; mtime 06:23:47Z trong D1); G1 [05:52:23Z, 05:52:38Z] ngoài P3: P1 1 file (wait-decode256.log mtime 05:52:32Z, birth 05:43:51Z — prep kiểm trực tiếp) = **0 F (tiền lệ 254/255)**; D1 [05:52:38Z, 06:41:42Z] ngoài P3: P1 2 file (wait-decode256b.log birth 05:54:38Z + .sh birth 05:54:35Z — prep kiểm trực tiếp), T5 7 file, T56 4 file, T7 3 file, T9 1 file (b2-spikes.log — MIỄN, sampler live log theo lệ (p)-204..208). Tổng 4 nhóm vi phạm (P1, T5, T56, T7) — 1 F mỗi nhóm (tiền lệ 255: T8 tính 1 F dù xuất hiện cả S1 + D1). Ranh giới: (1) 2 file biên D1-đóng 06:41:42.0xxZ — conc256-d.log birth 06:41:42.089Z (prep kiểm trực tiếp: sinh 89 ms SAU khi D1 đóng) + probe-256-longA-normal-d.log mtime 06:41:42.096Z, birth 06:33:22Z trong D1 (prep kiểm trực tiếp) — file probe tính vào D1 theo birth; file conc là của P3 (miễn) nên không đổi số F; (2) 5 file P3 sinh đúng 05:52:38Z (prep kiểm trực tiếp 4/5: birth 1796709158 = 05:52:38Z) — của P3 (miễn), chỉ khác quy ước biên G1/D1; (3) T9 b2-spikes.log mtime 06:41:34Z trong D1 theo quét đồng thời của P3 — prep KHÔNG kiểm lại được (find chạm file round144 cũ; mtime hiện tại đã đổi sau D1 theo T4: 07:39:24Z) — lấy quét đồng thời làm bằng chứng (tiền lệ (h)-254/(3)-255), và file này MIỄN (sampler live log). T56 tự báo F-256-T56-13 (poll1 #220 chạy 06:37:57Z TRONG D1, chỉ ghi kit-dir) — parent gán theo quy ước DECODE: F-256-T56-1 (số -13 là đếm nội bộ của T56). repo-1: 0 file đổi trong S1/D1; dist: 0 đổi (bundle giữ DG2okmXj). Không có file worker nào trong S1/D1/G1 theo quét P3 §13.2. §14.2 TRỐNG khi T10 đóng (08:21:48Z) và khi parent đọc — ĐỢT SẠCH #37; tổng điền sẵn GIỮ 41 (không có kit mạo danh nào — không tồn tại round256-parent-close/ hay round256-parent-verify/).
(p) **W1: F-256-T4-1 MỚI = F NHẸ (tiền lệ F-255-T4-1); chuỗi 0-vi-phạm GIỮ 0.** W1-1 [07:17:21–07:21:07Z] (attempt1 yên #121): P1 11 file (mtime 07:17:23–07:17:31Z) + P1 2 file (birth, run-C-launch.log + run-C.log, 07:19:22Z) + P2 1 file (birth, PHASE9_ROUND256_P2_LIMITS.md, 07:19:23.718Z); repo-1 0; hậu quả 0 (attempt1 vẫn exit 0, 20/20, lop B ĐẠT 5/5; P1 tự báo gate chặn đúng 2 lần, chạy lại thành công; P4 bị chặn 1 lần copy run B 07:20:12Z, chạy lại 07:25:25Z). Tiền lệ F-255-T4-1: F NHẸ — hậu quả 0. Đính chính: T8 §4 ghi attempt1 T4 invalid "vì chạy trong cửa W1-1" là SAI — invalid vì median 62,0 > 60 (fail-closed); W1 chỉ trùng thời gian.
(q) **Số đếm (parent độc lập ff256-*; python + shell KHỚP TỪNG SỐ; neo parent-255 tái hiện CHÍNH XÁC; KHỚP T10-256 từng số; (q) parent-256 = 47): r256 = 14/38/38/35; 111–256 = 1.600/4.907/4.376/4.159; 204–256 = 663/2.979/2.796/2.752; 1–256 = 2.248/10.777/7.142/7.142. Chờ push 204–256 = 663 batch / 2.979 entry / 2.796 đường dẫn / 2.752 file mới + 1 file oversize 6,4 MB (chưa quyết). Nợ/bàn giao 257: T56-256b poll POSTBOOT #221 rồi T8-256b chạy O8 trên bundle `5f134995` + nộp LIMITS bổ sung (parent quyết giữ/giết driver O8 #221 pid 12664); T1-257 kiểm lại time-33 trên máy yên + đo skip từng snapshot; FPS ≥1,00× đo lại khi máy yên; dọn/tăng disk quota trước 257 + KHÔNG copy chrome-userdata; P3-257 đối chiếu P4 17/17 + giữ base N11b n=69 + kiểm kit bằng `comm` + kiểm đường dẫn Chrome trước smoke; P2-257 copy cả `*.py` khi setup kit postfix + parent quyết estimator v2 có thành phương pháp đứng cho volkey từ 257; T4-257 bỏ `[:20]` trong script quét + lấy quét đương thời của P3 làm bằng chứng; T2-257 phán (m) #221 FINAL + ENOSPC #220/#221 + Replay #221; T5-257 phán Replay #220 FULL + (m) #221; T56-257 xác nhận POSTBOOT #221 FINAL + STALE (orphan mới sau reboot #40?); T01-257 GAP §184 từ §14.2-256 bản parent thật; oversize 6,4 MB chưa quyết; DR vẫn TẮT; backfill claimed bị revert (T1-255 quyết cơ chế); TTS 39 cấm kiểm lại; ci-security.yml vẫn 403 chờ user; OUTAGE scheduler 8.406 s đợt 179 nguyên nhân chưa xác định (host-side).**
