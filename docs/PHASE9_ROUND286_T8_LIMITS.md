# PHASE9 ROUND 286 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness 5/5 exit=0 trên boot 192c7eb0 (btime 1797096831 = 17:33:51Z 12/12). O8 CHẠY ĐƯỢC nhưng KHÔNG FULL PASS: WebKit S1 FAIL ("không đo được rect checkbox tự tạo proxy") + Target crashed ở cả 4 attempt (2 lượt driver × 2 attempt) + 2 probe; Chromium 21/21 PASS cả hai lượt. T56 cross-check cùng S1 FAIL — tái hiện chéo lane. Đây là FAIL khi chạy thật, KHÔNG phải NOT RUN như đợt 285 — đề xuất chuỗi O8 gãy 21 → 0 (parent phán). F-268-T8-3 TÁI HIỆN 1/15 (chromium 85m4 P4-lần3 delta +2) — chưa đóng, chuỗi đợt sạch GIỮ 0. P2 W7 không tái hiện. Đề xuất: 84l10-clean 15 → 16, 86n2-clean 29 → 30, stall 85m4 sạch đợt 31. Replay boot 192c7eb0 STALL (dpkg 2, gst_sys 0 tới lúc nộp) — harness/O8 chạy nhờ debroot + thay-thế-chuẩn F-245-T8-1. Suite chỉ launch SAU DECODE GO (bài học F-282-T8-1); bootcheck fake lấy boot sống 16/16. 0 ghi trong cửa DECODE; W1 chưa mở khi T8 nộp.**
> Đợt mở 17:35:51Z 12/12/2026 (00:35:51 +07 13/12); FREEZE 19:35Z; hạn cứng 20:35Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~18:55Z).

## §1. Verdict — ĐO MỚI 286 (parent quyết FINAL ở §14.2-286)

- **Harness 5/5 exit=0** (launch 18:20:16Z sau DECODE GO ~18:18–18:19Z; ALL DONE 18:35:58Z): webkit 84l10=0 (E4 PASS, W2 PASS Δ=0), webkit 85m4=0 (P2 PASS — **W7 không tái hiện**, reset 1499 ms; P5 16 mẫu PASS), chromium 84l10=0 (E4 PASS, W2 Δ=0), chromium 85m4=0 (P5 0 mẫu), chromium 86n2=0 (P6 không-kẹt, playhead=30, ct=30). `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`. Phase-gate harness 17 kiểm / 0 hold / 0 mid-window. Không live_diags.
- **O8 — CHẠY, KHÔNG FULL PASS (WebKit S1 FAIL tái hiện 4/4 attempt):** O8-GATE PASS ngay poll=1 cả hai lượt driver (thay-thế-chuẩn F-245-T8-1: harness 5/5 trên chính boot 192c7eb0 + selfcheck boot này; gst_so=269 debroot, dpkg=2, inspect=0). Lượt 1 (18:36:18–18:38:17Z): WebKit attempt1 exit=2, probe exit=5, attempt2 exit=2; Chromium exit=0 (21/21). Lượt 2/retry sau suite (18:48:50–18:54:47Z, lock chờ 18:44:15→18:48:49Z): WebKit attempt1 exit=2, probe exit=5, attempt2 exit=2; Chromium exit=0 (21/21). Mọi attempt WebKit đều dừng ở **S1 FAIL — toggle auto-proxy: "không đo được rect checkbox tự tạo proxy"**, kèm `page.setInputFiles: Target crashed`; probe: PAGE-CRASH, mọi evaluate Target crashed. S0 setup PASS trước đó. **T56 cross-check cùng S1 FAIL** (o8-286t56.log 18:43Z) — không phải lỗi riêng kit T8. Đề xuất: **chuỗi O8 gãy 21 → 0** (chạy thật và FAIL, khác NOT RUN đợt 285; parent phán — nguyên nhân S1/checkbox thuộc lane UI/parent điều tra, T8 không sửa script gốc O8).
- **F-268-T8-3 — TÁI HIỆN 1/15:** chromium 85m4 P4-lần3 delta +2 (hạ-cánh-về-target=true, errors=0); 14 lần còn lại (W1 6 + P4 8) delta +1. Sau 2/15 đợt 285, đợt này 1/15 — **chưa đóng hẳn, theo dõi lại từ đầu**; chuỗi đợt sạch F-268 GIỮ 0.
- **P2 W7 (F-272-T8-3) — KHÔNG tái hiện:** webkit 85m4 P2 PASS, reset xong 1499 ms, extraEvents=[] (280–286 sạch liên tiếp sau tái hiện 279).
- **W2 PASS cả hai engine** (webkit playhead cuối=29,933 Δ=0; chromium 29,9 Δ=0).
- **Đề xuất chuỗi (parent quyết):** O8 **gãy 21 → 0** (WebKit S1 FAIL 4/4); 84l10-clean **15 → 16**; 86n2-clean **29 → 30** (F-268 tái hiện không chặn chuỗi khi harness PASS — tiền lệ 281/282/284/285); stall 85m4 **sạch đợt thứ 31** theo thước P5 (wk 16 mẫu ~3,2 s PASS extraEvents=[]; cr 0 mẫu extraEvents=[]).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo aggregate-285 §14.2 (m),(n),(q)

