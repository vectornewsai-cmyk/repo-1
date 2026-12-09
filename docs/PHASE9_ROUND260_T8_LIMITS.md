# T8-260 — O8 FULL trên bundle cuối kGV2iAMw ca7c2bf1 + harness 5/5 trên #227 + reboot #46 — ĐỢT 260

- Mở đợt: 17:35:51Z 08/12/2026 (00:35:51 +07 09/12). Hạn cứng: 20:35:51Z. Nộp: ~19:2xZ (trước hạn nộp sớm ~19:35:51Z).
- Boot mở đợt #226 (btime 1796745142 = 15:52:22Z, boot_id 86e54f40-e21d-45a5-a8e8-a037757c5afb).
  **Reboot #46 giữa đợt** (~17:52:58Z) → boot #227 (btime 1796752378, boot_id
  a4ea1cdc-f647-47fb-9516-efc94bb9c6fc). Đợt 260 ĐÓNG TRÊN #227.
- Gate-check trước khi ghi LIMITS này: 19:20:59Z PASS 2/2 (W1+DECODE vắng),
  boot=a4ea1cdc btime=1796752378.
- Neo parent-259: agg-259 71.751 B / md5 51c66d3e, ĐỢT SẠCH #40, (q) parent-259 = 53;
  r259 = 14/31/31/28; 204–259 = 706/3.075/2.887/2.843. O8 FULL PASS chuỗi 9;
  86n2-clean chuỗi 5; 84l10-clean chuỗi 10; stall 85m4 sạch đợt thứ 5; DECODE 113;
  STALE 23; Marker 150; n (m) 116/136; F-218 44; ENOSPC chuỗi 127; OUTAGE tổng 23.

## §1. Kết quả tổng hợp

