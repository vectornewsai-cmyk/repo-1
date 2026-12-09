# T01-227 — Survey boot #172 + GAP §154

## §0. Verdict luồng

**HOÀN THÀNH** — GAP §154 đã append (08:39:40Z); boot #172 survey 11/12 nguồn khớp + POSTBOOT #172 CHƯA TỒN TẠI (nợ T56-227); đề xuất: chờ POSTBOOT #172 PASS rồi parent quyết marker 112 → 113 lúc đóng 227. Cờ nộp ~08:45Z, trước hạn cờ ~11:00Z, trong hạn cứng 11:35:51Z.

Đợt 227: Editing Core — Audio Mixer, đợt thứ 37 theo hướng mới; mở lượt cron 15:35 +07 01/12/2026 (run 240), boot #172.

## §1. Nguồn đã xác minh — 7 nguồn khớp md5 (kiểm 08:37Z trước append; kiểm lại 08:39Z ngay trước append — ổn định)

| Nguồn | Size | md5 (đầu) | Ghi chú |
|---|---|---|---|
| `docs/PHASE9_ROUND220_LIMITS.md` (bản parent) | 42.230 B | `708fef18…` | §14.2-220, 18 bullet (a)–(r) |
| `docs/PHASE9_ROUND221_LIMITS.md` (bản parent) | 51.576 B | `0258e7a2…` | §14.2-221, 19 bullet (a)–(s) |
| `docs/PHASE9_ROUND222_LIMITS.md` (bản parent) | 43.004 B | `7044a2ed…` | §14.2-222, 18 bullet (a)–(r), đợt sạch thứ 18 |
| `docs/PHASE9_ROUND223_LIMITS.md` (bản parent) | 58.225 B | `82964e95…` | §14.2-223, 19 bullet (a)–(s) |
| `docs/PHASE9_ROUND224_LIMITS.md` (bản parent) | 64.039 B | `306a214b…` | §14.2-224, 19 bullet (a)–(s) |
| `docs/PHASE9_ROUND225_LIMITS.md` (bản parent) | 46.629 B | `bc290ee2…` | §14.2-225, 19 bullet (a)–(s) |
| `docs/PHASE9_ROUND226_LIMITS.md` (bản parent) | 54.459 B | `0af70ac3…` | §14.2-226, 19 bullet (a)–(s) — NGUỒN QUYẾT của §154 |
| `PHASE9_GAP_ANALYSIS.md` (pre-§154) | 1.534.003 B | `46838cd5…` | §153, 2.903 dòng (splitlines) = 2.904 theo cách đếm split("\n") của parent |

KHÔNG dùng: baseline trong §1 của T01-226 LIMITS (agg-225 43.837 B / `2daf2cdb`, GAP 1.540.043 B / `da0ecc2e`) — đó là baseline đảo ngược của sóng 6/7, đã bị parent thay bằng §153 đã sửa; nguồn quyết đợt này là baseline parent theo brief + log điều phối (build-loop-log dòng 10847), đã xác minh trên đĩa. KHÔNG dùng MEMORY.md / AGENTS.md làm nguồn quyết. KHÔNG dùng `hidden_files/round225-parent-verify/` (thư mục giả mạo parent, tạo 05:59Z trong sóng 7).

## §2. GAP §154 — append (08:39:40Z)

- Nháp `hidden_files/round227-t01/section154.md`: 7.231 B / md5 `dc029479…` — viết theo §14.2-226 bản parent (0af70ac3), 5 bullet theo đúng mẫu §153.
- Script `hidden_files/round227-t01/append154.py`: 3.441 B / md5 `bb525f66…` — gates assert (không W1-ACTIVE / DECODE-MEASURING trên 4 paths + GAP pre-state 1.534.003 B / `46838cd5c9882a98212f93c5a33797aa` / 2.903 dòng + dòng cuối là bullet "LEO THANG MỚI — WORKER ĐÓNG SỔ THAY PARENT" giao đợt 226 + chưa có §154) + đối chiếu 15 điểm quyết parent trong section + chặn 4 nội dung bị bác ("74 → 75", "CHƯA NGÃ NGŨ", "đợt sạch thứ 20", "parent-226 = 260"); assert khớp, không sửa script.
- Kết quả append: PRE 1.534.003 B / `46838cd5c9882a98212f93c5a33797aa` / 2.903 dòng (2.904 split-newline) → **POST 1.541.235 B / md5 `79c8fa637b909c65e5024868fd42c086` / 2.911 dòng (2.912 split-newline)**; §154 ở dòng 2905; §153 ở dòng 2896; tổng 87 header §. Kiểm post-append: size đúng 1.534.003 + 1 + 7.231 = 1.541.235; section nằm cuối file; không có §155; **chỉ append, KHÔNG sửa § nào trước đó**. Kiểm lại 08:40Z: GAP ổn định 1.541.235 B / `79c8fa63…`.

