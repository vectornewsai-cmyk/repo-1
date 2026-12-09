# PHASE9_ROUND204_P3_LIMITS.md — P3 đợt 204: đo trực tiếp gap khi tick đói quá cửa sổ overlap 0,1 s (dư F-201-P3-2) + kiểm lại N11b-longA dưới tải thường

**Verdict: GAP TICK-ĐÓI TÁI HIỆN ĐƯỢC — 2 gap nối đoạn giữa cửa sổ (116–181 ms + ~155 ms) dưới tải đói, + im lặng 2,05 s tại mép cửa sổ do decode rebuild chậm dưới tải (9.403 ms). KHÔNG TRIỂN KHAI schedule-ahead đợt này: đắt, chỉ giảm nhẹ, không sửa được im lặng rebuild — giữ làm nợ (xem §6). N11b-longA dưới tải thường: ĐẠT (4.984 ms ≤ bar 5.000 ms).**
Sim replay tick thật qua wiring thật (phương pháp sim203): pass tải thường **0 gap** (cả 2 thứ tự tick); pass đói-đúng-lúc-phát **2 gap robust giữa cửa sổ** (ph 279,7 + ph 274,43, đều trong lúc hog chạy) + 1 gap 47 ms chỉ ở 1 thứ tự + 1 gap 3,1 ms tại mép cửa sổ (phần tick-delay của im lặng rebuild). Headed đối chiếu: lỗ recorder 978 ms wall ôm trọn điểm nối ph 279,7; tick restart rơi trong khoảng 189 ms wall tại ph 274,43; **122 record RMS=0 liên tiếp** tại mép cửa sổ (đo trực tiếp, không qua sim).

Đợt 204 mở lượt cron 12:35:51 +07 28/11/2026. Quyết parent (a6)-203 + (r)-203 (3): "schedule-ahead (nợ tùy chọn — đo trực tiếp gap khi tick đói quá cửa sổ overlap 0,1 s)". F-201-P3-2 đã ĐÓNG ở (a6)-203; đây là dư tick-đói của nó, đo trực tiếp lần đầu.

## §1. Thiết kế đo — vì sao phải đo bằng sim replay, không chỉ RMS headed

- **Bẫy của thước RMS headed (phát hiện đợt này):** recorder (`setInterval` 10 ms trong trang) và tick preview (rAF) CHUNG main thread bị đói — thread block thì cả hai đều không chạy, nên recorder mù đúng khoảng im lặng cần đo (im lặng rơi gọn giữa 2 mẫu kề). Bằng chứng: pass starved2 có 143 khoảng mẫu >100 ms (max 1.099 ms) nhưng chỉ 1 đoạn RMS=0 được ghi trực tiếp (im lặng rebuild, §5); 2 gap nối đoạn 116–181 ms đều rơi giữa 2 mẫu (xem §4.3).
- **Thiết kế 3 pass headed longA-300s (cùng video, cùng bundle `index-DRK8soQ6.js` trước→sau cả 3 pass):**
  - **A — normal (40 s):** tải thường, kiểm lại N11b + baseline gap.
  - **B — starved (40 s):** 2 hog node bận spawn NGAY sau khi bấm ngược (đói cả lúc decode).
  - **C — starved2 (60 s):** 2 hog spawn sau delay 25 s (đói ĐÚNG LÚC ĐANG PHÁT, decode đã xong) — pass quyết định cho dư tick-đói.
  - Hog: `node -e "while(true){Math.sqrt(Math.random())}"` × 2 (VM 1,5 CPU chia sẻ → bão hòa CPU).
