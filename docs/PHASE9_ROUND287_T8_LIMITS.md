# PHASE9 ROUND 287 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness lượt đầy đủ trên boot 2e3fa8ba: 5/5 exit=0 (21:31:29–21:45:03Z); lượt đầu trên boot 63cc1f8f bị reboot 21:29:25Z cắt trước chromium 86n2 (4 pha xong: webkit 84l10=0, webkit 85m4=1 — P2 W7 TÁI HIỆN +1, chromium 84l10=0, chromium 85m4=0). O8 CHẠY, KHÔNG FULL PASS: WebKit S1 FAIL "không đo được rect checkbox tự tạo proxy" + Target crashed cả 2 attempt + probe (exit 2/5/2), Chromium 21/21 — giống hệt chữ ký đợt 286; T56 cross-check cùng S1 FAIL 21:52Z. Chuỗi O8 GIỮ 0 (đã gãy 21→0 đợt 286, đợt này FAIL thật lần hai liên tiếp). F-268-T8-3 TÁI HIỆN 1/15 ở lượt đầy đủ (chromium 84l10 W1-lần2 delta +2) + 0/12 ở lượt bị reboot cắt — chưa đóng, chuỗi đợt sạch GIỮ 0. Đề xuất: 84l10-clean 16 → 17, 86n2-clean 30 → 31, stall 85m4 sạch đợt 32 theo thước P5 (P2 W7 tái hiện ở lượt 1 ghi riêng, parent phán ảnh hưởng chuỗi). Replay boot 63cc1f8f HOÀN TẤT trước GO (dpkg 1569, gst 269 — khác stall 285/286); boot 2e3fa8ba replay đang chạy khi O8 gate (dpkg 419, gst debroot 269) — O8 qua thay-thế-chuẩn F-245-T8-1. Suite chỉ launch SAU DECODE GO (F-282-T8-1); bootcheck fake lấy boot sống 16/16. 0 ghi trong cửa DECODE; W1 chưa mở khi T8 nộp.**
> Đợt mở 20:35:51Z 12/12/2026 (03:35:51 +07 13/12); FREEZE 22:35Z; hạn cứng 23:35Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~21:57Z).

## §1. Verdict — ĐO MỚI 287 (parent quyết FINAL ở §14.2-287)

- **Harness lượt 2 (boot 2e3fa8ba, đầy đủ) 5/5 exit=0** (launch 21:31:29Z, ALL DONE 21:45:00Z): webkit 84l10=0 (E4 PASS, W2 PASS Δ=0), webkit 85m4=0 (P2 PASS — W7 không tái hiện lượt này, reset 1020 ms; P5 5 mẫu PASS), chromium 84l10=0 (E4 PASS, W2 Δ=0; **W1-lần2 delta +2 — F-268 tái hiện**), chromium 85m4=0 (P5 0 mẫu), chromium 86n2=0 (P6 không-kẹt, playhead=30, ct=30). `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`. Phase-gate 17 kiểm / 0 hold / 0 mid-window. Không live_diags.
- **Harness lượt 1 (boot 63cc1f8f, bị reboot cắt):** launch 21:18Z sau DECODE GO ~21:16–21:17Z; webkit 84l10=0 (E4 PASS ct cuối 3,267 ended=false; W2 Δ=0), **webkit 85m4 exit=1 — P2 W7 TÁI HIỆN +1** (reset xong 1992 ms, extraEvents 1 event ended-at-duration ct=30 dtResetMs=15074; P5 5 mẫu PASS), chromium 84l10=0, chromium 85m4=0 (P5 0 mẫu); **reboot 21:29:25Z** (boot mới 2e3fa8ba) cắt trước chromium 86n2 — 86n2 lượt 1 NOT RUN do reboot, không phải FAIL. Summary lượt 1 giữ ở `smoke/run-webkit-summary-boot63cc1f8f.txt`.
- **O8 — CHẠY, KHÔNG FULL PASS (WebKit S1 FAIL tái hiện):** O8-GATE PASS poll=1 21:45:15Z (thay-thế-chuẩn F-245-T8-1: harness 5/5 trên chính boot 2e3fa8ba + selfcheck boot này; gst_so=269 debroot, dpkg=419, inspect=32). WebKit attempt1 exit=2 (21:49:25Z, timeout chờ project mẫu tự load), probe exit=5 (S1 FAIL "không đo được rect checkbox tự tạo proxy", PAGE-CRASH, mọi evaluate Target crashed), attempt2 exit=2 (21:49:54Z, cùng S1 FAIL + `page.setInputFiles: Target crashed`); Chromium exit=0 **21/21** (21:51:10Z). `O8 DONE webkit1=2 webkit2=2 chromium=0`. **T56 cross-check cùng S1 FAIL** (21:52:10Z trong kit round287-t56) — tái hiện chéo lane lần hai liên tiếp (286 + 287). Đề xuất: **chuỗi O8 GIỮ 0** (FAIL thật; parent phán — nguyên nhân S1/checkbox thuộc lane UI/parent, T8 không sửa script gốc O8).
- **F-268-T8-3 — TÁI HIỆN 1/15 lượt đầy đủ:** chromium 84l10 W1-lần2 delta +2 (2→4, hạ-cánh-về-target=true, errors=0, log ghi "gồm bắn lặp do ghi đè ended còn bật — artifact test"); 14 lần còn lại delta +1. Lượt 1 bị cắt: 0/12 (W1 6 + P4 6 đều +1). Sau 1/15 đợt 286, đợt này lại 1/15 — **chưa đóng hẳn**; chuỗi đợt sạch F-268 GIỮ 0.
- **P2 W7 (F-272-T8-3) — TÁI HIỆN ở lượt 1, không tái hiện lượt 2:** webkit 85m4 lượt 1 P2 W7-TÁI-HIỆN (+1) exit=1; lượt 2 P2 PASS extraEvents=[]. Ghi cả hai, parent phán chuỗi (286: không tái hiện).
- **W2 PASS cả hai engine cả hai lượt** (Δ=0). E4 PASS cả hai engine cả hai lượt.
- **Đề xuất chuỗi (parent quyết):** O8 **GIỮ 0**; 84l10-clean **16 → 17**; 86n2-clean **30 → 31** (F-268 tái hiện không chặn chuỗi khi harness PASS — tiền lệ 281/282/284/285/286); stall 85m4 **sạch đợt thứ 32 theo thước P5** (wk P5 5 mẫu ~1,0 s PASS cả hai lượt, cr P5 0 mẫu, extraEvents=[]; W7 lượt 1 là sự kiện P2 riêng — parent cân khi phán chuỗi stall).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo aggregate-286 §14.2 (m),(n),(q)

