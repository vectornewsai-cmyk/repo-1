# PHASE9_ROUND260_P1_LIMITS.md — P1-260: A/B/C + FPS + sửa bước lùi −3 frame

Đợt 260, luồng P1 (sản phẩm). Mở đợt 17:35:51Z 08/12/2026 (00:35:51 +07
09/12). Nộp sớm ~19:35:51Z; hạn cứng 20:35:51Z. Boot mở đợt #226
(btime 1796745142 = 15:52:22Z, boot_id 86e54f40-e21d-45a5-a8e8-a037757c5afb);
reboot #46 giữa đợt ~17:52:58Z (btime #227 = 1796752378; xem §13 —
số 17:53:14Z ghi trước là giờ start /proc/1, đã đính chính) → boot #227 (boot_id
a4ea1cdc-f647-47fb-9516-efc94bb9c6fc) — đã xác minh lại trên đĩa sau reboot,
không mất dữ liệu (dist/kit/MODE nguyên vẹn; chỉ /tmp bị wipe lại).

## §1. Tóm tắt (1 dòng)

**Bước lùi −3 ĐÃ SỬA GỐC** (dung sai 2 → 4 frame, bằng chứng diag ghi nhãn);
**A/B/C đều KHÔNG đạt MAE stab10 ≤ 15** (A 18,31 / B 20,25 / C 16,00 —
C tốt nhất nhưng chưa đạt, H1 VẪN MỞ); **FPS sạch 1,00× trên 2/5 run
sạch** (B rep1 0,92×, C rep1 1,08×) nhưng dao động lớn theo tải máy
(diag 0,34×) — không kết luận chắc chắn; **/tmp wipe là TOÀN BỘ /tmp**
lúc reboot (mâu thuẫn 259 đã khép); **23/23 slot valid mọi run** (5 run),
chỉ 1 slot cần attempt 2 trong cả đợt (A rep1).

## §2. Sửa gốc bước lùi −3 frame (nợ 259 §3.2/§8.2) — ĐÃ SỬA, ĐÃ ĐO LẠI

### 2.1 Chẩn đoán (diag-260, probe đã vá ghi nhãn vào mọi drop + tailFull 40 entry)

Chạy diag 18:36:51–18:37:53Z (3 slot t2, frame mode, máy yên loadavg 0,74),
6/6 pass. Kết quả:

- **Ở cuối MỌI lượt phát t2, nhãn rVFC chạy trước currentTime đúng +3 frame**
  (stab10/15-t2: tick/ct = 64, rvfc = 67) tới **+4 frame** (static p8:
  tick/ct = 65, rvfc = 69); đồng thời tick/ct **LÙI 1 frame sau pause**
  (65→64, 66→65). Đây là đúng cặp số của các sự kiện −3 ở 259 (64←67,
  60←63 — 13 bản ghi, 7 sự kiện riêng).
- **Tick đổi nguồn nhãn rVFC → ct-fresh được quan sát trực tiếp**
  (static p6→p7: prevLab tick 118 / rvfc 117 / ct 118 src rvfc →
  lab tick 116 / rvfc null / ct 116 src ct-fresh): khi tick sau pause
  không còn nhãn rVFC (pump chưa kịp bắn lại), nhãn hiệu dụng rơi về
  ct-fresh — lùi đúng bằng độ lệch rVFC−ct.
- Cơ chế: (i) trong lúc phát, frame trình chiếu (rVFC) chạy trước
  currentTime 3–4 frame ở cuối lượt; (ii) sau pause, nhãn hiệu dụng
  (rVFC hoặc ct-fresh) đọc về đúng currentTime; (iii) tick đó nhãn 64
  trong khi prevFrameIdx còn 67 (rvfc) → lùi 3 > dung sai 2 → reseed
  sai → tracked = 1 → attempt retry. **−3 là nhiễu NHÃN sau pause,
  không phải video thật sự lùi frame, không phải seek lùi.**

### 2.2 Sửa

