# PHASE9_ROUND211_T4_QUIET_LIMITS.md — T4 đợt 211 (yên #79 + live-check #30)

## §1. Verdict — KHÔNG ĐẠT: yên #79 có 0/2 lượt HỢP LỆ

- **Yên #79: 0/2 lượt hợp lệ.** Attempt1 (W1a, boot #146) tickCost median **88,0 ms** (n=411) — vượt cổng 60 ms (F-146-T4-1) VÀ LOP B VI PHẠM (B1+B2). Attempt2 (W1b) median **79,0 ms** (n=448) — vượt cổng VÀ LOP B VI PHẠM (B2). Không có lượt hợp lệ nào.
- **Chuỗi 0 lượt hợp lệ bắt đầu lại từ #79 (1 đợt).** Chuỗi 0 lượt #73→#77 đã đứt ở #78 (1 lượt hợp lệ, đợt 210); đợt 211 lại 0 lượt hợp lệ.
- **Boot đo THỰC TẾ là #146 (4e23a392), KHÔNG PHẢI #145 như brief gốc.** Boot #145 (516bec4f) chết ~02:29Z TRƯỚC khi đợt 211 mở 02:35:51Z (run 222 sched) — cùng mẫu đợt 210 (#144 chết trước khi có cửa nào mở). Cả 2 cửa đều chạy trên boot #146 (btime 02:28:57Z, epoch 1795919337; số hiệu #146 là ỨNG VIÊN — T01-211 survey, parent quyết).
- **Live-check #30: KHÔNG KẾT LUẬN ĐƯỢC từ phía T4** — T9-211 chưa đóng lúc T4 đóng (04:39Z); xem §5.
- **B2 #23: KHÔNG KẾT LUẬN ĐƯỢC từ phía T4** — cùng lý do; xem §5.
- **Attempt3 KHÔNG CHẠY:** poller chết lặng 04:26:24–04:27:09Z (F-211-T4-6) trước hạn cắt 04:30Z; gate không mở lại trước 04:39Z (load1 3,35/load5 2,74 lúc 04:35Z; apt-get replay của cell đang chạy) và không đủ giờ đóng an toàn trước hạn cờ ~05:00Z. Ngân sách dùng 2/3.
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `ccaf93b2` (không đổi cả đợt).

## §2. Hai attempt (boot 4e23a392)

| | attempt1 (W1a) | attempt2 (W1b) |
|---|---|---|
| Cửa (giờ NGOÀI, F-208-T10-12) | 03:29:38–03:33:35Z | 04:21:09–04:24:58Z |
| Inner-end (tham chiếu) | 03:33:27Z | 04:24:51Z |
| Probe | 20/20, exit 0 | 20/20, exit 0 |
| tickCost median | **88,0 ms** (n=411; p90 114,0; max 186; min 31; hậu flip+2000ms 88,0) | **79,0 ms** (n=448; p90 100,0; max 214; min 30; hậu flip+2000ms 78,0) |
| LOP B | **VI PHẠM** (B1+B2) | **VI PHẠM** (B2) |
| Sampler T4 | load1_max 6,31; RAM min 1725 MB; load5 cuối 2,54 | load1_max 6,06; RAM min 545 MB (88/108 mẫu RAM <1024); load5 cuối 2,49 |
| JSON | 2.288.667 B | 2.466.509 B |
| Kết quả | KHÔNG HỢP LỆ | KHÔNG HỢP LỆ |

- LOP B chi tiết: att1 B1 VI PHẠM (load5 cuối 2,54 > 2,5), B2 VI PHẠM (load1 max 6,31 > 4), B3/B4/B5 ĐẠT. Att2 B1 ĐẠT (load5 cuối 2,49 — sát ngưỡng), B2 VI PHẠM (load1 max 6,06), B3/B4/B5 ĐẠT. Cả 2 lượt đều nhiễm tải giữa cửa: att1 load1 mean theo pass tăng 0,60→6,11; att2 load1 mean 2,58→5,92.
- **Median cao KHÔNG giải thích được bằng tải trong lượt.** Perpass att1: median 82–96 ms phẳng trong khi load1 mean tăng 0,60→6,11 (r=-0,32); att2: median 69,5–83 ms phẳng trong khi load1 mean tăng 2,58→5,92 (r=-0,23). Att1 đã 86–94 ms ở pass 1–8 khi load1 mean chỉ 0,60–0,91 (tương đương tải yên đợt 210 att2: 57,0 ms). Tải giải thích LOP B vi phạm, không giải thích median 79–88 ms — có yếu tố khác làm chậm tick trên boot #146 (cache lạnh sau reboot? xem §6).
- Wallbands: att1 median theo band 88,0 ms (phẳng); att2 78,0–79,0 ms (phẳng).
- F6' ĐÓNG cả 2 lượt (skiplatest pixel-verified trên WebKit): att1 72 tick skippedLatest=1 hậu flip; att2 65 tick.

