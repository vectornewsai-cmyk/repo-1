# P1-243 — Nested clips phase 3 follow-up: 3 nợ còn lại (split-by-adjustment, plainShift hit-test, drill-in click-test)

**Verdict: HOÀN THÀNH — 3/3 nợ đóng.** `splitClipByAdjustments` nay dịch
attachment khi cắt đoạn bởi adjustment (kiểm chứng bằng render thật
27/27); hit-test chữ phẳng sau cặp biên đã đúng (probe hit-matrix 30/30
+ click thật trên browser D7a/D7b); drill-in có click-test browser thật
8/8 (mở nested → kéo nhóm → thoát → vào lại). Hồi quy đầy đủ xanh
(§4). **KHÔNG số E mới.**

**Nguồn gốc bản này (ghi rõ để khỏi nhầm):** luồng P1-243 gốc CHẾT lúc
06:34:06Z (`exec output_drain_timeout`) TRƯỚC KHI viết LIMITS — chưa nộp
cờ, chưa có paths file. Bản này do **P1-243-redo** làm nốt từ trạng thái
trên đĩa (spawn 06:35Z, hạn cờ ~08:00Z). 4 file repo của luồng gốc đã
được redo KIỂM LẠI độc lập (md5 khớp từng file với ghi chú của luồng
gốc — xem §7): `nestedPreview.ts` 06:06:35Z, `preview.tsx` 06:11:19Z,
`nestedPreview.test.ts` 06:12:42Z, `test_nested_adjsplit243.js`
06:18:02Z. Mọi verdict của luồng gốc (tsc 0 lỗi, nestedPreview 64/64,
probe hit 30/30) đều được redo ĐO LẠI trên boot #196 (§7).

## §1. Nợ 1 — `splitClipByAdjustments` dịch attachment khi cắt đoạn bởi adjustment (ĐẠT)

### §1.1 Code (luồng gốc, redo kiểm lại)

- `apps/web/src/lib/nestedPreview.ts` — trong `splitClipByAdjustments`,
  đoạn con thật sự (s > s0 hoặc e < e0) nay gọi
  `shiftPreviewLeafTimedFields(copy, s − s0, t ↦ t − (s − s0), e − s,
  { trimRight: false })`: animations keyframes, track.points, mask
  keyframes, volumeKeyframes keyframes, karaoke đều rebase về đầu đoạn
  mới (nội suy biên + hold như render `shiftTimedFields` /
  `trimTimedFields`); dùng chung helper với `flattenNested`. KHÔNG đụng
  speedKeyframes (đã slice ở trên) và không sửa clip gốc (copy nông +
  deep-copy từng field trước khi ghi). Layer phủ kín clip (1 đoạn = cả
  clip) thì attachment giữ nguyên vẹn như cũ.
- `trimRight: false` (mới, chỉ `splitClipByAdjustments` dùng):
  keyframe vượt mép phải còn là điểm nội suy cho đoạn này — không trim
  phải như `flattenNested`.
- Fade audio (`fadeIn`/`fadeOut`) neo theo đầu/cuối clip gốc nên cũng co
  theo đoạn — mirror `flattenNested` (render afade chỉ áp 1 lần trên cả
  clip, audio path đọc clip gốc không tách): đoạn sau không fade-in lại,
  đoạn trước cuối không fade-out sớm.
- `nestedPreview.test.ts`: 9 test mới mục "243 P1" (karaoke,
  volumeKeyframes, animations.opacity + motion track, mask, fadeIn/out,
  layer phủ kín, clip không attachment, ramp + animations, plainShift
  trong flatten) — tổng suite **64/64**.

### §1.2 Kiểm chứng bằng render thật — `test_nested_adjsplit243.js` (27/27, sau 2 đính chính đo)

- Spec A: audio + volumeKeyframes + fadeIn/fadeOut 1s, layer cắt giữa
  [2,4). Render đọc clip gốc nên gain phải theo ĐÚNG đường cong gốc ở
  mọi thời điểm; có-layer ↔ không-layer giống nhau (|Δ| ≤ 0,1 dB).
  Spec B: text + karaoke, layer cắt giữa [2,4) scope riêng text track;
  frame có-layer ↔ không-layer giống nhau (MAD ≤ 2) vì render không tách
  text clip (ASS karaoke dùng thời gian gốc).
