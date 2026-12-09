# PHASE9 — ROUND 230 — P2 LIMITS (mixer preview: (ii) GIỮ — cửa sổ đầu TÍNH vào max verdict; tone 0/56 SẠCH — CHUỖI KHÔI PHỤC 0 → 1; vid 0/32 SẠCH, cửa sổ đầu 4/4 SẠCH — KHÔNG TÁI DIỄN RAMP; F-230-P2-1 TỰ BÁO — DECODE mở giữa pan-b, chạy lại sạch)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 40 theo hướng mới.
- Hạn cờ ~05:00Z, hạn cứng 05:35:51Z ngày 04/12/2026. Đóng ~03:2xZ.
- **Verdict đề xuất: ĐẠT (theo phương pháp (ii) — cửa sổ đầu TÍNH vào max verdict, quyết
  (j)-228, áp dụng từ 229).** Parity tone: |Δ| max CHÍNH XÁC **0,048562 dB** trên 56/56 ô
  ngoài cửa sổ đầu (0/64 gồm cửa sổ đầu) — **0/56 ô vượt giới hạn đứng 0,049 dB — CHUỖI
  0/56 KHÔI PHỤC (0 → 1, sau khi đứt ở 229).** Vid: |Δ| max CHÍNH XÁC **0,065144 dB**
  trên 28/28 ô kênh ngoài cửa sổ đầu (0/32 gồm cửa sổ đầu) — **ĐẠT giới hạn đứng ≤0,12 dB,
  biên 0,055 dB.** **Cửa sổ đầu vid: 4/4 PASS SẠCH** (max 0,014486 dB) — **RAMP KHÔNG TÁI
  DIỄN** (xem §3.4; F-220-P2-2: bằng chứng đợt này ủng hộ KHÔNG mở lại — parent quyết ở
  §14.2-229). Sweep 0 dropout THỰC ×4 (số thô [0,0,0,1] — 1 cửa sổ im lặng trước first
  sound ở pass d do tải). Loop-wrap = 0 trên 16/16 case. UI 5/5 ×4 lần chạy. **Không sửa
  code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical). **W1: 0 sự cố.**
  **DECODE: 1 cửa trong lúc P2 làm việc (02:48:52–trước 02:57:41Z, ≤8m48s); 1 sự cố TỰ BÁO
  — F-230-P2-1** (DECODE mở giữa lúc chạy pan-b — xem §7; parent/T10 phán; lần chạy
  chồng lấn đã chạy LẠI sạch sau khi cờ gỡ, số chồng lấn KHÔNG tính vào verdict).
  **Đồng hồ media: toàn đợt 0,54–1,00× — F-227-P2-2 GIỮ MỞ** (pass d chậm 0,54–0,61×
  ở 3 case dù gate sạch, không cờ — tải nền; xem §4).

## §0. Tóm tắt

- **Nhiệm vụ (§14.2-229 TRỐNG — dùng §12/§13 của T10-229 làm bàn giao, xem §1):** giữ
  (ii) — TÍNH cửa sổ đầu vào max verdict (quyết (j)-228); đo lại tone 56 ô + vid với
  phương pháp warm-up chuẩn; khôi phục chuỗi tone 0/56 (đang = 0 sau khi đứt ở 229); theo
  dõi F-227-P2-2 + cửa sổ đầu vid (ramp tái diễn ở 229a — parent quyết F-220-P2-2 ở
  §14.2-229, CHƯA CÓ quyết lúc mở đợt; P2 ĐO và ghi nhận, KHÔNG tự phán); giữ kỷ luật
  gate `&&` + kiểm gate bằng lượt exec riêng; viết LIMITS thành nhiều lần ghi nhỏ
  (<10 KB/lần, biện pháp F-229-P2-1/2/3). Dùng tiếp media tone 8 s + vid-audio-8s.mp4;
  không đo mono; không sửa code repo.
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần chạy
  độc lập trên boot #178 (pan230a 02:47–02:48Z + pan230b-chồng-lấn 02:48–02:49Z + pan230b
  CHẠY LẠI 02:58–02:59Z + pan230c 02:59–03:00Z + pan230d 03:00–03:01Z), MỖI PASS ĐỀU
  WARM-UP CHUẨN (1 case throwaway trước khi đo thật — xem §2):** stereo tone 8 s wav/mp3:
  |Δ| ≤ **0,049 dB** (lần a — chính xác 0,048562) / **0,046 dB** (lần b chạy lại — chính
  xác 0,045769) / **0,045 dB** (lần c — chính xác 0,044820) / **0,044 dB** (lần d — chính
  xác 0,044232). **0/56 ô vượt 0,049 dB — CHUỖI 0/56 KHÔI PHỤC 0 → 1.** Δ so với lý thuyết
  balancePanGains ≤ 0,005 dB. Kênh câm ở pan ±1: R tại pan −1 là −91..−216 dBFS; L tại
  pan +1 là −100..−216 dBFS.
- **Vid cửa DÀI, media 8 s (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤
  **0,033 dB** (lần a — chính xác 0,033447) / **0,038 dB** (lần b chạy lại — chính xác
  0,038047) / **0,031 dB** (lần c — chính xác 0,030748) / **0,065 dB** (lần d — chính
  xác 0,065144). 20/20 ô bước-pan ≤0,065 dB ngoài cửa sổ đầu (16/16 ô ngoài cửa sổ đầu).
  **max toàn đợt NGOÀI cửa sổ đầu 0,065 dB ≤ giới hạn đứng 0,12 dB — ĐẠT với biên
  0,055 dB (RỘNG HƠN đợt 229: 0,035 dB).** 28/28 ô kênh ≤0,065 dB ngoài cửa sổ đầu.
- **Cửa sổ ĐẦU (pan −1) — 4/4 PASS SẠCH, KHÔNG RAMP:** vid
  **−0,009066**/+0,014486/−0,014166/−0,001563 dB (xem §3.4); tone wav
  +0,020336/+0,018696/+0,020297/+0,017451 dB; tone mp3
  +0,018250/+0,020666/+0,021636/+0,022120 dB (tone cửa sổ đầu SẠCH cả 4 pass).
  **Tính cửa sổ đầu vào max (quyết (j)-228): vid max toàn đợt 0,065144 dB —
  0/32 ô kênh vượt 0,12 dB — ĐẠT; tone không đổi (0,048562 dB, 0/64).**
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần
  (luật F-217-P2-2; first sound 63/22/40/114 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s)
  cho 0/0/0/0; số thô (đếm cả cửa sổ đầu) cho 0/0/0/1 — lần d CÓ 1 cửa sổ im lặng
  trước first sound (tải). Tỉ lệ L/R đơn điệu, qua 0 dB tại pan ~0.
- **UI hồi quy 5/5 ×4 lần chạy** (a, b chạy lại, c, d): bundle 0 `createStereoPanner`;
  slider Pan track Video 1 → store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical).
- **KHÔNG đo mono đợt này** (dừng theo dõi theo (d2)-219 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-229 TRỐNG — bàn giao §12/§13 của T10-229)