## §3. (c2) + P3' — cộng dồn GIỮ NGUYÊN 58 lượt (không có lượt hợp lệ mới)

- (c2) coverage: att1 **0 seq** (không có seq để kiểm); att2 **1/1 COVERED, seq [248]**.
- Per-attempt (chỉ quan sát — cả 2 attempt KHÔNG hợp lệ nên KHÔNG cộng dồn): att2 P1 YẾU 1/1 (p=0,3409; n=1 < 3); P3' stall-based ĐẠT 1/1 (seq 248, stall trước 4); P7 không tính (n<3). Att1: không có seq nên không tính P1/P3-A1/P3'/P7.
- **P3' cộng dồn — GIỮ 58 lượt:** P1 251/255, P2 246/246, P3-A1 215/255, P3' 213/227 occ = **152/155 distinct-seq**, P7 149/149. (Không đổi so với đợt 210 — không có attempt hợp lệ nào để cộng.)
- Sổ đề xuất: `round211-t4/distinct-seq-ledger-210-proposed-att2.json` (as_of 210, cum 152/155, occ 213/227) VẪN là cơ sở cho đợt 212 — sổ gốc `distinct-seq-ledger.json` (as-of-204, md5 290cd88c) KHÔNG sửa tại chỗ.
- Chuỗi median tickCost: n=53 ĐÃ XÁC MINH (không phải 58) — xem §4 / F-211-T4-2.

## §4. Chuỗi median + labellag/lag5

- **Chuỗi median ĐÃ XÁC MINH (F-211-T4-2, F-211-T4-3):** n=53 lượt, mean **47,8** ms, min 39,0, max 60,0, **0 lượt vượt 60**. Danh sách đầy đủ trong `round211-t4/median-chain-211.json` (quét file analyzer gốc round128–210; Rule R 46 lượt + P 7 lượt).
  - **F-211-T4-2 (mới):** chuỗi 58 lượt P3' KHÔNG tái dựng chính xác được từ file gốc — còn thiếu 5 lượt; nhiều tổ 5 khác nhau trong pool 17 attempt ứng viên đều vừa khoảng mean claim [47,8, 47,9]; chuỗi stats-file còn mâu thuẫn nội bộ ở 197–200. 53 là số lượt xác minh được duy nhất từ file gốc; 5 lượt còn lại là lịch sử chưa xác định, không tự điền.
  - **F-211-T4-3 (ĐÃ GIẢI):** ledger `per_round.median_ms` là median **HẬU FLIP**, không phải total (141: total 48,0 / flip 47,0 = ledger 47,0; 142: total 47,0 / flip 49,0 = ledger 49,0). Ledger xcheck: khớp 10/46, null/thiếu 34, lệch 2 (nay đã giải là hậu-flip).
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match **0 occ ≥5f cả 2 attempt** (att1 n=144/360, max 2f/3f; att2 n=130/398, max 4f). Chuỗi 0 occ GIỮ 0 (đề xuất — T2-211 xác nhận).
- **Lag5: 0 event cả 2 attempt** (0 occurrence; khác F-210-T4-5: att1 đợt 210 có 1 event, 8 occ, max +14f). Không có lag5 mới đợt 211.

## §5. B2 #23 + live-check #30 — T9-211 CHƯA ĐÓNG (F-211-T4-8)