- **Lần 1 (waiter chạy 06:58:13–06:58:24Z): 24/27 — 3 FAIL, đều là lỗi
  MÔ HÌNH ĐO của test, KHÔNG phải lỗi sản phẩm** (A và A0 cho số đo
  giống hệt nhau trong mọi cửa sổ, kể cả cửa sổ FAIL):
  - A4 W0 [0,2, 0,8) fadeIn: tỉ lệ 0,898 (dự báo −36,425 dB, đo
    −37,363 dB cả A lẫn A0). Nguyên nhân kép, redo chứng minh bằng
    probe `/tmp/probe-a4-243.cjs` (60 lát 0,1 s trên `a.wav` thật):
    (1) gốc thời gian của WAV giải mã là **firstPts = −0,021333 s**
    (1 frame priming AAC TRƯỚC t=0), KHÔNG phải start_time (= 0) —
    test trừ start_time nên mọi cửa sổ lệch sớm 21,3 ms (cửa sổ
    fadeIn gain dốc nên lệch 10%, W1/W2 chỉ lệch ~1–2%, fadeOut
    lệch ngược dấu 1,018 — đúng dấu của giả thuyết); (2) render dùng
    `volume='…':eval=frame` (`audiomix.buildGainFilter`) nên gain
    lượng tử theo frame 1024 mẫu @48k (21,33 ms, đánh giá ở đầu
    frame). Với cả hai hiệu chỉnh, các lát W0 về 0,949–0,971 và mọi
    lát ngoài fade về 0,986–1,001.
  - B3/B4 đối chứng dương karaoke: MAD 1,667 / 0,904, ngưỡng cũ > 5
    **hiệu chuẩn sai**. Chữ "mot hai ba" cỡ 56 trên frame 320×240
    chỉ chiếm ~1/6 diện tích, highlight trắng→vàng chỉ đổi kênh B →
    MAD tối đa lý thuyết ~1,7; trong khi nền nhiễu MAD(B,B0) = 0,000
    tuyệt đối ở cả 5 thời điểm — quét karaoke CÓ chạy thật, chỉ nhỏ
    hơn ngưỡng cũ.
- **Redo sửa test (không sửa sản phẩm):** cửa sổ RMS nay trừ firstPts
  (fallback start_time khi không đọc được firstPts; A2 vẫn đối chiếu
  |start_time − firstPts| ≤ 0,05 s); dự báo dùng `gainStep()` lượng
  tử theo frame 1024 mẫu; ngưỡng B3/B4 → > 0,5 (biên 1,8× trên B4;
  ghi chú hiệu chuẩn trong header script).
- **Lần 2 (redo chạy 07:03Z, dưới watcher cờ, 0 FLAG-HIEN): 27/27
  PASS.** A4 W0 tỉ lệ 0,964 (was 0,898); A5 0,994; A6 0,995 (cửa sổ
  trong layer); A7 1,005; A↔A0 |Δ| ≤ 0,1 dB mọi cửa sổ; B2 MAD = 0,000
  cả 5 thời điểm; B3 = 1,667; B4 = 0,904. Offset đo lại: start_time =
  0, firstPts = −0,021333 cả A/A0.
- Quy tắc đo đứng (parent §14.2-241 (l)) được tuân thủ và BỔ SUNG:
  **gốc thời gian của WAV giải mã là firstPts, không phải
  start_time** — start_time chỉ là đối chiếu; và mô hình gain phải
  tính lượng tử `eval=frame` khi render dùng expression gain.

## §2. Nợ 2 — plainShift hit-test: chữ phẳng tầng ngoài dịch sớm bởi transition qua biên (ĐẠT)

### §2.1 Kết luận của probe (luồng gốc, redo chạy lại độc lập)

