# PHASE9 ROUND 265 — P3 LIMITS

Đợt 265 = đợt thứ 73 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 08:35:51Z 09/12/2026 (15:35:51 +07 09/12). Hạn nộp sớm
~10:35:51Z, hạn cứng 11:35:51Z 09/12/2026 (18:35:51 +07). KHÔNG PUSH.

**Nhiệm vụ bàn giao (q)-264, parent quyết:** base N11b trong final265.py
GIỮ list n=84 (median 2,369 / mean 3,008 — kiểm KHỚP §10.3-264 TRƯỚC khi
chạy); theo dõi (A) ở ph 290,3 (ĐÃ ĐẠT lại 0 mẫu ở 264 sau 2 đợt tái diễn)
+ drift (chuỗi cải thiện GIỮ 0; tệ hơn 3 đợt liên tiếp); sampler v2: 264
chạy lần đầu (early-rate 11/20 = 55,0%; chuỗi BẬT đề xuất 0 → 1); quét
DECODE NGAY SAU GO (mở cửa DECODE, quét theo mtime như DECODE — bài học
đứng đợt 262); kiểm kit bằng `comm` trước khi chạy + kiểm LẠI sau reboot
(nếu có); kiểm đường dẫn Chrome trước smoke; labellag (b) GIỮ 10 theo quy
ước 260/261.

## §0. Nền — provenance (P3 kiểm trực tiếp trên đĩa)

- **Neo parent-264 (agg `docs/PHASE9_ROUND264_LIMITS.md` 92.504 B /
  `521533d3`, ĐỢT SẠCH #45, (q) parent-264 = 63).** r264 = 14/33/33/30;
  204–264 = 776/3.227/3.028/2.984. **DECODE 130 → 134** (parent phán
  GIỮ 134, không cộng 135 — bài học đứng (7)-264: quét mtime là định
  nghĩa vận hành, ghi nhận bỏ sót, không sửa số F trừ khi trạng thái F
  của nhóm thật sự đổi). Marker GIỮ 154 (parent SỬA đề xuất 154 → 155:
  marker chỉ cộng khi survey đủ 12/12 theo chuẩn T01-261). STALE GIỮ
  25. **(A) ĐẠT** (chuỗi 0 → 1); **sampler v2 CHẠY LẦN ĐẦU** (chuỗi BẬT
  0 → 1); đồng hồ KHÔNG ĐẠT; O8 KHÔNG CHẠY; 84l10-clean 0 → 1;
  86n2-clean GIỮ 9 (chuỗi theo OWNER, không theo boot). CA #96 KHÔNG
  TÍNH (cf 12 s); F-218 48 → 49. **(m) #235 = 1; #236 = 0 FINAL; #237
  RAW = 1** (n → 123/147). ENOSPC #233–#236 UNDETERMINED. Replay #232
  FULL FINAL; #234 KHÔNG FULL. Yên #129 0 lượt hợp lệ (chuỗi 4 → 0).
  **Reboot #55/#56/#57 THẬT** (parent phán). OUTAGE KHÔNG MỚI (tổng
  23). Chờ push 204–264 = 776 batch / 3.227 entry / 3.028 đường dẫn /
  2.984 file mới (+ đợt 264 + 3 file chờ push #12: GAP +
  stabilizePreview.ts + preview.tsx; file oversize 6,4 MB
  `benchmarks/results/webkit-blob-flaky-96x3.json` chưa quyết).
- **KHÔNG có reboot nào trong đợt 265** (tính tới 09:42:57Z, lúc P3
  viết LIMITS): boot **#238** (btime 1796802594 = 07:49:54Z, boot_id
  `ac4c77c3-3eb6-431c-82e1-d8d05983e932` — P3 kiểm trực tiếp lúc mở đợt
  08:40:21Z, KHỚP uptime -s; kiểm lại trước smoke, trước driver,
  09:08:54Z, 09:24:46Z, 09:42:57Z — vẫn #238). Reboot #57 (#237→#238)
  xảy ra TRƯỚC khi mở đợt 45m57s. **Smoke + driver cùng boot #238**
  (khác 264: smoke #236, driver #237; giống 263: cùng boot). /tmp
  không bị wipe trong đợt.
- **Kit 265 — đã tạo và kiểm bằng `comm` TRƯỚC khi chạy:** kit round265-p3
  ban đầu KHÔNG tồn tại. P3 tự tạo bằng cách copy 27 file script từ
  round264-p3 + blanket sed 264→265, theo đúng thủ tục P3-256/257/258/
  259/260/261/262/263/264. 27 file: ab-nofix265.ts, analyze265.py,
  check-gate265.sh, clamp-scan265.py, concurrency265.py,
  decode-scan265.py, drule265.py, early-rate-watcher265.sh,
  early-rate265.py, extract265.py, final265.py, flush-pool265.py,
  jlive265.py, longA265-dive-265.mjs, mp4AudioDemux.ts, pf265.py,
  r2p265.py, reverseAudio.ts, reverseAudioPartial.ts,
  reverseAudioWiring-265-NOFIX.ts, run-all265.sh, run-analysis265.sh,
  run-normal-long265.sh, run-normal-once265-w1safe.sh, run-smoke265.sh,
  run-suite265.sh, write-limits265.sh.
  Bẫy sed đã sửa (tương tự 264): (1) `range(208,265)` →
  `range(208,266)` trong drule265.py + final265.py; (2) tuple flush-pool
  thêm 264 → (…, 262, 263, 264, 265) — lưu ý blanket sed đã biến 264
  thành 265 nên tuple thiếu 264, P3 thêm tay; (3) r2p265.py thêm dòng
  glob round264 (sau dòng round263) — blanket sed cũng làm mất dòng
  này (round264 → round265), P3 thêm tay; (4) base N11b trong
  final265.py GIỮ list n=84 — đã kiểm độc lập bằng python TRƯỚC khi
  chạy: n=84, median=2,369, mean=3,008, DAT(≤5s)=76/84, KHỚP §10.3-264;
  comment base cập nhật "qua dot 264 … 0 diem moi dot 264"; (5)
  **decode-scan265.py WINDOWS — BẪY ĐỨNG:** WINDOWS dạng epoch nên
  blanket sed KHÔNG cập nhật — P3 sửa tay theo cửa thật 265 SAU khi
  driver xong, TRƯỚC khi quét (S1/G1/D1 epoch 265, xem §13.2); (6)
  **early-rate-watcher265.sh APPEND — GIỮ NGUYÊN** (không truncate, đã
  xác minh bằng restart 08:46:18Z — xem §0 watcher); (7) band
  clamp-scan (iii) [300,1,300,6] đã có; (8) clamp-scan có trong
  run-analysis265.sh; (9) poll interval 265 ms (probe
  `pollStepMs: 265`, comments); (10) `concurrency265.py` dùng blanket
  sed (đã kiểm không còn chuỗi "264" nào trong file — 0 leftover);
  `mn=255` trong probe là byte init (Uint8 min) — PHẢI giữ, không sed
  (đã kiểm: probe 265 còn đúng `mn=255` ×2). Compile check: py_compile
  tất cả .py, bash -n tất cả .sh, node --check .mjs — đều OK.
  **`comm` kiểm kit: 27/27 KHỚP HOÀN TOÀN trừ đúng 5 bẫy đã sửa** —
  kiểm lần 1 trước khi chạy (08:41Z): 22 file blanket-sed
  byte-identical với `sed 's/264/265/g'` từ kit 264; 5 diff đúng
  5 bẫy đã sửa (drule/final range, final base comment n=84,
  flush-pool tuple, r2p glob round264, **check-gate265.sh — BẪY MỚI,
  xem dưới**). decode-scan265.py lúc đó CHƯA diff (WINDOWS vẫn
  epoch 264) — đã sửa sau driver và kiểm lại bằng `date -d` từng biên
  (xem §13.2). File `longA265-dive-265.mjs` được đổi tên từ bản copy
  `longA264-dive-264.mjs` (sed tên file thay cả 2 lần 264) để khớp tên
  mà run-analysis265.sh gọi — nội dung đã sed 264→265 đầy đủ.
  `reverseAudio.ts` trong kit md5
  `3130b485e875bfe2b644b21933a91657` = đúng md5 post-fix 255;
  `reverseAudioWiring.ts` trong kit md5
  `af64718cf2e1b63fa6cc56ae701da7f0` (không đổi từ 254).
  **BẪY MỚI — check-gate265.sh marker thứ 6 SAI (kế thừa từ 264):**
  script gốc kiểm `"$R1/hidden_files/DECODE-MEASURING"` thay vì
  `"$R1/DECODE-MEASURING"` (repo-1/DECODE-MEASURING) — P3-264 §0 liệt
  kê gate đúng 6 marker gồm repo-1/DECODE-MEASURING nhưng script 264
  kiểm sai đường dẫn (thư mục repo-1/hidden_files không tồn tại nên
  marker này không bao giờ BLOCKED). P3-265 đã SỬA thành
  `"$R1/DECODE-MEASURING"` và kiểm tay cả 6 marker đúng trước mọi lần
  ghi (xem §0 gate). **Bài học đứng mới: kiểm `check-gate` bằng
  `grep` đường dẫn marker sau mỗi lần sed-copy kit — một marker sai
  đường dẫn là một cửa gate mù.**
  **Không có reboot trong đợt nên không cần kiểm LẠI kit sau reboot**
  (nợ 265 ở §14-264 chỉ áp dụng khi có reboot).
- **Chromium:** 1255 vẫn vắng (lần 9); probe dùng chromium-1254 (Chrome for
  Testing 158.0.8127.18, kiểm `--version` OK — kiểm đường dẫn Chrome
  TRƯỚC smoke theo nợ 258; đường dẫn thật là
  `chrome-linux64/chrome`, không phải `chrome-linux/chrome`). Video
  `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4` còn
  (60.176.543 B).
- **File repo-1 đã tạo (trước S1, gate CLEAR):**
  `benchmarks/reverse265/audio-probe-265.mjs` (mới, 08:41Z — copy từ
  reverse264 + blanket sed; `node --check` OK; chỉ còn `mn=255` ×2
  (byte init, đúng); chromium-1254; pollStepMs 265; `P265_BOOT_NUM`;
  profile `tmp-round265-p3-profiles`; KHÔNG còn chuỗi "264" nào);
  `apps/web/src/lib/reverseAudio265P3.test.ts` (mới, 08:41Z — copy từ
  test 264 + sed, 0 chuỗi "264").
  **`reverseAudio.ts` trong repo KHÔNG ĐỔI so với 264: md5
  `3130b485e875bfe2b644b21933a91657` (đúng post-fix 255);
  `reverseAudioWiring.ts` md5 `af64718cf2e1b63fa6cc56ae701da7f0`
  (không đổi từ 254). Không có fix code mới ở 265 — fix (A) của 255
  vẫn đứng.**
- **Build 08:41:32–08:43:20Z: `npm run build` exit=0 (script build =
  `tsc && vite build` nên tsc 0 lỗi), vite built ~21 s. Bundle KHÔNG
  ĐỔI so với 264: `index-BxpVwgFl.js` (md5 `d02b0425fcdd21253de025f71e6c4e8c`)
  — P1-265 chưa sửa nguồn nào ảnh hưởng bundle tính tới lúc P3 build.
  VÀ bundle này LÀ bundle được đo:** smoke + driver đo HOÀN TOÀN trên
  BxpVwgFl (bundleBefore = bundleAfter ở cả 6 JSON — xem §13.3).
  dist/ mtime 08:42Z, md5 không đổi lúc kiểm 09:42:57Z (không luồng
  nào rebuild trong S1/D1).
- **Suite 08:44–08:45:37Z: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio265P3 9/9). **AB-NOFIX 08:45:50Z: PASS** — bản trước-fix
  tái hiện đúng chữ ký hit 241: lần lặp 1 pf+1, hbr+1, po+1, pc+1,
  hlr+0; lần lặp 2 pc+0, hlr+1, pf+0; segOffset=30040, outsideBy=67.
