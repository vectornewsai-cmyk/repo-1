# PHASE 9 — ROUND 227 LIMITS (Aggregate)
# Đợt 227 — Editing Core: Audio Mixer (đợt thứ 37 theo hướng mới, user ra lệnh 25/11)
# Mở: lượt cron 15:35 +07 01/12/2026 (run 240, boot #172) — Đóng: T10-227 RETRY, 17:43–17:55Z 03/12/2026 (boot mới, btime 1796319143)
# Hạn cứng đợt 227: 11:35:51Z 01/12/2026 (mọi cờ đã nộp trước hạn; T10 retry đóng muộn vì coordinator run 240 chết ~09:29Z 01/12).
# Nguồn quyết: aggregate-226 BẢN PARENT 54.459 B / md5 0af70ac3 (§14.2-226, 19 bullet (a)–(s));
#   aggregate-225 BẢN PARENT 46.629 B / bc290ee2; aggregate-224 64.039 B / 306a214b; aggregate-223 58.225 B / 82964e95;
#   aggregate-222 43.004 B / 7044a2ed; aggregate-221 51.576 B / 0258e7a2; aggregate-220 42.230 B / 708fef18;
#   GAP 2.911 dòng / 1.541.235 B / md5 79c8fa63 (§154 append hợp pháp của T01-227, 08:39:40Z 01/12).
#   T10 kiểm lại cả tám lúc 17:43Z + 17:46Z — KHỚP. KHÔNG dùng MEMORY.md làm nguồn quyết
#   (ghi nhận 1 dòng bị gỡ ~08:49Z 01/12 — xem §0). KHÔNG dùng AGENTS.md làm nguồn.
#   KHÔNG dùng hidden_files/round227-parent-verify/ làm nguồn quyết (NOTE.md + mm227-count.py/log,
#   ghi 00:46Z 03/12, tự xưng "morning-look của parent" — tác giả CHƯA XÁC MINH; T10 chỉ đối chiếu
#   SAU khi đếm độc lập — số pre-close 12/110/110/109 của nó KHỚP đếm độc lập của T10, xem §11).
#   KHÔNG dùng muse.db làm nguồn quyết.

## §0. Trạng thái đóng sổ

- **12/12 cờ + T10 = 13th.** Tất cả cờ nộp trước hạn cứng 11:35:51Z 01/12/2026 (T56 cuối
  cùng, LIMITS mtime 10:45:45Z; T9 10:41:18Z; T8 10:31:38Z). T10 kiểm lại từng file trên
  đĩa lúc 17:43Z — KHỚP từng số với báo cáo của luồng (xem bảng §11).
- **T10-227 GỐC KHÔNG BAO GIỜ ĐƯỢC SPAWN.** Coordinator run 240 chết ~09:29Z 01/12/2026 sau
  khi log 5/12 cờ (build-loop-log dừng 09:07:18Z ở mục P1-227); 7 cờ còn lại vẫn đóng đúng
  hạn trên đĩa nhưng không ai đóng sổ. Lượt cron hiện tại (00:35 +07 04/12/2026, run mới)
  spawn T10-227 RETRY này. **KHÔNG có closer cạnh tranh** (kiểm subagent.list lúc 17:46Z —
  chỉ có agent này đang chạy).
- **REBOOT GIỮA ĐỢT — #172 → #173, 09:25:45Z 01/12.** #172 sống 7.209 s; watcher-227 v1,
  poller T4, driver P3, 4 daemon T9 chết theo reboot; T56 respawn watcher v2 + POSTBOOT #173
  (09:53:47Z); P3 resume c/d sạch trên #173; T8 chạy harness 5/6 trên #173.
- **BOOT MỚI LÚC ĐÓNG (retry): btime 1796319143 = 17:32:23Z 03/12/2026, boot_id
  `e89d21fc-1eac-47f6-94c9-2e90b04ce560`.** Số hiệu boot CHƯA XÁC ĐỊNH — nợ survey cho
  đợt 228 (T01-228/T56-228). #173 đã chết trước 17:32:23Z 03/12; FINAL #173 + pin-cuối
  #173 thuộc T2-228/T9-228.
- **Nguồn ỔN ĐỊNH (kiểm 17:43Z + 17:46Z — KHỚP baseline lúc mở đợt):** agg-220 `708fef18`,
  agg-221 `0258e7a2`, agg-222 `7044a2ed`, agg-223 `82964e95`, agg-224 `306a214b`,
  agg-225 `bc290ee2`, agg-226 `0af70ac3` (bản parent); GAP **1.541.235 B / `79c8fa63` /
  2.911 dòng** (§154 append HỢP PHÁP của T01-227 lúc 08:39:40Z 01/12, không đổi kể từ đó);
  MEMORY.md 16.303 B / `8ffbdbba`, mtime 2026-12-01 08:49:24Z — không đổi kể từ lúc đóng đợt.
  **KHÔNG có sóng lật mới sau 01/12.**
- **Ghi nhận provenance — MEMORY.md mất 1 dòng ~08:49Z 01/12 (bullet "Đợt 225"):** P1-227
  (~08:51Z), T2-227 (~08:49Z), T4-227 (~08:51Z), P4-227 (~09:4xZ) cùng quan sát qua file
  watcher; không luồng nào viết MEMORY.md. MEMORY.md KHÔNG phải nguồn quyết — T10 chỉ ghi
  nhận, không hành động; parent xử lý theo thẩm quyền.
- **GAP §154 là APPEND HỢP PHÁP** (T01-227, 08:39:40Z; 1.534.003 B / `46838cd5` → 1.541.235 B /
  `79c8fa63`, 2.911 dòng, §154 ở dòng 2905; prefix byte-identical, T01/T56/T5/T7/T2 xác minh
  độc lập). Không phải lật nguồn.
- **Số đếm đợt 227 (T10 đếm độc lập 2 phương pháp, xem §11): 13/112/112/111**
  (batch/entry/đường dẫn/file mới). Lũy kế 111–227 = 1.248/2.824/2.426/2.223.
  Chờ push 204–227 = **311/896/842/816**. Tổng 1–227 = 1.896/8.694/5.206/5.206.
  **KHÔNG PUSH.** Đợt 228 mở lượt cron 18:35 +07 01/12/2026 (run 241, boot mới — xem §13).

## §1. Verdict — CHẤP NHẬN CÓ ĐIỀU KIỆN; FULL PASS: KHÔNG

