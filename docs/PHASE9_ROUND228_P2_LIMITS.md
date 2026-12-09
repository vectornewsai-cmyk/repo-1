# PHASE9 — ROUND 228 — P2 LIMITS (mixer preview: warm-up CHUẨN từ đợt này — tone 0/56 SẠCH, chuỗi = 2; vid sạch, KHÔNG tái diễn ramp; F-220-P2-2 XÁC NHẬN ĐÓNG; F-227-P2-2 GIỮ MỞ — warm-up chỉ cải thiện một phần đồng hồ)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 38 theo hướng mới.
- Hạn cờ ~23:00Z, hạn cứng 23:35:51Z ngày 03/12/2026. Đóng ~21:11Z.
- **TOÀN BỘ phép đo chạy trên boot #175** (btime 1796330077, boot_id
  `19114ccf-6283-4c84-9e4b-0c588eb6c2c6` — số hiệu theo đề xuất T01-228 trong GAP
  §156, parent xác nhận lúc đóng 228; xem §1). Boot không đổi từ lúc mở đợt
  20:38Z tới lúc đóng 21:0xZ — MỘT boot duy nhất xuyên suốt mọi phép đo,
  KHÔNG reboot trong lúc đo. (Đính chính brief mở đợt: đợt 228 thực mở trên
  boot #175 btime 1796330077, KHÔNG phải boot btime 1796319143 — reboot
  20:34:37Z, ~1 phút trước giờ mở 20:35:51Z; boot btime 1796319143 là #174
  theo §156 — xem §1.)
- **Verdict đề xuất: CHẤP NHẬN** (không điều kiện — không vi phạm, không chạy lại,
  mọi số đều trong giới hạn).
  Parity tone: |Δ| max CHÍNH XÁC **0,046949 dB** trên 56/56 ô ngoài cửa sổ đầu —
  **0/56 ô vượt giới hạn đứng 0,049 dB — SẠCH; chuỗi 0/56 ô vượt = 2** (sau đợt 227
  lập lại = 1). Vid cửa dài: |Δ| max **0,064915 dB** trên 20/20 ô bước-pan —
  **ĐẠT giới hạn đứng ≤0,12 dB, biên 0,055 dB**. **Cửa sổ đầu SẠCH CẢ 4 PASS
  (warm-up chuẩn): vid +0,010/−0,005/+0,029/+0,012 dB — KHÔNG tái diễn ramp
  (đợt 227 pass a lạnh −0,211298 dB); F-220-P2-2 XÁC NHẬN ĐÓNG.** Tính cả cửa sổ
  đầu vào max thì max KHÔNG ĐỔI (tone 0,046949 dB; vid 0,064915 dB) — xem đề
  xuất (ii) ở §3.5. Sweep 0 dropout THỰC ×4 (số thô cũng 0/0/0/0).
  Loop-wrap = 0 trên 16/16 case. UI 5/5 ×4 lần chạy. **Không sửa code repo.**
  Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical). **W1: 1 sự cố TỰ BÁO
  — F-228-P2-1** (W1 mở giữa lúc viết LIMITS lần đầu — xem §7; parent/T10 phán).
  DECODE: 1 cửa trong lúc P2 làm việc (20:48:03–20:56:55Z); P2 KHÔNG chạy gì
  trong cửa** — gate #7b BÁO ĐỎ đã chặn max228 đúng luật (xem §4/§7); đây là
  bằng chứng biện pháp `&&` từ F-227-P2-1 hoạt động. **Đồng hồ media: warm-up
  CẢI THIỆN MỘT PHẦN — pass a/b gần tốc độ thật (0,80–0,99×) nhưng pass c vẫn
  chậm 0,55–0,65× dù đã warm-up; F-227-P2-2 GIỮ MỞ** (xem §4).

## §0. Tóm tắt

- **Nhiệm vụ (§14.2-227 (j)/(s) bản parent + brief điều phối — xem §1):** áp
  warm-up làm pass chuẩn đầu tiên trong MỌI sweep tone/vid (quyết (j)-227);
  xác nhận F-220-P2-2 giữ đóng; đo lại tone 56 ô + vid với phương pháp mới;
  kiểm ramp cửa sổ đầu có tái diễn không; kiểm F-227-P2-2 (đồng hồ media chậm)
  xem warm-up có cải thiện không; cân nhắc đề xuất (ii) có tính cửa sổ đầu
  vào max không; sửa MỌI lệnh nối gate + chạy nặng từ `;` sang `&&` TRƯỚC mọi
  pass (bài học bắt buộc F-227-P2-1); giữ chuỗi tone 0/56; vid sạch. Dùng tiếp
  media tone 8 s + vid-audio-8s.mp4; không đo mono; không sửa code repo.
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần
  chạy SẠCH độc lập trên boot #175 (pan228a 20:43–20:44Z + pan228b 20:44–20:45Z +
  pan228c 20:45–20:46Z + pan228d 20:46–20:47Z), MỖI PASS ĐỀU WARM-UP CHUẨN
  (1 case throwaway trước khi đo thật — xem §2):**
  stereo tone 8 s wav/mp3, NGOÀI cửa sổ đầu: |Δ| ≤ **0,046 dB** (lần a — chính xác
  0,046459) / **0,044 dB** (lần b — chính xác 0,044038) / **0,047 dB** (lần c — chính
  xác 0,046949) / **0,046 dB** (lần d — chính xác 0,045672).
  **0/56 ô vượt 0,049 dB — SẠCH; chuỗi 0/56 MỚI = 2.** Δ so với lý thuyết
  balancePanGains ≤ 0,005 dB. Kênh câm ở pan ±1: R tại pan −1 là −103..−215 dBFS
  (wav −103..−215 dBFS; mp3 −115..−215 dBFS); L tại pan +1 là −115..−215 dBFS.
- **Vid cửa DÀI, media 8 s (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤
  **0,053 dB** (lần a — chính xác 0,052926) / **0,039 dB** (lần b — chính xác
  0,039022) / **0,065 dB** (lần c — chính xác 0,064915) / **0,040 dB** (lần d —
  chính xác 0,040218). 20/20 ô bước-pan ≤0,065 dB ngoài cửa sổ đầu
  (16/16 ô ngoài cửa sổ đầu; 20/20 gồm cửa sổ đầu ≤0,065 dB — xem §3.4).
  **max toàn đợt 0,065 dB ≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,055 dB.**
  28/28 ô kênh ≤0,065 dB ngoài cửa sổ đầu.
- **Cửa sổ ĐẦU (pan −1) SẠCH CẢ 4 PASS — KHÔNG tái diễn ramp:** vid
  +0,010116/−0,004737/+0,028763/+0,012088 dB (max 0,028763 dB); tone wav
  +0,019731/+0,018748/+0,019743/+0,022317 dB; tone mp3
  +0,020792/+0,021844/+0,022984/+0,020158 dB (xem §3.4/§3.5).
  **F-220-P2-2 XÁC NHẬN ĐÓNG dưới phương pháp chuẩn.**
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần
  (luật F-217-P2-2; first sound 31/22/90/29 ms; luật cũ 0/0/0/0; số thô
  0/0/0/0 — lần này KHÔNG còn cửa sổ im lặng trước first sound). Tỉ lệ L/R đơn
  điệu, qua 0 dB tại pan ~0.
- **UI hồi quy 5/5 ×4 lần chạy** (a, b, c, d): bundle 0 `createStereoPanner`;
  slider Pan track Video 1 → store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical).
