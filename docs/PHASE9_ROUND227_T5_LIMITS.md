# PHASE9_ROUND227_T5_LIMITS.md — Luồng REPLAY/FOLD (đợt 227)

**Luồng:** T5-227 (lần 1 — viết LIMITS; không redo).
**Boot:** #172 (btime 1796109936 = 07:25:36Z 01/12/2026, boot_id `11d65114-…`). Đợt mở trên #172; reboot #171→#172 giữa lúc T8-226 chạy harness 07:25:36Z.
**Nguồn quyết (parent, run 240):** agg-220 708fef18, agg-221 0258e7a2, agg-222 7044a2ed, agg-223 82964e95, agg-224 306a214b, agg-225 bc290ee2, agg-226 0af70ac3; GAP 1.534.003 B / `46838cd5` (2.904 dòng); MEMORY.md 21.453 B / `2194836d`. **Đã kiểm md5 cả 7 aggregate + GAP + MEMORY.md lúc 08:37Z (đầu đợt), 08:39Z và 08:40Z — KHỚP baseline** (GAP chỉ đổi bởi append §154 HỢP PHÁP của T01-227, xem §7). Tranh chấp tác giả ĐÃ NGÃ NGŨ từ (q)-223: narrative của parent là ĐÚNG. KHÔNG dùng `hidden_files/round225-parent-verify/` làm nguồn (đã xác định giả mạo đợt 226). Không dùng MEMORY.md / AGENTS.md / `muse.db` làm nguồn quyết (trừ truy vấn token_usage §5).
**Verify:** `verify-t5-227.py` → **71/71 PASS, 0 FAIL** (chạy lần cuối 08:40:35Z; xem `hidden_files/round227-t5/verify-t5-227.out`). Lần chạy đầu 08:40:21Z FAIL 1 check do script chưa tính dấu `\n` phân cách trước §154 — đã sửa check (tail = LF + section154.md, md5 khớp) và chạy lại 71/71.
**(q) theo brief điều phối:** T10-227 263→264; điều phối-227 = 265; parent-227 265→266 — T5 không kiểm độc lập chuỗi này, không phán.

## 1. Verdict chính thức: REPLAY #171 — REPLAY (đầy đủ, 171/172)

Boot `5a83b732-…`, btime 1796102641 = 05:24:01Z 01/12/2026, chết ~07:25:36Z, sống 7.295 s, ĐÃ XÁC NHẬN (marker 111→112). **Host replay CHẠY THẬT** — bằng chứng đóng băng đã đếm lại độc lập (`hidden_files/round226-t5/` + `round226-t56/`):

