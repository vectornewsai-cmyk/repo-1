# PHASE9 — ROUND 227 — P2 LIMITS (mixer preview: parity vid + tone — tone SẠCH 0/56, chuỗi mới lập lại = 1; warm-up TRIỆT ramp vid cửa sổ đầu; F-227-P2-1 VI PHẠM gate của chính P2, pass c chạy lại sạch)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 37 theo hướng mới.
- Hạn cờ ~11:00Z, hạn cứng 11:35:51Z ngày 01/12/2026. Đóng ~08:58Z.
- **TOÀN BỘ phép đo chạy trên boot #172** (btime 1796109936, không đổi từ lúc mở
  đợt 08:38Z tới lúc đóng 08:58Z — MỘT boot duy nhất xuyên suốt mọi phép đo,
  KHÔNG reboot trong lúc đo; POSTBOOT #172 vẫn chưa tồn tại theo §14.2-226 (o),
  nợ T56-227 — P2 không dùng POSTBOOT làm nguồn).
- **Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN** (điều kiện duy nhất: parent/T10 chấp
  nhận pass c CHẠY LẠI là pass c hợp lệ sau F-227-P2-1 — xem §4; và phán
  F-227-P2-1 có tính là vi phạm W1/DECODE của P2 không).
  Parity tone: |Δ| max CHÍNH XÁC **0,047978 dB** trên 56/56 ô ngoài cửa sổ đầu —
  **0/56 ô vượt giới hạn đứng 0,049 dB — SẠCH; chuỗi 0/56 ô vượt MỚI LẬP LẠI = 1**
  (sau khi dừng ở 5 cuối đợt 226). Vid cửa dài: |Δ| max **0,080865 dB** trên
  20/20 ô bước-pan ngoài cửa sổ đầu — **ĐẠT giới hạn đứng ≤0,12 dB, biên 0,039 dB**.
  **THÍ NGHIỆM WARM-UP (F-220-P2-2): warm-up TRIỆT ramp vid cửa sổ đầu** — pass w
  vid −0,017829 dB so với pass a −0,211298 dB (lớn nhất từng ghi ở vid), nhỏ hơn
  ~12 lần; tone cửa sổ đầu không đổi (đã sạch sẵn ở pass a); đồng hồ media ở
  pass w gần tốc độ thật (0,76–0,99×; sweep 0,99×) so với 0,53–0,85× ở các pass chuẩn.
  **Cửa sổ đầu pass a TÁI DIỄN ở vid (−0,211298 dB)** — F-220-P2-2 vẫn GIỮ MỞ
  cho tới khi parent quyết có áp dụng warm-up vào phương pháp đo chuẩn không.
  Sweep 0 dropout THỰC ×4 (số thô 1/0/0/1 — im lặng TRƯỚC first sound, đúng luật
  loại). Loop-wrap = 0 trên 20/20 case (16 chuẩn + 4 pass w).
  UI 5/5 ×6 lần chạy (a, w, b, c-nhiễm, c-chạy-lại, d). **Không sửa code repo.**
  Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical). **W1: 1 VI PHẠM
  TỰ BÁO — F-227-P2-1** (xem §4/§7): P2 chạy pass c sau khi gate #2 báo cờ
  DECODE hiện (lỗi chuỗi lệnh `;` thay vì `&&` — gate fail không chặn lần chạy);
  toàn bộ pass c chạy trong cửa DECODE; P2 đã bảo toàn bản nhiễm, chờ cờ gỡ,
  chạy lại pass c sạch. **DECODE: 1 cửa trong lúc P2 làm việc** (08:42:29.928Z →
  gỡ trước 08:51:17Z, ~8m47s; chủ cờ chưa xác minh). **Đồng hồ media chạy chậm
  CẢ 4 LẦN CHUẨN — F-227-P2-2** (tiếp F-226-P2-2; 0,53–0,85×; số đo vẫn hợp lệ,
  KHÔNG chạy lại).

## §0. Tóm tắt

- **Nhiệm vụ (§14.2-226 (g)/(h)/(s) bản parent + brief điều phối — xem §1):** đo
  vid theo giới hạn đứng ≤0,12 dB (cửa dài, ngoài cửa sổ đầu); parity tone theo
  giới hạn đứng 0,049 dB (parent GIỮ 0,049 dB, KHÔNG nới 0,06 dB); dùng tiếp media
  tone 8 s + vid-audio-8s.mp4; theo dõi first-window pass a (F-220-P2-2 GIỮ MỞ);
  theo dõi đồng hồ media chậm (F-226-P2-2); **THÍ NGHIỆM WARM-UP** (§3.4 P2-226):
  chạy pass a CÓ warm-up vs KHÔNG warm-up, so sánh ramp cửa sổ đầu — verdict
  chính vẫn đứng trên các pass chuẩn, KHÔNG đổi phương pháp đo khi chưa có quyết
  parent; tách pha nặng với P3 (không đo chồng cửa DECODE của nhau); KHÔNG đo
  mono; không sửa code repo. Kỷ luật cờ DECODE hợp nhất từ đợt 227 (T2-226 §7):
  kiểm gate 2 lần liên tiếp trước MỌI lần ghi/chạy nặng + waiter gắn cổng cho mọi
  lần ghi + kill theo process group + SIẾT: kiểm thấy marker hiện mà vẫn ghi/xóa
  = VI PHẠM.
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần
  chạy SẠCH độc lập trên boot #172 (pan227a 08:39–08:40Z + pan227b 08:41–08:42Z +
  pan227c chạy lại 08:51–08:52Z + pan227d 08:53Z) + MỘT lần c NHIỄM (08:42–08:43Z,
  chạy lại — xem §4) + MỘT pass warm-up w (08:40–08:41Z, thí nghiệm — xem §3.5):**
  stereo tone 8 s wav/mp3, NGOÀI cửa sổ đầu: |Δ| ≤ **0,044 dB** (lần a — chính xác
  0,043848) / **0,045 dB** (lần b — chính xác 0,045159) / **0,044 dB** (lần c chạy
  lại — chính xác 0,044243) / **0,048 dB** (lần d — chính xác 0,047978).
  **0/56 ô vượt 0,049 dB — SẠCH; chuỗi 0/56 MỚI = 1.** Δ so với lý thuyết
  balancePanGains ≤ 0,005 dB. Kênh câm ở pan ±1: R tại pan −1 là −103..−201 dBFS
  (wav −103..−201 dBFS; mp3 −124 dBFS tới câm hẳn); L tại pan +1 là −103..−201 dBFS.
- **Vid cửa DÀI, media 8 s (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤
  **0,059 dB** (lần a — chính xác 0,058627) / **0,047 dB** (lần b — chính xác
  0,046582) / **0,081 dB** (lần c chạy lại — chính xác 0,080865) / **0,042 dB**
  (lần d — chính xác 0,042477). 20/20 ô bước-pan ≤0,081 dB ngoài cửa sổ đầu
  (16/16 ô ngoài cửa sổ đầu; 20/20 gồm cửa sổ đầu ≤0,211 dB — xem §3.4).
  **max toàn đợt 0,081 dB ≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,039 dB.**
  28/28 ô kênh ≤0,081 dB ngoài cửa sổ đầu.
- **Cửa sổ ĐẦU (pan −1): lần a vid TÁI DIỄN MẠNH −0,211298 dB (LỚN NHẤT từng ghi
  ở vid — vượt −0,138 dB đợt 220); tone a SẠCH (+0,020/+0,022 dB); b/c/d SẠCH
  cả tone lẫn vid** (xem §3.4). **Warm-up TRIỆT ramp vid** (pass w −0,017829 dB).
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần sạch
  (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound — first sound 105/92/
  31/102 ms; luật cũ 0/0/0/0; số thô 1/0/0/1 — lần a và d có cửa sổ 0,0–0,1 s im
  lặng TRƯỚC first sound, đúng luật loại). Tỉ lệ L/R đơn điệu, qua 0 dB tại pan ~0.
- **UI hồi quy 5/5 ×6 lần chạy** (a, w, b, c-nhiễm, c-chạy-lại, d): bundle 0
  `createStereoPanner`; slider Pan track Video 1 → store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical).
- **KHÔNG đo mono đợt này** (dừng theo dõi theo (d2)-219 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-226 — BẢN PARENT 54.459 B / `0af70ac3`)

