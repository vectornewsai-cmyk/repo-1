# PHASE9 — Đợt 212 — P1: Audio Mixer phía RENDER (pan + kiểm chứng volume)

- **Luồng:** P1 — Editing Core / Audio Mixer, phía render (đợt thứ 22 theo hướng mới, lệnh user 15:03 25/11).
- **Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN.** Pan render triển khai đúng spec P2 (cộng-kẹp + equal-power, đo thật khớp dự đoán ≤ 0,05 dB); volume/keyframes/trackVolume/mute kiểm chứng đủ, render áp đúng hết. **NHƯNG parity preview↔render CHƯA ĐẠT ở pan ≠ 0** — render (balance, hệ số hằng, không trộn chéo) khác luật StereoPannerNode thật của preview (mono −3,01 dB; stereo trộn chéo, lệch tới 5,48 dB) — xem §4. Cần parent quyết hướng: giữ luật balance (ghi nhận là khác biệt có chủ ý) hay bắt render khớp Web Audio đúng từng công thức. P1 KHÔNG tự đổi luật pan sau khi đo (vượt brief + chạm hành vi đã đo).
- **Boot:** đo trên boot `98051e73` (btime 1795926387 = **04:26:27Z** 29/11) — **BOOT #147 (ứng viên, chưa survey)** theo brief mở đợt; /proc/stat lúc chốt LIMITS vẫn btime 1795926387.
- **⚠️ NGUỒN QUYẾT — HOLD (theo brief mở đợt, P1 không phán):** aggregate-211 `docs/PHASE9_ROUND211_LIMITS.md` (100.686 B, md5 `0b7a072c…`) được brief ghi là nguồn quyết duy nhất; **§14.2-211 ĐANG TRỐNG — parent chưa phán, NGUỒN GỐC CHƯA NGÃ NGŨ**; số T10-211 là TẠM (đợt 211 = 13/22/22/20; chờ push 204–211 = 104/253/230/217); (q) có HAI ứng viên A 194 / B 201 — LIMITS này KHÔNG khẳng định chuỗi nào, chỉ dùng ngôn ngữ HOLD trung lập. P1 không chạm aggregate/GAP/MEMORY.md, không khôi phục gì.
- **ĐÍNH CHÍNH NGUỒN GỐC (P1 cập nhật 06:26Z sau cập nhật điều phối — kiểm chứng độc lập trên đĩa):** §14.2-211 **ĐÃ NGÃ NGŨ LÀ QUYẾT THẬT CỦA PARENT** — aggregate trên đĩa lúc kiểm: **118.084 B, md5 `47aacbae…` (đầy đủ `47aacbaea95df6a98876583fadffb0c5`), mtime 06:07Z**; log xác minh của điều phối `hidden_files/round212-verify211/uu211-runs-by-coordinator.log` (4.140 B, 06:22Z) ghi điều phối tự chạy lại `/tmp/uu211-count.py` + `/tmp/uu211-xcheck.sh` — cả hai khớp T10-211 từng số, bản nháp `my142-211.md` khớp §14.2 từng dòng. **Chuỗi B là THẬT, chuỗi A là GIẢ; parent-211 = 203; tổng điền sẵn GIỮ 23; đợt sạch = 13 (thêm 211).** Nguồn quyết đợt 212 nay là bản 47aacbae. Các quyết liên quan P1 không đổi: (d1) gap 2,73 dB không đổi; nợ đuôi 24/243 khung GIỮ sang 212. (Lưu ý nhãn giờ: cập nhật điều phối tiêu đề ghi 06:35Z nhưng P1 nhận trong phiên lúc 06:25Z và log xác minh ghi 06:22Z — P1 ghi đúng giờ đĩa đã kiểm, không sửa giờ tiêu đề.)

## 0. Spec pan của P2 — P1 đọc đúng spec P2, không tự định nghĩa