`apps/web/src/lib/stabilizePreview.ts`:
`STABILIZE_RESEED_MAX_BACKSTEP_FRAMES`: **2 → 4** (comment ghi bằng chứng
diag-260; lịch sử 259 giữ nguyên trong comment). Độ lệch nhãn tối đa đo
được là 4 frame nên dung sai 4 bao đúng nhiễu nhãn; seek lùi thật ≥ 5
frame mới reseed. Không đổi toán học correction/smoothing/zoom; nhánh giữ
jitter-hold (`preview.tsx`) và quyết định reseed (helper) cùng dùng hằng
này. MODE cuối đợt vẫn `frame` (dòng 283), MIN_INTERVAL_MS = 33,
BLUR_HALF_RES = true, LABEL_FORCE = null — không đổi.

Test:
- Mới `apps/web/src/lib/stabilizePreview260P1.test.ts` (12 check): khóa
  ranh giới mới — lùi 3 (64←67, 60←63) và lùi 4 (65←69) → KHÔNG reseed;
  lùi 5 → reseed; lùi 3 hai lần liên tiếp → KHÔNG reseed; tiến 60/61,
  chưa có luma, NaN, maxBackstep tùy chỉnh (2 khôi phục hành vi 259,
  0 khôi phục hành vi cũ).
- `apps/web/src/lib/stabilizePreview259P1.test.ts`: cập nhật 2 check theo
  hành vi mới CÓ CHỦ Ý (check 1: hằng = 4, cũ 2; check 6: lùi 3 →
  KHÔNG reseed, cũ reseed) — ghi rõ "đổi ở 260" trong test. Các check
  còn lại giữ nguyên.
- `tsc --noEmit`: exit 0 (18:42:31Z).
- `run-tests260.sh`: **FAIL = 0** (245–256, 259, 260 PASS, 150 dòng ok,
  chạy lại 18:43Z). LƯU Ý: test 246 từng FAIL trong-suite lần đầu
  (tăng tốc 1,46× < 2× — test timing-flaky đã biết từ 259); chạy lại
  thì PASS trong-suite; chạy riêng 5 lần: 3 PASS / 2 FAIL (1,91×, 1,55×)
  dưới tải máy — flaky do tải, KHÔNG phải hồi quy (246 không chạm reseed).
  Ngoài ra run-tests260.sh ban đầu bị sed 259→260 làm mất test 259 khỏi
  danh sách — đã sửa lại thành `... 256 259 260` và chạy lại đủ.

### 2.3 Đo lại sau sửa (5 run A/B/C + diag)

| Run | Mode | gap −3 | gap −4 | Valid | Attempt 2 |
|-----|------|--------|--------|-------|-----------|
| diag (pre-fix, chỉ t2) | frame | 0 | 0 | 3/3 t2 | 0 |
| A rep1 | time | 0 | 0 | 23/23 | 1 slot |
| B rep1 | frame | 1* | 0 | 23/23 | 0 |
| C rep1 | off | 0 | 0 | 23/23 | 0 |
| A rep2 | time | 0 | 0 | 23/23 | 0 |
| B rep2 | frame | 0 | 0 | 23/23 | 2 slot |

\* Gap −3 duy nhất sau sửa (B rep1, static720/stab10 att 1, 144←147,
lab ct-fresh 144 sau prevLab rvfc 147, playId 15→16) **KHÔNG phải
reseed giữa lượt phát**: nó là seed do **đổi clip** (key shaky→static
lúc chuyển fixture FPS → static; quỹ đạo bắt buộc reset vì luma cũ
vô nghĩa) — seed frame 144 chỉ tình cờ lệch 3 so với frame trước vì
đúng độ lệch nhãn lúc đó. Không tốn attempt nào: slot static tự seed
lại ở 0 (playId 17) và tracked 27/27, valid ngay attempt 1.
**Kết luận: 0 reseed giữa lượt phát do −3 trong cả 5 run sau sửa**
(259: 7 sự kiện/5 run). Nợ −3 ĐÓNG (chờ parent phán).

### 2.4 Giới hạn của sửa

- Dung sai 4 là bao theo độ lệch nhãn ĐO ĐƯỢC (tối đa +4). Nếu máy tải
  nặng hơn làm rVFC lệch > 4 frame, −5 có thể reseed sai trở lại —
  chưa quan sát được trường hợp này ở 260 (tải cao nhất loadavg 7,55
  lúc FPS B rep2, không có drop −5).
