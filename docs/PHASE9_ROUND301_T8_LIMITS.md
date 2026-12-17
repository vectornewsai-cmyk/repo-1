# PHASE9 ROUND 301 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Waiter VÁ XONG đòi dòng MARKER GO bình thường trong driver log (test regression 4/4; chạy thật GO 18:14:58Z chỉ sau dòng GO 18:13:31Z, fixtures/harness không launch sớm), Harness TRỌN 5/5 exit=0 trên boot2 22840421 sau reboot 18:28:09Z giết 86n2 boot1 (boot1 đã xong 4/5 exit=0), O8 FULL TRỌN attempt1 (WebKit 21/21 + attempt2 21/21, Chromium 21/21; gate harness-6/6-on-boot chuẩn F-245-T8-1, KHÔNG phải poll-PASS — parent phán caveat), F-268-T8-3 TÁI HIỆN 2/15 lượt trọn boot2 + caveat baseline chromium W1 (boot1 dở 1/12), P2 W7 không tái hiện mọi lượt. Đề xuất parent: 84l10-clean 5 → 6; 86n2-clean 43 → 44; stall 85m4 sạch đợt 44 → 45; O8 3 → 4 nếu chấp nhận gate chuẩn F-245 (nếu đòi poll-PASS như 300 thì GIỮ 3); F-268 chuỗi đợt sạch GIỮ 0.**
> Đợt mở 17:35:51Z 14/12/2026; FREEZE 19:35Z; hạn cứng 20:35Z. T8 nộp TRƯỚC FREEZE. Boot1 45de28aa (btime 17:35:05Z); reboot 18:28:09Z sang boot2 22840421 — harness chạy lại trọn + O8 + suite trên boot2.

## §1. Verdict — ĐO MỚI 301 (parent quyết FINAL)

- **Waiter vá GO sớm giả 300 — XONG + kiểm chứng:** `run-after-go-301t8.sh` chỉ GO khi `round301-p3/driver-301.log` có dòng `MARKER DECODE-MEASURING GO (driver-301 ket thuc binh thuong)` VÀ marker DECODE vắng 3 poll VÀ W1 vắng; dòng trap GO không tính (chờ tới deadline 19:10Z rồi exit 2, không launch). Marker vắng 3 poll mà chưa có dòng GO → `GO-EARLY-BLOCKED`, không launch fixtures. Test mới `test-waiter-drivergo-301t8.sh` **4 PASS / 0 FAIL** (D1 không driver log → blocked exit2; D2 trap-only → exit2; D3 GO bình thường → GO; D4 GO nhưng W1 hiện → chờ) chạy trước DECODE 17:38:03–17:38:48Z và lại trong suite 18:50:13–18:51:03Z. Chạy thật: marker seen 17:40:56Z, driver 17:43:44–18:13:31Z (long/normal-a/b/c/d att1 OK), dòng GO bình thường 18:13:31Z, waiter GO 18:14:58Z, fixtures 18:15:38Z, harness 18:15:43Z — không GO sớm, không fixtures chồng W1 như 300.
- **Harness boot1 45de28aa — 4/5 exit=0, 86n2 bị reboot giết:** webkit 84l10 exit=0 (18:15:47–18:18:23Z) W1 +1×3 (0→1→2→3), W2 PASS playhead 30 Δ=0, E4 PASS ct cuối 4 ended=true; webkit 85m4 exit=0 (18:18:38–18:22:27Z) P1/P3 PASS, P2 PASS reset 1612 ms W7 không tái hiện, P4 +1×3 (đồng bộ 17,0/18,5/9,1 s), P5 PASS 4 mẫu ~0,8 s; chromium 84l10 exit=0 (18:22:43–18:24:19Z) W1 delta báo +1×3 nhưng counter 0→1, 2→3, 4→5 (caveat baseline), W2 PASS Δ=0, E4 PASS 6→6 ct 4 ended=true; chromium 85m4 exit=0 (18:24:35–18:27:10Z) P2 reset 582 ms, P4 **+1,+2,+1**, P5 0 mẫu; chromium 86n2 start 18:27:26Z, **reboot 18:28:09Z** giết giữa pha.
- **Harness boot2 22840421 — TRỌN 5/5 exit=0** (launch 18:32:28Z sau gate PASS; ALL DONE webkit 0/0/-1, chromium 0/0/0; phase-gate kiem=17 hold=0 mid-window=0):
  - webkit 84l10 exit=0 (18:32:32–18:34:46Z): W1 +1×3 (0→1→2→3); W2 PASS (playhead 30, Δ=0); E4 PASS (4→4, ct cuối 4, ended=true).
  - webkit 85m4 exit=0 (18:35:01–18:38:26Z): P1/P3 PASS, **P2 PASS reset 1010 ms W7 không tái hiện**, P4 +1×3 (đồng bộ 11,5/8,1/28,6 s), P5 PASS 5 mẫu ~1,0 s.
  - chromium 84l10 exit=0 (18:38:42–18:39:53Z): W1 **+1,+2,+1** (counter 0→1, 2→4, 4→5 — caveat baseline), W2 PASS Δ=0, E4 PASS (6→6, ct cuối 3,836, ended=false).
  - chromium 85m4 exit=0 (18:40:08–18:42:20Z): P1/P3 PASS, P2 PASS reset 511 ms, P4 +1×3, P5 PASS 0 mẫu.
  - chromium 86n2 exit=0 (18:42:36–18:46:30Z): P1/P3 PASS, P2 PASS reset 568 ms, P4 **+1,+2,+1**, P5 PASS 0 mẫu, P6 trọn KHÔNG-KẸT.
