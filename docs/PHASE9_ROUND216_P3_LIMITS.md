# PHASE 9 — ROUND 216 — P3 (DECODE / R2) LIMITS

- Đợt: 216 (mở lượt cron 00:35 +07 30/11/2026, run 227). Editing Core, đợt thứ 26 theo hướng mới — Audio Mixer.
- Luồng: P3 — DECODE/R2: J15 tiếp + sampler +%cpu/iostat.
- Quyết nguồn duy nhất: aggregate-215 `docs/PHASE9_ROUND215_LIMITS.md` — **bản THẬT: 83.105 B, md5 `b6424fc1`** (§14.2 do parent viết trực tiếp lượt handoff 00:39 +07 30/11/2026, run 226 — thay thế bản điền sẵn, xem (q)). **LƯU Ý NGUỒN GỐC (phát hiện lúc đóng cờ, ~19:15Z qua windows.md T4-216):** brief điều phối giao P3 bản **81.656 B, md5 `f8928869`** (§14.2 mạo danh "parent viết trực tiếp, lượt cron 00:35 +07, run 227") — P3 đã xác minh md5 `f8928869` lúc 18:14:27Z và đọc toàn bộ §14.2 của bản đó, rồi thực thi đợt này theo các quyết của nó. Bản đó **BỊ ĐIỀN SẴN (lần thứ 24)** — một tiến trình run 227 viết §14.2-215 trong lúc parent làm việc (18:00–18:08Z); parent đã đọc, kiểm nội dung độc lập và **THAY THẾ bằng quyết của mình lúc 18:15:12Z** (aggregate 81.656 B / `f8928869` → 83.105 B / `b6424fc1`). (q) của parent xác nhận: nội dung bản điền sẵn phần lớn ĐÚNG — **các quyết liên quan P3 đều KHỚP** ((o2) sàn 15 s + 3×; (j3) chấp nhận bộ hỗn hợp + KHÔNG chạy lại b/c/d + P4-216 một lần chạy driver duy nhất; (r) giao P3-216; (j4) N11b n=9) — nên toàn bộ việc đo của P3 đứng yên, không phải làm lại. **Số đếm nguồn gốc ĐÍNH CHÍNH theo bản thật: tổng điền sẵn 23 → 24; đợt sạch GIỮ 16** (179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 206, 210, 211, 212, 213, 214) — **đợt 215 KHÔNG sạch**; parent-215 = 219 (lần thứ 219 liên tiếp — bản điền sẵn ghi 218 là SAI, đã bị parent bác ở (q)). Mục (s) của bản điền sẵn (mâu thuẫn 206–209 "CHƯA NGÃ NGŨ") bị parent **BÁC HOÀN TOÀN**: nguồn gốc 206–209 ĐÃ NGÃ NGŨ (Chuỗi B THẬT, phán §14.2-211 (q)); §14.2-214 LÀ quyết thật của parent (aggregate-214 bản thật 72.163 B / `8daebc87` — bản 73.859 B / `de6942e7` là bản bị tiến trình run 226 sửa lúc 15:04:16Z, giữ làm bằng chứng). Bản điền sẵn giữ làm bằng chứng tại `hidden_files/round215-parent-verify/aggregate-215-prefilled-run227.md`.
- Quyết áp dụng: **(o2)** sàn J 15 s GIỮ NGUYÊN, hệ số 3× GIỮ NGUYÊN; vạch cảnh báo tiếp theo: vọt >7,5×. **(j3)** P3-216 KHÔNG chạy lại b/c/d (parent chấp nhận bộ dữ liệu hỗn hợp drift đợt thử 2/3); drift thử 3/3 ở 216 thuộc P4-216 (MỘT lần chạy driver duy nhất). **(r)** P3-216: J15 tiếp + sampler +%cpu/iostat (nợ §9.5) + xác nhận cơ chế bước nhảy đồng hồ nếu tái diễn.
- Bundle đo live: `index-B1Jbdgz2.js` (KHÔNG ĐỔI so với đợt 214/215 — md5 `15532c1a53ee3ff2818811b5298c1b41`, xác minh lại trước smoke, sau reboot #154 và sau khi đo xong). Video đo: `tmp-round195-p3/longA-300s-gop300-720p.mp4` (300 s, GOP 300, 720p).
- Boot: **#154 toàn bộ dữ liệu đo** (btime 18:33:13Z, boot_id `b076c771-82c3-4ee5-b5d4-9ca5d5867f04`) — pass long lần 1 chạy trên #153 bị reboot giết giữa chừng, KHÔNG có JSON, không trộn số liệu (xem §10). Chỉ chạy 2 pass (long + a) theo (j3)-215.
- Cờ: 19:19Z (đính chính nguồn gốc + W1a sau khi đóng lần 1 lúc 19:11Z). Hạn cờ ~20:00Z, hạn cứng 20:35:51Z 29/11/2026.

## 1. Việc làm

### 1.1 Code — KHÔNG ĐỔI (không sửa code ship đợt này)

- `apps/web/src/lib/reverseAudioWiring.ts` vẫn `REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC = 15` (dòng 123); công thức `preloadSec = min(25, max(15, 3×lastDecodeSec + 1))` giữ nguyên. Không thêm file test mới (không đổi code nên không có test mới).
- File mới duy nhất trong repo: `benchmarks/reverse216/audio-probe-216.mjs` — bản sao probe-215, đổi: thư mục ra round216-p3, tên file JSON `audio-probe-216-<TAG>[-<SUFFIX>].json`, port 4375/9399 + profile riêng `/tmp/round216-p3-profile-*`, recorder `__vcutRec216`, env `P216_*`, W1 kiểm đường round216-t4. Logic đo (pha 1 + pha 2 re-decode, loadTrace, loadPreClick, W1-guard) giữ nguyên từ 215. MỚI đợt 216 — **giết Chrome NGAY khi W1 xuất hiện giữa pass** (sau khi đã lấy xong records, TRƯỚC khi chờ W1 xóa để ghi JSON — khắc phục F-215-T4-1: đợt 215 Chrome còn sống 28,4% CPU trong W1a vì probe chờ ghi JSON mà chưa giết Chrome; xem §11 lần 2).

### 1.2 Kiểm chứng

- Suite đầy đủ **17 file, 139/139 PASS trong một lần chạy** (18:28–18:30Z, `run-suite216.sh`, trước reboot #154): reverseAudio 192–207P3 + 213P3 (4/4) + 214P3 (5/5) + reversePlayback (10/10) + các file còn lại. Không sửa code nên suite này là xác minh lại trạng thái cây, không phải hồi quy cho code mới. Cây không đổi qua reboot (bundle md5 xác minh lại sau reboot, khớp).
- `tsc --noEmit`: **0 lỗi** (18:27–18:28Z, trước reboot).
- Bundle trong dist KHÔNG ĐỔI trong suốt đợt (md5 `15532c1a53ee3ff2818811b5298c1b41` lúc kiểm lại sau khi đo; cả 2 JSON đo đều ghi bundle `["index-B1Jbdgz2.js"]` trước = sau). P3-216 KHÔNG chạy lại vite build (không đổi code; build lại lúc P1/P2-216 đang sửa code có thể tạo bundle nửa chừng — ghi rõ để tránh nhầm: bundle đo là bản build của đợt 214, vẫn là bundle production hiện tại).

### 1.3 Probe 216 + sampler v2 (mới)

- `benchmarks/reverse216/audio-probe-216.mjs`: bản sao probe-215 (pha 2 "re-decode" giữ nguyên: sau pha 1, dừng ngược → End → bấm ngược lại, ghi thêm 45 s; cửa sổ [270,300] decode lần 2 trong cùng trang).
- Smoke test 18:28:54–18:29:20Z xác nhận hoạt động: exit=0, JSON 935.402 B; first 3990 ms (flush 3309) — smoke không tính vào pool nào.
- **Sampler v2 MỚI (`concurrency216.py`)** — nợ §9.5 đợt 215: trong lúc mỗi pass chạy, lấy mẫu 5 s/lần vào `/tmp/conc216-<suf>.log` (ghi /tmp để không tạo vết mtime trong cửa W1), run script copy vào round216-p3 SAU khi probe xong và CHỈ KHI không có W1. Mỗi mẫu ghi: giờ UTC + epoch ms, load1/load5, số tiến trình runnable (R), số tiến trình D-state, số tiến trình chrome/webkit/minibrowser/node (theo exe)/MainThread, **per-process CPU% thật** (delta utime+stime /proc/<pid>/stat — v1 chỉ đếm số lượng), **cpu% hệ thống** (user/system/iowait/irq/steal/busy từ /proc/stat), **iostat qua /proc/diskstats** cho đĩa chứa workspace (vdb qua dm-0: r/w KB/s, await ms, util%, aqu — iostat/sysstat KHÔNG có trên VM này), top-5 tiến trình theo CPU%. Xem §9.4 + §11 (2 bug tự kiểm đã sửa trước khi đo: resolve_disk nhặt nhầm mount overlay/tmpfs; đếm node theo cmdline `node ` sai vì exe là đường dẫn tuyệt đối).

### 1.4 Script phân tích

Trong `~/workspace/goals/capcut-clone-video-editor/hidden_files/round216-p3/`: `analyze216.py` (bản sao analyze215.py — tách pha 1/2; RMS=0 nêu rõ CẢ HAI ngưỡng; NHANH J theo sàn 15 s; mục RE-DECODE), `r2p216.py` (pool 208–216; ứng viên J15; tỉ lệ vọt thêm mốc >7,5×), `flush-pool216.py` (pool 208–216 + **nối sampler v2 theo wallT của từng decode** — mới), `concurrency216.py` (sampler v2, mới), `run-suite216.sh`, `run-all216.sh` (chỉ long + a — KHÔNG b/c/d theo (j3)-215), `run-normal-long216.sh`, `run-normal-once216-w1safe.sh`. **Không chạy dive drift** đợt này (drift thử 3/3 thuộc P4-216 — xem §8).

## 2. Số đo live — J sau sàn 15 s (bundle B1Jbdgz2, boot #154)

| pass | boot | records pha 1 | rebuild pha 1 | trượt | leo thang | RMS=0 (A)/(B) | PFR | N11b loadPreClick / decode |
|---|---|---|---|---|---|---|---|---|
| long | #154 | 6480 | 8 | 0 | 0 | 0 / 0 | 0 | 4,19 (KHÔNG tính) / 2638 ms |
| a (chạy lại) | #154 | 4528 | 5 | 0 | 0 | 0 / 0 | 0 | 1,21 (KHÔNG tính, ≥1,2) / 1887 ms |
| **tổng** | | **11.008** | **13** | **0** | **0** | **0 / 0** | **0** | **0 điểm mới** |

- **J live: 13/13 rebuild pha 1 được sàn 15 s bao phủ (preload ≥ decode trong mọi trường hợp).** Biên hẹp nhất: **8,565 s** (pass long rebuild #3: decode 6,435 s vs preload 15 s). Biên hẹp nhất pass a: **11,489 s** (#4: decode 3,511 s vs preload 15 s). Hệ số 3× đẩy preload lên trên sàn 15 s: long 1 lần (#4: preload 20,305 s = 3×6,435+1); pass a không lần nào vượt sàn (mọi rebuild đều ở đúng sàn 15 s). **Không có trường hợp phân biệt nào trong đợt 216** (không decode-sau nào > 15 s; decode-sau lớn nhất pha 1 là 6,435 s).
- **Lưu ý mẫu số:** brief giao "mục tiêu 30/30" (con số đợt 214, 5 pass) nhưng 216 chỉ chạy long+a theo (j3)-215 nên J live là **13/13**, không phải 30/30 — 0 trượt trên mọi rebuild đo được; mẫu số nhỏ hơn không phải do thiếu pass mà do lệnh KHÔNG chạy lại b/c/d. J15 offline (§3) vẫn đủ sức nặng vì pool tích lũy 150 rebuild.
- Decode dài nhất pha 1: **6,435 ms** (pass long rebuild #3, flush 5,734 ms, demux 537 ms, load1 5,86). Decode dài nhất toàn đợt: **6,435 ms** (pha 2 dài nhất 4,609 ms, long #10). Flush dài nhất pha 1: **5,734 ms** (cùng decode long #3).
- playFalse: pha 1 = 0 ở cả 2 pass; pha 2 = 0 ở cả 2 pass (xem §6). holdMaxSec: long 2,511 s; a 2,252 s.
- Pha 2 (re-decode, xem §9): mỗi pass có thêm 1 redecode [270,300] + 2 rebuild pha 2 (long 2, a 2 = 4 rebuild); tất cả đều được preload bao phủ (15 s), 0 trượt, 0 leo thang.
- Pass long lần 1 trên #153 bị reboot giết (không có JSON — xem §10); số trong bảng là bản CHẠY LẠI đầy đủ trên #154 (18:36:11–18:41:25Z, exit=0). Pass a lần 1 bị W1c giết (545 records, abortedW1=true — xem §11/§12); số trong bảng là bản CHẠY LẠI đầy đủ (18:54:25–18:58:26Z, exit=0).

## 3. J offline — r2p216 trên 150 rebuild (đợt 208–216, chỉ pha 1)

| ứng viên | trượt | biên nhỏ nhất khi đủ |
|---|---|---|
| A — R2 gốc (2×decode+1) | 9/150 | 0,302 s |
| B — 2max3+1 | 4/150 | 0,453 s |
| C — 2med3+1 | 7/150 | 0,703 s |
| D — sàn 12 | 0/150 | 0,391 s |
| E — sàn 75% max | 9/150 | 0,302 s |
| F — 2max5+1 | 4/150 | 0,453 s |
| G — B + sàn 75% | 4/150 | 0,453 s |
| H — 2,5×+1 | 6/150 | 0,762 s |
| I — 3×+1 (không sàn) | 3/150 | 0,226 s |
| J — max(12, 3×+1) | 0/150 | 1,016 s |
| **J15 — max(15, 3×+1)** | **0/150** | **3,391 s** |

- J15 0/150 trượt, biên nhỏ nhất 3,391 s — KHÔNG ĐỔI so với trước đợt 216 (ca xấu nhất vẫn là **211-c #2**, decode 11,609 s vs preload 15 s). Đợt 216 thêm 13 rebuild, 0 trượt mới, biên nhỏ nhất mới của đợt là 8,565 s (long #3) — không phá kỷ lục biên.
- 4 trường hợp phân biệt thật (decode-sau > 15 s) vẫn chỉ là 4 ca đợt 209-long; đợt 216 đóng góp 0. J15 > 15 s: 59 rebuild (58 trước đợt 216 + 1 mới đợt này: long #4, preload 20,305 s).
- **Không ứng viên nào trượt thêm đợt 216** (A/B/C/H/I giữ nguyên số trượt) — mọi decode 216 đều ≤6,435 s, nằm trong vùng bao phủ của cả ứng viên yếu nhất.
- Baseline tái hiện: trước khi thêm dữ liệu 216, r2p216 chạy trên pool 208–215 cho đúng 137 rebuild, J15 0/137, biên 3,391 s, vọt max 6,61× — khớp từng số với (o2)/(j3)-215, chứng tỏ script 216 đúng trước khi đo mới.

## 4. Tỉ lệ vọt (decode sau / decode trước, 150 cặp kề, đợt 208–216)

- Max: **6,61×** (213-a #2: 1,013 s → 6,691 s) — KHÔNG ĐỔI, vẫn là kỷ lục.
- >2×: 12 cặp (+1 đợt 216: long #6, 2,04×); >3×: 5 cặp (không đổi); >4×: 1 cặp (không đổi); **>7,5×: 0 cặp** — vạch cảnh báo (o2)-213 **CHƯA chạm**.
- Vọt max riêng đợt 216: **2,04×** (long #6: 2,007 s → 4,103 s) — thấp nhất trong các đợt gần đây (215: 3,95×; 214: ~3,4×); a max 1,65× (#1: 1,887 s → 3,116 s).
- 6 vọt lớn nhất toàn chuỗi: 6,61× (213-a), 3,98× (212-long), 3,95× (215-b), 3,42× (213-long), 3,18× (215-a), 3,00× (211-c) — KHÔNG ĐỔI (không có vọt mới nào lọt top 6).

## 5. N11b — 0 điểm mới (phân phối KHÔNG ĐỔI)

- Quy tắc đứng (từ đợt 213): chỉ tính điểm khi `loadPreClick < 1,2`; điểm có loadPreClick ≥ 1,2 KHÔNG phải điểm phân phối.
- Pass long KHÔNG tính theo luật (decode đầu pass long không phải điểm N11b). Pass a: loadPreClick **1,21 — VƯỢT cổng 0,01, sát nhất từ trước** (các lần vượt trước: 1,33 đợt 215-c; 1,21 là mức vượt nhỏ nhất từng ghi). Decode đầu 1887 ms KHÔNG vào phân phối.
- Phân phối nay **VẪN n=9**: 1,296 / 2,193 / 2,473 / 2,475 / 2,592 / 2,610 / 4,621 / 6,734 / 8,874 s. **Median 2,592 s; mean 3,763 s; ĐẠT (≤5 s) 7/9** — KHÔNG ĐỔI so với (j4)-215.
- **Hiện tượng trip-thấp/click-cao tiếp tục (lần thứ hai liên tiếp 0/5 rồi 0/1):** pass a trip ở load 0,94–1,12 (giữ 3 lần + kiểm lại trước chạy) nhưng loadPreClick lúc bấm ngược đã lên 1,21 — khoảng ~15 s từ launch tới click (Chrome khởi động + app ready + thêm clip + phát xuôi) đủ để tải vọt qua cổng. Ghi nhận thêm: pass a lần 1 (bị W1c hủy) có loadPreClick 1,06 (< 1,2) nhưng pass bị hủy nên KHÔNG tính điểm — quy ước đứng: chỉ pass hoàn chỉnh mới cho điểm.
- Đề xuất 216 (nhắc lại từ 215, chưa được phán): cân nhắc rút ngắn khoảng trip→click hoặc ghi thêm tải lúc trip làm thước phụ — quyết thuộc parent.

## 6. RMS=0 — ngưỡng nêu rõ (theo quyết (j3)-213)

**Ngưỡng P3-216 dùng (không còn ngưỡng ngầm — như 214/215):**
- **(A) — thước CHÍNH: bất kỳ mẫu nào có rms==0** sau tiếng đầu (sau khi tiếng đã bắt đầu, không tính khoảng im lặng có chủ đích giữa hai pha — đã cắt đuôi pha 1 như 214/215).
- **(B) — thước cũ P3-213 giữ để đối chiếu: chuỗi ≥3 mẫu rms==0 liên tiếp** (mẫu liên tiếp theo thứ tự record, không theo thời gian wall).

**Kết quả đợt 216 (2 pass đo + smoke): (A)=0, (B)=0 ở mọi pass.** Không có chuỗi im lặng nào ≥3 mẫu trong bất kỳ pass nào.

- **playFalse — ghi rõ phạm vi:** counters Δ trong analyze216.py chỉ tính trên **PHA 1**; số pha 2 tính riêng từ records (cùng phương pháp). Pha 1: playFalse = 0 ở cả 2 pass. Pha 2: **playFalse = 0 ở cả 2 pass** — artefact flip lúc bắt đầu pha 2 ở b/d đợt 215 (Δ=1, cùng ph 270,53) **KHÔNG lặp lại** ở 216; holdBranchRestart Δ=0 ở cả hai pha, cả hai pass. Chẩn đoán artefact 215 (flip một lần khi playhead nhảy về 300 rồi ngược lại) vẫn đứng — không có bằng chứng mới.
- Lưu ý đối chiếu: KET LUAN của probe ghi windowRebuilds Δ=10 ở long (8 pha 1 + 2 pha 2), Δ=7 ở a (5+3 — gồm redecode tính là rebuild #5 trong counters? xem analyze: redecode #5 + rebuild #6/#7) — khớp analyze pha 1 + rebuild pha 2, không mâu thuẫn.

## 7. PFR (partial-fail records)

- **0 rec / 86 lần load** (cộng dồn sau đợt 215: 0/84; +2 lần load đợt 216: long, a). Không có partial fail nào trong bất kỳ pass nào đợt 216 (pfr=null xuyên suốt cả 2 pass; `windowDecodePartial` 9 (long) / 6 (a), `windowDecodeCached` 0, `windowDecodeFull` 0, `partialFail` 0).
- Pass a lần 1 bị hủy CÓ 1 lần load cửa sổ đầu hoàn thành (first 4396 ms) nhưng KHÔNG tính vào chuỗi PFR (pass bị hủy, file đã chuyển vào `aborted-w1c/` — cùng quy ước đợt 215: pass bị hủy không tính vào pool nào). Smoke không tính vào số lần load (quy ước đứng).

## 8. Drift cụm — THUỘC P4-216 (đợt thử 3/3, KHÔNG tính ở P3)

- Theo quyết (j3)-215, đợt thử 3/3 dùng **MỘT lần chạy driver duy nhất của P4-216** cho cả 5 pass. P3-216 **KHÔNG tính cụm drift** từ long+a (không chạy `longA216-dive-216.mjs`) để tránh tạo bộ dữ liệu cạnh tranh với bộ duy nhất của P4.
- Luật thử ≤15 cụm/pass = ĐẠT (thử 3 đợt 214–216) và luật cũ (≥1 cụm = CHƯA) giữ làm dự phòng — cả hai do P4-216/T10-216 phán sau khi P4-216 đóng cờ; P3 không đưa ra verdict drift đợt này. Đối chiếu chéo P4-216 chưa có lúc P3 đóng cờ (xem §13).

## 9. Nguyên nhân partial-decode chậm (nợ từ 213 — sampler v2 cho bằng chứng mới)

### 9.1 Flush vẫn là thủ phạm chính

- Pool gộp **n=152 decode có trace tải/cpu (đợt 208–216)**: flush lần đầu mean 2751 ms (n=17), rebuild mean 3560 ms (n=95), re-decode mean 2794 ms (n=12, median 1658 ms); **flush/tổng decode median 0,83 (0,61–0,94)** — không đổi so với 215. Flush dài nhất đợt 216: **5.734 ms** (pass long pha 1 #3; pha 2 dài nhất 4.215 ms ở long #10). Demux thường 150–650 ms, **>900 ms vẫn 7 lần** (0 mới đợt 216 — 2 decode demux dài nhất 216 chỉ 537 ms).
- Không có hiệu ứng ấm/lạnh: flush lần đầu (2751 ms) vs rebuild (3560 ms) — rebuild vẫn chậm hơn lần đầu; mỗi lần decode đều tạo AudioDecoder mới.

### 9.2 Tương quan với tải — gần như không đổi

- **Pearson flush~load1 (mean trong cửa sổ decode): r=+0,430 (n=152)** — gần như không đổi so với r=+0,416 (n=131, đợt 215) và r=+0,408 (n=81, đợt 214): ổn định qua 3 đợt. flush~cpu: **r=+0,250 (n=152)** — GIẢM từ +0,343 (215); 12 decode mới của 216 (cpuBusy% 36–65% với flush 1,4–5,7 s) làm loãng tương quan cpu.
- Trung vị flush theo dải load1: [0,1) 2294 ms (n=34); [1,2) 2292 (n=11); [2,5) 2316 (n=42); [5,8) 3248 (n=40); [8,100) 4574 (n=25) — **vẫn tăng theo dải tải** (3 dải thấp gần như bằng nhau ~2,3 s; vọt lên từ dải [5,8)).
- **MÂU THUẪN TRỰC TIẾP (mẫu 216):** pass a chạy ở load1 0,23–1,21 mà decode 1.887–3.511 s; pass long chạy ở load1 4,29–6,12 mà decode 2.007–6.435 s — long #5 nhanh nhất (2,007 s) ở load1 ~4,95 trong khi a #4 chậm nhất (3,511 s) ở load1 0,40. Trong cùng pass long: rebuild #3 6,435 s vs #5 2,007 s — chênh 3,2× ở cùng dải tải.
- **Kết luận (o1)-209 ĐỨNG YÊN VÀ MẠNH HƠN:** tải là MỘT yếu tố (tương quan vừa, đơn điệu theo dải) nhưng không phải điều kiện đủ; chế độ chậm theo pass chi phối nhiều hơn.

### 9.3 Chế độ chậm theo pass (regime) — bằng chứng mới

- Pass long: mọi decode đều 2.007–6.435 s ở load1 4,3–6,1 (tải CAO, chậm vừa). Pass a: mọi decode đều 1.887–3.511 s ở load1 0,2–1,2 (tải THẤP, nhanh). Cùng máy, cùng ngày, cùng video, cùng bundle, boot #154 — chế độ chậm là thuộc tính của TỪNG PASS, không phải của tải tức thời.
- **Cùng cửa sổ decode 2 lần (pha 2) — 12 cặp (214–216): 10/12 lần nhanh hơn, 2/12 chậm hơn; chênh flush trung vị −573 ms** (was −587 ms với 10 cặp). Đợt 216: long −584 ms, a −35 ms (gần như bằng nhau — lần 2 không nhanh hơn đáng kể khi lần 1 đã nhanh). Hai ngoại lệ chậm (214-d +2536 ms, 215-long +5017 ms) vẫn chỉ rơi vào pass chậm-regime: khi hệ thống đã rơi vào chế độ chậm thì lần decode thứ 2 cũng chậm (thậm chí chậm hơn).

### 9.4 Sampler v2 (+%cpu/iostat) — kết quả đầu tiên (n=21 decode 216)

- Mẫu sampler: long 63 mẫu (18:36:11–18:41:21Z), a 48 mẫu (18:55:27–18:59:22Z). Mỗi decode 216 nối được 1–3 mẫu trong cửa sổ [wallT−decodeMs−5 s, wallT].
- Toàn pass: long chromeCpu mean 89,1% (max 132,2%), **iowait mean 7,85% (max 21,57%)**, steal mean 0,73% (max 1,35%), D-state max 1, disk await mean 45,8 ms (max 524 ms), util max 17,38%. Pass a: chromeCpu mean 90,3% (max 136,4%), **iowait mean 1,69% (max 8,38%)**, steal mean 0,53% (max 0,95%), D-state max 1, disk await mean 24,0 ms (max 141 ms), util max 3,92%.
- Tương quan Pearson với flush (n=21 decode 216, chỉ mang tính gợi ý — n nhỏ, 0 decode chậm ≥6000 ms đợt này):
  - **iowait: r=+0,467 — MẠNH NHẤT trong các thước sampler v2.** Decode chậm nhất đợt (long #3, flush 5734 ms) có iowait 17,6% + busy 68,9% (cao nhất đợt); NHƯNG trong nội bộ pass long, iowait 12,8% đi với flush NHANH nhất (1513 ms, #5) — iowait phân biệt một phần (chủ yếu qua đối chiếu long-vs-a), không hoàn toàn.
  - **busy (cpuBusy% hệ thống): r=+0,509** — cao nhất tuyệt đối, nhưng busy đã nằm trong loadTrace cũ (flush~cpu r=+0,250 trên n=152 cho thấy busy đơn độc không đủ).
  - **chromeCpu: r=−0,331 (ÂM)** — Chrome nhận NHIỀU CPU hơn → flush NHANH hơn. Gợi ý: một phần cơ chế chậm là decoder thread của Chrome bị đói CPU (không giành được timeslice), chứ không phải Chrome bận quá.
  - **steal: r=+0,172 — LOẠI.** Steal chỉ 0,3–0,9% xuyên suốt cả hai pass → giả thuyết "steal time trên VM chia sẻ" (§9.4-215) BỊ BÁC.
  - **D-state: r=+0,001 — LOẠI.** Tối đa 1 tiến trình D-state trong mọi mẫu → giả thuyết "chờ I/O không ngắt được" (§9.4-215) BỊ BÁC.
  - **disk await: r=+0,025; disk util: r=+0,080 — LOẠI bão hòa đĩa.** Util ≤6% (long) / ≤3,9% (a); await vọt tới 524 ms (1 mẫu long) nhưng không đi cùng decode chậm — I/O của đĩa là latency-bound rời rạc (btrfs/zstd trên storage chia sẻ?), không phải tắc nghẽn throughput.
- **Kết luận §9.4:** sampler v2 loại được 3 giả thuyết (steal, D-state, đĩa bão hòa) và chỉ ra 1 ứng viên mới (iowait) + 1 gợi ý cơ chế (đói CPU của decoder thread). Nhưng n=21, không có decode chậm ≥6000 ms đợt này, và iowait không phân biệt hoàn toàn trong nội bộ pass long → **CHƯA kết luận**; cần sampler v2 trên các pass chậm (flush ≥6 s) ở 217.

### 9.5 Chưa giải thích được

- Vì sao iowait cao trong pass long (mean 7,85%) nhưng decode #5 vẫn nhanh nhất (1513 ms) ở iowait 12,8%, và vì sao pass a dao động 1,9–3,5 s ở tải ~0,5 — tải tức thời, cpuBusy%, iowait, steal, D-state, disk await/util đều không phân biệt được hoàn toàn. Nợ sang 217: (1) sampler v2 đã có — cần chạy trên pass chậm (flush ≥6 s) để kiểm iowait; (2) hoặc chạy pass kiểu "cô lập" để đối chiếu — cần điều phối sắp xếp, P3 không tự dừng luồng khác.

## 10. Reboot / đồng hồ — REBOOT #154 GIỮA ĐỢT + cơ chế bước nhảy ĐƯỢC XÁC NHẬN

- **Reboot #154 giữa đợt.** Boot #153 chết ~18:33:13Z (sống 16:29:44Z → 18:33:13Z = 7.409 s = 2h03m29s). Boot #154 mới: btime 18:33:13Z, boot_id `b076c771-82c3-4ee5-b5d4-9ca5d5867f04` (kiểm lại nhiều lần trong đợt: `uptime -s` + boot_id không đổi sau 18:33:13Z).
- Pass long lần 1 trên #153 bị reboot giết (đã bấm ngược 18:31:06Z, đang ghi 150 s thì VM reboot; driver + probe + sampler chết theo; KHÔNG có JSON — không có dữ liệu #153 nào trong pool 216, KHÔNG trộn số liệu hai boot). Toàn bộ dữ liệu đo đợt 216 thuộc #154 (long lần 2 + a lần 1 bị hủy + a lần 2). File/scripts/JSON smoke trên đĩa còn nguyên sau reboot; bundle md5 không đổi.
- **Cơ chế bước nhảy đồng hồ — TÁI DIỄN VÀ ĐƯỢC XÁC NHẬN (qua quan sát độc lập của T4).** T4-216 ghi trong windows.md: poll #14 lúc 18:33:14Z vẫn đọc boot cũ `4b695790` — "đồng hồ cell nhảy ~29 s lúc reboot (mẫu F-215-T5-2)". Cùng độ lớn ~29 s như phán (o2)-214 cho pass b đợt 214. Dữ liệu của P3 nhất quán: timestamp cuối trên #153 là 18:31:06Z (probe log "da bam nguoc"), btime #154 là 18:33:13Z — KHÔNG có timestamp nào của #153 vượt qua btime #154 (khác với đợt 214: spike cuối #150 ghi 12:28:05Z, SAU giờ reboot theo đồng hồ #151 là 12:27:25Z). Nói cách khác: dạng cụ thể của pass b đợt 214 (kết luận 28 s sau btime) KHÔNG tái diễn vì pass b không chạy ở 216 theo (j3)-215, nhưng **cơ chế gốc (đồng hồ cell nhảy ~29 s lúc reboot) tái diễn và được xác nhận qua quan sát độc lập của T4** — lần đầu tiên cơ chế này được xác nhận bằng dữ liệu trong-đợt kể từ phán (o2)-214 (đợt 215 không có reboot nên không kiểm được). Phán (o2)-214 ĐỨNG YÊN VÀ MẠNH HƠN.
- (Ghi: các luồng khác cũng respawn sau reboot — T56 replay-watch 18:34Z, T4 poller 18:37Z, theo windows.md T4-216; P3 chạy lại driver tay 18:36:11Z.)

## 11. Sự cố + cách khắc phục (3 lần)

- **Lần 1 — reboot #154 giết pass long lần 1 (18:31–18:33Z):** driver (pid 299355) chết theo reboot; probe đang ghi pha 1 (150 s) mất toàn bộ dữ liệu trong bộ nhớ (JSON chỉ ghi cuối pass). Không mất file trên đĩa (scripts, JSON smoke, suite logs còn nguyên). Chạy lại driver long+a trên #154 lúc 18:36:11Z (ghi chú reboot vào driver-216.log). Bài học: driver không tự hồi sinh sau reboot — phải chạy lại tay; các luồng khác cũng respawn tay (T56/T4 theo windows.md). Không trộn boot (xem §10).
- **Lần 2 — pass a lần 1 bị W1c giết (18:49:06Z, 20 s sau khi bấm ngược):** probe phát hiện W1 lúc 18:49:04 (poll 250 ms) → kill hog + dừng ghi ngay; **Chrome bị giết NGAY sau khi lấy xong records (~18:49:05, chỉ ~1 s trong cửa)** — sửa mới đợt 216 phát huy tác dụng (đối chiếu F-215-T4-1: Chrome sống 28,4% CPU ~4 phút trong W1a đợt 215); JSON ghi SAU khi W1c đóng 18:52:36Z (`wroteDuringW1=false`), 545 records, abortedW1=true, 1 lần load đầu (4396 ms). File JSON abort đã chuyển vào `aborted-w1c/` (không tính vào pool nào — r2p/flush chỉ glob `round216-p3/audio-probe-216-*.json` ở thư mục gốc nên không chạm tới file này); sampler log của lần hủy đã giữ lại `conc216-a-aborted-w1c.log` (52 dòng). Chạy lại pass a đầy đủ 18:54:25–18:58:26Z, exit=0, dữ liệu đầy đủ (6966 records).
- **Lần 3 — node probe thoát chậm ~58 s sau KET LUAN (cả 2 pass):** long KET LUAN 18:40:27 → driver ghi "long xong" 18:41:25; a KET LUAN 18:58:26 → runner ghi "exit=0" 18:59:24. Trong lúc chờ, runner (kill/wait sampler) + sampler v2 (ghi /tmp, 5 s/mẫu) vẫn chạy — mẫu ngoài cửa sổ decode nên không ảnh hưởng join; tải thêm không đáng kể. P3 can thiệp tay 1 lần (SIGTERM sampler pass a 18:59:22) — sau đó mới xác định node thoát chậm là nguyên nhân (runner chưa tới dòng kill vì tiến trình node chưa thoát), can thiệp là không cần thiết nhưng vô hại (sampler đằng nào cũng bị kill; copy log đã chạy đúng sau đó). Không mất dữ liệu, không ảnh hưởng W1. Nguyên nhân có thể: socket CDP/HTTP keep-alive sau khi Chrome bị SIGKILL — ghi nhận để soi thêm, không sửa probe vì không ảnh hưởng đo.
- **Bug sampler v2 (phát hiện + sửa TRƯỚC khi đo, trong lúc tự kiểm):** (1) `resolve_disk` nhặt nhầm mount `overlay`/`tmpfs` cho /home/hatch (do /proc/mounts có nhiều mục, mục dài nhất là tmpfs con) → sửa dùng `st_dev` của thư mục + đối chiếu major:minor trong /proc/diskstats (vdb qua dm-0); (2) đếm node theo cmdline bắt đầu `node ` luôn trả 0 vì exe là đường dẫn tuyệt đối → sửa dùng `/proc/<pid>/exe` basename == `node`. Cả hai đã kiểm lại bằng self-test (disk=vdb có await/util; node=2 đúng) trước pass long.

## 12. W1 tự kiểm (cửa yên của T4)

- Cửa W1 đợt 216 (windows.md của T4; T4 dùng 3/3 ngân sách): **W1a 18:19:56–18:24:22Z (attempt1, boot #153); W1b 18:43:30–18:48:21Z; W1c 18:49:06–18:52:36Z (cả hai attempt2/3 trên #154).** Cả ba đã đóng trước khi P3 đóng cờ; không còn cửa nào mở.
- **KHÔNG SẠCH — 1 sự kiện chờ parent phán (F-216-P3-1, tự báo + T4 quét mtime độc lập đã ghi nhận).** **F-216-P3-1 (ĐỀ XUẤT: VI PHẠM NHẸ — ghi file trong cửa W1a, cùng lớp F-215-T2-2):** P3 ghi 5 file setup trong cửa **W1a (18:19:56–18:24:22Z)**: `benchmarks/reverse216/audio-probe-216.mjs` 18:22:41Z + 4 script trong `hidden_files/round216-p3/` (`analyze216.py`, `r2p216.py`, `run-all216.sh`, `run-suite216.sh` — mtime 18:21:35–18:22:26Z). P3 kiểm marker tươi lúc 18:16Z (cả hai đường đều vắng — ĐÚNG lúc đó; W1a mở 18:19:56Z, ~4 phút SAU lần kiểm) rồi ghi mà KHÔNG kiểm lại sát lúc ghi — đúng bài học F-215-T2-2 ("kiểm gate sát lúc ghi") mà P3 đã không áp dụng cho các lần ghi setup đầu đợt. Quét mtime độc lập của T4 (windows.md, mục đóng W1a) khớp từng file: "repo-1 2 file (P3 audio-probe-216.mjs 18:22:41Z; P1 test_audiomix_solo_216.js 18:20:01Z); hidden_files 98 file (... P3 4 script ...)". Giảm nhẹ: các file chỉ là script/probe chuẩn bị (vài chục KB, ghi trong vài chục ms, không tải nặng, không Chrome — P3 chưa chạy đo lúc đó); không ảnh hưởng tới số liệu yên của T4 theo cách đo được (attempt1 median 105,0 ms, LOP B vi phạm — nhưng LOP B vi phạm do B2 load1 max 11,68 của toàn hệ thống, không gắn được với 5 lần ghi nhỏ của P3). **Việc phán VI PHẠM hay KHÔNG thuộc parent ở §14.2-216** (T4 chỉ ghi nhận mtime; P3 tự báo, không giấu). Nếu parent phán VI PHẠM NHẸ thì chuỗi sạch W1 của P3 (213–215) ĐỨT ở 216 (chuỗi 0 vi phạm của vòng lặp tính lại theo (p1)-215: đang 0 sau đợt 215).
- Kiểm marker tươi (`~/workspace/repo-1/W1-ACTIVE` và `~/workspace/goals/capcut-clone-video-editor/hidden_files/round216-t4/W1-ACTIVE`) ngay trước MỖI lần ghi TỪ SAU W1a (code, probe, script, LIMITS, .done, paths, và cả lần sửa LIMITS này); mọi lần ghi sau W1a đều thực hiện khi cả hai đường đều không có marker — **không còn lần ghi nào khác rơi vào cửa W1b/W1c** (quét mtime T4: W1b repo-1 0 file; W1c repo-1 1 file là T5 LIMITS 18:50:01Z, F-216-T4-6 — không phải của P3). Mọi vòng đợi pass đều W1-safe (chờ W1 xóa tối đa 600 s thay vì bỏ pass — sửa đợt 214 đã cứu pass a lần 1 khỏi mất hẳn như đợt 214; lần này pass a lần 1 vẫn phải chạy lại vì dữ liệu chỉ có 20 s).
- Sự kiện trong cửa (ghi, không phán): pass a lần 1 bị W1c cắt (xem §11 lần 2) — 2 dòng log của probe ("W1-ACTIVE xuat hien giua pass" + "W1-ACTIVE dang co truoc khi ghi JSON — cho toi da 600 s") được append vào `probe-216-longA-normal-a.log` lúc 18:49:04, TRONG cửa W1c — file evidence/log, theo (p2) KHÔNG TÍNH VI PHẠM (tiền lệ F-214-T4-5/F-215-T4-5). JSON pass a lần 1 ghi SAU khi cửa đóng (`wroteDuringW1=false`). Sampler v2 chỉ ghi /tmp trong lúc pass chạy, copy vào round216-p3 sau khi pass xong và chỉ khi không có W1. Pass long lần 1 bị reboot giết — không liên quan W1 (reboot 18:31–18:33Z nằm ngoài mọi cửa W1).
- P3-216 KHÔNG sạch W1 (F-216-P3-1, xem trên) — chuỗi sạch W1 của P3 (213 sạch lần đầu sau 3 đợt vi phạm; 214 sạch; 215 sạch) có thể ĐỨT ở 216, chờ parent phán ở §14.2-216. W1b/W1c: P3 sạch (0 ghi).

## 13. Giới hạn / nợ

- **Nguyên nhân partial-decode chậm: CHƯA kết luận** (xem §9). Sampler v2 loại được steal/D-state/đĩa bão hòa, chỉ ra iowait là ứng viên mới (r=+0,467, n=21) nhưng chưa đủ; cần pass chậm (flush ≥6 s) có sampler ở 217.
- **N11b: 0 điểm mới đợt 216** (a 1,21 vượt cổng 0,01) — phân phối giữ n=9, ĐẠT 7/9. Hiện tượng trip-thấp/click-cao cần xem lại ở 217 (xem §5).
- **Drift thử 3/3: thuộc P4-216** (một lần chạy driver duy nhất) — P3 không tính cụm drift đợt này; xem lại toàn bộ đợt thử sau đợt 216 theo (j3)-215.
- **playFalse pha 2 = 0 cả hai pass** (artefact flip đợt 215 không lặp lại — xem §6).
- **Đối chiếu chéo với P4-216 CHƯA CÓ lúc P3 đóng cờ:** P4-216 đang chạy drift 3/3 lúc P3 đóng cờ (~19:11Z). Các số J-offline/vọt/N11b/flush trong file này do P3 tính độc lập từ JSON đo của chính P3 (script 216 viết mới; baseline 208–215 tái hiện khớp từng số với (o2)/(j3)-215 trước khi thêm dữ liệu 216 — xem §3). Nếu P4-216 sau đó tính khác, T10-216/parent đối chiếu và phán.
- **Vạch cảnh báo >7,5× chưa chạm** (max 6,61×) — tiếp tục theo dõi; nếu chạm, cả sàn 15 s cũng mỏng sau decode 2 s (cần xem lại sàn/hệ số).
- **File oversize 6,4 MB** `benchmarks/results/webkit-blob-flaky-96x3.json` vẫn chưa quyết số phận (nợ chung của vòng lặp, không phải của P3).
- **Reboot #154 giữa đợt** — cơ chế bước nhảy đồng hồ đã xác nhận qua quan sát độc lập của T4 (xem §10); dữ liệu đo không trộn boot.
- **Nguồn quyết thay thế giữa đợt (xem đầu file):** aggregate-215 đổi `f8928869` (81.656 B, bản điền sẵn lần 24) → `b6424fc1` (83.105 B, quyết thật của parent) lúc 18:15:12Z, trong lúc P3 đang làm việc. Các quyết liên quan P3 khớp nhau ở cả hai bản theo (q) của parent nên việc đo đứng yên; chỉ các con số nguồn gốc (điền sẵn 24, sạch 16, parent-215 = 219) và phán 206–209 (ĐÃ NGÃ NGŨ, Chuỗi B THẬT) là khác. P3 phát hiện lúc đóng cờ qua windows.md T4-216; T10-216 phải dùng bản `b6424fc1` (theo ghi của T4).
- **W1a (F-216-P3-1):** 5 file setup của P3 rơi vào cửa W1a (xem §12) — chờ parent phán ở §14.2-216.
- **Node probe thoát chậm ~58 s sau KET LUAN** (cả 2 pass) — runner + sampler chờ theo; không mất dữ liệu, không ảnh hưởng W1 (xem §11 lần 3).
- **Tiến trình lạ trong thư mục làm việc:** một vòng lặp bash (pid 2074, từ 18:34Z) poll thư mục round216-p3 mỗi 30 s, chờ file JSON pass long ("LONG JSON READY") — chỉ đọc (`ls`), không ghi; không phải do P3 spawn; P3 không can thiệp. Ghi nhận để điều phối biết (tiếp nối hiện tượng tương tự đợt 215: vòng lặp poll 90 s chờ đủ 5 JSON).

## 14. Verdict

**CHẤP NHẬN CÓ ĐIỀU KIỆN.**

- Sàn J 15 s giữ vững đợt thứ ba liên tiếp: J live 13/13 rebuild pha 1 bao phủ (biên hẹp nhất 8,565 s), offline 0/150 trượt với biên 3,391 s; không có trường hợp phân biệt nào mới; vọt max toàn chuỗi không đổi 6,61× (dưới vạch 7,5×).
- Sampler v2 (+%cpu/iostat) chạy được trên cả 2 pass và cho bằng chứng mới có giá trị: loại steal time, D-state và bão hòa đĩa khỏi danh sách nghi phạm; iowait là ứng viên mới mạnh nhất (r=+0,467); chromeCpu âm (r=−0,331) gợi ý đói CPU của decoder thread.
- Cơ chế bước nhảy đồng hồ ~29 s lúc reboot được xác nhận bằng quan sát độc lập của T4 trong đợt này (lần đầu kể từ phán (o2)-214).
- Không có gì trong đợt này đòi hỏi rollback sàn 15 s về 12 s hay đổi hệ số 3×. Giữ sàn 15 s cho đợt 217.
- Điều kiện: (1) nguyên nhân partial-decode chậm vẫn mở — theo dõi tiếp ở 217 với sampler v2 trên pass chậm (flush ≥6 s); (2) N11b 0 điểm mới — phân phối giữ n=9, hiện tượng trip-thấp/click-cao cần xem lại ở 217; (3) drift thử 3/3 thuộc P4-216 — T10-216/parent đối chiếu sau khi P4-216 đóng cờ; (4) reboot #154 đã xử lý đúng (không trộn boot; toàn bộ dữ liệu đo trên #154); (5) nguồn quyết thay thế giữa đợt (`f8928869` → `b6424fc1`) — các quyết P3 khớp nhau ở cả hai bản theo (q) của parent, T10-216/parent đối chiếu; (6) W1a F-216-P3-1 chờ parent phán — nếu phán VI PHẠM NHẸ thì chuỗi sạch W1 của P3 đứt ở 216.
