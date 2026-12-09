# T56-226 — WATCHER / POSTBOOT #171 / PRUNE 97 (phần 2)

## §0. Nguồn đã kiểm (lúc mở đợt, trước khi viết gì)

| Nguồn | Kích thước | md5 | Kết luận |
|---|---|---|---|
| aggregate-225 (§14.2-225 bản parent) | 43.837 B | `2daf2cdb6986760fb440f48a11a82f4c` | Khớp brief |
| aggregate-224 | 59.224 B | `b9a1833b79d53a86588e1390db5e9d31` | Khớp brief |
| GAP (§152) | 1.540.043 B | `da0ecc2e52a3ab13030af5b419955640` | Khớp brief |

Tranh chấp tác giả VẪN CHƯA NGÃ NGŨ — trích §14.2-225 bản parent làm nguồn quyết. KHÔNG dùng hidden_files/round224-parent-verify/ làm nguồn. Không dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết.

### §0.1. GAP đổi md5 trong đợt — append §153 HỢP PHÁP (xác minh 07:15Z)

GAP lúc mở đợt: 1.540.043 B / `da0ecc2e`; lúc T56 đóng cờ: **1.553.516 B / `d15a231d`** (+13.473 B, 2.907 → 2.920 dòng). T56 xác minh: khối §153 (từ `## §153.` tới cuối file) **byte-identical với `hidden_files/round226-t01/section153.md`** (13.472 B, md5 `071e3b16` cả hai); §150/§151/§152 nguyên vẹn (md5 tham chiếu `1f78e6ba`/`33caa827`/`b9a1833b` còn đủ trong file); append bằng `append153.py` của T01-226 (theo (r)(10)-225: "T01-226 survey #170 + GAP §153"; script tự kiểm pre-state đúng `da0ecc2e` / 1.540.043 B / 2.907 dòng trước khi ghi, và cộng đúng 1 byte dòng trống phân cách: 1.540.043 + 1 + 13.472 = 1.553.516 ✓). **Đây là append hợp pháp của luồng trong đợt, KHÔNG phải viết lại sau khi đóng** — cùng mẫu §152 đợt 225. **Bối cảnh thêm (theo nhật ký ngày, mục T4-226 07:16Z — T56 xác minh độc lập trạng thái cuối):** có sóng lật 6+7 trong đợt (05:48–05:50Z, 05:54–06:02Z), parent khôi phục 06:05:04Z, rồi T01-226 REDO append §153 06:06:55Z; kiểm cuối của T56 (07:17:31Z): aggregate-225/224 đúng md5 brief, GAP đúng trạng thái sau append. Nội dung §153 lặp lại narrative trên đĩa về đợt 224 ("SẠCH thứ 19", "parent-224 = 254") — tranh chấp tác giả vẫn chưa ngã ngũ theo (k)-225; T56 chỉ xác minh cấu trúc append, không phán nội dung — parent quyết lúc đóng. **Nhờ kiểm §153 mà T56 phát hiện §8 (q) của chính mình sai số (xem §8).**

**Verdict: CHẤP NHẬN.** Cờ POSTBOOT #171 đã ghi, watcher-226 đang chạy, prune 97 phần 2 xong.

## §1. Watcher-226 + POSTBOOT #171 — nợ (r)(6)-225 + F-225-T56-2 ĐÃ TRẢ