- **Watcher (APPEND — giữ nguyên từ 261/262/263/264):** khởi động
  08:45:58Z (TRƯỚC driver, đúng lệ đứng). **Sự cố thao tác 08:46:06Z:**
  lệnh restart thử của P3 dùng `pkill -f early-rate-watcher265.sh`
  match cả shell của chính P3 (SIGTERM, giống bẫy kill driver
  264) — watcher kiếp 1 (pid 771950) CHẾT theo + exec session của P3
  bị ngắt; P3 khởi động lại watcher 08:46:18Z (pid 777837, KHÔNG dùng
  pkill nữa) — log APPEND còn nguyên cả 2 khối (08:45:58Z + 08:46:18Z),
  xác minh APPEND thành công (dù bằng cách không mong muốn). **Bài
  học đứng mới: KHÔNG BAO GIỜ dùng `pkill -f` để restart watcher —
  kill bằng PID cụ thể; lệ "kill bằng PID, không pkill -f rộng" ở 264
  áp dụng cho cả watcher, không chỉ driver.** Watcher quyết CHẠY/KHÔNG
  lúc 09:02:19Z (xem §10.4), rồi kết thúc. Log early-rate265.log cuối
  có 2 khối (re)start (08:45:58Z, 08:46:18Z), không dòng nào bị mất.
- **Cửa DECODE thật 265:** S1 **[08:46:28Z, 08:49:34Z]** (smoke att1
  exit=0 — KHÔNG có cửa ABORTED ở smoke, smoke lần đầu đã qua);
  G1 **[08:49:34Z, 08:49:37Z]** 3 s; D1 **[08:49:37Z, 09:23:53Z]**
  (driver DUY NHẤT sạch — long + a/b/c/d, 5/5 OK att1, GO 09:23:53Z).
  **Đợt này chỉ có 1 cửa D1 (không có D1a/D1b/D1c như 264) — sạch
  nhất kể từ 263** (không reboot giữa đợt, không quota kill, không
  BOOT_NUM sai).
  Marker S1 = +10m37s sau mở đợt, TRỄ 37s so với mốc 10 phút
  08:45:51Z (264: TRỄ 1m53s; 263: SỚM 28 s; 262: TRỄ 17 s; 261: SỚM
  22 s). Smoke bắt đầu TRỄ 37s so với cuối slot (A) (08:45:51Z) do
  build + suite + AB-NOFIX xong 08:45:50Z, watcher khởi động
  08:45:58Z — ghi nhận để parent biết; (A) vẫn ĐẠT nên trễ này không
  gây hậu quả đo được đợt này (giống 264).
- **Tải máy đợt này — BẬN VỪA, NHẸ HƠN 264:** loadPreClick long
  3,23 (264: 7,49); a 2,31 / b 3,34 / c 0,40 / d 0,66 (264: 2,42 /
  2,49 / 4,04 / 3,60); load1 cuối ph1: long 4,94 / a 5,35 / b 5,15 /
  c 4,91 / d 0,42. Sample interval median ~14–15 ms (264: ~18–19 ms)
  nên records NHIỀU hơn hẳn (driver 33.039 vs 24.530). **Dù máy vẫn
  bận (load1 cuối ph1 ~5 ở 4/5 pass), flush ≥6 s = 0/32 — máy bận
  KHÔNG kéo flush chậm đợt này** (nhất quán với kết luận 258–264:
  tải và flush/(A)/drift tách nhau một phần).
- **Gate kiểm trước mọi lần ghi:** 6 marker (repo-1/W1-ACTIVE,
  hidden_files/W1-ACTIVE, round265-t4/W1-ACTIVE,
  hidden_files/DECODE-MEASURING, round265-t4/DECODE-MEASURING,
  repo-1/DECODE-MEASURING) — đều absent lúc kiểm (gate CLEAR lúc
  08:41Z trước khi ghi repo, 08:41Z trước build, 08:44Z trước suite,
  08:45Z trước AB-NOFIX, 08:45Z trước watcher, 08:46Z trước smoke,
  08:49Z trước driver, 09:24Z trước phân tích, 09:35Z trước quét
  DECODE, 09:43Z trước khi ghi LIMITS). **0 episode BLOCKED đợt này**
  (giống 261/263/264: 0 episode) — T4-265 CHƯA mở W1 nào tính tới lúc
  P3 kiểm (xem §13.2); marker DECODE-MEASURING của chính P3 (đặt lúc
  driver bắt đầu, gỡ lúc driver kết thúc) là marker duy nhất xuất
  hiện trong đợt. Phân tích chạy 09:24:58–09:33:04Z, không bị W1 ngắt
  giữa chừng (0 lần chạy lại; analysis265.log sạch). Quét DECODE
  chạy 09:35:53Z (gate CLEAR).
- **MEMORY.md BỊ SỬA NGOÀI TRONG LÚC P3 CHẠY (ghi nhận, P3 KHÔNG sửa
  MEMORY.md):** tiến trình bảo trì bộ nhớ nền rút gọn các mục đợt
  253–263 về dạng ngắn (ngân sách 20.000 B) + thêm mục "Làm lại giao
  diện VCut (09/12)" (nội dung ĐÚNG — user thấy giao diện xấu, ra
  lệnh làm lại; ChatGPT của user đã đăng nhập trên máy assistant);
  parent đã khôi phục mục đợt 243/244 dạng ngắn + rút gọn thêm
  245–250 (MEMORY.md = 19.950 B / `d2b96d0d`) — xem bài học đứng
  (11) ở §14.2-264 trong AGENTS.md. P3 chỉ ghi nhận, không động vào
  MEMORY.md.
- **(A) cơ chế 265: 0 MẪU — (A) ĐẠT LẦN 2 LIÊN TIẾP** — xem §1, §10.7,
  §13.1. Chuỗi (A) đề xuất 1 → 2. **Không cần Chrome tracing** (chỉ
  bật khi (A) tái diễn — đợt này không tái diễn).
- **Sampler v2 KHÔNG CHẠY đợt này (early-rate 0/14 = 0,0%)** — xem
  §10.4. Chuỗi BẬT đề xuất 1 → 0 (GÃY sau lần chạy đầu tiên ở 264).

