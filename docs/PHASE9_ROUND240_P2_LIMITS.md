# PHASE9 — ROUND 240 — P2 LIMITS (tone 0/56 ĐẠT — CHUỖI 0/56 1 → 2, max 0,048686 dB; vid 0/28 ĐẠT, max 0,047530 dB; VOLKEY case A: 2/2 lần ≤0,30 dB, max 0,225 dB — ĐẠT; case B (P1 kfvol237): KHỚP P1, max 0,075 dB; đồng hồ 0,57–1,00× — F-227-P2-2 GIỮ MỞ; (A) cơ chế ĐẠT lần 3, đồng hồ KHÔNG ĐẠT; REBOOT #191→#192 giữa đợt 21:34:33Z)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 48 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT).
- Hạn cờ ~23:00Z 05/12, hạn cứng 23:35:51Z 05/12/2026 (= 06:35:51 +07 06/12/2026; epoch 1796513751 — brief ghi nhầm "23:35:51Z 06/12", đính chính theo điều phối, T56-240 phát hiện). Đóng ~21:46Z.
- **Verdict đề xuất: ĐẠT (tone 0/56 ô vượt giới hạn đứng 0,049 dB — CHUỖI 0/56 1 → 2,
  đợt sạch thứ 2 liên tiếp; vid 0/28 ĐẠT, max 0,047530 dB, biên 0,072 dB — RỘNG HƠN đợt 237:
  0,059 dB).** Parity tone: |Δ| max CHÍNH XÁC **0,048686 dB** trên 56/56 ô ngoài cửa sổ
  đầu — **0/56 ô vượt 0,049 dB** (biên +0,000314 dB — SÁT, xem §3.1). Vid: |Δ| max CHÍNH
  XÁC **0,047530 dB** trên 28/28 ô kênh ngoài cửa sổ đầu — **ĐẠT giới hạn đứng ≤0,12 dB,
  biên 0,072 dB**. **Cửa sổ đầu vid: 4/4 PASS SẠCH** (max 0,030486 dB) — **RAMP KHÔNG TÁI DIỄN,
  đợt sạch thứ 9 liên tiếp cho cửa sổ đầu** (xem §3.4). Sweep 0 dropout THỰC ×4. Loop-wrap = 0 trên 16/16 case. UI 5/5 ×4 lần chạy
  (a, b, c, d). **Volume keyframe case A (§3.9, cùng case P2-237): 2 lần hợp lệ, ngoài cửa sổ đầu
  max |Δ| 0,225 dB (lần 2) / 0,210 dB (lần 3) — CẢ 2 ≤ giới hạn đứng ≤0,30 dB — ĐẠT.**
  **Volume keyframe case B (§3.10, case kfvol237 của P1 — KHÔNG GỘP với case A): P2 chạy lại độc lập
  2 lần, W2–W5 KHỚP số P1-237 trong 0,002 dB; max |Δ| 0,075 dB (W1 R); render P2 render lại
  byte-identical với render của P1-237.** **Không sửa code repo.** Unit 22/22, tsc 0 lỗi,
  vite build PASS (dist byte-identical ybuJUXAO với lúc đo).
  **W1: 1 cửa trong lúc P2 làm việc — 0 lần chạy nặng/ghi nào chồng lấn. DECODE: 2 cửa —
  cửa #1 chồng lấn DUY NHẤT volkey attempt 1 (VOID, F-240-P2-1); cửa #2 dài 33,5 phút (P2 chờ).
  5 lần nặng chính + volkey lần 2/3 + render + kfvol-xcheck 0 chồng lấn.** **Đồng hồ media: toàn đợt
  0,57–1,00× — pass a/b ĐẠT ≥0,90× mọi case (lần đầu kể từ 235), pass c/d KHÔNG — F-227-P2-2 GIỮ MỞ**
  (xem §4). **THỬ NGHIỆM TÁCH PHA (A): 5 lần nặng chính 0 chồng lấn DECODE, 0 phút chờ —
  VỀ MẶT CƠ CHẾ THÀNH CÔNG LẦN 3, NHƯNG tiêu chí đồng hồ KHÔNG ĐẠT (2/4 pass ≥0,90×)
  → (A) vẫn là điều kiện CẦN, chưa đủ (xem §4.3).** **REBOOT #191→#192 giữa đợt 21:34:33Z (F-240-P2-2):
  /tmp bị xóa — bằng chứng watcher của volkey lần 2/3 + render rvk240 chỉ còn trong log exec lúc đó
  (đã ghi lại ở §7); kfvol-xcheck lần 1 mất bằng chứng watcher nên P2 chạy lại lần 2 có watcher đầy đủ.**
  **Code repo KHÔNG đổi md5 trong đợt (audio.ts/render.js giữ nguyên e7031114/2e5b46b2 — xem §5;
  audioEngine.ts fb510482 là bản P1-237 sửa 12:55Z đợt 237, KHÔNG đổi trong đợt 240).**

## §0. Tóm tắt

- **Nhiệm vụ (brief P2-240, đợt thứ 48 thực chạy theo hướng mới; đợt 238 + 239 MẤT LƯỢT):** đo lại
  tone 56 ô + vid với phương pháp warm-up chuẩn, áp dụng quyết parent (k)-229 (cửa sổ đầu LOẠI khỏi max
  verdict); chuỗi tone 0/56 đang = 1 sau đợt 237 (xem §3.1); **đo lại volkey CÙNG case P2-237 (§3.9
  P2-237) 2 lần + đối chiếu case volkey P1 (kfvol237) — HAI CASE KHÁC NHAU, KHÔNG GỘP SỐ ((n)(j)-237)**;
  verdict volkey theo giới hạn đứng ≤0,30 dB ngoài cửa sổ đầu; theo dõi F-227-P2-2 + cửa sổ đầu vid;
  **THỬ NGHIỆM TÁCH PHA (A) — lệ đứng** (P3 KHÔNG mở DECODE trong 10 phút đầu đợt; P2 đo 5 lần nặng trong
  khe đó; tiêu chí ở §4.3); giữ kỷ luật gate theo từng pha/lần chạy (quy tắc mới từ 235,
  (h)-234 — kiểm marker gắn abort `|| exit 1` trước mọi lần ghi chunk/LIMITS, KHÔNG dùng
  `;`); viết LIMITS thành nhiều lần ghi nhỏ (<10 KB/lần, biện pháp F-229-P2-1/2/3); **báo
  mọi file ghi trong cửa W1/DECODE trong §7 — kể cả script (bài học F-233-P2-2)**. Dùng tiếp
  media tone 8 s + vid-audio-8s.mp4; không đo mono; không sửa code repo.
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần chạy
  độc lập (pan240a 20:42:16–20:43:07Z + pan240b 20:43:17–20:44:05Z + pan240c 20:44:09–20:44:56Z + pan240d 20:45:02–20:45:54Z trên boot #191; CẢ BỐN LẦN ĐỀU SẠCH VỚI 5 LẦN
  NẶNG CHÍNH — 0 chồng lấn DECODE, 0 lần chạy lại), MỖI PASS ĐỀU WARM-UP CHUẨN (1 case
  throwaway trước khi đo thật):** stereo tone 8 s wav/mp3: |Δ| ≤ **0,045 dB** (lần a —
  chính xác 0,045116) / **0,045 dB** (lần b — chính xác 0,045382) / **0,045 dB** (lần c —
  chính xác 0,044568) / **0,049 dB** (lần d — chính xác 0,048686). **0/56 ô vượt 0,049 dB
  — CHUỖI 0/56 1 → 2 (đợt sạch thứ 2 liên tiếp).** Δ so với lý thuyết balancePanGains
  ≤ 0,006 dB. Kênh câm ở pan ±1: R tại pan −1 là −105..−215 dBFS (n=20–36/hold); L tại pan +1 là −143..−215 dBFS.
- **Vid cửa DÀI, media 8 s (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤
  **0,031 dB** (lần a — chính xác 0,030738) / **0,046 dB** (lần b — chính xác 0,046158) /
  **0,038 dB** (lần c — chính xác 0,038263) / **0,048 dB** (lần d — chính xác 0,047530).
  20/20 ô bước-pan ≤0,048 dB ngoài cửa sổ đầu (16/16 ô ngoài cửa sổ đầu).
  **max toàn đợt NGOÀI cửa sổ đầu 0,047530 dB ≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,072 dB
  (RỘNG HƠN đợt 237: 0,059 dB).** 28/28 ô kênh ≤0,047530 dB ngoài cửa sổ đầu.
- **Cửa sổ ĐẦU (pan −1) — 4/4 PASS SẠCH, KHÔNG RAMP:** vid
  **−0,010232**/+0,030486/+0,029947/+0,004294 dB (xem §3.4); tone wav
  +0,019350/+0,019119/+0,019353/+0,022707 dB; tone mp3
  +0,021298/+0,022442/+0,022114/+0,022961 dB (tone cửa sổ đầu SẠCH cả 4 pass).
  **Tính cả cửa sổ đầu (đối chiếu): tone 0/64, vid 0/32 — cùng verdict tone (đạt).**
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần
  (luật F-217-P2-2; first sound 104/32/28/195 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0; số thô
  (đếm cả cửa sổ đầu) cho 1/0/0/1. Tỉ lệ L/R đơn điệu, qua 0 dB tại pan ~0.
- **UI hồi quy 5/5 ×4 lần chạy** (a, b, c, d): bundle 0
  `createStereoPanner`; slider Pan track Video 1 → store 0,5, nhãn R50, trả về 0.
- **Volume keyframe case A (§3.9, CÙNG case P2-237):** preview (hàm THẬT computeClipGain, gain theo ct) vs
  render THẬT (rvk240, cùng keyframes 1/0,25/1/0,5/0,5): 8 window × 2 kênh; ngoài cửa sổ đầu
  max |Δ| **0,225 dB** (lần 2, window [1,2) L) / **0,210 dB** (lần 3, window [2,3) L) — **CẢ 2 LẦN
  ≤ giới hạn đứng 0,30 dB — ĐẠT**; 1/14 ô (lần 2) / 3/14 ô (lần 3) vượt 0,12 dB nếu lấy tham chiếu vid.
  **Volume keyframe case B (§3.10, case kfvol237 của P1 — KHÔNG GỘP):** P2 chạy lại độc lập 2 lần
  (keyframes 10 điểm × track volume 1,5): W2–W5 KHỚP số P1-237 trong 0,002 dB cả 2 lần; max |Δ|
  0,075 dB (lần 2, W1 R) / 0,062 dB (lần 1, W1 R); render P2 render lại byte-identical với render P1-237.
- **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical với bản lúc đo).
- **KHÔNG đo mono đợt này** (dừng theo dõi mono theo (d2)-219 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-237 LÀ QUYẾT PARENT THẬT — BẢN 98.487 B / 53e243bd)

- **Lúc P2 mở đợt (~20:41Z), §14.2-237 trên đĩa là bản parent ĐÓNG:** aggregate-237
  **98.487 B / md5 `53e243bd` / mtime 15:27Z 05/12**, §14.2 có 17 bullet (a)–(q) — KHỚP brief
  P2-240 (P2 xác minh trực tiếp trên đĩa lúc mở đợt 20:41Z — aggregate-237 KHÔNG đổi
  98.487 B / `53e243bd` cả lúc mở đợt và lúc kiểm lại 21:40:59Z).
- **Nội dung P2-liên-quan trong §14.2-237:** (b) "P2 tone 0/56 ĐẠT (chuỗi 0/56 0 → 1); vid 0/28 ĐẠT
  (max 0,061189 dB)"; (j) "giới hạn đứng volkey (MỚI): ≤0,30 dB ngoài cửa sổ đầu"; (n) "(A) GIỮ làm lệ đứng";
  (q) "**Chuỗi khớp: parent-236 = 11, T10-237 = 12, parent-237 = 13**" —
  P2 neo theo chuỗi này: **T10-240 = 14, parent-240 = 15** (parent/T10 phán); (m) số đếm đợt 237 =
  13/251/251/249; chờ push 204–237 = 440/2.296/2.218/2.189. **KHÔNG PUSH.**
- **Boot: #191 btime 1796502339 = 20:25:39Z** (boot_id `360415f3-bbac-4cfc-bccf-27a701b07ad0`,
  khớp brief; P2 xác minh trực tiếp /proc/stat + /proc/sys/kernel/random/boot_id lúc mở đợt 20:41Z).
  **REBOOT GIỮA ĐỢT (F-240-P2-2, xem §6.20/§7): #191 → #192, btime mới 1796506473 = 21:34:33Z**
  (boot_id mới `1dfd773f-9817-4575-93ec-6f84d5c759b1`, uptime 163 s lúc 21:37:17Z — KHÔNG lên kế hoạch,
  lần thứ 11 liên tiếp; #191 sống 4.134 s — điều phối kiểm trực tiếp) — reboot xảy ra
  giữa lúc render rvk240 xong (21:33:50Z) và lúc kfvol-xcheck lần 1 chạy (21:35:51Z); 5 lần nặng chính +
  volkey lần 2/3 + render rvk240 chạy trên #191, kfvol-xcheck + unit/tsc/vite chạy trên #192.
  **Ranh giới đo live: mọi số đo trên #191 DỪNG theo reboot 21:34:33Z — không có lần đo nào chạy
  xuyên qua reboot; mọi số đo sau thời điểm đó (kfvol-xcheck lần 1/2, render kfvol237, unit, tsc,
  vite) đều trên #192.**
  POSTBOOT #191 thuộc T56-240; survey #191/#192 → T01-240.
- **GAP ĐỔI trong lúc P2 làm việc (P2 chỉ ghi nhận, KHÔNG phán):** lúc P2 mở đợt (~20:41Z),
  GAP trên đĩa là **1.692.759 B / `dec055a5`** (khớp nền brief); lúc P2 kiểm lại 21:40:59Z, GAP là
  **1.707.830 B / `74420718`** (+15.071 B — khớp T01-240 append trong đợt; P2 không đọc
  nội dung append, chỉ ghi trạng thái đĩa). **Ảnh hưởng tới đo P2: KHÔNG** — số đo
  tone/vid/volkey/đồng hồ của P2 độc lập với nội dung GAP.
- **P1-240 trong lúc P2 làm việc:** P1-240 đang làm việc (duck240/flat240/nested240 spec + render240-duck-results.json
  trong round240-p1 lúc 20:51Z); tới lúc P2 kiểm 21:40:59Z, P1-240 CHƯA có case volume keyframe nào và chưa có
  LIMITS — nên đối chiếu case B của P2 dùng case kfvol237 của P1-237 theo đúng brief (xem §3.10).
  P1-240 chưa sửa code repo nào tới lúc P2 kiểm 21:40:22Z (audio.ts/render.js giữ nguyên md5 — xem §5).

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 237, đổi tên 237→240; logic đo KHÔNG đổi —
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

- **Media thật:** bản sao byte-identical sang `round240-p2/media/` (md5 khớp từng
  file với 237 — xem §8): `tone-stereo.wav` (4 s, CHỈ cho render đối chiếu);
  `tone-stereo-214.mp3` (4 s, giữ lại đối chiếu); `vid-audio.mp4` (gốc 4 s — CHỈ
  dùng cho render đối chiếu); `black.mp4`; `vid-audio-8s.mp4` (8,000 s, 204.136 B,
  md5 `7a880825` — media vid cho preview, dùng tiếp); `tone-stereo-8s.wav`
  (8,000 s, 1.536.044 B, md5 `71809604`) + `tone-stereo-8s.mp3` (8,000 s,
  68.181 B, md5 `b9b63282`) — media tone 8 s từ đợt 221 (F-221-P2-1, dùng tiếp).
  Thêm `black-8s.mp4` (copy từ round237-p1/media, md5 `b0a64dcf` — CHỈ cho render case B).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.8):
  stereo wav/mp3 8 s −27,09/−27,09 dBFS; vid 8 s −27,11/−27,10 dBFS — giống hệt
  nhau cả bốn lần chạy (a, b, c, d).
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 6 spec r240-* (stereo ×5 + vid inherit −0,5 — GIỮ NGUYÊN
  spec 237, dùng tone-stereo.wav 4 s gốc + vid-audio.mp4 4 s gốc; render là chuẩn
  MỨC, không phụ thuộc độ dài media — input RMS 8 s = 4 s = −27,09 dBFS nên chuẩn
  render không đổi); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc). Kết quả
  đầy đủ trong render240-results.json. Phân tích so vid preview với bản đồ
  render tone theo pan (như 218–240 — cùng gain pan, cùng mức input).
