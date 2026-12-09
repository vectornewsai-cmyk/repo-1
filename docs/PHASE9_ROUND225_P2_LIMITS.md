# PHASE9 — ROUND 225 — P2 LIMITS (mixer preview: parity vid + tone, lần sạch thứ 5 liên tiếp — NHƯNG ramp cửa sổ đầu TÁI DIỄN ở lần a)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 35 theo hướng mới.
- Hạn cờ ~05:00Z, hạn cứng 05:35:51Z ngày 01/12/2026. Đóng ~03:51Z.
- **REBOOT GIỮA LÚC MỞ ĐỢT:** boot **#169 chết ~03:19:50Z (sống 7.271 s)**; boot
  **#170 MỚI** (btime 1796095190 = 03:19:50Z 01/12/2026 — cập nhật của parent lúc
  03:25Z; T01-225 §152 xác nhận số hiệu #170). **TOÀN BỘ phép đo đợt này chạy trên
  #170** — P2 bắt đầu sau reboot (gate mở đợt 03:26:37Z, btime đã là 1796095190);
  KHÔNG có phép đo nào chạy trên #169. Btime kiểm ở mọi lần kiểm gate:
  03:26:37Z → 03:50:33Z, không đổi — MỘT boot duy nhất xuyên suốt mọi phép đo,
  KHÔNG reboot trong lúc đo.
- **Verdict đề xuất: CHẤP NHẬN.** Vid cửa dài theo giới hạn đứng ≤0,12 dB:
  **≤0,068 dB** trên 20/20 ô bước-pan ngoài cửa sổ đầu (4 lần chạy độc lập — ĐẠT,
  biên 0,053 dB; kém êm hơn đợt 224 (0,058 dB) nhưng vẫn cách xa giới hạn).
  Parity tone: |Δ| max CHÍNH XÁC **0,047650 dB** (lần a, ô mp3 pan −0,5 L)
  trên 56/56 ô ngoài cửa sổ đầu — **0/56 ô vượt giới hạn đứng 0,049 dB: LẦN THỨ 5
  LIÊN TIẾP tone sạch hoàn toàn** (221: 0,048915 dB; 222: 0,047679 dB;
  223: 0,047943 dB; 224: 0,048846 dB; 225: 0,047650 dB) — biên 0,001350 dB.
  **NHƯNG cửa sổ đầu lần a KHÔNG SẠCH:** tone wav pan −1 −0,051174 dB (VƯỢT
  0,049 dB nếu tính) + vid pan −1 −0,098906 dB — **ramp cửa sổ đầu TÁI DIỄN
  (F-220-P2-2) sau 4 đợt sạch 221–224 — P2 RÚT LẠI đề xuất ĐÓNG nợ đợt 224, nợ
  GIỮ MỞ (xem §3.4/§6.4).** Theo quy tắc F-217-P2-1, cửa sổ đầu vẫn KHÔNG tính
  vào max verdict — verdict trên vẫn đứng. Sweep 0 dropout THỰC ×4 (luật sau
  first sound; số thô 0/0/1/1 — im lặng TRƯỚC first sound, đúng luật loại).
  Loop-wrap = 0 trên 16/16 case. UI 5/5 ×4. **Không sửa code repo.**
  Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical). **W1: 0 VI PHẠM
  theo tự kiểm** (mọi lần kiểm gate đều sạch; windows.md của T4-225 CHƯA công bố
  lúc viết LIMITS nên chưa đối chiếu được — xem §7). **DECODE: 1 CỬA MỞ GIỮA
  LÚC CHẠY NẶNG — F-225-P2-1** (cửa mở 03:33:14.609Z trong lúc pan-d đang chạy;
  các case đo âm thanh đã xong ~15 s trước khi cờ mở nên SỐ ĐO KHÔNG ẢNH HƯỞNG,
  chỉ đuôi kiểm UI + ghi file kết quả chồng lấn — parent/T10 phán xem có tính vi
  phạm không; xem §4/§7). **Đồng hồ media chạy chậm CẢ 4 LẦN — F-225-P2-2**
  (tiếp F-224-P2-2; chậm nhất vid lần a 0,52×; số đo vẫn hợp lệ, KHÔNG chạy lại).

## §0. Tóm tắt

- **Nhiệm vụ (§14.2-224 (k)/(s) bản parent — xem §1):** đo vid theo giới hạn đứng
  ≤0,12 dB (cửa dài, ngoài cửa sổ đầu); parity tone theo giới hạn đứng 0,049 dB
  (parent GIỮ 0,049 dB, KHÔNG nới 0,06 dB); dùng tiếp media tone 8 s +
  vid-audio-8s.mp4; theo dõi đồng hồ media chậm (F-224-P2-2) + ramp cửa sổ đầu vid
  (F-220-P2-2); KHÔNG đo mono; không sửa code repo.
  Kỷ luật cờ DECODE: chỉ chạy việc nặng khi cờ DECODE vắng 2 lần kiểm liên tiếp
  (giữ nguyên cho 225).
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần
  chạy độc lập trên boot #170 (pan225a 03:28Z + pan225b 03:29–03:30Z + pan225c
  03:31–03:32Z + pan225d 03:32–03:33Z):**
  stereo tone 8 s wav/mp3, NGOÀI cửa sổ đầu: |Δ| ≤ **0,048 dB** (lần a — chính xác
  0,047650) / **0,047 dB** (lần b — chính xác 0,047119) / **0,046 dB** (lần c — chính
  xác 0,046014) / **0,045 dB** (lần d — chính xác 0,045308). **0/56 ô vượt 0,049 dB.**
  Δ so với lý thuyết balancePanGains ≤ 0,005 dB.
  Kênh câm ở pan ±1: R tại pan −1 là −76..−134 dBFS (wav −84..−174 dBFS ở ô +1 L);
  L tại pan +1 là −90..−185 dBFS.
- **Vid cửa DÀI, media 8 s (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤
  **0,050 dB** (lần a — chính xác 0,049813) / **0,057 dB** (lần b — chính xác
  0,056729) / **0,055 dB** (lần c — chính xác 0,054830) / **0,067 dB** (lần d — chính
  xác 0,067351). 20/20 ô bước-pan ≤0,067 dB ngoài cửa sổ đầu (16/16 ô ngoài cửa sổ
  đầu; 20/20 gồm cửa sổ đầu ≤0,099 dB — xem §3.4).
  **max toàn đợt 0,067 dB ≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,053 dB.**
  28/28 ô kênh ≤0,067 dB ngoài cửa sổ đầu.
- **Cửa sổ ĐẦU (pan −1): lần a KHÔNG SẠCH, b/c/d SẠCH** (tone wav −0,051/+0,000/
  +0,020/+0,022 dB; tone mp3 +0,021/+0,023/+0,022/+0,020 dB — mp3 sạch cả 4 lần;
  vid −0,099/−0,032/−0,040/+0,032 dB — chỉ lần a lệch lớn). Max gồm cửa sổ đầu
  = 0,051174 dB (tone) / 0,098906 dB (vid) — đều ở lần a.
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần (luật
  sau first sound — first sound 40/189/109/118 ms; luật cũ 0/0/0/0; số thô
  0/0/1/1 — c/d đếm 1 theo luật thô vì cửa sổ 0,0–0,1 s im lặng TRƯỚC first sound
  109/118 ms, đúng luật loại). Tỉ lệ L/R đơn điệu, qua 0 dB tại pan ~0.
- **UI hồi quy 5/5 ×4 lần:** bundle 0 `createStereoPanner`; slider Pan track Video 1 →
  store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical).
