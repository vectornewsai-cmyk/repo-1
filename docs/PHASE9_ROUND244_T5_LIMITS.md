# PHASE9_ROUND244_T5_LIMITS.md — Luồng REPLAY/FOLD (đợt 244)

Đợt 244 (Editing Core — đợt thứ 52 thực chạy theo hướng mới): parity preview/render — enhance lên preview (P1) + tone/volkey/đồng hồ media (P2) + playFalse guard (A) chạy DRIVER THẬT (P3/P4). Mở đợt: 11:35:51Z 06/12/2026 (18:35:51 +07). Hạn cứng: 14:35:51Z 06/12/2026. Luồng T5 (replay/pin/fold) nộp cờ lúc ~12:30Z (trước hạn cứng).

Nguồn quyết: aggregate-243 bản parent **85.132 B / `02c93467`, 279 dòng, 17 bullet (a)–(q), ĐỢT SẠCH #27, (q) parent-243 = 21** (kiểm trực tiếp trên đĩa). §14.2-243 (f): Replay #195 = FULL 172/172 EXACT (caveat log gốc mất, tiền lệ #189); chuỗi FULL #194 = 1 → #195 = 2; Pin-cuối #194/#195 = KHÔNG GHIM (FINAL); Fold GIỮ #17; E-247 VẪN MỞ. §14.2-243 (g): #196 CELL TRẦN THẬT, KHÔNG ĐƯỢC REPLAY; #197 MỚI btime 1796544399 boot_id `dfaf90ba-…`. §14.2-243 (m): Replay #196 + pin #196/#197 FINAL → T5-244 / T9-244.

Boots đợt này: **#196** btime 1796536148 = 05:49:08Z, chết 08:06:39Z, sống 8.251 s. **#197** btime 1796544399 = 08:06:39Z, chết 11:33:27Z, sống 12.408 s. **#198** btime 1796556807 = 11:33:27Z, boot_id `3ac284a3-…`, **chết 11:48:44Z (= btime #199), sống chỉ 917 s — REBOOT GIỮA ĐỢT 244, lần thứ 18 liên tiếp không lên kế hoạch** (trong lúc P3 smoke). **#199** btime 1796557724 = 11:48:44Z, boot_id `6aef000a-3fca-4f9c-91e4-351504836055` — boot hiện tại lúc T5 đóng cờ.

**Tóm tắt verdict (đề xuất — parent quyết FINAL ở §14.2-244):** Replay **#196 = KHÔNG CHẠY** (188 poll watcher + bracketing + T8/O8/T56 đồng thuận — §1a). Replay **#197 = KHÔNG ĐỦ DỮ KIỆN** (0 nhân chứng sống sót — §1b; T01-244 §4 độc lập đồng thuận). **Chuỗi FULL: #194 = 1 → #195 = 2 → #196 KHÔNG CHẠY ĐỨT về 0; #197 KĐDK không FULL → chuỗi GIỮ 0.** Pin-cuối **#196 = KHÔNG GHIM** (đề xuất FINAL — đếm độc lập KHỚP T9-244 từng số, biên MỎNG — §2). Pin **#197 = KHÔNG ĐỦ DỮ KIỆN** (0 mẫu sampler — §3). **E-247: KHÔNG có lần ghìm mới; VẪN MỞ** (§4). **Fold GIỮ #17** (kiểm lần thứ 30 — §7). **T5 tự báo 2 vi phạm DECODE** (F-244-T5-1 + F-244-T5-2 — §8; parent phán chuỗi).

## 1. Verdict: REPLAY #196 KHÔNG CHẠY + #197 KHÔNG ĐỦ DỮ KIỆN — ĐỀ XUẤT

