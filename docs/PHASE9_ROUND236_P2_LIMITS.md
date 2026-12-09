# PHASE9 — ROUND 236 — P2 LIMITS (tone 1/56 VƯỢT — CHUỖI 0/56 GIỮ 0; vid 0/28 ĐẠT, max 0,078828 dB; THỬ NGHIỆM TÁCH PHA (A): 0 chồng lấn + 0 chờ, NHƯNG pass d vẫn chậm 0,57–0,84× — F-227-P2-2 GIỮ MỞ; render.js + audio.ts ĐỔI md5 trong đợt, render lại khớp byte-identical)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 46 theo hướng mới.
- Hạn cờ ~11:00Z, hạn cứng 18:35:51 +07 05/12/2026 (11:35:51Z). Đóng ~09:07Z.
- **Verdict đề xuất: KHÔNG ĐẠT (tone 1/56 ô vượt giới hạn đứng 0,049 dB — CHUỖI 0/56 GIỮ 0
  sau khi đã đứt ở 235; xem §3.1/§3.5).** Parity tone: |Δ| max CHÍNH XÁC **0,049112 dB** trên 56/56 ô
  ngoài cửa sổ đầu — **1/56 ô vượt 0,049 dB** (lần d, mp3 pan −0,5 R, vượt 0,000112 dB — lần chạy
  SẠCH, không chồng lấn, không có căn cứ loại khỏi verdict; xem §3.1). Vid: |Δ| max CHÍNH XÁC
  **0,078828 dB** trên 28/28 ô kênh ngoài cửa sổ đầu — **ĐẠT giới hạn đứng ≤0,12 dB, biên
  0,041 dB (HẸP HƠN đợt 235: 0,061 dB — vid ồn hơn, đà tăng 3 đợt liên tiếp).** **Cửa sổ đầu vid: 4/4 PASS SẠCH**
  (max 0,013546 dB) — **RAMP KHÔNG TÁI DIỄN, đợt sạch thứ 7 liên tiếp cho cửa sổ đầu**
  (xem §3.4). Sweep 0 dropout THỰC ×4 sạch. Loop-wrap = 0
  trên 16/16 case sạch. UI 5/5 ×4 lần chạy (a, b, c, d). **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical với bản rebuild trong đợt).
  **W1: 0 cửa trong lúc P2 làm việc — 0 sự cố. DECODE: 0 cửa trong lúc P2 làm việc — 0 sự cố**
  (xem §7). **Đồng hồ media: toàn đợt (lần sạch) 0,57–1,00× — F-227-P2-2 GIỮ MỞ**
  (chỉ 3/4 pass đạt ≥0,90× mọi case; pass d 0,57–0,84× dù 0 chồng lấn DECODE — xem §4).
  **THỬ NGHIỆM TÁCH PHA (A): 5 lần nặng đều trong khe 10 phút đầu, 0 chồng lấn DECODE, 0 phút chờ
  — VỀ MẶT CƠ CHẾ THÀNH CÔNG, NHƯNG tiêu chí đồng hồ KHÔNG ĐẠT (pass d chậm) → (A) là điều kiện
  CẦN, chưa đủ để đóng F-227-P2-2 (xem §4.3).** **render.js ĐỔI md5 trong đợt (4cab2d07 → 2e5b46b2,
  09:03:17Z, luồng khác — xem §5; P2 render lại với file mới: byte-identical cả 6 spec nên không
  ảnh hưởng đo). audio.ts CŨNG ĐỔI md5 trong đợt (1c106129 → e7031114, 09:03:21Z — xem §5).**
  Boot #186 suốt đợt, KHÔNG reboot.

## §0. Tóm tắt

- **Nhiệm vụ (brief P2-236, đợt thứ 46 theo hướng mới):** đo lại tone 56 ô +
  vid với phương pháp warm-up chuẩn, áp dụng quyết parent (k)-229 (cửa sổ đầu LOẠI khỏi max
  verdict); chuỗi tone 0/56 đang = 0 sau khi đứt ở 235 (xem §3.1); theo dõi
  F-227-P2-2 + cửa sổ đầu vid; **THỬ NGHIỆM TÁCH PHA (A) — parent CHẤP NHẬN từ 236** (P3 KHÔNG mở
  DECODE trong 10 phút đầu đợt; P2 đo nặng 5 lần trong khe đó; tiêu chí ở §4.3);
  giữ kỷ luật gate theo từng pha/lần chạy (quy tắc mới từ 235, (h)-234 — kiểm marker
  gắn abort `|| exit 1` trước mọi lần ghi chunk/LIMITS, KHÔNG dùng `;`); viết LIMITS
  thành nhiều lần ghi nhỏ (<10 KB/lần, biện pháp F-229-P2-1/2/3); **báo mọi file
  ghi trong cửa W1/DECODE trong §7 — kể cả script (bài học F-233-P2-2)**. Dùng tiếp media tone
  8 s + vid-audio-8s.mp4; không đo mono; không sửa code repo.
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần chạy
  độc lập (pan236a 09:00:11–09:00:58Z + pan236b 09:01:18–09:02:06Z + pan236c 09:02:26–09:03:13Z +
  pan236d 09:03:37–09:04:25Z trên boot #186; CẢ BỐN LẦN ĐỀU SẠCH — 0 chồng lấn DECODE, 0 lần chạy lại),
  MỖI PASS ĐỀU WARM-UP CHUẨN (1 case throwaway trước khi đo thật):** stereo tone 8 s wav/mp3: |Δ| ≤
  **0,046 dB** (lần a — chính xác 0,045998) / **0,046 dB** (lần b — chính xác 0,046243) /
  **0,046 dB** (lần c — chính xác 0,045730) / **0,049 dB** (lần d — chính xác 0,049112 —
  VƯỢT). **1/56 ô vượt 0,049 dB — CHUỖI 0/56 GIỮ 0 (đợt thứ 2 liên tiếp không sạch).** Δ so với lý thuyết
  balancePanGains ≤ 0,005 dB (trừ pass d vid −0,5: xem §3.2). Kênh câm ở pan ±1: R tại pan −1 là −90..−215 dBFS; L tại
  pan +1 là −142..−215 dBFS.
- **Vid cửa DÀI, media 8 s (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤
  **0,030 dB** (lần a — chính xác 0,029779) / **0,039 dB** (lần b — chính xác 0,039347) /
  **0,041 dB** (lần c — chính xác 0,041301) / **0,079 dB** (lần d — chính xác 0,078828).
  20/20 ô bước-pan ≤0,079 dB ngoài cửa sổ đầu (16/16 ô ngoài cửa sổ đầu).
  **max toàn đợt NGOÀI cửa sổ đầu 0,078828 dB ≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,041 dB
  (HẸP HƠN đợt 235: 0,061 dB).** 28/28 ô kênh ≤0,078828 dB ngoài cửa sổ đầu.
- **Cửa sổ ĐẦU (pan −1) — 4/4 PASS SẠCH, KHÔNG RAMP:** vid
  **−0,013546**/−0,002236/−0,010067/+0,004168 dB (xem §3.4); tone wav
  +0,019696/+0,018116/+0,019346/+0,018473 dB; tone mp3
  +0,020763/+0,020599/+0,019653/+0,018824 dB (tone cửa sổ đầu SẠCH cả 4 pass).
  **Tính cả cửa sổ đầu (đối chiếu): tone 1/64, vid 0/32 — cùng verdict tone (vượt).**
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần sạch
  (luật F-217-P2-2; first sound 32/24/64/84 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0; số thô
  (đếm cả cửa sổ đầu) cho 0/0/0/0. Tỉ lệ L/R đơn điệu, qua 0 dB tại pan ~0.
- **UI hồi quy 5/5 ×4 lần chạy** (a, b, c, d): bundle 0
  `createStereoPanner`; slider Pan track Video 1 → store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical với bản rebuild trong đợt).
- **KHÔNG đo mono đợt này** (dừng theo dõi mono theo (d2)-219 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-235 LÀ QUYẾT PARENT THẬT — BẢN 79.738 B / 69282eb7)

- **Lúc P2 mở đợt (~08:59Z), §14.2-235 trên đĩa là bản parent viết TRỰC TIẾP:**
  aggregate-235 **79.738 B / md5 `69282eb7` / mtime 08:57:12Z**, §14.2 có 19 bullet (a)–(s),
  header "(parent viết trực tiếp, lượt cron 15:35 +07 05/12/2026, run 917d0ef6)". P2 xác minh trực tiếp
  trên đĩa lúc mở đợt (08:59Z) + lúc 09:04:30Z + lúc 09:07:03Z — aggregate-235 KHÔNG đổi
  79.738 B / `69282eb7` cả ba lần kiểm.
- **Nội dung P2-liên-quan trong §14.2-235:** (b) "P2 tone 1/56 VƯỢT (chuỗi 5 → 0); vid 0/28 ĐẠT
  (max 0,059021 dB); cửa sổ đầu sạch đợt thứ 6 liên tiếp"; (l) "Đề xuất tách pha (A) từ 236: parent
  CHẤP NHẬN thử nghiệm (P2 đề xuất, P3 ủng hộ; (B) dự phòng; không khuyến nghị (C))"; (n) "Thử nghiệm
  tách pha (A) từ 236 (parent CHẤP NHẬN): P3 không mở DECODE trong 10 phút đầu đợt, P2 đo nặng 5 lần
  trong khe đó; tiêu chí đánh giá (A): 0 lần chạy P2 chồng lấn DECODE + 0 phút P2 chờ DECODE + cả 4
  pass P2 ≥0,90× mọi case + 0 lần pass P3 phải chờ tải >5 phút do luồng khác; (B) dự phòng";
  (q) "**Chuỗi khớp: parent-231 = 1, T10-232 = 2, parent-232 = 3, T10-233 = 4, parent-233 = 5,
  T10-234 = 6, parent-234 = 7, T10-235 = 8, parent-235 = 9**" — P2 neo theo chuỗi này:
  **T10-236 = 10, parent-236 = 11** (parent/T10 phán); (m) số đếm đợt 235 = 12/32/32/29;
  chờ push 204–235 = 414/1.885/1.820/1.792. **KHÔNG PUSH.**
- **Boot: #186 btime 1796455733 = 07:28:53Z** (boot_id `ab53b4ba-7a62-4d75-98a8-f228ee4920fb`,
  khớp (f)-235); **#186 sống suốt đợt P2, KHÔNG reboot trong lúc P2 làm việc** (P2 xác minh trực tiếp
  /proc/stat + /proc/sys/kernel/random/boot_id lúc mở đợt 08:58:41Z — cùng boot_id; xác minh lại
  sau mỗi lần chạy nặng bằng gate — boot không đổi). POSTBOOT #186 thuộc T56-236; survey #186 → T01-236.