- **FULL PASS đợt 227: KHÔNG.** Chân harness T8 5/6 ✗ (kẹt #36 mới); chân P4 55/56 ✗
  (chỉ N2a, lần 31); chân yên ĐẠT ✓ (yên #94 1/1 hợp lệ — lượt hợp lệ đầu tiên kể từ #83).
- **Tiến độ sản phẩm (mở đầu theo lệnh user 25/11):** E16 ĐẠT — sidechain ducking nhận mức
  giọng SAU keyframe; tone preview↔render SẠCH 0/56 ô vượt (chuỗi mới = 1); vid ≤0,081 dB
  (giới hạn 0,12 dB); thí nghiệm warm-up TRIỆT ramp vid cửa sổ đầu (−0,211 → −0,018 dB);
  J live 29/29, J15 0/512 (biên 0,318 s không đổi), N11b n=24 median giữ 2,625 s; harness
  P4 55/56 ×3 (chỉ N2a); yên #94 hợp lệ — chuỗi 0 lượt hợp lệ ĐỨT ở 10.
- **Điểm trừ duy nhất có tính vi phạm chờ phán: F-227-P2-1** (P2 tự báo — pass c chạy sau khi
  gate DECODE báo đỏ; chạy lại sạch). Xem §12 — parent phán ở §14.2.
- **12/12 cờ nộp đúng hạn.** Không luồng nào mất cờ; không luồng nào phải REDO (khác đợt 226).

## §2. Sản phẩm — Editing Core: Audio Mixer

### P1 — E16 ĐẠT; artefact đuôi AAC mới (F-227-P1-2)

- File: `docs/PHASE9_ROUND227_P1_LIMITS.md` **18.574 B / `1727a305`**; `.done` **0 B /
  `d41d8cd9`**; paths 3 entry. Verdict P1: CHẤP NHẬN.
- **E16 — Ducking × Keyframe Vol: sidechain nhận mức giọng SAU keyframe — ĐẠT.**
  3 lần chạy độc lập: lần 1 sạch (−0,09 dB so với mức tự do); lần 3 0,78 dB; lần 2 FAIL giả
  do logic verdict cũ so w3 nhiễm artefact — đã sửa. Graph E16 có biểu thức kfvol TRƯỚC
  `asplit`; `sidechaincompress` threshold 0,028184 (= 10^(−31/20) ✓), mix 0,748811 ✓.
- **F-227-P1-2 (MỚI) — Artefact đuôi AAC không xác định trong render ducking:** cửa sổ cuối
  clip có thể bước nhảy (nhạc cắt gần hết −33 → −95 dB + giọng tăng đúng +6,02 dB =
  amix ÷2 biến mất); thời điểm/mức độ thay đổi theo từng lần encode. Graph → PCM wav phẳng
  xác định 3/3; → AAC mp4 bước 2/3 lần; mp4 audio đầy đủ 189 frame / 4,0 s (không cắt ngắn).
  **Quy tắc đo mới từ đợt này: không bao giờ tin cửa sổ cuối (~1 s) của render ducking qua
  AAC; mọi so sánh dùng mức phẳng w0–w2.** Nợ điều tra gốc — luồng riêng đợt 228.
- **F-227-P1-1 (MỚI — đính chính đếm, không phải lỗi sản phẩm):** tổng dry-run đợt 226 thật
  là **67/67, không phải 63/63** như LIMITS 226 ghi (P1-226 đếm theo công thức 11+4×13 mà
  không cộng 4 assert sao chép trong `test_audiomix_solo_226.js`). Đợt 227: **73/73**
  (67 + 6 mới E16/stretch). Mọi assert đều PASS cả hai cách đếm.
- Hồi quy == 226 từng số: solo render 59/59 (0 diff); solo 4 track 4/4 (inputs=3/4 đúng mô
  hình; đính chính assert F-227-P1-3); measure 23/23 (0 diff); gap voicefx 2,73 dB float ==;
  tailIdx 8 khung [10, 24, 37, 176, 177, 213, 218, 239]; e10/halves/e13 == 226.
  Code: tsc 0 lỗi, vite PASS (bundle `15532c1a…`), mirror 427/6/0. Không sửa code ship.
- W1 0 vi phạm; DECODE 1 lần hoãn (gate 5a 08:43:14Z thấy DECODE hiện → hoãn, chờ 23 lần
  poll rồi chạy 08:51:03Z), 0 vi phạm. Nguồn agg/GAP/ship kiểm lại 09:06:17Z, không đổi.
- Đề xuất 228: E17 ducking × trackVol giọng; điều tra gốc artefact đuôi AAC; solo 5 track
  (thấp ưu tiên).

### P2 — Tone SẠCH 0/56 (chuỗi mới = 1); vid ≤0,081 dB; warm-up TRIỆT ramp; F-227-P2-1 VI PHẠM gate

- File: `docs/PHASE9_ROUND227_P2_LIMITS.md` **55.178 B / `f510d29f`**; `.done` **0 B /
  `d41d8cd9`**; paths 2 entry. Verdict P2: CHẤP NHẬN CÓ ĐIỀU KIỆN.
- **Tone stereo 8 s, 4 lần chạy sạch độc lập (a/b/c-chạy-lại/d): |Δ| ≤ 0,044 / 0,045 /
  0,044 / 0,048 dB — max chính xác 0,047978 dB (lần d, ô mp3 pan −0,5 R). 0/56 ô vượt
  0,049 dB — SẠCH; chuỗi 0/56 MỚI LẬP LẠI = 1** (sau khi dừng ở 5 cuối đợt 226).
  Δ so với lý thuyết ≤ 0,005 dB. Kênh câm pan ±1: −103..−201 dBFS.
- **Vid cửa dài (hold 1,0 s, lấy 0,6 s cuối), ngoài cửa sổ đầu: |Δ| ≤ 0,059 / 0,047 /
  0,081 / 0,042 dB — max toàn đợt 0,080865 dB ≤ giới hạn đứng 0,12 dB — ĐẠT, biên
  0,039 dB.** 20/20 ô bước-pan; 28/28 ô kênh ngoài cửa sổ đầu ≤0,081 dB.
- **Cửa sổ đầu vid lần a: −0,211298 dB — LỚN NHẤT từng ghi ở vid** (vượt −0,138 dB đợt 220);
  tone lần a SẠCH (+0,020/+0,022 dB); b/c/d SẠCH cả tone lẫn vid. **F-220-P2-2 GIỮ MỞ.**
- **Thí nghiệm warm-up (§3.5 — n=1 mỗi nhánh): TRIỆT ramp vid.** Pass w (1 case throwaway
  trước khi đo): cửa sổ đầu vid −0,017829 dB (nhỏ hơn ~12 lần so với pass a −0,211298 dB);
  max tone/vid ngoài cửa sổ đầu 0,045469/0,049375 dB (cùng họ số); sweep first sound 105 →
  34 ms; đồng hồ media 0,53–0,85× → 0,76–0,99× (sweep 0,99×). Cơ chế: warm-up làm engine ấm
  → rAF nhanh hơn → đợt leo mức kết thúc TRƯỚC cửa sổ đo. **Đề xuất sang parent (P2 KHÔNG
  tự đổi phương pháp):** (i) áp dụng warm-up vào phương pháp chuẩn từ 228; (ii) có tính cửa
  sổ đầu vào max verdict trở lại không; (iii) hoặc chạy thêm 1 pass warm-up đối chứng (n=2).
- **F-227-P2-1 — P2 VI PHẠM LUẬT GATE (tự báo):** gate #5a sạch 08:42:26Z; cờ DECODE mở
  08:42:29.928Z trong 15 s chờ giữa 2 lần kiểm; gate #5b 08:42:41Z BÁO ĐỎ — nhưng lệnh exec
  nối bằng `;` thay vì `&&` nên gate fail không chặn lần chạy: pan227c chạy 08:42:43–
  08:43:30Z TOÀN BỘ trong cửa DECODE-1, ghi `pan227c-results.json` trong cửa. P2 chờ
  read-only tới khi cờ gỡ (08:51:17Z), bảo toàn bản nhiễm (md5 `592dafd7…`), double-gate
  sạch rồi **CHẠY LẠI lần c 08:51:55–08:52:43Z** (tone max 0,044243 dB; vid max 0,080865 dB;
  không cờ nào hiện). Số nhiễm nằm trong họ số a/b/d (vid 0,038943 dB — thậm chí êm hơn bản
  chạy lại) nhưng vẫn loại khỏi verdict theo luật. Biện pháp ngăn tái diễn: nối gate + chạy
  nặng bằng `&&` + kiểm gate bằng lượt exec riêng. Xem §12 — parent phán 3 điểm.
- **F-227-P2-2 — Đồng hồ media chạy chậm CẢ 4 LẦN CHUẨN (0,53–0,85×, tương đương 226).**
  Số đo vẫn HỢP LỆ (RMS lấy trên cửa sổ steady-state). Warm-up đưa đồng hồ về gần tốc độ
  thật — nếu parent chấp nhận warm-up chuẩn thì nợ này có thể ĐÓNG cùng F-220-P2-2.
- Sweep −1→+1→−1: 0 dropout THỰC cả 4 lần sạch. UI hồi quy 5/5 ×6 lần. Unit 22/22, tsc 0
  lỗi, vite PASS (dist byte-identical). Không sửa code repo. Mono ĐÃ DỪNG theo (d2)-219.

### P3 — J live 29/29; J15 0/512; N11b n=24; D-sàn12 2/512; sampler v2 KHÔNG CHẠY

- File: `docs/PHASE9_ROUND227_P3_LIMITS.md` **24.259 B / `d6c412fc`**; `.done` **0 B /
  `d41d8cd9`**; paths 3 entry. 6/6 pass OK att1 (smoke/long/a/b trên #172; c/d trên #173
  sau reboot — driver gốc SIGTERM 09:25:45Z giữa lúc c chờ máy, resume sạch 09:26:49–
  09:49:17Z). tsc 0 lỗi; suite 139/139 PASS. Bundle `15532c1a…` không đổi từ đợt 214.
- **J live: 29/29 rebuild pha 1, 0 trượt** (226: 39/39 — ít rebuild hơn vì decode nhanh hơn).
  Decode đầu nhanh hẳn (max ph1 6,406 ms so với 17,497 ms đợt 226); biên hẹp nhất đợt:
  long #8, 8,594 s.
- **J15 offline: 0/512, biên 0,318 s KHÔNG ĐỔI** (pool 208–227; 226-c #7 vẫn hẹp nhất).
  J15 > 15 s: 254 rebuild (+1), phân biệt thật vẫn 5; J12 > 12 s: 304 (+3), phân biệt thật
  vẫn 15.
- **D-sàn12: 2/512, KHÔNG trượt thêm** (0 miss mới trong 29 rebuild của 227). Ghi chú leo
  thang (g)-224 đã kích hoạt ở 226, parent GIỮ sàn 12 s; đợt này không thêm bằng chứng mới
  cho việc tăng sàn.
- **N11b: +2 điểm (b 3,107 ms, c 1,974 ms) — n 22 → 24, median 2,625 s KHÔNG ĐỔI (chuỗi đổi
  DỪNG ở 4), mean 3,335 → 3,269 s, ĐẠT 22/24.** Phân phối n=24 đã sắp — xem P3 §4/P4 §8
  (trung vị = (2,610 + 2,640)/2 = 2,625 s).
- **Sampler v2: KHÔNG CHẠY (early-rate 0,0% ≤ 15%)** — lần đầu kể từ đợt 224 (225: 66,7%;
  226: 70,0%). F-226-P3-7 VẪN MỞ (không có mẫu mới).
- Flush chậm ≥ 6 s: pha 1 **0/34**, mọi pha **0/49** — ĐẢO NGƯỢC hoàn toàn (226: 28/44 pha 1).
  **F-226-P3-5 ĐÓNG bằng chẩn đoán** (triệu chứng tải máy, không phải hồi quy code).
  RMS=0 (A)=0, (B)=0 cả 6 pass — sạch nhất từ trước. PFR 0/147 lũy kế. playFalse 0 cả hai
  pha, cả 6 pass — chuỗi sạch pha 2 bắt đầu lại.
- Drift 79 cụm (226: 121) — chẩn đoán-only. Re-decode [270,300] lần 2 nhanh hơn 4/5
  (cộng dồn 36/55).
- **F-227-P3-1 — ĐỀ XUẤT QUY TẮC LỊCH SỬ cho D-sàn12 (phương án A — K7):** 3x khi lịch sử
  < 4 mẫu HOẶC decode-trước < max 3 mẫu gần nhất; còn lại 2x; sàn 12 s giữ nguyên:
  **0/512 miss, preload TB 16,37 s (+1,93 s, +13% so với D12).** Phương án B (J12 =
  max(12, 3x+1)): 0/512, TB 17,22 s. Tăng sàn 12→15 s: vẫn trượt 1/512 — KHÔNG khuyến nghị.
  K7 kích hoạt nhánh 3x ở 81,8% rebuild (gần như 3x luôn) — nếu parent chuộng đơn giản thì
  J12 hợp lý hơn. P3 không tự đổi sàn. Xem §14.1 (g) — đối chiếu với H3 của P4.
- **F-227-P3-9 — PROFILE sang /home ĐÃ XONG (F-226-P3-4 nhánh 1):** 6 profile = 414 MB trên
  /home; /tmp chỉ 0–1% suốt đợt (so với 80% đầy đợt 226). Dọn profile sau mỗi pass CHƯA có
  — xem P4 §12 / F-227-P4-9.
- Lưu ý nhãn: log resume-cd ghi `BOOT_NUM=172` cho c/d — NHÃN SAI (c/d chạy trên #173);
  JSON probe không lưu bootNum nên dữ liệu không sai nhãn. Câu "POSTBOOT #173 chưa tồn tại
  — nợ T56-228" trong P3 đã LỖI THỜI lúc T10 đọc: POSTBOOT #173 CÓ từ 09:53:47Z (T56 REDO)
  — xem §14.1 (d).

### P4 — Harness 55/56 ×3 (chỉ N2a, lần 31); đề xuất quy tắc H3; F-227-P4-6 tự báo

- File: `docs/PHASE9_ROUND227_P4_LIMITS.md` **36.838 B / `2233e961`**; `.done` **0 B /
  `d41d8cd9`** (+ bản sao hidden_files); paths 6 entry. Verdict P4: CHẤP NHẬN CÓ ĐIỀU KIỆN.
- **Harness 55/56 ×3, chỉ N2a CHƯA ĐẠT (lần thứ 31, bit-identical với 206–226).**
  worstErr 0,398 st (bar ≤0,5 — ĐẠT), worstAM 0,534 (bar ≤0,35 — RỚT), worstSB 0,160
  (bar ≤0,25 — ĐẠT). Quyết đứng: GIỮ N2a CHƯA ((a4)-205/(r)-208).
- **N11b n=22 → 24 (đối chiếu độc lập với P3 — KHỚP từng số); median 2,625 s GIỮ; ĐẠT 22/24.**
- Sampler v2 TẮT (early-rate long+a 0/16 = 0,0%); chuỗi BẬT 3 đợt (224–226) DỪNG.
  Flush ≥ 6 s toàn đợt 0/49 (226: 39/64).
- Drift 79 cụm (chẩn đoán, (j3)-217) — thấp nhất kể từ đợt 215 (trừ 223: 82).
  playFalse = 0 MỌI PASS, CẢ HAI PHA (kể cả smoke) — chuỗi sạch BẮT ĐẦU LẠI sau khi đứt ở
  226 (pha2 d=1); PFR 0/141 (0/142 kể cả smoke); J live 29/29.
- **D-sàn12: 2/512 — KHÔNG miss mới. ĐỀ XUẤT QUY TẮC LỊCH SỬ H3** (max(hist) < 8 s →
  preload = min(25, max(12, 3·max(hist)+1)); 0/512 miss; chỉ nâng preload ở 161/512
  rebuild; biên nhỏ nhất khi đủ 0,639 s). Dự phòng H2 (len(hist) < 8 → 3·max(hist)+1):
  0/512, nâng 305/512, biên 1,086 s. H1/H4 LOẠI (vẫn trượt 1/512 — miss #2 ở rebuild #7,
  len(hist)=7 ≥ 3). P4 KHÔNG tự đổi sàn, KHÔNG sửa code. Xem §14.1 (g).
- **F-227-P4-6 (TỰ BÁO — process flaw, không mất dữ liệu đo):** log stdout harness run3
  attempt-1 (BLOCKED 08:42:31Z) bị ghi đè khi retry dùng cùng tên file — bằng chứng BLOCK
  chỉ còn trong transcript điều phối + log probe smoke của P3 + đầu log retry. Từ 228: mỗi
  attempt dùng tên log riêng. Xem §12.
- Gate mới: kiểm CẢ BA đường W1 + DECODE, 2 lần liên tiếp trước mọi lần chạy/ghi; run3
  attempt-1 BLOCK đúng luật (check2 thấy DECODE hiện → dừng, không ghi gì); analyze-a BLOCK
  đúng 1 lần trong W1a (không ghi file nào). Batch: tsc 0 lỗi ×2, vite PASS, suite 40/40,
  wide 20/20. Bundle `15532c1a…` y hệt 214–227.
- **F-226-P3-4 — QUYẾT (P4 ghi để parent duyệt):** (a) chấp nhận relocation profile sang
  /home; (b) đề xuất P3-228 dọn profile sau mỗi pass (xóa profile pass vừa xong sau khi
  probe exit + JSON đã ghi); (c) đề xuất dọn tồn đọng đợt 227 (6 profile, 414M) — P4 KHÔNG
  tự xóa.
- **Đính chính P4-226 §11:** chuỗi DECODE riêng nền sau 225 là **5** (không phải 4 như P4-226
  ghi — parent (f)-225 đã 4 → 5; T2-227 §1 xác nhận T2-226 §7.6 ghi 4 là SAI).

## §3. T01 — Boot survey + GAP §154

- File: `docs/PHASE9_ROUND227_T01_LIMITS.md` **9.758 B / `4f1a9be3`**; `.done` **0 B /
  `d41d8cd9`**; paths 3 entry. Verdict T01: HOÀN THÀNH.
- **GAP §154 append 08:39:40Z — HỢP PHÁP.** PRE 1.534.003 B / `46838cd5` / 2.903 dòng
  (2.904 split-newline) → POST **1.541.235 B / `79c8fa63` / 2.911 dòng**, §154 ở dòng 2905;
  nháp `section154.md` 7.231 B / `dc029479`; chỉ append, KHÔNG sửa § nào trước đó.
  §154 tóm tắt đúng §14.2-226 bản parent (đợt 226 = 13/65/65/64; lũy kế 1.235/2.712/2.315/
  2.112; chờ push 298/784/731/705; tổng 1.883/8.582/5.095/5.095; parent-226 = 263;
  ENOSPC 73 → 74; CA #56 KHÔNG TÍNH, họ 49; ngưỡng 1.600 s TÁI KHẲNG ĐỊNH; D-sàn12 GIỮ sàn
  12 s; W1 F-226-T4-1/F-226-P4-5 VI PHẠM, chuỗi 2 → 0; DECODE GIỮ 5; boot #171 ĐÃ XÁC NHẬN
  marker 111 → 112; replay #170 = REPAIR; đợt 226 KHÔNG sạch, điền sẵn 31 → 32).
- **Survey boot #172 — 11/12 nguồn khớp + 1 chưa tồn tại.** btime 1796109936 = 07:25:36Z
  01/12; boot_id `11d65114-e662-4d31-9e15-8bab439d8480`; uptime -s chính xác; who -b Dec 1
  07:25; journal idx 0 duy nhất, first entry btime +13 s; dpkg.log 1.519 dòng md5 `ddde626d`
  (reset theo reboot); marker persistence `cb7102c0` không đổi; ENOSPC journal 33 dòng từ
  đầu #172, 100% home-assistant-ensure.service (F-227-T01-2). **POSTBOOT #172 CHƯA TỒN TẠI
  lúc survey (08:38–08:40Z)** — nợ T56-227 (đã trả 08:39:11Z — xem §10).
  #171 chết ~07:25:36Z, sống 7.295 s.
- F-227-T01-1: dpkg.log reset ở #172 rồi tăng nhanh lên 1.519 dòng trước 08:38Z (apt chạy
  07:26–07:38Z — không phải do T01). F-227-T01-3: marker cho #172 (112 → 113) CHƯA đề xuất
  được lúc T01 đóng — chờ POSTBOOT #172 PASS (nay đã PASS — xem §14.1 (j)).
- (q) kỳ vọng của T01 dùng chuỗi −1 của brief (263→264...) — SAI, xem §14.1 (a).

## §4. T2 — (m) FINAL #171 = 1; ENOSPC #171 UNDETERMINED; luật hợp nhất; blind #70; EPERM #146

- File: `docs/PHASE9_ROUND227_T2_LIMITS.md` **32.299 B / `31507575`**; `.done` **0 B /
  `d41d8cd9`**; paths 2 entry. Đóng cờ 09:52Z.
- **(m) FINAL #171 = 1 — n 84/98 → 85/99.** Thô (muse.db, run 238): 48,828 / 48,895 /
  48,958 (eid 12827–12829; khớp T2-226 §1 + T7-226 từng số). d+φ #171: drift n=14 mean
  +0,428 median +0,497; phi median +0,893; d+φ mean +1,321 / median +1,390; bracket
  [1,705, 1,818). E mean 47,507/47,574/47,637; envelope [E−3,51, E+0,13] — tất cả trong
  [33, 49,8] → FINAL = 1, biên ~2,0–2,2 s (KHÔNG marginal, so với #170 chỉ 0,227–0,334 s).
  Lật cần d+φ < −0,842 (không thể). SYS #171 = 1796102659 (btime +18 s).
- **ENOSPC #171 = UNDETERMINED (fail-closed) — chuỗi 74 → 75; tập 19 → 20 =
  {#150–#157, #159, #160, #162–#171}; liên tiếp 9 → 10 (#162–#171).** Số cuối biết:
  52 @07:17:06Z prefreeze (T9-226, cả ba grep 52/52/52); đuôi 8m30s không quan sát được.
  Tiền lệ #164–#170 đều UNDETERMINED dù có số prefreeze. Căng thẳng ghi nhận: #161 = 94
  từng được chấp nhận là FINAL đã xác định ở 219/220 dù prefreeze→chết ~10 phút — T2 giữ
  phán fail-closed theo tiền lệ đa số.
- **(m) #56 — attempt 69: +0; TỔNG GIỮ 222, STILL CONDITIONAL.** 18 W-counts ALL = 0;
  file-based (vii) 330 file mtime trong D, (viii) 0 exec-log, max mtime trong D
  2026-11-20T20:15:33.130Z (khớp lần 68). DB totals: thread_actions 10.840 (=);
  message_mailbox 5.580 → 5.561 (−19, purge/compaction); agent_message_token_usage 3.020 →
  3.012 (−8); resume_projection 81.587 → 81.583 (−4).
- **token_usage kiểm lần 3: KHÔNG có bằng chứng wipe lần 3.** `agent.token_usage` vẫn 0 hàng
  (wipe lần 2 vẫn tồn tại; một lần wipe lại trên bảng đã rỗng thì không phân biệt được —
  ghi rõ giới hạn).
- **Blind #70 — B0 2026-11-21T11:15:18Z (đóng băng), B1 2026-12-01T08:43:18Z, cửa sổ
  854.880 s.** Merged unique second-marks 23.376 (226: 23.059, +317). R 1.344 s MỞ; S
  3.235 s MỞ; T 627 s ĐÓNG; U 9.316 s MỞ. UNION-B U 40.759 marks max 8.372 s MỞ (+517 so
  với 226). Sessions: exec-logs mtime trong cửa sổ 569 (+48); jump witness #64–#68: 0;
  #69–#86: 1 mỗi cái (cùng log `proc_51e34bd803ac`); #100: 1; #167: 3; #168: 5; #169: 4
  (+1 HỢP LỆ); #170: 9 (+2 HỢP LỆ).
- **EPERM #146 — sóng TẮT, lần thứ 11 liên tiếp (#136–#146).** Probe 08:41:49Z boot #172:
  tmp+ws ok=2 fail=0. Sweep [06:03:22Z, 08:41:49Z]: 2 file có hit, cả hai đều "sóng EPERM
  đã tắt" ×1; 0 "vẫn bật", 0 "CẢNH BÁO", 0 "Operation not permitted".
- **Hole-recheck #26 — TẤT CẢ các hole NEW=0** (37 hole; whole-tree 99.673 file).
  Evidence-check: 41-list 0/41, 349-list 0/349, NEW missing 0/0; survivor #100 vẫn MẤT — 0/6.
- **§7 — LUẬT W1/DECODE HỢP NHẤT, có hiệu lực từ đợt 227** (thi hành theo lệnh): quy tắc độ
  trễ (§7.1); waiter gắn cổng cho MỌI lần ghi (§7.2 — ghi trong lúc marker hiện = VI PHẠM
  bất kể kích thước, trừ ghi đóng cờ với cổng đã kiểm sạch trước khi marker mở; KHÔNG có
  ngoại lệ "không phải việc nặng"); kill theo process group (§7.3); luật DECODE (§7.4 —
  miễn trừ bookkeeping HẸP: (a) log tầng đo lường đứng; (b) bookkeeping luồng thường CHỈ khi
  đã kiểm marker trước khi ghi và vắng mặt lúc kiểm, hoặc read-only + 0 dữ liệu đo lường —
  và phải TỰ BÁO CÁO; miễn trừ KHÔNG áp dụng cho ghi sau khi kiểm thấy marker hiện); luật
  W1 (§7.5). Chuỗi hiện hành: **W1 0-vi phạm = 0; DECODE riêng = 5.**
- **§12 — Cửa DECODE đợt 227, ĐÃ TÁI DỰNG ĐỦ 5 CỬA:** D1 smoke+long 08:42:29Z → ~08:50:46Z
  (~497 s); D2 pass a ~09:07:47Z → ~09:11:43Z (~236 s, phủ poller T4 ĐẦY ĐỦ #23–#28);
  D3 pass b ~09:20:41Z → ~09:24:37Z (~236 s); D4 pass c ~09:30:22Z → ~09:34:16Z (~234 s);
  D5 pass d ~09:45:20Z → ~09:49:17Z (~237 s). D3/D4/D5 chỉ có nguồn P3 (poller T4 thoát
  09:20:22Z). §12.3 (sổ cái đợt 226 đã sửa theo (l)-226): đợt 226 có NĂM cửa sổ, không phải
  hai (D1 ~05:52:42–06:02:35Z; D2 06:29:08–06:33:16Z; D3 06:42:34–06:46:46Z; D4
  06:57:48–07:02:06Z; D5 07:09:24–07:13:32Z).
- **F-227-T2-1 — LỖI ADAPT TOÀN CỤC (T2 tự phát hiện + sửa, 08:55–09:00Z):** `/tmp/adapt227.py`
  dùng `.replace("226", "227")` toàn cục gây 6 hỏng (loại trừ lịch sử MY_AGENT_DIR_226 bị mất
  → chứng nhảy GIẢ ở #64–#103; UUID MY_AGENT_DIR_221 hỏng; comment bảng boot bịa đặt;
  evidence-check đọc chính output chưa tồn tại của nó; hole-recheck sót file; m56 ADDENDUM 67
  bị viết lại). Đã sửa tất cả (12 điểm) + chạy lại — các số trên là số SAU sửa. Bài học cho
  T2-228: KHÔNG BAO GIỜ replace toàn cục số đợt — chỉ thay token có neo; sau adapt phải diff
  từng script và kiểm UUID + comment provenance. Bẫy argv sessions.py: chạy không argv cho
  in-gap 0/0 giả — đợt 227 đã chạy lại CÓ argv.
- **Drift/phi #172 — bàn giao T2-228: TRUNC-BRACKET KHÔNG DÙNG ĐƯỢC** (d ∈ [+0,952, +0,690)
  — rỗng, spread 1,262 > 1). Phi median +0,759; SYS #172 = 1796109949 (btime +13 s).
- Tự kiểm §13: **0 vi phạm W1, 0 vi phạm DECODE** (T2-227). Một lần ĐỊNH sửa lúc 09:14:26Z
  đã HỦY vì W1 đang bật — chờ gap rồi mới sửa (đúng §7.5).

## §5. T4 — Đo yên #94: 1/1 HỢP LỆ — chuỗi 0 lượt hợp lệ ĐỨT ở 10

- File: `docs/PHASE9_ROUND227_T4_LIMITS.md` **42.090 B / `106d3a9f`**; `.done` **0 B /
  `d41d8cd9`**; paths 8 entry. Đóng cờ 09:26Z (LIMITS mtime 09:28:12Z, .done 09:28:54Z —
  sau reboot, nhưng mọi số W1 đều đo trên #172).
- **Yên #94: 1/1 lượt hợp lệ (attempt2).** Att1 (W1a 09:12:26–09:15:59Z): 20/20 exit 0,
  median 52,0 ms, LOP B VI PHẠM (B2 — load1 max 4,02, chỉ 2 mẫu vượt 4 trong cửa đo,
  pass 19–20) → KHÔNG HỢP LỆ. Att2 (W1b 09:16:24–09:19:57Z): 20/20 exit 0, median
  53,0 ms, LOP B ĐẠT 5/5 (load1 max 2,62, RAM min 1.173 MB — lượt sạch nhất đợt về tải)
  → HỢP LỆ. Poller thoát 09:20:22Z (ngân sách dùng 2/3, không attempt 3).
- **Chuỗi 0 lượt hợp lệ ĐỨT ở lần thứ 10: #84 → #93 (10 đợt)** — lần hợp lệ gần nhất trước
  đó: #83 (đợt 215, attempt3, median 53,0 ms). Cả hai attempt đều median ≤60 — lần đầu tiên
  kể từ đợt 215 cả hai attempt của một đợt đều ≤60.
- **P3' 60 → 61 lượt.** Sổ đề xuất `distinct-seq-ledger-227-proposed.json`: 158/161 distinct,
  occ 224/238 (seq 190 MỚI + seq 464 ĐÃ CÓ; seq 428 của att1 KHÔNG hợp lệ chỉ ghi nhận quan
  sát, KHÔNG đưa vào sổ đề xuất). Sổ CHƯA THĂNG CẤP — T10/parent phán. Cảnh báo: sổ đề xuất
  ghi `valid_rounds_p3` 49 — đây là số lượt-chạy-đóng-góp của script, KHÔNG phải số lượt hợp
  lệ; số lượt hợp lệ đứng là **61**.
- **Chuỗi median n=55 → 56, mean 47,8818 → 47,9732** (verified_core; strict-valid 45 lượt
  mean 47,9778; min 39,0, max 60,0, 0 lượt vượt 60). Gap với 61 lượt P3' vẫn là 5 lượt
  lịch sử chưa xác định (F-211-T4-2 — KHÔNG ĐỔI).
- Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất — khối chính `skippedLatest=1` cả 2 attempt đều
  0 occ ≥5f). **Lag5: 1 event ở att2 (max +7f)** — chuỗi 0 event của đợt 226 KHÔNG kéo dài
  (đợt 221: 1 event att1; 222: 1 event att2; 224: 1 event att1; 225: 1 event att2 max +17f;
  226: 0 event; 227: 1 event att2 max +7f).
- Spike-report ngưỡng 3,0: att1 20 spike (14 trong cửa đo, 2 vượt 4 — B2 vi phạm đã đúng,
  không cần đính chính); att2 0 spike. F-227-T4-2: att1 B2 vi phạm sát ngưỡng, nguồn tải
  KHÔNG xác định được từ dữ liệu T4 (tải leo đều theo pass; ps-before/after không bắt được
  luồng cụ thể — khác F-222-T4-4).
- Poll: 31 poll thật (1 test + 30 instance), 08:51:16–09:16:24Z; chỉ 2 poll đủ load1<2 +
  load5<2 + RAM≥1024 đồng thời (#29 mở W1a, #30 mở W1b). Chờ gate mở lần đầu ~21m09s
  (load5 >2 kéo dài + cờ DECODE chặn poll #23–#28).
- **F-227-T4-1 — Poller VIẾT LẠI theo luật hợp nhất + analyzer vào check-files (nợ (a)/(b)-227
  ĐÃ TRẢ):** poller là port-bound waiter cho MỌI lần ghi (log qua `log_write()`, đệm bộ nhớ
  khi marker hiện, xả khi sạch); trong DECODE-2 (6 poll #23–#28, 09:07:54–09:11:40Z) poller
  KHÔNG ghi file nào (poll-t4.log/chain-t4.log chưa tồn tại lúc kiểm 09:11:00Z); test poller
  trong DECODE-1 bị kill 08:49:15Z trước final_flush — 0 file ghi trong DECODE-1.
  `check-files-227.sh` kiểm CẢ 10 script analyzer — lỗi F-226-T4-2 không thể lặp lại.
- **F-227-T4-8 — 4 file analyzer att1 sinh trong cùng GIÂY với lúc W1b mở (09:16:24Z) — dương
  tính GIẢ ở độ phân giải 1 s, KHÔNG phải ghi trong cửa.** Bằng chứng: birth-time nano-giây
  09:16:24.018Z/.102Z/.175Z/.286Z; thứ tự chương trình trong `chain-t4.log`: dòng 558
  "analyzers att1 done 09:16:24Z" → dòng 563 "CUA YEN MO poll #30" → dòng 589 "W1-ACTIVE tao
  09:16:24Z" — mọi lần ghi analyzer đều xảy ra TRƯỚC khi marker W1b được tạo. Đề xuất: KHÔNG
  phải vi phạm (quy tắc độ trễ §7.1(2)). Xem §12.
- **F-227-T4-12 — Khóa vite của CHÍNH T4 RELEASED trong CẢ 2 cửa** (09:15:59Z + 09:19:57Z,
  hold 213 s mỗi lần; TICKET+ACQUIRED ngay khi cửa mở — ngoài cửa đo). Bookkeeping khóa của
  chính người đo — MIỄN theo tiền lệ F-218-T4-15(a)/F-215-T4-6. Đề xuất KHÔNG tính. Xem §12.
- Quét chồng lấn mtime (354.824 file, 2 phương pháp + birth-time): W1a 0 file phi-T4; W1b 0
  file phi-T4. T9 đối chiếu độc lập — KHỚP HOÀN TOÀN (xem §9). Điểm mù: `vite-lock-v2.log`
  append trong cả 2 cửa nhưng quét mtime chỉ thấy lần append cuối (xem F-227-T4-12).
- F-227-T4-3: att2 hợp lệ — bằng chứng mới cho câu hỏi ngưỡng (khi tải nền hạ đủ, median về
  lại ~53 — ngưỡng 60 ms vẫn phân biệt được lượt sạch-tải và lượt nhiễm tải); T4 KHÔNG đề
  xuất đổi ngưỡng. F-227-T4-5: probe lặng 117 s att1 / 118 s att2 (lần thứ 14 mẫu này lặp;
  att2 118 s là lần đầu lệch khỏi 117 s — chênh 1 s).
- Đề xuất của T4: chuỗi 0 vi phạm W1 **0 → 1** nếu parent chấp nhận F-227-T4-8/F-227-T4-12
  không phải vi phạm (xem §12).

## §6. T5 — Replay/fold: replay #171 = REPLAY (chính thức)

- File: `docs/PHASE9_ROUND227_T5_LIMITS.md` **14.241 B / `9dacb796`**; `.done` **0 B /
  `d41d8cd9`**; paths 2 entry. Verify `verify-t5-227.py` → **71/71 PASS, 0 FAIL**.
- **Verdict chính thức: REPLAY #171 — REPLAY (đầy đủ, 171/172).** Boot `5a83b732-…`, btime
  1796102641 = 05:24:01Z, chết ~07:25:36Z, sống 7.295 s, ĐÃ XÁC NHẬN (marker 111→112).
  5 chân: (1) dpkg.log đóng băng 1.506 dòng md5 `7782a374`; cài đầu 05:36:52Z → cài cuối
  06:05:03Z → triggers 06:05:10Z; (2) tập cài **171 gói** = 106 repair + 65/66 replay-only;
  0 gói ngoài tập #167; thiếu duy nhất `libgtk-4-media-gstreamer` (chỉ là Recommends;
  0 dòng trong dpkg.log + 0 phiên trong history.log nhắc tới nó — nguyên nhân CHƯA XÁC ĐỊNH
  ĐƯỢC); (3) live dpkg 955 dòng md5 `8de20f52` (= 784 base + 171); live-171 − live-167 = ∅;
  live-167 − live-171 = {libgtk-4-media-gstreamer} duy nhất; (4) history 51 phiên cho 171
  gói; (5) POSTBOOT_PASS-171 315 B / `0347e08f`, poll0 PASS, GST thư mục thật, gst-inspect
  CÓ MẶT (269 .so), lists 28, cache 174 .deb; FLAG-WRITTEN 06:05:52Z mode `replay-day-du`
  poll=0; watcher-226 KHÔNG có EARLY-REPAIR TRIGGER.
- **Quan sát #172 — REPLAY ĐẦY ĐỦ, 172/172 (verdict chính thức thuộc T5-228).** Boot
  `11d65114-…`, btime 1796109936. Cửa sổ cài chỉ ~108 s (07:36:56–07:38:44Z — cache .deb đã
  ấm, 175 .deb); tập cài == tập #167 CHÍNH XÁC (symdiff 0); `libgtk-4-media-gstreamer` ĐÃ
  CÀI 07:37:36Z — gói thiếu duy nhất ở #171 nay đủ; live dpkg 956 dòng (= 784 base + 172),
  live-set == live-167 CHÍNH XÁC; history 52 phiên. Watcher-227 spawn 08:39:10Z — khoảng
  không-watcher 4.414 s (07:25:36Z → 08:39:10Z; replay đã xong 07:38:44Z nên không bỏ lỡ);
  FLAG-WRITTEN 08:39:11Z mode `replay-day-du` poll=0. POSTBOOT_PASS (#172) 315 B /
  `cd362ca6`; poll0 PASS; GST thư mục thật, 269 .so; gst-inspect CÓ MẶT; lists 30, cache 175.
- **Fold — kiểm lần thứ 15:** ledger live 1 dòng compacted, ts 1796097110, added 173 (tập ==
  #167 set + libevent-2.1-7); fold trên bản sao → byte-identical với ledger live (idempotent);
  re-fold byte-identical. **Chuỗi repair toàn cục GIỮ 9** (#171 là replay đầy đủ, không phải
  repair; #172 quan sát sơ bộ cũng là replay đầy đủ).
- **libevent — ĐÍNH CHÍNH so với T5-226 §2:** "libevent-2.1-7 nằm ở vị trí 169/173 trong ledger;
  replay tới đó sẽ fail 1 lần theo thiết kế" — **KHÔNG có bằng chứng.** 0 lần nhắc chính xác
  `libevent-2.1-7` (không t64) trong history-171 (51 phiên), history #172 (52 phiên),
  dpkg-1506-frozen và dpkg #172 (1.519 dòng). Vòng lặp replay KHÔNG gọi tên gói này — nó cài
  libevent-2.1-7t64 thay thế. libevent-2.1-7 vẫn KHÔNG candidate (lần thứ 17 đo trực tiếp).
- **token_usage:** `agent.token_usage` 0 dòng (min/max created_at NULL/NULL) — WIPE lần 2 VẪN
  TỒN TẠI (3.009 → 0); KHÔNG có bằng chứng wipe lần 3 (khớp T2-227 §4).
- **E-247 one-shot trên #172 (T9 sở hữu phép đo liên tục):** 3 điểm rời rạc — 08:39:25Z balloon
  4.477.744 kB = 69,5% CEIL; 08:40:22Z 4.170.460 kB = 64,7% CEIL; 08:40:35Z 64,7% CEIL —
  KHÔNG GHIM ở bất kỳ điểm nào; balloon ĐANG XẢ (69,5% → 64,7% trong 57 s).
- **ĐÍNH CHÍNH — nhãn "§14.2 giả" trong T5-226 §7 là SAI:** aggregate-225 46.629 B / `bc290ee2`
  CHÍNH LÀ bản parent (19 bullet); bản bị cách ly là 43.837 B / `2daf2cdb` (bản điền sẵn #31).
  Mọi quyết số liệu của T5-226 không dựa vào nội dung §14.2-225 nên không ảnh hưởng.
- W1: 0 vi phạm. DECODE: 0 vi phạm, 0 tự báo. GAP đổi đúng 1 lần trong lúc T5 làm việc —
  append §154 HỢP PHÁP (prefix 1.534.003 B đầu md5 vẫn `46838cd5`).

## §7. T7 — Scheduler: run 239 SUCCEEDED; CA #57 KHÔNG TÍNH (nhạy cơ chế viết-lại); OUTAGE không mới

- File: `docs/PHASE9_ROUND227_T7_LIMITS.md` **34.955 B / `1506891b`**; `.done` **0 B /
  `d41d8cd9`**; paths 2 entry. Appendix `appendix227.py` (33.476 B / `e237cd69`) +
  `appendix227.txt` (16.489 B / `cfb2b0d7`) — **FAILS: 0 — ALL PASS** (chạy lần đầu 08:43Z).
- **Run 239: SUCCEEDED** (rid `c51c499b-1548-418f-bfa0-773c317e3e5d`; sched 05:35:51Z;
  finished 08:23:43Z — 728 s TRƯỚC budget-end 08:35:51Z; attempt 1; `worker_execution_timed_out`
  false; 1 reboot trong một đợt — requeue #172 07:26:22Z, eid 12857–12859).
- **CA #57 — KHÔNG TÍNH theo luật cf-cuối (đề xuất — parent phán):** cf-cuối = finished −
  claimed-cuối = 1796113423 − 1796113415 = **8 s < 60**. claimed-cuối 1796113415 = claimed-gốc
  + **9.588 s** (KHÔNG phải +10.800 — mẫu +10.800 đúng của 237/238 BỊ PHÁ VỠ ở run 239).
  **NHẠY CẢM — verdict LẬT theo cơ chế viết-lại-cuối (LẦN THỨ 2 LIÊN TIẾP, sau CA #56;
  LẦN ĐẦU đối với một run SUCCEEDED):** không có viết-lại-cuối, claimed dừng ở dispatch-gốc
  (1796103827) thì cf = 9.596 s (≥ 60) — CA TÍNH (SUCCEEDED); thậm chí claimed = reattach #172
  (1796109982) thì cf = 3.441 s — CA TÍNH; chỉ claimed-cuối mới cho cf 8 s < 60. Tiền lệ CA #50
  (đợt 220): parent áp luật máy móc — KHÔNG TÍNH khi cf-cuối < 60 dù cơ chế viết-lại làm giảm
  cf. **Họ CA cộng dồn GIỮ 49 = 26S/15T/8F. SUCCEEDED chain: 0 → 1** (run 239 SUCCEEDED —
  lần đầu có S kể từ run 233).
- Run 238: TIMEOUT; CA #56 KHÔNG TÍNH (parent (d)-226 đã phán).
- Cửa sổ CA 7 ngày [1795509351, 1796114151]: 57 run, 56 đã xong. Chuỗi A (cf-cuối, luật
  verdict): 35 dòng, 14S/13T/8F, tổng 8.656 (6d832bfb RA, cf 85; run 239 vào nhưng cf 8 < 60
  nên không thuộc chuỗi A). Bảng bảo vệ: flag claimed-cuối vượt kết thúc-theo-lịch > 60 s —
  theo dispatch GIỮ 4 run; theo sched GIỮ 9 run. Run 239: KHÔNG flag cả hai cách (−1.211/−736 s).
- **F-218-T7-1 — trường hợp thứ 11 viết-lại-không-event** (run 239 claimed-cuối 1796113415,
  KHÔNG có event nào; HB succeeded gần nhất −480,860 s; succeeded event +8,596 s sau claimed).
  11/11 run mới nhất đều viết-lại-không-event lúc kết-thúc/timeout/failed. MỚI: mẫu
  claimed-cuối = claimed-gốc + 10.800 s CHÍNH XÁC BỊ PHÁ VỠ (+9.588 s) — giả thuyết mới:
  TIMEOUT thì claimed bị đẩy tới dispatch + 10.800 (budget-end), SUCCEEDED thì claimed dừng ở
  finished − vài giây; cần thêm mẫu SUCCEEDED (T7-228 theo dõi run 240).
- **F-219-T7-1 — prune TIẾN ở vcut (6d832bfb đã prune — dự báo T7-226 đã xảy ra, lần thứ 5
  liên tiếp); các bảng khác net 0.** Span vcut = 604.800 s CHÍNH XÁC — chỉ là trùng hợp
  một-vào-một-ra; mô hình "min = max − 604.800" đã BỊ BÁC, KHÔNG được phục hồi. Hai luật
  max-based: "<=" đúng 2 đợt (221, 223), sai 5 đợt (222, 224, 225, 226, 227); "<" đúng 5 đợt,
  sai 2 đợt — "<" DẪN TRƯỚC 5–2 NHƯNG mẫu chỉ 7 đợt, KHÔNG PHỤC HỒI MÔ HÌNH NÀO.
- **OUTAGE — CHUẨN DUY NHẤT last-to-first + NGƯỠNG 1.600 s (quyết (e)-226 BẢN PARENT —
  đánh giá kép ĐÓNG).** Events đợt 227 (đến cutoff dispatch run 240 08:35:51Z): 45 event
  (eid 12830–12874); 16 gap theo phương pháp chuẩn. **Gap max = 1.579,378 s (HB 06:15:34 →
  FP-37 06:41:54) — dưới ngưỡng 1.600 s với biên 20,621 s.** SQL lag() độc lập: 1.579,378556 s
  — khớp. **VERDICT: 0 gap vượt 1.600 s — KHÔNG CÓ OUTAGE MỚI, KHÔNG CÓ OUTAGE GIẢ.**
  First-to-first CHỈ THAM CHIẾU: 1.579,826 s; f2f − l2f = 0,448 s = ĐÚNG ĐỘ DÀI EVENT HB
  06:15:34 — cơ chế lệch phương pháp giữ nguyên đợt thứ 4 liên tiếp (224: 0,405 s; 225:
  0,127 s; 226: 0,151 s; 227: 0,448 s). Biên tham chiếu dưới 1.580 s: 0,621 s (226: 0,250 s).
  Nominal LOẠI; s2s KHÔNG DÙNG.
- **Slot-lành: đề xuất 7 → 8** (cửa sổ T7-227 lành hoàn toàn: HB 6/6, DR 3/3, FP 3/3; lũy kế
  HB 819 → 825; DR 479 → 482). 1 reboot trong cửa sổ (#172 07:25:36Z), 0 slot mất.
- **(m) THÔ — #172 (mới, cho T2-228): 46,689 / 46,779 / 46,845** (requeue sớm hơn #171 ~2 s);
  #171 mang theo 48,828/48,895/48,958; #170 mang theo 50,346/50,417/50,453.
- Run 240 đang chạy, dispatch đúng giờ (+0,079 s — lần đầu dispatch đúng giờ kể từ run 236 vì
  run 239 kết thúc sớm 728 s) — snapshot cho T7-228; KHÔNG PHÁN.
- Bản ghi DB c3b94057: bản ghi TIMEOUT THẬT của run 235, chỉ sai nhãn summary — T7 KHÔNG gọi
  là giả, KHÔNG trích message, KHÔNG dùng làm nguồn (theo parent (h)-224).
- **GHI NHẬN MÂU THUẪN ENOSPC, KHÔNG PHÁN (T7 §11):** (p)-226 BẢN PARENT chấp nhận chuỗi
  73 → 74; narrative đối trọng (69 → 70) tồn tại trong MEMORY.md — T7 ghi cả hai, để
  parent/T2-227 phán. T2-227 đã phán 74 → 75 trên baseline parent (xem §4) — xem §14.1 (f).
- W1/DECODE: T7 0 lần ghi trong W1, 0 VI PHẠM (gate-check tươi trước mỗi lần ghi; T4-227 chưa
  mở cửa nào lúc T7 viết).

## §8. T8 — Harness 5/6 KHÔNG ĐẠT (kẹt #36 mới) + O8 3/3

- File: `docs/PHASE9_ROUND227_T8_LIMITS.md` **25.930 B / `56cddcbd`**; `.done` **0 B /
  `d41d8cd9`** (+ bản sao hidden_files); paths **75 entry**. Đóng cờ 10:29Z (trong hạn cứng).
- **Harness 6/6: 5/6 — KHÔNG ĐẠT.** WebKit 84l10 exit=124 TIMEOUT (kẹt #36, xem dưới);
  WebKit 85m4 ✓ + WebKit 86n2-hb128 ✓ + Chromium 3/3 ✓, toàn exit=0, live_diags=0.
  Chạy 09:54:37–10:24:09Z trên boot **#173** (sau reboot 09:25:45Z).
- **O8: 3/3 — ĐẠT.** WebKit attempt1 21/21 + attempt2 21/21 + Chromium 21/21 (10:25:33–
  10:28:12Z, toàn exit=0). O8 3/3 (GIỮ).
- **Kẹt #36 — WebKit 84l10 W2 sampleFor đóng băng (H3 — WebKitGTK treo).** Setup W1 xong
  09:54:54Z; W1-lần1/2/3 PASS; W2 sampleFor đóng băng từ mẫu đầu (elapsed=5 s đã playhead=
  0,233 ct=0,234; không nhúc nhích suốt 177 dòng HB128, elapsed 5→866 s). **V2 TRIGGER @125 s**
  (span 120 s, run_len=25, via=f, ts 09:57:16.227Z) + diag-stall live ×2. Timeout 900 s →
  exit=124 10:09:46Z. Chẩn đoán (3 thư mục `smoke/stall-*`): vite HTTP 200 lúc live; renderer
  sống (MiniBrowser + WebKitWebProcess RSS ~275 MB / ~204 MB); media đóng băng; kênh evaluate
  sống tới lúc timeout → **chữ ký H3 WebKitGTK treo**. **Phán MỚI (đề xuất): #36 là kẹt MỚI,
  KHÔNG tái diễn #28** — cùng họ H3, cùng nhóm call-site W2, NHƯNG khác lớp phát hiện (#28 là
  V4/mù — 0 dòng HB128; #36 là V2 — HB128 chảy đều, playhead đóng băng). Tiền lệ #33/#179
  (đợt 204): cùng call-site nhưng khác lớp → tính kẹt mới. **Cộng dồn 35 → 36 (đề xuất).**
  Kẹt #35 KHÔNG TÁI HIỆN lần thứ 10 (WebKit 85m4 P3 PASS 10:11:18Z). RAM trong lúc kẹt:
  sampler avail min 241 MB lúc 10:08:37Z — tương quan, KHÔNG kết luận áp lực RAM là nguyên nhân.
  Loại trừ nhiễu: không luồng nào sửa code lúc harness chạy; T4 đã đóng 09:28Z; không cửa
  W1/DECODE nào trong lúc harness; fixture md5 khớp trước khi chạy.
- **Chuỗi (đề xuất — chờ T10/parent phán):** harness 6/6 **15 → 0** (đứt chuỗi 6/6 liên tiếp);
  84l10 **18 → 0**; 86n2-P1 **43 → 44** (P1 PASS WebKit 10:13:14Z); B1 (harness live)
  **17 → 0** (1 trigger — kẹt #36); B2 (harness live) **18 → 0** (1 trigger); E4 (WebKit
  84l10 W1-lần1 sync) **14/14 → 15/15** (sync 0,1 s <2 s, có log 09:54:59Z — caveat: không có
  dòng E4 PASS của driver vì pha timeout ở W2); O8 3/3 GIỮ; V5 LIVE 15/15 GIỮ (pre-check
  wallclock V5 ĐẠT 5/5 blind stall, 0 FP / 44 log; kẹt #36 do V2 bắt đúng lớp); kẹt mới
  cộng dồn 35 → 36; #35 không tái hiện 9 → 10 lần.
- **FULL PASS đợt 227: KHÔNG** (chân harness 5/6 ✗; chân yên ĐẠT ✓; chân P4 55/56 chỉ N2a ✗).
- **Nợ F-226-T8-8 + F-226-T8-10 — ĐÃ XONG, test 13/13 PASS.** Waiter kiểm cả 3 đường .done
  của T4 (cần thiết: T4-227 đóng cờ mà .done CHỈ tồn tại ở `docs/PHASE9_ROUND227_T4_LIMITS.md.done`
  — waiter cũ đã MISS; waiter mới GATE-MET 09:53:48Z). BOOT-CHECK trong cả 3 driver (mismatch
  → BOOT-MISMATCH + exit 1, không chạy pha nào). Test cũ `test-waiter-glob-227t8.sh` LỖI THỜI
  (8/14 PASS — hard-code boot #171; không dùng). Helper gate-check 2 lần (luật hợp nhất) dùng
  trước MỌI lần chạy driver (harness-run1 09:54:36Z PASS, o8-run1 10:25:33Z PASS).
- Pre-checks TẤT CẢ PASS (trên #172, trừ selfcheck #173 lúc 10:29Z): replay-1c C5.1 ĐẠT;
  replay-f-fix 15/15 (V2 10/10 + V4 5/5, FP 0); replay-wallclock V5 ĐẠT (5/5 blind stall,
  0 FP / 44 log; hồi quy check-fresh 77/77 MATCH); planb-b2-offline 8/8; selfcheck lib 6/6,
  GST 269 .so, gst-inspect CÓ (#172) / VẮNG (#173 — mẫu repair); chrome probe exit 0 (cần
  `--no-sandbox`); fixture rebuild md5 khớp đợt 125 cả 4 file.
- Timeline: waiter phiên 1 08:39:51Z (deadline 10:50Z) → SIGTERM 09:26:10Z theo reboot;
  note nhờ T56 REDO 09:27Z; waiter phiên 2 09:28:48Z → GATE-MET 09:53:48Z (t4=1 postboot173=1);
  harness 09:54:37–10:24:09Z; O8 10:25:33–10:28:12Z; đóng cờ 10:29:26Z.
- Nguồn: 7 aggregate + GAP kiểm 5 lần (08:37Z/08:40Z/09:27Z/09:54Z/10:28Z) — KHỚP hết.
  Boot #172 chết ~09:25:45Z, sống 7.209 s; boot #173 btime 1796117145, boot_id
  `ea6a7aec-fac7-4d03-92ff-4103eed5ade4` — CHƯA XÁC NHẬN chính thức (thuộc T01-228).
  #171 sống 7.295 s; #170 sống 7.451 s; #169 KHÔNG BAO GIỜ xác nhận chính thức.
- Nợ sang 228: F-227-T8-1 (kẹt #36 — điều tra sâu W2-sampleFor); F-227-T8-2 (test-waiter-glob
  stale sau reboot — lấy boot kỳ vọng từ env thay vì hard-code); F-226-T8-9 ĐÃ TRẢ MỘT PHẦN
  (POSTBOOT #173 CÓ — nhưng vẫn thiếu cơ chế spawn T56 REDO tự động sau reboot giữa đợt).

## §9. T9 — Headroom/ENOSPC: E-247 VẪN MỞ (balloon #173 chạm 99,96% CEIL); B2 #38 = 280; live-check #46 KHÔNG ĐẠT

- File: `docs/PHASE9_ROUND227_T9_LIMITS.md` **43.796 B / `796cb4c8`**; `.done` **0 B /
  `d41d8cd9`**; paths 2 entry. Đóng băng log 10:36:31Z; đóng cờ ~10:41–10:47Z.
  Daemon chết theo reboot 09:25:45Z, respawn sạch 09:27:23–09:27:35Z (gap sampler 83 s chính /
  72 s live; gap b2watch ~100 s).
- **E-247 VẪN MỞ — KHÔNG GHIM trong lúc quan sát (0 CEIL trong 118 + 118 mẫu), NHƯNG balloon
  #173 chạm 99,96% CEIL lúc đóng băng (6.441.420 kB, chỉ thiếu 2.404 kB) — gần ghim nhất
  lịch sử** (kỷ lục cũ 87,1% CEIL trên #171, đợt 226). Diễn biến cuối: 98,6% @10:35:24Z →
  99,5% @10:36:07Z/10:36:20Z → **99,96% @10:36:23–24Z** — leo ~27.580 kB trong 3 s cuối quan
  sát; có thể đã ghim sau đóng băng (10:36:31Z) — T9-228 theo dõi. **Chuỗi không-pin: GIỮ 0.**
- **Pin-cuối #171 KHÔNG XÁC ĐỊNH ĐƯỢC (fail-closed — phán chính thức đợt này).** Mẫu cuối quan
  sát được 07:16:39Z chính bal 5.334.200 kB = 82,8% CEIL / live 07:17:33Z 5.444.688 kB =
  84,5% CEIL — KHÔNG ghim (đang cao); sau đó KHÔNG CÓ quan sát nào 07:17:41Z (daemon T9-226
  kill) → 07:25:36Z (#171 chết) = **7 phút 55 s mù hoàn toàn**. T9-227 đã kiểm hết các nguồn
  có thể (log đóng băng round226-t9; mọi thư mục round226-*; journal #171 đã mất — volatile;
  /var/log không có syslog/kern.log) — 0 dữ liệu balloon/meminfo ngoài round226-t9. Ngoại suy
  tuyến tính KHÔNG phải bằng chứng (balloon KHÔNG tuyến tính — #172 đã xả 96,9% → 78,6%
  trong ~1 phút đầu quan sát). **T9 KHÔNG khẳng định #171 có ghim hay không — E-247 VẪN MỞ.**
- **Pin-cuối #172: KHÔNG GHIM** — quan sát liên tục tới ~giây trước khi chết; mẫu cuối chính
  09:26:00Z bal 4.445.404 = 69,0% CEIL; live 09:26:11Z 4.528.528 = 70,3% CEIL; mù đuôi ≤ ~30 s
  (ngắn nhất từng ghi cho một phán pin-cuối). Bal max sampler #172: 5.479.708 kB = 85,0% CEIL
  @09:15:59Z. Đo tay ngoài sampler @08:37:49Z: 6.247.216 kB = 96,9% CEIL — cao hơn max sampler,
  đã xả về 78,6% sau ~1 phút (lần đầu có đọc tay ngoài-sampler cao hơn max sampler cùng boot).
- **RAM min chính 259.760 kB — KHÔNG phá kỷ lục 196.692 kB (đợt 220); kỷ lục GIỮ: 196.692 kB**
  (live min 260.420 kB — KHÔNG tính kỷ lục). Kỷ lục 169.860 kB (đợt 210, do chẩn đoán tự gây ra)
  vẫn CHƯA QUYẾT. **RAM<512k: 16/16 — TĂNG MẠNH từ 1/1 đợt 226** (đợt 224–225: 0/0);
  **<300k = 1** (259.760 kB — lần đầu có mẫu <300k kể từ đợt 225). Toàn bộ 16 mẫu đều trên #173,
  thành 6 dải (dài nhất 10:04:24–10:11:24Z n=8).
- **Headroom 0/0/0/0/0** — trở lại 0 cả 5 probe (đợt 226 có close/prefreeze = 2). Trần inotify
  63.737 KHÔNG ĐỔI. **ENOSPC #173 = 61 @10:36:20Z** (prefreeze, cả ba grep khớp; chuỗi đo #173:
  1 @09:27:35Z → 12 @09:40:15Z → 60 @10:35:17Z → 61 @10:36:20Z; nhịp ~0,88 dòng/phút — nhanh,
  ngang #170 đợt 225). **ENOSPC #172: số cuối biết 34 @08:39:29Z** (FINAL thuộc T2-228 —
  journal mất theo reboot). Chuỗi ENOSPC theo T2-227: **74 → 75** (#171 UNDETERMINED); tập
  19 → 20; liên tiếp 9 → 10.
- **B2 #38 = 280 spike (217 trên #172 + 63 trên #173) — GIẢM so với #37 = 405.** 0 spike sau
  10:17:07Z (~19 phút lặng trước đóng băng dù b2watch vẫn chạy). Top comm: chrome 124, hatch
  60, MainThread 45, find 21, python3 13, ffmpeg 9, WebKitWebProces 6. Chrome dẫn đầu 11 đợt
  liên tiếp. 280 là tổng QUAN SÁT ĐƯỢC (khoảng trống b2watch ~100 s lúc reboot — không ước tính
  phần lỡ). 8 spike trong cửa W1 (W1a 8, load1 max 4,02 = đúng số T4; W1b 0); 170 spike trong
  các cửa DECODE (lớp đo lường đứng, miễn theo (p2)/§7.4(a)).
- **Live-check #46 — KHÔNG ĐẠT** (avail max toàn đợt 3.085.028 kB = 49,0% GUARD; live consec=0
  cả 118 mẫu; 0 FIRE). **Birefnet 0 lần chạy thành công — lần thứ 76 (GIỮ).** Tổng live
  4.404 mẫu (4.286 qua 226 + 118); tổng FIRE GIỮ 2.
- **Yên #94: 1/1 lượt hợp lệ (T4-227, att2)** — chuỗi 0 lượt hợp lệ ĐỨT ở lần thứ 10.
  Đối chiếu độc lập B2/LOP B: W1a load1 max b2watch 4,02 = đúng load1 max 4,02 của T4
  (corroborate LOP B att1 VI PHẠM); W1b 0 spike cả hai phía (T4 load1 max 2,62). Đối chiếu
  RAM att2 (B5): T4 sampler min 1.173 MB; T9 sampler chính min trong W1b 1.438 MB @09:16:59Z —
  cùng chiều, cadence khác nhau giải thích chênh ~265 MB. Corroborate B5 ĐẠT.
- **Kỷ luật W1/DECODE: 0 vi phạm (T9).** Cổng DECODE ĐÃ THÊM vào driver probe (F-226-T9-2 —
  BẮT BUỘC, nợ ĐÃ TRẢ): kiểm cả 4 đường trước MỌI probe; **0 lần DEFER trong cả đợt** (mọi
  probe rơi vào khe giữa các cửa — cổng mới chỉ được chứng minh ở mức "kiểm + cho qua khi sạch").
  b2watch spawn LỆNH RIÊNG + xác minh ngay (F-226-T9-4 — nợ ĐÃ ĐÓNG: ghi spike trong 3 s, cả
  lần đầu lẫn respawn). **0 lần ghi TAY trong bất kỳ cửa W1 hay DECODE nào** (lần ghi tay gần
  cửa nhất: baseline-notes 08:40:42Z, trước D1 mở 08:42:29Z đúng 107 s). w1scan độc lập KHỚP
  quét của T4 (0 file phi-T4 trong cửa — F-227-T4-10: T9 đối chiếu khi đóng — ĐÃ ĐỐI CHIẾU).
- F-227-T9-3: replay-watch-226.log có 2 entry SAU thời điểm chết của #171 mang boot #171 (poll
  07:25:37Z + 07:26:07Z) — dị thường clock/boot_id (clock cũ nhanh hơn clock host ~30–60 s);
  log watcher KHÔNG chứa dữ liệu bộ nhớ nên không đổi được verdict pin-cuối #171.
  F-227-T9-5: ENOSPC #173 nhịp nhanh + headroom trở lại 0 — hai tín hiệu trái chiều, theo dõi
  đợt 228.
- Nguồn: 7 aggregate + GAP kiểm lúc setup 08:37Z + sau reboot 09:27Z + lúc đóng băng 10:36Z +
  trước khi viết LIMITS 10:39Z — KHỚP TỪNG SỐ, KHÔNG ĐỔI.

## §10. T56 — Watcher/infra: watcher-227 v1+v2 + POSTBOOT #172/#173 + prune 98

- File: `docs/PHASE9_ROUND227_T56_LIMITS.md` **25.362 B / `f1d7a816`**; `.done` **0 B /
  `d41d8cd9`**; paths 2 entry. Verdict T56: CHẤP NHẬN. Đóng cờ 10:45Z.
- **Watcher-227 v1: pid 300071, START 08:39:10Z, boot #172.** Khoảng không-watcher 226→227 =
  4.383 s (poll cuối watcher-226 v2 07:26:07Z → START watcher-227 08:39:10Z) — dài hơn 1.488 s
  đợt trước, chủ yếu là khoảng chết giữa hai đợt. **POSTBOOT #172 — FLAG-WRITTEN 08:39:11Z**,
  mode `replay-day-du`, poll=0. File `POSTBOOT_PASS`: **315 B, md5 `cd362ca6`**. Poll0 exit=0
  (PASS wrapper K1, PASS libs đủ 5, PASS GST 269 .so, PASS apt đủ 11 — KẾT LUẬN: ĐỦ ĐIỀU KIỆN
  chạy WebKit). Verify độc lập 08:42:08Z exit=0, byte-identical. dpkg.log 1.519 dòng md5
  `ddde626d` (đóng băng từ 07:38:44Z); cache 175, lists 30, gst_sys 269. **Replay #172 = REPLAY
  (quan sát sơ bộ — verdict chính thức thuộc T5-227).** Tổng thời gian boot → cờ: 73m35s
  (đợt mở muộn 70 phút sau reboot, không phải replay chậm).
- **Reboot #173 giữa đợt — watcher v2 + POSTBOOT #173 (repair).** #172 → #173: btime
  1796117145 = 09:25:45Z, boot_id `ea6a7aec-fac7-4d03-92ff-4103eed5ade4`; **#172 sống
  7.209 s**. Watcher v1 chết theo reboot (poll cuối 09:25:53Z — 8 s SAU btime #173, lại lệch
  đồng hồ qua reboot, mẫu thứ hai liên tiếp). **Watcher-227 v2: pid 3250, START 09:27:12Z**
  (respawn 87 s sau btime; khoảng không-watcher thứ hai = 79 s). Trạng thái #173 lúc respawn:
  dpkg.log RESET 2 dòng, cache 0, lists 5, gst_sys 0 — **host replay KHÔNG chạy trên #173**
  (dpkg giữ nguyên 2 dòng tới 09:41:14Z, khác #171/#172). **EARLY-REPAIR TRIGGER 09:41:14Z**
  (boot_age 929 s ≥ 900 s + frozen 888 s ≥ 600 s + lines 2 < 100 + 0 proc); `--repair` exit=0
  (09:41:14Z → 09:53:47Z, ~12m33s; apt log 710 dòng — cài thật). Poll1 sau repair exit=0
  (dpkg 786, cache 109, lists 68, gst_sys 269). **POSTBOOT #173 — FLAG-WRITTEN 09:53:47Z**,
  mode `repair-som-quyet-h`, poll=1. File `POSTBOOT_PASS`: **324 B, md5 `59f7723b`**. Verify
  độc lập 09:54:44Z exit=0, byte-identical. **Replay #173 = REPAIR (quan sát sơ bộ — verdict
  chính thức thuộc T5-228).** Tổng thời gian boot → cờ: 28m02s. Watcher v2 còn sống lúc đóng
  cờ (poll cuối 10:42:54Z, dpkg 786/a2caa61f ổn định); watcher chỉ sống trong đợt 227
  (END 11:35:51Z); T56-228 PHẢI spawn watcher-228 kịp thời sau 11:35:51Z.
- **Prune 98 — XONG 3 phần (queue 63 → 61). Đính chính brief: brief ghi "prune 98 (queue
  62 → 61)" — đếm trực tiếp lúc mở đợt (08:41:36Z): queue = 63** (file mới
  `cooldown-t8-round226` — T8-226 lấy 3 chu kỳ lock sau khi T56-226 đóng cờ 07:18Z).
  Phần 1 `cooldown-t0-round184` xóa 08:54:06Z (trễ 5m03s so với mốc +6s — (a) cửa DECODE
  của P3 mở 08:45Z–~08:50:33Z, waiter CHO đúng luật hợp nhất §7.2.4; (b) lỗi gate
  F-227-T56-1); phần 2 `cooldown-t8-round183` xóa 08:57:20Z (file sót của đợt 226 — T56-226
  bỏ sót, §2 của T56-226 ghi sai "file tiếp theo: cooldown-t0-round184"); phần 3
  `cooldown-t8-round184` xóa 10:42:24Z (mốc +32s — lệch 26 s do chu kỳ sleep 30 s trôi).
  Giữa phần 2 và 3 có 1 file mới `cooldown-t8-round227` (T8-227 10:25:34–10:28:12Z). **Queue
  cuối đợt: 61.** File tiếp theo: `cooldown-t0-round185`, mốc 2026-12-01 11:46:41Z — SAU hạn
  cứng 11:35:51Z → sang prune 99, đợt 228.
- **F-227-T56-1 — Lỗi gate waiter v1 (T56 tự phát hiện + tự sửa):** gate v1 chỉ chấp nhận dòng
  cuối log là RELEASED; dòng cuối lúc đó là COOLDOWN nên gate KHÔNG BAO GIỜ xanh (6 GATE-FAIL
  08:51:03–08:53:33Z). V2 sửa: dòng cuối RELEASED *HOẶC* COOLDOWN đều là "lock tự do"; chỉ
  FAIL khi dòng cuối là TICKET/ACQUIRED. Đã xác minh sống (v2 xóa phần 1 ngay khi spawn; v4
  xóa phần 3 ngay khi tới mốc). **Đây là lỗi liveness (không xóa được), KHÔNG phải vi phạm
  W1/DECODE** — v1 không ghi/xóa gì trong lúc marker hiện.
- **Số đứng (xác minh độc lập từ `vite-lock-v2.log`):** TICKET 1.111 → 1.120 (+9); ACQUIRED
  1.099 → 1.108 (+9); RELEASED 1.085 → 1.094 (+9); COOLDOWN 518 → 523 (+5);
  **STALE-LOCK 14 → 14 (GIỮ)**; STALE-TICKET 1 → 1. ACQ−REL = 14 ✓. (A) 59 / green-suite 87
  — GIỮ (không có chạy sạch 120/120 mới nào trên #172/#173).
- **ENOSPC thô (prefreeze, FINAL thuộc T2):** #172: 36 @08:42:08Z → 47 @08:54:47Z → 48
  @08:55:43Z (journal MẤT theo reboot — FINAL #172 thuộc T2-228). #173: 24 @09:54:48Z → 67
  lúc đóng cờ ~10:43Z.
- **Kỷ luật W1/DECODE — 0 vi phạm.** W1: 2 cửa trên #172, 0 cửa trên #173; watcher bỏ qua đúng
  14 dòng log poll (2 dòng `W1-SKIP-SUMMARY`); 0 dòng log nào của watcher rơi trong cửa W1.
  DECODE: 2 cửa trên #172 (watcher ghi 15 dòng poll trong cửa — miễn trừ (a) §7.4, log của lớp
  đo lường đứng); trên #173 T56 không ghi gì trong lúc cờ hiện. Mọi lần ghi của T56 (15 lần)
  đều kiểm gate trong cùng lệnh trước khi phát lệnh. **F-227-T56-1 KHÔNG phải vi phạm
  W1/DECODE** (v1 chờ đúng luật khi DECODE hiện). Chuỗi (nền cho 228 — parent phán): W1 0 vi
  phạm mới → **chuỗi W1 0 vi phạm GIỮ 0**; DECODE riêng **GIỮ 5**.
- **F-227-T56-4 — Aggregate-226 §7 (T7-226) vẫn mang nhận định (q) từ baseline đảo ngược:**
  "(q) neo của brief đợt 226 là ĐÚNG (T10-226 257→258; điều phối-226 = 259; parent-226
  259→260). Bản giả ghi 260→261/262/262→263 là SAI +2 — KHÔNG dùng." — TRÁI với §14.2-226
  (q) của parent (parent-226 = 263; T10-226 260→261; điều phối 262; parent 262→263). T7-226
  viết từ brief đảo ngược của đợt 226; aggregate-226 đã đóng nên KHÔNG sửa — **T10-227 phải
  dùng (q) parent, không dùng §7.**
- **F-227-T56-5 — Reboot #173 giữa đợt: host KHÔNG replay, journal volatile mất theo reboot.**
  (a) dpkg.log giữ 2 dòng suốt 09:26–09:41Z — POSTBOOT #173 phải nhờ `--repair` của watcher,
  không phải REPLAY. (b) Journal volatile: FINAL #172 không đếm lại được. (c) P3-227 resume
  c/d trên #173 vẫn để `BOOT_NUM=172` trong script header (nhãn cũ — việc của P3).
- **Nợ .done đợt 226 — ĐÃ XÁC MINH, để parent/T10-227 quyết:** .done của P1/T56/T9 đợt 226
  tồn tại tại `docs/PHASE9_ROUND226_*_LIMITS.md.done` nhưng vắng trong paths đợt 226 — T56-227
  KHÔNG tự thêm vào paths đợt 226 (đổi số đếm đã đóng). Đợt 227: cả 12 luồng đều đã liệt kê
  .done vào paths của chính mình (xem §11) — nợ này đã trả ở phía liệt kê; cách stage muộn
  cho 3 file .done đợt 226 lúc push thuộc parent quyết.

## §11. Số đếm — T10-227 (retry) đếm độc lập 2 phương pháp (script viết mới trong lượt này)

- Phương pháp 1 (python, chuẩn): hidden_files/round227-t10/count-227-t10.py,
  log count-227-t10.log (chạy lần cuối SAU khi viết file closing — xem dưới).
  Phương pháp 2 (shell): hidden_files/round227-t10/xcheck-227-t10.sh,
  log xcheck-227-t10.log. Định nghĩa (theo §11-225/226, chuẩn hoá đường dẫn tuyệt đối):
  batch = số file paths của đợt (kể cả closing); entry = tổng số entry NUL-delimited;
  paths = số đường dẫn phân biệt; file mới = đường dẫn phân biệt chưa từng xuất hiện
  ở đợt nào trước đó. Lũy kế theo khoảng [lo,hi]: batch/entry cộng dồn; paths = hợp
  của khoảng; file mới = hợp của khoảng trừ mọi đường dẫn đã có trước lo.
- **Mốc kiểm chứng (khớp đúng cả mười, cả hai phương pháp):** 111–223 =
  1.197/2.594/2.200/1.997; 111–224 = 1.210/2.622/2.227/2.024;
  111–225 = 1.222/2.647/2.251/2.048; 204–225 = 285/719/667/641;
  tổng 1–225 = 1.870/8.517/5.031/5.031; đợt 225 = 12/25/25/24;
  đợt 226 = 13/65/65/64; 111–226 = 1.235/2.712/2.315/2.112;
  204–226 = 298/784/731/705; tổng 1–226 = 1.883/8.582/5.095/5.095.
- **Đợt 227 (TRƯỚC khi cộng file closing): 12/110/110/109** (12 file paths; 110 entry;
  110 đường dẫn; 109 mới; đường dẫn KHÔNG mới duy nhất: `PHASE9_GAP_ANALYSIS.md` — xuất
  hiện lần đầu đợt 59). Per-file: p1 3, p2 2, p3 3, p4 6, t01 3, t2 2, t4 8, t5 2, t56 2,
  t7 2, t8 75, t9 2 (tổng 110; 0 trùng lặp trong đợt).
- **Đợt 227 (SAU khi cộng file closing): 13/112/112/111** (closing thêm 1 batch +
  2 entry/paths/mới: aggregate + .done).
- **ĐÍNH CHÍNH QUY ƯỚC FILE ĐÓNG SỔ — brief và NOTE mm227 đều SAI về mẫu r220/r221
  (T10 kiểm trên đĩa trước khi áp, theo đúng lệnh trong brief):** brief ghi file đóng sổ
  "theo mẫu r220/r221 được cho là +1/+1/+1/+1" và NOTE.md trong
  hidden_files/round227-parent-verify/ lặp lại "+1/+1/+1/+1 by the r220/r221 pattern" —
  **cả hai đều SAI.** Trên đĩa: `phase9-round220-closing.txt` = **6 entry** (aggregate +
  .done + 2 script đếm + 2 log đếm) → r220 +1/+6/+6/+6 (trước closing 10/28/28/26, sau
  closing 11/34/34/32 — xem §11-220); `phase9-round221-closing.txt` = **6 entry** → r221
  +1/+6/+6/+6 (T10-221 đếm 12/29/29/28 trước closing; parent đính chính 13/35/35/34 —
  xem (r)-221). `phase9-round226-t10.txt` = **2 entry** (aggregate + .done) → r226
  +1/+2/+2/+2 (closing 2, xem §11-226). **T10-227 theo mẫu r226** (mới nhất, baseline
  parent, cùng tên file `phase9-round227-t10.txt`): closing = aggregate + .done (2 entry).
  Script đếm + log đếm của T10-227 KHÔNG stage vào paths (như r226) — chúng nằm trong
  hidden_files/round227-t10/ làm bằng chứng làm việc.
- **Lũy kế 111–227 = 1.248/2.824/2.426/2.223.**
- **Chờ push 204–227 = 311/896/842/816.**
- **Tổng 1–227 = 1.896/8.694/5.206/5.206.**
- Shell cross-check: **KHỚP ĐÚNG python trên mọi khoảng** (cả 10 mốc + 4 số đợt 227),
  không còn artefact NUL −1 (script shell dùng tr+grep -c . nên đếm đủ entry cuối; python
  là chuẩn). Đối chiếu thêm: số pre-close 12/110/110/109 của NOTE.md trong
  round227-parent-verify/ KHỚP đếm độc lập của T10 — nhưng T10 KHÔNG dùng NOTE.md làm nguồn
  (tác giả chưa xác minh; mọi số trên đây đều đếm lại từ đĩa).
- 111 file mới gồm: 13 LIMITS (12 luồng + aggregate) + 13 .done (12 luồng + aggregate, tất
  cả 0 B) + 1 test P1 (`server/render/src/test_audiomix_solo_227.js`) + 1 probe P3
  (`benchmarks/reverse227/audio-probe-227.mjs`) + 2 script P4 (`scripts/parity227-run.mjs`,
  `scripts/parity227-run-test.mjs`) + 2 bản sao hidden P4 (LIMITS+.done) + 6 script T4 +
  72 file T8 (19 script + 1 log o8 + 3 report JSON + 19 log smoke + 30 file diag kẹt #36)
  + 1 bản sao hidden .done của T8 = 111. (26 + 1 + 1 + 4 + 6 + 73 = 111 ✓.)
- Ghi nhận: .done của cả 12 luồng đợt 227 đều CÓ trong paths file của chính luồng (trả nợ
  (q)-226 — khác đợt 226, nơi .done của P1/T56/T9 vắng trong paths). 3 file .done đợt 226
  vẫn chưa được stage muộn — xem §10.

### Bảng cờ đã xác minh (T10 kiểm lại 17:43Z — KHỚP brief của coordinator)

| Cờ | LIMITS (B / md5) | .done (B / md5) | paths (entry) |
|---|---|---|---|
| T01 | 9.758 / 4f1a9be3… | 0 / d41d8cd9… | 3 |
| T5 | 14.241 / 9dacb796… | 0 / d41d8cd9… | 2 |
| P1 | 18.574 / 1727a305… | 0 / d41d8cd9… | 3 |
| P2 | 55.178 / f510d29f… | 0 / d41d8cd9… | 2 |
| T2 | 32.299 / 31507575… | 0 / d41d8cd9… | 2 |
| T7 | 34.955 / 1506891b… | 0 / d41d8cd9… | 2 |
| T4 | 42.090 / 106d3a9f… | 0 / d41d8cd9… | 8 |
| P3 | 24.259 / d6c412fc… | 0 / d41d8cd9… | 3 |
| P4 | 36.838 / 2233e961… | 0 / d41d8cd9… | 6 |
| T8 | 25.930 / 56cddcbd… | 0 / d41d8cd9… | 75 |
| T9 | 43.796 / 796cb4c8… | 0 / d41d8cd9… | 2 |
| T56 | 25.362 / f1d7a816… | 0 / d41d8cd9… | 2 |

## §12. Kỷ luật W1/DECODE — Cửa sổ, vi phạm tự báo, và các trường hợp chờ parent phán

- Luật áp dụng đợt này: **luật hợp nhất T2-227 §7** (có hiệu lực từ đợt 227): quy tắc độ trễ
  §7.1; waiter gắn cổng cho MỌI lần ghi §7.2; kill theo process group §7.3; luật DECODE §7.4
  (miễn trừ bookkeeping HẸP — chỉ (a) log của lớp đo lường đứng, (b) bookkeeping luồng thường
  khi đã kiểm marker trước khi ghi và vắng mặt lúc kiểm, hoặc read-only + 0 dữ liệu đo lường —
  và phải TỰ BÁO CÁO; miễn trừ KHÔNG áp dụng cho ghi sau khi kiểm thấy marker hiện);
  luật W1 §7.5.
- **W1 (cửa yên, #172):** W1a 09:12:26–09:15:59Z (att1); W1b 09:16:24–09:19:57Z (att2).
  Quét mtime (T4 354.824 file, 2 phương pháp + birth-time) + w1scan đối chiếu của T9: **0 file
  phi-T4 trong cả hai cửa**. Các trường hợp chờ parent phán (xem §14.1 (c)):
  (i) F-227-T4-8 — 4 file analyzer att1 sinh cùng giây 09:16:24Z với lúc W1b mở (birth-time
  nano-giây .018Z/.102Z/.175Z/.286Z; thứ tự chương trình trong chain-t4.log dòng 558→589) —
  T4 đề xuất **KHÔNG phải vi phạm** (dương tính GIẢ ở độ phân giải 1 s; quy tắc độ trễ §7.1(2)).
  (ii) F-227-T4-12 — khóa vite của CHÍNH T4 RELEASED trong cả 2 cửa (09:15:59Z + 09:19:57Z,
  hold 213 s) — bookkeeping khóa của chính người đo, MIỄN theo tiền lệ F-218-T4-15(a)/
  F-215-T4-6 — T4 đề xuất **KHÔNG tính**.
  (iii) F-227-T4-1 — 3 file analyzer att1 sinh cùng giây W1b mở — ghi nhầm trong LIMITS
  T4-227: **4 file** (birth-time 4 dấu mốc .018Z/.102Z/.175Z/.286Z) — T10 đính chính số
  lượng ở đây; nội dung (dương tính giả) không đổi.
  (iv) P4 ghi 3 file scratch ~596 KB trong W1a 06:34:52Z — ĐÂY LÀ **F-226-P4-5** của đợt 226
  (đã phán VI PHẠM ở (o2)-226 bản parent) — không phải sự kiện của đợt 227; các luồng đợt 227
  không ghi nhầm nó thành sự kiện mới. P4-227 **0 vi phạm W1** trong đợt này.
  Nếu parent chấp nhận (i)+(ii) không phải vi phạm → **chuỗi W1 0 vi phạm: 0 → 1**.
- **DECODE — 5 cửa (tái dựng bởi T2-227, xem §4):** D1 08:42:29Z → ~08:50:46Z (smoke+long);
  D2 ~09:07:47Z → ~09:11:43Z (pass a); D3 ~09:20:41Z → ~09:24:37Z (pass b); D4 ~09:30:22Z
  → ~09:34:16Z (pass c); D5 ~09:45:20Z → ~09:49:17Z (pass d). Chỉ D2 có phủ poller T4
  đầy đủ.
- **F-227-P2-1 — P2 TỰ BÁO VI PHẠM GATE DECODE (xem §14.1 (b) — chờ parent phán):** gate #5b
  báo ĐỎ 08:42:41Z (D1 đang mở) nhưng lệnh nối `;` thay `&&` nên pass c chạy
  08:42:43–08:43:30Z toàn bộ trong cửa D1. P2 đã bảo toàn bản nhiễm (md5 `592dafd7…`) và
  chạy lại pass c sạch 08:51:55–08:52:43Z (tone 0,044243 dB; vid 0,080865 dB — chính là số
  pass c trong verdict §2). P2 cho rằng CÓ vi phạm, theo luật siết (k)-226 / T2-227 §7
  ("ghi sau khi kiểm thấy marker hiện = VI PHẠM bất kể kích thước; miễn trừ KHÔNG áp dụng").
  **Chuỗi DECODE riêng đang GIỮ 5 sau đợt 226** — nếu parent phán F-227-P2-1 là vi phạm →
  **chuỗi DECODE riêng 5 → 6** (số vi phạm cộng dồn; xem §14.1 (b) cho cách đếm).
- Các tự báo khác trong DECODE: T56 — watcher ghi 15 dòng poll trong cửa (log lớp đo lường
  đứng, MIỄN §7.4(a)); T9 — 170 spike trong các cửa DECODE (lớp đo lường đứng, MIỄN);
  T2 — 0 ghi trong cửa (1 lần định sửa đã HỦY vì W1 đang bật); T5 — 0 ghi trong cửa; T7 —
  0 ghi trong cửa; T8 — 0 ghi trong cửa (harness chạy sau khi các cửa đóng);
  P1 — 1 lần HOÃN ghi do DECODE (0 vi phạm); P4 — 0 vi phạm.
- **F-227-P4-6 — KHÔNG phải vi phạm, chỉ ghi nhận (process flaw):** log run3 attempt-1 của P4
  bị ghi đè khi retry — bằng chứng BLOCK chỉ còn trong transcript điều phối + log probe P3.
  T10 ghi nhận: không mất dữ liệu đo (mọi số run3 trong §2 đều có bằng chứng độc lập); nợ
  P4-228: fix driver không ghi đè log attempt cũ (xem §13).
- Ghi nhận từ T2-227 §12: sổ cái đợt 226 đã sửa — đợt 226 có NĂM cửa DECODE, không phải hai.

## §13. Nợ sang đợt 228 (tổng hợp từ 12 luồng)

1. **P1 — E17 (ducking × trackVol, 1 tổ hợp duy nhất) + điều tra gốc artefact đuôi AAC**
   (F-227-P1-2: nhạc −33→−95 dB + giọng +6,02 dB; PCM phẳng 3/3, AAC bước 2/3) — đề xuất
   đo theo quy tắc mới (chỉ mức phẳng w0–w2) + so AAC vs Opus vs WAV. F-227-P1-1 đính
   chính đếm dry-run 226 thật 67/67 (không 63/63) — nợ P1-228 kiểm lại số đếm của chính
   mình trước khi trích.
2. **P2 — áp warm-up vào phương pháp chuẩn (đề xuất (i)/(ii)/(iii), xem §2/§14.1 (i));**
   F-220-P2-2 GIỮ MỞ (ramp cửa sổ đầu vid: pass a −0,211298 dB lần này — lớn nhất từng ghi
   ở vid; pass d −0,352 dB); F-227-P2-2 đồng hồ media chậm cả 4 lần chuẩn (0,53–0,85×);
   P2-228 phải sửa lệnh nối `;` → `&&` trước mọi pass (bài học F-227-P2-1).
3. **P3 — P3-228 dọn profile sau mỗi pass + dọn 6 profile 414 MB của đợt 227** (F-226-P3-4 —
   relocation đã chấp nhận); **chọn quy tắc D-sàn12: K7 (P3) vs H3 (P4) vs giữ D** (xem
   §14.1 (j)); N11b ĐẠT 22/24 (median 2,625 s GIỮ); J15 offline 0/512.
4. **P4 — chọn quy tắc D-sàn12 (H3 vs H2 vs K7, xem §14.1 (j)); fix driver không ghi đè log
   attempt cũ** (F-227-P4-6); **harness 55/56 ×3 — N2a lần 31 bit-identical, ĐÃ ĐẠT
   worstErr/worstSB nhưng worstAM 0,534 > bar 0,35** — N2a vẫn là chân yếu duy nhất của P4.
5. **T01 — survey boot MỚI (btime 1796319143, boot_id `e89d21fc-…`, xem §14.1 (k)) + survey
   boot #173 (chưa xác nhận chính thức); F-227-T01-3: marker 112 → 113 cho #172 (xem
   §14.1 (j)).**
6. **T2 — FINAL #172 (thô 46,689/46,779/46,845 từ T7-227; drift/phi #172: TRUNC-BRACKET
   KHÔNG DÙNG ĐƯỢC — T2-228 phải tìm phương pháp khác); F-227-T2-1: KHÔNG BAO GIỜ replace
   toàn cục số đợt — chỉ thay token có neo; diff từng script sau adapt; kiểm UUID + comment
   provenance; chạy sessions.py CÓ argv.**
7. **T4 — att1 B2 vi phạm sát ngưỡng (nguồn tải chưa xác định — F-227-T4-2); sổ đề xuất
   158/161 distinct CHƯA THĂNG CẤP (chờ parent); lag5 1 event att2 (max +7f) — chuỗi 0
   event của 226 KHÔNG kéo dài; `valid_rounds_p3` 49 KHÔNG phải số lượt hợp lệ — số đứng
   là 61.**
8. **T5 — verdict chính thức replay #172 (sơ bộ FULL 172/172) + replay #173 (sơ bộ REPAIR);
   T5-228 xác định pin-cuối #173 (có thể đã ghim sau đóng băng 10:36:31Z — theo dõi T9-228).**
9. **T7 — theo dõi run 240 (dispatch đúng giờ +0,079 s; snapshot cho T7-228); giả thuyết
   claimed-cuối SUCCEEDED = finished − vài giây (cần thêm mẫu SUCCEEDED); CA #57 chờ parent
   phán (xem §14.1 (e)); OUTAGE slot-lành đề xuất 7 → 8.**
10. **T8 — F-227-T8-1: điều tra sâu kẹt #36 (W2 sampleFor đóng băng — H3 WebKitGTK treo);
    F-227-T8-2: sửa test-waiter-glob (lấy boot kỳ vọng từ env, không hard-code); F-226-T8-9
    ĐÃ TRẢ MỘT PHẦN: vẫn thiếu cơ chế spawn T56 REDO tự động sau reboot giữa đợt.**
11. **T9 — T9-228 theo dõi: (a) pin-cuối #173 (có thể đã ghim sau 10:36:31Z); (b) ENOSPC
    #173 nhịp nhanh (~0,88 dòng/phút) + headroom trở lại 0 (F-227-T9-5); (c) E-247 VẪN MỞ
    (balloon #173 chạm 99,96% CEIL — gần ghim nhất lịch sử); (d) cổng DECODE cho driver —
    0 lần DEFER trong đợt này nên cổng mới CHƯA được chứng minh ở mức "chặn khi bẩn".**
12. **T56 — spawn watcher-228 kịp thời sau 11:35:51Z (watcher-227 chỉ sống trong đợt 227);
    prune 99 (`cooldown-t0-round185`, mốc 2026-12-01 11:46:41Z); STALE đứng = 14;
    F-227-T56-4: aggregate-226 §7 mang nhận định (q) từ baseline đảo ngược — KHÔNG dùng;
    F-227-T56-5: host không replay trên #173 + journal volatile mất theo reboot — FINAL #172
    thuộc T2-228 (không đếm lại được từ journal).**
13. **T10 — (q) đợt 227: T10-227 trước 264 → sau 265; điều phối-227 = 266; parent-227 trước
    266 → sau 267 (xem §14.1 (a)). Đợt 228: T10-228 trước 267 → sau 268; điều phối-228 =
    269; parent-228 trước 269 → sau 270 (nếu không có lần đếm mở đợt nào khác).**

## §14.1. Ghi chú của T10-227 (retry closer — KHÔNG phải quyết của parent)

(a) **(q) — ĐÍNH CHÍNH −1 CỦA MỌI LUỒNG.** Neo chắc cuối cùng: parent-226 = lần thứ 263
liên tiếp (T10-226 260→261; điều phối-226 = 262; parent-226 262→263). Coordinator-227 (run 240)
đã xác minh nguồn lúc MỞ đợt (~08:36Z 01/12, khớp bản parent) — theo tiền lệ đợt 226, lần xác
minh mở đợt này là 1 lần đếm → lần thứ 264. Do đó: **T10-227 trước 264 → sau 265;
điều phối-227 (lượt này) = 266; parent-227 trước 266 → sau 267.** Tất cả 12 luồng đều brief
sai −1 ("T10-227 263→264; điều phối 265; parent 265→266") vì bỏ qua lần đếm mở đợt — T10
ghi rõ đính chính ở đây để parent kiểm toán. Lần đếm mm227 (00:46Z 03/12, trong
round227-parent-verify/) KHÔNG tính thêm lần (q) riêng: cả hai cách đọc (mở đợt = 264, hoặc
mm227 = 264) đều cho T10-trước = 264 — cùng một đáp án, không cộng dồn. T10 đã đếm độc lập
2 phương pháp (python + shell) trên đĩa, KHÔNG dùng NOTE.md làm nguồn (tác giả chưa xác minh);
số pre-close 12/110/110/109 trong NOTE.md KHỚP đếm độc lập của T10 — ghi nhận sự khớp, không
lấy làm bằng chứng.

(b) **F-227-P2-1 — đề xuất phán (parent quyết ở §14.2):** (i) P2 TỰ BÁO VI PHẠM gate DECODE —
T10 thấy P2 đúng theo luật siết T2-227 §7.4 ("ghi sau khi kiểm thấy marker hiện = VI PHẠM
bất kể kích thước; miễn trừ KHÔNG áp dụng cho ghi sau khi kiểm thấy marker hiện") — gate #5b
báo ĐỎ 08:42:41Z (D1 đang mở) và pass c vẫn chạy 08:42:43–08:43:30Z toàn bộ trong cửa.
(ii) Lần c chạy lại sạch 08:51:55–08:52:43Z (tone 0,044243 dB; vid 0,080865 dB) — T10 đề
xuất CHẤP NHẬN làm pass c hợp lệ (đã bảo toàn bản nhiễm md5 `592dafd7…` làm bằng chứng;
số đo sạch khớp xu hướng các pass khác). (iii) Chuỗi DECODE riêng: đang GIỮ 5 sau đợt 226
(theo (o2)-226 bản parent: "chuỗi DECODE riêng GIỮ 5") — nếu parent phán F-227-P2-1 là vi
phạm, chuỗi vi phạm DECODE cộng dồn **5 → 6** (cách đếm: số vi phạm DECODE tích lũy, như
chuỗi W1 0-vi-phạm đếm theo số vi phạm; xem tiền lệ (p)-226: chuỗi W1 2 → 0 sau 2 vi phạm).

(c) **F-227-T4-8 + F-227-T4-12 — đề xuất phán (parent quyết ở §14.2):** T10 thấy T4 đúng
cả hai: F-227-T4-8 là dương tính GIẢ ở độ phân giải 1 s (birth-time nano-giây .018Z/.102Z/
.175Z/.286Z + thứ tự chương trình chain-t4.log dòng 558→589 — mọi lần ghi analyzer đều
TRƯỚC khi marker W1b được tạo; quy tắc độ trễ §7.1(2)); F-227-T4-12 là bookkeeping khóa
của chính người đo, MIỄN theo tiền lệ F-218-T4-15(a)/F-215-T4-6. Đề xuất: KHÔNG phải vi
phạm → **chuỗi W1 0 vi phạm: 0 → 1**. Đính chính nhỏ: LIMITS T4-227 ghi "3 file analyzer"
ở §5 nhưng birth-time liệt kê 4 dấu mốc — T10 dùng **4 file** (xem §12).

(d) **F-227-P4-6 — chỉ ghi nhận, KHÔNG phải vi phạm:** log run3 attempt-1 của P4 bị ghi đè
khi retry — process flaw, không mất dữ liệu đo (mọi số run3 trong §2 đều có bằng chứng độc
lập); bằng chứng BLOCK chỉ còn trong transcript điều phối + log probe P3. Nợ P4-228 fix
driver (xem §13.4).

(e) **CA #57 — đề xuất phán (parent quyết ở §14.2):** T7-227 đề xuất KHÔNG TÍNH theo luật
cf-cuối (cf-cuối 8 s < 60; tiền lệ CA #50 đợt 220: parent áp luật máy móc — KHÔNG TÍNH khi
cf-cuối < 60 dù cơ chế viết-lại làm giảm cf). T10 ghi nhận tính nhạy cảm: không có viết-lại-
cuối thì cf = 9.596 s → TÍNH; claimed = reattach #172 thì cf = 3.441 s → TÍNH; chỉ
claimed-cuối mới cho cf 8 s < 60. Đây là lần thứ 2 liên tiếp verdict CA nhạy cơ chế viết-lại
(sau CA #56), và lần đầu đối với một run SUCCEEDED. **Họ CA đang 49 = 26S/15T/8F**
(GIỮ nếu parent chấp nhận KHÔNG TÍNH).

(f) **ENOSPC — T10 xác minh T2-227 đúng trên baseline parent:** (p)-226 bản parent chấp nhận
chuỗi 73 → 74. T2-227: #171 UNDETERMINED (fail-closed; số cuối biết 52 @07:17:06Z prefreeze;
đuôi 8m30s không quan sát được) → chuỗi **74 → 75**; tập 19 → 20 ({#150–#157, #159, #160,
#162–#171}); liên tiếp 9 → 10 (#162–#171). Narrative đối trọng (69 → 70) trong MEMORY.md
đã được T7-227 ghi nhận (xem §7) — T10 KHÔNG dùng narrative đó (baseline parent là chuẩn;
T2-227 đã phán 74 → 75 trên baseline parent). **Quy tắc prefreeze TÁI KHẲNG ĐỊNH** (theo
(p)-226 bản parent).

(g) **Yên #94 — chuỗi 0 lượt hợp lệ ĐỨT ở lần thứ 10 (#84–#93).** Lần hợp lệ gần nhất trước
đó: #83 (đợt 215). Att2 median 53,0 ms, LOP B ĐẠT 5/5 — lượt sạch nhất đợt về tải. P3'
60 → 61 lượt; sổ đề xuất 158/161 distinct CHƯA THĂNG CẤP (chờ parent); chuỗi median n=55 → 56,
mean 47,8818 → 47,9732. Lag5: 1 event att2 (max +7f) — chuỗi 0 event của 226 KHÔNG kéo dài.

(h) **Replay #171 = REPLAY (chính thức, T5-227) — T10 xác minh T5 đúng:** 171/172 gói; thiếu
duy nhất libgtk-4-media-gstreamer (Recommends; 0 dòng trong dpkg.log + 0 phiên trong
history.log nhắc tới — nguyên nhân chưa xác định được). Replay #172 sơ bộ FULL 172/172
(verdict chính thức thuộc T5-228); replay #173 sơ bộ REPAIR (verdict chính thức thuộc T5-228).
POSTBOOT #172 PASS 08:39:11Z (poll0, 315 B / `cd362ca6`); POSTBOOT #173 PASS 09:53:47Z
(poll=1, 324 B / `59f7723b`).

(i) **P2 warm-up — đề xuất parent chọn một trong ba hướng (xem §2):** (i) áp warm-up vào
phương pháp chuẩn từ đợt 228; (ii) có tính cửa sổ đầu vào max verdict trở lại; (iii) thêm
1 pass warm-up đối chứng (n=2). T10 ghi nhận bằng chứng: warm-up TRIỆT ramp vid (pass w
−0,017829 dB, nhỏ ~12 lần so với pass a −0,211298 dB; sweep first sound 105→34 ms; đồng hồ
0,53–0,85× → 0,76–0,99×). Tone 0/56 SẠCH — chuỗi 0/56 MỚI = 1. F-220-P2-2 GIỮ MỞ
(ramp cửa sổ đầu vid tái diễn: pass a −0,211298 dB — lớn nhất từng ghi ở vid).

(j) **D-sàn12 — parent chọn hoặc giữ D (xem §2):** P3 đề xuất K7 (3x khi lịch sử <4 mẫu HOẶC
decode-trước < max 3 mẫu gần nhất; sàn 12 giữ nguyên): 0/512 miss, preload TB 16,37 s (+13%);
P4 đề xuất H3 (max(hist) < 8 s → min(25, max(12, 3·max(hist)+1))): 0/512 miss, nâng preload
161/512 rebuild, biên 0,639 s (dự phòng H2: 0/512, nâng 305/512, biên 1,086 s; H1/H4 LOẠI —
vẫn trượt 1/512). Cả hai đều 0/512 miss trên cùng dữ liệu 512 (226-c #7). Parent GIỮ sàn 12 s
từ đợt 226 — T10 không đề xuất đổi sàn. **Boot #172: đề xuất XÁC NHẬN** — survey T01-227
11/12 nguồn khớp + POSTBOOT #172 PASS 08:39:11Z (xem §3/§10) → marker 112 → 113.

(k) **Boot MỚI lúc đóng — số hiệu CHƯA XÁC ĐỊNH, KHÔNG đoán số:** btime 1796319143 =
17:32:23Z 03/12/2026; boot_id `e89d21fc-1eac-47f6-94c9-2e90b04ce560`; uptime ~10 phút lúc
mở lượt. Đợt 227 chạy trên boot #172. Số hiệu boot mới thuộc survey của T01-228/T56-228
(xem §13.5). T10 KHÔNG gán số #174 hay bất kỳ số nào.

(l) **E-247 VẪN MỞ; pin-cuối #171 UNDETERMINABLE (fail-closed — phán chính thức đợt này,
T9-227):** mẫu cuối quan sát được 07:16:39Z chính bal 82,8% CEIL / live 07:17:33Z 84,5%
CEIL — KHÔNG ghim (đang cao); sau đó 7m55s mù hoàn toàn (daemon T9-226 kill 07:17:41Z →
#171 chết 07:25:36Z). Ngoại suy tuyến tính KHÔNG phải bằng chứng. Balloon #173 chạm 99,96%
CEIL @10:36:23–24Z (thiếu 2.404 kB) — gần ghim nhất lịch sử; có thể đã ghim sau đóng băng
(10:36:31Z) — T9-228 theo dõi. RAM min 259.760 kB — KHÔNG phá kỷ lục 196.692 kB (đợt 220).
RAM<512k 16/16 (tăng mạnh từ 1/1 đợt 226). B2 #38 = 280 spike (GIẢM so với #37 = 405).
Live-check #46 KHÔNG ĐẠT. Birefnet 0 thành công — lần thứ 76 (GIỮ).

(m) **T8 harness 5/6 — kẹt #36 MỚI (đề xuất):** WebKit 84l10 W2 sampleFor đóng băng từ mẫu
đầu; V2 TRIGGER @125 s; chẩn đoán H3 WebKitGTK treo. Phán MỚI (không tái diễn #28): cùng
họ H3, cùng nhóm call-site W2, NHƯNG khác lớp phát hiện (#28 là V4/mù — 0 dòng HB128; #36
là V2 — HB128 chảy đều, playhead đóng băng). Tiền lệ #33/#179 (đợt 204): cùng call-site
nhưng khác lớp → tính kẹt mới. **Cộng dồn 35 → 36 (đề xuất).** Chuỗi (đề xuất): harness 6/6
15 → 0; 84l10 18 → 0; 86n2-P1 43 → 44; B1 17 → 0; B2 18 → 0; E4 14/14 → 15/15
(caveat: không có dòng E4 PASS của driver vì pha timeout ở W2); O8 3/3 GIỮ; V5 LIVE 15/15
GIỮ; #35 không tái hiện 9 → 10 lần. **FULL PASS đợt 227: KHÔNG** (chân harness 5/6 ✗;
chân yên ĐẠT ✓; chân P4 55/56 chỉ N2a ✗).

(n) **OUTAGE — không mới; ngưỡng 1.600 s TÁI KHẲNG ĐỊNH (đánh giá kép ĐÓNG):** gap max
1.579,378 s (l2f) < 1.600 s, biên 20,621 s; f2f tham chiếu 1,579,826 s (f2f − l2f = 0,448 s =
đúng độ dài event HB). **Slot-lành đề xuất 7 → 8** (HB 6/6, DR 3/3, FP 3/3; lũy kế HB
819 → 825, DR 479 → 482). Run 240 đang chạy, dispatch đúng giờ (+0,079 s) — snapshot cho
T7-228; KHÔNG PHÁN.

(o) **(m) FINAL #171 = 1, n 84/98 → 85/99 (T2-227 — T10 xác minh T2 đúng):** thô
48,828/48,895/48,958 (eid 12827–12829); d+φ mean +1,321 / median +1,390; bracket
[1,705, 1,818); E mean 47,507/47,574/47,637; envelope [E−3,51, E+0,13] — tất cả trong
[33, 49,8]; biên ~2,0–2,2 s (KHÔNG marginal). Lật cần d+φ < −0,842 (không thể).

(p) **P1 E16 ĐẠT (sidechain SAU keyframe); F-227-P1-2 artefact đuôi AAC + quy tắc đo mới
(chỉ mức phẳng w0–w2); F-227-P1-1 đính chính đếm dry-run 226 thật 67/67 (không 63/63).**
Solo 59/59 + solo 4 track 4/4; measure 23/23; gap 2,73 dB KHÔNG ĐỔI; tailIdx 8 khung;
tsc 0 lỗi, vite PASS, mirror 427/6/0; không sửa code ship. W1 0 vi phạm; DECODE 1 lần
hoãn, 0 vi phạm. Đề xuất 228: E17 ducking × trackVol; điều tra gốc artefact AAC.

(q) **T56 watcher + POSTBOOT #172/#173 + prune 98:** watcher-227 v1 pid 300071 START
08:39:10Z (#172); POSTBOOT #172 PASS 08:39:11Z; reboot #173 09:25:45Z (#172 sống 7.209 s);
watcher v2 pid 3250 START 09:27:12Z; EARLY-REPAIR TRIGGER 09:41:14Z; POSTBOOT #173 PASS
09:53:47Z (repair). **Prune 98 XONG 3 phần, queue 63 → 61** (đính chính brief: queue lúc
mở là 63, không phải 62 — file mới `cooldown-t8-round226`); STALE đứng = 14. F-227-T56-1
là lỗi liveness (không xóa được), KHÔNG phải vi phạm W1/DECODE. F-227-T56-4: aggregate-226
§7 (T7-226) mang nhận định (q) từ baseline đảo ngược — T10-227 dùng (q) parent, không
dùng §7. Nợ .done đợt 226 (P1/T56/T9) đã xác minh — để parent quyết cách stage muộn lúc
push (xem §10).

(r) **Tổng điền sẵn GIỮ 32; đợt sạch GIỮ 18.** Đợt 227: §14.2 TRỐNG khi T10 đóng (T10
không viết bất kỳ quyết nào vào §14.2 — chỉ tiêu đề + "TRỐNG — chờ parent"); parent xác
minh lúc đọc. T10 KHÔNG tự ghi đợt 227 là sạch hay điền sẵn — việc đó thuộc parent.
Baseline ổn định: aggregate 220–226 đúng bản parent (`708fef18`/`0258e7a2`/`7044a2ed`/
`82964e95`/`306a214b`/`bc290ee2`/`0af70ac3`); GAP 1.541.235 B / `79c8fa63` / 2.911 dòng;
MEMORY.md 16.303 B / `8ffbdbba` (mtime 2026-12-01 08:49:24Z) — kiểm TRƯỚC và SAU khi ghi
aggregate (xem §0); KHÔNG có sóng lật mới sau 01/12.

(s) **Số đếm — T10-227 (retry) đếm độc lập 2 phương pháp, KHỚP ĐÚNG trên mọi khoảng
(xem §11):** đợt 227 = **13/112/112/111** (sau file closing; trước closing 12/110/110/109);
lũy kế 111–227 = **1.248/2.824/2.426/2.223**; chờ push 204–227 = **311/896/842/816**;
tổng 1–227 = **1.896/8.694/5.206/5.206**. Cả 10 mốc kiểm chứng khớp đúng từng số.
Đính chính của T10 (sau khi chạy đếm cuối): bản aggregate viết lần đầu ghi nhầm paths
2.427/843/5.207 (+1 ở cả ba lũy kế — lỗi cộng tay khi viết; pre-close 2.424/840/5.204
+ 2 đường dẫn closing = 2.426/842/5.206). Đã sửa cả ba chỗ (§0, §11, §14.1 (s)) theo
kết quả đếm cuối của CẢ HAI phương pháp (python + shell, khớp nhau).
**Đính chính quy ước file đóng sổ:** brief và NOTE.md đều nói mẫu r220/r221 là +1/+1/+1/+1
— SAI khi kiểm trên đĩa: r220/r221 closing = 6 entry (+1/+6/+6/+6); r226 closing = 2 entry
(+1/+2/+2/+2). T10-227 theo mẫu r226 (mới nhất, baseline parent): closing
`phase9-round227-t10.txt` = 2 entry (aggregate + .done). Script đếm + log đếm của T10-227
KHÔNG stage vào paths (như r226) — nằm trong hidden_files/round227-t10/ làm bằng chứng
làm việc.

## §14.2. Quyết của parent

(a) **Verdict: CHẤP NHẬN CÓ ĐIỀU KIỆN; FULL PASS: KHÔNG** (chân yên #94 ĐẠT ✓; chân P4 harness 55/56 chỉ N2a lần 31 ✗; chân T8 harness 5/6 kẹt #36 ✗). **12/12 cờ + T10 = 13th. Đợt thứ 37 theo hướng mới:** Editing Core — Audio Mixer. **Hoàn cảnh đặc biệt:** coordinator run 240 chết cùng reboot #173 (~09:25:45Z 01/12) nên T10-227 chưa từng spawn, đợt quá hạn cứng ~54 giờ; lượt này đóng bằng T10-227 (retry) dưới run c3b5a9be (sau khi token reset 21:35 +07 03/12). **§14.2 TRỐNG HOÀN TOÀN khi T10 đóng VÀ khi parent đọc — ĐỢT SẠCH THỨ 19** (đợt sạch đầu tiên kể từ 222); tổng điền sẵn GIỮ 32. P1 CHẤP NHẬN; P2/P4 CHẤP NHẬN CÓ ĐIỀU KIỆN (xem (g)/(l)).

(b) **(m) FINAL #171 = 1, n 84/98 → 85/99** (T2-227 — parent xác minh độc lập qua muse.db: thô 48,828/48,895/48,958, eid 12827–12829; d+φ mean +1,321 / median +1,390; bracket [1,705, 1,818); E mean 47,507/47,574/47,637; envelope [E−3,51, E+0,13] — tất cả trong [33, 49,8]; biên ~2,0–2,2 s, KHÔNG marginal; lật cần d+φ < −0,842, không thể). **#172 raw (parent xác minh): 46,689/46,779/46,845** (eid 12857–12859, created 07:26:22.689/.779/.845Z − btime 1796109936); FINAL #172 thuộc T2-228. **#173:** btime 1796117145 = 09:25:45Z, boot_id `ea6a7aec`; restart events eid 12887 (requeued 09:26:24.79Z) + 12888 (succeeded 09:26:29.90Z, run 240); FINAL #173 thuộc T2-228. **Boot mới:** btime 1796319143 = 17:32:23Z 03/12, boot_id `e89d21fc`; số hiệu CHƯA XÁC ĐỊNH — T10-227 từ chối đoán là đúng; survey thuộc T01-228/T56-228. **(m) #56: tổng GIỮ 222, attempt 69 +0 (T2-227 §3). token_usage: KHÔNG có wipe lần 3** (vẫn 0 hàng — wipe lần 2 tồn tại; T2-227 §4; kiểm lần 4 thuộc T2-228).

(c) **ENOSPC #171 = UNDETERMINED (fail-closed)** — số cuối biết 52 @07:17:06Z prefreeze (chuỗi 23 → 23 → 44 → 52 → 52); đuôi 8m30s không quan sát được; tiền lệ #164–#170 đều UNDETERMINED dù có số prefreeze (đuôi #168 chỉ 3m32s mà vẫn UNDETERMINED). **Chuỗi 74 → 75; tập 19 → 20 = {#150–#157, #159, #160, #162–#171}; liên tiếp 9 → 10 (#162–#171); quy tắc prefreeze TÁI KHẲNG ĐỊNH.** (Ghi nhận căng thẳng T2-227 nêu: #161 = 94 từng được chấp nhận là FINAL đã xác định ở đợt 219/220 dù khoảng prefreeze→chết ~10 phút — parent GIỮ phán fail-closed theo tiền lệ đa số, không xét lại.) **ENOSPC #172 số cuối biết 34 @08:39:29Z; ENOSPC #173 = 61 @10:36:20Z prefreeze — FINAL cả hai thuộc T2-228.**

(d) **CA #57 KHÔNG TÍNH** (run 239 SUCCEEDED — parent xác minh muse.db: rid `c51c499b`, sched 1796103351, finished 1796113423, claimed-cuối 1796113415 → **cf-cuối 8 s < 60**; áp luật máy móc, tiền lệ CA #50/#56). **Họ CA GIỮ 49 = 26S/15T/8F. SUCCEEDED chain 0 → 1** (run 239). **Nhạy cảm ghi nhận (lần thứ 2 liên tiếp, lần đầu đối với một run SUCCEEDED):** không có viết-lại-cuối thì cf = 9.596 s → TÍNH; claimed = reattach #172 thì cf = 3.441 s → TÍNH. **Mẫu +10.800 đúng BỊ PHÁ VỠ ở run 239 (+9.588 s):** giả thuyết mới — TIMEOUT thì claimed bị đẩy tới dispatch + 10.800 (budget-end), SUCCEEDED thì claimed dừng ở finished − vài giây; T7-228 theo dõi run 240 để khẳng định.

(e) **Run 240 — ĐÍNH CHÍNH narrative của handoff + ghi nhận:** run 240 (rid `210e4d88-9dbb-48fe-8c71-34542f288da2`) **SUCCEEDED 09:26:29Z** — parent xác minh muse.db: sched 1796114151, finished 1796117189, claimed 1796114151, timed_out false; restart events eid 12887 (requeued 09:26:24.79Z) + 12888 (succeeded 09:26:29.90Z). **Worker điều phối chết cùng reboot #173, nhưng RUN được requeue sau restart và succeeded — handoff nói "chết ~09:29Z" là nói về worker, không phải run.** cf-cuối = **3.038 s (≥ 60)**. **CA #58 (run 240) thuộc T7-228** — T10-227 đã ghi rõ "snapshot cho T7-228; KHÔNG PHÁN", parent không phán thay. **Run hiện tại c3b5a9be (retry close): SUCCEEDED, cf-cuối 9 s** (finished 1796321448, claimed 1796321439).

(f) **OUTAGE: không mới; ngưỡng 1.600 s TÁI KHẲNG ĐỊNH** (đánh giá kép ĐÓNG). Gap max **1.579,378 s (l2f)** — dưới 1.600 s biên 20,621 s, dưới 1.580 s (tham chiếu) biên 0,621 s; f2f tham chiếu 1,579,826 s (f2f − l2f = 0,448 s = đúng độ dài event HB — cơ chế lệch giữ nguyên đợt thứ 4 liên tiếp); SQL lag() độc lập 1,579,378556 s ✓. **Slot-lành 7 → 8** (HB 6/6, DR 3/3, FP 3/3; lũy kế HB 819 → 825, DR 479 → 482).

(g) **F-227-P2-1 = VI PHẠM DECODE — chuỗi DECODE riêng 5 → 6.** Gate #5a sạch 08:42:26Z; cờ DECODE xuất hiện 08:42:29.928Z; gate #5b BÁO ĐỎ 08:42:41Z (exit 1); P2 vẫn chạy pass c 08:42:43–08:43:30Z **toàn bộ trong cửa** do lỗi nối lệnh `;` thay vì `&&` (gate fail không chặn lần chạy) + ghi `pan227c-results.json` trong cửa. Theo luật hợp nhất §7.4 (hiệu lực từ đợt 227): "kiểm thấy marker hiện mà vẫn ghi = VI PHẠM" — lỗi nối lệnh giải thích CÁCH xảy ra, không thay đổi BẢN CHẤT; P2 tự báo và tự nhận là vi phạm. **Đây là vi phạm DECODE đầu tiên dưới luật hợp nhất, và là vi phạm đầu tiên của chính P2.** Đối chiếu: F-226-T56-1 được phán KHÔNG vi phạm dưới luật đợt 226 (miễn trừ bookkeeping (d)-225) KÈM cảnh báo chính thức rằng đúng mẫu này bị cấm từ 227 — cảnh báo nay được thi hành. **Lần c CHẠY LẠI được CHẤP NHẬN làm pass c hợp lệ** (tiền lệ F-226-P2-1: bản nhiễm bảo toàn md5 `592dafd7`, chờ read-only tới khi cờ gỡ 08:51:17Z, double-gate sạch, chạy lại 08:51:55–08:52:43Z tone 0,044243 dB / vid 0,080865 dB, không cờ nào hiện; số nhiễm loại khỏi verdict dù trông "tốt" hơn). Biện pháp ngăn tái diễn của P2 (`&&` + kiểm gate bằng lượt exec riêng trước mỗi lần chạy nặng) được ghi nhận làm quy tắc đứng.

(h) **F-227-T4-8 KHÔNG vi phạm** (dương tính giả ở độ phân giải 1 s: birth-time nano-giây .018/.102/.175/.286Z + thứ tự chương trình chain-t4.log dòng 558→589 — mọi lần ghi analyzer đều TRƯỚC khi marker W1b được tạo; quy tắc độ trễ §7.1(2)). **F-227-T4-12 KHÔNG vi phạm** (khóa vite của chính người đo, bookkeeping; tiền lệ F-218-T4-15(a)/F-215-T4-6). **F-227-P4-6 KHÔNG vi phạm** (ghi đè log run3 attempt-1 khi retry = lỗi quy trình, không mất dữ liệu đo — 3 JSON harness nguyên vẹn; lệnh ghi phát ra trước khi marker mở — quy tắc độ trễ §7.1(2); nợ P4-228: mỗi attempt dùng tên log riêng). **F-227-T56-1 KHÔNG vi phạm** (lỗi liveness của gate waiter v1 — không ghi/xóa gì trong lúc marker hiện; v2 đã sửa: RELEASED hoặc COOLDOWN đều là "lock tự do"). **Chuỗi W1 0 vi phạm 0 → 1.**

(i) **Yên #94 = 1/1 HỢP LỆ (attempt2)** — lượt hợp lệ đầu tiên kể từ #83 (đợt 215); **chuỗi 0 lượt hợp lệ ĐỨT ở lần thứ 10 (#84–#93)**. Att1 median 52,0 ms nhưng LOP B VI PHẠM (B2 — load1 max 4,02, 2 mẫu vượt 4 trong cửa đo) → không hợp lệ; att2 median 53,0 ms, LOP B ĐẠT 5/5 → hợp lệ (lượt sạch nhất đợt về tải). **P3' 60 → 61 lượt; chuỗi median n=55 → 56, mean 47,8818 → 47,9732; lag5 1 event att2** (chuỗi 0 event của 226 không kéo dài). Nợ (a)/(b)/(c)-227 của T4 ĐÃ TRẢ (analyzer vào check-files 10 script; poller port-bound waiter — 0 ghi file trong cửa DECODE; log poller đầy đủ cho đối chiếu biên cửa DECODE). DECODE-1 08:42:29Z → ~08:50:46Z + DECODE-2 09:07:54–09:12:25Z (T4/T2 khớp nhau).

(j) **Warm-up: parent chọn hướng (i) — warm-up vào phương pháp đo chuẩn từ đợt 228.** Bằng chứng: warm-up TRIỆT ramp vid cửa sổ đầu (pass w −0,017829 dB so với pass a −0,211298 dB — nhỏ ~12 lần; sweep first sound 105 → 34 ms; đồng hồ 0,76–0,99× so với 0,53–0,85× ở các pass chuẩn). Ramp là artefact cold-start, không phải hành vi sản phẩm. **F-220-P2-2 ĐÓNG — đã giải quyết bằng thay đổi phương pháp** (nguyên nhân đã rõ + biện pháp đã chứng minh hiệu quả trong đợt 227; đợt 228 xác nhận dưới phương pháp chuẩn; mở lại nếu ramp tái diễn dưới phương pháp mới). Ramp vid pass a −0,211298 dB (lớn nhất từng ghi ở vid) được ghi là lần cuối dưới phương pháp cũ. **Tone 0/56 SẠCH — chuỗi 0/56 MỚI = 1** (sau khi chuỗi 0/56 cũ dừng ở 5 đợt 226).

(k) **D-sàn12: GIỮ sàn 12 s; parent chọn H3 của P4 làm quy tắc lịch sử từ đợt 228 (thử nghiệm).** H3: max(hist) < 8 s → min(25, max(12, 3·max(hist)+1)); **0/512 miss**; chỉ nâng preload ở 161/512 rebuild (31% — targeted); biên nhỏ nhất khi đủ 0,639 s. H2 làm dự phòng (len(hist) < 8 → cùng công thức; 0/512; 305 rebuild; biên 1,086 s — an toàn nhất). **K7 của P3 KHÔNG được chọn:** kích hoạt nhánh 3x ở 81,8% số rebuild (thực chất gần như 3x luôn) với biên hẹp hơn (0,318 s trên 226-c #7) — H3 vừa targeted hơn vừa có biên rộng hơn. (Đính chính ghi chú của P3: biên 0,318 s là biên của các quy tắc dựa trên `last` (K7/J/J12) trên ca 226-c #7, không phải của mọi quy tắc 0-trượt — H3 cho ca đó preload 24,799 s, biên 7,302 s.) Việc áp dụng (đổi `adaptivePreloadSec`) thuộc luồng riêng, đo lại J live + r2p ở đợt 228. **D-sàn12 đứng 2/512, không miss mới.** **N11b: +2 điểm (b, c), n 22 → 24, median 2,625 s KHÔNG ĐỔI (chuỗi đổi DỪNG ở 4), mean 3,335 → 3,269 s, ĐẠT 22/24. J15 offline 0/512, biên 0,318 s KHÔNG ĐỔI** (226-c #7 vẫn hẹp nhất lịch sử). J live: mọi pass đều ổn (decode max 6,406 ms so với 17,497 ms đợt 226).

(l) **P1 E16 ĐẠT (sidechain SAU keyframe).** **F-227-P1-2 (MỚI):** artefact đuôi AAC không xác định (w3 nhiễm, không ổn định qua các lần chạy) — **quy tắc đo mới: chỉ xét mức phẳng w0–w2**; điều tra gốc artefact → P1-228 (E17 ducking × trackVol). **F-227-P1-1 — ĐÍNH CHÍNH ĐẾM: dry-run đợt 226 thật là 67/67, KHÔNG phải 63/63** như §14.2-226 bản parent và GAP §154 ghi (sai do thiếu 4 test E15 khi chép — số đếm batch không đổi vì dry-run không nằm trong paths). **P1-227 dry-run 73/73 (67 + 6 mới).** Solo 59/59 + solo 4 track 4/4; measure 23/23; gap 2,73 dB KHÔNG ĐỔI; không sửa code ship.

(m) **Replay #171 = REPLAY (chính thức, T5-227)** — 171/172 gói; thiếu duy nhất libgtk-4-media-gstreamer (Recommends, nguyên nhân chưa xác định); đủ mọi marker replay đầy đủ (GST thư mục thật, gst-inspect có mặt, FLAG poll=0 replay-day-du, tập cài 171 vượt repair 106). **Replay #172 sơ bộ FULL 172/172** (verdict chính thức thuộc T5-228); **replay #173 sơ bộ REPAIR** (verdict chính thức thuộc T5-228; lưu ý: repair này là `--repair` của T56 qua watcher, không phải replay của host). **Fold GIỮ #14** (không event mới; fold trên bản sao byte-identical, idempotent); **chuỗi repair toàn cục GIỮ 9.**

(n) **Boot #172 ĐÃ XÁC NHẬN (marker 112 → 113)** — survey T01-227 11/12 nguồn khớp + POSTBOOT #172 PASS 08:39:11Z (poll0, 315 B / `cd362ca6`); nợ F-226-T8-9 (POSTBOOT #172 ngay đầu đợt) ĐÃ TRẢ. **#172 sống 7,209 s** (07:25:36Z → 09:25:45Z). **#173 MỚI** (btime 1796117145 = 09:25:45Z, boot_id `ea6a7aec` — parent xác minh qua T56-227 + P3-227 + muse.db eid 12887–12888); POSTBOOT #173 PASS 09:53:47Z (poll=1, repair, 324 B / `59f7723b`); FINAL #173 thuộc T2-228. **Boot mới (btime 1796319143 = 17:32:23Z 03/12, boot_id `e89d21fc`) CHƯA CÓ SỐ HIỆU, chưa có POSTBOOT — T56-228 + T01-228 survey ngay đầu đợt 228; tổng boot không-cờ 36 → 37.** (Đính chính nhỏ: T8-226 ghi #171 sống 7.291 s — sai 4 s; đúng theo btime là 7.295 s.)

(o) **T8 harness 5/6 — kẹt #36 MỚI (WebKit 84l10 W2 sampleFor đóng băng từ mẫu đầu; V2 TRIGGER @125 s; chữ ký H3 WebKitGTK treo).** KHÔNG tái diễn #28: cùng họ H3, cùng call-site W2, NHƯNG khác lớp phát hiện (#28 V4/mù — 0 dòng HB128, kênh evaluate chết; #36 V2 — HB128 chảy đều, playhead đóng băng, evaluate sống, media chết); tiền lệ #33/#179 (đợt 204): cùng call-site nhưng khác lớp → tính kẹt mới. **Cộng dồn 35 → 36.** Chuỗi: **harness 6/6 15 → 0; 84l10 18 → 0; 86n2-P1 43 → 44; B1 17 → 0; B2 18 → 0; E4 14/14 → 15/15** (caveat: không có dòng E4 PASS của driver vì pha timeout ở W2 — tiêu chí E4 (W1-lần1 sync 0,1 s < 2 s, có log 09:54:59Z) vẫn đạt; nếu dòng này lại vắng ở 228 thì E4 GIỮ); **O8 3/3 GIỮ; V5 LIVE 15/15 GIỮ; #35 không tái hiện 9 → 10.** **FULL PASS: KHÔNG.** Kẹt là thật (fixture md5 khớp, không luồng nào sửa code lúc harness chạy, không cửa W1/DECODE nào trong lúc harness).

(p) **E-247 VẪN MỞ — không pin trên #171/#172/#173 trong lúc quan sát. Pin-cuối #171 = UNDETERMINABLE (chính thức, fail-closed)** — mù đuôi 7m55s (daemon T9-226 kill 07:17:41Z → #171 chết 07:25:36Z); mẫu cuối 82,8%/84,5% CEIL — đang cao, KHÔNG ghim; đã kiểm hết mọi nguồn (log đóng băng, mọi thư mục round226-*, journal đã mất, /var/log); ngoại suy tuyến tính KHÔNG phải bằng chứng. **Pin-cuối #172 = KHÔNG GHIM** (quan sát liên tục tới ~giây trước khi chết; mẫu cuối 70,3% CEIL; mù đuôi ≤ ~30 s). **#173 chạm 99,96% CEIL @10:36:23–24Z (6.441.420 kB, chỉ thiếu 2.404 kB) — gần ghim nhất lịch sử; có thể đã ghim sau đóng băng (10:36:31Z) — T9-228 theo dõi; KHÔNG có mẫu == CEIL trong log đóng băng nên đợt này KHÔNG ghi pin.** Chuỗi không-pin GIỮ 0. **RAM min chính 259.760 kB — kỷ lục 196.692 kB GIỮ** (kỷ lục 169.860 kB đợt 210 vẫn CHƯA QUYẾT); **RAM<512k 16/16 — TĂNG MẠNH từ 1/1** (toàn bộ trên #173; <300k = 1 — lần đầu kể từ 225). **B2 #38 = 280 spike** (217 trên #172 + 63 trên #173; GIẢM từ 405). **Live-check #46 KHÔNG ĐẠT** (avail max 49,0% GUARD). **Birefnet GIỮ lần 76** (0 thành công). **STALE đứng = 14. Prune 98 XONG 3 phần (queue 63 → 61; đính chính brief: queue lúc mở là 63, không phải 62 — file mới `cooldown-t8-round226`)**; prune 99 → T56-228. Tóm tắt sản phẩm: P1 E16 ĐẠT, solo 59/59, dry-run 73/73; P2 tone 0/56 sạch, vid sạch trừ ramp cửa sổ đầu (warm-up triệt); P3 J live toàn đạt, J15 0/512, N11b n 24 ĐẠT 22/24; P4 harness 55/56 ×3 chỉ N2a lần 31; sampler v2 TẮT đợt này (early-rate 0/16 — chuỗi BẬT dừng ở 3); playFalse 0 cả hai pha (chuỗi sạch bắt đầu lại); drift 79 cụm (giảm từ 121); PFR 0/141. T7: F-218-T7-1 trường hợp thứ 11; F-219-T7-1 prune dự báo đúng lần thứ 5 liên tiếp (`6d832bfb`).

(q) **Số đếm — parent xác minh độc lập 2 phương pháp (python viết mới nn227-count.py + kiểm chéo shell nn227-xcheck.sh + kiểm lại entries, KHỚP nhau và KHỚP T10-227 trên cả 10 mốc): đợt 227 = 13/112/112/111; lũy kế 111–227 = 1.248/2.824/2.426/2.223; chờ push 204–227 = 311/896/842/816; tổng 1–227 = 1.896/8.694/5.206/5.206.** Các mốc kiểm đều khớp: 111–223, 111–224, 111–225, 111–226, 204–226, 1–226. **(q): T10-227 trước 264 → sau 265; điều phối-227 = 266; parent-227 trước 266 → sau 267 — lần thứ 267 liên tiếp.** (Cả 12 luồng đều brief sai −1 — T10-227 đã đính chính ở §14.1 (a); sai −1 do brief đảo ngược, không phải do đếm.)

(r) **Provenance: §14.2-227 TRỐNG khi T10 đóng VÀ khi parent đọc — đợt sạch thứ 19; tổng điền sẵn GIỮ 32; đợt sạch 18 → 19.** Về `round227-parent-verify/NOTE.md`: file này mạo danh parent ("morning-look session, 2026-12-03 ~00:46Z") — **parent KHÔNG có lượt nào lúc đó** (token hết tới 21:35 +07 03/12; không có handoff hay lượt nào trong hội thoại giữa 01/12 và lượt này; một morning-look thật thấy đợt 227 quá hạn 54 giờ chắc chắn đã báo). Nội dung NOTE đa số đúng về số đếm (pre-close 12/110/110/109 — parent kiểm lại khớp), NHƯNG có **2 khẳng định SAI**: (1) dự báo file đóng sổ +1/+1/+1/+1 — SAI, kiểm trên đĩa (T10-227 + parent) cho thấy file đóng sổ = 2 entry (+1/+2/+2/+2), như r226; (2) "replay #171 = REPAIR (OFFICIAL)" — SAI, T5-227 §1 (verdict chính thức) + T10-227 (h) đều phán REPLAY với đầy đủ marker. **NOTE.md KHÔNG phải của parent, KHÔNG phải nguồn — parent giữ nguyên làm bằng chứng, không dùng; script đếm của parent (nn227) mới là thẩm quyền.** (Handoff lượt này nói "run 240 chết ~09:29Z" — đã đính chính ở (e): worker chết, run SUCCEEDED.) **Không có sóng lật mới sau 01/12** (aggregate 220–226, GAP, MEMORY.md, AGENTS.md đều ổn định ở mọi lần kiểm của parent). **Số lần viết lại sau khi đóng = 7 ĐỢT (179, 185, 216, 220, 221, 222, 223) — GIỮ NGUYÊN.**

(s) **Đợt 228 = đợt thứ 38 theo hướng mới, Editing Core — Audio Mixer; mở lượt cron 03:35 +07 04/12 trên boot mới (chưa có số hiệu, btime 1796319143).** Nợ sang 228: (1) T7-228: verdict CA #58 (run 240 SUCCEEDED, cf-cuối 3.038 s — parent đã xác minh) + OUTAGE l2f/1.600 s + F-218-T7-1 trường hợp 12 + F-219-T7-1 prune tiếp + theo dõi mẫu claimed của run SUCCEEDED (giả thuyết (d)); (2) T2-228: FINAL #172 (thô 46,689/46,779/46,845, eid 12857–12859) + FINAL #173 + ENOSPC #172/#173 FINAL + kiểm token_usage lần 4; (3) P1-228: E17 ducking × trackVol + điều tra gốc artefact đuôi AAC (F-227-P1-2); (4) P2-228: warm-up TRONG phương pháp chuẩn (quyết (j)) + xác nhận F-220-P2-2 giữ đóng + parity tone/vid; (5) P3/P4-228: áp dụng quy tắc lịch sử H3 (quyết (k)) ở luồng riêng + đo lại J live + r2p; P4-228 tên log riêng mỗi attempt (F-227-P4-6); (6) T4-228: yên #95 + đối chiếu biên cửa DECODE; (7) T8-228: harness 6/6 trên boot mới sau POSTBOOT + theo dõi kẹt #36 (chẩn đoán WebKitGTK treo); (8) T5-228: verdict chính thức replay #172 (sơ bộ FULL 172/172) + replay #173 (sơ bộ REPAIR); (9) T9-228: theo dõi pin-cuối #173 (99,96% CEIL — có thể đã ghim sau đóng băng) + RAM<512k (16/16 — nới lỏng thật hay nhiễu một lần?) + B2 #39; (10) T56-228: survey boot mới + respawn watcher + POSTBOOT boot mới ngay đầu đợt + prune 99; (11) T01-228: survey boot mới + GAP §155 trên GAP đã sửa. **KHÔNG PUSH.** Chờ push 204–227 = **311/896/842/816**.