- **Nguồn quyết:** aggregate-226 **`~/workspace/repo-1/docs/PHASE9_ROUND226_LIMITS.md`
  — 54.459 B / md5 `0af70ac3` — kiểm md5 trên đĩa lúc mở đợt 08:38:2xZ — KHỚP
  brief; kiểm lại lúc 08:57:25Z trước khi viết LIMITS này — KHỚP, ổn định.**
  Đã đọc toàn bộ §14.2 bản parent (19 bullet (a)–(s)). **(g)** F-226-P2-1: parent
  CHẤP NHẬN rerun pass b hợp lệ (điều kiện P2 đợt 226 coi như đã đáp ứng).
  **(h)** tone 1/56 ô vượt, chuỗi 0/56 DỪNG ở 5; giới hạn stereo 0,049 dB GIỮ
  NGUYÊN; F-220-P2-2 GIỮ MỞ. **(q)** parent-226 = lần thứ 263 liên tiếp
  (T10-226 trước 260 → sau 261; điều phối-226 = 262; parent-226 trước 262 →
  sau 263) — theo đó đợt 227: **T10-227 trước 263 → sau 264; điều phối-227 =
  265; parent-227 trước 265 → sau 266** (KHÔNG dùng "257→258/259/259→260" của
  T10-226 — SAI −3, theo (q)-226). **(r)** tranh chấp tác giả ĐÃ NGÃ NGŨ từ
  (q)-223: narrative của parent là ĐÚNG; tổng điền sẵn 32; đợt sạch GIỮ 18;
  số lần viết-lại-sau-đóng GIỮ 7. **(s)** đợt 227 = đợt thứ 37 theo hướng mới,
  Editing Core — Audio Mixer; nợ sang 227 có (7) P2-227 theo dõi first-window
  pass a. **(k)** luật W1/DECODE hợp nhất hiệu lực từ đợt 227 (T2-226 §7):
  kiểm thấy marker hiện mà vẫn ghi/xóa = VI PHẠM (xem §4/§7 — P2 đã vi phạm).
  **(o)** boot #172 MỚI (btime 1796109936, boot_id `11d65114-…`); POSTBOOT #172
  chưa tồn tại — nợ T56-227.
- **Các nguồn khác (kiểm md5 lúc mở đợt 08:38:2xZ + trước khi viết LIMITS
  08:57:25Z — KHỚP cả hai lần, TRỪ GAP §154 hợp pháp dưới đây):**
  aggregate-220 42.230 B / `708fef18`; aggregate-221 51.576 B / `0258e7a2`;
  aggregate-222 43.004 B / `7044a2ed`; aggregate-223 58.225 B / `82964e95`;
  aggregate-224 64.039 B / `306a214b`; aggregate-225 46.629 B / `bc290ee2` —
  tất cả KHỚP brief điều phối lúc mở (~08:36Z, "KHỚP bản parent").
  **GAP ĐỔI lúc 08:39Z do T01-227 append §154 (Đợt 226) — công việc bình thường
  của T01, KHÔNG phải đổi nguồn bất thường:** GAP lúc mở 1.534.003 B /
  `46838cd5` (2.904 dòng, §153) → GAP sau §154 = 1.541.235 B / `79c8fa63`
  (2.911 dòng, §154 ở dòng 2905 — điều phối thông báo 08:40Z, P2 xác minh độc
  lập 08:46:00Z: md5 + size + số dòng + nội dung §154 đều khớp thông báo).
  Các quyết giao P2 không đổi.
- **GHI CHÚ provenance (không ảnh hưởng số đo P2):** header aggregate-226
  (dòng 5–14, do T10-226 viết) trích một bộ nguồn KHÁC (aggregate-225 43.837 B /
  `2daf2cdb`, aggregate-224 59.224 B / `b9a1833b`, … — "baseline đảo ngược" theo
  (r)-226) — bộ đó KHÔNG khớp bất kỳ file nào trên đĩa ở cả hai lần P2 kiểm
  (08:38Z và 08:57Z): trên đĩa aggregate-225 = 46.629 B / `bc290ee2`,
  aggregate-224 = 64.039 B / `306a214b`, đúng brief điều phối. P2 dùng các file
  TRÊN ĐĨA đã xác minh md5 làm nguồn, không dùng header T10-226 làm nguồn;
  parent/T10 phán về mâu thuẫn header này nếu cần. P2 KHÔNG dùng
  `hidden_files/round225-parent-verify/` hay `round226-parent/` làm nguồn.
  P2 KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết.
- **Boot #172 xuyên suốt:** btime 1796109936 không đổi ở mọi lần kiểm gate
  (08:38–08:58Z). Marker 111 → 112 thuộc parent quyết lúc đóng 226 (theo §14.2-226
  (o)). POSTBOOT #172 chưa tồn tại trong cả đợt làm việc của P2.

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 226, đổi tên 226→227; logic đo
CHUẨN KHÔNG đổi — chỉ THÊM pass thí nghiệm warm-up w, xem dưới):

```
file media thật (wav/mp3/mp4 trên đĩa)
  → Chromium media decode (decodeAudioData kiểm input + <audio>/<video> phát thật)
  → HTMLMediaElement → MediaElementAudioSourceNode
  → AudioEngine THẬT của app (window.__vcutAudioEngine, cùng instance
    preview dùng; ensure() trong app, vite preview cổng 5193, headless Chromium)
  → chuỗi FX/gain/balance đợt 213 (upmix → splitter → gainL/R → merger → bus → master)
  → getStereoAnalysers() L/R (post-master — đúng cái user nghe)
  → update() mỗi frame rAF với pan đổi dần (như preview.tsx:5590-5608 làm:
    effectivePan(clip.pan, track.pan) → engine.update())
```

- **Media thật:** bản sao byte-identical sang `round227-p2/media/` (md5 khớp từng
  file với 226 — xem §8): `tone-stereo.wav` (4 s, CHỈ cho render đối chiếu);
  `tone-stereo-214.mp3` (4 s, giữ lại đối chiếu); `vid-audio.mp4` (gốc 4 s — CHỈ
  dùng cho render đối chiếu); `black.mp4`; `vid-audio-8s.mp4` (8,000 s, 204.136 B,
  md5 `7a880825` — media vid cho preview, dùng tiếp); `tone-stereo-8s.wav`
  (8,000 s, 1.536.044 B, md5 `71809604`) + `tone-stereo-8s.mp3` (8,000 s,
  68.181 B, md5 `b9b63282`) — media tone 8 s từ đợt 221 (F-221-P2-1, dùng tiếp).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.7):
  stereo wav/mp3 8 s −27,09/−27,09 dBFS; vid 8 s −27,11/−27,10 dBFS — giống hệt
  nhau cả sáu lần chạy (gồm lần c nhiễm + pass w).
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 6 spec r227-* (stereo ×5 + vid inherit −0,5 — GIỮ NGUYÊN
  spec 226, dùng tone-stereo.wav 4 s gốc + vid-audio.mp4 4 s gốc; render là chuẩn
  MỨC, không phụ thuộc độ dài media — input RMS 8 s = 4 s = −27,09 dBFS nên chuẩn
  render không đổi); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc). Kết quả
  đầy đủ trong render227-results.json. Phân tích so vid preview với bản đồ
  render tone theo pan (như 218–226 — cùng gain pan, cùng mức input).
- **Phân tích:** analyze227.py đọc số render TRỰC TIẾP từ render227-results.json
  (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3); max CHÍNH XÁC
  (6 chữ số thập phân) kiểm riêng bằng max227.py (không chỉ số làm tròn
  3 chữ số của analyze — bài học F-219-P2-2); max227.py còn đếm loop-wrap
  (ct giảm đột ngột >0,5 s) từng case + đếm ô vượt ngưỡng từng loại.
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); **vid cửa dài: 0,6 s cuối
  mỗi hold 1,0 s** (single-playthrough, loop=false — media 8 s, đo 5,0 s).
  Tone 8 s đo steps 6,0 s / sweep 7,3 s < 8,0 s nên KHÔNG BAO GIỜ chạm seam
  (loop=true vẫn giữ như 226 — file không bao giờ chạy tới cuối).
- **Quy ước đếm ô (kế thừa 218–226, GHI RÕ để T10 kiểm lại):** tone: 56 ô
  kênh = 4 lần × 2 media × 7 ô kênh (mỗi lần/media: −1 L; −0,5 L/R; 0 L/R; +0,5 L/R;
  +1 R). Vid: 20 ô bước-pan = 4 lần × 5 bước pan (mỗi ô = max |Δ| trên 2 kênh
  của bước đó) — đồng thời báo 28 ô kênh ngoài cửa sổ đầu để đối chiếu. Cửa sổ
  đầu vẫn tính max riêng, không tính vào max verdict.