- P2-212 ĐÃ định nghĩa xong `pan` TRƯỚC khi P1 cần tới (P1 kiểm lúc 06:06Z): `packages/video-spec/src/audio.ts` — `effectivePan(clipPan, trackPan) = clamp(clipPan + trackPan, -1, +1)` (**CỘNG rồi kẹp**, không override, không nhân) + `clampPan` + `validatePan`; `packages/video-spec/src/index.ts` — `Track.pan`, `AudioClip.pan`, `VideoClip.pan` (tiếng kế thừa). Preview: `StereoPannerNode` + bus per-track trong `audioEngine.ts`/`preview.tsx` (P2 đã nối).
- **Sự cố quy trình (P1 tự báo, đã sửa xong trong phiên):** lúc đầu P1 chưa thấy spec P2 (file `index.ts` chưa được đọc hết) nên đã thêm MỘT `Track.pan` trùng với ngữ nghĩa override ("clip thắng track") — phát hiện trùng lặp khi đọc tiếp file (4× `pan?: number`), **đã xóa ngay khối của mình trong cùng phiên**; file cuối còn đúng 3 field pan của P2, không còn chữ "Đợt 212 P1" nào trong `index.ts` (grep 06:23Z = 0 kết quả) — vì vậy `index.ts` KHÔNG có trong batch stage (net change = 0). Ngữ nghĩa render cuối cùng là **cộng-kẹp theo `effectivePan`**, khớp P2.
- **Đính chính ghi chú của P2 trong `audio.ts` (P1 đo được, parent/P2 lưu ý):** ghi chú viết "pan law FFmpeg `pan` là linear, KHÔNG equal-power như StereoPanner, chênh nhỏ ở vị trí giữa" — **SAI ở hai điểm**: (1) filter `pan` của FFmpeg KHÔNG có luật pan riêng — nó chỉ áp hệ số được cho; P1 truyền đúng hệ số equal-power nên đầu ra tuân đúng luật equal-power (đo §3: LR −7,66 dB tại ±0,5 khớp dự đoán từng 0,01 dB); (2) chênh KHÔNG ở vị trí giữa — tại pan = 0 render và preview KHỚP nhau cả mono lẫn stereo (Δ ≈ 0,00 dB, xem §4); chênh thật nằm ở **pan ≠ 0** và là **cấu trúc** (trộn chéo / upmix), tới 5,48 dB. Ghi chú này nên được P2 sửa theo số đo §4.

## 1. Kiểm chứng render áp dụng gì cho audio — ĐO THẬT trước khi sửa code

- Phương pháp: render thật qua `server/render/src/render.js` (spec video đen 320×240 4 s + 1 track audio), giải mã ra wav stereo 48 kHz, đo RMS từng kênh bằng script mới `measure212.py` (numpy-free, đọc PCM trực tiếp). Nguồn tone stereo tự tạo: L = sine 440 Hz, R = sine 660 Hz, biên độ bằng nhau, RMS nguồn **−27,09 dBFS/kênh** (đo trực tiếp file nguồn). Nguồn giọng thật: `maianh.wav` mono 8,88 s (RMS 0–4 s = −19,10 dBFS). Render baseline chạy TRƯỚC mọi sửa code (06:05Z), render pan chạy SAU (06:12Z).
- Kết quả baseline (trước sửa code):

| spec | ý nghĩa | đo L / R (dBFS) | kết luận |
|---|---|---|---|
| S0 | volume 1 / track 1 | −27,11 / −27,13 | gốc: render = nguồn −0,02 dB (AAC) |
| S1 | clip volume 0,5 | −33,13 / −33,15 | **CÓ: Δ −6,02 dB đúng lý thuyết** |
| S2 | trackVolume 0,5 | −33,13 / −33,15 | **CÓ: Δ −6,02 dB đúng lý thuyết** |
| S3 | volumeKeyframes 1→0,25 | cửa sổ −27,9 / −29,9 / −32,4 / −36,1 | **CÓ: khớp tích phân ramp tuyến tính trong 0,2 dB** (dự đoán −27,95 … −36,28) |
| S4 | track muted | 0 tuyệt đối cả 2 kênh | **CÓ: câm hoàn toàn** |
| S5 | clip volume 0 | 0 tuyệt đối cả 2 kênh | **CÓ: câm hoàn toàn** |
| S6 | clip pan +1 (trước sửa) | −27,11 / −27,13 = S0 | **THIẾU: field `pan` bị bỏ qua hoàn toàn** |
| S7 | video inherit, volume 0,5 | −33,14 / −33,13 | **CÓ: audio kế thừa áp clip volume, Δ −6,03 dB** |

