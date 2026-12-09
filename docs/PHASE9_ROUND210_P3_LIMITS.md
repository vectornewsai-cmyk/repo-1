# PHASE9_ROUND210_P3_LIMITS.md — P3 đợt 210: phân phối N11b tải ~1 (4 điểm: 1.296/2.193/2.592 ĐẠT + 8.874 KHÔNG ĐẠT — tải ~1 KHÔNG bảo đảm decode nhanh) + R2 14/14 không trượt + đề xuất R2' cụ thể (J: max(12, 3×decode+1), 0/27 trượt) + reboot giữa đợt + chồng lấn W1 (F-210-P3-1)

**Verdict: PHÂN PHỐI N11b ĐÃ ĐO XONG — tải ~1 KHÔNG bảo đảm decode nhanh (kết luận (o1)-209 được xác nhận bằng 3 điểm tải ~1 mới); R2 GIỮ 14/14, 0 trượt, 0 leo thang (trượt 208 KHÔNG tái hiện đợt thứ hai liên tiếp); drift CHƯA cả 5 pass theo luật cụm (a5); partialFailReason 0 rec (19 lần load cửa sổ). Đề xuất R2' cụ thể (J) — P3 KHÔNG tự đổi công thức, parent phán. Không đổi code app đợt này (chỉ probe/analyzer/dive mới). Suite 129/130 (1 test R2 wiring FLAKY dưới tải — xem §2, không phải hồi quy code); tsc 0, vite PASS, bundle không đổi (`index-vfLD4pS7.js`).**

Đợt 210 mở lượt cron 06:35 +07 29/11/2026 (= 23:35:51Z 28/11, run 221).
Nhiệm vụ theo (o1)/(o2)-209: (1) đo PHÂN PHỐI decode đầu N11b qua NHIỀU
điểm tải ~1 thật (209 chỉ có 1 điểm tải ~1: 8.874 ms KHÔNG ĐẠT); (2) đề
xuất R2' CỤ THỂ khi biên rebuild #1 đợt 209 chỉ 0,86 s — ĐỀ XUẤT, KHÔNG
tự đổi công thức; (3) R2 giữ 10/10, 0 trượt; drift theo LUẬT CỤM (a5);
N11b theo THƯỚC ĐỨNG (a6). Nguồn quyết duy nhất: aggregate 209 THẬT
(49.998 B, md5 1e180efc — parent viết §14.2, 26 quyết (a)–(r), SẠCH lần
thứ mười ba; P3 xác minh md5 lúc 23:59:14Z, TRƯỚC khi live 209 bị viết
lại lần nữa trong đợt — xem §8 F-210-P3-2). Aggregate 204–208 THẬT:
9e93a3cc / ba445baa / 843864a9 / ff28ed36 / c9bf886d (P3 xác minh lại
00:48:20Z — vẫn đúng). Boot đo: #144 (4726fa6a, btime 22:26:00Z) cho
pass normal-long; REBOOT giữa đợt 00:25:32Z → boot #145 (516bec4f,
ứng viên — T01-210 survey số hiệu), các pass normal a–d chạy trên
#145. Video đo: longA-300s-gop300-720p như 203–210. Bundle đo:
`index-vfLD4pS7.js` (md5 cdc5a4cb, cả 5 pass — không rebuild giữa pass).

## §1. Code đã đổi — probe/analyzer/dive 210 (KHÔNG đổi code app)

`benchmarks/reverse210/audio-probe-210.mjs` (mới, bản sao probe 209,
port 4370/9394, recorder `__vcutRec210`, thư mục ra round210-p3,
W1-guard kiểm cả hai đường `round210-t4/W1-ACTIVE` + repo-root):
giữ nguyên recorder `pfr` + `frozen` của 209, không thêm instrumentation.

`hidden_files/round210-p3/analyze210.py` (bản sao analyze209.py, không
đổi logic) + `longA210-dive-210.mjs` (bản sao dive 209, CÙNG luật cụm)
+ `r2p210.py` (mới — đánh giá offline 9 ứng viên R2' trên 27 rebuild
thật 208+209+210; xem §5) + `run-normal-once.sh` (mới — chạy 1 pass
normal 90 s với SUFFIX riêng, đợi tải rảnh như watcher 209: load1 <
1,2 VÀ load5 < 2,0 giữ 3 lần poll 15 s, tối đa 900 s rồi best-effort)
+ `run-normal-long.sh` / `run-suite210.sh` (bản sao 209).

## §2. Kiểm chứng unit — 129/130 (1 test R2 wiring FLAKY dưới tải, KHÔNG phải hồi quy)

