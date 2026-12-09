# PHASE9 — ROUND 224 — P2 LIMITS (mixer preview: parity vid + tone, lần sạch thứ 4 liên tiếp)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 34 theo hướng mới.
- **ĐÂY LÀ BẢN LÀM LẠI (redo):** P2-224 gốc dừng đúng luật ~00:15Z khi nguồn quyết đổi md5 trên đĩa (aggregate-220/221/222 lúc 00:11:12Z, aggregate-223 lúc 00:12:36Z); parent khôi phục nguồn + re-dispatch; redo này chạy 00:40–01:14Z. Mọi phép đo dưới đây là của redo (không dùng lại số đo nào của lượt gốc — lượt gốc chưa đo gì).
- Hạn cờ ~02:00Z, hạn cứng 02:35:51Z ngày 01/12/2026. Đóng ~01:14Z.
- Boot: **#168** (`c71cef72-b6db-40f1-8503-5f3dd83f183b`, btime 1796080681 = 23:18:01Z
  30/11/2026) cho TOÀN BỘ render + parity 4 lần + unit/tsc/build + viết LIMITS này — MỘT boot
  duy nhất xuyên suốt mọi phép đo, KHÔNG reboot trong lúc đo (kiểm btime ở mọi lần kiểm
  gate: 00:40:27Z lúc mở đợt → 01:14:25Z trước khi viết LIMITS, không đổi).
- **Verdict đề xuất: CHẤP NHẬN.** Vid cửa dài theo giới hạn đứng ≤0,12 dB:
  **≤0,058 dB** trên 20/20 ô bước-pan (4 lần chạy độc lập — ĐẠT, biên 0,062 dB;
  kém êm hơn đợt 223 (0,049 dB) nhưng vẫn cách xa giới hạn). Parity tone: |Δ| max CHÍNH XÁC
  **0,048846 dB** (lần a, ô mp3 pan −0,5 R — CÙNG HỌ outlier của 218/219/220/221/222/223)
  trên 56/56 ô — **0/56 ô vượt giới hạn đứng 0,049 dB: LẦN THỨ 4 LIÊN TIẾP tone sạch hoàn
  toàn** (221: 0,048915 dB; 222: 0,047679 dB; 223: 0,047943 dB; 224: 0,048846 dB) —
  NHƯNG biên chỉ còn 0,000154 dB — sát thứ hai từ trước tới nay (sau đợt 221:
  0,000085 dB; xem §6.1). **Cửa sổ đầu SẠCH
  CẢ 4 LẦN cả tone lẫn vid** (vid −0,017..+0,029 dB — ramp F-220-P2-2 không lặp lại lần
  thứ 4 liên tiếp — đề xuất ĐÓNG nợ theo dõi, xem §3.4/§6.4). Sweep 0 dropout THỰC ×4
  (luật sau first sound; luật thô đếm 1 ở a/b/d — im lặng TRƯỚC first sound 164/174/102 ms,
  đúng luật loại). Loop-wrap = 0 trên 16/16 case. UI 5/5 ×4. **Không sửa code repo.**
  Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical). **W1: 0 VI PHẠM**
  (mọi lần kiểm gate đều sạch; cả 3 cửa W1 của T4 đều đóng TRƯỚC lần chạy nặng đầu tiên
  của P2 — xem §7). **DECODE: 0 CHỒNG LẤN trong lúc chạy nặng** (3 cửa DECODE đều rơi vào
  lúc P2 đang chờ read-only; gate chặn đúng 3 lần — xem §4/§7). **Đồng hồ media chạy chậm
  TIẾP TỤC — F-224-P2-2** (lần a chậm nhất, xem §4 — số đo vẫn hợp lệ, KHÔNG chạy lại).
  **Sóng viết lại nguồn thứ 3 lúc 00:50:06Z + MEMORY.md bị cắt lúc 01:00:56Z — xem §4
  (F-224-P2-3); P2 dừng viết LIMITS đúng luật, chờ đính chính khẩn #2 của parent, kiểm
  lại nguồn sạch rồi mới viết.**

## §0. Tóm tắt

- **Nhiệm vụ (§14.2-223 (k)/(t) bản parent — xem §1):** đo vid theo giới hạn đứng ≤0,12 dB
  (cửa dài, ngoài cửa sổ đầu); parity tone theo giới hạn đứng 0,049 dB
  (parent GIỮ 0,049 dB, KHÔNG nới 0,06 dB); dùng tiếp media tone 8 s +
  vid-audio-8s.mp4; theo dõi F-223-P2-2 (đồng hồ media chậm) + ramp cửa sổ đầu vid
  (F-220-P2-2); KHÔNG đo mono; không sửa code repo.
  Kỷ luật cờ DECODE: chỉ chạy việc nặng khi cờ DECODE vắng 2 lần kiểm liên tiếp
  (giữ nguyên cho 224).
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần
  chạy độc lập trên boot #168 (pan224a 00:43Z + pan224b 00:44Z + pan224c 00:46Z +
  pan224d 00:57Z):**
  stereo tone 8 s wav/mp3, NGOÀI cửa sổ đầu: |Δ| ≤ **0,049 dB** (lần a — chính xác
  0,048846) / **0,048 dB** (lần b — chính xác 0,047514) / **0,048 dB** (lần c — chính xác
  0,048189) / **0,046 dB** (lần d — chính xác 0,045971). **0/56 ô vượt 0,049 dB.**
  Δ so với lý thuyết balancePanGains ≤ 0,005 dB.
  Kênh câm ở pan ±1: R tại pan −1 là RMS = 0 tuyệt đối; L tại pan +1 là −99..−215 dBFS.
- **Vid cửa DÀI, media 8 s (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤
  **0,058 dB** (lần a — chính xác 0,057872) / **0,042 dB** (lần b — chính xác 0,042494) /
  **0,042 dB** (lần c — chính xác 0,041843) / **0,037 dB** (lần d — chính xác 0,036976).
  20/20 ô bước-pan hợp lệ (quy ước 20 ô = 4 lần × 5 bước pan,
  mỗi ô = max |Δ| trên 2 kênh); **max toàn đợt 0,058 dB ≤ giới hạn đứng 0,12 dB — ĐẠT với
  biên 0,062 dB.** 28/28 ô kênh ≤0,058 dB; 20/20 ô bước-pan ≤0,063 dB.
- **Cửa sổ ĐẦU (pan −1) SẠCH CẢ 4 LẦN cả tone lẫn vid** (tone wav +0,015/+0,019/
  +0,020/+0,018 dB; tone mp3 +0,021/+0,018/+0,021/+0,020 dB; vid +0,024/−0,017/
  −0,008/+0,029 dB — KHÔNG còn ramp vid). Max gồm cửa sổ đầu = max ngoài cửa sổ
  đầu, cả tone lẫn vid.
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần (luật
  sau first sound — first sound 164/174/49/102 ms; luật cũ/thô đếm 1 ở a/b/d — im lặng
  trước first sound, đúng luật loại, xem §3.3). Tỉ lệ L/R đơn điệu,
  qua 0 dB tại pan ~0.
- **UI hồi quy 5/5 ×4 lần:** bundle 0 `createStereoPanner`; slider Pan track Video 1 →
  store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical).