- **Phân tích:** analyze240.py đọc số render TRỰC TIẾP từ render240-results.json
  (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3); max CHÍNH XÁC
  (6 chữ số thập phân) kiểm riêng bằng max240.py (không chỉ số làm tròn
  3 chữ số của analyze — bài học F-219-P2-2); max240.py còn đếm loop-wrap
  (ct giảm đột ngột >0,5 s) từng case + đếm ô vượt ngưỡng từng loại + đếm ô vượt
  GỒM cửa sổ đầu (đối chiếu — verdict đợt này LOẠI cửa sổ đầu, xem §3.5).
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); **vid cửa dài: 0,6 s cuối
  mỗi hold 1,0 s** (single-playthrough, loop=false — media 8 s, đo 5,0 s).
  Tone 8 s đo steps 6,0 s / sweep 7,3 s < 8,0 s nên KHÔNG BAO GIỜ chạm seam
  (loop=true vẫn giữ như 237 — file không bao giờ chạy tới cuối).
- **Quy ước đếm ô (kế thừa 218–240, GHI RÕ để T10 kiểm lại):** tone: 56 ô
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
  cùng phiên trình duyệt/engine đã ấm. Script: khối (0w) trong pan240.mjs
  VÔ ĐIỀU KIỆN; `out.warmup = {ran: true, frames, totalMs}` ghi lại từng pass
  để kiểm chứng.