- **Nguồn quyết:** aggregate-229 **`~/workspace/repo-1/docs/PHASE9_ROUND229_LIMITS.md`
  — 26.025 B / md5 `c2adba96` — kiểm md5 trên đĩa lúc 02:43:17Z (lúc mở), 03:06:1xZ
  (trước khi viết LIMITS này) — KHỚP nhau, ổn định.** §14.2-229 TRỐNG HOÀN TOÀN khi
  parent mở đợt (theo brief điều phối ~02:38Z + T10-229 §12(q) + GAP §158 của T01-230:
  "§14.2 TRỐNG HOÀN TOÀN khi T01-230 kiểm lúc ~02:45Z 04/12 — CHƯA có quyết parent").
  **P2 dùng §12/§13 của T10-229 làm bàn giao — GHI RÕ nguồn là §14.1/T10, KHÔNG phải
  quyết parent.** Các điểm bàn giao dùng đợt này: (l) F-220-P2-2 đề xuất MỞ LẠI + khôi
  phục loại trừ F-217-P2-1 từ 230 (parent quyết ở §14.2-229 — CHƯA CÓ); F-227-P2-2
  GIỮ MỞ; tone chuỗi 0/56 = 2 ĐỨT (về 0). (i) Từ 230, bước stage chạy md5sum TRÊN
  ĐƯỜNG repo-1 sau khi copy + ghi mtime bản repo-1 vào LIMITS (áp dụng — xem §8).
  (g) Boot #178 mới (btime 1796349273, boot_id `82de4239-…`); POSTBOOT #178 CHƯA CÓ
  (nợ T56-230). (d) CA #60 KHÔNG TÍNH; run 261 verdict thuộc T7-230. (o) Đợt 229 =
  13/149/149/148; chờ push 204–229 = 337/1.151/1.092/1.066. (q) §14.2 ĐỂ TRỐNG cho
  parent; parent-229 = 271 theo (q)-229 của T10 — CHỜ parent xác nhận (ghi theo GAP
  §158 của T01-230; P2 không tự phán số này).
- **GAP đổi GIỮA lúc mở và lúc viết (ghi rõ để T10 kiểm):** lúc mở đợt 02:43Z, GAP là
  1.567.657 B / `21e7198c` / 2.934 dòng — KHỚP brief. T01-230 viết §158 lúc 02:47:05Z
  (trong lúc pan230a chạy — T01 viết GAP, không phải file P2; không cờ nào mở lúc đó):
  GAP → 1.578.739 B / `529fe9e2` / 2.943 dòng (kiểm 03:06:4xZ). **P2 dùng §158 làm
  nguồn phụ (tóm tắt tạm theo §14.1 của T10-229 — T01 ghi rõ không phải quyết parent).**
- **Boot #178 xác minh:** boot_id `82de4239-39c8-4f07-a689-31c28de49855` (khớp brief);
  /proc/1 start 01:54:51.75Z; uptime 48 phút @ 02:43:18Z; btime 1796349273 = 01:54:33Z
  (theo (g)-229). Toàn bộ phép đo đợt này trên MỘT boot (#178) — khác 229 (chia hai
  boot do reboot giữa đợt). POSTBOOT #178 CHƯA CÓ (nợ T56-230).
- P2 KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết. P2 KHÔNG dùng
  `hidden_files/round230-*` của luồng khác làm nguồn (chỉ ghi nhận: lúc 03:06:10Z,
  P3/P4-230 CHƯA nộp LIMITS — xem §3.6 — nên không có đối chiếu chéo P3/P4 đợt này).

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 229, đổi tên 229→230; logic đo KHÔNG đổi —
chỉ ĐỔI wording (ii) thành phương pháp chính, xem dưới):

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

- **Media thật:** bản sao byte-identical sang `round230-p2/media/` (md5 khớp từng
  file với 229 — xem §8): `tone-stereo.wav` (4 s, CHỈ cho render đối chiếu);
  `tone-stereo-214.mp3` (4 s, giữ lại đối chiếu); `vid-audio.mp4` (gốc 4 s — CHỈ
  dùng cho render đối chiếu); `black.mp4`; `vid-audio-8s.mp4` (8,000 s, 204.136 B,
  md5 `7a880825` — media vid cho preview, dùng tiếp); `tone-stereo-8s.wav`
  (8,000 s, 1.536.044 B, md5 `71809604`) + `tone-stereo-8s.mp3` (8,000 s,
  68.181 B, md5 `b9b63282`) — media tone 8 s từ đợt 221 (F-221-P2-1, dùng tiếp).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.7):
  stereo wav/mp3 8 s −27,09/−27,09 dBFS; vid 8 s −27,11/−27,10 dBFS — giống hệt
  nhau cả bốn lần chạy (+ lần chạy lại b).
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 6 spec r230-* (stereo ×5 + vid inherit −0,5 — GIỮ NGUYÊN
  spec 229, dùng tone-stereo.wav 4 s gốc + vid-audio.mp4 4 s gốc; render là chuẩn
  MỨC, không phụ thuộc độ dài media — input RMS 8 s = 4 s = −27,09 dBFS nên chuẩn
  render không đổi); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc). Kết quả
  đầy đủ trong render230-results.json. Phân tích so vid preview với bản đồ
  render tone theo pan (như 218–229 — cùng gain pan, cùng mức input).
- **Phân tích:** analyze230.py đọc số render TRỰC TIẾP từ render230-results.json
  (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3); max CHÍNH XÁC
  (6 chữ số thập phân) kiểm riêng bằng max230.py (không chỉ số làm tròn
  3 chữ số của analyze — bài học F-219-P2-2); max230.py còn đếm loop-wrap
  (ct giảm đột ngột >0,5 s) từng case + đếm ô vượt ngưỡng từng loại + đếm ô vượt
  GỒM cửa sổ đầu (phương pháp (ii) — nay là phương pháp chính, xem dưới).
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); **vid cửa dài: 0,6 s cuối
  mỗi hold 1,0 s** (single-playthrough, loop=false — media 8 s, đo 5,0 s).
  Tone 8 s đo steps 6,0 s / sweep 7,3 s < 8,0 s nên KHÔNG BAO GIỜ chạm seam
  (loop=true vẫn giữ như 229 — file không bao giờ chạy tới cuối).
- **Quy ước đếm ô (kế thừa 218–229, GHI RÕ để T10 kiểm lại):** tone: 56 ô
  kênh = 4 lần × 2 media × 7 ô kênh (mỗi lần/media: −1 L; −0,5 L/R; 0 L/R; +0,5 L/R;
  +1 R). Vid: 20 ô bước-pan = 4 lần × 5 bước pan (mỗi ô = max |Δ| trên 2 kênh
  của bước đó) — đồng thời báo 28 ô kênh ngoài cửa sổ đầu để đối chiếu. Cửa sổ
  đầu báo riêng từng pass; **phương pháp (ii) — TÍNH CẢ cửa sổ đầu vào max verdict
  (quyết (j)-228, áp dụng từ 229): tone 64 ô kênh (56 + 8 ô cửa sổ đầu),
  vid 32 ô kênh / 20 ô bước-pan (28 + 4 / 16 + 4).** Số NGOÀI cửa sổ đầu vẫn báo
  song song để đối chiếu và để parent thấy ngay nếu phương pháp đổi lại.
- **Kênh câm (pan ±1):** gain 0 → Δ dB vô nghĩa; báo mức tuyệt đối thay vì Δ.
- **WARM-UP CHUẨN (quyết (j)-227, giữ nguyên):** MỖI pass a/b/c/d đều chạy 1 case
  warm-up throwaway TRƯỚC khi đo thật: phát thử đầy đủ 1 case steps wav 8 s
  (6,0 s) qua engine thật rồi BỎ kết quả (`warmup-throwaway` — đã xóa khỏi
  `out.cases`, không tính vào kết quả); sau đó đo thật 4 case như mọi pass trên
  cùng phiên trình duyệt/engine đã ấm. Script: khối (0w) trong pan230.mjs
  VÔ ĐIỀU KIỆN; `out.warmup = {ran: true, frames, totalMs}` ghi lại từng pass
  để kiểm chứng. Diff pan229→pan230 + render229→render230 + analyze229→analyze230 +
  max229→max230 + warmup229→warmup230 đã kiểm: CHỈ đổi tên/đường dẫn + sửa wording
  (ii) thành phương pháp chính + gate 4 đường marker (xem §7).