- Seed do đổi clip (key change) vẫn reseed đúng như thiết kế — gap −3
  dạng này sẽ còn xuất hiện ở biên fixture, là hành vi đúng, không phải
  lỗi.

## §3. A/B/C — MAE stab10 (gộp 2 lần lặp A/B, C 1 lần; `means-260-p1.py`)

Blur-half BẬT cả 3 arm; cùng code sửa tracked=1 + raw-wait settle;
KHÔNG pooled-3 gộp arm (sai phương pháp — 258). MAE so render MP4
trích đúng khung hiển thị, BT.709, `none` BÁC BỎ làm noise-control
(xem §3.2).

| Arm | MODE | stab10 (n, sd, khoảng) | stab15 | stab21 | stab9v | bal |
|-----|------|------------------------|--------|--------|--------|-----|
| A | time-33 | **18,31** (n=6, sd 1,92, 15,48–20,96) | 19,23 | 16,63 | 18,05 | 18,42 |
| B | frame-2 | **20,25** (n=6, sd 4,19, 16,35–27,83) | 14,96 | 15,00 | 16,74 | 19,02 |
| C | off | **16,00** (n=3, sd 2,99, 12,60–18,20) | 14,64 | 15,05 | 15,23 | 16,56 |

Mục tiêu stab10 ≤ 15: **A KHÔNG ĐẠT, B KHÔNG ĐẠT, C KHÔNG ĐẠT**
(C gần nhất, 16,00). **H1 VẪN MỞ.** Chênh lệch: B−A = +1,94 (stab10)
/ −1,32 (stab9v); C−A = −2,31 / −2,82; C−B = −4,25 / −1,51. Arm tốt
nhất stab10 và stab9v đều là C (off). Độ lặp lại: A rep1 17,65 vs
rep2 18,97 (lệch 1,33); B rep1 18,84 vs rep2 21,66 (lệch 2,82 —
rep2 có 1 giá trị 27,83 kéo mean).

### 3.1 So với 259

259 (gộp 2 lần lặp): A 19,02 / B 19,74 / C 20,22. 260: A 18,31 (−0,71),
B 20,25 (+0,51), C 16,00 (−4,22). Cải thiện ở C là lớn nhất nhưng
n=3, khoảng 12,60–18,20 — chưa đủ tin để tuyên bố C vượt trội; cần
thêm rep C ở đợt sau nếu parent muốn. Không arm nào chạm ≤ 15 ở cả
hai đợt liên tiếp.

### 3.2 Noise-control (slot không phụ thuộc stride)

Các slot xác định (static/noisy/deint/comb/seek): spread = **0,00**
mọi rep — pipeline xác định, MAE chênh lệch giữa arm là thật (do
khung hiển thị khác nhau), không phải nhiễu đo. Slot `none`: spread
12,49 (rep1) / 15,89 (rep2) — KHÔNG phải nhiễu pipeline mà là hàm
bậc thang của khung được lấy mẫu (bằng chứng: A/C rep1 rawCt = 2,067
→ MAE 14,75 byte-identical; B rawCt = 2,1 → 2,26). `none` tiếp tục
BÁC BỎ làm noise-control (quyết 259 đứng).

### 3.3 Settle / overshoot (raw-wait, snapshot played, attempt được chọn)

- A rep1: exact 8 / stable 8, rawCt == targetT 8/16, overshoot mean 0,085 s.
- A rep2: exact 4 / stable 12, rawCt == targetT 4/16, overshoot mean 0,140 s.
- B rep1: exact 5 / stable 11, rawCt == targetT 5/16, overshoot mean 0,087 s.
- B rep2: exact 0 / stable 16, rawCt == targetT 0/16, overshoot mean 0,127 s.
- C rep1: exact 5 / stable 11, rawCt == targetT 5/16, overshoot mean 0,079 s.
- Budget 0 / unknown 0 mọi run. Settle ổn định; overshoot 0,08–0,14 s
  (cùng cỡ 259: 0,146–0,275 s, nay thấp hơn).

## §4. FPS preview (paints thật 720p, off/stab10/bal)

