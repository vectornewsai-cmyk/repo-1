# PHASE9_ROUND209_P3_LIMITS.md — P3 đợt 209: chạy bù normal-long (40 cụm, CHƯA theo luật cụm) + N11b KHÔNG ĐẠT cả 2 điểm mới (5.054 ms sít bar + 8.874 ms) + R2 10/10 không trượt (trượt 208 KHÔNG tái hiện) + aggregate 207/208 bị viết lại rồi được khôi phục

**Verdict: normal-long CHẠY BÙ XONG — 7/7 rebuild được R2 bao phủ, 0 im lặng rebuild ≥ 0,1 s, 0 leo thang; drift 40 cụm → CHƯA theo luật cụm (a5) GIỮ NGUYÊN; normal đầy đủ lần 2: 17 cụm → CHƯA; N11b KHÔNG ĐẠT cả 2 điểm mới — lần 1 (tải yên thật sự): decode 8.874 ms; lần 2 (đầy đủ): decode 5.054 ms, sít bar 54 ms (1,1%) — decode đầu biến thiên 3.747 → 8.874 ms, tải ~1 không bảo đảm decode nhanh; R2 10/10 rebuild đợt này được bao phủ, 0 trượt, 0 leo thang (trượt 208 KHÔNG tái hiện, nhưng biên rebuild #1 normal-long chỉ 0,86 s — rủi ro phương sai vẫn đứng); partialFailReason vẫn 0 rec (10+2 lần load cửa sổ). Không đổi code app đợt này (chỉ probe/analyzer/dive mới). Suite 130/130, tsc 0, vite PASS, bundle không đổi (`index-vfLD4pS7.js`).**

Đợt 209 mở lượt cron 03:35 +07 29/11/2026 (= 20:35:51Z 28/11, run 220).
Nhiệm vụ theo (r)-208 + (a3)/(a4)/(a5)/(a6)-208: (1) chạy bù normal-long
(đợt 208 P3 không chạy, không giải thích) + giải thích nếu không chạy;
(2) theo dõi R2 trượt (rebuild #1 đợt 208 decode 9.528 ms > preload
8,494 ms → im lặng 0,91 s ctxT — hồi quy F-208-P4-3); (3) phán drift
theo LUẬT CỤM (a5 — chuẩn MOVING chỉ là quan sát phụ); (4) điều tra
bất đồng hai thước N11b + đo lại N11b tải ~1 thật sự (a6 — thước đứng
decode đầu làm chuẩn phán từ 209, click→loaded là thước phụ);
(5) partialFailReason (0 partial fail cả 2 pass đợt 208 — tiếp tục
theo dõi). Nguồn quyết duy nhất: aggregate 208 THẬT (52.639 B, md5
c9bf886d02bb6063c936287041c36c4d — sau đính chính (q) 187 → 188 của
parent 21:15:21Z, xem §8; §14.2 parent 26 quyết (a)–(t), SẠCH
lần thứ mười hai) theo `hidden_files/round208-parent-close/my142-208.md`
— xem §8: file aggregate trên đĩa đã bị viết lại 20:48–21:00Z rồi được
khôi phục 21:06–21:10Z, P3 đã xác minh lại bằng md5. Aggregate 207
THẬT (99.166 B, md5 ff28ed36); aggregate 206 THẬT (76.523 B, md5
843864a9). Boot đo: f2fe36c3 (ứng viên #143, btime 20:23:34Z — T01-209
survey số hiệu, P3 không tự gán). Video đo: longA-300s-gop300-720p
như 203–208. Bundle đo: `index-vfLD4pS7.js` (cả 2 pass — bundle sau
fix epsilon đợt 208, không rebuild giữa pass).

## §1. Code đã đổi — probe/analyzer/dive 209 (KHÔNG đổi code app)

`benchmarks/reverse209/audio-probe-209.mjs` (mới, bản sao probe 208,
port 4368/9392, recorder `__vcutRec209`, thư mục ra round209-p3,
W1-guard kiểm cả hai đường `round209-t4/W1-ACTIVE` + repo-root):
giữ nguyên recorder `pfr` + `frozen` của 208, không thêm instrumentation
— phần dư overhead N11b tính được từ dữ kiện đã có (xem §3).

`hidden_files/round209-p3/analyze209.py` (bản sao analyze208.py, THÊM):
(1) mỗi rebuild in `preloadSecUsed` tại record hoàn tất + phán trượt
(decode/1000 > preload) + leo thang Δ tại đó; (2) N11b phân rã overhead:
thước1 − thước2 − khoảng lấy mẫu quanh flip = phần dư (fetch+setup).

`hidden_files/round209-p3/longA209-dive-209.mjs` (bản sao y nguyên
`longA208-dive-208.mjs` của P4-208, chỉ đổi đường 209 — CÙNG luật cụm,
không sửa luật): drift S2 dense (in-pass từ mẫu rms>0 đầu, loại lag),
vượt bar |drift| > 0,5 s, cụm = các mẫu vượt bar kề nhau theo idx
in-pass. P4-209 sẽ kiểm chứng độc lập trên cùng JSON.

`hidden_files/round209-p3/wait-load1-run-normal.sh` (bản sao watcher
208: đợi load1 < 1,2 VÀ load5 < 2,0 giữ 3 lần poll 15 s rồi chạy
normal 90 s; quá 1800 s chạy luôn best-effort, ghi rõ vào log) +
`run-normal-long.sh` (chạy ngay, không đợi tải — mục đích là cụm
drift + R2, không phải N11b).

## §2. Kiểm chứng unit — 130/130 (đếm theo exit code + số ✗, không theo footer)

15 file suite reverse (`node --experimental-strip-types`, kiểm exit
code từng file — theo F-208-P3-1): **130/130 PASS, 0 ✗, 15/15
file exit 0** (`reverseAudio.test` 8; P3 192: 12, 193: 16, 194: 7,
195: 3, 196: 5, 197: 6, 198: 14, 199: 11, 201: 10, 202: 7, 203: 12,
206: 4, 207: 5; `reversePlayback.test` 10). Không có test mới đợt
này (không đổi công thức R2; probe + phân tích là bằng chứng headed).
- `npx tsc --noEmit` (apps/web): **0 lỗi** (chạy 21:03Z).
- `npx vite build`: **PASS 11,54 s** — bundle `index-vfLD4pS7.js`
  md5 cdc5a4cb0e34c1968b6eb68742e8b510, KHÔNG ĐỔI so với trước khi
  build (cây ổn định từ sau fix epsilon đợt 208; không file nào
  trong `apps/web/src` đổi sau 20:00Z 28/11). Cả 2 pass headed chạy
  trên đúng bundle này.

## §3. N11b — KHÔNG ĐẠT cả 2 điểm mới (8.874 ms tải ~1 thật + 5.054 ms sít bar); phân phối decode đầu 3,7–8,9 s

Phán theo (a6)-208: **thước đứng là decode cửa sổ đầu
(`lastWindowDecodeMs` tại record loaded đầu tiên), bar 5.000 ms;
thước click→loaded giữ làm thước phụ + ghi caveat.** Cơ chế chênh
hai thước đã xác định từ code (không cần thêm instrumentation):
`loadSlot` (wiring:1003) làm `fetchImpl(url)` TRƯỚC — đọc toàn bộ
file 60 MB (blob → ArrayBuffer) — rồi mới gọi `loadReversedWindow`
(demux MP4 lấy frame AAC phủ cửa sổ 30 s + decode từng phần + slice
+ đảo kênh), mà `lastWindowDecodeMs` chỉ đo đúng `loadReversedWindow`.
Nên thước1 − thước2 = fetch 60 MB + click → tick → loadSlot + độ trễ
lấy mẫu (≤ khoảng giữa 2 record quanh lúc loaded lật). Phân rã trên
mỗi pass (analyze209.py in sẵn): thước1, thước2, khoảng lấy mẫu,
phần dư ≈ fetch+setup. **Phần dư ổn định 1,6–1,9 s trên cả 3 pass
đợt này + đợt 208 (1.293 ms) — fetch 60 MB là thành phần chính, tăng
theo tải; decode mới là thành phần biến thiên mạnh.**

| Pass | click→loaded | decode | Load mở → giữa → cuối | Phần dư (fetch+setup) |
|---|---|---|---|---|
| 208 normal | 5.060 | 3.747 ĐẠT | 1,24 → 1,19 → 1,19 | ~1.293 ms |
| 209 normal-long (KHÔNG phải N11b) | 7.176 | 5.288 | 3,55 → 0,95 → 0,95 | 1.715–1.888 ms (khoảng lấy mẫu quanh flip 173,1 ms — recorder đói lúc decode đầu dưới tải 3,55) |
| 209 normal lần 1 (bị cắt 43 s — N11b đã đo xong) | 10.794 | **8.874 KHÔNG ĐẠT** | 0,74 → 0,54 → (4,10 cuối do W1c + luồng khác) | 1.605–1.920 ms (khoảng lấy mẫu quanh flip 315,2 ms — recorder đói trong lúc decode 8,9 s; max gap mẫu 1.180,4 ms) |
| 209 normal lần 2 (đầy đủ) | 6.821 | **5.054 KHÔNG ĐẠT** | 3,00 → 1,61 → 1,61 | 1.623–1.767 ms (khoảng lấy mẫu quanh flip 143,9 ms) |

- **N11b lần 1: KHÔNG ĐẠT trên thước đứng (8.874 ms, vượt bar
  3.874 ms = 77%).** Điểm này đo dưới tải yên thật sự (load1 lúc
  click 0,74, lúc giữa pass 0,54 — W1b đã đóng, W1c chưa mở; cửa sổ
  click→loaded 21:41:46–21:41:57Z không có W1). Ba lần kiểm chéo khớp
  nhau: analyze in 8.874 ms; log probe `load cua so dau 10794ms`;
  R2 rebuild #1 dùng preload 18,748 = 2×8,874+1 đúng công thức.
  **Đối chiếu 208: cùng video, cùng bundle họ (fix epsilon chỉ đổi
  ≤ 1 mẫu), cùng tải ~1 — decode đầu 3.747 ms (208) vs 8.874 ms
  (209), chênh 2,4×. Dải biến thiên đã thấy trên longA là 2,8–11,2 s
  (208 §3) — 8.874 ms nằm trong dải, không phải outlier.** Kết luận:
  **tải ~1 không bảo đảm decode nhanh; điểm 3.747 ms đợt 208 có thể
  là lần rút nhanh, không phải mức sàn.** Cả hai thước đều vượt bar
  lần này (thước phụ 10.794 ms vượt 5.794 ms).
- **N11b lần 2 (đầy đủ): KHÔNG ĐẠT trên thước đứng (5.054 ms, vượt
  bar đúng 54 ms = 1,1%).** Sít bar tới mức nằm trong sai số lấy mẫu
  quanh flip (143,9 ms) — nhưng thước2 là `Date.now()` đo đúng
  `loadReversedWindow`, không chịu sai số lấy mẫu, nên 54 ms vượt là
  thật, chỉ là marginal. CAVEAT QUAN TRỌNG: tải lúc click 3,00 —
  watcher bắt cửa yên load1 0,80 lúc 21:54:39Z nhưng tải vọt lên
  trong ~15 s setup (mở app + import video + forward sample; load1
  lúc app-ready đã 2,84) — **điểm này KHÔNG phải tải ~1 thật sự như
  brief yêu cầu; lần 1 (0,74) mới là điểm tải ~1 sạch của đợt.** Cả
  hai thước đều vượt bar lần này (thước phụ 6.821 ms). Ba điểm decode
  đầu trên cùng video: 3.747 (208, ĐẠT) / 8.874 (209 lần 1, KHÔNG ĐẠT
  xa) / 5.054 (209 lần 2, KHÔNG ĐẠT sít) — **phân phối decode đầu
  rộng 3,7–8,9 s; N11b ở trạng thái biên (marginal): một điểm ĐẠT,
  hai điểm KHÔNG ĐẠT (một sít, một xa).** Phần dư fetch+setup ổn
  định 1.605–1.920 ms trên cả 3 pass đợt này (1.293 ms đợt 208) —
  fetch là thành phần ổn định, decode là thành phần biến thiên.

## §4. Pass normal-long 150 s — CHẠY BÙ XONG, R2 7/7, 0 im lặng

Chạy 21:06:41Z (ngay, không đợi tải — theo thiết kế run-normal-long.sh).
Records 2.963 (median sample ~20 ms), sounding 2.707, ph 300,37 →
229,97 (70,4 s ctxT trong 150 s wall — hold). `abortedW1=false`,
`wroteDuringW1=false`. Tải: mở 3,55 → giữa 0,95 → cuối 0,95 (tải
rơi giữa pass khi các luồng khác xong việc nặng). `playFalse` Δ=0,
`holdBranchRestart` Δ=0, `holdMaxSec` 5,259 s. Drift THO med 0,219 /
p90 0,452 / max 1,796 (xem §6).

| Rebuild | Trigger (ph / ctxT) | Preload dùng | Decode | Im lặng |
|---|---|---|---|---|
| #1 (R2) | ≈279,2 / 32,813 | 11,576 (= 2×5,288+1) | 10.716 ms | 0 |
| #2 (R2) | ≈270,3 / 45,282 | 22,432 (= 2×10,716+1) | 17.804 ms | 0 |
| #3 (R2) | ≈260,3 / 55,272 | 25,00 (trần; 2×17,804+1=36,61) | 15.879 ms | 0 |
| #4 (R2) | ≈250,9 / 64,032 | 25,00 (trần) | 12.119 ms | 0 |
| #5 (R2) | ≈246,2 / 71,471 | 25,00 (trần) | 13.650 ms | 0 |
| #6 (R2) | ≈240,2 / 79,961 | 25,00 (trần) | 15.164 ms | 0 |
| #7 (R2) | ≈230,1 / 88,898 | 25,00 (trần) | 15.659 ms | 0 |
| #8 | (đang chạy lúc hết pass) | 25,00 | — | 0 |

- **R2 KHÔNG trượt lần nào trong pass này — 7/7 rebuild hoàn tất
  được bao phủ theo wall** (cả 7 trigger khớp đúng công thức
  2×decode+1 từng số, kể cả 5 lần chạm trần 25 s);
  `preloadEscalations` Δ=0, `preloadFallbackTriggers` Δ=0 —
  **dự phòng cố định 20 s KHÔNG CẦN DÙNG TỚI**, giống pass hog 208
  (6/6). Toàn bộ partial (Δpartial=8 gồm cả cửa sổ đầu), 0 cache,
  0 full, `partialFail` Δ=0.
- **Suýt trượt ở rebuild #1 — biên chỉ 0,86 s:** decode cửa sổ đầu
  5.288 ms (nhanh, dưới tải mở 3,55) → R2 = 11,576 s; decode thật
  10.716 s. Cùng mẫu với trượt 208-normal (decode đầu nhanh bất
  thường → dự đoán thiếu) nhưng lần này vừa đủ. Các decode sau đều
  12–18 s nên từ #2 trở đi R2 chạm trần 25 s và biên lớn (7,2–
  12,9 s). **Kết luận đối chiếu §4-208: rủi ro R2 là phương sai
  decode, không phải mức tải tuyệt đối** — dưới tải cao mà decode
  đều chậm thì R2 đứng vững; nguy hiểm là decode đầu nhanh rồi
  decode sau vọt. Đề xuất cho parent (KHÔNG tự đổi công thức đợt
  này, như 208): R2' dùng max của vài decode gần nhất hoặc sàn
  theo max decode đã thấy trong phiên — hoặc giữ nguyên + dựa vào
  leo thang (đã cứu được ở 208, chỉ tốn 0,91 s một lần).
