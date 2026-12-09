# PHASE9_ROUND224_T8_LIMITS.md — T8 đợt 224 (harness 6/6 + O8 + V5)

T8 đợt 224 — luồng HARNESS: harness 6/6 + O8 + V5 trên boot #168 → #169. Editing Core — Audio Mixer, đợt thứ 34 theo hướng mới.
Đợt 224 mở trên boot #168 (run 237); reboot giữa đợt 01:18:39Z sang boot #169.
Hạn cờ ~02:00Z, hạn cứng 02:35:51Z 01/12/2026. T8 đóng cờ ~02:15Z (lần 2 — redo sau khi T8-224 dừng đúng luật vì nguồn đổi md5; lần 1 dừng 00:50Z, không giao phẩm).
T8-224 (redo) spawn ~00:36Z; tiền kiểm chạy trên #168 00:46–00:48Z; harness KHÔNG CHẠY được pha nào (xem §1).

## §1. Verdict — KHÔNG ĐẠT: harness 0/6 (không chạy được pha nào)

- **Harness 6/6: 0/6 — KHÔNG CÓ PHA NÀO CHẠY.** Không phải fail — là không-chạy (no attempt): gate không bao giờ đủ trong lúc còn kịp (xem §3).
- **O8: 0/3 — KHÔNG CHẠY** (cổng POSTBOOT #169 + GST ≥200 không đạt; GST 0.so trên #169).
- **V5: GIỮ LIVE 15/15** — xác minh lại trên cả #168 (00:47:31Z) và #169 (02:14:11Z) (xem §4, §5).
- **E4: không có điểm mới** — không có lần sync nào để đo; chuỗi 13/13 GIỮ (xem F-224-T8-7).
- **Các chuỗi GIỮ NGUYÊN (không tăng chuỗi nào trên dữ liệu chưa đủ):** harness 6/6 GIỮ 14; 84l10 GIỮ 17; 86n2-P1 GIỮ 42; B1 GIỮ 16; B2 GIỮ 17. 0/6 đợt này là không-chạy, không phải fail — không phạt chuỗi, không đứt chuỗi.
- **Chân harness của FULL PASS đợt 224: KHÔNG ĐẠT (0/6).** Chân yên cũng KHÔNG ĐẠT (T4: yên #91 0/1, xem §7) — FULL PASS đợt 224 đã không thể đạt từ trước khi T8 đóng.

## §2. Boot #168 → #169 (reboot giữa đợt)

| Boot | btime | boot_id | Sống | Ghi chú |
|---|---|---|---|---|
| #168 | 1796080681 = 23:18:01Z 30/11 | c71cef72-b6db-40f1-8503-5f3dd83f183b | 23:18:01Z → 01:18:39Z = 7.238 s (2h00m38s) | Boot lúc đợt mở; POSTBOOT CÓ cờ (T56-224, poll1 PASS 00:22:58Z) |
| #169 | 1796087919 = 01:18:39Z 01/12 | 07f147c2-18bc-4860-928d-f5b082625dc4 | từ 01:18:39Z | Boot lúc viết LIMITS; **POSTBOOT UNKNOWN — chưa repair, không có watcher** (xem §3) |

- Reboot 01:18:39Z giết waiter-1 (pid 42452) và vòng chờ gate-1 (SIGTERM) của T8; T4 đang chạy scan-windows lúc 01:17–01:18Z.
- **Phép đo nào trên #168, phép đo nào trên #169 (theo đính chính #4 (5)):** tiền kiểm offline (replay-1c, replay-f-fix, replay-wallclock, planb-b2-offline) + selfcheck #1 chạy trên #168, 00:46:37–00:48Z — TRƯỚC reboot, vẫn hợp lệ (đính chính #4 (1)). KHÔNG có phép đo nào của T8 đang chạy lúc reboot — không có gì bị GIÁN ĐOẠN. Kiểm lại trên #169 chạy 02:13–02:14Z (chrome probe + 4 kiểm offline). Harness + O8: chưa từng chạy trên boot nào đợt này.
- FINAL #168 thuộc T2-225 (theo §151); verdict replay #168 của T5 (REPAIR) vẫn đứng — phán trước reboot (đính chính #4 (4)).

## §3. Gate — không bao giờ đủ (timeline đầy đủ)

Gate của T8 = T4 `.done` + POSTBOOT cho boot hiện tại (đường (a) POSTBOOT_PASS chứa boot_id, hoặc đường (b) gate0wait của T4 — đường (b) chết cho #169 vì log gate0wait của T4 là btime #168).

| Thời điểm | Sự kiện |
|---|---|
| 00:46:35Z | Waiter-1 start (pid 42452), deadline 02:00Z; poll: t4=0, postboot=1 (POSTBOOT #168) |
| 00:47:31Z | Tiền kiểm offline xong trên #168 (xem §4) |
| 01:18:39Z | **Reboot → #169.** Waiter-1 + vòng chờ gate-1 chết (SIGTERM) |
| 01:21:47Z | Waiter-2 start (pid 3601) cho #169; poll 1: t4=0, postboot=0 |
| 01:21:49Z | Selfcheck #169: libs 6/6 THIẾU, GST 0.so (xem §5) |
| 01:38:10Z | **T4 đóng cờ** — `.done` 3.742 B / md5 `a3510a6b4ff2be56085c48bf3e49506e` (xem §7). Vòng chờ gate-2 kết thúc 01:38:28Z vì T4 `.done` xuất hiện |
| 01:38:50Z | Waiter-2 poll 18: t4=1, postboot=0 (t4=1 từ đây, postboot=0 suốt) |
| ~02:10Z | Parent xác minh: DECODE vắng hết 4 đường; T56-224 đã đóng 01:07:49Z TRƯỚC reboot — **không còn ai tạo cờ postboot cho #169, không còn watcher nào** |
| 02:00:52Z | Waiter-2 poll 40: **WAIT-DEADLINE 02:00Z — GATE NOT MET** (hết hạn cờ) |
| 02:11Z | Vòng chờ-3 (POSTBOOT #169 + DECODE vắng, tới ~02:12Z) bị kill theo lệnh khẩn của parent |
| 02:11:35Z | T8 kiểm: nguồn khớp hết brief; harness log = 0 file (không pha nào chạy); DECODE vắng 4/4 |

- **POSTBOOT #169: UNKNOWN.** POSTBOOT_PASS của T56 chỉ có boot #168 (c71cef72); grep `07f147c2` = 0 lần (parent xác minh độc lập ~02:10Z; T8 xác minh 01:22Z/01:38Z/01:40Z/02:11Z). T8 KHÔNG tự ghi file POSTBOOT_PASS của T56 — selfcheck của T8 là bằng chứng của riêng T8, trích trong LIMITS này (lệnh parent).
- **DECODE-MEASURING:** có lúc 01:40:14Z (1/4 đường: `goals/.../hidden_files/DECODE-MEASURING`) — cấm chạy nặng theo luật (g)-223; vắng hết 4/4 đường lúc 02:11:35Z (parent xác minh ~02:10Z).
- W1-ACTIVE vắng (3/3 đường) lúc 01:40Z và 02:11Z. Vite lock trống lúc kiểm.
- Lệnh khẩn parent ~02:10Z: DỪNG chờ postboot ngay; KHÔNG chạy repair đầy đủ + harness 6/6 (chỉ còn ~25 phút tới hạn cứng, không kịp); chạy kiểm nào chạy được trên #169 + viết LIMITS chậm nhất ~02:30Z.

## §4. Tiền kiểm trên #168 (00:46:37–00:48Z — HỢP LỆ, trước reboot)

- **replay-1c (C5.1): ĐẠT** — kích hoạt đúng elapsed≈125 s, 0 false-positive trên các log sạch. Log: `smoke/replay-1c-224t8.log` (24.644 B).
- **replay-f-fix (V2/V4): ĐẠT** — V2 10/10 + V4 5/5 = **15/15 kẹt, FP 0** trên log sạch. Log: `smoke/replay-f-fix-224t8.log` (38.419 B).
- **replay-wallclock (V5): ĐẠT** — 77 log khớp → V5 ĐẠT (live từ đợt 198). Log: `smoke/replay-wallclock-224t8.log` (8.979 B).
- **planb-b2-offline (B2): 8/8 như thiết kế** (5 TRIGGER @125 s + 3 OK). Log: `smoke/planb-b2-offline-224t8.log` (1.219 B).
- **Selfcheck #168 (00:46:37Z):** libs 6/6 CÓ, GST plugin dir 269.so, libgst\* 79, dpkg.log 786 dòng, apt cache 109, lists 75, balloon 3.644.800 kB. Log: `smoke/selfcheck-postboot-224t8-bootc71cef72.txt` (976 B).
- Các log tiền kiểm #168 đã bảo toàn nguyên vẹn tại `smoke/precheck-168/` (copy 02:13Z, trước khi chạy lại kiểm trên #169).
- Cây lúc đo (khớp đợt 223, không đổi suốt đợt): `apps/web/src/preview.tsx` 4ee77197; `apps/web/src/media.ts` ac89aeb2; `apps/web/vite.config.ts` ee80d093; `apps/web/src/lib/psolaWorkletSource.ts` c31e0b52; clicktest 84l10 16e5e957, 85m4 3fb2548b, 86n2 628088bd, 86n2-hb128 de925614, 87o8 4994b4fc, 87o8-headed c8acd72e.
- Trình duyệt: webkit-2388 + chromium-1254 đã cài (`INSTALLATION_COMPLETE`); MiniBrowser tại `~/.cache/webkitgtk-6.0`. ffmpeg 8.1.2, node v24.22.1. Media O8 có sẵn (`round87-o8/headed/`). Fixture /tmp mất sau reboot — chưa rebuild (không có gate nên không rebuild).

## §5. Kiểm chạy được trên #169 (02:13–02:14Z — hiện trạng chưa repair)

- **Selfcheck #169 (01:21:49Z, boot lạnh):** lib 6/6 đều THIẾU (libgstreamer, libEGL, libavif, libdw, libevdev, libevent-2.1.so.7); gst-inspect-1.0 VẮNG; plugin dir .so = 0; libgst\* = 0; libgstreamer-1.0.so.0 THIẾU; gst-plugin-scanner VẮNG; dpkg.log 2 dòng; apt cache 0; lists 5; Mem total 7.934 MB, used 6.590, free 255; balloon 5.393.680 kB. Log: `smoke/selfcheck-postboot-224t8-boot07f147c2.txt` (989 B). Đối lập #168: libs CÓ, GST 269.so, dpkg.log 786.
- **Chrome headless probe (02:13:59Z): KHỞI ĐỘNG ĐƯỢC.** `chromium-1254/chrome-linux64/chrome --headless --no-sandbox --disable-gpu --dump-dom about:blank` → exit 0, ra `<html><head></head><body></body></html>`. Lỗi dbus trên stderr là nhiễu thường gặp (không có system bus trong VM), không phải lỗi lib. (Lưu ý: lần probe đầu sai đường dẫn `chrome-linux/` — thư mục thật là `chrome-linux64/`; lỗi đó là của T8, không phải do thiếu lib.) Xem F-224-T8-4: launch cơ bản không cần lib hệ thống bị thiếu — KHÔNG suy ra harness chạy được (harness cần vite + WebKit + GST/media).
- **4 kiểm offline chạy lại trên #169 (02:14:11Z, cùng input với 00:47Z — kết quả xác nhận lại):**
  - replay-wallclock: **V5 ĐẠT** ("KET LUAN: V5 DAT — bat live o driver dot 198"). Log: `smoke/replay-wallclock-224t8-boot169.log`.
  - replay-1c: **C5.1 ĐẠT**. Log: `smoke/replay-1c-224t8-boot169.log`.
  - replay-f-fix: **V2+V4 15/15 kẹt, FP 0 — ĐẠT**. Log: `smoke/replay-f-fix-224t8-boot169.log`.
  - planb-b2-offline: **8/8** (5 TRIGGER @125 s + 3 OK). Log: `smoke/planb-b2-offline-224t8-boot169.log`.
- **O8: KHÔNG CHẠY ĐƯỢC** (fail-closed) — cổng o8-driver yêu cầu POSTBOOT #169 + GST ≥200; GST hiện 0.so, POSTBOOT #169 UNKNOWN. Không có lần chạy O8 nào (0 attempt, không bịa kết quả).
- **Harness: KHÔNG CHẠY ĐƯỢC** (fail-closed) — 0/6 pha, không có log run-webkit nào đợt này. Không chạy repair đầy đủ theo lệnh parent (không kịp hạn cứng).

## §6. Chuỗi — GIỮ NGUYÊN toàn bộ

| Chuỗi | Trước (đợt 223, bản parent) | Sau đợt 224 | Ghi chú |
|---|---|---|---|
| Harness 6/6 | 14 | **14 (GIỮ)** | 0/6 — không-chạy, không phạt |
| 84l10 | 17 | **17 (GIỮ)** | Không có pha 84l10 nào |
| 86n2-P1 | 42 | **42 (GIỮ)** | Không có pha 86n2 nào |
| B1 | 16 | **16 (GIỮ)** | Không có mẫu B1 mới |
| B2 | 17 | **17 (GIỮ)** | B2 offline 8/8 (không phải pha harness) |
| O8 | 3/3 (đợt 223) | **không chạy đợt này (0 attempt)** | Không tính vào chuỗi |
| V5 | LIVE 15/15 | **LIVE 15/15 (GIỮ)** | Xác minh lại cả #168 và #169 |
| E4 (sync law) | 13/13 | **13/13 (GIỮ)** | Không có điểm mới (F-224-T8-7) |

## §7. T4-224 đã đóng (yên #91) — trích từ T4 `.done` + LIMITS (T4 đóng 01:38:10Z)

- **Verdict T4: KHÔNG ĐẠT — yên #91 0/1 lượt hợp lệ** (hết ngân sách 3/3). Att1 (#168): 20/20 exit 0, median 64,0 ms, LOP B VI PHẠM (B2: load1 max 4,07). Att2 (#168): 10/20 exit 3 (wedged, pass-timeout), median 65,0 ms (partial), LOP B ĐẠT 5/5 nhưng KHÔNG hợp lệ (không hoàn thành + median >60). Att3 (#168): 20/20 exit 0, median 62,0 ms (hậu flip 60,0), LOP B VI PHẠM (B2: load1 max 4,90). Cả 3 attempt đều trên #168, không reboot giữa lúc polling.
- Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 8 (#84→#91). P3' GIỮ 60 lượt; chuỗi median GIỮ n=55, mean 47,8818; labellag (b) 0 occ GIỮ 0; lag5 att1 1 event MỚI (F-224-T4-10).
- W1: đề xuất 1 vi phạm nhẹ (F-224-T56-3 — T56 tự báo ghi nhẹ trong W1b, T4 xác nhận độc lập).
- T4 LIMITS 37.753 B / md5 `5c24628f47e4b513cdc43285d8677203` (viết 01:26Z khi DECODE vắng; `.done`/paths giữ tới 01:38Z vì cờ DECODE-MEASURING — F-224-T4-13). T4 kiểm nguồn lúc đóng 01:38Z: khớp hết bản parent (223 `33caa827`, 222 `1f78e6ba`, 221 `4e2d74e6`, 220 `82e10b4b`, GAP §151 `31b740e3`).
- **Chân yên của FULL PASS đợt 224: KHÔNG ĐẠT (0/1).**

## §8. F-numbers (T8 đợt 224)

- **F-224-T8-1 — Harness 0/6 (MỚI).** Gate không đủ: T4 `.done` có 01:38:10Z nhưng POSTBOOT #169 không tới; DECODE-MEASURING giữ tới ~02:10Z; reboot 01:18:39Z giết waiter-1 + vòng chờ gate-1. Không có pha harness nào chạy — không phải lỗi harness, không có dữ liệu fail để phân tích.
- **F-224-T8-2 — O8 0/3 (MỚI).** Không chạy: cổng POSTBOOT #169 + GST ≥200 không đạt (GST 0.so trên #169).
- **F-224-T8-3 — Waiter-2 hết hạn 02:00:52Z "GATE NOT MET" (MỚI).** Poll 40; t4=1 từ 01:38:50Z, postboot=0 suốt từ 01:21:47Z tới 02:00:52Z.
- **F-224-T8-4 — Chromium headless khởi động được trên #169 chưa repair (MỚI).** Exit 0, dump-dom OK lúc 02:13:59Z. Launch cơ bản không cần lib hệ thống bị thiếu — KHÔNG suy ra harness chạy được (harness cần vite + WebKit + GST/media). WebKit chưa thử khởi động (cần GST; cổng O8 đã chặn).
- **F-224-T8-5 — Khoảng trống quy trình: không ai tạo postboot/watcher cho boot mới sau reboot giữa đợt (MỚI).** T56-224 đóng 01:07:49Z trước reboot; watcher-224 (pid 20059) chết cùng #168; POSTBOOT #169 UNKNOWN tới lúc đóng cờ. Đề xuất cho đợt 225: điều phối hoặc T56 phải respawn watcher + postboot sau mỗi reboot giữa đợt (nợ quy trình, không phải lỗi T8).
- **F-224-T8-6 — V5 GIỮ LIVE 15/15 (xác nhận).** Xác minh lại trên cả #168 (00:47:31Z) và #169 (02:14:11Z): wallclock ĐẠT, C5.1 ĐẠT, V2+V4 15/15 FP 0, B2 offline 8/8.
- **F-224-T8-7 — E4 không có điểm mới (ghi nhận).** Không có lần sync nào để đo (không chạy harness); chuỗi 13/13 GIỮ. Luật sync vẫn đứng: sync lần 1 chậm >6 s → FAIL; nhanh <2 s → PASS.

## §9. Nguồn quyết (kiểm trước khi viết, 02:15:13Z — KHỚP HẾT brief)

- Aggregate-220: 40.370 B / md5 `82e10b4b` ✓
- Aggregate-221: 49.381 B / md5 `4e2d74e6` ✓
- Aggregate-222: 47.705 B / md5 `1f78e6ba` ✓
- Aggregate-223 (bản parent): 58.614 B / md5 `33caa827` ✓
- GAP: 1.526.656 B / md5 `31b740e3` (2.886 dòng, §151 của T01-224, 01:16:09Z) ✓
- Ổn định: nguồn khớp qua 4 lần kiểm của T8 (01:22:59Z, 02:11:35Z, 02:15:13Z + kiểm 00:40:24Z trên #168) và kiểm của T4 lúc đóng 01:38Z — không có sóng viết lại mới trong lúc T8 đóng.
- **(q) ĐÚNG (theo đính chính #2 của parent):** T10-224 trước 251 → sau 252; điều phối-224 = 253; parent-224 trước 253 → sau 254. (LIMITS T7-224 ghi 252→253 là sai +1 — T10 sẽ đính chính; không copy chuỗi đó.)
- **ENOSPC: 69 → 71** theo (d)-223 bản parent (hai boot #165+#166 được quyết FINAL trong đợt). Con số "69→70" trong đính chính/brief trước của parent là LỖI CỦA PARENT — bỏ qua, dùng 69→71.
- KHÔNG dùng mục Đợt 222/223 trong MEMORY.md hiện tại; KHÔNG dùng thư mục `round222-parent-verify/` hay `round223-parent-verify/`; KHÔNG dùng muse.db làm nguồn quyết.

## §10. Nợ sang đợt 225

- FINAL #168 → T2-225 (theo §151). Verdict replay #168 → T5-225 (T5-224 đã phán REPAIR trước reboot — vẫn đứng).
- Harness 6/6 chạy lại đợt 225 với chuỗi GIỮ 14 (0/6 đợt này là không-chạy, không phạt).
- Quy trình: respawn watcher + postboot sau mỗi reboot giữa đợt (F-224-T8-5) — điều phối/T56-225 xử lý.
- DECODE: P3-224 đã đo xong (cờ vắng từ ~02:10Z); luật DECODE (g)-223 vẫn đứng cho đợt 225 (kiểm marker trước khi chạy nặng; abort/pause khi cờ xuất hiện giữa lúc chạy).

---
KHÔNG sửa aggregate-220/221/222/223, KHÔNG sửa MEMORY.md, KHÔNG viết §14.2-224. KHÔNG push.
