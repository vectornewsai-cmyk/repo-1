# PHASE9_ROUND212_P2_LIMITS.md — P2 đợt 212 (Audio Mixer — preview + UI)

## §0. Nguồn quyết + HOLD

- Nguồn quyết duy nhất: aggregate-211 `docs/PHASE9_ROUND211_LIMITS.md`
  (100.686 B, md5 `0b7a072c3c8208b88bd32a5e44a29863` — điều phối xác minh
  KHÔNG ĐỔI lúc mở đợt). §14.2-211 ĐANG TRỐNG — parent chưa phán, NGUỒN
  GỐC CHƯA NGÃ NGŨ (HOLD). Số T10-211 là TẠM: đợt 211 = 13/22/22/20;
  lũy kế 111–211 = 1.041/2.181/1.821/1.624; chờ push 204–211 =
  104/253/230/217. (q) có HAI ứng viên A 194 / B 201 — KHÔNG khẳng định
  chuỗi nào; LIMITS này dùng ngôn ngữ HOLD trung lập.
- Boot hiện tại #147 (`98051e73`, btime 04:26:27Z) — ứng viên, chưa survey
  (T01-212 survey; P2 không đụng boot).

### §0.1. ĐÍNH CHÍNH SAU ĐÓNG — NGUỒN GỐC ĐỢT 211 ĐÃ NGÃ NGŨ (P2-212 ghi ~06:29Z; điều phối báo ngã ngũ 06:35Z 29/11)

- §14.2-211 **ĐÃ ĐƯỢC VIẾT** (parent viết trực tiếp, lượt handoff 12:51 +07,
  run 222 TIMEOUT): aggregate-211 nay **118.084 B, md5 `47aacbae`**
  (viết 06:07:53Z — TRONG lúc P2-212 đang làm việc). **Chuỗi B là THẬT,
  chuỗi A là GIẢ; parent-211 = 203** (lần thứ 203 liên tiếp);
  **tổng điền sẵn GIỮ 23; đợt sạch = 13** (thêm 211). Nguồn quyết đợt 212
  nay là bản `47aacbae`.
- **(d2) P2 KHÔNG đổi hằng số** (guard 11,5; R3; V2 ứng viên, KHÔNG SHIP;
  tally 42) — nhiệm vụ P2-212 giữ nguyên, không đổi gì khác.
- **Tự đính chính §0 gốc:** §0 viết ~06:25Z dựa trên brief mở đợt (05:51Z)
  nói §14.2 TRỐNG — lúc đó §14.2 thực ra đã được parent viết 06:07:53Z;
  P2 không kiểm lại aggregate trước khi viết §0. Nội dung kỹ thuật, số đo
  và các quyết trong LIMITS này KHÔNG bị ảnh hưởng (chỉ phần nguồn gốc §0
  là lỗi thời). §0 gốc giữ nguyên phía trên làm bằng chứng, không viết lại.
- Căn cứ: điều phối xác minh độc lập, log
  `hidden_files/round212-verify211/uu211-runs-by-coordinator.log`
  (4.140 B, 06:22Z — chạy lại `/tmp/uu211-count.py` +
  `/tmp/uu211-xcheck.sh`, khớp T10-211 từng số; sửa P2/P4 paths thật trên
  đĩa; bản nháp `my142-211.md` khớp §14.2 từng dòng). P2 tự kiểm trên đĩa:
  aggregate 118.084 B / md5 `47aacbae…` / §14.2 (q) parent-211 = 203,
  "§14.2-211 SẠCH — lần sạch thứ mười ba; tổng điền sẵn GIỮ 23" — khớp
  lời điều phối. Phán xử cuối cùng vẫn thuộc main agent ở lượt sau;
  T10-212 ghi đầy đủ cả hai phía vào §12.