15 file suite reverse (`node --experimental-strip-types`, đếm theo exit
code + số ✗ — F-208-P3-1): **129/130 PASS, 1 ✗, 14/15 file exit 0**
(`reverseAudio.test` 8; P3 192: 12, 193: 16, 194: 7, 195: 3, 196: 5,
197: 6, 198: 14, 199: 11, 201: 10, 202: 7, 203: 12, 206: 4, 207: 4/5;
`reversePlayback.test` 10). File lỗi duy nhất: `reverseAudio207P3`
— test wiring R2 "trigger sớm theo decode trước + leo thang 20 s".
- **Bằng chứng flaky (không phải hồi quy code):** (1) KHÔNG file nào
  trong `apps/web/src` đổi sau 20:00Z 28/11 (bundle md5 cdc5a4cb y hệt
  209, lúc đó suite 130/130); (2) chạy lại riêng file này 3 lần: 1 lần
  PASS 5/5, 2 lần FAIL — mà FAIL ở 2 assert KHÁC NHAU (lần 1: pha D,
  `windowRebuilds` 3 !== 2 tại ph=242,5; lần 3: pha B, rebuild sớm tại
  ph=278); (3) cơ chế: test dùng `setTimeout` thật (delay 3000/8000
  ms) + đo `lastDecodeMs` bằng `Date.now()` — dưới tải cao, delay
  3000 ms overshoot → firstMs lớn hơn → R2 = 2×firstMs+1 lớn hơn →
  mép trigger dịch qua biên kiểm (242,5 vs ~241,8 chỉ cách 0,7 s;
  278 vs mép ~277). Cùng mẫu nhiễu thời gian đã thấy ở các test
  dùng timer thật. (4) Chạy lại toàn bộ suite lần 2 đã BỊ HỦY giữa
  chừng (kill lúc W1b mở — xem §8; log dừng ở file 206, không dùng
  làm bằng chứng).
- `npx tsc --noEmit` (apps/web): **0 lỗi** (chạy 00:03Z).
- `npx vite build`: **PASS 27,86 s** — bundle `index-vfLD4pS7.js`
  md5 cdc5a4cb0e34c1968b6eb68742e8b510, KHÔNG ĐỔI so với 209. Cả 5 pass
  headed chạy trên đúng bundle này.

## §3. N11b — PHÂN PHỐI TẢI ~1: 4 ĐIỂM, 3 ĐẠT + 1 KHÔNG ĐẠT XA (8.874 ms) — TẢI ~1 KHÔNG BẢO ĐẢM DECODE NHANH

Phán theo (a6)-209: **thước đứng là decode cửa sổ đầu
(`lastWindowDecodeMs` tại record loaded đầu tiên), bar 5.000 ms;
thước click→loaded giữ làm thước phụ.** Định nghĩa "tải ~1 thật":
load1 lúc click < 1,2 (loadStart của probe — đo đúng lúc bấm ngược,
sau setup). Ba điểm mới đợt 210 đều tải ~1 thật SUỐT pass (giữa/cuối
cũng ~1, trừ d vọt cuối do luồng khác — xem bảng).

