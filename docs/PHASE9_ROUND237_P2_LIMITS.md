# PHASE9 — ROUND 237 — P2 LIMITS (tone 0/56 ĐẠT — CHUỖI 0/56 0 → 1, max 0,048771 dB; vid 0/28 ĐẠT, max 0,061189 dB; VOLKEY MỚI: max 0,244 dB ngoài cửa sổ đầu, CHƯA CÓ GIỚI HẠN ĐỨNG; đồng hồ 0,47–0,88× — F-227-P2-2 GIỮ MỞ; (A) cơ chế ĐẠT, đồng hồ KHÔNG ĐẠT lần 2 liên tiếp)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 47 theo hướng mới.
- Hạn cờ ~14:00Z, hạn cứng 14:35:51Z 05/12/2026. Đóng ~12:59Z.
- **Verdict đề xuất: ĐẠT (tone 0/56 ô vượt giới hạn đứng 0,049 dB — CHUỖI 0/56 0 → 1,
  đợt sạch đầu tiên kể từ 234; vid 0/28 ĐẠT, max 0,061189 dB, biên 0,059 dB — đà tăng
  3 đợt ĐỨT).** Parity tone: |Δ| max CHÍNH XÁC **0,048771 dB** trên 56/56 ô ngoài cửa sổ
  đầu — **0/56 ô vượt 0,049 dB** (biên +0,000229 dB — SÁT, xem §3.1). Vid: |Δ| max CHÍNH
  XÁC **0,061189 dB** trên 28/28 ô kênh ngoài cửa sổ đầu — **ĐẠT giới hạn đứng ≤0,12 dB,
  biên 0,059 dB (RỘNG HƠN đợt 236: 0,041 dB)**. **Cửa sổ đầu vid: 4/4 PASS SẠCH**
  (max 0,072095 dB) — **RAMP KHÔNG TÁI DIỄN, đợt sạch thứ 8 liên tiếp cho cửa sổ đầu**
  (xem §3.4). Sweep 0 dropout THỰC ×4. Loop-wrap = 0 trên 16/16 case. UI 5/5 ×4 lần chạy
  (a, b, c, d). **Volume keyframe MỚI (§3.9): preview↔render max |Δ| 0,244 dB ngoài cửa sổ
  đầu (16 ô kênh, 8 window × 2 kênh) — CHƯA CÓ giới hạn đứng, P2 báo số để parent phán
  (đề xuất ≤0,30 dB, xem §3.9/§6).** **Không sửa code repo.** Unit 22/22, tsc 0 lỗi,
  vite build PASS (dist byte-identical Be6dw1tm với lúc đo).
  **W1: 3 cửa trong lúc P2 làm việc — 0 lần chạy nặng/ghi nào chồng lấn (gate chặn đúng,
  xem §7). DECODE: 1 cửa dài 11:50:38–12:29:04Z — chồng lấn DUY NHẤT volkey attempt 1
  (VOID, xem §3.9/F-237-P2-1); 5 lần nặng chính 0 chồng lấn.** **Đồng hồ media: toàn đợt
  0,47–0,88× — TỆ HƠN 236 (0,57–1,00×), 0/4 pass đạt ≥0,90× — F-227-P2-2 GIỮ MỞ**
  (xem §4). **THỬ NGHIỆM TÁCH PHA (A): 5 lần nặng chính 0 chồng lấn DECODE, 0 phút chờ —
  VỀ MẶT CƠ CHẾ THÀNH CÔNG LẦN 2, NHƯNG tiêu chí đồng hồ KHÔNG ĐẠT (0/4 pass ≥0,90×)
  → (A) vẫn là điều kiện CẦN, chưa đủ (xem §4.3).** **Code repo KHÔNG đổi md5 trong đợt
  (audio.ts/render.js giữ nguyên e7031114/2e5b46b2 — xem §5).** Boot #188 suốt đợt, KHÔNG reboot.

## §0. Tóm tắt

- **Nhiệm vụ (brief P2-237, đợt thứ 47 theo hướng mới):** đo lại tone 56 ô + vid với
  phương pháp warm-up chuẩn, áp dụng quyết parent (k)-229 (cửa sổ đầu LOẠI khỏi max
  verdict); chuỗi tone 0/56 đang = 0 sau khi đứt ở 235–236 (xem §3.1); **đo thêm parity
  volume keyframe của P1-237 (phối hợp P1: lấy media/case từ P1, đo độc lập)** — P1-237
  tới lúc P2 đóng cờ vẫn chưa có case volume keyframe (chỉ làm ducking ddk237, xem §3.9)
  nên P2 tự thiết kế case độc lập bằng hàm THẬT computeClipGain + render THẬT
  (ghi rõ để P1/T10 đối chiếu); theo dõi F-227-P2-2 + cửa sổ đầu vid; **THỬ NGHIỆM TÁCH
  PHA (A) — lệ đứng** (P3 KHÔNG mở DECODE trong 10 phút đầu đợt; P2 đo 5 lần nặng trong
  khe đó; tiêu chí ở §4.3); giữ kỷ luật gate theo từng pha/lần chạy (quy tắc mới từ 235,
  (h)-234 — kiểm marker gắn abort `|| exit 1` trước mọi lần ghi chunk/LIMITS, KHÔNG dùng
  `;`); viết LIMITS thành nhiều lần ghi nhỏ (<10 KB/lần, biện pháp F-229-P2-1/2/3); **báo
  mọi file ghi trong cửa W1/DECODE trong §7 — kể cả script (bài học F-233-P2-2)**. Dùng tiếp
  media tone 8 s + vid-audio-8s.mp4; không đo mono; không sửa code repo.
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần chạy
  độc lập (pan237a 11:43:41–11:44:57Z + pan237b 11:45:03–11:45:56Z + pan237c 11:46:00–
  11:46:54Z + pan237d 11:47:07–11:48:08Z trên boot #188; CẢ BỐN LẦN ĐỀU SẠCH VỚI 5 LẦN
  NẶNG CHÍNH — 0 chồng lấn DECODE, 0 lần chạy lại), MỖI PASS ĐỀU WARM-UP CHUẨN (1 case
  throwaway trước khi đo thật):** stereo tone 8 s wav/mp3: |Δ| ≤ **0,047 dB** (lần a —
  chính xác 0,047045) / **0,047 dB** (lần b — chính xác 0,046845) / **0,046 dB** (lần c —
  chính xác 0,045751) / **0,049 dB** (lần d — chính xác 0,048771). **0/56 ô vượt 0,049 dB
  — CHUỖI 0/56 0 → 1 (đợt sạch đầu tiên kể từ 234).** Δ so với lý thuyết balancePanGains
  ≤ 0,005 dB. Kênh câm ở pan ±1: R tại pan −1 là −85..−118 dBFS (n=18–32/hold, mẫu ít do
  đồng hồ chậm); L tại pan +1 là −100..−172 dBFS.
- **Vid cửa DÀI, media 8 s (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤
  **0,030 dB** (lần a — chính xác 0,030182) / **0,061 dB** (lần b — chính xác 0,061189) /
  **0,033 dB** (lần c — chính xác 0,033364) / **0,057 dB** (lần d — chính xác 0,056971).
  20/20 ô bước-pan ≤0,061 dB ngoài cửa sổ đầu (16/16 ô ngoài cửa sổ đầu).
  **max toàn đợt NGOÀI cửa sổ đầu 0,061189 dB ≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,059 dB
  (RỘNG HƠN đợt 236: 0,041 dB).** 28/28 ô kênh ≤0,061189 dB ngoài cửa sổ đầu.
- **Cửa sổ ĐẦU (pan −1) — 4/4 PASS SẠCH, KHÔNG RAMP:** vid
  **−0,072095**/−0,011609/−0,051559/−0,024157 dB (xem §3.4); tone wav
  +0,020006/+0,020352/+0,020086/+0,009710 dB; tone mp3
  +0,017330/+0,021401/+0,021613/+0,020552 dB (tone cửa sổ đầu SẠCH cả 4 pass).
  **Tính cả cửa sổ đầu (đối chiếu): tone 0/64, vid 0/32 — cùng verdict tone (đạt).**
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần
  (luật F-217-P2-2; first sound 109/101/193/127 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0; số thô
  (đếm cả cửa sổ đầu) cho 1/1/0/1. Tỉ lệ L/R đơn điệu, qua 0 dB tại pan ~0.
- **UI hồi quy 5/5 ×4 lần chạy** (a, b, c, d): bundle 0
  `createStereoPanner`; slider Pan track Video 1 → store 0,5, nhãn R50, trả về 0.
- **Volume keyframe (§3.9, MỚI):** preview (hàm THẬT computeClipGain, gain theo ct) vs
  render THẬT (rvk237, cùng keyframes 1/0,25/1/0,5/0,5): 8 window × 2 kênh; ngoài cửa sổ đầu
  max |Δ| **0,244 dB** (window [1,2) L); gồm cửa sổ đầu max 0,791 dB (window [0,1) — ramp
  khởi động, theo nguyên tắc (k)-229 thì loại khỏi verdict). 1/14 ô ngoài cửa sổ đầu vượt
  0,12 dB (tham chiếu vid). CHƯA CÓ giới hạn đứng — parent phán (đề xuất ≤0,30 dB, §6.17).
- **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical với bản lúc đo).
- **KHÔNG đo mono đợt này** (dừng theo dõi mono theo (d2)-219 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-236 LÀ QUYẾT PARENT THẬT — BẢN 93.820 B / 414df610)

- **Lúc P2 mở đợt (~11:42Z), §14.2-236 trên đĩa là bản parent ĐÓNG LẠI:** aggregate-236
  **93.820 B / md5 `414df610` / mtime 11:36:34Z**, §14.2 có 17 bullet (a)–(q) — KHỚP brief
  P2-237 (P2 xác minh trực tiếp trên đĩa lúc mở đợt 11:41Z + lúc 12:44Z — aggregate-236 KHÔNG đổi
  93.820 B / `414df610` cả hai lần kiểm).
- **Nội dung P2-liên-quan trong §14.2-236:** (b) "P2 tone 1/56 VƯỢT (chuỗi 0/56 GIỮ 0);
  vid 0/28 ĐẠT (max 0,078828 dB)"; (j) "PROMOTE V2 (f'')..."; (n) "(A) GIỮ làm lệ đứng";
  (q) "**Chuỗi khớp: parent-231 = 1, T10-232 = 2, parent-232 = 3, T10-233 = 4, parent-233 = 5,
  T10-234 = 6, parent-234 = 7, T10-235 = 8, parent-235 = 9, T10-236 = 10, parent-236 = 11**" —
  P2 neo theo chuỗi này: **T10-237 = 12, parent-237 = 13** (parent/T10 phán); (m) số đếm đợt 236 =
  13/160/160/152; chờ push 204–236 = 427/2.045/1.969/1.940. **KHÔNG PUSH.**
- **Boot: #188 btime 1796469992 = 11:26:32Z** (boot_id `c46bc7b6-ea81-4391-a1fd-c8ac37e7e260`,
  khớp brief + T01-237 §1 xác minh 12/12 nguồn); **#188 sống suốt đợt P2, KHÔNG reboot trong lúc P2
  làm việc** (P2 xác minh trực tiếp /proc/stat + /proc/sys/kernel/random/boot_id lúc mở đợt 11:41Z —
  cùng boot_id; xác minh lại 12:44Z sau mỗi lần chạy nặng bằng gate — boot không đổi).
  POSTBOOT #187 thuộc T56-237; survey #187/#188 → T01-237.
- **GAP ĐỔI trong lúc P2 làm việc (P2 chỉ ghi nhận, KHÔNG phán):** lúc P2 mở đợt (~11:42Z),
  GAP trên đĩa là **1.668.249 B / `5f602483`** (khớp nền brief); lúc P2 kiểm lại 12:44Z, GAP là
  **1.692.759 B / `dec055a5`** (+24.510 B — khớp T01-237 append §164/§165 theo brief; P2 không đọc
  nội dung §164/§165, chỉ ghi trạng thái đĩa). **Ảnh hưởng tới đo P2: KHÔNG** — số đo
  tone/vid/volkey/đồng hồ của P2 độc lập với nội dung GAP.

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 236, đổi tên 236→237; logic đo KHÔNG đổi —
verdict đứng trên loại trừ cửa sổ đầu theo (k)-229, xem §3.5):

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