**Tóm tắt đợt này:**
- **#196 = REPLAY KHÔNG CHẠY — ĐỀ XUẤT.** Bằng chứng watcher-grade đầy đủ: 188 poll + START + STALL-OBSERVED, TẤT CẢ đều dpkg.log 2 dòng md5 `8f5b89d4`, cache 0, lists 3, gst_sys 0; mọi khe hở đều bị kẹp bởi poll 2 dòng hai đầu; đuôi mù tối đa 27 s (off40) << replay nhanh nhất từng quan sát 115 s (#198); T8 selfcheck ×2 + O8-GATE + T56 poll0 độc lập đồng thuận trần.
- **#197 = KHÔNG ĐỦ DỮ KIỆN — ĐỀ XUẤT.** Không có nhân chứng nào sống sót quan sát trạng thái dpkg của #197 trong cả 12.408 s đời nó: không watcher, không sampler (0 mẫu), dpkg.log + history.log bị reset theo boot, 12 file ghi trong cửa sổ #197 không ghi trạng thái dpkg/cache nào, worker 08:35Z + parent đóng chỉ kiểm boot. Tiền lệ: #192 = KHÔNG ĐỦ DỮ KIỆN (FINAL, (f)-241); quy tắc hạ #187 (đuôi mù 1.212 s đã đủ hạ NOT RUN → KĐDK) — ở đây cửa mù là TOÀN BỘ đời boot.
- **#194 = REPLAY ĐẦY ĐỦ (CHÍNH THỨC — parent (f)-242 đã quyết; T5-244 KHÔNG đếm lại).**
- **#193 = REPLAY KHÔNG CHẠY (CHÍNH THỨC — parent (f)-242 đã quyết; T5-244 KHÔNG đếm lại).**
- **Chuỗi FULL (CHÍNH THỨC, nhánh (i) đã chốt): #193 KHÔNG CHẠY → 6 ĐỨT về 0; #194 FULL mở chuỗi mới #194 = 1; #195 FULL → 2; #196 KHÔNG CHẠY (nếu parent chấp nhận đề xuất) → ĐỨT về 0; #197 KĐDK (không FULL) → chuỗi GIỮ 0.** Chuỗi repair toàn cục GIỮ 12 (không có sự kiện repair nào trên #194/#195/#196/#197 — `t56-redo.log` im lặng từ #194).
- **#198/#199 — CHỈ QUAN SÁT TỪ SNAPSHOT, KHÔNG PHÁN VERDICT (verdict thuộc T56-244/T5-245 — §1c).** Snapshot #198 (1.519 dòng, md5 `c794a6a5`, 172 cài đặt, tập == #167) nay là BẢN GHI DUY NHẤT của log #198 (live log đã là #199). Snapshot #199 (1.519 dòng, md5 `d588ec10`, 172 cài đặt, tập == #167) đã đóng băng lúc 12:25:37Z.

### 1a. #196 — REPLAY KHÔNG CHẠY — ĐỀ XUẤT

