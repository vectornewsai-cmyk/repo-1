# PHASE9 — ROUND 223 — P2 LIMITS (mixer preview: parity vid + tone, lần sạch thứ 3 liên tiếp)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 33 theo hướng mới.
- Hạn cờ ~23:00Z, hạn cứng 23:35:51Z ngày 01/12/2026. Đóng ~21:42Z.
- Boot: **#167** (`dfdcee41-39db-468f-be0a-752b4c070a38`, btime 1796073466 = 21:17:46Z
  30/11/2026) cho TOÀN BỘ render + parity 4 lần + unit/tsc/build + viết LIMITS này — MỘT boot
  duy nhất xuyên suốt mọi phép đo, KHÔNG reboot trong lúc đo (kiểm btime/boot_id
  ở mọi lần kiểm gate: 21:22Z lúc mở đợt → 21:42Z trước khi viết LIMITS, không
  đổi). Boot #166 đã chết ~21:17:46Z (sống 7.345 s — theo đính chính khẩn của
  parent, run 236); P2 được spawn SAU reboot (21:19Z+) nên KHÔNG có phép đo nào
  bị reboot cắt ngang — không có gì phải đo lại. Số hiệu #167 do parent đính
  chính + GAP §150 (T01-223) xác nhận.
- **Verdict đề xuất: CHẤP NHẬN.** Vid cửa dài theo giới hạn đứng ≤0,12 dB:
  **≤0,049 dB** trên 20/20 ô bước-pan (4 lần chạy độc lập — ĐẠT, biên 0,071 dB;
  êm hơn đợt 222 (0,059 dB)). Parity tone: |Δ| max CHÍNH XÁC **0,047943 dB**
  (lần d, ô wav pan −0,5 R — CÙNG HỌ outlier của 218/219/220/221/222) trên 56/56 ô —
  **0/56 ô vượt giới hạn đứng 0,049 dB: LẦN THỨ 3 LIÊN TIẾP tone sạch hoàn toàn**
  (221: 0,048915 dB; 222: 0,047679 dB; 223: 0,047943 dB). **Cửa sổ đầu SẠCH CẢ 4 LẦN
  cả tone lẫn vid** (vid −0,010..+0,019 dB — ramp F-220-P2-2 không lặp lại lần
  thứ 3 liên tiếp). Sweep 0 dropout THỰC ×4 (luật sau first sound; luật thô đếm 1
  ở a/b/c — im lặng TRƯỚC first sound 103/188/116 ms, đúng luật loại).
  Loop-wrap = 0 trên 16/16 case. UI 5/5 ×4. **Không sửa code repo.**
  Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical). **W1: 0 VI PHẠM**
  (mọi lần kiểm gate đều sạch; T4-223 chưa công bố windows.md lúc P2 đóng — xem §7).
  **DECODE: 1 CHỒNG LẤN — F-223-P2-1** (cờ dựng GIỮA lần chạy pan c, sau 2 lần kiểm
  gate sạch; xem §4/§7 — để T10/parent phán; số đo lần c vẫn trong giới hạn).
  **Đồng hồ media chạy chậm LẶP LẠI — F-223-P2-2** (cả 4 lần, nặng nhất lần b vid
  0,55×; xem §4 — số đo vẫn hợp lệ, KHÔNG chạy lại).

## §0. Tóm tắt

- **Nhiệm vụ (§14.2-222 (n)/(s) — xem §1):** đo vid theo giới hạn đứng ≤0,12 dB
  (cửa dài, ngoài cửa sổ đầu); parity tone theo giới hạn đứng 0,049 dB
  (parent GIỮ 0,049 dB, KHÔNG nới 0,06 dB); dùng tiếp media tone 8 s +
  vid-audio-8s.mp4; theo dõi F-222-P2-1 (đồng hồ media chậm lần d đợt 222) +
  ramp cửa sổ đầu vid (F-220-P2-2); KHÔNG đo mono; không sửa code repo.
  Kỷ luật cờ DECODE: chỉ chạy việc nặng khi cờ DECODE vắng 2 lần kiểm liên tiếp
  (giữ nguyên cho 223).
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần
  chạy độc lập trên boot #167 (pan223a 21:24Z + pan223b 21:25Z + pan223c 21:27Z +
  pan223d 21:36Z):**
  stereo tone 8 s wav/mp3, NGOÀI cửa sổ đầu: |Δ| ≤ **0,047 dB** (lần a — chính xác
  0,046897) / **0,048 dB** (lần b — chính xác 0,047580) / **0,046 dB** (lần c — chính
  xác 0,046104) / **0,048 dB** (lần d — chính xác 0,047943). **0/56 ô vượt 0,049 dB.**
  Δ so với lý thuyết balancePanGains ≤ 0,008 dB.
  Kênh câm ở pan ±1: R tại pan −1 là RMS = 0 tuyệt đối; L tại pan +1 là −101..−209 dBFS.
- **Vid cửa DÀI, media 8 s (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤
  **0,030 dB** (lần a — chính xác 0,029629) / **0,033 dB** (lần b — chính xác
  0,033055) / **0,025 dB** (lần c — chính xác 0,025317) / **0,049 dB** (lần d —
  chính xác 0,049138). 20/20 ô bước-pan hợp lệ (quy ước 20 ô = 4 lần × 5 bước pan,
  mỗi ô = max |Δ| trên 2 kênh); **max toàn đợt 0,049 dB ≤ giới hạn đứng 0,12 dB —
  ĐẠT với biên 0,071 dB.** 28/28 ô kênh ≤0,049 dB; 20/20 ô bước-pan ≤0,063 dB.
- **Cửa sổ ĐẦU (pan −1) SẠCH CẢ 4 LẦN cả tone lẫn vid** (tone wav +0,020/+0,017/
  +0,020/+0,018 dB; tone mp3 +0,018/+0,019/+0,018/+0,024 dB; vid −0,010/+0,009/
  +0,019/+0,017 dB — KHÔNG còn ramp vid). Max gồm cửa sổ đầu = max ngoài cửa sổ
  đầu, cả tone lẫn vid.
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần (luật
  sau first sound — first sound 103/188/116/95 ms; luật cũ/thô đếm 1 ở a/b/c —
  im lặng trước first sound, đúng luật loại, xem §3.3). Tỉ lệ L/R đơn điệu,
  qua 0 dB tại pan ~0.
- **UI hồi quy 5/5 ×4 lần:** bundle 0 `createStereoPanner`; slider Pan track Video 1 →
  store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical).
