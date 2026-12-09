# PHASE9_ROUND237_LIMITS.md — Đợt 237 (đợt thứ 47 theo hướng mới; Editing Core — Audio Mixer)

Đợt 237 — Editing Core, Audio Mixer, đợt thứ 47 theo hướng mới (user 25/11).
Mở lượt cron 18:35 +07 05/12/2026 (run `8bdc2bf4-4576-4476-899f-70087e82053e`) trên boot #188.
Hạn cứng 14:35:51Z 05/12/2026 (21:35:51 +07). T10-237 đóng sổ 14:24–14:25Z (xem §14.1).
**REBOOT GIỮA ĐỢT: #188→#189 lúc 13:25:42Z** (T9-237 phát hiện; T10 xác minh trực tiếp 14:07:15Z) —
10/12 luồng đã nộp cờ trước reboot nên LIMITS của họ ghi "KHÔNG reboot giữa đợt" đều ĐÚNG tại lúc viết,
nay đã LỖI THỜI ở điểm này (xem §5 + §12(m)).
Nền: §14.2-236 BẢN PARENT (aggregate-236 93.820 B / `414df610`, 17 bullet (a)–(q), parent đóng lại
lượt main-chat 18:24 +07 05/12/2026); aggregate-234 bản parent 61.789 B / `006b7c5d`;
aggregate-235 bản parent 82.393 B / `bb7c312c`; GAP 1.692.759 B / `dec055a5` (3.057 dòng,
sau khi T01-237 append §164 + §165 lúc 11:44:48Z; trước append 1.668.249 B / `5f602483`).
**KHÔNG PUSH — chỉ stage.**

## §1. Verdict đề xuất (T10-237 — parent quyết ở §14.2)

- **CHẤP NHẬN CÓ ĐIỀU KIỆN. FULL PASS: KHÔNG.**
- **[11/12 cờ + T10 = 12th — T8 THIẾU cờ]** (xem §14.1): T9 nộp 14:03–14:05Z (LIMITS 28.761 B);
  T8 vẫn chưa nộp lúc T10 đóng (đợt thứ 2 thiếu T8 kể từ 235; tiền lệ 235: đóng với cờ thực có).
  T8 đang chạy (hoạt động tới lúc đóng) — cờ T8 nếu nộp muộn thuộc parent/T10-238 ghi nhận.
- Điều kiện: (1) P4 harness N2a CHƯA ĐẠT lần 41 (đủ loại full pass); (2) yên #104 0/1 KHÔNG ĐẠT
  (hết 3 attempt, không lượt hợp lệ); (3) 2 vi phạm DECODE tự báo (F-237-P1-1, F-237-P2-1) +
  5 vi phạm W1 đề xuất (F-237-P3-1, F-237-P3-2, F-237-P1-2, F-237-P1-3, F-237-P1-5 — xem §8);
  (4) RMS=0 (A) 2 mẫu — chuỗi sạch 236 đứt; (5) P1 volkey cần parent phán (k)-229 cho W1
  (post-fix 0,0983 dB) và giới hạn đứng volume keyframe của P2; (6) đồng hồ media P2 tệ nhất
  kể từ 231 (0,47–0,88×, 0/4 pass ≥0,90× — F-227-P2-2 GIỮ MỞ); (7) drift xấu đi rõ
  (114 cụm / 767 overBar); (8) **reboot #188→#189 giữa đợt lúc 13:25:42Z, KHÔNG lên kế hoạch,
  lần thứ 8 liên tiếp** (T9 phát hiện; #188 sống 7.150 s); (9) T8 thiếu cờ (harness/O8 đợt 237
  chưa có bằng chứng trong tay T10).
- Điểm sáng: P2 tone ĐẠT (0/56, chuỗi 0/56 0 → 1 — đợt sạch đầu tiên kể từ 234);
  sampler v2 BẬT lần đầu sau 4 đợt TẮT; replay #186 FULL 172/172 (đề xuất CHÍNH THỨC);
  E-247 KHÔNG ghìm mới (0 mẫu CEIL cả 2 boot); pin #188 đề xuất KHÔNG GHIM;
  playFalse 0 hit (chuỗi 235:1 → 236:1 ĐỨT) và điều tra (l)-236 ĐÃ XONG (cơ chế mép cửa sổ đã biết).
- Không phải đợt sạch (DECODE + W1 vi phạm + yên KHÔNG ĐẠT + N2a CHƯA); tổng điền sẵn GIỮ 38;
  đợt sạch GIỮ 22 (parent quyết — xem §12/§13).

## §2. Sản phẩm — Editing Core, Audio Mixer

### P1-237 — F-236-P1-1 stepOf fix ĐẠT; volume keyframe ĐẠT có điều kiện; meter ĐẠT; nested clips KHÔNG LÀM

- **F-236-P1-1 stepOf fix: ĐẠT** — fix mở rộng 0/10 cả 2 script (ddk237-v2s 12:33–12:35Z;
  ddk237 giọng 4 s 12:40:59–12:43:03Z; control A0 ddk237 5/10 tái hiện bug 234;
  self-test `--test-stepof` 6/6 cả 2 script).
- **Volume keyframe parity: ĐẠT có điều kiện.** Bug clamp thật trong `audioEngine.ts:805`
  (`clamp(s.gain, 0, 1)` trái hợp đồng 0..2; render không kẹp trên): pre-fix max |Δ| **3,5509 dB
  → KHÔNG ĐẠT** (cửa sổ gain > 1 lệch đúng −3,52 dB = 20·log10(1/1,5)); post-fix max **0,0983 dB**
  (chỉ W1 vượt 0,049 dB); **confirm run (gain đặt trước play) max 0,0252 dB → ĐẠT cả 5 cửa sổ**.
  W1 là artefact khởi động (gain slew từ 1,0; frame data chứng minh) — parent quyết có áp (k)-229
  cho W1 hay giữ verdict theo tiêu chí ghi trước. Fix: 1 dòng clamp [0,1]→[0,2] + comment;
  test mới `audioEngine237P1.test.ts` **8/8 PASS** (pre-fix FAIL 3/8); hồi quy P2 22/22; tsc 0 lỗi;
  vite build PASS (bundle mới `index-ybuJUXAO.js` md5 `53f34cc5…`).
  Lưu ý đối chiếu: bundle ĐỔI trong đợt (P1 build sau khi P2/P3/P4 đo xong trên Be6dw1tm cũ) —
  P2/P3/P4 đo trên build cũ, không mâu thuẫn.
- **Meter mixer: ĐẠT** — max |Δ| 0,232 dB ≤ 0,5 dB (3 case, lần đầu đo meter vs render thật).
- **Nested clips phase 1: KHÔNG LÀM** (hết thời gian). **Không gán số E mới.**
- Đồng hồ media P1: ct/wall 0,997–1,010 (khỏe, không tái hiện chậm F-227-P2-2).
- **F-237-P1-1 (DECODE — tự báo):** ghi 11:50:41Z (`ddk237.mjs` + `ddk237-v2s.mjs`, block self-test)
  và 11:51:05Z (`ddk237-c1.spec.json` qua `graphOf`) trong cửa DECODE mở 11:50:36.738Z.
  Nguyên nhân: kiểm gate 1 lần lúc setup rồi ghi dồn dập; `graphOf` ghi spec trước mọi kiểm gate.
  Đã sửa: thêm kiểm gate đầu script.
- **F-237-P1-2 (W1 — tự báo):** `ddk237-run.log` nhận ghi lúc 12:36:37Z trong cửa W1 mở 12:36:35.65Z;
  `buf/a-ddk-6.wav` xong 12:36:36, bắt ngang lúc W1 mở (render bắt đầu trước, kiểm gate đã qua).
- Batch: **1 batch / 3 entry / 3 đường dẫn / 2 file mới** (audioEngine.ts sửa + test mới + LIMITS;
  `.done` KHÔNG tính vào paths theo mẫu P1-236). KHÔNG PUSH.
- **P1 KHÔNG tự báo các lần ghi W1a/W1c trong LIMITS §6** (xem §8 + §12(c)): P1 §6 nói
  "Ghi setup trước đó (mtime 11:50:01) nằm trước cửa — sạch" nhưng không nhắc mtime 12:29:28Z
  (2 script sửa thêm kiểm gate trong W1a) hay `analyze237.py`/`kfvol237.mjs` trong W1c hay
  `ddk237-v2s-run.log` trong W1a. T10 phát hiện độc lập trên đĩa — xem §8.

### P2-237 — Tone 0/56 ĐẠT (chuỗi 0/56 0 → 1); vid 0/28 ĐẠT; volkey MỚI chưa có giới hạn đứng

- **Verdict đề xuất: ĐẠT.** **Tone 0/56 ĐẠT, max CHÍNH XÁC 0,048771 dB** (lần d, mp3 pan −0,5 R)
  — **chuỗi 0/56 0 → 1** (đợt sạch đầu tiên kể từ 234; biên +0,000229 dB — SÁT; lần thứ 3 liên tiếp
  max đợt nằm trong 0,0003 dB quanh giới hạn: 235 vượt 0,001857 dB; 236 vượt 0,000112 dB;
  237 đạt biên 0,000229 dB). Tính cả cửa sổ đầu: tone 0/64.
  **Vid 0/28 ĐẠT, max 0,061189 dB** (lần b pan +0,0 L), biên 0,059 dB (RỘNG HƠN 236: 0,041 dB) —
  **đà tăng 3 đợt ĐỨT** (0,042 → 0,059 → 0,079 → 0,061). Cửa sổ đầu vid 4/4 PASS SẠCH —
  **RAMP KHÔNG TÁI DIỄN, đợt sạch thứ 8 liên tiếp** (40/41 pass ấm liên tiếp sạch).
  Sweep 0 dropout THỰC ×4; loop-wrap 0 trên 16/16 case; UI 5/5 ×4.
- **Volume keyframe MỚI (§3.9):** preview (hàm THẬT computeClipGain) vs render THẬT:
  ngoài cửa sổ đầu max |Δ| **0,244 dB** (window [1,2) L); 1/14 ô vượt 0,12 dB nếu lấy tham chiếu vid;
  gồm cửa sổ đầu max 0,791 dB (ramp khởi động — theo (k)-229 thì loại). **CHƯA CÓ giới hạn đứng —
  parent phán** (P2 đề xuất ≤0,30 dB HOẶC giữ tham chiếu vid 0,12 dB và yêu cầu P1 giảm trễ gain preview).
  Cơ chế lệch: gain preview trễ sau gain danh định (setTargetAtTime TC 0,03 s + rAF + đồng hồ chậm 0,75×).
  Lưu ý: P2 tự thiết kế case độc lập vì P1-237 tới lúc P2 đóng cờ (12:44Z) vẫn chưa có case volume keyframe
  (P1 làm ducking ddk237); P1 sau đó có case riêng (kfvol237, keyframes khác + track volume 1,5) —
  hai case volkey khác nhau, parent/T10 đối chiếu, không gộp số.
- **Đồng hồ media: toàn đợt 0,47–0,88× — TỆ HƠN 236 (0,57–1,00×); 0/4 pass đạt ≥0,90× —
  F-227-P2-2 GIỮ MỞ.** Pass d chậm nhất (0,47–0,57×) dù 0 chồng lấn. Đồng hồ chậm DẦN trong pass VÀ
  chậm dần qua các pass (a 0,74–0,83× → b 0,83–0,88× → c 0,57–0,64× → d 0,47–0,57×).
  P2 đề xuất điều tra tải nền trong khung 11:43–11:48Z.
- **Thử nghiệm tách pha (A): cơ chế ĐẠT lần 2, tiêu chí đồng hồ KHÔNG ĐẠT lần 2.** 5 lần nặng chính
  0 chồng lấn DECODE, 0 phút chờ (chi phí chồng lấn 0 s = 0%; 236: 0 s; 235: 871 s = 76%).
  Lưu ý khe: P2 spawn 11:41:23Z (5,5 phút sau đợt mở) nên theo đồng hồ đợt-mở chỉ render + pan-a nằm
  TRỌN trong khe 10 phút (11:35:51–11:45:51Z); pan-b kết thúc 11:45:56Z (5 s sau khe đóng); pan-c/d
  ngoài khe theo đồng hồ đợt-mở nhưng trong khe theo đồng hồ P2-spawn; P3 KHÔNG mở DECODE tới 11:50:38Z
  nên thực chất 5/5 đều không chồng lấn — P2 ghi cả hai đồng hồ, KHÔNG tự kết luận, parent/T10 phán.
  P2 đề xuất: GIỮ (A); CHƯA áp dụng (B); làm rõ khe tính từ spawn hay đợt mở.
- **F-237-P2-1 (DECODE — tự báo):** volkey attempt 1 VOID — chạy 11:50:26–11:51:40Z,
  **chồng lấn cửa DECODE 11:50:38–11:51:39Z** (flagwatch 31 dòng) + thiếu `crossOrigin="anonymous"`
  → 1.720 mẫu toàn 0. Attempt 1 lưu nguyên làm bằng chứng, KHÔNG dùng số nào cho verdict;
  attempt 2 hợp lệ (12:34:13–12:36:18Z, gate sạch).
- Code repo KHÔNG đổi md5 trong đợt (audio.ts `e7031114`, render.js `2e5b46b2` — **đợt ĐẦU TIÊN
  kể từ 233 render.js không đổi md5 giữa đợt**; P1 chưa sửa render/audio tới lúc P2 kiểm 12:44Z).
  Unit 22/22, tsc 0 lỗi, vite build PASS (dist byte-identical Be6dw1tm).
- 3 cửa W1 trong lúc P2 làm việc (12:29–~12:33Z; 12:36:35–~12:40Z; 12:44:53–~12:50Z) — 0 lần chạy
  nặng/ghi nào chồng lấn (gate chặn đúng cả 3). 1 cửa DECODE dài 11:50:38–12:29:04Z.
  P2 chờ 38 phút (11:51:40–12:29:04Z) để chạy lại volkey — chi phí chờ thuộc volkey bổ sung,
  không thuộc 5 lần chính.
- Đính chính trong LIMITS: 2 số sweep lần b ghi sai khi soạn (+0,5: −7,63 → −7,59 dB;
  +1: −26,20 → −26,56 dB) — đã sửa có kiểm gate 12:53:32Z; file `volkey237-analyze.txt` in sai số ô
  vượt 0,12 dB ("8") do biểu thức đếm lỗi — số ĐÚNG là 1/14 ô ngoài cửa sổ đầu (xem §12(e)).

### P3-237 — J live 34/34; J15 0/819; N11b ĐẠT 40/44; playFalse 0; RMS=0 2 mẫu; sampler BẬT

- Verdict đề xuất: **CHẤP NHẬN CÓ ĐIỀU KIỆN (FULL PASS: KHÔNG).**
- **J live 34/34 rebuild ph1, 0 trượt** (long 11/11 + a 5/5 + b/c/d 6/6) + smoke 1/1.
  Decode đầu chậm 3.568–4.579 ms (236: 1.994–2.623 ms) — máy nặng tải nhưng 0 miss.