- **KHÔNG đo mono đợt này** (dừng theo dõi theo (d2)-219 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-224 — BẢN PARENT 59.224 B / `b9a1833b`)

- **Nguồn quyết:** aggregate-224 **`~/workspace/repo-1/docs/PHASE9_ROUND224_LIMITS.md`
  — 59.224 B / md5 `b9a1833b79d53a86588e1390db5e9d31`** (§14.2-224 của parent;
  kiểm md5 trên đĩa lúc mở đợt 03:25:28Z — KHỚP brief; kiểm lại lúc 03:40:42Z
  (chỉ đọc, trong lúc chờ cờ DECODE) + 03:48:29Z + 03:50:33Z trước khi viết LIMITS
  này — KHỚP cả ba lần, ổn định). Đã đọc toàn bộ §14.2 bản parent (20 bullet (a)–(t)).
  **(k)** parent **GIỮ giới hạn stereo đứng 0,049 dB** — KHÔNG nới thành 0,06 dB.
  **(s)** P2-225: parity vid/tone; theo dõi F-224-P2-2 (đồng hồ media chậm) +
  ramp cửa sổ đầu; tone 0,049 dB GIỮ; T4 đo yên #92; T2 (m) #168/#169 + siết luật W1.
  **(e)** DECODE: F-224-T2-1 = VI PHẠM → chuỗi DECODE riêng 2 → 3 (theo §14.2-224
  bản parent); F-224-P1-2 KHÔNG vi phạm (tsc --noEmit chỉ đọc). Luật DECODE mới
  (ghi trong cửa DECODE mà không kiểm marker = VIOLATION) áp dụng đầy đủ từ đợt 225
  — P2 tuân thủ (kiểm cờ DECODE trước mọi lần ghi/chạy nặng, xem §7; sự cố
  F-225-P2-1 xem §4).
  **(f)** ngưỡng OUTAGE CHƯA NGÃ NGŨ (1.580 hay 1.600 s — theo §14.2-224 bản parent)
  — T7-225 đánh giá kép (P2 không phán).
  **(c)** chuỗi ENOSPC 71 → 72 theo (c)-224 bản parent.
  **(q)** chuỗi (q) theo brief đợt 225: **T10-225 trước 254 → sau 255;
  điều phối-225 = 256; parent-225 trước 256 → sau 257** (P2 chỉ trích dẫn theo brief,
  không tự tính lại; parent/T10 phán khi đóng).
- **Các nguồn khác (kiểm md5 lúc mở đợt 03:25:28Z + trước khi viết LIMITS 03:48:29Z/
  03:50:33Z):** aggregate-223 58.614 B / `33caa827` — KHỚP cả ba lần;
  aggregate-222 47.705 B / `1f78e6ba` — KHỚP cả ba lần;
  aggregate-221 49.381 B / `4e2d74e6` — KHỚP cả ba lần;
  aggregate-220 40.370 B / `82e10b4b` — KHỚP cả ba lần;
  GAP 1.526.656 B / `31b740e3` lúc mở đợt — KHỚP; **GAP ĐỔI lúc 03:43:37Z do T01-225
  append §152 (Đợt 224) — công việc bình thường của T01, KHÔNG phải đổi nguồn bất
  thường**: GAP sau §152 = 1.540.043 B / `da0ecc2e`, 2.907 dòng (kiểm 03:48:29Z);
  §152 đối chiếu §14.2-224 bản parent + ghi nhận reboot #169 → #170 lúc 03:19:50Z.
  Các quyết giao P2 không đổi.
  P2 KHÔNG dùng `hidden_files/round224-parent-verify/` làm nguồn (thư mục giả của
  tiến trình lạ — theo §14.2-224 (n)/(q) bản parent, P2 chỉ dùng
  `hidden_files/round224-parent/` + các file parent đã xác minh).
  P2 KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết.
- **Reboot giữa lúc mở đợt:** #169 chết ~03:19:50Z (sống 7.271 s — theo cập nhật của
  parent lúc 03:25Z); #170 mới btime 1796095190. Mọi phép đo P2-225 chạy trên #170
  (xem đầu file). Không có phép đo nào chạy trên #169 nên không có số đo nào cần
  ghi lại theo boot.

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 224, đổi tên 224→225; logic đo KHÔNG đổi):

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

- **Media thật:** bản sao byte-identical sang `round225-p2/media/` (md5 khớp từng
  file với 224 — xem §8): `tone-stereo.wav` (4 s, CHỈ cho render đối chiếu);
  `tone-stereo-214.mp3` (4 s, giữ lại đối chiếu); `vid-audio.mp4` (gốc 4 s — CHỈ
  dùng cho render đối chiếu); `black.mp4`; `vid-audio-8s.mp4` (8,000 s, 204.136 B,
  md5 `7a880825` — media vid cho preview, dùng tiếp); `tone-stereo-8s.wav`
  (8,000 s, 1.536.044 B, md5 `71809604`) + `tone-stereo-8s.mp3` (8,000 s,
  68.181 B, md5 `b9b63282`) — media tone 8 s từ đợt 221 (F-221-P2-1, dùng tiếp).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.7):
  stereo wav/mp3 8 s −27,09/−27,09 dBFS; vid 8 s −27,11/−27,10 dBFS — giống hệt
  nhau cả bốn lần chạy.
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 6 spec r225-* (stereo ×5 + vid inherit −0,5 — GIỮ NGUYÊN
  spec 224, dùng tone-stereo.wav 4 s gốc + vid-audio.mp4 4 s gốc; render là chuẩn
  MỨC, không phụ thuộc độ dài media — input RMS 8 s = 4 s = −27,09 dBFS nên chuẩn
  render không đổi); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc). Kết quả
  đầy đủ trong render225-results.json. Phân tích so vid preview với bản đồ
  render tone theo pan (như 218–224 — cùng gain pan, cùng mức input).
- **Phân tích:** analyze225.py đọc số render TRỰC TIẾP từ render225-results.json
  (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3); max CHÍNH XÁC
  (6 chữ số thập phân) kiểm riêng bằng max225.py (không chỉ số làm tròn
  3 chữ số của analyze — bài học F-219-P2-2); max225.py còn đếm loop-wrap
  (ct giảm đột ngột >0,5 s) từng case + đếm ô vượt ngưỡng từng loại.
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); **vid cửa dài: 0,6 s cuối
  mỗi hold 1,0 s** (single-playthrough, loop=false — media 8 s, đo 5,0 s).
  Tone 8 s đo steps 6,0 s / sweep 7,3 s < 8,0 s nên KHÔNG BAO GIỜ chạm seam
  (loop=true vẫn giữ như 224 — file không bao giờ chạy tới cuối).