- Kết luận §1: render ĐÃ áp đúng clip volume, volumeKeyframes, trackVolume, track muted, clip volume 0, và volume của audio kế thừa video. **Chỉ thiếu pan** (S6 = S0 từng số trước sửa code). Không có mục nào render áp sai.

## 2. Triển khai pan phía render

- **Luật (theo spec P2):** `effectivePan = clamp(clip.pan + track.pan, -1, +1)`; hệ số equal-power `gL = cos((p+1)·π/4)`, `gR = sin((p+1)·π/4)` — cùng công thức StereoPannerNode cho đầu vào mono. Áp SAU gain (volume/keyframes/fade) và TRƯỚC `adelay`. Filter FFmpeg: `pan=stereo|c0={gL}*c0|c1={gR}*c1` — hệ số hằng, **không trộn chéo kênh**.
- **pan = 0 → KHÔNG thêm filter** (`buildPanFilter` trả null): tại 0 hệ số vẫn là 0,7071/kênh, thêm filter sẽ mất −3 dB vô cớ. Nhờ vậy spec không dùng pan có filtergraph **y hệt cũ** (unit test assert không có `pan=stereo`; render S0 sau sửa đo lại −27,11/−27,13 = baseline).
- **File đổi:**
  - `server/render/src/audiomix.js` (+~60 dòng): `panGains(pan)`, `buildPanFilter(clipPan, trackPan)` (cộng-kẹp, kẹp ngoài khoảng về biên, null khi |p| ≤ 1e-9) + self-test.
  - `server/render/src/render.js`: `buildAudioChain` thêm tham số `trackPan` (mặc định 0); cả hai điểm gọi (audio track + video inherit) truyền `track.pan ?? 0`; pan filter chèn sau gain, trước adelay.
  - `server/render/src/validate.js`: `track.pan` và `clip.pan` (audio + video) phải là số trong [−1, 1] — mirror `validatePan` của P2 (báo lỗi rõ, render fail-fast).
  - `server/render/src/test_audiomix_pan_212.js` (mới): unit test 28 assert (xem §6).
  - KHÔNG sửa `apps/web/src/*` (đất của P2); KHÔNG sửa `index.ts` (net 0, xem §0).

## 3. Đo pan render thật — khớp dự đoán equal-power

- Cùng tone stereo (§1). Dự đoán từ hệ số equal-power; sai số cho phép AAC ≈ 0,1 dB.

| spec | pan hiệu dụng | đo L / R (dBFS) | LR đo (dB) | LR dự đoán | verdict |
|---|---|---|---|---|---|
| p-1 | clip −1 | −27,11 / 0 tuyệt đối | — | −∞ | ✓ trái hẳn, kênh phải 0 tuyệt đối |
| p+1 | clip +1 | 0 tuyệt đối / −27,12 | — | +∞ | ✓ phải hẳn, kênh trái 0 tuyệt đối |
| p-05 | clip −0,5 | −27,82 / −35,48 | −7,66 | −7,66 | ✓ Δ ≤ 0,05 dB |
| p+05 | clip +0,5 | −35,48 / −27,78 | +7,70 | +7,66 | ✓ Δ 0,04 dB |
| pt-05 | track −0,5 | −27,82 / −35,48 | −7,66 | −7,66 | ✓ = p-05 từng số |
| pc | clip +0,5 + track −1 → −0,5 | −27,82 / −35,48 | −7,66 | −7,66 | ✓ cộng-kẹp đúng |
| pc2 | clip +0,5 + track +0,5 → +1 | 0 / −27,12 | — | +∞ | ✓ cộng-kẹp đúng |
| p0 | clip 0 tường minh | −27,11 / −27,13 | −0,02 | −0,02 | ✓ = S0 (không thêm filter) |
| pk | pan −0,5 + keyframes 1→0,25 | LR −7,62; cửa sổ ramp −28,6 → −36,7 | −7,62 | −7,66 | ✓ gain × pan tương tác đúng |
| s7p | video inherit pan −0,5 + vol 0,5 | −33,84 / −41,56 | −7,72 | −7,66 | ✓ Δ 0,06 dB |
| s6 (chạy lại) | clip pan +1 | 0 / −27,12 | — | +∞ | ✓ trước sửa = S0, sau sửa = p+1 |