- **Sim replay (`sim204.ts`, phương pháp sim203):** replay mẫu tick thật (tick/holdStop/ph/ctxT từng record) qua class `ReverseAudioWiring` THẬT, render WAV tone tuần hoàn f=300+270·(t mod 10) (khớp file longA), đo gap ≥2 ms (|out|<0,0039). Hai thứ tự tick (adv-first / hold-first) kiểm robust với giả định vị trí tick trong khoảng ghi. Loại trừ gap khởi động (trước đoạn đầu + 500 ms) + gap đuôi render.
- **W1-guard (mới, rút kinh nghiệm VI PHẠM NHẸ của P3-203 trong W1a):** probe không chạy khi `W1-ACTIVE` đang có; trong lúc ghi poll 1 s/lần — W1 mở giữa chừng thì kill hog + dừng ghi ngay, chờ W1 xóa rồi mới ghi JSON (tối đa 600 s). Cả 3 pass: `abortedW1=false`, `wroteDuringW1=false` (không W1 nào mở trong lúc đo; kiểm `W1-ACTIVE` trước mỗi pass + trước mỗi lần ghi file).

## §2. Pass A — normal: N11b ĐẠT, 0 gap (baseline)

| | 203 chạy lại (tải thường) | **204 pass A (tải thường)** |
|---|---|---|
| records / sounding | 1402 / 1228 | **1133 / 925** |
| load lúc mở → cuối | 1,06 → 1,11 | **2,59 → 1,71** |
| decode cửa sổ đầu (N11b) | 2.798 ms | **4.984 ms (bar 5.000 ms — ĐẠT, biên 16 ms)** |
| load cửa sổ đầu (t−click) | 3.567 ms | 6.086 ms |
| RMS=0 / rms<0,1 sau tiếng đầu | 0 / 0 | **0 / 0** |
| restart Δ / restartExact Δ | 50 / 20 | **59 / 5** |
| drift med/p90/max | 0,115/0,289/0,470 | 0,137/0,463/**0,811** (xem dưới) |
| holdMaxSec | 1,698 s | 2,699 s |
| sample interval med/max | 14,6 ms / — | 16,3 ms / 549,5 ms |
| sim replay (2 thứ tự) | 0 gap | **0 gap** |

- **N11b ĐẠT nhưng sát bar:** 4.984 ms (đọc tại record partial 0→1, `lastWindowDecodeMs`) — tải lúc đo cao hơn 203 (2,59 vs 1,06) nên decode chậm hơn (2.798 → 4.984 ms); vẫn trong bar 5.000 ms theo quyết (a6)-202 (bar chỉ áp tải thường). **Caveat:** biên chỉ 16 ms — lần đo tải thường sau nếu tải lúc mở ≥ ~3 có thể vượt bar mà không phải thoái hóa code (decode tăng theo tải, đã chứng minh §4.1 đợt 203).
- **Drift max 0,811 s là artifact hold-loop, không phải lag thật:** 87 record |drift|>0,5 đều trong hold dài (ph đứng yên 290,47, peakHz ~2.972 Hz của đoạn lặp — thước peakHz/ph vô nghĩa khi C3-loop lặp cùng đoạn trong hold; đã ghi nợ thước waveform §7.2 đợt 203). Drift ngoài hold: med 0,137 / p90 0,463 — trong bar 0,5 s.
- restartExact chỉ Δ=5 (203: 20): drift trung vị 0,137 s > dung sai 0,12 s nên đa số nối đoạn qua restart re-sync — vẫn khởi đoạn ngay trong cửa sổ overlap nên không gap (0 RMS=0).

## §3. Pass B — starved (hog từ lúc bấm): đói cả decode, gap sim CHỈ LÀ artifact khởi động

| | **204 pass B (starved)** |
|---|---|
| records / sounding | 668 / 400 |
| load lúc mở → giữa pass | 7,40 → 9,50 |
| tick Δ / restartExact Δ | 439 / **0** |
| RMS=0 / rms<0,1 sau tiếng đầu (headed) | **0 / 0** |
| decode cửa sổ đầu (N11b) | **14.770 ms** (dưới tải 7,4–9,5 — bar không áp) |
| tiếng đầu | idx 268 (+17.133 ms wall sau click — decode chậm) |
| sample interval med/max | 31,1 ms / 2.287 ms (max ở khởi động) |
| holdMaxSec | 5,010 s |
| sim replay adv / hold | **0 gap** / 2 gap (283,4 + 33,7 ms) |

- **2 gap của sim hold-first KHÔNG TÍNH — artifact khởi động:** cả hai ở relCtxT 1,26 s / 2,04 s, ph 300,43, trong khi tiếng đầu THẬT ở relCtxT 8,43 s (headed playOk=0, rms=0 suốt giai đoạn đó — cửa sổ còn đang decode 14.770 ms). Sim decode giả tức thì nên bắt đầu phát sớm hơn thật ~8 s ctxT; khoảng đói tick 1,03 s ctxT (chỉ 1 tick, relCtxT 1,025→2,061) rơi vào giai đoạn đó. Trong lúc phát thật (sau relCtxT 8,43 s), cả 2 thứ tự sim đều **0 gap**. Bài học thiết kế: đói từ lúc bấm làm nhiễm decode, không đo được đói-lúc-phát — nên mới cần pass C (delay hog).
- restartExact Δ=0: drift trung vị 0,222 s > dung sai — mọi nối đoạn đều re-sync, nhưng vẫn trong cửa sổ overlap nên không gap (chỉ khi tick đói QUÁ cửa sổ mới hở — pass C đo đúng trường hợp này).

## §4. Pass C — starved2 (hog delay 25 s, đói đúng lúc đang phát): GAP TÁI HIỆN

### 4.1 Headed — tick đói thật, recorder mù đúng chỗ cần đo

| | pre-hog (25 s đầu) | **hog (36 s sau)** |
|---|---|---|
| sample interval med / max | 16,1 ms / 500,7 ms | **27,8 ms / 1.098,7 ms** |
| khoảng mẫu >100 ms | 42 | **101** |
| tick rate | 19,3 /s | **10,5 /s (giảm 46%)** |
| load trước hog | 1,86 | (load1 cuối 1,32 — tải nền của đợt giảm trong lúc hog chạy; xem §7.4) |

- Headed: 0 record RMS=0 / rms<0,1 sau tiếng đầu NGOÀI im lặng rebuild (§5) — nhưng đó là mù thước (§1), không phải bằng chứng không gap. Tick rate giảm gần nửa + 101 khoảng mẫu >100 ms chứng minh thread đói thật trong lúc phát.
- restart Δ=78, restartExact Δ=2, playOk Δ=106, playFalse Δ=2, playClamped Δ=3, windowRebuilds Δ=1, holdMaxSec 2,331 s; drift med/p90/max 0,174/0,437/1,363 (max lại artifact hold-loop như §2).

### 4.2 Sim replay — 2 gap nối đoạn robust giữa cửa sổ

| Gap (startMs relCtxT, dur) | adv-first | hold-first | ph | Kết luận |
|---|---|---|---|---|
| ~25,1 s, 47,2 ms | có | không | 280,13 | **chỉ 1 thứ tự — có thể, chưa khẳng định** |
| ~25,7 s, **181,5 / 116,2 ms** | có | có | **279,7** | **ROBUST — gap thật** |
| ~28,3 s, **155,2 / 155,2 ms** | có | có | **274,43** | **ROBUST — gap thật (caveat cỡ ±~100 ms, xem §4.3)** |
| ~32,6 s, 3,1 / 3,1 ms | có | có | 270,43 | phần tick-delay của im lặng rebuild (§5) |

- Tổng im lặng nối đoạn (trừ rebuild): adv 387 ms / hold 274,5 ms trong 34,4 s ctxT phát ngược dưới hog. Cả 2 gap robust đều GIỮA cửa sổ ([270,6; 300,16]) — đúng dư "tick đói quá cửa sổ overlap 0,1 s", không phải biên cửa sổ.
- Ngưỡng tai 3 ms (LIMITS 201 §1.1): 116–181 ms nghe rõ (~40–60× ngưỡng).

### 4.3 Đối chiếu headed từng gap

- **Gap ph 279,7:** headed idx 925 (relCtxT 25,391, ph 280, rms 0,314, tick 679, playOk 79) → idx 926 (relCtxT 26,021, ph 279,7, rms 0,314, tick 681, playOk 80): **lỗ recorder 978 ms wall / 630 ms ctxT ôm trọn điểm nối** — trong khoảng đó chỉ 2 tick chạy và 1 đoạn bắt đầu; im lặng 116–181 ms rơi gọn giữa 2 mẫu nên recorder không thấy. Đây là bằng chứng trực tiếp cho cơ chế mù thước (§1) + đối chiếu độc lập cho gap sim.
- **Gap ph 274,43:** headed idx 967/968 (relCtxT 28,372, ph 275,53, rms 0,2095 — dip so với trung vị 0,317) → idx 969 (relCtxT 28,450, ph 274,43, rms 0,4301, tick 706→707, playOk 91→92, restart 66→67): tick restart rơi trong khoảng 189 ms wall; **caveat:** rms 0,2095 tại 28,372 nằm trong cửa sổ gap của sim (28,256–28,412) — đoạn cũ có thể vẫn kêu tới ~28,37 (vị trí tick trong khoảng ghi lệch ±~100 ms ctxT) nên **cỡ thật của gap này chỉ khẳng định được trong khoảng ~50–155 ms**, không chốt 155,2 ms. Sự tồn tại của gap (đoạn hết trước khi tick restart tới) thì cả 2 thứ tự sim + dip rms + restart muộn đều ủng hộ.
- **Gap 47,2 ms @280,13 (chỉ adv-first):** ghi lại, không dùng phán — thứ tự tick trong khoảng ghi không đủ phân giải để khẳng định.

## §5. Im lặng 2,05 s tại mép cửa sổ — decode rebuild chậm dưới tải (cơ chế KHÁC tick-đói)

- **Đo trực tiếp headed (không qua sim): 122 record RMS=0 liên tiếp, idx 1012–1133, 4.089 ms wall / 2.052 s ctxT (relCtxT 30,68→32,73), ph đứng yên 270,43.**
- Diễn biến: ph tới mép dưới cửa sổ [270,6; 300,16] → playFalse ×2 (idx 1008 ph 270,5; idx 1009 ph 270,43 — offset ngoài cửa sổ) → đoạn cuối tắt dần (idx 1011 rms 0,1557) → im lặng tới khi rebuild xong idx 1132 (partial 1→2, windowRebuilds 0→1) → tiếng lại lên idx 1134 (playOk 103, rms 0,1765 → 0,319).
- **Trigger rebuild ĐÚNG LÚC, không phải lỗi trigger:** preload 5 s (`REVERSED_AUDIO_WINDOW_PRELOAD_SEC`, wiring.ts:100) — trigger khi ph < 275,6, lần đầu ở idx 967 (relCtxT 28,372); cửa sổ cũ vẫn phát được trong lúc decode theo thiết kế. Vấn đề là **decode rebuild: 9.403 ms wall** (`countersEnd.lastWindowDecodeMs`, đo bằng `Date.now()` trong wiring) so với **3.119 ms ở 203 chạy lại (tải thường)** — chậm ~3.000× dưới hog; ph tới mép (idx 1008, relCtxT 30,421) trước khi cửa sổ mới về (idx 1132, relCtxT 32,682; trigger→xong 4,31 s ctxT / 8.416 ms wall).
- **Schedule-ahead KHÔNG sửa được im lặng này** (nó là decode, không phải lịch tick) — xem §6. Nợ riêng: rebuild decode dưới tải (tăng preload? decode nền ưu tiên? — chưa khảo sát, để đợt sau).

## §6. Đánh giá schedule-ahead — ĐẮT, chỉ giảm nhẹ → KHÔNG triển khai đợt này

Theo nhiệm vụ: đo được gap thật + sửa rẻ thì triển khai; sửa đắt thì ghi số đo + giữ nợ. Đánh giá:

- **Cái giá:** player phải hỗ trợ `start(when)` tương lai + bookkeeping pending segment trong wiring (tránh schedule trùng, hủy/thay khi re-sync, tương tác C3-loop hold + crossfade stop ở segEnd+0,08) + test mới + đo lại headed 2–3 pass. Đây là thay đổi cỡ 1 đợt vào lõi wiring/player, có rủi ro hồi quy thật (logic exact-tol/drift/hold vừa ổn định ở 203).
- **Hiệu quả chỉ là giảm nhẹ, không phải sửa dứt:** schedule-ahead chỉ cứu được khi CÓ tick rơi vào chân trời lập lịch trước segEnd. Gap ph 279,7 xảy ra trong block thread 978 ms wall không tick nào chạy — chân trời nào <978 ms cũng vô dụng; chân trời ~1 s cho audio là phi lý. Nó cũng không chạm tới im lặng rebuild 2,05 s (§5 — phần im lặng lớn nhất đo được).
- **Tần suất thực tế thấp:** gap chỉ xuất hiện dưới tải đói nặng (hog nhân tạo trên VM 1,5 CPU + đợt đang bận); tải thường 3/3 pass (201/202/203 + 204-A) đều 0 gap. Dưới tải vừa (pass B, load 7,4–9,5 nhưng hog từ lúc bấm) cũng 0 gap lúc phát thật.
- **Quyết P3-204: KHÔNG triển khai schedule-ahead; giữ làm nợ tùy chọn như §7.1 đợt 203.** Nếu parent muốn triển khai, điều kiện tiên quyết: (a) xác định chân trời lập lịch (đề xuất khảo sát 200–300 ms) + (b) sửa im lặng rebuild trước hoặc cùng lúc (vì đó mới là im lặng lớn nhất dưới tải).

## §7. Phát hiện môi trường + caveats (đọc trước khi dùng số liệu)

1. **Đồng hồ AudioContext chạy chậm hơn wall trong headed: ctxT/wall = 0,63 (pass A) / 0,52 (pass B).** Đoạn 0,5 s ctxT kéo dài ~0,8–0,95 s wall → tick đói có NHIỀU wall-time hơn để rơi vào cửa sổ overlap 0,1 s ctxT — headed CHE BỚT gap so với máy thật (nơi ctxT ≈ wall). Mọi độ dài gap trong LIMITS này đều tính bằng ctxT (thời gian âm thanh = thời gian nghe được); đổi ra wall thì ×~1,6–1,9.
2. **Thước RMS headed mù khi recorder chung thread đói** (§1, §4.3) — "0 RMS=0" trong pass đói KHÔNG chứng minh không gap; phải có sim replay (hoặc recorder ngoài thread) mới kết luận được.
3. **Sim replay có sai số vị trí tick ±~1 khoảng ghi** (trung vị 16–31 ms, max 1.099 ms dưới hog): cỡ gap chính xác ±~100 ms ctxT; sự tồn tại của gap thì robust khi cả 2 thứ tự đồng ý ở cùng điểm nối (ph 279,7 + ph 274,43). Gap 47 ms chỉ ở 1 thứ tự là chưa khẳng định.
4. **Drift peakHz/ph max vượt bar ở cả 3 pass là artifact hold-loop** (§2) — thước này vô nghĩa trong hold dài có lặp đoạn; không dùng max drift để phán N11a khi holdMax >1 s. (N11a-longA vẫn thuộc parent qua harness P4.)
5. **Load hog không lên như kỳ vọng ở pass C** (load1 1,86 trước hog → 1,32 cuối): tải nền của đợt giảm đúng lúc hog chạy. Nhưng tick rate 19,3→10,5/s + khoảng mẫu max 500→1.099 ms chứng minh hog đói tick thật — phán đói dựa trên tick rate, không dựa trên load1.
6. **Pass B dạy lại bài học thiết kế đo:** hog từ lúc bấm nhiễm decode (14.770 ms) nên không đo được đói-lúc-phát; phải delay hog tới sau khi tiếng lên (pass C). Probe 204 đã thêm `P201_HOG_DELAY_MS` + hậu tố file chống ghi đè (bài học §3.2 đợt 203) + W1-guard.
7. Sim tone là tone tổng hợp tuần hoàn (không phải PCM file thật) — chỉ dùng đo im lặng; lệch tần số tại điểm nối không ảnh hưởng gap list (ngưỡng |out|<0,0039, gap ≥2 ms — beat null không kéo dài 100+ ms).
8. "Nghe kiểm" vẫn là thước khách quan (gap WAV sample-accurate + record RMS headed), không phải tai người — như mọi đợt trước.

## §8. Kiểm chứng độc lập + test

- `npx tsc --noEmit` (apps/web): **0 lỗi** (trước khi chạy pass).
- `npx vite build`: **PASS 15,41 s**, bundle mới `index-DRK8soQ6.js` — **tái tạo giống hệt bundle đã có trên đĩa** (chứng tỏ dist khớp source hiện tại, gồm fix 203). Cả 3 pass headed chạy đúng bundle này (trước→sau, không bị luồng khác rebuild chen giữa).
- **Không đổi code đợt này** (chỉ đo + probe/sim scratch) → không chạy lại suite reverseAudio\* (không có gì để hồi quy); test 203 (12/12) vẫn đứng nguyên trên cùng code. Ghi rõ để T10 khỏi nhầm: không phải quên test.
- Probe 204 chạy 3/3 pass exit 0, không W1, không abort; JSON + log đầy đủ (xem §9).

## §9. Nợ còn lại

- (r)-203 giao: đo trực tiếp gap tick đói → **XONG (§4–§5 — gap tái hiện: 2 gap nối đoạn 116–181 ms + ~155 ms; im lặng rebuild 2,05 s ctxT)**; kiểm lại N11b-longA tải thường → **XONG (§2 — 4.984 ms ĐẠT)**.
- **Schedule-ahead: GIỮ NỢ (tùy chọn)** — đánh giá §6: đắt, chỉ giảm nhẹ, không sửa im lặng rebuild. Không sửa bừa.
- Nợ mới/chuyển tiếp:
  1. Im lặng rebuild 2,05 s dưới tải (§5): decode rebuild 9.403 ms wall dưới hog vs 3,1 ms tải thường — cần khảo sát (tăng preload 5 s? decode nền ưu tiên? trigger sớm hơn theo tốc độ ph?) trước khi quyết sửa.
  2. Thước drift cấp waveform thay peakHz (nợ §7.2 đợt 203, chưa làm) — max drift artifact hold-loop lặp lại cả 3 pass.
  3. Giả thuyết beat crossfade (201 §6) vẫn chưa chứng minh — không ảnh hưởng verdict.
  4. N11b biên sát bar (4.984/5.000 ms): lần đo tải thường sau nếu tải lúc mở ≥ ~3 có thể vượt bar — ghi lại để P3 sau khỏi nhầm là thoái hóa.

## §10. File & bằng chứng

- LIMITS này: `docs/PHASE9_ROUND204_P3_LIMITS.md`
- Probe headed 204 (mới): `benchmarks/reverse204/audio-probe-204.mjs` (bản sao probe 203 + `P201_SUFFIX` chống ghi đè + `P201_HOG`/`P201_HOG_DELAY_MS` + W1-guard)
- **Không đổi code** đợt này: `reverseAudioWiring.ts` + test giữ nguyên bản 203.
- Scratch (không stage): `hidden_files/round204-p3/` — `analyze204.py`, `sim204.ts`, `sim204-{normal,starved,starved2}-summary.json` + `sim204-*-C3-real-{adv,hold}.{wav,sources.json}`, `audio-probe-204-longA-300s-gop300-720p-{normal,starved,starved2}.json` (1133 / 668 / 1208 records), `probe-204-longA-*.log`.
- Dữ liệu gốc đối chiếu: `hidden_files/round203-p3/` (sim203 + probe 203), LIMITS P3-203 §3/§4/§6.1/§7.