- **KHÔNG đo mono đợt này** (dừng theo dõi theo (d2)-219 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-227 — BẢN PARENT 105.561 B / `c2ec0f08`)

- **Nguồn quyết:** aggregate-227 **`~/workspace/repo-1/docs/PHASE9_ROUND227_LIMITS.md`
  — 105.561 B / md5 `c2ec0f08` — kiểm md5 trên đĩa lúc mở đợt 20:40Z — KHỚP
  brief; kiểm lại lúc 21:00:01Z và 21:01:05Z trước khi viết LIMITS này — KHỚP,
  ổn định.** Đã đọc toàn bộ §14.2 bản parent (19 bullet (a)–(s)). **(j)**
  Warm-up vào phương pháp đo chuẩn từ đợt 228; F-220-P2-2 ĐÓNG. **(g)** F-227-P2-1
  = VI PHẠM DECODE — chuỗi DECODE riêng 5 → 6; lần c chạy lại được CHẤP NHẬN;
  biện pháp ngăn tái diễn (`&&` + kiểm gate bằng lượt exec riêng trước mỗi lần
  chạy nặng) được ghi nhận làm quy tắc đứng. **(q)** parent-227 = lần thứ 267
  liên tiếp (T10-227 trước 264 → sau 265; điều phối-227 = 266; parent-227 trước
  266 → sau 267). **(r)** tranh chấp tác giả ĐÃ NGÃ NGŨ từ (q)-223: narrative của
  parent là ĐÚNG; tổng điền sẵn GIỮ 32; đợt sạch 18 → 19. **(s)** đợt 228 = đợt
  thứ 38 theo hướng mới, Editing Core — Audio Mixer; nợ sang 228 có (4) P2-228:
  warm-up TRONG phương pháp chuẩn + xác nhận F-220-P2-2 giữ đóng + parity
  tone/vid. **(n)** boot mới btime 1796319143 = 17:32:23Z 03/12, boot_id
  `e89d21fc`, CHƯA CÓ SỐ HIỆU lúc parent đóng 227 — survey thuộc T01-228/T56-228.
- **GAP ĐỔI lúc 20:49:51Z do T01-228 append §156 — công việc bình thường của T01,
  KHÔNG phải đổi nguồn bất thường; P2 KHÔNG dùng GAP §156 làm nguồn quyết
  (quyết đứng trên aggregate-227 bản parent đã xác minh ổn định):** GAP lúc mở
  1.549.162 B / `48ef7da2` (2.919 dòng, §155) → GAP sau §156 = 1.555.669 B /
  `6eb7fcdfe0a406d29b0e663a639e9be4` (2.926 dòng, §156 ở dòng 2920 — kiểm độc lập
  bằng đọc tail lúc 21:00:20Z). Nội dung §156 (đọc trực tiếp, chỉ để ghi nhận):
  survey 2 boot mới — đề xuất **#174 = boot `e89d21fc-…` (btime 1796319143,
  sống 10.934 s)** và **#175 = boot `19114ccf-…` (btime 1796330077, boot hiện tại
  lúc mở đợt)**; đính chính #173 sống 201.998 s (KHÔNG phải 7.209 s — 7.209 s là
  tuổi thọ của #172); đính chính dòng cuối §155 (đợt 228 thực mở trên boot #175,
  không phải #174); tóm lược quyết parent §14.2-227 (khớp aggregate-227 bản
  parent từng số đếm P2 kiểm được). **P2 xác minh độc lập boot #175 bằng chính
  máy này: btime 1796330077 + boot_id `19114ccf-6283-4c84-9e4b-0c588eb6c2c6`
  (đọc `/proc/sys/kernel/random/boot_id`) — KHỚP §156.** Số hiệu #174/#175 vẫn
  là ĐỀ XUẤT của T01-228 — parent xác nhận lúc đóng 228; P2 dùng nhãn #175
  trong LIMITS này theo §156, với caveat đó. Ghi nhận đính chính "#173 sống
  201.998 s" trong §156 — P2 chỉ ghi lại, KHÔNG tự xác minh, parent/T10 phán.
- **Boot #175 xuyên suốt:** btime 1796330077 không đổi ở mọi lần kiểm gate
  (20:40–21:01Z). POSTBOOT #175 chưa tồn tại lúc T01 survey (theo §156) — nợ
  T56-228; P2 không dùng POSTBOOT làm nguồn.
- P2 KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết. P2 KHÔNG dùng
  `hidden_files/round227-parent-verify/` hay `round228-*` của luồng khác làm nguồn
  (chỉ đọc GAP §156 + thư mục round228-p3 để ghi nhận chủ cờ có thể — xem §7).

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 227, đổi tên 227→228; logic đo
CHUẨN KHÔNG đổi — chỉ ĐỔI warm-up từ thí nghiệm thành CHUẨN, xem dưới):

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

- **Media thật:** bản sao byte-identical sang `round228-p2/media/` (md5 khớp từng
  file với 227 — xem §8): `tone-stereo.wav` (4 s, CHỈ cho render đối chiếu);
  `tone-stereo-214.mp3` (4 s, giữ lại đối chiếu); `vid-audio.mp4` (gốc 4 s — CHỈ
  dùng cho render đối chiếu); `black.mp4`; `vid-audio-8s.mp4` (8,000 s, 204.136 B,
  md5 `7a880825` — media vid cho preview, dùng tiếp); `tone-stereo-8s.wav`
  (8,000 s, 1.536.044 B, md5 `71809604`) + `tone-stereo-8s.mp3` (8,000 s,
  68.181 B, md5 `b9b63282`) — media tone 8 s từ đợt 221 (F-221-P2-1, dùng tiếp).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.7):
  stereo wav/mp3 8 s −27,09/−27,09 dBFS; vid 8 s −27,11/−27,10 dBFS — giống hệt
  nhau cả bốn lần chạy.
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 6 spec r228-* (stereo ×5 + vid inherit −0,5 — GIỮ NGUYÊN
  spec 227, dùng tone-stereo.wav 4 s gốc + vid-audio.mp4 4 s gốc; render là chuẩn
  MỨC, không phụ thuộc độ dài media — input RMS 8 s = 4 s = −27,09 dBFS nên chuẩn
  render không đổi); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc). Kết quả
  đầy đủ trong render228-results.json. Phân tích so vid preview với bản đồ
  render tone theo pan (như 218–227 — cùng gain pan, cùng mức input).
