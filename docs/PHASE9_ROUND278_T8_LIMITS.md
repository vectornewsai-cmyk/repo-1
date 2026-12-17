# PHASE9 ROUND 278 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness run 1 HOÀN CHỈNH 5/5 exit=0 trên #267 (webkit 84l10 E4 PASS, webkit 85m4 P5 5 mẫu, chromium 84l10 E4 PASS, chromium 85m4 P5 0 mẫu extraEvents=[], chromium 86n2 P6 KHÔNG-KẸT) + O8 1/3 run pass (webkit att1+att2 đều exit=2 timeout chờ project mẫu tự load, probe S1 exit=2; chromium 21/21) — KHÔNG FULL PASS, đề xuất O8 GIỮ 17 (parent phán). F-268-T8-3 TÁI HIỆN 1 lần delta +2/15 (chromium 86n2 P4-lần2) — KHÔNG đóng hẳn. POSTBOOT #267 chưa PASS (replay đứng yên, dpkg 2 dòng, 0/6 lib) — O8 gate qua thay thế chuẩn harness-6/6-on-boot (F-245-T8-1). T8: 0 file ghi trong cửa DECODE (stdout suite ra /tmp, bài học 277 đã sửa).**
> Đợt mở 17:35:51Z 11/12/2026 (00:35:51 +07 12/12); FREEZE ~19:35:51Z; hạn cứng 20:35:51Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~18:50Z).

## §1. Verdict — ĐO MỚI 278 (parent quyết FINAL ở §14.2-278)

