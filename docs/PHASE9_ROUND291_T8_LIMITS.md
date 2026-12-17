# PHASE9 ROUND 291 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness 5/5 exit=0 trên boot 0fb50db0 (launch 09:14:58Z sau DECODE GO 09:14:23Z, gate W1/DECODE vắng; ALL DONE 09:29:59Z): webkit 84l10/85m4 + chromium 84l10/85m4/86n2 đều 0; webkit E4 PASS đợt ba liên tiếp (ct cuối 4, restart 4→4, ended=true), chromium E4 PASS (ct 4, 5→5, ended=true); P2 W7 KHÔNG tái hiện cả hai engine (webkit reset 1386 ms, chromium 606 ms, extraEvents=[]); P5 webkit 5 mẫu (~1,0 s), chromium 0 mẫu. O8 KHÔNG FULL — gate poll=1 bằng thay-thế-chuẩn harness (F-245-T8-1, KHÔNG phải poll-PASS T56; gst_deb=269, inspect=0, dpkg=2), WebKit attempt1 exit=2 (S0 PASS, S1 FAIL không đo được rect checkbox auto-proxy + Target crashed) + probe exit=2 (timeout chờ project mẫu tự load) + attempt2 exit=2 (timeout project mẫu, 0 result), Chromium 21/21, O8 DONE 09:39:55Z. F-268-T8-3: 1/15 delta +2 (chromium W1-lần1 0→2) — tái hiện đợt ba liên tiếp, chuỗi đợt sạch GIỮ 0. Đề xuất: O8 GIỮ 0; 84l10-clean 2 → 3; 86n2-clean 34 → 35; stall 85m4 sạch đợt 36 theo thước P5. Boot mới 0fb50db0 (08:35:06Z, khả năng #290); suite fake lấy boot sống 16/16. 0 ghi trong cửa DECODE; W1 chưa mở suốt harness/O8/suite (phase-gate hold=0, mid-window=0).**
> Đợt mở 08:35:51Z 13/12/2026; FREEZE 10:35Z; hạn cứng 11:35Z. T8 nộp TRƯỚC FREEZE.

## §1. Verdict — ĐO MỚI 291 (parent quyết FINAL)

