# PHASE9_ROUND253_T8_LIMITS.md — T8-253: O8 FULL PASS trên #214 (WebKit 21/21 ×2 + Chromium 21/21) — gate (a) ĐẠT nhờ (iii) poll PASS + DECODE GHI NHẬN (neo 91) + HARNESS KHÔNG CHẠY + STALE GIỮ 20

**Đợt:** 253 = đợt thứ 61 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core. Mở lượt cron 03:35:51 +07 08/12/2026 (20:35:51Z 07/12/2026) trên boot #214 (đã sống 3.566 s lúc mở — T01-253); **KHÔNG có reboot mới trong đợt 253** (T01-253 §4, kiểm tới 20:44Z; T8 kiểm lại btime/boot_id trước mọi lần chạy — không đổi tới lúc đóng cờ); hạn cứng 23:35:51Z (06:35:51 +07 08/12). Nộp cờ ~21:3xZ (trước hạn nộp sớm ~22:35:51Z).

**Nguồn quyết (parent-252, §14.2-252 bản parent thật, agg-252 92.254 B / `e722a369`, ĐỢT SẠCH #33, (q) parent-252 = 39 — xác minh trực tiếp trên đĩa):** r252 = 13/39/39/33; 111–252 = 1.546/4.754/4.238/4.021; 204–252 = 609/2.826/2.658/2.614; 1–252 = 2.194/10.624/7.004/7.004. DECODE 87 → 91 (4 F: F-252-P1-1 + F-252-P2-1 + F-252-P2-2 + F-252-T10-1); O8 FULL PASS chuỗi vào đợt 4; Marker 142; STALE 20; kẹt 86n2-P1 cộng dồn 46, chuỗi clean 0; chuỗi 84l10-clean 6; F-218 37; (c2) 11. **KHÔNG PUSH. KHÔNG release/tag.**

## 0. Verdict đề xuất (T10/parent quyết ở §14.2-253 — T8 chỉ đề xuất, không tự quyết chuỗi)

- **O8 FULL PASS trên #214** — WebKit attempt1 21/21 PASS + attempt2 21/21 PASS + Chromium 21/21 PASS (xem §1). Chuỗi O8 FULL PASS **4 → 5 đề xuất** (parent quyết — CÓ LƯU Ý SKEW: preview.tsx đổi giữa lúc chạy Chromium, xem §1).
- **HARNESS KHÔNG CHẠY** — không có summary 84l10/85m4/86n2 đợt này (xem §3). Không có kết quả harness nào, cả 2 engine.
- **Kẹt 86n2-P1: KHÔNG CÓ DỮ LIỆU MỚI** (harness không chạy 2 đợt liền 252–253) — cộng dồn **GIỮ 46** đề xuất; chuỗi 86n2-P1-clean **GIỮ 0** đề xuất; chuỗi 84l10-clean **GIỮ 6** đề xuất.
- **POSTBOOT #214 = PASS đề xuất** (2 poll PASS byte-identical + T01 survey 12/12 + replay xong — xem §4). **POSTBOOT #214 FINAL thuộc T56-253/parent.**
- **DECODE neo 91 — T8 chỉ GHI NHẬN, KHÔNG gán số vi phạm** (xem §5): S1 có 1 file ngoài P3 (P2 append `volkey253-run2.log`, mtime 20:49:20Z); D1 có 0 file ngoài P3; G1 0; repo-1 0 file. T8 tự thân 0 lần ghi trong S1/D1.
- **STALE GIỮ 20** (ACQ 1.302 / REL 1.282 lúc đóng cờ — xem §6).
- **Đề xuất (iii) — ĐÃ CÀI vào `o8-driver-253t8.sh` + kiểm chứng 9/9 PASS** (xem §2). Gate (a) của O8 ĐẠT ngay poll=1 nhờ (iii) — lần đầu (iii) có tác dụng thật, không chỉ trên test.
- **F-251-T8-1 — GIỮ NGUYÊN, kiểm chứng lại** (test 16/16 + 21/21 + 29/29 + 9/9 PASS — xem §7). **F-251-T8-2: ĐÃ SỬA, kiểm chứng lại** (log test-o8gate-glob birth 20:43:13Z, ngoài mọi cửa).
- **Chuỗi (q) đề xuất: T10-253 = 40** (parent-252 = 39; T01-253/T7-253 chưa đề cập (q) trong LIMITS đã nộp).

## 1. O8 FULL PASS trên #214 — WebKit 21/21 ×2 + Chromium 21/21 (gate (a) ĐẠT nhờ (iii))

- **Driver start 20:49:22Z, BOOT-CHECK-OK** (boot `25a8b073-315b-4b10-996a-8095fa5e5885`, btime 1796672185 — khớp kỳ vọng; preview.tsx lúc start `45683954`, o8w `4994b4fc`).
- **phase_gate `o8-acquire` chờ DECODE S1 (20:49:22–20:51:22Z, 4 HOLD, 120 s) → PASS 20:51:22Z** (khe S1→D1, 7/7 VANG — S1 marker gỡ, D1 marker chưa đặt). **Lock vite acquire 20:51:22Z, release 21:22:54Z (giữ 1.892 s = 31m32s)** — trong thời gian giữ lock, KHÔNG có ticket nào của luồng khác (T4-253 chưa attempt; P1/P4 chạy vite riêng trên cổng/config riêng — xem §8).
- **O8-GATE poll=1 20:51:23Z: postboot=1 nhờ (iii)** — bằng chứng là `round253-t56/t5-postboot-poll0-25a8b073.log` (poll PASS, `KET LUAN: DU DIEU KIEN`); gst_so=269, gst_deb=269, inspect=1624, dpkg=1519 → **O8-GATE-PASS ngay poll đầu** (không cần poll 2–45; không có file `POSTBOOT_PASS*` nào cho #214 — (iii) là đường duy nhất làm gate đạt, xem §2).
- **Vite dev :5560 lên 20:51:26Z; D1 marker lên 20:51:27,209Z** (P3 driver-253 log: `MARKER DECODE-MEASURING DAT`) — vite lên TRƯỚC marker 1 s; `.vite` cache mtime 27/11 (không ghi mới trong đợt). **Attempt1 chạy 20:51:23–20:52:55Z, phần lớn trong cửa D1, nhưng MỌI lần ghi của driver đều ra /tmp** (đúng thiết kế phase-gate (2), parent chấp nhận ở (h)-234: cửa mở giữa pha không gây ghi trong cửa; mid-window=0).
- **Attempt1: exit=0, 21/21 PASS, 0 fail, 0 note** (`== KẾT QUẢ CLICK-TEST O8 WebKit: 21/21 pass ==`; S0–S7 + E0 đều PASS; JSON 10.283 B / `ba1a3664`, stamp 20:51:24, pid 127975). Probe S1 bỏ qua (attempt1 PASS — đúng thiết kế driver).
- **Flush attempt1: phase_gate HOLD 20:52:55–21:20:26Z (59 HOLD, 1.650 s) → PASS 21:20:26Z** (P3 GO marker 21:20:21Z) — flush đúng sau khi cửa đóng, KHÔNG ghi trong cửa. Scratch attempt1 đã về `$W/o8-webkit/` đầy đủ (16 file + JSON riêng).
- **Attempt2: 21:20:27–21:21:47Z, exit=0, 21/21 PASS** (JSON 10.283 B, stamp 21:20:27, pid 139874; md5 JSON attempt2 = attempt1 — cùng nội dung 21/21).
- **Chromium đối chứng: 21:21:47–21:22:53Z, exit=0, 21/21 PASS** (`== KẾT QUẢ CLICK-TEST O8: 21/21 pass ==`; JSON 12.403 B, stamp 21:21:48, pid 140937).
- **O8 DONE 21:22:53Z webkit1=0 webkit2=0 chromium=0. PHASE-GATE-TONG-KET: kiem=67 hold=59 mid-window=0.**
- **LƯU Ý SKEW — preview.tsx đổi GIỮA LÚC CHẠY CHROMIUM (kiểu F-250-T8-8):** `preview.tsx` đổi `45683954` → `184775a8` lúc **21:22:07Z** (mtime, 539.135 B) — đúng giữa lúc chạy Chromium (21:21:47–21:22:53Z); P1-253 đang chạy test cùng lúc (file P1 mtime 21:22:11Z, `tests253.log` 21:22:20Z, `tsc253.log` 21:22:42Z — P1 xác nhận chi tiết trong LIMITS P1, T8 không suy diễn tác giả). **Attempt1 + attempt2 chạy HOÀN TOÀN trên `45683954`** (đổi xảy ra sau khi attempt2 kết thúc 21:21:47Z — sạch). **Chromium chạy vắt qua mốc đổi:** vite DEV serve theo source sống — HMR có thể đã reload trang giữa lúc đo (test vẫn PASS 21/21, không lỗi JS/pageerror/crash — E0 PASS); T8 ghi nhận sự kiện, KHÔNG tự kết luận Chromium đo code nào. **Bundle `index-B6fQ6OR6.js` (md5 `3d284e5b`, 1.806.848 B, build 20:47:08Z) KHÔNG chứa đổi 21:22:07Z** — skew source/bundle: source mới `184775a8` chưa có trong bundle; bundle là build từ source `45683954` (P1 rebuild 20:45–20:47Z ra bundle byte-identical với build 19:29:54Z đợt 252). **Parent quyết Chromium có tính FULL PASS không; chuỗi 4 → 5 là ĐỀ XUẤT có lưu ý này.**
- **O8 = CHẠY ĐẦY ĐỦ, không phải NOT RUN.** Lần đầu O8 chạy kể từ đợt 251 (252 KHÔNG CHẠY vì gate).

## 2. Đề xuất (iii) — parent-251 (j) CHẤP NHẬN — ĐÃ CÀI vào driver + kiểm chứng 9/9 PASS

- **Cài đặt (`o8-driver-253t8.sh`, gate loop):** sau vòng kiểm `POSTBOOT_PASS*`, nếu `O8_PB` vẫn 0 thì kiểm thêm file poll `*-postboot-poll*-<prefix>.log` (prefix = 8 ký tự đầu boot_id) trong CÙNG danh sách thư mục, chấp nhận khi file chứa `KET LUAN: DU DIEU KIEN` (nhất quán F-251-T8-1 ở waiter). Không chấp nhận poll CHUA DU hay prefix sai. Danh sách thư mục của khối (iii) ĐƯỢC VIẾT LẠI ĐẦY ĐỦ và phải ĐỒNG NHẤT với danh sách POSTBOOT (test G5b kiểm — chống rơi round kiểu F-245-T8-16).
- **Danh sách thư mục nay 25** (thêm `round253-t56/t5`, GIỮ `round252-t56/t5` + `round251/250/249/248/247/246/245/244-t56/t5` + `round224/223/221/220-t56`).
- **Kiểm chứng `test-o8gate-glob-253t8.sh`: 9/9 PASS, 0 FAIL** (log 20:43:13Z, gate-check TRƯỚC khi tạo log — F-251-T8-2; birth log ngoài mọi cửa): G1 boot #199 tìm đúng `POSTBOOT_PASS_199`; G2 boot không tồn tại → không tìm thấy; G3 file hậu tố giả → tìm thấy; G4 file trần giả → tìm thấy; G5 driver có glob + đủ round244/246/250/251/252/253-t56; **G5b 2 danh sách dir trong driver ĐỒNG NHẤT (POSTBOOT + (iii))**; **G6 poll PASS giả (boot `aabbccdd`, `KET LUAN: DU DIEU KIEN`) → được chấp nhận (iii)**; **G7 poll CHUA DU → không tìm thấy (đúng)**; **G8 poll PASS nhưng prefix sai → không tìm thấy (đúng)**. File giả đều xóa sạch sau test (xác minh trong log). Test còn kiểm marker 1 lần trước mỗi lần ghi file giả (cải tiến so với 252 — luật W1/DECODE hợp nhất).
- **(iii) có tác dụng thật ngay đợt này:** gate (a) ĐẠT poll=1 nhờ poll PASS của T5 (không có `POSTBOOT_PASS*` nào cho #214) — xem §1. Nếu không có (iii), gate (a) vẫn KHÔNG ĐẠT như 252 và O8 lại KHÔNG CHẠY.

## 3. HARNESS KHÔNG CHẠY — không có summary 84l10/85m4/86n2

- **Không có `smoke/run-webkit-summary.txt` / `run-chromium-summary.txt`** (harness không chạy đợt này); extract đã sửa guard để vẫn chạy được các mục khác (xem §7).
- **Lý do:** brief T8-253 giao O8 trên #214 (cài (iii) + selfcheck + extract + bundle md5), KHÔNG giao chạy harness; harness N2a là phần P4-253 (chạy riêng, chưa nộp lúc T8 đóng cờ). T8 KHÔNG tự chạy harness ngoài brief — tránh tranh lock vite với O8 driver + các luồng khác.
- **Kẹt 86n2-P1: KHÔNG CÓ DỮ LIỆU MỚI** (harness không chạy 2 đợt liền 252–253) — cộng dồn **GIỮ 46** đề xuất; chuỗi 86n2-P1-clean **GIỮ 0** đề xuất; chuỗi 84l10-clean **GIỮ 6** đề xuất (neo parent-252 (j)).
- **Bundle chưa được harness chạy:** `index-B6fQ6OR6.js` (md5 `3d284e5b`, 1.806.848 B, build 20:47:08Z — P1 rebuild byte-identical với build 19:29:54Z đợt 252) + preview.tsx `45683954` (lúc O8 chạy; đổi → `184775a8` lúc 21:22:07Z — xem §1) + media.ts `c6c98150`. **Harness đợt 254 chạy trên bundle mới hơn nếu P1 rebuild sau đổi 21:22:07Z — T8-254 xác minh lại md5 lúc chạy.**

## 4. POSTBOOT #214 = PASS đề xuất (T56-253 phán FINAL)

- **Poll PASS:** `round253-t56/t56-postboot-poll0-25a8b073.log` (816 B, mtime 20:40Z) + `round253-t56/t5-postboot-poll0-25a8b073.log` (816 B, mtime 20:41Z) — **byte-identical, md5 `aa41c080`**, cả hai đều `KET LUAN: DU DIEU KIEN chay WebKit` (đủ lib 6/6 + GST 269 isomp4/libav + apt 13/13). T01-253 §2 ghi nhận poll0 check-only exit=0 lúc 20:41:00Z — KHỚP (T01 trích giờ chạy script; T8 trích mtime file).
- **Đồng thuận:** T01-253 survey boot #214 **12/12 nguồn KHỚP** (btime 1796672185, boot_id `25a8b073-…`); replay #214 ĐÃ XONG (T01-253 §2: xong trong (19:37:16Z, 19:53:23Z]); selfcheck T8 trên #214 (§7) lib 6/6, GST 269.
- **T56-253 CHƯA nộp LIMITS lúc T8 đóng cờ** (chỉ có poll0; poll1 đang chạy — `run-poll1-253.sh`/`run-poll1-253.out` 0 B) — T8 đề xuất PASS dựa trên bằng chứng trên; **POSTBOOT #214 FINAL thuộc T56-253/parent** (T56 phán khi nộp; parent quyết ở §14.2-253).
- **Marker:** T01-253 đề xuất **142 → 143** (chỉ +#214; parent quyết ở §14.2-253).

## 5. DECODE — quét độc lập (neo 91; CHỈ GHI NHẬN, KHÔNG gán số vi phạm)

- **Neo vào đợt: 91** (parent-252 (h): DECODE 87 → 91 từ 4 F đợt 252).
- **Cửa DECODE đợt 253 (P3-253 chủ cửa):** S1 smoke **[20:48:06Z, ~20:51:22Z]** (marker birth 20:48:06,405Z → lần vắng đầu tiên phase-gate PASS 20:51:22Z) + khe G1 ~5 s [20:51:22–20:51:27Z] + D1 driver **[20:51:27Z, 21:20:21Z]** (P3 driver-253 log: `MARKER DECODE-MEASURING DAT` 20:51:27Z → `MARKER DECODE-MEASURING GO` 21:20:21Z). P3 S1 = probe smoke longA (log 20:48:19–20:48:24Z); D1 = driver-253 (long att1 + normal-a/b/c att1, đều exit=0).
- **Quét độc lập của T8 (read-only, `find -newermt/-newerBt` trên `round253-*` + repo-1, trừ P3/T8):**
  - **S1 — 1 file ngoài P3 (mtime):** **P2** `round253-p2/volkey253-run2.log` mtime **20:49:20Z** (birth 20:47:27Z — sinh TRƯỚC S1, append trong S1; cùng mẫu 252: P2 append log trong S1 — P2 tự báo/ghi nhận trong LIMITS P2; parent phán tính mấy F).
  - **D1 — 0 file ngoài P3** (cả mtime lẫn birth).
  - **G1 — 0 sự kiện ngoài P3.**
  - **repo-1 — 0 file** trong S1 hay D1 (mtime + ctime, trừ node_modules/.git/dist).
- **T8 tự thân: 0 lần ghi repo/hidden_files trong S1/D1.** Mọi lần ghi của T8 trong khung cửa đều ra /tmp (driver log + scratch O8 + phase-gate log — đúng thiết kế F-235-T8-1); flush về `$W` lúc 21:20:26Z, SAU khi P3 GO marker 21:20:21Z. Các lần ghi khác của T8 (test suite 20:43–20:45Z; selfcheck 21:21:12Z; retest 21:23–21:27Z; extract 21:28:10Z) đều ngoài cửa.
- **Đề xuất của T8: DECODE GIỮ 91 làm neo, parent phán S1 1 file P2 tính mấy F** (theo lệ 1 F/nhóm + tiền lệ F-252-P2-2 — append log trong S1). T8 KHÔNG tự cộng dồn.
- **W1 (để T10 đối chiếu — T4-253 chủ cửa):** T4-253 CHƯA nộp LIMITS lúc T8 đóng cờ (~21:30Z); T8 không ghi gì trong cửa W1 (mọi lần ghi đều kiểm gate trước — xem §9). T4 poll #8 (20:47:57Z) ghi `lock=khong, decode-flag=0`.

## 6. STALE đối chiếu: GIỮ 20

- **Lúc đóng cờ T8 (~21:30Z):** `hidden_files/vite-lock-v2.log` ACQ **1.302**, REL **1.282**, ACQ−REL = **20 — KHÔNG ĐỔI** so với lúc đóng cờ 252 (1.301/1.281). Trong đó +1 ACQ / +1 REL từ lúc đóng cờ 252 tới nay = acquire + release của chính O8 driver T8-253 (20:51:22Z → 21:22:54Z, hold 1.892 s); T8: **1 ACQ + 1 REL** đợt này (harness không chạy — không acquire thêm). Không có lock nào giữ lúc đóng cờ (lock TRỐNG; hàng đợi 0 ticket + 61 cooldown).
- **STALE 20 → 20 (GIỮ).** Neo vào đợt = 20.

## 7. F-251-T8-1 kiểm chứng lại + selfcheck #214 + sửa extract (F-253-T8-1)

- **F-251-T8-1 (waiter pb check chấp nhận cả poll PASS): parent-251 (j) CHẤP NHẬN — GIỮ NGUYÊN, kiểm chứng lại trên #214.** `wait-gate-253t8.sh` giữ logic sửa ở 251. Kiểm chứng: `test-bootcheck-waiter-253t8.sh` **16/16 PASS** (gồm G6: GATE-MET với chỉ poll PASS); `test-waiter-glob-253t8.sh` **21/21 PASS, 0 SKIP** (chạy lại — lần 1: 20/21 + 1 SKIP W8c do DECODE mở giữa chừng 20:48:25Z, skip đúng luật; W8a: poll PASS → GATE-MET; W8b: poll CHUA DU → NOT-MET; W8c: poll PASS nhưng prefix sai → NOT-MET); `test-fail-loud-253t8.sh` **29/29 PASS, 0 SKIP** (chạy lại — lần 1: 8 PASS + 4 SKIP T2/T3/T4/T5 do DECODE mở giữa chừng, skip đúng luật per-block marker-gate; T2 driver thật exit=1 + FAIL-LOUD khi thiếu check-fresh; T5 replay-wallclock dừng + FAIL-LOUD); `test-o8gate-glob-253t8.sh` **9/9 PASS** (xem §2).
- **Selfcheck #214 (21:21:12Z, gate CLEAR):** lib 6/6 CÓ; plugin dir 269 .so; libgst* 79; gst-inspect CÓ (1.624 plugin); gst-plugin-scanner VẮNG; dpkg.log 1.519 dòng; cache 177, lists 37; RAM Balloon **5.023.820 kB** (tăng từ 2.596.692 kB ở #213 — áp lực RAM do các luồng chạy song song; free -m avail chỉ 625 MB lúc đo). File: `smoke/selfcheck-postboot-253t8-boot25a8b073.txt` (928 B).
- **Sửa extract — F-253-T8-1 (KHÔNG phải F, là sửa robustness; ghi nhận cải tiến):** `extract-253t8.py` nay chịu được khi harness không chạy: summary vắng → in `SUMMARY: KHONG CO` và chạy tiếp các mục O8/md5/waiter/cleanup (trước đây lỗi FileNotFoundError ngay dòng đọc summary — xem LIMITS-252 §4); sampler rỗng → in `n=0` thay vì crash `min()` trên list rỗng. **Chạy lại thành công exit=0** (output `smoke/extract-253t8.out`, 21:28:10Z, gate CLEAR): O8 JSON 3 file đều 21/21 ok_true; O8 DONE 21:22:53Z; harness trống; md5 lúc đóng: preview.tsx `184775a8` (đổi 21:22:07Z — xem §1), media.ts `c6c98150`, vite.config.ts `ee80d093`, o8w `4994b4fc`, o8-headed `c8acd72e`, 84l10 `16e5e957`, 85m4 `3fb2548b`, 86n2 `628088bd`, 86n2-hb128 `de925614`; waiter: không có log waiter (T8 không chạy waiter đợt này — không reboot giữa đợt); cleanup: 0 process T8 sót (Xvfb :196 của P4, :197 của P1 — không phải của T8; Xvfb :189/:197 của T8 đã thoát); lock TRỐNG; symlink diag-stall trỏ `round224-t8` (đứng từ trước, không đổi).
- **Setup + dọn dẹp (20:41–20:43Z, gate CLEAR):** copy `round252-t8` → `round253-t8` (23 file top-level, KHÔNG copy smoke/scratch/log cũ); relabel 252→253 bằng sed pattern chính xác (`252t8`/`round252-`/`ROUND252`/`postboot252`/`t8-round252`/nhãn) + sửa tay `/tmp/t8-252-run` → `/tmp/t8-253-run` và nhãn `GATE-CHECK-252T8`/`WAIT-GATE-252T8`; kiểm lại bằng grep (0 đường dẫn tuyệt đối stale — các `252` còn lại đều là thư mục lịch sử giữ trong gate list + comment lịch sử, xem §11) + `bash -n` (SYNTAX-OK) + `py_compile` (PY-OK) + `node --check` (MJS-OK). **Không có lỗi relabel kiểu 252** (sed làm rơi đuôi UUID — lần này EXPECT_BOOT/BTIME đã đúng `#214` sẵn vì boot không đổi, chỉ kiểm lại bằng grep).

## 8. Đối chiếu các luồng đợt 253 (chỉ trích LIMITS đã nộp lúc T8 đóng cờ ~21:30Z)

- **T01-253** (35.446 B, nộp 20:46Z): survey boot #214 **12/12 nguồn KHỚP** (btime 1796672185, boot_id `25a8b073-…`); replay #214 ĐÃ XONG (boot+63m43s); POSTBOOT #214 thuộc T56 (poll0 check-only exit=0 20:41:00Z, 816 B); **Marker 142 → 143 đề xuất** (chỉ +#214); KHÔNG có reboot mới trong đợt 253 (tới 20:44Z).
- **T7-253** (41.087 B, nộp 21:22Z): **CA #84 KHÔNG TÍNH** (nhạy, parent-252 đã quyết — T7 kiểm lại); **CA #85 CHƯA PHÁN** (run 5d8d1aaa đang chạy); **OUTAGE KHÔNG MỚI** (gap max 1.799,929 s < 1.900 s).
- **P1/P2/P3/P4/T2/T4/T5/T56/T9/T10: CHƯA nộp LIMITS lúc T8 đóng cờ.** P1/P4 đang chạy probe headed-parity (vite riêng :5560/:5561, Xvfb :196/:197 — không tranh lock với T8); P3 đã xong driver DECODE (D1 đóng 21:20:21Z) nhưng chưa viết LIMITS; T4 chưa nộp (yên #118); T56 mới poll0 (poll1 đang chạy).

## 9. Nhật ký kiểm gate của T8-253 (0 vi phạm)

- Mọi lần ghi của T8 đều kiểm gate TRƯỚC trong cùng exec (luật F-249-T8-7). Danh sách kiểm gate trực tiếp bằng `gate-check-253t8.sh` (mỗi lần 2/2 PASS, 0 FAIL): kit-copy 20:41:03Z; o8gate-glob 20:43:13Z (trong test, TRƯỚC khi tạo log); testsuite lần 1 20:44–20:48Z (bootcheck/waiter-glob/fail-loud — fail-loud + waiter-glob SKIP đúng luật khi DECODE mở 20:48:25Z); selfcheck 21:21:12Z; retest 21:23:18Z; extract-edit 21:27:33Z; extract-run 21:28:10Z; limits-write 21:30:11Z.
- **Phase-gate của O8 driver: 67 kiểm / 59 hold / 0 mid-window** (xem `phase-gate-253t8.log`): `o8-acquire` chờ 120 s (S1) rồi PASS; `o8-webkit-attempt1-flush` chờ 1.650 s (D1) rồi PASS; các gate còn lại PASS ngay (0 s). **0 lần ghi của driver ra repo/hidden_files trong cửa** (mọi ghi trong pha đều ra /tmp; flush chỉ sau khi marker hết).
- **0 lần ghi của T8 trong cửa DECODE** (S1 20:48:06–20:51:22Z + D1 20:51:27–21:20:21Z): mọi lần ghi T8 (setup/test suite) đều 20:41–20:45Z, TRƯỚC khi marker lên; lần ghi tiếp theo (flush O8) 21:20:26Z, SAU khi marker hết 21:20:21Z; selfcheck/retest/extract/LIMITS đều sau 21:21Z.
- **0 lần ghi trong cửa W1** (T4-253 chưa mở cửa W1 nào tới lúc T8 đóng cờ — T4 poll #8 20:47:57Z ghi `lock=khong`; T8 không ghi gì trong khung 20:48–21:20Z ngoài /tmp).
- **1 lần acquire lock vite của T8 đợt này** (O8 driver, 20:51:22–21:22:54Z, hold 1.892 s; STALE §6 khớp).

## 10. Danh sách F-253-T8-* (đề xuất — parent/T10 phán)

- **Không có F mới nào của T8 đợt này.** F-251-T8-1 giữ nguyên (đã kiểm chứng lại, xem §7); F-251-T8-2 đã sửa xong (kiểm chứng lại, xem §7); extract đã sửa guard (F-253-T8-1 — KHÔNG phải F, xem §7).
- **Ghi nhận (không phải F):** DECODE S1 mở giữa lúc test suite lần 1 đang chạy (20:48:25Z) — 5 khối test SKIP đúng luật (không ghi file giả, không vi phạm); chạy lại đầy đủ sau khi cửa đóng (21/21 + 29/29). Preview.tsx đổi giữa lúc chạy Chromium O8 (21:22:07Z) — sự kiện skew của P1, T8 chỉ ghi nhận (xem §1), không gán F cho luồng khác.

## 11. Bằng chứng (evidence — `hidden_files/round253-t8/`)

- Scripts: `o8-driver-253t8.sh` (**ĐÃ CÀI (iii)**, dirs = 25), `wait-gate-253t8.sh` (giữ fix F-251-T8-1), `run-webkit-253t8.sh` + `run-chromium-253t8.sh`, `selfcheck-postboot-253t8.sh`, `rebuild-fixtures-253t8.sh`, `replay-1c-253t8.py`, `replay-f-fix-253t8.py`, `replay-wallclock-253t8.py`, `planb-b2-offline-253t8.py`, `extract-253t8.py` (**ĐÃ SỬA guard F-253-T8-1**), `gate-check-253t8.sh`, `marker-gate-253t8.sh`, `phase-gate-253t8.sh`, `test-bootcheck-waiter-253t8.sh`, `test-waiter-glob-253t8.sh`, `test-fail-loud-253t8.sh`, `test-o8gate-glob-253t8.sh` (**ĐÃ MỞ RỘNG G5b/G6/G7/G8 + kiểm marker trước khi ghi file giả**).
- `o8-253t8.log` (21.001 B; O8 DONE 21:22:53Z webkit1=0 webkit2=0 chromium=0); `o8-lock.log` (299 B); `phase-gate-253t8.log` (13.837 B; 67 kiểm / 59 hold / 0 mid-window); `o8-webkit/` (attempt1 + attempt2 JSON 10.283 B mỗi file + 9 PNG + bridge log); `o8-chromium/` (JSON 12.403 B + PNG); `o8-probe/` (chỉ 3 file fixture — KHÔNG có output probe vì attempt1 PASS nên probe không chạy, đúng thiết kế).
- `smoke/test-o8gate-glob-253t8.log` (birth 20:43:13Z — ngoài cửa; 9/9 PASS); `smoke/test-bootcheck-waiter-253t8.log` (16/16); `test-waiter-glob-253t8.sh` KHÔNG ghi log file riêng (bằng chứng: `smoke/waiter-g1..g6-out.txt` + `smoke/wait-gate-docs-test.sh` + output exec rerun 21/21 PASS); `test-fail-loud-253t8.sh` KHÔNG ghi log file (chỉ in stdout — kết quả rerun 29/29 PASS ghi trong output exec của T8, xem báo cáo nộp cờ); `smoke/selfcheck-postboot-253t8-boot25a8b073.txt` (928 B, #214); `smoke/extract-253t8.out` (exit 0).
- md5 lúc đóng (kiểm trực tiếp): bundle `index-B6fQ6OR6.js` `3d284e5b` (1.806.848 B, build 20:47:08Z); preview.tsx `184775a8` (đổi 21:22:07Z); media.ts `c6c98150`; vite.config.ts `ee80d093`; o8w `4994b4fc`; o8-headed `c8acd72e`.
- T56 poll logs (đối chiếu pb): `round253-t56/t56-postboot-poll0-25a8b073.log` (816 B / `aa41c080`, 20:40Z) + `round253-t56/t5-postboot-poll0-25a8b073.log` (816 B / `aa41c080`, 20:41Z) — byte-identical, đều `KET LUAN: DU DIEU KIEN`. **Không có file `POSTBOOT_PASS*` nào cho #214** — gate (a) chỉ đạt nhờ (iii).

## 12. Handoff nợ (cho T10-253 / parent / đợt 254)

- **Parent phán:** (1) POSTBOOT #214 FINAL (T8 đề xuất PASS — xem §4); (2) Marker 142 → 143 (T01 đề xuất — chỉ +#214); (3) DECODE S1-253: 1 file P2 (`volkey253-run2.log` mtime 20:49:20Z) tính mấy F — neo 91; (4) O8 chain 4 → 5 (đề xuất — có lưu ý skew Chromium §1: preview.tsx đổi giữa lúc chạy; parent quyết Chromium có tính FULL PASS không); (5) Kẹt 86n2-P1 cộng dồn GIỮ 46 + chuỗi clean GIỮ 0; chuỗi 84l10-clean GIỮ 6; (6) STALE GIỮ 20; (7) T4-253/P1/P2/P3/P4/T2/T5/T56/T9 CHƯA nộp lúc T8 đóng cờ — T10-253 theo dõi (đặc biệt T4 yên #118 + P4 N2a lần 55 + T56 poll1/POSTBOOT #214 FINAL).
- **Nợ T8-254:** (a) harness không chạy 2 đợt liền (252–253) — nếu brief 254 giao chạy harness, chạy trên bundle mới (sau rebuild P1); kẹt 86n2-P1 vẫn KHÔNG CÓ DỮ LIỆU MỚI; (b) bundle skew: preview.tsx `184775a8` (đổi 21:22:07Z) chưa có trong bundle B6fQ6OR6 — P1 rebuild + T8-254 xác minh lại md5 lúc chạy; (c) extract đã sửa guard — chạy lại khi có summary (phần harness vẫn để trống nếu không có summary — đúng thiết kế mới).
- **Chuỗi (q) đề xuất: T10-253 = 40** (parent-252 = 39).
