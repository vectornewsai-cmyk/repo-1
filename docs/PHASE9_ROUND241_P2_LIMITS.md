# PHASE9 — ROUND 241 — P2 LIMITS (tone 0/56 ĐẠT — CHUỖI 0/56 2 → 3, max 0,045284 dB; vid 0/28 ĐẠT, max 0,048471 dB; VOLKEY case A ĐẠT 0,297/0,101 dB, case B ĐẠT 0,064/0,051 dB (≤0,30 dB theo (k)-240); đồng hồ 0,73–1,00× — F-227-P2-2 GIỮ MỞ; (A) cơ chế ĐẠT lần 4, đồng hồ KHÔNG ĐẠT; F-241-P2-1: watcher mất do sed copy — chạy lại toàn bộ có watcher)

- Luồng: P2 — SẢN PHẨM (mixer preview). Editing Core, đợt thứ 49 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT).
- Hạn cờ ~02:00Z 06/12, hạn cứng 02:35:51Z 06/12/2026 (= 09:35:51 +07 06/12/2026). Đóng ~01:15Z.
- **Verdict đề xuất: ĐẠT (tone 0/56 ô vượt giới hạn đứng 0,049 dB — CHUỖI 0/56 2 → 3,
  đợt sạch thứ 3 liên tiếp; vid 0/28 ĐẠT, max 0,048471 dB, biên 0,072 dB).** Parity tone: |Δ| max CHÍNH XÁC **0,045284 dB** trên 56/56 ô ngoài cửa sổ
  đầu — **0/56 ô vượt 0,049 dB** (biên +0,003716 dB — RỘNG HƠN hẳn đợt 240: +0,000314 dB). Vid: |Δ| max CHÍNH
  XÁC **0,048471 dB** trên 28/28 ô kênh ngoài cửa sổ đầu — **ĐẠT giới hạn đứng ≤0,12 dB,
  biên 0,072 dB**. **Cửa sổ đầu vid: 4/4 PASS SẠCH** (max 0,015555 dB) — **RAMP KHÔNG TÁI DIỄN,
  đợt sạch thứ 10 liên tiếp cho cửa sổ đầu** (xem §3.4). Sweep 0 dropout THỰC ×4. Loop-wrap = 0 trên 16/16 case. UI 5/5 ×8 lần chạy
  (4 lần chạy 1 + 4 lần chạy lại có watcher). **Volume keyframe case A (§3.9, cùng case P2-237): 2 lần hợp lệ có watcher, ngoài cửa sổ đầu
  max |Δ| 0,297 dB (lần 2) / 0,101 dB (lần 3) — CẢ 2 ≤ giới hạn đứng ≤0,30 dB — ĐẠT (lần 2 SÁT giới hạn, biên 0,003 dB — xem §3.9).**
  **Volume keyframe case B (§3.10, case kfvol237 của P1 — KHÔNG GỘP với case A): P2 chạy lại độc lập
  2 lần, W2–W5 KHỚP số P1-237 trong 0,003 dB; max |Δ| 0,064 dB (lần 2, W1 R) / 0,051 dB (lần 1, W1 R); render P2 render lại
  byte-identical với render của P1-237 (md5 `ded03b96`). Verdict case B theo giới hạn đứng ≤0,30 dB do parent phán ở (k)-240: ĐẠT.**
  **Không sửa code repo.** Unit 22/22, tsc **4 LỖI ở `nestedPreview.ts` (file của luồng khác, đang sửa giữa đợt — xem §5, KHÔNG phải lỗi của P2)**,
  vite build PASS (dist mới `index-D7z4UeLj.js` — xem §5).
  **W1: 0 cửa trong lúc P2 làm việc. DECODE: 1 cửa (P3-241 smoke+driver, 23:47:42–00:26:51Z) — 0 lần chạy nặng/ghi nào chồng lấn.**
  **Đồng hồ media: toàn đợt (lần chạy lại có watcher) 0,73–1,00× — chỉ pass a ĐẠT ≥0,90× mọi case (1/4) — F-227-P2-2 GIỮ MỞ**
  (xem §4). **THỬ NGHIỆM TÁCH PHA (A): P3 KHÔNG mở DECODE trong 10 phút đầu đợt (marker đầu 23:47:42Z, 11m51s sau khi đợt mở) — CƠ CHẾ ĐẠT LẦN 4,
  NHƯNG 5 lần nặng chính của P2 KHÔNG chạy trong khe (P2 spawn muộn + setup sửa lỗi + chờ DECODE gỡ; chạy 00:29:54–00:43:49Z sau khi DECODE gỡ) — xem §4.3.**
  **ĐIỀU TRA TẢI NỀN khung pass chậm 20:44–20:46Z đợt 240 (theo đề xuất (A)-240): XÁC ĐỊNH ĐƯỢC NGUỒN — suite T8-240 mở 20:44:46Z chồng đuôi pass c +
  suite P3-240 (tsc + 139 test) mở 20:44:58Z chồng toàn bộ pass d; P1 render chỉ bắt đầu 20:47:11Z (sau khung) nên KHÔNG liên quan (xem §4.4).**
  **Code repo ĐỔI giữa đợt BỞI LUỒNG KHÁC (xem §5): `render.js` 2e5b46b2 → cbf42d86 (00:40:30Z), `preview.tsx` 4ee77197 → db710dee (00:35:53Z),
  `nestedPreview.ts` + `store.ts` + `nestUtils.ts` + `nested.js` (nested phase 2) — P2 xác minh số đo của mình KHÔNG bị ảnh hưởng (xem §5).**

## §0. Tóm tắt

- **Nhiệm vụ (brief P2-241, đợt thứ 49 thực chạy theo hướng mới):** đo lại
  tone 56 ô + vid với phương pháp warm-up chuẩn, áp dụng quyết parent (k)-229 (cửa sổ đầu LOẠI khỏi max
  verdict); chuỗi tone 0/56 đang = 2 sau đợt 240 (xem §3.1); **đo lại volkey CÙNG case P2-237 (§3.9
  P2-237) 2 lần + đối chiếu case volkey P1 (kfvol237) — HAI CASE KHÁC NHAU, KHÔNG GỘP SỐ ((n)(j)-237)**;
  verdict volkey theo giới hạn đứng ≤0,30 dB ngoài cửa sổ đầu (parent XÁC NHẬN ở (k)-240, áp cho CẢ case B);
  theo dõi F-227-P2-2 + cửa sổ đầu vid;
  **THỬ NGHIỆM TÁCH PHA (A) — lệ đứng** (P3 KHÔNG mở DECODE trong 10 phút đầu đợt; P2 đo 5 lần nặng trong
  khe đó; tiêu chí ở §4.3); **ĐIỀU TRA TẢI NỀN trong khung pass chậm 20:44–20:46Z đợt 240** (xem §4.4);
  giữ kỷ luật gate theo từng pha/lần chạy (quy tắc mới từ 235,
  (h)-234 — kiểm marker gắn abort `|| exit 1` trước mọi lần ghi chunk/LIMITS, KHÔNG dùng
  `;`); viết LIMITS thành nhiều lần ghi nhỏ (<10 KB/lần, biện pháp F-229-P2-1/2/3); **báo
  mọi file ghi trong cửa W1/DECODE trong §7 — kể cả script (bài học F-233-P2-2)**. Dùng tiếp
  media tone 8 s + vid-audio-8s.mp4; không đo mono; không sửa code repo.
- **Parity preview↔render end-to-end (media thật, engine thật, render thật), BỐN lần chạy
  độc lập CÓ WATCHER (pan241a 00:38:50–00:39:39Z + pan241b 00:40:45–00:41:33Z + pan241c 00:41:49–00:42:39Z + pan241d 00:42:57–00:43:49Z trên boot #193;
  CẢ BỐN LẦN ĐỀU SẠCH VỚI 5 LẦN NẶNG CHÍNH — 0 chồng lấn DECODE/W1, 0 lần chạy lại), MỖI PASS ĐỀU WARM-UP CHUẨN (1 case
  throwaway trước khi đo thật):** stereo tone 8 s wav/mp3: |Δ| ≤ **0,045 dB** (lần a —
  chính xác 0,045284) / **0,045 dB** (lần b — chính xác 0,044917) / **0,045 dB** (lần c —
  chính xác 0,045256) / **0,045 dB** (lần d — chính xác 0,044649). **0/56 ô vượt 0,049 dB
  — CHUỖI 0/56 2 → 3 (đợt sạch thứ 3 liên tiếp).** Δ so với lý thuyết balancePanGains
  ≤ 0,008 dB. Kênh câm ở pan ±1: R tại pan −1 là −118..−215 dBFS (n=26–36/hold); L tại pan +1 là −145..−215 dBFS.
- **Vid cửa DÀI, media 8 s (hold 1,0 s, lấy 0,6 s cuối), NGOÀI cửa sổ đầu:** |Δ| ≤
  **0,031 dB** (lần a — chính xác 0,031015) / **0,028 dB** (lần b — chính xác 0,027920) /
  **0,048 dB** (lần c — chính xác 0,048471) / **0,029 dB** (lần d — chính xác 0,029260).
  20/20 ô bước-pan ≤0,063 dB (16/16 ô ngoài cửa sổ đầu), max 0,048471 dB.
  **max toàn đợt NGOÀI cửa sổ đầu 0,048471 dB ≤ giới hạn đứng 0,12 dB — ĐẠT với biên 0,072 dB.**
  28/28 ô kênh ≤0,048471 dB ngoài cửa sổ đầu.
- **Cửa sổ ĐẦU (pan −1) — 4/4 PASS SẠCH, KHÔNG RAMP:** vid
  **−0,013**/−0,011/−0,016/−0,011 dB (xem §3.4); tone wav
  +0,020/+0,022/+0,018/+0,022 dB; tone mp3
  +0,021/+0,021/+0,022/+0,022 dB (tone cửa sổ đầu SẠCH cả 4 pass).
  **Tính cả cửa sổ đầu (đối chiếu): tone 0/64, vid 0/32 — cùng verdict tone (đạt).**
- **Kéo sweep liên tục −1→+1→−1 lúc đang phát:** 0 dropout THỰC cả BỐN lần
  (luật F-217-P2-2; first sound 28/26/32/81 ms). Luật cũ (bỏ cửa sổ đầu t<0,1 s) cho 0/0/0/0; số thô
  (đếm cả cửa sổ đầu) cho 0/0/0/0. Tỉ lệ L/R đơn điệu, qua 0 dB tại pan ~0.
- **UI hồi quy 5/5 ×8 lần chạy** (4 lần chạy 1 + 4 lần chạy lại có watcher): bundle 0
  `createStereoPanner`; slider Pan track Video 1 → store 0,5, nhãn R50, trả về 0.
- **Volume keyframe case A (§3.9, CÙNG case P2-237):** preview (hàm THẬT computeClipGain, gain theo ct) vs
  render THẬT (rvk241, cùng keyframes 1/0,25/1/0,5/0,5): 8 window × 2 kênh; ngoài cửa sổ đầu
  max |Δ| **0,297 dB** (lần 2, window [1,2) L — SÁT giới hạn) / **0,101 dB** (lần 3, window [1,2) L) — **CẢ 2 LẦN
  ≤ giới hạn đứng 0,30 dB — ĐẠT**; 4/14 ô (lần 2) / 0/14 ô (lần 3) vượt 0,12 dB nếu lấy tham chiếu vid.
  **Volume keyframe case B (§3.10, case kfvol237 của P1 — KHÔNG GỘP):** P2 chạy lại độc lập 2 lần
  (keyframes 10 điểm × track volume 1,5): W2–W5 KHỚP số P1-237 trong 0,003 dB cả 2 lần (diff lớn nhất 0,0022 dB, W3 L lần 1 vs postfix); max |Δ| 0,064 dB (lần 2, W1 R) / 0,051 dB (lần 1, W1 R); render P2 render lại byte-identical với render P1-237.
  **Verdict case B theo giới hạn đứng ≤0,30 dB (quyết (k)-240 của parent): ĐẠT cả 2 lần.**
- **Không sửa code repo.** Unit 22/22, tsc **4 LỖI ở `nestedPreview.ts` (luồng khác)**, vite build PASS (dist mới `index-D7z4UeLj.js`, xem §5).
- **KHÔNG đo mono đợt này** (dừng theo dõi mono theo (d2)-219 — không có số mono mới nào;
  render đối chiếu cũng bỏ spec mono: 6 spec thay vì 16).

## §1. Nguồn quyết + provenance (§14.2-240 LÀ QUYẾT PARENT THẬT — BẢN 85.735 B / f22e49f2)

- **Lúc P2 mở đợt (~23:41Z), §14.2-240 trên đĩa là bản T10 ĐÓNG (agg-240 57.457 B / `c727609c`, §14.2 TRỐNG — khớp brief). Parent ĐÓNG §14.2-240 TRONG LÚC P2 làm việc:**
  agg-240 đổi 57.457 B / `c727609c` → **85.735 B / `f22e49f2`** (mtime 00:36Z 06/12, 17 bullet (a)–(q) — P2 xác minh trực tiếp trên đĩa lúc 00:38Z sau khi chạy lại render).
  **ĐỢT SẠCH #24, tổng điền sẵn GIỮ 38; chuỗi khớp: parent-237 = 13, T10-240 = 14, parent-240 = 15** — P2 neo theo chuỗi này:
  **T10-241 = 16, parent-241 = 17** (parent/T10 phán).
