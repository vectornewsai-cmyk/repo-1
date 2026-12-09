# PHASE 9 — ROUND 224 — T01 LIMITS (survey boot #168 + GAP §151)

- Đợt: 224 (lượt cron 06:35 +07 01/12/2026, run 237, boot #168)
- Luồng: T01 — lần 3 (lần 1 dừng đúng luật sóng giả 00:11:12Z; redo lần 2 dừng 01:01:08Z vì nguồn vẫn là bản giả; lần 3 spawn ~01:09Z, viết sau khôi phục lần 2 của parent lúc 01:03:39Z)
- Hạn cứng: 02:35:51Z 01/12/2026 (= 09:35:51 +07); hạn cờ ~02:00Z
- Verdict luồng: **HOÀN THÀNH** — GAP §151 đã append; boot #168 đã xác minh lại; không reboot thêm trong phiên.
- KHÔNG PUSH. §14.2-224 để trống hoàn toàn cho parent.

## §1. Nguồn đã kiểm TRƯỚC KHI VIẾT (01:13:24Z, khớp từng số với brief parent)

| Nguồn | Kích thước | md5 | Kết quả |
|---|---|---|---|
| `docs/PHASE9_ROUND220_LIMITS.md` | 40.370 B | `82e10b4b…` | KHỚP bản parent |
| `docs/PHASE9_ROUND221_LIMITS.md` | 49.381 B | `4e2d74e6…` | KHỚP bản parent |
| `docs/PHASE9_ROUND222_LIMITS.md` | 47.705 B | `1f78e6ba…` | KHỚP bản parent |
| `docs/PHASE9_ROUND223_LIMITS.md` | 58.614 B | `33caa827…` | KHỚP bản parent |
| `PHASE9_GAP_ANALYSIS.md` | 1.508.994 B | `b8d8a95c…` | KHỚP bản parent (§150 là bản parent-fixed) |

- KHÔNG trích (q)/(r) bản giả 223; KHÔNG dùng mục Đợt 222/223 trong MEMORY.md hiện tại (bản giả 33.945 B / `3105a40a`); KHÔNG dùng thư mục `round222-parent-verify/` hay `round223-parent-verify/`; KHÔNG dùng `muse.db` làm nguồn quyết.
- Gate check trước khi viết: không có `W1-ACTIVE` / `DECODE-MEASURING` trên 4 đường (`repo-1`, `hidden_files`, `round224-t4`, `repo-1/docs`) — sạch.
- §150 trên đĩa đã kiểm: header dòng 2851 "## §150. Đợt 222", chứa bullet "ĐÍNH CHÍNH — GAP §150 BỊ ĐẢO NGƯỢC" — đúng bản parent, append được phép.

## §2. GAP §151 đã append (01:16:09Z)

- Trước: 1.508.994 B / `b8d8a95c`, 2.867 dòng; sau: **1.526.656 B / `31b740e3bcbc4754239f77701f1d9eea`**, 2.886 dòng; §151 tại dòng 2869, ngay sau §150.
- Nội dung: theo §14.2-223 bản parent (58.614 B / `33caa827`) + kết quả đợt 224 đã biết tới 01:15Z.
- Chỉ append sau §150 — KHÔNG sửa nội dung §148/§149/§150.
- Bản nháp `section151.md` của redo lần 2 (viết 00:48–01:01Z, trước sóng 3/khôi phục lần 2/các cờ đã đóng) đã bị BỎ — §151 lần này do T01-224 lần 3 viết mới hoàn toàn; chỉ dùng lại phần thân đợt 223 sau khi đối chiếu từng số với §14.2-223 bản parent.

## §3. Survey boot #168 — kiểm lại lần 3 (01:13–01:14Z, khớp từng số với survey gốc ~00:12Z)

- **#168 VẪN LÀ BOOT HIỆN TẠI — chưa reboot thêm.** btime **1796080681** = 23:18:01Z 30/11/2026; boot_id **`c71cef72-b6db-40f1-8503-5f3dd83f183b`**; `uptime -s` = 2026-11-30 23:18:01; `who -b` Nov 30 23:18; `/proc/uptime` 6.980,00 s @ 01:14:21Z → boot_est = btime +~0 s.
- #167 chết ~23:18:01Z, sống 7.215 s — reboot GIỮA lúc T10-223 đóng (spawn 23:09Z trên #167, đóng 23:31:42Z trên #168).
- Không có boot xen giữa #167 và #168 (journal chỉ 1 boot; wtmp chỉ boot hiện tại — kiểm gốc 00:12Z).
- dpkg.log **786 dòng, md5 `eeaa360c` ĐÓNG BĂNG** (khớp live poll 00:41–00:44Z).
- Journal ENOSPC ("No space left on device"; grep riêng "ENOSPC" trả 0 dòng): 49 @ 00:12Z → 72 @ 00:42Z → 83 @ 00:55Z → **100 dòng @ 01:14:21Z** — ghi nhận cho T2-224 đối chiếu prefreeze #167/#168, KHÔNG kết luận; prefreeze, KHÔNG phải FINAL (FINAL #168 thuộc T2-225).
- POSTBOOT #168 CÓ cờ — REPAIR (sửa-sớm, watcher-224 ghi 00:22:58Z); log độc lập `t56-postboot-independent-c71cef72.log` md5 `7ecbd170` — đủ điều kiện chạy WebKit (xác minh lại 01:14Z, khớp T56/T5).
- `dmesg` không đọc được — giới hạn container, F-221-T01-1 đứng, không ảnh hưởng verdict (11/11 nguồn đọc được khớp).
- Marker: nếu #168 xác nhận thì 109 → 110 (parent quyết lúc đóng 224).

## §4. Kết quả đợt 224 đã biết — đã xác minh trên đĩa (01:14:11Z)

- **T7-224 ĐÓNG 00:51Z** — LIMITS 37.880 B / `75ecba40`, `.done` có. Run 236 **FAILED** (23:38:15Z, +144 s sau budget-end — KHÔNG phải timeout); **CA #54 TÍNH (FAILED)**, cf-cuối 173 s; họ CA **47 → 48 = 26S/14T/8F**. OUTAGE đánh giá kép: KHÔNG outage mới; gap max **1,579,369 s**; ngưỡng VẪN CHƯA NGÃ NGŨ; slot-lành đề xuất 4 → 5. (m) #168 THÔ 44,255/44,373/44,473.
- **T5-224 lần 3 ĐÓNG 01:06:16Z** — LIMITS 7.053 B / `15e244bd`, `.done` có, verify 44/44 PASS. Replay **#167 CHẠY THẬT**; **#168 REPAIR**; fold #12, repair chain 7 → 8.
- **T56-224 lần 3 ĐÓNG 01:07:49Z** — LIMITS 13.508 B / `9266ce17`, `.done` có. Watcher-224 pid 20059 đã nhận, vẫn chạy; watcher gap 223→224 = **3.759 s**; POSTBOOT #168 CÓ cờ — EARLY-REPAIR; **prune 95 XONG 2/2 (queue 65 → 64 → 63)**; STALE đứng = 14; (A) GIỮ 59; green-suite GIỮ 87.
- Nguồn 5/5 đã xác minh ổn định bởi T5c (01:05:02Z + 01:06:03Z) và T56c (01:04:59Z + lúc đóng 01:07:49Z) sau khôi phục lần 2 của parent.

## §5. Đính chính số liệu (áp dụng trong §151)

- **Chuỗi ENOSPC: 69 → 71** theo (d)-223 bản parent. Con số "69→70" trong đính chính trước của parent là LỖI — bỏ qua, dùng 69→71.
- **Chuỗi (q) đúng: T10-224 trước 251 → sau 252; điều phối-224 = 253; parent-224 trước 253 → sau 254.** (Brief gốc lệch +1; T7 LIMITS §11 ghi 252→253 là SAI — không sao chép.)
- Tổng điền sẵn CHƯA NGÃ NGŨ (28 hoặc 29); đợt sạch GIỮ 18 (đợt 223 là sạch thứ 18).
- Tranh chấp tác giả §14.2-221/220 + ngưỡng OUTAGE + chuỗi ENOSPC + tổng điền sẵn: VẪN CHƯA NGÃ NGŨ.

## §6. Findings

- **F-224-T01-1 — Bản nháp §151 của redo lần 2 đã lỗi thời trước khi dùng.** `section151.md` (15.408 B, viết 00:48–01:01Z) không ghi sóng 3 (00:50:06Z), khôi phục lần 2 (01:03:39Z) và 3 cờ T7/T5/T56 đã đóng; nó còn ghi nợ "T56 không nhận được đính chính khẩn" — nay đã sai (T56c đóng 01:07:49Z, watcher + prune 95 hoàn tất). Đã viết mới hoàn toàn, không dùng lại bản nháp. Bài học: bản nháp viết trong cửa sổ nguồn giả phải được đối chiếu lại từng khẳng định trước khi dùng, kể cả khi phần thân chính đúng.
- **F-224-T01-2 — Journal ENOSPC #168 vẫn tăng (83 → 100 dòng, 00:55Z → 01:14:21Z).** Chỉ là chỉ số prefreeze cuối biết; FINAL #168 thuộc T2-225. Không kết luận gì thêm.

## §7. Hạn chế / nợ

- T4-224 gốc dừng ~01:00Z (yên #91 chưa rõ) — redo chờ parent spawn; T01 không phán thay.
- P1/P2/P3/P4/T2/T8/T9 redo vẫn chạy lúc T01 viết LIMITS này (01:16Z) — kết quả của họ thuộc T10-224.
- F-224-T56-3 (T56 tự báo vi phạm W1 nhẹ 1×, W1b 00:29:03–00:29:04Z, ghi 2 file) — T10-224/parent phán chuỗi 0-vi-phạm W1.
- T01 không viết nhật ký ngày hay build-loop-log (parent làm sau khi khôi phục).

## §8. Giao phẩm

- `docs/PHASE9_ROUND224_T01_LIMITS.md` (file này)
- `docs/PHASE9_ROUND224_T01_LIMITS.md.done`
- `~/workspace/repo-1-push/paths-loop/phase9-round224-t01.txt` (NUL-delimited: LIMITS + `PHASE9_GAP_ANALYSIS.md`)
- GAP §151: `PHASE9_GAP_ANALYSIS.md` 1.508.994 B / `b8d8a95c` → **1.526.656 B / `31b740e3bcbc4754239f77701f1d9eea`**
