# T56-229 — WATCHER / POSTBOOT #176 + #177 + PRUNE 100 + REDO

## §0. Nguồn đã kiểm (lúc mở đợt, trước khi viết gì + kiểm lại trước khi viết cờ)

| Nguồn | Lúc mở (23:43Z) | Lúc đóng cờ (00:10Z) | Kết luận |
|---|---|---|---|
| aggregate-228 (§14.2-228) | 46.426 B / `7d049c85` (§14.2 TRỐNG) | **70.124 B / `3bac7015`** (§14.2 ĐÃ VIẾT) | Parent ĐÓNG đợt 228 trong lúc đợt 229 chạy (xem §0.1) — KHÔNG phải sóng lật |
| GAP | 1.555.669 B / `6eb7fcdf` / 2.926 dòng (§156) | **1.567.657 B / `21e7198c` / 2.934 dòng** (§157 + đính chính parent) | Append §157-correction HỢP PHÁP của parent (xem §0.1) |
| MEMORY.md | 16.083 B / `d51ce347` (T10 kiểm 23:22:59Z) | **21.171 B / `37a989c8`** (đã có mục Đợt 228) | Parent cập nhật lúc đóng 228 |

### §0.1. Parent ĐÓNG đợt 228 trong lúc đợt 229 chạy — XÁC MINH, KHÔNG phải điền sẵn

- **Aggregate-228 đổi 46.426 B / `7d049c85` → 70.124 B / `3bac7015`, mtime 23:53:58Z:** §14.2-228 được viết (19 bullet (a)–(s)). Bằng chứng parent thật (không phải điền sẵn):
  - `hidden_files/round228-parent-verify/` được tạo mới trong lượt đóng: `my142-228.md` (23:49Z, 23.724 B — bản nháp §14.2), `nn228-count.py` + `nn228-xcheck.sh` (23:44Z — đếm độc lập của parent, KHỚP T10 từng số: đợt 228 = 13/106/103/102 sau lọc tồn tại), `section157-correction-228.md` (23:52Z) + `append157correction.py` (23:53Z), `write142-228.py` (23:53Z — swap §14.2 có asserts), `PARENT-NOTE.md` (00:06Z — ghi đầy đủ nguồn, xác minh muse.db, thao tác, kiểm ổn định ×2 lúc 23:58:31Z + 23:59:24Z).
  - T56 kiểm độc lập lúc 00:03:55Z + 00:10:04Z: aggregate-228 **70.124 B / `3bac7015`**, GAP **1.567.657 B / `21e7198c` / 2.934 dòng**, MEMORY.md **21.171 B / `37a989c8`** — KHỚP TỪNG SỐ với PARENT-NOTE.md (kể cả chi tiết swap `a60e71e4` → `3bac7015` sau muse.edit sửa "T01-229: GAP §158" → "T01-230: GAP §158").
  - Nhật ký ngày `~/memory/2026-12-04.md` có mục "## Đợt 228 — ĐÓNG HẲN (parent, ~23:57Z 03/12)" khớp nội dung §14.2.
  - **Verdict: §14.2-228 LÀ QUYẾT CỦA PARENT. Đợt 228 = ĐỢT SẠCH THỨ 20 (provenance); tổng điền sẵn GIỮ 32; parent-228 = 270 (lần thứ 270 liên tiếp).** (q) của brief đợt 229 được xác nhận: T10-229 trước 268 → sau 269; điều phối-229 = 270; parent-229 trước 270 → sau 271 (xem §9).
- **GAP đổi 1.555.669 B / `6eb7fcdf` → 1.567.657 B / `21e7198c` (+11.988 B, +8 dòng, mtime 23:53:19Z):** parent append ghi chú đính chính vào cuối §157 (T01-229 viết tạm 23:44Z) — KHÔNG viết lại §157. §155 (dòng 2913) + §156 (dòng 2920) nguyên vẹn. **Append HỢP PHÁP.**
- **HAI ĐÍNH CHÍNH cho §14.2-228 (m)/(r) — parent viết nháp 23:49Z, swap 23:53:58Z, KHÔNG kiểm lại boot sau reboot 23:50:43Z:**
  1. **Boot #177 ĐÃ TỒN TẠI lúc swap:** reboot #176→#177 btime 23:50:43Z (boot_id `e67a2f23-0c76-463e-97ea-a5036c42995b`); #176 sống 7.905 s (21:38:58Z→23:50:43Z). §14.2-228 (m) "Boot #176 MỚI (…boot hiện tại)" + (r) "KHÔNG có reboot mới, KHÔNG có boot #177" — ĐÚNG lúc nháp (23:49Z), SAI lúc swap (23:53:58Z). T10-229/parent đính chính lúc đóng 229.
  2. **POSTBOOT #176 ĐÃ TỒN TẠI lúc swap:** FLAG-WRITTEN 23:43:01Z (315 B / `e24660b3`, xem §1) — ~11 phút TRƯỚC khi swap; parent dựa vào §157 của T01-229 (survey 23:43–23:44Z, trùng lúc T56 ghi cờ) mà không kiểm trực tiếp `round229-t56/POSTBOOT_PASS`. §14.2-228 (m) "POSTBOOT #176 CHƯA CÓ (nợ T56-229)" là SAI. (POSTBOOT #177 cũng đã có từ 00:01:46Z — xem §1.)
