# PHASE9 ROUND 294 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness 5/5 exit=0 trên boot 2f5e76e4 (launch 18:22:18Z sau DECODE GO bền 18:21:36Z, gate W1/DECODE vắng; ALL DONE 18:44:16Z): webkit 84l10/85m4 + chromium 84l10/85m4/86n2 đều 0; webkit E4 PASS đợt sáu liên tiếp (ct cuối 3,667, restart 3→3, ended=false), chromium E4 PASS (ct 3,993, 6→6, ended=false); P2 W7 KHÔNG tái hiện cả hai engine (webkit reset 1496 ms, chromium 598 ms, extraEvents=[]); P5 webkit 6 mẫu (~1,2 s, 1 restart ended-at-duration ở cuối clip), chromium 0 mẫu. O8 FULL PASS — gate poll=1 bằng poll-PASS THẬT của T56 (t5-postboot-poll0-2f5e76e4.log, inspect=1624, dpkg=1569, gst_so=269), WebKit attempt1 21/21 + attempt2 xác nhận 21/21, Chromium 21/21, O8 DONE 18:48:00Z, phase-gate O8 8/0/0. F-268-T8-3 KHÔNG tái hiện 0/15 (mọi delta +1) — chuỗi đợt sạch đề xuất 0 → 1. Đề xuất: O8 0 → 1; 84l10-clean 5 → 6; 86n2-clean 37 → 38; stall 85m4 sạch đợt 39 theo thước P5. Hai reboot trong đợt: d67b0731 17:35:05Z (46 s trước khi đợt mở) rồi 2f5e76e4 18:00:21Z GIỮA cửa DECODE (giết waiter 1, chỉ stdout, 0 ghi); suite fake lấy boot sống 2f5e76e4 (waiter-glob 21/0/0, bootcheck 16/0/0 trọn một lượt ở lần chạy thứ ba). 0 ghi trong cửa DECODE; W1 mở 3 cửa sau O8 (từ 18:52:31Z) làm suite fail-loud/bootcheck phải chạy lại — 0 ghi của T8 trong các cửa W1 (marker-gate hold + SKIP).**
> Đợt mở 17:35:51Z 13/12/2026; FREEZE 19:35Z; hạn cứng 20:35Z. T8 nộp TRƯỚC FREEZE.

## §1. Verdict — ĐO MỚI 294 (parent quyết FINAL)