## §1. Verdict — ĐO MỚI 265 (parent quyết FINAL ở §14.2-265)

- **(A) ĐẠT — 0 MẪU RMS=0 Ở MỌI PASS, 0 CHUỖI ≥3, CHUỖI 1 → 2
  (ĐỀ XUẤT):** RMS=0 (A) sau tiếng đầu (pha 1): long **0**,
  a **0**, b **0**, c **0**, d **0**, smoke **0**; 0 chuỗi ≥3 ở mọi
  pass. Khoang đói lớn nhất driver 797,2 ms (pass c, ph 240,4 —
  ctxT jump +0,551 s) KHÔNG thành mẫu; khoang đói lớn thứ hai
  697,1 ms (pass a, ph 285,57 — ctxT jump +0,372 s) cũng KHÔNG
  thành mẫu. Đề xuất chuỗi (A) **1 → 2** (đợt sạch thứ 2 liên tiếp
  sau khi đứt ở 262/263). **Parent quyết ở §14.2-265.** Chi tiết đầy
  đủ ở §10.7 + §13.1.
- **Sampler v2 KHÔNG CHẠY (early-rate long+a 0/14 = 0,0% ≤ 15%)**
  (long 0/9 + a 0/5 flush ≥6 s) → QUYẾT KHÔNG CHẠY (luật (f)-221).
  Watcher khởi động 08:45:58Z (TRƯỚC driver) — restart 08:46:18Z
  (xác minh APPEND, xem §0); quyết lúc 09:02:19Z, 2 s sau "normal-a
  OK" 09:02:17Z, trên cùng JSON long+a (#238), CÙNG phép tính mà
  watcher chạy. **KHÔNG có cờ `SAMPLER265-ON`**; không có file
  conc265-*.log (sampler không chạy cho b/c/d, đúng luật).
  Đề xuất chuỗi sampler BẬT **1 → 0** (GÃY sau lần chạy đầu tiên ở
  264; 262/263 đều 0/15, 264 là 11/20). Xem §10.4.
- **BUNDLE — KHÔNG ĐỔI SO VỚI 263/264:** driver 265 đo HOÀN TOÀN
  trên bundle **`index-BxpVwgFl.js` (md5 `d02b0425`)** — cùng bundle
  với 264 (P1-265 chưa sửa nguồn ảnh hưởng bundle trước khi P3
  build). Cả 6 JSON bundleBefore = bundleAfter =
  `["index-BxpVwgFl.js"]`; smoke cũng đo trên 1 bundle duy nhất —
  phép đo đồng nhất nội bộ VÀ đúng bundle giao (dist hiện tại). P1
  KHÔNG rebuild dist trong S1/D1 (dist mtime 08:42Z, md5 không đổi
  lúc kiểm 09:42:57Z).
- **Schedule-ahead VẬN HÀNH:** loopAheadScheduled driver **1.959** /
  smoke 194; loopAheadAdopted driver **434** / smoke 38;
  holdLoopRestart (ph1, theo analyze Δ) driver **1** / smoke 0 —
  toàn-file (countersEnd) driver **1** / smoke 0, xem §10.1. playOk Δ
  toàn-pass driver **1.526** / smoke **156**; pha-1-only driver
  **1.073** / smoke **75**. playFalse 0 mọi pass driver/pha (smoke
  ph2 cũng 0). Tổng "lần nối đoạn" = playOk + Adopted = 1.526 + 434
  = 1.960 (driver) — nhiều hơn 1.774 ở 264 (records nhiều hơn:
  33.039 vs 24.530 — xem §10.1).
- **Decode/flush:** decode đầu long 2.565 ms, a 2.253 ms, b 2.215 ms,
  c 2.196 ms, d 2.567 ms, smoke 6.927 ms (flush 5.890 ms); J live
  ph1 27/27, 0 trượt; **flush ≥6 s ph1 0/32, mọi pha 0/48** (264:
  21/41, 28/59 — TỐT NHẤT TỪ TRƯỚC TỚI NAY, đảo ngược hoàn toàn kỷ
  lục tệ nhất ở 264); drift S2 CẢI THIỆN (xem §10.9).
