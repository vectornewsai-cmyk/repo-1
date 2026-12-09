# PHASE9_ROUND256_T8_LIMITS.md — T8-256 (O8 / gate / harness)

> Đợt 256 T8 — O8 + gate + harness 5 pha trên boot #221 (sau REBOOT #40).
> Mở đợt 05:35:51Z 08/12/2026; hạn cứng 08:35:51Z. Boot: #219 → #220 → #221 (3 reboot trong đợt).
> Neo: parent-255 (agg `f4cdeb44`, ĐỢT SẠCH #36, (q) parent-255 = 45).
> Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round256-t8/`.

## §1. Kết quả chính (đọc trước)

| Hạng mục | Kết quả |
|---|---|
| O8 trên #220 (bundle run C, off) | **CHẠY XONG 07:38:13Z — NHƯNG BỊ THAY THẾ (SUPERSEDED).** Webkit 21/21 ×2 (xác minh độc lập từ JSON còn sống, bootId `c913aebb`); chromium JSON MẤT theo reboot #40 — không xác minh độc lập được. Bundle lúc chạy `2aea9a28` (off) đã bị P1 rebuild đè bằng bundle frame cuối. Xem §5. |
| O8 trên #221 (bundle cuối frame `5f134995`) | **CHỜ GATE — driver đang poll (pid 12664, từ 08:05:08Z).** Bundle đã xác minh `5f134995` trước khi mở driver. Gate cần POSTBOOT_PASS #221 — T56-256 đã nộp cờ (chỉ tới #220), **chưa có T56-256b**, chưa có poll #221. Xem §6. |
| Harness 5 pha trên #221 | **5/5 PASS, exit=0, 07:53:06–08:04:35Z.** webkit 84l10 / 85m4 / chromium 84l10 / 85m4 / 86n2-hb128 đều exit=0; 5 report JSON trong kit đều `ok=True` (xác minh độc lập). Xem §7. |
| Stall 85m4 P1-phaseA (đợt 254) | **KHÔNG tái diễn** (webkit 85m4: P1/P2/P3/P4×3/P5 đều PASS, 0 restart dư, seek kẹt dài nhất 0 mẫu). |
| Chromium 86n2 / kẹt 86n2-P1 | **PASS, P6 NOT-STUCK** (playhead=30, ct=30, paused=true, seeking=false, playing=false; after-landing n=48/50). Chuỗi clean 2 → 3 (đề xuất; tính lượt chromium 86n2 như tiền lệ 255). |
| 84l10-clean | **PASS cả 2 engine** (webkit + chromium 84l10 exit=0). Chuỗi 8 → 9 (đề xuất — xem §10). |
| F-251-T8-1 kiểm chứng lại | **TẤT CẢ PASS:** bootcheck-waiter 16/16, waiter-glob 21/21, fail-loud 29/29, o8gate-glob 9/9. Hai log 06:44Z mất theo reboot #40, đã chạy lại trên #221 (21/21 + 29/29). Xem §8. |
| Reboot | **#38** (#218→#219, ~04:42:43Z), **#39** (#219→#220, ~05:40:07Z), **#40** (#220→#221, ~07:40:26Z; #220 sống 7.219 s). Chỉ thị (q)-255 "sửa fixture boot → #218" lỗi thời 2 lần — kit sửa thẳng sang #221. Xem §2. |
| Disk quota | **EDQUOT thoáng qua 07:50:14–07:51:29Z** (tạo file mới dưới /home/hatch lỗi "Disk quota exceeded"; append vẫn được; tự hết 07:52:40Z). P1 cũng gặp (LIMITS P1 §7). Xem §9. |
| T4 (yên #121) | **Poller KHÔNG có lượt hợp lệ (exit 11, 07:30Z) — nhưng T4 ĐÃ NỘP LIMITS 07:53Z** (34.960 B, gồm quét DECODE/W1 chạy lại sau reboot #40; W1-1 có sự kiện, F-256-T4-1 mới). Waiter thấy t4=1 từ poll 23 (08:06:26Z). Xem §4. |
| Replay #221 | **Kẹt ở `apt-get update` ~20 phút** (07:41–~08:01Z), rồi mới cài — dpkg 2 → 1.679 dòng lúc 08:08:10Z (đã vượt ~1.519 của #220; gst-inspect 1.266). POSTBOOT #221 chưa có. Xem §6. |

**KHÔNG PUSH. Không release/tag. Không code giả.**

## §2. Reboot #38 / #39 / #40 + re-baseline kit sang #221

- **#38:** boot #218 chết ~04:42:43Z (sống 3.699 s; journal #218 MẤT). Đợt 256 mở trên #219 (btime 1796704963, boot_id `99a7080d-…`).
- **#39:** boot #219 chết ~05:40:07Z (sống 3.444 s; journal #219 MẤT). Boot #220 (btime 1796708407, boot_id `c913aebb-8dce-4d0b-bde0-46f61e0e716d`). Kit sửa thẳng sang #220 (fixture rebuild + selfcheck + waiter k1 trên #220).
- **#40:** boot #220 chết ~07:40:26Z (sống 7.219 s; journal #220 MẤT — T10-256b ghi nhận vào `hidden_files/round256-t10/cc256-status-open.md`). Boot #221 (btime 1796715626 = 07:40:26Z, boot_id `f881ee35-0a9c-43a0-89a6-27e500ad62c3`). /tmp bị wipe lần 2. Kit files ghi ~07:37–07:39Z mất theo page cache chưa sync (xem §5).
- **Re-baseline #220 → #221 (07:43:47Z):** sed `c913aebb-8dce-4d0b-bde0-46f61e0e716d` → `f881ee35-0a9c-43a0-89a6-27e500ad62c3`, `1796708407` → `1796715626`, `c913aebb` → `f881ee35` trên toàn bộ script kit (o8-driver, run-webkit-5pha, run-webkit, run-chromium, test-bootcheck-waiter, test-o8gate-glob, test-waiter-glob, test-fail-loud…); `bash -n` sạch toàn bộ. Chỉ còn sót #220 trong `smoke/bootcheck-webkit-extract.sh` + `smoke/bootcheck-chromium-extract.sh` — đó là đoạn trích đã trích từ lần chạy test trên #220 (bằng chứng lịch sử, KHÔNG phải code sống; sẽ bị ghi đè khi chạy lại test-bootcheck-waiter trên #221).
- **Fixture rebuild trên #221 (`rebuild-fixtures-256t8.sh`, 07:44Z): exit=0**, 6 md5 khớp kỳ vọng đợt 125: hevc `ba0c7c62…`, i7 `f05daed8…`, h/m4/n2 `fbaa3d1a…`, g `a1fb8549…`. Log `smoke/rebuild-fixtures-256t8-boot221.log` (1.608 B).
- **Selfcheck postboot #221 (07:44:16Z):** 6/6 lib **THIẾU** (libgstreamer/libEGL/libavif/libdw/libevdev/libevent-2.1.so.7), GST plugin dir **0**, libgst\* **0** — boot trần, replay chưa chạy. File `smoke/selfcheck-postboot-256t8-bootf881ee35.txt` (991 B). (Selfcheck này thỏa điều kiện "selfcheck cho boot này tồn tại" của fallback F-245 — nhưng fallback vẫn không mở được gate vì harness 5 pha có webkit 86n2=-1, xem §6.)
- **Waiter k1 → k2:** k1 (pid 14851, start 05:47:05Z, deadline epoch 1796718951 = 08:35:51Z, stdout thẳng sang `smoke/wait-gate-256t8-stdout.log`) chết theo reboot #40; poll cuối còn ghi được: poll 108 lúc 07:34:10Z (t4=0, postboot256=1). Các poll trong bộ nhớ sau 07:34:10Z mất theo reboot. **k2 (pid 3786) khởi lại 07:44:26Z, cùng deadline 1796718951**, stdout `smoke/wait-gate-256t8-stdout-k2.log`; poll 9 lúc 07:52:26Z (t4=0, postboot256=0). Log poll chung `smoke/wait-gate-256t8.log` (k1+k2 nối tiếp, 6.114 B lúc 07:52Z). Trong cửa DECODE, waiter chỉ buffer poll trong bộ nhớ và flush sau khi marker hết (log mtime 06:43:07Z, 57 poll) — không ghi trong DECODE.

## §3. Cửa DECODE / W1 — T8 không ghi gì vào repo-1 trong cửa

- S1 mở ~05:49:16Z (marker thấy lần đầu 05:49:36Z bởi test run). D1 marker đặt 05:52:38Z (P3 driver log). Marker gỡ 06:41:42Z (P3 driver trap). T4 poller ghi cửa 05:49:16Z–06:42:11Z, ~3.175 s.
- **T8-256 KHÔNG ghi file nào vào repo-1 trong cửa DECODE.** Các lần ghi kit trước S1: fixture log 05:46:38Z, selfcheck 05:46:43Z, waiter start 05:47:05Z. Waiter flush 06:43:07Z (sau D1 đóng). Test logs 06:44–06:48Z (sau D1 đóng). **Không nợ self-report F-256-T8-1 cho lần ghi repo-1.**
- P3 driver (pid 23026, `run-all256.sh`, start 05:52Z): long att1 OK 05:58:06Z; normal-a OK 06:15:54Z; normal-b OK 06:26:15Z; normal-c OK 06:33:22Z; normal-d đang chạy 06:40:43Z (JSON 06:40Z, 5.899.570 B). P3 nộp LIMITS + `.done` trước 07:34Z.
- Kiểm marker trước MỌI lần ghi repo-1 (gate-check PASS 2/2): lúc build kit 05:39Z, trước O8 #220 (07:34:58Z), trước O8 #221 (08:05:08Z), trước khi ghi LIMITS này. W1: không marker tới ~07:19–07:24Z (monitor: W1=3 lúc 07:19:24Z, W1=0 lúc 07:24:24Z).

## §4. T4-256 (yên #121) — không có lượt hợp lệ

- Poller (pid 3309, start 05:41:35Z, deadline 07:30:00Z) tưởng kẹt: log đứng ở poll #10 (05:48:30Z) ~52 phút, rồi bắt kịp (poll #81 06:42:11Z, #86 06:46:01Z, #89 06:48:18Z). gate0 thành T5 (POSTBOOT_PASS thật) khi file đó xuất hiện.
- Poller thoát 07:30Z, **exit 11: "HET HAN CHO GATE MO LAI 07:30Z … het ngan sach thoi gian, khong co luot hop le"** — KHÔNG có lượt yên hợp lệ (attempt1 20/20 lúc 07:19:03Z bị tuyên bố KHÔNG hợp lệ vì chạy trong cửa W1-1 07:17:21–07:21:07Z; retry không mở được gate tới hạn cắt 07:30Z — polls #128–#138 gate A không đủ: load5 2,03–2,52, blockers=1 vite preview :5193).
- **T4 ĐÃ NỘP LIMITS + `.done` lúc 07:53Z (34.960 B)** — nộp sau hạn nộp sớm (~07:35:51Z) vì quét DECODE/W1 phải chạy 2 lần (batch quét đầu bị reboot #40 giết ~07:39–07:40Z cùng phiên exec) + reboot #40. Nội dung nộp: W1-1 có sự kiện (F-256-T4-1 mới, xem §10), DECODE ghi nhận (S1 6 / G1 1 / D1 17 file ngoài P3), yên #121 đo trên #220 (không phải #219 như brief — reboot #39 trước khi T4 chạy poll test).
- Hệ quả cho T8: waiter k1 không gate-met (t4=0 suốt lúc k1 chạy); waiter k2 thấy t4=1 từ poll 23 (08:06:26Z). Gate O8 không phụ thuộc t4 (chỉ postboot) nên không ảnh hưởng O8 #221.

## §5. O8 trên #220 — CHẠY XONG, BỊ THAY THẾ (SUPERSEDED)

- Driver (pid 79250) start 07:34:58Z sau gate-check PASS 2/2 (không W1/DECODE). BOOT-CHECK-OK #220. **O8-GATE-PASS 07:35:14Z bằng file POSTBOOT_PASS thật của #220** (lần đầu dùng file thật kể từ 252, như 255), gst_so=269, inspect=0, dpkg=1519.
- Attempt1 WebKit exit 0 (07:35:14–07:36:14Z); attempt2 WebKit exit 0 (07:36:14–07:37:13Z); Chromium exit 0 (07:37:13–07:38:12Z); **O8 DONE 07:38:13Z, webkit1=0 webkit2=0 chromium=0.**
- Bundle lúc chạy O8 #220: `index-CmzBH1Ly.js` md5 `2aea9a28` (run C, MODE=off).
- **Xác minh độc lập (Python) từ JSON còn sống trong kit:**
  - `o8-webkit/o8w-clicktest-report-attempt1.json` (10.280 B): 21 results, **21 ok, 0 fail**, `run.bootId=c913aebb`, stamp `2026-12-08T07-34-59`, pid 79391.
  - `o8-webkit/o8w-clicktest-report-attempt2.json` (10.280 B): 21 results, **21 ok, 0 fail** (cùng cấu trúc; file timestamped `...07-36-33-c913aebb-pid81508.json` cũng còn).
  - `o8-webkit/o8w-clicktest-report.json` (10.280 B) cũng còn.
- **Chromium JSON MẤT:** `o8-chromium/o8-clicktest-report-chromium.json` (12.400 B) còn trong kit lúc monitor 07:38:13Z nhưng đã biến mất lúc 07:41:27Z (reboot #40). `o8-chromium/` chỉ còn media files, `o8-chrome.log` (13.053 B, chỉ lỗi dbus — không có dòng kết quả), `o8-bridge.log` (421 B, chỉ start/stop bridge), track json, vite log, `chrome-userdata/`. **Kết quả chromium O8 #220 KHÔNG xác minh độc lập được từ file còn sống** — chỉ còn ghi nhận driver exit 0 + O8 DONE 07:38:13Z (bản ghi trước reboot).
- **Bằng chứng khác mất theo reboot #40:** `o8-256t8.log`, `o8-lock.log`, `phase-gate-256t8.log` (bản O8 — flush cuối trong EXIT trap của driver không kịp ghi trước khi reboot đột ngột), toàn bộ `/tmp/t8-256-run/`. File `smoke/phase-gate-256t8.log` (193 B) còn lại là flush lúc 06:48Z (thời harness), không phải bản O8.
- **Vì sao SUPERSEDED:** P1 rebuild cuối (`build256-final.log` 07:38Z) chồng lên đuôi O8, đổi MODE sang frame và thay dist thành `5f134995` (run B). Theo brief ("nếu P1 rebuild giữa chừng thì chạy lại trên bundle mới"), O8 #220 không còn đại diện cho bundle cuối — **phải chạy lại trên bundle frame cuối, trên boot #221** (xem §6).
- Vite lock trong O8 #220: acquire/release bình thường (xem log còn lại trong kit).

## §6. O8 trên #221 — CHỜ GATE (driver đang poll) + replay #221

- **Bundle cuối đã chốt (P1-256, nộp LIMITS 07:54Z, 22.003 B):** P1 A/B 3 arm (25/25 pass mỗi run) kết luận **REVERT hot path về frame-2** (MODE=frame). Bundle cuối `index-CRvYlVlt.js` 1.811.983 B, md5 **`5f134995b367bd5c2fdd30239df4fc2e`** — byte-identical với build run B. tsc exit 0; unit 145/145 PASS; click-test 8/8 (MODE=time) + 8/8 (trạng thái cuối frame, attempt 5, 07:52:26Z; attempts 1–4 lỗi hạ tầng — reboot #40 + disk quota). P1 ghi rõ: "T8 chạy O8 trên bundle này và kiểm lại md5."
  - Run A `index-DADCQ5Ks.js` 1.812.256 B md5 `6d3aec53dc0e029341b848e8377afc7c` (MODE=time); run B `index-CRvYlVlt.js` md5 `5f134995…` (MODE=frame); run C `index-CmzBH1Ly.js` 1.811.803 B md5 `2aea9a2898ed21af36567662aede8cba` (MODE=off).
  - A/B KHÔNG tách được cơ chế stride (skip branch không bao giờ chạy trong cửa sổ FPS đo được — skippedDelta=0 cả A lẫn B; paints 7–16/s, quá thưa so với ngưỡng ~30/s). Hồi quy 255 KHÔNG được chứng minh là do time-stride, nhưng time-stride cũng KHÔNG được minh oan. Bằng chứng tốt nhất còn lại là đối chiếu 254↔255 (frame-2 hơn time-33 3,42 pooled).
- **Bundle xác minh trước O8 #221 (08:05:03Z):** dist chỉ còn `index-CRvYlVlt.js`, md5 `5f134995b367bd5c2fdd30239df4fc2e`, mtime 07:38Z (ổn định từ 07:38Z); `STABILIZE_ESTIMATE_MODE="frame"` (stabilizePreview.ts dòng 283); preview.tsx `b4c2c092`. P1 đã nộp LIMITS → không rebuild nữa.
- **O8 driver #221 (pid 12664) start 08:05:08Z:** gate-check PASS 2/2 (không W1/DECODE), BOOT-CHECK-OK #221, lock acquired 08:05:08Z, O8-GATE poll=1: **postboot=0 (none), gst_so=269, gst_deb=269, inspect=0, dpkg=1288.** Driver poll gate mỗi 60 s, tối đa 45 phút (tới ~08:50Z) rồi ABORT exit 4 nếu gate không mở.
- **Vì sao gate chưa mở:** (i) POSTBOOT_PASS cho #221 chưa tồn tại — T56-256 đã nộp cờ (chỉ tới #220: POSTBOOT #218 FINAL + #219 FINAL + #220 PASS đề xuất), **chưa có agent T56-256b** để poll #221; (ii) fallback (iii) (poll log có "KET LUAN: DU DIEU KIEN") cũng chưa có file nào cho `f881ee35`; (iii) fallback chuẩn F-245 (harness 6/6 + selfcheck) **KHÔNG thỏa** — harness 5 pha cho `webkit: 84l10=0 85m4=0 86n2=-1` (webkit 86n2 không chạy theo quyết parent), chuỗi grep của driver đòi `86n2=0`. T8 KHÔNG tự viết file gate (không ghi vào kit T56/T5, không bịa bằng chứng).
- **Replay #221 (os-intent, pid 807, start 07:41Z):** `apt-get update` (pid 829) chạy **~20 phút** (07:41–~08:01Z) rồi mới xong — bất thường (đợt #220: toàn bộ replay trong bracket boot+1m03s–boot+16m57s). Sau đó cài nhanh: dpkg.log 2 → 332 (08:01Z) → 837 (08:04Z) → 1.095 (08:04:50Z) → 1.288 (08:05:08Z) → 1.436 (08:05:29Z) → 1.609 (08:06:08Z) → **1.679 (08:08:10Z, ổn định; đã vượt ~1.519 của #220)**; gst-inspect từ 0 → **1.266** (08:07:09Z); libs hệ thống 0/5 → đủ (8 match lúc 08:08:52Z). Cache apt 175 .deb (còn từ trước). **Replay coi như cài xong lúc ~08:08Z — POSTBOOT #221 chỉ còn chờ T56-256b poll.** Ghi nhận cho T56-257: update ~20 phút là điểm cần xem (mạng? overlay/quota? — xem §9).
- **POSTBOOT #220 (T56, để đối chiếu):** poll0 FAIL 05:43:43Z (boot+3m36s, 1.146 B / `3d4f1b9d`, libs 0/5, GST không tồn tại, apt 0/13, replay đang chạy live) → replay xong boot+16m57s → poll1 PASS 06:37:57Z (boot+57m50s, 816 B / `4678dbeb`, byte-identical watcher check-only 06:41:53Z); cờ `POSTBOOT_PASS` 950 B, 06:38Z. #220 còn sống lúc T56 nộp cờ → CHƯA FINAL-eligible. Boot #219 = FAIL (bằng chứng đo trực tiếp: dpkg 2 dòng md5 `8ac4a0ee`, cache 0, lists 5, gst 0). STALE 21 GIỮ (T56 chốt 06:38:14Z: ACQ 1325 / REL 1304, 1304/1304 REL khớp, 0 unmatched, 21 orphan thật gồm t8-round254 01:40:41Z, 0 hold đang chạy).
- **KẾT LUẬN O8 #221 (khóa lúc 08:20Z): O8 #221 KHÔNG CHẠY.** Driver (pid 12664) poll gate 15 lần (08:05:08–08:19:12Z), postboot=0 suốt (dpkg ổn định 1.679, gst-inspect 1.266) — POSTBOOT #221 không xuất hiện vì **T56-256b chưa được spawn** (T56-256 đã nộp cờ, chỉ tới #220). Driver đã bị T8 giết lúc 08:19:39Z (lock đã nhả — vite lock TRỐNG, 0 ticket + 62 cooldown). O8 #221 cần parent spawn T56-256b (poll POSTBOOT #221 — replay đã xong, poll có thể PASS ngay) rồi spawn T8-256b chạy O8 trên bundle `5f134995` (frame) + nộp LIMITS bổ sung. O8 FULL PASS chuỗi GIỮ 7 (xem §10).

## §7. Harness 5 pha trên #221 — 5/5 PASS

- Driver `run-webkit-256t8-5pha.sh`, **07:53:06–08:04:35Z, exit=0.** ALL DONE: `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`. PHASE-GATE-TONG-KET: kiem=17 hold=0 mid-window=0.
- Chạy **trong lúc replay #221 đang chạy** (apt-get update kẹt ~20 phút + cài đặt) và P1 final clicktest đang chạy (vite :5550) — tải nền cao, ghi nhận là nhiễu; các pha webkit dùng debroot (269 plugin, cách ly với hệ thống), các pha chromium chạy được trên boot trần (xem dưới).
- | Pha | Thời gian | Kết quả | Ghi chú |
  |---|---|---|---|
  | webkit 84l10 | 07:53:09–07:54:30Z (lock 81 s) | **exit=0** | W2 PASS (playhead cuối=30, tới cuối=true, restart tự nhiên Δ=0, errors=0); E4 PASS (tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=3 → sau 3 s=3, ct cuối=4, ended=true, errors=0). |
  | webkit 85m4 | 07:54:45–07:56:56Z (lock ~131 s) | **exit=0, live_diags=0** | P1 PASS (không restart dư); P2 PASS (reset 651 ms); P3 PASS (0 restart); P4-lần1/2/3 PASS (delta=+1, hạ-cánh-về-target=true, ct 2.667/2.467/2.7, playing=true, errors=0); P5 PASS (không restart dư trong 40 s sau reset; seek kẹt dài nhất 0 mẫu). **Stall 85m4 P1-phaseA KHÔNG tái diễn.** |
  | chromium 84l10 | 07:57:11–07:58:11Z (lock 60 s) | **exit=0, live_diags=0** | Chạy được trên boot trần (libs hệ thống thiếu) — chromium bundle tự chứa đủ lib. |
  | chromium 85m4 | 07:58:26–08:00:27Z (lock ~122 s) | **exit=0, live_diags=0** | |
  | chromium 86n2-hb128 | 08:00:43–08:04:35Z (lock ~232 s) | **exit=0, live_diags=0** | P6-wait: playhead=30, ct=30, paused=true, seeking=false, playing=false (đợi tới 90 s); P6-after-landing: n=48/50, lastCt=30, lastPlayhead=30, seeking=false. **P6 NOT-STUCK → chromium 86n2 PASS.** |
- **Xác minh độc lập (Python) 5 report JSON trong kit — đều `ok=True`:**
  - `l10-scratch/l10-webkit-loop-w1-report.json` (webkit 84l10)
  - `m4-scratch/m4-webkit-w7-report.json` (webkit 85m4)
  - `l10-scratch-chromium/l10-webkit-loop-w1-report.json` (chromium 84l10)
  - `m4-scratch-chromium/m4-webkit-w7-report.json` (chromium 85m4)
  - `n2-hb128-scratch-chromium/n2-webkit-w7-report.json` (chromium 86n2)
  - Cấu trúc `{engines, finishedAt, ok, startedAt}`; boot được xác lập bằng BOOT-CHECK của driver + dòng ALL DONE + timestamp các pha (không có trường bootId trong JSON harness — khác với JSON O8).
- Webkit 86n2 **KHÔNG chạy** (theo brief + quyết parent 254: kẹt đã phá, không chạy lại). Jam 86n2-P1 cộng dồn GIỮ 46 (neo parent-255).
- Vite lock: 5 pha acquire/release bình thường (xem bảng trên); lock trống trước harness (0 ticket + 61 cooldown lúc 07:34:35Z).

## §8. F-251-T8-1 kiểm chứng lại — TẤT CẢ PASS

| Test | Kết quả | Ghi chú |
|---|---|---|
| test-bootcheck-waiter | **16/16 PASS**, 0 FAIL, 0 SKIP (05:47–05:48Z, boot #220) | Log `smoke/test-bootcheck-waiter-256t8.log` (1.755 B) còn sống qua reboot #40. M1a/M1b xác nhận đường marker sang smoke/ chạy. Script đã sửa: marker tạm M1 sang `$T8/smoke/marker-gate-m1-test-256t8`, **0 tham chiếu /tmp** (kế hoạch §9.5-254 stage waiter output qua /tmp bị BÁC — /tmp mất theo reboot). |
| test-waiter-glob | **21/21 PASS**, 0 FAIL, 0 SKIP | Lần 1 (05:47Z): 11 PASS / 7 SKIP (W4–W8c skip vì marker DECODE thật xuất hiện 05:49:36Z — marker-gate hoạt động đúng thiết kế). Chạy lại đủ sau D1 đóng (06:44–06:48Z): **21/21**. Log 06:44Z **MẤT theo reboot #40** (page cache chưa sync) → **chạy lại trên #221 (07:46–07:48Z): 21/21 PASS, boot test `f881ee35`, exit=0** (log mới trong smoke/). |
| test-fail-loud | **29/29 PASS**, 0 FAIL, 0 SKIP | Lần 1 (06:44–06:48Z): 29/29; T2 check-fresh restore byte-identical (md5 `2cba100c…`). Log 06:44Z **MẤT theo reboot #40** → chạy lại lần 1 trên #221 (07:50:14Z): redirect log lỗi EDQUOT (xem §9), script không chạy; **chạy lại lần 2 (07:52:55Z): 29/29 PASS, exit=0**, log `smoke/test-fail-loud-256t8.log` (2.296 B). |
| test-o8gate-glob | **9/9 PASS** (06:48:40–06:48:42Z, boot #220) | Log `smoke/test-o8gate-glob-256t8.log` (3.506 B) còn sống. G3/G4 được SKIP bởi guard mới (F-256-T8-2, thêm 06:44Z): file `round256-t56/POSTBOOT_PASS` thật đã tồn tại (T56 ghi 06:38Z) nên ghi file giả POSTBOOT_PASS trần sẽ ghi đè rồi xóa mất file thật của T56; cùng logic glob đã xác minh riêng trong `smoke/o8gate-iso/` (G3'/G4', đã dọn). G6/G7/G8 dùng prefix giả `aabbccdd`, an toàn. |

## §9. Disk quota thoáng qua (EDQUOT) 07:50:14–07:51:29Z + ghi chú hạ tầng

- **Hiện tượng:** ghi file mới dưới /home/hatch lỗi `Disk quota exceeded` từ 07:50:14Z (redirect log test-fail-loud) tới 07:51:29Z (3 probe ghi vào repo-1/docs, kit root, repo-1-push đều lỗi). **Append vào file đã có vẫn được** (07:52:17Z append vào `smoke/wait-gate-256t8.log` OK). Ghi vào /tmp OK, /dev/shm OK (800M tmpfs, 0 dùng), /var/tmp OK.
- **Từ 07:52:40Z, tạo file mới lại OK** ở cả 5 đường probe (/home/hatch, workspace, /root, /var, repo-1) + mkdir OK. Lỗi thoáng qua ~2 phút, nguyên nhân chưa xác định.
- **Chẩn đoán:** `df` cho /home/hatch 150G/48G trống (btrfs lowerdir) — gây hiểu lầm: /home/hatch là overlay mount (lowerdir=/sysroot, **upperdir=/run/hatch/overlay/upper** trên tmpfs /run 1.6G, nr_inodes=819200 — phía host, không đo trực tiếp được từ trong cell; `du` trên upperdir trong namespace này ra 0 vì namespace khác). Lỗi chỉ chặn **tạo file mới** (cần inode mới), không chặn append — phù hợp với cạn inode/quota của upperdir phía host, không phải hết dung lượng btrfs. Không có lệnh `btrfs`/`xfs_quota` trong cell để kiểm.
- **P1 cũng gặp:** LIMITS P1 §7 ghi attempts 1–4 của click-test cuối lỗi hạ tầng "reboot #40 + hết disk quota". Hai luồng độc lập cùng gặp EDQUOT trong cùng cửa sổ → lỗi ở tầng host/cell, không phải do T8.
- **Tác động lên T8:** chỉ 1 lần redirect log fail-loud lỗi (07:50:14Z) — đã chạy lại sạch 07:52:55Z (29/29). Không mất bằng chứng nào do EDQUOT (2 log mất là do reboot #40, đã chạy lại — xem §8). LIMITS này ghi được bình thường (tạo file OK từ 07:52:40Z).
- **Replay kẹt update ~20 phút (xem §6)** có thể liên quan (apt ghi lists vào /var/lib/apt/lists trên cùng overlay upperdir) — ghi nhận để T56-257/host xem, T8 không kết luận nguyên nhân.

## §10. Neo đếm + đề xuất cho parent/T10 (T8 chỉ đề xuất, parent phán)

Neo parent-255 (§14.2-255, agg 52.981 B / `f4cdeb44`, ĐỢT SẠCH #36, (q) parent-255 = 45): r255 = 14/39/39/35; 204–255 = 649/2.941/2.761/2.717; O8 FULL PASS chuỗi 7; 84l10-clean chuỗi 8; kẹt 86n2-P1 chuỗi clean 2 (cộng dồn GIỮ 46); DECODE 95; W1 chuỗi 0; STALE 21; Marker 145; n (m) 111/128; F-218 40; ENOSPC chuỗi 119; Replay FULL chuỗi 0; E-247 11; OUTAGE 22.

| Chỉ số | Đề xuất T8-256 | Căn cứ |
|---|---|---|
| O8 FULL PASS chuỗi | **GIỮ 7** (không tăng) | O8 #220 chạy xong nhưng trên bundle run C (off) rồi bị thay thế — không tính FULL PASS cho bundle cuối. O8 #221 (bundle frame cuối) chưa chạy (chờ gate, §6). Nếu O8 #221 chạy và FULL PASS thì chuỗi 7 → 8 (parent/T10 phán). |
| 84l10-clean chuỗi | **8 → 9** | Harness 5 pha trên #221: webkit 84l10 + chromium 84l10 đều exit=0, JSON `ok=True` (§7). |
| Kẹt 86n2-P1 chuỗi clean | **2 → 3** | Chromium 86n2-hb128 PASS, P6 NOT-STUCK (§7); tính lượt chromium 86n2 như tiền lệ 255. Cộng dồn jam GIỮ 46. |
| Stall 85m4 P1-phaseA | **KHÔNG tái diễn** (đợt 2 liên tiếp sạch) | Webkit 85m4 PASS, 0 restart dư (§7). |
| DECODE | **T10 tính** | T4-256 ghi nhận (không gán số F): S1 6 file ngoài P3 (birth; mtime 5); G1 1 file ngoài P3 (P1, mtime); D1 17 file ngoài P3 (union mtime/birth; T9 1 theo quét đương thời của P3). T8 0 file trong S1/D1/G1. |
| W1 | **F-256-T4-1 mới; chuỗi 0-vi-phạm GIỮ 0** (đề xuất) | T4-256: W1-1 (cửa 07:17:21–07:21:07Z): P1 11 file (mtime) + P1 2 file (birth, run-C) + P2 1 file (birth, LIMITS.md); repo-1 0; hậu quả 0 (attempt1 vẫn exit 0, 20/20). Parent phán mức độ F-256-T4-1; nếu parent phán 0 F thì chuỗi 0 → 1. |
| STALE | **GIỮ 21** (đề xuất) | T56 chốt 06:38:14Z (ACQ 1325 / REL 1304, 0 unmatched, 21 orphan thật). Reboot #40 + replay #221 có thể tạo orphan mới — T56-257 xác nhận. |
| ENOSPC chuỗi | **Không đổi do EDQUOT** (đề xuất) | EDQUOT thoáng qua 07:50–07:51Z (§9) là hiện tượng khác (overlay upperdir/quota), không phải ENOSPC inotify — ghi riêng, không gộp vào chuỗi ENOSPC 119. Parent/T10 phán. |
| Replay FULL chuỗi | **T56-257 phán** | Replay #221: update kẹt ~20 phút rồi cài xong (dpkg 1.657 dòng lúc 08:07:09Z, gst-inspect 1.266). FULL hay chưa — cần T56-256b/257 poll xác nhận. |
| Marker / n (m) / F-218 / (A) / OUTAGE | **T10 tính** | T8 không có dữ liệu CA/marker/outage mới. OUTAGE: không ghi nhận mới trong phần việc T8. |

## §11. Trạng thái đợt 256 lúc khóa LIMITS này (08:20Z)

- **Đã nộp `.done` (12/13 luồng):** P1 (07:49Z), P2 (07:24Z), P3 (07:07Z), P4 (07:59Z), T01 (05:44Z), T1 (05:40Z), T2 (06:59Z), **T4 (07:53Z — nộp sau khi poller thoát exit 11; LIMITS 34.960 B, gồm quét DECODE/W1 chạy lại sau reboot #40)**, T5 (06:46Z), T56 (06:44Z), T7 (06:45Z), T9 (06:47Z).
- **Chưa nộp:** chỉ T8 (luồng này).
- **T4 đã nộp — đính chính §1/§4:** poller T4 thoát 07:30Z exit 11 ("không có lượt hợp lệ" — attempt1 20/20 lúc 07:19:03Z bị tuyên bố KHÔNG hợp lệ vì chạy trong cửa W1-1; retry không mở được gate tới hạn cắt 07:30Z), nhưng T4 vẫn nộp LIMITS 07:53Z với kết quả quét DECODE/W1 (chạy lại sau reboot #40). Waiter k2 thấy t4=1 từ poll 23 (08:06:26Z). T4 nộp sau hạn nộp sớm (~07:35:51Z) — do quét chạy 2 lần + reboot #40.
- **P4 đã nộp (07:59Z, 24.098 B):** A/B không tách được cơ chế stride (P4 xác minh độc lập từ probe JSON); REVERT frame-2 (đồng ý P1); N2a lần 58 vẫn HOLD UNMET (55/56 ×3, AM 0,5339 > 0,35 — số y hệt 255); đối chiếu P1 75/75 slot KHỚP bit-for-bit; FPS không kết luận được; F-240-P4-1 VẪN GIỮ (3× BLOCKED rc=3).
- Reboot #40: #220 sống 7.219 s theo btime (05:40:07Z → 07:40:26Z); T4 ghi 7.208 s (chết ~07:40:15Z) — chênh ±11 s do ước tính thời điểm chết; lấy btime #221 (1796715626 = 07:40:26Z) làm mốc.

## §12. Kết luận + việc còn lại + hồ sơ nộp

- **Harness 5/5 PASS trên #221 + F-251-T8-1 kiểm chứng lại toàn PASS + bundle cuối frame `5f134995` đã xác minh.** Đó là phần việc T8 hoàn thành chắc chắn trong đợt này.
- **O8 #221 chưa chạy được** (driver poll gate 15 lần, 08:05:08–08:19:12Z, postboot=0 suốt; replay #221 đã cài xong nhưng chưa có T56-256b để poll + ghi POSTBOOT #221; driver đã giết 08:19:39Z, lock đã nhả). O8 #220 chạy xong nhưng bị thay thế (bundle off, chromium JSON mất). **Việc còn lại cho parent:** (a) spawn T56-256b để poll POSTBOOT #221 (replay đã xong — poll có thể PASS ngay); (b) khi POSTBOOT #221 có, spawn T8-256b chạy O8 trên bundle `5f134995` (frame) + nộp LIMITS bổ sung.
- **Cập nhật cuối §6:** đã khóa lúc 08:20Z (O8 #221 KHÔNG CHẠY — xem §6).
- **Hồ sơ T8-256 nộp (3 cờ):**
  1. `docs/PHASE9_ROUND256_T8_LIMITS.md` (file này)
  2. `docs/PHASE9_ROUND256_T8_LIMITS.md.done` (0 byte)
  3. `repo-1-push/paths-loop/phase9-round256-t8.txt` (NUL-delimited, 2 dòng — theo mẫu T8-255: chỉ LIMITS.md + .done; file kit ở lại trong hidden_files, không stage)
- **Bằng chứng chính trong kit (`hidden_files/round256-t8/`):**
  - `o8-webkit/o8w-clicktest-report-attempt1.json` + `...-attempt2.json` (10.280 B mỗi file, 21/21, bootId `c913aebb`) — O8 #220 webkit.
  - `l10-scratch/`, `m4-scratch/`, `l10-scratch-chromium/`, `m4-scratch-chromium/`, `n2-hb128-scratch-chromium/` — 5 report JSON harness #221, đều `ok=True`.
  - `smoke/test-bootcheck-waiter-256t8.log` (16/16), `smoke/test-waiter-glob-256t8.log` (21/21, chạy lại #221), `smoke/test-fail-loud-256t8.log` (29/29, chạy lại #221), `smoke/test-o8gate-glob-256t8.log` (9/9).
  - `smoke/rebuild-fixtures-256t8-boot221.log` (fixture rebuild #221 exit=0), `smoke/selfcheck-postboot-256t8-bootf881ee35.txt` (selfcheck #221), `smoke/wait-gate-256t8.log` (waiter k1+k2), `smoke/o8-256t8-boot221.log` (O8 driver #221 gate polls), `smoke/run-webkit-summary.txt` (harness 5 pha ALL DONE).
  - `smoke/rebuild-fixtures-256t8-boot220.log` + `smoke/selfcheck-postboot-256t8-bootc913aebb.txt` (bằng chứng #220 còn sống).
- **Mất theo reboot #40 (ghi nhận, không khôi phục được):** chromium JSON O8 #220; `o8-256t8.log`, `o8-lock.log`, `phase-gate-256t8.log` (bản O8); log test-waiter-glob + test-fail-loud bản 06:44Z (đã chạy lại trên #221); toàn bộ `/tmp/t8-256-run/`; poll waiter k1 sau 07:34:10Z (trong bộ nhớ).
- **KHÔNG PUSH. Không release/tag. Không code giả.**
