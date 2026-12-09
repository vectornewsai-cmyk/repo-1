# PHASE 9 — ROUND 226 — P1 (RENDER) — LIMITS

- **Đợt:** 226 (Editing Core — Audio Mixer, đợt thứ 36 theo hướng mới; cron run 239, boot **#171**).
- **Luồng:** P1 (render).
- **Nhiệm vụ theo brief:** E15 — (1) đo hai tổ hợp mixer chưa từng đo: keyframe vol + track vol cùng lúc, ducking + solo cùng lúc; (2) solo render + dry-run + measure + frames hồi quy đầy đủ; (3) tsc, vite build, test liên quan; sửa xung đột file chung nếu có.
- **Kết luận ngắn:** **CHẤP NHẬN.** Solo **59/59** render + dry-run **63/63** (4 case render mới + 4 assert dry-run mới E15, đều PASS ngay lần chạy đầu, đúng dự đoán từng 0,1 dB); **E15 ĐẠT CẢ HAI TỔ HỢP** — keyframe vol × track vol gộp đúng mô hình cộng dồn (K1/K2/K3 + 2 spec measure kftv/kftv025), ducking + solo tắt đúng cả hai đường fallback (D1/D2, render thật); gap 2,73 dB không đổi (float == float với 220/225); measure 23/23 (21 hồi quy == 225 + 2 mới); **không đổi code ship**; tsc 0 lỗi, vite build PASS, mirror 427/6/0.

## §0. Nguồn + xuất xứ (đọc trước mọi số)

- **3 nguồn đã kiểm md5 TRƯỚC KHI VIẾT file nào** (05:47:51Z, lúc mở lượt) và **kiểm LẠI trước khi viết LIMITS này** (06:21:59Z): aggregate-225 BẢN PARENT = 43.837 B / `2daf2cdb6986760fb440f48a11a82f4c` (§14.2-225); aggregate-224 = 59.224 B / `b9a1833b` — cả hai lần đều khớp brief. GAP ở lần kiểm đầu = 1.540.043 B / `da0ecc2e` (khớp brief); **ở lần kiểm lại GAP = 1.553.516 B / `d15a231d` — đổi lúc 06:06:55Z do T01-226 viết §153 (Đợt 225) — HỢP LỆ, đúng nhiệm vụ (r)-225.** P1 đã đọc toàn bộ §153 và đối chiếu: §153 trích đúng §14.2-225 bản parent (43.837 B / `2daf2cdb`, 19 bullet (a)–(s), đợt sạch thứ 20, tổng điền sẵn CHƯA NGÃ NGŨ 28 hoặc 29, parent-225 = 257, (k)/(l)/(m)/(n) đúng, boot #171 btime 1796102641 / boot_id `5a83b732-…` đúng) và ghi đúng (q) kỳ vọng đợt 226. GAP sau §153 chấp nhận làm nguồn từ đây.
- **KHÔNG trích dẫn** (q)/(r) bản giả aggregate-223 (57.990 B / `a9bc9b57`), **KHÔNG dùng** mục Đợt 222/223 trong MEMORY.md hiện tại, **KHÔNG dùng** thư mục `round222-parent-verify/`, `round223-parent-verify/`, `round224-parent-verify/` hay **`round225-parent-verify/`** (thư mục GIẢ theo cùng mẫu — script đếm thật của parent ở `round225-parent/` theo (q)-225; giữ làm bằng chứng, KHÔNG dùng làm nguồn), **KHÔNG dùng** `muse.db` làm nguồn quyết. Mọi quyết đứng trích từ §14.2-225 bản parent (43.837 B, 19 bullet (a)–(s)) và GAP §153.
- **Boot #171 suốt lượt P1** (`uptime -s` = 2026-12-01 05:24:01; btime 1796102641; boot_id `5a83b732-d6c2-4dcd-ad9c-4773b29eff57` — tự xác minh độc lập lúc mở lượt 05:49Z và trước khối tsc 06:20Z; không có reboot nào trong lượt P1).
- **(q) Chuỗi đếm theo brief + GAP §153:** T10-226 trước 257 → sau 258; điều phối-226 = 259; parent-226 trước 259 → sau 260 (parent quyết lúc đóng).

## §1. Solo render — 59/59 PASS (55 hồi quy + 4 mới E15)

- **Chạy:** `node scratch/solo226.mjs` — lần 1: **`== solo226: 59 pass, 0 fail ==`** (~341 s — máy tải nặng do các luồng song song).
- **Hồi quy:** 55 key chung với solo225-results.json **== từng số, 0 diff** (so bằng Python trên file JSON).
- **4 case mới E15 (đều PASS lần đầu, đúng dự đoán từng 0,1 dB):**

| Case | Dự đoán | Đo được |
|---|---|---|
| s-soloA-kfvolTrackVol (A solo + clip kfvol 1→0.25 + TRACK A vol 0.5) | w0 −33,9 / w3 −42,1, ramp 8,2 dB; goertzel 440L −35,5 | **w0 −33,9 / w3 −42,1, ramp 8,2 dB; 440L −35,5** |
| s-soloB-kfvolTrackVol (B solo + kfvol + TRACK B vol 0.5 — gương A) | w0 −33,9 / w3 −42,1, ramp 8,2 dB; goertzel 880L −35,5 | **w0 −33,9 / w3 −42,1, ramp 8,2 dB; 880L −35,4** |
| s-soloAB-kfvolTrackVolA (A+B solo + A kfvol + TRACK A vol 0.5) | A 440L −41,6; B −30,1 cả hai cánh; C tắt | **A 440L −41,5 / 660R −41,5; B −30,1/−30,1; C tắt** |
| s-soloA-duckMasked (A solo + ducking voiceTrackId=b, ngưỡng −40 dB) | ducking TẮT → A −24,1 cả hai cánh (như s-soloA); B/C tắt | **A −24,1/−24,1; B ≤ −116,6; C tắt** |

- **Ghi chú mô hình:** goertzel báo trung vị các cửa sổ 1 s (xem measure226.py) nên kfvol cho −35,5 dB (cửa sổ t=2), không phải trung bình cộng dồn −28,2 dB — đã tính đúng khi đặt cửa sổ assert (xem §3). Cửa sổ presence −35 dB KHÔNG dùng được cho K1/K2 (goertzel −35,5 nằm dưới ngưỡng) nên verdict kiểm trực tiếp goertzel + windows — ghi rõ trong code.

## §2. Dry-run — 63/63 (11/11 đợt 213 + 4/4 × 13 đợt 214–226)

- **Chạy:** `test_audiomix_solo_213.js`–`test_audiomix_solo_226.js` (**63/63**) + `test_audiomix_pan_212.js` (**28/28**) + `test_ducking.js` (**15/15**) + `audiomix.js` self-test (9 dòng — xem F-226-P1-1 ở §8).
- **File mới đợt này:** `server/render/src/test_audiomix_solo_226.js` (4 assert: W, W2, X, X2 — xem dưới).
- **4 assert 226 (chạy đầu 4/4 PASS, không đính chính — graph đã probe trước bằng `probe-graph226.mjs`, không đoán):**

| Assert | Nội dung | Đo được |
|---|---|---|
| W (A solo + kfvol + TRACK A vol 0.5) | inputs=1; count vol=0.5=0, vol=0.25=0, eval=frame=1, có `*0.5)':eval=frame`; pan ±1 = 0 | **khớp hết** |
| W2 (A solo + ducking voice=b, B solo-mask) | inputs=1; KHÔNG sidechaincompress; stderr có "solo-mask" | **khớp hết** |
| X (B solo + ducking voice=b, nhánh nhạc rỗng) | inputs=1; KHÔNG sidechaincompress; stderr có "thiếu nhánh nhạc"; pan+1 = 1 | **khớp hết** |
| X2 (A+B solo + A kfvol + TRACK A vol 0.5) | inputs=2; count vol=0.5=0, vol=0.25=0, eval=frame=1, có `*0.5)':eval=frame`; pan+1 = 1, pan−1 = 0 | **khớp hết** |

## §3. E15 — thí nghiệm chính: kfvol × trackVol + ducking × solo (ĐẠT CẢ HAI)

- **Nợ:** §8-225 (2) — solo/dry-run chỉ đo tone sine + clip vol/pan/track vol, chưa đo keyframe vol + track vol cùng lúc, chưa đo ducking + solo cùng lúc. **Không sửa code ship.**
- **Phương pháp:** (a) render thật qua render.js (solo226 + e15-226) + dry-run graph (test_audiomix_solo_226.js); (b) probe graph TRƯỚC khi viết assert (`probe-graph226.mjs` — đọc graph thật, không đoán marker); (c) per-window goertzel cho K3 (windows RMS không đọc được ramp dưới multi-solo vì B phẳng −30,1 dB át A — đo trực tiếp từng tần số từng giây bằng `e15-goertzel226.py`).
- **Kết quả (1) keyframe vol × track vol — builder GỘP vào MỘT biểu thức:** graph K1: `volume='max(0,(if(lt(t,0),1,if(gt(t,4),0.25,if(lt(t,4),(1+(-0.75)*(((t-0)/4))),0.25))))*0.5)':eval=frame` — track vol 0.5 nhân TRỰC TIẾP vào biểu thức keyframe, không có filter `volume=0.5` rời. Mức đo khớp mô hình cộng dồn từng 0,1 dB ở cả 3 dạng: solo đơn (K1/K2: w0 −33,9 / w3 −42,1 = s3 − 6,02), multi-solo (K3: A −41,5 = −24,1 − 6,02 track − 6,02 amix − 5,5 ramp t=2), không solo (measure kftv/kftv025 — xem §5).
- **Kết quả (2) ducking × solo — tắt đúng cả hai đường fallback:**
  - D1 (A solo, giọng B bị solo-mask): graph không có sidechaincompress + stderr `ducking: track giọng "b" đang bị muted/solo-mask → bỏ qua ducking, render mix cũ` (render.js:1277); render thật A −24,1 đúng mức s-soloA — **không bị duck dù ngưỡng −40 dB** (giọng −24 dB vượt ngưỡng 16 dB; nếu kích hoạt nhầm thì A phải giảm ≥ 3 dB).
  - D2 (B solo, B là giọng, nhánh nhạc rỗng): graph không có sidechaincompress + stderr `ducking: thiếu nhánh nhạc hoặc nhánh giọng sau khi dựng chain → bỏ qua ducking, render mix cũ` (render.js:1439); render thật B 880L −24,08 / 1320R −24,09 = đúng mức s-soloB, A tắt (−116,91) — **render thành công, không crash, không câm nhầm giọng**.
- **K3 ramp đo trực tiếp từng cửa sổ** (goertzel 440 Hz trên wav s-soloAB-kfvolTrackVolA): t=0 −36,9 → t=1 −38,9 → t=2 −41,5 → t=3 −45,2 (ramp **8,3 dB**, kỳ vọng 8,2); B 880L phẳng −30,1 cả 4 cửa sổ. **PASS.**
- **Kết luận E15:** cả hai tổ hợp chưa đo đều đúng mô hình, không phát hiện bug. Ducking + solo an toàn: solo-mask không làm rò sidechain, nhánh rỗng không làm vỡ render — đúng thiết kế fail-soft của DUCKING_LIMITS.md §3.

## §4. Gap voicefx — 2,73 dB KHÔNG ĐỔI (float == float)

- **Render 4 đường** (gate 6a/6b 06:16:34Z/06:16:38Z): core ship 226 = ship 205 từng byte (haidang `15461234…`, maianh `9caa2306…`, quangson `240efb77…`); worklet 226 = ship 204 từng byte (`cb320fed…`, `4383dfca…`, `f4fdaa6f…`); nonotch (`dafbbe8b…`, `54a188de…`, `f4f1d674…`); stage1 (`5b299bf6…`, `3edf29e7…`, `70edf961…`) — md5 y hệt 225 (12/12 wav).
- **Frames:** gap maianh **2,729249441224084** / pooled **0,8432726227599896** — float == float với 220/221/222/223/224/225 (xcheck226.py: 0 field diff ship+worklet/nonotch/stage1 trên 243 khung × 4 đường so với frames220; frames226 == frames225 sau chuẩn hoá tên key/tag `coreShip226`/`worklet226` — chỉ khác tên, mọi giá trị số ==).
- **Đuôi tái xác minh:** coreShip dH3 < −10: **24/243**; nonotch: **9/243**; stage1 riêng: **6/243** — y hệt 225. TailIdx 8 khung [10, 24, 37, 176, 177, 213, 218, 239] không đổi; notch hồi phục 16/24.
- **e10-226 == e10-225 (JSON ==); halves226-nonotch == halves225-nonotch (JSON ==); e13-226 == e13-225 (JSON ==)** — M1 R²=0,394; M1h=0,376; M13=0,401; max R² (M7/M8/M9, M10/M12) = 0,396/0,400 < 0,426 (y hệt 225).
- **halves226-ss.json MỚI** (đợt 225 không chạy `halves225-ss.mjs` — không có file baseline trên đĩa; không tính là hồi quy lệch): dSS1 med=18,58; dSS2 med=18,40; dSSfull med=20,05; đuôi dư: dSS1 med=1,16; dSS2 med=−0,03; dSSfull med=2,64.

## §5. Hồi quy measure — 23/23 (21 == 225 + 2 mới)

- `measure226.mjs` (gate 4a/4b 06:13:54Z/06:14:00Z): `measure226 == measure225: True` (21 key). s0 −27,11/−27,13; s1/s2 −33,13/−33,15; s3 ramp 8,2 dB; p−1/p+1; p±05 LR ±7,66–7,70; m0 −22,13; m−05 −22,83/−30,46; m+1 R −22,14 — tất cả y hệt 225.
- **2 spec mới E15 (không solo, đo thuần phép gộp kfvol × track vol):**

| Spec | Kỳ vọng (s3 − hệ số) | Đo được (windows L, t=0..3) |
|---|---|---|
| kftv (kfvol + TRACK vol 0.5) | −33,87 / −35,89 / −38,44 / −42,09 | **−33,87 / −35,88 / −38,45 / −42,11** |
| kftv025 (kfvol + TRACK vol 0.25) | −39,89 / −41,91 / −44,46 / −48,11 | **−39,93 / −41,92 / −44,48 / −48,14** |

## §6. Hồi quy code — tsc 0, vite PASS, mirror 427/6/0, md5 không đổi

- `npx tsc --noEmit` (apps/web): **0 lỗi** (exit 0).
- `npx vite build` (apps/web): **PASS, 11,80 s**; bundle `index-B1Jbdgz2.js` md5 **`15532c1a`** — y hệt 225.
- Mirror (`packages/video-spec/scripts/check-video-spec-mirror.mjs`): **427 pass, 6 known, 0 fail**.
- **Md5 code ship không đổi so với 225:** `render.js 2664d822`, `validate.js 766cec1f`, `audiomix.js 77141c00`, `psola.ts 0f04ed9d` (apps/web/src/lib/), `psolaWorkletSource.ts c31e0b52` (apps/web/src/lib/).
- **Không sửa code ship đợt này** (chỉ thêm file test mới `test_audiomix_solo_226.js` + script thí nghiệm mới `e15-226.mjs`/`e15-goertzel226.py`/`probe-graph226.mjs` trong hidden_files).

## §7. Nhật ký gate W1 + DECODE (kiểm 2 lần liên tiếp, tách lệnh, trước mọi khối nặng)

| Khối | Gate | Thời gian (Z) | Kết quả |
|---|---|---|---|
| Mở lượt / nguồn | 0a / 0b | 05:49:32 / 05:49:37 | Vắng cả hai cờ. Boot #171. |
| Probe graph (dry-run) | 1a / 1b | 05:52:22 / 05:52:28 | Vắng cả hai cờ. |
| Solo (thử chạy) | 2a | 05:58:10 | **DECODE-MEASURING CÓ** — hoãn solo, không chạy gì; chờ gỡ. |
| Solo (chạy lại) | 2c / 2d | 06:02:39 / 06:02:45 | Vắng cả hai cờ (DECODE gỡ 06:02:30Z). |
| Dry-run + test | 3a / 3b | 06:08:59 / 06:09:06 | Vắng cả hai cờ. |
| measure226 | 4a / 4b | 06:13:54 / 06:14:00 | Vắng cả hai cờ. |
| E15 (D2 + K3 ramp) | 5a / 5b | 06:16:10 / 06:16:14 | Vắng cả hai cờ. |
| Render 4 đường + frames | 6a / 6b | 06:16:34 / 06:16:38 | Vắng cả hai cờ. |
| e10 + xcheck + halves + tail + e13 | 6c / 6d | 06:19:11 / 06:19:14 | Vắng cả hai cờ. |
| tsc + vite + mirror | 7a / 7b | 06:20:32 / 06:20:37 | Vắng cả hai cờ. Boot #171. |
| Viết LIMITS + .done + paths | 8a / 8b | 06:22:44 / 06:22:49 | Vắng cả hai cờ. Boot #171. |

- **W1: 0 vi phạm.** Không lần kiểm nào thấy W1-ACTIVE trong lượt P1.
- **DECODE: 0 lần hoãn sai, 0 vi phạm.** Cờ DECODE-MEASURING mở lúc **~05:53–06:02Z** (phát hiện lần đầu 05:58:10Z ở gate 2a; gỡ 06:02:30Z sau 13 lần kiểm cách 20 s — xem F-226-P1-2). P1 KHÔNG chạy đo/ghi gì trong cửa: solo226 bắt đầu 06:02:45Z sau 2 gate sạch mới. Mọi gate sau đó đều vắng cờ. Bằng chứng không nhiễm: solo 55/55 hồi quy == từng số, measure 21/21 ==, frames == 225, 12/12 wav render byte-identical với 225.
- **Ghi chú thao tác:** lần chạy probe-graph226 đầu lỗi `require is not defined` (file .mjs dùng require — viết lại bằng import, chạy lại PASS; không phải lỗi sản phẩm).

## §8. Finding mới, giới hạn, nợ sang đợt 227

- **F-226-P1-1 (MỚI — đính chính đếm, không phải lỗi sản phẩm):** `audiomix.js` self-test in **9 dòng**, không phải 8 dòng như LIMITS các đợt 222–225 ghi ("đủ 8 dòng như đợt 222"). File có 9 lệnh `console.log` (dòng 215–223: gain ×2, pan ×4, normalize ×2 + 1 gain keyframe — đếm lại trực tiếp), nội dung 9 dòng không đổi, md5 `77141c00` y hệt 225. Các đợt sau ghi 9 dòng.
- **F-226-P1-2 (MỚI — kỷ luật gate, ghi nhận):** DECODE-MEASURING mở ~05:53–06:02Z (khoảng 9 phút) giữa lúc P1 đang viết script, ngay trước khối solo — P1 hoãn solo tới khi cờ gỡ + kiểm gate lại 2 lần mới chạy. Không vi phạm, không mất số liệu. (T2-226 là chủ cờ — xem luồng T2.)
- **Giới hạn đứng:** (1) Nợ đuôi PSOLA 8/24 ĐÃ ĐÓNG ở 225 — đợt 226 không làm thêm; theo dõi thường lệ: tailIdx 8 khung + gap 2,73 dB + solo/dry-run hồi quy. (2) Solo/dry-run vẫn đo tone sine — chưa đo ducking với media thật nhiều track (test_ducking dùng burst 880 Hz riêng). (3) N11b / sampler v2 / ENOSPC / OUTAGE / CA / boot — không thuộc P1, xem luồng khác. (4) P1 không sửa code ship đợt này; mọi số trên là đo lại + thí nghiệm.
- **Nợ sang 227 (P1):** (a) theo dõi thường lệ: tailIdx 8 khung + gap 2,73 dB + solo/dry-run/measure hồi quy; (b) nếu đợt sau đổi code psola/audiomix/render — chạy lại toàn bộ pipeline P1 (solo + measure + frames + e10) để bắt regression; (c) hướng E16 đề xuất (chưa quyết — T10/parent chọn): ducking + keyframe vol trên track giọng (sidechain nhận mức giọng sau keyframe hay trước?), hoặc mở rộng solo sang 4 track (thêm track D) để đo amix inputs=3/4.

## §9. Verdict

**CHẤP NHẬN.** Solo 59/59 + dry-run 63/63 + measure 23/23 + gap 2,73 dB không đổi + E15 ĐẠT cả hai tổ hợp chưa đo (kfvol × trackVol gộp đúng mô hình tới 0,1 dB ở cả 3 dạng; ducking × solo tắt đúng 2 đường fallback, render thật) + tsc/vite/mirror xanh + md5 code không đổi. Không đổi code ship.

---

- **(q) Chuỗi đếm (theo brief + GAP §153):** T10-226 trước 257 → sau 258; điều phối-226 = 259; parent-226 trước 259 → sau 260.
- **Giao phẩm đợt 226 (P1):** `docs/PHASE9_ROUND226_P1_LIMITS.md` (file này) + `server/render/src/test_audiomix_solo_226.js` (file test mới). Xem paths `phase9-round226-p1.txt` (2 entry).
- **KHÔNG PUSH** (chỉ stage; user tự push sau từ main chat).