- Tổng công suất: `gL² + gR² = 1` tại mọi pan đo (−1 / −0,75 / −0,25 / 0 / 0,3 / 0,8 / +1 — assert trong unit test). **Pan chưa có keyframe** (pan tĩnh theo clip — ghi rõ là giới hạn, không phải thiếu sót đo).

## 4. Parity render-vs-preview cho volume/pan — SỐ ĐO ĐẦY ĐỦ, CÓ GAP THẬT

- **Phương pháp (trung thực về giới hạn):** preview KHÔNG được capture trực tiếp bằng trình duyệt — VM này không có Chrome/Chromium (P1 kiểm 06:14Z: không binary nào trong /usr/bin; thư mục headed-voice đợt 192 không còn). Thay vào đó P1 đối chiếu render đo thật với **luật preview thật**: (a) `computeClipGain` trong `audioEngine.ts` (code preview thật, import trực tiếp bằng node type-stripping, lấy mẫu gain mỗi 5 ms, tích phân RMS từng cửa sổ 1 s); (b) `effectivePan` trong `video-spec/audio.ts` (code thật); (c) **công thức StereoPannerNode trong spec W3C** — mono→stereo và stereo→stereo là HAI công thức khác nhau (tra cứu 06:15Z: spec W3C + mã nguồn Firefox `GainMonoToStereo` / `GainStereoToStereo` + bài phân tích media-codings). Mô hình render dự đoán (upmix + gain + pan) khớp số đo thật với worst **0,21 dB** (xem `parity212.txt`) — mô hình đã đúng, nên gap dưới đây là gap thật giữa hai luật, không phải sai số đo.
- **Công thức preview (để đối chiếu):** mono→stereo: `outL = in·cos((p+1)π/4)`, `outR = in·sin((p+1)π/4)`. Stereo→stereo (CÓ trộn chéo): p ≤ 0: `outL = inL + gL·inR`, `outR = gR·inR` với `x = p+1`; p > 0: `outL = gL·inL`, `outR = inR + gR·inL` với `x = p`; `gL = cos(0,5πx)`, `gR = sin(0,5πx)`. Tại p = 0 cả hai đều no-op.
- **Volume — PARITY ĐẠT:** render − dự đoán preview: |Δ| ≤ **0,05 dB** với volume tĩnh / trackVolume / inherit (S0/S1/S2/S7/p0/m0); keyframes ≤ **0,19 dB** (S3, do `eval=frame` + AAC + lấy mẫu 5 ms — trong sai số). Mute: cả hai đường đều câm tuyệt đối.
- **Pan — PARITY CHƯA ĐẠT (gap thật, render − preview):**

| trường hợp | gap L / R (dB) | nguyên nhân (đã xác minh bằng đo) |
|---|---|---|
| mono, pan = 0 (m0) | −0,02 / −0,02 | ✓ KHỚP — upmix FFmpeg −3,01 dB trùng đúng mức chia mono→stereo của preview |
| mono, pan ≠ 0 (m-05, m+1) | **−3,01 cả hai kênh** (LR khớp) | render nhân ĐÔI 0,7071: upmix mono→stereo −3,01 dB (aresample/aformat — đo riêng: mono→stereo thuần = −22,11 vs nguồn −19,10) RỒI mới nhân hệ số pan; preview chỉ nhân hệ số pan một lần |
| stereo, pan = 0 | −0,01 / −0,02 | ✓ KHỚP — cả hai đều no-op |
| stereo, pan ±1 (p-1/p+1) | kênh giữ **−3,01**; kênh kia câm cả hai | preview GỘP cả hai kênh sang một bên (outL = inL + inR, to hơn 3,01 dB); render chỉ giữ kênh của mình |
| stereo, pan ±0,5 | L **−2,49**, R **−5,38** (tại −0,5; đối xứng tại +0,5) | preview TRỘN CHÉO (outL = inL + 0,7071·inR); render KHÔNG trộn (LR render −7,66 vs preview −4,77 — lệch ảnh stereo 2,89 dB) |

