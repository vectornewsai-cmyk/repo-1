# PHASE9 ROUND 290 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness 5/5 exit=0 trên boot 8342a40f (launch 06:18:07Z sau DECODE GO 06:17:33Z, gate W1/DECODE vắng; ALL DONE 06:35:30Z): webkit 84l10/85m4 + chromium 84l10/85m4/86n2 đều 0; webkit E4 PASS (ct cuối 4, restart 3→3, ended=true), chromium E4 PASS (ct 3,923, 6→6); P2 W7 KHÔNG tái hiện cả hai engine (webkit reset 1471 ms, chromium 598 ms, extraEvents=[]); P5 webkit 6 mẫu (~1,2 s), chromium 0 mẫu. O8 FULL PASS — gate poll=1 postboot=1 (poll-PASS T56 boot 8342a40f, gst_so=269, inspect=1624, dpkg=1569), WebKit attempt1 21/21 + attempt2 21/21 + Chromium 21/21, O8 DONE 06:39:17Z. F-268-T8-3: 3/15 delta +2 (chromium W1-lần1 0→2, W1-lần2 2→4, P4-85m4-lần1 +2) — tái hiện, chuỗi đợt sạch GIỮ 0. Đề xuất: O8 1 → 2; 84l10-clean 1 → 2; 86n2-clean 33 → 34; stall 85m4 sạch đợt 35 theo thước P5. Boot mới 8342a40f (05:32:39Z, khả năng #288); suite fake lấy boot sống 16/16. 0 ghi trong cửa DECODE; W1 chưa mở suốt harness/O8/suite (phase-gate hold=0, mid-window=0).**
> Đợt mở 05:35:51Z 13/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z. T8 nộp TRƯỚC FREEZE.

## §1. Verdict — ĐO MỚI 290 (parent quyết FINAL)

- **Harness 5/5** (boot 8342a40f, launch 06:18:07Z, ALL DONE 06:35:30Z, phase-gate 17 kiểm / 0 hold / 0 mid-window): `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`. Lock vite chromium 84l10 chờ 06:23:27–06:27:51Z mới acquire (lane khác giữ).
  - webkit 84l10 exit=0 (06:18:11–06:19:53Z): W1 delta +1 cả ba, W2 PASS Δ=0 (playhead cuối 30), **E4 PASS** (3→3, ct cuối 4, ended=true, errors=0).
  - webkit 85m4 exit=0 (06:20:08–06:23:26Z): P1/P3 PASS, **P2 PASS — W7 không tái hiện** (reset 1471 ms, extraEvents=[]), P4 delta +1 cả ba (đồng bộ 2,4/5,9/5,2 s), **P5 PASS 6 mẫu (~1,2 s)**.
  - chromium 84l10 exit=0 (06:27:51–06:28:52Z): W1-lần1 **delta +2 (0→2)**, lần2 **+2 (2→4)**, lần3 +1 (4→5); W2 PASS Δ=0; E4 PASS (6→6, ct 3,923, ended=false).
  - chromium 85m4 exit=0 (06:29:07–06:31:21Z): P1/P2 (reset 598 ms)/P3 PASS, P4 **+2/+1/+1**, P5 PASS 0 mẫu.
  - chromium 86n2 exit=0 (06:31:36–06:35:29Z): P3/P4 (+1 cả ba)/P5 (0 mẫu) PASS, P6 không-kẹt (playhead 30, ct 30 suốt 90 s + after-landing).
- **O8 FULL PASS:** driver launch 06:35:38Z, O8-GATE poll=1 06:35:45Z postboot=1 (`round290-t56/t5-postboot-poll0-8342a40f.log` poll-PASS (iii), gst_so=269, inspect=1624, dpkg=1569) → GATE-PASS ngay. WebKit attempt1 06:35:45–06:37:00Z exit=0 **21/21**, attempt2 06:37:00–06:38:06Z exit=0 **21/21**, Chromium 06:38:06–06:39:17Z exit=0 **21/21**; phase-gate O8 8/0/0. S1 PASS cả hai attempt WebKit (click lần 2). Đề xuất chuỗi O8 **1 → 2**, parent quyết.
- **F-268-T8-3 — 3/15:** delta +2 ở chromium W1-lần1 (0→2), W1-lần2 (2→4) và P4-85m4-lần1; 12 lần còn lại +1 (W1 webkit 3 + chromium 1; P4 webkit 3 + chromium 85m4 2 + 86n2 3). Tái hiện đợt hai liên tiếp (289: 1/15) — chuỗi đợt sạch **GIỮ 0**, chưa đóng.
- **P2 W7 (F-272-T8-3) — KHÔNG tái hiện** cả hai engine, extraEvents=[].
- **Đề xuất chuỗi:** O8 **1 → 2**; 84l10-clean **1 → 2** (E4 PASS cả hai engine, W2 Δ=0); 86n2-clean **33 → 34**; stall 85m4 **sạch đợt 35 theo P5**.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-289 §13 + §14.2 (m),(q)