- Đợt 286 (parent §14.2): (m) O8 CHẠY KHÔNG FULL PASS, **O8 gãy 21 → 0**; 84l10-clean 15 → 16; 86n2-clean 29 → 30; stall 85m4 sạch đợt 31; F-268-T8-3 tái hiện 1/15. (n) DECODE GIỮ 303 (0 F). (q)-286 bàn giao T8-287: "harness/O8 WebKit crash (F-268-T8-3 theo dõi lại từ đầu)".
- Boot khi đợt mở: **63cc1f8f** (btime 1797107707 = 20:35:07Z, 44 s trước khi đợt mở; reboot mới sau 192c7eb0 của đợt 286 — parent phán số thứ tự). **Reboot giữa đợt 21:29:25Z → boot 2e3fa8ba** (btime 1797110965), cắt harness lượt 1 trước chromium 86n2; harness lượt 2 + O8 + suite đo trọn trên 2e3fa8ba.

## §3. Kit — dựng trước S1, suite chờ GO, fake lấy boot sống

- Kit `round287-t8/` dựng từ round286-t8 (sed round286→287, 286t8→287t8, boot full UUID 192c7eb0-… → 63cc1f8f-d52a-4889-b51f-37b4a5075ba1, btime → 1797107707; O8 driver GIỮ glob cũ + BỔ SUNG round287-t56/t5, giữ round286; bash -n + python ast + node --check đều OK; grep sau build: 0 sót round286-t8/286t8/192c7eb0). Gate-check PASS 20:37Z trước khi dựng; build xong 20:37:12Z, trước S1 (marker DECODE thấy lần đầu 20:41:28Z qua waiter poll 60 s). Sau reboot giữa đợt: kit cập nhật boot → 2e3fa8ba-2b54-4baa-b8fe-942d0ffdd938, btime → 1797110965 (gate-check PASS 21:30:48Z), summary lượt 1 sao lưu riêng trước khi chạy lại.
- **Suite fake lấy boot sống:** bootcheck **16/16 PASS trọn một lượt** (§9) trên boot 2e3fa8ba.
- **Bài học F-282-T8-1 áp dụng:** KHÔNG suite nào launch trước DECODE GO — cả 4 suite chạy sau GO/harness/O8 (§9). Fixture rebuild sau GO exit=0 cả hai boot (21:18:16Z + 21:31:21Z, md5 khớp kỳ vọng đợt 125 cả 4 fixture). Vite lock ticket `t8-round287`.