- **Harness 5/5** (boot 0fb50db0, launch 09:14:58Z, ALL DONE 09:29:59Z, phase-gate 17 kiểm / 0 hold / 0 mid-window): `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.
  - webkit 84l10 exit=0 (09:15:01–09:17:14Z): W1 delta +1 cả ba (0→1→2→3), W2 PASS Δ=0 (playhead cuối 30), **E4 PASS** (4→4, ct cuối 4, ended=true, errors=0).
  - webkit 85m4 exit=0 (09:17:30–09:21:08Z): P1/P3 PASS, **P2 PASS — W7 không tái hiện** (reset 1386 ms, extraEvents=[]), P4 delta +1 cả ba (đồng bộ 9,3/14,8/12,7 s — chậm hơn 290: 2,4/5,9/5,2 s), **P5 PASS 5 mẫu (~1,0 s)**.
  - chromium 84l10 exit=0 (09:21:24–09:22:58Z): W1-lần1 **delta +2 (0→2)**, lần2 +1 (2→3), lần3 +1 (3→4); W2 PASS Δ=0; E4 PASS (5→5, ct 4, ended=true).
  - chromium 85m4 exit=0 (09:23:14–09:25:38Z): P1/P2 (reset 606 ms)/P3 PASS, P4 +1 cả ba (đồng bộ 1,3/1,2/0,6 s), P5 PASS 0 mẫu.
  - chromium 86n2 exit=0 (09:25:53–09:29:59Z): P3/P4 (+1 cả ba, đồng bộ 1,0/0,6/1,1 s)/P5 (0 mẫu) PASS, P6 không-kẹt (playhead 30, ct 30 suốt 90 s + after-landing).
- **O8 KHÔNG FULL:** driver launch 09:30:07Z, O8-GATE poll=1 09:30:14Z postboot=1 **bằng thay-thế-chuẩn harness-6/6-on-boot (F-245-T8-1)** — không có poll-PASS/POSTBOOT_PASS cho boot này trong danh sách glob lúc gate (replay chưa xong: dpkg=2, inspect=0, gst_so=269 chỉ từ debroot). WebKit attempt1 09:30:14–09:30:30Z exit=2 (S0 PASS 3 clip; **S1 FAIL** toggle mouse "không đo được rect checkbox tự tạo proxy"; harnessError `page.setInputFiles: Target crashed`; JSON 1.511 B, 1 PASS + 1 FAIL), probe S1 09:30:30–09:34:42Z exit=2 (timeout chờ project mẫu tự load, last=null), attempt2 09:34:42–09:38:51Z exit=2 (timeout project mẫu, results=[], JSON 677 B), Chromium 09:38:51–09:39:55Z exit=0 **21/21**; phase-gate O8 10/0/0. Đề xuất chuỗi O8 **GIỮ 0** (parent 290 đã phán 1 → 0 vì lệch lane; đợt này T8 tự không full), parent quyết.
- **F-268-T8-3 — 1/15:** delta +2 duy nhất ở chromium W1-lần1 (0→2); 14 lần còn lại +1 (W1 webkit 3 + chromium 2; P4 webkit 3 + chromium 85m4 3 + 86n2 3). Nhẹ hơn 290 (3/15) nhưng tái hiện đợt ba liên tiếp (289: 1/15, 290: 3/15) — chuỗi đợt sạch **GIỮ 0**, chưa đóng.
- **P2 W7 (F-272-T8-3) — KHÔNG tái hiện** cả hai engine, extraEvents=[].
- **Đề xuất chuỗi:** O8 **GIỮ 0**; 84l10-clean **2 → 3** (E4 PASS cả hai engine, W2 Δ=0); 86n2-clean **34 → 35**; stall 85m4 **sạch đợt 36 theo P5**.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-290 §13 + §14.2 (m),(q)

- Đợt 290 (parent §14.2): harness 5/5 (webkit E4 PASS đợt hai, 84l10-clean 1→2); O8 lệch lane (T8 FULL PASS, T56 KHÔNG FULL) nên chuỗi O8 **1 → 0**; 86n2-clean 33→34; stall 85m4 sạch đợt 35; F-268-T8-3 3/15 chuỗi đợt sạch GIỮ 0; P2 W7 không tái hiện. (q)-290 bàn giao T8-291: harness/O8 (E4 webkit + F-268-T8-3 3/15 + P2 W7 theo dõi lại từ đầu; suite fake lấy boot sống).
- Boot khi đợt mở: **0fb50db0-77ee-47e0-ba54-75d1565067ac** (btime 1797150906 = 08:35:06Z, 45 giây trước khi đợt mở; khả năng #290 sau #289 60392758 của cuối đợt 290, parent phán số thứ tự). Không reboot giữa đợt tính tới lúc nộp (boot kiểm lại trước `.done`).

## §3. Kit — dựng trước S1, suite chờ GO, fake lấy boot sống

- Kit `round291-t8/` dựng từ round290-t8 ~08:37Z (chỉ script top-level .sh/.py/.mjs; sed round290→round291, 290t8→291t8, 290T8→291T8, t8-290-run→t8-291-run, ROUND290→ROUND291, boot UUID → 0fb50db0-…, btime → 1797150906, waiter deadline → 10:10Z, wait-gate 07:35→10:35; O8 driver GIỮ glob round290-t56/t5 + BỔ SUNG round291-t56/t5; bash -n + py_compile + node --check OK). Gate-check pre-kit PASS 08:37:02Z, trước marker DECODE thấy 08:41:22Z.
- **Gate mọi đường marker:** gate-check/marker-gate/phase-gate kiểm đủ các đường DECODE/W1 (round291-t4, round291-p3, repo-1/hidden_files/round291-t4|p3, /tmp, repo-1, hidden_files gốc); waiter kiểm marker-gate mọi đường, `|| exit 1` mọi launch/ghi.
- **Suite fake lấy boot sống:** bootcheck **16/16 PASS trọn một lượt** (§9) trên boot 0fb50db0; waiter-glob boot test=0fb50db0.
- **F-282-T8-1 áp dụng:** không suite/harness/O8 nào launch trước DECODE GO + gate W1 vắng. Fixture rebuild sau GO exit=0 (09:14:53Z). Vite lock ticket `t8-round291`.

## §4. POSTBOOT — selfcheck hai thời điểm, replay chưa xong

- **Selfcheck lúc kit xong 08:37:18Z (+2 phút sau boot):** 0/6 lib, gst-inspect VẮNG, plugin dir 0, dpkg 2, cache 0, lists 5 — replay chưa chạy xong.
- **Selfcheck sau DECODE GO 09:14:28Z:** vẫn 0/6 lib, gst-inspect VẮNG, plugin dir 0, libgst* 0, dpkg **2**, cache 0, lists 5, gst-plugin-scanner VẮNG. Kiểm lại 09:46:00Z: dpkg vẫn 2, plugin dir hệ thống 0, gst-inspect vẫn vắng — **replay/POSTBOOT boot này chưa xong tính tới lúc T8 nộp** (khác 290: xong trước DECODE GO). O8-GATE vì vậy qua bằng thay-thế-chuẩn harness (F-245-T8-1), không phải poll-PASS thật. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — 5/5

- Waiter: start 08:37:22Z, DECODE-MARKER-SEEN 08:41:22Z (`/tmp/DECODE-MEASURING`), **DECODE-GO 09:14:23Z**; gate-check post-go PASS 09:14:28Z (W1 chưa mở), selfcheck + fixtures + pre-harness PASS, launch 09:14:58Z, ALL DONE 09:29:59Z, phase-gate 17/0/0, không live_diags.
- Chi tiết pha ở §1. Điểm đáng ghi: webkit E4 PASS đợt ba liên tiếp; F-268-T8-3 nhẹ lại 1/15 (290: 3/15) nhưng chưa sạch; P5 webkit 5 mẫu ~1,0 s (290: 6 mẫu ~1,2 s) vẫn PASS theo thước P5; P4 webkit đồng bộ chậm 9,3/14,8/12,7 s (290: 2,4/5,9/5,2 s) — theo dõi xu hướng, verdict pha vẫn PASS.
- Src lúc nộp: preview.tsx `0160a9e2` (không đổi từ 290; O8 driver ghi cùng md5 lúc launch), styles.css `6252a9a3` không đổi, stabilizePreview.ts `9f580d2e` lúc nộp (đổi trong đợt từ `5c73c1d9` lúc đợt mở, mtime 09:31:07Z — sau harness ALL DONE 09:29:59Z, trong lúc O8 chạy, lane khác; harness serve vite dev src). Bundle dist lúc nộp: `index-Dv4FYc5Y.js` 1.863.604 B / `42d07fbf` (mtime 08:38Z — cùng bundle 290, không phải T8 rebuild; harness không serve bundle).

## §6. O8 — KHÔNG FULL (webkit exit=2 ×2 + probe, chromium 21/21)

- Driver 09:30:07–09:39:55Z, gate poll=1 PASS ngay bằng thay-thế-chuẩn harness (POSTBOOT thật chưa có trên boot 0fb50db0 — §4). WebKit attempt1 FAIL S1 + Target crashed, probe timeout project mẫu, attempt2 timeout project mẫu 0 result; Chromium đối chứng 21/21 cùng bundle/src — trang/app phía chromium ổn, lỗi nằm phía WebKit/boot lạnh chưa replay. Không retry mù thêm ngoài attempt2 theo driver. Đề xuất O8 **GIỮ 0**.

## §7. Stall + chuỗi — tổng hợp

- **Stall 85m4: đề xuất SẠCH đợt 36 theo P5** (wk 5 mẫu ~1,0 s, cr 0 mẫu, extraEvents=[]; W7 không tái hiện).
- **86n2-clean 34 → 35; 84l10-clean 2 → 3** (đề xuất).
- **F-268-T8-3: 1/15** — chuỗi đợt sạch **GIỮ 0**.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js` 1.863.604 B / `42d07fbf` mtime 08:38Z (không đổi từ 290); preview.tsx `0160a9e2` không đổi, styles.css không đổi, stabilizePreview.ts `5c73c1d9` → `9f580d2e` trong đợt (09:31:07Z, sau harness). Verdict gắn với src như đã serve từng pha.