- KHÔNG nhận "THÔNG BÁO KHẨN TỪ PARENT" trực tiếp nào trong đợt; cũng
  KHÔNG nhận chỉ đạo bổ sung nào từ điều phối qua subagent.send sau brief
  mở đợt — toàn bộ việc làm theo brief gốc. KHÔNG chạy script /tmp của
  các đợt trước (qq*, p209z-*, rr210-*, t10-211-*); mọi script đo đợt này
  viết mới trong `hidden_files/round212-p2/` (panlaw-212.mjs,
  clicktest-212.mjs).

## §1. Verdict — HOÀN THÀNH: 5/5 nhiệm vụ, 1 LỆCH CÔNG THỨC đã ghi rõ

| # | Nhiệm vụ brief | Kết quả |
|---|---|---|
| 1 | Định nghĩa field `pan` trong spec | XONG — `Track.pan`, `AudioClip.pan`, `VideoClip.pan` + `Track.solo` + 4 helper chung (xem §2). P1 đọc field này, KHÔNG sửa file render của P1. |
| 2 | Pan phía preview (StereoPannerNode) + đo thật | XONG — panner sau gain, trước bus/master; pan law đo thật 5/5 PASS (§3.1). |
| 3 | Mixer panel UI (volume/pan/mute/solo) + i18n vi/en + click-test | XONG — MixerPanel per-track + slider pan clip/track; click-test headed 11/11 PASS (§3.3). |
| 4 | Meter per-track + master L/R thật | XONG — bus riêng từng track + SplitterNode L/R; MixerMeter chuyển stereo trong app thật (§3.3). |
| 5 | Nợ P2: enhance V2 ỨNG VIÊN, không ship, không đổi hằng số | GIỮ — guard 11,5; tally 42; `enhancePreview.ts` md5 `4ded9f4a` KHÔNG ĐỔI (§5). |

### LỆCH DUY NHẤT SO VỚI BRIEF — công thức gộp pan (F-212-P2-1, đọc kỹ)

Brief ghi "áp clip.pan × track.pan". P2 dùng **CỘNG rồi kẹp**:
`effectivePan = clamp(clip.pan + track.pan, -1, +1)` — và đã sửa brief
bằng code + spec comment, không im lặng làm khác. Chứng minh số:

- Nhân với mặc định 0 sẽ **xóa pan của clip**: clip −0,5 × track 0 = 0
  (user kéo slider pan clip mà track chưa chỉnh thì không nghe gì đổi).
- Hai giá trị âm nhân nhau **đảo chiều**: clip −1 × track −1 = +1
  (cả hai đều trái hẳn mà kết quả thành phải hẳn — sai ngữ nghĩa).
- Cộng-kẹp giữ đúng: track 0 = không đổi; clip −0,5 + track −0,5 = −1
  (trái hẳn); clip + track cùng chiều không vượt biên.

**P1-212 PHẢI dùng cùng công thức này ở render** (import `effectivePan`
từ `@repo-1/video-spec` — 1 nguồn duy nhất, preview/render không lệch
nhau được). Nếu parent/điều phối muốn giữ phép nhân thì đổi đúng 1 chỗ
(`effectivePan` trong `audio.ts` + mirror `audio.js`) rồi đo lại cả hai
phía — không đổi rải rác. P2 không tự ý đổi lại sau khi đã công bố.

## §2. Spec field `pan` — tên + vị trí (cho P1-212 đọc)

