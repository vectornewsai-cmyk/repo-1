# PHASE9 ROUND 240 — P1 LIMITS (Editing Core — Audio Mixer: NESTED CLIPS PHASE 1)

Đợt 240 = đợt thứ 48 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Cron run `fd0e55a1-38cc-420c-8f63-7d4b3b00a075`, mở 03:35
+07 06/12/2026, boot #191 (btime 1796502339 = 20:25:39Z; reboot giữa đợt
sang #192 lúc 21:34:33Z, xem §6). Hạn cứng 23:35:51Z ngày 05/12/2026
(epoch 1796513751 = 06:35:51 +07 06/12/2026 — brief ghi nhầm
'23:35:51Z 06/12', đính chính theo T56-240); cờ nộp trước ~23:00Z
05/12. Nền: agg-237 `53e243bd` (parent đóng,
ĐỢT SẠCH #23; P1-237: stepOf fix ĐẠT, volkey ĐẠT có điều kiện — bug clamp
thật `audioEngine.ts:805`, giới hạn đứng volkey ≤0,30 dB ngoài cửa sổ đầu;
meter ĐẠT; nested clips phase 1 KHÔNG LÀM — hết thời gian), GAP
`dec055a5` lúc bắt đầu (xem §6: GAP đổi md5 giữa đợt, §-1 không đổi).
Chờ push 204–237 = 440/2.296/2.218/2.189 + 1 file oversize 6,4 MB chưa
quyết. KHÔNG PUSH.

## §0. Tóm tắt verdict P1-240

| # | Hạng mục brief | Kết quả |
|---|---|---|
| 1 | Nested clip render = timeline phẳng tương đương (hình + tiếng, đo thật) | **ĐẠT** — MP4 byte-identical, audio MD5 giống hệt, RMS Δ 0,0000 dB (§1) |
| 2 | Ducking trỏ vào track trong project con (`voiceTrackId` remap) | **ĐẠT** — implement + 17/17 unit + MP4 thật chứng minh ducking kích hoạt (§2) |
| 3 | Parity preview↔render cho audio lồng nhau | **ĐẠT 1 lá (0,0175 dB); KHÔNG ĐẠT nhiều lá (4,72 dB)** — do 2 bug render có sẵn, đã chứng minh bằng repro tối thiểu + control phẳng (§3) |
| 4 | Không gán số E mới | **GIỮ** — công việc là implement + đo xác minh, không phải họ thí nghiệm đầy đủ |

