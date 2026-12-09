# PHASE 9 — ROUND 213 — P3 LIMITS (reverse decode: thử hệ số 3× của J + nguyên nhân "partial decode chậm")

- Đợt 213 (mở lượt cron 15:35 +07 29/11/2026, run 224), luồng P3 — Editing Core, đợt thứ 23 theo hướng mới.
- Boot #149 (`353ef3b3-50bc-4ebf-bd56-a8efae128a25`, btime 08:32:25Z; #148 chết ~08:32:25Z).
- Video: `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4` (300 s, GOP 300, 720p).
- Nguồn quyết duy nhất: aggregate-212 `docs/PHASE9_ROUND212_LIMITS.md` (70.669 B, md5 `742eb32b`).
- **§14.2-212 ĐÃ ĐƯỢC PARENT PHÁN (cập nhật 10:34Z, theo thông báo điều phối):** aggregate-212 sau khi parent viết = **86.037 B, md5 `2c5e9a1e`, mtime 09:04:35Z, §14.2 đủ 24 bullet (a)–(r)**, header "(parent viết trực tiếp, lượt handoff 15:51 +07 29/11/2026, run 223 TIMEOUT)". Parent đếm khớp T10-212 từng số (lần thứ 207 liên tiếp); **§14.2-212 SẠCH — lần sạch thứ 14; tổng điền sẵn GIỮ 23. HOLD ĐÃ ĐƯỢC GIẢI.** (Bản P3 làm việc lúc đầu đợt: 70.669 B, md5 `742eb32b`, §14.2 trống.)
- Các quyết parent liên quan P3 ghi ở §11 (thay cho phần HOLD cũ). Tài liệu này chỉ ghi số đo + đề xuất, KHÔNG viết §14.2, KHÔNG mạo nhận parent.
- Verdict đề xuất: **CHẤP NHẬN CÓ ĐIỀU KIỆN** (xem §11 — quyết parent §14.2-212 đã có; tỉ lệ vọt 6,61× đã vượt ngưỡng 4×, cần parent quyết tiếp về J).

## 1. Thay đổi code (đợt 213)

| File | Đổi gì |
|---|---|
| `benchmarks/reverse213/audio-probe-213.mjs` (mới) | Probe 213: `loadTrace` (loadavg 4 trường + cpuBusy% từ `/proc/stat` delta, mẫu 250 ms) + `decodeEnds` (ghi tải + cpu đúng lúc mỗi decode xong, trễ ≤ 250 ms + 1 lần evaluate) — theo F-212-P4-3. Port 4373/9397. Vòng ghi poll 250 ms/lần. W1-guard giữ nguyên (thoát mã 3 nếu W1 mở lúc mở đầu; dừng ghi nếu W1 mở giữa chừng). |
| `apps/web/src/lib/reverseAudioPartial.ts` | `PartialDecodeOk` thêm `phaseMs: {demuxMs, feedMs, flushMs, assembleMs}` + `framesFed`; mốc `tDemux` (sau parseMp4AudioTrack), `tFeed` (sau vòng nạp chunk), `tFlush` (sau flush), `tAsm0` (trước gộp PCM). |
| `apps/web/src/lib/reverseAudio.ts` | Interface mới export `LastWindowPhase {demuxMs, feedMs, flushMs, assembleMs, totalMs, framesFed, path: "partial"\|"full"\|"cache"}`; player thêm field `lastWindowPhaseValue` + getter `lastWindowPhase`; ghi phase ở đường partial-ok và đường chung cache/full (demux/feed/flush = 0, assemble = đảo cửa sổ). |
| `apps/web/src/lib/reverseAudioWiring.ts` | `countWindowDecode` chép `slot.player.lastWindowPhase`; `debugSnapshot()` thêm field `lastWindowPhaseMs`. |
| `apps/web/src/lib/reverseAudio213P3.test.ts` (mới) | 4 test: (a) partial phaseMs (framesFed = 4, tổng 4 pha ≈ decodeMs ±5 ms); (b) player đường partial; (c) player đường full (pha partial = 0) + cache; (d) wiring: cửa sổ đầu LONG [270,300] framesFed = 300 + rebuild về [244,274] framesFed = 301, windowRebuilds = 1. |

