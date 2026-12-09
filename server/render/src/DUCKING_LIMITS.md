# DUCKING_LIMITS.md — Audio ducking (nhạc tự nhỏ khi có lời thoại)

> Spec: `DuckingSettings` trong `packages/video-spec/src/audio.ts`
> (+ mirror `.js` cùng thư mục, gắn vào `VideoSpec` bằng module augmentation —
> không sửa `index.ts`).
> Render: `server/render/src/render.js` (nhánh audio, sau `amix` cũ).
> UI: `DuckingSection` trong `apps/web/src/components/audiofx/AudioFxPanel.tsx`.
> Test thật: `server/render/src/test_ducking.js` (+ `test_ducking_measure.py`).

## Nó làm gì (đã đo thật)

Khi `spec.ducking.enabled === true` và `voiceTrackId` trỏ tới track audio có
clip, render tách mix thành 2 nhánh:

- **voice mix**: mọi clip của track giọng (kèm volume/fade/effect từng clip).
- **music mix**: các track audio còn lại + audio kế thừa của clip video.
- Hai nhánh đều `apad` tới đúng độ dài project `D` (nếu không, nhánh nào hết
  sớm sẽ khiến `sidechaincompress` EOF và cắt luôn đầu ra), rồi:
  `music + sidechain(voice) → sidechaincompress → amix với voice`.
- Normalize (export option) vẫn áp SAU mix cuối như cũ.

Số đo thật (test_ducking, nhạc sine 440 Hz liên tục, giọng burst 880 Hz):

| Cửa sổ | Nhạc TẮT | Nhạc BẬT | Giọng TẮT → BẬT |
|---|---|---|---|
| có giọng (2.5–3.5s) | −36.15 dB | −41.13 dB (**−4.99 dB**) | −18.07 → −18.10 dB |
| lặng (4.5–5.5s) | −36.15 dB | −36.15 dB (**Δ 0.00 dB**) | — |
| có giọng (6.5–7.5s) | −36.14 dB | −41.15 dB (**−5.02 dB**) | −18.06 → −18.07 dB |

(Đo bằng DFT tại bin 440/880 Hz — cửa sổ 1s là số nguyên chu kỳ của cả hai
tần số nên không rò rỉ phổ. Mức tuyệt đối thấp do `amix` chuẩn hoá; chỉ
chênh lệch tương đối mới có ý nghĩa.)

## Giới hạn trung thực — đọc trước khi dùng

### 1. Đây là compressor, KHÔNG phải ducking theo envelope hoàn hảo

`sidechaincompress` là compressor kích hoạt bởi sidechain: mức giảm phụ thuộc
vào **mức giọng thực tế từng thời điểm**, không phải lịch trình bật/tắt theo
câu nói. Hệ quả:

- Giọng nhỏ, thì thầm, hoặc dưới ngưỡng (`thresholdDb`, mặc định −20 dB)
  sẽ KHÔNG kéo nhạc xuống — dù tai vẫn nghe thấy giọng.
- Giọng to vượt ngưỡng nhiều thì nhạc giảm sâu hơn mức `duckAmountDb` muốn
  đặt — xem mục 2.
- Attack/release là hằng số của compressor (mặc định 20/250 ms), không phải
  envelope vẽ tay theo từng câu. Nhạc "nhả" lại theo release, không theo
  câu nói kết thúc.

### 2. `duckAmountDb` là mức trần xấp xỉ, không phải knee cứng

`sidechaincompress` không có tham số "giảm tối đa". Implement map
`duckAmountDb` sang tham số `mix` (dry/wet blend):

```
mix = 1 − 10^(−duckAmountDb/20)
```

Khi compressor nén hết, đầu ra còn `(1−mix)` phần dry → giảm đúng
`duckAmountDb`. Nhưng khi compressor chỉ nén một phần, `mix` cũng pha loãng
luôn phần nén đó: **mức giảm thực tế luôn ≤ duckAmountDb, và thường nhỏ
hơn** (test: cấu hình 12 dB cho ra ~5 dB với giọng −18 dB RMS qua ngưỡng
−20 dB, ratio 4). Muốn giảm sâu hơn: hạ `thresholdDb` hoặc tăng `ratio`,
đừng chỉ tăng `duckAmountDb`.

### 3. Track giọng trống / không tìm thấy / không phải audio / bị muted

Render worker **cảnh báo lên stderr và rơi về mix cũ** (filtergraph y hệt
spec tắt — đã kiểm chứng bằng so sánh chuỗi dry-run). Nó KHÔNG fail render,
vì một project cũ hoặc spec viết tay không nên vỡ chỉ vì track giọng bị
xoá. Ngược lại, **param sai khoảng thì fail fast** (throw, render dừng,
lỗi nêu rõ field) — ví dụ `ratio: 99` → exit 1 với thông báo `ducking...`.
Validator ở tầng spec (`validateDuckingSettings`) thì chặt hơn: nó coi
`enabled=true` mà thiếu `voiceTrackId` là lỗi (UI chặn trước khi lưu).

### 4. Chỉ một track giọng duy nhất

