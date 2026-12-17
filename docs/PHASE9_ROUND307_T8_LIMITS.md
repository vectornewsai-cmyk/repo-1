# PHASE9 ROUND 307 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT (SAU FREEZE 16:35Z, trước hạn cứng 17:35Z — reboot 15:41:19Z giết waiter+driver giữa smoke, DECODE resume GO 15:57:31Z, harness chờ lock T56 15 phút + webkit 85m4 stall timeout 124) — Waiter MARKER GO giữ nguyên + vá pattern GO-resume (test 4/4; GO thật chỉ sau dòng GO bình thường resume 15:57:31Z), Harness 3/5 exit=0 trên boot 796822de (webkit 84l10 lock-skip KHÔNG verdict, 85m4=124 stall P4-lần3 ct đóng băng 0,635; chromium 84l10=0/85m4=0/86n2=0), O8 FULL attempt1 gate poll-PASS THẬT phía T8 (21/21 + attempt2 21/21 + Chromium 21/21; T56-307 cũng FULL attempt1 DONE 16:16:35Z — parent phán chuỗi O8, neo 306 = 8), F-268-T8-3 TÁI HIỆN chromium (P4 delta +2 ở 4/6 lần: 85m4 +2/+2/+1, 86n2 +2/+2/+1; webkit +1/+1 rồi stall) + caveat baseline chromium W1, P2 W7 KHÔNG tái hiện (webkit reset 885 ms, chromium 573 ms, extraEvents=[]). Đề xuất parent: 84l10-clean GIỮ 7 (webkit không verdict do lock-skip, chromium W2 PASS Δ=0); 86n2-clean 47 → 48 (P5 0 mẫu, P6 trọn KHÔNG-KẸT); stall 85m4 1 → 0 (webkit timeout 124); F-268 chuỗi đợt sạch 1 → 0 (tái hiện 4/6 chromium); O8 8 → 9 (FULL attempt1 cả hai lane, gate poll-PASS cả hai).**
> Đợt mở sched 14:35:51Z 15/12/2026; FREEZE 16:35Z; hạn cứng 17:35Z. T8 nộp SAU FREEZE, trước hạn cứng, đủ 3 cờ (đợt 306 thiếu cờ — đợt này nộp đủ, ghi trung thực phần một phần: webkit 84l10 không verdict). Kit dựng trên boot 9d3ee1eb (btime 12:57:39Z); reboot 15:41:19Z sang boot 796822de (btime 1797349279) giết waiter 1 + driver giữa smoke; harness+O8+suite trên boot 796822de.

## §1. Verdict — ĐO MỚI 307 (parent quyết FINAL)

