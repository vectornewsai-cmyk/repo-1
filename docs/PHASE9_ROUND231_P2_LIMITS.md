# PHASE9 — ROUND 231 — P2 LIMITS (cửa sổ đầu LOẠI khỏi max verdict trở lại — (k)-229; tone 0/56 SẠCH — CHUỖI 1 → 2; vid 0/28 SẠCH, cửa sổ đầu 4/4 SẠCH — ĐỢT SẠCH THỨ 2 LIÊN TIẾP cho F-220-P2-2; F-231-P2-1 TỰ BÁO — DECODE mở giữa pan-c, chạy lại sạch)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 41 theo hướng mới.
- Hạn cờ ~08:00Z, hạn cứng 08:35:51Z ngày 04/12/2026. Đóng ~06:1xZ.
- **Verdict đề xuất: ĐẠT (cửa sổ đầu LOẠI khỏi max verdict theo (k)-229 — khôi phục
  loại trừ F-217-P2-1 từ 230).** Parity tone: |Δ| max CHÍNH XÁC **0,046532 dB** trên
  56/56 ô ngoài cửa sổ đầu — **0/56 ô vượt giới hạn đứng 0,049 dB — CHUỖI 0/56 TIẾP
  TỤC (1 → 2).** Vid: |Δ| max CHÍNH XÁC **0,047944 dB** trên 28/28 ô kênh ngoài cửa
  sổ đầu — **ĐẠT giới hạn đứng ≤0,12 dB, biên 0,072 dB (RỘNG HƠN đợt 230: 0,055 dB).**
  **Cửa sổ đầu vid: 4/4 PASS SẠCH** (max 0,029551 dB) — **RAMP KHÔNG TÁI DIỄN LẦN 2
  LIÊN TIẾP** (xem §3.4; F-220-P2-2: đợt sạch thứ 2 liên tiếp — đề xuất parent ĐÓNG,
  parent quyết). Tính cả cửa sổ đầu (đối chiếu): tone 0/64, vid 0/32 — cùng max,
  cùng verdict. Sweep 0 dropout THỰC ×4 (số thô [0,1,0,0] — 1 cửa sổ im lặng trước
  first sound ở pass b do tải). Loop-wrap = 0 trên 16/16 case. UI 5/5 ×4 lần chạy.
  **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical).
  **W1: 0 sự cố.** **DECODE: 1 cửa trong lúc P2 làm việc (05:50:57–trước 06:00:22Z,
  ≤9m25s); 1 sự cố TỰ BÁO — F-231-P2-1** (DECODE mở giữa lúc chạy pan-c — xem §7;
  parent/T10 phán; lần chạy chồng lấn đã chạy LẠI sạch sau khi cờ gỡ, số chồng lấn
  KHÔNG tính vào verdict). **Đồng hồ media: toàn đợt 0,57–0,82× (lần sạch) —
  F-227-P2-2 GIỮ MỞ** (pass a chậm nhất đợt 0,61–0,67× dù gate sạch, không cờ; xem §4).

## §0. Tóm tắt

- **Nhiệm vụ (brief điều phối lượt cron 12:35 +07 04/12, run 263):** đo lại tone 56 ô +
  vid với phương pháp warm-up chuẩn, áp dụng quyết parent (k)-229 — F-220-P2-2 MỞ LẠI
  + khôi phục loại trừ F-217-P2-1 từ 230 (cửa sổ đầu LOẠI khỏi max verdict); tiếp tục
  chuỗi tone 0/56 (đang = 1 sau khi khôi phục ở 230); theo dõi F-227-P2-2 + cửa sổ đầu
  vid (nợ (k)-229: xác định TẠI SAO pass a đợt 229 ramp dù đã warm-up); giữ kỷ luật
  gate `&&` + kiểm gate bằng lượt exec riêng; viết LIMITS thành nhiều lần ghi nhỏ
  (<10 KB/lần, biện pháp F-229-P2-1/2/3). Dùng tiếp media tone 8 s + vid-audio-8s.mp4;
  không đo mono; không sửa code repo.
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần chạy
  độc lập trên boot #179 (pan231a 05:47–05:49Z + pan231b 05:49–05:50Z + pan231c CHẠY LẠI
  06:01–06:02Z + pan231d 06:02–06:03Z), MỖI PASS ĐỀU WARM-UP CHUẨN (1 case throwaway
  trước khi đo thật — xem §2):** stereo tone 8 s wav/mp3: |Δ| ≤ **0,045 dB** (lần a —
  chính xác 0,045045) / **0,047 dB** (lần b — chính xác 0,046532) / **0,046 dB** (lần c
  chạy lại — chính xác 0,046344) / **0,046 dB** (lần d — chính xác 0,045749).
  **0/56 ô vượt 0,049 dB — CHUỖI 0/56 TIẾP TỤC (1 → 2).** Δ so với lý thuyết
  balancePanGains ≤ 0,006 dB. Kênh câm ở pan ±1: R tại pan −1 là −97..−216 dBFS; L tại
  pan +1 là −120..−216 dBFS.
- **Vid cửa DÀI, media 8 s (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤
  **0,022 dB** (lần a — chính xác 0,022267) / **0,048 dB** (lần b — chính xác 0,047944)
  / **0,026 dB** (lần c chạy lại — chính xác 0,025865) / **0,040 dB** (lần d — chính
  xác 0,040291). 20/20 ô bước-pan ≤0,048 dB ngoài cửa sổ đầu (16/16 ô ngoài cửa sổ
  đầu). **max toàn đợt NGOÀI cửa sổ đầu 0,047944 dB ≤ giới hạn đứng 0,12 dB — ĐẠT
  với biên 0,072 dB (RỘNG HƠN đợt 230: 0,055 dB).** 28/28 ô kênh ≤0,047944 dB ngoài
  cửa sổ đầu.
- **Cửa sổ ĐẦU (pan −1) — 4/4 PASS SẠCH, KHÔNG RAMP:** vid
  **+0,025949**/+0,029551/+0,022347/+0,026546 dB (xem §3.4); tone wav
  +0,020288/+0,018782/+0,017067/+0,019403 dB; tone mp3
  +0,019253/+0,020482/+0,018087/+0,019238 dB (tone cửa sổ đầu SẠCH cả 4 pass).
  **Tính cả cửa sổ đầu (đối chiếu — KHÔNG phải verdict từ 230): vid max toàn đợt
  0,047944 dB — 0/32 ô kênh vượt 0,12 dB; tone không đổi (0,046532 dB, 0/64).**
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần
  (luật F-217-P2-2; first sound 90/115/29/84 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s)
  cho 0/0/0/0; số thô (đếm cả cửa sổ đầu) cho 0/1/0/0 — lần b CÓ 1 cửa sổ im lặng
  trước first sound (tải). Tỉ lệ L/R đơn điệu, qua 0 dB tại pan ~0.
- **UI hồi quy 5/5 ×4 lần chạy** (a, b, c chạy lại, d): bundle 0 `createStereoPanner`;
  slider Pan track Video 1 → store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical).
- **KHÔNG đo mono đợt này** (dừng theo dõi theo (d2)-219 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-230 ĐỔI GIỮA LÚC P2 LÀM VIỆC — NGUỒN GỐC CHƯA NGÃ NGŨ)

- **Quyết parent ĐÃ XÁC MINH — (k)-229 (đọc trực tiếp từ aggregate-229 trên đĩa):**
  `docs/PHASE9_ROUND229_LIMITS.md` — **F-220-P2-2 MỞ LẠI** (ramp tái diễn ở pass a
  −0,203458 dB, chữ ký 227a, DÙ đã warm-up chuẩn — điều kiện (j)-228 đã kích hoạt);
  **khôi phục loại trừ F-217-P2-1 TỪ 230** (cửa sổ đầu lại loại khỏi max verdict).
  P2-231 đo theo quyết này: verdict đứng trên số NGOÀI cửa sổ đầu; cửa sổ đầu báo
  riêng + đối chiếu gồm-cửa-sổ-đầu song song. Nợ (k)-229 sang P2-231: xác định TẠI SAO
  pass a ramp dù đã warm-up — trả lời ở §3.4 (giả thuyết "pass đầu của phiên" +
  "boot lạnh" + "đồng hồ chậm" đều bị bằng chứng đợt này làm yếu; ramp vẫn là sự kiện
  1/17, chưa xác định được cơ chế kích hoạt).
