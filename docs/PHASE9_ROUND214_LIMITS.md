# PHASE9_ROUND214_LIMITS.md — Đợt 214 (Editing Core — Audio Mixer: solo render tiếp + sàn J 15 s + drift thử 1/3)

- **Đợt:** 214 — đợt thứ 24 theo hướng mới (lệnh user 15:03 25/11/2026: ưu tiên 6 mảng sản phẩm, đo lường chạy nền). Chủ đề: Editing Core — Audio Mixer (tiếp).
- **Mở:** lượt cron 18:35:51 +07 29/11/2026 (= 11:35:51Z, run 225). **Hạn cờ ~14:00Z, hạn cứng 14:35:51Z 29/11/2026.** T10-214 đóng sổ lúc ~14:28Z (trong hạn cứng).
- **Nguồn quyết:** aggregate-213 `docs/PHASE9_ROUND213_LIMITS.md` **59.278 B, md5 `c938be81`** — §14.2-213 do parent viết trực tiếp, lượt handoff 18:15 +07 29/11/2026, run 224. **§14.2-213 SẠCH — lần sạch thứ 15; tổng điền sẵn GIỮ 23; parent-213 = 211** (đếm khớp T10-213 từng số, lần thứ 211 liên tiếp).
- **Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN** (xem §14.1). 12/12 cờ (T7 đóng muộn nhất 14:14Z, trong hạn cứng). Tiến độ sản phẩm: solo render 12/12 + dry-run 15/15, nợ đuôi 24/243 đã xác định nguyên nhân bằng đối chứng; sàn J 15 s đã lên production, J live 30/30, offline 0/108; parity preview↔render bằng media thật ≤0,068 dB; N2a lần 18 vẫn chưa.
- **Đếm đợt 214 (T10-214, 2 phương pháp độc lập, script viết mới — xem §10): 13 batch / 33 entry / 33 đường dẫn / 30 file mới; 0 thiếu** (đã gồm closing paths 6 entry). Lũy kế 111–214 = 1.082/2.294/1.910/1.707; chờ push 204–214 = 145/366/326/300; tổng 1–214 = 1.730/8.164/4.690/4.690. **(q): T10-214 trước 212 → sau 213; điều phối-214 = 214; parent-214 trước 213 → sau 214.**
- **Reboot #151 giữa đợt** (btime 12:27:25Z, boot_id `24427582-62ec-4be4-8cdb-7c208897f4f9`): #150 chết ~12:27:25Z, sống 1h54m08s (6.848 s — ngắn nhất kể từ #148). Boot hiện tại #151.

## §1. Bảng cờ — 12/12 cờ (T7 14:14Z + T9 14:03Z — trong hạn cứng)

| Luồng | LIMITS (size / md5, đo trên đĩa) | .done | Paths file (entry) | Ghi chú |
| — | — | — | — | — |
| T01 — survey boot + GAP §141 | 16.534 B / `947015fa` | `docs/PHASE9_ROUND214_T01_LIMITS.md.done` 694 B | `phase9-round214-t01-boot.txt` 98 B, 3 entry (LIMITS + .done + GAP) | Đề xuất XÁC NHẬN #150; GAP §141 viết thật |
| T2 — (m) + EPERM + mù | 18.392 B / `e8dbf886` | `docs/PHASE9_ROUND214_T2_LIMITS.md.done` 1.223 B | `phase9-round214-t2-eperm.txt` 34 B, 1 entry | FINAL #149 = 1 ĐIỀU KIỆN (envelope trần không đủ kết luận); FINAL #150 = 1; n 69/79 → 71/81 ĐIỀU KIỆN |
| T4 — yên #82 | 26.502 B / `ea1f80ab` | `docs/PHASE9_ROUND214_T4_LIMITS.md.done` 1.500 B (12:24Z) | `phase9-round214-t4-quiet.txt` 182 B, 5 entry | Yên #82 0/1 hợp lệ; F-214-T4-3 (attempt3 exit 2) chờ parent phán |
| T5 — recorder/replay | 27.485 B / `54cb0fb3` | `docs/PHASE9_ROUND214_T5_LIMITS.md.done` 1.285 B | `phase9-round214-t5-recorder.txt` 34 B, 1 entry | Replay #150 172/173 intent, live 956; POSTBOOT #150 CÓ cờ |
| T56 — infra/watcher | 29.562 B / `c94a74d8` | `docs/PHASE9_ROUND214_T56_LIMITS.md.done` 579 B | `phase9-round214-t56-infra.txt` 35 B, 1 entry | Watcher spawn 11:39:12Z pid 144305, respawn 12:28:54Z pid 2085; POSTBOOT #150 + #151 CÓ cờ |
| T7 — scheduler | 35.484 B / `91ac7674` | `docs/PHASE9_ROUND214_T7_LIMITS.md.done` 1.607 B (14:14Z) | `phase9-round214-t7-scheduler.txt` 73 B, 2 entry (LIMITS + .done) | Run 224 SUCCEEDED; CA #44 đề xuất KHÔNG TÍNH; run 225 RUNNING |
| T8 — harness vite | 45.182 B / `f638a009` | `docs/PHASE9_ROUND214_T8_LIMITS.md.done` 1.000 B | `phase9-round214-t8-vite.txt` 34 B, 1 entry | Harness 4/6 trên #151; kẹt #35 mới; O8 3/3; V5 14/14 |
| T9 — headroom/E-247/B2 | 24.945 B / `6314ac17` | `docs/PHASE9_ROUND214_T9_LIMITS.md.done` 1.003 B (14:04Z) | `phase9-round214-t9-headroom.txt` 63 B, 1 entry TUYỆT ĐỐI | B2 #25 = 343 spike (cao nhất từ trước); #151 GHIM CEIL 15 mẫu |
| P1 — mixer render | 19.850 B / `8665cf27` | `docs/PHASE9_ROUND214_P1_LIMITS.md.done` 1.430 B | `phase9-round214-p1-mixer-render.txt` 78 B, 2 entry | Solo 12/12 + dry-run 15/15; gap 2,73 dB không đổi |
| P2 — mixer preview | 19.020 B / `b208e8bd` | `docs/PHASE9_ROUND214_P2_LIMITS.md.done` 194 B | `phase9-round214-p2-mixer-preview.txt` 34 B, 1 entry | Parity media thật ≤0,068 dB; F-214-P2-1 đính chính mono +3,01 dB |
| P3 — reverse/R2 | **26.881 B / `74818d18`** (BẢN SỬA LẠI — xem §3) | `docs/PHASE9_ROUND214_P3_LIMITS.md.done` 837 B | `phase9-round214-p3-reverse.txt` 240 B, 6 entry (gồm cả .done) | Sàn J 15 s lên production; J live 30/30; offline 0/108 |
| P4 — parity harness | 35.187 B / `0322b54c` | `docs/PHASE9_ROUND214_P4_LIMITS.md.done` 567 B | `phase9-round214-p4-parity.txt` 91 B, 3 entry | Harness 55/56 ×3, chỉ N2a lần 18; drift thử 1/5 |
| T10 — đóng sổ | aggregate này | (xem §10) | `phase9-round214-closing.txt` (6 entry) | Đếm độc lập 2 phương pháp, khớp từng số |

- **Xác minh cờ trên đĩa (T10-214, lúc đóng):** mọi LIMITS md5/size khớp brief điều phối từng byte (T01 `947015fa`, T2 `e8dbf886`, T4 `ea1f80ab`, T5 `54cb0fb3`, T56 `c94a74d8`, T7 `91ac7674`, T8 `f638a009`, T9 `6314ac17`, P1 `8665cf27`, P2 `b208e8bd`, P3 `74818d18` bản sửa lại, P4 `0322b54c`); GAP 2.739 dòng / 1.383.671 B / `123c0ffa`; aggregate-213 59.278 B / `c938be81` không đổi. T10 KHÔNG sửa aggregate-213, GAP, MEMORY.md; KHÔNG viết §14.2.

## §2. P1 + P2 — Audio Mixer: solo render tiếp + parity bằng media thật

### P1-214 — render: solo tiếp + nợ đuôi đối chứng notch (LIMITS 19.850 B, md5 `8665cf27`)

- **Verdict đề xuất: CHẤP NHẬN.** Solo render tiếp: đo thật **12/12 render** (9 hồi quy 213 + 3 mới) + dry-run **15/15** (11 cũ + 4 mới, gồm ducking × solo cả hai chiều); lần chạy đầu đã 12/12 (khác 213 lần đầu 6/9 — hai lỗi script 213 đã được sửa sẵn trong bản sao). Code ship render **KHÔNG ĐỔI** đợt này (`render.js`/`validate.js`/`audiomix.js` md5 y hệt 213) — việc mới là đo + test mở rộng + đối chứng notch. Solo đã SHIP từ 213, không còn nợ solo.
- **Gap voicefx 2,73 dB KHÔNG ĐỔI** (float == float với 213; 0 field diff trên 243 khung × 2 đường × 12 trường).
- **Nợ đuôi 24/243 ĐÃ XÁC ĐỊNH NGUYÊN NHÂN BẰNG ĐỐI CHỨNG:** notch H3 gây ra **16/24**, 8/24 còn lại là đặc tính two-stage PSOLA (6/8 cũng là tail ở worklet), KHÔNG phải lỗi code mới; **KHÔNG sửa code ship, KHÔNG kẹp depth** (tắt notch thì median vọt +11,86 dB — tệ hơn nhiều). Nợ đuôi GIỮ sang 215 với chẩn đoán chính xác.
- **W1:** P1-214 kiểm gate tươi trước MỌI lần ghi (rút kinh nghiệm F-213-P1-1); không vi phạm mới được ghi nhận.

### P2-214 — preview: parity bằng media thật + đính chính mono (LIMITS 19.020 B, md5 `b208e8bd`)

- **Verdict đề xuất: CHẤP NHẬN.** Parity preview↔render bằng media thật: mono tone wav/mp3 |Δ| ≤ **0,068 dB**; video thật vid-audio.mp4 (AAC stereo) đo end-to-end.
- **F-214-P2-1 — ĐÍNH CHÍNH giới hạn đợt 213:** transient mono +3,01 dB **KHÔNG tái hiện khi phát thật** — đo được chỉ **+1,97 dB** trên mức khóa (mp3, 1 bin 170–250 ms) và +0,39 dB ở các bin khác. Giới hạn "mono +3,01 dB ~170 ms đầu" của đợt 213 là artefact của phép đo tổng hợp, không phải hành vi phát thật.
- **Test:** tsc 0 lỗi, vite build PASS (xem LIMITS P2).

## §3. P3 — R2/J: sàn 15 s lên production (LIMITS 26.881 B, md5 `74818d18` — BẢN SỬA LẠI)