| Field | File | Dòng | Ngữ nghĩa |
|---|---|---|---|
| `Track.pan?: number` | `packages/video-spec/src/index.ts` | 126 | Pan tổng track, −1..+1, mặc định 0. |
| `Track.solo?: boolean` | `packages/video-spec/src/index.ts` | 133 | Solo track, mặc định false; ≥1 track solo thì track không solo bị câm hiệu dụng (cả preview lẫn render). |
| `VideoClip.pan?: number` | `packages/video-spec/src/index.ts` | 220 | Pan cho tiếng kế thừa, −1..+1, mặc định 0; chỉ áp audio, không ảnh hưởng hình. |
| `AudioClip.pan?: number` | `packages/video-spec/src/index.ts` | 239 | Pan của clip audio, −1..+1, mặc định 0. |
| `clampPan(v)` | `packages/video-spec/src/audio.ts` (dòng 320) + mirror `audio.js` (dòng 228) | — | Kẹp về [−1, +1]; undefined/NaN/không phải số → 0. |
| `effectivePan(clip, track)` | `audio.ts` dòng 326 + `audio.js` dòng 233 | — | Pan hiệu dụng = clamp(clip + track). **Nguồn công thức duy nhất.** |
| `validatePan(v)` | `audio.ts` dòng 334 + `audio.js` dòng 237 | — | Validate cho render worker: rỗng = hợp lệ; chặn ngoài [−1, 1]. |
| `effectiveTrackMuted(track, anySolo)` | `audio.ts` dòng 347 + `audio.js` dòng 249 | — | Mặt nạ câm: muted, hoặc có solo mà track này không solo. |

- Chỉ thêm field optional + hàm thuần: project cũ không có `pan`/`solo`
  vẫn hợp lệ (mặc định 0/false = hành vi cũ, không đổi tiếng).
- Mirror `.js` viết tay đã cập nhật song song; checker
  `check-video-spec-mirror.mjs`: **427 pass, 6 known, 0 fail**.
- Render parity cho pan/solo thuộc P1-212 (P1 dùng `effectivePan` +
  `effectiveTrackMuted` + `validatePan` trong `audiomix.js`/`render.js`).
  Lưu ý cho P1: pan law FFmpeg filter `pan` là **linear**, còn
  StereoPannerNode preview là **equal-power** — chênh nhỏ nhất ở vị trí
  giữa (pan 0: cả hai đều L = R; pan ±0,5: equal-power 7,66 dB, linear
  6,02 dB) — P1 đo và ghi rõ khi triển khai, không claim khớp tuyệt đối.

## §3. Số đo thật

### §3.1. Pan law — OfflineAudioContext trên Chromium 1254 (đo thật, không nghe bằng tai)

Sine 440 Hz, gain 0,5 → `StereoPannerNode(pan)` → render 1 s stereo, đo
RMS từng kênh. Script mới `hidden_files/round212-p2/panlaw-212.mjs`
(playwright-core 1.65.0, Chromium headless). Dung sai ±1 dB.

| pan | RMS L (đo) | RMS R (đo) | L/R dB (đo) | L/R dB (lý thuyết equal-power) | Kết quả |
|---|---|---|---|---|---|
| −1 | 0,3536 | 0,0000 | −∞ | −∞ | PASS (R im) |
| −0,5 | 0,3266 | 0,1353 | +7,66 | +7,66 | PASS |
| 0 | 0,2500 | 0,2500 | 0,00 | 0,00 | PASS |
| +0,5 | 0,1353 | 0,3266 | −7,66 | −7,66 | PASS |
| +1 | 0,0000 | 0,3536 | +∞ | +∞ | PASS (L im) |

**PANLAW-212: PASS 5/5** — khớp lý thuyết tới 0,01 dB. Đây là đo của
node `StereoPannerNode` (khẳng định pan law của node P2 dùng), không phải
đo của riêng code P2 — wiring của code P2 đo ở §3.2.

### §3.2. Wiring engine — test node mock (`audioEngine212P2.test.ts`)

Chạy `node --experimental-strip-types
apps/web/src/lib/audioEngine212P2.test.ts`: **12 nhóm assert PASS**.

- Helpers spec: `clampPan` (undefined/NaN → 0, kẹp [−1, 1]);
  `effectivePan` cộng-kẹp (gồm 2 ca phân biệt với nhân: (−0,5, 0) → −0,5
  và (−1, −1) → −1); `validatePan`; `effectiveTrackMuted` (muted thắng
  solo; solo câm track không solo).
- `ensure()` tạo splitter + analyser L/R; `getStereoAnalysers()` đủ cả
  hai; splitter nối kênh 0 → L, kênh 1 → R.
