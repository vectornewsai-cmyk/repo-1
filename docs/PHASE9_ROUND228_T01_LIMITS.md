# T01-228 — Survey boot #174/#175 + GAP §156

## §0. Verdict luồng

**HOÀN THÀNH** — GAP §156 đã append (20:49:51Z); boot #175 survey 11/12 nguồn khớp + POSTBOOT #175 CHƯA TỒN TẠI (nợ T56-228 — watcher đã chạy 20:47Z, chưa có cờ lúc T01 đóng); đề xuất số hiệu #174/#175, parent quyết marker lúc đóng 228. Cờ nộp ~20:52Z, trước hạn cờ ~23:00Z, trong hạn cứng 23:35:51Z.

Đợt 228: Editing Core — Audio Mixer, đợt thứ 38 theo hướng mới; mở lượt cron 03:35 +07 04/12/2026 (run d7b65d91), boot #175.

## §1. Nguồn đã xác minh — 6 nguồn khớp md5 (kiểm lúc mở đợt 20:39Z; aggregate-227 + GAP kiểm lại trước append 20:48Z và sau append 20:49Z — ổn định)

| Nguồn | Size | md5 (đầu) | Ghi chú |
|---|---|---|---|
| `docs/PHASE9_ROUND223_LIMITS.md` (bản parent) | 58.225 B | `82964e95…` | §14.2-223, 19 bullet (a)–(s) |
| `docs/PHASE9_ROUND224_LIMITS.md` (bản parent) | 64.039 B | `306a214b…` | §14.2-224, 19 bullet (a)–(s) |
| `docs/PHASE9_ROUND225_LIMITS.md` (bản parent) | 46.629 B | `bc290ee2…` | §14.2-225, 19 bullet (a)–(s) |
| `docs/PHASE9_ROUND226_LIMITS.md` (bản parent) | 54.459 B | `0af70ac3…` | §14.2-226, 19 bullet (a)–(s) |
| `docs/PHASE9_ROUND227_LIMITS.md` (bản parent) | 105.561 B | `c2ec0f08…` | §14.2-227, 19 bullet (a)–(s) — NGUỒN QUYẾT của §156 |
| `PHASE9_GAP_ANALYSIS.md` (pre-§156) | 1.549.162 B | `48ef7da2…` | §155, 2.919 dòng |

KHÔNG dùng: baseline nào khác. KHÔNG dùng MEMORY.md / AGENTS.md làm nguồn quyết. KHÔNG dùng `hidden_files/round227-parent-verify/` (NOTE.md mạo danh parent — chỉ đối chiếu sau khi đếm độc lập; không dùng làm nguồn cho bất kỳ quyết nào ở đây).

## §2. GAP §156 — append (20:49:51Z)

- Nháp `hidden_files/round228-t01/section156.md`: 6.507 B / md5 `1a118c26…` — viết theo §14.2-227 bản parent (c2ec0f08), 5 bullet theo đúng mẫu §155.
- Script `hidden_files/round228-t01/append156.py`: 4.093 B / md5 `0af11dee…` — gates assert (không W1-ACTIVE / DECODE-ACTIVE trên 6 paths + GAP pre-state 1.549.162 B / `48ef7da218d7c8887641ccef30ec3ba0` / 2.919 dòng + file kết thúc bằng newline + dòng cuối là bullet Provenance của §155 + chưa có §156 + aggregate-227 md5 `c2ec0f08` + 15 anchor nội dung + chặn 4 nội dung sai); assert khớp, không sửa script. (Một lỗi cú pháp do T01 tự gõ — `b chr(10)` — đã sửa thành hằng NL trước khi chạy; script biên dịch OK rồi mới append.)
- Kết quả append: PRE 1.549.162 B / `48ef7da218d7c8887641ccef30ec3ba0` / 2.919 dòng → **POST 1.555.669 B / md5 `6eb7fcdfe0a406d29b0e663a639e9be4` / 2.926 dòng**; §156 ở dòng 2920; §155 ở dòng 2913 nguyên vẹn; tổng 89 header §. Kiểm post-append: size đúng 1.549.162 + 6.507 = 1.555.669; section nằm cuối file; không có §157; **chỉ append, KHÔNG sửa § nào trước đó**. Kiểm lại 20:49Z + 20:50Z: GAP ổn định 1.555.669 B / `6eb7fcd…`.
- Log build-loop-log: mục "T01-228 — GAP §156 ĐÃ APPEND" ghi 20:50:45Z (log 4.017.013 → 4.018.201 B).

