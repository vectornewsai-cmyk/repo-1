# PHASE9_ROUND224_T5_LIMITS.md — Luồng REPLAY/FOLD (đợt 224)

**Luồng:** T5-224 (lần 3 — VIẾT LIMITS; T5-224 redo đã dừng vì sóng viết lại nguồn 00:50:06Z, dữ liệu đã đủ, không đo lại).
**Boot:** #168 (btime 1796080681 = 23:18:01Z 30/11/2026, boot_id `c71cef72-…`).
**Nguồn quyết (parent khôi phục lần 2 lúc 01:03:39Z):** aggregate-220 = 40.370 B / `82e10b4b`; 221 = 49.381 B / `4e2d74e6`; 222 = 47.705 B / `1f78e6ba`; 223 = 58.614 B / `33caa827`; GAP = 1.508.994 B / `b8d8a95c`. **Đã kiểm md5 cả 5 nguồn lúc 01:05:02Z — KHỚP TỪNG SỐ trước khi viết.** Không trích dẫn (q)/(r) bản giả 223 (57.990 B / `a9bc9b57`, 58.225 B / `82964e95`); không dùng mục Đợt 222/223 trong MEMORY.md hiện tại (bản giả 33.945 B / `3105a40a`); không dùng `round222-parent-verify/` / `round223-parent-verify/`; không dùng `muse.db` làm nguồn quyết.
**Verify:** `verify-t5-224.py` chạy lại lúc ~01:06Z → **44/44 PASS, 0 FAIL** (xem `hidden_files/round224-t5/verify-t5-224.out`).

## 1. Verdict chính thức: REPLAY #167 — CHẠY THẬT

Boot `dfdcee41-…`, btime 21:17:46Z (epoch 1796073466), chết ~23:18:01Z, sống 7.215 s. Đủ 5 chân (đếm độc lập từ bằng chứng đóng băng `hidden_files/round223-t5/` + `round223-t56/`):

- **Chân 1 — reseed + cửa sổ cài:** reseed 21:18:20Z (btime+34 s) → cài đầu libaspell15 21:31:30Z (reseed→cài **790 s, KỶ LỤC MỚI**) → cài cuối libwebkitgtk-6.0-4 21:37:50Z → cài xong 21:37:52Z (cửa sổ **382 s, CHẬM NHẤT từng ghi**).
- **Chân 2 — tập cài:** **172 install + 2 upgrade** (libelf1t64 @21:32:13Z, libssh-4 @21:35:17Z); tập 172 **TRÙNG HỆT #165** (diff rỗng).
- **Chân 3 — live == snapshot:** live 956 dòng md5 `6788bc7c` = snapshot, **0 lệch**; dpkg-log md5 `6568c1ef`; ledger md5 `4a958539`.
- **Chân 4 — history/term:** history **52 lần, 0 `apt-get update`**; term **52/52 session, 174 `Setting up`, 0 lỗi**.
- **Chân 5 — POSTBOOT + watcher:** POSTBOOT poll0 21:38:45Z byte-identical 3 log, md5 `ccbebd7a`; receipt `ac2876b2…` == sha256(ledger đóng băng) — tính lại trực tiếp; watcher REPLAY_DONE + FLAG-WRITTEN poll=0 (old=`23cb1391`); **0 EARLY-REPAIR**; GST thư mục thật, 269 .so, gst-inspect CÓ (F-222-T8-3 đã được giải quyết).

**Verdict: #167 CHẠY THẬT.** Đây là verdict chính thức của đợt 224 (T5-223 chỉ quan sát live đủ 5 chân; verdict thuộc đợt này).

## 2. Quan sát #168 — REPAIR, KHÔNG PHẢI replay đầy đủ

Boot `c71cef72-…`, btime 1796080681 = 23:18:01Z 30/11. **Replay KHÔNG BAO GIỜ CHẠY:** dpkg.log 2 dòng đóng băng từ 23:18:49Z; host preflight không chạy 62 phút; cache 0, lists 3, gst_sys 0 lúc watcher khởi động.