- **§14.2-230 — ĐỔI TRONG LÚC P2 LÀM VIỆC, NGUỒN GỐC CHƯA NGÃ NGŨ (ghi rõ để
  parent/T10 phán, theo tiền lệ đợt 186/187 — KHÔNG tự đếm là điền sẵn hay sạch):**
  - Lúc P2 mở đợt 05:45:53Z, aggregate-230 là **51.546 B / md5 `55da3b3e`** — KHỚP
    brief điều phối ("§14.2-230 VẪN TRỐNG — parent chưa viết quyết"). T01-231 kiểm
    độc lập ~05:49Z (GAP §159): "§14.2 TRỐNG HOÀN TOÀN khi T01-231 kiểm lúc ~05:49Z
    04/12 — CHƯA có quyết parent".
  - Lúc P2 kiểm lại 06:07:59Z, aggregate-230 là **75.937 B / md5 `0cfd825b`**, mtime
    **05:59:54Z** — §14.2 đã điền 19 bullet (a)–(s), với dòng (dòng 13) ghi
    "(§14.2 do parent viết 03:20:39Z, 19 bullet (a)–(s), đợt sạch thứ 21)".
  - **Hai điểm mâu thuẫn nội bộ P2 tự kiểm được trên đĩa:** (1) mốc "03:20:39Z"
    KHÔNG THỂ là giờ viết §14.2-230 — hai lần kiểm độc lập (P2 05:45:53Z + T01-231
    ~05:49Z) đều thấy §14.2 TRỐNG sau mốc đó; 03:20:39Z chính là mtime aggregate-229
    lúc parent viết §14.2-229 (ghi ngay trong (i) của bản §14.2-230 mới: "agg mtime
    03:20:39Z"). (2) dòng 13 ghi "đợt sạch thứ 21" trong khi bullet (a) cùng file
    ghi "ĐỢT SẠCH THỨ 22" — mâu thuẫn nhau (21 là số của đợt 229 theo MEMORY.md).
  - **GAP cũng đổi cùng khung giờ:** GAP 1.593.552 B / `ba4da3b6` / 2.957 dòng,
    mtime 05:59:39Z (§159 của T01-231) — 15 giây trước khi aggregate đổi 05:59:54Z.
    P2 kiểm GAP lúc 06:07:59Z: KHÔNG đổi sau 05:59:39Z (ổn định tới lúc viết LIMITS).
  - **Kết luận của P2:** nguồn gốc §14.2-230 CHƯA NGÃ NGŨ — không đếm là điền sẵn
    lần thứ 33, cũng không đếm là sạch; tổng điền sẵn GIỮ 32, tổng đợt sạch GIỮ 22
    cho tới khi parent/T10 phán. **Nội dung P2-liên-quan trong bản đã điền KHỚP
    brief + (k)-229 đã xác minh** nên P2 áp dụng như BÀN GIAO (ghi rõ nguồn, không
    mạo nhận là quyết parent): (k) "F-220-P2-2 GIỮ MỞ (1 đợt sạch chưa đủ đóng —
    cần đợt sạch thứ 2 liên tiếp ở 231; loại trừ F-217-P2-1 vẫn hiệu lực)" và (s)
    "P2-231: F-220-P2-2 watch (đợt sạch thứ 2 để đóng) + F-227-P2-2 watch + tone
    chain (đang 1)"; (j) "F-230-P2-1 = KHÔNG vi phạm" (chấp nhận lần chạy lại
    pan-b-230); (i) quy tắc mới từ 231: "các luồng kiểm lại marker ngay trước khi
    ghi .done/paths dù LIMITS vừa hạ cánh" — P2 ÁP DỤNG đợt này (xem §7).
  - P2 KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết. P2 KHÔNG dùng
    `hidden_files/round231-*` của luồng khác làm nguồn (chỉ ghi nhận: lúc 06:07:59Z,
    P3/P4-231 CHƯA nộp LIMITS — xem §3.6 — nên không có đối chiếu chéo P3/P4 đợt này).
- **Boot #179 xác minh:** boot_id `2da672dd-e1ee-4706-8509-ea6879672d10` (khớp brief);
  /proc/1 start 05:12:25Z; uptime -s 2026-12-04 05:12:25; btime 1796361145 =
  05:12:25Z (theo brief). Toàn bộ phép đo đợt này trên MỘT boot (#179) — reboot
  #178→#179 xảy ra 05:12:25Z, TRƯỚC khi P2 mở đợt 05:45Z (khác 230: reboot giữa đợt).
  POSTBOOT #179 CHƯA CÓ (nợ T56-231, theo (s) §14.2-230 bản đã điền — nguồn bàn giao).

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 230, đổi tên 230→231; logic đo KHÔNG đổi —
chỉ ĐỔI verdict về loại trừ cửa sổ đầu theo (k)-229, xem §3.5):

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

- **Media thật:** bản sao byte-identical sang `round231-p2/media/` (md5 khớp từng
  file với 230 — xem §8): `tone-stereo.wav` (4 s, CHỈ cho render đối chiếu);
  `tone-stereo-214.mp3` (4 s, giữ lại đối chiếu); `vid-audio.mp4` (gốc 4 s — CHỈ
  dùng cho render đối chiếu); `black.mp4`; `vid-audio-8s.mp4` (8,000 s, 204.136 B,
  md5 `7a880825` — media vid cho preview, dùng tiếp); `tone-stereo-8s.wav`
  (8,000 s, 1.536.044 B, md5 `71809604`) + `tone-stereo-8s.mp3` (8,000 s,
  68.181 B, md5 `b9b63282`) — media tone 8 s từ đợt 221 (F-221-P2-1, dùng tiếp).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.8):
  stereo wav/mp3 8 s −27,09/−27,09 dBFS; vid 8 s −27,11/−27,10 dBFS — giống hệt
  nhau cả bốn lần chạy (+ lần chạy lại c).
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 6 spec r231-* (stereo ×5 + vid inherit −0,5 — GIỮ NGUYÊN
  spec 230, dùng tone-stereo.wav 4 s gốc + vid-audio.mp4 4 s gốc; render là chuẩn
  MỨC, không phụ thuộc độ dài media — input RMS 8 s = 4 s = −27,09 dBFS nên chuẩn
  render không đổi); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc). Kết quả
  đầy đủ trong render231-results.json. Phân tích so vid preview với bản đồ
  render tone theo pan (như 218–231 — cùng gain pan, cùng mức input).
- **Phân tích:** analyze231.py đọc số render TRỰC TIẾP từ render231-results.json
  (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3); max CHÍNH XÁC
  (6 chữ số thập phân) kiểm riêng bằng max231.py (không chỉ số làm tròn
  3 chữ số của analyze — bài học F-219-P2-2); max231.py còn đếm loop-wrap
  (ct giảm đột ngột >0,5 s) từng case + đếm ô vượt ngưỡng từng loại + đếm ô vượt
  GỒM cửa sổ đầu (đối chiếu — verdict đợt này LOẠI cửa sổ đầu, xem §3.5).
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); **vid cửa dài: 0,6 s cuối
  mỗi hold 1,0 s** (single-playthrough, loop=false — media 8 s, đo 5,0 s).
  Tone 8 s đo steps 6,0 s / sweep 7,3 s < 8,0 s nên KHÔNG BAO GIỜ chạm seam
  (loop=true vẫn giữ như 230 — file không bao giờ chạy tới cuối).
- **Quy ước đếm ô (kế thừa 218–231, GHI RÕ để T10 kiểm lại):** tone: 56 ô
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
  cùng phiên trình duyệt/engine đã ấm. Script: khối (0w) trong pan231.mjs
  VÔ ĐIỀU KIỆN; `out.warmup = {ran: true, frames, totalMs}` ghi lại từng pass
  để kiểm chứng. Diff pan230→pan231 + render230→render231 + analyze230→analyze231 +
  max230→max231 + warmup230→warmup231 đã kiểm: CHỈ đổi tên/đường dẫn + cập nhật
  wording (k)-229 + gate 4 đường marker (xem §7); watch-flag231.sh thêm
  round230-t4 vào siêu tập kiểm (round225–231-t4).
- **Kỷ luật cờ DECODE + luật W1/DECODE hợp nhất (T2-226 §7, hiệu lực từ đợt 227):
  chỉ chạy việc nặng / ghi file khi cờ DECODE vắng 2 lần kiểm liên tiếp.**
  Mỗi lần chạy nặng/ghi: gate231.sh → sleep 15 s → gate231.sh lần 2 → mới chạy;
  đồng thời watcher poll cờ 2 s/lần suốt lúc chạy + kiểm gate ngay sau khi chạy
  xong. Watcher ghi flagwatch log ra `/tmp/round231-p2/` (không ghi vào
  hidden_files trong lúc chạy); chỉ copy vào hidden_files SAU khi gate sạch và
  chỉ khi log non-empty (tức cờ đã hiện). **BÀI HỌC BẮT BUỘC F-227-P2-1 — ÁP DỤNG
  ĐẦY ĐỦ ĐỢT NÀY:** mọi lệnh exec nối gate + chạy nặng đều dùng `&&` (gate fail
  thì dừng toàn bộ lệnh — KHÔNG còn `;` ở vị trí nối gate-chạy); đồng thời kiểm
  gate BẰNG LƯỢT EXEC RIÊNG trước mỗi lần chạy nặng. **Quy tắc mới từ 231
  ((i) §14.2-230 bản đã điền — nguồn bàn giao, xem §1): kiểm lại marker ngay
  trước khi ghi .done/paths dù LIMITS vừa hạ cánh** — P2 áp dụng ở §8 (gate
  riêng trước khi tạo .done + paths). Đợt này 14 nhóm kiểm gate (xem §7);
  1 lần gate sau pan-c BÁO ĐỎ (DECODE mở giữa pan-c — xem F-231-P2-1); 5/6 lần chạy
  nặng CÓ WATCHER không chồng lấn cờ DECODE (render, pan a, pan b, pan c chạy lại,
  pan d — log /tmp/round231-p2/ trống/không có; pan c lần đầu CÓ chồng lấn — xem
  §7); analyze/max/warmup + 2 lần kiểm overlap chạy double-gate KHÔNG watcher
  (việc nhẹ, sau khi cờ gỡ); unit/tsc/vite chạy sau khi cờ gỡ + gate sạch.