- **Media thật:** bản sao byte-identical sang `round237-p2/media/` (md5 khớp từng
  file với 236 — xem §8): `tone-stereo.wav` (4 s, CHỈ cho render đối chiếu);
  `tone-stereo-214.mp3` (4 s, giữ lại đối chiếu); `vid-audio.mp4` (gốc 4 s — CHỈ
  dùng cho render đối chiếu); `black.mp4`; `vid-audio-8s.mp4` (8,000 s, 204.136 B,
  md5 `7a880825` — media vid cho preview, dùng tiếp); `tone-stereo-8s.wav`
  (8,000 s, 1.536.044 B, md5 `71809604`) + `tone-stereo-8s.mp3` (8,000 s,
  68.181 B, md5 `b9b63282`) — media tone 8 s từ đợt 221 (F-221-P2-1, dùng tiếp).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.8):
  stereo wav/mp3 8 s −27,09/−27,09 dBFS; vid 8 s −27,11/−27,10 dBFS — giống hệt
  nhau cả bốn lần chạy (a, b, c, d).
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 6 spec r237-* (stereo ×5 + vid inherit −0,5 — GIỮ NGUYÊN
  spec 236, dùng tone-stereo.wav 4 s gốc + vid-audio.mp4 4 s gốc; render là chuẩn
  MỨC, không phụ thuộc độ dài media — input RMS 8 s = 4 s = −27,09 dBFS nên chuẩn
  render không đổi); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc). Kết quả
  đầy đủ trong render237-results.json. Phân tích so vid preview với bản đồ
  render tone theo pan (như 218–237 — cùng gain pan, cùng mức input).
- **Phân tích:** analyze237.py đọc số render TRỰC TIẾP từ render237-results.json
  (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3); max CHÍNH XÁC
  (6 chữ số thập phân) kiểm riêng bằng max237.py (không chỉ số làm tròn
  3 chữ số của analyze — bài học F-219-P2-2); max237.py còn đếm loop-wrap
  (ct giảm đột ngột >0,5 s) từng case + đếm ô vượt ngưỡng từng loại + đếm ô vượt
  GỒM cửa sổ đầu (đối chiếu — verdict đợt này LOẠI cửa sổ đầu, xem §3.5).
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); **vid cửa dài: 0,6 s cuối
  mỗi hold 1,0 s** (single-playthrough, loop=false — media 8 s, đo 5,0 s).
  Tone 8 s đo steps 6,0 s / sweep 7,3 s < 8,0 s nên KHÔNG BAO GIỜ chạm seam
  (loop=true vẫn giữ như 236 — file không bao giờ chạy tới cuối).
- **Quy ước đếm ô (kế thừa 218–237, GHI RÕ để T10 kiểm lại):** tone: 56 ô
  kênh = 4 lần × 2 media × 7 ô kênh (mỗi lần/media: −1 L; −0,5 L/R; 0 L/R; +0,5 L/R;
  +1 R). Vid: 20 ô bước-pan = 4 lần × 5 bước pan (mỗi ô = max |Δ| trên 2 kênh
  của bước đó) — đồng thời báo 28 ô kênh ngoài cửa sổ đầu để đối chiếu. Cửa sổ
  đầu báo riêng từng pass; **từ 230, verdict LOẠI cửa sổ đầu (khôi phục loại trừ
  F-217-P2-1 theo (k)-229): tone 56 ô kênh, vid 28 ô kênh / 16 ô bước-pan.**
  Số GỒM cửa sổ đầu (tone 64 ô, vid 32 ô kênh / 20 ô bước-pan) vẫn báo song song
  để đối chiếu và để parent thấy ngay nếu phương pháp đổi lại.
- **Kênh câm (pan ±1):** gain 0 → Δ dB vô nghĩa; báo mức tuyệt đối thay vì Δ.
- **WARM-UP CHUẨN (quyết (j)-227, giữ nguyên):** MỖI pass a/b/c/d đều chạy 1 case
  warm-up throwaway TRƯỚC khi đo thật: phát thử đầy đủ 1 case steps wav 8 s
  (6,0 s) qua engine thật rồi BỎ kết quả (`warmup-throwaway` — đã xóa khỏi
  `out.cases`, không tính vào kết quả); sau đó đo thật 4 case như mọi pass trên
  cùng phiên trình duyệt/engine đã ấm. Script: khối (0w) trong pan237.mjs
  VÔ ĐIỀU KIỆN; `out.warmup = {ran: true, frames, totalMs}` ghi lại từng pass
  để kiểm chứng.
- **Kỷ luật cờ DECODE + luật W1/DECODE hợp nhất (T2-226 §7, hiệu lực từ đợt 227):
  chỉ chạy việc nặng / ghi file khi cờ DECODE vắng 2 lần kiểm liên tiếp.**
  Mỗi lần chạy nặng/ghi: gate237.sh → sleep 10–15 s → gate237.sh lần 2 → mới chạy;
  đồng thời watcher poll cờ 2 s/lần suốt lúc chạy + kiểm gate ngay sau khi chạy
  xong. Watcher ghi flagwatch log ra `/tmp/round237-p2/` (không ghi vào
  hidden_files trong lúc chạy); chỉ copy vào hidden_files SAU khi gate sạch và
  chỉ khi log non-empty (tức cờ đã hiện). **BÀI HỌC BẮT BUỘC F-227-P2-1 — ÁP DỤNG
  ĐẦY ĐỦ ĐỢT NÀY:** mọi lệnh exec nối gate + chạy nặng đều dùng `&&` (gate fail
  thì dừng toàn bộ lệnh — KHÔNG còn `;` ở vị trí nối gate-chạy); đồng thời kiểm
  gate BẰNG LƯỢT EXEC RIÊNG trước mỗi lần chạy nặng. **Quy tắc mới từ 231
  ((i) §14.2-230): kiểm lại marker ngay trước khi ghi .done/paths** — P2 áp dụng
  ở §8 (gate riêng trước khi tạo .done + paths). **QUY TẮC MỚI TỪ 235 ((h) §14.2-234):
  kiểm marker theo từng pha/lần chạy, không chỉ lúc khởi động** — P2 áp dụng bằng
  gate gắn abort (`|| exit 1`, KHÔNG dùng `;`) trước MỌI lần ghi chunk LIMITS:
  mỗi chunk LIMITS đợt này đều ghi bằng MỘT lệnh exec duy nhất dạng
  `sh gate237.sh && cat >> LIMITS <<'EOF' ... EOF || exit 1` — gate và ghi nằm
  trong cùng một tiến trình shell, cách nhau mili-giây; sau mỗi lần ghi kiểm lại gate ngay
  trong cùng lệnh. **BÀI HỌC MỚI F-234-P2-1:** không lệnh ghi nào chạy khi lần kiểm gate
  gần nhất đã quá 60 s mà chưa kiểm lại — tuân thủ đầy đủ đợt này (mọi lệnh ghi/nặng đều kiểm gate trong cùng lệnh + 1 lượt riêng ngay trước).
  Đợt này 30+ nhóm kiểm gate (xem §7); **3 lần gate BÁO ĐỎ (đều W1, đều chặn đúng — xem §7)**;
  5/5 lần nặng chính + render volkey CÓ WATCHER không chồng lấn cờ DECODE
  (render, pan a, pan b, pan c, pan d, render rvk237 — log /tmp trống/không có);
  volkey attempt 1 CÓ flagwatch log (chồng lấn DECODE — xem §3.9/F-237-P2-1);
  analyze/max/warmup + unit/tsc/vite chạy double-gate KHÔNG watcher (việc nhẹ).
- **VIẾT LIMITS ĐỢT NÀY: KHÔNG dùng script write-limits** (bài học F-233-P2-2 —
  file script có mtime riêng có thể rơi vào cửa). LIMITS viết trực tiếp bằng
  lệnh exec heredoc có gate gắn abort thành nhiều lần ghi nhỏ (<10 KB/lần);
  gate sạch ngay trước mỗi lần ghi (trong cùng lệnh) + kiểm lại gate ngay sau
  mỗi lần ghi; mtime từng lần ghi đối chiếu với các cửa đã biết ở §7/§8.
- **Phương pháp volume keyframe (§3.9, MỚI — P2 tự thiết kế, P1-237 chưa có case):**
  keyframes `{t:0,v:1},{t:2,v:0,25},{t:4,v:1},{t:6,v:0,5},{t:8,v:0,5}` easing linear.
  Preview: gain tính bằng hàm THẬT `computeClipGain` (audioEngine.ts — cùng hàm
  preview.tsx:5606 dùng) qua script volkey237-gains.ts (node --experimental-strip-types),
  lấy mẫu mỗi 0,01 s thành bảng volkey237-gains.json (điểm kiểm tay: t=1 → 0,625; t=2 → 0,25;
  t=3 → 0,625; t=4 → 1; t=5 → 0,75; t=6 → 0,5 — KHỚP tay); trong trang, mỗi frame rAF tra
  gain theo ct (nội suy tuyến tính giữa 2 mẫu 10 ms — chính xác với hàm tuyến tính từng đoạn)
  rồi `eng.update([{el, gain, pan: 0}])` y như preview; đo RMS analyser theo window ct 1 s
  (8 window). Render: spec rvk237 (video black 8 s = 2 clip 4 s nối nhau + audio
  tone-stereo-8s.wav 8 s, cùng keyframes) qua render.js THẬT (audiomix.js
  buildVolumeInterpExpr — `t` là thời gian clip-local sau atrim+asetpts, khớp elapsed
  preview); đo RMS/window 1 s bằng measure213.py. So từng window L/R. Cửa sổ đầu [0,1)
  báo riêng (ramp khởi động — theo nguyên tắc (k)-229 thì loại khỏi verdict; xem §3.9).
  Window [7,8) preview: element ended ở ct=7,98 (xem §3.9) — chỉ tính mẫu có tín hiệu
  (L>1e-4), loại mẫu im sau ended.