- **J15 0/819, biên 0,318 s KHÔNG ĐỔI** (đợt thứ 4 liên tiếp). Pool 140 file, 819 rebuild (785 + 34 mới).
  J15>15 s: 349 (+25), phân biệt thật 5 (GIỮ). J12>12 s: 431 (+31), phân biệt thật 16 (GIỮ).
  D12 2/819 (0 mới — 2 miss cũ 224-a #1, 226-c #7); D15 1/819; D18 0/819.
- **N11b: n 42 → 44, median 2,474 → 2,502 s (ĐỔI), mean 3,091 → 3,132 s, ĐẠT 40/44.**
  Điểm mới: b 4,139 s + c 3,823 s (cả hai TINH, loadPreClick 0,77); a 4,280 s LOẠI (2,30 > 1,2);
  d 3,568 s LOẠI (3,11 > 1,2); long 4,579 s KHÔNG đủ điều kiện (2,30 > 1,2).
  Tham chiếu P4: n=47, tổng 144,112, mean 3,066, median 2,475, ĐẠT 43/47 — chỉ khác tham chiếu.
- **playFalse: 0 hit mọi pass/pha** — chuỗi 235:1 → 236:1 ĐỨT. Lũy kế 9 hit / 7 đợt (231–237).
  **Điều tra nợ (l)-236 ĐÃ XONG:** vị trí xác định ph≈270,5/270,53333333333336 (cả 7 hit 231–236);
  nguyên nhân code: cửa sổ thật đầu tiên [270,6, 300,16] (`reverseAudioWiring.ts:1068`; audio thật hết
  ở 300,16 s, stts khai 300,64 s; playhead lúc bấm ngược 300,6 s nằm NGOÀI cửa sổ); hit khi playhead
  ngược chạm mép dưới 270,6 — `playSegment` false 1 lần rồi rebuild/clamp khôi phục ngay trong cùng mẫu
  ~10 ms; KHÔNG phải lỗi nội dung tại 270,5333; KHÔNG phải artefact đo; tần suất 7 hit / 36 pass
  (~19%/pass), chỉ ở lần đổi cửa sổ đầu. **Đề xuất: KHÔNG cần điều tra sâu thêm lúc này** (parent quyết).
- **RMS=0 (A): 2 mẫu đơn lẻ** (long idx 1780, b idx 419) — KHÔNG SẠCH; chuỗi sạch 236 (= 1) ĐỨT;
  nợ (1)-224 vẫn mở. (B) chuỗi ≥3 = 0 mọi pass. Cả hai đều là 1 mẫu đơn lẻ sau khoảng trống lấy mẫu dài
  (370 ms / 245 ms).
- **PFR 0/207** (201 sau 236 + 6 đợt này). **Re-decode 3/5 nhanh hơn** (a −336, b −230, d −870 ms;
  long +591, c +453 ms); **lũy kế 75/105.** Smoke −9.337 ms (không tính 5 pass chính).
- **Sampler v2: BẬT** (early-rate 44,4% > 15% — lần đầu BẬT kể từ 232; chuỗi TẮT 4 đợt 233–236 ĐỨT).
  Watcher FIX 237: khởi động bằng `setsid nohup … &` + `disown` (pid 90532) — CHẠY ĐƯỢC
  (236 watcher không chạy). Log `early-rate237.log` 12:08:30Z: 8/18 = 44,4% → cờ `SAMPLER237-ON`.
- **Drift S2 xấu đi rõ: 114 cụm (từ 69), overBar 767 (từ 411).** d max|drift| thô 1,015 (P3)
  vs S2 0,893 (P4) — khác tầng lọc (lagging-peak), đã xác minh; clusters/overBar khớp tuyệt đối.
  Demux >900 ms: 1 trong đợt (long redecode 1,241 ms); lũy kế pool 40 → 41.
- **Flush ≥6 s: ph1 18/39, mọi pha 26/57** (236: 0/33, 0/48 — tăng vọt).
- Suite tsc 0 lỗi; **139/139 PASS, 0 bad, exit=0** (11:48:05–11:50:19Z, sau khe 10 phút).
- Cửa DECODE của P3: smoke **11:50:36–11:53:47Z**; driver **11:53:56–12:29:04Z** (long OK 11:59:14;
  a OK 12:08:19; b OK 12:16:00; c OK 12:23:10; d OK 12:29:03; marker gỡ 12:29:04).
  Lưu ý: có khe marker 11:53:47–11:53:56Z (~9 s) giữa smoke và driver.
- **F-237-P3-1 (W1 — TỰ BÁO, VI PHẠM):** 12:29:31Z, 6 s sau khi W1a mở, P3 khởi động analysis lần 1
  (`nohup bash run-analysis237.sh > analysis237-nohup.out`) dù lệnh kiểm gate ngay trước đó đã báo
  BLOCKED — dòng khởi động không nằm trong chuỗi `&&` nên vẫn chạy. Ghi 2 file trong W1a:
  `analysis237-nohup.out` + `analysis237.log`. Analysis bị giết 12:31:25Z trước khi kịp chạy bước nào.
- **F-237-P3-2 (W1 — TỰ BÁO, VI PHẠM):** bước flush-pool của analysis lần 2 (bắt đầu 12:36:03Z lúc
  gate CLEAR) chạy dài 72 s, W1b mở giữa bước (12:36:35Z); kết thúc 12:37:15Z — trong W1b — ghi
  `flush-pool237-out.txt` + dòng hoàn thành vào `analysis237.log`. 2 file, 1 sự kiện. (Bằng chứng là
  dòng log có timestamp — analysis3 chạy lại 12:40:46Z đã ghi đè 2 file này, mtime hiện tại không còn
  phản ánh lần ghi trong W1.)
- W1c: P3 KHÔNG ghi file nào. **P3: 0 vi phạm DECODE của chính P3.**
- (A) tiêu chí (4): pass a chờ poll tải **5m17s** (11:59:14→12:04:31; b 3m50s, c 3m20s, d 2m03s) —
  **KHÔNG ĐẠT SÁT NÚT** (vượt 5 phút; là poll tải máy, không phải tranh DECODE — parent phán (4)
  có tính là đứt không). P3 đề xuất GIỮ (A) làm lệ đứng.
- Lưu ý reboot (T9 §10.5): P3 nộp ~13:02Z, TRƯỚC reboot #188→#189 (13:25:42Z) — câu "KHÔNG reboot
  giữa đợt" trong LIMITS P3 ĐÚNG tại lúc viết, nay LỖI THỜI ở điểm này (không phải lỗi của P3).

### P4-237 — Harness 55/56 ×3 (N2a lần 41); N11b khớp P3; gate 1 ABORT + 47 BLOCKED

- Verdict: **CHẤP NHẬN CÓ ĐIỀU KIỆN.**
- **Harness 55/56 ×3, chỉ N2a CHƯA ĐẠT (lần thứ 41, bit-identical với 206–236).** N2a: worstErr
  0,39800236722239146 st (bar ≤0,5 — ĐẠT), worstAM 0,533859756390392 (bar ≤0,35 — RỚT),
  worstSB 0,16009137668798298 (bar ≤0,25 — ĐẠT). Chẩn đoán P4-205 vẫn đứng (giới hạn cấu trúc 2-delay);
  quyết (k)-232/(s)-232: **GIỮ N2a CHƯA**. 11 case GHI NHẬN (không verdict).
  Diff run1↔run2↔run3: chỉ 4 giá trị `ffmpeg_audio_only_decode_s`.
- **N11b bản ghi đứng n=44 (median 2,502 s, ĐỔI từ 2,474 — chuỗi KHÔNG ĐỔI 1 ĐỨT ở 236), ĐẠT 40/44** —
  **khớp P3 `final237-out.txt` TỪNG SỐ ở bản ghi CHUẨN** (n=44, median 2,502, mean 3,132, ĐẠT 40/44,
  sorted giống hệt). Tham chiếu n=47/median 2,475/43/47 (chỉ khác định nghĩa — P4 tham chiếu = CHUẨN +
  MỌI long eligible lịch sử; P3 tham chiếu = CHUẨN + long đợt này khi eligible → long 237 không eligible
  nên P3 không ghi số tham-chiếu đợt này).
- **Sampler v2 BẬT** (early-rate pha1 long+a 8/18 = 44,4% > 15%; P3 `early-rate237.log` 12:08:30Z;
  chuỗi TẮT 4 đợt ĐỨT).
- **playFalse 0 hit** (chuỗi 234:0 → 235:1 → 236:1 → **237:0**). **PFR 0/207** (quy ước +6/đợt đã thống nhất).
- **RMS=0 (A) 2 mẫu** (long idx 1780 + b idx 419); (B) chuỗi ≥3 = 0. Đợt 237 KHÔNG SẠCH về RMS=0 —
  **chuỗi sạch 236 (= 1) ĐỨT**; nợ (1)-224 vẫn mở.
- **Drift 114 cụm** (tăng từ 69); overBar mẫu S2 **767** (tăng từ 411); long max|drift| 0,681;
  a 0,619; b 0,870; c 0,659; d 0,893 (P3 thô d max 1,015 — mẫu lagging-peak đã lọc, F-237-P4-8:
  khác biệt ĐỊNH NGHĨA, không phải lệch dữ liệu).
- **J live pha1: 34/34, 0 trượt** + smoke 1/1. **Preload live = J15 — XÁC NHẬN LẦN THỨ 8.**
- **Re-decode 3/5 nhanh hơn; cộng dồn 75/105.** **r2p pool 819 rebuild (140 file): D 2/819 (0 mới),
  J15 349/5 (phân biệt thật GIỮ 5), J12 431/16 (GIỮ 16), >2× 53 (4 mới), >3× 7, >4× 2, >7,5× 0.**
  H-rules offline (thử nghiệm ĐÃ ĐÓNG): H1 1/819, H2 0, H3 0, H4 1 (cùng 2 miss cũ).
- **KHÔNG REBOOT GIỮA ĐỢT — lần đầu sau chuỗi 6 đợt reboot liên tiếp.**
- **Gate: 1 ABORT + 47 BLOCKED, 0 file tạo trong cửa** (F-237-P4-1: DECODE 11:50–12:29:16Z giết
  tsc-appsweb attempt1 ABORT 11:50:42Z + 42 BLOCKED precheck; 3 cửa W1 chặn thêm 5 lần ghi).
  Batch phải chạy BỔ SUNG mới xanh (tsc-appsweb attempt21 rc=0 12:36:34Z; vite attempt2 rc=0 PASS
  12:41:51Z, built 33,57 s; **bundle KHÔNG ĐỔI: `index-Be6dw1tm.js`, md5 `741a2b93…`**).
  Parity test 40/40; wide 20/20.
- Máy nặng tải: decode đầu 3,568–4,579 s; flush trung vị pool pha1 3.237 s; loadPreClick long/a 2,30,
  d 3,11, smoke 9,48; vite 33,57 s (236: 12,20 s).
- F-numbers P4: F-237-P4-1 (gate gặp cửa thật); F-237-P4-2 (sampler BẬT); F-237-P4-3 (RMS=0 2 mẫu);
  F-237-P4-4 (playFalse 0); F-237-P4-5 (drift xấu đi); F-237-P4-6 (sed làm mất dòng glob round235 trong
  `r2p237-p4.py` — audit phát hiện TRƯỚC khi chạy, đã sửa, pool 819 đúng); F-237-P4-7 (3 cửa W1);
  F-237-P4-8 (drift thô-vs-S2); F-237-P4-9 (không reboot giữa đợt); F-237-P4-10 (A-R2-gốc trượt thêm 1 → 28/819).
- Lưu ý đính chính: P4 §0/§14 ghi boot btime = "12:26:32Z 04/12/2026" — **SAI** (đúng là 11:26:32Z
  05/12/2026; mọi luồng khác + T10 xác minh trực tiếp đều 11:26:32Z 05/12) — xem §12(a).

- Lưu ý đính chính: P4 §0/§14 ghi boot btime = "12:26:32Z 04/12/2026" — **SAI** (đúng là 11:26:32Z
  05/12/2026; mọi luồng khác + T10 xác minh trực tiếp đều 11:26:32Z 05/12) — xem §12(a).
- Lưu ý reboot (T9 §10.5): P4 nộp ~12:54Z, TRƯỚC reboot #188→#189 (13:25:42Z) — câu "KHÔNG REBOOT
  GIỮA ĐỢT" trong LIMITS P4 ĐÚNG tại lúc viết, nay LỖI THỜI ở điểm này (không phải lỗi của P4).

### T8-237 — THIẾU CỜ (chưa nộp LIMITS/.done/paths lúc T10 đóng)

- T8 vẫn đang chạy lúc T10 đóng (hoạt động tới sát hạn); scripts O8/harness đã chuẩn bị xong 13:29Z
  (o8-driver-237t8.sh, run-webkit/chromium-237t8.sh), thư mục smoke hoạt động 13:50Z — nhưng KHÔNG
  có LIMITS/.done/paths nào trên đĩa. Đây là đợt thứ 2 thiếu T8 kể từ 235 (235 cũng thiếu T8).
- Hệ quả: harness 6/6, O8 (điều tra sâu F-236-T8-6 WebKit FAIL), chuỗi kẹt live, F-236-T8-1 (ngoại lệ
  O8-GATE) — TẤT CẢ CHƯA CÓ bằng chứng đợt 237 trong tay T10. Parent/T10-238 ghi nhận khi T8 nộp muộn
  (nếu có). T10 KHÔNG tự suy đoán số T8 từ file scratch (chỉ ghi nhận sự tồn tại của chúng).
- T9-237 §10.1 cũng ghi: "T8-237 thiếu cờ — T10/parent ghi nhận (harness/O8 đợt 237 chưa có bằng chứng
  trong tay T9)".

### T9-237 — E-247 KHÔNG ghìm mới; pin #188 đề xuất KHÔNG GHIM; RAM min 210.340 kB; B2 #48 363 spike

- Verdict: E-247 KHÔNG GHIM MỚI; pin #187 KHÔNG XÁC ĐỊNH ĐƯỢC; pin #188 KHÔNG GHIM (đề xuất).
  Nộp cờ 14:03–14:05Z (LIMITS 28.761 B / `4a017759…`, .done 0 B, paths 2 entry). Làm việc 11:41–14:03Z.
- **REBOOT #188→#189 lúc 13:25:42Z — giữa đợt 237, KHÔNG lên kế hoạch, lần thứ 8 liên tiếp**
  (chuỗi: #186→#187 lần 6, #187→#188 lần 7). #188 sống **7.150 s** (1796477142 − 1796469992).
  #189 MỚI (btime 1796477142, boot_id `f81f02ed-…`). Reboot giết cả 4 daemon T9 (pid 77514–77517 GONE,
  xác minh trực tiếp qua /proc lúc 13:27:06Z); T9 relaunch 13:28:21Z (gate sạch 13:28:07Z, driver tự
  gate lại trước probe). Khe mẫu: main 184 s (13:25:17→13:28:21Z), live 131 s (13:26:10→13:28:21Z).
  **T10 xác minh độc lập 14:07:15Z:** `uptime -s` = 2026-12-05 13:25:42; boot_id
  `f81f02ed-2eab-4fc0-800e-6e7bb7511435` — KHỚP T9.
  Bằng chứng khung đồng hồ: mẫu live cuối 13:26:10Z (date) vẫn mang boot_id `c46bc7b6` trong khi btime
  #189 = 13:25:42Z — date chạy NHANH ~33 s so với khung btime/journal (journal #189 entry đầu
  13:25:59Z, khớp btime +17 s). Mọi đuôi mù xuyên reboot mang độ bất định ±33 s.
- **E-247: KHÔNG GHIM MỚI trong đợt 237 — 0 mẫu CEIL trên cả 2 boot** (#188: 103/104 mẫu; #189: 34/34
  mẫu). Sampler chính n=137, live n=138 (11:43:09–14:01:22Z). **E-247 VẪN MỞ** theo (f)-236; không có
  lần ghìm thứ 6. Chuỗi ghìm quan sát được giữ #176/#177/#178/#180/#187 (5 lần).
  **CẢNH BÁO cho T9-238:** balloon trên #189 leo đều 4.755.648 @13:28:21Z → 6.028.572 @14:01:22Z
  (+1.272.924 kB trong 33 phút, ~+38.573 kB/phút); 6 mẫu cuối tăng liên tục; tốc độ cặp cuối
  +60.740 kB/phút → tới CEIL sau ~6,8 phút nữa nếu giữ đà (tức ~14:08Z). #189 có thể ghìm ngay sau
  khi đợt đóng — T9-238 theo dõi sát.
- **Pin-cuối #188 = KHÔNG GHIM (đề xuất; T5-238 đối chiếu chéo, parent quyết FINAL).**
  Main n=103 (11:43:09–13:25:17Z), live n=104 (11:43:09–13:26:10Z). **0 mẫu CEIL cả hai sampler.**
  Max bal 5.622.620 = **87,26%** (main) / 5.761.156 = **89,41%** (live). Min avail 491.660 (main) /
  481.860 (live). bal ≥6M: 0; avail <512k: 2/2; avail <300k: 0/0. Mẫu cuối: main 13:25:17Z bal
  5.622.620 = 87,26%, avail 1.114.276, load1 1,64; live 13:26:10Z bal 5.761.156 = 89,41%, avail
  1.008.576, load1 1,88. Gap tới CEIL 821.204 kB (main) / 682.668 kB (live).
  Đuôi mù **58 s (main) / 5 s (live)** — tái ghim cần **125,3 s (main) / 104,2 s (live)** ở tốc độ leo
  nhanh nhất đã thấy (+393.216 kB/phút) — gấp 2,16× / 20,8× đuôi mù. Burst cực đoan: cần 14.158,7 kB/s
  sustained trong 58 s (main) = **1,54× burst tối đa #173**; 136.533,6 kB/s trong 5 s (live) = **14,8×**.
  Ngay ở burst tối đa #173 sustained trọn 58 s cũng chỉ bù 533.600 kB < gap 821.204 kB.
  Verdict đứng cả trong trường hợp xấu nhất (+33 s). Caveat: đầu đời mù 997 s (11:26:32–11:43:09Z,
  trước khi sampler T9-237 lên) không quan sát được; mẫu đầu đã ở 76,44% CEIL — KHÔNG loại trừ #188
  từng ghìm trong đầu đời (câu hỏi E-247, không phải pin-cuối).
