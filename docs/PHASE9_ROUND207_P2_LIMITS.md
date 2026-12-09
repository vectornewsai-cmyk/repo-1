# Đợt 207 P2 — Hiệu chuẩn σ̂_H trên footage phẳng nhiễu cao + theo dõi w4s + đối chiếu yên #74 — KHÔNG ĐỔI HẰNG SỐ

**Nhiệm vụ (quyết (r)-206 (2)):** hiệu chuẩn σ̂_H trên footage phẳng
nhiễu cao; theo dõi w4s-s12/s15 f4/f5/f10/f11; đối chiếu yên #74 (§3(d)
T4-206 / F-206-T4-1). Chỉ đổi hằng số khi có bằng chứng hồi quy rõ.
**Verdict: KHÔNG ĐỔI HẰNG SỐ NÀO.** Guard mặc định GIỮ 11,5; R3 GIỮ
nguyên (H_MAX 11,15, VH_MIN 8, MIN_FRAME 3); không sửa code, không sửa
test. Hiệu chuẩn xong (C1), 3 ứng viên đánh giá probe-side (C2 — V1/V3
BÁC bằng hồi quy, V2 trung lập, không ship), E6s tái lập 206 từng số
(C3), yên #74 củng cố chẩn đoán F-205-T4-1 (C4).
**Boot:** #140 (fc4892ae — cùng boot đợt 206; T01-206 xác nhận; không có
reboot mới trong lúc P2 làm — T4-207 vẫn poll-wait lúc P2 đóng cờ).

## §0. Tóm tắt số đo

| Thước | Đợt 206 | Đợt 207 (đo lại / mới) |
|---|---|---|
| Tally 53 nhóm (R3 ship) | 41 → 42 | **41 → 42 (tái lập từng số)** |
| 7 khung CHƯA → ĐẠT (R3) | 7/7 | **7/7 (R 0,005–0,049, không đổi)** |
| w4s-s12/s15 f4/f5/f10/f11 | tệ đi +0,00–0,05 trong bar | **delta +0,000 cả 8 khung** |
| N10 / N5b | 6,102/0,074 / 6,810/0,109 ĐẠT | không đổi |
| σ̂_H trên phẳng / σ_Y thật | chưa đo | **≈ 1,00 (không chệch)** |
| σ̂_H trên phẳng / alls | chưa đo | 0,50–0,56 (xem §1) |
| Ứng viên V1 (k = σ̂_H/0,55) | — | **BÁC: tally 35, 7 khung 1/7** |
| Ứng viên V2 (VH_MIN 8→7) | — | trung lập: tally 42, không ship |
| Ứng viên V3 (V1+V2) | — | **BÁC: tally 33** |
| Yên #74 (T4-206) | 93,0/85,0/85,0 ms, 0 lượt hợp lệ | P2 đối chiếu: củng cố F-205-T4-1 (§4) |

## §1. C1 — Hiệu chuẩn σ̂_H trên footage phẳng nhiễu cao

**Phương pháp (probe-207-p2-c1.mjs, hàm SHIP trong bundle 207).**
Footage phẳng tổng hợp bằng ffmpeg, CÙNG lệnh như gen.sh đợt 192/193
(`noise=alls=S:allf=t`, 320×180 yuv420p bt709): 2 miền (YUV / RGB),
alls ∈ {5, 10, 15, 20, 25, 30}, xám 128/64/192, mỗi config 4 frame.
Đo σ̂_H/σ̂_V/σ̂ gộp bằng `meanAbsLumaNeighborDiffHV` (bundle SHIP) / 1,3
— cả full-frame (RGBA) lẫn 3-band (y0 = 36/90/144, h = 12 — đúng
convention probe 206; hai cách khớp nhau ≤ 0,01). Mốc σ_Y thật: đo std
mặt phẳng Y bằng numpy trên file .yuv. Biến thể răng cưa: cộng +d vào
hàng lẻ (d = 10/20/30) rồi đo lại H/V.

**Kết quả chính — σ̂_H KHÔNG chệch trên phẳng (đơn vị σ_Y).**

| alls | σ̂_H 3-band (xám 128) | σ̂_H/alls | σ_Y đo được | σ̂_H/σ_Y |
|---|---|---|---|---|
| 5 | 2,492 ± 0,009 | 0,498 | 2,512 | 0,992 |
| 10 | 5,365 ± 0,013 | 0,536 | — | — |
| 15 | 8,235 ± 0,026 | 0,549 | 8,252 | 0,998 |
| 20 | 11,130 ± 0,035 | 0,556 | — | — |
| 25 | 14,014 ± 0,046 | 0,561 | 14,041 | 0,998 |
| 30 | 16,875 ± 0,050 | 0,563 | — | — |