- **Watcher-226 v1: pid 7370, START 05:49:07Z, boot #171.** Spawn 83 s sau khi nhận brief (handoff 05:47:44Z) — trễ do handoff, không phải do T56.
- **Khoảng không-watcher 225→226 = 1.488 s** (poll cuối watcher-225 05:24:19Z → START watcher-226 05:49:07Z) — **ngắn hơn nhiều so với 7.820 s của đợt trước**. Nợ F-225-T56-2 (spawn watcher ngay lúc mở đợt) ĐÃ TRẢ.
- **Boot #171: btime 1796102641 = 05:24:01Z, boot_id `5a83b732-d6c2-4dcd-ad9c-4773b29eff57`** (xác minh độc lập: `/proc/stat` btime + `/proc/sys/kernel/random/boot_id` + POSTBOOT_PASS). **#170 chết ~05:24:01Z, sống 14.371 s** (03:19:50Z → 05:24:01Z). **#170 ĐÃ XÁC NHẬN** (survey T01-225 12/12; marker 110 → 111).
- **POSTBOOT #171 — FLAG-WRITTEN 06:05:52Z**, mode `replay-day-du`, poll=0. File `hidden_files/round226-t56/POSTBOOT_PASS`: **315 B, md5 `0347e08f3c9d9c38f93d48776ddb6cc0`**. Nội dung: `boot 5a83b732-d6c2-4dcd-ad9c-4773b29eff57 (btime 2026-12-01 05:24:01Z; watcher-226) — replay-day-du: dpkg 1506 dong; cache 174 .deb; lists 28; postboot PASS poll0 doc lap exit 0 luc 2026-12-01T06:05:52Z; POSTBOOT_PASS moi ghi 2026-12-01T06:05:52Z poll=0 (replay-day-du); co cu 460e2ba4 luu POSTBOOT_PASS-460e2ba4`.
- **Poll0: exit=0 (hoàn tất 06:05:52Z).** PASS wrapper K1, PASS libs (đủ 5: libevent/libEGL/libavif/libdw/libevdev), PASS GST (isomp4 + libav qua symlink → debroot; 269 plugin hệ thống = 269 debroot), PASS apt (đủ 11 gói WebKit/GST, kể cả libevdev2) — **KẾT LUẬN: ĐỦ ĐIỀU KIỆN chạy WebKit**. Log: `t5-postboot-poll0-5a83b732.log` (8 dòng PASS/KẾT LUẬN).
- **Verify độc lập (T56 chạy lại check-only): exit=0**, PASS wrapper / PASS libs / PASS GST / PASS apt, KẾT LUẬN đủ điều kiện WebKit — khớp từng dòng với poll0 gốc. Log: `t5-postboot-poll0-verify-226-5a83b732.log`.
- **Cờ cũ #170 giữ nguyên** tại `POSTBOOT_PASS-460e2ba4` (324 B, md5 `9aa21d05d5758af527428d8b7bac940d` — khớp đúng md5 POSTBOOT_PASS đợt 225).
- **dpkg.log 1506 dòng, md5 `7782a374154e6cfd218890b6098a5c80`** (đóng băng từ 06:05:10Z — 3 poll liên tiếp cùng md5 lúc ghi cờ; bản sao frozen `dpkg-log-1506-frozen-5a83b732.log` cùng md5); cache 174, lists 28, gst_sys 269.
- **Replay #171 = REPLAY (quan sát sơ bộ — verdict chính thức thuộc T5-226).** Khác đợt 225: KHÔNG cần `--repair` của T5. Host os-intent replay tự cài lại các gói đã ghi (dpkg.log reset theo reboot 05:24:53Z, 2 dòng → 1506 dòng lúc 06:05:10Z; ghostscript/fonts-urw-base35 trong log); watcher chỉ chờ dpkg ổn định (lines >100, 0 proc apt/dpkg) rồi chạy poll0. **Tổng thời gian boot → cờ: 41m51s** (05:24:01Z → 06:05:52Z — thời gian replay của host, không phải repair của T5; đợt 225: trigger → cờ 16m31s).
- **Gate T8 đã mở:** POSTBOOT #171 đủ → T8-226 chạy được harness (T8 tự kiểm lại file cờ trước khi chạy).
- **Watcher-226 v2 (patched, xem §5): pid 47061, START 06:11:06Z** — ALREADY-PASS (cờ cũ cùng boot đã PASS — watcher chỉ giám sát, không ghi lại). Khoảng dừng-giữa-hai-watcher 9 s (STOP v1 06:10:57Z → START v2 06:11:06Z).