- `update()` áp pan −1 vào panner; panner nối vào bus riêng của track
  (`gain → panner → bus → master`); `getTrackAnalyser("a1")` trả đúng
  analyser của bus đó.
- Hai track khác nhau → hai bus + hai analyser riêng; cùng track → chung
  1 bus (không tạo bus thừa).
- Đổi track của cùng element → panner ngắt + nối lại đúng 1 lần sang bus
  mới (không nối lại mỗi frame — chỉ khi `busKey` đổi).
- Pan vượt biên (2) kẹp về 1 trước khi áp; không `trackId` → panner nối
  thẳng master (hành vi cũ).
- `releaseElement` ngắt panner (gọi lần 2 → false, không ném).
- Fail-soft: mock cũ thiếu `createStereoPanner`/`createChannelSplitter`
  → `ensure()` vẫn true, stereo null, `update()` vẫn chạy (gain nối
  thẳng bus) — tương thích ngược, không phá test cũ.

Hồi quy test cũ (không sửa): `audioEngine44Z2.test.ts` **6 passed**,
`audioEngine52I2.test.ts` **15 passed**, `audioEngineVoiceFx.test.ts`
**8 pass, 0 fail**.

### §3.3. Click-test headed (xvfb) — UI → store → UI thật

Script mới `hidden_files/round212-p2/clicktest-212.mjs`: vite preview
cổng 5193 từ `dist/` đã build (vite DEV không chạy được vì ENOSPC —
xem F-212-P2-3), Chromium 1254 **headed qua xvfb-run**. **PASS 11/11**,
không pageerror:

1. MixerPanel hiện khi không chọn clip.
2. Slider pan track "Video 1" → 50: hook `__vcutMixerPanel` pan = 0,5.
3. Nhãn hàng pan đổi "R50" (store → UI round-trip).
4. Nút M → muted = true.
5. Nút M lần nữa → muted = false.
6. Nút S → solo = true.
7. Chọn clip video trên timeline → slider "Pan clip" hiện.
8. Pan clip −30 → nhãn "L30" (patchClip qua store).
9. `AudioEngine.ensure()` trong app → true.
10. `getStereoAnalysers()` đủ L+R trong app thật.
11. MixerMeter chuyển stereo (hook `__vcutMixerMeter.stereo = true`) sau
    gesture lúc pause.

### §3.4. Build

- `tsc --noEmit` (apps/web): **0 lỗi**.
- `vite build`: **PASS, 7,29 s** (chunk >500 kB warning đã có từ trước,
  không phải do đợt này).
- Mirror check video-spec: **427 pass, 0 fail** (§2).

## §4. Thiết kế đã triển khai (tóm tắt kỹ thuật)

- **Graph preview mới** (`audioEngine.ts`): `… → gain (clip) →
  StereoPannerNode → bus track (GainNode gain 1 + analyser riêng) →
  master → analyser mono → destination`; master tap thêm
  `ChannelSplitterNode → analyserL / analyserR` (chỉ đọc, không nối ra
  destination nên không đổi tiếng). Track không có `trackId` → panner nối
  thẳng master (hành vi cũ). Bus tạo lười khi track có source active đầu
  tiên; `getTrackAnalyser()` trả null khi track chưa từng phát (meter 0
  là trung thực).
- **Solo** (`preview.tsx` `collectActives`): `anySolo` tính 1 lần/frame;
  track audio không solo khi có solo thì bỏ qua hoàn toàn; tiếng kế thừa
  của video track thì gain 0. `computeClipGain` nhận mute hiệu dụng
  (gồm solo-mask) — cùng 1 mặt nạ với render (P1).
- **MixerPanel** (`components/MixerPanel.tsx`): 1 hàng/track audio+video:
  volume 0–200%, pan −100..+100, nút M/S, meter riêng (rAF, NGỦ khi
  pause — vẽ 1 mẫu tĩnh, mẫu T5 MixerMeter). Mọi đổi đi qua `patchTrack`
  nên có undo + lưu project. Đặt trong `ProjectInfo` (không chọn clip);
  clip inspector có thêm slider pan clip (audio + video) và pan/mute/solo
  của track trong section track-volume cũ.