- **Smoke 265 (S1 thật [08:46:28Z, 08:49:34Z], exit=0 — đo trên 1
  bundle duy nhất BxpVwgFl, boot 238):** records 2.684 (ph1 1.216 +
  ph2 1.468); sounding 958, RMS 0,1157–0,4616 (median sounding
  0,3157 — xem §10.1); playOk Δ toàn-pass 156 / pha-1-only 75;
  playClamped 2 bước Δ2 (toàn-pass); playFalse 0 ph1 / 0 ph2; pfr 0;
  decode đầu 6.927 ms (flush 5.890 ms — loadPreClick 3,20; load1
  trong cửa sổ decode đầu mean 2,79 max 2,79); LOADTRACE n=322
  (265 ms/mẫu), loadPreClick 3,20; rebuild ph1 n=1 max 4.254 ms;
  demux max ph1 882 ms (first) / ph2 7891 ms (rebuild #4); THO FROZEN med
  0,315. G1 3 s (08:49:34–08:49:37Z).
- **Suite 265: 148/148 PASS, 0 bad, exit=0** (18 file;
  reverseAudio265P3 9/9 PASS; tsc 0 lỗi). **AB-NOFIX: PASS** (xem §0).
- **Driver 265 (D1 DUY NHẤT sạch trên boot #238; GO 09:23:53Z): 5/5
  OK att1** (long 08:54:37, a 09:02:17, b 09:10:09, c 09:17:32,
  d 09:23:53; marker GO 09:23:53Z). BOOT_NUM=238 (smoke 238);
  6/6 JSON driver+smoke có `boot.num` đúng (bootId `ac4c77c3-…`,
  btime 1796802594).
- **Records tổng 265: 35.723** (driver 33.039 + smoke 2.684) — đếm
  `len(records)` TRỰC TIẾP từ JSON gốc (long 8.794 / a 5.202 / b 6.427
  / c 6.329 / d 6.287 = 33.039; smoke 2.684). **Nhiều hơn nhiều so
  với 264 (28.380)** do sample interval median ~14–15 ms (264:
  ~18–19 ms), n>100 ms thấp (long 67, a 81, b 26, c 22, d 23).
  **playFalse 0** mọi pass/pha driver + smoke. playOk Δ toàn-pass
  driver **1.526** / smoke **156**; pha-1-only driver **1.073** /
  smoke **75** (xem §11 về 2 định nghĩa + loopAheadAdopted làm số
  loop mới).
- **J live ph1: 27/27, 0 trượt** (long 8, a 4, b 5, c 5, d 5) — xem
  §10.1. Biên hẹp nhất ph1: c 10,971 s (rebuild #2 decode 4,029 s,
  preload 15 s).
- **J15: 0/1.637, biên 0,318 s KHÔNG ĐỔI (lần thứ 30)**; J15>15 s: 661
  (264: 660, +1); phân biệt thật 6 (GIỮ); J12>12 s: 821 (264: 817,
  +4); phân biệt thật **26 (GIỮ)** — xem §10.2.
- **N11b: 2 điểm mới** (c 2,196 / d 2,567 — loadPreClick c 0,40 /
  d 0,66 < 1,2);
  **n 84 → 86; median 2,369 GIỮ; mean 3,008 → 2,993; ĐẠT 76/84 →
  78/86** — xem §10.3.
- **Re-decode [270,300]: 3/5 nhanh hơn** (long −695; a −158; b +341;
  c +399; d −37); **lũy kế 174/230 → 177/235** — xem §10.8.
- **RMS=0 (A): 0 mẫu — ĐẠT** (xem trên); PFR: **0/363**
  (lũy kế 357 + 6).
- **Clamp: 45 bước driver, Δ50 — 44 (iii) + 1 (i) + 0 KHAC** (band
  [300,1,300,6] giữ từ 253; quy ước toàn-pass như 262); smoke 2 bước
  Δ2 (2 (iii) + 0 (i) + 0 KHAC). Ph1-only: driver 26 bước
  (record), Δ30; smoke 1 bước, Δ1. replay ph≤270,6 (sự kiện clamp):
  driver 1, smoke 0 → 1. **Clamp (i) = 1 — TÁI DIỄN sau 1 đợt có (i)
  = 0** (264: 0 — a ph1 idx 1509, ph=270,5333, dhlr=+1): đề xuất
  chuỗi 0-(i) **1 → 0** (GÃY — tiền lệ 179 chỉ tính lại từ 1 khi
  đợt sạch; đợt này CÓ (i) nên chuỗi về 0) — xem §10.6.
- **Flush ≥6 s: ph1 0/32, mọi pha 0/48** — xem §10.5.
- **Demux >900 ms: 0 sự kiện mới** → **pool GIỮ 79** — xem §10.8.
- **Sampler v2: KHÔNG CHẠY (early-rate 0/14 = 0,0% ≤ 15%; xem
  §10.4 — watcher chạy ĐÚNG LÚC + APPEND đã xác minh + khởi động
  lại sau sự cố pkill). Chuỗi sampler BẬT đề xuất **1 → 0** (GÃY
  sau lần chạy đầu tiên ở 264). Parent quyết ở §14.2-265.
- **Drift S2: 85 cụm / 552 thô / 549 lọc — CẢI THIỆN** (264:
  106/694/679; 263: 88/631/628 — cải thiện lần đầu sau 3 đợt tệ hơn
  liên tiếp) — đề xuất chuỗi cải thiện **0 → 1** (parent phán); lag
  filter bỏ 3 mẫu over-bar đợt này (long 1, a 1, c 1) (xem §10.9).
- **Quét DECODE cửa S1/G1/D1 265: xem §13** — S1: 31 file (P3 2 +
  T56 27 + T10 2); G1: 4 file (toàn P3); D1: 17 file (P3 13 + **T56
  4** — cùng nhóm T56 đã tính ở S1).
  Đề xuất DECODE 265 (parent phán): **134 → 136 (2 F — T56 qua S1;
  T10 qua S1; T56 ở D1 cùng nhóm, không thêm F; G1 0 F theo tiền lệ)**.

## PHẦN A — ĐO MỚI 265 (phân tích 09:24:58Z, script kit 265 trên JSON gốc)

### §10.1 J live 265 — 27/27, 0 trượt (long 8 rebuild — biên hẹp nhất c 10,971 s)

- long (#238): ph1 rebuild n=8, 0 trượt, max 6.080 s, first 2.565 s.
- a: n=4, 0 trượt, max 3.619 s, first 2.253 s.
- b: n=5, 0 trượt, max 3.163 s, first 2.215 s.
- c: n=5, 0 trượt, max 4.029 s, first 2.196 s.
- d: n=5, 0 trượt, max 3.237 s, first 2.567 s.
- Smoke: ph1 n=1, max 4.254 s (không tính vào 27 driver).
- **TỔNG J live ph1 driver: 27 rebuild, 0 trượt** (264: 36 — long
  8 thay vì 12, a 4 thay vì 6; máy nhẹ hơn nên rebuild ít hơn). Biên
  hẹp nhất ph1: c 10,971 s (rebuild #2 decode 4,029 s, preload 15 s);
  long 8,920 s (rebuild #1 decode 6,080 s, preload 15 s); a 11,381 s
  (rebuild #3 decode 3,619 s, preload 15 s); b 11,837 s (rebuild #2
  decode 3,163 s, preload 15 s); d 11,763 s (rebuild #4 decode
  3,237 s, preload 15 s).
  Decode đầu long #238 2.565 ms NHANH HƠN NHIỀU so với 264 (6.078 ms)
  và ngang 263 (2.263 ms); a/b/c/d trong 2.196–2.567 ms (264:
  3.875–4.412 ms) — máy nhẹ hơn lúc long bắt đầu (loadPreClick 3,23
  vs 7,49); vẫn 0 trượt. Biên hẹp nhất c 10,971 s (264: hẹp nhất b
  6,719 s) — preload 15 s vẫn đủ rộng (biên > 10,9 s).
  windowRebuilds toàn-file (extract): long 10, a 7, b 7, c 7, d 7,
  smoke 4.
- Decode đầu ph1 (flush): long 2.565 ms (flush 2.293, demux 167,
  feed 4, assemble 101, framesFed 1.387, load1 3,45, running 17,
  cpuBusy 45,0%); a 2.253 ms (flush 1.828, demux 319); b 2.215 ms
  (flush 1.821, demux 299); c 2.196 ms (flush 1.775, demux 304);
  d 2.567 ms (flush 2.087, demux 384); smoke 6.927 ms (flush 5.890,
  demux 882).

### §10.2 J15 / J12 265 — 0/1.637, biên 0,318 s KHÔNG ĐỔI (lần thứ 30); phân biệt thật GIỮ 6 / 26

- Pool: 270 file, 1.637 rebuild (+27 mới so với 1.610 đợt 264, 0 MISS
  mới — cả 27 rebuild mới đều "đủ cả 3" D12/H3/H2).
- J15: 0/1.637; biên nhỏ nhất khi ĐỦ 0,318 s (K2/K3/K4/K5/K6/K7) —
  KHÔNG ĐỔI lần thứ 30. J15>15 s: 661 (264: 660, +1 — long #2:
  J15=19,240 s nhưng decode-sau 3,859 s ≤ 15 s nên KHÔNG phân biệt
  thật); phân biệt thật 6 (264: 6, GIỮ) — 6 case cũ: 209-long #2/#3/#6/#7, 226-c #7,
  252-long #1; không có case mới nào.
- J12>12 s: 821 (264: 817, +4 — long #2 J12=19,240; long #3
  J12=12,577; c #3 J12=13,087; c #5 J12=12,634; cả 4 decode-sau đều
  ≤ 12 s nên KHÔNG phân biệt thật); phân biệt thật **26 (GIỮ)** —
  không có case mới nào (case mới nhất vẫn 261-long #5).
- Vọt >2×: 92 cặp toàn pool; mới đợt 265: **1 cặp** (long #1: 2,565 →
  6,080 ms, 2,37×). Không có cặp nào >3× mới (>3× toàn pool: 7 cặp;
  >4×: 2 cặp; >7,5×: 0 cặp — GIỮ nguyên 264).
- Drule: D12 trượt 3/1.637 (3 cũ: 224-a #1 12,484 s; 226-c #7 17,497 s;
  252-long #1 17,378 s); D15 trượt 2/1.637; D18 trượt 0/1.637; K5/K6/K7
  trượt 0/1.637 (kích hoạt nhanh-3× K6 88,4% / K7 81,6%). K8 trượt
  11/1.637 — 0 mới (mới nhất vẫn 255-b #1); K8 là luật yếu hơn, chỉ
  ghi nhận, không đổi verdict.

### §10.3 N11b 265 — 2 điểm mới, n 84 → 86

- long (#238): decode-đầu 2.565 ms, loadPreClick 3,23 → KHÔNG
  eligible (tham chiếu).
- a: decode-đầu 2.253 ms, loadPreClick 2,31 → **KHÔNG tính** (> 1,2).
- b: decode-đầu 2.215 ms, loadPreClick 3,34 → KHÔNG tính (> 1,2).
- c: decode-đầu 2.196 ms, loadPreClick 0,40 → **TÍNH** (< 1,2).
- d: decode-đầu 2.567 ms, loadPreClick 0,66 → **TÍNH** (< 1,2).
- **n 84 → 86; median 2,369 GIỮ; mean 3,008 → 2,993; ĐẠT 76/84 →
  78/86.** Base list trong final266.py GIỮ list n=86 này (2 điểm mới
  đợt 265: c 2,196 + d 2,567 — kiểm median 2,369 / mean 2,993 KHỚP
  §10.3-265 trước khi chạy). Lần đầu có 2 điểm mới trong một đợt kể
  từ 263 (+1); c và d cùng eligible vì máy nhẹ lúc c/d chạy
  (loadPreClick 0,40 / 0,66 — d chạy lúc load1 cuối ph1 chỉ 0,42).

### §10.4 Sampler v2 265 — KHÔNG CHẠY (early-rate 0/14 = 0,0% ≤ 15%)

- Early-rate long+a: long 0/9 + a 0/5 = **0/14 = 0,0% ≤ 15% →
  QUYẾT KHÔNG CHẠY** sampler v2 cho b/c/d (luật (f)-221). Watcher
  khởi động 08:45:58Z (TRƯỚC driver) — restart 08:46:18Z (xác minh
  APPEND, xem §0); quyết lúc 09:02:19Z, 2 s sau "normal-a OK"
  09:02:17Z, trên cùng JSON long+a (#238), CÙNG phép tính mà watcher
  chạy. P3 kiểm lại độc lập từ JSON gốc: long 0/9 + a 0/5 = 0/14 —
  KHỚP watcher.
  **KHÔNG có cờ `SAMPLER265-ON`**; không có file conc265-*.log
  (sampler không chạy cho b/c/d, đúng luật; long/a 0 mẫu vì sampler
  không chạy).
- **`concurrency265.py` CÓ trong kit 265** (compile OK, đã kiểm bằng
  `comm` 27/27 trước khi chạy — xem §0). **KHÔNG tự sửa luật sampler
  (f)-221.**
- Decode 265 có **48 sự kiện decode KHÔNG có số liệu sampler**
  (flush-pool: long/a/b/c/d đều chromeCpu=? — sampler không chạy nên
  không có mẫu conc nào). Pearson flush~chromeCpu **không tính được
  (n=0)** — khác 264 (n=31, r=−0,051). CHAM (flush ≥6 s) = 0 sự kiện
  đợt này nên không có gì để đối chiếu sampler.
- **Chuỗi sampler BẬT đề xuất 1 → 0** (GÃY sau lần chạy đầu tiên ở
  264; 262/263 đều 0/15, 265 là 0/14). Parent quyết ở §14.2-265. Kit
  266 giữ `concurrency266.py` + kiểm `comm` + **KHỞI ĐỘNG watcher
  trước driver** (lệ đứng) + **kill watcher bằng PID, không pkill -f**
  (bài học mới §0).

### §10.5 Flush 265 — 0/32 ph1, 0/48 mọi pha (TỐT NHẤT TỪ TRƯỚC TỚI NAY)

- Flush ≥6 s ph1: long 0/9, a 0/5, b 0/6, c 0/6, d 0/6 → **0/32**
  (ph2: long 0/2, a 0/3, b 0/2, c 0/2, d 0/2 → 0/16; **mọi pha
  0/48**). Flush chậm nhất đợt: c rebuild ph1 flush 3.634 ms (decode
  4.029 ms); long rebuild ph1 flush 5.416 ms (decode 6.080 ms — cũng
  là decode ph1 chậm nhất đợt); smoke first flush 5.890 ms (decode
  6.927 ms — ngoài driver; smoke ph1 0/2, ph2 0/4).
  Decode đầu chậm nhất driver 2.567 ms (d #238); decode ph1 chậm
  nhất 6.080 ms (long #238, rebuild #1).
- Pool flush (208–265): lần đầu (cold) n=247 med 2,293 ms mean
  3,042 ms max 17,898 ms; rebuild n=1,553 med 3,137 ms mean 4,189 ms
  max 16,669 ms; re-decode ph2 n=242 med 1,922 ms mean 2,466 ms
  max 11,486 ms; tất cả ph1 n=1,800 med 3,005 ms mean 4,032 ms
  max 17,898 ms. flush/tổng decode: med 0,85 mean 0,84 (n=2,613).
- Tương quan: flush~load1mean r=+0,204; flush~cpumean r=+0,380
  (n=2,613) — tương tự 257/258/259/260/261/262/263/264
  (+0,192/+0,199/+0,204/+0,199/+0,204/+0,204/+0,195/+0,207 /
  +0,383); tải CPU vẫn giải thích một phần flush chậm trong pool.
  Theo load1: [0,1) med 2,270 ms (n=421); [1,2) med 2,674 ms
  (n=327); [2,5) med 2,496 ms (n=1,140); [5,8) med 3,612 ms
  (n=627); [8,100) med 4,810 ms (n=98) — các số này từ
  flush-pool265-out.txt (pool 265 file).
- Lưu ý pool: flush-pool265.py đếm 265 file (264: 260 — +5 file JSON
  đợt 265 nay đã có trong tuple sau khi sửa bẫy; chênh 5 file so với
  r2p là quirk đứng: tuple bỏ qua round 235).

### §10.6 Clamp / playFalse 265 — 45 bước driver, 1 (i) + 44 (iii); (i) TÁI DIỄN

- Theo pass (clamp-scan265, band (iii) [300,1,300,6] giữ từ 253; quy ước
  toàn-pass như 262): a 7 bước (Δ7), b 11 bước (Δ13), c 10 bước (Δ12),
  d 9 bước (Δ10), long 8 bước (Δ8), smoke 2 bước (Δ2).
  **Tổng driver 45 bước, Δ50; tổng cả smoke 47 bước, Δ52.** Probe
  KET LUAN Δs khớp clamp-scan Δs từng pass (playClamped toàn-pass:
  a 7 / b 13 / c 12 / d 10 / long 8 / smoke 2). Bước dpc=+2: b ph1
  idx 150, 154; c ph1 idx 160; c ph2 idx 4353; d ph1 idx 167 (đúng
  danh sách từ chính clamp-scan265-out.txt — bài học đính chính
  P4-262: KHÔNG copy danh sách đợt trước).
- Ph1-only (so sánh cùng phạm vi với (A)/J live): driver **26 bước
  (record), Δ30** (a 5/Δ5, b 6/Δ8, c 6/Δ7, d 6/Δ7, long 3/Δ3); smoke
  ph1 1 bước, Δ1. Analyze counters Δ playClamped ph1 khớp clamp-scan
  ph1 Δ từng pass (long 3 / a 5 / b 8 / c 7 / d 7 / smoke 1).
- Phân loại 45 sự kiện driver: **44 mép trên (iii) + 1 mép dưới (i) +
  0 KHAC**. Sự kiện (i) duy nhất: **a ph1 idx 1509, ph=270,5333,
  dpc=+1, dhlr=+1, dpo=+1** (đúng cơ chế fix (A): clamp mép dưới +
  holdLoopRestart — analyze ghi loop restarts 1 [(1509, 34,409)]).
  Smoke: 2 (iii) + 0 KHAC + 0 (i). playFalse 0 mọi pass/pha driver +
  smoke; replay ph≤270,6 (sự kiện clamp): **driver 1** (chính sự
  kiện (i) của a), smoke 0 → **1**.
- **Clamp (i) = 1 — TÁI DIỄN sau 1 đợt có (i) = 0** (264: 0): đề xuất
  chuỗi 0-(i) **1 → 0** (GÃY — đợt sạch đầu tiên sau khi đứt ở 264
  chỉ kéo dài 1 đợt; tiền lệ 179 chỉ tính lại từ 1 khi đợt sạch).
  Parent quyết ở §14.2-265.

### §10.7 RMS=0 (A) / PFR 265 — 0 mẫu — ĐẠT (chuỗi 1 → 2 đề xuất)

- RMS=0 (A) sau tiếng đầu (pha 1): long **0** mẫu, a **0** mẫu,
  b **0** mẫu, c **0** mẫu, d **0** mẫu, smoke **0** mẫu; 0 chuỗi ≥3
  ở mọi pass. Tiếng đầu: long idx 160, a idx 131, b idx 150, c idx
  152, d idx 165, smoke idx 258 (mẫu RMS=0 TRƯỚC tiếng đầu — nội dung
  chưa phát, không tính theo lệ (A)).
- **ĐẠT — đề xuất chuỗi (A) 1 → 2.** Parent quyết ở §14.2-265. Cơ chế
  xem §13.1: khoang đói lớn nhất 797,2 ms ở ph 240,4 (pass c) +
  ctxT jump +0,551 s KHÔNG thành mẫu — mẫu sau khoang vẫn sounding
  (rms 0,3624); vùng ph 290–291 có 1.199 mẫu cả 6 pass, 0 RMS=0.
- PFR: 0 record pfr cả 6 pass → **0/363** (lũy kế 357 + 6). **Lệ PFR
  pha-1-only GIỮ.**
- **Smoke ph2 playFalse = 0** (như 263/264: 0) — đợt này không có
  playFalse nào ở bất kỳ pass/pha nào, kể cả smoke.

### §10.8 Re-decode / demux 265

- Re-decode [270,300]: long **−695 ms NHANH HƠN** (lần 1 decode
  2.565 ms / flush 2.293 ms vs lần 2 decode 1.870 ms / flush 1.339 ms);
  a **−158 ms NHANH HƠN** (2.253 → 2.095); b **+341 ms CHẬM HƠN**
  (2.215 → 2.556); c **+399 ms CHẬM HƠN** (2.196 → 2.595); d **−37 ms
  NHANH HƠN** (2.567 → 2.530); smoke −3.242 ms NHANH HƠN (6.927 →
  3.685; không tính vào 5 pass chính — smoke đo 40 s). **3/5 nhanh
  hơn; lũy kế 174/230 → 177/235.**
  long nhanh hơn lần thứ 8 liên tiếp.
- Demux >900 ms — **0 sự kiện mới** trong JSON 265. **Pool demux>900 ms
  driver: GIỮ 79** (chỉ tính driver; smoke ngoài pool theo thiết kế
  từ đầu — smoke demux max ph1 882 ms ở first, không tính; smoke ph2
  max 7.891 ms là decode, không phải demux).

### §10.9 Drift S2 265 — CẢI THIỆN (85 / 552 / 549), CHUỖI 0 → 1 ĐỀ XUẤT

- Cụm: long 27, a 24, b 17, c 9, d 8 → **85** (264: 106, −21).
- Over-bar thô: long 147, a 173, b 134, c 42, d 56 → **552** (264:
  694, −142).
- Kept/lọc: long 146, a 172, b 134, c 41, d 56 → **549** (264: 679,
  −130; bộ lọc lag bỏ 3 mẫu over-bar đợt này — long 1, a 1, c 1;
  tổng mẫu lag 64: long 20, a 20, b 7, c 12, d 5).
- **Bộ ba trên tính lại độc lập bằng python theo đúng luật dive
  (wrapDrift, lag-filter) trên JSON gốc — KHỚP số dive từng pass**
  (cụm = số CUM trong dive log; kept = `nOverBar` trong clusters JSON;
  thô = over-bar trước khi lọc lag). "S2 kept" trong dive log (số mẫu
  sau lọc S2: long 6.482 / a 3.389 / b 4.015 / c 3.900 / d 3.894) là số
  KHÁC — tổng mẫu phân tích, không phải số over-bar sau lọc. **Đối
  chiếu chéo:** cùng code python chạy lại trên JSON 264 cho đúng
  106/694/679 như P3-264 đã ghi — phương pháp đã xác minh.
- THO med/p90/max (analyze FROZEN/MOVING): long FROZEN 0,141/0,415/
  0,726, MOVING 0,074/0,148/0,670; a FROZEN 0,207/0,493/0,826, MOVING
  0,081/0,159/0,630; b FROZEN 0,163/0,448/0,637, MOVING 0,093/0,167/
  0,459; c FROZEN 0,141/0,333/0,763, MOVING 0,096/0,170/0,811; d
  FROZEN 0,137/0,393/0,685, MOVING 0,093/0,159/0,763; smoke FROZEN
  0,315/0,530/0,585, MOVING 0,081/0,163/0,463.
- Sample interval max: long 602,5 ms, a 697,1 ms, b 454,9 ms,
  c 797,2 ms, d 428,9 ms; n>100 ms: long 67, a 81, b 26, c 22,
  d 23; smoke max 1.358,8 ms, n>100 ms 73 (ph1 73).
- TICK DROUGHT: analyze báo "drought ctxT >= 300 ms: 0 khoang" ở
  MỌI pass — đợt này đối chiếu thêm sample-interval max
  (797,2 ms) + ctxT jump max (0,551 s) cho thấy CÓ khoang đói ghi
  (xem §13.1). Bài học đứng: khi đọc "drought 0 khoang", phải đối
  chiếu thêm sample-interval max và ctxT jump — 0 khoang drought
  KHÔNG có nghĩa là không có khoang đói ghi.
- Drift CẢI THIỆN lần đầu sau 3 đợt tệ hơn liên tiếp (262: 87/619/617
  → 263: 88/631/628 → 264: 106/694/679 → 265: **85/552/549**).
  **Nguyên nhân dẫn đầu: c + d cải thiện mạnh** (c: thô 161 → 42,
  −119; d: thô 117 → 56, −61; cụm c 18 → 9, d 16 → 8) kéo cả ba số
  xuống dù a xấu đi (a: thô 118 → 173, +55; cụm a 17 → 24) và b xấu
  nhẹ (thô 114 → 134, +20). Long cải thiện vừa (thô 184 → 147, −37;
  cụm 36 → 27). Máy nhẹ hơn 264 là ứng viên (loadPreClick c 0,40 /
  d 0,66 vs 264: 4,04 / 3,60) — nhưng a chạy lúc tải vừa (2,31) lại
  xấu đi nhiều nhất, nên tải KHÔNG giải thích hết (nhất quán với
  kết luận 258–264: drift và (A)/tải tách nhau một phần). Đề xuất:
  chuỗi cải thiện drift **0 → 1** (parent phán ở §14.2-265).

## §11. Đối chiếu P3↔P4 đợt 264 — P4-264 ĐÃ NỘP, KHỚP SỐ P3-264; SỐ 265 CHO P4-265 ĐỐI CHIẾU

- **P4-264 ĐÃ NỘP** (`docs/PHASE9_ROUND264_P4_LIMITS.md`, 55.257 B,
  08:17b4b0, .done 07:49Z) và **KHỚP các số P3-264 đã kiểm**: N11b n=84,
  median 2,369, mean 3,008, DAT 76/84 KHỚP final264 từng số; early-rate
  11/20 = 55,0% → sampler v2 CHẠY; sample interval max khớp P3 §10.9/
  §13.1; quét DECODE khớp P3 theo nhóm mọi cửa (P3 quét 07:12:15Z,
  249.768 file; P4 quét 07:24:18Z, 267.071 file). **Không có đính chính
  nào cho số P3-264** trong file P4-264. **Nợ đối chiếu 17/17 đợt 264
  ĐÃ ĐÓNG cả hai phía.**
- **Đính chính P3-264 (p)(15) từ parent §14.2-264:** P3-264 dòng 254
  ghi "b 06:42:37" mâu thuẫn nội bộ với §13.2 (06:42:36Z) — P3-265
  ghi nhận: giờ normal-b OK đợt 264 là **06:42:36Z** (driver log +
  §13.2; "06:42:37" ở dòng 254 là sai). T4 §7.1 ghi 06:42:37Z cũng
  sai theo cùng chuẩn này — chỉ sai giờ 1 s, số đo không đổi.
- **Labellag (b) — nợ 264 ĐÃ ĐÓNG:** T4-264 đã nộp output labellag
  (`round264-t4/analyze-t4-attempt1-992b3191-labellag.txt`): attempt
  sạch, (b) median 0f, max 3f/4f, ≥5f 0 ở cả skippedLatest=1 (n=138)
  và skippedLatest=0 (n=400) → **KHÔNG thêm (b) mới → (b) GIỮ 10**
  theo quy ước 260/261. P3-265 đã kiểm trực tiếp file này.
- **Quirk recCount đợt 265 (ghi để P4 đối chiếu):** long 8.794 =
  len; a 5.202 = len; b 6.427 = len; c 6.329 = len; d 6.287 = len;
  smoke 2.684 = len — **cả 6 đều = len** (khác 264: 264 có 5 pass
  len−1, chỉ long = len).
- **Quirk holdLoopRestart đợt 265 (ghi để P4 đối chiếu):** analyze
  counters Δ (ph1-only, record đầu có c → record cuối ph1): driver
  1 (pass a — sự kiện (i) idx 1509), smoke 0; countersEnd toàn-file:
  driver 1, smoke 0. P3 báo số ph1-only ở §1 theo quy ước 262; số
  toàn-file ghi ở đây để đối chiếu. (Khác 264: driver ph1 0 /
  toàn-file 0 — đợt này 1 ở cả hai định nghĩa.)
- **Nợ mới cho 266:** P4-265 đối chiếu 17/17 mục đợt 265 — P3-265 đã
  ghi số của mình ở §1/§10, không phán thay (số 265: records driver
  33.039 / smoke 2.684; playOk toàn-pass driver 1.526 / smoke 156;
  ph1-only 1.073 / 75; Scheduled 1.959 / 194; Adopted 434 / 38;
  holdLoopRestart ph1 1 / 0; clamp driver 45 bước Δ50 / smoke 2 bước
  Δ2; (A) 0 mẫu; playFalse 0 driver / 0 smoke ph2;
  PFR 0/363; sampler KHÔNG CHẠY, early-rate 0/14 = 0,0%).

## §12. Phán smoke 251 — KHÔNG tính vào pool (nhiệm vụ 4, quyết (b)-253 — GIỮ)

- Quyết (b)-253 vẫn đứng, không có thông tin mới ở 265: **smoke 251
  KHÔNG tính vào BẤT KỲ pool nào** (mọi pool đều filter smoke theo thiết
  kế; smoke 251 đo trên 2 bundle nên số decode/flush/demux gắn cờ KHÔNG
  ĐỒNG NHẤT; số guard/J/RMS GIỮ NGUYÊN giá trị).
- Hệ quả cho 265: smoke 265 đo trên 1 bundle duy nhất (BxpVwgFl cả
  before/after — khác smoke 251/258 đo trên 2 bundle) nên các số smoke
  265 đồng nhất nội bộ; smoke 265 vẫn ngoài pool driver theo thiết kế
  (như mọi đợt) — các số smoke 265 chỉ là tham chiếu, không dùng cho
  pool. **Lưu ý thêm:** smoke 265 đo trên boot 238, driver 265 đo
  trên boot 238 (giống 263: cùng boot; khác 264: smoke 236, driver
  237).

## §13. (A) 265 + cửa DECODE S1/G1/D1 265 (ghi nhận — parent phán)

### §13.1 (A) cơ chế 265 — 0 MẪU: khoang đói lớn nhất 797,2 ms (pass c) KHÔNG thành mẫu

- **(A) ĐẠT — 0 mẫu RMS=0 ở mọi pass** (xem §10.7). Khoang đói lớn
  nhất driver: c 797,2 ms (idx 3194, ph 240,40 — ctxT jump +0,551 s,
  mẫu tại khoang rms=0,3624 SOUNDING); khoang lớn thứ hai: a
  697,1 ms (idx 823, ph 285,57 — ctxT jump +0,372 s, mẫu tại khoang
  rms=0,3129 SOUNDING); long 602,5 ms (idx 1221, ph 274,80 — ctxT
  jump +0,311 s, rms=0,3169); b 454,9 ms (idx 248, ph 297,67 — ctxT
  jump +0,331 s, rms=0,3714); d 428,9 ms (idx 3105, ph 240,43 — ctxT
  jump +0,311 s, rms=0,3154); smoke 1.358,8 ms (idx 24, ph 300,33 —
  ctxT jump +0,639 s, rms=0 — TRƯỚC tiếng đầu idx 258, không tính).
- **Vùng ph 290–291 (tâm (A) các đợt 262/263): 1.199 mẫu cả 6 pass
  (long 235, a 193, b 180, c 184, d 195, smoke 212), 0 RMS=0** — kiểm
  trực tiếp từ JSON gốc. Pass long có nhiều mẫu nhất ở vùng này (235)
  mà vẫn 0 mẫu RMS=0.
- **Cơ chế: khoang đói đợt này NHỎ HƠN NHIỀU so với 264 (797,2 ms vs
  1.885,1 ms) và vẫn là đói LẤY MẪU, không phải im tiếng.** Probe
  poll starvation (sample interval 797,2 ms) trong khi ctxT vẫn tiến
  +0,551 s — audio chạy liên tục, chỉ chậm ~0,25 s so với wall; mẫu
  sau khoang vẫn sounding vì playhead không đóng băng ở vùng hold +
  recorder không đọc rms=0 khi tỉnh dậy. Khác 263: khoang 3.046,9 ms
  + ctxT jump +2,601 s + đúng ph 290,3 hold → 1 mẫu (điều kiện thứ
  hai: recorder đọc rms=0 khi tỉnh dậy — đợt này KHÔNG xảy ra ở bất
  kỳ pass nào). Khoang đói dài một mình KHÔNG đủ tạo mẫu RMS=0 —
  nhất quán với kết luận 258/259/260/261/262/263/264. **Không cần
  Chrome tracing** (brief chỉ yêu cầu bật tracing khi (A) tái diễn).
- Marker S1 TRỄ 37s so với mốc 10 phút (08:46:28Z vs 08:45:51Z) —
  smoke bắt đầu TRỄ 37s so với cuối slot (A) (08:45:51Z) do build +
  suite + AB-NOFIX xong 08:45:50Z. Ghi nhận để parent biết; (A) vẫn
  ĐẠT nên trễ này không gây hậu quả đo được đợt này (giống 264).

### §13.2 Quét DECODE cửa S1/G1/D1 265 (P3-265 làm, 09:35:53Z — quét
đồng thời, 251.054 file: toàn hidden_files + repo-1 trừ
node_modules/.git; kết quả lưu `round265-p3/decode-scan265-out.txt`)

- **KHÔNG có cửa ABORTED ở smoke** (smoke att1 exit=0 — giống
  263/264); **KHÔNG có reboot nào trong đợt** (khác 264: reboot #56
  giữa D1; giống 263: không reboot giữa D1) — đợt này chỉ có 1 cửa
  D1 duy nhất (không có D1a/D1b/D1c).
- **S1 [08:46:28Z, 08:49:34Z]: 31 file — P3 2 + T56 27 + T10 2.**
  P3: smoke JSON (birth+mtime 08:48:35Z), smoke log (birth 08:46:28Z,
  mtime 08:49:34Z ở biên). **T56 27: kit T56 (birth 08:47:23Z — 24
  file birth+mtime 08:47:23Z trong S1; 3 file `build-kit-265t56.sh`,
  `replay-watch-265.sh`, `verify-prune-stale-265.py` birth 08:47:23Z
  trong S1, mtime 08:49:48Z trong D1 — P3 kiểm lại bằng `stat` độc
  lập).** **T10 2: `round265-t10/count-265-t10.py` (birth 08:41:13Z,
  mtime 08:47:08Z trong S1) + `round265-t10/xcheck-265-prelim.txt`
  (birth 08:41:19Z, mtime 08:48:43Z trong S1 — P3 kiểm lại bằng
  `stat` độc lập).** Tính F theo tiền lệ F-260-T7-1 / F-261-P4-1 /
  F-262-T9-1 / F-263-T9-1 (file có mtime trong cửa vẫn tính dù birth
  trước cửa).
  **S1 2 nhóm mới (T56 + T10)** (khác 264: S1 1 nhóm mới (T56);
  giống 262: T9 có 1 file trong S1).
- **G1 [08:49:34Z, 08:49:37Z]: 4 file — toàn P3.**
  P3: driver nohup (birth 08:49:37Z, mtime 08:49:37Z), probe long log
  (birth 08:49:37Z, mtime 08:54:37Z), driver log (birth 08:49:37Z,
  mtime 09:23:53Z), smoke log (mtime biên 08:49:34Z).
  3 file P3 có birth trong G1 vì driver D1 bắt đầu 08:49:37Z — TRONG
  G1 (cửa G1 đợt này chỉ 3 s nên driver bắt đầu ngay biên cuối G1).
  **G1 0 F theo tiền lệ (254/255/258/259/260/261/262/263/264).**
- **D1 [08:49:37Z, 09:23:53Z]: 17 file — P3 13 + T56 4 (MTIME/BIRTH).**
  P3 (phép đo của chính mình): driver nohup, probe long log, driver
  log, long JSON (birth+mtime 08:53:38Z), probe a log (birth
  08:54:37Z, mtime 09:02:17Z), a JSON (birth+mtime 09:01:19Z),
  probe b log (birth 09:02:17Z, mtime 09:10:09Z), b JSON
  (birth+mtime 09:09:10Z), probe c log (birth 09:10:09Z, mtime
  09:17:31Z), c JSON (birth+mtime 09:16:32Z), probe d log (birth
  09:17:32Z, mtime 09:23:53Z), d JSON (birth+mtime 09:22:54Z),
  early-rate265.log (birth 08:45:58Z, mtime 09:02:19Z).
  **T56 4: `round265-t56/replay-watch-265-spawn.log` (birth+mtime
  08:50:42Z trong D1, size 0 — P3 kiểm lại bằng `stat` độc lập) +
  3 file kit (`build-kit-265t56.sh`, `replay-watch-265.sh`,
  `verify-prune-stale-265.py` — mtime 08:49:48Z trong D1, birth
  08:47:23Z trong S1).**
  Cùng nhóm T56 đã tính ở S1 — theo quy ước đếm nhóm 1 lần/đợt
  (tiền lệ 262/263/264: T9/T56 xuất hiện ở S1 + D1 chỉ tính 1 F),
  **D1 không thêm F**. P3 ghi nhận để parent/T10 quyết.
- **Đề xuất DECODE 265 (parent phán): 134 → 136 (2 F: T56 qua S1;
  T10 qua S1; T56 ở D1 cùng nhóm, không thêm F; G1 0 F theo tiền lệ).**
  P3 KHÔNG gán số F — parent/T10 phán. (264: 130 → 134, 4 F; 265 ít
  hơn 2 F: D1 duy nhất sạch 34 phút, không reboot giữa đợt, không
  có nhóm mới nào trong D1.)
- **Caveat quét:** quét chạy 09:35:53Z, ~12 phút sau GO (09:23:53Z)
  — tương đương 264 (~13 phút) nên rủi ro bỏ sót tương đương 264 —
  file nào bị ghi rồi xóa/ghi đè trước khi quét chạy sẽ bị bỏ sót
  (như bài học 258/259). Quét lần này stderr có 2 lỗi file biến mất
  giữa `find` và `stat` (P1 `.rgb`
  `headed-parity-runG/.cmp-shaky720__none-at2_1-709.png` + 1 file
  nữa — ngoài cửa, không ảnh hưởng). T7/P1/P2/T8/T1/T01/T4/T5/P4
  vắng mặt hoàn toàn trong mọi cửa theo quét — parent/T10 đối chiếu
  thêm với LIMITS các luồng khi họ nộp.
- **Caveat lớn — log ghi liên tục THOÁT quét mtime:** T9 daemon
  (`round265-t9/b2-spikes.log`, `ram-sampler.log`) và T4
  `poll-t4.log` ghi liên tục qua D1 (poll #3 08:46:38Z … #53
  09:24:24Z — T4 quan sát DECODE-WINDOW mở 08:46:38Z / đóng
  09:24:24Z theo poll 45 s) nhưng mtime cuối sau GO nên quét không
  bắt được — cùng cơ chế thoát như 264. **Theo bài học đứng
  (7)-264 của parent (quét mtime là định nghĩa vận hành), P3 ghi
  nhận bỏ sót nhưng KHÔNG đề xuất +F cho T9/T4** — trạng thái F của
  hai nhóm này không đổi (T9 đã có F ở 263 qua daemon log; T4 đã có
  F ở 264 qua file script/log trong D1c — parent phán nếu tính khác).
  Tương tự, mọi file log ghi liên tục khác của các luồng đều thoát
  quét nếu mtime cuối sau GO — quét mtime chỉ bắt được file có lần
  ghi CUỐI rơi trong cửa.
- **repo-1: 0 file đổi trong S1/G1/D1 THEO QUÉT** — mục tiêu đạt.
  P3 build dist 08:41:32Z TRƯỚC S1; không luồng nào rebuild dist
  trong S1/D1; JSON bundleBefore/After chứng minh KHÔNG có flip bundle
  trong S1/D1 (xem §13.3).
- **W1 (T4-265 — P3 chỉ ghi nhận cửa, không quét W1):** T4-265 CHƯA
  nộp verdict W1 tính tới lúc P3 kiểm (09:39:09Z): chain-t4.log có
  poll-wait start 08:45:07Z + DECODE-WINDOW mở 08:46:38Z / đóng
  09:24:24Z theo poll 45 s (poll #2→#53); poll-t4.log tới poll #72
  lúc 09:39:04Z, vẫn polling; gate0 T5 (T56 POSTBOOT_PASS-ac4c77c3)
  đã có; không có marker W1-ACTIVE nào trong đợt mà P3 thấy. **P3 bị
  BLOCKED 0 episode.** P3-265 KHÔNG quét W1 (thuộc T4) — chỉ ghi nhận
  cửa DECODE của mình.
- **P3 tự kiểm: 0 vi phạm.** Trong S1/D1, P3 chỉ ghi output đo của
  chính mình trong `round265-p3/` (probe/driver — bản thân phép đo)
  + file /tmp; KHÔNG ghi gì vào repo-1 source hay dir của luồng khác.
  Build dist + suite + AB-NOFIX đều xong TRƯỚC S1 (08:41–08:45Z);
  phân tích 265 chạy SAU D1 (09:24:58Z); quét DECODE chạy
  09:35:53Z (gate CLEAR); LIMITS viết sau khi quét DECODE (09:43Z,
  gate CLEAR). **Không có marker stale nào sót lại sau đợt.**

### §13.3 Bundle cuối KHÔNG đổi trong đợt — dist build duy nhất 08:41:32Z (của P3, trước S1)

- Bundle đo: `index-BxpVwgFl.js` (md5 `d02b0425fcdd21253de025f71e6c4e8c`)
  — build duy nhất đợt này (08:41:32–08:43:20Z, vite ~21 s). dist/
  mtime 08:42Z, md5 không đổi lúc kiểm 09:42:57Z. Không có flip bundle
  trong S1/D1 (bundleBefore = bundleAfter ở cả 6 JSON). Bundle KHÔNG
  ĐỔI so với 264 (`index-BxpVwgFl.js` / `d02b0425`) — phép đo 265 so
  trực tiếp được với 264 ở cấp bundle (khác 264 so với 263: bundle
  đổi vì P1 sửa nguồn).

## §14. Kit 265 + batch/stage

- Copy kit 264→265 bằng sed; 5 bẫy đã sửa + kiểm bằng grep/py_compile/
  bash -n/node --check + `comm` 27/27 trừ đúng 5 bẫy (xem §0); **không
  có reboot trong đợt nên không kiểm LẠI kit sau reboot** (nợ 265 ở
  §14-264 chỉ áp dụng khi có reboot).
  Poll interval probe: 265 ms (sed-drift theo số đợt; nhất quán nội
  bộ).
- **GIỮ NGUYÊN — watcher log APPEND (nợ (q)-261 ĐÃ ĐÓNG):** P3-265 giữ
  `early-rate-watcher265.sh` (append header, không truncate) + khởi
  động watcher bằng `>>` (nohup out cũng append); xác minh bằng
  restart 08:46:18Z: log cũ còn nguyên (xem §0). Thủ tục này giữ
  nguyên cho 266 + **KHỞI ĐỘNG watcher TRƯỚC driver** (lệ đứng) +
  **kill watcher bằng PID, KHÔNG dùng `pkill -f`** (bài học mới §0:
  pkill -f match cả shell của chính mình).
- **GIỮ NGUYÊN — decode-scan WINDOWS vào danh sách bẫy:** `decode-scan265.py`
  chứa WINDOWS dạng epoch nên blanket sed KHÔNG cập nhật — P3 sửa tay
  theo cửa thật 265 sau driver, trước quét; kiểm từng biên bằng
  `date -d` (S1 1796805988–1796806174, G1 1796806174–1796806177, D1
  1796806177–1796808233). **Danh sách bẫy cập nhật (đủ cho 266):**
  (1) range `208,266` trong drule/final; (2) tuple flush-pool thêm 265;
  (3) r2p glob round264 + round265; (4) base N11b n=86 trong final266.py
  (kiểm median 2,369 / mean 2,993 KHỚP §10.3-265 trước khi chạy);
  (5) **decode-scan WINDOWS epoch — sửa tay theo cửa thật (đợt này
  3 cửa: S1/G1/D1)**; (6) watcher APPEND (đã sửa — giữ nguyên,
  kiểm lại bằng restart); (7) check-gate round266-t4 paths + **kiểm
  `grep` đường dẫn marker thứ 6 (`$R1/DECODE-MEASURING`, không phải
  `$R1/hidden_files/DECODE-MEASURING` — bẫy mới phát hiện ở 265)**;
  (8) concurrency blanket sed OK (đã kiểm không còn chuỗi "264" nào);
  (9) `mn=255` byte init trong probe — PHẢI giữ, không sed;
  (10) **file dive đổi tên theo số đợt** (`longA266-dive-266.mjs` —
  sed tên file thay cả 2 lần 265, phải kiểm tên sau copy như 265).
- **KHÔNG có reboot trong đợt 265** (boot #238 suốt đợt; smoke +
  driver cùng boot). **Nợ 266:** nếu reboot giữa đợt, kiểm lại kit
  bằng `comm` + kiểm lại đường dẫn Chrome + khởi động lại watcher
  TRƯỚC khi chạy lại driver (như 264 đã làm); **lưu ý thêm:** run-all
  chạy long TRƯỚC khi kiểm json_ok nên long cũ sẽ bị ghi đè khi chạy
  lại — nếu muốn giữ JSON long cũ thì copy ra tên khác NGAY khi phát
  hiện reboot, trước khi chạy lại (P3-262 đã thử copy lúc 00:01:06Z
  nhưng ghi đè đã xong trước đó).
- **LỖI MÔI TRƯỜNG — chromium-1255 mất (lần 9):** probe 265 dùng
  chromium-1254 (Chrome for Testing 158.0.8127.18). Kit 266 cần kiểm
  lại đường dẫn Chrome TRƯỚC khi chạy smoke (cache playwright có thể
  đổi sau reboot/dọn cache — đường dẫn đúng là
  `chrome-linux64/chrome`).
- **LỖI QUY TRÌNH — pkill -f giết watcher + shell của chính mình:**
  restart thử watcher bằng `pkill -f` match cả shell P3 (SIGTERM) —
  watcher kiếp 1 chết, exec session ngắt; P3 khởi động lại watcher
  08:46:18Z (không dùng pkill), APPEND còn nguyên. **Bài học đứng
  mới: kill bằng PID cụ thể, không dùng `pkill -f` rộng — áp dụng
  cho cả watcher, không chỉ driver; kiểm process (`ps`) sau kill
  trước khi chạy lại.**
- **LỖI QUY TRÌNH — clamp-scan:** `clamp-scan265.py` đã có trong
  `run-analysis265.sh` (kế thừa từ 254) — đã xác minh
  `clamp-scan265-out.txt` có trong output phân tích trước khi viết
  LIMITS.
- **W1: 0 episode BLOCKED đợt này** (giống 261/263/264: 0 episode):
  T4-265 chưa nộp verdict W1 tính tới lúc P3 kiểm (xem §13.2); phân
  tích 09:24:58–09:33:04Z không bị W1 ngắt (0 lần chạy lại).
- **ĐÍNH CHÍNH P3-264 (p)(15) — parent §14.2-264 đã phán:** P3-264
  dòng 254 ghi "b 06:42:37" mâu thuẫn nội bộ với §13.2 — giờ đúng là
  **06:42:36Z** (xem §11). P3-265 không lặp lại lỗi này: mọi giờ
  trong LIMITS 265 đều lấy từ driver log / JSON / `stat` trực tiếp.
- **Nợ 266:** (1) base N11b trong final266.py GIỮ list n=86 (2 điểm
  mới đợt 265: c 2,196 + d 2,567 — kiểm median 2,369 / mean 2,993
  KHỚP §10.3-265 trước khi chạy); (2) kiểm kit bằng `comm` trước khi
  chạy + kiểm LẠI sau reboot (nếu có); (3) kiểm đường dẫn Chrome
  trước smoke (bài học chromium-1255); (4) đối chiếu P4 17/17 mục
  đợt 265 khi P4-265 nộp (nợ mới — P3-265 đã ghi số của mình ở
  §1/§10/§11, không phán thay); (5) theo dõi (A) ở ph 290,3 (ĐÃ ĐẠT
  0 mẫu 2 đợt liên tiếp — xem §13.1) + drift (chuỗi cải thiện đề xuất
  0 → 1; a xấu đi là điểm cần theo dõi: thô 118 → 173); (6) theo dõi
  J live biên hẹp nhất c 10,971 s + J12 phân biệt thật GIỮ 26; (7)
  sampler v2 KHÔNG CHẠY ở 265 (early-rate 0/14) — theo dõi
  early-rate 266 (chuỗi BẬT đề xuất 1 → 0); (8) labellag (b) GIỮ 10 —
  T4-265 chưa nộp output labellag lúc P3 viết §11 — kiểm lại khi T4
  nộp; nếu T4-265 có (b) mới thì parent phán lại; (9) clamp (i) TÁI
  DIỄN ở 265 (a ph1 idx 1509) — theo dõi (i) ở 266, chuỗi 0-(i) đề
  xuất 1 → 0.

## §15. Batch / stage (P3-265)

- LIMITS này: `docs/PHASE9_ROUND265_P3_LIMITS.md` (repo-1, text).
- File repo-1 đã tạo đợt này (stage trong
  `phase9-round265-p3.txt`): `docs/PHASE9_ROUND265_P3_LIMITS.md`,
  `benchmarks/reverse265/audio-probe-265.mjs`,
  `apps/web/src/lib/reverseAudio265P3.test.ts`.
- KHÔNG stage binary. KHÔNG push. Batch chờ user push cùng các đợt
  204–265.