Boot `a8b69959-304b-442b-954c-d167b9ed5c90`, btime 1796536148 = 05:49:08Z 06/12/2026, **chết 08:06:39Z (= btime #197), sống 8.251 s**. Bằng chứng:

- **Watcher-243 (T56-243, tiếp tục sang #196):** START mới 05:54:33Z pid 5091, init_lines=2, init_md5=`8f5b89d4`, init_mtime=05:50:02Z, cache=0, lists=3, gst_sys=0. **188 poll trên #196 (05:54:33–08:06:52Z), TẤT CẢ đều dpkg_lines=2 md5=`8f5b89d4` gst_sys=0 cache=0 lists=3** — không một poll nào khác. Cộng START + 1 dòng STALL-OBSERVED = 190 dòng chứa `boot=a8b69959`.
- **STALL-OBSERVED 06:04:35Z** (boot_age 927 s, frozen 873 s, dpkg_lines=2 — MONITOR-ONLY, KHÔNG repair): chính watcher đã gắn cờ log đóng băng từ sớm.
- **2 khe hở poll >45 s đều bị KẸP:** 211 s (06:17:36→06:21:07Z) + 2.168 s (06:21:07→06:57:15Z — trùng cửa DECODE smoke+driver đợt 243, watcher im trong lúc driver chạy). Poll ngay trước và ngay sau mỗi khe đều 2 dòng — một lần replay trong khe sẽ để lại dòng vĩnh viễn trong dpkg.log và poll sau khe sẽ thấy >2 dòng. Không có.
- **Cửa sổ đầu đời (birth→first poll 325 s) bị kẹp:** poll0 T56 (~05:57:02Z, 1.146 B, md5 `2dd74678`) CHƯA ĐỦ — FAIL libs (thiếu 5), FAIL GST (0 plugin), FAIL apt (0/13 chưa cài); init 2 dòng lúc 05:54:33Z. Một lần replay khởi động kiểu #198 (boot+171s) đã phải hiện dòng trước 05:54:33Z. Không có.
- **Đuôi mù:** poll cuối 08:06:52Z wall vs death 08:06:39Z true → naive −13 s, off33 20 s, off40 **27 s**. Replay nhanh nhất từng quan sát là 115 s (#198) — 27 s không giấu được một lần replay.
- **Độc lập đồng thuận:** T8-243 selfcheck ×2 (05:57:01Z + 07:05:04Z) đều trần — lib 6/6 THIẾU, GST 0, dpkg.log 2 dòng, apt 0/3 (F-243-T8-14); O8-GATE đo trực tiếp inspect=0/dpkg=2 lúc 07:05:56Z; T56-243: tới boot+1h08m vẫn trần, cache 0; T4 check-only FAIL 15/15; `/var/log/apt/` không tồn tại trên #196 (theo (g)-243).
- **Tiền lệ:** #193 = KHÔNG CHẠY (CHÍNH THỨC, (f)-242) với chuẩn bằng chứng tương đương (146 poll watcher). #196 mạnh hơn: 188 poll + STALL-OBSERVED + 2 selfcheck + O8-GATE. **Đề xuất parent:** chấp nhận #196 KHÔNG CHẠY.

### 1b. #197 — KHÔNG ĐỦ DỮ KIỆN — ĐỀ XUẤT

Boot `dfaf90ba-1662-48b6-b0e8-c8d5016079bf`, btime 1796544399 = 08:06:39Z 06/12/2026, **chết 11:33:27Z (= btime #198), sống 12.408 s**. Kiểm kê bằng chứng (mỗi nguồn kiểm trực tiếp):

1. **Không watcher:** watcher-243 chết 08:06:39Z (poll cuối 08:06:52Z wall, #196); watcher-244 START 11:39:15Z trên #198 — không watcher nào chạy trên #197 trong cả đời boot.
2. **Không sampler:** **0 dòng `boot=dfaf90ba`** trong CẢ 4 log sampler (round243-t9 main/live + round244-t9 main/live). Daemon T9-243 chết 08:06:39Z; sampler T9-244 chỉ chạy trên #198.
3. **dpkg.log #197 đã mất:** live log nay là #199 (dòng đầu 11:49:36Z `startup packages configure`); log #197 bị reset theo boot lúc #198 lên (11:35:40Z), rồi lại reset lúc #199 lên.
4. **history.log #197 đã mất:** reset theo boot — chỉ còn entry #199 (11:50:13–11:54:43Z); không còn entry nào trong cửa sổ #197 (08:06–11:33Z).
5. **Chỉ 12 file ghi trong đời #197** ở goal hidden_files (mtime trong [1796544399, 1796556807]): sampler/watcher last writes (#196-era, mtime wall 08:06:52–08:07:12Z) + script đếm T10-243 (`qq243-*`, ~08:14–08:24Z) + script/bản nháp parent (`rr243-*`, `my142-243-parent.md`, `PARENT-NOTE-parent.md`, 08:26–08:43Z). **Chỉ 1 file nhắc `dfaf90ba`** (`my142-243-parent.md`, (g) + (n)(14)) — và chỉ ghi btime/boot_id/`uptime -s` lúc T10 xác minh 08:16Z; regex `#197` trong 120 ký tự quanh dpkg/cache/lists/install KHÔNG khớp dòng nào trong 12 file.
6. **Worker 08:35Z (hoãn 244) + parent đóng 243 chỉ kiểm boot:** worker kiểm agg/GAP/paths/`round244-*`/`round-in-progress.md` (build-loop-log); parent kiểm `uptime -s` + btime + boot_id lúc đóng (PARENT-NOTE: "#197 MỚI (btime 1796544399)") — không ai đo dpkg/cache trên #197.
7. **muse.db `runtime.tool_calls`: 0 dòng toàn bảng** (truy vấn riêng) — nguồn NULL, không chứng minh được gì theo hướng nào; T5 ghi rõ, không giấu.
- **Cơ chế tự replay cắt cả hai chiều:** os-intent replay tự chạy ở boot trên #195 (trước boot+4m) và #198 (boot+171s) và #199 (boot+89s) — NHƯNG KHÔNG CHẠY suốt đời #196 (mục §1a). Cơ chế một mình không chứng minh được #197 có hay không replay.
- **T01-244 §4 độc lập đồng thuận:** "#197 KHÔNG survey được 12/12 — ghi rõ 'không đủ dữ kiện', KHÔNG đoán, KHÔNG cộng marker" + "cell-health #197 là KHÔNG BIẾT (unknown)". T01 liệt kê đúng các mất mát trên (journal volatile chỉ còn #198; dpkg.log/history.log reset; không selfcheck/lib/GST/apt nào cho #197). (T01-244 LIMITS 23.474 B / `e6c5e0f9`.)
- **Tiền lệ:** #192 = KHÔNG ĐỦ DỮ KIỆN (FINAL, (f)-241). #187: T5 đề xuất NOT RUN, parent hạ KĐDK vì đuôi mù 1.212 s đủ dài cho một lần replay — ở đây cửa mù là TOÀN BỘ 12.408 s đời boot, lớn hơn 10×. **Đề xuất parent:** #197 KHÔNG ĐỦ DỮ KIỆN (FINAL theo tiền lệ #192).

### 1c. #198 + #199 — SNAPSHOT QUAN SÁT (KHÔNG PHÁN VERDICT)

**#198** (btime 1796556807 = 11:33:27Z, boot_id `3ac284a3-…`, chết 11:48:44Z, sống 917 s):
- Snapshot `dpkg-log-198-live-1141Z.txt` (copy 11:42:29Z — TRƯỚC reboot, lúc gate sạch): **1.519 dòng, 112.599 B, md5 `c794a6a5`, 172 cài đặt, tập == tập #167** (thiếu = [], ngoài tập = []); cửa sổ cài 11:36:19–11:38:14Z (115 s, boot+171s..+287s); khe trong-lúc-cài max 7 s (≤ 60 s theo tiêu chí (f)-237 — KHÔNG đình trệ trong lúc cài).
- Watcher-244: **14 poll trên #198 (11:39:15–11:45:47Z), TẤT CẢ 1519/`c794a6a5`**, cache 175, lists 39, gst_sys 269; poll cuối 2m57s trước khi chết.
- **Snapshot nay là BẢN GHI DUY NHẤT của log #198** (live log đã là #199, md5 `d588ec10` ≠ `c794a6a5`). Bài học đợt 243 đã trả: snapshot lúc 11:42:29Z cứu được bằng chứng #198 khỏi reboot 11:48:44Z.
- **history.log #198 ĐÃ MẤT** (không kịp copy: cửa DECODE 11:46–11:51Z chặn ghi + reboot 11:48:44Z). Bản copy đặt tên `apt-history-198-live-1141Z.txt` thực chất copy lúc ~12:23Z trên #199 — nội dung là history #199 (52 entry 11:50:13–11:54:43Z) — **T5 đã XÓA bản sai tên** (gate sạch 12:26:36Z; nội dung giữ nguyên trong `apt-history-199-live-1225Z.txt`, md5 `71f78a6e`).

**#199** (btime 1796557724 = 11:48:44Z, boot_id `6aef000a-…` — boot hiện tại):
- Snapshot `dpkg-log-199-live-1225Z.txt` (copy 12:25:37Z, gate sạch): **1.519 dòng, 112.599 B, md5 `d588ec10`, 172 cài đặt, tập == tập #167**; cửa sổ cài 11:50:13–11:54:44Z (271 s, boot+89s..+360s); khe trong-lúc-cài max 7 s.
- Watcher-244: 10 poll trên #199; poll đầu 11:51:26Z 444 dòng (đang cài, apt pid 4221); **1.519/`d588ec10` từ poll 12:21:34Z**, cache 175, lists 39, gst_sys 269.
- history.log snapshot `apt-history-199-live-1225Z.txt`: 52 Start-Date 11:50:13–11:54:43Z, md5 `71f78a6e`.
- **Verdict #198/#199 thuộc T56-244 (POSTBOOT) / T5-245 (replay) — T5-244 KHÔNG phán.**

## 2. Pin-cuối #196 — KHÔNG GHIM (T5-244 đếm độc lập, KHỚP TOÀN BỘ với T9-244; parent quyết FINAL ở §14.2-244)

**Tóm tắt:** 0 mẫu CEIL trong 274 mẫu (2 sampler); max 6.403.936 = **99,38%** CEIL @07:43:09Z (live) / 07:43:11Z (main), gap chỉ 39.888 kB — SUÝT CHẠM nhưng KHÔNG chạm; mẫu cuối 6.239.000 = 96,82% CEIL, gap 204.824 kB, balloon ĐANG RƠI −145.252 kB/phút; tái ghim cần 41 s = 5,9×/4,1× đuôi mù off40. **Hướng: KHÔNG GHIM — với biên MỎNG hơn hẳn #194/#195 (ghi rõ dưới, parent cân).**

| | main (T9-243) | live (T9-243) |
|---|---|---|
| n / khoảng | 137, 05:51:08–08:07:12Z | 137, 05:51:08–08:07:09Z |
| CEIL-samples | 0 | 0 |
| maxbal | 6.403.936 (99,38%) | 6.403.936 (99,38%) |
| minavail | 244.188 | 249.976 |
| first | 05:51:08Z bal 4.635.828 avail 1.514.468 load1 2,68 | 05:51:08Z bal 4.635.828 avail 1.506.008 load1 2,68 |
| last | 08:07:12Z bal 6.239.000 (96,82%) avail 427.892 load1 0,66 gap 204.824 | 08:07:09Z bal 6.239.000 (96,82%) avail 423.388 load1 0,63 gap 204.824 |
| max-rise | 297.400 kB/phút (06:20:09→06:21:09Z, d=297.400) | 297.400 kB/phút (06:20:08→06:21:08Z, d=297.400) |
| last-pair-rise | −145.252 kB/phút | −145.252 kB/phút |
| đuôi mù naive/off33/off40 | −33 s / 0 s / 7 s | −30 s / 3 s / 10 s |
| tái ghim (max-rise) | 41 s (5,9× đuôi off40) | 41 s (4,1× đuôi off40) |
| burst cần / burst-max #173 | 29.260,6 kB/s = **3,18×** | 20.482,4 kB/s = **2,23×** |

- **UNION n=274, CEIL-samples=0, maxbal=6.403.936.** CEIL segments = [] cả hai sampler. Số mẫu bal ≥6M: 23 (main) / 24 (live).
- **Đối chiếu T9-244** (`t9-244-pin196.out`): n=137/137, CEIL 0/0, max 6.403.936, last 6.239.000, gap 204.824, UNION 274/0, re-pin 41 s — **KHỚP TỪNG SỐ** (T5 đếm độc lập từ cùng log gốc, không copy số T9).
- **Đính chính số T9-243:** T9-243 LIMITS §3.2 đếm n=131 (05:51:08–08:01:11Z) — phân tích của T9 đóng băng trước 6 mẫu cuối (08:02:11–08:07:12Z); full era n=137. Max 99,38% và mô tả leo gần-trần 07:33–07:54Z của T9-243 KHỚP: dải 07:33–07:54Z main n=21, peak 6.403.936 @07:43:11Z.
- **Biên MỎNG (T5 không giấu):** tái ghim 41 s chỉ gấp 4,1–5,9× đuôi mù (so với #194: 596 s / 17,5×; #195: 418 s / 83,6×); burst cần chỉ 2,23–3,18× burst-max #173 (so với #194: 12,35×; #195: 43,84×). Tuy vậy: (a) quy tắc pin-cuối chỉ đòi re-pin >> đuôi mù ở CẢ HAI sampler — 41 s >> 7 s và 41 s >> 10 s đều thỏa; (b) mẫu cuối ĐANG RƠI mạnh (−145.252 kB/phút) — để tái ghim, balloon phải đảo chiều từ rơi −145k/phút sang leo +29k kB/s (≈ +1,75M kB/phút) trong 7–10 s; (c) 274 mẫu không chạm trần lần nào. **Đề xuất parent:** Pin-cuối #196 = KHÔNG GHIM (FINAL), ghi rõ biên mỏng như trên.
- **Đuôi mù đầu đời:** birth 05:49:08Z → mẫu đầu 05:51:08Z = 120 s naive (~87 s sau hiệu chỉnh tường nhanh 33 s) — không ảnh hưởng pin-cuối (chỉ xét cuối đời).

## 3. Pin #197 — KHÔNG ĐỦ DỮ KIỆN (0 mẫu sampler)

**0 dòng `boot=dfaf90ba`** trong cả 4 log sampler (round243-t9 main/live, round244-t9 main/live). Daemon T9-243 chết cùng reboot 08:06:39Z; sampler T9-244 chỉ khởi động trên #198 (log chỉ có `boot=3ac284a3-…`). Không có n, không max, không mẫu cuối, không đuôi để tính — **KHÔNG ĐỦ DỮ KIỆN**. (T9-244 chưa nộp LIMITS lúc T5 đóng cờ — chỉ có `t9-244-pin196.py`/`.out`; pin #197 thuộc T9-244 theo dõi, T5 đối chiếu độc lập khi có log.)

## 4. E-247 — KHÔNG CÓ LẦN GHÌM MỚI; VẪN MỞ

- **Hồ sơ lần ghìm thứ 7 trên #195 ĐÃ ĐẦY ĐỦ** (parent CHẤP NHẬN ở (f)-242; T5-243 đếm độc lập KHỚP: run 65 + dip 3 mẫu + run 5, rồi XẢ HẲN xuống 68,71%) — không đổi đợt này.
- **Trên #196: KHÔNG có lần ghìm mới.** 0 mẫu CEIL trong 274 mẫu (CEIL segments = [] cả hai sampler). Dải leo gần-trần 07:33–07:54Z (21 mẫu, peak 99,38% @07:43:11Z rồi tự hạ — 2 lần leo-hạ) là dao động gần trần, KHÔNG phải ghìm (T9-243 §3.2 đồng thuận). **E-247 VẪN MỞ.**

## 5. #175–#194 — CHÍNH THỨC, GIỮ NGUYÊN, không làm lại

- #195 FULL 172/172 EXACT (CHÍNH THỨC, (f)-243); #194 FULL 172/172 EXACT (CHÍNH THỨC, (f)-242); #193 KHÔNG CHẠY (CHÍNH THỨC, (f)-242); #192 KHÔNG ĐỦ DỮ KIỆN (FINAL, (f)-241); #191 FULL (CHÍNH THỨC, (f)-241). Các verdict cũ hơn giữ nguyên theo hồ sơ các đợt trước — T5-244 KHÔNG đếm lại.

## 6. libevent + quan sát RAM-min (quan sát, KHÔNG phán)

- **libevent-2.1-7 vẫn NO candidate** (lần đo trực tiếp thứ 32 — `apt-cache policy`: Installed: (none), Candidate: (none); đo trên #199 cell đã replay).
- **RAM-min đợt 244 (quan sát):** minavail #196 = **244.188 kB** (main, @07:43:11Z, bal 99,38% CEIL) / 249.976 kB (live, @07:43:09Z) — KHÔNG phải kỷ lục (kỷ lục 180.792 kB đợt 243 GIỮ). Mẫu 169.860 kB đợt 210 vẫn CHƯA QUYẾT record-or-not (nợ riêng).
- **Snapshot #198/#199** (§1c) là quan sát cho T5-245/T56-244; T5-244 không phán verdict #198/#199.

## 7. Fold — kiểm lần thứ 30, FOLD GIỮ #17 (ledger KHÔNG đổi)

Live ledger lúc fold (~12:23Z): `/var/lib/hatch/os-intent/ledger.jsonl`, 3.107 B, md5 `ff0cbd72` — **BYTE-IDENTICAL với ledger-now-243.jsonl**; ts **1796433683** (= 2026-12-05T01:21:23Z — KHÔNG ĐỔI so với fold-243; replay #198/#199 ĐẦY ĐỦ cũng không đổi ts, như #188/#189/#191/#194/#195), added **173** (tập == #167 set + libevent-2.1-7 — KHÔNG ĐỔI so với fold #17: so sánh tập added 244 vs 243 = bằng nhau từng gói và cùng thứ tự, removed [] cả hai), sha256 field VẮNG trong JSON. Fold trên bản sao (snapshot → fold, tái tạo từ định dạng `install <added>\nremove <removed>\n` của fold-243.out): fold output **byte-identical với fold-243.out** (2.686 B, md5 `6d9c3c49`); re-fold byte-identical (xem `hidden_files/round244-t5/fold-244.out`, `fold-244-2.out` (= fold-idem), `ledger-now-244.jsonl`). Tự kiểm phương pháp: tái tạo fold từ ledger-now-243.jsonl cho đúng md5 `6d9c3c49` — KHỚP. **Ledger SỐNG QUA CẢ HAI reboot #197→#198 và #198→#199** (md5 không đổi — `/var/lib/hatch` persistent, khác với `/var/log/dpkg.log` bị reset theo cell).

**Ts ledger KHÔNG ĐỔI 1796433683** và **tập added không đổi** — không có trạng thái ledger mới; theo tiền lệ T5-228, **đây KHÔNG phải fold mới — FOLD GIỮ #17**. T5 ghi rõ cả hai số (ts không đổi + tập không đổi) để parent/T10 đối chiếu — không giấu ts sau lưng fold output (fold output không chứa ts nên byte-identical).

**Ghi chú đếm:** T5 đếm theo số lần kiểm (228 = lần 16 … 243 = lần 29, **244 = lần 30** — đợt 238/239 mất lượt nên không có lần kiểm nào khác; số lần kiểm này là số thứ tự kiểm của T5, không phải số đợt); số fold (#17) theo trạng thái ledger; cả hai đều ghi rõ để parent/T10 đối chiếu. **Chuỗi repair toàn cục GIỮ 12 (xem §1; #193/#194/#195/#196/#197 không có sự kiện repair).**

## 8. W1 / DECODE — kiểm gate theo từng pha/lần chạy + TỰ BÁO 2 VI PHẠM

**W1: 0 ỨNG VIÊN TỰ BÁO. DECODE: 2 ỨNG VIÊN TỰ BÁO (F-244-T5-1 + F-244-T5-2 — xem dưới).** T5-244 KHÔNG tự phán vi phạm thay parent — mọi ứng viên thuộc parent/T10 phán; T5 chỉ ghi đủ mtime để parent phán.

- **Gate kiểm trước mọi lần ghi — theo từng pha (quy tắc (h)-234 + (i)-230 + bài học F-235-T5-1):** 10 đường (`repo-1/W1-ACTIVE`, `hidden_files/W1-ACTIVE` (goal), `repo-1/hidden_files/W1-ACTIVE`, `hidden_files/round244-t4/W1-ACTIVE`, `hidden_files/round244-t01/W1-ACTIVE`, `hidden_files/DECODE-MEASURING` (goal), `repo-1/hidden_files/DECODE-MEASURING`, `hidden_files/round244-t4/DECODE-MEASURING`, `hidden_files/round244-t01/DECODE-MEASURING`, `repo-1/DECODE-MEASURING`) — script `check-gate244.sh` trong round dir.
- **Dòng thời gian gate đợt này (giờ wall, mtime so sánh trực tiếp được):**
  - ~11:42Z: kiểm 6 đường VẮNG → snapshot dpkg #198 11:42:29Z (**SẠCH** — trước khi marker lên).
  - 11:46:01Z: marker DECODE-MEASURING lên (P3-244 smoke).
  - **11:46:19Z: ghi `check-gate244.sh` — RƠI VÀO CỬA SMOKE, 18 s sau marker → F-244-T5-1 (xem dưới).**
  - 11:46:23Z: gate check BLOCKED (marker hiện) → T5 dừng ghi, chờ GO (vòng chờ nền).
  - 11:48:44Z: reboot #198→#199 (trong lúc smoke; marker file sống qua reboot vì nằm trên đĩa persistent).
  - 11:51:17Z: marker smoke GO; 11:51:31Z vòng chờ phát hiện vắng.
  - 11:51:38Z: gate check CLEAR (10/10 đường vắng).
  - 11:51:41Z: marker DECODE-MEASURING DAT lại (P3-244 driver trên #199 — chỉ 3 s sau lần kiểm sạch).
  - **11:52:11Z / 11:52:26Z / 11:52:31Z: ghi 3 script (`t5-244-verify-replay.py`, `t5-244-pin.py`, `t5-244-fold.py`) — RƠI VÀO CỬA DRIVER, 30–50 s sau DAT → F-244-T5-2 (xem dưới).**
  - 11:52:43Z: gate check BLOCKED → T5 dừng ghi, chờ GO (vòng chờ nền).
  - 12:21:32Z: marker driver GO (driver-244 kết thúc); 12:21:45Z vòng chờ phát hiện vắng.
  - 12:22:53Z: gate check CLEAR → chạy 3 script (.out) + copy history.log (SẠCH).
  - 12:25:37Z: gate check CLEAR → snapshot #199 (SẠCH).
  - 12:26:36Z: gate check CLEAR → xóa bản history sai tên (SẠCH).
  - 12:27:24Z: gate check CLEAR → chạy lại verify (55/55 PASS — SẠCH).
  - 12:29:41Z: gate check CLEAR → đọc T01-244 + ghi LIMITS này (SẠCH).
- **F-244-T5-1 (T5 tự báo):** file `round244-t5/check-gate244.sh` (680 B), mtime 11:46:19Z — trong cửa DECODE smoke (marker lên 11:46:01Z), không có gate-check ngay trước lần ghi (lần kiểm gần nhất ~11:42Z, trước khi cửa mở). Theo luật (7.4) mọi lần ghi trong cửa không gate-check trước đều là vi phạm, kể cả file trong hidden_files/ (tiền lệ F-243-T2-1: script trong cửa driver). T5 tự phát hiện 4 s sau (kiểm gate 11:46:23Z BLOCKED) và dừng ghi ngay; không file repo-1 nào bị chạm trong cửa này.
- **F-244-T5-2 (T5 tự báo):** 3 file script trong round244-t5 (`t5-244-verify-replay.py` 18.121 B mtime 11:52:11Z; `t5-244-pin.py` 10.784 B mtime 11:52:26Z; `t5-244-fold.py` 2.674 B mtime 11:52:31Z) — trong cửa DECODE driver (DAT 11:51:41Z), kiểm gate gần nhất 11:51:38Z đã hết hiệu lực 3 s trước DAT. Một pha ghi liên tiếp, 3 file — T5 gán 1 số cho cả pha (tiền lệ đếm theo sự kiện: F-243-P1-1 = 1 sự kiện/1 file; nếu parent đếm theo file thì là 3 vi phạm — T5 ghi rõ để parent phán). Các file được GIỮ NGUYÊN làm bằng chứng (không xóa, không viết lại — theo lệ 184/185: giữ nguyên, append đính chính).
- **Chuỗi DECODE:** 54 (parent (h)-243) → parent phán (54 → 55 nếu chấp nhận F-244-T5-1 + F-244-T5-2 là 2 sự kiện; → 57 nếu đếm theo file: 1 + 3). **T5 KHÔNG tự cộng chuỗi.**
- **W1: 0 cửa quan sát được trong lúc T5 làm việc** (marker W1 vắng ở mọi lần kiểm của T5). DECODE: 2 cửa (smoke 11:46:01–~11:51:17Z + driver 11:51:41–12:21:32Z, P3-244) — T5 chỉ ghi trong cửa ở 2 sự kiện tự báo trên; mọi lần ghi khác đều sau kiểm gate sạch.
- Daemon T9-244 append theo cadence (ram-sampler/b2watch trên #198/#199) là lớp đo lường đứng, miễn theo §7.4(a) — không phải lần ghi của T5. Watcher-244 append theo cadence 30 s cũng là lớp đo lường đứng.
- **Không có F-244-T5-x nào khác.** Không tự phán vi phạm thay parent.

## 9. Nguồn đợt này — aggregate-243 đổi KHÔNG; reboot #198→#199 giữa đợt; đối chiếu chéo T01/T56/T9

- **Aggregate-243 KHÔNG đổi trong lúc T5 làm việc** (kiểm md5/size lúc mở verify 12:22:56Z và lúc đóng: 85.132 B / `02c93467`, 279 dòng — KHÔNG đổi).
- **Reboot #198→#199 lúc 11:48:44Z GIỮA ĐỢT 244, lần thứ 18 liên tiếp không lên kế hoạch** (#197→#198 trước đợt mở là lần thứ 17); #198 sống chỉ 917 s (ngắn nhất trong chuỗi gần đây — T5 chỉ ghi số, không phán kỷ lục); chết trong lúc P3 smoke (smoke marker 11:46:01Z; DECODE-END wall 11:48:46Z ≈ true ~11:48:13Z, ngay trước reboot). Daemon T9-244 + watcher-244 chết theo reboot; watcher-244 khởi động lại trên #199 (poll đầu 11:51:26Z, 444 dòng đang cài). T01-244 nộp cờ TRƯỚC reboot này nên LIMITS T01 ghi "KHÔNG có reboot mới trong đợt 244" — nay LỖI THỜI (cùng mẫu T01 các đợt 237/240/241/242; không phải lỗi của T01).
- **Đối chiếu chéo:** T01-244 §4 (Replay #197 KĐDK — độc lập đồng thuận); T9-244 `t9-244-pin196.out` (pin #196 — đếm độc lập KHỚP TỪNG SỐ); T56-244 watcher-244 (replay #198/#199 polls + postboot poll0 `t56-postboot-poll0-3ac284a3.log` / `-6aef000a.log`); T8-243 F-243-T8-14 (cell #196 trần — độc lập đồng thuận); muse.db `runtime.tool_calls` 0 dòng (nguồn NULL — ghi rõ, không giấu).
- **T9-244 chưa nộp LIMITS lúc T5 đóng cờ** (chỉ có `t9-244-pin196.py`/`.out`); pin #197 FINAL thuộc T9-244 theo dõi (T5 đối chiếu khi có log — hiện 0 mẫu).
- **P4-244 chưa mở driver lúc T5 đóng cờ** (driver P3 GO 12:21:32Z; T5 ghi LIMITS sau kiểm gate sạch 12:29:41Z — nếu P4 mở cửa sau đó thì không liên quan tới các lần ghi của T5).

## 10. Giao phẩm

- LIMITS này: `docs/PHASE9_ROUND244_T5_LIMITS.md`
- `.done` cùng đường (`docs/PHASE9_ROUND244_T5_LIMITS.md.done`, 0 B) + `hidden_files/round244-t5/.done`.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round244-t5.txt` (NUL-delimited, 2 entry: LIMITS + .done).
- Evidence: `hidden_files/round244-t5/` (`t5-244-verify-replay.py` + `t5-244-verify-replay.out` 55 PASS/0 FAIL, `t5-244-pin.py` + `t5-244-pin.out` 16 PASS/0 FAIL, `t5-244-fold.py` + `t5-244-fold.out` + `fold-244.out`/`fold-244-2.out` (= fold-idem) + `ledger-now-244.jsonl`, `dpkg-log-198-live-1141Z.txt` 1.519 dòng md5 `c794a6a5`, `dpkg-log-199-live-1225Z.txt` 1.519 dòng md5 `d588ec10`, `apt-history-199-live-1225Z.txt` 52 entry md5 `71f78a6e`, `check-gate244.sh`).
- Stage: md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi copy (xem báo cáo cuối cho parent); mtime bản repo-1 ghi trong báo cáo cuối + stage-note tại `hidden_files/round244-t5/stage-note-244.txt`.
- Kiểm ổn định sau khi ghi: aggregate-243 + GAP (ghi trong báo cáo cuối cho parent — T5 kiểm md5/size ngay sau khi ghi cờ).

**KHÔNG PUSH.**