- **Harness 5/5** (boot 2f5e76e4, launch 18:22:18Z, ALL DONE 18:44:16Z, phase-gate 17 kiểm / 0 hold / 0 mid-window): `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.
  - webkit 84l10 exit=0 (18:22:22–18:24:58Z): W1 delta +1 cả ba (0→1→2→3), W2 PASS Δ=0 (playhead cuối 29,967), **E4 PASS** (3→3, ct cuối 3,667, ended=false, errors=0).
  - webkit 85m4 exit=0 (start 18:31:41Z sau chờ vite lock từ 18:24:59Z, end 18:35:50Z): P1/P3 PASS, **P2 PASS — W7 không tái hiện** (reset 1496 ms, extraEvents=[]), P4 delta +1 cả ba (đồng bộ 7,0/4,8/19,2 s), **P5 6 mẫu (~1,2 s)** + 1 restart `ended-at-duration` (ct=30=dur, cuối clip tự nhiên).
  - chromium 84l10 exit=0 (18:36:05–18:37:28Z): W1 delta **+1 cả ba** (0→1, 2→3, 4→5 — trị tuyệt đối nhảy +1 giữa các lần ngoài cửa delta, như 292/293), W2 PASS Δ=0 (playhead 30); E4 PASS (6→6, ct 3,993, ended=false).
  - chromium 85m4 exit=0 (18:37:43–18:39:56Z): P1/P2 (reset 598 ms)/P3 PASS, P4 delta +1 cả ba (đồng bộ 1,2/0,6/1,1 s), P5 PASS 0 mẫu.
  - chromium 86n2 exit=0 (18:40:11–18:44:16Z): P3/P4 (+1 cả ba, đồng bộ 0,6/0,7/1,1 s)/P5 (0 mẫu) PASS, P6 không-kẹt (playhead 30, ct 30 suốt 90 s + after-landing).
- **O8 FULL PASS:** driver launch 18:44:24Z, O8-GATE poll=1 18:44:33Z postboot=1 **bằng poll-PASS thật của T56 trên boot 2f5e76e4** (`round294-t56/t5-postboot-poll0-2f5e76e4.log`, gst_so=269, gst_deb=269, inspect=1624, dpkg=1569) — khác 293 (thay-thế-chuẩn harness). WebKit attempt1 18:44:33–18:45:49Z exit=0 **21/21** (S1 PASS, JSON 10.253 B), attempt2 xác nhận 18:45:49–18:46:59Z exit=0 **21/21** (JSON 10.253 B), Chromium 18:46:59–18:48:00Z exit=0 **21/21** (JSON 12.618 B); phase-gate O8 8/0/0. Đề xuất chuỗi O8 **0 → 1**, parent quyết.
- **F-268-T8-3 — 0/15 KHÔNG tái hiện:** mọi delta +1 (W1 webkit 3 + chromium 3; P4 webkit 3 + chromium 85m4 3 + 86n2 3). Sau đợt 293 tái hiện 1/15, chuỗi đợt sạch đề xuất **0 → 1**, chưa đóng hẳn.
- **P2 W7 (F-272-T8-3) — KHÔNG tái hiện** cả hai engine, extraEvents=[].
- **Đề xuất chuỗi:** O8 **0 → 1**; 84l10-clean **5 → 6** (E4 PASS cả hai engine, W2 Δ=0); 86n2-clean **37 → 38**; stall 85m4 **sạch đợt 39 theo P5** (ghi rõ restart ended-at-duration ở P5 webkit để parent phán).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-293 §14.2 (a),(m),(q)

- Đợt 293 (parent §14.2 (m)): harness 5/5 (webkit E4 PASS đợt năm, 84l10-clean 4→5); O8 KHÔNG FULL cả hai lane, chuỗi O8 GIỮ 0; 86n2-clean 36→37; stall 85m4 sạch đợt 38; F-268-T8-3 tái hiện 1/15 chuỗi đợt sạch 1→0; P2 W7 không tái hiện. (q)-293 bàn giao T8-294: harness/O8 (E4 webkit + F-268-T8-3 1/15 + P2 W7 theo dõi lại từ đầu; suite fake lấy boot sống).
- Boot khi đợt mở: **d67b0731-22cb-4518-9e6b-0ed344bd6fcf** (btime 1797183305 = 17:35:05Z, 46 s trước khi đợt mở; khả năng #295 sau #294 c97ba2d7 của đợt 293, parent phán số thứ tự). **Reboot giữa đợt 18:00:21Z** sang boot **2f5e76e4-e24c-4dfe-9fa9-439bab7fa5c9** (btime 1797184821; khả năng #296) — giữa cửa DECODE, giết waiter 1 của T8. Mọi số đo harness/O8/suite trên boot 2f5e76e4 (boot kiểm lại trước `.done`).

## §3. Kit — dựng trước marker, suite chờ GO, fake lấy boot sống

- Kit `round294-t8/` dựng từ round293-t8 17:37:33Z (25 file script top-level .sh/.py/.mjs; sed round293→round294, 293t8→294t8, t8-293-run→t8-294-run, ROUND293→ROUND294, T8-293→T8-294, boot UUID → d67b0731-…, btime → 1797183305, waiter deadline → 19:10Z epoch 1797189000, wait-gate 16:35→19:35; O8 driver GIỮ glob round293-t56/t5 + BỔ SUNG round294-t56/t5; bash -n + py_compile + node --check OK 17:37:49Z). Marker-scan pre-kit CLEAR 17:37:33Z, trước marker DECODE thấy 17:42:29Z.
- **Mở rộng marker list theo brief 294:** gate-check/marker-gate/phase-gate/wait-gate/run-after-go kiểm thêm mọi biến thể DECODE-ACTIVE + W1-MEASURING (repo-1, hidden_files, /tmp, repo-1/hidden_files, round294-t4, round294-p3) ngoài W1-ACTIVE + DECODE-MEASURING sẵn có; `|| exit 1` mọi launch/ghi.
- **Waiter lấy boot sống sau GO:** run-after-go export `T8_EXPECT_BOOT/BTIME` từ boot hiện tại tại thời điểm DECODE GO (vá đợt này) — nhờ đó reboot giữa cửa DECODE không làm harness/O8/suite chết vì EXPECT_BOOT cũ; boot-check vẫn so EXPECT với boot sống lúc driver start.
- **Suite fake lấy boot sống:** waiter-glob boot test=2f5e76e4, bootcheck **16/16 trọn một lượt** (§9). Fixture rebuild sau GO exit=0 (18:22:13Z). Vite lock ticket `t8-round294` (claim file xvfb còn tên cũ `claim-t8-291-2f5e76e4.txt` — cosmetic, không ảnh hưởng đo).

## §4. POSTBOOT — selfcheck hai boot, replay tiến nhanh

- **Selfcheck lúc kit xong 17:37:55Z (boot d67b0731, +2,8 phút sau boot):** **6/6 lib CO**, plugin dir 269, libgst* 79, dpkg **1388**, cache 180, lists 37; gst-inspect + gst-plugin-scanner VẮNG. Khác 293 (dpkg=2, 0/6 lúc kit) — replay/state đã tiến sẵn.
- **Selfcheck sau DECODE GO 18:21:41Z (boot 2f5e76e4):** **6/6 lib CO**, plugin dir 269, libgst* 79, dpkg **1569**, cache 180, lists 37; **gst-inspect CO (1624 dòng)**, gst-plugin-scanner vẫn VẮNG. O8-GATE 18:44:33Z qua bằng **poll-PASS thật của T56** (không phải thay-thế-chuẩn). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — 5/5

- Waiter 1: start 17:37:58Z (boot d67b0731), DECODE-MARKER-SEEN 17:42:29Z (`/tmp/DECODE-MEASURING`); **reboot 18:00:21Z giết waiter 1 giữa cửa DECODE** (chỉ stdout session, không redirect file — tự khai: 0 ghi). Waiter 2 relaunch 18:01:36Z trên boot 2f5e76e4 khi marker đã hiện lại (`hidden_files/DECODE-MEASURING`, chỉ poll stdout); vắng bền 18:20:36/18:21:06/18:21:36Z (3 poll liên tiếp), **DECODE-GO bền 18:21:36Z**; gate-check post-go PASS 18:21:41Z (W1 chưa mở), selfcheck + fixtures + pre-harness PASS, launch 18:22:18Z, ALL DONE 18:44:16Z, phase-gate 17/0/0, không live_diags.
- Chờ vite lock: webkit 85m4 lock-acquire 18:24:59Z → acquire exit=0 18:31:41Z (chờ 6m42s, lane khác giữ lock); các pha còn lại acquire ≤15 s.
- Chi tiết pha ở §1. Điểm đáng ghi: webkit E4 PASS đợt sáu liên tiếp; F-268-T8-3 0/15; P5 webkit 6 mẫu ~1,2 s (293: 5 mẫu ~1,0 s) + restart ended-at-duration; P4 webkit đồng bộ 7,0/4,8/19,2 s (lần3 xấu đi so 293: 12,4 s).
- Src lúc nộp: preview.tsx `0160a9e2` (không đổi từ 292/293; O8 driver ghi cùng md5 lúc launch), styles.css `6252a9a3` không đổi, stabilizePreview.ts `da6fb99a` lúc nộp (mtime 18:39:46Z — trong pha chromium 85m4/86n2, lane khác; harness serve vite dev src). Bundle dist lúc nộp: `index-Dv4FYc5Y.js` 1.863.604 B / `42d07fbf` (mtime 17:39Z — cùng hash bundle 292/293; harness không serve bundle).

## §6. O8 — FULL PASS (webkit 21/21 ×2, chromium 21/21)

- Driver 18:44:24–18:48:00Z, gate poll=1 PASS ngay bằng poll-PASS thật T56 trên boot 2f5e76e4 (§4). Khác hẳn 293: WebKit attempt1 21/21 ngay (293: exit=2 S1 FAIL + Target crashed ×2, probe exit=2), attempt2 xác nhận 21/21, Chromium 21/21 cùng bundle/src. Không probe S1 (attempt1 PASS nên bỏ qua theo driver). Đề xuất O8 **0 → 1**.

## §7. Stall + chuỗi — tổng hợp

- **Stall 85m4: đề xuất SẠCH đợt 39 theo P5** (wk 6 mẫu ~1,2 s + 1 restart ended-at-duration tại ct=dur; cr 0 mẫu; W7 không tái hiện) — parent phán restart cuối clip.
- **86n2-clean 37 → 38; 84l10-clean 5 → 6** (đề xuất).
- **F-268-T8-3: 0/15** — chuỗi đợt sạch đề xuất **0 → 1**.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js` 1.863.604 B / `42d07fbf` mtime 17:39Z (cùng hash 292/293); preview.tsx `0160a9e2` không đổi, styles.css không đổi, stabilizePreview.ts `da6fb99a` lúc nộp (mtime 18:39:46Z, giữa harness). Verdict gắn với src như đã serve từng pha.

