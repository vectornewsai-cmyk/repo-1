# PHASE9_ROUND223_T2_LIMITS.md — T2 đợt 223 ((m) FINAL #164/#165/#166 + (m) #56 attempt 65 + blind #66 + EPERM #142 + drift/phi #167 + ENOSPC FINAL #165/#166)

**Đợt 223** (mở lượt cron 03:35:51 +07 01/12/2026 = 20:35:51Z 30/11/2026, run 236; hạn cờ ~23:00Z, hạn cứng 23:35:51Z). Đợt thứ 33 theo hướng mới, chủ đề Editing Core — Audio Mixer (tiếp). **Boot hiện tại #167** (dfdcee41, btime 1796073466 = 21:17:46Z) — #166 chết ~21:17:46Z (sống 7.345 s) giữa lượt mở; mọi luồng spawn sau reboot (21:22:09Z). **KHÔNG CÓ T4 đợt này** (11 luồng spawn, không có T4 — T8-223 §1b xác nhận): không đo yên #91, không có cửa W1 nào.

**Nguồn quyết** (kiểm md5 tươi lúc đóng 22:11Z — KHỚP cả bốn):
- aggregate-222 BẢN PARENT `docs/PHASE9_ROUND222_LIMITS.md` **47.705 B / md5 `1f78e6ba`** (§14.2 parent viết trực tiếp 21:17:32Z).
- aggregate-221 **49.381 B / `4e2d74e6`**; aggregate-220 **40.370 B / `82e10b4b`**.
- GAP `PHASE9_GAP_ANALYSIS.md` **1.509.298 B / `fd26d473`** (§150, T01-223 viết 21:28:51Z — HỢP LỆ).
- TUYỆT ĐỐI KHÔNG dùng `hidden_files/round222-parent-verify/` (thư mục giả của tiến trình lạ). Tranh chấp tác giả CHƯA NGÃ NGŨ (§14.2-222 (r)) — T2 không khẳng định một narrative nào trong LIMITS; làm theo quyết vận hành ở §14.2-222.
- T2 đóng lúc ~22:25Z, TRONG hạn cờ ~23:00Z và hạn cứng 23:35:51Z.

## §0. KẾT LUẬN LỚN NHẤT

- **(m) FINAL #164 = 0, #165 = 1, #166 = 1 — cả ba robust STRONG** (kiểm lại tươi bằng truy vấn muse.db `scheduler.events` trong lượt này, khớp từng số — xem §1). n đề xuất **79/92 → 81/95** (CONDITIONAL — chờ T10-223/parent).
- **ENOSPC FINAL: #165 = UNDETERMINED, #166 = UNDETERMINED** (fail-closed — quyết chính thức đợt này, GAP §150 giao T2-223); #164 UNDETERMINED xác nhận lại. Tổng tập chưa-xác-định **13 → 14 → 15**; chuỗi liên tiếp **3 → 4 → 5 (#162–#166)** (xem §3). LƯU Ý: "(m) FINAL" (blind-spot, §1) và "ENOSPC FINAL" (số đếm cuối boot, §3) là HAI lượng khác nhau — #165 có (m) FINAL = 1 nhưng ENOSPC FINAL = UNDETERMINED.
- **(m) #56 attempt 65: +0, tổng GIỮ 222, STILL CONDITIONAL.** Pool bảng đã cạn hoàn toàn (74 file m56-*.py, 0 bảng chưa từng nhắc; schema 194 bảng, 0 mới).
- **Blind #66: 238 witness, NEW 10, 0 THẬT** (cả 10 đều trích dẫn được; 1 trong số đó là chính parent agent). Merged 21.647 marks (+536 so với 222). #100 survivor vẫn MISSING (0/6).
- **EPERM #142: sóng TẮT lần thứ 7 liên tiếp** (#136–#142; 3 occurrence, toàn "đã tắt").
- **Drift/phi #167: d mean +0,292 / median +0,303; phi +0,433; d+φ ≈ +0,725/+0,736. TRUNC-BRACKET RỖNG (F-223-T2-4 MỚI)** — spread 1,154 s > 1, giả thiết RTT đối xứng vỡ; dùng mean/median, KHÔNG chạy lại để săn bracket.
- **W1: 0 cửa, 0 vi phạm** (không có T4 nên không tồn tại cửa W1). **DECODE: F-223-T2-3 MỚI** — 4 lần ghi của T01/T7 rơi trong cửa DECODE (ghi nhẹ, đo xong exit=0, không bằng chứng nhiễm); để T10/parent phán. Chuỗi DECODE riêng GIỮ 2 theo (p)-222 cho tới khi có phán.
- **MEMORY.md bị xóa 3 mục 219+220+221 lúc 21:50:55Z rồi được khôi phục** (29.526 B lúc 22:02:48Z, ổn định tới 22:19Z; cả 3 mục đã về đầy đủ — T2 kiểm bằng grep lúc 22:11Z; T2 KHÔNG chạm vào file). Mục Đợt 222 trên đĩa trích aggregate 42.847 B / dee4a5d6 trong khi aggregate trên đĩa là 47.705 B / 1f78e6ba (T8-223 §V gọi là BẢN GIẢ; T2 xác minh độc lập: "47.705"/"1f78e6ba" 0 lần xuất hiện trong MEMORY.md lúc 22:14Z) — để parent/T10 phán; T2 không sửa MEMORY.md.

