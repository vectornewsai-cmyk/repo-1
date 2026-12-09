# PHASE9_ROUND232_P1_LIMITS.md — P1-232 (Audio Mixer: E21 Ducking × Ngưỡng + Tách Artefact Đuôi PCM Thô vs AAC + Solo 7 Track)

## §0. Bối cảnh, nguồn gốc, luật dừng

- **Đợt 232** — Editing Core — Audio Mixer, đợt thứ 42 theo hướng mới. Mở lượt cron
  15:35 +07 04/12/2026 (run 264). Hạn cứng 11:35:51Z 04/12/2026; cờ nộp trước ~11:00Z.
- **Boot mở đợt: #180** (btime 1796368881 = 07:21:21Z 04/12, boot_id
  `e94fd474-314d-43da-a9bd-3eefc461e91c`) — xác nhận bởi parent trong §14.2-231 (f)
  (parent xác minh trực tiếp) + survey T01-232 (09:03–09:06Z, 12/12 nguồn khớp,
  GAP §160) + kiểm lại trực tiếp lúc mở 09:03:29Z (boot_id khớp
  `/proc/sys/kernel/random/boot_id`; btime khớp) và lúc 09:35:49Z (không đổi —
  không có reboot mới trong lúc đợt chạy).
  **POSTBOOT #179 PASS** (sau repair — theo (f)-231, nợ T56-231 đã trả trong đợt 231).
  **POSTBOOT #180 CHƯA CÓ** (nợ T56-232). **REDO VẪN HỎNG — ĐÃ XÁC ĐỊNH**
  (theo (f)-231: unit T56-231 cài trên #179 KHÔNG TỒN TẠI trên #180 —
  `/etc/systemd/system` không sống qua reboot trên VM này; T56-232 PHẢI cài lại
  ở vị trí bền + thử live).