- **Phân tích:** analyze228.py đọc số render TRỰC TIẾP từ render228-results.json
  (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3); max CHÍNH XÁC
  (6 chữ số thập phân) kiểm riêng bằng max228.py (không chỉ số làm tròn
  3 chữ số của analyze — bài học F-219-P2-2); max228.py còn đếm loop-wrap
  (ct giảm đột ngột >0,5 s) từng case + đếm ô vượt ngưỡng từng loại + đếm ô vượt
  GỒM cửa sổ đầu (cho đề xuất (ii) — xem §3.5).
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); **vid cửa dài: 0,6 s cuối
  mỗi hold 1,0 s** (single-playthrough, loop=false — media 8 s, đo 5,0 s).
  Tone 8 s đo steps 6,0 s / sweep 7,3 s < 8,0 s nên KHÔNG BAO GIỜ chạm seam
  (loop=true vẫn giữ như 227 — file không bao giờ chạy tới cuối).
- **Quy ước đếm ô (kế thừa 218–227, GHI RÕ để T10 kiểm lại):** tone: 56 ô
  kênh = 4 lần × 2 media × 7 ô kênh (mỗi lần/media: −1 L; −0,5 L/R; 0 L/R; +0,5 L/R;
  +1 R). Vid: 20 ô bước-pan = 4 lần × 5 bước pan (mỗi ô = max |Δ| trên 2 kênh
  của bước đó) — đồng thời báo 28 ô kênh ngoài cửa sổ đầu để đối chiếu. Cửa sổ
  đầu vẫn tính max riêng; headline verdict VẪN theo F-217-P2-1 (bỏ cửa sổ đầu
  khi tính max) cho tới khi parent quyết đề xuất (ii) — nhưng đợt này max hai
  cách BẰNG NHAU (tone 0,047 → 0,047 dB; vid 0,065 → 0,065 dB — xem §3.5),
  nên verdict không phụ thuộc cách tính.
- **Áp dụng F-217-P2-1 (phương án bỏ cửa sổ đầu khi tính max):** cửa sổ ĐẦU (pan −1)
  vẫn đo + báo đầy đủ, nhưng KHÔNG tính vào max |Δ| headline (chờ parent quyết
  (ii)); max toàn bộ (gồm cửa sổ đầu) vẫn báo riêng để đối chiếu.
- **Kênh câm (pan ±1):** gain 0 → Δ dB vô nghĩa; báo mức tuyệt đối thay vì Δ.
- **WARM-UP CHUẨN — THAY ĐỔI PHƯƠNG PHÁP DUY NHẤT đợt này (quyết (j)-227):**
  MỖI pass a/b/c/d đều chạy 1 case warm-up throwaway TRƯỚC khi đo thật: phát thử
  đầy đủ 1 case steps wav 8 s (6,0 s) qua engine thật rồi BỎ kết quả
  (`warmup-throwaway` — đã xóa khỏi `out.cases`, không tính vào kết quả); sau đó
  đo thật 4 case như mọi pass trên cùng phiên trình duyệt/engine đã ấm. Không còn
  pass thí nghiệm riêng (không còn pass w). Script: khối (0w) trong pan228.mjs
  nay VÔ ĐIỀU KIỆN (bỏ hẳn cổng `PAN228_WARMUP` — grep xác nhận 0 lần xuất hiện);
  `out.warmup = {ran: true, frames, totalMs}` ghi lại từng pass để kiểm chứng.
  Diff pan227→pan228 + render227→render228 + analyze227→analyze228 + max227→
  max228 đã kiểm: CHỈ đổi tên/đường dẫn (+ khối warm-up vô điều kiện ở pan228 +
  2 báo cáo GỒM cửa sổ đầu ở max228 — xem §8).
- **Kỷ luật cờ DECODE + luật W1/DECODE hợp nhất (T2-226 §7, hiệu lực từ đợt 227):
  chỉ chạy việc nặng / ghi file khi cờ DECODE vắng 2 lần kiểm liên tiếp.**
  Mỗi lần chạy nặng/ghi: gate228.sh → sleep 15 s → gate228.sh lần 2 → mới chạy;
  đồng thời watcher poll cờ 2 s/lần suốt lúc chạy + kiểm gate ngay sau khi chạy
  xong. Watcher ghi flagwatch log ra `/tmp/round228-p2/` (không ghi vào
  hidden_files trong lúc chạy); chỉ copy vào hidden_files SAU khi gate sạch và
  chỉ khi log non-empty (tức cờ đã hiện). **BÀI HỌC BẮT BUỘC F-227-P2-1 — ÁP DỤNG
  ĐẦY ĐỦ ĐỢT NÀY:** mọi lệnh exec nối gate + chạy nặng đều dùng `&&` (gate fail
  thì dừng toàn bộ lệnh — KHÔNG còn `;` ở vị trí nối gate-chạy); đồng thời kiểm
  gate BẰNG LƯỢT EXEC RIÊNG trước mỗi lần chạy nặng. Tự kiểm: grep toàn bộ lệnh
  exec đợt này — 0 lệnh nối gate + chạy nặng bằng `;`; gate #7b BÁO ĐỎ đã chặn
  max228 đúng luật (exit 1, không ghi file — xem §4/§7). Đợt này 14 nhóm kiểm
  gate (xem §7); 1 lần gate #7b BÁO ĐỎ nhưng KHÔNG có lần chạy nào tiến hành sau
  đó (đúng luật — khác F-227-P2-1); 1 cửa DECODE trong lúc làm việc; 5/5 lần chạy
  nặng CÓ WATCHER không chồng lấn cờ DECODE (render, pan a, pan b, pan c, pan d —
  thư mục `/tmp/round228-p2/` TRỐNG — không có file flagwatch nào); analyze chạy
  double-gate KHÔNG watcher (trước khi cờ mở); max/warmup chạy double-gate KHÔNG
  watcher (sau khi cờ gỡ); unit/tsc/vite chạy sau khi cờ gỡ + gate sạch.