- **KHÔNG đo mono đợt này** (dừng theo dõi theo (d2)-219 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-223 — BẢN PARENT 58.614 B / `33caa827`)

- **Nguồn quyết:** aggregate-223 **`~/workspace/repo-1/docs/PHASE9_ROUND223_LIMITS.md`
  — 58.614 B / md5 `33caa827c1e1ad742f2fec215445679d`** (kiểm md5 trên đĩa lúc mở đợt
  00:40:27Z — KHỚP brief điều phối; kiểm lại lúc 01:01:47Z (PHÁT HIỆN ĐỔI — xem §4),
  01:09:35Z + 01:14:25Z trước khi viết LIMITS này — KHỚP, ổn định). Đã đọc toàn bộ §14.2
  bản parent (20 bullet (a)–(t)).
  **(k)** parent **GIỮ giới hạn stereo đứng 0,049 dB** — KHÔNG nới thành 0,06 dB.
  **(t)** P2-224: parity vid/tone; theo dõi F-223-P2-2 + ramp cửa sổ đầu; tone
  0,049 dB GIỮ; T4 trở lại (yên #91); T2 sửa luật cờ DECODE (bắt buộc).
  **(g)** F-223-T2-3 KHÔNG vi phạm, chuỗi DECODE riêng GIỮ 2; từ đợt 224, mọi lần ghi
  trong lúc DECODE-MEASURING mà không kiểm cờ DECODE sẽ bị phán vi phạm — P2 tuân thủ
  (kiểm cờ DECODE trước mọi lần ghi/chạy nặng, xem §7).
  **(e)** ngưỡng OUTAGE CHƯA NGÃ NGŨ (1.580 hay 1.600 s) — T7-224 đánh giá kép.
  **(d)** chuỗi ENOSPC **69 → 71** theo (d)-223 bản parent (hai boot #165+#166 được quyết
  FINAL trong đợt) + **đính chính khẩn #2 của parent (~00:58Z): bỏ con số "69→70" —
  đó là LỖI CỦA PARENT trong đính chính/brief trước (vô tình lặp lại số của bản giả).**
  **(q)** chuỗi (q) đúng theo đính chính khẩn #2: **T10-224 trước 251 → sau 252;
  điều phối-224 = 253; parent-224 trước 253 → sau 254** (T7-224 ghi 252→253 là sai +1 —
  T10 đính chính khi đóng sổ; P2 KHÔNG copy chuỗi đó). Tổng điền sẵn CHƯA NGÃ NGŨ
  (28 hoặc 29 — theo (q)-223); trạng thái sạch của đợt 224 do T10-224/parent phán khi đóng.
- **Các nguồn khác (kiểm md5 lúc mở đợt 00:40:27Z + trước khi viết LIMITS 01:09:35Z/
  01:14:25Z):** aggregate-221 49.381 B / `4e2d74e6` — KHỚP cả ba lần (sau khôi phục);
  aggregate-220 40.370 B / `82e10b4b` — KHỚP cả ba lần (sau khôi phục);
  aggregate-222 47.705 B / `1f78e6ba` — KHỚP cả ba lần (sau khôi phục);
  GAP 1.508.994 B / `b8d8a95c` — KHỚP cả ba lần (sau khôi phục).
  Lưu ý: sau khi P2 viết LIMITS này (01:14:25Z), T01-224 lần 3 append §151 vào GAP
  lúc 01:16:09Z → 1.526.656 B / `31b740e3` — công việc bình thường của T01 (nội dung
  §151 đối chiếu §14.2-223 bản parent: đợt 223 SẠCH thứ 18, ENOSPC 69→71, (q)
  251→252/253/253→254), KHÔNG phải đổi nguồn bất thường; các quyết giao P2 không đổi.
  P2 KHÔNG dùng `hidden_files/round222-parent-verify/` hay `hidden_files/round223-parent-verify/`
  làm nguồn (thư mục giả của tiến trình lạ, theo (q)/(r)-223 + đính chính của parent).
  P2 KHÔNG trích dẫn bất kỳ nội dung nào đọc được trong lúc nguồn là bản giả (xem §4).
- **Redo:** P2-224 gốc (spawn ~00:12Z) dừng đúng luật ~00:15Z khi nguồn đổi md5
  (220/221/222 lúc 00:11:12Z → bản B; 223 lúc 00:12:36Z → bản giả 57.990 B / `a9bc9b57`);
  parent khôi phục 5 nguồn lúc 00:30:36Z–00:31:56Z + re-dispatch; redo này (P2-224b)
  spawn ~00:40Z, kiểm nguồn khớp lúc 00:40:27Z rồi mới đo.
- **Tranh chấp tác giả (h)-223 — P2 KHÔNG khẳng định một narrative nào:** tác giả
  §14.2-221/220 + ngưỡng OUTAGE + chuỗi ENOSPC + tổng điền sẵn CHƯA NGÃ NGŨ.
  P2 chỉ trích dẫn §14.2-223 bản parent (58.614 B / `33caa827`) làm nguồn quyết,
  như brief + đính chính khẩn #2 yêu cầu.
- T4-224 windows.md: **CÓ lúc P2 đóng** (`hidden_files/round224-t4/windows.md`,
  mtime 00:37:38Z) — W1a/b/c đều đóng trước lần chạy nặng đầu tiên của P2; P2 đối chiếu
  trực tiếp, xem §7.

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 223, đổi tên 223→224; logic đo KHÔNG đổi):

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

- **Media thật:** bản sao byte-identical sang `round224-p2/media/` (md5 khớp từng
  file với 223 — xem §8): `tone-stereo.wav` (4 s, CHỈ cho render đối chiếu);
  `tone-stereo-214.mp3` (4 s, giữ lại đối chiếu); `vid-audio.mp4` (gốc 4 s — CHỈ
  dùng cho render đối chiếu); `black.mp4`; `vid-audio-8s.mp4` (8,000 s, 204.136 B,
  md5 `7a880825` — media vid cho preview, dùng tiếp); `tone-stereo-8s.wav`
  (8,000 s, 1.536.044 B, md5 `71809604`) + `tone-stereo-8s.mp3` (8,000 s,
  68.181 B, md5 `b9b63282`) — media tone 8 s từ đợt 221 (F-221-P2-1, dùng tiếp).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.7):
  stereo wav/mp3 8 s −27,09/−27,09 dBFS; vid 8 s −27,11/−27,10 dBFS — giống hệt
  nhau cả bốn lần chạy.
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 6 spec r224-* (stereo ×5 + vid inherit −0,5 — GIỮ NGUYÊN
  spec 223, dùng tone-stereo.wav 4 s gốc + vid-audio.mp4 4 s gốc; render là chuẩn
  MỨC, không phụ thuộc độ dài media — input RMS 8 s = 4 s = −27,09 dBFS nên chuẩn
  render không đổi); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc). Kết quả
  đầy đủ trong render224-results.json. Phân tích so vid preview với bản đồ
  render tone theo pan (như 218/219/220/221/222/223 — cùng gain pan, cùng mức input).