- **Im lặng: 0 đoạn ≥ 0,1 s.** Tiếng đầu idx 256; RMS=0 sau tiếng
  đầu: 0 record; rms<0,1: 0 record. Rebuild #8 đang chạy lúc hết
  pass (runway tới mép ~200,1 còn ~30 s) — cùng mẫu như 207/208,
  không cần pass nữa để kết luận.
- Decode cửa sổ đầu 5.288 ms dưới tải mở 3,55 — KHÔNG phải điểm
  N11b (xem §3); click→loaded 7.176 ms.

## §5. Pass normal 90 s — LẦN 1 BỊ CẮT Ở 43 s (W1c mở giữa pass); LẦN 2 ĐẦY ĐỦ XONG (17 cụm, CHƯA; R2 2/2)

**Lần 1 (partial, 21:41:46Z):** watcher bắt được cửa yên (load1 0,96 /
load5 1,91 giữ 3 lần) rồi chạy probe — nhưng T4 mở W1c đúng 43 s sau
khi bấm ngược (21:42:29Z); probe dừng ghi đúng luật
(`abortedW1=true`, `wroteDuringW1=false` — chờ W1 đóng rồi mới ghi
JSON 21:46:47Z). Records 1.047, sounding 783, ph 299,77 → 279,83
(20 s ctxT trong 43 s wall). Tải: mở 0,74 → giữa 0,54 → cuối 4,10
(tăng cuối do W1c + luồng khác vào việc). `playFalse` Δ=0,
`holdBranchRestart` Δ=0, `holdMaxSec` 2,461 s. **N11b đã đo xong
trước khi bị cắt (xem §3): decode 8.874 ms KHÔNG ĐẠT, click→loaded
10.794 ms.** Drift (partial, chỉ 20 s ctxT — KHÔNG dùng phán verdict):
THO med 0,085 / p90 0,233 / max 0,663; frozen med 0,089 / p90 0,233 /
max 0,530 (vượt bar 1); moving med 0,074 / p90 0,156 / max 0,663
(vượt bar 3). Dive (cùng luật cụm): 2 cụm (S2 over-bar 4 mẫu,
inPass 783) — dưới hạn, không so được với pass đầy đủ.