- **Kỷ luật cờ DECODE + luật W1/DECODE hợp nhất (T2-226 §7, hiệu lực từ đợt 227):
  chỉ chạy việc nặng / ghi file khi cờ DECODE vắng 2 lần kiểm liên tiếp.**
  Mỗi lần chạy nặng/ghi: gate240.sh → sleep 10–15 s → gate240.sh lần 2 → mới chạy;
  đồng thời watcher poll cờ 2 s/lần suốt lúc chạy + kiểm gate ngay sau khi chạy
  xong. Watcher ghi flagwatch log ra `/tmp/round240-p2/` (không ghi vào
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
  `sh gate240.sh && cat >> LIMITS <<'EOF' ... EOF || exit 1` — gate và ghi nằm
  trong cùng một tiến trình shell, cách nhau mili-giây; sau mỗi lần ghi kiểm lại gate ngay
  trong cùng lệnh. **BÀI HỌC MỚI F-234-P2-1:** không lệnh ghi nào chạy khi lần kiểm gate
  gần nhất đã quá 60 s mà chưa kiểm lại — tuân thủ đầy đủ đợt này (mọi lệnh ghi/nặng đều kiểm gate trong cùng lệnh + 1 lượt riêng ngay trước).
  Đợt này 25+ nhóm kiểm gate (xem §7); **2 lần gate BÁO ĐỎ đợt này — CẢ 2 ĐỀU CHẶN ĐÚNG (xem §7)**;
  5/5 lần nặng chính + volkey lần 2/3 + render + kfvol-xcheck lần 2 CÓ WATCHER không chồng lấn cờ DECODE/W1
  (render, pan a, pan b, pan c, pan d, volkey lần 2, volkey lần 3, render rvk240, kfvol-xcheck lần 2,
  render kfvol — log /tmp trống/không có);
  volkey attempt 1 CÓ flagwatch log (chồng lấn DECODE — xem §3.9/F-240-P2-1);
  kfvol-xcheck lần 1 KHÔNG CÓ watcher (reboot xóa /tmp — xem §3.10/F-240-P2-2);
  analyze/max/warmup + unit/tsc/vite chạy double-gate KHÔNG watcher (việc nhẹ).
- **VIẾT LIMITS ĐỢT NÀY: KHÔNG dùng script write-limits** (bài học F-233-P2-2 —
  file script có mtime riêng có thể rơi vào cửa). LIMITS viết trực tiếp bằng
  lệnh exec heredoc có gate gắn abort thành nhiều lần ghi nhỏ (<10 KB/lần);
  gate sạch ngay trước mỗi lần ghi (trong cùng lệnh) + kiểm lại gate ngay sau
  mỗi lần ghi; mtime từng lần ghi đối chiếu với các cửa đã biết ở §7/§8.
- **Phương pháp volume keyframe case A (§3.9, CÙNG case P2-237):**
  keyframes `{t:0,v:1},{t:2,v:0,25},{t:4,v:1},{t:6,v:0,5},{t:8,v:0,5}` easing linear.
  Preview: gain tính bằng hàm THẬT `computeClipGain` (audioEngine.ts — cùng hàm
  preview.tsx:5606 dùng) qua script volkey240-gains.ts (node --experimental-strip-types),
  lấy mẫu mỗi 0,01 s thành bảng volkey240-gains.json (điểm kiểm tay: t=1 → 0,625; t=2 → 0,25;
  t=3 → 0,625; t=4 → 1; t=5 → 0,75; t=6 → 0,5 — KHỚP tay); trong trang, mỗi frame rAF tra
  gain theo ct (nội suy tuyến tính giữa 2 mẫu 10 ms — chính xác với hàm tuyến tính từng đoạn)
  rồi `eng.update([{el, gain, pan: 0}])` y như preview; đo RMS analyser theo window ct 1 s
  (8 window). Render: spec rvk240 (video black 8 s = 2 clip 4 s nối nhau + audio
  tone-stereo-8s.wav 8 s, cùng keyframes) qua render.js THẬT (audiomix.js
  buildVolumeInterpExpr — `t` là thời gian clip-local sau atrim+asetpts, khớp elapsed
  preview); đo RMS/window 1 s bằng measure213.py. So từng window L/R. Cửa sổ đầu [0,1)
  báo riêng (ramp khởi động — theo nguyên tắc (k)-229 thì loại khỏi verdict; xem §3.9).
  Window [7,8) preview: element ended ở ct=7,98 (xem §3.9) — chỉ tính mẫu có tín hiệu
  (L>1e-4), loại mẫu im sau ended. **Đợt này volkey case A đo 2 lần hợp lệ (lần 2 + lần 3)
  sau khi lần 1 VOID — xem §3.9.** volkey240-analyze.py đã SỬA lỗi đếm ô vượt 0,12 dB của
  đợt 237 (biểu thức đếm cũ luôn in 8 — xem §3.9/§8) + nhận tên file preview qua argv.
- **Phương pháp volume keyframe case B (§3.10, case kfvol237 của P1 — KHÔNG GỘP với case A):**
  P2 chạy lại ĐỘC LẬP case của P1 bằng script kfvol240-xcheck.mjs (adapt từ kfvol237.mjs của P1,
  chỉ đổi đường dẫn WDIR/output/marker sang 240 + bỏ 3 case meter — meter là phạm vi P1, không
  thuộc brief P2): keyframes 10 điểm (plateau 1,0/0,25/1,0/0,5/1,0) × track volume 1,5; đo RMS
  theo ct trong 5 cửa sổ plateau W1–W5 + 1 cửa sổ ramp R1 (chẩn đoán); preview RMS gộp =
  sqrt(mean(frameRMS²)) trên frame có ct trong cửa sổ — Y HỆT phương pháp analyze237.py của P1.
  Render: P2 render LẠI spec kfvol237 gốc (KHÔNG sửa spec) qua render.js THẬT → out/kfvol237.wav
  (byte-identical với wav render của P1-237 — xem §3.10); đo RMS cửa sổ chính xác bằng
  rms237.py của P1 (chỉ gọi đọc) qua kfvol240-xcheck-analyze.py (adapt phần parity+ramp của
  analyze237.py). P2 chạy case B 2 lần (lần 1 mất bằng chứng watcher do reboot — xem §3.10/F-240-P2-2;
  lần 2 có watcher đầy đủ, là lần chính).
- Script: `pan240.mjs` (+ khối warm-up chuẩn (0w) vô điều kiện), `render240.mjs`, `analyze240.py`, `max240.py`, `warmup240.py`, `volkey240.mjs` (+ `volkey240-gains.ts`/`volkey240-gains.json` + `volkey240-analyze.py`), `render240-vk.mjs`, `kfvol240-xcheck.mjs` (+ `kfvol240-xcheck-analyze.py` + `render240-kfvol-xcheck.mjs`), `gate240.sh` (kiểm 7 đường marker: 3 W1-ACTIVE + 4
  DECODE-MEASURING — repo + hidden + round240-t4 + repo-1/hidden_files),
  `watch-flag240.sh` (poll cờ 2 s/lần; kiểm 17 đường — siêu tập gồm round225–234-t4
  + round240-t4 W1 + 4 DECODE), `run-heavy240.sh` (chạy việc nặng + watcher theo PID, không bao giờ
  pkill -f — bài học F-224-P2-1) — xem §8.

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone 8 s — lần a (359/358 mẫu, #191, 20:42:16–20:43:07Z):** input −27,09 dBFS/kênh.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | prev mp3 L/R (dBFS) | Δprev−ren (mp3) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,09 / câm | **+0,019** / — | −27,09 / câm | **+0,021** / — |
| −0,5 | −27,78 / −35,44 | +0,043 / +0,043 | −27,78 / −35,43 | +0,045 / +0,045 |
| 0 | −27,09 / −27,09 | +0,017 / +0,032 | −27,09 / −27,09 | +0,019 / +0,034 |
| +0,5 | −35,44 / −27,78 | +0,039 / −0,002 | −35,44 / −27,78 | +0,040 / −0,002 |
| +1 | câm / −27,09 | — / +0,024 | câm / −27,09 | — / +0,026 |

→ Ngoài cửa sổ đầu: |Δ| ≤ **0,045 dB** (chính xác 0,045116 — ô mp3 pan −0,5 R).
**0/14 ô vượt 0,049 dB (lần a).** Δprev−lý thuyết ≤ 0,003 dB. Cửa sổ đầu
wav +0,019350 dB, mp3 +0,021298 dB (SẠCH — xem §3.4).

**Stereo tone 8 s — lần b (327/355 mẫu, #191, 20:43:17–20:44:05Z):** |Δprev−ren| ≤ **0,045 dB**
(chính xác 0,045382 — ô mp3 pan −0,5 R; wav −1: +0,019 — sạch; −0,5: +0,044/+0,041;
0: +0,016/+0,035; +0,5: +0,037/−0,004; +1: R +0,025; mp3 −1: +0,022 — sạch; mp3
−0,5 L +0,044/R +0,045; 0: +0,019/+0,033; +0,5: +0,042/−0,003; +1: R +0,026).
Δprev−lý thuyết ≤ 0,004 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).
**0/14 ô vượt 0,049 dB (lần b).**

**Stereo tone 8 s — lần c (357/318 mẫu, #191, 20:44:09–20:44:56Z):** |Δprev−ren| ≤ **0,045 dB**
(chính xác 0,044568 — ô mp3 pan −0,5 L; wav −1: +0,019 — sạch; −0,5:
+0,043/+0,043; 0: +0,017/+0,037; +0,5: +0,040/−0,001; +1: R +0,025; mp3 −1: +0,022
— sạch; mp3 −0,5 L +0,045/R +0,044; 0: +0,019/+0,040; +0,5: +0,040/−0,003; +1: R
+0,022). Δprev−lý thuyết ≤ 0,006 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).
**0/14 ô vượt 0,049 dB (lần c).**

**Stereo tone 8 s — lần d (203/235 mẫu, #191, 20:45:02–20:45:54Z — LẦN CHẬM NHẤT, xem §4):** |Δprev−ren| ≤ **0,049 dB**
(chính xác 0,048686 — ô mp3 pan −0,5 L; wav −1: +0,023 — sạch; −0,5:
+0,045/+0,047; 0: +0,014/+0,033; +0,5: +0,039/−0,003; +1: R +0,026; mp3 −1: +0,023
— sạch; mp3 −0,5 L **+0,049**/R +0,044; 0: +0,018/+0,035; +0,5: +0,042/−0,001; +1: R
+0,027). Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).
**0/14 ô vượt 0,049 dB (lần d — ô max 0,048686 dB, CÒN TRONG giới hạn với biên +0,000314 dB).**
Lần d là lần chạy SẠCH với 5 lần nặng chính (gate sạch trước/sau, không flagwatch log, 0 chồng lấn)
nhưng đồng hồ chậm sâu nhất đợt (0,57–0,67× — xem §4); số đo vẫn HỢP LỆ (RMS lấy trên cửa sổ
steady-state ở mỗi hold; ô max là ô đơn do nhiễu + mẫu ít — n=18–28 mỗi hold thay vì 35–36).

→ **Ngoài cửa sổ đầu: 56 ô stereo, max toàn đợt CHÍNH XÁC 0,048686 dB**
(lần d, ô mp3 pan −0,5 L). **0/56 ô vượt 0,049 dB — CHUỖI 0/56 1 → 2 (đợt sạch thứ 2
liên tiếp).** Tính cả cửa sổ đầu: 0/64 ô vượt (cùng max —
cửa sổ đầu tone SẠCH cả 4 pass, max 0,022961 dB). Top 5 ô |Δ|: d mp3 −0,5 L +0,048686; d wav −0,5 R
+0,046629; b mp3 −0,5 R +0,045382; a mp3 −0,5 R +0,045116; d wav −0,5 L +0,044640. Ô wav/mp3 pan −0,5 L/R vẫn là max 4/4 lần (0,045–0,049 dB đợt này;
32 lần 218–240: 0,041–0,052 dB) — dao động ngẫu nhiên, không lệch hệ thống.
**Biên đợt này +0,000314 dB (DƯƠNG nhưng SÁT — lần thứ 4 liên tiếp max đợt nằm trong
0,002 dB quanh giới hạn: 235 vượt 0,001857 dB; 236 vượt 0,000112 dB; 237 đạt với biên
0,000229 dB; 240 đạt với biên 0,000314 dB); xem §6.1 (đề xuất F-218-P2-2 nới lên ≤0,06 dB vẫn mở, parent phán — đợt này là
bằng chứng trực tiếp thứ tư cho đề xuất đó: giới hạn 0,049 dB nằm TRONG dải nhiễu lịch sử
0,041–0,052 dB của chính ô −0,5).** P2 KHÔNG tự chạy lại lần d để thay số (chạy lại một
lần sạch chỉ vì 1 ô sát giới hạn là cherry-picking — tiền lệ 229–237 giữ nguyên số lần chậm; lần này
lần SẠCH cũng giữ nguyên để parent phán).

### 3.2. Video thật vid-audio-8s.mp4, cửa dài (single-playthrough, loop=false, hold 1,0 s, lấy 0,6 s cuối) — giới hạn đứng ≤0,12 dB

| pan | lần a prev L/R | lần a Δprev−ren L/R | lần b prev L/R | lần b Δprev−ren L/R | lần c prev L/R | lần c Δprev−ren L/R | lần d prev L/R | lần d Δprev−ren L/R |
|---|---|---|---|---|---|---|---|---|
| −1 | −27,12 / câm | **−0,010** | −27,08 / −119,54 | **+0,030** | −27,08 / −105,66 | **+0,030** | −27,11 / −91,81 | **+0,004** |
| −0,5 | −27,80 / −35,47 | +0,022 / +0,015 | −27,81 / −35,44 | +0,013 / +0,044 | −27,84 / −35,49 | −0,015 / −0,009 | −27,87 / −35,52 | −0,048 / −0,037 |
| 0 | −27,13 / −27,10 | −0,025 / +0,028 | −27,15 / −27,09 | −0,044 / +0,031 | −27,10 / −27,12 | +0,011 / +0,006 | −27,10 / −27,12 | +0,005 / +0,006 |
| +0,5 | −35,44 / −27,77 | +0,031 / +0,003 | −35,44 / −27,79 | +0,040 / −0,016 | −35,44 / −27,78 | +0,038 / +0,001 | −35,50 / −27,77 | −0,029 / +0,007 |
| +1 | câm / −27,09 | — / +0,028 | câm / −27,07 | — / +0,046 | câm / −27,09 | — / +0,026 | câm / −27,13 | — / −0,007 |

→ Ngoài cửa sổ đầu, trên 20 ô bước-pan (28 ô kênh): |Δ| max **0,048 dB** (chính xác
0,047530 — lần d pan −0,5 L); 20/20 ô bước-pan ≤0,048 dB ngoài cửa sổ đầu
(16/16 ô ngoài cửa sổ đầu). **≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,072 dB
(RỘNG HƠN đợt 237: 0,059 dB).** KHÔNG còn ô vô hiệu nào.
**Tính cả cửa sổ đầu (đối chiếu): max toàn đợt 0,047530 dB — 0/32 ô kênh vượt
0,12 dB; 0/20 ô bước-pan vượt.** Top 5 ô kênh (gồm cửa sổ đầu): d −0,5 L −0,047530; b +1,0 R
+0,046158; b −0,5 R +0,043823; b +0,0 L −0,043519; b +0,5 L +0,039869. Top 5 ô kênh NGOÀI cửa sổ
đầu: d −0,5 L −0,047530; b +1,0 R +0,046158; b −0,5 R +0,043823; b +0,0 L −0,043519; b +0,5 L
+0,039869 (cùng tập — cửa sổ đầu vid max chỉ 0,030486 dB, không lọt top 5).
- Vid đợt này ÊM HƠN 237 (0,061 → **0,048 dB**) — **đà 0,042 → 0,059 → 0,079 → 0,061 → 0,048 dB**;
  ngưỡng xem lại 0,10 dB theo (b)-233 CHƯA bị chạm (và nay xa hơn) — không cần xem lại nguyên nhân đợt này (xem §6.2).
  Lần d vid max 0,047530 dB đi cùng đồng hồ vid 0,66× (lần chậm nhất — khớp tương quan đồng hồ chậm ↔ sai số lớn ở vid đợt này,
  khác 237: lần b vid 0,88× có max lớn nhất đợt — tương quan đổi chiều qua các đợt; xem §4). Lệch vid so với lý thuyết (ngoài cửa sổ đầu):
  −0,092..+0,020 dB (lớn nhất lần d pan −0,5 L/R −0,092/−0,082 — lần d mẫu ít,
  n=18–30 mỗi hold thay vì 35–36, nên RMS ồn hơn) — dấu đổi chiều qua các lần và các ô ở
  a/b/c, không phải lệch hệ thống.
- Lưu ý về ct (vị trí media): lần a vid ct cuối cửa sổ pan +1 là 4,98 s; các lần
  b/c/d là 4,76/3,67/3,28 s (xem F-227-P2-2). F-218-P2-1 vẫn sửa đúng
  (media vid 8 s không chạm cuối — ct-max mọi lần đều < 8,0 s; lần d ct-max 3,28 s còn
  cách xa cuối file).

### 3.3. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav 8 s, 7,3 s)

- **Lần a (434 mẫu) / b (430 mẫu) / c (315 mẫu) / d (283 mẫu): Dropout THỰC: 0**
  cả bốn lần (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound; first sound
  wall 104 / 32 / 28 / 195 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0; số thô
  (đếm cả cửa sổ đầu) cho 1/0/0/1.
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả bốn lần:
  lần a: −1 → +31,58 dB; −0,5 → +7,71 dB; 0 → −0,07 dB; +0,5 → −7,64 dB;
  +1 → −28,27 dB. Lần b: −1 → +30,72 dB; −0,5 → +7,62 dB; 0 → +0,03 dB;
  +0,5 → −7,66 dB; +1 → −28,54 dB. Lần c: −1 → +28,09 dB;
  −0,5 → +7,70 dB; 0 → −0,28 dB; +0,5 → −7,63 dB; +1 → −25,22 dB.
  Lần d: −1 → +29,42 dB; −0,5 → +7,52 dB; 0 → −0,14 dB;
  +0,5 → −7,65 dB; +1 → −24,73 dB.
  Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±24–32 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214–240; lần d +1 chỉ −24,73 dB
  vì n=6 mẫu trong bin cuối — mẫu ít do đồng hồ chậm.)

### 3.4. Cửa sổ đầu + F-220-P2-2 ĐÃ ĐÓNG (4/4 PASS SẠCH — RAMP KHÔNG TÁI DIỄN, ĐỢT SẠCH THỨ 9 LIÊN TIẾP)

**Cửa sổ đầu (pan −1) — CHÍNH XÁC 6 chữ số:**

| ô cửa sổ đầu | lần a | lần b | lần c | lần d | 227a (lạnh, đối chứng) | 227w (ấm, thí nghiệm) |
|---|---|---|---|---|---|---|
| tone wav −1 L | +0,019350 (sạch) | +0,019119 (sạch) | +0,019353 (sạch) | +0,022707 (sạch) | +0,019540 | +0,018173 |
| tone mp3 −1 L | +0,021298 (sạch) | +0,022442 (sạch) | +0,022114 (sạch) | +0,022961 (sạch) | +0,022055 | +0,020467 |
| vid −1 L | **−0,010232 (sạch)** | **+0,030486 (sạch)** | **+0,029947 (sạch)** | **+0,004294 (sạch)** | **−0,211298 (LỆCH LỚN)** | **−0,017829 (sạch)** |

- **F-220-P2-2 — ĐÃ ĐÓNG theo quyết parent (k)-231 thật.** Đợt này là đợt
  sạch thứ 9 liên tiếp cho cửa sổ đầu (230, 231, 232, 233, 234, 235, 236, 237, 240 — 4/4 pass ấm sạch mỗi đợt;
  vid −0,010/+0,030/+0,030/+0,004 dB; max 0,030486 dB — xa giới hạn vid 0,12 dB).
  **Bằng chứng cộng dồn:** 44/45 pass ấm liên tiếp có cửa sổ đầu vid sạch (227w
  −0,018; 228 a–d; 229 b–d; 230 a–d; 231 a–d; 232 a–d; 233 a–d; 234 a–d; 235 a–d; 236 a–d; 237 a–d; 240 a–d — dải −0,072..+0,033 dB);
  1/45 vượt giới hạn vid 0,12 dB (229a −0,203458 dB); 0/45 vượt cả ngưỡng tone
  0,049 dB. P2 KHÔNG còn watch F-220-P2-2 từ đợt 232 — chỉ báo cửa sổ đầu như một
  phần của số đo chuẩn.
- **Cơ chế ramp (đối chứng):** hồ sơ leo mức 12 mẫu đầu case vid lần a đợt 240:
  1 mẫu đầu câm (t=0,01 s, ct=0,00) → −49,31 → −40,80 → −35,85 → −34,72 →
  −32,43 → −30,72 → −30,11 → −29,02 → −28,46 → −28,25 → −27,99 (t=0,19 s,
  ct=0,18 s) — leo NHANH, kết thúc trước cửa sổ đo [0,4, 1,0] s; đối chứng 227a lạnh:
  2 mẫu đầu câm tới t=0,19 s, còn ở −28,47 dB ở t=0,41 s (ct=0,15 s — đuôi leo lọt cửa
  sổ đo). Warm-up dời đợt leo về trước cửa sổ đo ở 44/45 pass ấm liên tiếp.

### 3.5. Loại trừ cửa sổ đầu khỏi max verdict — ÁP DỤNG TỪ 230 (quyết (k)-229)

**Số liệu (tính bằng max240.py, cùng phương pháp, 6 chữ số):**

| chỉ số | NGOÀI cửa sổ đầu (verdict 240) | GỒM cửa sổ đầu (đối chiếu) | chênh |
|---|---|---|---|
| tone max toàn đợt | 0,048686 dB (d, mp3 −0,5 L) | 0,048686 dB (d, mp3 −0,5 L) | 0 |
| tone ô vượt 0,049 dB | **0/56** | **0/64** | 0 |
| vid max toàn đợt | 0,047530 dB (d, −0,5 L) | 0,047530 dB (d, −0,5 L) | 0 |
| vid ô vượt 0,12 dB | 0/28 kênh; 0/16 bước-pan | **0/32 kênh; 0/20 bước-pan** | 0 |

- **Hệ quả trực tiếp:** dưới loại trừ (k)-229, tone đợt 240 ĐẠT (0/56 ô vượt);
  vid ĐẠT (0/28, max 0,047530 dB). Dưới cách tính (ii) cũ, cả hai cũng cho CÙNG verdict
  tone (0/64) và vid (0/32). **Verdict P2 đợt này đứng trên loại trừ — ĐẠT
  (xem đầu file).** Như 237: ô max nằm NGOÀI cửa sổ đầu nên loại trừ không đổi verdict —
  đúng như thiết kế của quy tắc: loại trừ chỉ bảo vệ khỏi artefact ramp cửa sổ đầu, không che nhiễu ở các
  hold sau.

### 3.6. Render đối chiếu (render.js thật, đo bằng measure213.py) — 6/6 OK (#191)

- r240-pm1 (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r240-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-237 từng số (≤ 0,01 dB mọi case chung)** (6 spec — render không đổi
  từ đợt 213 về MỨC; render.js md5 KHÔNG ĐỔI trong đợt — xem §5). Bỏ 10 spec mono (dừng theo dõi mono).
- **Đối chiếu chéo P1-240:** P1-240 đang làm việc trong lúc P2 đo (duck240/flat240/nested240, xem §1);
  P1 chưa sửa code repo nào tới lúc P2 kiểm 21:40:22Z (audio.ts/render.js giữ nguyên md5 — xem §5);
  P2 không dùng file của luồng khác làm nguồn quyết. T10 đối chiếu khi đủ cờ.

### 3.7. UI hồi quy (pan240a/b/c/d, Chromium thật, vite preview 5193) — PASS 5/5 ×4 lần

1. Bundle đã build: 0 lần `createStereoPanner` (cả bốn lần chạy; md5 đầy đủ
   `53f34cc505acf1661a8f1cb7fb64d15f`, xem §4/F-216-P2-5 — bundle tại lúc đo;
   dist rebuild sau đó byte-identical, xem §5).
2. MixerPanel hiện (không chọn clip).
3. UI kéo Pan track Video 1 = 0,5 trong store (hook=0,5).
4. Nhãn hàng pan đổi R50 (store → UI).
5. UI kéo Pan track về 0 (trả lại trạng thái, hook=0).

### 3.8. Input RMS thật (decodeAudioData, cả bốn lần chạy — giống hệt nhau)

- stereo-wav 8 s: ch=2, dur=8,00 s, L=R=0,0442 (−27,09 dBFS).
- stereo-mp3 8 s: ch=2, dur=8,00 s, L=0,0442 (−27,09 dBFS), R=0,0442 (−27,09 dBFS).
- vid-mp4 (8 s): ch=2, dur=8,00 s, L=0,0441 (−27,11 dBFS), R=0,0442 (−27,10 dBFS).

### 3.9. Volume keyframe parity preview↔render — case A (CÙNG case P2-237, đo 2 lần hợp lệ; verdict theo giới hạn đứng ≤0,30 dB)

**Bối cảnh + provenance case:** brief P2-240 yêu cầu "đo lại CÙNG case P2-237 (2 lần, §3.9 P2-237)".
Case A = case P2-237 tự thiết kế (P1-237 khi đó chưa có case volume keyframe): media
tone-stereo-8s.wav (input −27,09 dBFS); keyframes (linear): t=0 v=1; t=2 v=0,25; t=4 v=1;
t=6 v=0,5; t=8 v=0,5; pan = 0 cả hai phía. Preview: gain từ hàm THẬT `computeClipGain`
(volkey240-gains.ts → bảng 0,01 s; điểm kiểm tay KHỚP: t=1 → 0,625; t=2 → 0,25; t=3 → 0,625;
t=4 → 1; t=5 → 0,75; t=6 → 0,5). Render: spec rvk240 qua render.js THẬT (audiomix.js
buildVolumeInterpExpr, `t` clip-local sau atrim+asetpts — khớp elapsed preview). Render rvk240
KHỚP rvk237 từng window (≤0,01 dB — render xác định, không đổi).

**Attempt 1 — VOID (F-240-P2-1, tự báo — xem §6.19/§7):** chạy 20:47:56–20:49:47Z, 4.054 mẫu,
firstSound 77,5 ms, ctMax=7,98 s — dữ liệu kỹ thuật TRÔNG hợp lệ, NHƯNG **chồng lấn cửa DECODE #1
20:48:22–20:51:32Z** (flagwatch-volkey-a1.log: cờ mở 20:48:23Z, liên tục tới 20:49:46Z — run bắt đầu
với gate sạch 20:47:55Z, cờ mở 27 s sau đó). Theo luật đứng (attempt chồng cửa DECODE thì VOID),
attempt 1 đã lưu nguyên làm bằng chứng (`volkey240-preview-ATTEMPT1-VOID.json`,
414.641 B) và KHÔNG dùng số nào của nó cho verdict (số của nó, chỉ để đối chiếu: max ngoài cửa sổ đầu
0,164 dB — xem volkey240-analyze-ATTEMPT1-VOID.txt). Khác F-237-P2-1: lần này script ĐÃ có
crossOrigin (không còn lỗi im lặng) — chỉ còn chồng lấn DECODE là nguyên nhân VOID.

**Attempt 2 — HỢP LỆ, lần 1 (chạy 21:29:17–21:31:21Z, gate sạch trước/sau, 0 cờ):** 4.728 mẫu,
firstSound 91,5 ms, ctMax=7,98 s. Đồng hồ volkey: ct 7,0 s tại wall 8,47 s ≈ 0,83×.

| window ct | nPrev | prev L/R (dBFS) | ren L/R (dBFS) | Δprev−ren L/R (dB) | lý thuyết (dBFS) |
|---|---|---|---|---|---|
| [0,1) | 67 | −29,443/−29,439 | −28,67/−28,66 | **−0,770/−0,776** | −28,80 |
| [1,2) | 65 | −33,510/−33,514 | −33,73/−33,60 | **+0,225/+0,083** | −33,98 |
| [2,3) | 55 | −34,357/−34,359 | −34,30/−34,31 | −0,055/−0,049 | −34,05 |
| [3,4) | 60 | −29,104/−29,103 | −28,99/−29,00 | −0,113/−0,104 | −28,84 |
| [4,5) | 60 | −28,070/−28,070 | −28,14/−28,13 | +0,073/+0,059 | −28,21 |
| [5,6) | 61 | −30,912/−30,912 | −30,97/−30,97 | +0,055/+0,057 | −31,10 |
| [6,7) | 62 | −33,103/−33,102 | −33,12/−33,12 | +0,018/+0,019 | −33,11 |
| [7,8) | 68* | −33,182/−33,184 | −33,12/−33,12 | −0,059/−0,060 | −33,11 |

\* window [7,8): chỉ 68 mẫu có tín hiệu (ct 7,00–7,98); mẫu im sau ended đã loại.
→ **Ngoài cửa sổ đầu (window [1,8), 14 ô kênh): max |Δ| CHÍNH XÁC 0,225 dB
(window [1,2) L). 1/14 ô vượt 0,12 dB nếu lấy tham chiếu vid.** Gồm cửa sổ đầu
(16 ô): max 0,776 dB (window [0,1) — ramp khởi động, theo nguyên tắc (k)-229 thì loại
khỏi verdict).

**Attempt 3 — HỢP LỆ, lần 2 (chạy 21:31:30–21:33:32Z, gate sạch trước/sau, 0 cờ):** 3.568 mẫu,
firstSound 91,2 ms, ctMax=7,98 s. Đồng hồ volkey: ct 7,0 s tại wall 9,99 s ≈ 0,70×.

| window ct | nPrev | prev L/R (dBFS) | ren L/R (dBFS) | Δprev−ren L/R (dB) | lý thuyết (dBFS) |
|---|---|---|---|---|---|
| [0,1) | 62 | −29,503/−29,501 | −28,67/−28,66 | **−0,830/−0,838** | −28,80 |
| [1,2) | 65 | −33,591/−33,590 | −33,73/−33,60 | **+0,143/+0,007** | −33,98 |
| [2,3) | 62 | −34,512/−34,516 | −34,30/−34,31 | **−0,210/−0,206** | −34,05 |
| [3,4) | 59 | −29,009/−29,007 | −28,99/−29,00 | −0,018/−0,008 | −28,84 |
| [4,5) | 54 | −28,085/−28,081 | −28,14/−28,13 | +0,058/+0,048 | −28,21 |
| [5,6) | 58 | −30,928/−30,931 | −30,97/−30,97 | +0,040/+0,038 | −31,10 |
| [6,7) | 60 | −33,104/−33,106 | −33,12/−33,12 | +0,017/+0,015 | −33,11 |
| [7,8) | 61* | −33,202/−33,201 | −33,12/−33,12 | −0,078/−0,077 | −33,11 |

\* window [7,8): chỉ 61 mẫu có tín hiệu (ct 7,00–7,98); mẫu im sau ended đã loại.
→ **Ngoài cửa sổ đầu (window [1,8), 14 ô kênh): max |Δ| CHÍNH XÁC 0,210 dB
(window [2,3) L). 3/14 ô vượt 0,12 dB nếu lấy tham chiếu vid ([1,2) L +0,143; [2,3) L/R
−0,210/−0,206).** Gồm cửa sổ đầu (16 ô): max 0,838 dB (window [0,1) — ramp khởi động, loại khỏi verdict).

→ **Verdict case A: ĐẠT — cả 2 lần hợp lệ đều ≤ giới hạn đứng 0,30 dB ngoài cửa sổ đầu
(max toàn case 0,225 dB, biên 0,075 dB; lần 3 biên 0,090 dB). So với 237 (1 lần, max 0,244 dB):
0,244 → 0,225 → 0,210 dB — ổn định trong dải 0,21–0,24 dB qua 3 lần đo (237 + 240×2).**
→ **Cơ chế lệch (khớp phân tích 237):** dấu Δ đổi chiều đúng theo chiều dốc gain —
window gain ĐANG GIẢM ([1,2): +0,225/+0,083 lần 2; +0,143/+0,007 lần 3) thì preview
CAO hơn render; window gain ĐANG TĂNG ([2,3): −0,055 lần 2, −0,210 lần 3; [3,4): −0,113/−0,018)
thì preview THẤP hơn render; window gain PHẲNG ([6,7): +0,018; [7,8): −0,059/−0,078) thì Δ ≈ 0.
Lần 3 ô max DỜI sang [2,3) (thay vì [1,2) như 237 + lần 2) — cùng cơ chế trễ gain, cửa sổ nào
dốc mạnh nhất + đồng hồ chậm nhất thì lệch lớn nhất (lần 3 đồng hồ volkey 0,70×, chậm hơn lần 2
0,83×). **Đây là lệch CÓ CƠ CHẾ, không phải nhiễu ngẫu nhiên — và đã ỔN ĐỊNH qua 3 lần đo.**
Nếu parent giữ tham chiếu vid 0,12 dB thì volkey case A KHÔNG ĐẠT (1/14 ô lần 2, 3/14 ô lần 3 vượt) —
nhưng giới hạn đứng đã là ≤0,30 dB theo (j)-237, P2 verdict theo giới hạn đứng đó.

### 3.10. Volume keyframe parity — case B (case kfvol237 của P1 — CHẠY LẠI ĐỘC LẬP, KHÔNG GỘP với case A)

**Bối cảnh + provenance case (HAI CASE KHÁC NHAU — KHÔNG GỘP SỐ):** case B = spec kfvol237 của
P1-237 (video black-8s.mp4 mute + audio tone-stereo-8s.wav, keyframes 10 điểm plateau
1,0/0,25/1,0/0,5/1,0 × track volume 1,5 — gain hiệu dụng 1,5/0,375/1,5/0,75/1,5). P1-237 đã đo
case này 3 lần (prefix: kẹp gain [0,1] → W1/W3/W5 lệch −3,52 dB; postfix: max 0,098 dB;
confirm: max 0,025 dB, verdict ĐẠT theo tiêu chí ≤0,049 dB của P1). P2-240 chạy lại ĐỘC LẬP case
này 2 lần trên build ybuJUXAO (build SAU khi P1 sửa bỏ kẹp gain — xem §5), render LẠI spec gốc
(không sửa) — render P2 byte-identical với render P1-237 (md5 `ded03b96` cả hai).
P1-240 đợt này CHƯA có case volume keyframe (xem §1) nên đối chiếu dùng case P1-237 theo brief.

**Lần 1 — chạy 21:35:51–21:36:23Z, gate sạch trước/sau, NHƯNG KHÔNG CÓ bằng chứng watcher
(F-240-P2-2):** 476 mẫu, endCt=7,94, 8,00 s wall. Reboot 21:34:33Z đã xóa /tmp/round240-p2 nên
watcher không có thư mục để ghi log (script watcher vẫn chạy nhưng `>>` vào file trong thư mục
không tồn tại thì thất bại im lặng). Gate trước 21:35:51Z + sau 21:36:23Z đều sạch, run chỉ 32 s —
không có bằng chứng chồng lấn, nhưng P2 KHÔNG lấy lần 1 làm lần chính; số lần 1 chỉ để đối chiếu
(max |Δ| 0,062 dB, W1 R −0,0618; W2–W5 khớp P1 trong 0,002 dB — xem kfvol240-xcheck-analyze-run1.txt).

**Lần 2 — HỢP LỆ, lần chính (chạy 21:37:29–21:37:56Z, gate sạch trước/sau, 0 cờ — /tmp đã tạo lại,
watcher đầy đủ, log /tmp trống):** 474 mẫu, endCt=7,91, 7,89 s wall (≈1,00× — xem §4).
Đồng hồ kfvol ≈1,00× (boot #192 mới reboot, chưa tải).

| cửa sổ | render L/R (dBFS) | preview L/R (dBFS) | Δprev−ren L/R (dB) — P2-240 lần 2 | P1-237 postfix | P1-237 confirm |
|---|---|---|---|---|---|
| W1 [0,2,0,8) | −23,597/−23,569 | −23,642/−23,643 (n=36) | **−0,045/−0,075** | −0,071/−0,098 | +0,025/−0,002 |
| W2 [1,7,2,3) | −35,636/−35,622 | −35,613/−35,611 (n=36) | +0,023/+0,011 | +0,024/+0,009 | +0,025/+0,011 |
| W3 [3,2,3,8) | −23,573/−23,573 | −23,571/−23,570 (n=36) | +0,002/+0,003 | +0,000/+0,001 | +0,000/+0,004 |
| W4 [4,7,5,3) | −29,597/−29,595 | −29,592/−29,591 (n=36) | +0,006/+0,005 | +0,006/+0,005 | +0,006/+0,004 |
| W5 [6,2,7,8) | −23,576/−23,573 | −23,571/−23,572 (n=96) | +0,005/+0,002 | +0,005/+0,003 | +0,004/+0,003 |
| R1 [1,15,1,35) chẩn đoán | −26,865/−26,664 | −26,367/−26,368 (n=12) | +0,498/+0,295 | +0,363/+0,163 | — |

→ **Đối chiếu: W2–W5 KHỚP số P1-237 trong 0,002 dB cả 2 lần P2 chạy lại (lần 1: W2 +0,024/+0,009;
W3 +0,002/+0,002; W4 +0,005/+0,005; W5 +0,004/+0,003) — case B ĐƯỢC XÁC NHẬN ĐỘC LẬP.
W1 biến thiên theo lần chạy (−0,098 postfix; +0,025 confirm; −0,062 lần 1; −0,075 lần 2) — dư
ramp khởi động, đúng như P1 đã ghi (W1 là cửa sổ đầu tiên sau t=0,2 s). Max |Δ| lần 2 = 0,075 dB
(W1 R); lần 1 = 0,062 dB. R1 chẩn đoán lần 2 (+0,498/+0,295) LỚN HƠN postfix (+0,363/+0,163) —
ramp lag biến thiên theo đồng hồ/nhịp update, KHÔNG vào verdict (đúng quy ước của P1).**
→ **P2 KHÔNG verdict case B theo giới hạn đứng ≤0,30 dB của case A** (hai case khác nhau về
keyframes/track volume/cửa sổ đo — brief yêu cầu KHÔNG GỘP SỐ; tiêu chí ≤0,049 dB là của P1-237
cho case này, parent/T10 phán). P2 chỉ báo: số P2 chạy lại KHỚP P1; nếu áp tiêu chí ≤0,049 dB của
P1 thì lần 2 của P2 KHÔNG ĐẠT ở W1 R (−0,075 dB) — cùng kết luận như postfix của P1.

## §4. Bài học phương pháp — F-227-P2-2 + kỷ luật gate F-227-P2-1 + đánh giá tách pha (A)

- **F-227-P2-2 — Đồng hồ media: CÓ CẢI THIỆN (pass a/b ĐẠT ≥0,90× lần đầu kể từ 235),
  NHƯNG CHƯA ĐỦ ĐỂ ĐÓNG — GIỮ MỞ.** Bằng chứng (ct-max / thời gian wall; tỉ lệ ≈ tốc độ đồng hồ):
  - tone steps (6,0 s wall): a 5,99/5,97 s (1,00/0,99×); b 5,59/5,88 s (0,93/0,98×);
    c 5,87/5,28 s (0,98/0,88×); d 3,43/4,03 s (0,57/0,67×).
  - sweep (7,3 s wall): a 7,21 s (0,99×); b 7,17 s (0,98×); c 4,87 s (0,67×); d 4,42 s (0,60×).
  - vid (5,0 s wall): a 4,98 s (1,00×); b 4,76 s (0,95×); c 3,67 s (0,73×); d 3,28 s (0,66×).
  - volkey case A: lần 2 ct 7,0 s tại wall 8,47 s (0,83×); lần 3 ct 7,0 s tại wall 9,99 s (0,70×).
  - kfvol case B (boot #192, sau reboot): lần 1 endCt 7,94/8,00 s wall (0,99×); lần 2 endCt 7,91/7,89 s (1,00×).
  - **Toàn đợt (lần sạch): 0,57–1,00×** (237: 0,47–0,88×; 236: 0,57–1,00×; 235: 0,86–0,99×; 234: 0,57–1,00×; 233: 0,55–1,00×; 232: 0,53–1,00×; 231: 0,57–0,82×; 230:
    0,54–1,00×; 229: 0,50–1,00×; 228: 0,55–0,99×; 227 chuẩn: 0,53–0,85×).
    **Đợt này 2/4 pass sạch đạt ≥0,90× mọi case (a, b) — LẦN ĐẦU TIÊN kể từ 235 mà pass a
    đạt ≥0,90× mọi case (a: 0,99–1,00×; b: 0,93–0,98×); pass c (0,67–0,98×) và d (0,57–0,67×)
    KHÔNG đạt.** Tiêu chí đóng (2 đợt liên tiếp cả 4 pass ≥0,90× mọi case) nay GẦN HƠN 237
    (0/4 pass đạt) nhưng vẫn CHƯA đạt: chuỗi 2-đợt-liên-tiếp CHƯA BAO GIỜ bắt đầu được (237: 0/4; 240: 2/4).
    Pass d chậm nhất (0,57–0,67×) dù gate sạch + KHÔNG cờ nào hiện trong lúc chạy (watcher log trống,
    gate trước/sau sạch, 0 chồng lấn DECODE — xem §4.3) — tải nền không xác định được luồng.
    Khung rAF tương quan chặt với ct-max:
    a 359/358/434/300 khung; b 327/355/430/288; c 357/318/315/213; d
    203/235/283/207 — lần nào ít khung thì ct-max thấp. Trong mỗi hold, ct tăng
    đơn điệu, không pause — media chạy đều chậm, không phải dừng hẳn.
  - **QUAN SÁT MỚI: đồng hồ NHANH ở đầu đợt, CHẬM DẦN qua các pass** (a 0,99–1,00× →
    b 0,93–0,98× → c 0,67–0,98× → d 0,57–0,67× — tải tăng dần trong lúc 4 pass chạy
    20:42:16–20:45:54Z; riêng pass c sweep/vid rơi mạnh trong khi tone steps vẫn 0,88–0,98×).
    Khác 237 (cả 4 pass đều chậm ngay từ a: 0,47–0,88×) — đợt này tải nền BẮT ĐẦU NHẸ rồi
    TĂNG DẦN trong khe (A); nguồn tải có thể là các luồng khác spawn/chạy nặng dần sau khi đợt mở
    (P1-240/T4/T8/P3 chuẩn bị đo) — P2 ghi nhận để T5/T10 đối chiếu lịch chạy của mọi luồng trong khung 20:42–20:46Z.
    **BẰNG CHỨNG BỔ SUNG CHO GIẢ THUYẾT TẢI NỀN: kfvol case B trên boot #192 MỚI REBOOT
    (21:37:29–21:37:56Z, chưa có tải tích lũy) chạy 1,00× — cùng máy, cùng trình duyệt, cùng engine,
    chỉ khác thời điểm (sau reboot, tải nền ≈ 0).** Đồng hồ chậm là hệ quả của tải hệ thống tích lũy
    trong lúc đo, không phải cold-start hay lỗi engine — cùng kết luận đợt 228–237, nay có thêm
    bằng chứng đối chứng sau reboot.
  - **Kết luận TRUNG THỰC:** warm-up khắc phục được phần chậm do cold-start, nhưng
    KHÔNG bảo vệ khỏi tải đồng thời trong lúc đo — pass c/d đợt này chậm mà không có cờ
    DECODE/W1 nào và không chồng lấn P3 (xem §4.3).
    Số đo vẫn HỢP LỆ (RMS lấy trên cửa sổ steady-state ở mỗi hold; tone 0/56 ô vượt là không có;
    vid max 0,048 dB, biên 0,072 dB). **KHÔNG chạy lại pass d** (mọi ô trong giới hạn;
    chạy lại chỉ để thay số thì là cherry-picking — xem §3.1).
    Hành động sang 241: tiếp tục theo dõi; **tiêu chí đóng đề xuất (parent phán):
    2 đợt liên tiếp mà cả 4 pass sạch đều ≥0,90× mọi case** — chưa đợt nào 227–240 đạt.
  - **Tương quan đồng hồ–sai số:** lần d (vid 0,66×) có tone max lớn nhất đợt
    (0,048686 dB) VÀ vid max lớn nhất đợt (0,047530 dB) — tương quan đồng hồ chậm ↔ sai số lớn
    ĐỔI CHIỀU LẠI so với 237 (237: lần b nhanh nhất có vid max lớn nhất) — tương quan không đơn điệu
    qua các đợt; số đo vẫn hợp lệ. Cơ chế ồn khi chậm: cửa sổ đo ct-based nhưng mẫu ít (vid lần d n=18–30/hold thay vì
    35–36) → RMS ước lượng ồn hơn → |Δ| lớn hơn; đồng thời Δprev-lý thuyết lần d vid −0,5
    đạt −0,092 dB (xem §3.2) — lệch khỏi mô hình lý thuyết, không chỉ nhiễu analyser.

### 4.3. Đánh giá thử nghiệm tách pha (A) — ÁP DỤNG LẦN 3 Ở 240 (parent CHẤP NHẬN ở (l)/(n)-235, GIỮ làm lệ đứng ở (n)-236/(n)-237)

**Số đo thời gian THỰC đợt này (giờ Z, đều có bằng chứng file/mtime):**

| pha P2 | bắt đầu–kết thúc | wall | ghi chú |
|---|---|---|---|
| render đối chiếu | 20:41:59–20:42:08 | 9 s | sạch, không cờ (#191) |
| pan-a | 20:42:16–20:43:07 | 51 s | sạch |
| pan-b | 20:43:17–20:44:05 | 48 s | sạch |
| pan-c | 20:44:09–20:44:56 | 47 s | sạch |
| pan-d | 20:45:02–20:45:54 | 52 s | sạch, NHƯNG chậm 0,57–0,67× (xem §4) |
| analyze + max + warmup (nhẹ) | 20:46:02–20:46:03 | ~1 s | sạch |
| volkey attempt 1 (VOID) | 20:47:56–20:49:47 | 111 s | CHỒNG LẤN DECODE #1 từ 20:48:22Z (xem §3.9) |
| chờ DECODE #2 + W1 | 20:49:47–21:29:06 | ~39 phút | P2 KHÔNG chạy/ghi gì nặng (chỉ poll gate) |
| volkey attempt 2 (hợp lệ) | 21:29:17–21:31:21 | 124 s | sạch (sau khi DECODE #2 + W1 gỡ) |
| volkey attempt 3 (hợp lệ) | 21:31:30–21:33:32 | 122 s | sạch |
| render rvk240 | 21:33:42–21:33:50 | 8 s | sạch |
| REBOOT #191→#192 | 21:34:33Z | — | /tmp bị xóa (xem §6.20) |
| kfvol-xcheck lần 1 | 21:35:51–21:36:23 | 32 s | sạch (gate trước/sau), NHƯNG không có watcher (xem §3.10) |
| kfvol-xcheck lần 2 (chính) | 21:37:29–21:37:56 | 27 s | sạch, watcher đầy đủ, 0 cờ |
| render kfvol237 | 21:38:05–21:38:06 | ~1 s | sạch |
| unit + tsc + vite (nhẹ/nặng vừa) | 21:38:32–21:39:46 | ~74 s | sạch |

- **Pha đo nặng chính P2 (render + 4 pass): từ lần nặng đầu 20:41:59 tới lần pass cuối
  20:45:54 = 235 s (3m55s).** Trong đó: việc nặng CÓ ÍCH = render 9 + a 51 + b 48
  + c 47 + d 52 = **207 s (3m27s)**; việc nặng PHÍ = **0 s**; chờ bị chặn = **0 s**;
  khe gate giữa các lần ≈ 28 s (double-gate + sleep 12 s mỗi lần).
  **Chi phí chồng lấn = 0 s = 0% thời gian pha đo chính (237: 0 s; 236: 0 s; 235: 871 s = 76%).**
  **LƯU Ý VỀ KHE 10 PHÚT (ghi trung thực để parent/T10 phán):** đợt mở 20:35:51Z, khe 10 phút
  đầu đợt = 20:35:51–20:45:51Z; P2 spawn 20:40:50Z (5,0 phút sau khi đợt mở) nên chỉ
  render + pan-a/b/c nằm TRỌN trong khe theo đồng hồ đợt-mở; pan-d bắt đầu 20:45:02Z (trong khe)
  nhưng kết thúc 20:45:54Z (3 s sau khi khe đóng); theo đồng hồ P2-spawn (20:40:50–20:50:50Z —
  cả 5 lần nặng chính kết thúc 20:45:54Z, còn biên ~5 phút). P3 KHÔNG mở DECODE cho tới 20:48:22Z
  (12m31s sau khi đợt mở — cửa DECODE #1) nên về THỰC CHẤT 5/5 lần nặng chính đều không chồng lấn —
  nhưng theo đồng hồ đợt-mở nghiêm ngặt thì chỉ 4,9/5 lần nằm trong khe. P2 ghi cả hai đồng hồ, KHÔNG tự kết luận (A) có vi phạm khe
  hay không — parent/T10 phán (tiền lệ 237: P2 đo trong khe tính từ spawn, P3 mở DECODE 11:50:38Z).
- **Phía P3:** P2 không quan sát được cửa DECODE nào trong lúc 5 lần nặng chính làm việc (0 cửa —
  xem §7); gate P2 sạch liên tục 20:41:56–20:46:03Z. Cửa DECODE #1 mở 20:48:22Z (theo
  flagwatch-volkey-a1.log dòng đầu 20:48:23.942Z; gỡ 20:51:32Z theo lệnh chờ của P2); cửa DECODE #2
  mở 20:51:39Z (driver-240.log: "MARKER DECODE-MEASURING DAT (driver-240 bat dau, go khi TOAN BO
  driver xong)" — gỡ 21:25:08Z theo lệnh chờ của P2). P3 có tuân thủ "không mở
  DECODE trong 10 phút đầu" hay không — P2 xác minh GIÁN TIẾP: 0 lần chạy chính nào chồng lấn +
  0 phút chờ + watcher 2 s/lần trống cả 5 lần nặng chính → P3 KHÔNG mở DECODE trong khe đó
  (hoặc mở mà P2 không thấy — watcher kiểm 17 đường marker, siêu tập; P2 ghi nhận giới hạn xác minh
  này để T10 đối chiếu với log marker của P3-240). Tiêu chí (4) "0 lần pass P3 phải chờ tải >5 phút
  do luồng khác" — P2 KHÔNG phán được (cần báo cáo P3-240).
- **Đánh giá từng tiêu chí (A) ở 240:**
  - (1) 0 lần chạy P2 chồng lấn DECODE — **ĐẠT cho 5 lần nặng chính** (0/5 lần chồng lấn;
    volkey attempt 1 — ngoài 5 lần chính — chồng lấn, xem §3.9/F-240-P2-1).
  - (2) 0 phút P2 chờ DECODE — **ĐẠT cho pha chính** (0 phút chờ; nhưng P2 ĐÃ PHẢI CHỜ ~39 phút
    (20:49:47–21:29:06Z) để chạy lại volkey + render rvk240 sau khi DECODE #1/#2 + W1 mở — chi phí chờ này
    thuộc về volkey bổ sung, không thuộc 5 lần chính; ghi rõ để không giấu).
  - (3) Cả 4 pass P2 ≥0,90× mọi case — **KHÔNG ĐẠT** (2/4 pass; a 0,99–1,00×, b 0,93–0,98× đạt; c, d không).
  - (4) 0 lần pass P3 phải chờ tải >5 phút — **CHỜ P3-240 BÁO CÁO** (P2 không phán).
  - **Kết luận: (A) THÀNH CÔNG VỀ MẶT CƠ CHẾ LẦN 3 (loại được chồng lấn + chờ ở pha chính),
    NHƯNG KHÔNG ĐỦ để đóng F-227-P2-2 — pass c/d chậm mà không có DECODE nào là bằng chứng
    trực tiếp lần 3: tải nền KHÔNG-PHẢI-P3 cũng làm chậm đồng hồ.** Tách pha là điều kiện CẦN, chưa chắc là điều kiện ĐỦ — đúng caveat
    P2 đã ghi ở §4.3 đợt 235/236/237. **TIẾN BỘ MỚI đợt này: lần đầu tiên kể từ 235 mà pass a/b
    đạt ≥0,90× — (A) + spawn sớm (5,0 phút sau đợt mở, sớm hơn 237: 5,5 phút) có thể đã giúp pass đầu
    chạy trước khi tải nền tăng; pass c/d chậm cho thấy tải nền tăng DẦN trong đợt (xem §4).**
- **Đề xuất sang 241 (P2 đề xuất, parent quyết):**
  - **GIỮ (A)** (không quay lại chồng lấn tự do — (A) đã chứng minh loại được 100% chi phí
    chồng lấn/chờ ở pha chính 3 đợt liên tiếp; bỏ (A) thì 235 lặp lại).
  - **CHƯA áp dụng (B)** (khe đo riêng bằng marker) — (B) chỉ khóa thêm P3, mà pass a–d chứng
    minh tải gây chậm KHÔNG phải từ P3; (B) không giải quyết được tải nền khác.
  - **Hành động mới đề xuất: ĐIỀU TRA TẢI NỀN trong khung pass chậm 20:44–20:46Z** — T10/T5 đối chiếu lịch
    chạy của mọi luồng trong khung đó (P1 làm gì 20:44–20:46Z; T4/T8 đo nặng lúc đó không; P3 làm gì
    trước khi mở DECODE 20:48:22Z). Đợt này tải nền NHẸ LÚC ĐẦU (pass a 0,99–1,00×) rồi TĂNG DẦN —
    khác 237 (nặng từ đầu) — nên nguồn tải có thể là các luồng spawn sau P2 và bắt đầu chạy nặng
    giữa lúc P2 đo. Nếu xác định được nguồn tải, mới xét biện pháp (B-mở-rộng: slot đo riêng cho MỌI luồng nặng,
    không chỉ P3) hoặc dời pass đo của P2 khỏi khung tải cao.
  - **Tiêu chí đóng F-227-P2-2 GIỮ NGUYÊN** (2 đợt liên tiếp cả 4 pass ≥0,90× mọi case).
  - **Đề xuất bổ sung: ghi rõ khe (A) tính từ lúc P2 spawn hay lúc đợt mở** — đợt này P2 spawn
    muộn 5,0 phút làm khe theo đồng hồ đợt-mở chỉ chứa 4,9/5 lần nặng chính (pan-d lố 3 s); nếu parent muốn khe
    chứa đủ 5 lần thì P2 cần spawn trong ~1 phút đầu đợt (phụ thuộc scheduler, P2 không tự quyết).

## §5. Baseline + test (P2 không sửa code repo — và code KHÔNG ĐỔI trong đợt, xem dưới)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, chạy từ gốc repo theo đúng hướng dẫn trong file;
  21:38:32Z, boot #192; chạy 1 lần — output đã ghi đủ "22 nhóm assert PASS").
- `tsc --noEmit` (apps/web): **0 lỗi** (21:38:39–21:39:23Z, ~44 s, boot #192).
- `vite build` (apps/web): **PASS, built in 17,77 s** (21:39:26–21:39:46Z, boot #192)
  — dist byte-identical với bản lúc đo (cùng tên file + cùng md5 đầy đủ — xem dưới).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:640 `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`);
  tally 42 (giữ nguyên như 237 — không đo lại vì P2 không sửa code).
- Code đo (kiểm 21:40:22Z (#192)):
  `audioEngine.ts` (apps/web/src/lib) `fb51048223cd656c8e1d44aff1b903b6` — KHÁC 213–237
  (`62a92638…`) vì P1-237 sửa 12:55:08Z đợt 237 (bỏ kẹp gain [0,1] trong update() — xem dưới);
  `audioEngine212P2.test.ts` `1ed5eb38bd76fd346b3de201b46795ab` — KHỚP 213–240;
  `preview.tsx` (apps/web/src/preview.tsx) `4ee771972f3d282fb7c5d9d695736c4c` (đầu-8 `4ee77197` — khớp tree-md5.txt của T4-216,
  không đổi từ đợt 212); `audiomix.js` (server/render/src) `77141c00e800813df727d8dde24f3cc9` — KHỚP 213–240.
- **`packages/video-spec/src/audio.ts` KHÔNG ĐỔI trong đợt 240: `e7031114` (giữ nguyên từ cuối
  đợt 237 — P2 kiểm 20:41Z + 21:40:22Z, cùng md5).** **`server/render/src/render.js` KHÔNG ĐỔI
  trong đợt 240: `2e5b46b2` (giữ nguyên từ cuối đợt 237 — P2 kiểm 20:41Z + 21:40:22Z, cùng md5).**
  **Đây là đợt THỨ 2 liên tiếp render.js KHÔNG đổi md5 giữa đợt** (237 là đợt đầu tiên kể từ 233).
  P1-240 chưa sửa render/audio trong đợt này. **Ảnh hưởng tới đo P2:
  KHÔNG — số đo đợt 240 là số của build ybuJUXAO.**
- **audioEngine.ts ĐỔI từ 237 sang 240 — NHƯNG đổi TRONG đợt 237, không phải đợt 240
  (P2 ghi rõ để T10 khỏi nhầm là P1-240 sửa giữa đợt):** `62a92638…` (213–237) → `fb510482…`
  (mtime 12:55:08Z 05/12, dist rebuild 12:56:10Z) — P1-237 sửa để bỏ kẹp gain [0,1] trong
  `update()` sau khi chạy prefix của case kfvol237 bị kẹp (W1/W3/W5 lệch −3,52 dB = 20·log10(1/1,5)
  — xem §3.10). Bằng chứng trên đĩa: kfvol237-results.json của P1 (bundleMd5 `53f34cc5…` — bản mới)
  + kfvol237-analysis-prefix.json (−3,52 dB) vs postfix/confirm (≈0 dB). **Ảnh hưởng tới đo P2:
  tone/vid KHÔNG đổi (gain ≤1, kẹp không cắn); volkey case B (track volume 1,5) CHỈ ĐO ĐƯỢC
  NHỜ bản sửa này (không có bản sửa thì preview kẹp ở 1,0, lệch render 3,52 dB như prefix).**
  Số đo tone/vid 240 so được TRỰC TIẾP với 237 (cùng render.js, cùng audio.ts, cùng gain ≤1).
- Dist (kiểm trực tiếp bằng md5sum, trước và sau vite build): lúc 4 pass pan + volkey chạy,
  dist là `index-ybuJUXAO.js` `53f34cc505acf1661a8f1cb7fb64d15f` (1.778.022 byte — bản P1-237 build
  12:56:10Z 05/12); **vite build của P2 21:39:26–21:39:46Z tái tạo đúng ybuJUXAO byte-identical** —
  build xác định từ source hiện tại (không có rebuild nào của luồng khác trong đợt).
  `index-Cx8dFzfR.css` `0cd00207f1c42c55ce26357baad476ee` (70.163 byte) — KHÔNG đổi.
  0 `createStereoPanner` (cả hai lần kiểm). **Ảnh hưởng tới đo P2: KHÔNG** — cả 4 pass pan +
  volkey lần 2/3 + kfvol-xcheck đều chạy khi dist còn là ybuJUXAO (mỗi pass đều báo bundle ybuJUXAO
  `53f34cc5…` trong log).
- `git status` không chạy được trong VM này (fatal: not a git repository)
  — không dùng làm bằng chứng; bằng chứng "P2 không sửa code" là md5 các
  file trên + mọi lần ghi của tôi đều ở hidden_files/round240-p2 và docs/PHASE9_ROUND240_P2_LIMITS.md.

## §6. Giới hạn / nợ sang P2-241

1. **Giới hạn stereo đứng 0,049 dB: ĐỢT NÀY 0/56 ô VƯỢT — CHUỖI 0/56 1 → 2
   (đợt sạch thứ 2 liên tiếp).**
   Max đợt này 0,048686 dB (lần d, mp3 pan −0,5 L — lần SẠCH với 5 lần nặng chính, nhưng đồng hồ
   chậm 0,57–0,67×). Biên chỉ +0,000314 dB — SÁT, lần thứ 4 liên tiếp max đợt nằm trong 0,002 dB
   quanh giới hạn (235 vượt 0,001857 dB; 236 vượt 0,000112 dB; 237 đạt với biên 0,000229 dB; 240 đạt
   với biên 0,000314 dB).
   Ô wav/mp3 pan −0,5 L/R vẫn là max 4/4 lần (0,045–0,049 dB đợt này;
   32 lần 218–240: 0,041–0,052 dB) — dao động ngẫu nhiên quanh ~0,046 dB, không lệch hệ
   thống. **Giới hạn 0,049 dB đang NGANG mức nhiễu analyser và NẰM TRONG dải nhiễu
   lịch sử (0,041–0,052 dB)** — ô đơn sát/vượt giới hạn là điều thống kê sẽ lặp lại
   (đã có lần chồng lấn vượt ở 230/234; lần sạch vượt ở 235 (0,001857 dB) + 236 (0,000112 dB);
   lần sạch SÁT ở 237 (biên 0,000229 dB) + 240 (biên 0,000314 dB) — 4 đợt liên tiếp max đợt nằm trong 0,002 dB quanh giới hạn;
   P2 ghi nhận, không giấu). Nếu parent muốn biên an toàn thì nới lên ≤0,06 dB (đề xuất cũ
   F-218-P2-2, vẫn mở — đợt này là bằng chứng trực tiếp thứ tư ủng hộ) hoặc giữ nguyên và chấp nhận
   chuỗi đứt/gián đoạn do nhiễu. P2 không tự quyết.
   **Hành động 241: giữ nguyên giới hạn cho tới khi parent phán (không tự nới); tiếp
   tục đo 4 pass như cũ để tích lũy phân phối ô −0,5.**
2. **Vid max đợt này 0,047530 dB — biên 0,072470 dB so với giới hạn 0,12 dB
   (RỘNG HƠN đợt 237: 0,058811 dB).** Đà 0,048 → 0,049 → 0,075 → 0,042 → 0,059 →
   **0,079 → 0,061 → 0,048 dB** — đà tăng 3 đợt đã ĐỨT từ 237 và nay tiếp tục hạ; ngưỡng xem lại 0,10 dB theo (b)-233 CHƯA bị chạm
   (và nay xa hơn). P2 theo dõi tiếp ở 241; nếu vượt 0,10 dB thì xem lại theo
   quyết (b)-233. Lưu ý: vid max đợt này đến từ pass d chậm (0,66×) — nếu tải nền được
   khắc phục, vid max có thể hạ về ~0,03–0,04 dB như pass a/c đợt này.
3. **Media tone 8 s (F-221-P2-1):** đã sửa xong — dùng tiếp tone-stereo-8s.wav/mp3
   cho các đợt sau (đo steps 6,0 s / sweep 7,3 s < 8,0 s, còn biên ≥0,7 s). Không
   cần làm lại trừ khi thời gian đo tone thay đổi.
4. **Media vid 8 s (F-219-P2-1):** đã sửa xong — dùng tiếp vid-audio-8s.mp4 cho
   các đợt sau (đo 5,0 s < 8,0 s, còn biên 3,0 s). Không cần làm lại trừ khi
   thời gian đo vid thay đổi.
5. **Cửa sổ đầu vid có ramp (F-220-P2-2): ĐÃ ĐÓNG theo quyết parent (k)-231 thật**
   (§3.4) — đợt sạch thứ 9 liên tiếp ở 240 (44/45 pass ấm liên tiếp sạch; 1/45
   vượt giới hạn vid 0,12 dB là 229a). P2 không còn watch từ đợt 232; cửa sổ đầu
   vẫn báo như một phần của số đo chuẩn.
6. **Đồng hồ media chạy chậm (F-227-P2-2): GIỮ MỞ** (xem §4): pass a/b đạt ≥0,90× mọi case
   (lần đầu kể từ 235), pass c/d KHÔNG (0,57–0,98×); 2/4 pass đạt. Toàn đợt (lần sạch) 0,57–1,00×.
   Theo dõi ở 241; tiêu chí đóng đề xuất ở §4 (2 đợt liên tiếp cả 4 pass ≥0,90× mọi case — parent phán).
   **Thử nghiệm tách pha (A): áp dụng lần 3 ở 240 (xem §4.3 — cơ chế thành công lần 3, đồng hồ chưa đạt;
   GIỮ (A), CHƯA áp dụng (B), điều tra tải nền trong khung pass chậm, làm rõ khe tính từ spawn
   hay từ đợt mở).**
7. **Cờ DECODE/W1 mở giữa lúc chạy nặng:** đợt này P2 CÓ 2 cửa DECODE (xem §7 — #1 chồng lấn volkey
   attempt 1, VOID, F-240-P2-1; #2 dài 33,5 phút, P2 chờ) + 1 cửa W1 (mở ngay sau khi DECODE #2 gỡ;
   0 lần chạy nặng/ghi nào chồng lấn). **Đợt này P2 có REBOOT giữa đợt (xem §6.20/§7).**
8. **Sự cố tự báo đợt này: 2 — F-240-P2-1 + F-240-P2-2** (xem §6.19/§6.20). Ngoài ra P2 tự phát hiện
   1 lỗi đếm trong volkey240-analyze.py (dòng cuối in sai số ô vượt 0,12 dB — biểu thức đếm lỗi kế thừa
   từ đợt 237; P2 đã SỬA script trước khi chạy phân tích lần 2/3 — số đúng: lần 2 là 1/14, lần 3 là 3/14;
   xem §3.9/§8). P2 ghi đính chính tại đây thay vì giấu (tiền lệ 235/236/237: đính chính
   công khai trong LIMITS).
9. **Mono: ĐÃ DỪNG** theo (d2)-219 — không đo lại trừ khi parent yêu cầu (không có số
   mono mới đợt này; render bỏ 10 spec mono).
10. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
    + play + kéo slider track/clip lúc đang phát) — nợ từ 215, giữ nguyên.
11. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
12. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
    chưa đo lại bằng media thật đợt này (ngoài phạm vi (e)).
13. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
    (@playwright/test không được cài — như đợt 213–240);
    selector đã xác minh live bằng playwright-core thay thế (đợt 213; đợt này chỉ
    hồi quy UI tối thiểu 5/5 ×4).
14. Quy tắc loại trừ cửa sổ đầu khỏi max ((k)-229) áp dụng đợt này; max luôn kiểm
    chính xác 6 chữ số thập phân, không chỉ số làm tròn (F-219-P2-2) + quy ước đếm
    ô ghi rõ ở §2 + số gồm-cửa-sổ-đầu báo song song để đối chiếu.
15. **Biện pháp ghi LIMITS đợt này: KHÔNG dùng script write-limits (bài học F-233-P2-2);
    viết trực tiếp bằng lệnh exec heredoc có gate gắn abort thành 8 lần ghi (chunk 1: 8.156 B;
    chunk 2: 7.583 B; chunk 3: 11.088 B; chunk 4: 9.793 B; chunk 5: 10.034 B; chunk 6: 12.513 B;
    chunk 7: 14.078 B; chunk 8: 16.375 B — ĐÍNH CHÍNH: P2 ước lượng sai lúc soạn (tính theo ký tự
    thay vì byte, và đánh giá thấp độ dài bảng); 4 chunk (3, 6, 7, 8) VƯỢT mức 10.240 B của biện pháp
    F-229-P2-1/2/3 — P2 ghi nhận sai sót này, KHÔNG giấu; mọi lần ghi đều có gate sạch ngay trước +
    ngay sau trong cùng lệnh nên 0 lần ghi nào rơi vào cửa W1/DECODE — xem §7/§8).** Giữ biện pháp này
    sang 241, kèm rút kinh nghiệm: ước lượng chunk theo byte (wc -c) trước khi ghi.
16. **render.js + audio.ts KHÔNG đổi md5 trong đợt lần thứ 2 liên tiếp (xem §5):**
    P1-240 chưa sửa render/audio trong đợt này; số đo đợt 240 so được TRỰC TIẾP với 237 về tone/vid
    (cùng build ybuJUXAO về mặt gain ≤1). **audioEngine.ts ĐỔI từ 237 sang 240 nhưng đổi TRONG đợt 237
    (P1-237 bỏ kẹp gain [0,1] 12:55Z 05/12) — KHÔNG phải P1-240 sửa giữa đợt 240; T10/parent đối chiếu với P1-237.**
17. **Volume keyframe parity (§3.9/§3.10):** case A (P2-237) max |Δ| ngoài cửa sổ đầu 0,225 dB (lần 2) /
    0,210 dB (lần 3) — **CẢ 2 LẦN ≤ giới hạn đứng 0,30 dB — ĐẠT**; 1/14 ô (lần 2) / 3/14 ô (lần 3) vượt
    0,12 dB nếu lấy tham chiếu vid. Case B (kfvol237 của P1) KHỚP số P1 trong 0,002 dB ở W2–W5 cả 2 lần
    P2 chạy lại; max |Δ| 0,075 dB (W1 R). **HAI CASE KHÁC NHAU, KHÔNG GỘP SỐ** — P2 không verdict case B
    theo giới hạn 0,30 dB của case A; parent/T10 phán tiêu chí cho case B (tiêu chí ≤0,049 dB của P1-237
    thì lần 2 của P2 KHÔNG ĐẠT ở W1 R).
    Hành động 241: đo lại volkey case A cùng case (xem 0,225/0,210 dB có ổn định không — dải 3 lần đo
    hiện là 0,210–0,244 dB); P1 đối chiếu case B với case volume keyframe của P1-240 nếu P1-240 có.
18. **Đồng hồ media sau reboot (bằng chứng mới cho F-227-P2-2):** kfvol case B trên boot #192 mới reboot
    chạy 1,00× — cùng máy/cùng engine, chỉ khác tải nền ≈ 0. Ủng hộ giả thuyết tải nền tích lũy (xem §4).
19. **F-240-P2-1 (tự báo):** volkey attempt 1 VOID — chồng lấn cửa DECODE #1 20:48:22–20:51:32Z
    (P3 mở cờ 27 s sau khi run bắt đầu; gate trước run sạch). Đã chạy lại hợp lệ 2 lần (attempt 2/3, §3.9).
    Bài học: volkey là việc nặng BỔ SUNG ngoài 5 lần chính — lần sau chạy volkey TRONG khe (A) hoặc sau khi
    P3 gỡ cờ, không chạy sát biên khe (cùng bài học F-237-P2-1 — đợt này P2 đã chạy volkey lần 1 lúc 20:47:56Z,
    tức 2 phút sau khi khe (A) đóng 20:45:51Z, và DECODE mở 20:48:22Z — P2 ghi nhận để 241 rút kinh nghiệm:
    volkey bổ sung PHẢI chờ xác nhận DECODE đã gỡ hoặc chạy trong khe).
20. **F-240-P2-2 (tự báo): REBOOT #191→#192 giữa đợt 21:34:33Z (KHÔNG lên kế hoạch, lần thứ 11 liên tiếp;
    #191 sống 4.134 s — điều phối kiểm trực tiếp) — /tmp bị xóa, bằng chứng watcher
    của volkey lần 2/3 + render rvk240 + kfvol-xcheck lần 1 MẤT KHỎI /tmp.** Hậu quả: (a) bằng chứng
    "0 cờ trong lúc chạy" của volkey lần 2/3 + render rvk240 chỉ còn trong log exec lúc đó (P2 đã liệt kê
    đầy đủ ở §7 — `ls /tmp/round240-p2/` sau mỗi lần chạy đều chỉ còn flagwatch-volkey-a1.log);
    (b) kfvol-xcheck lần 1 mất bằng chứng watcher nên P2 chạy lại lần 2 có watcher đầy đủ (lần 1 chỉ
    dùng để đối chiếu, không làm lần chính); (c) file flagwatch-volkey-a1.log ĐÃ copy vào hidden_files
    21:29:10Z nên còn nguyên. Bài học: sau mỗi lần chạy nặng, copy NGAY flagwatch log (kể cả khi trống —
    ghi rõ "trống") vào hidden_files khi gate sạch, thay vì chỉ kiểm tra bằng `ls /tmp` — /tmp không bền
    qua reboot. P2 áp dụng từ 241. **Reboot KHÔNG làm mất số đo nào** (mọi file kết quả đều ở hidden_files,
    không ở /tmp; dist/source trên đĩa không đổi). **Ranh giới: đo live trên #191 dừng 21:34:33Z;
    số đo sau đó đều trên #192 — xem §1.**

## §7. W1 + giới hạn tự kiểm

- **W1: 1 CỬA trong lúc P2 làm việc — 0 lần chạy nặng/ghi nào chồng lấn (gate chặn đúng).
  DECODE: 2 CỬA trong lúc P2 làm việc — chồng lấn DUY NHẤT volkey attempt 1
  (VOID — xem §3.9/F-240-P2-1).** P2 kiểm 7 đường marker
  (`repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE` +
  `hidden_files/round240-t4/W1-ACTIVE` + 4 cờ DECODE-MEASURING: hidden +
  repo-1 + round240-t4 + repo-1/hidden_files) ở đầu MỌI lệnh nặng
  (gate240.sh, trong cùng lệnh), theo quy tắc đứng (p2)-218 + bài học F-218-P1-1 +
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
  watch-flag240.sh kiểm 17 đường (thêm round225–234-t4 W1 + round240-t4 DECODE) — tập kiểm của watcher
  là siêu tập, an toàn hơn.
- **Các cửa trong lúc P2 làm việc (giờ Z, đều có bằng chứng file/mtime/log):**
  - **DECODE #1: 20:48:22–20:51:32Z** (mở 20:48:22Z theo mtime marker + flagwatch-volkey-a1.log
    dòng đầu 20:48:23.942Z; gỡ 20:51:32Z theo lệnh chờ của P2). **Chồng lấn: volkey
    attempt 1 (20:47:56–20:49:47Z) — dữ liệu VOID (F-240-P2-1).** P2 KHÔNG chạy nặng/ghi
    nào khác trong cửa này (chờ 20:49:47–20:51:32Z; mọi lần kiểm gate trong khoảng này đều
    BÁO ĐỎ và P2 dừng — xem danh sách kiểm dưới). Chủ cửa #1: chưa xác định (không phải driver-240
    chính — driver-240 bắt đầu 20:51:39Z; có thể là probe/pha sớm của P3-240 — T10 đối chiếu log P3-240).
  - **DECODE #2: 20:51:39–21:25:08Z** (P3 driver-240; mở 20:51:39Z theo driver-240.log
    "MARKER DECODE-MEASURING DAT (driver-240 bat dau, go khi TOAN BO driver xong)"; gỡ 21:25:08Z
    theo lệnh chờ của P2). **0 lần chạy nặng/ghi nào chồng lấn** (P2 chỉ poll gate, không chạy/ghi).
  - **W1 #1: 21:25:08–21:28:59Z** (3 đường W1-ACTIVE mtime 21:25:08Z — cùng giây DECODE #2 gỡ;
    T4 attempt; gỡ 21:28:59Z theo lệnh chờ của P2).
    0 lần chạy nặng/ghi nào chồng lấn (P2 chỉ poll gate, không chạy/ghi).
  - **REBOOT #191→#192: 21:34:33Z** (btime mới 1796506473; boot_id mới `1dfd773f…`; xem §6.20/F-240-P2-2).
    Reboot xảy ra khi KHÔNG có cửa W1/DECODE nào mở (gate sạch 21:33:50Z trước reboot và 21:35:44Z sau reboot).
- Các lần kiểm (giờ Z, đều lượt exec riêng hoặc đầu lệnh nặng):
  #0 20:41:56 (setup — kiểm 7 marker, sạch),
  #1a 20:41:59 (chạy render; gate sau 20:42:08 sạch),
  #2a 20:42:14 + #2b 20:42:16 (double-gate, chạy pan-a; gate sau 20:43:07 sạch),
  #3a 20:43:17 (chạy pan-b; gate sau 20:44:05 sạch),
  #4a 20:44:09 (chạy pan-c; gate sau 20:44:56 sạch),
  #5a 20:45:02 (chạy pan-d; gate sau 20:45:54 sạch),
  #6a 20:46:02 + #6b 20:46:03 (chạy analyze/max/warmup; gate sau 20:46:03 sạch),
  #7a 20:47:50 (riêng, trước volkey attempt 1 — sạch) + #7b 20:47:55 (chạy volkey attempt 1; **gate SAU 20:49:47 BÁO DECODE #1 — cờ mở 20:48:22Z giữa lúc chạy**),
  #8 20:50:25 (gate BÁO DECODE #1 — P2 không chạy/ghi),
  #9 20:50:25–20:51:32 (lệnh chờ DECODE #1 gỡ — marker biến mất 20:51:32Z),
  #10 21:25:0x (gate sau khi DECODE #2 gỡ **BÁO W1 #1 — P2 không chạy/ghi**),
  #11 21:25:08–21:28:59 (lệnh chờ W1 #1 gỡ — marker biến mất 21:28:59Z),
  #12a 21:29:06 (riêng, trước khi đổi tên file VOID + copy flagwatch log — sạch) + #12b 21:29:10 (gate sau ghi, sạch),
  #13a 21:29:17 (chạy volkey attempt 2; gate sau 21:31:21 sạch),
  #14a 21:31:27 (riêng, trước volkey attempt 3 — sạch) + #14b 21:31:30 (chạy volkey attempt 3; gate sau 21:33:32 sạch),
  #15a 21:33:40 (riêng, trước render rvk240 — sạch) + #15b 21:33:42 (chạy render rvk240; gate sau 21:33:50 sạch),
  #16 21:34:02 (riêng, trước khi sửa volkey240-analyze.py — sạch; gate sau sửa: lần kiểm tiếp theo 21:34:19 sạch),
  #17a 21:34:19 (chạy phân tích volkey lần 2/3/VOID; gate sau 21:34:20 sạch),
  #18a 21:34:38 (copy spec kfvol237 + black-8s.mp4 + ghi kfvol240-xcheck.mjs; gate sau sạch),
  #19a 21:34:45 (sửa kfvol240-xcheck.mjs lần 1 — python assert fail, KHÔNG ghi gì; gate sau sạch),
  #20a 21:35:03 (sửa kfvol240-xcheck.mjs lần 2 — grep -v, ghi xong; gate sau sạch),
  #21a 21:35:44 (ghi render240-kfvol-xcheck.mjs + kfvol240-xcheck-analyze.py; gate sau sạch),
  #22a 21:35:48 (riêng, trước kfvol-xcheck lần 1 — sạch) + #22b 21:35:51 (chạy kfvol-xcheck lần 1; gate sau 21:36:23 sạch — NHƯNG watcher không có log do reboot xóa /tmp, xem F-240-P2-2),
  #23a 21:37:23 (tạo lại /tmp/round240-p2 + copy kfvol run1; gate sau sạch),
  #24a 21:37:25 (riêng, trước kfvol-xcheck lần 2 — sạch) + #24b 21:37:29 (chạy kfvol-xcheck lần 2; gate sau 21:37:56 sạch),
  #25a 21:38:02 (riêng, trước render kfvol237 — sạch) + #25b 21:38:05 (chạy render kfvol237; gate sau 21:38:06 sạch),
  #26a 21:38:13 (chạy phân tích kfvol lần 1/2; gate sau 21:38:17 sạch),
  #27a 21:38:29 (riêng, trước unit — sạch) + #27b 21:38:32 (chạy unit; gate sau sạch),
  #28a 21:38:39 (chạy tsc; gate sau 21:39:23 sạch),
  #29a 21:39:26 (chạy vite build; gate sau 21:39:46 sạch),
  #30–#3x (trước + sau mỗi chunk LIMITS 1–8 + tạo .done/paths: 21:41:30/21:41:50/21:42:20/21:42:47/21:43:23/21:43:59/21:44:40 — đều sạch; xem §8).
  *Ngoài các cặp gate trên, mỗi lần chạy nặng còn có 1 lần kiểm gate ngay sau khi chạy
  xong (render 20:42:08Z, pan-a 20:43:07Z, pan-b 20:44:05Z, pan-c 20:44:56Z, pan-d 20:45:54Z,
  analyze 20:46:03Z, unit 21:38:32Z, tsc 21:39:23Z, vite 21:39:46Z,
  volkey attempt 2 21:31:21Z, volkey attempt 3 21:33:32Z, render rvk240 21:33:50Z,
  kfvol-xcheck lần 1 21:36:23Z, kfvol-xcheck lần 2 21:37:56Z, render kfvol237 21:38:06Z — đều sạch, 0 lần BÁO ĐỎ.)*
- Chạy nặng trong đợt (đều ngoài mọi cửa W1/DECODE quan sát được — TRỪ volkey attempt 1):
  render.js 3 lượt (~9 s + ~8 s + ~1 s), vite preview 7 phiên
  (5193) + media server (5194) + Chromium headless 7 phiên (~51 s + ~48 s +
  ~47 s + ~52 s + ~124 s volkey lần 2 + ~122 s volkey lần 3 + ~32 s kfvol lần 1 + ~27 s kfvol lần 2),
  vite build 1 lần (17,77 s), tsc 1 lần (~44 s),
  unit test 1 lần (~1 s). Volkey attempt 1 (~111 s) là lần nặng DUY NHẤT chồng lấn cửa (DECODE #1).
- **F-240-P2-1: CÓ — 1 sự cố tự báo đợt này** (volkey attempt 1 VOID: chồng lấn DECODE #1 — xem §3.9/§6.19).
  **F-240-P2-2: CÓ — 1 sự cố tự báo đợt này** (reboot #191→#192 giữa đợt, /tmp bị xóa — xem §6.20).
  P2 KHÔNG tự phán mức độ cho bất kỳ điểm nào — parent/T10 phán:
  (i) tone max 0,048686 dB sát giới hạn (biên +0,000314 dB) có chấp nhận được không — tiền lệ 235/236/237
  giữ nguyên số để parent phán; (ii) trial (A) có tiếp tục không + khe tính từ spawn hay đợt mở
  (xem §4.3); (iii) giới hạn đứng volume keyframe case A đã là ≤0,30 dB theo (j)-237 — P2 verdict ĐẠT,
  parent xác nhận; (iv) tiêu chí cho case B (kfvol237) chọn bao nhiêu (xem §3.10/§6.17).
- File evidence/log trong cửa W1/DECODE: **1 file** — `/tmp/round240-p2/flagwatch-volkey-a1.log`
  (ghi trong cửa DECODE #1 20:48:23–20:49:46Z; đã copy vào hidden_files/round240-p2/
  SAU khi gate sạch 21:29:10Z — xem §8). Không có file nào khác ghi trong cửa (mọi lần ghi LIMITS/script
  đều có gate sạch trước/sau — xem §8).
- **Ghi chú /tmp (bằng chứng watcher):** thư mục `/tmp/round240-p2/` do P2 tạo lúc
  mở đợt (20:41Z) BỊ XÓA bởi reboot 21:34:33Z (cùng toàn bộ /tmp — cả /tmp/round237-p2 cũng mất).
  P2 tạo lại 21:37:23Z sau khi gate sạch. Sau các lần
  chạy: flagwatch log render/pan-a/pan-b/pan-c/pan-d/volkey2/volkey3/rendervk/kfvol-xcheck2/render-kfvol
  KHÔNG TỒN TẠI (không có cờ nào trong lúc chạy — đúng luật (g)-225: log chỉ tồn tại khi cờ đã hiện;
  P2 đã kiểm bằng `ls /tmp/round240-p2/` ngay sau mỗi lần chạy — xem log exec; sau reboot, bằng chứng
  này chỉ còn trong log exec đó, xem F-240-P2-2). **Duy nhất
  flagwatch-volkey-a1.log TỒN TẠI (đã copy vào hidden_files — xem trên).** P2 xác minh `/tmp/round240-p2/` lúc
  20:42:08Z (trống) + 20:43:07Z (trống) + 20:44:05Z (trống) + 20:44:56Z (trống) + 20:45:54Z (trống) +
  21:31:21Z (chỉ có flagwatch-volkey-a1.log) + 21:33:32Z (chỉ có flagwatch-volkey-a1.log) +
  21:33:50Z (chỉ có flagwatch-volkey-a1.log) + 21:37:56Z (trống — đã tạo lại sau reboot) +
  21:38:06Z (trống).
- **Sai sót nhỏ của P2 trong đợt (tự báo, không ảnh hưởng số đo):** (1) volkey240-analyze.py lần đầu
  kế thừa biểu thức đếm ô vượt 0,12 dB lỗi từ đợt 237 (luôn in 8) — đã SỬA trước khi chạy phân tích
  (xem §3.9/§6.8); (2) lần sửa kfvol240-xcheck.mjs đầu tiên dùng regex python không khớp (assert fail,
  KHÔNG ghi gì) — đã sửa bằng grep -v (xem §2); (3) volkey attempt 1 chạy sát biên khe (A) nên chồng
  DECODE #1 (F-240-P2-1).

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file bởi P2** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (e)-222 / F-212-P2-1). **Code repo đổi BỞI LUỒNG KHÁC trong đợt: 0 file**
  (audio.ts + render.js giữ nguyên md5 — xem §5; đợt thứ 2 liên tiếp).
- File repo thêm: `docs/PHASE9_ROUND240_P2_LIMITS.md` (file này — viết trực tiếp bằng
  lệnh exec heredoc có gate gắn abort thành 8 lần ghi nhỏ, KHÔNG dùng script write-limits;
  gate sạch ngay trước + ngay sau mỗi lần ghi — xem §7; 0 lần ghi nào rơi vào cửa
  W1/DECODE; mtime cuối + md5 xem báo cáo cuối của P2-240 gửi parent).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round240-p2.txt`
  (NUL-delimited, **2 entry**: `docs/PHASE9_ROUND240_P2_LIMITS.md` +
  `docs/PHASE9_ROUND240_P2_LIMITS.md.done` — theo tiền lệ T7/T56/P2 đợt 213–240
  cho luồng chỉ viết LIMITS; đợt này ghi CẢ .done của chính mình vào paths theo
  brief). Stage chạy md5sum TRÊN ĐƯỜNG repo-1 sau khi copy + ghi mtime bản repo-1
  vào LIMITS (bài học (i)-229 — xem báo cáo cuối của P2-240 gửi parent). **Quy tắc
  mới từ 231 ((i) §14.2-230): kiểm lại marker ngay trước khi ghi .done/paths** — P2
  kiểm gate riêng trước khi tạo .done (giờ + kết quả xem báo cáo cuối).
- **Kiểm đối chiếu mtime từng lần ghi LIMITS với các cửa đã biết (trước khi nộp cờ):**
  chunk 1 21:41:30Z (sạch; gate trước 21:41:30Z + sau 21:41:30Z);
  chunk 2 21:41:50Z (sạch); chunk 3 21:42:20Z (sạch);
  chunk 4 21:42:47Z (sạch); chunk 5 21:43:23Z (sạch);
  chunk 6 21:43:59Z (sạch); chunk 7 21:44:40Z (sạch);
  chunk 8 21:45:29Z (sạch).
  **W1 #1 (21:25:08–21:28:59Z), DECODE #1 (20:48:22–20:51:32Z) và DECODE #2 (20:51:39–21:25:08Z)
  đều kết thúc TRƯỚC mọi lần ghi LIMITS — nên
  mọi lần ghi đều sạch theo định nghĩa.**
- **Đính chính sau khi đóng (21:47Z, gate sạch trước/sau mỗi lần sửa):** sửa hạn cứng 06/12 → 05/12/2026
  (header) + bổ sung reboot lần thứ 11 liên tiếp / #191 sống 4.134 s / ranh giới đo live (§1, §6.20)
  theo 2 thông báo điều phối (lỗi ngày brief + reboot giữa đợt). mtime cuối + md5 mới xem báo cáo cuối
  của P2-240 gửi parent.
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round240-p2/`
  (pan240.mjs, render240.mjs, analyze240.py, max240.py, warmup240.py, volkey240.mjs,
  volkey240-gains.ts, volkey240-gains.json, volkey240-analyze.py, render240-vk.mjs,
  kfvol240-xcheck.mjs, kfvol240-xcheck-analyze.py, render240-kfvol-xcheck.mjs,
  gate240.sh, watch-flag240.sh, run-heavy240.sh):
  `pan240a-results.json` (252.949 B, 20:43:07Z, md5 `7e3e2fb4…`),
  `pan240b-results.json` (244.934 B, 20:44:05Z, md5 `65d27f9f…`),
  `pan240c-results.json` (209.629 B, 20:44:56Z, md5 `97717129…`),
  `pan240d-results.json` (163.239 B, 20:45:54Z — NHỎ HƠN hẳn 3 lần kia do ít khung hình
  khi đồng hồ chậm, md5 `bb42966f…`),
  `render240-results.json` (8.334 B, 6 spec, 6/6 OK, md5 `d1f89380…` — khớp từng số với 237),
  `analyze240-results.txt` (md5 `90b0d33f…`, đủ 4 lần + TÓM TẮT, 20:46:03Z),
  `max240-results.txt` (md5 `61a691ef…`, max chính xác 6 chữ số + đếm ô vượt + đếm GỒM cửa
  sổ đầu, 20:46:03Z),
  `warmup240-results.txt` (md5 `c0309b4b…`, so sánh 4 pass ấm chuẩn vs 227a/227w + đồng hồ
  media từng pass, 20:46:03Z),
  `volkey240-preview-run2.json` (481.410 B, attempt 2 hợp lệ, 21:31:21Z, md5 `7af49e53…`),
  `volkey240-preview-run3.json` (368.242 B, attempt 3 hợp lệ, 21:33:32Z, md5 `6057b222…`),
  `volkey240-preview.json` (368.242 B — bản sao của run3 do script ghi tên cố định; KHÔNG phải lần chạy riêng),
  `volkey240-preview-ATTEMPT1-VOID.json` (414.641 B, attempt 1 VOID — 4.054 mẫu, giữ làm bằng chứng F-240-P2-1, md5 `8eab0232…`),
  `volkey240-analyze-run2.txt` + `volkey240-analyze-run3.txt` + `volkey240-analyze-ATTEMPT1-VOID.txt`
  (bảng so preview vs render theo window, 21:34:20Z — lần 2 max 0,225 dB; lần 3 max 0,210 dB; VOID max 0,164 dB, KHÔNG dùng),
  `render240-vk-results.json` (1.322 B, rvk240 8 window, 21:33:50Z, md5 `445ec94a…` — khớp từng window với rvk237),
  `kfvol240-xcheck-results.json` (82.179 B, lần 2 chính, 21:37:56Z, md5 `6eb15ba4…`),
  `kfvol240-xcheck-results-run1.json` (82.847 B, lần 1 — mất bằng chứng watcher do reboot, chỉ đối chiếu, md5 `5ecf330d…`),
  `kfvol240-xcheck-analyze-run2.txt` + `kfvol240-xcheck-analyze-run1.txt` (bảng đối chiếu W1–W5 + R1 vs P1-237, 21:38:17Z),
  `render240-kfvol-xcheck-results.json` (1.329 B, render lại kfvol237, 21:38:06Z),
  `out/kfvol237.wav` (md5 `ded03b96…` — byte-identical với wav render của P1-237),
  `out/rvk240.mp4` + `out/rvk240.wav` + `out/r240-*.mp4/wav` (render đối chiếu),
  `rvk240.spec.json` + `kfvol237.spec.json` (copy nguyên spec P1-237, md5 `9526ce9a…`) + `r240-*.spec.json` (6 file — spec không đổi),
  `flagwatch-volkey-a1.log` (20:48:23–20:49:46Z — bằng chứng cửa DECODE #1 chồng lấn
  volkey attempt 1; copy từ /tmp SAU khi gate sạch 21:29:10Z),
  `media/` (8 file: tone-stereo.wav `6b14a452`, tone-stereo-214.mp3 `de65b3bc`, vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa` — 4 file byte-identical với 237;
  vid-audio-8s.mp4 `7a880825` — 8,000 s, 204.136 B, byte-identical với 237;
  tone-stereo-8s.wav `71809604` — 8,000 s, 1.536.044 B, byte-identical với 237;
  tone-stereo-8s.mp3 `b9b63282` — 8,000 s, 68.181 B, byte-identical với 237;
  black-8s.mp4 `b0a64dcf` — copy từ round237-p1/media, byte-identical với bản gốc),
  script đo trong thư mục evidence (xem §2).
  **Flagwatch log khác: KHÔNG CÓ file nào** (`/tmp/round240-p2/` trống sau mọi lần chạy nặng
  chính — 0 cờ trong lúc chạy; xem §7 + F-240-P2-2 về việc /tmp bị xóa bởi reboot).