**Verdict P1: CHẤP NHẬN CÓ ĐIỀU KIỆN.** (3) nhiều lá bị chặn bởi 2 bug
render có sẵn (atrim reset timestamp + amix normalize) — cả hai đều ảnh
hưởng spec phẳng y hệt (không phải lỗi nested), đã chứng minh bằng repro
tối thiểu và control; render.js KHÔNG sửa trong đợt này vì P2-240 đang
render live bằng nó (xem §3.4). Nested phase 1 theo GAP §-1: spec +
flatten + render support + test — ĐÃ XONG ở mức này; còn nợ: drill-in
timeline (mở nested để sửa trực tiếp trên timeline — panel "Xem bên
trong" đã có từ trước, xem §8).

## §1. Nested ↔ phẳng tương đương — render thật (ĐẠT)

### §1.1 Thiết kế (ghi trước khi chạy)

Spec `nested240` (D=8 s, 320×240@30fps): nền đen 8 s + nested clip N
[1,7) in=0,5 speed=1, subSpec: video đỏ [0,3) + xanh [3,6); audio toneA
440/660 Hz [0,6) + toneB 880 Hz [2,4). Cửa sổ con [0,5, 6,5) nên lá
đỏ/toneA bị cắt trái (in' = 0,5), toneB [2,5, 4,5). Tương đương phẳng
viết tay: đỏ [1,3,5) in 0,5; xanh [3,5, 6,5); toneA [1,6,5) in 0,5;
toneB [2,5, 4,5). Cửa sổ đo: W1 [1,2, 2,3] toneA; W2 [2,7, 4,3]
toneA+toneB; W3 [4,7, 6,3] toneA. Tiêu chí ghi trước: duration |Δ| ≤
0,05 s; RMS |Δ| ≤ 0,1 dB / cửa sổ × kênh; PSNR trung bình ≥ 45 dB,
từng frame ≥ 40 dB; màu frame t=2 đỏ, t=4 + t=6,2 xanh, t=0,5 + t=7,5
đen. Media: toneA/toneB/red/blue tự sinh bằng lavfi (`media/` trong
hidden_files/round240-p1); tone-stereo/tone880/black-8s/black.mp4 copy
từ round237-p1 (bằng chứng đo, không stage).

### §1.2 Kết quả — MẠNH HƠN TIÊU CHÍ: byte-identical

| Kiểm tra | nested240 | flat240 | Δ |
|---|---|---|---|
| duration ffprobe | 8 s | 8 s | 0 |
| RMS W1 [1,2, 2,3) L/R | −25,784 / −25,793 | −25,784 / −25,793 | **0,0000 / 0,0000 dB** |
| RMS W2 [2,7, 4,3) L/R | −22,733 / −22,758 | −22,733 / −22,758 | **0,0000 / 0,0000 dB** |
| RMS W3 [4,7, 6,3) L/R | −23,973 / −23,975 | −23,973 / −23,975 | **0,0000 / 0,0000 dB** |
| PSNR nested↔flat | — | — | **inf dB (pixel-identical)** |
| MD5 MP4 | `999ed6e802d6efacc19304b0516a5e58` | cùng giá trị | byte-identical |
| MD5 audio decode | `b771966a5f408f00a3c75b00fce257e3` | cùng giá trị | giống hệt |

Frame: t=0,5 đen (0,0,0); t=2 đỏ (253,0,0); t=4 xanh (0,0,254);
t=6,2 xanh; t=7,5 đen — giống hệt cả hai phía. Flatten dump kiểm chứng:
`N__sv`: đỏ [1,3,5) in 0,5 out 3, xanh [3,5, 6,5); `N__sa`: toneA
[1,6,5) in 0,5 out 6, toneB [2,5, 4,5) — đúng công thức
start' = S + (vs − in)/speed. Đây là lần đầu audio lồng nhau được đo ra
MP4 thật (NESTED_RENDER_LIMITS.md ghi "chưa test render MP4 có tiếng
lồng nhau" — nay đã đóng).

**Sai lầm của chính P1 (ghi trung thực):** bản flat viết tay ĐẦU TIÊN
sai — quên `in=0,5` dịch mọi clip con (đỏ in 0 thay vì 0,5; toneA
[1,7) thay vì [1,6,5); toneB [3,5) thay vì [2,5,4,5)) nên đo lần đầu
lệch RMS tới 6,97 dB + PSNR 26,09 dB. Flatten ĐÚNG, flat viết tay SAI.
Đã sửa flat theo đúng output flatten (dump ở trên) rồi render lại sạch:
mọi số về 0. Bài học: flat tương đương phải lấy từ dump flatten, không
tính tay.

### §1.3 Spec 1 lá audio (cho §3.1)

`nested240s` (D=6 s): N [0,6) in=0, 1 lá audio toneA [0,6) + đỏ [0,3) /
xanh [3,6). Kết quả: duration 6/6; RMS S1 [0,5, 2,5) + S2 [3,5, 5,5)
Δ = **0,0000 dB** cả hai kênh; MP4 md5 `999499c0154fc02b583be527d308e49e`
cả hai; audio MD5 `38b62df9373ae9903e03a75ae5daedb0` cả hai; PSNR inf.

## §2. Ducking remap `voiceTrackId` vào project con (ĐẠT)

### §2.1 Vấn đề (pre-fix, đo thật)

Spec `duck240` (D=4 s): nhạc tone-stereo [0,4) ngoài + giọng tone880
[1,3) trong subSpec của N [0,4), `ducking.voiceTrackId = "v"`. Pre-fix:
render log `⚠️ ducking: track giọng "v" không phải track audio
(kind="video") → bỏ qua ducking, render mix cũ` — id "v" trúng track
video NGOÀI (track đen `v`) nên ducking không bao giờ tới được track
giọng trong subSpec. Đo: duck-on == duck-off **chính xác** (M0 [0,2,
0,8) Δ 0,0000; M1 [1,5, 2,5) Δ 0,0000) — ducking hoàn toàn không kích
hoạt. Đây là case xấu nhất (shadow id), không phải chỉ "không tìm thấy".

### §2.2 Implement — `server/render/src/nested.js`

`flattenInner` nay trả thêm `origins`: Map id track phẳng → tập id track
GỐC mà nó sinh ra (id trong subSpec + nguồn gốc tầng sâu hơn; track
phẳng giữ id thì nguồn gốc là chính nó; track mới `<nested>__<sub>`
mang nguồn gốc của subTrack). `flattenSpecForRender` remap sau khi
phẳng, với quy tắc ghi rõ (không đổi hành vi spec phẳng cũ):
- chỉ remap khi `ducking.enabled === true`;
- track phẳng trùng id mà là audio → GIỮ NGUYÊN (outer thắng);
- ngược lại (không có track trùng id, hoặc trùng id nhưng không phải
  audio) → tìm track phẳng có nguồn gốc chứa id đó: đúng 1 → remap +
  warning; nhiều → throw mơ hồ; 0 → giữ nguyên, render.js cảnh báo như cũ.
Header comment + `NESTED_RENDER_LIMITS.md` đã cập nhật theo (mục "ĐÃ hỗ
trợ" + bỏ 2 bullet "chưa đo").

### §2.3 Test — `server/render/src/test_nested_duck240.js` (17/17 PASS)

D1 remap cơ bản `"v" → "N__v"` + warning; D2 shadow video `"v"` →
remap `"N__v"` (case duck240); D3 outer audio `"v"` → giữ nguyên, không
warning; D4 mơ hồ 2 ứng viên → throw; D5 `"nope"` giữ nguyên, không
throw; D6 disabled giữ nguyên; D7 không có ducking → không crash, không
tự sinh; D8 lồng 2 cấp `"v" → "N1__N2__v"` (dạng `"N2__v"` cũng khớp);
D9 spec phẳng giữ nguyên `"b"`, không thêm track; D10 giọng bị cửa sổ
cắt hết → không có track `N__v`, giữ nguyên `"v"`. **D2 từng bắt 1 bug
thật khi viết test:** bản remap đầu tính cả track trùng id trực tiếp
(video `"v"`) làm ứng viên nên throw mơ hồ sai — đã sửa (loại track
trùng id khỏi ứng viên) trước khi test xanh.

### §2.4 Đo MP4 thật post-fix

Log render: `⚠️ nested: ducking.voiceTrackId "v" trỏ vào track trong
project con → remap thành "N__v"` + `nested: 1 clip lồng nhau → 3 clip
phẳng, 1 track mới`; không còn cảnh báo "không phải track audio".

| Cửa sổ | duck-on L/R | duck-off L/R | ΔL / ΔR |
|---|---|---|---|
| M0 [0,2, 0,8) nhạc-only | −33,118 / −33,142 | −33,118 / −33,142 | 0,0000 / 0,0000 |
| M1 [1,5, 2,5) giọng+nhạc | −31,328 / −31,331 | −30,103 / −30,103 | **−1,2249 / −1,2272** |

**Đính chính tiêu chí (ghi rõ, không giấu):** tiêu chí ghi trước "M1
giảm ≥ 2,0 dB" KHÔNG đạt (đo −1,22 dB) — nhưng tiêu chí đó tính sai:
nhạc −27,09 dBFS chỉ cao hơn threshold −31 có 3,91 dB nên với ratio 4
mức nén tối đa trên nhạc là 3,91×(1−1/4) = 2,93 dB; mix giọng −27,09 +
nhạc −30,02 qua amix /2 cho −31,33 — **đo −31,328/−31,331, khớp lý
thuyết tới 0,005 dB**. Ducking kích hoạt đúng số học; tiêu chí ≥2,0 dB
đặt ra từ giả định sai (tưởng duck 12 dB áp trọn). Verdict B: **ĐẠT**
— bằng chứng là pre-fix Δ = 0,0000 chính xác + post-fix Δ khớp lý
thuyết + warning remap trong log. M0 Δ = 0 chứng minh ducking không
chạm nhạc khi giọng vắng.

## §3. Parity preview↔render cho audio lồng nhau

### §3.1 Một lá audio — ĐẠT (0,0175 dB)

Spec `nested240s` (§1.3): `buildPreviewSpec` (chính code preview của
app) cho đúng 1 lá audio toneA [0,6) in 0 — khớp flatten render. Đo
bằng AudioEngine thật trong Chromium (vite preview 5195 + media 5196;
5193/5194 đang dùng bởi P2-240 — không đụng; gain đặt trước play +
chờ 150 ms theo phương pháp confirm P1-237; warm-up throwaway trước):

| Cửa sổ | Preview L/R (n mẫu) | Render L/R | ΔL / ΔR (dB) |
|---|---|---|---|
| S1 [0,5, 2,5) | −21,074 / −21,074 (n=122) | −21,092 / −21,081 | +0,0175 / +0,0068 |
| S2 [3,5, 5,5) | −21,075 / −21,075 (n=121) | −21,071 / −21,077 | −0,0041 / +0,0018 |

**Max |Δ| = 0,0175 dB ≤ 0,1 dB → ĐẠT.** Preview phát đúng tiếng của
nested clip (flatten preview → engine), khớp render thật.

### §3.2 Nhiều lá audio — KHÔNG ĐẠT (4,72 dB), nguyên nhân là 2 bug render có sẵn

Spec `nested240` (§1.1), đo cùng phương pháp (2 element, toneB bắt
đầu ở timeline 2,5):

| Cửa sổ | Preview L/R | Render L/R | ΔL / ΔR (dB) |
|---|---|---|---|
| W1 [1,2, 2,3) | −21,074 / −21,074 | −25,784 / −25,793 | +4,7100 / +4,7194 |
| W2 [2,7, 4,3) | −19,326 / −19,323 | −22,733 / −22,758 | +3,4072 / +3,4353 |
| W3 [4,7, 6,3) | −21,075 / −21,075 | −23,973 / −23,975 | +2,8978 / +2,8994 |

**Max |Δ| = 4,7194 dB → KHÔNG ĐẠT** theo tiêu chí ≤ 0,1 dB. Preview
đúng mức nguồn (toneA −21,07; toneA+toneB −19,31); render lệch theo
mẫu có hệ thống. **Control chứng minh không phải lỗi nested:** render
phẳng tương đương cho wav byte-identical với render nested (§1.2) nên
Δ preview↔render phẳng cũng y hệt 4,72 dB — bug nằm ở render worker,
ảnh hưởng mọi spec phẳng có audio bắt đầu sau 0 s, không riêng nested.

### §3.3 Hai bug render có sẵn (chứng minh bằng repro tối thiểu)

**Bug R-240-1 — `atrim` reset timestamp, audio phát sớm đúng
`min(start)`** (`render.js:1432, 1460, 1464, 1477`: `apad=whole_dur=D,
atrim=0:D` ở khâu mix cuối + nhánh ducking). Repro: 1 clip toneA
[1,6,5) in 0,5, render thật → audio nằm ở **[0,5,5)** thay vì [1,6,5)
(lưới 0,25 s: −21,1 từ ô đầu tiên, câm từ 5,5 s). Cô lập bằng chuỗi
filter FFmpeg trên cùng file nguồn:
- `atrim+asetpts+adelay=1000` (không amix/apad/atrim): audio [1,6,5) ✓
- `+ amix inputs=1`: [1,6,5) ✓ (amix KHÔNG phải thủ phạm)
- `+ apad=whole_dur=8`: [1,6,5) ✓ (apad vô tội)
- `+ atrim=0:8`: **[0,5,5)** ✗ — `atrim` reset timestamp về 0, nuốt
  đúng 1 s offset. Hệ quả: mọi project có audio bắt đầu sau 0 s đều bị
  lệch A/V đúng `min(start)` của các clip audio (video vẫn đúng giờ —
  frame nested240 khớp màu đúng t). Ducking cũng dính theo từng nhánh
  (nhánh nhạc/giọng atrim riêng trước khi mix cuối).

**Bug R-240-2 — `amix` normalize mặc định chia theo số input đang mở**
(`render.js:1431, 1463, 1476`: `amix=...:dropout_transition=0`, không
truyền `normalize` → mặc định 1). Repro: flat240 cũ (toneA [1,7) +
toneB [3,5)): toneA đo được −27,09 khi toneB chưa bắt đầu (mở nhưng
câm — vẫn tính vào mẫu số), −25,33 khi cả hai cùng phát, −21,07 sau
khi toneB EOF — đúng hệ số /2 khi 2 input mở, /1 khi còn 1. Tức mức
mix RENDER phụ thuộc vào số input đang mở theo thời gian, trong khi
preview (Web Audio GainNode) cộng thật không chia — export lúc nào
cũng êm hơn preview đúng 6,02 dB mỗi khi có input thứ hai đang mở.
(Phát hiện này cũng giải thích số học ducking §2.4: mix duck-off M1
−30,10 thay vì −24,08 lý thuyết.)

**Hướng sửa đề xuất (CHƯA LÀM trong đợt này — xem §3.4):** thay
`,atrim=0:${D}` bằng `,aselect='lte(t,${D})'` (cắt đuôi mà giữ nguyên
PTS đầu) ở 4 vị trí + thêm `:normalize=0` vào 3 lệnh `amix` (cộng thật
như preview; chấp nhận tổng có thể vượt 0 dBFS như preview — cùng lập
luận với fix clamp P1-237). Cần 1 đợt riêng + đo lại toàn bộ baseline
audio (ducking, volkey, audiomix) vì mức + timing render sẽ đổi.

### §3.4 Vì sao KHÔNG sửa render.js trong đợt này

P2-240 đang render live bằng `render.js` (quan sát 21:31Z: process
`volkey240.mjs` + vite 5193 của họ đang chạy). Sửa `atrim`/`normalize`
lúc này đổi cả timing lẫn mức của mọi render giữa chừng — làm nhiễm
số đo của luồng khác. Đây là thay đổi hành vi toàn cục, cần parent
quyết + 1 đợt riêng. P1 chỉ sửa `nested.js` (chỉ ảnh hưởng spec CÓ
nested clip; spec phẳng không qua nhánh đó) và không đụng `render.js`.

## §4. Hồi quy (chạy thật)

| Test | Kết quả |
|---|---|
| `test_nested_duck240.js` (mới) | **17/17 PASS** |
| `test_nested_render.js` | **24/24 PASS** |
| `test_nested_r3.js` | **43/43 PASS** |
| `test_nested_e2e.js` | **28 pass, 0 fail** |
| `test_ducking.js` | **15 pass, 0 fail** |
| `packages/video-spec/src/nested.test.ts` | exit 0 |
| `apps/web/src/lib/nestedPreview.test.ts` | **46 passed** |
| `audioEngine237P1.test.ts` (clamp 0..2, đợt 237) | **8/8 PASS** |
| `audioEngine212P2.test.ts` | **22/22 PASS** |
| `npx tsc --noEmit` (apps/web) | **exit 0, 0 lỗi** |
| `npx vite build` | **exit 0, built 7,84 s** (bundle `index-ybuJUXAO.js` không đổi — sửa phía server) |

## §5. Vi phạm tự báo (F-240-P1-N)

- **F-240-P1-1 (W1):** render `flat240` (spec đã sửa) bắt đầu ~21:25:05Z
  khi gate SẠCH (DECODE vừa đóng 21:25:01Z), nhưng marker W1 xuất hiện
  GIỮA render (mtime 21:25) — render chạy lấn vào đầu cửa W1. Script
  đã phát hiện (`CỬA MỞ GIỮA RENDER`), báo status 3 GATE-BLOCKED và
  KHÔNG giải mã wav; tuy nhiên `render.js` đã ghi xong `flat240.mp4`
  (spec đã sửa) trước khi script kiểm gate sau — file MP4 nằm trong cửa
  W1. Nội dung file sau đó được chứng minh đúng (PSNR inf vs nested240,
  byte-identical) và đã render lại SẠCH lúc 21:29:30Z sau khi W1 đóng
  rồi mới đo RMS; nhưng bản thân việc render lấn cửa là vi phạm, tự
  báo đầy đủ. Nguyên nhân: kiểm gate 1 lần trước khi render, không
  kiểm lại trong lúc render chạy (render ~3 s, cửa mở đúng lúc đó).
- **Không vi phạm khác.** 2 lần gate-blocked sạch (flat240 20:51Z trong
  cửa DECODE; JSON đo 21:25:10Z bị guard từ chối ghi — in ra stdout
  thay cho ghi file, đúng thiết kế bài học F-237-P1-2). Mọi lần ghi/
  chạy sau đó đều kiểm gate sát từng lệnh; script render/preview đều có
  `gateClear()` đầu + `saveJsonGuarded` cuối. Marker: DECODE lên
  20:48Z, xuống 21:25:01Z; W1 lên/xuống 21:25–21:29:05Z (đợt này).

## §6. Ghi chú + giới hạn còn lại

- **Nền đổi giữa đợt:** GAP md5 `dec055a5` lúc 20:40:59Z → `74420718`
  lúc 21:41:41Z (mtime 20:44Z — cập nhật bàn giao đợt 240, §3062–3077
  trong GAP); §-1 (cơ sở chọn chủ đề) không đổi; agg-237 md5
  `53e243bd` kiểm lại TRƯỚC khi làm việc và TRƯỚC khi nộp cờ — không
  đổi. P1 không sửa aggregate / GAP / MEMORY.md / build-loop-log.
- **Reboot giữa đợt (điều phối báo, P1 kiểm trực tiếp):** VM reboot lúc
  21:34:33Z, #191→#192, KHÔNG lên kế hoạch, lần thứ 11 liên tiếp; #191
  sống 4.134 s (btime #191 1796502339 → btime #192 1796506473, chênh
  đúng 4.134 s); boot #192: btime 1796506473, boot_id
  `1dfd773f-9817-4575-93ec-6f84d5c759b1` (kiểm bằng /proc/stat +
  /proc/sys/kernel/random/boot_id lúc 21:44:57Z). Ranh giới: chạy trên
  #191 — render nested240/flat240/duck240 (pre + post-fix), preview240
  nhiều lá, unit duck 17/17; chạy trên #192 — test cô lập chuỗi filter
  (chainA/B, V1–V4), render240s/preview240s, toàn bộ hồi quy §4, LIMITS
  này, .done, paths. Không mất gì do reboot: kiểm lại trên #192 —
  test duck 17/17 PASS lại lúc 21:45:08Z, md5 nested240/flat240.mp4
  vẫn `999ed6e8…` byte-identical, agg-237 md5 `53e243bd` không đổi, mọi
  results JSON còn đủ. 6 file log stdout cũ trong /tmp bị mất LÀ DO
  reboot xóa /tmp (trước đó P1 ghi nhầm là "/tmp tự dọn" trong báo cáo
  nộp cờ — đính chính tại đây); mọi con số đã nằm trong results JSON +
  LIMITS này.
- **Không số E mới** — công việc đợt này là implement + đo xác minh.
- **Chưa làm trong phase 1 (nợ mở):** (a) drill-in timeline — mở nested
  clip để sửa trực tiếp trên timeline (hiện chỉ có panel "Xem bên
  trong" + sửa clip con qua `updateNestedInnerClip` từ các đợt trước);
  (b) hit-test kéo chữ trong nested vẫn đọc spec gốc (NESTED_PREVIEW
  §3.8, chưa sửa); (c) mask keyframes/motion track sau flatten cắt
  trái vẫn tính theo thời gian cục bộ (NESTED_PREVIEW §3.7); (d) fix 2
  bug render §3.3 — cần đợt riêng + quyết parent (§3.4); (e) adjustment
  layer scope `tracks` render chưa nhận (U5 pending, phía render).
- **Phát hiện phụ — flat viết tay phải lấy từ dump flatten:** xem §1.2.
- `psnrBetween` trong `measure240.mjs` không parse được `average:inf`
  (regex chỉ nhận số) nên PSNR inf phải đọc trực tiếp từ log ffmpeg —
  đã ghi đúng số (inf) trong LIMITS này; script đo sau nên sửa regex
  nhận `inf`.

## §7. File đổi + batch stage

**File repo đổi (stage, 1 batch):**

| File | Đổi |
|---|---|
| `server/render/src/nested.js` | Origins track + remap `ducking.voiceTrackId` (§2.2) + cập nhật header comment |
| `server/render/src/test_nested_duck240.js` | MỚI — 17 check flatten (D1–D10) |
| `server/render/src/NESTED_RENDER_LIMITS.md` | Cập nhật: ducking remap + audio MP4 đã đo (§1/§2) |
| `docs/PHASE9_ROUND240_P1_LIMITS.md` | MỚI — file này |

Batch: **1 batch / 4 entry / 4 đường dẫn / 2 file mới**. `.done`:
`docs/PHASE9_ROUND240_P1_LIMITS.md.done` (0 byte, cờ — không tính vào
paths theo mẫu P1-236/237). KHÔNG PUSH (chờ user).

**Scratch (không stage — bằng chứng trong hidden_files/round240-p1/):**
`scratch/specs240.mjs`, `specs240s.mjs`, `measure240.mjs`,
`rms240.py`, `render240.mjs`, `render240-duck.mjs`,
`render240-flat.mjs`, `measure240-ab.mjs`, `render240s.mjs`,
`preview240.mjs`, `preview240s.mjs`, `render240-results.json` /
`render240-duck-results.json` / `render240-flat-results.json` /
`measure240-ab-results.json` / `render240s-results.json` /
`preview240-results.json` / `preview240s-results.json`,
`nested240.spec.json` / `flat240.spec.json` / `duck240.spec.json` /
`duck240off.spec.json` / `nested240s.spec.json` / `flat240s.spec.json`,
`media/` (toneA-6s/toneB-2s/red-6s/blue-6s tự sinh + tone-stereo/
tone880/black-8s/black.mp4 copy từ round237-p1),
`out/` (mp4/wav render thật). Chạy lại:
`node scratch/render240.mjs` (4 spec + đo A/B),
`node scratch/measure240-ab.mjs` (RMS + PSNR + màu frame),
`node --experimental-strip-types scratch/preview240.mjs` /
`preview240s.mjs` (browser, cần vite + media server tự mở, port
5195/5196), `node server/render/src/test_nested_duck240.js`.