- **Áp dụng F-217-P2-1 (phương án bỏ cửa sổ đầu khi tính max):** cửa sổ ĐẦU (pan −1)
  vẫn đo + báo đầy đủ, nhưng KHÔNG tính vào max |Δ| (artefact ramp khởi động);
  max toàn bộ (gồm cửa sổ đầu) vẫn báo riêng để đối chiếu. Đợt này max hai cách
  KHÁC NHAU (tone 0,048 → 0,048 dB — bằng nhau vì tone cửa sổ đầu sạch; vid
  0,081 → 0,211 dB — xem §3.4).
- **Kênh câm (pan ±1):** gain 0 → Δ dB vô nghĩa; báo mức tuyệt đối thay vì Δ.
- **BỐN lần chạy SẠCH độc lập + MỘT lần c NHIỄM chạy lại + MỘT pass warm-up w:**
  pan227.mjs với PAN227_SUFFIX=a/b/c/d/w (cùng script, cùng phương pháp, không
  đổi biến). Lần c đầu (08:42–08:43Z) nhiễm cửa DECODE (F-227-P2-1) → bảo toàn
  file kết quả thành `pan227c-contaminated-results.json`, chạy lại lần c sạch
  08:51–08:52Z (cùng script, cùng suffix c — file `pan227c-results.json` hiện
  tại là bản CHẠY LẠI). Pass w chạy với PAN227_WARMUP=1 — xem §3.5.
- **Bộ đếm dropout (F-217-P2-2):** chỉ đếm cửa sổ 100 ms SAU first sound (cả hai kênh
  < −60 dBFS); số theo luật cũ (t≥0,1 s) và số thô vẫn báo để đối chiếu.
- Script: `pan227.mjs` (+ nhánh warm-up (0w) — CHỈ chạy khi PAN227_WARMUP=1),
  `render227.mjs`, `analyze227.py`, `max227.py`, `warmup227.py` (MỚI — so sánh
  pass w vs a + pass c nhiễm, cùng phương pháp max227.py), `gate227.sh` (kiểm
  CẢ BỐN đường marker W1 + DECODE), `watch-flag227.sh` (poll cờ 2 s/lần trong
  lúc việc nặng chạy, ghi dấu khi cờ hiện), `run-heavy227.sh` (chạy việc nặng +
  watcher theo PID, không bao giờ pkill -f — bài học F-224-P2-1) — xem §8.
  Script đo thích ứng từ 226 (đổi tên 226→227, media giữ nguyên); logic đo
  CHUẨN KHÔNG đổi. Diff pan226→pan227 + render226→render227 + analyze226→
  analyze227 + max226→max227 đã kiểm: CHỈ đổi tên/đường dẫn (pan227.mjs thêm
  đúng 1 khối warm-up (0w), 10 dòng, chỉ kích hoạt khi PAN227_WARMUP=1).