- Đợt 285 (parent §14.2): (m) O8 NOT RUN cả hai lane, **O8 GIỮ 21**; 84l10-clean 14 → 15; 86n2-clean 28 → 29; stall 85m4 sạch đợt 30; F-268-T8-3 tái hiện 2/15. (n) DECODE GIỮ 303 (0 F). (q)-285 bàn giao T8-286: "harness/O8 (F-268-T8-3 theo dõi lại từ đầu)".
- Boot khi đợt mở: **192c7eb0** (btime 1797096831 = 17:33:51Z, ~2 phút trước khi đợt mở; reboot mới sau 8f7fdd54 của đợt 285 — parent phán số thứ tự). Toàn bộ harness + O8 + suite đo trọn trên 192c7eb0, không reboot giữa đợt.

## §3. Kit — dựng trước S1, suite chờ GO, fake lấy boot sống

- Kit `round286-t8/` dựng từ round285-t8 (sed round285→286, 285t8→286t8, boot full UUID 8f7fdd54-5585-… → 192c7eb0-a3a7-4c87-9c7a-da60deec0860, btime → 1797096831; O8 driver GIỮ glob cũ + BỔ SUNG round286-t56/t5, giữ round285; bash -n + python ast + node --check đều OK; grep sau build: 0 sót round285-t8/285t8/8f7fdd54). Gate-check PASS 2/2 17:37:37Z trước khi dựng; build xong 17:37:53Z, trước S1 (marker DECODE thấy lần đầu 17:44:22Z qua waiter /tmp).
- **Suite fake lấy boot sống:** bootcheck **16/16 PASS trọn một lượt** (§9) trên boot 192c7eb0.
- **Bài học F-282-T8-1 áp dụng:** KHÔNG suite nào launch trước DECODE GO — cả 4 suite chạy sau GO/harness (§9). Fixture rebuild sau GO exit=0 (18:19:41Z, md5 khớp kỳ vọng đợt 125 cả 4 fixture). Vite lock ticket `t8-round286`.

## §4. POSTBOOT — boot lạnh lúc mở, replay STALL suốt đợt

- **Selfcheck 17:38:01Z (boot 192c7eb0 +4 phút):** 0/6 lib, gst-inspect **VẮNG**, plugin dir **0**, dpkg **2 dòng**, apt cache 0, lists 3 — replay chưa chạy.
- **Selfcheck sau GO 18:19:31Z:** vẫn 0/6 lib, gst-inspect VẮNG, plugin dir 0, dpkg **2 dòng**, cache 0 — **replay STALL** (T56 replay-watch: dpkg_lines=2, gst_sys=0, cache=0 liên tục tới 18:54Z). Không POSTBOOT_PASS cho 192c7eb0 (chỉ có POSTBOOT_FINAL-8f7fdd54 của boot cũ).
- Harness WebKit chạy nhờ debroot (`tmp-q6r3-debroot`, 269 plugin GST — cơ chế F-197-T8-1); O8-GATE qua thay-thế-chuẩn F-245-T8-1. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — 5/5 exit=0 (18:20:16–18:35:58Z, boot 192c7eb0)

### §5.0 Driver — launch sau GO

- **Launch 18:20:16Z** (gate-check PASS ngay trước, `|| exit 1`). DECODE marker thấy 17:44:22Z, GO ~18:18–18:19Z (marker vắng ở poll 18:19:23Z).
- Src lúc chạy: preview.tsx **`412344ed`** không đổi từ 285, styles.css `6252a9a3` không đổi, stabilizePreview.ts `6f0bf104` lúc launch → `2105ca26` lúc nộp (đổi trong đợt; harness serve vite dev src trực tiếp). Summary `smoke/run-webkit-summary.txt`.

### §5.1 WebKit 84l10 — PASS (E4 PASS; W2 PASS Δ=0) — exit=0 end 18:23:20Z