- **Không có sóng lật mới:** parent kiểm ổn định ×2 (23:58:31Z + 23:59:24Z) + T56 kiểm 00:03:55Z + 00:10:04Z — aggregate-228/GAP/MEMORY.md đều giữ đúng bản parent. Tranh chấp tác giả ĐÃ NGÃ NGŨ từ (q)-223: narrative của parent là ĐÚNG. KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết cho (q) (chỉ dùng brief + PARENT-NOTE để xác minh provenance).

**Verdict: CHẤP NHẬN.** Watcher-229 chạy (v2 sau reboot), POSTBOOT #176 + #177 đã ghi + xác minh độc lập, prune 100 XONG 2 file, REDO sau reboot PHÁT HIỆN HỎNG (unit mất — xem §7).

## §1. Watcher-229 + POSTBOOT #176 (đề xuất) + POSTBOOT #177 (mới)

- **Watcher-229 v1: pid 75933, START 23:43:00Z, boot #176.** Spawn ~7 phút sau khi nhận brief (handoff giao 06:35 +07 = 23:35:51Z) — nhanh nhất kể từ đợt 227 (đợt 228 trễ 35 phút do cửa đo). Khoảng không-watcher 228→229 = **2h03m51s** (poll cuối watcher-228 21:39:09Z 03/12 → START watcher-229 23:43:00Z) — ngắn hơn nhiều so với 58h24m08s của đợt trước (khoảng trống dài đó là do không có đợt nào chạy 01–03/12, đã ghi ở F-228-T56-2).
- **POSTBOOT #176 — FLAG-WRITTEN 23:43:01Z**, mode `replay-day-du`, poll=0. File `hidden_files/round229-t56/POSTBOOT_PASS` lúc đó: **315 B, md5 `e24660b3`** (nay giữ tại `POSTBOOT_PASS-ff7da2af`, md5 khớp). Nội dung: `boot ff7da2af-0b2e-4404-8a95-29fecaa5324a (btime 2026-12-03 21:38:58Z; watcher-229) — replay-day-du: dpkg 1519 dong; cache 175 .deb; lists 37; postboot PASS poll0 doc lap exit 0 luc 2026-12-03T23:43:01Z; POSTBOOT_PASS moi ghi 2026-12-03T23:43:01Z poll=0 (replay-day-du); co cu 19114ccf luu POSTBOOT_PASS-19114ccf`.
- **Poll0 #176: exit=0 (hoàn tất 23:43:01Z — ngay poll đầu, dpkg đã đóng băng từ 21:59:33Z nên stable=1 ngay).** PASS wrapper K1, PASS libs (đủ 5), PASS GST (isomp4 + libav; 269 plugin hệ thống = 269 debroot), PASS apt (đủ 11 gói WebKit/GST, kể cả libevdev2) — **KẾT LUẬN: ĐỦ ĐIỀU KIỆN chạy WebKit**. Log: `t5-postboot-poll0-ff7da2af.log` (790 B).
- **Verify độc lập #176 (T56 chạy lại check-only 23:43:34Z): exit=0**, KẾT LUẬN đủ điều kiện WebKit — byte-identical với poll0 gốc (cùng 790 B; md5 log xem §8). Log: `t5-postboot-poll0-verify-229-ff7da2af.log`.
- **Cờ cũ #175 giữ nguyên** tại `POSTBOOT_PASS-19114ccf` (315 B, md5 `77fac86a` — khớp đúng md5 POSTBOOT_PASS #175 đợt 228); cờ #173 giữ tại `POSTBOOT_PASS-ea6a7aec` trong `round228-t56` (đã kiểm tồn tại lúc đóng cờ đợt 228).
- **dpkg.log #176: 1519 dòng, md5 `03b05d79`, mtime 21:59:33Z** (bản sao frozen `dpkg-log-1519-frozen-ff7da2af.log` — CHƯA ghi đợt này; bản frozen cho #177 xem dưới). Host replay CÓ chạy trên #176: dpkg.log reset 21:39:58 "startup packages configure" (btime +60 s) → 1.519 dòng lúc 21:59:33Z; apt history 1 entry 21:59:31–21:59:33Z (apt-get os-intent replay-reset, cài libwebkitgtk-6.0-4 + xdg-dbus-proxy). Cache 175, lists 37, gst_sys 269.
- **Replay #176 = REPLAY (quan sát sơ bộ — verdict chính thức thuộc T5-229).** Tổng thời gian boot → cờ: 2h04m03s (21:38:58Z → 23:43:01Z — dài vì đợt 229 mở muộn sau reboot + T56 nhận brief muộn, không phải vì replay chậm; replay của host xong từ 21:59:33Z).
- **REBOOT #176→#177 lúc 23:50:43Z — watcher-229 v1 CHẾT theo reboot** (poll cuối 23:51:07Z, KHÔNG có dòng END; xem F-229-T56-2). **Watcher-229 v2 (respawn tay): pid 15902, START 00:01:44Z 04/12, boot #177.** Khoảng không-watcher trong đợt: **10m37s** (23:51:07Z → 00:01:44Z).
- **POSTBOOT #177 — FLAG-WRITTEN 00:01:46Z**, mode `replay-day-du`, poll=0. File `hidden_files/round229-t56/POSTBOOT_PASS` hiện tại: **315 B, md5 `1de9f01edc5cf7f6013c08093ed2f253`**. Nội dung: `boot e67a2f23-0c76-463e-97ea-a5036c42995b (btime 2026-12-03 23:50:43Z; watcher-229) — replay-day-du: dpkg 1519 dong; cache 175 .deb; lists 37; postboot PASS poll0 doc lap exit 0 luc 2026-12-04T00:01:46Z; POSTBOOT_PASS moi ghi 2026-12-04T00:01:46Z poll=0 (replay-day-du); co cu ff7da2af luu POSTBOOT_PASS-ff7da2af`.
- **Poll0 #177: exit=0 (hoàn tất 00:01:46Z).** PASS wrapper / libs / GST / apt, KẾT LUẬN đủ điều kiện WebKit (boot 2026-12-03 23:50:43Z). Log: `t5-postboot-poll0-e67a2f23.log`.
- **Verify độc lập #177 (T56 chạy lại check-only 00:02:12Z): exit=0**, byte-identical với poll0 gốc (cả hai md5 `9e63e52d1ffeaafb6feae66893312c96`). Log: `t5-postboot-poll0-verify-229-e67a2f23.log`.
- **dpkg.log #177: 1519 dòng, md5 `211bb078`, mtime 23:58:43Z** (bản sao frozen `dpkg-log-1519-frozen-e67a2f23.log`, md5 khớp live, ghi 00:03:01Z). Host replay CÓ chạy trên #177: dpkg.log reset 23:51:56 "startup packages configure" (btime +73 s); apt history nhiều entry từ 23:52:34Z (os-intent replay-reset, cài emacsen-common/aspell/enchant-2…). Cache 175, lists 37, gst_sys 269.
- **Replay #177 = REPLAY (quan sát sơ bộ — verdict chính thức thuộc T5-229).** Tổng thời gian boot → cờ: 11m03s (23:50:43Z → 00:01:46Z).
- **Watcher còn sống lúc đóng cờ** (pid 15902, 34 poll @ 00:09:51Z, dpkg 1519/`211bb078` ổn định, 0 W1-SKIP). Watcher chỉ sống trong đợt 229 (END 02:35:51Z); T56-230 PHẢI spawn watcher-230 kịp thời sau 02:35:51Z. Việc T8-229 dùng POSTBOOT #177 làm gate thuộc LIMITS của luồng đó.
- **Boot #177 (MỚI — số hiệu do parent quyết lúc đóng 229): btime 1796341843 = 23:50:43Z 03/12, boot_id `e67a2f23-0c76-463e-97ea-a5036c42995b`** (xác minh độc lập: `/proc/stat` btime + `/proc/sys/kernel/random/boot_id` + journal idx 0 duy nhất, first entry 23:51:07Z). **#176 chết ~23:50:43Z, sống 7.905 s** (21:38:58Z → 23:50:43Z). Chuỗi boot sống ngắn tiếp diễn: #174 10.934 s, #175 3.861 s, #176 7.905 s — reboot dày, host-side (xem F-229-T56-3).