- **F-211-T4-8 (mới):** T9-211 chưa đóng lúc T4 đóng (04:39Z) nên T4 KHÔNG trích số B2/live-check — xem LIMITS T9-211. Khác đợt 210: daemon T9-211 (sampler/b2watch/autotrigger-live, pid 37587/37594/37590) đã chạy từ ~02:29Z, còn sống lúc T4 đóng (pgrep 04:35Z thấy b2watch + t9-driver) — B2/live-check CÓ THỂ quan sát được đợt này, nhưng T4 không đo thay T9.
- Số liệu duy nhất cho B2 từ phía T4 là sampler T4 trong attempt (§2): att1 load1_max 6,31 / att2 6,06. Không có spike count để đối chiếu với T9-211.
- FIRE trong đợt: T4 không quan sát FIRE nào trong W1a/W1b (không có dòng trigger nào trong cửa từ phía T4 — autotrigger là của T9). Chuỗi birefnet xem T9-211.

## §6. GST / apt / postboot — boot #146 (đường vá theo dõi cùng T56)

- **Boot #146:** thư mục GST KHÔNG TỒN TẠI lúc kiểm (mẫu lặp lần thứ 4: #141, #144, #145, #146 đều mất GST lúc mới boot). T56-211 vá symlink → debroot; POSTBOOT_PASS #146 ghi **03:04:25Z** (poll=1, exit 0; dpkg 777 dòng; cache 108 .deb; lists 75; T4 kiểm độc lập exit 0 lúc 03:04:25Z).
- **T5-211 đã đóng 03:01Z** (repair #145 CÓ, replay #144/#145 không bao giờ chạy, repair #146 đang chạy lúc đó).
- node v24.22.1; `node_modules` trống (0 entry, từ 11/11) nhưng `npx vite` chạy được (VITE v6.4.5 ready) — như đợt 210.
- **RAM / balloon (quan sát):** RAM avail min 363 MB toàn phiên (poll #67 03:59:13Z); <1024 MB trong 26/98 poll lượt 2 + 2 poll <500 MB. Lúc 03:53Z `free -m`: total 7934 / used 7392 / avail 542 MB trong khi KHÔNG process nào RSS lớn (lớn nhất hatch daemon 376 MB) — phù hợp balloon phồng, không kết luận (T9-211 giữ chuỗi E-247). Balloon là lý do gate bị chặn bằng RAM trong 03:47–04:03Z dù tải đã xuống <2 (poll #67: load1 1,86/load5 1,98 nhưng RAM 368 MB).
- **apt-get replay của cell:** từ ~04:28Z, process os-intent replay chạy `apt-get update` (pid 802/823, `HATCH_OS_INTENT_*`) — hệ thống, không phải luồng đo; giữ load1 ~3,35 và apt=1 lúc 04:35Z, góp phần chặn gate attempt3.

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

- **Poll (stats-211.py, từ poll-t4.log gốc):** tổng 99 poll thật (1 test + 98 lượt 2).
  - Lượt 2 (boot #146, 03:05:21–04:26:24Z): 98 poll; RAM 363–3839 MB (≥1024: 70/98; 500–1023: 26/98; <500: 2/98); load1<2: 34/98; load5<2: 7/98; blockers>0: 1 poll (#5, 03:08:24Z — `vite build` pid 141160 của luồng khác, load1 5,73); apt>0: 0; gate0 T5=98; lock không=98; dpkg 777→777; chuỗi RAM<500 dài nhất 1 poll.
  - RAM toàn phiên: min 363, max 3839 MB; ≥1024: 71/99; <500: 2/99. Poll có load1<2 + load5<2 + RAM≥1024 đồng thời: **2/99** — đúng 2 lần mở cửa (#33 03:29:38Z, #96 04:21:09Z). RAM≥1024 lần cuối 04:26:24Z #98; RAM<1024 lần đầu 03:47:08Z #51 (978 MB).
  - Poller chết lặng sau poll #98 (04:26:24Z) — xem F-211-T4-6. Không có poll nào sau #98.
- **Chồng lấn mtime trong cửa (quét find, trừ round211-t4; giờ NGOÀI) + kiểm ps-before/after:**
  - W1a (03:29:38–03:33:35Z): **P3-211** 1 file (`probe-211-longA-normal-a.log` — longA normal-a đang chạy) + `node audio-probe-211.mjs` (pid 153107, của P3) tại biên ps; **T2-211** 1 file (`docs/PHASE9_ROUND211_T2_LIMITS.md` — T2 ghi LIMITS trong cửa). repo-1 ngoài file T2: 0 file.
  - W1b (04:21:09–04:24:58Z): hidden_files chỉ 1 file `vite-lock-v2.log` — dòng TICKET/ACQUIRED 04:21:09Z / RELEASED 04:24:57Z (hold 228 s, wait 0 s) là của CHÍNH T4 (khóa vite của attempt2), KHÔNG phải chồng lấn luồng khác. repo-1: 0 file. ps biên: T9 daemon (luôn chạy) + vite của chính attempt (port 5187).
  - `repo-1/W1-ACTIVE` không tồn tại sau đợt. `round211-*` khác: 0 file đổi trong cửa ngoài các file trên.
- **Phán vi phạm:** T4 ghi sự kiện, parent/T10 phán. Tiền lệ (p2)-209: P3 longA KHÔNG TÍNH VI PHẠM. T4 lưu ý: att1 (88,0 ms) chạy đúng lúc P3 longA + T2 ghi LIMITS trong W1a; att2 (79,0 ms) chạy lúc không có file luồng khác nào đổi trong W1b — nhưng median vẫn cao (xem §2: tải không giải thích được median).

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết duy nhất (theo đĩa lúc đo, kèm giờ):** aggregate-210 bản đọc **02:51Z** (53.294 B, md5 `bba8d36a`, §14.2 TRỐNG lúc đó) §14.1(r) + §13 + LIMITS T4-210. Mọi trích md5/(q) trong LIMITS này đều ghi rõ "theo đĩa lúc đo (kèm giờ)".
- **F-211-T4-1 (sóng viết lại thứ bảy, 02:46:43Z):** aggregate 206/207/208/209 bị lật về bản giả (0143f907/c64b5af8/9fb86d0e/83d41aeb); parent khôi phục bằng script viết mới, kiểm lại 03:04:45Z khớp toàn bộ bản thật (204 9e93a3cc, 205 ba445baa, 206 843864a9, 207 ff28ed36, 208 c9bf886d, 209 c188812b, 210 bba8d36a, GAP 33e3b0cb). T4 kiểm độc lập 03:06Z — khớp. Bản giả lưu tại `hidden_files/round211-wave7-0246Z/`.
- **F-211-T4-4 (sóng viết lại thứ tám + HOLD):** 03:07:32Z 206–209 lại bị lật về bản giả 0143f907-set; 03:10:18Z aggregate-210 bị viết lại thành **68.042 B, md5 `2da4739f`** — §14.2 ĐÃ ĐIỀN + §12 viết lại, mạo nhận "(parent viết trực tiếp, lượt handoff 09:44 +07, run 221 TIMEOUT)", đảo ngược lịch sử (md5 THẬT = 0143f907-set; 209 = ĐIỀN SẴN #23; parent-209 = 195). T4 kiểm độc lập **03:28:33Z**: 204 9e93a3cc, 205 ba445baa, 206 0143f907, 207 c64b5af8, 208 9fb86d0e, 209 83d41aeb, 210 2da4739f, GAP 33e3b0cb — khớp đĩa lúc 03:24Z theo điều phối. **§14.2-210 đã điền 03:10:18Z nhưng nguồn gốc CHƯA NGÃ NGŨ — T10-211 hòa giải (HOLD điều phối 03:24Z).** T4 KHÔNG chọn phe, KHÔNG "khôi phục" aggregate, KHÔNG sửa MEMORY.md/AGENTS.md. GAP §137 là BẢN THẬT, md5 33e3b0cb — KHÔNG "khôi phục" GAP.
- **F-211-T4-5 (lỗi hiển thị nhỏ — cùng lỗi F-210-T4-8):** windows-watcher ghi lặp tag ở dòng MỞ ("attempt1-attempt1-4e23a392") — tag đúng là "attempt1-4e23a392" / "attempt2-4e23a392" (đã sửa trong windows.md chi tiết; không sửa script watcher đang chạy).
- **F-211-T4-6 (mới — POLLER CHẾT LẶNG):** poller (nohup pid 123665, script pid 123668) chết trong khoảng **04:26:24–04:27:09Z** — log dừng ở poll #98 (04:26:24Z), KHÔNG có dòng exit nào (không "HET HAN CHO GATE MO LAI" exit 11, không "HET HAN CHO 04:30Z"), process mất hẳn (pgrep/ps 04:31–04:32Z không còn). Loại trừ: không OOM trong dmesg/journal; không lỗi unbound-variable trong `poll-t4.nohup.log` (script chỉ có `set -u`, không `set -e`; grep không thấy lỗi); không process D/Z; không reboot (boot vẫn 4e23a392). **Nguyên nhân chưa xác định.** Hệ quả: attempt3 không được chạy qua poller; poller chết TRƯỚC hạn cắt 04:30Z nên không kịp ghi dòng kết thúc. Ghi nhận để parent xem xét — có thể liên quan cơ chế dọn process nền của runtime (chỉ tiến trình của T4 chết; T56 replay-watch, T9 daemon vẫn sống).
- **F-211-T4-7 (mới — WATCHER CHẾT LẶNG):** windows-watcher-211.sh (pid 120921) chết trong cùng cửa sổ ~04:27:30Z (windows.md mtime cuối 04:27:30Z; pgrep 04:35Z không còn; watcher phải thoát sau 05:00Z hoặc đủ 3 cửa — mới 2 cửa). Cùng cửa sổ với poller → nghi chung nguyên nhân, chưa xác định. W1b vẫn ghi đủ nhờ chain-t4.log (dòng W1-ACTIVE create/delete do run-attempt ghi) + attempt-done + poll log.
- **F-211-T4-2 / F-211-T4-3:** xem §4 (chuỗi median 53 vs 58; ledger hậu-flip).
- **F-211-T4-8:** xem §5 (T9-211 chưa đóng).
- **Hệ quả cho T10/parent:**
  - (a) Yên #79 0/2 hợp lệ — chuỗi 0 lượt hợp lệ bắt đầu lại từ #79 (1 đợt). T2-211 phân loại FINAL (m) #145 + #146 theo (r)-210; lưu ý #145 có 0 cửa / 0 attempt (chết trước khi đo), #146 là boot đo thực tế.
  - (b) P3' GIỮ 58 lượt theo §3; sổ distinct-seq đề xuất att2-đợt-210 vẫn là cơ sở đợt 212.
  - (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất).
  - (d) T9-211 cần xác nhận B2 #23 + live-check #30 + chuỗi birefnet.
  - (e) Poller + watcher T4 chết lặng cùng lúc ~04:26–04:27Z (F-211-T4-6/-7) — parent xem xét liệu cơ chế dọn process nền có ảnh hưởng các luồng khác dùng nohup dài hay không; T4 đã đóng bằng số liệu trên đĩa, không chạy lại poller (gate không mở lại + không đủ giờ trước hạn cờ).
  - (f) Median 79–88 ms trên boot #146 KHÔNG giải thích được bằng tải trong lượt (§2) — parent/T10 xem xét liệu đây có phải đặc tính boot mới (cache lạnh) hay nhiễu từ các luồng khác ngoài tầm đo của sampler T4.
- **Script đã stage (md5 khớp bản làm việc trong round211-t4):** `apps/web/scripts/poll-wait-t4-211.sh`, `run-attempt-211.sh`, `run-analyzers-211.sh`, `distinct-seq-211.py`. `stats-211.py`, `median-chain-211.json`, `build-median-chain-211.py` KHÔNG stage — file làm việc trong `hidden_files/round211-t4/` (median-chain-211.json là danh sách đầy đủ 53 median đã xác minh, xem §4). Không stage lại probe/inner/check-classb/b.json (byte-identical với đợt 210 hoặc không đổi). File paths xem `paths-loop/phase9-round211-t4-quiet.txt`.

## Phụ lục A — số liệu poll (stats-211.py)

- Instance 1-test (POLL_TEST=1): 1 poll, 03:05:05Z, boot 4e23a392; RAM 2292 MB; load1<2 1/1, load5<2 0/1; gate0 T5=1.
- Instance 2: 98 poll, 03:05:21–04:26:24Z, boot 4e23a392; RAM min 363 max 3839, ≥1024 70/98, 500–1023 26/98, <500 2/98; load1<2 34/98, load5<2 7/98, blockers>0 1, apt>0 0; gate0 T5=98; lock không=98; dpkg 777→777; chuỗi RAM<500 dài nhất 1 poll.
- Tổng poll thật: 99; RAM min 363 max 3839; ≥1024 71/99; <500 2/99. Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 2/99 (#33 03:29:38Z, #96 04:21:09Z).