- **Pin-cuối #187 = KHÔNG XÁC ĐỊNH ĐƯỢC (T9 xác nhận — xem §4).**
- **RAM min đợt 237 = 210.340 kB** (main, #189 @14:01:22Z, mẫu cuối đợt, bal 6.028.572, load1 0,36).
  **Kỷ lục 196.692 kB VẪN GIỮ** (210.340 > 196.692). (Đợt 236: 229.268 kB — đợt 237 thấp hơn, do balloon
  #189 leo cao cuối đợt trong lúc máy nhàn load1 0,15–0,36.) Sampler chính n=137: min 210.340,
  max 5.392.312 @12:50:15Z (#188); mean 1.820.441,6; gateA 88/137; CEIL 0; load1 max 9,86;
  avail <512k 11; avail <300k 1; bal ≥6M 1. Sampler live n=138: min 231.344 @14:01:22Z (#189);
  max 5.540.268 @12:50:10Z (#188); mean 1.800.374,3; gateA 85/138.
  Theo boot — #188: main n=103 min 491.660 max 5.392.312 mean 2.166.624,2; live n=104 min 481.860
  max 5.540.268 mean 2.136.078,5. #189: main n=34 min 210.340 max 1.803.748 mean 771.712,1, gateA 6/34;
  live n=34 min 231.344 max 1.803.288 mean 773.514,6, gateA 6/34.
  Dải RAM<512k (main): #188: 12:07:12Z (1), 13:24:17Z (1); #189: 13:41:22Z (1), 13:45:22Z (1),
  13:49:22Z (1), 13:55:22–13:56:22Z (2), 13:58:22–14:01:22Z (4). Tổng 11.
  Swapfree: #188 main 707.260 → 548.968; #189 main 915.012 → 599.320.
  Khe lớn nhất giữa các mẫu: **184 s** (reboot #188→#189, main 13:25:17→13:28:21Z); live 131 s;
  các khe còn lại ≤61 s (trôi đồng hồ).
- **Live-check #56: KHÔNG ĐẠT.** Live avail max toàn đợt 5.540.268 kB (#188 @12:50:10Z) = 88,1% GUARD;
  trên #189 max chỉ 1.803.288 @13:30:21Z = 28,7% GUARD. 0/138 mẫu ≥ GUARD.
  Tổng live = 5.305 + 138 = **5.443**; tổng FIRE giữ 2 (0 WOULD-FIRE đợt này).
- **B2 #48: 363 spikes** (log đóng băng 5.082 dòng, md5 `30a66630`; spike đầu 11:43:09Z, cuối 13:22:31Z
  — KHÔNG spike nào sau 13:22:31Z: tải <3,0 suốt ~3 phút cuối #188 và toàn bộ #189). Theo boot:
  #188 363, #189 0. Top comm: chrome 154, WebKitWebProces 73, hatch 62, MainThread 22, ffmpeg 17,
  python3 15, find 15, ffprobe 3, grep 1, privsep-test-fu 1; ps vẫn top = 0. Load1 max (watcher) 9,86.
  Phủ sóng 115m34s → **~188 spike/giờ** (riêng #188: 363 spike / 82m33s ≈ 264/giờ; #189: 0 spike / 33m01s).
  Đợt 236: ~112/giờ. B2 theo cửa: W1a 29, W1b 20, W1c 7, D1 29, D2 138. Khớp T4-237 §5 (att1 71 / att2 49 /
  att3 17 spike theo sampler của T4 — khác phạm vi đếm của T9, không mâu thuẫn).
- **Birefnet lần thứ 86: 0** — trigger không bao giờ nổ (avail không bao giờ ≥ GUARD 6.291.456 kB,
  max live 5.540.268; consec=0 suốt 138 mẫu live); không có `birefnet-trigger.log`.
- **ENOSPC #188 thô: 79 @13:00:55Z** (mẫu cuối quan sát — mid-237 probe ×3: 78 @13:00:15Z, 79 @13:00:35Z,
  79 @13:00:55Z; mở 11 @11:43:09Z; T56-237 đếm 57 @12:35:50Z — khớp đà tăng ~0,87/phút).
  Đuôi mù 13:00:55Z→13:25:42Z = 1.487 s (khung date) không quan sát được; journal #188 mất theo reboot
  (T9 xác minh: `journalctl --list-boots` nay chỉ còn #189). FINAL → T2-238 (dự kiến UNDETERMINED
  theo tiền lệ — parent quyết).
- **ENOSPC #189 thô: 1 @13:28:21Z → 29 @14:00:02Z** (mở sau relaunch + close probe; +28 trong 31,7 phút
  ≈ 0,88/phút — cùng tốc độ #188). FINAL → T2-238.
- **Headroom: 0/0/0/0/0/0** — 6 probe, trần inotify 63.737 (open #188 @11:43:09Z, mid ×3 @13:00:15/35/55Z,
  open #189 @13:28:21Z sau relaunch, close @14:00:02Z). Log `headroom-log-FROZEN.txt` 6 dòng,
  md5 `1c293297`.
- **F-237-T9-1 (T9 TỰ BÁO, W1, 1 sự kiện):** append của daemon b2watch vào `round237-t9/b2-spikes.log`
  lúc **12:46:46Z** trong W1c — spike cuối trong W1c (load1 3,14, top hatch pid 698). T4-237 §7.2 đã
  liệt kê file này là ứng viên W1 #7. Bối cảnh: b2watch là daemon đo đạc chạy liên tục theo cadence
  (ghi khi load1 ≥3,0); bản thân các append của daemon là lớp đo đạc được miễn trừ theo tiền lệ đứng
  (p)-204..208 — parent phán vi phạm hay miễn trừ. T9 không tự phán. (Xem §8.)
  Append của daemon trong các cửa (lớp đo đạc được miễn trừ đứng): sampler chính 50 mẫu, sampler live
  50 mẫu, b2watch 223 spike trong cửa. Mọi lần ghi CHỦ ĐỘNG của T9 đều kiểm gate trước và đều ngoài cửa
  (setup 11:42:39Z, driver 11:43:01Z, pin187.py 11:43:47Z + chạy 11:43:48Z, analyze 11:45:12Z,
  windows.py 13:30:35Z, relaunch daemon 13:28:21Z, freeze 14:01:33Z, analyze 14:01:46Z, pin188.py +
  chạy 14:02:22Z, LIMITS 14:03:10Z). Bài học F-235-T9-2 đã áp dụng: KHÔNG script nào của T9 rơi vào cửa.
- Nền T9 xác minh KHỚP: agg-236 93.820 B / `414df610` lúc mở (11:41Z) và lúc kiểm lại trước khi viết
  LIMITS (14:03Z) — KHÔNG ĐỔI; agg-234 `006b7c5d`, agg-235 `bb7c312c`, GAP 1.692.759 B / `dec055a5`.
- 4 script đo giống hệt đợt 236 (copy byte-for-byte, md5 khớp §10.2 T9-236): sampler.sh, b2watch.sh,
  probe-once.py, sampler-autotrigger.py.

## §3. CA / OUTAGE / (m)

- **CA #68 KHÔNG TÍNH (đề xuất — NHẠY).** Run 917d0ef6 SUCCEEDED, cf-cuối **7 s < 60**
  (finished 1796469869 = 11:24:29Z; claimed-cuối 1796469862). Họ CA GIỮ **53 = 29S/16T/8F**.
  SUCCEEDED chain **0 → 1**. Nhạy lần thứ 2 liên tiếp (sau #67); chuỗi verdict nhạy **1 → 2**.
  Trường hợp viết-lại-không-event thứ 20 (F-218); chuỗi liên tiếp **3 → 4**; thuộc mẫu (c2) thứ 2.
  Parent quyết ở §14.2-237 (cả verdict lẫn chuỗi nhạy).
- **OUTAGE: KHÔNG CÓ MỚI.** Cửa sổ đợt 236 (dispatch 917d0ef6 → dispatch 8bdc2bf4,
  10.743,400 s = 2h59m03s): 34 event, 13 nhóm, 12 gap l2f, **gap max 1.800,000 s**,
  0 gap > 1.900 s. SQL lag() 1.800,000256 s KHỚP l2f. Tổng outage GIỮ **18**.
  Slot-lành KHÔNG LÀNH (HB 6/6 đúng giờ; DR 0/3; FP 3/3 đúng giờ; chuỗi 0 → 0).
  Lũy kế HB **880 → 886**, DR 482 → 482.
- **(m) thô #187: 47,496 / 47,565 / 47,601 ms** (MỚI — 3 legs, run 917d0ef6 duy nhất);
  #186 kiểm lại KHÔNG ĐỔI 46,728/46,798/46,826 ms (CHỈ run c1d8e8b8 nằm ngang reboot #186 →
  T2-237 có thể chốt FINAL); **#188 SƠ BỘ RỖNG**; #185 RỖNG.
  Lưu ý phương pháp: query cột started_at < btime < finished_at trả 0 hàng cho cả #186 lẫn #187
  (started_at bị viết lại về giờ requeue) — phải dùng event.
- **(m) #56 attempt 78: +0 (lần thứ 17 liên tiếp, các đợt 62–78); tổng GIỮ 222, STILL CONDITIONAL.**
  18 W-counts ALL = 0; file-based (vii) 330 file (byte-identical với lần 77); token_usage kiểm lần 13:
  0 rows — wipe lần 2 vẫn tồn tại, KHÔNG bằng chứng wipe lần 3. DB totals: thread_actions 11.007 → 11.050
  (+43); message_threads 1.007 → 1.015 (+8); message_mailbox 4.833 → 4.706 (−127, purge/compaction);
  agent_message_token_usage 2.633 → 2.601 (−32); resume_projection 79.024 → 78.963 (−61).
- Cửa sổ CA 7 ngày: 56 run; chuỗi A 18 dòng (6S/8T/4F, tổng 10.304); sub-60: 18 run, tổng 215;
  tổng cf 11.651. 29d27415 BỊ PRUNE; min mới 4797ed0b sống ở đúng max−604800; luật "<" dẫn
  **14–3 (17 đợt)**; mô hình "min = max − 604.800" GIỮ. Phantom 18 (GIỮ). Run 268 VẪN KHÔNG CÓ HÀNG
  job_runs (hàng không bao giờ được tạo).
- **DR VẪN TẮT** (enabled=false; next 1796288400 đã quá hạn; last/last_success 1796119200).

## §4. ENOSPC / Replay / pin-cuối / fold / E-247 / RAM / B2 / live-check / birefnet

- **ENOSPC #186 FINAL = UNDETERMINED + ENOSPC #187 FINAL = UNDETERMINED (đề xuất, fail-closed).**
  #186: số cuối quan sát 50 @09:01:25Z, đuôi mù **1.701 s**; #187: số cuối quan sát 69 @10:50:19Z,
  đuôi mù **2.173 s** (journal mất theo reboot — T2 xác minh trực tiếp `journalctl --list-boots`
  chỉ còn #188). Tiền lệ bắt buộc: #180–#185 đều UNDETERMINED, kể cả #182 đuôi mù 327 s.
  **Chuỗi đề xuất: #186: 89 → 90; tập 34 → 35; liên tiếp 24 → 25 (#162–#186).
  #187: 90 → 91; tập 35 → 36; liên tiếp 25 → 26 (#162–#187).**
  ENOSPC #188 thô 57 dòng @12:35:50Z (đang tăng ~1/phút; FINAL thuộc T2-238).
- **Replay #186 = REPLAY ĐẦY ĐỦ (FULL), 172/172 — đề xuất parent chốt CHÍNH THỨC**
  (verify `verify-t5-237-186.py` **51/52 PASS, 1 FAIL** duy nhất là tiêu chí strict no-stall do khe
  **797 s trước-cài** (07:29:44Z → 07:43:01Z, pha apt tải gói; 0 cài trước khe, 0 cài kẹt trong khe;
  đợt cài sau khe chạy thẳng 172 cài trong 1m34s, khe lớn nhất 2 s). 172 dòng install, 172 tên distinct,
  0 thiếu/0 ngoài tập #167; cả 2 WebKitGTK có; gdb CÓ; NEED-13 đủ; 220 dòng status installed; poll0 PASS;
  GST thư mục thật (apt); không repair. Boot #186: btime 1796455733, chết 09:29:46Z, sống 7.253 s.
  **Chuỗi replay đầy đủ liên tiếp đề xuất: #184=1 → #185=2 → #186=3**; chuỗi repair GIỮ 12.
  Parent đã phán ở (f)-236: áp tiêu chí ≤60 s cho khe TRONG lúc cài, không áp cho khe trước-cài.
- **Pin-cuối #187 = KHÔNG XÁC ĐỊNH ĐƯỢC (đề xuất; T9+T5 đồng thuận).** n=82/82 mẫu mỗi sampler
  (09:31:17–10:52:20Z); **23 mẫu == CEIL liên tiếp** (10:23:19–10:45:20Z); max 6.443.824 = 100,00% CEIL;
  mẫu cuối bal 5.726.784 = 88,87%; gap tới CEIL 717.040 kB; **đuôi mù 2.052 s / 2.054 s** (~34 phút —
  sampler dừng ~10:52Z, #187 chết 11:26:32Z); tái ghim cần 174,5 s (1/11,76 đuôi mù); burst cần chỉ
  349,4 kB/s = 0,038× burst #173. Đối chiếu T9-237: **31/32 khớp tuyệt đối + 1 ghi chú phương pháp**
  (burst live: T9 hardcode đuôi mù 2.052 s cho cả hai sampler → 349,4 kB/s; đúng theo đuôi live 2.054 s
  là 349,1 kB/s — chênh 0,3 kB/s, không đổi verdict — xem §12(g)).
  Phân biệt rõ: ghìm giữa đời (E-247 lần 5) ≠ ghìm lúc chết.
- **Pin #186 kiểm lại: KHÔNG GHIM (FINAL, KHÔNG ĐỔI) — T5 đối chiếu độc lập 38/38 MATCH với
  `t9-236-pin186.out`** (n=62/62, 0 CEIL, max 5.433.756 = 84,33% @07:32:43Z, đuôi mù 20 s/21 s,
  tái ghim 517,0 s).
- **Fold — kiểm lần thứ 25, FOLD GIỮ #17** (ledger ts 1796433683 KHÔNG ĐỔI, added 173 KHÔNG ĐỔI;
  fold output byte-identical với fold-236.out, md5 `6d9c3c49`).
- libevent-2.1-7 vẫn KHÔNG candidate (**lần thứ 27** đo trực tiếp); libevent-2.1-7t64 ĐÃ CÀI.
- Quan sát: watcher-236 dừng poll 09:26:07Z (~3,5 phút trước reboot #186→#187; 6–7 poll vắng) —
  nguyên nhân chưa rõ, T56-237 điều tra.
- **Pin-cuối #188 = KHÔNG GHIM (đề xuất; T5-238 đối chiếu chéo, parent quyết FINAL).**
  Main n=103 (11:43:09–13:25:17Z), live n=104 (11:43:09–13:26:10Z). **0 mẫu CEIL cả hai sampler.**
  Max bal 5.622.620 = **87,26%** (main) / 5.761.156 = **89,41%** (live). Mẫu cuối: main 13:25:17Z bal
  5.622.620 = 87,26%, gap tới CEIL 821.204 kB; live 13:26:10Z bal 5.761.156 = 89,41%, gap 682.668 kB.
  Đuôi mù **58 s (main) / 5 s (live)**; tái ghim cần 125,3 s / 104,2 s ở tốc độ leo nhanh nhất đã thấy
  (+393.216 kB/phút) — gấp 2,16× / 20,8× đuôi mù. Burst cực đoan: 14.158,7 kB/s trong 58 s (main) =
  **1,54× burst tối đa #173**; 136.533,6 kB/s trong 5 s (live) = **14,8×**. Verdict đứng cả trong
  trường hợp xấu nhất (+33 s). Caveat: đầu đời mù 997 s (11:26:32–11:43:09Z) không quan sát được;
  mẫu đầu đã ở 76,44% CEIL — KHÔNG loại trừ #188 từng ghìm trong đầu đời (câu hỏi E-247, không phải
  pin-cuối). (Chi tiết §2/T9-237; tóm tắt §2/T9 ở trên.)
- **E-247: KHÔNG GHIM MỚI trong đợt 237 — 0 mẫu CEIL trên cả 2 boot** (#188: 103/104 mẫu; #189: 34/34
  mẫu). Sampler chính n=137, live n=138 (11:43:09–14:01:22Z). **E-247 VẪN MỞ** theo (f)-236; không có
  lần ghìm thứ 6. Chuỗi ghìm quan sát được giữ #176/#177/#178/#180/#187 (5 lần).
  **CẢNH BÁO cho T9-238:** balloon #189 leo đều 4.755.648 @13:28:21Z → 6.028.572 @14:01:22Z
  (+1.272.924 kB trong 33 phút); 6 mẫu cuối tăng liên tục; tốc độ cặp cuối +60.740 kB/phút → tới CEIL
  sau ~6,8 phút nữa nếu giữ đà (tức ~14:08Z). #189 có thể ghìm ngay sau khi đợt đóng — T9-238 theo dõi sát.
- **RAM min đợt 237 = 210.340 kB** (main, #189 @14:01:22Z, mẫu cuối đợt, bal 6.028.572, load1 0,36).
  **Kỷ lục 196.692 kB VẪN GIỮ** (210.340 > 196.692). Sampler chính n=137: min 210.340, max 5.392.312
  @12:50:15Z (#188); mean 1.820.441,6; gateA 88/137; CEIL 0; load1 max 9,86; avail <512k 11;
  avail <300k 1; bal ≥6M 1. Sampler live n=138: min 231.344 @14:01:22Z (#189); max 5.540.268
  @12:50:10Z (#188); mean 1.800.374,3; gateA 85/138.
- **Live-check #56: KHÔNG ĐẠT.** Live avail max toàn đợt 5.540.268 kB (#188 @12:50:10Z) = 88,1% GUARD;
  trên #189 max chỉ 1.803.288 @13:30:21Z = 28,7% GUARD. 0/138 mẫu ≥ GUARD.
  Tổng live = 5.305 + 138 = **5.443**; tổng FIRE giữ 2 (0 WOULD-FIRE đợt này).
- **B2 #48: 363 spikes** (tất cả trên #188; 0 spike trên #189); top chrome 154; load1 max (watcher)
  9,86; 0 spike sau 13:22:31Z. Phủ sóng 115m34s → **~188 spike/giờ** (riêng #188: 363 spike / 82m33s
  ≈ 264/giờ; #189: 0 spike / 33m01s). Đợt 236: ~112/giờ.
- **Birefnet lần thứ 86: 0** — trigger không bao giờ nổ (consec=0 suốt 138 mẫu live);
  không có `birefnet-trigger.log`.
- **ENOSPC #188 thô: 79 @13:00:55Z** (mẫu cuối quan sát; mở 11 @11:43:09Z; T56-237 đếm 57 @12:35:50Z —
  khớp đà tăng ~0,87/phút). Đuôi mù 13:00:55Z→13:25:42Z = 1.487 s (khung date); journal #188 mất theo
  reboot (T9 xác minh: `journalctl --list-boots` nay chỉ còn #189). FINAL → T2-238.
  **ENOSPC #189 thô: 1 @13:28:21Z → 29 @14:00:02Z** (FINAL → T2-238).
- **Headroom: 0/0/0/0/0/0** — 6 probe, trần inotify 63.737.

## §5. Boot — #188 sống 7.150 s; #189 MỚI giữa đợt (reboot lần thứ 8 liên tiếp); POSTBOOT #187 FAIL

- **Reboot #187→#188 lúc 11:26:32Z** (btime 1796469992, boot_id
  `c46bc7b6-ea81-4391-a1fd-c8ac37e7e260`; #187 sống **7.006 s** = 1796469992 − 1796462986).
  **KHÔNG lên kế hoạch, lần thứ 7 liên tiếp**; xảy ra TRƯỚC khi đợt 237 mở (11:35:51Z) —
  đợt 237 bắt đầu trên #188.
- **REBOOT #188→#189 lúc 13:25:42Z — GIỮA ĐỢT 237, KHÔNG lên kế hoạch, lần thứ 8 liên tiếp.**
  #188 sống **7.150 s** (1796477142 − 1796469992). #189 MỚI (btime 1796477142, boot_id
  `f81f02ed-2eab-4fc0-800e-6e7bb7511435`). Phát hiện bởi T9-237 (luồng duy nhất còn đo lúc reboot —
  sampler chạy tới 13:25:17Z/13:26:10Z); **T10 xác minh trực tiếp 14:07:15Z:** `uptime -s` =
  2026-12-05 13:25:42; boot_id `f81f02ed-2eab-4fc0-800e-6e7bb7511435` — KHỚP T9.
  Reboot giết cả 4 daemon T9; T9 relaunch 13:28:21Z (gate sạch).
  **Đính chính:** 10/12 luồng nộp cờ trước 13:00Z nên LIMITS của họ ghi "KHÔNG reboot giữa đợt" đều
  ĐÚNG tại lúc viết — nay LỖI THỜI ở điểm này (T9 §10.5; xem §12(m)). Chuỗi reboot giữa đợt KHÔNG đứt:
  #181→#187 là 6 đợt liên tiếp, #187→#188 xảy ra trước đợt mở (không tính vào chuỗi giữa-đợt),
  **#188→#189 là lần thứ 8 liên tiếp GIỮA đợt** (cách đếm nhất quán (f)-235/(g)-236).
- **Boot #188 XÁC MINH TRỰC TIẾP (T10-237):** `uptime -s` = 2026-12-05 11:26:32 = btime 1796469992;
  `/proc/sys/kernel/random/boot_id` = `c46bc7b6-ea81-4391-a1fd-c8ac37e7e260` (đọc trực tiếp 11:41Z);
  khớp T01-237 survey 12/12 nguồn, T7, T2, T5, T56, P1/P2/P3/P4/T4.
  (P4 §0/§14 ghi btime "12:26:32Z 04/12/2026" là SAI — xem §12(a).)
- **Marker — đề xuất 125 → 127 (cách đọc A).** T01-237: #187 tái dựng đầy đủ + #188 khảo sát 12/12
  → đề xuất marker 125 → 127 (cách đọc A — đếm cả #187 tái dựng + #188); dự phòng **126**
  (chỉ #188) — parent quyết. **Lưu ý mới:** #189 nay đã xuất hiện (13:25:42Z) nhưng CHƯA được khảo sát
  12/12 (survey #189 → T01-238); parent quyết marker có tính #189 không (127 hay 128) ở §14.2-237.
  T9-237 §8 ghi marker 125 (đề xuất T01-237: 125 → 127 cách đọc A, dự phòng 126 — parent quyết).
- **POSTBOOT #187 FAIL** (T56 đề xuất — parent có thể hạ xuống UNDETERMINED): dpkg.log #187 = 2 dòng
  không đổi 10:00:25Z → 11:06:20Z (0 package cài qua dpkg trong 96+ phút; NEED 13 không đủ);
  lib 6/6 THIẾU; O8 WebKit FAIL phù hợp. **Caveat: parent có thể hạ xuống UNDETERMINED** (không có poll
  chính thức bằng script postboot; 20 phút cuối 11:06:20Z → 11:26:32Z không quan sát trực tiếp).
  Replay #187 chính thức thuộc T5-238 (T56 nói "Replay #187 chính thức thuộc T5-237" là SAI theo
  (m)-236 — (m)-236 giao Replay #186 cho T5-237; xem §12(b)).
- **POSTBOOT #188 thuộc T56-238** (không phải POSTBOOT #188 — T56-237 chỉ quan sát #188 check-only
  exit 0 lúc 11:50:24Z, NEED 13/13). Replay #188 CHẠY THẬT (sơ bộ): viết 11:27:36–11:34:50Z
  (boot+64s → boot+8m18s), 1.519 dòng, md5 `af3c4136`.
- **Watcher-237 chạy** (pid 90341, START 11:50:22Z, boot #188, MONITOR-ONLY).
  Khoảng không-watcher 236→237 = **2h20m36s** (dài nhất từ trước tới nay).
  Watcher-236 chết cùng reboot 09:29:46Z; poll cuối 09:26:07Z (~6 poll sau bị bỏ qua trong cửa DECODE #2
  — đúng luật).
- **Prune 108:** xóa 1 file (cooldown-t8-round206, mtime 28/11 13:34:28Z, expiry 05/12 13:34:28Z —
  xóa TRƯỚC mốc ~59 phút, theo quy tắc cửa sổ đứng parent (m)-236 GIỮ); queue **59 → 58**;
  tồn đọng **GIỮ 30**. **Đính chính brief:** brief ghi "Tồn đọng 29 → 30" — chuyển đổi đó ĐÃ xảy ra
  ở prune 107; prune 108 là 30 → 30 (xem §12(h)).
- **STALE GIỮ 15** (ACQ 1.174, REL 1.159). **ENOSPC #188 thô 57 dòng @12:35:50Z** (đang tăng ~1/phút;
  FINAL thuộc T2-238).
- **REDO GIỮ ĐÓNG WONTFIX** (F-226-T8-9, parent (f)-233); unit file còn (md5 `63c77cea`) nhưng chuỗi
  runtime chết — đúng nguyên nhân gốc, KHÔNG bằng chứng mới.
- **DR VẪN TẮT** (enabled=false; F-233-T56-5 GIỮ MỞ).
- Survey #189 → T01-238.

## §6. Thử nghiệm tách pha (A) — cơ chế ĐẠT lần 2; tiêu chí đồng hồ KHÔNG ĐẠT lần 2; F-227-P2-2 GIỮ MỞ

- **P2 đo 5 lần nặng đều trong khe:** 5 lần nặng chính 0 chồng lấn DECODE, 0 phút chờ
  (chi phí chồng lấn 0 s = 0%; 236: 0 s; 235: 871 s = 76%). P3 KHÔNG mở DECODE trong 10 phút đầu đợt
  (marker DECODE đầu tiên 11:50:36Z, sau khe).
- **Tiêu chí:** (1) 0 lần chạy P2 chồng lấn DECODE ✓ (theo đồng hồ thực — P3 không mở DECODE tới
  11:50:38Z); (2) 0 phút P2 chờ DECODE ✓; (3) cả 4 pass P2 ≥0,90× mọi case ✗ —
  **toàn đợt 0,47–0,88×; 0/4 pass đạt ≥0,90×** (pass d chậm nhất 0,47–0,57× dù 0 chồng lấn);
  (4) phía P3: pass a chờ poll tải **5m17s** (11:59:14→12:04:31; b 3m50s, c 3m20s, d 2m03s) —
  **KHÔNG ĐẠT SÁT NÚT** (vượt 5 phút; là poll tải máy, không phải tranh DECODE — parent phán (4)
  có tính là đứt không).
- **Lưu ý khe (P2):** P2 spawn 11:41:23Z (5,5 phút sau đợt mở) nên theo đồng hồ đợt-mở chỉ render + pan-a
  nằm TRỌN trong khe 10 phút (11:35:51–11:45:51Z); pan-b kết thúc 11:45:56Z (5 s sau khe đóng); pan-c/d
  ngoài khe theo đồng hồ đợt-mở nhưng trong khe theo đồng hồ P2-spawn. P2 ghi cả hai đồng hồ,
  KHÔNG tự kết luận — parent/T10 phán: khe tính từ spawn hay đợt mở — parent làm rõ.
- **Kết luận:** (A) tách pha thành công về cơ chế lần 2, nhưng KHÔNG đủ để đóng F-227-P2-2
  (đồng hồ chậm do nguyên nhân khác, không phải DECODE). **F-227-P2-2 GIỮ MỞ.**
  P2 + P3 đề xuất GIỮ (A) làm lệ đứng — parent quyết; CHƯA áp dụng (B).

## §7. Yên #104 + sổ đề xuất + median chain + labellag

- **Yên #104: 0/1 — KHÔNG ĐẠT (hết 3 attempt, không có lượt hợp lệ).** Cả 3 attempt đều chạy xong
  20/20 (exit 0), KHÔNG attempt nào wedged, nhưng KHÔNG attempt nào hợp lệ: att1 LOP B VI PHẠM
  (B2 — load1 max 6,03; 71 spike ≥3,0, 40 trong cửa đo, 48 vượt 4) + tickCost median 79,0 ms > 60;
  att2 LOP B VI PHẠM (load1 max 5,51; 49 spike, 20 trong cửa, 24 vượt 4) + tickCost 82,0 ms > 60;
  att3 LOP B ĐẠT 5/5 (load1 max 3,85; 17 spike, 0 vượt 4) NHƯNG tickCost median 64,0 ms > 60 →
  fail-closed theo quyết parent đợt 146 §12.3(j) (F-146-T4-1). Hết ngân sách 3 attempt; poller thoát
  exit 11 lúc 12:49:17Z. **Chuỗi 0-valid 0 → 1 (đề xuất, parent quyết — tiền lệ đợt 179: đợt 0-valid
  đầu tiên sau khi đứt thì chuỗi tính lại từ 1).**
- **Sổ đề xuất: 188/191 distinct, occ 280/299 — CHƯA THĂNG CẤP** (đề xuất, parent quyết riêng;
  biến thể nếu không chấp nhận 230-proposed: 182/185 distinct, occ 272/291; seq mới 361).
  Cộng dồn: distinct 187/190 → 188/191 (+1/+1); occ 276/295 → 280/299 (+4/+4).
- **Median chain GIỮ NGUYÊN — n 61, mean 48,1393 ms; P3' GIỮ 66; gap GIỮ 5.** Labellag (b) + lag5:
  không có lượt hợp lệ → cả hai chuỗi 0 GIỮ 0.
- P1/P3-A1/P7 chỉ là chẩn đoán (không có lượt hợp lệ): att2 YẾU/YẾU/ĐÚNG (n=1);
  att3 SAI (3/3, p=0,0143)/SAI (2/3, p=0,161)/ĐÚNG.
- Cửa W1: att1 **12:29:25–12:33:15Z**; att2 **12:36:35–12:40:32Z**; att3 **12:44:53–12:48:33Z**.
  Cửa DECODE quan sát trong phiên poll: #1 11:50:49–11:53:52Z (~183 s); #2 11:54:37–12:29:24Z (~2087 s).
- **F-237-T4-9: 9 ứng viên W1 — parent/T10 phán** (không có file repo-1 nào; 5 ở W1a, 1 ở W1b,
  3 ở W1c) — xem §8.
- **F-237-T4-13: DECODE — 0 vi phạm** (2 cửa; mọi lần ghi ngoài cửa, có kiểm gate riêng; poller đệm
  log trong cửa theo F-227-T4-2, xả sau khi marker gỡ).
- **F-237-T4-14: T4 TỰ BÁO THIẾU KIỂM GATE** — sửa `scan-windows-237.py` + `scan-windows-237-outer.py`
  lúc ~12:50Z mà KHÔNG chạy `gate237.sh` riêng trước (thiếu sót THỦ TỤC; thực chất SẠCH — driver log:
  marker gỡ 12:29:04Z, không tạo lại; marker vắng lúc kiểm 12:34:39Z và 12:51:18Z; poll log
  decode-flag=0 ở mọi poll #62–#71). Đề xuất parent phán **KHÔNG VI PHẠM**.
- Gate0 đợt này hoàn toàn dựa vào check-only của chính T4 (cờ T5 KHÔNG BAO GIỜ xuất hiện; POSTBOOT #188
  thuộc T56-238; POSTBOOT_FAIL là của #187) — lần đầu gate0 dự phòng phải gánh cả đợt. Poller 1 instance
  đo thật (71 poll, exit 11) + 0 test (bỏ qua có ý, khe tách pha P2 — giữ cửa đóng + bỏ qua check-only
  đến 12:10Z). Không lỗi setup (check-files PASS trước setup + cả 3 attempt; 5 script T4-227 md5 nguyên).
  Header poller ghi deadline cũ 10:30Z (lỗi text; DEADLINE_S thật 13:30Z — F-237-T4-16).

## §8. DECODE / W1 — vi phạm tự báo + ứng viên (T10-237 đề xuất, parent phán ở §14.2)

### Cửa đợt 237 (nguồn: P3-237, T4-237 §7, P2-237 flagwatch)

- W1a 12:29:25–12:33:15Z; W1b 12:36:35–12:40:32Z; W1c 12:44:53–12:48:33Z (T4, giờ chính xác).
- DECODE: smoke 11:50:36–11:53:47Z; driver 11:53:56–12:29:04Z (P3; khe marker ~9 s 11:53:47–11:53:56Z
  giữa smoke và driver). T4 poll quan sát DECODE #1 11:50:49–11:53:52Z + #2 11:54:37–12:29:24Z
  (độ hạt poll). P2 flagwatch thấy DECODE đầu 11:50:38.429Z.
  Đồng hồ tường chạy NHANH ~33 s — mọi so sánh mtime xuyên luồng mang độ bất định ~33 s.

### DECODE — 2 vi phạm tự báo (đề xuất 39 → 41)

- **F-237-P2-1 (P2 TỰ BÁO — VI PHẠM):** volkey attempt 1 chạy 11:50:26–11:51:40Z,
  **chồng lấn cửa DECODE 11:50:38–11:51:39Z** (flagwatch 31 dòng) + thiếu `crossOrigin="anonymous"`
  → 1.720 mẫu toàn 0. Attempt 1 VOID, lưu nguyên làm bằng chứng, KHÔNG dùng số nào cho verdict;
  attempt 2 hợp lệ (12:34:13–12:36:18Z, gate sạch). **T10-237 đề xuất: VI PHẠM.**
- **F-237-P1-1 (P1 TỰ BÁO — VI PHẠM):** ghi 11:50:41Z (`ddk237.mjs` + `ddk237-v2s.mjs`,
  block self-test) và 11:51:05Z (`ddk237-c1.spec.json` qua `graphOf`) trong cửa DECODE mở
  11:50:36.738Z. Nguyên nhân: kiểm gate 1 lần lúc setup rồi ghi dồn dập; `graphOf` ghi spec trước
  mọi kiểm gate. Đã sửa: thêm kiểm gate đầu script. **T10-237 đề xuất: VI PHẠM.**
- **KHÔNG phải vi phạm:** P3 0 (của mình); P4 0 (1 ABORT + 47 BLOCKED chặn đúng); T2 0 (abort đúng,
  0 byte); T5 0; T7 0; T56 0; T01 0; T4 0 (F-237-T4-13).
  **F-237-T4-14 (thiếu kiểm gate riêng khi sửa script quét ~12:50Z — thủ tục thiếu, thực chất sạch,
  không cửa nào mở): đề xuất KHÔNG VI PHẠM** (xem §7).
- [T8 — chưa có dữ liệu DECODE/W1 (thiếu cờ lúc đóng).]
- **Chuỗi DECODE đề xuất: 39 → 41** (F-237-P2-1 + F-237-P1-1). Parent quyết.

### W1 — 5 vi phạm đề xuất + 1 ứng viên miễn trừ (chuỗi GIỮ 0)

Chuỗi W1 đang 0 (đã đứt từ trước); bất kỳ vi phạm nào cũng GIỮ 0. Các ứng viên (T4-237 F-237-T4-9,
9 file; T10 đã xác minh độc lập trên đĩa lúc 13:22Z bằng stat birth/mtime):

1. P1 `scratch/ddk237.mjs`, mtime **12:29:28.838Z** trong W1a; birth 11:50:01Z.
2. P1 `scratch/ddk237-v2s.mjs`, mtime **12:29:28.837Z** trong W1a; birth 11:50:01Z.
3. P3 `analysis237-nohup.out`, birth **12:29:31.849Z** trong W1a — **ĐÃ XÁC NHẬN là vi phạm
   F-237-P3-1** (P3 tự báo).
4. P3 `analysis237.log`, birth **12:29:31.863Z** trong W1a — **cùng F-237-P3-1**.
5. P1 `ddk237-v2s-run.log`, birth **12:29:36.431Z** trong W1a; mtime 12:35:11Z.
6. P1 `buf/a-ddk-6.wav`, birth **12:36:35.949Z** trong W1b (309 ms sau marker att2) —
   **P1 tự báo trong F-237-P1-2**.
7. T9 `b2-spikes.log`, mtime **12:46:46.759Z** trong W1c; birth 11:43:09Z — daemon append —
   **T9 XÁC NHẬN là F-237-T9-1** (T9 tự báo; append của daemon b2watch lúc 12:46:46Z trong W1c,
   spike cuối trong W1c, load1 3,14; đề xuất MIỄN TRỪ theo tiền lệ đứng daemon append (p)-204..208 —
   parent quyết).
8. P1 `scratch/analyze237.py`, birth = mtime **12:47:17.077Z** trong W1c.
9. P1 `scratch/kfvol237.mjs`, birth **12:46:15.721Z** trong W1c; mtime 12:51:01Z.

- **F-237-P3-1 (W1a, 2 file, tự báo — VI PHẠM):** P3 khởi động analysis lần 1 lúc 12:29:31Z
  (6 s sau khi W1a mở) dù kiểm gate ngay trước đó đã báo BLOCKED — dòng khởi động không nằm trong
  chuỗi `&&` nên vẫn chạy. Ghi `analysis237-nohup.out` + `analysis237.log` trong W1a.
- **F-237-P3-2 (W1b, 2 file, tự báo — VI PHẠM):** bước flush-pool của analysis lần 2 (bắt đầu
  12:36:03Z lúc gate CLEAR) chạy dài 72 s, W1b mở giữa bước (12:36:35Z); kết thúc 12:37:15Z —
  trong W1b — ghi `flush-pool237-out.txt` + dòng hoàn thành vào `analysis237.log`.
  (File đã bị analysis3 ghi đè nên T4 không quét thấy; P3 tự báo trung thực.)
- **F-237-P1-2 (W1b, tự báo — VI PHẠM):** `ddk237-run.log` nhận ghi lúc 12:36:37Z trong cửa W1 mở
  12:36:35.65Z; `buf/a-ddk-6.wav` xong 12:36:36, bắt ngang lúc W1 mở.
- **F-237-P1-3 (T10 phát hiện — VI PHẠM đề xuất):** P1 ghi trong W1a: 2 script mtime 12:29:28Z
  (sửa thêm kiểm gate — script ddk237 chứa dòng "F-237-P1-1: kiểm gate TRƯỚC khi graphOf ghi spec lần đầu",
  dòng 105; tức lần sửa diễn ra lúc **12:29:28Z, 3 s sau khi W1a mở 12:29:25.458Z**) + run-log birth
  12:29:36Z — 3 file, 1 cửa. P1 KHÔNG tự báo các lần ghi này (xem §12(c)).
- **F-237-P1-5 (T10 phát hiện — VI PHẠM đề xuất):** P1 tạo script trong W1c: kfvol237.mjs birth
  12:46:15Z + analyze237.py birth=mtime 12:47:17Z — 2 file, 1 cửa. P1 KHÔNG tự báo.
- **Đề xuất MIỄN TRỪ:** T9 `b2-spikes.log` mtime 12:46:46.759Z trong W1c (birth 11:43:09Z) —
  daemon append, **T9 XÁC NHẬN là F-237-T9-1** (tự báo; append b2watch 12:46:46Z trong W1c);
  tiền lệ đứng (p)-204..208 (parent quyết).
- Quét W1 của T4: repo-1 W1a/W1b/W1c = 0 cả hai lần quét; hidden_files (trừ round237-t4):
  W1a=2, W1b=0, W1c=2 (cùng các file trên).
- Tổng đề xuất **5 vi phạm W1** (+ 1 daemon append T9 đề xuất miễn trừ). Parent quyết số cuối +
  có tách/gộp F-237-P1-3/P1-5 hay không. **Chuỗi W1 GIỮ 0.**
- **T8 — chưa có dữ liệu W1/DECODE** (thiếu cờ lúc đóng; cập nhật ở 238 nếu T8 nộp muộn).

## §9. Đối chiếu chéo (T10-237 kiểm độc lập từ LIMITS các luồng + đĩa)

- **N11b P3 = P4 khớp từng số ở bản ghi CHUẨN** (n=44, tổng 137,791, mean 3,132, median 2,502,
  ĐẠT 40/44, sorted giống hệt; điểm mới b/c TINH; a/d/long loại). Chỉ THAM CHIẾU khác định nghĩa
  (P4 n=47 vs P3 không ghi số tham-chiếu đợt này).
- **J15 0/819, biên 0,318 s** (P3 + P4 khớp); **playFalse 0 hit** (P3 + P4 khớp);
  **RMS=0 (A) 2 mẫu** (long idx 1780, b idx 419 — P3 + P4 khớp); **PFR 0/207** (P3 + P4 khớp);
  **drift 114 cụm / overBar 767** (P3 + P4 khớp từng pass, trừ d max thô-vs-S2 đã giải thích);
  **J live 34/34** (P3 + P4 khớp); **re-decode 3/5, lũy kế 75/105** (khớp); **flush ≥6 s 26/57** (khớp).
- **Pin #187: T5 + T9 đồng thuận** (T5 đếm độc lập, đối chiếu T9-237 `t9-237-pin187.out` 31/32 khớp
  + 1 ghi chú phương pháp — xem §4; T10 đã đọc trực tiếp LIMITS T9 lúc 14:07Z — T9 §1 xác nhận
  từng số: n=82/82, 23 mẫu CEIL liên tiếp, max 6.443.824 = 100,00% CEIL, mẫu cuối 5.726.784 = 88,87%,
  đuôi mù 2.052 s / 2.054 s, tái ghim 174,5 s, burst 349,4 kB/s (main) / 349,1 kB/s (live — đính chính)).
- **Pin #188: T9 đề xuất KHÔNG GHIM** (0 mẫu CEIL trong 103/104 mẫu; đuôi mù 58 s / 5 s; xem §4) —
  T5-238 đối chiếu chéo, parent quyết FINAL.
- **E-247: T9 xác nhận 0 mẫu CEIL trên cả 2 boot** (#188: 103/104; #189: 34/34) — KHÔNG ghìm mới;
  E-247 VẪN MỞ theo (f)-236.
- **(m)/ENOSPC:** T2 vs T7 đồng thuận (m) #186 (3 legs, chỉ c1d8e8b8 nằm ngang); ENOSPC #186/#187
  thô khớp giữa T2/T56/T9-236; ENOSPC #188 thô khớp giữa T56 (57 @12:35:50Z) và T9 (79 @13:00:55Z,
  đà ~0,87/phút); B2 theo cửa của T9 khớp T4 §5 (khác phạm vi đếm, không mâu thuẫn); yên #104 của T9
  §7 khớp T4 (0/1, att1/att2 LOP B VI PHẠM, att3 tickCost 64,0 ms > 60).
- **Reboot #188→#189: T9 phát hiện; T10 xác minh độc lập trực tiếp 14:07:15Z** (`uptime -s` =
  2026-12-05 13:25:42; boot_id `f81f02ed-2eab-4fc0-800e-6e7bb7511435`) — KHỚP T9.
  10 luồng nộp trước reboot ghi "KHÔNG reboot giữa đợt" ĐÚNG tại lúc viết (xem §12(m)).
- **Pin #186: T5 đối chiếu độc lập 38/38 MATCH với T9-236.**
- **E23 kiểm lại:** P1-237 KHÔNG kiểm lại E23 (P1 làm ducking/volkey/meter; E23 kiểm lại thuộc
  P1-236/235 — P1-237 không nhắc E23).
- **(m)/ENOSPC:** T2 vs T7 đồng thuận (m) #186 (3 legs, chỉ c1d8e8b8 nằm ngang); ENOSPC #186/#187
  thô khớp giữa T2/T56/T9-236.
- **Boot #188:** T01 (12/12) + T7 + T2 + T5 + T56 + P1/P2/P3/P4/T4 đều xác minh trực tiếp btime
  1796469992 / boot_id `c46bc7b6-…` (trừ P4 ghi sai btime — xem §12(a)).
- **Bundle:** Be6dw1tm (`741a2b93…`) KHÔNG ĐỔI lúc P2/P3/P4 đo; P1 build bundle mới
  `index-ybuJUXAO.js` (`53f34cc5…`) SAU khi đo xong (fix clamp) — không mâu thuẫn.
- **Đồng hồ tường chạy NHANH ~33 s** (mốc 233/234/235/236) — mọi so sánh mtime xuyên luồng mang độ
  bất định ~33 s.
- **T8 — THIẾU cờ:** harness 6/6, O8, chuỗi kẹt live chưa có bằng chứng đợt 237 trong tay T10
  (xem §2/T8).

## §10. Bàn giao cho đợt 238 (đề xuất parent chốt ở §14.2-237)

1. **(m) #187 FINAL + (m) #188 FINAL → T2-238; ENOSPC #188 FINAL → T2-238; Replay #187 → T5-238;
   POSTBOOT #188 → T56-238; survey #189 → T01-238; pin-cuối #188 → T5-238** (T9 đề xuất KHÔNG GHIM —
   xem §4); **ENOSPC #189 thô (1 @13:28:21Z → 29 @14:00:02Z) → T2-238 FINAL.**
2. **Blind #79 / EPERM #155 / hole #35 / (m) #56 attempt 79 → T2-238; evidence #102 → T2-238.**
3. **N2a lần 42 ở 238** (GIỮ CHƯA); **F-236-P1-1 đã sửa xong ở 237**;
   **F-236-T8-6 (O8 WebKit FAIL) → T8-237/238** (điều tra sâu — T8-237 THIẾU cờ, chưa có bằng chứng).
4. **E-247 đã MỞ LẠI → T9-237/238 theo dõi** (ghìm lần 5 trên #187; KHÔNG ghìm mới trên #188/#189
   trong đợt 237; **CẢNH BÁO: balloon #189 leo nhanh — 6.028.572 @14:01:22Z, 93,55% CEIL, đà cặp cuối
   +60.740 kB/phút → có thể ghìm ~14:08Z, ngay sau khi đợt đóng — T9-238 theo dõi sát**).
5. **P1 nested clips phase 1 chưa làm → 238; P2 đo lại volkey cùng case (2 lần) + P1 đối chiếu case
   volkey; T4: các luồng tránh việc nặng trong cửa yên đợt sau; T56: watcher-236 dừng poll trước
   reboot (điều tra); P3 early-rate watcher đã fix (setsid nohup) — giữ.**
6. **P3 (A) tiêu chí (4) + khe tính từ spawn hay đợt mở — parent làm rõ (xem §6).**
7. **P1 volkey: parent phán (k)-229 cho W1 + giới hạn đứng volume keyframe (xem §2/P2).**
8. **T8-237 THIẾU cờ — parent/T10-238 ghi nhận khi T8 nộp muộn (nếu có); harness/O8/kẹt live đợt 237
   chưa có bằng chứng trong aggregate này.**
9. **Nợ đứng (không đổi):** G1 deinterlace chờ quyết user (hỏi 13:44 16/11, chưa trả lời);
   file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` số phận chưa quyết;
   ci-security.yml 403 chờ user; TTS 39 cấm kiểm lại; R9 (a) số đếm vẫn 16.

## §11. Số đếm — đợt 237 + lũy kế (T10-237 đếm 2 phương pháp, KHỚP từng số)

- **Đợt 237 = 12 batch / 29 entry / 29 đường dẫn / 27 file mới** (accepted = plain, 0 excluded trong cửa sổ).
  12 batch = 11 luồng (P1/P2/P3/P4/T01/T2/T4/T5/T56/T7/T9) + closing (T8 THIẾU cờ).
  29 entry = 27 (11 luồng) + 2 (closing: aggregate + .done).
  2 đường dẫn không mới: GAP (first seen round 59) + `apps/web/src/lib/audioEngine.ts` (first seen round 3).
  27 = 29 − 2. Tồn tại: 0 thiếu ngoài 2 file T10 chưa viết lúc đếm (aggregate-237 + .done — đã viết sau đó,
  xem §14.1) + 4 entry loại trừ đã biết (không tồn tại, đã trừ ở accepted).
- **Lũy kế 111–237 = 1.376 / 4.002 / 3.583 / 3.378** (accepted **3.579 / 3.374**).
- **Chờ push 204–237 = 439 / 2.074 / 2.000 / 1.971** (accepted **1.996 / 1.967**).
- **Tổng 1–237 = 2.024 / 9.872 / 6.361 / 6.361** (accepted **6.357 / 6.357**).
- (q) neo (theo (q)-236 của parent + P2-237/P4-237): **T10-237 = 12, parent-237 = 13** (parent quyết).
  T8-237 §11 (nếu nộp muộn) không tự gán số (q) mới — T10-237 ghi neo theo (q)-236 như P2/P3/P4 đã làm;
  parent quyết.

Phương pháp: (1) python dedup viết mới `hidden_files/round237-t10-verify/kk237-count.py`
(batches = số file phase9-round*.txt trong cửa sổ; entries = số field NUL không rỗng;
paths_plain = distinct sau khi strip prefix `/home/hatch/workspace/repo-1/`;
new_plain = distinct có round first-seen trong cửa sổ; accepted = plain trừ tập loại trừ E
4 entry theo quyết parent-231: 3 P4-228 + `hidden_files/round231-t2/.done`;
existence bằng `os.path.join` — bài học đợt 228).
(2) shell crosscheck `kk237-xcheck.sh` (single-pass awk, first-seen toàn cục — KHÔNG reset mỗi cửa sổ;
sửa lỗi cột "new" của `kk236-xcheck.sh` — xem §12; batches/entries/paths/accepted/new KHỚP python
trên cả 16 cửa sổ kiểm chứng).
Tự kiểm: tái hiện CHÍNH XÁC cả 12 mốc 234/235/236 của parent-236 trước khi tin số 237
(r234 13/140/140/137; 111–234 1.339/3.781/3.374/3.170, chấp nhận 3.370/3.166;
204–234 402/1.853/1.791/1.763, chấp nhận 1.787/1.759; 1–234 1.987/9.651/6.153/6.153, chấp nhận 6.149/6.149;
r235 12/32/32/29; 111–235 1.351/3.813/3.403/3.199, chấp nhận 3.399/3.195;
204–235 414/1.885/1.820/1.792, chấp nhận 1.816/1.788; 1–235 1.999/9.683/6.182/6.182, chấp nhận 6.178/6.178;
r236 13/160/160/152; 111–236 1.364/3.973/3.556/3.351, chấp nhận 3.552/3.347;
204–236 427/2.045/1.973/1.944, chấp nhận 1.969/1.940; 1–236 2.012/9.843/6.334/6.334, chấp nhận 6.330/6.330).

## §12. Đính chính (T10-237 — parent quyết ở §14.2)

- **(a) P4-237 §0/§14 ghi boot btime SAI:** "12:26:32Z 04/12/2026" — đúng là **11:26:32Z 05/12/2026**
  (btime 1796469992; mọi luồng khác + T10 xác minh trực tiếp qua `uptime -s` +
  `/proc/sys/kernel/random/boot_id` đều 11:26:32Z 05/12). Chỉ sai text, không ảnh hưởng số đo.
- **(b) T56-237 nói "Replay #187 chính thức thuộc T5-237" — SAI theo (m)-236:** (m)-236 giao Replay #186
  cho T5-237; Replay #187 thuộc **T5-238**. T5-237 KHÔNG phán replay #187, chỉ ghi nhận quan sát #188.
- **(c) P1-237 KHÔNG tự báo các lần ghi W1a/W1c (T10 phát hiện độc lập trên đĩa 13:22Z):**
  2 script mtime 12:29:28Z trong W1a (sửa thêm kiểm gate sau F-237-P1-1) + `ddk237-v2s-run.log` birth
  12:29:36Z trong W1a + `kfvol237.mjs` birth 12:46:15Z và `analyze237.py` birth=mtime 12:47:17Z
  trong W1c. P1 LIMITS §6 chỉ tự báo F-237-P1-1 (DECODE) và F-237-P1-2 (W1b) và nói "Ghi setup trước đó
  (mtime 11:50:01) nằm trước cửa — sạch" — câu này đúng cho birth nhưng không nhắc mtime 12:29:28Z.
  T10 đề xuất gộp thành F-237-P1-3 (W1a) + F-237-P1-5 (W1c) — parent quyết (xem §8).
- **(d) T2-237 §0/§11 — agg-234/235 "ghi lại nội dung lật #3 lần 4" lúc 11:25:17Z/11:25:34Z,
  md5 KHÔNG ĐỔI:** T10 ghi nhận quan sát (mtime đổi, md5 giữ `006b7c5d`/`bb7c312c` — đã xác minh lại
  nhiều lần, lần cuối [ghi rõ]). Hai mốc giờ này trùng cửa sổ parent khôi phục 11:25:15–11:25:31Z
  theo (o)-236 (parent chạy `restore234.py`/`restore235.py` trong lượt đóng lại 236). T2 ghi
  "Xung đột §14.2-234/235 CHƯA NGÃ NGŨ" (§11 item 10) — T10 ghi nhận quan điểm T2, KHÔNG tự phán
  provenance; nền chính thức theo brief + (n)/(o)-236 vẫn là agg-234 `006b7c5d` / agg-235 `bb7c312c` /
  GAP `5f602483` (bản parent). Parent quyết ở §14.2-237.
- **(e) P2-237 đính chính trong LIMITS:** 2 số sweep lần b ghi sai khi soạn (+0,5: −7,63 → −7,59 dB;
  +1: −26,20 → −26,56 dB) — đã sửa có kiểm gate 12:53:32Z; file `volkey237-analyze.txt` in sai số ô
  vượt 0,12 dB ("8") do biểu thức đếm lỗi — số ĐÚNG là **1/14 ô** ngoài cửa sổ đầu. T10 dùng số đúng.
- **(f) T5-237 đính chính T9-236 §3:** mẫu cuối sampler #186 là **10:52:20Z** (không phải 10:51:20Z
  như T9-236 §3 ghi — T5 đối chiếu log đóng băng; T9-237 `t9-237-pin187.out` cũng ghi 10:52:20Z).
  Không đổi verdict pin #186 (KHÔNG GHIM, FINAL).
- **(g) T9-237 ghi chú phương pháp (burst live pin #187):** T9 hardcode đuôi mù 2.052 s cho cả hai
  sampler → 349,4 kB/s; đúng theo đuôi live 2.054 s là **349,1 kB/s** — chênh 0,3 kB/s, không đổi
  verdict (KHÔNG XÁC ĐỊNH ĐƯỢC). T10 dùng 349,4 kB/s theo T9 (chính) và ghi chú này.
- **(h) T56-237 đính chính brief:** brief ghi "Tồn đọng 29 → 30" — chuyển đổi đó ĐÃ xảy ra ở prune 107;
  prune 108 là **30 → 30** (queue 59 → 58; tồn đọng GIỮ 30). Quy tắc cửa sổ đứng parent (m)-236 GIỮ.
- **(i) T4-237 poller header ghi deadline cũ 10:30Z (lỗi text; DEADLINE_S thật 13:30Z — F-237-T4-16).**
  Không ảnh hưởng đo (poller thoát exit 11 lúc 12:49:17Z đúng ngân sách 3 attempt).
- **(j) Hai case volkey khác nhau — KHÔNG gộp số:** P2-237 tự thiết kế case độc lập (§3.9, max 0,244 dB
  ngoài cửa sổ đầu); P1-237 case riêng kfvol237 (keyframes khác + track volume 1,5; post-fix 0,0983 dB,
  confirm 0,0252 dB). Parent/T10 đối chiếu, không gộp.
- **(k) E23 kiểm lại:** P1-237 KHÔNG kiểm lại E23 (không nhắc trong LIMITS) — không phải thiếu sót
  của đợt (E23 kiểm lại thuộc P1-236/235; P1-237 làm ducking/volkey/meter).
- **(l) T9-236 §3 đính chính mẫu cuối (T9-237 §1 xác nhận):** T9-236 §3 ghi "mẫu cuối 10:51:20Z
  bal 5.642.432" — log đóng băng có thêm 1 mẫu sau đó (10:52:20Z bal 5.726.784); §5 T9-236 (n=82)
  đã đúng. Không đổi verdict pin #186 (KHÔNG GHIM, FINAL). T10 dùng mẫu cuối 10:52:20Z.
- **(m) Reboot #188→#189 giữa đợt (T9-237 §10.5; T10 xác minh trực tiếp 14:07:15Z):** 10/12 luồng
  nộp cờ trước 13:00Z nên LIMITS của họ ghi "KHÔNG reboot giữa đợt" đều ĐÚNG tại lúc viết — nay
  LỖI THỜI ở điểm này; T10 ghi nhận, KHÔNG phải lỗi của các luồng đó. Chuỗi reboot giữa đợt:
  #188→#189 là lần thứ 8 liên tiếp (cách đếm nhất quán (f)-235/(g)-236 — #187→#188 xảy ra trước đợt mở
  nên không tính vào chuỗi giữa-đợt). Marker: #189 chưa khảo sát 12/12 — parent quyết 127 hay 128
  (xem §5).
- **(n) T8-237 THIẾU cờ lúc T10 đóng** (không LIMITS/.done/paths trên đĩa; T8 vẫn đang chạy tới sát hạn).
  Harness 6/6, O8, chuỗi kẹt live, F-236-T8-1/F-236-T8-6 đợt 237 CHƯA CÓ bằng chứng trong aggregate này.
  T10 KHÔNG tự suy đoán số T8 từ file scratch. T9-237 §10.1 cũng ghi nhận T8 thiếu cờ.
- **(o) T9-237 nộp cờ 14:03–14:05Z** (LIMITS 28.761 B / `4a017759…`, .done 0 B, paths 2 entry) —
  TRƯỚC hạn cứng 14:35:51Z; T9 làm việc 11:41–14:03Z (dài nhất đợt, do đo tới sát reboot + relaunch).

## §13. Ổn định nguồn + lịch sử trong đợt (T10-237 xác minh trực tiếp)

- **Baselines T10-237 dùng (KHÔNG ĐỔI từ lúc mở đợt tới lúc đóng):**
  aggregate-231 92.156 B / `2b4fdcbf`; aggregate-232 106.049 B / `cfb24880`;
  aggregate-233 72.772 B / `e2b8822a`; aggregate-234 61.789 B / `006b7c5d`;
  aggregate-235 82.393 B / `bb7c312c`; aggregate-236 93.820 B / `414df610` (bản parent, 17 bullet);
  GAP 1.692.759 B / `dec055a5` (3.057 dòng, sau append §164+§165 của T01-237 11:44:48Z);
  MEMORY.md 17.462 B / `1bbcd390` (kiểm 13:46:09Z).
  Xác minh nhiều lần trong đợt (T10 tự đọc trực tiếp + kiểm lại): 11:41Z (boot_id #188) +
  13:01:44Z + 13:46:09Z + **14:19:24Z (lần cuối trước khi ghi aggregate)** — KHỚP TỪNG MD5.
  Các luồng độc lập cũng xác minh: T01 11:44Z, T7 11:49Z, T5 11:50Z, T2 ~12:57Z, P2 ~12:59Z,
  P3 ~13:0xZ, P4 ~12:54Z, T4 ~13:04Z, T56 ~12:56Z, P1 ~13:12Z, **T9 11:41Z (lúc mở) + 14:03Z
  (trước khi viết LIMITS) — KHÔNG ĐỔI** — đều KHÔNG ĐỔI (theo LIMITS từng luồng).
- **Boot #189 xác minh trực tiếp (T10-237, 14:07:15Z):** `uptime -s` = 2026-12-05 13:25:42 = btime
  1796477142; `/proc/sys/kernel/random/boot_id` = `f81f02ed-2eab-4fc0-800e-6e7bb7511435`.
  Khớp T9-237 §7 (reboot #188→#189 lúc 13:25:42Z, lần thứ 8 liên tiếp).
- **Ghi lại agg-234/235 lúc 11:25:17Z/11:25:34Z (T2-237 §0):** mtime đổi, md5 KHÔNG ĐỔI
  (`006b7c5d`/`bb7c312c` giữ nguyên qua mọi lần kiểm của T10) — xem §12(d). T10 KHÔNG tự khôi phục
  file nào (chỉ dùng bản parent làm nền; parent đã khôi phục trong lượt đóng lại 236 theo (o)-236).
- **Boot #188 xác minh trực tiếp (T10-237, 11:41Z):** `uptime -s` = 2026-12-05 11:26:32 = btime
  1796469992; `/proc/sys/kernel/random/boot_id` = `c46bc7b6-ea81-4391-a1fd-c8ac37e7e260`.
  Khớp T01 (12/12) + mọi luồng (xem §9).
- **(q) neo (theo (q)-236 của parent + P2-237/P4-237): T10-237 = 12, parent-237 = 13** (parent quyết).

## §14.1. Đóng sổ — T10-237

- **11/12 cờ đã nộp + T10 = 12th.** LIMITS trên đĩa (11 file, đã xác minh size/md5 giờ nộp):
  T01 14.235 B / `4b83d32d` (11:44Z); T7 22.480 B / `79d1a863` (11:49Z); T5 31.852 B / `ac0feb6d` (11:50Z);
  P4 39.777 B / `44b1caaa` (12:54Z); T56 18.281 B / `fbbab481` (12:56Z); T2 28.693 B / `f1e5aae7` (12:57Z);
  P2 78.243 B / `9dde0d62` (12:59Z); P3 26.298 B / `f97ed5bc` (13:02Z); T4 29.883 B / `5e71dc86` (13:04Z);
  P1 18.435 B / `c9204d00` (13:12Z); T9 28.761 B / `4a017759` (14:04Z).
  11 .done (0 B) + 12 paths file (11 luồng + closing) — đã xác minh 14:19:46Z.
  **T8 THIẾU cờ** (đang chạy tới sát hạn; không LIMITS/.done/paths trên đĩa lúc đóng — đợt thứ 2 thiếu T8
  kể từ 235; tiền lệ 235: đóng với cờ thực có).
- **Đếm 2 phương pháp, KHỚP từng số** (xem §11): python `kk237-count.py` + shell `kk237-xcheck.sh`
  (single-pass awk, first-seen toàn cục — KHỚP python 16/16 cửa sổ). Tự kiểm tái hiện CHÍNH XÁC cả 12 mốc
  234/235/236 của parent-236. Khô chạy trước khi T9 nộp (10/12 cờ, chưa closing): r237 = 10/25/25/23 —
  chỉ để kiểm phương pháp, số chính thức là số cuối (§11).
  Evidence: `hidden_files/round237-t10-verify/` (kk237-count.py + kk237-count-out.txt +
  kk237-count-dryrun.txt + kk237-xcheck.sh + kk237-xcheck-out.txt + kk237-xcheck-dryrun.txt).
- **Gate T10-237:** kiểm 6 marker trước MỖI lần ghi — 13:30:37Z (mở đầu chuẩn bị script đếm, CLEAR),
  13:31:04Z / 13:31:35Z / 13:32:06Z / 13:32:42Z / 13:33:40Z (script đếm, CLEAR),
  14:19:24Z (mở đầu đóng, CLEAR), 14:19:46Z (trước khi tạo closing paths file, CLEAR),
  14:24:26Z (trước khi ghi aggregate này, CLEAR).
  **T10-237: 0 vi phạm W1/DECODE.** KHÔNG sửa MEMORY.md. KHÔNG đụng aggregate-234/235/236 hay GAP.
  KHÔNG push (chỉ stage). Aggregate này + `.done` stage tại `phase9-round237-closing.txt` (67 B).
- **Ổn định sau khi ghi:** T10-237 kiểm lại md5 aggregate-234/235/236 + GAP + MEMORY.md vài phút sau khi
  đóng (xem báo cáo cuối cho parent — kiểm lại sau khi đóng theo bài học đợt 179/185/231; nếu lật lại,
  parent khôi phục).
- **Bàn giao cho parent:** §14.2 TRỐNG bên dưới — parent viết quyết trực tiếp (gate-checked trước mỗi
  lần ghi). Các quyết cần parent phán: xem §1 (verdict), §3 (CA #68 nhạy + chuỗi nhạy), §4 (Replay #186
  FULL; pin #187 UNDETERMINED; pin #188 KHÔNG GHIM; E-247 vẫn mở + #189 có thể ghìm ~14:08Z;
  ENOSPC #186/#187 FINAL UNDETERMINED), §5 (marker 127 hay 128 với #189; reboot lần thứ 8),
  §6 (giữ (A) làm lệ đứng?; khe tính từ spawn hay đợt mở; tiêu chí (4)), §7 (yên #104; P3' GIỮ 66;
  sổ 188/191 thăng cấp?), §8 (DECODE 39 → 41; W1 GIỮ 0; F-237-T9-1 miễn trừ?), §10 (bàn giao 238),
  §12 (đính chính (a)–(o)), §13 (ổn định nguồn).

## §14.2. Quyết của parent — ĐỢT 237

(a) **Verdict: CHẤP NHẬN CÓ ĐIỀU KIỆN; FULL PASS: KHÔNG.** P4 harness N2a CHƯA ĐẠT lần 41; yên #104 0/1 KHÔNG ĐẠT; 2 vi phạm DECODE tự báo + 5 vi phạm W1 đề xuất (xem (h)/(i)); RMS=0 (A) 2 mẫu — chuỗi sạch 236 đứt; đồng hồ media P2 tệ nhất kể từ 231 (0,47–0,88×, 0/4 pass ≥0,90× — F-227-P2-2 GIỮ MỞ); drift xấu đi rõ (114 cụm / 767 overBar); reboot #188→#189 giữa đợt (lần thứ 8 liên tiếp). **12/12 cờ + T10 = 13th** — T8-237 nộp MUỘN 14:33–14:34Z (LIMITS 49,949 B / `1f2ffae4`, .done 14:33:07Z, paths 222 entry) nhưng TRƯỚC hạn cứng 14:35:51Z; T10-237 ghi "11/12 cờ, T8 THIẾU" trong §14.1 vì lúc T10 viết (§14.1 ~14:19–14:25Z) T8 chưa nộp — parent đính chính ở (n). **Đợt thứ 47 theo hướng mới.** **ĐỢT SẠCH — §14.2-237 trên đĩa TRỐNG (không phải điền sẵn); đây là lần ĐÓNG (không phải đóng lại) của parent. Đợt sạch 22 → 23; tổng điền sẵn GIỮ 38.**

(b) **Sản phẩm:** P1 **F-236-P1-1 stepOf fix ĐẠT** (0/10 cả 2 script; self-test `--test-stepof` 6/6 cả 2 script); **volume keyframe ĐẠT có điều kiện** (bug clamp thật `audioEngine.ts:805` — `clamp(s.gain, 0, 1)` trái hợp đồng 0..2; pre-fix max 3,5509 dB KHÔNG ĐẠT; post-fix max 0,0983 dB — chỉ W1 vượt 0,049 dB; confirm run max 0,0252 dB → ĐẠT cả 5 cửa sổ; parent áp (k)-229 cho W1 — xem (k)); **meter mixer ĐẠT** (max 0,232 dB ≤ 0,5 dB, 3 case, lần đầu đo meter vs render thật); nested clips phase 1 KHÔNG LÀM (hết thời gian); **KHÔNG gán số E mới**. P2 tone **0/56 ĐẠT, max 0,048771 dB** (chuỗi 0/56 0 → 1 — đợt sạch đầu tiên kể từ 234; biên +0,000229 dB — SÁT; lần thứ 3 liên tiếp max đợt nằm trong 0,0003 dB quanh giới hạn); vid 0/28 ĐẠT (max 0,061189 dB — đà tăng 3 đợt ĐỨT); volkey MỚI max 0,244 dB ngoài cửa sổ đầu (CHƯA CÓ giới hạn đứng — parent phán ở (k)); đồng hồ media 0,47–0,88× (tệ nhất kể từ 231). P3 J live 34/34, 0 trượt; J15 0/819, biên 0,318 s KHÔNG ĐỔI (đợt thứ 4 liên tiếp); **N11b n 42 → 44, median 2,474 → 2,502 s (ĐỔI), ĐẠT 40/44**; playFalse 0 hit — chuỗi 235:1 → 236:1 ĐỨT (điều tra (l)-236 ĐÃ XONG — xem (l)); RMS=0 (A) 2 mẫu đơn lẻ — KHÔNG SẠCH; PFR 0/207; **sampler v2 BẬT** (early-rate 44,4% > 15% — lần đầu BẬT kể từ 232; chuỗi TẮT 4 đợt 233–236 ĐỨT); drift xấu đi (114 cụm / 767 overBar); flush ≥6 s 26/57 (236: 0/48 — tăng vọt); suite 139/139 PASS. P4 harness 55/56 ×3 (chỉ N2a, lần 41, GIỮ CHƯA); N11b khớp P3 từng số; sampler BẬT; playFalse 0; RMS=0 2 mẫu; drift 114/767; J live 34/34; re-decode 3/5, lũy kế 75/105; gate 1 ABORT + 47 BLOCKED, 0 file tạo trong cửa; bundle Be6dw1tm KHÔNG ĐỔI lúc đo. T8 (nộp muộn) harness **6/6 ĐẠT trên #188** (tất cả exit 0); chạy lại trên #189: 84l10 PASS, **85m4 TIMEOUT 124 + 86n2 TIMEOUT 124 (2 kẹt live MỚI)**; Chromium #189 KHÔNG CHẠY (T8 kill driver để giữ giờ O8); **O8 XANH TOÀN BỘ trên #189 — WebKit 21/21 ×2 + Chromium 21/21** (O8 DONE 14:17:51Z); chuỗi O8 0 → 1; lỗi WebKit 236 KHÔNG tái diễn; F-236-T8-6 điều tra sâu XONG (xem (k)).

(c) **CA #68 KHÔNG TÍNH (CHẤP NHẬN đề xuất T7-237 — NHẠY).** Run 917d0ef6 SUCCEEDED, cf-cuối **7 s < 60** (finished 1796469869 = 11:24:29Z; claimed-cuối 1796469862). Họ CA **GIỮ 53 = 29S/16T/8F**. SUCCEEDED chain **0 → 1**. **NHẠY — lần thứ 2 liên tiếp** (sau #67); chuỗi verdict nhạy **1 → 2**. Trường hợp viết-lại-không-event thứ 20 (F-218; chuỗi 3 → 4). Parent kiểm lại độc lập trong lần đóng này (muse.db — xem PARENT-NOTE-parent.md).

(d) **(m) FINAL #186 = 1 (CHẤP NHẬN đề xuất T2-237 — 2 luồng độc lập đồng thuận).** 3 legs **46,728 / 46,798 / 46,826 ms** (eids 13404/13405/13406, run c1d8e8b8 duy nhất nằm ngang reboot #186; T2 kiểm lại độc lập từ `scheduler.events` ~11:47Z; T7-237 đồng thuận). Tiền lệ: #184 (3 legs, 1 run) → FINAL 1 ở (d)-235; #181 (0 run) → FINAL 0; #183 UNDETERMINED do envelope straddle — #186 không có vấn đề đó (biên legs 98 ms, 1 run duy nhất, event rõ ràng). **n 90/107 → 91/108.** (m) #187 thô **47,496 / 47,565 / 47,601 ms** (MỚI — 3 legs, run 917d0ef6 duy nhất; FINAL #187 → T2-238). (m) #188 SƠ BỘ RỖNG (T7-238 xác nhận lại). (m) #56 attempt 78: +0 (lần thứ 17 liên tiếp, đợt 62–78); TỔNG GIỮ 222, STILL CONDITIONAL. token_usage check #13: 0 dòng — wipe lần 2 còn, KHÔNG bằng chứng wipe lần 3.

(e) **ENOSPC #186 FINAL = UNDETERMINED + ENOSPC #187 FINAL = UNDETERMINED (CHẤP NHẬN đề xuất T2-237, fail-closed).** #186: số cuối quan sát 50 @09:01:25Z, đuôi mù **1.701 s**; #187: số cuối quan sát 69 @10:50:19Z, đuôi mù **2.173 s** (journal mất theo reboot). Tiền lệ bắt buộc: #180–#185 đều UNDETERMINED, kể cả #182 đuôi mù 327 s. **Chuỗi: #186: 89 → 90; tập 34 → 35; liên tiếp 24 → 25 (#162–#186). #187: 90 → 91; tập 35 → 36; liên tiếp 25 → 26 (#162–#187).** ENOSPC #188 thô 79 @13:00:55Z (đuôi mù 1.487 s) → T2-238 FINAL; ENOSPC #189 thô 1 @13:28:21Z → 29 @14:00:02Z → T2-238 FINAL.

(f) **Replay #186 = REPLAY ĐẦY ĐỦ (CHÍNH THỨC — CHẤP NHẬN đề xuất T5-237: 172/172 EXACT, verify 51/52 PASS; 1 FAIL duy nhất là tiêu chí strict no-stall do khe 797 s TRƯỚC-cài — pha apt tải gói, 0 cài trước khe, 0 cài kẹt trong khe; đợt cài sau khe chạy thẳng 172 cài trong 1m34s, khe lớn nhất 2 s; parent áp tiêu chí ≤60 s cho khe TRONG lúc cài, không áp cho khe trước-cài — đã phán ở (f)-236; chuỗi replay đầy đủ liên tiếp #184=1 → #185=2 → #186=3; chuỗi repair GIỮ 12).** **Pin #187 = KHÔNG XÁC ĐỊNH ĐƯỢC (FINAL — T9 + T5 đồng thuận; n=82/82 mẫu mỗi sampler, 23 mẫu == CEIL liên tiếp 10:23:19–10:45:20Z, max 6,443,824 = 100,00% CEIL; đuôi mù 2,052 s / 2,054 s; tái ghim cần 174,5 s; burst cần chỉ 349,4 kB/s = 0,038× burst #173; phân biệt rõ: ghìm giữa đời (E-247 lần 5) ≠ ghìm lúc chết).** **Pin #188 = KHÔNG GHIM (FINAL — 0 mẫu CEIL trong 103/104 mẫu; max 87,26% / 89,41%; đuôi mù 58 s / 5 s; tái ghim cần 125,3 s / 104,2 s; caveat: đầu đời mù 997 s không quan sát được, mẫu đầu đã ở 76,44% CEIL — KHÔNG loại trừ #188 từng ghìm trong đầu đời (câu hỏi E-247, không phải pin-cuối); T5-238 đối chiếu chéo).** Pin #186 kiểm lại: KHÔNG GHIM (FINAL, KHÔNG ĐỔI — T5 đối chiếu độc lập 38/38 MATCH với T9-236). Fold GIỮ #17 (kiểm lần thứ 25, byte-identical). **E-247: KHÔNG GHIM MỚI trong đợt 237 — 0 mẫu CEIL trên cả 2 boot; E-247 VẪN MỞ** theo (f)-236; không có lần ghìm thứ 6. **CẢNH BÁO cho T9-238:** balloon #189 leo đều 4,755,648 @13:28:21Z → 6,028,572 @14:01:22Z (+1,272,924 kB trong 33 phút); 6 mẫu cuối tăng liên tục; tốc độ cặp cuối +60,740 kB/phút → tới CEIL sau ~6,8 phút nữa nếu giữ đà (tức ~14:08Z) — #189 có thể ghìm ngay sau khi đợt đóng.

(g) **Boot: #187 → #188 lúc 11:26:32Z (btime 1796469992, boot_id `c46bc7b6-…`; #187 sống 7.006 s; KHÔNG lên kế hoạch, lần thứ 7 liên tiếp; xảy ra TRƯỚC khi đợt 237 mở — đợt 237 bắt đầu trên #188). REBOOT #188→#189 lúc 13:25:42Z — GIỮA ĐỢT 237, KHÔNG lên kế hoạch, lần thứ 8 liên tiếp; #188 sống 7.150 s; #189 MỚI** (btime 1796477142, boot_id `f81f02ed-…` — T10 xác minh trực tiếp 14:07:15Z; 10/12 luồng nộp cờ trước 13:00Z nên câu "KHÔNG reboot giữa đợt" trong LIMITS của họ ĐÚNG tại lúc viết, nay LỖI THỜI — không phải lỗi của họ). **Marker 125 → 127 (CHẤP NHẬN đề xuất T01-237, cách đọc A — #188 đã khảo sát 12/12 nguồn khớp + #187 tái dựng ĐẦY ĐỦ từ hồ sơ đóng băng; tiền lệ (g)-233 đếm cả boot đã chết miễn là đã khảo sát; #189 CHƯA khảo sát 12/12 nên KHÔNG tính — survey #189 → T01-238).** **POSTBOOT #187 = UNDETERMINED (parent hạ từ đề xuất FAIL của T56 — fail-closed: không có poll chính thức bằng script postboot; 20 phút cuối 11:06:20Z → 11:26:32Z không quan sát trực tiếp; bằng chứng T56 (dpkg.log 2 dòng không đổi 96+ phút, lib 6/6 THIẾU) là hoàn cảnh, không đủ chốt FAIL).** POSTBOOT #188 thuộc T56-238; Replay #188 chạy thật (sơ bộ). Watcher-237 chạy (pid 90341, START 11:50:22Z, MONITOR-ONLY); khoảng không-watcher 236→237 = 2h20m36s (dài nhất từ trước tới nay). Prune 108 XONG (xóa 1 file cooldown-t8-round206, queue 59 → 58, tồn đọng GIỮ 30; STALE GIỮ 15). **REDO GIỮ ĐÓNG WONTFIX** (F-226-T8-9). **DR VẪN TẮT** (enabled=false — nợ mở, cần bật `deterministic-doctor`).

(h) **DECODE: chuỗi 39 → 41 (2 vi phạm, cả hai tự báo). VI PHẠM: F-237-P2-1** (P2 tự báo — volkey attempt 1 chạy 11:50:26–11:51:40Z, chồng lấn cửa DECODE 11:50:38–11:51:39Z (flagwatch 31 dòng) + thiếu `crossOrigin="anonymous"` → 1.720 mẫu toàn 0; attempt 1 VOID, lưu nguyên làm bằng chứng, KHÔNG dùng số nào cho verdict; attempt 2 hợp lệ 12:34:13–12:36:18Z, gate sạch); **F-237-P1-1** (P1 tự báo — ghi 11:50:41Z (`ddk237.mjs` + `ddk237-v2s.mjs`) và 11:51:05Z (`ddk237-c1.spec.json` qua `graphOf`) trong cửa DECODE mở 11:50:36.738Z; nguyên nhân: kiểm gate 1 lần lúc setup rồi ghi dồn dập; `graphOf` ghi spec trước mọi kiểm gate; đã sửa: thêm kiểm gate đầu script). **KHÔNG VI PHẠM: F-237-T4-14** (T4 tự báo thiếu kiểm gate riêng khi sửa script quét ~12:50Z — thủ tục thiếu, thực chất SẠCH: marker gỡ 12:29:04Z, không tạo lại; marker vắng lúc kiểm 12:34:39Z và 12:51:18Z; poll log decode-flag=0 ở mọi poll #62–#71). KHÔNG vi phạm: P3 0 (của mình); P4 0 (1 ABORT + 47 BLOCKED chặn đúng); T2 0; T5 0; T7 0; T56 0; T01 0; T4 0 (F-237-T4-13). T8 tự báo 0 vi phạm (nộp muộn — parent ghi nhận).

(i) **W1: 5 vi phạm (chuỗi GIỮ 0). VI PHẠM: F-237-P3-1** (P3 tự báo — khởi động analysis lần 1 lúc 12:29:31Z, 6 s sau khi W1a mở, dù kiểm gate ngay trước đó đã báo BLOCKED — dòng khởi động không nằm trong chuỗi `&&` nên vẫn chạy; ghi 2 file trong W1a); **F-237-P3-2** (P3 tự báo — bước flush-pool của analysis lần 2 bắt đầu 12:36:03Z lúc gate CLEAR, chạy dài 72 s, W1b mở giữa bước, kết thúc 12:37:15Z trong W1b; ghi 2 file); **F-237-P1-2** (P1 tự báo — `ddk237-run.log` nhận ghi lúc 12:36:37Z trong cửa W1b mở 12:36:35.65Z; `buf/a-ddk-6.wav` xong 12:36:36, bắt ngang lúc W1 mở); **F-237-P1-3** (T10 phát hiện độc lập trên đĩa 13:22Z — P1 ghi trong W1a: 2 script mtime 12:29:28Z (sửa thêm kiểm gate) + run-log birth 12:29:36Z — 3 file, 1 cửa; P1 KHÔNG tự báo — xem (n)(c)); **F-237-P1-5** (T10 phát hiện — P1 tạo script trong W1c: `kfvol237.mjs` birth 12:46:15Z + `analyze237.py` birth=mtime 12:47:17Z — 2 file, 1 cửa; P1 KHÔNG tự báo). **MIỄN TRỪ: F-237-T9-1** (T9 tự báo — append của daemon b2watch vào `b2-spikes.log` lúc 12:46:46Z trong W1c; daemon append được miễn trừ theo tiền lệ đứng (p)-204..208). Parent (lần đóng này): 0 vi phạm — kiểm gate VẮNG trong exec riêng trước MỖI lần ghi khi đóng.

(j) **Yên #104 0/1 KHÔNG ĐẠT** (cả 3 attempt chạy xong 20/20, exit 0, KHÔNG attempt nào wedged, nhưng KHÔNG attempt nào hợp lệ: att1 LOP B VI PHẠM + tickCost median 79,0 ms > 60; att2 LOP B VI PHẠM + tickCost 82,0 ms; att3 LOP B ĐẠT nhưng tickCost median 64,0 ms > 60 → fail-closed theo quyết parent đợt 146 §12.3(j) (F-146-T4-1); hết ngân sách 3 attempt; poller thoát exit 11 lúc 12:49:17Z); **chuỗi 0-valid 0 → 1** (tiền lệ đợt 179: đợt 0-valid đầu tiên sau khi đứt thì chuỗi tính lại từ 1); **P3' GIỮ 66; median n GIỮ 61, mean 48,1393 ms; gap GIỮ 5.** Sổ đề xuất **188/191 distinct, occ 280/299 — CHƯA THĂNG CẤP** (parent quyết riêng — xem (l)). Labellag (b) + lag5 chuỗi 0 GIỮ 0. **Kẹt live: 2 KẸT MỚI trên #189** (85m4 resetPlayhead0 — evaluate chết cứng 816 s; 86n2 P4-lần2 đóng băng playhead 0,267); **kẹt cộng dồn 39 → 41**; #38 KHÔNG tái diễn (2 → 3); **#39 TÁI DIỄN (2 → 0)**; #35 KHÔNG thăng (GIỮ 16); #36 KHÔNG tái diễn (6 → 7); 84l10 chuỗi sạch 2 → 3; 86n2-P1 chuỗi sạch GIỮ 2; E4 GIỮ 20. RAM min 210,340 kB (main, #189 @14:01:22Z); kỷ lục 196,692 kB GIỮ. B2 #48 = 363 spike (tất cả trên #188; 0 trên #189; ~188/giờ). Live-check #56 KHÔNG ĐẠT. Birefnet lần 86: 0. STALE GIỮ 15. Prune 108 (queue 59 → 58, tồn đọng GIỮ 30).

(k) **Đối chiếu chéo:** N11b P3 = P4 khớp từng số ở bản ghi CHUẨN (n=44, tổng 137,791, mean 3,132, median 2,502, ĐẠT 40/44); J15 0/819, biên 0,318 s; playFalse 0 hit; RMS=0 (A) 2 mẫu (long idx 1780, b idx 419); PFR 0/207; drift 114 cụm / overBar 767 (khớp từng pass, trừ d max thô-vs-S2 đã giải thích — khác ĐỊNH NGHĨA, không phải lệch dữ liệu); J live 34/34; re-decode 3/5, lũy kế 75/105; flush ≥6 s 26/57. Pin #187: T5 + T9 đồng thuận (31/32 khớp + 1 ghi chú phương pháp 349,4 vs 349,1 kB/s — xem (n)(g)). Pin #186: T5 đối chiếu độc lập 38/38 MATCH với T9-236. **Đồng hồ tường chạy NHANH ~33 s** (mọi so sánh mtime xuyên luồng mang độ bất định ~33 s). **Thử nghiệm tách pha (A): cơ chế ĐẠT lần 2** (P2 đo 5 lần nặng đều trong khe: 0 chồng lấn DECODE, 0 phút chờ; P3 KHÔNG mở DECODE trong 10 phút đầu đợt) **nhưng tiêu chí đồng hồ KHÔNG ĐẠT lần 2** (0/4 pass P2 ≥0,90×; tiêu chí (4): pass a P3 chờ poll tải 5m17s — KHÔNG ĐẠT SÁT NÚT; parent phán: (4) là poll tải máy, KHÔNG phải tranh DECODE — nên KHÔNG tính là đứt cơ chế (A), nhưng tiêu chí (4) như đã viết thì KHÔNG ĐẠT; khe tính từ ĐỢT MỞ (11:35:51Z) như brief đã viết — P2 spawn trễ 5,5 phút là chi phí phối hợp, không phải gia hạn khe; dù tính theo đồng hồ nào thì 5/5 lần nặng đều không chồng lấn) → **F-227-P2-2 GIỮ MỞ; parent GIỮ (A) làm lệ đứng** (CHƯA áp dụng (B)). **P1 volkey: parent áp (k)-229 cho W1** (cửa sổ đầu là ramp khởi động, loại khỏi verdict) → post-fix max 0,0983 dB chỉ W1 vượt 0,049 dB, confirm run max 0,0252 dB → **P1 volume keyframe ĐẠT**; **giới hạn đứng volume keyframe (MỚI): ≤0,30 dB** (ngoài cửa sổ đầu; CHẤP NHẬN đề xuất P2-237 §3.9/§6.17 — P2 max 0,244 dB ĐẠT; P1 confirm 0,0252 dB ĐẠT; hai case volkey khác nhau, KHÔNG gộp số — xem (n)(j)). **F-237-T8-1 (ngoại lệ O8-GATE #189, thay thế MỞ RỘNG): parent CHẤP NHẬN** (POSTBOOT #189 không thể tồn tại — thuộc T56-238; thay thế: postboot=1 + gst_so=269 + inspect=1624 + O8 tự nó XANH 21/21×3; mục đích của gate đã đạt; tiền lệ F-236-T8-1; lưu ý T8 tự nêu: điều kiện (a) trên #189 KHÔNG thỏa đầy đủ như ở 236 — harness #189 có 2 kẹt — parent ghi nhận: 2 kẹt đó được phán riêng ở F-237-T8-4/(j), KHÔNG bị ngoại lệ gate che đi; lệ từ nay: ngoại lệ gate phải tự báo kèm đầy đủ lý do). **F-237-T8-9 (chạy harness #188 sau xác minh độc lập thay vì chờ waiter deadline): parent CHẤP NHẬN** (không vi phạm — waiter deadline là công cụ lập lịch, không phải gate; T8 đã kiểm gate độc lập trước khi chạy). **F-237-T8-10 (T8 tự nhả lock vite cũ 14:15:01Z): parent CHẤP NHẬN** (dọn dẹp đúng — lock còn ticket cũ của driver T8 đã kill, kẹt O8 acquire 305 s). **F-236-T8-6 (điều tra sâu O8 WebKit FAIL đợt 236): ĐÓNG với kết luận** — probe S1 đợt 236 KHÔNG HỀ CHẠY (`ERR_MODULE_NOT_FOUND` trong `o8-236t8.log` 11:06:33Z); attempt2 S0 waitFor poll 240 s với `last=null`; "lỗi cell mới" KHÔNG được chứng minh (không có crash dump nào); kết luận lớp lỗi: crash renderer WebKit trên đường headed-O8 (Xvfb :189 + headed MiniBrowser 27.2 + setInputFiles/file-input), không phải lỗi WebKit engine; khẳng định "phân biệt được" trong LIMITS 236 là SAI (T8 tự đính chính).

(l) **Sổ đề xuất: 188/191 distinct, occ 280/299 — CHƯA THĂNG CẤP** (parent quyết riêng — T4 đề xuất; biến thể nếu không chấp nhận 230-proposed: 182/185 distinct, occ 272/291; seq mới 361). **F-218: tổng 19 → 20** (run 917d0ef6 viết-lại-không-event #20; chuỗi liên tiếp 3 → 4; thuộc mẫu (c2) thứ 2). **F-219: luật "<" THẮNG** (14–3, 17 đợt); mô hình "min = max − 604.800" GIỮ. **Run 268 VẪN KHÔNG CÓ HÀNG job_runs** (hàng không bao giờ được tạo — không phải phantom, không chiếm số CA). Phantom: 18 (GIỮ). 29d27415 BỊ PRUNE; min mới 4797ed0b sống ở đúng max−604800. **N2a lần 42 ở 238** (GIỮ CHƯA theo (k)-232). **playFalse: điều tra nợ (l)-236 ĐÃ XONG** (vị trí xác định ph≈270,5/270,53333333333336, cả 7 hit 231–236; nguyên nhân code: cửa sổ thật đầu tiên [270,6, 300,16] (`reverseAudioWiring.ts:1068`; audio thật hết ở 300,16 s, stts khai 300,64 s; playhead lúc bấm ngược 300,6 s nằm NGOÀI cửa sổ); hit khi playhead ngược chạm mép dưới 270,6 — `playSegment` false 1 lần rồi rebuild/clamp khôi phục ngay trong cùng mẫu ~10 ms; KHÔNG phải lỗi nội dung tại 270,5333; KHÔNG phải artefact đo; tần suất 7 hit / 36 pass (~19%/pass), chỉ ở lần đổi cửa sổ đầu; **KHÔNG cần điều tra sâu thêm lúc này**). RMS=0 (A) theo dõi (nợ (1)-224 vẫn mở; chuỗi sạch 237 = 0). H3 thử nghiệm ĐÃ ĐÓNG (chỉ offline). PFR lũy kế 0/207; re-decode cộng dồn 75/105; J12 phân biệt thật 16, J15 5.

(m) **Bàn giao đợt 238:** (m) #187 FINAL + (m) #188 FINAL → T2-238; ENOSPC #188 FINAL + #189 thô → T2-238; Replay #187 → T5-238; POSTBOOT #188 → T56-238; survey #189 → T01-238; pin-cuối #188 → T5-238 (đối chiếu chéo — parent đã phán KHÔNG GHIM FINAL ở (f)); blind #79 / EPERM #155 / hole #35 / (m) #56 att 79 / evidence #102 → T2-238; F-236-T8-6 ĐÃ ĐÓNG (xem (k)); N2a lần 42 (GIỮ CHƯA); E-247 đã MỞ LẠI → T9-238 theo dõi SÁT (balloon #189 có thể ghìm ~14:08Z); P1 nested clips phase 1 chưa làm → 238; P2 đo lại volkey cùng case (2 lần) + P1 đối chiếu case volkey; T4: các luồng tránh việc nặng trong cửa yên đợt sau; T56: watcher-236 dừng poll trước reboot (điều tra); P3 early-rate watcher đã fix (setsid nohup) — giữ; (A) giữ làm lệ đứng (xem (k)); T8: harness #189 2 kẹt mới → theo dõi tái diễn ở 238 (#39 đã VỀ 0, #35 GIỮ 16); quy tắc prune: GIỮ quy tắc cửa sổ đứng.

(n) **Đính chính T10-237 §12/§13 + §14.1 (ghi ở đây, aggregate-237 KHÔNG viết lại §1–§14.1):** (1) **T8-237 nộp MUỘN, không phải THIẾU cờ:** T8 LIMITS 49,949 B / `1f2ffae4` 14:34:00Z + .done 14:33:07Z + paths 222 entry 14:33:08Z — TRƯỚC hạn cứng 14:35:51Z; **12/12 cờ + T10 = 13th** (không phải 11/12 như §1/§14.1 ghi — T10 viết §14.1 lúc ~14:19–14:25Z, trước khi T8 nộp; không phải lỗi của T10, chỉ là thời điểm). **§11 của T10 THIẾU T8 (222 entry) nên đếm THIẾU** — parent đếm lại 12/12 ở (q). (2) T10 §12(a): P4 ghi boot btime "12:26:32Z 04/12/2026" — SAI (đúng 11:26:32Z 05/12/2026) — CHẤP NHẬN. (3) T10 §12(b): T56 nói "Replay #187 chính thức thuộc T5-237" — SAI; Replay #187 thuộc **T5-238** ((m)-236 giao Replay #186 cho T5-237) — CHẤP NHẬN. (4) T10 §12(c): P1 KHÔNG tự báo các lần ghi W1a/W1c — CHẤP NHẬN → **F-237-P1-3 + F-237-P1-5 là VI PHẠM** (xem (i)). (5) T10 §12(d): T2 ghi "Xung đột §14.2-234/235 CHƯA NGÃ NGŨ" — parent BÁC cách đặt vấn đề: **narrative của parent là ĐÚNG** (phán quyết (q)-211, tái khẳng định mọi đợt); quan sát mtime agg-234/235 đổi lúc 11:25:17Z/11:25:34Z, md5 KHÔNG ĐỔI, là lần khôi phục 11:25:15–11:25:31Z của parent trong lượt đóng lại 236 (chạy lại `write142-234.py` + `write142-235-parent.py`) — không phải xung đột chưa ngã ngũ. (6) T10 §12(e): P2 đính chính 2 số sweep + số ô vượt 0,12 dB (1/14, không phải 8) — CHẤP NHẬN (T10 dùng số đúng). (7) T10 §12(f): T5 đính chính T9-236 §3 mẫu cuối #186 là 10:52:20Z — CHẤP NHẬN (không đổi verdict pin #186). (8) T10 §12(g): T9 ghi chú phương pháp burst live pin #187 (349,4 vs 349,1 kB/s) — CHẤP NHẬN (chênh 0,3 kB/s, không đổi verdict). (9) T10 §12(h): T56 đính chính brief prune (30 → 30) — CHẤP NHẬN. (10) T10 §12(i): T4 poller header ghi deadline cũ 10:30Z (lỗi text; DEADLINE_S thật 13:30Z — F-237-T4-16) — CHẤP NHẬN. (11) T10 §12(j): hai case volkey khác nhau — KHÔNG gộp số — CHẤP NHẬN. (12) T10 §12(k): P1-237 KHÔNG kiểm lại E23 — CHẤP NHẬN (không phải thiếu sót; E23 kiểm lại thuộc P1-236/235). (13) T10 §12(l): T9-236 §3 mẫu cuối xác nhận 10:52:20Z — CHẤP NHẬN. (14) T10 §12(m): reboot #188→#189 — 10/12 luồng ghi "KHÔNG reboot giữa đợt" ĐÚNG tại lúc viết — CHẤP NHẬN (nay LỖI THỜI, không phải lỗi của họ). (15) T10 §12(o): T9 nộp cờ 14:03–14:05Z — GHI NHẬN (T9 làm việc 11:41–14:03Z, dài nhất đợt). (16) **GAP §164/§165: ĐÚNG theo hồ sơ parent** (T01-237 append 11:44:48Z: §164 pre-fill #37 với số đếm parent-235, §165 pre-fill #38 với số đếm parent-236; KHÔNG có lỗi CA #67 — §164/§165 không ghi verdict CA nào; T01-237 §4 đã ghi đính chính bắt buộc theo (n)(5)-236: CA #67 là verdict run c1d8e8b8, run 917d0ef6 → CA #68 ở đợt 237). **KHÔNG cần ĐÍNH CHÍNH GAP.**

(o) **Nguồn gốc (provenance).** §14.2-237 trên đĩa TRỐNG khi T10 đóng (agg-237 71,974 B / `12c6b649`, 777 dòng, §14.2 header dòng 777, đóng 14:25:48Z, .done 14:26Z) và khi parent đọc — **KHÔNG phải điền sẵn; đây là ĐỢT SẠCH (clean close #23)**. Báo cáo của worker lượt cron 18:35 +07 (run 8bdc2bf4) nói "T10-237 chưa hoàn tất aggregate do hết thời gian" là **SAI** — aggregate đã hoàn tất §1–§14.1 lúc 14:25:48Z, TRƯỚC hạn cứng 14:35:51Z (worker tự timeout lúc 14:35:51Z, sau khi T10 đã xong). Worker nói "12/12 cờ đã nộp" là **ĐÚNG trên đĩa** (T8 nộp muộn 14:33–14:34Z) nhưng T10-237 §14.1 ghi 11/12 vì viết trước khi T8 nộp — parent đính chính ở (n)(1). Nền ổn định trong đợt: agg-231 `2b4fdcbf`, agg-232 `cfb24880`, agg-233 `e2b8822a`, agg-234 `006b7c5d`, agg-235 `bb7c312c`, agg-236 `414df610` (bản parent, 17 bullet), GAP `dec055a5` (sau append §164+§165 của T01-237 11:44:48Z), MEMORY.md `1bbcd390` — T10 xác minh KHỚP từng md5 nhiều lần trong đợt (11:41Z, 13:01:44Z, 13:46:09Z, 14:19:24Z). **Tổng điền sẵn GIỮ 38; đợt sạch 22 → 23.** File thật của parent cho lần đóng 237 này: `my142-237-parent.md` (bản nháp §14.2 này) + script đếm do parent viết mới trong phiên này (`qq237-count.py` + `qq237-xcheck.sh`) + `write142-237-parent.py` (script swap) + `PARENT-NOTE-parent.md`.

(p) **OUTAGE: KHÔNG CÓ MỚI (CHẤP NHẬN đề xuất T7-237 — cửa sổ đợt 236: dispatch 917d0ef6 → dispatch 8bdc2bf4, 10.743,400 s = 2h59m03s; 34 event, 13 nhóm, 12 gap l2f, gap max 1.800,000 s, 0 gap > 1.900 s; SQL lag() 1.800,000256 s KHỚP l2f).** Tổng outage **GIỮ 18** (#18 thuộc cửa sổ đợt 234 theo (p)-235; #14–#17 thuộc đợt 232 theo (p)-233). Slot-lành KHÔNG LÀNH (HB 6/6 đúng giờ; DR 0/3; FP 3/3 đúng giờ; chuỗi 0 → 0; lũy kế HB 880 → 886, DR 482 → 482). **DR VẪN TẮT** (enabled=false — nợ mở, cần bật `deterministic-doctor`).

(q) **Số đếm — parent kiểm bằng 2 phương pháp độc lập (script mới viết trong phiên này: `qq237-count.py` + `qq237-xcheck.sh`; python + shell KHỚP từng số; neo parent-236 tái hiện CHÍNH XÁC cả 4 mốc): đợt 237 = 13/251/251/249 (13 batch = 12 luồng + closing; 251 entry = 29 (11 luồng + closing) + 222 (T8); 0 đường dẫn thiếu; 2 không mới: GAP + `apps/web/src/lib/audioEngine.ts`; 249 = 251 − 2; adopted = plain, 0 loại trừ mới trong cửa sổ); lũy kế 111–237 = 1.377/4.224/3.801/3.596; chờ push 204–237 = 440/2.296/2.218/2.189; tổng 1–237 = 2.025/10.094/6.579/6.579.** T10-237 đếm 11/12 cờ (THIẾU T8): đợt 237 = 12/29/29/27; 111–237 = 1.376/4.002/3.583/3.378 (chấp nhận 3.579/3.374); 204–237 = 439/2.074/2.000/1.971 (chấp nhận 1.996/1.967); 1–237 = 2.024/9.872/6.361/6.361 (chấp nhận 6.357/6.357) — số parent LỚN HƠN đúng phần T8 (batches +1, entries +222, paths +218 plain, new +222). T10 đếm 2 phương pháp KHỚP từng số (python `kk237-count.py` + shell `kk237-xcheck.sh`); tự kiểm tái hiện CHÍNH XÁC cả 12 mốc 234/235/236 của parent-236. Script đếm của parent (`qq237-count.py` + `qq237-xcheck.sh` trong `round237-parent-verify/`) viết mới trong phiên này. **Chuỗi khớp (q): parent-231 = 1, T10-232 = 2, parent-232 = 3, T10-233 = 4, parent-233 = 5, T10-234 = 6, parent-234 = 7, T10-235 = 8, parent-235 = 9, T10-236 = 10, parent-236 = 11, T10-237 = 12, parent-237 = 13.** (KHÔNG có điều phối-237 trong hồ sơ.)