## §4. POSTBOOT — replay boot mở HOÀN TẤT; boot sau reboot đang replay

- **Selfcheck 20:37:22Z (boot 63cc1f8f +2 phút):** 0/6 lib, gst-inspect **VẮNG**, plugin dir **0**, dpkg **2 dòng**, apt cache 0, lists 3 — replay chưa chạy.
- **Selfcheck sau GO 21:17:37Z (cùng boot 63cc1f8f):** **6/6 lib CÓ**, gst-inspect CÓ (1624 dòng), plugin dir **269**, dpkg **1569 dòng**, cache 180, lists 71 — **replay HOÀN TẤT trên boot mở** (khác stall liên tiếp 285/286). Chỉ gst-plugin-scanner VẮNG.
- **Selfcheck 21:30:48Z (boot 2e3fa8ba +1 phút):** 0/6 lib, gst-inspect VẮNG, plugin dir 0, dpkg 2, cache 180 — replay chưa xong; tới O8-GATE 21:45:15Z dpkg đã 419 (replay đang chạy), gst_so=269 nhờ debroot. Harness WebKit chạy nhờ debroot (`tmp-q6r3-debroot`, 269 plugin GST — cơ chế F-197-T8-1); O8-GATE qua thay-thế-chuẩn F-245-T8-1. Verdict POSTBOOT thuộc T56/T5/parent.

## §5. Harness — lượt 1 bị reboot cắt (4 pha), lượt 2 đầy đủ 5/5

### §5.0 Driver — launch sau GO, chạy lại sau reboot

- **Lượt 1 launch ~21:18Z** (gate-check PASS ngay trước, `|| exit 1`). DECODE marker thấy 20:41:28Z, GO ~21:16–21:17Z (marker vắng ở poll 21:17:29Z). Reboot 21:29:25Z cắt trước chromium 86n2 (chromium 85m4 vừa xong 21:29:50Z theo summary — mốc summary và btime lệch nhau trong cùng phút reboot; 86n2 không có kết quả lượt 1).
- **Lượt 2 launch 21:31:29Z** trên boot 2e3fa8ba sau selfcheck + fixture rebuild lại; ALL DONE 21:45:00Z, phase-gate 17/0/0.
- Src lúc chạy: preview.tsx **`412344ed`** không đổi từ 286, styles.css `6252a9a3` không đổi, stabilizePreview.ts `2105ca26` (cuối 286) → `ba23970f` lúc GO/harness → `b0163059` lúc nộp (đổi trong đợt; harness serve vite dev src trực tiếp).

### §5.1 WebKit 84l10 — PASS cả hai lượt (E4 PASS; W2 PASS Δ=0)

- Lượt 1 exit=0 end 21:21:06Z; lượt 2 exit=0 end 21:33:36Z. W1-lần1/2/3 PASS delta +1 cả sáu lần — **không +2**. W2 PASS Δ=0 cả hai; E4 PASS cả hai (lượt 2: 3→3, ct cuối=4, ended=true).

### §5.2 WebKit 85m4 — lượt 1 exit=1 (P2 W7 tái hiện), lượt 2 PASS

- Lượt 1 exit=1 end 21:25:43Z: P1 PASS; **P2 W7-TÁI-HIỆN (+1)** — reset xong 1992 ms, extraEvents=[ended-at-duration ct=30 dtResetMs=15074]; P3 PASS; P4-lần1/2/3 delta +1 cả ba; **P5 PASS — seek kẹt dài nhất 5 mẫu (~1,0 s), extraEvents=[]**.
- Lượt 2 exit=0 end 21:36:46Z: P1 PASS; **P2 PASS — reset xong 1020 ms, extraEvents=[] (W7 không tái hiện)**; P3 PASS; P4 delta +1 cả ba; **P5 PASS 5 mẫu (~1,0 s) extraEvents=[]**.

### §5.3 Chromium 84l10 — PASS cả hai lượt (E4 PASS; F-268 ở lượt 2)

- Lượt 1 exit=0 end 21:27:20Z: W1 delta +1 cả ba. Lượt 2 exit=0 end 21:38:13Z: **W1-lần1 delta +1, W1-lần2 delta +2 (2→4 — F-268-T8-3 tái hiện), W1-lần3 delta +1**. W2 PASS Δ=0 + E4 PASS cả hai lượt.

