# PHASE9 — Đợt 213 — P1: Audio Mixer phía RENDER (solo + đo pan hai hướng)

- **Luồng:** P1 — Editing Core / Audio Mixer, phía render (đợt thứ 23 theo hướng mới, lệnh user 15:03 25/11).
- **Verdict đề xuất: CHẤP NHẬN.** Solo render triển khai đúng spec P2 (mặt nạ `effectiveTrackMuted`), đo thật 9/9 render + 11/11 dry-run; pan đo cả hai hướng làm bằng chứng xác nhận — quyết (d1) đã có: **(1) GIỮ balance**, render đã đúng chuẩn này, không cần sửa code pan thêm; volume/pan/keyframes hồi quy khớp đợt 212; gap voicefx 2,73 dB KHÔNG ĐỔI; nợ đuôi 24/243 GIỮ sang 214, KHÔNG kẹp depth. Không còn điều kiện chờ parent về hướng pan (HOLD đã giải 09:37Z, xem §10).
- **Boot đo:** **#149** (`353ef3b3-50bc-4ebf-bd56-a8efae128a25`, btime 1795941145 = **08:32:25Z** 29/11) — boot hiện tại theo brief; btime kiểm lại lúc chốt LIMITS vẫn 1795941145. #148 đã chết trước khi đợt mở.
- **NGUỒN QUYẾT — ĐÃ NGÃ NGŨ (cập nhật điều phối 09:37Z, xem §10):** aggregate-212 `docs/PHASE9_ROUND212_LIMITS.md` (**86.037 B, md5 `2c5e9a1e`**, mtime 09:04:35Z; T10-212 đóng bản gốc 70.669 B / `742eb32b` lúc 08:41:32Z) — **§14.2-212 ĐÃ ĐƯỢC PARENT PHÁN, điều phối xác minh độc lập trên đĩa** (đủ 24 bullet (a)–(r); parent đếm khớp T10-212 từng số, lần thứ 207 liên tiếp; **§14.2-212 SẠCH — lần sạch thứ 14; tổng điền sẵn GIỮ 23**). HOLD trên (d1) ĐÃ ĐƯỢC GIẢI. Quyết liên quan P1: **(d1) GIỮ balance** (luật balance equal-power là chuẩn DAW/mixer; render đã đúng chuẩn này — P1-213: solo render + pan theo balance); **(b) FULL PASS KHÔNG CÓ** (định nghĩa 5 chân đứng; live-check #31 KHÔNG ĐẠT); **(q) T10-212 trước 204 → sau 205; parent-212 trước 206 → sau 207.** P1 KHÔNG viết §14.2, KHÔNG mạo nhận parent, không chạm aggregate/GAP/MEMORY.md, không khôi phục gì. (Lúc brief mở đợt §14.2 còn TRỐNG — P1 đã làm theo brief + §14.1 đề xuất, đo cả hai hướng pan; nay quyết đã có, phần đo hai hướng trở thành bằng chứng xác nhận, xem §3.)
- **KIỂM VAI TRÒ:** brief khớp vai trò P1 (solo render + pan — §14.1 (d1)/(r)-212); không có dấu hiệu hoán đổi ID như tiền lệ đợt 212 (T4/T56).

## 0. Đổi boot + phạm vi

- Brief ghi "#148" ở §14.1(r) là hiện tại thì đọc thành **#149 hiện tại, #148 đã chết** (chết ~08:32:25Z, trước khi đợt 213 mở 08:35:51Z). Mọi số đo đợt này trên #149.
- Nhiệm vụ theo brief: (1) solo render; (2) đo pan cả hai hướng, KHÔNG commit; (3) nợ đuôi 24/243 giữ, KHÔNG kẹp depth; (4) gap 2,73 dB đo lại làm baseline.

## 1. Triển khai solo phía render

- **Ngữ nghĩa (mirror `effectiveTrackMuted`, `video-spec/audio.ts`, P2-212; y hệt `preview.tsx:5553`):** `anySolo = spec.tracks.some((t) => t.solo)` — tính trên TOÀN BỘ tracks; track bị câm hiệu dụng khi `muted`, hoặc có track khác solo mà track này không solo; track vừa solo vừa muted vẫn câm; nhiều solo = OR; không solo nào bật → mặt nạ = muted, y hệt cũ.
- **File đổi:**
  - `server/render/src/render.js`: thêm `anySolo` + `isTrackAudiblyMuted(t)` ngay trước khối ducking; hai vòng lọc audio (`kind === "audio"` và audio kế thừa của `kind === "video"`) dùng `!isTrackAudiblyMuted(t)` thay cho `!t.muted`; kiểm tra track giọng của ducking dùng `isTrackAudiblyMuted(vt)` (track giọng bị solo-mask → bỏ ducking, về mix cũ + cảnh báo rõ). Solo chỉ là công tắc NGHE — chỉ áp cho âm thanh; hình video vẫn render bình thường (vòng vẽ hình không đụng tới).
  - `server/render/src/validate.js`: thêm `"solo"` vào danh sách flag boolean bắt buộc của track (`muted/locked/hidden/solo` — solo không phải boolean → render fail-fast, lỗi nhắc `solo`); sửa comment pan ("clip.pan khai thì thắng" → CỘNG rồi kẹp theo `effectivePan` — comment cũ sai, xem §9).
  - `server/render/src/test_audiomix_solo_213.js` (mới): unit/dry-run test solo (xem §6).
  - KHÔNG sửa `apps/web/src/*` (đất của P2); KHÔNG sửa `packages/video-spec/*` (spec solo của P2 đã đủ); KHÔNG đổi luật pan (HOLD).

## 2. Đo solo thật — render + dry-run

- **Phương pháp:** render thật qua `render.js` (video đen 320×240 4 s + 2 track audio chồng nhau toàn thời gian, tần số khác nhau để tách trong mix): A = `tone-stereo.wav` (L 440 Hz / R 660 Hz), B = `tone880.wav` (L 880 Hz / R 1320 Hz, tự tạo bằng ffmpeg sine, biên độ 0,5). Đo bằng Goertzel (`measure213.py` — median qua các cửa sổ 1 s): hiện diện ≈ −24,1 dB (tone đơn) / −30,1 dB (mix 2 track — xem ghi chú mức bên dưới), vắng mặt ≤ −116 dB (leakage AAC), kênh câm tuyệt đối = null. Script `scratch/solo213.mjs`.
- **Phát hiện về media (ghi rõ để khỏi hiểu lầm):** audio trong `vid-audio.mp4` là **L 440 Hz / R 660 Hz — giống hệt tone-stereo.wav** (Goertzel: 440L −24,09 / 660R −24,11; 880/1320 ≤ −116,6). Vì vậy case video-solo đo bằng tần số chỉ chứng minh được "audio video CÒN + track B MẤT" — việc tách video-audio khỏi track A do test dry-run F/F2/G (graph) đảm nhiệm, xem §6.

| spec | ý nghĩa | đo Goertzel (dB) | verdict |
|---|---|---|---|
| s-base | không solo/mute | 440L −30,1 / 660R −30,1 / 880L −30,1 / 1320R −30,1 | ✓ PASS — cả hai có mặt |
| s-soloA | A solo | 440L −24,1 / 660R −24,1 / 880L −116,6 / 1320R −121,6 | ✓ PASS — chỉ A |
| s-soloB | B solo | 440L −116,9 / 660R −124,4 / 880L −24,1 / 1320R −24,1 | ✓ PASS — chỉ B |
| s-soloAB | cả hai solo (OR) | cả 4 vạch −30,1/−30,2 | ✓ PASS — cả hai có mặt |
| s-soloA-muteA | A solo + muted | im lặng tuyệt đối cả 2 kênh | ✓ PASS — solo không xóa muted |
| s-muteB | B muted, không solo | = s-soloA từng số | ✓ PASS — hồi quy mute cũ |
| s-soloV | video solo, B không solo | 440L −24,1 / 660R −24,1 / 880L −118,2 / 1320R −119,3 | ✓ PASS — chỉ audio video |
| s-soloV-soloB | video solo + B solo | cả 4 vạch −30,1/−30,2 | ✓ PASS — cả hai có mặt |
| s-soloA-pan | A solo + pan −1 | 440L −24,1 / 660R câm tuyệt đối / 880L −126,7 | ✓ PASS — solo × pan tương tác đúng |

- **Tổng: render thật 9/9 PASS** (`solo213-results.json`). RMS kiểm chứng: mix 2 track −30,11/−30,12 dBFS; track đơn sau solo/mute −27,11/−27,13 (= mức tone đơn S0).
- **Ghi chú mức (hành vi đứng của `amix`, không phải lỗi solo):** `amix` chuẩn hóa theo số đầu vào — mix 2 track bằng nhau cho mỗi track −3,01 dB so với track đơn. Vì vậy solo/mute một track làm track còn lại TO HƠN 3,01 dB so với lúc chưa solo (từ −30,11 lên −27,11) — **solo giữ nguyên mức tuyệt đối của track còn lại** (−27,11 = S0), không khuếch đại gì thêm; hành vi này Y HỆT mute (s-muteB = s-soloA từng số). Preview dùng cùng `amix`-tương đương hay không là việc của P2 — render và mute đã nhất quán.
- **Lỗi script (không phải lỗi sản phẩm, đã sửa + chạy lại 9/9):** lần chạy đầu 6/9 — (a) verdict case V/V+B kiểm `660L` trong khi video-audio chỉ có 660 ở kênh R (sửa theo số đo thật của file); (b) `null <= -60` trong JS là false (kênh câm tuyệt đối → Goertzel null, phải tính là vắng mặt — thêm `isOff` null-safe). Code render không đổi giữa hai lần chạy; lần 2 đạt 9/9.

## 3. Pan — QUYẾT ĐÃ CÓ: (1) GIỮ balance (đo cả hai hướng làm bằng chứng xác nhận)

- **Quyết (d1)-212 (đã ngã ngũ, xem §10): GIỮ balance** — luật balance (equal-power) là chuẩn DAW/mixer; render đã đúng chuẩn này. P1-213 đo cả hai hướng theo brief lúc mở (khi §14.2 còn TRỐNG); nay quyết đã có, bảng đo dưới đây là **bằng chứng xác nhận**: render balance khớp lý thuyết, và chênh lệch với Web Audio là khác biệt có chủ ý (đúng như (d1) phán). P1 KHÔNG cần sửa code pan thêm. P2-213 triển khai balance pan trong preview (thay StereoPanner) — việc của P2, không phải P1.
- **Phương pháp (đo trực tiếp, không qua render.js, không AAC):** ffmpeg trực tiếp trên wav nguồn với filter `pan` cho từng hướng, đo RMS L/R + mono bằng `measure213.py` (script `scratch/pan213.mjs`). Nguồn: stereo `tone-stereo.wav` (L 440 / R 660, RMS −27,09 dBFS/kênh); mono `maianh.wav` (RMS 0–4 s = −19,10 dBFS).
  - (1) BALANCE (render hiện tại): stereo `c0=gL*c0|c1=gR*c1` (pan=0: không filter); mono: upmix 0,7071 rồi nhân hệ số pan (pan=0: chỉ upmix).
  - (2) WEB AUDIO (StereoPannerNode, spec W3C — công thức P1-212 §4): stereo có trộn chéo (`p≤0: outL=inL+gL·inR, outR=gR·inR, x=p+1`; `p>0: outL=gL·inL, outR=inR+gR·inL, x=p`); mono chỉ nhân hệ số pan một lần (không upmix −3,01 dB).
  - **Mono ở đây = RMS của mixdown (L+R)/2 — định nghĩa tường minh.** Đây KHÔNG phải số "worst-parity-mono=3,14 dB" của đợt 212 (F-212-P4-4: artefact do so một kênh với mức tổng stereo) — xem §3.1.
- **Bảng Δ = hướng (2) − hướng (1) (dB; "câm" = kênh câm cả hai hướng):**

| nguồn | pan | Δ L | Δ R | Δ mono | đọc |
|---|---|---|---|---|---|
| stereo | −1 | **+3,01** | câm | **+3,01** | (2) gộp cả 2 kênh sang trái |
| stereo | −0,5 | **+2,45** | **+5,33** | **+4,77** | (2) trộn chéo, lệch lớn nhất |
| stereo | 0 | 0,00 | 0,00 | 0,00 | hai hướng Y HỆT nhau |
| stereo | +0,5 | **+5,33** | **+2,45** | **+4,77** | đối xứng −0,5 |
| stereo | +1 | câm | **+3,01** | **+3,01** | (2) gộp cả 2 kênh sang phải |
| mono | −1 | **+3,01** | câm | **+3,01** | (2) không mất upmix |
| mono | −0,5 | **+3,01** | **+3,01** | **+3,01** | đúng +3,01 dB mọi kênh |
| mono | 0 | 0,00 | 0,00 | 0,00 | hai hướng Y HỆT nhau |
| mono | +0,5 | **+3,01** | **+3,01** | **+3,01** | đúng +3,01 dB mọi kênh |
| mono | +1 | câm | **+3,01** | **+3,01** | (2) không mất upmix |

- **Số tuyệt đối (để đối chiếu):** stereo pan −0,5: (1) L −27,78 / R −35,44 / mono −33,12; (2) L −25,33 / R −30,11 / mono −28,34. Stereo pan ±1: (1) kênh giữ −27,09 / mono −33,12; (2) kênh giữ −24,08 / mono −30,11. Mono pan −0,5: (1) L −22,79 / R −30,45 / mono −25,80; (2) L −19,78 / R −27,44 / mono −22,79. Mono pan 0: cả hai L=R −22,11.
- **Hệ quả của quyết (1) GIỮ balance (đã phán):**
  - Render không đổi code nào — đã đúng chuẩn DAW/mixer. Preview hiện tại (Web Audio StereoPanner) sẽ nghe khác render khi pan ≠ 0 cho tới khi P2-213 triển khai balance pan trong preview: chênh lệch lớn nhất ở stereo pan ±0,5 (kênh +5,33 dB, mono +4,77 dB), mono pan ≠ 0 (+3,01 dB mọi kênh), stereo pan ±1 (+3,01 dB). Pan = 0 không khác gì.
  - Hướng (2) KHỚP Web Audio nay ĐÃ BỊ LOẠI theo quyết parent — ghi lại để khỏi làm lại: render sẽ cần thêm số hạng trộn chéo cho stereo + bỏ bước upmix −3,01 dB cho mono khi pan ≠ 0; mọi clip mono pan ≠ 0 sẽ TO HƠN 3,01 dB so với bản render hiện tại, clip stereo pan ±0,5 to hơn tới 5,33 dB/kênh — đổi mức tuyệt đối, phải đo lại toàn bộ baseline pan đợt 212. P1 không làm hướng này.
- **Kiểm chứng phương pháp:** hướng (1) đo bằng ffmpeg trực tiếp khớp render.js thật trong **≤0,04 dB** mọi case (stereo p−1/p−05/p+05, mono m0/m−05/m+1 — xem §4), nên bảng Δ trên là chênh lệch thật giữa hai luật, không phải sai số đo.

### 3.1. F-212-P4-4 — làm rõ artefact "worst-parity-mono=3,14 dB"

- Số 3,14 dB trong `parity212.txt` là artefact định nghĩa của P1-212 (so một kênh với mức tổng stereo của s0) — KHÔNG phải lỗi render −3 dB. Bằng chứng đợt này, đo trực tiếp per-channel: render (hướng 1) khớp lý thuyết equal-power trong ≤0,04 dB (stereo) và ≤0,04 dB (mono, sau khi tính đúng upmix); chênh lệch thật duy nhất giữa hai hướng là **+3,01 dB đúng** ở mono pan ≠ 0 (upmix nhân đôi 0,7071 — đo riêng từng bước, khớp lý thuyết từng 0,01 dB) và trộn chéo ở stereo. Không có lỗi render −3 dB nào chưa giải thích.

## 4. Hồi quy volume/pan/keyframes sau khi sửa solo — KHỚP ĐỢT 212

- Chạy lại 11 case đợt 212 bằng `measure213.mjs` (cùng tone stereo + maianh, cùng spec): **mọi số khớp đợt 212 trong 0,04 dB** (sai số AAC) — solo không làm đổi mix khi không có solo nào bật (filtergraph y hệt cũ, `amix` cùng số đầu vào).

| spec | đo 213 (dBFS L/R) | đợt 212 | verdict |
|---|---|---|---|
| s0 | −27,11 / −27,13 | −27,11 / −27,13 | ✓ y hệt |
| s1 (clip vol 0,5) | −33,13 / −33,15 | −33,13 / −33,15 | ✓ −6,02 dB |
| s2 (trackVol 0,5) | −33,13 / −33,15 | −33,13 / −33,15 | ✓ −6,02 dB |
| s3 (keyframes 1→0,25) | cửa sổ −27,9 / −29,9 / −32,4 / −36,1 | y hệt | ✓ khớp ramp |
| p−1 | L −27,11 / R câm | y hệt | ✓ |
| p+1 | L câm / R −27,12 | y hệt | ✓ |
| p−05 | −27,82 / −35,48 (LR −7,66) | y hệt | ✓ |
| p+05 | −35,48 / −27,78 (LR +7,70) | y hệt | ✓ |
| m0 (mono pan 0) | −22,13 / −22,13 | −22,11 (lý thuyết) | ✓ upmix −3,01 |
| m−05 (mono pan −0,5) | −22,83 / −30,46 (LR −7,63) | −22,79 / −30,45 (ffmpeg trực tiếp) | ✓ ≤0,04 |
| m+1 (mono pan +1) | L câm / R −22,14 | R −22,11 (ffmpeg trực tiếp) | ✓ ≤0,03 |

## 5. Nợ đứng P1 — gap voicefx 2,73 dB + nợ đuôi 24/243 khung

- **Gap voicefx: KHÔNG ĐỔI — 2,73 dB (maianh) / 0,84 dB (pooled).** Đo lại bằng đúng script đợt 212 đổi tag 213 (`render213core.mjs` / `render213worklet.mjs` / `frames213.mjs`, 243 khung y hệt): coreShip213 dH3 med maianh **−0,35** / pooled **−0,64**; worklet213 maianh **2,38** / pooled **0,20**; gap maianh **2,729249441224084** / pooled **0,8432726227599896** — **float == float với đợt 212** (xcheck213.py: gap == True cả hai; **0 field diff** trên 243 khung × 2 đường × 12 trường; pooled/byClip == False chỉ vì chuỗi tag đổi tên 212→213, như đợt 212). WAV bit-identical: ship213 = ship205 cả 3 clip (md5 `15461234…` / `9caa2306…` / `240efb77…`); worklet213 = ship204 cả 3 clip (`cb320fed…` / `4383dfca…` / `f4fdaa6f…`). Cả hai đường vẫn DƯỚI bar 3 → **KHÔNG xử lý, không ép bằng nhau** (đúng quyết (d1)-210/211/212).
- **Nợ đuôi dưới: VẪN 24/243 khung render dH3 < −10** (haidang 7 / maianh 6 / quangson 11 — y hệt 212; dH3 > 10: 35/243). **GIỮ sang 214, KHÔNG kẹp depth** — P4-212 đã phán N2a là artefact sim-pitch, không liên quan nợ đuôi; không có bằng chứng artefact thật mới.
- `frames213.json` 307.117 B (nằm trong `hidden_files/round213-p1/`, không stage — file đo, không phải file repo).

## 6. Test / build / hồi quy

- `test_audiomix_solo_213.js` (mới): **11/11 PASS** — base inputs=2; solo A/B → inputs=1, chỉ track solo còn lại; solo cả hai (OR) → inputs=2; solo+muted → `anullsrc` (câm hoàn toàn); muted không solo → inputs=1 (hồi quy); solo video → chỉ audio inherit; solo video+audio → inputs=2; ducking track giọng bị solo-mask → không `sidechaincompress`, về mix cũ; solo="yes" → render fail mã 1, lỗi nhắc `solo`.
- `test_audiomix_pan_212.js` (hồi quy): **28/28 PASS**.
- `test_ducking.js` (hồi quy chain audio): **15/15 PASS** — không regression ở mix/ducking sau khi sửa `buildAudioChain` + kiểm tra track giọng.
- `node server/render/src/audiomix.js` self-test: PASS (đủ 8 dòng như đợt 212; `audiomix.js` không đổi, md5 `77141c00`).
- `npx tsc --noEmit` (chạy trong `apps/web`, đúng cách đợt 212): **0 lỗi**.
- `npx vite build` (apps/web): **PASS 7,88 s** → bundle `index-CepkSr6x.js` (md5 `c2269433`).
- `check-video-spec-mirror.mjs` (`packages/video-spec/scripts/`): **427 pass, 6 known, 0 fail** (video-spec không đổi đợt này).
- **Lưu ý (không phải do P1):** chạy `npx tsc --noEmit --project apps/web/tsconfig.json` TỪ GỐC repo báo 1 lỗi `TS6133: 'lastWindowPhaseValue' is declared but its value is never read` ở `apps/web/src/lib/reverseAudioWiring.ts:317` — file của P3 (J triển khai đợt 212), P1 không chạm file `.ts` nào nên lỗi này (nếu thật) đã có từ trước; cách chạy chuẩn của đợt 212 (`cd apps/web && npx tsc --noEmit`) cho 0 lỗi. P3/T10 xác nhận giúp cách chạy nào là chuẩn. Lần đầu P1 chạy mirror sai đường dẫn (`scripts/check-video-spec-mirror.mjs` không tồn tại — đường đúng là `packages/video-spec/scripts/`) — lỗi đường dẫn của P1, đã chạy lại đúng và PASS.
- Code md5 lúc đo: `render.js 2664d822`, `validate.js 766cec1f`, `audiomix.js 77141c00` (= 212), `test_audiomix_pan_212.js b161617f` (= 212), `test_audiomix_solo_213.js 4968797f` (mới).

## 7. Kỷ luật cửa sổ yên W1 — 1 VI PHẠM NHẸ TỰ BÁO (F-213-P1-1)

- **F-213-P1-1 (VI PHẠM NHẸ, tự báo):** lúc ~09:04Z P1 chạy `mkdir -p` 3 thư mục trống (`round213-p1/scratch|out|media`) TRONG khi `W1-ACTIVE` của T4-213 đang mở (W1a mở 09:04Z; lệnh kiểm `test -e` và `mkdir` nằm cùng một lệnh — kiểm xong ghi ngay nhưng marker đã tồn tại lúc kiểm). **Ảnh hưởng 0:** chỉ tạo thư mục trống trong khu evidence riêng của P1 (không file nội dung, không CPU, không chạm cây đo `preview.tsx 4ee77197` hay cửa đo; T4 attempt 1 lúc đó đang ở pha poll). Sau sự cố này, P1 kiểm CẢ HAI đường (`~/workspace/repo-1/W1-ACTIVE` + `hidden_files/round213-t4/W1-ACTIVE`) ngay trước MỌI lần ghi/lệnh nặng còn lại — **~20 lần kiểm, mọi lần sau đều VẮNG**. Một điểm hở quy trình cần ghi: lần sửa `pan213.mjs` (~09:20Z) không có kiểm tươi ngay trước (kiểm gần nhất 09:19:59Z lúc chạy pan, W1 vẫn vắng — kiểm ngay sau đó xác nhận vẫn vắng, không vi phạm).
- W1a-213: mở ~09:04Z, đóng ngoài 09:08:05Z (theo `windows.md` T4-213); P1 chờ cửa đóng (vòng poll chỉ-đọc) rồi mới ghi file đầu tiên (sửa `render.js` 09:08:43Z). Boot đo #149 xuyên suốt.
- Không nhận "THÔNG BÁO KHẨN TỪ PARENT" trực tiếp nào trong đợt này.

## 8. File đổi (stage)

- `docs/PHASE9_ROUND213_P1_LIMITS.md` — file này.
- `server/render/src/render.js` — solo render (`anySolo` + `isTrackAudiblyMuted`, 2 vòng lọc audio + kiểm tra track giọng ducking).
- `server/render/src/validate.js` — flag `solo` phải boolean + sửa comment pan (cộng-kẹp).
- `server/render/src/test_audiomix_solo_213.js` — unit/dry-run test mới (11 assert).
- Tổng batch P1: **4 entry / 4 đường dẫn / 2 file mới + 2 file sửa.** Không binary. Script đo + WAV đo nằm trong `hidden_files/round213-p1/` (không stage): `scratch/{measure213.py, measure213.mjs, solo213.mjs, pan213.mjs, render213core.mjs, render213worklet.mjs, frames213.mjs, xcheck213.py}`, `measure213-results.json`, `solo213-results.json`, `pan213-results.json`, `frames213.json`, `ab213/*.wav`, `media/*`, `out/*.mp4|*.wav`.

## 9. Nợ / theo dõi / giao parent

- **Parent quyết (d1)-212 — ĐÃ NGÃ NGŨ (xem §10): (1) GIỮ balance.** Render đã đúng luật này, P1 không sửa code pan thêm. P2-213 triển khai balance pan trong preview (thay StereoPanner) để preview↔render khớp nhau — việc của P2. Hướng (2) khớp Web Audio đã bị loại theo quyết parent.
- **Solo render ĐÃ XONG** (nhiệm vụ (d1)-212 giao P1-213) — không còn nợ solo.
- **Ghi chú P2 trong `audio.ts`** về "FFmpeg pan linear / chênh nhỏ ở giữa" vẫn SAI (§0 LIMITS P1-212) — P2-213 sửa (ngoài phạm vi P1; P1 chỉ sửa comment tương tự trong `validate.js`).
- Gap voicefx 2,73 dB GIỮ NGUYÊN; nợ đuôi 24/243 GIỮ sang 214; keyframe pan: chưa hỗ trợ (pan tĩnh theo clip — tính năng mới, không phải sửa lỗi).
- Preview capture trực tiếp (A/B bằng trình duyệt thật) vẫn mở: parity pan đợt này đo bằng ffmpeg trực tiếp + công thức spec W3C (đủ để kết luận gap cấu trúc); một lần capture OfflineAudioContext trên Chrome thật sẽ khóa số cuối cùng cho mono/stereo nếu parent cần.

## 10. Nguồn gốc §14.2-212 — ĐÃ NGÃ NGŨ: quyết thật của parent (cập nhật điều phối 09:37Z)

- **Dòng thời gian:** brief mở đợt + T01-213 (09:00:43Z) + T5-213 (~09:00Z) + T4-213 (09:00Z) đều đo aggregate-212 **TRỐNG** (70.669 B / `742eb32b`); bản đã điền xuất hiện 09:03:04Z (86.035 B / `f0f9eb86`) rồi 09:04:35Z (86.037 B / `2c5e9a1e`, +2 B); P1 tự đo lúc 09:29Z và 09:38Z: **86.037 B / `2c5e9a1e`, mtime 09:04:35Z** (khớp T01/T5/điều phối). Tiêu đề bản điền ghi "(parent viết trực tiếp, lượt handoff 15:51 +07 29/11/2026, run 223 TIMEOUT)".
- **Xác minh của điều phối (P1 ghi lại — điều phối xác minh độc lập, không phải P1):** aggregate-212 = 86.037 B, md5 `2c5e9a1e`, mtime 09:04:35Z, §14.2 đủ 24 bullet (a)–(r); parent đếm khớp T10-212 từng số (**lần thứ 207 liên tiếp**); **§14.2-212 SẠCH — lần sạch thứ 14; tổng điền sẵn GIỮ 23.** HOLD trên (d1) ĐÃ ĐƯỢC GIẢI.
- **Bằng chứng hỗ trợ (do T01-213 xác minh):** bản nháp `my142-212.md` byte-identical với §14.2 (15.450 B); chạy lại `/tmp/vv212-count.py` khớp T10-212 từng số (14/40/39/23; lần thứ 207); script tồn tại trước lần đọc đầu (08:55–08:59Z); lượt handoff 15:51 +07 có thật; nhật ký ngày đã có mục đóng đợt + flush 16:08 +07 của parent giải thích +2 B (tách (j2) thành dòng riêng); MEMORY.md đã có mục Đợt 212 (09:06:24Z) — các số/md5 khớp hoàn toàn với đo trực tiếp của T01.
- **P1 dùng bản đã ngã ngũ này làm nguồn quyết từ lúc nhận cập nhật điều phối (09:37Z).** Trước đó P1 làm theo brief TRỐNG + §14.1 đề xuất (đo cả hai hướng pan, không commit) — việc đó nay trở thành bằng chứng xác nhận cho quyết (d1). Nội dung bản điền liên quan P1: (d1) chọn (1) GIỮ balance + P2-213 triển khai balance pan trong preview; (b) FULL PASS KHÔNG CÓ; (q) T10-212 trước 204 → sau 205, parent-212 trước 206 → sau 207; (d1) gap 2,73 dB không đổi; nợ đuôi giữ sang 213. **Tất cả đều KHỚP với số đo độc lập của P1 đợt này** (gap float==float; render đã đúng balance) nên P1 không phải sửa code gì thêm.
- **Hệ quả cho đợt 213:** hướng pan đã chọn là (1) GIỮ balance — P1 đã xong (render đúng luật này), phần việc còn lại thuộc P2-213 (balance pan trong preview). Số liệu §3 và code P1 đứng nguyên.