- **Nguồn gốc xác minh lúc mở (~09:03Z) — KHỚP baseline brief:**
  agg-231 `docs/PHASE9_ROUND231_LIMITS.md` **85.905 B / `cc5d358c`**;
  GAP `PHASE9_GAP_ANALYSIS.md` **1.597.120 B / `2969c2a3` / 2.959 dòng**;
  **§14.2-231 bản parent 19 bullet (a)–(s)** (theo brief điều phối).
  **Nguồn gốc kiểm LẠI ngay trước khi viết (09:35:49Z) — THAY ĐỔI trong lúc đợt chạy
  (đã xác minh từng thay đổi, không thay đổi nào làm sai hướng làm của P1-232):**
  - GAP nay **1.617.708 B / `3a154e50` / 2.972 dòng** (+13 dòng): §160 do T01-232 viết
    — **xác minh là APPEND THUẦN: 1.597.120 byte đầu của GAP hiện tại md5 đúng
    `2969c2a3`**; phần thêm vào là §160 (tóm tắt đợt 231 theo §14.2-231 bản parent
    19 bullet + survey boot #180 12/12 + xác minh độc lập, KHÔNG theo bản 17 bullet
    song song).
  - agg-231 nay **88.624 B / `31851de1`** (lúc mở 85.905 B / `cc5d358c`): diễn biến
    3 bước trong lúc đợt chạy (theo §160 Provenance + (r)-231): (1) parent đính
    chính 6 điểm lúc 09:17:33Z → 88.189 B / `2bf0cc30` — lần ghi này rơi TRONG
    cửa DECODE đợt 232 (marker 09:13:31–09:21:44Z — chính cửa mà P1 chờ ở
    gate 2e→3a; T01-232 ghi nhận sự kiện, không phán vi phạm; parent phán theo
    quy tắc (i)-230); (2) tiến trình lạ lật §14.2 lúc 09:25:31Z → 92.156 B /
    `2b4fdcbf` (bản 17 bullet mạo danh parent, tuyên bố pre-fill #33);
    (3) parent KHÔI PHỤC §14.2 từ transcript của chính lượt đóng → bản hiện tại
    88.624 B / `31851de1` (19 bullet (a)–(s), quyết/số giữ nguyên toàn bộ —
    md5 mới do viết lại từ transcript). P1 đọc đầy đủ §14.2 bản hiện tại lúc
    ~09:36Z: verdict CHẤP NHẬN CÓ ĐIỀU KIỆN, đợt sạch thứ 23, tổng điền sẵn
    GIỮ 32, chuỗi khớp mới = 1 (274 ĐỨT tại T10-231 do đếm sai — xem (q)-231),
    (b) khớp brief điều phối, (s) xác nhận phạm vi P1-232 (E21 + tách artefact
    đuôi PCM thô vs AAC). Nội dung (b) KHÔNG đổi qua các bản — hướng làm của
    P1-232 không bị ảnh hưởng. Không có sóng lật nào khác trong phạm vi P1
    (ship md5 không đổi; test_232.js do P1 viết 09:25:57Z — sau cú lật
    09:25:31Z — md5 `de8287f9` kiểm lại 09:35:49Z, nguyên vẹn).
  Ship code: `server/render/src/render.js 2664d822`, `server/render/src/audiomix.js
  77141c00`, `apps/web/src/lib/psola.ts 0f04ed9d` — không đổi so với đợt 231
  (kiểm lúc setup, lúc chạy tsc/vite và 09:35:49Z).
- **Luật dừng:** trước MỌI lần ghi/khối nặng đều kiểm lại md5 các nguồn trên
  + 4 đường marker. Không tự khôi phục gì. Không dùng MEMORY.md hay AGENTS.md
  làm nguồn quyết.
- **Giao phẩm đợt này (3 file, xem §9):** LIMITS này + `.done` 0 B cùng tên +
  `server/render/src/test_audiomix_solo_232.js` (mới). **KHÔNG PUSH — chỉ stage.**
- **Lưu ý thủ tục (xem §7):** **F-232-P1-1 (MỚI, ứng viên)** — lần chạy E21 số 1
  viết TRONG cửa W1 (cửa mở giữa chừng, 5 s sau gate-check sạch); P1 tự báo
  đầy đủ bằng chứng, parent/T10 phán. **F-232-P1-2 (MỚI, xem §2)** — tách
  artefact đuôi PCM vs AAC + cơ chế nhánh nhạc kết thúc sớm.

## §1. E21 — Ducking × Ngưỡng: đơn điệu + khớp mô hình — ĐẠT

**Câu hỏi (§8.2 P1-231):** đường cong duck-theo-pan đã hoàn chỉnh 5 điểm; họ đường
cong còn thiếu trục ngưỡng — đo độ sâu duck ở threshold −25 dB và −37 dB (pan 0,
cùng spec E16), kỳ vọng đơn điệu theo ngưỡng.

**Giả thuyết (đọc code TRƯỚC khi đo + probe e21-probe232):** render.js:1404–1432:
`th = 10^(thresholdDb/20)` (kẹp ≥ 0,000976563); `mix = 1−10^(−duckAmountDb/20)`
= 0,748811 (duckAmount 12); ratio 4; sidechain SAU pan (pan 0 → không filter pan).
Mức sidechain hiệu dụng Lsc0 ≈ −25,47 dB (hiệu chuẩn từ E20 pan 0: độ sâu 2,91 dB
@ thr −31, mix 0,748811, ratio 4 — suy GR = 4,15 dB → Lsc0 = −31 + 4,15/0,75).
**Dự báo:** thr −25: excess −0,47 dB → GR ≈ 0 tuyến tính, chỉ còn dư soft-knee
(E18/E20 đo 0,66 dB dư khi sidechain ~2 dB DƯỚI ngưỡng) → **0,0–0,7 dB**
(mô hình naive Lsc=−24,1: 0,50 dB — cùng dải). Thr −37: excess 11,53 dB →
GR 8,65 dB → depth = −20log10(0,748811·10^(−8,65/20)+0,251189) = **5,55 dB**
(mô hình naive: 6,07 dB) → dải [5,3–6,3] dB. Đơn điệu: depth(−25) < 2,91 < depth(−37).
**ĐÍNH CHÍNH giả thuyết E20:** E20 viết "giọng RMS −27,1 dB" — SAI, đó là RMS của
file NHẠC tone-stereo (s0 −27,11). File GIỌNG tone880 RMS −24,1 dB (solo đơn
−24,1; trong mix −30,10 sau amix /2).

**Probe graph** (`scratch/e21-probe232.mjs`, gate 2a 09:08:02Z): T25
`threshold=0.056234` ✓ (= 10^(−25/20)); T37 `threshold=0.014125` ✓
(= 10^(−37/20)); C1 `threshold=0.028184` ✓; `mix=0.748811` ✓ cả ba;
`ratio=4` ✓; sidechaincompress CÓ ở cả ba, KHÔNG ở C2; `eval=frame` 0 (phẳng);
KHÔNG filter `pan=` nào (pan 0); amix cuối inputs=2 ✓.

**Thiết kế:** A nhạc = tone-stereo.wav (440L/660R), B giọng = tone880.wav
(880L/1320R), D = 4 s, pan 0, không solo. Ducking `{enabled, voiceTrackId:"b",
thresholdDb: -25/-37/-31, ratio:4, attackMs:20, releaseMs:250, duckAmountDb:12}` —
Y HỆT E16/E20 trừ ngưỡng. Đối chứng cùng lượt: C1 = thr −31 + ducking BẬT
(kỳ vọng 2,91 dB); C2 = ducking TẮT (mức tự do, kỳ vọng −30,12).

**Kết quả render thật** (`scratch/e21-232.mjs`, 3 lần chạy độc lập; mức phẳng =
median w0–w2 theo quy tắc F-228-P1-1; 3 lần: flats **giống hệt nhau từng số**):

| Lần chạy | T25 440L/660R phẳng | T37 440L/660R phẳng | C1 440L/660R phẳng | C2 440L/660R phẳng |
|---|---|---|---|---|
| 1 (09:08Z) | −30,61 / −30,63 | −35,69 / −35,66 | −33,03 / −33,04 | −30,10 / −30,11 |
| 2 (09:23Z) | −30,61 / −30,63 | −35,69 / −35,66 | −33,03 / −33,04 | −30,10 / −30,11 |
| 3 (09:23Z) | −30,61 / −30,63 | −35,69 / −35,66 | −33,03 / −33,04 | −30,10 / −30,11 |

Độ sâu duck (C2flat − variantFlat), cả 3 lần giống hệt nhau:
**T25 = 0,51 / 0,52 dB** (dự báo 0,0–0,7 ✓; mô hình naive 0,50 — lệch 0,01 dB);
**T37 = 5,59 / 5,56 dB** (dự báo 5,55 Lsc0 — lệch **0,04 dB**; naive 6,07 —
lệch 0,48 dB); **C1 = 2,93 / 2,94 dB** (kỳ vọng 2,91 — lệch 0,02/0,03 dB,
khớp E16/E17/E18/E19/E20). Đơn điệu: 0,51 < 2,93 − 1,0 VÀ 5,59 > 2,93 + 1,5
(cả 2 kênh ✓). Giọng phẳng mọi render: 880L/1320R −30,10/−30,13 (mô hình
−30,10; lệch ≤ 0,03 dB — giọng không bị duck, không phụ thuộc ngưỡng ✓).
Tiêu chí (a)–(e) ghi TRƯỚC khi đo đều ĐẠT cả 3 lần, cả 2 kênh.

**Quan sát w3 (không dùng cho verdict, chỉ ghi nhận artefact đuôi — xem §2):**
lần 1 T25 w3 bước (440L −32,14 so với phẳng −30,61 = 1,53 dB; giọng 880L
−28,85 so với −30,10 = +1,25 dB — nhạc xuống + giọng lên, chữ ký tái chuẩn
hoá amix); lần 1 + lần 3 C1 w3 −33,71/−29,50 (nhạc −0,68 dB, giọng +0,60 dB —
dưới ngưỡng 1,0 dB); lần 2 T25 w3 −31,30/−29,50 (nhạc −0,69 dB, giọng +0,60 dB).
T37/C2 w3 sạch cả 3 lần. Flats/depths không bị w3 làm lệch (quy tắc F-228-P1-1).

**KẾT LUẬN: E21 ĐẠT.** Họ đường cong ducking nay có thêm trục ngưỡng 3 điểm thực đo
(độ sâu duck, pan 0): thr −25 → **0,51 dB**; thr −31 → **2,93 dB**; thr −37 →
**5,59 dB** — đơn điệu, khớp mô hình mix + GR tuyến tính (hiệu chuẩn Lsc0) trong
0,04 dB ở điểm xa nhất. Cùng với đường cong duck-theo-pan 5 điểm (E20), họ
ducking đã có 2 trục thực đo; trục còn thiếu: ratio (đề xuất E22, xem §8).

## §2. F-232-P1-2 (MỚI) — Tách artefact đuôi PCM thô vs AAC: artefact CÓ trong PCM thô, AAC không thêm; cơ chế = nhánh nhạc đã duck kết thúc sớm

**Câu hỏi (§8.1 P1-231 + nợ §13 agg-231):** artefact đuôi (bước w3/fine, tái hiện
OP 11/20 đợt 231) nằm ở graph live TRƯỚC encoder hay ở encoder AAC / padding
cuối stream?

**Thiết kế** (`scratch/pcm232.mjs`; cùng spec ducking C1, tone 440/660 +
880/1320, ffmpeg 8.1.2; graph lấy từ dry-run render.js rồi phẫu thuật chuỗi —
KHÔNG sửa code ship):
- **PCM (20×):** graph gốc → pcm_s16le wav 48k, KHÔNG qua AAC (đo trực tiếp).
- **AAC (20×):** graph gốc → AAC mp4 128k → decode wav 48k (y hệt buf231 OP).
- **DT (10×, MỚI):** graph với `dropout_transition=2` ở amix cuối (thay 0) →
  pcm wav — thử nghi ngờ §8.1: dropout_transition=0 cắt mẫu đuôi khi một nhánh
  kết thúc sớm hơn nhánh còn lại.
- Chạy **XEN KẼ round-robin** (i=1..20: PCM, AAC; thêm DT khi i≤10).
- **Tiêu chí bước Y HỆT buf231** (fine 0,1 s từ t=2,5; median phẳng 7 cửa sổ đầu
  t=2,5–3,2; 2 cửa sổ cuối t≥3,8 lệch > 1,0 dB trên 440L hoặc 880L → bước).
  Phân loại mode theo mức 440L cửa sổ cuối: từng-phần ≥ −60 dB; đầy-đủ
  −100..−60 dB; nặng < −100 dB.
- **KIỂM GATE TRƯỚC MỖI LẦN RENDER** (4 marker; nếu HIỆN → dừng sạch, lưu kết
  quả từng phần, exit 3 = HOÃN — biện pháp mới sau F-232-P1-1, xem §7).
  Không lần nào phải hoãn (không marker nào hiện 09:24:08–09:24:46Z).
- **Verdict ghi TRƯỚC khi chạy:** artefact thuộc về graph live nếu PCM bước ≈ AAC
  (Fisher p > 0,05 VÀ |chênh tỉ lệ| ≤ 15 điểm %) VÀ đồng thuận cao (cùng bước/
  cùng sạch ≥ 15/20); thuộc về AAC nếu PCM ≤ 1/20 bước trong khi AAC bước > 0;
  DT chỉ được nhận nếu DT ≤ 1/10 VÀ PCM cùng đợt bước > 0 VÀ mức phẳng lệch
  ≤ 0,5 dB so với PCM.

**Kết quả** (50 lần render, `pcm232-results.json`):

| Biến thể | Bước | Lần bước | Mode | Mức phẳng trung vị (lần sạch) 440/880 | Thời lượng wav trung vị | Thời gian TB (min–max) |
|---|---|---|---|---|---|---|
| PCM (thô) | **13/20** | 3, 4, 5, 7, 8, 9, 10, 11, 12, 14, 15, 18, 20 | từng-phần 10, nặng 3 | −33,04 / −30,10 | **4,000 s** | 315 ms (166–833) |
| AAC | **11/20** | 1, 2, 5, 7, 9, 10, 13, 14, 15, 18, 19 | từng-phần 10, đầy-đủ 1 | −33,04 / −30,11 | **4,011 s** | 774 ms (445–1.647) |
| DT (dropout 2, PCM) | **8/10** | 1, 2, 3, 4, 7, 8, 9, 10 | từng-phần 6, nặng 2 | −33,04 / −30,10 | 4,000 s | 178 ms (166–221) |

- **Đồng thuận PCM vs AAC: 10/20 cặp** (cùng bước 7, cùng sạch 3; chỉ PCM bước 6,
  chỉ AAC bước 4). **Fisher exact p = 0,7475** (bảng [[13,7],[11,9]]).
- **Verdict theo quy tắc ghi trước: CHƯA PHÂN ĐỊNH ĐƯỢC** (đồng thuận 10/20 <
  15/20 — tiêu chí "artefact thuộc graph live" KHÔNG đạt; đồng thời PCM 13/20
  nên tiêu chí "thuộc AAC" cũng KHÔNG đạt). P1 BÁO ĐÚNG quy tắc đã đăng ký,
  không kết luận ép — nhưng bằng chứng dưới đây (phân tích sau đo) đủ mạnh
  để giao hướng 233 (xem cuối mục).
- **Bằng chứng artefact thuộc về graph live (KHÔNG phải AAC):**
  1. **Artefact TỒN TẠI trong PCM thô (13/20) với chữ ký LƯỢNG TỬ HOÁ giống hệt
     AAC** — từng-phần: d440 = 12,10, d880 = 4,85 (PCM) vs d440 = 12,10,
     d880 = 4,76 (AAC); mức cuối 440L −45,15 cả hai; nặng: mức cuối −129,39
     (PCM) / −94,96 (AAC, mode đầy-đủ — cùng dạng, chỉ khác sàn nhiễu sau
     decode). Artefact chỉ-do-encoder KHÔNG THỂ xuất hiện trong PCM thô.
  2. **Tỉ lệ bước không khác biệt** (13/20 vs 11/20, Fisher p = 0,75) — không
     có bằng chứng AAC thêm bước nào trên nền graph.
  3. **Đồng thuận thấp được giải thích bằng cuộc đua thời gian theo từng lần
     gọi process** (không phải bằng encoder): mỗi lần ffmpeg là một process
     mới, việc bước hay không phụ thuộc scheduling nội bộ; 10/20 cặp discordant
     ≈ đúng mức đồng thuận kỳ vọng nếu hai lần gọi độc lập (tỉ lệ ~0,6/0,55 →
     đồng thuận kỳ vọng ~10,2/20). Chữ ký bước thì tất định (cùng các số
     12,10 / 4,85 / −45,15 / −129,39 lặp lại), còn lần nào bước thì ngẫu nhiên
     theo thời điểm — cùng mẫu với buf231 (bước trùng theo thời gian, không
     theo biến thể).
  4. **Wav AAC-decode DÀI hơn PCM 11 ms (4,011 s vs 4,000 s)** — encoder
     delay/padding, KHÔNG phải cắt ngắn; không thể giải thích bước đuôi
     100–200 ms.
- **Cơ chế — GIẢI MÃ CHỮ KÝ BƯỚC (mới, từ số đo này):** mode từng-phần:
  cửa sổ cuối [3,9–4,0] nhạc −45,15 (tức −12,11 dB so với phẳng −33,04 →
  biên độ còn 0,248 ≈ 1/4 cửa sổ) + giọng −25,25 (tức +4,85 dB → biên độ
  1,748 ≈ 0,25×1 + 0,75×2). **Nhánh nhạc đã duck [ddk] KẾT THÚC SỚM ~25 ms**
  (còn nhạc 1/4 cửa sổ cuối), và amix cuối (normalize mặc định, chia theo số
  input đang hoạt động) tái chuẩn hoá → giọng nhảy +6 dB trong 3/4 cửa sổ
  còn lại. Mode nặng: cửa sổ [3,8–3,9] nhạc −41,01 (≈ 40% còn) + giọng +4,08;
  cửa sổ cuối nhạc −129,39 (câm hẳn) + giọng +6,02 (nhân đôi cả cửa sổ) →
  **nhánh nhạc kết thúc sớm ~160 ms.** Mode đầy-đủ (AAC 13): cùng dạng
  (−41,09/−94,96; giọng −26,21/−24,07). Ba mode rời rạc đợt 228/229/230/231
  nay có lời giải cơ chế thống nhất: **điểm cắt của nhánh [ddk] biến thiên
  theo từng lần chạy (~25 ms / ~160 ms / không cắt).**
- **DT (dropout_transition=2): KHÔNG đạt tiêu chí nhận (8/10 > 1/10).**
  Nhưng DT **triệt triệu chứng giọng**: d880 = 0,14 (giọng phẳng ở đuôi —
  dropout_transition làm mềm tái chuẩn hoá) trong khi nhạc vẫn bước
  (d440 = 11,99, mức cuối −45,04). Cùng mẫu với BC đợt 231 (apad sau [ddk]:
  chỉ lệch 440L, 880L phẳng d880 = 0,02–0,09): **DT/BC chỉ che triệu chứng
  tái chuẩn hoá, KHÔNG sửa gốc (nhạc vẫn cắt sớm).** Mức phẳng DT lệch
  0,00 dB so với PCM (không đổi mức duck).
- **Tải hệ thống:** render PCM chậm dần trong đợt (i≤14: 166–253 ms; i≥15:
  411–833 ms — các luồng đợt 232 chạy song song); AAC 445–1.647 ms.
  Tỉ lệ bước không tương quan rõ với thời gian render.

**KẾT LUẬN §2: artefact đuôi thuộc về graph live — nhánh nhạc đã duck [ddk]
kết thúc sớm (25 ms mode từng-phần, ~160 ms mode nặng) → amix cuối tái chuẩn
hoá → giọng nhảy +6 dB. AAC KHÔNG tạo thêm artefact (tỉ lệ bước ≈ PCM,
Fisher p = 0,75; wav decode dài hơn, không ngắn hơn). F-232-P1-2 giao 233:
cô lập [ddk] (render riêng nhánh ducked ra wav, đo độ dài + mức đuôi) để xác
định điểm cắt nằm trong sidechaincompress hay trước nó (xem §8).**

## §3. Hồi quy solo / dry-run / measure / solo 7 track — == 231 từng số, solo 7 MỚI 4/4 PASS

- **Solo render 59/59 PASS** (`scratch/solo232.mjs`, gate 5a 09:28:03Z).
  `solo232-results.json` == `solo231-results.json`: 59 key, **0 diff**.
  Solo đơn ≈ −24,1 dB; amix 2 input ≈ −30,1 dB; kfvol ramp 8,2 dB;
  probe F-224-P1-1 −42,2 dB đúng mô hình.
- **STRETCH solo 4 track — 4/4 PASS** (`scratch/solo4-232.mjs`, gate 5b
  09:31:34Z). `solo4-232-results.json` == 231: **0 diff**.
  s-soloD: D −24,1; A/B/C mất. s-soloABCD: cả 8 kênh −36,1.
  s-soloABC: A/B/C −33,6; D mất. s-soloABD-trackVolD: A/B −33,6;
  D −39,6; C mất.
- **STRETCH solo 5 track — 4/4 PASS** (`scratch/solo5-232.mjs`, gate 5b
  09:31:34Z). `solo5-232-results.json` == 231: **0 diff**.
  s-soloE: E −24,1; A/B/C/D mất. s-soloABCDE: cả 10 kênh −38,1.
  s-soloABCD: A/B/C/D −36,1; E mất (−127,0/−124,8). s-soloABCE-trackVolE:
  A/B/C −36,1; E −42,2; D mất.
- **STRETCH solo 6 track — 4/4 PASS** (`scratch/solo6-232.mjs`, gate 5b
  09:31:34Z). `solo6-232-results.json` == 231: **0 diff**.
  s-soloF: F −24,1; A/B/C/D/E mất. s-soloABCDEF: cả 12 kênh −39,7.
  s-soloABCDE: A/B/C/D/E −38,1; F mất (−125,7/−116,7).
  s-soloABCDF-trackVolF: A/B/C/D −38,1; F −44,1; E mất.
- **STRETCH solo 7 track (MỚI đợt này) — 4/4 PASS** (`scratch/solo7-232.mjs`,
  gate 9a 09:35:32Z; track G mới tone5280.wav L 5280 Hz / R 7920 Hz, sine,
  biên độ 0.5 — cùng cách tạo với tone880/1760/2640/3520/4400; tần số
  nguyên Hz nên trực giao với các tone cũ trên cửa sổ Goertzel 1 s; 5280
  cũng là R của track E nhưng khác kênh — đo theo kênh nên không lẫn:
  G = max(5280L, 7920R), E = max(3520L, 5280R); đo bằng `measure7-232.py`
  thêm tần số Goertzel 7920):
  s-soloG: G −24,1; A/B/C/D/E/F mất. s-soloABCDEFG: cả 14 kênh **−41,0**
  (mô hình −24,1 − 16,90 amix 7 input — khớp CHÍNH XÁC từng kênh).
  s-soloABCDEF: A/B/C/D/E/F −39,7; G mất (−129,2/−122,2).
  s-soloABCDEG-trackVolG: A/B/C/D/E −39,6/−39,7; G −45,7 (mô hình −45,68
  — lệch 0,02 dB); F mất.
  **amix inputs=7 đã xác nhận bằng đo thật — không còn là ngoại suy.**
- **Dry-run 103/103** (gate 4b 09:26:20Z + suite): `test_audiomix_solo_213.js` 11/11;
  214–225: 4/4 × 12; **226: 8/8**; **227: 6/6**; **228: 6/6**; **229: 6/6**;
  **230: 6/6**; **231: 6/6**; **232: 6/6** (Y/Y2/Z/Z2/Z3/Z4 E21 mới — xem header file test).
  `test_audiomix_pan_212.js` 28/28; `test_ducking.js` 15/15.
  **Kiểm đếm độc lập từng file (bài học F-227-P1-1):** tổng solo 103 =
  11 + 4×12 + 8 + 6×6 theo cả (i) số `ok()` tĩnh (file 232: 6 lần gọi
  `ok(` + 1 định nghĩa = 7 occurrence `ok(`) và (ii) tổng số pass
  in ra khi chạy thật — hai cách khớp nhau từng file.
- **Measure 23/23** (`scratch/measure232.mjs`, gate 6a 09:32:05Z).
  `measure232-results.json` == `measure231-results.json`: 23 key, **0 diff**.
  s0 −27,11/−27,13; s3 ramp 8,2 dB; kftv −33,87/−35,88/−38,45/−42,11;
  kftv025 −39,93/−41,92/−44,48/−48,14; p±05 LR ±7,66–7,70; m0 −22,13.

## §4. Gap voicefx — 2,73 dB không đổi; tailIdx 8 khung không đổi; E13 chưa đủ

- **Render core 3/3 IDENTICAL với ship205** (gate 6b 09:32:39Z):
  haidang md5 `15461234…`, maianh `9caa2306…`, quangson `240efb77…`.
  **Worklet 3/3 IDENTICAL với ship204:** `cb320fed…`, `4383dfca…`, `f4fdaa6f…`.
  Nonotch: `dafbbe8b…`, `54a188de…`, `f4f1d674…`. Stage1: `5b299bf6…`,
  `3edf29e7…`, `70edf961…` (khớp 231).
- **Frames 243** (haidang 56 / maianh 116 / quangson 71). Gap:
  **maianh 2,729249441224084 / pooled 0,8432726227599896 — float == 231.**
  `xcheck232.py`: per-frame field diffs ship+worklet = **0**; nonotch = **0**;
  stage1 = **0** (so với frames231; `pooled`/`byClip` dict == False chỉ vì
  tên tag chứa 232 thay vì 231 — đối chiếu per-field mới là kiểm thật, 0 diff);
  `frames232.json` == `frames231.json` sau chuẩn hoá tên tag
  (kiểm bằng diff đệ quy có chuẩn hoá cả tên key lẫn giá trị — 0 diff);
  nonotch/stage1 cũng vậy (chỉ khác chuỗi tag `coreShip232` / `coreNoNotch232` /
  `stage1-232` so với `…231` — 0 diff số).
- **Tail:** core dH3 < −10: **24/243**; tailIdx 8 khung
  **[10, 24, 37, 176, 177, 213, 218, 239]** (khớp 231); nonotch 9/243;
  stage1 6/243; notch hồi phục 16/24; ship & worklet cùng < −10: 11/24;
  worklet < −10 tổng 45/243.
- **e10 / halves-nonotch / halves-ss / e13: 0 diff vs 231** (diff đệ quy có
  chuẩn hoá tên tag 232→231 — KHÔNG phải thay chuỗi toàn cục).
  dSS1 med 1,16; dSS2 med −0,03; dSSfull med 2,64. M1 R²=0,394; M1h=0,376; M13=0,401;
  max R² 0,396/0,400 < 0,426 (y hệt 231).
- **E13 (F-228-P1-3, xem §6):** R3-từng-nửa và hạt-mạnh đều KHÔNG đóng góp
  độc lập; gợi ý haidang ngược chiều KHÔNG tái hiện (t=+1,67, E12 t≈1,89).
  Kết luận: CHƯA ĐỦ / HỖN HỢP — báo số, không kết luận ép.
- **Không đổi code ship.** Gap 2,73 dB + tailIdx 8 khung: theo dõi thường lệ,
  không có gì mới để sửa.

## §5. Code regression

- `npx tsc --noEmit` trong `apps/web`: **0 lỗi** (exit 0).
- `npx vite build`: **PASS** (built in 7,86 s). Bundle
  `dist/assets/index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41`
  (khớp 225/226/227/228/229/230/231).
- Mirror check `packages/video-spec/scripts/check-video-spec-mirror.mjs`:
  **427 pass / 6 known / 0 fail.**
- Ship code md5 kiểm lại trước khi viết (09:35:49Z): render.js `2664d822`,
  audiomix.js `77141c00`, psola.ts `0f04ed9d` — không đổi.

## §6. Findings đợt 232 (tóm tắt)

- **E21 ĐẠT (xem §1):** đường cong duck-theo-ngưỡng HOÀN CHỈNH 3 điểm thực đo
  (thr −25: 0,51 dB; −31: 2,93 dB; −37: 5,59 dB), đơn điệu, khớp mô hình
  Lsc0 trong 0,04 dB ở điểm xa nhất; C1 tái hiện 2,91 dB; giọng khớp mô hình
  ≤ 0,03 dB. Đính chính giả thuyết E20: giọng RMS −24,1 dB (không phải −27,1).
- **F-232-P1-2 (MỚI, xem §2) — tách artefact đuôi PCM vs AAC:** PCM thô bước
  13/20 vs AAC 11/20 (Fisher p = 0,75); verdict theo quy tắc ghi trước:
  **CHƯA PHÂN ĐỊNH ĐƯỢC** (đồng thuận 10/20 < 15/20). Bằng chứng: artefact
  TỒN TẠI trong PCM thô với chữ ký lượng tử hoá giống hệt AAC; cơ chế =
  **nhánh nhạc đã duck [ddk] kết thúc sớm (~25 ms / ~160 ms) → amix cuối
  tái chuẩn hoá → giọng nhảy +6 dB**; DT (dropout_transition=2) triệt
  triệu chứng giọng (d880 = 0,14) nhưng KHÔNG sửa gốc (8/10 bước);
  AAC-decode dài hơn PCM 11 ms (không cắt ngắn). **Artefact thuộc graph live,
  KHÔNG thuộc AAC.**
- **Solo 7 track (MỚI, xem §3): 4/4 PASS** — amix inputs=7 xác nhận bằng đo
  thật (ABCDEFG −41,0 dB khớp mô hình chính xác từng kênh); không còn là ngoại suy.
- **F-232-P1-1 (MỚI, ứng viên — xem §7):** lần chạy E21 số 1 viết trong cửa W1
  mở giữa chừng (gate-check sạch 5 s trước khi cửa mở); P1 tự báo đầy đủ bằng
  chứng, parent/T10 phán. Dữ liệu E21 không bị ảnh hưởng (lần 2/3 trong cửa
  sạch tái hiện giống hệt từng số).
- **F-228-P1-2 (chuỗi DECODE riêng của P1):** đợt 232: 0 vi phạm mới, 1 lần hoãn
  (chờ cửa DECODE 09:13:31–09:21:44Z) → chuỗi **GIỮ 9** (xem §7).
- **Chuỗi W1 riêng của P1:** 3 (đợt 231) → **CHỜ PHÁN F-232-P1-1** (vi phạm → 0;
  không vi phạm → 4). P1 KHÔNG tự phán chuỗi này (xem §7).
- **F-228-P1-3 (E13 chưa đủ — GIỮ NGUYÊN):** số liệu đợt 232 == 231 từng
  số; không có bằng chứng mới.
- **F-227-P1-1 (đã đóng):** dry-run tổng 103/103 (97 cũ + 6 E21 mới), đếm lại
  độc lập từng file, hai cách khớp nhau.
- **F-231-P1-1 (đệm nhánh loại trừ hoàn toàn — GIỮ):** nay bổ sung cơ chế
  F-232-P1-2 (điểm cắt nằm trong/trước [ddk], không phải ở đệm sau [ddk]).

## §7. Tự kiểm W1 / DECODE (luật hợp nhất T2-226 §7, hiệu lực đợt 227)

- Kiểm cả 4 marker (`hidden_files/W1-ACTIVE`, `hidden_files/DECODE-MEASURING`,
  `repo-1/W1-ACTIVE`, `hidden_files/round232-t4/W1-ACTIVE`) ngay trước MỌI
  lần ghi/khối nặng; kiểm marker ở MỘT exec RIÊNG (chỉ kiểm), chỉ chạy khối
  nặng ở exec SAU khi đã thấy CLEAR — mẫu đã sửa từ đợt 228 gate 4a.
  Gate log: 0a 09:03:29 (sạch, baseline + xác minh boot/nguồn); 1a ~09:03:40
  (sạch, tạo thư mục làm việc + copy script 231→232); 1b 09:07:13 (sạch,
  viết script e21-probe + e21); 2a 09:08:02 (sạch, probe E21); 2b 09:08:17
  (sạch, E21 lần 1 — xem F-232-P1-1 dưới); 2e 09:08:36 (CHỈ ĐỌC — phát hiện
  W1 HIỆN, không ghi); poll 09:09:02 (W1 HIỆN); poll 09:12:01 (W1 HIỆN,
  DECODE VẮNG); poll 09:13:56 (W1 VẮNG, **DECODE HIỆN**); poll 09:15:31
  (DECODE HIỆN); poll 09:17:49 (DECODE HIỆN, marker mtime 09:16:35Z);
  poll 09:19:56 (DECODE HIỆN); poll 09:22:07 (sạch — cửa DECODE đã đóng,
  KHÔNG GHI gì trong cửa, chỉ poll đọc); 3a 09:22:07 (sạch, viết pcm232.mjs);
  3c 09:23:17 (sạch, E21 lần 2); 3d 09:23:33 (sạch, E21 lần 3);
  3e 09:24:08 (sạch, pcm232 50 render — script tự kiểm gate trước mỗi lần
  render, không lần nào phải hoãn); 4a 09:25:57 (sạch, viết test_232.js);
  4b 09:26:20 (sạch, suite dry-run 103); 5a 09:28:03 (sạch, solo 59);
  5c 09:30:17 (sạch, chỉ kiểm — solo 59 còn chạy nốt); 5d 09:30:37 (sạch,
  viết solo7 + measure7); 5e 09:31:17 (sạch, tạo tone5280.wav);
  5b 09:31:34 (sạch, solo4 + solo5 + solo6); 6a 09:32:05 (sạch, measure 23);
  6b 09:32:39 (sạch, render core/worklet/nonotch/stage1);
  6c 09:32:55 (sạch, frames); 7a 09:33:50 (sạch, xcheck + tail);
  7b 09:34:11 (sạch, e10/halves/e13); 8a 09:34:38 (sạch, tsc/vite/mirror);
  9a 09:35:32 (sạch, solo7); 9c 09:35:49 (kiểm lại nguồn — chỉ đọc md5,
  không ghi); **10a 09:37:33 (sạch, viết LIMITS này)**.
- **F-232-P1-1 (MỚI, ỨNG VIÊN — P1 tự báo, parent/T10 phán):** lần chạy E21
  số 1 (4 render ffmpeg + 4 decode + ghi e21-232.json) viết CHẠY TRONG cửa W1
  của T4-232. Dòng thời gian (UTC, mtime trên đĩa):
  gate 2b 09:08:17Z — cả 4 marker VẮNG (exec kiểm riêng, trước khối nặng);
  T4 mở W1 09:08:21.975–21.983Z (3 marker, mtime cách nhau ≤ 8 ms) —
  **4,98 s SAU gate-check**, 3–4 s sau khi lần chạy bắt đầu;
  lần chạy kết thúc 09:08:40Z. Chỉ 1 lần ghi trước W1
  (e21-thr-25.spec.json 09:08:19.91Z); các lần ghi TRONG W1:
  e21-thr-25.mp4 09:08:23.89, .wav 09:08:24.30, thr-37 spec 09:08:25.71,
  .mp4 09:08:28.42, .wav 09:08:28.59, C1 spec 09:08:29.79, .mp4 09:08:34.48,
  .wav 09:08:34.65, C2 spec 09:08:35.49, .mp4 09:08:38.50, .wav 09:08:38.79,
  e21-232.json 09:08:40.08, e21-232-run1.json 09:08:40.09. Cửa W1 kéo dài
  ~09:08:22–~09:13:xx (~5 phút). **Tác động có thể có:** 4 render ffmpeg
  (tải CPU) chạy 09:08:22–09:08:40Z, tức ~18 s đầu của cửa yên T4 — T4
  kiểm tra xem mẫu đầu cửa có bị ảnh hưởng không. **Yếu tố giảm nhẹ:**
  gate đã kiểm ở exec riêng ngay trước khối nặng (đúng thủ tục §7-231);
  không cách nào biết W1 sẽ mở 5 s sau đó; lần chạy tự kết thúc 09:08:40Z
  và P1 KHÔNG ghi gì thêm cho tới khi cả 4 marker sạch (09:22:07Z).
  **Tiền lệ:** gần F-230-P4-8 nhất (ứng viên tự báo, parent phán KHÔNG vi
  phạm) — khác F-231-P4-8 (VI PHẠM: không kiểm gate). **Dữ liệu E21 lần 1
  KHÔNG bị ảnh hưởng** (render tất định; lần 2/3 trong cửa sạch tái hiện
  flats/depths giống hệt từng số — không cần chạy lại vì lý do dữ liệu).
  **Chuỗi W1 riêng của P1: 3 → CHỜ PHÁN** (vi phạm → 0; không vi phạm → 4).
  **Biện pháp mới từ sự việc này:** `pcm232.mjs` kiểm gate TRƯỚC MỖI lần
  render (không chỉ trước khối) và dừng sạch nếu marker hiện — không lần
  nào phải kích hoạt đợt này; đề xuất áp dụng cho các script render dài
  đợt sau.
- **DECODE: 0 vi phạm, 1 lần hoãn** (chờ cửa DECODE 09:13:31–09:21:44Z;
  P1 không ghi gì trong cửa, chỉ poll đọc — xem gate log) → **chuỗi DECODE
  riêng GIỮ 9** (chuỗi riêng của P1, xem §6).
- **Ghi chú nguồn (xem §0):** cửa DECODE P1 chờ (09:13:31–09:21:44Z) là cửa
  trong đó parent viết đính chính 6 điểm vào agg-231 (09:17:33Z) — P1 chỉ
  ghi nhận sự kiện + thời điểm (T01-232 cũng ghi nhận), KHÔNG phán xét;
  việc phán xét lần ghi này thuộc parent theo quy tắc (i)-230.
- **Mọi lần ghi log đều là deliverable đã khai báo** (LIMITS + test file +
  paths). Không có tiến trình nào cần kill.

## §8. Đề xuất đợt 233

1. **F-232-P1-2 tiếp — cô lập nhánh [ddk]:** render graph cắt tại `[ddk]` ra
   wav (không qua amix cuối/AAC), đo độ dài + mức đuôi; đồng thời render
   `[dmus]` (nhánh nhạc trước sidechaincompress) để xem nhánh vào đã đủ 4 s
   chưa. Xác định điểm cắt nằm TRONG sidechaincompress hay TRƯỚC nó.
   Song song: thử `sidechaincompress` với `detection=peak` thay `rms`, hoặc
   release khác — xem điểm cắt có dịch theo tham số envelope không.
2. **E22 — Ducking × ratio (render thật):** ratio 2 và 8 ở thr −31, pan 0 —
   hoàn thiện họ ducking (đã có pan 5 điểm + ngưỡng 3 điểm; còn thiếu trục
   ratio). Dự báo theo mô hình mix+GR (Lsc0 −25,47, excess 5,53 dB):
   ratio 2 → GR 2,77 dB → depth ≈ 1,9 dB; ratio 8 → GR 4,84 dB → depth
   ≈ 3,4 dB.
3. **Solo 8 track — KHÔNG ưu tiên:** inputs=7 đã xác nhận đúng mô hình
   20log10(N); inputs=8 là ngoại suy tương tự, giá trị thấp — chỉ làm nếu
   P1-233 còn dư thời gian sau (1) và (2).
4. Hồi quy thường lệ: solo 59+4+4+4+4, dry-run 103, measure 23, gap 2,73 dB,
   tailIdx 8 khung, tsc/vite/mirror.

## §9. Batch staged (P1-232)

3 file text, liệt kê trong `phase9-round232-p1.txt` (NUL-delimited, gồm cả
`.done`). Xác minh stage theo bài học (i)-229: chạy `md5sum` TRÊN ĐƯỜNG
repo-1 sau khi ghi + ghi mtime bản repo-1 vào bảng dưới (không đếm file
chỉ tồn tại trong hidden_files):

| File (đường repo-1 tương đối) | Size | md5 (đo trên đường repo-1) | mtime bản repo-1 |
|---|---|---|---|
| `docs/PHASE9_ROUND232_P1_LIMITS.md` (file này) | — | — (xem ghi chú) | — (xem ghi chú) |
| `docs/PHASE9_ROUND232_P1_LIMITS.md.done` (0 B) | 0 B | `d41d8cd9` (md5 của file rỗng) | tạo cùng lúc stage |
| `server/render/src/test_audiomix_solo_232.js` (mới — E21 Y/Y2/Z/Z2/Z3/Z4; 6 assert) | 10.183 B | `de8287f9…` | 2026-12-04 09:26:17Z |

- Ghi chú: md5/size/mtime cuối của chính LIMITS này do T10/parent xác minh
  từ đĩa (không tự ghi md5 của chính mình trong file — tự tham chiếu).
  Giá trị đầy đủ của cả 3 file (size + md5 + mtime sau lần ghi cuối) có
  trong báo cáo nộp cờ của P1-232 gửi parent.

File làm việc (không stage, chỉ trong `hidden_files/round232-p1/`):
`scratch/` (e21-probe232, e21-232, pcm232, e15-goertzel232, e16-fine232,
solo232, solo4-232, solo5-232, solo6-232, solo7-232, measure232, measure4-232,
measure5-232, measure6-232, measure7-232, render232core/worklet/nonotch/stage1,
frames232*, xcheck232, tail232, tail232-nonotch, e10-232, e13-232, halves232*,
+ bản sao script 228–231),
`out/` (e21-*.mp4/wav, s0…m+1 mp4/wav, s-solo* mp4/wav, s-solo5* mp4/wav,
s-solo6* mp4/wav, s-solo7* mp4/wav),
`buf/` (pcm-/aac-/dt-*.wav/mp4),
`media/` (tone-stereo, tone880, tone1760, tone2640, tone3520, tone4400,
tone5280 MỚI, black, maianh, vid-audio),
`ab232/` (ship232/worklet232/nonotch/stage1 m12 wav),
`e21-232.json` (= lần 3), `e21-232-run1/2/3.json`, `pcm232-results.json`,
`solo232-results.json`, `solo4-232-results.json`, `solo5-232-results.json`,
`solo6-232-results.json`, `solo7-232-results.json`,
`measure232-results.json`, `frames232*.json`, `e10-232.json`,
`halves232*.json`, `e13-232.json`.

## §10. Kết luận

- **E21 ĐẠT — độ sâu duck thr −25 = 0,51/0,52 dB, thr −37 = 5,59/5,56 dB,
  C1 (thr −31) = 2,93/2,94 dB** (3 lần chạy: flats giống hệt nhau; T37 khớp
  mô hình Lsc0 5,55 dB trong 0,04 dB; giọng khớp mô hình ≤ 0,03 dB).
  Đường cong duck-theo-ngưỡng HOÀN CHỈNH 3 điểm, đơn điệu.
- **F-232-P1-2 (mới): artefact đuôi CÓ trong PCM thô (13/20) ≈ AAC (11/20),
  Fisher p = 0,75; verdict ghi trước: CHƯA PHÂN ĐỊNH ĐƯỢC (đồng thuận 10/20
  < 15/20). Cơ chế: nhánh nhạc đã duck [ddk] kết thúc sớm (~25 ms / ~160 ms)
  → amix cuối tái chuẩn hoá → giọng nhảy +6 dB. DT triệt triệu chứng giọng
  nhưng KHÔNG sửa gốc (8/10 bước). Artefact thuộc graph live, KHÔNG thuộc AAC.**
- **Solo 7 track (mới): 4/4 PASS** — amix inputs=7 xác nhận bằng đo thật
  (ABCDEFG −41,0 dB khớp mô hình chính xác từng kênh); không còn là ngoại suy.
- **Hồi quy == 231 từng số:** solo 59/59 (0 diff), solo4/5/6 4/4 (0 diff),
  measure 23/23 (0 diff), gap 2,73 dB float ==,
  tailIdx 8 khung, e10/halves/e13 == 231 (0 diff).
- **Dry-run tổng 103/103** (97 cũ + 6 E21 mới); pan 28/28; ducking 15/15.
  Đếm lại độc lập từng file, hai cách khớp nhau.
- **E13 chưa đủ:** R3-từng-nửa và hạt-mạnh không đóng góp độc lập;
  haidang ngược chiều không tái hiện (t=+1,67).
- **Code:** tsc 0 lỗi, vite PASS, bundle `15532c1a…`, mirror 427/6/0.
  Không sửa code ship.
- **F-232-P1-1 (ứng viên):** E21 lần 1 viết trong cửa W1 mở giữa chừng
  (gate sạch 5 s trước); P1 tự báo, parent/T10 phán. DECODE riêng 0 vi phạm
  (1 lần hoãn), chuỗi GIỮ 9; chuỗi W1 riêng CHỜ PHÁN (3 → 0 hoặc 4).
  Nguồn agg/GAP đổi trong lúc đợt chạy (GAP append §160 thuần của T01-232;
  agg-231: parent đính chính 6 điểm 09:17:33Z trong cửa DECODE → lật
  09:25:31Z → parent khôi phục về bản 19 bullet 88.624 B / `31851de1`) —
  thay đổi đã xác minh, không ảnh hưởng hướng làm của P1-232.
- **Không reboot trong đợt:** boot #180 suốt đợt (btime 1796368881,
  boot_id `e94fd474-…`); POSTBOOT #179 PASS (sau repair); POSTBOOT #180
  vẫn CHƯA CÓ (nợ T56-232); REDO VẪN HỎNG — ĐÃ XÁC ĐỊNH.
- **Verdict P1-232: CHẤP NHẬN** (đợt thứ 42 theo hướng mới:
  Editing Core — Audio Mixer).
