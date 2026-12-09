# T01-244 — KHẢO SÁT BOOT #198 + #197 + GAP §171

**Đợt 244** (đợt thứ 52 thực chạy theo hướng mới; đợt 238 + 239 MẤT LƯỢT, 0 file trên đĩa). Mở lượt cron 18:35 +07 06/12/2026 (11:35:51Z 06/12).
**HẠN CỜ ~14:00Z 06/12/2026; HẠN CỨNG 14:35:51Z 06/12/2026 (21:35:51 +07).** Nộp cờ 11:43Z — §171 ĐÃ append (xem §6): §14.2-243 bản parent CÓ trên đĩa lúc làm việc (aggregate-243 85.132 B / `02c93467`, 279 dòng, 17 bullet (a)–(q), ĐỢT SẠCH #27, (q) parent-243 = 21).
Nền lúc mở lượt: aggregate-242 `2309d2f8` (90.376 B, 304 dòng; §14.2 bản parent, 17 bullet, **ĐỢT SẠCH #26**, tổng điền sẵn GIỮ 38, (q) parent-242 = 19); agg-243 `02c93467` (85.132 B, 279 dòng; §14.2 bản parent, 17 bullet, **ĐỢT SẠCH #27**, tổng điền sẵn GIỮ 38, (q) parent-243 = 21); agg-241 `30bba8a5` (73.372 B, 317 dòng; ĐỢT SẠCH #25, (q) parent-241 = 17); agg-240 `f22e49f2` (85.735 B, 325 dòng, ĐỢT SẠCH #24, (q) parent-240 = 15); agg-237 `53e243bd` (98.487 B, 811 dòng, ĐỢT SẠCH #23, (q) parent-237 = 13); agg-236 `414df610`; agg-235 `bb7c312c`; agg-234 `006b7c5d`; GAP `7163d96c` (1.771.587 B, 3.131 dòng, tới §170) — tất cả đã xác minh trực tiếp trước khi làm việc (xem §8).

## §1. Survey boot #198 — 12/12 nguồn KHỚP

Boot hiện tại là **#198**: btime **1796556807 = 2026-12-06 11:33:27Z**, boot_id **`3ac284a3-a50b-412c-aae5-e94f10386b2b`** — khớp brief parent. Reboot #197→#198 lúc 11:33:27Z, không lên kế hoạch, lần thứ 17 liên tiếp (xem §3); xảy ra ~2m24s TRƯỚC khi đợt 244 mở 11:35:51Z. Đợt 244 mở trên #198 đã sống ~2m24s lúc mở — KHÔNG có reboot mới trong đợt 244 tính đến lúc nộp cờ (xem §3).

| # | Nguồn | Giá trị quan sát (lúc đo 11:38:44–11:39:02Z) | Khớp |
|---|---|---|---|
| 1 | `/proc/stat` btime | `btime 1796556807` | ✓ = 11:33:27Z |
| 2 | `/proc/sys/kernel/random/boot_id` | `3ac284a3-a50b-412c-aae5-e94f10386b2b` | ✓ |
| 3 | `uptime -s` | `2026-12-06 11:33:27` | ✓ = btime |
| 4 | `who -b` | `system boot Dec 6 11:33` | ✓ (làm tròn phút) |
| 5 | `journalctl --list-boots` | chỉ idx 0 = boot hiện tại, first entry 11:33:44 UTC | ✓ |
| 6 | `/proc/uptime` | 329,23 s lúc epoch 1796557136,434 → tính ngược 11:33:27,2Z | ✓ (lệch ≤0,23 s, trong độ bất định đọc) |
| 7 | `stat /proc/1` | `2026-12-06 11:33:44.001199836 +0000` | ✓ (+17,00 s: kernel init) |
| 8 | `/proc/1/stat` starttime | 1679 ticks = 16,79 s sau boot → 11:33:43,79Z | ✓ khớp nguồn 7 (lệch 0,21 s — xem §9) |
| 9 | `systemd-analyze` | userspace 1,709 s; default.target sau 101 ms | ✓ (nhất quán với PID1 11:33:44Z) |
| 10 | `last reboot` | `reboot system boot 7.0.0-44-generic Sun Dec 6 11:33 still running` | ✓ |
| 11 | `/var/log/wtmp` | `wtmp begins Sun Dec 6 11:33:44 2026` | ✓ |
| 12 | journal entry sớm nhất | `2026-12-06T11:33:44+00:00 systemd-journald: Journal started` | ✓ |

Cross-check thêm: `uname -a` = kernel `7.0.0-44-generic` — khớp dòng `last reboot` (nguồn 10). **dmesg: KHÔNG CÓ OUTPUT** (`read kernel buffer failed: Operation not permitted` — hạn chế quyền trong VM); không tính là nguồn khớp/không khớp, chỉ ghi nhận thiếu.

**Kết luận §1: boot #198 XÁC NHẬN 12/12 nguồn khớp, 0 mâu thuẫn.** Thời gian sống lúc đo 11:38:44Z ≈ 317 s (~5m17s); lúc mở đợt 244 (11:35:51Z) ≈ 144 s (~2m24s); lúc nộp cờ ~11:44Z ≈ ~680 s (~11m).

## §2. Cell-health #198 — CELL KHỎE (THỨ BA LIÊN TIẾP, SAU #194, #195) — provisioning NHANH

Selfcheck cùng thủ tục T8-240/T01-241/T01-242/T01-243 (script `selfcheck-postboot-244t01.sh`, thích ứng từ bản 243 bằng sed 243→244, chạy 11:39:02Z; file `smoke/selfcheck-postboot-244t01-boot3ac284a3.txt`, 928 B / `4ee66d69`):

- **lib 6/6 CÓ** (libgstreamer, libEGL, libavif, libdw, libevdev, libevent-2.1.so.7) — y hệt #194/#195.
- **GST hệ thống ĐẦY ĐỦ:** gst-inspect-1.0 CÓ (**1.624** plugin liệt kê), plugin dir **269 .so**, libgst\* 79, libgstreamer-1.0.so.0 CÓ — y hệt #194/#195.
- **gst-plugin-scanner VẪN VANG** — điểm thiếu DUY NHẤT còn lại của cell khỏe (như #194/#195).
- **dpkg.log 1.519 dòng** — y hệt #194/#195 (cùng số dòng; xem dưới về cửa cài).
- **apt cache 175 .deb, lists 39** (vs 37 trên #195 — xem §9: 36 file package + auxfiles/lock/partial; +2 là entry nhất thời lúc đo, không phải khác tập provisioning).
- **RAM:** total 7.934 MB, avail 2.144 MB lúc đo; **Balloon 4.412.436 kB** (11:39:02Z — dưới CEIL 6.443.824 kB).
- `journalctl -k`: không entry; dmesg bị chặn quyền (như mọi boot).
- Debroot CÒN NGUYÊN (`~/workspace/tmp-q6r3-debroot` — ls thấy etc/usr/var) + Playwright browsers còn nguyên (`~/.cache/ms-playwright/`: chromium-1254, webkit-2388, firefox-1572, ffmpeg) — kiểm trực tiếp lượt này 11:42:42Z.

**Provisioning #198 NHANH — bằng chứng trực tiếp từ dpkg.log + `/var/log/apt/history.log` (cả hai đều reset theo boot — chỉ còn entry #198):** log bắt đầu **11:35:40Z** (boot+2m13s) với `startup packages configure` (2 dòng configure 11:35:40–11:35:41Z); **burst unpack/install 11:36:18–11:38:15Z** (boot+2m51s–+4m48s): `startup archives unpack` 11:36:18Z, **220 gói `status installed` trong cửa 11:36–11:38Z**, libwebkitgtk-6.0-4 cài 11:38:15Z (dòng cuối log). history.log: Start-Date 11:36:18–11:38:14Z, apt-get os-intent replay (xfonts-scalable, gstreamer1.0-tools, libjavascriptcoregtk-6.0-1, libwebkitgtk-6.0-4 2.52.6-0ubuntu0.24.04.2) — cùng cơ chế host os-intent replay như #194/#195. Tức provisioning THỰC chạy 11:36:18–11:38:15Z — NHANH HƠN NHIỀU so với #195 (burst boot+14–17 phút) và ngang #194 (cài boot+1–7 phút).

**Selfcheck 11:39:02Z chạy SAU khi provisioning xong (11:38:15Z)** — không còn rủi ro đọc sớm (bài học F-242-T8-14 đã áp dụng: đo sau khi burst kết thúc).

**Hệ quả cho T8-244:** #198 là cell khỏe thứ ba liên tiếp (#194, #195, #198 — #196, #197 xen giữa chưa/không survey) — O8 trên #198 KHÔNG cần debroot; tương quan cell↔O8 theo (g)-243: trần FAIL 3/3 (#187/#192/#193) vs khỏe PASS 2/2 (#189/#195) — O8-244 trên #198 sẽ kiểm chứng tiếp (nếu PASS thì khỏe thành 3/3).

## §3. Chuỗi reboot không lên kế hoạch — lần thứ 17 (reboot #197→#198 ngay trước đợt mở)

Chuỗi đếm theo các (g) đã chốt trên đĩa (nối tiếp bảng T01-243 §3):

| Reboot | Mốc | Ghi trong |
|---|---|---|
| #194→#195 lúc 03:36:19Z 06/12 (GIỮA đợt 242) | **lần thứ 14** | (g)-242 |
| #195→#196 lúc 05:49:08Z 06/12 (GIỮA đợt 243) | **lần thứ 15** | (g)-243 |
| #196→#197 lúc 08:06:39Z 06/12 (TRONG LÚC T10-243 ĐÓNG) | **lần thứ 16** | (g)-243; (n)(14)-243 |
| **#197→#198 lúc 11:33:27Z 06/12 (~2m24s TRƯỚC khi đợt 244 mở 11:35:51Z)** | **lần thứ 17** | survey lượt này (§1) |

#197 sống 12.408 s (1796556807 − 1796544399 = 12.408; 08:06:39Z → 11:33:27Z — 3h26m48s, boot sống lâu nhất kể từ #189 với 14.940 s). #196 sống 8.251 s (theo (g)-243). Reboot #197→#198 KHÔNG giết daemon nào của vòng lặp đang chạy (daemon T9-243 pid 3485/3486/3487 + watcher-243 pid 5091 đã chết cùng reboot 08:06:39Z; T9-244/T56-244 chưa khởi động — đợt vừa mở). Bằng chứng đã flush về cây goals còn nguyên (script đếm của parent `rr243-*` + bản nháp `my142-243-parent.md` + log T9/T56 đợt 243 đều còn trên đĩa).

**KHÔNG có reboot mới trong đợt 244 tính đến lúc nộp cờ:** đợt 244 mở 11:35:51Z trên #198 (đã sống ~2m24s lúc mở); `last reboot` chỉ còn 1 dòng `#198 still running`; `journalctl --list-boots` chỉ idx 0 = #198.

**Kết luận §3: chuỗi reboot không lên kế hoạch LÊN lần thứ 17.** Nếu có reboot trong đợt 244 sau lúc nộp cờ này, T10-244/T01-245 ghi nhận.

## §4. Survey #197 — KHÔNG ĐỦ DỮ KIỆN (không survey 12/12 được)

**#197 KHÔNG survey được 12/12 — ghi rõ "không đủ dữ kiện", KHÔNG đoán, KHÔNG cộng marker.**

**Cái còn (3/12 nguồn, GIÁN TIẾP qua T10-243 — T01-244 không đo trực tiếp):**
- btime **1796544399 = 2026-12-06 08:06:39Z** — T10-243 xác minh trực tiếp lúc 08:16Z (theo §14.2-243 (n)(14)).
- boot_id **`dfaf90ba-1662-48b6-b0e8-c8d5016079bf`** — cùng lần xác minh trên.
- `uptime -s` 08:06:39Z — cùng lần xác minh trên.
- Tuổi thọ suy ra: 12.408 s (1796556807 − 1796544399; 08:06:39Z → 11:33:27Z) — phép trừ trên btime đã xác minh, không phải đo mới.

**Cái đã mất (không còn trên đĩa sau reboot #197→#198):**
- journal volatile: `journalctl --list-boots` chỉ còn idx 0 = #198; journal #197 đã mất cùng reboot.
- wtmp: chỉ còn 1 dòng `#198 still running`; `wtmp begins Sun Dec 6 11:33:44 2026`.
- dpkg.log: reset theo boot — nay là log #198 (1.519 dòng, bắt đầu 11:35:40Z); log #197 đã mất.
- `/var/log/apt/history.log`: reset theo boot — chỉ còn Start-Date 11:36:18–11:38:14Z (#198); không còn entry nào trong cửa sổ #197 (08:06–11:33Z).
- Không có selfcheck / đếm lib / đếm GST / đếm apt nào cho #197 trên đĩa (chỉ `dfaf90ba` xuất hiện trong bản nháp `my142-243-parent.md` của parent — đó là ghi chép đóng đợt, không phải đo cell-health).

**Tàn dư duy nhất có mốc giờ trong cửa sổ #197 — TẤT CẢ đều là #196-era, KHÔNG phải #197:**
- T9 `ram-sampler.log` (round243-t9): mẫu cuối wall **08:07:12Z**, boot **`a8b69959-304b-442b-954c-d167b9ed5c90` = #196** (T8-243 xác minh: boot_id #196 = a8b69959…, btime 1796536148). Wall 08:07:12Z = true ~08:06:39Z (đồng hồ tường nhanh ~33 s — xem §9) — tức mẫu ghi ĐÚNG lúc reboot; sampler chết cùng reboot, KHÔNG BAO GIỜ lấy mẫu trên #197.
- T56 `replay-watch-243.log`: poll cuối wall **08:06:52Z** (= true ~08:06:19Z, trước reboot), boot a8b69959 (#196), dpkg_lines=2, gst_sys=0, cache=0, lists=3 — chữ ký CELL TRẦN của #196, không phải của #197.
- Các file ghi trong cửa sổ #197 (08:06:39–11:33:27Z) ở goal hidden_files là script đếm của T10-243 (`round243-t10-verify/qq243-*`, ~08:14–08:24Z) + script/bản nháp của parent (`round243-parent-verify/rr243-*`, `my142-243-parent.md`, 08:26–08:43Z) — chúng chứng minh CÓ hoạt động TRÊN #197 (T10 đóng + parent đóng chạy trên #197), KHÔNG chứng minh cell-health của #197.

**Kết luận §4: cell-health #197 là KHÔNG BIẾT (unknown) — không có bằng chứng nào cho khỏe hay trần.** #197 KHÔNG được cộng vào marker (xem §5). Các verdict thuộc về #197 vẫn làm được từ hồ sơ đóng băng, không cần boot sống: (m) #197 THÔ → T2-244; Replay #197 → T5-244; POSTBOOT #197 → T56-244 (theo (m)-243).

## §5. Marker — đề xuất 132 → 133 (chỉ +#198; parent quyết ở §14.2-244)

Marker hiện tại: **132** (chốt ở (g)-243: 131 → 132 — parent CHẤP NHẬN đề xuất của T01-243, chỉ +#195).
**Đề xuất của đợt 244 — 132 → 133 (ghi nhận, KHÔNG tự phán).** Lập luận:
- #198 đã khảo sát 12/12 nguồn khớp trực tiếp trong lượt này (§1) → +1.
- #196 KHÔNG cộng — chưa survey 12/12 (chỉ bằng chứng đóng băng một phần: selfcheck T8 ×2 trần, dpkg.log 2 dòng, apt 0/3, cache 0 — đủ để (g)-243 kết luận CELL TRẦN THẬT, nhưng không phải survey 12/12 của T01; theo đúng brief "chỉ cộng boot nào đã survey 12/12 khớp").
- #197 KHÔNG cộng — không đủ dữ kiện (§4: chỉ 3/12 nguồn, gián tiếp qua T10-243).
- #194 đã tính ở (g)-242, #195 đã tính ở (g)-243 — KHÔNG tính lại.
- **#189/#190 giữ làm khoảng trống đã biết** (chưa bao giờ được tính; #189 chưa survey 12/12, #190 tái dựng mỏng — xem §10). **Parent quyết lúc đóng 244 (132 → 133 hay giữ 132).**

## §6. GAP §171 — ĐÃ APPEND theo §14.2-243 bản parent THẬT

- GAP trước append: **1.771.587 B / `7163d96c`, 3.131 dòng, tới §170** (xác minh trực tiếp trước khi làm việc — xem §8).
- Append lúc ~11:42Z (gate CLEAR 11:41:30Z — xem §7): **+27.056 B / +18 dòng** → GAP nay **1.798.643 B / `dd0849bf`, 3.149 dòng, tới §171** (xác minh bằng md5 sau append).
- Nguồn duy nhất: **§14.2-243 bản parent THẬT** (aggregate-243 85.132 B / `02c93467`, 279 dòng, 17 bullet (a)–(q); parent đóng trong main chat lượt 15:25 +07 06/12) + số đếm ADOPTED của parent (q)-243. KHÔNG trích narrative giả; KHÔNG tự phán đợt sạch/pre-fill — mọi phán quyết trong §171 đều là của parent.
- Draft §171 nằm ở `hidden_files/round244-t01/gap171-draft.md` (27.056 B) — nội dung append khớp byte với draft (script `append-gap171.py` kiểm tra header + trailing newline trước khi ghi; md5 GAP sau append xác minh độc lập).

## §7. Gate log — 0 vi phạm

Kiểm gate (8 đường marker: `W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `hidden_files/round244-t01/W1-ACTIVE`, `hidden_files/round244-t01/DECODE-MEASURING`, `hidden_files/DECODE-MEASURING`, `DECODE-MEASURING` trong repo-1 + `hidden_files/W1-ACTIVE` + `hidden_files/DECODE-MEASURING` trong repo-1 + kiểm goal hidden_files) trước MỖI lần ghi:
- (1) 11:38:56Z — trước khi bắt đầu làm việc — CLEAR.
- (2) 11:41:30Z — trước khi append GAP §171 — CLEAR.
- (3) 11:42:42Z — trước khi ghi LIMITS này — CLEAR.
- (4) 11:43:14Z — trước khi ghi `.done` + paths file — CLEAR.

**T01-244: 0 lần ghi trong cửa W1/DECODE tính đến lúc nộp cờ. 0 vi phạm gate tự báo.**

## §8. Nền đã xác minh (kiểm trực tiếp trước khi làm việc)

| File | Size | md5 | Khớp brief |
|---|---|---|---|
| `docs/PHASE9_ROUND234_LIMITS.md` | 61.789 B | `006b7c5d…` | ✓ agg-234 bản parent |
| `docs/PHASE9_ROUND235_LIMITS.md` | 82.393 B | `bb7c312c…` | ✓ agg-235 bản parent |
| `docs/PHASE9_ROUND236_LIMITS.md` | 93.820 B | `414df610…` | ✓ agg-236 bản parent |
| `docs/PHASE9_ROUND237_LIMITS.md` | 98.487 B, 811 dòng | `53e243bd…` | ✓ agg-237 bản parent, 17 bullet (a)–(q), ĐỢT SẠCH #23 |
| `docs/PHASE9_ROUND240_LIMITS.md` | 85.735 B | `f22e49f2…` | ✓ agg-240 bản parent, 17 bullet (a)–(q), ĐỢT SẠCH #24 |
| `docs/PHASE9_ROUND241_LIMITS.md` | 73.372 B, 317 dòng | `30bba8a5…` | ✓ agg-241 bản parent, 17 bullet (a)–(q), ĐỢT SẠCH #25 |
| `docs/PHASE9_ROUND242_LIMITS.md` | 90.376 B, 304 dòng | `2309d2f8…` | ✓ agg-242 bản parent, 17 bullet (a)–(q), ĐỢT SẠCH #26 |
| `docs/PHASE9_ROUND243_LIMITS.md` | 85.132 B, 279 dòng | `02c93467…` | ✓ agg-243 bản parent, 17 bullet (a)–(q), ĐỢT SẠCH #27 |
| `PHASE9_GAP_ANALYSIS.md` (trước append) | 1.771.587 B, 3.131 dòng | `7163d96c…` | ✓ tới §170 |
| `PHASE9_GAP_ANALYSIS.md` (sau append §171) | 1.798.643 B, 3.149 dòng | `dd0849bf…` | ✓ tới §171 (đổi hợp lệ duy nhất trong lượt) |

§14.2-243 bản parent: CÓ trên đĩa (agg-243 85.132 B / `02c93467` — đã đọc trực tiếp §14.2 đầy đủ 17 bullet (a)–(q) trước khi append §171). Không phát hiện md5 nào lệch — KHÔNG dừng, KHÔNG khôi phục, KHÔNG dùng file/tài liệu lạ làm nền. 0 file đợt 238/239 trên đĩa (đợt mất lượt — giữ nguyên). Không có file `round-in-progress.md` (không có đợt main-chat đang chạy). Các thư mục luồng đợt 244 chưa xuất hiện lúc kiểm (chỉ có `round244-t01` của lượt này) — các luồng khác chưa bắt đầu hoặc đang spawn.

## §9. Ghi chú (không phải vi phạm)

- apt lists 39 vs 37 trên #195: đếm `ls /var/lib/apt/lists/ | wc -l` bao gồm cả entry không phải file package — lượt này: **36 file package** (azure noble/backports/security/updates 35 + cli.github.com 2 — đếm lại: backports 7 + security 9 + updates 9 + noble 9 + cli.github 2 = 36) + `auxfiles` + `lock` + `partial` = 39. Trên #195 (đo 05:43:25Z, ~1h50m sau provisioning) lock/partial đã dọn nên đếm 37 — **+2 là entry nhất thời lúc đo (apt vừa chạy xong 11:38:15Z), không phải khác tập provisioning**. Tập provisioning khớp #195: dpkg.log 1.519 dòng, 220 `status installed`, cache 175 .deb, libwebkitgtk-6.0-4 2.52.6.
- Journal chỉ giữ boot hiện tại (volatile, `/run/log/journal/…`, runtime journal) — không khảo sát được boot cũ từ journal; btime/boot_id/hồ sơ đóng băng vẫn đủ cho chuỗi reboot (§3) nhưng KHÔNG đủ cho survey 12/12 của #197 (§4).
- `dmesg` bị chặn quyền trong VM — không dùng được làm nguồn survey; 12 nguồn còn lại đã đủ.
- Đồng hồ tường chạy NHANH **~33 s** (đứng) — mọi so sánh mtime xuyên luồng mang độ bất định ±33 s; survey này dùng btime/boot_id (không phụ thuộc đồng hồ tường) nên không ảnh hưởng. Bằng chứng trực tiếp lượt này: mẫu sampler cuối của T9-243 mang nhãn wall 08:07:12Z nhưng vẫn boot #196 — đúng 33 s sau btime reboot 08:06:39Z (true), tức mẫu ghi đúng lúc reboot. Riêng nguồn 8 (§1): starttime 1679 ticks → 11:33:43,79Z, lệch 0,21 s so với `stat /proc/1` 11:33:44,00Z (đợt 243 lệch 0,48 s; đợt 242 lệch 0,77 s; đợt 241 lệch 0,31 s; đợt 240 lệch 0,85 s; đợt 237 lệch 0,51 s) — vẫn trong độ bất định đọc (hai sự kiện khác nhau: PID1 start vs thư mục /proc/1 được tạo), không phải mâu thuẫn. Riêng nguồn 7: PID1 ở +17,00 s sau btime (đợt 243: +16,75 s; đợt 242: +24,75 s; đợt 241: +17,72 s) — kernel init ngắn, nhất quán với userspace 1,709 s (đợt 243: 1,864 s; đợt 242: 2,820 s; đợt 241: 1,848 s).
- E-247: không có thông tin mới từ T01 (T9-244 theo dõi #197/#198; daemon T9-243 đã chết cùng reboot 08:06:39Z — T9-244 khởi động sampler mới, KHÔNG kill pid cũ vì đã chết, theo (m)-243).
- Cell khỏe #198 KHÔNG làm thay đổi chuẩn khảo sát boot (12/12 nguồn độc lập với stack media) — chỉ thay đổi kỳ vọng O8 (xem §2) và có thể thay đổi kết quả đo yên/kẹt (T4/T8-244 lưu ý khi so sánh với các đợt trên cell trần).
- Đợt 238 + 239 mất lượt: không có T01-238/T01-239, không có POSTBOOT #189/#190 trong đợt của chúng — nợ chuyển sang T56-244 (POSTBOOT #196) và T01-244 (survey #196/#197 — xem §4/§5).
- dpkg.log #198 (1.519 dòng) trùng số dòng với #194/#195 — cùng tập provisioning (220 `status installed` cả #195 lẫn #198; #194: 200 gói trong 7 phút đầu — chênh do cách đếm cửa, không phải mâu thuẫn); log bắt đầu gần như trống mỗi boot (chỉ 2 dòng configure tới 11:36:18Z) — provisioning NHANH lần này nên burst bắt đầu chỉ boot+2m51s.
- history.log và dpkg.log đều reset theo boot (chỉ còn entry #198) — không dùng được để tái dựng #197 (xem §4). `/var/log/apt/` trên #196 KHÔNG tồn tại (theo (g)-243) — cùng mẫu reset này.

## §10. Lưu ý cho T10-244 + parent

- **#189 CHƯA BAO GIỜ được survey 12/12** (T01-238 không tồn tại — đợt 238 mất lượt); #189 sống 14.940 s, btime 1796477142, boot_id `f81f02ed-…` (T10-237 xác minh trực tiếp). Marker có tính #189 sau này không — parent quyết (đề xuất 244 KHÔNG tính #189 — chỉ #198 là ứng viên mới).
- **#190: tái dựng MỎNG** (chỉ tiền tố boot_id, 0 bằng chứng đo — T01-240 §2); parent quyết ở 240 có tính #190 vào marker không (đề xuất T01-240: 127 → 129 tính #190, dự phòng 128 không tính — parent chọn 128, KHÔNG tính #190).
- **#196: CHƯA survey 12/12** (chỉ bằng chứng đóng băng một phần: selfcheck T8 ×2 trần, dpkg.log 2 dòng, apt 0/3, cache 0 — đủ để (g)-243 kết luận CELL TRẦN THẬT, nhưng không phải survey 12/12 của T01); đề xuất 244 KHÔNG tính #196 — parent quyết ở §14.2-244.
- **#197: KHÔNG ĐỦ DỮ KIỆN** (xem §4); đề xuất 244 KHÔNG tính #197 — parent quyết ở §14.2-244.
- **(m) #196 FINAL + ENOSPC #196 FINAL → T2-244; Replay #196 + pin #196/#197 FINAL → T5-244/T9-244; POSTBOOT #196 → T56-244; (m) #197 THÔ → T2-244; Replay #197 → T5-244; POSTBOOT #197 → T56-244; yên #109 → T4-244; N2a lần thứ 46 → P4-244; CA #75 = run 73f196fd → T7-244; playFalse guard bundle driver test → P3/P4-244; tone chuỗi 1 → P2-244; tree-md5.txt → 7de56451 (T4-244 cập nhật); (A) GIỮ lệ đứng; F-227-P2-2 ĐÃ ĐÓNG ở (k)-243.**
- **GAP §171 ĐÃ APPEND** (xem §6) — T10-244 dùng GAP sau append (1.798.643 B / `dd0849bf`, 3.149 dòng, tới §171).
- **Cell khỏe #198:** T8-244 chạy O8/harness trên #198 KHÔNG cần debroot; tương quan cell↔O8 nay là trần FAIL 3/3 vs khỏe PASS 2/2 — nếu O8 WebKit PASS lần nữa trên #198 thì khỏe thành 3/3 (xem §2).

## §11. Tóm tắt nộp cờ + cập nhật gate

- Boot #198: 12/12 nguồn khớp (btime 1796556807 = 11:33:27Z, boot_id `3ac284a3-…`); sống ~317 s lúc đo; KHÔNG reboot mới trong đợt 244; chuỗi reboot lên lần thứ 17.
- Cell #198: **KHỎE — thứ ba liên tiếp sau #194/#195** (lib 6/6 CÓ, GST 1.624 plugin / 269 .so, dpkg.log 1.519 dòng, apt 175/39; provisioning NHANH burst 11:36:18–11:38:15Z — selfcheck 11:39:02Z sau burst, không rủi ro đọc sớm; chỉ gst-plugin-scanner còn VANG; khớp chính xác số đo #194/#195).
- Boot #197: **KHÔNG ĐỦ DỮ KIỆN** (chỉ btime/boot_id/uptime qua T10-243; journal/wtmp/dpkg/history đã mất theo reboot; không mẫu sampler/poll nào trên #197 — tàn dư cuối cùng đều là #196-era) — KHÔNG cộng marker.
- Marker đề xuất: **132 → 133** (chỉ +#198; #196 chưa survey 12/12, #197 không đủ dữ kiện, #189/#190 giữ làm khoảng trống đã biết).
- GAP: **§171 ĐÃ APPEND** (theo §14.2-243 bản parent THẬT); GAP nay **1.798.643 B / `dd0849bf`**, 3.149 dòng, tới §171.
- Gate: (1) 11:38:56Z CLEAR; (2) 11:41:30Z CLEAR; (3) 11:42:42Z CLEAR; (4) 11:43:14Z CLEAR; (5) 11:43:21Z CLEAR (trước khi sửa 3 mốc giờ nộp cờ trong file này — xem ghi chú dưới). **T01-244: 0 lần ghi trong cửa W1/DECODE. 0 vi phạm gate tự báo.**
- Ghi chú đính chính giờ nộp cờ (tự phát hiện, KHÔNG giấu): file này viết lần đầu ~11:43:10Z (22.924 B / `da3a318f…`) với header ghi "Nộp cờ ~11:44Z" — SAI ~1 phút (ước trước giờ ghi `.done`); `.done` ghi lần đầu 11:43:15Z. Đã sửa 3 mốc giờ (header → 11:43Z; §7 (4) → 11:43:14Z; §11 gate (4)/(5)) lúc ~11:43Z sau gate check (5) CLEAR, rồi ghi lại `.done` 0 B sau lần sửa để cờ phản ánh đúng file cuối. Nội dung khác KHÔNG đổi.