- **Kỷ luật cờ DECODE + luật W1/DECODE hợp nhất (T2-226 §7, hiệu lực từ đợt 227):
  chỉ chạy việc nặng / ghi file khi cờ DECODE vắng 2 lần kiểm liên tiếp.**
  Mỗi lần chạy nặng/ghi: gate230.sh → sleep 15 s → gate230.sh lần 2 → mới chạy;
  đồng thời watcher poll cờ 2 s/lần suốt lúc chạy + kiểm gate ngay sau khi chạy
  xong. Watcher ghi flagwatch log ra `/tmp/round230-p2/` (không ghi vào
  hidden_files trong lúc chạy); chỉ copy vào hidden_files SAU khi gate sạch và
  chỉ khi log non-empty (tức cờ đã hiện). **BÀI HỌC BẮT BUỘC F-227-P2-1 — ÁP DỤNG
  ĐẦY ĐỦ ĐỢT NÀY:** mọi lệnh exec nối gate + chạy nặng đều dùng `&&` (gate fail
  thì dừng toàn bộ lệnh — KHÔNG còn `;` ở vị trí nối gate-chạy); đồng thời kiểm
  gate BẰNG LƯỢT EXEC RIÊNG trước mỗi lần chạy nặng. Tự kiểm: grep toàn bộ lệnh
  exec đợt này — 0 lệnh nối gate + chạy nặng bằng `;`; gate sau pan-b BÁO ĐỎ đã
  chặn mọi việc tiếp theo đúng luật (xem §7). Đợt này 11 nhóm kiểm gate (xem §7);
  1 lần gate sau pan-b BÁO ĐỎ (DECODE mở giữa pan-b — xem F-230-P2-1); 5/6 lần chạy
  nặng CÓ WATCHER không chồng lấn cờ DECODE (render, pan a, pan b chạy lại, pan c,
  pan d — log /tmp/round230-p2/ trống/không có; pan b lần đầu CÓ chồng lấn — xem
  §7); analyze/max/warmup chạy double-gate KHÔNG watcher (sau khi cờ gỡ);
  unit/tsc/vite chạy sau khi cờ gỡ + gate sạch.
