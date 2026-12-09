# PHASE9_ROUND225_T5_LIMITS.md — Luồng REPLAY/FOLD (đợt 225)

**Luồng:** T5-225 (lần 1 — viết LIMITS; không redo).
**Boot:** #170 (btime 1796095190 = 03:19:50Z 01/12/2026, boot_id `460e2ba4-…`). Đợt mở trên #169; reboot giữa lúc mở đợt 03:19:50Z.
**Nguồn quyết (parent, run 238):** aggregate-220 = 40.370 B / `82e10b4b`; 221 = 49.381 B / `4e2d74e6`; 222 = 47.705 B / `1f78e6ba`; 223 = 58.614 B / `33caa827`; 224 = 59.224 B / `b9a1833b`; GAP = 1.526.656 B / `31b740e3` (prefix — T01-225 đã append §152 trong đợt này, GAP hiện 1.540.043 B / `da0ecc2e`; prefix 1.526.656 B khớp `31b740e3`, §151 nguyên vẹn byte-chính-xác). **Đã kiểm md5 cả 6 nguồn lúc 03:25Z + 03:37Z + 03:52Z + 03:55Z — KHỚP.** Không dùng MEMORY.md / AGENTS.md / `muse.db` làm nguồn quyết. Không dùng các bản giả 223/224 (57.990 B / `a9bc9b57`, 58.225 B / `82964e95`, 64.039 B / `306a214b`).
**Verify:** `verify-t5-225.py` → **51/51 PASS, 0 FAIL** (chạy 03:57:59Z; xem `hidden_files/round225-t5/verify-t5-225.out`).
**(q) theo brief điều phối:** T10-225 trước 254 → sau 255; điều phối-225 = 256; parent-225 256 → 257 — T5 không kiểm độc lập chuỗi này, không phán.

## 1. Verdict chính thức: REPLAY #168 — REPAIR, KHÔNG PHẢI replay đầy đủ

Boot `c71cef72-…`, btime 1796080681 = 23:18:01Z 30/11/2026, chết ~01:18:39Z, sống 7.238 s. **Replay KHÔNG BAO GIỜ CHẠY** — bằng chứng đóng băng đã đếm lại độc lập (`hidden_files/round224-t5/` + `round224-t56/`):

