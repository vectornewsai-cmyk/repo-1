# PHASE9 ROUND 288 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness 4/5 exit=0 trên boot 2111f9e5 (launch 00:15:33Z sau DECODE GO 00:15:03Z, ALL DONE 00:31:00Z): webkit 84l10 exit=1 — E4 FAIL (ct kẹt 3,967, restartEndedVideo 7→8), webkit 85m4=0 (P2 W7 KHÔNG tái hiện, P5 6 mẫu PASS), chromium 84l10/85m4/86n2 đều 0. O8 NOT RUN — O8-GATE poll 25 lần (00:31:15–00:55:23Z) postboot=0 suốt: POSTBOOT boot 2111f9e5 chưa PASS (poll T56 00:40Z FAIL apt gstreamer1.0-plugins-bad, gst hệ thống 120) VÀ thay-thế-chuẩn F-245-T8-1 không thỏa vì harness không 5/5 (webkit 84l10=1); T8 chủ động dừng driver 00:55:52Z (exit 143) để kịp suite/FREEZE thay vì poll đủ 45 phút tới sau FREEZE — không tự áp thay-thế mở rộng, parent phán. Chuỗi O8 đề xuất GIỮ 0. F-268-T8-3: 0/15 delta +2 (15/15 delta +1) — đợt sạch đầu tiên sau tái hiện 287, đề xuất chuỗi đợt sạch 0 → 1. P2 W7 không tái hiện cả hai engine. Đề xuất: 84l10-clean 17 → 0 (E4 FAIL webkit; W2 PASS cả hai engine Δ=0, chromium E4 PASS), 86n2-clean 31 → 32, stall 85m4 sạch đợt 33 theo thước P5. Suite chỉ launch SAU DECODE GO; bootcheck fake lấy boot sống 16/16. 0 ghi trong cửa DECODE; W1 chưa mở khi T8 nộp.**
> Đợt mở 23:35:51Z 12/12/2026 (06:35:51 +07 13/12); FREEZE 01:35Z 13/12; hạn cứng 02:35Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~01:05Z).

## §1. Verdict — ĐO MỚI 288 (parent quyết FINAL ở §14.2-288)

