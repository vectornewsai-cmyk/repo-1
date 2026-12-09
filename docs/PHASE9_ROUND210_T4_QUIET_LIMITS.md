# PHASE9_ROUND210_T4_QUIET_LIMITS.md — T4 đợt 210 (yên #78 + live-check #29)

## §1. Verdict — CHẤP NHẬN: yên #78 có 1/2 lượt HỢP LỆ (attempt2)

- **Yên #78: 1/2 lượt hợp lệ.** Attempt2 (W1b, boot #145) tickCost median **57,0 ms ≤ 60** (cổng F-146-T4-1) → HỢP LỆ. Attempt1 (W1a) median 61,0 ms — vượt cổng 1,0 ms → KHÔNG HỢP LỆ.
- **Chuỗi 0 lượt hợp lệ #73→#77 (5 đợt) ĐỨT.** Đợt 210 là đợt đầu tiên có lượt hợp lệ kể từ #72. Đây là lần đầu T4 thoát poller sớm sau attempt2 (đúng thiết kế: thoát khi có lượt hợp lệ; ngân sách dùng 2/3).
- **Boot đo THỰC TẾ là #145 (516bec4f), KHÔNG PHẢI #144 như brief.** Boot #144 (4726fa6a) chết ~00:26Z 29/11 (reboot giữa đợt) TRƯỚC KHI có cửa nào mở — 15 poll trên #144, load không xuống dưới 2 lần nào. Cả 2 cửa đều chạy trên boot #145 (btime 00:25:32Z, epoch 1795911932; số hiệu #145 là ỨNG VIÊN — T01-210 survey, parent quyết (e)-209).
- **Live-check #29: KHÔNG ĐẠT** — không quan sát được FIRE trong cửa (autotrigger-live chết theo reboot; xem §5).
- **B2 #22: KHÔNG ĐO ĐƯỢC** số liệu b2watch (daemon T9 chết theo reboot, chưa chạy lại trong cả 2 cửa; xem §5).
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `ccaf93b2` (không đổi cả đợt).

## §2. Hai attempt (boot 516bec4f)

| | attempt1 (W1a) | attempt2 (W1b) |
|---|---|---|
| Cửa (giờ NGOÀI, F-208-T10-12) | 00:45:46–00:49:21Z | 00:50:27–00:53:59Z |
| Inner-end (tham chiếu) | 00:49:15Z | 00:53:53Z |
| Probe | 20/20, exit 0 | 20/20, exit 0 |
| tickCost median | **61,0 ms** (n=509; p90 88,0; max 131; min 29; hậu flip+2000ms 61,0) | **57,0 ms** (n=570; p90 85,0; max 195; min 28; hậu flip 58,0) |
| LOP B | ĐẠT 5/5 | ĐẠT 5/5 |
| Sampler T4 | load1_max 3,74; RAM min 1222 MB; load5 cuối 2,09 | load1_max 1,32; RAM min 1524 MB; load5 cuối 1,32 |
| JSON | 2.895.792 B | 3.181.576 B |
| Kết quả | KHÔNG HỢP LỆ (vượt cổng 1,0 ms) | **HỢP LỆ** |

- Attempt1 chạy dưới tải ~3,5 (perpass load1 mean 2,73–3,58, đa số pass ~3,4–3,5) — P3 longA + T2 evidence + T56 postboot cùng hoạt động trong W1a (xem §7). Attempt2 chạy dưới tải ~0,8 (perpass load1 mean 0,74–1,18, đa số pass ~0,74–0,93) — yên thật. Chênh lệch tải giữa 2 lượt giải thích 61,0 so với 57,0 (tương quan trong-lượt r ≈ 0,07–0,08, không kết luận nhân quả từ 1 lượt).
- Perpass pass 20: att1 median 58,0 ms (load1 mean 3,50); att2 median 62,0 ms (load1 mean 1,18) — pass cuối att2 cao hơn median chung nhưng không đổi verdict.
- Wallbands: att1 median theo band 56,0–65,5 ms (band cuối 32–62k cao: 65,5/65,0); att2 54,0–58,0 ms (phẳng).
- F6' ĐÓNG cả 2 lượt (skiplatest pixel-verified trên WebKit): att1 57 tick skippedLatest=1 hậu flip; att2 82 tick.

## §3. (c2) + P3' — cộng dồn LÊN 58 lượt (lần đầu kể từ đợt 204)