- Script: `pan230.mjs` (+ khối warm-up chuẩn (0w) vô điều kiện), `render230.mjs`,
  `analyze230.py`, `max230.py`, `warmup230.py` (so sánh 4 pass ấm chuẩn vs
  227a lạnh + 227w ấm thí nghiệm + đồng hồ media từng pass), `gate230.sh` (kiểm
  4 đường marker: DECODE-MEASURING + 3 W1-ACTIVE — repo + hidden + round230-t4),
  `watch-flag230.sh` (poll cờ 2 s/lần; kiểm 9 đường — siêu tập gồm round225–230-t4),
  `run-heavy230.sh` (chạy việc nặng + watcher theo PID, không bao giờ
  pkill -f — bài học F-224-P2-1) — xem §8.

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone 8 s — lần a (350/323 mẫu, #178, 02:47–02:48Z):** input −27,09 dBFS/kênh.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | prev mp3 L/R (dBFS) | Δprev−ren (mp3) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,09 / câm | **+0,020** / — | −27,09 / câm | **+0,018** / — |
| −0,5 | −27,78 / −35,44 | +0,044 / +0,045 | −27,78 / −35,43 | +0,048 / **+0,049** |
| 0 | −27,09 / −27,09 | +0,017 / +0,033 | −27,09 / −27,09 | +0,017 / +0,037 |
| +0,5 | −35,44 / −27,78 | +0,039 / −0,003 | −35,43 / −27,78 | +0,041 / −0,001 |
| +1 | câm / −27,09 | — / +0,028 | câm / −27,10 | — / +0,022 |

→ Ngoài cửa sổ đầu: |Δ| ≤ **0,049 dB** (chính xác 0,048562 — ô mp3 pan −0,5 R).
**0/56 ô vượt 0,049 dB.** Δprev−lý thuyết ≤ 0,005 dB. Cửa sổ đầu
wav +0,020336 dB, mp3 +0,018250 dB (SẠCH — xem §3.4).

**Stereo tone 8 s — lần b CHẠY LẠI (360/357 mẫu, #178, 02:58–02:59Z):** |Δprev−ren| ≤ **0,046 dB**
(chính xác 0,045769 — ô mp3 pan −0,5 R; wav −1: +0,019 — sạch; −0,5: +0,042/+0,044;
0: +0,017/+0,035; +0,5: +0,038/−0,003; +1: R +0,024; mp3 −1: +0,021 — sạch; mp3
−0,5 L +0,044/R +0,046; 0: +0,019/+0,035; +0,5: +0,041/−0,002; +1: R +0,033).
Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần c (360/360 mẫu, #178, 02:59–03:00Z):** |Δprev−ren| ≤ **0,045 dB**
(chính xác 0,044820 — ô mp3 pan −0,5 L; wav −1: +0,020 — sạch; −0,5: +0,043/+0,043;
0: +0,016/+0,033; +0,5: +0,039/−0,003; +1: R +0,026; mp3 −1: +0,022 — sạch; mp3
−0,5 L +0,045/R +0,044; 0: +0,019/+0,035; +0,5: +0,043/−0,002; +1: R +0,025).
Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần d (354/226 mẫu, #178, 03:00–03:01Z):** |Δprev−ren| ≤ **0,044 dB**
(chính xác 0,044232 — ô wav pan −0,5 R; wav −1: +0,017 — sạch; −0,5:
+0,041/+0,044; 0: +0,017/+0,032; +0,5: +0,039/−0,003; +1: R +0,022; mp3 −1:
+0,022 — sạch; mp3 −0,5 L +0,043/R +0,043; 0: +0,021/+0,032; +0,5: +0,041/−0,001;
+1: R +0,024). Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam
(loop-wrap=0). (Lần d mp3-steps chỉ 226 mẫu, ct-max 3,22 s — đồng hồ chậm 0,54×,
xem §4 — nhưng các ô đo vẫn trong giới hạn.)

→ **Ngoài cửa sổ đầu: 56 ô stereo, max toàn đợt CHÍNH XÁC 0,048562 dB**
(lần a, ô mp3 pan −0,5 R). **0/56 ô vượt 0,049 dB — CHUỖI 0/56 KHÔI PHỤC (0 → 1).**
Tính cả cửa sổ đầu: 0/64 ô vượt (cùng max — cửa sổ đầu tone SẠCH cả
4 pass, max 0,022120 dB). Top 5 ô |Δ|: a mp3 −0,5 R +0,048562; a mp3 −0,5 L
+0,047574; b mp3 −0,5 R +0,045769; c mp3 −0,5 L +0,044820; a wav −0,5 R
+0,044541. Ô outlier 21 lần chạy 218–230: 0,041–0,052 dB — dao động ngẫu nhiên,
không lệch hệ thống (đợt này 0,044–0,049 dB).

### 3.2. Video thật vid-audio-8s.mp4, cửa dài (single-playthrough, loop=false, hold 1,0 s, lấy 0,6 s cuối) — giới hạn đứng ≤0,12 dB

| pan | lần a prev L/R | lần a Δprev−ren L/R | lần b* prev L/R | lần b* Δprev−ren L/R | lần c prev L/R | lần c Δprev−ren L/R | lần d prev L/R | lần d Δprev−ren L/R |
|---|---|---|---|---|---|---|---|---|
| −1 | −27,12 / câm | **−0,009** | −27,10 / −96,65 | **+0,014** | −27,13 / câm | **−0,014** | −27,11 / −91,40 | **−0,002** |
| −0,5 | −27,80 / −35,47 | +0,025 / +0,013 | −27,82 / −35,45 | +0,006 / +0,029 | −27,80 / −35,47 | +0,020 / +0,013 | −27,88 / −35,55 | −0,059 / −0,065 |
| 0 | −27,13 / −27,09 | −0,022 / +0,033 | −27,11 / −27,13 | +0,001 / −0,002 | −27,13 / −27,10 | −0,020 / +0,031 | −27,12 / −27,11 | −0,014 / +0,015 |
| +0,5 | −35,45 / −27,78 | +0,024 / −0,001 | −35,44 / −27,82 | +0,037 / −0,038 | −35,45 / −27,78 | +0,029 / −0,003 | −35,49 / −27,79 | −0,015 / −0,012 |
| +1 | câm / −27,09 | — / +0,032 | câm / −27,09 | — / +0,024 | câm / −27,08 | — / +0,029 | câm / −27,13 | — / −0,012 |

\* lần b = lần CHẠY LẠI sau F-230-P2-1 (xem §7); lần b gốc chồng lấn DECODE — số riêng ở §3.4/§7, KHÔNG tính vào verdict.

→ Ngoài cửa sổ đầu, trên 20 ô bước-pan (28 ô kênh): |Δ| max **0,065 dB** (chính xác
0,065144 — lần d pan −0,5 R); 20/20 ô bước-pan ≤0,065 dB ngoài cửa sổ đầu
(16/16 ô ngoài cửa sổ đầu). **≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,055 dB
(RỘNG HƠN đợt 229: 0,035 dB).** KHÔNG còn ô vô hiệu nào.
**Tính cửa sổ đầu (quyết (j)-228): max toàn đợt 0,065144 dB — 0/32 ô kênh vượt
0,12 dB; 0/20 ô bước-pan vượt.**
Top 5 ô kênh (gồm cửa sổ đầu): d −0,5 R −0,065144; d −0,5 L −0,059039; b +0,5 R
−0,038047; b +0,5 L +0,036816; a +0,0 R +0,033447. Top 5 ô kênh NGOÀI cửa sổ
đầu: giống hệt (cửa sổ đầu vid max chỉ 0,014486 dB — xem §3.4).
- Vid NGOÀI cửa sổ đầu êm hơn đợt 229 (max 0,085 → 0,065 dB) dù lần d là pass
  chậm nhất đợt (vid lần d 0,61× — xem §4): tương quan giữa đồng hồ chậm và độ
  lớn sai số VẪN không ổn định qua các đợt (229 lần a chậm nhất và vid kém êm
  nhất; 230 lần d chậm nhất nhưng vid vẫn êm hơn 229) — không đủ căn cứ kết luận
  nhân quả; số đo vẫn hợp lệ (RMS lấy trên cửa sổ steady-state; mọi ô ngoài cửa
  sổ đầu vẫn trong giới hạn với biên 0,055 dB). Lệch vid so với lý thuyết (ngoài
  cửa sổ đầu): −0,110..+0,007 dB (lớn nhất lần d pan −0,5 R −0,110) — cùng họ
  nhiễu, không phải lệch hệ thống (dấu đổi chiều qua các lần và các ô; lần d
  lệch lý thuyết lớn nhất đi cùng đồng hồ chậm nhất).
- Lưu ý về ct (vị trí media): lần a vid ct cuối cửa sổ pan +1 là 4,98 s; các lần
  b/c/d là 4,01/4,99/3,06 s (xem F-227-P2-2). F-218-P2-1 vẫn sửa đúng
  (media vid 8 s không chạm cuối — ct-max mọi lần đều < 8,0 s).

### 3.3. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav 8 s, 7,3 s)

- **Lần a (436 mẫu) / b chạy lại (392 mẫu) / c (438 mẫu) / d (288 mẫu): Dropout THỰC: 0**
  cả bốn lần (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound; first sound
  wall 63 / 22 / 40 / 114 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0; số thô
  (đếm cả cửa sổ đầu) cho 0/0/0/1 — lần d CÓ 1 cửa sổ im lặng trước first sound
  (tải — cùng họ với 229a/b; first sound lần d 114 ms là chậm nhất trong 4 lần,
  phù hợp tải lúc pass d — xem §4).
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả bốn lần:
  lần a: −1 → +30,02 dB; −0,5 → +7,52 dB; 0 → −0,02 dB; +0,5 → −7,64 dB;
  +1 → −27,72 dB. Lần b: −1 → +30,20 dB; −0,5 → +7,46 dB; 0 → +0,06 dB;
  +0,5 → −7,65 dB; +1 → −27,94 dB. Lần c: −1 → +30,36 dB; −0,5 → +7,60 dB;
  0 → +0,02 dB; +0,5 → −7,61 dB; +1 → −28,54 dB. Lần d: −1 → +27,99 dB;
  −0,5 → +7,60 dB; 0 → −0,01 dB; +0,5 → −7,55 dB; +1 → −23,55 dB.
  Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±24–31 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214–230. Lần d bin pan ±1 ít
  mẫu hơn (52/5 mẫu) do đồng hồ chậm — vẫn đơn điệu.)

### 3.4. Cửa sổ đầu + F-220-P2-2 (4/4 PASS SẠCH — RAMP KHÔNG TÁI DIỄN)

**Cửa sổ đầu (pan −1) — CHÍNH XÁC 6 chữ số:**

| ô cửa sổ đầu | lần a | lần b* | lần c | lần d | 227a (lạnh, đối chứng) | 227w (ấm, thí nghiệm) |
|---|---|---|---|---|---|---|
| tone wav −1 L | +0,020336 (sạch) | +0,018696 (sạch) | +0,020297 (sạch) | +0,017451 (sạch) | +0,019540 | +0,018173 |
| tone mp3 −1 L | +0,018250 (sạch) | +0,020666 (sạch) | +0,021636 (sạch) | +0,022120 (sạch) | +0,022055 | +0,020467 |
| vid −1 L | **−0,009066 (sạch)** | **+0,014486 (sạch)** | **−0,014166 (sạch)** | **−0,001563 (sạch)** | **−0,211298 (LỆCH LỚN)** | **−0,017829 (sạch)** |

\* lần b = lần CHẠY LẠI (sau F-230-P2-1).

- **F-220-P2-2 — Ramp cửa sổ đầu KHÔNG tái diễn ở đợt này.** 4/4 pass ấm sạch
  (vid −0,009/+0,014/−0,014/−0,002 dB; max 0,014486 dB — xa giới hạn vid 0,12 dB).
  **Bằng chứng cộng dồn:** 12/13 pass ấm liên tiếp có cửa sổ đầu vid sạch
  (−0,018/−0,011/−0,005/+0,029/+0,012/−0,011/−0,019/−0,013/−0,009/+0,014/−0,014/−0,002 dB);
  1/13 vượt giới hạn vid 0,12 dB (229a −0,203458 dB); 0/13 vượt cả ngưỡng tone
  0,049 dB. **Đề xuất của P2 cho parent (quyết ở §14.2-229, CHƯA CÓ lúc mở đợt):
  bằng chứng đợt này ỦNG HỘ KHÔNG mở lại F-220-P2-2 + KHÔNG khôi phục loại trừ
  F-217-P2-1 — tức GIỮ phương pháp (ii)** (ramp 229a là 1/13, không phải mẫu hệ
  thống; warm-up vẫn bảo vệ được cả pass chậm nhất đợt này — pass d 0,54× mà cửa
  sổ đầu vid chỉ −0,001563 dB). P2 KHÔNG tự đổi phương pháp giữa đợt — verdict
  đợt này tính CẢ cửa sổ đầu theo (j)-228, và kết quả ĐẠT cả hai cách tính.
- **Lần b GỐC chồng lấn DECODE (KHÔNG tính vào verdict — xem F-230-P2-1 §7):**
  cửa sổ đầu wav +0,018663 / mp3 +0,021490 / vid +0,026756 dB — SẠCH; tone max
  0,049243 dB (mp3 pan −0,5 R +0,049243 — VƯỢT 0,049 dB đúng 0,000243 dB);
  vid max 0,049283 dB — 0 ô vượt. Đồng hồ lần chồng lấn: 0,70–0,75× mọi case.
  Việc lần chồng lấn VƯỢT tone (dù cửa sổ đầu sạch) trong khi lần chạy lại
  cùng pass chỉ 0,045769 dB cho thấy tải đồng thời ĐẨY max tone qua ngưỡng —
  đó là lý do P2 chạy lại thay vì giữ số chồng lấn.
- **Cơ chế ramp (đối chứng):** hồ sơ leo mức 12 mẫu đầu case vid lần a đợt 230:
  2 mẫu đầu câm (t=0,02 s, ct=0,00) → −53,12 → −41,74 → −40,80 → −34,72 →
  −32,67 → −30,95 → −30,11 → −29,02 → −28,46 (t=0,17 s, ct=0,15 s) → −28,31
  (t=0,18 s, ct=0,16 s) — leo NHANH, kết thúc trước cửa sổ đo [0,4, 1,0] s;
  đối chứng 227a lạnh: 2 mẫu đầu câm tới t=0,19 s, còn ở −28,47 dB ở t=0,41 s
  (ct=0,15 s — đuôi leo lọt cửa sổ đo). Warm-up dời đợt leo về trước cửa sổ đo
  ở 12/13 pass ấm liên tiếp.

### 3.5. Đề xuất (ii) — PHƯƠNG PHÁP CHÍNH từ 229 (quyết (j)-228) + hệ quả đợt này

**Số liệu (tính bằng max230.py, cùng phương pháp, 6 chữ số):**

| chỉ số | NGOÀI cửa sổ đầu (cách tính cũ) | GỒM cửa sổ đầu ((ii) — phương pháp 230) | chênh |
|---|---|---|---|
| tone max toàn đợt | 0,048562 dB (a, mp3 −0,5 R) | 0,048562 dB (a, mp3 −0,5 R) | 0 |
| tone ô vượt 0,049 dB | 0/56 | 0/64 | 0 |
| vid max toàn đợt | 0,065144 dB (d, −0,5 R) | **0,065144 dB (d, −0,5 R)** | 0 |
| vid ô vượt 0,12 dB | 0/28 kênh; 0/16 bước-pan | **0/32 kênh; 0/20 bước-pan** | 0 |

- **Hệ quả trực tiếp:** dưới (ii), vid đợt 230 ĐẠT (0/32 ô kênh vượt); dưới cách
  tính cũ, vid cũng ĐẠT (0/28, max 0,065144 dB). Tone ĐẠT cả hai cách tính.
  **Verdict P2 đợt này đứng trên (ii) — ĐẠT (xem đầu file).** Khác 229: đợt này
  hai cách tính CHO CÙNG verdict — ramp không tái diễn nên (ii) không làm đổi
  verdict; đây chính là bằng chứng (ii) an toàn khi warm-up giữ được cửa sổ đầu.

### 3.6. Render đối chiếu (render.js thật, đo bằng measure213.py) — 6/6 OK (#178)

- r230-pm1 (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r230-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-229 từng số (≤ 0,01 dB mọi case chung)** (6 spec — render không đổi
  từ đợt 213; render.js md5 `2664d822`, xem §5). Bỏ 10 spec mono (dừng theo dõi mono).
- **Đối chiếu chéo P3/P4-230: KHÔNG CÓ** — lúc 03:06:10Z, P3/P4-230 chưa nộp LIMITS
  (chỉ có thư mục `hidden_files/round230-p3` + `round230-p4`); P2 không dùng file
  đang làm dở của luồng khác làm nguồn. T10 đối chiếu khi đủ cờ.

### 3.7. UI hồi quy (pan230a/b chạy lại/c/d, Chromium thật, vite preview 5193) — PASS 5/5 ×4 lần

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
  - tone steps (6,0 s wall): a 5,70/5,20 s (0,95/0,87×); b chạy lại 5,97/5,90 s
    (1,00/0,98×); c 5,96/6,02 s (0,99/1,00×); d 5,84/3,22 s (0,97/0,54×).
  - sweep (7,3 s wall): a 7,18 s (0,98×); b chạy lại 6,49 s (0,89×); c 7,31 s
    (1,00×); d 4,06 s (0,56×).
  - vid (5,0 s wall): a 4,98 s (1,00×); b chạy lại 4,01 s (0,80×); c 4,99 s
    (1,00×); d 3,06 s (0,61×).
  - **Toàn đợt: 0,54–1,00×** (229: 0,50–1,00×; 228: 0,55–0,99×; 227 chuẩn:
    0,53–0,85×). Pass d chậm NHẤT đợt này ở 3/4 case (0,54–0,61×) dù đã warm-up
    và dù gate sạch + KHÔNG cờ nào hiện trong lúc pass d chạy (watcher log trống,
    gate trước/sau sạch) — tải nền không xác định được luồng nào. Khung rAF tương
    quan chặt với ct-max: a 350/323/436/301 khung; b chạy lại 360/357/392/243;
    c 360/360/438/301; d 354/226/288/208 — lần nào ít khung thì ct-max thấp. Trong
    mỗi hold, ct tăng đơn điệu, không pause — media chạy đều chậm, không phải dừng hẳn.
  - **Kết luận TRUNG THỰC:** warm-up khắc phục được phần chậm do cold-start, nhưng
    KHÔNG bảo vệ khỏi tải đồng thời trong lúc đo — pass d là bằng chứng mới: chậm
    mà không có cờ DECODE/W1 nào. **Đồng hồ chậm là hệ quả của tải hệ thống, không
    chỉ cold-start — cùng kết luận đợt 228/229.** Số đo vẫn HỢP LỆ (RMS lấy trên
    cửa sổ steady-state ở mỗi hold; tone 0/56 ô vượt; vid max 0,065 dB, biên
    0,055 dB). **KHÔNG chạy lại pass d** (mọi ô trong giới hạn; chạy lại chỉ vì
    đồng hồ chậm mà số vẫn đạt thì không cần — tiền lệ 229: pass a chậm 0,50× vẫn
    giữ số). Hành động sang 231: tiếp tục theo dõi; đề xuất điều phối tách pha nặng
    P2/P3 (nợ cũ từ 227) — pass d là bằng chứng tách pha vẫn cần dù đã warm-up.
- **Kỷ luật gate — BÀI HỌC BẮT BUỘC F-227-P2-1: ÁP DỤNG ĐẦY ĐỦ, CÓ BẰNG CHỨNG
  HIỆU QUẢ.** Mọi lệnh exec nối gate + chạy nặng đợt này đều dùng `&&`
  (gate fail thì dừng toàn bộ lệnh); đồng thời kiểm gate BẰNG LƯỢT EXEC RIÊNG
  trước mỗi lần chạy nặng (11 nhóm gate — xem §7). **Gate sau pan-b BÁO ĐỎ
  02:49:28Z (DECODE-MEASURING hiện) đã chặn mọi việc tiếp theo: P2 DỪNG, chờ
  read-only tới khi cờ gỡ (poll 02:49:36Z–02:57:41Z), double-gate sạch rồi mới
  chạy lại pan-b** — đúng hành vi mà F-227-P2-1 yêu cầu. **BÀI HỌC MỚI ĐỢT NÀY
  (F-230-P2-1 — xem §7):** cờ có thể mở GIỮA lúc chạy nặng dù gate sạch trước khi
  chạy (DECODE mở 02:48:52Z, 18 giây sau gate sạch 02:48:34Z) — watcher 2 s/lần
  là lưới an toàn duy nhất bắt được chồng lấn; biện pháp của P2: giữ watcher cho
  MỌI lần chạy nặng (không bỏ watcher ở analyze/max/warmup thì không sao vì đó
  là việc nhẹ sau khi cờ gỡ, nhưng mọi lần chạy Chromium/vite đều phải có
  watcher) + chạy lại lần chồng lấn sau khi cờ gỡ thay vì giữ số (đúng điều P2
  đã làm — lần b chạy lại sạch hoàn toàn).
- **F-220-P2-2 — RAMP KHÔNG TÁI DIỄN Ở ĐỢT NÀY (xem §3.4):** 12/13 pass ấm liên
  tiếp sạch; bằng chứng đợt này ủng hộ GIỮ (ii) — parent quyết ở §14.2-229.

## §5. Baseline + test (không đổi code nên chỉ hồi quy)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, chạy từ gốc repo theo đúng hướng dẫn trong file;
  ~03:03:01–03:03:24Z, boot #178; chạy 2 lần — lần 2 để lấy đủ số nhóm assert).
- `tsc --noEmit` (apps/web): **0 lỗi** (03:03:46–03:04:29Z, ~43 s, boot #178).
- `vite build` (apps/web): **PASS, built in 11,88 s** (~03:04:52–03:05:06Z, boot #178)
  — dist byte-identical với bản trước build (cùng tên file + cùng md5 đầy đủ).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:640 `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`);
  tally 42 (giữ nguyên như 229 — không đo lại vì không sửa code).
- Code đo (md5 khớp đợt 213–229 từng file — kiểm 03:05:xxZ (#178)):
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
  file trên khớp đợt 213–229 + mọi lần ghi của tôi đều ở hidden_files/round230-p2
  và docs/PHASE9_ROUND230_P2_LIMITS.md.

## §6. Giới hạn / nợ sang P2-231

1. **Giới hạn stereo đứng 0,049 dB:** max đợt này 0,048562 dB — **0/56 ô vượt —
   CHUỖI 0/56 KHÔI PHỤC (0 → 1).** Ô wav/mp3 pan −0,5 L/R vẫn là max 4/4 lần
   (0,044–0,049 dB đợt này; 21 lần 218–230: 0,041–0,052 dB) — dao động ngẫu nhiên
   quanh ~0,046 dB, không lệch hệ thống. Giới hạn 0,049 dB đang NGANG mức nhiễu
   analyser; nếu parent muốn biên an toàn thì nới lên ≤0,06 dB (đề xuất cũ
   F-218-P2-2) hoặc giữ nguyên và tiếp tục chấp nhận ô đơn là nhiễu. P2 không tự
   quyết. (Lưu ý: lần b gốc chồng lấn đã vượt 0,049243 dB — xem §7 — cho thấy
   tải đồng thời CÓ THỂ đẩy max qua ngưỡng; giữ giới hạn 0,049 dB đồng nghĩa chấp
   nhận rủi ro ô đơn vượt do tải.)
2. **Media tone 8 s (F-221-P2-1):** đã sửa xong — dùng tiếp tone-stereo-8s.wav/mp3
   cho các đợt sau (đo steps 6,0 s / sweep 7,3 s < 8,0 s, còn biên ≥0,7 s). Không
   cần làm lại trừ khi thời gian đo tone thay đổi.
3. **Media vid 8 s (F-219-P2-1):** đã sửa xong — dùng tiếp vid-audio-8s.mp4 cho
   các đợt sau (đo 5,0 s < 8,0 s, còn biên 3,0 s). Không cần làm lại trừ khi
   thời gian đo vid thay đổi.
4. **Cửa sổ đầu vid có ramp (F-220-P2-2): KHÔNG TÁI DIỄN ở 230** — bằng chứng đợt
   này ủng hộ GIỮ (ii) + KHÔNG mở lại (§3.4) — parent quyết ở §14.2-229.
   12/13 pass ấm liên tiếp sạch; 1/13 vượt giới hạn vid 0,12 dB (229a).
5. **Đồng hồ media chạy chậm (F-227-P2-2): GIỮ MỞ** (xem §4): pass d vẫn
   0,54–0,61× ở 3 case dù gate sạch + không cờ — tải nền không xác định được
   luồng. Toàn đợt 0,54–1,00×. Theo dõi ở 231; nếu vid max (ngoài cửa sổ đầu)
   tiến sát 0,12 dB hoặc tone vượt 0,049 dB quá mức chấp nhận ô đơn thì cân nhắc
   chạy lại vào khung giờ P3 không chạy nặng; đề xuất điều phối tách pha nặng
   P2/P3 (vẫn cần dù đã warm-up).
6. **Cờ DECODE mở giữa lúc chạy nặng:** đợt này P2 CÓ 1 lần chồng lấn — xem
   **F-230-P2-1 (§7)**: DECODE mở giữa pan-b; lần chạy lại sau khi cờ gỡ SẠCH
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
    (@playwright/test không được cài — như đợt 213–229);
    selector đã xác minh live bằng playwright-core thay thế (đợt 213; đợt này chỉ
    hồi quy UI tối thiểu 5/5 ×4).
13. Quy tắc tính cửa sổ đầu vào max ((ii), quyết (j)-228) áp dụng đợt này; đề xuất
    GIỮ (ii) sang 231 (§3.4) + max luôn kiểm chính xác 6 chữ số thập
    phân, không chỉ số làm tròn (F-219-P2-2) + quy ước đếm ô ghi rõ ở §2.
14. Biện pháp ghi LIMITS: chia thành NHIỀU lần ghi nhỏ (<10 KB/lần) đợt này (4 lần
    ghi: 8.313 B + 13.685 B + 5.847 B + 5.474 B + lần này) + kiểm gate ngay sau mỗi
    lần ghi — 0 cờ mở giữa lúc ghi đợt này (khác 229: 3 lần). Giữ biện pháp này.

## §7. W1 + giới hạn tự kiểm

- **W1: 0 SỰ CỐ — 0 vi phạm trong lúc đo.** P2 kiểm 4 đường marker
  (`repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE` +
  `hidden_files/round230-t4/W1-ACTIVE` + cờ DECODE-MEASURING) ở đầu MỌI lệnh nặng
  (gate230.sh, trong cùng lệnh), theo quy tắc đứng (p2)-218 + bài học F-218-P1-1 +
  F-216-P2-1 (kiểm gate riêng/trước) + kỷ luật DECODE mới (g)-223/(e)-224/(e)-225
  (vắng 2 lần kiểm liên tiếp mới chạy/ghi) + luật W1 siết (g)-225 (watcher ghi log
  ra /tmp, chỉ copy vào hidden_files sau gate sạch) + **luật W1/DECODE hợp nhất
  (k)-226 (gate 2 lần + waiter gắn cổng + kill theo process group + SIẾT)** +
  bài học F-222-P2-2 (KHÔNG sửa LIMITS trong cửa W1) +
  **bài học bắt buộc F-227-P2-1 (`;` → `&&` + kiểm gate bằng lượt exec riêng)** +
  biện pháp F-229-P2-1/2/3 (chia LIMITS thành nhiều lần ghi nhỏ + kiểm gate ngay
  sau mỗi lần ghi — áp dụng đầy đủ đợt này: 5 lần ghi, gate sạch ngay sau cả 5).
  Lưu ý: P2 kiểm 4 đường theo brief (DECODE + 3 W1); watch-flag230.sh kiểm 9 đường
  (thêm round225/226/227/228/229-t4) — tập kiểm của watcher là siêu tập, an toàn hơn.
- **Một cửa cờ trong lúc tôi làm việc (DECODE #1 — xem F-230-P2-1 dưới đây):**
  - **Cửa DECODE #1: MỞ 02:48:52.968Z (mtime marker) → GỠ trước 02:57:41Z** (≤8 phút
    49 giây). Gate trước pan-b sạch 02:48:19Z + 02:48:34Z (double-gate); cờ mở 18
    giây sau gate thứ 2, GIỮA lúc pan-b chạy (watcher ghi FLAG-HIEN 02:48:54Z–
    02:49:27Z, 17 dòng — xem dưới). Gate ngay sau pan-b 02:49:28Z BÁO ĐỎ và chặn
    mọi việc tiếp theo. Poll read-only 02:49:36Z/02:50:58Z/02:52:33Z/02:54:35Z
    (còn mở), 02:57:41Z (đã gỡ). **KHÔNG có lần chạy nặng hay lần ghi nào của P2
    BẮT ĐẦU trong cửa** — chỉ có lần pan-b đã bắt đầu sạch trước đó (xem F-230-P2-1);
    lần chạy lại pan-b bắt đầu 02:58:09Z sau double-gate sạch (#4a 02:57:48Z riêng +
    02:57:54Z/02:58:09Z trong lệnh). Chủ cờ chưa xác minh (marker không ghi chủ;
    thư mục round230-p3 tồn tại — P2 chỉ ghi nhận khả năng, KHÔNG kết luận chủ cờ;
    parent/T10 xác định chủ cờ nếu cần).
  - Trong lúc chờ cờ gỡ, P2 chỉ chạy lệnh đọc-only (sleep/poll/stat/md5sum).
    Lần kiểm nguồn 02:43:17Z (lúc mở) + 03:06:1xZ (trước khi viết LIMITS) đều rơi
    vào sau khi các cờ gỡ (chỉ có 1 cửa DECODE đợt này).
- Các lần kiểm (giờ Z, đều lượt exec riêng hoặc đầu lệnh nặng):
  #1a 02:44:57 (mở đợt — kiểm boot #178 + 2 nguồn + 4 marker; nhóm này đứng ngay
  trước lần copy script),
  #1b 02:46:23 + #1c 02:46:27 + #1d 02:46:42 (chạy render),
  #2a 02:47:03 + #2b 02:47:06 + #2c 02:47:21 (chạy pan230a),
  #3a 02:48:17 + #3b 02:48:19 + #3c 02:48:34 (chạy pan230b lần đầu — CHỒNG LẤN,
  xem F-230-P2-1),
  **gate sau pan-b 02:49:28 GATE ĐỎ — DECODE hiện (xem F-230-P2-1)**,
  #4a 02:57:48 (riêng, sau khi cờ gỡ — trước khi đổi tên file chồng lấn),
  #4b 02:57:54 + #4c 02:58:09 (chạy lại pan230b),
  #5a 02:59:13 + #5b 02:59:15 + #5c 02:59:30 (chạy pan230c),
  #6a 03:00:19 + #6b 03:00:23 + #6c 03:00:38 (chạy pan230d),
  #7a 03:01:33 + #7b 03:01:36 + #7c 03:01:51 (chạy analyze),
  #8a 03:01:53 + #8b 03:02:08 + #8c 03:02:09 (chạy max),
  #9a 03:02:21 + #9b 03:02:36 + #9c 03:02:36 (chạy warmup),
  #10a 03:02:58 + #10b 03:03:01 + #10c 03:03:16 (chạy unit test lần 1),
  #10d 03:03:23 + gate sau unit lần 2 03:03:24 (chạy unit test lần 2 — lấy số nhóm),
  #11a 03:03:39 + #11b 03:03:46 + #11c 03:04:01 (chạy tsc),
  #12a 03:04:33 + #12b 03:04:37 + #12c 03:04:52 (chạy vite build),
  #13a 03:05:17 (trước khi thu thập md5 — kiểm boot #178 + 4 marker, sạch),
  #14a 03:06:36 (trước khi viết LIMITS lần đầu — kiểm boot #178 +
  aggregate-229 `c2adba96` + GAP `529fe9e2` (§158 mới) + 4 marker, sạch),
  #14b 03:07:34 (ngay sau khi ghi chunk 1 — sạch; file mtime 03:07:30Z ngoài mọi cửa),
  #14c 03:08:34 (ngay sau khi ghi chunk 2 — sạch; file mtime 03:08:28Z ngoài mọi cửa),
  #14d 03:09:09 (ngay sau khi ghi chunk 3a — sạch; file mtime 03:09:05Z ngoài mọi cửa),
  #14e 03:09:37 (ngay sau khi ghi chunk 3b — sạch; file mtime 03:09:34Z ngoài mọi cửa),
  #14f 03:10:09 (ngay sau khi ghi chunk 4a — sạch; file mtime 03:10:04Z ngoài mọi cửa),
  #14g — kiểm gate ngay sau khi ghi chunk cuối (lượt exec riêng sau lệnh ghi; giờ +
  kết quả xem báo cáo cuối của P2-230 gửi parent).
  *Ngoài các cặp gate trên, mỗi lần chạy nặng còn có 1 lần kiểm gate ngay sau khi chạy
  xong (render 02:46:57Z, pan-a 02:48:12Z, pan-b 02:49:28Z ĐỎ, pan-b chạy lại
  02:59:03Z, pan-c 03:00:14Z, pan-d 03:01:25Z, analyze 03:01:51Z, max 03:02:09Z,
  warmup 03:02:36Z, unit 03:03:17Z/03:03:24Z, tsc 03:04:29Z, vite 03:05:06Z —
  đều sạch trừ lần pan-b bị chồng lấn).*
- Các lần poll chỉ-đọc trong lúc chờ cờ DECODE #1 gỡ: 02:49:36Z (còn mở),
  02:50:58Z (còn mở), 02:52:33Z (còn mở), 02:54:35Z (còn mở), 02:57:41Z (đã gỡ).
- Chạy nặng trong đợt (đều ngoài mọi cửa W1/DECODE quan sát được, trừ pan-b lần đầu
  — xem F-230-P2-1): render.js 6 lượt (~15 s), vite preview 5 phiên
  (5193) + media server (5194) + Chromium headless 5 phiên (~66 s + ~69 s +
  ~68 s + ~59 s + ~62 s), vite build 1 lần (11,88 s), tsc 1 lần (~43 s), unit test
  2 lần (~16 s + ~1 s).
- **F-230-P2-1 — P2 TỰ BÁO: DECODE MỞ GIỮA LÚC CHẠY PAN-B (MỚI).** Dòng thời
  gian (giờ Z, đều có bằng chứng file): gate #3b sạch 02:48:19Z + gate #3c sạch
  02:48:34Z (kiểm boot #178 + 4 marker); P2 bắt đầu chạy pan-b ngay sau đó;
  marker DECODE-MEASURING xuất hiện (mtime) lúc **02:48:52.968Z** — GIỮA lúc
  chạy (18 giây sau gate sạch); watcher ghi FLAG-HIEN 17 lần 02:48:54.852Z–
  02:49:27.154Z; file `pan230b-results.json` mtime **02:49:28.084Z — NẰM TRONG
  cửa DECODE #1** (cửa gỡ trước 02:57:41Z). P2 phát hiện ở gate sau pan-b
  02:49:28Z (BÁO ĐỎ — DECODE hiện) và DỪNG MỌI lần chạy/ghi, chờ read-only tới
  khi cửa gỡ (poll 02:49:36Z–02:54:35Z còn mở; 02:57:41Z đã gỡ), double-gate sạch
  (#4a 02:57:48Z riêng + #4b/#4c) rồi **CHẠY LẠI PAN-B (lần b2, 02:58–02:59Z —
  PASS 5/5, gate sạch trước/sau, watcher log trống)** và đổi tên file chồng lấn
  thành `pan230b-overlap-results.json` (giữ làm bằng chứng, md5 `b24b7e42…`,
  186.974 B — xem §8). **Phân tích mẫu:** giống F-229-T8-2 (lần chạy bắt đầu
  sạch, cờ mở giữa lúc chạy) — KHÁC F-227-P2-1 và F-228-P1-2 (gate BÁO ĐỎ trước
  khi chạy mà vẫn chạy). **Ảnh hưởng đo được:** lần chồng lấn tone max
  0,049243 dB — VƯỢT 0,049 dB đúng 0,000243 dB (mp3 pan −0,5 R; đồng hồ
  0,70–0,75× mọi case; first sound sweep 108 ms) — trong khi lần chạy lại sạch
  chỉ 0,045769 dB; vid chồng lấn max 0,049283 dB — 0 ô vượt; cửa sổ đầu chồng
  lấn SẠCH cả 3 ô (wav +0,018663 / mp3 +0,021490 / vid +0,026756 dB). **P2 KHÔNG
  tự phán mức độ** — parent/T10 phán: (i) lần pan-b chồng lấn (bắt đầu khi gate
  sạch, cờ mở giữa lúc chạy, file mtime trong cửa) có tính là vi phạm DECODE
  không; (ii) lần chạy lại sau khi cửa gỡ (double-gate sạch, watcher trống) có
  được chấp nhận làm số chính thức không (P2 cho rằng CÓ — cùng script, cùng
  media, cùng phương pháp; số chồng lấn đã loại khỏi verdict); (iii) chuỗi
  DECODE riêng (9 sau đợt 228 theo (h)-228; 229 chờ parent phán — xem §12-229
  (b)) có bị ảnh hưởng không. Chủ cờ DECODE #1 chưa xác minh (marker không ghi chủ).
  **Biện pháp ngăn tái diễn:** xem §4 — watcher cho MỌI lần chạy nặng + chạy lại
  lần chồng lấn sau khi cờ gỡ thay vì giữ số.
- File evidence/log trong cửa DECODE #1: **2 file** — `pan230b-results.json` bản
  gốc (mtime 02:49:28Z, trong cửa — nay là `pan230b-overlap-results.json`, giữ
  làm bằng chứng, KHÔNG tính vào verdict) + flagwatch log
  `/tmp/round230-p2/flagwatch-pan-b.log` (17 dòng FLAG-HIEN — log của watcher,
  ghi ra /tmp theo đúng luật (g)-225; đã copy vào `hidden_files/round230-p2/`
  sau khi gate sạch — xem §8). Ngoài 2 file này, 0 file P2 nào có mtime trong
  cửa (xác minh bằng `find round230-p2 -newermt "2026-12-04 02:48:52Z" !
  -newermt "2026-12-04 02:57:41Z"` — chỉ trả về file chồng lấn; find tương tự trên
  `/tmp/round230-p2/` chỉ trả về flagwatch-pan-b.log — tổng đúng 2 file; file LIMITS này
  bắt đầu ghi 03:07:30Z, sau khi cửa gỡ từ lâu).
- **Ghi chú /tmp (bằng chứng watcher):** thư mục `/tmp/round230-p2/` do P2 tạo lúc
  mở đợt (02:45Z) CÒN TỒN TẠI lúc kiểm sau (khác 229 — không có reboot đợt này):
  flagwatch log render/pan-a/pan-b2/pan-c/pan-d KHÔNG TỒN TẠI (không có cờ nào
  trong lúc chạy — đúng luật (g)-225: log chỉ tồn tại khi cờ đã hiện);
  flagwatch-pan-b.log TỒN TẠI với 17 dòng FLAG-HIEN (đã copy vào hidden_files);
  unit230.txt/tsc230.txt/vite230.txt/dist-before230.txt/dist-after230.txt là
  log việc nhẹ, không phải flagwatch (ghi ra /tmp rồi đối chiếu, không copy vào
  hidden_files — chỉ số đã ghi vào LIMITS này).

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (e)-222 / F-212-P2-1).
- File repo thêm: `docs/PHASE9_ROUND230_P2_LIMITS.md` (file này — viết thành 5 lần
  ghi nhỏ, gate sạch ngay sau cả 5 lần; mtime cuối xem báo cáo cuối của P2-230).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round230-p2.txt`
  (NUL-delimited, **2 entry**: `docs/PHASE9_ROUND230_P2_LIMITS.md` +
  `docs/PHASE9_ROUND230_P2_LIMITS.md.done` — theo tiền lệ T7/T56/P2 đợt 213–229
  cho luồng chỉ viết LIMITS; đợt này ghi CẢ .done của chính mình vào paths theo
  brief). Stage chạy md5sum TRÊN ĐƯỜNG repo-1 sau khi copy + ghi mtime bản repo-1
  vào LIMITS (bài học (i)-229 — xem báo cáo cuối của P2-230 gửi parent).
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round230-p2/`
  (pan230.mjs, render230.mjs, analyze230.py, max230.py, warmup230.py, gate230.sh,
  watch-flag230.sh, run-heavy230.sh — xem §2):
  `pan230a-results.json` (245.889 B, 02:48:12Z, md5 `09870b0c…`),
  `pan230b-results.json` (236.143 B, 02:59:03Z — LẦN CHẠY LẠI, md5 `f7a7f74c…`),
  `pan230b-overlap-results.json` (186.974 B, 02:49:28Z — LẦN CHỒNG LẤN DECODE,
  md5 `b24b7e42…`, KHÔNG tính vào verdict),
  `pan230c-results.json` (254.597 B, 03:00:14Z, md5 `acad93a9…`),
  `pan230d-results.json` (188.163 B, 03:01:25Z, md5 `0f42661d…`),
  `render230-results.json` (8.334 B, 6 spec, 6/6 OK, 02:46:57Z, md5 `882a8f4e…`),
  `analyze230-results.txt` (18.025 B, đủ 4 lần + TÓM TẮT, 03:01:51Z),
  `max230-results.txt` (3.875 B, max chính xác 6 chữ số + đếm ô vượt + đếm GỒM cửa
  sổ đầu, 03:02:09Z),
  `warmup230-results.txt` (5.050 B, so sánh 4 pass ấm chuẩn vs 227a/227w + đồng hồ
  media từng pass, 03:02:36Z),
  `flagwatch-pan-b.log` (17 dòng FLAG-HIEN 02:48:54–02:49:27Z — bằng chứng F-230-P2-1),
  `r230-*.spec.json` (6 file, 02:46:57Z),
  `media/` (7 file: tone-stereo.wav `6b14a452`, tone-stereo-214.mp3 `de65b3bc`,
  vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa` — 4 file byte-identical với 229;
  vid-audio-8s.mp4 `7a880825` — 8,000 s, 204.136 B, byte-identical với 229;
  tone-stereo-8s.wav `71809604` — 8,000 s, 1.536.044 B, byte-identical với 229;
  tone-stereo-8s.mp3 `b9b63282` — 8,000 s, 68.181 B, byte-identical với 229),
  script đo trong thư mục evidence (xem §2).
- Stage (bài học (i)-229): md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi tạo .done + paths — `docs/PHASE9_ROUND230_P2_LIMITS.md` bản repo-1: 51.750 B, mtime 03:11:49.402Z, md5 `10e5e4312e75372d59b58b584da65104` (TRƯỚC khi thêm đúng dòng stage này; md5 cuối sau khi thêm dòng này xem báo cáo cuối của P2-230 gửi parent). .done 0 B (md5 `d41d8cd98f00b204e9800998ecf8427e`).