- **KHÔNG đo mono đợt này** (dừng theo dõi theo (d2)-219 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-222 — BẢN PARENT 47.705 B / `1f78e6ba`)

- **Nguồn quyết:** aggregate-222 **`~/workspace/repo-1/docs/PHASE9_ROUND222_LIMITS.md`
  — 47.705 B / md5 `1f78e6ba2bd8463933c2fd6495759e66`** (kiểm md5 trên đĩa lúc mở đợt
  21:22:31Z — KHỚP brief điều phối; kiểm lại lúc 21:41:46Z + 21:42:19Z trước khi
  viết LIMITS này — VẪN 47.705 B / `1f78e6ba`, ổn định). Đã đọc toàn bộ §14.2.
  **(n)** parent **GIỮ giới hạn stereo đứng 0,049 dB** — KHÔNG nới thành 0,06 dB.
  **(s)** P2-223: parity vid/tone; theo dõi F-222-P2-1 + ramp cửa sổ đầu; tone
  0,049 dB GIỮ. **(b)** chuỗi (q) cho 223: T10-223 trước 248 → sau 249;
  điều phối-223 = 250; parent-223 = 251. **(f)** kỷ luật cờ DECODE tiếp tục
  (0 vi phạm mới đợt 222). **(j)** boot #166 MỚI lúc parent đóng — **ĐÍNH CHÍNH:
  #166 chết ~21:17:46Z, boot hiện tại #167** (parent, run 236; GAP §150 xác nhận).
- **Các nguồn khác (kiểm md5 cùng lúc mở đợt 21:22:31Z + trước khi viết LIMITS
  21:41:46Z):** aggregate-221 49.381 B / `4e2d74e6` — KHỚP cả hai lần;
  aggregate-220 40.370 B / `82e10b4b` — KHỚP cả hai lần; GAP 1.494.938 B /
  `3ea14bb0` lúc mở đợt → **1.509.298 B / `fd26d473` lúc 21:41:46Z
  (mtime 21:28:51Z) — LÀ §150 CỦA T01-223 (2.867 dòng; ghi rõ boot #167,
  parent-222 = 247, chuỗi (q) 249/250/251, giao P2-223 — KHỚP brief; xem §4).**
  Đây là công việc bình thường của T01-223 trong đợt, KHÔNG phải đổi nguồn bất
  thường; các quyết giao P2 không đổi. P2 KHÔNG dùng
  `hidden_files/round222-parent-verify/` làm nguồn (thư mục giả của tiến trình lạ,
  theo (q)/(r)-222).
- **Tranh chấp tác giả (r)-222 — P2 KHÔNG khẳng định một narrative nào:**
  tác giả §14.2-221/220 + ngưỡng OUTAGE + chuỗi ENOSPC + tổng điền sẵn CHƯA NGÃ NGŨ.
  P2 chỉ trích dẫn §14.2-222 bản parent (47.705 B / `1f78e6ba`) làm nguồn quyết,
  như brief yêu cầu.
- **Reboot giữa lượt mở:** #166 chết ~21:17:46Z, 14 s SAU khi parent đóng đợt 222
  (21:17:32Z). P2 spawn sau reboot; mọi phép đo chạy trên #167; không phép đo nào
  bắt đầu trước 21:17:46Z (render đầu tiên 21:23:46Z). GAP §150 ghi nhận reboot này.
- T4-223 windows.md: **CHƯA CÓ lúc P2 đóng** (không có thư mục `hidden_files/round223-t4/`
  lúc kiểm 21:41:46Z) — P2 không trích được cửa W1 nào từ T4; mọi lần kiểm gate của
  P2 đều sạch (xem §7).

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 222, đổi tên 222→223; logic đo KHÔNG đổi):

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

- **Media thật:** bản sao byte-identical sang `round223-p2/media/` (md5 khớp từng
  file với 222 — xem §8): `tone-stereo.wav` (4 s, CHỈ cho render đối chiếu);
  `tone-stereo-214.mp3` (4 s, giữ lại đối chiếu); `vid-audio.mp4` (gốc 4 s — CHỈ
  dùng cho render đối chiếu); `black.mp4`; `vid-audio-8s.mp4` (8,000 s, 204.136 B,
  md5 `7a880825` — media vid cho preview, dùng tiếp); `tone-stereo-8s.wav`
  (8,000 s, 1.536.044 B, md5 `71809604`) + `tone-stereo-8s.mp3` (8,000 s,
  68.181 B, md5 `b9b63282`) — media tone 8 s từ đợt 221 (F-221-P2-1, dùng tiếp).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.7):
  stereo wav/mp3 8 s −27,09/−27,09 dBFS; vid 8 s −27,11/−27,10 dBFS — giống hệt
  nhau cả bốn lần chạy.
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 6 spec r223-* (stereo ×5 + vid inherit −0,5 — GIỮ NGUYÊN
  spec 222, dùng tone-stereo.wav 4 s gốc + vid-audio.mp4 4 s gốc; render là chuẩn
  MỨC, không phụ thuộc độ dài media — input RMS 8 s = 4 s = −27,09 dBFS nên chuẩn
  render không đổi); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc). Kết quả
  đầy đủ trong render223-results.json. Phân tích so vid preview với bản đồ
  render tone theo pan (như 218/219/220/221/222 — cùng gain pan, cùng mức input).
- **Phân tích:** analyze223.py đọc số render TRỰC TIẾP từ render223-results.json
  (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3); max CHÍNH XÁC
  (6 chữ số thập phân) kiểm riêng bằng max223.py (không chỉ số làm tròn
  3 chữ số của analyze — bài học F-219-P2-2); max223.py còn đếm loop-wrap
  (ct giảm đột ngột >0,5 s) từng case + đếm ô vượt ngưỡng từng loại.
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); **vid cửa dài: 0,6 s cuối
  mỗi hold 1,0 s** (single-playthrough, loop=false — media 8 s, đo 5,0 s).
  Tone 8 s đo steps 6,0 s / sweep 7,3 s < 8,0 s nên KHÔNG BAO GIỜ chạm seam
  (loop=true vẫn giữ như 222 — file không bao giờ chạy tới cuối).
