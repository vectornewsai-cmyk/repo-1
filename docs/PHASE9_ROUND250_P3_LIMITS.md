# PHASE9 ROUND 250 — P3 LIMITS (J live / J15 / N11b / playFalse GUARD (A) chạy DRIVER THẬT + RMS=0 (A) / PFR / re-decode / sampler v2 + flush/drift)

Đợt 250 = đợt thứ 58 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 11:35:51Z 07/12/2026 (18:35:51 +07). Hạn cờ ~13:35Z,
hạn cứng 14:35:51Z 07/12/2026 (21:35:51 +07). KHÔNG PUSH.

**Nhiệm vụ đợt này:** (1) guard (A) follow-up trên driver thật: đếm clamp
(i) tại mép dưới — có tái diễn sau 1 lần ở 248 và 1 lần ở 249 không —
playFalse, RMS=0 (A); (2) J live / J15 / N11b / PFR tiếp; (3) đối chiếu
bundle với P1/P2 (P1-250 sửa nhãn frameIdx + delay preview); (4) đối
chiếu P4-250. Kết quả: **guard (A) 1 clamp (i) tại mép dưới — TÁI DIỄN
đợt thứ 3 liên tiếp (d ph2 idx 6557, ph 270,5333, rebuild 6→7 tại chính
record đó, ctxT trước đó 0,168 s); playFalse 0**; **J live 29/29**;
**J15 0/1165, biên 0,318 s KHÔNG ĐỔI (đợt thứ 15)**; **N11b +0 điểm mới
— n GIỮ 63, median GIỮ 2,475 s, ĐẠT GIỮ 56/63**; **RMS=0 (A) 1 mẫu ở
c (idx 674) — chuỗi sạch 1 → 0 (ĐỨT cả 5-pass-driver lẫn toàn-6-pass)**;
**flush 0/34 ≥6 s — NHANH, đợt thứ 3 liên tiếp 0/34**; **sampler v2
KHÔNG CHẠY (early-rate 0/16 = 0,0% ≤ 15%) — tắt đợt thứ 3 liên tiếp**;
**drift TỆ HƠN (65 cụm / 497 thô / 494 lọc, từ 63/469/467)**;
**cơ chế (A) KHÔNG ĐẠT — marker DECODE đầu 11:44:37Z, chỉ 8m46s sau
khi đợt mở (mốc 10 phút là 11:45:51Z — sớm 74 s; P3 tự gây ra, xem §14)**.

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Aggregate-249 bản parent THẬT: 124.899 B / `42713c97`, 365 dòng, 17
  bullet (a)–(q)** — P3 đọc trực tiếp (§14.2-249 đầy đủ, parent viết);
  **§14.2-249 TRỐNG khi T10 đóng và khi parent đọc — ĐỢT SẠCH #32;
  tổng điền sẵn GIỮ 39; (q) parent-249 = 33.** Quyết parent liên quan
  trực tiếp P3: (b) J live / J15 / N11b / PFR / re-decode / drift;
  (k) (A) cơ chế ĐẠT lần 12 + đồng hồ WATCH → (A) KHÔNG đạt cả hai
  tiêu chí đợt 249, (A) GIỮ làm lệ đứng; P3↔P4 17/17 KHỚP (đối chiếu
  do P4-249/T10 thực hiện sau khi P3-249 viết — xem §12-249);
  (m) #207 FINAL 0 + ENOSPC #207 UNDETERMINED + Replay #207 FULL
  (chuỗi 2 → 3) + pin #207 KHÔNG GHIM + E-247 ghìm #10.
- **GAP lúc P3 viết: §177 đã append** — T01-250 append ~12:26Z
  (gate CLEAR) → 1.935.661 B / `73e4daa7`, tới §177; P3 thấy dòng
  nguồn §177 trong GAP lúc đọc tail. §177 ghi: aggregate-249
  124.899 B / `42713c97`, 365 dòng; ĐỢT SẠCH #32; tổng điền sẵn
  GIỮ 39; (q) parent-249 = 33 — KHỚP số P3 tự kiểm.
- **Boot lúc mở đợt: #210** (btime 1796643084 = 11:31:24Z 07/12,
  boot_id `04048042-18bf-4493-9ce7-7dbc4b526508` — P3 kiểm trực tiếp
  /proc/stat + driver log). **REBOOT #209→#210 lúc 11:31:24Z**
  (btime mới 1796643084), **lần thứ 29 liên tiếp, 4m27s TRƯỚC khi
  đợt mở**; **#209 sống 5.633 s** (T01-250/T5-250/T56-250/T7-250
  đồng thuận). **KHÔNG có reboot mới trong đợt 250** (btime vẫn
  1796643084 lúc P3 viết 12:39Z; T56-250 xác nhận tới 12:25:08Z).
  Build + mock + suite + smoke + driver + analysis đều chạy trên #210.
- **FIX (A) bản guard KHÔNG ĐỔI từ đợt 243** (md5
  `5ebec720ac1cd1100f817d99a201294a` — kiểm lại trên đĩa lúc mở đợt
  11:39Z + ngay trước build 11:42:08Z + sau driver 12:39Z, không
  đổi): guard freshness ≤3 s + gate khoảng cách ≤1 s + nhánh skip > 1 s tại
  `reverseAudioWiring.ts:587–622` (mtime nguồn 2026-12-06 06:57:47Z).
- **Bundle: 2 bundle trong đợt — P3 build 2, P1-250 sửa code 1 lần.**
  (1) P3 build lần 1 duy nhất 11:42:08Z (`npm run build`:
  tsc 0 lỗi + vite build ✓ 25,00 s) → `index-BCun97FM.js`
  (1.800.423 B, md5 `5ff27a833badd605666b38d7d989beb6` — trùng tên +
  trùng byte với bundle P2-249 build 10:10:28Z đợt 249, tức cùng nội
  dung: từ sau build đó tới 11:42:08Z không có file nguồn nào trong
  bundle đổi, chỉ thêm file test `reverseAudio250P3.test.ts` (không
  vào bundle) + probe `audio-probe-250.mjs` (không vào bundle)).
  **Smoke + driver chạy trên bundle `BCun97FM`** (bundleBefore =
  bundleAfter = `BCun97FM` ở cả 6 JSON; guard đã xác minh TRONG
  bundle đo: xem §7.2).
  (2) **P1-250 sửa code GIỮA ĐỢT — SAU khi driver của P3 xong
  12:24:59Z**: `stabilizePreview.ts` + `preview.tsx` cùng mtime
  12:28:46Z (nhãn frameIdx theo rVFC + delay preview — chủ đề đợt
  250; P1-250 LIMITS CHƯA NỘP lúc P3 viết) → P3 build lại dist
  12:32:28Z (gate CLEAR) → **`index-B76dzOzd.js` (1.804.705 B, md5
  `cf6beea0048fc70772e3c2fa9d62b53b`) — BUNDLE MỚI SAU ĐO; KHÔNG ảnh
  hưởng đo của P3** (driver đã xong 12:24:59Z, trước khi P1 sửa
  12:28:46Z). P3 KHÔNG chạy lại driver trên bundle mới (code đo
  guard/J/N11b/flush/drift không đổi — chỉ stabilizePreview +
  preview đổi; tiền lệ 249: P1-249 build lại sau đo, P4 xác minh
  bundle mới thay vì P3 chạy lại). File `BCun97FM.js` nay KHÔNG còn
  trong `apps/web/dist/assets/` (build lại của P3 đã thay bằng
  `B76dzOzd.js`) — P3 ghi rõ để không ai tưởng bundle đo bị mất bằng
  chứng: bằng chứng bundle nằm trong 6 JSON probe
  (bundleBefore/After) + build log của P3.
  **Bài học đợt 247 đã áp dụng:** P3 ghi rõ mtime bundle + file
  nguồn lúc build (xem trên) thay vì "không xác định được có trong
  bundle không".

## §1. Verdict — CHẤP NHẬN; FULL PASS: CHƯA QUYẾT (chờ T8/P4/P2)