- Đợt 289 (parent §14.2): harness 5/5 (webkit E4 PASS, 84l10-clean 0→1); O8 FULL PASS cả hai lane, chuỗi 0→1; 86n2-clean 32→33; stall 85m4 sạch đợt 34; F-268-T8-3 1/15 chuỗi đợt sạch 1→0; P2 W7 không tái hiện. (q)-289 bàn giao T8-290: harness/O8 (E4 webkit + F-268-T8-3 + P2 W7 theo dõi lại từ đầu; suite fake lấy boot sống).
- Boot khi đợt mở: **8342a40f-2f18-4727-a2e5-d5da3771fc1c** (btime 1797139959 = 05:32:39Z, 3 phút 12 giây trước khi đợt mở; khả năng #288, parent phán số thứ tự). Không reboot giữa đợt tính tới lúc nộp (boot kiểm lại trước `.done`).

## §3. Kit — dựng trước S1, suite chờ GO, fake lấy boot sống

- Kit `round290-t8/` dựng từ round289-t8 ~05:37Z (chỉ script top-level .sh/.py/.mjs; sed round289→round290, 289t8→290t8, boot UUID → 8342a40f-…, btime → 1797139959; O8 driver GIỮ glob round289-t56/t5 + BỔ SUNG round290-t56/t5; waiter deadline 07:10Z, wait-gate 07:35; bash -n + py_compile + node --check OK). Gate-check pre-kit PASS 05:36:56–05:37:56Z, trước marker DECODE thấy 05:41:02Z.
- **Gate mọi đường marker:** gate-check/marker-gate/phase-gate bổ sung `round290-p3/DECODE-MEASURING` + `repo-1/hidden_files/round290-t4|p3/DECODE-MEASURING` + `repo-1/hidden_files/round290-t4/W1-ACTIVE` + `repo-1/hidden_files/W1-ACTIVE` ngoài các đường cũ (/tmp, repo-1, hidden_files, round290-t4); waiter thay kiểm /tmp đơn lẻ bằng marker-gate mọi đường, `|| exit 1` mọi launch/ghi.
- **Suite fake lấy boot sống:** bootcheck **16/16 PASS trọn một lượt** (§9) trên boot 8342a40f; waiter-glob boot test=8342a40f.
- **F-282-T8-1 áp dụng:** không suite/harness/O8 nào launch trước DECODE GO + gate W1 vắng. Fixture rebuild sau GO exit=0 (06:18:02Z). Vite lock ticket `t8-round290`.

## §4. POSTBOOT — selfcheck hai thời điểm

- **Selfcheck lúc kit xong 05:37:57Z (+5 phút sau boot):** 0/6 lib, gst-inspect VẮNG, plugin dir 0, dpkg 2, cache 180, lists 3 — replay chưa chạy xong.
- **Selfcheck sau DECODE GO 06:17:38Z:** 6/6 lib, **gst-inspect CÓ (1624 plugin)**, plugin dir **269**, libgst* 79, dpkg **1569**, cache 180, lists 62, gst-plugin-scanner VẮNG. O8-GATE xác nhận postboot=1 poll-PASS T56 cùng boot. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — 5/5

- Waiter: start 05:38:02Z, DECODE-MARKER-SEEN 05:41:02Z (`/tmp/DECODE-MEASURING`), **DECODE-GO 06:17:33Z**; gate-check post-go PASS 06:17:38Z (W1 chưa mở — T4 poll vẫn chạy, chưa có cửa yên), selfcheck + fixtures + pre-harness PASS, launch 06:18:07Z, ALL DONE 06:35:30Z, phase-gate 17/0/0, không live_diags.
- Chi tiết pha ở §1. Điểm đáng ghi: webkit E4 PASS đợt hai liên tiếp; chromium delta +2 ba lần (F-268-T8-3 nặng hơn 289); P5 webkit 6 mẫu (~1,2 s, 289: 3 mẫu ~0,6 s) vẫn PASS theo thước P5.
- Src lúc nộp: preview.tsx `0160a9e2` (đổi trong đợt từ `412344ed` của 289 — lane khác; O8 driver ghi cùng md5 lúc launch), styles.css `6252a9a3` không đổi, stabilizePreview.ts `5c73c1d9` (289 nộp `a32b4238`; harness serve vite dev src). Bundle dist lúc nộp: `index-Dv4FYc5Y.js` 1.863.604 B (mtime 05:38Z — cùng bundle 289, không phải T8 rebuild; harness không serve bundle).

## §6. O8 — FULL PASS 21/21 × 3

- Driver 06:35:38–06:39:17Z, gate poll=1 PASS ngay (POSTBOOT thật PASS trên boot 8342a40f — không cần thay-thế-chuẩn F-245-T8-1, dù harness 5/5 cũng thỏa). WebKit attempt1/2 đều 21/21 (S1 PASS, click lần 2), Chromium 21/21. Không probe S1 (attempt1 PASS bỏ qua probe theo driver). Đề xuất O8 **1 → 2**.

## §7. Stall + chuỗi — tổng hợp

- **Stall 85m4: đề xuất SẠCH đợt 35 theo P5** (wk 6 mẫu ~1,2 s, cr 0 mẫu, extraEvents=[]; W7 không tái hiện).
- **86n2-clean 33 → 34; 84l10-clean 1 → 2** (đề xuất).
- **F-268-T8-3: 3/15** — chuỗi đợt sạch **GIỮ 0**.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js` 1.863.604 B mtime 05:38Z (không đổi từ 289); preview.tsx đổi trong đợt (`412344ed` → `0160a9e2`), styles.css không đổi, stabilizePreview.ts `a32b4238` → `5c73c1d9`. Verdict gắn với src như đã serve từng pha.

## §9. Suite kiểm kit — chạy SAU GO

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21/0/0** (boot test=8342a40f, exit 06:43:23Z) |
| test-o8gate-glob | **9/9** (06:43:33Z) |
| test-fail-loud | **50/0/0** (06:43:48Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP trọn một lượt** (06:44:58Z) — fake lấy boot sống 8342a40f |

- RAM sampler harness: `smoke/ram-290t8-webkit.log` 37 dòng.

## §10. Đối chiếu lane khác (đọc đĩa)

- Lúc T8 nộp đã có LIMITS P1, P3, T01, T1, T2, T56, T5, T7, T9 (9 lane). O8-GATE dùng poll-PASS của T56 boot 8342a40f. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1 — 0 ghi trong cửa

- DECODE marker thấy 05:41:02Z, GO 06:17:33Z. T8 không launch suite/harness/O8 trước GO; waiter chỉ poll stdout, không ghi file khi marker hiện. Kit dựng + selfcheck đầu trước marker. **0 ghi của T8 trong cửa DECODE.**
- W1 chưa mở tại DECODE GO và suốt harness/O8/suite (phase-gate harness 17/0/0, O8 8/0/0 — 0 hold, 0 mid-window; T4 poll #91 06:45:35Z vẫn chưa có cửa). Nếu W1 mở sau khi T8 nộp, T8 không còn ghi gì nữa ngoài 3 cờ đã nộp trước FREEZE.
- Mọi launch/ghi đều có marker-gate/gate-check mọi đường marker `|| exit 1` cùng lệnh: pre-kit, pre-patch, pre-selfcheck, post-go, pre-fixtures, pre-harness, pre-o8, pre-suite ×4, pre-limits.

## §12. Bảng nộp đợt 290

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND290_T8_LIMITS.md` | gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `docs/PHASE9_ROUND290_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round290-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo: **8342a40f**; kiểm lại trước `.done`.
- Harness **5/5**; O8 **FULL PASS 21/21 ×3**, đề xuất **1 → 2**; 84l10-clean **1 → 2**; 86n2-clean **33 → 34**; stall 85m4 **sạch đợt 35**; **F-268-T8-3 3/15, chuỗi đợt sạch GIỮ 0; P2 W7 không tái hiện.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND290_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round290-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Boot mới ngay trước đợt mở** (8342a40f 05:32:39Z): selfcheck +5 phút thấy replay chưa xong (0/6 lib, dpkg 2), tới DECODE GO đã đủ 6/6 + gst 1624/269 + dpkg 1569 — POSTBOOT PASS thật, O8 không cần thay-thế-chuẩn.
- **W1 không mở cùng DECODE GO** (khác 289): gate PASS vì W1 vắng, phase-gate từng pha sẵn sàng HOLD nếu W1 mở giữa chừng; thực tế hold=0/mid=0 suốt harness/O8/suite.
- **O8 FULL PASS đợt hai liên tiếp** (21/21 ×3) — đề xuất chuỗi 1 → 2.
- **WebKit E4 PASS đợt hai liên tiếp**; **F-268-T8-3 nặng hơn: 3/15** (289: 1/15; cả ba +2 đều chromium) nên chuỗi đợt sạch giữ 0.
- **P2 W7 không tái hiện**; reset webkit 1471 ms (289: 851 ms), chromium 598 ms. P5 webkit 6 mẫu ~1,2 s (289: 3 mẫu) — theo dõi xu hướng stall webkit.
- **Suite fake lấy boot sống:** bootcheck 16/16 trên 8342a40f. F-282-T8-1 không lặp lại.
