# PHASE9 ROUND 293 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness 5/5 exit=0 trên boot 002c376c (launch 15:15:12Z sau DECODE GO bền 15:14:20Z, gate W1/DECODE vắng; ALL DONE 15:30:27Z): webkit 84l10/85m4 + chromium 84l10/85m4/86n2 đều 0; webkit E4 PASS đợt năm liên tiếp (ct cuối 4, restart 3→3, ended=true), chromium E4 PASS (ct 4, 5→5, ended=true); P2 W7 KHÔNG tái hiện cả hai engine (webkit reset 1572 ms, chromium 518 ms, extraEvents=[]); P5 webkit 5 mẫu (~1,0 s), chromium 0 mẫu. O8 KHÔNG FULL — gate poll=1 bằng thay-thế-chuẩn harness (F-245-T8-1, KHÔNG phải poll-PASS T56; gst_deb=269, inspect=0, dpkg=646), WebKit attempt1 exit=2 (S1 FAIL + setInputFiles Target crashed) + probe exit=2 (timeout project mẫu) + attempt2 exit=2 (S1 FAIL + Target crashed), Chromium 21/21, O8 DONE 15:36:30Z. F-268-T8-3 TÁI HIỆN 1/15 delta +2 (chromium 85m4 P4-lần1; 14 delta còn lại +1) — chuỗi đợt sạch đề xuất 1 → 0. Đề xuất: O8 GIỮ 0; 84l10-clean 4 → 5; 86n2-clean 36 → 37; stall 85m4 sạch đợt 38 theo thước P5. Boot mới 002c376c (14:35:08Z, khả năng #293 sau #292 của đợt 292); suite fake lấy boot sống 16/16. 0 ghi trong cửa DECODE (vắng thoáng qua 14:44:49Z bị waiter 3-poll chặn, không GO giả); W1 chưa mở suốt harness/O8/suite (phase-gate hold=0, mid-window=0).**
> Đợt mở 14:35:51Z 13/12/2026; FREEZE 16:35Z; hạn cứng 17:35Z. T8 nộp TRƯỚC FREEZE.

## §1. Verdict — ĐO MỚI 293 (parent quyết FINAL)