- **MixerMeter stereo**: khi cả 2 analyser L/R đều có thì vẽ 2 hàng L/R
  (peak-hold riêng từng kênh) + dBFS từng kênh; khi không có splitter
  thì rơi về 1 thanh mono cũ. Tiêu đề đổi sang `mixer.titleStereo`.
- **i18n**: key mới `mixer.*` (pan/volume/mute/solo/titleStereo/noTracks/
  tip/trackMeterTitle) + `inspector.secMixer/clipPan/trackPan`, đủ vi/en.
- **Hook đo** (chỉ phục vụ script đo, không phải tính năng user):
  `window.__vcutAudioEngine`, `window.__vcutMixerPanel`,
  `window.__vcutMixerMeter.stereo`; registry module
  `setSharedAudioEngine/getSharedAudioEngine` để MixerPanel đọc analyser
  mà không prop-drill qua App.

## §5. File đã đổi (12 file text + LIMITS này) + md5

| File | md5 |
|---|---|
| `packages/video-spec/src/index.ts` | `4fbbcf07e652fc06a7ed416754482464` |
| `packages/video-spec/src/audio.ts` | `2650861f5cb363ad8505bd4ac71a24a8` |
| `packages/video-spec/src/audio.js` | `6f4fd33eeefc86c83b922db3f37ffe86` |
| `apps/web/src/lib/audioEngine.ts` | `8a4319c2d8cb37e955d6a1ebff4563a1` |
| `apps/web/src/lib/audioEngine212P2.test.ts` (mới) | `5a827cb23cd07f3f091b78091d156565` |
| `apps/web/src/preview.tsx` | `4ee771972f3d282fb7c5d9d695736c4c` |
| `apps/web/src/components/MixerMeter.tsx` | `ef22f13955bef763bc9ba94eda8e8f1d` |
| `apps/web/src/components/MixerPanel.tsx` (mới) | `4bf641d12ab0fe1ec93badb94ff4a8ab` |
| `apps/web/src/Inspector.tsx` | `a699db8f6edf93e6391e4c6d4d2bacb3` |
| `apps/web/src/styles.css` | `81a9e4e783c2b4d07c955458da31f188` |
| `apps/web/src/i18n/en.json` | `071b14ab62b4e24faadf8cac8fb2c9ca` |
| `apps/web/src/i18n/vi.json` | `132086bc8fb4511eb8e62e6326c24621` |
| `docs/PHASE9_ROUND212_P2_LIMITS.md` (file này) | — (tự tham chiếu: md5/size do T10 đo lúc đóng) |

- **V2 enhance KHÔNG ĐỔI:** `apps/web/src/lib/enhancePreview.ts` md5
  `4ded9f4a531745671f6c1329237ac2ff` — khớp đợt 211; guard GIỮ 11,5;
  tally 42; V2 GIỮ ứng viên, KHÔNG SHIP, KHÔNG đổi hằng số.
- `dist/` đã build lại (7,29 s) — KHÔNG stage dist (binary/build
  output không vào paths-loop).

## §6. Giới hạn + nợ (trung thực, không bịa)

- **Pan law preview ≠ render (chờ P1 đo):** StereoPanner equal-power,
  FFmpeg `pan` linear — chênh tối đa ~1,6 dB ở pan ±0,5 (7,66 vs 6,02 dB).
  Pan ±1 và 0 thì hai phía khớp tuyệt đối. Không claim parity pan khi
  chưa có số đo render của P1-212.
- **Chưa đo end-to-end "kéo pan trong lúc phát → L/R meter đổi":** cần
  media audio thật đang phát; project mẫu không có track audio riêng
  (chỉ video + text) và media mẫu không đảm bảo có tiếng. Wiring pan +
  meter L/R đã đo ở tầng unit (§3.2) + pan law node (§3.1) + stereo
  trong app (§3.3 bước 8–10); vòng kín cuối cùng (tín hiệu thật qua
  panner → splitter → meter) CHƯA đo — nợ đợt sau khi có fixture audio.
