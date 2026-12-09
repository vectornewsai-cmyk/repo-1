# PHASE9 — ROUND 221 — T01 LIMITS (boot survey #163 + GAP §148)

**Đợt:** 221 — Editing Core — Audio Mixer (đợt thứ 31 theo hướng mới). Mở lượt cron 21:35 +07 30/11/2026 (= 14:35:51Z, run 234), trên boot #163. Hạn cờ ~17:00Z, hạn cứng 17:35:51Z 30/11/2026.
**Nguồn quyết duy nhất:** aggregate-220 BẢN PARENT `docs/PHASE9_ROUND220_LIMITS.md` — **40.370 B / md5 `82e10b4b83ce67520082c4e96dee68c3`** — T01 kiểm trên đĩa TRƯỚC khi dùng: KHỚP. KHÔNG dùng bản T10 đóng băng 31.479 B / `67d3d431` (bản đó thiếu §14.2 của parent).
**GAP trước khi viết:** `PHASE9_GAP_ANALYSIS.md` — **2.816 dòng / 1.465.137 B / md5 `4b395cadb8adec68da6d4364e5552d6b`** — kiểm trên đĩa TRƯỚC khi sửa: KHỚP brief từng số.

## §1. Verdict — XÁC NHẬN #163 + GAP §148 ĐÃ VIẾT

- **Boot #163 XÁC NHẬN** — survey tươi 12 nguồn độc lập khớp từng số (xem §2); KHÔNG có reboot mới tới lúc đóng cờ (15:04Z). #162 chết ~13:11:28Z, sống 7.101 s.
- **GAP §148 (đợt 220) ĐÃ VIẾT** theo aggregate-220 bản parent (18 bullet quyết (a)–(r), §14.2): **2.832 dòng / 1.478.870 B / md5 `edfc37732d67b88603e008ab407d21fd`** (trước: 2.816 dòng / 1.465.137 B / `4b395cad`; +16 dòng / +13.733 B). KHỚP brief từng số.
- **POSTBOOT (ghi nhận, KHÔNG tự verdict): #163 CÓ cờ** (replay đầy đủ, poll0 13:25:10Z — theo T56-220, parent (c)-220 đã nhận); **#161 CÓ cờ REPAIR; #159 CHƯA BIẾT.** Verdict replay #163 thuộc T5-221.

## §2. Survey boot #163 TƯƠI — 12 nguồn độc lập (đo 14:57–14:58Z 30/11/2026)

| # | Nguồn | Giá trị đo | Khớp #163? |
|---|-------|-----------|-----------|
| 1 | `/proc/1` mtime (epoch) | 1796044302 (= btime + 14 s, PID 1 khởi động sau boot) | ✓ |
| 2 | `uptime -s` | 2026-11-30 13:11:28 | ✓ |
| 3 | `/proc/uptime` ×7 (cách 0,2 s) | 6416,04 → 6417,26 (tăng đều ~0,2 s/lần, không nhảy) | ✓ |
| 4 | `date -u` epoch − uptime | 1796050706 − 6416 ≈ 1796044290 (≈ btime 1796044288, lệch ≤ 2 s) | ✓ |
| 5 | `who -b` | system boot Nov 30 13:11 | ✓ |
| 6 | `last reboot` / wtmp | reboot 13:11 still running; wtmp begins 13:11:42 (chỉ 1 boot trong wtmp) | ✓ |
| 7 | `journalctl --list-boots` | chỉ IDX 0: `8219530e47814feb88f4c27f9e887380`, first entry 13:11:42Z | ✓ |
| 8 | `/proc/sys/kernel/random/boot_id` | `8219530e-4781-4feb-88f4-c27f9e887380` | ✓ |
| 9 | `systemd-analyze time` | Startup finished in 2,101 s (userspace) | ✓ (boot bình thường) |
| 10 | `dmesg -T` | KHÔNG ĐỌC ĐƯỢC — `Operation not permitted` (hạn chế container, không phải bằng chứng reboot) | — (ghi nhận, không tính) |
| 11 | `/proc/stat` btime | **btime 1796044288 = 13:11:28Z** | ✓ |
| 12 | `uptime` | up 1:46, load 0,28/0,26/0,35 | ✓ |