- **Harness 5/5** (boot 002c376c, launch 15:15:12Z, ALL DONE 15:30:27Z, phase-gate 17 kiểm / 0 hold / 0 mid-window): `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.
  - webkit 84l10 exit=0 (15:15:17–15:18:03Z): W1 delta +1 cả ba (0→1→2→3), W2 PASS Δ=0 (playhead cuối 30), **E4 PASS** (3→3, ct cuối 4, ended=true, errors=0).
  - webkit 85m4 exit=0 (15:18:18–15:21:57Z): P1/P3 PASS, **P2 PASS — W7 không tái hiện** (reset 1572 ms, extraEvents=[]), P4 delta +1 cả ba (đồng bộ 7,0/9,7/12,4 s — tốt hơn 292: 6,4/20,4/18,6 s ở lần2/3), **P5 PASS 5 mẫu (~1,0 s)**.
  - chromium 84l10 exit=0 (15:22:13–15:23:36Z): W1 delta **+1 cả ba** (0→1, 2→3, 4→5 — trị tuyệt đối nhảy thêm +1 giữa các lần ngoài cửa delta đo, như 292), W2 PASS Δ=0; E4 PASS (5→5, ct 4, ended=true).
  - chromium 85m4 exit=0 (15:23:52–15:26:06Z): P1/P2 (reset 518 ms)/P3 PASS, P4 **delta +2 lần1** rồi +1/+1 (đồng bộ 1,1/0,6/0,6 s), P5 PASS 0 mẫu.
  - chromium 86n2 exit=0 (15:26:21–15:30:27Z): P3/P4 (+1 cả ba, đồng bộ 0,7/1,1/0,6 s)/P5 (0 mẫu) PASS, P6 không-kẹt (playhead 30, ct 30 suốt 90 s + after-landing).
- **O8 KHÔNG FULL:** driver launch 15:30:35Z, O8-GATE poll=1 15:30:43Z postboot=1 **bằng thay-thế-chuẩn harness-6/6-on-boot (F-245-T8-1)** — không có poll-PASS/POSTBOOT_PASS cho boot này trong danh sách glob lúc gate (inspect=0, gst_so=269 từ debroot, dpkg=646). WebKit attempt1 15:30:43–15:31:00Z exit=2 (S1 FAIL tắt auto-proxy "không đo được rect checkbox" + `page.setInputFiles: Target crashed`; JSON 1.511 B), probe S1 15:31:00–15:35:14Z exit=2 (timeout chờ project mẫu tự load), attempt2 15:35:14–15:35:27Z exit=2 (S1 FAIL + Target crashed; JSON 1.511 B), Chromium 15:35:27–15:36:30Z exit=0 **21/21**; phase-gate O8 10/0/0. Đề xuất chuỗi O8 **GIỮ 0**, parent quyết.
- **F-268-T8-3 — 1/15 TÁI HIỆN:** delta +2 ở chromium 85m4 P4-lần1; 14/15 delta còn lại +1 (W1 webkit 3 + chromium 3; P4 webkit 3 + chromium 85m4 2 + 86n2 3). Sau đợt sạch 292 (0/15), chuỗi đợt sạch đề xuất **1 → 0**, chưa đóng hẳn.
- **P2 W7 (F-272-T8-3) — KHÔNG tái hiện** cả hai engine, extraEvents=[].
- **Đề xuất chuỗi:** O8 **GIỮ 0**; 84l10-clean **4 → 5** (E4 PASS cả hai engine, W2 Δ=0); 86n2-clean **36 → 37**; stall 85m4 **sạch đợt 38 theo P5**.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-292 §13 + §14.2 (m),(q)

- Đợt 292 (parent §14.2 (m)): harness 5/5 (webkit E4 PASS đợt bốn, 84l10-clean 3→4); O8 KHÔNG FULL cả hai lane, chuỗi O8 GIỮ 0; 86n2-clean 35→36; stall 85m4 sạch đợt 37; F-268-T8-3 0/15 chuỗi đợt sạch 0→1; P2 W7 không tái hiện. (q)-292 bàn giao T8-293: harness/O8 (E4 webkit + F-268-T8-3 0/15 + P2 W7 theo dõi lại từ đầu).
- Boot khi đợt mở: **002c376c-8ae0-4905-9939-3da91723111d** (btime 1797172508 = 14:35:08Z, ~43 s trước khi đợt mở; khả năng #293 sau #292 33648f3b của đợt 292, parent phán số thứ tự). Không reboot giữa đợt tính tới lúc nộp (boot kiểm lại trước `.done`).

## §3. Kit — dựng trước marker, suite chờ GO, fake lấy boot sống

- Kit `round293-t8/` dựng từ round292-t8 ~14:37Z (chỉ script top-level .sh/.py/.mjs, 25 file; sed round292→round293, 292t8→293t8, 292T8→293T8, t8-292-run→t8-293-run, ROUND292→ROUND293, T8-292→T8-293, boot UUID → 002c376c-…, btime → 1797172508, waiter deadline → 16:10Z epoch 1797178200, wait-gate 13:35→16:35; O8 driver GIỮ glob round292-t56/t5 + BỔ SUNG round293-t56/t5; bash -n + py_compile + node --check OK). Marker-scan pre-kit CLEAR 14:37Z, trước marker DECODE thấy 14:41:49Z. Waiter vá đòi **3 poll vắng liên tiếp cách 30 s** mới GO (bài học GO giả 292).
- **Gate mọi đường marker:** gate-check/marker-gate/phase-gate kiểm đủ các đường DECODE/W1 (round293-t4, round293-p3, repo-1/hidden_files/round293-t4|p3, /tmp, repo-1, hidden_files gốc); `|| exit 1` mọi launch/ghi.
- **Suite fake lấy boot sống:** bootcheck **16/16 PASS trọn một lượt** (§9) trên boot 002c376c; waiter-glob boot test=002c376c.
- **F-282-T8-1 áp dụng:** không suite/harness/O8 nào launch trước DECODE GO bền + gate W1 vắng. Fixture rebuild sau GO exit=0 (15:15:07Z). Vite lock ticket `t8-round293`.

## §4. POSTBOOT — selfcheck hai thời điểm, replay tiến trong cửa DECODE

- **Selfcheck lúc kit xong 14:37:39Z (+2,5 phút sau boot):** 0/6 lib, gst-inspect VẮNG, plugin dir 0, dpkg 2, cache 0, lists 3 — replay chưa chạy xong.
- **Selfcheck sau DECODE GO 15:14:25Z:** **6/6 lib CO**, plugin dir 31, libgst* 75, dpkg **547**, cache 64, lists 39; gst-inspect + gst-plugin-scanner vẫn VẮNG. Replay đã chạy trong cửa DECODE (như 292). O8-GATE 15:30:43Z vẫn qua bằng thay-thế-chuẩn harness (F-245-T8-1, dpkg=646, inspect=0), không phải poll-PASS thật trong glob. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — 5/5

- Waiter: start 14:37:49Z, DECODE-MARKER-SEEN 14:41:49Z (`/tmp/DECODE-MEASURING`), **vắng thoáng qua 14:44:49Z (poll 1/3) rồi marker hiện lại — waiter 3-poll chặn GO giả, 0 ghi**; vắng bền 15:13:20/15:13:50/15:14:20Z (3 poll liên tiếp), **DECODE-GO bền 15:14:20Z**; gate-check post-go PASS 15:14:25Z (W1 chưa mở), selfcheck + fixtures + pre-harness PASS, launch 15:15:12Z, ALL DONE 15:30:27Z, phase-gate 17/0/0, không live_diags.
- Chi tiết pha ở §1. Điểm đáng ghi: webkit E4 PASS đợt năm liên tiếp; F-268-T8-3 tái hiện 1/15 (chromium P4-lần1 +2); P5 webkit 5 mẫu ~1,0 s (292: 6 mẫu ~1,2 s) PASS theo thước P5; P4 webkit đồng bộ cải thiện 7,0/9,7/12,4 s (292: 6,4/20,4/18,6 s).
- Src lúc nộp: preview.tsx `0160a9e2` (không đổi từ 292; O8 driver ghi cùng md5 lúc launch), styles.css `6252a9a3` không đổi, stabilizePreview.ts `bad46846` lúc nộp (mtime 15:30:10Z — trong pha harness cuối, lane khác; harness serve vite dev src). Bundle dist lúc nộp: `index-Dv4FYc5Y.js` 1.863.604 B / `42d07fbf` (mtime 14:39Z — cùng hash bundle 292, không phải T8 rebuild; harness không serve bundle).

## §6. O8 — KHÔNG FULL (webkit exit=2 ×2, probe exit=2, chromium 21/21)

- Driver 15:30:35–15:36:30Z, gate poll=1 PASS ngay bằng thay-thế-chuẩn harness (POSTBOOT thật không có trong glob trên boot 002c376c — §4). Khác 292: WebKit chết nhanh exit=2 cả attempt1/attempt2 (292: exit=124 timeout 480 s) và probe cũng exit=2 timeout project mẫu (292: probe PASS); S1 FAIL tắt auto-proxy cả hai attempt + Target crashed ở setInputFiles. Chromium đối chứng 21/21 cùng bundle/src — lỗi nằm phía WebKit. Không retry mù thêm ngoài attempt2 theo driver. Đề xuất O8 **GIỮ 0**.

## §7. Stall + chuỗi — tổng hợp

- **Stall 85m4: đề xuất SẠCH đợt 38 theo P5** (wk 5 mẫu ~1,0 s, cr 0 mẫu, extraEvents=[]; W7 không tái hiện).
- **86n2-clean 36 → 37; 84l10-clean 4 → 5** (đề xuất).
- **F-268-T8-3: 1/15 tái hiện** — chuỗi đợt sạch đề xuất **1 → 0**.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js` 1.863.604 B / `42d07fbf` mtime 14:39Z (cùng hash 292); preview.tsx `0160a9e2` không đổi, styles.css không đổi, stabilizePreview.ts `bad46846` lúc nộp (mtime 15:30:10Z, sau phần lớn harness). Verdict gắn với src như đã serve từng pha.

