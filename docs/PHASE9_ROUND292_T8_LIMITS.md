# PHASE9 ROUND 292 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness 5/5 exit=0 trên boot 33648f3b (launch 12:28:10Z sau DECODE GO bền 12:27:13Z, gate W1/DECODE vắng; ALL DONE 12:46:22Z): webkit 84l10/85m4 + chromium 84l10/85m4/86n2 đều 0; webkit E4 PASS đợt bốn liên tiếp (ct cuối 3,9, restart 3→3, ended=false), chromium E4 PASS (ct 3,642, 5→5, ended=false); P2 W7 KHÔNG tái hiện cả hai engine (webkit reset 1001 ms, chromium 601 ms, extraEvents=[]); P5 webkit 6 mẫu (~1,2 s), chromium 0 mẫu. O8 KHÔNG FULL — gate poll=1 bằng thay-thế-chuẩn harness (F-245-T8-1, KHÔNG phải poll-PASS T56; gst_deb=269, inspect=0, dpkg=1117), WebKit attempt1 exit=124 timeout 480 s (S1 PASS rồi setInputFiles Target closed) + probe exit=0 PASS + attempt2 exit=124 timeout, Chromium 21/21, O8 DONE 13:04:45Z. F-268-T8-3: 0/15 delta +2 (cả 15 delta đo đều +1) — đợt sạch đầu tiên sau ba đợt tái hiện, đề xuất chuỗi đợt sạch 0 → 1. Đề xuất: O8 GIỮ 0; 84l10-clean 3 → 4; 86n2-clean 35 → 36; stall 85m4 sạch đợt 37 theo thước P5. Boot mới 33648f3b (11:33:42Z, khả năng #292 sau #291 của cuối đợt 291); suite fake lấy boot sống 16/16. 0 ghi trong cửa DECODE (kể cả GO giả 11:45:47Z bị gate-check chặn); W1 chưa mở suốt harness/O8/suite (phase-gate hold=0, mid-window=0).**
> Đợt mở 11:35:51Z 13/12/2026; FREEZE 13:35Z; hạn cứng 14:35Z. T8 nộp TRƯỚC FREEZE.

## §1. Verdict — ĐO MỚI 292 (parent quyết FINAL)