- **Quy ước đếm ô (kế thừa 218–224, GHI RÕ để T10 kiểm lại):** tone: 56 ô
  kênh = 4 lần × 2 media × 7 ô kênh (mỗi lần/media: −1 L; −0,5 L/R; 0 L/R; +0,5 L/R;
  +1 R). Vid: 20 ô bước-pan = 4 lần × 5 bước pan (mỗi ô = max |Δ| trên 2 kênh
  của bước đó) — đồng thời báo 28 ô kênh ngoài cửa sổ đầu để đối chiếu. Cửa sổ
  đầu vẫn tính max riêng, không tính vào max verdict.
- **Áp dụng F-217-P2-1 (phương án bỏ cửa sổ đầu khi tính max):** cửa sổ ĐẦU (pan −1)
  vẫn đo + báo đầy đủ, nhưng KHÔNG tính vào max |Δ| (artefact ramp khởi động);
  max toàn bộ (gồm cửa sổ đầu) vẫn báo riêng để đối chiếu. Đợt này max hai cách
  KHÁC NHAU ở lần a (tone 0,048 → 0,051 dB; vid 0,050 → 0,099 dB — xem §3.4).
- **Kênh câm (pan ±1):** gain 0 → Δ dB vô nghĩa; báo mức tuyệt đối thay vì Δ.
- **BỐN lần chạy độc lập:** pan225.mjs với PAN225_SUFFIX=a/b/c/d (cùng script, cùng
  phương pháp, không đổi biến).
- **Bộ đếm dropout (F-217-P2-2):** chỉ đếm cửa sổ 100 ms SAU first sound (cả hai kênh
  < −60 dBFS); số theo luật cũ (t≥0,1 s) và số thô vẫn báo để đối chiếu.
- Script: `pan225.mjs`, `render225.mjs`, `analyze225.py`, `max225.py`,
  `gate225.sh` (kiểm CẢ BỐN đường marker W1 + DECODE), `watch-flag225.sh`
  (poll cờ 2 s/lần trong lúc việc nặng chạy, ghi dấu khi cờ hiện),
  `run-heavy225.sh` (chạy việc nặng + watcher theo PID, không bao giờ pkill -f —
  bài học F-224-P2-1) — xem §8.
  Script đo thích ứng từ 224 (đổi tên 224→225, media giữ nguyên); logic đo KHÔNG đổi.
  Diff pan224→pan225 + render224→render225 + analyze224→analyze225 + max224→max225
  đã kiểm: CHỈ đổi tên/đường dẫn, không đổi logic.
