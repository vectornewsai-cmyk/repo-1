# PHASE9 — ROUND 233 — P2 LIMITS (tone 0/56 SẠCH — CHUỖI 3 → 4; vid 0/28 SẠCH, max 0,075318 dB; F-233-P2-1 TỰ BÁO — DECODE mở giữa pan-c, chạy lại sạch; REBOOT #182→#183 GIỮA ĐỢT)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 43 theo hướng mới.
- Hạn cờ ~09:00 +07 (02:00Z), hạn cứng 09:35:51 +07 05/12/2026 (02:35:51Z). Đóng ~01:2xZ.
- **Verdict đề xuất: ĐẠT (cửa sổ đầu LOẠI khỏi max verdict theo (k)-229 — F-220-P2-2
  ĐÃ ĐÓNG (231), xem §3.4).** Parity tone: |Δ| max CHÍNH XÁC **0,047451 dB** trên 56/56 ô
  ngoài cửa sổ đầu — **0/56 ô vượt giới hạn đứng 0,049 dB — CHUỖI 0/56 TIẾP TỤC (3 → 4).**
  Vid: |Δ| max CHÍNH XÁC **0,075318 dB** trên 28/28 ô kênh ngoài cửa sổ đầu — **ĐẠT giới hạn
  đứng ≤0,12 dB, biên 0,045 dB (HẸP HƠN đợt 232: 0,071 dB — do lần b).** **Cửa sổ đầu vid:
  4/4 PASS SẠCH** (max 0,032826 dB) — **RAMP KHÔNG TÁI DIỄN, đợt sạch thứ 4 liên tiếp cho
  cửa sổ đầu** (xem §3.4). Sweep 0 dropout THỰC ×4 (+ 1 lần chồng lấn cũng 0). Loop-wrap = 0
  trên 16/16 case sạch (+ 4 case chồng lấn cũng 0). UI 5/5 ×5 lần chạy (a, b, c gốc chồng
  lấn, c chạy lại, d). **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist
  byte-identical). **W1: 0 sự cố.** **DECODE: 2 cửa trong lúc P2 làm việc** (#1 00:45:45–~01:04Z,
  ~17–19 phút, mở giữa pan-c; #2 01:11:11–~01:15:27Z, ~2–4 phút, mở 2,9 s sau khi P2 sửa
  xong docstring); **1 sự cố TỰ BÁO — F-233-P2-1** (DECODE #1 mở giữa lúc chạy pan-c — xem §7;
  parent/T10 phán; lần chạy chồng lấn đã chạy LẠI sạch sau khi cờ gỡ, số chồng lấn KHÔNG tính
  vào verdict). **Đồng hồ media: toàn đợt (lần sạch) 0,55–1,00× — F-227-P2-2 GIỮ MỞ**
  (chỉ pass d đạt ~1,00× mọi case; pass a chậm nhất 0,63–0,83×; xem §4). **REBOOT #182→#183
  00:48:35Z GIỮA ĐỢT** — pass a/b trên #182, pass c chạy lại + d trên #183; render đối chiếu
  trên #182 (xem §1).

## §0. Tóm tắt

- **Nhiệm vụ (brief điều phối lượt cron 06:35 +07 05/12/2026, run c2d2b185):** đo lại tone 56 ô +
  vid với phương pháp warm-up chuẩn, áp dụng quyết parent (k)-229 (cửa sổ đầu LOẠI khỏi max
  verdict); F-220-P2-2 ĐÃ ĐÓNG (231) — không còn watch; tiếp tục chuỗi tone 0/56 (đang = 3);
  theo dõi F-227-P2-2 + cửa sổ đầu vid; giữ kỷ luật gate `&&` + kiểm gate bằng lượt exec riêng;
  viết LIMITS thành nhiều lần ghi nhỏ (<10 KB/lần, biện pháp F-229-P2-1/2/3). Dùng tiếp media tone
  8 s + vid-audio-8s.mp4; không đo mono; không sửa code repo. Sửa docstring max233.py /
  analyze233.py / warmup233.py cho khớp phương pháp hiện hành (nợ §6.16 đợt 232 — xem §2).
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần chạy
  độc lập (pan233a 00:42–00:43Z + pan233b 00:43–00:44Z trên boot #182; pan233c CHẠY LẠI
  01:07Z + pan233d 01:08–01:09Z trên boot #183 sau reboot 00:48:35Z), MỖI PASS ĐỀU WARM-UP
  CHUẨN (1 case throwaway trước khi đo thật):** stereo tone 8 s wav/mp3: |Δ| ≤ **0,047 dB**
  (lần a — chính xác 0,047207) / **0,047 dB** (lần b — chính xác 0,047451) /
  **0,045 dB** (lần c chạy lại — chính xác 0,045154) / **0,045 dB** (lần d — chính xác
  0,044856). **0/56 ô vượt 0,049 dB — CHUỖI 0/56 TIẾP TỤC (3 → 4).** Δ so với lý thuyết
  balancePanGains ≤ 0,007 dB. Kênh câm ở pan ±1: R tại pan −1 là −90..−216 dBFS; L tại
  pan +1 là −156..−216 dBFS.
- **Vid cửa DÀI, media 8 s (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤
  **0,051 dB** (lần a — chính xác 0,050578) / **0,075 dB** (lần b — chính xác 0,075318) /
  **0,061 dB** (lần c chạy lại — chính xác 0,060587) / **0,028 dB** (lần d — chính xác
  0,028467). 20/20 ô bước-pan ≤0,075 dB ngoài cửa sổ đầu (16/16 ô ngoài cửa sổ đầu).
  **max toàn đợt NGOÀI cửa sổ đầu 0,075318 dB ≤ giới hạn đứng 0,12 dB — ĐẠT với biên
  0,045 dB (HẸP HƠN đợt 232: 0,071 dB).** 28/28 ô kênh ≤0,075318 dB ngoài cửa sổ đầu.
- **Cửa sổ ĐẦU (pan −1) — 4/4 PASS SẠCH, KHÔNG RAMP:** vid
  **+0,004781**/−0,012199/+0,032826/−0,014166 dB (xem §3.4); tone wav
  +0,019655/+0,018360/+0,018502/+0,018512 dB; tone mp3
  +0,021240/+0,020519/+0,020233/+0,020042 dB (tone cửa sổ đầu SẠCH cả 4 pass).
  **Tính cả cửa sổ đầu (đối chiếu): tone 0/64, vid 0/32 — cùng verdict.**
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần sạch
  (luật F-217-P2-2; first sound 110/82/21/36 ms) + 0 ở lần c chồng lấn (first sound 92 ms).
  Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0; số thô (đếm cả cửa sổ đầu) cho 1/0/0/0
  (lần a có 1 cửa sổ im TRƯỚC first sound 110 ms). Tỉ lệ L/R đơn điệu, qua 0 dB tại pan ~0.
- **UI hồi quy 5/5 ×5 lần chạy** (a, b, c gốc chồng lấn, c chạy lại, d): bundle 0
  `createStereoPanner`; slider Pan track Video 1 → store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical).
- **KHÔNG đo mono đợt này** (dừng theo dõi mono theo (d2)-219 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-232 LÀ QUYẾT PARENT THẬT — ĐỢT SẠCH THỨ 24)

- **Lúc P2 mở đợt (~00:40Z), §14.2-232 trên đĩa là bản parent viết TRỰC TIẾP:**
  aggregate-232 **106.944 B / md5 `0e06abba` / mtime 00:32Z**, §14.2 có 19 bullet (a)–(s),
  header "(parent viết trực tiếp, lượt cron 06:35 +07 05/12/2026, run c2d2b185; §14.2 TRỐNG
  khi parent đọc — đợt sạch thứ 24; tổng điền sẵn GIỮ 32)". P2 xác minh trực tiếp trên đĩa
  lúc mở đợt + lúc 01:21:27Z (aggregate-232 KHÔNG đổi 106.944 B / `0e06abba`; GAP đổi
  1.617.708 B → 1.629.562 B do T01-233 append §161 — xem dưới, không phải sóng lật).
- **Nội dung P2-liên-quan trong §14.2-232:** (s) "P2-233 tone/vid + F-227-P2-2 theo dõi;
  P3/P4-233 N11b (n=34), N2a lần 37, playFalse @270,53 theo dõi (lần thứ 3 liên tiếp?),
  RMS=0 (A) theo dõi (nợ (1)-224 ĐÃ MỞ LẠI), drift THO–S2 (F-232-P3-9), quyết F-226-P3-7";
  (b) "P2 tone 0/56 (chuỗi 2 → 3) + vid 0/28 sạch"; (h) "**F-232-P2-1 KHÔNG vi phạm**
  (§7.1(2)/F-231-P2-1)"; (q) "**Chuỗi mới = 4**" (neo 233: T10-233 4 → 5, điều phối 6,
  parent 6 → 7 — P2 ghi theo neo, parent/T10 phán); (o) số đếm đợt 232 = 13/100/100/99;
  chờ push 204–232 = 376/1.592/1.529/1.503. **KHÔNG PUSH.**