## §1. (m) FINAL #164/#165/#166 CHÍNH THỨC + #167 THÔ (bàn giao T2-224)

Phương pháp đứng: envelope **[THÔ−3,51; THÔ+0,13]**, cửa sổ **[33; 49,8]**; E = THÔ − (d+φ); FINAL 1 nếu envelope (của E) trong cửa sổ, 0 nếu cạnh trên vượt 49,8. THÔ = created_at − btime, từ bảng `scheduler.events` (chỉ dùng bảng này — bản ghi `terminal_signals` cho run 235 là GIẢ theo đính chính khẩn #2 của parent 21:26:01Z, T2 không trích, không dùng).

Truy vấn tươi trong lượt này (12 event, khớp từng số với số T2-222/T7-223 đã báo):

| Boot | eid | run | created_at (Z) | THÔ (s) | Envelope | FINAL |
|---|---|---|---|---|---|---|
| #164 | 12623 requeued / 12624 dispatched / 12625 reattached | 234 (`56e6314b`) | 15:12:28.190475 / .329005 / .404495 | 58,190 / 58,329 / 58,404 | [54,680; 58,320] / [54,819; 58,459] / [54,894; 58,534] | **0 robust STRONG** |
| #165 | 12653 / 12654 / 12655 | 234 (`56e6314b`) | 17:17:13.575450 / .748212 / .830127 | 45,575 / 45,748 / 45,830 | [42,065; 45,705] / [42,238; 45,878] / [42,320; 45,960] | **1 robust STRONG** |
| #166 | 12683 / 12684 / 12685 | 235 (`c3b94057`) | 19:16:02.726327 / .955452; 19:16:03.156528 | 41,726 / 41,955 / 42,157 | [38,216; 41,856] / [38,445; 42,085] / [38,647; 42,287] | **1 robust STRONG** |
| #167 | 12713 / 12714 / 12715 | 236 (`8876fe84`) | 21:18:20.717103 / .895036; 21:18:21.006984 | 34,717 / 34,895 / 35,007 | [31,207; 34,847] / [31,385; 35,025] / [31,497; 35,137] | BÀN GIAO (xem dưới) |

- **#164 FINAL = 0, robust STRONG.** Mọi cạnh trên envelope đều > 49,8 (58,320 / 58,459 / 58,534). Lật cần d+φ ≥ 8,734 — xa ngoài mọi d+φ từng quan sát (|d+φ| ≤ ~1,3). Đây là quyết chính thức đợt này (giao ở §14.2-222 (g)): (m)-222 chỉ dám nói UNDETERMINED (fail-closed) vì chưa có THÔ; nay THÔ + envelope cho 0 dứt khoát.
- **#165 FINAL = 1, robust STRONG.** Envelope nằm trọn trong cửa sổ. Với drift/phi own-boot #165 (+1,309/+1,247, T2-222 — lớn nhất từng quan sát): E mean 44,266 / 44,439 / 44,521; E median 44,328 / 44,501 / 44,583. Lật cần d+φ < −3,84 (cạnh trên) hoặc > +9,07 (cạnh dưới). Khớp T7-222 từng số.
- **#166 FINAL = 1, robust STRONG, envelope-only + kiểm chéo next-boot.** Drift/phi #166 MISSING (boot chết trước khi đo; tiền lệ #163/#156). Kiểm chéo bằng d+φ #167 (+0,725/+0,736, xem §2): E mean 41,001 / 41,230 / 41,432; E median 40,990 / 41,219 / 41,421 — nằm sâu trong cửa sổ. Lật cần d+φ < −7,51 hoặc > +5,22 (theo cạnh envelope). ĐÍNH CHÍNH NHỎ so với checkpoint T2-223: ngưỡng "+8,0" ghi trước đó là theo điểm E (41,001 − 33 ≈ 8,0), KHÔNG phải cạnh dưới envelope (+5,22); verdict không đổi.
- **n: parent (k)-222 chấp nhận #162=1/#163=1, n 77/90 → 79/92. Với #164=0, #165=1, #166=1 → n đề xuất 79/92 → 81/95 (CONDITIONAL — chờ T10-223/parent).**
- **#167 THÔ — BÀN GIAO T2-224 (T2-223 KHÔNG phán FINAL #167).** THÔ 34,717 / 34,895 / 35,007 — nhanh nhất từng ghi. Envelope [31,207; 34,847] / [31,385; 35,025] / [31,497; 35,137]; với d+φ #167 (+0,725/+0,736): E điểm 33,992 / 34,170 / 34,282; E-envelope [30,482; 34,122] / [30,660; 34,300] / [30,772; 34,412] — cạnh dưới NẰM DƯỚI 33. Trường hợp biên đầu tiên: theo luật envelope đầy đủ, FINAL 1 cần d+φ ≤ −1,793 (để cạnh dưới envelope ≥ 33); theo cách đọc chỉ-cạnh-trên dùng từ trước tới nay, E ≈ 34,0 trong cửa sổ → 1. T2-224 phán với drift/phi #168. Run 235 TIMEOUT 20:41:20Z (eid 12699); run 236 dispatched 20:41:20Z (eid 12700, rid `8876fe84`).

## §2. Drift/phi boot #167 (đo 21:46:42–21:47:06Z)

- **Drift #167: n=15, mean +0,292, median +0,303, min −0,360, max +0,794; RTT 0,809–1,334 s. TRUNC-BRACKET [max, min+1) = [+0,794; +0,640) — RỖNG (spread 1,154 > 1) → bracket KHÔNG HỢP LỆ đợt này (F-223-T2-4 MỚI).** Giả thiết RTT đối xứng vỡ (RTT dài + load cao lúc đo). Dùng mean/median làm ước lượng; KHÔNG chạy lại để "săn" bracket hợp lệ.
- **Phi #167: median +0,433, range [0,433; 0,434]** (5/5 rất chặt).
- **d+φ #167 ≈ +0,725 (mean) / +0,736 (median)** — bàn giao T2-224 (FINAL #166 per next-boot pattern, FINAL #167 per own-boot pattern). FINAL #166 không nhạy với giá trị này (lật cần d+φ < −7,51 hoặc > +5,22).
- Drift/phi #165 (T2-222): d+φ +1,309/+1,247 — lớn nhất từng quan sát. Drift/phi #166 MISSING.
- Head #167 đo trực tiếp bởi T2: journal first entry **21:17:59.735Z (+13,7 s)**, wtmp reboot record **21:17:59.554Z (+13,6 s)**, `/proc/1` mtime **21:17:59.409Z (+13,409 s)**. SYSDFDC = 1796073479 (21:17:59Z).
- Head #166: KHÔNG có đo trực tiếp nào trên hồ sơ (T01-223 xác nhận journal/wtmp chỉ giữ boot hiện tại) — SYS23CB KHÔNG thêm (tiền lệ F-187-T2-3).

## §3. ENOSPC FINAL #164/#165/#166 (quy tắc prefreeze đứng)

Quy tắc prefreeze (parent TÁI KHẲNG ĐỊNH nhiều đợt): số đo prefreeze = FINAL đã xác định; số giữa đợt/thủ công = chỉ số cuối biết. Journal của #164/#165/#166 đều mất (chỉ giữ boot hiện tại).

- **#164 ENOSPC FINAL = UNDETERMINED (fail-closed) — xác nhận lại.** Số cuối biết **82 @16:48:51Z prefreeze**; "0 @16:53:10Z" của T56-221 không hợp lệ. Parent (g)-222 đã quyết: #164 gia nhập tập, tổng 12 → 13, chuỗi liên tiếp 2 → 3 (#162, #163, #164).
- **#165 ENOSPC FINAL = UNDETERMINED (fail-closed) — quyết chính thức đợt này.** Bằng chứng T9-222 `driver.out`: open 11 @18:03:15Z, mid **61 @19:00:17Z** (số cuối biết); reboot #166 19:15:21Z giết driver pid 30412; KHÔNG có đo #165 nào sau 19:00:17Z trên đĩa; journal #165 mất. → **#165 GIA NHẬP tập chưa-xác-định {#150–#157, #159, #160, #162, #163, #164} (= 13): tổng 13 → 14; chuỗi liên tiếp 3 → 4 (#162–#165).**
- **#166 ENOSPC FINAL = UNDETERMINED (fail-closed) — quyết chính thức đợt này** (GAP §150 giao T2-223 "ENOSPC #165/#166 FINAL"). Số cuối biết **34 @19:55:20Z prefreeze** (T9-222: postboot 1 @19:17:55Z, close 12 @19:30:15Z — đều là đếm #166); journal #166 mất; không có đo #166 nào sau prefreeze trên đĩa. → **tổng 14 → 15; chuỗi liên tiếp 4 → 5 (#162–#166).**
- **Tập chưa-xác-định sau đợt này: {#150–#157, #159, #160, #162, #163, #164, #165, #166} = 15. Chuỗi liên tiếp = 5 (#162–#166).** (Đề xuất chuỗi 6 của T2/T9 đợt 222 đã bị parent bác ở (l)-222 — quy tắc prefreeze đứng.)
- #167: T01-223 quan sát 4 dòng inotify ENOSPC lúc survey 21:23:15Z (dòng đầu 21:19:45Z = boot +2m59s) — prefreeze, KHÔNG phải FINAL; T9-223 driver trên #167: open-223 enospc=4 @21:24:08Z. FINAL #167 thuộc T2-224.

## §4. (m) #56 attempt 65 — +0, tổng GIỮ 222, STILL CONDITIONAL

- **DB tươi (kiểm TRƯỚC khi đếm W, theo F-202-T2-2):** thread_actions **10.821** (không đổi so với lần 64); message_threads **1.002** (không đổi); user_state 4; embedding_models 1; client_rendering 1; null_state_seed 1; chat_preferences 1; message_mailbox **5.289** (+71); **token_usage 0** (wipe vẫn tồn tại, F-221-T2-1); resume_projection **77.557** (+715; count(*) chạy được, không timeout).
- **18 W-counts ALL = 0** (15 UNION ALL + 3 resume_projection; gồm (clxvi) message_mailbox accepted_at và (clxx) agent_message_token_usage created_at). W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217].
- Schema **194 bảng, 0 mới**; grep bare+qualified trên **74 file m56-*.py**: **0 bảng chưa từng nhắc** — pool đã cạn hoàn toàn.
- **File-based (chạy DETACHED pid 44517, 21:58:49Z, DONE ~22:06Z):** (vii) **330 file** có mtime trong D (find stderr 0 dòng — khớp kỳ vọng); (viii) **0 exec-log** trong D; (vii-b) R lower-anchor **trống**; (vii-c) max-marker neighbourhood **trống**; max mtime trong D 2026-11-20T20:15:33.130Z (round156-t10.done — khớp lần 64). D = [19:04:44Z, 20:22:43Z] 20/11/2026 = [1795201484, 1795206163]. Log: `hidden_files/round223-t2/m56-223.log`.
- **ADDENDUM 65 đã append vào docstring `m56-223.py`** (gate CLEAR 22:11:05Z, file 19.791 B). Attempt 64: +0, tổng GIỮ 222, STILL CONDITIONAL — attempt 65 giữ nguyên.

## §5. Blind #66 — 238 witness, NEW 10, 0 THẬT

- B1 cố định **2026-11-30T21:50:04Z = 1796075404**. Gen 21:50:04–21:51:51Z: repo-1 12.424 file; hidden_files 29.178; outside 33.345 (1 stderr: find `/home/hatch/.stagged-uploads` Permission denied); tmp 1.643 file; fifth 25 file. B0 = 2026-11-21T11:15:18Z (1795259718, đứng).
- Merged: **21.647 unique second-marks** (đợt 222: 21.111, +536). File-gaps KHÔNG ĐỔI: R 1.344 s OPEN; S 3.235 s OPEN; T 627 s CLOSED; U 9.316 s OPEN.
- Content: UNION-A R 1.222 s OPEN / S 817 s CLOSED / T 38 s CLOSED / U 9.316 s OPEN; UNION-B R 1.211 s OPEN / S 591 s CLOSED / U 8.372 s OPEN (38.292 marks); R VARIANT 1.211 s OPEN. Nguồn mới: replay-watch-223 (51 dòng) + ram-sampler-223 (27 dòng); replay-watch-222 276 dòng, ram-sampler-222 111 dòng. SYSDFDC đã vào union_b; SYS #166 KHÔNG thêm.
- Sessions: exec-logs mtime trong U 398; R/S/T 0.
- **Witness: jump-sum 238** (đợt 222: 231); distinct files 62 (đợt 222: 60); **NEW 10, 0 THẬT — cả 10 đều trích dẫn được**: 7× agent `84548f50…` = T56-222 replay-watch-222 (REPLAY-WATCH-222-START 18:04:52Z); 1× agent `86c822ea…` = T9-222 ENOSPC driver (open-222 11 @18:03:15Z, mid-222 61 @19:00:17Z); 1× agent `aa304e8a…` = waiter gate-poll (boot #166, poll 14–16); 1× agent `e53e1d6a…` = **chính parent agent** (exec-log ls round222-* — lượt đóng 222). 8 file bị rớt so với 222 (pruned).
- Hole-recheck #22: **36/36 NEW=0** (chỉ float-trap = known marks). `/tmp/holerecheck223-all.txt` (13.539.675 B) + summary (7.770 B) đã copy vào round223-t2 sau gate tươi (F-217-T2-5), 21:58:18Z.
- Evidence-check #22: 41-list: missing 41, NEW 0; 349-list: missing 349, NEW 0; **#100 survivor `proc_34889a901a7e` vẫn MISSING (0/6)**.
- Nhãn witness lệch parent 1 (witness #164 = parent #165; witness #165 = parent #166; witness #166 = parent #167). B165 = 19:15:21Z (23cb1391) candidate #166; B166 = 21:17:46Z (dfdcee41) candidate #167. Đính chính nhỏ trong adapt: B164 line "(m) #165 THO per T2-223" → "per T2-222" (T2-222 đã báo #165 THÔ trong LIMITS của mình).

## §6. EPERM #142 — sóng TẮT lần thứ 7 liên tiếp

- Probe #142: **21:47:42Z trên #167 (dfdcee41), tmp+ws ok=2 fail=0**. Boot #166 (23cb1391) KHÔNG có probe. Probe #141: 18:25:50Z 30/11 trên #165 (0c135246), ok=2 fail=0.
- Sweep #142: cửa sổ [18:25:50Z, 21:47:42Z], 286 file *.log, 1 file có hit: `round222-t8/o8-222t8.log` với 'sóng EPERM đã tắt' ×3. Tổng 3 occurrence, toàn "đã tắt". **Sóng TẮT lần thứ 7 liên tiếp (#136–#142).**

## §7. W1 / DECODE

- **KHÔNG CÓ T4 đợt 223** (11 luồng spawn 21:22:09Z, không có T4; T8-223 §1b xác nhận; thư mục round223-t4/ không tồn tại lúc T2 đóng). Hệ quả: **không đo yên #91** (không phải 0/1 — không có số đo; chuỗi 0 lượt hợp lệ #84–#90, 7 lần — T10/parent phán có giữ hay đứt khi không đo); **không có cửa W1 nào trong đợt 223**; T2: 0 lần ghi rơi vào W1 (không tồn tại cửa nào để rơi vào).
- **DECODE-MEASURING — các cửa sổ đợt 223 (P3-223):** smoke 21:27:21–21:30:28Z (run-smoke223.sh; probe chạy tới 21:29:29Z, exit 21:30:28Z); long 21:30:47–21:36:08Z (driver-223, pass normal-long 150 s; "long att1 xong exit=0 / long OK att1" 21:36:08Z; marker gỡ ngay sau); normal-a 22:05:41–22:09:37Z (probe normal-a, exit=0); normal-b 22:14:09–22:18:06Z (probe normal-b, exit=0); normal-c launch 22:20:53Z (probe normal-c, ghi 90.000 ms; lần ghi LIMITS này bị chặn 2 lần — normal-b lúc ~22:16Z và normal-c lúc ~22:20Z — viết lại ngay sau khi marker gỡ). P3 suite "TONG: ok=139 bad=0"; các lần đo đã xong đều exit=0.
- **F-223-T2-3 (MỚI — ĐỂ T10/PARENT PHÁN, T2 không tự kết luận vi phạm):** 4 lần ghi của luồng khác rơi TRONG cửa DECODE (mtime xác minh trên đĩa): T01-223 viết GAP §150 **21:28:51Z** + LIMITS **21:29:34Z** (trong cửa smoke); T7-223 viết appendix223.py **21:31:05Z** + LIMITS **21:33:09Z** (trong cửa long). Cả hai chỉ kiểm gate W1-ACTIVE (T01 §4, T7 §9), KHÔNG kiểm DECODE-MEASURING. Luật cờ (GAP §148): F-220-P4-1 vi phạm vì chạy tsc/vite (việc NẶNG) lúc cờ đặt; biện pháp "chỉ chạy việc nặng khi cờ vắng 2 lần kiểm liên tiếp" — luật nhắm việc nặng; T2-222 tự áp dụng nghiêm hơn (không ghi gì cả lúc cờ đặt, 6 lần bị chặn đợt 222); P1-223 đợt này hoãn đúng luật ~9 phút vì DECODE. Các lần ghi T01/T7 đều là text nhẹ (KB-scale); P3 đo xong exit=0 cả hai lần, không có bằng chứng nhiễm.
- **P2-223 tự báo F-223-P2-1** (cờ dựng GIỮA lần chạy pan c, sau 2 lần kiểm gate sạch; số đo lần c vẫn trong giới hạn) — cùng mẫu F-220-P2-3 (KHÔNG vi phạm — lỗi thiết kế luật cờ). Chuỗi DECODE riêng theo (p)-222 GIỮ 2 — T10/parent phán xem có đổi không (F-223-T2-3 + F-223-P2-1).
- Kỷ luật T2 đợt này: kiểm gate tươi (3 đường W1-ACTIVE + DECODE-MEASURING) trong cùng lệnh exec trước MỌI lần ghi; 0 lần ghi nào rơi vào W1 hay lúc DECODE-MEASURING có mặt (lần ghi đầu 21:46:32Z sau khi marker long gỡ 21:36:08Z; ADDENDUM 65 lúc 22:11:05Z sau khi marker normal-a gỡ).

## §8. Đối chiếu luồng khác (trạng thái lúc T2 đóng ~22:25Z)

- **ĐÃ ĐÓNG (LIMITS + .done, trừ T8): T01, T7, T5, P1, P2, T8** (T8 LIMITS 33.618 B lúc 22:10Z; .done chưa thấy lúc 22:12:38Z). **Chưa đóng: P3, P4, T9, T56.** T4 không tồn tại. T10 đang đóng.
- **T7-223:** run 235 TIMEOUT (20:41:20Z, 329 s sau budget-end); **CA #53 TÍNH** (cf-cuối 225 s ≥ 60); họ CA **46 → 47 = 26S/14T/7F**; SUCCEEDED GIỮ 0. OUTAGE đánh giá kép: max gap **1.579,321 s** — dưới 1.580 s 0,679 s, dưới 1.600 s 20,679 s → KHÔNG outage mới; gap không rơi vào vùng tranh chấp. Slot-lành đề xuất **3 → 4** (HB 6/6, DR 3/3, FP 3/3). (m) #167 THÔ 34,717/34,895/35,007 (nhanh nhất từng ghi); #166 mang theo 41,726/41,955/42,157. F-218-T7-1 trường hợp thứ 7 (run 235 viết-lại-không-event 20:37:35Z, +4.892 s sau reattach cuối; verdict CA #53 KHÔNG NHẠY). F-219-T7-1: prune TIẾN (f253dced bị prune); các bảng khác net 0. (q) neo: **T10-223 trước 248 → sau 249; điều phối-223 = 250; parent-223 trước 250 → sau 251** (brief ĐÚNG — T7 §11: parent-222 sau = 247, +1 mỗi bước chuyển giao).
- **T01-223:** survey #167 XÁC NHẬN 11 nguồn; GAP §150 (2.867 dòng / 1.509.298 B / `fd26d473`); sửa số lần viết lại sau khi đóng thành 5 ĐỢT (179, 185, 216, 220, 221) — GAP §149 đếm 4 là SAI (thiếu 216).
- **T5-223:** replay **#165 CHẠY THẬT** (verdict chính thức; 172+2, tập trùng hệt; live 956 = snapshot 0 lệch; POSTBOOT poll0 18:03:15Z md5 `e0964b74`); replay **#166 REPAIR** (0 replay install; early-repair (h) 19:30:22Z boot+901s; 106+2, tập trùng hệt repair #161; POSTBOOT poll1 19:41:39Z md5 `16d04454`); replay #167 quan sát live đủ 5 chân (reseed→cài **790 s — KỶ LỤC MỚI**; cài **382 s — CHẬM NHẤT**; 172+2; POSTBOOT poll0 21:38:45Z md5 `ccbebd7a`; GST thư mục thật + gst-inspect CÓ — F-222-T8-3 được giải quyết; verdict thuộc T5-224). Fold lần 11: 173 added / 0 removed, **ts ĐỔI 1796031077 → 1796067698** (sự kiện repair #166); chuỗi repair toàn cục 6 → 7 (thêm #166). (q) như T7.
- **P1-223:** solo render **47/47** + dry-run **51/51**; gap voicefx 2,73 dB KHÔNG ĐỔI; **E12 HỖN HỢP, PHẦN LỚN ÂM TÍNH** (tách delta2 theo nửa khung không thêm khả năng giải thích; R² 0,376 < 0,394); nợ đuôi 8/24 PSOLA GIỮ sang 224; W1 0 vi phạm.
- **P2-223:** vid ≤0,049 dB trên 20/20 ô (4 lần); tone max 0,047943 dB, 0/56 ô vượt 0,049 dB — **lần thứ 3 liên tiếp tone sạch hoàn toàn** (221, 222, 223); giới hạn stereo 0,049 dB GIỮ; W1 0 vi phạm; F-223-P2-1 (DECODE chồng lấn, để T10/parent phán); F-223-P2-2 đồng hồ media chạy chậm lặp lại (nặng nhất lần b vid 0,55×; số đo vẫn hợp lệ).
- **T8-223:** harness **6/6 TRÊN BOOT #167** (chuỗi 6/6 13 → 14 đề xuất); **84l10 16 → 17; 86n2-P1 41 → 42; B1 15 → 16; B2 16 → 17** (đề xuất); **O8 3/3**; V5 GIỮ LIVE 15/15; E4 PASS (13/13 điểm khớp luật sync); **KHÔNG CÓ FULL PASS** (yên không đo — không có T4); yên #91 KHÔNG ĐO; 0 trigger; RAM balloon max 4.741.632 kB (73,6% trần — thấp hơn nhiều so với 222: 96,5%); 0 lần ghi trong cửa W1 (không tồn tại cửa nào).
- **T9-223 (đang chạy lúc T2 đóng):** driver open-223 enospc=4 @21:24:08Z trên #167; ram-sampler chạy (balloon 4.455.712 → 3.720.536 kB lúc 21:56–21:58Z, đang xả); b2-spikes.log cập nhật 22:17Z.
- **T56-223 (đang chạy):** watcher-223 spawn 21:24:39Z pid 5169 (replay-watch-223.log, cập nhật 22:05Z); prune 94 chưa có kết quả lúc T2 đóng.
- **P3-223 (đang chạy):** suite 139/139; driver-223 bắt đầu 21:30:47Z trên #167; normal-a xong exit=0 22:09:37Z; normal-b xong exit=0 22:18:06Z; normal-c launch 22:20:53Z.
- **P4-223 (đang chạy):** parity223-report-run1/2/3 (21:25/21:39/21:41Z); scratch hoạt động 22:13Z; LIMITS chưa viết lúc T2 đóng.
- Chờ push 204–222 = **248 batch / 646 entry / 597 đường dẫn / 571 file mới** (theo (c)-222). File oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` chưa quyết số phận.

## §9. MEMORY.md — xóa rồi khôi phục (T2 CHỈ QUAN SÁT, KHÔNG CHẠM)

- **Xóa: 21:50:55Z** — tiến trình không xác định xóa 3 mục Đợt 219 + Đợt 220 + Đợt 221 (file còn 15.228 B; chỉ còn mục Đợt 222). Cùng mẫu đợt 222 (xóa 219+220 lúc 18:54:23Z, parent khôi phục). Xảy ra trong lúc T2 chạy blind223-gen (21:50:04–21:51:51Z); B1 = 21:50:04Z nên xóa nằm SAU B1. Ba aggregate + GAP KHÔNG đổi — đã kiểm lại 21:52:11Z, khớp từng md5.
- **Khôi phục (quan sát, không ghi tác giả):** 22:00:33Z file 17.530 B / md5 `81971026` (mục 219 đã về); 22:02:48Z file **29.526 B / md5 `a432062e`**; T2 kiểm bằng grep lúc 22:11Z: **cả 3 mục 219 + 220 + 221 đã về đầy đủ nội dung**; file ổn định tới 22:19Z. T2 KHÔNG tự khôi phục (luật cứng).
- **Bất nhất mục Đợt 222 (T8-223 §V nêu; T2 xác minh độc lập):** mục Đợt 222 trên đĩa trích aggregate **42.847 B / `dee4a5d6`** ("KHÔNG bị điền sẵn"), trong khi aggregate trên đĩa là **47.705 B / `1f78e6ba`**; grep lúc 22:14Z: "47.705"/"1f78e6ba" **0 lần** xuất hiện trong MEMORY.md, "42.847"/"dee4a5d6" 1 lần. Theo AGENTS.md, 42.847 B / dee4a5d6 là bản trung gian của parent lúc swap 20:54:19Z (→ 43.004 B / `7044a2ed` lúc 20:58:23Z sau +157 B bổ sung đợt sạch thứ 18 vào (r)); file sau đó thành 47.705 B / 1f78e6ba lúc 21:17:32Z. T2 KHÔNG phán tác giả (tranh chấp CHƯA NGÃ NGŨ); nguồn quyết của đợt này là aggregate trên đĩa 47.705 B / 1f78e6ba, đã xác minh ổn định.

## §10. Bàn giao T2-224 + nợ đứng

- **(m) #167 THÔ: 34,717 / 34,895 / 35,007** (eid 12713–12715, run 236 `8876fe84`); envelope [31,207; 34,847] / [31,385; 35,025] / [31,497; 35,137]; drift/phi #167: d mean +0,292 / median +0,303 (bracket RỖNG — F-223-T2-4), phi +0,433, **d+φ ≈ +0,725/+0,736**. FINAL #167 là trường hợp biên (cạnh dưới envelope < 33) — T2-224 phán với drift/phi #168 (xem §1).
- **ENOSPC #167 FINAL thuộc T2-224** (prefreeze: 4 dòng lúc survey 21:23:15Z; T9-223 open-223 enospc=4 @21:24:08Z).
- **(m) #56 attempt 66:** pool bảng đã cạn hoàn toàn — attempt 66 tiếp tục theo mẫu đứng (DB tươi + file-based); không còn bảng mới để tìm.
- **Blind #67:** B1 mới = thời điểm gen; B0 đứng 2026-11-21T11:15:18Z; #100 survivor vẫn MISSING (0/6) — tiếp tục theo dõi.
- **EPERM #143:** probe trên boot hiện tại lúc mở đợt 224; sóng TẮT 7 lần liên tiếp (#136–#142).
- **Nợ đuôi 8/24 PSOLA GIỮ sang 224** (P1 E12 hỗn hợp, phần lớn âm tính). Nợ media: không còn (P2 tone sạch lần 3 liên tiếp). PlayFalse ph≈270,53 (P4-222) — P4-223 đang xử lý.
- **F-223-T2-3 + F-223-P2-1:** chờ T10-223/parent phán (chuỗi DECODE riêng có đổi khỏi 2 không).
- **F-223-T2-4 (trunc-bracket RỖNG):** theo dõi đợt 224 — nếu bracket lại rỗng, xem xét giả thiết RTT đối xứng đã vỡ hẳn dưới load cao.
- **T4-223 không tồn tại:** đợt 224 cần xác nhận T4 có quay lại không (yên #91/#92, cửa W1).
- **(q) neo cho T10-223 (theo T7-223 §11, brief ĐÚNG): T10-223 trước 248 → sau 249; điều phối-223 = 250; parent-223 trước 250 → sau 251.** T2 không tự điều chỉnh (q).

## §11. Nguồn + kiểm chứng (tóm tắt)

- Aggregate/GAP md5 kiểm tươi lúc đóng 22:11Z: 222 = 47.705 B / `1f78e6ba`; 221 = 49.381 B / `4e2d74e6`; 220 = 40.370 B / `82e10b4b`; GAP = 1.509.298 B / `fd26d473` — KHỚP cả bốn với nguồn quyết lúc mở (P1-223 kiểm 21:48:18Z + 21:49:02Z; T5-223 kiểm ~21:22Z + ~21:42Z; T8-223 kiểm 6 lần 21:22Z–22:03Z — đều khớp).
- (m) THÔ kiểm lại tươi bằng truy vấn muse.db `scheduler.events` trong lượt này (12 event eid 12623–12625 / 12653–12655 / 12683–12685 / 12713–12715) — khớp từng số. Số học envelope/E/n kiểm bằng python3 trong lượt này.
- Thư mục làm việc: `hidden_files/round223-t2/` (adapt223.py + 12 script đã adapt + mọi output: drift/phi (stdout, ghi trong LIMITS), eperm-probe/sweep223, blind223-*, sessions-223.txt, witness223.log, holerecheck223-*, evidence-check223-*, m56-223.py + m56-223.log).
- Giao phẩm: `docs/PHASE9_ROUND223_T2_LIMITS.md` + `.done` (ĐÚNG đường `docs/`, viết SAU khi LIMITS đóng băng) + paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round223-t2.txt` (1 entry: LIMITS.md — theo tiền lệ T2 các đợt 219–222).
