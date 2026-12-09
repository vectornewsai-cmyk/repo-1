# PHASE9_ROUND224_T2_LIMITS.md — T2 đợt 224 (LÀM LẠI / redo)

- Luồng: T2 (nền). Đợt 224, Editing Core — Audio Mixer (đợt thứ 34 theo hướng mới).
- Boot lúc đo: #168 (drift/phi, EPERM, DB, #168 head) → #169 (gen/merged/blind-detail, m56 file-based, LIMITS này) sau reboot 01:18:39Z.
- Ngày: 01/12/2026. Hạn cờ ~02:00Z, hạn cứng 02:35:51Z.
- Giao phẩm: file này + `.done` cùng đường + `phase9-round224-t2.txt` (1 entry).

## Nguồn đã kiểm (md5, trước khi viết)

| Nguồn | md5 / kích thước | Kiểm lần cuối |
|---|---|---|
| aggregate-220 | `82e10b4b` / 40.370 B | 01:37:11Z |
| aggregate-221 | `4e2d74e6` / 49.381 B | 01:37:11Z |
| aggregate-222 | `1f78e6ba` / 47.705 B | 01:37:11Z |
| aggregate-223 (bản parent) | `33caa827` / 58.614 B | 01:37:11Z |
| GAP | `31b740e3` / 1.526.656 B (§151 T01-224, 01:16:09Z, HỢP PHÁP) | 01:37:11Z |

Đã kiểm 4 lần trong đợt (00:40:23Z, 01:05:21Z, 01:23:56Z, 01:37:11Z): sau lần khôi phục thứ 2 của parent (01:03:39Z), 4 aggregate KHÔNG đổi md5; GAP chỉ đổi 1 lần hợp pháp (`b8d8a95c` → `31b740e3`, T01-224 append §151). Mọi trích dẫn trong file này theo bản parent §14.2-223; KHÔNG trích (q)/(r) bản giả, KHÔNG dùng mục Đợt 222/223 trong MEMORY.md hiện tại, KHÔNG dùng `round222-parent-verify/` hay `round223-parent-verify/`, KHÔNG dùng muse.db làm nguồn quyết provenance (chỉ đối chiếu số thô (m)/boot).

## Tóm tắt verdict

- **(m) FINAL #167 = UNDETERMINED** (fail-closed, CONDITIONAL). n GIỮ 81/95.
- **ENOSPC #167 FINAL = UNDETERMINED** (fail-closed). Tập chưa-xác-định 15 → 16; chuỗi liên tiếp 5 → 6; **chuỗi ENOSPC GIỮ 71** (không tăng).
- Drift/phi #168 đo mới; TRUNC-BRACKET hợp lệ (vấn đề F-223-T2-4 đã hết).
- Blind #67: B1 01:23:30Z trên #169; merged 22.075 mark; witness 207 span; lỗ H-U1–H-U26 NEW=0; survivor #100 vẫn MISSING 0/6.
- EPERM #143: sóng TẮT lần thứ 8 liên tiếp (#136–#143).
- (m) #56 attempt 66: +0, TỔNG GIỮ 222, STILL CONDITIONAL. token_usage (từng wipe 0 ở lan 63–65) đã KHÔI PHỤC nguyên vẹn (3.009 hàng).
- **LUẬT CỜ DECODE MỚI (§7, bắt buộc từ (g)-223) + tự báo F-224-T2-1 VI PHẠM.**

## §1 (m) FINAL #167 — UNDETERMINED (fail-closed, CONDITIONAL)