- **Đề xuất parent quyết (P1 không tự làm):** (1) **Giữ luật balance** (render hiện tại): đúng chuẩn DAW/mixer, đúng spec P2 ("cùng hệ số hiệu dụng"), gap trên ghi nhận là khác biệt có chủ ý — preview sẽ nghe khác render khi pan ≠ 0, cần ghi vào LIMITS mixer; (2) **Khớp Web Audio đúng từng công thức:** render cần thêm số hạng trộn chéo cho stereo (`c0 = c0 + g·c1` …) + bù +3,01 dB cho mono khi pan ≠ 0 (biết số kênh nguồn qua mediaProbes) — làm ở đợt sau, không làm vội trong đợt này vì đổi cả mức tuyệt đối của clip mono. Hướng (1) là mặc định P1 đề xuất giữ (ít rủi ro nhất); hướng (2) chỉ làm khi parent chốt "nghe đúng những gì sẽ xuất" là luật cứng cho pan.

## 5. Nợ đứng P1 — gap voicefx 2,73 dB + nợ đuôi 24/243 khung

- **Gap voicefx: KHÔNG ĐỔI — 2,73 dB (maianh) / 0,84 dB (pooled).** Đo lại bằng đúng script đợt 211 đổi tag 212 (`render212core.mjs` / `render212worklet.mjs` / `frames212.mjs`, 243 khung y hệt): coreShip212 dH3 med maianh **−0,35** / pooled **−0,64**; worklet212 maianh **2,38** / pooled **0,20**; gap maianh **2,729249441224084** / pooled **0,8432726227599896** — **float == float với đợt 211** (xcheck212.py: gap == True cả hai; **0 field diff** trên 243 khung × 2 đường × 12 trường; pooled/byClip == False chỉ vì chuỗi tag đổi tên 211→212). WAV bit-identical: ship212 = ship205 cả 3 clip (md5 `15461234…` / `9caa2306…` / `240efb77…`); worklet212 = ship204 cả 3 clip (`cb320fed…` / `4383dfca…` / `f4fdaa6f…`). Cả hai đường vẫn DƯỚI bar 3 → **KHÔNG xử lý, không ép bằng nhau** (đúng quyết (d1)-210/211).
- **Nợ đuôi dưới: VẪN 24/243 khung render dH3 < −10** (haidang 7 / maianh 6 / quangson 11 — y hệt 211; dH3 > 10: 35/243). **GIỮ sang 213, KHÔNG kẹp depth** — P4-210 đã phán N2a là artefact sim-pitch, không liên quan nợ đuôi; P4-212 chưa đóng lúc viết LIMITS này, P1 không tự đổi quyết khi chưa có bằng chứng artefact thật mới.
- `frames212.json` 307.117 B, md5 `cb537ecb6c722a86e79def79447022f2` (nằm trong `hidden_files/round212-p1/`, không stage — file đo, không phải file repo).

## 6. Test / build / hồi quy

- `test_audiomix_pan_212.js` (mới): **28/28 PASS** — panGains equal-power 5 điểm + `gL²+gR²=1` 7 điểm; buildPanFilter null tại 0 / cộng-kẹp / kẹp biên; dry-run filtergraph qua render.js thật (không pan → không có `pan=stereo`; pan +1 / track −0,5 / cộng-kẹp → đúng chuỗi hệ số); validate pan=2 và track.pan=−1,5 → render fail mã 1, lỗi nhắc `pan`.
- `test_ducking.js` (hồi quy chain audio): **15/15 PASS** — không regression ở mix/ducking sau khi sửa `buildAudioChain`.
- `node server/render/src/audiomix.js` self-test: PASS (đủ 8 dòng: gain expr, null pan 0, 4 chuỗi pan, loudnorm, dynaudnorm).
- `npx tsc --noEmit` (apps/web): **0 lỗi** (06:22Z). `check-video-spec-mirror.mjs`: **427 pass, 6 known, 0 fail**.
- Không chạy `vite build` đợt này (P1 không sửa code web; tsc đã bao phủ type của video-spec). P2-212 tự chịu trách nhiệm build bundle cho phần preview của mình.
- Code md5 lúc đo: `audiomix.js 77141c00`, `render.js 2970a2c3`, `validate.js 4a6666c9`, `test_audiomix_pan_212.js b161617f`, `video-spec/src/index.ts 4fbbcf07` (= bản P2, net 0 — xem §0).

