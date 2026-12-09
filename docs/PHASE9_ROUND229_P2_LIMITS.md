# PHASE9 — ROUND 229 — P2 LIMITS (mixer preview: (ii) ĐÃ ÁP DỤNG — cửa sổ đầu TÍNH vào max verdict; tone 1/56 vượt biên nhiễu +0,000015 dB — CHUỖI 0/56 ĐỨT; vid cửa sổ đầu pass a −0,203458 dB — RAMP TÁI DIỄN, F-220-P2-2 đề xuất MỞ LẠI; F-227-P2-2 GIỮ MỞ; reboot giữa đợt chia đo làm 2 boot)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 39 theo hướng mới.
- Hạn cờ ~02:00Z, hạn cứng 02:35:51Z ngày 04/12/2026. Đóng ~00:4xZ.
- **Phép đo CHIA LÀM HAI BOOT do reboot 23:50:43Z giữa đợt** (xem §1): render +
  pan a/b/c chạy trên **boot #176** (btime 1796333938, boot_id
  `ff7da2af-0b2e-4404-8a95-29fecaa5324a`); pan d + analyze/max/warmup + unit/tsc/vite
  chạy trên **boot #177** (btime 1796341843 = 23:50:43Z, boot_id
  `e67a2f23-0c76-463e-97ea-a5036c42995b`; số hiệu theo cập nhật điều phối ~00:12Z —
  #176 sống 7.905 s; survey chính thức thuộc T01-230). Reboot rơi vào khoảng chờ
  cờ DECODE giữa pan c và pan d — KHÔNG pass nào bị giết giữa chừng; mỗi pass tự
  chứa (phiên Chromium + vite preview riêng); chuẩn render xác định (khớp 227/228
  từng số) nên số đo vẫn đứng — chỉ provenance chia hai boot, ghi rõ ở đây.
- **Verdict đề xuất: KHÔNG ĐẠT (theo phương pháp (ii) đã áp dụng từ 229 — xem §3.5).**
  Parity tone: |Δ| max CHÍNH XÁC **0,049015 dB** trên 56/56 ô — **1/56 ô vượt giới
  hạn đứng 0,049 dB (vượt 0,000015 dB — biên nhiễu; lần a, mp3 pan −0,5 R) — CHUỖI
  0/56 ô vượt = 2 ĐỨT (về 0).** Vid NGOÀI cửa sổ đầu: |Δ| max **0,084640 dB** trên
  28/28 ô kênh — **ĐẠT giới hạn đứng ≤0,12 dB, biên 0,035 dB**; nhưng **TÍNH cửa sổ
  đầu (quyết (j)-228): vid max 0,203458 dB — 1/32 ô kênh vượt 0,12 dB (pass a,
  pan −1 L −0,203458 dB) — KHÔNG ĐẠT.** **Cửa sổ đầu vid: 3/4 pass sạch, pass a
  LỆCH LỚN −0,203458 dB — RAMP TÁI DIỄN dưới phương pháp warm-up chuẩn (cùng chữ ký
  227a: đồng hồ 0,50× + đuôi leo lọt cửa sổ đo); F-220-P2-2 ĐỀ XUẤT MỞ LẠI + khôi
  phục loại trừ F-217-P2-1 từ 230 — theo đúng điều kiện (j)-228, parent quyết.**
  Sweep 0 dropout THỰC ×4 (số thô 2/1/0/0 — im lặng trước first sound ở pass a/b).
  Loop-wrap = 0 trên 16/16 case. UI 5/5 ×4 lần chạy. **Không sửa code repo.**
  Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical). **W1: 1 sự cố TỰ BÁO
  — F-229-P2-1** (W1 mở giữa lúc viết LIMITS lần đầu — xem §7; parent/T10 phán;
  cùng mẫu F-228-P2-1 đã phán KHÔNG vi phạm). **DECODE: 1 cửa trong lúc P2 làm việc
  (23:48:29–23:58:57Z, qua cả reboot); gate #5b BÁO ĐỎ đã chặn pan-d đúng luật —
  P2 KHÔNG chạy/ghi gì trong cửa; + 1 sự cố TỰ BÁO — F-229-P2-2** (DECODE mở giữa
  lúc viết lại LIMITS — xem §7; parent/T10 phán); + 1 sự cố TỰ BÁO — F-229-P2-3** (DECODE mở giữa lúc append chunk 2 — xem §7; parent/T10 phán). **Đồng hồ media: pass a vẫn chậm
  0,50–0,59× dù warm-up; toàn đợt 0,50–1,00× — F-227-P2-2 GIỮ MỞ** (xem §4).

## §0. Tóm tắt

- **Nhiệm vụ (§14.2-228 BẢN PARENT + brief điều phối — xem §1):** áp dụng (ii) —
  TÍNH cửa sổ đầu vào max verdict từ 229 (quyết (j)-228, parent CHẤP NHẬN đề xuất
  của P2-228; điều phối xác nhận lại ~00:20Z); đo lại tone 56 ô + vid với phương
  pháp mới; giữ chuỗi tone 0/56 (đang = 2); theo dõi F-227-P2-2; giữ kỷ luật gate
  `&&` + kiểm gate bằng lượt exec riêng (bài học F-227-P2-1); viết LIMITS thành
  2 lần ghi nhỏ (biện pháp F-228-P2-1). Dùng tiếp media tone 8 s + vid-audio-8s.mp4;
  không đo mono; không sửa code repo.
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần
  chạy độc lập trên HAI boot (pan229a 23:44–23:45Z + pan229b 23:46–23:47Z +
  pan229c 23:47–23:48Z trên #176; pan229d 23:59Z–00:00Z trên #177), MỖI PASS
  ĐỀU WARM-UP CHUẨN (1 case throwaway trước khi đo thật — xem §2):**
  stereo tone 8 s wav/mp3: |Δ| ≤ **0,049 dB** (lần a — chính xác 0,049015) /
  **0,046 dB** (lần b — chính xác 0,045578) / **0,045 dB** (lần c — chính xác
  0,045341) / **0,045 dB** (lần d — chính xác 0,044952).
  **1/56 ô vượt 0,049 dB — CHUỖI 0/56 ĐỨT (đang = 2 → 0).** Ô vượt duy nhất: lần a,
  mp3 pan −0,5 R, +0,049015 dB (vượt 0,000015 dB). Δ so với lý thuyết
  balancePanGains ≤ 0,005 dB. Kênh câm ở pan ±1: R tại pan −1 là −105..−215 dBFS
  (wav −105..−215 dBFS; mp3 −145..−215 dBFS); L tại pan +1 là −134..−215 dBFS.
- **Vid cửa DÀI, media 8 s (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤
  **0,085 dB** (lần a — chính xác 0,084640) / **0,035 dB** (lần b — chính xác
  0,034716) / **0,043 dB** (lần c — chính xác 0,043177) / **0,046 dB** (lần d —
  chính xác 0,046024). 20/20 ô bước-pan ≤0,085 dB ngoài cửa sổ đầu
  (16/16 ô ngoài cửa sổ đầu). **max toàn đợt NGOÀI cửa sổ đầu 0,085 dB ≤ giới hạn
  đứng 0,12 dB — ĐẠT với biên 0,035 dB (HẸP HƠN đợt 228: 0,055 dB).**
  28/28 ô kênh ≤0,085 dB ngoài cửa sổ đầu.
- **Cửa sổ ĐẦU (pan −1) — 3/4 PASS SẠCH, PASS a LỆCH LỚN (RAMP TÁI DIỄN):** vid
  **−0,203458**/+0,011028/−0,019270/−0,012952 dB (xem §3.4); tone wav
  +0,015775/+0,017990/+0,015612/+0,020123 dB; tone mp3
  +0,022770/+0,023077/+0,024943/+0,019368 dB (tone cửa sổ đầu SẠCH cả 4 pass).
  **Tính cửa sổ đầu vào max (quyết (j)-228): vid max toàn đợt 0,203458 dB —
  1/32 ô kênh vượt 0,12 dB — KHÔNG ĐẠT; tone không đổi (0,049015 dB, 1/64).**
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần
  (luật F-217-P2-2; first sound 301/173/91/45 ms — pass a chậm nhất, cải thiện đơn
  điệu về sau; luật cũ 2/0/0/0; số thô 2/1/0/0 — im lặng trước first sound ở
  pass a/b do tải). Tỉ lệ L/R đơn điệu, qua 0 dB tại pan ~0.
- **UI hồi quy 5/5 ×4 lần chạy** (a, b, c, d): bundle 0 `createStereoPanner`;
  slider Pan track Video 1 → store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical).
- **KHÔNG đo mono đợt này** (dừng theo dõi theo (d2)-219 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-228 — BẢN PARENT 70.124 B / `3bac7015`)

- **Nguồn quyết:** aggregate-228 **`~/workspace/repo-1/docs/PHASE9_ROUND228_LIMITS.md`
  — 70.124 B / md5 `3bac7015` — kiểm md5 trên đĩa lúc 00:08:01Z, 00:12:34Z,
  00:28:41Z, 00:34:19Z và 00:44:30Z trước khi viết/sửa LIMITS này — KHỚP nhau, ổn định.** Đã đọc
  toàn bộ §14.2 bản parent (19 bullet (a)–(s), dòng 532–552). **(j)** Đề xuất (ii)
  của P2 — parent CHẤP NHẬN: tính cửa sổ đầu vào max verdict trở lại từ 229
  (ramp đã triệt dưới phương pháp warm-up; nếu ramp tái diễn thì loại lại + mở lại
  F-220-P2-2); F-220-P2-2 ĐÓNG (lúc đóng 228); F-227-P2-2 GIỮ MỞ. **(g)** F-228-P2-1
  = KHÔNG vi phạm (§7.1(2) độ trễ: lệnh ghi phát ~21:01:30Z TRƯỚC W1a mở 21:02:29Z;
  bản LIMITS viết lại sau khi cửa gỡ với double-gate sạch ĐƯỢC CHẤP NHẬN) — P2-228
  được minh oan; biện pháp của P2 (`&&` + kiểm gate bằng exec riêng) ghi nhận làm
  quy tắc đứng. **(h)** DECODE: F-228-P1-2 ×2 + F-228-T56-1(1) VI PHẠM → chuỗi
  DECODE riêng 6 → 9; W1: F-228-T7-1 + F-228-T56-1(2) VI PHẠM → chuỗi W1 1 → 0.
  **(a)** Đợt 228 là ĐỢT SẠCH THỨ 20 (provenance); tổng điền sẵn GIỮ 32. **(q)**
  parent-228 = 270 (lần thứ 270 liên tiếp). **(s)(2)** Nợ sang 229 cho P2: tính cửa
  sổ đầu vào max verdict trở lại (quyết (j)); F-227-P2-2 GIỮ MỞ; giữ chuỗi tone
  0/56 (đang = 2). **(m)** Boot #174/#175 ĐÃ XÁC NHẬN, #176 MỚI (parent xác minh
  qua muse.db eid 13131–13133). **(i)** E-247 ĐÓNG (pin quan sát trực tiếp trên #176).
- **Baseline MỞ đã thay đổi GIỮA lúc mở và lúc viết (ghi rõ để T10 kiểm):** lúc mở
  đợt 23:42Z, aggregate-228 là bản T10 46.426 B / `7d049c85` (§14.2 TRỐNG — đúng
  brief mở) và GAP sau §156 là 1.555.669 B / `6eb7fcdf` / 2.926 dòng — KHỚP brief.
  Sau đó parent đóng đợt 228: aggregate-228 → 70.124 B / `3bac7015` (mtime
  23:53:58Z — §14.2 bản parent, 19 bullet); GAP → 1.567.657 B / `21e7198c` /
  2.934 dòng (T01-229 viết §157 lúc 23:44Z + parent append ghi chú đính chính §157
  lúc ~23:53Z). **P2 dùng §14.2-228 BẢN PARENT làm nguồn quyết (không dùng ghi chú
  T10-228 §14.1 làm tạm nữa); mọi quyết P2 đợt này đứng trên bản parent đã xác
  minh ổn định 5 lần (00:08:01Z + 00:12:34Z + 00:28:41Z + 00:34:19Z + 00:44:30Z).**
- **Reboot 23:50:43Z giữa đợt (boot #177):** P2 phát hiện ở lần kiểm nguồn
  00:08:01Z (btime đổi 1796333938 → 1796341843; boot_id đổi `ff7da2af` →
  `e67a2f23-0c76-463e-97ea-a5036c42995b`; `uptime` 18 phút @ 00:08:52Z). Điều phối
  xác nhận ~00:12Z: boot #177, #176 sống 7.905 s (khớp hiệu btime
  1796341843 − 1796333938 = 7.905). Reboot cũng giải thích 1 lần exec của P2 bị
  gián đoạn lúc ~23:51Z ("service restarted") trong lúc poll cờ DECODE — lệnh đó
  chỉ đọc (sleep + kiểm marker), không ghi gì, không ảnh hưởng số đo.
  **Phép đo chia hai boot:** render + pan a/b/c trên #176 (23:43–23:48Z); pan d +
  analyze/max/warmup + unit/tsc/vite trên #177 (23:59Z–00:06Z). Reboot rơi vào
  khoảng chờ DECODE (23:48:29–23:58:57Z) — KHÔNG pass nào bị giết giữa chừng.
  GAP chưa nhắc tới #177 (T01-229 survey #176 lúc 23:43–23:44Z, TRƯỚC reboot);
  survey chính thức thuộc T01-230 theo (s)(11)-228. POSTBOOT #177 CHƯA CÓ (nợ
  T56-230 — T56-229 nợ POSTBOOT #176 theo (s)(5)-228).
- P2 KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết. P2 KHÔNG dùng
  `hidden_files/round229-*` của luồng khác làm nguồn (chỉ ghi nhận thư mục round229-p1
  tồn tại khi xem xét chủ cờ DECODE — xem §7).

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 228, đổi tên 228→229; logic đo
KHÔNG đổi — chỉ ĐỔI cách tính max verdict theo (ii), xem dưới):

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

