# PHASE9 ROUND 282 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness 5/5 exit=0 trên boot sống 7b13ed33 (btime 1797053443 = 05:30:43Z 12/12; khả năng #275/reboot #94, parent phán số). O8 KHÔNG FULL: webkit att1 timeout exit=124 (browser đóng giữa setInputFiles, JSON 1.868 B), att2 21/21 + chromium 21/21 — parent phán chuỗi O8 (đề xuất 281: 18 → 19). P2 W7 KHÔNG tái hiện. F-268-T8-3 TÁI HIỆN 2/15 delta +2 (chromium P4 85m4-lần3 + P4 86n2-lần1) — không đóng hẳn. W2 webkit PASS (hết INCONCLUSIVE 281). Đề xuất 84l10-clean 11 → 12, 86n2-clean 25 → 26, stall 85m4 sạch đợt 27; O8 để parent phán do att1 124. Tự khai F-282-T8-1: suite bootcheck ghi 2 file kit trong cửa DECODE (xem §11).**
> Đợt mở 05:35:51Z 12/12/2026 (12:35:51 +07); FREEZE ~07:35:51Z; hạn cứng 08:35:51Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~06:53Z).

## §1. Verdict — ĐO MỚI 282 (parent quyết FINAL ở §14.2-282)

- **Harness 5/5 exit=0** (launch 06:25:31Z sau DECODE GO 06:22:33Z; ALL DONE 06:41:27Z): webkit 84l10=0 (E4 PASS, W2 PASS), webkit 85m4=0 (P2 PASS — **W7 không tái hiện**; P5 5 mẫu PASS), chromium 84l10=0 (E4 PASS; W1 delta +1 cả ba, baseline nhảy giữa các lần), chromium 85m4=0 (P5 0 mẫu; P4-lần3 delta +2), chromium 86n2=0 (P6 chờ tới elapsed 95 s, playhead=30; P4-lần1 delta +2). `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`. Phase-gate 17 kiểm / 0 hold / 0 mid-window. Không live_diags.
- **O8 KHÔNG FULL PASS:** gate PASS poll 1 (06:41:53Z, route harness-6/6-on-boot F-245-T8-1, gst_so=269, gst_deb=269, inspect=0, dpkg=955); **webkit att1 exit=124** (06:41:53–06:49:55Z, timeout 480 s; log: `page.setInputFiles: Target page, context or browser has been closed`; JSON attempt1 1.868 B giữ riêng), S1 probe ok, **webkit att2 exit=0 21/21** (06:50:10–06:51:32Z, JSON 10.253 B), **chromium exit=0 21/21** (06:51:32–06:52:37Z, JSON 12.618 B). O8 DONE webkit1=124 webkit2=0 chromium=0; phase-gate O8 10/0/0. **Không đề xuất tăng chuỗi O8** — parent phán chuỗi 19 (đề xuất 281) giữ/gãy theo att1 124.
- **F-268-T8-3 — TÁI HIỆN 2 lần:** 2/15 lần đo delta +2 (chromium 85m4 P4-lần3 ct=2,609; chromium 86n2 P4-lần1 ct=2,275; hạ-cánh-về-target=true, errors=0). 13 lần còn lại +1. Hai đợt liên tiếp tái hiện 2/15 (281 ở chromium W1, 282 ở chromium P4) — **KHÔNG đóng hẳn**, tiếp tục theo dõi.
- **P2 W7 (F-272-T8-3) — KHÔNG tái hiện:** webkit 85m4 P2 PASS, reset xong 1389 ms, extraEvents=[] (279 tái hiện; 280 + 281 + 282 sạch — tiếp tục theo dõi).
- **W2 webkit PASS** (playhead cuối=30, tới cuối=true, restart tự nhiên Δ=1) — hết INCONCLUSIVE của 281.
- **Đề xuất chuỗi (parent quyết):** 84l10-clean **11 → 12** (E4 PASS cả hai engine, W2 PASS cả hai; caveat F-268 ở P4 chromium ngoài 84l10); 86n2-clean **25 → 26** (chromium 86n2 exit=0, P6 không restart dư; caveat P4-lần1 delta +2); stall 85m4 **sạch đợt thứ 27** theo thước P5 (wk 5 mẫu ~1,0 s PASS extraEvents=[]; cr 0 mẫu extraEvents=[]); O8 **không đề xuất** (att1 124).
- **Tự khai F-282-T8-1** (suite ghi trong cửa DECODE, §11).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo aggregate-281 §14.1 + (q) (§14.2 còn trống lúc T8 đọc)