## §9. Suite kiểm kit — chạy SAU GO

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21/0/0** (boot test=002c376c, exit 15:40:36Z) |
| test-o8gate-glob | **9/9** (15:40:46Z) |
| test-fail-loud | **50/0/0** (15:41:02Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP trọn một lượt** (15:42:13Z) — fake lấy boot sống 002c376c |

- RAM sampler harness: `smoke/ram-293t8-webkit.log` 33 dòng.

## §10. Đối chiếu lane khác (đọc đĩa)

- Lúc T8 nộp đã có LIMITS P1, P3, T01, T1, T2, T5, T7, T9 (8 lane). Không có poll-PASS T56 cho boot 002c376c lúc O8-GATE (gate qua thay-thế-chuẩn). Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1 — 0 ghi trong cửa

- DECODE marker thấy 14:41:49Z, vắng thoáng qua 14:44:49Z bị waiter 3-poll chặn (marker hiện lại trước poll 2/3, 0 ghi), GO bền 15:14:20Z. T8 không launch suite/harness/O8 trước GO bền; waiter/poll chỉ stdout, không ghi file khi marker hiện. Kit dựng + selfcheck đầu trước marker. **0 ghi của T8 trong cửa DECODE.**
- W1 chưa mở tại DECODE GO và suốt harness/O8/suite (phase-gate harness 17/0/0, O8 10/0/0 — 0 hold, 0 mid-window). Nếu W1 mở sau khi T8 nộp, T8 không còn ghi gì nữa ngoài 3 cờ đã nộp trước FREEZE.
- Mọi launch/ghi đều có marker-gate/gate-check mọi đường marker `|| exit 1` cùng lệnh: pre-kit scan, pre-patch, pre-syntax, pre-selfcheck, pre-waiter, post-go, pre-fixtures, pre-harness, pre-o8, pre-suite ×4, pre-limits.

## §12. Bảng nộp đợt 293

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND293_T8_LIMITS.md` | gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `docs/PHASE9_ROUND293_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round293-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo: **002c376c**; kiểm lại trước `.done`.
- Harness **5/5**; O8 **KHÔNG FULL (webkit exit=2 ×2, probe exit=2, chromium 21/21)**, đề xuất **GIỮ 0**; 84l10-clean **4 → 5**; 86n2-clean **36 → 37**; stall 85m4 **sạch đợt 38**; **F-268-T8-3 1/15 tái hiện, chuỗi đợt sạch đề xuất 1 → 0; P2 W7 không tái hiện.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND293_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round293-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Boot mới ngay trước đợt mở** (002c376c 14:35:08Z); replay chưa xong lúc kit (dpkg=2, 0/6 lib) nhưng **tiến trong cửa DECODE** (sau GO: 6/6 lib, dpkg=547; O8-GATE dpkg=646). Dù vậy O8 WebKit chết nhanh exit=2 cả hai attempt + probe exit=2 trong khi Chromium 21/21.
- **Vắng thoáng qua đầu cửa DECODE lặp lại** (14:44:49Z, ~3 phút sau khi thấy marker, như GO giả 292): waiter vá 3-poll vắng bền đã chặn — marker hiện lại trước poll 2/3, không GO, 0 ghi. Bài học 292 áp dụng đúng: GO phải bền + gate-check `|| exit 1` là chốt cuối.
- **O8-GATE qua bằng thay-thế-chuẩn, không phải POSTBOOT thật** — ghi rõ để parent không đọc thành poll-PASS; O8 KHÔNG FULL nên chuỗi đề xuất GIỮ 0.
- **WebKit E4 PASS đợt năm liên tiếp** (ct 4, ended=true — như 291, khác 292 ct 3,9 ended=false, verdict PASS như nhau); **F-268-T8-3 tái hiện 1/15** theo delta đo (chromium 85m4 P4-lần1 +2) sau một đợt sạch — chuỗi đợt sạch đề xuất 1 → 0. Chromium W1 trị tuyệt đối 0→1, 2→3, 4→5 lặp lại mẫu +1 ngoài cửa delta như 292.
- **P2 W7 không tái hiện**; reset webkit 1572 ms (292: 1001 ms), chromium 518 ms. P5 webkit 5 mẫu ~1,0 s (292: 6 mẫu) — stall webkit giảm nhẹ; P4 webkit đồng bộ cải thiện (7,0/9,7/12,4 s) sau hai đợt xấu đi.
- **Suite fake lấy boot sống:** bootcheck 16/16 trên 002c376c. F-282-T8-1 không lặp lại.