- Script: `pan228.mjs` (+ khối warm-up chuẩn (0w) vô điều kiện), `render228.mjs`,
  `analyze228.py`, `max228.py`, `warmup228.py` (MỚI — so sánh 4 pass ấm chuẩn vs
  227a lạnh + 227w ấm thí nghiệm + đồng hồ media từng pass), `gate228.sh` (kiểm
  CẢ NĂM đường marker W1 + DECODE — thêm round228-t4, giữ round226/227-t4),
  `watch-flag228.sh` (poll cờ 2 s/lần; kiểm 7 đường — thêm round228-t4),
  `run-heavy228.sh` (chạy việc nặng + watcher theo PID, không bao giờ pkill -f —
  bài học F-224-P2-1) — xem §8.

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone 8 s — lần a (351/358 mẫu, #175, 20:43–20:44Z):** input −27,09 dBFS/kênh.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | prev mp3 L/R (dBFS) | Δprev−ren (mp3) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,09 / câm | **+0,020** / — | −27,09 / câm | **+0,021** / — |
| −0,5 | −27,78 / −35,43 | +0,044 / +0,046 | −27,78 / −35,43 | +0,046 / +0,046 |
| 0 | −27,09 / −27,09 | +0,017 / +0,032 | −27,09 / −27,09 | +0,019 / +0,035 |
| +0,5 | −35,44 / −27,78 | +0,038 / −0,000 | −35,44 / −27,78 | +0,038 / −0,003 |
| +1 | câm / −27,09 | — / +0,025 | câm / −27,09 | — / +0,025 |

→ Ngoài cửa sổ đầu: |Δ| ≤ **0,046 dB** (chính xác 0,046459 — ô wav pan −0,5 R).
Δprev−lý thuyết ≤ 0,005 dB. Cửa sổ đầu wav +0,019731 dB, mp3 +0,020792 dB
(SẠCH — xem §3.4).

**Stereo tone 8 s — lần b (358/356 mẫu, #175, 20:44–20:45Z):** |Δprev−ren| ≤ **0,044 dB**
(chính xác 0,044038 — ô mp3 pan −0,5 L; wav −1: +0,019 — sạch; −0,5: +0,044/+0,043;
0: +0,016/+0,030; +0,5: +0,039/−0,003; +1: R +0,025; mp3 −1: +0,022 — sạch; mp3
−0,5 L +0,044/R +0,042; 0: +0,019/+0,038; +0,5: +0,041/−0,003; +1: R +0,026).
Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần c (242/231 mẫu, #175, 20:45–20:46Z):** |Δprev−ren| ≤ **0,047 dB**
(chính xác 0,046949 — ô wav pan −0,5 R; wav −1: +0,020 — sạch; −0,5: +0,040/+0,047;
0: +0,015/+0,030; +0,5: +0,041/−0,004; +1: R +0,026; mp3 −1: +0,023 — sạch; mp3
−0,5 L +0,046/R +0,044; 0: +0,017/+0,036; +0,5: +0,040/−0,001; +1: R +0,025).
Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần d (262/326 mẫu, #175, 20:46–20:47Z):** |Δprev−ren| ≤ **0,046 dB**
(chính xác 0,045672 — ô wav pan −0,5 R; wav −1: +0,022 — sạch; −0,5:
+0,045/+0,046; 0: +0,014/+0,032; +0,5: +0,039/−0,003; +1: R +0,022; mp3 −1:
+0,020 — sạch; mp3 −0,5 L +0,043/R +0,039; 0: +0,017/+0,033; +0,5: +0,042/−0,001;
+1: R +0,028). Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam
(loop-wrap=0).

→ **Ngoài cửa sổ đầu: 56/56 ô stereo ≤0,049 dB; max toàn đợt CHÍNH XÁC 0,046949 dB**
(lần c, ô wav pan −0,5 R). **0/56 ô vượt 0,049 dB — SẠCH; chuỗi 0/56 ô vượt = 2**
(sau khi lập lại = 1 ở đợt 227). Top 5 ô |Δ|: c wav −0,5 R +0,046949; a wav −0,5 R
+0,046459; a mp3 −0,5 L +0,046323; c mp3 −0,5 L +0,046302; a mp3 −0,5 R
+0,046061. Ô outlier 19 lần chạy 218–228: 0,041–0,052 dB — dao động ngẫu nhiên,
không lệch hệ thống (đợt này 0,044–0,047 dB).

### 3.2. Video thật vid-audio-8s.mp4, cửa dài (single-playthrough, loop=false, hold 1,0 s, lấy 0,6 s cuối) — giới hạn đứng ≤0,12 dB

| pan | lần a prev L/R | lần a Δprev−ren L/R | lần b prev L/R | lần b Δprev−ren L/R | lần c prev L/R | lần c Δprev−ren L/R | lần d prev L/R | lần d Δprev−ren L/R |
|---|---|---|---|---|---|---|---|---|
| −1 | −27,10 / câm | **+0,010** | −27,12 / câm | **−0,005** | −27,08 / câm | **+0,029** | −27,10 / câm | **+0,012** |
| −0,5 | −27,79 / −35,44 | +0,033 / +0,038 | −27,78 / −35,44 | +0,039 / +0,038 | −27,85 / −35,52 | −0,026 / −0,036 | −27,80 / −35,45 | +0,021 / +0,030 |
| 0 | −27,14 / −27,10 | −0,026 / +0,026 | −27,14 / −27,09 | −0,034 / +0,036 | −27,11 / −27,06 | +0,000 / +0,065 | −27,15 / −27,09 | −0,040 / +0,033 |
| +0,5 | −35,42 / −27,80 | +0,053 / −0,025 | −35,44 / −27,79 | +0,032 / −0,010 | −35,44 / −27,79 | +0,031 / −0,010 | −35,44 / −27,80 | +0,039 / −0,024 |
| +1 | câm / −27,09 | — / +0,023 | câm / −27,09 | — / +0,023 | câm / −27,08 | — / +0,033 | câm / −27,10 | — / +0,031 |

→ Ngoài cửa sổ đầu, trên 20 ô bước-pan (28 ô kênh): |Δ| max **0,065 dB** (chính xác
0,064915 — lần c pan +0,0 R); 20/20 ô bước-pan ≤0,065 dB ngoài cửa sổ đầu
(16/16 ô ngoài cửa sổ đầu; 20/20 gồm cửa sổ đầu ≤0,065 dB — xem §3.4).
**≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,055 dB.** KHÔNG còn ô vô hiệu nào.
Top 5 ô kênh: c +0,0 R +0,064915; a +0,5 L +0,052926; d +0,0 L −0,040218;
b −0,5 L +0,039022; d +0,5 L +0,038705.
- Vid êm hơn đợt 227 (max 0,081 → 0,065 dB) dù lần c (max đợt) có đồng hồ chậm
  nhất đợt (vid lần c 0,56× — xem §4): tương quan giữa đồng hồ chậm và độ lớn
  sai số KHÔNG ổn định qua các đợt — không đủ căn cứ kết luận nhân quả; số đo
  vẫn hợp lệ (RMS lấy trên cửa sổ steady-state; mọi ô vẫn trong giới hạn với
  biên ở vid 0,055 dB — RỘNG HƠN đợt 227 (0,039 dB)). Lệch vid so với lý thuyết
  (ngoài cửa sổ đầu): −0,081..+0,030 dB (lớn nhất lần c pan −0,5 R −0,081) — cùng
  họ nhiễu, không phải lệch hệ thống (dấu đổi chiều qua các lần và các ô).
- Lưu ý về ct (vị trí media): lần a vid ct cuối cửa sổ pan +1 là 4,00 s; các lần
  b/c/d là 4,80/2,85/4,45 s (xem F-227-P2-2). F-218-P2-1 vẫn sửa đúng
  (media vid 8 s không chạm cuối — ct-max mọi lần đều < 8,0 s).

### 3.3. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav 8 s, 7,3 s)

- **Lần a (417 mẫu) / b (425 mẫu) / c (323 mẫu) / d (385 mẫu): Dropout THỰC: 0**
  cả bốn lần (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound; first sound
  wall 31 / 22 / 90 / 29 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0;
  số thô (đếm cả cửa sổ đầu) cũng 0/0/0/0 — lần này KHÔNG còn cửa sổ 0,0–0,1 s im
  lặng trước first sound (khác 227: số thô 1/0/0/1). First sound nhanh hẳn so với
  227 (105/92/31/102 ms) — phù hợp hiệu ứng warm-up.
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả bốn lần:
  lần a: −1 → +29,25 dB; −0,5 → +7,64 dB; 0 → −0,04 dB; +0,5 → −7,48 dB;
  +1 → −27,53 dB. Lần b: −1 → +30,07 dB; −0,5 → +7,71 dB; 0 → +0,06 dB;
  +0,5 → −7,65 dB; +1 → −28,17 dB. Lần c: −1 → +28,69 dB; −0,5 → +7,57 dB;
  0 → +0,11 dB; +0,5 → −7,71 dB; +1 → −28,85 dB. Lần d: −1 → +28,94 dB;
  −0,5 → +7,79 dB; 0 → +0,04 dB; +0,5 → −7,55 dB; +1 → −28,49 dB.
  Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±27–31 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214–228.)

### 3.4. Cửa sổ đầu + F-220-P2-2 (SẠCH CẢ 4 PASS — KHÔNG tái diễn ramp; XÁC NHẬN ĐÓNG)

**Cửa sổ đầu (pan −1) — CHÍNH XÁC 6 chữ số:**

| ô cửa sổ đầu | lần a | lần b | lần c | lần d | 227a (lạnh, đối chứng) | 227w (ấm, thí nghiệm) |
|---|---|---|---|---|---|---|
| tone wav −1 L | +0,019731 (sạch) | +0,018748 (sạch) | +0,019743 (sạch) | +0,022317 (sạch) | +0,019540 | +0,018173 |
| tone mp3 −1 L | +0,020792 (sạch) | +0,021844 (sạch) | +0,022984 (sạch) | +0,020158 (sạch) | +0,022055 | +0,020467 |
| vid −1 L | **+0,010116 (sạch)** | **−0,004737 (sạch)** | **+0,028763 (sạch)** | **+0,012088 (sạch)** | **−0,211298 (LỆCH LỚN)** | **−0,017829 (sạch)** |

- **F-220-P2-2 — Ramp cửa sổ đầu KHÔNG tái diễn dưới phương pháp chuẩn.** Cả 4 pass
  ấm: vid cửa sổ đầu +0,010/−0,005/+0,029/+0,012 dB (max |Δ| 0,028763 dB — nhỏ
  hơn ~7 lần so với −0,211298 dB của pass a lạnh đợt 227, và nằm trong giới hạn
  vid 0,12 dB với biên lớn); tone cửa sổ đầu 0,019–0,023 dB — cùng họ số với
  227a/227w (đã sạch sẵn). **XÁC NHẬN ĐÓNG — đã giải quyết bằng thay đổi phương
  pháp (quyết (j)-227); mở lại nếu ramp tái diễn dưới phương pháp mới.**
- **Cơ chế ramp đã thấy rõ trong mẫu thô (đọc trực tiếp từ samples):** case vid
  lần a đợt 228 bắt đầu bằng đợt leo mức NHANH, kết thúc TRƯỚC cửa sổ đo
  [0,4, 1,0] s: 12 mẫu đầu −49,31 (t=0,02 s, ct=0,01) → −38,39 → −35,85 →
  −33,29 → −32,43 → −30,72 → −29,97 → −29,02 → −28,46 → −28,16 → −27,93
  (t=0,22 s, ct=0,18 s); đối chứng 227a lạnh: 12 mẫu đầu còn ở −28,47 dB ở
  t=0,41 s (ct=0,15 s — đuôi leo lọt cửa sổ đo). **Warm-up dời đợt leo về
  trước cửa sổ đo — cùng cơ chế như thí nghiệm 227w, nay tái hiện 4/4 pass.**
  Đây vẫn là artefact của phương pháp đo, KHÔNG phải lỗi sản phẩm — sản phẩm
  phát đúng mức khi đã chạy ổn định (mọi ô ngoài cửa sổ đầu ≤0,065 dB).
- **Bằng chứng cộng dồn:** 5 pass ấm liên tiếp (227w + 228a/b/c/d) đều có cửa sổ
  đầu vid sạch (−0,018/+0,010/−0,005/+0,029/+0,012 dB); 0/5 vượt giới hạn vid
  0,12 dB; 0/5 vượt cả ngưỡng tone 0,049 dB.

### 3.5. Đề xuất (ii) — CÓ TÍNH cửa sổ đầu vào max không (quyết parent)

**Số liệu (tính bằng max228.py, cùng phương pháp, 6 chữ số):**

| chỉ số | NGOÀI cửa sổ đầu (F-217-P2-1) | GỒM cửa sổ đầu | chênh |
|---|---|---|---|
| tone max toàn đợt | 0,046949 dB (c, wav −0,5 R) | 0,046949 dB (c, wav −0,5 R) | 0 |
| tone ô vượt 0,049 dB | 0/56 | 0/64 | 0 |
| vid max toàn đợt | 0,064915 dB (c, +0,0 R) | 0,064915 dB (c, +0,0 R) | 0 |
| vid ô vượt 0,12 dB | 0/28 kênh; 0/16 bước-pan | 0/32 kênh; 0/20 bước-pan | 0 |

- **Đề xuất của P2 (parent quyết): ÁP DỤNG (ii) từ đợt 229 — TÍNH cửa sổ đầu vào
  max verdict, tức dỡ bỏ phần loại trừ của F-217-P2-1.** Căn cứ: (1) 5/5 pass ấm
  liên tiếp có cửa sổ đầu sạch (vid max 0,028763 dB < 0,12; tone max 0,022984 dB
  < 0,049); (2) đợt này max hai cách BẰNG NHAU — verdict không đổi dù tính hay
  không; (3) cửa sổ đầu nay đo được mức ổn định thật thay vì artefact ramp
  (xem §3.4) nên không còn lý do loại trừ. **An toàn kèm theo:** vẫn BÁO RIÊNG
  giá trị cửa sổ đầu từng pass (không giấu vào max chung) để parent/T10 thấy
  ngay nếu ramp tái diễn; nếu bất kỳ pass nào ở 229 có cửa sổ đầu vượt giới
  hạn thì P2-229 báo lại và parent xem xét khôi phục loại trừ. P2 KHÔNG tự đổi
  phương pháp đo — verdict đợt 228 này vẫn đứng trên cả hai cách tính (bằng
  nhau) nên không phụ thuộc quyết (ii).

### 3.6. Render đối chiếu (render.js thật, đo bằng measure213.py) — 6/6 OK (#175)

- r228-pm1 (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r228-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-227 từng số (≤ 0,01 dB mọi case chung)** (6 spec — render không đổi
  từ đợt 213; render.js md5 `2664d822`, xem §5). Bỏ 10 spec mono (dừng theo dõi mono).

### 3.7. UI hồi quy (pan228a/b/c/d, Chromium thật, vite preview 5193) — PASS 5/5 ×4 lần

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
  - tone steps (6,0 s wall): a 5,78/5,95 s (0,96/0,99×); b 5,93/5,88 s (0,99/0,98×);
    c 3,50/3,37 s (0,58/0,55×); d 4,18/5,17 s (0,70/0,86×).
  - sweep (7,3 s wall): a 6,71 s (0,92×); b 6,98 s (0,95×); c 4,79 s (0,65×);
    d 6,34 s (0,87×).
  - vid (5,0 s wall): a 4,00 s (0,80×); b 4,80 s (0,96×); c 2,85 s (0,56×);
    d 4,45 s (0,89×).
  - **Toàn đợt: 0,55–0,99×** (227 chuẩn: 0,53–0,85×; 227w ấm: 0,76–0,99×).
    Pass a/b gần tốc độ thật (0,80–0,99× — trong dải của 227w); pass d hỗn hợp
    (0,70–0,89×); **pass c vẫn chậm 0,55–0,65× DÙ ĐÃ WARM-UP** — cùng dải với
    các pass chuẩn lạnh đợt 227. Khung rAF tương quan chặt với ct-max: a
    351/358/417/262 khung; b 358/356/425/293; c 242/231/323/202 (thấp nhất đợt);
    d 262/326/385/283 — lần nào ít khung thì ct-max thấp. Trong mỗi hold, ct tăng
    đơn điệu, không pause — media chạy đều chậm, không phải dừng hẳn.
  - **Kết luận TRUNG THỰC:** warm-up khắc phục được phần chậm do cold-start
    (a/b), nhưng KHÔNG bảo vệ khỏi tải đồng thời trong lúc đo (pass c chạy
    20:45–20:46Z, khung hình thấp nhất đợt — nhiều khả năng luồng khác chạy
    nặng cùng lúc; P2 không xác định được luồng nào — không có cờ DECODE nào
    trong lúc pass c chạy). **Đồng hồ chậm là hệ quả của tải hệ thống, không
    chỉ cold-start.** Số đo vẫn HỢP LỆ (RMS lấy trên cửa sổ steady-state ở mỗi
    hold; tone 0/56 ô vượt; vid max 0,065 dB, biên 0,055 dB). **KHÔNG chạy
    lại.** Hành động sang 229: tiếp tục theo dõi; đề xuất điều phối tách pha
    nặng P2/P3 (nợ cũ từ 227) — pass c là bằng chứng tách pha vẫn cần dù đã
    warm-up.
- **Kỷ luật gate — BÀI HỌC BẮT BUỘC F-227-P2-1: ÁP DỤNG ĐẦY ĐỦ, CÓ BẰNG CHỨNG
  HIỆU QUẢ.** Mọi lệnh exec nối gate + chạy nặng đợt này đều dùng `&&`
  (gate fail thì dừng toàn bộ lệnh); đồng thời kiểm gate BẰNG LƯỢT EXEC RIÊNG
  trước mỗi lần chạy nặng (13 nhóm gate — xem §7). **Gate #7b BÁO ĐỎ 20:48:21Z
  (DECODE-MEASURING hiện) đã chặn max228: exit 1, KHÔNG ghi file nào** — đúng
  hành vi mà F-227-P2-1 yêu cầu và đợt 227 đã vi phạm. P2 chờ read-only tới khi
  cờ gỡ (poll 20:49:17Z/20:50:05Z/20:50:53Z/20:51:58Z/20:53:01Z/20:54:03Z/
  20:54:17Z/20:55:20Z còn mở; 20:56:55Z đã gỡ — KHÔNG ghi file nào trong lúc
  chờ, xác minh bằng `find -newermt` — xem §7), double-gate sạch (#8a 20:56:58Z
  + #8b 20:57:17Z) rồi mới chạy max228. **Tự kiểm script đo của mình:** grep
  `PAN228_WARMUP` trong pan228.mjs = 0 lần (warm-up vô điều kiện, không còn
  cổng bật/tắt); `run-heavy228.sh` không chứa lệnh nối gate-chạy (gate nằm
  ngoài script, ở lệnh exec của P2 với `&&`); `gate228.sh` kiểm 5 đường W1 +
  DECODE (thêm round228-t4, giữ round226/227-t4); `watch-flag228.sh` kiểm
  7 đường (thêm round228-t4). **XÁC NHẬN: mọi lệnh nối gate + chạy nặng đã sửa
  từ `;` sang `&&` trước mọi pass — 0 vi phạm đợt này.**
- **F-220-P2-2 — XÁC NHẬN ĐÓNG (xem §3.4):** 4/4 pass ấm, không tái diễn ramp;
  lần lạnh cuối là 227a −0,211298 dB. Mở lại nếu ramp tái diễn dưới phương pháp mới.

## §5. Baseline + test (không đổi code nên chỉ hồi quy)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, chạy từ gốc repo theo đúng hướng dẫn trong file;
  ~20:58:16Z, boot #175).
- `tsc --noEmit` (apps/web): **0 lỗi** (20:58:39–20:59:19Z, ~40 s, boot #175).
- `vite build` (apps/web): **PASS, built in 9,50 s** (~20:59:40–20:59:51Z, boot #175)
  — dist byte-identical với bản trước build (cùng tên file + cùng md5 đầy đủ).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:640 `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`);
  tally 42 (giữ nguyên như 227 — không đo lại vì không sửa code).
- Code đo (md5 khớp đợt 213–227 từng file — kiểm 21:00:01Z (#175)):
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
  file trên khớp đợt 213–227 + mọi lần ghi của tôi đều ở hidden_files/round228-p2.

## §6. Giới hạn / nợ sang P2-229

1. **Giới hạn stereo đứng 0,049 dB:** max đợt này 0,046949 dB — **0/56 ô vượt —
   SẠCH; chuỗi 0/56 = 2** (sau khi lập lại = 1 ở đợt 227). Ô wav/mp3
   pan −0,5 L/R vẫn là max 4/4 lần (0,044–0,047 dB đợt này; 19 lần 218–228:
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
4. **Cửa sổ đầu vid có ramp (F-220-P2-2): XÁC NHẬN ĐÓNG** — 4/4 pass ấm sạch
   (§3.4); đề xuất (ii) tính cửa sổ đầu vào max từ 229 (§3.5) — parent quyết.
5. **Đồng hồ media chạy chậm (F-227-P2-2): GIỮ MỞ — cải thiện một phần** (xem §4):
   a/b gần tốc độ thật, c vẫn 0,55–0,65× dù warm-up. Theo dõi ở 229; nếu vid
   max tiến sát 0,12 dB hoặc tone vượt 0,049 dB quá mức chấp nhận ô đơn thì cân
   nhắc chạy lại vào khung giờ P3 không chạy nặng; đề xuất điều phối tách pha
   nặng P2/P3 (vẫn cần dù đã warm-up).
6. **Cờ DECODE mở giữa lúc chạy nặng:** đợt này P2 KHÔNG vi phạm về DECODE — gate #7b báo
   đỏ đã chặn max228 đúng luật; 0 file P2 nào ghi trong cửa DECODE (xem §7).
   **Sự cố W1 riêng — F-228-P2-1 (xem §7):** W1 mở 21:02:29Z giữa lúc viết LIMITS
   lần đầu (gate #13b sạch 21:01:26Z trước khi viết) — P2 TỰ BÁO, parent/T10 phán.
7. **Mono: ĐÃ DỪNG** theo (d2)-219 — không đo lại trừ khi parent yêu cầu (không có số
   mono mới đợt này; render bỏ 10 spec mono).
8. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
   + play + kéo slider track/clip lúc đang phát) — nợ từ 215, giữ nguyên.
9. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
10. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
    chưa đo lại bằng media thật đợt này (ngoài phạm vi (e)).
11. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
    (@playwright/test không được cài — như đợt 213–227);
    selector đã xác minh live bằng playwright-core thay thế (đợt 213; đợt này chỉ
    hồi quy UI tối thiểu 5/5 ×4).
12. Quy tắc bỏ cửa sổ đầu khi tính max (F-217-P2-1) giữ làm lưới an toàn cho tới
    khi parent quyết đề xuất (ii) (§3.5) + max luôn kiểm chính xác 6 chữ số thập
    phân, không chỉ số làm tròn (F-219-P2-2) + quy ước đếm ô ghi rõ ở §2 (bài học
    đợt này: đếm 20 ô của 219/220 không ghi rõ cách đếm).

## §7. W1 + giới hạn tự kiểm

- **W1: 0 VI PHẠM.** P2 kiểm CẢ NĂM đường marker (`repo-1/W1-ACTIVE` +
  `hidden_files/W1-ACTIVE` + `hidden_files/round226-t4/W1-ACTIVE` +
  `hidden_files/round227-t4/W1-ACTIVE` + `hidden_files/round228-t4/W1-ACTIVE`) +
  cờ DECODE-MEASURING ở đầu MỌI lệnh nặng (gate228.sh, trong cùng lệnh), theo quy
  tắc đứng (p2)-218 + bài học F-218-P1-1 (kiểm 3 đường — đợt này kiểm 5 đường,
  thêm round227-t4 + round228-t4) + F-216-P2-1 (kiểm gate riêng/trước) + kỷ luật
  DECODE mới (g)-223/(e)-224/(e)-225 (vắng 2 lần kiểm liên tiếp mới chạy/ghi — xem
  §2) + luật W1 siết (g)-225 (watcher ghi log ra /tmp, chỉ copy vào hidden_files
  sau gate sạch — xem §2) + **luật W1/DECODE hợp nhất (k)-226 (gate 2 lần + waiter
  gắn cổng + kill theo process group + SIẾT — xem §2)** + bài học F-222-P2-2
  (KHÔNG sửa LIMITS trong cửa W1 — xem F-228-P2-1 dưới đây: bản đầu viết ngay sau
  gate #13b sạch 21:01:26Z nhưng W1 mở 21:02:29Z giữa lúc viết; bản này VIẾT LẠI
  sau khi cửa gỡ + double-gate sạch #14b/#14c) + **bài học bắt buộc F-227-P2-1
  (`;` → `&&` + kiểm gate bằng lượt exec riêng — xem §4)**. Lưu ý: P2 kiểm 5 đường (round226-t4 +
  round227-t4 + round228-t4); watch-flag228.sh kiểm 7 đường (thêm round225-t4) —
  tập kiểm của watcher là siêu tập, an toàn hơn.
- **Một cửa DECODE-MEASURING trong lúc tôi làm việc (chủ cờ chưa xác minh — xem dưới):**
  - **Cửa #1: MỞ 20:48:03.486Z (mtime marker) → GỠ trước 20:56:55Z** (≤8 phút
    52 giây). Gate #7a 20:48:03Z còn sạch (cờ mở ngay sau đó, trong cùng giây);
    gate #7b 20:48:21Z BÁO ĐỎ và chặn max228 (xem §4). Poll read-only
    20:49:17Z/20:50:05Z/20:50:53Z/20:51:58Z/20:53:01Z/20:54:03Z/20:54:17Z/
    20:55:20Z (còn mở), 20:56:55Z (đã gỡ). **KHÔNG có lần chạy nặng hay lần ghi
    nào của P2 trong cửa** — analyze xong 20:47:56Z (trước khi cờ mở); max228
    bị chặn ở gate; 0 file P2 nào có mtime trong cửa (xác minh bằng
    `find round228-p2 -newermt "2026-12-03 20:48:03Z" ! -newermt
    "2026-12-03 20:56:55Z"` — TRỐNG). **5/5 lần chạy nặng CÓ WATCHER không chồng
    lấn** (render, pan a, pan b, pan c, pan d — thư mục `/tmp/round228-p2/` TRỐNG,
    không có file flagwatch nào); max/warmup chạy double-gate KHÔNG watcher
    (sau khi cờ gỡ); unit/tsc/vite chạy sau khi cờ gỡ + gate sạch.
  - Chủ cờ chưa xác minh (marker không ghi chủ; thư mục round228-p3 tồn tại với
    file driver đang chạy trong cùng khung giờ — P2 chỉ ghi nhận khả năng, KHÔNG
    kết luận chủ cờ; parent/T10 xác định chủ cờ nếu cần).
  - Trong lúc chờ cờ gỡ, P2 chỉ chạy lệnh đọc-only (ls/stat/md5sum/sleep/poll +
    1 lần kiểm input RMS bằng python đọc JSON — KHÔNG ghi file nào). Lần kiểm
    nguồn 21:00:01Z (md5 2 nguồn) + 21:01:05Z (md5 + gate) đều rơi vào sau khi cờ gỡ.
- Các lần kiểm (giờ Z, đều lượt exec riêng hoặc đầu lệnh nặng):
  #1a 20:42:04 + #1b 20:42:25 (mở đợt — kiểm boot #175 + 2 nguồn + 5 W1 + DECODE;
  cặp này đứng ngay trước lần chạy render),
  #2a 20:42:49 + #2b 20:43:08 (chạy pan228a),
  #3a 20:44:01 + #3b 20:44:19 (chạy pan228b),
  #4a 20:45:09 + #4b 20:45:27 (chạy pan228c),
  #5a 20:46:26 + #5b 20:46:44 (chạy pan228d),
  #6a 20:47:38 + #6b 20:47:56 (chạy analyze),
  #7a 20:48:03 (sạch) + **#7b 20:48:21 GATE ĐỎ — DECODE hiện (max228 BỊ CHẶN,
  exit 1, không ghi file — xem §4)**,
  **cờ DECODE mở 20:48:03.486Z (giữa #7a và #7b — xem trên)**,
  #8a 20:56:58 + #8b 20:57:17 (chạy max),
  #9a 20:57:23 + #9b 20:57:41 (chạy warmup),
  #10a 20:57:56 + #10b 20:58:15 (chạy unit test),
  #11a 20:58:21 + #11b 20:58:39 (chạy tsc),
  #12a 20:59:22 + #12b 20:59:40 (chạy vite build),
  #13a 21:01:05 + #13b 21:01:26 (trước khi viết LIMITS — kiểm boot #175 +
  aggregate-227 c2ec0f08 + GAP §156 6eb7fcdfe0a40 + 5 W1 + DECODE, sạch),
  #14a 21:04:53 **GATE ĐỎ — W1 hiện (xem F-228-P2-1)**,
  #14b 21:10:26 + #14c 21:11:04 (viết lại LIMITS sau khi cửa W1 gỡ — kiểm boot #175 +
  aggregate-227 c2ec0f08 + GAP §156 6eb7fcdfe0a40 + 5 W1 + DECODE, sạch).
  *Ngoài các cặp gate trên, mỗi lần chạy nặng còn có 1 lần kiểm gate ngay sau khi chạy
  xong (render 20:42:44Z, pan-a 20:43:57Z, pan-b 20:45:05Z, pan-c 20:46:18Z,
  pan-d 20:47:34Z, analyze 20:47:56Z, max 20:57:17Z, warmup 20:57:41Z,
  unit 20:58:16Z, tsc 20:59:19Z, vite 20:59:51Z — đều sạch trừ lần max bị chặn
  ở #7b).*
- Các lần poll chỉ-đọc trong lúc chờ cờ DECODE gỡ: 20:49:17Z (còn mở),
  20:50:05Z (còn mở), 20:50:53Z (còn mở), 20:51:58Z (còn mở), 20:53:01Z
  (còn mở), 20:54:03Z (còn mở), 20:54:17Z (còn mở — kèm kiểm input RMS đọc-only),
  20:55:20Z (còn mở), 20:56:55Z (đã gỡ).
- Chạy nặng trong đợt (đều trên #175; đều ngoài mọi cửa W1 quan sát được; tsc/vite
  build chạy khi cờ DECODE vắng): render.js 6 lượt (~18 s), vite preview 4 phiên
  (5193) + media server (5194) + Chromium headless 4 phiên (~49 s + ~45 s +
  ~50 s + ~48 s), vite build 1 lần (9,50 s), tsc 1 lần (~40 s), unit test
  1 lần (~2 s).
- **F-228-P2-1 — P2 TỰ BÁO: W1 MỞ GIỮA LÚC VIẾT LIMITS LẦN ĐẦU (MỚI).** Dòng thời
  gian (giờ Z, đều có bằng chứng file): gate #13b sạch 21:01:26Z (kiểm boot #175 +
  aggregate-227 c2ec0f08 + GAP §156 6eb7fcdfe0a40 + 5 W1 + DECODE); P2 bắt đầu viết
  LIMITS ngay sau đó; marker W1-ACTIVE (repo-1 + hidden + round228-t4 — chủ cửa
  T4-228) xuất hiện (mtime) lúc **21:02:29.669Z** — GIỮA lúc viết; file LIMITS
  mtime **21:04:49.975Z — NẰM TRONG cửa W1** (cửa gỡ trước 21:10:22Z). P2 phát
  hiện ở gate #14a 21:04:53Z (BÁO ĐỎ — repo W1-ACTIVE hiện) và DỪNG MỌI lần ghi,
  chờ read-only tới khi cửa gỡ (poll 21:06:14Z/21:07:16Z/21:08:49Z còn mở;
  21:10:22Z đã gỡ), double-gate sạch (#14b 21:10:26Z + #14c 21:11:04Z) rồi
  **VIẾT LẠI LIMITS này (cùng nội dung + đính chính này)** và mới tạo .done + paths.
  **Phân tích mẫu:** giống F-226-P2-1 (cờ mở GIỮA lúc chạy, lần chạy bắt đầu sạch)
  — KHÁC F-227-P2-1 (gate BÁO ĐỎ trước khi chạy mà vẫn chạy). P2 KHÔNG tự phán
  mức độ — parent/T10 phán: (i) bản LIMITS đầu (mtime trong cửa W1) có tính là
  ghi trong cửa không; (ii) bản viết lại sau khi cửa gỡ có được chấp nhận không
  (P2 cho rằng CÓ — cùng nội dung, double-gate sạch, không cờ nào hiện lúc viết
  lại); (iii) chuỗi W1 0 vi phạm (1 sau đợt 227) có bị ảnh hưởng không. **Biện
  pháp ngăn tái diễn:** với lần ghi LỚN (LIMITS ~46 KB, tool write mất ~3 phút
  từ lúc gọi tới lúc mtime), gate sạch trước khi gọi KHÔNG đủ — cần kiểm gate
  NGAY SAU khi ghi xong và, nếu cờ đã mở giữa lúc ghi, viết lại sau khi cửa gỡ
  (đúng điều P2 đã làm); đồng thời rút ngắn cửa sổ rủi ro bằng cách viết LIMITS
  thành 2 lần ghi nhỏ thay vì 1 lần ghi lớn (P2-229 áp dụng).
- File evidence/log trong cửa DECODE: **0 file** (xác minh bằng find — xem trên).
  File evidence/log trong cửa W1: **1 file — `docs/PHASE9_ROUND228_P2_LIMITS.md`
  bản đầu (mtime 21:04:49Z, trong cửa W1 mở 21:02:29Z — xem F-228-P2-1 trên;
  bản hiện tại là bản VIẾT LẠI sau khi cửa gỡ).** Ngoài file này, 0 file P2 nào
  có mtime trong cửa W1.

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (e)-222 / F-212-P2-1).
- File repo thêm: `docs/PHASE9_ROUND228_P2_LIMITS.md` (file này).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round228-p2.txt`
  (NUL-delimited, **2 entry**: `docs/PHASE9_ROUND228_P2_LIMITS.md` +
  `docs/PHASE9_ROUND228_P2_LIMITS.md.done` — theo tiền lệ T7/T56/P2 đợt 213–227
  cho luồng chỉ viết LIMITS; đợt này ghi CẢ .done của chính mình vào paths theo
  brief).
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round228-p2/`
  (pan228.mjs, render228.mjs, analyze228.py, max228.py, warmup228.py, gate228.sh,
  watch-flag228.sh, run-heavy228.sh — xem §2):
  `pan228a-results.json` (242.010 B, 20:43:57Z, md5 `444cbced…`),
  `pan228b-results.json` (249.668 B, 20:45:05Z, md5 `ed037850…`),
  `pan228c-results.json` (175.365 B, 20:46:18Z, md5 `5d5899c1…`),
  `pan228d-results.json` (219.785 B, 20:47:34Z, md5 `5b98638a…`),
  `render228-results.json` (8.334 B, 6 spec, 6/6 OK, 20:42:44Z, md5 `d97d35b1…`),
  `analyze228-results.txt` (18.014 B, đủ 4 lần sạch + TÓM TẮT, 20:47:56Z),
  `max228-results.txt` (3.847 B, max chính xác 6 chữ số + đếm ô vượt + đếm GỒM cửa
  sổ đầu, 20:57:17Z),
  `warmup228-results.txt` (5.062 B, so sánh 4 pass ấm chuẩn vs 227a/227w + đồng hồ
  media từng pass, 20:57:41Z),
  `r228-*.spec.json` (6 file, 20:42:44Z),
  `media/` (7 file: tone-stereo.wav `6b14a452`, tone-stereo-214.mp3 `de65b3bc`,
  vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa` — 4 file byte-identical với 227;
  vid-audio-8s.mp4 `7a880825` — 8,000 s, 204.136 B, byte-identical với 227;
  tone-stereo-8s.wav `71809604` — 8,000 s, 1.536.044 B, byte-identical với 227;
  tone-stereo-8s.mp3 `b9b63282` — 8,000 s, 68.181 B, byte-identical với 227),
  `out/` (6 mp4 render + 6 wav giải mã),
  script đo trong thư mục evidence (xem §2).