- **Chân 1 — reseed + cửa sổ cài:** dpkg.log 2 dòng đóng băng từ 23:18:49Z; host preflight im lặng 62 phút; watcher-224 spawn 00:20:45Z — **khoảng không-watcher 3.764 s, DÀI NHẤT từng ghi** (#167: 397 s; #165: 600 s+).
- **Chân 2 — tập cài:** early-repair trigger 00:20:45Z (boot+3.764 s, frozen 3.716 s, 0 proc, 2 dòng — đủ 4 điều kiện) → **106 install (tập TRÙNG HỆT repair #166, diff rỗng) + 3 upgrade** (libelf1t64, libssh-4 + **libevent-core-2.1-7t64 mới** 2.1.12-stable-9ubuntu2.2→.2.3) → **poll1 PASS 00:22:58Z** (dpkg 786, cache 109, lists 75, md5 `7ecbd170`, byte-identical watcher==T56), FLAG-WRITTEN poll=1 mode `repair-som-quyet-h` (old=`dfdcee41`); cài 00:22:38–00:22:57Z (~19 s), đầu iso-codes, cuối gstreamer1.0-plugins-bad; **109 `Setting up` distinct** (hơn #166 đúng 1 — libevent-core).
- **Chân 3 — live == snapshot (đo đợt 224, T5-224):** live dpkg 890 dòng md5 `805b6de9`, == dpkg-state 890 cặp, symdiff 0; thiếu đúng **66 gói** so với #167 = tập replay-only (172−106). (Live state đã mất cùng #168 chết 01:18:39Z — T5-225 đếm lại phần đóng băng: missing66 == replay-only set PASS từ `dpkg-live-168.txt` đóng băng.)
- **Chân 4 — history/term:** chỉ 1 entry của repair (1 Start-Date, 1 session, 109 Setting up, 0 lỗi) — KHÔNG phải 52/52 của replay đầy đủ.
- **Chân 5 — POSTBOOT + watcher:** POSTBOOT_PASS-168 md5 `8a39fd62` (cả 2 bản: T5 + T56 khớp); early-repair trigger 00:20:45Z chính là cơ chế repair (replay đầy đủ không có trigger này); GST **symlink → debroot, 269 .so, gst-inspect VẮNG** (mẫu #166, F-222-T8-3 tái hiện).

**Verdict: #168 REPAIR.** (T5-224 chỉ quan sát; verdict chính thức thuộc đợt này theo brief.)

Ghi chú về verify đợt 224: LIMITS T5-224 ghi "verify 44/44 PASS chạy lại ~01:06Z" nhưng file `verify-t5-224.out` lưu trên đĩa là bản redo 00:52 (39/44, 5 FAIL nguồn do sóng lật lúc đó). T5-225 không phán lại — đã đếm độc lập toàn bộ bằng chứng đóng băng của #168 trong verify-t5-225.py (13 kiểm §3, PASS hết).

## 2. Quan sát #169 — KHÔNG XÁC ĐỊNH ĐƯỢC (fail-closed)

Boot `07f147c2-…`, btime 1796087919 = 01:18:39Z 01/12/2026, chết ~03:19:50Z, sống 7.271 s.

- **POSTBOOT #169 KHÔNG BAO GIỜ TỚI** (T56-224 đóng 01:07:49Z trước reboot; watcher-224 chết cùng #168; T8-225 note 03:27Z xác nhận độc lập).
- **Không có watcher trong suốt đời #169** (watcher-225 spawn 03:29:14Z, trên #170).
- **Không còn bằng chứng đóng băng nào:** grep toàn cây `07f147c2` (`hidden_files/` + `repo-1/hidden_files/`, 933 s) chỉ thấy các nhắc tên trong log/note đợt 224 — KHÔNG có POSTBOOT_PASS-07f147c2, dpkg-log-169, history/term-169; `/var/log/apt` không tồn tại trên #169 (bị wipe khi reboot); dpkg.log đã reset ở #170 (2 dòng 03:20:43–44Z); 0 dòng dpkg.log trong cửa sổ #169.
- **Ledger:** không có event nào trong cửa sổ #169 [1796087919, 1796095190) — live ledger lúc quan sát chỉ có 1 dòng compacted (ts 1796084578, sha256 `07b50f2d` = fold #12).
- dpkg-state lúc #170 boot = 784 dòng (base) — không phản ánh #169.

**Verdict: replay #169 KHÔNG XÁC ĐỊNH ĐƯỢC (fail-closed) — không tính là replay, không tính là repair.** Tiền lệ #159 đợt 219. (m) FINAL #169 thuộc T2-225.

## 3. Quan sát #170 — REPAIR (verdict chính thức thuộc T5-226)

Boot `460e2ba4-…`, btime 1796095190 = 03:19:50Z 01/12/2026 (boot hiện tại).

- Watcher-225 spawn 03:29:14Z (dpkg 2 dòng md5 `65f3cfcb`, đóng băng từ 03:20:44Z, cache 0, lists 5, gst_sys 0).
- **Early-repair trigger 03:35:20Z** (boot+930 s, frozen 876 s, 2 dòng — đủ điều kiện) → verify form-B postboot check-only exit=1 (03:35:22Z) → `apt-get update` (timeout 1500; fetch chậm — tới Get:64 lúc 03:44Z; Get: azure 143 + cogentco 34, Ign 34) → **cài 03:51:17–03:51:42Z (~25 s)**, đầu iso-codes, cuối gstreamer1.0-plugins-bad → **poll1 PASS 03:51:51Z** (dpkg 786, cache 109, lists 75; md5 `08b2e5fa`; KẾT LUẬN: ĐỦ ĐIỀU KIỆN chạy WebKit) → **FLAG-WRITTEN poll=1 mode `repair-som-quyet-h` (old=`c71cef72`)**.
- **106 install + 3 upgrade** (libelf1t64, libssh-4, libevent-core-2.1-7t64 2.2→2.3) — tập install **TRÙNG HỆT repair #168 và #166** (diff rỗng, đếm độc lập); **109 `Setting up` distinct**; dpkg.log 786 dòng md5 `e2b495c7`; history 1 Start-Date 03:51:16 → End-Date 03:51:49; term 1 session.
- Live #170: dpkg-query -W **890 dòng** (= 784 base + 106) md5 `3232a5c4`; == dpkg-state 890 cặp (state viết lại 03:51:50Z sau repair), symdiff 0; thiếu đúng **66 gói** so với #167 = tập replay-only; lists 75, cache 109; GST symlink → debroot, 269 .so, gst-inspect VẮNG (mẫu #166/#168 — replay đầy đủ ở #171 sẽ vá lại nếu chạy).
- POSTBOOT_PASS-170 md5 `9aa21d05` (324 B); POSTBOOT_PASS-c71cef72 cũ lưu aside (324 B); marker `repaired-460e2ba4` tồn tại; poll1 #170 chỉ có 1 bản (T56) — không có bản watcher để đối chiếu byte-identical (watcher chỉ ghi dòng log: dpkg 786, cache 109, lists 75 — khớp).

**Ghi nhận:** repair #170 (apt-get update 03:35–03:51Z) chồng lên cửa DECODE-MEASURING 03:33–~03:42Z — thuộc watcher/T56-225, T5 không phán (xem log watcher).

## 4. Fold — kiểm lần thứ 13

Live ledger lúc fold (03:57:59Z): 2 dòng — compacted ts 1796084578 (173/0, sha256 `07b50f2d…`) + repair #170 event ts **1796097110** (106/0, sha256 `d2e67137…`). Fold trên bản sao (host `os-intent-ledger.py`): → 1 dòng compacted, ts **1796097110**, added **173** (tập GIỮ NGUYÊN cả set lẫn thứ tự — 106 ⊆ 173 đã xác minh), removed 0; re-fold byte-identical; sha256 compacted mới `900f6e2c…` (fold thật chạy ở boot #170).

**Chuỗi repair toàn cục 8 → 9 (thêm #170).**

## 5. libevent

**libevent-2.1-7 vẫn KHÔNG candidate (lần thứ 15 đo trực tiếp)**; `apt-cache policy`: Installed (none), Candidate (none), Version table rỗng. libevent-2.1-7t64 đã cài 2.1.12-stable-9ubuntu2.3 (upgrade trong repair #170).

## 6. W1 / DECODE

**W1: 0 vi phạm** (mọi lần ghi đều kiểm marker trước khi ghi; W1-ACTIVE vắng cả 3 đường ở mọi lần ghi: `repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `round225-t4/W1-ACTIVE`; DECODE-MEASURING: PRESENT 03:33:14Z–~03:42Z (nhấp nháy, tắt thoáng 03:36:26Z) — T5 KHÔNG ghi gì trong cửa đó (chỉ đọc); mọi lần ghi của T5 (script 03:46Z, freeze + verify 03:54–03:58Z, LIMITS/.done ~04:03Z) đều khi DECODE vắng, kiểm marker trước mỗi lần ghi theo (g)-223 + luật DECODE mới).

## 7. Sự cố nguồn đợt này (ghi nhận, không phán thay parent)

- Reboot giữa lúc mở đợt: #169 chết ~03:19:50Z (sống 7.271 s); #170 mới (btime 1796095190). T01-225 survey #170 + append §152 (03:45Z, 13.386 B; GAP 1.526.656 → 1.540.043 B, prefix khớp `31b740e3`, §151 nguyên vẹn).
- **MEMORY.md bị cắt mất 5 mục Đợt 219–223 lúc ~03:54Z** (33.945 B / `3105a40a` → 15.579 B / `e1d389f4`; mục Đợt 224 còn nguyên) — phát hiện qua file-watcher; parent khôi phục từ bản sao byte-chính-xác (`hidden_files/round224-parent/MEMORY-restored-0258Z.md`). T5 KHÔNG dùng MEMORY.md làm nguồn, không sửa.
- Nguồn quyết ổn định từ 03:25Z qua 5 lần kiểm tới 03:55Z (220/221/222/223/224 + GAP prefix khớp hết) — không có sóng lật mới trong đợt 225 tính tới lúc này.
- §152 (T01-225) ghi "đợt 224 KHÔNG CÓ viết lại sau khi đóng" — T5 ghi nhận nguyên văn, không phán; lưu ý sóng lật 03:16Z đã viết lại aggregate-224 (→ 64.039 B / `306a214b`) sau swap §14.2 của parent (03:08:15Z), parent đã khôi phục ~03:20Z — quyết thuộc parent/T10-225.

## 8. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND225_T5_LIMITS.md`
- `.done` cùng đường + `hidden_files/round225-t5/.done`.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round225-t5.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Evidence: `hidden_files/round225-t5/` (`verify-t5-225.py` + `verify-t5-225.out` 51 PASS/0 FAIL, ledger + fold outputs, dpkg-786-frozen-460e2ba4.log, dpkg-live-170.txt, POSTBOOT_PASS-170, poll1, repair apt log, replay-watch-225-snapshot.log).

**KHÔNG PUSH.**