- Số thô (muse.db, đối chiếu mới trong đợt này): #167 THÔ **34,717 / 34,895 / 35,007** (eid 12713–12715, run 236 `8876fe84`, created 21:18:20.717103Z / 21:18:20.895036Z / 21:18:21.006984Z).
- Phương pháp theo T2-223 LIMITS §(m): envelope E, cửa sổ [33; 49,8], E = THÔ − (d+φ); FINAL = 1 chỉ khi toàn bộ envelope nằm trong cửa sổ, FINAL = 0 chỉ khi toàn bộ envelope nằm ngoài, còn lại UNDETERMINED.
- Tính được: điểm E **33,992 / 34,170 / 34,282** (trong cửa sổ, nhưng không robust); cạnh dưới envelope **30,482–30,772 < 33** (envelope KHÔNG nằm trọn trong cửa sổ); cạnh trên **34,122–34,412** (không vượt 49,8). Envelope CẮT NGANG ngưỡng dưới 33 → luật như đã viết không cho verdict.
- Không nhạy với ước lượng drift: luật full-envelope cần d+φ ≤ −1,793 mới cho FINAL 1; |d+φ| quan sát được ≤ ~1,3; d+φ #168 đo mới đợt này là +0,515/+0,559 (bracket [0,926, 0,988)) — còn xa ngưỡng.
- Hệ quả: **n GIỮ 81/95** (không đổi đợt này). Nếu parent chấp nhận cách đọc chỉ-cạnh-trên (upper-edge-only), FINAL sẽ là 1 (n → 82/96) — trình cả hai cách đọc, quyết thuộc parent/T10.

## §2 ENOSPC #167 FINAL — UNDETERMINED (fail-closed)

