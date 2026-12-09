# PHASE9_ROUND225_T8_LIMITS.md — T8 đợt 225 (harness 6/6 + O8 + V5)

T8 đợt 225 — luồng HARNESS: harness 6/6 + O8 + V5 trên boot #170 (boot #169 chết giữa lúc mở đợt). Editing Core — Audio Mixer, đợt thứ 35 theo hướng mới.
Đợt 225 mở lượt cron 09:35 +07 01/12/2026 (run 238); reboot giữa lúc mở đợt 03:19:50Z (#169 → #170).
Hạn cờ ~05:00Z, hạn cứng 05:35:51Z 01/12/2026. T8 đóng cờ ~05:1xZ (sau hạn cờ, TRONG hạn cứng — như T8-224; xem §1).

## §1. Verdict — ĐẠT: harness 6/6 TRÊN MỘT BOOT (#170)

- **Harness 6/6: 6/6 — ĐẠT.** WebKit 84l10 ✓ + WebKit 85m4 ✓ + WebKit 86n2-hb128 ✓ + Chromium 3/3 ✓, toàn exit=0, live_diags=0 (xem §5). ALL DONE 05:02:18Z.
- **O8: 3/3 — ĐẠT.** WebKit attempt1 exit=0, S1 PASS 05:03:42Z, 21/21 + attempt2 exit=0, S1 PASS 05:04:43Z, 21/21 + Chromium đối chứng exit=0, 21/21; O8 DONE 05:06:27Z (xem §6).
- **V5: GIỮ LIVE 15/15** — replay-wallclock ĐẠT (V5 bắt 5/5 kẹt mù, 0 FP; hồi quy check-fresh 77/77 KHỚP; xem §4, §7).
- **E4: PASS — bằng chứng luật sync 13/13 → 14/14 (đề xuất).** W1-lần1 đồng bộ sau 0,1 s (<2 s); E4 PASS 04:47:13Z (xem §5, §7).
- **Các chuỗi (đề xuất, chờ T10/parent phán): harness 6/6 14 → 15; 84l10 17 → 18; 86n2-P1 42 → 43; B1 16 → 17; B2 (harness live) 17 → 18.** 0 trigger trên 6 pha (đánh giá post-phase bằng check-fresh — xem F-225-T8-1: watchdog live không chạy trong 5/6 pha do thiếu file setup; kết luận 0 trigger đứng trên log đầy đủ, không đứng trên poll live).
- **Kẹt mới: 0 → cộng dồn GIỮ 35. Kẹt #35 KHÔNG TÁI HIỆN lần thứ 9 liên tiếp** (WebKit 85m4 P3 PASS 04:48:48Z, 0 restart).
- **Chân harness của FULL PASS đợt 225: ĐẠT (6/6).** Nhưng FULL PASS đợt 225 vẫn KHÔNG ĐẠT: chân yên KHÔNG ĐẠT (T4: yên #92 0/1, xem §8) và chân P4 55/56 chỉ N2a (lần 29, xem §9).
- **Chuỗi một-boot NGUYÊN VẸN trên #170** (cả 6 pha + O8 đều trên #170; yên cũng trên #170 — khác đợt 224 chia boot).

## §2. Boot #169 → #170 (reboot giữa lúc mở đợt)

| Boot | btime | boot_id | Sống | Ghi chú |
|---|---|---|---|---|
| #169 | 1796087919 = 01:18:39Z 01/12 | 07f147c2-18bc-4860-928d-f5b082625dc4 | 01:18:39Z → 03:19:50Z = 7.271 s (2h01m11s) | Chết TRƯỚC khi đợt 225 mở (~03:21Z); POSTBOOT #169 KHÔNG BAO GIỜ TỚI; KHÔNG được xác nhận chính thức (T4-225, T9-225) |
| #170 | 1796095190 = 03:19:50Z 01/12 | 460e2ba4-6d7e-4370-bf6e-b16fb752265e | từ 03:19:50Z, còn sống lúc đóng | Boot lúc T8 spawn (~03:21Z); POSTBOOT CÓ cờ (T56-225, early-repair, poll1 PASS 03:51:51Z — xem §3) |

- T8 spawn ~03:21Z (lượt cron run 238); lúc spawn đã là boot #170 (reboot 03:19:50Z xảy ra 1–2 phút trước khi các luồng 225 spawn — xem F-225-T8-2).
- T8 KHÔNG chạy pha nào trên #169 (mọi phép đo đợt này đều trên #170).

## §3. Gate — timeline đầy đủ

Gate của T8 = T4 `.done` + POSTBOOT cho boot hiện tại.

| Thời điểm | Sự kiện |
|---|---|
| 03:21Z | T8 spawn; nguồn khớp hết brief (220 `82e10b4b`, 221 `4e2d74e6`, 222 `1f78e6ba`, 223 `33caa827`, 224 `b9a1833b`, GAP `31b740e3` — kiểm 03:25:26Z) |
| 03:25Z | Parent cập nhật: boot #170 hiện tại, gate cần POSTBOOT #170 |
| 03:27:22Z | Selfcheck #170: lib 6/6 THIẾU, GST 0.so, dpkg.log 2 dòng — boot lạnh chưa repair (xem §4) |
| 03:27–03:29Z | Tiền kiểm offline xong trên #170 (replay-1c, replay-f-fix, replay-wallclock, planb-b2-offline — xem §4) |
| 03:27Z | T8 ghi note cho T56-225 (`round225-t8-note-to-t56.md`): respawn watcher + postboot cho #170 (nợ F-224-T8-5) |
| 03:29:14Z | Watcher-225 của T56 chạy (pid 9747, boot #170, "CHUA PASS — dpkg 2 dong, gst_sys 0") |
| 03:30:58Z | Waiter-1 start (poll 60 s, deadline 04:55Z); poll 1: t4=0, postboot170=0 |
| 03:35:20Z | T56 EARLY-REPAIR TRIGGER (boot_age 930 s); apt-get update chạy (timeout 1500 s); GST symlink lại → debroot (269 file) |
| 03:51:51Z | **POSTBOOT #170 CÓ cờ** — T56-225, poll1 PASS độc lập exit 0, `POSTBOOT_PASS` mới ghi (md5 `9aa21d05`, dpkg 786 dòng, cache 109, lists 75); cờ cũ c71cef72 lưu `POSTBOOT_PASS-c71cef72`. Waiter poll 22 (03:52Z): postboot170=1 |
| 03:52–03:54Z | GAP đổi md5 `31b740e3` → `da0ecc2e` — T01-225 append §152 (xem §11: prefix 1.526.656 B byte-identical, chỉ thêm 21 dòng §152 — append hợp pháp, KHÔNG phải lật) |
| ~03:55Z | MEMORY.md bị viết lại (15.579 B / `e1d389f4`, 28 dòng — bản B-narrative; xem §11) — KHÔNG phải nguồn quyết, KHÔNG dùng, KHÔNG sửa |
| 04:02:37Z | T4 mở cửa yên, attempt1 bắt đầu (poll #40) |
| 04:16:16Z | T4 poller thoát (exit 11 — hết ngân sách 3/3, 0 lượt hợp lệ); T4 viết LIMITS 04:31Z (39.227 B, work-dir), lần đóng đầu ~04:29Z bị chặn đúng luật vì cờ DECODE xuất hiện lại sau kiểm 04:23Z |
| 04:31:02Z | Cờ DECODE-MEASURING (P3) chạm mtime lần cuối; gỡ trước 04:35:11Z |
| 04:36Z | **T4 đóng cờ** — `.done` 4.063 B + docs LIMITS 39.636 B / md5 `1ca9774b` (yên #92 0/1 — xem §8) |
| 04:36–04:44Z | DECODE vắng, W1 vắng; T8 kiểm gate lần cuối: T4 `.done` CÓ + POSTBOOT #170 CÓ → **GATE MET** |
| 04:45:16Z | Fixture /tmp rebuild xong (md5 khớp đợt 125 — xem §4); harness bắt đầu 04:45:31Z |

- **Lỗi waiter của T8 (F-225-T8-6):** waiter kiểm T4 `.done` bằng glob `round225-t4/*.done` — glob `*` KHÔNG khớp file dotfile `.done`, nên waiter báo t4=0 suốt tới poll 73+ dù `.done` đã có từ 04:36Z. T8 phát hiện khi kiểm trực tiếp lúc 04:44Z và xác minh gate bằng tay (`.done` + POSTBOOT + DECODE/W1 vắng). Waiter đã kill; log `smoke/wait-gate-225t8.log` giữ nguyên làm bằng chứng. Bài học: kiểm `.done` bằng `[ -f .../.done ]`, không dùng glob.
- **Ghi của waiter trong cửa W1 (F-225-T8-9 — T8 TỰ BÁO):** waiter ghi 1 dòng/phút vào `smoke/wait-gate-225t8.log` (thư mục làm việc riêng của T8) — 10 dòng rơi trong cửa W1a/W1b/W1c của T4 (poll 33–36, 38–40, 43–45; 04:03–04:15Z) + 10 dòng tương ứng vào `/tmp/wait-gate-225t8.nohup`. Không chạm repo-1, không can thiệp phép đo (T4 đã đóng 3 attempt trước khi T8 viết LIMITS; các dòng chỉ là poll log). Đề xuất KHÔNG tính theo tiền lệ (d)-224 / F-224-T56-3 (ghi nhẹ trong thư mục riêng, không can thiệp phép đo) — chờ T10/parent phán. T4/T9 scan W1 không liệt kê file này (xem §8, §9).

## §4. Tiền kiểm trên #170 (03:27–03:29Z) + fixture + selfcheck

- **replay-1c (C5.1): ĐẠT** — kích hoạt đúng elapsed≈125 s, 0 false-positive trên các log sạch. Log: `smoke/replay-1c-225t8.log`.
- **replay-f-fix (V2/V4): ĐẠT** — V2 10/10 + V4 5/5 = **15/15 kẹt, FP 0** trên log sạch. Log: `smoke/replay-f-fix-225t8.log`.
- **replay-wallclock (V5): ĐẠT** — "KET LUAN: V5 DAT — bat live o driver dot 198 (V2/V4 khong doi)"; hồi quy check-fresh **77/77 log KHỚP HỆT**. Log: `smoke/replay-wallclock-225t8.log`. (Xem F-225-T8-7: lần chạy đầu báo "V5 CHUA DAT" vì T8 quên copy `check-fresh-224t8.py` — file import thiếu; copy xong chạy lại → ĐẠT. Log lần đầu đã bị ghi đè bởi lần chạy đúng; sự việc ghi ở đây.)
- **planb-b2-offline (B2): 8/8 như thiết kế** (5 TRIGGER @125 s + 3 OK). Log: `smoke/planb-b2-offline-225t8.log`.
- **Selfcheck #170 (03:27:22Z, boot lạnh):** lib 6/6 đều THIẾU (libgstreamer, libEGL, libavif, libdw, libevdev, libevent-2.1.so.7); gst-inspect-1.0 VẮNG; plugin dir .so = 0; libgst\* = 0; libgstreamer-1.0.so.0 THIẾU; gst-plugin-scanner VẮNG; dpkg.log 2 dòng; apt cache 0; lists 5; Mem total 7.934 MB, used 4.741, free 182; balloon 3.130.988 kB. Log: `smoke/selfcheck-postboot-225t8-boot460e2ba4.txt`. (Lưu ý: script selfcheck ghi OUT vào `round224-t8/smoke/` theo đường dẫn cứng cũ — bản sao tee của T8 nằm tại `round225-t8/smoke/`; nội dung giống hệt.)
- **Chrome headless probe (03:31:04Z): KHỞI ĐỘNG ĐƯỢC.** `chromium-1254/chrome-linux64/chrome --headless --no-sandbox --disable-gpu --dump-dom about:blank` → exit 0, ra `<html><head></head><body></body></html>`. Lỗi dbus/SODA trên stderr là nhiễu thường gặp, không phải lỗi lib. (Như F-224-T8-4: launch cơ bản không suy ra harness chạy được.)
- **Fixture /tmp rebuild sau gate (04:45:16Z):** hevc-a `ba0c7c62`, i7-clip-10s `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549` — khớp hết kỳ vọng đợt 125; m4/n2 = copy byte-identical h-30s. Blend media bền qua reboot: ocean-a50 `f1e277f0`, slov-a085 `f4c35a6a`. Log: rebuild chạy trực tiếp (không file log riêng — md5 liệt kê ở đây).
- Cây lúc đo (khớp đợt 223/224, không đổi suốt đợt): `apps/web/src/preview.tsx` 4ee77197; `apps/web/src/media.ts` ac89aeb2; `apps/web/vite.config.ts` ee80d093; `apps/web/src/lib/psolaWorkletSource.ts` c31e0b52; clicktest 84l10-loop-w1 16e5e957, 85m4-hb128 3fb2548b, 85m4-std 580af38f, 86n2-w7 628088bd, 86n2-hb128 de925614, 87o8-webkit 4994b4fc, 87o8-headed c8acd72e.
- Trình duyệt: webkit-2388 + chromium-1254 đã cài; MiniBrowser tại `~/.cache/webkitgtk-6.0`. ffmpeg 8.1.2, node v24.22.1. Media O8 có sẵn (`round87-o8/headed/`).

## §5. Harness 6/6 — toàn exit=0, KHÔNG FAIL (04:45:31–05:02:18Z, boot #170)

`run-webkit-225t8.sh` — ALL DONE 05:02:18Z, ec webkit: 84l10=0 85m4=0 86n2=0; chromium: 84l10=0 85m4=0 86n2=0. Log: `smoke/run-webkit-summary.txt` + `smoke/run-webkit-*.log` + `smoke/run-chromium-*.log`.

| Pha | Bắt đầu → kết thúc | exit | Kết quả |
|---|---|---|---|
| WebKit 84l10 | 04:45:34 → 04:47:15Z | 0 | KHÔNG FAIL — W1-lần1/2/3 PASS, W2 PASS, E4 PASS |
| WebKit 85m4 | 04:47:31 → 04:49:52Z | 0 | KHÔNG FAIL — P1/P2/P3/P4×3/P5 PASS |
| WebKit 86n2-hb128 | 04:50:07 → 04:54:20Z | 0 | KHÔNG FAIL — P1 PASS 04:50:48Z, P3/P4×3/P5 PASS, P6 KHÔNG-KẸT |
| Chromium 84l10 | 04:54:35 → 04:55:45Z | 0 | KHÔNG FAIL — W1×3 PASS, W2 PASS, E4 PASS (xem lưu ý) |
| Chromium 85m4 | 04:56:01 → 04:58:11Z | 0 | KHÔNG FAIL — P1/P2/P3/P4×3/P5 PASS |
| Chromium 86n2-hb128 | 04:58:27 → 05:02:18Z | 0 | KHÔNG FAIL — P3/P4×3/P5 PASS, P6 KHÔNG-KẸT |

- **WebKit 84l10 (04:45:34–04:47:15Z):** W1-lần1 PASS (đồng bộ sau **0,1 s**, restartEndedVideo 0→1); W1-lần2 PASS (đồng bộ sau 2,7 s; có ghi chú driver "không chờ được đồng bộ trước lần 2 (timeout 10000 ms — last=null)" rồi đồng bộ lại được — không phải fail); W1-lần3 PASS (đồng bộ sau 0,7 s); W2 PASS (playhead cuối=30, tới cuối=true, restart tự nhiên Δ=0); **E4 PASS 04:47:13Z** (tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=3 → sau 3 s=3, ct cuối=4, ended=true, errors=0). KẾT QUẢ: KHÔNG FAIL. Log: `smoke/run-webkit-84l10.log` (3.153 B); report `l10-scratch/l10-webkit-loop-w1-report.json`.
- **WebKit 85m4 (04:47:31–04:49:52Z):** P1 PASS 04:48:08Z (không restart dư); P2 PASS 04:48:25Z (reset xong 784 ms); P3 PASS 04:48:48Z (0 restart — phát thường ổn định); P4-lần1/2/3 PASS (đồng bộ 1,4 s / 1,8 s / 3,4 s; delta=+1, hạ-cánh-về-target=true); P5 PASS 04:49:47Z (không restart dư trong 40 s sau reset; seek kẹt dài nhất 0 mẫu). **Kẹt #35 KHÔNG TÁI HIỆN lần thứ 9 liên tiếp.** KẾT QUẢ: KHÔNG FAIL. Report `m4-scratch/m4-webkit-w7-report.json`.
- **WebKit 86n2-hb128 (04:50:07–04:54:20Z):** **P1 PASS 04:50:48Z** (không restart dư — extraEvents=[]); P3 PASS 04:51:30Z; P4-lần1/2/3 PASS (đồng bộ 1,9 s / 3,2 s / 3,9 s; delta=+1); P5 PASS 04:52:30Z (seek kẹt dài nhất 1 mẫu ~0,2 s); P6 KHÔNG-KẸT 04:54:14Z (element phát thường suốt 90 s chờ — 0 restart; P6-wait 90 s + P6-after-landing 10 s). KẾT QUẢ: KHÔNG FAIL. Report `n2-hb128-scratch/n2-webkit-w7-report.json`.
- **Chromium 84l10 (04:54:35–04:55:45Z):** W1-lần1 PASS (restartEndedVideo 0→2 — **delta=+2, gồm bắn lặp do ghi đè ended còn bật — artifact test theo ghi chú của chính driver, xem F-225-T8-4**); W1-lần2 PASS (delta=+1); W1-lần3 PASS (delta=+2, cùng artifact); W2 PASS (playhead cuối=30, restart tự nhiên Δ=0); **E4 PASS 04:55:36Z** (tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=6 → sau 3 s=6, ct cuối=3,921, **ended=false** — khác WebKit (ended=true, ct=4); xem F-225-T8-5). KẾT QUẢ: KHÔNG FAIL. Report `l10-scratch-chromium/l10-webkit-loop-w1-report.json`.
- **Chromium 85m4 (04:56:01–04:58:11Z):** P1 PASS 04:56:34Z; P2 PASS 04:56:51Z (reset xong 510 ms); P3 PASS 04:57:12Z; P4-lần1/2/3 PASS (đồng bộ 1,0 s / 1,0 s / 0,5 s; delta=+1); P5 PASS 04:58:03Z (seek kẹt dài nhất 0 mẫu). KẾT QUẢ: KHÔNG FAIL. Report `m4-scratch-chromium/m4-webkit-w7-report.json`.
- **Chromium 86n2-hb128 (04:58:27–05:02:18Z):** P3 PASS 04:59:40Z; P4-lần1/2/3 PASS (đồng bộ 0,5 s / 1,0 s / 1,0 s; delta=+1); P5 PASS 05:00:30Z (seek kẹt dài nhất 0 mẫu); P6 KHÔNG-KẸT (P6-wait 90 s 05:00:35–05:02:00Z + P6-after-landing 10 s). KẾT QUẢ: KHÔNG FAIL. Report `n2-hb128-scratch-chromium/n2-webkit-w7-report.json`.
- RAM sampler nền của harness (pgid 58617, 36 mẫu 04:45:31–05:02:02Z): avail min **899 MB** (05:02:02Z, balloon 4.899.112 kB); avail đầu 1.290 MB. Log: `smoke/ram-225t8-webkit.log`. (Số kỷ lục RAM lấy theo sampler CHÍNH của T9 — xem §9: 837.464 kB, kỷ lục 196.692 kB GIỮ.)
- 0 dòng WATCHDOG-137 trong cả 6 pha; 0 timeout (exit 124); 0 `Target crashed`; 0 `HARNESS LỖI`. Vite lock v2 `t8-round225` lấy/nhả đúng từng pha (port 5390/5490 + chromium); cooldown 15 s giữa các lần lấy (theo luật lock).
- **LƯU Ý live watchdog (F-225-T8-1):** `live_diags=0` cả 6 pha — nhưng check-fresh live (V2/V4/V5) KHÔNG chạy trong 5/6 pha đầu vì T8 quên copy `check-fresh-224t8.py` → `check-fresh-225t8.py` (script fallback im lặng thành "OK maxspan=?" qua `2>/dev/null || echo`). T8 phát hiện lúc 05:01Z, copy file ngay (05:02:11Z — pha chromium 86n2 cuối được hưởng watchdog thật ở các poll cuối). Kết luận 0 trigger B1/B2 đứng trên **đánh giá post-phase bằng check-fresh trên log đầy đủ sau từng pha** (xem §7), không đứng trên poll live. Phase verdicts (exit=0, KHÔNG FAIL, P* PASS) không phụ thuộc check-fresh — không bị ảnh hưởng.

## §6. O8 — 3/3 ĐẠT (05:03:23–05:06:27Z, boot #170)

`o8-driver-225t8.sh` — O8 DONE 05:06:27Z webkit1=0 webkit2=0 chromium=0. Log: `smoke/o8-225t8.log`.

- **Gate O8:** O8-GATE-PASS poll=1 lúc 05:03:23Z (POSTBOOT #170 đường goals `round225-t56/POSTBOOT_PASS`, GST 269 .so thật, gst-inspect 0 — VẮNG (như F-222-T8-3; chỉ ghi log, không chặn), dpkg 786). Lock vite `t8-round225` port 5560 lấy 05:03:23Z.
- **WebKit attempt1:** exit=0 05:04:30Z; **S1 PASS 05:03:42Z** (tắt auto-proxy trước khi import — checked=true → false, Playwright mouse click lần 2); **21/21 pass, 0 fail, 0 note**. JSON `o8w-clicktest-report-attempt1.json` (10.356 B).
- **WebKit attempt2:** exit=0 05:05:32Z; **S1 PASS 05:04:43Z**; **21/21 pass, 0 fail, 0 note**. JSON `o8w-clicktest-report-attempt2.json` (10.356 B).
- **Chromium đối chứng:** exit=0 05:06:27Z; **21/21 pass, 0 fail, 0 note**. JSON `o8-clicktest-report-chromium.json` (12.476 B).
- **0 dòng `FAIL: S1`, 0 `Target crashed`, 0 `HARNESS LỖI`.** Chân O8 của FULL PASS: ĐẠT (3/3).

## §7. B1/B2 live + V5 + E4 — chuỗi (đề xuất)

| Chuỗi | Trước (đợt 224, bản parent) | Sau đợt 225 | Ghi chú |
|---|---|---|---|
| Harness 6/6 | 14 | **15 (đề xuất)** | 6/6 trên một boot #170, toàn exit=0 |
| 84l10 | 17 | **18 (đề xuất)** | WebKit PASS (E4 PASS) |
| 86n2-P1 | 42 | **43 (đề xuất)** | P1 PASS WebKit 04:50:48Z |
| B1 (harness live) | 16 | **17 (đề xuất)** | 0 trigger trên 6 pha (post-phase eval — xem dưới) |
| B2 (harness live) | 17 | **18 (đề xuất)** | 0 trigger trên 6 pha (post-phase eval — xem dưới) |
| O8 | 0/3 (không chạy, đợt 224) | **3/3** | Chân O8 ĐẠT |
| V5 | LIVE 15/15 | **LIVE 15/15 (GIỮ)** | replay-wallclock ĐẠT; hồi quy 77/77 |
| E4 (bằng chứng luật sync) | 13/13 | **14/14 (đề xuất)** | W1-lần1 sync 0,1 s <2 s (xem dưới) |
| Kẹt mới (cộng dồn) | 35 | **35 (GIỮ)** | 0 kẹt mới; #35 không tái hiện lần 9 |

- **B1/B2 live — 0 trigger trên 6 pha (đánh giá post-phase):** chạy `check-fresh-225t8.py <log> --now <phase-end> --until <last_ts thật>` trên log từng pha sau khi harness xong (phương pháp §C3 đợt 223):
  - webkit 84l10: OK maxspan=0s wd=0 maxgap=18s (last_ts 04:47:15.431Z, 21 ts)
  - webkit 85m4: OK maxspan=5s wd=0 maxgap=10s (last_ts 04:49:48.359Z, 35 ts)
  - webkit 86n2-hb128: OK maxspan=85s wd=0 maxgap=12s (last_ts 04:54:15.833Z, 56 ts — maxspan 85 s là cửa P5→P6 chờ 90 s cố định, dưới ngưỡng 120 s; cùng mẫu đợt 223 maxgap 97 s)
  - chromium 84l10: OK maxspan=0s wd=0 maxgap=10s (last_ts 04:55:37.229Z, 18 ts)
  - chromium 85m4: OK maxspan=10s wd=0 maxgap=9s (last_ts 04:58:03.669Z, 35 ts)
  - chromium 86n2-hb128: OK maxspan=85s wd=0 maxgap=9s (last_ts 05:02:15.260Z, 56 ts)
  - **wd=0 cả 6 pha → 0 trigger B1/B2.** Caveat: đây là đánh giá post-phase (F-225-T8-1) — T10/parent phán việc +1 chuỗi có đứng trên đánh giá này không. (Phân biệt: B2 #36 = 294 spike hệ thống của T9 là chỉ số KHÁC — tải load1 toàn VM, xem §9.)
- **V5 GIỮ LIVE:** replay-wallclock ĐẠT (V5 bắt 5/5 kẹt mù, 0 FP trên log sạch; hồi quy check-fresh-225t8.py vs 197t8.py 77/77 KHỚP). V5 bắt live ở driver đợt 198 — không đổi. Lần chạy wallclock đầu báo "V5 CHUA DAT" là artifact thiếu file của T8 (F-225-T8-7), đã chạy lại đúng → ĐẠT.
- **E4 — bằng chứng luật sync 14/14 (đề xuất):** WebKit 84l10 E4 PASS 04:47:13Z, W1-lần1 đồng bộ sau **0,1 s** (<2 s) — điểm PASS thứ 12 liên tiếp với sync nhanh, khớp luật "sync lần1 chậm >6 s → E4 FAIL; sync nhanh <2 s → E4 PASS". Bảng đối chiếu 13 điểm cũ (đợt 201–223) + điểm mới này = 14/14. Kết luận đứng từ đợt 223: E4 FAIL là FLAKE do cold-start / đồng bộ lần đầu chậm, KHÔNG phải lỗi code thật — đợt này không có E4 FAIL để bác bỏ.
- **Chromium E4 (quan sát, KHÔNG tính vào 14/14):** E4 PASS 04:55:36Z nhưng **ended=false, ct cuối=3,921** (WebKit: ended=true, ct=4). Dấu hiệu này giống ca E4 FAIL flake đợt 201 (ct 3,967, ended=false) — nhưng driver Chromium vẫn verdict PASS (restartEndedVideo tại cuối 6→6 không đổi). T8 KHÔNG dùng điểm Chromium làm bằng chứng luật (luật xây trên WebKit 84l10); T10/parent xem có cần điều tra thêm không (F-225-T8-5).

## §8. T4-225 đã đóng (yên #92) — trích từ T4 `.done` + LIMITS (T4 đóng 04:36Z)

- **Verdict T4: KHÔNG ĐẠT — yên #92 0/1 lượt hợp lệ** (hết ngân sách 3/3). Att1 (#170): 20/20 exit 0, median 70,0 ms, LOP B ĐẠT 5/5 (KHÔNG hợp lệ vì median >60 — lượt SẠCH TẢI đầy đủ đầu tiên có median >60, F-225-T4-4). Att2: 20/20 exit 0, median 69,0 ms, LOP B VI PHẠM (B2: load1 max 4,71). Att3: 20/20 exit 0, median 65,0 ms, LOP B ĐẠT 5/5 (KHÔNG hợp lệ vì median >60 — lượt sạch tải thứ hai). Cả 3 attempt đều trên #170, không reboot giữa lúc polling.
- Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 9 (#84 → #92); lần hợp lệ gần nhất #83 (đợt 215). P3' GIỮ 60 lượt; chuỗi median GIỮ n=55, mean 47,8818; labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 att2 1 EVENT MỚI (max +17f — lớn nhất từng ghi, F-225-T4-6), att1/att3 0 event.
- **Chân yên của FULL PASS đợt 225: KHÔNG ĐẠT (0/1).**
- W1: 2 nhóm sự kiện chờ parent/T10 phán — F-225-T4-1 (P1/T5/T2 ghi 4 file trong W1a; đề xuất KHÔNG tính theo tiền lệ (d)-224) + F-225-T4-14 (check-only của chính poller T4 trong cửa DECODE). Cộng F-225-T8-9 của T8 (waiter ghi 10 dòng log trong W1a/b/c — tự báo ở §3).
- T4 LIMITS 39.636 B / md5 `1ca9774b` (docs, viết 04:36Z khi cờ DECODE vắng; lần đóng đầu ~04:29Z bị chặn đúng luật vì cờ DECODE xuất hiện lại sau kiểm 04:23Z, gỡ trước 04:35:11Z). T4 kiểm nguồn lúc đóng: khớp hết bản parent (224 `b9a1833b`, 223 `33caa827`, 222 `1f78e6ba`, 221 `4e2d74e6`, 220 `82e10b4b`, GAP `da0ecc2e` §152).

## §9. Đối chiếu T9 / P4 / T7 (trích LIMITS đã đóng — không phải nguồn quyết của T8)

- **T9-225 (LIMITS docs, chưa có `.done` lúc T8 đóng):** E-247 VẪN MỞ — KHÔNG GHIM trên #170 (0 CEIL trong 79 + 79 mẫu, bal max 80,1% CEIL @04:45:00Z; đã xả về 71,2% CEIL lúc mẫu cuối 04:49:00Z); pin-cuối #169 KHÔNG XÁC ĐỊNH ĐƯỢC (fail-closed — phán chính thức; mù đuôi 87 phút 16 s, mẫu cuối 01:52:16Z bal 89,2% CEIL đang leo); chuỗi không-pin GIỮ 0. **RAM min chính 837.464 kB — kỷ lục 196.692 kB (đợt 220) GIỮ**; RAM<512k: 0/0 (đợt thứ 2 liên tiếp). **B2 #36 = 294 spike** (toàn bộ trên #170 — TĂNG so với #35 = 236; 17 spike trong cửa W1: 3 W1a + 14 W1b + 0 W1c). **Live-check #44 KHÔNG ĐẠT** (avail max toàn đợt 5.866.720 kB = 93,2% GUARD — sát nhất từ trước tới nay — nhưng 0 mẫu ≥ GUARD; live consec=0 cả 79 mẫu; 0 FIRE). ENOSPC #170 số cuối biết 76 @04:49:01Z (prefreeze); #169/#168 FINAL = UNDETERMINED (T2-225). **Birefnet GIỮ lần 74** (0 thành công). Daemon T9-225 khởi động muộn 03:30:55Z (~55 phút sau khi đợt mở — do sóng lật nguồn + khôi phục của parent).
- **P4-225 (LIMITS docs):** harness 55/56 ×3 (chỉ N2a CHƯA ĐẠT, lần thứ 29, bit-identical với 206–224); N11b n=21; sampler v2 ON lần 2; F-225-P4-4 chờ phán vi phạm DECODE (chuỗi DECODE riêng GIỮ 4 nếu không tính, 4 → 5 nếu tính).
- **T7-225 (`.done` 03:43Z):** **CA #55 TÍNH** (run 237 TIMEOUT, cf-cuối 312 s ≥ 60); họ CA 48 → 49 = 26S/15T/8F; chuỗi SUCCEEDED GIỮ 0. OUTAGE: KHÔNG mới, KHÔNG giả dưới cả hai ngưỡng (phương pháp chuẩn); max gap 1.579,987 s — dưới 1.580 s chỉ 0,013 s (chặt nhất từ trước tới nay); CẢNH BÁO: first-to-first 1.580,114 s vượt 1.580 s. Slot-lành đề xuất 5 → 6 (HB 6/6, DR 3/3, FP 4/4). (m) #169 THÔ 44.203/44.339/44.605 (cho T2-226); #170 THÔ snapshot 50.346/50.417/50.453 (cho T7-226). Appendix 73 PASS / 0 FAIL. W1: 0 lần ghi trong W1.

## §10. F-numbers (T8 đợt 225)

- **F-225-T8-1 — Watchdog live check-fresh không chạy trong 5/6 pha harness (MỚI — lỗi setup của T8).** T8 quên copy `check-fresh-224t8.py` → `check-fresh-225t8.py`; `run-webkit-225t8.sh` gọi file thiếu, fallback im lặng "OK maxspan=?" (`2>/dev/null || echo`) nên `live_diags=0` là vacuous trong 5 pha đầu. Phát hiện 05:01Z, copy ngay 05:02:11Z (pha chromium 86n2 cuối được hưởng watchdog thật ở các poll cuối). Phase verdicts không bị ảnh hưởng (exit=0, KHÔNG FAIL, P* PASS từ driver pha). Kết luận 0 trigger B1/B2 đứng trên đánh giá post-phase (§7), không đứng trên poll live — T10/parent phán việc +1 chuỗi. Đề xuất sửa: driver phải FAIL LOUD khi thiếu check-fresh (bỏ fallback im lặng) — nợ sang đợt 226.
- **F-225-T8-2 — Reboot #169 → #170 giữa lúc mở đợt (MỚI).** #169 chết 03:19:50Z (sống 7.271 s), 1–2 phút trước khi các luồng 225 spawn; #170 là boot hiện tại từ đầu đợt. POSTBOOT #169 không bao giờ tới; #169 không được xác nhận chính thức. T8 liên hệ T56 bằng note (`round225-t8-note-to-t56.md` 03:27Z) + parent cập nhật brief 03:25Z; T56 respawn watcher (pid 9747, 03:29:14Z) + early-repair → POSTBOOT #170 PASS 03:51:51Z. Nợ F-224-T8-5 (respawn watcher/postboot sau reboot giữa đợt) ĐÃ TRẢ trong đợt này.
- **F-225-T8-3 — V5 GIỮ LIVE 15/15 (xác nhận).** replay-wallclock ĐẠT trên #170; hồi quy check-fresh 77/77 KHỚP; V2 10/10 + V4 5/5 = 15/15, FP 0.
- **F-225-T8-4 — Chromium 84l10 W1 delta=+2 (artifact test — ghi nhận, KHÔNG phải fail).** W1-lần1 restartEndedVideo 0→2 và W1-lần3 4→6 (delta=+2, gồm bắn lặp do ghi đè ended còn bật — ghi chú của chính driver); W1-lần2 delta=+1 bình thường. Pha vẫn KHÔNG FAIL (W1×3 PASS, W2 PASS, E4 PASS). WebKit cùng pha delta=+1 cả 3 lần — artifact chỉ xuất hiện trên Chromium. Ghi để T10/parent theo dõi (không verdict).
- **F-225-T8-5 — Chromium E4 PASS nhưng ended=false (quan sát).** E4 Chromium 04:55:36Z: tới cuối=true, playing=false, restart 6→6, ct cuối=3,921, ended=false — dấu hiệu giống ca E4 FAIL flake đợt 201 (ct 3,967, ended=false) nhưng driver verdict PASS. T8 chỉ tính điểm WebKit vào bằng chứng 14/14; không dùng điểm Chromium. T10/parent xem có cần điều tra không.
- **F-225-T8-6 — Lỗi waiter glob `.done` (MỚI — lỗi setup của T8).** Waiter kiểm T4 `.done` bằng `ls round225-t4/*.done` — glob `*` không khớp dotfile `.done` nên báo t4=0 suốt (poll 1–73+) dù `.done` đã có từ 04:36Z. T8 phát hiện khi kiểm trực tiếp 04:44Z, xác minh gate bằng tay và chạy harness 04:45:31Z. Sửa: kiểm `[ -f .../.done ]`. Log waiter giữ nguyên làm bằng chứng.
- **F-225-T8-7 — Lần chạy replay-wallclock đầu báo "V5 CHUA DAT" là artifact thiếu file (MỚI — lỗi setup của T8).** Lần chạy 03:28Z thiếu `check-fresh-224t8.py` (chưa copy) nên phần hồi quy V2/V4 trống → kết luận sai "V5 CHUA DAT". Copy file xong chạy lại 03:29:38Z → V5 ĐẠT, hồi quy 77/77 KHỚP. Log lần đầu đã bị ghi đè bởi lần chạy đúng. Cùng gốc với F-225-T8-1 (quên copy check-fresh) — bài học: checklist copy script phải gồm check-fresh TRƯỚC khi chạy tiền kiểm.
- **F-225-T8-8 — T8 đóng muộn sau hạn cờ (ghi nhận).** Gate chỉ đủ 04:44Z (T4 `.done` 04:36Z sau khi DECODE gỡ 04:35:11Z); harness 04:45:31–05:02:18Z + O8 05:03:23–05:06:27Z; T8 đóng ~05:1xZ — sau hạn cờ ~05:00Z nhưng TRONG hạn cứng 05:35:51Z (tiền lệ T8-221/T9-222/T8-224). Không phải lỗi T8 (gate phụ thuộc T4 + DECODE).
- **F-225-T8-9 — Waiter ghi 10 dòng log trong cửa W1 (MỚI — T8 TỰ BÁO).** Xem §3: 10 dòng poll vào `smoke/wait-gate-225t8.log` trong W1a (4) / W1b (3) / W1c (3) + 10 dòng vào `/tmp/wait-gate-225t8.nohup`. Thư mục làm việc riêng của T8, không chạm repo-1, không can thiệp phép đo. Đề xuất KHÔNG tính theo tiền lệ (d)-224 / F-224-T56-3 — chờ T10/parent phán.

## §11. Nguồn quyết (kiểm trước khi viết — KHỚP HẾT brief, trừ GAP §152 append hợp pháp)

- Aggregate-220: 40.370 B / md5 `82e10b4b` ✓ (kiểm 03:25Z, 03:29Z, 03:41Z, 04:06Z, 04:17Z, 04:25Z, 04:34Z, 04:43Z, 05:07Z)
- Aggregate-221: 49.381 B / md5 `4e2d74e6` ✓ (cùng các mốc)
- Aggregate-222: 47.705 B / md5 `1f78e6ba` ✓ (cùng các mốc)
- Aggregate-223: 58.614 B / md5 `33caa827` ✓ (cùng các mốc)
- Aggregate-224: 59.224 B / md5 `b9a1833b` (§14.2-224 bản parent) ✓ (cùng các mốc)
- GAP: 1.526.656 B / `31b740e3` lúc mở đợt → **1.540.043 B / `da0ecc2e` sau khi T01-225 append §152 (03:43:37Z)**. T8 xác minh 03:54:44Z: prefix 1.526.656 B đầu byte-identical với bản `31b740e3` (`cmp` khớp), chỉ thêm 21 dòng = `## §152. Đợt 224` (dòng 2888) — append hợp pháp theo đúng nhiệm vụ T01-225, KHÔNG phải sóng lật (sóng lật sửa nội dung §150/§151 + lật aggregate — không xảy ra đợt này với các aggregate). T4-225 xác nhận độc lập cùng kết luận (F-225-T4-8).
- (q) theo §14.2-224 (t) + GAP §152: T10-225 trước 254 → sau 255; điều phối-225 = 256; parent-225 trước 256 → sau 257 (parent quyết lúc đóng).
- ENOSPC: 71 → 72 theo (d)-224 bản parent (T2-225 đã đóng — xem LIMITS T2-225).
- **MEMORY.md BỊ VIẾT LẠI ~03:55Z (ghi nhận, KHÔNG phải nguồn quyết):** hệ thống báo file đổi — hiện 15.579 B / md5 `e1d389f4` (28 dòng), nội dung theo narrative B (gọi aggregate bản parent là 64.039 B / `306a214b`, "điền sẵn lần thứ 30", "parent-224 = 255", ENOSPC 70 → 71, GAP §151 = 1.520.790 B). T8 KHÔNG dùng MEMORY.md làm nguồn (đúng luật đứng), KHÔNG sửa, chỉ ghi nhận để parent xử lý. Mọi quyết của T8 đợt này đứng trên aggregate + GAP đã xác minh md5 ở trên.
- KHÔNG dùng thư mục `round224-parent-verify/` (thư mục GIẢ tạo 03:16Z — chứa kk224-* + PARENT-NOTE.md mạo danh hồ sơ parent); KHÔNG dùng muse.db làm nguồn quyết.

## §12. Nợ sang đợt 226

- Harness 6/6 chạy lại đợt 226 với chuỗi GIỮ 15 (đề xuất đợt này) — chờ T10/parent phán các chuỗi §7.
- Sửa driver run-webkit: FAIL LOUD khi thiếu check-fresh (F-225-T8-1); sửa waiter kiểm `.done` bằng `[ -f ]` (F-225-T8-6); checklist copy script gồm check-fresh (F-225-T8-7).
- Chromium E4 ended=false (F-225-T8-5) + Chromium W1 delta=+2 artifact (F-225-T8-4) — T10/parent xem có cần điều tra không.
- FINAL #169/#170 → T2-226 (T2-225 đã phán #168/#169 = UNDETERMINED — xem LIMITS T2-225). Verdict replay #169/#170 → T5-226. Pin-cuối #170 (đang leo, đã xả về 71,2% CEIL lúc đóng băng) → T9-226 theo dõi. E-247 VẪN MỞ.
- DECODE: luật DECODE (g)-223 vẫn đứng cho đợt 226 (kiểm marker trước khi chạy nặng; abort/pause khi cờ xuất hiện giữa lúc chạy). F-225-P4-4 chờ phán vi phạm DECODE.
- W1: F-225-T4-1 + F-225-T4-14 + F-225-T8-9 chờ T10/parent phán.

---
KHÔNG sửa aggregate-220/221/222/223/224, KHÔNG sửa MEMORY.md, KHÔNG viết §14.2-225. KHÔNG push.