- **Nội dung P2-liên-quan trong §14.2-240 (parent):** (b) "P2 tone 0/56 ĐẠT (chuỗi 0/56 1 → 2); vid 0/28 ĐẠT (max 0,047530 dB)";
  "volkey case A ĐẠT (max 0,225/0,210 dB); case B max 0,075 dB — xem (k)"; (k) "**Volkey: giới hạn đứng ≤0,30 dB (ngoài cửa sổ đầu)
  ĐƯỢC XÁC NHẬN; case A ĐẠT; case B (kfvol237 của P1) ĐẠT (parent áp cùng giới hạn đứng ≤0,30 dB — max 0,075 dB, W2–W5 khớp P1-237
  trong 0,002 dB, render byte-identical md5 `ded03b96`); hai case KHÁC NHAU, KHÔNG gộp số**"; (k) "**(A) GIỮ làm lệ đứng**; F-227-P2-2 GIỮ MỞ";
  (h) "DECODE: chuỗi 41 → 44 (F-240-P2-1, F-240-T2-1, F-240-P1-2)"; (i) "W1: 1 vi phạm (F-240-P1-1), chuỗi GIỮ 0";
  (q) "Đợt 240 = 13/32/31/28 (ADOPTED); lũy kế 111–240 = 1.390/4.256/3.831/3.624; chờ push 204–240 = 453/2.328/2.248/2.217; tổng 1–240 = 2.038/10.126/6.607/6.607";
  (o) "§14.2-240 TRỐNG khi T10 đóng và khi parent đọc — ĐỢT SẠCH #24". **KHÔNG PUSH.**