σ̂_H/alls ≈ 0,50–0,56 — NHƯNG σ_Y/alls cũng chỉ ≈ 0,50–0,56 (Y-std đo
được 2,51/8,25/14,04 ở alls 5/15/25). Tức bộ ước lượng đo ĐÚNG mức nhiễu
Y thật (σ̂_H/σ_Y = 0,99–1,00); cái "thấp" so với alls nằm ở THANG của
tham số `alls` của ffmpeg (σ_Y ≈ 0,55·alls), không phải ở bộ ước lượng.
Bằng chứng độc lập: E_H/σ_Y = 1,076–1,108 (lý thuyết 1,128 cho nhiễu
Gauss trắng, sai số còn lại là lượng tử hoá 8-bit).

**Đính chính cơ chế ở §4 P2-206.** §4-206 giải thích tỉ lệ 0,71–0,79
bằng "clip 8-bit + hệ số luma 0,75 + nén range YUV" — SAI về cơ chế:
(a) hệ số luma 0,75 chỉ xuất hiện khi nhiễu cộng độc lập theo kênh RGB
— đo trực tiếp trên clip cho thấy Y-std/alls ≈ 0,57–0,64 (s15: sintel
0,570, bbb-pan 0,643), khớp thang `alls` ≈ 0,55–0,64 chứ không phải
0,75; (b) clip 8-bit không đáng kể ở xám 64/128/192 (3 mức xám cho
cùng số tới 3 chữ số thập phân); (c) "nén range YUV" (219/255) đi NGƯỢC
chiều: probe decode ra RGB full-range NHÂN E lên ×1,164 (255/219),
chứ không nén. Số 1,30 của đợt 193 (E/σ = 1,301) thực ra là
E_trên_RGB_full-range / σ_Y = 10,71/8,25 = 1,298 — đúng bằng
1,164 × 1,128 = 1,313 (sai số lượng tử hoá). Tức divisor /1,3 chính là
tích hai hệ số đó, và σ̂ ≈ σ_Y theo thiết kế. **Kết luận hiệu chuẩn:
σ̂_H là ước lượng không chệch của nhiễu Y trên footage phẳng; không có
hiệu chuẩn nào cần áp vào k.**

**Hệ quả cho footage thật:** trên 7 khung texture, σ̂_H/alls 0,71–0,79
tương đương σ̂_H/σ_Y ≈ 1,29–1,44 — texture trong dải làm σ̂_H ĐÁNH GIÁ
CAO hơn nhiễu thật ~30–40% (không phải thấp như cách diễn đạt ở §4-206).
Trên w4s-s20/s25, σ̂_H/alls 0,58–0,62 → σ̂_H/σ_Y ≈ 1,05–1,13 (texture
ít hơn). Chiều này quan trọng: nếu "sửa" σ̂_H về alls (chia 0,55) thì k
đưa vào bảng sẽ lớn gấp ~1,8× so với mức bảng k được hiệu chuẩn — đúng
là điều V1 làm và bị hồi quy BÁC (§2).

**Hai miền YUV/RGB cho cùng số luma từng chữ số.** σ̂_H/V và σ_Y giống
hệt nhau ở cả 36 config (tới 3 chữ số thập phân). Luma không phân biệt
được miền cộng nhiễu — tiện cho việc sinh fixture sau này (chọn miền nào
cũng được với thước luma). Cơ chế trong ffmpeg chưa xác minh (có thể
cùng mẫu nhiễu cho mọi plane/kênh) — ghi nhận là quan sát, không khẳng
định.

**V−H trên phẳng ≈ 0 — R3 không kích hoạt bừa.** V−H 3-band chỉ
0,04–0,20 trên mọi config phẳng không răng cưa (R3 cần > 8) — an toàn:
footage phẳng nhiễu cao không bao giờ kích hoạt R3.

**Phẳng + răng cưa (bảng V−H, σ̂_H không đổi theo d):**

| | comb10 | comb20 | comb30 |
|---|---|---|---|
| s10 (σ̂_H 5,37) | V−H 3,24 không kích | **10,09 KÍCH** | **17,71 KÍCH** |
| s15 (σ̂_H 8,24) | V−H 2,26 không kích | V−H 7,84 không kích | **14,96 KÍCH** |
| s25 (σ̂_H 14,01) | V−H 1,45 không kích | V−H 5,17 không kích | V−H 10,72 nhưng σ̂_H > 11,15 → không kích |