## §2. Boot #174/#175/#176 — tóm tắt trạng thái cờ

- **#174: KHÔNG có POSTBOOT** — nợ, không khôi phục được (tiền lệ #169; xem LIMITS-228 §2). Số hiệu #174/#175 ĐÃ XÁC NHẬN theo §14.2-228 (m) bản parent.
- **#175: POSTBOOT PASS 21:11:32Z** (poll0, 315 B / `77fac86a`, đợt 228). Cờ giữ tại `round229-t56/POSTBOOT_PASS-19114ccf`.
- **#176: POSTBOOT PASS 23:43:01Z** (poll0, 315 B / `e24660b3`, đợt này). Cờ giữ tại `round229-t56/POSTBOOT_PASS-ff7da2af`. Tổng boot không-cờ: 38 → **37** (#176 có cờ; #174 vẫn không cờ, không đếm lại được) — đính chính (m)-228: lúc parent đóng 228, tổng là 38 vì #176 chưa có cờ; nay #176 đã có cờ.
- **#177: POSTBOOT PASS 00:01:46Z** (poll0, 315 B / `1de9f01e`, đợt này). Số hiệu #177 là MỚI (parent quyết lúc đóng 229).

## §3. Prune 100 — XONG 2 phần (queue 61 → 59)

| Phần | File | mtime | Mốc 168h | Xóa lúc | Queue |
|---|---|---|---|---|---|
| 1 | `cooldown-t01-round197` | 2026-11-26 20:50:33.636845235Z | 2026-12-03 20:50:33Z | 2026-12-04T00:03:00Z | 61 → 60 |
| 2 | `cooldown-t8-round197` | 2026-11-26 22:17:58.461009366Z | 2026-12-03 22:17:58Z | 2026-12-04T00:03:01Z | 60 → 59 |