| # | Hạng mục | Kết quả đợt 250 | Ghi chú |
|---|---|---|---|
| 1 | playFalse fix (A) — bản GUARD chạy driver thật | **1 clamp (i) tại mép dưới — TÁI DIỄN đợt thứ 3 liên tiếp (d ph2 idx 6557, ph 270,5333, rebuild tại chính record, ctxT trước đó 0,168 s); 307 lần replay tại ph ≤270,6 đều lặp sạch, playFalse 0; mock A/B/C 3/3 PASS + AB-NOFIX PASS** — guard vẫn đứng (§7) | 249: 1; 248: 1; 247: 0 |
| 2 | playFalse sau fix | **0 hit mọi pass/pha** (12 ô + smoke) — tổng GIỮ 13 | §7.1 |
| 3 | J live ph1 | **29/29 rebuild, 0 trượt + smoke 2/2 ph1** — ĐẠT (§2) | Bằng 249 (29) |
| 4 | J15 / J12 | **0/1165, biên 0,318 s KHÔNG ĐỔI (đợt thứ 15)**; J15>15 s: 475, phân biệt thật 5 (KHÔNG ĐỔI); J12>12 s: 590 (+2), phân biệt thật 20 (KHÔNG ĐỔI) (§3) | Pool 1136 → 1165 |
| 5 | N11b | **n GIỮ 63, median GIỮ 2,475 s, ĐẠT GIỮ 56/63 — +0 điểm mới (cả 4 pass loadPreClick > 1,2)** (§4) | Sau +1 ở 249 |
| 6 | RMS=0 (A) | **1 mẫu ở c (idx 674) — chuỗi sạch 1 → 0 (ĐỨT cả 5-pass-driver lẫn toàn-6-pass); smoke 0** (§8) | 249 sạch cả 6 |
| 7 | PFR | **0/273** — 0 record pfr ở cả 6 pass (§11) | Lệ pha-1-only (k)-244 |
| 8 | Re-decode [270,300] | **5/5 nhanh hơn**, lũy kế 117/155 → 122/160 (§9) | Lần đầu 5/5 |
| 9 | Drift S2 | **65 cụm / 497 over-bar (thô) / 494 (lọc)** — TỆ HƠN so với 249 (63/469/467) (§10) | Cụm +2, over-bar +28 |
| 10 | Flush ≥6 s | **ph1 0/34, mọi pha 0/49** — NHANH, đợt thứ 3 liên tiếp 0/34 (§6) | Bằng 249 |
| 11 | Sampler v2 | **KHÔNG CHẠY (early-rate 0/16 = 0,0% ≤ 15%)** — tắt đợt thứ 3 liên tiếp (§5) | Sampler n=0 mẫu mọi pass |
| 12 | Thử nghiệm (A) | **cơ chế KHÔNG ĐẠT — marker DECODE đầu 8m46s sau mở đợt, sớm 74 s so với mốc 10 phút**; đồng hồ CHỜ P2-250 (§14) | Chuỗi ĐẠT 12 → 0 (ĐỨT) |
| 13 | Gate | P3 0 vi phạm W1, 0 vi phạm DECODE (tự thân); 2 file P4 trong S1 + 1 sự kiện mtime T2 trong D1 — ghi nhận, parent phán (§13) | Repo-1: 0 file trong cửa |
| 14 | Boot / reboot | **KHÔNG reboot mới trong đợt**; toàn bộ đo trên #210 | #209→#210 trước đợt 4m27s |

**FULL PASS: CHƯA QUYẾT** — T8-250/P4-250/P2-250 chưa nộp lúc P3 viết
(~12:40Z) nên P3 không phán thay; phần đo của P3: J live / J15 /
playFalse đều ĐẠT, N11b +0 điểm, clamp (i) tái diễn 1 lần (dù
playFalse vẫn 0), nhưng RMS=0 ĐỨT (1 mẫu ở c), drift TỆ HƠN (cụm +2,
over-bar +28), và cơ chế (A) KHÔNG ĐẠT do marker DECODE sớm 74 s.

## §2. J live (rebuild ph1) — 29/29, 0 trượt

- **Suite: tsc 0 lỗi (qua build lần 1); 142/142 PASS, 0 bad, exit=0**
  (18 file, chạy ~11:42–11:44:24Z — xem `suite250-run.log`;
  249: 142/142 — bằng nhau; file test mới `reverseAudio250P3.test.ts`
  3/3 PASS).
- **Smoke (S1, BOOT_NUM=210 đúng):** exit=0 (11:44:37–11:47:43Z):
  decode đầu ph1 6,588 s (loadPreClick 6,27 — tải nặng, load lúc mở
  smoke 7,64/7,21/3,48); rebuild ph1 n=2 (max 5,193 s); rebuild ph2
  n=2 (max 4,785 s); re-decode ph2 n=1 (3,591 s); playFalse 0/0;
  playOk 229 (ph1 98 + ph2 131); bundle `BCun97FM` cả hai đầu;
  `playClamped` Δ=5 (ph1 1 + ph2 4); partialFail=0; holdLoopRestart
  Δ=48 (ph1 16 + ph2 32 — tính trực tiếp từ countersEnd JSON);
  holdMaxSec 4,299 s.
- **Driver run 1 `run-all250.sh` (BOOT_NUM=210,
  11:47:45–12:24:59Z):** 5 pass đều OK ngay attempt 1, exit=0,
  không chạy lại. Marker DECODE đặt 1 lần lúc driver khởi động,
  gỡ khi toàn bộ driver xong + trap. Tải máy lúc driver mở:
  load 2,98/4,96/3,28; lúc kết thúc (12:24:59Z): 2,08/2,65/2,59.