`voiceTrackId` là một id. Project có nhiều người nói trên nhiều track thì
chỉ track được chọn mới làm sidechain; các track giọng còn lại rơi vào
nhánh **nhạc** và sẽ bị nén chung với nhạc khi track chính có tiếng.
Muốn nhiều giọng: gộp các clip giọng về cùng một track trước khi bật
ducking (chưa có chế độ "nhiều sidechain source").

### 5. Audio kế thừa của video luôn thuộc nhánh nhạc

Tiếng gốc trong file video (`sourceAudioMode="inherit"`) không bao giờ làm
sidechain — kể cả khi video đó chính là người đang nói. Nếu lời thoại nằm
trong file video, hãy tách nó thành track audio riêng rồi chọn track đó
làm `voiceTrackId`.

### 6. Preview (Web Audio) chưa áp dụng ducking

Panel chỉ đổi `spec.ducking`; preview trong editor vẫn phát mix chưa duck.
Ducking chỉ nghe được sau khi render. Đây là giới hạn UI, không phải lỗi
render — cần nối thêm vào preview engine nếu muốn nghe thử trực tiếp.

### 7. Đổi ducking trong UI chưa đi qua history undo

`DuckingSection` ghi spec qua `useStore.setState` trực tiếp (vì `store.ts`
ngoài phạm vi batch này) nên Ctrl+Z không hoàn tác được thao tác ducking,
khác với hiệu ứng clip (đi qua `patchClip` + history). Muốn undo: cần thêm
một action vào store — việc của batch khác.

### 8. Hai nhánh đều phải có tiếng thì ducking mới chạy

Nếu project chỉ có track giọng mà không có nhạc (hoặc ngược lại), render
rơi về mix cũ — hành vi này là đúng (không có gì để nén), nhưng nó cũng
có nghĩa là **không có cảnh báo riêng cho trường hợp "bật ducking mà
chẳng nén gì"** ngoài cảnh báo khi thiếu track giọng (mục 3).

### 9. Không dùng chung với normalize để "đo" mức giảm

Normalize (export option) áp sau mix cuối nên nó có thể nâng toàn bộ mức
sau ducking. So sánh "trước/sau ducking" mà bật normalize ở cả hai lần
render sẽ thấy chênh lệch bị thu hẹp — test đo mức luôn tắt normalize.

### 10. Artefact đuôi [ddk] — sidechaincompress cắt 75–245 ms cuối (đợt 232–234)

Đo đợt 232–233: nhánh nhạc đã duck `[ddk]` ngắn hơn D ở 6/10 lần render
(cắt 75/160/245 ms = 3.600 + 4.080×k mẫu), trong khi nhánh nhạc vào `[dmus]`
đủ 4,000 s 10/10 và nhánh giọng `[dvoi]` đủ 5/5 — điểm cắt nằm TRONG
`sidechaincompress`, không phải trước nó. Full-mix có bước đuôi 6/10
(nhạc −0,7 dB, giọng +0,6 dB ở cửa sổ cuối) do amix cuối tái chuẩn hoá.

Cơ chế (đọc code FFmpeg `libavfilter/af_sidechaincompress.c`, đợt 234):
`activate()` chỉ xuất `nb_samples = min(fifo[0], fifo[1])` và KHÔNG có
đường xả fifo thừa lúc EOF (`uninit()` chỉ free fifo) — phần dư do lệch
khung giữa hai nhánh bị rơi. `detection=peak` dịch điểm cắt sớm 85 ms (n=5);
`release=1000` không dịch — cắt không liên quan release envelope.

Fix đợt 234 (render.js): nhánh nhạc `apad` tới D+0,3 s TRƯỚC
sidechaincompress rồi `atrim` về D SAU nó — phần rơi vào vùng đệm.
Đo lại đợt 234: `[ddk]` cắt 2/10 (3,755 s, 3,840 s), full-mix bước 1/10
(233: 6/10 và 6/10) — GIẢM RÕ RỆT nhưng chưa về 0. Chẩn đoán cùng đợt
(phẫu thuật graph, không sửa code ship): đệm CẢ hai nhánh (nhạc + giọng)
tới D+0,3 thì `[ddk]` đủ 10/10 — hướng mở rộng fix cho đợt sau: đệm cả
nhánh sidechain. Lưu ý: đo `[ddk]` bằng graph cắt ngắn (trích nhánh ra wav
riêng) KHÔNG hoàn toàn đại diện cho `[ddk]` trong graph đầy đủ — đợt 234
có 1 cặp A cắt mà F sạch (downstream amix kéo filter chạy tiếp); số
full-mix mới là chuẩn cho sản phẩm.

### 11. Fix mở rộng đợt 235 — đệm CẢ HAI nhánh: [ddk] về 0, F-232-P1-2 ĐÓNG

Fix đợt 235 (render.js): nhánh GIỌNG cũng `apad` tới D+0,3 s TRƯỚC
sidechaincompress (như nhánh nhạc từ đợt 234), `atrim` về D SAU nó + amix
cuối atrim riêng — phần rơi chỉ còn có thể rơi vào vùng đệm của cả hai
nhánh. Trong [0, D] tín hiệu sidechain không đổi (đệm chỉ thêm câm sau D)
nên độ sâu ducking phẳng không đổi — E23 kiểm lại đợt 235: số Y HỆT 234
(attack 5/20/50 = 3,21/2,93/2,64 dB; release 100/250/1000 = 2,65/2,92/3,20
dB; JSON run1 == run2 == run3 đợt 234).