Quy tắc 259: chỉ tính tỉ lệ khi off ≥ 18 paints/s (máy yên); off < 18
là sập, loại. **LỖI SCRIPT ĐÃ SỬA TRONG ĐỢT NÀY:** `means-260-p1.py`
đọc FPS từ `run-{R}.log` (chứa CẢ 2 rep, run260.sh không xoay log)
nhưng lấy khớp CUỐI cho cả 2 rep → rep1 bị ghi bằng số rep2; kết
luận cũ "FPS sạch 1,08× (ĐẠT)" là SAI. Đã sửa: rep1 lấy khớp ĐẦU,
rep2 lấy khớp CUỐI, chạy lại — số đúng dưới đây (đối chiếu trực tiếp
từng dòng log).

| Run | off | stab10 | bal | stab/off | Kết luận |
|-----|-----|--------|-----|----------|----------|
| diag (frame, pre-fix) | 19,39 | 6,57 | 7,40 | 0,34× | SẠCH |
| A rep1 (time) | 11,73 | 7,93 | 2,11 | — | SẬP (loadavg 0,31 trước FPS) |
| A rep2 (time) | 11,21 | 7,13 | 2,40 | — | SẬP (loadavg 5,65) |
| B rep1 (frame) | 29,19 | 26,93 | 17,19 | 0,92× | SẠCH |
| B rep2 (frame) | 8,55 | 1,86 | 2,95 | — | SẬP (loadavg 7,55) |
| C rep1 (off) | 23,20 | 25,07 | 15,27 | 1,08× | SẠCH |

**FPS sạch: mean 1,00× trên 2/5 run sạch (0,92× + 1,08×) — đúng ngưỡng
1,00× nhưng chỉ trên 2 run.** Dao động rất lớn theo tải máy trong cửa
sổ đo (diag 0,34× cùng mode frame; B rep1 0,92× vs B rep2 sập) — tỉ lệ
FPS bị tải máy chi phối, không phải MODE. **KHÔNG kết luận chắc chắn
rằng stab đạt 1,00×; cần đo lại khi máy thật sự yên (ít luồng song
song).** bal/off sạch: 0,38× (diag), 0,59× (B rep1), 0,66× (C rep1).
RenderFrame profile (run sạch): B rep1 stab mean 11,69 ms (n=112,
track 63 lần, skipped 47); C rep1 stab mean 13,85 ms (n=122,
track 117 lần) — tracking không phải nút cổ chai ở run sạch.

## §5. Quỹ đạo / validity (mọi run)

- Validity: **23/23 valid mọi run** (5 run A/B/C + diag 3/3 t2).
  Chỉ 1 slot cần attempt 2 trong cả đợt (A rep1); B rep2 có 2 slot
  attempt 2 — đều do tracked < MIN ở attempt 1 (không phải −3).
- Settle: exact + stable 23/23 mọi run; budget 0, unknown 0.
- tracked < 5 (attempt): A rep1: 1, A rep2: 0, B rep1: 0, B rep2: 2,
  C rep1: 0 — tổng 3 attempt trong 5 run, đều hồi phục bằng retry
  (validity vẫn 23/23 mọi run); không attempt nào dính −3.

## §6. Phạm vi /tmp wipe — ĐÃ KHÉP (mâu thuẫn (p)(15) đợt 259)

