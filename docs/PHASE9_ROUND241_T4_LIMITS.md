# PHASE9_ROUND241_T4_LIMITS.md — T4-241 (đo yên #106 + sổ đề xuất)

- Đợt: 241 (đợt thứ 49 thực chạy theo hướng mới — Editing Core, Audio Mixer tiếp nối)
- Luồng: T4 (đo yên #106 + sổ đề xuất)
- Boot lúc mở đợt: #193; boot lúc đo: #193 (không reboot trong lúc đo); btime 1796513794 = 23:36:34Z 05/12, boot_id `08813499-8b50-4d93-9c66-53719ca7cbf2` (T4 xác minh trực tiếp từ /proc lúc mở đợt, lúc mở poller và lúc đóng). Reboot #192→#193 lúc 23:36:34Z, TRƯỚC khi đợt mở, KHÔNG lên kế hoạch, lần thứ 12 liên tiếp. Boot #193 sống 6.819 s lúc poller thoát (23:36:34Z → 01:30:13Z). **Reboot #193→#194 lúc 01:37:48Z (btime 1796521068, boot_id `de6cc120-…`), SAU khi poller thoát, GIỮA hậu xử lý** (xem F-241-T4-20) — #193 sống tổng 7.274 s; reboot lần thứ 13 liên tiếp, KHÔNG lên kế hoạch.
- Hạn cứng: 02:35:51Z 06/12/2026 (epoch 1796522151); hạn cờ ~02:00Z; poller cắt 01:30Z (đúng lệ 240: cắt trước hạn cứng 1h05m). LIMITS này soạn xong TRƯỚC, kiểm gate CLEAR 01:35:30Z rồi ghi ngay (bài học F-235-T4-13/F-236-T4-13); mọi lần ghi hậu xử lý đều có kiểm gate CLEAR riêng trước mỗi lần ghi (xem F-241-T4-14). Mtime file là giờ ghi thật của bản này; T4 KHÔNG ghi số mtime vào nội dung file.
- Mốc đợt 240 (parent ĐÓNG, aggregate 85.735 B / `f22e49f2`, 17 bullet (a)–(q) — parent đóng TRONG LÚC T4-241 đang poll, xem F-241-T4-15): yên #105 1/1 ĐẠT; **P3' 66 → 67; median n 61 → 62, mean 48,1393 → 48,1694; chuỗi 0-valid 1 → 0**; sổ đề xuất 192/195 distinct, occ 285/304 — **CHƯA THĂNG CẤP** (parent (l)-240); labellag (b) + lag5 chuỗi 0 GIỮ 0; DECODE chuỗi 41 → 44; W1 chuỗi GIỮ 0; đợt sạch #24; tổng điền sẵn GIỮ 38; (q) parent-240 = 15. Các số nền T4-241 dùng dưới đây đều theo §14.2-240 bản parent thật (đã kiểm lại trên đĩa lúc 00:40Z: agg-240 85.735 B / `f22e49f2`).

## §1. Verdict — Yên #106: 0/3 attempt — KHÔNG ĐẠT (gate không bao giờ mở)

- **F-241-T4-1: Yên #106 0/3 — KHÔNG ĐẠT, 0 attempt.** Poller chạy 138 poll (23:46:09Z–01:30:13Z), thoát exit 5 lúc 01:30:13Z vì hết hạn cắt 01:30Z mà gate không mở lần nào. Không attempt nào chạy, không lượt hợp lệ nào. **P3' GIỮ 67; median n GIỮ 62, mean GIỮ 48,1694; gap GIỮ 5; chuỗi 0-valid 0 → 1** (đề xuất, parent quyết — không có lượt hợp lệ nên chuỗi tăng, tiền lệ đợt 237: 0 lượt hợp lệ → chuỗi 0 → 1).
- Sổ đề xuất: **192/195 distinct, occ 285/304 — GIỮ NGUYÊN, CHƯA THĂNG CẤP** (parent (l)-240 đã quyết; đợt này không có attempt nên không có seq mới để cộng; xem §3).
- Labellag (b) + lag5: không có attempt → không có dữ liệu; cả hai chuỗi 0 GIỮ 0 (xem §4).
- **F-241-T4-5: P1 / P3-A1 / P7 — KHÔNG CÓ DỮ LIỆU** (0 attempt; không tính, không phán).
- **F-241-T4-13: DECODE — 0 vi phạm.** 1 cửa DECODE quan sát trong phiên poll (#1 23:48:24–00:27:34Z ~2.350 s); mọi lần ghi của T4 đều ngoài cửa (xem §7.3).
- **F-241-T4-14: 1 caveat về kiểm gate ở bước setup + 0 lần thiếu kiểm sau đó** (xem §7.3 — setup ban đầu chỉ có 1 lần kiểm tay thay vì kiểm gate241.sh riêng từng lần ghi; mọi lần ghi sau đó đều có kiểm riêng).
- **F-241-T4-15: GAP + agg-240 đổi TRONG LÚC T4 poll** (GAP 00:49:45Z, +14.930 B — công việc T01-241; agg-240 00:36:56Z, 57.457 → 85.735 B — parent đóng đợt 240; xem §7.3).
- **F-241-T4-16: preview.tsx đổi md5 giữa đợt (cụm nested, P1-241).** 4ee77197 → db710dee lúc 00:35:53Z, ổn định từ đó; cây (tree) KHÔNG ĐẠT từ poll #67 trở đi — 1 trong 2 chốt chặn cứng khiến gate không mở (cùng gate0, xem F-241-T4-7).
- **F-241-T4-17: Mốc gỡ marker DECODE 00:36:40Z trong AGENTS.md KHÔNG khớp bằng chứng trực tiếp** (driver-241.log ghi gỡ 00:26:51Z; poll #55 flag=1 00:26:49Z, poll #56 flag=0 00:27:34Z — xem §7.3; để parent/T10 xác minh).
- **F-241-T4-18: T56-241 KHÔNG sửa cell trong đợt này** (không repair, không cờ POSTBOOT_PASS — xem §6; T4 KHÔNG tự chạy --repair, tiền lệ F-197-T4-2). **Đính chính:** T56-241 ĐÃ viết `POSTBOOT_FAIL` cho #193 lúc 01:28:23Z (trong lúc T4 poll, 2 phút trước khi poller thoát) — LIMITS bản đầu ghi "không có POSTBOOT_FAIL lúc T4 đóng" là SAI (T4 không kiểm lại thư mục round241-t56/ sau 00:53Z); xem F-241-T4-20.
- **F-241-T4-20: Reboot #193→#194 giữa hậu xử lý + POSTBOOT #193 = FAIL (T56 verdict).** Reboot lúc **01:37:48Z** (btime 1796521068, boot_id `de6cc120-…`), SAU khi poller thoát 01:30:13Z và SAU khi chạy xong stats/median-chain/spike (01:32:53–01:33:34Z), TRONG LÚC ghi LIMITS này (gate check 01:35:30Z trên #193; phát hiện boot đổi lúc 01:41:48Z khi ghi paths file); #193 sống tổng **7.274 s**; reboot lần thứ **13 liên tiếp**, KHÔNG lên kế hoạch. Không mất số đo nào (mọi file đo đã đóng trước reboot; LIMITS này kiểm lại sau reboot: đủ 153 dòng, đuôi đầy đủ, md5 `50ddfe16` trước khi đính chính). **POSTBOOT #193 = FAIL** theo verdict T56-241 (`round241-t56/POSTBOOT_FAIL`, viết 01:28:23Z): 3 poll chính thức bằng script postboot (23:48:08Z, 00:30:00Z, 01:15:00Z), đều exit 1, log byte-identical (1.146 B / md5 f010fcc7); replay KHÔNG CHẠY trên #193 (dpkg.log 2 dòng đóng băng từ 23:37:18Z); lib 6/6 THIẾU; NEED 13 package KHÔNG cài; selfcheck T01-241 23:44:34Z đồng thuận. Caveat của T56: parent có thể hạ xuống UNDETERMINED (tiền lệ #187 (g)-237 — ở đây CÓ 3 poll trực tiếp nên cơ sở FAIL mạnh hơn #187). POSTBOOT #191/#192: UNDETERMINED (theo POSTBOOT_FAIL). POSTBOOT #194 thuộc T56-242.
- **F-241-T4-19: Thử nghiệm (A) — giữ cửa đóng + bỏ qua check-only đến 00:10Z; không ghi nhận vi phạm nào của T4 trong khe đó** (xem §7.1).

## §2. Vì sao gate không mở — 3 chốt chặn (đều chưa từng gỡ trong 138 poll)

Gate cần ĐỒNG THỜI gate0 + gate A (load1<2, load5<2, RAM≥1024, lock, blockers=0, cây YES) + không DECODE + qua 00:10Z. Trong 138 poll, KHÔNG poll nào thỏa cả ba nhóm:

| Chốt chặn | Trạng thái cả đợt | Chi tiết |
|---|---|---|
| gate0 | 0/138 đạt | Cờ T5 KHÔNG BAO GIỜ xuất hiện (`round241-t56/POSTBOOT_PASS` không tồn tại; fallback `round240-t56/POSTBOOT_PASS` cũng không tồn tại); check-only của chính T4 chạy 22 lần, exit 1 CẢ 22 lần (xem F-241-T4-7) |
| cây (tree) | ĐẠT 66 poll đầu, KHÔNG ĐẠT 72 poll sau | preview.tsx md5 4ee77197 (== tree-md5.txt) đến poll #66; đổi thành db710dee 00:35:53Z (poll #67) rồi GIỮ NGUYÊN đến hết đợt (xem F-241-T4-16) |
| gate A (tải/RAM/lock/blockers) | Chỉ đủ 2 poll cuối phiên sớm, rồi lại vỡ | load5 ≥2 suốt 00:00–00:51Z; RAM <1024 trong 6 poll cuối phiên giữa (từ 01:04Z); lock T8 giữ 23 poll; blockers>0 trong 30 poll (xem §7.1) |

- Poll "gần-mở" nhất: #87 (00:51:02Z: load1 0,41, load5 1,83, RAM 3.206 MB, lock khong, blockers 0) và #137/#138 (01:28:42–01:29:27Z: load1 1,59/0,75, load5 1,01/0,87, RAM 1.735/1.686 MB, lock khong, blockers 0) — tất cả đều chỉ thiếu gate0 + cây. **Không có poll nào gate DU** ("gate DU NHUNG cua-chua-mo" 0 lần — gate0 chưa bao giờ đạt nên trường hợp này không xảy ra).
- Kết luận: dù tải có yên (nhiều poll cuối load <1, RAM >1.600 MB), gate vẫn KHÔNG THỂ mở vì gate0 + cây là chốt chặn cứng, độc lập với tải.

## §3. Sổ đề xuất — 192/195 distinct, occ 285/304 (GIỮ NGUYÊN, CHƯA THĂNG CẤP)

- **F-241-T4-2: Sổ đề xuất GIỮ 192/195 distinct, occ 285/304.** Không có attempt nào chạy nên không có seq mới để cộng; không chạy `distinct-seq-241.py` (không có file stall/c2coverage đầu vào — chạy sẽ là số giả). Cơ sở: ledger-240-proposed (`distinct-seq-ledger-240-proposed.json`, as_of_round 240, valid_rounds_p3 64, seen_dat 192 / seen_c2 195, occ_dat 285 / occ_total 304) — parent (l)-240 đã quyết CHƯA THĂNG CẤP.
- Biến thể nếu không chấp nhận 230-proposed (ledger-240-variant-no230): **186/189 distinct, occ 277/296** (GIỮ NGUYÊN từ đợt 240).
- Đề xuất T10/parent khi đóng đợt 241: sổ GIỮ NGUYÊN 192/195, occ 285/304 — CHƯA THĂNG CẤP (không có dữ liệu mới).

## §4. Median chain / labellag / lag5

- **F-241-T4-3: Median chain — n GIỮ 62, mean GIỮ 48,1694 ms; min 39,0; max 60,0; over_60 0. P3' GIỮ 67 (parent (j)-240 đã CHẤP NHẬN); gap với P3' (67) GIỮ 5.** Không có lượt hợp lệ mới đợt này. Chuỗi 0-valid 0 → 1 (đề xuất — không có lượt hợp lệ; tiền lệ đợt 237).
- Ledger xcheck: khop 10/47, lech 2 (giống hệt 234/235/236/237/240); problems chỉ là các round 128–129 thiếu attempt-done (đã biết) + round 190/223/238/239 không có thư mục (238/239 MẤT LƯỢT) + round 237 có 0 lượt hợp lệ (đã biết). Đợt 241 KHÔNG có entry nào trong chain (0 attempt — thư mục tồn tại, không có file tickcost).
- verified_core: n=62, mean 48,1694; claimed P3' 67; gap 5 KHÔNG ĐỔI. Danh sách "0 lượt hợp lệ (139–241)" nay thêm 238 (trong phạm vi quét của script); 241 có 0 lượt hợp lệ nhưng nằm ngoài phạm vi in của script (ghi rõ tại đây thay vì sửa script).
- **F-241-T4-4: Labellag (b) + lag5 — không có dữ liệu; cả hai chuỗi 0 GIỮ 0.** Không có attempt nên không có occ/event nào để tính; chuỗi không tăng (cũng không đứt — không có lượt hợp lệ).
- File: `median-chain-241.json` (ghi 01:33:02Z, khe sạch), `median-chain-241-out.txt`.

## §5. B2 / spike

- Spike report: **không có attempt-done nào trong round241-t4** — `spike-report-241.py` in "chua co attempt-done nao trong round241-t4" (rc=1, đúng theo thiết kế khi không có attempt). Không có spike nào để báo.
- File: `spike-report-241-out.txt` (ghi 01:33:34Z, khe sạch).

## §6. Boot / POSTBOOT / REDO / scripts

- **F-241-T4-6: Không reboot trong lúc đo; reboot SAU khi đo xong, giữa hậu xử lý.** Boot #193 suốt phiên poll (poller mở 23:46:09Z → thoát 01:30:13Z): btime 1796513794 = 23:36:34Z, boot_id `08813499-8b50-4d93-9c66-53719ca7cbf2` (T4 xác minh trực tiếp từ /proc lúc mở đợt, lúc mở poller và lúc đóng 01:31:57Z — vẫn #193). Reboot #192→#193 lúc 23:36:34Z, TRƯỚC khi đợt mở, KHÔNG lên kế hoạch, **lần thứ 12 liên tiếp**. Boot #193 là **CELL TRẦN** (dpkg.log 2 dòng, đóng băng từ 23:37:18Z; lib 6/6 THIẾU theo check-only; GST hệ thống 0 plugin, debroot 269) — giống #187/#192, khác cell khỏe #188/#189/#191. **Reboot #193→#194 lúc 01:37:48Z, SAU khi poller thoát, giữa hậu xử lý** (lần thứ 13 liên tiếp; #193 sống tổng 7.274 s) — xem F-241-T4-20.
- **F-241-T4-7: Gate0 KHÔNG BAO GIỜ đạt — cờ T5 vắng + check-only của chính T4 FAIL 22/22 lần.** Đây là đợt ĐẦU TIÊN gate0 dự phòng cũng thất bại (đợt 237/240: check-only của T4 PASS; đợt 241: FAIL). `round241-t56/POSTBOOT_PASS` không tồn tại (kiểm trong mọi poll: t5flag=chua-co 138/138); fallback `round240-t56/POSTBOOT_PASS` cũng không tồn tại (T5-240 chỉ có `t5-postboot-poll0-360415f3.log`, không tạo cờ). Check-only của T4 chạy ở poll #56, #57, #61, #65, #69, #73, #77, #81, #85, #89, #93, #97, #101, #105, #109, #113, #117, #121, #125, #129, #133, #137 — exit 1 CẢ 22 lần, cùng một kết luận: `KET LUAN: CHUA DU — chạy lại với --repair, hoặc chờ apt replay xong rồi chạy lại`. Nguyên nhân: thiếu libs hệ thống (libevent-2.1.so.7, libEGL.so.1, libavif.so.16, libdw.so.1, libevdev.so.2); GST hệ thống không tồn tại (0 plugin); apt chưa cài 13 gói (libevent-2.1-7t64, gstreamer1.0-plugins-*, gstreamer1.0-libav, libavif16, libgstreamer1.0-0, libevdev2, libwebkitgtk-6.0-4, libgtk-4-media-gstreamer). Check-only của T56-241 (`t5-postboot-poll0/poll1-08813499.log`) FAIL y hệt. T4 áp dụng đúng quyết parent đợt 143 §12.2(j): chỉ check-only PASS + tuổi ≤3 poll mới được tính là gate0 — ở đây check-only FAIL nên gate0 không đạt, poller KHÔNG mở cửa. **T4 KHÔNG tự chạy --repair** (việc khôi phục libs thuộc T56 — tiền lệ F-197-T4-2, LIMITS 197: "T4 KHÔNG tự chạy --repair"; xem F-241-T4-18).
- **F-241-T4-18: T56-241 KHÔNG sửa cell trong đợt này.** Replay-watch-241 (pid 6301, START 23:46:43Z, interval 30 s, `early_repair_at_boot+900s frozen>=600s`) chỉ ghi MONITOR: dpkg 2 dòng, md5 09fa7c49, apt=[] apt2=[] dpkg=[] gst_sys=0 cache=0 lists=5 — KHÔNG đổi từ 23:46:43Z đến 00:46:56Z (lần kiểm cuối của T4); không có process apt/dpkg nào chạy (pgrep rc=1 lúc 00:29Z). Mốc early-repair (boot+900s = 23:51:34Z) đã qua mà không có repair nào xảy ra (khác đợt 197: T56-197 trigger early-repair 20:45:51Z rồi viết cờ tay 21:28:14Z — T4-197 đo được). Không có file `POSTBOOT_PASS` nào trong round241-t56/ lúc T4 đóng; file `POSTBOOT_FAIL` cho #193 ĐÃ TỒN TẠI từ 01:28:23Z (T4 đính chính ở F-241-T4-20 — bản đầu ghi sai là "không có"). Đây là việc của T56-241 / parent — T4 chỉ ghi nhận, KHÔNG phán T56.
- **F-241-T4-8: Poller 1 instance đo thật (138 poll, exit 5) + 0 test.** KHÔNG CHẠY POLL_TEST — bỏ qua có ý để tránh tải WebKit trong khe tách pha P2 (thử nghiệm (A), parent (n)-235; như đợt 237/240). Poller giữ cửa đóng + bỏ qua check-only đến 00:10:00Z (các poll #1–#3 đều ghi "check-only BO QUA (khe tach-pha P2)"); các poll #4–#55 bỏ qua check-only vì DECODE đang bật.
- **F-241-T4-10: Không có lỗi setup.** `check-files-241.sh` PASS trước setup (23:46:14Z — mọi md5 khớp: probe 4291e539, b.json 078938cf, vite config e3e874e1, 10 analyzer; preview.tsx 4ee77197 == tree-md5.txt LÚC ĐÓ — trước khi P1 sửa 00:35:53Z) — quy tắc đợt 158 đã tuân thủ. Poller KHÔNG BAO GIỜ gọi lại check-files (gate không mở lần nào nên không có attempt nào để kiểm).
- **F-241-T4-11: 5 script T4-227 md5 nguyên** (f9b49ec0 run-attempt-227.sh, ca232bcc run-analyzers-227.sh, 65d26aa2 distinct-seq-227.py, adadb0d5 spike-report-227.py, 9825de19 check-files-227.sh — kiểm lại trong `round227-t4/` lúc 01:35Z).
- REDO: T4 không kiểm thêm trong đợt này (F-226-T8-9 ĐÃ ĐÓNG WONTFIX-by-design bởi parent (k)-233).
- **F-241-T4-16: preview.tsx đổi md5 giữa đợt — cây KHÔNG ĐẠT từ poll #67.** `apps/web/src/preview.tsx` mtime **00:35:53.235Z**, 490.422 B, md5 **4ee77197 → db710dee**, ỔN ĐỊNH từ đó đến hết đợt (kiểm lại 00:37:16Z, 00:39Z, 01:31Z — vẫn db710dee). Cùng cụm nested đang viết trong đợt: `lib/nestedPreview.test.ts` mtime 00:36:09Z, `lib/nestedPreview.ts` 01:09:17Z, `components/nested/nestUtils.ts` 01:08:45Z, `components/nested/NestedClipPanel.tsx`, `lib/NESTED_PREVIEW_LIMITS.md`, `Timeline.tsx`, `store.ts` — công việc nested clips phase 1 của P1-241 (tiếp nối (b)-240: nested↔phẳng tương đương ĐẠT đợt 240, còn nợ drill-in timeline). Ghi nhận theo cụm file — T4 không có bằng chứng ký tên trực tiếp ai sửa preview.tsx; để P1-241/T10 xác nhận. Hệ quả: TREEOK=0 từ poll #67 (00:35:54Z) đến hết đợt; kể cả gate0 có đạt thì cửa vẫn không mở khi cây sai (check-files-241.sh cũng sẽ FAIL nếu poller gọi — nhưng gate không mở nên không gọi). Tiền lệ: tree-md5.txt giữ 4ee77197 từ đợt 197 (F-197-T4-1) — việc cập nhật tree-md5 khi preview.tsx đổi có chủ đích là quyết của parent/T10, KHÔNG phải của T4 (T4 không tự sửa tree-md5.txt).

## §7. Poll / W1 / DECODE

### §7.1 Poller

- Instance 2 (đo thật; instance 1 là poll-test — không chạy đợt này): 138 poll, 23:46:09Z–01:30:13Z, boot 08813499; RAM 194–3.640 MB (≥1024: 96/138; <500: 6/138; 500–1023: 36/138); load1<2 87/138, load5<2 66/138, blockers>0: 30/138, apt>0: 0; gate0 T4-check-only 0 poll, không-đạt 138; t5flag chua-co 138/138; lock co 23/138 (T8 giữ vite, port 5490/5560), khong 115/138; dpkg 2 → 2; load1<2 + load5<2 + RAM≥1024 đồng thời: xem stats (poll "gan-mo" #87, #137, #138 — đều chỉ thiếu gate0 + cây).
- Không có instance test (xem F-241-T4-8).
- Các poll "gần-mở" (gate A đủ trừ cây, chỉ thiếu gate0 + cây): #87 (00:51:02Z), #137 (01:28:42Z), #138 (01:29:27Z) — tất cả đều bị chặn vì check-only exit 1 (gate0 không đạt) + cây MD5-KHAC.
- Cửa DECODE quan sát trong phiên poll (poll flag): **#1 23:48:24–00:27:34Z (~2.350 s)** — xem `decode-windows-241.txt` (poller ghi lúc thoát 01:30:13Z). Các dòng poll #4–#55 chỉ được đệm trong bộ nhớ poller trong cửa (F-227-T4-2) và xả ra file khi marker gỡ ở poll #56.
- Sau khi poller thoát (01:30:13Z): T4 không quan sát thêm cửa DECODE nào (không còn phiên poll); marker DECODE-MEASURING vẫn vắng lúc kiểm cuối 01:35:30Z.

### §7.2 Quét W1 — KHÔNG CÓ CỬA (0 attempt)

- **F-241-T4-9: KHÔNG có cửa W1 nào — không chạy scan-windows.** Không attempt nào chạy nên không tồn tại cửa W1a để quét (scan-windows-241.py cần một cửa [bắt đầu, kết thúc]; bịa cửa là số giả). Đây KHÔNG phải "cửa SẠCH" — mà là KHÔNG CÓ CỬA. Ghi rõ để parent/T10 khỏi mất công hỏi: không có file nào của luồng khác trong cửa W1 vì không có cửa nào cả; mtime/birth-time trong phiên poll không được quét theo nghĩa W1 (không có cửa sổ đo để đối chiếu).
- Thử nghiệm (A) — xem §7.1/F-241-T4-19: T4 giữ cửa đóng + bỏ qua check-only đến 00:10:00Z (poll #1–#3); cửa DECODE #1 bao phủ toàn bộ phần còn lại của khe (23:48:24Z → 00:27:34Z) nên trường hợp "gate DU nhưng giữ đóng chờ hết khe" KHÔNG xảy ra (gate chưa bao giờ DU — gate0 luôn không đạt). Poll đầu tiên có thể mở cửa trên lý thuyết là #56 (00:27:34Z, sau khi DECODE đóng VÀ sau 00:10Z) — nhưng gate0 + cây đều không đạt nên cửa vẫn đóng.

### §7.3 DECODE — 0 vi phạm + GAP/agg đổi trong lúc poll + mốc 00:36:40Z lệch

- **F-241-T4-13: DECODE — 0 VI PHẠM.** Một cửa DECODE trong phiên poll (#1 23:48:24–00:27:34Z). Trong cửa, poller chỉ ghi qua log_write có đệm (F-227-T4-2) — các dòng poll #4–#55 được đệm trong bộ nhớ và xả ra file SAU khi marker gỡ (poll #56 00:27:34Z); check-only BỎ QUA ở mọi poll trong cửa (52 poll: "BO QUA (DECODE-MEASURING dang bat)"); snapshot ps chỉ chạy qua pipe (không ghi file); không có lần ghi file nào của T4 trong cửa. Mọi lần ghi hậu xử lý của T4 (sửa build-median-chain 00:41:02Z, sửa stats-241.py 01:32:49Z, stats 01:32:53Z, median-chain 01:33:02Z, spike 01:33:34Z, LIMITS này) đều SAU khi cửa đóng (00:27:34Z) và đều có kiểm gate CLEAR riêng trước mỗi lần ghi (00:41:02Z, 01:32:49Z, 01:32:53Z, 01:33:02Z, 01:33:34Z, 01:35:30Z) — xem F-241-T4-14.
- Cửa DECODE #1 gồm 2 chặng nối tiếp của P3 (không có poll nào rơi vào khe giữa nên poller ghi nhận là 1 cửa liên tục): smoke P3 đặt marker ~23:47:42Z (poll #4 flag=1; `run-smoke241.sh` touch marker, gỡ khi smoke xong) + driver-241 đặt marker 23:50:48Z, gỡ 00:26:51Z khi driver kết thúc bình thường (long + normal-a/b/c/d đều exit=0 — xem driver-241.log).
- **F-241-T4-15: GAP + agg-240 đổi TRONG LÚC T4 poll — ghi nhận, KHÔNG phán nguồn gốc.** (1) GAP: lúc T4 đọc baseline (~23:42Z): 1.707.830 B / `74420718` (theo brief đợt 241 + (o)-240). Lúc T4 kiểm lại (01:35Z): GAP **1.722.760 B / `09cc6649`**, mtime **00:49:45Z** (+14.930 B) — công việc GAP của T01-241 (survey #192 theo (m)-240). Lần ghi GAP 00:49:45Z rơi vào lúc T4 đang poll (poll #85–#86) — SAU khi cửa DECODE đóng (00:27:34Z) và KHÔNG có cửa W1 nào tồn tại nên không ảnh hưởng quét W1 (không có quét). (2) agg-240: 57.457 B / `c727609c` (§14.2 TRỐNG lúc T4 mở đợt) → **85.735 B / `f22e49f2`**, mtime **00:36:56Z** — parent ĐÓNG đợt 240 trong lúc T4 poll (swap chờ DECODE gỡ rồi gate-check VẮNG mới swap — đúng luật (i)-230; §14.2-240 nay có 17 bullet, đợt sạch #24, (q) parent-240 = 15 — T4 đã kiểm lại trên đĩa lúc 00:40Z và dùng làm nền cho LIMITS này). Cả hai lần đổi đều KHÔNG phải do T4; các số nền T4 dùng không ảnh hưởng (P3'/sổ lấy từ §14.2-240 bản parent mới, đã ghi ở đầu LIMITS này).
- **F-241-T4-17: Mốc gỡ marker 00:36:40Z trong AGENTS.md KHÔNG khớp bằng chứng trực tiếp — ghi nhận lệch, để parent/T10 xác minh.** Mục AGENTS.md mới thêm trong lúc T4 poll (nói parent đóng đợt 240, swap hoãn ~46 phút vì "marker 23:50:48Z → gỡ 00:36:40Z") MÂU THUẪN với 2 nguồn trực tiếp: (a) `round241-p3/driver-241.log` dòng 13 + 21 đều ghi marker GO **00:26:51Z** ("driver-241 ket thuc binh thuong" + trap EXIT cùng giây); (b) poller T4: poll #55 flag=1 lúc 00:26:49Z, poll #56 flag=0 lúc 00:27:34Z — marker gỡ trong khoảng (00:26:49Z, 00:27:34Z], khớp 00:26:51Z. Poller chỉ ghi NHẬN 1 cửa DECODE duy nhất (#1, 23:48:24–00:27:34Z); mọi poll #57–#138 (00:28:20Z–01:29:27Z) đều decode-flag=0 — KHÔNG có cửa thứ hai nào. T4 KHÔNG khẳng định mục AGENTS.md sai về tác giả hay nội dung (lịch sử các đợt 180–185/236/237 cho thấy mục mạo danh parent từng xuất hiện trong AGENTS.md) — chỉ ghi lệch số liệu để parent xác minh: nếu marker thật sự gỡ 00:36:40Z thì phải có một lần đặt marker khác sau 00:27:34Z mà cả driver-241.log lẫn poller T4 đều không thấy; nếu không, 00:36:40Z có thể là giờ parent kiểm thấy marker VẮNG (không phải giờ gỡ).
- **F-241-T4-12 (quy trình gate của T4):** kiểm 6 marker + soạn trước/ghi ngay; kiểm gate241.sh CLEAR riêng trước các lần ghi hậu xử lý (00:41:02Z sửa build-median-chain, 01:32:49Z sửa stats-241.py, 01:32:53Z chạy stats, 01:33:02Z chạy median-chain, 01:33:34Z chạy spike-report, 01:35:30Z ghi LIMITS này, 01:41:39Z tạo .done, 01:41:48Z ghi paths file, 01:43:08Z–01:44:59Z các đính chính sau reboot F-241-T4-20) + 1 lần kiểm tay 4 marker (23:43Z) trước khi tạo thư mục + 1 lần kiểm gate241.sh (23:45:59Z) trước check-files setup chỉ-đọc; 0 lần kiểm gate BLOCKED trong lúc đo; xem F-241-T4-14 về caveat setup.
- **F-241-T4-14: 1 caveat setup + 0 lần thiếu kiểm sau đó.** Setup ban đầu (mkdir round241-t4 + copy script + adapt 240→241, 23:43–23:45Z) chỉ có **1 lần kiểm tay 4 marker** trước khi tạo thư mục (23:43Z: repo-1/W1-ACTIVE, hidden_files/W1-ACTIVE, hidden_files/DECODE-MEASURING, repo-1/hidden_files/DECODE-MEASURING — đều vắng; 2 marker round241-t4 chưa thể tồn tại vì thư mục chưa có) thay vì kiểm gate241.sh riêng TRƯỚC TỪNG lần ghi/sửa trong bước setup (gate241.sh chỉ tồn tại sau khi copy xong). T4 ghi rõ caveat này thay vì tuyên bố "0 lần thiếu kiểm" như đợt 240 — quy tắc F-237-T4-14 yêu cầu kiểm riêng trước MỌI lần ghi/sửa; bước setup là 1 lần thiếu kiểm gộp (không có marker nào hiện trong suốt bước setup nên không có vi phạm DECODE/W1 thực tế — chỉ thiếu hình thức kiểm). Mọi lần ghi/sửa SAU setup (00:41:02Z trở đi) đều có kiểm gate241.sh CLEAR riêng — 0 lần thiếu kiểm.

## §8. Nguồn / F-numbers / handoff cho T10 và parent

### F-numbers T4-241 (tóm tắt)

| Số | Nội dung |
|---|---|
| F-241-T4-1 | Yên #106 0/3 — KHÔNG ĐẠT, 0 attempt (gate không mở); P3' GIỮ 67; median n GIỮ 62, mean 48,1694; chuỗi 0-valid 0 → 1 (đề xuất) |
| F-241-T4-2 | Sổ đề xuất GIỮ 192/195, occ 285/304 — CHƯA THĂNG CẤP (parent (l)-240; không có dữ liệu mới); biến thể 186/189, occ 277/296 |
| F-241-T4-3 | Median n GIỮ 62, mean 48,1694; P3' GIỮ 67; gap GIỮ 5; chuỗi 0-valid 0 → 1 |
| F-241-T4-4 | Labellag (b) + lag5 — không có dữ liệu; cả hai chuỗi 0 GIỮ 0 |
| F-241-T4-5 | P1 / P3-A1 / P7 — KHÔNG CÓ DỮ LIỆU (0 attempt) |
| F-241-T4-6 | Không reboot trong lúc đo; boot #193 suốt phiên poll; reboot #192→#193 lúc 23:36:34Z trước đợt mở, lần thứ 12 liên tiếp; #193 là CELL TRẦN |
| F-241-T4-7 | Gate0 KHÔNG BAO GIỜ đạt — cờ T5 vắng + check-only của T4 FAIL 22/22 (cell trần thiếu libs hệ thống); lần đầu tiên check-only dự phòng cũng thất bại |
| F-241-T4-8 | Poller 1 instance đo thật (138 poll, exit 5 lúc 01:30:13Z) + 0 test (bỏ qua có ý, khe tách pha P2) |
| F-241-T4-9 | W1 — KHÔNG CÓ CỬA (0 attempt); không chạy scan-windows (không có cửa để quét); KHÔNG phải "cửa SẠCH" |
| F-241-T4-10 | Không lỗi setup (check-files PASS trước setup; 5 script T4-227 md5 nguyên — xem F-241-T4-11) |
| F-241-T4-11 | 5 script T4-227 md5 nguyên (f9b49ec0/ca232bcc/65d26aa2/adadb0d5/9825de19) |
| F-241-T4-12 | Quy trình gate của T4: kiểm 6 marker + soạn trước/ghi ngay; kiểm CLEAR riêng trước MỌI lần ghi/sửa sau setup; 0 BLOCKED |
| F-241-T4-13 | DECODE — 0 VI PHẠM (1 cửa quan sát; mọi lần ghi đều ngoài cửa, có kiểm gate riêng) |
| F-241-T4-14 | 1 caveat setup (1 lần kiểm tay gộp thay vì kiểm riêng từng lần ghi 23:43–23:45Z) + 0 lần thiếu kiểm sau đó |
| F-241-T4-15 | GAP đổi 00:49:45Z (+14.930 B — T01-241) + agg-240 đổi 00:36:56Z (parent đóng đợt 240, 57.457 → 85.735 B) TRONG LÚC T4 poll |
| F-241-T4-16 | preview.tsx đổi md5 giữa đợt (4ee77197 → db710dee, 00:35:53Z, cụm nested P1-241) — cây KHÔNG ĐẠT từ poll #67 |
| F-241-T4-17 | Mốc gỡ marker DECODE 00:36:40Z trong AGENTS.md KHÔNG khớp bằng chứng trực tiếp (driver log + poll #55/#56: gỡ 00:26:51Z) — để parent/T10 xác minh |
| F-241-T4-18 | T56-241 KHÔNG sửa cell trong đợt này (không repair, không cờ POSTBOOT; dpkg đóng băng 2 dòng) — T4 KHÔNG tự chạy --repair (tiền lệ F-197-T4-2) |
| F-241-T4-19 | Thử nghiệm (A): giữ cửa đóng + bỏ qua check-only đến 00:10Z; poll đầu tiên có thể mở cửa trên lý thuyết là #56 (00:27:34Z); 0 vi phạm trong khe |
| F-241-T4-20 | Reboot #193→#194 lúc 01:37:48Z giữa hậu xử lý (lần thứ 13 liên tiếp; #193 sống 7.274 s) + POSTBOOT #193 = FAIL (T56 verdict, 3 poll exit 1); không mất số đo; LIMITS bản đầu ghi sai "không có POSTBOOT_FAIL" — đính chính tại đây |

### Trạng thái nộp cờ (lúc T4 đóng, ~01:45Z — sau reboot #193→#194 lúc 01:37:48Z)

- Chưa rõ tổng số cờ đã nộp lúc này (T4 không đếm cờ của luồng khác trong LIMITS này — T10 tổng hợp).
- Đề xuất T10/parent khi đóng đợt 241:
  - (a) Yên #106 0/3 — KHÔNG ĐẠT (0 attempt); P3' GIỮ 67; median n GIỮ 62, mean 48,1694; gap GIỮ 5; chuỗi 0-valid 0 → 1 (đề xuất, parent quyết).
  - (b) Sổ đề xuất GIỮ 192/195, occ 285/304 — CHƯA THĂNG CẤP (không có dữ liệu mới; parent (l)-240 đã quyết).
  - (c) Phán chuỗi labellag (b) 0-occ và chuỗi lag5 0-event: không có dữ liệu — cả hai GIỮ 0.
  - (d) W1: KHÔNG CÓ CỬA — không quét được; không cần phán vi phạm (không có cửa nào để vi phạm).
  - (e) Phán F-241-T4-6 (boot #193 cell trần, không reboot trong lúc đo; reboot #193→#194 lúc 01:37:48Z sau khi đo xong, lần thứ 13 liên tiếp) và F-241-T4-7 (gate0 không bao giờ đạt — lần đầu check-only dự phòng cũng FAIL) và F-241-T4-18 (T56-241 không sửa cell — có cần parent can thiệp để đợt 242 đo được không?) và F-241-T4-20 (**POSTBOOT #193 = FAIL** theo verdict T56-241 — parent quyết FAIL hay hạ xuống UNDETERMINED theo tiền lệ (g)-237).
  - (f) Ghi nhận gate0 đợt này KHÔNG dựa được vào check-only của chính T4 (khác 237/240 — check-only FAIL 22/22 vì cell trần) và cờ T5 cũng không xuất hiện lần thứ 3 liên tiếp — xem F-241-T4-7; đợt 242 cần POSTBOOT #193/#194 hoặc repair cell trước khi T4 đo được.
  - (g) Ghi nhận thử nghiệm tách pha (A): T4 giữ cửa đóng + bỏ qua check-only đến 00:10Z; cửa yên đầu tiên trên lý thuyết chỉ mở được từ poll #56 (00:27:34Z, sau khi DECODE đóng) — nhưng gate0 + cây đều không đạt nên cửa không mở; không ghi nhận vi phạm nào của T4 trong khe đó.
  - (h) Ghi nhận GAP đổi 00:49:45Z trong lúc T4 poll (F-241-T4-15) — công việc T01-241, sau khi DECODE đóng, không có cửa W1 nào nên không ảnh hưởng quét.
  - (i) Ghi nhận preview.tsx đổi md5 giữa đợt (F-241-T4-16) — cần parent/T10 quyết: có cập nhật tree-md5.txt lên db710dee (theo tiền lệ F-197-T4-1) hay giữ 4ee77197 và yêu cầu P1 revert? Cho đến khi quyết, T4-242 cũng sẽ bị chặn ở cây nếu preview.tsx giữ db710dee.
  - (j) Ghi nhận mốc gỡ marker DECODE 00:36:40Z trong AGENTS.md lệch với bằng chứng trực tiếp (F-241-T4-17) — parent xác minh khi đóng.
  - (k) Ghi nhận bản LIMITS này đã đính chính bài học F-237-T4-14 bằng cách GHI RÕ caveat setup (1 lần kiểm tay gộp) thay vì tuyên bố 0 lần thiếu kiểm — 0 lần thiếu kiểm SAU setup.
  - (l) Chuỗi khớp (q) đề xuất: T10-241 = 16, parent-241 = 17 (parent-240 = 15; không có T10-238/239 trong chuỗi).

### Nguồn

- GAP: `~/workspace/repo-1/PHASE9_GAP_ANALYSIS.md` (lúc mở đợt: 1.707.830 B / `74420718`; lúc đóng: 1.722.760 B / `09cc6649`, mtime 00:49:45Z — công việc T01-241); aggregate-240 bản parent: `docs/PHASE9_ROUND240_LIMITS.md` (lúc mở đợt: 57.457 B / `c727609c`, §14.2 TRỐNG; lúc đóng: 85.735 B / `f22e49f2`, 17 bullet, mtime 00:36:56Z — parent đóng trong lúc T4 poll).
- Thư mục làm việc: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round241-t4/` (xem Phụ lục B).
- Bằng chứng DECODE: `decode-windows-241.txt` (1 cửa trong phiên poll); cửa theo marker stat + log P3 driver-241.log (smoke ~23:47:42Z + driver 23:50:48–00:26:51Z).
- Bằng chứng gate0: `postboot-t4-241-gate0wait-i1-{56,57,61,65,69,73,77,81,85,89,93,97,101,105,109,113,117,121,125,129,133,137}.log` (22 file, đều exit 1, KET LUAN "CHUA DU") + `round241-t56/t5-postboot-poll0-08813499.log` + `t5-postboot-poll1-08813499.log` (T56 check-only, FAIL y hệt).

## Phụ lục A — Poll stats

- Instance 2 (đo thật; instance 1 là poll-test, không chạy): 138 poll, 23:46:09Z–01:30:13Z, boot 08813499; RAM 194–3.640 MB (≥1024: 96/138; <500: 6/138; 500–1023: 36/138); load1<2 87/138, load5<2 66/138, blockers>0: 30/138, apt>0: 0; gate0 T4-check-only 0, không-đạt 138; t5flag chua-co 138/138; lock co 23/138, khong 115/138; dpkg 2 → 2.
- Tổng poll thật: 138. RAM toàn phiên: min 194, max 3.640 MB, ≥1024: 96/138, <500: 6/138.
- Không có instance test (F-241-T4-8).
- File: `stats-241-out.txt`, `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `decode-windows-241.txt`, `postboot-t4-241-gate0wait-i1-*.log` (22 file).

## Phụ lục B — Danh sách file round241-t4/ (tham chiếu — chỉ file text, KHÔNG binary)

- Script: `gate241.sh`, `poll-wait-t4-241.sh`, `run-attempt-241.sh`, `run-analyzers-241.sh`, `check-files-241.sh`, `check-classb-t4.sh`, `t4-attempt-inner.sh`, `analyze-t4-*.py` (10), `distinct-seq-241.py`, `spike-report-241.py`, `stats-241.py`, `build-median-chain-241.py`, `scan-windows-241.py`, `scan-windows-241-outer.py`, `tree-md5.txt`, `probe121t3-ghost-k7.webkit.mjs`, `b.json`, `vite.t4-temp.config.mjs`.
- Ledger: `distinct-seq-ledger-240-proposed.json` KHÔNG có trong thư mục này (cơ sở nằm ở round240-t4/ — T4-241 không chạy distinct-seq vì không có attempt); `median-chain-241.json`.
- Output: `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `median-chain-241-out.txt`, `stats-241-out.txt`, `spike-report-241-out.txt`, `decode-windows-241.txt`, `postboot-t4-241-gate0wait-i1-*.log` (22 file), `blockers-ps/list-*.txt` (các poll có blockers>0).
- KHÔNG có: `attempt-done-*`, `classb-t4-*`, `analyze-t4-attempt*-*.txt`, `coverage-check-*`, `distinct-seq-241-out.txt` (không có attempt nên không có các file này — không phải thiếu sót).
- KHÔNG stage: không có file binary nào (không có preview JSON — không có attempt).