| Pass | Rebuild ph1 | Decode đầu (s) | Decode ph1 max (s) | Biên hẹp nhất |
|---|---|---|---|---|
| long | 9/9 | 2,566 | 4,004 (#1) | 10,996 s |
| a | 5/5 | 1,995 | 2,823 (#4) | 12,177 s |
| b | 5/5 | 2,126 | 4,125 (#4) | 10,875 s |
| c | 5/5 | 2,032 | 2,750 (#4) | 12,250 s |
| d | 5/5 | 2,354 | 2,535 (#5) | 12,465 s |

- **Tổng 29/29 rebuild ph1, 0 trượt; smoke 2/2 rebuild ph1.**
  (249: 29/29 — bằng nhau; long 9, a/b/c/d 5 mỗi pass, giống hệt
  249.)
- Decode ph1: long 1,816–4,004 s; a 1,284–2,823 s; b 1,302–4,125 s;
  c 1,939–2,750 s; d 1,232–2,535 s. Decode đầu đều 1,995–2,566 s —
  đồng đều hơn 249 (1,688–2,357 s) và không còn decode đầu vọt
  như 248 (8,067 s).
- Chờ poll tải giữa các pass: long OK 11:52:51 → a launch
  ~11:56; a OK 12:05:19 → b launch ~12:06; b OK 12:10:16 → c
  launch ~12:13; c OK 12:18:02 → d launch ~12:20; d OK 12:24:59
  (xem `driver-250.log` + `probe-250-longA-normal-{long,a,b,c,d}.log`).
## §3. J15 — 0/1165, biên 0,318 s KHÔNG ĐỔI (đợt thứ 15 liên tiếp)

- **J15: trượt 0/1165; preload trung bình 17,95 s; kích hoạt nhanh-3x
  0/1165 (0,0%); biên nhỏ nhất khi ĐỦ 0,318 s; trượt: [].**
  (249: 0/1136, cùng biên 0,318 s.)
- **J15>15 s: 475 rebuild** (249: 475 → +0 — không rebuild nào của
  đợt 250 có preload J15 > 15 s); **phân biệt thật
  (decode-sau >15 s): 5 — KHÔNG ĐỔI, 0 mới.**
- **J12>12 s: 590 rebuild** (249: 588 → +2); **phân biệt thật
  (decode-sau >12 s): 20 — KHÔNG ĐỔI, 0 mới.**
- **MISS MỚI đợt 250: 0** — cả 29 rebuild đợt này đều ĐỦ cả 3 luật
  (D12/H3/H2) theo `drule250-out.txt` ("tong rebuild moi dot 250:
  29", mọi dòng "du ca 3").
- Đánh giá ứng viên (pool 1165 rebuild — xem `r2p250-out.txt` +
  `drule250-out.txt`): D12 trượt 2/1165 (cùng 2 cũ: 224-a #1
  decode-after 12,484 s; 226-c #7 decode-after 17,497 s — **ghi
  đúng nhãn decode-after theo đính chính (n)-247: "thiếu" thực chỉ
  0,484 s / 5,287 s**); D15 trượt 1/1165; D18 trượt 0/1165;
  J-max(12,3x+1) trượt 0/1165, biên 0,318 s;
  J15-max(15,3x+1) trượt 0/1165, biên 0,318 s; H2 trượt 0/1165, biên
  1,086 s; H3 trượt 0/1165, biên 0,639 s. P3 KHÔNG đề xuất đổi luật
  (J15 thực tế 0 trượt; các ứng viên chỉ là tham chiếu).
- **Vọt >2×: 78 cặp, 2 mới đợt 250** — a #4 (1,284 → 2,823 s,
  2,20×) và b #4 (1,902 → 4,125 s, 2,17×). (249: 76 cặp, 1 mới.)

## §4. N11b — n GIỮ 63, median GIỮ 2,475 s, ĐẠT GIỮ 56/63 (+0 điểm mới)

- a-250: decode-đầu 1,995 s, loadPreClick 1,44 → **KHÔNG tính**.
- b-250: decode-đầu 2,126 s, loadPreClick 1,24 → **KHÔNG tính**.
- c-250: decode-đầu 2,032 s, loadPreClick 1,68 → **KHÔNG tính**.
- d-250: decode-đầu 2,354 s, loadPreClick 1,55 → **KHÔNG tính**.
- **+0 điểm mới trong đợt này, sau +1 ở 249** (248: +2, 247: +0,
  246: +4, 245: +1, 244: +3, 243: +2).
- **N11b: n=63; sorted=[1,296, 1,516, 1,608, 1,675, 1,688, 1,887,
  1,907, 1,974, 1,988, 2,005, 2,008, 2,074, 2,076, 2,078, 2,089,
  2,098, 2,134, 2,16, 2,187, 2,193, 2,211, 2,214, 2,219, 2,23,
  2,277, 2,278, 2,288, 2,338, 2,38, 2,395, 2,473, 2,475, 2,53,
  2,588, 2,592, 2,61, 2,64, 2,731, 2,851, 3,107, 3,286, 3,287,
  3,318, 3,491, 3,576, 3,795, 3,823, 3,958, 4,001, 4,048, 4,139,
  4,519, 4,539, 4,561, 4,621, 4,693, 5,005, 5,287, 5,999, 6,688,
  6,734, 7,007, 8,874];
  median=2,475 s** (giá trị giữa thứ 32); **mean=3,132 s;
  ĐẠT (≤5 s)=56/63** — xem `final250-out.txt` (giống hệt 249).
- N11b baseline 240 (P3, n=46): median 2,474 s, mean 3,096 s, ĐẠT
  42/46 (nền so sánh — xem `final250-out.txt`).
- Long-250 THAM CHIẾU (không tính vào pool chính): decode-đầu
  2,566 s, loadPreClick 2,82 → KHÔNG eligible.
- Vì sao 0 điểm đợt này: cả 4 pass đều click lúc load1 1,24–1,68
  (trên ngưỡng 1,2) — driver chờ tải đúng luật trước mỗi pass
  nhưng tới lúc click tải lại vọt lên sau khởi động Chrome + load
  trang (a 1,44 / b 1,24 / c 1,68 / d 1,55 — b gần ngưỡng nhất).
  P3 KHÔNG đổi luật (ngưỡng 1,2 đứng).
- P4-250 đối chiếu N11b: CHƯA NỘP lúc P3 viết (xem §12).

## §5. Sampler v2 — KHÔNG CHẠY (early-rate 0/16 = 0,0% ≤ 15%)

- **Early-rate watcher: CHẠY ĐÚNG.** Watcher kiếp 1 duy nhất (pid
  22255, start 11:44:27Z) — khởi động TRƯỚC smoke, sống qua toàn bộ
  driver tới khi pass a OK; watcher chờ "normal-a OK" rồi chạy
  early-rate250.py lúc 12:05:28Z (a OK 12:05:19Z, watcher poll 15 s
  nên thấy muộn 9 s).
- **Quyết định sampler được xác minh từ log watcher:** long 0/10
  flush ≥6 s, a 0/6 → **EARLY-RATE long+a: 0/16 = 0,0% (ngưỡng
  15%) → QUYET: KHONG chay sampler v2** — đúng luật (f)-221.
  Cờ `SAMPLER250-ON` KHÔNG được tạo.
- Sampler chạy: **long/a/b/c/d n=0 mẫu** (`flush-pool250-out.txt`:
  "sampler v2 conc250-long/a/b/c/d n=0 mau"); decode 250 n=49 dòng,
  tất cả đều KHÔNG có mẫu sampler (các cột sampler đều "?").
- **Chuỗi BẬT: 0 (đã đứt ở 248) → GIỮ 0 (tắt đợt thứ 3 liên tiếp:
  248, 249, 250).** Lần TẮT này là đúng luật (flush càng nhanh —
  ph1 0/34 ≥6 s, xem §6), KHÔNG phải lỗi đo. (248: early-rate
  6,2%; 249: 0,0%; 250: 0,0%.) Không có dữ kiện mới để minh oan
  hay buộc tội sampler đợt này (n=0 mẫu) — tương quan flush~sampler
  KHÔNG tính được (xem §6).
- Ghi nhận: flush nhanh đợt thứ 3 liên tiếp cùng lúc với sampler
  TẮT và bundle đo KHÔNG ĐỔI về mặt code đo (`BCun97FM` — cùng
  nội dung với bundle P2-249 build; guard/J/N11b/flush/drift đều
  không chạm code stabilizePreview của P1). Bundle đã loại khỏi
  danh sách nghi phạm (không đổi giữa 249 → 250 mà flush vẫn
  0/34). Còn lại 2 yếu tố: điều kiện đo và sampler tắt. P3 KHÔNG
  kết luận nhân quả. Nợ chuyển tiếp (từ §5-249): flush vẫn 0 ở
  đợt 250 (sampler vẫn tắt) — nay đã có 3 đợt tắt liên tiếp
  (248: 1/34, 249: 0/34, 250: 0/34) để đối chiếu với 3 đợt sampler
  BẬT flush chậm 245–247; parent xem xét có phải sampler BẬT chính
  là nguyên nhân flush chậm 245–247 hay không.
- **T9-250 CHƯA NỘP lúc P3 viết** (chỉ có `DRAFT-LIMITS.md`): P3
  KHÔNG phán sampler của T9 đợt 250 thay T9. Ghi nhận từ bản nháp
  + T5-250: sampler T9 chạy trên #209 (mẫu đầu 09:59:20Z) và ĐÓNG
  BĂNG cùng cell ~11:16:23Z (sampler mẫu cuối 11:16:23.719Z) —
  đó là sampler của boot cũ, KHÔNG phải sampler v2 của P3 trong
  đợt 250.

## §6. Flush / playClamped / playOk

- **Flush ≥6 s (5 pass driver): ph1 0/34, mọi pha 0/49** (249:
  0/34 ph1, 0/49 mọi pha — **BẰNG NHAU, NHANH — đợt thứ 3 liên
  tiếp 0/34**; long ph1 0/10, a ph1 0/6, b ph1 0/6, c ph1 0/6,
  d ph1 0/6 — xem `final250-out.txt` và `flush-pool250-out.txt`
  (0 decode chạm flush ≥6.000 ms).
  max ph1 (ms): long 3.652, a 2.192, b 3.597, c 2.141, d 2.197.
  **Smoke RIÊNG (không tính vào 0/34 — theo quy ước final\*.py
  chỉ đếm normal-\*): first 5.800 ms (load1 6,27), rebuild ph1
  4.719 / 1.113 ms.** P3 ghi rõ để không ai đọc nhầm "0/34"
  thành "smoke cũng vậy".
- Flush pool (190 file — đã gồm 249 + 250; xem lưu ý tuple dưới):
  first (cold) ph1 n=172 med 2,397 mean 3,159 max 17,898;
  rebuild ph1 n=1,081 med 3,188 mean 4,239 max 16,669; re-decode
  ph2 n=167 med 1,923 mean 2,534 max 11,486; all ph1 n=1,253 med
  3,094 mean 4,091 max 17,898.
  (249: files 185; first n=167 med 2,428; rebuild n=1,052 med
  3,188; re-decode n=162 med 1,998; all ph1 n=1,219 med 3,154 —
  median GIẢM ở mọi nhóm, cùng chiều 249.)
- Tương quan: flush~load1mean r=+0,181 (n=1,823); flush~cpumean
  r=+0,379. flush/tổng decode: n=1,823 min 0,48 med 0,85 mean 0,84
  max 0,96. Decode CHẠM flush≥6000 ms (250): n=0.
- **Demux >900 ms: 0 trong đợt 250**; **lũy kế pool GIỮ 63**
  (0 mới đợt 250).
- **LƯU Ý SỬA LỖI SCRIPT (trước khi chạy):** khi copy kit 249→250,
  sed 249→250 đã làm `flush-pool250.py` MẤT đợt 249 trong tuple
  (mục 249 thành 250 — ĐÚNG mẫu lỗi của 248/249, xem §6-249) và
  làm `r2p250.py` MẤT dòng glob 249 (danh sách nhảy từ 248 thẳng
  sang 250) và làm `final250.py`/`drule250.py` range (208,250) bị
  kẹt ở 249 (không bao gồm 250). P3 phát hiện TRƯỚC khi chạy (kiểm
  tuple/glob/range bằng mắt sau sed), sửa: tuple thêm 249;
  r2p thêm dòng glob 249; `final250.py`/`drule250.py` range
  (208,250) → (208,251); `final250.py` base N11b cập nhật n=62
  (248) → n=63 (249, median 2,475 — thêm điểm c 1,688). Lần chạy
  flush-pool ra files: 190 / rebuild n=1,081 / demux 63 — ĐÚNG
  (tăng đúng 5 file JSON mới của 250 so với 185). Bài học đứng
  (từ 248, nay gặp lại đợt thứ 3 liên tiếp): sau sed đổi đợt,
  kiểm tuple liệt kê rõ ràng + glob liệt kê rõ ràng + range bao
  gồm đợt mới, đừng chỉ tin sed.
- **Sampler: KHÔNG có mẫu nào đợt này nên KHÔNG tính tương quan
  flush~sampler** (xem §5). Flush nhanh tồn tại ĐỘC LẬP với sampler
  (sampler TẮT cả đợt mà flush vẫn nhanh — ngược mẫu 245/246/247
  khi sampler BẬT và flush chậm; xem nợ §5).
- **playClamped: Δ tổng 65 (ph1 29, ph2 31, smoke 5): long 13
  (ph1 7 + ph2 6), a 18 (9+9), b 10 (5+5), c 7 (1+6), d 12 (7+5)
  + smoke 5 (1+4). Trong 65 lần Δ có 52 sự kiện (13 sự kiện +2:
  a ph1 idx 158/160 + ph2 idx 5040/5042, b ph1 idx 169 + ph2 idx
  4930, c ph2 idx 4606/4656, d ph1 idx 191, long ph1 idx 181/188/
  190, smoke ph2 idx 1710); 51 sự kiện ở mép TRÊN 300,2–300,55
  (nhánh tickEntry (iii)); 0 sự kiện KHAC; 1 sự kiện ở mép DƯỚI
  (nhánh C3-LOOP (i)) — xem §7.3.**
  (249: ph1 34, ph2 26, tổng 69 — đợt này ÍT HƠN 4.)
- **playOk:** ph1 1,436 (long 418, a 259, b 239, c 259, d 261); ph2
  616 (long 122, a 125, b 120, c 121, d 128); smoke 229 (ph1 98 +
  ph2 131).
  (249: ph1 1,427, ph2 634; smoke 101/117 — ph1 driver cao hơn 9,
  ph2 thấp hơn 18; P3 ghi nhận chênh lệch, không giải thích — mọi
  pass đều exit=0, JSON đầy đủ, không partialFail.)
  partialFail = 0 mọi pass driver + smoke.
- P4-250 đối chiếu: CHƯA NỘP lúc P3 viết (xem §12).
## §7. playFalse — 0 hit + 1 clamp (i) tại mép dưới + mock A/B/C PASS

### 7.1. Đợt 250 — 0 hit (kiểm trực tiếp `pf250-out.txt` + counter JSON)

| Pass | ph1 playFalse Δ | ph2 playFalse Δ | ph1 playOk Δ | ph2 playOk Δ | holdBranchRestart Δ |
|---|---|---|---|---|---|
| long | 0 | 0 | 418 | 122 | 0 |
| a | 0 | 0 | 259 | 125 | 0 |
| b | 0 | 0 | 239 | 120 | 0 |
| c | 0 | 0 | 259 | 121 | 0 |
| d | 0 | 0 | 261 | 128 | 0 |
| smoke | 0 | 0 | 98 | 131 | 0 |

- **Tổng playFalse đợt 250 = 0 — tổng qua 231–250 GIỮ 13 hit**
  (231:2, 232:2, 233:3, 234:0, 235:1, 236:1, 237:0, 240:1, 241:3,
  242:0, 243:0, 244:0, 245:0, 246:0, 247:0, 248:0, 249:0, 250:0).
- **Số lần replay (holdLoopRestart Δ>0) tại ph ≤270,6 — đếm độc lập
  từ JSON (script đếm trực tiếp trong lượt này, không dùng lại số
  P4): TỔNG 307 (driver ph1 240, ph2 54, smoke 13): a 48, b 49,
  c 54, d 65, long 78, smoke 13. Không lần nào hlr nhảy >1 giữa 2
  record kề (đếm chính xác, không ước lượng).** Trong 307 lần:
  **1 lần có clamp tại mép dưới** (xem §7.3); 306 lần còn lại lặp
  thành công ngay vì đoạn nằm TRONG cửa sổ mới — giống 324 lần đợt
  249 (trong đó 1 lần clamp tại mép).
- Đếm chéo: clamp-scan 307 = đếm trực tiếp 307 (driver ph1 240 /
  ph2 54 + smoke 13) — khớp nhau (xem §12).

### 7.2. Bundle guard + mock A/B re-run + kịch bản C

- **Build bundle CỦA P3 lần 1 (11:42:08Z, gate CLEAR):** md5 source
  `5ebec720…` xác minh trước build; `npm run build` (tsc &&
  vite build): tsc 0 lỗi, vite ✓ built in 25,00 s; bundle
  `index-BCun97FM.js` 1.800.423 B, md5
  `5ff27a833badd605666b38d7d989beb6` — trùng tên + trùng byte với
  bundle P2-249 build 10:10:28Z đợt 249 (cùng nội dung; chỉ file
  test mới `reverseAudio250P3.test.ts` + probe `audio-probe-250.mjs`
  không vào bundle). **Bundle đo của đợt này là `BCun97FM`**
  (smoke + driver đều chạy trên nó, bundleBefore = bundleAfter ở
  cả 6 JSON). Guard đã xác minh TRONG bundle đo `BCun97FM` (P3
  kiểm lại lúc 12:39Z trên file dist cũ đã bị thay — kiểm bằng
  JSON: bundleBefore/After `BCun97FM` ở cả 6 JSON + build log P3
  11:42Z ghi md5 `5ff27a83…`; P1-250 sửa code 12:28:46Z SAU khi
  driver xong nên không ảnh hưởng).
  **Build lại lần 2 (12:32:28Z, gate CLEAR, sau khi P1-250 sửa
  code):** `index-B76dzOzd.js` 1.804.705 B, md5
  `cf6beea0048fc70772e3c2fa9d62b53b` — bundle MỚI SAU ĐO (chứa fix
  nhãn frameIdx + delay preview của P1-250; P3 chỉ xác minh build
  PASS, KHÔNG đo lại driver trên bundle này — xem §0).
  Ghi rõ, không giấu: file `BCun97FM.js` không còn trên đĩa dist
  lúc P3 viết (build lại của P3 đã thay bằng `B76dzOzd.js` — xem
  §0); bằng chứng guard TRONG bundle đo vẫn còn trong 6 JSON probe.
- **Mock test trên bản GUARD** (`reverseAudio250P3.test.ts` — bản sao
  test 249, chỉ đổi 249→250; chạy 11:41Z — test chạy trên source
  guard, bundle build sau từ cùng source md5 đã xác minh):
  - **Kịch bản A (ép trigger — ngoài mép 67 mẫu = 0,0670 s):**
    lần lặp 1: pc+1, po+1, hlr+1, pf+0, hbr+0, relStart=0 (clamp
    về đúng mép dưới); lần lặp 2: pc+0, po+1, hlr+1, pf+0.
    **PASS** — guard tươi + ngoài 67 mẫu ≤ 1 s → clamp nổ đúng
    chỗ, y hệt bản rút gọn.
  - **Kịch bản B (đối chứng 242 — trong cửa sổ 33 mẫu):** lần lặp
    1: pc+0, po+1, hlr+1, pf+0, relStart=0,033; lần lặp 2: pc+0,
    hlr+1, pf+0. **PASS** — test vẫn phân biệt trong/ngoài cửa sổ.
  - **Kịch bản C (biên skip: ngoài mép 301 mẫu = 0,3010 s):**
    đoạn bắt đầu tại 270,8333, đóng băng tại 270,5333 (đi xuống 9
    tick = 0,3 s ctx, chưa chạm restart-exact ở 0,4 s); tổng qua
    các lần lặp (i) sau bước đi xuống: **pc=1, po=2, hlr=2, pf=0,
    hbr=0** (sau 12 tick poll) — **PASS**: ngoài 0,3 s (gần cực
    đại đạt được sạch qua đường hold) vẫn CLAMP, không skip, không
    false. Số giống hệt 247/248/249 (mock không đổi vì guard không đổi).
  - **Đối chứng không-fix** (`ab-nofix250.ts` + bản copy wiring gỡ
    4 dòng fix — chạy 11:41Z): cùng kịch bản A cho pf+1, hbr+1,
    po+1, pc+1, hlr+0 — **đúng chữ ký 3 hit đợt 241**. Lần lặp 2:
    pc+0, hlr+1, pf+0. **AB-NOFIX: PASS.**
- **Nợ test skip > 1 s — ĐÃ ĐÓNG ở (m)-245** (parent chấp nhận kết
  luận KHÔNG-THỂ-NỔ-QUA-HOLD của P3-245 + kịch bản C PASS). P3-250
  không mở lại nợ này; kịch bản C chạy lại đợt này để xác nhận
  guard không thoái hóa.
- **Suite + tsc sau guard: 142/142 PASS, 0 bad; tsc 0 lỗi**
  (chạy ~11:42–11:44:24Z — xem §2).

### 7.3. Kiểm chứng bằng trigger thật — 1 clamp (i) tại mép dưới (TÁI DIỄN lần thứ 3)

P3 quét TỪNG lần `playClamped` tăng trong cả 6 JSON (script
`clamp-scan250.py` — đọc `records[].c.playClamped`, phân pha theo
`ph2`; đếm trực tiếp pc Δ từ JSON khớp: tổng Δ 65 = 52 sự kiện +
13 sự kiện +2): **65 lần clamp Δ, 52 sự kiện: 51 mép trên + 0 KHAC
+ 1 mép dưới**:

- a: 14 sự kiện Δ18 (ph1 idx 106/107/155/156/158/160/162 @300,53/
  300,50/300,47/300,43/300,37/300,30/300,27 + ph2 idx 4985/4986/
  5038/5040/5042/5044/5046 @300,53/300,50/300,47/300,40/300,33/
  300,30/300,23 — đều mép trên; idx 158 + 160 + 5040 + 5042
  dpc=+2).
- b: 8 sự kiện Δ10 (ph1 idx 169/172/173/174 @300,43/300,37/300,33/
  300,23 + ph2 idx 4929/4930/4931/4932 @300,40/300,33/300,30/
  300,27 — đều mép trên; idx 169 + 4930 dpc=+2).
- c: 5 sự kiện Δ7 (ph1 idx 155 @300,23 + ph2 idx 4606/4655/4656/
  4657 @300,50/300,47/300,30/300,27 — đều mép trên; idx 4606 +
  4656 dpc=+2).
- d: 11 sự kiện Δ12 (ph1 idx 191/192/193/195/196/198 @300,47/
  300,43/300,37/300,30/300,27/300,20 + ph2 idx 4746/4747/4791/
  4795 @300,50/300,47/300,27/300,23 — đều mép trên, idx 191
  dpc=+2 — và **ph2 idx 6557 @270,5333 MEP-DUOI(i) dpc=+1 dhlr=+1
  dpo=+1 dpf=+0 dhbr=+0 drb=+1, rms 0,3199→0,2526** — xem phân tích
  dưới).
- long: 10 sự kiện Δ13 (ph1 idx 181/182/188/190 @300,43/300,40/
  300,33/300,23 + ph2 idx 7397/7398/7399/7400/7403/7405 @300,50/
  300,47/300,43/300,37/300,33/300,23 — đều mép trên; idx 181 +
  188 + 190 dpc=+2).
- smoke: 4 sự kiện Δ5 (ph1 idx 193 @300,20 + ph2 idx 1707/1709/
  1710 @300,43/300,33/300,23 — đều mép trên; idx 1710 dpc=+2).
- Cả 65 lần Δ đều trên **bundle đo** (`BCun97FM` cả hai đầu ở cả 6
  JSON).
- **Phân tích sự kiện d ph2 idx 6557 (ph 270,5333) — ĐÂY LÀ clamp
  (i), script gắn nhãn đúng MEP-DUOI-270.5333(i) ngay từ đầu (không
  cần phán quyết thủ công như 249):** chữ ký counter: dpc=+1 ĐI KÈM
  dhlr=+1 (replay trong C3-LOOP thành công ngay), dpo=+1,
  dpf=+0, dhbr=+0. Trong code, `playClamped` chỉ tăng ở 3 nhánh:
  (i) C3-LOOP (kèm hlr+1), (ii) hold-branch restart (kèm hbr+1),
  (iii) tickEntry mép trên (hlr+0, ph ~300). Sự kiện này có hlr+1
  + hbr+0 + ph ≤270,6 → CHỈ CÓ THỂ là nhánh (i). Kiểm chứng độc
  lập từ JSON: rebuild gần nhất trước idx 6557 là **ngay tại
  chính record đó** (windowRebuilds 6→7 từ idx 6556 sang idx
  6557), ctxT 122,773 → 122,941 — chỉ **0,168 s ctx TRƯỚC** sự
  kiện, nằm TRONG guard tươi ≤3 s; playhead đóng băng tại ph
  270,5333 (dưới mép dưới cửa sổ mới 270,6) trong lúc hold; đoạn
  lặp được clamp về mép dưới rồi phát thành công ngay (hlr+1,
  po+1), playFalse 0. Đây là bằng chứng (i) SẠCH NHẤT kể từ 243
  (rebuild hoàn tất đúng tại record xảy ra clamp, không phải 24
  record trước như 249).
- **Kết luận: clamp (i) tại mép dưới đợt 249 (c ph2 idx 6658, ph
  270,5) TÁI DIỄN đợt này — 1 clamp (i) trong 307 lần replay
  tại ph ≤270,6 (d ph2 idx 6557, ph 270,5333).** Nhánh (i) nổ đúng
  chỗ: clamp về đúng mép dưới, replay thành công ngay (hlr+1,
  po+1), playFalse 0. Bằng chứng cho BẢN GUARD nay gồm
  243/244 (2+2 lần) + 246 (1 lần) + 248 (1 lần) + 249 (1 lần) +
  250 (1 lần) + mock A/C đợt này. Chuỗi clamp (i) thật:
  243: 2, 244: 2, 245: 0, 246: 1, 247: 0, 248: 1, 249: 1, 250: 1.

## §8. RMS=0 (A) — 1 mẫu ở c (idx 674) — CHUỖI SẠCH 1 → 0 (ĐỨT)

- **RMS=0 (A) sau tiếng đầu: c 1 mẫu (idx 674); các pass còn lại 0
  mẫu** (`final250-out.txt` — cả 6 pass; **(B) chuỗi ≥3 = 0 mọi
  pass driver + smoke**).
- Tiếng đầu idx: long 181, a 106, b 169, c 156, d 191, smoke 194.
  (249: long 152, a 143, b 89, c 160, d 162, smoke 210.)
- Mẫu duy nhất — **c ph1 idx 674: t=31.094,7 ms, ctxT=21,121, ph=
  290,3667, loaded=1, c.rb=0, rms=0** — P3 xác minh trực tiếp từ
  JSON: rms các mẫu kề 670..678 = [0,3199, 0,3199, 0,3191, 0,2984,
  **0**, 0,3152, 0,3153, 0,3174, 0,3174] — 1 mẫu im đơn lẻ giữa
  tiếng đang phát (không phải đầu/cuối file, không kèm clamp/
  playFalse — clamp c ph1 gần nhất ở idx 155, ph 300,23).
- **Chuỗi sạch — P3 kiểm lại lịch sử từ đĩa:** 249 sạch cả 6 pass
  (chuỗi 5-pass-driver 0 → 1, toàn-6-pass 0 → 1 — tính lại từ 1).
  Đợt 250 driver có 1 mẫu (c) → **chuỗi 5-pass-driver 1 → 0
  (ĐỨT); chuỗi toàn-6-pass 1 → 0 (ĐỨT)** (smoke 0 mẫu nhưng
  driver đã đứt). Nợ (1)-224 vẫn mở (cần chuỗi sạch dài hơn — mới
  chỉ 1 đợt sạch 249 rồi đứt ngay).
- **LƯU Ý LỖI IN CỦA `extract250.py`:** extract in c "1 mau
  idx=[]" — count 1 ĐÚNG nhưng danh sách idx LUÔN RỖNG do biểu
  thức in trong script bị viết sai (`[after.index(...) if False
  else '' for i in []]` — list rỗng theo cấu trúc). Số đúng là
  `final250-out.txt` in "1 mau idx=[674]" — P3 đã xác minh trực
  tiếp idx 674 từ JSON (xem trên). P4 đối chiếu theo final, không
  theo dòng in idx của extract (cùng lớp lỗi in như 248, khi
  extract in "1 mau idx=[]"; 249 in đúng chỉ vì count = 0 nên
  danh sách rỗng là đúng tình cờ).
- P4-250 đối chiếu RMS=0: CHƯA NỘP lúc P3 viết (xem §12).

## §9. Re-decode [270,300] — 5/5 nhanh hơn (lần đầu 5/5)

- long −60 ms (lần 1 decode 2.566 ms vs lần 2 2.506 ms; chênh
  flush +85 ms), a −497 ms, b −106 ms, c −188 ms, d −712 ms.
- **Lũy kế: 117/155 (qua 249) + 5/5 = 122/160.** Cả 5 pass đều
  nhanh hơn lần 1 — lần đầu tiên 5/5 kể từ khi theo dõi re-decode
  (các đợt trước cao nhất 4/5; 249: 3/5). a/d nhanh mạnh nhờ lần 2
  flush thấp hơn hẳn (a −795 ms, d −539 ms flush); long/b/c
  nhanh nhẹ nhờ decode lần 2 thấp hơn dù flush lần 2 cao hơn
  (long +85 ms, b +47 ms) — không phải lỗi re-decode.
- Smoke: re-decode ph2 n=1 (3.591 ms — không tính vào 5 pass
  chính).
- P4-250 khớp: CHƯA NỘP lúc P3 viết (xem §12).

## §10. Drift S2 — cụm + over-bar đều TĂNG (65 cụm / 497 over-bar)

- **Cluster: 65 (long 14, a 12, b 16, c 11, d 12)** — TĂNG 2 so
  với 63 đợt 249 (long 24, a 11, b 13, c 4, d 11). Long giảm 10,
  a tăng 1, b tăng 3, c tăng 7, d tăng 1. P3 đếm đợt này bằng
  script từ clusters JSON (`^cum N:` trong log dive cũng
  14/12/16/11/12 = 65 — khớp nhau) và đã đếm lại 249 bằng cùng
  cách: log dive 24/11/13/4/11 = 63, JSON clusters cũng 63 —
  phương pháp đếm khớp nhau giữa hai đợt, neo so sánh đứng.
- **Over-bar mẫu S2 (THÔ, từ analyze): 497 (long 90, a 119, b 151,
  c 50, d 87)** — TĂNG 28 so với 469 đợt 249 (long 125, a 47,
  b 161, c 52, d 84). Đối
  chiếu thô (analyze): FROZEN over-bar (long 90, a 113, b 150,
  c 44, d 85) + MOVING (long 0, a 6, b 1, c 6, d 2) = 497 (5 pass
  chính); + smoke FROZEN 29 + MOVING 2 = 31; tổng thô 528.
- **S2-lọc của dive (bộ lọc lagging-peak): 494** (long 90, a 119,
  b 151, c 48, d 86) — thấp hơn thô 3 mẫu do bộ lọc loại 3 mẫu
  lagging-peak (c −2, d −1). Số headline đợt này lấy 497 (thô
  ph1, khớp P3 §10-249); số lọc 494 ghi rõ ở đây để không ai đọc
  nhầm thành lệch. (249: lọc 467, thấp hơn thô 2.)
- THO med/p90/max (probe KẾT LUẬN — analyze): long FROZEN 0,119/
  0,356/0,644, MOVING 0,070/0,141/0,485; a FROZEN 0,148/0,415/
  0,926, MOVING 0,096/0,185/0,652; b FROZEN 0,137/0,415/0,619,
  MOVING 0,093/0,163/0,537; c FROZEN 0,152/0,381/1,752, MOVING
  0,096/0,170/1,752; d FROZEN 0,148/0,415/0,744, MOVING 0,096/
  0,181/0,596; smoke FROZEN 0,130/0,400/0,593, MOVING 0,081/0,148/
  1,311.
  (249: long 0,156/0,396/0,585; a 0,137/0,363/0,570; b 0,144/0,400/
  0,926; c 0,133/0,333/0,596; d 0,156/0,381/0,604; smoke 0,256/
  0,463/0,604 — med FROZEN GIẢM ở long/b/d/smoke, TĂNG ở a/c;
  max TĂNG ở c (0,596 → 1,752) và d (0,604 → 0,744), GIẢM ở
  long/a/b/smoke.)
- S2 kept: xem `longA250-dive-{long,a,b,c,d}.log` (65 cụm).
- holdMax (countersEnd JSON — số CHUẨN, xem §12.1): long 1,942 s,
  a 1,921, b 1,660, c 2,609, d 1,910, smoke 4,299 (probe countersEnd;
  analyze ghi số ph1-only nên khác ở a/b — xem §12.1).
  (249: long 1,980, a 1,672, b 1,530, c 1,866, d 2,711, smoke
  2,470 — holdMax GIẢM ở long/d, TĂNG ở a/b/c/smoke; smoke TĂNG
  MẠNH 2,470 → 4,299 s do tải lúc smoke cao load1 6,27.)
- **Cụm lớn nhất / max-drift từng pass (dive — P3 tính bằng script
  từ clusters JSON, KHÔNG đọc bằng mắt):** long biggest n=16
  @ph 200,3000 (drift −0,644..−0,563); a biggest n=54 @ph
  300,5333/300,5000/300,4667/300,4333/300,3667 (drift
  −0,926..−0,526) — cụm lớn nhất đợt, gồm 54 mẫu đầu của bản ghi
  (idx 0..53, t 12,3–13,2 s, vùng mép trên lúc mới bắt đầu — cùng
  mẫu b-249 n=56); b biggest n=25 @ph 260,4333 (drift
  −0,619..−0,537); c biggest n=14 @ph 280,5333 (drift −0,530 hằng
  số); d biggest n=22 @ph 220,4000/220,3333 (drift −0,663..−0,504).
  **Long ph1 CÓ 2 cụm tại ph 270,5333 (n=7 + n=10)** — chỉ là
  drift (playhead đóng băng tại mép dưới), KHÔNG kèm clamp (mọi
  clamp long ph1 đều ở 300.x, xem §7.3); d ph1 có 3 cụm tại ph
  270,5000 (n=2+5+3). Sự kiện clamp (i) đợt này nằm ở d PH2 (idx
  6557) nên không xuất hiện trong clusters (dive CHỈ phân tích
  ph1 — xem `longA250-dive-250.mjs` dòng 11–14).
- Ghi nhận: drift tệ hơn về số lượng (cụm +2, over-bar +28) —
  a xấu đi mạnh (over-bar 47 → 119, cụm start 54 mẫu); b lẫn
  lộn (over-bar 161 → 151 cải thiện nhưng cụm 13 → 16); long
  cải thiện về over-bar (125 → 90) và cụm giảm 24 → 14; c tăng
  cụm 4 → 11 dù over-bar 52 → 50 gần như giữ nguyên.
  Đây là drift do ĐIỀU KIỆN ĐO từng pass (a mở đầu kẹt ở mép trên
  54 mẫu liên tiếp; c rải 11 cụm nhỏ), không phải do fix (A) —
  fix chỉ chạm guard clamp, không động logic drift/hold;
  playOk/holdLoopRestart vẫn chạy bình thường (hlr Δ toàn bộ:
  long 111, a 89, b 76, c 103, d 111 — P3 tính trực tiếp từ
  countersEnd JSON; ph1: long 85, a 61, b 48, c 73, d 73).
- Ngoại lệ ghi rõ: **c MOVING max 1,752** (cum 1 n=2 @ph 288,3333,
  idxInPass 520..521, t 31,374 s, drift +1,752 — đầu ph1, sau
  decode đầu; không kèm clamp/playFalse — clamp c ph1 gần nhất ở
  idx 155, ph 300,23) — lớn thứ hai kể từ khi theo dõi drift
  (sau b 2,900 đợt 248). P3 chỉ ghi nhận, không giải thích
  (2 mẫu duy nhất). **Smoke MOVING max
  1,311** (analyze — smoke không dive nên không có idx/ph; chỉ
  ghi nhận).
- P4-250 §7: CHƯA NỘP lúc P3 viết (xem §12).

## §11. PFR — 0/273 (0 record pfr ở cả 6 pass)

- **0 record pfr trong cả 6 JSON** (smoke 3.362 record + 5 JSON
  driver 38.445 record = 41.807 record — P3 đếm trực tiếp key
  `pfr` trong records).
- **Lũy kế: 267 (qua 249) + 6 lần load đợt 250 = 273; tử số 0 + 0
  = 0 → PFR 0/273** (theo lệ pha-1-only của parent (k)-244 — P3
  đếm cả 6 pass nhưng cả 6 đều 0 nên hai cách đếm trùng nhau đợt
  này). (249: 0/267.)
- P4-250 khớp: CHƯA NỘP lúc P3 viết (xem §12).
## §12. Đối chiếu P4-250 + P2-250 — CHƯA NỘP lúc P3 viết (~12:43Z)

- P4-250 chưa nộp LIMITS (`docs/PHASE9_ROUND250_P4_LIMITS.md` chưa
  có). P2-250 chưa nộp LIMITS
  (`docs/PHASE9_ROUND250_P2_LIMITS.md` chưa có). T2/T4/T8/T9-250
  chưa nộp LIMITS.
- Đã nộp lúc P3 viết: T01-250, T5-250, T7-250, T56-250 (xem §15).
- P3 sẽ bổ sung §12 khi P4/P2 nộp (trước khi T10 đóng) nếu kịp; nếu
  không, đối chiếu thuộc về T10/parent. Các số P3 đã tự kiểm bằng
  3 cách độc lập ở những chỗ có thể (clamp-scan 52 sự kiện = 65 Δ;
  đếm trực tiếp pc Δ tổng 65, ph1 29 / ph2 31 / smoke 5 — khớp nhau;
  countersEnd playClamped 13/18/10/7/12/5 — khớp nhau; replay
  ph≤270,6: clamp-scan 307 = đếm trực tiếp 307 (driver ph1 240 /
  ph2 54 + smoke 13) — khớp nhau; holdMax: countersEnd JSON =
  KẾT LUẬN probe mọi pass — khớp nhau, xem §12.1; J15: drule
  0/1165 = r2p D-san12 2/1165 biên 0,391 s, J12 590/20 — khớp nhau).
- **Đính chính P4-249 đối với P3-249 (parent đã ghi ở (n)-249 —
  P3 ghi nhận để không lặp lại):** P3-249 §7.3 ghi "58 mép trên +
  2 KHAC + 1 mép dưới" — **SAI**; đúng là **59 mép trên + 1 KHAC +
  1 mép dưới** (bản §7.3 đếm sự kiện 6658 hai lần). Đợt 250 P3 đếm
  đúng ngay từ đầu: **51 mép trên + 0 KHAC + 1 mép dưới = 52 sự
  kiện** (xem §7.3 — script gắn nhãn (i) trực tiếp, không cần
  phán quyết thủ công).

### 12.1. Quy ước holdMax — analyze chỉ tính trên PH1 (nhắc lại từ §12.1-249)

- Quy ước ĐỨNG: holdMax lấy từ countersEnd JSON (toàn bộ record,
  cả 2 pha) — số CHUẨN; số analyze chỉ là ph1-only, ghi rõ khi
  trích. Đợt 250: analyze `holdMaxSec cuối` = a 1,390, b 1,428 —
  THẤP HƠN countersEnd JSON (a 1,921, b 1,660) vì ph2 holdMax vượt
  ph1 ở 2 pass này; c/d/long/smoke khớp nhau (ph1-max =
  toàn-cục-max). P3 đã dùng countersEnd cho mọi số holdMax trong
  LIMITS này (§2 smoke 4,299 s; §10).

## §13. Gate + DECODE/W1 — P3: 0 vi phạm W1, 0 vi phạm DECODE (tự thân)

### 13.1. Cửa marker DECODE của P3

| Cửa | Mở (Z) | Đóng (Z) | Pass | Ghi chú |
|---|---|---|---|---|
| S1 (smoke) | 11:44:37 | 11:47:43 | smoke (#210, BOOT_NUM đúng) | Smoke chính thức, exit=0 |
| D1 (driver run 1) | 11:47:45 | 12:24:59 | long+a+b+c+d (#210) | exit=0; 5/5 OK att1; marker đặt 1 lần, gỡ khi toàn bộ driver xong + trap |
| Khe G1 | 11:47:43 | 11:47:45 | — | 2 s, marker gỡ (không phải cửa) |

- **(A): marker DECODE đầu tiên của P3: 11:44:37Z (8m46s sau khi
  đợt mở 11:35:51Z)** — SỚM HƠN mốc 10 phút (11:45:51Z) 74 s —
  xem §14 (cơ chế KHÔNG ĐẠT). Suite chạy ~11:42–11:44:24Z KHÔNG
  mở DECODE (node test). Mock test + ab-nofix ~11:41Z KHÔNG mở
  DECODE (node test). Build bundle lần 1 11:42:08Z KHÔNG mở DECODE
  (gate CLEAR trước khi build). Build lại lần 2 12:32:28Z KHÔNG
  mở DECODE (gate CLEAR; sau khi D1 đóng 12:24:59Z).
- **Lần kiểm gate của P3:** kit copy CLEAR 11:39:28Z; script-fix
  CLEAR ~11:40Z; probe+test tạo CLEAR ~11:39–11:40Z; mock/ab-nofix
  (không ghi, chỉ đọc — node test); build lần 1 CLEAR 11:42:08Z;
  suite CLEAR ~11:42Z; watcher start CLEAR 11:44:27Z; smoke CLEAR
  11:44:37Z (chuỗi trong `run-smoke250.sh` — kiểm W1 trước khi
  chạy); driver CLEAR 11:47:45Z; build lại lần 2 CLEAR 12:32:28Z;
  analysis CLEAR 12:25:14Z (chuỗi `&&`, mọi bước kiểm lại W1 sau
  bước — log `analysis250.log` không có dòng "W1 MO GIUA BUOC");
  clamp-scan CLEAR ~12:29Z; sửa §10 CLEAR 12:42:42Z; ghi LIMITS
  này CLEAR 12:40:45Z (check-gate250.sh trước khi viết).
- **Cửa W1 trong đợt 250 (theo P3): KHÔNG CÓ cửa nào P3 gặp.**
  P3 kiểm 6 marker trước mọi lần ghi; driver script kiểm W1 trước
  mỗi pass (không W1 nào chặn pass — 5/5 OK att1, không lần chờ
  W1 nào trong log; cả 6 JSON đều `abortedW1=False`). T4-250 chưa
  nộp nên P3 không biết T4 có mở cửa W1 nào sau khi P3 viết LIMITS
  hay không — ghi rõ để T10/parent khỏi tưởng P3 đã xác nhận toàn
  đợt. T5-250 đã nộp: gate chặn đúng 1 lần viết (11:48:37Z —
  trong cửa DECODE D1 của P3, T5 tự chặn, không phải vi phạm) +
  chờ 2.221 s cho cửa DECODE P3 đóng. T56-250 đã nộp: 1 lần gate
  chặn đúng (~11:45Z — trong cửa DECODE S1 của P3, 0 lần ghi) +
  0 cửa W1 quan sát được tới lúc đóng cờ.
- **Quét cửa DECODE** (find `-newermt` theo 2 cửa + quét birth-time
  bằng `stat` trên file round250-* sửa sau 11:35Z, biên tường
  minh; phạm vi quét: toàn bộ hidden_files + `repo-1/docs` +
  `repo-1/apps/web/src` + `repo-1/benchmarks` +
  `repo-1/apps/web/dist`; đồng hồ các luồng lệch ~±33 s):
  - Cửa S1 11:44:37–11:47:43Z: **2 file ngoài round250-p3**
    (P4 `round250-p4/scratch/playfalse-ab250-run.mjs` +
    `playfalse-ab250-p4.ts`, birth+mtime 11:44:41Z — 4 s sau khi
    marker lên).
  - Cửa D1 11:47:45–12:24:59Z: **1 sự kiện mtime ngoài round250-p3**
    (T2 `round250-t2/blind250-gen.log`, mtime 11:59:42Z — birth
    11:42:21Z TRƯỚC S1, sửa trong D1 — cùng mẫu 249).
  - Khe G1 11:47:43–11:47:45Z: 0 file — khe, KHÔNG phải cửa, không
    vi phạm.
  - **Repo-1: 0 file trong cửa** (P1-250 sửa `stabilizePreview.ts`
    + `preview.tsx` 12:28:46Z — SAU khi D1 đóng 12:24:59Z; T01/
    T5/T56/T7 LIMITS đều sau D1 đóng).
  - **Tổng trong 2 cửa: 3 sự kiện file riêng biệt** (P4×2, T2×1).
  - P3 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm — T10/parent
    phán (tiền lệ 241–250). Lưu ý cho parent: 1 file chỉ lộ ra
    nhờ quét birth-time (T2 blind250-gen.log sinh trước S1, sửa
    trong D1) — tiền lệ 247 (T8 planb, birth trong S1, mtime sau).
- **Tự phán của P3: 0 vi phạm W1, 0 vi phạm DECODE trong đợt 250
  (tự thân).** Mọi lần ghi repo của P3 (probe, test, LIMITS,
  paths) đều sau gate CLEAR và ngoài cửa DECODE. Mọi lần ghi
  hidden_files (analysis outputs, suite log, clamp-scan) đều sau
  GO 12:24:59Z hoặc gate CLEAR. Lưu ý: lần ghi LIMITS này
  (12:40Z) sau khi D1 đóng 12:24:59Z + gate CLEAR.
- Ghi chú quy trình: (1) Lệnh `cp -a round249-p3 round250-p3` trả
  exit != 0 vì không preserve được ownership (như 248/249) — file
  vẫn copy đủ, không mất file nào; P3 dọn các file stale (JSON/log/
  out cũ của 249) bằng `rm` trước khi chạy, tránh đọc nhầm dữ liệu
  cũ thành dữ liệu 250. (2) `pkill -f` vẫn cấm dùng (bài học 245)
  — P3 không cần kill tiến trình nào đợt này (driver 5/5 OK att1).
  (3) Quét find toàn bộ hidden_files ~29 s cho mỗi cửa (chậm hơn
  249 vì cây file lớn dần) — chấp nhận được. (4) `find
  -printf %w` KHÔNG dùng được trên máy này (in ra literal "%w") —
  quét birth-time phải dùng `stat -c %w` (xem §13.1-248). (5) Sửa
  tuple flush-pool + glob r2p + range final/drule thiếu 249/250
  sau sed (xem §6) — bài học sed lặp lại đợt thứ 3 liên tiếp.
  (6) Quét birth-time toàn cây bằng vòng lặp `stat` từng file quá
  chậm (~4,5 phút chưa xong) — P3 kill và quét lại theo danh sách
  rút gọn (chỉ file `-newermt` từ lúc mở đợt) — bài học: quét
  birth-time chỉ trên file đã đổi sau khi mở đợt, không quét toàn cây.

### 13.2. Reboot #209→#210 trước đợt — KHÔNG ẢNH HƯỞNG ĐO P3

- Reboot **#209→#210 lúc 11:31:24Z** (btime 1796643084; boot_id
  mới `04048042-18bf-4493-9ce7-7dbc4b526508`), **lần thứ 29 liên
  tiếp, 4m27s TRƯỚC khi đợt mở**; #209 sống 5.633 s. Kiểm trực
  tiếp lúc mở đợt (btime 1796643084) + lúc viết (`/proc/stat`
  btime 1796643084, boot_id khớp, uptime từ 11:31:24Z).
  T01-250/T5-250/T56-250/T7-250 đồng thuận #210 là boot lúc mở đợt
  + lần 29.
- Reboot xảy ra TRƯỚC đợt nên KHÔNG giết lần chạy nào của P3.
  Build/mock/suite/smoke/driver/analysis đều chạy trên #210, TRƯỚC
  mọi reboot (không có reboot mới trong đợt). /tmp (tmpfs wipe):
  P3 không để file nào ở /tmp đợt này (bài học 244: mọi
  script/output đều trong round250-p3). Không file nào của P3 bị
  mất.
- hidden_files (đĩa bền): CÒN NGUYÊN. Kit `round250-p3/` + mọi
  script/output/JSON đều còn đủ trên đĩa lúc viết (kiểm `ls` trực
  tiếp 12:39Z). Không file nào của P3 cần khôi phục.

## §14. Thử nghiệm tách pha (A) — CƠ CHẾ KHÔNG ĐẠT (marker sớm 74 s), ĐỒNG HỒ CHỜ P2-250

- **Cơ chế: KHÔNG ĐẠT đợt này — chuỗi ĐẠT 12 → 0 (ĐỨT).** P3 mở
  DECODE lúc 11:44:37Z (smoke), chỉ **8m46s = 526 s sau khi đợt mở
  11:35:51Z — SỚM HƠN mốc 10 phút (11:45:51Z) 74 s**. Nguyên nhân
  do P3 tự gây ra: suite xong 11:44:24Z và P3 chạy smoke ngay
  11:44:37Z (chỉ chờ 13 s), trong khi đợt 249 P3-249 chờ ~96 s
  giữa suite xong (08:44:29Z) và smoke (08:46:05Z — 10m14s sau
  mở đợt). Mọi bước trước đó đều đúng nhịp 249 (build 11:42:08Z
  = 6m17s sau mở, giống 249: 6m16s; suite xong 11:44:24Z = 8m33s
  sau mở, giống 249: 8m38s) — chỉ thiếu khoảng chờ trước smoke.
  P3 ghi rõ lỗi này để parent phán (không giấu, không tự bào chữa
  bằng "chỉ sớm 74 s"). **Bài học đứng mới: sau khi suite xong,
  P3 PHẢI chờ tới đủ 10 phút sau khi đợt mở mới được chạy smoke
  (đợt 250 mốc là 11:45:51Z) — kiểm đồng hồ trước khi launch,
  không launch ngay khi suite xong.**
- **Đồng hồ: CHỜ P2-250** (chưa nộp lúc P3 viết). P2-249: đồng hồ
  WATCH (1/2 quiet pass 4/4). Đợt này P3 không phán đồng hồ thay P2.
- **Kết luận: (A) KHÔNG đạt cả hai tiêu chí đợt 250 (cơ chế KHÔNG
  ĐẠT + đồng hồ chờ); (A) GIỮ làm lệ đứng; bằng chứng trigger thật
  cho BẢN GUARD nay gồm 243/244 (2+2 lần) + 246 (1 lần) + 248
  (1 lần) + 249 (1 lần) + 250 (1 lần) + mock A/C đợt này** (xem
  §7.3). Clamp (i) 247 = 0 KHÔNG tái diễn ở 247 nhưng TÁI DIỄN ở
  248, 249 và 250 (3 đợt liên tiếp) — nhánh (i) nổ đúng chỗ,
  playFalse vẫn 0.

## §15. Bối cảnh vòng (P3 chỉ ghi nhận từ LIMITS các luồng đã nộp, đã kiểm trên đĩa; parent phán)

- **T01-250 — ĐÃ NỘP** (LIMITS trong docs, 38.347 B): survey boot
  **#210 12/12** (đo trực tiếp, 0 mâu thuẫn); **#209 5/12 ĐÃ GHI
  TRỰC TIẾP (đếm chặt 3/12) — KHÔNG ĐỦ 12/12, KHÔNG CỘNG MARKER**
  (cùng vị trí với #206 ở đợt 248); append GAP §177 ~12:26Z;
  reboot #209→#210 lần 29, #209 sống 5.633 s; **KHÔNG có reboot
  mới trong đợt tính đến lúc nộp cờ**. Nội dung khác xem LIMITS T01.
- **T5-250 — ĐÃ NỘP** (LIMITS trong docs, 45.478 B): Replay
  **#208 = KHÔNG CHẠY (đề xuất)** — chuỗi FULL #207 FULL (3) →
  **ĐỨT VỀ 0**; Replay **#209 = KHÔNG CHẠY (đề xuất)** — chuỗi
  FULL **GIỮ 0**; pin-cuối **#208 = KHÔNG GHIM (đề xuất)**;
  pin-cuối **#209 = KĐDK (đề xuất, GHIM-leaning)**; **E-247 lần
  ghìm #11 trên #209 (đề xuất)** — **tổng lần ghìm 10 → 11 nếu
  parent chấp nhận; E-247 VẪN MỞ**; Fold GIỮ #17; libevent-2.1-7
  ĐẾM ĐƯỢC lần 36 (số đứng 35 → 36); B2 #59 (249, HOÀN CHỈNH) =
  548 spike; live-check #67 (249, HOÀN CHỈNH) = KHÔNG ĐẠT (tổng
  live 6.888); **T5 tự báo 0 vi phạm DECODE/W1** (gate chặn đúng 1
  lần viết 11:48:37Z trong D1 của P3). **ANOMALY MỚI: cell đóng
  băng ~11:16:23Z** (cả hai sampler + b2watch dừng ghi; T9-250/
  host-side theo dõi). Nội dung khác xem LIMITS T5.
- **T7-250 — ĐÃ NỘP** (LIMITS trong docs, 34.133 B): **CA #81 =
  run 22eb6192 SUCCEEDED cf 65 s → TÍNH (T7-250 PHÁN)** — họ CA
  **54 → 55 = 30S/17T/8F**; SUCCEEDED chain 4 → 5; **CA #82 =
  run 3e98bcf4 (run mở đợt 250) — CHƯA PHÁN** (đang chạy);
  **OUTAGE KHÔNG MỚI** trong cửa sổ đợt 249 ĐẦY ĐỦ (gap max
  1.799,945 s < 1.900 s). Nội dung khác xem LIMITS T7.
- **T56-250 — ĐÃ NỘP** (LIMITS trong docs, 25.053 B): POSTBOOT
  **#210 = PASS (đề xuất)** — 4 poll byte-identical PASS 816 B /
  `0b7645e7`; POSTBOOT **#209 = KHÔNG ĐỦ BẰNG CHỨNG** (T56 KHÔNG
  phán); reboot lần 29; #209 sống 5.633 s; watcher-249 chết CÙNG
  reboot #208→#209; khoảng không-watcher 249→250 ≈ 1h46m; prune
  119: **0 ứng viên, 0 xóa, queue 61 → 61, tồn đọng GIỮ 35**;
  STALE **20 → 20 GIỮ**; **F-249-T56-9 ĐÃ GIẢI QUYẾT**; **1 cửa
  DECODE (S1 11:44:37–11:47:43Z + D1 11:47:45–12:24:59Z — KHỚP
  mép của P3)**; **0 cửa W1 quan sát được tới lúc đóng cờ**;
  **0 vi phạm gate của T56** (1 lần gate CHẶN ĐÚNG ~11:45Z trong
  S1 của P3). Nội dung khác xem LIMITS T56.
- **P1 / P2 / P4 / T2 / T4 / T8 / T9 — CHƯA NỘP lúc P3 viết**
  (~12:43Z). P1-250 đã sửa `stabilizePreview.ts` + `preview.tsx`
  12:28:46Z (sau khi driver P3 xong) — xem §0; P1-250 LIMITS chưa
  có nên P3 không trích số P1.
- **Chờ parent quyết ở §14.2-250:** (m) #208/#209 FINAL (T2-250);
  ENOSPC #208/#209 FINAL (T2-250); Replay #208/#209 KHÔNG CHẠY +
  pin #208 KHÔNG GHIM / #209 KĐDK + E-247 lần ghìm #11 (T5-250);
  POSTBOOT #210 PASS (T56-250); marker **137 → 138 hay GIỮ 137**
  (chỉ +#210 nếu parent chấp nhận — T01-250 §5 đề xuất, T56-250
  đồng thuận; #209 KHÔNG cộng); CA #81 TÍNH (T7-250 đã phán) +
  CA #82 (T7-251); OUTAGE (T7-250: không mới); STALE neo 20
  (T56-250); 3 sự kiện file trong cửa DECODE S1/D1 (xem §13.1);
  N11b +0 điểm mới đợt này (xem §4); đồng hồ đợt này (P2-250);
  sampler TẮT đợt thứ 3 liên tiếp + flush 0/34 (xem §5, §6);
  drift TỆ HƠN (xem §10); RMS=0 ĐỨT — chuỗi sạch 1 → 0 (xem §8);
  **cơ chế (A) KHÔNG ĐẠT — marker DECODE sớm 74 s (xem §14)**.

## §16. Evidence + giao phẩm

- Kit: `hidden_files/round250-p3/` (copy từ round249-p3, sed
  249→250; sửa sau sed: `final250.py`/`drule250.py` range
  (208,250) → (208,251), `r2p250.py` thêm glob 249, `flush-pool250.py`
  tuple thêm 249, `final250.py` base N11b n=63 đợt 249 + comment).
- Script đếm/quét: `jlive250.py`, `pf250.py`, `extract250.py`,
  `analyze250.py`, `drule250.py`, `r2p250.py`, `final250.py`,
  `flush-pool250.py`, `longA250-dive-250.mjs`,
  `clamp-scan250.py`, `early-rate250.py`.
- Outputs: `jlive250-out.txt`, `pf250-out.txt`,
  `extract250-out.txt`, `analyze250-out.txt`, `drule250-out.txt`,
  `r2p250-out.txt`, `final250-out.txt`, `flush-pool250-out.txt`,
  `longA250-dive-{long,a,b,c,d}.log`, `analysis250.log`,
  `suite250-run.log`, `driver-250.log`,
  `probe-250-longA-normal-{smoke,long,a,b,c,d}.log`,
  `early-rate250.log`, `build250.log`, `build250-p1fix.log`,
  `clamp-scan250-out.txt`.
- Đối chứng không-fix: `hidden_files/round250-p3/ab-nofix250.ts`
  + `reverseAudioWiring-250-NOFIX.ts` (KHÔNG stage, KHÔNG động
  file fix).
- **Giao phẩm (4 entry — xem paths file):**
  `docs/PHASE9_ROUND250_P3_LIMITS.md` + `.done` (0 byte) +
  `benchmarks/reverse250/audio-probe-250.mjs` +
  `apps/web/src/lib/reverseAudio250P3.test.ts`.
  `reverseAudioWiring.ts` KHÔNG stage lại (md5 không đổi từ đợt
  243, đã stage ở phase9-round243-p3.txt).
- **KHÔNG PUSH. KHÔNG sửa aggregate/GAP/MEMORY.md/log của đợt
  khác. KHÔNG release/tag.**