- Prefreeze #167 = **83 @23:00:33Z** (driver T9-223, prefreeze phase; cả hai grep đều 83). Chuỗi: 4 @21:23:15Z → 4 @21:24:08Z → 31 @22:00:11Z → 57 @22:30:12Z → 83 @23:00:33Z (tăng đều ~0,87/phút).
- Boot #167 chết 23:18:01Z — **17,5 phút đuôi không quan sát được**, số đếm vẫn đang tăng, journal mất theo boot; FINAL thật không thể biết (~97 theo ngoại suy, KHÔNG phải số đo).
- Căn cứ: chuẩn fail-closed đứng (T2-220, GAP §149: "prefreeze KHÔNG phải FINAL đã xác định") + đính chính (j)-221 (prefreeze chỉ là "last-known" khi boot còn sống lúc đo) + thực hành gần đây (#164/#165/#166 đều UNDETERMINED dù có số prefreeze).
- Hệ quả: tập chưa-xác-định **15 → 16** = {#150–#157, #159, #160, #162–#167}; chuỗi liên tiếp **5 → 6** (#162–#167); chuỗi ENOSPC **GIỮ 71**.
- Baseline chuỗi (đính chính #2 của parent): **69 → 71** theo (d)-223 bản parent (hai boot #165+#166 được quyết FINAL trong đợt); con số "69→70" trong brief/đính chính trước là LỖI CỦA PARENT (vô tình lặp số bản giả) — bỏ qua. Chuỗi chỉ tăng theo số boot được quyết FINAL=1 trong đợt (#165+#166 cho +2 đợt 223; #164=0 cho +0); #167 UNDETERMINED cho +0 → GIỮ 71.
- ĐÍNH CHÍNH phân tích của chính T2: bản nháp trước khi đóng từng ghi "71 → 72" — SAI, đã sửa thành GIỮ 71 ở đây.
- Căng thẳng ghi nhận (không tái xét): #161 = 94 từng được chấp nhận là FINAL đã xác định (đợt 219/220) dù khoảng prefreeze→chết ~10 phút. Không tái xét #161; ghi rõ để parent có thể overrule chuẩn fail-closed nếu muốn.

## §3 Drift/phi #168 (đo mới 00:57:10–00:57:34Z, trên #168, trước reboot)

- Drift n=15: mean **+0,314**, median **+0,358**, min −0,213, max +0,725; RTT 0,956–2,190 s.
- Phi: median **+0,201**, khoảng [+0,201, +0,210].
- **TRUNC-BRACKET [+0,725, +0,787) HỢP LỆ** (spread 0,938 < 1 — vấn đề bracket rỗng F-223-T2-4 đã hết trong đợt này).
- **d+φ #168 ≈ +0,515 / +0,559** (mean/median), bracket **[0,926, 0,988)**.
- Script: `hidden_files/round224-t2/drift224.py`, `phi224.py`.

## §4 Blind #67 (B0 = 2026-11-21T11:15:18Z đứng; B1 = 2026-12-01T01:23:30Z trên #169)

- Gen (chạy lại sạch 01:23:30Z trên #169 sau khi lần nohup đầu bị cắt bởi reboot — xem F-224-T2-2): repo-1 **12.582** file / hidden_files **29.887** / outside **33.502** / tmp **0**; gate clear cả 4 scope; outside stderr 1 dòng (Permission denied `/home/hatch/.stagged-uploads`). B1 chưa từng được fix ở lần 1 (blind224-b1.txt chưa ghi) nên B1 mới 01:23:30Z là đúng.
- Merged: **22.075** second-mark duy nhất (fifth scope 27 file). R OPEN 1344 s (head +1344 s); S OPEN 3235 s; T CLOSED 627 s; U OPEN 9316 s (gap lớn nhất 2026-11-24T15:00:33 → 17:35:49). Không có lỗ mới.
- Head #168 (T2-224 đo trực tiếp, trên #168): journal first entry **23:18:20.154Z (+19,2 s)**, wtmp begins 23:18:19Z, /proc/1 mtime +18,5 s; **SYS #168 = 1796080700** (btime +19 s). Head #167 (T2-223 đo trực tiếp, kế thừa): journal first 21:17:59.735Z (+13,7 s), wtmp reboot record +13,6 s, /proc/1 +13,409 s (dfdc-head 21:17:59Z).
- Witness224: **207 span tổng** trên 82 btime (đợt 223: 238 — giảm 31, phù hợp với việc exec-log bị purge giữa các đợt; evidence-check xác nhận 349-list đã mất hết từ đợt 223); skipped 3 quote-marker log. #166 (tức parent #167): 7; #167 (tức parent #168): 5; #168 (tức parent #169): **1** (log `proc_3f732e6cee9a`, agent `0b2c1f5e`, span nội dung 00:20:12–23:53:14, mtime 00:16:00Z). #100 (đánh số blind = parent #101, btime 03:09:07Z 24/11): 1 span — ĐÂY LÀ jump-witness span, KHÔNG phải file survivor (xem evidence-check dưới).
- LƯU Ý ĐÁNH SỐ: nhãn witness "#N" = parent boot #(N+1) (B151 = candidate #152 theo docstring; B166 = 21:17:46Z là parent #167). Mọi số "#100"/"#167"/"#168" trong mục blind này dùng đánh số blind trừ khi ghi rõ "parent".
- Sessions224: **458** exec-log với mtime trong cửa sổ (U: 458; R/S/T: 0); skipped own 3.
- Content224: UNION-B **38.801** mark [16:06:45Z → 01:23:30Z]; R VARIANT UNION-B MAX GAP 1211 s OPEN. Các mục watcher trong content.py vẫn dừng ở watcher-165 (như từ đợt 166 — không thêm mục watcher mới; head trực tiếp + witness bao phủ các boot mới).
- Hole-recheck #23: **mọi lỗ H-U1–H-U26 đều NEW=0** (inside > 0 toàn là float-trap ở biên, đã biết); endpoint giữ nguyên.
- Evidence-check224: 41-list present 0 / MISSING 41 (**0 mới** so với đợt 223); 349-list present 0 / MISSING 349 (**0 mới**); survivor `proc_34889a901a7e` (agent `f2d919d6`) vẫn MISSING — **bộ chứng cứ #100 0/6** (mất file cuối cùng giữa đợt 193 và 194); 2 ứng viên `proc_e606d7b4f921` / `proc_e0c4ed13d7cd` đều missing.
- #100 survivor: vẫn MISSING, 0/6 — không đổi.

## §5 EPERM #143 — sóng TẮT lần thứ 8 liên tiếp (#136–#143)

- Probe #143: 00:58:10Z trên boot #168 (`c71cef72`), tmp+ws ok=2 fail=0. (Lưu ý: script probe lúc đầu ghi sai `prev_boot` (`0c135246` thay vì `dfdcee41`); đã sửa trong script sau lần chạy, nhưng dòng log đã ghi mang prev_boot sai.)
- Sweep #143, cửa sổ [probe#142 21:47:42Z 30/11, probe#143 00:58:10Z 01/12]: 238 file *.log, 1 file có hit (`round223-t8/o8-223t8.log`, "sóng EPERM đã tắt" ×3) — tổng 3 occurrence, toàn "đã tắt".
- Verdict: **sóng TẮT, lần thứ 8 liên tiếp**.

## §6 (m) #56 attempt 66 — STILL CONDITIONAL, TỔNG GIỮ 222

- DB (muse.db fresh; tổng kiểm TRƯỚC khi đếm W theo F-202-T2-2): **18 W-count ALL = 0** (15 UNION ALL + 3 resume_projection; gồm (clxvi) message_mailbox accepted_at và (clxx) agent_message_token_usage created_at). W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217].
- Tổng mới: thread_actions **10.835** (+14); message_threads **1.002** (không đổi); user_state 4; embedding_models 1; client_rendering 1; null_state_seed 1; chat_preferences 1; message_mailbox **5.447** (+158); token_usage **3.009** (lan 65: 0 — **WIPE ĐÃ HẾT**: bảng khôi phục nguyên vẹn, min created_at 1792057797 ~15/10/2026, max 1796087486 ~01:11:26Z, đang tăng live +1 giữa 2 lần đếm; kiểm lại bằng count(*) độc lập, 3.008 → 3.009); resume_projection **79.554** (+1.997; count(*) chạy được, không timeout).
- Schema: **194 bảng, 0 mới** (đếm từ schema.md index; grep bare+qualified trên 75 file m56-*.py: 0 bảng chưa từng nhắc — pool đã cạn hoàn toàn). LƯU Ý: truy vấn `information_schema.tables` nằm ngoài catalog của muse.db (lỗi) — đếm schema bằng file index thay thế.
- File-based (runtime-backgrounded exec, DONE 01:23:30–01:25:38Z trên #169; lần chạy nohup đầu bị cắt ~01:18:39Z bởi reboot #169): (vii) **330 file** có mtime trong D (danh sách IDENTICAL với lan 58–65, max 2026-11-20T20:15:33.130Z); (viii) **0** exec-log trong D; (vii-b) R lower-anchor trống; (vii-c) max-marker neighbourhood trống. D = [19:04:44Z, 20:22:43Z] 20/11/2026 = [1795201484, 1795206163].
- ADDENDUM 66 đã append vào `m56-224.py`. Không hướng mới — **TỔNG GIỮ 222**.

## §7 LUẬT CỜ DECODE — MỚI, BẮT BUỘC (nợ từ (g)-223; áp dụng từ đợt 224)

(1) **Phạm vi: MỌI ghi.** Mọi lần tạo/sửa file đều thuộc luật — kể cả ghi nhẹ (script, log, .done, paths, LIMITS) — không chỉ việc nặng. Việc nặng (find toàn cây, render, harness, exec dài) chịu thêm luật (2).
(2) **Kiểm gate:** trước MỌI ghi, kiểm marker **DECODE-MEASURING** (hidden_files/) VÀ **W1-ACTIVE** (cả 3 đường: repo-1, hidden_files, round<N>-t4). Việc nặng: **2 lần kiểm sạch LIÊN TIẾP** (chuẩn P4), lần 2 ngay trước khi bắt đầu; 1 trong 2 lần thấy cờ → không bắt đầu.
(3) **Giữa lần chạy:** việc nặng đang chạy **PHẢI dừng/hủy ngay** khi cờ mở (W1 hoặc DECODE) — kill session, ghi GIÁN ĐOẠN, chạy lại trong gap sau. **P3 phải kiểm việc nặng đang chạy trước khi dựng cờ** DECODE-MEASURING (nếu có việc nặng đang chạy thì chờ nó xong hoặc báo nó dừng trước khi dựng cờ).
(4) **Thi hành:** từ đợt 224, **mọi ghi trong cửa DECODE-MEASURING mà không kiểm marker DECODE = VI PHẠM** (T10/parent phán). F-224-T2-1 dưới đây là trường hợp đầu tiên.
(5) **Ghi nhật ký:** mọi lần ghi đều ghi lại giờ kiểm gate + kết quả vào LIMITS (để T10 đối chiếu); lần ghi nào không có giờ kiểm = không chứng minh được tuân thủ.
(6) **Khuyến nghị cho vòng sau:** script gen/blind nên kiểm DECODE-MEASURING giữa các scope như đã kiểm W1 (hiện gen chỉ kiểm W1/vite-lock); job detached phải chạy bằng **runtime-backgrounded exec** (có session id để kill), KHÔNG dùng `nohup … &` từ exec thường (process-group bị kill khi shell thoát — xem F-224-T2-2).

## §8 Tuân thủ W1/DECODE đợt 224 (T2)

- W1 (T4-224, windows.md): W1a **00:24:37–00:28:22Z**, W1b **00:28:57–00:33:28Z**, W1c **00:34:03–00:37:38Z** — cả ba đã đóng. T2 không ghi trong bất kỳ cửa W1 nào.
- DECODE (P3-224, quan sát được): dựng 00:50:56Z → hạ 00:56:49Z (smoke+long); dựng 01:09:22Z → đã hạ khi kiểm 01:15:44Z (normal-a); dựng 01:33:20Z → chạm lại 01:38:15Z → hạ trước 01:44:00Z (normal-b/c). Giờ hạ chính xác của 2 lượt sau không đo trực tiếp (chỉ có cận quan sát) — LIMITS P3-224 có giờ chính xác, T10 đối chiếu.
- Nhật ký ghi của T2 (giờ + gate):
  - 00:57:10Z drift224.py/phi224.py (gap, DECODE hạ 00:56:49Z) — ĐÃ KIỂM.
  - 00:58:34Z eperm-probe/sweep (gap) — ĐÃ KIỂM (gate check trong exec).
  - 01:05:21Z kiểm md5 (chỉ đọc).
  - 01:10:48Z schema-check66.py — VI PHẠM (F-224-T2-1).
  - ~01:12Z launch m56-224.py — ABORT đúng luật (gate check thấy DECODE).
  - 01:17:36Z m56-224.py + blind224-gen.py (nohup) — ĐÃ KIỂM lúc launch (clear), nhưng bị CẮT ~01:18:39Z bởi reboot #169 (F-224-T2-2).
  - 01:23:30Z m56-224.py + blind224-gen.py (runtime-backgrounded exec) — ĐÃ KIỂM, chạy xong trên #169.
  - 01:26:44Z blind224-merged.py — ĐÃ KIỂM.
  - 01:46:13Z chuyển 5 script blind + ADDENDUM 66 — ĐÃ KIỂM (sau khi DECODE hạ 01:44:00Z).
  - 01:46:48Z witness/sessions/content/hole-recheck/evidence-check — ĐÃ KIỂM.
  - 01:51:18Z sửa content224 + hole-recheck, chạy lại content, copy holerecheck — ĐÃ KIỂM (2 lần).
  - 01:54:37Z sửa comment T01-224→T01-223 + kiểm md5 lần cuối — ĐÃ KIỂM.
- **F-224-T2-1 — VI PHẠM (tự báo):** ghi `schema-check66.py` lúc 01:10:48Z trong cửa DECODE-MEASURING (dựng 01:09:22Z), không kiểm marker DECODE trước khi ghi. Ghi nhỏ (script trong thư mục làm việc riêng, không phải giao phẩm, không can thiệp phép đo của P3), nhưng theo luật mới (§7.4) vẫn là vi phạm. Đề nghị T10 phán VI PHẠM; nếu chấp nhận, chuỗi DECODE 2 → 3.
- **F-224-T2-2 — GIÁN ĐOẠN (không phải vi phạm):** 2 job nohup (m56-224.py pid 62654, blind224-gen.py pid 62655) launch 01:17:36Z (gate clear) bị cắt ~01:18:39Z bởi reboot #169 (không loại trừ session cleanup — `nohup … &` từ exec thường không sống qua khi shell thoát). Chạy lại sạch 01:23:30Z bằng runtime-backgrounded exec, xong cả hai.
- **F-224-T2-3 — LỖI CHUYỂN SCRIPT (đã sửa):** sed toàn cục `s/223/224/g` đổi sai attribution "T2-223 direct" → "T2-224 direct" cho dfdc-head trong blind224-content.py (2 chỗ) và "T01-223 confirms" → "T01-224 confirms" (2 chỗ, comment). Đã sửa cả 4 chỗ + chạy lại content224 (01:51:21Z, log đúng). Bài học: sed chuyển đợt phải kiểm lại mọi attribution T2-XXX/T01-XXX/T7-XXX trong file đích (không chỉ đường dẫn).
- **F-224-T2-4 — LỖI CHUYỂN SCRIPT (đã sửa, chỉ nhãn):** hole-recheck224.py: replace "223: recheck #22" chạy SAU sed nên không khớp — annotation recheck #23 thiếu ở lần chạy đầu. Đã sửa script (01:51:18Z); kết quả chạy (NEW=0 mọi lỗ) không bị ảnh hưởng vì nhãn chỉ là comment. Bài học: thứ tự sed → sửa nhãn phải kiểm bằng grep ngay sau khi sửa.

## §9 Nguồn / provenance / reboot #169

- Sóng viết lại thứ 3 trong đợt lúc 00:50:06Z (5 nguồn) + parent khôi phục lần 2 lúc 01:03:39Z + GAP §151 hợp pháp của T01-224 (01:16:09Z, GAP → 1.526.656 B / `31b740e3`). 4 aggregate đúng md5 parent ở mọi lần kiểm sau khôi phục.
- **Reboot #169:** #168 chết **01:18:39Z** (sống 2h00m38s: 23:18:01Z → 01:18:39Z); #169 mới (btime 1796087919, boot_id `07f147c2`). T2 xác minh độc lập 01:37:11Z (`uptime -s` + `/proc/stat` btime). P1/P2 xác minh 01:23–01:24Z (theo đính chính #4 của parent).
- Phép đo trên #168 (trước 01:18:39Z, vẫn hợp lệ): drift/phi, EPERM probe/sweep, #168 head, DB (m) #56 + (m) #167/#168 THÔ, schema-check (trừ F-224-T2-1), dfdc-head của T2-223 (kế thừa).
- Phép đo trên #169 (sau 01:18:39Z): gen/merged/blind-detail, m56 file-based (chạy lại), LIMITS này.
- Phép đo bị reboot cắt: 2 job nohup lần 1 (F-224-T2-2) — đã chạy lại sạch, không bịa kết quả.
- **KHÔNG phán FINAL #168** (thuộc T2-225 theo §151). Replay #168 của T5 (REPAIR) vẫn đứng (phán trước reboot).

## §10 Bàn giao T2-225

- (m) #168 THÔ **44,255 / 44,373 / 44,473** (eid 12740–12742, run 236, created 23:18:45.255458Z / 23:18:45.373331Z / 23:18:45.4733Z).
- Drift/phi #168: d+φ ≈ **+0,515 / +0,559**, bracket **[0,926, 0,988)**.
- SYS #168 = **1796080700** (btime +19 s); SYS #169 = btime + ~19 s (chưa đo trực tiếp — T2-225 đo).
- ENOSPC baseline: chuỗi GIỮ 71; tập chưa-xác-định 16; chuỗi liên tiếp 6 (#162–#167).
- (m) n GIỮ 81/95; (m) #56 tổng GIỮ 222 (attempt 67: re-check 18 W-count + file-based; pool đã cạn — chỉ re-check, không tìm bảng mới trừ khi schema đổi).
- Blind #68: B0 giữ 2026-11-21T11:15:18Z; B1 mới = giờ chạy gen; witness thêm B169 (boot #170, nếu có); #100 survivor vẫn MISSING 0/6.
- Chuỗi (q) (đính chính #2): T10-224 trước 251 → sau 252; điều phối-224 = 253; parent-224 trước 253 → sau 254. (LIMITS T7-224 ghi 252→253 là sai +1 — đừng copy.)
- EPERM #144: probe trên #169 (chưa có — T2-225 probe sau khi boot #169 ổn định; lưu ý #169 sinh 01:18:39Z).
- Nợ luật: gen/blind script nên kiểm DECODE-MEASURING giữa các scope (§7.6).