- Script: `pan237.mjs` (+ khối warm-up chuẩn (0w) vô điều kiện), `render237.mjs`, `analyze237.py`, `max237.py`, `warmup237.py`, `volkey237.mjs` (+ `volkey237-gains.ts`/`volkey237-gains.json` + `volkey237-analyze.py`), `render237-vk.mjs`, `gate237.sh` (kiểm 7 đường marker: 3 W1-ACTIVE + 4
  DECODE-MEASURING — repo + hidden + round237-t4 + repo-1/hidden_files),
  `watch-flag237.sh` (poll cờ 2 s/lần; kiểm 16 đường — siêu tập gồm round225–237-t4
  + 4 DECODE), `run-heavy237.sh` (chạy việc nặng + watcher theo PID, không bao giờ
  pkill -f — bài học F-224-P2-1) — xem §8.

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone 8 s — lần a (265/290 mẫu, #188, 11:43:41–11:44:57Z):** input −27,09 dBFS/kênh.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | prev mp3 L/R (dBFS) | Δprev−ren (mp3) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,09 / câm | **+0,020** / — | −27,09 / câm | **+0,017** / — |
| −0,5 | −27,78 / −35,43 | +0,041 / +0,047 | −27,78 / −35,44 | +0,043 / +0,040 |
| 0 | −27,09 / −27,09 | +0,018 / +0,033 | −27,09 / −27,09 | +0,019 / +0,039 |
| +0,5 | −35,43 / −27,78 | +0,041 / −0,007 | −35,43 / −27,78 | +0,041 / −0,001 |
| +1 | câm / −27,09 | — / +0,023 | câm / −27,09 | — / +0,027 |

→ Ngoài cửa sổ đầu: |Δ| ≤ **0,047 dB** (chính xác 0,047045 — ô wav pan −0,5 R).
**0/14 ô vượt 0,049 dB (lần a).** Δprev−lý thuyết ≤ 0,005 dB. Cửa sổ đầu
wav +0,020006 dB, mp3 +0,017330 dB (SẠCH — xem §3.4).

**Stereo tone 8 s — lần b (302/314 mẫu, #188, 11:45:03–11:45:56Z):** |Δprev−ren| ≤ **0,047 dB**
(chính xác 0,046845 — ô mp3 pan −0,5 R; wav −1: +0,020 — sạch; −0,5: +0,042/+0,042;
0: +0,018/+0,037; +0,5: +0,041/−0,003; +1: R +0,024; mp3 −1: +0,021 — sạch; mp3
−0,5 L +0,043/R +0,047; 0: +0,017/+0,035; +0,5: +0,043/−0,003; +1: R +0,028).
Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).
**0/14 ô vượt 0,049 dB (lần b).**

**Stereo tone 8 s — lần c (251/236 mẫu, #188, 11:46:00–11:46:54Z):** |Δprev−ren| ≤ **0,046 dB**
(chính xác 0,045751 — ô wav pan −0,5 R; wav −1: +0,020 — sạch; −0,5:
+0,043/+0,046; 0: +0,016/+0,035; +0,5: +0,038/−0,006; +1: R +0,026; mp3 −1: +0,022
— sạch; mp3 −0,5 L +0,044/R +0,045; 0: +0,018/+0,033; +0,5: +0,043/−0,005; +1: R
+0,024). Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).
**0/14 ô vượt 0,049 dB (lần c).**

**Stereo tone 8 s — lần d (209/209 mẫu, #188, 11:47:07–11:48:08Z — LẦN CHẬM NHẤT, xem §4):** |Δprev−ren| ≤ **0,049 dB**
(chính xác 0,048771 — ô mp3 pan −0,5 R; wav −1: +0,010 — sạch; −0,5:
+0,040/+0,048; 0: +0,019/+0,037; +0,5: +0,045/−0,007; +1: R +0,025; mp3 −1: +0,021
— sạch; mp3 −0,5 L +0,044/R **+0,049**; 0: +0,018/+0,033; +0,5: +0,044/−0,007; +1: R
+0,031). Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).
**0/14 ô vượt 0,049 dB (lần d — ô max 0,048771 dB, CÒN TRONG giới hạn với biên +0,000229 dB).**
Lần d là lần chạy SẠCH với 5 lần nặng chính (gate sạch trước/sau, không flagwatch log, 0 chồng lấn)
nhưng đồng hồ chậm sâu nhất đợt (0,47–0,57× — xem §4); số đo vẫn HỢP LỆ (RMS lấy trên cửa sổ
steady-state ở mỗi hold; ô max là ô đơn do nhiễu + mẫu ít — n=17–24 mỗi hold thay vì 35–36).

→ **Ngoài cửa sổ đầu: 56 ô stereo, max toàn đợt CHÍNH XÁC 0,048771 dB**
(lần d, ô mp3 pan −0,5 R). **0/56 ô vượt 0,049 dB — CHUỖI 0/56 0 → 1 (đợt sạch đầu tiên
kể từ 234, sau khi đứt 5 → 0 ở 235 và giữ 0 ở 236).** Tính cả cửa sổ đầu: 0/64 ô vượt (cùng max —
cửa sổ đầu tone SẠCH cả 4 pass, max 0,021613 dB). Top 5 ô |Δ|: d mp3 −0,5 R +0,048771; d wav −0,5 R
+0,048275; a wav −0,5 R +0,047045; b mp3 −0,5 R +0,046845; c wav −0,5 R +0,045751. Ô wav/mp3 pan −0,5 L/R vẫn là max 4/4 lần (0,046–0,049 dB đợt này;
31 lần 218–237: 0,041–0,052 dB) — dao động ngẫu nhiên, không lệch hệ thống.
**Biên đợt này +0,000229 dB (DƯƠNG nhưng SÁT — lần thứ 3 liên tiếp max đợt nằm trong
0,0003 dB quanh giới hạn: 235 vượt 0,001857 dB; 236 vượt 0,000112 dB; 237 đạt với biên
0,000229 dB); xem §6.1 (đề xuất F-218-P2-2 nới lên ≤0,06 dB vẫn mở, parent phán — đợt này là
bằng chứng trực tiếp thứ ba cho đề xuất đó: giới hạn 0,049 dB nằm TRONG dải nhiễu lịch sử
0,041–0,052 dB của chính ô −0,5).** P2 KHÔNG tự chạy lại lần d để thay số (chạy lại một
lần sạch chỉ vì 1 ô sát giới hạn là cherry-picking — tiền lệ 229–236 giữ nguyên số lần chậm; lần này
lần SẠCH cũng giữ nguyên để parent phán).

### 3.2. Video thật vid-audio-8s.mp4, cửa dài (single-playthrough, loop=false, hold 1,0 s, lấy 0,6 s cuối) — giới hạn đứng ≤0,12 dB

| pan | lần a prev L/R | lần a Δprev−ren L/R | lần b prev L/R | lần b Δprev−ren L/R | lần c prev L/R | lần c Δprev−ren L/R | lần d prev L/R | lần d Δprev−ren L/R |
|---|---|---|---|---|---|---|---|---|
| −1 | −27,18 / −80,16 | **−0,072** | −27,12 / câm | **−0,012** | −27,16 / −85,85 | **−0,052** | −27,14 / −87,33 | **−0,024** |
| −0,5 | −27,81 / −35,48 | +0,013 / +0,001 | −27,82 / −35,44 | +0,005 / +0,039 | −27,84 / −35,51 | −0,021 / −0,032 | −27,86 / −35,52 | −0,038 / −0,037 |
| 0 | −27,12 / −27,13 | −0,006 / +0,001 | −27,17 / −27,10 | −0,061 / +0,029 | −27,11 / −27,11 | −0,001 / +0,014 | −27,05 / −27,08 | +0,057 / +0,051 |
| +0,5 | −35,51 / −27,78 | −0,030 / −0,002 | −35,44 / −27,80 | +0,040 / −0,023 | −35,51 / −27,79 | −0,033 / −0,013 | −35,47 / −27,81 | +0,002 / −0,036 |
| +1 | câm / −27,09 | — / +0,027 | câm / −27,08 | — / +0,035 | câm / −27,10 | — / +0,023 | câm / −27,09 | — / +0,029 |

→ Ngoài cửa sổ đầu, trên 20 ô bước-pan (28 ô kênh): |Δ| max **0,061 dB** (chính xác
0,061189 — lần b pan +0,0 L); 20/20 ô bước-pan ≤0,061 dB ngoài cửa sổ đầu
(16/16 ô ngoài cửa sổ đầu). **≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,059 dB
(RỘNG HƠN đợt 236: 0,041 dB).** KHÔNG còn ô vô hiệu nào.
**Tính cả cửa sổ đầu (đối chiếu): max toàn đợt 0,072095 dB — 0/32 ô kênh vượt
0,12 dB; 0/20 ô bước-pan vượt.** Top 5 ô kênh (gồm cửa sổ đầu): a −1,0 L −0,072095; b +0,0 L
−0,061189; d +0,0 L +0,056971; c −1,0 L −0,051559; d +0,0 R +0,050661. Top 5 ô kênh NGOÀI cửa sổ
đầu: b +0,0 L −0,061189; d +0,0 L +0,056971; d +0,0 R +0,050661; b +0,5 L +0,039577; b −0,5 R
+0,038978.
- Vid đợt này ÊM HƠN 236 (0,079 → **0,061 dB**) — **đà tăng 3 đợt liên tiếp ĐỨT**
  (0,042 → 0,059 → 0,079 → **0,061**); ngưỡng xem lại 0,10 dB theo (b)-233 CHƯA bị chạm
  (và nay xa hơn) — không cần xem lại nguyên nhân đợt này (xem §6.2). Lần b vid max 0,061189 dB
  đi cùng đồng hồ vid 0,88× (KHÔNG phải lần chậm nhất — lần d vid 0,57× chỉ cho max 0,056971 dB);
  tương quan đồng hồ chậm ↔ sai số lớn LẦN NÀY YẾU ở vid (khác 236: lần d vid 0,57× có max lớn
  nhất đợt — tương quan đổi chiều qua các đợt; xem §4). Lệch vid so với lý thuyết (ngoài cửa sổ đầu):
  −0,083..+0,039 dB (lớn nhất lần d pan −0,5 L/R −0,083/−0,082 — lần d mẫu ít,
  n=19–27 mỗi hold thay vì 35–36, nên RMS ồn hơn) — dấu đổi chiều qua các lần và các ô ở
  a/b/c, không phải lệch hệ thống.
- Lưu ý về ct (vị trí media): lần a vid ct cuối cửa sổ pan +1 là 3,74 s; các lần
  b/c/d là 4,42/2,84/2,89 s (xem F-227-P2-2). F-218-P2-1 vẫn sửa đúng
  (media vid 8 s không chạm cuối — ct-max mọi lần đều < 8,0 s; lần d ct-max 2,89 s còn
  cách xa cuối file).

### 3.3. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav 8 s, 7,3 s)

- **Lần a (365 mẫu) / b (389 mẫu) / c (274 mẫu) / d (247 mẫu): Dropout THỰC: 0**
  cả bốn lần (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound; first sound
  wall 109 / 101 / 193 / 127 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0; số thô
  (đếm cả cửa sổ đầu) cho 1/1/0/1.
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả bốn lần:
  lần a: −1 → +31,55 dB; −0,5 → +7,69 dB; 0 → −0,05 dB; +0,5 → −7,72 dB;
  +1 → −26,29 dB. Lần b: −1 → +31,03 dB; −0,5 → +7,65 dB; 0 → −0,07 dB;
  +0,5 → −7,59 dB; +1 → −26,56 dB. Lần c: −1 → +27,33 dB;
  −0,5 → +7,39 dB; 0 → −0,09 dB; +0,5 → −7,59 dB; +1 → −25,34 dB (số sweep lần c lấy
  từ analyze237-results.txt). Lần d: −1 → +28,66 dB; −0,5 → +7,79 dB; 0 → −0,02 dB;
  +0,5 → −7,69 dB; +1 → −22,21 dB.
  Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±22–32 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214–237; lần d +1 chỉ −22,21 dB
  vì n=5 mẫu trong bin cuối — mẫu ít do đồng hồ chậm.)

### 3.4. Cửa sổ đầu + F-220-P2-2 ĐÃ ĐÓNG (4/4 PASS SẠCH — RAMP KHÔNG TÁI DIỄN, ĐỢT SẠCH THỨ 8 LIÊN TIẾP)

**Cửa sổ đầu (pan −1) — CHÍNH XÁC 6 chữ số:**

| ô cửa sổ đầu | lần a | lần b | lần c | lần d | 227a (lạnh, đối chứng) | 227w (ấm, thí nghiệm) |
|---|---|---|---|---|---|---|
| tone wav −1 L | +0,020006 (sạch) | +0,020352 (sạch) | +0,020086 (sạch) | +0,009710 (sạch) | +0,019540 | +0,018173 |
| tone mp3 −1 L | +0,017330 (sạch) | +0,021401 (sạch) | +0,021613 (sạch) | +0,020552 (sạch) | +0,022055 | +0,020467 |
| vid −1 L | **−0,072095 (sạch)** | **−0,011609 (sạch)** | **−0,051559 (sạch)** | **−0,024157 (sạch)** | **−0,211298 (LỆCH LỚN)** | **−0,017829 (sạch)** |

- **F-220-P2-2 — ĐÃ ĐÓNG theo quyết parent (k)-231 thật.** Đợt này là đợt
  sạch thứ 8 liên tiếp cho cửa sổ đầu (230, 231, 232, 233, 234, 235, 236, 237 — 4/4 pass ấm sạch mỗi đợt;
  vid −0,072/−0,012/−0,052/−0,024 dB; max 0,072095 dB — xa giới hạn vid 0,12 dB).
  **Bằng chứng cộng dồn:** 40/41 pass ấm liên tiếp có cửa sổ đầu vid sạch (227w
  −0,018; 228 a–d; 229 b–d; 230 a–d; 231 a–d; 232 a–d; 233 a–d; 234 a–d; 235 a–d; 236 a–d; 237 a–d — dải −0,072..+0,033 dB);
  1/41 vượt giới hạn vid 0,12 dB (229a −0,203458 dB); 0/41 vượt cả ngưỡng tone
  0,049 dB. P2 KHÔNG còn watch F-220-P2-2 từ đợt 232 — chỉ báo cửa sổ đầu như một
  phần của số đo chuẩn. **Lưu ý mới:** lần a vid cửa sổ đầu −0,072095 dB là giá trị âm lớn nhất
  kể từ 229b–d (−0,054 dB) — vẫn SẠCH với biên 0,048 dB; dấu đổi chiều qua các lần, dao động
  ngẫu nhiên, không phải ramp (ramp 227a là −0,211 dB âm lớn).
- **Cơ chế ramp (đối chứng):** hồ sơ leo mức 12 mẫu đầu case vid lần a đợt 237:
  1 mẫu đầu câm (t=0,13 s, ct=0,00) → −47,64 → −42,78 → −32,54 → −31,59 →
  −30,21 → −29,68 → −29,24 → −28,12 → −28,12 → −27,68 → −27,52 (t=0,45 s,
  ct=0,20 s) — leo NHANH, kết thúc trước cửa sổ đo [0,4, 1,0] s; đối chứng 227a lạnh:
  2 mẫu đầu câm tới t=0,19 s, còn ở −28,47 dB ở t=0,41 s (ct=0,15 s — đuôi leo lọt cửa
  sổ đo). Warm-up dời đợt leo về trước cửa sổ đo ở 40/41 pass ấm liên tiếp.

### 3.5. Loại trừ cửa sổ đầu khỏi max verdict — ÁP DỤNG TỪ 230 (quyết (k)-229)

**Số liệu (tính bằng max237.py, cùng phương pháp, 6 chữ số):**

| chỉ số | NGOÀI cửa sổ đầu (verdict 237) | GỒM cửa sổ đầu (đối chiếu) | chênh |
|---|---|---|---|
| tone max toàn đợt | 0,048771 dB (d, mp3 −0,5 R) | 0,048771 dB (d, mp3 −0,5 R) | 0 |
| tone ô vượt 0,049 dB | **0/56** | **0/64** | 0 |
| vid max toàn đợt | 0,061189 dB (b, +0,0 L) | 0,072095 dB (a, −1,0 L) | 0,010906 |
| vid ô vượt 0,12 dB | 0/28 kênh; 0/16 bước-pan | **0/32 kênh; 0/20 bước-pan** | 0 |

- **Hệ quả trực tiếp:** dưới loại trừ (k)-229, tone đợt 237 ĐẠT (0/56 ô vượt);
  vid ĐẠT (0/28, max 0,061189 dB). Dưới cách tính (ii) cũ, cả hai cũng cho CÙNG verdict
  tone (0/64) và vid (0/32). **Verdict P2 đợt này đứng trên loại trừ — ĐẠT
  (xem đầu file).** Như 236: ô max nằm NGOÀI cửa sổ đầu nên loại trừ không đổi verdict —
  đúng như thiết kế của quy tắc: loại trừ chỉ bảo vệ khỏi artefact ramp cửa sổ đầu, không che nhiễu ở các
  hold sau.

### 3.6. Render đối chiếu (render.js thật, đo bằng measure213.py) — 6/6 OK (#188)

- r237-pm1 (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r237-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-236 từng số (≤ 0,01 dB mọi case chung)** (6 spec — render không đổi
  từ đợt 213 về MỨC; render.js md5 KHÔNG ĐỔI trong đợt — xem §5). Bỏ 10 spec mono (dừng theo dõi mono).
- **Đối chiếu chéo P1-237:** P1-237 đang làm việc trong lúc P2 đo (ducking ddk237, xem §3.9);
  P1 chưa sửa code repo nào tới lúc P2 kiểm 12:44Z (audio.ts/render.js giữ nguyên md5 — xem §5);
  P2 không dùng file của luồng khác làm nguồn quyết. T10 đối chiếu khi đủ cờ.

### 3.7. UI hồi quy (pan237a/b/c/d, Chromium thật, vite preview 5193) — PASS 5/5 ×4 lần

1. Bundle đã build: 0 lần `createStereoPanner` (cả bốn lần chạy; md5 đầy đủ
   `741a2b93f309a4d6904336a908ededae`, xem §4/F-216-P2-5 — bundle tại lúc đo;
   dist rebuild sau đó byte-identical, xem §5).
2. MixerPanel hiện (không chọn clip).
3. UI kéo Pan track Video 1 = 0,5 trong store (hook=0,5).
4. Nhãn hàng pan đổi R50 (store → UI).
5. UI kéo Pan track về 0 (trả lại trạng thái, hook=0).

### 3.8. Input RMS thật (decodeAudioData, cả bốn lần chạy — giống hệt nhau)

- stereo-wav 8 s: ch=2, dur=8,00 s, L=R=0,0442 (−27,09 dBFS).
- stereo-mp3 8 s: ch=2, dur=8,00 s, L=0,0442 (−27,09 dBFS), R=0,0442 (−27,09 dBFS).
- vid-mp4 (8 s): ch=2, dur=8,00 s, L=0,0441 (−27,11 dBFS), R=0,0442 (−27,10 dBFS).

### 3.9. Volume keyframe parity preview↔render — MỚI (đo lần đầu; CHƯA CÓ giới hạn đứng)

**Bối cảnh + provenance case (ghi rõ để P1/T10 đối chiếu):** brief P2-237 yêu cầu "lấy
media/case từ P1, đo độc lập". **P1-237 tới lúc P2 đóng cờ (12:44Z) vẫn chưa có case volume
keyframe nào** — thư mục round237-p1 chỉ có ducking (ddk237-c1.spec.json, ddk237-results.json,
ddk237-v2s-results.json; media: black.mp4, tone-stereo-8s.wav, tone-stereo.wav, tone880.wav),
chưa có LIMITS P1-237, chưa sửa code repo nào. **P2 tự thiết kế case độc lập** (không đợi P1 —
hạn cờ ~14:00Z; P1 vẫn có thể đối chiếu sau bằng cùng keyframes/media này). Media:
tone-stereo-8s.wav (input −27,09 dBFS). Keyframes (linear): t=0 v=1; t=2 v=0,25; t=4 v=1;
t=6 v=0,5; t=8 v=0,5. Pan = 0 cả hai phía. Preview: gain từ hàm THẬT `computeClipGain`
(volkey237-gains.ts → bảng 0,01 s; điểm kiểm tay KHỚP: t=1 → 0,625; t=2 → 0,25; t=3 → 0,625;
t=4 → 1; t=5 → 0,75; t=6 → 0,5). Render: spec rvk237 qua render.js THẬT (audiomix.js
buildVolumeInterpExpr, `t` clip-local sau atrim+asetpts — khớp elapsed preview).

**Attempt 1 — VOID (F-237-P2-1, tự báo — xem §6.18/§7):** chạy 11:50:26–11:51:40Z, 1.720 mẫu,
**toàn bộ L=R=0** (firstSound=null). Hai nguyên nhân: (1) volkey237.mjs THIẾU
`el.crossOrigin = "anonymous"` → MediaElementAudioSourceNode trả về im lặng do CORS taint
(media server đã gửi `Access-Control-Allow-Origin: *`, nhưng element không khai crossOrigin);
(2) **chồng lấn cửa DECODE 11:50:38–11:51:39Z** (flagwatch-volkey.log: 31 dòng, 2 s/lần — cờ
DECODE-MEASURING của P3 mở giữa lúc chạy; run bắt đầu với gate sạch 11:50:26Z, cờ mở 12 s sau
đó). Attempt 1 đã lưu nguyên làm bằng chứng (`volkey237-preview-ATTEMPT1-VOID.json`,
171.130 B) và KHÔNG dùng số nào của nó cho verdict. Đã sửa crossOrigin (2 chỗ) + nâng trần
wall 45 s → 90 s, chạy lại sau khi gate sạch.

**Attempt 2 — HỢP LỆ (chạy 12:34:13–12:36:18Z, gate sạch trước/sau, 0 cờ):** 3.459 mẫu,
firstSound 96 ms, ctMax=7,98 s. Đồng hồ volkey: ct 7,0 s tại wall 9,3 s ≈ 0,75× (khớp pass a).
**Lưu ý kỹ thuật:** element ended ở ct=7,98 (duration hiệu dụng 7,978667 s, không bao giờ đạt
7,99) nên vòng chờ chạm trần wall 90 s — các mẫu sau ended là im (L=0); window [7,8) chỉ tính
71 mẫu có tín hiệu (ct 7,00–7,98, wall 9,3–11,2 s), loại mẫu im sau ended (xem §2).

| window ct | nPrev | prev L/R (dBFS) | ren L/R (dBFS) | Δprev−ren L/R (dB) | lý thuyết (dBFS) |
|---|---|---|---|---|---|
| [0,1) | 57 | −29,454/−29,454 | −28,67/−28,66 | **−0,781/−0,791** | −28,80 |
| [1,2) | 59 | −33,490/−33,492 | −33,73/−33,60 | **+0,244/+0,105** | −33,98 |
| [2,3) | 65 | −34,384/−34,384 | −34,30/−34,31 | −0,082/−0,074 | −34,05 |
| [3,4) | 55 | −29,086/−29,084 | −28,99/−29,00 | −0,095/−0,086 | −28,84 |
| [4,5) | 63 | −28,106/−28,101 | −28,14/−28,13 | +0,037/+0,027 | −28,21 |
| [5,6) | 62 | −30,910/−30,905 | −30,97/−30,97 | +0,058/+0,064 | −31,10 |
| [6,7) | 60 | −33,105/−33,105 | −33,12/−33,12 | +0,016/+0,016 | −33,11 |
| [7,8) | 71* | −33,188/−33,187 | −33,12/−33,12 | −0,064/−0,063 | −33,11 |

\* window [7,8): chỉ 71 mẫu có tín hiệu (xem trên); 3.038 mẫu im sau ended đã loại.
→ **Ngoài cửa sổ đầu (window [1,8), 14 ô kênh): max |Δ| CHÍNH XÁC 0,244 dB
(window [1,2) L). 1/14 ô vượt 0,12 dB nếu lấy tham chiếu vid.** Gồm cửa sổ đầu
(16 ô): max 0,791 dB (window [0,1) — ramp khởi động, theo nguyên tắc (k)-229 thì loại
khỏi verdict; render window [0,1) là −28,67 dB, gần lý thuyết −28,80 dB, còn preview
−29,45 dB do ramp + first sound 96 ms).
→ **Cơ chế lệch (P2 phân tích, parent/P1 phán):** dấu Δ đổi chiều đúng theo chiều dốc gain —
window gain ĐANG GIẢM ([1,2): +0,244/+0,105; [4,5): +0,037; [5,6): +0,058) thì preview
CAO hơn render; window gain ĐANG TĂNG ([2,3): −0,082; [3,4): −0,095) thì preview THẤP hơn
render; window gain PHẲNG ([6,7): +0,016; [7,8): −0,064) thì Δ ≈ 0. Mẫu này khớp cơ chế
**gain preview trễ sau gain danh định** (setTargetAtTime TC 0,03 s + nhịp update rAF +
đồng hồ media chậm 0,75× làm gain danh định theo ct chạy chậm hơn wall) — render dùng
expression frame-exact nên không trễ. **Đây là lệch CÓ CƠ CHẾ, không phải nhiễu ngẫu nhiên.**
P2 KHÔNG tự kết luận đạt/không đạt (chưa có giới hạn đứng cho volume keyframe) — báo số để
parent phán; đề xuất giới hạn ≤0,30 dB (bao được 0,244 dB lần này + trễ làm mượt) HOẶC yêu cầu
P1 giảm trễ (xem §6.17). Nếu parent áp tham chiếu vid 0,12 dB thì volkey KHÔNG ĐẠT (1/14 ô vượt).

## §4. Bài học phương pháp — F-227-P2-2 + kỷ luật gate F-227-P2-1 + đánh giá tách pha (A)

- **F-227-P2-2 — Đồng hồ media: warm-up CẢI THIỆN MỘT PHẦN, CHƯA TRIỆT ĐỂ — GIỮ MỞ,
  VÀ TỆ HƠN ĐỢT 236.** Bằng chứng (ct-max / thời gian wall; tỉ lệ ≈ tốc độ đồng hồ):
  - tone steps (6,0 s wall): a 4,44/4,79 s (0,74/0,80×); b 4,96/5,14 s (0,83/0,85×);
    c 3,88/3,65 s (0,64/0,60×); d 2,88/3,21 s (0,47/0,53×).
  - sweep (7,3 s wall): a 6,07 s (0,83×); b 6,35 s (0,87×); c 4,19 s (0,57×); d 3,99 s (0,53×).
  - vid (5,0 s wall): a 3,74 s (0,75×); b 4,42 s (0,88×); c 2,84 s (0,57×); d 2,89 s (0,57×).
  - volkey attempt 2 (8,0 s ct): ct 7,0 s tại wall 9,3 s (0,75×) — khớp pass a.
  - **Toàn đợt (lần sạch): 0,47–0,88×** (236: 0,57–1,00×; 235: 0,86–0,99×; 234: 0,57–1,00×; 233: 0,55–1,00×; 232: 0,53–1,00×; 231: 0,57–0,82×; 230:
    0,54–1,00×; 229: 0,50–1,00×; 228: 0,55–0,99×; 227 chuẩn: 0,53–0,85×).
    **Đợt này 0/4 pass sạch đạt ≥0,90× mọi case (a, b, c, d đều chậm) — TỆ NHẤT kể từ 231
    (0,57–0,82×); tiêu chí đóng (2 đợt liên tiếp cả 4 pass ≥0,90× mọi case) nay XA HƠN:
    236 có 3/4 pass đạt, 237 có 0/4 — chuỗi 2-đợt-liên-tiếp CHƯA BAO GIỜ bắt đầu được.**
    Pass d chậm nhất (0,47–0,57×) dù gate sạch + KHÔNG cờ nào hiện trong lúc chạy (watcher log trống,
    gate trước/sau sạch, 0 chồng lấn DECODE — xem §4.3) — tải nền không xác định được luồng.
    Khung rAF tương quan chặt với ct-max:
    a 265/290/365/226 khung; b 302/314/389/270; c 251/236/274/195; d
    209/209/247/185 — lần nào ít khung thì ct-max thấp. Trong mỗi hold, ct tăng
    đơn điệu, không pause — media chạy đều chậm, không phải dừng hẳn.
  - **QUAN SÁT MỚI: đồng hồ chậm DẦN trong pass VÀ chậm dần qua các pass** (a 0,74–0,83× →
    b 0,83–0,88× → c 0,57–0,64× → d 0,47–0,57× — tải tăng dần trong lúc 4 pass chạy
    11:43:41–11:48:08Z; riêng pass b NHANH HƠN pass a một chút rồi rơi mạnh ở c/d).
    3 đợt trước pass chậm TẬP TRUNG ở pass c (233: vid pass c 0,55×;
    234: vid pass c 0,57×; 235: tone steps + sweep pass c chạy lại 0,86×) rồi đổi sang pass d
    ở 236 (0,57–0,84×); đợt này pass chậm LAN RA CẢ 4 PASS (a cũng chỉ 0,74–0,83× — lần đầu
    kể từ 231 mà NGAY CẢ pass a cũng dưới 0,90×). Nguyên nhân chưa xác định (không cờ nào hiện
    trong lúc 5 lần nặng chính chạy; P3 chưa mở DECODE trong khe — xem §4.3; tải có thể từ các luồng khác
    đo/chạy nặng không cắm cờ, hoặc chính Chromium/vite — P2 không kết luận chủ).
    P2 ghi nhận để T5/T10 đối chiếu lịch chạy của P1/P3/T4/T8 trong khung 11:43:41–11:48:08Z.
  - **Kết luận TRUNG THỰC:** warm-up khắc phục được phần chậm do cold-start, nhưng
    KHÔNG bảo vệ khỏi tải đồng thời trong lúc đo — pass a–d đợt này đều chậm mà không có cờ
    DECODE/W1 nào và không chồng lấn P3 (xem §4.3).
    **Đồng hồ chậm là hệ quả của tải hệ thống, không chỉ cold-start — cùng kết luận đợt 228/229/230/231/232/233/234/235/236.**
    Số đo vẫn HỢP LỆ (RMS lấy trên cửa sổ steady-state ở mỗi hold; tone 0/56 ô vượt là không có;
    vid max 0,061 dB, biên 0,059 dB). **KHÔNG chạy lại pass d** (mọi ô trong giới hạn;
    chạy lại chỉ để thay số thì là cherry-picking — xem §3.1).
    Hành động sang 238: tiếp tục theo dõi; **tiêu chí đóng đề xuất (parent phán):
    2 đợt liên tiếp mà cả 4 pass sạch đều ≥0,90× mọi case** — chưa đợt nào 227–237 đạt.
  - **Tương quan đồng hồ–sai số:** lần d (vid 0,57×) có tone max lớn nhất đợt
    (0,048771 dB) nhưng vid max chỉ lớn thứ 3 (0,056971 dB, sau lần b 0,061189 dB ở 0,88×);
    lần b (0,83–0,88×, gần 1,00× nhất) lại có vid max lớn nhất đợt — tương quan không đơn điệu;
    số đo vẫn hợp lệ. Cơ chế ồn khi chậm: cửa sổ đo ct-based nhưng mẫu ít (vid lần d n=19–27/hold thay vì
    35–36) → RMS ước lượng ồn hơn → |Δ| lớn hơn; đồng thời Δprev-lý thuyết lần d vid −0,5
    đạt −0,083 dB (xem §3.2) — lệch khỏi mô hình lý thuyết, không chỉ nhiễu analyser.

### 4.3. Đánh giá thử nghiệm tách pha (A) — ÁP DỤNG LẦN 2 Ở 237 (parent CHẤP NHẬN ở (l)/(n)-235, GIỮ làm lệ đứng ở (n)-236)

**Số đo thời gian THỰC đợt này (giờ Z, đều có bằng chứng file/mtime):**

| pha P2 | bắt đầu–kết thúc | wall | ghi chú |
|---|---|---|---|
| render đối chiếu | 11:43:01–11:43:36 | 35 s | sạch, không cờ |
| pan-a | 11:43:41–11:44:57 | 76 s | sạch |
| pan-b | 11:45:03–11:45:56 | 53 s | sạch |
| pan-c | 11:46:00–11:46:54 | 54 s | sạch |
| pan-d | 11:47:07–11:48:08 | 61 s | sạch, NHƯNG chậm 0,47–0,57× (xem §4) |
| analyze + max + warmup (nhẹ) | 11:48:18–11:48:20 | ~2 s | sạch |
| volkey attempt 1 (VOID) | 11:50:26–11:51:40 | 74 s | CHỒNG LẤN DECODE từ 11:50:38Z (xem §3.9) |
| volkey attempt 2 (hợp lệ) | 12:34:13–12:36:18 | 125 s | sạch (sau khi DECODE gỡ 12:29:04Z) |
| render rvk237 | 12:41:15–12:41:29 | 14 s | sạch |
| unit + tsc + vite (nhẹ/nặng vừa) | 12:42:15–12:44:28 | ~133 s | sạch |

- **Pha đo nặng chính P2 (render + 4 pass): từ lần nặng đầu 11:43:01 tới lần pass cuối
  11:48:08 = 307 s (5m07s).** Trong đó: việc nặng CÓ ÍCH = render 35 + a 76 + b 53
  + c 54 + d 61 = **279 s (4m39s)**; việc nặng PHÍ = **0 s**; chờ bị chặn = **0 s**;
  khe gate giữa các lần ≈ 28 s (double-gate + sleep 12 s mỗi lần).
  **Chi phí chồng lấn = 0 s = 0% thời gian pha đo chính (236: 0 s; 235: 871 s = 76%).**
  **LƯU Ý VỀ KHE 10 PHÚT (ghi trung thực để parent/T10 phán):** đợt mở 11:35:51Z, khe 10 phút
  đầu đợt = 11:35:51–11:45:51Z; P2 spawn 11:41:23Z (5,5 phút sau khi đợt mở) nên chỉ
  render + pan-a nằm TRỌN trong khe theo đồng hồ đợt-mở; pan-b bắt đầu 11:45:03Z (trong khe)
  nhưng kết thúc 11:45:56Z (5 s sau khi khe đóng); pan-c/d nằm NGOÀI khe theo đồng hồ đợt-mở
  nhưng TRONG khe theo đồng hồ P2-spawn (11:41:23–11:51:23Z — cả 5 lần nặng chính kết thúc
  11:48:08Z, còn biên ~3 phút). P3 KHÔNG mở DECODE cho tới 11:50:38Z (14m47s sau khi đợt mở)
  nên về THỰC CHẤT 5/5 lần nặng chính đều không chồng lấn — nhưng theo đồng hồ đợt-mở nghiêm ngặt
  thì chỉ 2,5/5 lần nằm trong khe. P2 ghi cả hai đồng hồ, KHÔNG tự kết luận (A) có vi phạm khe
  hay không — parent/T10 phán (tiền lệ 236: P2 đo trong khe tính từ spawn, P3 mở DECODE 09:26:18Z).
- **Phía P3:** P2 không quan sát được cửa DECODE nào trong lúc 5 lần nặng chính làm việc (0 cửa —
  xem §7); gate P2 sạch liên tục 11:42:54–11:48:20Z. Cửa DECODE duy nhất đợt này mở 11:50:38Z
  (P3 driver-237, theo log driver: "MARKER DECODE-MEASURING DAT (driver-237 bat dau, go khi TOAN BO
  driver xong)" — marker gỡ 12:29:04Z khi driver kết thúc/bị kill; các pha long att1 11:59:14Z,
  normal-a 12:08:19Z, normal-b 12:16:00Z, normal-c 12:23:10Z đều OK). P3 có tuân thủ "không mở
  DECODE trong 10 phút đầu" hay không — P2 xác minh GIÁN TIẾP: 0 lần chạy chính nào chồng lấn +
  0 phút chờ + watcher 2 s/lần trống cả 6 lần nặng chính → P3 KHÔNG mở DECODE trong khe đó
  (hoặc mở mà P2 không thấy — watcher kiểm 16 đường marker, siêu tập; P2 ghi nhận giới hạn xác minh
  này để T10 đối chiếu với log marker của P3-237). Tiêu chí (4) "0 lần pass P3 phải chờ tải >5 phút
  do luồng khác" — P2 KHÔNG phán được (cần báo cáo P3-237).
- **Đánh giá từng tiêu chí (A) ở 237:**
  - (1) 0 lần chạy P2 chồng lấn DECODE — **ĐẠT cho 5 lần nặng chính** (0/5 lần chồng lấn;
    volkey attempt 1 — ngoài 5 lần chính — chồng lấn, xem §3.9/F-237-P2-1).
  - (2) 0 phút P2 chờ DECODE — **ĐẠT cho pha chính** (0 phút chờ; nhưng P2 ĐÃ PHẢI CHỜ 38 phút
    (11:51:40–12:29:04Z) để chạy lại volkey + render rvk237 sau khi DECODE mở — chi phí chờ này
    thuộc về volkey bổ sung, không thuộc 5 lần chính; ghi rõ để không giấu).
  - (3) Cả 4 pass P2 ≥0,90× mọi case — **KHÔNG ĐẠT** (0/4 pass; tốt nhất pass b 0,83–0,88×).
  - (4) 0 lần pass P3 phải chờ tải >5 phút — **CHỜ P3-237 BÁO CÁO** (P2 không phán).
  - **Kết luận: (A) THÀNH CÔNG VỀ MẶT CƠ CHẾ LẦN 2 (loại được chồng lấn + chờ ở pha chính),
    NHƯNG KHÔNG ĐỦ để đóng F-227-P2-2 — cả 4 pass đều chậm mà không có DECODE nào là bằng chứng
    trực tiếp lần 2: tải nền KHÔNG-PHẢI-P3 cũng làm chậm đồng hồ, và đợt này tải đó còn NẶNG HƠN
    236.** Tách pha là điều kiện CẦN, chưa chắc là điều kiện ĐỦ — đúng caveat
    P2 đã ghi ở §4.3 đợt 235/236.
- **Đề xuất sang 238 (P2 đề xuất, parent quyết):**
  - **GIỮ (A)** (không quay lại chồng lấn tự do — (A) đã chứng minh loại được 100% chi phí
    chồng lấn/chờ ở pha chính 2 đợt liên tiếp; bỏ (A) thì 235 lặp lại).
  - **CHƯA áp dụng (B)** (khe đo riêng bằng marker) — (B) chỉ khóa thêm P3, mà pass a–d chứng
    minh tải gây chậm KHÔNG phải từ P3; (B) không giải quyết được tải nền khác.
  - **Hành động mới đề xuất: ĐIỀU TRA TẢI NỀN trong khung pass chậm 11:43–11:48Z** — T10/T5 đối chiếu lịch
    chạy của mọi luồng trong khung đó (P1 làm gì 11:43–11:48Z; T4/T8 đo nặng lúc đó không; P3 làm gì
    trước khi mở DECODE 11:50:38Z). Đợt này tải nền NẶNG TỪ ĐẦU (pass a đã 0,74–0,83×) — khác 236
    (pass a–c nhanh, chỉ pass d chậm) — nên nguồn tải có thể đã chạy từ trước khi P2 spawn.
    Nếu xác định được nguồn tải, mới xét biện pháp (B-mở-rộng: slot đo riêng cho MỌI luồng nặng,
    không chỉ P3) hoặc dời pass đo của P2 khỏi khung tải cao.
  - **Tiêu chí đóng F-227-P2-2 GIỮ NGUYÊN** (2 đợt liên tiếp cả 4 pass ≥0,90× mọi case).
  - **Đề xuất bổ sung: ghi rõ khe (A) tính từ lúc P2 spawn hay lúc đợt mở** — đợt này P2 spawn
    muộn 5,5 phút làm khe theo đồng hồ đợt-mở chỉ chứa 2,5/5 lần nặng chính; nếu parent muốn khe
    chứa đủ 5 lần thì P2 cần spawn trong ~1 phút đầu đợt (phụ thuộc scheduler, P2 không tự quyết).
- **Kỷ luật gate — BÀI HỌC BẮT BUỘC F-227-P2-1: ÁP DỤNG ĐẦY ĐỦ, CÓ BẰNG CHỨNG
  HIỆU QUẢ MỚI.** Mọi lệnh exec nối gate + chạy nặng đợt này đều dùng `&&`
  (gate fail thì dừng toàn bộ lệnh); đồng thời kiểm gate BẰNG LƯỢT EXEC RIÊNG
  trước mỗi lần chạy nặng (30+ nhóm gate — xem §7). **3 lần gate BÁO ĐỎ đợt này — CẢ 3 ĐỀU
  W1, CẢ 3 ĐỀU CHẶN ĐÚNG (xem §7):** (1) gate sau volkey attempt 1 BÁO DECODE (cờ mở giữa lúc
  chạy — P2 dừng, không chạy thêm gì tới khi cờ gỡ); (2) gate trước chunk LIMITS 1 BÁO W1
  (attempt3 mở 12:44:53Z — chunk 1 CHƯA GHI, P2 chờ); (3) gate trước render rvk237 BÁO W1
  (attempt2 mở 12:36:35Z — render CHƯA CHẠY, P2 chờ). **0 lần ghi/chạy nào rơi vào cửa
  W1/DECODE đợt này** (xem §7/§8 — đợt thứ 3 liên tiếp 0 lần ghi trong cửa sau 235/236,
  dù đợt này có tới 4 cửa trong lúc làm việc). **Quy tắc mới từ 235 ((h)-234): kiểm marker
  theo từng pha/lần chạy** — đợt này P2 kiểm gate gắn abort trong CÙNG lệnh với mỗi lần ghi
  LIMITS (xem §2); 0 lần ghi LIMITS nào rơi vào cửa (xem §7/§8).
- **F-220-P2-2 — ĐÃ ĐÓNG (xem §3.4):** 40/41 pass ấm liên tiếp sạch; đợt này là
  đợt sạch thứ 8 liên tiếp — P2 không còn watch từ đợt 232.

## §5. Baseline + test (P2 không sửa code repo — và code KHÔNG ĐỔI trong đợt, xem dưới)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, chạy từ gốc repo theo đúng hướng dẫn trong file;
  12:42:15Z, boot #188; chạy 1 lần — output đã ghi đủ "22 nhóm assert PASS").
- `tsc --noEmit` (apps/web): **0 lỗi** (12:42:21–12:43:52Z, ~90 s, boot #188 — chậm hơn
  236 (~30 s), khớp tải nền nặng đợt này, xem §4).
- `vite build` (apps/web): **PASS, built in 25,64 s** (12:43:58–12:44:28Z, boot #188)
  — dist byte-identical với bản lúc đo (cùng tên file + cùng md5 đầy đủ — xem dưới).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:640 `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`);
  tally 42 (giữ nguyên như 236 — không đo lại vì P2 không sửa code).
- Code đo (kiểm 12:44:28Z (#188)):
  `audioEngine.ts` (apps/web/src/lib) `62a92638ba95ea19d75da66f7f852768` — KHỚP 213–237;
  `audioEngine212P2.test.ts` `1ed5eb38bd76fd346b3de201b46795ab` — KHỚP 213–237;
  `preview.tsx` (apps/web/src/preview.tsx) `4ee771972f3d282fb7c5d9d695736c4c` (đầu-8 `4ee77197` — khớp tree-md5.txt của T4-216,
  không đổi từ đợt 212); `audiomix.js` (server/render/src) `77141c00e800813df727d8dde24f3cc9` — KHỚP 213–237.
- **`packages/video-spec/src/audio.ts` KHÔNG ĐỔI trong đợt 237: `e7031114` (giữ nguyên từ cuối
  đợt 236 — P2 kiểm 11:42Z + 12:44Z, cùng md5).** **`server/render/src/render.js` KHÔNG ĐỔI
  trong đợt 237: `2e5b46b2` (giữ nguyên từ cuối đợt 236 — P2 kiểm 11:42Z + 12:44Z, cùng md5).**
  **Đây là đợt ĐẦU TIÊN kể từ 233 mà render.js KHÔNG đổi md5 giữa đợt** (234: 2664d822 → ae312256;
  235: ae312256 → 4cab2d07; 236: 4cab2d07 → 2e5b46b2; 237: GIỮ 2e5b46b2) — P1-237 chưa sửa
  render/audio trong đợt này (chỉ làm ducking trong scratch của mình). **Ảnh hưởng tới đo P2:
  KHÔNG — số đo đợt 237 là số của build Be6dw1tm (cùng build 236 dùng sau khi rebuild), nên
  tone/vid 237 so được TRỰC TIẾP với 236 mà không vướng đổi build (khác 236: số 236 là của build
  B1Jbdgz2 cũ).**
- Dist (kiểm trực tiếp bằng md5sum, trước và sau vite build): lúc 4 pass pan + volkey chạy,
  dist là `index-Be6dw1tm.js` `741a2b93f309a4d6904336a908ededae` (1.778.022 byte — cùng file/md5
  với cuối 236); **vite build của P2 12:43:58–12:44:28Z tái tạo đúng Be6dw1tm byte-identical** —
  build xác định từ source hiện tại (không có rebuild nào của luồng khác trong đợt).
  `index-Cx8dFzfR.css` `0cd00207f1c42c55ce26357baad476ee` (70.163 byte) — KHÔNG đổi.
  0 `createStereoPanner` (cả hai lần kiểm). **Ảnh hưởng tới đo P2: KHÔNG** — cả 4 pass pan +
  volkey attempt 2 đều chạy khi dist còn là Be6dw1tm (mỗi pass đều báo bundle Be6dw1tm
  `741a2b93…` trong log).
- `git status` không chạy được trong VM này (fatal: not a git repository)
  — không dùng làm bằng chứng; bằng chứng "P2 không sửa code" là md5 các
  file trên + mọi lần ghi của tôi đều ở hidden_files/round237-p2 và docs/PHASE9_ROUND237_P2_LIMITS.md.

## §6. Giới hạn / nợ sang P2-238

1. **Giới hạn stereo đứng 0,049 dB: ĐỢT NÀY 0/56 ô VƯỢT — CHUỖI 0/56 0 → 1
   (đợt sạch đầu tiên kể từ 234).**
   Max đợt này 0,048771 dB (lần d, mp3 pan −0,5 R — lần SẠCH với 5 lần nặng chính, nhưng đồng hồ
   chậm 0,47–0,57×). Biên chỉ +0,000229 dB — SÁT NHẤT trong 3 đợt gần đây nếu tính từ phía đạt
   (235 vượt 0,001857 dB; 236 vượt 0,000112 dB; 237 đạt với biên 0,000229 dB).
   Ô wav/mp3 pan −0,5 L/R vẫn là max 4/4 lần (0,046–0,049 dB đợt này;
   31 lần 218–237: 0,041–0,052 dB) — dao động ngẫu nhiên quanh ~0,046 dB, không lệch hệ
   thống. **Giới hạn 0,049 dB đang NGANG mức nhiễu analyser và NẰM TRONG dải nhiễu
   lịch sử (0,041–0,052 dB)** — ô đơn sát/vượt giới hạn là điều thống kê sẽ lặp lại
   (đã có lần chồng lấn vượt ở 230/234; lần sạch vượt ở 235 (0,001857 dB) + 236 (0,000112 dB);
   lần sạch SÁT ở 237 (biên 0,000229 dB) — 3 đợt liên tiếp max đợt nằm trong 0,002 dB quanh giới hạn;
   P2 ghi nhận, không giấu). Nếu parent muốn biên an toàn thì nới lên ≤0,06 dB (đề xuất cũ
   F-218-P2-2, vẫn mở — đợt này là bằng chứng trực tiếp thứ ba ủng hộ) hoặc giữ nguyên và chấp nhận
   chuỗi đứt/gián đoạn do nhiễu. P2 không tự quyết.
   **Hành động 238: giữ nguyên giới hạn cho tới khi parent phán (không tự nới); tiếp
   tục đo 4 pass như cũ để tích lũy phân phối ô −0,5.**
2. **Vid max đợt này 0,061189 dB — biên 0,058811 dB so với giới hạn 0,12 dB
   (RỘNG HƠN đợt 236: 0,041172 dB).** Đà 0,048 → 0,049 → 0,075 → 0,042 → 0,059 →
   **0,079 → 0,061 dB** — đà tăng 3 đợt ĐỨT; ngưỡng xem lại 0,10 dB theo (b)-233 CHƯA bị chạm
   (và nay xa hơn). P2 theo dõi tiếp ở 238; nếu vượt 0,10 dB thì xem lại theo
   quyết (b)-233. Lưu ý: vid max đợt này đến từ pass b nhanh (0,88×) — nếu tải nền được
   khắc phục, vid max có thể hạ về ~0,03–0,04 dB như pass a/c đợt này.
3. **Media tone 8 s (F-221-P2-1):** đã sửa xong — dùng tiếp tone-stereo-8s.wav/mp3
   cho các đợt sau (đo steps 6,0 s / sweep 7,3 s < 8,0 s, còn biên ≥0,7 s). Không
   cần làm lại trừ khi thời gian đo tone thay đổi.
4. **Media vid 8 s (F-219-P2-1):** đã sửa xong — dùng tiếp vid-audio-8s.mp4 cho
   các đợt sau (đo 5,0 s < 8,0 s, còn biên 3,0 s). Không cần làm lại trừ khi
   thời gian đo vid thay đổi.
5. **Cửa sổ đầu vid có ramp (F-220-P2-2): ĐÃ ĐÓNG theo quyết parent (k)-231 thật**
   (§3.4) — đợt sạch thứ 8 liên tiếp ở 237 (40/41 pass ấm liên tiếp sạch; 1/41
   vượt giới hạn vid 0,12 dB là 229a). P2 không còn watch từ đợt 232; cửa sổ đầu
   vẫn báo như một phần của số đo chuẩn.
6. **Đồng hồ media chạy chậm (F-227-P2-2): GIỮ MỞ** (xem §4): cả 4 pass đều chậm
   0,47–0,88× dù 0 chồng lấn DECODE + gate sạch + không cờ; 0/4 pass đạt ≥0,90× mọi case.
   Toàn đợt (lần sạch) 0,47–0,88× — tệ nhất kể từ 231. Theo dõi ở 238; tiêu chí đóng đề xuất ở §4
   (2 đợt liên tiếp cả 4 pass ≥0,90× mọi case — parent phán). **Thử nghiệm tách pha
   (A): áp dụng lần 2 ở 237 (xem §4.3 — cơ chế thành công lần 2, đồng hồ chưa đạt;
   GIỮ (A), CHƯA áp dụng (B), điều tra tải nền trong khung pass chậm, làm rõ khe tính từ spawn
   hay từ đợt mở).**
7. **Cờ DECODE/W1 mở giữa lúc chạy nặng:** đợt này P2 CÓ 1 cửa DECODE dài
   (11:50:38–12:29:04Z — chồng lấn volkey attempt 1, VOID, xem §3.9/F-237-P2-1) + 3 cửa W1
   (attempt1 12:29–~12:33Z; attempt2 12:36:35–~12:40Z; attempt3 12:44:53–~12:50Z) — xem
   **§7 (0 lần chạy nặng/ghi nào chồng lấn W1; 1 lần chạy chồng lấn DECODE là volkey attempt 1)**.
   Đây là đợt đầu tiên kể từ 234 P2 có cửa DECODE trong lúc làm việc (235: 1 W1 + 2 DECODE;
   236: 0 cửa).
8. **Sự cố tự báo đợt này: 1 — F-237-P2-1** (volkey attempt 1 VOID: thiếu crossOrigin → im lặng
   + chồng lấn DECODE; đã sửa + chạy lại hợp lệ — xem §3.9/§7). Ngoài ra P2 tự phát hiện
   2 số sweep lần b ghi sai khi soạn (+0,5: −7,63 → −7,59 dB; +1: −26,20 → −26,56 dB) —
   đã đối chiếu lại analyze237-results.txt và sửa bằng 1 lần sửa nhỏ có kiểm gate trước
   (gate sạch 12:53:32Z; xem §7); các số khác trong §3 đã đối chiếu trực tiếp từ analyze/max/warmup
   nên không cần sửa thêm. P2 ghi đính chính tại đây thay vì giấu (tiền lệ 235/236: đính chính
   công khai trong LIMITS).
9. **Mono: ĐÃ DỪNG** theo (d2)-219 — không đo lại trừ khi parent yêu cầu (không có số
   mono mới đợt này; render bỏ 10 spec mono).
10. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
    + play + kéo slider track/clip lúc đang phát) — nợ từ 215, giữ nguyên.
11. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
12. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
    chưa đo lại bằng media thật đợt này (ngoài phạm vi (e)).
13. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
    (@playwright/test không được cài — như đợt 213–237);
    selector đã xác minh live bằng playwright-core thay thế (đợt 213; đợt này chỉ
    hồi quy UI tối thiểu 5/5 ×4).
14. Quy tắc loại trừ cửa sổ đầu khỏi max ((k)-229) áp dụng đợt này; max luôn kiểm
    chính xác 6 chữ số thập phân, không chỉ số làm tròn (F-219-P2-2) + quy ước đếm
    ô ghi rõ ở §2 + số gồm-cửa-sổ-đầu báo song song để đối chiếu.
15. **Biện pháp ghi LIMITS đợt này: KHÔNG dùng script write-limits (bài học F-233-P2-2);
    viết trực tiếp bằng lệnh exec heredoc có gate gắn abort thành nhiều lần ghi nhỏ (chunk 1: 5.007 B;
    các chunk sau ≤5.500 B — chunk §3.1 lớn nhất ~4.500 B, vẫn < mức 10.240 B); gate sạch ngay trước + ngay sau mỗi lần ghi — 0 lần ghi nào rơi vào cửa
    W1/DECODE (xem §7/§8).** Giữ biện pháp này sang 238.
    **Đính chính trong lúc viết:** P2 tự phát hiện 2 số sweep ở §3.3 ghi sai khi soạn (lần b +0,5;
    lần b +1) — đã đối chiếu lại analyze237-results.txt và sửa bằng 1 lần sửa nhỏ có kiểm gate trước
    (gate sạch 12:53:32Z; xem §7); các số khác trong §3 đã đối chiếu trực tiếp từ analyze/max/warmup nên không
    cần sửa thêm. P2 ghi đính chính tại đây thay vì giấu (tiền lệ 235/236: đính chính công khai trong LIMITS).
16. **render.js KHÔNG đổi md5 trong đợt lần đầu tiên kể từ 233 + audio.ts cũng giữ nguyên (xem §5):**
    P1-237 chưa sửa render/audio trong đợt này (chỉ làm ducking trong scratch của mình);
    số đo đợt 237 so được TRỰC TIẾP với 236 (cùng build Be6dw1tm). T10/parent đối chiếu với P1-237.
17. **Volume keyframe parity (§3.9) CHƯA CÓ giới hạn đứng:** max |Δ| ngoài cửa sổ đầu 0,244 dB
    (window [1,2) L); 1/14 ô vượt 0,12 dB nếu lấy tham chiếu vid. P2 đề xuất parent chọn MỘT
    trong hai: (i) giới hạn đứng ≤0,30 dB (bao được 0,244 dB + cơ chế trễ làm mượt — volkey ĐẠT
    từ 237); hoặc (ii) giữ tham chiếu vid 0,12 dB và yêu cầu P1 giảm trễ gain preview
    (setTargetAtTime TC 0,03 s + nhịp update) — volkey KHÔNG ĐẠT cho tới khi trễ giảm.
    P2 không tự quyết. Hành động 238: đo lại volkey với cùng case (đo 2 lần để xem 0,244 dB có
    ổn định không); P1 đối chiếu case này với case volume keyframe của P1-237 nếu P1 có.
18. **F-237-P2-1 (tự báo):** volkey attempt 1 VOID — (1) thiếu `crossOrigin="anonymous"` trên
    element audio → analyser im lặng toàn bộ 1.720 mẫu (lỗi phương pháp của P2, lần đầu xảy ra
    vì volkey237.mjs là script mới, không copy từ pan237.mjs); (2) chồng lấn cửa DECODE
    11:50:38–11:51:39Z (P3 mở cờ giữa lúc chạy). Đã sửa + chạy lại hợp lệ (attempt 2, §3.9).
    Bài học: script đo mới PHẢI checklist chéo với pan237.mjs từng dòng khác biệt (crossOrigin,
    loop, wall cap) trước khi chạy; và volkey là việc nặng BỔ SUNG ngoài 5 lần chính — lần sau
    chạy volkey TRONG khe (A) hoặc sau khi P3 gỡ cờ, không chạy sát biên khe.
19. **GAP đổi trong lúc P2 làm việc (xem §1):** GAP 1.668.249 B / 5f602483 →
    1.692.759 B / dec055a5 (T01-237 append §164/§165 theo brief). P2 chỉ ghi nhận trạng thái đĩa
    ở hai thời điểm, KHÔNG phán nội dung GAP — parent/T10 phán.

## §7. W1 + giới hạn tự kiểm

- **W1: 3 CỬA trong lúc P2 làm việc — 0 lần chạy nặng/ghi nào chồng lấn (gate chặn đúng
  cả 3 lần). DECODE: 1 CỬA dài trong lúc P2 làm việc — chồng lấn DUY NHẤT volkey attempt 1
  (VOID — xem §3.9/F-237-P2-1).** P2 kiểm 7 đường marker
  (`repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE` +
  `hidden_files/round237-t4/W1-ACTIVE` + 4 cờ DECODE-MEASURING: hidden +
  repo-1 + round237-t4 + repo-1/hidden_files) ở đầu MỌI lệnh nặng
  (gate237.sh, trong cùng lệnh), theo quy tắc đứng (p2)-218 + bài học F-218-P1-1 +
  F-216-P2-1 (kiểm gate riêng/trước) + kỷ luật DECODE mới (g)-223/(e)-224/(e)-225
  (vắng 2 lần kiểm liên tiếp mới chạy/ghi) + luật W1 siết (g)-225 (watcher ghi log
  ra /tmp, chỉ copy vào hidden_files sau gate sạch) + **luật W1/DECODE hợp nhất
  (k)-226 (gate 2 lần + waiter gắn cổng + kill theo process group + SIẾT)** +
  bài học F-222-P2-2 (KHÔNG sửa LIMITS trong cửa W1) +
  **bài học bắt buộc F-227-P2-1 (`;` → `&&` + kiểm gate bằng lượt exec riêng)** +
  biện pháp F-229-P2-1/2/3 (chia LIMITS thành nhiều lần ghi nhỏ + kiểm gate ngay
  trước mỗi lần ghi) + **quy tắc mới từ 231 ((i) §14.2-230): kiểm lại marker ngay trước khi ghi .done/paths**
  (áp dụng ở §8) + **biện pháp mới F-234-P2-1: không lệnh ghi nào chạy khi lần kiểm gate
  gần nhất đã quá 60 s mà chưa kiểm lại** + **QUY TẮC MỚI TỪ 235 ((h) §14.2-234):
  kiểm marker theo từng pha/lần chạy, không chỉ lúc khởi động — P2 áp dụng bằng
  gate gắn abort (`|| exit 1`) trước MỌI lần ghi chunk LIMITS (xem §2)**.
  Lưu ý: P2 kiểm 7 đường theo brief (3 W1 + 4 DECODE);
  watch-flag237.sh kiểm 16 đường (thêm round225–236-t4 W1 + round237-t4 DECODE) — tập kiểm của watcher
  là siêu tập, an toàn hơn.
- **Các cửa trong lúc P2 làm việc (giờ Z, đều có bằng chứng file/mtime/log):**
  - **DECODE #1 (duy nhất): 11:50:38–12:29:04Z** (P3 driver-237; mở 11:50:38Z theo
    flagwatch-volkey.log dòng đầu 11:50:38.429Z; gỡ 12:29:04Z theo driver-237.log
    "MARKER DECODE-MEASURING GO (trap, driver-237 ket thuc/bi kill)"). **Chồng lấn: volkey
    attempt 1 (11:50:26–11:51:40Z) — dữ liệu VOID (F-237-P2-1).** P2 KHÔNG chạy nặng/ghi
    nào khác trong cửa này (chờ 11:51:40–12:29:04Z; mọi lần kiểm gate trong khoảng này đều
    BÁO ĐỎ và P2 dừng — xem danh sách kiểm dưới).
  - **W1 #1: 12:29–~12:33Z** (3 đường W1-ACTIVE mtime 12:29; T4 attempt1; gỡ trước 12:33:26Z).
    0 lần chạy nặng/ghi nào chồng lấn (P2 chỉ poll gate, không chạy/ghi).
  - **W1 #2: 12:36:35–~12:40Z** (W1-START 12:36:35Z tag attempt2; gỡ trước 12:40:58Z).
    **Gate trước render rvk237 BÁO ĐỎ (12:36:5xZ) — render CHƯA CHẠY, P2 chờ tới 12:41:15Z.**
    0 lần chạy nặng/ghi nào chồng lấn.
  - **W1 #3: 12:44:53–~12:50Z** (W1-START 12:44:53Z tag attempt3; gỡ trước 12:50:08Z).
    **Gate trước chunk LIMITS 1 BÁO ĐỎ (12:50:2xZ) — chunk 1 CHƯA GHI (file chưa tồn tại),
    P2 chờ tới 12:50:33Z.** 0 lần ghi nào chồng lấn.
- Các lần kiểm (giờ Z, đều lượt exec riêng hoặc đầu lệnh nặng):
  #0 11:42:54 (setup — kiểm 7 marker, sạch),
  #1a 11:42:54 (riêng, trước render — cùng lượt #0) + #1b 11:43:01/11:43:36 (chạy render; gate sau 11:43:36 sạch),
  #2a 11:43:41 (chạy pan-a; gate sau 11:44:57 sạch),
  #3a 11:45:03 (chạy pan-b; gate sau 11:45:56 sạch),
  #4a 11:46:00 (chạy pan-c; gate sau 11:46:54 sạch),
  #5a 11:47:07 (chạy pan-d; gate sau 11:48:08 sạch),
  #6a 11:48:18 (riêng, trước analyze) + #6b 11:48:18/11:48:20 (chạy analyze/max/warmup; gate sau 11:48:20 sạch),
  #7a 11:50:01 (riêng, trước khi ghi volkey237-gains.ts — sạch) + #7b 11:50:02 (gate sau ghi gains, sạch),
  #8a 11:50:23 (riêng, trước khi ghi volkey237.mjs — sạch) + #8b 11:50:23 (gate sau ghi script, sạch),
  #9a 11:50:26 (chạy volkey attempt 1; **gate SAU 11:51:40 BÁO DECODE — cờ mở 11:50:38Z giữa lúc chạy**),
  #10 11:51:55–12:29:04 (poll chờ DECODE gỡ — mọi lần kiểm đều BÁO ĐỎ, P2 không chạy/ghi gì),
  #11 12:29:04–12:30:07 (DECODE gỡ; **gate 12:30:2xZ BÁO W1 #1 — P2 không chạy/ghi**),
  #12 12:30:28–12:33:26 (poll chờ W1 #1 gỡ — BÁO ĐỎ tới 12:33:26Z),
  #13a 12:33:30 + #13b 12:33:42 (double-gate sạch, trước khi sửa volkey237.mjs) + #13c 12:33:51 (gate sau sửa, sạch),
  #14a 12:34:05 (riêng, trước khi ghi render237-vk.mjs — sạch) + #14b 12:34:05 (gate sau ghi, sạch),
  #15a 12:34:13 (chạy volkey attempt 2; gate sau 12:36:18 sạch),
  #16 12:36:5x (gate trước render rvk237 **BÁO W1 #2 — render CHƯA CHẠY**),
  #17 12:36:35–12:40:58 (poll chờ W1 #2 gỡ — BÁO ĐỎ tới 12:40:58Z),
  #18a 12:41:03 + #18b 12:41:15 (double-gate sạch, trước render rvk237) + #18c 12:41:29 (gate sau render, sạch),
  #19a 12:42:05 (riêng, trước khi ghi volkey237-analyze.py — sạch) + #19b 12:42:05 (gate sau phân tích, sạch),
  #20a 12:42:15 (chạy unit; gate sau 12:42:16 sạch),
  #21a 12:42:21 (chạy tsc; gate sau 12:43:52 sạch),
  #22a 12:43:58 (chạy vite build; gate sau 12:44:28 sạch),
  #23 12:44:28–12:50:08 (poll chờ W1 #3 gỡ — gate trước chunk LIMITS 1 BÁO ĐỎ 12:50:2xZ, file chưa ghi),
  #24–#3x (trước + sau mỗi chunk LIMITS 1–11 + sửa §3.3: 12:50:33/12:50:45/12:51:17/12:51:42/
  12:52:07/12:52:40/12:53:09/12:53:32/12:54:02/12:54:46/12:55:46/12:56:27/12:57:18 — đều sạch;
  chunk 12: 12:58:06Z; chunk 13 (+ copy flagwatch log): 12:58:50Z — đều sạch; xem §8).
  *Ngoài các cặp gate trên, mỗi lần chạy nặng còn có 1 lần kiểm gate ngay sau khi chạy
  xong (render 11:43:36Z, pan-a 11:44:57Z, pan-b 11:45:56Z, pan-c 11:46:54Z, pan-d 11:48:08Z,
  analyze 11:48:20Z, unit 12:42:16Z, tsc 12:43:52Z, vite 12:44:28Z,
  volkey attempt 2 12:36:18Z, render rvk237 12:41:29Z — đều sạch, 0 lần BÁO ĐỎ.)*