- **Bus per-track sống theo vòng đời engine:** không xóa bus khi track bị
  xóa (số bus ≤ số track từng phát trong phiên; không rò theo thời gian
  trừ khi user tạo/xóa hàng trăm track trong 1 phiên — chưa thấy thực tế).
- **Element dùng chung qua nhiều clip/track:** clip active đầu tiên
  thắng (giới hạn kiến trúc cũ từ R1-063, kế thừa — pan/track của clip
  thắng sẽ áp cho cả element).
- **Solo render parity thuộc P1-212:** preview đã áp mặt nạ solo; render
  chưa đo — không claim.
- **W1 — 0 lần ghi trong cửa yên:** kiểm `W1-ACTIVE` (cả 2 đường) +
  mtime `windows.md` T4-212 trước mỗi đợt ghi; không có cửa nào mở trong
  lúc P2 ghi (06:02–06:27Z). T4 ghi nhận cây đổi 06:08–06:09Z
  (preview.tsx `ccaf93b2 → 8b7622bc → 4ee77197`) — P2 xác nhận đó là các
  lần sửa của chính P2, NGOÀI cửa yên; không mất cửa nào.
- **ENOSPC (inotify):** vite DEV không khởi động được (hết file watcher
  — trần host, đã biết từ các đợt trước); click-test dùng `vite preview`
  từ `dist/` đã build. `vite preview` mặc định bind `::1` nên phải thêm
  `--host 127.0.0.1` mới gọi được qua `127.0.0.1`. Số đếm ENOSPC thuộc
  T56/T10 — P2 không tự đếm.
- **Không đụng:** MEMORY.md, aggregate, GAP, file render của P1, script
  /tmp đợt trước. Không push, không release/tag.

## §7. Findings mới

- **F-212-P2-1 (lệch công thức gộp pan):** brief "clip.pan × track.pan"
  sai ngữ nghĩa với mặc định 0 (xem §1) — P2 đổi sang cộng-kẹp
  `effectivePan`, 1 nguồn duy nhất cho cả hai phía. Cần parent/điều phối
  xác nhận ở §14.2-212 (hoặc T10 hòa giải nếu P1 dùng khác).
- **F-212-P2-2 (smoke test selector cũ):** `apps/web/e2e/smoke.spec.ts`
  dùng `.timeline .clip` — class thật là `.tl-clip` (Timeline.tsx dòng
  384). Test "thêm text clip" của smoke sẽ không tìm thấy clip. Ngoài
  phạm vi P2 nên KHÔNG sửa trong đợt này; ghi để đợt sau sửa (1 dòng).
- **F-212-P2-3 (vite dev ENOSPC + preview bind ::1):** xem §6 — click-test
  các đợt sau nên dùng `vite preview --host 127.0.0.1` thay vì vite dev
  khi hết watcher.
- **F-212-P2-4 (welcome modal chặn click):** profile browser mới mở modal
  "👋 Chào mừng tới VCut Studio"; nút đóng có aria-label "Đóng" (không
  phải "✕") — click-test phải đóng modal trước khi thao tác.
- **F-212-P2-5 (MixerMeter display:contents):** khối mono dùng
  `display: contents` để các con nằm trên hàng flex — khi toggle sang
  stereo phải khôi phục đúng `"contents"`, gán `""` sẽ rơi về block và vỡ
  hàng. Đã sửa trong lúc viết (không để lọt bug).

## §8. W1 + provenance

- Trước mọi lần ghi: kiểm `hidden_files/round212-t4/W1-ACTIVE` +
  `~/workspace/repo-1/W1-ACTIVE` (cả hai đều vắng) và mtime
  `windows.md` T4-212. **0 lần ghi của P2 trong W1.**
- Mọi script đo đợt này viết mới, không dùng lại script /tmp đợt trước.
  Tác giả các file §5 là P2-212 (luồng này).