## §9. Suite kiểm kit — chạy SAU GO

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21/0/0** (boot test=0fb50db0, exit 09:44:01Z) |
| test-o8gate-glob | **9/9** (09:44:13Z) |
| test-fail-loud | **50/0/0** (09:44:31Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP trọn một lượt** (09:45:42Z) — fake lấy boot sống 0fb50db0 |

- RAM sampler harness: `smoke/ram-291t8-webkit.log` 32 dòng.

## §10. Đối chiếu lane khác (đọc đĩa)

- Lúc T8 nộp đã có LIMITS P1, P3, T01, T1, T2, T5, T7, T9 (8 lane). Không có poll-PASS T56 cho boot 0fb50db0 lúc O8-GATE (gate qua thay-thế-chuẩn). Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1 — 0 ghi trong cửa

- DECODE marker thấy 08:41:22Z, GO 09:14:23Z. T8 không launch suite/harness/O8 trước GO; waiter chỉ poll stdout, không ghi file khi marker hiện. Kit dựng + selfcheck đầu trước marker. **0 ghi của T8 trong cửa DECODE.**
- W1 chưa mở tại DECODE GO và suốt harness/O8/suite (phase-gate harness 17/0/0, O8 10/0/0 — 0 hold, 0 mid-window). Nếu W1 mở sau khi T8 nộp, T8 không còn ghi gì nữa ngoài 3 cờ đã nộp trước FREEZE.
- Mọi launch/ghi đều có marker-gate/gate-check mọi đường marker `|| exit 1` cùng lệnh: pre-kit, pre-patch, pre-selfcheck, post-go, pre-fixtures, pre-harness, pre-o8, pre-suite ×4, pre-limits.

## §12. Bảng nộp đợt 291

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND291_T8_LIMITS.md` | gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `docs/PHASE9_ROUND291_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round291-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo: **0fb50db0**; kiểm lại trước `.done`.
- Harness **5/5**; O8 **KHÔNG FULL (webkit exit=2 ×2, chromium 21/21)**, đề xuất **GIỮ 0**; 84l10-clean **2 → 3**; 86n2-clean **34 → 35**; stall 85m4 **sạch đợt 36**; **F-268-T8-3 1/15, chuỗi đợt sạch GIỮ 0; P2 W7 không tái hiện.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND291_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round291-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Boot mới ngay trước đợt mở** (0fb50db0 08:35:06Z) và **replay không xong suốt đợt tính tới lúc nộp** (dpkg=2, 0/6 lib, gst-inspect vắng ở cả selfcheck đầu, sau GO và 09:46Z) — khác 290 (xong trước GO). Harness webkit vẫn 5/5 (debroot), nhưng O8 WebKit crash S1/timeout project mẫu cả attempt1/probe/attempt2 trong khi Chromium 21/21.
- **O8-GATE qua bằng thay-thế-chuẩn, không phải POSTBOOT thật** — ghi rõ để parent không đọc thành poll-PASS; O8 KHÔNG FULL nên chuỗi đề xuất GIỮ 0, không cần phán thay-thế có đủ điều kiện tính chuỗi hay không đợt này.
- **WebKit E4 PASS đợt ba liên tiếp**; **F-268-T8-3 nhẹ lại 1/15** (290: 3/15; lần +2 duy nhất vẫn chromium W1-lần1) nên chuỗi đợt sạch giữ 0.
- **P2 W7 không tái hiện**; reset webkit 1386 ms (290: 1471 ms), chromium 606 ms. P5 webkit 5 mẫu ~1,0 s (290: 6 mẫu) — xu hướng stall webkit không nặng thêm; P4 webkit đồng bộ chậm lại (9,3/14,8/12,7 s) cần theo dõi.
- **Suite fake lấy boot sống:** bootcheck 16/16 trên 0fb50db0. F-282-T8-1 không lặp lại.