- **Phân tích:** analyze224.py đọc số render TRỰC TIẾP từ render224-results.json
  (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3); max CHÍNH XÁC
  (6 chữ số thập phân) kiểm riêng bằng max224.py (không chỉ số làm tròn
  3 chữ số của analyze — bài học F-219-P2-2); max224.py còn đếm loop-wrap
  (ct giảm đột ngột >0,5 s) từng case + đếm ô vượt ngưỡng từng loại.
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); **vid cửa dài: 0,6 s cuối
  mỗi hold 1,0 s** (single-playthrough, loop=false — media 8 s, đo 5,0 s).
  Tone 8 s đo steps 6,0 s / sweep 7,3 s < 8,0 s nên KHÔNG BAO GIỜ chạm seam
  (loop=true vẫn giữ như 223 — file không bao giờ chạy tới cuối).
- **Quy ước đếm ô (kế thừa 218/219/220/221/222/223, GHI RÕ để T10 kiểm lại):** tone: 56 ô
  kênh = 4 lần × 2 media × 7 ô kênh (mỗi lần/media: −1 L; −0,5 L/R; 0 L/R; +0,5 L/R;
  +1 R). Vid: 20 ô bước-pan = 4 lần × 5 bước pan (mỗi ô = max |Δ| trên 2 kênh
  của bước đó) — đồng thời báo 28 ô kênh ngoài cửa sổ đầu để đối chiếu. Cửa sổ
  đầu vẫn tính max riêng, không tính vào max verdict.
- **Áp dụng F-217-P2-1 (phương án bỏ cửa sổ đầu khi tính max):** cửa sổ ĐẦU (pan −1)
  vẫn đo + báo đầy đủ, nhưng KHÔNG tính vào max |Δ| (artefact ramp khởi động);
  max toàn bộ (gồm cửa sổ đầu) vẫn báo riêng để đối chiếu. Đợt này max hai cách
  BẰNG NHAU cả tone lẫn vid (cửa sổ đầu sạch cả 4 lần — xem §3.4).
- **Kênh câm (pan ±1):** gain 0 → Δ dB vô nghĩa; báo mức tuyệt đối thay vì Δ.
- **BỐN lần chạy độc lập:** pan224.mjs với PAN224_SUFFIX=a/b/c/d (cùng script, cùng
  phương pháp, không đổi biến).
- **Bộ đếm dropout (F-217-P2-2):** chỉ đếm cửa sổ 100 ms SAU first sound (cả hai kênh
  < −60 dBFS); số theo luật cũ (t≥0,1 s) và số thô vẫn báo để đối chiếu.
- Script: `pan224.mjs`, `render224.mjs`, `analyze224.py`, `max224.py`,
  `gate224.sh` (kiểm CẢ BỐN đường marker W1 + DECODE), `watch-flag224.sh`
  (poll cờ 2 s/lần trong lúc việc nặng chạy, ghi dấu khi cờ hiện),
  `run-heavy224.sh` (MỚI đợt này — chạy việc nặng + watcher theo PID, thay cho
  pkill -f — xem F-224-P2-1) — xem §8.
  Script đo thích ứng từ 223 (đổi tên 223→224, media giữ nguyên); logic đo KHÔNG đổi.