## §3. Nội dung §154 đối chiếu §14.2-226 bản parent — KHỚP từng điểm đã kiểm

§154 tóm tắt đúng §14.2-226 (0af70ac3): đợt 226 = **13/65/65/64** (batch/entry/đường dẫn/file mới); lũy kế 111–226 = **1.235/2.712/2.315/2.112**; chờ push 204–226 = **298/784/731/705**; tổng 1–226 = **1.883/8.582/5.095/5.095**; (q) parent-226 = **263** (T10-226 260→261; điều phối 262; parent 262→263); (b) (m) FINAL #170 = 1 MARGINAL, n **84/98**; (c) ENOSPC **73 → 74** (KHÔNG phải 74 → 75 của §14.1/T10); (d) CA #56 KHÔNG TÍNH, họ **49**; (e) OUTAGE l2f duy nhất, **ngưỡng 1.600 s TÁI KHẲNG ĐỊNH** (KHÔNG phải "chưa ngã ngũ"), slot-lành 6 → 7; (f) D-sàn12 **GIỮ sàn 12 s**; (g) F-226-P2-1 chấp nhận rerun pass b; (h) tone 1/56 vượt, chuỗi 0/56 DỪNG ở 5; (i) W1 F-226-T4-1/F-226-P4-5 **VI PHẠM**, chuỗi **2 → 0**; (k) F-226-T56-1 **KHÔNG vi phạm**, **chuỗi DECODE riêng GIỮ 5**; (o) boot #171 **ĐÃ XÁC NHẬN (marker 111 → 112)**, #172 MỚI; (p) replay #170 = REPAIR (chính thức), E-247 VẪN MỞ, B2 #37 = **405** spike; (r) **đợt 226 KHÔNG sạch** (bị điền sẵn #32), **tổng điền sẵn 31 → 32**, đợt sạch **GIỮ 18**. **KHÔNG theo §14.1 của T10 ở các điểm parent đã đính chính** (xem (c)/(e)/(q)/(r) trên).

## §4. Survey boot #172 — 11/12 nguồn khớp + 1 chưa tồn tại

Survey 08:37–08:40Z — mọi giá trị khớp boot #172:

- **#172 LÀ BOOT HIỆN TẠI.** btime **1796109936** = 07:25:36Z 01/12/2026; boot_id **`11d65114-e662-4d31-9e15-8bab439d8480`**; `uptime -s` = 2026-12-01 07:25:36 CHÍNH XÁC; `who -b` Dec 1 07:25; `/proc/uptime` 4.366,91 s @ 08:38:23Z → boot_est = btime +0,09 s; `/proc/1` start 1796109949 = 07:25:49Z (+13 s).
- **#171 chết ~07:25:36Z, sống 7.295 s = 2h01m35s** (btime 1796102641 → 1796109936, theo btime là chuẩn — khớp (o)-226). Reboot GIỮA harness T8-226 (07:25:36Z), không POSTBOOT #172 lúc đó.
- (1) boot_id `11d65114-…` (cả `/proc/sys/kernel/random/boot_id` lẫn journal idx 0); (2) `/proc/stat` btime **1796109936**; (3) `/proc/uptime` 4.366,91 s @ 08:38:23Z → boot_est = btime +0,09 s; (4) `uptime -s` 2026-12-01 07:25:36 CHÍNH XÁC; (5) `who -b` Dec 1 07:25; (6) journal idx 0 DUY NHẤT, first entry 07:25:49 = btime +13 s (mẫu #168/#170/#171: +19/+19/+18 s — journal khởi động sớm hơn 5–6 s ở boot này), last entry 08:37:12 @ lúc kiểm; (7) `last`: 1 entry reboot 07:25 still running; wtmp begins 07:25:49 — file wtmp TƯƠI (384 B, reset theo reboot); (8) `/var/log/journal` tươi: `system.journal` 8.388.608 B @ 08:37:12, machine dir `3aabee1e053143adaed78ec3b496688c`; (9) dpkg.log **1.519 dòng, md5 `ddde626d`** — RESET theo reboot (dòng đầu 07:26:22 "startup packages configure"), xem F-227-T01-1; (10) marker `~/.config/vcut-persistence-marker` 239 B md5 `cb7102c0`, birth = mtime = 2026-11-20 11:39:47Z — **KHÔNG ĐỔI**; (11) journal ENOSPC ("No space left on device"): **33 dòng kể từ 07:27:27** (dòng đầu = btime +111 s), **TẤT CẢ home-assistant-ensure.service** (ghi nhận cho T2-227 đối chiếu prefreeze #172, xem F-227-T01-2); (12) POSTBOOT #172 **CHƯA TỒN TẠI** lúc survey (08:38–08:40Z) — T56-227 chưa có file nào (chỉ có thư mục round227-p1/p2/p4); nợ (o)-226, xem F-227-T01-3.
- Không có boot xen giữa #171 và #172 (journal chỉ 1 boot; wtmp chỉ boot hiện tại).
- `dmesg` không đọc được — giới hạn container, F-221-T01-1 đứng, không ảnh hưởng verdict (11/12 nguồn đọc được khớp + 1 chưa tồn tại).

## §5. Phát hiện mới

- **F-227-T01-1 — dpkg.log reset ở #172 rồi tăng nhanh lên 1.519 dòng trước 08:38Z.** Dòng đầu 07:26:22 "startup packages configure" (reset theo reboot, cùng mẫu #170/#171); apt chạy 07:26–07:38 (vd libc-bin 07:38:44) — có hoạt động apt trong lúc đợt 227 mở (không phải do T01; T01 chỉ đọc). Không kết luận ai chạy; ghi nhận cho T2/T56 đối chiếu. Cùng mẫu #171 lúc survey T01-226 (1.506 dòng @ 06:07Z).
- **F-227-T01-2 — ENOSPC journal 33 dòng từ đầu #172, 100% home-assistant-ensure.service (inotify).** Dòng đầu 07:27:27 (+111 s sau btime), vẫn tiếp diễn tới 08:38:15 lúc kiểm. Ghi nhận cho T2-227 đối chiếu prefreeze #172; KHÔNG kết luận FINAL.
- **F-227-T01-3 — POSTBOOT #172 CHƯA TỒN TẠI lúc survey (08:38–08:40Z).** Nợ (o)-226 (T56-227: survey #172 + respawn watcher + POSTBOOT #172 ngay đầu đợt) chưa hoàn thành lúc T01 đóng cờ. Marker cho #172 (112 → 113) CHƯA đề xuất được — chờ POSTBOOT #172 PASS; parent quyết lúc đóng 227. T8-227 chạy lại harness 6/6 trên #172 sau POSTBOOT theo (s)-226.

## §6. Đề xuất + bàn giao T10

- **Đề xuất: CHƯA XÁC NHẬN boot #172** — chờ POSTBOOT #172 (T56-227). Khi POSTBOOT PASS, đề xuất xác nhận #172 (marker 112 → 113); parent quyết lúc đóng 227. Bằng chứng hiện tại: survey 11/12 khớp (08:37–08:40Z) + #171 đã xác nhận (marker 111 → 112, theo (o)-226).
- **(q) kỳ vọng (theo brief + log điều phối): T10-227 trước 263 → sau 264; điều phối-227 = 265; parent-227 trước 265 → sau 266** — parent quyết lúc đóng (KHÔNG dùng "257→258/259/259→260" của T10-226 — SAI −3).
- Bàn giao: chờ push 204–226 = **298/784/731/705**. **KHÔNG PUSH.**

## §7. Files + md5 (kiểm 08:40–08:45Z)

- `docs/PHASE9_ROUND227_T01_LIMITS.md` — file này (md5 ghi trong báo cáo cuối của T01; không tự ghi md5 trong chính file để tránh vòng tự tham chiếu).
- `docs/PHASE9_ROUND227_T01_LIMITS.md.done` — 0 B (theo brief).
- Bản sao nháp + script tại `hidden_files/round227-t01/` (section154.md 7.231 B / `dc029479…`; append154.py 3.441 B / `bb525f66…`).
- `PHASE9_GAP_ANALYSIS.md` sau §154: **1.541.235 B / md5 `79c8fa637b909c65e5024868fd42c086` / 2.911 dòng** (2.912 split-newline).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round227-t01.txt` (NUL-delimited, 3 entry: GAP + LIMITS + .done).