- **Harness 5/5** (boot 33648f3b, launch 12:28:10Z, ALL DONE 12:46:22Z, phase-gate 17 kiểm / 0 hold / 0 mid-window): `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.
  - webkit 84l10 exit=0 (12:28:17–12:31:26Z): W1 delta +1 cả ba (0→1→2→3), W2 PASS Δ=0 (playhead cuối 30), **E4 PASS** (3→3, ct cuối 3,9, ended=false, errors=0).
  - webkit 85m4 exit=0 (12:31:42–12:36:28Z): P1/P3 PASS, **P2 PASS — W7 không tái hiện** (reset 1001 ms, extraEvents=[]), P4 delta +1 cả ba (đồng bộ 6,4/20,4/18,6 s — chậm hơn 291: 9,3/14,8/12,7 s ở lần2/3), **P5 PASS 6 mẫu (~1,2 s)**.
  - chromium 84l10 exit=0 (12:36:45–12:38:42Z): W1 delta **+1 cả ba** (0→1, 2→3, 4→5 — trị tuyệt đối nhảy thêm +1 giữa các lần ngoài cửa delta đo, ghi rõ ở §14), W2 PASS Δ=0; E4 PASS (5→5, ct 3,642, ended=false).
  - chromium 85m4 exit=0 (12:38:58–12:41:34Z): P1/P2 (reset 601 ms)/P3 PASS, P4 +1 cả ba (đồng bộ 1,5/0,6/1,7 s), P5 PASS 0 mẫu.
  - chromium 86n2 exit=0 (12:41:50–12:46:22Z): P3/P4 (+1 cả ba, đồng bộ 0,7/1,7/1,7 s)/P5 (0 mẫu) PASS, P6 không-kẹt (playhead 30, ct 30 suốt 90 s + after-landing).
- **O8 KHÔNG FULL:** driver launch 12:46:31Z, O8-GATE poll=1 12:46:38Z postboot=1 **bằng thay-thế-chuẩn harness-6/6-on-boot (F-245-T8-1)** — không có poll-PASS/POSTBOOT_PASS cho boot này trong danh sách glob lúc gate (inspect=0, gst_so=269 từ debroot, dpkg=1117). WebKit attempt1 12:46:38–12:54:39Z exit=124 (timeout 480 s; S1 PASS tắt auto-proxy 12:47:05Z rồi harnessError `page.setInputFiles: Target page, context or browser has been closed`; JSON 1.861 B), probe S1 12:54:39–12:55:15Z exit=0 PASS (S1 ok, pageErrs=[], storeAlive 3 clip), attempt2 12:55:15–13:03:16Z exit=124 (timeout, S1 PASS 12:55:36Z rồi Target closed; JSON 1.861 B), Chromium 13:03:16–13:04:45Z exit=0 **21/21**; phase-gate O8 10/0/0. Đề xuất chuỗi O8 **GIỮ 0**, parent quyết.
- **F-268-T8-3 — 0/15:** không delta +2 nào; 15/15 delta đo +1 (W1 webkit 3 + chromium 3; P4 webkit 3 + chromium 85m4 3 + 86n2 3). Đợt sạch đầu tiên sau 289: 1/15, 290: 3/15, 291: 1/15 — đề xuất chuỗi đợt sạch **0 → 1**, chưa đóng hẳn (cần parent phán cả trị tuyệt đối chromium §14).
- **P2 W7 (F-272-T8-3) — KHÔNG tái hiện** cả hai engine, extraEvents=[].
- **Đề xuất chuỗi:** O8 **GIỮ 0**; 84l10-clean **3 → 4** (E4 PASS cả hai engine, W2 Δ=0); 86n2-clean **35 → 36**; stall 85m4 **sạch đợt 37 theo P5**.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-291 §13 + §14.2 (m),(q)

- Đợt 291 (parent §14.2 (m)): harness 5/5 (webkit E4 PASS đợt ba, 84l10-clean 2→3); O8 KHÔNG FULL cả hai lane, chuỗi O8 GIỮ 0; 86n2-clean 34→35; stall 85m4 sạch đợt 36; F-268-T8-3 1/15 chuỗi đợt sạch GIỮ 0; P2 W7 không tái hiện. (q)-291 bàn giao T8-292: harness/O8 (E4 webkit + F-268-T8-3 1/15 + P2 W7 theo dõi lại từ đầu).
- Boot khi đợt mở: **33648f3b-0c5e-43fe-9449-fb08ae65fc72** (btime 1797161622 = 11:33:42Z, ~2 phút trước khi đợt mở; khả năng #292 sau #291 1e4a2f3f của cuối đợt 291, parent phán số thứ tự). Không reboot giữa đợt tính tới lúc nộp (boot kiểm lại trước `.done`).

## §3. Kit — dựng trước marker, suite chờ GO, fake lấy boot sống

- Kit `round292-t8/` dựng từ round291-t8 ~11:37Z (chỉ script top-level .sh/.py/.mjs, 25 file; sed round291→round292, 291t8→292t8, 291T8→292T8, t8-291-run→t8-292-run, ROUND291→ROUND292, T8-291→T8-292, boot UUID → 33648f3b-…, btime → 1797161622, waiter deadline → 13:10Z epoch 1797167400, wait-gate 10:35→13:35; O8 driver GIỮ glob round291-t56/t5 + BỔ SUNG round292-t56/t5; bash -n + py_compile + node --check OK). Marker-scan pre-kit CLEAR 11:37Z, trước marker DECODE thấy 11:42:47Z.
- **Gate mọi đường marker:** gate-check/marker-gate/phase-gate kiểm đủ các đường DECODE/W1 (round292-t4, round292-p3, repo-1/hidden_files/round292-t4|p3, /tmp, repo-1, hidden_files gốc); `|| exit 1` mọi launch/ghi.
- **Suite fake lấy boot sống:** bootcheck **16/16 PASS trọn một lượt** (§9) trên boot 33648f3b; waiter-glob boot test=33648f3b.
- **F-282-T8-1 áp dụng:** không suite/harness/O8 nào launch trước DECODE GO bền + gate W1 vắng. Fixture rebuild sau GO exit=0 (12:28:05Z). Vite lock ticket `t8-round292`.

## §4. POSTBOOT — selfcheck hai thời điểm, replay xong giữa đợt

- **Selfcheck lúc kit xong 11:37:43Z (+4 phút sau boot):** 0/6 lib, gst-inspect VẮNG, plugin dir 0, dpkg 2, cache 0, lists 3 — replay chưa chạy xong.
- **Selfcheck sau DECODE GO 12:27:18Z:** **6/6 lib CO**, plugin dir 31, libgst* 34, dpkg **643**, cache 98, lists 30; gst-inspect + gst-plugin-scanner vẫn VẮNG. Replay đã chạy trong cửa DECODE (khác 291: stall suốt đợt). O8-GATE 12:46:38Z vẫn qua bằng thay-thế-chuẩn harness (F-245-T8-1, dpkg=1117, inspect=0), không phải poll-PASS thật trong glob. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — 5/5

- Waiter 1: start 11:37:46Z, DECODE-MARKER-SEEN 11:42:47Z (`/tmp/DECODE-MEASURING`), **GO GIẢ 11:45:47Z** (marker vắng thoáng qua ~3 phút sau khi thấy) — gate-check post-go **FAIL lần2** 11:45:52Z (marker đã hiện lại 3 đường), waiter thoát exit=1, **0 ghi**. Poll read-only 2: start 11:46:11Z marker hiện, vắng bền 12:26:13/12:26:43/12:27:13Z (3 poll liên tiếp), **DECODE-GO bền 12:27:13Z**; gate-check post-go PASS 12:27:18Z (W1 chưa mở), selfcheck + fixtures + pre-harness PASS, launch 12:28:10Z, ALL DONE 12:46:22Z, phase-gate 17/0/0, không live_diags.
- Chi tiết pha ở §1. Điểm đáng ghi: webkit E4 PASS đợt bốn liên tiếp; F-268-T8-3 sạch 0/15 lần đầu sau ba đợt; P5 webkit 6 mẫu ~1,2 s (291: 5 mẫu ~1,0 s) vẫn PASS theo thước P5; P4 webkit đồng bộ chậm tiếp 6,4/20,4/18,6 s (291: 9,3/14,8/12,7 s) — xu hướng xấu đi, verdict pha vẫn PASS.
- Src lúc nộp: preview.tsx `0160a9e2` (không đổi từ 291; O8 driver ghi cùng md5 lúc launch), styles.css `6252a9a3` không đổi, stabilizePreview.ts `eb5a8de2` lúc nộp (mtime 12:48:14Z — sau harness ALL DONE 12:46:22Z, trong lúc O8 chạy, lane khác; harness serve vite dev src). Bundle dist lúc nộp: `index-Dv4FYc5Y.js` 1.863.604 B / `42d07fbf` (mtime 11:39:45Z — cùng bundle 291, không phải T8 rebuild; harness không serve bundle).

## §6. O8 — KHÔNG FULL (webkit exit=124 ×2, probe PASS, chromium 21/21)

- Driver 12:46:31–13:04:45Z, gate poll=1 PASS ngay bằng thay-thế-chuẩn harness (POSTBOOT thật không có trong glob trên boot 33648f3b — §4). Khác 291: S1 PASS cả attempt1/probe/attempt2 (291: S1 FAIL/timeout project mẫu), nhưng WebKit chết ở `setInputFiles` (Target closed) rồi treo tới timeout 480 s cả hai attempt; probe S1 đơn lẻ exit=0. Chromium đối chứng 21/21 cùng bundle/src — lỗi nằm phía WebKit. Không retry mù thêm ngoài attempt2 theo driver. Đề xuất O8 **GIỮ 0**.

## §7. Stall + chuỗi — tổng hợp

- **Stall 85m4: đề xuất SẠCH đợt 37 theo P5** (wk 6 mẫu ~1,2 s, cr 0 mẫu, extraEvents=[]; W7 không tái hiện).
- **86n2-clean 35 → 36; 84l10-clean 3 → 4** (đề xuất).
- **F-268-T8-3: 0/15** — chuỗi đợt sạch đề xuất **0 → 1**.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js` 1.863.604 B / `42d07fbf` mtime 11:39:45Z (không đổi từ 291); preview.tsx `0160a9e2` không đổi, styles.css không đổi, stabilizePreview.ts `eb5a8de2` lúc nộp (mtime 12:48:14Z, sau harness). Verdict gắn với src như đã serve từng pha.