- Đợt 281 (T10 §14.1, parent chưa quyết §14.2 lúc đọc): O8 FULL PASS 3/3 đề xuất 18 → 19; 84l10-clean 10 → 11; 86n2-clean 24 → 25; stall 85m4 sạch đợt 26; F-268-T8-3 tái hiện 2/15; W2 webkit INCONCLUSIVE; P2 W7 không tái hiện. (q)-281 bàn giao T8-282: "harness/O8 trên boot sống (F-268-T8-3 tái hiện 2 lần + W2 INCONCLUSIVE đợt 281 — tiếp tục theo dõi, không đóng hẳn; P2 W7 không tái hiện)".
- Boot khi đợt mở: **7b13ed33** (btime 1797053443 = 05:30:43Z, khả năng #275/reboot #94 — parent phán số), sống trọn harness + O8, không reboot giữa đợt tính tới lúc nộp.

## §3. Kit — dựng trước S1

- Kit `round282-t8/` dựng từ round281-t8 bằng `build-kit-282t8.py` (chỉ copy script; sed 281→282, boot 7b3f9312/af33f0dc → 7b13ed33, btime → 1797053443; waiter deadline 08:35; O8 driver GIỮ glob cũ + BỔ SUNG round282-t56/t5 lên đầu cả 2 danh sách; bash -n + python ast + node --check đều OK; grep sau build: 0 sót round281-t8/281t8/7b3f9312/af33f0dc). Gate-check thủ công 2 lần PASS ngay trước khi dựng (kit chưa tồn tại lúc kiểm đầu). Build xong ~05:37Z, trước S1 (05:42:32Z).
- Fixture rebuild sau GO exit=0 (06:24:23–06:25:18Z). Vite lock ticket `t8-round282`.

## §4. POSTBOOT — boot lạnh lúc mở, replay chạy trong đợt

- **Selfcheck 05:37:32Z (boot +7 phút):** 0/6 lib, gst-inspect VẮNG, plugin dir 0, dpkg **2 dòng**, cache 0, lists 3 — boot lạnh, replay chưa chạy.
- **Selfcheck sau GO 06:23:04Z:** **6/6 lib CO**, gst-inspect VẮNG, plugin dir 4, libgst* 34, dpkg **663 dòng**, cache 95, lists 37 — replay đang chạy dở. Harness launch theo tiền lệ (webkit dùng debroot GST).
- **Selfcheck sau O8 06:52:47Z:** gst-inspect vẫn VẮNG, plugin dir 110, dpkg **1618 dòng**, cache 167, lists 37 — replay gần xong (dpkg vượt mốc 1569 của 281) nhưng gstreamer1.0-tools chưa có lúc O8 gate (inspect=0) nên O8 gate dùng route harness-6/6-on-boot (F-245-T8-1) thay vì poll-PASS. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — 5/5 exit=0 (06:25:31–06:41:30Z)

### §5.0 Driver — launch sau GO

- **Launch 06:25:31Z** (gate-check PASS ngay trước, `|| exit 1`). DECODE GO 06:22:33Z (marker S1 05:42:32Z cả hai đường; driver-282 đặt marker 05:45:45Z, long OK 05:51:00Z, normal-a OK 05:58:36Z, b OK 06:06:43Z, c OK 06:17:31Z, d xong + GO 06:22:33Z theo driver log). Marker W1 không xuất hiện trong các lần T8 kiểm.
- Src lúc chạy: preview.tsx **`e6ebd44b`** (không đổi từ 281, mtime 02:40:25Z, giữ nguyên qua harness/O8), styles.css `6252a9a3` không đổi, stabilizePreview.ts (src/lib/) md5 `7c25937f` lúc launch → `c92e6281` lúc nộp (mtime 06:36:24Z, đổi giữa chromium 85m4/86n2; harness serve vite dev src trực tiếp). Summary `smoke/run-webkit-summary.txt` md5 `30bb489a`.

### §5.1 WebKit 84l10 — PASS (E4 PASS; W2 PASS) — exit=0 end 06:28:44Z

- W1-lần1/2/3 PASS delta +1 cả ba (0→1, 1→2, 2→3), hạ-cánh-về-target=true, errors=0 — **không +2**.
- **W2 PASS** (playhead cuối=30, tới cuối=true, restart tự nhiên Δ=1, errors=0) — hết INCONCLUSIVE 281. **E4 PASS** (restartEndedVideo 5→5 sau 3 s, ct cuối=4, ended=true).

### §5.2 WebKit 85m4 — PASS (P2 PASS, W7 không tái hiện; P5 5 mẫu) — exit=0 end 06:32:49Z

- P1 PASS extraEvents=[]; **P2 PASS** — reset xong 1389 ms, extraEvents=[] (**W7 không tái hiện**); P3 PASS 0 restart; P4-lần1/2/3 PASS delta +1 cả ba — **không +2**; **P5 PASS — seek kẹt dài nhất 5 mẫu (~1,0 s), extraEvents=[]**.

### §5.3 Chromium 84l10 — PASS (E4 PASS; W1 delta +1, baseline nhảy) — exit=0 end 06:34:27Z

- W1-lần1/2/3 PASS delta +1 cả ba (0→1, 2→3, 4→5 — baseline nhảy +1 giữa các lần như mẫu 280), hạ-cánh-về-target=true, errors=0 — **không delta +2 ở W1**.
- W2 PASS (29,967, Δ=0); **E4 PASS** (6→6, ct=3,842).

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu; P4-lần3 delta +2) — exit=0 end 06:37:06Z

