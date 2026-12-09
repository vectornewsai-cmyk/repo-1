# PHASE9_ROUND251_P4_LIMITS.md — P4-251: Harness N2a lần 53 + đối chiếu P3 + MAE độc lập (Editing Core)

Đợt 251 — P4 (sản phẩm). Mở đợt 14:35:51Z 07/12/2026 (21:35:51 +07); hạn cứng 17:35:51Z.
Boot mở đợt: #211 SỐNG (btime 1796650510, boot_id `8b9ff158-f8c7-4146-9949-5870c66e1ce2`).
**Reboot #211→#212 lúc 15:36:00Z** (btime mới 1796657760, boot_id `a43f3892-2c12-48d8-ae0f-36e2bac5e82c`) — xem §2.
Mọi lần ghi của P4 đợt này đều qua exec có kiểm gate (check-gate251.sh trước mỗi lần ghi);
**P4: 0 vi phạm DECODE/W1.**

**CẢNH BÁO NGUỒN GỐC (đứng):** §14.2-250 BẢN PARENT THẬT CHƯA CÓ khi P4-251 làm việc.
Đợt 250 bị điền sẵn (pre-fill #41); aggregate-250 trên đĩa là trạng thái T10 đóng
(69.086 B / `727d3ec5`, §14.2 TRỐNG HOÀN TOÀN). Mọi dữ kiện đợt 250 dưới đây chỉ lấy từ
aggregate T10-250 §0–§14.1 + 12 file LIMITS đợt 250. Mục log "Đợt 250 — ĐÓNG HẲN
(parent, lượt cron 18:35 +07...; ĐỢT SẠCH #33)" là GIẢ MẠO — không trích quyết nào từ đó.
Neo đếm (T10-250): r250 = 13/37/37/34; 111–250 = 1.521/4.681/4.175/3.958;
204–250 = 584/2.753/2.595/2.551; 1–250 = 2.169/10.551/6.941/6.941; (q) T10-250 = 34.

## 0. Verdict đề xuất (parent quyết FINAL ở §14.2-251 — P4 chỉ đề xuất)

- **Harness N2a lần 53: 55/56 ×3, chỉ N2a rớt — GIỮ CHƯA** (lần thứ 53).
  Bit-identical với 248/249/250 cả 3 lần (worstErr 0,39800236722239146 st).
- **MAE pooled stab10 KHÔNG ĐẠT:** P1 2-run 19,06 (n=5) / **3-run (P1×2 + P4×1) 18,82 (n=8)** —
  đều > 15. Không variant nào ≤15 ở bất kỳ pooled nào (stab15 3-run 17,60; stab21 17,52; bal 17,38).
- **FPS stab/off pooled 3 run 0,90× (0,81 / 1,01 / 0,89) — VẪN < 1,00×**
  (run 2 của P1 riêng chạm 1,01×; run của P4 0,89×). Bal/off run P4 0,31×.
- **(A) mechanism về thời gian: ĐẠT** — marker S1 14:52:47Z, 6m56s SAU khi slot kết thúc
  14:45:51Z (250: marker sớm 74 s). P2-251 đồng ý; verdict (A) thuộc P3 (chưa nộp) / parent.
- **Sampler v2: BẬT LẠI** — early-rate long+a 8/18 = 44,4% > 15% (luật (f)-221);
  chuỗi TẮT 3 đợt (248/249/250) ĐỨT. Cờ `SAMPLER251-ON` tồn tại.
- **Clamp (i): 0 — chuỗi 1 lần/đợt ở 248/249/250 ĐỨT.** Nhưng có **2 sự kiện KHAC mới**
  ở ph=300,1667 (ngay dưới ngưỡng (iii) 300,2) — P3 phán có phải (iii) mở rộng hay lớp mới.
- **Flush ≥6 s ph1: 21/39 — CHẬM LẠI MẠNH** (248/249/250: 0/34 ba đợt liền).
- **Drift S2: 93 cluster / 547 thô / 541 lọc — TỆ HƠN MẠNH** (250: 65 / 497 / 494).
- **Re-decode [270,300]: 4/5 nhanh hơn** (chỉ b chậm hơn — lần đầu b chậm kể từ khi theo dõi);
  lũy kế 126/165.
- **RMS=0 (A): 0 mẫu cả 6 pass — SẠCH; chuỗi 0 → 1** (250 đứt 1→0; tiền lệ 179: đợt sạch
  đầu tiên sau khi đứt thì chuỗi tính lại từ 1).
- **P3-251 CHƯA nộp LIMITS lúc P4 viết (16:43Z)** — §13 đối chiếu dựa trên JSON gốc của P3
  + phân tích độc lập của P4; các mục P3-phán (sampler số mẫu, demux pool, J12 vọt >2×)
  chờ P3 / T10 / parent.
- **P4 KHÔNG đề xuất FULL PASS** (N2a rớt; MAE không đạt; FPS <1×; flush chậm lại;
  drift tệ hơn; reboot giữa đợt; P3 chưa nộp). T10/parent quyết FINAL.

## 1. Harness N2a lần 53 — 55/56 ×3 (GIỮ CHƯA)

| Lần | Thời gian (Z) | Thời lượng | Kích thước | md5 report | Kết quả |
|-----|---------------|-----------|------------|------------|---------|
| 1 | 14:42:41–14:44:27 | 106 s | 101.918 B | `8c43ba7e…` | 55/56, chỉ N2a rớt |
| 2 | 14:44:33–14:46:45 | 132 s | 101.918 B | `eecbaee3…` | 55/56, chỉ N2a rớt |
| 3 | 14:46:51–14:49:54 | 183 s | 101.918 B | `dae9e65f…` | 55/56, chỉ N2a rớt |

- Tất cả attempt 1, rc=1 (kỳ vọng). Lần 3 chậm do CPU cạnh tranh (P1 sửa code + P3 build cùng lúc).
- **N2a bit-identical cả 3 lần và identical với 250:** worstErr 0,39800236722239146 st;
  worstAM 0,533859756390392; worstSB 0,16009137668798298
  (+12 err +0,176 st AM 0,453; −12 err −0,398 st AM 0,525; +7 err +0,111 st; −7 err −0,243 st).
- Khác biệt duy nhất giữa 3 report (sau khi trừ `generatedAt`): timing wall-clock ffmpeg
  `ffmpeg_audio_only_decode_s` (results[63..66], case N11b) — cùng phương sai đã có ở 249/250.
- Report: `round251-p4/parity251-report-run{1,2,3}.json` (+ bản per-attempt);
  log stdout: `scratch/parity251-run{1,2,3}-attempt1-stdout.log` (71.425 B mỗi file).

## 2. Boot / reboot — #211 chết 15:36:00Z, #212 lên

- Boot lúc mở đợt: **#211, btime 1796650510 (= 13:35:10Z)** — xác minh 14:42:36Z và trong
  JSON probe P3 (boot num=211). P2-251: reboot #210→#211 lúc 13:35:10Z, 60m41s TRƯỚC khi
  mở đợt, lần thứ 30 liên tiếp; #210 sống 7.426 s.
- **REBOOT #211→#212 lúc 15:36:00Z** (btime mới 1796657760, boot_id
  `a43f3892-2c12-48d8-ae0f-36e2bac5e82c`, uptime 1 min lúc 15:37:13Z). #211 sống 7.250 s.
  Reboot xảy ra ~2 phút SAU khi driver P3 kết thúc (15:33:49Z) và ĐÚNG lúc P1 đang chạy
  probe run 1 (file P1 mtime 15:36) — probe của P1 bị giết giữa chừng, P1 chạy lại từ 15:37Z.
  Lệnh sleep-420 của P4 bị mất do runtime restart đi kèm reboot (log exec rỗng); P4 kiểm lại
  trực tiếp, không lặp lại hành động nào không an toàn.
- Mọi file P4 trên đĩa còn nguyên, md5 harness không đổi. /tmp bị wipe (tmpfs) — file bundle tạm
  `/tmp/playfalse-ab251-p4.mjs` mất nhưng tái sinh được mỗi lần chạy runner.
- Harness + guard + fail-stop chạy trên #211. MAE probe của P4 + batch chạy trên #212.
- **LƯU Ý: LIMITS P1-251 ghi "Boot hiện tại: #211 SỐNG (btime 1796650510)" — SAI**
  (P1 nộp 16:24Z, sau reboot 15:36Z; boot hiện tại là #212, btime 1796657760 — P4 xác minh
  trực tiếp qua `/proc/stat` + `boot_id` + `uptime -s` lúc 16:25:15Z). P1 có lẽ chép header
  từ brief mà không xác minh lại sau reboot. Parent/T10 lưu ý khi trích boot từ P1-251.

## 3. Fail-stop F-240-P4-1 — kiểm lại, VẪN GIỮ

- Marker giả `/tmp/failstop251-test/` (đã xóa sau kiểm): 3× BLOCKED precheck rc=3 →
  `FAIL-STOP: tsc251-fromroot rc=3`. Log `scratch/failstop251-test.log` **210 B**
  (cùng cỡ 247/248/249/250). Kiểm lúc 14:50:28Z.

## 4. Guard (A) mock + A/B — 21/21 ✓

- Mock (`playfalse251-run.mjs` qua `gate-run251.sh`): rc=0, fingerprint bắn ctxT=15,38,
  ph=270,6 (pc=1 po=31 hlr=1 pf=0). Log `scratch/playfalse251-out.txt` 2.229 B (cùng cỡ 250).
  Chạy 14:50:32–14:50:57Z.
- A/B: rc=0, **21/21 ✓**, log `scratch/playfalse-ab251-p4-out.txt` 2.520 B.
  FIX loop1 pc=1 po=1 hlr=1 pf=0 hbr=0, replays=2, clamps=1, hits=0;
  NOFIX loop1 pf=1 hbr=1. Chạy 14:51:23Z.
- Guard source `reverseAudioWiring.ts` md5 `5ebec720ac1cd1100f817d99a201294a` — không đổi từ 243.
- Tất cả lần ghi của P4 tới lúc này đều TRƯỚC cửa S1 của P3 (14:52:47Z):
  harness xong 14:49:54Z; fail-stop log 14:50:28Z; mock 14:50:57Z; A/B 14:51:23Z;
  MAE kit copy 14:52:11Z (36 s trước S1).

## 5. Kit 251 + 2 lỗi sed kinh điển (đã sửa)

- Thư mục `round251-p4/scratch/` chứa script copy từ 250 → sed 250→251; đã sửa 2 lỗi:
  (a) `r2p251-p4.py` thêm lại dòng glob round250 (sed làm mất, nhảy 249→251);
  (b) `n11b251-p4.py` cập nhật comment baseline + sửa nhãn sai "n=62"/"n=66".
- Script repo đã tạo (stage sau): `scripts/parity251-run.mjs`, `scripts/parity251-run-test.mjs`,
  `scripts/playfalse251-run.mjs`, `scripts/playfalse-trigger251.test.ts` — diff với bản 250
  chỉ đổi 250→251.
- Kit MAE: `probe-251-p4-parity.mjs`, `compare-251-p4.mjs`, `run-heavy251-p4.sh`,
  `watch-flag251-p4.sh`, `gate251-p4.sh` (copy từ round251-p1). Tên file manifest trong code
  KHÔNG đổi qua sed — probe vẫn ghi `probe-251-p1-parity-results.json`, compare vẫn đọc
  `probe-251-p1-parity-results.json` và ghi `compare-251-p1-results.json` (nhất quán nội bộ).
- **Lỗi kit mới (phát hiện khi chạy probe):** (1) `run-heavy251-p4.sh` + `watch-flag251-p4.sh`
  mất bit +x khi copy bằng sed → probe lần đầu rc=126 `Permission denied` lúc 16:25:37Z
  (cùng lỗi P1 gặp ở `watch-flag251.sh`); đã `chmod +x` lúc 16:26:52Z (gate-checked) rồi
  chạy lại sạch. (2) `run-heavy251-p4.sh` gọi `watch-flag251.sh` (tên cũ, không tồn tại)
  thay vì `watch-flag251-p4.sh` → watcher không chạy, `watch-p4.log` trống; probe tự kiểm
  marker trước mỗi lần ghi (`writeFileChecked`) nên bảo vệ tại điểm ghi vẫn còn, và gate
  CLEAN suốt cửa sổ probe 16:26–16:40Z. Đã sửa đường dẫn lúc 16:43:11Z (gate-checked,
  `sh -n` OK). Ghi nợ cho 252: kiểm +x + tên watcher sau mỗi lần copy kit.

## 6. Bảng 6 pass P3-251 (phân tích độc lập của P4 trên JSON gốc)

Driver P3: **142/142 PASS, 0 bad** (xong ~14:52Z). Build P3 lần 1 xong 14:49:19Z → bundle
`index-B76dzOzd.js` (md5 `cf6beea0…`, giống hệt bundle 250).
**P1-251 sửa code 14:49:29Z (`stabilizePreview.ts`, md5 `2c5006e2…`) và 14:50:08Z
(`preview.tsx`, md5 `adf5a0ae…`)**, build lại dist lúc **14:53:16Z** → bundle mới
**`index-DhWxpmb0.js` 1.806.803 B, md5 `8f2569c9124ec0c05bb29ca51dc50042`** (xem §14 —
chủ build ĐÃ XÁC ĐỊNH là P1).
Smoke P3 (S1): marker đặt **14:52:47Z**, probe exit=0 **14:56:00Z**. Smoke log ghi bundle
`["index-B76dzOzd.js"]` lúc 14:52:58Z → `["index-DhWxpmb0.js"]` lúc 14:55:01Z —
**bundle đổi NGAY GIỮA smoke** (do build của P1; P3-251 phán tính hợp lệ — chưa nộp lúc P4 viết).
Driver D1: **14:56:09–15:33:49Z** (37m40s), 5/5 pass OK att1 (long 15:01:26Z; a 15:11:18Z;
b 15:17:29Z; c 15:26:40Z; d 15:33:48Z). Marker gỡ 15:33:49Z (driver kết thúc bình thường;
chữ "bi kill" là wording tĩnh của trap).
6 JSON probe đầy đủ trên đĩa (`round251-p3/audio-probe-251-*.json`): long 7.701.785 B (15:00Z),
a 5.473.018 B (15:10Z), b 5.661.339 B (15:16Z), c 5.447.711 B (15:25Z), d 5.504.898 B (15:32Z),
smoke 3.320.934 B (14:55Z). Bundle trong JSON driver: `DhWxpmb0` cả hai đầu; smoke:
Before `B76dzOzd` → After `DhWxpmb0`.
Cờ `SAMPLER251-ON` TỒN TẠI — watcher P3 quyết chạy sampler v2 (xem §10).

Phân tích độc lập của P4 (chạy 15:37:59–15:38:10Z, sau khi D1 đóng; tất cả rc=0):
`analyze251-p4.py`, `clamp-scan251-p4.py`, `phase251-p4.py`, `replay251-p4.py`,
`n11b251-p4.py`, `r2p251-p4.py`, `early-rate251.py`, dive 5 pass, `drift251-p4.py`,
`drift251-stats.py` — output trong `round251-p4/scratch/`.

| Pass | Records (ph1+ph2) | playFalse | playOk Δ | playClamped bước (Δ) | Replay ph≤270,6 | J live ph1 | Decode đầu | loadPreClick |
|------|-------------------|-----------|----------|----------------------|-----------------|------------|------------|--------------|
| long | 6.471 (4.983+1.488) | 0 | 389+106=495 | 4 (Δ5) | 89 (83+6) | 10/10 | 6,725 s | 2,46 |
| a | 4.619 (3.039+1.580) | 0 | 227+107=334 | 8 (Δ8) | 53 (46+7) | 6/6 | 4,689 s | 1,63 |
| b | 4.764 (3.087+1.677) | 0 | 228+104=332 | 4 (Δ4) | 47 (40+7) | 6/6 | 4,396 s | 3,10 |
| c | 4.587 (3.028+1.559) | 0 | 227+108=335 | 5 (Δ5) | 47 (38+9) | 6/6 | 4,288 s | 1,61 |
| d | 4.650 (3.063+1.587) | 0 | 225+107=332* | 5 (Δ6) | 46 (39+7) | 6/6 | 3,608 s | 2,26 |
| smoke | 2.808 (1.255+1.553) | 0 | 87+112=199 | 1 (Δ1) | 10 (0+10) | 2/2 | 9,807 s | 5,08 |
| **Tổng** | **27.899** | **0** | **driver 1.828 / smoke 199** | **27 bước (Δ29)** | **292** | **34/34** | — | — |

\* d ph2 gồm 1 increment tại biên ph1→ph2.
- Records tổng 27.899 (driver 25.091 + smoke 2.808) — ít hơn hẳn 250 (41.449):
  sample interval dài hơn do tải nặng.
- **playFalse 0 mọi pass/pha** (tổng qua 231–251 GIỮ 13).
- Decode đầu đều chậm hơn 250 nhiều (long 6,725 s vs 250 ~2 s). holdMax (countersEnd):
  long 2,641; a 3,030; b 4,223; c 3,419; d 3,149; smoke 4,870 s.
- **Flush ≥6 s: CHẬM LẠI MẠNH — ph1 21/39** (long 4/11, a 4/7, b 4/7, c 4/7, d 5/7)
  so với 0/34 ở 248/249/250 (3 đợt liền 0/34). Tổng decodeEnds flush≥6s: 30 (driver;
  long 6, a 6, b 5, c 6, d 7). Smoke first 9,807 ms (load1 5,08).
- **playClamped: 27 bước (events), Δ tổng 29** (long 4 bước/Δ5, a 8/8, b 4/4, c 5/5,
  d 5/6, smoke 1/1). 2 bước dpc=+2 (long ph1 idx 272; d ph1 idx 217) giải thích chênh 27 vs 29.
  Phân loại 27 sự kiện: **25 mép trên (iii) + 2 KHAC + 0 mép dưới (i)**.
  **Clamp (i) KHÔNG tái diễn** — chuỗi 248/249/250 (mỗi đợt 1 lần) ĐỨT.
  2 sự kiện KHAC đều ở ph=300,1667 (d ph1 idx 242; smoke ph2 idx 1532), dpc=+1, hlr+0,
  po+1, pf+0, hbr+0 — ngay dưới ngưỡng (iii) 300,2; cần P3 phán có phải (iii) mở rộng hay lớp mới.
- **PFR 0/279** (0 record pfr cả 6 pass; lũy kế 273 + 6 = 279).
- **RMS=0 (A): 0 mẫu cả 6 pass** — SẠCH. Chuỗi: 250 đứt (1→0) → 251 sạch → **chuỗi 0 → 1**
  (tiền lệ đợt 179: đợt sạch đầu tiên sau khi đứt thì chuỗi tính lại từ 1).

## 7. N11b / re-decode / demux

- **N11b: +0 điểm mới** — cả 5 pass loadPreClick > 1,2. **n GIỮ 63** (tổng 197,317; mean 3,132;
  median 2,475; ĐẠT 56/63); THAM CHIẾU P4 n GIỮ 67 (212,511; 3,172; 2,475; 59/67).
  Baseline CHUẨN n=63 (tổng 197,317; mean 3,132; median 2,475; ĐẠT 56/63),
  THAM CHIẾU P4 n=67 (tổng 212,511; mean 3,172; median 2,475; ĐẠT 59/67) — đúng vì 250 +0 điểm.
- **Re-decode [270,300]: 4/5 nhanh hơn** (long −3.006 ms; a −979 ms; b +1.994 ms CHẬM HƠN;
  c −56 ms; d −107 ms; smoke −7.083 ms, không tính vào 5 pass chính).
  **Lũy kế 122/160 → 126/165.** Lần đầu b chậm hơn kể từ khi theo dõi (250 là lần đầu 5/5).
- **Demux >900 ms: 2 sự kiện mới trong JSON 251:** c ph2 rebuild idx 10 demux 1.069 ms
  (decode 4.508 ms) và smoke ph1 first demux 1.002 ms (decode 9.807 ms).
  Max demux đợt này 1.069 ms (250: max 670 ms). Pool 63 cũ — P3 phán cách đếm pool
  (flush-pool251 chưa có lúc P4 phân tích).

## 8. Drift S2 — TỆ HƠN MẠNH

- **93 cluster** (long 31, a 17, b 19, c 17, d 9) so với 65 của 250 (+28).
- **Over-bar thô 547** (long 163, a 106, b 98, c 116, d 64) so với 497 (+50);
  **kept/lọc 541** (long 163, a 106, b 94, c 114, d 64) so với 494 (+47; bộ lọc bỏ 6: b −4, c −2).
- THO med/p90/max (analyze): long FROZEN 0,215/0,463/0,652, MOVING 0,070/0,152/0,489;
  a FROZEN 0,267/0,470/0,826, MOVING 0,081/0,167/0,793; b FROZEN 0,222/0,448/0,663,
  MOVING 0,085/0,170/1,011; c FROZEN 0,289/0,496/1,393, MOVING 0,085/0,167/1,233;
  d FROZEN 0,189/0,415/0,733, MOVING 0,074/0,156/0,652; smoke FROZEN 0,156/0,381/0,619,
  MOVING 0,089/0,163/0,500.

## 9. R2P / J15 / J12

- **J15: 0/1.199, biên 0,318 s KHÔNG ĐỔI (lần thứ 16)**; D-san12 trượt 2/1.199 (2 case cũ:
  224-a #1 decode-after 12,484 s; 226-c #7 17,497 s); H2 0/1.199 biên 1,086 s;
  H3 0/1.199 biên 0,639 s. Pool 1.165 → **1.199 rebuild** (+34 mới, 0 MISS mới).
  J15>15 s: 499 (250: 475, +24); phân biệt thật 5 (KHÔNG ĐỔI).
- **J12>12 s: 620 (250: 590, +30); phân biệt thật 22 (250: 20, +2)** — 2 case mới đợt 251:
  **c rebuild #6 decode-after 12,823 s** và **d rebuild #2 decode-after 12,479 s**
  (tính độc lập từ pool JSON; r2p in tổng 22 — khớp).
- Vọt >2×: chưa đếm lại (xem P3).

## 10. Sampler v2 — BẬT LẠI

- **early-rate long+a 8/18 = 44,4% > 15% → QUYẾT: CHẠY sampler v2 cho b/c/d** (luật (f)-221).
  Cờ `SAMPLER251-ON` đã được tạo. Chuỗi TẮT 3 đợt (248/249/250) ĐỨT — sampler BẬT lại.
- Số mẫu sampler trong flush-pool chờ P3 (chưa nộp LIMITS lúc P4 viết).

## 11. RMS=0 (A) / PFR — xem §6

- RMS=0 (A): 0 mẫu cả 6 pass — SẠCH, chuỗi 0 → 1.
- PFR 0/279 (lũy kế 273 + 6 = 279).

## 12. Batch + MAE (đo độc lập của P4)

### 12.1 Batch (wait-batch251.sh, fail-stop F-240-P4-1)

| Bước | Thời gian (Z) | rc | Ghi chú |
|------|---------------|----|---------|
| tsc-fromroot | 16:41:18 | 0 | attempt 1 |
| tsc-appsweb | 16:41:48 | 0 | attempt 1 |
| vite build | 16:42:03 | 0 | attempt 1, built in 7,36 s |
| parity-test | 16:42:13 | 0 | attempt 1, **PASS 40 test** |
| wide-rederive | 16:42:23 | 0 | attempt 1, TỔNG -12: **KẾT HỢP 20/20 \| band 20/20 \| WIDE 20/20** |
| **BATCH251 DONE** | **16:42:23** | **0** | tất cả attempt 1 |

- Bundle sau build của P4: `index-DhWxpmb0.js` md5 `8f2569c9124ec0c05bb29ca51dc50042` —
  **byte-identical với bundle P1 build 14:53:18Z** (cùng mã nguồn, không sửa thêm sau 14:50:08Z).
  Log: `scratch/batch251-stdout.log`, `batch251-progress.log` (307 B),
  `tsc251-{fromroot,appsweb}.log`, `vite251.log`, `parity251-test.log`, `wide-rederive-251.log`.
- Batch CHƯA CHẠY lần nào trước 16:40:47Z đợt này — bằng chứng P4 KHÔNG phải chủ build 14:53:16Z.

### 12.2 MAE — probe độc lập của P4 (run thứ 3) + đối chiếu compare với P1 run 1

**Đối chiếu compare run 1 của P1 (xác minh trước khi probe):** P4 chạy `compare-251-p4.mjs`
trên bản copy 20 file `.rgb` run 1 của P1 (copy 15:58:18Z, gate-checked) → **22/22 rows
MAE BIT-IDENTICAL với compare-run1 của P1** (diffs: []; P1 `when` 15:54:58Z, P4-verify
`when` 15:58:48Z). Kết quả lưu `scratch/compare-251-p4-run1-verify.json` (19.638 B;
bản gốc P1 sau đó được P1 chuyển sang `headed-parity-run1/`).

**Probe độc lập của P4** (16:26:52–16:40:12Z, 13m20s, rc=0, **22/22 pass**, H9 0 lỗi trang):
vite DEV trên mã nguồn cuối của P1 (stabilizePreview.ts md5 `2c5006e2…` 14:49:29Z;
preview.tsx md5 `adf5a0ae…` 14:50:08Z — không đổi từ lúc P1 sửa; dist lúc probe:
DhWxpmb0.js md5 `8f2569c9…`). Lần đầu rc=126 `Permission denied` (run-heavy mất +x, §5);
chạy lại sạch sau `chmod +x`.

| Variant | P1 run1 (n) | P1 run2 (n) | P4 run (n) | P1 pooled 2-run | **Pooled 3-run** |
|---------|-------------|-------------|------------|-----------------|------------------|
| stab10 | 20,22 (2) | 18,30 (3) | 18,42 (3) | 19,06 (n=5) | **18,82 (n=8)** |
| stab15 | 19,94 (2) | 17,14 (3) | 15,96 (2) | 18,26 (n=5) | **17,60 (n=7)** |
| stab21 | 17,97 (3) | 16,82 (3) | 17,78 (3) | 17,39 (n=6) | **17,52 (n=9)** |
| bal | 14,68 (3) | 19,84 (3) | 17,73 (2) | 17,26 (n=6) | **17,38 (n=8)** |

- MAE từng snapshot P4-run: stab10-t1 20,4184 / t2 15,857 / t3 18,985; stab15-t1 17,7874 /
  t2 14,1256 / t3 INVALID; stab21-t1 20,8574 / t2 20,7634 / t3 11,7122; bal-t1 18,0461 /
  t2 INVALID / t3 17,4172; static720/stab10 2,2926 (= P1 run2); none 14,7502;
  shaky1080/bal 18,77. Validity P4-run: 20/22 (2 INVALID: stab15-t3, bal-t2).
- Số xác định §8 (P4-run khớp P1): noisy720/d05 **5,0192**, noisy1080/d05 **4,9827**,
  deint0 **2,4** (cả 3 run giống hệt từng chữ số); comb **5,9111** (= P1 run2, KHÁC run1
  6,3967) — **xác nhận comb KHÔNG xác định** (P1-251 §8).
- **none nhiễu mạnh giữa các run:** run1 18,1515 / run2 2,2566 / P4-run 14,7502 —
  run1 của P1 (18,15) là outlier, không phải xu hướng; P1 phân tích nguyên nhân.
- **FPS (P4-run):** stab10 11,45 paints/s vs off 12,9 → **stab/off 0,89×**; bal 4,02 → bal/off
  0,31×. Pooled 3 run stab/off = (0,81+1,01+0,89)/3 = **0,90× — VẪN < 1,00×**.
  TÁCH 250 stab10 (P4-run): capture 2,9 + search 8,21 + ring 4,7 + offscreen 0 ms/lần.
- **Verdict MAE: KHÔNG ĐẠT** — pooled stab10 3-run 18,82 > 15; không variant nào ≤15.
- **GIẢI QUYẾT SỐ 18,82 CỦA P4-250 (§ "Chưa rõ" đợt 250):** P4-250 §0 ghi "MAE pooled
  stab10 18,82" mà P1-250 pooled 2-run là 18,25 — nay đã rõ: **18,82 là pooled 3-run
  (P1 run1 + P1 run2 + P4 run)**, cùng phương pháp với đợt này (P1 2-run 19,06 → 3-run
  18,82). Trùng hợp: cả hai đợt đều cho 18,82 ở pooled 3-run (n=8). Số 18,82 của 250
  KHÔNG phải lỗi đánh máy; P4-250 chỉ không ghi rõ là pooled 3-run. Ghi nhận để T10/parent
  dùng đúng neo: **neo chuẩn MAE là pooled P1 2-run (19,06 đợt này); pooled 3-run (18,82)
  là số bổ sung có run độc lập của P4.**

## 13. Đối chiếu P3 — P3-251 CHƯA NỘP LIMITS (đối chiếu trên JSON gốc)

P4 phân tích độc lập toàn bộ 6 JSON probe của P3 (§6–§11). **P3-251 CHƯA nộp LIMITS lúc
P4 viết (16:43Z)** — không có file `*-out.txt` nào trong `round251-p3/` và không có tiến
trình phân tích nào đang chạy; P3 có lẽ bị reboot 15:36Z cắt ngang khâu phân tích và chưa
chạy lại. Do đó bảng đối chiếu 17 mục kiểu 250 CHƯA hoàn thành được; dưới đây là các số
P4 đã tính sẵn để T10/parent đối chiếu khi P3 nộp (mọi số đều từ JSON gốc trên đĩa):

| # | Mục | P4 tính (JSON gốc) | P3-251 | Trạng thái |
|---|-----|--------------------|--------|------------|
| 1 | Records tổng | 27.899 (driver 25.091 + smoke 2.808) | — | CHỜ P3 |
| 2 | playFalse | 0 mọi pass/pha (tổng 231–251 GIỮ 13) | — | CHỜ P3 |
| 3 | playOk Δ driver / smoke | 1.828 / 199 | — | CHỜ P3 |
| 4 | playClamped bước / Δ | 27 / 29 (25 (iii) + 2 KHAC + 0 (i)) | — | CHỜ P3 |
| 5 | Replay ph≤270,6 | 292 | — | CHỜ P3 |
| 6 | J live ph1 | 34/34, 0 trượt | — | CHỜ P3 |
| 7 | Flush ph1 ≥6 s | 21/39 | — | CHỜ P3 |
| 8 | N11b | +0; n GIỮ 63 / tham chiếu 67 | — | CHỜ P3 |
| 9 | Re-decode | 4/5; lũy kế 126/165 | — | CHỜ P3 |
| 10 | Demux >900 ms | 2 sự kiện mới (c ph2 idx 10: 1.069 ms; smoke ph1 first: 1.002 ms) | — | CHỜ P3 (pool) |
| 11 | RMS=0 (A) | 0 mẫu cả 6 pass; chuỗi 0 → 1 | — | CHỜ P3 |
| 12 | PFR | 0/279 | — | CHỜ P3 |
| 13 | Drift cluster / thô / lọc | 93 / 547 / 541 | — | CHỜ P3 |
| 14 | Sampler | early-rate 44,4% → CHẠY; cờ ON tồn tại | — | CHỜ P3 (số mẫu) |
| 15 | J15 / J12 | 0/1.199 (biên 0,318 s, lần 16) / 620, phân biệt thật 22 (+2 mới) | — | CHỜ P3 |
| 16 | Bundle đo | DhWxpmb0 (driver); smoke đổi B76dzOzd → DhWxpmb0 giữa chừng | — | CHỜ P3 |
| 17 | Reboot | #211→#212 15:36:00Z (sau D1, trong probe P1 run 1) | — | CHỜ P3 |

- Điểm P4 dự báo P3 có thể khác: (a) sampler số mẫu trong flush-pool; (b) cách đếm pool
  demux (63 cũ + 2 mới); (c) J12 vọt >2× (P4 chưa đếm lại); (d) 2 sự kiện KHAC ở 300,1667
  có phải (iii) mở rộng hay lớp mới; (e) flush chậm lại 21/39 — P3 có xác nhận cùng tỉ lệ
  trên pool của mình không.

## 14. Gate / DECODE — P4 0 vi phạm; S1 có 3 nhóm sự kiện (chủ build ĐÃ XÁC ĐỊNH)

Cửa P3-251 (xác nhận từ log trực tiếp + T2-251 §10 khớp): **S1 [14:52:47Z, 14:56:00Z]**
(smoke exit=0 14:56:00Z), **G1 [14:56:00Z, 14:56:09Z]** 9 s, **D1 [14:56:09Z, 15:33:49Z]**.
Repo-1 source: 0 file trong cửa (sửa của P1 14:49:29/14:50:08Z — TRƯỚC S1).

### 14.1 S1 — 3 nhóm sự kiện riêng biệt

**(a) P1 build lại dist: 263 file dưới `apps/web/dist/`, burst birth=mtime
14:53:10.57–14:53:16.75Z** (index-DhWxpmb0.js emit 14:53:16.75Z; index.html tham chiếu
DhWxpmb0). Một lần `vite build` đầy đủ, bắt đầu ~14:52:38Z (trước marker S1 9 s, kết thúc
trong S1). **Chủ build ĐÃ XÁC ĐỊNH: P1-251** — LIMITS P1 §5 ghi `vite build: PASS —
33,48 s, index-DhWxpmb0.js 1.806,80 kB, md5 8f2569c9…, (14:53:18Z)`. P4 xác minh độc lập:
bundle sau build của P4 (16:42:03Z) byte-identical md5 `8f2569c9…` với bundle này.
**MÂU THUẪN CẦN PARENT PHÁN:** LIMITS P1 §10 khẳng định "Mọi lần ghi repo/hidden_files
đều kiểm gate trong cùng exec… Không có lần ghi nào vi phạm cửa" và "Trong lúc chặn P1
chỉ làm việc ở /tmp, KHÔNG ghi repo/hidden_files" — nhưng 263 file dist (repo) ĐƯỢC GHI
lúc 14:53:10–14:53:16Z, TRONG S1 (marker lên 14:52:47Z). Build bắt đầu ~14:52:38Z khi
gate còn CLEAR, nhưng các lần ghi hạ cánh SAU khi marker lên — cùng mẫu với F-250-P4-1
(P4 tự báo 2 file trong S1 lúc 11:44:41Z đợt 250, parent chờ phán DECODE). P1 §10 không
nhắc thời điểm build so với S1. Hệ quả trực tiếp: smoke bundle đổi B76dzOzd → DhWxpmb0
ngay giữa smoke (§6). **P4 KHÔNG tự đặt số F — parent/T10 phán** (ứng viên: build của P1
trong S1; T2-251 §10.3 trước đó ghi chủ build "CHƯA XÁC ĐỊNH" vì chưa có LIMITS P1).
P4 KHÔNG phải chủ build — batch của P4 chỉ chạy 16:40:47–16:42:23Z, sau D1 đóng từ lâu.

**(b) T8 `round251-t8/smoke/test-o8gate-glob-251t8.log` sinh 14:53:02Z** — T2 §10.4: bản ghi
TỪ CHỐI gate-check của T8 ("GATE-CHECK-251T8 o8gate-glob FAIL lan1: DECODE... — KHONG chay
driver, KHONG ghi"), cùng họ gate-abort side effect (tiền lệ 249/250: miễn) — T2 ghi lành
tính, parent quyết.

**(c) T2 ×3 log file sinh 14:54:41Z trong S1** (birth-scan mới lộ ra; mtime-scan bỏ sót vì
mtime 15:34:29–33Z sau D1): `round251-t2/blind251-sessions-run.log`,
`blind251-witness-run.log`, `sessions-rewalk250-run.log`. T2 §10.2 tự báo: 3 job gate-abort
0 byte (witness abort 15:12:21Z sau 15 waits; sessions + rewalk abort trong script tại
require_clear cuối, exit 2 — không stdout, không file); re-run cả 3 job 15:34:33Z sau D1 đóng,
gate clear. MÂU THUẪN NHỎ: T2 ghi "Trong S1/D1/G1, T2 có 0 lần ghi" nhưng 3 file ĐÃ ĐƯỢC
TẠO (birth) lúc 14:54:41Z trong S1 (0 byte lúc sinh; nội dung ghi 15:34:29–33Z sau D1 đóng)
— P4 ghi nhận sự kiện, parent/T10 phán, không tự gán F.

### 14.2 D1 — 2 file (đều của T9)

(1) `round251-t9/t9-251-pin210.py` mtime **15:23:39Z** (birth 14:45:12Z, trước S1);
(2) `round251-t9/DRAFT-LIMITS.md` mtime **15:24:40Z** lúc T2 quét (birth 14:49:22Z, trước S1;
sau đó sửa tiếp 15:39:35Z, sau D1 đóng — vì vậy scan mtime của P4 lúc 15:41:24Z đã BỎ SÓT
file này; T2 §10.4 bắt được). T2 ghi "Ứng viên cho parent phán (số F do parent đặt)".

### 14.3 G1: 0 file. P4 tự thân: 0 vi phạm

- Mọi lần ghi của P4 đều trước S1 (harness/guard/fail-stop/kit, xong 14:52:11Z) hoặc sau
  D1 đóng (phân tích 15:37:59Z+, scan 15:41:24Z+, MAE probe 16:26–16:40Z, batch 16:40–16:42Z,
  LIMITS này 16:43Z), đều gate-checked. 2 file T4 `blockers-ps-7.txt` / `blockers-list-7.txt`
  sinh 14:52:45Z — 2 s TRƯỚC marker S1 (ngoài cửa, ghi nhận để khỏi nhầm).
- File bằng chứng: `scratch/decode-scan251-out.txt` (268 dòng, gồm 263 dòng dist/),
  `scratch/birth-scan251-out.txt` (1.069 dòng), `scratch/birth-scan251-filtered.txt`.

### 14.4 F-250-P4-1 (đợt 250) — vẫn chờ parent phán DECODE

P4 tự báo 2 file trong S1 lúc 11:44:41Z đợt 250 không kiểm gate. Đợt 251: mọi lần ghi đều
qua exec có kiểm gate; P4 không vi phạm lần nào (xem §14.3).

## 15. Số F / nợ / các luồng khác

- **F-240-P4-1 (fail-stop): VẪN GIỮ** (§3). **F-250-P4-1: chờ parent phán** (§14.4).
- **Lỗi kit P4 đợt này (nợ 252):** run-heavy/watch-flag mất +x khi copy bằng sed (§5);
  run-heavy gọi sai tên watcher (§5). Kiểm +x + tên watcher sau mỗi lần copy kit.
- **P1-251:** fold-in draw chính CHẤP NHẬN (đề xuất); FPS stab/off pooled 2-run 0,91×
  (run1 0,81× / run2 1,01×); rVFC nhãn chính — ĐỀ XUẤT (parent chưa quyết); MAE pooled
  2-run stab10 19,06 / stab15 18,26 / stab21 17,39 / bal 17,26; validity 22/24;
  nợ 252: thí nghiệm blur-overlay + A/B validity nhãn + đòn bẩy tracking.
  **Hai điểm P4 phát hiện trong LIMITS P1:** (1) boot "#211 SỐNG" SAI — hiện #212 (§2);
  (2) §10 khẳng định không vi phạm cửa trong khi build 14:53:16Z ghi 263 file dist trong S1 (§14.1a).
- **P2-251 (đã nộp):** tone 0/56 ĐẠT (max 0,048890 dB, chuỗi 4→5 theo T10-250 — parent chờ
  quyết); vid 0/28 ĐẠT; **cửa sổ đầu vid 2/4 — CHUỖI ĐỨT cả hai cách đọc** (pass a −0,247973 dB
  tệ hơn mọi tiền lệ; pass c −0,092561 dB cũng vượt ngưỡng đứt 0,069 dB); volkey A 8/8 ĐẠT
  (F-250-P2-1 KHÔNG TÁI DIỄN); volkey B: W1 cũ 2/4 vượt, **W1' 4/4 ĐẠT** (max 0,0293 dB —
  bằng chứng mạnh nhất cho đề xuất (d)); **đồng hồ ĐẠT lần thứ 2 liên tiếp theo chuẩn (ii)**
  (3 pass yên 4/4: q3/q4/q6); (A) marker không sớm (14:52:47Z, sau slot 6m56s); P2 0 vi phạm.
  P2 mất dữ liệu volkey run 2 lần đầu do gate DECODE chặn ghi (guarded-write hoạt động đúng,
  lần thứ 2 liên tiếp cứu P2) — đã chạy lại sạch sau GO 15:37:06Z.
- **T2-251 (đã nộp):** (m) #208/#209 FINAL xem LIMITS T2; CA #82 xem T7; §10 quét DECODE
  (khớp với §14 của P4, trừ chủ build lúc đó chưa xác định).
- **T7-251 (đã nộp):** **CA #82 = run 3e98bcf4 SUCCEEDED cf 76 s → TÍNH** (T7 phán);
  họ CA **55 → 56 = 31S/17T/8F**; CA #83 = run 141d2dde (run mở đợt 251) — CHƯA PHÁN;
  **OUTAGE KHÔNG MỚI** trong cửa sổ đợt 250 đầy đủ (gap max 1.799,965 s < 1.900 s; tổng GIỮ 22).
- **T01-251, T5-251, T56-251 đã nộp. T4/T8/T9/P3 chưa nộp LIMITS lúc P4 viết (16:43Z).**
- **Nợ đứng (từ MEMORY):** file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json`
  chưa quyết số phận; đợt 204–250 ĐÃ ĐÓNG, chờ push (user tự push sau từ main chat);
  G1 khung (a) M2 vẫn hoãn — chờ quyết G1 của user; ci-security.yml vẫn 403 chờ user.

## 16. Evidence (đường dẫn)

- Scratch P4: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round251-p4/`
  (harness report ở gốc; script + log trong `scratch/`; MAE copy + kết quả probe trong
  `headed-parity-p4/`).
- Harness: `parity251-report-run{1,2,3}.json` (101.918 B mỗi file);
  `scratch/parity251-run{1,2,3}-attempt1-stdout.log` (71.425 B mỗi file).
- Fail-stop: `scratch/failstop251-test.log` (210 B).
- Guard: `scratch/playfalse251-out.txt` (2.229 B), `scratch/playfalse-ab251-p4-out.txt` (2.520 B).
- Phân tích P3: `scratch/analyze251-p4-out.txt` (198.706 B), `clamp-scan251-p4-out.txt` (5.656 B),
  `phase251-p4-out.txt` (3.181 B), `replay251-p4-out.txt` (605 B), `n11b251-p4-out.txt` (4.187 B),
  `r2p251-p4-out.txt` (284.298 B), `early-rate251-p4-out.txt` (146 B),
  `longA251-dive-{long,a,b,c,d}.log`, `drift251-p4-out.txt` (353 B), `drift251-stats-out.txt` (1.515 B).
- DECODE scan: `scratch/decode-scan251-out.txt` (268 dòng), `birth-scan251-out.txt` (1.069 dòng),
  `birth-scan251-filtered.txt`.
- MAE: `headed-parity-p4/` (20 file `.rgb` + manifest run của P4);
  `scratch/compare-251-p4-run1-verify.json` (19.638 B — đối chiếu run 1 của P1, 22/22 identical);
  `scratch/compare-251-p4-run.json` (19.578 B — kết quả compare run của P4);
  `scratch/probe-251-p4-stdout.log`, `scratch/compare-251-p4-run-stdout.log`,
  `scratch/compare-251-p4-run1-verify-stdout.log`.
- Batch: `scratch/batch251-stdout.log`, `batch251-progress.log` (307 B),
  `tsc251-{fromroot,appsweb}.log`, `vite251.log`, `parity251-test.log`, `wide-rederive-251.log`.
- JSON gốc P3: `round251-p3/audio-probe-251-*.json` (6 file).
- LIMITS đã đọc: `docs/PHASE9_ROUND250_P{1,3,4}_LIMITS.md`,
  `docs/PHASE9_ROUND251_P{1,2}_LIMITS.md`, `docs/PHASE9_ROUND251_T{2,7}_LIMITS.md`.

## 17. Phụ lục — reboot + stage list

- Reboot trong đợt: #211 (btime 1796650510, sống 7.250 s) → #212 (btime 1796657760,
  boot_id `a43f3892-2c12-48d8-ae0f-36e2bac5e82c`) lúc 15:36:00Z, sau D1 2 phút, giữa probe
  run 1 của P1. Harness/guard/fail-stop chạy trên #211; MAE probe + batch chạy trên #212.
- Stage (paths file `~/workspace/repo-1-push/paths-loop/phase9-round251-p4.txt`, NUL-delimited,
  chỉ file text, KHÔNG binary):
  - `docs/PHASE9_ROUND251_P4_LIMITS.md`
  - `docs/PHASE9_ROUND251_P4_LIMITS.md.done` (0 B)
  - `scripts/parity251-run.mjs`
  - `scripts/parity251-run-test.mjs`
  - `scripts/playfalse251-run.mjs`
  - `scripts/playfalse-trigger251.test.ts`
- KHÔNG stage `dist/` hay binary. KHÔNG PUSH (user tự push sau từ main chat). KHÔNG release/tag.