- **Harness 4/5** (boot 2111f9e5, launch 00:15:33Z, ALL DONE 00:31:00Z, phase-gate 17 kiểm / 0 hold / 0 mid-window, không live_diags): `ec webkit: 84l10=1 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.
  - webkit 84l10 exit=1 (end 00:18:23Z): W1-lần1/2/3 PASS delta +1 cả ba, **W2 PASS Δ=0**, **E4 FAIL** — tới cuối=false, playing cuối=true, ct cuối=3,967 (kẹt từ mẫu 15 s: playhead=ct=3,967, seeking=true), restartEndedVideo tại cuối 7 → sau 3 s = 8, ended=false, errors=0.
  - webkit 85m4 exit=0 (end 00:22:19Z): P1/P3 PASS, **P2 PASS — W7 KHÔNG tái hiện** (reset xong 3786 ms, extraEvents=[]), P4 delta +1 cả ba, **P5 PASS — seek kẹt dài nhất 6 mẫu (~1,2 s), extraEvents=[]**.
  - chromium 84l10 exit=0 (end 00:23:57Z): W1 delta +1 cả ba, W2 PASS Δ=0, E4 PASS (6→6, ct 3,916, ended=true).
  - chromium 85m4 exit=0 (end 00:26:37Z): P1/P2/P3 PASS (P2 reset 518 ms), P4 delta +1 cả ba, P5 PASS 0 mẫu.
  - chromium 86n2 exit=0 (end 00:30:59Z): P3/P4 (delta +1 cả ba)/P5 (0 mẫu) PASS, P6 không-kẹt (playhead=ct=30 suốt 90 s chờ + after-landing).
- **O8 — NOT RUN (gate không qua, không phải FAIL sản phẩm, không phải FULL PASS):** driver launch 00:31:08Z (gate-check PASS ngay trước), O8-GATE poll=1..25 (00:31:15–00:55:23Z) `postboot=0 (none) gst_so=269 gst_deb=269 inspect 0→1315 dpkg 1124→1750`. Hai đường qua gate đều đóng: (a) POSTBOOT thật boot 2111f9e5 chưa PASS — poll T56 `t5-postboot-poll0-2111f9e5.log` (00:40Z) FAIL apt `gstreamer1.0-plugins-bad` chưa cài, GST hệ thống 120 plugin (debroot 269), dpkg đứng 1750 từ poll=10, apt rỗng từ ~00:39:34Z (replay dừng/thiếu, verdict thuộc T56/T5/parent); (b) thay-thế-chuẩn F-245-T8-1 đòi harness 5/5 trên chính boot này — webkit 84l10=1 nên không thỏa. T8 dừng driver bằng SIGTERM 00:55:52Z (O8-EXIT=143, lock đã nhả, log flush đủ) thay vì poll đủ 45 phút (kết ~01:16Z, sau đó suite + LIMITS sẽ trễ FREEZE 01:35Z); **không tự áp thay-thế mở rộng** (F-245-T8-16 cấm, parent phán). T56 cross-check O8 cũng đang ở gate từ 00:33Z lúc T8 kiểm (driver t56 còn chạy, chưa có log O8 t56). Đề xuất chuỗi O8 **GIỮ 0**.
- **F-268-T8-3 — 0/15:** 15 lần delta đều +1 (W1 6: webkit 3 + chromium 3; P4 9: webkit 85m4 3 + chromium 85m4 3 + chromium 86n2 3), 0 lần delta +2. Đợt sạch đầu tiên sau tái hiện 1/15 ở 287 — đề xuất chuỗi đợt sạch F-268 **0 → 1** (tiền lệ tính lại từ 1 ở đợt sạch đầu tiên), parent quyết; chưa đóng hẳn.
- **P2 W7 (F-272-T8-3) — KHÔNG tái hiện:** webkit P2 PASS extraEvents=[] (287 lượt 1 tái hiện, lượt 2 sạch; 288 sạch ngay lượt duy nhất), chromium P2 PASS.
- **W2 PASS cả hai engine** (Δ=0). E4: webkit FAIL / chromium PASS — 84l10-clean đề xuất **17 → 0** (parent cân: E4 FAIL là FAIL thật của pha, không phải gate/NOT RUN).
- **Đề xuất chuỗi (parent quyết):** O8 **GIỮ 0** (NOT RUN); 84l10-clean **17 → 0**; 86n2-clean **31 → 32**; stall 85m4 **sạch đợt thứ 33 theo thước P5** (wk P5 6 mẫu ~1,2 s PASS, cr P5 0 mẫu, extraEvents=[]; W7 không tái hiện nên không còn caveat như 287).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo aggregate-287 §14.2 (m),(n),(q)

- Đợt 287 (parent §14.2): (m) O8 CHẠY KHÔNG FULL PASS (WebKit S1 crash cả hai lane), **O8 GIỮ 0**; 84l10-clean 16 → 17; 86n2-clean 30 → 31; stall 85m4 sạch đợt 32; F-268-T8-3 tái hiện 1/15; P2 W7 tái hiện harness lượt 1. (n) DECODE GIỮ 303 (0 F). (q)-287 bàn giao T8-288: "harness/O8 WebKit crash (F-268-T8-3 + P2 W7 theo dõi lại từ đầu)".
- Boot khi đợt mở: **2111f9e5-5dac-460f-86ab-2495887b8207** (btime 1797118467 = 23:34:27Z 12/12, 84 s trước khi đợt mở; boot sau 2e3fa8ba của cuối 287 — parent phán số thứ tự reboot). Không reboot giữa đợt tính tới lúc nộp (boot_id kiểm lại ở mọi gate-check + trước `.done`).

## §3. Kit — dựng trước S1, suite chờ GO, fake lấy boot sống

- Kit `round288-t8/` dựng từ round287-t8 23:37:45Z (chỉ script top-level .sh/.py/.mjs; sed round287→round288, 287t8→288t8, boot UUID → 2111f9e5-…, btime → 1797118467, t8-287→t8-288; O8 driver GIỮ glob round287-t56/t5 + BỔ SUNG round288-t56/t5; wait-gate deadline 22:35 → 01:35; gate-check/marker-gate/phase-gate BỔ SUNG marker /tmp/W1-ACTIVE + /tmp/DECODE-MEASURING theo brief 288; bash -n + python ast/py_compile + node --check đều OK; grep sau build: 0 sót round287-t8/287t8/boot cũ). Gate-check PASS 23:38:11Z (pre-kit) + 23:38:18Z (pre-selfcheck), trước marker DECODE thấy lần đầu 23:42:02Z.
- **Suite fake lấy boot sống:** bootcheck **16/16 PASS trọn một lượt** (§9) trên boot 2111f9e5.
- **Bài học F-282-T8-1 áp dụng:** KHÔNG suite/harness/O8 nào launch trước DECODE GO — waiter poll marker từ 23:39:01Z (không ghi file khi marker hiện, chỉ stdout), GO 00:15:03Z, mọi launch sau GO. Fixture rebuild sau GO exit=0 (00:15:28Z, md5 khớp kỳ vọng đợt 125 cả 4 fixture: hevc ba0c7c62, i7 f05daed8, h fbaa3d1a, g a1fb8549). Vite lock ticket `t8-round288`.

## §4. POSTBOOT — replay đang chạy sau GO, chưa hoàn tất khi O8 gate

- **Selfcheck 23:38:19Z (boot 2111f9e5 +4 phút):** 0/6 lib, gst-inspect **VẮNG**, plugin dir **0**, dpkg **2 dòng**, apt cache 56, lists 3 — replay chưa chạy.
- **Selfcheck sau GO 00:15:08Z (cùng boot):** **6/6 lib CÓ**, gst-inspect VẮNG, plugin dir hệ thống **33**, libgst* 75, dpkg **709 dòng**, cache 115, lists 37 — replay đang chạy dở. Chỉ gst-plugin-scanner + gst-inspect VẮNG.
- Tới O8-GATE: dpkg 1124 (poll=1) → 1750 (poll=10, 00:40:18Z) rồi đứng yên tới poll=25; inspect 0 → 1315 từ poll=9; gst_so=269 nhờ debroot (`tmp-q6r3-debroot`, cơ chế F-197-T8-1) nên harness WebKit chạy được, nhưng POSTBOOT PASS thật không xuất hiện (poll T56 FAIL apt plugins-bad, GST hệ thống 120). Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — 4/5, webkit 84l10 E4 FAIL

### §5.0 Driver — launch sau GO

- Waiter thấy marker DECODE lần đầu **23:42:02Z** (`/tmp/DECODE-MEASURING`), **GO 00:15:03Z** (marker vắng + W1 vắng). Launch harness **00:15:33Z** (gate-check post-go 00:15:08Z + pre-fixtures 00:15:13Z + pre-harness 00:15:33Z, đều PASS 2/2 với `|| exit 1` cùng lệnh), ALL DONE **00:31:00Z**, phase-gate 17/0/0.
- Src lúc chạy: preview.tsx **`412344ed`** không đổi từ 286/287, styles.css `6252a9a3` không đổi, stabilizePreview.ts `b0163059` (cuối 287, lúc kit dựng) → `baa76b74` lúc nộp (đổi trong đợt; harness serve vite dev src trực tiếp).

### §5.1 WebKit 84l10 — exit=1, E4 FAIL (W1/W2 PASS)

- W1-lần1/2/3 PASS delta +1 cả ba (0→1, 1→2, 2→3) — **không +2**. W2 PASS Δ=0 (playhead cuối=30). **E4 FAIL 00:18:08Z:** mẫu E4 kẹt playhead=ct=3,967 từ elapsed 15 s (seeking=true, paused=true ở 20 s), tới cuối=false, playing cuối=true, restartEndedVideo 7 → 8 sau 3 s, ct cuối=3,967, ended=false, errors=0. Khác 287 (E4 PASS cả hai lượt).

### §5.2 WebKit 85m4 — PASS (P2 W7 không tái hiện)

- Exit=0 end 00:22:19Z: P1 PASS; **P2 PASS — reset xong 3786 ms, extraEvents=[] (W7 không tái hiện)**; P3 PASS; P4 delta +1 cả ba (đồng bộ element 8,2/6,0/6,4 s); **P5 PASS — seek kẹt dài nhất 6 mẫu (~1,2 s), extraEvents=[]**.

### §5.3 Chromium 84l10 — PASS (E4 PASS)

- Exit=0 end 00:23:57Z: W1 delta +1 cả ba; W2 PASS Δ=0; E4 PASS (6→6, ct 3,916, ended=true).

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu)

- Exit=0 end 00:26:37Z: P1/P2 (reset 518 ms)/P3 PASS, P4 delta +1 cả ba — **không +2**; **P5 PASS 0 mẫu extraEvents=[]**.

### §5.5 Chromium 86n2 — PASS

- Exit=0 end 00:30:59Z: P3 PASS; P4 delta +1 cả ba — **không +2**; P5 PASS 0 mẫu; P6 không-kẹt (playhead=30, ct=30 suốt 90 s chờ).

## §6. O8 — NOT RUN, gate poll 25 lần không qua, T8 dừng driver 00:55:52Z

- Driver launch 00:31:08Z (gate-check pre-o8 PASS 2/2 ngay trước `|| exit 1`), lock acquire 00:31:15Z, O8-GATE poll=1..25 (00:31:15–00:55:23Z) đều `postboot=0 (none)`. Không attempt WebKit/Chromium nào chạy, không probe — **O8 NOT RUN**, không kết luận được S1 crash còn hay hết đợt này (khác 286/287 FAIL thật ở S1).
- Nguyên nhân gate đóng là **hai điều kiện cùng thiếu**: POSTBOOT thật chưa PASS (replay thiếu plugins-bad/GST hệ thống 120) và thay-thế-chuẩn F-245-T8-1 đòi harness 5/5 (webkit 84l10=1 phá điều kiện). T8 dừng driver 00:55:52Z (SIGTERM, exit 143, lock nhả, phase-gate o8 2 kiểm/0 hold) để suite + nộp kịp FREEZE; nếu poll đủ 45 phút thì gate-fail ~01:16Z và suite/LIMITS trễ FREEZE. Ghi rõ để parent phán: đây là **gate-fail do T8 chủ động cắt poll**, không phải driver tự abort sau 45 phút, và không phải bằng chứng O8 PASS/FAIL.
- Đề xuất chuỗi O8 **GIỮ 0**, parent phán. Bài học cơ chế: một pha harness FAIL (E4) + replay thiếu là đủ khóa O8 cả đợt theo luật gate hiện hành — parent cân có sửa thay-thế-chuẩn (vd 4/5 với pha FAIL không liên quan WebKit-media) hay giữ nguyên.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi

- **Stall 85m4: đề xuất SẠCH đợt thứ 33 theo thước P5.** wk P5 6 mẫu (~1,2 s) PASS, cr P5 0 mẫu, extraEvents=[] ở P5 và P2; W7 không tái hiện nên không còn caveat lượt-cắt như 287.
- **86n2-clean: 31 → 32 (đề xuất).** Chromium 86n2 exit=0, P4 không +2, P6 không-kẹt.
- **84l10-clean: 17 → 0 (đề xuất).** E4 FAIL webkit là FAIL thật của pha 84l10 (W2 PASS cả hai engine Δ=0, chromium E4 PASS không cứu chuỗi theo thước pha).

## §8. Bundle + src — bundle đổi CsOB1g06 → DkcwVePQ; stabilize đổi trong đợt

- **Bundle dist/: `apps/web/dist/assets/index-DkcwVePQ.js`** 1.863.593 B, md5 `fded71f6` (mtime 23:39Z — đổi từ CsOB1g06 của 287, trước marker DECODE thấy 23:42:02Z, không phải T8 rebuild). Harness không serve bundle (vite dev src). T8 không rebuild bundle.
- **Src drift:** preview.tsx `412344ed` không đổi; styles.css `6252a9a3` không đổi; stabilizePreview.ts `b0163059` (cuối 287) → `baa76b74` lúc nộp — verdict gắn với src như đã serve từng pha.

## §9. Suite kiểm kit — chạy SAU GO (bài học F-282-T8-1)

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21/0/0** (boot test=2111f9e5, 00:59:58Z) |
| test-o8gate-glob | **9/9** (01:00:08Z) |
| test-fail-loud | **50/0/0** (01:00:23Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP trọn một lượt** (01:01:34Z) — fake POSTBOOT lấy boot sống 2111f9e5 |

- RAM sampler harness: `smoke/ram-288t8-webkit.log` 33 dòng, avail min **641 MB**.

## §10. Đối chiếu lane khác (đọc đĩa, không phải số của T8)

- Lúc T8 viết (~01:05Z) đã có LIMITS P1, P2, P3, P4, T01, T1, T2, T5, T7, T9 trên đĩa (10 lane). T56: poll POSTBOOT FAIL apt (00:40Z) + driver O8 t56 còn ở gate từ 00:33Z, LIMITS T56/T4 chưa thấy lúc viết. Nội dung các lane đó không thuộc phạm vi T8; chỉ ghi trạng thái file.

## §11. Tự kiểm DECODE/W1 — 0 ghi trong cửa

- DECODE-288: marker thấy lần đầu 23:42:02Z (waiter poll 30 s, gồm /tmp + hidden_files + repo-1), GO 00:15:03Z. T8 không launch suite/harness/O8 trước GO; kit dựng 23:37:45Z + selfcheck 23:38:19Z trước marker. **0 ghi của T8 trong cửa DECODE** (waiter chỉ poll stdout, không ghi file).
- **W1:** chưa mở khi T8 nộp (~01:05Z; marker W1 vắng ở mọi gate-check). Mọi launch/ghi đều có gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` cùng lệnh + gate-check-288t8.sh 2/2 ngay trước: pre-kit, pre-selfcheck, post-go, pre-fixtures, pre-harness, pre-o8, pre-suite ×4, pre-limits — phase-gate harness 17/0/0, O8 2/0/0.

