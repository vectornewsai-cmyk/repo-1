# PHASE9 — Đợt 205 — P1: Voice Effects — sửa dH3 lõi bằng notch 2 lượt Q=6 (không nâng cap)

- **Luồng:** P1 — Editing Core / preview–render parity (đợt thứ 15 theo hướng mới, lệnh user 15:03 25/11).
- **Mục tiêu (theo (r)-204 (2)):** core/render-server dH3 lõi Mai Anh 3,62 CHƯA sửa (worklet notch đã ĐẠT 4/4 thước đợt 204). Tìm cách KHÁC hạ dH3 lõi, **không dùng cap 18/20** (cap 18/20 ở Q=4 đẩy H2−H1 pooled qua bar −6: −6,11/−6,21 — P1-204 §5). Mục tiêu: dH3 lõi ≤ 3 (bar), thu hẹp parity preview/render 1,24 dB.
- **Kết quả: ĐẠT — ĐÃ SHIP.** Notch lõi nay 2 lượt Q=6, mỗi lượt cap 15 dB: Mai Anh dH3 **3,62 → −0,4**; pooled **2,34 → −0,64**; |errSt| med pooled **0,146**; H2−H1 pooled **−5,6** (bar ≥ −6). Cả 4 thước ĐẠT, dH3 theo clip haidang −0,4 / maianh −0,4 / quangson −1,6. Code ship **bit-identical** với WAV chẩn đoán đã đo (md5 3/3 clip). Test **90/90**, tsc 0 lỗi, vite build PASS, render-server self-test PASS.

## 1. Thước đo (y hệt 200–204)

- 243 khung giọng thật (haidang 56 / maianh 116 / quangson 71), khung 100 ms / hop 50 ms, voicedAt fMin 80, lag core 0 ms (`frames205.mjs`, `frames205b.mjs`).
- Bar: dH3 med ≤ 3 theo từng clip + pooled; |errSt| med pooled ≤ 0,2 st; H2−H1 med pooled ≥ −6 dB.
- Đối chứng tái lập đúng: core15 (Q=4, cap 15) maianh 3,62 / pooled 2,34 / |errSt| 0,150 / H2−H1 −5,9; ship204 worklet maianh 2,38 / pooled 0,20 / |errSt| 0,145 / H2−H1 −4,1.

## 2. Vòng 1 — quét Q × cap (diag205, 12 biến thể, 36 render, 12,2 s)

Ý tưởng: Q hẹp hơn bớt cắn H2 (2×f0out) để có chỗ nâng depth cắt H3 — nhưng KHÔNG nâng cap quá 15 nếu không cần (xem §3).

| biến thể | dH3 maianh / pooled | \|errSt\| pooled | H2−H1 pooled | phán |
|---|---|---|---|---|
| q4c15 (= core15) | 3,62 / 2,34 | 0,150 | −5,9 | dH3 FAIL |
| q4c18 | 2,34 / 1,67 | 0,156 | −6,1 | H2 FAIL (đã biết) |
| q4c20 | 2,03 / 1,23 | 0,158 | −6,2 | H2 FAIL (đã biết) |
| q6c15 | 3,80 / 2,68 | 0,157 | −5,4 | dH3 FAIL, tệ hơn Q4 |
| q6c18 | 2,90 / 2,02 | 0,146 | −5,5 | ĐẠT cả 4 (biên maianh 0,1) |
| q6c20 | 2,40 / 1,67 | 0,149 | −5,6 | ĐẠT cả 4 |
| q8c15 | 4,50 / 3,30 | 0,162 | −5,3 | dH3 FAIL |
| q8c18 | 3,50 / 2,40 | 0,161 | −5,3 | dH3 FAIL |
| q8c20 | 3,00 / 2,10 | 0,153 | −5,3 | dH3 đúng bar, biên 0 |
| q12c15 | 5,00 / 4,00 | 0,162 | −5,1 | dH3 FAIL |
| q12c18 | 4,10 / 3,20 | 0,156 | −5,2 | dH3 FAIL |
| q12c20 | 3,90 / 3,00 | 0,153 | −5,2 | dH3 FAIL |

- Q hẹp CỨU được H2 (−5,9 → −5,1) nhưng làm dH3 TỆ dần (Q4 3,6 → Q6 3,8 → Q8 4,5 → Q12 5,0 ở cap 15): notch hẹp trượt khỏi năng lượng H3 trải rộng trong khung 100 ms (vibrato + smearing hạt PSOLA).
- Q=6 là điểm ngọt: q6c18/q6c20 ĐẠT cả 4 — nhưng brief cấm cap 18/20, và q6c18 chỉ hơn bar 0,1 dB ở Mai Anh. Cần cách khác ở cap 15.

## 3. Vòng 2 — các cách khác ở cap 15 (diag205b + scan205)