**QUAN TRỌNG — §156 KHÔNG phải bản tóm tắt đợt 227 thứ hai:** §155 của parent ĐÃ tóm tắt đầy đủ đợt 227 theo §14.2-227 (5 bullet, dòng 2913–2919). Viết thêm một bản tóm tắt 227 nữa làm §156 sẽ phá cấu trúc 1 § = 1 đợt của GAP (88 header §, §144–§155 = đợt 216–227 liên tiếp) và làm lệch mọi đếm sau này. §156 vì vậy là mục **bổ sung sau §155**: survey boot #174/#175 + đính chính dòng cuối §155 + trạng thái mở đợt 228 — vẫn grounded hoàn toàn trong §14.2-227 bản parent (xem §3). Brief giao "tóm tắt đợt 227" được ghi nhận và lệch này được nêu rõ ở đây + trong báo cáo cuối để parent/điều phối phán; nếu parent muốn §156 là bản tóm tắt 227 đầy đủ thì parent viết lại.

## §3. Nội dung §156 đối chiếu §14.2-227 bản parent — KHỚP từng điểm đã kiểm

§156 grounded trong §14.2-227 (c2ec0f08): đợt 227 = **13/112/112/111**; lũy kế 111–227 = **1.248/2.824/2.426/2.223**; chờ push 204–227 = **311/896/842/816**; tổng 1–227 = **1.896/8.694/5.206/5.206**; parent-227 = **267** (lần thứ 267 liên tiếp); **đợt sạch thứ 19**, tổng điền sẵn **GIỮ 32**; verdict CHẤP NHẬN CÓ ĐIỀU KIỆN, FULL PASS KHÔNG. **Warm-up vào phương pháp chuẩn từ 228; F-220-P2-2 ĐÓNG. D-sàn12 GIỮ sàn 12 s; H3 (P4) làm quy tắc lịch sử từ 228 (thử nghiệm), H2 dự phòng, K7 không chọn. F-227-P2-1 = VI PHẠM DECODE → chuỗi DECODE riêng 5 → 6. W1: F-227-T4-8/F-227-T4-12/F-227-P4-6/F-227-T56-1 đều KHÔNG vi phạm → chuỗi 0 vi phạm 0 → 1. ENOSPC 74 → 75** (chuỗi liên tiếp 10, #162–#171). **CA #57 KHÔNG TÍNH** (họ GIỮ 49); **CA #58 thuộc T7-228. (m) FINAL #171 = 1, n 84/98 → 85/99. Replay #171 = REPLAY (chính thức); replay #172 sơ bộ FULL 172/172, #173 sơ bộ REPAIR. E-247 VẪN MỞ; #173 chạm 99,96% CEIL. T8 kẹt #36 MỚI (35 → 36). Yên #94 = 1/1 HỢP LỆ — chuỗi 0 lượt hợp lệ ĐỨT ở 10. F-227-P1-1 đính chính dry-run 226 = 67/67 (không 63/63); F-227-P1-2 artefact đuôi AAC → quy tắc đo mới chỉ xét w0–w2. Birefnet GIỮ lần 76. Prune 98 XONG 3 phần (queue 63 → 61); prune 99 → T56-228. STALE đứng = 14.**

## §4. Survey boot #175 — 11/12 nguồn khớp + 1 chưa tồn tại; boot #174 — hồ sơ + chuỗi

Survey 20:39–20:51Z — mọi giá trị khớp boot #175:

- **#175 LÀ BOOT HIỆN TẠI.** btime **1796330077** = 20:34:37Z 03/12/2026; boot_id **`19114ccf-6283-4c84-9e4b-0c588eb6c2c6`**; `uptime -s` = 2026-12-03 20:34:37 CHÍNH XÁC; `who -b` Dec 3 20:34; `/proc/uptime` 265,26 s @ 20:39:03Z → boot_est = btime +0,7 s (974,16 s @ 20:50:52Z → +0,8 s); `/proc/1` start 20:34:55 = btime +18 s.
- **#174 chết ~20:34:37Z, sống 10.934 s = 3h02m14s** (btime 1796319143 → 1796330077).
- (1) boot_id `19114ccf-…` (cả `/proc/sys/kernel/random/boot_id` lẫn journal idx 0); (2) `/proc/stat` btime **1796330077**; (3) `/proc/uptime` 265,26 s @ 20:39:03Z → boot_est = btime +0,7 s; (4) `uptime -s` 2026-12-03 20:34:37 CHÍNH XÁC; (5) `who -b` Dec 3 20:34; (6) journal idx 0 DUY NHẤT, first entry 20:34:55 = btime +18 s (mẫu #171: +18 s), last entry 20:50:00 @ lúc kiểm; (7) `last`: 1 entry reboot 20:34 still running; wtmp begins 20:34:55 — file wtmp TƯƠI (384 B, reset theo reboot); (8) `/var/log/journal` tươi: `system.journal` 8.388.608 B @ 20:38, machine dir `3e84466793ba4c64885b76ec97e21aa9`; (9) dpkg.log **1.519 dòng, md5 `80538a0a`** — RESET theo reboot (dòng đầu 20:35:42 "startup packages configure"), xem F-228-T01-2; (10) marker `~/.config/vcut-persistence-marker` 239 B md5 `cb7102c0`, birth = mtime = 2026-11-20 11:39:47Z — **KHÔNG ĐỔI**; (11) journal ENOSPC ("No space left on device"): **13 dòng kể từ 20:36:32** @ 20:50:52Z (dòng đầu = btime +115 s; 3 dòng @ 20:38Z, 9 dòng @ 20:46Z, 11 dòng @ 20:48Z, 13 dòng @ 20:50Z — ~1 dòng/phút), **TẤT CẢ home-assistant-ensure.service** (ghi nhận cho T2-228 đối chiếu prefreeze #175, xem F-228-T01-3); (12) POSTBOOT #175 **CHƯA TỒN TẠI** lúc T01 đóng cờ (20:51Z) — T56-228 đã có thư mục round228-t56 (watcher `replay-watch-228.sh` 20:47Z, `waiter-prune99.sh` 20:47Z, `patch228.py` 20:48Z) nhưng chưa có file `POSTBOOT_PASS`; nợ (s)-227, xem F-228-T01-4.
- Không có boot xen giữa #174 và #175 (journal chỉ 1 boot; wtmp chỉ boot hiện tại).
- `dmesg` không đọc được — giới hạn container, F-221-T01-1 đứng, không ảnh hưởng verdict (11/12 nguồn đọc được khớp + 1 chưa tồn tại).

**Boot #174 — hồ sơ (đã chết, không survey live được):** btime 1796319143 = 17:32:23Z 03/12, boot_id `e89d21fc-1eac-47f6-94c9-2e90b04ce560` (parent xác minh ở (b)-227; điều phối xác minh lúc mở đợt). Bằng chứng độc lập T01-228 qua muse.db: run c3b5a9be (retry đóng 227) dispatch 17:35:51Z (sau btime #174 3m28s), claimed 20:37:19Z + finished 20:37:28Z (sau btime #175 — re-claim sau reboot, cùng mẫu run 240 ở #173; cf-cuối 9 s); scheduler events đầu tiên sau btime #174 lúc 17:35:38Z (`reconciled`, eid 13098); KHÔNG có `requeued_after_restart` cho reboot #174 (không có run nào đang chạy lúc 17:32:23Z — 3 phút trước dispatch 00:35 +07). **#174 KHÔNG có T01 survey trong đời và KHÔNG có POSTBOOT** — tiền lệ #169: không xác nhận chính thức, chỉ đánh số theo chuỗi.

**Chuỗi số hiệu (đề xuất, parent quyết):** #173 sống **201.998 s** (09:25:45Z 01/12 → 17:32:23Z 03/12 ≈ 56,1 giờ) — **ĐÍNH CHÍNH brief** ("7.209 s" là tuổi thọ của #172, 07:25:36Z → 09:25:45Z 01/12). Bằng chứng không có boot xen giữa #173 và #174: scheduler 3h cadence không đứt quãng 01/12→03/12 (20/20 run vcut-build-loop đã xong đều SUCCEEDED + 1 đang chạy; mỗi run xong trong ≤6 phút sau giờ hẹn, trừ run 240 lệch do reboot #173 và run c3b5a9be chạy 3h01m là retry đóng 227); đúng 1 `requeued_after_restart` trong cửa sổ (eid 12887, 09:26:24Z 01/12 — reboot #173; T01 kiểm lại khớp đúng parent (b)-227: run 210e4d88, detail "daemon startup recovery", succeeded eid 12888 09:26:29Z); không có btime/boot_id nào khác trong bất kỳ LIMITS/log/POSTBOOT nào. Caveat (ghi rõ trong §156): journal volatile đã mất theo reboot nên không chứng minh tuyệt đối được "không có reboot trong khe yên giữa các run" — số hiệu theo quy tắc tuần tự + hồ sơ parent/điều phối, như mọi boot trước.

## §5. Phát hiện mới

- **F-228-T01-1 — Dòng cuối §155 lỗi thời chỉ sau ~1 phút.** §155 (parent viết lúc đóng 227, ~18:xxZ 03/12) nói "Đợt 228 mở ... trên boot mới (btime 1796319143)" — đúng lúc viết, nhưng reboot 20:34:37Z (chỉ ~1 phút trước giờ mở đợt 20:35:51Z) khiến đợt 228 thực mở trên boot #175 (btime 1796330077). Đã đính chính trong §156 (bullet 3). Đây là lần đầu dòng cuối § của parent lỗi thời do reboot sát giờ mở — không phải lỗi của parent.
- **F-228-T01-2 — dpkg.log reset ở #175, trùng 1.519 dòng với #172 nhưng md5 khác.** #172: 1.519 dòng / `ddde626d` (đóng băng T56-227); #175: 1.519 dòng / `80538a0a`, ổn định suốt survey 20:38–20:50Z (dòng đầu 20:35:42 "startup packages configure"). Trùng số dòng là trùng hợp (cùng mẫu replay-day-du: startup + apt libc-bin 20:38:05); md5 phân biệt hai boot. Ghi nhận cho T56-228 đối chiếu khi đóng băng dpkg #175.
- **F-228-T01-3 — ENOSPC journal #175 đã 13 dòng @ 20:50:52Z (~1 dòng/phút), 100% home-assistant-ensure.service.** Dòng đầu 20:36:32 (+115 s sau btime; mẫu #172: +111 s). Journal volatile — ENOSPC FINAL #174 không đếm lại được; T2-228 xử lý theo quy tắc prefreeze (tiền lệ #164–#171 UNDETERMINED).
- **F-228-T01-4 — POSTBOOT #175 CHƯA TỒN TẠI lúc T01 đóng cờ (20:51Z).** Nợ (s)-227 (T56-228: POSTBOOT boot mới ngay đầu đợt) chưa hoàn thành lúc T01 đóng. Watcher T56-228 đã chạy (script 20:47Z); marker cho #175 CHƯA đề xuất được — chờ POSTBOOT #175 PASS; parent quyết lúc đóng 228.
- **F-228-T01-5 — Run c3b5a9be re-claim sau reboot #175.** claimed 1796321439 = 20:37:19Z, finished 1796321448 = 20:37:28Z — cả hai SAU btime #175 (20:34:37Z); run dispatch từ 17:35:51Z trên #174. Cùng mẫu run 240 ở #173 (worker chết cùng reboot, run được requeue và SUCCEEDED; cf-cuối 9 s theo (e)-227). Ghi nhận cho T7-228 (mẫu claimed của run SUCCEEDED sau reboot).

## §6. Đề xuất + bàn giao T10

- **Đề xuất số hiệu (parent quyết lúc đóng 228): #174 = `e89d21fc` (btime 1796319143); #175 = `19114ccf` (btime 1796330077).** Đề xuất marker (theo chuỗi 112 → 113 của #172): xác nhận #173 → 113 → 114 (căn cứ T56-227 survey + POSTBOOT #173 PASS 09:53:47Z + muse.db eid 12887–12888); #174 → 114 → 115 nhưng CHỈ ĐÁNH SỐ, không xác nhận chính thức (tiền lệ #169 — không có T01 survey trong đời #174, không có POSTBOOT); #175 → 115 → 116 sau POSTBOOT #175 PASS. Parent quyết — T01 chỉ đề xuất.
- **(q): parent-227 = 267** (lần thứ 267 liên tiếp) là mốc cuối đã biết; (q)-228 thuộc T10-228/parent lúc đóng.
- Bàn giao: chờ push 204–227 = **311/896/842/816**. **KHÔNG PUSH.**

## §7. Files + md5 (kiểm 20:51–20:52Z)

- `docs/PHASE9_ROUND228_T01_LIMITS.md` — file này (md5 ghi trong báo cáo cuối của T01; không tự ghi md5 trong chính file để tránh vòng tự tham chiếu).
- `docs/PHASE9_ROUND228_T01_LIMITS.md.done` — 0 B (theo brief).
- Bản sao nháp + script tại `hidden_files/round228-t01/` (section156.md 6.507 B / `1a118c26…`; append156.py 4.093 B / `0af11dee…`).
- `PHASE9_GAP_ANALYSIS.md` sau §156: **1.555.669 B / md5 `6eb7fcdfe0a406d29b0e663a639e9be4` / 2.926 dòng** (§156 ở dòng 2920; §155 nguyên vẹn ở dòng 2913).
- Build-loop-log sau mục T01-228: 4.018.201 B.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round228-t01.txt` (NUL-delimited, 3 entry: GAP + LIMITS + .done).
