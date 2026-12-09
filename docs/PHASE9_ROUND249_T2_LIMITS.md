# [2026-12-07T09:43:17.254Z] GATE249 clear before write docs/PHASE9_ROUND249_T2_LIMITS.md (waits=0, final re-check clean)
# PHASE9_ROUND249_T2_LIMITS.md — T2-249 ((m)/ENOSPC/evidence)

- Đợt 249 mở 08:35:51Z 07/12/2026 (15:35:51 +07), cron run `22eb6192-b851-4648-b919-a73bd5d9f79a`. T2-249 nộp cờ lúc ~09:43Z.
- Nguồn: aggregate-248 bản parent thật (109.300 B / md5 `a1ce72bd`, §14.2-248) + `PHASE9_ROUND248_T2_LIMITS.md`.
- Lệ đứng áp dụng: epoch KHÔNG BAO GIỜ gõ tay (mọi epoch từ python/`date -d`, kiểm lại hai lần); (m) dùng btime NGUYÊN /proc/stat; kiểm gate TRƯỚC MỌI lần ghi (6 marker: 3 W1 + 3 DECODE); fail-closed khi không đủ dữ kiện.

## §1. (m) #207 = 0 — FINAL (đề xuất)

- Boot #207: btime NGUYÊN /proc/stat **1796621179 = 05:26:19Z**, boot_id `e6adf81d-9fc8-4968-81e2-56c09a163c93`; chết 07:39:45Z, sống 8.006 s; reboot #207→#208 lần 27.
- muse.db: **0** sự kiện `requeued_after_restart` / `reattached_after_restart` trong cửa sổ ĐẦY ĐỦ [btime #207 05:26:19Z, chết #207 07:39:45Z).
- Run be881850 (`be881850-8d7b-47eb-9cbe-a8a0c00d4587`): chỉ 2 eids — dispatched eid 13881 @05:35:51.042253Z (sched +0,042 s) + succeeded eid 13900 @07:26:18.982Z; started_at_utc = sched 1796621751 (KHÔNG viết lại); status succeeded, attempt 1, timed_out false, finished 1796628378, claimed 1796628372, gen `cron_boot_4ac2ef48...` (không đổi).
- Không run vcut nào sống qua reboot #207 (fa6949e4 finished 04:50:51Z; be881850 dispatched 05:35:51Z).
- Đối chiếu T7-249 §7: T7 đồng ý #207 RỖNG — kiểm của T7 chỉ [btime, +600 s]; kiểm của T2 rộng hơn (cửa sổ đầy đủ) — khớp từng số.
- **Đề xuất: (m) #207 = 0 → n (m) GIỮ 105/122.**
- (m) #208: cũng 0 requeue kể từ btime #208 (kiểm 08:55Z) — RỖNG tới nay, nhưng boot #208 CÒN SỐNG nên KHÔNG FINAL-eligible; giao T2-250. Đính chính: wording T7-249 §1/§7 "T2-249 chốt FINAL #208" vượt quá — chỉ #207 là FINAL đợt này.

## §2. ENOSPC #207 = UNDETERMINED — FINAL (đề xuất, fail-closed)

- Driver FROZEN T9-248 (`driver.out`, md5 `094cd114`, khớp driver-FROZEN.out): open-248 05:41:51Z enospc=3; mid-248 07:07:16Z enospc=79 (DEFERRED 2× bởi W1b). Không lần ghi driver nào sau 07:07:16Z. **Quan sát ĐÓNG BĂNG cuối cùng: 79 @ 07:07:16Z.**
- Đuôi mù (đóng băng): 07:07:16Z → chết #207 07:39:45Z = **1.949 s** (~32m29s), ±33 s lệch đồng hồ tường (xem dưới).
- `journalctl --list-boots` chỉ còn #208 (entry đầu 07:40:02Z) — **journal #207 MẤT**. Không probe đóng nào từng chạy trên #207 (close-248 08:30Z chạy trên #208; T9-249 draft §6: close-248 = 43 RECONSTRUCTED trên #208, không phải #207; T01-249 §9 đồng ý).
- "Tổng 80 @ ~07:10Z (79 + 1 entry sau mid-248)" trong T9-248 §6 là KHÔNG ĐÓNG BĂNG — không tìm thấy artifact đóng băng nào (grep toàn bộ output analyze của T9-248 không có dòng enospc); ghi 80 là số live không đối chứng, KHÔNG phải quan sát cuối.
- Lệch đồng hồ tường: dòng cuối ram-sampler.log T9-248 07:39:56Z ghi boot #207, 11 s SAU btime #208 — giải thích bởi quan sát đứng đồng hồ tường chạy nhanh (T01-249 §9: ~33 s; T9-249 §9/§3.1: ~11 s cho sampler; pin207.out: đuôi mù off33=22 s, off40=29 s). Không đổi verdict; đuôi mù ghi 1.949 s wall kèm caveat ±33 s.
- T9-249 open-249 = 52 trên #208 (08:40:25Z) là dữ kiện #208, không phải #207 — không nhầm.
- **Đề xuất: UNDETERMINED → chuỗi 109 → 110, tập 54 → 55, liên tiếp 44 → 45** (cùng mẫu #204/#205/#206).

## §3. (m) #56 attempt 88 = +0 — tổng GIỮ 222, VẪN CONDITIONAL (lần 27 liên tiếp, đợt 62–88)

- Tổng DB đo ~08:46Z qua muse.db (TRƯỚC W-counts, theo F-202-T2-2): thread_actions 11.393 → **11.436** (+43); message_threads 1.013 → **1.020** (+7); user_state 4 (=); embedding_models 1 (=); client_rendering 1 (=); null_state_seed 1 (=); chat_preferences 1 (=); message_mailbox 4.471 → **4.473** (+2); token_usage 0 (=); agent_message_token_usage 2.551 → **2.553** (+2); resume_projection 78.937 → **79.099** (+162; count(*) thành công, không timeout). Kiểu cột kiểm lại từ table docs trước khi truy vấn — khớp ADDENDUM 82. Schema vẫn 194 bảng.
- 18 W-counts ĐỀU = 0 (W = [1795203200, 1795203217] = 19:33:20–19:33:37Z 20/11/2026): 15 UNION ALL trong 1 lần chạy + 3 resume_projection chạy riêng (created-as-s 0, created-as-ms 0, updated_at 0).
- Kiểm token_usage lần 22: 0 dòng, min/max NULL — wipe #2 vẫn giữ, không bằng chứng wipe #3.
- Kiểm file (m56-249.py run 2, log 51.550 B = 51.433 stdout + 117 gate header, ghi 09:36:53Z gate CLEAR): (vii) **330 file** trong D, list md5 `fea5bb23948fa9a2309d40ee72c4c8f1` — byte-identical với m56-248.log; (viii) 0 exec-log; (vii-b)/(vii-c) rỗng; mtime lớn nhất trong D 2026-11-20T20:15:33.130Z. Run 1 bị gate ABORT sau 15 lần chờ trong cửa DECODE D1 (stdout chỉ giữ trong bộ nhớ, mất); run 2 chạy lại sau khi cửa đóng, kết quả giống hệt. ADDENDUM 88 đã append vào m56-249.py (kiểm gate 09:37:02Z).

## §4. Blind #88 = ĐÚNG

- **B1-249 = 2026-12-07T08:45:48Z (1796633148)**, cửa sổ 1.373.430 s từ B0 2026-11-21T11:15:18Z (1795259718). Ghi ở dòng 1 blind249-gen.log + blind249-b1.txt (khôi phục 09:33:59Z gate CLEAR).
- Run 1 (08:44–09:04:46Z): repo-1 15.342 file, hidden_files 48.807 file đã ghi; ABORTED (exit 2) ở lần ghi outside sau 15 lần chờ trong cửa DECODE D1; outside/tmp/b1 chưa từng ghi. List của run 1 sau đó bị run 2 ghi đè — chỉ còn số đếm (trong gen log + ghi chú của T2).
- Run 2 (09:28–09:32Z): hoàn thành nhưng dùng B1 SAI 1796635733 (09:28:53Z) — lỗi parse B1-reuse của T2: blind249-b1.txt mang dòng header gate-write chứa "(", nên `split("(")[1]` lấy nhầm header và int() rơi về now(). List của nó (repo-1 15.347; hidden_files 48.865; outside 65.177; tmp 245) bao cửa sổ dài hơn 43 phút — NHIỄM, loại bỏ.
- Đã sửa: parse giờ tìm dòng bắt đầu bằng "B1="; blind249-b1.txt khôi phục về B1 đúng. Run 3 (09:34–09:36:02Z, exit 0, "B1 REUSED... 1796633148"): repo-1 **15.337**, hidden_files **48.789**, outside **62.464**, tmp **194**. Run 3 so với run 1 trôi: repo-1 −5, hidden_files −18 (file sửa/xóa giữa hai lần find, mtime trôi qua B1) — ghi là snapshot drift; run 3 là chuẩn.
- So với 248: repo-1 15.306 → 15.337 (+31); hidden_files 47.761 → 48.789 (+1.028); outside 59.767 → 62.464 (+2.697); tmp 171 → 194 (+23).
- UNION-A **R12/S647/T356/U55.363** (+851 U); UNION-B **R13/S648/U55.452** (+851 U). SYS-2f55 head #208 đo trực tiếp bởi T2: journal entry đầu 07:40:02Z (+17 s), /proc/1 mtime 07:40:02.234Z (+17,234 s), wtmp bắt đầu 07:40:02Z; giây 1796629202 KHÔNG phải union mark → **UNION-B U = 55.453**.
- File-gap KHÔNG ĐỔI so với 247/248: R max 1.344 s MỞ; S max 3.235 s MỞ; T max 627 s ĐÓNG; U max 43.248 s MỞ.
- Content UNION-A: R max gap 1.222 s MỞ; S max 817 s ĐÓNG; T max 38 s ĐÓNG; U max 43.248 s MỞ. S UNION-B max gap 591 s ĐÓNG. R VARIANT (+ dispatch 11:35:51Z, DB, không tính vào union chính): 14 marks, max gap 1.211 s MỞ.
- Sessions live-249: **474** exec-log trong cửa sổ (248: 416; +58); re-walk B1-248: **392** (live-248 416 → −24 prune; +82 mới = live-249 474). Jump witness #64–#170: TẤT CẢ 0 (sessions #64–#86 + witness #87–#170). Bỏ qua log marker của chính session T2: 25 (live) / 2 (re-walk).
- **Verdict: Blind #88 ĐÚNG.**

## §5. EPERM #164 — sóng TẮT (lần 28 liên tiếp)

- Probe #164 chạy 08:44:34Z trên #208 (2f550321, btime 1796629185), ok=2 fail=0; heartbeat n=164; log ghi đổi boot e6adf81d (#207) → 2f550321 (#208). Epoch 1796633074 kiểm bằng cả `date -d` và python.
- Quét cửa sổ [probe#163 05:43:08Z = 1796622188, probe#164 08:44:34Z = 1796633074], log ghi 09:31:48Z gate CLEAR: 317 file *.log trong cửa sổ, 3 file có hit, tổng 10 occurrence — TẤT CẢ là quote lành, đã kiểm từng cái: proc_cbcad585932d.log 1× "CẢNH BÁO raw frame shaky1080/bal" (cảnh báo video của P1, mtime 06:41:25Z); eperm-sweep248.log 3× CẢNH BÁO + 1× Operation not permitted + 2× "sóng EPERM đã tắt" (quote tự tham chiếu kết quả T2-248); o8-248t8.log 3× "sóng EPERM đã tắt, khởi động vite" (dòng log của T8). **0 sự kiện sóng thật.**

## §6. Evidence #111 = 0/6

- 41-list: present 0 / MISSING 41, NEW kể từ 227 = 0. 349-list: present 0 / MISSING 349, NEW kể từ 227 = 0. NEW kể từ 245/246/247/248 = 0 trên cả hai list.
- #100 survivor proc_34889a901a7e vẫn MISSING (bộ chung #100 nay 0/6; mất file cuối cùng giữa đợt 193 và 194).
- Log evidence-check249 ghi 09:38:51Z gate CLEAR.

## §7. Hole #44 = 0 lỗ mới thật

- Toàn cây có 152.929 file với mtime trong khoảng union (find stderr: 1 dòng — Permission denied `/home/hatch/.stagged-uploads`).
- Known merged marks (giây, từ list đợt 222 trước): 21.111; known #88 base seconds (list T2-157 + holerecheck): 557.
- Mọi lỗ NEW=0, trừ H-U26 (2026-11-27T18:26:49Z..2026-11-27T20:36:01Z): inside=74, float-trap=0, NEW=74 — GIỐNG HỆT H-U26 của đợt 248 (đã báo cáo ở 248): cả 74 file dưới `~/workspace/tmp-q6r3-debroot/` với mtime đúng 2026-11-27T18:55:00.000Z (cây .deb giải nén, một mtime giải nén duy nhất) — artifact đã biết, KHÔNG phải lỗ mới thật. Chỉ 20 dòng NEW được in (script giới hạn list ở 20); số NEW=74 khớp 248 đúng từng số; 0 dòng NEW ngoài tmp-q6r3.
- holerecheck249-all.txt (23.531.254 B) stage ở /tmp, copy vào round249-t2 sau kiểm gate mới 09:41Z (theo F-217-T2-5).
- **Hole #44 = 0 lỗ mới thật.**

## §8. CA #81 — CHƯA PHÁN (run 22eb6192 còn chạy)

- Run mở đợt 249 `22eb6192-b851-4648-b919-a73bd5d9f79a`: status **running**, started_at_utc = scheduled 1796632551 (08:35:51Z), finished_at_utc NULL, attempt 1, worker_execution_timed_out false (kiểm muse.db ~09:42Z).
- → CA #81 chưa phán được; T7-250 phán khi run kết thúc (T7-249 đồng ý — re-check 09:25Z vẫn running).

## §9. Đối chiếu chéo với các luồng 249 đã nộp (tới ~09:42Z)

- **T01-249** (32.976 B / `0e1e9e37`): #207 survey 12/12 làm live ở đợt 248, đã tính trong marker 137 ở (g)-248 — KHÔNG tính lại ở 249; #208 survey 12/12. GAP §176 append 08:42Z → 1.912.569 B / `9fa56c74`, 3.244 dòng. Reboot chain 26 → 27. 4 pid daemon T9-248 chết cùng reboot. Replay #208 CHƯA chạy lúc đo; cell TRẦN. T01 tự báo 0 vi phạm gate.
- **T7-249** (30.954 B / `8919e9ca`, appendix 173 checks 0 FAILS): CA #80 KHÔNG TÍNH (parent-248, kiểm lại); CA #81 CHƯA PHÁN (vẫn running lúc re-check 09:25Z; kiểm muse.db của T2 ~09:42Z đồng ý — vẫn running). OUTAGE: KHÔNG MỚI trong cửa sổ đầy đủ đợt 248 — gap max 1.799,970 s < 1.900 s (thiếu 100,030 s); tổng GIỮ 22; HB 6/6 đúng giờ; FP 3/3; DR 0/3; chuỗi healthy-slot 0 → 0; HB tích lũy 963 → 969, DR 482 → 482. (m) thô: #207 RỖNG, #208 RỖNG; requeue ledger 13 sự kiện (không đổi); F-218 32 → 33, chain 12 → 13; (c2) 10 → 11; F-219 "<" thắng 21–5 → 22–5; mô hình cửa sổ giữ (đợt thứ 3). be881850 đổi worker 4682f89a → 172a1380 KHÔNG có requeue event (cùng mẫu d93170b1); gen KHÔNG viết lại. T7 tự báo 0 vi phạm.
- **T56-249** (26.557 B / `46cb9ae0`): POSTBOOT #208 = **FAIL (ĐỀ XUẤT)** — poll0 + poll1 chính thức byte-identical 1.146 B / `d0533ed7`; POSTBOOT #207 = PASS (đã FINAL ở (g)-248). STALE 20 → 20 (GIỮ). Marker 137 → 138 (chỉ +#208) — T01 + T56 đồng thuận. **F-249-T56-1 tự báo: vi phạm DECODE S1** — 5 lần ghi 08:48:47Z (rm cooldown-t8-round219 + 4 file evidence) → chuỗi DECODE 81 → 82 nếu parent chấp nhận. Cửa DECODE S1 08:46:05–08:49:07Z, D1 08:49:12–09:25:50Z — khớp P3. Prune 118: 1 ứng viên, 1 xóa, queue 61 → 60; F-249-T56-9 (chênh 1 file queue). Watcher-249 pid 81082 đang chạy trên #208, START 08:44:02Z, END 11:35:51Z.
- **T5-249** (36.947 B / `622c629a`): Replay #207 = **FULL (ĐỀ XUẤT, chuỗi → 3)** — caveat: KHÔNG đối chiếu từng gói ở mức dpkg-log (không có bản sao đóng băng) — parent có thể hạ xuống KĐDK; pin #207 = **KHÔNG GHIM (ĐỀ XUẤT)**; E-247 KHÔNG lần ghìm mới trên #207 — tổng GHIM GIỮ 10, E-247 VẪN MỞ; Fold GIỮ #17; libevent-2.1-7 KHÔNG đếm được lần 36 (cell #208 TRẦN, replay chưa chạy — số đứng GIỮ 35); B2 #58 (248, HOÀN CHỈNH) = 392 spike; live-check #66 (248, HOÀN CHỈNH) = KHÔNG ĐẠT (tổng live 6.732). Xung đột đánh số: brief giao "#59/#67" nhưng tiền lệ 3 đợt cho số hoàn chỉnh đợt 248 là **#58/#66**; #59/#67 là số ĐÔNG BANG đợt 249 (TBD — T9-249 chưa freeze) — parent quyết. T5 tự báo 0 vi phạm (gate chặn đúng 1 lần ghi 08:46:43Z).
- **P3-249** (49.768 B / `8b58e87a`): cửa S1/D1 xác nhận (xem §10); P3 tự thân 0 vi phạm; sampler v2 KHÔNG CHẠY (đợt thứ 2 liên tiếp) + flush 0/34; RMS=0 sạch cả 6 pass — chuỗi tính lại từ 1; N11b +1 điểm mới; drift TỆ HƠN (§10).
- **T9-249: CHƯA nộp LIMITS lúc T2 đóng cờ** (chỉ có DRAFT-LIMITS.md + `t9-249-pin207.out` + 3 file `*-248full.out`). Draft §6/§11 khớp phân tích ENOSPC/RAM-min của T2 (close-248 = 43 reconstructed trên #208; RAM-min cửa sổ đầy đủ 248: 376.140/405.284 so với frozen 525.748/533.580). T5-249 §7: verdict pin/E-247/B2/live-check trong draft KHỚP T5 từng số.
- **P1/P2/P4/T4/T8-249: CHƯA nộp LIMITS lúc T2 đóng cờ (~09:42Z).**

## §10. Quét DECODE/W1 độc lập + tự báo vi phạm

### 10.1. Cửa marker DECODE (chủ cửa P3 — P3-249 §13.1 xác nhận từng biên)

| Cửa | Mở (Z) | Đóng (Z) | Ghi chú |
|---|---|---|---|
| S1 (smoke) | 08:46:05 | 08:49:07 | smoke (#208), exit=0 |
| D1 (driver run 1) | 08:49:12 | 09:25:50 | long+a+b+c+d (#208), exit=0, 5/5 OK att1 |
| Khe G1 | 08:49:07 | 08:49:12 | 5 s, marker gỡ (không phải cửa) |

- **(A): marker DECODE đầu tiên 08:46:05Z (10m14s sau khi đợt mở 08:35:51Z)** — P3 KHÔNG mở DECODE trong 10 phút đầu đợt.

### 10.2. T2-249 tự thân

- Mọi lần ghi đều qua `gate249.require_clear()` ngay trước open(); gate-write-249.py giữ stdout trong bộ nhớ và chỉ ghi sau khi kiểm clear mới.
- 4 lần chạy bị gate ABORT sạch trong D1 (exit 2, 0 byte tới file scope), chạy lại sau khi cửa đóng: m56 run 1, eperm-sweep run 1, blind-gen run 1, hole-recheck run 1.
- **1 sự kiện file trong D1: `blind249-gen.log`, birth 08:45:48.492Z (TRƯỚC S1), mtime 09:04:46.592Z (trong D1).** Cơ chế: file này là stdout log (shell redirect) của blind-gen run 1; lần ghi cuối là chính dòng thông báo gate-abort của script khi script thoát lúc 09:04:46Z sau 15 lần chờ — các lần ghi được gate bảo vệ của script đều bị từ chối (outside/tmp/b1 chưa từng ghi, 0 byte). Mtime là tác dụng phụ của chính thông báo abort, không phải lần ghi dữ liệu. P3-249 §13.1 ghi nhận đây là sự kiện D1 duy nhất ngoài round249-p3 và KHÔNG gán số vi phạm (P3 chỉ ghi nhận sự kiện — T10/parent phán, tiền lệ 241–248). T2 báo cáo sự kiện trung thực và để T10/parent phán; T2 KHÔNG tự gán số F cho tác dụng phụ log của chính lần gate-abort của mình (đối chiếu F-249-T56-1: 5 lần ghi dữ liệu thực sau khi đã thấy PRESENT).
- Khe G1: `blind249-hidden_files.txt` birth 08:49:11.235Z (trong khe 5 s), mtime 09:34:20Z sau khi D1 đóng — khe, KHÔNG phải cửa, không vi phạm. `blind249-repo-1.txt` birth 08:46:03.321Z — 1,679 s TRƯỚC khi marker S1 lên 08:46:05Z, mtime 09:34:14Z sau khi D1 đóng — ngoài cả hai cửa.
- Mọi file T2 còn lại (m56-249.log 09:36:53Z, eperm-sweep249.log 09:31:48Z, evidence-check249.log 09:38:51Z, sessions-249.txt 09:37:23Z, sessions-rewalk248.txt 09:38:37Z, holerecheck249-all.txt copy 09:41Z) đều ghi sau GO D1 09:25:50Z, gate CLEAR.
- **T2 không gặp cửa W1 nào; T4-249 chưa nộp nên phạm vi W1 của T2 chỉ một phần cho tới khi T4 nộp — ghi rõ như T2-248 đã làm.**

### 10.3. Quét repo-1 độc lập (chỉ find)

- **0 file có mtime trong S1, 0 file trong D1. Repo-1: SẠCH** (khớp P3-249 §13.1).

### 10.4. Sự kiện do P3-249 §13.1 ghi nhận (T2 đối chiếu, không phải quét hidden_files của T2)

- **Cửa S1: 6 file ngoài round249-p3** — T8 `round249-t8/smoke/selfcheck-postboot-249t8-boot2f550321.txt`, birth+mtime 08:46:09Z; P2 `round249-p2/pan249c-results-crosscheck.json`, birth+mtime 08:46:18Z; T56 `round249-t56/prune-candidates.txt`, birth 08:48:47.122Z (mtime 09:31:27Z sau D1 đóng) + `prune-deleted.txt` + `prune-time.txt` + `stale249-check.txt`, birth+mtime 08:48:47.124/.124/.125Z — 4 file T56 trong S1, khớp tự báo F-249-T56-1 (5 lần ghi: 4 file mtime trong S1 + prune-candidates sinh trong S1).
- **Cửa D1: 1 sự kiện** — T2 `blind249-gen.log`, mtime 09:04:46Z (birth trước S1, xem §10.2).
- **Khe G1: 1 file** — T2 `blind249-hidden_files.txt`, birth 08:49:11.235Z, mtime sau D1 đóng — khe, không vi phạm.
- **Tổng trong 2 cửa: 7 sự kiện file riêng biệt** (T8×1, P2×1, T56×4, T2×1).
- P3 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm — T10/parent phán (tiền lệ 241–248). Lưu ý: 2 file chỉ lộ ra nhờ quét birth-time (T56 prune-candidates sinh S1, sửa sau D1; T2 blind249-gen.log sinh trước S1, sửa trong D1) — tiền lệ 247 (T8 planb, birth trong S1, mtime sau).

### 10.5. Tự báo vi phạm của các luồng khác (tới ~09:42Z)

- **T56-249: 1 vi phạm (F-249-T56-1, tự báo — DECODE S1).**
- **T5-249: 0 vi phạm** (gate chặn đúng 1 lần ghi 08:46:43Z).
- **P3-249: 0 vi phạm W1, 0 vi phạm DECODE (tự thân).**
- **T7-249: 0 vi phạm.**
- **T01-249: 0 vi phạm.**
- **P1/P2/P4/T4/T8/T9-249: chưa nộp cờ** — T10/parent đối chiếu sau.
- **Chuỗi DECODE: 81 → 82 nếu parent chấp nhận F-249-T56-1** (đề xuất của T56). Sự kiện log D1 của T2 (§10.2) KHÔNG tính vào chuỗi trừ khi parent phán là vi phạm.
- **W1: T2 không gặp cửa nào; T4-249 chưa nộp** — chuỗi 0-vi-phạm W1 do parent/T10 phán sau khi T4 nộp.

## §11. Verdict đề xuất + giao phẩm + nợ

- **Verdict đề xuất: CHẤP NHẬN.** Mọi mục của T2 đều đo thật: (m) #207 = 0 FINAL (đề xuất); ENOSPC #207 = UNDETERMINED FINAL (đề xuất); (m) #56 attempt 88 +0 (tổng GIỮ 222, CONDITIONAL); Blind #88 ĐÚNG; EPERM #164 sóng TẮT; Evidence #111 0/6; Hole #44 0 lỗ mới thật; CA #81 chưa phán được (run còn chạy).
- **Đề xuất cho parent ở §14.2-249:** (m) #207 = 0 (n GIỮ 105/122); ENOSPC #207 = UNDETERMINED (chuỗi 109 → 110, tập 54 → 55, liên tiếp 44 → 45); (m) #56 tổng GIỮ 222 CONDITIONAL; Blind #88 ĐÚNG; EPERM #164 sóng TẮT (lần 28); Evidence #111 0/6; Hole #44 0 lỗ mới thật; CA #81 → T7-250; F-249-T56-1 → chuỗi DECODE 81 → 82 nếu chấp nhận; sự kiện log D1 của T2 (§10.2) → T10/parent phán riêng.
- **Giao phẩm (3 cờ):** `docs/PHASE9_ROUND249_T2_LIMITS.md` + `.done` (0 byte) + `~/workspace/repo-1-push/paths-loop/phase9-round249-t2.txt` (NUL-delimited, chỉ file text trong repo-1).
- **Nợ còn lại:** (m) #208 FINAL → T2-250; CA #81 (run 22eb6192) → T7-250; Replay #208 + pin #208 → T5-250/T9-250; POSTBOOT #208 FAIL (đề xuất) → parent quyết; F-249-T56-1 → parent phán; sự kiện log D1 của T2 → T10/parent phán; P1/P2/P4/T4/T8/T9-249 chưa nộp cờ lúc T2 đóng — T10 chờ hoặc đóng thiếu cờ theo lệ; ENOSPC close-248 08:30Z thuộc T9-249, không phải T2; file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` — số phận vẫn chưa quyết (nợ đứng).

## §12. Kit + bằng chứng

- Kit: `hidden_files/round249-t2/` (adapt249.py; gate249.py; gate-write-249.py; blind249-gen/merged/sessions/content.py; witness249.py; sessions-rewalk248.py; eperm-probe249.py; eperm-sweep249.py; evidence-check249.py; hole-recheck249.py; m56-249.py + m56-249.log; write-limits249.py; blind249-b1.txt; blind249-{repo-1,hidden_files,outside,tmp}.txt (run 3); blind249-gen.log/gen2.log/gen3.log; blind249-merged.log; blind249-sessions.log; blind249-content.log; blind249-witness.log; sessions-rewalk248.log; eperm-sweep249.log; evidence-check249.log; hole-recheck249.log; holerecheck249-all.txt).
- Nguồn đọc: aggregate-248 (109.300 B / `a1ce72bd`); T2-248 LIMITS; T01/T7/T56/T5/P3-249 LIMITS (md5 xem §9); T9-249 DRAFT-LIMITS.md; driver.out T9-248 (md5 `094cd114`).
- **KHÔNG PUSH. KHÔNG release/tag. KHÔNG code giả/mock.**
