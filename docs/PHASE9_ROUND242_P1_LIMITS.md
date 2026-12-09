# P1-242 — Nested clips phase 3: kéo nhóm khi drill + key i18n breadcrumb

**Verdict: HOÀN THÀNH.** Kéo nhóm (group drag) khi drill-in ĐÃ BẬT — dời
nhiều clip con cùng delta, giữ offset tương đối, nguyên tử (1 clip kẹt
thì cả nhóm đứng yên); key i18n cho toàn bộ chuỗi breadcrumb drill-in
ĐÃ XONG (7 key mới, vi/en khớp); render thật chứng minh nhóm dời đúng
(RMS + tần số đảo 440↔880 Hz); hồi quy đầy đủ xanh. **0 vi phạm gate
trong đợt này** (DECODE lên 02:54Z giữa lúc chạy test render — script
tự dừng exit 2, không render trong cửa; chạy lại sau khi marker gỡ
03:26:16Z — xem §5).

## §1. Kéo nhóm khi drill-in (nhiệm vụ chính — ĐẠT)

### §1.1 Hàm thuần — `moveNestedDeepInnerClips` (mới, nestUtils.ts)

- Dời nhiều clip lá ở cấp sâu cùng một delta (giữ offset tương đối),
  cùng ngữ nghĩa với `moveClipsBy` tầng ngoài (R1-052), chỉ khác tầng
  chứa là subSpec sâu (host/top/chainIds như `updateNestedDeepInnerClip`).
- **Nguyên tử:** áp lần lượt hàm đơn lên bản sao làm việc; clip nào bị
  chặn (đè clip khác, vượt ngoài nested, co nguồn cha khi cha không ghi
  trim) thì trả `{ error }` và caller giữ spec cũ — KHÔNG commit nửa vời.
  Khác `moveClipsBy` tầng ngoài (clip kẹt đứng yên, clip còn lại vẫn
  dời): ở đây không làm vậy vì rebuild cây sâu theo từng clip đã dời sẽ
  đổi guard nguồn/đè cho clip sau, khó đảm bảo "cả nhóm cùng delta".
- **Thứ tự áp có chủ đích (bẫy đã gặp khi viết test):** clip kề nhau
  dời cùng chiều — clip đi sau phải dời vào đúng chỗ clip đi trước vừa
  bỏ trống (vd: A [0,1), B [1,2) cùng +0,5: B dời trước lên [1,5, 2,5)
  rồi A mới vào [0,5, 1,5) được; áp ngược thì A đè lên vị trí CŨ của B
  và bị từ chối oan). Dời phải → target start GIẢM dần; dời trái →
  TĂNG dần. Mỗi bước vẫn qua đủ guard của hàm đơn.
- `snap` tuỳ chọn (store truyền `snapToFrame`, giống tham số snap của
  `moveClipsBy`); start kẹp `Math.max(0, …)` như tầng ngoài — clip ở
  sát mép trái bị kẹp về 0 thay vì từ chối cả nhóm (dx đã snap theo
  clip chính nên chỉ xảy ra khi clip khác ở sát mép hơn; offset khi đó
  KHÔNG giữ nguyên — ghi rõ, giống hành vi tầng ngoài).
- Dời thuần (chỉ start, duration không đổi) nên `dxStart == dxEnd` →
  KHÔNG bao giờ cắt speed curve (`curveDropped` luôn 0); không đặt
  curve nên không chạm cổng hai tầng. KHÔNG kiểm tra track khoá của tầng
  chứa sâu (giống hàm đơn — chỉ host ngoài có khái niệm khoá ở tầng
  store) — ghi rõ là giới hạn chung, không phải bug mới.
- `resolveDrillView` thêm tham số tuỳ chọn `rootLabel = "Timeline"`
  (mặc định giữ test thuần cũ + caller chỉ dùng tracks/ánh xạ không đổi).

### §1.2 Store + Timeline