- **O8 FULL TRỌN attempt1 (boot2):** gate poll=1 PASS theo **harness-6/6-on-boot (F-245-T8-1-standard)** — gst_so=269 gst_deb=269 inspect=0 dpkg=1514; POSTBOOT poll0 cả hai boot đều CHƯA ĐỦ nên đây KHÔNG phải poll-PASS thật như 300, parent phán caveat/chuỗi. WebKit attempt1 exit=0 (18:46:46–18:47:55Z) **21/21** S1 PASS mouse click lần 2, attempt2 xác nhận exit=0 (18:47:55–18:49:06Z) **21/21**, Chromium exit=0 (18:49:06–18:50:08Z) **21/21**; phase-gate kiem=8 hold=0. Khớp T56-301 O8 FULL attempt1 (đọc đĩa).
- **F-268-T8-3 TÁI HIỆN 2/15 lượt trọn boot2** (chromium W1-lần2 +2 và chromium P4-lần2 86n2 +2; 13 delta +1) + caveat baseline chromium W1 nhảy giữa các lần; boot1 dở thêm 1/12 (chromium P4-lần2 85m4 +2) + cùng caveat — parent quyết cách gộp hai boot; chuỗi đợt sạch đề xuất **GIỮ 0** theo mọi cách tính.
- **P2 W7:** không tái hiện mọi lượt (boot1 1612/582 ms; boot2 1010/511/568 ms; extraEvents=[] hết).
- **Đề xuất chuỗi:** 84l10-clean **5 → 6**; 86n2-clean **43 → 44**; stall 85m4 **44 → 45**; O8 **3 → 4 nếu gate chuẩn F-245 được chấp nhận, GIỮ 3 nếu đòi poll-PASS**; F-268 **GIỮ 0**.
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (§13).

## §2. Nền — neo aggregate-300 §14.2 (m),(o),(q)

- Đợt 300 (parent §14.2 (m)): O8 FULL trọn attempt1 cả hai lane, chuỗi 2 → 3; harness trọn 5/5, 84l10-clean 4 → 5; 86n2-clean 42 → 43; stall 85m4 sạch đợt 44; F-268-T8-3 tái hiện 1/15 + caveat baseline, chuỗi đợt sạch GIỮ 0; P2 W7 không tái hiện. (o)-300: ứng viên fixtures T8 phán caveat (GO sớm giả waiter 14:54:41Z, fixtures /tmp chồng W1 attempt3 ~20 s, log LOG-HOLD), chuỗi 0-vi-phạm W1 1 → 2. (q)-300 bàn giao T8-301: harness/O8 (F-268 1/15 + caveat baseline + P2 W7 theo dõi; **vá waiter đòi dòng MARKER GO trong driver log**; suite log không flush vào W1).
- **Boot:** boot1 **45de28aa-6886-4573-a7c3-df7a22ea6c15** (btime 1797269705, 17:35:05Z, 46 s trước đợt mở); **reboot 18:28:09Z** sang boot2 **22840421-c113-4522-8c1c-c073a40d7d8c** (btime 1797272889) giữa chromium 86n2 boot1; harness chạy lại trọn + O8 + suite + nộp trên boot2 (kiểm lại trước `.done`); parent phán số thứ tự reboot.

## §3. Kit + vá waiter