V−H bị nhiễu làm suy giảm (cùng độ lệch field d = 20, V−H đo được giảm
10,09 → 7,84 → 5,17 khi σ tăng 10 → 15 → 25). Điểm biên đáng ghi: ở
σ = 15, răng cưa thật d = 20 cho V−H = 7,84 — chỉ thấp hơn ngưỡng 8
có 0,16 nên R3 KHÔNG kích hoạt. Đây là ca biên tổng hợp (phẳng + lệch
field đều), không phải footage thật (7 khung thật có V−H 10–45); ngưỡng
8 vẫn giữ — ứng viên hạ ngưỡng được đánh giá ở §2 (V2).

## §2. C2 — Ba ứng viên hiệu chuẩn, đánh giá probe-side (KHÔNG đổi code)

Dùng lại toàn bộ E6s (7 khung + w4s 11σ + tally 53 + N10/N5b + 7 seq),
chỉ thay quy tắc đưa σ̂ vào k (probe-207-p2-c2.mjs, CAND qua env):
- **V1: k = σ̂_H / 0,55** (hiệu chuẩn k về alls, giữ nguyên trigger).
  **BÁC.** 7 khung chỉ 1/7 ĐẠT (chỉ w8s-s15 f10 còn ĐẠT); tally **41 → 35**
  (mất 7 nhóm so với R3: w4s-s9/s10/s11/s12/s15 + w8s-s15 lật sang CHƯA,
  và w8s-s10 mà R3 sửa được thì V1 không sửa);
  w4s all-frame **0 → 16 khung CHƯA**/154; 7 seq 7 → 8 khung CHƯA. Khung
  theo dõi s12 f4/f5/f10/f11 vọt lên R 0,160–0,192 (CHƯA, từ 0,055–0,057).
  Chữ ký hỏng giống hệt trần 11,15 ở E4-206 (over-smoothing → alpha quá
  thấp → preview THIẾU làm mịn, R_out > R_truth). Bài học: bảng k được
  hiệu chuẩn theo σ̂_H-đo-được (đơn vị σ_Y), không phải theo alls; "sửa"
  σ̂_H về alls phá hiệu chuẩn đó.
- **V2: VH_MIN 8 → 7** (chỉ hạ ngưỡng kích hoạt, k giữ σ̂_H).
  **TRUNG LẬP — không ship.** Tally 41 → 42 (bằng R3); 7/7 khung ĐẠT;
  0 khung CHƯA thêm. Thay đổi duy nhất: kích hoạt thêm 4 khung —
  w6s-s10 f7 (V−H 7,92: R 0,144 → 0,013, nhóm R 0,144 → 0,096),
  w6s-s15 f7/f9 (R 0,051 → 0,034; 0,079 → 0,048) — tốt lên; và w4s-s15
  f5 (V−H 7,72: R 0,022 → 0,054) — tệ đi +0,032 trên khung đang theo dõi.
  Lợi/hại triệt tiêu nhau, verdict nhóm không đổi (đều ĐẠT). Không đủ
  bằng chứng đổi ngưỡng: ca biên phẳng+comb20 ở §1 là tổng hợp, còn trên
  footage thật ngưỡng 8 chưa từng bỏ sót khung nào có R gần bar. V2 giữ
  làm ứng viên cho đợt sau, chỉ xem lại nếu footage thật xuất hiện khung
  V−H ∈ (7, 8] mà R gần bar.
- **V3: V1 + V2. BÁC.** Tally **41 → 33** (tệ nhất); 7 khung 1/7; w4s
  **0 → 17 khung CHƯA**; 7 seq 7 → 11 khung CHƯA. Hỏng do V1, V2 không
  cứu được.
- **Quyết: GIỮ R3 nguyên, GIỮ guard 11,5, GIỮ mọi hằng số.** Ba hằng số
  R3 + bảng k là một bộ đã hiệu chuẩn theo kinh nghiệm — đổi một cái phá
  cả bộ (cùng bài học E4/E5 đợt 206).

## §3. C3 — Theo dõi w4s-s12/s15 f4/f5/f10/f11 + tái lập E6s

Chạy lại E6s bằng bundle 207 (probe-207-p2-e6s.mjs, hàm SHIP):
**JSON 207 = JSON 206 từng số ở cả 4 mục (e4a/e4b/e4c/e4d)** — code không
đổi nên không có drift nào; đây là kiểm chứng tính quyết định của probe.