**Chẩn đoán scan205:** quét Goertzel trên output chưa notch tại k×f0t (k = 2,80–3,20): argmaxK med = **3,00 đúng** cả 3 clip — H3 KHÔNG lệch hệ thống khỏi 3×f0out; nhưng 103/243 khung đỉnh lệch |k−3| > 0,05, gain med 1,33 dB (p90 7–11 dB). Kết luận: H3 trải rộng quanh 3×f0out (không phải lệch tâm hệ thống) — notch cần đủ rộng HOẶC cắt 2 lần; canh tâm đỉnh (peak-centered notch) không phải đáp án.

| biến thể (cap 15) | dH3 maianh / pooled | \|errSt\| pooled | H2−H1 pooled | phán |
|---|---|---|---|---|
| q6k08 (smoothK 0,8) | 3,70 / 3,00 | 0,149 | −5,4 | FAIL — theo dõi nhanh hơn TỆ hơn |
| q6k10 (smoothK 1,0) | 4,30 / 3,70 | 0,149 | −5,4 | FAIL nặng hơn — hệ số nhảy gây artefact |
| q5c15 | 3,40 / 2,50 | 0,153 | −5,7 | FAIL (chỉ hơn Q4 0,2) |
| q6c17 (đối chứng) | 3,30 / 2,02 | 0,151 | −5,5 | FAIL — cap 17 vẫn chưa đủ |
| **q6c15x2 (2 lượt Q6)** | **−0,40 / −0,64** | **0,146** | **−5,6** | **ĐẠT cả 4, biên lớn** |

- smoothK nhanh hơn LÀM TỆ dH3 (k=0,5 → 0,8 → 1,0: maianh 3,8 → 3,7 → 4,3): depth/hệ số đổi đột ngột giữa các khối gây ringing — giữ smoothK 0,5.
- **2 lượt Q6 cap 15 là đáp án:** lượt 1 cắt phần excess đo được (depth med maianh 13,71, max 15); lượt 2 đo lại excess CÒN LẠI trên output lượt 1 và chỉ cắt phần dư (depth med lượt 2: haidang 4,90 / maianh 5,60 / quangson 3,00; max 15 ở vài khối còn dư lớn). Mỗi lượt đều ≤ cap 15 — không nâng cap, không bẻ bar.
- Số chi tiết q6c15x2: dH3 theo clip haidang −0,4 / maianh −0,4 / quangson −1,6; dH3 pooled p10 −9,9 / p90 12,5; dH3 < −10: 24/243 (core15: 15/243 — cắt quá nhẹ, xem §6); dH3 > 10: 35/243 (core15: 65/243 — đuôi cao cắt mạnh); H3>H1 pooled 9/243 (core15: 12/243); AM med 0,701 (core15: 0,686); rmsRatio med 0,80 (y hệt); peak ≤ 0,912.
- Cao độ: |errSt| med pooled 0,146; p90 0,844 (core15: 0,802); max 5,57 st ở ĐÚNG 1 khung haidang t=1,45 (conf 0,52, sát gate — core15 không đo được f0 ở khung này, n/a); 1 khung maianh t=0,25 errSt 2,22 (core15 đã 1,36 — khung onset); số khung |errSt| ∈ (1,2]: 12 = 12 so với core15 — đuôi cao độ KHÔNG đổi.

## 4. Ship — notch 2 lượt Q=6 (code thật, đo lại)

`apps/web/src/lib/psola.ts` — nhánh two-stage của `psolaPitchShift` (đường duy nhất có notch; render-server `server/render/src/psolaPitch.js` require trực tiếp `psola.ts` nên cùng 1 nguồn):

```ts
if (o.h3Notch) {
  const once = applyH3Notch(y, samples, sr, ratio, { q: 6 });
  return applyH3Notch(once.out, samples, sr, ratio, { q: 6 }).out;
}
```

- `applyH3Notch` KHÔNG đổi (mặc định Q=4, cap 15 giữ nguyên cho caller trực tiếp); chỉ call-site áp 2 lần với q:6. Comment trong code ghi đủ số diag205 + lý do (Q=6 bớt cắn H2, lượt 2 bù phần thiếu, cap 18/20 ở Q=4 đẩy H2 qua bar).
- **Verify ship = đo (`scratch/verify-ship205.mjs`):** `psolaPitchShift` mặc định (h3Notch true) cho output **bit-identical** với WAV chẩn đoán q6c15x2 trên cả 3 clip — haidang `15461234a08f30a929f7faffca7084de`, maianh `9caa2306988f205473b9bbac14739a17`, quangson `240efb77fd33adab0e702a3f11db9e66`. Số frames205b công bố được cho code ship.
- Test mới (`psola.test.ts`): notch mặc định bit-identical với 2 lượt Q=6 gọi tay + lượt 2 depth med < 5 dB trên tone hài sạch (chống cắt quá — lượt 2 thích ứng theo excess còn lại).
- Chi phí: 2 lần `applyH3Notch` ≈ 2× thời gian notch (render-server offline; diag 36 render hết 12,2 s, không đáng kể).