- **Harness 5 pha (run 1 DUY NHẤT, boot #267): 5/5 exit=0, HOÀN CHỈNH** — webkit 84l10 exit=0 (E4 PASS, W1 +1 cả ba), webkit 85m4 exit=0 (P2 W7 KHÔNG tái hiện lần 6 liên tiếp; P5 5 mẫu ~1,0 s; P4 +1 cả ba), chromium 84l10 exit=0 (E4 PASS; W1 delta +1 cả ba), chromium 85m4 exit=0 (P5 0 mẫu, extraEvents=[]; P4 +1 cả ba), chromium 86n2 exit=0 (P6 KHÔNG-KẸT; **P4-lần2 delta +2 — F-268-T8-3**). ALL DONE 18:33:27Z, phase-gate 17 kiểm / 0 hold / 0 mid-window. Không live_diags; không WATCHDOG-137. `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.
- **O8 — 1/3 run pass, KHÔNG FULL PASS:** webkit att1 **exit=2** (timeout chờ project mẫu tự load 3 clip/media bin 2 item, last=null, JSON 677 B, 0 bước chạy), probe S1 **exit=2**, webkit att2 **exit=2** (cùng timeout, JSON 677 B), chromium **exit=0 (21/21)**. O8 DONE 18:47:36Z. Gate PASS poll 1 qua thay thế chuẩn `harness-6/6-on-boot (F-245-T8-1-standard)` (gst_so=269 debroot, inspect=0, dpkg=2). Khác 276/277 (att1 fail, att2 sạch): đợt này CẢ HAI att webkit + probe đều kẹt ở bước load project mẫu — mẫu mới, xem §6/§14.
- **F-268-T8-3 — TÁI HIỆN 1 lần:** delta +2 ở chromium 86n2 P4-lần2 18:30:52Z (ct=2,349, hạ-cánh-về-target=true, errors=0), 1/15 lần đo (14 lần +1) — đợt thứ 4 liên tiếp tái hiện (275: 1, 276: 2, 277: 2, 278: 1). Đề xuất: **KHÔNG đóng hẳn; tiếp tục theo dõi**.
- **Đề xuất chuỗi (parent quyết):** O8 **GIỮ 17** (1/3, không FULL PASS đợt thứ 3 liên tiếp; không tự gãy về 0 — chromium 21/21 + harness webkit 5/5, nhưng webkit O8 fail cả 2 att là nặng hơn tiền lệ att-fail-infra, parent phán giữ/gãy); 84l10-clean **7 → 8** (E4 PASS cả hai engine); 86n2-clean **21 → 22** (cr 86n2 P6 KHÔNG-KẸT); stall 85m4 **sạch đợt thứ 23** (wk P5 5 mẫu PASS; cr P5 0 mẫu extraEvents=[]).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo parent §14.2-277 (aggregate-277 45.347 B / `f440b31e`, ĐỢT KHÔNG SẠCH, chuỗi sạch dừng #52)

- Đợt 277: r277 = 14/33/33/30; 204–277 = 944/3.632/3.381/3.334. O8 GIỮ 17 (owner 2/3, att1 20/21 E0 WebSocket; T56 cross-check 3/3); 84l10-clean 6 → 7; 86n2-clean 20 → 21; stall 85m4 sạch đợt 22. DECODE 300 → 302; W1 2 cửa 0 spike, chuỗi 0-vi-phạm 0 → 1. OUTAGE GIỮ 33. Bundle Hc_mF8-U; preview.tsx `ba5d29b9`.
- Bàn giao (q)-277 cho T8-278: "harness/O8 + F-268-T8-3". Boot sống khi đợt mở là **#267** (e5d35a51, btime 1797010343 = 17:32:23Z, reboot #86; #266 79f32260 đã chết) — harness/O8 đo toàn bộ trên #267, không reboot giữa đợt tính tới lúc viết.

## §3. Boot #267 — kit dựng trước S1, không reboot giữa đợt

- Kit `round278-t8/` dựng từ round277-t8 bằng `build-kit-278t8.py` (chỉ copy script; sed 277→278, boot #267 e5d35a51/btime 1797010343; waiter deadline 20:35; O8 driver GIỮ round cũ + BỔ SUNG round278-t56/t5 lên đầu cả 2 danh sách; bash -n + python ast + node --check đều OK; grep sau build: 0 sót round277-t8/277t8/79f32260). Build xong ~17:38Z, trước S1 (17:44:08Z), gate-check PASS ngay trước.
- Fixture rebuild sau GO **4/4 VERIFY-OK** (hevc ba0c7c62, i7 f05daed8, h fbaa3d1a, g a1fb8549) — lần thử trước S1 bị gate-check chặn đúng (marker DECODE hiện 17:44:27Z, exit 1, không ghi). Vite lock ticket `t8-round278`; claim :199 `claim-t8-278-e5d35a51.txt`.

## §4. POSTBOOT — #267 CHƯA PASS (replay đứng yên), gate O8 qua thay thế chuẩn

- **Selfcheck #267** (17:38:17Z và 18:16:13Z, cùng 989 B): **0/6 lib** (thiếu cả libEGL), gst-inspect VANG, plugin dir hệ thống 0, dpkg.log **2 dòng**, cache 0, lists 5 — apt replay không chạy suốt boot tính tới GO (boot +44 phút). T56 replay-watch ghi STALL-OBSERVED 18:15:47Z (frozen 2.406 s, MONITOR-ONLY không repair). Không có POSTBOOT_PASS/poll-PASS cho e5d35a51 lúc O8 chạy.
- Hệ quả: O8 gate không qua route (i)/(iii), qua **thay thế chuẩn F-245-T8-1** (harness 5/5 exit=0 trên chính boot này + selfcheck boot này tồn tại) — đúng cơ chế cài sẵn trong driver, gst_so=269 từ debroot. WebKit harness chạy qua debroot nên vẫn đo được; verdict POSTBOOT #267 thuộc T56/T5/parent. T4 gate0=khong-dat xuyên suốt (postboot_exit=1) nên W1 chưa mở (xem §11).

## §5. Harness 5 pha — run 1 DUY NHẤT, 5/5 exit=0, HOÀN CHỈNH, trên #267

### §5.0 Driver — launch sau GO, W1 chưa từng xuất hiện, BOOT-CHECK-OK #267

- **Driver launch 18:17:34Z** (gate-check PASS 18:17:33Z, `|| exit 1`). DECODE GO 18:15:29Z (DLOG "MARKER DECODE-MEASURING GO (driver-278 ket thuc binh thuong)" + "driver-278 ket thuc" cùng giây); T8 selfcheck + fixtures sau GO rồi launch — **marker W1 không xuất hiện lần nào** tới hết O8 (T4 gate0 không đạt do POSTBOOT). Phase-gate tổng kết 17 kiểm / 0 hold / 0 mid-window.
- **ALL DONE 18:33:27Z: `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.** Không live_diags; không WATCHDOG-137; vite lock nhả sau mỗi pha (release_gate_rc=0 cả 5 pha). CHECK-FRESH-OK; XVFB-199-CLAIM-OK nhãn round đúng.
- Src lúc chạy: preview.tsx **91146d94** (đổi từ `ba5d29b9` của 277, mtime 17:39:39Z — trước harness, giữ nguyên tới sau O8), styles.css **6252a9a3** không đổi, stabilizePreview.ts đổi trong lúc harness chạy (mtime 18:29:06Z, md5 sau O8 `416f5e22`; trước harness `b56aa23b` — lane khác sửa giữa pha chromium 85m4/86n2; harness serve vite dev src trực tiếp, ghi rõ để parent lưu ý). Harness không serve bundle.
- Summary `smoke/run-webkit-summary.txt` 25.695 B / md5 `1ee1e5b6` (không đổi sau fail-loud rerun).

### §5.1 WebKit 84l10 — PASS (E4 PASS; W1 +1 cả ba) — start 18:17:39Z, exit=0 end 18:20:45Z

- **W1 3/3 PASS** — delta +1 cả ba (0→1, 1→2, 2→3), hạ-cánh-về-target=true, errors=0. **KHÔNG +2**.
- **W2 PASS** — playhead cuối=30, restart tự nhiên Δ=0, errors=0.
- **E4 PASS — tới cuối=true**, playing cuối=false, restartEndedVideo tại cuối=4 → sau 3 s=4, ct cuối=4, ended=true, errors=0.

### §5.2 WebKit 85m4 — PASS (P2 W7 KHÔNG tái hiện lần 6; P5 5 mẫu) — exit=0 end 18:24:47Z, live_diags=0

- P1 PASS (extraEvents=[]); P2 **PASS** — reset xong 926 ms, extraEvents=[] (**W7 không tái hiện đợt thứ 6 liên tiếp** 273–278); P3 PASS (0 restart); P4-lần1/2/3 PASS (delta +1 cả ba — **không +2 ở pha này**, khác 277); **P5 PASS — seek kẹt dài nhất 5 mẫu (~1,0 s), extraEvents=[] — 0 restart do stall**.

### §5.3 Chromium 84l10 — PASS (E4 PASS; W1 delta +1 cả ba) — exit=0 end 18:26:26Z

- W1-lần1/2/3 PASS (delta +1 cả ba: 0→1, 2→3, 4→5 — baseline nhảy +1 giữa các lần đo, ghi nhận; hạ-cánh-về-target=true, errors=0) — **không +2 ở pha này**.
- W2 PASS (playhead cuối=29,967, restart tự nhiên Δ=0, errors=0); **E4 PASS** (tới cuối=true, playing cuối=false, restartEndedVideo 6→6 sau 3 s, ct cuối=4, ended=false, errors=0).

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu extraEvents=[]) — exit=0 end 18:29:06Z, live_diags=0

- P1 PASS, P2 PASS (reset xong 591 ms), P3 PASS (0 restart), P4-lần1/2/3 PASS (delta +1 cả ba — **không +2 ở pha này**, khác 277).
- **P5 PASS — seek kẹt dài nhất 0 mẫu (~0,0 s), extraEvents=[]**.

### §5.5 Chromium 86n2 — PASS (P6 KHÔNG-KẸT; **F-268-T8-3 ở P4-lần2**) — exit=0 end 18:33:26Z, live_diags=0

- P3 PASS, P4-lần1 PASS (delta +1), P4-lần2 PASS (**delta +2** — **F-268-T8-3 TÁI HIỆN lần duy nhất trong đợt**, 18:30:52Z, ct=2,349, hạ-cánh-về-target=true, errors=0), P4-lần3 PASS (delta +1), P5 PASS (seek kẹt 0 mẫu, extraEvents=[]), **P6 KHÔNG-KẸT** (verdict JSON: 0 restart trong 90 s chờ, extraEvents=[], baseRestart=endRestart=8, after-landing n=49/50, ct=29,987).

## §6. O8 — 1/3 run pass (webkit att1+att2 timeout load project mẫu; chromium 21/21)

### §6.0 O8 — trạng thái + gate (PASS poll 1, thay thế chuẩn F-245-T8-1)

- **O8 DONE 18:47:36Z, webkit1=2 webkit2=2 chromium=0 (1/3 run pass).** Driver start 18:34:01Z (gate-check PASS ngay trước), BOOT-CHECK-OK (#267), preview.tsx `91146d94` ghi trong log driver. **O8-GATE PASS poll 1 (18:34:02Z)** qua thay thế chuẩn `harness-6/6-on-boot (F-245-T8-1-standard)`, gst_so=269 (debroot), inspect=0, dpkg=2. Phase-gate O8: 10 kiểm / 0 hold / 0 mid-window.
- Att1 18:34:02–18:38:13Z (exit=2); probe S1 18:38:13–18:42:22Z (exit=2); att2 18:42:23–18:46:33Z (exit=2); chromium 18:46:33–18:47:36Z (exit=0).

### §6.1 O8 — giá trị đo từng run

- **WebKit att1 (exit=2, 0/21 bước chạy):** vite dev lên, bridge OK, webkit 27.2 launched, rồi **timeout chờ project mẫu tự load (3 clip, media bin 2 item) (last=null)**. JSON `o8w-clicktest-report-attempt1.json` 677 B, results=[].
- **Probe S1 (exit=2):** cùng không qua được bước load — khác 276/277 (probe exit=0 ngay sau att1).
- **WebKit att2 (exit=2, 0/21):** cùng timeout load project mẫu. JSON `o8w-clicktest-report-attempt2.json` 677 B.
- **Chromium (exit=0): 21/21 True.** JSON `o8-clicktest-report-chromium.json` 12.618 B. S2 MaskPanel+TrackPanel PASS; **E0 PASS**.

### §6.2 O8 — verdict (parent quyết): đề xuất GIỮ 17, không FULL PASS đợt này

- Phạm vi đo: O8 serve vite dev src trực tiếp. Fix files: preview.tsx **`91146d94`** (ĐÃ ĐỔI so với 277 `ba5d29b9`) + styles.css `6252a9a3` không đổi. Chromium 21/21 trên preview mới chứng minh chức năng O8 còn nguyên ở engine đó; nhưng WebKit không load được project mẫu ở cả 2 att + probe — không đủ bằng chứng để kết luận infra thoáng qua như 276/277, cũng chưa đủ để kết luận hồi quy sản phẩm (harness WebKit 5/5 trên cùng boot/src, nhưng harness không load project mẫu kiểu O8). Chuẩn chuỗi 3/3 FULL PASS không đạt nên **không tăng 18**; đề xuất **O8 GIỮ 17** và parent phán giữ/gãy + giao lane chủ preview/O8 điều tra load project mẫu trên WebKit. T56 cross-check đợt này T8 chưa kiểm lúc viết — đối chiếu thuộc T10/parent.

### §6.3 O8 — S2 TrackPanel (chỉ chromium đo được)

- S2 `MaskPanel + TrackPanel đều hiện` PASS ở chromium; webkit không tới được S2 (kẹt load) nên không có bằng chứng mới về F-268-T8-4 trên WebKit đợt này.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi

- **Stall 85m4: đề xuất SẠCH đợt thứ 23, không caveat.** wk P5 5 mẫu (~1,0 s) PASS 0 restart; cr P5 0 mẫu extraEvents=[]. W7 không tái hiện lần 6 liên tiếp.
- **86n2-clean: 21 → 22 (đề xuất).** cr 86n2 P6 KHÔNG-KẸT.
- **84l10-clean: 7 → 8 (đề xuất).** wk E4 PASS + cr E4 PASS (delta +2 nằm ở 86n2, không phá E4).

## §8. Bundle + src — bundle MỚI index-Bi4c_brg.js; preview đổi, stabilize đổi giữa harness

- **Bundle dist/: `apps/web/dist/assets/index-Bi4c_brg.js`** 1.863.273 B, md5 `0afdb30f`, mtime 17:41Z — bundle mới trong đợt (Hc_mF8-U không còn hiện tại). O8/harness không serve bundle này (vite dev src).
- **Src drift:** preview.tsx `ba5d29b9` (277) → **`91146d94`** (mtime 17:39:39Z, giữ nguyên qua harness/O8); styles.css `6252a9a3` không đổi; stabilizePreview.ts mtime **18:29:06Z giữa harness** (md5 sau O8 `416f5e22`) — pha chromium 86n2 chạy lúc file đang đổi; verdict harness gắn với src như đã serve từng pha, parent lưu ý. T8 không rebuild bundle.

## §9. Suite kiểm kit — 4/4 trước S1, stdout ra /tmp (bài học 277)

| Suite | Kết quả |
|---|---|
| test-o8gate-glob | **9/9** (17:38:36Z) |
| test-fail-loud | **48/0/0** (17:38:46Z) + **50/0/0 SAU harness** (18:47:55Z — live $SUM branch; md5 summary `1ee1e5b6` không đổi) |
| test-bootcheck-waiter | **16/16** (xong 17:40:08Z) |
| test-waiter-glob | **21/0/0** (17:40:18–17:44:20Z, boot test=e5d35a51 — marker S1 lên 17:44:08Z giữa suite nhưng per-block gate giữ đúng và stdout redirect ra /tmp nên 0 file kit ghi trong cửa, xem §11) |

- RAM sampler harness: `smoke/ram-278t8-webkit.log` 32 mẫu, MemAvailable min **521 MB**, đầu 769 MB.

## §10. Đối chiếu lane khác (đọc đĩa, không phải số của T8)

- Lúc T8 viết (~18:50Z) đã có LIMITS P1, P3, T01, T1, T2, T5, T7 trên đĩa; P2/P4/T4/T56/T9 chưa nộp LIMITS. Nội dung các lane đó không thuộc phạm vi T8; chỉ ghi trạng thái file.

## §11. Tự kiểm DECODE/W1 — 0 F tự khai

- DECODE-278: marker S1 lên **17:44:08Z** (cả hai đường, mtime kiểm trực tiếp), gỡ ~17:47Z (G1), driver-278 đặt marker lại 17:47:07Z, long OK 17:52:04Z, normal-a OK 17:56:54Z, b OK 18:04:16Z, c OK 18:10:38Z, d OK + **GO 18:15:29Z** (5/5 OK att1, không reboot). T8 xác minh GO bằng DLOG thật + marker vắng + gate-check PASS trước mọi ghi/launch sau đó.
- **0 file kit ghi trong cửa DECODE:** `find round278-t8 -newermt 17:44:08Z ! -newermt 18:15:29Z` rỗng — suite waiter-glob chạy xuyên qua thời điểm marker lên nhưng stdout ra /tmp và per-block marker_gate giữ đúng (bài học ứng viên F-277 đã sửa). Lần thử fixtures 17:44:27Z bị gate-check `|| exit 1` chặn, không ghi.
- **W1:** marker W1 **không xuất hiện** từ GO 18:15:29Z tới hết O8 18:47:36Z và fail-loud rerun 18:47:55Z trong các lần T8 kiểm (gate-check trước mọi launch/ghi + phase-gate harness 17/0/0 + O8 10/0/0, mọi launch gate-check `|| exit 1` thật sự; T4 gate0=khong-dat do POSTBOOT nên attempt chưa mở, poll #93 18:47:42Z).

## §12. Bảng nộp đợt 278

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND278_T8_LIMITS.md` | viết ~18:50Z, gate-check PASS ngay trước khi ghi |
| 2. `.done` | `docs/PHASE9_ROUND278_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round278-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo harness/O8: **#267** (e5d35a51, btime 1797010343); kiểm lại trước `.done`.
- Harness 278: **5/5 pha exit=0**. O8: **1/3 run pass 21/21** (webkit att1+att2 timeout load project mẫu). Chuỗi đề xuất: O8 **GIỮ 17**; 84l10-clean **7 → 8**; 86n2-clean **21 → 22**; stall 85m4 **sạch đợt 23**. **F-268-T8-3 TÁI HIỆN 1 lần +2.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND278_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round278-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **F-268-T8-3 (cũ): TÁI HIỆN 1 LẦN Ở ĐỢT 278 — delta=+2 ở chromium 86n2 P4-lần2 (18:30:52Z), 1/15 lần đo.** Đợt thứ 4 liên tiếp tái hiện (275: 1, 276: 2, 277: 2, 278: 1); vị trí xoay vòng engine/pha (277: wk+cr 85m4; 278: cr 86n2). Script vẫn PASS (hạ-cánh-về-target=true). Đề xuất: **không đóng hẳn**; tần suất ~1–2/đợt ổn định.
- **O8 WebKit timeout load project mẫu cả 2 att + probe (ứng viên F-278-T8-1, parent phán):** mẫu mới nặng hơn att1-fail-infra của 276 (timeout import S2, att2 sạch) và 277 (E0 WebSocket, att2 sạch) — đợt này WebKit không qua được bước tự load project mẫu lần nào, trong khi chromium 21/21 và harness WebKit 5/5. preview.tsx đổi `ba5d29b9` → `91146d94` trong đợt là biến số cần lane chủ kiểm; cũng không loại trừ boot #267 replay đứng yên (0/6 lib hệ thống, chạy debroot) ảnh hưởng riêng đường load mẫu. T8 không tự sửa tiêu chí, không chạy att3 ngoài driver.
- **POSTBOOT #267 replay đứng yên:** dpkg 2 dòng suốt boot, selfcheck 0/6 ở cả 17:38Z và 18:16Z, T56 STALL-OBSERVED — O8 gate qua thay thế chuẩn F-245-T8-1, W1 không mở được (T4 gate0 khong-dat). Harness/O8 vẫn đo được qua debroot.
- **Chromium 84l10 W1 baseline nhảy:** restartEndedVideo 0→1, 2→3, 4→5 (delta từng lần +1 nhưng +1 nữa giữa các lần) — ghi nhận, script PASS cả ba; đối chiếu nếu parent thấy liên quan F-268-T8-3 (T8 không tính thêm lần +2 vì delta đo chính thức là +1).
- **Stabilize đổi giữa harness** (mtime 18:29:06Z, §8) + preview đổi trước harness + bundle mới Bi4c_brg — verdict O8/harness gắn với src hiện tại, không byte-identical với bản verify trước.
- **F-272-T8-3 (P2 W7): KHÔNG tái hiện đợt thứ 6 liên tiếp** (wk P2 reset 926 ms PASS).
- **Viết lại sau khi đóng:** theo dõi như các đợt 179/185 — kiểm lại aggregate sau vài phút (không thuộc phạm vi T8).