- Script: `pan231.mjs` (+ khối warm-up chuẩn (0w) vô điều kiện), `render231.mjs`,
  `analyze231.py`, `max231.py`, `warmup231.py` (so sánh 4 pass ấm chuẩn vs
  227a lạnh + 227w ấm thí nghiệm + đồng hồ media từng pass), `gate231.sh` (kiểm
  4 đường marker: DECODE-MEASURING + 3 W1-ACTIVE — repo + hidden + round231-t4),
  `watch-flag231.sh` (poll cờ 2 s/lần; kiểm 10 đường — siêu tập gồm round225–231-t4),
  `run-heavy231.sh` (chạy việc nặng + watcher theo PID, không bao giờ
  pkill -f — bài học F-224-P2-1) — xem §8.

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone 8 s — lần a (260/277 mẫu, #179, 05:47–05:49Z):** input −27,09 dBFS/kênh.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | prev mp3 L/R (dBFS) | Δprev−ren (mp3) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,09 / câm | **+0,020** / — | −27,09 / câm | **+0,019** / — |
| −0,5 | −27,78 / −35,43 | +0,043 / +0,045 | −27,78 / −35,44 | +0,044 / +0,044 |
| 0 | −27,09 / −27,09 | +0,018 / +0,032 | −27,09 / −27,09 | +0,020 / +0,036 |
| +0,5 | −35,44 / −27,78 | +0,039 / −0,003 | −35,43 / −27,78 | +0,041 / −0,004 |
| +1 | câm / −27,10 | — / +0,022 | câm / −27,09 | — / +0,023 |

→ Ngoài cửa sổ đầu: |Δ| ≤ **0,045 dB** (chính xác 0,045045 — ô wav pan −0,5 R).
**0/56 ô vượt 0,049 dB.** Δprev−lý thuyết ≤ 0,002 dB. Cửa sổ đầu
wav +0,020288 dB, mp3 +0,019253 dB (SẠCH — xem §3.4).

**Stereo tone 8 s — lần b (281/203 mẫu, #179, 05:49–05:50Z):** |Δprev−ren| ≤ **0,047 dB**
(chính xác 0,046532 — ô mp3 pan −0,5 L; wav −1: +0,019 — sạch; −0,5: +0,042/+0,044;
0: +0,018/+0,035; +0,5: +0,040/−0,007; +1: R +0,025; mp3 −1: +0,020 — sạch; mp3
−0,5 L +0,047/R +0,045; 0: +0,022/+0,035; +0,5: +0,038/+0,004; +1: R +0,028).
Δprev−lý thuyết ≤ 0,006 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần c CHẠY LẠI (279/296 mẫu, #179, 06:01–06:02Z):** |Δprev−ren| ≤ **0,046 dB**
(chính xác 0,046344 — ô mp3 pan −0,5 R; wav −1: +0,017 — sạch; −0,5: +0,043/+0,041;
0: +0,017/+0,033; +0,5: +0,034/+0,002; +1: R +0,028; mp3 −1: +0,018 — sạch; mp3
−0,5 L +0,046/R +0,046; 0: +0,018/+0,035; +0,5: +0,041/−0,002; +1: R +0,027).
Δprev−lý thuyết ≤ 0,006 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần d (294/299 mẫu, #179, 06:02–06:03Z):** |Δprev−ren| ≤ **0,046 dB**
(chính xác 0,045749 — ô mp3 pan −0,5 R; wav −1: +0,019 — sạch; −0,5:
+0,045/+0,044; 0: +0,015/+0,030; +0,5: +0,043/−0,001; +1: R +0,029; mp3 −1:
+0,019 — sạch; mp3 −0,5 L +0,045/R +0,046; 0: +0,018/+0,036; +0,5: +0,039/−0,006;
+1: R +0,025). Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam
(loop-wrap=0).

→ **Ngoài cửa sổ đầu: 56 ô stereo, max toàn đợt CHÍNH XÁC 0,046532 dB**
(lần b, ô mp3 pan −0,5 L). **0/56 ô vượt 0,049 dB — CHUỖI 0/56 TIẾP TỤC (1 → 2).**
Tính cả cửa sổ đầu: 0/64 ô vượt (cùng max — cửa sổ đầu tone SẠCH cả
4 pass, max 0,020482 dB). Top 5 ô |Δ|: b mp3 −0,5 L +0,046532; c mp3 −0,5 R
+0,046344; c mp3 −0,5 L +0,046295; d mp3 −0,5 R +0,045749; b mp3 −0,5 R
+0,045462. Ô outlier 22 lần chạy 218–231: 0,041–0,052 dB — dao động ngẫu nhiên,
không lệch hệ thống (đợt này 0,045–0,047 dB — ÊM HƠN 230 là 0,044–0,049 dB).

### 3.2. Video thật vid-audio-8s.mp4, cửa dài (single-playthrough, loop=false, hold 1,0 s, lấy 0,6 s cuối) — giới hạn đứng ≤0,12 dB

| pan | lần a prev L/R | lần a Δprev−ren L/R | lần b prev L/R | lần b Δprev−ren L/R | lần c* prev L/R | lần c* Δprev−ren L/R | lần d prev L/R | lần d Δprev−ren L/R |
|---|---|---|---|---|---|---|---|---|
| −1 | −27,09 / câm | **+0,026** | −27,08 / −107,84 | **+0,030** | −27,09 / −103,16 | **+0,022** | −27,09 / −111,07 | **+0,027** |
| −0,5 | −27,84 / −35,48 | −0,019 / −0,004 | −27,84 / −35,53 | −0,015 / −0,048 | −27,82 / −35,49 | +0,006 / −0,006 | −27,86 / −35,46 | −0,038 / +0,019 |
| 0 | −27,13 / −27,14 | −0,018 / −0,016 | −27,10 / −27,15 | +0,005 / −0,019 | −27,09 / −27,13 | +0,017 / −0,000 | −27,12 / −27,13 | −0,009 / −0,001 |
| +0,5 | −35,50 / −27,77 | −0,022 / +0,008 | −35,47 / −27,77 | +0,008 / +0,009 | −35,47 / −27,78 | +0,010 / +0,001 | −35,45 / −27,78 | +0,025 / −0,001 |
| +1 | câm / −27,13 | — / −0,008 | câm / −27,12 | — / +0,000 | câm / −27,09 | — / +0,026 | câm / −27,08 | — / +0,040 |

\* lần c = lần CHẠY LẠI sau F-231-P2-1 (xem §7); lần c gốc chồng lấn DECODE — số riêng ở §3.4/§7, KHÔNG tính vào verdict.

→ Ngoài cửa sổ đầu, trên 20 ô bước-pan (28 ô kênh): |Δ| max **0,048 dB** (chính xác
0,047944 — lần b pan −0,5 R); 20/20 ô bước-pan ≤0,048 dB ngoài cửa sổ đầu
(16/16 ô ngoài cửa sổ đầu). **≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,072 dB
(RỘNG HƠN đợt 230: 0,055 dB).** KHÔNG còn ô vô hiệu nào.
**Tính cả cửa sổ đầu (đối chiếu): max toàn đợt 0,047944 dB — 0/32 ô kênh vượt
0,12 dB; 0/20 ô bước-pan vượt.**
Top 5 ô kênh (gồm cửa sổ đầu): b −0,5 R −0,047944; d +1,0 R +0,040291; d −0,5 L
−0,037565; b −1,0 L +0,029551; d −1,0 L +0,026546. Top 5 ô kênh NGOÀI cửa sổ
đầu: b −0,5 R −0,047944; d +1,0 R +0,040291; d −0,5 L −0,037565; c +1,0 R
+0,025865; d +0,5 L +0,024722.
- Vid NGOÀI cửa sổ đầu êm hơn đợt 230 (max 0,065 → 0,048 dB) dù đồng hồ media
  đợt này CHẬM HƠN (0,57–0,82× vs 0,54–1,00× — xem §4): tương quan giữa đồng hồ
  chậm và độ lớn sai số VẪN không ổn định qua các đợt (230 lần d chậm nhất nhưng
  vid êm hơn 229; 231 lần a chậm nhất mà vid êm nhất đợt) — không đủ căn cứ kết
  luận nhân quả; số đo vẫn hợp lệ (RMS lấy trên cửa sổ steady-state; mọi ô ngoài
  cửa sổ đầu vẫn trong giới hạn với biên 0,072 dB). Lệch vid so với lý thuyết
  (ngoài cửa sổ đầu): −0,093..+0,014 dB (lớn nhất lần b pan −0,5 R −0,093) — cùng
  họ nhiễu, không phải lệch hệ thống (dấu đổi chiều qua các lần và các ô).
- Lưu ý về ct (vị trí media): lần a vid ct cuối cửa sổ pan +1 là 3,26 s; các lần
  b/c/d là 3,34/3,43/3,68 s (xem F-227-P2-2). F-218-P2-1 vẫn sửa đúng
  (media vid 8 s không chạm cuối — ct-max mọi lần đều < 8,0 s).

### 3.3. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav 8 s, 7,3 s)

- **Lần a (313 mẫu) / b (284 mẫu) / c chạy lại (354 mẫu) / d (318 mẫu): Dropout THỰC: 0**
  cả bốn lần (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound; first sound
  wall 90 / 115 / 29 / 84 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0; số thô
  (đếm cả cửa sổ đầu) cho 0/1/0/0 — lần b CÓ 1 cửa sổ im lặng trước first sound
  (tải — cùng họ với 229a/b, 230d; first sound lần b 115 ms là chậm nhất trong 4 lần,
  phù hợp tải lúc pass b — xem §4).
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả bốn lần:
  lần a: −1 → +28,01 dB; −0,5 → +7,50 dB; 0 → −0,04 dB; +0,5 → −7,71 dB;
  +1 → −25,88 dB. Lần b: −1 → +32,20 dB; −0,5 → +7,84 dB; 0 → −0,23 dB;
  +0,5 → −7,59 dB; +1 → −26,79 dB. Lần c: −1 → +28,68 dB; −0,5 → +7,74 dB;
  0 → +0,21 dB; +0,5 → −7,70 dB; +1 → −26,27 dB. Lần d: −1 → +29,00 dB;
  −0,5 → +8,01 dB; 0 → +0,21 dB; +0,5 → −7,05 dB; +1 → −26,50 dB.
  Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±26–32 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214–231.)

### 3.4. Cửa sổ đầu + F-220-P2-2 (4/4 PASS SẠCH — RAMP KHÔNG TÁI DIỄN LẦN 2 LIÊN TIẾP)

**Cửa sổ đầu (pan −1) — CHÍNH XÁC 6 chữ số:**

| ô cửa sổ đầu | lần a | lần b | lần c* | lần d | 227a (lạnh, đối chứng) | 227w (ấm, thí nghiệm) |
|---|---|---|---|---|---|---|
| tone wav −1 L | +0,020288 (sạch) | +0,018782 (sạch) | +0,017067 (sạch) | +0,019403 (sạch) | +0,019540 | +0,018173 |
| tone mp3 −1 L | +0,019253 (sạch) | +0,020482 (sạch) | +0,018087 (sạch) | +0,019238 (sạch) | +0,022055 | +0,020467 |
| vid −1 L | **+0,025949 (sạch)** | **+0,029551 (sạch)** | **+0,022347 (sạch)** | **+0,026546 (sạch)** | **−0,211298 (LỆCH LỚN)** | **−0,017829 (sạch)** |

\* lần c = lần CHẠY LẠI (sau F-231-P2-1).

- **F-220-P2-2 — Ramp cửa sổ đầu KHÔNG tái diễn ở đợt này, LẦN THỨ 2 LIÊN TIẾP.**
  4/4 pass ấm sạch (vid +0,026/+0,030/+0,022/+0,027 dB; max 0,029551 dB — xa giới
  hạn vid 0,12 dB). **Bằng chứng cộng dồn:** 16/17 pass ấm liên tiếp có cửa sổ đầu
  vid sạch (227w −0,018; 228 a–d; 229 b–d; 230 a–d; 231 a–d — dải +0,022..+0,030 dB
  đợt này, toàn bộ đều DƯƠNG và nhỏ); 1/17 vượt giới hạn vid 0,12 dB (229a
  −0,203458 dB); 0/17 vượt cả ngưỡng tone 0,049 dB. **Đề xuất của P2 cho parent:
  đợt này là ĐỢT SẠCH THỨ 2 LIÊN TIẾP cho F-220-P2-2 (điều kiện đóng theo (k)
  §14.2-230 bản đã điền — nguồn bàn giao, xem §1) — parent quyết ĐÓNG hay GIỮ MỞ.**
  P2 KHÔNG tự đóng — F-220-P2-2 GIỮ MỞ cho tới khi parent phán.
- **Nợ (k)-229 — TẠI SAO pass a đợt 229 ramp dù đã warm-up (P2 trả lời bằng bằng
  chứng đợt 231):** pass a đợt 231 là pass ĐẦU TIÊN của phiên trên boot #179 MỚI
  (reboot 05:12:25Z, 33 phút trước khi pass a chạy) — đúng cấu hình "pass đầu +
  boot lạnh" mà nợ (k)-229 nghi ngờ — NHƯNG cửa sổ đầu vid SẠCH (+0,025949 dB)
  dù đồng hồ media pass a CHẬM NHẤT đợt (0,61–0,67× mọi case). Ba giả thuyết đều
  bị làm yếu: (1) "pass đầu của phiên" — 231a là pass đầu, sạch; (2) "boot lạnh" —
  231a trên boot mới 33 phút tuổi, sạch; (3) "đồng hồ chậm" — 230d (0,54–0,61×)
  và 231a (0,61–0,67×) đều sạch, trong khi 229a ramp ở 0,50–0,59×. **Kết luận
  TRUNG THỰC: ramp 229a vẫn là sự kiện 1/17, CHƯA xác định được cơ chế kích hoạt
  — không có biến nào trong ba biến trên tách được 229a khỏi 16 pass sạch còn lại.**
  Warm-up vẫn bảo vệ được cả pass chậm nhất đợt này. P2 không đề xuất thêm thí
  nghiệm — quyết đóng/mở thuộc parent.
- **Lần c GỐC chồng lấn DECODE (KHÔNG tính vào verdict — xem F-231-P2-1 §7):**
  cửa sổ đầu wav +0,009571 / mp3 +0,021297 / vid −0,065186 dB — SẠCH; tone max
  0,046300 dB (wav pan −0,5 L); vid max ngoài cửa sổ đầu 0,061419 dB (pan +0,5 R),
  gồm cửa sổ đầu 0,065186 dB — 0 ô vượt cả hai giới hạn. Đồng hồ lần chồng lấn:
  0,49–0,62× mọi case (CHẬM NHẤT đợt — mp3-steps 0,49×, sweep 0,52×, vid 0,51×;
  first sound sweep 196 ms). Lần chồng lấn VẪN ĐẠT cả hai giới hạn dù là pass
  chậm nhất — khác 230 (lần chồng lấn vượt tone 0,000243 dB); tải đồng thời lần
  này KHÔNG đẩy max qua ngưỡng. Số chồng lấn vẫn LOẠI khỏi verdict theo luật đứng.
- **Cơ chế ramp (đối chứng):** hồ sơ leo mức 12 mẫu đầu case vid lần a đợt 231:
  3 mẫu đầu câm (t=0,07–0,08 s, ct=0,03–0,05) → −45,50 → −39,22 → −36,48 →
  −36,48 → −33,61 → −32,14 → −31,10 → −29,79 → −29,55 (t=0,26 s, ct=0,16 s) —
  leo NHANH, kết thúc trước cửa sổ đo [0,4, 1,0] s; đối chứng 227a lạnh: 2 mẫu đầu
  câm tới t=0,19 s, còn ở −28,47 dB ở t=0,41 s (ct=0,15 s — đuôi leo lọt cửa sổ
  đo). Warm-up dời đợt leo về trước cửa sổ đo ở 16/17 pass ấm liên tiếp.

### 3.5. Loại trừ cửa sổ đầu khỏi max verdict — ÁP DỤNG TỪ 230 (quyết (k)-229)

**Số liệu (tính bằng max231.py, cùng phương pháp, 6 chữ số):**

| chỉ số | NGOÀI cửa sổ đầu (verdict 231) | GỒM cửa sổ đầu (đối chiếu) | chênh |
|---|---|---|---|
| tone max toàn đợt | 0,046532 dB (b, mp3 −0,5 L) | 0,046532 dB (b, mp3 −0,5 L) | 0 |
| tone ô vượt 0,049 dB | 0/56 | 0/64 | 0 |
| vid max toàn đợt | 0,047944 dB (b, −0,5 R) | **0,047944 dB (b, −0,5 R)** | 0 |
| vid ô vượt 0,12 dB | 0/28 kênh; 0/16 bước-pan | **0/32 kênh; 0/20 bước-pan** | 0 |

- **Hệ quả trực tiếp:** dưới loại trừ (k)-229, tone đợt 231 ĐẠT (0/56 ô vượt);
  vid ĐẠT (0/28, max 0,047944 dB). Dưới cách tính (ii) cũ, cả hai cũng ĐẠT
  (0/64; 0/32). **Verdict P2 đợt này đứng trên loại trừ — ĐẠT (xem đầu file).**
  Giống 230: hai cách tính CHO CÙNG verdict — ramp không tái diễn nên phương pháp
  không làm đổi verdict; đây chính là bằng chứng loại trừ an toàn khi warm-up
  giữ được cửa sổ đầu (đợt sạch thứ 2 liên tiếp).

### 3.6. Render đối chiếu (render.js thật, đo bằng measure213.py) — 6/6 OK (#179)

- r231-pm1 (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r231-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-230 từng số (≤ 0,01 dB mọi case chung)** (6 spec — render không đổi
  từ đợt 213; render.js md5 `2664d822`, xem §5). Bỏ 10 spec mono (dừng theo dõi mono).
- **Đối chiếu chéo P3/P4-231: KHÔNG CÓ** — lúc 06:07:59Z, P3/P4-231 chưa nộp LIMITS
  (chỉ có thư mục làm việc `hidden_files/round231-p3` + `round231-p4` với file
  đang chạy); P2 không dùng file đang làm dở của luồng khác làm nguồn. T10 đối
  chiếu khi đủ cờ.

### 3.7. UI hồi quy (pan231a/b/c chạy lại/d, Chromium thật, vite preview 5193) — PASS 5/5 ×4 lần

1. Bundle đã build: 0 lần `createStereoPanner` (cả bốn lần chạy; md5 đầy đủ
   `15532c1a53ee3ff2818811b5298c1b41`, xem §4/F-216-P2-5).
2. MixerPanel hiện (không chọn clip).
3. UI kéo Pan track Video 1 = 0,5 trong store (hook=0,5).
4. Nhãn hàng pan đổi R50 (store → UI).
5. UI kéo Pan track về 0 (trả lại trạng thái, hook=0).

### 3.8. Input RMS thật (decodeAudioData, cả bốn lần chạy + lần chạy lại — giống hệt nhau)

- stereo-wav 8 s: ch=2, dur=8,00 s, L=R=0,0442 (−27,09 dBFS).
- stereo-mp3 8 s: ch=2, dur=8,00 s, L=0,0442 (−27,09 dBFS), R=0,0442 (−27,09 dBFS).
- vid-mp4 (8 s): ch=2, dur=8,00 s, L=0,0441 (−27,11 dBFS), R=0,0442 (−27,10 dBFS).

## §4. Bài học phương pháp — F-227-P2-2 + kỷ luật gate F-227-P2-1

- **F-227-P2-2 — Đồng hồ media: warm-up CẢI THIỆN MỘT PHẦN, CHƯA TRIỆT ĐỂ —
  GIỮ MỞ.** Bằng chứng (ct-max / thời gian wall; tỉ lệ ≈ tốc độ đồng hồ):
  - tone steps (6,0 s wall): a 3,86/4,01 s (0,64/0,67×); b 4,91/3,44 s
    (0,82/0,57×); c chạy lại 4,46/4,56 s (0,74/0,76×); d 4,19/4,54 s
    (0,70/0,76×).
  - sweep (7,3 s wall): a 4,48 s (0,61×); b 4,98 s (0,68×); c chạy lại 5,36 s
    (0,73×); d 5,07 s (0,69×).
  - vid (5,0 s wall): a 3,26 s (0,65×); b 3,34 s (0,67×); c chạy lại 3,43 s
    (0,69×); d 3,68 s (0,73×).
  - **Toàn đợt (lần sạch): 0,57–0,82×** (230: 0,54–1,00×; 229: 0,50–1,00×; 228:
    0,55–0,99×; 227 chuẩn: 0,53–0,85×). Pass a chậm NHẤT đợt này ở 3/4 case
    (0,61–0,67×) dù đã warm-up và dù gate sạch + KHÔNG cờ nào hiện trong lúc
    pass a chạy (watcher log trống, gate trước/sau sạch) — tải nền không xác định
    được luồng nào. Khung rAF tương quan chặt với ct-max: a 260/277/313/219 khung;
    b 281/203/284/192; c chạy lại 279/296/354/228; d 294/299/318/217 — lần nào ít
    khung thì ct-max thấp. Trong mỗi hold, ct tăng đơn điệu, không pause — media
    chạy đều chậm, không phải dừng hẳn.
  - **Kết luận TRUNG THỰC:** warm-up khắc phục được phần chậm do cold-start, nhưng
    KHÔNG bảo vệ khỏi tải đồng thời trong lúc đo — pass a là bằng chứng mới: chậm
    mà không có cờ DECODE/W1 nào. **Đồng hồ chậm là hệ quả của tải hệ thống, không
    chỉ cold-start — cùng kết luận đợt 228/229/230.** Số đo vẫn HỢP LỆ (RMS lấy trên
    cửa sổ steady-state ở mỗi hold; tone 0/56 ô vượt; vid max 0,048 dB, biên
    0,072 dB). **KHÔNG chạy lại pass a** (mọi ô trong giới hạn; chạy lại chỉ vì
    đồng hồ chậm mà số vẫn đạt thì không cần — tiền lệ 229: pass a chậm 0,50× vẫn
    giữ số; 230: pass d chậm 0,54× vẫn giữ số). Hành động sang 232: tiếp tục theo
    dõi; đề xuất điều phối tách pha nặng P2/P3 (nợ cũ từ 227) — pass a là bằng
    chứng tách pha vẫn cần dù đã warm-up.
- **Kỷ luật gate — BÀI HỌC BẮT BUỘC F-227-P2-1: ÁP DỤNG ĐẦY ĐỦ, CÓ BẰNG CHỨNG
  HIỆU QUẢ.** Mọi lệnh exec nối gate + chạy nặng đợt này đều dùng `&&`
  (gate fail thì dừng toàn bộ lệnh); đồng thời kiểm gate BẰNG LƯỢT EXEC RIÊNG
  trước mỗi lần chạy nặng (14 nhóm gate — xem §7). **Gate sau pan-c BÁO ĐỎ
  ~05:51:30Z (DECODE-MEASURING hiện) đã chặn mọi việc tiếp theo: P2 DỪNG, chờ
  read-only tới khi cờ gỡ (poll 05:51:37Z–06:00:22Z), double-gate sạch rồi mới
  chạy lại pan-c** — đúng hành vi mà F-227-P2-1 yêu cầu. **BÀI HỌC MỚI ĐỢT NÀY
  (F-231-P2-1 — xem §7):** cờ có thể mở GIỮA lúc chạy nặng dù gate sạch trước khi
  chạy (DECODE mở 05:50:57Z, 20 giây sau gate sạch 05:50:37Z) — watcher 2 s/lần
  là lưới an toàn duy nhất bắt được chồng lấn; biện pháp của P2: giữ watcher cho
  MỌI lần chạy nặng + chạy lại lần chồng lấn sau khi cờ gỡ thay vì giữ số (đúng
  điều P2 đã làm — lần c chạy lại sạch hoàn toàn).
- **F-220-P2-2 — RAMP KHÔNG TÁI DIỄN LẦN 2 LIÊN TIẾP (xem §3.4):** 16/17 pass ấm
  liên tiếp sạch; đợt này là đợt sạch thứ 2 liên tiếp — P2 đề xuất parent ĐÓNG
  (parent quyết).

## §5. Baseline + test (không đổi code nên chỉ hồi quy)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, chạy từ gốc repo theo đúng hướng dẫn trong file;
  ~06:06:00–06:06:15Z, boot #179; chạy 1 lần — output đã ghi đủ "22 nhóm assert PASS").
- `tsc --noEmit` (apps/web): **0 lỗi** (06:06:35–06:07:15Z, ~40 s, boot #179).
- `vite build` (apps/web): **PASS, built in 14,38 s** (~06:07:34–06:07:50Z, boot #179)
  — dist byte-identical với bản trước build (cùng tên file + cùng md5 đầy đủ).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:640 `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`);
  tally 42 (giữ nguyên như 230 — không đo lại vì không sửa code).
- Code đo (md5 khớp đợt 213–231 từng file — kiểm 06:07:59Z (#179)):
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
  file trên khớp đợt 213–231 + mọi lần ghi của tôi đều ở hidden_files/round231-p2
  và docs/PHASE9_ROUND231_P2_LIMITS.md.

## §6. Giới hạn / nợ sang P2-232

1. **Giới hạn stereo đứng 0,049 dB:** max đợt này 0,046532 dB — **0/56 ô vượt —
   CHUỖI 0/56 TIẾP TỤC (1 → 2).** Ô wav/mp3 pan −0,5 L/R vẫn là max 4/4 lần
   (0,045–0,047 dB đợt này; 22 lần 218–231: 0,041–0,052 dB) — dao động ngẫu nhiên
   quanh ~0,046 dB, không lệch hệ thống. Giới hạn 0,049 dB đang NGANG mức nhiễu
   analyser; nếu parent muốn biên an toàn thì nới lên ≤0,06 dB (đề xuất cũ
   F-218-P2-2) hoặc giữ nguyên và tiếp tục chấp nhận ô đơn là nhiễu. P2 không tự
   quyết. (Lưu ý: lần c gốc chồng lấn đạt 0,046300 dB — không vượt — nhưng lần
   chồng lấn 230 đã vượt 0,049243 dB; giữ giới hạn 0,049 dB đồng nghĩa chấp nhận
   rủi ro ô đơn vượt do tải.)
2. **Media tone 8 s (F-221-P2-1):** đã sửa xong — dùng tiếp tone-stereo-8s.wav/mp3
   cho các đợt sau (đo steps 6,0 s / sweep 7,3 s < 8,0 s, còn biên ≥0,7 s). Không
   cần làm lại trừ khi thời gian đo tone thay đổi.
3. **Media vid 8 s (F-219-P2-1):** đã sửa xong — dùng tiếp vid-audio-8s.mp4 cho
   các đợt sau (đo 5,0 s < 8,0 s, còn biên 3,0 s). Không cần làm lại trừ khi
   thời gian đo vid thay đổi.
4. **Cửa sổ đầu vid có ramp (F-220-P2-2): KHÔNG TÁI DIỄN LẦN 2 LIÊN TIẾP ở 231**
   — đợt sạch thứ 2 liên tiếp (§3.4) — P2 đề xuất parent ĐÓNG (parent quyết ở
   §14.2-231). 16/17 pass ấm liên tiếp sạch; 1/17 vượt giới hạn vid 0,12 dB (229a).
   Nợ (k)-229 (tại sao 229a ramp) đã trả lời ở §3.4: chưa xác định được cơ chế.
5. **Đồng hồ media chạy chậm (F-227-P2-2): GIỮ MỞ** (xem §4): pass a vẫn
   0,61–0,67× ở mọi case dù gate sạch + không cờ — tải nền không xác định được
   luồng. Toàn đợt (lần sạch) 0,57–0,82×. Theo dõi ở 232; nếu vid max (ngoài cửa
   sổ đầu) tiến sát 0,12 dB hoặc tone vượt 0,049 dB quá mức chấp nhận ô đơn thì cân
   nhắc chạy lại vào khung giờ P3 không chạy nặng; đề xuất điều phối tách pha nặng
   P2/P3 (vẫn cần dù đã warm-up).
6. **Cờ DECODE mở giữa lúc chạy nặng:** đợt này P2 CÓ 1 lần chồng lấn — xem
   **F-231-P2-1 (§7)**: DECODE mở giữa pan-c; lần chạy lại sau khi cờ gỡ SẠCH
   hoàn toàn; số chồng lấn KHÔNG tính vào verdict, giữ làm bằng chứng.
7. **Sự cố W1 riêng: 0** — không cờ W1 nào mở trong lúc P2 làm việc (xem §7).
8. **Mono: ĐÃ DỪNG** theo (d2)-219 — không đo lại trừ khi parent yêu cầu (không có số
   mono mới đợt này; render bỏ 10 spec mono).
9. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
   + play + kéo slider track/clip lúc đang phát) — nợ từ 215, giữ nguyên.
10. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
11. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
    chưa đo lại bằng media thật đợt này (ngoài phạm vi (e)).
12. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
    (@playwright/test không được cài — như đợt 213–231);
    selector đã xác minh live bằng playwright-core thay thế (đợt 213; đợt này chỉ
    hồi quy UI tối thiểu 5/5 ×4).
13. Quy tắc loại trừ cửa sổ đầu khỏi max ((k)-229) áp dụng đợt này; max luôn kiểm
    chính xác 6 chữ số thập phân, không chỉ số làm tròn (F-219-P2-2) + quy ước đếm
    ô ghi rõ ở §2 + số gồm-cửa-sổ-đầu báo song song để đối chiếu.
14. Biện pháp ghi LIMITS: chia thành NHIỀU lần ghi nhỏ (<10 KB/lần) đợt này (7 lần
    ghi — xem §8; chunk 6 dài 16.406 B, VƯỢT biện pháp — đính chính ở §8) + kiểm gate ngay
    sau mỗi lần ghi — 0 cờ mở giữa lúc ghi đợt này (khác 229: 3 lần). Giữ biện pháp này
    (trừ lần vượt đã ghi nhận).
15. **§14.2-230 đổi giữa lúc P2 làm việc (nguồn gốc chưa ngã ngũ — xem §1):** P2
    không đếm là điền sẵn hay sạch; parent/T10 phán. Nội dung P2-liên-quan khớp
    brief nên áp dụng như bàn giao.

## §7. W1 + giới hạn tự kiểm

- **W1: 0 SỰ CỐ — 0 vi phạm trong lúc đo.** P2 kiểm 4 đường marker
  (`repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE` +
  `hidden_files/round231-t4/W1-ACTIVE` + cờ DECODE-MEASURING) ở đầu MỌI lệnh nặng
  (gate231.sh, trong cùng lệnh), theo quy tắc đứng (p2)-218 + bài học F-218-P1-1 +
  F-216-P2-1 (kiểm gate riêng/trước) + kỷ luật DECODE mới (g)-223/(e)-224/(e)-225
  (vắng 2 lần kiểm liên tiếp mới chạy/ghi) + luật W1 siết (g)-225 (watcher ghi log
  ra /tmp, chỉ copy vào hidden_files sau gate sạch) + **luật W1/DECODE hợp nhất
  (k)-226 (gate 2 lần + waiter gắn cổng + kill theo process group + SIẾT)** +
  bài học F-222-P2-2 (KHÔNG sửa LIMITS trong cửa W1) +
  **bài học bắt buộc F-227-P2-1 (`;` → `&&` + kiểm gate bằng lượt exec riêng)** +
  biện pháp F-229-P2-1/2/3 (chia LIMITS thành nhiều lần ghi nhỏ + kiểm gate ngay
  sau mỗi lần ghi — áp dụng đầy đủ đợt này: 6 lần ghi, gate sạch ngay sau cả 6) +
  **quy tắc mới từ 231 ((i) §14.2-230 bản đã điền — nguồn bàn giao): kiểm lại
  marker ngay trước khi ghi .done/paths** (áp dụng ở §8). Lưu ý: P2 kiểm 4 đường
  theo brief (DECODE + 3 W1); watch-flag231.sh kiểm 10 đường
  (thêm round225/226/227/228/229/230-t4) — tập kiểm của watcher là siêu tập, an toàn hơn.
- **Một cửa cờ trong lúc tôi làm việc (DECODE #1 — xem F-231-P2-1 dưới đây):**
  - **Cửa DECODE #1: MỞ 05:50:57.272Z (mtime marker) → GỠ trước 06:00:22Z** (≤9 phút
    25 giây). Gate trước pan-c sạch 05:50:20Z + 05:50:22Z + 05:50:37Z (triple-gate:
    1 lượt riêng + 2 trong lệnh); cờ mở 20 giây sau gate thứ 3, GIỮA lúc pan-c chạy
    (watcher ghi FLAG-HIEN 05:50:57Z–05:51:30Z, 17 dòng — xem dưới). Gate ngay sau
    pan-c ~05:51:30Z BÁO ĐỎ và chặn mọi việc tiếp theo. Poll read-only 05:51:37Z/
    05:53:24Z/05:55:27Z/05:58:30Z (còn mở), 06:00:22Z (đã gỡ). **KHÔNG có lần chạy
    nặng hay lần ghi nào của P2 BẮT ĐẦU trong cửa** — chỉ có lần pan-c đã bắt đầu
    sạch trước đó (xem F-231-P2-1); lần chạy lại pan-c bắt đầu 06:01:09Z sau
    double-gate sạch (#6a 06:00:52Z riêng + 06:00:54Z/06:01:09Z trong lệnh). Chủ cờ
    chưa xác minh (marker không ghi chủ; thư mục round231-t56 + round231-t9 tồn tại
    lúc đó — P2 chỉ ghi nhận khả năng, KHÔNG kết luận chủ cờ; parent/T10 xác định
    chủ cờ nếu cần).
  - Trong lúc chờ cờ gỡ, P2 chỉ chạy lệnh đọc-only (sleep/poll/stat/md5sum).
    Lần kiểm nguồn 05:45:53Z (lúc mở) + 06:07:59Z (trước khi viết LIMITS) — lần
    kiểm sau rơi vào sau khi cửa gỡ; §14.2-230 đổi 05:59:54Z NẰM TRONG lúc P2 chờ
    cờ gỡ (chỉ đọc) — P2 KHÔNG ghi gì trong khung đó (xem §1).
- Các lần kiểm (giờ Z, đều lượt exec riêng hoặc đầu lệnh nặng):
  #0 05:46:27 (mở đợt — kiểm boot #179 + 2 nguồn + 4 marker; nhóm này đứng ngay
  trước lần copy script),
  #1a 05:46:57 + #1b 05:47:04 + #1c 05:47:19 (chạy render; gate sau 05:47:27 sạch),
  #2a 05:47:33 + #2b 05:47:41 + #2c 05:47:56 (chạy pan231a; gate sau 05:49:01 sạch),
  #3a 05:49:05 + #3b 05:49:08 + #3c 05:49:23 (chạy pan231b; gate sau 05:50:14 sạch),
  #4a 05:50:20 + #4b 05:50:22 + #4c 05:50:37 (chạy pan231c lần đầu — CHỒNG LẤN,
  xem F-231-P2-1),
  **gate sau pan-c ~05:51:30 GATE ĐỎ — DECODE hiện (xem F-231-P2-1)**,
  #5a 06:00:24 (riêng, sau khi cờ gỡ — trước khi đổi tên file chồng lấn),
  #5b 06:00:31 + #5c 06:00:46 (đổi tên file chồng lấn + copy flagwatch log),
  #6a 06:00:52 + #6b 06:00:54 + #6c 06:01:09 (chạy lại pan231c; gate sau 06:02:00 sạch),
  #7a 06:02:06 + #7b 06:02:09 + #7c 06:02:24 (chạy pan231d; gate sau 06:03:15 sạch),
  #8a 06:03:23 + #8b 06:03:25 + #8c 06:03:40 (chạy analyze; gate sau 06:03:41 sạch),
  #9a 06:03:49 + #9b 06:03:50 + #9c 06:04:05 (chạy max; gate sau 06:04:06 sạch),
  #10a 06:04:13 + #10b 06:04:16 + #10c 06:04:31 (chạy warmup; gate sau 06:04:32 sạch),
  #11a 06:04:50 + #11b 06:04:53 + #11c 06:05:08 (kiểm overlap bằng max — lần 1,
  lỗi sed WDIR, xem dưới; gate sau 06:05:08 sạch),
  #12a 06:05:14 + #12b 06:05:29 + #12c 06:05:29 (kiểm overlap bằng max — lần 2,
  thành công; gate sau 06:05:29 sạch),
  #13a 06:05:35 + #13b 06:05:50 + #13c 06:05:50 (kiểm overlap bằng warmup; gate sau
  06:05:50 sạch),
  #14a 06:05:56 + #14b 06:06:00 + #14c 06:06:15 (chạy unit test; gate sau 06:06:15 sạch),
  #15a 06:06:17 + #15b 06:06:20 + #15c 06:06:35 (chạy tsc; gate sau 06:07:15 sạch),
  #16a 06:07:17 + #16b 06:07:19 + #16c 06:07:34 (chạy vite build; gate sau 06:07:50 sạch),
  #17a 06:07:59 (trước khi thu thập md5 — kiểm boot #179 + 4 marker, sạch),
  #18a 06:09:21 (trước khi viết LIMITS lần đầu — kiểm boot #179 +
  aggregate-230 `0cfd825b` + GAP `ba4da3b6` (§159 mới) + 4 marker, sạch),
  #18b 06:09:45 (ngay sau khi ghi chunk 1 — sạch; file mtime 06:09:42Z ngoài mọi cửa),
  #18c 06:09:58 (ngay sau khi ghi chunk 2 — sạch; file mtime 06:09:56Z ngoài mọi cửa),
  #18d 06:10:10 (ngay sau khi ghi chunk 3 — sạch; file mtime 06:10:08Z ngoài mọi cửa),
  #18e 06:10:28 (ngay sau khi ghi chunk 4 — sạch; file mtime 06:10:26Z ngoài mọi cửa),
  #18f 06:10:40 (ngay sau khi ghi chunk 5 — sạch; file mtime 06:10:38Z ngoài mọi cửa),
  #18g — kiểm gate ngay sau khi ghi chunk cuối (lượt exec riêng sau lệnh ghi; giờ +
  kết quả xem báo cáo cuối của P2-231 gửi parent).
  *Ngoài các cặp gate trên, mỗi lần chạy nặng còn có 1 lần kiểm gate ngay sau khi chạy
  xong (render 05:47:27Z, pan-a 05:49:01Z, pan-b 05:50:14Z, pan-c ~05:51:30Z ĐỎ,
  pan-c chạy lại 06:02:00Z, pan-d 06:03:15Z, analyze 06:03:41Z, max 06:04:06Z,
  warmup 06:04:32Z, unit 06:06:15Z, tsc 06:07:15Z, vite 06:07:50Z —
  đều sạch trừ lần pan-c bị chồng lấn).*
- Các lần poll chỉ-đọc trong lúc chờ cờ DECODE #1 gỡ: 05:51:37Z (còn mở),
  05:53:24Z (còn mở), 05:55:27Z (còn mở), 05:58:30Z (còn mở), 06:00:22Z (đã gỡ).
- Chạy nặng trong đợt (đều ngoài mọi cửa W1/DECODE quan sát được, trừ pan-c lần đầu
  — xem F-231-P2-1): render.js 6 lượt (~15 s), vite preview 6 phiên
  (5193) + media server (5194) + Chromium headless 6 phiên (~80 s + ~67 s +
  ~68 s + ~66 s + ~66 s + ~66 s), vite build 1 lần (14,38 s), tsc 1 lần (~40 s),
  unit test 1 lần (~15 s).
- **F-231-P2-1 — P2 TỰ BÁO: DECODE MỞ GIỮA LÚC CHẠY PAN-C (MỚI).** Dòng thời
  gian (giờ Z, đều có bằng chứng file): gate #4a sạch 05:50:20Z + gate #4b sạch
  05:50:22Z + gate #4c sạch 05:50:37Z (kiểm boot #179 + 4 marker); P2 bắt đầu chạy
  pan-c ngay sau đó; marker DECODE-MEASURING xuất hiện (mtime) lúc
  **05:50:57.272Z** — GIỮA lúc chạy (20 giây sau gate sạch); watcher ghi FLAG-HIEN
  17 lần 05:50:57.792Z–05:51:30.189Z; file `pan231c-results.json` mtime
  **05:51:29.865Z — NẰM TRONG cửa DECODE #1** (cửa gỡ trước 06:00:22Z). P2 phát
  hiện ở gate sau pan-c ~05:51:30Z (BÁO ĐỎ — DECODE hiện) và DỪNG MỌI lần chạy/ghi,
  chờ read-only tới khi cửa gỡ (poll 05:51:37Z–05:58:30Z còn mở; 06:00:22Z đã gỡ),
  double-gate sạch (#5a 06:00:24Z riêng + #5b/#5c) rồi đổi tên file chồng lấn
  thành `pan231c-overlap-results.json` (giữ làm bằng chứng, md5 `833d96fd…`,
  143.498 B — xem §8), double-gate sạch lần nữa (#6a 06:00:52Z riêng + #6b/#6c)
  rồi **CHẠY LẠI PAN-C (lần c2, 06:01–06:02Z — PASS 5/5, gate sạch trước/sau,
  watcher log trống)**. **Phân tích mẫu:** giống F-230-P2-1 (lần chạy bắt đầu
  sạch, cờ mở giữa lúc chạy) — KHÁC F-227-P2-1 và F-228-P1-2 (gate BÁO ĐỎ trước
  khi chạy mà vẫn chạy). **Ảnh hưởng đo được:** lần chồng lấn tone max
  0,046300 dB — TRONG giới hạn 0,049 dB; vid chồng lấn max ngoài cửa sổ đầu
  0,061419 dB — 0 ô vượt; cửa sổ đầu chồng lấn SẠCH cả 3 ô (wav +0,009571 / mp3
  +0,021297 / vid −0,065186 dB). Đồng hồ lần chồng lấn 0,49–0,62× (chậm nhất đợt).
  **P2 KHÔNG tự phán mức độ** — parent/T10 phán: (i) lần pan-c chồng lấn (bắt đầu
  khi gate sạch, cờ mở giữa lúc chạy, file mtime trong cửa) có tính là vi phạm
  DECODE không — tiền lệ (j) §14.2-230 bản đã điền: F-230-P2-1 = KHÔNG vi phạm
  (§7.1(2)) — nhưng nguồn bàn giao, parent phán chính thức ở §14.2-231; (ii) lần
  chạy lại sau khi cửa gỡ (double-gate sạch, watcher trống) có được chấp nhận làm
  số chính thức không (P2 cho rằng CÓ — cùng script, cùng media, cùng phương pháp;
  số chồng lấn đã loại khỏi verdict); (iii) chuỗi DECODE riêng (13 sau đợt 230
  theo (j) §14.2-230 bản đã điền — nguồn bàn giao) có bị ảnh hưởng không. Chủ cờ
  DECODE #1 chưa xác minh (marker không ghi chủ).
  **Biện pháp ngăn tái diễn:** xem §4 — watcher cho MỌI lần chạy nặng + chạy lại
  lần chồng lấn sau khi cờ gỡ thay vì giữ số.
- File evidence/log trong cửa DECODE #1: **2 file** — `pan231c-results.json` bản
  gốc (mtime 05:51:29Z, trong cửa — nay là `pan231c-overlap-results.json`, giữ
  làm bằng chứng, KHÔNG tính vào verdict) + flagwatch log
  `/tmp/round231-p2/flagwatch-pan-c.log` (17 dòng FLAG-HIEN — log của watcher,
  ghi ra /tmp theo đúng luật (g)-225; đã copy vào `hidden_files/round231-p2/`
  sau khi gate sạch — xem §8). Ngoài 2 file này, 0 file P2 nào có mtime trong
  cửa (xác minh bằng `find round231-p2 -newermt "2026-12-04 05:50:57Z" !
  -newermt "2026-12-04 06:00:22Z"` — chỉ trả về file chồng lấn; find tương tự trên
  `/tmp/round231-p2/` chỉ trả về flagwatch-pan-c.log — tổng đúng 2 file; file LIMITS
  này bắt đầu ghi 06:09:42Z, sau khi cửa gỡ từ lâu).
- **Ghi chú /tmp (bằng chứng watcher):** thư mục `/tmp/round231-p2/` do P2 tạo lúc
  mở đợt (05:46Z) CÒN TỒN TẠI lúc kiểm sau: flagwatch log render/pan-a/pan-b/
  pan-c2/pan-d KHÔNG TỒN TẠI (không có cờ nào trong lúc chạy — đúng luật (g)-225:
  log chỉ tồn tại khi cờ đã hiện); flagwatch-pan-c.log TỒN TẠI với 17 dòng
  FLAG-HIEN (đã copy vào hidden_files); unit231.txt/tsc231.txt/vite231.txt/
  dist-before231.txt/dist-after231.txt là log việc nhẹ, không phải flagwatch
  (ghi ra /tmp rồi đối chiếu, không copy vào hidden_files — chỉ số đã ghi vào
  LIMITS này).
- **Sai sót nhỏ của P2 trong đợt (tự báo, không ảnh hưởng số đo):** (1) lần kiểm
  overlap bằng max lần 1 (06:04:53–06:05:08Z) lỗi `sed 's/230/231/g'` trên WDIR
  (thành `hidden_files/ov231`, FileNotFoundError) — file `max231-overlap.txt`
  lúc đó chỉ chứa traceback; đã sửa sed đúng đường dẫn đầy đủ và chạy lại thành
  công lần 2 (06:05:14–06:05:29Z), file nay chứa kết quả đúng. (2) Hai lần kiểm
  overlap (max lần 2 + warmup) chỉ kiểm gate TRONG lệnh (3 lần gate), không có
  lượt exec riêng trước — lệch nhẹ kỷ luật F-227-P2-1 (đó là việc nhẹ chỉ-đọc,
  không chạy Chromium/vite, không ghi vào repo-1; gate trong lệnh đều sạch,
  không cờ nào mở). P2 ghi nhận để T10 thấy rõ, không giấu.

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (e)-222 / F-212-P2-1).
- File repo thêm: `docs/PHASE9_ROUND231_P2_LIMITS.md` (file này — viết thành 7 lần
  ghi nhỏ, gate sạch ngay sau cả 7 lần; mtime cuối xem báo cáo cuối của P2-231).
  **Đính chính §6.14:** chunk 6 (§6 + §7) dài **16.406 B — VƯỢT biện pháp
  <10 KB/lần** (P2 gộp §6+§7 vào một lần ghi cho kịp hạn cờ; gate ngay sau đó sạch
  06:11:12Z, không cờ nào mở giữa lúc ghi — biện pháp bị vi phạm về kích thước
  nhưng không gây chồng lấn; các chunk khác đều <10.240 B: 10.170 + 7.417 + 6.309 +
  8.582 + 5.703 B; chunk 7 này ~3,4 KB).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round231-p2.txt`
  (NUL-delimited, **2 entry**: `docs/PHASE9_ROUND231_P2_LIMITS.md` +
  `docs/PHASE9_ROUND231_P2_LIMITS.md.done` — theo tiền lệ T7/T56/P2 đợt 213–231
  cho luồng chỉ viết LIMITS; đợt này ghi CẢ .done của chính mình vào paths theo
  brief). Stage chạy md5sum TRÊN ĐƯỜNG repo-1 sau khi copy + ghi mtime bản repo-1
  vào LIMITS (bài học (i)-229 — xem báo cáo cuối của P2-231 gửi parent). **Quy tắc
  mới từ 231 ((i) §14.2-230 bản đã điền — nguồn bàn giao): kiểm lại marker ngay
  trước khi ghi .done/paths** — P2 kiểm gate riêng 06:1xZ trước khi tạo .done
  (giờ + kết quả xem báo cáo cuối).
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round231-p2/`
  (pan231.mjs, render231.mjs, analyze231.py, max231.py, warmup231.py, gate231.sh,
  watch-flag231.sh, run-heavy231.sh — xem §2):
  `pan231a-results.json` (187.315 B, 05:49:01Z, md5 `1d86cb2d…`),
  `pan231b-results.json` (168.499 B, 05:50:14Z, md5 `dd368426…`),
  `pan231c-results.json` (202.775 B, 06:02:00Z — LẦN CHẠY LẠI, md5 `272f279c…`),
  `pan231c-overlap-results.json` (143.498 B, 05:51:29Z — LẦN CHỒNG LẤN DECODE,
  md5 `833d96fd…`, KHÔNG tính vào verdict),
  `pan231d-results.json` (197.270 B, 06:03:15Z, md5 `90f6573d…`),
  `render231-results.json` (8.334 B, 6 spec, 6/6 OK, 05:47:27Z, md5 `c561904c…`),
  `analyze231-results.txt` (18.009 B, đủ 4 lần + TÓM TẮT, 06:03:41Z),
  `max231-results.txt` (3.875 B, max chính xác 6 chữ số + đếm ô vượt + đếm GỒM cửa
  sổ đầu, 06:04:06Z),
  `warmup231-results.txt` (5.044 B, so sánh 4 pass ấm chuẩn vs 227a/227w + đồng hồ
  media từng pass, 06:04:32Z),
  `max231-overlap.txt` (3.875 B, số lần c chồng lấn tính bằng max231.py, 06:05:29Z),
  `warmup231-overlap.txt` (5.032 B, số lần c chồng lấn tính bằng warmup231.py,
  06:05:50Z),
  `flagwatch-pan-c.log` (17 dòng FLAG-HIEN 05:50:57–05:51:30Z — bằng chứng F-231-P2-1),
  `r231-*.spec.json` (6 file, 05:47:19–05:47:26Z),
  `media/` (7 file: tone-stereo.wav `6b14a452`, tone-stereo-214.mp3 `de65b3bc`,
  vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa` — 4 file byte-identical với 230;
  vid-audio-8s.mp4 `7a880825` — 8,000 s, 204.136 B, byte-identical với 230;
  tone-stereo-8s.wav `71809604` — 8,000 s, 1.536.044 B, byte-identical với 230;
  tone-stereo-8s.mp3 `b9b63282` — 8,000 s, 68.181 B, byte-identical với 230),
  script đo trong thư mục evidence (xem §2).

## §9. Đính chính §1 — Nguồn gốc §14.2-230 ĐÃ NGÃ NGŨ (điều phối xác nhận sau khi P2 nộp cờ)

- **Điều phối cập nhật cho P2 (giao 06:12:43Z, nội dung ghi ~06:04Z): parent ĐÃ VIẾT
  §14.2-230 lúc 05:59:54Z (quyết parent thật, điều phối xác minh md5 khớp).** P2 kiểm
  lại 06:13:03Z: aggregate-230 vẫn **75.937 B / md5 `0cfd825b` / mtime 05:59:54Z** —
  KHỚP. **Nguồn gốc §14.2-230: ĐÃ NGÃ NGŨ — parent viết, KHÔNG phải điền sẵn.**
  Tổng điền sẵn GIỮ 32; đợt sạch 21 → 22 theo (a) (đúng như P2 ghi GIỮ 22 ở §1).
  §1 giữ nguyên làm bằng chứng thời điểm (P2 ghi "CHƯA NGÃ NGŨ" theo hai lần kiểm
  05:45:53Z + ~05:49Z lúc đó); §9 này là đính chính.
- **Hai quan sát trong §1 vẫn đứng (lỗi trong chính aggregate-230, P2 không viết
  lại):** (a) mốc "03:20:39Z" ở dòng 13 vẫn SAI về giờ viết §14.2-230 — giờ viết
  thật là 05:59:54Z; 03:20:39Z là mtime aggregate-229 lúc parent viết §14.2-229.
  (b) dòng 13 ghi "đợt sạch thứ 21" vẫn mâu thuẫn bullet (a) "ĐỢT SẠCH THỨ 22".
- **Hệ quả cho P2-231 (theo cập nhật của điều phối):** (1) **F-220-P2-2 GIỮ MỞ** —
  cần đợt sạch thứ 2 ở 231; đợt này tone 0/56 + vid 0/28 + cửa sổ đầu 4/4 sạch →
  **ĐỦ điều kiện đợt sạch thứ 2**; đề xuất parent ĐÓNG ở §14.2-231 (như đã ghi
  §3.4/§6.4) — parent quyết. (2) **F-230-P2-1 KHÔNG vi phạm** (parent quyết) — ghi
  nhận, không tự bào chữa thêm; tiền lệ cho F-231-P2-1 nay là quyết parent đã xác
  nhận (không còn "nguồn bàn giao"); P2 vẫn KHÔNG tự phán F-231-P2-1 — parent/T10
  phán ở §14.2-231.
- **GAP đổi sau khi P2 viết LIMITS:** GAP 1.593.552 B / `ba4da3b6` (06:07:59Z) →
  **1.597.120 B / `2969c2a3` / mtime 06:11:27Z** (kiểm 06:13:03Z) — nội dung mới là
  mục "ĐÍNH CHÍNH §159 (parent, lúc đóng đợt 230 — theo §14.2-230 bản parent...)".
  GAP không phải file P2; P2 chỉ ghi nhận (mục đính chính này phù hợp với việc
  parent đã viết §14.2-230).