- W1-lần1/2/3 PASS delta +1 cả ba (0→1, 1→2, 2→3) — **không +2**.
- **W2 PASS** (playhead cuối=29,933, restart tự nhiên Δ=0, errors=0). **E4 PASS** (restartEndedVideo 3→3 sau 3 s, ct cuối=4, ended=true).

### §5.2 WebKit 85m4 — PASS (P2 PASS, W7 không tái hiện; P5 16 mẫu) — exit=0 end 18:27:15Z

- P1 PASS extraEvents=[]; **P2 PASS** — reset xong 1499 ms, extraEvents=[] (**W7 không tái hiện**); P3 PASS 0 restart; P4-lần1/2/3 PASS delta +1 cả ba — **không +2**; **P5 PASS — seek kẹt dài nhất 16 mẫu (~3,2 s), extraEvents=[]**.

### §5.3 Chromium 84l10 — PASS (E4 PASS) — exit=0 end 18:28:54Z

- W1-lần1/2/3 PASS delta +1 cả ba (0→1, 2→3, 4→5) — **không +2**.
- W2 PASS (29,9, Δ=0); **E4 PASS** (6→6, ct=4).

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu; F-268 tái hiện P4-lần3) — exit=0 end 18:31:36Z

- P1 PASS, P2 PASS (reset 525 ms, extraEvents=[]), P3 PASS; **P4-lần1 delta +1, P4-lần2 delta +1, P4-lần3 delta +2** (hạ-cánh-về-target=true, errors=0) — **F-268-T8-3 tái hiện 1/15 toàn đợt**; **P5 PASS 0 mẫu extraEvents=[]**.

### §5.5 Chromium 86n2 — PASS — exit=0 end 18:35:57Z

- P3 PASS; P4-lần1/2/3 delta +1 cả ba — **không +2**; P5 PASS 0 mẫu; P6 không-kẹt (phát thường suốt 90 s chờ, playhead=30, ct=30) — không restart dư ghi nhận.

## §6. O8 — CHẠY, WebKit S1 FAIL 4/4 attempt, Chromium 21/21

- **Lượt 1:** driver launch 18:36:16Z (gate-check PASS ngay trước `|| exit 1`), O8-GATE PASS poll=1 18:36:18Z (thay-thế-chuẩn F-245-T8-1, gst_so=269, dpkg=2). WebKit attempt1 exit=2 (18:36:35Z), probe exit=5, attempt2 exit=2 (18:37:10Z); Chromium exit=0 **21/21** (18:38:17Z). `O8 DONE webkit1=2 webkit2=2 chromium=0`.
- **Lượt 2 (retry sau suite, RAM avail đã hồi):** gate-check 18:44:15Z, lock acquire 18:48:49Z, O8-GATE PASS 18:48:50Z. WebKit attempt1 exit=2 (18:49:14Z), probe exit=5, attempt2 exit=2 (18:53:46Z); Chromium exit=0 **21/21** (18:54:47Z). `O8 DONE webkit1=2 webkit2=2 chromium=0`.
- **Chữ ký FAIL giống hệt mọi attempt:** S0 setup PASS (3 clip) → **S1 FAIL "không đo được rect checkbox tự tạo proxy"** → `page.setInputFiles: Target crashed`; probe PAGE-CRASH. **T56 cross-check cùng S1 FAIL** 18:43Z. Không phải NOT RUN, không phải gate fail — O8 WebKit FAIL thật ở setup S1; nguyên nhân (UI checkbox/proxy đổi hay WebKit crash) chưa xác minh, thuộc parent/lane UI. Đề xuất chuỗi O8 **gãy 21 → 0**, parent phán.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi

- **Stall 85m4: đề xuất SẠCH đợt thứ 31 theo thước P5.** wk P5 16 mẫu PASS, cr P5 0 mẫu, extraEvents=[] cả hai; không W7.
- **86n2-clean: 29 → 30 (đề xuất).** Chromium 86n2 exit=0, P4 không +2.
- **84l10-clean: 15 → 16 (đề xuất).** E4 PASS webkit + chromium; W2 PASS cả hai Δ=0.

## §8. Bundle + src — bundle đổi 81gEgalN → CipW6z0L; stabilize đổi trong đợt

- **Bundle dist/: `apps/web/dist/assets/index-CipW6z0L.js`** 1.863.611 B, md5 `b1be99bd` (mtime 17:43Z — đổi từ 81gEgalN của 285, ngay trước marker DECODE thấy 17:44Z). Harness không serve bundle (vite dev src). T8 không rebuild bundle.
- **Src drift:** preview.tsx `412344ed` không đổi; styles.css `6252a9a3` không đổi; stabilizePreview.ts `af3ea477` (285) → `6f0bf104` lúc harness launch → `2105ca26` lúc nộp — verdict gắn với src như đã serve từng pha.