| Pass (boot) | click→loaded | decode | Load click → giữa → cuối | Phán thước đứng |
|---|---|---|---|---|
| 209 normal lần 1 (#143, đối chiếu) | 10.794 | **8.874 KHÔNG ĐẠT** | 0,74 → 0,54 → (4,10) | KHÔNG ĐẠT xa (+77%) |
| 210 normal-b (#145) | 2.809 | **2.193 ĐẠT** | 0,89 → 0,68 → 0,70 | ĐẠT |
| 210 normal-c (#145) | 1.881 | **1.296 ĐẠT** | 1,06 → 0,95 → 0,95 | ĐẠT (nhanh nhất từng thấy) |
| 210 normal-d (#145) | 3.008 | **2.592 ĐẠT** | 0,64 → 4,21 → 4,21 | ĐẠT (caveat: tải vọt giữa pass) |
| 210 normal-a (#145, KHÔNG phải tải ~1) | 3.185 | 2.028 | 2,34 → 4,83 → 4,83 | (điểm tham chiếu, không tính vào phân phối tải ~1) |
| 210 normal-long (#144, KHÔNG phải N11b) | 11.628 | 9.591 | 2,22 → 12,40 → 13,01 | (chạy ngay, không đợi tải) |
| 208 normal (đối chiếu, click 1,24) | 5.060 | 3.747 ĐẠT | 1,24 → 1,19 → 1,19 | ĐẠT (điểm tải ~1,24 — sát bar trên) |

- **Phân phối decode đầu TẢI ~1 (n=4): min 1.296 ms, median 2.392 ms,
  mean 3.739 ms, max 8.874 ms; dải 7.578 ms, tỉ lệ max/min 6,9×;
  ĐẠT 3/4 (75%).** Ba điểm mới đều ĐẠT và đều nhanh (1,3–2,6 ms),
  nhưng điểm 8.874 ms đợt 209 NẰM TRONG CÙNG PHÂN PHỐI — không phải
  outlier (dải toàn bộ 9 điểm: 1.296–9.591 ms; xem dưới). **Kết luận
  (o1): tải ~1 KHÔNG bảo đảm decode nhanh; N11b CHƯA ĐẠT ở mức phân
  phối** — không thể coi N11b là ĐẠT ổn định khi 1/4 điểm tải ~1 vượt
  bar tới 77%. Điểm 3.747 ms đợt 208 chỉ là một lần rút trong phân
  phối rộng, không phải mức sàn (điểm nhanh nhất nay là 1.296 ms,
  điểm chậm nhất 9.591 ms — cùng video, cùng bundle họ).
- **Toàn bộ decode đầu (n=9, cùng video + bundle họ): 1.296, 2.028,
  2.193, 2.592, 3.747, 5.054, 5.288, 8.874, 9.591 ms — median 3.747,
  mean 4.518, ĐẠT 5/9 (56%).** Không có tương quan đơn điệu với tải
  lúc click: decode 2.028 ms ở tải 2,34 NHANH HƠN decode 5.054 ms ở
  tải 3,00 và 9.591 ms ở tải 2,22; decode 8.874 ms ở tải 0,74 CHẬM
  HƠN decode 1.296 ms ở tải 1,06. Decode đầu biến thiên theo yếu tố
  khác ngoài load1 tức thời (trạng thái cache/disk, GC, lịch trình
  CPU lúc decode — chưa xác định được yếu tố nào; không suy đoán
  thêm).
- **Phần dư fetch+setup (thước1 − thước2 − khoảng lấy mẫu) TĂNG THEO
  TẢI, ỔN ĐỊNH HƠN decode:** 308 ms @click 0,64 (d) / 477 ms @1,06
  (c) / 523 ms @0,89 (b) / 1.047 ms @2,34 (a) / 1.619 ms @2,22 (long)
  / 1,6–1,9 ms @3+ (209). Fetch 60 MB là thành phần nhạy tải nhưng
  có quy luật; decode (1,3–9,6 ms) mới là thành phần biến thiên
  mạnh, không theo tải.

## §4. Các pass — R2 14/14, 0 trượt; drift CHƯA cả 5 pass

### Pass normal-long 150 s (#144, 00:09:27–00:13:28Z)
Records 3.165, sounding 2.881, ph 300,1 → 221,97 (78,0 s ctxT trong
150 s wall — hold). `abortedW1=false`, `wroteDuringW1=false`. Tải:
mở 2,22 → giữa 12,40 → cuối 13,01 (luồng khác vào việc nặng giữa
pass). `playFalse` Δ=0, `holdBranchRestart` Δ=0, `holdMaxSec` 4,891 s.
Drift THO med 0,215 / p90 0,448 / max 1,833 (xem §6).

| Rebuild | Trigger (ph / ctxT) | Preload dùng | Decode | Im lặng |
|---|---|---|---|---|
| #1 (R2) | ≈289,4 / 20,230 | 20,182 (= 2×9,591+1) | 6.394 ms | 0 |
| #2 (R2) | ≈270,5 / 38,954 | 13,788 (= 2×6,394+1) | 9.030 ms | 0 |
| #3 (R2) | ≈260,3 / 51,632 | 19,060 (= 2×9,030+1) | 9.723 ms | 0 |
| #4 (R2) | ≈250,4 / 63,263 | 20,446 (= 2×9,723+1) | 9.528 ms | 0 |
| #5 (R2) | ≈240,3 / 76,341 | 20,056 (= 2×9,528+1) | 10.646 ms | 0 |
| #6 (R2) | ≈230,4 / 86,921 | 22,292 (= 2×10,646+1) | 10.930 ms | 0 |
| #7 | (đang chạy lúc hết pass) | — | — | 0 |

- **R2 KHÔNG trượt — 6/6 rebuild hoàn tất được bao phủ** (cả 6 trigger
  khớp đúng công thức 2×decode+1 từng số); biên nhỏ nhất 4,758 s
  (#2: 13,788−9,030); `preloadEscalations` Δ=0,
  `preloadFallbackTriggers` Δ=0. Partial (Δpartial=7 gồm cả cửa sổ
  đầu), 0 cache, 0 full, `partialFail` Δ=0.
- **Im lặng: 0 đoạn ≥ 0,1 s.** Tiếng đầu idx 284; RMS=0 sau tiếng đầu:
  0 record; rms<0,1: 0 record. Tick drought 0 khoảng ≥ 300 ms ctxT
  (max 94 ms wall). Lưu ý: recorder đói nặng trong pass này (median
  sample 20,4 ms, max gap 1.786 ms, n>100 ms: 328 — do tải vọt lên
  12–13 giữa pass).

### Pass normal-a 90 s (#145, 00:29:36–00:31:09Z — watcher bắt cửa yên 0,77 nhưng setup vọt lên 2,34)
Records 3.280, sounding 3.113, ph 300,33 → 240,43 (59,9 s ctxT).
`abortedW1=false`, `wroteDuringW1=false`. Tải: mở 2,34 → giữa 4,83
→ cuối 4,83. `playFalse` Δ=0, `holdBranchRestart` Δ=0, `holdMaxSec`
7,050 s. Drift (verdict pass): THO med 0,126 / p90 0,322 / max
0,630; frozen med 0,152 / p90 0,363 / max 0,630 (vượt bar 46);
moving med 0,100 / p90 0,178 / max 0,485 (vượt bar 0). Dive (cùng
luật cụm): **8 cụm** → **CHƯA**.

| Rebuild | Trigger (ph / ctxT) | Preload dùng | Decode | Im lặng |
|---|---|---|---|---|
| #1 (R2) | ≈273,4 / 36,232 | 5,056 (= 2×2,028+1) | 2.307 ms | 0 |
| #2 (R2) | ≈250,5 / 58,491 | 5,614 (= 2×2,307+1) | 1.426 ms | 0 |
| #3 | (đang chạy lúc pass kết thúc) | 3,852 (= 2×1,426+1) | — | 0 |

- **R2: 2/2, KHÔNG trượt** (biên 2,749 s và 4,188 s);
  `preloadEscalations` Δ=0, `preloadFallbackTriggers` Δ=0.
  Partial (Δpartial=3), 0 cache, 0 full, `partialFail` Δ=0.
- **Im lặng — CAVEAT ĐO (không phải 0 sạch):** RMS=0 sau tiếng đầu: **2
  mẫu đơn lẻ (idx 542, 653)** — không tạo thành đoạn ≥ 0,1 s nào
  (mỗi mẫu 1 record, wall 0 ms), nhưng cả hai đều kề khoảng ĐÓI MẪU:
  gap lớn nhất 5.470 ms wall / 3,51 s ctxT (idx 652→653, ph đóng
  băng 290,37) — recorder không ghi được mẫu nào trong 3,5 s ctxT
  đó, nên KHÔNG có bằng chứng tiếng trong khoảng mù này. Quanh 2
  rebuild: RMS=0 trong ctxT±3 s = 0. Kết luận trung thực: 0 đoạn im
  lặng ĐO ĐƯỢC ≥ 0,1 s; 1 khoảng mù 3,5 s ctxT không kết luận được.
  Recorder đói cả pass (median 13,6 ms, max gap 5.470 ms, n>100 ms:
  44 — tải giữa pass 4,83 do luồng khác).

### Pass normal-b 90 s (#145, 00:33:36–00:35:08Z — tải ~1 thật suốt pass)
Records 4.055, sounding 3.899, ph 300,43 → 230,47 (70,0 s ctxT).
`abortedW1=false`, `wroteDuringW1=false`. Tải: mở 0,89 → giữa 0,68
→ cuối 0,70. `playFalse` Δ=0, `holdBranchRestart` Δ=0, `holdMaxSec`
1,930 s. Drift: THO med 0,130 / p90 0,322 / max 0,570; frozen med
0,152 / p90 0,367 / max 0,570 (vượt bar 41); moving med 0,107 /
p90 0,174 / max 0,459 (vượt bar 0). Dive: **8 cụm** → **CHƯA**.

| Rebuild | Trigger (ph / ctxT) | Preload dùng | Decode | Im lặng |
|---|---|---|---|---|
| #1 (R2) | ≈273,7 / 31,872 | 5,386 (= 2×2,193+1) | 2.403 ms | 0 |
| #2 (R2) | ≈250,6 / 55,052 | 5,806 (= 2×2,403+1) | 1.256 ms | 0 |
| #3 | (đang chạy lúc pass kết thúc) | 3,512 (= 2×1,256+1) | — | 0 |

- **R2: 2/2, KHÔNG trượt** (biên 2,983 s và 4,550 s); leo thang 0,
  fallback 0. Partial (Δpartial=3), 0 cache, 0 full, `partialFail`
  Δ=0. **Im lặng: 0** (RMS=0 sau tiếng đầu: 0; rms<0,1: 0).
  Recorder khỏe (median 13,0 ms, max gap 487 ms, n>100 ms: 21).
  Pass sạch nhất đợt (holdMaxSec chỉ 1,93 s; 70,0 s ctxT / 90 s wall).

### Pass normal-c 90 s (#145, 00:40:06–00:41:37Z — tải ~1 thật suốt pass)
Records 3.673, sounding 3.569, ph 300,47 → 232,5 (68,0 s ctxT).
`abortedW1=false`, `wroteDuringW1=false`. Tải: mở 1,06 → giữa 0,95
→ cuối 0,95. `playFalse` Δ=0, `holdBranchRestart` Δ=0, `holdMaxSec`
1,280 s. Drift: THO med 0,115 / p90 0,381 / max 0,859; frozen med
0,152 / p90 0,448 / max 0,859 (vượt bar 126); moving med 0,081 /
p90 0,163 / max 0,585 (vượt bar 2). Dive: **17 cụm** → **CHƯA**.

| Rebuild | Trigger (ph / ctxT) | Preload dùng | Decode | Im lặng |
|---|---|---|---|---|
| #1 (R2) | ≈273,1 / 29,611 | 5,000 (SÀN 5 s; R2 thô 2×1,296+1=3,592) | 2.527 ms | 0 |
| #2 (R2) | ≈250,4 / 51,580 | 6,054 (= 2×2,527+1) | 3.726 ms | 0 |
| #3 | (đang chạy lúc pass kết thúc) | 8,452 (= 2×3,726+1) | — | 0 |

- **R2: 2/2, KHÔNG trượt** (biên 2,473 s và **2,328 s — biên nhỏ
  nhất đợt**); leo thang 0, fallback 0. Partial (Δpartial=3), 0
  cache, 0 full, `partialFail` Δ=0. **Im lặng: 0** (RMS=0 sau tiếng
  đầu: 0). Recorder khỏe (median 12,9 ms, max gap 500 ms).
  Lưu ý: rebuild #1 là lần ĐẦU TIÊN sàn 5 s của R2 phát huy tác dụng
  (decode đầu 1,296 ms → R2 thô chỉ 3,592 s; sàn nâng lên 5,000 s).

### Pass normal-d 90 s (#145, 00:43:21–00:44:52Z — tải ~1 lúc click, vọt giữa pass)
Records 3.657, sounding 3.531, ph 300,53 → 231,7 (68,8 s ctxT).
`abortedW1=false`, `wroteDuringW1=false`. Tải: mở 0,64 → giữa 4,21
→ cuối 4,21 (luồng khác vào việc nặng giữa pass — N11b vẫn tính vì
decode đầu đo đúng lúc click, tải 0,64). `playFalse` Δ=0,
`holdBranchRestart` Δ=0, `holdMaxSec` 2,040 s. Drift: THO med 0,104
/ p90 0,300 / max 1,644; frozen med 0,122 / p90 0,381 / max 0,926
(vượt bar 110); moving med 0,085 / p90 0,148 / max 0,778 (vượt bar
3). Dive: **9 cụm** → **CHƯA**.

| Rebuild | Trigger (ph / ctxT) | Preload dùng | Decode | Im lặng |
|---|---|---|---|---|
| #1 (R2) | ≈274,7 / 28,372 | 6,184 (= 2×2,592+1) | 2.132 ms | 0 |
| #2 (R2) | ≈250,5 / 49,830 | 5,264 (= 2×2,132+1) | 2.800 ms | 0 |
| #3 | (đang chạy lúc pass kết thúc) | 6,600 (= 2×2,800+1) | — | 0 |

- **R2: 2/2, KHÔNG trượt** (biên 4,052 s và 2,464 s); leo thang 0,
  fallback 0. Partial (Δpartial=3), 0 cache, 0 full, `partialFail`
  Δ=0. **Im lặng: 0** (RMS=0 sau tiếng đầu: 0). Recorder khỏe
  (median 12,8 ms, max gap 431 ms).
- **Tổng R2 đợt 210: 14/14 rebuild hoàn tất được bao phủ (long 6 +
  a/b/c/d 2×4), 0 trượt, 0 leo thang, 0 fallback 20 s.** Biên nhỏ
  nhất đợt 2,328 s (c #2) — tốt hơn hẳn 0,86 s của 209. Trượt 208
  KHÔNG tái hiện đợt thứ hai liên tiếp (209: 0/10 → 210: 0/14).

## §5. Đề xuất R2' CỤ THỂ (offline trên 27 rebuild thật 208+209+210 — KHÔNG tự đổi công thức)

Phương pháp (`r2p210.py`): với mỗi rebuild k, preload ứng viên chỉ
được tính TỪ CÁC DECODE TRƯỚC ĐÓ (không dùng decode hiện tại — tránh
nhìn trước); trượt nếu decode_k > preload_k. Tất cả ứng viên giữ
trần 25 s + sàn 5 s hiện có của `adaptivePreloadSec` (trừ D/J có sàn
riêng 12 s). Dữ liệu: 9 pass, 27 rebuild (208: 3; 209: 13; 210: 11 —
kể cả rebuild #1 của mỗi pass, nơi rủi ro tập trung).

| Ứng viên | Công thức preload | Trượt | Biên nhỏ nhất khi ĐỦ |
|---|---|---|---|
| A — R2 gốc | max(5, 2×decode_trước+1) | **1/27** | 0,860 s |
| B — max 3 gần nhất | max(5, 2×max(3 decode gần nhất)+1) | 1/27 | 0,860 s |
| C — median 3 gần nhất | max(5, 2×median(3 gần nhất)+1) | 2/27 | 0,860 s |
| D — sàn 12 s | max(12, 2×decode_trước+1) | **0/27** | 1,284 s |
| E — sàn 0,75×max đã thấy | max(5, 2×decode_trước+1, 0,75×max_decode_đã_thấy) | 1/27 | 0,860 s |
| F — max 5 gần nhất | max(5, 2×max(5 gần nhất)+1) | 1/27 | 0,860 s |
| G — B + sàn 0,75×max | max(5, 2×max(3 gần nhất)+1, 0,75×max_đã_thấy) | 1/27 | 0,860 s |
| H — hệ số 2,5× | max(5, 2,5×decode_trước+1) | 0/27 | 0,839 s |
| I — hệ số 3× | max(5, 3×decode_trước+1) | 0/27 | 2,473 s |
| **J — sàn 12 + hệ số 3× (ĐỀ XUẤT)** | **max(12, 3×decode_trước+1)** | **0/27** | **2,713 s** |

- **Phát hiện then chốt: chế độ trượt DUY NHẤT trong 27 rebuild là
  rebuild #1 sau decode đầu NHANH (208: 3.747 ms → 9.528 ms, tỉ lệ
  2,54×; preload R2 chỉ 8,494 s).** Các ứng viên max/median/sàn-theo-
  max-đã-thấy (B/C/E/F/G) đều KHÔNG cứu được #1 — vì ở #1 chỉ có ĐÚNG
  1 decode trước đó, max/median của 1 mẫu = chính mẫu đó. Chỉ sàn
  tuyệt đối (D/J) hoặc hệ số lớn hơn (H/I) mới cứu được #1. Tỉ lệ
  decode sau/trước trên 27 cặp kề: min 0,52 / med 1,08 / max 2,54;
  >2×: 2 cặp (cả hai đều là rebuild #1: 2,54× đợt 208, 2,03× đợt
  209-long); tỉ lệ rebuild #1 qua 9 pass: 2,54 / 2,03 / 0,82 / 0,93
  / 1,14 / 1,10 / 1,95 / 0,82 / 0,67. Tỉ lệ các rebuild sau: max
  1,66× — hệ số 3× dư dả cho mọi rebuild sau #1; điểm yếu duy nhất
  là #1 (mẫu đơn, phương sai lớn).
- **Đề xuất chính — R2' (J): `preloadSec = min(25, max(12,
  3×lastDecodeSec + 1))`** (tức nâng sàn 5 → 12 s VÀ hệ số 2 → 3).
  Trên dữ liệu thật: 0/27 trượt, biên xấu nhất 2,713 s (trường hợp
  208 #1: decode 9,528 s vs preload 12,241 s) — gấp 3,2× biên xấu
  nhất của R2 gốc (0,860 s). Chi phí: trigger sớm hơn tối đa ~7 s ở
  rebuild đầu khi decode nhanh (sàn 12 thay vì 5); công việc decode
  KHÔNG đổi (vẫn 1 lần decode mỗi cửa sổ); bộ nhớ thêm ~1 cửa sổ âm
  thanh 12 s (không đáng kể so với file 60 MB). Phương án dự phòng
  đơn giản hơn — R2' (D): chỉ nâng sàn 5 → 12 s, giữ hệ số 2:
  0/27 trượt, biên xấu nhất 1,284 s. KHÔNG khuyến nghị B/C/E/F/G
  (không sửa được chế độ trượt duy nhất đã thấy) và H (0/27 nhưng
  biên xấu nhất 0,839 s — mỏng hơn cả R2 gốc).
- **Caveat:** 27 rebuild là mẫu nhỏ; J/D/H/I đều 0/27 NÊN không phân
  biệt được bằng số trượt — phân biệt bằng biên xấu nhất (J tốt
  nhất). Đề xuất cần parent phán trước khi đổi code; P4-210 kiểm
  chứng độc lập trên cùng JSON.

## §6. Drift theo LUẬT CỤM (a5) — CHƯA cả 5 pass; MOVING chỉ là quan sát phụ

Phán theo (a5)-209: **GIỮ LUẬT CỤM** — verdict chính theo góc đầy đủ
(dense) + luật cụm gộp của P4 (S2, |drift| > 0,5 s, cụm = mẫu vượt
bar kề nhau theo idx in-pass). Chuẩn MOVING chỉ ghi làm quan sát phụ.

| Pass | FROZEN (ph đóng băng) | MOVING (ph đang chạy) | Cụm dense (dive) | Verdict luật cụm |
|---|---|---|---|---|
| 210-normal-long | n=2.193 med 0,267 p90 0,463 max 1,593; vượt bar 121 | n=688 med 0,070 p90 0,196 max 1,833; vượt bar 10 | **34** (S2 over-bar 125 mẫu, kept 2.784, stale 64, lag 97) | **CHƯA** |
| 210-normal-a | n=1.951 med 0,152 p90 0,363 max 0,630; vượt bar 46 | n=1.162 med 0,100 p90 0,178 max 0,485; vượt bar 0 | **8** (S2 over-bar 46 mẫu, kept 3.101, stale 4, lag 12) | **CHƯA** |
| 210-normal-b | n=2.368 med 0,152 p90 0,367 max 0,570; vượt bar 41 | n=1.531 med 0,107 p90 0,174 max 0,459; vượt bar 0 | **8** (S2 over-bar 41 mẫu, kept 3.893, stale 3, lag 6) | **CHƯA** |
| 210-normal-c | n=2.256 med 0,152 p90 0,448 max 0,859; vượt bar 126 | n=1.313 med 0,081 p90 0,163 max 0,585; vượt bar 2 | **17** (S2 over-bar 128 mẫu, kept 3.562, stale 2, lag 7) | **CHƯA** |
| 210-normal-d | n=2.197 med 0,122 p90 0,381 max 0,926; vượt bar 110 | n=1.333 med 0,085 p90 0,148 max 0,778; vượt bar 3 | **9** (S2 over-bar 113 mẫu, kept 3.526, stale 2, lag 4) | **CHƯA** |
| 209-normal-long (đối chiếu) | n=2.085 med 0,263 p90 0,496 max 1,563; vượt bar 182 | n=622 med 0,081 p90 0,211 max 1,796; vượt bar 10 | 40 | CHƯA |
| 209-normal lần 2 (đối chiếu) | n=1.407 med 0,222 p90 0,463 max 0,652; vượt bar 82 | n=804 med 0,081 p90 0,159 max 0,570; vượt bar 1 | 17 | CHƯA |

- **Mẫu cụm vẫn như cũ:** cụm gom ở playhead đóng băng, biên
  −0,50..−0,65 (dao động răng cưa frozen) — artefact đo, không phải
  lỗi phát; KHÔNG đổi hành vi phát. Số cụm thấp nhất đợt này (8/8 ở
  a/b — pass ít đóng băng nhất: holdMaxSec 7,05/1,93 s) vẫn CHƯA theo
  luật cụm (luật đếm cụm, không có ngưỡng "đủ ít cụm thì ĐẠT" — parent
  giữ luật theo (a5)).
- **Theo chuẩn MOVING (quan sát phụ):** med 0,070–0,107 / p90
  0,148–0,196 — gần như ĐẠT cả 5 pass; chỉ 0–10 mẫu vượt bar, toàn
  spike đơn lẻ tại điểm chuyển tiếp hoặc mẫu kề chuỗi đóng băng.

## §7. partialFailReason — 0 rec ở CẢ 5 pass (19 lần load cửa sổ)

- Pass normal-long: **0 record có pfr** — 7 lần load cửa sổ (1 cửa
  sổ đầu + 6 rebuild), toàn bộ partial thành công, 0 full decode,
  `partialFail` Δ=0. Pass normal-a/b/c/d: **0 record có pfr** mỗi
  pass — 3 lần load cửa sổ mỗi pass (1 đầu + 2 rebuild), toàn bộ
  partial thành công, `partialFail` Δ=0. Case partial fail của
  rebuild hog #1 đợt 207 VẪN KHÔNG tái hiện được (đợt 209: 0 rec /
  13 lần load; đợt 210: **0 rec / 19 lần load** — cộng dồn 0/32 hai
  đợt gần nhất). Lý do đợt 207 VẪN CHƯA XÁC ĐỊNH — instrumentation
  đã sẵn (§1-209), nợ chuyển thành "chờ lần partial fail tiếp theo".

## §8. W1 + reboot + kiểm chứng độc lập + VIẾT LẠI AGGREGATE

- **REBOOT GIỮA ĐỢT — boot #144 CHẾT, boot mới #145:** btime mới
  **00:25:32Z** 29/11 (516bec4f-3387-4e9d-9aa0-bdb23aa82128 — theo
  windows.md T4-210; T01-210 survey số hiệu). Pass normal-long chạy
  trên #144 (00:09:27–00:13:28Z); runtime restart giết driver của P3
  lúc ~00:25–00:26Z (đang chờ ở pass normal-a, poll cuối 00:25:57Z)
  — P3 khởi động lại driver 00:27:05Z trên boot mới; các pass
  normal a–d chạy trên #145 (00:27:05–00:45:52Z). T4-210: poller
  lượt 1 chết theo reboot (15 poll, 0 cửa mở); T9-210 daemon chết
  theo reboot (mẫu F-209-T9-5). Không có reboot nào khác trong lúc
  P3 đo. **Caveat:** N11b/R2/drift đợt này đo trên 2 boot — cùng
  video, cùng bundle (md5 không đổi), nên số đo gộp được; ghi rõ
  boot từng pass ở §3/§4.
- **W1 — F-210-P3-1 (CHỒNG LẤN, BÁO THEO SỰ THẬT — P3 KHÔNG tự kết
  luận "0 vi phạm", parent phán; xem (p2)-209):** T4-210 mở 2 cửa
  trong lúc P3 làm việc: **W1a 00:45:47–00:49:22Z** (mốc NGOÀI) và
  **W1b 00:50:28–00:54:03Z** (theo windows.md T4-210, kiểm lại
  00:54:19Z). Chồng lấn của P3:
  (1) Trong W1a: append `driver-normals.log` 00:45:52Z (dòng kết
  driver) + append `probe-210-longA-normal-d.log` ("exit=0")
  00:45:52Z; ghi `analyze210-normal-d.out` + `longA210-normal-d-
  dive.log` 00:45:59Z; ghi `r2p210.out` (bản v1) 00:46:37Z. Tất cả
  là file text nhỏ trong thư mục riêng round210-p3, không tải, không
  file repo, không tín hiệu điều phối. **Workload đo (Chrome headless
  + probe) đã chết từ 00:44:52Z — 55 s TRƯỚC khi W1a mở; không pass
  nào chạy trong W1a.** Cả 5 pass: `abortedW1=false`,
  `wroteDuringW1=false` (probe tự kiểm W1-ACTIVE mỗi giây trong lúc
  ghi + hoãn ghi JSON nếu W1 mở).
  (2) Trong W1b: ghi lại `r2p210.out` ~00:50:44Z (16 s sau khi cửa
  mở) — lỗi check-then-write của chính P3: một lệnh exec gộp kiểm W1
  + chạy script + ghi file, nên kết quả kiểm (W1 ĐÃ MỞ, thấy trong
  output `ls`) không chặn được lệnh ghi chạy ngay sau đó. Bài học:
  KHÔNG bao giờ gộp kiểm + ghi trong một lệnh; kiểm riêng, chỉ ghi
  sau khi kiểm sạch. Nặng hơn: **suite chạy lại (node test) vẫn chạy
  xuyên qua lúc W1b mở 00:50:28Z** — P3 phát hiện 00:51:01Z và KILL
  ngay (~00:51:0xZ), nhưng đã có ~35 s CPU test trong cửa sổ yên.
  Lần chạy lại này DỞ DANG (log dừng ở file 206, không chạy tới
  207P3/playback) — HỦY BỎ, không dùng làm bằng chứng (§2 chỉ dùng
  lần chạy đầy đủ đầu đợt).
  (3) Các lần kiểm W1 của P3 trước mỗi pass + trước suite/tsc/vite
  đầu đợt đều sạch (ghi trong log từng bước). So sánh tiền lệ:
  lớp "script/file text nhỏ trong thư mục riêng" đã được parent phán
  GHI NHẬN/KHÔNG TÍNH ở (p)-208/(p2)-209 (F-209-T10-1); nhưng phần
  suite-chạy-xuyên-W1b là lớp nặng hơn (CPU thật trong cửa sổ yên)
  — P3 ghi nhận riêng để parent phán, không tự xếp loại.
- **VIẾT LẠI AGGREGATE 209 — F-210-P3-2 (phát hiện độc lập, khớp
  T4-210 F-210-T4-2):** live aggregate 209 trên đĩa lúc P3 kiểm
  00:48:20Z là **c188812b** — KHÁC bản thật 1e180efc mà P3 đã xác minh
  lúc 23:59:14Z (trước khi đợt bắt đầu). Theo windows.md T4-210,
  live 209 bị viết lại 00:02:28Z (→ 57.176 B) và 00:04:26Z (→ 58.729
  B, chèn (q)=195 + đoạn đảo ngược (k)/(p1)/(p2)); live 206/207/208
  cũng bị viết lại 23:45:31Z rồi ĐƯỢC KHÔI PHỤC 00:04:07Z về bản thật
  (843864a9/ff28ed36/c9bf886d — P3 xác minh lại 00:48:20Z, vẫn
  đúng). **Bản thật 209 còn nguyên** tại
  `hidden_files/round209-fabricated-2354Z/aggregate-209-prefilled.md`
  (49.998 B, md5 1e180efc — P3 xác minh 00:48:20Z). P3 KHÔNG trích
  bản live đã viết lại; mọi quyết (o1)/(o2) dùng trong đợt này lấy
  từ bản thật đã xác minh lúc 23:59:14Z + LIMITS P3-209. P3 KHÔNG
  tự khôi phục aggregate (việc của parent).
- **MEMORY.md:** P3 KHÔNG sửa MEMORY.md (cấm). Không chạm file của
  luồng khác, GAP, aggregate, build-loop-log.md, §14.2.

## §9. Nợ + phát hiện ngoài phạm vi + file & bằng chứng

- **Nợ sang đợt 211 (P3):** (1) parent phán R2' (J chính / D dự
  phòng — §5) + phán N11b theo phân phối (3/4 điểm tải ~1 ĐẠT nhưng
  1 điểm vượt bar 77% — có coi N11b là CHƯA ĐẠT ổn định không);
  (2) `partialFailReason` của case 207-hog-#1 vẫn chưa xác định —
  chờ lần partial fail tiếp theo (0/32 hai đợt gần nhất); (3) drift
  luật cụm CHƯA cả 5 pass (8–34 cụm) — parent cân nhắc ngưỡng cụm
  hay giữ luật; (4) test reverseAudio207P3 flaky dưới tải (timer
  thật, biên 0,7 s) — nên nới biên kiểm hoặc dùng timer giả trong
  test; (5) khoảng mù recorder 3,5 s ctxT ở pass a (đói mẫu dưới tải
  4,83) — chưa rõ tiếng trong khoảng mù.
- **Phát hiện ngoài phạm vi:** F-210-P3-1 (chồng lấn W1a/W1b, xem
  §8); F-210-P3-2 (live aggregate 209 bị viết lại trong đợt, xem
  §8). Không push, không release/tag.
- **Batch P3 đợt 210 (stage, KHÔNG push): 2 entry / 2 đường dẫn /
  2 file mới** — `benchmarks/reverse210/audio-probe-210.mjs` (mới),
  `docs/PHASE9_ROUND210_P3_LIMITS.md` (mới). Scratch (không stage):
  `hidden_files/round210-p3/` — `analyze210.py`,
  `longA210-dive-210.mjs`, `r2p210.py`, `audio-probe-210-longA-
  300s-gop300-720p-{normal-long,normal-a,normal-b,normal-c,
  normal-d}.json`, `probe-210-longA-{normal-long,normal-a,normal-b,
  normal-c,normal-d}.log`, `wait-load1-run-normal.sh`,
  `run-normal-once.sh`, `run-normal-long.sh`, `run-suite210.sh`,
  `suite210/` (15 log file), `suite210.log`, `suite210-rerun.log`
  (DỞ DANG — đã hủy, chỉ giữ làm bằng chứng), `tsc210.log`,
  `vite210.log`, `analyze210-*.out`, `longA210-*-clusters.json`,
  `longA210-*-dive.log`, `driver-normals.log`, `r2p210.out`.
- Dữ liệu gốc đối chiếu: `hidden_files/round208-p3/` + `round209-p3/`
  (probe + JSON + analyze), LIMITS P3-209 §3–§9, LIMITS P4-209 §4
  (luật cụm + dive), aggregate 209 thật (md5 1e180efc — bản lưu
  `round209-fabricated-2354Z/aggregate-209-prefilled.md`), aggregate
  208 thật (md5 c9bf886d), aggregate 207 thật (md5 ff28ed36),
  aggregate 206 thật (md5 843864a9), aggregate 205 thật
  (md5 ba445baa), aggregate 204 thật (md5 9e93a3cc).