## §12. Bảng nộp đợt 288

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND288_T8_LIMITS.md` | viết ~01:05Z, gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `docs/PHASE9_ROUND288_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round288-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo: **2111f9e5** trọn đợt (không reboot giữa đợt tính tới lúc nộp); kiểm lại trước `.done`.
- Harness: **4/5** (webkit 84l10=1 E4 FAIL; còn lại 0). O8: **NOT RUN — gate poll 25 lần postboot=0, T8 dừng driver 00:55:52Z**. Chuỗi đề xuất: O8 **GIỮ 0**; 84l10-clean **17 → 0**; 86n2-clean **31 → 32**; stall 85m4 **sạch đợt 33 theo P5**. **F-268-T8-3: 0/15, chuỗi đợt sạch đề xuất 0 → 1; P2 W7 KHÔNG tái hiện.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND288_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round288-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **E4 FAIL webkit lần đầu sau chuỗi 84l10-clean 17** — ct kẹt 3,967 (seeking=true) + restartEndedVideo tăng 7→8 trong lúc kẹt, errors=0, chromium E4 PASS cùng src. Cần lane UI/preview kiểm E4 trên WebKit (preview.tsx không đổi, bundle đổi 23:39Z, stabilize đổi trong đợt).
- **O8 bị khóa bởi tổ hợp gate:** harness 4/5 phá thay-thế-chuẩn F-245-T8-1 + POSTBOOT thật chưa PASS (replay thiếu plugins-bad) → O8 NOT RUN cả đợt, mất bằng chứng S1 crash đợt này. Parent cân sửa luật thay-thế hay giữ.
- **T8 chủ động cắt O8-GATE poll ở lần 25** (00:55:52Z) thay vì đủ 45 phút — ghi rõ, không mạo nhận gate-fail tự nhiên; lý do FREEZE.
- **Replay boot 2111f9e5 chưa hoàn tất** tính tới 00:55Z (dpkg đứng 1750, GST hệ thống 120, apt rỗng) — khác boot mở 287 replay HOÀN TẤT trước GO.
- **F-268-T8-3: 0/15 đợt này** — đợt sạch đầu tiên sau 1/15 ở 286 và 287; chưa đóng hẳn, theo dõi tiếp.
- **P2 W7 không tái hiện** cả hai engine (reset webkit 3786 ms vẫn chậm hơn chromium 518 ms).
- **Suite fake lấy boot sống:** bootcheck 16/16 trọn một lượt trên boot 2111f9e5.
- **F-282-T8-1 không lặp lại:** suite chỉ launch sau GO; 0 ghi trong cửa DECODE, W1 chưa mở khi nộp.