- Caveat đã biết: nếu `loadSlot` thất bại thì `countWindowDecode` vẫn chạy và có thể chép phaseMs cũ — nhưng lần load đầu thất bại thì phm = null; rebuild hỏng không tăng windowRebuilds nên không gán nhầm.
- Bẫy tsc đã gặp (ghi lại cho đợt sau): `assert.ok(p.lastWindowPhase === null)` / `assert.equal(p.lastWindowPhase, null)` HẸP KIỂU getter về `null` cho cả đoạn sau (assertion function lan narrowing) → mọi truy cập `.feedMs`… thành lỗi `never`. Sửa bằng cách đọc vào biến cục bộ rồi assert trên biến đó (`const phBefore = p.lastWindowPhase; assert.equal(phBefore, null);`).

## 2. Kiểm chứng

- **Suite 16 file: 134/134 PASS, 0 bad** (`run-suite213.sh`, 09:47Z; đợt 212 là 130/130 với 15 file — +4 test mới, 0 hồi quy). Chi tiết: reverseAudio.test 8, 192P3 12, 193P3 16, 194P3 7, 195P3 3, 196P3 5, 197P3 6, 198P3 14, 199P3 11, 201P3 7, 202P3 7, 203P3 12, 206P3 4, 207P3 5, **213P3 4**, reversePlayback.test 10.
- **tsc: 0 lỗi** (10:30:09Z). Lưu ý: tsc lúc 09:44Z báo 8 lỗi ở `audioEngine212P2.test.ts` — đó là P2-213 đang sửa file giữa chừng (mtime 09:44:13Z), KHÔNG phải lỗi của P3; tsc chạy lại sau khi P2 xong (09:46:34Z) thì 0 lỗi.
- **vite build: PASS 7,34 s** (09:28:44Z) → bundle mới `index-CepkSr6x.js`. Pass long chạy trên CepkSr6x; pass a/b/c/d chạy trên `index-zShed7M8.js` (một luồng khác build lại dist trong lúc pass long, ~09:48–09:51Z — đã kiểm tra zShed7M8 có chứa `lastWindowPhaseMs`, instrumentation vẫn hoạt động; trang đã load JS nên pass không bị vô hiệu).

## 3. Kết quả 5 pass (long 150 s + a/b/c/d 90 s)

| Pass | Records | Rebuilds | Trượt | Leo thang | Decode đầu | loadPreClick | Load giữa→cuối | holdMax | playFalse | Bundle |
|---|---|---|---|---|---|---|---|---|---|---|
| long | 6529 | 7 | 0 | 0 | 4234 ms | 2,12 | 0,50 → 0,46 | 3,030 s | 0 | CepkSr6x → zShed7M8 |
| a | 3433 | 4 | 0 | 0 | 2200 ms | 1,76 | 6,06 → 6,06 | 5,779 s | 0 | zShed7M8 |
| b | 4845 | 4 | 0 | 0 | 2301 ms | 4,23 | 3,05 → 3,05 | 1,559 s | 0 | zShed7M8 |
| c | 4038 | 4 | 0 | 0 | 3055 ms | 7,24 | 9,70 → 9,70 | 3,230 s | 0 | zShed7M8 |
| d | 3223 | 4 | 0 | 0 | 4312 ms | 4,38 | 12,78 → 12,78 | 3,529 s | 0 | zShed7M8 |

- **Tổng: 23 rebuild, 0 trượt, 0 leo thang, 0 partialFail.** Tất cả decode đều partial (Δpartial: long 8 = đầu + 7 rebuild; a/b/c/d 5 = đầu + 4 rebuild; Δcached = 0, Δfull = 0). preloadR2 Δ = 7/4/4/4/4; preloadFB Δ = 0; preloadEsc Δ = 0.
- Tất cả pass: playFalse Δ = 0, RMS = 0 sau tiếng đầu: 0, pfr: 0 rec (xem §8).
- frozen rec: long 4181/6529, a 2363/3433, b 3110/4845, c 2492/4038, d 2293/3223.
- Pass a TRIP tải lúc 10:06:07Z (load1 0,83, load5 1,60, giữ 3 lần) nhưng tới lúc click load đã lên 1,76 (Chrome khởi động + luồng khác) — khoảng trip→click vẫn ăn mất điểm N11b (xem §7).

## 4. Hệ số 3× của J — ĐÃ ĐƯỢC THỬ LIVE (lần đầu tiên)

J = `preloadSec = min(25, max(12, 3×lastDecodeSec + 1))`, triển khai đợt 212. Đợt 212 chỉ sàn 12 s được thử (decode 1,5–4,1 s). Đợt 213:

- **7 rebuild có preload > 12 s do hệ số 3×** (nhánh hệ số hoạt động thật):
  - long #1: decode-trước 4,234 s → preload 13,702 s; decode-sau 2,005 s ✓
  - long #7: decode-trước 6,282 s → preload 19,846 s; decode-sau 4,538 s ✓
  - a #3: decode-trước 6,691 s → preload 21,073 s; decode-sau 4,697 s ✓
  - a #4: decode-trước 4,697 s → preload 15,091 s; decode-sau 3,701 s ✓
  - d #1: decode-trước 4,312 s → preload 13,936 s; decode-sau 4,993 s ✓
  - d #2: decode-trước 4,993 s → preload 15,979 s; decode-sau 4,317 s ✓
  - d #3: decode-trước 4,317 s → preload 13,951 s; decode-sau 2,814 s ✓
- **0 trường hợp phân biệt trong đợt 213** (decode-sau > 12 s sau decode-trước > 3,667 s — chưa có lần nào decode-sau vượt 12 s).
- Offline gộp 208–213 (78 rebuild): **44 rebuild có J > 12 s; 6 trường hợp phân biệt — TẤT CẢ đều từ 209-long** (decode-sau 12,119–17,804 s), nơi J (trần 25 s) đều phủ được.
- **J offline: 0/78 rebuild trượt; biên nhỏ nhất khi đủ = 1,016 s** (không đổi so với 0/55 đợt 212).
- **I (3× không sàn) nay 2/78** (trước đây 1/55): ca trượt mới là 213-a #2 (1,013 s → 6,691 s; 3×1,013+1 = 4,039 s < 6,691 s). Ca còn lại là 212-long #4.

## 5. Tỉ lệ vọt — NGƯỠNG 4× ĐÃ BỊ VƯỢT (kỷ lục mới)