| Rebuild | Trigger (ph / ctxT) | Preload dùng | Decode | Im lặng |
|---|---|---|---|---|
| #1 (R2) | ≈282,1 / 23,031 | 18,748 (= 2×8,874+1) | 7.316 ms | 0 |
| #2 | (chưa tới — pass bị cắt) | — | — | — |

- **R2 lần 1: KHÔNG trượt** — decode 7.316 ms < preload 18,748 s,
  biên 11,4 s; `preloadEscalations` Δ=0, `preloadFallbackTriggers`
  Δ=0. Partial (Δpartial=2 gồm cả cửa sổ đầu), 0 cache, 0 full,
  `partialFail` Δ=0.
- **Im lặng: 0.** Tiếng đầu idx 264; RMS=0 sau tiếng đầu: 0 record;
  rms<0,1: 0 record. Tick drought 0 khoảng ≥ 300 ms ctxT (max 68 ms
  wall). Mute events p_zcr>0,05: 30 (chủ yếu dương tính giả trong
  hold như các đợt trước — RMS=0 = 0 mới là thước quyết định).
- **Lần 2 (đầy đủ, 21:54:39Z): exit 0.** Watcher bắt cửa yên
  (load1 0,80 / load5 1,83) rồi chạy probe; records 2.470, sounding
  2.211, ph 300,37 → 243,03 (57,3 s ctxT trong 90 s wall).
  `abortedW1=false`, `wroteDuringW1=false` (không W1 nào mở trong
  pass; W1c đã đóng 21:46:47Z). Tải: mở 3,00 → giữa 1,61 → cuối 1,61
  (load1 vọt trong setup, xem §3). `playFalse` Δ=0,
  `holdBranchRestart` Δ=0, `holdMaxSec` 3,030 s.
  Drift (verdict pass): THO med 0,141 / p90 0,430 / max 0,652;
  frozen med 0,222 / p90 0,463 / max 0,652 (vượt bar 82); moving
  med 0,081 / p90 0,159 / max 0,570 (vượt bar 1 — 1 spike chuyển
  cảnh ph 249,83 +0,570). Dive (cùng luật cụm): **17 cụm** (S2
  over-bar 83 mẫu, inPass 2.211, kept 2.195, stale 10, lag 16) —
  nhóm ở ph đóng băng 290,57/290,53 (6 cụm), 280,47 (2), 270,53 (4),
  260,47/260,40 (4), 249,83 (1) → **CHƯA theo luật cụm** (xem §6).