- Chạy nặng trong đợt (đều ngoài mọi cửa W1/DECODE quan sát được — TRỪ volkey attempt 1):
  render.js 2 lượt (~35 s + ~14 s), vite preview 5 phiên
  (5193) + media server (5194) + Chromium headless 5 phiên (~76 s + ~53 s +
  ~54 s + ~61 s + ~125 s volkey attempt 2), vite build 1 lần (25,64 s), tsc 1 lần (~90 s),
  unit test 1 lần (~1 s). Volkey attempt 1 (~74 s) là lần nặng DUY NHẤT chồng lấn cửa (DECODE).
- **F-237-P2-1: CÓ — 1 sự cố tự báo đợt này** (volkey attempt 1 VOID: thiếu crossOrigin +
  chồng lấn DECODE — xem §3.9/§6.18). P2 KHÔNG tự phán mức độ cho bất kỳ điểm nào — parent/T10 phán:
  (i) tone max 0,048771 dB sát giới hạn (biên +0,000229 dB) có chấp nhận được không — tiền lệ 235/236
  giữ nguyên số để parent phán; (ii) trial (A) có tiếp tục không + khe tính từ spawn hay đợt mở
  (xem §4.3); (iii) giới hạn đứng volume keyframe chọn bao nhiêu (xem §3.9/§6.17).