- **Cả hai file đều ĐÃ quá mốc khi xóa** (kiểm mtime trên đĩa trước khi xóa: t01-round197 mốc 20:50:33Z 03/12, t8-round197 mốc 22:17:58Z 03/12 — cả hai rơi trong đợt 228, theo brief T56-229). Xóa trực tiếp trong CÙNG lệnh với gate-check (guard-then-act, sửa F-228-T56-1): W1 vắng cả 3 đường, DECODE vắng, 0 attempt-229, lock cuối `t8-round228 RELEASED hold_s=3503` 22:34:37Z, boot `e67a2f23` khớp; gate kiểm lại ngay trước khi ghi 3 file prune-txt. Bằng chứng: `prune-deleted.txt` (2 dòng `removed ...`), `prune-candidates.txt`, `prune-time.txt` (00:03:01Z). **Queue cuối đợt: 59.**
- **TỒN ĐỌNG — 21 file khác vẫn quá mốc** (tính lúc 23:43Z: tổng quá mốc 23 file, trừ 2 file prune 100 = 21). T56-229 CHỈ xóa file brief chỉ định, KHÔNG xóa tồn đọng — để điều phối quyết (xóa dồn 21 file trong một lượt sẽ đổi queue 59 → 38 và phá nhịp đánh số prune). Danh sách đầy đủ (mtime → mốc 168h, đã quá):
  - t8-round185: 11-24 12:22:57 → 12-01 12:22:57Z
  - t0-round186: 11-24 18:01:22 → 12-01 18:01:22Z; t8-round186: 11-24 18:49:45 → 12-01 18:49:45Z
  - t0-round187: 11-24 21:01:19 → 12-01 21:01:19Z; t8-round187: 11-24 21:48:49 → 12-01 21:48:49Z
  - t0-round188: 11-25 00:15:45 → 12-02 00:15:45Z; t8-round188: 11-25 02:04:09 → 12-02 02:04:09Z
  - t0-round189: 11-25 03:21:02 → 12-02 03:21:02Z; t8-round189: 11-25 03:44:45 → 12-02 03:44:45Z
  - t01-round191: 11-25 08:51:44 → 12-02 08:51:44Z; t8-round191: 11-25 09:48:44 → 12-02 09:48:44Z
  - t01-round192: 11-25 15:01:09 → 12-02 15:01:09Z; t8-round192: 11-25 17:04:58 → 12-02 17:04:58Z
  - t01-round193: 11-25 21:07:41 → 12-02 21:07:41Z; t8-round193: 11-25 22:11:07 → 12-02 22:11:07Z
  - t01-round194: 11-26 03:17:31 → 12-03 03:17:31Z; t8-round194: 11-26 04:16:34 → 12-03 04:16:34Z
  - t01-round195: 11-26 08:46:54 → 12-03 08:46:54Z; t8-round195: 11-26 09:56:12 → 12-03 09:56:12Z
  - t01-round196: 11-26 14:48:54 → 12-03 14:48:54Z; t8-round196: 11-26 16:47:56 → 12-03 16:47:56Z
  - (Đã xóa trong đợt này: t01-round197, t8-round197 — không còn trong tồn đọng.)