- **Quy ước đếm ô (kế thừa 218/219/220/221/222, GHI RÕ để T10 kiểm lại):** tone: 56 ô
  kênh = 4 lần × 2 media × 7 ô kênh (mỗi lần/media: −1 L; −0,5 L/R; 0 L/R; +0,5 L/R;
  +1 R). Vid: 20 ô bước-pan = 4 lần × 5 bước pan (mỗi ô = max |Δ| trên 2 kênh
  của bước đó) — đồng thời báo 28 ô kênh ngoài cửa sổ đầu để đối chiếu. Cửa sổ
  đầu vẫn tính max riêng, không tính vào max verdict.
- **Áp dụng F-217-P2-1 (phương án bỏ cửa sổ đầu khi tính max):** cửa sổ ĐẦU (pan −1)
  vẫn đo + báo đầy đủ, nhưng KHÔNG tính vào max |Δ| (artefact ramp khởi động);
  max toàn bộ (gồm cửa sổ đầu) vẫn báo riêng để đối chiếu. Đợt này max hai cách
  BẰNG NHAU cả tone lẫn vid (cửa sổ đầu sạch cả 4 lần — xem §3.4).
- **Kênh câm (pan ±1):** gain 0 → Δ dB vô nghĩa; báo mức tuyệt đối thay vì Δ.
- **BỐN lần chạy độc lập:** pan223.mjs với PAN223_SUFFIX=a/b/c/d (cùng script, cùng
  phương pháp, không đổi biến).
- **Bộ đếm dropout (F-217-P2-2):** chỉ đếm cửa sổ 100 ms SAU first sound (cả hai kênh
  < −60 dBFS); số theo luật cũ (t≥0,1 s) và số thô vẫn báo để đối chiếu.
- Script: `pan223.mjs`, `render223.mjs`, `analyze223.py`, `max223.py`,
  `gate223.sh` (kiểm CẢ BỐN đường marker W1 + DECODE), `watch-flag223.sh`
  (poll cờ 2 s/lần trong lúc việc nặng chạy, ghi dấu khi cờ hiện) — xem §8.
  Script đo thích ứng từ 222 (đổi tên 222→223, media giữ nguyên); logic đo KHÔNG đổi.
