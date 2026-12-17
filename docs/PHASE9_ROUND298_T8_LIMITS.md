# PHASE9 ROUND 298 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness TRỌN 5/5 exit=0 (webkit 84l10 W1 +1×3, W2 PASS playhead 30 Δ=1, E4 PASS ct cuối 4 ended=true; webkit 85m4 P1–P5 PASS, P2 W7 không tái hiện reset 1178 ms, P4 delta +1×3, P5 6 mẫu ~1,2 s; chromium 84l10 W1 +1×3/W2 PASS/E4 PASS; chromium 85m4 P1–P5 PASS, P2 reset 590 ms, P4 +1×3, P5 0 mẫu; chromium 86n2 exit=0, P2 reset 585 ms, P4 +1×3, P5 0 mẫu, P6 trọn), O8 FULL-trên-attempt2 (gate poll-PASS thật poll=1, gst_so=269 inspect=1624 dpkg=1569; WebKit attempt1 exit=1 20/21 fail duy nhất E0 WebSocket refused — STALE seek S4(c)/S5(a)/S5(a2)/S7 đều PASS, probe exit=0; attempt2 exit=0 21/21; Chromium 21/21; khớp T56 từng số), F-268-T8-3 KHÔNG tái hiện 0/15 (15 delta đều +1), P2 W7 không tái hiện cả webkit lẫn chromium. Đề xuất parent: 84l10-clean 2 → 3; 86n2-clean 40 → 41; stall 85m4 sạch đợt 41 → 42 (cả hai engine đo trọn); O8 0 → 1 (FULL-trên-attempt2, caveat attempt1 E0); F-268 chuỗi đợt sạch 0 → 1 (caveat baseline chromium W1-lần3, §5).**
> Đợt mở 08:35:51Z 14/12/2026; FREEZE 10:35Z; hạn cứng 11:35Z. T8 nộp TRƯỚC FREEZE.

## §1. Verdict — ĐO MỚI 298 (parent quyết FINAL)

- **Harness 5/5 pha exit=0** (boot a9b2b1fe suốt đợt, launch 09:17:13Z sau DECODE GO 09:16:30Z, không reboot trong đợt):
  - webkit 84l10 exit=0 (09:17:18–09:20:24Z): W1 delta +1 cả ba (0→1→2→3); **W2 PASS** (playhead cuối 30, tới cuối=true, Δ=1, errors=0 — hết INCONCLUSIVE của 297); **E4 PASS** (4→4, ct cuối 4, ended=true).
  - webkit 85m4 exit=0 (09:20:40–09:24:39Z): P1/P3 PASS, **P2 PASS — W7 không tái hiện** (reset 1178 ms, extraEvents=[]), P4 delta +1 cả ba (đồng bộ 19,2/24,8/9,6 s), **P5 PASS 6 mẫu (~1,2 s)** extraEvents=[].
  - chromium 84l10 exit=0 (09:24:55–09:26:18Z): W1 delta **+1 cả ba** (0→1, 1→2, 3→4 — baseline lần3 đã là 3, xem caveat §5), W2 PASS (playhead 30, Δ=0), E4 PASS (5→5, ct cuối 3,978, ended=false).
  - chromium 85m4 exit=0 (09:26:34–09:29:01Z): P1/P3 PASS, **P2 PASS reset 590 ms**, P4 delta +1 cả ba (đồng bộ 1,0/1,1/0,6 s), P5 PASS 0 mẫu.
  - chromium 86n2 exit=0 (09:29:17–09:33:23Z): P1/P3 PASS, P2 PASS reset 585 ms, P4 delta +1 cả ba (đồng bộ 0,5/1,0/1,1 s), P5 PASS 0 mẫu, P6 trọn. ALL DONE ec webkit 84l10=0 85m4=0 86n2=-1; chromium 0/0/0; phase-gate kiem=17 hold=0 mid-window=0.
- **O8 FULL-trên-attempt2:** gate poll=1 **poll-PASS thật** (round298-t56/t5-postboot-poll0-a9b2b1fe.log, (iii); gst_so=269, gst_deb=269, inspect=1624, dpkg=1569 — không còn thay-thế-chuẩn harness như 297). Lock acquire chờ 09:33:31→09:38:28Z. **WebKit attempt1 exit=1 (09:38:29–09:40:09Z) 20/21** — S1 PASS (checked true→false, mouse click lần 2), **4 STALE seek của 297 (S4(c)/S5(a)/S5(a2)/S7) đều PASS**, fail duy nhất **E0** WebSocket `ws://127.0.0.1:5560/` connection refused ×3; S1 probe exit=0 (ok=true, pageClosed=false, browserVersion 27.2). **Attempt2 exit=0 (09:40:28–09:41:43Z) 21/21.** Chromium control exit=0 **21/21**. O8 DONE 09:42:50Z webkit1=1 webkit2=0 chromium=0 — chuỗi O8 đề xuất **0 → 1** (parent quyết FINAL, caveat attempt1 E0).
- **F-268-T8-3 KHÔNG tái hiện 0/15:** 15 delta = W1 webkit×3 + W1 chromium×3 + P4 webkit×3 + P4 chromium 85m4×3 + P4 chromium 86n2×3, **cả 15 đều +1** (297: 2/15) — chuỗi đợt sạch đề xuất **0 → 1**, caveat baseline §5.
- **P2 W7:** không tái hiện ở cả ba lượt đo (webkit 1178 ms, chromium 590 ms, chromium 86n2 585 ms; extraEvents=[] hết).
- **Đề xuất chuỗi:** 84l10-clean **2 → 3**; 86n2-clean **40 → 41**; stall 85m4 **41 → 42**; O8 **0 → 1**; F-268 **0 → 1**.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-297 §14.2 (m),(q)

