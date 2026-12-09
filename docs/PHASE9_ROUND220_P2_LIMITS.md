# PHASE9 — ROUND 220 — P2 LIMITS (mixer preview: parity bằng media thật + vid/tone theo giới hạn đứng; media vid 8 s)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 30 theo hướng mới.
- Hạn cờ ~14:00Z, hạn cứng 14:35:51Z ngày 30/11/2026. Đóng ~11:55Z.
- Boot: **#162** (`7af21eea-430c-4aeb-af2e-00b91294e02e`, btime 1796037187 = 11:13:07Z —
  khớp brief điều phối) cho TOÀN BỘ render + parity 4 lần + unit/tsc/build + viết
  LIMITS này — MỘT boot duy nhất xuyên suốt, KHÔNG reboot trong lúc làm việc
  (kiểm btime/boot_id lúc mở đợt 11:38Z và lúc đóng 11:54Z — khớp). Boot #161 đã
  chết ~11:13:07Z (sống 7.162 s theo T4-220).
- **Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN.** Vid cửa dài theo giới hạn đứng
  ≤0,12 dB: **≤0,078 dB** trên 20/20 ô hợp lệ ngoài cửa sổ đầu (4 lần chạy độc
  lập — ĐẠT, biên 0,042 dB; ồn hơn đợt 219 (0,045 dB) nhưng vẫn trong giới hạn).
  Parity tone: |Δ| max CHÍNH XÁC **0,050027 dB** (lần b, ô mp3 pan −0,5 R — CÙNG Ô
  outlier của đợt 218/219) khi LOẠI 3 ô dính loop-seam (xem F-220-P2-1); 2/56 ô
  vượt 0,049 dB (lần a +0,049256 và lần b +0,050027 — cùng ô), cả hai vượt
  ≤0,0011 dB, TRONG mức chấp nhận ô đơn vượt ≤0,005 dB là nhiễu theo (d2)-219.
  **Ba ô tone thô vượt lớn (−0,190/−0,119/−0,075 dB) ĐÃ CHỨNG MINH là artefact
  loop-seam của media tone 4 s** (mẫu thô: mức sập đúng 2–5 frame tại điểm nối
  loop ct 4,0 → 0,0, rồi hồi ngay — xem §3.4/F-220-P2-1), KHÔNG phải lỗi pan —
  loại khỏi max theo cùng logic F-217-P2-1, và là nợ phương pháp sang 221
  (dùng media tone 8 s như vid). **Cửa sổ đầu tone SẠCH CẢ 4 LẦN**; cửa sổ đầu
  vid lần a có ramp khởi động −0,138 dB (mới so với 219 — xem F-220-P2-2, vẫn
  loại khỏi max theo quy tắc đứng). Sweep 0 dropout thực ×4 (luật sau first
  sound; luật cũ/thô đếm 1 ở lần b — im lặng TRƯỚC first sound 291 ms, đúng
  luật loại). UI 5/5 ×4. **KHÔNG đo mono** (đã dừng theo dõi). **Không sửa code
  repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical).
  **W1: 0 vi phạm** (16 lần kiểm gate; KHÔNG có cửa W1 nào mở trong đợt 220 tính
  tới lúc đóng); **DECODE-MEASURING: gate CHẶN ĐÚNG 1 lần** (vite build 11:45:21Z),
  NHƯNG tsc chồng lấn 88 s với cửa DECODE do cờ mở GIỮA lúc tsc đang chạy
  (11:43:46Z, 12 s sau khi tsc bắt đầu lúc gate sạch — xem F-220-P2-3; P2 KHÔNG
  tự kết luận 0 vi phạm cho mục này, để T10 phán).

## §0. Tóm tắt

- **Nhiệm vụ (§14.2-219 (d2)/(r) — BẢN PARENT, xem §1):** đo vid theo giới hạn đứng
  ≤0,12 dB (cửa dài, ngoài cửa sổ đầu); parity tone theo giới hạn đứng 0,049 dB
  (ô đơn nhiễu ≤0,005 dB được chấp nhận — parent GIỮ 0,049 dB, KHÔNG nới 0,06 dB);
  **dùng tiếp media vid-audio-8s.mp4**; KHÔNG đo mono; không sửa code repo.
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần
  chạy độc lập trên boot #162 (pan220a 11:38Z + pan220b 11:39Z + pan220c 11:40Z +
  pan220d 11:41Z):**
  stereo tone wav/mp3, NGOÀI cửa sổ đầu, LOẠI 3 ô dính loop-seam (F-220-P2-1):
  |Δ| ≤ **0,049 dB** (lần a — chính xác 0,049256) / **0,050 dB** (lần b — chính
  xác 0,050027) / **0,048 dB** (lần c — chính xác 0,047952) / **0,048 dB** (lần d
  — chính xác 0,047591). Δ so với lý thuyết balancePanGains ≤ 0,009 dB (loại
  seam). Kênh câm ở pan ±1 đo được ≤ −94 dBFS (nhiều ô câm tuyệt đối, RMS = 0).