- `store.ts`: action mới `moveNestedDeepInnerClipsBy` (interface +
  implementation) — lỗi hai tầng thì toast + trả check như hàm đơn; lỗi
  khác thì `ok:false` lặng lẽ (kéo bị chặn thì nhóm đứng yên, giống
  tầng ngoài); thành công thì 1 bước undo, label nhóm
  (`nested.histMoveGroupDeep`) khi > 1 clip, label cũ
  (`timeline.histEditDeepChild`) khi 1 clip để lịch sử undo của kéo đơn
  trong drill không đổi so với đợt 241; mergeKey
  `movesel-nested:<topId>:<clipIds>` như `moveSelectionBy`.
- `Timeline.tsx`: nhánh drill trong `onMove` nay gọi
  `moveNestedDeepInnerClipsBy` cho cả kéo 1 clip lẫn kéo nhóm (dx snap
  theo clip chính rồi áp cùng delta cho cả nhóm — giống hệt đường phẳng);
  bỏ nhánh `drag.items.length !== 1` tắt nhóm của đợt 241. Trim trong
  drill vẫn đơn-clip (không đổi). `beginBodyDrag` đã dựng `drag.items`
  từ selection trên viewTracks từ đợt 241 nên chọn nhiều clip
  (Shift/Ctrl+click) trong drill hoạt động không cần sửa thêm.
- Giới hạn (ghi rõ): kéo nhóm sang trái khi clip đuôi LÀ clip duy nhất
  định nghĩa độ dài nguồn của cha (cha không trim) thì guard nguồn cha
  chặn cả nhóm (kế thừa hàm đơn — test §4 chứng minh); cha có trim thì
  được nếu nguồn mới vẫn ≥ trim.out. Kẹp mép trái (xem §1.1). Caption
  follow/unlink không áp cho lá nested (giống hàm đơn — ngoài phạm vi).

### §1.3 Kiểm chứng bằng render thật — `test_nested_groupdrag242.js` (mới)

- Spec D=6 s, nested N host start 0/duration 6/in 0/speed 1; subSpec:
  video đỏ [0,3) + xanh [3,6); audio A toneA 440 Hz [0,2), B toneB
  880 Hz [2,4). Nhóm [A,B] dời +1 s (đúng kết quả hàm thuần đã chứng
  minh bằng vitest): A [1,3), B [3,5), offset B−A giữ 2 s; video không
  đổi. Render 3 MP4 thật: nested-trước, nested-sau, phẳng-sau.
- Áp QUY TẮC ĐO ĐỨNG MỚI (parent, §14.2-241 (l)): off = ffprobe audio
  stream `start_time`; đồng thời đọc pts gói audio đầu để đối chiếu.
  Kết quả đo trên cả 3 MP4: **`start_time = 0` và `firstPts =
  −0,021333 s` cho cả 3** (chênh đúng priming AAC 0,021333 s ≤ 0,05 s
  — G3 PASS). Lưu ý trung thực: khác trường hợp đợt 241 (start_time
  0,978 s — track audio bắt đầu ở ~1 s), ở đây track audio bắt đầu ở
  0 s với khoảng câm dẫn (tone sau kéo bắt đầu ở 1 s nhưng MP4 vẫn ghi
  câm từ 0), nên off = 0 là đúng theo quy tắc; mọi cửa sổ cách mép tone
  ≥ 0,2 s nên chênh 21 ms cũng không đổi được verdict nào.
- **18/18 check PASS** (chạy lại 03:26:16–03:26:24Z sau khi marker gỡ):

| Cửa sổ | Trước kéo | Sau kéo |
|---|---|---|
| W1 [0,2, 0,8) | tone A −21,097/−21,061 dB, f = 440 Hz | CÂM (−inf/−inf) |
| W2 [4,2, 4,8) | CÂM (−inf/−inf) | tone B −24,088/−24,088 dB, f = 879 Hz |
| W3 [2,2, 2,8) | tone B −24,111 dB, f = 880 Hz | tone A −21,080 dB, f = 439 Hz |
| W4 [1,2, 1,8) | tone A f = 440 Hz | tone A f = 440 Hz (đối chứng) |

  W3 tần số ĐẢO 880 → 440 Hz chứng tỏ CẢ HAI clip cùng dời (không
  phải chỉ 1 clip). **Nested-sau ↔ phẳng-sau: max |Δ| = 0,0000 dB**
  cả 3 cửa sổ × 2 kênh. Offset B−A giữ 2 s ở mức JSON (G9).
  Duration cả 3 ≈ 6 s (G2).