- **Waiter MARKER GO giữ nguyên + vá pattern resume:** `run-after-go-307t8.sh` chỉ GO khi `round307-p3/driver-307.log` có dòng MARKER GO bình thường VÀ marker DECODE vắng 3 poll VÀ W1 vắng; trap-only không GO. Test `test-waiter-drivergo-307t8.sh` **4 PASS / 0 FAIL** trước DECODE 14:42:58–14:43:42Z và lại trong suite 16:44:16–16:44:35Z. Chạy thật: waiter1 start 14:43:58Z, marker seen 14:47:28Z (/tmp/DECODE-MEASURING; driver-307 bắt đầu 14:51:15Z, long xong 14:56:58Z, normal-a 15:11:23Z, b 15:21:57Z, c 15:33:13Z), **reboot 15:41:19Z giết waiter1 + driver giữa smoke (pass d dở, không dòng GO)**; P3 resume pass d 15:44:42Z (marker đặt lại), waiter2 start 15:44:50Z marker seen ngay; normal-d xong 15:57:31Z kèm **hai dòng GO: `GO (driver-307 resume ket thuc binh thuong)` + `GO (trap resume)`** — pattern cũ chỉ khớp `(driver-307 ket thuc binh thuong)` nên waiter2 báo DRIVER-GO-TRAP-ONLY 15:57:50Z và chặn đúng luật; T8 kiểm đĩa (long/a/b/c/d đều OK, marker đã gỡ, driver kết thúc) rồi **vá pattern thành `driver-307( resume)? ket thuc binh thuong`** (gate-check PASS 15:58:37Z trước khi ghi), waiter3 start 15:58:54Z, DRIVER-GO-LINE-SEEN 15:58:54Z, **GO 15:59:54Z** sau 3 poll vắng — không GO sớm, không launch fixtures trước GO thật.
- **Harness — 3/5 exit=0** (16:01:01–16:40:13Z, boot 796822de; phase-gate kiem=15 hold=0 mid-window=0; ALL DONE webkit 84l10=1(lock-skip)/85m4=124/86n2=-1 chromium 84l10=0/85m4=0/86n2=0):
  - webkit 84l10 **KHÔNG verdict — lock-skip**: acquire 16:01:06Z chờ vite lock (T56-307 O8 giữ, DONE 16:16:35Z) hết 900 s, acquire exit=1 16:16:10Z, bỏ qua không chạy không lock. Không suy verdict 84l10 webkit đợt này.
  - webkit 85m4 **exit=124 timeout** (16:16:36–16:31:48Z): P1 PASS, **P2 PASS reset 885 ms extraEvents=[] (W7 không tái hiện)**, P3 PASS, P4-lần1 delta=+1, lần2 delta=+1, **P4-lần3 STALL: ct đóng băng 0,635/playhead 0,633 từ ~16:19:13Z, B1/FRESH-CONTENT trigger 16:21:21Z + diag-stall 2 lần, HB128 elapsed tới 751 s ct vẫn 0,635, timeout 124 lúc 16:31:42Z**. P5 không tới.
  - chromium 84l10 exit=0 (16:32:04–16:33:15Z): W1 +1×3 (0→1, 2→3, 4→5; caveat baseline nhảy +1 giữa các lần), **W2 PASS playhead cuối 30 Δ=0**, E4 PASS 6→6.
  - chromium 85m4 exit=0 (16:33:30–16:36:02Z): P1/P3 PASS, **P2 PASS reset 573 ms extraEvents=[]**, P4 **delta +2/+2/+1**, P5 0 mẫu.
  - chromium 86n2 exit=0 (16:36:17–16:40:10Z): P3 PASS, P4 **delta +2/+2/+1**, **P5 PASS 0 mẫu**, P6 trọn KHÔNG-KẸT.
- **O8 FULL attempt1 gate poll-PASS THẬT phía T8:** pre-o8 gate-check PASS 16:40:18Z, lock acquired 16:40:25Z; **O8-GATE poll=1 poll-PASS (iii)** qua `round307-t56/t5-postboot-poll0-796822de.log` gst_so=269 gst_deb=269 inspect=1624 dpkg=1569. WebKit attempt1 exit=0 (16:40:27–16:41:40Z) **21/21**, attempt2 exit=0 (16:41:40–16:42:36Z) **21/21**, Chromium exit=0 (16:42:36–16:43:40Z) **21/21**; O8 DONE 16:43:40Z, phase-gate O8 kiem=8 hold=0. **T56-307 O8 FULL attempt1 (21/21 + 21/21 + 21/21, DONE 16:16:35Z, đọc đĩa `round307-t56/o8-307t56.log`) — hai lane khớp FULL attempt1, đề xuất chuỗi O8 8 → 9, parent phán FINAL.**
- **F-268-T8-3 TÁI HIỆN chromium 4/6** (85m4 +2/+2/+1, 86n2 +2/+2/+1; webkit +1/+1, lần3 stall không delta) + caveat baseline chromium W1; chuỗi đợt sạch đề xuất **1 → 0**, parent phán.
- **P2 W7:** KHÔNG tái hiện cả hai engine (webkit 885 ms, chromium 573 ms).
- **Đề xuất chuỗi:** 84l10-clean **GIỮ 7** (webkit lock-skip không verdict, chromium W2 PASS Δ=0 — parent phán); 86n2-clean **47 → 48**; stall 85m4 **1 → 0** (timeout 124); F-268 **1 → 0**; O8 **8 → 9** (FULL attempt1 cả hai lane).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-306 §14.2 (m),(q)