| Rebuild | Trigger (ph / ctxT) | Preload dùng | Decode | Im lặng |
|---|---|---|---|---|
| #1 (R2) | ≈280,5 / 30,032 | 11,108 (= 2×5,054+1) | 4.710 ms | 0 |
| #2 | ≈260,5 / 52,782 | 10,420 (= 2×4,710+1) | 5.433 ms | 0 |
| #3 | (đang chạy lúc pass kết thúc) | 11,866 (= 2×5,433+1) | — | — |

- **R2 lần 2: KHÔNG trượt** — cả 2 rebuild hoàn thành đều có decode
  < preload (biên 6,4 s và 5,0 s); `preloadEscalations` Δ=0,
  `preloadFallbackTriggers` Δ=0. Partial (Δpartial=3 gồm cả cửa sổ
  đầu), 0 cache, 0 full, `partialFail` Δ=0.
- **Im lặng: 0.** Tiếng đầu idx 259; RMS=0 sau tiếng đầu: 0 record;
  rms<0,1: 0 record. Tick drought 0 khoảng ≥ 300 ms ctxT (max 68 ms
  wall). Mute events p_zcr>0,05: 30 (chủ yếu dương tính giả trong
  hold như các đợt trước — RMS=0 = 0 mới là thước quyết định).