- Đợt 297 (parent §14.2 (m)): O8 chạy cả hai lane không FULL (WebKit S1 hết crash, còn STALE seek), chuỗi GIỮ 0; harness trọn 5/5, 84l10-clean 1 → 2 (caveat W2 INCONCLUSIVE); 86n2-clean 39 → 40; stall 85m4 sạch đợt 41; F-268-T8-3 tái hiện 2/15, chuỗi đợt sạch GIỮ 0; P2 W7 không tái hiện. (q)-297 bàn giao T8-298: harness/O8 (WebKit STALE seek + F-268-T8-3 2/15 + P2 W7 theo dõi lại từ đầu).
- Boot khi đợt mở: **a9b2b1fe-e5a0-4c53-ad95-ecc8b39d8883** (btime 1797237308 = 08:35:08Z, 43 s trước khi đợt mở). Không reboot trong đợt tới lúc nộp; harness/O8/suite/nộp trên cùng boot a9b2b1fe (kiểm lại trước `.done`).

## §3. Kit

- Kit `round298-t8/` dựng từ round297-t8 08:37Z (25 file script; sed round297→298, 297t8→298t8, ROUND296→ROUND297 cho tên .done T4, boot a9b2b1fe, btime 1797237308, waiter deadline 10:10Z epoch 1797243000, wait-gate 10:35; O8 glob GIỮ round297-t56/t5 + BỔ SUNG round298-t56/t5; bash -n + py_compile + node --check OK). Pre-kit marker CLEAR 08:37:30Z, trước marker DECODE thấy 08:41:29Z.
- **Suite log không flush vào W1 (giữ vá (q)-296):** run-after-go capture stdout suite vào biến, gate-check lại sau suite rồi mới ghi log — không redirect process còn sống. Selfcheck kit cũng capture-then-write.
- Waiter lấy boot sống sau GO (vá 294–297 giữ nguyên); đợt này không reboot nên không cần resume.

## §4. POSTBOOT — replay tiến xa ngay đầu đợt, poll-PASS thật

- Selfcheck kit 08:37:55Z: **6/6 lib CÓ**, plugin dir 269, libgst* 79, dpkg **1423**, gst-inspect/scanner VẮNG. Selfcheck post-GO 09:16:35Z (cùng boot): **6/6 lib**, plugin dir 269, dpkg **1569**, gst-inspect **CÓ (1624)**, scanner vẫn VẮNG. O8 gate 09:38:29Z poll-PASS thật (iii). Khác hẳn 297 (đầu đợt 0/6 lib, dpkg 2, gate thay-thế-chuẩn) — replay đợt này tiến nhanh hơn nhiều. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- Waiter start 08:37:59Z (chỉ stdout, không redirect file); DECODE-MARKER-SEEN 08:41:29Z (`/tmp/DECODE-MEASURING`); absent-poll 1/3 08:44:29Z rồi marker hiện lại (cửa D); absent 1/3 09:15:30Z, 2/3 09:16:00Z, 3/3 + GO 09:16:30Z; harness launch 09:17:13Z sau gate-check PASS. Fixtures exit=0 09:17:08Z.
- Điểm đáng ghi: W2 webkit PASS trọn (playhead 30 — hết INCONCLUSIVE 297); E4 webkit PASS; F-268 không tái hiện (15/15 delta +1); **caveat baseline chromium W1-lần3**: counter đi 0→1 (lần1), 1→2 (lần2), **3→4 (lần3)** — một restart phụ xảy ra giữa lần2 và baseline lần3 ngoài delta đo, delta báo cáo vẫn +1; T8 ghi nhận trung thực, parent quyết có tính tái hiện F-268 hay không. Load5 1,23–5,33 suốt harness.
- Src lúc nộp: preview.tsx `0160a9e2` không đổi; bundle dist `index-Dv4FYc5Y.js` md5 `42d07fbf` không flip.

## §6. O8 — FULL-trên-attempt2; STALE seek hết, còn E0 ở attempt1