## §9. Suite kiểm kit — chạy SAU GO

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21/0/0** (boot test=33648f3b, exit 13:08:54Z) |
| test-o8gate-glob | **9/9** (13:09:08Z) |
| test-fail-loud | **50/0/0** (13:09:29Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP trọn một lượt** (13:10:42Z) — fake lấy boot sống 33648f3b |

- RAM sampler harness: `smoke/ram-292t8-webkit.log` 39 dòng.

## §10. Đối chiếu lane khác (đọc đĩa)

- Lúc T8 nộp đã có LIMITS P1, P3, P4, T01, T1, T2, T5, T7, T9 (9 lane). Không có poll-PASS T56 cho boot 33648f3b lúc O8-GATE (gate qua thay-thế-chuẩn). Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1 — 0 ghi trong cửa

- DECODE marker thấy 11:42:47Z, GO giả 11:45:47Z bị gate-check chặn (FAIL lần2 11:45:52Z, 0 ghi), GO bền 12:27:13Z. T8 không launch suite/harness/O8 trước GO bền; waiter/poll chỉ stdout, không ghi file khi marker hiện. Kit dựng + selfcheck đầu trước marker. **0 ghi của T8 trong cửa DECODE.**
- W1 chưa mở tại DECODE GO và suốt harness/O8/suite (phase-gate harness 17/0/0, O8 10/0/0 — 0 hold, 0 mid-window). Nếu W1 mở sau khi T8 nộp, T8 không còn ghi gì nữa ngoài 3 cờ đã nộp trước FREEZE.
- Mọi launch/ghi đều có marker-gate/gate-check mọi đường marker `|| exit 1` cùng lệnh: pre-kit scan, pre-selfcheck, post-go/post-go2, pre-fixtures, pre-harness, pre-o8, pre-suite ×4, pre-limits.

## §12. Bảng nộp đợt 292

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND292_T8_LIMITS.md` | gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `docs/PHASE9_ROUND292_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round292-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo: **33648f3b**; kiểm lại trước `.done`.
- Harness **5/5**; O8 **KHÔNG FULL (webkit exit=124 ×2, probe PASS, chromium 21/21)**, đề xuất **GIỮ 0**; 84l10-clean **3 → 4**; 86n2-clean **35 → 36**; stall 85m4 **sạch đợt 37**; **F-268-T8-3 0/15, chuỗi đợt sạch đề xuất 0 → 1; P2 W7 không tái hiện.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND292_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round292-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Boot mới ngay trước đợt mở** (33648f3b 11:33:42Z); replay chưa xong lúc kit (dpkg=2, 0/6 lib) nhưng **xong trong cửa DECODE** (sau GO: 6/6 lib, dpkg=643) — khác 291 stall suốt đợt. Dù vậy O8 WebKit vẫn chết ở setInputFiles/timeout 480 s cả hai attempt trong khi Chromium 21/21 và probe S1 PASS.
- **GO GIẢ đầu cửa DECODE:** marker vắng thoáng qua 11:45:47Z (~3 phút sau khi thấy) làm waiter báo GO; gate-check 2 lần cách 5 s bắt được marker hiện lại và chặn mọi ghi/run. Bài học: GO phải bền (poll này đòi 3 lần vắng liên tiếp cách 30 s) + gate-check `|| exit 1` là chốt cuối — cả hai đã giữ 0 ghi trong cửa.
- **O8-GATE qua bằng thay-thế-chuẩn, không phải POSTBOOT thật** — ghi rõ để parent không đọc thành poll-PASS; O8 KHÔNG FULL nên chuỗi đề xuất GIỮ 0.
- **WebKit E4 PASS đợt bốn liên tiếp** (ct 3,9, ended=false — khác 291 ct 4, ended=true, verdict PASS như nhau); **F-268-T8-3 sạch 0/15** theo delta đo. Lưu ý trung thực: chromium W1 trị tuyệt đối 0→1, 2→3, 4→5 — có +1 ngoài cửa delta giữa các lần (291: +2 nằm trong delta lần1); parent phán chuỗi đợt sạch 0 → 1 có tính cả hiện tượng này hay không.
- **P2 W7 không tái hiện**; reset webkit 1001 ms (291: 1386 ms), chromium 601 ms. P5 webkit 6 mẫu ~1,2 s (291: 5 mẫu) — stall webkit nhích lên nhẹ; P4 webkit đồng bộ chậm tiếp (6,4/20,4/18,6 s) cần theo dõi.
- **Suite fake lấy boot sống:** bootcheck 16/16 trên 33648f3b. F-282-T8-1 không lặp lại.