- File evidence/log trong cửa W1/DECODE: **1 file** — `/tmp/round237-p2/flagwatch-volkey.log`
  (31 dòng, watcher ghi trong cửa DECODE 11:50:38–11:51:39Z; đã copy vào hidden_files/round237-p2/
  SAU khi gate sạch — xem §8). Không có file nào khác ghi trong cửa (mọi lần ghi LIMITS/script
  đều có gate sạch trước/sau — xem §8).
- **Ghi chú /tmp (bằng chứng watcher):** thư mục `/tmp/round237-p2/` do P2 tạo lúc
  mở đợt (11:42Z) CÒN NGUYÊN suốt đợt (không reboot đợt này — khác 233). Sau các lần
  chạy: flagwatch log render/pan-a/pan-b/pan-c/pan-d/volkey2/rendervk KHÔNG TỒN TẠI (không có cờ nào
  trong lúc chạy — đúng luật (g)-225: log chỉ tồn tại khi cờ đã hiện). **Duy nhất
  flagwatch-volkey.log TỒN TẠI (31 dòng — xem trên).** P2 xác minh `/tmp/round237-p2/` lúc
  11:48:08Z (trống) + 12:36:18Z (chỉ có flagwatch-volkey.log) + 12:41:29Z (không thêm log mới).