- **Kỷ luật cờ DECODE (theo (g)-223 + (e)-224): chỉ chạy việc nặng / ghi file khi cờ
  DECODE vắng 2 lần kiểm liên tiếp.** Mỗi lần chạy nặng/ghi: gate225.sh → sleep 15 s →
  gate225.sh lần 2 → mới chạy; đồng thời watcher poll cờ 2 s/lần suốt lúc chạy +
  kiểm gate ngay sau khi chạy xong. Đợt này 13 lần kiểm gate có số + 6 lần poll
  chỉ-đọc trong lúc chờ cờ gỡ; 1 lần cờ DECODE mở giữa lúc chạy nặng (pan-d —
  xem F-225-P2-1); **5/6 lần chạy nặng/ghi file KHÔNG chồng lấn cờ DECODE** (render,
  pan a/b/c, analyze+max — các file flagwatch-*.log của chúng đều KHÔNG TỒN TẠI);
  unit/tsc/vite chạy sau khi cờ gỡ + gate sạch.
  File watcher log chỉ được tạo khi cờ hiện — chỉ 1/7 log tồn tại
  (flagwatch-pan225d.log — xem §4/§7).

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone 8 s — lần a (296/309 mẫu, #170, 03:28–03:29Z):** input −27,09 dBFS/kênh.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | prev mp3 L/R (dBFS) | Δprev−ren (mp3) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,16 / câm | **−0,051** / — | −27,09 / câm | **+0,021** / — |
| −0,5 | −27,78 / −35,44 | +0,043 / +0,044 | −27,78 / −35,44 | +0,048 / +0,044 |
| 0 | −27,09 / −27,09 | +0,018 / +0,032 | −27,09 / −27,09 | +0,018 / +0,037 |
| +0,5 | −35,44 / −27,78 | +0,039 / −0,006 | −35,43 / −27,77 | +0,041 / +0,003 |
| +1 | câm / −27,09 | — / +0,029 | câm / −27,09 | — / +0,030 |

→ Ngoài cửa sổ đầu: |Δ| ≤ **0,048 dB** (chính xác 0,047650 — ô mp3 pan −0,5 L).
Δprev−lý thuyết ≤ 0,005 dB. Cửa sổ đầu wav −0,051174 dB (CHÍNH XÁC, xem §3.4).

**Stereo tone 8 s — lần b (217/233 mẫu, #170, 03:29–03:30Z):** |Δprev−ren| ≤ **0,047 dB**
(chính xác 0,047119 — ô wav pan −0,5 L; wav −1: +0,000 — sạch; −0,5: +0,047/+0,039;
0: +0,015/+0,028; +0,5: +0,042/−0,001; +1: R +0,028; mp3 −1: +0,023 — sạch; mp3
−0,5 L +0,043/R +0,045; 0: +0,015/+0,034; +0,5: +0,040/+0,001; +1: R +0,024).
Δprev−lý thuyết ≤ 0,007 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần c (268/238 mẫu, #170, 03:31–03:32Z):** |Δprev−ren| ≤ **0,046 dB**
(chính xác 0,046014 — ô mp3 pan −0,5 R; wav −1: +0,020 — sạch; −0,5: +0,040/+0,044;
0: +0,016/+0,032; +0,5: +0,040/−0,001; +1: R +0,026; mp3 −1: +0,022 — sạch; mp3
−0,5 L +0,045/R +0,046; 0: +0,017/+0,032; +0,5: +0,041/−0,005; +1: R +0,022).
Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần d (246/211 mẫu, #170, 03:32–03:33Z):** |Δprev−ren| ≤ **0,045 dB**
(chính xác 0,045308 — ô mp3 pan −0,5 L; wav −1: +0,022 — sạch; −0,5: +0,042/+0,042;
0: +0,019/+0,037; +0,5: +0,036/−0,003; +1: R +0,027; mp3 −1: +0,020 — sạch; mp3
−0,5 L +0,045/R +0,042; 0: +0,022/+0,039; +0,5: +0,041/−0,001; +1: R +0,028).
Δprev−lý thuyết ≤ 0,004 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

→ **Ngoài cửa sổ đầu: 56/56 ô stereo ≤0,049 dB; max toàn đợt CHÍNH XÁC 0,047650 dB**
(lần a, ô mp3 pan −0,5 L — CÙNG HỌ outlier của cả 218–224, nhưng lần này
NẰM TRONG giới hạn với biên 0,001350 dB). **0/56 ô vượt 0,049 dB** — lần thứ 5 liên
tiếp tone sạch hoàn toàn. Top 5 ô |Δ|: a mp3 −0,5 L +0,047650; b wav −0,5 L
+0,047119; c mp3 −0,5 R +0,046014; d mp3 −0,5 L +0,045308; c mp3 −0,5 L +0,044749.
Ô outlier 16 lần chạy 218–225: 0,041–0,052 dB — dao động ngẫu nhiên, không lệch hệ
thống (đợt này 0,045–0,048 dB).

### 3.2. Video thật vid-audio-8s.mp4, cửa dài (single-playthrough, loop=false, hold 1,0 s, lấy 0,6 s cuối) — giới hạn đứng ≤0,12 dB

| pan | lần a prev L/R | lần a Δprev−ren L/R | lần b prev L/R | lần b Δprev−ren L/R | lần c prev L/R | lần c Δprev−ren L/R | lần d prev L/R | lần d Δprev−ren L/R |
|---|---|---|---|---|---|---|---|---|
| −1 | −27,21 / câm | **−0,099** | −27,14 / câm | **−0,032** | −27,15 / câm | **−0,040** | −27,08 / câm | **+0,032** |
| −0,5 | −27,87 / −35,53 | −0,050 / −0,050 | −27,88 / −35,53 | −0,057 / −0,053 | −27,88 / −35,51 | −0,055 / −0,027 | −27,83 / −35,41 | −0,011 / +0,067 |
| 0 | −27,10 / −27,11 | +0,008 / +0,012 | −27,13 / −27,08 | −0,022 / +0,042 | −27,15 / −27,10 | −0,042 / +0,029 | −27,12 / −27,11 | −0,007 / +0,018 |
| +0,5 | −35,46 / −27,79 | +0,019 / −0,016 | −35,45 / −27,79 | +0,025 / −0,008 | −35,50 / −27,81 | −0,026 / −0,034 | −35,47 / −27,82 | +0,005 / −0,043 |
| +1 | câm / −27,09 | — / +0,030 | câm / −27,12 | — / −0,004 | câm / −27,10 | — / +0,021 | câm / −27,07 | — / +0,043 |

→ Ngoài cửa sổ đầu, trên 20 ô bước-pan (28 ô kênh): |Δ| max **0,067 dB** (chính xác
0,067351 — lần d pan −0,5 R); 20/20 ô bước-pan ≤0,067 dB ngoài cửa sổ đầu
(16/16 ô ngoài cửa sổ đầu; 20/20 gồm cửa sổ đầu ≤0,099 dB — xem §3.4).
**≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,053 dB.** KHÔNG còn ô vô hiệu nào.
Top 5 ô kênh: d −0,5 R +0,067351; b −0,5 L −0,056729; c −0,5 L −0,054830;
b −0,5 R −0,053163; a −0,5 L −0,049813.
- Vid kém êm hơn đợt 224 (max 0,058 → 0,067 dB) dù đồng hồ media lần d (max đợt)
  KHÔNG phải chậm nhất (vid lần d 0,73× — nhanh nhất đợt; lần a chậm nhất 0,52×
  chỉ max 0,050 dB ngoài cửa sổ đầu): tương quan giữa đồng hồ chậm và độ lớn sai số
  KHÔNG ổn định qua các đợt — không đủ căn cứ kết luận nhân quả; số đo vẫn hợp lệ
  (RMS lấy trên cửa sổ steady-state; mọi ô vẫn trong giới hạn với biên lớn ở vid).
  Lệch vid so với lý thuyết (ngoài cửa sổ đầu): −0,101..+0,022 dB (lớn nhất lần b
  pan −0,5 L −0,101) — cùng họ nhiễu, không phải lệch hệ thống (dấu đổi chiều qua
  các lần và các ô).
- Lưu ý về ct (vị trí media): lần a vid ct cuối cửa sổ pan +1 là 2,59 s; các lần
  b/c/d là 3,05/2,79/3,65 s (xem F-225-P2-2). F-218-P2-1 vẫn sửa đúng
  (media vid 8 s không chạm cuối — ct-max mọi lần đều < 8,0 s).

### 3.3. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav 8 s, 7,3 s)

- **Lần a (271 mẫu) / b (288 mẫu) / c (296 mẫu) / d (278 mẫu): Dropout THỰC: 0** cả bốn lần
  (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound; first sound wall
  40 / 189 / 109 / 118 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0; số thô
  (đếm cả cửa sổ đầu) 0/0/**1**/**1** — c/d đếm 1 theo luật thô vì cửa sổ 0,0–0,1 s
  im lặng TRƯỚC first sound 109/118 ms — đúng luật loại, KHÔNG phải dropout thật
  (cùng mẫu như lần b đợt 220/221 và lần d đợt 222/224; lần a first sound 40 ms nên
  số thô = 0; lần b first sound 189 ms nhưng cửa sổ 0,1–0,2 s đã có tiếng nên số thô = 0).
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả bốn lần:
  lần a: −1 → +27,02 dB; −0,5 → +7,56 dB; 0 → +0,07 dB; +0,5 → −7,52 dB;
  +1 → −24,83 dB. Lần b: −1 → +29,48 dB; −0,5 → +7,27 dB; 0 → +0,25 dB;
  +0,5 → −7,53 dB; +1 → −24,01 dB. Lần c: −1 → +27,20 dB; −0,5 → +7,44 dB;
  0 → −0,15 dB; +0,5 → −7,46 dB; +1 → −25,87 dB. Lần d: −1 → +29,97 dB;
  −0,5 → +7,77 dB; 0 → +0,20 dB; +0,5 → −7,52 dB; +1 → −25,90 dB.
  Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±24–30 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214–224.)

### 3.4. Cửa sổ đầu + F-220-P2-2 (ramp TÁI DIỄN ở lần a — lần đầu sau 4 đợt sạch)

**Cửa sổ đầu (pan −1) — tone wav + vid lần a LỆCH, còn lại SẠCH:**

| ô cửa sổ đầu | Δprev−ren | mẫu đầu cửa sổ | kết luận |
|---|---|---|---|
| a/b/c/d tone wav −1 | −0,051/+0,000/+0,020/+0,022 | a: L −27,16 (thấp hơn −27,09 đúng ~0,05 dB ngay từ đầu) | a LỆCH (ramp), b/c/d sạch |
| a/b/c/d tone mp3 −1 | +0,021/+0,023/+0,022/+0,020 | L −27,09 ngay từ đầu | sạch cả 4 lần |
| a/b/c/d vid −1 | −0,099/−0,032/−0,040/+0,032 | a: L −27,21 (thấp hơn −27,11 đúng ~0,10 dB) | a LỆCH (ramp), b/c/d sạch |

- **F-220-P2-2 — Ramp cửa sổ đầu vid TÁI DIỄN ở lần a (sau 4 đợt sạch 221–224).**
  Lần a vid pan −1 −0,098906 dB (CHÍNH XÁC) — cùng họ với ramp đợt 220 (−0,138 dB),
  nhỏ hơn nhưng rõ ràng (mức thấp ngay từ đầu, không leo dần trong cửa sổ —
  xem ct 0,17–0,53 s, n=22). Tone wav lần a cũng lệch −0,051174 dB (CHÍNH XÁC) —
  VƯỢT giới hạn 0,049 dB nếu tính cửa sổ đầu (nhưng theo F-217-P2-1 thì KHÔNG tính
  vào max verdict). **P2 RÚT LẠI đề xuất ĐÓNG nợ của đợt 224 — nợ GIỮ MỞ.**
  Ramp chỉ xuất hiện ở LẦN ĐẦU TIÊN của đợt (lần a — phiên Chromium/vite preview đầu
  tiên trên boot #170 mới), b/c/d sạch: nghiêng về artefact khởi động lạnh
  (cold-start) của phiên đầu trên boot mới, không phải hồi quy code (code không đổi
  — md5 khớp 224, xem §5; mp3 lần a sạch vì mp3 là case thứ 2, chạy sau khi engine
  đã ấm; vid lần a vẫn lệch vì vid là media khác, decode lạnh lại từ đầu).
  **Nợ sang 226:** theo dõi cửa sổ đầu lần a của đợt sau — nếu lần a đợt 226 cũng
  lệch thì xác nhận giả thuyết cold-start (và cân nhắc warm-up 1 lần trước khi đo);
  nếu sạch thì ramp đợt này là sự cố một lần.
- **Media tone 8 s (F-221-P2-1):** dùng tiếp, không làm lại — loop-wrap = 0 trên
  16/16 case (4 lần × wav-steps, mp3-steps, sweep, vid-steps); ct-max: tone steps
  3,41–4,90 s, sweep 4,38–4,81 s, vid 2,59–3,65 s — tất cả < 8,0 s, không bao giờ
  chạm cuối file (dù đồng hồ chậm — xem F-225-P2-2). Max tone 0,047650 dB là nhiễu analyser thuần túy.

### 3.5. Render đối chiếu (render.js thật, đo bằng measure213.py) — 6/6 OK (#170)

- r225-pm1 (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r225-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-224 từng số (≤ 0,01 dB mọi case chung)** (6 spec — render không đổi
  từ đợt 213; render.js md5 `2664d822`, xem §5). Bỏ 10 spec mono (dừng theo dõi mono).

### 3.6. UI hồi quy (pan225a/b/c/d, Chromium thật, vite preview 5193) — PASS 5/5 ×4 lần

1. Bundle đã build: 0 lần `createStereoPanner` (cả bốn lần chạy; md5 đầy đủ
   `15532c1a53ee3ff2818811b5298c1b41`, xem §4/F-216-P2-5).
2. MixerPanel hiện (không chọn clip).
3. UI kéo Pan track Video 1 = 0,5 trong store (hook=0,5).
4. Nhãn hàng pan đổi R50 (store → UI).
5. UI kéo Pan track về 0 (trả lại trạng thái, hook=0).

### 3.7. Input RMS thật (decodeAudioData, cả bốn lần chạy — giống hệt nhau)

- stereo-wav 8 s: ch=2, dur=8,00 s, L=R=0,0442 (−27,09 dBFS).
- stereo-mp3 8 s: ch=2, dur=8,00 s, L=0,0442 (−27,09 dBFS), R=0,0442 (−27,09 dBFS).
- vid-mp4 (8 s): ch=2, dur=8,00 s, L=0,0441 (−27,11 dBFS), R=0,0442 (−27,10 dBFS).

## §4. Bài học phương pháp — F-225-P2-1/-2

- **F-225-P2-1 — CỜ DECODE-MEASURING MỞ GIỮA LÚC PAN-d ĐANG CHẠY NẶNG (MỚI —
  lần đầu tiên một cờ DECODE chồng lấn đuôi một lần chạy nặng của P2).**
  Dòng thời gian (giờ Z, đều có bằng chứng file):
  - Pan-d bắt đầu 03:32:31.053Z (gate #6a sạch 03:32:12Z + #6b sạch 03:32:27Z —
    cờ vắng 2 lần kiểm liên tiếp, ĐÚNG luật mới).
  - Cờ DECODE-MEASURING xuất hiện (mtime file marker) lúc **03:33:14.609Z** —
    trong lúc pan-d vẫn chạy (pan-d kết thúc 03:33:17.104Z).
  - Watcher của P2 phát hiện lần đầu lúc **03:33:16.235Z**
    (`flagwatch-pan225d.log`, 1 dòng duy nhất — poll 2 s/lần).
  - Pan-d ghi file kết quả `pan225d-results.json` lúc **03:33:17.122Z** — TRONG cửa
    DECODE (cờ gỡ trước 03:43:22Z; cửa kéo dài ~10 phút — dài nhất từng ghi).
  - **Các case đo ÂM THANH đã xong TRƯỚC khi cờ mở:** 4 case âm thanh tổng
    24.340 ms (wav-steps 6.007 s + mp3-steps 6.006 s + sweep 7.321 s + vid-steps
    5.006 s) + setup ~2–4 s → case cuối (vid) kết thúc ≈03:32:59Z, tức **~15 s
    TRƯỚC khi cờ mở (03:33:14.609Z)**. Phần chồng lấn chỉ là đuôi kiểm UI
    (MixerPanel/slider/nhãn/trả về 0) + ghi file kết quả. **SỐ ĐO ÂM THANH
    KHÔNG ẢNH HƯỞNG** (mọi ô tone/vid của lần d đều trong giới hạn, không lệch
    khỏi họ số của a/b/c; ct-max lần d 4,05/3,41/4,81/3,65 s — bình thường).
  - **P2 KHÔNG tự phán vi phạm:** theo chữ luật DECODE mới (ghi trong cửa DECODE
    mà không kiểm marker = VIOLATION), file kết quả lần d được ghi trong cửa mà
    P2 không kiểm marker ngay trước khi ghi — nhưng lần chạy BẮT ĐẦU với gate sạch
    2 lần, cờ do luồng khác (P3) mở GIỮA lúc chạy, và P2 không có cơ chế dừng
    giữa chừng một lần chạy đang dở (watcher chỉ ghi dấu, không kill). **Parent/T10
    phán:** (i) có tính là vi phạm luật cờ DECODE của P2 không; (ii) có cần chạy
    lại lần d không (P2 cho rằng KHÔNG — số đo âm thanh xong trước cờ, xem trên);
    (iii) có cần luật bổ sung không (ví dụ: P3 kiểm tra không có luồng nào đang
    chạy nặng trước khi mở cờ DECODE, hoặc P2 kiểm marker ngay trước khi ghi file
    kết quả trong script pan — P2 sẽ làm điều này từ đợt 226 nếu parent đồng ý).
  - Sau sự cố, P2 CHỜ read-only (poll 03:33:48Z/03:34:43Z/03:36:20Z/03:38:32Z/
    03:40:42Z — cờ còn mở; 03:43:22Z/03:44:03Z — đã gỡ), rồi double-gate sạch
    mới chạy analyze/max/unit/tsc/vite (gates #7–#11, xem §7). **5/6 lần chạy
    nặng/ghi file KHÔNG chồng lấn cờ DECODE.**
- **F-225-P2-2 — Đồng hồ media chạy chậm CẢ 4 LẦN (tiếp F-224-P2-2).** Bằng chứng
  (ct-max / thời gian wall; tỉ lệ ≈ tốc độ đồng hồ):
  - tone steps (6,0 s wall): a 4,90/4,89 s (0,82×); b 3,67/3,48 s (0,61/0,58×);
    c 3,78/3,54 s (0,63/0,59×); d 4,05/3,41 s (0,68/0,57×).
  - sweep (7,3 s wall): a 4,38 s (0,60×); b 4,43 s (0,61×); c 4,42 s (0,61×);
    d 4,81 s (0,66×).
  - vid (5,0 s wall): a 2,59 s (0,52× — CHẬM NHẤT đợt); b 3,05 s (0,61×);
    c 2,79 s (0,56×); d 3,65 s (0,73× — nhanh nhất đợt).
  - Số khung rAF tương quan chặt với ct-max: a 296/309/271/175 khung; b
    217/233/288/208; c 268/238/296/195; d 246/211/278/219 — lần nào ít khung thì
    ct-max thấp. Trong mỗi hold, ct tăng đơn điệu, không pause — media chạy đều
    chậm, không phải dừng hẳn.
  - Đợt này chậm hơn đợt 224 trên mọi case (224: 0,60–0,99×; 225: 0,52–0,82×) —
    có thể do nhiều luồng redo/heavy chạy song song trên boot #170 mới (P3 sampler
    v2 + T8 harness + các luồng khác cùng khung giờ 03:30–03:45Z) + hiệu năng boot
    mới chưa ổn định. **Số đo vẫn HỢP LỆ** (RMS lấy trên cửa sổ steady-state ở
    mỗi hold; mọi ô vẫn trong giới hạn; tone max 0,047650 dB nằm ở lần a — lần
    KHÔNG chậm nhất; vid max 0,067351 dB nằm ở lần d — lần vid NHANH nhất).
    **KHÔNG chạy lại.** Hành động sang 226: giữ đề xuất đợt 224 (điều phối tách
    pha nặng P2/P3) + cân nhắc warm-up 1 lần trước khi đo (xem §3.4).

## §5. Baseline + test (không đổi code nên chỉ hồi quy)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, chạy từ gốc repo theo đúng hướng dẫn trong file;
  ~03:46:02Z, boot #170).
- `tsc --noEmit` (apps/web): **0 lỗi** (03:46:21–03:47:29Z, ~68 s, boot #170).
- `vite build` (apps/web): **PASS, built in 21,70 s** (~03:47:51–03:48:13Z, boot #170)
  — dist byte-identical với bản trước build (cùng tên file + cùng md5 đầy đủ).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:640 `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`);
  tally 42 (giữ nguyên như 224 — không đo lại vì không sửa code).
- Code đo (md5 khớp đợt 213–224 từng file — kiểm 03:48:29Z (#170)):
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
  file trên khớp đợt 213–224 + mọi lần ghi của tôi đều ở hidden_files/round225-p2.

## §6. Giới hạn / nợ sang P2-226

1. **Giới hạn stereo đứng 0,049 dB:** max đợt này 0,047650 dB — **0/56 ô vượt**,
   lần thứ 5 liên tiếp tone sạch hoàn toàn. Ô wav/mp3 pan −0,5 L/R vẫn là max 4/4 lần
   (0,045–0,048 dB đợt này; 16 lần 218–225: 0,041–0,052 dB) — dao động ngẫu nhiên
   quanh ~0,047 dB, không lệch hệ thống. **Biên 0,001350 dB.** Giới hạn 0,049 dB
   đang NGANG mức nhiễu analyser; nếu parent muốn biên an toàn thì nới lên ≤0,06 dB
   (đề xuất cũ F-218-P2-2) hoặc giữ nguyên và tiếp tục chấp nhận ô đơn là nhiễu.
   P2 không tự quyết. Đợt này KHÔNG cần dùng tới mức chấp nhận ô đơn vượt ≤0,005 dB
   (max ngoài cửa sổ đầu vẫn trong giới hạn).
2. **Media tone 8 s (F-221-P2-1):** đã sửa xong — dùng tiếp tone-stereo-8s.wav/mp3
   cho các đợt sau (đo steps 6,0 s / sweep 7,3 s < 8,0 s, còn biên ≥0,7 s). Không
   cần làm lại trừ khi thời gian đo tone thay đổi.
3. **Media vid 8 s (F-219-P2-1):** đã sửa xong — dùng tiếp vid-audio-8s.mp4 cho
   các đợt sau (đo 5,0 s < 8,0 s, còn biên 3,0 s). Không cần làm lại trừ khi
   thời gian đo vid thay đổi.
4. **Cửa sổ đầu vid có ramp (F-220-P2-2): TÁI DIỄN ở lần a đợt này — NỢ GIỮ MỞ
   (P2 RÚT LẠI đề xuất ĐÓNG của đợt 224).** Lần a: tone wav −0,051174 dB + vid
   −0,098906 dB (cả hai đều lệch âm — mức thấp lúc mở đầu). Giả thuyết mới:
   cold-start của phiên đầu tiên trên boot mới (xem §3.4). Nợ sang 226: theo dõi
   cửa sổ đầu lần a đợt sau; nếu lặp lại thì xác nhận cold-start và cân nhắc warm-up.
5. **Đồng hồ media chạy chậm (F-225-P2-2, từ F-224-P2-2):** lặp lại — cả 4 lần đều
   chậm, chậm hơn đợt 224 (0,52–0,82× so với 0,60–0,99×). Theo dõi ở 226; nếu vid
   max tiến sát 0,12 dB hoặc tone vượt 0,049 dB thì cân nhắc chạy lại vào khung giờ
   P3 không chạy nặng; đề xuất điều phối tách pha nặng P2/P3.
6. **Cờ DECODE mở giữa lúc chạy nặng (F-225-P2-1):** parent/T10 phán (i) có tính vi
   phạm không; (ii) có cần chạy lại lần d không (P2: không); (iii) có cần luật bổ
   sung không (P3 kiểm trước khi mở cờ / P2 kiểm marker trước khi ghi file kết quả).
7. **Mono: ĐÃ DỪNG** theo (d2)-219 — không đo lại trừ khi parent yêu cầu (không có số
   mono mới đợt này; render bỏ 10 spec mono).
8. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
   + play + kéo slider track/clip lúc đang phát) — nợ từ 215, giữ nguyên.
9. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
10. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
    chưa đo lại bằng media thật đợt này (ngoài phạm vi (e)).
11. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
    (@playwright/test không được cài — như đợt 213–224);
    selector đã xác minh live bằng playwright-core thay thế (đợt 213; đợt này chỉ
    hồi quy UI tối thiểu 5/5 ×4).
12. Quy tắc bỏ cửa sổ đầu khi tính max (F-217-P2-1) giữ làm lưới an toàn + max luôn
    kiểm chính xác 6 chữ số thập phân, không chỉ số làm tròn (F-219-P2-2) + quy
    ước đếm ô ghi rõ ở §2 (bài học đợt này: đếm 20 ô của 219/220 không ghi rõ
    cách đếm).

## §7. W1 + giới hạn tự kiểm

- **W1: 0 VI PHẠM (P2 tự kiểm — KHÔNG đối chiếu được windows.md của T4-225).**
  T4-225 chưa công bố windows.md lúc P2 viết LIMITS này (thư mục round225-t4 có
  script attempt đang chạy, chưa có file windows.md — kiểm 03:48:29Z). Mọi lần kiểm
  gate của P2 đều sạch (không marker nào tồn tại ở bất kỳ lần kiểm nào); không có
  file P2 nào có mtime trong khoảng của bất kỳ cửa W1 nào mà P2 quan sát được
  (không cửa W1 nào được quan sát trong cả đợt làm việc của P2 — 0 marker W1
  xuất hiện ở bất kỳ lần kiểm gate hay poll nào).
  Kiểm CẢ BỐN đường marker (`repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE` +
  `hidden_files/round224-t4/W1-ACTIVE` + `hidden_files/round225-t4/W1-ACTIVE`) +
  cờ DECODE-MEASURING ở đầu MỌI lệnh nặng (gate225.sh, trong cùng lệnh), theo quy
  tắc đứng (p2)-218 + bài học F-218-P1-1 (kiểm 3 đường — đợt này kiểm 4 đường,
  thêm round225-t4) + F-216-P2-1 (kiểm gate riêng/trước) + kỷ luật DECODE mới
  (g)-223/(e)-224 (vắng 2 lần kiểm liên tiếp mới chạy/ghi — xem §2) + **bài học
  F-222-P2-2 (KHÔNG sửa LIMITS trong cửa W1; gộp các lần sửa, viết xong trước khi
  cửa mở — đợt này LIMITS viết MỘT lần duy nhất, ngay sau gate #13 sạch 03:50:33Z).**
  Lưu ý: P2 kiểm 4 đường (round224-t4 + round225-t4); watch-flag225.sh kiểm 5 đường
  (thêm round223-t4) — tập kiểm của watcher là siêu tập, an toàn hơn.
- **Một cửa DECODE-MEASURING trong lúc tôi làm việc (P3-225):**
  - **Cửa #1: MỞ 03:33:14.609Z (mtime marker) → GỠ trước 03:43:22Z** (~10 phút —
    dài nhất từng ghi; các cửa đợt 224 chỉ ~3–6 phút). Watcher phát hiện lần đầu
    03:33:16.235Z (flagwatch-pan225d.log, 1 dòng duy nhất); poll read-only
    03:33:48Z/03:34:43Z/03:36:20Z/03:38:32Z/03:40:42Z (còn mở), 03:43:22Z/03:44:03Z
    (đã gỡ). **Chồng lấn với đuôi pan-d** (xem F-225-P2-1, §4): các case đo âm thanh
    xong ≈03:32:59Z (~15 s trước khi cờ mở); chỉ đuôi kiểm UI + ghi file kết quả
    (03:33:17.122Z) chồng lấn. **5/6 lần chạy nặng/ghi file KHÔNG chồng lấn**
    (render, pan a/b/c, analyze+max — các file flagwatch-*.log của chúng đều
    KHÔNG TỒN TẠI); unit/tsc/vite chạy sau khi cờ gỡ + gate sạch.
  - Trong lúc chờ cờ gỡ, P2 chỉ chạy lệnh đọc-only (ls/stat/md5sum/sleep — KHÔNG
    ghi file nào). Lần kiểm nguồn 03:40:42Z (md5sum/stat — chỉ đọc) rơi vào trong
    cửa #1 nhưng KHÔNG ghi file nào nên không vi phạm.
- Các lần kiểm (giờ Z, đều lượt exec riêng hoặc đầu lệnh nặng):
  #1 03:26:37 (mở đợt — kiểm boot #170 + 6 nguồn + 4 W1 + DECODE),
  #2a 03:26:51 + #2b 03:27:06 (chạy render),
  #3a 03:27:44 + #3b 03:27:59 (chạy pan225a),
  #4a 03:29:32 + #4b 03:29:47 (chạy pan225b),
  #5a 03:30:56 + #5b 03:31:11 (chạy pan225c),
  #6a 03:32:12 + #6b 03:32:27 (chạy pan225d),
  **cờ DECODE mở 03:33:14.609Z (giữa pan-d — xem F-225-P2-1)**,
  #7a 03:44:12 + #7b 03:44:27 (chạy analyze),
  #8a 03:44:27 + #8b 03:44:42 (chạy max),
  #9a 03:45:45 + #9b 03:46:00 (chạy unit test),
  #10a 03:46:06 + #10b 03:46:21 (chạy tsc),
  #11a 03:47:36 + #11b 03:47:51 (chạy vite build),
  #12 03:48:29 (kiểm cuối — boot #170 + 6 nguồn + 4 W1 + DECODE, sạch;
  GAP đổi do T01-225 append §152 lúc 03:43:37Z — công việc bình thường, xem §1),
  #13a 03:50:18 + #13b 03:50:33 (trước khi viết LIMITS — kiểm boot #170 +
  aggregate-224 b9a1833b + 4 W1 + DECODE, sạch).
- Các lần poll chỉ-đọc trong lúc chờ cờ DECODE gỡ: 03:33:48Z (còn mở),
  03:34:43Z (còn mở), 03:36:20Z (còn mở), 03:38:32Z (còn mở), 03:40:42Z (còn mở),
  03:43:22Z (đã gỡ), 03:44:03Z (đã gỡ).
- Chạy nặng trong đợt (đều trên #170; đều ngoài mọi cửa W1 quan sát được; tsc/vite
  build chạy khi cờ DECODE vắng): render.js 6 lượt (~10 s), vite preview 4 phiên
  (5193) + media server (5194) + Chromium headless 4 phiên (~94 s + ~72 s + ~67 s +
  ~65 s), vite build 1 lần (21,70 s), tsc 1 lần (~68 s), unit test 1 lần (~2 s).
- File evidence/log trong cửa DECODE: **1 file** — `pan225d-results.json`
  (ghi 03:33:17.122Z, trong cửa #1 — xem F-225-P2-1) + `flagwatch-pan225d.log`
  (ghi dấu 03:33:16.235Z — chính là bằng chứng watcher, ghi bởi watcher poll).
  Ngoài 2 file này, 0 file P2 nào có mtime trong cửa DECODE.
  File evidence/log trong cửa W1: không có (0 marker W1 nào được quan sát trong
  cả đợt làm việc của P2).

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (e)-222 / F-212-P2-1).
- File repo thêm: `docs/PHASE9_ROUND225_P2_LIMITS.md` (file này).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round225-p2.txt`
  (NUL-delimited, **1 entry**: `docs/PHASE9_ROUND225_P2_LIMITS.md` —
  theo tiền lệ T7/T56/P2 đợt 213–224 cho luồng chỉ viết LIMITS).
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round225-p2/`
  (pan225.mjs, render225.mjs, analyze225.py, max225.py, gate225.sh, watch-flag225.sh,
  run-heavy225.sh — xem §2):
  `pan225a-results.json` (183.433 B, 03:29:17Z), `pan225b-results.json` (166.771 B,
  03:30:43Z), `pan225c-results.json` (175.308 B, 03:32:02Z),
  `pan225d-results.json` (167.071 B, 03:33:17Z — ghi trong cửa DECODE, xem §4),
  `render225-results.json` (8.334 B, 6 spec, 6/6 OK, 03:27:35Z),
  `analyze225-results.txt` (đủ 4 lần + TÓM TẮT, 03:44:27Z),
  `max225-results.txt` (max chính xác 6 chữ số + đếm ô vượt + loop-wrap, 03:44:42Z),
  `r225-*.spec.json` (6 file, 03:27:07–03:27:32Z),
  `media/` (7 file: tone-stereo.wav `6b14a452`, tone-stereo-214.mp3 `de65b3bc`,
  vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa` — 4 file byte-identical với 224;
  vid-audio-8s.mp4 `7a880825` — 8,000 s, 204.136 B, byte-identical với 224;
  tone-stereo-8s.wav `71809604` — 8,000 s, 1.536.044 B, byte-identical với 224;
  tone-stereo-8s.mp3 `b9b63282` — 8,000 s, 68.181 B, byte-identical với 224),
  `out/` (6 mp4 render + 6 wav giải mã),
  6/7 file flagwatch-*.log KHÔNG TỒN TẠI (0 cờ hiện trong lúc việc nặng chạy);
  chỉ `flagwatch-pan225d.log` TỒN TẠI (1 dòng — xem §4).
- Media gốc (read-only, không sửa): P1-213 `tone-stereo.wav`, `vid-audio.mp4`,
  `black.mp4`; P2-214 `tone-stereo-214.mp3`.
- Script đo (đầu-8 md5): pan225.mjs, render225.mjs, analyze225.py, max225.py,
  gate225.sh, watch-flag225.sh, run-heavy225.sh (thích ứng từ 224, chỉ đổi tên/
  đường dẫn — diff đã kiểm, không đổi logic).
- `.done`: `docs/PHASE9_ROUND225_P2_LIMITS.md.done` cạnh LIMITS — viết SAU
  KHI LIMITS đóng băng (bài học P4-213 .done STALE 86 s; P3-214 LIMITS cắt cụt —
  file này đã kiểm đủ §0–§9 + verdict trước khi ghi .done).

## §9. (q) + verdict

- **(q) đợt 225 (theo brief điều phối đợt 225 + §14.2-224 bản parent):**
  **T10-225 trước 254 → sau 255; điều phối-225 = 256; parent-225 trước 256 → sau 257.**
  (P2 chỉ trích dẫn theo brief, không tự tính lại chuỗi; parent/T10 phán khi đóng.)
- **Verdict đề xuất: CHẤP NHẬN.** Parity preview↔render bằng media thật ĐẠT
  trên vid theo giới hạn đứng: vid cửa dài |Δ| ≤ **0,067 dB** trên 20/20 ô bước-pan
  ngoài cửa sổ đầu (≤0,12 dB — ĐẠT với biên 0,053 dB; kém êm hơn đợt 224 (0,058 dB)
  nhưng vẫn cách xa giới hạn); tone stereo |Δ| max CHÍNH XÁC **0,047650 dB** trên
  56/56 ô ngoài cửa sổ đầu (**0/56 ô vượt giới hạn đứng 0,049 dB — lần thứ 5 liên
  tiếp tone sạch hoàn toàn**; cùng họ outlier pan −0,5 vẫn là max nhưng nay nằm
  trong giới hạn với biên 0,001350 dB); cửa sổ đầu lần a KHÔNG SẠCH (tone wav
  −0,051174 dB + vid −0,098906 dB — ramp TÁI DIỄN, xem §3.4; theo F-217-P2-1 thì
  không tính vào max verdict — **P2 RÚT LẠI đề xuất ĐÓNG nợ F-220-P2-2 của đợt 224,
  nợ GIỮ MỞ**); sweep 0 dropout thực ×4 (luật đếm sau first sound); loop-wrap = 0
  trên 16/16 case; UI 5/5 ×4; không sửa code; unit 22/22, tsc 0, vite build PASS.
  **Không có điều kiện nào từ phía P2** — chỉ lưu ý parent/T10: (1) tone max sát
  giới hạn (biên 0,001350 dB) — parent cân nhắc lại đề xuất nới 0,06 dB
  (F-218-P2-2) hoặc giữ nguyên; (2) F-225-P2-1 (cờ DECODE mở giữa lúc pan-d đang
  chạy — parent/T10 phán có tính vi phạm không + có cần chạy lại lần d không;
  P2: số đo âm thanh xong trước cờ nên KHÔNG cần chạy lại); (3) F-225-P2-2 (đồng hồ
  media chạy chậm cả 4 lần, chậm hơn đợt 224 — số đo vẫn hợp lệ, KHÔNG chạy lại);
  (4) F-220-P2-2 tái diễn ở lần a — P2 rút lại đề xuất đóng nợ, nợ giữ mở, theo dõi
  lần a đợt 226 (giả thuyết cold-start, xem §3.4); (5) P2-226 dùng tiếp media tone
  8 s + vid-audio-8s.mp4 (không cần làm lại media).
  (6) W1 0 vi phạm theo tự kiểm của P2 (windows.md T4-225 chưa công bố lúc viết —
  xem §7); DECODE 1 cửa chồng lấn đuôi pan-d (xem §4/§7).
  **Lưu ý parent:** nguồn quyết là aggregate-224 BẢN PARENT 59.224 B /
  `b9a1833b` (kiểm md5 lúc mở đợt 03:25:28Z + trước khi viết LIMITS 03:50:33Z —
  ổn định); GAP đổi do T01-225 append §152 lúc 03:43:37Z (công việc bình thường —
  1.540.043 B / `da0ecc2e`); boot #170 xuyên suốt mọi phép đo (btime 1796095190,
  không reboot trong lúc đo; #169 chết ~03:19:50Z trước khi P2 bắt đầu); W1 0 vi
  phạm theo tự kiểm; DECODE 1 chồng lấn đuôi pan-d (F-225-P2-1 — parent/T10 phán);
  mono đã dừng theo dõi, không có số mono mới.
