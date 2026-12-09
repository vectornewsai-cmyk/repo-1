# PHASE 9 — ROUND 215 — P3 (DECODE / R2) LIMITS

- Đợt: 215 (mở lượt cron 21:35 +07 29/11/2026, run 226). Editing Core, đợt thứ 25 theo hướng mới — Audio Mixer.
- Luồng: P3 — DECODE/R2: J15 tiếp + nguyên nhân partial-decode chậm + theo dõi tỉ lệ vọt.
- Quyết nguồn duy nhất: aggregate-214 `docs/PHASE9_ROUND214_LIMITS.md` (**73.859 B, md5 `de6942e7`** — SAU đính chính của parent lượt cron 21:35 +07 run 226; §14.2 do lượt handoff run 225 viết + parent run 226 đính chính (q) 214→215 và boot #151→#152). §14.2-214 SẠCH, lần sạch thứ mười sáu; tổng điền sẵn GIỮ 23.
- Quyết áp dụng: **(o2)** sàn J 15 s GIỮ NGUYÊN, hệ số 3× GIỮ NGUYÊN; vạch cảnh báo tiếp theo: vọt >7,5×. **(j3)** luật cụm drift đợt thử 2/3 (214–216), ngưỡng ≤15 cụm/pass = ĐẠT, luật cũ (≥1 cụm = CHƯA) giữ làm dự phòng. **(j4)** N11b lấy số P4 (đơn vị GIÂY). **(r)** P3-215: J15 tiếp + nguyên nhân partial-decode chậm + theo dõi tỉ lệ vọt (vạch >7,5×) + xác nhận cơ chế bước nhảy đồng hồ cho pass b nếu tái diễn.
- Bundle đo live: `index-B1Jbdgz2.js` (KHÔNG ĐỔI so với đợt 214 — không sửa code đợt này; md5 `15532c1a53ee3ff2818811b5298c1b41`, `Gw=15` đã xác minh lại sau khi đo). Video đo: `tmp-round195-p3/longA-300s-gop300-720p.mp4` (300 s, GOP 300, 720p).
- Boot: **#152 toàn bộ 5 pass** (btime 14:30:32Z, boot_id `e8612c45-b147-4f22-9ee3-f426cbdfb785`) — KHÔNG có reboot giữa đợt 215 (xem §10).
- Cờ: 16:27Z. Hạn cờ ~17:00Z, hạn cứng 17:35:51Z 29/11/2026.

## 1. Việc làm

### 1.1 Code — KHÔNG ĐỔI (không sửa code ship đợt này)

- `apps/web/src/lib/reverseAudioWiring.ts` vẫn `REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC = 15` (dòng 123); công thức `preloadSec = min(25, max(15, 3×lastDecodeSec + 1))` giữ nguyên. Không thêm file test mới (không đổi code nên không có test mới).
- File mới duy nhất trong repo: `benchmarks/reverse215/audio-probe-215.mjs` — bản sao probe-214, đổi: thư mục ra round215-p3, tên file JSON `audio-probe-215-<TAG>[-<SUFFIX>].json`, port 4375/9399 + profile riêng `/tmp/round215-p3-profile-*` (tránh đụng luồng khác), recorder `__vcutRec215`, env `P215_*`, W1 kiểm đường round215-t4. Logic đo (pha 1 + pha 2 re-decode, loadTrace, loadPreClick, W1-guard) giữ nguyên từ 214.

### 1.2 Kiểm chứng

- Suite đầy đủ **17 file, 139/139 PASS trong một lần chạy** (16:17–16:19Z, `run-suite215.sh`): reverseAudio 192–207P3 + 213P3 (4/4) + 214P3 (5/5) + reversePlayback (10/10) + các file còn lại. Không sửa code nên suite này là xác minh lại trạng thái cây, không phải hồi quy cho code mới.
- `tsc --noEmit`: **0 lỗi** (15:14–15:15Z).
- Bundle trong dist KHÔNG ĐỔI trong suốt đợt (md5 `15532c1a53ee3ff2818811b5298c1b41` lúc kiểm lại sau khi đo; cả 5 JSON đo đều ghi bundle `["index-B1Jbdgz2.js"]` trước = sau). P3-215 KHÔNG chạy lại vite build (không đổi code; build lại lúc P1/P2-215 đang sửa code có thể tạo bundle nửa chừng — ghi rõ để tránh nhầm: bundle đo là bản build của đợt 214, vẫn là bundle production hiện tại).

### 1.3 Probe 215 + sampler concurrency (mới)

- `benchmarks/reverse215/audio-probe-215.mjs`: bản sao probe-214 (pha 2 "re-decode" giữ nguyên: sau pha 1, dừng ngược → End → bấm ngược lại, ghi thêm 45 s; cửa sổ [270,300] decode lần 2 trong cùng trang).
- Smoke test 15:19:45–15:21:19Z xác nhận hoạt động: exit=0, JSON 2.710.616 B; first 3092 ms (flush 2488) vs redecode 8068 ms (flush 7354) — redecode CHẬM HƠN lần đầu (+4866 ms flush), loadPreClick 3,57 (không phải pass đo — smoke không tính vào pool nào).
- **Sampler concurrency MỚI (`concurrency215.sh`)** — nợ §9.4 đợt 214: trong lúc mỗi pass chạy, lấy mẫu 10 s/lần vào `/tmp/conc215-<suf>.log` (ghi /tmp để không tạo vết mtime trong cửa W1), run script copy vào round215-p3 SAU khi probe xong và CHỈ KHI không có W1. Mỗi mẫu ghi: giờ UTC, load1/load5, số tiến trình runnable (R), số tiến trình chrome, webkit, minibrowser, node, top-5 comm theo số lượng. Xem §9.4 + §11 (bug đếm node đã sửa giữa đợt).

### 1.4 Script phân tích

Trong `~/workspace/goals/capcut-clone-video-editor/hidden_files/round215-p3/`: `analyze215.py` (bản sao analyze214.py — tách pha 1/2; RMS=0 nêu rõ CẢ HAI ngưỡng; NHANH J theo sàn 15 s; mục RE-DECODE), `r2p215.py` (pool 208–215; ứng viên J15; tỉ lệ vọt thêm mốc >7,5×), `longA215-dive-215.mjs` (chỉ phân tích pha 1), `flush-pool215.py` (pool 208–215), `concurrency215.sh` (mới), `run-suite215.sh`, `run-all215.sh`, `run-normal-long215.sh`, `run-normal-once215-w1safe.sh`, `run-rest215.sh`, `run-rest215c.sh` (copy sẵn, không dùng).

## 2. Số đo live — J sau sàn 15 s (bundle B1Jbdgz2, boot #152)

| pass | boot | records pha 1 | rebuild pha 1 | trượt | leo thang | RMS=0 (A)/(B) | PFR | drift cụm | N11b loadPreClick / decode |
|---|---|---|---|---|---|---|---|---|---|
| long | #152 | 4535 | 9 | 0 | 0 | 0 / 0 | 0 | 32 | 5,65 (KHÔNG tính, ≥1,2) / 6092 ms |
| a (chạy lại) | #152 | 3453 | 5 | 0 | 0 | 0 / 0 | 0 | 13 | 2,97 (KHÔNG tính) / 2493 ms |
| b | #152 | 3632 | 5 | 0 | 0 | 0 / 0 | 0 | 7 | 5,88 (KHÔNG tính) / 4779 ms |
| c | #152 | 4362 | 5 | 0 | 0 | 0 / 0 | 0 | 9 | 1,33 (KHÔNG tính) / 3731 ms |
| d | #152 | 4594 | 5 | 0 | 0 | 0 / 0 | 0 | 15 | 2,19 (KHÔNG tính) / 2626 ms |
| **tổng** | | **20.576** | **29** | **0** | **0** | **0 / 0** | **0** | **76** | **0 điểm mới** |

- **J live: 29/29 rebuild pha 1 được sàn 15 s bao phủ (preload ≥ decode trong mọi trường hợp).** Biên hẹp nhất: **5,204 s** (pass long rebuild #6: decode 9,796 s vs preload 15 s). Các biên hẹp khác: a #1 (decode 7,937 s vs preload 15 s → 7,063 s), b #3 (decode 6,669 s vs preload 15 s → 8,331 s). Hệ số 3× đẩy preload lên trần 25 s: long 3 lần, a 2 lần, b 1 lần; pass c/d không lần nào vượt sàn (mọi rebuild đều ở đúng sàn 15 s). **Không có trường hợp phân biệt nào trong đợt 215** (không decode-sau nào > 15 s; decode-sau lớn nhất pha 1 là 9,982 s).
- Decode dài nhất pha 1: **9,982 ms** (pass long rebuild #7, flush 9,095 ms, demux 522 ms, load1 10,37). Decode dài nhất toàn đợt: **11,394 ms** (pass long pha 2 redecode [270,300], flush 10,302 ms — flush dài nhất đợt; xem §9.4). Flush dài nhất pha 1: **9,095 ms** (cùng decode long #7).
- playFalse: pha 1 = 0 ở cả 5 pass; pha 2 Δ=1 ở b và d (xem §6). holdMaxSec: long 4,159 s (lớn nhất đợt); a 3,059 s; b 2,238 s; c 1,849 s; d 2,209 s.
- Pha 2 (re-decode, xem §9): mỗi pass có thêm 1 redecode [270,300] + 2–3 rebuild pha 2 (long 2, a 3, b 2, c 2, d 2 = 11 rebuild); tất cả đều được preload bao phủ (15 / 25 s), 0 trượt, 0 leo thang.
- Pass a lần 1 bị W1a giết (4 records, abortedW1=true — xem §10/§11); số trong bảng là bản CHẠY LẠI đầy đủ (16:11:10–16:15:45Z, exit=0).

## 3. J offline — r2p215 trên 137 rebuild (đợt 208–215, chỉ pha 1)

| ứng viên | trượt | biên nhỏ nhất khi đủ |
|---|---|---|
| A — R2 gốc (2×decode+1) | 9/137 | 0,302 s |
| B — 2max3+1 | 4/137 | 0,453 s |
| C — 2med3+1 | 7/137 | 0,703 s |
| D — sàn 12 | 0/137 | 0,391 s |
| E — sàn 75% max | 9/137 | 0,302 s |
| F — 2max5+1 | 4/137 | 0,453 s |
| G — B + sàn 75% | 4/137 | 0,453 s |
| H — 2,5×+1 | 6/137 | 0,762 s |
| I — 3×+1 (không sàn) | 3/137 | 0,226 s |
| J — max(12, 3×+1) | 0/137 | 1,016 s |
| **J15 — max(15, 3×+1)** | **0/137** | **3,391 s** |

- J15 0/137 trượt, biên nhỏ nhất 3,391 s — KHÔNG ĐỔI so với trước đợt 215 (ca xấu nhất vẫn là **211-c #2**, decode 11,609 s vs preload 15 s). Đợt 215 thêm 29 rebuild, 0 trượt mới, biên nhỏ nhất mới của đợt là 5,204 s (long #6) — không phá kỷ lục biên.
- 4 trường hợp phân biệt thật (decode-sau > 15 s) vẫn chỉ là 4 ca đợt 209-long; đợt 215 đóng góp 0. J15 > 15 s: 58 rebuild (45 trước đợt 215 + 13 mới đợt này).
- Các ứng viên cũ trượt thêm đợt 215: A +3 (a #1, b #3, long #6), B +1 (a #1), C +2, H +2, I +1 — J15 vẫn là ứng viên an toàn nhất bảng.
- Baseline tái hiện: trước khi thêm dữ liệu 215, r2p215 chạy trên pool 208–214 cho đúng 108 rebuild, J15 0/108, biên 3,391 s, vọt max 6,61× — khớp từng số với (o2)/(j4)-214, chứng tỏ script 215 đúng trước khi đo mới.

## 4. Tỉ lệ vọt (decode sau / decode trước, 137 cặp kề, đợt 208–215)

- Max: **6,61×** (213-a #2: 1,013 s → 6,691 s) — KHÔNG ĐỔI, vẫn là kỷ lục.
- >2×: 11 cặp (+3 đợt 215); >3×: 5 cặp (+2 đợt 215); >4×: 1 cặp (không đổi); **>7,5×: 0 cặp** — vạch cảnh báo (o2)-213 **CHƯA chạm**.
- Vọt max riêng đợt 215: **3,95×** (b #3: 1,687 s → 6,669 s). Các pass a/b/c/d/long: 3,18× / 3,95× / 1,26× / 1,58× / 2,37×.
- 6 vọt lớn nhất toàn chuỗi: 6,61× (213-a), 3,98× (212-long), **3,95× (215-b — MỚI, hạng 3)**, 3,42× (213-long), **3,18× (215-a — MỚI, hạng 5)**, 3,00× (211-c — tụt xuống hạng 6).

## 5. N11b — 0 điểm mới (phân phối KHÔNG ĐỔI)

- Quy tắc đứng (từ đợt 213): chỉ tính điểm khi `loadPreClick < 1,2`; điểm có loadPreClick ≥ 1,2 KHÔNG phải điểm phân phối.
- 5 giá trị đo đợt 215 đều KHÔNG tính: long 6092 ms (loadPreClick 5,65), a 2493 ms (2,97), b 4779 ms (5,88), c 3731 ms (1,33 — sát nút trên, chỉ +0,13), d 2626 ms (2,19).
- Phân phối nay **VẪN n=9**: 1,296 / 2,193 / 2,473 / 2,475 / 2,592 / 2,610 / 4,621 / 6,734 / 8,874 s. **Median 2,592 s; mean 3,763 s; ĐẠT (≤5 s) 7/9** — KHÔNG ĐỔI so với (j4)-214. P3-215 tính lại độc lập từ 9 giá trị cũ: tổng 33,868 / 9 = 3,763 — khớp số P4-214 đã đính chính.
- **Hiện tượng mới (ghi nhận, không đổi luật):** tải lúc TRIP đều thấp (0,53–1,05) nhưng tải lúc CLICK vọt lên 1,33–5,88 — khoảng ~10–20 s từ trip tới click (app ready + thêm clip + phát xuôi) đủ để tải các luồng khác vọt lên. Cổng N11b (loadPreClick < 1,2) thực tế khó đạt hơn trip gợi ý: 0/5 đợt này vs 3/5 đợt 214. P3 không tự đổi luật; đề xuất 216 cân nhắc rút ngắn khoảng trip→click (vd: chuẩn bị sẵn trang/clip trước khi trip) hoặc ghi thêm tải lúc trip làm thước phụ — quyết thuộc parent.

## 6. RMS=0 — ngưỡng nêu rõ (theo quyết (j3)-213)

**Ngưỡng P3-215 dùng (không còn ngưỡng ngầm — như 214):**
- **(A) — thước CHÍNH: bất kỳ mẫu nào có rms==0** sau tiếng đầu (sau khi tiếng đã bắt đầu, không tính khoảng im lặng có chủ đích giữa hai pha — đã cắt đuôi pha 1 như 214).
- **(B) — thước cũ P3-213 giữ để đối chiếu: chuỗi ≥3 mẫu rms==0 liên tiếp** (mẫu liên tiếp theo thứ tự record, không theo thời gian wall).

**Kết quả đợt 215 (5 pass đo + smoke): (A)=0, (B)=0 ở mọi pass.** Mẫu đơn ở pass d đợt 214 KHÔNG lặp lại. Không có chuỗi im lặng nào ≥3 mẫu trong bất kỳ pass nào.

- **playFalse — ghi rõ phạm vi (bài học phương pháp):** counters Δ trong analyze215.py chỉ tính trên **PHA 1** (rec đã lọc ph2==1); số pha 2 lấy từ KET LUAN của probe (toàn pass). Pha 1: playFalse = 0 ở cả 5 pass. Pha 2: **Δ=1 ở b và d** — b: record idx 5263, t=169596, ctxT 105,642, ph 270,53; d: record idx 6397, t=160172, ctxT 120,352, ph 270,53. Cả hai cùng playhead 270,53 (đầu cửa sổ re-decode [270,300]), cùng đi với holdBranchRestart Δ=1, KHÔNG có mẫu RMS=0 nào đi kèm. Chẩn đoán: artefact flip lúc bắt đầu lại pha 2 (play() trả false một lần khi playhead nhảy về 300 rồi ngược lại), không phải im lặng nghe được; nhưng P3 ghi đúng như đo được, không loại bỏ.
- Lưu ý đối chiếu: KET LUAN của probe ghi windowRebuilds Δ=7 ở b/c/d (5 pha 1 + 2 pha 2), Δ=11 ở long (9+2), Δ=8 ở a (5+3) — khớp analyze pha 1 + rebuild pha 2, không mâu thuẫn.

## 7. PFR (partial-fail records)

- **0 rec / 84 lần load** (cộng dồn sau đợt 214: 0/79; +5 lần load đợt 215: long, a, b, c, d). Không có partial fail nào trong bất kỳ pass nào đợt 215 (pfr=null xuyên suốt cả 5 pass; `windowDecodePartial` 6–10/pass, `windowDecodeCached` 0, `windowDecodeFull` 0, `partialFail` 0).
- Pass a lần 1 bị abort (4 records, chưa từng load cửa sổ) KHÔNG tính là lần load. Smoke không tính vào số lần load (quy ước đứng: smoke là kiểm chức năng, không phải pass đo).

## 8. Drift cụm (luật cũ + ngưỡng thử ≤15) — ĐỢT THỬ 2/3

- Luật cũ (≥1 cụm = CHƯA): cả 5 pass đều CHƯA (long 32, a 13, b 7, c 9, d 15 cụm).
- **Ngưỡng thử ≤15 cụm/pass = ĐẠT (thử 3 đợt 214–216, quyết (j3)-214): 4/5 ĐẠT — a (13), b (7), c (9), d (15 — đúng tại biên ≤15).** Chỉ long (32) rớt. **Tổng 76 cụm** (vs 103 đợt 214, 86 đợt 213).
- Chi tiết (dive, chỉ pha 1): long kept 4210 / stale 58 / lag 91, overBar 125; a kept 3273 / stale 14 / lag 22, overBar 57; b kept 3375 / stale 7 / lag 15, overBar 41; c kept 4212 / stale 3 / lag 7, overBar 111; d kept 4396 / stale 6 / lag 10, overBar 106.
- Nhận xét: đợt thử 2/3 cho **4/5 — tốt hơn hẳn đợt thử 1/3 (1/5) và đường cơ sở 3/5 (213)**. Nhưng long vẫn rớt xa (32) và d đúng biên (15): ngưỡng ≤15 đang phân biệt đúng như thiết kế (pass nhanh → ít cụm; pass chậm/jank → nhiều cụm; xem §9). Chưa kết luận — chờ đợt thử 3/3 (216) theo (j3)-214; luật cũ giữ làm dự phòng.

## 9. Nguyên nhân partial-decode chậm (nợ từ 213 — tiếp tục)

### 9.1 Flush vẫn là thủ phạm chính

- Pool gộp **n=131 decode có trace tải/cpu (đợt 208–215)**: flush lần đầu mean 2888 ms (n=15), rebuild mean 3652 ms (n=82), re-decode mean 3071 ms (n=10, median 1806 ms); **flush/tổng decode median 0,83 (0,61–0,94)**. Flush dài nhất đợt 215: **10.302 ms** (pass long pha 2 redecode; pha 1 dài nhất 9.095 ms ở long #7). Demux thường 150–650 ms, nhưng **>900 ms nay có 7 lần** (was 4; +3 mới đều ở pass 215-long: 1284 / 1135 / 985 ms) — khi hệ thống chậm thì cả demux (parseMp4AudioTrack) cũng chậm 2–3×, không chỉ flush.
- Không có hiệu ứng ấm/lạnh: flush lần đầu (2888 ms) vs rebuild (3652 ms) — rebuild còn chậm hơn lần đầu (do các pass chậm kéo mean lên); mỗi lần decode đều tạo AudioDecoder mới.

### 9.2 Tương quan với tải — gần như không đổi

- **Pearson flush~load1 (mean trong cửa sổ decode): r=+0,416 (n=131)** — gần như không đổi so với r=+0,408 (n=81, đợt 214). flush~cpu: r=+0,343 (từ +0,328).
- Trung vị flush theo dải load1: [0,1) 2112 ms (n=26); [1,2) 2592 (n=10); [2,5) 2317 (n=36); [5,8) 3586 (n=34); [8,100) 4574 (n=25) — **vẫn tăng theo dải tải** (trừ [2,5) thấp hơn [1,2) — nhiễu do n nhỏ ở [1,2)).
- **MÂU THUẪN TRỰC TIẾP MỚI (mạnh hơn đợt 214):** pass c chạy ở load1 0,42–1,32 mà decode 2.294–4.388 s; pass d chạy ở load1 2,76–4,38 mà decode chỉ 1.824–3.047 s — **d NHANH HƠN c dù tải cao hơn 3–8×**. Cặp trực tiếp: c #4 decode 4.388 s @ load1 mean 0,45 vs d #2 decode 1.824 s @ load1 mean 3,84 (chậm hơn 2,4× ở tải thấp hơn 8,5×). Trong cùng pass a (load1 mean 7,10–7,76 suốt pass): rebuild #2 8.801 s vs #5 1.707 s — chênh 5,2× ở cùng tải.
- **Kết luận (o1)-209 ĐỨNG YÊN VÀ MẠNH HƠN:** tải là MỘT yếu tố (tương quan vừa, đơn điệu theo dải) nhưng không phải điều kiện đủ; chế độ chậm theo pass chi phối nhiều hơn.

### 9.3 Chế độ chậm theo pass (regime) — bằng chứng mới

- Pass c: mọi decode đều 2.294–4.388 s ở load1 0,4–1,3 (tải THẤP mà vẫn chậm vừa). Pass a: mọi decode pha 1 đều ≥1.707 s, 2 decode ≥7,9 s ở load1 ~7. Pass d: mọi decode ≤3.047 s ở load1 2,8–4,4. Cùng máy, cùng ngày, cùng video — chế độ chậm là thuộc tính của TỪNG PASS, không phải của tải tức thời.
- **Cùng cửa sổ decode 2 lần (pha 2) — khi chậm thì lặp lại, khi nhanh thì nhanh hơn:** 10 cặp re-decode 214–215 (trừ smoke): 8/10 lần nhanh hơn, 2/10 chậm hơn; chênh flush trung vị **−587 ms**. Đợt 215: long +5017 ms (ngoại lệ CHẬM NHẤT từ trước — vượt +2536 ms của 214-d), a −611, b −1756, c −1149, d −347. Hai ngoại lệ chậm (214-d, 215-long) đều rơi vào pass chậm-regime: khi hệ thống đã rơi vào chế độ chậm thì lần decode thứ 2 cũng chậm (thậm chí chậm hơn) — ngược với giả thuyết "lần 2 trang đã ổn định nên nhanh hơn" khi hệ thống đang nhanh.

### 9.4 Concurrency (MỚI — sampler 10 s/lần, xem §1.3)

- Pass long: chrome 13–26 tiến trình (có thêm ~11–13 tiến trình chrome của luồng khác trong ~1 phút đầu, biến mất ~15:23:52Z); webkit=0; run 1–6; load1 med 7,92, max 10,70. Pass a/b/c/d: chrome 12–15 (chỉ chrome của probe), webkit=0 (T8-215 chưa chạy harness trong lúc P3 đo), node=1 (chính probe — sau khi sửa bug §11), run 1–6.
- **Điểm mấu chốt:** decode chậm nhất đợt (long #6 9.796 s, #7 9.982 s) xảy ra SAU khi chrome lạ đã biến mất, trong cửa sổ decode có load1 mean 10,38/10,37 nhưng cpuBusy% chỉ ~46–53% — **tải 10 KHÔNG phải bão hòa CPU**. Gợi ý D-state (chờ I/O) hoặc steal time trên VM chia sẻ, nhưng sampler hiện tại không ghi per-process CPU% hay iostat nên KHÔNG kết luận được — nợ 216 (xem §9.5).
- Top comm trong lúc pass chạy: bash/sleep (poll các luồng khác) + chrome (probe) + MainThread (tiến trình node — xem §11) + chrome_crashpad; không có tiến trình nào khác chiếm đa số đếm. Đếm theo số lượng không đo được CPU% — hạn chế đã biết của sampler v1.

### 9.5 Chưa giải thích được

- Vì sao pass c chậm vừa ở tải thấp trong khi pass d nhanh ở tải cao, và vì sao pass a dao động 5,2× trong cùng một pass ở cùng tải — tải tức thời, cpuBusy%, số tiến trình runnable, số tiến trình chrome đều không phân biệt được hoàn toàn. Nợ sang 216: (1) sampler bổ sung per-process CPU% (`ps -eo pid,comm,%cpu,stat` lúc decode) + iostat/disk-wait; (2) hoặc chạy pass kiểu "cô lập" để đối chiếu — cần điều phối sắp xếp, P3 không tự dừng luồng khác.

## 10. Reboot / đồng hồ — KHÔNG reboot đợt 215; cơ chế bước nhảy KHÔNG tái diễn

- **Không có reboot nào trong đợt 215.** Boot #152 suốt đợt (btime 14:30:32Z, boot_id `e8612c45-b147-4f22-9ee3-f426cbdfb785`; kiểm lại 16:26Z: `uptime -s` + boot_id không đổi). Không pass nào chạy qua reboot.
- Cơ chế bước nhảy đồng hồ (phán (o2)-214 cho pass b đợt 214 = #150: timestamp kết luận 12:27:53Z là giờ ghi sau bước nhảy ~29 s lúc reboot; bằng chứng spike cuối #150 ghi 12:28:05Z, SAU giờ reboot theo đồng hồ #151) **KHÔNG tái diễn đợt 215, không có gì mới để xác nhận hay bác bỏ**. Phán (o2)-214 đứng yên.
- (Ghi: nếu T5/T01 ghi reboot #153 sau khi P3 đóng cờ, đó nằm ngoài phạm vi đo của P3 đợt này.)

## 11. Sự cố + cách khắc phục (3 lần)

- **Lần 1 — pass a lần 1 bị W1a giết (15:39:22–15:43:12Z):** pass a trip đúng luật 15:39:15 (load 0,70/1,85, giữ 3 lần + kiểm lại trước chạy); T4 mở W1a 7 s sau khi launch (15:39:22Z); probe bấm ngược 15:39:31 thì phát hiện W1 ngay → kill hog + dừng ghi, chờ W1 xóa tối đa 600 s → ghi JSON 15:43:11 với abortedW1=true, chỉ 4 records, 0 rebuild, `wroteDuringW1=false`. Probe exit=0 nhưng dữ liệu RỖNG. File JSON abort đã chuyển vào `aborted-w1a/` (không tính vào pool nào — chuỗi decode rỗng; r2p/flush chỉ đọc `round215-p3/audio-probe-215-*.json` ở thư mục gốc nên không chạm tới file này). Chạy lại pass a đầy đủ 16:11:10–16:15:45Z, exit=0, dữ liệu đầy đủ (5737 records).
  - Ghi chú W1: 2 dòng log của probe ("W1-ACTIVE xuat hien giua pass" + "W1-ACTIVE dang co truoc khi ghi JSON — cho toi da 600 s") được append vào `probe-215-longA-normal-a.log` lúc 15:39:31, TRONG cửa W1a — file evidence/log, theo (p2) KHÔNG TÍNH VI PHẠM (tiền lệ F-214-T4-5: driver-214.log trong W1b). JSON KHÔNG ghi trong cửa (ghi 15:43:11 sau khi marker đã xóa; watcher T4 ghi đóng cửa 15:43:12Z — chênh 1 s do nhịp poll của watcher, không phải ghi trong cửa). Không có lần ghi code/dữ liệu nào khác trong cửa.
- **Lần 2 — pass b trip đúng lúc W1b mở (15:45:53Z):** poll đạt good=1/3 lúc 15:45:43 (load 0,54/1,89); W1b mở trước poll tiếp theo; run-once chờ W1 xóa (theo sửa đợt 214 — chờ thay vì bỏ pass) rồi launch 15:49:30 sau khi W1b đóng 15:49:28Z. Không mất pass. Nhưng tải lúc launch đã vọt 3,76 (các analyzer sau attempt của T4) → loadPreClick 5,88 → điểm N11b bị loại (xem §5).
- **Lần 3 — pkill tự giết shell của chính P3 (16:11Z):** `pkill -f "run-rest215.sh"` khớp luôn dòng lệnh exec của chính shell gọi nó → shell chết SIGTERM trước khi kịp chạy lệnh tiếp theo. May mắn: driver run-rest215.sh (chạy lại a/b/c/d — SAI, chỉ cần chạy lại a) đã chết theo, nhưng tiến trình con `run-normal-once215-w1safe.sh a 900` (pid 123053) SỐNG SÓT và chạy xong pass a. Bài học: (1) không dùng `pkill -f` với chuỗi xuất hiện trong chính dòng lệnh của mình (dùng mẫu bracket `run-rest215[.]sh` hoặc kill theo PID); (2) KHÔNG chạy run-rest215.sh khi chỉ cần 1 pass — chạy thẳng `run-normal-once215-w1safe.sh <suf>`. Không mất dữ liệu (JSON b/c/d không bị ghi đè — driver chết trước khi tới b).
- **Bug sampler (phát hiện + sửa giữa đợt):** `pgrep -c node` luôn trả 0 vì comm của tiến trình node trên VM này là "MainThread", KHÔNG phải "node" (đã xác minh bằng node thử: `ps` cho comm=MainThread, `pgrep -c node`=0). Đã sửa `concurrency215.sh` đếm node theo cmdline (`pgrep -c -f "node "`) + thêm cột mainthread. Hệ quả: cột node trong `conc215-long.log` là SAI (0 suốt) — bỏ qua cột đó; các số chrome/webkit/run/load trong log long vẫn đúng (đếm theo comm, không qua pgrep node). Các pass a/b/c/d dùng bản đã sửa (node=1 đúng).

## 12. W1 tự kiểm (cửa yên của T4)

- Cửa W1 đợt 215 (windows.md của T4; T4 dùng 3/3 ngân sách): **W1a 15:39:22–15:43:12Z; W1b 15:45:53–15:49:28Z; W1c 15:57:14–16:00:39Z.** Cả ba đã đóng trước khi P3 đóng cờ; không còn cửa nào mở.
- **SẠCH — 0 vi phạm.** Kiểm marker tươi (`~/workspace/repo-1/W1-ACTIVE` và `~/workspace/goals/capcut-clone-video-editor/hidden_files/round215-t4/W1-ACTIVE`) ngay trước MỖI lần ghi (code, probe, script, LIMITS, .done, paths, và cả lần sửa LIMITS này); mọi lần ghi đều thực hiện khi cả hai đường đều không có marker. Mọi vòng đợi pass đều W1-safe (chờ W1 xóa tối đa 600 s thay vì bỏ pass — sửa đợt 214 đã cứu pass b khỏi mất như đợt 214).
- Sự kiện trong cửa (ghi, không phán): 2 dòng log probe trong W1a (xem §11 lần 1) — file evidence/log, theo (p2) KHÔNG TÍNH VI PHẠM. JSON pass a lần 1 ghi SAU khi cửa đóng (`wroteDuringW1=false`). Sampler concurrency chỉ ghi /tmp trong lúc pass chạy, copy vào round215-p3 sau khi pass xong và chỉ khi không có W1.
- P3-215 sạch W1 — giữ chuỗi sạch W1 của P3 (213 sạch lần đầu sau 3 đợt vi phạm; 214 sạch; 215 sạch).

## 13. Giới hạn / nợ

- **Nguyên nhân partial-decode chậm: CHƯA kết luận** (xem §9). Tải tương quan vừa (r=+0,416) nhưng có mâu thuẫn trực tiếp mới (c chậm ở tải thấp, d nhanh ở tải cao; cùng pass a chênh 5,2× ở cùng tải). Nợ 216: sampler +%cpu/iostat; hoặc pass cô lập (cần điều phối).
- **N11b: 0 điểm mới đợt 215** (cả 5 pass đều loadPreClick ≥1,2) — phân phối giữ n=9, ĐẠT 7/9. Hiện tượng trip-thấp/click-cao cần xem lại ở 216 (xem §5).
- **Ngưỡng drift ≤15 mới thử 2/3 đợt** (214: 1/5; 215: 4/5) — xem lại sau đợt 216; luật cũ (≥1 cụm = CHƯA) giữ làm dự phòng.
- **playFalse pha 2 ở b/d** (1 lần mỗi pass, cùng ph 270,53) — artefact flip lúc bắt đầu pha 2, cần soi thêm nếu lặp lại ở 216 (xem §6).
- **Đối chiếu chéo với P4-215 CHƯA CÓ lúc P3 đóng cờ:** P4-215 đã chạy 3 lần parity (report run1–3) nhưng CHƯA viết LIMITS lúc P3 đóng cờ (~16:27Z). Các số N11b/drift/J-offline trong file này do P3 tính độc lập từ JSON đo của chính P3 (script 215 viết mới; baseline 208–214 tái hiện khớp từng số với (o2)/(j4)-214 trước khi thêm dữ liệu 215 — xem §3/§4). Nếu P4-215 sau đó tính khác, T10-215/parent đối chiếu và phán.
- **Vạch cảnh báo >7,5× chưa chạm** (max 6,61×) — tiếp tục theo dõi; nếu chạm, cả sàn 15 s cũng mỏng sau decode 2 s (cần xem lại sàn/hệ số).
- **File oversize 6,4 MB** `benchmarks/results/webkit-blob-flaky-96x3.json` vẫn chưa quyết số phận (nợ chung của vòng lặp, không phải của P3).
- **Không reboot đợt 215** → cơ chế bước nhảy đồng hồ không tái diễn, không xác nhận thêm (xem §10).
- **Tiến trình lạ trong thư mục làm việc:** một vòng lặp bash (pid 92144, từ 15:19Z) poll thư mục round215-p3 mỗi 90 s, đếm số JSON probe/analyze-log/clusters (chờ đủ 5 JSON — "ALL-5-PROBE-JSON-READY") — chỉ đọc (`ls`/`wc`), không ghi; không phải do P3 spawn; P3 không can thiệp. Ghi nhận để điều phối biết.

## 14. Verdict

**CHẤP NHẬN CÓ ĐIỀU KIỆN.**

- Sàn J 15 s giữ vững đợt thứ hai liên tiếp: J live 29/29 rebuild pha 1 bao phủ (biên hẹp nhất 5,204 s), offline 0/137 trượt với biên 3,391 s; không có trường hợp phân biệt nào mới; vọt max toàn chuỗi không đổi 6,61× (dưới vạch 7,5×).
- Drift thử 2/3: 4/5 ĐẠT (tốt hơn 1/5 đợt 214 và 3/5 cơ sở đợt 213); tổng cụm 76 (giảm từ 103).
- Không có gì trong đợt này đòi hỏi rollback sàn 15 s về 12 s hay đổi hệ số 3×. Giữ sàn 15 s cho đợt 216.
- Điều kiện: (1) nguyên nhân partial-decode chậm vẫn mở — theo dõi tiếp ở 216 với sampler +%cpu/iostat; (2) ngưỡng drift thử ≤15 mới có 2/3 đợt — chưa kết luận, xem lại sau 216; (3) N11b 0 điểm mới — phân phối giữ n=9, hiện tượng trip-thấp/click-cao cần xem lại ở 216; (4) đối chiếu chéo P4-215 chưa có lúc P3 đóng cờ — T10-215/parent đối chiếu sau khi P4-215 đóng cờ.