## §9. Suite kiểm kit — chạy SAU GO, chạy lại sau các cửa W1

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21/0/0** (boot test=2f5e76e4, exit 18:52:06Z) |
| test-o8gate-glob | **9/9** (18:52:16Z) |
| test-fail-loud | lần 1 **34/1/3** (W1 mở 18:52:31Z giữa suite; FAIL T2 summary + SKIP T3/T4/T5 do marker-hold) → **chạy lại 50/0/0** (18:56:46Z) |
| test-bootcheck-waiter | 2 lần **11/0/4 SKIP** (W1 mở giữa suite) → **chạy lại lần ba 16 PASS / 0 FAIL / 0 SKIP trọn một lượt** (19:06:32Z) — fake lấy boot sống 2f5e76e4 |

- RAM sampler harness: `smoke/ram-294t8-webkit.log` 46 dòng.

## §10. Đối chiếu lane khác (đọc đĩa)

- Lúc T8 nộp đã có LIMITS P1, P3, T01, T1, T2, T5, T7, T56 (8 lane). O8-GATE dùng poll-PASS thật của T56 trên boot 2f5e76e4. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1 — 0 ghi trong cửa

- DECODE: marker thấy 17:42:29Z (boot d67b0731), reboot 18:00:21Z giữa cửa, marker hiện lại trước 18:01:36Z (boot 2f5e76e4), GO bền 18:21:36Z. T8 không launch suite/harness/O8 trước GO bền; cả hai waiter chỉ stdout session, **không redirect file** (tự khai process còn sống khi marker lên: waiter 1 bị reboot giết, waiter 2 poll stdout tới GO). Kit dựng + selfcheck đầu trước marker. **0 ghi của T8 trong cửa DECODE.**
- W1: chưa mở suốt harness/O8 (phase-gate harness 17/0/0, O8 8/0/0). Sau O8, W1 mở **3 cửa** quan sát được: cửa 1 từ 18:52:31Z tới vắng 18:56:25Z, cửa 2 tới vắng 19:00:46Z (thấy marker 18:57:55Z), cửa 3 tới vắng 19:05:22Z (thấy marker 19:01:56Z). Trong các cửa, suite tự marker-hold/SKIP và run-after-go dừng exit=1 ở pre-write gate; các lần chạy lại chỉ launch sau gate-check PASS. **0 ghi của T8 trong các cửa W1** theo gate của chính kit (log suite ghi trước khi marker lên / sau khi vắng).
- Mọi launch/ghi đều có marker-gate/gate-check mọi đường marker (gồm biến thể -ACTIVE/-MEASURING mở rộng §3) `|| exit 1` cùng lệnh: pre-kit, pre-patch, pre-syntax, pre-selfcheck, pre-waiter, post-go, pre-fixtures, pre-harness, pre-o8, pre-suite ×4 + các lần chạy lại, pre-limits.