- Probe `/tmp/probe243-hit.ts`: 5 case (S1–S5) × 6 playhead (3,6 / 4,0 /
  4,5 / 6,0 / 7,9 / 8,0) so hit-logic với draw-logic —
  **30/30 KHOP, 0 LỆCH** (redo chạy lại 06:37Z trên #196).
- Kết quả: `flattenForPreview` ĐÃ dịch `outerStart` cho clip phẳng sau
  cặp biên (S1/S4 khớp đường vẽ ở mọi playhead, kể cả t = 3,6 trong cửa
  dịch [3,5, 4)) — phần này đã đúng sẵn, không còn gì để sửa ở
  outerStart.

### §2.2 Sửa thật còn lại — `preview.tsx` hitText mirror drawTextClip

- Lệch thật là chữ có motion track: `drawTextClip` cho tâm bám quỹ đạo
  (`interpolateTrackPoints`) còn `hitText` dùng tâm tĩnh từ
  `textClipVisual` — click đúng chữ đang chạy thì trượt tới ~200 px.
- Sửa (dòng ~8995): `hitText` nay mirror đúng guard + override của
  `drawTextClip` (chữ có `track`, trừ typewriter/karaoke/parity-ASS,
  thì `vis.cx/cy = interpolateTrackPoints(track.points, localT)`).
  `localT` đã là thời gian cục bộ sau plainShift nên chữ dịch sớm bởi
  cặp biên cũng bám đúng quỹ đạo.
- Kiểm chứng trên browser thật: click-test D7a/D7b (§3) — playhead 5 s,
  click vị trí tĩnh (0,5, 0,5) thì M KHÔNG được chọn, click vị trí quỹ
  đạo (0,35, 0,35) thì M được chọn.

## §3. Nợ 3 — Drill-in click-test trên browser thật (ĐẠT, 8/8)

- Script mới `apps/web/scripts/clicktest-drill-group243-pipe.mjs`
  (585 dòng, mẫu pipe đợt 27 K3; Chromium từ ms-playwright cache, điều
  khiển qua CDP pipe — KHÔNG dùng DOM mock; Xvfb :99, static server
  trên snapshot `dist` do waiter build; bundle kiểm tra chứa
  `moveNestedDeepInnerClips`, sha256[:16] = `69c2fe00e7be3029`).
  Kết quả JSON:
  `hidden_files/round243-p1/drill243-result.json` (không stage).
- **Run 1 (07:04Z): exit 2 — BLOCKER setup.** Seed bị
  `parseProjectText` loại toàn bộ (`subSpec: Không phải video-spec
  hợp lệ (version=undefined…)`) nên timeline trống (diag: autosave có
  seed nhưng 0 `.tl-clip`, duration 00:00.0). **Sửa seed:** subSpec
  thêm `version: "0.2.0"` + `meta` (đúng shape `nestClips` tạo ra).
  Đã xác minh `parseProjectText` trả ok:true sau sửa.
- **Run 2 (07:10Z): 6/8 — D3/D6 FAIL, D4 pass rỗng.** Kéo nhóm +1s
  đứng yên Δ = 0,000s. Chẩn đoán bằng debug probe (counter pointer
  event + gọi thuần `moveNestedDeepInnerClips`): UI nhận đủ event
  (pointermove x tăng đúng +5 px/bước, mousedown/click đủ), nhưng
  store trả error — **guard nguồn của cha (đợt 19 G2)**:
  seed cũ N [0,6) với content chỉ tới 4s (content end ≠ duration)
  là trạng thái app KHÔNG BAO GIỜ tạo ra (`nestClips` đặt duration =
  content end; `trimNestedClip` cấm kéo dài quá nguồn), và guard từ
  chối mọi lần dời đổi content end. **Đây là lỗi SEED, không phải lỗi
  sản phẩm — guard làm đúng thiết kế.** Sửa seed: thêm clip neo C
  "CCC" [4,6) trên track text thứ hai `st2` (không media) để content
  end = 6 = duration N.
- **Run 3 (07:20Z): 6/8 — D3 PASS, D4/D6 FAIL.** D3: ΔA = ΔB =
  +1,000s, autosave A = 1, B = 3 (đúng). D4 kéo +3s lại dời thêm +1s
  (A/B → [2,4)/[4,6)) thay vì đứng yên như kỳ vọng cũ. Nguyên nhân:
  kéo chuột áp từng bước pointermove (mỗi bước là 1 lần move tuyệt
  đối); bước nào vượt mép thì store từ chối nguyên tử bước đó, nhóm
  dừng ở bước hợp lệ cuối — hành vi đúng của editor (giống tầng
  ngoài), kỳ vọng "đứng yên hoàn toàn" của bản test cũ là SAI.
  **Sửa kỳ vọng D4:** nhóm dừng sát mép (cùng delta +1s, B chạm đúng
  6s, không vượt); D6 kỳ vọng [2,4)/[4,6).
- **Run 4 (07:21Z): 8/8 PASS, exit 0.** D1 double-click N mở drill
  (breadcrumb "N" + A/B hiện); D2 click A + Shift+click B chọn cả
  nhóm; D3 kéo nhóm +1s (ΔA = ΔB = 1,000s, autosave A = 1, B = 3);
  D4 kéo +3s dừng sát mép (ΔA = ΔB = 1,000s, B.end = 6,000s); D5 nút
  Thoát (breadcrumb biến mất, N về tầng ngoài); D6 vào lại drill giữ
  [2,4)/[4,6); D7a click tĩnh M không chọn; D7b click quỹ đạo M được
  chọn. Không page exception nào. (Scrub playhead 5s: handleRaw =
  4,89 — sai số click ruler, chỉ ghi log, không ảnh hưởng case.)

## §4. Hồi quy đầy đủ (waiter 20955 chạy 06:57:58–06:59:07Z sau khi DECODE gỡ + redo chạy lại adjsplit)

| Suite | Kết quả |
|---|---|
| `tsc --noEmit` (apps/web) | 0 lỗi (redo đo lại 06:36Z trên #196) |
| `vite build` | exit 0 (06:57:58–06:58:13Z) |
| nestedPreview (243 P1: 9 test mới) | **64/64** |
| nestUtils (kéo nhóm drill + guard nguồn) | **41/41** |
| video-spec nested | **64/64** |
| group-drag render thật 242 | **18/18** |
| render nested (test_nested_render.js) | 24/24 |
| r3 | 43/43 |
| e2e nested | 28 pass, 0 fail |
| duck240 | 17/17 |
| shift241 | 17/17 |
| parity241 | 16/16 |
| adj-scope241 | 8/8 |
| **adjsplit243 (nợ 1)** | **27/27** (lần 2 sau sửa mô hình đo; lần 1: 24/27 — xem §1.2) |
| probe hit-matrix plainShift (nợ 2) | **30/30 KHOP** |
| drill click-test browser thật (nợ 3) | **8/8, exit 0** |

KHÔNG số E mới. Không file nào khác trong repo bị đổi.

## §5. Gate DECODE/W1 + vi phạm tự báo

- **F-243-P1-1 (tự báo, 1 sự kiện):** `server/render/src/
  test_nested_adjsplit243.js` mtime **06:18:02.910Z**, lọt cửa DECODE
  ~1 s (marker lên từ 06:18:01Z theo ghi chú luồng gốc). File này do
  luồng gốc viết; redo chỉ sửa nó SAU khi marker gỡ (mtime mới
  07:04:01Z).
- Cửa DECODE đợt 243: marker lên 06:18:01Z, gỡ ~06:57Z (poll 38 của
  waiter vẫn BLOCKED 06:56:58Z; redo kiểm vắng 06:57:53Z). Waiter
  20955 (`bash /tmp/wait-and-run243.sh`, bắt đầu 06:19:57Z) poll mỗi
  phút, GATE CLEAR sau 39 phút lúc 06:57:58Z, chạy xong toàn bộ suite
  06:59:07Z ("waiter done"). Timeout waiter ~07:14:57Z — không chạm.
- **Redo KHÔNG ghi file repo nào khi marker còn hiện** (ghi đầu tiên
  của redo: sửa `test_nested_adjsplit243.js` 07:03Z sau gate-check
  CLEAR 07:03:16Z; copy pipe click-test 07:04Z; script debug tạm
  07:07–07:17Z đã XOÁ khỏi repo trước khi nộp cờ). W1-ACTIVE vắng
  suốt phiên redo. Render chạy lại của redo dưới watcher cờ
  (`run-heavy243.sh`): 0 dòng FLAG-HIEN (file flags không sinh —
  không có lần nào marker hiện trong lúc render).
- Đồng hồ tường chạy NHANH ~33 s (ghi chú đứng).

## §6. Ghi chú cho T10 / parent

1. **Đính chính đo đứng (mới, áp cho mọi test render sau này):**
   gốc thời gian của WAV giải mã từ MP4 là **firstPts** (packet đầu,
   gồm priming AAC ~21,3 ms trước t=0), KHÔNG phải start_time.
   start_time chỉ để đối chiếu (|Δ| ≤ 0,05 s). Ngoài ra mô hình gain
   dự báo phải tính lượng tử `volume eval=frame` (1024 mẫu @48k) khi
   render dùng expression gain — nếu không, cửa sổ fade sẽ lệch tới
   ~10% trong khi sản phẩm vẫn đúng.
2. **Ngưỡng MAD cho đối chứng karaoke:** chữ nhỏ trên frame nhỏ thì
   MAD tối đa chỉ ~1,7 (đổi 1 kênh màu trên ~1/6 diện tích) — ngưỡng
   cũ > 5 là sai hiệu chuẩn; nền nhiễu MAD(B,B0) = 0,000 là mốc đối
   chiếu đúng.
3. **Seed click-test drill:** subSpec phải là video-spec hợp lệ
   (version + meta) nếu không cả spec bị loại lặng lẽ; và nested
   trong seed phải giữ bất biến duration = content end (thêm clip
   neo nếu cần), nếu không guard nguồn đợt 19 G2 sẽ chặn mọi lần
   kéo — đó là hành vi đúng, không phải bug.
4. **Kỳ vọng D4:** kéo nhóm vượt mép thì nhóm dừng sát mép (từng
   bước pointermove áp tuyệt đối), không đứng yên hoàn toàn; tính
   nguyên tử đúng ở cấp 1 lần move (store trả error → spec giữ
   nguyên), đã có unit test nestUtils 41/41 chứng minh.
5. **F-243-P1-1** là vi phạm duy nhất của P1 đợt này (xem §5).

## §7. Phụ lục — reboot #195→#196 + trạng thái trên đĩa lúc redo nhận việc

- Reboot **#195→#196 lúc 05:49:08Z (lần thứ 15 liên tiếp)**; #195 sống
  7.969 s (1796536148 − 1796528179); boot #196 btime 1796536148,
  boot_id `a8b69959-304b-442b-954c-d167b9ed5c90` (luồng gốc xác minh
  trực tiếp 06:32Z; redo không đo lại vì không ảnh hưởng verdict).
- **Không phép đo nào mất vì reboot:** lúc reboot (05:49:08Z) P1 chưa
  chạy gì nặng (chỉ đọc code + probe chẩn đoán); lần ghi repo đầu tiên
  06:06:35Z (SAU reboot); vite build / test render / click-test đều
  chưa chạy lúc reboot. `/tmp` MẤT 1 file do tmpfs wipe:
  `/tmp/probe243-plainshift.ts` — kết luận của probe còn qua test
  invariant trong repo (nestedPreview 64/64) + probe hit-matrix 30/30
  (cả hai đều đo TRÊN #196, redo chạy lại độc lập).
- 4 file repo của luồng gốc, redo kiểm độc lập bằng md5 (khớp ghi chú
  luồng gốc từng file):
  - `apps/web/src/lib/nestedPreview.ts` — 06:06:35Z, md5
    `43d6930fb79c3cadd646dd27e5e546e1`, `trimRight` ×9.
  - `apps/web/src/preview.tsx` — 06:11:19Z, md5
    `7de5645103c5462be51d628d0a5a21ee`, fix hitText dòng 8995.
  - `apps/web/src/lib/nestedPreview.test.ts` — 06:12:42Z, md5
    `e683b772f6009c8dc43f48c13661339c`, mục "243 P1" ×1 (9 test).
  - `server/render/src/test_nested_adjsplit243.js` — 06:18:02Z (gốc),
    md5 `8ddf7435e430f123cccbd4b7522f18bc`, `start_time` ×6; redo sửa
    mô hình đo sau khi gate clear (mtime 07:04:01Z).
- File mới của redo: `apps/web/scripts/
  clicktest-drill-group243-pipe.mjs` (md5 `c6548d7defe1f786e4f3c17bc897c5c5`,
  29.007 byte lúc nộp). Script debug tạm (`drill-debug243.mjs`,
  `drill-debug2-243.mjs`) đã xoá khỏi repo, không stage.
- Số ADOPTED đợt 242 (parent đóng 12:31 +07 06/12): đợt 242 =
  13/41/40/30; 111–242 = 1.417/4.343/3.903/3.687; chờ push 204–242 =
  480/2.415/2.320/2.280; tổng 1–242 = 2.065/10.213/6.670/6.670;
  (q) parent-242 = 19 → T10-243 = 20. DECODE đợt 242: chuỗi 46 → 50.

## §8. File stage (batch P1-243)

Paths file: `~/workspace/repo-1-push/paths-loop/phase9-round243-p1.txt`
(NUL-delimited, 7 entry):

- `apps/web/src/lib/nestedPreview.ts` (sửa — splitClipByAdjustments dịch attachment + `trimRight: false`)
- `apps/web/src/preview.tsx` (sửa — hitText mirror drawTextClip cho chữ có motion track)
- `apps/web/src/lib/nestedPreview.test.ts` (sửa — 9 test mới "243 P1")
- `server/render/src/test_nested_adjsplit243.js` (mới — render thật adjsplit 27/27; redo đính chính mô hình đo)
- `apps/web/scripts/clicktest-drill-group243-pipe.mjs` (mới — click-test drill-in 8/8)
- `docs/PHASE9_ROUND243_P1_LIMITS.md` (mới — bản này)
- `docs/PHASE9_ROUND243_P1_LIMITS.md.done` (mới — cờ 0 byte)

KHÔNG binary, KHÔNG đường dẫn tuyệt đối ngoài repo-1, KHÔNG tiền tố
`repo-1/`. KHÔNG push, KHÔNG release/tag. License sạch (không dùng
nguồn ngoài).
