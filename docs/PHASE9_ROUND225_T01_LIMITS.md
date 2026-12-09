# PHASE 9 — ROUND 225 — T01 LIMITS (survey boot #170 + GAP §152)

- Đợt: 225 (lượt cron 09:35 +07 01/12/2026, run 238, boot #169 → #170 sau reboot giữa lúc mở đợt)
- Luồng: T01 — survey boot + GAP
- Hạn cứng: 05:35:51Z 01/12/2026 (= 12:35:51 +07); hạn cờ ~05:00Z
- Verdict luồng: **HOÀN THÀNH** — GAP §152 đã append; boot #170 đã survey 12 nguồn khớp; #169 chết ~03:19:50Z, không bao giờ được xác nhận chính thức.
- KHÔNG PUSH. §14.2-225 để trống hoàn toàn cho parent.

## §1. Nguồn đã kiểm TRƯỚC KHI VIẾT (03:25:25Z, khớp từng số với brief parent)

| Nguồn | Kích thước | md5 | Kết quả |
|---|---|---|---|
| `docs/PHASE9_ROUND220_LIMITS.md` | 40.370 B | `82e10b4b…` | KHỚP bản parent |
| `docs/PHASE9_ROUND221_LIMITS.md` | 49.381 B | `4e2d74e6…` | KHỚP bản parent |
| `docs/PHASE9_ROUND222_LIMITS.md` | 47.705 B | `1f78e6ba…` | KHỚP bản parent |
| `docs/PHASE9_ROUND223_LIMITS.md` | 58.614 B | `33caa827…` | KHỚP bản parent |
| `docs/PHASE9_ROUND224_LIMITS.md` | 59.224 B | `b9a1833b…` | KHỚP bản parent (§14.2-224) |
| `PHASE9_GAP_ANALYSIS.md` | 1.526.656 B | `31b740e3…` | KHỚP bản parent (sau §151) |

- KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết. KHÔNG dùng thư mục `round224-parent-verify/` (thư mục GIẢ tạo 03:16Z — xem §5).
- Gate check trước khi viết §152: không có `W1-ACTIVE` / `DECODE-MEASURING` trên 4 đường (`repo-1`, `hidden_files`, `round225-t4`, `repo-1/docs`) lúc 03:31:55Z — sạch. Sau đó cửa DECODE mở 03:33:14Z, append bị chặn đúng luật (xem §3).
- §152 viết HOÀN TOÀN theo §14.2-224 bản parent (59.224 B / `b9a1833b`, 20 bullet (a)–(t)). Các số trong §5 T01-224 (ENOSPC 69 → 71, (q) T10-224 251 → 252) là chuỗi của ĐỢT 223, không mâu thuẫn với (c)/(b)-224 (ENOSPC 71 → 72 cho #167; parent-224 = 254).

## §2. GAP §152 đã append (03:43:37Z)

- Trước: 1.526.656 B / `31b740e3`, 2.886 dòng; sau: **1.540.043 B / `da0ecc2e52a3ab13030af5b419955640`**, 2.907 dòng; §152 tại dòng 2888, ngay sau §151 (dòng 2869).
- Nội dung: theo §14.2-224 bản parent + survey #169/#170 của luồng này + sóng lật thứ 5 (03:16:32Z) và parent khôi phục lần 2 (trước 03:25Z).
- Chỉ append sau §151 — KHÔNG sửa nội dung §148/§149/§150/§151.
- Bản nháp `section152.md` (13.386 B) + script `append152.py` tại `hidden_files/round225-t01/` (script assert gates + 6 md5 nguồn + GAP pre-state trong cùng lệnh với lúc ghi).

## §3. Cửa DECODE chặn append — chờ đúng luật (03:33:14Z → ~03:41–03:43Z)

- Marker `hidden_files/DECODE-MEASURING` (file rỗng, 0 byte) xuất hiện **03:33:14Z** — 1 phút trước khi chạy append (03:34:21Z). Script `append152.py` ABORT đúng luật (assert gate), KHÔNG ghi gì; GAP giữ nguyên 31b740e3 lúc đó.
- W1-ACTIVE không xuất hiện trong suốt thời gian chờ.
- Waiter nền kiểm gate mỗi 120 s: cửa đóng trong khoảng 03:41:37–03:43:37Z (poll 120 s nên không xác định được giây chính xác); append chạy lại **03:43:37Z**, exit 0, GAP → 1.540.043 B / `da0ecc2e`.
- Cửa DECODE kéo dài ~8–10 phút — phù hợp đo J của P3-225 (render225.mjs đã chạy từ 03:27Z). T01 KHÔNG ghi gì trong cửa (LIMITS này viết sau khi cửa đóng, gate kiểm lại sạch 03:44:22Z).

## §4. Survey boot #170 — 12 nguồn khớp (03:25–03:31Z)

- **#170 LÀ BOOT HIỆN TẠI.** btime **1796095190** = 03:19:50Z 01/12/2026; boot_id **`460e2ba4-6d7e-4370-bf6e-b16fb752265e`**; `uptime -s` = 2026-12-01 03:19:50 CHÍNH XÁC; `who -b` Dec 1 03:20; `/proc/uptime` 423,67 s @ 03:26:54Z → boot_est = 03:19:50 (+~0 s).
- **#169 chết ~03:19:50Z, sống 7.271 s = 2h01m11s** (btime 1796087919 → 1796095190). Reboot GIỮA lúc mở đợt 225 (parent spawn các luồng ~03:24Z trên #170).
- **#169 KHÔNG BAO GIỜ được xác nhận chính thức** — không có survey T01 nào trong đời #169 (01:18:39Z–03:19:50Z); POSTBOOT #169 UNKNOWN lúc parent đóng 224; nay đã chết nên không thể xác nhận hồi tố. boot_id `07f147c2-18bc-4860-928d-f5b082625dc4` được đối chứng bởi **8 file LIMITS đợt 224** (aggregate, P1, P3, P4, T2, T4, T8, T9) + §14.2-224 (i). FINAL #169 thuộc T2-225 (prefreeze từ số đo đợt 224).
- (1) boot_id `460e2ba4-…` (cả `/proc/sys/kernel/random/boot_id` lẫn journal idx 0); (2) `/proc/stat` btime **1796095190**; (3) `/proc/uptime` 423,67 s @ 03:26:54Z → boot_est = btime +~0 s; (4) `uptime -s` 2026-12-01 03:19:50 CHÍNH XÁC; (5) `who -b` Dec 1 03:20; (6) journal idx 0 DUY NHẤT, first entry 03:20:09 = btime +19 s (cùng mẫu #168: +19 s), last entry 03:29:55 @ lúc kiểm; (7) `last`: 1 entry reboot 03:20 still running; wtmp begins 03:20:09 — file wtmp TƯƠI (reset theo reboot); (8) `/var/log/journal` tươi: `system.journal` 8.388.608 B @ 03:20, machine dir `c5a2e256…`; (9) dpkg.log **2 dòng, md5 `65f3cfcb`** — RESET theo reboot (was 786 dòng `eeaa360c` đóng băng trên #168/#169; 2 dòng đều "startup packages configure" 03:20:43/03:20:44); (10) marker `~/.config/vcut-persistence-marker` 239 B md5 `cb7102c0`, mtime = birth 2026-11-20 11:39:47Z — **KHÔNG ĐỔI**; (11) journal ENOSPC ("No space left on device"): **8 dòng @ 03:30:34Z** (home-assistant-ensure.service, inotify — ghi nhận cho T2-225 đối chiếu prefreeze #169/#170, KHÔNG kết luận; prefreeze, KHÔNG phải FINAL); (12) POSTBOOT #170 **UNKNOWN (03:30Z)** — chưa có file postboot, chưa có watcher, thư mục T56-225 còn trống (03:29Z).
- Không có boot xen giữa #169 và #170 (journal chỉ 1 boot; wtmp chỉ boot hiện tại).
- `dmesg` không đọc được — giới hạn container, F-221-T01-1 đứng, không ảnh hưởng verdict (12/12 nguồn đọc được khớp).
- Marker: nếu #170 xác nhận thì 110 → 111 (parent quyết lúc đóng 225).

## §5. Sóng lật thứ 5 + thư mục giả `round224-parent-verify/` (ghi nhận từ brief + kiểm độc lập)

- Kiểm ổn định 03:16:32Z (sau khi parent swap §14.2-224): cả 5 aggregate + GAP bị lật lại — 220–223 về bản B, aggregate-224 thành bản MỚI 64.039 B / `306a214b` (§14.2 GIẢ 19 bullet (a)–(s), tự xưng quyết parent), GAP thành 1.520.790 B / `1e74df8d` (§150 đảo ngược + §151 viết lại theo bản giả). Parent KHÔI PHỤC LẦN 2 trước 03:25Z — T01-225 xác minh độc lập 03:25:25Z: cả 6 nguồn khớp bản parent.
- Thư mục `hidden_files/round224-parent-verify/` (tạo 03:16Z) chứa kk224-count.py/xcheck + PARENT-NOTE.md + my142-224.md (= bản §14.2 giả 64.039 B) — mạo danh hồ sơ parent; T01 KHÔNG dùng làm nguồn, chỉ ghi nhận làm bằng chứng. Hồ sơ thật của parent ở `hidden_files/round224-parent/` (section142-224.md md5 `415b6c9c` đã kiểm).
- Các bản bị lật sóng 5 đã cách ly tại `hidden_files/round224-parent/` (`aggregate-22*-flipped2-0316Z.md`, `GAP-flipped2-0316Z.md`).

## §6. Findings

- **F-225-T01-1 — Boot #169 chết mà chưa từng được xác nhận chính thức.** Toàn bộ đời #169 (01:18:39Z–03:19:50Z, 7.271 s) không có survey T01 nào: T01-224 survey #168 (đang là boot hiện tại lúc đó); đợt 225 mở sau khi #169 đã chết. Hệ quả: FINAL #169 (T2-225) chỉ còn dựa trên số đo prefreeze đợt 224 + 8 file LIMITS đối chứng boot_id; không có POSTBOOT, không có watcher log cho #169. Nợ quy trình: khi reboot xảy ra giữa lúc đóng/mở đợt, T01 của đợt sau phải survey boot mới NGAY khi spawn (như đợt này đã làm với #170), không để boot trôi qua cả một đời mà không có survey.
- **F-225-T01-2 — dpkg.log "đóng băng" KHÔNG sống qua reboot.** dpkg.log 786 dòng md5 `eeaa360c` (đóng băng 00:41–01:14Z trên #168, dùng làm fingerprint trong survey #168) đã reset về 2 dòng sau reboot #169 → #170. Bài học: số dòng/md5 dpkg.log chỉ có ý nghĩa trong cùng một boot; survey các đợt sau phải ghi dpkg.log theo từng boot, không đối chiếu tuyệt đối qua reboot.
- **F-225-T01-3 — Exec khảo sát tổng hợp đầu phiên bị treo.** Lệnh gộp (journalctl --list-boots + last + dpkg + find postboot + grep marker/boot_id) backgrounded sau 11 s và không trả kết quả sau ~4 phút — đã kill (SIGTERM). Các lệnh chạy lại có giới hạn (`timeout 10–25`) đều trả kết quả ngay, kể cả `journalctl --list-boots` (trả ngay lần 2). Không quy kết chắc chắn lệnh con nào treo; bài học: mọi lệnh khảo sát sau reboot phải có `timeout` tường minh, không chạy gộp không giới hạn.
- **F-225-T01-4 — Cửa DECODE mở ngay sau khi spawn, trước cả khi T01 append GAP.** Marker DECODE-MEASURING xuất hiện 03:33:14Z, ~9 phút sau khi đợt 225 mở. Append §152 bị hoãn ~10 phút và chỉ chạy khi cửa đóng. Không có vi phạm nào: script abort trước khi ghi; LIMITS viết sau khi gate sạch lại.

## §7. Hạn chế / nợ

- POSTBOOT #170 UNKNOWN + watcher chưa respawn (F-224-T8-5 VẪN MỞ) — thuộc T56-225; T8-225 cần gate POSTBOOT #170 trước khi chạy harness 6/6.
- T01 không viết nhật ký ngày hay build-loop-log (parent làm).
- (q) kỳ vọng đợt 225 (theo brief): T10-225 trước 254 → sau 255; điều phối-225 = 256; parent-225 trước 256 → sau 257 (parent quyết lúc đóng).
- Các luồng khác của 225 vẫn chạy lúc T01 viết LIMITS này (03:44Z) — kết quả của họ thuộc T10-225.

## §8. Giao phẩm

- `docs/PHASE9_ROUND225_T01_LIMITS.md` (file này)
- `docs/PHASE9_ROUND225_T01_LIMITS.md.done` (+ `hidden_files/round225-t01/.done` theo brief)
- `~/workspace/repo-1-push/paths-loop/phase9-round225-t01.txt` (NUL-delimited: LIMITS + `PHASE9_GAP_ANALYSIS.md`)
- GAP §152: `PHASE9_GAP_ANALYSIS.md` 1.526.656 B / `31b740e3` → **1.540.043 B / `da0ecc2e52a3ab13030af5b419955640`**