- Kit `round301-t8/` dựng từ round300-t8 17:37:10Z trên boot1 trước marker DECODE (pre-kit gate CLEAR; 25 file script, sed round300→301/300t8→301t8/ROUND299→ROUND300 cho tên .done T4, boot 45de28aa, btime 1797269705, waiter deadline 19:10Z epoch 1797275400, wait-gate 19:35; O8 glob GIỮ lịch sử + BỔ SUNG round301-t56/t5; bash -n + py_compile + node --check OK, 0 leftover ngoài glob O8 cố ý giữ) + 1 file test mới = 26 script.
- **Vá waiter (§1):** thêm `driver_go_normal`/`driver_go_trap`, `GO-EARLY-BLOCKED`, env test `T8_DRIVER_LOG`/`T8_WAITER_DEADLINE_EPOCH`/`T8_WAITER_POLL`/`T8_*_MARKER_EXTRA`/`T8_WAITER_ONLY`; GO muộn (waiter start sau khi driver xong, như lượt boot2 18:30:34Z) vẫn GO được khi dòng GO đã có + marker vắng 3 poll + W1 vắng. Suite loop thêm `test-waiter-drivergo` đầu tiên.
- **Suite log không flush vào W1/DECODE:** giữ capture-then-write + LOG-HOLD của 300 cho selfcheck/fixtures/mọi suite; log chỉ ghi sau gate-check + marker-gate `|| exit 1` sát trước khi ghi. Đợt này W1 chỉ mở 18:58:04Z sau khi suite xong 18:57:06Z nên không có hold thật, nhưng cơ chế đã kiểm bằng test-waiter-glob W4/W5 + drivergo D4.

## §4. POSTBOOT — poll0 CHƯA ĐỦ cả hai boot

- Selfcheck kit 17:38:00Z + post-GO boot1 18:15:03Z + boot2 18:31:39Z đều: 6/6 lib THIẾU, plugin dir hệ thống 0, gst-inspect VẮNG, dpkg.log 2 dòng. Poll0 T56 cả hai boot (45de28aa 17:35:05Z, 22840421 18:28:09Z) đều `KET LUAN: CHUA DU`. O8 gate vì vậy qua nhánh chuẩn F-245-T8-1 (harness trọn trên chính boot2 + selfcheck boot2), gst_deb=269. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — chi tiết §1

- Waiter boot1 start 17:38:56Z chỉ stdout; DECODE-MARKER-SEEN 17:40:56Z; driver-301.log: DAT 17:43:44Z, long OK 17:48:57Z, normal-a 17:54:03Z, normal-b 18:01:08Z, normal-c 18:07:41Z, normal-d 18:13:31Z, **MARKER GO bình thường 18:13:31Z** (+ trap GO cùng giây sau khi kết thúc bình thường); DRIVER-GO-LINE-SEEN 18:13:58Z, GO-BEN 18:14:58Z. Không có GO-EARLY-BLOCKED trong lượt thật (marker không vắng đủ 3 poll trước dòng GO) — cơ chế chặn đã chứng minh bằng test D1/D2.
- Reboot 18:28:09Z giết chromium 86n2 boot1 (start 18:27:26Z); 4 pha trước đã exit=0 và log còn nguyên. Lượt boot2 waiter start 18:30:34Z thấy dòng GO có sẵn, absent 3/3 18:31:34Z, gate PASS, fixtures 18:32:23Z, harness trọn 18:32:28–18:46:34Z. Tên file scratch giữ hậu tố `boot45de28aa`/`t8-295-run`/`claim-t8-291-*` như các đợt trước — chỉ là tên file, nội dung/thời gian thuộc boot2 khi ghi rõ.
- Src lúc nộp: preview.tsx `0160a9e2` không đổi; bundle dist `index-Dv4FYc5Y.js` 1.863.604 B md5 `42d07fbf` không flip (kiểm 18:58Z).

## §6. O8 — FULL TRỌN attempt1, gate chuẩn F-245

- Launch 18:46:39Z sau gate-check PASS; lock 18:46:45Z; O8-GATE-PASS poll=1 harness-6/6-on-boot (gst_so=269, inspect=0, dpkg=1514). WebKit attempt1 **21/21 exit=0**, attempt2 **21/21 exit=0**, Chromium **21/21**. Tiến triển: 299/300 FULL trọn attempt1 gate poll-PASS thật → 301 FULL trọn attempt1 gate chuẩn F-245. Đề xuất chuỗi §1, parent quyết FINAL.

## §7. Stall + chuỗi

- Stall 85m4: webkit P5 boot2 5 mẫu ~1,0 s PASS; chromium P5 0 mẫu PASS — cả hai engine trọn, đề xuất **44 → 45**.
- 84l10-clean đề xuất **5 → 6**; 86n2-clean **43 → 44**; F-268-T8-3 **2/15 trọn boot2 (+1/12 boot1 dở) + caveat baseline, chuỗi đề xuất GIỮ 0**.

## §8. Bundle + src

- Bundle `index-Dv4FYc5Y.js` / `42d07fbf`; preview.tsx `0160a9e2` — không đổi từ 300.

## §9. Suite kiểm kit — boot2, capture-then-write + LOG-HOLD