- **Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN** (điều kiện: parent quyết về pass b boot — xem §4; parent quyết về drift đợt thử — xem §14.1(j3)).
- **BẤT THƯỜNG FILE — ĐÃ KHẮC PHỤC TRƯỚC KHI ĐÓNG SỔ:** bản đầu LIMITS P3-214 (18.272 B / `aea4a065`, mtime 12:55:20Z) **bị cắt mất ~3.881 ký tự, thiếu §11–§14** (P4 phát hiện, ghi tại P4 §12 — file kết thúc giữa câu ở §10, chuỗi "[truncated 3881 chars]" nằm TRONG FILE). P3 đã nối lại đầy đủ; điều phối xác minh bản sửa: **26.881 B / `74818d18`, 184 dòng, đủ §1–§14**. T10 dùng bản sửa lại làm số đĩa chính thức; .done 837 B khớp bản sửa. Các luồng sau: kiểm LIMITS đủ § trước khi ghi .done.
- **Sàn J 15 s ĐÃ LÊN production** (`REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC = 15`, dòng 123; `preloadSec = min(25, max(15, 3×lastDecodeSec + 1))`, hệ số 3× GIỮ NGUYÊN — theo quyết (o2)-213). Suite **139/139**; tsc 0; vite PASS → bundle B1Jbdgz2.
- **J live: 30/30 rebuild pha 1 được sàn 15 s bao phủ, 0 trượt.** Biên hẹp nhất: 6,372 s (pass d rebuild #1: decode 8,628 s vs preload 15 s). Không có trường hợp phân biệt nào trong đợt 214 (không decode-sau nào > 15 s; decode-sau lớn nhất 12,301 s).
- **J15 offline: 0/108 trượt, biên nhỏ nhất 3,391 s** — KHÔNG ĐỔI so với trước đợt 214 (ca xấu nhất vẫn là một ca đợt 213 theo P3 — **P4 đính chính: ca biên J15 nhỏ nhất đúng là 211-c #2**, decode 11,609 s vs preload 15 s → biên 3,391 s; xem §4). 4 trường hợp phân biệt thật (decode-sau > 15 s) vẫn chỉ là 4 ca đợt 209-long; đợt 214 đóng góp 0.
- **N11b n=9, ĐẠT 7/9, median 2,592, mean 3,763** (P4 đính chính mean 3,430 của P3 là **SAI** — đúng là 3,763, tổng 33,868 / 9; median 2,592 thì đúng; xem §4). 3 điểm mới đợt này: a 2,473 ms, b 2,475 ms, c 4,621 ms (điểm ĐẠT chậm nhất từ trước).
- **Drift đợt thử 1/3 (ngưỡng ≤15): 1/5 ĐẠT (chỉ a)** — xem §4.
- **RMS=0 nêu rõ CẢ HAI ngưỡng (theo (j3)-213): (A)=1 mẫu đơn, (B)=0.** PFR 0/79.
- **W1:** P3-214 sạch W1 (theo LIMITS P3 §11 bản sửa lại).

## §4. P4 — Parity harness + đối chiếu độc lập (LIMITS 35.187 B, md5 `0322b54c`)

- **Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN** (điều kiện: parent quyết về drift đợt thử — xem §14.1(j3); parent phán pass b boot — xem dưới).
- **Harness: 55/56 ×3, chỉ N2a.** Lần 1: 11:38:46–11:39:28Z (boot #150); lần 2: 11:39:32–11:40:36Z (boot #150); lần 3 (cây cuối, sau mọi sửa của P2/P3): 12:52:53–12:53:47Z (boot #151). Cả ba: 55/56 ĐẠT; chỉ N2a-pitch-artifact-440 CHƯA ĐẠT.
- **N2a — lần thứ 18, y nguyên (bit-identical ×3).** Số N2a giống hệt đợt 206–213 (lần 18 liên tiếp cùng một điểm rớt AM) — chẩn đoán P4-205 vẫn đứng: AM rớt là giới hạn cấu trúc của 2-delay (triệt tiêu chồng lấn tại crossfade 50/50), không sửa được bằng tham số. Quyết (A) của parent: GIỮ N2a CHƯA ((a4)-205/(r)-208).
- **Luật cụm drift — ĐỢT THỬ 1/3 (214–216), ngưỡng ≤15 cụm/pass = ĐẠT:** đợt 214 cho **1/5 ĐẠT (chỉ a)** — long 30, a 13, b 16, c 17, d 27 cụm; tổng 103 cụm. **Tệ hơn đường cơ sở 3/5 đợt 213** (a 10, b 11, c 10 ĐẠT; long 20, d 35 rớt). Theo luật cũ (≥1 cụm = CHƯA, giữ làm dự phòng): 0/5. Drift lớn nhất đợt: +1,615 s ở pass d (idx 1991) — lần đầu drift >1 s trong tập MOVING.
- **N11b: phân phối n=9 (ĐƠN VỊ GIÂY — đính chính nhãn đơn vị lỗi đứng từ đợt 212: các đợt trước ghi "ms" là SAI, giá trị là giây): 1,296 / 2,193 / 2,473 / 2,475 / 2,592 / 2,610 / 4,621 / 6,734 / 8,874; ĐẠT (≤5 s) 7/9; median 2,592; mean 3,763.** Trước đợt 214: n=6, median 2,601, mean 4,050, ĐẠT 4/6.
- **Đính chính số học của P4 đối với P3 (đã kiểm chứng trực tiếp từ chuỗi decode): (1) mean N11b P3 ghi 3,430 là SAI — đúng là 3,763; (2) ca biên J15 nhỏ nhất P3 ghi "một ca đợt 213" là SAI — đúng là 211-c #2.**
- **Pass b boot CHƯA NGÃ NGŨ:** JSON + KẾT LUẬN 12:27:53Z — **28 s SAU btime #151 (12:27:25Z)**; P3 LIMITS §2 + driver-214c đều ghi pass b chạy trên #150 và hoàn tất đúng lúc cell restart. P4 nghiêng về bước nhảy đồng hồ ~29 s lúc reboot (kết luận ghi sau reboot nhưng thuộc #150). Ghi cả hai phía, chờ parent phán — không tự đổi boot của pass b.
- **F-213-P4-1 — HỆ QUẢ (T4-214 §8 phân tích đầy đủ):** tsc P4 trong W1a đợt 213 CÓ đóng góp vào median attempt1 #81 (pass 1–12 trong cửa tsc mean 97,5 ms vs pass 13–20 sau tsc mean 78,6 ms — chênh 18,8 ms) NHƯNG KHÔNG đổi được verdict (sau tsc vẫn ~80 ms > 60; load1 max 5,31 xảy ra 09:05:57Z, SAU khi tsc thoát 32 s) — mức độ GIỮ NHẸ theo phán (p1)-213. Đợt 214 P4 không lặp lại mẫu này.
- **Kết luận (o1)-209 ĐỨNG YÊN VÀ MẠNH HƠN:** tải ~1 KHÔNG bảo đảm decode nhanh — decode chậm nhất (12,301 ms, pass d rebuild #5) ở tải cao nhất (load1@end 9,69); decode nhanh nhất (1,250 ms, pass b rebuild #5) ở tải thấp nhất (load1@end 0,33); nhưng pass c decode 9,280 ms ở load1@end 3,79 trong khi pass a decode 2,093 ms ở load1@end 4,54 — cùng dải tải, chênh ~4×.

## §5. T8 — Harness vite + O8 + V5 + kẹt #35 (LIMITS 45.182 B, md5 `f638a009`)

- **Harness: 4/6 TRÊN MỘT BOOT #151** — WebKit 84l10 ✗ E4 FAIL exit=1 (lần 2 sau 201 — T8 không phán E4 FAIL là flake hay lỗi thật, chờ parent/T10) + WebKit 85m4 ✗ exit=124 (**kẹt #35 thật**) + WebKit 86n2-hb128 ✓ + Chromium 84l10 ✓ + 85m4 ✓ + 86n2-hb128 ✓. Không pha nào chạy trên boot khác — chuỗi một-boot NGUYÊN VẸN, toàn bộ 6 pha trên #151. **Chuỗi 6/6: GIỮ 6** (tiền lệ (g1)-209: đợt không 6/6 thì chuỗi ĐỨNG YÊN, không về 0). 84l10 WebKit PASS GIỮ 9 (đợt này FAIL, không tăng); 86n2-P1 WebKit PASS 33 → 34 (đề xuất). Kẹt mới: 1 (#35) → cộng dồn 34 → 35.
- **Kẹt #35 — V2 BẮT LIVE @140 s (via=wd):** WebKit 85m4, waitForPlaySync P3, playhead đóng băng ở 0,633 (ct 0,233) từ 12:48:36Z; WATCHDOG-137 12:49:07Z + probe 1+1 TIMEOUT 30 s 12:49:37Z; B1-TRIGGER-199 @140 s (span 120 s, run_len 25, ts 12:50:12,007Z, poll 12:50:15Z); diag-stall live ×2 (12:50:15Z, 12:54:19Z) + diag bước 4 sau timeout; timeout 900 s → exit=124 13:02:03Z. Renderer SỐNG (WebKitWebProcess RSS 380 MB, MiniBrowser 302 MB lúc watchdog), vite HTTP 200 lúc watchdog → 000 lúc timeout — **chữ ký H3 WebKitGTK treo, cùng họ kẹt #33/#34, khác call-site thứ ba** (waitForPlaySync P3 vs sampleFor P5-phaseB-long vs resetPlayhead0).
- **O8 3/3 PASS** (S1 ×3, GST thật 269 .so). **V5 GIỮ LIVE: V2 9/9 + V4 5/5 = 14/14, 0 FP** trên 59 log sạch duy nhất (không đổi); V5 5/5 kẹt mù, 0 FP; hồi quy 76/76; pre = post (diff trống). **Kẹt #34 ĐÃ VÀO corpus V2 đợt này** (replay-1c + replay-f-fix: V2 8/8 → 9/9; #34 bắt @130 s trong replay, khớp live đợt 213). **V2 bắt live kẹt #35 @140 s via=wd — lần bắt live thứ hai liên tiếp** (sau #34 đợt 213); corpus offline vẫn 9/9 (kẹt #35 chưa vào corpus — T8-215 bổ sung).
- **ĐỊNH NGHĨA VÙNG B2 (MỚI — theo (g2)-213, viết rõ tại §C3):** B2 = tập hợp MỌI tag HB128 mà harness phát ra trong lúc chạy (setup, startPlaying, P6-wait, sampleFor <mọi pha>, waitForPlaySync <mọi pha>, và mọi tag HB128 nào khác xuất hiện trong log harness) + kẹt mù không tag (V4/V5) trong lúc chạy harness. **Bất kỳ trigger V2/V4/V5 nào trong lúc chạy harness đều tính vào B2.** Kẹt #35 (tag waitForPlaySync P3 — trong vùng) → **B2 GIỮ 9 (KHÔNG lên 10).** B1 live 1 trigger (kẹt #35) → đợt KHÔNG sạch, chuỗi live sạch GIỮ 8.
- **ĐÍNH CHÍNH tiền đề gate của T8 (T10-214 kiểm trên đĩa):** T8 ghi "KHÔNG GATE-FOUND (T4.done vắng do reboot 12:27:25Z giết T4 trước khi ghi .done)" — **SAI: `docs/PHASE9_ROUND214_T4_LIMITS.md.done` VẪN TỒN TẠI** (1.500 B, mtime 12:24Z — sau khi LIMITS T4 đóng băng 12:23Z, trước reboot 12:27:25Z; điều phối kiểm lại ~13:33Z, LIMITS T4 md5 không đổi `ea1f80ab`). T4 đã ghi .done trước reboot; waiter của T8 (waiter-2 chạy 12:29:36Z–13:23:55Z, t4=0 suốt) không thấy marker này — có thể waiter kiểm một marker/đường khác với file .done trên đĩa. T10 ghi sự kiện, không lấy kết luận "KHÔNG GATE-FOUND" của T8 làm mặc định; **parent phán gate đợt này có tính là hợp lệ không** (xem §14.1(g1)). Cơ sở thực chất T8 nêu để chạy harness 12:43:16Z vẫn đứng trên đĩa: (1) T4 LIMITS đã đóng băng (yên #82 0/1, ngân sách 3/3 dùng hết, không còn attempt live); (2) 0 W1 mở; (3) vite lock TRỐNG lúc 12:43:04Z; (4) POSTBOOT #151 = 1 (12:32:55Z); (5) selfcheck #2 trên #151: libs 6/6 + debroot 269 plugin.
- **W1:** T8 0 LẦN GHI TRONG CỬA W1 đợt này (92 dòng waiter có timestamp, 0 dòng trong 3 cửa — parse bằng python; mọi lần ghi khác đều NGOÀI cả 3 cửa). Bài học F-213-T8-1 đã rút: kiểm gate tươi trước MỌI lệnh ghi. F-213-T8-1 KHÔNG LẶP LẠI. F-207-T8-4 KHÔNG LẶP LẠI (harness + O8 chạy SAU khi T4 đo xong + có POSTBOOT_PASS mới cho boot #151).
- **RAM balloon max 5.581.516 kB (86,6% trần)** lúc harness; avail min 488 MB (12:52:47Z, trong lúc kẹt #35, load1 2,84).

## §6. T4 — Yên #82 (LIMITS 26.502 B, md5 `ea1f80ab`)

- **Yên #82: 0/1 lượt hoàn thành HỢP LỆ trên #150 (fail-closed — T4 khuyến nghị, parent phán F-214-T4-3).** Attempt1 (W1a): tickCost median **65,0 ms** (n=514) — KHÔNG HỢP LỆ (LOP B VI PHẠM B2 + median > 60). Attempt2 (W1b) wedged ở pass 17/20, exit 3. Attempt3 (W1c) ghi đủ 20/20 pass nhưng exit 2 (PAGE-WEDGED sau pass 20) — **F-214-T4-3: (i) fail-closed → 0/1 hay (ii) thực chất 1/2, median-chain 54→55 — chờ parent/T10 phán; T10 ghi cả hai, không tự đổi luật.** Nếu parent chọn (ii) thì verified_core n=54 → 55, mean ~47,6.
- **P3' GIỮ 59.** Chuỗi median n=54, mean 47,8 không đổi (theo (i)). **Chuỗi 0 lượt hợp lệ LẶP LẠI LẦN THỨ 2** (#81 0/1 → #82 0/1).
- **Chờ gate:** mở lần đầu 20m27s (11:41:27Z → 12:01:54Z, poll #1–#28); giữa att1 và att2: 1m30s (12:05:59Z → 12:07:29Z); giữa att2 và att3: ~0 (poll #32 mở ngay 12:12:53Z). F-214-T4-10 (mới): chờ gate 20m27s + 2 lần tải vọt — không vi phạm luật nào, ghi để thấy chi phí chờ gate.
- **W1a/W1b/W1c (windows.md của T4):** W1a 12:01:54–12:05:32Z: **SẠCH** (0 file); W1b 12:07:33–12:12:33Z: 1 file — build-loop-log.md (F-214-T4-5, file evidence/log, theo (p2) KHÔNG TÍNH VI PHẠM); W1c 12:12:58–12:16:03Z: **SẠCH**. B2watch của T9 ghi 23 spike trong W1a (12:02:13Z load1 3,05 → 12:02:43Z 5,43 → 12:03:49Z 3,78), 0 spike trong W1b/W1c. `repo-1/W1-ACTIVE` không tồn tại sau đợt. **Không có lần viết aggregate nào trong cửa đợt này** — §14.2-213 đã viết xong TRƯỚC KHI đợt 214 mở (khác đợt 213).
- **F-213-P4-1 — HỆ QUẢ:** tsc P4 trong W1a đợt 213 CÓ đóng góp vào median attempt1 #81 nhưng KHÔNG đổi được verdict — mức NHẸ đứng (xem §4). **§14.2-213 KHÔNG bị viết lại trong đợt 214** (kiểm 12:22Z: aggregate VẪN 59.278 B / `c938be81`).

## §7. Boot + scheduler + (m) (T01/T2/T5/T7)

### T01-214 — survey boot #150 + GAP §141 (LIMITS 16.534 B, md5 `947015fa`)

- **Verdict: ĐỀ XUẤT XÁC NHẬN boot #150** (`73d18d5a-5c7c-4352-81da-7b7c6dcfaa17`, btime 10:33:17Z, epoch 1795948397) — 12 nguồn tươi độc lập (survey 11:38–11:40Z). Uptime lúc survey ~1h05m. **Gap #149 → #150 = 7.252 s (2h00m52s)** — #149 (353ef3b3, btime 08:32:25Z) chết ~10:33:17Z, sống 2h00m52s. **Marker 96 → 97 (đề xuất)** nếu #150 được xác nhận (gốc sau §14.2-213: #149 xác nhận, marker 95 → 96). Caveat đứng: file marker trên đĩa vẫn đọc 86 theo T01-212 (T01 không định vị độc lập được file marker theo tên).
- **#151 MỚI** (btime 12:27:25Z, boot_id `24427582-62ec-4be4-8cdb-7c208897f4f9`; #150 chết ~12:27:25Z, sống 1h54m08s) — survey thuộc T01-215.
- GAP §141 (đợt 213) ĐÃ VIẾT THẬT — xem §11.

### T2-214 — (m) + EPERM + mù (LIMITS 18.392 B, md5 `e8dbf886`)

- **(m) FINAL #149 = 1 (DƯƠNG, robust MẠNH — đề xuất, TRÊN HIỆU CHUẨN TƯƠI).** Lần đầu tiên **envelope trần KHÔNG đủ kết luận** (THÔ sát biên dưới nhất từ trước, đúng như (f)-213 đã báo): envelope trần cho requeue E ∈ [32,772; 36,412] (DƯỚI 33 tới 0,228 s), dispatched [32,908; 36,548] (DƯỚI 33 tới 0,092 s) — chỉ reattached [33,083; 36,723] trong cửa (biên 0,083 s). Hiệu chuẩn tươi trên #149 (T2-213 đo 09:12:57Z, n=15) cho E requeue [34,816; 34,902], dispatched [34,952; 35,038], reattached [35,127; 35,213] — tất cả TRONG [33; 49,8], biên ≥1,815 s (≥1,315 s kể cả trôi ±0,5 s trong 40 phút). **Điều kiện ghi rõ: nếu parent chỉ chấp nhận envelope trần thì FINAL #149 KHÔNG XÁC ĐỊNH (không phải 0 — THÔ trong cửa, ước lượng tốt nhất vẫn là 1).**
- **(m) FINAL #150 = 1 (DƯƠNG, robust MẠNH — đề xuất).** Cả envelope lẫn hiệu chuẩn tươi đều MẠNH: envelope requeue [35,410; 39,050], dispatched [35,546; 39,186], reattached [35,656; 39,296] — tất cả TRONG, biên ≥2,410 s.
- **n 69/79 → 71/81 ĐIỀU KIỆN** (chờ FINAL #149 = #150 = 1 được parent chấp nhận ở §14.2-214).
- **T7 đối chiếu (m) FINAL KHỚP T2 từng số** (requeue/dispatched/reattached #149: +36,282/+36,418/+36,593; #150: +38,920/+39,056/+39,166 — xem §7 T7).
- **(m) #56 attempt 56: +0, tổng GIỮ 222 ĐIỀU KIỆN.**
- **EPERM probe #133: wave OFF. Mù #57: 144 jump witness, 0 REAL; hole-recheck 36 lỗ NEW=0; evidence 0/41.** Cửa [33;49,8] KHÔNG nới.

### T5-214 — recorder/replay (LIMITS 27.485 B, md5 `54cb0fb3`)

- **Fold: HÒA GIẢI ĐỨNG YÊN — ĐÃ XÁC MINH LẠI TRỰC TIẾP:** repair #146 = 106, ledger sau fold = 173 — cả hai số đều đúng, khác đối tượng đo (xem (k)-213).
- **Replay #150 chạy thật (172/173 intent, live 956 = 784 + 172)** — boot replay thứ ba liên tiếp (#147, #149, #150). **POSTBOOT #150 CÓ cờ** (poll0 11:39:12Z, mode replay-day-du, verify độc lập byte-identical md5 `31d7fb35`). **Không repair #150** (ledger vẫn 1 dòng; 0 dòng TRIGGER/REPAIR; 0 marker repaired).
- **§14.2-213 ĐƯỢC ĐIỀN TRƯỚC KHI ĐỢT 214 MỞ** — HOLD đã được giải từ trước (parent phán, §14.2-213 SẠCH lần thứ mười lăm, xem §12).

### T7-214 — scheduler (LIMITS 35.484 B, md5 `91ac7674`; appendix214.py + .txt: 94 assert, 0 FAIL)

- **Run 224 (đợt 213) SUCCEEDED 11:15:54Z (finished 1795950954; eid 12249) — chuỗi SUCCEEDED 0 → 1 (đề xuất), lần đầu SUCCEEDED kể từ run 218.** Chuỗi 4 TIMEOUT liên tiếp (220/221/222/223) ĐỨT. Claimed VIẾT LẠI **+8.613 s** (1795942304 → 1795950917 = finished − 37 s): **cf CUỐI = 37 s, cf GỐC = 8.650 s — HAI CÁCH ĐỌC TRÁI NGƯỢC LẦN THỨ HAI LIÊN TIẾP** (#43 rồi #44 — F-214-T7-1).
- **CA #44: T7 ĐỀ XUẤT KHÔNG TÍNH** (tiền lệ (n1)-213: claimed cuối quyết; CA chỉ đứng khi CẢ HAI cách đọc đều ≥ ngưỡng). Phương án TÍNH theo cách đọc claimed gốc ghi rõ để parent phán §14.2-214: theo cách đọc claimed gốc, cf = 8.650 s ≥ 60 s → TÍNH. **Họ CA: cộng dồn 40 = 24S/11T/5F (nếu KHÔNG TÍNH) / 41 nếu TÍNH; cửa sổ 38/39.** F-214-T7-1 cảnh báo: nếu mẫu "claimed luôn được viết lại sát finished lúc timeout/finish" tiếp diễn, CA sẽ về cấu trúc không còn đếm được nữa — parent nên xem lại định nghĩa CA (giữ claimed cuối hay quay về claimed gốc) ở §14.2-214 hoặc đợt sau.
- **Run 225 (đợt 214, lượt này) RUNNING; dispatch +0 s** (started = sched = 1795952151, 11:35:51Z) — lần đầu dispatch đúng giờ tuyệt đối kể từ run 217; scheduler hồi phục sau khi run 224 SUCCEEDED (không còn timeout chặn hàng đợi). Chuỗi dispatch muộn 5 đợt (+53 → +358 → +499 → +943 → +952 s) ĐỨT. **Reboot #151 giữa đợt:** requeue +3.148 s → started viết lại, gen viết lại → `cron_boot_1ce96d6f…`; **claimed KHÔNG viết lại** (giữ 1795952151, snapshot cho T7-215). Timeout dự kiến ~14:35:51Z (= hạn cứng đợt) — T7-215 xác định.
- **(m) #151 THÔ = 0** (+54,273/+54,431/+54,588 — cả ba NGOÀI [33; 49,8], trên biên trên ~4,5 s; requeue muộn nhất từng ghi — F-214-T7-4). **THÔ 0 đầu tiên kể từ #144** — đứt chuỗi 6 THÔ 1 liên tiếp (#145–#150). FINAL #151 thuộc T2-215.
- **Cửa slot đợt 214 LÀNH HOÀN TOÀN:** HB 6/6 (**6× −316**, 0× −315 — mẫu −315 đợt 213 không lặp lại; **0 lần −320**), DR 3/3 (=sched), FP 3/3 (=sched). **Đề xuất chuỗi lành 9 → 10** (parent đã chấp nhận 8 → 9 ở (n)-213). FP-18 chạy TRÙNG 2 lần (2 run_id, cả hai succeeded — lần đầu tiên trong lịch sử FP; slot vẫn tính 1/1 — F-214-T7-2).
- **Max gap 1.579,834 s — nhịp HB → feed-pulse DƯỚI ngưỡng 1.580 s chỉ 0,166 s** (lần thứ năm liên tiếp nhịp này chạm ngưỡng: 210 dưới 0,172 s; 211 VƯỢT 3,050 s thành lặng giả; 212 dưới 0,223 s; 213 dưới 1,619 s; 214 dưới 0,166 s — **biên HẸP NHẤT từ trước** — F-214-T7-5). **KHÔNG phải OUTAGE** (dưới ngưỡng; scheduler sống khỏe cả hai đầu; eid liên tục). **0 OUTAGE mới; S12 = OUTAGE #10 đứng; tổng lặng 29/11 UTC = 0 s.** Gap reboot #151: 765,077 s (chứa reboot, không phải lặng). Events eid 12243–12289.
- F-214-T7-3: reboot #151 giết sleep của T7 (SIGTERM ~12:27Z, sau ~27 phút sleep) — lần thứ tư liên tiếp reboot giữa đợt giết sleep T7 (211: #147; 212: #148; 213: #150; 214: #151). T7 đọc lại toàn bộ sau reboot, không mất cửa sổ.

## §8. T56 — Infra/watcher (LIMITS 29.562 B, md5 `c94a74d8`)

- **Watcher-214 spawn 11:39:12Z (pid 144305)** — 201 s sau mốc mở đợt (brief tới 11:37:54Z → spawn sau 78 s). Khoảng không-watcher liên-đợt: **3.953 s (1h05m53s)** — từ poll cuối watcher-213 10:33:19Z tới START watcher-214 11:39:12Z. DÀI hơn đợt 213 (2.213 s) nhưng nguyên nhân khác hẳn: reboot #150 xảy ra 10:33:17Z, TRƯỚC khi đợt 214 mở 1h02m34s — không có luồng T56 nào tồn tại trong khoảng đó để spawn watcher; phần thuộc về T56-214 chỉ là 201 s. Không còn lỗi "brief giao muộn + W1a chặn" như đợt 213 (bài học (r)-213 đã được khắc phục ở khâu giao brief).
- **POSTBOOT #150 CÓ cờ** (poll0 11:39:12Z, mode replay-day-du, verify độc lập byte-identical md5 `31d7fb35`). **POSTBOOT #151 CÓ cờ** (poll0 12:32:55Z, mode replay-day-du, verify độc lập byte-identical md5 `22b7ec00`).
- **Reboot #151 giết watcher-214 (spawn 1); respawn 12:28:54Z (pid 2085)** — 60 s sau poll cuối spawn 1; khoảng không-watcher nội-đợt: 60 s. Replay #151 CHẠY THẬT, xong nhanh: dpkg.log 2 dòng lúc respawn → 1.510 dòng, md5 b370fce9, ổn định từ ~12:32:55Z; lists 3 → 37; gst_sys 0 → 269.
- **POSTBOOT #149/#148/#147/#146 — xác nhận lại (CÓ cờ, md5 KHỚP §14.2-213 (c)):** #149 `17f3254d`; #148 `ef91de5a`; #147 `2e2fa396`; #146 `72ff6679` (T56-214 đo lại trực tiếp trên đĩa 11:40Z). **Tổng boot không cờ GIỮ 35.**
- **Prune 86 ĐÃ CHẠY 12:42:17Z** (xóa cooldown-t8-round170, queue 76 → 75 file, gate đủ 3 điều kiện — kiểm lock trước khi prune theo (p1)-213). Đính chính (r)-213: mục tiêu t0-round171 là SAI — t8-round169 ĐÃ BỊ XÓA bởi prune 85 (09:50:05Z, đợt 213); prune 86 chỉ còn mục tiêu thật là t8-round170 (brief T56-214 đã ghi đúng).
- **Holder GIỮ 0; (A) GIỮ 59** (T56-214 không đề xuất +1). Trần inotify 63.737 KHÔNG ĐỔI. GST thư mục thật 269 plugin.
- **ENOSPC #151 = 10 @12:42:17Z (theo T56); #150 FINAL KHÔNG ĐẾM ĐƯỢC** (journal mất theo reboot #151 — xem §9). Đề xuất 60 → 61 (xem §9).
- **W1: T56 0 lần ghi CHỦ ĐỘNG trong cửa** (đối chiếu 2 phương pháp — xem §10 của T56; bài học F-213-T56-5 đã rút).
- **(q) của T56 SAI:** T56-214 §11 ghi "T10-214 trước 209 → sau 210; parent-214 trước 211 → sau 212" — **SAI** (đó là chuỗi của đợt 213 dịch sai một nấc). Chuỗi đúng xem §10: **T10-214 trước 212 → sau 213; parent-214 trước 213 → sau 214.** T10 không dùng số (q) của T56.

## §9. T9 — Headroom/E-247/B2 (LIMITS 24.945 B, md5 `6314ac17`)

- **E-247 VẪN MỞ: balloon GHIM CEIL trên #151 — 15 mẫu == CEIL LIÊN TIẾP, 1 run duy nhất 13:37:52–13:51:52Z, VẪN GHIM lúc đóng băng — nặng nhất từ trước** (vượt #150 đợt 213: 13 mẫu; #148: 12 mẫu, 6 run). Boot thứ ba chạm CEIL trong ba đợt liên tiếp (#148 đợt 212, #150 đợt 213, #151 đợt 214). Balloon leo từ 3.205.672 (12:44:49Z) lên CEIL trong ~53 phút, load1 ~0,02–0,14 suốt lúc leo và lúc ghim — balloon phồng KHÔNG do tải (host balloon driver), cùng mẫu #150 đợt 213. Sau khi chạm CEIL: **KHÔNG XẢ** — 15/15 mẫu ở đúng CEIL, avail 346.420–406.060 kB (RAM<512k: 15 mẫu, trùng run). **#150 đợt 214: 0 mẫu == CEIL trong 49 mẫu quan sát (KHÔNG ghim lại sau khi xả)** — nhưng pin đợt 213 trên #150 ĐÃ XẢ trước 11:39:30Z (khoảng mù 11:00:17Z → 11:39:30Z, 39m13s — thời điểm xả chính xác KHÔNG biết được); run ghim đợt 213 do đó dài ít nhất 13 mẫu, có thể dài hơn vào khoảng mù. **Chuỗi không-pin GIỮ 0.** Yêu cầu 3 boot sạch để đóng E-247: #150 đợt 214 KHÔNG được tính là boot sạch hoàn toàn (cửa mù 39m13s đầu đợt + chết giữa đợt — theo chuẩn (h)-212: #147 cũng không được tính là không-pin vì cửa mù 54 phút); #151 GHIM → không tính.
- **ENOSPC: #150 FINAL KHÔNG XÁC ĐỊNH** (journal #150 ĐÃ MẤT theo reboot #151 — list-boots chỉ còn #151; không đếm được tổng cuối. Số cuối BIẾT: T9 đo 29 @11:39:41Z; T56-214 đo 32 @11:41:56Z. Đuôi 11:41:56Z → 12:27:25Z (~45m29s) không kiểm chứng được — ước tính thô ~+39 dòng, KHÔNG phải số đo). **#151 = 64 @13:52:31Z** (cả hai grep khớp; dòng đầu 12:30:22Z = boot+2m57s — muộn nhất từ trước). **Chuỗi ENOSPC: đề xuất 60 → 61** (theo T56-214; cơ số 60 đã phán ở (l)-213; cả #150 và #151 đều có lỗi thật). Trần inotify 63.737 KHÔNG ĐỔI.
- **B2 #25 = 343 spike — CAO NHẤT TỪ TRƯỚC** (vượt 328 của #22 đợt 211; #24 đợt 213 là 321). Tổng 343 (204 trên #150, 139 trên #151), đầu 11:39:30Z, cuối 12:53:52Z. load1 max (b2watch) **11,14** @12:45:54Z (#151). 0 spike sau 12:53:52Z — load < 3,0 suốt ~59 phút cuối, kể cả toàn bộ lúc balloon ghim CEIL (13:37:52Z →). Top comm: chrome 118, hatch 69, MainThread 61, WebKitWebProces 36, ffmpeg 18, apt-get 15, dpkg 7. Đợt tải cao 12:44–12:47Z: 46 spike, load1 4,21–11,14 (đỉnh đợt).
- **Live-check #33 KHÔNG ĐẠT** (không quan sát được FIRE trong cửa). Cả 3 cửa: avail trong cửa max 2.336.248 kB (live, W1b 12:07:30Z) — xa dưới GUARD 6.291.456 kB; trigger=watch consec=0 cả hai sampler (133/133 mẫu); trigger log không tồn tại. Balloon chạm CEIL từ 13:37:52Z — NGOÀI mọi cửa W1 (cửa cuối đóng 12:15:59Z) — nên live-check #33 không bị ảnh hưởng.
- **Birefnet GIỮ lần 63** (0 thành công, không chạy mới). Reboot #151 giữa đợt giết daemon T9 lần thứ 3 liên tiếp; T9 khởi động lại sau reboot (mù sampler ~75 s theo reboot).
- **RAM min — ghi cả hai số, chờ parent phán (F-214-T9-6):** chính 301.684 kB (13:36:52Z) KHÔNG phá kỷ lục 301.032 kB đợt 212 (cao hơn 652 kB); live 300.704 kB (13:36:49Z) THẤP HƠN kỷ lục 301.032 kB đúng 328 kB. Kỷ lục 169.860 kB (đợt 210, do chẩn đoán tự gây ra) không bị phá.

## §10. T10 — Đếm độc lập (2 phương pháp, script viết mới)

- **Script (viết mới hoàn toàn, lưu tại `hidden_files/round214-t10/`):** `t10-214-count.py` (python) + `t10-214-xcheck.sh` (shell). Log xác minh: `count-py.log`, `count-sh.log`. Cả hai phương pháp dùng: per-file NUL split (không cat-merge — bài học đợt 199); sắp xếp file paths theo SỐ ĐỢT (sort số học — bài học đợt 211: glob lexicographic sai +154); chuẩn hóa prefix 29 ký tự (`/home/hatch/workspace/repo-1/`) vì paths trộn dạng tương đối + tuyệt đối (T9 tuyệt đối, còn lại tương đối; P3/T01/T7 paths gồm .done); global first-seen dedup (một đường chỉ tính là "file mới" ở đợt xuất hiện đầu tiên); test -f từng entry. Shell crosscheck `echo` sau mỗi file + đếm batch theo đợt + regex chính xác cho số đợt (bài học đợt 212).
- **Kết quả — hai phương pháp KHỚP TỪNG SỐ (đã gồm closing paths 6 entry — aggregate + .done T10 + 2 script + 2 log đếm):**
  - **Đợt 214: batch=13 entry=33 paths=33 new=30 missing=0.**
  - **Recheck 111–213: batch=1.069 entry=2.261 paths=1.880 new=1.677 missing=0 — KHỚP T10-213 TỪNG SỐ.**
  - **Lũy kế 111–214: batch=1.082 entry=2.294 paths=1.910 new=1.707 missing=0.**
  - **Chờ push 204–214: batch=145 entry=366 paths=326 new=300 missing=0.**
  - **Tổng 1–214: batch=1.730 entry=8.164 paths=4.690 new=4.690 missing=0.**
- **3 đường đợt 214 KHÔNG phải file mới** (đã xuất hiện trước đó — global first-seen): `apps/web/src/lib/reverseAudioWiring.ts` (lần đầu đợt 192), `apps/web/src/lib/reverseAudio207P3.test.ts` (lần đầu đợt 207), `PHASE9_GAP_ANALYSIS.md` (lần đầu đợt 59). 33 entry = 33 đường phân biệt, 30 mới.
- **(q): T10-214 trước 212 → sau 213 (lần thứ 213 liên tiếp); điều phối-214 = 214; parent-214 trước 213 → sau 214.** (Căn cứ (q)-213: T10-213 trước 208 → sau 209; điều phối-213 = 210; parent-213 trước 210 → sau 211.) **Đính chính (q) của T56-214** (ghi "T10-214 trước 209 → sau 210" — SAI, xem §8).
- **Xác minh cờ trên đĩa (T10-214, lúc đóng):** mọi LIMITS md5/size khớp brief điều phối (xem §1); GAP 2.739 dòng / 1.383.671 B / `123c0ffa`; aggregate-213 59.278 B / `c938be81` không đổi; T4 .done 1.500 B, 12:24Z TỒN TẠI (đính chính tiền đề gate của T8, xem §5). T10 KHÔNG sửa aggregate-213, GAP, MEMORY.md; KHÔNG viết §14.2.

## §11. GAP (T01-214)

- **GAP §141 (đợt 213) ĐÃ VIẾT THẬT bởi T01-214:** GAP 2.729 dòng / 1.364.787 B / `48c11931` → **2.739 dòng / 1.383.671 B / `123c0ffa`** (§141 dòng 2731; +10 dòng, +18.884 B; tổng số mục `## §`: 73 → 74). Paths `phase9-round214-t01-boot.txt` 3 entry (LIMITS + .done + GAP).
- **§138/§139/§140 kiểm đúng, không sửa.**
- **§142 (đợt 214) do T01-215 viết sau khi parent phán §14.2-214.**

## §12. Hồ sơ nguồn gốc — §14.2-213 SẠCH lần 15 (đã ngã ngũ)

### 12.1. Nguồn quyết đợt 214 — chuỗi B THẬT (đã ngã ngũ từ đợt 211/212/213)

- §14.2-213 (59.278 B, md5 `c938be81`, đủ 26 bullet (a)–(r), viết trước khi đợt 214 mở) là quyết thật của parent (viết trực tiếp, lượt handoff 18:15 +07 29/11/2026, run 224). T01/T2/T4/T5/T56/T7/T8/T9/P1/P2/P3/P4 đều tự xác minh trên đĩa khớp điều phối.
- **§14.2-213 ĐƯỢC ĐIỀN TRƯỚC KHI ĐỢT 214 MỞ** (không phải trong lúc đợt 214 đang chạy — khác đợt 213, khi §14.2-212 được điền 09:04:35Z trong lúc các luồng đang chạy). T8 kiểm live ~11:38Z tới ~13:25Z: aggregate-213 không đổi. T4 kiểm 12:22Z: aggregate VẪN 59.278 B / `c938be81`. **Không có sóng viết lại nào trong đợt 214.**
- **Tổng điền sẵn GIỮ 23; đợt sạch = 15** (179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 206, 210, 211, 212, 213). §14.2-214 do T10-214 ĐỂ TRỐNG HOÀN TOÀN; sạch hay điền sẵn của đợt 214 do T10-215/main agent xác định ở lượt sau.

### 12.2. Lịch sử điền sẵn / sạch (đứng yên)

- Điền sẵn: 23 lần (144, 145, 166, 169–178, 180, 181, 182, 184, 185; đợt 186/187 nguồn gốc chưa ngã ngũ — KHÔNG đếm; các đợt 188–190, 192–194, 196, 200, 201, 205, 207–209 xem nhật ký ngày).
- Sạch: 15 lần (179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 206, 210, 211, 212, 213).

## §13. Bất thường + W1 + phương pháp (T10)

### 13.1. Bất thường (anomalies)

1. **P3 LIMITS bản đầu BỊ CẮT CỤT** (18.272 B / `aea4a065`, thiếu §11–§14, ~3.881 ký tự — P4 phát hiện). P3 đã nối lại đầy đủ (26.881 B / `74818d18`, 184 dòng, đủ §1–§14); T10 dùng bản sửa lại. Các luồng sau: kiểm LIMITS đủ § trước khi ghi .done.
2. **Tiền đề gate của T8 SAI:** T8 ghi "T4.done vắng do reboot" — .done T4 VẪN TỒN TẠI (1.500 B, 12:24Z; LIMITS T4 md5 không đổi). Waiter-2 của T8 (12:29:36Z–13:23:55Z) báo t4=0 suốt — có thể waiter kiểm một marker/đường khác với file .done trên đĩa. Parent phán gate đợt này (xem §14.1(g1)).
3. **Pass b boot chưa ngã ngũ (P4 §10):** kết luận 12:27:53Z, 28 s SAU btime #151; P3 + driver ghi pass b chạy trên #150. P4 nghiêng về bước nhảy đồng hồ ~29 s lúc reboot. Chờ parent phán.
4. **(q) của T56 SAI** ("T10-214 trước 209 → sau 210") — chuỗi đúng xem §10.
5. **T7/T9 đóng sau hạn cờ (~14:00Z) nhưng trong hạn cứng:** T9 14:03Z, T7 14:14Z. T10 đóng ~14:28Z, trong hạn cứng 14:35:51Z.
6. **ENOSPC #150 FINAL KHÔNG ĐẾM ĐƯỢC** (journal mất theo reboot #151) — lần đầu một FINAL ENOSPC không đếm được; chỉ còn số cuối biết (T9: 29 @11:39:41Z; T56: 32 @11:41:56Z).
7. **RAM min hai số khác nhau (F-214-T9-6):** chính 301.684 kB vs live 300.704 kB — chờ parent phán kỷ lục nào tính (xem §9).
8. **T8 LIMITS ghi "KHÔNG có script giả mạo parent mới" + "KHÔNG có thư mục round214-fabricated-*"** (kiểm 13:25Z) — ghi nhận, T10 không kiểm lại độc lập mục này.

### 13.2. W1 — cửa yên (quyết ở §14.1(p1)/(p2))

- **Nguồn chuẩn thời gian cửa:** windows.md của T4; T9 quét mtime độc lập làm đối chiếu. T10 ghi đầy đủ bằng chứng cả hai phía, KHÔNG tự phán thay parent.
- **W1a 12:01:54–12:05:32Z: SẠCH** (0 file). **W1b 12:07:33–12:12:33Z: 1 file** — build-loop-log.md (F-214-T4-5, file evidence/log, theo (p2) KHÔNG TÍNH VI PHẠM). **W1c 12:12:58–12:16:03Z: SẠCH.**
- **T8: 0 lần ghi trong cửa W1** (92 dòng waiter, 0 dòng trong 3 cửa; F-213-T8-1 KHÔNG LẶP LẠI).
- **T56: 0 lần ghi CHỦ ĐỘNG trong cửa** (đối chiếu 2 phương pháp; F-213-T56-5 đã rút bài học).
- **P3/P4: không vi phạm W1 mới được ghi nhận** (P4: không lặp lại mẫu tsc trong cửa đợt 213; P3 theo LIMITS §11 bản sửa lại).
- **Sự kiện trong cửa (ghi, không phán):** build-loop-log.md trong W1b (F-214-T4-5) — file evidence/log KHÔNG TÍNH VI PHẠM theo tiền lệ (p2) (F-209-T10-1, F-211-T10-10/-13, (p)-204..208); log daemon của T9 + autotrigger trong các cửa.
- **Chuỗi 0 vi phạm GIỮ 0** (đã 0 từ trước).

### 13.3. Phương pháp đếm (T10)

- Xem §10. Đếm batch theo file paths (mỗi file = 1 batch); entry = tổng số mục NUL trong các file paths của đợt; đường = số đường dẫn phân biệt sau chuẩn hóa prefix; file mới = đường xuất hiện lần đầu ở đợt đó (global first-seen). 0 thiếu = mọi entry tồn tại trên đĩa (test -f; đường tương đối resolve từ repo root; đường tuyệt đối kiểm trực tiếp).
- Bài học đứng áp dụng đợt này: sort theo SỐ ĐỢT (đợt 211); per-file NUL split (đợt 199); chuẩn hóa prefix 29 ký tự (F-211-T10-1); shell crosscheck echo sau mỗi file + đếm batch theo đợt + regex chính xác số đợt (đợt 212); kiểm W1 gate tươi ngay trước mỗi lần ghi (F-212-T01b-7, F-213-P4-1); kiểm LIMITS đủ § trước khi ghi .done (bài học mới đợt 214 — P3 cắt cụt).

## §14. Quyết cho parent

### §14.1. Quyết ĐỀ XUẤT của T10-214 (parent phán cuối)

(a) **Verdict đợt 214: CHẤP NHẬN CÓ ĐIỀU KIỆN.** 12/12 cờ + đóng sổ; 13 batch / 33 entry / 33 đường dẫn / 30 file mới. Tiến độ sản phẩm: solo render 12/12 + dry-run 15/15, nợ đuôi 24/243 đã xác định nguyên nhân (notch H3 16/24, PSOLA 8/24); sàn J 15 s lên production, J live 30/30, offline 0/108; parity preview↔render bằng media thật ≤0,068 dB; N2a lần 18 vẫn chưa (quyết (j2)); drift thử 1/5 (quyết (j3)). Điều kiện: F-214-T4-3 chờ quyết (i)/(ii); FINAL #149 chờ quyết về phương pháp envelope; CA #44 chờ quyết; gate T8 chờ phán; W1 sạch (quyết (p1)).

(b) **FULL PASS: KHÔNG CÓ** (theo định nghĩa 5 chân đợt 195 — parity 55/56 ✗, harness T8 4/6 ✗, yên #82 0/1 ✗ theo (i) fail-closed, O8 3/3 ✓, live-check #33 ✗); **chuỗi GIỮ 0.** (Ghi rõ: nếu parent chọn (ii) cho F-214-T4-3 thì chân yên đổi thành 1/2 — parent phán.)

(c) **POSTBOOT: #146/#147/#148/#149/#150/#151 đều CÓ cờ; tổng boot-không-cờ VẪN 35.** #146 poll1 03:04:25Z md5 `72ff6679`; #147 poll0 05:03:43Z md5 `2e2fa396`; #148 poll0 06:35:48Z md5 `ef91de5a`; #149 poll0 09:09:30Z md5 `17f3254d`; #150 poll0 11:39:12Z md5 `31d7fb35` (verify độc lập byte-identical); #151 poll0 12:32:55Z md5 `22b7ec00` (verify độc lập byte-identical).

(d1) **P1 gap 2,73 dB KHÔNG ĐỔI** (float==float với 213; 0 field diff trên 243 khung × 2 đường × 12 trường). Nợ đuôi 24/243: notch H3 gây 16/24, 8/24 còn lại là đặc tính two-stage PSOLA — GIỮ sang 215 với chẩn đoán chính xác, KHÔNG kẹp depth, KHÔNG sửa code ship. P1-215: solo render tiếp + nợ đuôi 8/24 PSOLA.
(d2) **Parity preview↔render bằng media thật ≤0,068 dB (P2-214). F-214-P2-1: mono +3,01 dB KHÔNG tái hiện khi phát thật** (max +1,97 dB, 1 bin) — giới hạn đợt 213 là artefact phép đo tổng hợp. P2-215: theo dõi parity bằng media thật tiếp.

(e) **Boot #150 ĐỀ XUẤT XÁC NHẬN, marker 96 → 97** (T01 đề xuất, 12 nguồn độc lập). **#149 ĐÃ XÁC NHẬN** (marker 95 → 96 theo (e)-213). **#151 MỚI** (btime 12:27:25Z; #150 chết ~12:27:25Z, sống 1h54m08s — ngắn nhất kể từ #148) — survey thuộc T01-215.

(f) **(m) FINAL #149 = 1 (DƯƠNG, robust MẠNH — đề xuất, TRÊN HIỆU CHUẨN TƯƠI; envelope trần KHÔNG đủ kết luận — lần đầu tiên). Điều kiện: nếu parent chỉ chấp nhận envelope trần thì FINAL #149 KHÔNG XÁC ĐỊNH (không phải 0). FINAL #150 = 1 (DƯƠNG, robust MẠNH — cả envelope lẫn hiệu chuẩn tươi). n 69/79 → 71/81 ĐIỀU KIỆN** (chờ FINAL #149 = #150 = 1 được chấp nhận ở §14.2-214). **(m) #56 attempt 56: +0, tổng GIỮ 222 ĐIỀU KIỆN.** Cửa [33;49,8] KHÔNG nới. EPERM #133 wave OFF; mù #57: 144 jump, 0 REAL.

(g1) **Harness 4/6 — chuỗi 6/6: GIỮ 6** (tiền lệ (g1)-209: đợt không 6/6 thì chuỗi ĐỨNG YÊN, không về 0). Kẹt #35 (WebKit 85m4, V2 bắt live @140 s, chữ ký H3 WebKitGTK treo, cùng họ kẹt #33/#34, call-site thứ ba waitForPlaySync P3). E4 FAIL WebKit 84l10 (lần 2 sau 201) — T8 không phán flake hay lỗi thật, chờ parent/T10. 84l10 WebKit PASS GIỮ 9; 86n2-P1 WebKit PASS 33 → 34 (đề xuất). **Gate: T8 ghi "KHÔNG GATE-FOUND (T4.done vắng do reboot)" là SAI — T4 .done VẪN TỒN TẠI (1.500 B, 12:24Z); parent phán gate đợt này có tính là hợp lệ không** (cơ sở thực chất T8 nêu vẫn đứng trên đĩa — xem §5).
(g2) **B1 live 1 trigger (kẹt #35) → đợt KHÔNG sạch, chuỗi live sạch GIỮ 8; B2 GIỮ 9** (kẹt #35 trong vùng B2 theo định nghĩa mới tại T8 §C3 — waitForPlaySync P3 là tag HB128 trong lúc chạy harness; KHÔNG lên 10).

(h) **E-247 VẪN MỞ; balloon GHIM CEIL trên #151** (15 mẫu == CEIL liên tiếp, 1 run 13:37:52–13:51:52Z, VẪN GHIM lúc đóng băng — nặng nhất từ trước; boot thứ ba chạm CEIL trong ba đợt liên tiếp). #150 đợt 214 KHÔNG ghim (0 mẫu == CEIL trong 49 mẫu) nhưng KHÔNG được tính là boot sạch hoàn toàn (cửa mù 39m13s đầu đợt + chết giữa đợt). **Chuỗi không-pin GIỮ 0.** Birefnet GIỮ lần 63 (0 thành công).

(i) **Holder GIỮ 0; (A) GIỮ 59** (T56-214 không đề xuất +1; +1 đòi chạy lại sạch 120/120 theo tiền lệ 211 — không có đợt này).

(j1) **V5 VẪN SỐNG: 14/14, 0 FP** (V2 9/9 + V4 5/5; kẹt #34 đã vào corpus V2; hồi quy 76/76; 59 log sạch).
(j2) **N2a VẪN CHƯA, lần thứ 18.** Harness 55/56 ×3 (chỉ N2a).
(j3) **Luật cụm drift — đợt thử 1/3: 1/5 ĐẠT theo ngưỡng thử ≤15 (chỉ a; long 30, b 16, c 17, d 27; tổng 103) — TỆ HƠN đường cơ sở 3/5 đợt 213.** Luật cũ (≥1 cụm = CHƯA) giữ làm dự phòng: 0/5. Parent quyết: (i) TIẾP TỤC đợt thử (214–216) hay (ii) xem lại ngưỡng sau 1 đợt thử tệ hơn cơ sở. P3/P4 ghi cả hai cách như đợt 213.
(j4) **N11b: phân phối n=9 (ĐƠN VỊ GIÂY — đính chính nhãn "ms" sai đứng từ đợt 212); ĐẠT 7/9; median 2,592; mean 3,763** (P4 đính chính mean 3,430 của P3 là SAI; ca biên J15 nhỏ nhất là 211-c #2, không phải ca đợt 213).

(k) **GST: nợ thí nghiệm ĐÃ TRẢ, nợ nay 0** ((k)-208 THẬT đã xác nhận đợt 212; không còn nợ). GST thư mục thật 269 .so. Replay #150 chạy thật (172/173 intent) — boot replay thứ ba liên tiếp (#147, #149, #150). **Đính chính (r)-213:** mục tiêu prune 86 chỉ còn t8-round170 (t8-round169 đã bị xóa bởi prune 85).

(l) **ENOSPC 60 → 61 (đề xuất; T56 + T9 độc lập cùng đề xuất).** #150 FINAL KHÔNG XÁC ĐỊNH (journal mất theo reboot #151 — lần đầu; số cuối biết: T9 29 @11:39:41Z, T56 32 @11:41:56Z); #151 = 64 @13:52:31Z (dòng đầu boot+2m57s — muộn nhất từ trước). Trần inotify 63.737 KHÔNG ĐỔI. **RAM min hai số (F-214-T9-6): chính 301.684 kB vs live 300.704 kB — parent phán kỷ lục nào tính.**

(m) **Yên #82 0/1 HỢP LỆ (fail-closed, theo (i))** (attempt1 65,0 ms KHÔNG HỢP LỆ do LOP B; attempt2 wedged 17/20; attempt3 20/20 pass nhưng exit 2 — F-214-T4-3 chờ parent phán (i)/(ii)). **P3' GIỮ 59.** Chuỗi median n=54, mean 47,8 không đổi (theo (i); nếu parent chọn (ii) thì n=55, mean ~47,6). Chuỗi 0 lượt hợp lệ LẶP LẠI LẦN THỨ 2. **B2 #25: 343 spike — CAO NHẤT TỪ TRƯỚC** (vượt 328 của #22); load1 max 11,14. **Live-check #33 KHÔNG ĐẠT. (m) #56 attempt 56: +0, tổng GIỮ 222 ĐIỀU KIỆN.**

(n) **Run 224 SUCCEEDED 11:15:54Z (eid 12249); run 225 ĐANG CHẠY** (dispatch +0 s — lần đầu đúng giờ tuyệt đối kể từ run 217; requeue sau #151 +3.148 s, claimed KHÔNG viết lại — 1795952151, snapshot cho T7-215; timeout dự kiến ~14:35:51Z). **SUCCEEDED 0 → 1 (đề xuất)** — lần đầu kể từ run 218; chuỗi 4 TIMEOUT liên tiếp (220–223) ĐỨT. **Chuỗi slot lành 9 → 10 (đề xuất)** (HB 6/6; DR 3/3; FP 3/3; 0× −320). Max gap 1.579,834 s (HB → FP-20, dưới ngưỡng 1.580 s chỉ 0,166 s — lần thứ 5 liên tiếp chạm ngưỡng, biên HẸP NHẤT từ trước — F-214-T7-5); 0 lặng thật; 0 OUTAGE mới; S12 = OUTAGE #10 đứng; tổng lặng 29/11 UTC = 0 s.
(n1) **CA #44: T7 ĐỀ XUẤT KHÔNG TÍNH** (F-214-T7-1 — lần thứ hai liên tiếp hai cách đọc trái ngược: cf CUỐI 37 s < 60 s vs cf GỐC 8.650 s ≥ 60 s). **Họ CA: cộng dồn 40 = 24S/11T/5F (nếu KHÔNG TÍNH) / 41 nếu TÍNH; cửa sổ 38/39.** Parent phán ở §14.2-214; T7 nêu thêm: nếu mẫu claimed viết lại sát finished tiếp diễn thì xem lại định nghĩa CA.

(o1) **N11b n=9, ĐẠT 7/9 (lấy số P4). Kết luận (o1)-209 ĐỨNG YÊN VÀ MẠNH HƠN:** tải ~1 KHÔNG bảo đảm decode nhanh.
(o2) **R2' (J15): sàn 15 s ĐÃ LÊN production; J live 30/30, 0 trượt; J15 offline 0/108, biên 3,391 s.** Không có trường hợp phân biệt nào trong đợt 214 (decode-sau lớn nhất 12,301 s < 15 s). Hệ số 3× GIỮ NGUYÊN. Vạch cảnh báo tiếp theo: vọt >7,5× (theo (o2)-213). P3-215 tiếp tục tìm nguyên nhân partial-decode chậm + theo dõi tỉ lệ vọt. Drift thử 1/5 (xem (j3)); PFR 0/79.

(p1) **W1 — parent phán từng sự kiện (xem §13.2):**
- **W1a SẠCH; W1b 1 file log P3 (F-214-T4-5 — file evidence/log, theo (p2) KHÔNG TÍNH VI PHẠM); W1c SẠCH.**
- **T8: 0 lần ghi trong cửa W1** — F-213-T8-1 KHÔNG LẶP LẠI.
- **T56: 0 lần ghi CHỦ ĐỘNG trong cửa** (đối chiếu 2 phương pháp).
- **P3/P4: không vi phạm W1 mới** (P4 không lặp lại mẫu tsc trong cửa đợt 213).
- **Chuỗi 0 vi phạm GIỮ 0** (đã 0 từ trước).
(p2) **File evidence/log KHÔNG TÍNH VI PHẠM** (tiền lệ F-209-T10-1, F-211-T10-10/-13, (p)-204..208): build-loop-log.md trong W1b (F-214-T4-5); log daemon của T9 + autotrigger trong các cửa.

(q) **Đếm đợt 214 (T10-214, 2 phương pháp độc lập, script viết mới — xem §10): đợt 214 = 13/33/33/30; lũy kế 111–214 = 1.082/2.294/1.910/1.707; chờ push 204–214 = 145/366/326/300; tổng 1–214 = 1.730/8.164/4.690/4.690; 0 thiếu** (khớp T10-214 từng số, cả hai phương pháp; recheck 111–213 khớp T10-213 từng số). **T10-214 trước 212 → sau 213 (lần thứ 213 liên tiếp); điều phối-214 = 214; parent-214 trước 213 → sau 214.** Tổng điền sẵn GIỮ 23; đợt sạch = 15 (179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 206, 210, 211, 212, 213) — §14.2-214 do T10-214 ĐỂ TRỐNG; sạch hay điền sẵn của đợt 214 do T10-215/main agent xác định ở lượt sau.

(r) **Phân công đợt 215:**
- T01-215: survey #151 + GAP §142 (sau khi parent phán §14.2-214).
- T2-215: FINAL #151 + (m) #56 attempt 57 + mù #58 + EPERM #134.
- T4-215: yên #83 trên #151 + xử lý hệ quả F-214-T4-3 theo hướng parent chọn.
- T7-215: verdict run 225 + CA #45 + đối chiếu (m) #151 FINAL + xem lại ngưỡng gap HB → feed-pulse nếu vượt (F-214-T7-5).
- T8-215: harness 6/6 + O8 + V5 trên #151 (kẹt #35 theo dõi; bổ sung kẹt #35 vào corpus V2; phân tích E4 FAIL WebKit 84l10).
- T9-215: B2 #26 + live-check #34 + E-247 watch trên #151 (ghim CEIL có tiếp diễn?) + ENOSPC #151 FINAL.
- T56-215: watcher-215 + POSTBOOT #151 + prune 87.
- P1-215: solo render tiếp + nợ đuôi 8/24 PSOLA.
- P2-215: parity bằng media thật tiếp + theo dõi mono.
- P3-215: J15 tiếp + nguyên nhân partial-decode chậm + theo dõi tỉ lệ vọt (vạch >7,5×).
- P4-215: harness + N2a lần 19 + luật cụm drift đợt thử 2/3 + xác định boot pass b nếu còn treo.
- T5-215: fold ledger + replay #151.
- T10-215: đóng sổ đợt 215 (§14.2 để trống; .done viết SAU khi LIMITS đóng băng; kiểm LIMITS đủ § trước khi ghi .done).

### §14.2. Quyết của parent (parent viết trực tiếp, lượt handoff 21:35 +07 29/11/2026, run 225)
- **(a) Verdict đợt 214: CHẤP NHẬN CÓ ĐIỀU KIỆN.** 12/12 cờ + đóng sổ; 13 batch / 33 entry / 33 đường dẫn / 30 file mới. Tiến độ sản phẩm: solo render 12/12 + dry-run 15/15, nợ đuôi 24/243 đã xác định nguyên nhân bằng đối chứng (notch H3 16/24, PSOLA 8/24); sàn J 15 s đã lên production, J live 30/30, offline 0/108; parity preview↔render bằng media thật ≤0,068 dB; N2a lần 18 vẫn chưa (quyết (j2)); drift thử 1/5 (quyết (j3)). Điều kiện: F-214-T4-3 đã quyết ở đây (i) fail-closed; FINAL #149 đã quyết ở đây (chấp nhận hiệu chuẩn tươi); CA #44 đã quyết ở đây (KHÔNG TÍNH); gate T8 đã phán ở đây (tính là hợp lệ); boot pass b đã phán ở đây (#150); luật cụm drift TIẾP TỤC thử; chuỗi 0 vi phạm đính chính 0 → 1 (xem (p1)).
- **(b) FULL PASS: KHÔNG CÓ** (theo định nghĩa 5 chân đợt 195 — parity 55/56 ✗, harness T8 4/6 ✗, yên #82 0/1 ✗ theo (i) fail-closed, O8 3/3 ✓, live-check #33 ✗); **chuỗi GIỮ 0.** (Ghi rõ: dù parent có chọn (ii) cho F-214-T4-3 thì chân yên đổi thành 1/2, FULL PASS vẫn KHÔNG vì các chân khác rớt.)
- **(c) POSTBOOT: #146/#147/#148/#149/#150/#151 đều CÓ cờ; tổng boot-không-cờ VẪN 35.** #146 poll1 03:04:25Z md5 `72ff6679`; #147 poll0 05:03:43Z md5 `2e2fa396`; #148 poll0 06:35:48Z md5 `ef91de5a`; #149 poll0 09:09:30Z md5 `17f3254d`; #150 poll0 11:39:12Z md5 `31d7fb35` (verify độc lập byte-identical); #151 poll0 12:32:55Z md5 `22b7ec00` (verify độc lập byte-identical).
- **(d1) P1 gap 2,73 dB KHÔNG ĐỔI** (float==float với 213; 0 field diff trên 243 khung × 2 đường × 12 trường). Nợ đuôi 24/243 **ĐÃ XÁC ĐỊNH NGUYÊN NHÂN BẰNG ĐỐI CHỨNG:** notch H3 gây 16/24, 8/24 còn lại là đặc tính two-stage PSOLA (6/8 cũng là tail ở worklet), KHÔNG phải lỗi code mới; **KHÔNG sửa code ship, KHÔNG kẹp depth** (tắt notch thì median vọt +11,86 dB — tệ hơn nhiều). Nợ đuôi GIỮ sang 215 với chẩn đoán chính xác (8/24 PSOLA). P1-215: solo render tiếp + nợ đuôi 8/24 PSOLA.
- **(d2) Parity preview↔render bằng media thật ≤0,068 dB (P2-214). F-214-P2-1: mono +3,01 dB KHÔNG tái hiện khi phát thật** (đo được chỉ +1,97 dB trên mức khóa, mp3, 1 bin 170–250 ms, và +0,39 dB ở các bin khác) — giới hạn đợt 213 là artefact của phép đo tổng hợp, không phải hành vi phát thật. P2-215: theo dõi parity bằng media thật tiếp + mono.
- **(e) Boot #150 XÁC NHẬN, marker 96 → 97** (T01 đề xuất, 12 nguồn độc lập). **#149 ĐÃ XÁC NHẬN** (marker 95 → 96 theo (e)-213). **#151 MỚI** (btime 12:27:25Z; #150 chết ~12:27:25Z, sống 1h54m08s — ngắn nhất kể từ #148) — survey thuộc T01-215.
- **(f) (m) FINAL #149 = 1 (DƯƠNG, robust MẠNH — CHẤP NHẬN hiệu chuẩn tươi; lần đầu tiên envelope trần KHÔNG đủ kết luận).** Envelope trần cho requeue E ∈ [32,772; 36,412] (DƯỚI 33 tới 0,228 s), dispatched [32,908; 36,548] (DƯỚI 33 tới 0,092 s) — chỉ reattached [33,083; 36,723] trong cửa (biên 0,083 s). Hiệu chuẩn tươi trên #149 (T2-213 đo 09:12:57Z, n=15) cho E requeue [34,816; 34,902], dispatched [34,952; 35,038], reattached [35,127; 35,213] — tất cả TRONG [33; 49,8], biên ≥1,815 s (≥1,315 s kể cả trôi ±0,5 s trong 40 phút). Hiệu chuẩn là phép đo trực tiếp (n=15) trên cùng boot #149, không phải suy từ boot khác; giá trị THÔ (+36,282/+36,418/+36,593) nằm trong cửa và khớp hiệu chuẩn; T7 đối chiếu khớp T2 từng số. **FINAL #150 = 1 (DƯƠNG, robust MẠNH — cả envelope lẫn hiệu chuẩn tươi đều MẠNH:** envelope requeue [35,410; 39,050], dispatched [35,546; 39,186], reattached [35,656; 39,296] — tất cả TRONG, biên ≥2,410 s). **n 69/79 → 71/81. (m) #56 attempt 56: +0, tổng GIỮ 222 ĐIỀU KIỆN.** Cửa [33; 49,8] KHÔNG nới. EPERM #133 wave OFF; mù #57: 144 jump, 0 REAL. **(m) #151 RAW = 0** (+54,273/+54,431/+54,588 — cả ba NGOÀI [33; 49,8], trên biên trên ~4,5 s; requeue muộn nhất từng ghi — F-214-T7-4). **THÔ 0 đầu tiên kể từ #144** — đứt chuỗi 6 THÔ 1 liên tiếp (#145–#150). FINAL #151 thuộc T2-215.
- **(g1) Harness 4/6 — chuỗi 6/6: GIỮ 6** (tiền lệ (g1)-209: đợt không 6/6 thì chuỗi ĐỨNG YÊN, không về 0). Kẹt #35 (WebKit 85m4, V2 bắt live @140 s, chữ ký H3 WebKitGTK treo, cùng họ kẹt #33/#34, call-site thứ ba waitForPlaySync P3). E4 FAIL WebKit 84l10 (lần 2 sau 201): **CHƯA NGÃ NGŨ** — chưa xác định là flake hay lỗi thật; T8-215 phân tích. 84l10 WebKit PASS GIỮ 9 (đợt này FAIL, không tăng); 86n2-P1 WebKit PASS 33 → 34. **Gate: TÍNH LÀ HỢP LỆ (GATE-FOUND về thực chất).** Tiền đề của T8 ("T4.done vắng do reboot") là **SAI về thực tế** — T4 .done VẪN TỒN TẠI (1.500 B, 12:24Z — sau khi LIMITS T4 đóng băng 12:23Z, trước reboot 12:27:25Z; LIMITS T4 md5 không đổi `ea1f80ab`). Nhưng các điều kiện thực chất của gate đều thỏa và đã xác minh trên đĩa: (1) LIMITS T4 đã đóng băng (yên #82 0/1, ngân sách 3/3 dùng hết, không còn attempt live); (2) 0 W1 mở; (3) vite lock TRỐNG lúc 12:43:04Z; (4) POSTBOOT #151 = 1 (12:32:55Z); (5) selfcheck #2 trên #151: libs 6/6 + debroot 269 plugin. Lỗi waiter-2 (báo t4=0 suốt 12:29:36Z–13:23:55Z — có thể kiểm một marker/đường khác với file .done trên đĩa) là lỗi công cụ, không phải lỗi gate — kết quả harness đứng. **T8-215 phải sửa waiter kiểm đúng đường .done thật (`docs/PHASE9_ROUND214_T4_LIMITS.md.done`) và đối chiếu với đĩa trước lần chạy harness sau.**
- **(g2) B1 live 1 trigger (kẹt #35) → đợt KHÔNG sạch, chuỗi live sạch GIỮ 8; B2 GIỮ 9** (kẹt #35 trong vùng B2 theo định nghĩa mới tại T8 §C3 — waitForPlaySync P3 là tag HB128 trong lúc chạy harness; KHÔNG lên 10). Định nghĩa vùng B2 của T8-214 nay là định nghĩa đứng (theo (g2)-213).
- **(h) E-247 VẪN MỞ; balloon GHIM CEIL trên #151** (15 mẫu == CEIL liên tiếp, 1 run duy nhất 13:37:52–13:51:52Z, VẪN GHIM lúc đóng băng — nặng nhất từ trước; boot thứ ba chạm CEIL trong ba đợt liên tiếp). #150 đợt 214 KHÔNG ghim (0 mẫu == CEIL trong 49 mẫu) nhưng KHÔNG được tính là boot sạch hoàn toàn (cửa mù 39m13s đầu đợt + chết giữa đợt — theo chuẩn (h)-212: #147 cũng không được tính là không-pin vì cửa mù 54 phút). **Chuỗi không-pin GIỮ 0.** Birefnet GIỮ lần 63 (0 thành công, không chạy mới).
- **(i) Holder GIỮ 0; (A) GIỮ 59** (T56-214 không đề xuất +1; +1 đòi chạy lại sạch 120/120 theo tiền lệ 211 — không có đợt này).
- **(j1) V5 VẪN SỐNG: 14/14, 0 FP** (V2 9/9 + V4 5/5; kẹt #34 đã vào corpus V2; hồi quy 76/76; 59 log sạch).
- **(j2) N2a VẪN CHƯA, lần thứ 18.** Harness 55/56 ×3 (chỉ N2a).
- **(j3) Luật cụm drift — đợt thử 1/3: 1/5 ĐẠT theo ngưỡng thử ≤15 (chỉ a; long 30, b 16, c 17, d 27; tổng 103) — TỆ HƠN đường cơ sở 3/5 đợt 213.** Luật cũ (≥1 cụm = CHƯA) giữ làm dự phòng: 0/5. **Parent quyết: (i) TIẾP TỤC đợt thử (214–216) như đã định, xem lại sau đợt 216.** Một đợt chưa đủ để phán một đợt thử 3 đợt — đợt thử đã định rõ 3 đợt với xem lại sau. Ngưỡng đang phân biệt đúng như thiết kế (đợt 212: 4/4, đợt 213: 3/5, đợt 214: 1/5); drift đợt 214 thật sự tệ hơn (tổng 103 cụm vs 86 đợt 213; drift lớn nhất +1,615 s ở pass d idx 1991 — lần đầu drift >1 s trong tập MOVING). Bỏ thử sau một đợt tệ sẽ phí thiết kế đợt thử. P3/P4 ghi cả hai cách như đợt 213.
- **(j4) N11b: phân phối n=9 (ĐƠN VỊ GIÂY — đính chính nhãn "ms" sai đứng từ đợt 212; các giá trị là giây: 1,296 / 2,193 / 2,473 / 2,475 / 2,592 / 2,610 / 4,621 / 6,734 / 8,874); ĐẠT 7/9; median 2,592 s; mean 3,763 s** (lấy số P4 — mean 3,430 của P3 là **SAI**, đúng là 3,763, tổng 33,868/9; ca biên J15 nhỏ nhất P3 ghi "một ca đợt 213" là **SAI** — đúng là 211-c #2).
- **(k) GST: nợ thí nghiệm ĐÃ TRẢ, nợ nay 0** ((k)-208 THẬT đã xác nhận đợt 212; không còn nợ). GST thư mục thật 269 .so. Replay #150 chạy thật (172/173 intent) — boot replay thứ ba liên tiếp (#147, #149, #150). **Đính chính (r)-213: mục tiêu prune 86 chỉ còn t8-round170** (t8-round169 đã bị xóa bởi prune 85).
- **(l) ENOSPC 60 → 61** (T56 + T9 độc lập cùng đề xuất). #150 FINAL KHÔNG XÁC ĐỊNH (journal mất theo reboot #151 — lần đầu một FINAL ENOSPC không đếm được; số cuối biết: T9 29 @11:39:41Z, T56 32 @11:41:56Z; đuôi 11:41:56Z → 12:27:25Z (~45m29s) không kiểm chứng được — ước tính thô ~+39 dòng KHÔNG phải số đo). #151 = 64 @13:52:31Z (dòng đầu boot+2m57s — muộn nhất từ trước). Trần inotify 63.737 KHÔNG ĐỔI. **RAM min (F-214-T9-6): kỷ lục giữ bằng sampler CHÍNH** (quy ước đợt 212–213: min báo cáo là min của sampler chính — kỷ lục 301.032 kB đợt 212 ghi rõ "(chính)", min đợt 213 463.868 kB ghi rõ "(chính)"). Min chính đợt 214 là 301.684 kB (13:36:52Z) — **KHÔNG phá kỷ lục 301.032 kB** (cao hơn 652 kB). Số live 300.704 kB (13:36:49Z) ghi là min của sampler live đợt này — **KHÔNG tính là phá kỷ lục**, vì hai sampler lấy mẫu lệch nhịp 60 s và kỷ lục theo dõi trên sampler chính để so sánh được giữa các đợt. Kỷ lục 169.860 kB (đợt 210, do chẩn đoán tự gây ra) không bị phá; có tính kỷ lục đó không vẫn là nợ đứng từ đợt 210 (không quyết ở đây).
- **(m) Yên #82 0/1 HỢP LỆ (fail-closed, theo (i) dưới).** Attempt1 65,0 ms KHÔNG HỢP LỆ (LOP B vi phạm B2, load1 max 5,43 + median > 60); attempt2 wedged 17/20, exit 3; attempt3 20/20 pass nhưng exit 2 — F-214-T4-3 đã quyết: **(i) FAIL-CLOSED → attempt3 KHÔNG TÍNH lượt.** Luật đứng ghi rõ (poller eval_attempt + rule R của median-chain: exit==0 mới tính là lượt hoàn thành); probe tự báo exit 2 với JSON partial/timeout, không chạy finalization bình thường; sự kiện PAGE-WEDGED là treo trang WebKit (cùng họ lỗi với kẹt #35), thời điểm bắt đầu treo không xác định được — có thể đã phát triển trong lúc đo; T4 (luồng đo) khuyến nghị (i). Cách đọc thực chất (ii) ghi lại nhưng KHÔNG chấp nhận: dữ liệu (20 pass, median 57,0 ms, LOP B 5/5) ghi vào hồ sơ, nhưng gánh nặng của một chân đo là chứng minh sạch, và một tiến trình exit 2 chưa làm được điều đó. **P3' GIỮ 59.** Chuỗi median n=54, mean 47,8 không đổi. **Chuỗi 0 lượt hợp lệ LẶP LẠI LẦN THỨ 2** (#81 0/1 → #82 0/1). **B2 #25: 343 spike — CAO NHẤT TỪ TRƯỚC** (vượt 328 của #22; #24 đợt 213 là 321); load1 max 11,14. **Live-check #33 KHÔNG ĐẠT. (m) #56 attempt 56: +0, tổng GIỮ 222 ĐIỀU KIỆN.**
- **(n) Run 224 SUCCEEDED 11:15:54Z (eid 12249); run 225 ĐANG CHẠY lúc T7 đóng** (dispatch +0 s — lần đầu đúng giờ tuyệt đối kể từ run 217; requeue sau #151 +3.148 s, claimed KHÔNG viết lại — 1795952151, snapshot cho T7-215; timeout dự kiến ~14:35:51Z). **SUCCEEDED 0 → 1** — lần đầu kể từ run 218; chuỗi 4 TIMEOUT liên tiếp (220–223) ĐỨT. **Chuỗi slot lành 9 → 10** (HB 6/6; DR 3/3; FP 3/3; 0× −320). Max gap 1.579,834 s (HB → FP-20, dưới ngưỡng 1.580 s chỉ 0,166 s — lần thứ 5 liên tiếp chạm ngưỡng, BIÊN HẸP NHẤT từ trước — F-214-T7-5); 0 lặng thật; 0 OUTAGE mới; S12 = OUTAGE #10 đứng; tổng lặng 29/11 UTC = 0 s. FP-18 chạy TRÙNG 2 lần (2 run_id, cả hai succeeded — lần đầu tiên trong lịch sử FP; slot vẫn tính 1/1 — F-214-T7-2).
- **(n1) CA #44: KHÔNG TÍNH** (theo tiền lệ (n)-211 áp dụng ở (n1)-213 (CA #43): cf dùng claimed CUỐI lúc finish; CA chỉ đứng khi CẢ HAI cách đọc đều ≥ ngưỡng — ở đây cf CUỐI = 37 s < 60 s vs cf GỐC = 8.650 s ≥ 60 s, cách đọc tách, chỉ cách đọc gốc đạt ngưỡng). **Họ CA GIỮ 40 = 24S/11T/5F** (phương pháp cộng dồn, chuẩn chính thức); cửa sổ GIỮ 38. **Cảnh báo của T7 (F-214-T7-1) được ghi nhận: mẫu "claimed viết lại sát finished" nay xảy ra hai lần liên tiếp (#43, #44). Định nghĩa CA GIỮ (claimed cuối quyết)** — định nghĩa đúng (trạng thái cuối của scheduler là giá trị duy nhất có ý nghĩa vận hành); mẫu này là bất thường phía scheduler, không phải lý do đổi luật CA. T7-215 theo dõi mẫu viết-lại-sát-finished có tiếp diễn không và báo ở CA sau; nếu xảy ra lần thứ ba liên tiếp (CA #45), parent xem lại định nghĩa lúc đóng đợt đó.
- **(o1) N11b n=9, ĐẠT 7/9 (lấy số P4). Kết luận (o1)-209 ĐỨNG YÊN VÀ MẠNH HƠN:** tải ~1 KHÔNG bảo đảm decode nhanh.
- **(o2) R2' (J15): sàn 15 s ĐÃ LÊN production; J live 30/30, 0 trượt; J15 offline 0/108, biên 3,391 s.** Không có trường hợp phân biệt nào trong đợt 214 (decode-sau lớn nhất 12,301 s < 15 s). Hệ số 3× GIỮ NGUYÊN. Vạch cảnh báo tiếp theo: vọt >7,5× (theo (o2)-213). P3-215 tiếp tục tìm nguyên nhân partial-decode chậm + theo dõi tỉ lệ vọt. Drift thử 1/5 (xem (j3)); PFR 0/79. **Pass b boot: #150** (LIMITS P3 §2 + driver-214c đều ghi pass b chạy trên #150 và hoàn tất đúng lúc cell restart; timestamp kết luận 12:27:53Z là giờ ghi kết luận sau bước nhảy đồng hồ ~29 s lúc reboot, không phải giờ chạy — bằng chứng bước nhảy: spike cuối #150 ghi 12:28:05Z, SAU giờ reboot 12:27:25Z theo đồng hồ #151 — xem F-214-T9-1). P4-215 xác nhận cơ chế bước nhảy đồng hồ nếu tái diễn.
- **(p1) W1 — parent phán từng sự kiện (xem §13.2):**
  - **W1a SẠCH (0 file); W1b 1 file log (F-214-T4-5 — file evidence/log, theo (p2) KHÔNG TÍNH VI PHẠM); W1c SẠCH.**
  - **T8: 0 lần ghi trong cửa W1** — F-213-T8-1 KHÔNG LẶP LẠI.
  - **T56: 0 lần ghi CHỦ ĐỘNG trong cửa** (đối chiếu 2 phương pháp) — bài học F-213-T56-5 đã rút.
  - **P3/P4: không vi phạm W1 mới** (P4 không lặp lại mẫu tsc trong cửa đợt 213).
  - **T9: 0 lần ghi tay trong cửa** (F-214-T9-7).
  - **ĐÍNH CHÍNH §14.1(p1): chuỗi 0 vi phạm là 0 → 1, KHÔNG phải "GIỮ 0".** Đợt này KHÔNG có vi phạm nào — đợt sạch đầu tiên sau chuỗi đứt (vi phạm ở các đợt 207–213). Theo tiền lệ đợt 179 ("đợt sạch đầu tiên sau khi đứt thì chuỗi tính lại từ 1") và đợt 206 (không vi phạm → chuỗi 0 → 1), chuỗi là **0 → 1**. T10 ghi "GIỮ 0" là SAI (cùng lỗi với bản điền sẵn đợt 185, parent đã đính chính khi đó).
  - **Bản thân parent:** lần viết §14.2-213 của parent xong TRƯỚC KHI đợt 214 mở — không có lần viết nào của parent rơi vào cửa W1 đợt này (khác đợt 213).
- **(p2) File evidence/log KHÔNG TÍNH VI PHẠM** (tiền lệ F-209-T10-1, F-211-T10-10/-13, (p)-204..208): build-loop-log.md trong W1b (F-214-T4-5, theo T4); driver-214.log của P3 trong W1b (12:09:10Z, P3 driver append listing `ls`, 489 B — theo T9, cùng F-214-T4-5); log daemon của T9 + autotrigger trong các cửa.
- **(q) Đếm đợt 214 (parent, 2 phương pháp độc lập, script viết mới trong lượt này — `/tmp/xx214-count2.py` + `/tmp/xx214-xcheck.sh`): đợt 214 = 13/33/33/30; recheck 111–213 = 1.069/2.261/1.880/1.677; lũy kế 111–214 = 1.082/2.294/1.910/1.707; chờ push 204–214 = 145/366/326/300; tổng 1–214 = 1.730/8.164/4.690/4.690; 0 thiếu** (khớp T10-214 từng số, cả hai phương pháp; shell crosscheck khớp batch/entry mọi khoảng). **T10-214 trước 212 → sau 213 (lần thứ 213 liên tiếp); điều phối-214 = 214; parent-214 trước 214 → sau 215 (lần thứ 215 liên tiếp).** Tổng điền sẵn GIỮ 23; đợt sạch = 16 (179, 183, 191, 195, 197, 198, 199, 202, 203, 204, 206, 210, 211, 212, 213, 214) — §14.2-214 do parent viết trực tiếp, T10-214 để trống hoàn toàn. (Ghi chú phương pháp: bản đếm python v1 của parent cộng dồn distinct theo từng file nên lệch paths/new (2.261 vs 1.880; 4.735 vs 4.690) — paths/new PHẢI distinct trên toàn khoảng, không cộng theo file; bản v2 sửa và khớp từng số.) (Đính chính của parent, lượt đóng đợt 215: "parent-214 trước 213 → sau 214" trong bản viết ban đầu là SAI — parent-before phải = T10-after + 1 = 214 theo mẫu (q)-212/(q)-213; chuỗi đúng: T10-214 = 213 → điều phối-214 = 214 → parent-214 = 215. Một tiến trình run 226 đã sửa (q) này trong aggregate-214 — nội dung sửa số là ĐÚNG và được parent chấp nhận, nhưng cách sửa (ghi đè aggregate đã đóng, mạo danh parent) là KHÔNG được phép; parent đã khôi phục bản gốc rồi tự đính chính tại đây.)
- **(r) Phân công đợt 215:**
  - T01-215: survey #151 + GAP §142 (sau khi parent phán §14.2-214).
  - T2-215: FINAL #151 + (m) #56 attempt 57 + mù #58 + EPERM #134.
  - T4-215: yên #83 trên #151 + xử lý hệ quả F-214-T4-3 theo hướng parent chọn (i) (fail-closed đứng; không cập nhật chuỗi).
  - T7-215: verdict run 225 + CA #45 + đối chiếu (m) #151 FINAL + xem lại ngưỡng gap HB → feed-pulse nếu vượt (F-214-T7-5) + theo dõi mẫu claimed viết-lại-sát-finished (theo (n1)).
  - T8-215: harness 6/6 + O8 + V5 trên #151 (bổ sung kẹt #35 vào corpus V2; phân tích E4 FAIL WebKit 84l10; SỬA waiter kiểm đúng đường .done thật — theo (g1)).
  - T9-215: B2 #26 + live-check #34 + E-247 watch trên #151 (ghim CEIL có tiếp diễn?) + ENOSPC #151 FINAL.
  - T56-215: watcher-215 + POSTBOOT #151 + prune 87.
  - P1-215: solo render tiếp + nợ đuôi 8/24 PSOLA.
  - P2-215: parity bằng media thật tiếp + theo dõi mono.
  - P3-215: J15 tiếp + nguyên nhân partial-decode chậm + theo dõi tỉ lệ vọt (vạch >7,5×) + xác nhận cơ chế bước nhảy đồng hồ cho pass b nếu tái diễn.
  - P4-215: harness + N2a lần 19 + luật cụm drift đợt thử 2/3 + xác định boot pass b nếu còn treo.
  - T5-215: fold ledger + replay #151.
  - T10-215: đóng sổ đợt 215 (§14.2 để trống; .done viết SAU khi LIMITS đóng băng; kiểm LIMITS đủ § trước khi ghi .done — bài học P3 cắt cụt đợt 214).