## 5. Test / build / render-server

- `psola.test.ts` **25/25** (24 cũ + 1 mới); `psolaWorklet198.test.ts` **11/11**; `previewVoiceFx.test.ts` **46/46**; `audioEngineVoiceFx.test.ts` **8/8** — tổng **90/90**, 0 fail.
- `npx tsc --noEmit` (apps/web): **0 lỗi**. `npx vite build`: **PASS 11,08 s** (cảnh báo chunk >500 kB có từ trước).
- Render-server self-test (`node server/render/src/psolaPitch.js --self-test`): **PASS** — H3−H1 vào −9,5 → không notch −0,6 → render −9,9 dB (|dSrv−dIn| 0,4 ≤ 2, giảm 9,3 dB > 5).

## 6. Parity gap + headed JSON (cho P4-205)

- **Parity gap đảo chiều và nới rộng theo trị tuyệt đối:** preview maianh dH3 2,38 (worklet, không đổi) vs render **−0,4** — chênh **2,78 dB** (đợt 204: 1,24 dB, preview tốt hơn; nay render tốt hơn). Cả hai đều DƯỚI bar 3 với biên (preview 0,62; render 3,4) — gap không còn là fail, nhưng hướng đảo cho thấy hai đường notch nay cắt khác nhau về bản chất (worklet: notch theo lane trên hạt; core: 2 lượt post-filter). Ghi nhận, không ép bằng nhau trong đợt này.
- **KHÔNG publish headed JSON mới:** bundle headed (`harness/voicefx-bundle.mjs`) build từ `psolaWorkletSource.ts` + `previewVoiceFx.ts` — `previewVoiceFx.ts` chỉ import worklet source, KHÔNG import `psola.ts`; bundle không chứa `applyH3Notch`. Đợt này không đụng file worklet nào nên số headed không thể đổi; publish bản trùng chỉ thêm file trùng (tiền lệ cảnh báo ở LIMITS 204 P1 §8). **P4-205 dùng lại JSON P1-204 `chrome-2026-11-28T06-33-36-545Z.json` (46.139 B)** — số preview trong đó vẫn đúng.
- **Lưu ý cho P4-205:** harness N12a sim gọi `psolaPitchShift` mặc định trên sine — notch lõi nay là 2 lượt Q=6 nên số sim N12a có thể nhích nhẹ so với 0,054 st đợt 204; chạy lại và phán theo bar (cao độ trung vị trên giọng thật không đổi: |errSt| 0,146).

## 7. Kỷ luật cửa sổ yên W1 — 0 vi phạm

- Kiểm CẢ HAI đường (`hidden_files/round205-t4/W1-ACTIVE` + `~/workspace/repo-1/W1-ACTIVE`) trong call riêng trước MỌI lệnh nặng / ghi file (diag205, scan205, diag205b, frames205, frames205b, verify-ship, test ×4, tsc, build, self-test, ghi LIMITS/paths/.done): mọi lần kiểm đều KHÔNG TỒN TẠI cả hai đường. Không có chồng lấn nào. Không vi phạm tự báo.

## 8. File đổi (stage)

- `apps/web/src/lib/psola.ts` — notch lõi 2 lượt Q=6 cap 15 tại nhánh two-stage.
- `apps/web/src/lib/psola.test.ts` — test khóa cấu hình 2 lượt Q=6 + lượt 2 thích ứng.
- `docs/PHASE9_ROUND205_P1_LIMITS.md` — file này.

## 9. Nợ / theo dõi

- q6c18/q6c20 cũng ĐẠT cả 4 (maianh 2,9/2,4) nhưng dùng cap 18/20 trái brief đợt này và biên maianh mỏng (0,1/0,6) — KHÔNG ship; giữ làm phương án dự phòng trong LIMITS này.
- Cắt quá nhẹ ở đuôi dưới: dH3 < −10 ở 24/243 khung (từ 15/243) — H3 bị cắt sâu hơn mức vào ở ~10% khung; trung vị chỉ −0,4 nên chưa phải vấn đề, nhưng nếu P4 thấy artefact nghe được thì cân nhắc kẹp depth lượt 2 (vd cap lượt 2 = 8 dB) ở đợt sau — chưa làm vì chưa có bằng chứng nghe.
- Preview/render gap 2,78 dB (render tốt hơn): nếu parent muốn thu hẹp, hướng là worklet học theo 2 lượt — nhưng worklet notch gắn theo lane/hạt, không có post-filter 2 lượt tương đương; cần thí nghiệm riêng, không ép trong đợt này.
- Wide-peak −7: không đụng (worklet không đổi); P4-205 đọc kèm h2mH1/nhRelDb trong JSON P1-204 như LIMITS 204 P1 §6.