- Launch 09:33:31Z sau gate-check PASS; lock acquired 09:38:28Z; O8-GATE-PASS poll=1 poll-PASS thật (không thay-thế-chuẩn). WebKit attempt1 20/21 (fail duy nhất E0 ws refused; 4 STALE seek của 297 đều PASS), probe exit=0, attempt2 **21/21 exit=0**; Chromium 21/21. Tiến triển rõ: 291–296 S1 crash → 297 STALE seek 17/21 + timeout 124 → 298 attempt2 trọn 21/21. Đề xuất FULL-trên-attempt2, chuỗi 0 → 1, parent quyết FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit P5 6 mẫu ~1,2 s PASS; chromium P5 0 mẫu PASS — cả hai engine trọn, đề xuất **41 → 42**.
- 84l10-clean đề xuất **2 → 3** (W2 PASS trọn, không caveat); 86n2-clean **40 → 41**; F-268-T8-3 **0/15, chuỗi đề xuất 0 → 1** (caveat §5).

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js` / `42d07fbf`; preview.tsx `0160a9e2` — không đổi từ 297.

## §9. Suite kiểm kit — boot a9b2b1fe

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (09:47:00Z) |
| test-o8gate-glob | **9/9** exit=0 (09:47:16Z) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (09:47:36Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (09:48:52Z, fake lấy boot sống a9b2b1fe) |

- Mọi suite capture-then-write + gate-check `|| exit 1` trước/sau (§3). ALL-T8-298-DONE 09:48:52Z.

## §10. Đối chiếu lane khác (đọc đĩa)

- Lúc T8 nộp đã có LIMITS+.done T01, T1, T2, T5, T7, T9, P1, P3, T56 (9 lane). **T56-298 O8 cross-check khớp T8 từng số** (gate poll-PASS gst_so=269 dpkg=1569; webkit1=1 20/21 E0, webkit2=0 21/21, chromium 21/21; T56 đề xuất ghi nhận FULL-trên-attempt2, chuỗi O8 thuộc T8/parent). Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1 — 0 ghi trong cửa

- DECODE: marker thấy 08:41:29Z → GO 09:16:30Z; waiter chỉ stdout session, không redirect file (tự khai process còn sống khi marker lên: waiter poll stdout suốt cửa). Kit + selfcheck đầu trước marker. **0 ghi của T8 trong cửa DECODE.**
- W1: **cửa W1 mở sau khi suite xong** (marker `/tmp/W1-ACTIVE` mtime 09:48Z, gate-check post-suite 09:48:52Z vẫn PASS; phase-gate harness kiem=17 hold=0, O8 kiem=10 hold=0). Lần ghi LIMITS đầu 09:50:25Z bị gate-check chặn đúng luật (`|| exit 1`, MARKER-HOLD 5 đường W1) — **không ghi gì**; T8 chờ marker vắng (còn hiện 10:00:25Z, vắng 10:02:24Z) rồi mới ghi LIMITS này sau gate-check PASS. Suite capture-then-write nên không có process redirect flush vào cửa. **0 ghi của T8 trong cửa W1.**
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round298-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 298

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND298_T8_LIMITS.md` | gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `docs/PHASE9_ROUND298_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round298-t8.txt` | NUL-delimited, 1 entry |

- Boot chờ DECODE + đo harness/O8 + nộp: **a9b2b1fe** (không reboot trong đợt); kiểm lại trước `.done`.
- Harness **5/5 exit=0 (W2 webkit PASS, E4 PASS)**; O8 **FULL-trên-attempt2 (WebKit 20/21 E0 + 21/21, Chromium 21/21, gate poll-PASS thật)**; 84l10-clean đề xuất **2 → 3**; 86n2-clean **40 → 41**; stall **41 → 42**; **F-268-T8-3 không tái hiện 0/15; P2 W7 không tái hiện cả hai engine.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND298_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round298-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **O8 FULL-trên-attempt2 lần đầu sau chuỗi dài không FULL:** STALE seek hết hẳn (4/4 PASS cả hai attempt), fail duy nhất attempt1 là E0 WebSocket refused (vite HMR ws) — cơ chế khác hẳn S1 crash/STALE; attempt2 sạch 21/21. Tương quan với gate poll-PASS thật + replay tiến xa (inspect=1624, dpkg=1569). Parent quyết chuỗi 0 → 1.
- **F-268-T8-3 0/15** nhưng baseline chromium W1-lần3 nhảy 2→3 ngoài delta đo (§5) — ghi nhận trung thực thay vì giấu; parent quyết tính chuỗi.
- **W2 webkit PASS trọn** sau INCONCLUSIVE đợt 297 — 84l10-clean đề xuất 2 → 3 không caveat.
- **Cửa W1 mở ngay sau suite (09:48Z)** chặn lần ghi LIMITS đầu — gate `|| exit 1` hoạt động đúng; nộp vẫn trước FREEZE sau khi chờ cửa đóng.
- Tên đường scratch trong log giữ hậu tố `t8-295-run` và claim Xvfb giữ tên `claim-t8-291-*` như các đợt trước — chỉ là tên file, nội dung/thời gian thuộc đợt 298 boot a9b2b1fe.