- **GHI NHẬN QUAN TRỌNG — aggregate-234 ĐỔI TRONG LÚC P2 ĐANG ĐO (P2 chỉ ghi nhận, KHÔNG phán):**
  Lúc P2 mở đợt (~08:59Z), aggregate-234 trên đĩa là bản **61.380 B / `3ecd4bd9` / mtime 06:37:11Z**,
  §14.2 có 19 bullet (a)–(s) — đúng như brief P2-236 mô tả ("§14.2-234 ĐƯỢC CHẤP NHẬN làm nền
  ĐÃ XÁC MINH", cáo buộc pre-fill #36 "KHÔNG được chấp nhận"). Trong lúc P2 chạy pan-a,
  aggregate-234 ĐỔI thành **61.789 B / `006b7c5d` / mtime 09:00:57Z** (P2 xác minh trực tiếp
  09:04:30Z: 61.789 B / `006b7c5d`; §14.2 nay có 17 bullet (a)–(q), header "Quyết của parent — ĐỢT 234",
  (a) ghi "§14.2-234 trên đĩa là GIẢ MẠO (xem (o)); đây là lần ĐÓNG LẠI (re-close) của parent...
  tổng điền sẵn 35 → 36"). Cùng lúc, MEMORY.md đổi (system watcher báo P2 lúc ~09:02Z + ~09:03Z):
  thêm mục "Đợt 234 (ĐÓNG LẠI — ĐÍNH CHÍNH parent, lượt main-chat 15:54 +07 05/12...)" khẳng định
  bản 61.380 B là pre-fill #36 giả mạo và bản 61.789 B là hồ sơ thật. **P2 KHÔNG dùng MEMORY.md
  làm nguồn quyết** (quy tắc đứng — mọi số P2 dùng đều đọc trực tiếp từ aggregate/GAP trên đĩa)
  và **P2 KHÔNG phán bên nào đúng** trong tranh chấp tác giả 234 — parent/T10 phán; P2 chỉ ghi
  lại trạng thái đĩa ở hai thời điểm + mốc giờ để T10 đối chiếu. **Ảnh hưởng tới đo P2: KHÔNG** —
  số đo tone/vid/đồng hồ của P2 độc lập với nội dung §14.2-234 (chỉ §1 này trích dẫn nền); lần ghi
  aggregate-234 lúc 09:00:57Z rơi vào cuối pan-a (09:00:11–09:00:58Z) nhưng đồng hồ pass a vẫn
  0,99–1,00× mọi case (xem §4) nên không có ảnh hưởng đo được. GAP cũng đổi trong lúc P2 đo:
  1.662.337 B / `917a7a44` → **1.668.249 B / `5f602483`, mtime 09:01:47Z** (§163 đính chính —
  khớp mục MEMORY.md mới; P2 xác minh 09:04:30Z + 09:07:03Z, không đổi sau đó).

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 235, đổi tên 235→236; logic đo KHÔNG đổi —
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

- **Media thật:** bản sao byte-identical sang `round236-p2/media/` (md5 khớp từng
  file với 235 — xem §8): `tone-stereo.wav` (4 s, CHỈ cho render đối chiếu);
  `tone-stereo-214.mp3` (4 s, giữ lại đối chiếu); `vid-audio.mp4` (gốc 4 s — CHỈ
  dùng cho render đối chiếu); `black.mp4`; `vid-audio-8s.mp4` (8,000 s, 204.136 B,
  md5 `7a880825` — media vid cho preview, dùng tiếp); `tone-stereo-8s.wav`
  (8,000 s, 1.536.044 B, md5 `71809604`) + `tone-stereo-8s.mp3` (8,000 s,
  68.181 B, md5 `b9b63282`) — media tone 8 s từ đợt 221 (F-221-P2-1, dùng tiếp).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.8):
  stereo wav/mp3 8 s −27,09/−27,09 dBFS; vid 8 s −27,11/−27,10 dBFS — giống hệt
  nhau cả bốn lần chạy (a, b, c, d).
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 6 spec r236-* (stereo ×5 + vid inherit −0,5 — GIỮ NGUYÊN
  spec 235, dùng tone-stereo.wav 4 s gốc + vid-audio.mp4 4 s gốc; render là chuẩn
  MỨC, không phụ thuộc độ dài media — input RMS 8 s = 4 s = −27,09 dBFS nên chuẩn
  render không đổi); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc). Kết quả
  đầy đủ trong render236-results.json. Phân tích so vid preview với bản đồ
  render tone theo pan (như 218–236 — cùng gain pan, cùng mức input).
  **LƯU Ý: `server/render/src/render.js` ĐỔI md5 trong đợt 236 (xem §5)** — render
  RMS sau khi render lại với file mới byte-identical cả 6 spec nên chuẩn đối chiếu
  không đổi.
- **Phân tích:** analyze236.py đọc số render TRỰC TIẾP từ render236-results.json
  (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3); max CHÍNH XÁC
  (6 chữ số thập phân) kiểm riêng bằng max236.py (không chỉ số làm tròn
  3 chữ số của analyze — bài học F-219-P2-2); max236.py còn đếm loop-wrap
  (ct giảm đột ngột >0,5 s) từng case + đếm ô vượt ngưỡng từng loại + đếm ô vượt
  GỒM cửa sổ đầu (đối chiếu — verdict đợt này LOẠI cửa sổ đầu, xem §3.5).
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); **vid cửa dài: 0,6 s cuối
  mỗi hold 1,0 s** (single-playthrough, loop=false — media 8 s, đo 5,0 s).
  Tone 8 s đo steps 6,0 s / sweep 7,3 s < 8,0 s nên KHÔNG BAO GIỜ chạm seam
  (loop=true vẫn giữ như 235 — file không bao giờ chạy tới cuối).
- **Quy ước đếm ô (kế thừa 218–236, GHI RÕ để T10 kiểm lại):** tone: 56 ô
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
  cùng phiên trình duyệt/engine đã ấm. Script: khối (0w) trong pan236.mjs
  VÔ ĐIỀU KIỆN; `out.warmup = {ran: true, frames, totalMs}` ghi lại từng pass
  để kiểm chứng.
