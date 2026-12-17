# PHASE9 ROUND 277 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness run 1 HOÀN CHỈNH 5/5 exit=0 trên #266 (webkit 84l10 E4 PASS, webkit 85m4 P5 7 mẫu, chromium 84l10 E4 PASS, chromium 85m4 P5 0 mẫu extraEvents=[], chromium 86n2 P6 KHÔNG-KẸT) + O8 2/3 run pass 21/21 (webkit att1 20/21 exit=1, chỉ E0 fail WebSocket ws://127.0.0.1:5560 connection refused ×3; att2 + chromium 21/21) — KHÔNG FULL PASS, đề xuất O8 GIỮ 17. F-268-T8-3 TÁI HIỆN 2 lần delta +2/15 (webkit 85m4 P4-lần2 + chromium 85m4 P4-lần3) — KHÔNG đóng hẳn. Reboot #85 giữa DECODE (#265→#266 15:10:56Z) buộc re-point kit; POSTBOOT #266 poll-PASS route (iii). T8 tự khai 1 ứng viên F trong DECODE: stdout log suite waiter-glob ghi cuối 14:44:54Z sau marker S1 14:43:54Z (xem §11) — parent phán.**
> Đợt mở 14:35:51Z 11/12/2026 (21:35:51 +07); FREEZE ~16:35:51Z; hạn cứng 17:35:51Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~16:10Z).

## §1. Verdict — ĐO MỚI 277 (parent quyết FINAL ở §14.2-277)

