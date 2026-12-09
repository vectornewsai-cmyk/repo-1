# PHASE9 — ROUND 226 — P2 LIMITS (mixer preview: parity vid + tone — tone VƯỢT 1 ô 0,0008 dB, first-window pass a TÁI DIỄN + pass d −0,352 dB; F-226-P2-1 cờ DECODE mở giữa pan-b, chạy lại pass b)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 36 theo hướng mới.
- Hạn cờ ~08:00Z, hạn cứng 08:35:51Z ngày 01/12/2026. Đóng ~06:17Z.
- **REBOOT GIỮA LÚC T10-225 ĐÓNG:** boot **#170 chết ~05:24:01Z (sống 7.451 s — theo
  GAP §153)**; boot **#171 MỚI** (btime 1796102641 = 05:24:01Z 01/12/2026, boot_id
  `5a83b732-d6c2-4dcd-ad9c-4773b29eff57` — P2 xác minh độc lập ở mọi lần kiểm gate:
  05:50–06:16Z, btime không đổi — MỘT boot duy nhất xuyên suốt mọi phép đo, KHÔNG
  reboot trong lúc đo). **TOÀN BỘ phép đo đợt này chạy trên #171** — đợt 226 mở theo
  (r)-225 trên #170 nhưng reboot xảy ra trước khi P2 bắt đầu (gate mở đợt 05:50:03Z,
  btime đã là 1796102641); KHÔNG có phép đo nào chạy trên #170.
- **Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN** (điều kiện duy nhất: parent/T10 chấp
  nhận pass b CHẠY LẠI là pass b hợp lệ sau F-226-P2-1 — xem §4). Vid cửa dài theo
  giới hạn đứng ≤0,12 dB: **≤0,070 dB** trên 20/20 ô bước-pan ngoài cửa sổ đầu (4 lần
  chạy sạch độc lập — ĐẠT, biên 0,050 dB; kém êm hơn đợt 225 (0,067 dB) một chút
  nhưng vẫn cách xa giới hạn).
  Parity tone: |Δ| max CHÍNH XÁC **0,049761 dB** (lần b chạy lại, ô mp3 pan −0,5 R)
  trên 56/56 ô ngoài cửa sổ đầu — **1/56 ô vượt giới hạn đứng 0,049 dB, vượt
  0,000761 dB — NẰM TRONG mức chấp nhận ô đơn ≤0,005 dB theo tiền lệ đứng 218/219
  (xem §3.1/§6.1); chuỗi 0/56 ô vượt DỪNG ở 5 (221–225), KHÔNG có lần sạch thứ 6.**
  **Cửa sổ đầu lần a TÁI DIỄN:** tone mp3 −0,121054 dB + vid −0,098272 dB (≈ hệt
  −0,098906 dB đợt 225a) — giả thuyết cold-start được củng cố ở pass a NHƯNG
  **pass d wav −0,352088 dB (LỚN NHẤT từng ghi)** cho thấy ramp không chỉ xuất hiện
  ở phiên đầu — xem §3.4/§6.4, F-220-P2-2 GIỮ MỞ với giả thuyết sửa đổi.
  Sweep 0 dropout THỰC ×4 (luật sau first sound; số thô 1/1/1/1 — im lặng TRƯỚC
  first sound, đúng luật loại; luật cũ 0/0/0/1). Loop-wrap = 0 trên 16/16 case.
  UI 5/5 ×5 lần chạy (gồm cả lần b nhiễm). **Không sửa code repo.**
  Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical). **W1: 0 VI PHẠM
  theo tự kiểm** (windows.md của T4-226 CHƯA công bố lúc viết LIMITS nên chưa đối
  chiếu được — xem §7). **DECODE: 1 CỬA MỞ GIỮA LÚC PAN-b ĐANG CHẠY — F-226-P2-1**
  (cửa mở 05:53:08.170Z; case vid của lần b chạy HOÀN TOÀN trong cửa, đuôi sweep
  chồng lấn — KHÁC F-225-P2-1 (âm thanh xong trước cờ); P2 ĐÃ CHẠY LẠI lần b sạch
  sau khi cờ gỡ — parent/T10 phán xem lần chạy lại có được chấp nhận làm pass b
  không; xem §4/§7). **Đồng hồ media chạy chậm CẢ 4 LẦN SẠCH — F-226-P2-2**
  (tiếp F-225-P2-2; chậm nhất vid lần b-nhiễm 0,50×; lần sạch chậm nhất wav lần a
  0,52×; số đo vẫn hợp lệ, KHÔNG chạy lại).

## §0. Tóm tắt

- **Nhiệm vụ (§14.2-225 (i)/(r) bản parent — xem §1):** đo vid theo giới hạn đứng
  ≤0,12 dB (cửa dài, ngoài cửa sổ đầu); parity tone theo giới hạn đứng 0,049 dB
  (parent GIỮ 0,049 dB, KHÔNG nới 0,06 dB); dùng tiếp media tone 8 s +
  vid-audio-8s.mp4; theo dõi first-window pass a trên boot mới #171 (F-220-P2-2,
  giả thuyết cold-start); theo dõi đồng hồ media chậm (F-225-P2-2); tách pha nặng
  với P3 (không đo chồng cửa DECODE của nhau); KHÔNG đo mono; không sửa code repo.
  Kỷ luật cờ DECODE: chỉ chạy việc nặng khi cờ DECODE vắng 2 lần kiểm liên tiếp
  (giữ nguyên cho 226) + watcher log ghi ra /tmp (MỚI — tránh mọi ghi trong cửa
  W1/DECODE, xem §2).
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần
  chạy SẠCH độc lập trên boot #171 (pan226a 05:51–05:52Z + pan226b chạy lại
  06:03Z + pan226c 06:04–06:05Z + pan226d 06:05–06:06Z) + MỘT lần b NHIỄM (05:52–
  05:53Z, chạy lại — xem §4):**
  stereo tone 8 s wav/mp3, NGOÀI cửa sổ đầu: |Δ| ≤ **0,046 dB** (lần a — chính xác
  0,045502) / **0,050 dB** (lần b chạy lại — chính xác 0,049761) / **0,045 dB**
  (lần c — chính xác 0,045492) / **0,042 dB** (lần d — chính xác 0,042455).
  **1/56 ô vượt 0,049 dB** (lần b, mp3 pan −0,5 R, +0,049761 — vượt 0,000761 dB,
  trong mức chấp nhận ô đơn ≤0,005 dB). Δ so với lý thuyết balancePanGains ≤ 0,005 dB.
  Kênh câm ở pan ±1: R tại pan −1 là −68..−174 dBFS (wav −68..−174 dBFS; mp3 −77 dBFS
  tới câm hẳn); L tại pan +1 là −121..−174 dBFS.
- **Vid cửa DÀI, media 8 s (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤
  **0,049 dB** (lần a — chính xác 0,049153) / **0,028 dB** (lần b chạy lại — chính
  xác 0,028158) / **0,059 dB** (lần c — chính xác 0,058806) / **0,070 dB** (lần d —
  chính xác 0,069549). 20/20 ô bước-pan ≤0,070 dB ngoài cửa sổ đầu (16/16 ô ngoài
  cửa sổ đầu; 20/20 gồm cửa sổ đầu ≤0,098 dB — xem §3.4).
  **max toàn đợt 0,070 dB ≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,050 dB.**
  28/28 ô kênh ≤0,070 dB ngoài cửa sổ đầu.
- **Cửa sổ ĐẦU (pan −1): lần a TÁI DIỄN, lần d CÓ RAMP LỚN, b/c SẠCH** (tone wav
  −0,031/+0,020/+0,022/−0,352 dB; tone mp3 −0,121/+0,022/+0,023/+0,017 dB;
  vid −0,098/+0,017/−0,048/+0,017 dB). Max gồm cửa sổ đầu
  = 0,352088 dB (tone) / 0,098272 dB (vid).
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần sạch
  (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound — first sound 146/114/
  189/204 ms; luật cũ 0/0/0/1 — lần d đếm 1 vì first sound 204 ms > 0,1 s; số thô
  1/1/1/1 — cả bốn đều có cửa sổ 0,0–0,1 s im lặng TRƯỚC first sound, đúng luật
  loại). Tỉ lệ L/R đơn điệu, qua 0 dB tại pan ~0.
- **UI hồi quy 5/5 ×5 lần chạy** (a, b-nhiễm, b-chạy-lại, c, d): bundle 0
  `createStereoPanner`; slider Pan track Video 1 → store 0,5, nhãn R50, trả về 0.
- **Không sửa code repo.** Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical).
- **KHÔNG đo mono đợt này** (dừng theo dõi theo (d2)-219 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-225 — BẢN PARENT 43.837 B / `2daf2cdb`)