## §2. Prune 97 — phần 2 XONG (queue 63 → 62)

- **Phần 2 XONG:** `cooldown-t0-round183` xóa 06:00:25Z (GATE-OK lần đầu; mtime 2026-11-24 06:00:18.052046597Z, mốc 168h 2026-12-01 06:00:18Z — xoa ở mốc +7s). Bằng chứng: `prune-deleted.txt` (`removed '…/vite.lock.queue/cooldown-t0-round183'`), `prune-time.txt` (`2026-12-01T06:00:25Z`), `waiter-prune97-part2.log`, `waiter-prune97-part2.sh`.
- **Waiter pid 9723, START 05:50:53Z, target 06:00:24Z, boot 5a83b732.** Gate lúc xóa: W1 vắng cả ba đường, 0 attempt, lock `t8-round225 RELEASED hold_s=184` 05:06:27Z. **Lưu ý:** DECODE-MEASURING hiện lúc xóa (mở 05:56Z) — waiter ghi nhận, vẫn xóa (rm 14B không phải việc nặng theo (o2)-218).
- **Queue 63 → 62 — xác minh độc lập:** đếm trực tiếp `vite.lock.queue/` = **62 entries, toàn `cooldown-*`**.
- **Hạch toán queue:** 62 cuối đợt 225 (sau prune 96 phần 1) + 1 file mới `cooldown-t8-round225` (05:06Z) = 63 lúc mở đợt; `cooldown-t4` (04:15Z) cùng tên cũ (không hậu tố round) nên chỉ làm mới mtime, không tăng số lượng. Không còn file nào khác tới mốc 168h trong đợt 226 (file tiếp theo: cooldown-t0-round184, mtime 2026-11-24 08:48:57.953891327Z, mốc 2026-12-01 08:48:57Z — SAU hạn cứng 08:35:51Z → sang prune 98, đợt 227).
- **Đính chính hồ sơ:** dòng prune-candidates.txt do waiter ghi mang parenthetical cũ sai ("moc SAU han cung dot 226 05:35:51Z — KHONG xoa trong dot 226") — T56 đã sửa thành "(moc 168h 2026-12-01 06:00:18Z, trong dot 226 — xoa o moc +7s)" (sửa cả template trong waiter-prune97-part2.sh; DECODE đã tắt + W1 vắng lúc sửa).

## §3. Số đứng — xác minh độc lập từ `vite-lock-v2.log`

| Chỉ số | Giá trị | Cách xác minh |
|---|---|---|
| TICKET | 1.108 | `grep -c TICKET` |
| ACQUIRED | 1.096 | `grep -c ACQUIRED` |
| RELEASED | 1.082 | `grep -c RELEASED` |
| COOLDOWN | 515 | `grep -c COOLDOWN` |
| **STALE-LOCK** | **14** | `grep -c STALE-LOCK`; ACQ−REL = 1.096 − 1.082 = **14 ✓** |
| STALE-TICKET | 1 | `grep -c STALE-TICKET` (theo dõi riêng, không tính vào chuỗi đứng — chuẩn (o)-223) |