- **Harness 5 pha (run 1 DUY NHẤT, boot #266): 5/5 exit=0, HOÀN CHỈNH** — webkit 84l10 exit=0 (E4 PASS, W1 [1,1,1]), webkit 85m4 exit=0 (P2 W7 KHÔNG tái hiện lần 5 liên tiếp; P5 7 mẫu ~1,4 s; **P4-lần2 delta +2 — F-268-T8-3**), chromium 84l10 exit=0 (E4 PASS; W1 +1 cả ba), chromium 85m4 exit=0 (P5 0 mẫu, extraEvents=[] — không restart ended-at-duration như 276; **P4-lần3 delta +2 — F-268-T8-3**), chromium 86n2 exit=0 (P6 KHÔNG-KẸT; P4 +1 cả ba). ALL DONE 16:00:17Z, phase-gate 17 kiểm / 0 hold / 0 mid-window. Không live_diags; không WATCHDOG-137. `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.
- **O8 — 2/3 run pass, KHÔNG FULL PASS:** webkit att1 **exit=1, 20/21** (chỉ E0 fail: WebSocket `ws://127.0.0.1:5560/` connection refused ×3; 20 bước còn lại PASS gồm S2 MaskPanel+TrackPanel), probe S1 exit=0, webkit att2 **exit=0 (21/21)**, chromium **exit=0 (21/21)**. O8 DONE 16:05:10Z. Gate PASS poll 1 route (iii) poll-PASS `t5-postboot-poll0-79f32260.log` (POSTBOOT #266 DU DIEU KIEN). Att1 khác 276 (timeout import) — lần này chạy trọn 21 bước, chỉ E0 dính lỗi kết nối bridge/agent WS; att2 ngay sau E0 sạch.
- **F-268-T8-3 — TÁI HIỆN 2 lần (headline):** 2 lần delta +2 trong 15 lần đo (webkit 85m4 P4-lần2 15:50:23Z + chromium 85m4 P4-lần3 15:55:06Z; 13 lần còn lại +1) — đợt thứ 3 liên tiếp tái hiện (275: 1, 276: 2, 277: 2), nay có cả WebKit (trước đây chủ yếu chromium). Đề xuất: **KHÔNG đóng hẳn; tiếp tục theo dõi**. Xem §5.2/§5.4/§14.
- **Đề xuất chuỗi (parent quyết):** O8 **GIỮ 17** (2/3, không FULL PASS đợt thứ 2 liên tiếp — không gãy về 0 vì att2+chromium 21/21 và att1 chỉ E0 infra; parent phán); 84l10-clean **6 → 7** (E4 PASS cả hai engine); 86n2-clean **20 → 21** (cr 86n2 P6 KHÔNG-KẸT); stall 85m4 **sạch đợt thứ 22** (wk P5 7 mẫu PASS; cr P5 0 mẫu extraEvents=[] — caveat ended-at-duration của 276 không lặp lại).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo parent §14.2-276 (aggregate-276 47.614 B / `fea28d53`, ĐỢT KHÔNG SẠCH, chuỗi sạch dừng #52)

- Đợt 276: r276 = 14/33/33/30; 204–276 = 930/3.599/3.351/3.304. O8 GIỮ 17 (owner 2/3, att1 timeout; T56 cross-check 3/3); 84l10-clean 5 → 6; 86n2-clean 19 → 20; stall 85m4 sạch đợt 21 với caveat. DECODE 299 → 300 (1 F theo nguyên nhân); W1 0 cửa. OUTAGE #33 (tổng 33). (m) #261/#262 = 1 FINAL (n → 142/173). Bundle CFSnJYnR; preview.tsx `230e9209`.
- Bàn giao (q)-276 cho T8-277: "harness/O8 trên boot sống; F-268-T8-3 tái hiện 2 lần — tiếp tục theo dõi, không đóng hẳn". Boot sống khi đợt mở là **#265** (04d6cb04, btime 1796999699 = 14:34:59Z, reboot #84; #264 9ce9044c sống 5.075 s) — nhưng reboot #85 giữa đợt đổi sang **#266** (xem §3); harness/O8 đo toàn bộ trên #266.

## §3. Boot #265 → #266 — reboot #85 giữa DECODE, kit re-point

| Boot | boot_id (8 ký tự đầu) | btime (Z) | Sống | T8 đo gì |
|---|---|---|---|---|
| #265 | 04d6cb04 | 14:34:59 (1796999699) | chết 15:10:56Z (sống 2.157 s, reboot #85) | kit dựng thẳng + selfcheck 0/6 + fixtures 4/4 + 4/4 suite (waiter-glob 20/0/1 SKIP W8c do marker) |
| #266 | 79f32260 | 15:10:56 (1797001856) | đang sống (kiểm 15:11Z → 16:10Z) | re-point kit + selfcheck 6/6 + fixtures 4/4 + harness 5/5 + O8 2/3 + fail-loud 50/0/0 + waiter-glob rerun 21/0/0 |

- Kit `round277-t8/` dựng từ round276-t8 bằng `build-kit-277t8.py` (chỉ copy script; sed 276→277, boot #265; waiter deadline 17:35; O8 driver GIỮ round cũ + BỔ SUNG round277-t56/t5 lên đầu cả 2 danh sách; bash -n + python ast + node --check đều OK; grep sau build: 0 sót round276-t8/276t8/1dedbcc6/1796988626 ngoài build-kit; POSTBOOT_PASS* có mặt; 0 pkill trong 3 driver). Build xong ~14:38Z, trước S1.
- **Reboot #85 15:10:56Z** trong lúc DECODE driver-277 đang chạy normal-b (marker stale còn lại; P3 restart driver 15:12:10Z trên #266, GO 15:41:48Z). Sau GO, T8 re-point kit #265→#266 (sed boot_id/btime/#266 trong script 277t8, gate-check PASS trước) + sửa boot-comment; smoke extract cũ còn boot #265 là artifact suite, đã regenerate khi rerun waiter-glob trên #266.
- Fixture rebuild 2 lần (mỗi boot) **4/4 VERIFY-OK** cả hai (hevc ba0c7c62, i7 f05daed8, h fbaa3d1a, g a1fb8549). Vite lock ticket `t8-round277`; claim :199 `claim-t8-277-79f32260.txt`.

## §4. POSTBOOT — #265 chưa PASS lúc chết; #266 poll-PASS

- **Selfcheck #265** (14:38:20Z, 991 B): **0/6 lib**, gst-inspect VANG, plugin dir 0, dpkg.log 2 dòng, cache 214, lists 3, MemAvailable 1.643 MB — apt replay chưa chạy lúc boot +3 phút (giống #263 đợt 276).
- **Selfcheck #266** (15:42:30Z): **6/6 lib CO** (kể cả libEGL), gst-inspect 1.624 dòng, plugin dir hệ thống 269, libgst* 79, dpkg.log 1.569 dòng, cache 213 — replay xong trước khi T8 đo (boot +32 phút). gst-plugin-scanner VANG (ghi nhận, không chặn harness/O8).
- **T56-277:** `t5-postboot-poll0-79f32260.log` = `KET LUAN: DU DIEU KIEN chay WebKit` (GST plugin hệ thống 269, đủ isomp4+libav, apt đủ 13 package). POSTBOOT_FINAL cho #263/#264/#265 đã có trong round277-t56. O8 gate qua route (iii) poll-PASS thật, không cần thay thế chuẩn F-245-T8-1 như 276.

## §5. Harness 5 pha — run 1 DUY NHẤT, 5/5 exit=0, HOÀN CHỈNH, trên #266

### §5.0 Driver — launch sau GO, W1 chưa từng xuất hiện, BOOT-CHECK-OK #266

- **Driver launch 15:43:21Z** (gate-check PASS ngay trước, `|| exit 1`). DECODE GO 15:41:48Z (DLOG "MARKER DECODE-MEASURING GO (trap, driver-277 ket thuc/bi kill)" + "driver-277 ket thuc" cùng giây); T8 launch ~1,5 phút sau GO sau khi re-point/selfcheck/fixtures — **marker W1 không xuất hiện lần nào** tới hết O8 (gate-check/phase-gate kiểm liên tục; T4 poll cuối T8 thấy là #9 14:43:50Z gate0=khong-dat trên #265). Phase-gate tổng kết 17 kiểm / 0 hold / 0 mid-window.
- **ALL DONE 16:00:17Z: `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.** Không live_diags; không WATCHDOG-137; vite lock nhả sau mỗi pha (release_gate_rc=0 cả 5 pha). CHECK-FRESH-OK; XVFB-199-CLAIM-OK nhãn round đúng.
- Src lúc chạy: preview.tsx **ba5d29b9** (đổi từ `230e9209` của 276, mtime 14:39:12Z — trước harness, giữ nguyên tới sau O8), styles.css **6252a9a3** không đổi, stabilizePreview.ts đổi trong lúc harness chạy (mtime 15:58:54Z, md5 sau O8 `a436d494` — lane khác sửa giữa pha chromium 86n2; harness serve vite dev src trực tiếp, ghi rõ để parent lưu ý). Harness không serve bundle.
- Summary `smoke/run-webkit-summary.txt` 25.475 B / md5 `ed5e889e` (không đổi sau fail-loud rerun).

### §5.1 WebKit 84l10 — PASS (E4 PASS; W1 [1,1,1]) — start 15:43:28Z, exit=0 end 15:47:10Z

- **W1 3/3 PASS** — delta +1 cả ba (0→1, 1→2, 2→3), hạ-cánh-về-target=true, errors=0. **KHÔNG +2**.
- **W2 PASS** — playhead cuối=29,933, restart tự nhiên Δ=0, errors=0.
- **E4 PASS — tới cuối=true**, playing cuối=false, restartEndedVideo tại cuối=3 → sau 3 s=3, ct cuối=4, ended=true, errors=0.

### §5.2 WebKit 85m4 — PASS (P2 W7 KHÔNG tái hiện lần 5; P5 7 mẫu; **F-268-T8-3 ở P4-lần2**) — exit=0 end 15:51:36Z, live_diags=0

- P1 PASS (extraEvents=[]); P2 **PASS** — reset xong 1.701 ms, extraEvents=[] (**W7 không tái hiện đợt thứ 5 liên tiếp** 273–277); P3 PASS (0 restart); P4-lần1 PASS (delta +1), P4-lần2 PASS (**delta +2** — **F-268-T8-3 TÁI HIỆN trên WebKit**, 15:50:23Z, ct=9,742, hạ-cánh-về-target=true, errors=0), P4-lần3 PASS (delta +1); **P5 PASS — seek kẹt dài nhất 7 mẫu (~1,4 s), extraEvents=[] — 0 restart do stall**.

### §5.3 Chromium 84l10 — PASS (E4 PASS; W1 +1 cả ba) — exit=0 end 15:53:14Z

- W1-lần1/2/3 PASS (delta +1 cả ba, hạ-cánh-về-target=true, errors=0) — **không +2 ở pha này** (khác 276).
- W2 PASS (playhead cuối=30, restart tự nhiên Δ=0, errors=0); **E4 PASS** (tới cuối=true, playing cuối=false, restartEndedVideo 6→6 sau 3 s, ct cuối=3,961, ended=false, errors=0).

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu extraEvents=[]; **F-268-T8-3 ở P4-lần3**) — exit=0 end 15:55:55Z, live_diags=0

- P1 PASS, P2 PASS (reset xong 681 ms), P3 PASS (0 restart), P4-lần1/2 PASS (delta +1), P4-lần3 PASS (**delta +2** — **F-268-T8-3 TÁI HIỆN lần 2 trong đợt**, 15:55:06Z, ct=2,601, hạ-cánh-về-target=true, errors=0).
- **P5 PASS — seek kẹt dài nhất 0 mẫu (~0,0 s), extraEvents=[]** — restart ended-at-duration của 276 KHÔNG lặp lại.

### §5.5 Chromium 86n2 — PASS (P6 KHÔNG-KẸT) — exit=0 end 16:00:17Z, live_diags=0

- P3 PASS, P4-lần1/2/3 PASS (delta +1 cả ba — không +2 ở pha này, khác 276), P5 PASS (seek kẹt 0 mẫu, extraEvents=[]), **P6 KHÔNG-KẸT** (0 restart trong 90 s chờ, extraEvents=[], after-landing n=45/50, ct=30).

## §6. O8 — 2/3 run pass (att1 20/21 E0 WebSocket; att2 + chromium 21/21)

### §6.0 O8 — trạng thái + gate (PASS poll 1, route (iii) poll-PASS)

- **O8 DONE 16:05:10Z, webkit1=1 webkit2=0 chromium=0 (2/3 run pass).** Driver start 16:00:40Z (gate-check PASS ngay trước), BOOT-CHECK-OK (#266), preview.tsx `ba5d29b9` ghi trong log driver. **O8-GATE PASS poll 1 (16:00:44Z)** qua route (iii) `t5-postboot-poll0-79f32260.log` (poll-PASS), gst_so=269, inspect=1.624, dpkg=1.569. Phase-gate O8: 10 kiểm / 0 hold / 0 mid-window.
- Att1 16:00:45–16:02:28Z (exit=1); probe S1 16:02:29Z exit=0; att2 tới 16:04:01Z; chromium 16:04:01–16:05:10Z.

### §6.1 O8 — giá trị đo từng run

- **WebKit att1 (exit=1, 20/21):** S0–S7 đều PASS (gồm S2 `MaskPanel + TrackPanel đều hiện`, S5 mask bám track, S7 bóng giữa mask); chỉ **E0 FAIL** — pageerror WebSocket `ws://127.0.0.1:5560/` connection refused ×3 (bridge/agent WS không có server nghe lúc att1). JSON `o8w-clicktest-report-attempt1.json` 10.901 B. Không hang import như att1-276.
- **Probe S1 (exit=0):** trang/store sống bình thường ngay sau att1 (JSON probe 3.796 B).
- **WebKit att2 (exit=0): 21/21 True** (E0 sạch). JSON `o8w-clicktest-report-attempt2.json` 10.253 B.
- **Chromium (exit=0): 21/21 True.** JSON `o8-clicktest-report-chromium.json` 12.618 B. S2 MaskPanel+TrackPanel PASS; **E0 PASS**.

### §6.2 O8 — verdict (parent quyết): GIỮ 17, không FULL PASS đợt này

- Phạm vi đo: O8 serve vite dev src trực tiếp. Fix files: preview.tsx **`ba5d29b9`** (ĐÃ ĐỔI so với 276 `230e9209`) + styles.css `6252a9a3` không đổi. Cả 2 run hoàn thành sạch (att2 + chromium) đều 21/21 trên preview mới; att1 cũng 20/20 bước chức năng, chỉ E0 dính WS infra — nhưng chuẩn chuỗi là 3/3 FULL PASS nên **không đủ tăng 18**. Đề xuất **O8 GIỮ 17** (không gãy về 0; parent phán theo tiền lệ att-fail infra 276). T56 cross-check đợt này T8 chưa kiểm lúc viết — đối chiếu thuộc T10/parent.

### §6.3 O8 — S2 TrackPanel vẫn hiện (không hồi quy F-268-T8-4)

- S2 `MaskPanel + TrackPanel đều hiện` PASS ở cả 3 run (att1 + att2 + chromium). F-268-T8-4 vẫn sửa gốc; không bằng chứng hồi quy.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi

- **Stall 85m4: đề xuất SẠCH đợt thứ 22, không caveat.** wk P5 7 mẫu (~1,4 s) PASS 0 restart; cr P5 0 mẫu extraEvents=[] (ended-at-duration 276 không lặp lại). W7 không tái hiện lần 5 liên tiếp.
- **86n2-clean: 20 → 21 (đề xuất).** cr 86n2 P6 KHÔNG-KẸT.
- **84l10-clean: 6 → 7 (đề xuất).** wk E4 PASS + cr E4 PASS (delta +2 nằm ở 85m4, không phá E4).

## §8. Bundle + src — bundle MỚI index-Hc_mF8-U.js; preview đổi, stabilize đổi giữa harness

- **Bundle dist/: `apps/web/dist/assets/index-Hc_mF8-U.js`** 1.862.418 B, md5 `ec41680e`, mtime 14:42:11Z — bundle mới trong đợt (CFSnJYnR không còn hiện tại). O8/harness không serve bundle này (vite dev src).
- **Src drift:** preview.tsx `230e9209` (276) → **`ba5d29b9`** (mtime 14:39:12Z, giữ nguyên qua harness/O8); styles.css `6252a9a3` không đổi; stabilizePreview.ts mtime **15:58:54Z giữa harness** (md5 sau O8 `a436d494`) — pha chromium 86n2 chạy lúc file đang đổi; verdict harness gắn với src như đã serve từng pha, parent lưu ý. T8 không rebuild bundle.

## §9. Suite kiểm kit — 4/4 trên #265 trước S1 (waiter SKIP W8c) + rerun trên #266

| Suite | Kết quả |
|---|---|
| test-o8gate-glob | **9/9** (#265, gate-check 14:39:50Z — chạy TRƯỚC suite chậm) |
| test-fail-loud | **48/0/0** (#265, 14:40Z) + **50/0/0 SAU harness** (#266, 16:05Z — live $SUM branch; md5 summary `ed5e889e` không đổi) |
| test-bootcheck-waiter | **16/16** (#265, xong 14:41:42Z) |
| test-waiter-glob | **20/0/1 SKIP W8c** (#265, marker DECODE lên giữa suite — MARKER-HOLD đúng) → **rerun 21/0/0** (#266, 16:05–16:09Z, boot test=79f32260) |

- RAM sampler harness: `smoke/ram-277t8-webkit.log` **35 mẫu**, MemAvailable min **448 MB**, đầu 1.129 MB.

## §10. Đối chiếu lane khác (đọc đĩa, không phải số của T8)

- Lúc T8 viết (~16:10Z) đã có LIMITS P1, P3, T01, T1, T2, T5, T7 trên đĩa; P2/P4/T4/T56/T9 chưa nộp LIMITS (POSTBOOT_FINAL + poll0 của T56 đã có). Nội dung các lane đó không thuộc phạm vi T8; chỉ ghi trạng thái file.

## §11. Tự kiểm DECODE/W1 — T8 tự khai 1 ứng viên F (stdout log suite)

- DECODE-277: marker S1 lên **14:43:54Z** (cả hai đường, birth kiểm trực tiếp); driver-277 start 14:47:16Z (marker đặt lại), long OK 14:52:37Z, normal-a OK 14:58:54Z, reboot #85 15:10:56Z giết driver giữa normal-b, P3 restart driver 15:12:10Z trên #266 (long OK 15:17:11Z, a 15:24:21Z, b 15:29:50Z, c 15:34:42Z, d xong ~15:40Z), **GO 15:41:48Z**. T8 xác minh GO bằng DLOG thật + marker vắng + gate-check PASS trước mọi ghi/launch sau đó.
- **Ứng viên F tự khai:** suite waiter-glob chạy 14:41:51Z với stdout redirect vào `smoke/test-waiter-glob-277t8.log`; per-block marker_gate giữ đúng (W8c MARKER-HOLD 14:44:54Z, SKIP), và `find round277-t8 -newermt marker` chỉ có đúng file log đó — nhưng log ghi cuối **14:44:54Z, sau marker 14:43:54Z** (dòng MARKER-HOLD/SKIP/tổng kết). Các đợt trước stdout suite không redirect vào cây nên find rỗng; đợt này T8 redirect nên có ghi trong cửa DECODE. T8 không tự phán F/không — ghi rõ để parent/T10/P3 phán theo tiền lệ (ghi log stdout của chính suite đang bị hold). Mọi ghi kit/suite/fixtures còn lại đều trước S1 hoặc sau GO.
- **W1:** marker W1 **không xuất hiện** từ GO 15:41:48Z tới hết O8 16:05:10Z và suite rerun 16:09:51Z trong các lần T8 kiểm (gate-check trước mọi launch/ghi + phase-gate harness 17/0/0 + O8 10/0/0, mọi launch gate-check `|| exit 1` thật sự).

## §12. Bảng nộp đợt 277

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND277_T8_LIMITS.md` | viết ~16:10Z, gate-check PASS ngay trước khi ghi |
| 2. `.done` | `docs/PHASE9_ROUND277_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round277-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo harness/O8: **#266** (79f32260, btime 1797001856); kiểm lại trước `.done`.
- Harness 277: **5/5 pha exit=0**. O8: **2/3 run pass 21/21** (att1 20/21 E0 WebSocket). Chuỗi đề xuất: O8 **GIỮ 17**; 84l10-clean **6 → 7**; 86n2-clean **20 → 21**; stall 85m4 **sạch đợt 22**. **F-268-T8-3 TÁI HIỆN 2 lần +2.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND277_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round277-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **F-268-T8-3 (cũ): TÁI HIỆN 2 LẦN Ở ĐỢT 277 — delta=+2 ở webkit 85m4 P4-lần2 (15:50:23Z) + chromium 85m4 P4-lần3 (15:55:06Z), 2/15 lần đo.** Đợt thứ 3 liên tiếp tái hiện (275: 1, 276: 2, 277: 2) sau 1 đợt HẾT ở 274; lần này cả hai ở 85m4 và có WebKit — không khu trú engine/pha cố định. Script vẫn PASS cả hai (hạ-cánh-về-target=true). Đề xuất: **không đóng hẳn**; artifact bắn lặp ngắt quãng, tần suất ổn định ~2/đợt.
- **O8 att1 E0 WebSocket 5560 (exit=1, 20/21):** khác att1-276 (timeout import) — att1-277 chạy trọn chức năng, chỉ E0 dính WS bridge connection refused ×3, att2 ngay sau sạch. Mẫu att1-fail-infra đợt thứ 2 liên tiếp làm mất FULL PASS 3/3 (O8 GIỮ 17 đề xuất). Nếu WS 5560 là agent bridge của app thì cần lane chủ xác nhận server có phải chạy kèm khi O8 hay E0 nên loại trừ lỗi này — T8 không tự sửa tiêu chí.
- **Reboot #85 giữa DECODE:** #265 sống 2.157 s, chết giữa normal-b; P3 restart driver toàn bộ trên #266, GO trễ tới 15:41:48Z; T8 re-point kit + fixtures lại, vẫn kịp harness+O8 trước FREEZE. Bài học: kit phải re-point được nhanh sau GO (sed boot_id/btime) thay vì dựng lại từ đầu.
- **Ứng viên F stdout log suite (§11):** redirect stdout suite vào cây làm log ghi trong cửa DECODE dù per-block gate đúng — đợt sau chạy suite không redirect vào cây (để stdout qua agent hoặc /tmp) như các đợt trước.
- **Stabilize đổi giữa harness** (mtime 15:58:54Z, §8) + preview đổi trước harness + bundle mới Hc_mF8-U — verdict O8/harness gắn với src hiện tại, không byte-identical với bản verify trước.
- **F-272-T8-2 (P2 W7): KHÔNG tái hiện đợt thứ 5 liên tiếp** (wk P2 reset 1.701 ms PASS).
- **Viết lại sau khi đóng:** theo dõi như các đợt 179/185 — kiểm lại aggregate sau vài phút (không thuộc phạm vi T8).