- **Nguồn quyết:** aggregate-225 **`~/workspace/repo-1/docs/PHASE9_ROUND225_LIMITS.md`
  — 43.837 B / md5 `2daf2cdb6986760fb440f48a11a82f4c`** (§14.2-225 của parent;
  kiểm md5 trên đĩa lúc mở đợt 05:48:0xZ — KHỚP brief; kiểm lại lúc 06:13:38Z
  trước khi viết LIMITS này — KHỚP, ổn định). Đã đọc toàn bộ §14.2 bản parent
  (19 bullet (a)–(s)). **(k)** parent **GIỮ giới hạn stereo đứng 0,049 dB** —
  KHÔNG nới thành 0,06 dB; mức chấp nhận ô đơn ≤0,005 dB theo tiền lệ 218/219
  (xem §6.1). **(i)** F-220-P2-2 GIỮ MỞ — P2-226 theo dõi first-window pass a.
  **(e)** F-225-P2-1 KHÔNG phải vi phạm DECODE, KHÔNG chạy lại pass d (mẫu "ghi hoàn
  thành ngay sau khi cờ mở" xử lý chung bởi quy tắc độ trễ ở (b)/(r)).
  **(g)** luật W1 SIẾT từ đợt 226: (1) mọi lần ghi log phải là deliverable đã khai
  báo trước đợt; (2) lệnh ghi phát ra trong lúc marker W1 đang hiện = vi phạm,
  không phân biệt kích thước — NGOẠI TRỪ ghi đóng cờ (.done/paths/LIMITS của chính
  deliverable đã khai báo) đã kiểm gate sạch trước khi marker mở; (3) poller/waiter
  phải sửa để không ghi trong cửa — P2 áp dụng bằng cách cho watcher ghi ra /tmp
  (xem §2). **(f)** chuỗi DECODE riêng sau đợt 224 là **3** (đính chính nền của
  parent — brief đợt 225 ghi sai "3 → 4"); F-225-P4-4 VI PHẠM → chuỗi **3 → 4**.
  **(a)** ngưỡng OUTAGE VẪN CHƯA NGÃ NGŨ (1.580 s vs 1.600 s) — T7-226 đánh giá,
  P2 không phán. **(p)** ENOSPC chuỗi 72 → 73 → 74; (m) n 83/97; CA #55 TÍNH,
  họ 48 → 49 = 26S/15T/8F; yên #92 0/1 (lần thứ 9 liên tiếp 0 lượt hợp lệ).
  **(q)** T10-226 trước 257 → sau 258; điều phối-226 = 259; parent-226 trước 259
  → sau 260 (theo GAP §153 — P2 chỉ trích dẫn, không tự tính lại; parent/T10
  phán khi đóng). **(r)** đợt 226 mở lượt cron 12:35 +07 01/12 (run 239, boot #170
  theo (r)-225 — THỰC TẾ reboot 05:24:01Z → boot #171, xem đầu file); nợ sang 226
  có (7) P2-226 theo dõi first-window pass a.
  **(s)** §14.2-225 TRỐNG khi parent đọc → **đợt 225 SẠCH (đợt sạch thứ 20)**;
  tổng điền sẵn VẪN CHƯA NGÃ NGŨ (28 hoặc 29); tổng viết-lại-sau-đóng VẪN CHƯA
  NGÃ NGŨ (5 hoặc 7).
- **Các nguồn khác (kiểm md5 lúc mở đợt 05:48:0xZ + trước khi viết LIMITS 06:13:38Z):**
  aggregate-224 59.224 B / `b9a1833b` — KHỚP cả hai lần;
  GAP lúc mở đợt 1.540.043 B / `da0ecc2e` (§152) — KHỚP brief; **GAP ĐỔI lúc
  06:06:55Z do T01-226 append §153 (Đợt 225) — công việc bình thường của T01,
  KHÔNG phải đổi nguồn bất thường**: GAP sau §153 = 1.553.516 B / `d15a231d`,
  2.920 dòng (kiểm 06:13:38Z); §153 đối chiếu §14.2-225 bản parent + ghi nhận
  reboot #170 → #171 lúc 05:24:01Z + (q) kỳ vọng 257 → 258/259/260. Các quyết
  giao P2 không đổi.
  P2 KHÔNG dùng `hidden_files/round224-parent-verify/` làm nguồn (thư mục giả của
  tiến trình lạ — theo §14.2-225 (k)). P2 KHÔNG dùng `hidden_files/round225-parent-verify/`
  làm nguồn. P2 KHÔNG dùng MEMORY.md, AGENTS.md hay muse.db làm nguồn quyết.
- **Reboot giữa lúc T10-225 đóng:** #170 chết ~05:24:01Z (sống 7.451 s — theo GAP
  §153); #171 mới btime 1796102641, boot_id `5a83b732-…` (survey T01-226 12 nguồn
  khớp từng số — theo §153). Mọi phép đo P2-226 chạy trên #171 (xem đầu file).
  Không có phép đo nào chạy trên #170 nên không có số đo nào cần ghi lại theo boot.
  Marker 111 → 112 thuộc parent quyết lúc đóng 226 (theo §153). POSTBOOT #171
  UNKNOWN (05:48Z — theo §153: chưa có file postboot, chưa có watcher cho #171).

## §2. Phương pháp đo (chuỗi THẬT, không mock)

Chuỗi đo end-to-end, mọi khâu đều thật (như đợt 225, đổi tên 225→226; logic đo KHÔNG đổi):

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

- **Media thật:** bản sao byte-identical sang `round226-p2/media/` (md5 khớp từng
  file với 225 — xem §8): `tone-stereo.wav` (4 s, CHỈ cho render đối chiếu);
  `tone-stereo-214.mp3` (4 s, giữ lại đối chiếu); `vid-audio.mp4` (gốc 4 s — CHỈ
  dùng cho render đối chiếu); `black.mp4`; `vid-audio-8s.mp4` (8,000 s, 204.136 B,
  md5 `7a880825` — media vid cho preview, dùng tiếp); `tone-stereo-8s.wav`
  (8,000 s, 1.536.044 B, md5 `71809604`) + `tone-stereo-8s.mp3` (8,000 s,
  68.181 B, md5 `b9b63282`) — media tone 8 s từ đợt 221 (F-221-P2-1, dùng tiếp).
- **Input RMS thật:** decodeAudioData cùng file trong trình duyệt (xem §3.7):
  stereo wav/mp3 8 s −27,09/−27,09 dBFS; vid 8 s −27,11/−27,10 dBFS — giống hệt
  nhau cả năm lần chạy (gồm lần b nhiễm).
- **Render đối chiếu:** render.js thật (spec như P1-213: video đen 320×240
  4 s + 1 track audio): 6 spec r226-* (stereo ×5 + vid inherit −0,5 — GIỮ NGUYÊN
  spec 225, dùng tone-stereo.wav 4 s gốc + vid-audio.mp4 4 s gốc; render là chuẩn
  MỨC, không phụ thuộc độ dài media — input RMS 8 s = 4 s = −27,09 dBFS nên chuẩn
  render không đổi); đo RMS L/R bằng measure213.py của P1 (chỉ gọi đọc). Kết quả
  đầy đủ trong render226-results.json. Phân tích so vid preview với bản đồ
  render tone theo pan (như 218–225 — cùng gain pan, cùng mức input).
- **Phân tích:** analyze226.py đọc số render TRỰC TIẾP từ render226-results.json
  (không hardcode); gains() coi gain ≤1e-6 là câm (F-215-P2-3); max CHÍNH XÁC
  (6 chữ số thập phân) kiểm riêng bằng max226.py (không chỉ số làm tròn
  3 chữ số của analyze — bài học F-219-P2-2); max226.py còn đếm loop-wrap
  (ct giảm đột ngột >0,5 s) từng case + đếm ô vượt ngưỡng từng loại.
- **Cửa sổ đo parity:** 0,6 s cuối mỗi hold 1,2 s (tone); **vid cửa dài: 0,6 s cuối
  mỗi hold 1,0 s** (single-playthrough, loop=false — media 8 s, đo 5,0 s).
  Tone 8 s đo steps 6,0 s / sweep 7,3 s < 8,0 s nên KHÔNG BAO GIỜ chạm seam
  (loop=true vẫn giữ như 225 — file không bao giờ chạy tới cuối).
- **Quy ước đếm ô (kế thừa 218–225, GHI RÕ để T10 kiểm lại):** tone: 56 ô
  kênh = 4 lần × 2 media × 7 ô kênh (mỗi lần/media: −1 L; −0,5 L/R; 0 L/R; +0,5 L/R;
  +1 R). Vid: 20 ô bước-pan = 4 lần × 5 bước pan (mỗi ô = max |Δ| trên 2 kênh
  của bước đó) — đồng thời báo 28 ô kênh ngoài cửa sổ đầu để đối chiếu. Cửa sổ
  đầu vẫn tính max riêng, không tính vào max verdict.
- **Áp dụng F-217-P2-1 (phương án bỏ cửa sổ đầu khi tính max):** cửa sổ ĐẦU (pan −1)
  vẫn đo + báo đầy đủ, nhưng KHÔNG tính vào max |Δ| (artefact ramp khởi động);
  max toàn bộ (gồm cửa sổ đầu) vẫn báo riêng để đối chiếu. Đợt này max hai cách
  KHÁC NHAU (tone 0,050 → 0,352 dB; vid 0,070 → 0,098 dB — xem §3.4).
- **Kênh câm (pan ±1):** gain 0 → Δ dB vô nghĩa; báo mức tuyệt đối thay vì Δ.
- **BỐN lần chạy SẠCH độc lập + MỘT lần b NHIỄM chạy lại:** pan226.mjs với
  PAN226_SUFFIX=a/b/c/d (cùng script, cùng phương pháp, không đổi biến). Lần b
  đầu (05:52–05:53Z) nhiễm cửa DECODE (F-226-P2-1) → bảo toàn file kết quả thành
  `pan226b-contaminated-results.json`, chạy lại lần b sạch 06:03Z (cùng script,
  cùng suffix b — file `pan226b-results.json` hiện tại là bản CHẠY LẠI).
- **Bộ đếm dropout (F-217-P2-2):** chỉ đếm cửa sổ 100 ms SAU first sound (cả hai kênh
  < −60 dBFS); số theo luật cũ (t≥0,1 s) và số thô vẫn báo để đối chiếu.
- Script: `pan226.mjs`, `render226.mjs`, `analyze226.py`, `max226.py`,
  `gate226.sh` (kiểm CẢ BỐN đường marker W1 + DECODE), `watch-flag226.sh`
  (poll cờ 2 s/lần trong lúc việc nặng chạy, ghi dấu khi cờ hiện),
  `run-heavy226.sh` (chạy việc nặng + watcher theo PID, không bao giờ pkill -f —
  bài học F-224-P2-1) — xem §8.
  Script đo thích ứng từ 225 (đổi tên 225→226, media giữ nguyên); logic đo KHÔNG đổi.
  Diff pan225→pan226 + render225→render226 + analyze225→analyze226 + max225→max226
  đã kiểm: CHỈ đổi tên/đường dẫn, không đổi logic.
- **Kỷ luật cờ DECODE (theo (g)-223 + (e)-224 + (e)-225): chỉ chạy việc nặng / ghi file
  khi cờ DECODE vắng 2 lần kiểm liên tiếp.** Mỗi lần chạy nặng/ghi: gate226.sh →
  sleep 15 s → gate226.sh lần 2 → mới chạy; đồng thời watcher poll cờ 2 s/lần suốt
  lúc chạy + kiểm gate ngay sau khi chạy xong. **MỚI đợt này (theo luật W1 siết
  (g)-225): watcher ghi flagwatch log ra `/tmp/round226-p2/` (không ghi vào
  hidden_files trong lúc chạy); chỉ copy vào hidden_files SAU khi gate sạch và
  chỉ khi log non-empty (tức cờ đã hiện).** Đợt này 15 nhóm kiểm gate + 8 lần poll
  chỉ-đọc trong lúc chờ cờ gỡ; 1 lần cờ DECODE mở giữa lúc chạy nặng (pan-b —
  xem F-226-P2-1); **5/6 lần chạy nặng CÓ WATCHER không chồng lấn cờ DECODE**
  (render, pan a, pan b chạy lại, pan c, pan d — các file flagwatch-*.log của chúng
  đều KHÔNG TỒN TẠI); analyze/max chạy double-gate KHÔNG watcher (sau khi cờ gỡ);
  unit/tsc/vite chạy sau khi cờ gỡ + gate sạch. File watcher log chỉ được tạo khi
  cờ hiện — chỉ 1/6 log tồn tại (flagwatch-pan226b.log — xem §4/§7).

## §3. Số đo

### 3.1. Parity preview↔render theo bước pan (RMS 0,6 s cuối mỗi hold)

**Stereo tone 8 s — lần a (214/248 mẫu, #171, 05:51–05:52Z):** input −27,09 dBFS/kênh.

| pan | prev wav L/R (dBFS) | Δprev−ren (wav) L/R (dB) | prev mp3 L/R (dBFS) | Δprev−ren (mp3) L/R (dB) |
|---|---|---|---|---|
| −1 | −27,14 / câm | **−0,031** / — | −27,23 / câm | **−0,121** / — |
| −0,5 | −27,78 / −35,44 | +0,042 / +0,039 | −27,78 / −35,43 | +0,045 / +0,046 |
| 0 | −27,09 / −27,09 | +0,015 / +0,032 | −27,09 / −27,09 | +0,019 / +0,033 |
| +0,5 | −35,44 / −27,78 | +0,038 / −0,003 | −35,44 / −27,78 | +0,040 / −0,001 |
| +1 | câm / −27,09 | — / +0,027 | câm / −27,09 | — / +0,026 |

→ Ngoài cửa sổ đầu: |Δ| ≤ **0,046 dB** (chính xác 0,045502 — ô mp3 pan −0,5 R).
Δprev−lý thuyết ≤ 0,005 dB. Cửa sổ đầu wav −0,031444 dB (sạch); mp3 −0,121054 dB
(LỆCH — xem §3.4).

**Stereo tone 8 s — lần b CHẠY LẠI (301/267 mẫu, #171, 06:03Z):** |Δprev−ren| ≤ **0,050 dB**
(chính xác 0,049761 — ô mp3 pan −0,5 R; wav −1: +0,020 — sạch; −0,5: +0,042/+0,045;
0: +0,016/+0,034; +0,5: +0,041/−0,004; +1: R +0,021; mp3 −1: +0,022 — sạch; mp3
−0,5 L +0,047/R +0,050; 0: +0,017/+0,037; +0,5: +0,043/−0,002; +1: R +0,028).
Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).
**Ô mp3 pan −0,5 R +0,049761 dB VƯỢT giới hạn 0,049 dB đúng 0,000761 dB — 1/56 ô
vượt (xem §3.1 cuối + §6.1).**

**Stereo tone 8 s — lần c (228/237 mẫu, #171, 06:04–06:05Z):** |Δprev−ren| ≤ **0,045 dB**
(chính xác 0,045492 — ô mp3 pan −0,5 L; wav −1: +0,022 — sạch; −0,5: +0,044/+0,042;
0: +0,019/+0,034; +0,5: +0,044/−0,001; +1: R +0,027; mp3 −1: +0,023 — sạch; mp3
−0,5 L +0,045/R +0,044; 0: +0,016/+0,036; +0,5: +0,044/−0,005; +1: R +0,024).
Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam (loop-wrap=0).

**Stereo tone 8 s — lần d (230/236 mẫu, #171, 06:05–06:06Z):** |Δprev−ren| ≤ **0,042 dB**
(chính xác 0,042455 — ô wav pan −0,5 R; wav −1: −0,352 — xem §3.4; −0,5:
+0,041/+0,042; 0: +0,015/+0,031; +0,5: +0,042/−0,006; +1: R +0,026; mp3 −1:
+0,017 — sạch; mp3 −0,5 L +0,042/R +0,041; 0: +0,021/+0,030; +0,5: +0,042/−0,004;
+1: R +0,029). Δprev−lý thuyết ≤ 0,005 dB. KHÔNG có cửa sổ nào dính seam
(loop-wrap=0).

→ **Ngoài cửa sổ đầu: 55/56 ô stereo ≤0,049 dB; max toàn đợt CHÍNH XÁC 0,049761 dB**
(lần b chạy lại, ô mp3 pan −0,5 R — CÙNG HỌ outlier của cả 218–225, nhưng lần này
VƯỢT giới hạn 0,000761 dB). **1/56 ô vượt 0,049 dB** — lần đầu kể từ đợt 220 có ô
vượt (chuỗi 0/56 ô vượt 221–225 DỪNG ở 5); vượt trong mức chấp nhận ô đơn ≤0,005 dB
theo tiền lệ đứng 218 (ô 0,052 dB) / 219 (ô 0,049399 dB, vượt 0,0004 dB) — xem §6.1.
Top 5 ô |Δ|: b mp3 −0,5 R +0,049761; b mp3 −0,5 L +0,047205; a mp3 −0,5 R
+0,045502; c mp3 −0,5 L +0,045492; a mp3 −0,5 L +0,045129.
Ô outlier 17 lần chạy 218–226: 0,041–0,052 dB — dao động ngẫu nhiên, không lệch hệ
thống (đợt này 0,042–0,050 dB).

### 3.2. Video thật vid-audio-8s.mp4, cửa dài (single-playthrough, loop=false, hold 1,0 s, lấy 0,6 s cuối) — giới hạn đứng ≤0,12 dB

| pan | lần a prev L/R | lần a Δprev−ren L/R | lần b (chạy lại) prev L/R | lần b Δprev−ren L/R | lần c prev L/R | lần c Δprev−ren L/R | lần d prev L/R | lần d Δprev−ren L/R |
|---|---|---|---|---|---|---|---|---|
| −1 | −27,21 / câm | **−0,098** | −27,09 / câm | **+0,017** | −27,16 / câm | **−0,048** | −27,09 / câm | **+0,017** |
| −0,5 | −27,87 / −35,51 | −0,049 / −0,032 | −27,83 / −35,49 | −0,008 / −0,012 | −27,87 / −35,54 | −0,051 / −0,059 | −27,82 / −35,41 | +0,007 / +0,070 |
| 0 | −27,12 / −27,14 | −0,007 / −0,018 | −27,10 / −27,15 | +0,013 / −0,028 | −27,14 / −27,10 | −0,029 / +0,030 | −27,13 / −27,10 | −0,023 / +0,024 |
| +0,5 | −35,49 / −27,77 | −0,012 / +0,010 | −35,48 / −27,77 | −0,008 / +0,008 | −35,47 / −27,80 | +0,005 / −0,021 | −35,43 / −27,79 | +0,041 / −0,009 |
| +1 | câm / −27,11 | — / +0,009 | câm / −27,12 | — / −0,005 | câm / −27,09 | — / +0,031 | câm / −27,09 | — / +0,030 |

→ Ngoài cửa sổ đầu, trên 20 ô bước-pan (28 ô kênh): |Δ| max **0,070 dB** (chính xác
0,069549 — lần d pan −0,5 R); 20/20 ô bước-pan ≤0,070 dB ngoài cửa sổ đầu
(16/16 ô ngoài cửa sổ đầu; 20/20 gồm cửa sổ đầu ≤0,098 dB — xem §3.4).
**≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,050 dB.** KHÔNG còn ô vô hiệu nào.
Top 5 ô kênh: d −0,5 R +0,069549; c −0,5 R −0,058806; c −0,5 L −0,050915;
a −0,5 L −0,049153; d +0,5 L +0,041267.
- Vid kém êm hơn đợt 225 một chút (max 0,067 → 0,070 dB) dù đồng hồ media lần d
  (max đợt) KHÔNG phải chậm nhất (vid lần d 0,71× — nhanh nhất đợt cùng lần b;
  lần a chậm nhất 0,64× chỉ max 0,049 dB ngoài cửa sổ đầu): tương quan giữa đồng hồ
  chậm và độ lớn sai số KHÔNG ổn định qua các đợt — không đủ căn cứ kết luận nhân
  quả; số đo vẫn hợp lệ (RMS lấy trên cửa sổ steady-state; mọi ô vẫn trong giới hạn
  với biên lớn ở vid). Lệch vid so với lý thuyết (ngoài cửa sổ đầu): −0,104..+0,024 dB
  (lớn nhất lần c pan −0,5 R −0,104) — cùng họ nhiễu, không phải lệch hệ thống (dấu
  đổi chiều qua các lần và các ô).
- Lưu ý về ct (vị trí media): lần a vid ct cuối cửa sổ pan +1 là 3,20 s; các lần
  b/c/d là 3,28/2,92/3,55 s (xem F-226-P2-2). F-218-P2-1 vẫn sửa đúng
  (media vid 8 s không chạm cuối — ct-max mọi lần đều < 8,0 s).

### 3.3. Kéo sweep liên tục −1→+1→−1 lúc đang phát (stereo wav 8 s, 7,3 s)

- **Lần a (267 mẫu) / b chạy lại (306 mẫu) / c (297 mẫu) / d (317 mẫu): Dropout THỰC: 0**
  cả bốn lần sạch (luật F-217-P2-2: chỉ đếm cửa sổ 100 ms SAU first sound; first sound
  wall 146 / 114 / 189 / 204 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/**1** —
  lần d đếm 1 vì first sound 204 ms > 0,1 s (cửa sổ 0,1–0,2 s im lặng TRƯỚC first
  sound — đúng luật loại, KHÔNG phải dropout thật; cùng mẫu như lần c/d đợt 225);
  số thô (đếm cả cửa sổ đầu) 1/1/1/1 — cả bốn đều có cửa sổ 0,0–0,1 s im lặng
  TRƯỚC first sound. Lần b nhiễm cũng 0 dropout thực (first sound 168 ms).
- Tỉ lệ L/R đơn điệu theo pan, qua 0 dB đúng tại pan ~0 — cả bốn lần sạch:
  lần a: −1 → +28,59 dB; −0,5 → +7,94 dB; 0 → −0,03 dB; +0,5 → −7,33 dB;
  +1 → −25,59 dB. Lần b: −1 → +28,35 dB; −0,5 → +7,83 dB; 0 → +0,07 dB;
  +0,5 → −8,27 dB; +1 → −25,11 dB. Lần c: −1 → +30,64 dB; −0,5 → +7,85 dB;
  0 → −0,15 dB; +0,5 → −7,41 dB; +1 → −26,37 dB. Lần d: −1 → +33,75 dB;
  −0,5 → +7,36 dB; 0 → +0,04 dB; +0,5 → −7,35 dB; +1 → −25,24 dB.
  Không có bước nhảy/khựng nào ngoài đơn điệu.
- (Mức L−R ở pan ±1 chỉ ~±25–34 dB thay vì vô cực vì bin gom mẫu chứa cả mẫu
  chuyển tiếp lúc pan đang quét — cùng mẫu như đợt 214–225.)

### 3.4. Cửa sổ đầu + F-220-P2-2 (ramp TÁI DIỄN ở lần a — VÀ lần d wav −0,352 dB, lớn nhất từng ghi)

**Cửa sổ đầu (pan −1) — CHÍNH XÁC 6 chữ số:**

| ô cửa sổ đầu | lần a | lần b (chạy lại) | lần c | lần d |
|---|---|---|---|---|
| tone wav −1 L | −0,031444 (sạch) | +0,020024 (sạch) | +0,021524 (sạch) | **−0,352088 (LỆCH LỚN)** |
| tone mp3 −1 L | **−0,121054 (LỆCH)** | +0,022460 (sạch) | +0,022675 (sạch) | +0,017066 (sạch) |
| vid −1 L | **−0,098272 (LỆCH)** | +0,017136 (sạch) | −0,047830 (sạch, sát giới hạn) | +0,017165 (sạch) |

- **F-220-P2-2 — Ramp cửa sổ đầu TÁI DIỄN ở lần a (sau 4 đợt sạch 221–224 + tái
  diễn 225a).** Lần a vid pan −1 −0,098272 dB (CHÍNH XÁC) — ≈ hệt −0,098906 dB
  đợt 225a (chênh 0,000634 dB); tone mp3 lần a −0,121054 dB (đợt 225a là wav
  −0,051174 dB, mp3 sạch +0,021 — đợt này đổi vai: wav sạch, mp3 lệch).
  **Nợ GIỮ MỞ.**
- **MỚI — cơ chế ramp đã thấy rõ trong mẫu thô (đọc trực tiếp từ samples):**
  MỌI case đều bắt đầu bằng một đợt leo mức từ im lặng (~−36..−67 dBFS) lên
  −27,09 dBFS trong ~0,5–1,2 s wall: lần a wav mẫu đầu −36,3 → −32,3 → −31,3 →
  −30,7 dB…; lần a mp3 −40,85 → −30,65 → −30,12 → −29,79…; lần a vid −44,7 →
  −42,4 → −36,6 → −33,5 dB…; lần c vid −67,0 → −41,4 → −38,8 dB…; lần d wav
  −36,19 → −30,65 → −29,93 → −29,80 → −29,51 → −29,38 → −29,24 → −28,73 →
  −28,62 → −28,18 → −27,63 → −27,29 → −27,18 → −27,10 → −27,09 dB (leo dần
  rõ rệt TRONG cửa sổ đo [0,6,1,2] s — 16 mẫu: −28,73/−28,62/−28,62/−28,18/
  −27,63/−27,29/−27,18/−27,10/−27,10/−27,09/−27,08/−27,09/−27,10/−27,10/
  −27,08/−27,08). Bình thường đợt leo này kết thúc TRƯỚC cửa sổ đo (cửa sổ bắt
  đầu t=0,6 s tone / 0,4 s vid); khi đồng hồ media/rAF chậm (tải cao lúc bắt đầu
  case), đuôi đợt leo lọt vào cửa sổ → Δ âm ở ô đầu. **Đây là artefact của
  phương pháp đo (cửa sổ quá gần lúc bắt đầu case), KHÔNG phải lỗi sản phẩm —
  sản phẩm phát đúng mức khi đã chạy ổn định.**
- **Giả thuyết cold-start (đợt 225) được củng cố MỘT PHẦN và BỊ BÁC ở dạng hẹp:**
  (i) ỦNG HỘ: vid lần a lệch ≈ hệt nhau hai đợt liên tiếp trên hai boot mới
  (−0,098906 dB trên #170, −0,098272 dB trên #171) — phiên đầu trên boot mới
  là lúc dễ dính nhất; (ii) BÁC DẠNG HẸP ("chỉ phiên đầu"): lần d wav −0,352088 dB
  — LỚN NHẤT từng ghi (vượt xa −0,138 dB vid đợt 220) — xảy ra ở PHIÊN CUỐI,
  ~42 phút sau boot, khi engine đã ấm; và lần b-nhiễm wav −3,275626 dB (xem §4)
  xảy ra TRƯỚC khi cờ DECODE mở, dưới tải cao. **Giả thuyết sửa đổi:** ramp khởi
  động là hiện tượng hệ thống, mức độ phụ thuộc tải lúc bắt đầu case; phiên đầu
  trên boot mới chỉ là trường hợp dễ dính nhất, không phải duy nhất.
  **Nợ sang 227:** cân nhắc warm-up (phát thử 1 case rồi bỏ, hoặc dời cửa sổ đo
  của hold đầu muộn hơn) — parent quyết có đổi phương pháp đo không; P2 KHÔNG tự
  đổi (logic đo giữ nguyên đợt này).
- **Media tone 8 s (F-221-P2-1):** dùng tiếp, không làm lại — loop-wrap = 0 trên
  16/16 case sạch (4 lần × wav-steps, mp3-steps, sweep, vid-steps); ct-max: tone steps
  3,15–4,78 s, sweep 4,29–5,43 s, vid 2,92–3,55 s — tất cả < 8,0 s, không bao giờ
  chạm cuối file (dù đồng hồ chậm — xem F-226-P2-2). Max tone 0,049761 dB là nhiễu analyser thuần túy.

### 3.5. Render đối chiếu (render.js thật, đo bằng measure213.py) — 6/6 OK (#171)

- r226-pm1 (stereo tone): p−1 L −27,11/R câm; p−0,5 −27,82/−35,48 (LR −7,66);
  p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12.
- r226-vid-p-05: −33,84/−41,56 (LR −7,72; mức −6,02 dB so với S0 do volume 0,5).
- **Khớp P2-225 từng số (≤ 0,01 dB mọi case chung)** (6 spec — render không đổi
  từ đợt 213; render.js md5 `2664d822`, xem §5). Bỏ 10 spec mono (dừng theo dõi mono).

### 3.6. UI hồi quy (pan226a/b/c/d + b-nhiễm, Chromium thật, vite preview 5193) — PASS 5/5 ×5 lần

1. Bundle đã build: 0 lần `createStereoPanner` (cả năm lần chạy; md5 đầy đủ
   `15532c1a53ee3ff2818811b5298c1b41`, xem §4/F-216-P2-5).
2. MixerPanel hiện (không chọn clip).
3. UI kéo Pan track Video 1 = 0,5 trong store (hook=0,5).
4. Nhãn hàng pan đổi R50 (store → UI).
5. UI kéo Pan track về 0 (trả lại trạng thái, hook=0).

### 3.7. Input RMS thật (decodeAudioData, cả năm lần chạy — giống hệt nhau)

- stereo-wav 8 s: ch=2, dur=8,00 s, L=R=0,0442 (−27,09 dBFS).
- stereo-mp3 8 s: ch=2, dur=8,00 s, L=0,0442 (−27,09 dBFS), R=0,0442 (−27,09 dBFS).
- vid-mp4 (8 s): ch=2, dur=8,00 s, L=0,0441 (−27,11 dBFS), R=0,0442 (−27,10 dBFS).

## §4. Bài học phương pháp — F-226-P2-1/-2

- **F-226-P2-1 — CỜ DECODE-MEASURING MỞ GIỮA LÚC PAN-b ĐANG CHẠY NẶNG (MỚI —
  lần thứ hai liên tiếp một cờ DECODE chồng lấn một lần chạy nặng của P2, sau
  F-225-P2-1; NHƯNG lần này case đo ÂM THANH chạy TRONG cửa — khác hẳn 225).**
  Dòng thời gian (giờ Z, đều có bằng chứng file):
  - Pan-b (lần đầu) bắt đầu 05:52:47.341Z (startedZ; gate #4a sạch 05:52:29Z +
    #4b sạch 05:52:44Z — cờ vắng 2 lần kiểm liên tiếp, ĐÚNG luật mới).
  - Cờ DECODE-MEASURING xuất hiện (mtime file marker) lúc **05:53:08.170Z** —
    trong lúc pan-b vẫn chạy (pan-b kết thúc 05:53:41.459Z).
  - Watcher của P2 phát hiện lần đầu lúc **05:53:09.239Z**
    (`flagwatch-pan226b.log`, 16 dòng — poll 2 s/lần; log ghi ra /tmp, copy vào
    hidden_files sau gate sạch 06:02:43Z).
  - Cờ gỡ trước 06:02:20Z (poll chỉ-đọc 06:02:20Z đã gỡ) — cửa kéo dài ~9 phút
    12 giây (05:53:08Z → trước 06:02:20Z).
  - **Tái dựng ranh giới case (từ startedZ + totalMs từng case + setup ~4 s theo
    tiền lệ 225):** wav-steps ~05:52:51–05:52:57; mp3-steps ~05:52:58–05:53:04;
    sweep ~05:53:04–05:53:12; vid ~05:53:12–05:53:17. **Case vid chạy HOÀN TOÀN
    trong cửa — CHẮC CHẮN theo chặn dưới tối thiểu:** vid bắt đầu ≥ startedZ +
    setup tối thiểu 4 s + 3 khoảng load + 6,068 + 6,010 + 7,372 s = 05:53:11,6Z,
    tức ≥3,4 s SAU khi cờ mở (05:53:08.170Z); đuôi sweep nhiều khả năng chồng lấn
    (ước tính bắt đầu ~05:53:04–05:53:08, kết thúc ~05:53:12–05:53:15); wav/mp3
    xong TRƯỚC cờ.
  - **Số đo lần b-nhiễm (tính lại bằng đúng phương pháp analyze — xem §8):**
    tone max ngoài cửa sổ đầu 0,047781 dB (sạch); **vid max ngoài cửa sổ đầu
    0,096344 dB** (ô pan +0,5 L) — **gấp ~3,4 lần lần b chạy lại (0,028158 dB)**;
    cửa sổ đầu wav **−3,275626 dB** (đợt leo khởi động cực mạnh — xảy ra TRƯỚC
    khi cờ mở, xem dưới), mp3 +0,006403, vid −0,145439; sweep 0 dropout thực
    (first sound 168 ms); khung hình 219/214/257/169 — THẤP NHẤT đợt ở mọi case
    (vid chỉ 169 khung/5,01 s); ct-max vid chỉ 2,48 s (0,50× — chậm nhất đợt).
    **Bằng chứng chồng lấn làm lệch số đo vid là rõ ràng.**
  - **Hành động của P2 (KHÁC 225 — vì lần này âm thanh chạy TRONG cửa):**
    (1) CHỜ read-only tới khi cờ gỡ (poll 05:56:20Z/05:57:05Z/05:57:50Z/05:58:35Z/
    05:59:20Z/06:00:05Z/06:00:50Z/06:01:35Z còn mở; 06:02:20Z đã gỡ — KHÔNG ghi
    file nào trong lúc chờ); (2) double-gate sạch (#5a 06:02:28Z + #5b 06:02:43Z)
    rồi BẢO TOÀN lần b-nhiễm (đổi tên `pan226b-results.json` →
    `pan226b-contaminated-results.json`, md5 `14ad3960…`, + copy flagwatch log);
    (3) double-gate sạch (#6a 06:02:49Z + #6b 06:03:04Z) rồi **CHẠY LẠI lần b**
    (06:03:05.819Z → 06:03:51.722Z — NHANH NHẤT đợt, 45,9 s; khung hình
    301/267/306/215 — CAO NHẤT đợt ở mọi case; tone max 0,049761 dB; vid max
    0,028158 dB; KHÔNG có flagwatch log — không cờ nào hiện). File
    `pan226b-results.json` hiện tại LÀ bản chạy lại; mọi số verdict đứng trên 4
    lần SẠCH (a, b-chạy-lại, c, d).
  - **P2 KHÔNG tự phán vi phạm:** lần chạy BẮT ĐẦU với gate sạch 2 lần; cờ do
    luồng khác mở GIỮA lúc chạy (P2 không xác minh được chủ cờ từ marker — thư
    mục round226-p3 tồn tại với file probe, parent/T10 xác định chủ cờ); P2 không
    có cơ chế dừng giữa chừng một lần chạy đang dở (watcher chỉ ghi dấu, không
    kill). **Parent/T10 phán:** (i) có tính là vi phạm luật cờ DECODE của P2
    không (P2 cho rằng KHÔNG — lần chạy bắt đầu sạch, và P2 đã chạy lại sau khi
    cờ gỡ thay vì dùng số nhiễm); (ii) lần b CHẠY LẠI có được chấp nhận làm pass b
    hợp lệ không (P2 cho rằng CÓ — cùng script, cùng phương pháp, gate sạch 2
    lần, không cờ nào hiện trong lúc chạy, số đo nằm trong họ số của a/c/d);
    (iii) có cần luật bổ sung không (ví dụ: luồng mở cờ DECODE kiểm tra không có
    luồng nào đang chạy nặng trước khi mở cờ — đề xuất (iii) của P2 đợt 225, parent
    chưa chấp thuận ở (e)-225; sau lần thứ hai liên tiếp, P2 đề xuất lại).
  - Sau sự cố, P2 CHỜ read-only tới khi cờ gỡ rồi double-gate sạch mới chạy
    analyze/max/unit/tsc/vite (gates #7–#15, xem §7). **6/7 lần chạy nặng/ghi file
    KHÔNG chồng lấn cờ DECODE.**
  - Lưu ý: cửa sổ đầu wav lần b-nhiễm −3,275626 dB xảy ra TRƯỚC khi cờ mở (case
    wav chạy ~05:52:51–05:52:57Z, cờ mở 05:53:08Z) — là ramp khởi động dưới tải
    cao (T9 sampler khởi động 05:52Z + chuẩn bị đo của các luồng khác), KHÔNG phải
    hậu quả của cửa DECODE. Đừng quy sai nguyên nhân.
- **F-226-P2-2 — Đồng hồ media chạy chậm CẢ 4 LẦN SẠCH (tiếp F-225-P2-2).** Bằng chứng
  (ct-max / thời gian wall; tỉ lệ ≈ tốc độ đồng hồ):
  - tone steps (6,0 s wall): a 3,15/3,81 s (0,52/0,63×); b 4,78/3,97 s (0,80/0,66×);
    c 3,68/3,57 s (0,61/0,59×); d 3,51/3,76 s (0,58/0,63×).
  - sweep (7,3 s wall): a 4,29 s (0,58×); b 4,50 s (0,62×); c 4,32 s (0,59×);
    d 5,43 s (0,74×).
  - vid (5,0 s wall): a 3,20 s (0,64×); b 3,28 s (0,65×); c 2,92 s (0,58×);
    d 3,55 s (0,71×).
  - Lần b-nhiễm chậm nhất vid 2,48 s (0,50× — trong cửa DECODE, xem §4 trên).
  - Số khung rAF tương quan chặt với ct-max: a 214/248/267/187 khung; b
    301/267/306/215; c 228/237/297/207; d 230/236/317/206; b-nhiễm 219/214/257/169
    — lần nào ít khung thì ct-max thấp. Trong mỗi hold, ct tăng đơn điệu, không
    pause — media chạy đều chậm, không phải dừng hẳn.
  - Đợt này chậm tương đương đợt 225 (225: 0,52–0,82×; 226: 0,52–0,80×) — có thể
    do nhiều luồng chạy song song trên boot #171 mới (P3 sampler v2 + T8 harness
    + T9 sampler + các luồng khác cùng khung giờ 05:50–06:15Z) + hiệu năng boot
    mới chưa ổn định. **Số đo vẫn HỢP LỆ** (RMS lấy trên cửa sổ steady-state ở
    mỗi hold; mọi ô vid vẫn trong giới hạn với biên lớn; tone chỉ 1 ô vượt
    0,000761 dB — trong mức chấp nhận ô đơn). **KHÔNG chạy lại.** Hành động sang
    227: giữ đề xuất tách pha nặng P2/P3 + cân nhắc warm-up (xem §3.4).

## §5. Baseline + test (không đổi code nên chỉ hồi quy)

- Unit test `audioEngine212P2.test.ts`: **22/22 PASS** (22 nhóm assert trong 1 file test,
  node --experimental-strip-types, chạy từ gốc repo theo đúng hướng dẫn trong file;
  ~06:10:42Z, boot #171).
- `tsc --noEmit` (apps/web): **0 lỗi** (06:11:07–06:12:47Z, ~100 s, boot #171).
- `vite build` (apps/web): **PASS, built in 16,23 s** (~06:13:09–06:13:31Z, boot #171)
  — dist byte-identical với bản trước build (cùng tên file + cùng md5 đầy đủ).
- Baseline không đổi: guard 11,5 (enhancePreview.ts:640 `DENOISE_SIGMA_BAND_MIN_CEILING = 11.5`);
  tally 42 (giữ nguyên như 225 — không đo lại vì không sửa code).
- Code đo (md5 khớp đợt 213–225 từng file — kiểm 06:13:38Z (#171)):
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
  file trên khớp đợt 213–225 + mọi lần ghi của tôi đều ở hidden_files/round226-p2.

## §6. Giới hạn / nợ sang P2-227

1. **Giới hạn stereo đứng 0,049 dB:** max đợt này 0,049761 dB — **1/56 ô vượt
   0,000761 dB, trong mức chấp nhận ô đơn ≤0,005 dB theo tiền lệ đứng 218/219**
   (218: ô đơn 0,052 dB là nhiễu analyser, parent GIỮ 0,049 dB; 219: ô 0,049399 dB,
   vượt 0,0004 dB — nhiễu analyser, trong mức chấp nhận ô đơn ≤0,005 dB; 225 §6.1
   ghi rõ "mức chấp nhận ô đơn vượt ≤0,005 dB"). Ô wav/mp3 pan −0,5 L/R vẫn là max
   4/4 lần (0,042–0,050 dB đợt này; 17 lần 218–226: 0,041–0,052 dB) — dao động ngẫu
   nhiên quanh ~0,047 dB, không lệch hệ thống. **Chuỗi 0/56 ô vượt DỪNG ở 5
   (221–225) — KHÔNG có lần sạch thứ 6.** Giới hạn 0,049 dB đang NGANG mức nhiễu
   analyser; nếu parent muốn biên an toàn thì nới lên ≤0,06 dB (đề xuất cũ
   F-218-P2-2) hoặc giữ nguyên và tiếp tục chấp nhận ô đơn là nhiễu. P2 không tự
   quyết.
2. **Media tone 8 s (F-221-P2-1):** đã sửa xong — dùng tiếp tone-stereo-8s.wav/mp3
   cho các đợt sau (đo steps 6,0 s / sweep 7,3 s < 8,0 s, còn biên ≥0,7 s). Không
   cần làm lại trừ khi thời gian đo tone thay đổi.
3. **Media vid 8 s (F-219-P2-1):** đã sửa xong — dùng tiếp vid-audio-8s.mp4 cho
   các đợt sau (đo 5,0 s < 8,0 s, còn biên 3,0 s). Không cần làm lại trừ khi
   thời gian đo vid thay đổi.
4. **Cửa sổ đầu vid có ramp (F-220-P2-2): TÁI DIỄN ở lần a + lần d — NỢ GIỮ MỞ.**
   Lần a: tone mp3 −0,121054 dB + vid −0,098272 dB (≈ hệt 225a). Lần d: tone wav
   −0,352088 dB (lớn nhất từng ghi). Giả thuyết sửa đổi (xem §3.4): ramp khởi động
   là hiện tượng hệ thống, mức độ phụ thuộc tải lúc bắt đầu case; phiên đầu trên
   boot mới chỉ là trường hợp dễ dính nhất. Nợ sang 227: cân nhắc warm-up trước
   khi đo (phát thử 1 case rồi bỏ, hoặc dời cửa sổ đo của hold đầu muộn hơn) —
   parent quyết có đổi phương pháp đo không.
5. **Đồng hồ media chạy chậm (F-226-P2-2, từ F-225-P2-2):** lặp lại — cả 4 lần sạch
   đều chậm (0,52–0,80×, tương đương 225). Theo dõi ở 227; nếu vid max tiến sát
   0,12 dB hoặc tone vượt 0,049 dB quá mức chấp nhận ô đơn thì cân nhắc chạy lại
   vào khung giờ P3 không chạy nặng; đề xuất điều phối tách pha nặng P2/P3.
6. **Cờ DECODE mở giữa lúc chạy nặng (F-226-P2-1):** parent/T10 phán (i) có tính vi
   phạm không; (ii) lần b chạy lại có được chấp nhận làm pass b hợp lệ không
   (P2: có — xem §4); (iii) có cần luật bổ sung không (luồng mở cờ DECODE kiểm
   tra không có luồng nào đang chạy nặng trước khi mở cờ — đề xuất lại sau lần
   thứ hai liên tiếp).
7. **Mono: ĐÃ DỪNG** theo (d2)-219 — không đo lại trừ khi parent yêu cầu (không có số
   mono mới đợt này; render bỏ 10 spec mono).
8. Chưa đo kéo pan trên timeline thật của app (clip audio trong timeline
   + play + kéo slider track/clip lúc đang phát) — nợ từ 215, giữ nguyên.
9. Chưa đo pan với keyframes pan (không có keyframe pan trong spec đợt này).
10. MixerMeter mono/stereo với media thật: đã kiểm qua hook/display đợt 213,
    chưa đo lại bằng media thật đợt này (ngoài phạm vi (e)).
11. Smoke.spec.ts vẫn không chạy được bằng `npx playwright test` trên VM này
    (@playwright/test không được cài — như đợt 213–225);
    selector đã xác minh live bằng playwright-core thay thế (đợt 213; đợt này chỉ
    hồi quy UI tối thiểu 5/5 ×5).
12. Quy tắc bỏ cửa sổ đầu khi tính max (F-217-P2-1) giữ làm lưới an toàn + max luôn
    kiểm chính xác 6 chữ số thập phân, không chỉ số làm tròn (F-219-P2-2) + quy
    ước đếm ô ghi rõ ở §2 (bài học đợt này: đếm 20 ô của 219/220 không ghi rõ
    cách đếm).

## §7. W1 + giới hạn tự kiểm

- **W1: 0 VI PHẠM (P2 tự kiểm — KHÔNG đối chiếu được windows.md của T4-226).**
  T4-226 chưa công bố windows.md lúc P2 viết LIMITS này (thư mục round226-t4 có
  script attempt đang chạy, chưa có file windows.md — kiểm 06:13:38Z). Mọi lần kiểm
  gate của P2 đều sạch (không marker nào tồn tại ở bất kỳ lần kiểm nào); không có
  file P2 nào có mtime trong khoảng của bất kỳ cửa W1 nào mà P2 quan sát được
  (không cửa W1 nào được quan sát trong cả đợt làm việc của P2 — 0 marker W1
  xuất hiện ở bất kỳ lần kiểm gate hay poll nào).
  Kiểm CẢ BỐN đường marker (`repo-1/W1-ACTIVE` + `hidden_files/W1-ACTIVE` +
  `hidden_files/round225-t4/W1-ACTIVE` + `hidden_files/round226-t4/W1-ACTIVE`) +
  cờ DECODE-MEASURING ở đầu MỌI lệnh nặng (gate226.sh, trong cùng lệnh), theo quy
  tắc đứng (p2)-218 + bài học F-218-P1-1 (kiểm 3 đường — đợt này kiểm 4 đường,
  thêm round226-t4) + F-216-P2-1 (kiểm gate riêng/trước) + kỷ luật DECODE mới
  (g)-223/(e)-224/(e)-225 (vắng 2 lần kiểm liên tiếp mới chạy/ghi — xem §2) +
  **luật W1 siết (g)-225 (watcher ghi log ra /tmp, chỉ copy vào hidden_files sau
  gate sạch — xem §2)** + bài học F-222-P2-2 (KHÔNG sửa LIMITS trong cửa W1; gộp
  các lần sửa, viết xong trước khi cửa mở — đợt này LIMITS viết MỘT lần duy nhất,
  ngay sau gate #15 sạch 06:16:41Z).
  Lưu ý: P2 kiểm 4 đường (round225-t4 + round226-t4); watch-flag226.sh kiểm 6 đường
  (thêm round224-t4) — tập kiểm của watcher là siêu tập, an toàn hơn.
- **Một cửa DECODE-MEASURING trong lúc tôi làm việc (chủ cờ chưa xác minh — xem §4):**
  - **Cửa #1: MỞ 05:53:08.170Z (mtime marker) → GỠ trước 06:02:20Z** (~9 phút
    12 giây). Watcher phát hiện lần đầu 05:53:09.239Z (flagwatch-pan226b.log,
    16 dòng); poll read-only 05:56:20Z/05:57:05Z/05:57:50Z/05:58:35Z/05:59:20Z/
    06:00:05Z/06:00:50Z/06:01:35Z (còn mở), 06:02:20Z (đã gỡ). **Chồng lấn với
    lần pan-b đầu** (xem F-226-P2-1, §4): case vid chạy hoàn toàn trong cửa, đuôi
    sweep chồng lấn; wav/mp3 xong trước cờ. **5/6 lần chạy nặng CÓ WATCHER không
    chồng lấn** (render, pan a, pan b chạy lại, pan c, pan d — các file
    flagwatch-*.log của chúng đều KHÔNG TỒN TẠI); analyze/max chạy double-gate
    KHÔNG watcher (sau khi cờ gỡ); unit/tsc/vite chạy sau khi cờ gỡ + gate sạch.
  - Trong lúc chờ cờ gỡ, P2 chỉ chạy lệnh đọc-only (ls/stat/md5sum/sleep/poll —
    KHÔNG ghi file nào). Lần kiểm nguồn 06:13:38Z (md5sum/stat — chỉ đọc) rơi
    vào sau khi cờ gỡ.
- Các lần kiểm (giờ Z, đều lượt exec riêng hoặc đầu lệnh nặng):
  #1 05:50:03 (mở đợt — kiểm boot #171 + 3 nguồn + 4 W1 + DECODE),
  #2a 05:50:20 + #2b 05:50:35 (chạy render),
  #3a 05:51:00 + #3b 05:51:15 (chạy pan226a),
  #4a 05:52:29 + #4b 05:52:44 (chạy pan226b lần đầu — nhiễm),
  **cờ DECODE mở 05:53:08.170Z (giữa pan-b — xem F-226-P2-1)**,
  #5a 06:02:28 + #5b 06:02:43 (bảo toàn lần b-nhiễm + copy flagwatch log),
  #6a 06:02:49 + #6b 06:03:04 (chạy lại pan226b),
  #7a 06:03:59 + #7b 06:04:15 (chạy pan226c),
  #8a 06:05:18 + #8b 06:05:33 (chạy pan226d),
  #9a 06:06:35 + #9b 06:06:51 (chạy analyze),
  #10a 06:07:40 + #10b 06:07:55 (chạy max),
  #11a 06:10:25 + #11b 06:10:40 (chạy unit test),
  #12a 06:10:52 + #12b 06:11:07 (chạy tsc),
  #13a 06:12:54 + #13b 06:13:09 (chạy vite build),
  #14 06:13:38 (kiểm cuối — boot #171 + 3 nguồn + 4 W1 + DECODE, sạch;
  GAP đổi do T01-226 append §153 lúc 06:06:55Z — công việc bình thường, xem §1),
  #15a 06:16:26 + #15b 06:16:41 (trước khi viết LIMITS — kiểm boot #171 +
  aggregate-225 2daf2cdb + 4 W1 + DECODE, sạch).
- Các lần poll chỉ-đọc trong lúc chờ cờ DECODE gỡ: 05:56:20Z (còn mở),
  05:57:05Z (còn mở), 05:57:50Z (còn mở), 05:58:35Z (còn mở), 05:59:20Z (còn mở),
  06:00:05Z (còn mở), 06:00:50Z (còn mở), 06:01:35Z (còn mở), 06:02:20Z (đã gỡ).
- Chạy nặng trong đợt (đều trên #171; đều ngoài mọi cửa W1 quan sát được; tsc/vite
  build chạy khi cờ DECODE vắng): render.js 6 lượt (~10 s), vite preview 5 phiên
  (5193) + media server (5194) + Chromium headless 5 phiên (~63 s + ~54 s + ~46 s +
  ~52 s + ~50 s), vite build 1 lần (16,23 s), tsc 1 lần (~100 s), unit test 1 lần (~2 s).
- File evidence/log trong cửa DECODE: **2 file** — `pan226b-contaminated-results.json`
  (gốc ghi 05:53:41Z, trong cửa #1 — xem F-226-P2-1; đổi tên sau khi cờ gỡ) +
  `flagwatch-pan226b.log` (ghi dấu 05:53:09–05:53:40Z — chính là bằng chứng watcher,
  ghi ra /tmp trong lúc chạy, copy vào hidden_files SAU khi cờ gỡ + gate sạch).
  Ngoài 2 file này, 0 file P2 nào có mtime trong cửa DECODE.
  File evidence/log trong cửa W1: không có (0 marker W1 nào được quan sát trong
  cả đợt làm việc của P2).

## §8. File đã đổi + evidence

- **Code repo đổi: 0 file** (chỉ đo, không sửa — balance pan + cộng-kẹp giữ nguyên
  theo (e)-222 / F-212-P2-1).
- File repo thêm: `docs/PHASE9_ROUND226_P2_LIMITS.md` (file này).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round226-p2.txt`
  (NUL-delimited, **1 entry**: `docs/PHASE9_ROUND226_P2_LIMITS.md` —
  theo tiền lệ T7/T56/P2 đợt 213–225 cho luồng chỉ viết LIMITS).
- Evidence: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round226-p2/`
  (pan226.mjs, render226.mjs, analyze226.py, max226.py, gate226.sh, watch-flag226.sh,
  run-heavy226.sh — xem §2):
  `pan226a-results.json` (161.472 B, 05:52:20Z), `pan226b-results.json` (bản CHẠY LẠI,
  190.507 B, 06:03:51Z, md5 `6a0417fd…`), `pan226b-contaminated-results.json` (151.719 B,
  05:53:41Z — bản nhiễm, md5 `14ad39606652620208214d1e66168599`),
  `pan226c-results.json` (170.627 B, 06:05:09Z, md5 `bf0a0e5b…`),
  `pan226d-results.json` (173.990 B, 06:06:26Z, md5 `929919ab…`),
  `flagwatch-pan226b.log` (1.856 B, 16 dòng — md5 `1f08772f7f09cd62309be2650e1b0486`),
  `render226-results.json` (8.334 B, 6 spec, 6/6 OK, 05:50:52Z),
  `analyze226-results.txt` (18.035 B, đủ 4 lần sạch + TÓM TẮT, 06:06:51Z),
  `max226-results.txt` (3.070 B, max chính xác 6 chữ số + đếm ô vượt + loop-wrap, 06:07:55Z),
  `r226-*.spec.json` (6 file, 05:50:36–05:50:52Z),
  `media/` (7 file: tone-stereo.wav `6b14a452`, tone-stereo-214.mp3 `de65b3bc`,
  vid-audio.mp4 `590d6fac`, black.mp4 `f4fadbaa` — 4 file byte-identical với 225;
  vid-audio-8s.mp4 `7a880825` — 8,000 s, 204.136 B, byte-identical với 225;
  tone-stereo-8s.wav `71809604` — 8,000 s, 1.536.044 B, byte-identical với 225;
  tone-stereo-8s.mp3 `b9b63282` — 8,000 s, 68.181 B, byte-identical với 225),
  `out/` (6 mp4 render + 6 wav giải mã),
  5/6 file flagwatch-*.log KHÔNG TỒN TẠI (0 cờ hiện trong lúc việc nặng chạy);
  chỉ `flagwatch-pan226b.log` TỒN TẠI (16 dòng — xem §4). Analyze/max chạy
  double-gate KHÔNG watcher nên không có flagwatch log (sau khi cờ gỡ).
  Số lần b-nhiễm tính lại trong §4 bằng script python chỉ-đọc (đúng phương pháp
  analyze226.py: cửa sổ nửa-mở [t0,t1), RMS tuyến tính rồi đổi dB) — kết quả:
  tone max ngoài cửa sổ đầu 0,047781 dB; vid max ngoài cửa sổ đầu 0,096344 dB;
  cửa sổ đầu wav −3,275626 / mp3 +0,006403 / vid −0,145439 dB; sweep 0 dropout
  thực (first sound 168 ms).
- Media gốc (read-only, không sửa): P1-213 `tone-stereo.wav`, `vid-audio.mp4`,
  `black.mp4`; P2-214 `tone-stereo-214.mp3`.
- Script đo (đầu-8 md5): pan226.mjs, render226.mjs, analyze226.py, max226.py,
  gate226.sh, watch-flag226.sh, run-heavy226.sh (thích ứng từ 225, chỉ đổi tên/
  đường dẫn — diff đã kiểm, không đổi logic).
- `.done`: `docs/PHASE9_ROUND226_P2_LIMITS.md.done` cạnh LIMITS — viết SAU
  KHI LIMITS đóng băng (bài học P4-213 .done STALE 86 s; P3-214 LIMITS cắt cụt —
  file này đã kiểm đủ §0–§9 + verdict trước khi ghi .done).

## §9. (q) + verdict

- **(q) đợt 226 (theo GAP §153 + §14.2-225 bản parent):**
  **T10-226 trước 257 → sau 258; điều phối-226 = 259; parent-226 trước 259 → sau 260.**
  (P2 chỉ trích dẫn theo §153, không tự tính lại chuỗi; parent/T10 phán khi đóng.)
- **Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN.** Parity preview↔render bằng media thật ĐẠT
  trên vid theo giới hạn đứng: vid cửa dài |Δ| ≤ **0,070 dB** trên 20/20 ô bước-pan
  ngoài cửa sổ đầu (≤0,12 dB — ĐẠT với biên 0,050 dB; kém êm hơn đợt 225 (0,067 dB)
  một chút nhưng vẫn cách xa giới hạn); tone stereo |Δ| max CHÍNH XÁC **0,049761 dB**
  trên 56/56 ô ngoài cửa sổ đầu (**1/56 ô vượt giới hạn đứng 0,049 dB, vượt
  0,000761 dB — trong mức chấp nhận ô đơn ≤0,005 dB theo tiền lệ đứng 218/219;
  chuỗi 0/56 ô vượt DỪNG ở 5 (221–225), KHÔNG có lần sạch thứ 6**); cửa sổ đầu
  lần a TÁI DIỄN (tone mp3 −0,121054 dB + vid −0,098272 dB ≈ hệt 225a — theo
  F-217-P2-1 thì không tính vào max verdict) VÀ lần d wav −0,352088 dB (lớn nhất
  từng ghi — xem §3.4; **F-220-P2-2 GIỮ MỞ** với giả thuyết sửa đổi); sweep 0
  dropout thực ×4 (luật đếm sau first sound); loop-wrap = 0 trên 16/16 case;
  UI 5/5 ×5; không sửa code; unit 22/22, tsc 0, vite build PASS.
  **Điều kiện duy nhất từ phía P2:** parent/T10 chấp nhận pass b CHẠY LẠI là pass b
  hợp lệ sau F-226-P2-1 (cùng script, cùng phương pháp, gate sạch 2 lần, không cờ
  nào hiện trong lúc chạy, số đo nằm trong họ số của a/c/d — xem §4); nếu không
  chấp nhận, verdict P2 rút thành 3 lần sạch (a/c/d) + lần b nhiễm chỉ dùng làm
  corroboration (tone 0,047781 dB vẫn sạch; vid 0,096344 dB vẫn ≤0,12 dB).
  Lưu ý parent/T10: (1) tone max sát giới hạn (vượt 0,000761 dB) — parent cân nhắc
  lại đề xuất nới 0,06 dB (F-218-P2-2) hoặc giữ nguyên + chấp nhận ô đơn là nhiễu
  (tiền lệ 218/219); (2) F-226-P2-1 (cờ DECODE mở giữa lúc pan-b đang chạy — lần
  thứ hai liên tiếp; P2 đã chạy lại lần b — parent/T10 phán (i)/(ii)/(iii) ở §4);
  (3) F-226-P2-2 (đồng hồ media chạy chậm cả 4 lần sạch, tương đương đợt 225 — số
  đo vẫn hợp lệ, KHÔNG chạy lại); (4) F-220-P2-2 tái diễn ở lần a VÀ lần d — P2
  giữ nợ MỞ, giả thuyết sửa đổi + đề xuất warm-up ở §3.4 (parent quyết có đổi
  phương pháp đo không); (5) P2-227 dùng tiếp media tone 8 s + vid-audio-8s.mp4
  (không cần làm lại media).
  (6) W1 0 vi phạm theo tự kiểm của P2 (windows.md T4-226 chưa công bố lúc viết —
  xem §7); DECODE 1 cửa chồng lấn lần pan-b đầu (F-226-P2-1 — parent/T10 phán).
  **Lưu ý parent:** nguồn quyết là aggregate-225 BẢN PARENT 43.837 B /
  `2daf2cdb` (kiểm md5 lúc mở đợt 05:48Z + trước khi viết LIMITS 06:13:38Z —
  ổn định); GAP đổi do T01-226 append §153 lúc 06:06:55Z (công việc bình thường —
  1.553.516 B / `d15a231d`); boot #171 xuyên suốt mọi phép đo (btime 1796102641,
  boot_id `5a83b732-…`, không reboot trong lúc đo; #170 chết ~05:24:01Z trước khi
  P2 bắt đầu); W1 0 vi phạm theo tự kiểm; DECODE 1 chồng lấn lần pan-b đầu
  (F-226-P2-1 — P2 đã chạy lại lần b sạch); mono đã dừng theo dõi, không có số
  mono mới.