- **Kết luận: 11/11 nguồn đọc được KHỚP #163** (nguồn 10 không đọc được do EPERM — ghi nhận rõ, không dùng làm bằng chứng theo hướng nào). **#163 XÁC NHẬN.**
- **#162 chết ~13:11:28Z (sống 7.101 s)** — btime #162 11:13:07Z → 13:11:28Z = 7.101 s (khớp (k)-220 + T56-220: gap #162 → #163 = 7.101 s). **#163 còn sống lúc đóng cờ** (uptime 1:46 lúc 14:58Z; không có reboot mới trong đợt 221 tới lúc này).
- **Đối chiếu (p)-220:** parent ghi đợt 221 mở "trên boot #163 (boot_id `8219530e…`, `uptime -s` 13:11:28)" — **ĐÚNG, đã xác nhận lại tươi.** Không lặp lại lỗi F-220-T01-1/2 (nhãn boot trong (r)-219 lỗi thời vì viết trước reboot).
- **E-247:** #163 ghim CEIL nặng nhất từ trước (30 mẫu chính / 29 mẫu live, vẫn ghim lúc T9-220 đóng băng 14:03:19Z) — **trạng thái pin sau 14:03:19Z chưa biết, thuộc T9-221** (T56-220 đo ENOSPC #163 = 51 @14:29:32Z nhưng không ghi trạng thái pin). T01 không suy đoán.

## §3. POSTBOOT — ghi nhận hồ sơ (theo T56-220 + parent (c)-220; KHÔNG tự verdict)