- **Sai sót nhỏ của P2 trong đợt (tự báo, không ảnh hưởng số đo):** (1) volkey237.mjs lần đầu
  thiếu crossOrigin → attempt 1 im lặng toàn bộ (F-237-P2-1 — xem §3.9); đã sửa + chạy lại hợp lệ.
  (2) 2 số sweep ở §3.3 ghi sai khi soạn (lần b +0,5; lần b +1) — đã đối chiếu lại
  analyze237-results.txt và sửa bằng 1 lần sửa nhỏ có kiểm gate trước (gate sạch 12:53:32Z);
  xem đính chính §6.8/§6.15.

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file bởi P2** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (e)-222 / F-212-P2-1). **Code repo đổi BỞI LUỒNG KHÁC trong đợt: 0 file**
  (audio.ts + render.js giữ nguyên md5 — xem §5; lần đầu tiên kể từ 233).
- File repo thêm: `docs/PHASE9_ROUND237_P2_LIMITS.md` (file này — viết trực tiếp bằng
  lệnh exec heredoc có gate gắn abort thành 13 lần ghi nhỏ, KHÔNG dùng script write-limits;
  gate sạch ngay trước + ngay sau mỗi lần ghi — xem §7; 0 lần ghi nào rơi vào cửa
  W1/DECODE; mtime cuối + md5 xem báo cáo cuối của P2-237 gửi parent).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round237-p2.txt`
  (NUL-delimited, **2 entry**: `docs/PHASE9_ROUND237_P2_LIMITS.md` +
  `docs/PHASE9_ROUND237_P2_LIMITS.md.done` — theo tiền lệ T7/T56/P2 đợt 213–237
  cho luồng chỉ viết LIMITS; đợt này ghi CẢ .done của chính mình vào paths theo
  brief). Stage chạy md5sum TRÊN ĐƯỜNG repo-1 sau khi copy + ghi mtime bản repo-1
  vào LIMITS (bài học (i)-229 — xem báo cáo cuối của P2-237 gửi parent). **Quy tắc
  mới từ 231 ((i) §14.2-230): kiểm lại marker ngay trước khi ghi .done/paths** — P2
  kiểm gate riêng trước khi tạo .done (giờ + kết quả xem báo cáo cuối).
- **Kiểm đối chiếu mtime từng lần ghi LIMITS với các cửa đã biết (trước khi nộp cờ):**
  chunk 1 12:50:33Z (sạch; gate trước 12:50:33Z + sau 12:50:45Z);
  chunk 2 12:51:17Z (sạch); chunk 3 12:51:42Z (sạch);
  chunk 4 12:52:07Z (sạch); chunk 5 12:52:40Z (sạch);
  chunk 6 12:53:09Z (sạch);
  1 lần sửa nhỏ §3.3 — 12:53:32Z kiểm gate + sửa (sạch; xem §6.8/§6.15);
  chunk 7 12:54:02Z (sạch); chunk 8 12:54:46Z (sạch);
  chunk 9 12:55:46Z (sạch); chunk 10 12:56:27Z (sạch);
  chunk 11 12:57:18Z (sạch); chunk 12 12:58:06Z (sạch);
  chunk 13 12:58:50Z (sạch).
  **W1 #3 (12:44:53–~12:50Z) và W1 #2 (12:36:35–~12:40Z) đều kết thúc TRƯỚC mọi lần ghi
  LIMITS; cửa DECODE (11:50:38–12:29:04Z) cũng kết thúc trước mọi lần ghi LIMITS — nên
  mọi lần ghi đều sạch theo định nghĩa.**
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round237-p2/`
  (pan237.mjs, render237.mjs, analyze237.py, max237.py, warmup237.py, volkey237.mjs,
  volkey237-gains.ts, volkey237-gains.json, volkey237-analyze.py, render237-vk.mjs,
  gate237.sh, watch-flag237.sh, run-heavy237.sh):
  `pan237a-results.json` (200.992 B, 11:44:57Z, md5 `37bb0e37…`),
  `pan237b-results.json` (222.627 B, 11:45:56Z, md5 `58a50e5b…`),
  `pan237c-results.json` (168.211 B, 11:46:54Z, md5 `edaaadeb…`),
  `pan237d-results.json` (149.495 B, 11:48:08Z — NHỎ HƠN hẳn 3 lần kia do ít khung hình
  khi đồng hồ chậm, md5 `3977ecce…`),
  `render237-results.json` (8.334 B, 6 spec, 6/6 OK, md5 `99459299…` — khớp từng số với 236),
  `analyze237-results.txt` (18.027 B, đủ 4 lần + TÓM TẮT, 11:48:20Z, md5 `99b6a20f…`),
  `max237-results.txt` (3.883 B, max chính xác 6 chữ số + đếm ô vượt + đếm GỒM cửa
  sổ đầu, 11:48:20Z, md5 `a63a9f77…`),
  `warmup237-results.txt` (5.051 B, so sánh 4 pass ấm chuẩn vs 227a/227w + đồng hồ
  media từng pass, 11:48:20Z, md5 `bf26f676…`),
  `volkey237-preview.json` (357.580 B, attempt 2 hợp lệ, 12:36:18Z, md5 `82496cee…`),
  `volkey237-preview-ATTEMPT1-VOID.json` (171.130 B, attempt 1 VOID — 1.720 mẫu toàn 0,
  giữ làm bằng chứng F-237-P2-1),
  `render237-vk-results.json` (1.322 B, rvk237 8 window, 12:41:29Z, md5 `24fbd4c5…`),
  `volkey237-analyze.txt` (891 B, bảng so preview vs render theo window, 12:42:05Z,
  md5 `6f0740fb…` — LƯU Ý: dòng cuối file này in sai số ô vượt 0,12 dB ("8") do biểu thức
  đếm lỗi trong script; số ĐÚNG là 1/14 ô ngoài cửa sổ đầu (xem §3.9) — P2 ghi đính chính
  tại đây, không sửa file evidence sau khi đã ghi),
  `rvk237.spec.json` (675 B, 12:41:15Z) + `r237-*.spec.json` (6 file, 11:43:01–11:43:36Z — spec không đổi),
  `flagwatch-volkey.log` (31 dòng, 11:50:38–11:51:39Z — bằng chứng cửa DECODE chồng lấn
  volkey attempt 1; copy từ /tmp SAU khi gate sạch 12:58:50Z),
  `media/` (7 file: tone-stereo.wav `6b14a452`, tone-stereo-214.mp3 `de65b3bc`, vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa` — 4 file byte-identical với 236;
  vid-audio-8s.mp4 `7a880825` — 8,000 s, 204.136 B, byte-identical với 236;
  tone-stereo-8s.wav `71809604` — 8,000 s, 1.536.044 B, byte-identical với 236;
  tone-stereo-8s.mp3 `b9b63282` — 8,000 s, 68.181 B, byte-identical với 236),
  script đo trong thư mục evidence (xem §2).
  **Flagwatch log khác: KHÔNG CÓ file nào** (`/tmp/round237-p2/` chỉ còn flagwatch-volkey.log —
  0 cờ trong lúc chạy nặng chính; không copy gì thêm vào hidden_files; xem §7).