## §12. Bảng nộp đợt 294

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND294_T8_LIMITS.md` | gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `docs/PHASE9_ROUND294_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round294-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo: **2f5e76e4**; kiểm lại trước `.done`.
- Harness **5/5**; O8 **FULL PASS (webkit 21/21 ×2, chromium 21/21)**, đề xuất **0 → 1**; 84l10-clean **5 → 6**; 86n2-clean **37 → 38**; stall 85m4 **sạch đợt 39**; **F-268-T8-3 0/15, chuỗi đợt sạch đề xuất 0 → 1; P2 W7 không tái hiện.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND294_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round294-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Hai reboot quanh/một giữa đợt:** d67b0731 17:35:05Z ngay trước đợt mở + 2f5e76e4 18:00:21Z giữa cửa DECODE giết waiter 1. Vá waiter lấy boot sống sau GO (§3) + relaunch waiter stdout-only khi marker đã hiện lại đã cứu lượt đo; harness/O8/suite đều trên boot sống 2f5e76e4, fake suite cũng lấy boot sống đó.
- **O8 FULL PASS lần đầu sau chuỗi GIỮ 0 dài** với poll-PASS POSTBOOT thật (inspect=1624) thay vì thay-thế-chuẩn — WebKit 21/21 cả hai attempt, khác cơ chế chết nhanh exit=2 của 293. Đề xuất chuỗi 0 → 1, parent quyết.
- **WebKit E4 PASS đợt sáu liên tiếp** (ct 3,667, ended=false — như 292, khác 293 ct 4 ended=true, verdict PASS như nhau); **F-268-T8-3 0/15** sau đợt tái hiện 1/15 — chuỗi đợt sạch đề xuất 0 → 1. Chromium W1 trị tuyệt đối 0→1, 2→3, 4→5 lặp lại mẫu +1 ngoài cửa delta như 292/293.
- **P2 W7 không tái hiện**; reset webkit 1496 ms (293: 1572 ms), chromium 598 ms. P5 webkit 6 mẫu ~1,2 s + restart ended-at-duration; P4 webkit lần3 đồng bộ 19,2 s xấu đi.
- **W1 mở 3 cửa ngay sau O8** làm suite phải chạy lại 3 lần (fail-loud 1 lần, bootcheck 2 lần) — marker-gate trong suite + gate-check `|| exit 1` trước mọi lần chạy lại đã giữ 0 ghi trong cửa; bootcheck cuối cùng 16/16 trọn một lượt. Chờ vite lock 6m42s ở webkit 85m4 ghi rõ ở §5.