## 7. Kỷ luật cửa sổ yên W1 — 0 vi phạm

- Kiểm cả hai đường (`~/workspace/repo-1/W1-ACTIVE` + `hidden_files/round212-t4/W1-ACTIVE`) trước MỌI lệnh nặng / ghi file: mở đầu, tạo media, render baseline, đo nguồn, kiểm audiomix, chạy unit test, render pan, chạy full measure, chạy parity, chạy frames212, chạy ducking/tsc/mirror, ghi LIMITS — **14 lần kiểm, mọi lần đều KHÔNG TỒN TẠI cả hai đường**. `hidden_files/round212-t4/windows.md` **CHƯA TỒN TẠI** suốt đợt (T4-212 chưa công bố cửa sổ) — P1 kiểm trực tiếp file W1-ACTIVE (tín hiệu gốc), không dựa vào windows.md. Không vi phạm tự báo. Boot đo #147 xuyên suốt (btime 1795926387 lúc mở và lúc chốt).
- Không nhận "THÔNG BÁO KHẨN TỪ PARENT" trực tiếp nào trong đợt này.

## 8. File đổi (stage)

- `docs/PHASE9_ROUND212_P1_LIMITS.md` — file này.
- `server/render/src/audiomix.js` — `panGains` + `buildPanFilter` + self-test.
- `server/render/src/render.js` — `buildAudioChain` nhận `trackPan`, chèn filter pan.
- `server/render/src/validate.js` — kiểm tra khoảng `pan` (track + clip audio/video).
- `server/render/src/test_audiomix_pan_212.js` — unit test mới (28 assert).
- Tổng batch P1: **5 entry / 5 đường dẫn / 2 file mới + 3 file sửa.** Không binary. Script đo + WAV đo nằm trong `hidden_files/round212-p1/` (không stage): `scratch/{measure212.py, measure212.mjs, parity212.mjs, render212core.mjs, render212worklet.mjs, frames212.mjs, xcheck212.py}`, `measure212-results.json`, `parity212.txt`, `frames212.json`, `ab212/*.wav`, `media/*`, `out/*.mp4|*.wav`.

## 9. Nợ / theo dõi / giao parent

- **Parent quyết:** hướng pan (1) giữ balance hay (2) khớp Web Audio đúng công thức (§4) — P1 đề xuất giữ (1) mặc định; nếu chọn (2) thì giao đợt sau (trộn chéo stereo + bù mono +3,01 dB).
- **Solo render CHƯA làm:** spec P2 (`effectiveTrackMuted` trong `audio.ts`) ghi solo áp "cả preview lẫn render — cùng mặt nạ với muted", nhưng render.js hiện chỉ lọc `!t.muted` (không đọc `track.solo`). Solo KHÔNG nằm trong brief P1-212 (chỉ pan + volume) nên P1 không tự thêm vào render.js để tránh đụng P2 — giao P2-212 xác nhận phạm vi hoặc đợt sau triển khai (cần quyết: solo có phải là việc render không, vì nó đổi mix của mọi track).
- **Preview capture trực tiếp (A/B bằng trình duyệt thật) vẫn mở:** VM không có Chrome; parity pan đợt này dựa trên công thức spec W3C + code preview thật — đủ để kết luận gap cấu trúc, nhưng một lần capture OfflineAudioContext trên Chrome thật (như headed-voice-check đợt 192) sẽ khóa số cuối cùng cho mono/stereo.
- **Ghi chú P2 trong `audio.ts`** về "FFmpeg pan linear / chênh nhỏ ở giữa" là SAI (§0) — P2 nên sửa theo số đo §3/§4.
- Gap voicefx 2,73 dB GIỮ NGUYÊN; nợ đuôi 24/243 GIỮ sang 213; P4-212 chưa đóng lúc viết LIMITS này — nếu P4-212 báo artefact thật về đuôi dH3 thì xử lý ở đợt sau.
- Keyframe pan: chưa hỗ trợ (pan tĩnh theo clip) — nếu user cần pan động thì là tính năng mới, không phải sửa lỗi.