- **Kỷ luật cờ DECODE + luật W1/DECODE hợp nhất (T2-226 §7, hiệu lực từ đợt 227):
  chỉ chạy việc nặng / ghi file khi cờ DECODE vắng 2 lần kiểm liên tiếp.**
  Mỗi lần chạy nặng/ghi: gate236.sh → sleep 10–15 s → gate236.sh lần 2 → mới chạy;
  đồng thời watcher poll cờ 2 s/lần suốt lúc chạy + kiểm gate ngay sau khi chạy
  xong. Watcher ghi flagwatch log ra `/tmp/round236-p2/` (không ghi vào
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
  `sh gate236.sh && cat >> LIMITS <<'EOF' ... EOF || exit 1` — gate và ghi nằm
  trong cùng một tiến trình shell, cách nhau mili-giây; sau mỗi lần ghi kiểm lại gate ngay
  trong cùng lệnh. **BÀI HỌC MỚI F-234-P2-1:** không lệnh ghi nào chạy khi lần kiểm gate
  gần nhất đã quá 60 s mà chưa kiểm lại — tuân thủ đầy đủ đợt này (mọi lệnh ghi/nặng đều kiểm gate trong cùng lệnh + 1 lượt riêng ngay trước).
  Đợt này 30+ nhóm kiểm gate (xem §7); 0 lần gate BÁO ĐỎ; 6/6 lần chạy nặng CÓ WATCHER không chồng lấn cờ
  DECODE (render, pan a, pan b, pan c, pan d, render lại — log /tmp trống/không có);
  analyze/max/warmup + unit/tsc/vite chạy double-gate KHÔNG watcher (việc nhẹ).
- **VIẾT LIMITS ĐỢT NÀY: KHÔNG dùng script write-limits** (bài học F-233-P2-2 —
  file script có mtime riêng có thể rơi vào cửa). LIMITS viết trực tiếp bằng
  lệnh exec heredoc có gate gắn abort thành nhiều lần ghi nhỏ (<10 KB/lần);
  gate sạch ngay trước mỗi lần ghi (trong cùng lệnh) + kiểm lại gate ngay sau
  mỗi lần ghi; mtime từng lần ghi đối chiếu với các cửa đã biết ở §7/§8.
- Script: `pan236.mjs` (+ khối warm-up chuẩn (0w) vô điều kiện), `render236.mjs`,
  `analyze236.py`, `max236.py`, `warmup236.py`, `gate236.sh` (kiểm 7 đường marker: 3 W1-ACTIVE + 4
  DECODE-MEASURING — repo + hidden + round236-t4 + repo-1/hidden_files),
  `watch-flag236.sh` (poll cờ 2 s/lần; kiểm 16 đường — siêu tập gồm round225–236-t4
  + 4 DECODE), `run-heavy236.sh` (chạy việc nặng + watcher theo PID, không bao giờ
  pkill -f — bài học F-224-P2-1) — xem §8.

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone 8 s — lần a (360/361 mẫu, #186, 09:00:11–09:00:58Z):** input −27,09 dBFS/kênh.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | prev mp3 L/R (dBFS) | Δprev−ren (mp3) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,09 / câm | **+0,020** / — | −27,09 / câm | **+0,021** / — |
| −0,5 | −27,78 / −35,43 | +0,044 / +0,045 | −27,78 / −35,44 | +0,046 / +0,044 |
| 0 | −27,09 / −27,09 | +0,017 / +0,034 | −27,09 / −27,09 | +0,018 / +0,035 |
| +0,5 | −35,44 / −27,78 | +0,037 / −0,004 | −35,43 / −27,78 | +0,041 / −0,003 |
| +1 | câm / −27,09 | — / +0,024 | câm / −27,09 | — / +0,025 |

→ Ngoài cửa sổ đầu: |Δ| ≤ **0,046 dB** (chính xác 0,045998 — ô mp3 pan −0,5 L).
**0/14 ô vượt 0,049 dB (lần a).** Δprev−lý thuyết ≤ 0,004 dB. Cửa sổ đầu
wav +0,019696 dB, mp3 +0,020763 dB (SẠCH — xem §3.4).

**Stereo tone 8 s — lần b (353/360 mẫu, #186, 09:01:18–09:02:06Z):** |Δprev−ren| ≤ **0,046 dB**
(chính xác 0,046243 — ô mp3 pan −0,5 R; wav −1: +0,018 — sạch; −0,5: +0,043/+0,042;
0: +0,017/+0,035; +0,5: +0,040/−0,004; +1: R +0,024; mp3 −1: +0,021 — sạch; mp3
−0,5 L +0,046/R +0,046; 0: +0,018/+0,033; +0,5: +0,040/−0,001; +1: R +0,028).
Δprev−lý thuyết ≤ 0,003 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).
**0/14 ô vượt 0,049 dB (lần b).**

**Stereo tone 8 s — lần c (352/355 mẫu, #186, 09:02:26–09:03:13Z):** |Δprev−ren| ≤ **0,046 dB**
(chính xác 0,045730 — ô mp3 pan −0,5 R; wav −1: +0,019 — sạch; −0,5:
+0,043/+0,040; 0: +0,014/+0,037; +0,5: +0,037/−0,004; +1: R +0,025; mp3 −1: +0,020
— sạch; mp3 −0,5 L +0,045/R +0,046; 0: +0,019/+0,038; +0,5: +0,041/−0,002; +1: R
+0,029). Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).
**0/14 ô vượt 0,049 dB (lần c).**

**Stereo tone 8 s — lần d (324/294 mẫu, #186, 09:03:37–09:04:25Z — LẦN CHẬM, xem §4):** |Δprev−ren| ≤ **0,049 dB**
(chính xác 0,049112 — ô mp3 pan −0,5 R; wav −1: +0,018 — sạch; −0,5:
+0,042/+0,046; 0: +0,016/+0,036; +0,5: +0,040/+0,003; +1: R +0,023; mp3 −1: +0,019
— sạch; mp3 −0,5 L +0,044/R **+0,049**; 0: +0,018/+0,035; +0,5: +0,042/−0,003; +1: R
+0,030). Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).
**1/14 ô vượt 0,049 dB (lần d — ô mp3 pan −0,5 R +0,049112, vượt 0,000112 dB).**
Lần d là lần chạy SẠCH (gate sạch trước/sau, không flagwatch log, 0 chồng lấn) — ô vượt KHÔNG
có căn cứ loại khỏi verdict. Đồng hồ lần d chậm sâu (0,57–0,84× — xem §4) nhưng số đo vẫn
HỢP LỆ (RMS lấy trên cửa sổ steady-state ở mỗi hold; ô vượt là ô đơn do nhiễu + mẫu ít —
n=26–34 mỗi hold thay vì 35–36).

→ **Ngoài cửa sổ đầu: 56 ô stereo, max toàn đợt CHÍNH XÁC 0,049112 dB**
(lần d, ô mp3 pan −0,5 R). **1/56 ô vượt 0,049 dB (vượt 0,000112 dB) — CHUỖI 0/56
GIỮ 0 (đợt thứ 2 liên tiếp không sạch, sau khi đứt 5 → 0 ở 235).** Tính cả cửa sổ đầu: 1/64 ô vượt (cùng max — cửa sổ đầu tone SẠCH cả
4 pass, max 0,020763 dB). Top 5 ô |Δ|: d mp3 −0,5 R +0,049112; d wav −0,5 R
+0,046468; b mp3 −0,5 R +0,046243; a mp3 −0,5 L +0,045998; c mp3 −0,5 R
+0,045730. Ô wav/mp3 pan −0,5 L/R vẫn là max 4/4 lần (0,046–0,049 dB đợt này;
30 lần 218–236: 0,041–0,052 dB) — dao động ngẫu nhiên, không lệch hệ thống.
**Biên đợt này −0,000112 dB (ÂM — vượt giới hạn, nhưng chỉ 0,000112 dB, sát hơn đợt 235
rất nhiều: 0,001857 dB); xem §6.1 (đề xuất F-218-P2-2 nới
lên ≤0,06 dB vẫn mở, parent phán — đợt này là bằng chứng trực tiếp thứ hai cho đề xuất đó:
giới hạn 0,049 dB nằm TRONG dải nhiễu lịch sử 0,041–0,052 dB của chính ô −0,5).**
P2 KHÔNG tự chạy lại lần d để thay số (chạy lại một lần sạch chỉ vì 1 ô vượt
là cherry-picking — tiền lệ 229–235 giữ nguyên số lần chậm-nhưng-đạt; lần này
lần VƯỢT cũng giữ nguyên để parent phán).

### 3.2. Video thật vid-audio-8s.mp4, cửa dài (single-playthrough, loop=false, hold 1,0 s, lấy 0,6 s cuối) — giới hạn đứng ≤0,12 dB

| pan | lần a prev L/R | lần a Δprev−ren L/R | lần b prev L/R | lần b Δprev−ren L/R | lần c prev L/R | lần c Δprev−ren L/R | lần d prev L/R | lần d Δprev−ren L/R |
|---|---|---|---|---|---|---|---|---|
| −1 | −27,13 / câm | **−0,014** | −27,11 / −111,15 | **−0,002** | −27,12 / câm | **−0,010** | −27,11 / −90,60 | **+0,004** |
| −0,5 | −27,81 / −35,47 | +0,017 / +0,013 | −27,78 / −35,45 | +0,039 / +0,029 | −27,81 / −35,47 | +0,017 / +0,015 | −27,87 / −35,56 | −0,051 / **−0,079** |
| 0 | −27,13 / −27,10 | −0,023 / +0,030 | −27,15 / −27,09 | −0,039 / +0,034 | −27,14 / −27,09 | −0,031 / +0,034 | −27,13 / −27,10 | −0,020 / +0,029 |
| +0,5 | −35,45 / −27,78 | +0,027 / +0,001 | −35,45 / −27,78 | +0,029 / −0,007 | −35,43 / −27,78 | +0,041 / −0,002 | −35,46 / −27,80 | +0,013 / −0,020 |
| +1 | câm / −27,09 | — / +0,025 | câm / −27,09 | — / +0,026 | câm / −27,08 | — / +0,041 | câm / −27,10 | — / +0,013 |

→ Ngoài cửa sổ đầu, trên 20 ô bước-pan (28 ô kênh): |Δ| max **0,079 dB** (chính xác
0,078828 — lần d pan −0,5 R); 20/20 ô bước-pan ≤0,079 dB ngoài cửa sổ đầu
(16/16 ô ngoài cửa sổ đầu). **≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,041 dB
(HẸP HƠN đợt 235: 0,061 dB).** KHÔNG còn ô vô hiệu nào.
**Tính cả cửa sổ đầu (đối chiếu): max toàn đợt 0,078828 dB — 0/32 ô kênh vượt
0,12 dB; 0/20 ô bước-pan vượt.**
Top 5 ô kênh (gồm cửa sổ đầu): d −0,5 R −0,078828; d −0,5 L −0,050874; c +1,0 R
+0,041301; c +0,5 L +0,041129; b +0,0 L −0,039347. Top 5 ô kênh NGOÀI cửa sổ
đầu: giống hệt (cửa sổ đầu vid max chỉ 0,013546 dB).
- Vid đợt này ồn hơn 235 (0,059 → **0,079 dB**) — đà 0,048 → 0,049 → 0,075 → 0,042 →
  0,059 → **0,079 dB**; ngưỡng xem lại 0,10 dB theo (b)-233 CHƯA bị chạm — không cần xem lại
  nguyên nhân đợt này, nhưng P2 ghi nhận đà tăng 3 đợt liên tiếp (0,042 → 0,059 → 0,079 dB)
  và biên chỉ còn 0,041 dB (xem §6.2). Lần d vid max 0,078828 dB đi cùng đồng hồ vid 0,57×
  (chậm sâu nhất đợt) — tương quan đồng hồ chậm ↔ sai số lớn LẦN NÀY CÓ chiều ở vid
  (khác 235: lần a vid 0,94× có max lớn nhất trong khi lần c chạy lại 0,97× có max nhỏ nhất —
  tương quan đã đổi chiều qua các đợt; xem §4). Lệch vid so với lý thuyết (ngoài cửa sổ đầu):
  −0,124..+0,015 dB (lớn nhất lần d pan −0,5 R −0,124 — cùng ô với max |Δ|; lần d mẫu ít,
  n=21–25 mỗi hold thay vì 35–36, nên RMS ồn hơn) — dấu đổi chiều qua các lần và các ô ở
  a/b/c, không phải lệch hệ thống.
- Lưu ý về ct (vị trí media): lần a vid ct cuối cửa sổ pan +1 là 4,98 s; các lần
  b/c/d là 4,81/4,70/2,87 s (xem F-227-P2-2). F-218-P2-1 vẫn sửa đúng
  (media vid 8 s không chạm cuối — ct-max mọi lần đều < 8,0 s; lần d ct-max 2,87 s còn
  cách xa cuối file).

### 3.3. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav 8 s, 7,3 s)

- **Lần a (438 mẫu) / b (433 mẫu) / c (430 mẫu) / d (303 mẫu): Dropout THỰC: 0**
  cả bốn lần (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound; first sound
  wall 32 / 24 / 64 / 84 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0; số thô
  (đếm cả cửa sổ đầu) cho 0/0/0/0.
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả bốn lần:
  lần a: −1 → +30,58 dB; −0,5 → +7,58 dB; 0 → +0,05 dB; +0,5 → −7,54 dB;
  +1 → −27,77 dB. Lần b: −1 → +30,40 dB; −0,5 → +7,60 dB; 0 → +0,03 dB;
  +0,5 → −7,63 dB; +1 → −27,95 dB (số sweep lần b lấy từ analyze236-results.txt).
  Lần c: −1 → +30,76 dB; −0,5 → +7,83 dB; 0 → +0,04 dB; +0,5 → −7,57 dB;
  +1 → −28,35 dB (số sweep lần c lấy từ analyze236-results.txt). Lần d: −1 → +29,99 dB;
  −0,5 → +7,66 dB; 0 → −0,11 dB; +0,5 → −8,00 dB; +1 → −24,68 dB.
  Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±25–31 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214–236; lần d +1 chỉ −24,68 dB
  vì n=5 mẫu trong bin cuối — mẫu ít do đồng hồ chậm.)

### 3.4. Cửa sổ đầu + F-220-P2-2 ĐÃ ĐÓNG (4/4 PASS SẠCH — RAMP KHÔNG TÁI DIỄN, ĐỢT SẠCH THỨ 7 LIÊN TIẾP)

**Cửa sổ đầu (pan −1) — CHÍNH XÁC 6 chữ số:**

| ô cửa sổ đầu | lần a | lần b | lần c | lần d | 227a (lạnh, đối chứng) | 227w (ấm, thí nghiệm) |
|---|---|---|---|---|---|---|
| tone wav −1 L | +0,019696 (sạch) | +0,018116 (sạch) | +0,019346 (sạch) | +0,018473 (sạch) | +0,019540 | +0,018173 |
| tone mp3 −1 L | +0,020763 (sạch) | +0,020599 (sạch) | +0,019653 (sạch) | +0,018824 (sạch) | +0,022055 | +0,020467 |
| vid −1 L | **−0,013546 (sạch)** | **−0,002236 (sạch)** | **−0,010067 (sạch)** | **+0,004168 (sạch)** | **−0,211298 (LỆCH LỚN)** | **−0,017829 (sạch)** |

- **F-220-P2-2 — ĐÃ ĐÓNG theo quyết parent (k)-231 thật.** Đợt này là đợt
  sạch thứ 7 liên tiếp cho cửa sổ đầu (230, 231, 232, 233, 234, 235, 236 — 4/4 pass ấm sạch mỗi đợt;
  vid −0,014/−0,002/−0,010/+0,004 dB; max 0,013546 dB — xa giới hạn vid 0,12 dB).
  **Bằng chứng cộng dồn:** 36/37 pass ấm liên tiếp có cửa sổ đầu vid sạch (227w
  −0,018; 228 a–d; 229 b–d; 230 a–d; 231 a–d; 232 a–d; 233 a–d; 234 a–d; 235 a–d; 236 a–d — dải −0,054..+0,033 dB);
  1/37 vượt giới hạn vid 0,12 dB (229a −0,203458 dB); 0/37 vượt cả ngưỡng tone
  0,049 dB. P2 KHÔNG còn watch F-220-P2-2 từ đợt 232 — chỉ báo cửa sổ đầu như một
  phần của số đo chuẩn. **Lưu ý mới:** lần d vid cửa sổ đầu DƯƠNG (+0,004168 dB)
  trong khi 230–235 hầu hết âm — dấu đổi chiều qua các lần, dao động ngẫu nhiên,
  không phải ramp (ramp 227a là −0,211 dB âm lớn).
- **Cơ chế ramp (đối chứng):** hồ sơ leo mức 12 mẫu đầu case vid lần a đợt 236:
  1 mẫu đầu câm (t=0,01 s, ct=0,00) → −45,98 → −41,37 → −36,56 → −34,54 →
  −32,34 → −30,80 → −30,17 → −29,05 → −28,42 → −28,27 → −28,02 (t=0,19 s,
  ct=0,18 s) — leo NHANH, kết thúc trước cửa sổ đo [0,4, 1,0] s; đối chứng 227a lạnh:
  2 mẫu đầu câm tới t=0,19 s, còn ở −28,47 dB ở t=0,41 s (ct=0,15 s — đuôi leo lọt cửa
  sổ đo). Warm-up dời đợt leo về trước cửa sổ đo ở 36/37 pass ấm liên tiếp.

### 3.5. Loại trừ cửa sổ đầu khỏi max verdict — ÁP DỤNG TỪ 230 (quyết (k)-229)

**Số liệu (tính bằng max236.py, cùng phương pháp, 6 chữ số):**

| chỉ số | NGOÀI cửa sổ đầu (verdict 236) | GỒM cửa sổ đầu (đối chiếu) | chênh |
|---|---|---|---|
| tone max toàn đợt | 0,049112 dB (d, mp3 −0,5 R) | 0,049112 dB (d, mp3 −0,5 R) | 0 |
| tone ô vượt 0,049 dB | **1/56** | **1/64** | 0 |
| vid max toàn đợt | 0,078828 dB (d, −0,5 R) | 0,078828 dB (d, −0,5 R) | 0 |
| vid ô vượt 0,12 dB | 0/28 kênh; 0/16 bước-pan | **0/32 kênh; 0/20 bước-pan** | 0 |

- **Hệ quả trực tiếp:** dưới loại trừ (k)-229, tone đợt 236 KHÔNG ĐẠT (1/56 ô vượt);
  vid ĐẠT (0/28, max 0,078828 dB). Dưới cách tính (ii) cũ, cả hai cũng cho CÙNG verdict
  tone (1/64) và vid (0/32). **Verdict P2 đợt này đứng trên loại trừ — KHÔNG ĐẠT
  (xem đầu file).** Như 235: ô vượt nằm NGOÀI cửa sổ đầu nên loại trừ không cứu được verdict — đúng như thiết kế của
  quy tắc: loại trừ chỉ bảo vệ khỏi artefact ramp cửa sổ đầu, không che nhiễu ở các
  hold sau.

### 3.6. Render đối chiếu (render.js thật, đo bằng measure213.py) — 6/6 OK (#186)

- r236-pm1 (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r236-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-235 từng số (≤ 0,01 dB mọi case chung)** (6 spec — render không đổi
  từ đợt 213 về MỨC; render.js md5 ĐỔI trong đợt — xem §5; **P2 render LẠI với file
  mới 2e5b46b2: byte-identical cả 6 spec** — xem §5). Bỏ 10 spec mono (dừng theo dõi mono).
- **Đối chiếu chéo P1-236:** P1-236 đang làm việc trong lúc P2 đo (audio.ts + render.js đổi
  md5 09:03:17–09:03:21Z — xem §5); P2 không dùng file của luồng khác làm nguồn quyết (chỉ ghi nhận
  P1 hoạt động trong khung render.js/audio.ts đổi md5 — xem §5). T10 đối chiếu khi đủ cờ.

### 3.7. UI hồi quy (pan236a/b/c/d, Chromium thật, vite preview 5193) — PASS 5/5 ×4 lần

1. Bundle đã build: 0 lần `createStereoPanner` (cả bốn lần chạy; md5 đầy đủ
   `15532c1a53ee3ff2818811b5298c1b41`, xem §4/F-216-P2-5 — bundle tại lúc đo;
   dist rebuild sau đó, xem §5).
2. MixerPanel hiện (không chọn clip).
3. UI kéo Pan track Video 1 = 0,5 trong store (hook=0,5).
4. Nhãn hàng pan đổi R50 (store → UI).
5. UI kéo Pan track về 0 (trả lại trạng thái, hook=0).

### 3.8. Input RMS thật (decodeAudioData, cả bốn lần chạy — giống hệt nhau)

- stereo-wav 8 s: ch=2, dur=8,00 s, L=R=0,0442 (−27,09 dBFS).
- stereo-mp3 8 s: ch=2, dur=8,00 s, L=0,0442 (−27,09 dBFS), R=0,0442 (−27,09 dBFS).
- vid-mp4 (8 s): ch=2, dur=8,00 s, L=0,0441 (−27,11 dBFS), R=0,0442 (−27,10 dBFS).

## §4. Bài học phương pháp — F-227-P2-2 + kỷ luật gate F-227-P2-1 + đánh giá tách pha (A)

- **F-227-P2-2 — Đồng hồ media: warm-up CẢI THIỆN MỘT PHẦN, CHƯA TRIỆT ĐỂ —
  GIỮ MỞ.** Bằng chứng (ct-max / thời gian wall; tỉ lệ ≈ tốc độ đồng hồ):
  - tone steps (6,0 s wall): a 6,02/5,99 s (1,00/1,00×); b 5,82/6,02 s
    (0,97/1,00×); c 5,78/5,93 s (0,96/0,99×); d 5,03/4,58 s (0,84/0,76×).
  - sweep (7,3 s wall): a 7,34 s (1,00×); b 7,23 s (0,99×); c 7,15 s
    (0,98×); d 4,83 s (0,66×).
  - vid (5,0 s wall): a 4,98 s (0,99×); b 4,81 s (0,96×); c 4,70 s
    (0,94×); d 2,87 s (0,57×).
  - **Toàn đợt (lần sạch): 0,57–1,00×** (235: 0,86–0,99×; 234: 0,57–1,00×; 233: 0,55–1,00×; 232: 0,53–1,00×; 231: 0,57–0,82×; 230:
    0,54–1,00×; 229: 0,50–1,00×; 228: 0,55–0,99×; 227 chuẩn: 0,53–0,85×).
    **Đợt này 3/4 pass sạch đạt ≥0,90× mọi case (a, b, c) — BẰNG 235
    (3/4) nhưng CHƯA ĐỦ tiêu chí đóng** (cần 2 đợt liên tiếp cả 4 pass ≥0,90× mọi
    case — pass d wav-steps 0,84× + mp3-steps 0,76× + sweep 0,66× + vid 0,57× làm hỏng).
    Pass d chậm dù gate sạch + KHÔNG cờ nào hiện trong lúc chạy (watcher log trống,
    gate trước/sau sạch, 0 chồng lấn DECODE — xem §4.3) — tải nền không xác định được luồng.
    Khung rAF tương quan chặt với ct-max:
    a 360/361/438/300 khung; b 353/360/433/291; c 352/355/430/291; d
    324/294/303/188 — lần nào ít khung thì ct-max thấp. Trong mỗi hold, ct tăng
    đơn điệu, không pause — media chạy đều chậm, không phải dừng hẳn.
  - **QUAN SÁT MỚI: pass d chậm 4/4 case, và chậm DẦN trong pass** (steps wav 0,84× →
    mp3 0,76× → sweep 0,66× → vid 0,57× — tải tăng dần trong lúc pass d chạy
    09:03:37–09:04:25Z). 3 đợt trước pass chậm TẬP TRUNG ở pass c (233: vid pass c 0,55×;
    234: vid pass c 0,57×; 235: tone steps + sweep pass c chạy lại 0,86×); đợt này pass
    chậm ĐỔI SANG pass d — pass chậm XOAY VÒNG (c 3 đợt rồi d 1 đợt), không cố định ở
    một pass. Nguyên nhân chưa xác định (không cờ nào hiện trong lúc pass d chạy;
    P3 chưa mở DECODE trong khe 10 phút đầu — xem §4.3; tải có thể từ các luồng khác
    đo/chạy nặng không cắm cờ, hoặc chính Chromium/vite — P2 không kết luận chủ).
    P2 ghi nhận để T5/T10 đối chiếu lịch chạy của P1/P3/T4/T8 trong khung 09:03:37–09:04:25Z.
  - **Kết luận TRUNG THỰC:** warm-up khắc phục được phần chậm do cold-start, nhưng
    KHÔNG bảo vệ khỏi tải đồng thời trong lúc đo — pass d là bằng chứng mới:
    chậm 0,57–0,84× mà không có cờ DECODE/W1 nào và không chồng lấn P3 (xem §4.3).
    **Đồng hồ chậm là hệ quả của tải hệ thống, không chỉ cold-start — cùng kết luận đợt 228/229/230/231/232/233/234/235.**
    Số đo vẫn HỢP LỆ (RMS lấy trên cửa sổ steady-state ở mỗi hold; tone 1/56 ô vượt là ô đơn do nhiễu + mẫu ít —
    xem §3.1; vid max 0,079 dB, biên 0,041 dB). **KHÔNG chạy lại pass d** (mọi ô vid trong giới hạn;
    ô tone vượt là số thật của lần sạch; chạy lại chỉ để thay số thì là cherry-picking — xem §3.1).
    Hành động sang 237: tiếp tục theo dõi; **tiêu chí đóng đề xuất (parent phán):
    2 đợt liên tiếp mà cả 4 pass sạch đều ≥0,90× mọi case** — chưa đợt nào 227–236 đạt.
  - **Tương quan đồng hồ–sai số:** lần d (vid 0,57×) có vid max lớn nhất đợt
    (0,078828 dB) và tone max lớn nhất đợt (0,049112 dB — ô vượt duy nhất) — lần này tương quan CÓ chiều
    (chậm → ồn hơn) ở CẢ tone lẫn vid; nhưng lần b (0,96–1,00×, gần 1,00×) lại có tone max
    lớn thứ 3 đợt (0,046243 dB) trong khi lần a (0,99–1,00×) có tone max nhỏ nhất
    (0,045998 dB) — tương quan không đơn điệu tuyệt đối; số đo vẫn hợp lệ.
    Cơ chế ồn khi chậm: cửa sổ đo ct-based nhưng mẫu ít (vid lần d n=21–25/hold thay vì
    35–36) → RMS ước lượng ồn hơn → |Δ| lớn hơn; đồng thời Δprev-lý thuyết lần d vid −0,5
    đạt −0,124 dB (xem §3.2) — lệch khỏi mô hình lý thuyết, không chỉ nhiễu analyser.

### 4.3. Đánh giá thử nghiệm tách pha (A) — ÁP DỤNG LẦN ĐẦU Ở 236 (parent CHẤP NHẬN ở (l)/(n)-235)

**Số đo thời gian THỰC đợt này (giờ Z, đều có bằng chứng file/mtime):**

| pha P2 | bắt đầu–kết thúc | wall | ghi chú |
|---|---|---|---|
| render đối chiếu | 08:59:38–08:59:48 | 10 s | sạch, không cờ |
| pan-a | 09:00:11–09:00:58 | 47 s | sạch |
| pan-b | 09:01:18–09:02:06 | 48 s | sạch |
| pan-c | 09:02:26–09:03:13 | 47 s | sạch |
| pan-d | 09:03:37–09:04:25 | 48 s | sạch, NHƯNG chậm 0,57–0,84× (xem §4) |
| analyze + max + warmup (nhẹ) | 09:04:44–09:04:55 | ~11 s | sạch |
| unit + tsc + vite (nhẹ/nặng vừa) | 09:05:26–09:06:10 | ~44 s | sạch |
| render chạy lại (kiểm render.js mới) | 09:06:48–09:06:56 | 8 s | sạch |

- **Pha đo nặng P2 (render + 4 pass): từ lần nặng đầu 08:59:38 tới lần pass cuối
  09:04:25 = 287 s (4m47s).** Trong đó: việc nặng CÓ ÍCH = render 10 + a 47 + b 48
  + c 47 + d 48 = **200 s (3m20s)**; việc nặng PHÍ = **0 s**; chờ bị chặn = **0 s**;
  khe gate giữa các lần ≈ 87 s (double-gate + sleep 10–15 s mỗi lần).
  **Chi phí chồng lấn = 0 s = 0% thời gian pha đo (235: 871 s = 76%).**
  Cả 5 lần nặng đều nằm trong khe 10 phút đầu của đợt (đợt mở ~08:58Z — P2 spawn
  08:58:33Z; khe 10 phút ≈ 08:58–09:08Z; lần nặng cuối kết thúc 09:04:25Z — còn biên
  ~3,5 phút trước khi khe đóng).
- **Phía P3:** P2 không quan sát được cửa DECODE nào trong lúc làm việc (0 cửa — xem §7);
  gate P2 sạch liên tục 08:59:13–09:08:46Z. P3 có tuân thủ "không mở DECODE trong 10 phút đầu"
  hay không — P2 xác minh GIÁN TIẾP: 0 lần chạy P2 nào chồng lấn + 0 phút chờ + watcher
  2 s/lần trống cả 6 lần nặng → P3 KHÔNG mở DECODE trong khe đó (hoặc mở mà P2 không thấy —
  watcher kiểm 16 đường marker, siêu tập; P2 ghi nhận giới hạn xác minh này để T10 đối chiếu
  với log marker của P3-236). Tiêu chí (4) "0 lần pass P3 phải chờ tải >5 phút do luồng khác" —
  P2 KHÔNG phán được (cần báo cáo P3-236).
- **Đánh giá từng tiêu chí (A) ở 236:**
  - (1) 0 lần chạy P2 chồng lấn DECODE — **ĐẠT** (0/5 lần chồng lấn; 235: 1/5).
  - (2) 0 phút P2 chờ DECODE — **ĐẠT** (0 phút chờ; 235: 822 s).
  - (3) Cả 4 pass P2 ≥0,90× mọi case — **KHÔNG ĐẠT** (chỉ 3/4 pass; pass d 0,57–0,84×).
  - (4) 0 lần pass P3 phải chờ tải >5 phút — **CHỜ P3-236 BÁO CÁO** (P2 không phán).
  - **Kết luận: (A) THÀNH CÔNG VỀ MẶT CƠ CHẾ (loại được chồng lấn + chờ — tiết kiệm
    871 s so với 235, 0 lần chạy lại, 0 lần chạy phí), NHƯNG KHÔNG ĐỦ để đóng F-227-P2-2 —
    pass d chậm mà không có DECODE nào là bằng chứng trực tiếp: tải nền KHÔNG-PHẢI-P3 cũng
    làm chậm đồng hồ.** Tách pha là điều kiện CẦN, chưa chắc là điều kiện ĐỦ — đúng caveat
    P2 đã ghi ở §4.3 đợt 235.
- **Đề xuất sang 237 (P2 đề xuất, parent quyết):**
  - **GIỮ (A)** (không quay lại chồng lấn tự do — (A) đã chứng minh loại được 100% chi phí
    chồng lấn/chờ; bỏ (A) thì 235 lặp lại).
  - **CHƯA áp dụng (B)** (khe đo riêng bằng marker) — (B) chỉ khóa thêm P3, mà pass d chứng
    minh tải gây chậm KHÔNG phải từ P3; (B) không giải quyết được tải nền khác.
  - **Hành động mới đề xuất: ĐIỀU TRA TẢI NỀN trong khung pass chậm** — T10/T5 đối chiếu lịch
    chạy của mọi luồng trong khung 09:03:37–09:04:25Z (P1 sửa audio.ts/render.js 09:03:17–09:03:21Z
    ngay trước pass d — có thể liên quan; T4/T8 đo nặng lúc đó không; P3 làm gì trong khe).
    Nếu xác định được nguồn tải, mới xét biện pháp (B-mở-rộng: slot đo riêng cho MỌI luồng nặng,
    không chỉ P3) hoặc dời pass đo của P2 khỏi khung tải cao.
  - **Tiêu chí đóng F-227-P2-2 GIỮ NGUYÊN** (2 đợt liên tiếp cả 4 pass ≥0,90× mọi case).
- **Kỷ luật gate — BÀI HỌC BẮT BUỘC F-227-P2-1: ÁP DỤNG ĐẦY ĐỦ, CÓ BẰNG CHỨNG
  HIỆU QUẢ MỚI.** Mọi lệnh exec nối gate + chạy nặng đợt này đều dùng `&&`
  (gate fail thì dừng toàn bộ lệnh); đồng thời kiểm gate BẰNG LƯỢT EXEC RIÊNG
  trước mỗi lần chạy nặng (30+ nhóm gate — xem §7). **0 lần gate BÁO ĐỎ đợt này**
  (khác 235: 1 lần sau pan-c). **Quy tắc mới từ 235 ((h)-234): kiểm marker theo từng pha/lần chạy** — đợt này P2 kiểm
  gate gắn abort trong CÙNG lệnh với mỗi lần ghi LIMITS (xem §2); 0 lần ghi
  LIMITS nào rơi vào cửa (xem §7/§8 — đợt thứ 2 liên tiếp 0 lần ghi trong cửa sau 235).
- **F-220-P2-2 — ĐÃ ĐÓNG (xem §3.4):** 36/37 pass ấm liên tiếp sạch; đợt này là
  đợt sạch thứ 7 liên tiếp — P2 không còn watch từ đợt 232.

## §5. Baseline + test (P2 không sửa code repo — nhưng code ĐỔI trong đợt, xem dưới)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, chạy từ gốc repo theo đúng hướng dẫn trong file;
  09:05:26Z, boot #186; chạy 1 lần — output đã ghi đủ "22 nhóm assert PASS").
- `tsc --noEmit` (apps/web): **0 lỗi** (09:05:30–09:06:00Z, ~30 s, boot #186).
- `vite build` (apps/web): **PASS, built in 6,75 s** (09:06:02–09:06:10Z, boot #186)
  — dist byte-identical với bản rebuild trong đợt (cùng tên file + cùng md5 đầy đủ — xem dưới).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:640 `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`);
  tally 42 (giữ nguyên như 235 — không đo lại vì P2 không sửa code).
- Code đo (kiểm 09:06:21Z (#186)):
  `audioEngine.ts` (apps/web/src/lib) `62a92638ba95ea19d75da66f7f852768` — KHỚP 213–236;
  `audioEngine212P2.test.ts` `1ed5eb38bd76fd346b3de201b46795ab` — KHỚP 213–236;
  `preview.tsx` (apps/web/src/preview.tsx) `4ee771972f3d282fb7c5d9d695736c4c` (đầu-8 `4ee77197` — khớp tree-md5.txt của T4-216,
  không đổi từ đợt 212); `audiomix.js` (server/render/src) `77141c00e800813df727d8dde24f3cc9` — KHỚP 213–236.
- **`packages/video-spec/src/audio.ts` ĐỔI md5 trong đợt 236: `1c106129` (đợt 235) →
  `e703111404d8b5e3702a3ed3d12402e1` (22.233 B, mtime 2026-12-05 09:03:21Z — trong lúc
  P2 đang ở khe giữa pan-c (kết thúc 09:03:13Z) và pan-d (bắt đầu 09:03:37Z)).** P2 KHÔNG sửa file
  này (mọi lần ghi của P2 đều ở hidden_files/round236-p2, /tmp/round236-p2 và LIMITS này).
  Tác giả chưa xác định chắc chắn từ các LIMITS 236 đã nộp (không luồng nào nộp cờ lúc P2 kiểm
  09:06:21Z); P1-236 đang làm việc Audio Mixer trong đợt này (brief P1-236: tiếp tục mixer theo
  GAP §-1) — P2 chỉ ghi nhận khả năng, KHÔNG kết luận tác giả; parent/T10 xác định nếu cần.
  **Ảnh hưởng tới đo P2: KHÔNG TRỰC TIẾP ĐO ĐƯỢC, NHƯNG CẦN LƯU Ý** — audio.ts là nguồn của
  `audio.ts` trong packages/video-spec (chuỗi gain/balance mà preview dùng? — P2 không xác minh
  được đường dẫn import chính xác trong đợt; vite preview phục vụ dist B1Jbdgz2 đã build TRƯỚC
  khi audio.ts đổi, nên 4 pass pan của P2 đều đo trên build cũ — xem dưới; P2 ghi nhận để
  T10/P1 đối chiếu xem audio.ts mới có đổi hành vi balance không).
- **`server/render/src/render.js` ĐỔI md5 trong đợt 236: `4cab2d07` (đợt 235) →
  `2e5b46b21b70d9b2556c1d85c164d440` (130.148 B, mtime 2026-12-05 09:03:17Z — cùng khung
  4 giây với audio.ts, giữa pan-c và pan-d).** P2 KHÔNG sửa file này.
  Tác giả chưa xác định chắc chắn; P1-236 đang làm việc render trong đợt này — P2 chỉ ghi nhận
  khả năng, KHÔNG kết luận tác giả; parent/T10 xác định nếu cần. **Ảnh hưởng tới đo P2: KHÔNG —
  P2 đã render LẠI toàn bộ 6 spec với file mới (09:06:48–09:06:56Z, gate sạch): byte-identical
  cả 6 spec so với bản render bằng file cũ** (md5 file render236-results.json không đổi:
  `42e854b8…`; xem §3.6); file đổi nhưng hành vi đo được không đổi ở các spec P2 dùng.
  P2 ghi nhận để T10/parent đối chiếu với P1-236 khi P1 nộp cờ. **Đây là đợt thứ 3 liên tiếp
  render.js đổi md5 giữa đợt (234: 2664d822 → ae312256; 235: ae312256 → 4cab2d07;
  236: 4cab2d07 → 2e5b46b2) — mẫu lặp, đáng để T10/parent hỏi P1 về
  quy trình sửa render.js giữa đợt. audio.ts đổi cùng khung giờ với render.js (09:03:17Z +
  09:03:21Z) — cùng một lần sửa của cùng một luồng, nhiều khả năng P1-236.**
- Dist (kiểm trực tiếp bằng md5sum, trước và sau vite build): lúc 4 pass pan chạy,
  dist là `index-B1Jbdgz2.js` `15532c1a53ee3ff2818811b5298c1b41` (1.777.702 byte —
  cùng file/md5 với 235); **sau đó dist REBUILD thành `index-Be6dw1tm.js`
  `741a2b93f309a4d6904336a908ededae` (1.778.022 byte, +320 B) trong khoảng
  09:04:25–09:06:02Z** (P2 phát hiện ở lần kiểm 09:06:02Z — md5sum trước khi P2 chạy
  vite build đã cho Be6dw1tm; vite build của P2 09:06:02–09:06:10Z tái tạo đúng
  Be6dw1tm byte-identical — build xác định từ source hiện tại). `index-Cx8dFzfR.css`
  `0cd00207f1c42c55ce26357baad476ee` (70.163 byte) — KHÔNG đổi. 0 `createStereoPanner`
  (cả hai build). **Ảnh hưởng tới đo P2: KHÔNG** — cả 4 pass pan đều chạy khi dist còn
  là B1Jbdgz2 (mỗi pass đều báo bundle B1Jbdgz2 `15532c1a…` trong log); rebuild xảy ra
  SAU khi pan-d kết thúc (09:04:25Z). Nhưng P2 ghi nhận: **số đo đợt 236 là số của build
  B1Jbdgz2 (source trước 09:03:17Z), KHÔNG phải build Be6dw1tm (source sau khi P1 sửa
  audio.ts)** — nếu audio.ts mới đổi hành vi balance, P2-237 sẽ đo trên build mới và
  cần đối chiếu với số 236.
- `git status` không chạy được trong VM này (fatal: not a git repository)
  — không dùng làm bằng chứng; bằng chứng "P2 không sửa code" là md5 các
  file trên (trừ audio.ts + render.js — xem trên, do luồng khác sửa) + mọi lần ghi của tôi đều ở
  hidden_files/round236-p2 và docs/PHASE9_ROUND236_P2_LIMITS.md.

## §6. Giới hạn / nợ sang P2-237

1. **Giới hạn stereo đứng 0,049 dB: ĐỢT NÀY 1/56 ô VƯỢT — CHUỖI 0/56 GIỮ 0
   (đợt thứ 2 liên tiếp không sạch).**
   Max đợt này 0,049112 dB (lần d, mp3 pan −0,5 R — lần SẠCH, không chồng lấn, nhưng đồng hồ
   chậm 0,57–0,84×).
   Ô wav/mp3 pan −0,5 L/R vẫn là max 4/4 lần (0,046–0,049 dB đợt này;
   30 lần 218–236: 0,041–0,052 dB) — dao động ngẫu nhiên quanh ~0,046 dB, không lệch hệ
   thống. **Giới hạn 0,049 dB đang NGANG mức nhiễu analyser và NẰM TRONG dải nhiễu
   lịch sử (0,041–0,052 dB)** — ô đơn vượt 0,000112 dB là điều thống kê sẽ lặp lại
   (đã có lần chồng lấn vượt ở 230/234; lần sạch vượt ở 235 (0,001857 dB) + 236 (0,000112 dB)
   — 2 đợt liên tiếp lần sạch vượt; P2 ghi nhận, không giấu). Nếu parent muốn biên an toàn
   thì nới lên ≤0,06 dB (đề xuất cũ F-218-P2-2, vẫn mở — đợt này là bằng chứng trực
   tiếp thứ hai ủng hộ) hoặc giữ nguyên và chấp nhận chuỗi đứt/gián đoạn do nhiễu. P2 không tự quyết.
   **Hành động 237: giữ nguyên giới hạn cho tới khi parent phán (không tự nới); tiếp
   tục đo 4 pass như cũ để tích lũy phân phối ô −0,5.**
2. **Vid max đợt này 0,078828 dB — biên 0,041172 dB so với giới hạn 0,12 dB
   (HẸP HƠN đợt 235: 0,060979 dB).** Đà 0,048 → 0,049 → 0,075 → 0,042 → 0,059 →
   **0,079 dB** tăng 3 đợt liên tiếp; ngưỡng xem lại 0,10 dB theo (b)-233 CHƯA bị chạm — không cần xem lại
   nguyên nhân đợt này. P2 theo dõi tiếp ở 237; nếu vượt 0,10 dB thì xem lại theo
   quyết (b)-233. Lưu ý: vid max đợt này đến từ pass d chậm (0,57×) — nếu tải nền được
   khắc phục, vid max có thể hạ về ~0,04 dB như pass a–c đợt này.
3. **Media tone 8 s (F-221-P2-1):** đã sửa xong — dùng tiếp tone-stereo-8s.wav/mp3
   cho các đợt sau (đo steps 6,0 s / sweep 7,3 s < 8,0 s, còn biên ≥0,7 s). Không
   cần làm lại trừ khi thời gian đo tone thay đổi.
4. **Media vid 8 s (F-219-P2-1):** đã sửa xong — dùng tiếp vid-audio-8s.mp4 cho
   các đợt sau (đo 5,0 s < 8,0 s, còn biên 3,0 s). Không cần làm lại trừ khi
   thời gian đo vid thay đổi.
5. **Cửa sổ đầu vid có ramp (F-220-P2-2): ĐÃ ĐÓNG theo quyết parent (k)-231 thật**
   (§3.4) — đợt sạch thứ 7 liên tiếp ở 236 (36/37 pass ấm liên tiếp sạch; 1/37
   vượt giới hạn vid 0,12 dB là 229a). P2 không còn watch từ đợt 232; cửa sổ đầu
   vẫn báo như một phần của số đo chuẩn.
6. **Đồng hồ media chạy chậm (F-227-P2-2): GIỮ MỞ** (xem §4): pass d chậm 0,57–0,84×
   dù 0 chồng lấn DECODE + gate sạch + không cờ; chỉ 3/4 pass đạt ≥0,90× mọi case.
   Toàn đợt (lần sạch) 0,57–1,00×. Theo dõi ở 237; tiêu chí đóng đề xuất ở §4
   (2 đợt liên tiếp cả 4 pass ≥0,90× mọi case — parent phán). **Thử nghiệm tách pha
   (A): áp dụng lần đầu ở 236 (xem §4.3 — cơ chế thành công, đồng hồ chưa đạt;
   GIỮ (A), CHƯA áp dụng (B), điều tra tải nền trong khung pass chậm).**
7. **Cờ DECODE/W1 mở giữa lúc chạy nặng:** đợt này P2 CÓ 0 lần chồng lấn — xem
   **§7 (0 cửa W1 + 0 cửa DECODE trong lúc P2 làm việc)**. Đây là đợt đầu tiên kể từ
   232 P2 có 0 cửa trong lúc làm việc (233: 1 DECODE; 234: 1 W1 + 1 DECODE; 235: 1 W1 + 2 DECODE).
8. **Sự cố W1 riêng: 0** — không có sự cố tự báo nào đợt này (khác 234/235 mỗi đợt 1 sự cố).
9. **Mono: ĐÃ DỪNG** theo (d2)-219 — không đo lại trừ khi parent yêu cầu (không có số
   mono mới đợt này; render bỏ 10 spec mono).
10. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
    + play + kéo slider track/clip lúc đang phát) — nợ từ 215, giữ nguyên.
11. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
12. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
    chưa đo lại bằng media thật đợt này (ngoài phạm vi (e)).
13. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
    (@playwright/test không được cài — như đợt 213–236);
    selector đã xác minh live bằng playwright-core thay thế (đợt 213; đợt này chỉ
    hồi quy UI tối thiểu 5/5 ×4).
14. Quy tắc loại trừ cửa sổ đầu khỏi max ((k)-229) áp dụng đợt này; max luôn kiểm
    chính xác 6 chữ số thập phân, không chỉ số làm tròn (F-219-P2-2) + quy ước đếm
    ô ghi rõ ở §2 + số gồm-cửa-sổ-đầu báo song song để đối chiếu.
15. **Biện pháp ghi LIMITS đợt này: KHÔNG dùng script write-limits (bài học F-233-P2-2);
    viết trực tiếp bằng lệnh exec heredoc có gate gắn abort thành nhiều lần ghi nhỏ (chunk 1: 6.365 B;
    các chunk sau ≤9.870 B — chunk §4 lớn nhất 9.870 B, vẫn < mức 10.240 B); gate sạch ngay trước + ngay sau mỗi lần ghi — 0 lần ghi nào rơi vào cửa (xem §7/§8).** Giữ biện pháp này sang 237.
    **Đính chính trong lúc viết:** P2 tự phát hiện 3 số sweep ở §3.3 ghi sai khi soạn (lần b +0,5:
    −7,64 → −7,63 dB; lần c +0,5: −7,41 → −7,57 dB; lần c +1: −28,03 → −28,35 dB) — đã đối chiếu
    lại analyze236-results.txt và sửa bằng 2 lần sửa nhỏ có kiểm gate trước (gate sạch 09:08:27Z +
    09:08:40Z; xem §7); các số khác trong §3 đã đối chiếu trực tiếp từ analyze/max/warmup nên không
    cần sửa thêm. P2 ghi đính chính tại đây thay vì giấu (tiền lệ 235: đính chính công khai trong LIMITS).
16. **render.js đổi md5 trong đợt lần thứ 3 liên tiếp + audio.ts đổi cùng khung giờ (xem §5):** P2 không sửa;
    tác giả chưa xác định (nhiều khả năng P1-236); render lại với file mới byte-identical nên không ảnh hưởng
    đo. T10/parent đối chiếu với P1-236. **Số đo đợt 236 là số của build B1Jbdgz2 (source trước
    09:03:17Z), KHÔNG phải build Be6dw1tm (source sau khi audio.ts đổi)** — P2-237 đo trên build mới
    cần đối chiếu với số 236.
17. **aggregate-234 + GAP đổi trong lúc P2 đo (xem §1):** aggregate-234 61.380 B / 3ecd4bd9 →
    61.789 B / 006b7c5d (09:00:57Z); GAP 1.662.337 B / 917a7a44 → 1.668.249 B / 5f602483
    (09:01:47Z). P2 chỉ ghi nhận trạng thái đĩa ở hai thời điểm, KHÔNG phán tranh chấp tác giả 234 —
    parent/T10 phán.

## §7. W1 + giới hạn tự kiểm

- **W1: 0 CỬA trong lúc P2 làm việc — 0 sự cố.** P2 kiểm 7 đường marker
  (`repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE` +
  `hidden_files/round236-t4/W1-ACTIVE` + 4 cờ DECODE-MEASURING: hidden +
  repo-1 + round236-t4 + repo-1/hidden_files) ở đầu MỌI lệnh nặng
  (gate236.sh, trong cùng lệnh), theo quy tắc đứng (p2)-218 + bài học F-218-P1-1 +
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
  watch-flag236.sh kiểm 16 đường (thêm round225–235-t4 W1 + round236-t4 DECODE) — tập kiểm của watcher
  là siêu tập, an toàn hơn.
- **Không cửa W1 nào trong lúc P2 làm việc. Không cửa DECODE nào trong lúc P2 làm việc.**
  (Đợt đầu tiên kể từ 232 P2 có 0 cửa trong lúc làm việc.)
- Các lần kiểm (giờ Z, đều lượt exec riêng hoặc đầu lệnh nặng):
  #0 08:59:13 (setup — kiểm 7 marker, sạch),
  #1a 08:59:21 (riêng, trước render) + #1b 08:59:23/08:59:38 (chạy render; gate sau 08:59:48 sạch),
  #2a 08:59:54 (riêng, trước pan-a) + #2b 08:59:56/09:00:11 (chạy pan236a; gate sau 09:00:58 sạch),
  #3a 09:01:01 (riêng, trước pan-b) + #3b 09:01:03/09:01:18 (chạy pan236b; gate sau 09:02:06 sạch),
  #4a 09:02:10 (riêng, trước pan-c) + #4b 09:02:11/09:02:26 (chạy pan236c; gate sau 09:03:13 sạch),
  #5a 09:03:20 (riêng, trước pan-d) + #5b 09:03:22/09:03:37 (chạy pan236d; gate sau 09:04:25 sạch),
  #6a 09:04:39 (riêng, trước analyze) + #6b 09:04:44/09:04:54 (chạy analyze/max/warmup; gate sau 09:04:55 sạch),
  #7a 09:05:19 (riêng, trước unit — lần kiểm này PHÁT HIỆN lệnh unit lần 1 thất bại do
  lỗi đường dẫn của P2 — xem ghi chú cuối §7, KHÔNG phải sự cố gate) + #7b 09:05:26 (chạy unit; gate sau 09:05:27 sạch),
  #8a 09:05:30 + #8b 09:06:00 (chạy tsc; gate trước/sau sạch),
  #9a 09:06:02 + #9b 09:06:10 (chạy vite build; gate trước/sau sạch),
  #10a 09:06:33 (riêng, trước khi backup render) + #10b 09:06:38/09:06:48 (chạy render lại; gate sau 09:06:56 sạch),
  #11 09:07:03 (kiểm marker + ổn định nguồn — sạch),
  #12–#23 (trước + sau mỗi chunk LIMITS 1–10: 09:07:31/09:07:41/09:07:51/09:08:00/09:08:08/
  09:08:17/09:08:27/09:08:40/09:08:46/09:09:06/09:09:18/09:09:30 — đều sạch; xem §8).
  *Ngoài các cặp gate trên, mỗi lần chạy nặng còn có 1 lần kiểm gate ngay sau khi chạy
  xong (render 08:59:48Z, pan-a 09:00:58Z, pan-b 09:02:06Z, pan-c 09:03:13Z, pan-d 09:04:25Z,
  analyze 09:04:55Z, unit 09:05:27Z, tsc 09:06:00Z, vite 09:06:10Z,
  render chạy lại 09:06:56Z — đều sạch, 0 lần BÁO ĐỎ.)*
- Chạy nặng trong đợt (đều ngoài mọi cửa W1/DECODE quan sát được): render.js 2 lượt (~10 s + ~8 s), vite preview 4 phiên
  (5193) + media server (5194) + Chromium headless 4 phiên (~47 s + ~48 s +
  ~47 s + ~48 s), vite build 1 lần (6,75 s), tsc 1 lần (~30 s),
  unit test 1 lần (~1 s).
- **F-236-P2-x: KHÔNG CÓ — 0 sự cố tự báo đợt này** (không F-number mới nào của P2).
  P2 KHÔNG tự phán mức độ cho bất kỳ điểm nào — parent/T10 phán: (i) ô tone vượt 1/56
  (lần d sạch, đồng hồ chậm) có chấp nhận được không — tiền lệ 235 giữ nguyên số để parent phán;
  (ii) trial (A) có tiếp tục không (xem §4.3); (iii) tranh chấp tác giả §14.2-234 (xem §1) —
  P2 chỉ ghi nhận trạng thái đĩa.
- File evidence/log trong cửa W1/DECODE: **0 file** (không có cửa nào trong lúc P2 làm việc).
- **Ghi chú /tmp (bằng chứng watcher):** thư mục `/tmp/round236-p2/` do P2 tạo lúc
  mở đợt (08:59Z) CÒN NGUYÊN suốt đợt (không reboot đợt này — khác 233). Sau các lần
  chạy: flagwatch log render/pan-a/pan-b/pan-c/pan-d/render2 KHÔNG TỒN TẠI (không có cờ nào
  trong lúc chạy — đúng luật (g)-225: log chỉ tồn tại khi cờ đã hiện). P2 xác minh
  `/tmp/round236-p2/` trống lúc 09:04:25Z + 09:07:03Z.
- **Sai sót nhỏ của P2 trong đợt (tự báo, không ảnh hưởng số đo):** (1) Lệnh unit lần 1
  (09:05:19Z) thất bại im lặng — P2 dùng đường dẫn tương đối `goals/...` sau khi `cd repo-1`
  nên gate script không tìm thấy (sh: cannot open gate236.sh); node cũng không chạy do
  `&&` chặn (đúng kỷ luật F-227-P2-1 — gate fail thì dừng toàn bộ). P2 phát hiện ở output
  (exit=2, không có output test), sửa thành đường dẫn tuyệt đối rồi chạy lại thành công
  09:05:26Z (22/22 PASS). **0 file nào được ghi trong lần unit lỗi** (node chưa từng chạy).
  Bài học: dùng đường dẫn tuyệt đối cho script gate khi đổi thư mục làm việc.
  (2) 3 số sweep ở §3.3 ghi sai khi soạn (lần b +0,5; lần c +0,5/+1) — đã đối chiếu lại
  analyze236-results.txt và sửa bằng 2 lần sửa nhỏ có kiểm gate trước (gate sạch 09:08:27Z +
  09:08:40Z); xem đính chính §6.15.

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file bởi P2** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (e)-222 / F-212-P2-1). **Code repo đổi BỞI LUỒNG KHÁC trong đợt: 2 file**
  (`packages/video-spec/src/audio.ts` 09:03:21Z + `server/render/src/render.js` 09:03:17Z —
  xem §5; dist rebuild theo đó).
- File repo thêm: `docs/PHASE9_ROUND236_P2_LIMITS.md` (file này — viết trực tiếp bằng
  lệnh exec heredoc có gate gắn abort thành 12 lần ghi nhỏ, KHÔNG dùng script write-limits;
  gate sạch ngay trước + ngay sau mỗi lần ghi — xem §7; 0 lần ghi nào rơi vào cửa
  W1/DECODE; mtime cuối + md5 xem báo cáo cuối của P2-236 gửi parent).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round236-p2.txt`
  (NUL-delimited, **2 entry**: `docs/PHASE9_ROUND236_P2_LIMITS.md` +
  `docs/PHASE9_ROUND236_P2_LIMITS.md.done` — theo tiền lệ T7/T56/P2 đợt 213–236
  cho luồng chỉ viết LIMITS; đợt này ghi CẢ .done của chính mình vào paths theo
  brief). Stage chạy md5sum TRÊN ĐƯỜNG repo-1 sau khi copy + ghi mtime bản repo-1
  vào LIMITS (bài học (i)-229 — xem báo cáo cuối của P2-236 gửi parent). **Quy tắc
  mới từ 231 ((i) §14.2-230): kiểm lại marker ngay trước khi ghi .done/paths** — P2
  kiểm gate riêng trước khi tạo .done (giờ + kết quả xem báo cáo cuối).
- **Kiểm đối chiếu mtime từng lần ghi LIMITS với các cửa đã biết (trước khi nộp cờ):**
  chunk 1 09:07:31Z (sạch); chunk 2 09:07:41Z (sạch); chunk 3 09:07:51Z (sạch);
  chunk 4 09:08:00Z (sạch); chunk 5 09:08:08Z (sạch); chunk 6 09:08:17Z (sạch);
  2 lần sửa nhỏ §3.3 — 09:08:27Z kiểm gate + sửa (sạch; xem §6.15) + 09:08:40Z kiểm gate sau sửa (sạch);
  chunk 7 09:08:46Z (sạch); chunk 8 09:09:06Z (sạch); chunk 9 09:09:18Z (sạch);
  chunk 10 09:09:30Z (sạch); chunk 11 09:09:49Z (sạch); chunk 12 xem báo cáo cuối.
  **Không có cửa W1/DECODE nào trong lúc P2 làm việc nên mọi lần ghi đều sạch theo định nghĩa.**
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round236-p2/`
  (pan236.mjs, render236.mjs, analyze236.py, max236.py, warmup236.py, gate236.sh,
  watch-flag236.sh, run-heavy236.sh):
  `pan236a-results.json` (254.536 B, 09:00:58Z, md5 `4682447b…`),
  `pan236b-results.json` (250.970 B, 09:02:06Z, md5 `b63dcfad…`),
  `pan236c-results.json` (249.520 B, 09:03:13Z, md5 `73e6d8f3…`),
  `pan236d-results.json` (193.251 B, 09:04:25Z — NHỎ HƠN hẳn 3 lần kia do ít khung hình
  khi đồng hồ chậm, md5 `50e4a047…`),
  `render236-results.json` (8.334 B, 6 spec, 6/6 OK, md5 `42e854b8…` — mtime
  09:06:56Z do render LẠI kiểm file render.js mới; nội dung/md5 khớp bản gốc 08:59:48Z — xem §5),
  `render236-results-before-rerender.json` (8.334 B, md5 `42e854b8…` — bản sao lưu trước
  khi render lại, giữ làm bằng chứng),
  `analyze236-results.txt` (18.018 B, đủ 4 lần + TÓM TẮT, 09:04:54Z, md5 `ae52d96e…`),
  `max236-results.txt` (4.047 B, max chính xác 6 chữ số + đếm ô vượt + đếm GỒM cửa
  sổ đầu, 09:04:55Z, md5 `143c3831…`),
  `warmup236-results.txt` (5.063 B, so sánh 4 pass ấm chuẩn vs 227a/227w + đồng hồ
  media từng pass, 09:04:55Z, md5 `3b419d44…`),
  `r236-*.spec.json` (6 file, 08:59:38–08:59:48Z — spec không đổi),
  `media/` (7 file: tone-stereo.wav `6b14a452`, tone-stereo-214.mp3 `de65b3bc`,
  vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa` — 4 file byte-identical với 235;
  vid-audio-8s.mp4 `7a880825` — 8,000 s, 204.136 B, byte-identical với 235;
  tone-stereo-8s.wav `71809604` — 8,000 s, 1.536.044 B, byte-identical với 235;
  tone-stereo-8s.mp3 `b9b63282` — 8,000 s, 68.181 B, byte-identical với 235),
  script đo trong thư mục evidence (xem §2).
  **Flagwatch log: KHÔNG CÓ file nào** (`/tmp/round236-p2/` trống — 0 cờ trong lúc chạy nặng;
  không copy gì vào hidden_files; xem §7).