| Khung theo dõi | 206 base → cap | 207 base → cap | delta cap |
|---|---|---|---|
| s12 f4 | 0,011 → 0,055 | 0,011 → 0,055 | +0,000 |
| s12 f5 | 0,008 → 0,057 | 0,008 → 0,057 | +0,000 |
| s12 f10 | 0,009 → 0,049 | 0,009 → 0,049 | +0,000 |
| s12 f11 | 0,010 → 0,019 | 0,010 → 0,019 | +0,000 |
| s15 f4 | 0,037 → 0,071 | 0,037 → 0,071 | +0,000 |
| s15 f5 | 0,022 → 0,022 | 0,022 → 0,022 | +0,000 |
| s15 f10 | 0,039 → 0,042 | 0,039 → 0,042 | +0,000 |
| s15 f11 | 0,020 → 0,042 | 0,020 → 0,042 | +0,000 |

Cả 8 khung vẫn ĐẠT (tệ nhất s15 f4 R 0,071, biên tới bar 0,15 còn 0,079;
tệ nhất về độ tệ đi là s12 f5 +0,049 so với base). Không có khung nào
tiến gần bar thêm. Tally 42, N10/N5b không đổi, 7 seq 0 khung CHƯA.
**Kết luận theo dõi: R3 ổn định, không drift; tiếp tục theo dõi đợt sau.**

## §4. C4 — Đối chiếu yên #74 (T4-206 §3/§6, F-206-T4-1)

Số liệu T4-206 (P2 không đo lại, chỉ đối chiếu): #74 0/3 lượt hợp lệ —
att1 20/20 + B2 vi phạm + tickCost 93,0 ms; att2 20/20 + B2 vi phạm +
85,0 ms; att3 20/20 + B 5/5 (SẠCH) NHƯNG tickCost 85,0 ms > 60. Cả 3
attempt đo TRÊN CÂY MỚI ccaf93b2 (gồm R3, P2-206 ship 12:01:40Z; 0 lần
đổi cây trong lúc đo). Att3: load1_max 2,31, load1 mean giảm 2,00 → 1,06
trong lúc đo mà median vẫn 85,0 ms, mọi pass 75,0–98,0 ms (r = −0,01) —
tải giảm nhưng tickCost không giảm.

**P2 đồng ý với F-206-T4-1 (hold-guard/R3 KHÔNG phải nguyên nhân), với
3 căn cứ bổ sung:**
- (a) Chậm qua 3 cây liên tiếp (25dcc7cc → 881dfad9 → ccaf93b2) + nhiều
  boot — không gắn với cây nào; R3 chỉ có mặt ở cây cuối mà chậm đã có
  từ cây đầu.
- (b) Chi phí vi mô R3 ~0,0002 ms/tick (bench-206-p2, hàm SHIP) — cần
  nặng gấp ~250.000× mới giải thích +25 ms vượt bar 60; R3 không thêm
  getImageData nào (6/tick, như trước) và quy tắc là O(1) + object triple.
- (c) Att3 loại trừ tải nền (sạch B 5/5 mà vẫn 85,0 ms) — cùng chữ ký
  với att1-205 (chậm nhất dù tải thấp nhất) và att3-203 (117,0 ms với
  load1_max 1,11).