- **Chân 1 — reseed + cửa sổ cài:** dpkg.log đóng băng 1.506 dòng md5 `7782a374`; 2 dòng startup 05:24:53–54Z; cài đầu tiên 05:36:52Z (libaspell15) → cài cuối 06:05:03Z (libwebkitgtk-6.0-4) → triggers libc-bin cuối 06:05:10Z; payload thoát, 0 apt/dpkg còn chạy lúc 06:06Z.
- **Chân 2 — tập cài:** **171 gói** (đếm độc lập) = đủ 106 gói repair + **65/66 gói replay-only**; **0 gói ngoài tập #167**; thiếu duy nhất **`libgtk-4-media-gstreamer`** (chỉ là Recommends của libgtk-4-1; candidate TỒN TẠI 4.14.5+ds-0ubuntu0.10; trạng thái `unknown ok not-installed`): **0 dòng trong dpkg.log + 0 phiên trong history.log nhắc tới nó** — replay không hề đụng tới gói này bằng bất kỳ apt call nào. **Nguyên nhân CHƯA XÁC ĐỊNH ĐƯỢC** (T5-226 đã thử tìm nguồn payload loop, không suy đoán). Nợ này ĐÃ ĐƯỢC TRẢ MỘT PHẦN ở #172: gói đó được cài 07:37:36Z, tập #172 = 172/172 (xem §2).
- **Chân 3 — live == snapshot (đo đợt 226, T5-226; T5-227 đếm lại từ bản đóng băng):** live dpkg 955 dòng md5 `8de20f52` (= 784 base + 171); live-171 − live-167 = ∅; live-167 − live-171 = {libgtk-4-media-gstreamer} duy nhất. (Live state đã mất cùng #171 chết 07:25:36Z.)
- **Chân 4 — history/term:** **51 phiên** trong history.log đóng băng cho 171 gói cài (nhiều gói vào theo dependency trong cùng transaction + các lần lặp sau skip vì đã cài — khớp cơ chế loop của payload); 0 phiên nhắc libgtk-4-media-gstreamer. Term.log: không kiểm lại được (file đã reset ở #172); không phải blocker — history + dpkg đóng băng đủ chứng.
- **Chân 5 — POSTBOOT + watcher + marker:** POSTBOOT_PASS-171 315 B / md5 `0347e08f`; **poll0 PASS** ("KET LUAN: DU DIEU KIEN chay WebKit"); **GST là thư mục thật (apt), KHÔNG phải symlink** — mẫu replay đầy đủ (ngược với repair #166/#168/#170); **gst-inspect-1.0 CÓ MẶT** (vắng ở mọi repair); 269 .so; lists 28, cache 174 .deb. Watcher-226: **KHÔNG có EARLY-REPAIR TRIGGER** (dpkg.log không hề đóng băng trong suốt replay); **FLAG-WRITTEN 06:05:52Z mode `replay-day-du` poll=0 (old=`460e2ba4`)** — poll=0 (không phải repair poll=1). POSTBOOT_PASS-460e2ba4 mang sang md5 `9aa21d05`.
- **Journal #171 KHÔNG CÓ** (volatile — `journalctl --list-boots` chỉ liệt kê #172; verdict không dựa vào journal).

**Verdict: #171 REPLAY.** Đủ mọi marker phân loại replay đầy đủ (tập cài vượt repair 106 → 171, GST thật, gst-inspect có, FLAG poll=0 replay-day-du, live == snapshot trừ 1 gói); 1 gói thiếu là Recommends chưa rõ nguyên nhân, không đổi phân loại. (T5-226 chỉ quan sát; verdict chính thức thuộc đợt này theo brief.)

## 2. Quan sát #172 — REPLAY ĐẦY ĐỦ, 172/172 (verdict chính thức thuộc T5-228)

Boot `11d65114-…`, btime 1796109936 = 07:25:36Z 01/12/2026 (boot hiện tại).

- **Host replay CHẠY THẬT** (preflight-opportunistic chạy ngay từ boot): dpkg.log 2 dòng startup 07:26:22–23Z → cài đầu tiên 07:36:56Z (libaspell15) → cài cuối 07:38:43Z (libwebkitgtk-6.0-4) → triggers libc-bin cuối 07:38:44Z; payload thoát, 0 apt/dpkg còn chạy lúc 08:38Z. **Cửa sổ cài chỉ ~108 s** (so với ~28 phút ở #171) — cache .deb đã ấm (175 .deb, mang sang từ #171: 174 + 1), không còn tải lại.
- **172/172 gói của tập replay đầy đủ #167** (đếm độc lập từ `/var/log/dpkg.log`, 1.519 dòng, md5 `ddde626d`): **tập cài == tập #167 CHÍNH XÁC** (symdiff 0); **libgtk-4-media-gstreamer ĐÃ CÀI 07:37:36Z** — gói thiếu duy nhất ở #171 nay đủ; 0 gói ngoài tập #167; 0 gói ngoài ledger compacted 173; 3 upgrade (như mọi đợt).
- **Live == snapshot:** live dpkg **956 dòng** (= 784 base + 172) md5 live-set == live-167 **CHÍNH XÁC** (symdiff 0 cả hai chiều); `/var/lib/hatch/os-intent/dpkg-state.txt` 956 dòng md5 `2d94df68`, tập == live dpkg.
- **History:** **52 phiên** trong history.log (tất cả 07:36:56–07:38:43Z, file reset ở boot #172 — 0 phiên 05:xx còn lại); libevent-2.1-7t64 cài 07:37:15Z + upgrade libevent-core-2.1-7t64 2.2→2.3 cùng phiên. **Ledger libevent-2.1-7 (không candidate) KHÔNG BAO GIỜ được gọi tên** — 0 lần nhắc chính xác trong history/dpkg của cả #171 lẫn #172 (xem §4 — đính chính "fail 1 lần theo thiết kế" của T5-226: không có bằng chứng fail nào trong bản ghi).
- **Watcher-227 + POSTBOOT:** watcher-227 spawn 08:39:10Z pid 300071 — **khoảng không-watcher 4.414 s** (07:25:36Z → 08:39:10Z; dài hơn 1.488 s đợt 226 — nhưng replay đã xong 07:38:44Z nên khoảng trống không bỏ lỡ replay; watcher đọc trạng thái đóng băng lúc init: dpkg 1519 md5 `ddde626d`, cache 175, lists 30, gst_sys 269). **KHÔNG có EARLY-REPAIR TRIGGER**; **REPLAY_DONE 08:39:10Z → FLAG-WRITTEN 08:39:11Z mode `replay-day-du` poll=0 (old=`5a83b732`)**. POSTBOOT_PASS (#172) 315 B / md5 `cd362ca6`; **poll0 PASS** ("KET LUAN: DU DIEU KIEN chay WebKit"); **GST thư mục thật, 269 .so; gst-inspect-1.0 CÓ MẶT**; lists 30 (hơn #171 đúng 2), cache 175 .deb. POSTBOOT_PASS-5a83b732 mang sang md5 `0347e08f`.
- **Kết luận quan sát: #172 là REPLAY ĐẦY ĐỦ (172/172 — lần đầu tiên đủ trọn tập kể từ #167).** Verdict chính thức thuộc T5-228 theo brief — bằng chứng đã đầy đủ (dpkg live + snapshot dpkg-state + poll0 + FLAG replay-day-du); T5-228 chỉ còn xác nhận phân loại + kiểm tính ổn định sau reboot tiếp theo (nếu có).

## 3. Fold — kiểm lần thứ 15

Live ledger lúc fold (08:40Z): 1 dòng compacted, ts **1796097110**, added **173** (tập == #167 set + libevent-2.1-7, đã xác minh), removed 0; sha256 `900f6e2c…` (== kết quả fold #13/#14). Không có event mới kể từ fold #14 (replay #171 và #172 đều bị silence recorder nên không ghi ledger — đúng thiết kế). Fold trên bản sao (host `os-intent-ledger.py`): → **byte-identical với ledger live (idempotent)**; re-fold byte-identical.

**Chuỗi repair toàn cục GIỮ 9 (không thêm — #171 là replay đầy đủ, không phải repair; #172 quan sát sơ bộ cũng là replay đầy đủ).**

## 4. libevent

**libevent-2.1-7 vẫn KHÔNG candidate (lần thứ 17 đo trực tiếp)**; `apt-cache policy`: Installed (none), Candidate (none), Version table rỗng. libevent-2.1-7t64 đã cài 2.1.12-stable-9ubuntu2.3 (cài lại ở cả #171 05:39:31Z và #172 07:37:15Z).

**ĐÍNH CHÍNH (so với T5-226 §2):** "libevent-2.1-7 nằm ở vị trí 169/173 trong ledger; replay tới đó sẽ fail 1 lần theo thiết kế (receipt withheld)" — **KHÔNG có bằng chứng.** Kiểm lại độc lập: 0 lần nhắc chính xác `libevent-2.1-7` (không t64) trong history-171.txt (51 phiên), history.log #172 (52 phiên), dpkg-1506-frozen (1.506 dòng) và dpkg.log #172 (1.519 dòng). Vòng lặp replay **không gọi tên gói này** — nó cài libevent-2.1-7t64 (bản t64) thay thế. Vị trí 169/173 trong ledger chỉ là thứ tự liệt kê, không phải bằng chứng có lần fail. Ghi rõ để T5-228/T56 không trích lại "fail theo thiết kế" như sự thật đã đo.

## 5. token_usage — kiểm lại (cùng T2-227) + E-247 one-shot trên #172

**`agent.token_usage`: 0 dòng, min/max `created_at` NULL/NULL** (truy vấn `muse.db` mới lúc ~08:44Z 01/12/2026: `SELECT COUNT(*), MIN(created_at), MAX(created_at) FROM agent.token_usage`). **WIPE lần 2 VẪN TỒN TẠI (3.009 → 0, bảng trống) — KHÔNG có bằng chứng wipe lần 3** (bảng vẫn rỗng từ lần wipe 2; một lần wipe lại trên bảng đã rỗng thì không phân biệt được — ghi rõ giới hạn này, không khẳng định "wipe lần 3" hay "không có"). T2-227 chưa nộp cờ lúc T5 đóng (thư mục `round227-t2/` chưa tồn tại lúc 08:39Z) — kiểm này của T5 là độc lập; T2-227 kiểm lại theo (n)-226 khi nộp.

**E-247 — pin trên #172 (one-shot, T9-227 sở hữu phép đo liên tục):** CEIL = 6.443.824 kB. Hai điểm đo độc lập của T5 (đọc `/proc/meminfo`, cùng phương pháp T9): 08:39:25Z Balloon **4.477.744 kB = 69,5% CEIL** (MemAvailable 1.490.572 kB, load1 5,25); 08:40:22Z Balloon **4.170.460 kB = 64,7% CEIL** (MemAvailable 2.118.344 kB); 08:40:35Z Balloon 4.170.460 kB = 64,7% CEIL (MemAvailable 1.953.184 kB). **KHÔNG GHIM CEIL ở bất kỳ điểm đo nào; balloon ĐANG XẢ** (69,5% → 64,7% trong 57 s). Đây là 3 điểm rời rạc, KHÔNG phải verdict liên tục — chuỗi không-pin + pin-cuối #171 thuộc T9-227 (daemon T9-227 đã chạy, `round227-t9/ram-sampler.log` tồn tại). Ghi chú: điểm cao nhất T5 từng đo một lần trên #172 (69,5%) thấp hơn max 87,1% CEIL của #171 (T9-226).

## 6. W1 / DECODE

**W1: 0 vi phạm. DECODE: 0 vi phạm, 0 tự báo.**

Mọi lần kiểm marker đều vắng ở cả 6 đường (`repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE`, `round227-t4/W1-ACTIVE`, `repo-1/DECODE-ACTIVE`, `hidden_files/DECODE-ACTIVE`, `round227-t4/DECODE-ACTIVE`) tại các thời điểm 08:38Z, 08:39:43Z, 08:40:13Z, 08:40:46Z — mỗi lần kiểm ngay trước một lần ghi (script verify, chạy verify, LIMITS/.done/paths). Mọi lần ghi của T5 đều là deliverable đã khai báo (script verify + .out + fold copies trong `hidden_files/round227-t5/`, LIMITS + .done + paths) và đều ngoài cửa (không có cửa nào mở trong lúc T5 làm việc). Không có F-227-T5-x. (F-226-T5-1 đợt trước: parent đã phán KHÔNG vi phạm theo (d)-225 — xem aggregate-226 bản parent §14.2.)

## 7. Nguồn đợt này — GAP §154 append HỢP PHÁP; KHÔNG có sóng lật trong lúc T5 làm việc

**GAP đổi đúng 1 lần trong lúc T5 làm việc — append §154 HỢP PHÁP của T01-227:** GAP 1.534.003 B / `46838cd5` (baseline lúc mở) → **1.541.235 B / `79c8fa63`** lúc 08:39Z; prefix 1.534.003 B đầu md5 vẫn `46838cd5`; phần thêm = `\n` + `section154.md` (7.231 B, md5 `dc029479`, khớp byte-chính-xác với file `hidden_files/round227-t01/section154.md`); tổng = baseline + 7.231 + 1. T01-227 dùng `append154.py` (có gate kiểm pre-state); T01 chưa nộp LIMITS lúc T5 đóng (thư mục `round227-t01/` mới có `append154.py` + `section154.md`). **Đây là append hợp pháp theo luật dừng trong brief — T5 KHÔNG dừng viết.**

**KHÔNG có sóng lật nào trong lúc T5 làm việc (08:37–08:41Z):** cả 7 aggregate giữ nguyên md5 qua 3 lần kiểm (08:37Z, 08:39Z, 08:40Z); MEMORY.md giữ 21.453 B / `2194836d` (khớp baseline lúc mở); AGENTS.md + build-loop-log không bị động trong cửa làm việc của T5.

**ĐÍNH CHÍNH — nhãn "§14.2 giả" trong T5-226 §7 là SAI:** T5-226 ghi bản aggregate-225 46.629 B / `bc290ee2` xuất hiện 05:57:31Z là "§14.2 giả … đảo ngược quyết của parent". Theo đính chính của parent (build-loop-log, mục "Đợt 226 — PARENT ĐÓNG THẬT") + baseline brief đợt 227, **46.629 B / `bc290ee2` CHÍNH LÀ aggregate bản parent** (19 bullet §14.2 (a)–(s)); bản bị cách ly là 43.837 B / `2daf2cdb` (bản điền sẵn #31). T5-226 đã đọc §14.2-225 bản 43.837 B lúc đầu đợt và gọi nó là "bản parent" — nhãn đó sai theo quyết của parent, nhưng mọi quyết số liệu của T5-226 (verdict #170, quan sát #171, fold) không dựa vào nội dung §14.2-225 nên không ảnh hưởng. T5-227 ghi đính chính này để T5-228 không trích lại nhãn sai.

## 8. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND227_T5_LIMITS.md`
- `.done` cùng đường (`docs/PHASE9_ROUND227_T5_LIMITS.md.done`, 0 B) + `hidden_files/round227-t5/.done`.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round227-t5.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Evidence: `hidden_files/round227-t5/` (`verify-t5-227.py` + `verify-t5-227.out` 71 PASS/0 FAIL, ledger-now-227 + fold outputs, fold-idem-227).

**KHÔNG PUSH.**