- **Kỷ luật cờ DECODE + luật W1/DECODE hợp nhất (T2-226 §7, hiệu lực từ đợt 227):
  chỉ chạy việc nặng / ghi file khi cờ DECODE vắng 2 lần kiểm liên tiếp.**
  Mỗi lần chạy nặng/ghi: gate227.sh → sleep 15 s → gate227.sh lần 2 → mới chạy;
  đồng thời watcher poll cờ 2 s/lần suốt lúc chạy + kiểm gate ngay sau khi chạy
  xong. Watcher ghi flagwatch log ra `/tmp/round227-p2/` (không ghi vào
  hidden_files trong lúc chạy); chỉ copy vào hidden_files SAU khi gate sạch và
  chỉ khi log non-empty (tức cờ đã hiện). **Đợt này 17 nhóm kiểm gate (16 tới lúc
  viết LIMITS + cặp #17 trước 5 đính chính — xem §7); 1 lần gate #5b BÁO ĐỎ
  nhưng lần chạy vẫn tiến hành do lỗi chuỗi lệnh (F-227-P2-1 — xem §4); 1 cửa
  DECODE trong lúc làm việc; 6/7 lần chạy nặng CÓ WATCHER không chồng lấn cờ DECODE** (render, pan a, pan w, pan b, pan c chạy lại, pan d —
  các file flagwatch-*.log của chúng đều KHÔNG TỒN TẠI); analyze/max/warmup
  chạy double-gate KHÔNG watcher (sau khi cờ gỡ); unit/tsc/vite chạy sau khi cờ
  gỡ + gate sạch. File watcher log chỉ được tạo khi cờ hiện — chỉ 1/7 log tồn
  tại (flagwatch-pan227c.log — xem §4/§7).

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone 8 s — lần a (292/247 mẫu, #172, 08:39–08:40Z):** input −27,09 dBFS/kênh.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | prev mp3 L/R (dBFS) | Δprev−ren (mp3) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,09 / câm | **+0,020** / — | −27,09 / câm | **+0,022** / — |
| −0,5 | −27,78 / −35,44 | +0,043 / +0,041 | −27,78 / −35,44 | +0,043 / +0,044 |
| 0 | −27,09 / −27,09 | +0,016 / +0,034 | −27,09 / −27,09 | +0,021 / +0,036 |
| +0,5 | −35,44 / −27,78 | +0,039 / −0,003 | −35,44 / −27,78 | +0,037 / −0,002 |
| +1 | câm / −27,09 | — / +0,028 | câm / −27,09 | — / +0,028 |

→ Ngoài cửa sổ đầu: |Δ| ≤ **0,044 dB** (chính xác 0,043848 — ô mp3 pan −0,5 R).
Δprev−lý thuyết ≤ 0,005 dB. Cửa sổ đầu wav +0,019540 dB, mp3 +0,022055 dB
(SẠCH — tone KHÔNG ramp ở lần a đợt này; xem §3.4).

**Stereo tone 8 s — lần b (310/264 mẫu, #172, 08:41–08:42Z):** |Δprev−ren| ≤ **0,045 dB**
(chính xác 0,045159 — ô mp3 pan −0,5 L; wav −1: +0,019 — sạch; −0,5: +0,044/+0,042;
0: +0,017/+0,033; +0,5: +0,039/−0,002; +1: R +0,029; mp3 −1: +0,024 — sạch; mp3
−0,5 L +0,045/R +0,045; 0: +0,018/+0,036; +0,5: +0,041/−0,002; +1: R +0,026).
Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần c CHẠY LẠI (243/259 mẫu, #172, 08:51–08:52Z):** |Δprev−ren| ≤ **0,044 dB**
(chính xác 0,044243 — ô wav pan −0,5 R; wav −1: +0,017 — sạch; −0,5: +0,044/+0,044;
0: +0,014/+0,032; +0,5: +0,040/−0,001; +1: R +0,022; mp3 −1: +0,022 — sạch; mp3
−0,5 L +0,043/R +0,042; 0: +0,018/+0,036; +0,5: +0,037/−0,003; +1: R +0,023).
Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần d (268/303 mẫu, #172, 08:53Z):** |Δprev−ren| ≤ **0,048 dB**
(chính xác 0,047978 — ô mp3 pan −0,5 R; wav −1: +0,017 — sạch; −0,5:
+0,042/+0,044; 0: +0,016/+0,030; +0,5: +0,041/−0,003; +1: R +0,022; mp3 −1:
+0,021 — sạch; mp3 −0,5 L +0,042/R +0,048; 0: +0,018/+0,031; +0,5: +0,038/+0,000;
+1: R +0,027). Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam
(loop-wrap=0).

→ **Ngoài cửa sổ đầu: 56/56 ô stereo ≤0,049 dB; max toàn đợt CHÍNH XÁC 0,047978 dB**
(lần d, ô mp3 pan −0,5 R). **0/56 ô vượt 0,049 dB — SẠCH; chuỗi 0/56 ô vượt MỚI
LẬP LẠI = 1** (sau khi dừng ở 5 cuối đợt 226). Top 5 ô |Δ|: d mp3 −0,5 R
+0,047978; b mp3 −0,5 L +0,045159; b mp3 −0,5 R +0,044800; c wav −0,5 R
+0,044243; d wav −0,5 R +0,044033. Ô outlier 18 lần chạy 218–227: 0,041–0,052 dB
— dao động ngẫu nhiên, không lệch hệ thống (đợt này 0,043–0,048 dB).

### 3.2. Video thật vid-audio-8s.mp4, cửa dài (single-playthrough, loop=false, hold 1,0 s, lấy 0,6 s cuối) — giới hạn đứng ≤0,12 dB

| pan | lần a prev L/R | lần a Δprev−ren L/R | lần b prev L/R | lần b Δprev−ren L/R | lần c (chạy lại) prev L/R | lần c Δprev−ren L/R | lần d prev L/R | lần d Δprev−ren L/R |
|---|---|---|---|---|---|---|---|---|
| −1 | −27,32 / câm | **−0,211** | −27,06 / câm | **+0,053** | −27,08 / câm | **+0,030** | −27,09 / câm | **+0,024** |
| −0,5 | −27,84 / −35,50 | −0,021 / −0,024 | −27,82 / −35,46 | +0,004 / +0,023 | −27,88 / −35,56 | −0,053 / −0,081 | −27,86 / −35,52 | −0,037 / −0,042 |
| 0 | −27,12 / −27,07 | −0,008 / +0,059 | −27,15 / −27,11 | −0,037 / +0,016 | −27,13 / −27,10 | −0,025 / +0,026 | −27,15 / −27,14 | −0,042 / −0,014 |
| +0,5 | −35,44 / −27,81 | +0,036 / −0,037 | −35,43 / −27,79 | +0,047 / −0,016 | −35,50 / −27,79 | −0,021 / −0,016 | −35,46 / −27,76 | +0,013 / +0,019 |
| +1 | câm / −27,08 | — / +0,039 | câm / −27,08 | — / +0,036 | câm / −27,08 | — / +0,019 | câm / −27,10 | — / +0,002 |

→ Ngoài cửa sổ đầu, trên 20 ô bước-pan (28 ô kênh): |Δ| max **0,081 dB** (chính xác
0,080865 — lần c chạy lại pan −0,5 R); 20/20 ô bước-pan ≤0,081 dB ngoài cửa sổ đầu
(16/16 ô ngoài cửa sổ đầu; 20/20 gồm cửa sổ đầu ≤0,211 dB — xem §3.4).
**≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,039 dB.** KHÔNG còn ô vô hiệu nào.
Top 5 ô kênh: c −0,5 R −0,080865; a +0,0 R +0,058627; c −0,5 L −0,052647;
b +0,5 L +0,046582; d +0,0 L −0,042477.
- Vid kém êm hơn đợt 226 một chút (max 0,070 → 0,081 dB) dù đồng hồ media lần c
  (max đợt) KHÔNG phải chậm nhất (vid lần c 0,59× — chậm thứ hai đợt, sau lần a
  0,53×; lần b nhanh nhất 0,84× chỉ max 0,047 dB ngoài cửa sổ đầu): tương quan giữa đồng hồ
  chậm và độ lớn sai số KHÔNG ổn định qua các đợt — không đủ căn cứ kết luận nhân
  quả; số đo vẫn hợp lệ (RMS lấy trên cửa sổ steady-state; mọi ô vẫn trong giới hạn
  với biên ở vid 0,039 dB — HẸP HƠN đợt 226 (0,050 dB)). Lệch vid so với lý thuyết
  (ngoài cửa sổ đầu): −0,126..+0,024 dB (lớn nhất lần c pan −0,5 R −0,126) — cùng
  họ nhiễu, không phải lệch hệ thống (dấu đổi chiều qua các lần và các ô).
- Lưu ý về ct (vị trí media): lần a vid ct cuối cửa sổ pan +1 là 2,66 s; các lần
  b/c/d là 4,20/2,93/3,34 s (xem F-227-P2-2). F-218-P2-1 vẫn sửa đúng
  (media vid 8 s không chạm cuối — ct-max mọi lần đều < 8,0 s).

### 3.3. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav 8 s, 7,3 s)

- **Lần a (300 mẫu) / b (306 mẫu) / c chạy lại (303 mẫu) / d (327 mẫu): Dropout THỰC: 0**
  cả bốn lần sạch (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound; first sound
  wall 105 / 92 / 31 / 102 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/**0** —
  đợt này luật cũ cũng 0 cả bốn (khác 226: lần d luật cũ đếm 1 vì first sound
  204 ms > 0,1 s); số thô (đếm cả cửa sổ đầu) 1/0/0/1 — lần a và d có cửa sổ
  0,0–0,1 s im lặng TRƯỚC first sound. Lần c-nhiễm cũng 0 dropout thực
  (first sound 188 ms).
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả bốn lần sạch:
  lần a: −1 → +28,78 dB; −0,5 → +7,39 dB; 0 → +0,10 dB; +0,5 → −7,64 dB;
  +1 → −23,63 dB. Lần b: −1 → +28,10 dB; −0,5 → +7,47 dB; 0 → +0,08 dB;
  +0,5 → −7,40 dB; +1 → −25,48 dB. Lần c: −1 → +29,62 dB; −0,5 → +7,67 dB;
  0 → +0,07 dB; +0,5 → −7,78 dB; +1 → −22,78 dB. Lần d: −1 → +28,24 dB;
  −0,5 → +7,86 dB; 0 → +0,01 dB; +0,5 → −7,36 dB; +1 → −27,36 dB.
  Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±23–30 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214–227.)

### 3.4. Cửa sổ đầu + F-220-P2-2 (vid lần a −0,211 dB, LỚN NHẤT từng ghi ở vid — warm-up TRIỆT, xem §3.5)

**Cửa sổ đầu (pan −1) — CHÍNH XÁC 6 chữ số:**

| ô cửa sổ đầu | lần a | lần b | lần c (chạy lại) | lần d | pass w (warm-up) |
|---|---|---|---|---|---|
| tone wav −1 L | +0,019540 (sạch) | +0,019270 (sạch) | +0,016763 (sạch) | +0,017481 (sạch) | +0,018173 (sạch) |
| tone mp3 −1 L | +0,022055 (sạch) | +0,024046 (sạch) | +0,022098 (sạch) | +0,020866 (sạch) | +0,020467 (sạch) |
| vid −1 L | **−0,211298 (LỆCH LỚN)** | +0,053103 (sạch) | +0,029518 (sạch) | +0,024197 (sạch) | **−0,017829 (sạch)** |

- **F-220-P2-2 — Ramp cửa sổ đầu TÁI DIỄN ở lần a (vid).** Lần a vid pan −1
  −0,211298 dB (CHÍNH XÁC) — LỚN NHẤT từng ghi ở vid (vượt −0,138 dB đợt 220,
  −0,098906 dB đợt 225a, −0,098272 dB đợt 226a); tone lần a SẠCH cả wav lẫn mp3
  (+0,020/+0,022 dB) — đợt này ramp CHỈ xuất hiện ở vid, không ở tone (đảo vai
  so với 226a: wav sạch, mp3 lệch; và 225a: wav lệch, mp3 sạch). **Nợ GIỮ MỞ
  cho tới khi parent quyết về warm-up (§3.5).**
- **Cơ chế ramp đã thấy rõ trong mẫu thô (đọc trực tiếp từ samples):** case vid
  lần a bắt đầu bằng đợt leo mức từ im lặng lên −27,09 dBFS: 12 mẫu đầu
  −49,88 → −37,68 → −32,70 → −32,70 → −32,70 → −31,68 → −30,11 → −29,60 →
  −28,75 → −28,47 dB (t=0,12–0,41 s, ct chỉ 0,02–0,15 s — đồng hồ media gần
  như đứng yên lúc bắt đầu case); đuôi đợt leo lọt vào cửa sổ đo [0,4, 1,0] s
  → Δ âm ở ô đầu. **Đây là artefact của phương pháp đo (cửa sổ quá gần lúc bắt
  đầu case + đồng hồ media chậm lúc khởi động), KHÔNG phải lỗi sản phẩm —
  sản phẩm phát đúng mức khi đã chạy ổn định (mọi ô ngoài cửa sổ đầu ≤0,081 dB).**
- **Giả thuyết sửa đổi (đợt 226) được củng cố:** ramp khởi động là hiện tượng hệ
  thống, mức độ phụ thuộc tải/tốc độ đồng hồ lúc bắt đầu case; phiên đầu trên
  boot mới chỉ là trường hợp dễ dính nhất, không phải duy nhất (226d wav
  −0,352 dB ở phiên cuối; đợt này vid −0,211 dB ở phiên đầu, tone sạch).
  **BẰNG CHỨNG MỚI (§3.5): warm-up triệt ramp — giả thuyết cold-start có cơ chế
  khắc phục được kiểm chứng, không còn chỉ là giả thuyết.**

### 3.5. THÍ NGHIỆM WARM-UP (F-220-P2-2, đề xuất §3.4 P2-226) — KẾT QUẢ: TRIỆT RAMP VID

**Thiết kế thí nghiệm (n=1 mỗi nhánh, cùng script, cùng phương pháp, KHÔNG đổi
biến đo):** pass w = pass chuẩn + 1 case warm-up throwaway TRƯỚC khi đo thật:
phát thử đầy đủ 1 case steps wav 8 s (6,01 s, 321 khung) qua engine thật rồi BỎ
kết quả (`warmup-throwaway` — đã xóa khỏi `out.cases`, không tính vào kết quả);
sau đó đo thật 4 case như mọi pass (wav-steps, mp3-steps, sweep, vid-steps-long)
trên cùng phiên trình duyệt/engine đã ấm. Pass a = đối chứng KHÔNG warm-up
(chạy ngay trước pass w, 08:39–08:40Z vs 08:40–08:41Z). **Verdict chính vẫn
đứng trên 4 pass chuẩn a/b/c/d; pass w CHỈ là thí nghiệm, không tính vào max
verdict.** Script: nhánh (0w) trong pan227.mjs, chỉ kích hoạt khi PAN227_WARMUP=1
(diff đã kiểm — xem §2).

**Kết quả (tính bằng warmup227.py, cùng phương pháp max227.py, 6 chữ số):**

| chỉ số | pass a (không warm-up) | pass w (có warm-up) | kết luận |
|---|---|---|---|
| cửa sổ đầu tone wav −1 L | +0,019540 dB | +0,018173 dB | như nhau (đã sạch sẵn) |
| cửa sổ đầu tone mp3 −1 L | +0,022055 dB | +0,020467 dB | như nhau (đã sạch sẵn) |
| **cửa sổ đầu vid −1 L** | **−0,211298 dB** | **−0,017829 dB** | **TRIỆT — nhỏ hơn ~12 lần** |
| max tone ngoài cửa sổ đầu | 0,043848 dB | 0,045469 dB | trong giới hạn, cùng họ số |
| max vid ngoài cửa sổ đầu | 0,058627 dB | 0,049375 dB | trong giới hạn, cùng họ số |
| sweep first sound | 105 ms | 34 ms | nhanh hơn ~3 lần |
| sweep dropout thực | 0 | 0 | như nhau |
| khung hình wav/mp3/sweep/vid | 292/247/300/192 | 340/349/440/223 | rAF nhanh hơn rõ rệt |
| đồng hồ media (ct-max/wall) | 0,73/0,57/0,57/0,53× | 0,90/0,93/0,99/0,76× | gần tốc độ thật |

- **Hồ sơ leo mức 12 mẫu đầu case vid:** pass a −49,88 → −28,47 dB trong
  0,12–0,41 s (ct 0,02–0,15 s — leo chậm, đuôi lọt cửa sổ đo); pass w −53,12 →
  −28,31 dB trong 0,01–0,20 s (ct 0,00–0,16 s — leo NHANH HƠN, kết thúc TRƯỚC
  cửa sổ đo [0,4, 1,0] s). Cả hai đều có đợt leo khởi động (không có warm-up
  nào xóa được bản chất leo mức của engine); warm-up chỉ DỜI đợt leo về trước
  cửa sổ đo. **Đây là bằng chứng cơ chế, không phải may mắn thống kê:**
  warm-up làm engine ấm → rAF nhanh hơn (440 vs 300 khung sweep) → đồng hồ
  media gần tốc độ thật (sweep 0,99×) → đợt leo kết thúc trước cửa sổ đo.
- **Giới hạn của thí nghiệm (TRUNG THỰC):** n=1 mỗi nhánh — chưa đủ khẳng định
  warm-up triệt ramp MỌI lần (ramp vốn xuất hiện thất thường: 221–224 sạch,
  225a/226a/227a lệch, 226d lệch ở phiên cuối). Tone không kiểm chứng được
  (đã sạch ở cả hai nhánh). Chi phí: +6 s mỗi pass (1 case throwaway) — không
  đáng kể. **Đề xuất sang parent (P2 KHÔNG tự đổi phương pháp đo):** (i) cho
  phép áp dụng warm-up vào phương pháp đo chuẩn từ đợt 228 (mỗi pass chạy 1 case
  throwaway trước khi đo thật); (ii) nếu áp dụng, cửa sổ đầu sẽ đo được mức
  ổn định thật thay vì artefact ramp — lúc đó có thể cân nhắc TÍNH cửa sổ đầu
  vào max verdict trở lại (F-217-P2-1 có thể được dỡ bỏ từng phần — parent quyết);
  (iii) nếu parent chưa quyết, P2-228 chạy thêm 1 pass warm-up đối chứng nữa
  (n=2) để củng cố.
- **F-220-P2-2 GIỮ MỞ** cho tới khi parent quyết (i)/(ii)/(iii) — nợ đã có lời
  giải ứng viên được kiểm chứng, chờ quyết.

### 3.6. Render đối chiếu (render.js thật, đo bằng measure213.py) — 6/6 OK (#172)

- r227-pm1 (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r227-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-226 từng số (≤ 0,01 dB mọi case chung)** (6 spec — render không đổi
  từ đợt 213; render.js md5 `2664d822`, xem §5). Bỏ 10 spec mono (dừng theo dõi mono).

### 3.7. UI hồi quy (pan227a/w/b/c-nhiễm/c-chạy-lại/d, Chromium thật, vite preview 5193) — PASS 5/5 ×6 lần

1. Bundle đã build: 0 lần `createStereoPanner` (cả sáu lần chạy; md5 đầy đủ
   `15532c1a53ee3ff2818811b5298c1b41`, xem §4/F-216-P2-5).
2. MixerPanel hiện (không chọn clip).
3. UI kéo Pan track Video 1 = 0,5 trong store (hook=0,5).
4. Nhãn hàng pan đổi R50 (store → UI).
5. UI kéo Pan track về 0 (trả lại trạng thái, hook=0).

### 3.8. Input RMS thật (decodeAudioData, cả sáu lần chạy — giống hệt nhau)

- stereo-wav 8 s: ch=2, dur=8,00 s, L=R=0,0442 (−27,09 dBFS).
- stereo-mp3 8 s: ch=2, dur=8,00 s, L=0,0442 (−27,09 dBFS), R=0,0442 (−27,09 dBFS).
- vid-mp4 (8 s): ch=2, dur=8,00 s, L=0,0441 (−27,11 dBFS), R=0,0442 (−27,10 dBFS).

## §4. Bài học phương pháp — F-227-P2-1/-2

- **F-227-P2-1 — P2 VI PHẠM LUẬT GATE: CHẠY PASS c SAU KHI GATE #2 BÁO CỜ DECODE
  HIỆN (MỚI — vi phạm đầu tiên của chính P2 dưới luật hợp nhất; P2 TỰ BÁO, KHÔNG
  chờ T10/T2 phát hiện).** Dòng thời gian (giờ Z, đều có bằng chứng file):
  - Gate #5a sạch 08:42:26Z (trước pan-c); cờ DECODE-MEASURING xuất hiện (mtime
    file marker) lúc **08:42:29.928Z** — trong 15 s chờ giữa 2 lần kiểm gate.
  - Gate #5b (08:42:41Z) BÁO ĐỎ: `GATE DO — …/DECODE-MEASURING ton tai, HOAN`
    (exit 1).
  - **Lỗi của P2:** lệnh exec nối các bước bằng `;` thay vì `&&` nên gate fail
    KHÔNG chặn lần chạy — pan227c khởi động 08:42:43.682Z và chạy tới
    08:43:30.103Z, **TOÀN BỘ trong cửa DECODE** (cờ gỡ trước 08:51:17Z).
    Watcher phát hiện lần đầu 08:42:41.714Z (`flagwatch-pan227c.log`, 24 dòng —
    poll 2 s/lần; log ghi ra /tmp, copy vào hidden_files sau gate sạch 08:51:34Z).
  - **Đây là VI PHẠM theo đúng luật siết (k)-226 / T2-226 §7:** "kiểm thấy marker
    hiện mà vẫn ghi/xóa = VI PHẠM" — P2 đã kiểm thấy (gate #5b báo đỏ) mà vẫn
    chạy việc nặng + ghi `pan227c-results.json` trong cửa. Khác F-226-P2-1
    (cờ mở GIỮA lúc chạy, lần chạy bắt đầu sạch): lần này cờ đã hiện TRƯỚC khi
    lần chạy bắt đầu. **P2 KHÔNG tự phán mức độ — parent/T10 phán:** (i) có tính
    là vi phạm W1/DECODE không (P2 cho rằng CÓ — mẫu "kiểm thấy marker hiện mà
    vẫn ghi" đúng như (k)-226 mô tả); (ii) lần c CHẠY LẠI có được chấp nhận làm
    pass c hợp lệ không (P2 cho rằng CÓ — cùng script, cùng phương pháp, gate
    sạch 2 lần, không cờ nào hiện trong lúc chạy, số đo nằm trong họ số của
    a/b/d); (iii) chuỗi DECODE riêng (GIỮ 5 sau đợt 226) có bị ảnh hưởng không
    (P2 không tự tính — parent/T10 phán).
  - **Hành động khắc phục của P2 (theo mẫu F-226-P2-1):** (1) CHỜ read-only tới
    khi cờ gỡ (poll 08:43:47Z/08:44:32Z/08:45:17Z/08:46:02Z/08:46:47Z/08:47:32Z/
    08:48:17Z/08:49:02Z/08:49:47Z/08:50:32Z còn mở; 08:51:17Z đã gỡ — KHÔNG ghi
    file nào trong lúc chờ); (2) double-gate sạch (#6a 08:51:19Z + #6b 08:51:34Z)
    rồi BẢO TOÀN lần c-nhiễm (đổi tên `pan227c-results.json` →
    `pan227c-contaminated-results.json`, md5 `592dafd7…`, + copy flagwatch log);
    (3) double-gate sạch (#7a 08:51:38Z + #7b 08:51:53Z) rồi **CHẠY LẠI lần c**
    (08:51:55.003Z → 08:52:43.199Z; khung hình 243/259/303/213; tone max 0,044243 dB;
    vid max 0,080865 dB; KHÔNG có flagwatch log — không cờ nào hiện). File
    `pan227c-results.json` hiện tại LÀ bản chạy lại; mọi số verdict đứng trên 4
    lần SẠCH (a, b, c-chạy-lại, d).
  - **Số đo lần c-nhiễm (tính lại bằng đúng phương pháp analyze — xem §8):**
    tone max ngoài cửa sổ đầu 0,045926 dB; **vid max ngoài cửa sổ đầu 0,038943 dB**
    (thấp hơn cả lần c chạy lại 0,080865 dB); cửa sổ đầu wav +0,019460, mp3
    +0,021253, vid +0,039670 (đều sạch); sweep 0 dropout thực (first sound
    188 ms); khung hình 238/237/272/197 — THẤP NHẤT đợt ở wav/mp3/sweep;
    ct-max vid 3,20 s (0,64×). **Khác 226b: lần này cửa DECODE KHÔNG làm lệch
    số đo theo hướng xấu** (số nhiễm nằm trong họ số của a/b/d, thậm chí êm
    hơn bản chạy lại) — nhưng P2 vẫn loại bản nhiễm khỏi verdict theo luật:
    số đo trong cửa không được dùng, bất kể trông có "tốt" hay không.
  - **Biện pháp ngăn tái diễn (P2 tự áp dụng từ lần chạy sau sự cố):** mọi lệnh
    exec nối gate + chạy nặng đã đổi sang `&&` (gate fail thì dừng toàn bộ lệnh);
    đồng thời kiểm gate BẰNG LƯỢT EXEC RIÊNG trước mỗi lần chạy nặng (như bài học
    F-216-P2-1) thay vì chỉ nối trong cùng lệnh. Lỗi này là lỗi của P2, không
    phải lỗi của luồng mở cờ (chủ cờ chưa xác minh — marker không ghi chủ;
    thư mục round227-p3 tồn tại với file probe, parent/T10 xác định chủ cờ).
  - Sau sự cố, P2 CHỜ read-only tới khi cờ gỡ rồi double-gate sạch mới chạy
    analyze/max/warmup/unit/tsc/vite (gates #9–#16, xem §7). **6/7 lần chạy nặng
    CÓ WATCHER không chồng lấn cờ DECODE.**
- **F-227-P2-2 — Đồng hồ media chạy chậm CẢ 4 LẦN CHUẨN (tiếp F-226-P2-2).** Bằng chứng
  (ct-max / thời gian wall; tỉ lệ ≈ tốc độ đồng hồ):
  - tone steps (6,0 s wall): a 4,36/3,43 s (0,73/0,57×); b 5,09/4,15 s (0,85/0,69×);
    c 3,63/3,86 s (0,61/0,64×); d 3,97/4,51 s (0,66/0,75×).
  - sweep (7,3 s wall): a 4,17 s (0,57×); b 4,81 s (0,66×); c 4,53 s (0,62×);
    d 4,78 s (0,65×).
  - vid (5,0 s wall): a 2,66 s (0,53×); b 4,20 s (0,84×); c 2,93 s (0,59×);
    d 3,34 s (0,67×).
  - Lần c-nhiễm: vid 3,20 s (0,64× — trong cửa DECODE, xem §4 trên).
  - **Pass w (warm-up) NHANH HẲN: 5,41/5,60 s (0,90/0,93×); sweep 7,26 s
    (0,99×); vid 3,78 s (0,76×)** — bằng chứng phụ rằng đồng hồ chậm là hệ quả
    của engine lạnh/tải khởi động, không phải giới hạn cứng của media (xem §3.5).
  - Số khung rAF tương quan chặt với ct-max: a 292/247/300/192 khung; b
    310/264/306/262; c 243/259/303/213; d 268/303/327/217; c-nhiễm 238/237/272/197;
    w 340/349/440/223 — lần nào ít khung thì ct-max thấp. Trong mỗi hold, ct tăng
    đơn điệu, không pause — media chạy đều chậm, không phải dừng hẳn.
  - Đợt này chậm tương đương đợt 226 (226: 0,52–0,80×; 227: 0,53–0,85×) — có thể
    do nhiều luồng chạy song song trên boot #172 (P3 sampler v2 + T8 harness +
    T9 sampler + các luồng khác cùng khung giờ 08:39–08:57Z) + hiệu năng boot
    mới chưa ổn định. **Số đo vẫn HỢP LỆ** (RMS lấy trên cửa sổ steady-state ở
    mỗi hold; tone 0/56 ô vượt; vid max 0,081 dB, biên 0,039 dB). **KHÔNG chạy
    lại.** Hành động sang 228: giữ đề xuất tách pha nặng P2/P3 + đề xuất warm-up
    (§3.5) — warm-up vừa triệt ramp vừa đưa đồng hồ về gần tốc độ thật.

## §5. Baseline + test (không đổi code nên chỉ hồi quy)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, chạy từ gốc repo theo đúng hướng dẫn trong file;
  ~08:55:19Z, boot #172).
- `tsc --noEmit` (apps/web): **0 lỗi** (08:55:37–08:56:45Z, ~68 s, boot #172).
- `vite build` (apps/web): **PASS, built in 15,59 s** (~08:57:02–08:57:20Z, boot #172)
  — dist byte-identical với bản trước build (cùng tên file + cùng md5 đầy đủ).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:640 `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`);
  tally 42 (giữ nguyên như 226 — không đo lại vì không sửa code).
- Code đo (md5 khớp đợt 213–226 từng file — kiểm 08:57:25Z (#172)):
  `audioEngine.ts` (src/lib) `62a92638ba95ea19d75da66f7f852768`; `audio.ts`
  (packages/video-spec/src/audio.ts) `1c106129faf5f60e3ab044e140c2860a`; `audioEngine212P2.test.ts`
  `1ed5eb38bd76fd346b3de201b46795ab`; `preview.tsx` (apps/web/src/preview.tsx)
  `4ee771972f3d282fb7c5d9d695736c4c` (đầu-8 `4ee77197` — khớp tree-md5.txt của T4-216,
  không đổi từ đợt 212); `render.js` `2664d822`;
  `audiomix.js` (server/render/src) `77141c00e800813df727d8dde24f3cc9`.
- Dist (kiểm trực tiếp bằng md5sum, trước và sau vite build): `index-B1Jbdgz2.js`
  `15532c1a53ee3ff2818811b5298c1b41` (1.777.702 byte); `index-Cx8dFzfR.css`
  `0cd00207f1c42c55ce26357baad476ee` (70.163 byte); 0 `createStereoPanner`.
- `git status` không chạy được trong VM này (fatal: not a git repository)
  — không dùng làm bằng chứng; bằng chứng "không sửa code" là md5 các
  file trên khớp đợt 213–226 + mọi lần ghi của tôi đều ở hidden_files/round227-p2.

## §6. Giới hạn / nợ sang P2-228

1. **Giới hạn stereo đứng 0,049 dB:** max đợt này 0,047978 dB — **0/56 ô vượt —
   SẠCH; chuỗi 0/56 MỚI LẬP LẠI = 1** (sau khi dừng ở 5 cuối đợt 226). Ô wav/mp3
   pan −0,5 L/R vẫn là max 4/4 lần (0,043–0,048 dB đợt này; 18 lần 218–227:
   0,041–0,052 dB) — dao động ngẫu nhiên quanh ~0,046 dB, không lệch hệ thống.
   Giới hạn 0,049 dB đang NGANG mức nhiễu analyser; nếu parent muốn biên an toàn
   thì nới lên ≤0,06 dB (đề xuất cũ F-218-P2-2) hoặc giữ nguyên và tiếp tục chấp
   nhận ô đơn là nhiễu. P2 không tự quyết.
2. **Media tone 8 s (F-221-P2-1):** đã sửa xong — dùng tiếp tone-stereo-8s.wav/mp3
   cho các đợt sau (đo steps 6,0 s / sweep 7,3 s < 8,0 s, còn biên ≥0,7 s). Không
   cần làm lại trừ khi thời gian đo tone thay đổi.
3. **Media vid 8 s (F-219-P2-1):** đã sửa xong — dùng tiếp vid-audio-8s.mp4 cho
   các đợt sau (đo 5,0 s < 8,0 s, còn biên 3,0 s). Không cần làm lại trừ khi
   thời gian đo vid thay đổi.
4. **Cửa sổ đầu vid có ramp (F-220-P2-2): TÁI DIỄN ở lần a (−0,211298 dB, lớn nhất
   từng ghi ở vid) — NỢ GIỮ MỞ, nhưng đã có lời giải ứng viên được kiểm chứng:**
   warm-up triệt ramp (§3.5). Chờ parent quyết (i) áp dụng warm-up vào phương
   pháp đo chuẩn từ 228; (ii) có tính cửa sổ đầu vào max verdict trở lại không;
   (iii) hoặc chạy thêm 1 pass warm-up đối chứng (n=2). P2 KHÔNG tự đổi phương
   pháp đo.
5. **Đồng hồ media chạy chậm (F-227-P2-2, từ F-226-P2-2):** lặp lại — cả 4 lần chuẩn
   đều chậm (0,53–0,85×, tương đương 226). Theo dõi ở 228; nếu vid max tiến sát
   0,12 dB hoặc tone vượt 0,049 dB quá mức chấp nhận ô đơn thì cân nhắc chạy lại
   vào khung giờ P3 không chạy nặng; đề xuất điều phối tách pha nặng P2/P3.
   **MỚI:** warm-up đưa đồng hồ về gần tốc độ thật (0,76–0,99×; sweep 0,99×) — nếu parent
   chấp nhận warm-up chuẩn thì nợ này có thể ĐÓNG cùng F-220-P2-2.
6. **Cờ DECODE mở giữa lúc chạy nặng (F-227-P2-1):** parent/T10 phán (i) có tính vi
   phạm không (P2: CÓ — xem §4); (ii) lần c chạy lại có được chấp nhận làm pass c
   hợp lệ không (P2: có — xem §4); (iii) chuỗi DECODE riêng (GIỮ 5 sau 226) có
   bị ảnh hưởng không. **Biện pháp ngăn tái diễn:** nối gate + chạy nặng bằng
   `&&` + kiểm gate bằng lượt exec riêng trước mỗi lần chạy nặng.
7. **Mono: ĐÃ DỪNG** theo (d2)-219 — không đo lại trừ khi parent yêu cầu (không có số
   mono mới đợt này; render bỏ 10 spec mono).
8. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
   + play + kéo slider track/clip lúc đang phát) — nợ từ 215, giữ nguyên.
9. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
10. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
    chưa đo lại bằng media thật đợt này (ngoài phạm vi (e)).
11. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
    (@playwright/test không được cài — như đợt 213–226);
    selector đã xác minh live bằng playwright-core thay thế (đợt 213; đợt này chỉ
    hồi quy UI tối thiểu 5/5 ×6).
12. Quy tắc bỏ cửa sổ đầu khi tính max (F-217-P2-1) giữ làm lưới an toàn + max luôn
    kiểm chính xác 6 chữ số thập phân, không chỉ số làm tròn (F-219-P2-2) + quy
    ước đếm ô ghi rõ ở §2 (bài học đợt này: đếm 20 ô của 219/220 không ghi rõ
    cách đếm).

## §7. W1 + giới hạn tự kiểm

- **W1: 1 VI PHẠM TỰ BÁO (F-227-P2-1 — xem §4).** P2 chạy pass c sau khi gate #5b
  báo cờ DECODE hiện — đúng mẫu "kiểm thấy marker hiện mà vẫn ghi" mà luật hợp
  nhất (k)-226 cấm từ đợt 227. P2 KHÔNG đối chiếu được windows.md của T4-227
  (thư mục round227-t4 có script + log nhưng chưa có file windows.md lúc P2 viết
  LIMITS này — kiểm 08:57:25Z); parent/T10 phán sau khi đối chiếu windows.md.
  Mọi lần kiểm gate khác của P2 đều sạch; không có marker W1 nào xuất hiện ở bất
  kỳ lần kiểm gate hay poll nào trong cả đợt làm việc của P2 (0 cửa W1 được quan
  sát).
  Kiểm CẢ BỐN đường marker (`repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE` +
  `hidden_files/round226-t4/W1-ACTIVE` + `hidden_files/round227-t4/W1-ACTIVE`) +
  cờ DECODE-MEASURING ở đầu MỌI lệnh nặng (gate227.sh, trong cùng lệnh), theo quy
  tắc đứng (p2)-218 + bài học F-218-P1-1 (kiểm 3 đường — đợt này kiểm 4 đường,
  thêm round227-t4) + F-216-P2-1 (kiểm gate riêng/trước) + kỷ luật DECODE mới
  (g)-223/(e)-224/(e)-225 (vắng 2 lần kiểm liên tiếp mới chạy/ghi — xem §2) +
  luật W1 siết (g)-225 (watcher ghi log ra /tmp, chỉ copy vào hidden_files sau
  gate sạch — xem §2) + **luật W1/DECODE hợp nhất (k)-226 (gate 2 lần + waiter
  gắn cổng + kill theo process group + SIẾT — xem §2)** + bài học F-222-P2-2
  (KHÔNG sửa LIMITS trong cửa W1; gộp các lần sửa, viết xong trước khi cửa mở —
  đợt này LIMITS viết MỘT lần duy nhất, ngay sau gate #16 sạch 08:58:11Z —
  rồi đính chính 5 điểm sau gate #17 sạch 09:00:01Z, xem ghi chú cuối §7/§8).
  Lưu ý: P2 kiểm 4 đường (round226-t4 + round227-t4); watch-flag227.sh kiểm 6 đường
  (thêm round225-t4) — tập kiểm của watcher là siêu tập, an toàn hơn.
- **Một cửa DECODE-MEASURING trong lúc tôi làm việc (chủ cờ chưa xác minh — xem §4):**
  - **Cửa #1: MỞ 08:42:29.928Z (mtime marker) → GỠ trước 08:51:17Z** (~8 phút
    47 giây). Watcher phát hiện lần đầu 08:42:41.714Z (flagwatch-pan227c.log,
    24 dòng); poll read-only 08:43:47Z/08:44:32Z/08:45:17Z/08:46:02Z/08:46:47Z/
    08:47:32Z/08:48:17Z/08:49:02Z/08:49:47Z/08:50:32Z (còn mở), 08:51:17Z (đã gỡ).
    **Chồng lấn với lần pan-c đầu TOÀN BỘ** (xem F-227-P2-1, §4): lần c chạy
    08:42:43.682Z → 08:43:30.103Z, hoàn toàn trong cửa — KHÁC F-226-P2-1 ở chỗ
    lần này cờ đã hiện TRƯỚC khi lần chạy bắt đầu (lỗi gate của P2), không phải
    mở giữa lúc chạy. **6/7 lần chạy nặng CÓ WATCHER không chồng lấn** (render,
    pan a, pan w, pan b, pan c chạy lại, pan d — các file flagwatch-*.log của
    chúng đều KHÔNG TỒN TẠI); analyze/max/warmup chạy double-gate KHÔNG watcher
    (sau khi cờ gỡ); unit/tsc/vite chạy sau khi cờ gỡ + gate sạch.
  - Trong lúc chờ cờ gỡ, P2 chỉ chạy lệnh đọc-only (ls/stat/md5sum/sleep/poll —
    KHÔNG ghi file nào). Lần kiểm nguồn 08:57:25Z (md5sum/stat — chỉ đọc) rơi
    vào sau khi cờ gỡ.
- Các lần kiểm (giờ Z, đều lượt exec riêng hoặc đầu lệnh nặng):
  #1a 08:38:31 + #1b 08:38:46 (mở đợt — kiểm boot #172 + 7 nguồn + 4 W1 + DECODE;
  cặp này đứng ngay trước lần chạy render),
  #2a 08:39:00 + #2b 08:39:15 (chạy pan227a),
  #3a 08:40:14 + #3b 08:40:29 (chạy pan227w — warm-up),
  #4a 08:41:26 + #4b 08:41:41 (chạy pan227b),
  #5a 08:42:26 (sạch) + **#5b 08:42:41 GATE ĐỎ — DECODE hiện (xem F-227-P2-1)**,
  **cờ DECODE mở 08:42:29.928Z (giữa #5a và #5b — xem F-227-P2-1)**,
  #6a 08:51:19 + #6b 08:51:34 (bảo toàn lần c-nhiễm + copy flagwatch log),
  #7a 08:51:38 + #7b 08:51:53 (chạy lại pan227c),
  #8a 08:52:48 + #8b 08:53:03 (chạy pan227d),
  #9a 08:53:56 + #9b 08:54:11 (chạy analyze),
  #10a 08:54:11 + #10b 08:54:26 (chạy max),
  #11a 08:54:41 + #11b 08:54:56 (chạy warmup),
  #12a 08:55:04 + #12b 08:55:19 (chạy unit test),
  #13a 08:55:22 + #13b 08:55:37 (chạy tsc),
  #14a 08:56:47 + #14b 08:57:02 (chạy vite build),
  #15 08:57:30 (gate ĐƠN sau khi tính first-window b/c/d — kiểm boot #172 +
  4 W1 + DECODE, sạch; lần kiểm nguồn đọc-only 08:57:25Z (md5 7 nguồn) KHÔNG
  kèm gate — xem §1),
  #16a 08:57:56 + #16b 08:58:11 (trước khi viết LIMITS — kiểm boot #172 +
  aggregate-226 0af70ac3 + 4 W1 + DECODE, sạch).
  *Sau khi viết LIMITS, P2 phát hiện 5 điểm cần đính chính trong file (số liệu
  đồng hồ pass w, câu về vid lần c, giờ chạy lại c, đánh số gate #2/#15, giờ
  mtime §8) và đã sửa sau cặp gate #17a 08:59:46Z + #17b 09:00:01Z (sạch) —
  xem ghi chú cuối §8. Ngoài các cặp gate trên, mỗi lần chạy nặng còn có 1 lần
  kiểm gate ngay sau khi chạy xong (render 08:38:58Z, pan-a 08:40:11Z, pan-w
  08:41:22Z, pan-b 08:42:25Z, pan-c-nhiễm 08:43:30Z ĐỎ, bảo toàn 08:51:34Z,
  pan-c-chạy-lại 08:52:43Z, pan-d 08:53:53Z, max 08:54:27Z, warmup 08:54:56Z,
  unit 08:55:20Z, tsc 08:56:45Z, vite 08:57:20Z — đều sạch trừ lần pan-c-nhiễm).*
- Các lần poll chỉ-đọc trong lúc chờ cờ DECODE gỡ: 08:43:47Z (còn mở),
  08:44:32Z (còn mở), 08:45:17Z (còn mở), 08:46:02Z (còn mở), 08:46:47Z (còn mở),
  08:47:32Z (còn mở), 08:48:17Z (còn mở), 08:49:02Z (còn mở), 08:49:47Z (còn mở),
  08:50:32Z (còn mở), 08:51:17Z (đã gỡ).
- Chạy nặng trong đợt (đều trên #172; đều ngoài mọi cửa W1 quan sát được; tsc/vite
  build chạy khi cờ DECODE vắng): render.js 6 lượt (~9 s), vite preview 6 phiên
  (5193) + media server (5194) + Chromium headless 6 phiên (~53 s + ~51 s + ~45 s +
  ~47 s + ~51 s + ~50 s), vite build 1 lần (15,59 s), tsc 1 lần (~68 s), unit test
  1 lần (~2 s).
- File evidence/log trong cửa DECODE: **2 file** — `pan227c-contaminated-results.json`
  (gốc ghi 08:43:30Z, trong cửa #1 — xem F-227-P2-1; đổi tên sau khi cờ gỡ) +
  `flagwatch-pan227c.log` (ghi dấu 08:42:41–08:43:28Z — chính là bằng chứng watcher,
  ghi ra /tmp trong lúc chạy, copy vào hidden_files SAU khi cờ gỡ + gate sạch).
  Ngoài 2 file này, 0 file P2 nào có mtime trong cửa DECODE.
  File evidence/log trong cửa W1: không có (0 marker W1 nào được quan sát trong
  cả đợt làm việc của P2).

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (e)-222 / F-212-P2-1).
- File repo thêm: `docs/PHASE9_ROUND227_P2_LIMITS.md` (file này).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round227-p2.txt`
  (NUL-delimited, **2 entry**: `docs/PHASE9_ROUND227_P2_LIMITS.md` +
  `docs/PHASE9_ROUND227_P2_LIMITS.md.done` — theo tiền lệ T7/T56/P2 đợt 213–226
  cho luồng chỉ viết LIMITS; đợt này ghi CẢ .done của chính mình vào paths theo
  brief).
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round227-p2/`
  (pan227.mjs, render227.mjs, analyze227.py, max227.py, warmup227.py, gate227.sh,
  watch-flag227.sh, run-heavy227.sh — xem §2):
  `pan227a-results.json` (180.947 B, 08:40:10Z, md5 `800acc52…`),
  `pan227b-results.json` (199.676 B, 08:42:25Z, md5 `570cda39…`),
  `pan227c-results.json` (bản CHẠY LẠI, 178.676 B, 08:52:43Z, md5 `a7dd90e7…`),
  `pan227d-results.json` (195.544 B, 08:53:53Z, md5 `b3b8902c…`),
  `pan227w-results.json` (pass warm-up, 236.226 B, 08:41:22Z, md5 `e3a7f394…`),
  `pan227c-contaminated-results.json` (165.993 B, 08:43:30Z — bản nhiễm, md5
  `592dafd7f4b44fcc5bfb55b95b4b7905`),
  `flagwatch-pan227c.log` (2.784 B, 24 dòng — md5 `c6a0d023b83346955aadf3e2ecd93c6b`),
  `render227-results.json` (8.334 B, 6 spec, 6/6 OK, 08:38:57Z, md5 `2e911683…`),
  `analyze227-results.txt` (18.022 B, đủ 4 lần sạch + TÓM TẮT, 08:54:11Z),
  `max227-results.txt` (2.988 B, max chính xác 6 chữ số + đếm ô vượt + loop-wrap, 08:54:27Z),
  `warmup227-results.txt` (3.431 B, so sánh pass w vs a + pass c nhiễm, 08:54:56Z),
  `r227-*.spec.json` (6 file, 08:38:49Z),
  `media/` (7 file: tone-stereo.wav `6b14a452`, tone-stereo-214.mp3 `de65b3bc`,
  vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa` — 4 file byte-identical với 226;
  vid-audio-8s.mp4 `7a880825` — 8,000 s, 204.136 B, byte-identical với 226;
  tone-stereo-8s.wav `71809604` — 8,000 s, 1.536.044 B, byte-identical với 226;
  tone-stereo-8s.mp3 `b9b63282` — 8,000 s, 68.181 B, byte-identical với 226),
  `out/` (6 mp4 render + 6 wav giải mã),
  script đo trong thư mục evidence (xem §2).
- *Ghi chú cuối §8 — 5 đính chính sau khi viết LIMITS (sau gate #17 sạch
  09:00:01Z): (1) §0 + §4: đồng hồ pass w "0,90–0,99×" → "0,76–0,99×; sweep
  0,99×"; (2) §3.2: vid lần c "chậm NHẤT đợt cùng lần a" → "chậm thứ hai đợt,
  sau lần a 0,53×"; (3) §4: giờ chạy lại c "08:52:42Z" → "08:52:43.199Z";
  (4) §2 + §7: gate đỏ "#2" → "#5b"; tổng nhóm gate "16" → "17"; đánh số gate
  #2/#15 sửa lại cho đúng thứ tự chạy; (5) §8: giờ mtime b/c/d/render/spec/max
  sửa theo stat thực tế. Không số đo nào thay đổi — chỉ sửa ghi chép.*