Quét toàn bộ /tmp bằng python os.walk (lúc mở đợt, trước reboot #46):
**0 file có mtime < 1796745142 (15:52:22Z, reboot #45).**
`/tmp/round259-p1/` (16 entry) toàn mtime 15:53:39–15:55:43Z — TẠO LẠI
sau reboot bởi run-tests259.sh + click-test. `/tmp/dist259-*` đã mất,
không tạo lại. **Kết luận: wipe là TOÀN BỘ /tmp lúc reboot #45; T4
thấy round259-p1 còn nguyên lúc 17:14Z vì đó là bản TẠO LẠI, không
phải bản sống sót.** Reboot #46 giữa đợt 260 (~17:53:14Z) cũng wipe
lại /tmp (đã xác minh: `/tmp/dist260-verify` mất; kit + dist + MODE
còn nguyên vì không nằm trong /tmp).

## §7. dist/ + bundle cuối (cho T8-260 đo O8)

- dist/ lúc mở đợt: đã có lại (một luồng 260 khác copy lại 17:41:36Z),
  bundle DJQzwyP8 md5 `2fbf1676` (khớp 259). Rebuild xác định của P1
  lúc 17:46:20Z khớp byte → P1 KHÔNG copy lại lúc đó (tránh phá đo
  của luồng khác).
- **Bundle cuối (sau sửa): `index-kGV2iAMw.js`, 1.812.403 B,
  md5 `ca7c2bf17554fec6459c0e052eff88ab`; css `index-Cx8dFzfR.css`,
  70.163 B, md5 `0cd00207f1c42c55ce26357baad476ee` (css không đổi).**
- Build xác định: rebuild lần 2 byte-identical (md5 khớp).
  **Flip: 19:11:32Z** (gate CLEAR 19:11:32Z, copy `/tmp/dist260-final`
  → `apps/web/dist/`; bundle cũ DJQzwyP8 đã xóa khỏi dist/assets
  lúc 19:11:43Z sau gate CLEAR — dist/ nay chỉ còn bundle cuối;
  `index.html` trỏ `index-kGV2iAMw.js`).
- MODE cuối: `frame`. **T8-260 đo O8 trên bundle kGV2iAMw
  (md5 ca7c2bf1), flip 19:11:32Z.**
- LƯU Ý: dist/ là thư mục dùng chung giữa các luồng 260 — các luồng
  khác đang đo trên dist/ cần biết bundle đã đổi lúc 19:11:32Z.

## §8. Kiểm chứng cuối (source cuối, sau sửa)

- `tsc --noEmit`: exit 0.
- `run-tests260.sh`: FAIL = 0 (245–256, 259, 260; 150 dòng ok) —
  xem §2.2 về test 246 flaky.
- Click-test cuối trên source cuối: **8/8 PASS** (19:12:11Z) —
  B1 denoise (pixel đổi thật), B2 stabilize (không zoom giả),
  B3 tắt preview (về đúng khung gốc), B4 bật lại, B5 deinterlace,
  B6 preset Balanced, H9 0 lỗi trang.
- Seek-compare: chạy trong mỗi run (seek 3 lần comb720/deint-d05) —
  **5,7087 / 5,9985 / 6,2161 trong CẢ 5 run, byte-identical với 259**
  (5,7087 / 5,9985 / 6,2161) — seek hoàn toàn xác định, không phụ
  thuộc arm hay đợt.

## §9. Nợ đứng / việc chưa xong

- **H1 VẪN MỞ** (không arm nào MAE stab10 ≤ 15; C gần nhất 16,00).
  Cần thêm rep C (n=3, khoảng rộng) nếu parent muốn khẳng định C.
- FPS sạch chưa ổn định (chỉ 2/5 run sạch; tỉ lệ dao động 0,34–1,08×
  theo tải) — đo lại khi máy yên.
- DECODE-260: P1 tự báo? Không — đợt này P1 không ghi DECODE (P3-260
  phụ trách; DECODE-260 lên 17:45:27Z, đóng 18:25:34Z — P1 đã chờ
  gate đúng). Không có F mới của P1 đợt này (F-259-P1-1 đã đóng
  bằng quy trình kiểm gate trước mọi lần ghi — đợt này gate được
  kiểm trước MỌI lần ghi repo-1: các lần kiểm đều CLEAR).
- W1-260: lên 18:25:34Z, đóng ~18:35:37Z — P1 chờ đúng, không ghi
  trong cửa W1.

## §10. Số liệu tổng đợt 260 (P1)

- 5 run A/B/C hoàn thành (A×2, B×2, C×1) + 1 diag (3 slot t2) +
  1 click-test cuối: tất cả exit 0.
- MAE stab10 gộp: A 18,31 / B 20,25 / C 16,00 (xem §3).
- FPS sạch: 1,00× (2 run sạch) — chưa chắc chắn (xem §4).
- −3: 0 reseed giữa lượt phát sau sửa (xem §2.3).
- /tmp wipe: toàn bộ /tmp lúc reboot (xem §6).
- Bundle cuối: kGV2iAMw, md5 ca7c2bf1, flip 19:11:32Z, MODE frame.

## §11. Kit + bằng chứng (đường dẫn)

Kit P1-260: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round260-p1/`
— `probe-260-p1-parity.mjs` (vá trajDiag ghi nhãn + `tailFull` + SLOT
filter), `run260.sh` (COPY_DIST), `gate260.sh`, `wait-decode260b.sh`,
`wait-w1-260.sh`, `run-tests260.sh` (đã sửa danh sách năm + ghi chú),
`run-heavy260.sh`, `merge-260-p1.mjs`, `compare-260-p1.mjs`,
`compare-260-p1-seek*.mjs`, `exp-traj260.py`, `means-260-p1.py`
(đã sửa lỗi FPS rep — xem §4), `skip-260-p1.py`,
`clicktest-enhance-preview260-pipe.mjs`, `eperm-retry.mjs`,
`DIAG260-NOTES.md`, `means-260-p1.log`, `tsc260.log`, `tests260.log`,
`build260-final.log`, `run-{A,B,C}.log`, `probe-diag260-stdout.log`,
`clicktest-final260-stdout.log`, `headed-parity-diag/`,
`headed-parity-run{A,B,C}[-retry1]/` (mỗi run: probe-*-results.json,
compare-*-results.json, compare-*-seek-results.json, .rgb).

Code đổi (repo-1): `apps/web/src/lib/stabilizePreview.ts` (hằng 2→4 +
comment), `apps/web/src/lib/stabilizePreview259P1.test.ts` (2 check),
`apps/web/src/lib/stabilizePreview260P1.test.ts` (mới),
`apps/web/dist/index.html` + `apps/web/dist/assets/index-kGV2iAMw.js`
(bundle cuối), `docs/PHASE9_ROUND260_P1_LIMITS.md` (file này).

## §12. Chờ quyết parent

(a) Nợ −3: ĐÓNG hay giữ mở (xem §2.3 — 0 reseed giữa lượt phát/5 run;
1 gap −3 còn lại là seed đổi clip đúng thiết kế)?
(b) GIỮ REVERT frame-2 + GIỮ SỬA tracked=1 + GIỮ SỬA −3 (dung sai 4)
cho đợt 261, MODE cuối `frame`?
(c) H1 VẪN MỞ — có thêm rep C ở 261 để khẳng định C (16,00, n=3) không?
(d) FPS: đo lại khi máy yên, hay chấp nhận 1,00× trên 2 run sạch?
(e) /tmp wipe toàn bộ lúc reboot — GHI NHẬN (khép mâu thuẫn 259 (p)(15)).

## §13. BỔ SUNG — REBOOT #46 GIỮA ĐỢT 260 (xác minh trực tiếp trên đĩa,
19:14:15Z, trên boot #227; nộp lại 3 cờ sau bổ sung)

### 13.1 Xác minh #46 (P1 tự kiểm, không tin suông)

- `boot_id` (`/proc/sys/kernel/random/boot_id`): **a4ea1cdc-f647-47fb-9516-efc94bb9c6fc**
  — khớp T5-260 (đã xác minh độc lập 5/5, nộp 18:39:14Z).
- `btime` (`/proc/stat`): **1796752378 = 17:52:58Z** — khớp T5-260.
  `uptime -s` = 17:52:58; uptime 1:21 lúc 19:14:15Z. **ĐÍNH CHÍNH bản
  ghi trước của P1:** LIMITS §1/head ghi btime #227 là 1796752394
  (= 17:53:14Z) là SAI — đó là giờ start của `/proc/1`
  (stat `/proc/1`: 17:53:14.461Z, 16 s sau btime, do kernel boot →
  init lag). btime đúng là **1796752378**.
- Boot #226 chết ~17:52:58Z; #226 sống **7.236 s**
  (1796752378 − 1796745142) — **đính chính số 7.252 s ghi trước**
  (tính từ 17:53:14Z, sai 16 s). Khớp T5-260 (7.236 s).
- Journal: `journalctl --list-boots` chỉ còn **1 boot duy nhất**
  (idx 0, a4ea1cdc; first entry 17:53:14, last 19:13:10) — **journal
  reset, xác nhận reboot thật** (không còn mục #226).
- `/var/log/dpkg.log`: 112.641 B, mtime 17:58:29Z (sau boot). T5-260
  báo reset 94 B lúc boot — P1 ghi nhận theo T5 (file đã mọc lại
  sau đó nên P1 không kiểm lại được giá trị 94 B trên đĩa lúc này).

### 13.2 Loại reboot + run/build nào chết dở

- Loại: **reboot hệ thống giữa đợt** (không phải crash ứng dụng,
  không phải OOM-kill riêng lẻ — toàn bộ boot #226 chết, journal
  reset, /tmp wipe lại). Nguyên nhân reboot: chưa rõ (không nằm
  trong phạm vi P1; T5-260 cũng chỉ xác minh sự kiện, không kết
  luận nguyên nhân).
- Chết dở vì reboot: **chỉ 1 waiter DECODE cũ** (`wait-decode260b.sh`,
  chết vì SIGTERM do reboot, không phải kết thúc bình thường).
  Lúc reboot (~17:52:58Z) P1 đang chờ gate (probe lúc 17:46:42Z
  bị từ chối đúng vì DECODE đang lên; diag chưa mở 18:36:51Z) —
  **không có run A/B/C hay build nào đang chạy lúc reboot, không
  có gì phải chạy lại vì reboot.** Các rep A2/B2 là lặp kế hoạch,
  không phải chạy lại do reboot.
- Sau reboot P1 xác minh lại trên đĩa (17:54Z, ghi trong
  DIAG260-NOTES.md): dist md5 vẫn `2fbf1676`, kit còn nguyên, MODE
  vẫn `frame`, /tmp bị wipe lại. **Mọi run A/B/C (18:43–19:09Z),
  diag (18:36Z), build cuối (19:10:54Z) đều chạy trên #227.**
  Bundle cuối kGV2iAMw md5 `ca7c2bf1` được build + copy trên #227
  (19:11:32Z) — **không cần rebuild lại vì reboot.**

### 13.3 Re-baseline kit (0 tham chiếu boot cũ)

- Grep toàn kit `round260-p1/*.sh, *.mjs, *.py`: **0 tham chiếu**
  tới boot #226 (`86e54f40`, `1796745142`) và 0 tới #227 — script
  không hard-code boot nào (gate/wait chỉ kiểm marker + timeout
  20:35Z). Kit 55 entry, còn đủ sau reboot.
- Chỉ còn 2 dòng nhắc boot cũ trong `DIAG260-NOTES.md` (dòng 5, 27)
  — **ghi chú lịch sử** (boot lúc mở đợt + bằng chứng wipe), không
  phải tham chiếu chức năng; giữ nguyên làm bằng chứng, không tẩy.
- W1 marker: đã đóng ~18:35:37Z, marker files đã gỡ (gate CLEAR).

### 13.4 Phạm vi /tmp wipe sau #46 (kiểm lại)

- Quét toàn bộ /tmp (python os.walk, 19:14Z, 2.348 file):
  **0 file có mtime < btime #227 (1796752378)** — /tmp lại bị wipe
  toàn bộ lúc reboot #46 (lần wipe thứ 2 trong đợt, sau #45).
- `/tmp/round259-p1/`: **không còn tồn tại trên #227 (0 file).**
  12 file birth 15:55:31–39Z mà T01-260 ghi là bản TẠO LẠI sau #45
  trên #226 — đã bị #46 wipe tiếp. Kết luận §6 đứng và mở rộng:
  **mỗi reboot wipe toàn bộ /tmp; file /tmp chỉ sống trong 1 boot.**

### 13.5 Bối cảnh mới từ T5-260 (ghi nhận, không phải P1 đo)

- pin #226 = **KHÔNG GHIM, đề xuất FINAL** (T5-260, nộp 18:39:14Z).
- RAM-min 259 đầy đủ: **282.444 / 262.216** (T5-260).
- (m) #227 **RAW = 1** (legs 46,891 / 46,975 / 47,049 ms — cho T2-261).
- DECODE-260: S1 17:45:45Z, driver restart 17:49:13Z (marker flap,
  waiter v1 báo CLEAR giả 17:49:06Z); GO 18:24:48Z — P1 chờ gate
  đúng cả hai lần, không ghi repo-1 trong cửa.