- Đợt 306 (parent §14.2 (m)): O8 FULL attempt1 hai lane gate poll-PASS thật (T8 DONE 11:39:34Z thiếu cờ sau hạn cứng), chuỗi 7 → 8; harness/84l10/stall/86n2/F-268 không verdict trên đĩa — chuỗi giữ trạng thái 305: **84l10-clean GIỮ 7, 86n2-clean 47, stall 85m4 = 1, F-268 chuỗi đợt sạch = 1**. (q)-306 bàn giao T8-307: harness/O8 verdict đầy đủ + nộp đủ 3 cờ.
- **Boot:** kit + waiter1 **9d3ee1eb-e967-463f-bba9-25ac317702d7** (btime 1797339459, 12:57:39Z 15/12); **reboot 15:41:19Z** sang **796822de-8975-4ca2-8c89-70a87a16e152** (btime 1797349279) giết waiter1 + driver giữa smoke; waiter2/3 + harness + O8 + suite trên boot mới. Số boot/reboot parent phán.

## §3. Kit

- Kit `round307-t8/` dựng từ round306-t8 14:41–14:42Z trước marker DECODE (marker-scan vắng 14:41:39Z, gate-check 306 PASS 14:41:44Z; 26 script, sed round306→307/306t8→307t8/306T8→307T8/driver-306→307/ROUND306→307, boot 9d3ee1eb, btime 1797339459, waiter deadline 17:10Z epoch 1797354600, wait-gate 16:35; O8 glob giữ lịch sử + bổ sung round307/306-t56/t5 — 112 dir, test-o8gate-glob G5/G5b PASS; bash -n + py_compile + node --check OK 14:42:04Z, 0 leftover ngoài glob O8/history).
- Vá duy nhất giữa đợt: pattern GO-resume (§1) 15:58:37Z sau khi kiểm đĩa driver log, gate-check/marker-gate `|| exit 1` trước khi ghi.
- Waiter MARKER GO + capture-then-write/LOG-HOLD suite log giữ nguyên 306. Suite log không flush vào DECODE/W1: mọi launch/ghi gate-check + marker-gate `|| exit 1` cùng lệnh.

## §4. POSTBOOT

- Selfcheck đầu 14:42:33Z (boot 9d3ee1eb): lib 6/6, plugin dir 269, gst-inspect CÓ, dpkg.log 1569. Selfcheck post-GO 15:59:59Z (boot 796822de): lib 6/6 nhưng plugin dir 32, gst-inspect VẮNG, dpkg 526 — replay chưa xong lúc GO; O8 gate poll-PASS (iii) qua poll0 T56/T5 gst_so=269 inspect=1624 dpkg=1569 lúc 16:40:27Z (replay xong trong lúc harness chạy). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- DECODE: marker 14:47:28Z (smoke), driver 14:51:15Z, long 14:56:58Z, a 15:11:23Z, b 15:21:57Z, c 15:33:13Z, reboot giết smoke 15:41:19Z, resume d 15:44:42–15:57:31Z, GO 15:59:54Z phía waiter3.
- Lock: webkit 84l10 chờ lock T56-307 O8 (15:58–16:16:35Z) hết 900 s → lock-skip; các pha còn lại acquire nhanh (85m4 webkit 26 s, chromium 15 s/pha).
- Src lúc O8: preview.tsx `0160a9e2` không đổi (O8 log 16:40:18Z); bundle dist `index-Dv4FYc5Y.js` không flip phía T8.

## §6. O8 — FULL attempt1, gate poll-PASS thật