## §2. Key i18n cho breadcrumb nested (ĐẠT)

- 7 key mới trong `nested.*` (vi.json + en.json, đủ cả hai, 2789 key
  mỗi file, parity 100%): `breadcrumbRoot` ("Timeline"),
  `breadcrumbAria`, `breadcrumbExit` ("↑ Thoát"/"↑ Exit"),
  `breadcrumbExitTitle`, `breadcrumbHint` (nay ghi "Chọn nhiều clip để
  kéo cả nhóm"), `openOnTimeline`, `histMoveGroupDeep`.
- `Timeline.tsx`: aria-label breadcrumb, nút Thoát (label + title),
  hint — đều qua `i18nT`; nhãn gốc qua `resolveDrillView(…, i18nT(
  "nested.breadcrumbRoot"))`; `useLang()` đã có sẵn trong Timeline nên
  đổi ngôn ngữ re-render đúng. `NestedClipPanel.tsx`: nút "Mở trên
  timeline" → `nested.openOnTimeline`.
- Chuỗi hard-code tiếng Việt còn lại trong cụm drill-in: KHÔNG còn
  (breadcrumb + hint + nút panel + nút Thoát đã qua i18n; tên các cấp
  breadcrumb là tên clip do user đặt — không dịch, đúng như tầng ngoài).

## §3. Củng cố — chạy lại toàn bộ suite nested + parity

| Suite | Kết quả |
|---|---|
| `nestUtils.test.ts` (32 cũ + 9 mới) | 41/41 |
| `nestedPreview.test.ts` | 55/55 |
| `packages/video-spec/src/nested.test.ts` | 64/64 |
| `test_nested_render.js` (render thật) | 24/24 |
| `test_nested_r3.js` | 43/43 |
| `test_nested_e2e.js` | 28/28 |
| `test_nested_duck240.js` | 17/17 |
| `test_nested_shift241.js` | 17/17 |
| `test_nested_parity241.js` (16/16, quy tắc đo mới) | 16/16 |
| `test_nested_adj_scope241.js` | 8/8 |
| `test_nested_groupdrag242.js` (mới) | 18/18 |
| `npx tsc --noEmit` (apps/web) | 0 lỗi |
| `npx vite build` | exit 0 (8,70 s) |

## §4. Test mới trong nestUtils.test.ts (9 test, 41/41)

Fixture nhóm: nested N [0,6) không trim; sa: A [0,1), B [3,4),
C [5,6); sv: R [0,3), U [3,5); st: T text [1,2).

1. Dời [A,B] +1 s: A [1,2), B [4,5), offset B−A giữ 3; C/T/R/U không đổi; curveDropped 0.
2. Nhóm xuyên 2 track [A audio, T text] +0,5 s: cả hai dời đúng, B không đổi.
3. [A,B] +2,5 s (B kết thúc 6,5 > 6) → error; spec gốc KHÔNG bị mutate.
4. [A,B] +1,5 s (B đè C) → error; A đơn +2,5 s (đè B) → error.
5. Kéo clip đuôi C sang trái −1 s → error (guard nguồn cha, cha không trim).
6. Cha có trim {in:0, out:4}, duration 4: kéo B sang trái −1 s ĐƯỢC (nguồn mới 4 ≥ trim.out 4).
7. Nhóm 2 cấp qua chainIds ["n2"]: D [0,1) → [0,5, 1,5), E [1,2) → [1,5, 2,5) — clip kề nhau dời cùng chiều (chứng minh thứ tự áp §1.1).
8. dx=0 / nhóm rỗng → spec không đổi.
9. `resolveDrillView` rootLabel: mặc định "Timeline", truyền "Dòng thời gian" thì nhãn gốc đổi đúng, số cấp không đổi.

## §5. Gate DECODE/W1 — 0 vi phạm trong đợt này

- DECODE-MEASURING lên lúc 02:54Z (giữa lúc chạy test render lần đầu,
  ~02:55Z). Script `test_nested_groupdrag242.js` tự kiểm gate trước mỗi
  lần render và DỪNG ngay (exit 2, "GATE-BLOCKED") — KHÔNG render nào
  chạy trong cửa, KHÔNG ghi file repo nào trong cửa. Marker gỡ lúc
  ~03:26Z (waiter poll #26 thấy gate CLEAR 03:26:16Z — cửa dài ~32 phút,
  02:54 → 03:26Z); waiter chạy lại groupdrag242 + 7 suite hồi quy render
  03:26:16–03:27:09Z, gate-check VẮNG trước mỗi suite.
- Mọi lần ghi file repo trong đợt này đều gate-check VẮNG trước
  (gate242.sh exit 0) — lần ghi cuối cùng trước khi marker lên: script
  test groupdrag242 lúc ~02:53Z (gate CLEAR 02:53:44Z). Sau khi marker
  gỡ, mọi lần ghi/render đều gate-check VẮNG (ghi LIMITS này 03:28Z+).
- Chuỗi DECODE: do T10-242 phán.

## §6. Nguồn gốc / provenance

- §14.2-241 đọc trực tiếp trên đĩa (agg-241 73.372 B / `30bba8a5`,
  317 dòng, 17 bullet (a)–(q) — KHỚP bản parent đóng 09:25 +07 06/12);
  (b) ghi "còn nợ kéo nhóm khi drill + key i18n breadcrumb" — đúng 2
  nhiệm vụ đợt này; (l) quy tắc đo đứng MỚI đã áp (§1.3).
- P1-241 LIMITS đọc trực tiếp (18.457 B / `f0cd546c` sau bổ sung §9);
  media render tái dùng từ `hidden_files/round240-p1/media` (cùng file
  P1-240/P1-241 đã dùng).
- Không có điền sẵn trong đợt 242 (P1 không viết aggregate/GAP/
  MEMORY.md/log).

## §7. Chưa làm / nợ / không gán số E mới

- KHÔNG gán số E mới (không phát hiện lỗi mới). KHÔNG phát hiện bug
  render mới nên không đặt số R-242-x.
- Nợ kề (không thuộc brief, ghi lại): `splitClipByAdjustments`
  (preview) vẫn chưa dịch attachment khi cắt đoạn bởi adjustment (nợ
  P1-241 §7); clip phẳng tầng ngoài bị dịch sớm bởi transition qua biên
  (plainShift) chưa phản ánh trong hit-test (nợ P1-241 §1.2); track con
  trong drill bị khoá vẫn kéo được (giới hạn chung của cả hàm đơn lẫn
  hàm nhóm — xem §1.1; cần quyết có chặn ở tầng store hay không trước
  khi sửa).
- Drill-in chưa có test click-test trên browser thật (chỉ unit pure +
  tsc + build + render thật) — nợ từ đợt 241, vẫn mở.

## §8. File stage (N file)

- `docs/PHASE9_ROUND242_P1_LIMITS.md` (file này)
- `docs/PHASE9_ROUND242_P1_LIMITS.md.done` (0 byte)
- `server/render/src/test_nested_groupdrag242.js` (mới)
- `apps/web/src/components/nested/nestUtils.ts` (moveNestedDeepInnerClips + rootLabel)
- `apps/web/src/components/nested/nestUtils.test.ts` (+9 test)
- `apps/web/src/store.ts` (action moveNestedDeepInnerClipsBy)
- `apps/web/src/Timeline.tsx` (kéo nhóm khi drill + i18n breadcrumb)
- `apps/web/src/components/nested/NestedClipPanel.tsx` (nút qua i18n)
- `apps/web/src/i18n/vi.json` (7 key nested.*)
- `apps/web/src/i18n/en.json` (7 key nested.*)
- `apps/web/src/components/nested/NESTED_UI_LIMITS.md` (ghi chú key breadcrumb đợt 242)

**Tổng: 11 đường dẫn trong paths file.**