| Hạng mục | Kết quả (số đo thật) |
|---|---|
| **O8-260 trên #227** | **FULL PASS trên bundle cuối kGV2iAMw ca7c2bf1** — webkit attempt1 21/21 (19:17:00–19:18:02Z), webkit attempt2 21/21 (19:18:02–19:18:57Z), chromium 21/21 (19:18:57–19:19:50Z); exit 0/0/0. Bundle **ca7c2bf17554fec6459c0e052eff88ab** (`index-kGV2iAMw.js`, 1.812.403 B, P1-260 final, MODE frame, flip 19:11:32Z). Chuỗi O8 FULL PASS **9 → 10 (đề xuất)** |
| O8 gate | **PASS ngay poll 1** (19:17:00Z) — POSTBOOT_PASS-a4ea1cdc của T56-260; gst_so=269, gst_deb=269, inspect=1624, dpkg=1519. Không gate-fail đợt này (khác 259) |
| Harness #227 (T8) | **5/5 PASS** (18:56:30–19:10:03Z) — wk 84l10 + 85m4, cr 84l10 + 85m4 + 86n2, exit 0 cả 5, JSON ok=True cả 5 |
| Harness #227 (T56) | **5/5 PASS** (18:37:16–18:50:18Z) — đối chiếu KHỚP verdict mọi pha (xem §6) |
| Harness #226 (T56) | **3/5 PASS, GÃY do reboot #46** (wk 84l10 + 85m4 + cr 84l10 PASS; cr 85m4 + 86n2 KHÔNG CHẠY — driver chết 17:52:58Z) |
| 86n2 (kẹt P1) | **Chuỗi clean 5 → 6 (đề xuất)** — N2 PASS thật trên #227, T8 (P6 90 s + 95 s NOT-STUCK, after-landing n=49/50) VÀ T56 (P6 90 s + 95 s, after-landing n=48/50) |
| Stall 85m4 (P1-phaseA) | **KHÔNG tái diễn — đợt sạch thứ 6 liên tiếp (đề xuất)**; P1 extraCount=0 ở cả 4 lần đo m4 trên #227 (wk + cr × T8 + T56); P5 extra duy nhất là 1 ended-at-duration ở wk (ct=30, hết clip) |
| 84l10-clean | **10 → 11 (đề xuất)** — wk + cr 84l10 đều PASS trên #227 (T8 + T56), W1 3/3 cả hai engine cả hai lần chạy, 0 measurement failure trong các pha |
| POSTBOOT #226 | **PASS FINAL** (T56-260 xác nhận — xem §10) |
| POSTBOOT #227 | **PASS (đề xuất T56-260), CHƯA FINAL** — verify 18:27:05Z, 816 B / 90d3b899; cờ POSTBOOT_PASS-a4ea1cdc 919 B / 27f0cf57; #227 còn sống lúc nộp |
| Replay #227 | **QUAN SÁT** (T5-260/T2-260 phán FINAL ở 261): bracket (boot+0m51s, boot+5m31s], dpkg 2 → 1.519/md5 499cae61, KHÔNG repair |
| (m) #226 / #227 | **#226 = 1 — ĐỀ XUẤT FINAL** (T5-260/T2-260; n (m) 116/136 → 117/137); **(m) #227 RAW = 1** (T5-260 — T2-261 phán FINAL) |
| F-251-T8-1 | **Trên #227: 16/16 + 9/9 + 21/21 + 29/29** (fail-loud 29/29 sạch sau 2 lần chạy artifact — xem §9) |
| EDQUOT | **0 lần mới trong đợt 260** (journal từ boot #227: 0; cả #226 và #227) |
| DECODE-260 | **T8: 0 lần ghi vào repo-1 trong cửa; 0 vite/webkit load trong cửa** (ngoại lệ tự báo F-260-T8-1: 1 lần cp log vào kit trong cửa W1 — xem §3) |
| Reboot #46 | **#226→#227, 17:52:58Z — T8 + T5 + T56 XÁC MINH TRỰC TIẾP, REBOOT THẬT** (T5-260 §8: 5/5 bằng chứng; T01-261 xác nhận 12/12). #226 sống 7.236 s |

## §2. Reboot #46 + re-baseline sang #227

- #226 chết ~17:52:58Z (btime #227 1796752378, boot_id
  a4ea1cdc-f647-47fb-9516-efc94bb9c6fc; /proc/1 1796752394 = 17:53:14Z).
  #226 sống 7.236 s = 2h00m36s (15:52:22Z → 17:52:58Z).
  Bằng chứng reboot THẬT (T8 quan sát trực tiếp, không qua trung gian):
  exec sleep-600 của T8 (dispatch ~17:47Z) CHẾT theo reboot (runtime restart
  recovery 17:56Z — session proc_0042b13c5797 không có kết quả cuối xác nhận);
  kiểm lại 17:56:14Z: uptime 3 phút, boot_id đã đổi, btime đã đổi,
  /tmp bị wipe (thư mục /tmp/t8-260-run + fixtures + /tmp/dist260-verify của
  P1 đều mất; chỉ còn file tạo sau boot của các luồng khác). P1-260 ghi nhận
  tương tự (DIAG260-NOTES.md 17:54Z: "boot moi /proc/1 1796752394 = 17:53:14Z
  (#226 song 7252s); /tmp wipe lai"). T5-260 §8 xác minh độc lập 5/5:
  btime/boot_id mới; journal CHỈ CÒN #227 (first entry 17:53:14Z); PID 1 start
  17:53:14Z; dpkg.log RESET 94 B / 2 dòng @17:53:49Z; triple (m) #227
  eids 14288/14289/14290 @17:53:44–45Z (run ec9fe94c đang RUNNING lúc #46).
  (m) #227 RAW = 1 theo T5-260 (legs 46,891/46,975/47,049 ms — T2-261 phán FINAL).
- Re-baseline 17:56:30Z: sed toàn bộ kit 260 (trừ build-kit):
  86e54f40-e21d-45a5-a8e8-a037757c5afb → a4ea1cdc-f647-47fb-9516-efc94bb9c6fc;
  1796745142 → 1796752378; 86e54f40 → a4ea1cdc (kể cả hậu tố boot-stamped JSON
  trong driver 5 pha). Backup trước re-baseline: `o8-driver-260t8.sh.bak-boot226`,
  `phase-gate-260t8.sh.bak-boot226`, `run-webkit-260t8-5pha.sh.bak-boot226`.
  Sửa comment stale (3 file `run-webkit-260t8-5pha.sh`, `run-webkit-260t8.sh`,
  `run-chromium-260t8.sh` — sed đã ghi đè boot_id/btime mới vào comment cũ
  "#226 (mở 15:52:22Z...)": đã sửa thành boot #227 đúng sự thật
  (mở 17:52:58Z, reboot #46, #226 sống 7.236 s). Chỉ comment, không đổi logic.
  Sau re-baseline: 0 tham chiếu boot cũ (86e54f40/1796745142) trong script sống
  (chỉ còn trong file .bak + extract bằng chứng ở smoke/ — xem §8);
  bash -n + python ast + node --check đều sạch.
- Wart kit (ghi nhận, không ảnh hưởng verdict): driver 5 pha có 3 dòng copy
  JSON boot-stamped TRÙNG NHAU ở mỗi vị trí flush (6 dòng thay vì 2 — do kit 259
  đã có patch 2 lần, build-kit-260 thêm 1 lần nữa; `cp` lặp là idempotent,
  JSON đích giống hệt — đã kiểm 5 file attempt1 boot-stamped đều đủ).
- Kết quả trên #226 vẫn giữ làm bằng chứng (xem §9): selfcheck #226 (928 B),
  fixtures 6/6 md5 khớp, test-bootcheck-waiter 16/16 + test-o8gate-glob 9/9,
  waiter-glob 20/21 + 1 SKIP + fail-loud 8/29 + 4 SKIP (cả hai dở vì DECODE —
  đã chạy lại đầy đủ trên #227).

## §3. DECODE-260 + W1-260 — 0 lần ghi vào repo-1 (ngoại lệ tự báo F-260-T8-1)

- Cửa DECODE-260 (mốc chính thức theo P3-260 §13.2/T56-260 §1):
  S1 [17:45:27Z, 17:48:49Z]; DAT 17:49:13Z; GO 18:24:48Z (driver-260.log);
  marker flap 2 lần sau GO (T5-260); CLEAR ỔN ĐỊNH từ 18:36:32Z (T5-260);
  T8 kiểm tay gate CLEAR 18:37:52Z (PASS 2/2). T8 quan sát marker HIỆN lần đầu
  17:46:00Z (test-waiter-glob W8c MARKER-HOLD) và VẮNG lần đầu 18:32:24Z
  (kiểm sleep-600); marker mtime 17:54:58Z (P3 chạy lại trên #227 sau reboot
  #46 — marker tồn tại qua reboot vì nằm trên đĩa bền). Cửa dài ~32–36m
  (T56-260; dài hơn D1-259 ~31m).
- Cửa W1-260 (T4-260 giữ mốc chính thức): W1-ACTIVE hiện ~18:25Z → vắng giữa
  18:31:09Z và 18:35:59Z (T56-260; ~6–11m). T8 quan sát trực tiếp: HIỆN lúc
  kiểm 18:32:30Z (cả 3 đường: repo-1/W1-ACTIVE, hidden_files/W1-ACTIVE,
  round260-t4/W1-ACTIVE) → VẮNG lúc kiểm 18:37:42Z. P3-260 ghi marker touch
  18:29:34Z + 18:32:22Z (khớp quan sát của T8).
- T8 KHÔNG ghi gì vào repo-1 trong cả hai cửa; không chạy vite/webkit load
  trong cửa. Bằng chứng tuân thủ:
  - test-waiter-glob lần 1 trên #226 (17:46:00Z): PASS=20 FAIL=0 SKIP=1 — khối
    W8c SKIP đúng vì marker DECODE hiện (per-block marker-gate hoạt động).
  - test-fail-loud lần 1 (17:46:01Z): PASS=8 SKIP=4 — 4 khối SKIP vì DECODE.
  - Cả hai đã chạy lại đầy đủ trên #227 sau khi marker vắng (21/21 + 29/29,
    0 SKIP — xem §9). Harness + O8 đều phase-gate trước mỗi pha/lần chạy
    (harness 17/0/0, O8 8/0/0 — 0 hold, 0 mid-window).
  - Selfcheck #227 lần 1 (17:56:44Z) BỊ MARKER-HOLD: script từ chối ghi vào
    smoke/ trong cửa DECODE, kết quả chỉ ở /tmp — đã chạy lại sau GO
    (18:37:52Z, file smoke/ 928 B / a769d9f5 — xem §10).
- **F-260-T8-1 (MỚI — TỰ BÁO, vi phạm thủ tục, parent phán):** lúc 18:32:30Z,
  gate-check `post-decode260` FAIL lan1 (W1-ACTIVE hiện cả 3
  đường) nhưng lệnh `cp /tmp/t8-260-run/fixtures-260t8-boota4ea1cdc.log
  smoke/fixtures-check-260t8-boota4ea1cdc.txt` nối sau bằng `;` vẫn chạy —
  1 lần ghi 1.608 B vào thư mục kit của T8 (hidden_files) TRONG cửa W1.
  Nội dung là bằng chứng đo fixtures của chính T8 trên #227 (đã có ở /tmp),
  KHÔNG phải ghi repo-1, KHÔNG vite/webkit load, KHÔNG ảnh hưởng đo của luồng
  khác (file riêng trong kit T8). Nhưng luật hợp nhất W1/DECODE viết dạng
  bright-line ("kiểm thấy marker hiện mà vẫn ghi/xóa = VI PHẠM") và gate-check
  đã FAIL rõ ràng trước lệnh cp — T8 báo plain để parent phán có tính là vi
  phạm hay không. File giữ nguyên làm bằng chứng (không xóa để phi tang).
  Bài học: không nối lệnh ghi sau gate-check bằng `;` — dùng `&&` hoặc dừng
  hẳn khi gate FAIL.

## §4. Handoff T56-259 / T8-259 — đã đóng ở 259, không còn tồn đọng

- T56-258 REPAIR #221 + T8-256b O8 #221 KHÔNG CHẠY đã chốt ở §14.2-257
  (parent (g)/(d)-257). Không còn việc tồn đọng nào chuyển sang 260 từ hai
  luồng này. Watcher-259 pid 5219 CHẾT theo reboot #45 (T56-259 §1);
  watcher-260 kiếp 1 pid 182741 (T56-260, spawn 17:40:57Z) CHẾT theo reboot
  #46 — T56-260 đã spawn kiếp 2 pid 5398 trên #227 (REPLAY_DONE 18:24:57Z);
  T8 KHÔNG spawn thêm watcher.
- POSTBOOT #225 = PASS FINAL (T56-260 xác nhận); POSTBOOT #226 = PASS FINAL
  (T56-260 xác nhận); POSTBOOT #227 = PASS đề xuất, CHƯA FINAL (T56-260).

## §5. O8-260 trên #227 — FULL PASS (bundle cuối kGV2iAMw ca7c2bf1)

- Bundle cuối (P1-260 đã nộp khi O8 chạy — P1 LIMITS + .done có từ ~19:16Z):
  `index-kGV2iAMw.js` md5 **ca7c2bf17554fec6459c0e052eff88ab**, 1.812.403 B,
  P1-260 final, MODE frame (`STABILIZE_ESTIMATE_MODE = "frame"` tại
  `apps/web/src/lib/stabilizePreview.ts:283`, T8 kiểm trực tiếp trên đĩa);
  css `index-Cx8dFzfR.css` md5 0cd00207f1c42c55ce26357baad476ee (không đổi);
  build xác định (P1 rebuild lần 2 byte-identical); flip 19:11:32Z
  (copy /tmp/dist260-final → apps/web/dist/; bundle cũ DJQzwyP8 xóa khỏi
  dist/assets 19:11:43Z; index.html trỏ đúng kGV2iAMw).
  **Xác minh md5 5 lần quanh cửa sổ O8 đều giống hệt ca7c2bf1:** 19:16:13Z,
  19:16:46Z, 19:16:58Z (trước driver), 19:19:00Z (giữa chromium),
  19:19:55Z (sau DONE); mtime 19:11:32Z không đổi suốt cửa sổ.
  **P1 KHÔNG rebuild trong lúc O8 chạy.** DJQzwyP8 đã biến mất khỏi dist
  (chỉ còn kGV2iAMw) — O8 đo đúng bundle cuối hiện có, không đo nhầm bundle cũ.
  ĐÍNH CHÍNH ĐƯỜNG DẪN (T8-260 tự phát hiện): đầu đợt T8 kiểm
  `~/workspace/repo-1/dist/` (không tồn tại — đã biến mất từ ~17:31Z đợt 259
  theo parent-259) trong khi dist thật là `apps/web/dist/` (P1-260 §7: một
  luồng 260 khác đã copy lại 17:41:36Z, mtime thư mục 17:41 khớp; P1 flip
  → apps/web/dist/). Mọi lần kiểm md5 trong §5 này đều trên apps/web/dist/.
- Gate: poll 1 PASS ngay 19:17:00Z — postboot=POSTBOOT_PASS-a4ea1cdc của
  T56-260 (verify PASS 18:27:05Z), gst_so=269, gst_deb=269, inspect=1624,
  dpkg=1519. Lock vite t8-round260 acquire 19:16:58Z (T4 không giữ lock);
  nhả sạch sau chạy (ĐÃ NHẢ 19:19:50Z, giữ 172 s). Phase-gate O8: kiểm 8 lần
  PASS, hold 0, mid-window 0. **Không gate-fail đợt này** — khác 259 (F-259-T8-1
  đã sửa mẫu gate, lần này gate qua ngay poll 1 bằng POSTBOOT thật).
- Kết quả (xác minh độc lập từ JSON, không chỉ tin log driver):
  - WebKit attempt1 exit 0 (19:17:00–19:18:02Z): `o8w-clicktest-report-attempt1.json`
    (10.280 B, md5 310ea84c), run stamp 2026-12-08T19-17-00, bootId a4ea1cdc,
    pid 57384 — **21/21 pass (ok=true cả 21), 0 fail**. S4 mask tĩnh t=1/t=5
    blob=(0.3546,0.5004) (kỳ vọng 0.3544,0.5); S5(a) bám track Δx=0,194
    (t=1 x=0.4031, t=5 x=0.5973); S5(a2) lúc phát blob x=0.3789
    (kỳ vọng 0.3787); E0 0 lỗi JS. Giá trị đo TRÙNG HỆT attempt1 đợt 258/259
    trên bundle frame-2 — deterministic.
  - WebKit attempt2 exit 0 (19:18:02–19:18:57Z): `o8w-clicktest-report-attempt2.json`
    (10.280 B, md5 0097bb96), stamp 19-18-02, pid 58057 — **21/21 pass, 0 fail**
    (giá trị đo trùng attempt1 — deterministic).
  - Chromium control exit 0 (19:18:57–19:19:50Z): `o8-clicktest-report-chromium.json`
    (12.484 B, md5 daf7ba4d), stamp 19-18-57, pid 58519 — **21/21 pass, 0 fail**.
    S4 blob=(0.4158,0.5) cả 2 thời điểm (n=2364); S5(a) t=1 x=0.4436, t=5 x=0.556,
    Δx=0,112; S5(a2) blob x=0.44 (kỳ vọng 0.4399).
  - O8 DONE 19:19:50Z: webkit1=0 webkit2=0 chromium=0. Probe S1 BỎ QUA (attempt1 PASS).
  - **→ O8-260 = FULL PASS trên bundle cuối kGV2iAMw ca7c2bf1. Chuỗi 9 → 10
    (đề xuất, parent quyết ở §14.2-260).** Đây là lần pass đầu tiên trên bundle
    MỚI (P1-260 sửa bước lùi −3 frame + A/B/C) kể từ khi P1 đổi code sản phẩm.
- Bằng chứng O8 (kit `hidden_files/round260-t8/`): `o8-260t8.log`,
  `o8-lock.log`, `phase-gate-260t8.log`, `o8-webkit/` (2 JSON attempt +
  PNG + bridge/vite log), `o8-chromium/` (3 JSON + PNG + bridge/chrome/vite
  log + 2 mp4 + track JSON). **chrome-userdata trong kit ĐÃ XÓA sau flush**
  (25M → 1,2M — bài học đứng 259: KHÔNG copy chrome-userdata; profile không
  chứa bằng chứng đo; JSON/PNG/log còn nguyên).
- EDQUOT: 0 lần trong lúc O8 (không lỗi quota nào lúc flush; disk /home/hatch
  52.909.486.080 B trống lúc 19:20:26Z).

## §6. Harness 5 pha — 5/5 PASS trên #227 (T8) + đối chiếu T56

- Driver `run-webkit-260t8-5pha.sh` chạy 1 lần trong đợt (trên #227; lần #226
  không chạy — T8 chờ DECODE GO + re-baseline sau reboot #46).
  Bundle trong lúc chạy: harness dùng vite dev (src) nên md5 dist không ảnh
  hưởng các pha (lúc chạy dist là kGV2iAMw ca7c2bf1 — P1 đã flip 19:11:32Z,
  sau khi harness xong 19:10:03Z; lúc harness chạy dist vẫn là DJQzwyP8
  2fbf1676 — không ảnh hưởng verdict pha).
- Lần #227 (18:56:30–19:10:03Z, boot a4ea1cdc): ALL DONE
  `ec webkit: 84l10=0 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=0`.
  Phase-gate: kiểm=17, hold=0, mid-window=0. RAM lúc bắt đầu: MemAvailable
  1.298 MB (theo log driver — xem smoke/run-webkit-260t8-5pha.log).
  - webkit 84l10 exit 0 (18:56:30–18:58:23Z), JSON ok=True. W1 3/3 PASS
    (delta +1 cả 3, hạ-cánh-về-target true); W2 PASS (playhead cuối=30,
    restart tự nhiên Δ=0); E4 PASS (tới cuối=true, restartEndedVideo 6 → 6,
    ct cuối=4, ended=true).
  - webkit 85m4 exit 0 (18:58:38–19:01:22Z), JSON ok=True. P1 PASS (extra 0),
    P2 PASS (extra 0), P3 PASS (0 restart), P4 ok=True, P5 CÓ-RESTART (+1) —
    1 event `ended-at-duration` ct=30/dur=30 (hết clip 30 s — hành vi cuối clip,
    không phải stall giữa clip; cùng chữ ký với wk #225 P5 extra 1 ở 259).
  - chromium 84l10 exit 0 (19:01:38–19:03:01Z), JSON ok=True. W1 3/3 PASS
    (delta +1, +1, +2 — lần3 có 1 restart tự nhiên giữa các lần, artifact như
    các đợt trước, hạ-cánh-về-target true); W2 PASS (playhead cuối=30,
    restart tự nhiên Δ=0); E4 PASS (tới cuối=true, restartEndedVideo 5 → 5,
    ct cuối=4, ended=true).
  - chromium 85m4 exit 0 (19:03:16–19:05:40Z), JSON ok=True. P1–P5 đều PASS,
    extra 0 ở mọi pha.
  - **chromium 86n2-hb128 exit 0 (19:05:56–19:10:03Z), JSON ok=True.**
    P1 PASS (extra 0), P2 PASS (extra 0), P3 PASS (0 restart), P4 ok=True,
    P5 PASS (extra 0), P6 KHÔNG-KẸT (0 restart; P6-wait tới 90 s + 95 s
    NOT-STUCK, playhead=30, ct=30, paused=true, seeking=false,
    playing=false), P6-after-landing lấy mẫu đủ (n=49/50, lastCt=30,
    lastPlayhead=30); KẾT QUẢ: KHÔNG FAIL. **PASS thật, không measurement failure.**
- Không có WATCHDOG-137 / LIVE-DIAG / B1-TRIGGER nào trong cả 5 pha
  (live_diags=0 ở mọi pha).
- Đối chiếu harness T56-260 trên #227 (18:37:16–18:50:18Z, 5/5 PASS,
  ec giống hệt; phase-gate 17/0/0):
  T56 wk 84l10 W1 3/3 (delta +1), W2 PASS (playhead 30, Δ=0),
  E4 PASS (3→3, ct cuối=4); wk 85m4 P1–P4 PASS, P5 +1 ended-at-duration;
  cr 84l10 W1 3/3, W2 PASS (29,967, Δ=0), E4 PASS (6→6);
  cr 85m4 all PASS extra 0; cr 86n2 P6 KHÔNG-KẸT (wait tới 95 s,
  after-landing n=48/50). **KHỚP verdict mọi pha.**
  Khác biệt chỉ là số đo theo từng lần chạy (E4 6→6 vs 3→3; W2 30 vs 29,967;
  after-landing n 49/50 vs 48/50; cr W1 delta lần3 +2 vs +1) — phương sai tự
  nhiên giữa các phiên browser, không đổi verdict. Hai lần chạy độc lập cùng
  boot, cùng kết luận.
- T56-260 lần #226: 3/5 PASS rồi GÃY do reboot #46 (driver pid 190374 chết
  17:52:58Z lúc đang chờ trong `phase_gate_release` của pha chromium 84l10 —
  xem F-260-T56-6: pha cr 84l10 chạy TRONG cửa DECODE + bước grep-tee về $SUM
  trong cửa; T8 chỉ ghi nhận, không phán — thuộc T56-260).

## §7. Stall 85m4 + 86n2 + 84l10-clean (chuỗi)

- **Stall 85m4 (P1-phaseA): KHÔNG tái diễn — đợt sạch thứ 6 liên tiếp (đề xuất).**
  Bằng chứng: P1 extraCount=0 ở cả 4 lần đo m4 trên #227 (wk + cr × T8 + T56);
  P5 extra duy nhất là 1 ended-at-duration ở wk (ct=30, hết clip), không phải
  stall. (Neo: parent-259 ghi "đợt sạch thứ 5 liên tiếp" ở 259; đợt 260 là đợt
  thứ 6. T56-260 đồng thuận.)
- **86n2 (kẹt P1): chuỗi clean 5 → 6 (đề xuất).** N2 PASS thật trên #227
  (T8: P6 90 s + 95 s + after-landing n=49/50; T56: P6 90 s + 95 s +
  after-landing n=48/50). Không có measurement failure nào trong các pha
  (T56-260 đồng thuận đề xuất 5 → 6).
- **84l10-clean: 10 → 11 (đề xuất).** wk 84l10 PASS + cr 84l10 PASS trên #227
  (T8 + T56), W1 3/3 cả hai engine cả hai lần chạy, 0 browser chết, 0 timeout.
  (T56-260 đồng thuận đề xuất 10 → 11.)

## §8. Tách scratch theo boot + kit comm sau #46

- Driver 5 pha 260 đã vá (build-kit-260t8.sh): sau mỗi lần flush scratch của
  một pha, copy JSON của pha đó sang `smoke/attempt1/` với tên có hậu tố
  boot — `*-boota4ea1cdc-*.json` (5 file #227, đã kiểm trên đĩa). Bằng chứng
  pha #226 của T8 (selfcheck + fixtures + 4 test suite) giữ trong smoke/ với
  tên boot86e54f40 — không bị ghi đè khi chạy lại trên #227.
- Kit 260 KHÔNG copy scratch/log/output của 259 (chỉ script/py/mjs) —
  build-kit whitelist như 259. Sau #46, kit được kiểm lại: cùng tập file
  script, 0 tham chiếu boot cũ trong script sống.
- Wart kit (ghi nhận, không ảnh hưởng verdict):
  1. `smoke/` còn 2 file extract của test-bootcheck-waiter trên #226
     (`bootcheck-webkit/chromium-extract.sh` với EXPECT_BOOT #226) — là bằng
     chứng của lần chạy #226, giữ nguyên, không phải sót re-baseline.
  2. Driver 5 pha có 3 dòng copy JSON boot-stamped trùng nhau ở mỗi vị trí
     flush (xem §2) — `cp` idempotent, không ảnh hưởng bằng chứng.
  3. O8 driver flush kèm chrome-userdata vào kit (25M) — T8 đã xóa bản kit
     sau flush (còn 1,2M); bản /tmp còn nguyên (tmpfs, wipe theo reboot).
  4. Test-waiter-glob + test-fail-loud lần 1 trên #226 SKIP nhiều khối vì marker
     DECODE hiện — đã chạy lại đầy đủ trên #227 (21/21 + 29/29, 0 SKIP).

## §9. F-251-T8-1 kiểm chứng lại (cả 2 boot) + fail-loud 29-vs-30 (F-260-T8-2)

- **Trên #226 (17:41–17:46Z, trước reboot #46):** test-bootcheck-waiter
  **16/16 PASS**; test-o8gate-glob **9/9 PASS** (driver dirs 31, G5b hai danh
  sách giống hệt, G6 poll-PASS chấp nhận, G7 CHUA DU loại, G8 prefix sai loại).
  test-waiter-glob lần 1: **20/21 PASS + 1 SKIP** (W8c, marker DECODE hiện lúc
  17:46:00Z); test-fail-loud lần 1: **8/29 PASS + 4 SKIP** (marker DECODE).
  Cả hai đều chạy lại đầy đủ trên #227 sau khi marker vắng (xem dưới).
- **Trên #227:** test-bootcheck-waiter **16/16 PASS** (19:20:59Z);
  test-o8gate-glob **9/9 PASS** (19:22:10Z); test-waiter-glob **21/21 PASS**
  (18:38–18:42Z, 0 SKIP — lần chạy đầy đủ); test-fail-loud **29/29 PASS**
  (lần chạy sạch lần 3, ~18:56Z, 0 SKIP — xem F-260-T8-2 dưới).
- **F-260-T8-2 (MỚI) — fail-loud T2 FAIL 2 lần đều là ARTIFACT, không phải lỗi kit:**
  - Lần 1 (18:42Z): **28/29 PASS + 1 FAIL** — T2 "Xvfb :199 vẫn chạy sau khi
    driver dừng": `pgrep -f 'Xvfb :199'` bắt Xvfb pid 24740 của **T56-260**
    (harness T56 chạy 18:37–18:50Z). Cùng cơ chế đã ghi ở 259 (T56-259 fail-loud
    29/30 vì Xvfb của T8-259).
  - Lần 2 (18:55Z): **28/29 PASS + 1 FAIL** — T2 bắt Xvfb pid 40261: đó là
    **chính shell exec của T8** — lệnh exec gọi test chứa literal `pgrep -af
    "Xvfb :199"` nên cmdline của shell chứa chuỗi mẫu; `pgrep -f` match cả
    tiến trình gọi test. T8 tái hiện cơ chế 2 lần (pgrep ngụy trang vẫn match
    shell của mình qua chuỗi echo; script file riêng vẫn match vì cmdline exec
    chứa literal) rồi chạy lại sạch.
  - Lần 3 (sạch, ~18:56Z): **29/29 PASS, 0 FAIL** — lệnh exec KHÔNG chứa
    literal "Xvfb :199" nên không tự match. Bài học đứng: KHÔNG bao giờ để
    literal `Xvfb :199` trong dòng lệnh exec gọi test-fail-loud (hoặc bất kỳ
    test nào dùng `pgrep -f`); test T2 không process-scoped và không tự loại
    tiến trình gọi — sửa test là việc của T8-261 nếu parent quyết.
  - Đối xứng: fail-loud của T56-260 là 29/30, 1 FAIL T2 bắt Xvfb pid 40701
    của **T8-260** (harness T8 chạy 18:56:25Z, test T56 chạy 18:53–18:58Z).
    Hai luồng bắt nhầm Xvfb của nhau — cùng một artifact.
  - Số case 29 (thay vì 30 như #226): khối T2 có 6 case thay vì 7 vì trước
    đó KHÔNG có live summary để khôi phục (3 case khôi phục → 1 case dọn
    file). Số case thay đổi theo môi trường boot (F-259-T8-2) — toàn PASS,
    không FAIL thật.
- Selfcheck #226 (17:39:59Z): boot trần — 6/6 lib CÓ (replay #226 đã xong),
  GST dir 269, libgst* 79, gst-inspect 1624, dpkg.log 1.519 dòng, apt cache 181,
  lists 37. File `smoke/selfcheck-postboot-260t8-boot86e54f40.txt` (928 B).
  (Đối chiếu: selfcheck #226 của T56-260 lúc 17:40:05Z: 929 B / 9bb8ba68 —
  cùng trạng thái, khác 1 B do timestamp.)

## §10. Fixtures / replay #227 + #226 (chỉ ghi số — FULL do T5/T2 phán)

- Fixtures #226: rebuild sau khi mở đợt (`rebuild-fixtures-260t8.sh`) exit 0
  (17:41Z), 6/6 md5 khớp kỳ vọng đợt 125 (hevc ba0c7c62…, i7 f05daed8…,
  h/m4/n2 fbaa3d1a…, g a1fb8549…). Log `smoke/fixtures-check-260t8-boot86e54f40.txt`.
- Fixtures #227: rebuild sau reboot #46 (`rebuild-fixtures-260t8.sh`) exit 0
  (17:57Z), 6/6 md5 khớp kỳ vọng đợt 125 (cùng 6 md5). Log
  `smoke/fixtures-check-260t8-boota4ea1cdc.txt` (1.608 B — xem F-260-T8-1 §3
  về thời điểm copy vào smoke/). (Fixtures /tmp bị wipe theo #46 nên phải
  rebuild — không mất bằng chứng vì md5 khớp cả hai lần.)
- Replay #227 (theo T5-260 §8/T56-260 §1 — T8 chỉ ghi lại, không phán):
  bracket **(boot+0m51s, boot+5m31s]** (dpkg 17:53:49Z `startup packages
  configure`, 2 dòng → 17:58:29Z `libc-bin` cuối, 1.519 dòng md5 499cae61);
  cache 181 → 181 (SỐNG qua #46); lists 37; gst 0 → 269; 0 apt/dpkg chạy từ
  ~17:58:29Z. **KHÔNG repair** (replay tự đủ, nhanh hơn hẳn #226: 5m31s vs
  14m23s). T5-261/T2-261 phán FULL FINAL khi #227 chết.
- Selfcheck #227 (2 snapshot — xem §9):
  - Giữa replay (17:56:44Z, boot+3m46s, chỉ ở /tmp vì MARKER-HOLD): 6/6 lib CÓ,
    plugin dir 269, libgst* 79, gst-inspect VANG (gstreamer1.0-tools chưa cài),
    dpkg.log 1.265 dòng, cache 181, lists 37, MemAvailable 1.219 MB,
    Balloon 4.195.284 kB. Đây là trạng thái GIỮA replay — KHÔNG phải snapshot
    lỗi (đối chiếu T56-260 poll0 FAIL boot+1m53s: GST system=32, apt thiếu
    7 package, apt đang cài aspell-en).
  - Sau replay (18:37:52Z, boot+44m54s, smoke/ 928 B / a769d9f5): 6/6 lib CÓ,
    gst-inspect 1624, plugin dir 269, libgst* 79, dpkg.log 1.519 dòng,
    cache 181, lists 37, MemAvailable 2.312 MB, Balloon 3.598.116 kB.
    (Đối chiếu T56-260 verify 18:27:05Z: 816 B / 90d3b899 — cùng trạng thái.)
- POSTBOOT #226 = PASS FINAL (T56-260 xác nhận — poll0 17:40:17Z 816 B /
  96640834 + watcher check-only byte-identical + selfcheck 929 B / 9bb8ba68 +
  cờ POSTBOOT_PASS-86e54f40 956 B / 7d6115fa; #226 chết 17:52:58Z →
  FINAL-eligible). POSTBOOT #227 = PASS (đề xuất T56-260), CHƯA FINAL —
  verify 18:27:05Z boot+34m07s 816 B / 90d3b899 + poll2 + watcher check-only
  byte-identical + cờ POSTBOOT_PASS-a4ea1cdc 919 B / 27f0cf57 ghi 18:36Z;
  #227 CÒN SỐNG lúc nộp → parent/T10 phán FINAL khi #227 chết.
  **O8-260 dùng cờ POSTBOOT_PASS-a4ea1cdc làm gate (poll 1 PASS 19:17:00Z).**
- ENOSPC #227 (theo T2-260 §4 — T8 không đo, không phán): lần đầu @15:55:26Z
  trên #226; headroom 5 @17:30:10Z → 0 @17:41:05Z; T2-261 phán FINAL khi #227
  chết. EDQUOT: 0 lần mới đợt 260 (journal từ boot #227: 0 lần "EDQUOT";
  T8 + T56-260 đồng thuận; KHÔNG gộp EDQUOT vào chuỗi ENOSPC).
- (m) #226 = 1 — ĐỀ XUẤT FINAL (T5-260/T2-260; triple 14264/14265/14266,
  legs 45,832/45,941/45,979 ms; T5 kiểm độc lập trên cửa sổ ĐẦY ĐỦ
  [15:52:22Z, 17:52:58Z), 0 sự kiện muộn); n (m) 116/136 → 117/137 (đề xuất).
  (m) #227 RAW = 1 (T5-260 — T2-261 phán FINAL khi #227 chết).
  (m) #225 = 0 FINAL (parent-259 đã phán).

## §11. Đề xuất đếm cho parent / T10 (§14.2-260)

- (a) **O8 FULL PASS chuỗi 9 → 10** (O8-260 FULL PASS trên #227 + bundle cuối
  kGV2iAMw ca7c2bf1, 3/3 lần chạy 21/21, xác minh độc lập từ JSON; giá trị đo
  trùng hệt 258/259 — deterministic; gate poll 1 PASS bằng POSTBOOT thật,
  không gate-fail).
- (b) **86n2 clean chuỗi 5 → 6** (N2 PASS thật trên #227, T8 + T56 đồng thuận).
- (c) **Stall 85m4: đợt sạch thứ 6 liên tiếp** (P1-phaseA không tái diễn).
- (d) **84l10-clean chuỗi 10 → 11** (wk + cr 84l10 đều PASS trên #227,
  T8 + T56, 0 measurement failure trong các pha).
- (e) **POSTBOOT #226 = PASS FINAL** (T56-260 xác nhận); **POSTBOOT #227 =
  PASS (đề xuất), CHƯA FINAL** (T56-260 — parent/T10 phán FINAL khi #227 chết).
- (f) **Replay #226 = FULL — đề xuất FINAL** (T5-260; chuỗi FULL 2 → 3);
  **Replay #227 → T5-261/T2-261 phán** (T8 chỉ ghi bracket + số §10).
- (g) **STALE 23 → 24** (T56-260: orphan mới duy nhất t56-round260 17:49:18Z
  port 5390 do reboot #46; log-method; parent quyết).
- (h) **(m) #226 = 1 FINAL (đề xuất)** (T5-260/T2-260); **(m) #227 RAW = 1**
  (T5-260 — T2-261 phán FINAL); **n (m) 116/136 → 117/137** (đề xuất).
- (i) **ENOSPC #226 → T2-261 phán FINAL** (T2-260 giữ QUAN SÁT);
  **EDQUOT: 0 lần mới đợt 260** (cả #226 và #227); KHÔNG gộp EDQUOT vào chuỗi ENOSPC.
- (j) **OUTAGE: T8 không quan sát gap mới trong các phép đo của mình; phán chính
  thức theo T7-260.**
- (k) **CA #92 CHƯA PHÁN** (run ec9fe94c mở đợt 260 còn chạy trên #227 —
  T7-261 phán khi run kết thúc); **F-218 theo T7-260** (T8 không phán).
- (l) **Reboot #45 (#224→#225, 14:27:44Z) ĐÃ XÁC MINH** (parent-259: REBOOT THẬT);
  **Reboot #46 (#226→#227, 17:52:58Z) ĐÃ XÁC MINH** (T8 + T5 + T56 xác minh
  trực tiếp — exec chết theo reboot, uptime 3 phút, btime đổi, /tmp wipe;
  T01-261 xác nhận 12/12). #226 sống 7.236 s (15:52:22Z → 17:52:58Z).
  Chuỗi reboot không lên kế hoạch 45 → 46.
- (m) **DECODE 113 → ? (T4-260/P3-260 phán — T8 không phán số).** T8 chỉ ghi:
  0 lần ghi repo-1 của T8 trong cửa (ngoại lệ F-260-T8-1 §3: 1 lần cp log vào
  kit trong cửa W1 — parent phán); marker S1 [17:45:27Z, 17:48:49Z],
  DAT 17:49:13Z, GO 18:24:48Z (P3-260); W1 ~18:25Z → vắng ~18:31–18:36Z (T4/T56).

## §12. Trạng thái nộp + nợ / mở

- T8-260 nộp đủ 3 cờ: LIMITS này + `.done` (0 B) + paths
  `phase9-round260-t8.txt` (xem §13).
- Các luồng 260 đã nộp lúc T8 đóng (theo docs/ lúc 19:22Z): P1, P3, T01, T1,
  T2, T4, T5, T56, T7 (đều có .done). Chưa nộp: P2, T9, T10 (closer).
  Kiểm lại 19:24Z: P2 + T9 VẪN chưa nộp (paths-loop có 10 file: 9 luồng + T8).
  T10 closer: T8 không kiểm trạng thái lúc đóng.
- Nợ cho 261 (từ LIMITS này): T56-261 verify POSTBOOT #227 FINAL (khi #227
  chết) + tiếp quản watcher kiếp 2 (pid 5398, END 20:35:51Z); T2-261 phán
  (m) #227 FINAL + ENOSPC #226/#227 + Replay #227; T5-261 phán Replay #227
  FULL + pin #227 + RAM-min 260 đầy đủ; T8-261 kiểm lại mẫu gate F-245-T8-1
  trên driver 6 pha (nếu còn dùng) + sửa test-fail-loud T2 cho process-scoped
  (F-260-T8-2) + sửa bước grep-tee sau node exit trong driver 5 pha
  (F-260-T56-6) nếu parent quyết; P1-261 xử lý bước lùi −3 frame (đã sửa
  ở 260 — T8 chỉ ghi nhận theo P1-260).
- Wart kit (ghi nhận, không ảnh hưởng verdict): xem §8 (4 mục) + F-260-T8-1
  (cp log trong cửa W1 — TỰ BÁO, parent phán) + F-260-T8-2 (fail-loud T2
  self-match — ĐÃ GIẢI THÍCH + chạy lại sạch 29/29).
- 0 lần ghi vào repo-1 ngoài LIMITS này + .done (gate-check 2/2 trước mỗi lần
  ghi; trong cửa DECODE/W1: 0 lần ghi repo-1, 0 vite/webkit load; ngoại lệ duy
  nhất F-260-T8-1 là ghi vào kit hidden_files, không phải repo-1). Không sửa
  aggregate/GAP/MEMORY.md (việc của parent/T10).

## §13. Kết luận + nộp cờ

- O8-260 **FULL PASS** trên boot #227 + bundle cuối kGV2iAMw ca7c2bf1
  (3/3 lần chạy 21/21, xác minh độc lập từ JSON; giá trị đo trùng hệt 258/259 —
  deterministic; gate poll 1 PASS bằng POSTBOOT thật, không gate-fail).
  Harness: **5/5 PASS trên #227** (T8; T56-260 đối chiếu KHỚP verdict mọi pha).
  86n2 chuỗi 5→6; stall 85m4 sạch đợt thứ 6; 84l10-clean 10→11.
  POSTBOOT #226 PASS FINAL (T56-260); #227 PASS đề xuất, CHƯA FINAL.
  Reboot #46 đã xác minh (T8 + T5 + T56 trực tiếp); fail-loud 29/29 sạch sau
  2 lần artifact (F-260-T8-2). EDQUOT 0 lần mới cả hai boot; disk
  52.909.486.080 B trống lúc 19:20:26Z.
- Nộp cờ: (1) `docs/PHASE9_ROUND260_T8_LIMITS.md` (file này);
  (2) `docs/PHASE9_ROUND260_T8_LIMITS.md.done` (0 B);
  (3) `~/workspace/repo-1-push/paths-loop/phase9-round260-t8.txt`
  (NUL-delimited, trailing NUL, chỉ file text).
- Evidence (kit `~/workspace/goals/capcut-clone-video-editor/hidden_files/round260-t8/`):
  `o8-260t8.log` (FULL PASS), `o8-lock.log`, `phase-gate-260t8.log`,
  `o8-webkit/`, `o8-chromium/` (chrome-userdata ĐÃ XÓA — xem §5),
  `smoke/` (log + JSON harness #227 boot-stamped + selfcheck 2 boot + fixtures
  2 boot + 4 test suite 2 boot + baseline #227), `build-kit-260t8.sh`
  (+ re-baseline #227 trong file + sửa comment stale #226 + backup .bak-boot226).

## §14. BỔ SUNG — Xác minh reboot #46 theo checklist parent (trực tiếp trên đĩa 19:24:14Z)

- Nhiệm vụ bổ sung của parent (giao 19:23:59Z, sau khi T8 đã nộp 3 cờ lúc
  19:23:37Z): xác minh #46 trực tiếp, ghi § bổ sung, nộp lại 3 cờ. T8 đã
  xác minh #46 từ 17:56:14Z (§2) và kiểm LẠI độc lập lúc 19:24:14Z theo đúng
  checklist parent — kết quả dưới đây KHỚP T5-260 §8 từng điểm:
  - btime = **1796752378** (= 17:52:58Z) — `/proc/stat`.
  - boot_id = **a4ea1cdc-f647-47fb-9516-efc94bb9c6fc** — `/proc/sys/kernel/random/boot_id`.
  - uptime -s = **2026-12-08 17:52:58**; uptime 1:31 lúc 19:24:14Z.
  - /proc/1 = **17:53:14.461336444Z** (PID 1 start, 16 s sau btime — khớp T5-260).
  - journal: `journalctl --list-boots` CHỈ CÓ idx 0 = a4ea1cdc, first entry
    17:53:14Z, last entry 19:23:30Z — **journal #226 ĐÃ MẤT (reset)**; 3 dòng
    đầu 17:53:14Z đều là "Journal started" / runtime journal 8.0M. KHỚP T5-260
    (journal CHỈ CÒN #227).
  - #226 sống **7.236 s** (1796752378 − 1796745142 = 2h00m36s).
  - /tmp wipe: /tmp/t8-260-run + fixtures + /tmp/dist260-verify của P1 đều mất
    theo #46 (chỉ còn file tạo sau boot) — T8 + P1 ghi nhận độc lập.
  - **Loại reboot: REBOOT THẬT** (không phải di-chuyển-phiên — đồng thuận
    T8 + T5-260 5/5 bằng chứng + T56-260 + T01-261 12/12; xem §2).
  - **Không có reboot #47** (vẫn #227 lúc 19:24:14Z).
- Re-baseline kit bằng `comm` (theo yêu cầu bổ sung): so tập tên script kit 260
  với kit 259 (đổi 259t8→260t8): **25/25 tên KHỚP** (comm không có dòng lệch);
  grep 0 tham chiếu boot cũ (86e54f40/1796745142/ba3acf6f/1796740064/259t8/
  round259) trong script sống (chỉ còn trong build-kit + .bak-boot226 +
  smoke/ extract bằng chứng #226). O8/harness nào chết dở/chạy lại:
  T8 KHÔNG có run nào chết dở do #46 (harness T8 chạy 18:56Z sau reboot;
  O8 chạy 19:17Z sau reboot); T56-260 harness #226 gãy 3/5 (driver pid 190374
  chết 17:52:58Z trong `phase_gate_release` pha chromium 84l10) rồi chạy lại
  đầy đủ 5/5 trên #227 (18:37–18:50Z) — xem §6.
- Chuỗi O8 neo **8 → 9 theo quyết (m)-259 — T8 KHÔNG phán lại**; đề xuất 260
  là 9 → 10 (xem §11(a)).

## §15. BỔ SUNG KHẨN — dist/ theo kiểm parent 19:15:31Z (đã xử lý, O8 ĐÃ ĐO ĐƯỢC)

- Parent kiểm trực tiếp 19:15:31Z: `~/workspace/repo-1/dist/` KHÔNG TỒN TẠI
  (No such file or directory), dù P1-260 báo "bundle cuối kGV2iAMw md5 ca7c2bf1,
  flip 19:11:32Z". T8 xác nhận lại 19:24:14Z: `~/workspace/repo-1/dist/` VẪN
  không tồn tại — **parent kiểm ĐÚNG**.
- Kết luận sau khi kiểm cả hai đường dẫn: **bundle O8 thực tế TỒN TẠI và O8 ĐÃ
  ĐO ĐƯỢC — không cần P1 rebuild lại, không cần liên hệ P1.** Đường dẫn dist
  thật là `~/workspace/repo-1/apps/web/dist/` (P1-260 flip → apps/web/dist/,
  §7 P1-260); `~/workspace/repo-1/dist/` là đường dẫn cũ, đã biến mất từ
  ~17:31Z đợt 259 (parent-259) và không quay lại — T8 đầu đợt đã kiểm nhầm
  đường này (xem §5 "ĐÍNH CHÍNH ĐƯỜNG DẪN").
- Bằng chứng bundle tại apps/web/dist/ (kiểm lần 6, 19:24:14Z — SAU khi O8
  DONE 19:19:50Z và SAU khi parent kiểm 19:15:31Z):
  `index-kGV2iAMw.js` md5 **ca7c2bf17554fec6459c0e052eff88ab** (KHỚP P1-260),
  1.812.403 B, mtime 19:11:32Z không đổi; css 0cd00207 (không đổi);
  index.html trỏ `index-kGV2iAMw.js`; MODE frame (stabilizePreview.ts:283).
  Cộng với 5 lần kiểm quanh cửa sổ O8 (§5: 19:16:13Z, 19:16:46Z, 19:16:58Z,
  19:19:00Z, 19:19:55Z — đều ca7c2bf1) → **tổng 6 lần kiểm md5, 0 lần lệch**.
- Vì vậy trường hợp "không rebuild kịp → nộp LIMITS ghi O8 CHƯA ĐO ĐƯỢC" KHÔNG
  xảy ra: O8-260 FULL PASS 21/21 ×3 đã đo xong trên bundle tồn tại đúng source
  đã flip. Parent/T10-261 không cần xử lý tiếp về dist/ đợt này; bài học đứng:
  T8-261 kiểm dist ở `apps/web/dist/` ngay từ đầu (không kiểm `repo-1/dist/`).