- (c2) coverage 2/2 cả 2 attempt. **Attempt2 (HỢP LỆ) seq [212, 339]** — ĐẾM. Attempt1 (KHÔNG HỢP LỆ) seq [171, 249] — chỉ quan sát, KHÔNG cộng dồn.
- Per-attempt (attempt2, lượt hợp lệ): P1 YẾU 2/2 (p=0,0276); P1 signed 2/2 (p=0,0248); P3-A1 YẾU 2/2 (p=0,0788; n=2 < 4 → CHƯA KẾT LUẬN theo DEF §5); P3' ĐẠT 2/2 (stall trước 5, 7); P7 ĐÚNG (0 entry trễ ≥+1f; đối chứng 0/422 entry).
- Attempt1 (quan sát): P1 YẾU 2/2 (p=0,0354); P3-A1 YẾU 2/2 (p=0,0599); P3' ĐẠT 2/2 (stall 3, 7); P7 ĐÚNG (0/363).
- **P3' cộng dồn — 58 lượt:** P1 251/255, P2 246/246, P3-A1 215/255, P3' 213/227 occ = **152/155 distinct-seq**, P7 149/149. (Từ 57 lượt: P1 249/253, P2 244/244, P3-A1 213/253, P3' 211/225 occ = 151/154, P7 147/147; cộng attempt2 +2/+2 mỗi thước, distinct +1 — seq 339 MỚI, seq 212 đã thấy.)
- Sổ đề xuất: `round210-t4/distinct-seq-ledger-210-proposed-att2.json` (as_of 210, valid_rounds_p3 46, cum_after [152, 155], cum_occ_after [213, 227]). Sổ gốc `distinct-seq-ledger.json` (as-of-204, md5 290cd88c) KHÔNG sửa tại chỗ — T4-211 dùng bản đề xuất làm cơ sở. Bản đề xuất cho attempt1 (`-att1-OBS.json`) chỉ là quan sát, KHÔNG thăng cấp.
- Chuỗi median tickCost 58 lượt: n=58, mean **≈47,8–47,9** (xem F-210-T4-6 — khoảng do làm tròn), min 39,0, max 60,0, **0 lượt vượt 60**.

## §4. Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất) + F-210-T4-5

- Labellag.py (b) unique-match **0 occ ≥5f cả 2 attempt** (att1 n=114, max 4f; att2 n=164, max 4f). Chuỗi 0 occ GIỮ 0 (đề xuất — T2-210 xác nhận).
- **NHƯNG lag5.py att1 có 1 event lag ≥+5f: 8 occurrence, lag max +14f** (M=[33], tBlend 81565–81951, 386 ms, presented 21→32, label 19→26) — **F-210-T4-5 (mới)**. Đây là event lag5 thứ 2 kể từ ít nhất #74 (sau F-209-T4-3: att3 đợt 209, 2 occ, max +9f). Att2 lag5: 0 occurrence.
- Event trùng (c2) seq 171 và 249 (cả 2 seq (c2) của att1) — cùng mẫu như F-209-T4-3 (event trùng (c2) seq). Att1 chạy dưới tải ~3,5 trong W1a (P3/T2/T56 chồng lấn — §7); att2 yên thật, 0 occ.
- Phương pháp (nhắc lại từ 209): lag5 đo lag theo frame pixel-thật (M), labellag (a) đo theo frame khớp gần nhất (có thể là chính label khi alias) nên hai analyzer khác nhau khi strip mơ hồ — ghi rõ cả hai số, không gộp.

## §5. B2 #22 + live-check #29 — KHÔNG CÓ SỐ LIỆU T9 TRONG CỬA (F-210-T4-7)

- **F-210-T4-7 (mới):** sampler.sh, b2watch.sh, sampler-autotrigger.py của T9-210 CHẾT theo reboot ~00:26Z và CHƯA chạy lại trong cả 2 cửa. T9-210 chạy lại cả 3 lúc **01:04Z** (pid 18576/18577/18578) — SAU khi W1b đóng (00:53:59Z). Hệ quả:
  - **B2 #22: KHÔNG ĐO ĐƯỢC số liệu b2watch** (spike count theo cadence 2 s). `b2-spikes.log` đóng băng 00:26Z (83.000 B); `ram-sampler.log` đóng băng 00:25:57Z. Số liệu duy nhất cho B2 là sampler T4 trong attempt: att1 load1_max 3,74 / att2 1,32 (xem §2). Không có spike count để đối chiếu với T9-210.
  - **Live-check #29: KHÔNG ĐẠT — không quan sát được FIRE trong cửa** (autotrigger chết cả 2 cửa; không có dòng trigger nào trong W1a/W1b).
- FIRE duy nhất của đợt: **00:18:56Z trên boot #144** (NGOÀI cửa, trước reboot; avail 6.496.468 kB, consec=2) — trigger hoạt động trên #144, nhưng payload birefnet **chết rc=-9 lúc 00:22:07Z** (bị SIGKILL, trước reboot — nguyên nhân do T9-210 chẩn đoán, F-209-T9-4). Birefnet vẫn 0 lần thành công (đợt 209: lần thứ 61; FIRE này là lần chết tiếp theo — T9-210 giữ chuỗi số).
- Autotrigger sau khi chạy lại (01:04:16Z trở đi, boot 516bec4f): trigger=watch, consec=0, load1 0,39–1,25 — không FIRE nào sau reboot (kiểm tới 01:10Z).

## §6. GST / apt / postboot — #144 và #145 (đường vá theo dõi cùng T56)

- **Boot #144:** thư mục GST KHÔNG TỒN TẠI lúc T4 kiểm đầu 23:59Z (giống #141 lúc mới); T56-210 vá symlink → debroot (269 file .so) ~00:02Z. Apt replay 11 package thiếu lúc 00:09Z, xong trước 00:15Z (dpkg 777 dòng). POSTBOOT_PASS #144 ghi 00:15:15Z (poll=1, exit 0; cache 108 .deb; lists 75).
- **Boot #145:** thư mục GST lại KHÔNG TỒN TẠI lúc kiểm 00:27Z (mẫu lặp lần thứ 3: #141, #144, #145 đều mất GST lúc mới boot). T56-210 vá symlink lại 00:40Z; apt-get cài lại (dpkg.log 2 → 777 dòng; apt=1 trong 5 poll). POSTBOOT_PASS #145 ghi **00:44:38Z** (poll=1, exit 0; cache 108 .deb; lists 75; cờ cũ #144 lưu thành POSTBOOT_PASS-4726fa6a).
- Gate0 trên #145: khong-dat 19/23 poll lượt 2 (check-only FAIL — libs thiếu) rồi T5 PASS từ poll #20 (00:45:01Z). Cửa đầu mở ngay poll #21 (00:45:46Z) khi gate0 + gateA cùng đủ.

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

- **Poll (stats-210.py, từ poll-t4.log gốc):** tổng 39 poll thật (1 test + 15 lượt 1 + 23 lượt 2).
  - Lượt 1 (boot #144, 00:15:20–00:26:00Z): 15 poll; RAM 2752–6487 MB (≥1024: 15/15); load1<2: **0/15**, load5<2: 0/15 — tải không xuống dưới 2 lần nào (load1 3,51–15,55; load5 6,13–10,79); gate0 T5=15; dpkg 777→777.
  - Lượt 2 (boot #145, 00:30:41–00:50:27Z): 23 poll; RAM 749–2663 MB (≥1024: 21/23; 2 poll 500–1023); load1<2: 17/23; load5<2: 19/23; gate0 T5=4, khong-dat=19; apt>0: 5 poll; dpkg 2→777.
  - RAM toàn phiên: min 749, max 6487 MB; ≥1024: 37/39; <500: 0/39. Poll có load1<2 + load5<2 + RAM≥1024 đồng thời: 14/39 — 12 poll chỉ bị gate0 chặn (chờ T56 repair #145), 2 poll mở cửa (#21, #23).
  - Poller lượt 1 chết theo reboot (log đóng băng ở #15, 00:26:00Z — kiểm lại 00:30:03Z không đổi); poller KHỞI ĐỘNG LẠI 00:30:41Z, deadline 01:30Z giữ nguyên. Số poll trùng giữa 2 lượt (#1–#15 lượt 1 + #1–#23 lượt 2) — stats nhóm theo boot nên không nhầm.
- **Chồng lấn mtime trong cửa (quét find, trừ round210-t4; giờ NGOÀI):**
  - W1a (00:45:46–00:49:21Z): **P3-210** 5 file (driver-normals.log, longA210-normal-clusters.json, probe-210-longA-normal-d.log, analyze210-normal-d.out, longA210-normal-d-dive.log — longA normal-d đang chạy); **T56-210** 1 file (t56-postboot-independent-516bec4f.log); **T2-210** 8 file (hole-recheck210.log, evidence-check210*.log/txt, holerecheck-all.txt, find-stderr.txt).
  - W1b (00:50:27–00:53:59Z): **P3-210** 9 file (suite210/reverseAudio*.test.log ×6, r2p210.py, r2p210.out, suite210-rerun.log).
  - repo-1/hidden_files: 0 file cả 2 cửa. vite-lock-v2.log: chỉ có dòng của T4 trong cửa (TICKET/ACQUIRED/RELEASED, hold 215 s / 212 s; wait 0 s). round209-*: 0 file đổi trong cửa. T8-210: 0 file trong cửa (T8 idle — chờ T4 xong + GATE-FOUND trên #144, xem §8).
  - ps-before/after cả 2 attempt: **0 chrome / 0 longA** tại biên cửa (P3 chạy giữa cửa nhưng không thấy Chrome lúc lấy mẫu ps).
- **Phán vi phạm:** T4 ghi sự kiện, parent/T10 phán. Tiền lệ (p2)-209: P3 longA KHÔNG TÍNH VI PHẠM. T4 lưu ý: att1 (61,0 ms, không hợp lệ) chạy đúng lúc P3/T2/T56 cùng ghi file trong W1a dưới tải ~3,5; att2 (57,0 ms, hợp lệ) chạy lúc chỉ P3 suite chạy, tải ~0,8.

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết duy nhất:** aggregate 209 THẬT — bản lưu `round209-fabricated-2354Z/aggregate-209-prefilled.md` (49.998 B, md5 1e180efc; T4 kiểm live 23:59:20Z 28/11 khớp brief; (q) parent-209 = 190, SẠCH lần thứ mười ba, tổng điền sẵn GIỮ 21; 206 = ĐIỀN SẴN #21; 207 = SẠCH #11; 208 = SẠCH #12).
- **F-210-T4-2 (ghi nhận từ lúc chuẩn bị):** live 206/207/208 bị viết lại 23:45:31Z thành bản đảo ngược (0143f907/c64b5af8/9fb86d0e), rồi ĐƯỢC KHÔI PHỤC 00:04:07Z về bản thật (843864a9/ff28ed36/c9bf886d); live 209 bị viết lại 00:02:28Z (57.176 B, 22c10da1, chèn (q)=195 + đoạn đảo ngược (k)/(p1)/(p2)) và 00:04:26Z (58.729 B, 83d41aeb); live 209 hiện tại 52.893 B, md5 7285d2c3 = bản thật + đoạn "ĐÍNH CHÍNH SAU KHI ĐÓNG" của parent. T4 KHÔNG trích các bản viết lại; dùng bản thật 49.998 B làm nguồn quyết. **MEMORY.md hiện vẫn giữ bản tường thuật GIẢ** (206 "SẠCH #11 / tổng 20", 207/208 "điền sẵn", 209 "(q)=195 / tổng 23") — T4 KHÔNG sửa MEMORY.md (giao memory system/main agent xử lý); chỉ ghi nhận để parent/T10 đối chiếu.
- **F-210-T4-2 (bổ sung sau khi T4 đóng — kiểm đĩa 01:23–01:24Z):** sau lần kiểm cuối của T4 (00:15Z, live 209 = 52.893 B, 7285d2c3), aggregate tiếp tục bị viết lại: **sóng thứ tư 00:27:42Z** (206/207/208/209 lại thành bản giả; file bị đặt chỉ-đọc mode 444; toàn bộ `/tmp/p209z-*` và `/tmp/qq209-*` bị xóa) — parent khôi phục lần 4 lúc 00:31:58Z; **sóng thứ năm ~01:04Z** (aggregate 209 bị XÓA khỏi đĩa) — parent khôi phục bằng cp từ bản sao đã xác minh. Parent cũng sửa **2 lỗi của chính mình trong §14.2-209 (~00:32Z):** (1) danh sách sạch ghi nhầm 14 mục gồm cả 206 — đúng là **13 mục (179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 207, 208, 209), 206 là điền sẵn #21** (bản 49.998 B mâu thuẫn nội bộ: vừa liệt 206 trong danh sách sạch, vừa ghi 206 = điền sẵn #21 — T4 dùng vế sau, khớp brief); (2) câu "83d41aeb chưa từng nằm trên đĩa" là SAI — nó từng nằm trên đĩa do kẻ mạo danh đặt (00:04:26Z, 00:22:48Z...). **Md5 hiện tại do T4 tự kiểm 01:23Z:** 204 9e93a3cc, 205 ba445baa, 206 843864a9, 207 ff28ed36, 208 c9bf886d, **209 c188812b (54.493 B)**; GAP 33e3b0cb (T4 tự kiểm 01:24Z) — khớp danh sách parent 01:04:29Z. (q)=190, SẠCH #13, tổng điền sẵn 21 KHÔNG ĐỔI sau các đính chính; các quyết (a)–(r) T4 dùng làm nguồn KHÔNG bị ảnh hưởng.
- **F-210-T4-1:** `stats-209.py` dòng 90–91 in CỨNG tally stale "56 lượt" — đã sửa trong stats-210.py thành tally đúng 57 lượt theo (m)-209. **Lưu ý cho T4-211:** stats-210.py dòng 90–91 vẫn in CỨNG tally 57 lượt — phải cập nhật thành tally 58 lượt ở §3 trên khi copy (P1 251/255, P2 246/246, P3-A1 215/255, P3' 213/227 occ = 152/155, P7 149/149).
- **F-210-T4-3:** preflight lần 1 dùng bản copy sai `W=round209-t4` → ghi 12 file `.pyc` mới + 1 file stray vào `round209-t4/` đã đóng; đã sửa W= + 3 lỗi anchor khác và XÓA file stray 00:13:58Z. Chỉ còn các file `.pyc` (cùng nội dung, khác mtime) trong `round209-t4/__pycache__` — ghi nhận, không xóa.
- **F-210-T4-4 (mới — REBOOT giữa đợt):** boot #144 chết ~00:26Z; poller lượt 1 + watcher + T9 daemon + T56 watcher chết theo. Poller T4 khởi động lại 00:30:41Z trên boot mới (ngân sách attempt 0/3 giữ nguyên — chưa có attempt-done nào). Chênh ~28 s giữa btime mới (00:25:32Z) và poll #15 (00:26:00Z, boot #144) — sai số đồng hồ lúc reboot, ghi nhận.
- **F-210-T4-5 (mới):** lag5 event att1 — 8 occ, max +14f (xem §4).
- **F-210-T4-6 (mới):** chuỗi median tickCost chỉ lưu tóm tắt làm tròn (mean 47,7, n=57) trong stats-*.py — KHÔNG lưu danh sách 57 median nên mean mới (58 lượt) chỉ xác định được trong khoảng 47,8–47,9. T4-211 nên lưu danh sách đầy đủ (ví dụ `median-chain-211.json`) để cộng dồn chính xác.
- **F-210-T4-7 (mới):** T9 daemon chưa chạy lại trong cửa (xem §5).
- **F-210-T4-8 (mới, lỗi hiển thị nhỏ):** windows-watcher ghi lặp tag ở dòng MỞ ("attempt1-attempt1-516bec4f") — tag đúng là "attempt1-516bec4f" / "attempt2-516bec4f" (đã sửa trong windows.md chi tiết).
- **Hệ quả cho T10/parent:**
  - (a) Yên #78 CÓ lượt hợp lệ đầu tiên kể từ #72 — chuỗi 0 lượt #73→#77 đứt. T2-210 phân loại FINAL (m) #143 + #144 + (m) #56 time 52 theo (r)-209; lưu ý #144 có 0 cửa / 0 attempt (chết trước khi đo), #145 là boot đo thực tế.
  - (b) T8-210 chờ GATE-FOUND mới trên boot #144 (luật F-207-T8-4) — boot này ĐÃ CHẾT; T8 chưa chạy gì trong đợt 210 (0 file trong cửa; dir repo-1/hidden_files/round210-t8/ đổi lần cuối 00:09Z). Cần quyết T10/parent: T8 chạy bù trên #145 hay hoãn sang đợt 211.
  - (c) T9-210 cần xác nhận B2 #22 (không có số liệu b2watch) + live-check #29 (không quan sát được) + chuỗi birefnet (FIRE 00:18:56Z chết rc=-9).
  - (d) Đề xuất parent chấp nhận: (m) P3' 58 lượt theo §3; sổ distinct-seq đề xuất att2 làm cơ sở đợt 211; labellag (b) chuỗi 0 occ GIỮ 0.
- **Script đã stage (md5 khớp bản làm việc trong round210-t4):** `apps/web/scripts/poll-wait-t4-210.sh`, `run-attempt-210.sh`, `run-analyzers-210.sh`, `distinct-seq-210.py`. Không stage lại probe/inner/check-classb/b.json/stats (byte-identical với đợt 209 hoặc không đổi). File paths xem `paths-loop/phase9-round210-t4-quiet.txt`.

## Phụ lục A — số liệu poll (stats-210.py)

- Instance 2 (lượt 1, #144): 15 poll, RAM min 2752 max 6487, load1<2 0/15, load5<2 0/15, gate0 T5=15, lock không=15, dpkg 777→777, chuỗi RAM<500 dài nhất 0.
- Instance 3 (lượt 2, #145): 23 poll, RAM min 749 max 2663, ≥1024 21/23, load1<2 17/23, load5<2 19/23, gate0 T5=4 / khong-dat=19, lock không=23, dpkg 2→777, apt>0 5 poll, chuỗi RAM<500 dài nhất 0.
- Tổng poll thật: 39; RAM min 749 max 6487; ≥1024 37/39; <500 0/39.