- P1 PASS, P2 PASS (reset 519 ms, extraEvents=[]), P3 PASS; P4-lần1/2 delta +1, **P4-lần3 delta +2** (ct=2,609) — **F-268-T8-3 tái hiện**; **P5 PASS 0 mẫu extraEvents=[]**.

### §5.5 Chromium 86n2 — PASS (P4-lần1 delta +2) — exit=0 end 06:41:27Z

- P3 PASS; **P4-lần1 delta +2** (ct=2,275) — **F-268-T8-3 tái hiện**, P4-lần2/3 delta +1; P5 PASS 0 mẫu; P6 chờ (HB128 P6-wait tới elapsed 95 s, playhead=30, ct=29,977, paused=true) và pha exit=0 — không restart dư ghi nhận.

## §6. O8 — KHÔNG FULL: att1 124, att2 + chromium 21/21 (06:41:52–06:52:38Z)

- Driver start 06:41:52Z (gate-check PASS ngay trước `|| exit 1`, preview.tsx `e6ebd44b`, lock acquire sạch). O8-GATE poll 1 PASS ngay: `postboot=1 (harness-6/6-on-boot (F-245-T8-1-standard)) gst_so=269 gst_deb=269 inspect=0 dpkg=955`.
- **WebKit att1 exit=124** (06:41:53–06:49:55Z, timeout 480 s; S1 PASS 06:42:11Z rồi `page.setInputFiles: Target page, context or browser has been closed`; JSON attempt1 1.868 B giữ riêng). S1 probe 06:49:55Z ok (probe-143 pageClosed=false, storeAlive). **WebKit att2 exit=0, 21/21 pass, 0 fail, 0 note** (06:50:10–06:51:32Z; JSON 10.253 B). **Chromium exit=0, 21/21** (06:51:32–06:52:37Z; JSON 12.618 B). O8 DONE webkit1=124 webkit2=0 chromium=0; phase-gate O8 10 kiểm / 0 hold / 0 mid-window.
- Chuỗi O8 để parent phán: att1 là timeout/browser-closed (hạ tầng), att2 + chromium sạch 21/21; T8 không gọi đây là FULL PASS và không đề xuất tăng chuỗi. T56 cross-check đợt này T8 chưa kiểm lúc viết.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi

- **Stall 85m4: đề xuất SẠCH đợt thứ 27 theo thước P5.** wk P5 5 mẫu PASS, cr P5 0 mẫu, extraEvents=[] cả hai; không W7.
- **86n2-clean: 25 → 26 (đề xuất).** Chromium 86n2 exit=0; caveat P4-lần1 delta +2.
- **84l10-clean: 11 → 12 (đề xuất).** E4 PASS webkit + chromium; W2 PASS cả hai engine (hết caveat INCONCLUSIVE 281); F-268 tái hiện ở P4 (85m4/86n2), không ở 84l10.

## §8. Bundle + src — bundle mới DXaPSjKo; preview không đổi

- **Bundle dist/: `apps/web/dist/assets/index-DXaPSjKo.js`** 1.863.178 B, md5 `d756f41b`, mtime 05:40:06Z — bundle mới so với DtJ4oPfW của 280/281 (rebuild trong đợt, trước S1). Harness không serve bundle (vite dev src); O8 serve src hiện tại.
- **Src drift:** preview.tsx `e6ebd44b` không đổi; styles.css `6252a9a3` không đổi; stabilizePreview.ts `7c25937f` lúc launch → `c92e6281` lúc nộp (mtime 06:36:24Z, đổi giữa harness — verdict gắn với src như đã serve từng pha). T8 không rebuild bundle.

## §9. Suite kiểm kit — 3/4 trước S1, bootcheck xuyên S1 (F-282-T8-1), rerun sau GO 16/16

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21/0/0** (05:37:39–05:41:41Z, boot test=7b13ed33 — chạy ĐẦU TIÊN, xong trước S1) |
| test-o8gate-glob | **9/9** |
| test-fail-loud | **48/0/0** |
| test-bootcheck-waiter | lần 1 **11 PASS / 0 FAIL / 4 SKIP** exit=2 MARKER-HOLD (S1 lên 05:42:32Z giữa suite; xem §11); rerun sau GO **16/16** exit=0 (06:23:09–06:24:15Z) |

- RAM sampler harness: `smoke/ram-282t8-webkit.log` 34 dòng, avail min **522 MB**.

## §10. Đối chiếu lane khác (đọc đĩa, không phải số của T8)

- Lúc T8 viết (~06:53Z) đã có LIMITS + .done P1, P3, T01, T1, T2, T5, T7 trên đĩa. Nội dung các lane đó không thuộc phạm vi T8; chỉ ghi trạng thái file.

## §11. Tự kiểm DECODE/W1 — TỰ KHAI F-282-T8-1