| Suite | Kết quả |
|---|---|
| test-waiter-drivergo | **4 PASS / 0 FAIL / 0 SKIP** exit=0 (18:50:13–18:51:03Z; cũng 4/4 trước DECODE 17:38Z) |
| test-waiter-glob | **21 PASS / 0 FAIL / 0 SKIP** exit=0 (18:51:08–18:55:14Z) |
| test-o8gate-glob | **9 PASS / 0 FAIL** exit=0 (18:55:19–18:55:30Z) |
| test-fail-loud | **50 PASS / 0 FAIL / 0 SKIP** exit=0 (18:55:35–18:55:50Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP** exit=0 (18:55:55–18:57:06Z) |

- Mọi suite capture stdout vào biến + hold tới khi marker vắng + gate-check/marker-gate `|| exit 1` trước khi ghi log — log suite không flush vào W1/DECODE. ALL-T8-301-DONE 18:57:06Z boot2.

## §10. Đối chiếu lane khác (đọc đĩa)

- Lúc T8 nộp đã có LIMITS+.done ở docs: P1, P2, P3, T1, T2, T5 (+ T01 LIMITS chưa .done) và T56_LIMITS+.done ở hidden. **T56-301 O8 cross-check khớp T8**: FULL cả attempt1 21/21. Nội dung lane khác không thuộc phạm vi T8.

## §11. Tự kiểm DECODE/W1

- DECODE: kit + vá waiter + test drivergo + selfcheck đầu 17:37–17:38Z trước marker (marker 17:40:32Z); waiter chỉ stdout suốt cửa DECODE, không redirect file; fixtures/harness chỉ launch sau dòng MARKER GO bình thường + gate PASS. **0 ghi repo/goals của T8 trong cửa DECODE.**
- W1: không cửa W1 nào chồng harness/O8/suite (phase-gate harness kiem=17 hold=0, O8 kiem=8 hold=0); W1 attempt1 mở 18:58:04Z sau suite xong, attempt2 19:02:37Z, attempt3 19:07:00Z, vắng từ ~19:11Z — T8 chỉ đọc poll marker trong các cửa này, không ghi; LIMITS này ghi sau khi W1 vắng + gate-check/marker-gate PASS `|| exit 1` cùng lệnh.
- Mọi launch/ghi gate-check mọi đường marker (gồm -ACTIVE/-MEASURING, round301-t4/p3) `|| exit 1` cùng lệnh.

## §12. Bảng nộp đợt 301

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round301-t8/T8_LIMITS.md` + bản sao `docs/PHASE9_ROUND301_T8_LIMITS.md` | gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `~/workspace/goals/capcut-clone-video-editor/hidden_files/round301-t8/T8_LIMITS.md.done` + `docs/PHASE9_ROUND301_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round301-t8.txt` | NUL-delimited, 1 entry |

- Boot kit + harness boot1: **45de28aa**; reboot 18:28:09Z, harness trọn + O8 + suite + nộp: **22840421**; kiểm lại trước `.done`.
- Harness **TRỌN 5/5 exit=0 boot2 (W2 Δ=0 cả hai engine, E4 PASS)**; O8 **FULL TRỌN attempt1 (21/21 + 21/21 + 21/21, gate chuẩn F-245)**; 84l10-clean đề xuất **5 → 6**; 86n2-clean **43 → 44**; stall **44 → 45**; **F-268-T8-3 tái hiện 2/15 + caveat baseline; P2 W7 không tái hiện; waiter đòi MARKER GO đã vá + test 4/4.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND301_T8_LIMITS.md` — qua paths `~/workspace/repo-1-push/paths-loop/phase9-round301-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học

- **Vá waiter GO sớm giả 300 đã đóng:** đòi dòng MARKER GO bình thường trong driver log; trap-only không GO; regression test D1–D4 vào suite thường trực. Lượt thật không còn fixtures chồng W1.
- **Reboot 18:28:09Z giữa 86n2 boot1:** harness chạy lại trọn trên boot2 thay vì ghép pha hai boot; số boot1 giữ làm bằng chứng phụ (F-268 1/12), verdict trọn lấy boot2.
- **F-268-T8-3 tái hiện 2/15** sau 1/15 đợt 300 + caveat baseline chromium W1 — chuỗi đợt sạch GIỮ 0.
- **O8 gate không phải poll-PASS:** POSTBOOT poll0 CHƯA ĐỦ cả hai boot; gate qua chuẩn F-245 — parent phán chuỗi O8 có caveat hay không.
- Tên đường scratch giữ hậu tố `t8-295-run`/`claim-t8-291-*`/`boot45de28aa` trong tên file attempt1 như các đợt trước — chỉ là tên file, nội dung/thời gian thuộc đợt 301/boot ghi rõ trong log.