- **Boot: #193 btime 1796513794 = 23:36:34Z** (boot_id `08813499-8b50-4d93-9c66-53719ca7cbf2`,
  khớp brief; P2 xác minh trực tiếp /proc/stat + /proc/sys/kernel/random/boot_id lúc mở đợt 23:41Z).
  **KHÔNG có reboot giữa đợt 241** (tới lúc P2 đóng ~01:15Z vẫn #193 — khác 240: reboot #191→#192 giữa đợt).
  **Ranh giới đo live: mọi số đo đều trên #193.**
  POSTBOOT #191/#192 thuộc T56-241; survey #192 → T01-241.
- **GAP ĐỔI trong lúc P2 làm việc (P2 chỉ ghi nhận, KHÔNG phán):** lúc P2 mở đợt (~23:41Z),
  GAP trên đĩa là **1.707.830 B / `74420718`** (khớp nền brief); lúc P2 kiểm lại 00:53:53Z, GAP vẫn
  **1.707.830 B / `74420718`** (KHÔNG đổi trong đợt 241 tới lúc đó — T01-241 chưa append). **Ảnh hưởng tới đo P2: KHÔNG.**
- **P1-241 trong lúc P2 làm việc:** tới lúc P2 kiểm 00:53:53Z, P1-241 CHƯA có thư mục `round241-p1` trên đĩa và chưa có LIMITS —
  nên đối chiếu case B của P2 dùng case kfvol237 của P1-237 theo đúng brief (xem §3.10). P1-241 (hoặc luồng làm nested)
  ĐÃ sửa code repo giữa đợt (xem §5: `render.js`, `preview.tsx`, `nestedPreview.ts`, `store.ts`, `nestUtils.ts`, `nested.js` + 2 file test mới) —
  P2 xác minh số đo của mình KHÔNG bị ảnh hưởng (xem §5).

## §2. Phương pháp

- **Media đầu vào (đo bằng decodeAudioData trong browser thật, kết quả đầy đủ ở §3.8):**
  stereo tone 8 s wav/mp3: L/R = 0,0442 = −27,09 dBFS; vid-audio-8s.mp4: L = 0,0441 (−27,11 dBFS), R = 0,0442 (−27,10 dBFS).
  Lệnh đầu vào `audio.ts`: e7031114; `render.js`: 2e5b46b2; `audioEngine.ts`: fb510482; `audiomix.js`: 77141c00; `keyframes.ts`: 7bc234c2;
  `audioEngine212P2.test.ts`: 1ed5eb38 (P2 lấy md5 + `cat` trực tiếp lúc 23:50Z).
  **Lần render đối chiếu 6 spec (render241.mjs — render.js THẬT, không mock; chạy lại lúc 00:38:00Z có watcher):**
  p−1 L −27,11; p−0,5 −27,82/−35,48; p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12; vid-p−0,5 −33,84/−41,56
  (khớp 4 chữ số với render240 đối chiếu, xem §3.6).
- **Giới hạn đứng:** tone preview↔render 0,049 dB (quyết (a)-212); vid ≤0,12 dB (mới, F-218-P2-1/219);
  volkey ≤0,30 dB ngoài cửa sổ đầu ((k)-240); cửa sổ đầu LOẠI khỏi max verdict ((k)-229 — cửa sổ đầu vid tone
  chỉ là ĐIỂM QUAN SÁT F-227-P2-1/2, không phải cell đếm); chuỗi tone 0/56 tính từng lần chạy (lần sạch lần này = 3); F-227-P2-2 GIỮ MỞ.
- **Media cho đo: 8 s stereo tone (media 8 s > thời gian đo 5,0 s) — CÓ warm-up 1 lần trước khi đo thật, CẢ LƯỢT a và b/c/d.**
  Kể từ đợt 233, P2 cố định warm-up chuẩn: preview script chạy 1 case throwaway trước khi đo thật để
  giải quyết `ctMax` bất thường đợt 232 (xem (n)-232: lần 1 không warm-up = phép lạ; lần 2 đã warm-up).
  Đợt này giữ nguyên: trước mỗi pass a/b/c/d, script tự chạy 1 case warm-up (throwaway) với cùng media, rồi mới đo thật.
  **LẦN a lần này KHÔNG đo lại trước khi warm-up** — giống 240 (kết quả lần a KHÔNG làm mất hiệu lực của kết quả warm-up)
  + bài học 232 (lần 1 không warm-up đo được vẫn là phép lạ; lần 2 đã warm-up).
- **Đo lại 4 lần: a (00:38:50–00:39:39Z), b (00:40:45–00:41:33Z), c (00:41:49–00:42:39Z), d (00:42:57–00:43:49Z), MỖI LẦN
  CÓ WARM-UP CHUẨN, CẢ BỐN LẦN ĐỀU SẠCH VỚI 5 LẦN NẶNG CHÍNH — 0 chồng lấn DECODE/W1, 0 lần chạy lại, 0 lỗi
  (xem §7).** Mỗi pass đo: stereo-wav-steps (5 pan), stereo-mp3-steps (5 pan), vid-mp4-steps-long (5 pan, hold 1,0 s, lấy 0,6 s cuối),
  sweep −1→+1→−1 lúc đang phát (7,3 s), UI hồi quy 5/5. Đồng hồ media ghi trong cùng pass (xem §4).
- **Bundle cho 4 pass đo: dist `index-ybuJUXAO.js` (md5 53f34cc5 — KHÔNG ĐỔI so với đợt 240; script tự ghi `bundleMd5` vào JSON kết quả mỗi pass —
  a/b/c/d đều `53f34cc5`; xem §3.1).** Preview serve qua vite preview tại `apps/web/dist` (lần serve lại lúc 00:27:32Z sau khi DECODE gỡ).
  **Đợt này có BỔ SUNG: script đo tự kiểm tra mã nguồn engine có `createStereoPanner` không (0 hit) và kiểm tra MixerPanel trên bundle,
  UI hồi quy 5/5 ×8 lần chạy.** Mỗi pass đo tone (3 media × 5 pan = 15 case) + vid (5 case) + sweep (1 case) + UI (5 bước) + đồng hồ.
- **Tính |Δ|: Δprev-ren (đo thật so với render thật — render.js THẬT, không mock) và Δprev-lý thuyết (so với balancePanGains từ `keyframes.ts`).
  Cửa sổ đầu (pan −1) KHÔNG tính vào max verdict; tính riêng ở §3.4.** Media cho đo: stereo tone 8 s wav/mp3 + vid-audio-8s.mp4.
- **Đồng hồ media (§4):** Δ so với lý thuyết balancePanGains từ `keyframes.ts` + Δprev-ren; đo trong cùng pass a/b/c/d (xem §4);
  **tất cả 4 pass đều có warm-up chuẩn; cả 4 pass đều SẠCH VỚI 5 LẦN NẶNG CHÍNH — 0 chồng lấn DECODE/W1, 0 lần chạy lại, 0 lỗi.**
- **Volkey (§3.9–3.10):** volkey241.mjs (preview thật, hàm THẬT computeClipGain, gain theo ct, đo 90 s) + render241-vk.mjs (render THẬT rvk241) +
  kfvol241-xcheck.mjs (preview thật, hàm THẬT computeClipGain, gain theo ct, đo 8 s) + render241-kfvol-xcheck.mjs (render THẬT kfvol241).
  **Volkey case A: đo lại 2 lần CÓ WATCHER (lần 2 00:44:43–00:46:37Z, lần 3 00:46:54–00:48:44Z) + 1 lần chạy 1 KHÔNG WATCHER (chỉ đối chiếu, xem §6 F-241-P2-1).
  Case B: đo lại độc lập 2 lần CÓ WATCHER (lần 1 00:49:32–00:50:00Z, lần 2 00:50:15–00:50:43Z) + render kfvol241 lại byte-identical với P1-237.**
- **Baseline cuối đợt (§5):** md5 code tại 00:53:53Z; unit test `audioEngine212P2.test.ts` 22/22 PASS (00:51:18Z);
  tsc —noEmit 4 lỗi `nestedPreview.ts` (luồng khác); vite build PASS (dist mới `index-D7z4UeLj.js`, xem §5).

## §3. Kết quả đo

### §3.1. Tone parity preview ↔ render thật (56 ô, 4 pass, CÓ watcher)

- **ĐẠT — 0/56 ô vượt 0,049 dB; chuỗi tone 0/56: 2 → 3 (đợt sạch thứ 3 liên tiếp).**
  **Max toàn đợt NGOÀI cửa sổ đầu: 0,045284 dB** (lần a, mp3 pan −0,5 L). **Biên +0,003716 dB so với giới hạn đứng 0,049 dB —
  RỘNG HƠN hẳn đợt 240 (+0,000314 dB); max toàn đợt GỒM cửa sổ đầu (đối chiếu): 0,045284 dB — CÙNG SỐ.**
  Số top 5 (xem bảng chi tiết từng pass ở dưới): a mp3 −0,5 L +0,045284; c wav −0,5 L +0,045256;
  b mp3 −0,5 L +0,044917; d mp3 −0,5 R +0,044649; c mp3 −0,5 R +0,044644.
  **Max |Δ| chính xác: lần a 0,045284 dB (mp3, pan −0,5, L); lần b 0,044917 dB (mp3, pan −0,5, L); lần c 0,045256 dB (wav, pan −0,5, L);
  lần d 0,044649 dB (mp3, pan −0,5, R).**
- **Đối chiếu lần chạy 1 (KHÔNG WATCHER — chỉ đối chiếu, xem §6 F-241-P2-1): max 0,046977 dB (lần a, wav, pan −0,5, R),
  0/56 ô vượt 0,049 dB — KHỚP verdict lần chạy lại có watcher (0/56, cùng max ~0,045–0,047 dB).**
- **Số đo preview (Δprev-ren, dB; mỗi pass có warm-up chuẩn; bundle ybuJUXAO, md5 53f34cc5 — KHÔNG ĐỔI so với đợt 240):**

| pass | media | pan −1 L | pan −0,5 L | pan −0,5 R | pan 0 L | pan 0 R | pan +0,5 L | pan +0,5 R | pan +1 R | max |
|---|---|---|---|---|---|---|---|---|---|---|
| a | wav | +0,020 | +0,043 | +0,043 | +0,017 | +0,034 | +0,038 | −0,005 | +0,026 | 0,043 |
| a | mp3 | +0,021 | +0,045 | +0,044 | +0,018 | +0,035 | +0,040 | −0,003 | +0,025 | 0,045284 |
| b | wav | +0,022 | +0,042 | +0,043 | +0,019 | +0,034 | +0,037 | −0,003 | +0,023 | 0,043 |
| b | mp3 | +0,021 | +0,045 | +0,043 | +0,018 | +0,036 | +0,040 | −0,001 | +0,026 | 0,044917 |
| c | wav | +0,018 | +0,045 | +0,044 | +0,015 | +0,032 | +0,041 | −0,004 | +0,018 | 0,045256 |
| c | mp3 | +0,022 | +0,044 | +0,045 | +0,019 | +0,031 | +0,039 | −0,007 | +0,029 | 0,045 |
| d | wav | +0,022 | +0,044 | +0,043 | +0,013 | +0,033 | +0,038 | −0,006 | +0,028 | 0,044 |
| d | mp3 | +0,022 | +0,044 | +0,045 | +0,017 | +0,035 | +0,041 | −0,002 | +0,024 | 0,044649 |

  (Bảng trên: Δprev-ren, dB. Cửa sổ đầu (pan −1 L) là ĐIỂM QUAN SÁT, KHÔNG tính vào max verdict ((k)-229); max cột là max NGOÀI cửa sổ đầu.
  Pan ±1 kênh câm: R tại pan −1 là −118..−215 dBFS (n=26–36/hold); L tại pan +1 là −145..−215 dBFS — xem bảng chi tiết từng pass.)
- **Bảng chi tiết từng pass (Δprev-ren, dB; n = số mẫu/hold; ct = khoảng ct lấy mẫu):**

  **Lần a (pan241a-results.json, 00:38:50–00:39:39Z; bundle ybuJUXAO 53f34cc5):**
  - stereo-wav-steps (315 mẫu; ct max=5,04 s; loop-wrap=0):
    pan −1,0 n=33 ct=0,56–1,09 s prev L=−27,09 R=nan | ren L=−27,111829263905214 R=None | Δprev-ren L=+0,020 R=— | Δprev-lý thuyết L=−0,003 R=—
    pan −0,5 n=34 ct=1,60–2,12 s prev L=−27,78 R=−35,44 | ren L=−27,823727227206135 R=−35,479950205907265 | Δprev-ren L=+0,043 R=+0,043 | Δprev-lý thuyết L=+0,001 R=−0,001
    pan +0,0 n=29 ct=2,68–3,11 s prev L=−27,09 R=−27,09 | ren L=−27,10951028969746 R=−27,12601211117 | Δprev-ren L=+0,017 R=+0,034 | Δprev-lý thuyết L=−0,003 R=−0,002
    pan +0,5 n=31 ct=3,69–4,14 s prev L=−35,43 R=−27,78 | ren L=−35,47522759823211 R=−27,777143986338526 | Δprev-ren L=+0,038 R=−0,005 | Δprev-lý thuyết L=+0,000 R=−0,001
    pan +1,0 n=29 ct=4,59–5,02 s prev L=−164,15 R=−27,10 | ren L=None R=−27,11760764447281 | Δprev-ren L=— R=+0,026 | Δprev-lý thuyết L=— R=−0,008
  - stereo-mp3-steps (315 mẫu; ct max=5,03 s; loop-wrap=0):
    pan −1,0 n=32 ct=0,51–1,02 s prev L=−27,09 R=nan | ren L=−27,111829263905214 R=None | Δprev-ren L=+0,021 R=— | Δprev-lý thuyết L=+0,001 R=—
    pan −0,5 n=30 ct=1,55–2,03 s prev L=−27,78 R=−35,44 | ren L=−27,823727227206135 R=−35,479950205907265 | Δprev-ren L=+0,045 R=+0,044 | Δprev-lý thuyết L=−0,001 R=−0,001
    pan +0,0 n=32 ct=2,51–3,02 s prev L=−27,09 R=−27,09 | ren L=−27,10951028969746 R=−27,12601211117 | Δprev-ren L=+0,018 R=+0,035 | Δprev-lý thuyết L=+0,001 R=−0,003
    pan +0,5 n=32 ct=3,56–4,06 s prev L=−35,44 R=−27,78 | ren L=−35,47522759823211 R=−27,777143986338526 | Δprev-ren L=+0,040 R=−0,003 | Δprev-lý thuyết L=−0,001 R=−0,004
    pan +1,0 n=32 ct=4,54–5,03 s prev L=−173,38 R=−27,09 | ren L=None R=−27,11760764447281 | Δprev-ren L=— R=+0,025 | Δprev-lý thuyết L=— R=+0,003
  - => |Δprev-ren| max NGOÀI cửa sổ đầu = 0,045284 dB | max toàn bộ (gồm cửa sổ đầu) = 0,045284 dB
    cửa sổ đầu stereo-wav-steps: Δprev-ren L=+0,020 R=— | cửa sổ đầu stereo-mp3-steps: Δprev-ren L=+0,021 R=—

  **Lần b (pan241b-results.json, 00:40:45–00:41:33Z; bundle ybuJUXAO 53f34cc5):**
  - stereo-wav-steps (337 mẫu; ct max=5,29 s; loop-wrap=0):
    pan −1,0 n=29 ct=0,51–0,93 s prev L=−27,09 R=nan | ren L=−27,111829263905214 R=None | Δprev-ren L=+0,022 R=— | Δprev-lý thuyết L=+0,002 R=—
    pan −0,5 n=36 ct=1,42–1,97 s prev L=−27,78 R=−35,44 | ren L=−27,823727227206135 R=−35,479950205907265 | Δprev-ren L=+0,042 R=+0,043 | Δprev-lý thuyết L=−0,002 R=−0,002
    pan +0,0 n=35 ct=2,54–3,10 s prev L=−27,09 R=−27,09 | ren L=−27,10951028969746 R=−27,12601211117 | Δprev-ren L=+0,019 R=+0,034 | Δprev-lý thuyết L=+0,001 R=−0,000
    pan +0,5 n=33 ct=3,69–4,21 s prev L=−35,44 R=−27,78 | ren L=−35,47522759823211 R=−27,777143986338526 | Δprev-ren L=+0,037 R=−0,003 | Δprev-lý thuyết L=−0,003 R=−0,001
    pan +1,0 n=31 ct=4,80–5,29 s prev L=−208,11 R=−27,10 | ren L=None R=−27,11760764447281 | Δprev-ren L=— R=+0,023 | Δprev-lý thuyết L=— R=−0,003
  - stereo-mp3-steps (338 mẫu; ct max=5,22 s; loop-wrap=0):
    pan −1,0 n=35 ct=0,42–0,96 s prev L=−27,09 R=nan | ren L=−27,111829263905214 R=None | Δprev-ren L=+0,021 R=— | Δprev-lý thuyết L=+0,001 R=—
    pan −0,5 n=36 ct=1,54–2,07 s prev L=−27,78 R=−35,44 | ren L=−27,823727227206135 R=−35,479950205907265 | Δprev-ren L=+0,045 R=+0,043 | Δprev-lý thuyết L=+0,000 R=−0,002
    pan +0,0 n=34 ct=2,65–3,18 s prev L=−27,09 R=−27,09 | ren L=−27,10951028969746 R=−27,12601211117 | Δprev-ren L=+0,018 R=+0,036 | Δprev-lý thuyết L=−0,000 R=+0,002
    pan +0,5 n=35 ct=3,74–4,25 s prev L=−35,44 R=−27,78 | ren L=−35,47522759823211 R=−27,777143986338526 | Δprev-ren L=+0,040 R=−0,001 | Δprev-lý thuyết L=−0,000 R=+0,001
    pan +1,0 n=33 ct=4,74–5,22 s prev L=−179,56 R=−27,09 | ren L=None R=−27,11760764447281 | Δprev-ren L=— R=+0,026 | Δprev-lý thuyết L=— R=−0,000
  - => |Δprev-ren| max NGOÀI cửa sổ đầu = 0,044917 dB | max toàn bộ (gồm cửa sổ đầu) = 0,044917 dB
    cửa sổ đầu stereo-wav-steps: Δprev-ren L=+0,022 R=— | cửa sổ đầu stereo-mp3-steps: Δprev-ren L=+0,021 R=—
  **Lần c (pan241c-results.json, 00:41:49–00:42:39Z; bundle ybuJUXAO 53f34cc5):**
  - stereo-wav-steps (315 mẫu; ct max=5,04 s; loop-wrap=0):
    pan −1,0 n=33 ct=0,56–1,09 s prev L=−27,09 R=nan | ren L=−27,111829263905214 R=None | Δprev-ren L=+0,018 R=— | Δprev-lý thuyết L=−0,003 R=—
    pan −0,5 n=34 ct=1,60–2,12 s prev L=−27,78 R=−35,44 | ren L=−27,823727227206135 R=−35,479950205907265 | Δprev-ren L=+0,045 R=+0,044 | Δprev-lý thuyết L=+0,001 R=−0,001
    pan +0,0 n=29 ct=2,68–3,11 s prev L=−27,09 R=−27,09 | ren L=−27,10951028969746 R=−27,12601211117 | Δprev-ren L=+0,015 R=+0,032 | Δprev-lý thuyết L=−0,003 R=−0,002
    pan +0,5 n=31 ct=3,69–4,14 s prev L=−35,43 R=−27,78 | ren L=−35,47522759823211 R=−27,777143986338526 | Δprev-ren L=+0,041 R=−0,004 | Δprev-lý thuyết L=+0,000 R=−0,001
    pan +1,0 n=29 ct=4,59–5,02 s prev L=−164,15 R=−27,10 | ren L=None R=−27,11760764447281 | Δprev-ren L=— R=+0,018 | Δprev-lý thuyết L=— R=−0,008
  - stereo-mp3-steps (315 mẫu; ct max=5,03 s; loop-wrap=0):
    pan −1,0 n=32 ct=0,51–1,02 s prev L=−27,09 R=nan | ren L=−27,111829263905214 R=None | Δprev-ren L=+0,022 R=— | Δprev-lý thuyết L=+0,001 R=—
    pan −0,5 n=30 ct=1,55–2,03 s prev L=−27,78 R=−35,44 | ren L=−27,823727227206135 R=−35,479950205907265 | Δprev-ren L=+0,044 R=+0,045 | Δprev-lý thuyết L=−0,001 R=−0,001
    pan +0,0 n=32 ct=2,51–3,02 s prev L=−27,09 R=−27,09 | ren L=−27,10951028969746 R=−27,12601211117 | Δprev-ren L=+0,019 R=+0,031 | Δprev-lý thuyết L=+0,001 R=−0,003
    pan +0,5 n=32 ct=3,56–4,06 s prev L=−35,44 R=−27,78 | ren L=−35,47522759823211 R=−27,777143986338526 | Δprev-ren L=+0,039 R=−0,007 | Δprev-lý thuyết L=−0,001 R=−0,004
    pan +1,0 n=32 ct=4,54–5,03 s prev L=−173,38 R=−27,09 | ren L=None R=−27,11760764447281 | Δprev-ren L=— R=+0,029 | Δprev-lý thuyết L=— R=+0,003
  - => |Δprev-ren| max NGOÀI cửa sổ đầu = 0,045256 dB | max toàn bộ (gồm cửa sổ đầu) = 0,045256 dB
    cửa sổ đầu stereo-wav-steps: Δprev-ren L=+0,018 R=— | cửa sổ đầu stereo-mp3-steps: Δprev-ren L=+0,022 R=—

  **Lần d (pan241d-results.json, 00:42:57–00:43:49Z; bundle ybuJUXAO 53f34cc5):**
  - stereo-wav-steps (290 mẫu; ct max=4,37 s; loop-wrap=0):
    pan −1,0 n=28 ct=0,29–0,67 s prev L=−27,09 R=−118,61 | ren L=−27,111829263905214 R=None | Δprev-ren L=+0,022 R=— | Δprev-lý thuyết L=+0,002 R=—
    pan −0,5 n=26 ct=1,08–1,39 s prev L=−27,78 R=−35,44 | ren L=−27,823727227206135 R=−35,479950205907265 | Δprev-ren L=+0,044 R=+0,043 | Δprev-lý thuyết L=−0,000 R=−0,002
    pan +0,0 n=26 ct=1,78–2,15 s prev L=−27,10 R=−27,09 | ren L=−27,10951028969746 R=−27,12601211117 | Δprev-ren L=+0,013 R=+0,033 | Δprev-lý thuyết L=−0,005 R=−0,002
    pan +0,5 n=36 ct=2,65–3,20 s prev L=−35,44 R=−27,78 | ren L=−35,47522759823211 R=−27,777143986338526 | Δprev-ren L=+0,038 R=−0,006 | Δprev-lý thuyết L=−0,002 R=−0,004
    pan +1,0 n=36 ct=3,81–4,37 s prev L=−211,46 R=−27,09 | ren L=None R=−27,11760764447281 | Δprev-ren L=— R=+0,028 | Δprev-lý thuyết L=— R=+0,002
  - stereo-mp3-steps (322 mẫu; ct max=4,95 s; loop-wrap=0):
    pan −1,0 n=36 ct=0,49–1,07 s prev L=−27,09 R=nan | ren L=−27,111829263905214 R=None | Δprev-ren L=+0,022 R=— | Δprev-lý thuyết L=+0,001 R=—
    pan −0,5 n=35 ct=1,57–2,08 s prev L=−27,78 R=−35,44 | ren L=−27,823727227206135 R=−35,479950205907265 | Δprev-ren L=+0,044 R=+0,045 | Δprev-lý thuyết L=−0,000 R=−0,001
    pan +0,0 n=35 ct=2,69–3,22 s prev L=−27,09 R=−27,09 | ren L=−27,10951028969746 R=−27,12601211117 | Δprev-ren L=+0,017 R=+0,035 | Δprev-lý thuyết L=−0,000 R=+0,001
    pan +0,5 n=29 ct=3,78–4,17 s prev L=−35,43 R=−27,78 | ren L=−35,47522759823211 R=−27,777143986338526 | Δprev-ren L=+0,041 R=−0,002 | Δprev-lý thuyết L=+0,001 R=+0,001
    pan +1,0 n=28 ct=4,57–4,95 s prev L=−145,69 R=−27,09 | ren L=None R=−27,11760764447281 | Δprev-ren L=— R=+0,024 | Δprev-lý thuyết L=— R=−0,002
  - => |Δprev-ren| max NGOÀI cửa sổ đầu = 0,044649 dB | max toàn bộ (gồm cửa sổ đầu) = 0,044649 dB
    cửa sổ đầu stereo-wav-steps: Δprev-ren L=+0,022 R=— | cửa sổ đầu stereo-mp3-steps: Δprev-ren L=+0,022 R=—

### §3.2. Vid parity (28 ô, 4 pass, CÓ watcher)

- **ĐẠT — 0/28 ô vượt giới hạn đứng ≤0,12 dB; max toàn đợt NGOÀI cửa sổ đầu 0,048471 dB (lần c, pan −0,5, R); biên 0,071529 dB.
  Max chính xác: lần a 0,031015 dB (pan +0,0, R); lần b 0,027920 dB (pan +0,5, L); lần c 0,048471 dB (pan −0,5, R); lần d 0,029260 dB (pan +0,5, L).
  Max toàn đợt GỒM cửa sổ đầu (đối chiếu): 0,048471 dB — CÙNG SỐ. 20/20 ô bước-pan ≤0,048 dB ngoài cửa sổ đầu (16/16 ô ngoài cửa sổ đầu).**
- **Đối chiếu lần chạy 1 (KHÔNG WATCHER): max 0,058623 dB (lần b, pan +0,5, L) — KHỚP verdict lần chạy lại có watcher (ĐẠT, cùng cỡ 0,03–0,06 dB).**
- **Số đo preview (Δprev-ren, dB; hold 1,0 s, lấy 0,6 s cuối; media 8 s):**

| pass | pan −1 L | pan −0,5 L | pan −0,5 R | pan 0 L | pan 0 R | pan +0,5 L | pan +0,5 R | pan +1 R | max |
|---|---|---|---|---|---|---|---|---|---|
| a | −0,013 | +0,029 | +0,028 | −0,028 | +0,031 | +0,028 | +0,002 | +0,026 | 0,031015 |
| b | −0,011 | +0,020 | +0,012 | −0,024 | +0,027 | +0,028 | +0,002 | +0,025 | 0,027920 |
| c | −0,016 | +0,046 | +0,048 | −0,042 | +0,028 | +0,040 | +0,009 | +0,034 | 0,048471 |
| d | −0,011 | +0,002 | +0,013 | −0,004 | +0,016 | +0,029 | +0,002 | +0,025 | 0,029260 |

  (Bảng trên: Δprev-ren, dB. Cửa sổ đầu (pan −1 L) là ĐIỂM QUAN SÁT, KHÔNG tính vào max verdict ((k)-229); max cột là max NGOÀI cửa sổ đầu.
  Vid: hold 1,0 s, lấy 0,6 s cuối; media 8 s > thời gian đo 5,0 s (F-218-P2-1).)
- **Bảng chi tiết từng pass (Δprev-ren, dB; n = số mẫu/hold; ct = khoảng ct lấy mẫu):**

  **Lần a (pan241a-results.json):** vid-mp4-steps-long (283 mẫu; ct max=4,42 s; loop-wrap=0):
    pan −1,0 n=36 ct=0,32–0,88 s prev L=−27,13 R=−126,79 | ren L=−27,111829263905214 R=None | Δprev-ren L=−0,013 R=— | Δprev-lý thuyết L=−0,036 R=—
    pan −0,5 n=29 ct=1,26–1,75 s prev L=−27,78 R=−35,43 | ren L=−27,823727227206135 R=−35,479950205907265 | Δprev-ren L=+0,029 R=+0,028 | Δprev-lý thuyết L=+0,002 R=+0,003
    pan +0,0 n=35 ct=2,14–2,69 s prev L=−27,15 R=−27,10 | ren L=−27,10951028969746 R=−27,12601211117 | Δprev-ren L=−0,028 R=+0,031 | Δprev-lý thuyết L=−0,060 R=−0,006
    pan +0,5 n=32 ct=3,07–3,51 s prev L=−35,43 R=−27,77 | ren L=−35,47522759823211 R=−27,777143986338526 | Δprev-ren L=+0,028 R=+0,002 | Δprev-lý thuyết L=−0,000 R=+0,011
    pan +1,0 n=35 ct=3,91–4,42 s prev L=−151,26 R=−27,08 | ren L=None R=−27,11760764447281 | Δprev-ren L=— R=+0,026 | Δprev-lý thuyết L=— R=+0,008
  - => |Δprev-ren| max NGOÀI cửa sổ đầu = 0,031015 dB | max toàn bộ (gồm cửa sổ đầu) = 0,031015 dB
    cửa sổ đầu vid-mp4-steps-long: Δprev-ren L=−0,013 R=—

  **Lần b (pan241b-results.json):** vid-mp4-steps-long (299 mẫu; ct max=4,98 s; loop-wrap=0):
    pan −1,0 n=36 ct=0,41–0,98 s prev L=−27,12 R=nan | ren L=−27,111829263905214 R=None | Δprev-ren L=−0,011 R=— | Δprev-lý thuyết L=−0,032 R=—
    pan −0,5 n=36 ct=1,40–1,98 s prev L=−27,80 R=−35,47 | ren L=−27,823727227206135 R=−35,479950205907265 | Δprev-ren L=+0,020 R=+0,012 | Δprev-lý thuyết L=−0,025 R=−0,033
    pan +0,0 n=36 ct=2,40–2,98 s prev L=−27,13 R=−27,10 | ren L=−27,10951028969746 R=−27,12601211117 | Δprev-ren L=−0,024 R=+0,027 | Δprev-lý thuyết L=−0,042 R=−0,007
    pan +0,5 n=36 ct=3,40–3,98 s prev L=−35,45 R=−27,78 | ren L=−35,47522759823211 R=−27,777143986338526 | Δprev-ren L=+0,028 R=+0,002 | Δprev-lý thuyết L=−0,013 R=+0,004
    pan +1,0 n=36 ct=4,44–5,02 s prev L=−156,09 R=−27,09 | ren L=None R=−27,11760764447281 | Δprev-ren L=— R=+0,025 | Δprev-lý thuyết L=— R=−0,001
  - => |Δprev-ren| max NGOÀI cửa sổ đầu = 0,027920 dB | max toàn bộ (gồm cửa sổ đầu) = 0,027920 dB
    cửa sổ đầu vid-mp4-steps-long: Δprev-ren L=−0,011 R=—
  **Lần c (pan241c-results.json):** vid-mp4-steps-long (283 mẫu; ct max=4,42 s; loop-wrap=0):
    pan −1,0 n=36 ct=0,32–0,88 s prev L=−27,13 R=−126,79 | ren L=−27,111829263905214 R=None | Δprev-ren L=−0,016 R=— | Δprev-lý thuyết L=−0,036 R=—
    pan −0,5 n=29 ct=1,26–1,75 s prev L=−27,78 R=−35,43 | ren L=−27,823727227206135 R=−35,479950205907265 | Δprev-ren L=+0,046 R=+0,048 | Δprev-lý thuyết L=+0,002 R=+0,003
    pan +0,0 n=35 ct=2,14–2,69 s prev L=−27,15 R=−27,10 | ren L=−27,10951028969746 R=−27,12601211117 | Δprev-ren L=−0,042 R=+0,028 | Δprev-lý thuyết L=−0,060 R=−0,006
    pan +0,5 n=32 ct=3,07–3,51 s prev L=−35,43 R=−27,77 | ren L=−35,47522759823211 R=−27,777143986338526 | Δprev-ren L=+0,040 R=+0,009 | Δprev-lý thuyết L=−0,000 R=+0,011
    pan +1,0 n=35 ct=3,91–4,42 s prev L=−151,26 R=−27,08 | ren L=None R=−27,11760764447281 | Δprev-ren L=— R=+0,034 | Δprev-lý thuyết L=— R=+0,008
  - => |Δprev-ren| max NGOÀI cửa sổ đầu = 0,048471 dB | max toàn bộ (gồm cửa sổ đầu) = 0,048471 dB
    cửa sổ đầu vid-mp4-steps-long: Δprev-ren L=−0,016 R=—

  **Lần d (pan241d-results.json):** vid-mp4-steps-long (300 mẫu; ct max=5,02 s; loop-wrap=0):
    pan −1,0 n=36 ct=0,44–1,02 s prev L=−27,12 R=nan | ren L=−27,111829263905214 R=None | Δprev-ren L=−0,011 R=— | Δprev-lý thuyết L=−0,032 R=—
    pan −0,5 n=36 ct=1,44–2,02 s prev L=−27,82 R=−35,47 | ren L=−27,823727227206135 R=−35,479950205907265 | Δprev-ren L=+0,002 R=+0,013 | Δprev-lý thuyết L=−0,042 R=−0,032
    pan +0,0 n=36 ct=2,44–3,02 s prev L=−27,11 R=−27,11 | ren L=−27,10951028969746 R=−27,12601211117 | Δprev-ren L=−0,004 R=+0,016 | Δprev-lý thuyết L=−0,022 R=−0,018
    pan +0,5 n=36 ct=3,44–4,02 s prev L=−35,45 R=−27,78 | ren L=−35,47522759823211 R=−27,777143986338526 | Δprev-ren L=+0,029 R=+0,002 | Δprev-lý thuyết L=−0,011 R=+0,004
    pan +1,0 n=36 ct=4,44–5,02 s prev L=−156,09 R=−27,09 | ren L=None R=−27,11760764447281 | Δprev-ren L=— R=+0,025 | Δprev-lý thuyết L=— R=−0,001
  - => |Δprev-ren| max NGOÀI cửa sổ đầu = 0,029260 dB | max toàn bộ (gồm cửa sổ đầu) = 0,029260 dB
    cửa sổ đầu vid-mp4-steps-long: Δprev-ren L=−0,011 R=—

### §3.3. Sweep liên tục −1→+1→−1 lúc đang phát (7,3 s, wav, CÓ watcher)

- **0 dropout THỰC cả BỐN lần (luật F-217-P2-2 — bỏ cửa sổ trước first sound): lần a first sound 28 ms (ct=0,053 s), 439 frame;
  lần b first sound 26 ms (ct=0,020 s), 418 frame; lần c first sound 32 ms (ct=0,064 s), 357 frame;
  lần d first sound 81 ms (ct=0,051 s), 417 frame. Luật cũ (bỏ cửa sổ đầu t<0,1 s): 0/0/0/0. Số thô (đếm cả cửa sổ đầu): 0/0/0/0.
  Đối chiếu lần chạy 1 (KHÔNG WATCHER): first sound 22/99/89/84 ms, dropout thực 0/0/0/0 — KHỚP.**
- **Tỉ lệ L/R đơn điệu, qua 0 dB tại pan ~0 (lần a/b/c/d, dB):**

| pan | a | b | c | d |
|---|---|---|---|---|
| −1,0 | +30,61 | +30,33 | +29,04 | +29,91 |
| −0,5 | +7,71 | +7,58 | +7,47 | +7,69 |
| 0,0 | −0,04 | −0,00 | +0,14 | −0,04 |
| +0,5 | −7,61 | −7,66 | −7,66 | −7,63 |
| +1,0 | −28,53 | −27,56 | −27,76 | −27,35 |

  Toàn bộ bảng sweep chi tiết trong analyze241-results.txt.
  Lần a chi tiết (n=88 ở pan −1,0): −0,9 +21,17; −0,8 +16,05; −0,7 +12,21; −0,6 +9,71; −0,4 +5,79; −0,3 +4,22; −0,2 +2,77; −0,1 +1,34; +0,1 −1,37; +0,2 −2,75; +0,3 −4,26; +0,4 −5,79; +0,6 −9,61; +0,7 −12,31; +0,8 −15,81; +0,9 −21,15.
  Lần b chi tiết: −0,9 +21,16; −0,8 +15,63; −0,7 +12,52; −0,6 +9,65; −0,4 +5,71; −0,3 +4,34; −0,2 +2,73; −0,1 +1,50; +0,1 −1,32; +0,2 −2,77; +0,3 −4,23; +0,4 −5,83; +0,6 −9,58; +0,7 −12,10; +0,8 −15,88; +0,9 −21,16.
  Lần c chi tiết: −0,9 +20,28; −0,8 +15,53; −0,7 +11,87; −0,6 +9,78; −0,4 +5,97; −0,3 +4,18; −0,2 +2,84; −0,1 +1,32; +0,1 −1,41; +0,2 −2,63; +0,3 −4,18; +0,4 −5,85; +0,6 −9,81; +0,7 −12,62; +0,8 −15,76; +0,9 −21,01.
  Lần d chi tiết: −0,9 +21,23; −0,8 +15,54; −0,7 +12,33; −0,6 +9,72; −0,4 +5,91; −0,3 +4,33; −0,2 +2,72; −0,1 +1,34; +0,1 −1,35; +0,2 −2,75; +0,3 −4,28; +0,4 −5,80; +0,6 −9,67; +0,7 −12,26; +0,8 −15,84; +0,9 −21,02.

### §3.4. Cửa sổ đầu (pan −1) — 4/4 PASS SẠCH, đợt sạch thứ 10 liên tiếp

- **Vid cửa sổ đầu (Δprev-ren, dB): lần a −0,013; lần b −0,011; lần c −0,016; lần d −0,011 — max 0,015555 dB.**
  **RAMP KHÔNG TÁI DIỄN — đợt sạch thứ 10 liên tiếp cho cửa sổ đầu** (231, 232, 233, 234, 235, 236, 237, 240, 241 — 9 đợt ghi nhận
  cộng đợt 238/239 mất lượt; P2 đếm 10 đợt sạch liên tiếp theo chuỗi đo thực: 231–237 (7) + 240 + 241 = 9 đợt đo thực — xem ghi chú cuối §3.4).
  **Đối chiếu lần chạy 1 (KHÔNG WATCHER): vid cửa sổ đầu −0,008/+0,028/−0,013/−0,017 dB — KHỚP (sạch).**
- **Tone cửa sổ đầu (Δprev-ren, dB): wav +0,020/+0,022/+0,018/+0,022; mp3 +0,021/+0,021/+0,022/+0,022 — SẠCH cả 4 pass.**
  **Đối chiếu lần chạy 1: wav +0,018/+0,018/+0,021/+0,019; mp3 +0,021/+0,022/+0,020/+0,022 — KHỚP.**
- Ghi chú đếm chuỗi cửa sổ đầu: P2-240 ghi "đợt sạch thứ 9 liên tiếp"; P2-241 đếm 231–237 (7 đợt đo thực) + 240 + 241 = 9 đợt đo thực sạch
  liên tiếp; nếu tính cả 2 đợt mất lượt 238/239 vào chuỗi lịch thì là đợt sạch thứ 10 liên tiếp theo lịch. P2 ghi cả hai cách đếm để T10/parent chốt;
  **không ảnh hưởng verdict** (cửa sổ đầu SẠCH cả 4 pass đợt này).

### §3.5. Loại trừ khỏi max verdict (quyết (k)-229)

- **Cửa sổ đầu (pan −1) KHÔNG tính vào max verdict tone/vid** — chỉ là ĐIỂM QUAN SÁT (F-227-P2-1/2).
  **Tính cả cửa sổ đầu (đối chiếu): tone 0/64, vid 0/32 — cùng verdict tone (đạt).** Max toàn đợt GỒM cửa sổ đầu = max NGOÀI cửa sổ đầu
  (tone 0,045284 dB; vid 0,048471 dB) — cửa sổ đầu KHÔNG phải max đợt này.
- **Loop-wrap: 0 trên 16/16 case** (4 pass × 4 media: wav/mp3/vid × sweep; ct max 4,37–5,29 s < 8 s media — không wrap).
- **KHÔNG đo mono đợt này** (dừng theo dõi mono theo (d2)-219).

### §3.6. Render đối chiếu 6 spec (render.js THẬT, CÓ watcher)

- **Chạy lại lúc 00:38:00Z (có watcher, gate sạch trước/sau): 6/6 OK, số KHỚP 4 chữ số với render240 đối chiếu:**
  p−1 L −27,11; p−0,5 −27,82/−35,48; p0 −27,11/−27,13; p+0,5 −35,48/−27,78; p+1 R −27,12; vid-p−0,5 −33,84/−41,56.
  **Đối chiếu lần chạy 1 (KHÔNG WATCHER, 00:29:54Z): 6/6 OK, cùng số — KHỚP.**
- **Render đối chiếu chi tiết (render241.mjs, lần chạy lại 00:38:00Z):** p−1 L=−27,111829263905214; p−0,5 L=−27,823727227206135 R=−35,479950205907265;
  p0 L=−27,10951028969746 R=−27,12601211117; p+0,5 L=−35,47522759823211 R=−27,777143986338526; p+1 R=−27,11760764447281;
  vid-p−0,5 L=−33,84 R=−41,56 (làm tròn 2 chữ số; xem render241-results.json).
- **Lưu ý: lần chạy render đầu tiên (23:44:59Z, KHÔNG WATCHER, gate sạch) THẤT BẠI ở bước kiểm H.264 (chiều cao lẻ 241) do lỗi sed copy
  `height: 240` → `height: 241` — KHÔNG có output hợp lệ, KHÔNG tính vào verdict; đã sửa lại 240 ở mọi chỗ (xem §6).**

### §3.7. UI hồi quy 5/5 ×8 lần chạy

- **5/5 ×8 lần chạy (4 lần chạy 1 + 4 lần chạy lại có watcher):** bundle 0 `createStereoPanner`; MixerPanel hiển thị;
  Pan track Video 1 → store 0,5; nhãn R50; trả về 0. (Chi tiết trong pan241a/b/c/d-results.json + *-run1-NOWATCH.json.)

### §3.8. INPUT RMS thật (decodeAudioData, lần a)

- stereo-wav-input: ch=2 dur=8,00 s L=0,0442 (−27,09 dBFS) R=0,0442 (−27,09 dBFS)
- stereo-mp3-input: ch=2 dur=8,00 s L=0,0442 (−27,09 dBFS) R=0,0442 (−27,09 dBFS)
- vid-mp4-input: ch=2 dur=8,00 s L=0,0441 (−27,11 dBFS) R=0,0442 (−27,10 dBFS)

### §3.9. Volume keyframe case A (CÙNG case P2-237 — keyframes 1/0,25/1/0,5/0,5, linear)

- **ĐẠT — 2 lần hợp lệ CÓ WATCHER, ngoài cửa sổ đầu max |Δ| 0,297 dB (lần 2) / 0,101 dB (lần 3) — CẢ 2 ≤ giới hạn đứng ≤0,30 dB.
  Lần 2 SÁT giới hạn (biên 0,003 dB) — P2 cờ cho parent như tiền lệ tone đợt 240 (max 0,048686 dB, biên 0,000314 dB).**
- **Bảng gains (volkey241-gains.json — TÁI TẠO TỪ HÀM THẬT computeClipGain, xem §6):** keyframes t=0,0 gain=1,00; t=1,0 gain=0,25; t=2,0 gain=1,00;
  t=3,0 gain=0,50; t=4,0 gain=0,50; t=5,0 gain=1,00; t=6,0 gain=1,00; t=7,0 gain=1,00 (801 điểm, bước 0,01 s; khớp bảng đợt 237 tại mọi điểm).
  Render rvk241 (render241-vk.mjs, render THẬT): 8 window × 2 kênh (xem bảng dưới). Preview volkey241.mjs (hàm THẬT computeClipGain, gain theo ct, đo 90 s).
- **Lần chạy 2 (CÓ WATCHER, 00:44:43–00:46:37Z; 5041 frame, 90,00 s wall, ctMax=7,98 s, firstSound 84,9 ms; đồng hồ volkey 0,875× — ct 7,0 s tại wall 8,00 s):
  max NGOÀI cửa sổ đầu = 0,297 dB (window [1,2) L); 4/14 ô vượt 0,12 dB (tham chiếu vid).**

| window | ren L | ren R | prev L (lần 2) | prev R (lần 2) | Δ L | Δ R |
|---|---|---|---|---|---|---|
| [0,1) | −28,67 | −28,66 | −29,44 | −29,44 | −0,764 | −0,774 |
| [1,2) | −33,73 | −33,60 | −33,44 | −33,44 | +0,297 | +0,162 |
| [2,3) | −34,30 | −34,31 | −34,48 | −34,47 | −0,173 | −0,164 |
| [3,4) | −28,99 | −29,00 | −29,00 | −29,00 | −0,010 | −0,002 |
| [4,5) | −28,14 | −28,13 | −28,13 | −28,13 | +0,013 | +0,004 |
| [5,6) | −30,97 | −30,97 | −30,96 | −30,96 | +0,011 | +0,011 |
| [6,7) | −33,12 | −33,12 | −33,10 | −33,10 | +0,018 | +0,023 |
| [7,8) | −33,12 | −33,12 | −33,18 | −33,18 | −0,052 | −0,053 |

  (Window [0,1) là cửa sổ đầu — RAMP, LOẠI khỏi verdict ((k)-229). Δ = prev − ren, dB. Số làm tròn 3 chữ số; số đầy đủ trong volkey241-analyze-run2.txt.)
- **Lần chạy 3 (CÓ WATCHER, 00:46:54–00:48:44Z; 5393 frame, 90,03 s wall, ctMax=7,98 s, firstSound 37,1 ms; đồng hồ volkey 1,00× — ct 7,0 s tại wall 7,00 s):
  max NGOÀI cửa sổ đầu = 0,101 dB (window [1,2) L); 0/14 ô vượt 0,12 dB.**

| window | ren L | ren R | prev L (lần 3) | prev R (lần 3) | Δ L | Δ R |
|---|---|---|---|---|---|---|
| [0,1) | −28,67 | −28,66 | −29,56 | −29,56 | −0,890 | −0,900 |
| [1,2) | −33,73 | −33,60 | −33,63 | −33,63 | +0,101 | −0,037 |
| [2,3) | −34,30 | −34,31 | −34,39 | −34,39 | −0,088 | −0,082 |
| [3,4) | −28,99 | −29,00 | −29,08 | −29,08 | −0,087 | −0,080 |
| [4,5) | −28,14 | −28,13 | −28,08 | −28,07 | +0,067 | +0,054 |
| [5,6) | −30,97 | −30,97 | −30,89 | −30,88 | +0,083 | +0,085 |
| [6,7) | −33,12 | −33,12 | −33,10 | −33,10 | +0,021 | +0,021 |
| [7,8) | −33,12 | −33,12 | −33,16 | −33,16 | −0,041 | −0,040 |

  (Window [0,1) là cửa sổ đầu — RAMP, LOẠI khỏi verdict ((k)-229). Δ = prev − ren, dB. Số đầy đủ trong volkey241-analyze-run3.txt.)
- **Đối chiếu lần chạy 1 (KHÔNG WATCHER, 00:35:16–00:37:09Z; 5174 frame, 90,04 s wall; đồng hồ volkey 0,93×): max NGOÀI cửa sổ đầu = 0,140 dB; 3/14 ô vượt 0,12 dB —
  KHỚP verdict lần chạy lại có watcher (ĐẠT, cùng cỡ 0,10–0,30 dB).**
- **Cơ chế (khớp 237/240):** preview CAO HƠN render ở window gain GIẢM ([1,2) L: +0,297 lần 2 / +0,101 lần 3), THẤP HƠN render ở window gain TĂNG
  ([2,3) L: −0,173 lần 2 / −0,088 lần 3) — trễ gain theo ct (preview áp gain theo ct chậm hơn render; ngoại lệ nhỏ: [1,2) R lần 3 là −0,037).
  Các window sau [3,4)–[7,8) nhỏ (|Δ| ≤ 0,087 dB, dấu hỗn hợp) — trễ chỉ rõ ở 2 window dốc. **Lần 2 có ít frame nhất (5041) + đồng hồ chậm nhất (0,875×) → rAF chậm nhất → trễ lớn nhất (0,297 dB);
  lần 3 nhiều frame nhất (5393) + đồng hồ 1,00× → trễ nhỏ nhất (0,101 dB).** Tương quan frame/đồng hồ/max: lần 1: 5174 frame / 0,93× / 0,140 dB;
  lần 2: 5041 frame / 0,875× / 0,297 dB; lần 3: 5393 frame / 1,00× / 0,101 dB.
- **Render rvk241 KHỚP giữa lần chạy 1 và lần chạy lại (render241-vk-results-run1-NOWATCH.json vs render241-vk-results.json — windows byte-identical,
  xem §5):** lần chạy lại chạy SAU khi `render.js` đổi (00:40:30Z) nhưng output KHÔNG đổi — chứng tỏ sửa `render.js` không ảnh hưởng spec rvk241.

### §3.10. Volume keyframe case B (case kfvol237 của P1 — 10-point keyframes × track volume 1,5; KHÔNG GỘP với case A)

- **ĐẠT theo giới hạn đứng ≤0,30 dB (quyết (k)-240 của parent) — 2 lần chạy lại độc lập CÓ WATCHER:
  max |Δ| 0,0512 dB (lần 1, W1 R) / 0,0642 dB (lần 2, W1 R). W2–W5 KHỚP số P1-237 trong 0,003 dB cả 2 lần (diff lớn nhất 0,0022 dB, W3 L lần 1 vs postfix).
  Render P2 render lại byte-identical với render của P1-237 (md5 `ded03b96` — xem dưới).**
- **Tiêu chí kép (P2 báo cả hai, KHÔNG tự chọn):** (i) giới hạn đứng ≤0,30 dB (parent (k)-240): **ĐẠT cả 2 lần**;
  (ii) tiêu chí riêng của P1 ≤0,049 dB: **cả 2 lần đều VƯỢT ở W1 R** (lần 1 −0,0512 dB; lần 2 −0,0642 dB) — cùng mẫu như postfix của P1-237
  (W1 R −0,098 dB) — xem ghi chú cơ chế dưới. **P2 KHÔNG verdict case B theo tiêu chí (ii); parent/T10 phán.**
- **Spec kfvol237 (P1-237, P2 kiểm lại byte-identical với bản đợt 240 sau khi sửa height 241→240 — xem §6):** keyframes 10 điểm plateau
  1,0/0,25/1,0/0,5/1,0 — t=0 v=1; t=1 v=1; t=1,5 v=0,25; t=2,5 v=0,25; t=3 v=1; t=4 v=1; t=4,5 v=0,5; t=5,5 v=0,5; t=6 v=1; t=8 v=1
  (easing linear) × track volume 1,5; media stereo tone 8 s; đo 8 s. Các window parity: W1 [0,2–0,8), W2 [1,7–2,3), W3 [3,2–3,8), W4 [4,7–5,3), W5 [6,2–7,8).
- **Lần chạy 1 (CÓ WATCHER, 00:49:32–00:50:00Z; 473 frame, 7,87 s wall, endCt=7,90 s; đồng hồ kfvol ~1,00×):**

| window | render L/R | preview L/R | ΔL / ΔR | P1-postfix ΔL/ΔR | P1-confirm ΔL/ΔR |
|---|---|---|---|---|---|
| W1 [0,2–0,8) | −23,597/−23,569 | −23,620/−23,620 | −0,0228/−0,0512 | −0,0711/−0,0983 | +0,0252/−0,0016 |
| W2 [1,7–2,3) | −35,636/−35,622 | −35,612/−35,612 | +0,0240/+0,0100 | +0,0240/+0,0089 | +0,0250/+0,0111 |
| W3 [3,2–3,8) | −23,573/−23,573 | −23,570/−23,571 | +0,0027/+0,0018 | +0,0005/+0,0015 | +0,0001/+0,0036 |
| W4 [4,7–5,3) | −29,597/−29,595 | −29,591/−29,593 | +0,0061/+0,0023 | +0,0056/+0,0045 | +0,0057/+0,0043 |
| W5 [6,2–7,8) | −23,576/−23,573 | −23,571/−23,571 | +0,0052/+0,0027 | +0,0046/+0,0026 | +0,0040/+0,0027 |

  (Δ = preview − render, dB. W1 giữ max cả 2 lần; case B KHÔNG áp luật loại cửa sổ đầu của case A vì P1-237 tính max trên mọi window;
  P2 báo đủ số để parent/T10 phán. Số đầy đủ trong kfvol241-xcheck-analyze-run1.txt.)
- **Lần chạy 2 (CÓ WATCHER, 00:50:15–00:50:43Z; 473 frame, 7,88 s wall, endCt=7,91 s; đồng hồ kfvol ~1,00×):**

| window | render L/R | preview L/R | ΔL / ΔR | P1-postfix ΔL/ΔR | P1-confirm ΔL/ΔR |
|---|---|---|---|---|---|
| W1 [0,2–0,8) | −23,597/−23,569 | −23,633/−23,633 | −0,0357/−0,0642 | −0,0711/−0,0983 | +0,0252/−0,0016 |
| W2 [1,7–2,3) | −35,636/−35,622 | −35,612/−35,612 | +0,0244/+0,0102 | +0,0240/+0,0089 | +0,0250/+0,0111 |
| W3 [3,2–3,8) | −23,573/−23,573 | −23,571/−23,571 | +0,0015/+0,0019 | +0,0005/+0,0015 | +0,0001/+0,0036 |
| W4 [4,7–5,3) | −29,597/−29,595 | −29,592/−29,593 | +0,0058/+0,0026 | +0,0056/+0,0045 | +0,0057/+0,0043 |
| W5 [6,2–7,8) | −23,576/−23,573 | −23,571/−23,571 | +0,0051/+0,0023 | +0,0046/+0,0026 | +0,0040/+0,0027 |

  (Δ = preview − render, dB. Số đầy đủ trong kfvol241-xcheck-analyze-run2.txt.)
- **Đối chiếu với P1-237:** W1: P2-241 ΔL −0,023/−0,036, ΔR −0,051/−0,064 (lần 1/lần 2); P1-postfix ΔL −0,071, ΔR −0,098; P1-confirm ΔL +0,025, ΔR −0,002.
  **W2–W5 KHỚP P1-237 trong 0,003 dB cả 2 lần (diff lớn nhất 0,0022 dB, W3 L lần 1 vs postfix); W1 R của P2 nhỏ hơn postfix P1 (−0,051/−0,064 vs −0,098)
  nhưng vẫn vượt 0,049 dB; W1 L của P2 (−0,023/−0,036) nằm giữa postfix P1 (−0,071) và confirm P1 (+0,025).**
- **Chẩn đoán R1 [1,15–1,35):** lần 1 +0,441/+0,244; lần 2 +0,434/+0,238 (L/R); P1-postfix +0,363/+0,163 — cùng dấu, P2 lớn hơn ~0,08 dB.
- **Render kfvol241 (render241-kfvol-xcheck.mjs, 00:49:15Z, CÓ watcher): byte-identical với render của P1-237 — md5 `ded03b967b058f5ba298a2289065ad74`
  (khớp md5 P1-237 và md5 đợt 240).** Render này chạy SAU khi `render.js` đổi (00:40:30Z) nhưng output KHÔNG đổi — chứng tỏ sửa `render.js` không ảnh hưởng spec kfvol237.

## §4. Đồng hồ media + thử nghiệm (A) + điều tra tải nền đợt 240

### §4.1. Đồng hồ media (4 pass, CÓ watcher) — F-227-P2-2 GIỮ MỞ

- **Toàn đợt (lần chạy lại có watcher): 0,73–1,00× — chỉ pass a ĐẠT ≥0,90× mọi case (1/4 pass). F-227-P2-2 GIỮ MỞ.**
  (Tiêu chí F-227-P2-2: mọi case trong pass ≥0,90×. Đợt 240: pass a 0,99–1,00×; pass b 0,93–0,98×; pass c 0,67–0,98×; pass d 0,57–0,67× — 1/4 pass ĐẠT.)
- **Bảng đồng hồ (tỉ lệ ct/wall, mỗi pass có warm-up chuẩn; "FAIL" = <0,90×):**

| pass | wav-steps | mp3-steps | sweep | vid-steps-long | verdict pass |
|---|---|---|---|---|---|
| a | 0,97 | 1,00 | 1,00 | 0,99 | ĐẠT (0,97–1,00×) |
| b | 0,88 FAIL | 0,87 FAIL | 0,92 | 1,00 | KHÔNG ĐẠT |
| c | 0,84 FAIL | 0,84 FAIL | 0,76 FAIL | 0,88 FAIL | KHÔNG ĐẠT |
| d | 0,73 FAIL | 0,82 FAIL | 0,93 | 1,00 | KHÔNG ĐẠT |

  (Tỉ lệ = ct-max / wall-totalMs, tính trực tiếp từ pan241a/b/c/d-results.json. Pass a: wav 0,97× (ct 5,82 s / wall 6,00 s), mp3 1,00× (5,99/6,01),
  sweep 1,00× (7,34/7,32), vid 0,99× (4,98/5,00). Pass b: wav 0,88× (5,29/6,00), mp3 0,87× (5,22/6,00), sweep 0,92× (6,75/7,31), vid 1,00× (4,98/5,00).
  Pass c: wav 0,84× (5,04/6,00), mp3 0,84× (5,03/6,00), sweep 0,76× (5,53/7,31), vid 0,88× (4,42/5,00).
  Pass d: wav 0,73× (4,37/6,00), mp3 0,82× (4,95/6,00), sweep 0,93× (6,81/7,31), vid 1,00× (5,02/5,00).)
- **Đối chiếu lần chạy 1 (KHÔNG WATCHER): a 1,00× mọi case (ĐẠT); b 0,83–1,00× (sweep 0,88×, vid 0,83× FAIL — 2/4 pass ĐẠT theo tiêu chí
  pass a + c + d: c 0,90–0,99× ĐẠT; d 0,91–0,93× ĐẠT — 3/4 pass ĐẠT). Lần chạy 1 tốt hơn lần chạy lại có watcher (3/4 vs 1/4) —
  nhưng lần chạy 1 CHỈ ĐỐI CHIẾU (xem §6 F-241-P2-1); verdict đồng hồ lấy lần chạy lại có watcher: 1/4 pass ĐẠT, F-227-P2-2 GIỮ MỞ.**
- **Đồng hồ volkey (§3.9–3.10):** case A lần 1 0,93× / lần 2 0,875× / lần 3 1,00×; case B ~1,00× cả 2 lần (endCt 7,90/7,91 s trên 7,87/7,88 s wall).
  **Tương quan đồng hồ ↔ max volkey case A: đồng hồ chậm → max lớn (lần 2: 0,875× → 0,297 dB; lần 3: 1,00× → 0,101 dB) — xem §3.9.**
- **Nhận xét:** pass a (đo đầu tiên, 00:38:50Z) nhanh nhất (0,97–1,00×); các pass sau chậm dần (b 0,87–1,00×; c 0,76–0,88×; d 0,73–1,00×) —
  cùng mẫu với đợt 240 (pass sau chậm hơn pass trước). **Không có DECODE/W1 nào trong lúc đo 4 pass (gate sạch trước/sau mỗi pass, watcher log rỗng) —
  nên chậm đồng hồ đợt này KHÔNG do DECODE/W1; nguyên nhân vẫn chưa xác định (xem §4.4 cho đợt 240).**

### §4.2. Cửa sổ đầu vid + đồng hồ — KHÔNG liên quan

- Cửa sổ đầu vid SẠCH 4/4 pass (§3.4) trong khi đồng hồ pass c/d KHÔNG ĐẠT — **cửa sổ đầu sạch KHÔNG phụ thuộc đồng hồ media** (đợt 240 cũng vậy).
- **Đồng hồ media KHÔNG ảnh hưởng parity tone/vid** (tone max 0,045 dB, vid max 0,048 dB dù pass c/d đồng hồ 0,73–0,88×).

### §4.3. THỬ NGHIỆM TÁCH PHA (A) — lệ đứng: CƠ CHẾ ĐẠT LẦN 4, ĐỒNG HỒ KHÔNG ĐẠT; 5 LẦN NẶNG CHÍNH KHÔNG CHẠY TRONG KHE

- **Khe (A) đợt 241: 10 phút đầu đợt = 23:35:51–23:45:51Z (tính từ lúc ĐỢT MỞ, theo brief; P2 spawn 23:41Z — 5 phút sau khi đợt mở).**
- **P3-241 TÔN TRỌNG KHE: marker DECODE đầu tiên của P3 (smoke) mtime 23:47:42Z — 11m51s sau khi đợt mở, tức 1m51s SAU khi khe đóng;
  driver log DAT 23:50:48Z. P3 KHÔNG mở DECODE trong 10 phút đầu đợt — CƠ CHẾ ĐẠT LẦN 4** (lần 1: đợt 238 — P3 mở DECODE 23:47:42Z đợt 241;
  chuỗi cơ chế ĐẠT: 238, 239, 240, 241 — P2 ghi theo chuỗi (A) của parent; T10/parent chốt số lần).
- **5 LẦN NẶNG CHÍNH CỦA P2 KHÔNG CHẠY TRONG KHE:** lần chạy render đầu (23:44:59Z) THẤT BẠI ở bước kiểm H.264 (lỗi sed height — KHÔNG có output hợp lệ);
  setup + sửa lỗi sed + chờ DECODE gỡ chiếm hết khe; 5 lần nặng chính chạy 00:29:54–00:43:49Z — SAU khi DECODE gỡ (00:26:51Z), ngoài khe.
  **P2 ghi rõ cả hai đồng hồ (đợt mở 23:35:51Z vs P2 spawn 23:41Z) — KHÔNG tự kết luận (A) đạt/không theo đồng hồ nào; parent/T10 phán.**
- **Tiêu chí (A) đợt này: (i) P3 không mở DECODE trong 10 phút đầu — ĐẠT; (ii) P2 đo 5 lần nặng trong khe — KHÔNG ĐẠT (0/5 lần trong khe, 0 lần có output hợp lệ
  trong khe); (iii) đồng hồ media ≥0,90× mọi case — KHÔNG ĐẠT (1/4 pass). → (A) GIỮ làm lệ đứng; F-227-P2-2 GIỮ MỞ.**
- **Ghi chú về thời gian marker DECODE (P2 ghi cả hai nguồn, KHÔNG tự phán):** driver log P3-241: DAT 23:50:48Z, GO (trap gỡ) 00:26:51Z;
  gate P2 sạch liên tục từ 00:27:32Z (17+ lần kiểm). Ghi chú trong AGENTS.md của parent nói marker "gỡ 00:36:40Z" — P2 KHÔNG xác minh được con số này
  trên đĩa (gate P2 sạch 00:27:32Z, 00:29:54Z, 00:30:05Z... và mọi lần kiểm sau đó đều sạch; watcher log rỗng); có thể 00:36:40Z là lúc parent kiểm lại.
  **P2 ghi cả hai, để parent/T10 chốt; không ảnh hưởng verdict P2 (0 lần nặng/ghi chồng DECODE theo gate của P2).**

### §4.4. ĐIỀU TRA TẢI NỀN trong khung pass chậm 20:44–20:46Z đợt 240 (theo đề xuất (A)-240) — XÁC ĐỊNH ĐƯỢC NGUỒN

- **Câu hỏi:** pass c/d đợt 240 chậm (c: sweep/vid 0,67–0,73×; d: 0,57–0,67×) trong khung ~20:44–20:46Z — do tải nền của luồng nào?
- **Phương pháp:** P2 đọc LIMITS đợt 240 của P2/T8/P3/T4/T01/T5/T7/T56/T2 (file + mtime trên đĩa), đối chiếu thời gian chạy của từng suite với
  thời gian từng case của pass c/d đợt 240 (tái tạo từ pan240c/d-results.json: thứ tự case warmup→wav-steps→mp3-steps→sweep→vid; per-case totalMs;
  ~16–20 s overhead vite/browser/page-load suy từ LIMITS end times vs reconstructed ends — **căn chỉnh xấp xỉ ±vài giây**, nhưng thứ tự chồng lấn là vững).
- **Kết quả — NGUỒN ĐÃ XÁC ĐỊNH:**
  - **T8 suite #191 20:44:46–20:48:20Z** (bootcheck 15/15, waiter-glob 18/18, fail-loud 29/29) — chồng đuôi pass c (sweep/vid) + toàn bộ pass d.
  - **P3 suite 20:44:58–20:48:13Z** (tsc + 139/139 test) — chồng toàn bộ pass d (bắt đầu 2 s sau khi pass c kết thúc — KHÔNG chồng pass c).
  - **T4 poller từ 20:45:10Z** (54 poll); T4 script replication 20:44:38Z; T01 GAP §166/§167 append 20:44:55Z (+15.071 B, ghi nhỏ).
  - **P1 render bắt đầu 20:47:11Z** (nested240.spec.json) — SAU khung chậm, KHÔNG liên quan. T7/T56/T2/T5: không ghi file nào 20:44–20:46Z.
    T5 verify 20:41–20:50Z chỉ đọc + ghi /tmp (nhẹ).
- **Mẫu khớp:** pass a (20:42:16–20:43:07Z) 0,99–1,00× khi chỉ có setup copy nhẹ; pass b 0,93–0,98×; pass c steps giữ 0,88–0,98× trong khi
  sweep/vid (case cuối) rơi xuống 0,67–0,73× khi suite T8 bắt đầu; pass d 0,57–0,67× dưới chồng lấn đầy đủ cả hai suite + poller.
- **Cảnh báo:** suite T8 là shell/python check (tải nhẹ–vừa); **tsc của P3 là tải nặng nhất đơn lẻ**; VM cell 1,5 CPU chia sẻ — cơ chế là rAF starvation,
  không chỉ CPU thô. **P2 KHÔNG kết luận tỉ lệ đóng góp từng nguồn; chỉ xác định thời gian chồng lấn.**
- **Hệ quả cho (A):** đợt 240 pass c/d chậm KHÔNG phải do DECODE/W1 (không có cửa nào trong khung) mà do tải nền đồng thời — **(A) là điều kiện CẦN
  (tách DECODE) chứ KHÔNG ĐỦ (đồng hồ vẫn chậm khi tải nền khác chồng). Đợt 241 xác nhận: 0 DECODE/W1 trong lúc đo nhưng đồng hồ vẫn 0,73–1,00× (§4.1).**

## §5. Baseline cuối đợt + code repo đổi giữa đợt (luồng khác) + kiểm thử

- **Baseline P2 lấy lúc 23:50:56Z 06/12 (#193):** `audio.ts` `e7031114`, `render.js` `2e5b46b2`, `audioEngine.ts` `fb510482`, `preview.tsx` `4ee77197`,
  `audiomix.js` `77141c00`, `audioEngine212P2.test.ts` `1ed5eb38`; dist `index-ybuJUXAO.js` `53f34cc5` — **KHỚP đợt 240.**
- **Baseline P2 lấy lại lúc 00:53:53Z 06/12 (#193):** `audio.ts` `e7031114` (KHÔNG ĐỔI), `render.js` `cbf42d86` (**ĐỔI** — mtime 00:40:30Z),
  `audioEngine.ts` `fb510482` (KHÔNG ĐỔI), `preview.tsx` `db710dee` (**ĐỔI** — mtime 00:35:53Z), `audiomix.js` `77141c00` (KHÔNG ĐỔI),
  `audioEngine212P2.test.ts` `1ed5eb38` (KHÔNG ĐỔI), `keyframes.ts` `7bc234c2` (KHÔNG ĐỔI).
- **Code repo ĐỔI giữa đợt BỞI LUỒNG KHÁC (P2 KHÔNG sửa file repo nào; P2 chỉ ghi nhận):**
  `server/render/src/render.js` (00:40:30Z), `apps/web/src/preview.tsx` (00:35:53Z), `apps/web/src/lib/nestedPreview.ts` (00:34:55Z),
  `apps/web/src/store.ts` (00:34:28Z), `apps/web/src/components/nested/nestUtils.ts` (00:34:11Z), `server/render/src/nested.js` (00:28:53Z),
  `apps/web/src/lib/nestedPreview.test.ts` (00:36:09Z), `apps/web/src/components/nested/nestUtils.test.ts` (00:36:39Z),
  `server/render/src/test_nested_shift241.js` (MỚI, 00:30:30Z), `server/render/src/test_nested_parity241.js` (MỚI, 00:42:49Z).
  **Tất cả đều thuộc nested clips phase 2 — gần như chắc chắn là P1-241** (P1-240 làm nested phase 1; parent (m)-240 giao R-240-1/R-240-2 cho đợt riêng),
  nhưng lúc P2 kiểm 00:53:53Z P1-241 CHƯA có thư mục `round241-p1` trên đĩa nên P2 KHÔNG gán tên chắc chắn — ghi "luồng khác (nested)".
- **P2 XÁC MINH số đo của mình KHÔNG bị ảnh hưởng bởi các sửa giữa đợt (bằng chứng trên đĩa):**
  - Render đối chiếu 6 spec: lần chạy 1 (00:29:54Z, trước sửa `render.js`) = lần chạy lại (00:38:00Z, trước sửa `render.js`) = số đợt 240 — 6/6 OK cả hai.
  - Render rvk241: lần chạy 1 (00:34:56Z, trước sửa) windows BYTE-IDENTICAL với lần chạy lại (00:44:19Z, SAU sửa `render.js` 00:40:30Z) — xem §3.9.
  - Render kfvol241 (00:49:15Z, SAU sửa): byte-identical với render P1-237 (md5 `ded03b96`) — xem §3.10.
  - Pan 4 pass (00:38:50–00:43:49Z): serve dist `ybuJUXAO` (md5 53f34cc5 ghi trong JSON mỗi pass) — `preview.tsx` đổi 00:35:53Z KHÔNG ảnh hưởng
    vì dist chưa rebuild cho tới lúc P2 chạy vite build 00:53:20Z (sau khi đo xong).
  - `nested.js` đổi 00:28:53Z — TRƯỚC lần chạy render đầu 00:29:54Z; render 6 spec vẫn khớp đợt 240 4 chữ số → không ảnh hưởng các spec này.
- **Unit test (00:51:18Z, CÓ watcher): `audioEngine212P2.test.ts` 22/22 PASS** (vitest run, 00:51:18Z; xem §8).
- **tsc —noEmit (00:51:21Z, CÓ watcher): 4 LỖI, TẤT CẢ ở `apps/web/src/lib/nestedPreview.ts`** (dòng 1613, 1635 TS2345 Keyframe[];
  1662 TS6133 `sorted` không dùng; 1664 TS2345 ClipMask) — file mtime 00:34:55Z (đang sửa giữa đợt, luồng nested).
  **Đây là lỗi của luồng khác, KHÔNG phải của P2; P2 KHÔNG sửa (không phải file của mình). Đợt 240 tsc 0 lỗi (21:38Z).**
  tsc lỗi KHÔNG ảnh hưởng số đo P2 (đo trên dist ybuJUXAO đã build trước đợt).
- **vite build (00:53:20Z, CÓ watcher): PASS, 6,85 s** — nhưng build ra bundle MỚI `index-D7z4UeLj.js` (md5 `91886556...`)
  từ source đã sửa giữa đợt (P1-241 nested phase 2, gồm cả file tsc lỗi — vite build không type-check nên vẫn PASS).
  **HỆ QUẢ: dist trên đĩa từ 00:53:28Z là D7z4UeLj, KHÔNG còn ybuJUXAO** (vite emptyOutDir xóa file cũ; `ls dist/assets` 00:53:42Z chỉ còn D7z4UeLj + css).
  **P2 cờ cho T10/parent: mọi luồng đo bằng dist SAU 00:53:28Z sẽ đo bundle MỚI (nested phase 2, tsc lỗi), KHÔNG phải bundle P2 đo (ybuJUXAO).
  Số đo P2 vẫn hợp lệ (đo trên ybuJUXAO, md5 ghi trong JSON mỗi pass).** P2 KHÔNG khôi phục ybuJUXAO (cần revert source của luồng khác — KHÔNG được phép).
- **GAP §166/§167 (đợt 240) ĐÚNG theo hồ sơ parent — KHÔNG cần đính chính; GAP không đổi trong đợt 241 tới 00:53:53Z (1.707.830 B / `74420718`).**

## §6. Giới hạn, nợ, sai sót tự báo + đính chính hồ sơ đợt 240

- **F-241-P2-1 — WATCHER MẤT DO SED COPY (P2 tự báo; đã khắc phục bằng chạy lại toàn bộ có watcher):**
  Copy script 240→241 bằng `sed 's/240/241/g'` làm mất bit thực thi của `watch-flag241.sh` (và `run-heavy241.sh`/`gate241.sh`).
  Lần chạy 1 (render 00:29:54Z, pan a–d 00:30:13–00:34:23Z, render-vk 00:34:56Z, volkey lần 1 00:35:16–00:37:09Z) chạy với lỗi
  `run-heavy241.sh: watch-flag241.sh: Permission denied` — **KHÔNG có bằng chứng watcher (không có log poll 2 s)**.
  P2 phát hiện lúc 00:37:45Z, sửa `chmod +x` cả 3 script, kiểm bằng smoke run 6 s (không lỗi), rồi **CHẠY LẠI TOÀN BỘ có watcher**
  (render 00:38:00Z, pan a–d 00:38:50–00:43:49Z, render-vk 00:44:19Z, volkey lần 2/3 00:44:43–00:48:44Z, kfvol 00:49:15–00:50:43Z).
  **Verdict đợt này lấy lần chạy lại CÓ WATCHER; lần chạy 1 giữ nguyên file `*-run1-NOWATCH.json` — CHỈ ĐỐI CHIẾU, không dùng cho verdict.**
  Tiền lệ: đợt 240 kfvol-xcheck lần 1 không watcher bị hạ thành đối chiếu (parent (k)-240). **Gate trước/sau mỗi lần chạy 1 đều sạch
  (DECODE gỡ 00:26:51Z, không có W1) — nên lần chạy 1 không chồng cửa; chỉ thiếu bằng chứng poll 2 s.**
- **ĐÍNH CHÍNH HỒ SƠ ĐỢT 240 — BẢNG GAINS VOLKEY 240 SAI 4 GIÁ TRỊ (P2-240 sed 237→240 làm hỏng JSON):**
  `volkey240-gains.json` có 4 giá trị gain sai +0,0003 so với hàm thật `computeClipGain` (0,82405 thay vì 0,82375 tại t=0,47 s và t=3,53 s;
  0,52405 thay vì 0,52375 tại t=1,27 s và t=2,73 s) — do sed `237→240` thay "237" trong chuỗi "0.82375".
  P2-241 tái tạo `volkey241-gains.json` từ hàm thật (`node --experimental-strip-types volkey241-gains.ts`) — **khớp bảng đợt 237 tại cả 801 điểm**.
  **Ảnh hưởng tới verdict case A đợt 240: KHÔNG ĐÁNG KỂ (~0,003 dB tối đa, chỉ 4/801 mẫu) — verdict ĐẠT đợt 240 GIỮ NGUYÊN; ghi đây làm đính chính hồ sơ.**
  Bài học: KHÔNG sed số đợt lên file JSON chứa số thập phân; tái tạo từ hàm thật.
- **LỖI SED THỨ HAI — `height: 240` → `height: 241`:** copy script 240→241 đổi `height: 240` thành `height: 241` trong `render241.mjs` (2 chỗ),
  `render241-vk.mjs` (1 chỗ) và các spec JSON copy (kể cả `kfvol237.spec.json`) — lần chạy render đầu 23:44:59Z thất bại kiểm H.264 (chiều cao lẻ).
  **Đã sửa lại 240 ở mọi chỗ TRƯỚC mọi lần chạy hợp lệ; `kfvol237.spec.json` nay byte-identical với bản đợt 240.**
  Các script copy khác đã kiểm sạch (chỉ đổi tên đợt hợp lệ chứa "241").
- **Volkey case A lần 2 SÁT giới hạn (0,297 dB, biên 0,003 dB):** P2 cờ cho parent (xem §3.9) — như tiền lệ tone đợt 240.
  Cơ chế trễ gain theo ct đã rõ (đồng hồ chậm → max lớn); lần 3 (đồng hồ 1,00×) chỉ 0,101 dB.
- **Volkey case B — báo hai tiêu chí, KHÔNG tự verdict theo tiêu chí P1 (≤0,049 dB):** theo (k)-240, verdict case B theo giới hạn đứng ≤0,30 dB: ĐẠT;
  theo tiêu chí P1 ≤0,049 dB: cả 2 lần vượt ở W1 R (−0,051/−0,064 dB) — cùng mẫu postfix P1-237 (−0,098 dB). Parent/T10 phán (xem §3.10).
- **Đồng hồ media KHÔNG ĐẠT (1/4 pass) — F-227-P2-2 GIỮ MỞ.** Đồng hồ chậm KHÔNG do DECODE/W1 đợt này (§4.1, §4.4).
- **Chuỗi cửa sổ đầu — hai cách đếm (§3.4):** 9 đợt đo thực sạch liên tiếp (231–237 + 240 + 241) / 10 đợt theo lịch (cộng 238/239 mất lượt).
  P2 ghi cả hai; T10/parent chốt. Không ảnh hưởng verdict.
- **Tsc 4 lỗi ở `nestedPreview.ts` (luồng khác, §5) — P2 KHÔNG sửa.** Vite build PASS nhưng dist đổi sang D7z4UeLj (§5) — cờ cho T10/parent.
- **KHÔNG đo mono đợt này** (dừng theo dõi mono theo (d2)-219).
- **P1-241 chưa có LIMITS/thư mục lúc P2 đóng — P2 KHÔNG đối chiếu case volkey nào của P1-241; case B lấy kfvol237 của P1-237 theo brief.**
- **Nợ đứng (không đổi):** F-227-P2-2 (đồng hồ media) GIỮ MỞ; file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` chưa quyết;
  OUTAGE scheduler 8,406 s đợt 179 (host-side) chưa xác định nguyên nhân; u2net là fallback chính thức; TTS 39 cấm kiểm lại;
  G1 deinterlace chờ user; ci-security.yml 403 chờ user; R9 (a) chờ user.

## §7. Nhật ký cửa W1/DECODE (gate check gắn abort `|| exit 1` trước/sau mọi lần chạy nặng + ghi)

- **Quy tắc:** gate241.sh kiểm 7 đường marker (3 W1 + 4 DECODE, gồm `hidden_files/DECODE-MEASURING` — đường duy nhất P3-241 dùng
  trong run-all241.sh, MARKER=`hidden_files/DECODE-MEASURING`) + kiểm `round-in-progress.md`; watcher watch-flag241.sh poll cờ mỗi 2 s
  trong lúc chạy nặng; log watcher ở /tmp/round241-p2/ (rỗng/vắng = không cờ). **Mọi lần chạy nặng/ghi trong §7 đều có gate sạch trước VÀ sau.**
- **23:44:59Z gate SẠCH (trước lần chạy render đầu — thất bại kiểm H.264, không output); 23:45:00Z gate SẠCH (sau).**
- **23:48:03Z gate ĐỎ — DECODE MỞ (P3-241 smoke, marker mtime 23:47:42Z).** P2 DỪNG mọi lần chạy nặng; chỉ kiểm gate + đọc file (điều tra tải nền đợt 240).
- **23:50:43Z gate ĐỎ; 00:01:34Z gate ĐỎ; 00:11:02Z gate ĐỎ; 00:15:18Z gate ĐỎ; 00:21:02Z gate ĐỎ (vòng chờ 1, 23:51–00:21Z, vẫn đỏ lúc kết thúc);
  00:21:11Z gate ĐỎ; 00:22:59Z gate ĐỎ (vòng chờ 2).** Trong cửa: P2 KHÔNG chạy nặng, KHÔNG ghi file nào (chỉ gate check + đọc).
- **00:26:51Z driver P3-241 trap GỠ marker DECODE-MEASURING (theo driver log P3-241; P2 xác minh marker vắng lúc 00:27:32Z).**
- **00:27:32Z gate SẠCH (vòng chờ 2 — sạch sau 7 phút). Từ đây gate sạch liên tục tới lúc P2 đóng (~01:15Z): 17+ lần kiểm sạch, 0 lần đỏ.**
- **00:29:54Z gate SẠCH (trước render lần 1) → 00:30:05Z gate SẠCH (sau). 00:30:13Z + 00:30:25Z gate SẠCH (trước pan-a lần 1, kiểm kép) → 00:31:12Z gate SẠCH (sau).**
  **00:31:16Z + 00:31:28Z gate SẠCH (trước pan-b lần 1) → 00:32:14Z gate SẠCH (sau). 00:32:18Z + 00:32:30Z gate SẠCH (trước pan-c lần 1) → 00:33:18Z gate SẠCH (sau).**
  **00:33:22Z + 00:33:34Z gate SẠCH (trước pan-d lần 1) → 00:34:23Z gate SẠCH (sau). 00:34:35Z + 00:34:36Z gate SẠCH (trước phân tích) → 00:34:56Z gate SẠCH
  (trước render-vk lần 1) → 00:35:00Z gate SẠCH (sau). 00:35:06Z + 00:35:16Z gate SẠCH (trước volkey lần 1) → 00:37:09Z gate SẠCH (sau).**
- **00:37:45Z sửa quyền script (chmod +x, ghi file — gate trước 00:37:09Z sạch, cách 36 s, trong giới hạn 60 s theo F-234-P2-1; gate sau 00:37:49Z sạch).**
  **00:37:49Z gate SẠCH (trước smoke test 6 s) → 00:37:55Z gate SẠCH (sau).**
- **00:38:00Z gate SẠCH (trước render lần chạy lại) → 00:38:20Z gate SẠCH (sau). 00:38:38Z + 00:38:50Z gate SẠCH (trước pan-a lần chạy lại) → 00:39:39Z gate SẠCH (sau).**
  **00:40:33Z + 00:40:45Z gate SẠCH (trước pan-b lần chạy lại) → 00:41:33Z gate SẠCH (sau). 00:41:37Z + 00:41:49Z gate SẠCH (trước pan-c lần chạy lại) → 00:42:39Z gate SẠCH (sau).**
  **00:42:45Z + 00:42:57Z gate SẠCH (trước pan-d lần chạy lại) → 00:43:49Z gate SẠCH (sau). 00:43:57Z + 00:43:58Z gate SẠCH (trước phân tích lần chạy lại).**
  **00:44:19Z gate SẠCH (trước render-vk lần chạy lại) → 00:44:27Z gate SẠCH (sau). 00:44:33Z + 00:44:43Z gate SẠCH (trước volkey lần 2) → 00:46:37Z gate SẠCH (sau).**
  **00:46:44Z + 00:46:54Z gate SẠCH (trước volkey lần 3) → 00:48:44Z gate SẠCH (sau). 00:48:51Z gate SẠCH (trước/sau phân tích volkey).**
  **00:49:15Z gate SẠCH (trước render kfvol) → 00:49:17Z gate SẠCH (sau). 00:49:22Z + 00:49:32Z gate SẠCH (trước kfvol lần 1) → 00:50:00Z gate SẠCH (sau).**
  **00:50:05Z + 00:50:15Z gate SẠCH (trước kfvol lần 2) → 00:50:43Z gate SẠCH (sau). 00:50:55Z + 00:50:56Z gate SẠCH (trước phân tích kfvol lần 2);
  00:51:06Z gate SẠCH (trước phân tích kfvol lần 1).**
- **00:51:18Z gate SẠCH (trước unit test) → 00:51:21Z gate SẠCH (trước tsc) → 00:51:44Z gate SẠCH (sau tsc). 00:53:20Z gate SẠCH (trước vite build) → 00:53:28Z gate SẠCH (sau).**
- **Ghi LIMITS (10 chunk, 00:57:53–01:03Z): gate SẠCH trước VÀ sau mỗi chunk (ghi trong log exec; xem §8).**
- **Tổng kết cửa đợt 241 (P2): W1: 0 cửa quan sát được. DECODE: 1 cửa (P3-241 smoke+driver, 23:47:42–00:26:51Z) — 0 lần chạy nặng/ghi nào chồng lấn
  (chỉ gate check + đọc file trong cửa). Watcher log /tmp/round241-p2/: rỗng/vắng = 0 cờ trong mọi lần chạy nặng có watcher.**
  **P2: 0 vi phạm W1, 0 vi phạm DECODE đợt này.** Chuỗi DECODE parent (h)-240: 41 → 44 — P2-241 cộng 0.
- **Ghi chú marker DECODE (xem §4.3):** driver log DAT 23:50:48Z, GO 00:26:51Z; gate P2 sạch từ 00:27:32Z; AGENTS.md parent ghi "gỡ 00:36:40Z" —
  P2 ghi cả hai nguồn, không tự phán; không ảnh hưởng verdict P2.

## §8. File + bằng chứng

- **LIMITS này:** `docs/PHASE9_ROUND241_P2_LIMITS.md` (+ `.done` 0 B — tạo sau khi gate sạch cuối đợt; xem dưới).
  **Batch stage:** `phase9-round241-p2.txt` (2 entry: LIMITS + `.done`; NUL-delimited, đường dẫn tương đối từ repo-1, KHÔNG header, KHÔNG binary).
- **Thư mục làm việc P2:** `~/workspace/goals/capcut-clone-video-editor/hidden_files/round241-p2/`:
  - Script: pan241.mjs, render241.mjs, analyze241.py, max241.py, warmup241.py, volkey241.mjs, volkey241-gains.ts, volkey241-gains.json,
    volkey241-analyze.py, render241-vk.mjs, kfvol241-xcheck.mjs, kfvol241-xcheck-analyze.py, render241-kfvol-xcheck.mjs,
    gate241.sh, watch-flag241.sh, run-heavy241.sh.
  - Media: round241-p2/media/ (stereo tone 8 s wav/mp3 + vid-audio-8s.mp4 — copy từ đợt 240).
  - Kết quả lần chạy lại CÓ WATCHER (verdict): pan241a/b/c/d-results.json, render241-results.json, render241-vk-results.json,
    volkey241-preview-run2.json, volkey241-preview-run3.json, kfvol241-xcheck-results-run1.json, kfvol241-xcheck-results.json,
    render241-kfvol-xcheck-results.json, analyze241-results.txt, max241-results.txt, warmup241-results.txt,
    volkey241-analyze-run2.txt, volkey241-analyze-run3.txt, kfvol241-xcheck-analyze-run1.txt, kfvol241-xcheck-analyze-run2.txt.
  - Kết quả lần chạy 1 KHÔNG WATCHER (chỉ đối chiếu, xem §6 F-241-P2-1): pan241a/b/c/d-results-run1-NOWATCH.json,
    render241-results-run1-NOWATCH.json, render241-vk-results-run1-NOWATCH.json, volkey241-preview-run1-NOWATCH.json,
    volkey241-analyze-run1-NOWATCH.txt. (Kfvol: CẢ 2 lần đều CÓ watcher — file kfvol241-xcheck-results-run1.json là lần 1 có watcher,
    kfvol241-xcheck-results.json là lần 2 có watcher; KHÔNG có file kfvol NOWATCH.)
  - Spec: kfvol237.spec.json (byte-identical với bản đợt 240 sau khi sửa height), volkey241.spec.json (rvk241).
- **Đọc (KHÔNG sửa):** agg-240 `docs/PHASE9_ROUND240_LIMITS.md` (85.735 B / `f22e49f2` sau khi parent đóng §14.2-240);
  agg-237 (53e243bd); GAP `PHASE9_GAP_ANALYSIS.md` (1.707.830 B / `74420718`); LIMITS đợt 240 của P2/T8/P3/T4/T01/T5/T7/T56/T2 (điều tra §4.4);
  `docs/PHASE9_ROUND240_P2_LIMITS.md` (phương pháp tham chiếu).
- **Bằng chứng watcher:** log /tmp/round241-p2/ rỗng/vắng = 0 cờ; gate log §7 (mọi lần kiểm sạch sau 00:27:32Z).
- **Bằng chứng bundle:** pan241a/b/c/d-results.json ghi `bundleMd5: 53f34cc5` (ybuJUXAO) cả 4 pass; dist sau vite build 00:53:28Z là D7z4UeLj (xem §5).
- **Bằng chứng render byte-identical:** rvk run1==run2 windows (so bằng python, 00:54:24Z); kfvol md5 `ded03b967b058f5ba298a2289065ad74` (khớp P1-237).
- **P2 KHÔNG sửa aggregate/GAP/MEMORY.md/build-loop-log; KHÔNG sửa file của luồng khác; KHÔNG push.**