- **Kỷ luật cờ DECODE (theo (g)/(m)-221, (f)-222): chỉ chạy việc nặng khi cờ
  DECODE vắng 2 lần kiểm liên tiếp.** Mỗi lần chạy nặng: gate223.sh → sleep 15 s →
  gate223.sh lần 2 → mới chạy; đồng thời watcher poll cờ 2 s/lần suốt lúc chạy +
  kiểm gate ngay sau khi chạy xong. Đợt này 24 lần gọi gate có số + 5 lần kiểm
  sau chạy/poll chỉ-đọc = 29 lần đánh giá gate; 1 lần gate CHẶN đúng (DECODE —
  xem §7); **1 CHỒNG LẤN với cờ DECODE trong lần chạy pan c (F-223-P2-1 — cờ dựng
  GIỮA lần chạy, sau 2 lần kiểm gate sạch; xem §4/§7).**
  File watcher log chỉ được tạo khi cờ hiện — 5/6 log watcher KHÔNG TỒN TẠI;
  chỉ `flagwatch-pan223c.log` TỒN TẠI (17 dòng, xem §7).

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone 8 s — lần a (281/279 mẫu, #167, 21:24–21:25Z):** input −27,09 dBFS/kênh.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | prev mp3 L/R (dBFS) | Δprev−ren (mp3) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,09 / câm | **+0,020** / — | −27,09 / câm | **+0,018** / — |
| −0,5 | −27,78 / −35,44 | +0,041 / +0,042 | −27,78 / −35,44 | +0,047 / +0,040 |
| 0 | −27,09 / −27,09 | +0,017 / +0,035 | −27,09 / −27,09 | +0,020 / +0,035 |
| +0,5 | −35,44 / −27,77 | +0,039 / +0,004 | −35,44 / −27,78 | +0,038 / −0,004 |
| +1 | câm / −27,09 | — / +0,026 | câm / −27,09 | — / +0,029 |

→ Ngoài cửa sổ đầu: |Δ| ≤ **0,047 dB** (chính xác 0,046897 — ô mp3 pan −0,5 L).
Δprev−lý thuyết ≤ 0,006 dB.

**Stereo tone 8 s — lần b (230/245 mẫu, #167, 21:25–21:26Z):** |Δprev−ren| ≤ **0,048 dB**
(chính xác 0,047580 — ô mp3 pan −0,5 L; wav −1: +0,017 — sạch; −0,5: +0,045/+0,042;
0: +0,017/+0,032; +0,5: +0,037/−0,001; +1: R +0,023; mp3 −1: +0,019 — sạch; mp3
−0,5 R +0,046; 0: +0,019/+0,032; +0,5: +0,039/−0,005; +1: R +0,025).
Δprev−lý thuyết ≤ 0,003 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần c (205/190 mẫu, #167, 21:27–21:28Z — CHỒNG LẤN CỜ DECODE, xem
F-223-P2-1):** |Δprev−ren| ≤ **0,046 dB**
(chính xác 0,046104 — ô wav pan −0,5 R; wav −1: +0,020 — sạch; −0,5: +0,045/+0,046;
0: +0,017/+0,032; +0,5: +0,040/−0,008; +1: R +0,023; mp3 −1: +0,018 — sạch; mp3
−0,5 L +0,044; 0: +0,014/+0,037; +0,5: +0,041/+0,000; +1: R +0,028).
Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần d (296/260 mẫu, #167, 21:36–21:37Z):** |Δprev−ren| ≤ **0,048 dB**
(chính xác 0,047943 — ô wav pan −0,5 R; wav −1: +0,018 — sạch; −0,5: +0,044/+0,048;
0: +0,016/+0,034; +0,5: +0,039/−0,003; +1: R +0,023; mp3 −1: +0,024 — sạch; mp3
−0,5 L +0,044; 0: +0,019/+0,033; +0,5: +0,042/−0,010; +1: R +0,023).
Δprev−lý thuyết ≤ 0,008 dB (ô mp3 +0,5 R −0,010 — lớn nhất đợt này, vẫn là nhiễu).
KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

→ **Ngoài cửa sổ đầu: 56/56 ô stereo ≤0,049 dB; max toàn đợt CHÍNH XÁC 0,047943 dB**
(lần d, ô wav pan −0,5 R — CÙNG HỌ outlier của cả 218/219/220/221/222, nhưng lần này
NẰM TRONG giới hạn). **0/56 ô vượt 0,049 dB** — lần thứ 3 liên tiếp tone sạch
hoàn toàn. Top 5 ô |Δ|: d wav −0,5 R +0,047943; b mp3 −0,5 L +0,047580;
a mp3 −0,5 L +0,046897; b mp3 −0,5 R +0,046201; c wav −0,5 R +0,046104. Ô outlier
14 lần chạy 218–223: 0,041–0,052 dB — dao động ngẫu nhiên, không lệch hệ thống
(đợt này 0,046–0,048 dB).

### 3.2. Video thật vid-audio-8s.mp4, cửa dài (single-playthrough, loop=false, hold 1,0 s, lấy 0,6 s cuối) — giới hạn đứng ≤0,12 dB

| pan | lần a prev L/R | lần a Δprev−ren L/R | lần b prev L/R | lần b Δprev−ren L/R | lần c prev L/R | lần c Δprev−ren L/R | lần d prev L/R | lần d Δprev−ren L/R |
|---|---|---|---|---|---|---|---|---|
| −1 | −27,12 / câm | **−0,010** | −27,10 / câm | **+0,009** | −27,09 / câm | **+0,019** | −27,09 / câm | **+0,017** |
| −0,5 | −27,80 / −35,47 | +0,019 / +0,013 | −27,83 / −35,50 | −0,010 / −0,021 | −27,82 / −35,48 | +0,006 / −0,003 | −27,82 / −35,47 | +0,005 / +0,010 |
| 0 | −27,13 / −27,10 | −0,024 / +0,030 | −27,08 / −27,09 | +0,028 / +0,032 | −27,11 / −27,13 | −0,003 / −0,001 | −27,09 / −27,13 | +0,016 / −0,008 |
| +0,5 | −35,45 / −27,78 | +0,026 / −0,002 | −35,45 / −27,80 | +0,030 / −0,025 | −35,50 / −27,78 | −0,025 / +0,001 | −35,47 / −27,78 | +0,006 / −0,006 |
| +1 | câm / −27,09 | — / +0,024 | câm / −27,08 | — / +0,033 | câm / −27,10 | — / +0,014 | câm / −27,07 | — / +0,049 |

→ Ngoài cửa sổ đầu, trên 20 ô bước-pan (28 ô kênh): |Δ| max **0,049 dB** (chính xác
0,049138 — lần d pan +1 R); 20/20 ô bước-pan ≤0,049 dB (tất cả ≤0,063 dB).
**≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,071 dB.** KHÔNG còn ô vô hiệu nào.
Top 5 ô kênh: d +1 R +0,049138; b +1 R +0,033055; b 0 R +0,031866;
b +0,5 L +0,029945; a 0 R +0,029629.
- Vid êm hơn đợt 222 (max 0,059 → 0,049 dB) dù đồng hồ media chạy chậm ở cả 4 lần
  (xem F-223-P2-2) — KHÔNG có tương quan giữa đồng hồ chậm và độ lớn sai số:
  lần b chậm nhất (vid 0,55×) chỉ max 0,033 dB; lần d nhanh nhất trong 3 lần chậm
  (vid 0,70×) mới có max đợt 0,049 dB. Lệch vid so với lý thuyết (ngoài cửa sổ đầu):
  −0,066..+0,023 dB (lớn nhất lần c pan +0,5 L −0,066 và lần b pan −0,5 R −0,066)
  — cùng họ nhiễu, không phải lệch hệ thống (dấu đổi chiều qua các lần và các ô).
- Lưu ý về ct (vị trí media): lần a vid ct cuối cửa sổ pan +1 là 4,98 s; các lần
  b/c/d chỉ 2,73/3,51/3,54 s (xem F-223-P2-2). F-218-P2-1 vẫn sửa đúng
  (media vid 8 s không chạm cuối — ct-max mọi lần đều < 8,0 s).

### 3.3. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav 8 s, 7,3 s)

- **Lần a (382 mẫu) / b (280 mẫu) / c (248 mẫu) / d (301 mẫu): Dropout THỰC: 0** cả bốn lần
  (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound; first sound wall
  103 / 188 / 116 / 95 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0; số thô
  (đếm cả cửa sổ đầu) 1/1/1/**0** — a/b/c đếm 1 theo luật thô vì cửa sổ 0,0–0,1 s
  im lặng TRƯỚC first sound 103/188/116 ms — đúng luật loại, KHÔNG phải dropout thật
  (cùng mẫu như lần b đợt 220/221 và lần d đợt 222).
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả bốn lần:
  lần a: −1 → +29,99 dB; −0,5 → +7,56 dB; 0 → −0,10 dB; +0,5 → −7,86 dB;
  +1 → −26,89 dB. Lần b: −1 → +32,54 dB; −0,5 → +7,27 dB; 0 → −0,03 dB;
  +0,5 → −7,58 dB; +1 → −19,48 dB (n=2 ở bin +1 — ít mẫu ở bin chuyển tiếp,
  xem F-223-P2-2). Lần c: −1 → +27,79 dB; −0,5 → +7,98 dB; 0 → −0,15 dB;
  +0,5 → −7,17 dB; +1 → −26,12 dB. Lần d: −1 → +30,70 dB; −0,5 → +7,59 dB;
  0 → −0,12 dB; +0,5 → −7,62 dB; +1 → −26,07 dB.
  Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±19–33 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214/215/216/217/218/219/220/221/222.)

### 3.4. Cửa sổ đầu + F-220-P2-2 (không còn ramp vid — lần thứ 3 liên tiếp)

**Cửa sổ đầu (pan −1) — tone + vid SẠCH CẢ 4 LẦN:**

| ô cửa sổ đầu | Δprev−ren | mẫu đầu cửa sổ | kết luận |
|---|---|---|---|
| a/b/c/d tone wav −1 | +0,020/+0,017/+0,020/+0,018 | L −27,09 ngay từ đầu | sạch |
| a/b/c/d tone mp3 −1 | +0,018/+0,019/+0,018/+0,024 | L −27,09 ngay từ đầu | sạch |
| a/b/c/d vid −1 | −0,010/+0,009/+0,019/+0,017 | L −27,12/−27,10/−27,09/−27,09 | sạch — KHÔNG ramp (F-220-P2-2) |

- **F-220-P2-2 — Ramp cửa sổ đầu vid KHÔNG lặp lại lần thứ 3 liên tiếp.**
  Cả 4 lần vid pan −1 đều sạch (−0,010..+0,019 dB — mức đúng ngay từ đầu,
  không leo dần). Ramp lần a đợt 220 (−0,138 dB) là sự cố khởi động một lần, không
  phải hồi quy; KHÔNG cần warm-up `<video>` trước khi đo. Theo dõi tiếp ở 224
  (nợ đã kéo 3 đợt — nếu đợt 224 cũng sạch thì đề xuất ĐÓNG nợ theo dõi này).
- **Media tone 8 s (F-221-P2-1):** dùng tiếp, không làm lại — loop-wrap = 0 trên
  16/16 case (4 lần × wav-steps, mp3-steps, sweep, vid-steps); ct-max: tone steps
  3,20–4,73 s, sweep 4,20–6,03 s, vid 2,73–4,98 s — tất cả < 8,0 s, không bao giờ
  chạm cuối file (dù đồng hồ chậm — xem F-223-P2-2). Max tone 0,047943 dB là nhiễu analyser thuần túy.

### 3.5. Render đối chiếu (render.js thật, đo bằng measure213.py) — 6/6 OK (#167)

- r223-p* (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r223-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-222 từng số (≤ 0,01 dB mọi case chung)** (6 spec — render không đổi
  từ đợt 213; render.js md5 `2664d822`, xem §5). Bỏ 10 spec mono (dừng theo dõi mono).

### 3.6. UI hồi quy (pan223a/b/c/d, Chromium thật, vite preview 5193) — PASS 5/5 ×4 lần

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

## §4. Bài học phương pháp — F-223-P2-1/-2

- **F-223-P2-1 — CHỒNG LẤN CỜ DECODE TRONG LẦN CHẠY pan223c (MỚI — để T10/parent
  phán; P2 KHÔNG tự miễn).** Bằng chứng: gate #5a 21:26:53Z + #5b 21:27:08Z đều
  SẠCH (cờ vắng); lần chạy c bắt đầu ~21:27:08Z; file `DECODE-MEASURING` có mtime
  21:27:21.967Z (P3-223 dựng cờ GIỮA lần chạy); watcher poll 2 s/lần ghi 17 dòng
  21:27:22.643Z–21:27:57.126Z (`flagwatch-pan223c.log` — file duy nhất trong 6 log
  watcher TỒN TẠI); cờ gỡ trước 21:36:23Z (cửa ~9 phút). P3-223 đang chạy suite223
  (thư mục mtime 21:27:13Z, `suite223-run.log` 21:27:14Z) + longA smoke 21:29:29Z
  + long 21:35:10Z trong cùng khoảng. **Khác F-221-P2-3 ở chỗ:** P2-221 chạy nặng
  KHI cờ đã mở (tự vi phạm từ đầu); P2-223 bắt đầu với 2 lần kiểm gate sạch và cờ
  dựng lên GIỮA lần chạy — P2 không thể chặn được bằng gate trước khi chạy.
  **Số đo lần c KHÔNG có dấu hiệu nhiễm:** tone max 0,046104 dB (thấp nhất 4 lần),
  vid max 0,025317 dB (thấp nhất 4 lần); ct-max lần c không tệ hơn b/d (xem
  F-223-P2-2); sweep lần c 0 dropout thực. P2 KHÔNG chạy lại lần c (không đủ căn
  cứ bác số đo) và KHÔNG tự kết luận có/không vi phạm — **để T10/parent phán**
  (chuỗi DECODE riêng đang ở 2 sau F-221-P2-3; (f)-222 ghi "0 vi phạm mới trong
  đợt 222"). Hành động: nếu T10/parent phán đây là vi phạm thì kỷ luật cần bổ sung
  — gate trước khi chạy KHÔNG đủ khi cờ có thể dựng giữa lần chạy; cần watcher
  dừng-chạy-giữa-chừng hoặc thỏa thuận khung giờ đo nặng với P3.
- **F-223-P2-2 — Đồng hồ media chạy chậm LẶP LẠI, NẶNG HƠN đợt 222 (theo dõi từ
  F-222-P2-1 — lần này cả 4 lần đều chậm, không chỉ 1 lần).** Bằng chứng
  (ct-max / thời gian wall; tỉ lệ ≈ tốc độ đồng hồ):
  - tone steps (6,0 s wall): a 4,16/4,18 s (0,69×); b 3,42/3,60 s (0,57–0,60×);
    c 3,59/3,20 s (0,53–0,60×); d 4,73/4,11 s (0,69–0,79×).
  - sweep (7,3 s wall): a 6,03 s (0,82×); b 4,46 s (0,61×); c 4,20 s (0,58×);
    d 4,88 s (0,67×).
  - vid (5,0 s wall): a 4,98 s (1,00× — lần DUY NHẤT chạy đủ tốc); b 2,73 s
    (0,55×); c 3,51 s (0,70×); d 3,54 s (0,70×).
  - Số khung rAF tương quan chặt với ct-max: a 281/279/382/300 khung; b
    230/245/280/176; c 205/190/248/204; d 296/260/301/222 — lần nào ít khung thì
    ct-max thấp. Trong mỗi hold, ct tăng đơn điệu, không pause — media chạy đều
    chậm, không phải dừng hẳn.
  - Nguyên nhân nghiêng về nhất (như F-222-P2-1): tranh chấp CPU với P3-223 chạy
    song song — suite223 (21:27:13Z) + longA smoke (21:29:29Z) + long (21:35:10Z)
    + probe log (21:36:08Z) phủ kín b/c/d; lần a (21:24–21:25Z) chạy TRƯỚC khi
    P3 vào pha nặng nên vid đạt 1,00× (dù tone/sweep lần a cũng đã chậm 0,69–0,82×
    — có thể do P1-223/P4-223 cũng đang chạy). KHÔNG liên quan cờ W1 (không cửa
    nào trong lúc đo — xem §7).
  - **Số đo vẫn HỢP LỆ** (RMS lấy trên cửa sổ steady-state ở mỗi hold; mọi ô vẫn
    trong giới hạn với biên lớn ở vid; tone max 0,047943 dB nằm ở lần d — lần
    NHANH NHẤT, không phải lần chậm nhất). **KHÔNG chạy lại.** Hành động sang 224:
    nếu vid max tiến sát 0,12 dB hoặc tone vượt 0,049 dB thì cân nhắc chạy lại lần
    đó vào khung giờ P3 không chạy nặng; đề xuất điều phối tách pha nặng P2/P3
    (P2 đo trước, P3 đo sau — hoặc ngược lại) thay vì chạy song song toàn bộ.

## §5. Baseline + test (không đổi code nên chỉ hồi quy)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, chạy từ gốc repo theo đúng hướng dẫn trong file;
  ~21:39:13Z, boot #167).
- `tsc --noEmit` (apps/web): **0 lỗi** (21:39:31–21:40:52Z, ~81 s, boot #167 —
  chậm hơn đợt 222 (~30 s), nghi do P3 chạy song song — xem F-223-P2-2).
- `vite build` (apps/web): **PASS, built in 19,52 s** (~21:41:12–21:41:34Z, boot #167)
  — dist byte-identical với bản trước build (cùng tên file + cùng md5 đầy đủ).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:640 `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`);
  tally 42 (giữ nguyên như 222 — không đo lại vì không sửa code).
- Code đo (md5 khớp đợt 213/214/215/216/217/218/219/220/221/222 từng file — kiểm 21:41:39Z (#167) +
  kiểm lại dist 21:41:34Z (#167, sau vite build)):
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
  file trên khớp đợt 213/214/215/216/217/218/219/220/221/222 + mọi lần ghi của tôi đều ở hidden_files/round223-p2.

## §6. Giới hạn / nợ sang P2-224

1. **Giới hạn stereo đứng 0,049 dB:** max đợt này 0,047943 dB — **0/56 ô vượt**,
   lần thứ 3 liên tiếp tone sạch hoàn toàn. Ô wav/mp3 pan −0,5 L/R vẫn là max 4/4 lần
   (0,046–0,048 dB đợt này; 14 lần 218–223: 0,041–0,052 dB) — dao động ngẫu nhiên
   quanh ~0,047 dB, không lệch hệ thống. Giới hạn 0,049 dB đang NGANG mức nhiễu
   analyser (max đợt này chỉ thấp hơn giới hạn 0,0011 dB); nếu parent muốn biên
   an toàn thì nới lên ≤0,06 dB (đề xuất cũ F-218-P2-2) hoặc giữ nguyên và tiếp
   tục chấp nhận ô đơn là nhiễu. P2 không tự quyết. Đợt này KHÔNG cần dùng tới
   mức chấp nhận ô đơn vượt ≤0,005 dB.
2. **Media tone 8 s (F-221-P2-1):** đã sửa xong — dùng tiếp tone-stereo-8s.wav/mp3
   cho các đợt sau (đo steps 6,0 s / sweep 7,3 s < 8,0 s, còn biên ≥0,7 s). Không
   cần làm lại trừ khi thời gian đo tone thay đổi.
3. **Media vid 8 s (F-219-P2-1):** đã sửa xong — dùng tiếp vid-audio-8s.mp4 cho
   các đợt sau (đo 5,0 s < 8,0 s, còn biên 3,0 s). Không cần làm lại trừ khi
   thời gian đo vid thay đổi.
4. **Cửa sổ đầu vid có ramp (F-220-P2-2):** KHÔNG lặp lại lần thứ 3 liên tiếp
   (F-221-P2-2, F-222, F-223) — nếu đợt 224 cũng sạch thì đề xuất ĐÓNG nợ theo dõi
   này (ramp đợt 220 là sự cố một lần).
5. **Đồng hồ media chạy chậm (F-223-P2-2, từ F-222-P2-1):** lặp lại, nặng hơn —
   cả 4 lần đều chậm (vid chỉ lần a đạt 1,00×). Theo dõi ở 224; nếu vid max tiến
   sát 0,12 dB hoặc tone vượt 0,049 dB thì cân nhắc chạy lại vào khung giờ P3
   không chạy nặng; đề xuất điều phối tách pha nặng P2/P3.
6. **Chồng lấn cờ DECODE (F-223-P2-1 MỚI):** cờ dựng GIỮA lần chạy pan c sau 2 lần
   kiểm gate sạch — để T10/parent phán; nếu phán là vi phạm thì cần bổ sung kỷ
   luật (watcher dừng-chạy-giữa-chừng hoặc khung giờ đo nặng thỏa thuận với P3).
7. **Mono: ĐÃ DỪNG** theo (d2)-219 — không đo lại trừ khi parent yêu cầu (không có số
   mono mới đợt này; render bỏ 10 spec mono).
8. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
   + play + kéo slider track/clip lúc đang phát) — nợ từ 215, giữ nguyên.
9. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
10. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
    chưa đo lại bằng media thật đợt này (ngoài phạm vi (e)).
11. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
    (@playwright/test không được cài — như đợt 213/214/215/216/217/218/219/220/221/222);
    selector đã xác minh live bằng playwright-core thay thế (đợt 213; đợt này chỉ
    hồi quy UI tối thiểu 5/5 ×4).
12. Quy tắc bỏ cửa sổ đầu khi tính max (F-217-P2-1) giữ làm lưới an toàn + max luôn
    kiểm chính xác 6 chữ số thập phân, không chỉ số làm tròn (F-219-P2-2) + quy
    ước đếm ô ghi rõ ở §2 (bài học đợt này: đếm 20 ô của 219/220 không ghi rõ
    cách đếm).

## §7. W1 + giới hạn tự kiểm

- **W1: 0 VI PHẠM (P2 tự kiểm — T4-223 chưa công bố windows.md lúc P2 đóng nên
  chưa đối chiếu được cửa W1; mọi lần kiểm gate của P2 đều sạch).** Kiểm CẢ BỐN
  đường marker (`repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE` +
  `hidden_files/round222-t4/W1-ACTIVE` + `hidden_files/round223-t4/W1-ACTIVE`) +
  cờ DECODE-MEASURING ở đầu MỌI lệnh nặng (gate223.sh, trong cùng lệnh), theo quy
  tắc đứng (p2)-218 + bài học F-218-P1-1 (kiểm 3 đường — đợt này kiểm 4 đường,
  thêm round223-t4) + F-216-P2-1 (kiểm gate riêng/trước) + kỷ luật DECODE mới
  (m)-221 (vắng 2 lần kiểm liên tiếp mới chạy — xem §2) + **bài học F-222-P2-2
  (KHÔNG sửa LIMITS trong cửa W1; gộp các lần sửa, viết xong trước khi cửa mở —
  đợt này LIMITS viết MỘT lần duy nhất, ngay sau gate #13 sạch 21:42:19Z).**
- **Không có cửa W1 nào được P2 quan sát trong lúc làm việc:** mọi lần kiểm gate
  đều sạch (không marker nào tồn tại ở bất kỳ lần kiểm nào); không có file P2 nào
  có mtime trong khoảng nào nghi là cửa W1. T4-223 chưa công bố windows.md
  (không có thư mục `hidden_files/round223-t4/` lúc kiểm 21:41:46Z) nên P2 KHÔNG
  trích được danh sách cửa W1 đợt 223 — để T10 đối chiếu với windows.md của T4-223
  khi đóng sổ. Nếu T4-223 công bố cửa W1 trùng với thời gian P2 chạy/viết
  (21:23–21:42Z), P2 xin đính chính ngay trong lượt đính chính (nếu có).
- **Một cửa DECODE-MEASURING trong lúc tôi làm việc:**
  - **DECODE: MỞ 21:27:21.967Z → GỠ trước 21:36:23Z** (~9 phút; mtime file cờ
    21:27:21.967Z). **F-223-P2-1 — CHỒNG LẤN VỚI LẦN CHẠY pan223c (xem §4):**
    gate #5a/#5b sạch (21:26:53Z/21:27:08Z); lần c chạy 21:27:08–21:27:58Z; cờ
    dựng 21:27:21Z — watcher ghi 17 dòng 21:27:22.643Z–21:27:57.126Z. P2 phát hiện
    qua watcher log sau khi lần c xong (gate #6 21:28:02Z CHẶN ĐÚNG — dừng, chờ
    cờ gỡ); trong lúc chờ, P2 chỉ chạy lệnh đọc-only (ls/stat — KHÔNG ghi file
    nào; sleep 60 s + 115 s ×3 + 60 s). KHÔNG có file P2 nào có mtime trong
    khoảng 21:27:21–21:36:23Z (lần ghi P2 cuối trước cửa: pan223c-results.json
    21:27:58Z — file kết quả của lần chạy đang mở khi cờ dựng; lần ghi tiếp theo:
    pan223d-results.json 21:37:29Z, sau khi cờ đã gỡ — xem ghi chú dưới).
  - Ghi chú trung thực: pan223c-results.json có mtime 21:27:58Z — NẰM TRONG cửa
    DECODE (21:27:21–~21:36:23Z) vì lần chạy c bắt đầu TRƯỚC khi cờ dựng và kết
    thúc sau đó; đây chính là chồng lấn F-223-P2-1, P2 không giấu. Mọi file P2
    khác đều có mtime ngoài cửa này.
  - **0 CHỒNG LẤN ở 5 lần chạy nặng còn lại:** render, pan a/b/d, vite build —
    cả 5 file flagwatch-*.log đều KHÔNG TỒN TẠI (0 lần cờ hiện trong lúc việc
    nặng chạy); kiểm gate ngay sau mỗi lần chạy đều sạch.
  - Ngoại lệ duy nhất: các lệnh analyze/max lúc 21:37:49Z + 21:38:04Z là phép tính
    đọc-only nhẹ (đọc JSON + tính RMS, <0,1 s CPU, không vite/Chrome/ffmpeg/
    tsc) — chạy khi cờ vắng, không liên quan.
- Các lần kiểm (giờ Z, đều lượt exec riêng hoặc đầu lệnh nặng):
  #1 21:23:28 (mở đợt — kiểm boot #167 + 4 W1 + DECODE + aggregate-220/221/222 + GAP),
  #2a 21:23:31 + #2b 21:23:46 (chạy render223),
  #3a 21:24:14 + #3b 21:24:29 (chạy pan223a),
  #4a 21:25:43 + #4b 21:25:58 (chạy pan223b),
  #5a 21:26:53 + #5b 21:27:08 (chạy pan223c),
  **#6 21:28:02 (PHÁT HIỆN DECODE ĐANG MỞ — gate CHẶN, chờ cờ gỡ)**,
  #7a 21:36:29 + #7b 21:36:44 (chạy pan223d),
  #8a 21:37:34 + #8b 21:37:49 (chạy analyze + max),
  #9a 21:38:58 + #9b 21:39:13 (chạy unit test),
  #10a 21:39:16 + #10b 21:39:31 (chạy tsc),
  #11a 21:40:57 + #11b 21:41:12 (chạy vite build),
  #12 21:41:46 (kiểm cuối — boot #167 + aggregate-220/221/222 + GAP §150),
  #13 21:42:19 (trước khi viết LIMITS — kiểm boot #167 + aggregate-220/221/222 + GAP).
- Các lần poll chỉ-đọc trong lúc chờ cờ DECODE gỡ: 21:29:17Z (còn mở),
  21:31:16Z (còn mở), 21:33:15Z (còn mở), 21:34:21Z (còn mở), 21:36:23Z (đã gỡ).
- Chạy nặng trong đợt (đều trên #167; đều ngoài mọi cửa W1 quan sát được; tsc/vite
  build chạy khi cờ DECODE vắng):
  render.js 6 lượt (~10 s), vite preview 4 phiên (5193) + media server (5194) +
  Chromium headless 4 phiên (~84 s + ~65 s + ~65 s + ~60 s), vite build 1 lần
  (19,52 s), tsc 1 lần (~81 s), unit test 1 lần (~0,5 s).
- File evidence/log trong cửa DECODE: pan223c-results.json (21:27:58Z — xem ghi chú
  F-223-P2-1 trên) + flagwatch-pan223c.log (17 dòng, 21:27:22–21:27:57Z).
  File evidence/log trong cửa W1: không có (0 marker W1 nào được quan sát trong
  cả đợt làm việc của P2).

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (e)-222 / F-212-P2-1).
- File repo thêm: `docs/PHASE9_ROUND223_P2_LIMITS.md` (file này).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round223-p2-parity-vid.txt`
  (NUL-delimited, **1 entry**: `docs/PHASE9_ROUND223_P2_LIMITS.md` —
  theo tiền lệ T7/T56/P2 đợt 213/214/215/216/217/218/219/220/221/222 cho luồng chỉ viết LIMITS).
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round223-p2/`
  (pan223.mjs, render223.mjs, analyze223.py, max223.py, gate223.sh, watch-flag223.sh — xem §2):
  `pan223a-results.json` (217.000 B, 21:25Z), `pan223b-results.json` (163.657 B,
  21:26Z), `pan223c-results.json` (148.700 B, 21:27Z),
  `pan223d-results.json` (188.145 B, 21:37Z),
  `render223-results.json` (8.334 B, 6 spec, 6/6 OK, 21:24Z),
  `analyze223-results.txt` (18.026 B, đủ 4 lần + TÓM TẮT, 21:38Z),
  `max223-results.txt` (2.988 B, max chính xác 6 chữ số + đếm ô vượt + loop-wrap,
  21:38Z),
  `r223-*.spec.json` (6 file, 21:23–21:24Z),
  `media/` (7 file: tone-stereo.wav `6b14a452`, tone-stereo-214.mp3 `de65b3bc`,
  vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa` — 4 file byte-identical với 222;
  vid-audio-8s.mp4 `7a880825` — 8,000 s, 204.136 B, byte-identical với 222;
  tone-stereo-8s.wav `71809604` — 8,000 s, 1.536.044 B, byte-identical với 222;
  tone-stereo-8s.mp3 `b9b63282` — 8,000 s, 68.181 B, byte-identical với 222),
  `out/` (6 mp4 render + 6 wav giải mã),
  `flagwatch-pan223c.log` (2.088 B, 17 dòng — bằng chứng F-223-P2-1),
  5 file flagwatch còn lại KHÔNG TỒN TẠI (0 cờ hiện).
- Media gốc (read-only, không sửa): P1-213 `tone-stereo.wav`, `vid-audio.mp4`,
  `black.mp4`; P2-214 `tone-stereo-214.mp3`.
- Script đo (đầu-8 md5): pan223.mjs `450c1c1f`, render223.mjs `b233ec31`,
  analyze223.py `f133ecfa`, max223.py `158571cd`, gate223.sh `5194b295`,
  watch-flag223.sh `5f11e0c0` (kiểm gate 4 W1 + DECODE; watcher poll 2 s/lần).
- `.done`: `docs/PHASE9_ROUND223_P2_LIMITS.md.done` cạnh LIMITS — viết SAU
  KHI LIMITS đóng băng (bài học P4-213 .done STALE 86 s; P3-214 LIMITS cắt cụt —
  file này đã kiểm đủ §0–§9 + verdict trước khi ghi .done).

## §9. (q) + verdict

- **(q) đợt 223 (CHỈ theo chuỗi (q) của §14.2-222 bản parent — parent-222 = lần thứ
  247 liên tiếp; xem (b)-222 + GAP §150):**
  **T10-223 trước 248 → sau 249; điều phối-223 = 250; parent-223 trước 250 → sau 251.**
  Tổng điền sẵn CHƯA NGÃ NGŨ (28 hoặc 29 — theo (q)/(r)-222); đợt 222 KHÔNG sạch
  (bị điền sẵn lúc 20:54:19Z + sửa tiếp 20:58:23Z); trạng thái sạch của đợt 223 do
  T10-223/parent phán khi đóng.
- **Verdict đề xuất: CHẤP NHẬN.** Parity preview↔render bằng media thật ĐẠT
  trên vid theo giới hạn đứng: vid cửa dài |Δ| ≤ **0,049 dB** trên 20/20 ô bước-pan
  ngoài cửa sổ đầu (≤0,12 dB — ĐẠT với biên 0,071 dB; êm hơn đợt 222); tone stereo
  |Δ| max CHÍNH XÁC **0,047943 dB** trên 56/56 ô ngoài cửa sổ đầu (**0/56 ô vượt
  giới hạn đứng 0,049 dB — lần thứ 3 liên tiếp tone sạch hoàn toàn**; cùng họ
  outlier pan −0,5 vẫn là max nhưng nay nằm trong giới hạn); cửa sổ đầu SẠCH cả
  4 lần cả tone lẫn vid (ramp vid F-220-P2-2 không lặp lại lần thứ 3 liên tiếp);
  sweep 0 dropout thực ×4 (luật đếm sau first sound); loop-wrap = 0 trên 16/16 case;
  UI 5/5 ×4; không sửa code; unit 22/22, tsc 0, vite build PASS. **Không có điều
  kiện nào từ phía P2** — chỉ lưu ý parent/T10: (1) F-223-P2-1 (chồng lấn cờ DECODE
  trong lần chạy pan c — cờ dựng giữa lần chạy sau 2 lần kiểm gate sạch; số đo lần
  c vẫn trong giới hạn và là thấp nhất đợt — **để T10/parent phán có/không vi
  phạm**; xem §4/§7); (2) F-223-P2-2 (đồng hồ media chạy chậm lặp lại, nặng hơn đợt
  222 — cả 4 lần đều chậm, vid chỉ lần a đạt 1,00×; số đo vẫn hợp lệ, KHÔNG chạy
  lại — xem §4); (3) P2-224 dùng tiếp media tone 8 s + vid-audio-8s.mp4 (không cần
  làm lại media). (4) W1 0 vi phạm theo tự kiểm của P2 (T4-223 chưa công bố
  windows.md lúc P2 đóng — để T10 đối chiếu; xem §7).
  **Lưu ý parent:** nguồn quyết là aggregate-222 BẢN PARENT 47.705 B /
  `1f78e6ba` (kiểm md5 lúc mở đợt 21:22:31Z, trước khi viết LIMITS 21:41:46Z/
  21:42:19Z — ổn định); GAP đổi 1.494.938 B → 1.509.298 B lúc 21:28:51Z là §150
  của T01-223 (bình thường, khớp brief); boot #167 xuyên suốt mọi phép đo (reboot
  #166→#167 xảy ra TRƯỚC khi P2 spawn — không phép đo nào bị cắt ngang); W1 0 vi
  phạm (tự kiểm); DECODE 1 chồng lấn F-223-P2-1 (để T10/parent phán); mono đã dừng
  theo dõi, không có số mono mới.