- **Vid cửa DÀI, media 8 s (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤
  **0,047 dB** (lần a — chính xác 0,046699) / **0,055 dB** (lần b — chính xác
  0,055392) / **0,078 dB** (lần c — chính xác 0,077960) / **0,063 dB** (lần d —
  chính xác 0,063311). 20/20 ô hợp lệ; **max toàn đợt 0,078 dB ≤ giới hạn đứng
  0,12 dB — ĐẠT với biên 0,042 dB.** KHÔNG còn ô vô hiệu do media-end.
- **Cửa sổ ĐẦU (pan −1): tone SẠCH CẢ 4 LẦN** (tone +0,014..+0,018 dB); **vid lần a
  CÓ ramp khởi động −0,138 dB** (L từ −28,06 dB leo lên −27,0 dB trong cửa sổ —
  xem F-220-P2-2), các lần b/c/d sạch (+0,009/+0,035/+0,003 dB). Quy tắc bỏ cửa
  sổ đầu khi tính max (F-217-P2-1) đã áp dụng: max vid GỒM cửa sổ đầu là
  0,138 dB — BÁO RIÊNG, không tính vào verdict.
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần (luật
  sau first sound — first sound 198/291/94/81 ms; luật cũ/thô đếm 1 ở lần b —
  im lặng trước first sound 291 ms, xem §3.3). Tỉ lệ L/R đơn điệu, qua 0 dB tại
  pan ~0.
- **UI hồi quy 5/5 ×4 lần:** bundle 0 `createStereoPanner`; slider Pan track Video 1 →
  store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22 PASS, tsc 0 lỗi, vite build PASS (dist
  byte-identical, kiểm cả trước và sau build).
- **KHÔNG đo mono đợt này** (dừng theo dõi theo (d2)-219 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-219 — BẢN PARENT)

- **Nguồn quyết:** aggregate-219 bản PARENT **`~/workspace/repo-1/docs/PHASE9_ROUND219_LIMITS.md`
  — 71.967 B / md5 `adb1513b`** (kiểm md5 trên đĩa trước khi dùng lúc 11:38Z —
  KHỚP brief điều phối; kiểm lại lúc 11:54Z trước khi viết LIMITS này — VẪN
  71.967 B / `adb1513b`, ổn định). KHÔNG dùng bản §14.2 BỊ ĐIỀN SẴN 69.943 B /
  `fec180f8` làm nguồn quyết. KHÔNG dùng bất kỳ "phán xử"/đính chính nào trong
  build-loop-log hay LIMITS các luồng làm nguồn quyết. Đã đọc toàn bộ §14.2.
  **(d2)** parent **GIỮ giới hạn vid đứng ≤0,12 dB** (P2-219: ≤0,045 dB trên
  20/20 ô, biên 0,075 dB) và **GIỮ giới hạn stereo đứng 0,049 dB** — ô đơn
  0,049399 dB đợt 219 (vượt 0,0004 dB, 1/56 ô) đã chứng minh là nhiễu analyser
  và nằm trong mức chấp nhận ô đơn vượt ≤0,005 dB theo (d2)-218; **KHÔNG nới
  thành ≤0,06 dB** ("một ô nhiễu không đủ lý do làm yếu chuẩn đứng"). **P2-220
  đo vid theo ≤0,12 dB + tone theo 0,049 dB (ô đơn nhiễu được chấp nhận) +
  dùng tiếp vid-audio-8s.mp4; không sửa code repo.** Mono KHÔNG đo (đã dừng
  theo dõi).
- **(q) theo chuỗi (q) ĐÃ ĐÍNH CHÍNH của aggregate-219 bản parent (parent-219 =
  lần thứ 235 liên tiếp; T10-219 trước 232 → sau 233; điều phối-219 = 234;
  parent-219 trước 234 → sau 235):** **T10-220 trước 235 → sau 236;
  điều phối-220 = 237; parent-220 trước 237 → sau 238.** Tổng điền sẵn GIỮ 26;
  đợt sạch GIỮ 17 (đợt 219 BỊ ĐIỀN SẴN lần thứ 26 — KHÔNG phải đợt sạch;
  trạng thái sạch của đợt 220 do T10-220/parent phán khi đóng).
- **F-220-P2-0 — (r)-219 ghi boot đợt 220 là #161 ĐÃ LỖI THỜI (hồ sơ cũ, không phán
  tác giả).** (r)-219 trong aggregate-219 bản parent ghi "Đợt 220 (mở lượt cron
  18:35 +07 30/11/2026, run 233, trên boot #161 — kiểm boot lại lúc mở vì có thể
  reboot thêm)" và "T4-220 yên #88 trên #161" — thực tế reboot #161 → #162 xảy
  ra 11:13:07Z, TRƯỚC khi đợt mở (11:35Z); đợt này chạy trên **boot #162 MỚI**
  (btime 1796037187 = 11:13:07Z, boot_id `7af21eea-430c-4aeb-af2e-00b91294e02e`
  — khớp brief điều phối; T4-220 cũng tự kiểm trên đĩa lúc 11:38Z và ghi chú
  tương tự vào windows.md). (r)-219 viết trước reboot nên mang số boot cũ; nội
  dung (d2)/(r) giao P2 không đổi. Ghi cờ để T10-220 đối chiếu, không tự phán
  tác giả.
- T4-220 windows.md (đọc ở mọi lần kiểm gate): boot #162; **CHƯA có cửa W1 nào mở
  tính tới lúc đóng LIMITS này (11:54Z)** — file chỉ có ghi chú boot (xem §7).
  Cờ DECODE-MEASURING của P3: 1 cửa sổ trong lúc tôi làm việc (xem F-220-P2-3).

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 219, gộp thành MỘT script mỗi lần chạy):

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

- **Media thật:** như đợt 219 (bản sao byte-identical sang `round220-p2/media/`, md5 khớp
  từng file — xem §8): `tone-stereo.wav` (stereo L 440 Hz / R 660 Hz, 4 s, RMS
  −27,09 dBFS/kênh); `tone-stereo-214.mp3` (libmp3lame q2); `vid-audio.mp4` (gốc
  4 s — CHỈ dùng cho render đối chiếu, giữ nguyên spec 219); `black.mp4`;
  `vid-audio-8s.mp4` (8,000 s, 204.136 B, md5 `7a880825` — media vid cho preview,
  DÀI HƠN thời gian đo 5,0 s, F-218-P2-1 đã sửa xong đợt 219, dùng tiếp).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.7):
  stereo wav/mp3 −27,09/−27,10 dBFS; vid 8 s −27,11/−27,10 dBFS — giống hệt
  nhau cả bốn lần chạy.
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 6 spec r220-* (stereo ×5 + vid inherit −0,5 — GIỮ NGUYÊN
  spec 219, dùng vid-audio.mp4 4 s gốc; render là chuẩn MỨC, không phụ thuộc
  độ dài media); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc). Kết quả
  đầy đủ trong render220-results.json. Phân tích so vid preview với bản đồ
  render tone theo pan (như 218/219 — cùng gain pan, cùng mức input).
- **Phân tích:** analyze220.py đọc số render TRỰC TIẾP từ render220-results.json
  (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3); max CHÍNH XÁC
  (6 chữ số thập phân) kiểm riêng bằng script đếm mới (không chỉ số làm tròn
  3 chữ số của analyze — bài học F-219-P2-2).
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); **vid cửa dài: 0,6 s cuối
  mỗi hold 1,0 s** (single-playthrough, loop=false — media 8 s, đo 5,0 s).