- **STALE đứng = 14** (chỉ STALE-LOCK), GIỮ nguyên so với đợt 225. So với lúc mở đợt (1.105 / 1.093 / 1.079 / 514): +3/+3/+3/+1 — đúng 3 chu kỳ lock mới của T4-226 (attempt1/2/3).
- Sự kiện lock cuối lúc đóng cờ: `t4 RELEASED hold_s=225` 06:55:28Z (attempt3) — không có lock đang giữ.
- Marker boot `~/.config/vcut-persistence-marker` **không đổi** (`cb7102c0cd6ea296759d9a5293159492`, 239 B — khớp T01-225 §10).
- **(A) 59 / green-suite 87 — GIỮ** (không có chạy sạch 120/120 mới nào trên #171 để làm căn cứ +1 — tiền lệ 211; T56 không chạy harness). **Lưu ý:** T8-226 chưa xuất hiện tới lúc T56 đóng cờ (07:12Z, không có thư mục `round226-t8/`) dù cổng POSTBOOT #171 đã mở từ 06:05:52Z — T8 chưa dùng gate; (A)/green-suite không thể +1 đợt này.

## §4. ENOSPC thô #171 — prefreeze, FINAL thuộc T2-226

- T01-226 (lúc mở đợt, theo brief): journal ENOSPC ("No space left on device", `home-assistant-ensure.service`, inotify) — prefreeze, số thô lúc đó chưa ghi.
- T56 đếm lại: 05:51Z = **22 dòng**; 06:2xZ = **36 dòng**; lúc đóng cờ 07:12:08Z = **52 dòng** (service retry ~70 s/lần: …, 07:10:40Z, 07:11:50Z — số đếm tăng theo thời gian, là số thô đang chạy). Mẫu: `Failed to add control inotify watch descriptor for control group /system.slice/home-assistant-ensure.service: No space left on device`.

- **Đây là số thô prefreeze, KHÔNG phải FINAL.** FINAL #171 thuộc T2-226 (đối chiếu prefreeze #170/#171 theo quy tắc đứng).

## §5. Kỷ luật W1 / DECODE — 0 vi phạm + sửa waiter (nợ (c)/(g)-225)

- **W1: 0 lần ghi trong cửa.** Mọi lần ghi của T56 (spawn watcher, prune, LIMITS/.done/paths) đều kiểm gate trước (marker W1 vắng cả ba đường + DECODE vắng, trừ lần xóa prune đã ghi nhận ở §2). **Cửa W1 đầu tiên của đợt 226 mở 06:33:54Z** (T4 attempt1, "CUA YEN MO"; W1-ACTIVE 94 B) và đóng sau attempt2 (RELEASED 06:41:51Z); **cửa W1 thứ hai mở 06:51:43Z** (T4 attempt3, RELEASED 06:55:28Z hold 225s). Watcher-226 v1 (38 poll) dừng 06:10:57Z — toàn bộ trước cửa. Watcher-226 v2 **bỏ qua 16 + 8 = 24 dòng log poll trong hai cửa** (xem §5).
- **DECODE: 0 lần ghi đo trong cửa.** Hai cửa DECODE-MEASURING trong đợt: (1) 05:56Z–~06:03Z; (2) ~06:31Z–~06:33Z (T2-226 đo; poller T4 đã bỏ qua check-only trong cửa theo (d)-225). Trong cửa (1), T56 chỉ có: (a) poll log của watcher-226 v1 (bookkeeping của chính poller, lệnh chỉ đọc, 0 dữ liệu đo — cùng mẫu miễn trừ F-225-T4-14); (b) xóa prune 06:00:25Z (rm 14B, không phải việc nặng — (o2)-218). Không có phép đo nào của T56 trong cửa.
- **F-226-T56-1 — Sửa watcher gắn cổng W1 cho MỌI lần ghi log (nợ (c)/(g)-225 — ĐÃ LÀM + XÁC MINH SỐNG):** watcher-226 v1 (pid 7370) ghi 1 dòng poll / 30s không kiểm marker — đúng mẫu bị siết từ đợt 226. T56 vá `replay-watch-226.sh`: mọi lần ghi log qua `log()` — kiểm CA BA đường marker W1 trước khi ghi; nếu cửa mở thì BỎ QUA dòng đó (đếm `skipped_w1`) và ghi tóm tắt khi cửa đóng. Ghi CỜ (POSTBOOT_PASS — deliverable đã khai báo) giữ nguyên printf trực tiếp (tiền lệ (c)-225). Logic `log()` đã kiểm bằng unit test độc lập (2 dòng bỏ qua khi W1 bật, các dòng còn lại ghi đủ). **Respawn:** dừng v1 bằng `watcher-stop` 06:10:46Z (v1 thoát sạch 06:11:01Z, dòng STOP 06:10:57Z) → spawn v2 pid 47061 START 06:11:06Z (ALREADY-PASS, chỉ giám sát). Khoảng dừng 9 s. **Xác minh sống:** cửa W1 thứ nhất (06:33:54Z–~06:41:51Z) — v2 bỏ qua đúng **16 dòng poll** (06:34:18Z–06:41:48Z), ghi `W1-SKIP-SUMMARY` 06:42:21Z; cửa W1 thứ hai (T4 attempt3, ACQUIRED 06:51:43Z → RELEASED 06:55:28Z hold 225s) — v2 bỏ qua thêm **8 dòng poll**, ghi `W1-SKIP-SUMMARY` thứ hai 06:55:56Z. **Tổng 24 dòng bỏ qua, 0 dòng log nào của watcher rơi trong cửa W1.**
- **Bài học:** vá file của script bash đang chạy là rủi ro (bash đọc file theo khối khi thực thi) — lần sau dừng watcher TRƯỚC khi vá, hoặc vá bản sao rồi spawn mới. Lần này không có hư hại quan sát được (poll sau khi vá vẫn đúng định dạng, thoát sạch qua watcher-stop).

## §6. Findings mới

- **F-226-T56-2 — Khoảng không-watcher 1.488 s:** watcher-225 chết theo reboot #171 ~05:24:19Z; watcher-226 START 05:49:07Z. Ngắn hơn 7.820 s của đợt trước 5,3 lần — nợ F-225-T56-2 đã trả bằng spawn ngay khi nhận brief. Boot #171 sống 24m48s không watcher là do handoff tới muộn (05:47:44Z), không phải do T56 chần chừ.
- **F-226-T56-3 — Host os-intent replay làm thay repair của T5 ở boot #171:** dpkg 2 → 1506 dòng hoàn toàn do replay của host (pid 815/6363…); poll0 PASS ngay lần đầu, không cần `--repair`. Đây là lần đầu watcher ghi cờ bằng REPLAY_DONE thuần sau một reboot giữa đợt (đợt 225 cần repair-som-quyet-h). T5-226 phán verdict chính thức replay #171.

## §7. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND226_T56_LIMITS.md` (xem md5 ở .done).
- `.done`: `hidden_files/round226-t56/.done` + `docs/PHASE9_ROUND226_T56_LIMITS.md.done`.
- Paths: `phase9-round226-t56.txt` (NUL-delimited, 1 entry: LIMITS).
- Evidence tại `hidden_files/round226-t56/`: `POSTBOOT_PASS` (315 B / `0347e08f`), `POSTBOOT_PASS-460e2ba4` (324 B / `9aa21d05`), `replay-watch-226.sh` (bản vá F-226-T56-1) + `replay-watch-226.log`, `dpkg-log-1506-frozen-5a83b732.log` (1506 dòng / `7782a374…`), `t5-postboot-poll0-5a83b732.log`, `t5-postboot-poll0-verify-226-5a83b732.log`, `prune-deleted.txt`, `prune-time.txt`, `prune-candidates.txt`, `waiter-prune97-part2.sh` + `.log`, `nohup.log`, `nohup-waiter-p2.log`.

## §8. (q) — chuỗi đếm (theo brief + §14.2-225 (q))

T10-226 trước 257 → sau 258; điều phối-226 = 259; parent-226 trước 259 → sau 260.

**Đính chính:** bản nháp đầu của T56 ghi "T10-226 trước 255 → sau 256; điều phối-226 = 257; parent-226 trước 257 → sau 258" — SAI (lấy T10-225 sau làm T10-226 trước, bỏ qua 2 nấc điều phối + parent). Chuỗi đúng theo quy ước đứng (T10-N trước = parent-(N−1) sau): T10-225 254→255, điều phối-225 = 256, parent-225 256→257, nên T10-226 trước = 257. Khớp với (q) kỳ vọng trong §153 của T01-226 — chéo kiểm độc lập.

Không push GitHub.