### §5.4 Chromium 85m4 — PASS cả hai lượt (P5 0 mẫu)

- Lượt 1 exit=0 end 21:29:50Z; lượt 2 exit=0 end 21:40:52Z. P1/P2/P3 PASS, P4 delta +1 cả sáu lần — **không +2**; **P5 PASS 0 mẫu extraEvents=[] cả hai lượt**.

### §5.5 Chromium 86n2 — lượt 1 NOT RUN (reboot), lượt 2 PASS

- Lượt 2 exit=0 end 21:45:00Z: P3 PASS; P4-lần1/2/3 delta +1 cả ba — **không +2**; P5 PASS 0 mẫu; P6 không-kẹt (playhead=30, ct=30 suốt 90 s chờ).

## §6. O8 — CHẠY, WebKit S1 FAIL 2/2 attempt + probe, Chromium 21/21

- Driver launch 21:45:12Z (gate-check PASS ngay trước `|| exit 1`), O8-GATE PASS poll=1 21:45:15Z (thay-thế-chuẩn F-245-T8-1, gst_so=269, dpkg=419, inspect=32). WebKit attempt1 exit=2 (21:49:25Z), probe exit=5 (21:49:37Z), attempt2 exit=2 (21:49:54Z); Chromium exit=0 **21/21** (21:51:10Z). `O8 DONE webkit1=2 webkit2=2 chromium=0`, phase-gate O8 10/0/0.
- **Chữ ký FAIL giống hệt đợt 286:** S1 FAIL "không đo được rect checkbox tự tạo proxy" → PAGE-CRASH / `page.setInputFiles: Target crashed`; probe mọi evaluate Target crashed. **T56 cross-check cùng S1 FAIL 21:52:10Z.** Không phải NOT RUN, không phải gate fail — O8 WebKit FAIL thật ở S1 lần hai liên tiếp; nguyên nhân (UI checkbox/proxy hay WebKit crash) chưa xác minh, thuộc parent/lane UI. Đề xuất chuỗi O8 **GIỮ 0**, parent phán.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi

- **Stall 85m4: đề xuất SẠCH đợt thứ 32 theo thước P5.** wk P5 5 mẫu PASS cả hai lượt, cr P5 0 mẫu cả hai lượt, extraEvents=[] ở P5; **lưu ý P2 W7 tái hiện ở lượt 1** (exit=1) — parent phán ảnh hưởng tới chuỗi stall.
- **86n2-clean: 30 → 31 (đề xuất).** Chromium 86n2 lượt đầy đủ exit=0, P4 không +2 (lượt 1 NOT RUN do reboot không tính FAIL).
- **84l10-clean: 16 → 17 (đề xuất).** E4 PASS webkit + chromium; W2 PASS cả hai engine Δ=0.

## §8. Bundle + src — bundle đổi CipW6z0L → CsOB1g06; stabilize đổi trong đợt

- **Bundle dist/: `apps/web/dist/assets/index-CsOB1g06.js`** 1.863.532 B, md5 `fc256ef8` (mtime 20:38Z — đổi từ CipW6z0L của 286, trước marker DECODE thấy 20:41Z). Harness không serve bundle (vite dev src). T8 không rebuild bundle.
- **Src drift:** preview.tsx `412344ed` không đổi; styles.css `6252a9a3` không đổi; stabilizePreview.ts `2105ca26` (cuối 286) → `ba23970f` lúc harness → `b0163059` lúc nộp — verdict gắn với src như đã serve từng pha.

## §9. Suite kiểm kit — chạy SAU GO (bài học F-282-T8-1)

| Suite | Kết quả |
|---|---|
| test-waiter-glob | **21/0/0** (boot test=2e3fa8ba, 21:51:21Z) |
| test-o8gate-glob | **9/9** (21:55:26Z) |
| test-fail-loud | **50/0/0** (21:55:37Z) |
| test-bootcheck-waiter | **16 PASS / 0 FAIL / 0 SKIP trọn một lượt** (21:55:52Z) — fake POSTBOOT lấy boot sống 2e3fa8ba |

- RAM sampler harness lượt 2: `smoke/ram-287t8-webkit.log` 29 dòng, avail min **663 MB**.

## §10. Đối chiếu lane khác (đọc đĩa, không phải số của T8)

- Lúc T8 viết (~21:57Z) đã có LIMITS P1, P2, P3, P4, T01, T1, T2, T5, T7, T9 trên đĩa (10 lane, đều có .done). T56 kit có O8 cross-check cùng S1 FAIL WebKit (21:52:10Z), LIMITS T56/T4 chưa thấy lúc viết. Nội dung các lane đó không thuộc phạm vi T8; chỉ ghi trạng thái file.