- **Lưu ý đánh số:** brief gọi cả hai file là "ứng viên prune 100/101" nhưng task 3 ghi cả hai dưới "Prune 100" — T56-229 xóa cả hai trong một lượt prune 100 (queue 61 → 59), ghi rõ 2 phần; parent/T10-229 có thể đánh số lại phần 2 thành prune 101 nếu muốn giữ nhịp 1 file/lượt (nội dung xóa không đổi).

## §4. Số đứng — xác minh độc lập từ `vite-lock-v2.log`

| Chỉ số | Lúc mở (23:47Z) | Lúc đóng (00:10Z) | Thay đổi |
|---|---|---|---|
| TICKET | 1.125 | 1.125 | 0 |
| ACQUIRED | 1.113 | 1.113 | 0 |
| RELEASED | 1.099 | 1.099 | 0 |
| COOLDOWN | 526 | 526 | 0 |
| **STALE-LOCK** | **14** | **14** | 0 |
| STALE-TICKET | 1 | 1 | 0 |

- **STALE đứng = 14** (chỉ STALE-LOCK), GIỮ nguyên so với đợt 228. ACQ−REL = 1.113 − 1.099 = **14 ✓**. 0 chu kỳ lock mới trong đợt 229 tới lúc đóng cờ T56 (sự kiện lock cuối: `t8-round228 RELEASED hold_s=3503` 22:34:37Z — không có lock đang giữ).
- Marker boot `~/.config/vcut-persistence-marker` **không đổi** (md5 `cb7102c0cd6ea296759d9a5293159492`, 239 B — khớp T01-225 §10 / T56-226 §3 / T56-227 §4 / T56-228 §4 / GAP §156/§157).
- **(A) 59 / green-suite 87 — GIỮ** (không có chạy sạch 120/120 mới nào trên #176/#177 để làm căn cứ +1 — tiền lệ 211; T56 không chạy harness).

## §5. ENOSPC thô — prefreeze, FINAL thuộc T2

### #177 (đang chạy)

- T56 đếm: **3 dòng @ 00:03:55Z** (dòng đầu 23:54:48Z = btime +245 s; dòng cuối lúc đếm 23:56:58Z); vẫn 3 dòng @ 00:10:04Z. Service retry thưa hơn hẳn #176 (chỉ 3 dòng trong ~14 phút đầu, rồi im ~13 phút — có thể service đã dừng retry hoặc watch đã thêm được sau đó). **Tất cả đều là `home-assistant-ensure.service`** (0 dòng ngoài service này). Đây là số thô prefreeze lúc đóng cờ T56; FINAL #177 thuộc T2-229.

### #176 (chết 23:50:43Z — journal MẤT theo reboot)

- Số thô cuối cùng của T56: **104 dòng @ 23:47:56Z** (dòng đầu 21:41:11Z = btime +133 s; dòng cuối lúc đếm 23:48:11Z). Journal của #176 đã mất theo reboot #176→#177 nên FINAL #176 KHÔNG đếm lại được từ journal; T2-229 quyết (kỳ vọng UNDETERMINED nếu không có observer khác — fail-closed; xem F-229-T56-5). Đối chiếu: §157 của T01-229 ghi 101 dòng @ 23:43:44Z — khớp nhịp (101 → 104 trong ~4 phút).

### #175 (chết 21:38:58Z — journal mất)

- Số thô cuối cùng của T56-228: 47 dòng @ 21:29:00Z. FINAL #175 thuộc T2-229 (xem LIMITS-228 §5).

### #174 (chết 20:34:37Z — không đếm được)

- Không có observer nào trong đời #174. Số ENOSPC FINAL #174 KHÔNG khôi phục được; T2-229 quyết (ghi nhận là không xác định được, không phải 0).

## §6. Kỷ luật W1 / DECODE — 1 cửa DECODE, 0 cửa W1 + 1 lần ghi bị chặn đúng luật

- **W1: 0 cửa trong đợt 229 tới lúc đóng cờ T56** (không có file W1-ACTIVE nào xuất hiện ở cả 3 đường; watcher log 0 W1-SKIP-SUMMARY @ 00:09:51Z, 34 poll).
- **DECODE: 1 cửa (P2-229).** Cửa #1: 23:48Z–23:58:59Z (~11 phút; P2 chạy pan229a/b/c — file `pan229c-results.json` 23:48Z). Watcher ghi poll trong cửa DECODE #1 — **miễn trừ (a) §7.4** (log của lớp đo lường đứng: replay-watch append theo cadence — đã phán 0 vi phạm ở (p)-204..208 + (p2)-212). Không có dữ liệu đo nào của T56 ghi trong cửa. **1 lần ghi của T56 bị chặn ĐÚNG LUẬT:** cập nhật marker redo lúc 23:48:50Z — gate-check trong cùng lệnh thấy DECODE-MEASURING hiện → abort, không ghi gì (xem F-229-T56-4). Marker được ghi lại sạch lúc 00:01:50Z sau khi cửa đóng + reboot.
- **F-229-T56-4 — Ghi bị chặn đúng luật (T56 tự báo cáo; 0 ảnh hưởng).** Lệnh cập nhật marker `t56-redo-request` phát lúc 23:48:50Z, trong cửa DECODE #1 (mở 23:48Z — P2 bắt đầu đo đúng lúc T56 chuẩn bị ghi). Gate-check trong CÙNG lệnh phát hiện marker hiện → toàn bộ lệnh abort trước khi ghi (exit 1, không có file nào đổi). Đây là minh chứng kỷ luật guard-then-act hoạt động đúng — khác với F-228-T56-1 (ghi trễ gate do kiểm rời lệnh). Marker sau đó được ghi sạch 00:01:50Z (gate kiểm lại trong cùng lệnh). **Không có lần ghi trễ gate nào của T56 trong đợt 229.**
- **Mọi lần ghi/việc nặng của T56 trong đợt (kèm trạng thái gate):** (1) mkdir + sed script watcher 23:41–23:42Z — gate sạch ✓; (2) spawn watcher-229 v1 23:43:00Z — gate sạch ✓; (3) verify poll0 #176 23:43:34Z — gate sạch ✓; (4) cập nhật marker 23:48:50Z — gate FAIL (DECODE #1) → abort, không ghi ✓; (5) respawn watcher-229 v2 00:01:44Z — gate sạch ✓; (6) cập nhật marker 00:01:50Z — gate sạch ✓; (7) verify poll0 #177 00:02:12Z — gate sạch ✓; (8) prune 100 xóa 2 file 00:03:00–01Z — gate sạch ✓ (đủ 4 điều kiện + kiểm lại gate trước khi ghi prune-txt); (9) bản sao frozen dpkg.log #177 00:03:01Z — gate kiểm lại ✓; (10) viết LIMITS này — phát sau kiểm gate 00:10:04Z, landing 00:13:55Z (gate kiểm lại sạch 00:14:08Z; không có sự kiện lock/W1 nào trong cửa sổ 00:10–00:14Z — vite-lock-v2.log im từ 22:34:37Z) ✓; (11) .done + paths ~00:10Z — gate sạch ✓. **0 lần chạy việc nặng nào phát ra trong lúc marker hiện; 0 lần ghi trễ gate.**
- **Chuỗi (nền cho 229 — parent phán ở §14.2-229; T56 không tự phán):** W1 **0** sau (g)-228 (F-228-T7-1 + F-228-T56-1(2) VI PHẠM → chuỗi 1 → 0); 0 vi phạm W1 mới trong đợt 229 tới lúc đóng cờ T56. DECODE riêng **9** sau (h)-228 (F-228-P1-2 ×2 + F-228-T56-1(1) VI PHẠM → chuỗi 6 → 9); 0 vi phạm DECODE mới trong đợt 229 tới lúc đóng cờ T56.

## §7. Findings mới

- **F-229-T56-1 — REDO sau reboot HỎNG: unit systemd KHÔNG TỒN TẠI, redo không chạy khi reboot thật #176→#177.** T56-228 LIMITS §7 ghi unit `/etc/systemd/system/t56-redo-after-reboot.service` (md5 `8c435192`, **enabled**, `systemd-analyze verify` OK). T56-229 kiểm lúc mở đợt (23:41–23:47Z): **không có file unit nào** — `find / -name '*t56-redo*'` chỉ thấy 3 file trong `hidden_files/` (script + log + marker); `/etc/systemd/system/` không có entry t56/redo; không có symlink trong `multi-user.target.wants/`; `systemctl list-unit-files | grep t56` trống; `systemctl is-enabled` / `status` đều "could not be found". `t56-redo.log` chỉ có 2 dòng test 21:10:37Z (đợt 228) — **KHÔNG có mục nào từ boot #177**, tức redo script chưa từng chạy khi reboot thật. Hậu quả: watcher-229 v1 chết theo reboot 23:50:43Z mà không ai spawn lại; T56-229 phải respawn tay 00:01:44Z (khoảng không-watcher 10m37s). Nguyên nhân unit biến mất CHƯA XÁC ĐỊNH (có thể T56-228 chỉ verify offline bằng `systemd-analyze verify` mà chưa từng `systemctl enable` thật, hoặc file bị xóa sau đó — không có bằng chứng nào phân biệt được; LIMITS-228 §6 ghi "marker thật + cài unit 21:10:5xZ — gate sạch ✓" nhưng không có log `systemctl enable` đính kèm). **T56-229 KHÔNG tự cài lại unit** (ghi file vào `/etc/systemd/system/` + `systemctl enable` là thay đổi hệ thống ngoài workspace, không nằm trong brief đợt này — fail-closed, để parent quyết; xem §7.1). Marker `t56-redo-request` thì còn nguyên (md5 `8bfa26ea` lúc mở đợt — khớp LIMITS-228 §8) và đã được T56-229 cập nhật cho round229 (md5 `08dee792`, BOOT8 `e67a2f23`, END 1796351751) — nếu unit được khôi phục, marker đã sẵn sàng cho reboot tiếp theo trong đợt. **Đính chính (n)-228:** "REDO sau reboot TRIỂN KHAI XONG (unit enabled, chưa test sống qua reboot thật)" là SAI ở phần "unit enabled" — unit không tồn tại lúc mở đợt 229; và "chưa test sống" nay đã thành "ĐÃ TEST SỐNG — THẤT BẠI" (reboot thật 23:50:43Z, redo không chạy). Nợ: parent/T10-229 quyết cài lại unit (T56-230 có thể cài theo lệnh rõ ràng) + test sống lại ở reboot tiếp theo.
  - **§7.1. Đề xuất khôi phục (để parent quyết, T56-229 không tự làm):** viết lại `/etc/systemd/system/t56-redo-after-reboot.service` (oneshot, `After=multi-user.target`, `ExecStart=<hidden_files>/t56-redo-after-reboot.sh`, `KillMode=none` — cần để watcher sống sau khi oneshot thoát; lưu ý `KillMode=none` bị systemd-analyze cảnh báo deprecated), `systemctl daemon-reload` + `enable` + `systemd-analyze verify`, ghi md5 + log `systemctl enable` làm bằng chứng (thiếu log này là lý do đợt 228 không chứng minh được việc cài đặt). Nội dung unit gốc (md5 `8c435192`) không còn trên đĩa nên bản khôi phục sẽ là viết lại, không byte-identical.
- **F-229-T56-2 — Khoảng không-watcher trong đợt 229 = 10m37s (reboot #176→#177).** Watcher-229 v1 (pid 75933) poll cuối 23:51:07Z, chết theo reboot (btime #177 23:50:43Z — poll cuối ghi 24 s SAU btime mới, cùng mẫu lệch đồng hồ như watcher-228: poll cuối 21:39:09Z vs btime #176 21:38:58Z, lệch 11 s; xem F-229-T56-3); KHÔNG có dòng END. Watcher-229 v2 (pid 15902) START 00:01:44Z. Khoảng trống ngắn (10m37s) vì T56-229 phát hiện + respawn tay ngay trong lượt (khác 58h24m08s đợt 228 do không có đợt chạy). Nếu REDO hoạt động, khoảng trống đã chỉ còn ~1–2 phút (boot + script). Đề xuất đứng (nhắc lại F-198-T5-1/F-228-T56-2): giữ nhịp spawn watcher ngay đầu mỗi đợt + khôi phục REDO (F-229-T56-1).
- **F-229-T56-3 — Lệch đồng hồ lúc reboot (mẫu lặp lại lần 2).** Cả hai reboot gần nhất đều cho poll cuối của watcher cũ ghi SAU btime của boot mới: #175→#176 lệch 11 s (21:39:09Z vs 21:38:58Z); #176→#177 lệch 24 s (23:51:07Z vs 23:50:43Z). Journal của boot mới bắt đầu đúng ở mốc poll cuối (first entry #177 = 23:51:07Z). Giải thích khả dĩ nhất: đồng hồ VM nhảy lùi ~11–24 s lúc reboot (hoặc shutdown kéo dài trong lúc btime đã ghi). Hệ quả thực hành: đo khoảng không-watcher từ poll cuối (không từ btime), và đừng dùng btime để suy ra giờ chết chính xác của watcher cũ tới từng giây. Không ảnh hưởng số liệu đo nào khác.
- **F-229-T56-4 — Ghi bị chặn đúng luật (DECODE #1).** Xem §6. Minh chứng kỷ luật guard-then-act trong cùng lệnh hoạt động — ngược với F-228-T56-1.
- **F-229-T56-5 — Ranh giới trách nhiệm FINAL ENOSPC (mở rộng F-228-T56-5).** (a) Host CÓ replay trên #176 và #177 (dpkg reset + apt history os-intent; khác #174). (b) Journal volatile mất theo reboot nên FINAL #176 không đếm lại được — thuộc T2-229; T56 chỉ giữ dãy thô prefreeze (104 dòng @ 23:47:56Z). (c) FINAL #177 thuộc T2-229; T56 chỉ ghi số thô prefreeze tới lúc đóng cờ (3 dòng @ 00:10:04Z). T56 KHÔNG tự phán FINAL nào.
- **F-229-T56-6 — Boot sống ngắn liên tiếp (#174 10.934 s, #175 3.861 s, #176 7.905 s).** Ba reboot trong ~6 giờ (17:32Z → 20:34Z → 21:38Z → 23:50Z 03/12). Tần suất reboot cao bất thường so với giai đoạn ổn định trước (boot #173 sống 201.998 s ≈ 56,1 giờ). Nguyên nhân host-side, chưa xác định — nợ điều phối/host. Hệ quả trực tiếp: watcher chết 2 lần trong 2 đợt liên tiếp; POSTBOOT phải làm lại mỗi boot; FINAL ENOSPC liên tục mất journal. T56-230 cần spawn watcher ngay đầu đợt + kiểm REDO (F-229-T56-1) trước mọi việc khác.
- **Nợ .done đợt 226 — NHẮC LẠI, chưa có quyết mới:** (q)-226 ghi ".done của P1/T56/T9 tồn tại trên đĩa nhưng không có trong paths file của chính luồng". Đợt 229 này T56 nộp đủ cả `.done` trong paths (2 entry: LIMITS + docs `.done`) theo tiền lệ 227/228.
- **5 script T4-227 MẤT KHỎI repo-1 — nhắc lại từ (o)-228:** parent phát hiện trong lượt đóng 228 (xem PARENT-NOTE.md); nợ T4-229/điều phối push, không thuộc T56.

## §8. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND229_T56_LIMITS.md` (xem md5 ở .done).
- `.done`: `hidden_files/round229-t56/.done` (0 B) + `docs/PHASE9_ROUND229_T56_LIMITS.md.done` (0 B).
- Paths: `phase9-round229-t56.txt` (NUL-delimited, 2 entry: LIMITS + docs .done).
- Evidence tại `hidden_files/round229-t56/`: `POSTBOOT_PASS` (#177, 315 B / `1de9f01e`), `POSTBOOT_PASS-ff7da2af` (#176, 315 B / `e24660b3`), `POSTBOOT_PASS-19114ccf` (#175, 315 B / `77fac86a`), `replay-watch-229.sh` + `replay-watch-229.log` (34 poll @ 00:09:51Z, 2 FLAG-WRITTEN, 0 W1-SKIP), `dpkg-log-1519-frozen-e67a2f23.log` (1519 dòng / `211bb078`), `t5-postboot-poll0-ff7da2af.log` + `t5-postboot-poll0-verify-229-ff7da2af.log` (790 B, byte-identical), `t5-postboot-poll0-e67a2f23.log` + `t5-postboot-poll0-verify-229-e67a2f23.log` (md5 `9e63e52d`, byte-identical), `prune-deleted.txt` + `prune-candidates.txt` + `prune-time.txt`, `nohup.log`.
- REDO: `hidden_files/t56-redo-after-reboot.sh` (3.173 B, còn nguyên) + `hidden_files/t56-redo-request` (md5 `08dee792`, đã cập nhật round229: BOOT8 `e67a2f23`, END 1796351751) + `hidden_files/t56-redo.log` (chỉ 2 dòng test 21:10:37Z đợt 228 — redo chưa từng chạy khi reboot thật) + **unit `/etc/systemd/system/t56-redo-after-reboot.service` KHÔNG TỒN TẠI (xem F-229-T56-1)**.

## §9. (q) — chuỗi đếm (theo brief đợt 229, đã xác nhận bằng §14.2-228 bản parent)

T10-229 trước 268 → sau 269; điều phối-229 = 270; parent-229 trước 270 → sau 271.

**Căn cứ:** parent-228 = lần thứ 270 liên tiếp (§14.2-228 (p) bản parent, aggregate-228 70.124 B / `3bac7015`, đã kiểm md5 — xem §0.1; T10-228 trước 267 → sau 268; điều phối-228 = 269; parent-228 trước 269 → sau 270). T10-229 trước = parent-228 sau = 268. **KHÔNG dùng** §14.1 (q) của T10-228 làm nguồn chính (chỉ dùng làm tạm theo brief) **hay** §7 của aggregate-226 (T7-226, xem F-228-T56-4 — đã biết sai −3).

Không push GitHub.