- **POSTBOOT #163 CÓ cờ** (replay đầy đủ — watcher respawn 13:16:39Z, cờ ghi 13:25:10Z): verify độc lập byte-identical md5 `57f69fef`; dpkg 1.510 dòng md5 `43808fdb` (đóng băng 13:24:25Z, cửa sổ cài 13:22:46–13:24:25Z = 99 s); GST 269 plugin; lists 3 → 39; early-repair (h) KHÔNG trigger (replay xong trước hạn 13:26:28Z). Cờ `POSTBOOT_PASS` (315 B, ghi 13:25:10Z) md5 `6ec20ac9`. **Verdict replay #163 thuộc T5-221** (T01 chỉ ghi hồ sơ cờ + watcher, theo mẫu các đợt trước).
- **POSTBOOT #162 CÓ cờ** (poll0 11:39:24Z, md5 log `b44a442e` byte-identical); cờ #162 lưu sang `POSTBOOT_PASS-7af21eea` md5 `0b102261` (khớp md5 cờ gốc #162 lúc 11:39Z).
- **POSTBOOT #161 CÓ cờ — REPAIR** (poll1 09:31:18Z, log md5 `1877b508`; file cờ `POSTBOOT_PASS-c40214ca` md5 `67256639` byte-identical với cờ gốc đợt 219 — parent (c)-219 đã chấp nhận VỚI caveat repair).
- **POSTBOOT #159 CHƯA BIẾT** (không suy đoán — xem §2 T56-220).
- Tổng boot-không-cờ **GIỮ 35** (tính tới #158; #159 chưa tính) — theo parent (c)-220.

## §4. GAP §148 đã viết — đối chiếu aggregate-220 bản parent

- Nguồn: aggregate-220 bản parent 40.370 B / `82e10b4b` (§14.2, 18 bullet (a)–(r), parent viết trực tiếp — KHÔNG bị điền sẵn; xem §6).
- GAP sau khi viết: **2.832 dòng / 1.478.870 B / md5 `edfc37732d67b88603e008ab407d21fd`** (+16 dòng / +13.733 B so với trước).
- Nội dung §148 ghi đủ: verdict CHẤP NHẬN CÓ ĐIỀU KIỆN + FULL PASS 2/5; số đếm đợt 220 = 12/35/35/33, lũy kế 111–220 = 1.159/2.509/2.118/1.915, chờ push 204–220 = 222/581/534/508, tổng 1–220 = 1.807/8.379/4.898/4.898; P1 solo 35/35 + dry-run 39/39, E9a/E9b, nợ đuôi 8/24 + E10; P2 vid ≤0,078 dB, tone 0,050027 dB, nợ media tone 8 s; P3 J live 28/28, J15 offline 0/283, N11b n=12 ĐẠT 10/12, sampler v2 KHÔNG CHẠY; P4 harness 55/56 ×3 (N2a lần 24), drift 89 cụm; T8 mất cờ + T56 đóng muộn nhận bổ sung; yên #88 0/1 (chuỗi 0 lượt hợp lệ lần thứ 5); boot #162 XÁC NHẬN / #163 MỚI / replay #161 = REPAIR / số thứ tự repair #158 = #158 (F-219-T5-9 ĐÓNG); (m) FINAL #158 = 0 / #159 = 1, n 76/87 → 77/89; E-247 #163 ghim nặng nhất; RAM min 196.692 kB PHÁ kỷ lục 207.888 kB → kỷ lục mới 196.692 kB (169.860 kB đợt 210 vẫn CHƯA QUYẾT); ENOSPC 66 → 67 (tổng 11, chuỗi liên tiếp 4); CA #50 KHÔNG TÍNH, họ CA GIỮ 44, chuỗi SUCCEEDED 0 → 1; OUTAGE không mới, gap max 1.579,976 s, ngưỡng 1.580 s GIỮ NGUYÊN; W1 3 vi phạm nhẹ (chuỗi 0 vi phạm 1 → 0) + F-220-P4-1 vi phạm cờ DECODE; F-220-T01-1/2; đính chính (q) T7/P1/T9-220; nguồn gốc §14.2-220 (parent viết trực tiếp; tiến trình lạ chỉ dừng ở bước đặt script giả mạo); giao đợt 221 (run 234, boot #163).
- **Lưu ý đối chiếu (q):** parent-220 = lần thứ 239 liên tiếp (chuỗi: T10-220 236 → 237; điều phối-220 = 238; parent-220 238 → 239). T01-221 không mang chuỗi (q) riêng — chuỗi (q) thuộc T10-221/điều phối/parent.

## §5. W1 — ghi file đúng luật (bài học F-220-T2-6)

- **Gate trước khi ghi LIMITS này (gộp trong cùng lệnh exec):** `round221-t4/windows.md` KHÔNG TỒN TẠI + không có marker nào — T4-221 chưa mở cửa yên nào lúc 15:04Z → **gate SẠCH, ghi được**. Không dùng file tool để ghi (file tool không gộp kiểm gate trong cùng lệnh — đúng mẫu vi phạm F-220-T2-6).
- **GAP §148 cũng ghi bằng exec heredoc** sau khi kiểm gate tương tự (cùng lệnh, 15:04:20Z — không có windows.md/marker).
- T01-221 KHÔNG chạy việc nặng nào (không tsc/vite/render) — chỉ đọc + ghi text nhẹ, và chỉ ghi khi gate sạch. 0 vi phạm W1 từ T01-221.

## §6. Nguồn gốc + ghi chú

- **Aggregate-220 bản parent ổn định:** T01 kiểm md5 `82e10b4b` trước khi dùng (14:57Z); không phát hiện thay đổi trong lúc làm việc. Tiến trình lạ đợt 220 MỚI DỪNG Ở BƯỚC ĐẶT SCRIPT GIẢ MẠO (`/tmp/count-220-parent.py`, `/tmp/xcheck-220-parent.sh`, `/tmp/gg220-count.py` + `gg220-xcheck.sh` + `gg220-xcheck2.sh` — parent KHÔNG dùng; bản sao cách ly tại `hidden_files/round220-parent-verify/forged/`, ghi chú tại `PROVENANCE.md`) — T01 không chạm vào các file đó, không dùng làm nguồn.
- **F-221-T01-1 (ghi nhận, không phải vi phạm):** `dmesg` không đọc được trong cell này (`Operation not permitted`) — nguồn số 10 của survey ghi là "không đọc được", không tính vào 11/11 nguồn khớp. Các đợt trước trong cùng cell cũng gặp giới hạn này; không ảnh hưởng verdict vì 11 nguồn còn lại đã đủ khớp.
- **Giao tiếp:** verdict replay #163 → T5-221; E-247 #163 sau 14:03:19Z + ENOSPC #163 tiếp theo → T9-221; watcher-221 + POSTBOOT #163/#164 + prune 93 → T56-221; (m) #160/#161 THÔ (T7-220 bàn giao) → T2-221.
- **Hạn cờ:** LIMITS đóng băng 15:05Z 30/11/2026 — TRONG hạn cờ ~17:00Z (hạn cứng 17:35:51Z).

## §7. File giao phẩm

- `docs/PHASE9_ROUND221_T01_LIMITS.md` (file này) + `.done` (viết SAU khi LIMITS đóng băng).
- `PHASE9_GAP_ANALYSIS.md` §148 (đợt 220) — 2.832 dòng / 1.478.870 B / md5 `edfc3773…`.
- File paths-loop `phase9-round221-t01.txt` (2 entry: LIMITS + GAP — cả hai đều là file text repo-relative, không binary).