- **Media thật:** bản sao byte-identical sang `round229-p2/media/` (md5 khớp từng
  file với 228 — xem §8): `tone-stereo.wav` (4 s, CHỈ cho render đối chiếu);
  `tone-stereo-214.mp3` (4 s, giữ lại đối chiếu); `vid-audio.mp4` (gốc 4 s — CHỈ
  dùng cho render đối chiếu); `black.mp4`; `vid-audio-8s.mp4` (8,000 s, 204.136 B,
  md5 `7a880825` — media vid cho preview, dùng tiếp); `tone-stereo-8s.wav`
  (8,000 s, 1.536.044 B, md5 `71809604`) + `tone-stereo-8s.mp3` (8,000 s,
  68.181 B, md5 `b9b63282`) — media tone 8 s từ đợt 221 (F-221-P2-1, dùng tiếp).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.7):
  stereo wav/mp3 8 s −27,09/−27,09 dBFS; vid 8 s −27,11/−27,10 dBFS — giống hệt
  nhau cả bốn lần chạy.
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 6 spec r229-* (stereo ×5 + vid inherit −0,5 — GIỮ NGUYÊN
  spec 228, dùng tone-stereo.wav 4 s gốc + vid-audio.mp4 4 s gốc; render là chuẩn
  MỨC, không phụ thuộc độ dài media — input RMS 8 s = 4 s = −27,09 dBFS nên chuẩn
  render không đổi); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc). Kết quả
  đầy đủ trong render229-results.json. Phân tích so vid preview với bản đồ
  render tone theo pan (như 218–228 — cùng gain pan, cùng mức input).
- **Phân tích:** analyze229.py đọc số render TRỰC TIẾP từ render229-results.json
  (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3); max CHÍNH XÁC
  (6 chữ số thập phân) kiểm riêng bằng max229.py (không chỉ số làm tròn
  3 chữ số của analyze — bài học F-219-P2-2); max229.py còn đếm loop-wrap
  (ct giảm đột ngột >0,5 s) từng case + đếm ô vượt ngưỡng từng loại + đếm ô vượt
  GỒM cửa sổ đầu (cho đề xuất (ii) — nay là phương pháp chính, xem dưới).
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); **vid cửa dài: 0,6 s cuối
  mỗi hold 1,0 s** (single-playthrough, loop=false — media 8 s, đo 5,0 s).
  Tone 8 s đo steps 6,0 s / sweep 7,3 s < 8,0 s nên KHÔNG BAO GIỜ chạm seam
  (loop=true vẫn giữ như 228 — file không bao giờ chạy tới cuối).
- **Quy ước đếm ô (kế thừa 218–228, GHI RÕ để T10 kiểm lại):** tone: 56 ô
  kênh = 4 lần × 2 media × 7 ô kênh (mỗi lần/media: −1 L; −0,5 L/R; 0 L/R; +0,5 L/R;
  +1 R). Vid: 20 ô bước-pan = 4 lần × 5 bước pan (mỗi ô = max |Δ| trên 2 kênh
  của bước đó) — đồng thời báo 28 ô kênh ngoài cửa sổ đầu để đối chiếu. Cửa sổ
  đầu báo riêng từng pass; **TỪ ĐỢT NÀY, max verdict TÍNH CẢ cửa sổ đầu
  (quyết (j)-228 — (ii) ĐÃ ÁP DỤNG): tone 64 ô kênh (56 + 8 ô cửa sổ đầu),
  vid 32 ô kênh / 20 ô bước-pan (28 + 4 / 16 + 4).** Số NGOÀI cửa sổ đầu vẫn báo
  song song để đối chiếu và để parent thấy ngay nếu phương pháp đổi lại.
- **Áp dụng (ii) từ đợt này (quyết (j)-228):** cửa sổ đầu (pan −1) TÍNH vào max
  |Δ| headline và vào đếm ô vượt. Điều kiện kèm theo của parent: nếu ramp tái
  diễn thì loại lại + mở lại F-220-P2-2 — ramp ĐÃ tái diễn ở pass a (§3.4) nên
  P2 đề xuất parent khôi phục loại trừ từ 230 (xem §6.4) — P2 KHÔNG tự đổi lại
  phương pháp giữa đợt.