- **Điểm mới P2 ghi nhận:** wedged là GIÁN ĐOẠN (203 có, 204 không, 205
  có, 206 không — 0 wedged đợt này) trong khi chậm là DAI DẲNG (att2-204
  90,0; att3-205 67,0; cả 3 att-206 85,0–93,0; pass thấp nhất đợt này
  75,0 ms vẫn vượt bar). Hai chữ ký khác nhau — không nên gộp thành một
  nguyên nhân. Mẫu "3/3 attempt đều chậm, pass thấp nhất vẫn > bar" ở
  #74 là bằng chứng mạnh nhất từ trước tới nay rằng nguyên nhân là cấu
  trúc (renderer WebKit nội tại + cell 1,5 CPU chia sẻ), không phải tải
  nhất thời. **F-205-T4-1 GIỮ ĐÃ CHẨN ĐOÁN XONG; T4-207 (#75) sẽ cho
  điểm dữ liệu tiếp theo.**

## §5. Kiểm chứng

- Bundle 207 build từ `enhancePreview.ts` hiện tại (esbuild, 106,5 kB):
  xác minh 18/18 assert (CAP 11,15; VH_MIN 8; MIN_FRAME 3; guard 11,5 /
  9,0; ceiling 11,5; không còn hàm trần; hold 3 ca; combing đủ/thiếu từng
  điều kiện; HV bằng meanAbsLumaNeighborDiff cũ trên buffer 3×2 tính tay).
- `npx tsc --noEmit` (apps/web): **0 lỗi**.
- Bộ test (script `hidden_files/round207-p2/run-207-p2-tests.sh`, copy từ
  206): **25/25 file PASS, fail_files=0** — enhance 11 file (91P2
  **58/58**), media 6 file, harness 198–205 PASS.
- `vite build` (từ `apps/web`): **✓ built in 15,62 s**. Cảnh báo chunk
  > 500 kB đã có từ trước, không phải do đợt này.
- Probe: `probe-207-p2-c1.mjs` (C1, 36 file phẳng + 18 biến thể răng cưa),
  `probe-207-p2-e6s.mjs` (C3, tái lập 206), `probe-207-p2-c2.mjs` (C2,
  CAND=V1/V2/V3), `verify-bundle-207.mjs`, `compare-c2.py`; JSON + log tại
  `hidden_files/round207-p2/`. Footage thật tái dùng file decode đợt
  199/200/202/203/204 (byte-identical); footage phẳng sinh mới bằng ffmpeg
  (cùng lệnh gen.sh 192/193). Truth = yadif + hqdn3d(s=0,5) như các đợt
  trước. Không thêm footage thật mới.
- Code không đổi: `enhancePreview.ts` md5 4ded9f4a… (73.518 B, như 206),
  `preview.tsx` md5 ccaf93b2… (485.814 B, như 206 — đúng cây T4-206 đo).

## §6. W1-ACTIVE — tự báo (quy tắc đứng)

Kiểm CẢ HAI đường trước mọi việc nặng (build bundle, sinh phẳng ffmpeg,
C1, E6s, C2 ×3, tsc, test, vite build): `~/workspace/repo-1/W1-ACTIVE`
và `hidden_files/round207-t4/W1-ACTIVE` — **cả hai đều KHÔNG tồn tại ở
mọi lần kiểm** (15:04–15:19Z). T4-207 vẫn poll-wait trong lúc P2 làm
(chưa có windows.md lúc P2 đóng cờ — T10 kiểm lại khi T4-207 đóng).
**0 vi phạm.** Probe + tsc + test + build đều chạy ngoài W1.

## §7. Ghi chú cho T10/parent + nợ

- **Batch P2 đợt 207 (stage, KHÔNG push): 1 entry / 1 đường dẫn / 1 file
  mới** — `docs/PHASE9_ROUND207_P2_LIMITS.md` (mới). Không đổi code/test
  đợt này (kết quả đo nói không đổi) nên batch chỉ có LIMITS — đúng quy
  tắc "chỉ đổi hằng số khi có bằng chứng hồi quy rõ".
- **Ownership:** chỉ viết scratch P2 + LIMITS này. KHÔNG chạm file harness
  của P4 (mirror R3 giao P4, xem §8 P2-206), không chạm GAP, MEMORY.md,
  AGENTS.md, build-loop-log.md, §14.2 aggregate. Không push, không
  release/tag.
- **Guard 11,5 GIỮ NGUYÊN:** bundle assert `DENOISE_SIGMA_HOLD_PREV_SIGMA_GUARD
  = 11,5` + test hold cũ vẫn xanh (91P2 58/58); `DENOISE_SIGMA_BAND_MIN_CEILING`
  cũng 11,5 không đổi. Guard 9,0 vẫn là hằng riêng, chưa có case phân biệt.
- **MEMORY.md:** P2 không đọc/sửa MEMORY.md đợt này nên không có quan sát
  "mất mục" nào để báo. Nhắc lại quy tắc đứng: luồng nào thấy MEMORY.md
  "mất" mục cũ phải kiểm nhật ký ngày xem có mục "Demoted from MEMORY.md"
  TRƯỚC khi kết luận tamper (demote 09:48/11:48 UTC là hợp lệ — parent đã
  quyết KHÔNG khôi phục ở (s)-206).
- **Nợ sang đợt 208 (P2):** (1) V2 (VH_MIN 7) giữ làm ứng viên — chỉ xem
  lại nếu footage thật xuất hiện khung V−H ∈ (7, 8] mà R gần bar; (2)
  guard 9,0 vs 11,5 xem lại khi có case phân biệt (vẫn chưa có);
  (3) σ̂_H bị texture làm cao ~30–40% trên dải mid-shot — nếu quy tắc
  tương lai cần σ̂ không nhiễm texture, dùng mốc phẳng C1 (σ̂_H ≈ σ_Y)
  làm baseline; (4) tiếp tục theo dõi w4s-s12/s15 f4/f5/f10/f11 (ổn định
  đợt này, delta 0); (5) đối chiếu yên #75 khi T4-207 đóng.