- **Khoảng không-watcher 3.764 s** (23:18:01Z → 00:20:45Z) — **DÀI NHẤT từng ghi** (#167: 397 s; #165: 600 s+). Watcher-224 spawn 00:20:45Z (muộn do sự cố nguồn đợt này).
- **Early-repair (h) trigger 00:20:45Z** (boot+3.764 s, frozen 3.716 s, 0 proc, 2 dòng — đủ 4 điều kiện) → **106 install (tập TRÙNG HỆT repair #166, diff rỗng) + 3 upgrade** (libelf1t64, libssh-4 + **libevent-core-2.1-7t64 mới** 2.1.12-stable-9ubuntu2.2→.2.3) → **poll1 PASS 00:22:58Z** (dpkg 786, cache 109, lists 75, md5 `7ecbd170`, byte-identical watcher==T56), FLAG-WRITTEN poll=1 mode `repair-som-quyet-h` (old=`dfdcee41`); cài 00:22:38–00:22:57Z (~19 s), đầu iso-codes, cuối gstreamer1.0-plugins-bad; **109 `Setting up` distinct** (hơn #166 đúng 1 — libevent-core); update fetch azure 144 + cogentco 35 + cli.github 2 + nodesource 2.
- **Live #168:** dpkg 890 dòng md5 `805b6de9`, == dpkg-state 890 cặp (tên, phiên bản), symdiff 0; thiếu đúng **66 gói** so với #167 = tập replay-only (172−106); GST **symlink → debroot, 269 .so, gst-inspect VẮNG** (mẫu #166, F-222-T8-3 tái hiện — replay đầy đủ ở #169 sẽ vá lại); history/term chỉ có 1 entry của repair (1 Start-Date, 1 session, 109 Setting up, 0 lỗi).

**Verdict chính thức cho #168 thuộc T5-225 theo mẫu** (đợt này chỉ quan sát + ghi nhận REPAIR).

## 3. Fold — kiểm lần thứ 12

Live ledger 2 dòng — compacted **173 added / 0 removed, ts 1796067698 (không đổi)** + event repair #168: **106 added, ts 1796084578** (= 00:22:58Z). Fold trên bản sao (host `os-intent-ledger.py`): → 1 dòng compacted, ts **1796084578**, added **173** (tập GIỮ NGUYÊN cả set lẫn thứ tự — 106 ⊆ 173 đã xác minh), removed 0; re-fold byte-identical; sha256 compacted mới `07b50f2d…` (fold thật chạy ở boot #169).

**Chuỗi repair toàn cục 7 → 8 (thêm #168).**

## 4. libevent

**libevent-2.1-7 vẫn KHÔNG candidate (lần thứ 14 đo trực tiếp)**; libevent-2.1-7t64 đã cài 2.1.12-stable-9ubuntu2.3.

## 5. W1 / DECODE

**W1: 0 vi phạm** (mọi lần ghi đều kiểm marker; W1-ACTIVE vắng cả 3 đường; DECODE-MEASURING nhấp nháy 00:50–00:51Z trong cửa P3-224 — các lần ghi của T5 đều là text nhẹ, kiểm marker trước khi ghi, theo (g)-223).

## 6. Chuỗi (q) — ĐÍNH CHÍNH

**T10-224 trước 251 → sau 252; điều phối-224 = 253; parent-224 trước 253 → sau 254.** (Con số 252→253 trong tóm tắt điều phối ban đầu SAI +1; LIMITS T7-224 ghi sai chuỗi này — T10 đính chính, không copy.)

## 7. Chuỗi ENOSPC — ĐÍNH CHÍNH

Chuỗi ENOSPC là **69 → 71** theo (d)-223 bản parent (hai boot #165+#166 được quyết FINAL trong đợt). Con số "69→70" trong đính chính trước của parent là LỖI — bỏ qua, dùng 69→71.

## 8. Sự cố nguồn đợt này (ghi nhận, không phán thay parent)

- Sóng viết lại 00:11:12Z (220/221/222 → bản B), 00:12:36Z (223 → bản giả v1 57.990 B / `a9bc9b57`), 00:16:23Z (MEMORY.md), 00:18:00Z (AGENTS.md), 00:23:21Z (GAP → 1.508.288 B / `79ec6127`), sóng thứ 3 lúc **00:50:06Z** (cả 5 nguồn trong ~0,5 s — 223 → bản giả v2 58.225 B / `82964e95`).
- Parent khôi phục lần 1 lúc 00:30:36Z–00:31:56Z, lần 2 lúc **01:03:39Z** (tái tạo byte-chính-xác). LIMITS này viết sau khi kiểm md5 khớp bản parent lúc 01:05:02Z + verify 44/44 PASS.
- T5-224 gốc + T5-224 redo đều dừng đúng luật (không viết LIMITS); lần này (lần 3) chỉ viết LIMITS từ dữ liệu đã xác minh, không đo lại.

## 9. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND224_T5_LIMITS.md`
- `.done` cùng đường.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round224-t5.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Evidence: `hidden_files/round224-t5/` (`verify-t5-224.py` + `verify-t5-224.out` 44 PASS/0 FAIL, ledger + fold outputs, dpkg-786, repair apt log, poll1, POSTBOOT_PASS-168, replay-watch-224.log, dpkg-live/state-168).

**KHÔNG PUSH. Chờ push 204–223 = 260/666/616/590 (theo (b)-223 bản parent).**