- **§14.2-231 ĐÃ NGÃ NGŨ theo (r)-232:** bản 19 bullet là của parent; đợt 231 = ĐỢT SẠCH
  THỨ 23; tổng điền sẵn GIỮ 32. P2-232 §9 đã đính chính đầy đủ (P2-231 rút lại phát hiện
  dòng 13 agg-230 — (p)(1) T10 BÁC). P2-233 không nhắc lại tranh chấp 231 làm phát hiện
  mới; chỉ ghi nhận: MEMORY.md mục Đợt 231 (dòng 22) VẪN theo bản 17 bullet giả lúc parent
  đóng 232 — parent KHÔNG sửa MEMORY.md (ghi ở (r)-232 + nhật ký ngày 05/12).
- **Boot: #182 btime 1796427596 = 23:39:56Z** (boot_id `bcc1b226-…`, khớp (f)-232);
  **#182 sống 4.119 s** (23:39:56Z → 00:48:35Z) → **REBOOT → #183 mới (btime 1796431715 =
  00:48:35Z, boot_id `c934e821-…` — P2 xác minh trực tiếp /proc/stat +
  /proc/sys/kernel/random/boot_id lúc 01:21:39Z; P3-233 cũng xác minh).** Pass a/b + render
  trên #182; pass c chạy lại + d + analyze/max/warmup/unit/tsc/vite trên #183. POSTBOOT
  #182/#183 CHƯA CÓ (nợ T56-233 theo (s)-232; nay thêm #183). REDO: reboot 00:48:35Z là
  một live test nữa — T56-233 kiểm (P2 không kiểm REDO).
- **GAP §161:** T01-233 đã append (GAP 1.617.708 B / `3a154e50` → **1.629.562 B /
  `e98f8beb`, mtime 00:44Z** — trong lúc P2 chạy pan-b; P2 xác minh đuôi file, không phải
  sóng lật).

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 232, đổi tên 232→233; logic đo KHÔNG đổi —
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

- **Media thật:** bản sao byte-identical sang `round233-p2/media/` (md5 khớp từng
  file với 232 — xem §8): `tone-stereo.wav` (4 s, CHỈ cho render đối chiếu);
  `tone-stereo-214.mp3` (4 s, giữ lại đối chiếu); `vid-audio.mp4` (gốc 4 s — CHỈ
  dùng cho render đối chiếu); `black.mp4`; `vid-audio-8s.mp4` (8,000 s, 204.136 B,
  md5 `7a880825` — media vid cho preview, dùng tiếp); `tone-stereo-8s.wav`
  (8,000 s, 1.536.044 B, md5 `71809604`) + `tone-stereo-8s.mp3` (8,000 s,
  68.181 B, md5 `b9b63282`) — media tone 8 s từ đợt 221 (F-221-P2-1, dùng tiếp).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.8):
  stereo wav/mp3 8 s −27,09/−27,09 dBFS; vid 8 s −27,11/−27,10 dBFS — giống hệt
  nhau cả năm lần chạy (a, b, c gốc chồng lấn, c chạy lại, d).
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 6 spec r233-* (stereo ×5 + vid inherit −0,5 — GIỮ NGUYÊN
  spec 232, dùng tone-stereo.wav 4 s gốc + vid-audio.mp4 4 s gốc; render là chuẩn
  MỨC, không phụ thuộc độ dài media — input RMS 8 s = 4 s = −27,09 dBFS nên chuẩn
  render không đổi); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc). Kết quả
  đầy đủ trong render233-results.json. Phân tích so vid preview với bản đồ
  render tone theo pan (như 218–233 — cùng gain pan, cùng mức input).
- **Phân tích:** analyze233.py đọc số render TRỰC TIẾP từ render233-results.json
  (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3); max CHÍNH XÁC
  (6 chữ số thập phân) kiểm riêng bằng max233.py (không chỉ số làm tròn
  3 chữ số của analyze — bài học F-219-P2-2); max233.py còn đếm loop-wrap
  (ct giảm đột ngột >0,5 s) từng case + đếm ô vượt ngưỡng từng loại + đếm ô vượt
  GỒM cửa sổ đầu (đối chiếu — verdict đợt này LOẠI cửa sổ đầu, xem §3.5).
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); **vid cửa dài: 0,6 s cuối
  mỗi hold 1,0 s** (single-playthrough, loop=false — media 8 s, đo 5,0 s).
  Tone 8 s đo steps 6,0 s / sweep 7,3 s < 8,0 s nên KHÔNG BAO GIỜ chạm seam
  (loop=true vẫn giữ như 232 — file không bao giờ chạy tới cuối).
- **Quy ước đếm ô (kế thừa 218–233, GHI RÕ để T10 kiểm lại):** tone: 56 ô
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
  cùng phiên trình duyệt/engine đã ấm. Script: khối (0w) trong pan233.mjs
  VÔ ĐIỀU KIỆN; `out.warmup = {ran: true, frames, totalMs}` ghi lại từng pass
  để kiểm chứng.
- **SỬA DOCSTRING (nợ §6.16 đợt 232 — ĐÃ TRẢ đợt này):** docstring max232.py ghi
  "(ii) — verdict" (cách tính cũ từ 229, TINH cửa sổ đầu vào max verdict) — SAI
  so với phương pháp hiện hành ((k)-229: verdict LOẠI cửa sổ đầu). P2 sửa
  docstring max233.py + comment analyze233.py + comment warmup233.py + nhãn in
  trong max233.py ("doi chieu — khong phai verdict") cho khớp phương pháp hiện
  hành. Logic tính KHÔNG đổi — max233.py chạy lại sau khi sửa cho CÙNG số từng
  chữ số (tone 0,047451 / vid 0,075318 — xem §3.5). Diff pan232→pan233 +
  render232→render233 + analyze232→analyze233 + max232→max233 + warmup232→
  warmup233 + gate232→gate233 + watch-flag232→watch-flag233 + run-heavy232→
  run-heavy233 đã kiểm: CHỈ đổi tên/đường dẫn + cập nhật wording (k)-229/(k)-232
  + gate 4 đường marker (xem §7); watch-flag233.sh thêm round233-t4 vào siêu tập
  kiểm (round225–233-t4).