- Gate **poll-PASS (iii)** gst_so=269 inspect=1624 dpkg=1569. WebKit attempt1 **21/21 exit=0**, attempt2 **21/21**, Chromium **21/21**. T56-307 FULL attempt1 DONE 16:16:35Z. Chuỗi O8 đề xuất 8 → 9, parent phán FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit P4-lần3 ct đóng băng 0,635 suốt ~12 phút, timeout 124 — đề xuất **1 → 0**; chromium P5 0 mẫu.
- 84l10 **GIỮ 7 đề xuất** (webkit lock-skip không verdict; chromium W2 PASS Δ=0, E4 PASS); 86n2 **47 → 48** (P5 0 mẫu, P6 trọn); F-268 **tái hiện 4/6 chromium + caveat baseline, chuỗi đề xuất 1 → 0**; P2 W7 không tái hiện.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js`; preview.tsx `0160a9e2` — không đổi từ 306.

## §9. Suite kiểm kit — capture-then-write + LOG-HOLD

Suite chạy trong waiter3 sau O8, gate-check + marker-gate `|| exit 1` từng suite/trước ghi log, boot 796822de:

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **4 PASS / 0 FAIL / 0 SKIP** exit=0 (16:43:46–16:44:35Z; cũng 4/4 trước DECODE 14:43Z) |
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (16:44:40–16:48:46Z) |
| test-o8gate-glob | **9 PASS / 0 FAIL** exit=0 (16:48:51–16:49:01Z) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (16:49:06–16:49:21Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (16:49:26–16:50:37Z) |

- Mọi suite capture stdout + gate-check/marker-gate `|| exit 1` trước khi ghi log — log suite không flush vào DECODE/W1. ALL-T8-307-DONE 16:51:49Z.

## §10. Đối chiếu lane khác (đọc đĩa)

- **T56-307 O8 cross-check:** FULL attempt1 (21/21 + 21/21 + 21/21, DONE 16:16:35Z, `round307-t56/o8-307t56.log`) — khớp T8 FULL attempt1, đề xuất chuỗi 8 → 9. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit + test drivergo + selfcheck đầu 14:41–14:43Z trước marker (marker seen 14:47:28Z); waiter chỉ stdout suốt cửa; fixtures/harness chỉ launch sau dòng MARKER GO bình thường resume 15:57:31Z + GO waiter 15:59:54Z + gate PASS. Vá pattern GO 15:58:37Z ghi sau khi marker đã gỡ + gate PASS — ngoài cửa. **0 ghi repo/goals của T8 trong cửa DECODE phía waiter quan sát** (waiter2 relaunch 15:44:50Z khi marker hiện là stdout-only, không ghi; lần relaunch thử trước đó 15:44:43Z bị marker-gate chặn `|| exit 1` đúng luật).
- W1: không cửa W1 nào chặn T8 đợt này theo gate log (phase-gate harness kiem=15 hold=0, O8 kiem=8 hold=0; mọi gate-check PASS); 0 ứng viên ghi-trong-W1 của T8 theo gate log.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round307-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 307

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round307-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND307_T8_LIMITS.md` | gate-check PASS ngay trước ghi; SAU FREEZE, trước hạn cứng |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round307-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND307_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round307-t8.txt` | NUL-delimited, 1 entry |

- Boot kit + waiter1: **9d3ee1eb**; harness + O8 + suite + nộp: **796822de** (reboot 15:41:19Z); kiểm lại trước `.done`.
- Harness **3/5 exit=0 (webkit 84l10 lock-skip không verdict, webkit 85m4 exit=124 stall P4-lần3)**; O8 **FULL attempt1 gate poll-PASS thật, 21/21 + 21/21 + 21/21 (T56 FULL attempt1)**; **F-268-T8-3 tái hiện 4/6 chromium + caveat baseline; P2 W7 không tái hiện; waiter MARKER GO giữ + vá pattern resume + test 4/4.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND307_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round307-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Reboot 15:41:19Z giết waiter1 + driver giữa smoke** — P3 resume pass d, GO-resume wording mới làm waiter chặn trap-only đúng luật nhưng pattern thiếu biến thể resume; vá pattern sau kiểm đĩa là đường đúng, ghi trung thực. Bài học: pattern GO phải khớp cả dạng resume, test drivergo nên thêm case resume.
- **Webkit 84l10 lock-skip** (chờ lock T56 O8 hết 900 s) — không verdict, không suy; 84l10 đề xuất GIỮ 7 trên chromium PASS + webkit không dữ kiện.
- **Webkit 85m4 stall timeout 124** P4-lần3 ct đóng băng 0,635 — stall đề xuất 1 → 0.
- **F-268 tái hiện 4/6 chromium** (cả 85m4 lẫn 86n2 +2/+2/+1) — chuỗi đợt sạch đề xuất 1 → 0.
- **P2 W7 không tái hiện** cả hai engine sau đợt 305 tái hiện webkit.
- **O8 FULL attempt1 cả hai lane** đợt thứ tư liên tiếp (304–307) — đề xuất chuỗi 8 → 9.
- Nộp sau FREEZE do reboot + GO muộn + lock chờ + stall timeout, nhưng **đủ 3 cờ trước hạn cứng** (khác đợt 306 thiếu cờ).
- Tên đường scratch giữ hậu tố `t8-295-run`/`claim-t8-291-*`/`t8-303-drivergo-test` trong tên file như các đợt trước — chỉ là tên file, nội dung/thời gian thuộc đợt 307/boot ghi rõ trong log.