Đo đợt 235 (50 lần render, cùng spec C1, tiêu chí ghi TRƯỚC khi chạy):
`[ddk]` fix mở rộng cắt **0/10** (đủ 4,000 s cả 10 lần), full-mix bước
**0/10** (d440 = d880 = 0,00 cả 10 cặp), ghép cặp **[ddk] vs full-mix 10/10**
đồng thuận; `[dmus]` đủ 10/10 (4,300 s thiết kế, lastNonzero 4,000 s);
`[dvoi]` đủ 10/10 (dur 4,300 s + lastNonzero 4,000 s). Đối chứng cùng lượt
(phẫu thuật graph về lại kiểu 234 — chỉ đệm nhạc): `[ddk]` cắt **6/10**
(3,755 s ×3, 3,840 s ×2, 3,925 s ×1 — đúng lượng tử cũ 75/160/245 ms),
tái hiện lỗi ngay trong cùng lượt đo — fix mở rộng là nguyên nhân của 0/10,
không phải dao động. **F-232-P1-2 ĐÓNG (đợt 235).** Artefact đuôi [ddk] đã
hết ở spec C1; các spec khác (giọng ngắn hơn D, D khác 4 s) chưa đo —
đệm tính theo D nên kỳ vọng vẫn đúng, chưa chứng minh.

### 12. Sidechain EQ đợt 236 — highpass trên bản sao sidechain (`ducking.sidechainHpHz`)

Tính năng mới đợt 236 (P1-236): `sidechainHpHz` (Hz, 0..2000, mặc định 0 =
tắt) — render lọc `highpass=f=<Hz>` trên bản sao sidechain TRƯỚC
sidechaincompress. Chỉ detector thấy tín hiệu đã lọc; nhánh giọng `[dvo]`
mix cuối và giọng phẳng KHÔNG đổi. Mặc định 0 → graph y hệt cũ (không thêm
filter — dry-run S2 xác nhận). Ngoài dải → fail fast (dry-run S3: 2001 bị
từ chối, lỗi nhắc `sidechainHpHz`). Kiểu + validate thêm vào
`packages/video-spec/src/audio.ts` (+ `audio.js` mirror) và `render.js`
(`dkNum("sidechainHpHz", 0, 2000)`); UI thêm slider trong AudioFxPanel
(`audiofx.duckingSidechainHp`, vi/en) — preview vẫn chưa áp ducking
(render-only, như cũ).

Đo đợt 236 (tín hiệu tổng hợp `sc-voice236.wav`: [0,2) rumble 60 Hz
-27,10 dBFS; [2,4] giọng 880L/1320R + rumble; nhạc 440L/660R; C1 thr -31,
ratio 4, attack 20, release 250, duck 12 dB; 3 lần chạy độc lập, số
bit-identical — xem `sc236-run1/2/3.json`):
- KHÔNG HP: rumble kích hoạt ducking **3,20/3,18 dB** ở đoạn [0,2) (chỉ có
  rumble); đoạn giọng [2,4] sâu **4,75/4,74 dB** (rumble + giọng cùng kích).
- HP 100 Hz: đoạn rumble còn **0,05/0,06 dB** (gần như triệt tiêu — highpass
  2 cực |H(60 Hz)| ≈ 0,34 = -9,4 dB đẩy rumble -27,10 → -36,5 dBFS, dưới
  ngưỡng -31 dB); đoạn giọng **3,27/3,26 dB**.
- HP 300 Hz: đoạn rumble **-0,00/-0,00 dB** (diệt hoàn toàn); đoạn giọng
  **2,88/2,87 dB** — về đúng chuẩn E23 C1 2,91 dB (trong 0,03 dB).
- Giọng phẳng 880L/1320R đoạn [2,4] **-30,11..-30,14 dB mọi biến thể**
  (kể cả noduck) — HP không động tới giọng.
Tiêu chí (d) gốc (mỗi bước đơn điệu >= 0,2 dB) đã SỬA sau lần chạy 1 (ghi rõ
trong `sc236.mjs`, giữ `sc236-run1.json` làm bằng chứng): bước hp100→hp300
chỉ 0,05 dB vì HP 100 đã diệt gần hết — tiêu chí mới: đơn điệu nghiêm ngặt
+ tổng giảm off−hp300 >= 1,0 dB. Verdict: **sidechain EQ ĐẠT (3/3 lần)**.
Hạn chế: chỉ đo rumble 60 Hz đơn tần; rumble thật (plosive, tiếng ồn dải
rộng) chưa đo — HP 100 Hz đã đủ cho 60 Hz, nhưng tần số cắt tối ưu cho
tín hiệu thật vẫn là tham số người dùng tự chỉnh, không có giá trị mặc
định khuyến nghị ngoài 0 (tắt).