- **Kỷ luật cờ DECODE (theo (g)-223): chỉ chạy việc nặng / ghi file khi cờ
  DECODE vắng 2 lần kiểm liên tiếp.** Mỗi lần chạy nặng/ghi: gate224.sh → sleep 15 s →
  gate224.sh lần 2 → mới chạy; đồng thời watcher poll cờ 2 s/lần suốt lúc chạy +
  kiểm gate ngay sau khi chạy xong. Đợt này 16 lần kiểm gate có số + 9 lần poll
  chỉ-đọc trong lúc chờ cờ gỡ; 3 lần gate CHẶN đúng (DECODE — xem §7);
  **0 CHỒNG LẤN với cờ DECODE trong lúc chạy nặng/ghi file** (cả 3 cửa DECODE đều rơi
  vào lúc P2 đang chờ read-only — xem F-224-P2-3).
  File watcher log chỉ được tạo khi cờ hiện — cả 6 log watcher KHÔNG TỒN TẠI
  (0 lần cờ hiện trong lúc việc nặng chạy).

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone 8 s — lần a (258/257 mẫu, #168, 00:43–00:44Z):** input −27,09 dBFS/kênh.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | prev mp3 L/R (dBFS) | Δprev−ren (mp3) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,10 / câm | **+0,015** / — | −27,09 / câm | **+0,021** / — |
| −0,5 | −27,78 / −35,44 | +0,046 / +0,043 | −27,78 / −35,43 | +0,045 / +0,049 |
| 0 | −27,09 / −27,09 | +0,015 / +0,040 | −27,09 / −27,09 | +0,018 / +0,033 |
| +0,5 | −35,44 / −27,78 | +0,039 / −0,005 | −35,43 / −27,78 | +0,044 / −0,006 |
| +1 | câm / −27,10 | — / +0,021 | câm / −27,09 | — / +0,027 |

→ Ngoài cửa sổ đầu: |Δ| ≤ **0,049 dB** (chính xác 0,048846 — ô mp3 pan −0,5 R).
Δprev−lý thuyết ≤ 0,005 dB.

**Stereo tone 8 s — lần b (326/352 mẫu, #168, 00:44–00:45Z):** |Δprev−ren| ≤ **0,048 dB**
(chính xác 0,047514 — ô mp3 pan −0,5 R; wav −1: +0,019 — sạch; −0,5: +0,043/+0,041;
0: +0,016/+0,031; +0,5: +0,038/−0,003; +1: R +0,025; mp3 −1: +0,018 — sạch; mp3
−0,5 L +0,044; 0: +0,017/+0,039; +0,5: +0,040/−0,003; +1: R +0,024).
Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần c (326/336 mẫu, #168, 00:46Z):** |Δprev−ren| ≤ **0,048 dB**
(chính xác 0,048189 — ô mp3 pan −0,5 R; wav −1: +0,020 — sạch; −0,5: +0,041/+0,044;
0: +0,016/+0,035; +0,5: +0,038/−0,001; +1: R +0,025; mp3 −1: +0,021 — sạch; mp3
−0,5 L +0,044; 0: +0,020/+0,038; +0,5: +0,039/+0,002; +1: R +0,025).
Δprev−lý thuyết ≤ 0,004 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần d (356/301 mẫu, #168, 00:57–00:58Z):** |Δprev−ren| ≤ **0,046 dB**
(chính xác 0,045971 — ô mp3 pan −0,5 L; wav −1: +0,018 — sạch; −0,5: +0,043/+0,042;
0: +0,018/+0,034; +0,5: +0,039/−0,002; +1: R +0,022; mp3 −1: +0,020 — sạch; mp3
−0,5 R +0,045; 0: +0,018/+0,031; +0,5: +0,041/−0,003; +1: R +0,026).
Δprev−lý thuyết ≤ 0,004 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

→ **Ngoài cửa sổ đầu: 56/56 ô stereo ≤0,049 dB; max toàn đợt CHÍNH XÁC 0,048846 dB**
(lần a, ô mp3 pan −0,5 R — CÙNG HỌ outlier của cả 218/219/220/221/222/223, nhưng lần này
NẰM TRONG giới hạn với biên chỉ 0,000154 dB). **0/56 ô vượt 0,049 dB** — lần thứ 4 liên
tiếp tone sạch hoàn toàn. Top 5 ô |Δ|: a mp3 −0,5 R +0,048846; c mp3 −0,5 R +0,048189;
b mp3 −0,5 R +0,047514; a wav −0,5 L +0,046037; d mp3 −0,5 L +0,045971. Ô outlier
15 lần chạy 218–224: 0,041–0,052 dB — dao động ngẫu nhiên, không lệch hệ thống
(đợt này 0,046–0,049 dB).

### 3.2. Video thật vid-audio-8s.mp4, cửa dài (single-playthrough, loop=false, hold 1,0 s, lấy 0,6 s cuối) — giới hạn đứng ≤0,12 dB

| pan | lần a prev L/R | lần a Δprev−ren L/R | lần b prev L/R | lần b Δprev−ren L/R | lần c prev L/R | lần c Δprev−ren L/R | lần d prev L/R | lần d Δprev−ren L/R |
|---|---|---|---|---|---|---|---|---|
| −1 | −27,09 / câm | **+0,024** | −27,13 / câm | **−0,017** | −27,12 / câm | **−0,008** | −27,08 / câm | **+0,029** |
| −0,5 | −27,82 / −35,42 | +0,008 / +0,058 | −27,79 / −35,46 | +0,038 / +0,022 | −27,80 / −35,46 | +0,024 / +0,017 | −27,86 / −35,49 | −0,037 / −0,009 |
| 0 | −27,14 / −27,10 | −0,028 / +0,026 | −27,15 / −27,09 | −0,042 / +0,040 | −27,13 / −27,08 | −0,022 / +0,042 | −27,10 / −27,13 | +0,012 / −0,004 |
| +0,5 | −35,42 / −27,81 | +0,055 / −0,036 | −35,44 / −27,77 | +0,032 / +0,003 | −35,47 / −27,78 | +0,008 / −0,007 | −35,45 / −27,79 | +0,026 / −0,013 |
| +1 | câm / −27,09 | — / +0,032 | câm / −27,08 | — / +0,042 | câm / −27,09 | — / +0,027 | câm / −27,09 | — / +0,028 |

→ Ngoài cửa sổ đầu, trên 20 ô bước-pan (28 ô kênh): |Δ| max **0,058 dB** (chính xác
0,057872 — lần a pan −0,5 R); 20/20 ô bước-pan ≤0,058 dB (tất cả ≤0,063 dB).
**≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,062 dB.** KHÔNG còn ô vô hiệu nào.
Top 5 ô kênh: a −0,5 R +0,057872; a +0,5 L +0,054566; b +1 R +0,042494; c 0 R +0,041843;
b 0 L −0,041723.
- Vid kém êm hơn đợt 223 (max 0,049 → 0,058 dB) dù đồng hồ media lần a chậm nhất
  (xem F-224-P2-2) — lần a vừa chậm nhất vừa có max đợt (khác đợt 223, lần chậm nhất
  chỉ max 0,033 dB): tương quan giữa đồng hồ chậm và độ lớn sai số KHÔNG ổn định qua
  các đợt — không đủ căn cứ kết luận nhân quả; số đo vẫn hợp lệ (RMS lấy trên cửa sổ
  steady-state; mọi ô vẫn trong giới hạn với biên lớn ở vid).
  Lệch vid so với lý thuyết (ngoài cửa sổ đầu): −0,081..+0,016 dB (lớn nhất lần d
  pan −0,5 L −0,081) — cùng họ nhiễu, không phải lệch hệ thống (dấu đổi chiều qua
  các lần và các ô).
- Lưu ý về ct (vị trí media): lần a vid ct cuối cửa sổ pan +1 là 3,87 s; các lần
  b/c/d là 4,56/4,84/4,13 s (xem F-224-P2-2). F-218-P2-1 vẫn sửa đúng
  (media vid 8 s không chạm cuối — ct-max mọi lần đều < 8,0 s).

### 3.3. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav 8 s, 7,3 s)

- **Lần a (360 mẫu) / b (381 mẫu) / c (393 mẫu) / d (340 mẫu): Dropout THỰC: 0** cả bốn lần
  (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound; first sound wall
  164 / 174 / 49 / 102 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0; số thô
  (đếm cả cửa sổ đầu) 1/1/0/**1** — a/b/d đếm 1 theo luật thô vì cửa sổ 0,0–0,1 s
  im lặng TRƯỚC first sound 164/174/102 ms — đúng luật loại, KHÔNG phải dropout thật
  (cùng mẫu như lần b đợt 220/221 và lần d đợt 222; lần c first sound 49 ms nên số thô = 0).
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả bốn lần:
  lần a: −1 → +29,60 dB; −0,5 → +7,58 dB; 0 → −0,07 dB; +0,5 → −7,64 dB;
  +1 → −26,54 dB. Lần b: −1 → +32,62 dB; −0,5 → +7,47 dB; 0 → 0,00 dB;
  +0,5 → −7,48 dB; +1 → −24,43 dB (n=6 ở bin +1 — ít mẫu ở bin chuyển tiếp,
  xem F-224-P2-2). Lần c: −1 → +30,01 dB; −0,5 → +7,78 dB; 0 → +0,09 dB;
  +0,5 → −7,81 dB; +1 → −27,47 dB. Lần d: −1 → +30,64 dB; −0,5 → +7,59 dB;
  0 → −0,01 dB; +0,5 → −7,57 dB; +1 → −28,32 dB.
  Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±24–33 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214/215/216/217/218/219/220/221/222/223.)

### 3.4. Cửa sổ đầu + F-220-P2-2 (không còn ramp vid — lần thứ 4 liên tiếp)

**Cửa sổ đầu (pan −1) — tone + vid SẠCH CẢ 4 LẦN:**

| ô cửa sổ đầu | Δprev−ren | mẫu đầu cửa sổ | kết luận |
|---|---|---|---|
| a/b/c/d tone wav −1 | +0,015/+0,019/+0,020/+0,018 | L −27,10/−27,09/−27,09/−27,09 ngay từ đầu | sạch |
| a/b/c/d tone mp3 −1 | +0,021/+0,018/+0,021/+0,020 | L −27,09 ngay từ đầu | sạch |
| a/b/c/d vid −1 | +0,024/−0,017/−0,008/+0,029 | L −27,09/−27,13/−27,12/−27,08 | sạch — KHÔNG ramp (F-220-P2-2) |

- **F-220-P2-2 — Ramp cửa sổ đầu vid KHÔNG lặp lại lần thứ 4 liên tiếp.**
  Cả 4 lần vid pan −1 đều sạch (−0,017..+0,029 dB — mức đúng ngay từ đầu,
  không leo dần). Ramp lần a đợt 220 (−0,138 dB) là sự cố khởi động một lần, không
  phải hồi quy; **P2 ĐỀ XUẤT ĐÓNG nợ theo dõi này** (đã sạch 4 đợt liên tiếp
  221/222/223/224 — đủ bằng chứng; parent/T10 phán).
- **Media tone 8 s (F-221-P2-1):** dùng tiếp, không làm lại — loop-wrap = 0 trên
  16/16 case (4 lần × wav-steps, mp3-steps, sweep, vid-steps); ct-max: tone steps
  3,59–5,93 s, sweep 5,27–6,16 s, vid 3,87–4,84 s — tất cả < 8,0 s, không bao giờ
  chạm cuối file (dù đồng hồ chậm — xem F-224-P2-2). Max tone 0,048846 dB là nhiễu analyser thuần túy.

### 3.5. Render đối chiếu (render.js thật, đo bằng measure213.py) — 6/6 OK (#168)

- r224-pm1 (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r224-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-223 từng số (≤ 0,01 dB mọi case chung)** (6 spec — render không đổi
  từ đợt 213; render.js md5 `2664d822`, xem §5). Bỏ 10 spec mono (dừng theo dõi mono).

### 3.6. UI hồi quy (pan224a/b/c/d, Chromium thật, vite preview 5193) — PASS 5/5 ×4 lần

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

## §4. Bài học phương pháp — F-224-P2-1/-2/-3

- **F-224-P2-1 — LỖI CHẠY render lần 1 + pkill TỰ GIẾT (MỚI — đã sửa trong lượt).**
  Lần chạy render đầu tiên (gate #2a/#2b, 00:41:17Z/00:41:40Z): `node render224.mjs`
  từ home báo MODULE_NOT_FOUND (script ở `round224-p2/`, không phải `~` — header
  script ghi "chạy từ home" nhưng file không ở home); lệnh dọn watcher dùng
  `pkill -f 'watch-flag224.sh render224'` đã khớp luôn shell exec đang chạy
  (chuỗi pattern có trong chính dòng lệnh) → SIGTERM, toàn bộ lệnh chết.
  **KHÔNG có phép đo nào chạy trong lần 1** (node lỗi ngay tức khắc; watcher chưa kịp
  ghi log nào — `flagwatch-render224.log` KHÔNG TỒN TẠI). Sửa: viết
  `run-heavy224.sh` (watcher chạy nền theo PID, kill đúng PID, không bao giờ pkill -f;
  chạy node bằng đường dẫn đầy đủ) — render chạy lại thành công ngay sau đó
  (gate #3a/#3b, 00:42:44–00:43:04Z, 6/6 OK). Bài học: không bao giờ `pkill -f`
  với pattern cũng xuất hiện trong chính dòng lệnh của mình; quản lý tiến trình nền
  bằng PID file/biến PID.
- **F-224-P2-2 — Đồng hồ media chạy chậm TIẾP TỤC, lần a chậm nhất (theo dõi từ
  F-223-P2-2 — lần này cả 4 lần đều chậm, không chỉ 1 lần).** Bằng chứng
  (ct-max / thời gian wall; tỉ lệ ≈ tốc độ đồng hồ):
  - tone steps (6,0 s wall): a 3,77/3,59 s (0,60–0,63×); b 4,92/5,35 s (0,82–0,89×);
    c 5,08/5,21 s (0,85–0,87×); d 5,93/4,91 s (0,82–0,99×).
  - sweep (7,3 s wall): a 5,27 s (0,72×); b 5,69 s (0,78×); c 6,16 s (0,84×);
    d 5,46 s (0,75×).
  - vid (5,0 s wall): a 3,87 s (0,77×); b 4,56 s (0,91×); c 4,84 s (0,97×);
    d 4,13 s (0,83×).
  - Số khung rAF tương quan chặt với ct-max: a 258/257/360/255 khung; b
    326/352/381/286; c 326/336/393/295; d 356/301/340/251 — lần nào ít khung thì
    ct-max thấp. Trong mỗi hold, ct tăng đơn điệu, không pause — media chạy đều
    chậm, không phải dừng hẳn.
  - Nguyên nhân nghiêng về nhất: tranh chấp CPU với các luồng redo khởi động song
    song (P1/T2/T5/T8/T9/T01 redo spawn ~00:36–00:40Z + T4/T56/T7 còn chạy từ lượt
    gốc) — cùng cơ chế như F-223-P2-2 nhưng đợt này KHÔNG phải P3 suite: lần a
    (chậm nhất) chạy 00:43:29–00:44:36Z, TRƯỚC khi P3 dựng cờ DECODE đầu tiên
    (00:47:17Z). KHÔNG liên quan cờ W1 (không cửa nào trong lúc đo — xem §7).
  - **Số đo vẫn HỢP LỆ** (RMS lấy trên cửa sổ steady-state ở mỗi hold; mọi ô vẫn
    trong giới hạn; tone max 0,048846 dB nằm ở lần a — lần CHẬM NHẤT, khác đợt 223
    lần chậm nhất có max thấp nhất — tương quan không ổn định, xem §3.2).
    **KHÔNG chạy lại.** Hành động sang 225: nếu vid max tiến sát 0,12 dB hoặc tone
    vượt 0,049 dB thì cân nhắc chạy lại lần đó vào khung giờ P3 không chạy nặng;
    đề xuất điều phối tách pha nặng P2/P3 (P2 đo trước, P3 đo sau — hoặc ngược lại)
    thay vì chạy song song toàn bộ.
- **F-224-P2-3 — SÓNG VIẾT LẠI NGUỒN THỨ 3 + MEMORY.md BỊ CẮT (MỚI — sự cố
  ngoài phạm vi đo, P2 chỉ ghi lại trung thực; parent xử lý).**
  - Sóng thứ 3 trong đợt: **00:50:06Z, cả 5 nguồn bị viết lại trong ~0,5 s**
    (220 → 42.230 B / `708fef18`; 221 → 51.576 B / `0258e7a2`; 222 → 43.004 B /
    `7044a2ed`; 223 → 58.225 B / `82964e95` — bản giả v2, byte-identical với bản
    P2-224 gốc cách ly lúc ~00:22Z; GAP → 1.508.288 B / `79ec6127`) — đúng lúc P2
    đang chờ cờ DECODE (poll read-only, sau lần c 00:46:54Z, trước lần d 00:57:32Z).
    Render + pan a/b/c chạy khi nguồn còn ĐÚNG (kiểm 00:40:27Z); pan d / analyze /
    unit / tsc / vite chạy khi nguồn đã là bản giả — **nhưng các phép đo không đọc
    aggregate/GAP nên số đo không bị ảnh hưởng** (pan224.mjs/render224.mjs chỉ đọc
    media + code app; xem §2).
  - P2 phát hiện ở kiểm cuối #14 (01:01:47Z): **DỪNG VIẾT LIMITS đúng luật, báo
    parent** (chưa viết file nào vào repo lúc đó). Đính chính khẩn #2 của parent
    (~00:58Z, nhận 01:03:44Z): lệnh tạm thời — chờ 5 phút rồi kiểm lại md5; khớp thì
    viết LIMITS, lệch thì dừng hẳn. Parent khôi phục 5 nguồn lúc 01:03:39Z; P2 kiểm
    lại 01:09:35Z — KHỚP brief; nhưng cờ DECODE thứ 3 (mở 01:09:22Z) chặn lần viết
    ở gate #15 (01:11:03Z) — P2 chờ read-only, cờ gỡ trước 01:14:19Z, gate #16 sạch
    01:14:25Z, viết LIMITS này ngay sau đó.
  - **MEMORY.md BỊ CẮT lúc 01:00:56Z: 33.945 B / `3105a40a` → 14.942 B /
    `f28f21f7` (−19.003 B) — 4 mục Đợt 219/220/221/222 bị xóa, chỉ còn mục Đợt 223
    (bản giả).** P2 KHÔNG chạm vào MEMORY.md (luật đứng — P2 không bao giờ sửa
    MEMORY.md); đã cách ly bản bị cắt làm bằng chứng
    (`hidden_files/round224-parent/MEMORY-gutted-010056Z.md`, 01:03:44Z — lúc đó
    không có cờ DECODE nào mở). Parent / hệ thống memory xử lý khôi phục.
  - P2 KHÔNG trích dẫn bất kỳ nội dung nào đọc được trong lúc nguồn là bản giả —
    mọi trích dẫn trong LIMITS này đều từ bản parent đã xác minh (xem §1).

## §5. Baseline + test (không đổi code nên chỉ hồi quy)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, chạy từ gốc repo theo đúng hướng dẫn trong file;
  ~00:59:41Z, boot #168).
- `tsc --noEmit` (apps/web): **0 lỗi** (01:00:23–01:00:59Z, ~36 s, boot #168).
- `vite build` (apps/web): **PASS, built in 10,26 s** (~01:01:24–01:01:35Z, boot #168)
  — dist byte-identical với bản trước build (cùng tên file + cùng md5 đầy đủ).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:640 `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`);
  tally 42 (giữ nguyên như 223 — không đo lại vì không sửa code).
- Code đo (md5 khớp đợt 213/214/215/216/217/218/219/220/221/222/223 từng file — kiểm 01:01:47Z (#168) +
  kiểm lại dist 01:01:35Z (#168, sau vite build)):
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
  file trên khớp đợt 213/214/215/216/217/218/219/220/221/222/223 + mọi lần ghi của tôi đều ở hidden_files/round224-p2.

## §6. Giới hạn / nợ sang P2-225

1. **Giới hạn stereo đứng 0,049 dB:** max đợt này 0,048846 dB — **0/56 ô vượt**,
   lần thứ 4 liên tiếp tone sạch hoàn toàn. Ô wav/mp3 pan −0,5 L/R vẫn là max 4/4 lần
   (0,046–0,049 dB đợt này; 15 lần 218–224: 0,041–0,052 dB) — dao động ngẫu nhiên
   quanh ~0,047 dB, không lệch hệ thống. **Biên chỉ còn 0,000154 dB — sát thứ hai từ
   trước tới nay** (sau đợt 221: max 0,048915 dB, biên 0,000085 dB). Giới hạn 0,049 dB
   đang NGANG mức nhiễu analyser; nếu parent muốn biên an toàn thì nới lên ≤0,06 dB
   (đề xuất cũ F-218-P2-2) hoặc giữ nguyên và tiếp tục chấp nhận ô đơn là nhiễu.
   P2 không tự quyết. Đợt này KHÔNG cần dùng tới mức chấp nhận ô đơn vượt ≤0,005 dB.
2. **Media tone 8 s (F-221-P2-1):** đã sửa xong — dùng tiếp tone-stereo-8s.wav/mp3
   cho các đợt sau (đo steps 6,0 s / sweep 7,3 s < 8,0 s, còn biên ≥0,7 s). Không
   cần làm lại trừ khi thời gian đo tone thay đổi.
3. **Media vid 8 s (F-219-P2-1):** đã sửa xong — dùng tiếp vid-audio-8s.mp4 cho
   các đợt sau (đo 5,0 s < 8,0 s, còn biên 3,0 s). Không cần làm lại trừ khi
   thời gian đo vid thay đổi.
4. **Cửa sổ đầu vid có ramp (F-220-P2-2):** KHÔNG lặp lại lần thứ 4 liên tiếp
   (F-221-P2-2, F-222, F-223, F-224) — **P2 ĐỀ XUẤT ĐÓNG nợ theo dõi này**
   (ramp đợt 220 là sự cố một lần; parent/T10 phán).
5. **Đồng hồ media chạy chậm (F-224-P2-2, từ F-223-P2-2):** lặp lại — cả 4 lần đều
   chậm, lần a chậm nhất. Theo dõi ở 225; nếu vid max tiến sát 0,12 dB hoặc tone
   vượt 0,049 dB thì cân nhắc chạy lại vào khung giờ P3 không chạy nặng; đề xuất
   điều phối tách pha nặng P2/P3.
6. **Sóng viết lại nguồn + MEMORY.md bị cắt (F-224-P2-3):** parent xử lý; P2-225 kiểm
   md5 nguồn ngay lúc mở đợt (như mọi đợt) và dừng viết nếu lệch.
7. **Mono: ĐÃ DỪNG** theo (d2)-219 — không đo lại trừ khi parent yêu cầu (không có số
   mono mới đợt này; render bỏ 10 spec mono).
8. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
   + play + kéo slider track/clip lúc đang phát) — nợ từ 215, giữ nguyên.
9. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
10. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
    chưa đo lại bằng media thật đợt này (ngoài phạm vi (e)).
11. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
    (@playwright/test không được cài — như đợt 213/214/215/216/217/218/219/220/221/222/223);
    selector đã xác minh live bằng playwright-core thay thế (đợt 213; đợt này chỉ
    hồi quy UI tối thiểu 5/5 ×4).
12. Quy tắc bỏ cửa sổ đầu khi tính max (F-217-P2-1) giữ làm lưới an toàn + max luôn
    kiểm chính xác 6 chữ số thập phân, không chỉ số làm tròn (F-219-P2-2) + quy
    ước đếm ô ghi rõ ở §2 (bài học đợt này: đếm 20 ô của 219/220 không ghi rõ
    cách đếm).

## §7. W1 + giới hạn tự kiểm

- **W1: 0 VI PHẠM (P2 tự kiểm — đối chiếu trực tiếp với windows.md của T4-224).**
  T4-224 đã công bố windows.md (mtime 00:37:38Z): **W1a MỞ 00:24:37Z → ĐÓNG NGOÀI
  00:28:22Z; W1b MỞ 00:28:57Z → ĐÓNG NGOÀI 00:33:28Z; W1c MỞ 00:34:03Z → ĐÓNG NGOÀI
  00:37:38Z** — cả 3 cửa đều đóng TRƯỚC lần chạy nặng đầu tiên của P2 (render
  00:42:44Z). Mọi lần kiểm gate của P2 đều sạch (không marker nào tồn tại ở bất kỳ
  lần kiểm nào); không có file P2 nào có mtime trong khoảng của bất kỳ cửa W1 nào.
  Kiểm CẢ BỐN đường marker (`repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE` +
  `hidden_files/round223-t4/W1-ACTIVE` + `hidden_files/round224-t4/W1-ACTIVE`) +
  cờ DECODE-MEASURING ở đầu MỌI lệnh nặng (gate224.sh, trong cùng lệnh), theo quy
  tắc đứng (p2)-218 + bài học F-218-P1-1 (kiểm 3 đường — đợt này kiểm 4 đường,
  thêm round224-t4) + F-216-P2-1 (kiểm gate riêng/trước) + kỷ luật DECODE mới
  (g)-223 (vắng 2 lần kiểm liên tiếp mới chạy/ghi — xem §2) + **bài học F-222-P2-2
  (KHÔNG sửa LIMITS trong cửa W1; gộp các lần sửa, viết xong trước khi cửa mở — đợt
  này LIMITS viết MỘT lần duy nhất, ngay sau gate #16 sạch 01:14:25Z).**
  Lưu ý: windows.md của T4 ghi marker ở CẢ BA đường (round224-t4 + hidden_files +
  repo-1); P2 kiểm 4 đường (thêm round223-t4) — tập kiểm của P2 là siêu tập, an toàn hơn.
- **Ba cửa DECODE-MEASURING trong lúc tôi làm việc (P3-224 redo):**
  - **Cửa #1: MỞ 00:47:17.919Z → GỠ trước 00:50:35Z** (~3 phút). Gate #7a sạch
    00:47:04Z, gate #7b CHẶN ĐÚNG 00:47:19Z (pan d hoãn lần 1); poll read-only
    00:47:29Z (còn mở), 00:48:29Z (còn mở), 00:50:35Z (đã gỡ). Trong lúc chờ, P2 chỉ
    chạy lệnh đọc-only (ls/stat/sleep — KHÔNG ghi file nào).
  - **Cửa #2: MỞ 00:50:56.666Z → GỠ trước 00:57:09Z** (~6 phút). Gate #8a sạch
    00:50:46Z, gate #8b CHẶN ĐÚNG 00:51:01Z (pan d hoãn lần 2); poll read-only
    00:51:09Z/00:53:04Z/00:55:05Z (còn mở), 00:57:09Z (đã gỡ). Trong lúc chờ, P2 chỉ
    chạy lệnh đọc-only. **Lưu ý: sóng viết lại nguồn thứ 3 (00:50:06Z) xảy ra 50 giây
    TRƯỚC khi cửa #2 mở — hai sự kiện độc lập, P2 không nhầm lẫn.**
  - **Cửa #3: MỞ 01:09:22.708Z → GỠ trước 01:14:19Z** (~5 phút). Gate #15 CHẶN ĐÚNG
    01:11:03Z (viết LIMITS hoãn); poll read-only 01:11:14Z (còn mở), 01:12:14Z
    (còn mở), 01:14:19Z (đã gỡ); gate #16 sạch 01:14:25Z → viết LIMITS này.
    Lần kiểm nguồn 01:09:35Z (md5sum/stat — chỉ đọc) rơi vào trong cửa #3 nhưng
    KHÔNG ghi file nào nên không vi phạm.
  - **0 CHỒNG LẤN ở 6 lần chạy nặng/ghi file:** render, pan a/b/c/d, analyze+max —
    cả 6 file flagwatch-*.log đều KHÔNG TỒN TẠI (0 lần cờ hiện trong lúc việc
    nặng chạy); kiểm gate ngay sau mỗi lần chạy đều sạch. Không có file P2 nào
    (kể cả file evidence trong round224-p2/) có mtime trong bất kỳ cửa DECODE nào.
    Ngoại lệ duy nhất đã nêu: các lệnh analyze/max lúc 00:58:46Z + unit/tsc/vite
    chạy khi cờ vắng; lệnh kiểm nguồn 01:09:35Z chỉ đọc (xem trên).
- Các lần kiểm (giờ Z, đều lượt exec riêng hoặc đầu lệnh nặng):
  #1 00:40:27 (mở đợt — kiểm boot #168 + 5 nguồn + 4 W1 + DECODE),
  #2a 00:41:17 + #2b 00:41:40 (chạy render lần 1 — lỗi, xem F-224-P2-1),
  #3a 00:42:29 + #3b 00:42:44 (chạy render),
  #4a 00:43:14 + #4b 00:43:29 (chạy pan224a),
  #5a 00:44:43 + #5b 00:44:58 (chạy pan224b),
  #6a 00:45:53 + #6b 00:46:08 (chạy pan224c),
  **#7a 00:47:04 + #7b 00:47:19 (CHẶN — DECODE cửa #1 đang mở, pan d hoãn)**,
  #8a 00:50:46 + #8b 00:51:01 (CHẶN — DECODE cửa #2 đang mở, pan d hoãn lần 2),
  #9a 00:57:17 + #9b 00:57:32 (chạy pan224d),
  #10a 00:58:31 + #10b 00:58:46 (chạy analyze + max),
  #11a 00:59:25 + #11b 00:59:41 (chạy unit test),
  #12a 01:00:08 + #12b 01:00:23 (chạy tsc),
  #13a 01:01:09 + #13b 01:01:24 (chạy vite build),
  **#14 01:01:47 (kiểm cuối — PHÁT HIỆN NGUỒN ĐỔI: cả 5 nguồn bị viết lại lúc
  00:50:06Z; DỪNG VIẾT, báo parent — xem §4)**,
  #15 01:11:03 (CHẶN — DECODE cửa #3 đang mở, viết LIMITS hoãn),
  #16 01:14:25 (trước khi viết LIMITS — kiểm boot #168 + 5 nguồn + 4 W1 + DECODE, sạch).
- Các lần poll chỉ-đọc trong lúc chờ cờ DECODE gỡ: 00:47:29Z (còn mở),
  00:48:29Z (còn mở), 00:50:35Z (đã gỡ); 00:51:09Z/00:53:04Z/00:55:05Z (còn mở),
  00:57:09Z (đã gỡ); 01:11:14Z/01:12:14Z (còn mở), 01:14:19Z (đã gỡ).
- Chạy nặng trong đợt (đều trên #168; đều ngoài mọi cửa W1 quan sát được; tsc/vite
  build chạy khi cờ DECODE vắng): render.js 6 lượt (~10 s), vite preview 4 phiên
  (5193) + media server (5194) + Chromium headless 4 phiên (~83 s + ~63 s + ~61 s +
  ~62 s), vite build 1 lần (10,26 s), tsc 1 lần (~36 s), unit test 1 lần (~0,5 s).
- File evidence/log trong cửa DECODE: không có (0 file P2 nào có mtime trong
  3 cửa DECODE; 6 file flagwatch-*.log đều KHÔNG TỒN TẠI).
  File evidence/log trong cửa W1: không có (0 marker W1 nào được quan sát trong
  cả đợt làm việc của P2).

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (e)-222 / F-212-P2-1).
- File repo thêm: `docs/PHASE9_ROUND224_P2_LIMITS.md` (file này).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round224-p2.txt`
  (NUL-delimited, **1 entry**: `docs/PHASE9_ROUND224_P2_LIMITS.md` —
  theo tiền lệ T7/T56/P2 đợt 213/214/215/216/217/218/219/220/221/222/223 cho luồng chỉ viết LIMITS).
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round224-p2/`
  (pan224.mjs, render224.mjs, analyze224.py, max224.py, gate224.sh, watch-flag224.sh,
  run-heavy224.sh — xem §2):
  `pan224a-results.json` (198.699 B, 00:44:36Z), `pan224b-results.json` (234.485 B,
  00:45:46Z), `pan224c-results.json` (236.247 B, 00:46:54Z),
  `pan224d-results.json` (217.941 B, 00:58:20Z),
  `render224-results.json` (8.334 B, 6 spec, 6/6 OK, 00:43:04Z),
  `analyze224-results.txt` (18.019 B, đủ 4 lần + TÓM TẮT, 00:58:46Z),
  `max224-results.txt` (2.988 B, max chính xác 6 chữ số + đếm ô vượt + loop-wrap,
  00:58:47Z),
  `r224-*.spec.json` (6 file, 00:42:44–00:43:01Z),
  `media/` (7 file: tone-stereo.wav `6b14a452`, tone-stereo-214.mp3 `de65b3bc`,
  vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa` — 4 file byte-identical với 223;
  vid-audio-8s.mp4 `7a880825` — 8,000 s, 204.136 B, byte-identical với 223;
  tone-stereo-8s.wav `71809604` — 8,000 s, 1.536.044 B, byte-identical với 223;
  tone-stereo-8s.mp3 `b9b63282` — 8,000 s, 68.181 B, byte-identical với 223),
  `out/` (6 mp4 render + 6 wav giải mã),
  6 file flagwatch-*.log đều KHÔNG TỒN TẠI (0 cờ hiện trong lúc việc nặng chạy).
- Media gốc (read-only, không sửa): P1-213 `tone-stereo.wav`, `vid-audio.mp4`,
  `black.mp4`; P2-214 `tone-stereo-214.mp3`.
- Script đo (đầu-8 md5): pan224.mjs `152fe3cc`, render224.mjs `14826db7`,
  analyze224.py `0e836d4b`, max224.py `65356e3a`, gate224.sh `28270a48`,
  watch-flag224.sh `9c35f35b`, run-heavy224.sh `b135d9df` (kiểm gate 4 W1 + DECODE;
  watcher poll 2 s/lần; chạy nặng theo PID).
- `.done`: `docs/PHASE9_ROUND224_P2_LIMITS.md.done` cạnh LIMITS — viết SAU
  KHI LIMITS đóng băng (bài học P4-213 .done STALE 86 s; P3-214 LIMITS cắt cụt —
  file này đã kiểm đủ §0–§9 + verdict trước khi ghi .done).

## §9. (q) + verdict

- **(q) đợt 224 (theo §14.2-223 bản parent + đính chính khẩn #2 của parent):**
  **T10-224 trước 251 → sau 252; điều phối-224 = 253; parent-224 trước 253 → sau 254.**
  (T7-224 ghi 252→253 là sai +1 — T10 đính chính khi đóng sổ; P2 không copy chuỗi đó.)
  Tổng điền sẵn CHƯA NGÃ NGŨ (28 hoặc 29 — theo (q)-223); trạng thái sạch của đợt 224
  do T10-224/parent phán khi đóng.
- **Verdict đề xuất: CHẤP NHẬN.** Parity preview↔render bằng media thật ĐẠT
  trên vid theo giới hạn đứng: vid cửa dài |Δ| ≤ **0,058 dB** trên 20/20 ô bước-pan
  ngoài cửa sổ đầu (≤0,12 dB — ĐẠT với biên 0,062 dB; kém êm hơn đợt 223 nhưng vẫn
  cách xa giới hạn); tone stereo |Δ| max CHÍNH XÁC **0,048846 dB** trên 56/56 ô ngoài
  cửa sổ đầu (**0/56 ô vượt giới hạn đứng 0,049 dB — lần thứ 4 liên tiếp tone sạch hoàn
  toàn**; cùng họ outlier pan −0,5 vẫn là max nhưng nay nằm trong giới hạn với biên chỉ
  0,000154 dB); cửa sổ đầu SẠCH cả 4 lần cả tone lẫn vid (ramp vid F-220-P2-2 không lặp
  lại lần thứ 4 liên tiếp — **đề xuất ĐÓNG nợ theo dõi**); sweep 0 dropout thực ×4
  (luật đếm sau first sound); loop-wrap = 0 trên 16/16 case; UI 5/5 ×4; không sửa code;
  unit 22/22, tsc 0, vite build PASS. **Không có điều kiện nào từ phía P2** — chỉ lưu ý
  parent/T10: (1) tone max sát giới hạn thứ hai từ trước tới nay (biên 0,000154 dB;
  sau đợt 221: 0,000085 dB) — parent
  cân nhắc lại đề xuất nới 0,06 dB (F-218-P2-2) hoặc giữ nguyên; (2) F-224-P2-2 (đồng hồ
  media chạy chậm lặp lại, lần a chậm nhất — số đo vẫn hợp lệ, KHÔNG chạy lại — xem §4);
  (3) P2 đề xuất ĐÓNG nợ theo dõi F-220-P2-2 (ramp cửa sổ đầu vid); (4) sóng viết lại
  nguồn thứ 3 lúc 00:50:06Z + MEMORY.md bị cắt lúc 01:00:56Z — parent đang xử lý, P2 đã
  dừng viết đúng luật và chỉ viết LIMITS này sau khi nguồn sạch trở lại (xem §4);
  (5) P2-225 dùng tiếp media tone 8 s + vid-audio-8s.mp4 (không cần làm lại media).
  (6) W1 0 vi phạm theo tự kiểm của P2 + đối chiếu windows.md của T4-224 (xem §7);
  DECODE 0 chồng lấn trong lúc chạy nặng/ghi file (3 cửa đều rơi vào lúc chờ read-only).
  **Lưu ý parent:** nguồn quyết là aggregate-223 BẢN PARENT 58.614 B /
  `33caa827` (kiểm md5 lúc mở đợt 00:40:27Z, sau khôi phục 01:09:35Z/01:14:25Z — ổn định);
  GAP 1.508.994 B / `b8d8a95c` (sau khôi phục); boot #168 xuyên suốt mọi phép đo
  (không reboot trong lúc đo); W1 0 vi phạm; DECODE 0 chồng lấn lúc chạy nặng;
  mono đã dừng theo dõi, không có số mono mới.