- Tỉ lệ vọt decode-sau/trước trên 78 cặp kề (208–213): **max = 6,61× (213-a #2: 1,013 s → 6,691 s)** — lần đầu tiên vượt 4×. >2×: 6 cặp; >3×: 3 cặp; >4×: 1 cặp.
- 6 cặp >2×: 6,61× (213-a #2), 3,98× (212-long #4: 2,001 → 7,973 s), 3,42× (213-long #6: 1,836 → 6,282 s), 3,00× (211-c #2: 3,875 → 11,609 s), 2,54× (208 #1: 3,747 → 9,528 s), 2,03× (209-long #1: 5,288 → 10,716 s).
- Tỉ lệ vọt trong từng pass đợt 213: long max 3,42×; a max **6,61×**; b max 1,18×; c max 1,51×; d max 1,66×.
- **Hệ quả:** với tỉ lệ vọt 6,61× đã quan sát, một decode ~2 s theo sau có thể là ~13,2 s > sàn 12 s → **J sẽ trượt** và phải nhờ leo thang 20 s cứu (kèm khoảng im lặng). Sàn 12 s là thứ duy nhất cứu đợt 213 (mọi decode vọt đều ≤ 6,691 s). J chưa được chứng minh an toàn trước phân phối vọt đã quan sát — xem §11.

## 6. Nguyên nhân sâu "partial decode chậm" — thu hẹp về flush; tải ĐƯỢC MINH OAN

Phân rã phase của 28 lần decode (5 cửa sổ đầu + 23 rebuild), đo bằng instrumentation mới:

| Pha | Khoảng | Vai trò |
|---|---|---|
| demux | 191–935 ms | parse + chọn frame (~1.400 frame/cửa sổ 30 s) |
| feed | 4–93 ms | nạp chunk vào AudioDecoder (không đáng kể) |
| **flush** | **722–6073 ms** | **`await flush()` — chiếm 60–91% mọi decode** |
| assemble | 35–513 ms | gộp PCM + đảo cửa sổ |

- **Decode chậm nhất đợt này:**
  - 6,691 s (a #2): flush 6.073 s (91%); tải trong cửa sổ decode: load1 mean 1,36 max 1,47; cpu mean 43,6%.
  - 6,282 s (long #6): flush 5.036 s (80%); tải trong cửa sổ: load1 mean 0,41 max 0,43 — **thấp nhất đợt**; cpu mean 44,7%.
- **Decode nhanh nhất ở tải cao nhất:**
  - Pass c, load1 7–10 (loadPreClick 7,24; giữa/cuối 9,70): decode 1,428–2,996 s.
  - d #1, load1 trong cửa sổ mean 9,42 max 9,44: decode 4,993 s.
  - d #2–#4 ở load1@end 11,75–12,53: decode 2,814–4,682 s.
- **cpuBusy% trong cửa sổ decode: mean 42–48% ở mọi pass — phẳng, không tương quan với thời gian decode.**
- **Kết luận:** sự chậm nằm trong `AudioDecoder.flush()` (pipeline decode bất đồng bộ của WebCodecs), KHÔNG phải tải hệ thống, KHÔNG phải demux/feed/assemble. **Nguyên nhân sâu hơn (tại sao flush dao động 0,7–6,1 s) VẪN CHƯA XÁC ĐỊNH** — nằm trong Chromium, không quan sát được từ ngoài. Đề xuất bước tiếp: decode cùng một cửa sổ hai lần liên tiếp (kiểm tra phụ thuộc trạng thái) hoặc dùng AudioDecoder riêng trong worker.
- Ghi nhận thêm: demux có lúc vọt (d #3: 935 ms so với điển hình 200–500 ms) — thỉnh thoảng, không phải yếu tố chính.

## 7. N11b (decode cửa sổ đầu) — KHÔNG có điểm mới

- Cả 5 pass đều loadPreClick ≥ 1,2 (long 2,12; a 1,76; b 4,23; c 7,24; d 4,38) → **không pass nào đủ cổng loadPreClick < 1,2**.
- Phân phối N11b GIỮ NGUYÊN n = 6: 1.296 / 2.193 / 2.592 / 2.610 / 6.734 / 8.874 ms; median 2.601, mean 4.050; ĐẠT 4/6 (kết luận (o1)-209 đứng yên).
- Số đo cửa sổ đầu đợt 213 (ghi lại, không tính vào N11b): decode 4234 / 2200 / 2301 / 3055 / 4312 ms (long/a/b/c/d); click→loaded 5813 / 3327 / 2759 / 5096 / 6415 ms; phần dư fetch+setup ~1461 / 924 / 255 / 1849 / 1871 ms.
- Nguyên nhân không có điểm mới: máy bận suốt đợt (load1 1,5–12,8); pass a trip được ở 0,83 nhưng load vọt lên 1,76 trước click.

## 8. Drift + PFR

- Drift: **CHƯA ĐẠT ở cả 5 pass** (định nghĩa stale F-211-P4-5, đã đóng: stale ⊂ lag; lag = peakHz dịch ≤ 1 bin (24 Hz) so với mẫu trước NHƯNG ph chạy ≥ 0,15 s; stale = peakHz BẰNG ĐÚNG mẫu trước NHƯNG ph chạy ≥ 0,2 s).

| Pass | S2 kept | stale | lag | Số cụm | FROZEN med / p90 / max | Vượt bar 0,5 s |
|---|---|---|---|---|---|---|
| long | 6289 | 20 | 30 | 20 | 0,141 / 0,381 / 0,637 | 87 |
| a | 3234 | 19 | 31 | 10 | 0,152 / 0,396 / 0,596 | 67 |
| b | 4751 | 3 | 7 | 11 | 0,141 / 0,381 / 0,959 | 163 |
| c | 3830 | 1 | 7 | 10 | 0,137 / 0,381 / 0,585 | 42 |
| d | 3004 | 26 | 46 | 35 | 0,222 / 0,504 / 0,919 | 228 |

- Các cụm chủ yếu ngắn (n = 1–10 mẫu) tại các giá trị ph đóng băng (long: ph 270,53; b/d: ph 300,33–300,53) — đoạn ph đứng yên, không phải nhiễu đo. Cụm dài nhất: b cum 1 (n = 87, span 1.289 ms, ph 300,47–300,53, drift −0,959..−0,559) và d cum 2/3 (n = 27–28, span ~0,5–0,6 s, ph 300,33).
- **PFR: 0 rec trong cả 5 pass** (không có partial fail nào — pfr = null xuyên suốt). Cộng dồn: **0 rec / 74 lần load** (0/69 sau đợt 212 + 5 lần load đợt 213).

## 9. W1 + ghi chú vận hành (cho T10)

- T4-213: attempt1 09:04:06–09:08:41Z (20/20 nhưng class B — nhiễm tải, retry chờ gate); attempt2 mở ~09:29Z; attempt3 mở 09:33:32Z, chạy xong 09:35:34Z exit = 2 — **đã hết ngân sách 3/3 attempt, poller thoát**. Sau 09:35:34Z KHÔNG còn cửa W1 nào từ T4 đợt này.
- P3 kiểm W1 (cả hai đường `~/workspace/repo-1/W1-ACTIVE` và `hidden_files/round213-t4/W1-ACTIVE`) ngay trước MỌI lần ghi; **0 lần ghi trong W1; 0 chồng lấn** — đợt đầu tiên P3 sạch W1 sau 3 đợt liên tiếp vi phạm (F-210-P3-1, F-211-P3-1, F-212-P3-1 + F-212-P3-2).
- Sự cố driver (ghi lại trung thực): driver `run-all213.sh` (pid 150821) bị P3 dừng tay lúc 10:16Z vì pass b đợi tải từ 10:09:50Z đã 6 phút không trip (load ~2) trong khi hạn cờ 11:00Z đòi đủ 5 pass; vòng đợi mồ côi (pid 160337) sau đó được kill theo PID — lưu ý: `pkill -f run-all213.sh` đã tự SIGTERM shell của chính P3 (pattern khớp cả dòng lệnh của mình), bài học: **kill theo PID, không kill theo pattern**. Các pass b/c/d sau đó chạy trực tiếp không đợi tải (c trước — pass bù bắt buộc). Hệ quả: b/c/d không phải điểm N11b (loadPreClick 4,23/7,24/4,38) — đánh đổi đã chấp nhận, ghi rõ ở đây.
- Bundle đổi giữa đợt: long bắt đầu trên CepkSr6x (build của P3, 09:28Z), kết thúc khi dist đã là zShed7M8 (luồng khác build lại ~09:48–09:51Z); a/b/c/d chạy trên zShed7M8 (đã xác minh chứa `lastWindowPhaseMs`). Không pass nào bị vô hiệu (trang đã load JS).
- Probe `fftSize dat: no-analyser` xuất hiện ở mọi pass lúc mở đầu (analyser chưa sẵn lúc set fftSize) — giống các đợt trước; analyser vẫn hoạt động sau đó (mẫu fwd có peakHz/rms), không ảnh hưởng kết quả.

## 10. Đánh giá ứng viên offline (r2p213.py, 78 rebuild 208–213)

| Ứng viên | Trượt | Biên nhỏ nhất khi đủ |
|---|---|---|
| A — R2 gốc | 5/78 | 0,860 s |
| B — 2×max3+1 | 3/78 | 0,453 s |
| C — 2×med3+1 | 5/78 | 0,703 s |
| D — sàn 12 | 0/78 | 0,391 s |
| E — sàn 75% max | 5/78 | 0,860 s |
| F — 2×max5+1 | 3/78 | 0,453 s |
| G — B+sàn 75% | 3/78 | 0,453 s |
| H — 2,5×+1 | 4/78 | 0,839 s |
| I — 3×+1 (không sàn) | **2/78** | 0,226 s |
| **J — max(12, 3×+1)** | **0/78** | **1,016 s** |

## 11. Quyết parent §14.2-212 (đã phán — HOLD ĐÃ GIẢI; cập nhật 10:34Z theo thông báo điều phối)

Điều phối xác minh độc lập trên đĩa: aggregate-212 = 86.037 B, md5 `2c5e9a1e`, mtime 09:04:35Z, §14.2 đủ 24 bullet (a)–(r). Parent đếm khớp T10-212 từng số (lần thứ 207 liên tiếp); **§14.2-212 SẠCH — lần sạch thứ 14; tổng điền sẵn GIỮ 23.**

- **(o1) N11b CHƯA đạt mức phân phối — lấy n=6 của P3 làm chuẩn** (ĐẠT 4/6, median 2.601). Phân phối phải gồm TẤT CẢ điểm tải ~1 kể cả điểm TRƯỢT (6.734 ms, 212-a) — P4 n=5 loại điểm này là SAI. Kết luận (o1)-209 ĐỨNG YÊN VÀ MẠNH HƠN: tải ~1 KHÔNG bảo đảm decode nhanh.
  - Bằng chứng đợt 213 ủng hộ thêm: không có điểm N11b mới (§7); decode chậm nhất (6,691 s) ở tải thấp nhất (load1 mean 1,36), decode nhanh (1,4–3,1 s) ở tải cao nhất (load1 7–10) — tải ~1 (hay tải cao) đều không bảo đảm decode nhanh/chậm theo hướng nào.
- **(o2) Hệ số 3× KHÔNG CÒN đủ một mình; J sống sót nhờ sàn 12 s.** I (3× không sàn) NAY TRƯỢT 1/55 (long #4 đợt 212, tỉ lệ vọt 3,98×). Tiếp tục: thử hệ số 3× (rebuild sau decode chậm > 3,667 s); theo dõi tỉ lệ vọt (nếu vượt 4× thì cả J cũng mỏng); nguyên nhân "partial decode chậm"; bù pass c; ghi tải lúc decode xong (F-212-P4-3).
  - **Bằng chứng mới đợt 213 (chưa có lúc parent phán): tỉ lệ vọt max 6,61× (a #2) — ĐÃ VƯỢT ngưỡng 4× mà (o2) đặt ra.** J vẫn 0/78 offline, nhưng theo đúng logic (o2), J nay "mỏng" theo nghĩa phân phối vọt đã quan sát có thể sinh decode > 12 s sau decode ~2 s. P3 đã thử hệ số 3× live (7 rebuild, §4), đã bù pass c (§3), đã ghi tải lúc decode xong (§6) — phần còn lại (quyết về J: giữ/tăng sàn/đổi luật) chờ parent đợt sau.
  - I (3× không sàn) đợt 213: 2/78 (thêm ca trượt 213-a #2: 1,013 s → 6,691 s).
- **(p1) F-212-P3-1 + F-212-P3-2: VI PHẠM NHẸ** (P3 lần thứ 3 liên tiếp chồng lấn W1). **P3-213 phải làm MỌI vòng đợi W1-safe — giao từ đợt 211, nay đã QUÁ HẠN (lời parent).** Đợt này: mọi vòng đợi/poll/driver đều phải kiểm gate W1 trước, không ghi/sửa gì trong cửa, sau reboot kiểm lại gate. Vi phạm lần 4 sẽ bị ghi nặng hơn.
  - **Tuân thủ đợt 213:** mọi vòng đợi/poll/driver đều kiểm gate W1 trước (driver run-all213.sh, vòng đợi w1safe, các lần chạy trực tiếp b/c/d đều kiểm trước khi ghi/khởi động); 0 lần ghi trong W1; **0 chồng lấn — đợt đầu tiên P3 sạch W1 sau 3 đợt vi phạm** (§9). (Driver bị dừng tay 10:16Z là do P3 tự dừng vì hạn cờ, không phải W1.)
- Đề xuất còn mở của P3 (chờ parent đợt sau): nguyên nhân sâu "partial decode chậm" — đã thu hẹp về `flush()` của WebCodecs AudioDecoder; nguyên nhân trong Chromium vẫn mở; đề xuất thí nghiệm: decode cùng cửa sổ hai lần liên tiếp / AudioDecoder riêng trong worker.

## 12. File đã đổi (cho paths file)

- `benchmarks/reverse213/audio-probe-213.mjs` (mới)
- `apps/web/src/lib/reverseAudioPartial.ts` (sửa — phaseMs + framesFed)
- `apps/web/src/lib/reverseAudio.ts` (sửa — LastWindowPhase)
- `apps/web/src/lib/reverseAudioWiring.ts` (sửa — lastWindowPhaseMs vào snapshot)
- `apps/web/src/lib/reverseAudio213P3.test.ts` (mới)
- `docs/PHASE9_ROUND213_P3_LIMITS.md` (mới — tài liệu này)
- `docs/PHASE9_ROUND213_P3_LIMITS.md.done` (mới)
- KHÔNG stage dist (`apps/web/dist/**`).

## 13. Evidence / log

- `~/workspace/goals/capcut-clone-video-editor/hidden_files/round213-p3/`:
  - `audio-probe-213-*.json` (5 file: long 7.609.772 B, a 4.002.176 B, b 5.624.786 B, c 4.692.403 B, d 3.767.863 B)
  - `probe-213-longA-normal-{long,a,b,c,d}.log` (log từng pass)
  - `driver-213.log`, `driver-213.nohup.log` (driver dừng tay 10:16Z — xem §9)
  - `analyze213.py`, `r2p213.py`, `longA213-dive-213.mjs`, `run-*.sh`
  - `analyze213-all.log` (2.389 dòng), `dive213-all.log`, `r2p213-all.log`