- **Kênh câm (pan ±1):** gain 0 → Δ dB vô nghĩa; báo mức tuyệt đối thay vì Δ.
- **WARM-UP CHUẨN (quyết (j)-227, giữ nguyên):** MỖI pass a/b/c/d đều chạy 1 case
  warm-up throwaway TRƯỚC khi đo thật: phát thử đầy đủ 1 case steps wav 8 s
  (6,0 s) qua engine thật rồi BỎ kết quả (`warmup-throwaway` — đã xóa khỏi
  `out.cases`, không tính vào kết quả); sau đó đo thật 4 case như mọi pass trên
  cùng phiên trình duyệt/engine đã ấm. Script: khối (0w) trong pan229.mjs
  VÔ ĐIỀU KIỆN; `out.warmup = {ran: true, frames, totalMs}` ghi lại từng pass
  để kiểm chứng. Diff pan228→pan229 + render228→render229 + analyze228→analyze229 +
  max228→max229 + warmup228→warmup229 đã kiểm: CHỈ đổi tên/đường dẫn (+ thêm
  round229-t4 vào gate/watcher — xem §7).
- **Kỷ luật cờ DECODE + luật W1/DECODE hợp nhất (T2-226 §7, hiệu lực từ đợt 227):
  chỉ chạy việc nặng / ghi file khi cờ DECODE vắng 2 lần kiểm liên tiếp.**
  Mỗi lần chạy nặng/ghi: gate229.sh → sleep 15 s → gate229.sh lần 2 → mới chạy;
  đồng thời watcher poll cờ 2 s/lần suốt lúc chạy + kiểm gate ngay sau khi chạy
  xong. Watcher ghi flagwatch log ra `/tmp/round229-p2/` (không ghi vào
  hidden_files trong lúc chạy); chỉ copy vào hidden_files SAU khi gate sạch và
  chỉ khi log non-empty (tức cờ đã hiện). **BÀI HỌC BẮT BUỘC F-227-P2-1 — ÁP DỤNG
  ĐẦY ĐỦ ĐỢT NÀY:** mọi lệnh exec nối gate + chạy nặng đều dùng `&&` (gate fail
  thì dừng toàn bộ lệnh — KHÔNG còn `;` ở vị trí nối gate-chạy); đồng thời kiểm
  gate BẰNG LƯỢT EXEC RIÊNG trước mỗi lần chạy nặng. Tự kiểm: grep toàn bộ lệnh
  exec đợt này — 0 lệnh nối gate + chạy nặng bằng `;`; gate #5b BÁO ĐỎ đã chặn
  pan-d đúng luật (xem §4/§7). Đợt này 16 nhóm kiểm gate (xem §7); 1 lần gate #5b
  BÁO ĐỎ nhưng KHÔNG có lần chạy nào tiến hành sau đó (đúng luật); 3 cửa DECODE trong lúc viết/sửa LIMITS (cửa #2 mở giữa lúc viết lại LIMITS lần 2; cửa #3 mở giữa lúc append chunk 2; cửa #4 mở giữa lúc chạy lệnh sửa — xem §7); 4/5 lần chạy
  nặng CÓ WATCHER không chồng lấn cờ DECODE (render, pan a, pan b, pan c — thư mục
  `/tmp/round229-p2/` không còn tồn tại lúc kiểm sau (xem §7); pan d chạy
  double-gate KHÔNG watcher sau khi cờ gỡ — xem §7). analyze/max/warmup chạy
  double-gate KHÔNG watcher (sau khi cờ gỡ); unit/tsc/vite chạy sau khi cờ gỡ +
  gate sạch.
- Script: `pan229.mjs` (+ khối warm-up chuẩn (0w) vô điều kiện), `render229.mjs`,
  `analyze229.py`, `max229.py`, `warmup229.py` (so sánh 4 pass ấm chuẩn vs
  227a lạnh + 227w ấm thí nghiệm + đồng hồ media từng pass), `gate229.sh` (kiểm
  6 đường W1 + DECODE — thêm round229-t4, giữ round226/227/228-t4),
  `watch-flag229.sh` (poll cờ 2 s/lần; kiểm 8 đường — thêm round228-t4 +
  round229-t4), `run-heavy229.sh` (chạy việc nặng + watcher theo PID, không bao giờ
  pkill -f — bài học F-224-P2-1) — xem §8.

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone 8 s — lần a (225/228 mẫu, #176, 23:44–23:45Z):** input −27,09 dBFS/kênh.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | prev mp3 L/R (dBFS) | Δprev−ren (mp3) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,10 / câm | **+0,016** / — | −27,09 / câm | **+0,023** / — |
| −0,5 | −27,78 / −35,44 | +0,040 / +0,045 | −27,78 / −35,43 | +0,045 / **+0,049** |
| 0 | −27,09 / −27,09 | +0,018 / +0,036 | −27,09 / −27,09 | +0,019 / +0,031 |
| +0,5 | −35,43 / −27,78 | +0,042 / −0,005 | −35,43 / −27,78 | +0,042 / −0,002 |
| +1 | câm / −27,09 | — / +0,024 | câm / −27,10 | — / +0,022 |

→ Ngoài cửa sổ đầu: |Δ| ≤ **0,049 dB** (chính xác 0,049015 — ô mp3 pan −0,5 R).
**1/56 ô vượt 0,049 dB (vượt 0,000015 dB).** Δprev−lý thuyết ≤ 0,005 dB. Cửa sổ đầu
wav +0,015775 dB, mp3 +0,022770 dB (SẠCH — xem §3.4).

**Stereo tone 8 s — lần b (312/250 mẫu, #176, 23:46–23:47Z):** |Δprev−ren| ≤ **0,046 dB**
(chính xác 0,045578 — ô mp3 pan −0,5 L; wav −1: +0,018 — sạch; −0,5: +0,042/+0,044;
0: +0,019/+0,040; +0,5: +0,040/−0,006; +1: R +0,027; mp3 −1: +0,023 — sạch; mp3
−0,5 L +0,046/R +0,045; 0: +0,018/+0,037; +0,5: +0,042/−0,002; +1: R +0,019).
Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần c (281/286 mẫu, #176, 23:47–23:48Z):** |Δprev−ren| ≤ **0,045 dB**
(chính xác 0,045341 — ô mp3 pan −0,5 L; wav −1: +0,016 — sạch; −0,5: +0,045/+0,041;
0: +0,015/+0,036; +0,5: +0,039/−0,003; +1: R +0,022; mp3 −1: +0,025 — sạch; mp3
−0,5 L +0,045/R +0,043; 0: +0,018/+0,031; +0,5: +0,038/−0,005; +1: R +0,027).
Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần d (360/361 mẫu, #177, 23:59Z–00:00Z):** |Δprev−ren| ≤ **0,045 dB**
(chính xác 0,044952 — ô mp3 pan −0,5 L; wav −1: +0,020 — sạch; −0,5:
+0,043/+0,043; 0: +0,016/+0,034; +0,5: +0,040/−0,002; +1: R +0,024; mp3 −1:
+0,019 — sạch; mp3 −0,5 L +0,045/R +0,044; 0: +0,019/+0,034; +0,5: +0,040/−0,002;
+1: R +0,028). Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam
(loop-wrap=0).

→ **Ngoài cửa sổ đầu: 56 ô stereo, max toàn đợt CHÍNH XÁC 0,049015 dB**
(lần a, ô mp3 pan −0,5 R). **1/56 ô vượt 0,049 dB — CHUỖI 0/56 ô vượt = 2 ĐỨT
(về 0).** Tính cả cửa sổ đầu: 1/64 ô vượt (cùng ô đó — cửa sổ đầu tone SẠCH cả
4 pass, max 0,024943 dB). Top 5 ô |Δ|: a mp3 −0,5 R +0,049015; b mp3 −0,5 L
+0,045578; c mp3 −0,5 L +0,045341; a mp3 −0,5 L +0,045185; d mp3 −0,5 L
+0,044952. Ô outlier 20 lần chạy 218–229: 0,041–0,052 dB — dao động ngẫu nhiên,
không lệch hệ thống (đợt này 0,045–0,049 dB).

### 3.2. Video thật vid-audio-8s.mp4, cửa dài (single-playthrough, loop=false, hold 1,0 s, lấy 0,6 s cuối) — giới hạn đứng ≤0,12 dB

| pan | lần a prev L/R | lần a Δprev−ren L/R | lần b prev L/R | lần b Δprev−ren L/R | lần c prev L/R | lần c Δprev−ren L/R | lần d prev L/R | lần d Δprev−ren L/R |
|---|---|---|---|---|---|---|---|---|
| −1 | −27,32 / câm | **−0,203** | −27,12 / câm | **−0,011** | −27,13 / câm | **−0,019** | −27,12 / câm | **−0,013** |
| −0,5 | −27,80 / −35,56 | +0,023 / −0,085 | −27,81 / −35,47 | +0,018 / +0,013 | −27,78 / −35,45 | +0,043 / +0,029 | −27,79 / −35,43 | +0,035 / +0,046 |
| 0 | −27,07 / −27,06 | +0,044 / +0,070 | −27,13 / −27,10 | −0,021 / +0,028 | −27,15 / −27,09 | −0,041 / +0,034 | −27,14 / −27,09 | −0,033 / +0,039 |
| +0,5 | −35,42 / −27,85 | +0,059 / −0,069 | −35,45 / −27,78 | +0,027 / −0,001 | −35,44 / −27,79 | +0,030 / −0,010 | −35,44 / −27,80 | +0,026 / −0,013 |
| +1 | câm / −27,09 | — / +0,025 | câm / −27,08 | — / +0,035 | câm / −27,08 | — / +0,041 | câm / −27,08 | — / +0,031 |

→ Ngoài cửa sổ đầu, trên 20 ô bước-pan (28 ô kênh): |Δ| max **0,085 dB** (chính xác
0,084640 — lần a pan −0,5 R); 20/20 ô bước-pan ≤0,085 dB ngoài cửa sổ đầu
(16/16 ô ngoài cửa sổ đầu). **≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,035 dB
(HẸP HƠN đợt 228: 0,055 dB).** KHÔNG còn ô vô hiệu nào.
**Tính cửa sổ đầu (quyết (j)-228): max toàn đợt 0,203458 dB — 1/32 ô kênh vượt
0,12 dB (lần a pan −1 L −0,203458 dB, vượt 0,083458 dB); 1/20 ô bước-pan vượt.**
Top 5 ô kênh (gồm cửa sổ đầu): a −1 L −0,203458; a −0,5 R −0,084640; a +0,0 R
+0,069508; a +0,5 R −0,069107; a +0,5 L +0,058776. Top 5 ô kênh NGOÀI cửa sổ
đầu: a −0,5 R −0,084640; a +0,0 R +0,069508; a +0,5 R −0,069107; a +0,5 L
+0,058776; d −0,5 R +0,046024.
- Vid NGOÀI cửa sổ đầu kém êm hơn đợt 228 (max 0,065 → 0,085 dB) — lần a (max đợt)
  là pass chậm nhất đợt (vid lần a 0,50× — xem §4): tương quan giữa đồng hồ chậm
  và độ lớn sai số VẪN không ổn định qua các đợt (228 lần c chậm nhất nhưng vid
  êm hơn 227) — không đủ căn cứ kết luận nhân quả; số đo vẫn hợp lệ (RMS lấy
  trên cửa sổ steady-state; mọi ô ngoài cửa sổ đầu vẫn trong giới hạn với biên
  0,035 dB). Lệch vid so với lý thuyết (ngoài cửa sổ đầu): −0,130..+0,035 dB
  (lớn nhất lần a pan −0,5 R −0,130) — cùng họ nhiễu, không phải lệch hệ thống
  (dấu đổi chiều qua các lần và các ô).
- Lưu ý về ct (vị trí media): lần a vid ct cuối cửa sổ pan +1 là 2,52 s; các lần
  b/c/d là 4,94/4,71/4,79 s (xem F-227-P2-2). F-218-P2-1 vẫn sửa đúng
  (media vid 8 s không chạm cuối — ct-max mọi lần đều < 8,0 s).

### 3.3. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav 8 s, 7,3 s)

- **Lần a (262 mẫu) / b (378 mẫu) / c (411 mẫu) / d (435 mẫu): Dropout THỰC: 0**
  cả bốn lần (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound; first sound
  wall 301 / 173 / 91 / 45 ms — cải thiện đơn điệu, phù hợp tải giảm dần).
  Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 2/0/0/0; số thô (đếm cả cửa sổ đầu) cho
  2/1/0/0 — lần a/b CÓ cửa sổ im lặng trước first sound (khác 228: số thô
  0/0/0/0; first sound 228: 31/22/90/29 ms). First sound pass a 301 ms là chậm
  nhất kể từ khi đo sweep (227: 105/92/31/102 ms; 228: 31/22/90/29 ms) — cùng
  nguyên nhân tải với đồng hồ chậm pass a (xem §4).
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả bốn lần:
  lần a: −1 → +31,70 dB; −0,5 → +7,16 dB; 0 → −0,38 dB; +0,5 → −7,47 dB;
  +1 → −20,70 dB. Lần b: −1 → +29,64 dB; −0,5 → +7,62 dB; 0 → −0,01 dB;
  +0,5 → −7,62 dB; +1 → −27,68 dB. Lần c: −1 → +28,38 dB; −0,5 → +7,75 dB;
  0 → +0,03 dB; +0,5 → −7,59 dB; +1 → −28,84 dB. Lần d: −1 → +32,28 dB;
  −0,5 → +7,66 dB; 0 → −0,05 dB; +0,5 → −7,60 dB; +1 → −28,39 dB.
  Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±20–32 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214–229.)

### 3.4. Cửa sổ đầu + F-220-P2-2 (PASS a TÁI DIỄN RAMP — ĐỀ XUẤT MỞ LẠI)

**Cửa sổ đầu (pan −1) — CHÍNH XÁC 6 chữ số:**

| ô cửa sổ đầu | lần a | lần b | lần c | lần d | 227a (lạnh, đối chứng) | 227w (ấm, thí nghiệm) |
|---|---|---|---|---|---|---|
| tone wav −1 L | +0,015775 (sạch) | +0,017990 (sạch) | +0,015612 (sạch) | +0,020123 (sạch) | +0,019540 | +0,018173 |
| tone mp3 −1 L | +0,022770 (sạch) | +0,023077 (sạch) | +0,024943 (sạch) | +0,019368 (sạch) | +0,022055 | +0,020467 |
| vid −1 L | **−0,203458 (LỆCH LỚN)** | **−0,011028 (sạch)** | **−0,019270 (sạch)** | **−0,012952 (sạch)** | **−0,211298 (LỆCH LỚN)** | **−0,017829 (sạch)** |

- **F-220-P2-2 — Ramp cửa sổ đầu TÁI DIỄN ở pass a dưới phương pháp chuẩn.**
  3/4 pass ấm sạch (vid −0,011/−0,019/−0,013 dB); pass a vid −0,203458 dB —
  cùng độ lớn với lần lạnh cuối 227a (−0,211298 dB), vượt giới hạn vid 0,12 dB
  tới 0,083458 dB. **ĐỀ XUẤT MỞ LẠI F-220-P2-2 + khôi phục loại trừ F-217-P2-1
  từ 230 — đúng điều kiện (j)-228 ("nếu ramp tái diễn thì loại lại + mở lại");
  parent quyết lúc đóng 229.** P2 KHÔNG tự đổi lại phương pháp giữa đợt — verdict
  đợt này tính CẢ cửa sổ đầu theo (j)-228.
- **Cơ chế ramp đã thấy rõ trong mẫu thô (đọc trực tiếp từ samples):** case vid
  lần a đợt 229 bắt đầu bằng đợt leo mức CHẬM (do đồng hồ 0,50×), đuôi leo lọt
  cửa sổ đo [0,4, 1,0] s: 12 mẫu đầu câm (t=0,09–0,10 s, ct=0,00) → −42,17 →
  −39,39 → −34,97 → −32,23 → −30,82 → −29,55 → −29,13 → −28,63 (t=0,41 s,
  ct=0,13 s) → −28,46 (t=0,43 s, ct=0,14 s); đối chứng 227a lạnh: 12 mẫu đầu còn
  ở −28,47 dB ở t=0,41 s (ct=0,15 s — đuôi leo lọt cửa sổ đo). **Cùng chữ ký
  ramp: media bắt đầu muộn + leo chậm theo wall (đồng hồ chậm) nên đuôi leo
  chưa kết thúc khi cửa sổ đo bắt đầu.** Warm-up dời đợt leo về trước cửa sổ đo
  ở 8/9 pass ấm liên tiếp (227w + 228a/b/c/d + 229b/c/d) nhưng KHÔNG bảo vệ được
  pass a đợt này (tải nặng nhất đợt — xem §4). Đây vẫn là artefact của phương
  pháp đo, KHÔNG phải lỗi sản phẩm — sản phẩm phát đúng mức khi đã chạy ổn định
  (mọi ô ngoài cửa sổ đầu ≤0,085 dB).
- **Bằng chứng cộng dồn:** 8/9 pass ấm liên tiếp có cửa sổ đầu vid sạch
  (−0,018/−0,011/−0,005/+0,029/+0,012/−0,011/−0,019/−0,013 dB); 1/9 vượt giới
  hạn vid 0,12 dB (229a −0,203458 dB); 0/9 vượt cả ngưỡng tone 0,049 dB.

### 3.5. Đề xuất (ii) — ĐÃ ÁP DỤNG từ 229 (quyết (j)-228) + hệ quả khi ramp tái diễn

**Số liệu (tính bằng max229.py, cùng phương pháp, 6 chữ số):**

| chỉ số | NGOÀI cửa sổ đầu (F-217-P2-1 cũ) | GỒM cửa sổ đầu ((ii) — phương pháp 229) | chênh |
|---|---|---|---|
| tone max toàn đợt | 0,049015 dB (a, mp3 −0,5 R) | 0,049015 dB (a, mp3 −0,5 R) | 0 |
| tone ô vượt 0,049 dB | 1/56 | 1/64 | 0 |
| vid max toàn đợt | 0,084640 dB (a, −0,5 R) | **0,203458 dB (a, −1 L)** | +0,118818 |
| vid ô vượt 0,12 dB | 0/28 kênh; 0/16 bước-pan | **1/32 kênh; 1/20 bước-pan** | +1 |

- **Hệ quả trực tiếp:** dưới (ii), vid đợt 229 KHÔNG ĐẠT (1/32 ô kênh vượt);
  dưới cách tính cũ, vid ĐẠT (0/28, max 0,084640 dB). Tone không đổi theo hai
  cách tính (ô vượt duy nhất nằm ngoài cửa sổ đầu). **Verdict P2 đợt này đứng
  trên (ii) — KHÔNG ĐẠT (xem đầu file).**
- **Đề xuất của P2 (parent quyết lúc đóng 229): KHÔI PHỤC loại trừ F-217-P2-1 từ
  230 + MỞ LẠI F-220-P2-2** — đúng điều kiện (j)-228. Căn cứ: (1) ramp tái diễn
  ở pass a (−0,203458 dB) dù warm-up chuẩn — điều kiện kích hoạt đã xảy ra;
  (2) cửa sổ đầu vid vẫn là artefact đo (đồng hồ chậm + leo mức), không phải mức
  sản phẩm — loại trừ nó khỏi max verdict là đúng bản chất, như F-217-P2-1 đã
  làm; (3) vẫn BÁO RIÊNG giá trị cửa sổ đầu từng pass (không giấu) để parent/T10
  thấy ngay nếu ramp tái diễn. Nếu parent muốn GIỮ (ii) thì vid đợt 229 đứng là
  KHÔNG ĐẠT và mọi đợt sau chịu cùng rủi ro artefact — P2 không khuyến nghị.

### 3.6. Render đối chiếu (render.js thật, đo bằng measure213.py) — 6/6 OK (#176)

- r229-pm1 (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r229-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-228 từng số (≤ 0,01 dB mọi case chung)** (6 spec — render không đổi
  từ đợt 213; render.js md5 `2664d822`, xem §5). Bỏ 10 spec mono (dừng theo dõi mono).

### 3.7. UI hồi quy (pan229a/b/c/d, Chromium thật, vite preview 5193) — PASS 5/5 ×4 lần

1. Bundle đã build: 0 lần `createStereoPanner` (cả bốn lần chạy; md5 đầy đủ
   `15532c1a53ee3ff2818811b5298c1b41`, xem §4/F-216-P2-5).
2. MixerPanel hiện (không chọn clip).
3. UI kéo Pan track Video 1 = 0,5 trong store (hook=0,5).
4. Nhãn hàng pan đổi R50 (store → UI).
5. UI kéo Pan track về 0 (trả lại trạng thái, hook=0).

### 3.8. Input RMS thật (decodeAudioData, cả bốn lần chạy — giống hệt nhau)

- stereo-wav 8 s: ch=2, dur=8,00 s, L=R=0,0442 (−27,09 dBFS).
- stereo-mp3 8 s: ch=2, dur=8,00 s, L=0,0442 (−27,09 dBFS), R=0,0442 (−27,09 dBFS).
- vid-mp4 (8 s): ch=2, dur=8,00 s, L=0,0441 (−27,11 dBFS), R=0,0442 (−27,10 dBFS).


## §4. Bài học phương pháp — F-227-P2-2 + kỷ luật gate F-227-P2-1

- **F-227-P2-2 — Đồng hồ media: warm-up CẢI THIỆN MỘT PHẦN, CHƯA TRIỆT ĐỂ —
  GIỮ MỞ.** Bằng chứng (ct-max / thời gian wall; tỉ lệ ≈ tốc độ đồng hồ):
  - tone steps (6,0 s wall): a 3,47/3,52 s (0,58/0,59×); b 5,02/3,79 s (0,84/0,63×);
    c 4,02/4,45 s (0,67/0,74×); d 6,02/5,98 s (1,00/1,00×).
  - sweep (7,3 s wall): a 3,68 s (0,50×); b 6,02 s (0,82×); c 6,50 s (0,89×);
    d 7,19 s (0,98×).
  - vid (5,0 s wall): a 2,52 s (0,50×); b 4,94 s (0,99×); c 4,71 s (0,94×);
    d 4,79 s (0,96×).
  - **Toàn đợt: 0,50–1,00×** (228: 0,55–0,99×; 227 chuẩn: 0,53–0,85×).
    Pass a chậm NHẤT đợt này ở MỌI case (0,50–0,59×) dù đã warm-up; pass d nhanh
    nhất (0,96–1,00× — chạy trên boot #177 tươi, sau reboot, không tải cạnh tranh).
    Khung rAF tương quan chặt với ct-max: a 225/228/262/157 khung; b 312/250/378/299;
    c 281/286/411/293; d 360/361/435/284 — lần nào ít khung thì ct-max thấp. Trong
    mỗi hold, ct tăng đơn điệu, không pause — media chạy đều chậm, không phải dừng hẳn.
  - **Kết luận TRUNG THỰC:** warm-up khắc phục được phần chậm do cold-start, nhưng
    KHÔNG bảo vệ khỏi tải đồng thời trong lúc đo (pass a chạy 23:44–23:45Z, khung
    hình thấp nhất đợt — nhiều khả năng luồng khác chạy nặng cùng lúc; P2 không xác
    định được luồng nào — không có cờ DECODE nào trong lúc pass a chạy). **Đồng hồ
    chậm là hệ quả của tải hệ thống, không chỉ cold-start — cùng kết luận đợt 228.**
    Số đo vẫn HỢP LỆ (RMS lấy trên cửa sổ steady-state ở mỗi hold; tone 1/56 ô vượt
    biên nhiễu; vid ngoài cửa sổ đầu max 0,085 dB, biên 0,035 dB). **KHÔNG chạy
    lại.** Hành động sang 230: tiếp tục theo dõi; đề xuất điều phối tách pha nặng
    P2/P3 (nợ cũ từ 227) — pass a là bằng chứng tách pha vẫn cần dù đã warm-up.
- **Kỷ luật gate — BÀI HỌC BẮT BUỘC F-227-P2-1: ÁP DỤNG ĐẦY ĐỦ, CÓ BẰNG CHỨNG
  HIỆU QUẢ.** Mọi lệnh exec nối gate + chạy nặng đợt này đều dùng `&&`
  (gate fail thì dừng toàn bộ lệnh); đồng thời kiểm gate BẰNG LƯỢT EXEC RIÊNG
  trước mỗi lần chạy nặng (15 nhóm gate — xem §7). **Gate #5b BÁO ĐỎ 23:48:4xZ
  (DECODE-MEASURING hiện) đã chặn pan-d: exit 1, KHÔNG chạy gì** — đúng hành vi
  mà F-227-P2-1 yêu cầu. P2 chờ read-only tới khi cờ gỡ (poll 23:49:36Z–23:58:57Z),
  double-gate sạch (#5c/#5d/#5e) rồi mới chạy pan-d. **BÀI HỌC MỚI ĐỢT NÀY
  (F-229-P2-1 + F-229-P2-2 + F-229-P2-3 — xem §7):** với lần ghi LỚN (LIMITS ~32 KB, tool write
  mất ~3–4 phút từ lúc gọi tới lúc mtime), gate sạch trước khi gọi KHÔNG đủ — cờ
  có thể mở GIỮA lúc ghi (xảy ra 3 lần đợt này: W1 lúc 00:16:08Z, DECODE lúc 00:29:13Z, DECODE lúc 00:38:50Z). Biện pháp: kiểm gate NGAY SAU khi ghi xong và, nếu cờ đã mở giữa lúc
  ghi, viết lại sau khi cửa gỡ (đúng điều P2 đã làm — 3 lần ghi qua tool + 1 lần sửa nhanh bằng script lúc 00:54:59ZZ, mtime ngoài mọi cửa). Biện pháp bổ sung cho 230: chia LIMITS thành NHIỀU lần
  ghi nhỏ hơn nữa (mỗi lần <10 KB) để rút ngắn cửa sổ rủi ro từng lần ghi.
- **F-220-P2-2 — TÁI DIỄN Ở PASS a, ĐỀ XUẤT MỞ LẠI (xem §3.4):** 8/9 pass ấm liên
  tiếp sạch, 1/9 lệch lớn; điều kiện (j)-228 đã kích hoạt.

## §5. Baseline + test (không đổi code nên chỉ hồi quy)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, chạy từ gốc repo theo đúng hướng dẫn trong file;
  ~00:03:07–00:03:23Z, boot #177).
- `tsc --noEmit` (apps/web): **0 lỗi** (00:03:44–00:05:23Z, ~99 s, boot #177).
- `vite build` (apps/web): **PASS, built in 39,59 s** (~00:05:35–00:06:36Z, boot #177)
  — dist byte-identical với bản trước build (cùng tên file + cùng md5 đầy đủ).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:640 `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`);
  tally 42 (giữ nguyên như 228 — không đo lại vì không sửa code).
- Code đo (md5 khớp đợt 213–228 từng file — kiểm 00:06:36Z (#177)):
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
  file trên khớp đợt 213–228 + mọi lần ghi của tôi đều ở hidden_files/round229-p2
  và docs/PHASE9_ROUND229_P2_LIMITS.md.

## §6. Giới hạn / nợ sang P2-230

1. **Giới hạn stereo đứng 0,049 dB:** max đợt này 0,049015 dB — **1/56 ô vượt —
   CHUỖI 0/56 = 2 ĐỨT (về 0).** Ô vượt duy nhất vượt đúng 0,000015 dB (lần a, mp3
   pan −0,5 R). Ô wav/mp3 pan −0,5 L/R vẫn là max 4/4 lần (0,045–0,049 dB đợt này;
   20 lần 218–229: 0,041–0,052 dB) — dao động ngẫu nhiên quanh ~0,046 dB, không
   lệch hệ thống. Giới hạn 0,049 dB đang NGANG mức nhiễu analyser; nếu parent muốn
   biên an toàn thì nới lên ≤0,06 dB (đề xuất cũ F-218-P2-2) hoặc giữ nguyên và tiếp
   tục chấp nhận ô đơn là nhiễu. P2 không tự quyết.
2. **Media tone 8 s (F-221-P2-1):** đã sửa xong — dùng tiếp tone-stereo-8s.wav/mp3
   cho các đợt sau (đo steps 6,0 s / sweep 7,3 s < 8,0 s, còn biên ≥0,7 s). Không
   cần làm lại trừ khi thời gian đo tone thay đổi.
3. **Media vid 8 s (F-219-P2-1):** đã sửa xong — dùng tiếp vid-audio-8s.mp4 cho
   các đợt sau (đo 5,0 s < 8,0 s, còn biên 3,0 s). Không cần làm lại trừ khi
   thời gian đo vid thay đổi.
4. **Cửa sổ đầu vid có ramp (F-220-P2-2): TÁI DIỄN ở pass a (−0,203458 dB)** —
   đề xuất MỞ LẠI + khôi phục loại trừ F-217-P2-1 từ 230 (§3.5) — parent quyết.
   8/9 pass ấm liên tiếp sạch; 1/9 vượt giới hạn vid 0,12 dB.
5. **Đồng hồ media chạy chậm (F-227-P2-2): GIỮ MỞ — cải thiện một phần** (xem §4):
   pass a vẫn 0,50–0,59× dù warm-up; toàn đợt 0,50–1,00×. Theo dõi ở 230; nếu vid
   max (ngoài cửa sổ đầu) tiến sát 0,12 dB hoặc tone vượt 0,049 dB quá mức chấp nhận
   ô đơn thì cân nhắc chạy lại vào khung giờ P3 không chạy nặng; đề xuất điều phối
   tách pha nặng P2/P3 (vẫn cần dù đã warm-up).
6. **Cờ DECODE mở giữa lúc chạy nặng:** đợt này P2 KHÔNG vi phạm về DECODE trong
   lúc đo — gate #5b báo đỏ đã chặn pan-d đúng luật; 0 file P2 nào ghi trong cửa
   DECODE #1 (xem §7). **Sự cố riêng — F-229-P2-2/F-229-P2-3 (xem §7):** DECODE mở giữa lúc viết lại LIMITS (lần 2) / append chunk 2 — P2 TỰ BÁO, parent/T10 phán.
7. **Sự cố W1 riêng — F-229-P2-1 (xem §7):** W1 mở 00:16:08Z giữa lúc viết LIMITS
   lần đầu (gate #12b sạch 00:12:34Z trước khi viết) — P2 TỰ BÁO, parent/T10 phán.
8. **Mono: ĐÃ DỪNG** theo (d2)-219 — không đo lại trừ khi parent yêu cầu (không có số
   mono mới đợt này; render bỏ 10 spec mono).
9. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
   + play + kéo slider track/clip lúc đang phát) — nợ từ 215, giữ nguyên.
10. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
11. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
    chưa đo lại bằng media thật đợt này (ngoài phạm vi (e)).
12. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
    (@playwright/test không được cài — như đợt 213–228);
    selector đã xác minh live bằng playwright-core thay thế (đợt 213; đợt này chỉ
    hồi quy UI tối thiểu 5/5 ×4).
13. Quy tắc tính cửa sổ đầu vào max ((ii), quyết (j)-228) áp dụng đợt này; đề xuất
    khôi phục loại trừ từ 230 (§3.5) + max luôn kiểm chính xác 6 chữ số thập
    phân, không chỉ số làm tròn (F-219-P2-2) + quy ước đếm ô ghi rõ ở §2.
14. Biện pháp ghi LIMITS: chia thành NHIỀU lần ghi nhỏ (<10 KB/lần) từ 230 + sửa nhanh bằng script (atomic write <1 s) khi cần sửa sau khi đo xong, để rút ngắn cửa sổ rủi ro cờ mở giữa lúc ghi (bài học F-229-P2-1/F-229-P2-2/F-229-P2-3).

## §7. W1 + giới hạn tự kiểm

- **W1: 1 SỰ CỐ TỰ BÁO (F-229-P2-1) — 0 vi phạm trong lúc đo.** P2 kiểm 6 đường
  marker (`repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE` + `hidden_files/round226-t4/W1-ACTIVE` +
  `hidden_files/round227-t4/W1-ACTIVE` + `hidden_files/round228-t4/W1-ACTIVE` +
  `hidden_files/round229-t4/W1-ACTIVE`) + cờ DECODE-MEASURING ở đầu MỌI lệnh nặng
  (gate229.sh, trong cùng lệnh), theo quy tắc đứng (p2)-218 + bài học F-218-P1-1 +
  F-216-P2-1 (kiểm gate riêng/trước) + kỷ luật DECODE mới (g)-223/(e)-224/(e)-225
  (vắng 2 lần kiểm liên tiếp mới chạy/ghi) + luật W1 siết (g)-225 (watcher ghi log
  ra /tmp, chỉ copy vào hidden_files sau gate sạch) + **luật W1/DECODE hợp nhất
  (k)-226 (gate 2 lần + waiter gắn cổng + kill theo process group + SIẾT)** +
  bài học F-222-P2-2 (KHÔNG sửa LIMITS trong cửa W1 — xem F-229-P2-1 dưới đây:
  bản đầu viết ngay sau gate #12b sạch 00:12:34Z nhưng W1 mở 00:16:08Z giữa lúc
  viết; bản này VIẾT LẠI sau khi cửa gỡ + double-gate sạch #13b/#14b/#14c) +
  **bài học bắt buộc F-227-P2-1 (`;` → `&&` + kiểm gate bằng lượt exec riêng)**.
  Lưu ý: P2 kiểm 6 đường (round226/227/228/229-t4); watch-flag229.sh kiểm 8 đường
  (thêm round225-t4) — tập kiểm của watcher là siêu tập, an toàn hơn.
- **Bốn cửa cờ trong lúc tôi làm việc (đều sau khi đo xong, trong lúc viết LIMITS):**
  - **Cửa DECODE #1: MỞ 23:48:29.180Z (mtime marker) → GỠ trước 23:58:57Z** (≤10 phút
    28 giây; QUA CẢ REBOOT 23:50:43Z). Gate #5a 23:48:26Z còn sạch (cờ mở ngay sau
    đó, 3 giây sau); gate #5b 23:48:4xZ BÁO ĐỎ và chặn pan-d (xem §4). Poll read-only
    23:49:36Z/23:50:34Z/23:52:00Z/23:53:01Z/23:54:00Z/23:54:58Z/23:55:56Z/23:56:56Z/
    23:57:55Z (còn mở), 23:58:57Z (đã gỡ). **KHÔNG có lần chạy nặng hay lần ghi
    nào của P2 trong cửa** — pan-c xong 23:48:21Z (trước khi cờ mở); pan-d bị chặn
    ở gate; 0 file P2 nào có mtime trong cửa (xác minh bằng
    `find round229-p2 -newermt "2026-12-03 23:48:29Z" ! -newermt
    "2026-12-03 23:58:57Z"` — TRỐNG). **4/5 lần chạy nặng CÓ WATCHER không chồng
    lấn** (render, pan a, pan b, pan c — xem ghi chú /tmp dưới); pan-d chạy sau
    khi cờ gỡ (double-gate sạch #5c/#5d/#5e; watcher đã khởi động nhưng thư mục
    log /tmp/round229-p2/ đã mất theo reboot nên không có flagwatch log — xem dưới);
    analyze/max/warmup chạy double-gate KHÔNG watcher (sau khi cờ gỡ); unit/tsc/vite
    chạy sau khi cờ gỡ + gate sạch.
  - Chủ cờ DECODE #1 chưa xác minh (marker không ghi chủ; thư mục round229-p1 tồn
    tại với file driver đang chạy trong cùng khung giờ — P2 chỉ ghi nhận khả năng,
    KHÔNG kết luận chủ cờ; parent/T10 xác định chủ cờ nếu cần). Cửa qua cả reboot
    23:50:43Z — marker tồn tại trên đĩa qua reboot; cờ gỡ trước 23:58:57Z (chủ cờ
    dọn sau reboot, hoặc luồng khác — P2 không xác minh được).
  - **Cửa W1 (F-229-P2-1): MỞ 00:16:08.07xZ (mtime 3 marker: repo + hidden +
    round229-t4 — chủ cửa T4-229) → GỠ trước 00:28:31Z** (≤12 phút 23 giây). Xem
    F-229-P2-1 dưới đây.
  - **Cửa DECODE #2 (F-229-P2-2): MỞ 00:29:13.523Z (mtime marker) → GỠ trước
    00:34:03Z** (≤4 phút 50 giây). Xem F-229-P2-2 dưới đây. Chủ cờ chưa xác minh.
  - **Cửa DECODE #3 (F-229-P2-3): MỞ 00:38:50.580Z (mtime marker) → GỠ trước
    00:44:17Z** (≤5 phút 27 giây). Xem F-229-P2-3 dưới đây. Chủ cờ chưa xác minh.
  - **Cửa DECODE #4: MỞ 00:47:45.823Z (mtime marker) → GỠ trước 00:52:20Z** (≤4 phút 35 giây). Lần chạy lệnh sửa F-229-P2-3 đầu tiên bị chặn ở gate đầu trong cửa này (không ghi gì). Chủ cờ chưa xác minh.
  - Trong lúc chờ cờ gỡ, P2 chỉ chạy lệnh đọc-only (ls/stat/md5sum/sleep/poll).
    Lần kiểm nguồn 00:08:01Z + 00:12:34Z + 00:28:41Z + 00:34:19Z + 00:44:30Z (md5 2 nguồn +
    gate + boot) đều rơi vào sau khi các cờ gỡ.
- Các lần kiểm (giờ Z, đều lượt exec riêng hoặc đầu lệnh nặng):
  #1a 23:43:14 + #1b 23:43:18 + #1c 23:43:33 (mở đợt — kiểm boot #176 + 2 nguồn +
  6 W1 + DECODE; nhóm này đứng ngay trước lần chạy render),
  #2a 23:44:05 + #2b 23:44:10 + #2c 23:44:25 (chạy pan229a),
  #3a 23:45:52 + #3b 23:45:55 + #3c 23:46:10 (chạy pan229b),
  #4a 23:47:07 + #4b 23:47:10 + #4c 23:47:25 (chạy pan229c),
  #5a 23:48:26 (sạch) + **#5b 23:48:4x GATE ĐỎ — DECODE hiện (pan-d BỊ CHẶN,
  exit 1, không chạy — xem §4)**,
  **cờ DECODE #1 mở 23:48:29.180Z (giữa #5a và #5b — xem trên)**,
  #5c 23:59:05 + #5d 23:59:09 + #5e 23:59:24 (chạy pan229d — sau khi cờ gỡ),
  #6a 00:00:21 + #6b 00:00:30 + #6c 00:00:45 (chạy analyze),
  #7a 00:01:19 + #7b 00:01:24 + #7c 00:01:39 (chạy max),
  #8a 00:02:23 + #8b 00:02:28 + #8c 00:02:43 (chạy warmup),
  #9a 00:03:03 + #9b 00:03:07 + #9c 00:03:22 (chạy unit test),
  #10a 00:03:35 + #10b 00:03:44 + #10c 00:03:59 (chạy tsc),
  #11a 00:05:29 + #11b 00:05:35 + #11c 00:05:50 (chạy vite build),
  #12a 00:08:01 + #12b 00:12:34 (trước khi viết LIMITS lần đầu — kiểm boot #177 +
  aggregate-228 `3bac7015` + GAP `21e7198c` + 6 W1 + DECODE, sạch),
  #13a 00:17:23 **GATE ĐỎ — W1 hiện (xem F-229-P2-1)**,
  #13b 00:28:41 (trước khi viết lại LIMITS lần 2 — kiểm boot #177 +
  aggregate-228 `3bac7015` + GAP `21e7198c` + 6 W1 + DECODE, sạch),
  #14a 00:32:25 **GATE ĐỎ — DECODE hiện (xem F-229-P2-2)**,
  #14b 00:34:19 (trước khi viết lại LIMITS lần 3 — kiểm boot #177 +
  aggregate-228 `3bac7015` + GAP `21e7198c` + 6 W1 + DECODE, sạch),
  #14c 00:37:38 (ngay sau khi viết lại LIMITS lần 3 — kiểm boot #177 + 6 W1 +
  DECODE, sạch; file mtime 00:37:33Z ngoài mọi cửa),
  #15a 00:44:30 (trước khi sửa F-229-P2-3 — kiểm boot #177 +
  aggregate-228 `3bac7015` + GAP `21e7198c` + 6 W1 + DECODE, sạch); lần chạy lệnh
  sửa đầu (~00:47:5xZ) bị chặn ở gate đầu (DECODE #4 mở 00:47:45Z — không ghi gì),
  #16a 00:53:18 (riêng, sạch, sau khi cửa #4 gỡ),
  #16b/#16c (double-gate trong lệnh sửa — 2 lần kiểm liên tiếp, sạch; sửa lúc 00:54:59ZZ),
  #16d — kiểm gate ngay sau khi sửa (lượt exec riêng sau lệnh sửa; giờ + kết quả xem báo cáo cuối của P2-229 gửi parent).
  *Ngoài các cặp gate trên, mỗi lần chạy nặng còn có 1 lần kiểm gate ngay sau khi chạy
  xong (render 23:44:00Z, pan-a 23:45:46Z, pan-b 23:47:04Z, pan-c 23:48:21Z,
  pan-d 00:00:14Z, analyze 00:00:45Z, max 00:01:39Z, warmup 00:02:44Z,
  unit 00:03:23Z, tsc 00:05:23Z, vite 00:06:36Z — đều sạch trừ lần pan-d bị chặn
  ở #5b).*
- Các lần poll chỉ-đọc trong lúc chờ cờ DECODE #1 gỡ: 23:49:36Z (còn mở),
  23:50:34Z (còn mở), 23:52:00Z (còn mở), 23:53:01Z (còn mở), 23:54:00Z (còn mở),
  23:54:58Z (còn mở), 23:55:56Z (còn mở), 23:56:56Z (còn mở), 23:57:55Z (còn mở),
  23:58:57Z (đã gỡ). Các lần poll chỉ-đọc trong lúc chờ cửa W1 gỡ: 00:19:31Z,
  00:20:50Z, 00:21:56Z, 00:23:00Z, 00:24:02Z, 00:25:06Z, 00:26:07Z, 00:27:17Z
  (còn mở), 00:28:31Z (đã gỡ). Poll trong lúc chờ cửa DECODE #2 gỡ: 00:34:03Z
  (đã gỡ — chỉ 1 lần poll, cửa ngắn). Poll trong lúc chờ cửa DECODE #3 gỡ: 00:44:17Z (đã gỡ — chỉ 1 lần poll, cửa ngắn). Poll trong lúc chờ cửa DECODE #4 gỡ: 00:51:18Z (còn mở), 00:52:20Z (đã gỡ).
- Chạy nặng trong đợt (đều ngoài mọi cửa W1/DECODE quan sát được; tsc/vite
  build chạy khi cờ DECODE vắng): render.js 6 lượt (~42 s), vite preview 4 phiên
  (5193) + media server (5194) + Chromium headless 4 phiên (~96 s + ~69 s +
  ~72 s + ~65 s), vite build 1 lần (39,59 s), tsc 1 lần (~99 s), unit test
  1 lần (~16 s).
- **F-229-P2-1 — P2 TỰ BÁO: W1 MỞ GIỮA LÚC VIẾT LIMITS LẦN ĐẦU (MỚI).** Dòng thời
  gian (giờ Z, đều có bằng chứng file): gate #12b sạch 00:12:34Z (kiểm boot #177 +
  aggregate-228 `3bac7015` + GAP `21e7198c` + 6 W1 + DECODE); P2 bắt đầu viết
  LIMITS ngay sau đó; marker W1-ACTIVE (repo-1 + hidden + round229-t4 — chủ cửa
  T4-229) xuất hiện (mtime) lúc **00:16:08.07xZ** — GIỮA lúc viết; file LIMITS
  mtime **00:16:48.416Z — NẰM TRONG cửa W1** (cửa gỡ trước 00:28:31Z). P2 phát
  hiện ở gate #13a 00:17:23Z (BÁO ĐỎ — repo W1-ACTIVE hiện) và DỪNG MỌI lần ghi,
  chờ read-only tới khi cửa gỡ (poll 00:19:31Z–00:27:17Z còn mở; 00:28:31Z đã gỡ),
  double-gate sạch (#13b 00:28:41Z) rồi **VIẾT LẠI LIMITS (lần 2, cùng nội dung +
  đính chính boot #177 + sự cố này)**. **Phân tích mẫu:** giống F-228-P2-1 (cờ mở
  GIỮA lúc chạy, lần chạy bắt đầu sạch) — KHÁC F-227-P2-1 (gate BÁO ĐỎ trước khi
  chạy mà vẫn chạy). P2 KHÔNG tự phán mức độ — parent/T10 phán: (i) bản LIMITS
  đầu (mtime trong cửa W1) có tính là ghi trong cửa không; (ii) bản viết lại sau
  khi cửa gỡ có được chấp nhận không (P2 cho rằng CÓ — cùng nội dung, double-gate
  sạch, không cờ nào hiện lúc viết lại); (iii) chuỗi W1 0 vi phạm (0 sau đợt 228
  theo (g)-228) có bị ảnh hưởng không. **Biện pháp ngăn tái diễn:** xem §4 —
  kiểm gate NGAY SAU khi ghi + viết lại sau khi cửa gỡ; chia LIMITS thành nhiều
  lần ghi nhỏ hơn từ 230.
- **F-229-P2-2 — P2 TỰ BÁO: DECODE MỞ GIỮA LÚC VIẾT LẠI LIMITS LẦN 2 (MỚI).**
  Dòng thời gian (giờ Z, đều có bằng chứng file): gate #13b sạch 00:28:41Z (kiểm
  boot #177 + aggregate-228 `3bac7015` + GAP `21e7198c` + 6 W1 + DECODE); P2 bắt
  đầu viết lại LIMITS ngay sau đó; marker DECODE-MEASURING xuất hiện (mtime) lúc
  **00:29:13.523Z** — GIỮA lúc viết (28 giây sau khi lệnh ghi phát); file LIMITS
  mtime **00:32:13.990Z — NẰM TRONG cửa DECODE #2** (cửa gỡ trước 00:34:03Z). P2
  phát hiện ở gate #14a 00:32:25Z (BÁO ĐỎ — DECODE hiện) và DỪNG MỌI lần ghi, chờ
  read-only tới khi cửa gỡ (poll 00:34:03Z đã gỡ), double-gate sạch (#14b 00:34:19Z)
  rồi **VIẾT LẠI LIMITS (lần 3 — bản này, cùng nội dung + đính chính này)** và
  kiểm gate ngay sau khi ghi (#14c 00:37:38Z sạch; file mtime 00:37:33Z ngoài mọi
  cửa). **Phân tích mẫu:** giống F-229-P2-1 (cờ mở GIỮA lúc ghi, lần ghi bắt đầu
  sạch) — KHÁC F-227-P2-1 và F-228-P1-2 (gate BÁO ĐỎ trước khi chạy mà vẫn chạy).
  P2 KHÔNG tự phán mức độ — parent/T10 phán: (i) bản LIMITS lần 2 (mtime trong
  cửa DECODE #2) có tính là ghi trong cửa không; (ii) bản lần 3 (viết lại sau khi
  cửa gỡ, double-gate sạch) có được chấp nhận không; (iii) chuỗi DECODE riêng
  (9 sau đợt 228 theo (h)-228) có bị ảnh hưởng không. Chủ cờ DECODE #2 chưa xác
  minh (marker không ghi chủ).
- **F-229-P2-3 — P2 TỰ BÁO: DECODE MỞ GIỮA LÚC APPEND CHUNK 2 (MỚI).**
  Dòng thời gian (giờ Z, đều có bằng chứng file): gate #14c sạch 00:37:38Z (kiểm
  boot #177 + 6 W1 + DECODE ngay sau khi viết lại LIMITS lần 3); P2 bắt đầu append
  chunk 2 (§4–§8) ngay sau đó; marker DECODE-MEASURING xuất hiện (mtime) lúc
  **00:38:50.580Z** — GIỮA lúc append (~65 giây sau khi lệnh append phát); file LIMITS
  mtime **00:40:48.986Z — NẰM TRONG cửa DECODE #3** (cửa gỡ trước 00:44:17Z). P2
  phát hiện ở gate 00:40:54Z (BÁO ĐỎ — DECODE hiện) và DỪNG MỌI lần ghi, chờ
  read-only tới khi cửa gỡ (poll 00:44:17Z đã gỡ), double-gate sạch (#15a 00:44:30Z).
  Lần chạy lệnh sửa đầu (~00:47:5xZ) bị chặn ở gate đầu vì cửa DECODE #4 mở
  00:47:45Z (không ghi gì — xem dưới); chờ cửa #4 gỡ (poll 00:51:18Z còn mở,
  00:52:20Z đã gỡ), kiểm gate riêng (#16a 00:53:18Z sạch) + double-gate trong lệnh
  sửa lần 2 (sửa lúc 00:54:59ZZ) rồi **SỬA NHANH BẰNG SCRIPT PYTHON (atomic write,
  <1 s — bản này)** và kiểm gate ngay sau khi sửa (#16d — giờ + kết quả xem báo cáo
  cuối của P2-229; file mtime sau sửa ngoài mọi cửa). **Phân tích mẫu:** giống
  F-229-P2-1/F-229-P2-2 (cờ mở GIỮA lúc ghi, lần ghi bắt đầu sạch) — KHÁC F-227-P2-1
  và F-228-P1-2 (gate BÁO ĐỎ trước khi chạy mà vẫn chạy). P2 KHÔNG tự phán mức độ —
  parent/T10 phán: (i) bản append chunk 2 (mtime trong cửa DECODE #3) có tính là ghi
  trong cửa không; (ii) bản sửa nhanh sau khi cửa gỡ (double-gate sạch, atomic write)
  có được chấp nhận không; (iii) chuỗi DECODE riêng (9 sau đợt 228 theo (h)-228) có
  bị ảnh hưởng không. Chủ cờ DECODE #3 chưa xác minh (marker không ghi chủ).
  **Biện pháp ngăn tái diễn:** lần ghi LỚN qua tool write (~3–4 phút) đã bị cờ mở
  giữa lúc ghi 3 lần liên tiếp đợt này (W1 00:16:08Z, DECODE 00:29:13Z, DECODE
  00:38:50Z) — lần sửa này dùng script python nhanh (atomic write <1 s) sau
  double-gate sạch để rút cửa sổ rủi ro về ~0; từ 230, mọi lần sửa LIMITS sau khi đo
  xong đều dùng cách này khi cần sửa nhanh, và chia LIMITS thành nhiều lần ghi nhỏ
  (<10 KB/lần).
- File evidence/log trong cửa DECODE #1: **0 file** (xác minh bằng find — xem trên).
  File evidence/log trong cửa W1: **1 file — `docs/PHASE9_ROUND229_P2_LIMITS.md`
  bản đầu (mtime 00:16:48Z, trong cửa W1 mở 00:16:08Z — xem F-229-P2-1 trên;
  bản hiện tại là bản VIẾT LẠI lần 3 sau khi các cửa gỡ).** File evidence/log trong
  cửa DECODE #2: **1 file — `docs/PHASE9_ROUND229_P2_LIMITS.md` bản lần 2 (mtime
  00:32:13Z, trong cửa DECODE #2 mở 00:29:13Z — xem F-229-P2-2 trên; bản hiện tại
  là bản VIẾT LẠI lần 3).** File evidence/log trong cửa DECODE #3: **1 file — `docs/PHASE9_ROUND229_P2_LIMITS.md` bản append chunk 2 (mtime 00:40:48Z, trong cửa DECODE #3 mở 00:38:50Z — xem F-229-P2-3 trên; bản hiện tại là bản sửa nhanh sau khi cửa gỡ).** Ngoài 3 bản LIMITS này, 0 file P2 nào có mtime trong các cửa trên.
- **Ghi chú /tmp (bằng chứng watcher):** thư mục `/tmp/round229-p2/` do P2 tạo lúc
  mở đợt (23:42Z) KHÔNG CÒN TỒN TẠI lúc kiểm sau (00:06:36Z) — nhiều khả năng bị
  dọn theo reboot 23:50:43Z (cùng lúc 1 lần exec của P2 bị gián đoạn "service
  restarted"). Hệ quả: (1) không còn flagwatch log nào để đối chiếu trực tiếp —
  bằng chứng "không chồng lấn cờ" đợt này đứng trên: gate sạch trước/sau MỖI lần
  chạy nặng (đều ghi ở trên) + cửa DECODE #1 mở SAU khi pan-c xong (23:48:29Z >
  23:48:21Z) + find 0 file trong cửa; (2) watcher của pan-d đã khởi động nhưng
  không ghi được log (thư mục log đã mất) — pan-d vẫn an toàn vì chạy sau khi cờ
  gỡ với double-gate sạch + gate sạch ngay sau khi chạy xong. P2 ghi rõ giới hạn
  bằng chứng này thay vì khẳng định watcher log trống như đợt 228.

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (e)-222 / F-212-P2-1).
- File repo thêm: `docs/PHASE9_ROUND229_P2_LIMITS.md` (file này — bản VIẾT LẠI lần 3 + sửa nhanh F-229-P2-3 bằng script;
  bản đầu mtime 00:16:48Z trong cửa W1 + bản lần 2 mtime 00:32:13Z trong cửa DECODE #2 + bản append chunk 2 mtime 00:40:48Z trong cửa DECODE #3 đều đã được sửa lại sau khi các cửa gỡ — xem §7 F-229-P2-1/F-229-P2-2/F-229-P2-3).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round229-p2.txt`
  (NUL-delimited, **2 entry**: `docs/PHASE9_ROUND229_P2_LIMITS.md` +
  `docs/PHASE9_ROUND229_P2_LIMITS.md.done` — theo tiền lệ T7/T56/P2 đợt 213–228
  cho luồng chỉ viết LIMITS; đợt này ghi CẢ .done của chính mình vào paths theo
  brief).
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round229-p2/`
  (pan229.mjs, render229.mjs, analyze229.py, max229.py, warmup229.py, gate229.sh,
  watch-flag229.sh, run-heavy229.sh — xem §2):
  `pan229a-results.json` (153.758 B, 23:45:46Z, md5 `8219da9f…`),
  `pan229b-results.json` (216.400 B, 23:47:04Z, md5 `f9543803…`),
  `pan229c-results.json` (223.534 B, 23:48:21Z, md5 `48066c93…`),
  `pan229d-results.json` (250.882 B, 00:00:14Z, md5 `2eed2525…`),
  `render229-results.json` (8.334 B, 6 spec, 6/6 OK, 23:44:00Z, md5 `83f34412…`),
  `analyze229-results.txt` (18.021 B, đủ 4 lần + TÓM TẮT, 00:00:45Z),
  `max229-results.txt` (4.095 B, max chính xác 6 chữ số + đếm ô vượt + đếm GỒM cửa
  sổ đầu, 00:01:39Z),
  `warmup229-results.txt` (5.051 B, so sánh 4 pass ấm chuẩn vs 227a/227w + đồng hồ
  media từng pass, 00:02:44Z),
  `r229-*.spec.json` (6 file, 23:44:00Z),
  `media/` (7 file: tone-stereo.wav `6b14a452`, tone-stereo-214.mp3 `de65b3bc`,
  vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa` — 4 file byte-identical với 228;
  vid-audio-8s.mp4 `7a880825` — 8,000 s, 204.136 B, byte-identical với 228;
  tone-stereo-8s.wav `71809604` — 8,000 s, 1.536.044 B, byte-identical với 228;
  tone-stereo-8s.mp3 `b9b63282` — 8,000 s, 68.181 B, byte-identical với 228),
  `out/` (6 mp4 render + 6 wav giải mã),
  script đo trong thư mục evidence (xem §2).