- **Kỷ luật cờ DECODE + luật W1/DECODE hợp nhất (T2-226 §7, hiệu lực từ đợt 227):
  chỉ chạy việc nặng / ghi file khi cờ DECODE vắng 2 lần kiểm liên tiếp.**
  Mỗi lần chạy nặng/ghi: gate233.sh → sleep 15 s → gate233.sh lần 2 → mới chạy;
  đồng thời watcher poll cờ 2 s/lần suốt lúc chạy + kiểm gate ngay sau khi chạy
  xong. Watcher ghi flagwatch log ra `/tmp/round233-p2/` (không ghi vào
  hidden_files trong lúc chạy); chỉ copy vào hidden_files SAU khi gate sạch và
  chỉ khi log non-empty (tức cờ đã hiện). **BÀI HỌC BẮT BUỘC F-227-P2-1 — ÁP DỤNG
  ĐẦY ĐỦ ĐỢT NÀY:** mọi lệnh exec nối gate + chạy nặng đều dùng `&&` (gate fail
  thì dừng toàn bộ lệnh — KHÔNG còn `;` ở vị trí nối gate-chạy); đồng thời kiểm
  gate BẰNG LƯỢT EXEC RIÊNG trước mỗi lần chạy nặng. **Quy tắc mới từ 231
  ((i) §14.2-230): kiểm lại marker ngay trước khi ghi .done/paths** — P2 áp dụng
  ở §8 (gate riêng trước khi tạo .done + paths). Đợt này 17 nhóm kiểm gate (xem
  §7); 1 lần gate sau pan-c BÁO ĐỎ (DECODE #1 mở giữa pan-c — xem F-233-P2-1);
  1 lần gate riêng BÁO ĐỎ (DECODE #2 mở 01:11:11Z — chặn việc chạy lại max, xem
  §7); 6/7 lần chạy nặng CÓ WATCHER không chồng lấn cờ DECODE (render, pan a,
  pan b, pan c chạy lại, pan d — log /tmp/round233-p2/ trống/không có; pan c lần
  đầu CÓ chồng lấn — xem §7); analyze/max/warmup + kiểm overlap + unit/tsc/vite
  chạy double-gate KHÔNG watcher (việc nhẹ, sau khi cờ gỡ). **LƯU Ý: /tmp/round233-p2/
  bị xóa bởi reboot 00:48:35Z** (cùng /tmp mới trên #183) — flagwatch log pan-c được
  P2 đọc lúc 00:46:09Z (7 dòng) rồi TÁI DỰNG verbatim vào hidden_files sau khi gate
  sạch (xem §7).
- Script: `pan233.mjs` (+ khối warm-up chuẩn (0w) vô điều kiện), `render233.mjs`,
  `analyze233.py`, `max233.py`, `warmup233.py`, `gate233.sh` (kiểm 4 đường marker:
  DECODE-MEASURING + 3 W1-ACTIVE — repo + hidden + round233-t4),
  `watch-flag233.sh` (poll cờ 2 s/lần; kiểm 11 đường — siêu tập gồm round225–233-t4),
  `run-heavy233.sh` (chạy việc nặng + watcher theo PID, không bao giờ
  pkill -f — bài học F-224-P2-1) — xem §8.

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone 8 s — lần a (307/258 mẫu, #182, 00:42–00:43Z):** input −27,09 dBFS/kênh.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | prev mp3 L/R (dBFS) | Δprev−ren (mp3) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,09 / câm | **+0,020** / — | −27,09 / câm | **+0,021** / — |
| −0,5 | −27,78 / −35,43 | +0,045 / +0,047 | −27,78 / −35,43 | +0,046 / +0,045 |
| 0 | −27,09 / −27,09 | +0,020 / +0,037 | −27,09 / −27,09 | +0,016 / +0,035 |
| +0,5 | −35,44 / −27,78 | +0,037 / −0,006 | −35,43 / −27,79 | +0,042 / −0,008 |
| +1 | câm / −27,09 | — / +0,024 | câm / −27,09 | — / +0,025 |

→ Ngoài cửa sổ đầu: |Δ| ≤ **0,047 dB** (chính xác 0,047207 — ô wav pan −0,5 R).
**0/56 ô vượt 0,049 dB.** Δprev−lý thuyết ≤ 0,006 dB. Cửa sổ đầu
wav +0,019655 dB, mp3 +0,021240 dB (SẠCH — xem §3.4).

**Stereo tone 8 s — lần b (357/356 mẫu, #182, 00:43–00:44Z):** |Δprev−ren| ≤ **0,047 dB**
(chính xác 0,047451 — ô mp3 pan −0,5 R; wav −1: +0,018 — sạch; −0,5: +0,043/+0,044;
0: +0,015/+0,028; +0,5: +0,039/+0,003; +1: R +0,024; mp3 −1: +0,021 — sạch; mp3
−0,5 L +0,044/R +0,047; 0: +0,019/+0,038; +0,5: +0,040/−0,002; +1: R +0,020).
Δprev−lý thuyết ≤ 0,006 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần c CHẠY LẠI (355/328 mẫu, #183, 01:07Z):** |Δprev−ren| ≤
**0,045 dB** (chính xác 0,045154 — ô mp3 pan −0,5 L; wav −1: +0,019 — sạch; −0,5:
+0,044/+0,045; 0: +0,017/+0,033; +0,5: +0,038/−0,000; +1: R +0,027; mp3 −1: +0,020
— sạch; mp3 −0,5 L +0,045/R +0,043; 0: +0,018/+0,035; +0,5: +0,041/−0,002; +1: R
+0,033). Δprev−lý thuyết ≤ 0,007 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần d (362/360 mẫu, #183, 01:08–01:09Z):** |Δprev−ren| ≤ **0,045 dB**
(chính xác 0,044856 — ô mp3 pan −0,5 L; wav −1: +0,019 — sạch; −0,5: +0,044/+0,043;
0: +0,016/+0,036; +0,5: +0,040/−0,001; +1: R +0,026; mp3 −1: +0,020 — sạch; mp3
−0,5 L +0,045/R +0,044; 0: +0,020/+0,032; +0,5: +0,041/−0,002; +1: R +0,025).
Δprev−lý thuyết ≤ 0,002 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

→ **Ngoài cửa sổ đầu: 56 ô stereo, max toàn đợt CHÍNH XÁC 0,047451 dB**
(lần b, ô mp3 pan −0,5 R). **0/56 ô vượt 0,049 dB — CHUỖI 0/56 TIẾP TỤC (3 → 4).**
Tính cả cửa sổ đầu: 0/64 ô vượt (cùng max — cửa sổ đầu tone SẠCH cả
4 pass, max 0,021240 dB). Top 5 ô |Δ|: b mp3 −0,5 R +0,047451; a wav −0,5 R
+0,047207; a mp3 −0,5 L +0,045901; a mp3 −0,5 R +0,045165; c mp3 −0,5 L
+0,045154. Ô wav/mp3 pan −0,5 L/R vẫn là max 4/4 lần (0,045–0,047 dB đợt này;
24 lần 218–233: 0,041–0,052 dB) — dao động ngẫu nhiên, không lệch hệ thống
(đợt này 0,045–0,047 dB — tương đương 232 là 0,044–0,046 dB, cùng họ nhiễu).
**LƯU Ý BIÊN: max đợt này 0,047451 dB chỉ còn cách giới hạn 0,049 dB
0,001549 dB — MỎNG NHẤT trong các đợt 230–233** (232 biên 0,002701 dB; 231 biên
~0,002 dB). Verdict ĐẠT nhưng biên đang ở mức nhiễu analyser — xem §6.1
(đề xuất F-218-P2-2 nới lên ≤0,06 dB vẫn mở, parent phán).

### 3.2. Video thật vid-audio-8s.mp4, cửa dài (single-playthrough, loop=false, hold 1,0 s, lấy 0,6 s cuối) — giới hạn đứng ≤0,12 dB

| pan | lần a prev L/R | lần a Δprev−ren L/R | lần b prev L/R | lần b Δprev−ren L/R | lần c* prev L/R | lần c* Δprev−ren L/R | lần d prev L/R | lần d Δprev−ren L/R |
|---|---|---|---|---|---|---|---|---|
| −1 | −27,11 / −88,74 | **+0,005** | −27,12 / −120,50 | **−0,012** | −27,08 / −100,71 | **+0,033** | −27,13 / câm | **−0,014** |
| −0,5 | −27,87 / −35,52 | −0,051 / −0,038 | −27,80 / −35,43 | +0,025 / +0,047 | −27,88 / −35,52 | −0,061 / −0,039 | −27,80 / −35,47 | +0,019 / +0,012 |
| 0 | −27,13 / −27,13 | −0,021 / −0,002 | −27,18 / −27,10 | −0,075 / +0,023 | −27,13 / −27,09 | −0,024 / +0,036 | −27,13 / −27,10 | −0,024 / +0,028 |
| +0,5 | −35,50 / −27,80 | −0,023 / −0,021 | −35,42 / −27,79 | +0,056 / −0,013 | −35,45 / −27,82 | +0,023 / −0,044 | −35,45 / −27,78 | +0,027 / −0,003 |
| +1 | câm / −27,11 | — / +0,011 | câm / −27,09 | — / +0,023 | câm / −27,09 | — / +0,023 | câm / −27,09 | — / +0,028 |

\* lần c = lần CHẠY LẠI sau F-233-P2-1 (xem §7); lần c gốc chồng lấn DECODE — số riêng ở §3.4/§7, KHÔNG tính vào verdict.

→ Ngoài cửa sổ đầu, trên 20 ô bước-pan (28 ô kênh): |Δ| max **0,075 dB** (chính xác
0,075318 — lần b pan +0,0 L); 20/20 ô bước-pan ≤0,075 dB ngoài cửa sổ đầu
(16/16 ô ngoài cửa sổ đầu). **≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,045 dB
(HẸP HƠN đợt 232: 0,071 dB; HẸP NHẤT kể từ khi vid dùng giới hạn 0,12 dB).**
KHÔNG còn ô vô hiệu nào.
**Tính cả cửa sổ đầu (đối chiếu): max toàn đợt 0,075318 dB — 0/32 ô kênh vượt
0,12 dB; 0/20 ô bước-pan vượt.**
Top 5 ô kênh (gồm cửa sổ đầu): b +0,0 L −0,075318; c −0,5 L −0,060587; b +0,5 L
+0,055947; a −0,5 L −0,050578; b −0,5 R +0,047177. Top 5 ô kênh NGOÀI cửa sổ
đầu: giống hệt (cửa sổ đầu vid max chỉ 0,032826 dB).
- Vid NGOÀI cửa sổ đầu đợt này kém êm hơn hẳn đợt 231/232 (max 0,048 → 0,049 →
  0,075 dB) — toàn bộ chênh lệch nằm ở lần b (3/5 ô top đều của lần b) + lần c
  (2/5). Các lần a/d vid max chỉ 0,051/0,028 dB. Lần b đồng hồ 0,77–0,97× (không
  phải chậm nhất đợt — lần a chậm hơn 0,63–0,83× mà vid max chỉ 0,051 dB) —
  tương quan đồng hồ chậm ↔ sai số lớn TIẾP TỤC không ổn định (231 lần a chậm
  nhất mà vid êm nhất; 232 lần c chậm nhất và vid lớn nhất; 233 lần b giữa mà
  vid lớn nhất) — không đủ căn cứ kết luận nhân quả; số đo vẫn hợp lệ (RMS
  lấy trên cửa sổ steady-state; mọi ô ngoài cửa sổ đầu vẫn trong giới hạn với biên
  0,045 dB). Lệch vid so với lý thuyết (ngoài cửa sổ đầu): −0,105..+0,015 dB (lớn
  nhất lần c pan −0,5 L −0,105) — cùng họ nhiễu, không phải lệch hệ thống (dấu đổi
  chiều qua các lần và các ô).
- Lưu ý về ct (vị trí media): lần a vid ct cuối cửa sổ pan +1 là 3,13 s; các lần
  b/c chạy lại/d là 3,88/2,77/4,97 s (xem F-227-P2-2). F-218-P2-1 vẫn sửa đúng
  (media vid 8 s không chạm cuối — ct-max mọi lần đều < 8,0 s).

### 3.3. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav 8 s, 7,3 s)

- **Lần a (298 mẫu) / b (388 mẫu) / c chạy lại (414 mẫu) / d (439 mẫu): Dropout THỰC: 0**
  cả bốn lần (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound; first sound
  wall 110 / 82 / 21 / 36 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0; số thô
  (đếm cả cửa sổ đầu) cho 1/0/0/0 — lần a có 1 cửa sổ im TRƯỚC first sound 110 ms
  (không phải dropout thực vì nằm trước first sound theo luật F-217-P2-2). Lần c
  chồng lấn cũng 0 dropout THỰC (first sound 92 ms).
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả bốn lần:
  lần a: −1 → +29,91 dB; −0,5 → +7,55 dB; 0 → −0,21 dB; +0,5 → −7,66 dB;
  +1 → −23,33 dB. Lần b: −1 → +31,44 dB; −0,5 → +7,50 dB; 0 → −0,10 dB;
  +0,5 → −7,63 dB; +1 → −25,47 dB. Lần c: −1 → +29,01 dB; −0,5 → +7,66 dB;
  0 → +0,01 dB; +0,5 → −7,49 dB; +1 → −27,82 dB. Lần d: −1 → +30,65 dB;
  −0,5 → +7,63 dB; 0 → +0,02 dB; +0,5 → −7,60 dB; +1 → −27,95 dB.
  Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±23–31 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214–233.)

### 3.4. Cửa sổ đầu + F-220-P2-2 ĐÃ ĐÓNG (4/4 PASS SẠCH — RAMP KHÔNG TÁI DIỄN, ĐỢT SẠCH THỨ 4 LIÊN TIẾP)

**Cửa sổ đầu (pan −1) — CHÍNH XÁC 6 chữ số:**

| ô cửa sổ đầu | lần a | lần b | lần c* | lần d | 227a (lạnh, đối chứng) | 227w (ấm, thí nghiệm) |
|---|---|---|---|---|---|---|
| tone wav −1 L | +0,019655 (sạch) | +0,018360 (sạch) | +0,018502 (sạch) | +0,018512 (sạch) | +0,019540 | +0,018173 |
| tone mp3 −1 L | +0,021240 (sạch) | +0,020519 (sạch) | +0,020233 (sạch) | +0,020042 (sạch) | +0,022055 | +0,020467 |
| vid −1 L | **+0,004781 (sạch)** | **−0,012199 (sạch)** | **+0,032826 (sạch)** | **−0,014166 (sạch)** | **−0,211298 (LỆCH LỚN)** | **−0,017829 (sạch)** |

\* lần c = lần CHẠY LẠI (sau F-233-P2-1).

- **F-220-P2-2 — ĐÃ ĐÓNG theo quyết parent (k)-231 thật (xem §1).** Đợt này là đợt
  sạch thứ 4 liên tiếp cho cửa sổ đầu (230, 231, 232, 233 — 4/4 pass ấm sạch mỗi đợt;
  vid +0,005/−0,012/+0,033/−0,014 dB; max 0,032826 dB — xa giới hạn vid 0,12 dB).
  **Bằng chứng cộng dồn:** 24/25 pass ấm liên tiếp có cửa sổ đầu vid sạch (227w
  −0,018; 228 a–d; 229 b–d; 230 a–d; 231 a–d; 232 a–d; 233 a–d — dải −0,054..+0,033 dB);
  1/25 vượt giới hạn vid 0,12 dB (229a −0,203458 dB); 0/25 vượt cả ngưỡng tone
  0,049 dB. P2 KHÔNG còn watch F-220-P2-2 từ đợt 232 — chỉ báo cửa sổ đầu như một
  phần của số đo chuẩn (nợ (k)-229 về "tại sao 229a ramp" đã trả lời ở §3.4 đợt
  231: chưa xác định được cơ chế — không có gì mới đợt này).
- **Lần c chạy lại có cửa sổ đầu vid +0,032826 dB** — lớn nhất trong 4 lần đợt này
  nhưng vẫn < 0,12 dB với biên 0,087 dB; dấu + (khác các lần khác âm hoặc gần 0) —
  dao động ngẫu nhiên, không phải ramp (ramp 227a là −0,211 dB âm lớn). Pass a đợt
  này chạy trên boot #182 (reboot 23:39:56Z, ~3h03m trước khi pass a chạy) — KHÔNG
  phải cấu hình "pass đầu + boot lạnh" sát nút như 232; cửa sổ đầu vid SẠCH
  (+0,004781 dB).
- **Lần c GỐC chồng lấn DECODE (KHÔNG tính vào verdict — xem F-233-P2-1 §7):**
  cửa sổ đầu wav +0,018932 / mp3 +0,022251 / vid −0,006834 dB — SẠCH; tone max
  0,045347 dB (mp3 pan −0,5 R); vid max ngoài cửa sổ đầu 0,062947 dB (pan −0,5 R),
  gồm cửa sổ đầu 0,062947 dB — 0 ô vượt cả hai giới hạn. Đồng hồ lần chồng lấn:
  0,66–0,98× mọi case (sweep 0,69×, vid 0,66×; first sound sweep 92 ms). Lần chồng
  lấn VẪN ĐẠT cả hai giới hạn dù vid max 0,062947 dB là lớn thứ 3 trong các lần
  chồng lấn (230: 0,065186 dB; 231: 0,065186 dB; 232: 0,059162 dB — gồm cửa sổ đầu).
  Số chồng lấn vẫn LOẠI khỏi verdict theo luật đứng.
- **Cơ chế ramp (đối chứng):** hồ sơ leo mức 12 mẫu đầu case vid lần a đợt 233:
  2 mẫu đầu câm (t=0,08 s, ct=0,00) → −49,31 → −41,74 → −38,39 → −36,43 →
  −34,72 → −32,43 → −30,72 → −30,11 → −29,61 → −28,75 (t=0,31 s, ct=0,14 s) —
  leo NHANH, kết thúc trước cửa sổ đo [0,4, 1,0] s; đối chứng 227a lạnh: 2 mẫu
  đầu câm tới t=0,19 s, còn ở −28,47 dB ở t=0,41 s (ct=0,15 s — đuôi leo lọt cửa
  sổ đo). Warm-up dời đợt leo về trước cửa sổ đo ở 24/25 pass ấm liên tiếp.

### 3.5. Loại trừ cửa sổ đầu khỏi max verdict — ÁP DỤNG TỪ 230 (quyết (k)-229)

**Số liệu (tính bằng max233.py, cùng phương pháp, 6 chữ số):**

| chỉ số | NGOÀI cửa sổ đầu (verdict 233) | GỒM cửa sổ đầu (đối chiếu) | chênh |
|---|---|---|---|
| tone max toàn đợt | 0,047451 dB (b, mp3 −0,5 R) | 0,047451 dB (b, mp3 −0,5 R) | 0 |
| tone ô vượt 0,049 dB | 0/56 | 0/64 | 0 |
| vid max toàn đợt | 0,075318 dB (b, +0,0 L) | 0,075318 dB (b, +0,0 L) | 0 |
| vid ô vượt 0,12 dB | 0/28 kênh; 0/16 bước-pan | **0/32 kênh; 0/20 bước-pan** | 0 |

- **Hệ quả trực tiếp:** dưới loại trừ (k)-229, tone đợt 233 ĐẠT (0/56 ô vượt);
  vid ĐẠT (0/28, max 0,075318 dB). Dưới cách tính (ii) cũ, cả hai cũng ĐẠT
  (0/64; 0/32). **Verdict P2 đợt này đứng trên loại trừ — ĐẠT (xem đầu file).**
  Giống 230/231/232: hai cách tính CHO CÙNG verdict — ramp không tái diễn nên phương
  pháp không làm đổi verdict; đây chính là bằng chứng loại trừ an toàn khi warm-up
  giữ được cửa sổ đầu (đợt sạch thứ 4 liên tiếp).

### 3.6. Render đối chiếu (render.js thật, đo bằng measure213.py) — 6/6 OK (#182)

- r233-pm1 (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r233-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-232 từng số (≤ 0,01 dB mọi case chung)** (6 spec — render không đổi
  từ đợt 213; render.js md5 `2664d822`, xem §5). Bỏ 10 spec mono (dừng theo dõi mono).
- **Đối chiếu chéo P3-233:** P3-233 ĐÃ NỘP lúc P2 viết LIMITS
  (docs/PHASE9_ROUND233_P3_LIMITS.md) — nhưng P3 đo J/N11b/sampler (không phải
  parity tone/vid) nên không có số đối chiếu trực tiếp; P2 ghi nhận: P3-233 xác
  minh reboot #182→#183 00:48:35Z (btime 1796431715, boot_id `c934e821-…`) — KHỚP
  P2 xác minh trực tiếp (§1); P3-233 playFalse @270,5 theo dõi lần 3. T01/T5-233
  đã nộp lúc P2 kiểm 01:21Z; các luồng còn lại chưa nộp lúc đó — T10 đối chiếu
  khi đủ cờ. P2 không dùng file của luồng khác làm nguồn quyết (chỉ ghi nhận P3/GAP
  như trên).

### 3.7. UI hồi quy (pan233a/b/c gốc chồng lấn/c chạy lại/d, Chromium thật, vite preview 5193) — PASS 5/5 ×5 lần

1. Bundle đã build: 0 lần `createStereoPanner` (cả năm lần chạy; md5 đầy đủ
   `15532c1a53ee3ff2818811b5298c1b41`, xem §4/F-216-P2-5).
2. MixerPanel hiện (không chọn clip).
3. UI kéo Pan track Video 1 = 0,5 trong store (hook=0,5).
4. Nhãn hàng pan đổi R50 (store → UI).
5. UI kéo Pan track về 0 (trả lại trạng thái, hook=0).

### 3.8. Input RMS thật (decodeAudioData, cả năm lần chạy — giống hệt nhau)

- stereo-wav 8 s: ch=2, dur=8,00 s, L=R=0,0442 (−27,09 dBFS).
- stereo-mp3 8 s: ch=2, dur=8,00 s, L=0,0442 (−27,09 dBFS), R=0,0442 (−27,09 dBFS).
- vid-mp4 (8 s): ch=2, dur=8,00 s, L=0,0441 (−27,11 dBFS), R=0,0442 (−27,10 dBFS).

## §4. Bài học phương pháp — F-227-P2-2 + kỷ luật gate F-227-P2-1

- **F-227-P2-2 — Đồng hồ media: warm-up CẢI THIỆN MỘT PHẦN, CHƯA TRIỆT ĐỂ —
  GIỮ MỞ.** Bằng chứng (ct-max / thời gian wall; tỉ lệ ≈ tốc độ đồng hồ):
  - tone steps (6,0 s wall): a 4,96/4,05 s (0,83/0,67×); b 5,79/5,76 s
    (0,97/0,96×); c chạy lại 5,83/5,20 s (0,97/0,87×); d 5,98/6,02 s
    (1,00/1,00×).
  - sweep (7,3 s wall): a 4,70 s (0,64×); b 5,78 s (0,79×); c chạy lại 6,52 s
    (0,89×); d 7,32 s (1,00×).
  - vid (5,0 s wall): a 3,13 s (0,63×); b 3,88 s (0,77×); c chạy lại 2,77 s
    (0,55×); d 4,97 s (0,99×).
  - **Toàn đợt (lần sạch): 0,55–1,00×** (232: 0,53–1,00×; 231: 0,57–0,82×; 230:
    0,54–1,00×; 229: 0,50–1,00×; 228: 0,55–0,99×; 227 chuẩn: 0,53–0,85×).
    **Đợt này chỉ 1/4 pass sạch chạy ở ~1,00× mọi case (pass d) — TỆ HƠN 232
    (3/4 pass sạch ở 0,99–1,00×)**; pass a chậm 0,63–0,83× mọi case dù đã warm-up
    và dù gate sạch + KHÔNG cờ nào hiện trong lúc pass a chạy (watcher log trống,
    gate trước/sau sạch) — tải nền không xác định được luồng. Khung rAF tương quan
    chặt với ct-max: a 307/258/298/210 khung; b 357/356/388/263; c chạy lại
    355/328/414/187; d 362/360/439/300 — lần nào ít khung thì ct-max thấp. Trong mỗi
    hold, ct tăng đơn điệu, không pause — media chạy đều chậm, không phải dừng hẳn.
  - **Kết luận TRUNG THỰC:** warm-up khắc phục được phần chậm do cold-start, nhưng
    KHÔNG bảo vệ khỏi tải đồng thời trong lúc đo — pass a là bằng chứng mới: chậm
    mà không có cờ DECODE/W1 nào. **Đồng hồ chậm là hệ quả của tải hệ thống, không
    chỉ cold-start — cùng kết luận đợt 228/229/230/231/232.** Số đo vẫn HỢP LỆ (RMS lấy
    trên cửa sổ steady-state ở mỗi hold; tone 0/56 ô vượt; vid max 0,075 dB, biên
    0,045 dB). **KHÔNG chạy lại pass a** (mọi ô trong giới hạn; chạy lại chỉ vì
    đồng hồ chậm mà số vẫn đạt thì không cần — tiền lệ 229: pass a chậm 0,50× vẫn
    giữ số; 230: pass d chậm 0,54× vẫn giữ số; 231: pass a chậm 0,61× vẫn giữ số;
    232: pass c chậm 0,53× vẫn giữ số). Hành động sang 234: tiếp tục theo dõi; đề
    xuất điều phối tách pha nặng P2/P3 (nợ cũ từ 227) — pass a là bằng chứng tách
    pha vẫn cần dù đã warm-up. **TIÊU CHÍ ĐÓNG đề xuất (parent phán): 2 đợt liên
    tiếp mà cả 4 pass sạch đều ≥0,90× mọi case** — chưa đợt nào 227–233 đạt (232
    gần nhất: 3/4 pass ~1,00× nhưng pass c 0,53×; 233: chỉ 1/4 pass ~1,00×).
  - **Tương quan đồng hồ–sai số:** lần b (0,77–0,97×) có vid max lớn nhất đợt
    (0,075318 dB) trong khi lần a chậm nhất (0,63–0,83×) vid max chỉ 0,050578 dB —
    tương quan tiếp tục KHÔNG ổn định; không đủ căn cứ kết luận nhân quả.
- **Kỷ luật gate — BÀI HỌC BẮT BUỘC F-227-P2-1: ÁP DỤNG ĐẦY ĐỦ, CÓ BẰNG CHỨNG
  HIỆU QUẢ MỚI.** Mọi lệnh exec nối gate + chạy nặng đợt này đều dùng `&&`
  (gate fail thì dừng toàn bộ lệnh); đồng thời kiểm gate BẰNG LƯỢT EXEC RIÊNG
  trước mỗi lần chạy nặng (17 nhóm gate — xem §7). **Gate sau pan-c BÁO ĐỎ
  00:45:59Z (DECODE #1 hiện giữa pan-c) đã chặn mọi việc tiếp theo: P2 DỪNG, chờ
  read-only tới khi cờ gỡ (~01:05:01Z), double-gate sạch rồi mới đổi tên file
  chồng lấn + chạy lại pan-c** — đúng hành vi mà F-227-P2-1 yêu cầu. **Gate riêng
  trước khi chạy lại max BÁO ĐỎ 01:11:13Z (DECODE #2 mở 01:11:11Z, 2,9 s sau khi
  P2 sửa xong docstring 3 file script) đã chặn việc chạy lại max — 0 file P2 nào
  có mtime trong cửa DECODE #2** (xem §7). **BÀI HỌC MỚI ĐỢT NÀY (F-233-P2-1 —
  xem §7):** cờ có thể mở GIỮA lúc chạy nặng dù gate sạch trước khi chạy (DECODE
  #1 mở 00:45:45Z, 31 giây sau gate sạch 00:45:14Z) — watcher 2 s/lần là lưới an
  toàn duy nhất bắt được chồng lấn; biện pháp của P2: giữ watcher cho MỌI lần chạy
  nặng + chạy lại lần chồng lấn sau khi cờ gỡ thay vì giữ số. **BÀI HỌC THỨ 2
  (suýt vi phạm — xem §7):** 3 file script sửa docstring xong 01:11:08.8Z, cửa
  DECODE #2 mở 01:11:11.7Z — chỉ cách 2,9 s; kiểm gate TRƯỚC khi ghi không đủ một
  mình khi cờ mở ngay sau khi ghi — biện pháp: với việc sửa file nhẹ, P2 sẽ gộp
  vào cùng một lệnh gate&&ghi như việc nặng từ đợt sau (không chỉ gate riêng trước).
- **F-220-P2-2 — ĐÃ ĐÓNG (xem §3.4):** 24/25 pass ấm liên tiếp sạch; đợt này là
  đợt sạch thứ 4 liên tiếp — P2 không còn watch từ đợt 232.

## §5. Baseline + test (không đổi code nên chỉ hồi quy)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, chạy từ gốc repo theo đúng hướng dẫn trong file;
  ~01:18:46–01:19:01Z, boot #183; chạy 1 lần — output đã ghi đủ "22 nhóm assert PASS").
- `tsc --noEmit` (apps/web): **0 lỗi** (01:19:22–01:19:55Z, ~33 s, boot #183).
- `vite build` (apps/web): **PASS, built in 7,41 s** (~01:20:25–01:20:34Z, boot #183)
  — dist byte-identical với bản trước build (cùng tên file + cùng md5 đầy đủ).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:640 `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`);
  tally 42 (giữ nguyên như 232 — không đo lại vì không sửa code).
- Code đo (md5 khớp đợt 213–233 từng file — kiểm 01:20:48Z (#183)):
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
  file trên khớp đợt 213–233 + mọi lần ghi của tôi đều ở hidden_files/round233-p2
  và docs/PHASE9_ROUND233_P2_LIMITS.md.

## §6. Giới hạn / nợ sang P2-234

1. **Giới hạn stereo đứng 0,049 dB:** max đợt này 0,047451 dB — **0/56 ô vượt —
   CHUỖI 0/56 TIẾP TỤC (3 → 4) — NHƯNG biên chỉ còn 0,001549 dB (MỎNG NHẤT trong
   các đợt 230–233:** 232 biên 0,002701 dB; 231 biên ~0,002 dB). Ô wav/mp3 pan −0,5 L/R
   vẫn là max 4/4 lần (0,045–0,047 dB đợt này; 24 lần 218–233: 0,041–0,052 dB) —
   dao động ngẫu nhiên quanh ~0,046 dB, không lệch hệ thống. Giới hạn 0,049 dB đang
   NGANG mức nhiễu analyser; nếu parent muốn biên an toàn thì nới lên ≤0,06 dB (đề
   xuất cũ F-218-P2-2) hoặc giữ nguyên và tiếp tục chấp nhận ô đơn là nhiễu. P2 không
   tự quyết. (Lưu ý: lần c gốc chồng lấn đạt 0,045347 dB — không vượt — nhưng lần
   chồng lấn 230 đã vượt 0,049243 dB; giữ giới hạn 0,049 dB đồng nghĩa chấp nhận
   rủi ro ô đơn vượt do tải.)
2. **Vid max đợt này 0,075318 dB — biên còn 0,044682 dB so với giới hạn 0,12 dB
   (HẸP NHẤT kể từ khi vid dùng giới hạn 0,12 dB:** 232 biên 0,070613 dB; 231 biên
   0,072 dB). Vid max leo qua 3 đợt (0,048 → 0,049 → 0,075 dB) — nếu tiếp tục leo
   thì cần xem lại: có thể do tải hệ thống tăng (chỉ 1/4 pass đạt ~1,00× đợt này)
   hoặc do nhiễu analyser; P2 theo dõi ở 234 — nếu vid max vượt 0,10 dB thì cân
   nhắc chạy lại vào khung giờ P3 không chạy nặng.
3. **Media tone 8 s (F-221-P2-1):** đã sửa xong — dùng tiếp tone-stereo-8s.wav/mp3
   cho các đợt sau (đo steps 6,0 s / sweep 7,3 s < 8,0 s, còn biên ≥0,7 s). Không
   cần làm lại trừ khi thời gian đo tone thay đổi.
4. **Media vid 8 s (F-219-P2-1):** đã sửa xong — dùng tiếp vid-audio-8s.mp4 cho
   các đợt sau (đo 5,0 s < 8,0 s, còn biên 3,0 s). Không cần làm lại trừ khi
   thời gian đo vid thay đổi.
5. **Cửa sổ đầu vid có ramp (F-220-P2-2): ĐÃ ĐÓNG theo quyết parent (k)-231 thật**
   (§3.4) — đợt sạch thứ 4 liên tiếp ở 233 (24/25 pass ấm liên tiếp sạch; 1/25
   vượt giới hạn vid 0,12 dB là 229a). P2 không còn watch từ đợt 232; cửa sổ đầu
   vẫn báo như một phần của số đo chuẩn. Nợ (k)-229 (tại sao 229a ramp) đã trả lời
   ở §3.4 đợt 231: chưa xác định được cơ chế — không có gì mới đợt này.
6. **Đồng hồ media chạy chậm (F-227-P2-2): GIỮ MỞ** (xem §4): pass a vẫn
   0,63–0,83× ở mọi case dù gate sạch + không cờ; chỉ 1/4 pass đạt ~1,00×.
   Toàn đợt (lần sạch) 0,55–1,00×. Theo dõi ở 234; tiêu chí đóng đề xuất ở §4
   (2 đợt liên tiếp cả 4 pass ≥0,90× mọi case — parent phán).
7. **Cờ DECODE mở giữa lúc chạy nặng:** đợt này P2 CÓ 1 lần chồng lấn — xem
   **F-233-P2-1 (§7)**: DECODE #1 mở giữa pan-c; lần chạy lại sau khi cờ gỡ SẠCH
   hoàn toàn; số chồng lấn KHÔNG tính vào verdict, giữ làm bằng chứng. Thêm 1 lần
   suýt chồng lấn (DECODE #2 mở 2,9 s sau khi sửa docstring — 0 file trong cửa,
   xem §7).
8. **Sự cố W1 riêng: 0** — không cờ W1 nào mở trong lúc P2 làm việc.
9. **Mono: ĐÃ DỪNG** theo (d2)-219 — không đo lại trừ khi parent yêu cầu (không có số
   mono mới đợt này; render bỏ 10 spec mono).
10. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
    + play + kéo slider track/clip lúc đang phát) — nợ từ 215, giữ nguyên.
11. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
12. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
    chưa đo lại bằng media thật đợt này (ngoài phạm vi (e)).
13. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
    (@playwright/test không được cài — như đợt 213–233);
    selector đã xác minh live bằng playwright-core thay thế (đợt 213; đợt này chỉ
    hồi quy UI tối thiểu 5/5 ×5).
14. Quy tắc loại trừ cửa sổ đầu khỏi max ((k)-229) áp dụng đợt này; max luôn kiểm
    chính xác 6 chữ số thập phân, không chỉ số làm tròn (F-219-P2-2) + quy ước đếm
    ô ghi rõ ở §2 + số gồm-cửa-sổ-đầu báo song song để đối chiếu. Docstring
    max233.py / analyze233.py / warmup233.py ĐÃ SỬA cho khớp phương pháp hiện hành
    (nợ §6.16 đợt 232 — ĐÃ TRẢ, xem §2).
15. **Biện pháp ghi LIMITS: chia thành NHIỀU lần ghi nhỏ (<10 KB/lần) đợt này (12 lần
    ghi — xem §8; mọi chunk đều <10.240 B — kiểm bằng script ghi; gate sạch ngay
    trước mỗi lần ghi).** Giữ biện pháp này.
16. **REBOOT #182→#183 giữa đợt (00:48:35Z):** pass a/b trên #182, pass c chạy lại
    + d trên #183; render đối chiếu trên #182; /tmp/round233-p2 bị xóa theo reboot
    (xem §7). Số đo xuyên boot vẫn hợp lệ (cùng code/media/phương pháp; tone max
    các pass 0,045–0,047 dB nhất quán, không lệch hệ thống giữa 2 boot).

## §7. W1 + giới hạn tự kiểm

- **W1: 0 SỰ CỐ — 0 vi phạm trong lúc đo.** P2 kiểm 4 đường marker
  (`repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE` +
  `hidden_files/round233-t4/W1-ACTIVE` + cờ DECODE-MEASURING) ở đầu MỌI lệnh nặng
  (gate233.sh, trong cùng lệnh), theo quy tắc đứng (p2)-218 + bài học F-218-P1-1 +
  F-216-P2-1 (kiểm gate riêng/trước) + kỷ luật DECODE mới (g)-223/(e)-224/(e)-225
  (vắng 2 lần kiểm liên tiếp mới chạy/ghi) + luật W1 siết (g)-225 (watcher ghi log
  ra /tmp, chỉ copy vào hidden_files sau gate sạch) + **luật W1/DECODE hợp nhất
  (k)-226 (gate 2 lần + waiter gắn cổng + kill theo process group + SIẾT)** +
  bài học F-222-P2-2 (KHÔNG sửa LIMITS trong cửa W1) +
  **bài học bắt buộc F-227-P2-1 (`;` → `&&` + kiểm gate bằng lượt exec riêng)** +
  biện pháp F-229-P2-1/2/3 (chia LIMITS thành nhiều lần ghi nhỏ + kiểm gate ngay
  trước mỗi lần ghi — áp dụng đầy đủ đợt này: 12 lần ghi, gate sạch ngay trước cả 12)
  + **quy tắc mới từ 231 ((i) §14.2-230): kiểm lại marker ngay trước khi ghi .done/paths**
  (áp dụng ở §8). Lưu ý: P2 kiểm 4 đường theo brief (DECODE + 3 W1); watch-flag233.sh
  kiểm 11 đường (thêm round225/226/227/228/229/230/231/232/233-t4) — tập kiểm của watcher
  là siêu tập, an toàn hơn.
- **Một cửa DECODE trong lúc tôi làm việc (DECODE #1 — xem F-233-P2-1 dưới đây):**
  - **Cửa DECODE #1: MỞ 00:45:45.978Z (mtime marker) → GỠ trước 01:05:01Z** (~17–19
    phút — DÀI NHẤT P2 từng gặp; 232: ≤9m02s). Marker được chạm lại 00:48:44.935Z +
    00:59:09.738Z (chủ cờ đang đo). Cửa KÉO DÀI QUA REBOOT #182→#183 (00:48:35Z) —
    marker nằm trên đĩa bền nên tồn tại qua reboot; chủ cờ tiếp tục đo trên #183
    (mtime chạm lại 00:59:09Z sau reboot). Gate trước pan-c (lần đầu) sạch 00:44:58Z +
    00:45:14Z (double-gate: 1 lượt riêng + 2 trong lệnh); cờ mở 31 giây sau gate thứ
    2, GIỮA lúc pan-c chạy (watcher ghi FLAG-HIEN 7 lần 00:45:46–00:45:58Z — xem
    dưới). Gate ngay sau pan-c ~00:45:59Z BÁO ĐỎ và chặn mọi việc tiếp theo. Poll
    read-only 00:47:56Z/00:49:32Z/00:51:29Z/00:53:22Z/00:55:19Z/00:57:15Z/00:59:11Z/
    01:01:08Z/01:03:04Z (còn mở), 01:05:01Z (đã gỡ). **KHÔNG có lần chạy nặng hay lần
    ghi nào của P2 BẮT ĐẦU trong cửa** — chỉ có lần pan-c đã bắt đầu sạch trước đó
    (xem F-233-P2-1); lần chạy lại pan-c bắt đầu 01:07:02Z sau double-gate sạch (#7a
    01:05:08Z riêng + #7b/#7c) + đổi tên file chồng lấn + double-gate sạch lần nữa
    (#8a 01:06:44Z riêng + #8b/#8c). Chủ cờ chưa xác minh (marker không ghi chủ;
    P3-233 xác nhận reboot #182→#183 00:48:35Z trong cửa này — P2 chỉ ghi nhận khả
    năng chủ cờ là luồng đo trên #183, KHÔNG kết luận chủ cờ; parent/T10 xác định
    chủ cờ nếu cần).
  - Trong lúc chờ cờ gỡ, P2 chỉ chạy lệnh đọc-only (sleep/poll/stat/md5sum).
    Lần kiểm nguồn 00:40Z (lúc mở) + 01:21:27Z (trước khi viết LIMITS) — GAP đổi
    trong lúc chờ (T01-233 append §161 lúc 00:44Z, mtime trong lúc pan-b chạy —
    không phải sóng lật, xem §1).
- **Một cửa DECODE thứ hai (DECODE #2 — SUÝT CHỒNG LẤN, 0 file trong cửa):**
  - **Cửa DECODE #2: MỞ 01:11:11.674Z (mtime marker) → GỠ trước 01:15:27Z** (~2–4
    phút). P2 sửa xong docstring 3 file script (max233.py/analyze233.py/warmup233.py)
    lúc 01:11:08.804–01:11:08.811Z — CHỈ 2,9 s TRƯỚC khi cửa mở. Gate riêng 01:11:13Z
    BÁO ĐỎ và chặn việc chạy lại max233.py. Poll read-only 01:13:32Z (còn mở),
    01:15:27Z (đã gỡ). Xác minh bằng `find round233-p2 -newermt "2026-12-05 01:11:11Z"`:
    TRỐNG — 0 file P2 nào có mtime trong cửa. Chủ cờ chưa xác minh (marker không
    ghi chủ).
- Các lần kiểm (giờ Z, đều lượt exec riêng hoặc đầu lệnh nặng):
  #0 00:41:41 (mở đợt — kiểm boot #182 + 2 nguồn + 4 marker; nhóm này đứng ngay
  trước lần copy script),
  #1a 00:41:50 + #1b 00:42:05 (chạy render; gate sau 00:42:15 sạch),
  #2a 00:42:19 (riêng, trước pan-a) + #2b 00:42:26 + #2c 00:42:41 (chạy pan233a; gate sau 00:43:33 sạch),
  #3a 00:43:46 (riêng) + #3b 00:43:50 + #3c 00:44:05 (chạy pan233b; gate sau 00:44:51 sạch),
  #4a 00:44:56 (riêng) + #4b 00:44:58 + #4c 00:45:14 (chạy pan233c lần đầu — CHỒNG LẤN, xem F-233-P2-1),
  **gate sau pan-c ~00:45:59 GATE ĐỎ — DECODE hiện (xem F-233-P2-1)**,
  #5a 01:05:08 (riêng, sau khi cờ gỡ — trước khi đổi tên file chồng lấn),
  #5b 01:05:15 (đổi tên file chồng lấn — gate trong lệnh sạch; copy flagwatch log
  THẤT BẠI do /tmp mất sau reboot — xem dưới),
  #5c 01:06:09 (riêng, trước khi ghi lại flagwatch log tái dựng),
  #6a 01:06:44 (riêng) + #6b 01:06:47 + #6c 01:07:02 (chạy lại pan233c; gate sau 01:07:56 sạch),
  #7a 01:08:04 (riêng) + #7b 01:08:09 + #7c 01:08:24 (chạy pan233d; gate sau 01:09:10 sạch),
  #8a 01:09:19 + #8b 01:09:31 + #8c 01:09:46 (chạy analyze; gate sau 01:09:46 sạch),
  #9a 01:09:54 + #9b 01:09:58 + #9c 01:10:13 (chạy max lần đầu; gate sau 01:10:14 sạch),
  #10a 01:16:04 + #10b 01:16:06 + #10c 01:16:21 (chạy warmup; gate sau 01:16:22 sạch),
  #11a 01:16:57 + #11b 01:17:03 + #11c 01:17:18 (kiểm overlap lần 1 — THẤT BẠI do
  WDIR sed sai, xem dưới; gate sau 01:17:18 sạch),
  #12a 01:17:40 (riêng) + #12b 01:17:52 + #12c 01:18:07 (kiểm overlap lần 2 —
  THÀNH CÔNG; gate sau 01:18:07 sạch),
  #13a 01:18:26 (riêng) + #13b 01:18:46 + #13c 01:19:01 (chạy unit test; gate sau 01:19:01 sạch),
  #14a 01:19:04 + #14b 01:19:07 + #14c 01:19:22 (chạy tsc; gate sau 01:19:55 sạch),
  #15a 01:20:00 (riêng, trước khi đo md5 dist) + #15b 01:20:10 + #15c 01:20:25
  (chạy vite build; gate sau 01:20:34 sạch),
  #16a 01:20:48 (trước khi thu thập md5 — kiểm boot #183 + 4 marker, sạch),
  #16b 01:21:27 (trước khi viết LIMITS lần đầu — kiểm boot #183 +
  aggregate-232 `0e06abba` + GAP `e98f8beb` (§161 đã có — T01-233 append) + 4 marker, sạch),
  #16c 01:22:16 (ngay trước khi ghi script viết LIMITS — sạch),
  #16d... (gate trước mỗi chunk LIMITS — script ghi, giờ + kết quả xem báo cáo cuối
  của P2-233 gửi parent).
  *Ngoài các cặp gate trên, mỗi lần chạy nặng còn có 1 lần kiểm gate ngay sau khi chạy
  xong (render 00:42:15Z, pan-a 00:43:33Z, pan-b 00:44:51Z, pan-c lần đầu ~00:45:59Z ĐỎ,
  pan-c chạy lại 01:07:56Z, pan-d 01:09:10Z, analyze 01:09:46Z, max 01:10:14Z, warmup
  01:16:22Z, overlap 01:18:07Z, unit 01:19:01Z, tsc 01:19:55Z, vite 01:20:34Z —
  đều sạch trừ lần pan-c bị chồng lấn và lần gate riêng 01:11:13Z ĐỎ.)*
- Các lần poll chỉ-đọc trong lúc chờ cờ DECODE #1 gỡ: 00:47:56Z (còn mở),
  00:49:32Z (còn mở — LƯỢT NÀY BỊ GIÁN ĐOẠN DO REBOOT/SERVICE RESTART 00:48:35Z),
  00:51:29Z/00:53:22Z/00:55:19Z/00:57:15Z/00:59:11Z/01:01:08Z/01:03:04Z (còn mở),
  01:05:01Z (đã gỡ). Các lần poll chỉ-đọc trong lúc chờ cờ DECODE #2 gỡ: 01:13:32Z
  (còn mở), 01:15:27Z (đã gỡ).
- Chạy nặng trong đợt (đều ngoài mọi cửa W1/DECODE quan sát được, trừ pan-c lần đầu
  — xem F-233-P2-1): render.js 6 lượt (~10 s), vite preview 6 phiên
  (5193) + media server (5194) + Chromium headless 6 phiên (~62 s + ~61 s +
  ~61 s + ~63 s + ~61 s + ~61 s), vite build 1 lần (7,41 s), tsc 1 lần (~33 s),
  unit test 1 lần (~15 s).

- **F-233-P2-1 — P2 TỰ BÁO: DECODE MỞ GIỮA LÚC CHẠY PAN-C (MỚI).** Dòng thời
  gian (giờ Z, đều có bằng chứng file): gate #4a sạch 00:44:56Z + gate #4b sạch
  00:44:58Z + gate #4c sạch 00:45:14Z (kiểm boot #182 + 4 marker); P2 bắt đầu chạy
  pan-c ngay sau đó; marker DECODE-MEASURING xuất hiện (mtime) lúc
  **00:45:45.978Z** — GIỮA lúc chạy (31 giây sau gate sạch); watcher ghi FLAG-HIEN
  7 lần 00:45:46.110Z–00:45:58.179Z; file `pan233c-results.json` mtime
  **00:45:59.688Z — NẰM TRONG cửa DECODE #1** (cửa gỡ trước 01:05:01Z). P2 phát
  hiện ở gate sau pan-c ~00:45:59Z (BÁO ĐỎ — DECODE hiện) và DỪNG MỌI lần chạy/ghi,
  chờ read-only tới khi cửa gỡ (poll 00:47:56Z–01:03:04Z còn mở; 01:05:01Z đã gỡ),
  double-gate sạch (#5a 01:05:08Z riêng + #5b/#5c) rồi đổi tên file chồng lấn
  thành `pan233c-overlap-results.json` (giữ làm bằng chứng, md5 `67a69282…`,
  208.332 B — xem §8), double-gate sạch lần nữa (#6a 01:06:44Z riêng + #6b/#6c)
  rồi **CHẠY LẠI PAN-C (lần c2, 01:07–01:08Z — PASS 5/5, gate sạch trước/sau,
  watcher log trống)**. **Phân tích mẫu:** giống F-232-P2-1 và F-231-P2-1 (lần chạy
  bắt đầu sạch, cờ mở giữa lúc chạy) — KHÁC F-227-P2-1 và F-228-P1-2 (gate BÁO ĐỎ
  trước khi chạy mà vẫn chạy). **Ảnh hưởng đo được:** lần chồng lấn tone max
  0,045347 dB — TRONG giới hạn 0,049 dB; vid chồng lấn max ngoài cửa sổ đầu
  0,062947 dB — 0 ô vượt; cửa sổ đầu chồng lấn SẠCH cả 3 ô (wav +0,018932 / mp3
  +0,022251 / vid −0,006834 dB). Đồng hồ lần chồng lấn 0,66–0,98×. **P2 KHÔNG tự
  phán mức độ** — parent/T10 phán: (i) lần pan-c chồng lấn (bắt đầu khi gate sạch,
  cờ mở giữa lúc chạy, file mtime trong cửa) có tính là vi phạm DECODE không —
  tiền lệ (h) §14.2-232: F-232-P2-1 = KHÔNG vi phạm (§7.1(2)) — nhưng
  parent phán chính thức ở §14.2-233; (ii) lần chạy lại sau khi cửa gỡ (double-gate
  sạch, watcher trống) có được chấp nhận làm số chính thức không (P2 cho rằng CÓ —
  cùng script, cùng media, cùng phương pháp; số chồng lấn đã loại khỏi verdict);
  (iii) chuỗi DECODE riêng (19 sau đợt 232 theo (h) §14.2-232) có bị ảnh
  hưởng không. Chủ cờ DECODE #1 chưa xác minh (marker không ghi chủ).
  **Biện pháp ngăn tái diễn:** xem §4 — watcher cho MỌI lần chạy nặng + chạy lại
  lần chồng lấn sau khi cờ gỡ thay vì giữ số.
- File evidence/log trong cửa DECODE #1: **2 file** — `pan233c-results.json` bản
  gốc (mtime 00:45:59Z, trong cửa — nay là `pan233c-overlap-results.json`, giữ
  làm bằng chứng, KHÔNG tính vào verdict) + flagwatch log
  `/tmp/round233-p2/flagwatch-pan-c.log` (7 dòng FLAG-HIEN — log của watcher,
  ghi ra /tmp theo đúng luật (g)-225; **BẢN GỐC MẤT theo reboot 00:48:35Z —
  /tmp/round233-p2/ biến mất cùng reboot; P2 đã đọc log lúc 00:46:09Z (7 dòng,
  798 B) và TÁI DỰNG verbatim vào hidden_files/round233-p2/flagwatch-pan-c.log
  sau gate sạch 01:06:09Z — bản tái dựng đúng 798 B / 7 dòng, khớp kích thước
  gốc; xem §8**). Ngoài 2 file này, 0 file P2 nào có mtime trong cửa (xác minh bằng
  `find round233-p2 -newermt "2026-12-05 00:45:45Z" ! -newermt "2026-12-05 01:05:01Z"`
  — chỉ trả về file chồng lấn; find tương tự trên `/tmp/round233-p2/` lúc 00:46:09Z
  chỉ trả về flagwatch-pan-c.log — tổng đúng 2 file; file LIMITS này bắt đầu ghi
  sau 01:22Z, sau khi cửa gỡ từ lâu). File trong cửa DECODE #2: **0 file**
  (find tương tự khung 01:11:11–01:15:27Z trả về trống; 3 file script sửa docstring
  xong 01:11:08.8Z — TRƯỚC khi cửa mở 2,9 s). File trong cửa W1: **0 file**
  (không có cửa W1 nào trong lúc P2 làm việc).
- **Ghi chú /tmp (bằng chứng watcher):** thư mục `/tmp/round233-p2/` do P2 tạo lúc
  mở đợt (00:40Z) ĐÃ BIẾN MẤT sau reboot 00:48:35Z (P2 phát hiện 01:05:15Z khi copy
  flagwatch log thất bại — `cp: cannot stat '/tmp/round233-p2/flagwatch-pan-c.log'`);
  P2 tạo lại /tmp/round233-p2/ lúc 01:06:44Z (sau gate sạch). Sau khi tạo lại:
  flagwatch log render/pan-a/pan-b/pan-c2/pan-d KHÔNG TỒN TẠI (không có cờ nào trong
  lúc chạy — đúng luật (g)-225: log chỉ tồn tại khi cờ đã hiện); unit233.txt/
  tsc233.txt/vite233.txt là log việc nhẹ, không phải flagwatch (ghi ra /tmp rồi đối
  chiếu, không copy vào hidden_files — chỉ số đã ghi vào LIMITS này). LƯU Ý:
  /tmp/round233-p2/ biến mất cũng có nghĩa các flagwatch log của render/pan-a/pan-b
  (nếu có) đã mất theo — nhưng các log đó KHÔNG TỒN TẠI ngay từ đầu (P2 kiểm
  /tmp/round233-p2/ lúc 00:42:19Z, 00:43:46Z, 00:44:56Z — đều trống), nên không mất
  bằng chứng nào ngoài flagwatch-pan-c.log (đã tái dựng verbatim).
- **Sai sót nhỏ của P2 trong đợt (tự báo, không ảnh hưởng số đo):** (1) Kiểm overlap
  lần 1 (01:17:18Z) THẤT BẠI do sed WDIR sai (đường dẫn tương đối) — max/warmup
  exit=1, 0 số nào được tính; P2 sửa đường dẫn đầy đủ và chạy lại lần 2 (01:18:07Z)
  THÀNH CÔNG — số overlap trong LIMITS này lấy từ lần 2. (2) Lần kiểm overlap lần 1
  ghi 2 file max233-overlap.txt/warmup233-overlap.txt CHỨA TRACEBACK (do lệnh
  `> file 2>&1` ghi cả lỗi) — 2 file này đã bị GHI ĐÈ bởi lần 2 thành công (cùng tên
  file, nội dung đúng); P2 ghi nhận để T10 thấy rõ, không giấu. (3) Docstring
  max233.py/analyze233.py/warmup233.py sửa xong 01:11:08.8Z, chỉ 2,9 s trước khi cửa
  DECODE #2 mở 01:11:11.7Z — suýt chồng lấn (xem §4, bài học thứ 2).

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (e)-222 / F-212-P2-1).
- File repo thêm: `docs/PHASE9_ROUND233_P2_LIMITS.md` (file này — viết thành 12 lần
  ghi nhỏ qua script write-limits233.py, gate sạch ngay trước cả 12 lần; mtime cuối
  xem báo cáo cuối của P2-233 gửi parent).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round233-p2.txt`
  (NUL-delimited, **2 entry**: `docs/PHASE9_ROUND233_P2_LIMITS.md` +
  `docs/PHASE9_ROUND233_P2_LIMITS.md.done` — theo tiền lệ T7/T56/P2 đợt 213–233
  cho luồng chỉ viết LIMITS; đợt này ghi CẢ .done của chính mình vào paths theo
  brief). Stage chạy md5sum TRÊN ĐƯỜNG repo-1 sau khi copy + ghi mtime bản repo-1
  vào LIMITS (bài học (i)-229 — xem báo cáo cuối của P2-233 gửi parent). **Quy tắc
  mới từ 231 ((i) §14.2-230): kiểm lại marker ngay trước khi ghi .done/paths** — P2
  kiểm gate riêng trước khi tạo .done (giờ + kết quả xem báo cáo cuối).
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round233-p2/`
  (pan233.mjs, render233.mjs, analyze233.py, max233.py, warmup233.py, gate233.sh,
  watch-flag233.sh, run-heavy233.sh, write-limits233.py — xem §2):
  `pan233a-results.json` (187.403 B, 00:43:33Z, md5 `d3ccb54d…`),
  `pan233b-results.json` (237.237 B, 00:44:51Z, md5 `95e842de…`),
  `pan233c-results.json` (225.322 B, 01:07:56Z — LẦN CHẠY LẠI, md5 `e66daff2…`),
  `pan233d-results.json` (254.757 B, 01:09:10Z, md5 `b94cc525…`),
  `pan233c-overlap-results.json` (208.332 B, 00:45:59Z — LẦN CHỒNG LẤN DECODE,
  md5 `67a69282…`, KHÔNG tính vào verdict),
  `render233-results.json` (8.334 B, 6 spec, 6/6 OK, 00:42:15Z, md5 `faa96a43…`),
  `analyze233-results.txt` (18.020 B, đủ 4 lần + TÓM TẮT, 01:09:46Z, md5 `b12319c0…`),
  `max233-results.txt` (3.883 B, max chính xác 6 chữ số + đếm ô vượt + đếm GỒM cửa
  sổ đầu, 01:15:53Z — CHẠY LẠI sau khi sửa nhãn, md5 `64a19c37…`),
  `warmup233-results.txt` (5.059 B, so sánh 4 pass ấm chuẩn vs 227a/227w + đồng hồ
  media từng pass, 01:16:22Z, md5 `f06029f8…`),
  `max233-overlap.txt` (3.883 B, số lần c chồng lấn tính bằng max233.py, 01:18:07Z,
  md5 `35248e6b…`),
  `warmup233-overlap.txt` (5.059 B, số lần c chồng lấn tính bằng warmup233.py,
  01:18:07Z, md5 `7eb78ed5…`),
  `flagwatch-pan-c.log` (7 dòng FLAG-HIEN 00:45:46–00:45:58Z — BẢN TÁI DỰNG verbatim
  sau khi /tmp mất theo reboot, 798 B, md5 `addd53a5…` — xem §7),
  `r233-*.spec.json` (6 file, 00:42:05–00:42:15Z),
  `media/` (7 file: tone-stereo.wav `6b14a452`, tone-stereo-214.mp3 `de65b3bc`,
  vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa` — 4 file byte-identical với 232;
  vid-audio-8s.mp4 `7a880825` — 8,000 s, 204.136 B, byte-identical với 232;
  tone-stereo-8s.wav `71809604` — 8,000 s, 1.536.044 B, byte-identical với 232;
  tone-stereo-8s.mp3 `b9b63282` — 8,000 s, 68.181 B, byte-identical với 232),
  script đo trong thư mục evidence (xem §2).