## §11. Tự kiểm DECODE/W1 — 0 ghi trong cửa

- DECODE-287: marker thấy lần đầu 20:41:28Z (waiter poll 60 s, 2 đường hidden_files + repo-1), marker vắng 21:17:29Z (GO ~21:16–21:17Z). T8 không launch suite/harness/O8 trước GO; kit dựng 20:37Z + selfcheck 20:37:22Z trước S1. **0 ghi của T8 trong cửa DECODE** (waiter chỉ poll, không ghi file).
- **W1:** chưa mở khi T8 nộp (~21:57Z; marker W1 vắng ở mọi gate-check). Mọi launch/ghi đều có gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` cùng lệnh + gate-check-287t8.sh 2/2 ngay trước: pre-kit, pre-selfcheck, post-go, pre-fixtures, pre-harness, pre-selfcheck2, pre-fixtures2, pre-harness2, pre-o8, pre-suite ×4, pre-limits — phase-gate harness 17/0/0, O8 10/0/0.

## §12. Bảng nộp đợt 287

| Cờ | Đường dẫn | Ghi chú |
|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND287_T8_LIMITS.md` | viết ~21:57Z, gate-check PASS ngay trước cùng lệnh ghi |
| 2. `.done` | `docs/PHASE9_ROUND287_T8_LIMITS.md.done` | 0 B, tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round287-t8.txt` | NUL-delimited, 1 entry |

- Boot lúc đo: **63cc1f8f** (lượt 1, bị reboot 21:29:25Z) → **2e3fa8ba** (lượt đầy đủ + O8 + suite); kiểm lại trước `.done`.
- Harness: **lượt đầy đủ 5/5 exit=0** (lượt 1: 4 pha, webkit 85m4 exit=1 W7, 86n2 NOT RUN do reboot). O8: **CHẠY — WebKit S1 FAIL 2/2 attempt + probe, Chromium 21/21**. Chuỗi đề xuất: O8 **GIỮ 0**; 84l10-clean **16 → 17**; 86n2-clean **30 → 31**; stall 85m4 **sạch đợt 32 theo P5**. **F-268-T8-3 TÁI HIỆN 1/15 lượt đầy đủ (+0/12 lượt cắt); P2 W7 TÁI HIỆN lượt 1, không tái hiện lượt 2.**

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND287_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round287-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **O8 WebKit S1 FAIL tái hiện đợt hai liên tiếp (286 + 287), chéo cả T56** — cùng chữ ký S1 không đo được rect checkbox auto-proxy + Target crashed, Chromium 21/21. Cần lane UI kiểm checkbox auto-proxy trên WebKit (preview.tsx không đổi từ 286, bundle đổi 20:38Z).
- **Reboot giữa đợt 21:29:25Z** cắt harness lượt 1 trước chromium 86n2 và làm mất /tmp fixture — kit cập nhật boot + fixture rebuild + harness chạy lại đầy đủ trên boot mới; verdict harness lấy lượt đầy đủ, lượt cắt ghi riêng (W7 + F-268 0/12 không giấu).
- **P2 W7 tái hiện ở lượt 1 rồi sạch ở lượt 2** cùng đợt — sự kiện thật, không phải artifact reboot (xảy ra 21:22:56Z, trước reboot 7 phút).
- **Replay boot mở 63cc1f8f HOÀN TẤT** (dpkg 2 → 1569, gst 0 → 269 trước GO) — phá chuỗi stall 285/286; boot 2e3fa8ba replay đang chạy khi nộp (dpkg 419 lúc O8-GATE).
- **F-268-T8-3 (cũ): TÁI HIỆN Ở ĐỢT 287 — 1/15 delta +2** (chromium 84l10 W1-lần2 lượt đầy đủ; 286: 1/15 ở chromium 85m4 P4), chưa đóng hẳn, theo dõi lại từ đầu.
- **Suite fake lấy boot sống:** bootcheck 16/16 trọn một lượt trên boot 2e3fa8ba.
- **F-282-T8-1 không lặp lại:** suite chỉ launch sau GO; 0 ghi trong cửa DECODE, W1 chưa mở khi nộp.
- **Src/bundle đổi trong đợt:** bundle CipW6z0L → CsOB1g06 (20:38Z), stabilize đổi hai lần trong đợt — verdict gắn với src hiện tại.