- DECODE-282: marker S1 lên **05:42:32Z** (cả hai đường, birth/mtime kiểm trực tiếp), driver-282 đặt marker 05:45:45Z, long OK 05:51:00Z, normal-a OK 05:58:36Z, b OK 06:06:43Z, c OK 06:17:31Z, d xong + **GO 06:22:33Z**. T8 xác minh GO bằng driver log thật + marker vắng + gate-check PASS trước mọi ghi/launch sau đó.
- **F-282-T8-1 (tự khai): suite test-bootcheck-waiter ghi 2 file kit trong cửa DECODE.** Suite bắt đầu trước S1 (gate-check pre-suites PASS 05:41:48Z) nhưng S1 lên 05:42:32Z giữa suite; các khối G5/G6/H1/M1 tự MARKER-HOLD đúng luật, nhưng khối G4 đã ghi `smoke/waiter-g4-out.txt` (352 B) và file log suite `smoke/test-bootcheck-waiter-282t8.log` (1.440 B) lúc **05:43:06Z**, trong cửa DECODE — kiểm trực tiếp bằng stat lúc 05:43:09Z (hai file sau đó bị rerun sau GO ghi đè nên mtime hiện tại không còn trong cửa; bằng chứng là stat ghi nhận tại thời điểm đó + stdout MARKER-HOLD của suite). Đây là ghi trong cửa do suite tự ghi, không phải lane ghi tay sau khi thấy marker; parent/T10 phán mức F. Bài học: bootcheck suite phải xong trước S1 như waiter-glob, hoặc khối G4 cần marker-hold như G5+.
- **W1:** marker W1 không xuất hiện trong mọi lần T8 kiểm (gate-check trước mọi launch/ghi: pre-kit thủ công 2 lần, pre-selfcheck, pre-waiter-glob, pre-suites, post-go, post-go-selfcheck, pre-bootcheck-rerun, pre-fixtures, pre-harness-launch, pre-o8, post-o8-selfcheck, pre-limits — đều PASS 2/2 với `|| exit 1` thật; phase-gate harness 17/0/0, O8 10/0/0).

## §12. Bảng nộp đợt 282

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND282_T8_LIMITS.md` | viết ~06:53Z, gate-check PASS ngay trước khi ghi |
| 2. `.done` | `docs/PHASE9_ROUND282_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round282-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo harness/O8: **7b13ed33** (khả năng #275) toàn bộ; kiểm lại trước `.done`.
- Harness: **5/5 exit=0**. O8: **KHÔNG FULL (att1=124, att2 21/21, chromium 21/21)**. Chuỗi đề xuất: 84l10-clean **11 → 12**; 86n2-clean **25 → 26**; stall 85m4 **sạch đợt 27**; O8 parent phán. **F-268-T8-3 TÁI HIỆN 2/15; P2 W7 KHÔNG tái hiện; tự khai F-282-T8-1.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND282_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round282-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **O8 att1 timeout 124:** webkit browser đóng giữa setInputFiles sau S1 PASS, att2 sạch 21/21 ngay sau — mẫu hạ tầng gián đoạn; không FULL PASS đợt này, chuỗi O8 parent phán.
- **F-268-T8-3 (cũ): TÁI HIỆN Ở ĐỢT 282 — 2/15 delta +2** (chromium P4 85m4 + 86n2), đợt thứ hai liên tiếp 2/15 sau 281; vị trí dịch từ W1 sang P4. Tiếp tục theo dõi, không đóng hẳn.
- **P2 W7 không tái hiện** (webkit 85m4 P2 extraEvents=[]) — 3 đợt sạch liên tiếp sau tái hiện 279; tiếp tục theo dõi cùng F-268-T8-3.
- **W2 webkit PASS** (30, Δ=1) — INCONCLUSIVE 281 không lặp lại.
- **F-282-T8-1 (tự khai):** suite bootcheck ghi 2 file trong cửa DECODE (G4 + log suite, 05:43:06Z) dù các khối sau tự MARKER-HOLD — sửa kit đợt sau: marker-hold cho G4/log hoặc chạy bootcheck trước waiter.
- **POSTBOOT:** boot lạnh lúc mở (dpkg 2), replay dở lúc GO (dpkg 663, 6/6 lib), gần xong sau O8 (dpkg 1618, inspect vẫn vắng) — O8 gate route harness-6/6, không có poll-PASS.
- **Src đổi trong đợt:** stabilize đổi 06:36:24Z giữa harness, bundle DXaPSjKo mới, preview giữ nguyên — verdict gắn với src hiện tại.