- **Áp dụng F-217-P2-1 (phương án bỏ cửa sổ đầu khi tính max):** cửa sổ ĐẦU (pan −1)
  vẫn đo + báo đầy đủ, nhưng KHÔNG tính vào max |Δ| (artefact ramp khởi động);
  max toàn bộ (gồm cửa sổ đầu) vẫn báo riêng để đối chiếu. Đợt này max hai cách
  KHÁC NHAU ở vid (gồm cửa sổ đầu 0,138 dB do ramp lần a — xem F-220-P2-2),
  bằng nhau ở tone khi đã loại seam (0,050 dB).
- **F-220-P2-1 (MỚI — loại ô dính loop-seam khi tính max tone):** cửa sổ đo tone nào
  có ct WRAP (ct giảm đột ngột 4,0 → 0,0 trong cửa sổ 0,6 s — tức cửa sổ chạm
  điểm nối loop của media tone 4 s) thì Δ của nó KHÔNG tính vào max (artefact
  loop-restart của `<audio>`, đã chứng minh bằng mẫu thô — xem §3.4); vẫn báo
  đầy đủ. Đợt này đúng 3 cửa sổ dính seam (5 ô) — TẤT CẢ đều là outlier thô.
- **Kênh câm (pan ±1):** gain 0 → Δ dB vô nghĩa; báo mức tuyệt đối thay vì Δ.
- **BỐN lần chạy độc lập:** pan220.mjs với PAN220_SUFFIX=a/b/c/d (cùng script, cùng
  phương pháp, không đổi biến).
- **Bộ đếm dropout (F-217-P2-2):** chỉ đếm cửa sổ 100 ms SAU first sound (cả hai kênh
  < −60 dBFS); số theo luật cũ (t≥0,1 s) và số thô vẫn báo để đối chiếu.
- Script: `pan220.mjs`, `render220.mjs`, `analyze220.py` — xem §8. Script đo thích
  ứng từ 219 (đổi tên 219→220); logic đo KHÔNG đổi.