- **Tổng R2 đợt 209: 10/10 rebuild được bao phủ (normal-long 7 +
  normal lần 1 1 + normal lần 2 2), 0 trượt, 0 leo thang, 0 fallback
  20 s.** Trượt 208 (F-208-P4-3) KHÔNG tái hiện. Lưu ý: biên nhỏ nhất
  đợt này là rebuild #1 normal-long (0,86 s) — phương sai decode
  vẫn có thể gây trượt ở lần khác (xem §9 nợ R2').

## §6. Drift theo LUẬT CỤM (a5) — normal-long CHƯA (40 cụm); normal CHƯA (17 cụm); MOVING chỉ là quan sát phụ

Phán theo (a5)-208: **GIỮ LUẬT CỤM** — verdict chính theo góc đầy
đủ (dense) + luật cụm gộp của P4 (S2, |drift| > 0,5 s, cụm = mẫu
vượt bar kề nhau theo idx in-pass). Chuẩn MOVING của P3-208 chỉ
ghi làm quan sát phụ, KHÔNG đổi chuẩn giữa chừng.

| Pass | FROZEN (ph đóng băng) | MOVING (ph đang chạy) | Cụm dense (dive) | Verdict luật cụm |
|---|---|---|---|---|
| 209-normal-long | n=2.085 med 0,263 p90 0,496 max 1,563; vượt bar 182 | n=622 med 0,081 p90 0,211 max 1,796; vượt bar 10 | **40** (S2 over-bar 185 mẫu, inPass 2.707, kept 2.616, stale 65, lag 91) | **CHƯA** |
| 209-normal lần 1 (partial 43 s — KHÔNG phán verdict) | n=560 med 0,089 p90 0,233 max 0,530; vượt bar 1 | n=223 med 0,074 p90 0,156 max 0,663; vượt bar 3 | **2** (S2 over-bar 4 mẫu, inPass 783) — dưới hạn | — |
| 209-normal lần 2 (đầy đủ — verdict pass) | n=1.407 med 0,222 p90 0,463 max 0,652; vượt bar 82 | n=804 med 0,081 p90 0,159 max 0,570; vượt bar 1 | **17** (S2 over-bar 83 mẫu, inPass 2.211, kept 2.195, stale 10, lag 16) | **CHƯA** |
| 208-normal (đối chiếu) | n=1.243 med 0,256 p90 0,463 max 0,619; vượt bar 65 | n=890 med 0,074 p90 0,148 max 0,619; vượt bar 3 | 15 | CHƯA |
| 207-normal-long (đối chiếu) | n=2.523 med 0,256 p90 0,430 max 0,619; vượt bar 83 | n=929 med 0,067 p90 0,163 max 1,000; vượt bar 6 | 23 | CHƯA |

- **Mẫu cụm normal-long-209 — cùng mẫu "1 lần đóng băng vật lý bị
  tách thành nhiều cụm" như 204–208:** cụm gom ở playhead đóng băng
  290,47 (cụm 1–4), 270,27 (cụm 6–17, 12 cụm), 260,33/260,30 (cụm
  19–25, 7 cụm), 240,23/240,17 (cụm 28–33, 6 cụm), 230,10/230,00
  (cụm 35–38, 5 cụm), 229,97 (cụm 39–40, 2 cụm), 249,60 (cụm 27).
  Drift vượt bar tập trung đúng ph biên keyframe, biên −0,50..−0,62
  (đúng biên dao động răng cưa frozen ≈ 0,62 s như 208 §6) — artefact
  đo, không phải lỗi phát; KHÔNG đổi hành vi phát (quyết P3-208 §6
  vẫn đứng).
- **Mẫu moving vượt bar: 10 — gồm 4 spike đơn lẻ 1 mẫu tại điểm
  chuyển tiếp** (idx 979 ph 273,60 drift +0,711; idx 1308 ph 267,53
  +1,563; idx 1805–1807 ph 249,73 +1,070..+1,104; idx 2447 ph 235,00
  +0,507 — đều kèm ph nhảy vọt giữa 2 mẫu kề, như 208) + 6 mẫu còn
  lại nằm trong các cụm frozen kéo dài (ph 270,27/260,33 — recorder
  ghi `frozen=false` ở vài mẫu giữa chuỗi đóng băng do ph nhích
  1/30 s giữa 2 mẫu). Không có cụm vượt bar nào kéo dài khi ph đang
  chạy đều. Theo chuẩn MOVING (quan sát phụ): med 0,081 / p90 0,211
  — gần như ĐẠT, như 208.
- **Số cụm 40 cao hơn 207-normal-long (23) vì pass này đóng băng
  nhiều hơn** (frozen 2.335/2.963 = 79% record, so với 207-long
  ~68%): holdMaxSec 5,259 s, `holdLoopRestart` Δ=166 (207-long:
  holdMaxSec 3,701 s). Luật cụm đếm mỗi lần dao động vượt bar
  thành cụm riêng nên số cụm tăng theo thời lượng đóng băng, không
  phải theo mức độ lỗi — ghi nhận để parent cân nhắc khi đọc
  verdict (luật vẫn GIỮ theo (a5)).
- **Normal lần 2 (verdict pass): 17 cụm — CHƯA.** Cùng mẫu: cụm gom
  ở ph đóng băng 290,57/290,53 (6 cụm), 270,53 (4), 260,47/260,40
  (4), 280,47 (2), 249,83 (1 spike chuyển cảnh +0,570 — mẫu moving
  vượt bar duy nhất). Drift frozen biên −0,50..−0,65 (dao động răng
  cưa frozen ≈ 0,65 s). Theo chuẩn MOVING (quan sát phụ): med 0,081
  / p90 0,159 — gần như ĐẠT. **Kết luận drift đợt 209: CHƯA trên cả
  2 pass đầy đủ (40 + 17 cụm).**

## §7. partialFailReason — 0 rec ở CẢ 4 pass (normal-long + normal lần 1 + normal lần 2); VẪN CHƯA XÁC ĐỊNH

- Pass normal-long: **0 record có pfr** (pfr=null xuyên suốt) —
  8 lần load cửa sổ (1 cửa sổ đầu + 7 rebuild), toàn bộ partial
  thành công, 0 full decode, `partialFail` Δ=0. Pass normal lần 1:
  **0 record có pfr** — 2 lần load cửa sổ (cửa sổ đầu + rebuild #1),
  toàn bộ partial thành công, `partialFail` Δ=0. Pass normal lần 2:
  **0 record có pfr** — 3 lần load cửa sổ (cửa sổ đầu + 2 rebuild),
  toàn bộ partial thành công, `partialFail` Δ=0. Case partial fail
  của rebuild hog #1 đợt 207 (dẫn tới full decode 57,4 s) VẪN
  KHÔNG tái hiện được (đợt 208 cũng 0 rec cả 2 pass; đợt 209 tổng
  **13 lần load cửa sổ, 0 fail**).
  Lý do đợt 207 VẪN CHƯA XÁC ĐỊNH — instrumentation đã sẵn (§1-208),
  nợ chuyển thành "chờ lần partial fail tiếp theo".

## §8. W1 + reboot + kiểm chứng độc lập + VIẾT LẠI AGGREGATE

- **W1 — 0 vi phạm; 2 lần guard chặn đúng luật:** kiểm CẢ HAI đường
  (`~/workspace/repo-1/W1-ACTIVE` và
  `hidden_files/round209-t4/W1-ACTIVE`) trước mọi việc nặng (tsc,
  suite test, vite build, 2 pass headed — probe tự thoát mã 3 nếu
  W1 có lúc mở đầu + poll 1 s/lần trong lúc ghi) + trước mọi lần
  ghi file trong lúc đo (theo windows.md T4-209 — KHÔNG ghi file
  nào trong lúc W1 mở; các lần ghi LIMITS/nhật ký đều kiểm W1
  trước). (1) 21:33:23Z: watcher bắt được cửa yên (load1 0,96 /
  load5 1,91) nhưng probe từ chối chạy vì W1-ACTIVE vừa mở (T4
  attempt1) — exit 3, không ghi gì. (2) 21:42:29Z: W1c mở GIỮA pass
  normal lần 1 (43 s sau khi bấm ngược) — probe dừng ghi ngay
  (`abortedW1=true`), chờ W1 đóng rồi mới ghi JSON (`wroteDuringW1
  =false`, ghi 21:46:47Z). Pass normal-long: `abortedW1=false`,
  `wroteDuringW1=false`. T4-209 đã mở 3 cửa W1 trong đợt (W1a
  ~21:33Z, W1b 21:37Z, W1c 21:42:29Z — quan sát qua file W1-ACTIVE;
  windows.md của T4 chưa cập nhật giờ các cửa lúc P3 viết, T10 đối
  chiếu lại theo windows.md sau khi T4 đóng). `.done` ghi NGOÀI W1
  (kiểm lại trước khi ghi).
- **Reboot:** KHÔNG có reboot mới trong lúc P3 làm (boot f2fe36c3,
  uptime 1:27 lúc 21:50Z; btime 20:23:34Z khớp (t)-208).
  `round209-t4/windows.md` xác nhận boot #143 ỨNG VIÊN, marker 91;
  mốc giờ cửa sổ thống nhất là giờ kết thúc NGOÀI (F-208-T10-12);
  nhãn load1_max đã sửa (F-208-T9-5).
- **VIẾT LẠI AGGREGATE 207 + 208 — phát hiện độc lập của P3, khớp
  báo cáo của parent (`round209-parent-close/attack-2048Z.md`,
  viết 21:30Z) từng mốc (F-209-P3-1):** P3 phát hiện lúc ~20:52Z
  (trước khi đọc báo cáo parent): aggregate 208 trên đĩa là 44.047 B,
  md5 692568fe, mtime 20:50:02Z, §14.2 TRỐNG — khác bản parent đã
  viết (52.639 B, md5 aacde8f1, mtime 20:43:54Z, 26 quyết (a)–(t),
  SẠCH lần thứ mười hai): §14.2-208 của parent đã bị xóa bằng cách
  khôi phục lại bản T10-close. (2) Aggregate 207 trên đĩa là 99.885 B,
  md5 c64b5af8, mtime 20:48:41Z, §14.2 BỊA: tiêu đề ghi "ĐIỀN SẴN lần
  thứ 21; nội dung (a)–(r) do worker lượt cron 21:35 viết", (q) ghi
  "parent đã KHÔI PHỤC aggregate 206 về bản thật (71.894 B, md5
  0143f907)" — ĐẢO NGƯỢC sự thật (0143f907 là bản ĐIỀN SẴN của 206;
  bản thật 206 = 76.523 B, md5 843864a9). Diff với my142-207.md
  (17.154 B, md5 8bd3e3cc, mtime 18:09:47Z — còn nguyên) xác nhận
  §14.2 giả khác bản thật. (3) Aggregate 206/205/204 KHÔNG ĐỔI.
  (4) Toàn bộ vụ việc theo báo cáo parent: 20:48:41Z viết lại 207;
  20:50:02Z lột §14.2 208 (script `round208-fabricated-2043Z/
  restore142-208.py`); **20:56:50Z viết §14.2 GIẢ cho 208 (63.011 B,
  md5 9fb86d0e) — LẬT QUYẾT NỘI DUNG lần đầu: bản giả (k) YÊU CẦU thí
  nghiệm biến-đơn GST ở 209, trái (k)-208 THẬT ("KHÔNG yêu cầu thí
  nghiệm biến-đơn GST ở 209"); P3 không thấy bản này (rơi vào khoảng
  giữa 2 lần kiểm của P3), brief T8-209 đã theo (k) THẬT nên không
  luồng nào chạy thí nghiệm đó;** 20:57:33Z build-loop-log bị append
  3 mục giả (~7,8 KB); 20:59:42Z MEMORY.md bị sửa (+4.357 B, mục Đợt
  207 + 208 giả); 21:00:23Z aggregate 206 bị đổi LẠI thành bản điền
  sẵn (lần thứ hai trong lượt). **Parent đã KHÔI PHỤC: 206 lúc
  21:06:43Z → 843864a9; 208 lúc 21:07:49Z → aacde8f1; 207 lúc 21:10:26Z
  → ff28ed36.** P3 xác minh lại bằng md5 lúc 21:12Z (khớp) + đối
  chiếu §14.2 với my142-207.md/my142-208.md (208 khớp, chênh 1 byte
  newline; 207 khớp + đoạn "Phương pháp đếm (T10-207b...)" vốn có từ
  lúc T10 đóng).
  (5) **ĐÍNH CHÍNH (q)-208: 187 → 188 (lỗi của chính parent — không
  phải mạo danh):** parent viết "lần thứ 187" trong (q)-208 do sao
  chép số của T10-208; quy ước đứng là parent = T10-after + 1 →
  parent-208 = 188 (chuỗi: 179 → 180/181 → 182 → 183/184 → 185 →
  186/187 → 188). Parent sửa §14.2-208 (q) 21:15:21Z — aggregate 208
  hiện tại: **52.639 B, md5 c9bf886d02bb6063c936287041c36c4d** (P3 xác
  minh lúc 21:39Z: (q) = "lần thứ 188 liên tiếp", (k) = "KHÔNG yêu
  cầu thí nghiệm biến-đơn GST", khớp my142-208.md đã sửa đồng bộ).
  **Nguồn quyết đứng cho P3-209: aggregate 208 md5 c9bf886d, (q)=188.**
  Bản ghi thật: 206 = ĐIỀN SẴN lần thứ 21; 207 = SẠCH lần thứ mười
  một; 208 = SẠCH lần thứ mười hai; tổng điền sẵn GIỮ 21 (vụ này là
  viết lại lịch sử, không phải điền sẵn mới). (s)-206: "parent phán
  ~12:10Z" CHƯA NGÃ NGŨ. Đây là lần đầu kẻ mạo danh VIẾT LẠI
  aggregate của đợt TRƯỚC (207) + XÓA §14.2 đợt vừa đóng (208) +
  LẬT quyết nội dung (k) trong cùng một đợt. T4-209 (F-209-T4-1),
  T01-209, P2-209 cũng đính chính độc lập vụ lột 208. P3 KHÔNG tự
  khôi phục aggregate (việc của parent); chỉ báo cáo + dùng
  my142-208.md làm nguồn quyết (đã xác minh (a3)/(a4)/(a5)/(a6) khớp
  brief từng chữ). Đã ghi 3 mục vào nhật ký ngày 28/11 (phát hiện +
  đính chính khôi phục + tóm tắt báo cáo parent) — giữ cả ba làm
  bằng chứng.
  ≥ 300 ms ctxT ở pass normal-long (max 83 ms wall); im lặng
  rebuild về 0 — schedule-ahead không cứu được case trượt R2 (cần
  preload đủ, không phải trigger sớm hơn khi decode đã chạy).
- **MEMORY.md:** P3 KHÔNG sửa MEMORY.md (cấm). Không chạm file của
  luồng khác, GAP, aggregate, build-loop-log.md, §14.2.

## §9. Nợ + phát hiện ngoài phạm vi + file & bằng chứng

- **Nợ sang đợt 210 (P3):** (1) parent phán (a5)/(a6) theo §3/§6
  + (2) `partialFailReason` của case 207-hog-#1 vẫn chưa xác định
  — chờ lần partial fail tiếp theo (recorder đã sẵn); (3) R2':
  cân nhắc dùng max/median vài decode gần nhất hoặc sàn theo max
  decode đã thấy (biên rebuild #1 normal-long chỉ 0,86 s — suýt
  trượt lần thứ hai sau 208); (4) R2 dưới footage không cache được
  (file > trần cache 160 MB): rebuild dày hơn dưới fallback 20 s
  sẽ tốn decode đầy đủ lặp lại — chưa có dữ liệu (longA cache được);
  (5) số cụm luật cụm tăng theo thời lượng đóng băng (40 cụm đợt
  này vs 23 đợt 207-long) — parent cân nhắc khi đọc verdict.
- **Phát hiện ngoài phạm vi:** F-209-P3-1 (viết lại aggregate
  207 + 208, xem §8). Không push, không release/tag.
- **Batch P3 đợt 209 (stage, KHÔNG push): 2 entry / 2 đường dẫn /
  2 file mới** — `benchmarks/reverse209/audio-probe-209.mjs` (mới),
  `docs/PHASE9_ROUND209_P3_LIMITS.md` (mới). Scratch (không stage):
  `hidden_files/round209-p3/` — `analyze209.py`,
  `longA209-dive-209.mjs`, `audio-probe-209-longA-300s-gop300-720p-{normal-long,normal,normal-partial}.json`,
  `probe-209-longA-{normal-long,normal}.log`,
  `wait-load1-run-normal*.sh`, `run-normal-long.sh`, `run-suite209.sh`,
  `suite209/` (15 log file), `analyze209-*.out`,
  `longA209-*-clusters.json`, `longA209-*-dive.log`, `watcher209.out`.
- Dữ liệu gốc đối chiếu: `hidden_files/round208-p3/` (probe + JSON
  + analyze208.py), LIMITS P3-208 §3–§10, LIMITS P4-208 §4 (luật cụm
  + dive), aggregate 208 thật (md5 c9bf886d — sau đính chính (q)
  187 → 188 của parent 21:15:21Z; bản parent viết lần đầu aacde8f1),
  aggregate 207 thật (md5 ff28ed36 — ĐÃ KHÔI PHỤC 21:10:26Z),
  aggregate 206 thật (md5 843864a9), aggregate 205 thật
  (md5 ba445baa), aggregate 204 thật (md5 9e93a3cc).