## §9. Suite kiểm kit — chạy SAU GO (bài học F-282-T8-1)

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21/0/0** (boot test=192c7eb0, gate 18:38:30Z) |
| test-o8gate-glob | **9/9** (gate 18:42:36Z) |
| test-fail-loud | **50/0/0** (gate 18:42:46Z; 285: 49/0/0) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP trọn một lượt** (gate 18:43:01Z) — fake POSTBOOT lấy boot sống 192c7eb0 |

- RAM sampler harness: `smoke/ram-286t8-webkit.log` 34 dòng, avail min **552 MB**.

## §10. Đối chiếu lane khác (đọc đĩa, không phải số của T8)

- Lúc T8 viết (~18:55Z) đã có LIMITS P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T9 trên đĩa (11 lane). T56 O8 cross-check cùng S1 FAIL WebKit (18:43Z). Nội dung các lane đó không thuộc phạm vi T8; chỉ ghi trạng thái file.

## §11. Tự kiểm DECODE/W1 — 0 ghi trong cửa

- DECODE-286: marker thấy lần đầu 17:44:22Z (waiter /tmp, poll 60 s), marker vắng 18:19:23Z (GO ~18:18–18:19Z). T8 không launch suite/harness/O8 trước GO; kit dựng 17:37Z trước S1; selfcheck 17:38:01Z trước S1. **0 ghi của T8 trong cửa DECODE** (waiter chỉ ghi /tmp).
- **W1:** chưa mở khi T8 nộp (~18:55Z; marker W1 vắng cả ba đường ở mọi gate-check). Mọi launch/ghi đều có gate-check `|| exit 1` ngay trước cùng lệnh: pre-kit286, pre-build286, pre-selfcheck, pre-label-fix, pre-tmp-fix, post-go, pre-fixtures, pre-harness, pre-o8, pre-suite ×4, pre-o8-retry, pre-limits — phase-gate harness 17/0/0.

## §12. Bảng nộp đợt 286

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND286_T8_LIMITS.md` | viết ~18:55Z, gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `docs/PHASE9_ROUND286_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round286-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo: **192c7eb0** trọn đợt; kiểm lại trước `.done`.
- Harness: **5/5 exit=0**. O8: **CHẠY — WebKit S1 FAIL 4/4 attempt, Chromium 21/21 ×2**. Chuỗi đề xuất: O8 **gãy 21 → 0**; 84l10-clean **15 → 16**; 86n2-clean **29 → 30**; stall 85m4 **sạch đợt 31**. **F-268-T8-3 TÁI HIỆN 1/15; P2 W7 KHÔNG tái hiện.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND286_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round286-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **O8 WebKit S1 FAIL tái hiện 4/4 attempt + 2 probe, chéo cả T56** — chữ ký mới so với FULL PASS 284 và NOT RUN 285: S0 PASS rồi S1 không đo được rect checkbox auto-proxy + Target crashed. Chromium 21/21 cả hai lượt nên không phải lỗi bundle/render chung. Cần lane UI kiểm checkbox auto-proxy trên WebKit (đổi UI đợt 286? preview.tsx không đổi, bundle đổi 17:43Z).
- **Replay boot 192c7eb0 STALL suốt đợt** (dpkg 2, gst_sys 0 tới 18:54Z) — đợt thứ hai liên tiếp replay stall (285: 8f7fdd54); harness/O8 vẫn chạy nhờ debroot + thay-thế-chuẩn F-245-T8-1.
- **F-268-T8-3 (cũ): TÁI HIỆN Ở ĐỢT 286 — 1/15 delta +2** (chromium 85m4 P4-lần3; 285: 2/15 ở 86n2), chưa đóng hẳn, theo dõi lại từ đầu.
- **P2 W7 không tái hiện** (webkit 85m4 P2 extraEvents=[]) — 7 đợt sạch liên tiếp sau tái hiện 279.
- **Suite fake lấy boot sống:** bootcheck 16/16 trọn một lượt.
- **F-282-T8-1 không lặp lại:** suite chỉ launch sau GO; 0 ghi trong cửa DECODE, W1 chưa mở khi nộp.
- **Src/bundle đổi trong đợt:** bundle 81gEgalN → CipW6z0L (17:43Z), stabilize đổi hai lần trong đợt — verdict gắn với src hiện tại.