- **SỬA theo F-216-P2-1 + (p2)-218:** mọi lần kiểm gate đều là lượt exec RIÊNG
  hoặc ĐẦU lệnh nặng (gate220.sh — kiểm CẢ BA đường marker W1 +
  DECODE-MEASURING trong cùng lệnh trước việc nặng); đợt này 16 lần kiểm,
  1 lần gate CHẶN đúng (cờ DECODE đang có — xem F-220-P2-3).

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone — lần a (277/240 mẫu, #162, 11:38–11:39Z):** input −27,09 dBFS/kênh.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | prev mp3 L/R (dBFS) | Δprev−ren (mp3) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,10 / câm | **+0,014** / — | −27,09 / câm | **+0,017** / — |
| −0,5 | −27,78 / −35,43 | +0,042 / +0,046 | −27,78 / −35,43 | +0,041 / **+0,049** |
| 0 | −27,10 / −27,10 | +0,014 / +0,026 | −27,09 / −27,09 | +0,016 / +0,035 |
| +0,5 | −35,44 / −27,78 | +0,039 / −0,005 | −35,44 / −27,77 | +0,037 / +0,003 |
| +1 | câm / −27,31 | — / **−0,190** ⚠ seam | câm / −27,09 | — / +0,030 |

→ Ngoài cửa sổ đầu, LOẠI ô seam: |Δ| ≤ **0,049 dB** (chính xác 0,049256 — ô mp3
pan −0,5 R). Ô wav pan +1 R −0,190 dB là artefact loop-seam (F-220-P2-1).
Δprev−lý thuyết (loại seam) ≤ 0,009 dB.

**Stereo tone — lần b (225/231 mẫu, #162, 11:39–11:40Z):** |Δprev−ren| ≤ **0,050 dB**
(chính xác 0,050027 — ô mp3 pan −0,5 R; wav −1: +0,017 — sạch; −0,5: +0,043/+0,044;
0: +0,020/+0,027; +0,5: +0,036/−0,004; +1: R +0,026; mp3 −1: +0,016 — sạch; mp3
còn lại ≤ 0,050 dB). Δprev−lý thuyết ≤ 0,007 dB. KHÔNG có cửa sổ nào dính seam
lần này.

**Stereo tone — lần c (252/276 mẫu, #162, 11:40–11:41Z):** |Δprev−ren| ≤ **0,048 dB**
(chính xác 0,047952 — ô mp3 pan −0,5 R; wav −1: +0,015 — sạch; −0,5: +0,043/+0,041;
0: +0,019/+0,034; +0,5: +0,035/−0,006; +1: R +0,021; mp3 −1: +0,018 — sạch; mp3
còn lại ≤ 0,048 dB). Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam.

**Stereo tone — lần d (344/322 mẫu, #162, 11:41–11:42Z):** |Δprev−ren| ≤ **0,048 dB**
(chính xác 0,047591 — ô mp3 pan −0,5 R; wav −1: +0,018 — sạch; −0,5: +0,041/+0,043;
0: +0,014/+0,031; +0,5: **−0,074/−0,119** ⚠ seam; +1: R +0,023; mp3 −1: +0,015 —
sạch; mp3 còn lại ≤ 0,048 dB; mp3 +0,5: −0,033/−0,075 ⚠ seam).
Δprev−lý thuyết (loại seam) ≤ 0,005 dB.

→ **Ngoài cửa sổ đầu, loại 3 ô dính seam: 54/56 ô stereo ≤0,048 dB; max toàn đợt
CHÍNH XÁC 0,050027 dB** (2 ô >0,049 dB: lần a +0,049256 và lần b +0,050027 —
CÙNG Ô mp3 pan −0,5 R, ô outlier của cả 218/219). Cả hai vượt ≤0,0011 dB —
TRONG mức chấp nhận ô đơn vượt ≤0,005 dB là nhiễu theo (d2)-219 (xem F-219-P2-2
áp dụng tiếp). Giới hạn stereo đứng 0,049 dB vẫn ghi nhận; parent xem §6.1.
Số THÔ (gồm seam, không loại): max 0,190081 dB — xem F-220-P2-1.

### 3.2. Video thật vid-audio-8s.mp4, cửa dài (single-playthrough, loop=false, hold 1,0 s, lấy 0,6 s cuối) — giới hạn đứng ≤0,12 dB

| pan | lần a prev L/R | lần a Δprev−ren L/R | lần b prev L/R | lần b Δprev−ren L/R | lần c prev L/R | lần c Δprev−ren L/R | lần d prev L/R | lần d Δprev−ren L/R |
|---|---|---|---|---|---|---|---|---|
| −1 | −27,25 / câm | **−0,138** ⚠ ramp | −27,10 / câm | +0,009 / — | −27,08 / câm | +0,035 / — | −27,11 / câm | +0,003 / — |
| −0,5 | −27,87 / −35,53 | −0,044 / −0,047 | −27,88 / −35,53 | −0,055 / −0,050 | −27,90 / −35,51 | **−0,078** / −0,029 | −27,80 / −35,44 | +0,024 / +0,037 |
| 0 | −27,12 / −27,11 | −0,015 / +0,016 | −27,12 / −27,08 | −0,006 / +0,045 | −27,11 / −27,13 | +0,001 / −0,007 | −27,17 / −27,10 | −0,063 / +0,025 |
| +0,5 | −35,49 / −27,81 | −0,017 / −0,033 | −35,45 / −27,81 | +0,027 / −0,036 | −35,48 / −27,78 | −0,008 / −0,000 | −35,43 / −27,80 | +0,048 / −0,020 |
| +1 | câm / −27,09 | — / +0,024 | câm / −27,09 | — / +0,032 | câm / −27,09 | — / +0,026 | câm / −27,10 | — / +0,020 |

→ Ngoài cửa sổ đầu, trên 20 ô HỢP LỆ: |Δ| max **0,078 dB** (chính xác 0,077960 —
lần c pan −0,5 L); 19/20 ô ≤0,063 dB. **≤ giới hạn đứng 0,12 dB — ĐẠT với biên
0,042 dB.** KHÔNG còn ô vô hiệu nào (đợt 219: 0 ô; đợt 218: 1 ô −5,145 dB).
- Vid ồn hơn đợt 219 (max 0,045 → 0,078 dB): ô pan −0,5 L lệch âm cả 3/4 lần
  (−0,044/−0,055/−0,078; lần d +0,024) — cùng họ nhiễu đường vid như đợt
  217/218/219, biên độ lớn hơn đợt này. Lệch vid so với lý thuyết (ngoài cửa
  sổ đầu): −0,122..+0,015 dB (lớn nhất lần c pan −0,5 L −0,122) — cùng họ nhiễu,
  không phải lệch hệ thống (dấu đổi chiều qua các lần và các ô).
- Lưu ý về ct (vị trí media): lần d ct cuối cửa sổ pan +1 là 4,11 s (vượt 4,0 s —
  điểm cuối media cũ) mà mức vẫn đúng (R −27,10 dBFS, Δ +0,020) — F-218-P2-1
  vẫn sửa đúng (xem §3.4). Tone là sine ổn định nên mức RMS không phụ thuộc
  vị trí; số đo mức vẫn hợp lệ.

### 3.3. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav, 7,3 s)

- **Lần a (270 mẫu) / b (273 mẫu) / c (300 mẫu) / d (392 mẫu): Dropout THỰC: 0** cả bốn lần
  (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound; first sound wall
  198 / 291 / 94 / 81 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/**1**/0/0; số thô
  (đếm cả cửa sổ đầu) 0/**1**/0/0 — lần b đếm 1 theo luật cũ/thô vì cửa sổ
  0,1–0,2 s im lặng TRƯỚC first sound 291 ms (mẫu thô t=0,186/0,190 s: L=R=−inf;
  t=0,291 s mới có tiếng, L −34,86/R −46,46 dBFS) — đúng luật loại, KHÔNG phải
  dropout thật.
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả bốn lần:
  lần a: −1 → +27,87 dB; −0,5 → +7,66 dB; 0 → +0,23 dB; +0,5 → −7,88 dB;
  +1 → −21,96 dB. Lần b: −1 → +28,34 dB; −0,5 → +7,68 dB; 0 → +0,33 dB;
  +0,5 → −7,50 dB; +1 → −22,46 dB. Lần c: −1 → +28,82 dB; −0,5 → +7,46 dB;
  0 → +0,27 dB; +0,5 → −7,49 dB; +1 → −25,02 dB. Lần d: −1 → +30,87 dB;
  −0,5 → +7,66 dB; 0 → +0,01 dB; +0,5 → −7,55 dB; +1 → −25,28 dB.
  Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±22–31 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214/215/216/217/218/219.)

### 3.4. Cửa sổ đầu + F-220-P2-1 (loop-seam) — bằng chứng mẫu thô

**Cửa sổ đầu (pan −1) — tone SẠCH CẢ 4 LẦN, vid lần a CÓ RAMP (xem F-220-P2-2):**

| ô cửa sổ đầu | Δprev−ren | mẫu đầu cửa sổ | mẫu cuối cửa sổ | kết luận |
|---|---|---|---|---|
| a/b/c/d tone wav −1 | +0,014/+0,017/+0,015/+0,018 | L −27,09..−27,10 ngay từ đầu | ct 0,37–0,77 / 0,26–0,61 / 0,24–0,61 / 0,57–1,13 s | khởi động nhanh → sạch |
| a/b/c/d tone mp3 −1 | +0,017/+0,016/+0,018/+0,015 | L −27,09..−27,10 ngay từ đầu | ct 0,45–0,83 / 0,34–0,67 / 0,33–0,62 / 0,45–1,02 s | sạch |
| a vid −1 (−0,138) | L −27,25 | L −28,06 → −27,00 (leo dần) | ct 0,16–0,48 s | RAMP khởi động — xem F-220-P2-2 |
| b/c/d vid −1 | +0,009/+0,035/+0,003 | L −27,08..−27,11 | ct 0,20–0,52 / 0,24–0,56 / 0,34–0,82 s | sạch |

- **F-220-P2-1 — Ba ô tone outlier thô LÀ artefact loop-seam, ĐÃ CHỨNG MINH bằng mẫu
  thô (ghi chú phương pháp — lần đầu xuất hiện).** Media tone 4 s, `loop=true`,
  đo steps 6,0 s: cửa sổ đo 0,6 s cuối của hold +0,5/+1 có thể chạm điểm nối loop
  ct 4,0 → 0,0 (tùy drift đồng hồ). Đúng 3 cửa sổ dính seam — và TẤT CẢ đều là
  outlier thô; KHÔNG cửa sổ nào khác dính seam:
  - lần a wav pan +1 (Δ −0,190 dB): 22 mẫu đầu R −27,08..−27,11 dBFS ổn định;
    tại điểm nối (t=5,867 s, ct 3,989 → 0,000) R sập −27,65/−29,78/−29,78/−28,48
    trong 4–5 mẫu rồi hồi ngay −27,10. Δprev−lý thuyết cùng ô −0,216 dB —
    preview thấp hơn CẢ render VÀ lý thuyết cùng một lượng → nguồn vào sập
    mức, KHÔNG phải luật pan sai.
  - lần d wav pan +0,5 (Δ −0,119 dB R / −0,074 dB L): tại điểm nối (t=4,307 s,
    ct 3,984 → 0,018) L −37,28/−37,30, R −29,62/−29,60 trong 2 mẫu, mẫu kế
    −36,00/−28,35 rồi hồi ngay −35,43/−27,77.
  - lần d mp3 pan +0,5 (Δ −0,075 dB R / −0,033 dB L): tại điểm nối (t≈4,393–
    4,411 s, ct 3,979 → 0,000) R −28,60/−28,62 trong 2 mẫu rồi hồi ngay.
  - Đối chiếu: các lần b/c KHÔNG có cửa sổ nào chạm seam (ct cuối mọi cửa sổ
    < 3,92 s) và max tone của chúng là 0,050/0,048 dB — cùng họ nhiễu analyser
    như 218/219. Cơ chế: `<audio loop>` khởi động lại tại điểm nối gây khoảng
    lặng ~30–80 ms (2–5 frame analyser) — RMS cửa sổ 0,6 s bị kéo xuống đúng
    lượng quan sát được (1 frame 0 trong 30 frame ≈ −0,14 dB). Đây là artefact
    PHƯƠNG PHÁP ĐO (media đo ngắn hơn thời gian đo + loop), không phải hồi quy
    sản phẩm: render đối chiếu đo cả file 4 s không loop nên không dính; luật
    pan không đổi (md5 khớp 219). **Nợ phương pháp sang 221: tổng hợp media tone
    8 s (cùng cách làm v3 của vid-audio-8s.mp4) để đo steps 6,0 s không bao giờ
    chạm seam — hoặc rút lịch hold để cửa sổ đo không chạm 4,0 s.**
- F-218-P2-1 vẫn sửa đúng: lần d vid ct cuối cửa sổ pan +1 là 4,11 s (vượt 4,0 s),
  R vẫn −27,10 dBFS, Δ +0,020 — media vid 8 s không chạm cuối.

### 3.5. Render đối chiếu (render.js thật, đo bằng measure213.py) — 6/6 OK (#162)

- r220-p* (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r220-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-219 trong ≤ 0,01 dB mọi case chung** (6 spec — render không đổi
  từ đợt 213; render.js md5 `2664d822`, xem §5). Bỏ 10 spec mono (dừng theo dõi mono).

### 3.6. UI hồi quy (pan220a/b/c/d, Chromium thật, vite preview 5193) — PASS 5/5 ×4 lần

1. Bundle đã build: 0 lần `createStereoPanner` (cả bốn lần chạy; md5 đầy đủ
   `15532c1a53ee3ff2818811b5298c1b41`, xem §4/F-216-P2-5).
2. MixerPanel hiện (không chọn clip).
3. UI kéo Pan track Video 1 = 0,5 trong store (hook=0,5).
4. Nhãn hàng pan đổi R50 (store → UI).
5. UI kéo Pan track về 0 (trả lại trạng thái, hook=0).

### 3.7. Input RMS thật (decodeAudioData, cả bốn lần chạy — giống hệt nhau)

- stereo-wav: ch=2, dur=4,00 s, L=R=0,0442 (−27,09 dBFS).
- stereo-mp3: ch=2, dur=4,00 s, L=0,0442 (−27,10 dBFS), R=0,0442 (−27,09 dBFS).
- vid-mp4 (8 s): ch=2, dur=8,00 s, L=0,0441 (−27,11 dBFS), R=0,0442 (−27,10 dBFS).

## §4. Bài học phương pháp — F-220-P2-0/-1/-2/-3

- **F-220-P2-0 — (r)-219 ghi boot đợt 220 là #161 ĐÃ LỖI THỜI (xem §1).** (r)-219 ghi
  "run 233, trên boot #161" và "yên #88 trên #161" — thực tế reboot #161 → #162
  lúc 11:13:07Z, trước khi đợt mở (11:35Z); đợt này chạy trên **boot #162**
  (btime 1796037187 = 11:13:07Z, boot_id `7af21eea-430c-4aeb-af2e-00b91294e02e`
  — khớp brief điều phối; T4-220 cũng tự kiểm trên đĩa 11:38Z). (r)-219 viết
  trước reboot nên mang số boot cũ; nội dung (d2)/(r) giao P2 không đổi. Không
  phán tác giả; ghi cờ để T10-220 đối chiếu.
- **F-220-P2-1 — Loop-seam của media tone 4 s: artefact phương pháp, ĐÃ CHỨNG MINH
  (xem §3.4).** Ba cửa sổ tone dính điểm nối loop cho outlier thô −0,190/−0,119/
  −0,075 dB; mẫu thô cho thấy mức sập đúng 2–5 frame tại ct 4,0 → 0,0 rồi hồi
  ngay; Δprev−lý thuyết sập cùng lượng → nguồn vào sập, không phải luật pan.
  Loại 3 ô này khỏi max theo cùng logic F-217-P2-1 (cửa sổ đo bị artefact khởi
  động/nối, không phản ánh luật pan). **Nợ phương pháp sang 221: tổng hợp media
  tone 8 s (cùng cách v3 như vid) để đo steps 6,0 s không chạm seam.** Lưu ý:
  đợt 218/219 không gặp vì drift đồng hồ chưa bao giờ đưa cửa sổ đo chạm seam
  (may mắn về thời gian, không phải phương pháp chắc chắn) — 221 PHẢI sửa để
  max tone không còn phụ thuộc may mắn.
- **F-220-P2-2 — Cửa sổ đầu vid lần a có ramp khởi động −0,138 dB (quan sát mới).**
  Mẫu thô cửa sổ đầu vid lần a: L bắt đầu −28,06 dB rồi leo dần −27,96 → −27,81
  → −27,49 → −27,17 → −27,00 dB trong cửa sổ (ct 0,16–0,48 s) — ramp khởi động
  của đường `<video>`/analyser, mirror của artefact ramp tone mà F-217-P2-1 đã
  ghi; các lần b/c/d sạch (+0,009/+0,035/+0,003 dB). Quy tắc bỏ cửa sổ đầu khi
  tính max vẫn loại ô này (max vid gồm cửa sổ đầu 0,138 dB > giới hạn 0,12 dB —
  BÁO RIÊNG, không giấu); nếu P2-221 vẫn thấy ramp vid ở cửa sổ đầu thì ghi cờ
  cho parent xem có cần warm-up `<video>` trước khi đo không.
- **F-220-P2-3 — Cờ DECODE-MEASURING: gate CHẶN ĐÚNG 1 lần + tsc CHỒNG LẤN 88 s
  ngoài ý muốn (ghi nhận trung thực, KHÔNG tự kết luận 0 vi phạm cho mục này).**
  Cửa DECODE duy nhất trong lúc tôi làm việc: MỞ 11:43:46Z → GỠ trước 11:53:16Z
  (thấy còn mở 11:51:18Z; mở ~9,5 phút). Gate của tôi CHẶN ĐÚNG ở lệnh vite
  build (~11:45:21Z — dừng, không việc nặng nào chạy); tôi chờ (sleep 115 s ×3,
  chỉ đọc trạng thái cờ) rồi mới chạy tiếp khi cờ đã gỡ (vite build 11:53:20Z).
  NHƯNG: `tsc --noEmit` bắt đầu 11:43:34Z (gate sạch lúc bắt đầu — cờ chưa có)
  và chạy tới 11:45:14Z; cờ DECODE mở lúc 11:43:46Z, tức 12 s SAU khi tsc bắt
  đầu — tsc chồng lấn cửa DECODE 88 s (11:43:46–11:45:14Z) mà gate không thể
  ngăn (cờ xuất hiện giữa lúc lệnh đang chạy). tsc cũng chậm bất thường: 100 s
  so với 25,5 s đợt 219 (user CPU 33 s / wall 100 s — có thể do tranh chấp tải
  với phép đo decode của P3 mở cùng lúc, hoặc tải chung của đợt). Mọi phép đo
  parity (render 11:38Z, pan a–d 11:38–11:42Z, analyze 11:42:31Z) đều xong
  TRƯỚC khi cửa DECODE mở (11:43:46Z) — không bị nhiễu, không gây nhiễu cho P3
  trong lúc đo. Unit test 11:43:30Z cũng xong trước cửa. P2 ghi rõ để T10-220
  phán xem chồng lấn 88 s này có tính là vi phạm DECODE-MEASURING hay không
  (gate đã kiểm đúng trước khi bắt đầu; luật hiện tại không quy định việc cờ
  mở giữa lúc lệnh nặng đang chạy).

## §5. Baseline + test (không đổi code nên chỉ hồi quy)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, chạy từ gốc repo theo đúng hướng dẫn trong file;
  ~11:43:30Z, boot #162).
- `tsc --noEmit` (apps/web): **0 lỗi** (11:43:34–11:45:14Z, 100 s — chậm hơn 25,5 s
  đợt 219, xem F-220-P2-3, boot #162).
- `vite build` (apps/web): **PASS, built in 13,72 s** (~11:53:20–11:53:36Z, boot #162)
  — dist byte-identical với bản trước build (cùng tên file + cùng md5 đầy đủ).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:640 `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`);
  tally 42; `enhancePreview.ts` md5 `4ded9f4a531745671f6c1329237ac2ff`.
- Code đo (md5 khớp đợt 213/214/215/216/217/218/219 từng file — kiểm 11:38Z (#162) +
  kiểm lại dist 11:53:36Z (#162, sau vite build)):
  `audioEngine.ts` (src/lib) `62a92638ba95ea19d75da66f7f852768`; `audio.ts`
  (packages/video-spec/src/audio.ts) `1c106129faf5f60e3ab044e140c2860a`; `audioEngine212P2.test.ts`
  `1ed5eb38bd76fd346b3de201b46795ab`; `preview.tsx` (apps/web/src/preview.tsx)
  `4ee771972f3d282fb7c5d9d695736c4c` (đầu-8 `4ee77197` — khớp tree-md5.txt của T4-216,
  không đổi từ đợt 212); `render.js` `2664d822`;
  `audiomix.js` `77141c00`.
- Dist (kiểm trực tiếp bằng md5sum, trước và sau vite build): `index-B1Jbdgz2.js`
  `15532c1a53ee3ff2818811b5298c1b41` (1.777.702 byte); `index-Cx8dFzfR.css`
  `0cd00207f1c42c55ce26357baad476ee` (70.163 byte); 0 `createStereoPanner`.
- `git status` không chạy được trong VM này (fatal: not a git repository)
  — không dùng làm bằng chứng; bằng chứng "không sửa code" là md5 các
  file trên khớp đợt 213/214/215/216/217/218/219 + mọi lần ghi của tôi đều ở hidden_files/round220-p2.

## §6. Giới hạn / nợ sang P2-221

1. **Giới hạn stereo đứng (F-219-P2-2 áp dụng tiếp):** max đợt này (loại seam)
   0,050027 dB — vượt 0,0011 dB trên 1/56 ô (lần b) và 0,0003 dB trên 1 ô nữa
   (lần a +0,049256 dB), cả hai CÙNG Ô mp3 pan −0,5 R — ô outlier của cả 218/219
   (8 lần chạy 218+219: 0,041–0,052 dB; thêm 4 lần đợt này: 0,0476–0,0500 dB) —
   trong mức chấp nhận (d2)-219 (ô đơn vượt ≤0,005 dB là nhiễu). Giới hạn 0,049 dB
   đang NGANG mức nhiễu analyser; nếu parent muốn biên an toàn thì nới lên
   ≤0,06 dB (đề xuất cũ F-218-P2-2) hoặc giữ nguyên và tiếp tục chấp nhận ô đơn
   là nhiễu. P2 không tự quyết.
2. **Media tone 4 s dính loop-seam (F-220-P2-1 — NỢ PHƯƠNG PHÁP MỚI, ƯU TIÊN 221):**
   tổng hợp media tone 8 s (cùng cách v3 như vid-audio-8s.mp4: sine liên tục 8 s
   + mux) để đo steps 6,0 s không bao giờ chạm seam; hoặc rút lịch hold. Tới
   khi sửa xong, max tone mỗi đợt vẫn phải kiểm tay xem cửa sổ nào dính seam.
3. **Cửa sổ đầu vid có ramp lần a (F-220-P2-2):** theo dõi ở 221; nếu lặp lại thì
   xem xét warm-up `<video>` trước khi đo.
4. **Media vid 8 s (F-219-P2-1):** đã sửa xong — dùng tiếp vid-audio-8s.mp4 cho
   các đợt sau (đo 5,0 s < 8,0 s, còn biên 3,0 s). Không cần làm lại trừ khi
   thời gian đo vid thay đổi.
5. **Mono: ĐÃ DỪNG** theo (d2)-219 — không đo lại trừ khi parent yêu cầu (không có số
   mono mới đợt này; render bỏ 10 spec mono).
6. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
   + play + kéo slider track/clip lúc đang phát) — nợ từ 215, giữ nguyên.
7. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
8. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
   chưa đo lại bằng media thật đợt này (ngoài phạm vi (d2)).
9. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
   (@playwright/test không được cài — như đợt 213/214/215/216/217/218/219); selector đã xác minh live
   bằng playwright-core thay thế (đợt 213; đợt này chỉ hồi quy UI tối thiểu 5/5 ×4).
10. Quy tắc bỏ cửa sổ đầu khi tính max (F-217-P2-1) giữ làm lưới an toàn + max luôn
    kiểm chính xác 6 chữ số thập phân, không chỉ số làm tròn (F-219-P2-2).

## §7. W1 + giới hạn tự kiểm

- **W1: 0 VI PHẠM — KHÔNG CÓ CỬA W1 NÀO MỞ TRONG ĐỢT 220 (tính tới lúc đóng).**
  Kiểm CẢ BA đường marker (`repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE` +
  `hidden_files/round220-t4/W1-ACTIVE`) + cờ DECODE-MEASURING ở đầu MỌI lệnh
  nặng (gate220.sh, trong cùng lệnh), theo quy tắc đứng (p2)-218 + bài học
  F-218-P1-1 (kiểm 3 đường) + F-216-P2-1 (kiểm gate riêng/trước).
- **Một cửa DECODE-MEASURING mở trong lúc tôi làm việc — gate CHẶN ĐÚNG 1 lần,
  nhưng tsc chồng lấn 88 s (xem F-220-P2-3):**
  - **DECODE cửa 1: MỞ 11:43:46Z → GỠ trước 11:53:16Z** (~9,5 phút). Việc nặng cuối
    của tôi trước cửa: analyze220-results.txt 11:42:31Z (−75 s). Tôi PHÁT HIỆN
    cờ đang có ở lệnh vite build (~11:45:21Z — gate CHẶN, lệnh dừng) và chờ
    (sleep 115 s ×3, chỉ đọc trạng thái cờ: 11:47:19Z còn mở; 11:49:17Z còn mở;
    11:51:18Z còn mở) tới khi cờ gỡ (11:53:16Z đã gỡ) rồi mới chạy tiếp
    (vite build 11:53:20Z).
  - **Chồng lấn ngoài ý muốn: tsc 11:43:34–11:45:14Z chồng cửa DECODE 88 s**
    (cờ mở 11:43:46Z, 12 s sau khi tsc bắt đầu lúc gate sạch). P2 KHÔNG tự kết
    luận 0 vi phạm cho mục DECODE — để T10-220 phán (xem F-220-P2-3).
  - Ngoại lệ duy nhất: lệnh kiểm max chính xác lúc 11:42:31Z là phép tính
    đọc-only nhẹ (đọc JSON + tính RMS, <0,1 s CPU, không vite/Chrome/ffmpeg/
    tsc) — chạy TRƯỚC khi cửa DECODE mở, không liên quan.
- Các lần kiểm (giờ Z, đều lượt exec riêng hoặc đầu lệnh nặng):
  #1 11:38:41 (mở đợt — kiểm boot #162 + 3 W1 + DECODE; T4-220 windows.md chưa có),
  #2 11:38:43 (chạy render220),
  #3 11:38:57 (chạy pan220a), #4 11:39:57 (chạy pan220b),
  #5 11:40:54 (chạy pan220c), #6 11:41:45 (chạy pan220d),
  #7 11:42:31 (phân tích 4 lần),
  #8 11:43:30 (chạy unit test), #9 11:43:34 (chạy tsc — gate sạch, cờ mở 12 s sau),
  **#10 11:45:21 (PHÁT HIỆN DECODE ĐANG MỞ — gate CHẶN vite build, dừng)**,
  #11 11:47:19 (chờ — cờ còn mở), #12 11:49:17 (chờ — cờ còn mở),
  #13 11:51:18 (chờ — cờ còn mở), #14 11:53:16 (cờ đã gỡ),
  #15 11:53:20 (chạy vite build), #16 11:54:37 (trước viết LIMITS — kiểm boot #162 +
  aggregate-219 + md5 media/script).
- T4-220 windows.md: **0 cửa W1 đợt 220** (chỉ có ghi chú boot lúc 11:54Z); mọi
  marker W1-ACTIVE đều vắng ở mọi lần kiểm. Không có lần ghi/chạy nặng nào của
  tôi rơi vào cửa W1 — vì không có cửa nào mở.
- Chạy nặng trong đợt (đều trên #162; đều ngoài mọi cửa W1 — không có cửa W1 nào;
  mọi phép đo parity xong TRƯỚC cửa DECODE 11:43:46Z; tsc chồng cửa DECODE 88 s
  ngoài ý muốn — xem F-220-P2-3): render.js 6 lượt (~12 s), vite preview 4 phiên (5193) +
  media server (5194) + Chromium headless 4 phiên (~55 s + ~53 s + ~49 s + ~44 s),
  vite build 1 lần (13,72 s), tsc 1 lần (100 s), unit test 1 lần (~1 s).
- File evidence/log trong cửa DECODE: không có (0 file P2 có mtime trong khoảng
  11:43:46–11:53:16Z — mọi file P2 đều có mtime ngoài khoảng này: đo xong
  11:42:31Z, vite build từ 11:53:20Z; tsc chạy trong khoảng này nhưng không ghi
  file P2 nào — chỉ đọc source + ghi stdout).

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (d2)-219 / F-212-P2-1).
- File repo thêm: `docs/PHASE9_ROUND220_P2_LIMITS.md` (file này).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round220-p2-parity-vid.txt`
  (NUL-delimited, **1 entry**: `docs/PHASE9_ROUND220_P2_LIMITS.md` —
  theo tiền lệ T7/T56/P2 đợt 213/214/215/216/217/218/219 cho luồng chỉ viết LIMITS).
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round220-p2/`
  (pan220.mjs, render220.mjs, analyze220.py, gate220.sh — xem §2):
  `pan220a-results.json` (172.239 B, 11:39:52Z), `pan220b-results.json` (162.658 B,
  11:40:50Z), `pan220c-results.json` (188.093 B, 11:41:43Z),
  `pan220d-results.json` (226.995 B, 11:42:29Z),
  `render220-results.json` (6 spec, 6/6 OK, 11:38:55Z),
  `analyze220-results.txt` (đủ 4 lần + TÓM TẮT, 11:42:31Z),
  `r220-*.spec.json` (6 file, 11:38:43–11:38:55Z),
  `media/` (5 file: tone-stereo.wav `6b14a452`, tone-stereo-214.mp3 `de65b3bc`,
  vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa` — 4 file byte-identical với 219;
  vid-audio-8s.mp4 `7a880825` — 8,000 s, 204.136 B, byte-identical với 219),
  `out/` (6 mp4 render + 6 wav giải mã).
- Media gốc (read-only, không sửa): P1-213 `tone-stereo.wav`, `vid-audio.mp4`,
  `black.mp4`; P2-214 `tone-stereo-214.mp3`.
- Script đo (đầu-8 md5): pan220.mjs `7b023887`, render220.mjs `b5102030`,
  analyze220.py `b28a99e9`, gate220.sh `a350107e` (kiểm gate 3 W1 + DECODE).
- `.done`: `docs/PHASE9_ROUND220_P2_LIMITS.md.done` cạnh LIMITS — viết SAU
  KHI LIMITS đóng băng (bài học P4-213 .done STALE 86 s; P3-214 LIMITS cắt cụt —
  file này đã kiểm đủ §0–§9 + verdict trước khi ghi .done).

## §9. (q) + verdict

- **(q) đợt 220 (CHỈ theo chuỗi (q) đã đính chính của aggregate-219 bản parent —
  parent-219 = lần thứ 235 liên tiếp):**
  **T10-220 trước 235 → sau 236; điều phối-220 = 237; parent-220 trước 237 → sau 238.**
  Tổng điền sẵn GIỮ 26; đợt sạch GIỮ 17 (đợt 219 BỊ ĐIỀN SẴN lần thứ 26; trạng
  thái sạch của đợt 220 do T10-220/parent phán khi đóng).
- **Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN.** Parity preview↔render bằng media thật ĐẠT
  trên vid theo giới hạn đứng: vid cửa dài |Δ| ≤ **0,078 dB** trên 20/20 ô hợp
  lệ ngoài cửa sổ đầu (≤0,12 dB — ĐẠT với biên 0,042 dB; KHÔNG còn ô vô hiệu);
  tone stereo |Δ| max CHÍNH XÁC **0,050027 dB** ngoài cửa sổ đầu khi loại 3 ô
  dính loop-seam (54/56 ô ≤0,048 dB; 2 ô vượt giới hạn đứng 0,049 dB là lần a
  +0,049256 và lần b +0,050027 — CÙNG Ô mp3 pan −0,5 R, ô outlier của cả
  218/219 — cả hai vượt ≤0,0011 dB, TRONG mức chấp nhận ô đơn vượt ≤0,005 dB
  là nhiễu theo (d2)-219); 3 ô tone outlier thô (−0,190/−0,119/−0,075 dB) ĐÃ
  CHỨNG MINH là artefact loop-seam của media tone 4 s (mẫu thô §3.4), loại
  khỏi max theo cùng logic F-217-P2-1; cửa sổ đầu tone SẠCH cả 4 lần, cửa sổ
  đầu vid lần a có ramp −0,138 dB (loại theo quy tắc đứng, báo riêng); sweep 0
  dropout thực ×4 (luật đếm sau first sound); UI 5/5 ×4; không sửa code; unit
  22/22, tsc 0, vite build PASS. **Điều kiện:** (1) parent xem F-220-P2-1 (nợ
  phương pháp: tổng hợp media tone 8 s cho P2-221 để max tone không còn phụ
  thuộc may mắn drift đồng hồ); (2) parent xem F-220-P2-2 (ramp cửa sổ đầu vid
  lần a — theo dõi ở 221); (3) parent/T10 phán F-220-P2-3 (tsc chồng lấn cửa
  DECODE 88 s ngoài ý muốn — gate sạch lúc bắt đầu, cờ mở giữa lúc chạy; P2
  không tự kết luận 0 vi phạm cho mục DECODE); (4) P2-221 dùng tiếp
  vid-audio-8s.mp4 (không cần làm lại media vid).
  **Lưu ý parent:** nguồn quyết là aggregate-219 bản parent 71.967 B /
  `adb1513b` (kiểm md5 lúc mở đợt 11:38Z và trước khi viết LIMITS 11:54Z —
  ổn định); (r)-219 ghi sai boot đợt 220 (#161 — thực tế #162, F-220-P2-0);
  boot #162 xuyên suốt mọi phép đo, không reboot trong lúc làm việc; W1
  0 vi phạm (không có cửa W1 nào mở trong đợt 220 tính tới lúc đóng);
  DECODE-MEASURING gate chặn đúng 1 lần + tsc chồng lấn 88 s ngoài ý muốn
  (F-220-P2-3); mono đã dừng theo dõi, không có số mono mới.
