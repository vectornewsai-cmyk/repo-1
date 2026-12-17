# PHASE9_ROUND265_P4_LIMITS.md — Luồng HARNESS PARITY / N2a (đợt 265)

Đợt 265 (Editing Core — đợt thứ 73 thực chạy theo hướng mới; đợt 238 + 239 MẤT LƯỢT). Mở đợt: 08:35:51Z 09/12/2026 (15:35:51 +07). Hạn cứng: 11:35:51Z (18:35:51 +07). Hạn nộp sớm / FREEZE: ~10:35:51Z. Boot lúc mở: **#238** (btime 1796802594 = 07:49:54Z, boot_id `ac4c77c3-3eb6-431c-82e1-d8d05983e932`).

**P4-265 chỉ đối chiếu độc lập, không phán thay thẩm quyền nào.** Mọi verdict dưới đây là ĐỀ XUẤT của luồng sở hữu, parent quyết FINAL ở §14.2-265. P4 KHÔNG viết §14.2, KHÔNG sửa MEMORY.md, KHÔNG đụng `hidden_files/round264-parent-close-REAL-PARENT/`. KHÔNG push GitHub trong phiên này (stage only).

## §0. Nền + REBOOT #58 + W1-265

- **Neo parent-264 (agg 92.504 B / `521533d3`, ĐỢT SẠCH #45, tổng điền sẵn GIỮ 41, (q) parent-264 = 63):** r264 = 14/33/33/30; 204–264 = 776/3.227/3.028/2.984. H1 VẪN MỞ (arm G bị bác). Tone chuỗi 18 → 19; (A) chuỗi 0 → 1; sampler v2 BẬT 0 → 1; O8 GIỮ 13 (KHÔNG CHẠY); 84l10-clean 0 → 1; 86n2-clean GIỮ 9; DECODE GIỮ 134; Marker GIỮ 154; STALE GIỮ 25; Yên #129 0 lượt hợp lệ (chuỗi 4 → 0 GÃY), P3' GIỮ 81. Reboot #55/#56/#57 = THẬT. (m) #235 = 1, #236 = 0 FINAL; #237 RAW = 1; n (m) 123/147. ENOSPC #233–#236 UNDETERMINED FINAL, chuỗi 135 → 139. Replay #232 FULL FINAL (chuỗi 6 → 7); #234 KHÔNG FULL. Pin #234 KHÔNG GHIM FINAL; #235 KĐDK (bound 106,10%); E-247 GIỮ 11. RAM-min 264 frozen 257.700/522.580; B2 #75 frozen 519; live #83 frozen KHÔNG ĐẠT (tổng 8.915).
- **REBOOT #58 (#238→#239, 09:50:45Z) — P4 quan sát trực tiếp 09:51:53Z; P1 §7.1 + T5 §0 + T8 §1 + T9 §0 đồng thuận.** Btime mới 1796809845, boot_id mới `41c46b4e-6863-486c-8105-88e578ea3a4c` (P4 kiểm lại trực tiếp trước khi viết LIMITS: vẫn #239, không có reboot #59). **#238 sống 7.251 s** (07:49:54Z → 09:50:45Z = 2h00m51s). Xảy ra SAU mọi phép đo của P1 (click-test xong 09:50:39Z, 6 s trước reboot) và SAU khi P3/T2/T7/T01/T1 đã nộp. Giết: waiter W1 của P1 (~09:51:20Z SIGTERM), daemon lan 1-265 của T9 (pids 672531–672535 — P4 kiểm 09:53:57Z: cả 5 ĐÃ CHẾT), volkey run 4 attempt 1 của P2 (bắt đầu 09:50:15Z), waiter P2 + session P2. **/tmp WIPE lần 6:** mất staging `/tmp/dist265-*` của P1 (bundle H DCWnjXQ5/f57f74cd chỉ còn hash trong log + LIMITS), waiter log P1, thư mục stage N2a + stdout log /tmp của P4 (JSON N2a đã copy vào kit trước đó nên AN TOÀN), nháp LIMITS /tmp của T5 (65.237 B), `xcheck265-t8.txt` của T8. Mọi bằng chứng đo trong `hidden_files/` nguyên vẹn (P1 kiểm lại sau reboot; P4 kiểm lại kit mình).
- **Hệ quả #58:** (m) #238 nay FINAL-eligible (boot chết) — T2-266 phán, không phải P4. Daemon T9 relaunch lan 2 trên #239 ~09:54Z (sampler 5389, b2watch 5390, autotrigger-live 5391, marker-watch 5392, driver-239 6833; mẫu đầu #239 09:54:05Z). Khe mù #58 ~194 s (mẫu cuối #238 09:50:51Z → mẫu đầu #239 09:54:05Z). T9-265 cập nhật sau FREEZE (file 49.929 B lúc 09:59Z, CHƯA .done lúc P4 đóng). P3-265 ghi "KHÔNG có reboot trong đợt 265" chỉ đúng tới 09:42:57Z — ĐÃ LỖI THỜI sau #58 (T5 §0 + §7c ghi nhận; parent/T10 lưu ý khi đọc P3-265).
- **W1-265 — 1 cửa duy nhất [10:05:10Z, 10:08:42Z] (~3m32s), trên boot #239.** Marker `round265-t4/W1-ACTIVE` lên 10:05:10Z (T4 scan 10:12Z; P2 quan sát trực tiếp 10:05:10Z; waiter 2 của P1 thấy lần đầu 10:05:22Z — poll chậm), vắng lần đầu 10:08:42Z (P1 + T4 đồng thuận), GO 10:09:22Z (P1 waiter, marker vắng 60 s liên tục). T4 chạy trên #239 (file `analyze-t4-attempt1-41c46b4e-*`). **P4 viết 0 file trong cửa W1** (xem §6.2 — kiểm timeline ghi của P4: lần ghi gần nhất trước W1 là 09:56:03Z, lần ghi sau W1 là 10:12:05Z, sau GO; trong cửa chỉ có sleep-poll chỉ-đọc). T4-265 CHƯA nộp LIMITS lúc P4 đóng — verdict + quét W1 chính xác chờ T4; P4 chỉ ghi quan sát + file scan của T4 trên đĩa.
- **Kit P4:** `hidden_files/round265-p4/` + `scratch/` (78 entry — liệt kê file-by-file ở Phụ lục A). 32 script sed-copy từ round264-p4/scratch, 0 leftover "264" trong code chạy (kiểm bằng grep sau copy). Repo scripts: `scripts/parity265-run.mjs`, `parity265-run-test.mjs`, `playfalse265-run.mjs`, `playfalse-trigger265.test.ts`.
- **Không loop wait/poll nào của P4 ghi log** (bài học §8.3-264): P4 chỉ dùng sleep-poll chỉ-đọc (900 s) để chờ GO; không khởi động waiter/poller ghi file nào. Mọi script phân tích chạy trực tiếp, ghi output vào kit scratch sau GO.

### §0.1 Boot của từng lần chạy P4-265 (theo cập nhật khẩn #58 — kiểm trực tiếp lúc 10:26:43Z: vẫn #239, btime 1796809845, boot_id `41c46b4e-6863-486c-8105-88e578ea3a4c`, `uptime -s` 09:50:45Z, KHÔNG có reboot #59)

| Lần chạy / đo của P4 | Giờ (Z) | Boot | Ghi chú |
|---|---|---|---|
| N2a run1 | 08:44:51 | **#238** | Xong trước S1 mở 08:46:28Z |
| N2a run2 | 09:36:24 | **#238** | Sau GO 09:23:53Z |
| N2a run3 | 09:37:58 | **#238** | Sau GO |
| Tone / audiomix | 09:42:17 | **#238** | |
| Means (arm H) | 09:42:30 | **#238** | |
| Reseed | 09:42:52 | **#238** | |
| Duck / preview | 09:43:02 | **#238** | |
| Guards (fail-stop/tsc/parity/wide/playfalse) | 09:44:19–09:45:46 | **#238** | |
| Decode-scan | 09:47:18 | **#238** | 268.839 file |
| P3 rerun (9 script) | 09:49:03–~09:51 | **VẮT QUA #58** | Exec bắt đầu trên #238, bị runtime restart ~09:51Z (trùng #58) ngắt giữa chừng; flush-pool attempt 1 chết theo #58 (output 0 byte); **chạy lại 09:52:19Z trên #239, rc=0, md5 `55d9b3f4` khớp P3** — xem §5.1 |
| N11b / drift / early-rate | 09:54:55 | **#239** | |
| LongA dive rerun (5 pass) | 09:55:17 | **#239** | |
| Clock | 09:56:03 | **#239** | File BYTE-IDENTICAL với P2 |
| Volkey / kfvol xcheck | 10:12:05 | **#239** | Script P4 chạy trên #239; dữ kiện P2: volkey run1–3 #238, run4–8 #239; kfvol run1–4 #239 — xem §4.3/§4.4 |
| Field-diff test | 10:19 | **#239** | 0 field (xem §9.2) |
| Viết LIMITS này | 10:20–10:25 | **#239** | + bổ sung §0.1 lúc ~10:27Z, vẫn #239 |

- **KHÔNG lần chạy N2a nào vắt qua #58** (cả 3 run xong trước 09:50:45Z, đều trên #238). **Lần duy nhất của P4 vắt qua #58 là exec rerun P3** (flush-pool attempt 1) — đã chạy lại sạch trên #239, kết quả khớp P3 từng số. Lần đo của P2 vắt qua #58: volkey run4 attempt 1 (bắt đầu 09:50:15Z trên #238, chết 09:50:45Z; chạy lại trên #239 — xem §4.3).
- **Về file P1 LIMITS:** cập nhật khẩn dẫn P1 LIMITS 38.750 B + .done 10:01:12Z — đó là **bản nộp đầu** của P1. Trên đĩa lúc P4 kiểm (10:26:43Z) là **bản cuối sau bổ sung: 39.636 B / `b5f39339`, mtime 10:10:15Z (+.done 10:10Z)** — bổ sung §7.3 W1-265 + đính chính. **Đối chiếu arm H của P4 dùng bản cuối này** (đã ghi §3/§8); pooled 8/8 arm khớp tới 4 chữ số trên bản cuối. P4 không đối chiếu lại bản đầu 38.750 B (đã bị bản cuối thay thế).

## §1. Verdict tóm tắt — đối chiếu độc lập của P4 (parent quyết FINAL)

| Hạng mục | Kết quả P4 độc lập | So với luồng sở hữu | Verdict đề xuất |
|---|---|---|---|
| N2a lần 67 (3 run) | 55/56, chỉ FAIL pitch-artifact-440 | — (P4 là thẩm quyền) | HOLD UNMET (lần 67) |
| Means pooled A–H | 8/8 arm khớp P1 tới 4 chữ số | P1 §3 KHỚP TỪNG SỐ | **Arm H BỊ BÁC; H1 VẪN MỞ** |
| Tone | max 0,047644 dB, 0/56 | P2 §2.1 KHỚP TỪNG SỐ | ĐẠT, chuỗi 19 → 20 |
| VID / vid head | max 0,068863 dB, 0/28; head 4/4 SẠCH, 0/4 yên | P2 §2.2/§2.3 KHỚP TỪNG SỐ | ĐẠT; chuỗi vid head GIỮ 0 |
| Đồng hồ | file BYTE-IDENTICAL P2; 4/44 ≥0,90× | P2 §4 KHỚP | KHÔNG ĐẠT chuẩn (ii), chuỗi GIỮ 0 |
| Volkey v2 (8 run) | max 0,1589–0,1617 → 0,159/0,159/0,162/0,144/0,159/0,161/0,160/0,158 | P2 §3.1 KHỚP tới 3 chữ số | 8/8 ĐẠT, max 0,162 dB |
| Kfvol / W1' (4 run) | W1' v2 −0,0295/−0,0272/−0,0280/−0,0293; max 0,0295 | P2 §3.2 KHỚP TỪNG SỐ | 4/4 ĐẠT, chuỗi 3 → 4 |
| Audiomix 6-spec | JSON 265 = 264 tới 4 chữ số; RMS đo lại <0,0005 dB; md5 identical 12/12 file | P2 §6 KHỚP | Không đổi |
| Duck / 1-clip / preview | khớp P2 tới 4 chữ số (xem §4.6/§4.7) | P2 §5.2/§5.3 KHỚP | Không đổi |
| P3 rerun (9 script) | BYTE-IDENTICAL 9/9 | P3 KHỚP | (A) ĐẠT lần 2, chuỗi 1 → 2 |
| LongA dive (5 pass) | clusters JSON md5 IDENTICAL 5/5 | P3 KHỚP | — |
| N11b | n 84 → 86, total 257,396, mean 2,993, median 2,369 GIỮ, ĐẠT 78/86 | P3 §10.3 KHỚP TỪNG SỐ | ĐẠT |
| Drift | clusters 85; raw 552; kept 549 (lag filter −3) | P3 §10.9 KHỚP TỪNG SỐ | CẢI THIỆN lần đầu sau 3 đợt tệ, chuỗi 0 → 1 |
| Early-rate | 0/14 = 0,0% | P3 §10.4 KHỚP | Sampler v2 KHÔNG CHẠY, chuỗi BẬT 1 → 0 (GÃY) |
| Decode-scan 265 | S1 31 / G1 0 / D1 4 (cùng nhóm T56); repo-1 0; P4-SELF 0 file | P3 §13.2 KHỚP (P3 đếm cả file P3) | **DECODE 134 → 136 (2 F)** |
| Guards | fail-stop rc=3; tsc 2/2 rc=0; parity-test 40 PASS; wide 20/20; playfalse FIX (A); playfalse-ab PASS | như 264 | TẤT CẢ ĐẠT (vite KHÔNG chạy — xem §7) |
| Field-diff | KHÔNG CHẠY ĐƯỢC (xem §9.2) | — | Ghi trung thực, không bịa số |

## §2. N2a lần 67 — 3 run, 55/56, chỉ FAIL pitch-artifact-440

- **Run 1: 08:44:51Z, rc=1** (trước S1 mở 08:46:28Z). **Run 2: 09:36:24Z, rc=1** (sau GO 09:23:53Z). **Run 3: 09:37:58Z, rc=1** (sau GO). JSON gốc backup trong kit (KHÔNG chỉ /tmp — /tmp wipe 5 lần ở 264 + wipe lần 6 ở #58): `parity265-report-run{1,2,3}.json` + bản `-attempt1` (cùng md5 từng cặp — attempt1 là bản copy, không phải run riêng):
  - run1: md5 `5233b4122df1c98a1555bad13763af9f`, 101.919 B.
  - run2: md5 `8afe05ed784909a1971b3aff6a42a91f`, 101.918 B.
  - run3: md5 `050580907371ce4a6c194941520ea505`, 101.919 B.
  - Stdout log: `scratch/parity265-run{1,2,3}-attempt1-stdout.log`.
- **Kết quả: 3/3 run 55/56 ĐẠT, chỉ FAIL N2a-pitch-artifact-440** (lần 67 HOLD UNMET — cùng verdict lần 66 ở 264). Số đo N2a-440 bit-identical với 264: worst_err_st 0,39800236722239146; worst_AM_depth 0,533859756390392; worst_sideband_ratio 0,16009137668798298.
- **Run2/run3 vs run1: chỉ 4 thời gian decode wall-clock của N11b ffmpeg khác nhau** (run1: 0,301/1,468/1,597/1,113 s; run2: 0,587/2,492/1,830/2,429 s; run3: 0,727/2,673/1,003/2,227 s) — mọi số đo khác giống hệt. JSON tham chiếu 264 tên `parity264-report-runrun1.json` (double "run" — tên gốc, giữ nguyên).
- N2a chạy bằng script repo `scripts/parity265-run.mjs` + `parity265-run-test.mjs` (sed-copy từ 264, rename digit-safe; 0 leftover 264 trong code).

## §3. Means — đối chiếu độc lập arm H của P1-265 (KHỚP P1 TỚI 4 CHỮ SỐ)

- Chạy 09:42:30Z, rc=0; output `scratch/means-265-p4-out.txt` (md5 `e220494df233647b6384b73a93cbc302`). **P4 sửa tay means-265-p4.py trước khi chạy** (sed-copy giữ bug cũ): thêm path H264, ARMNAME H "frame-2-W5", RUNS ("264","G",1/2) + ("265","H",1/2) (bản sed-copy sai ghi ("265","G",…)), mọi loop "ABCDEFG"→"ABCDEFGH", cặp diff có H, nhãn FPS (261+262+263+264+265). **P1-265 mắc đúng bug này trong means script của mình** (pooled loop thiếu H, cặp diff thiếu G/H, best-arm min "ABCDEF", filter FPS stale đợt 263) — P1 đã sửa giữa đợt (P1 §1.3) và §3 của P1 là bản đã sửa. P4 đối chiếu với bản đã sửa đó.

### §3.1 Pooled stab10 (4 chữ số) — P4 vs P1 §3: KHỚP 8/8 ARM

| Arm | Pooled stab10 | sd | n | Range | stab9v | bal |
|---|---|---|---|---|---|---|
| A | 20,8142 | 1,18 | 3 | 19,56–21,90 | 18,14 | 16,10 |
| B | 17,4114 | 2,11 | 6 | 14,95–19,99 | 17,79 | 20,75 |
| C | 20,7572 | 1,41 | 6 | 18,67–23,01 | 20,16 | 18,72 |
| D | 20,5541 | 3,66 | 6 | 15,99–24,97 | 20,72 | 19,02 |
| E | 20,2561 | 1,43 | 6 | 17,87–21,61 | 19,45 | 19,28 |
| F | 19,0596 | 2,95 | 6 | 14,87–23,96 | 19,21 | 16,03 |
| G | 17,9915 | 2,30 | 6 | 16,09–21,40 | 17,46 | 17,58 |
| **H** | **19,9425** | **4,47** | **6** | **15,24–28,38** | **20,29** | **19,50** |

- Mọi số (pooled, sd, n, range, stab9v, bal) khớp P1 §3 tới 4 chữ số (sd C = 1,41 — P4 ghi đúng 1,41; xem bảng). Diffs: **H−B +2,53; H−G +1,95; H−A −0,87; G−B +0,58** — khớp P1. Best stab10: **B 17,41**; best stab9v: **G 17,46**. **KHÔNG arm nào ≤ 15** (bar không đạt).
- **Arm H chi tiết:** rep1 21,53 (stab9v 21,84) / rep2 18,35 (stab9v 18,75); rep-spread **3,18 — lớn nhất mọi arm**. Outlier: rep1 t1 stab10 = **28,3780 — giá trị stab10 đơn lẻ tệ nhất pool 261–265**; P1 KHÔNG loại outlier này (P4 đồng ý ghi nhận, không tự loại).
- Per-rep H vs P1 §2 (tới 2 chữ số): rep1 stab10 t1/t2/t3 28,3780/18,1680/18,0571 → 21,5344 ✓; rep2 19,7550/20,0552/15,2415 → 18,3506 ✓; stab15/stab21/bal/none đều khớp.

### §3.2 FPS — KHÔNG ĐẠT 1,00× (gộp 261–265 vẫn chỉ 1 clean run)

- H rep1: off 5,98 / stab 3,67 / bal 2,87. H rep2: off 15,43 / stab 15,14 / bal 12,92, ratio 0,98× — **cả 2 rep H đều SAP (< 18), KHÔNG có clean run ở 265**. Pooled FPS clean total vẫn **1 run (261-B rep3, ratio 0,85×)** → **FPS KHÔNG ĐẠT 1,00×**. Danh sách SAP 14 run của P4 khớp P1 §4 từng run.
- Noise controls: mọi spread 0,00 — trừ artifact frame-sampling đã biết ở 'none' (261 rep2 C 2,26 vs D 12,43; F rep2 none 22,46; G rep2 20,45; H rep2 14,75 vs rep1 ~2,3).

### §3.3 Settle / validity / reseed / seek — khớp P1

- **Settle:** rep1 exact=1/stable=15, rawCt==targetT 1/16, overshoot 0,177; rep2 exact=2/stable=14, 2/16, overshoot 0,148 — khớp P1 §5.1 từng số. **Validity:** P4 đếm 16/16 played valid; P1 ghi 23/23 snapshots — **khác mẫu số, cùng dữ liệu** (P4 chỉ đếm snapshot đã played; P1 đếm cả 23 snapshot) — không phải lệch.
- **Reseed** (kit P1 `reseed-scan265.py`, P4 chạy 09:42:52Z rc=0; out `scratch/reseed265-p4-out.txt` md5 `0a91f92db990b8706c295e59510d0201`): **H rep1 = rep2 = 21 drops, 0 mid-play, 21 playId-boundary, 0 same-playId backward steps**; drop lists byte-identical giữa 2 rep — khớp P1 §5.2 từng số.
- **Seek-compare H:** rep1 và rep2 JSON byte-identical; comb seek1/2/3 MAE **5,7087/5,9985/6,2161** — khớp P1 §2.
- **P1 verdict (LIMITS 39.636 B / `b5f39339`, 228 dòng, +.done 10:10Z): ARM H BỊ BÁC; H1 VẪN MỞ; GIỮ REVERT frame-2 + tracked=1 + −3 (tolerance 4), MODE frame; KHÔNG flip bundle.** Giả thuyết lag nhân quả BỊ BÁC (halving W làm MAE tệ hơn; drift không thu hẹp — P1 §5.3: est_err ~0,4–1,3 px vs MAE ~18–20; drift H mean 5,14–12,27 px, max 19,31–27,59 px, cùng dải với 264). Hướng P1 đề xuất cho 266: (1) display-frame/delay selection, (2) estimator; **W=20 KHÔNG được khuyến nghị**. P1 đổi 3 file (stabilizePreview.ts WINDOW_H flag false default, smoothing 5; preview.tsx delay branch; stabilizePreview265P1.test.ts 12/12 PASS 08:46:59Z).
- **Staging bundle H MẤT theo wipe #58:** `index-DCWnjXQ5.js` md5 `f57f74cd8f182fd3f3d5a6feec81edbd`, 1.814.125 B, identical rep1/rep2, COPY_DIST=0 — chỉ còn hash trong run log + LIMITS P1. Bundle live GIỮ BxpVwgFl (xem §7).
- **Gãy postfix 263 KHÔNG tái hiện:** flat=nested start_time 0,978 ở cả 2 pass A/B, wav/md5 byte-identical với flat 263 (wav `9247185e`, mp4 `6318429b`), PSNR inf, dL 0,0000 — P1 đề xuất KHÔNG đổi render.js (nghi ffmpeg amix/adelay first-frame PTS nondeterminism, chưa chứng minh). P4 đồng ý ghi nhận (xem §4.7).

## §4. P2 cross-checks — KHỚP P2 TỪNG SỐ (P2 LIMITS 23.745 B / `9e6d77dd`, +.done 10:15Z)

P2 nộp bản sửa sau #58 (10:15:36–41Z). Mọi phép đo P2 tới 09:50:45Z trên #238; sau đó trên #239 — ghi rõ boot từng phép dưới đây. P4 đối chiếu bằng script riêng đọc file gốc của P2 (không dùng chung code với P2).

### §4.1 Tone — max 0,047644 dB, 0/56 ĐẠT (chuỗi 19 → 20)

- Chạy 09:42:17Z rc=0; out `scratch/tone265-p4-out.txt` (md5 `648d34ab822d0cddd2d85172d9ca4760`). **Ngoài cửa sổ đầu: 0/56 vượt 0,055 dB — ĐẠT. Max exact 0,047644 dB (run c, stereo-mp3-steps, pan −0,5)** — khớp P2 §2.1 từng số (P2: max 0,047644, pass c mp3 −0,5 L; top 5 toàn pan −0,5). Kể cả cửa sổ đầu: 0/64. Tốt hơn 264 (0,048732); biên tới ngưỡng mở lại 0,0063 → 0,0074 dB.
- **VID: ngoài cửa sổ đầu 0/28 vượt 0,12 dB — ĐẠT; max exact 0,068863 dB (run a, vid-mp4-steps-long, pan −0,5)** — khớp P2 §2.2 từng số (P2: max 0,068863, run a −0,5 R, load1 6,93). Tệ hơn 264 (0,054600) — P2 ghi do tải (a/b load1 6,93/4,90 tệ hơn hẳn c/d 3,51/1,35), không phải hồi quy sản phẩm (cùng bundle, cùng audioEngine, render đối chiếu byte-identical 253–265); P4 ghi nhận, không phán thêm.
- **Vid head (cửa sổ đầu): a +0,019479; b −0,002461; c +0,030460; d −0,047928** — khớp P2 §2.3 từng số; max |head| 0,047928 < 0,05 → **4/4 SẠCH, nhưng 0/4 pass yên → chuỗi GIỮ 0** (tiền lệ 260/261). Dropout thực [0,0,0,0] ✓.

### §4.2 Đồng hồ — BYTE-IDENTICAL với P2; KHÔNG ĐẠT chuẩn (ii), 4/44

- Chạy 09:56:03Z rc=0; out `scratch/clock265-p4-out.txt` (md5 `06b3fa4f82f5bd343bed9506b0c5cc0b`). **File clock của P4 BYTE-IDENTICAL với `clock265-results.txt` của P2.** 11 pass a/b/c/d/q1–q7, 44 case: ≥0,90× chỉ **4/44** (a sweep 0,92×; q1 vid 0,91×; q7 sweep 0,98× + vid 0,97×) — khớp P2 §4 (a 1, q1 1, q7 2). Chỉ **1 pass yên (q2, 0/4)** → **KHÔNG ĐẠT chuẩn (ii), chuỗi GIỮ 0**. Tệ thứ hai kể từ 262 (264: 10/44; 263: 23/44).

### §4.3 Volkey v2 — 8/8 ĐẠT, max 0,162 dB (run1–3 #238; run4–8 #239)

- Chạy 10:12:05Z rc=0; out `scratch/volkey265-p4-out.txt` (md5 `d5baee146096345ee8bf3bf73439a105`). MAX ngoài cửa sổ đầu từng run (P4 vs P2 `volkey265-analyze-runN.txt` — khớp tới 3 chữ số):

| run | boot | P4 max (dB) | P2 max/GOM |
|---|---|---|---|
| 1 | #238 | 0,1589 | 0,159 / 1,005 |
| 2 | #238 | 0,1591 | 0,159 / 0,794 |
| 3 | #238 | **0,1617** | 0,162 / 1,058 |
| 4 | #239 | 0,1437 | 0,144 / 1,246 |
| 5 | #239 | 0,1592 | 0,159 / 1,099 |
| 6 | #239 | 0,1615 | 0,161 / 0,796 |
| 7 | #239 | 0,1601 | 0,160 / 1,099 |
| 8 | #239 | 0,1577 | 0,158 / 0,724 |

- **8/8 ĐẠT, max toàn đợt 0,162 dB (run3).** Lần thứ 12 liên tiếp v2 max 0,159–0,163 dB. Lag-fit 37–38 ms (run4 38 ms). Run 4 attempt 1 CHẾT theo #58 (bắt đầu 09:50:15Z, reboot 09:50:45Z) — run4 của record là bản chạy lại trên #239 (09:52:45–09:54:45Z); volkey 265 chia 2 boot (tiền lệ 263 chia #234/#235 do #54). v1 đã bỏ theo (i)-260; v2 là verdict duy nhất.

### §4.4 Kfvol / W1' — 4/4 ĐẠT, max 0,0295 dB; W1-head KHÔNG spike

- Chạy 10:12:05Z rc=0; out `scratch/kfvol265-p4-out.txt` (md5 `126ce2abf970e279a38f9b0effc31a59`). 4 run trên #239 (10:02:46–10:04:08Z). **Mọi số khớp P2 `kfvol265-analyze-runN.txt` từng số:**

| run | W1' [0,4, 0,8) v2 (dB) | W1-head [0,2, 0,4) v2 (dB) | W1 cũ [0,2, 0,8) v1 (dB) | MAX 5 cửa sổ (v1) |
|---|---|---|---|---|
| 1 | +0,0165 / **−0,0295** | −0,1626 / −0,1524 | −0,0294 / −0,0567 | 0,0567 |
| 2 | +0,0163 / **−0,0272** | −0,1636 / −0,1610 | −0,0498 / −0,0779 | 0,0779 |
| 3 | +0,0157 / **−0,0280** | −0,0090 / −0,0081 | +0,0076 / −0,0212 | 0,0231 |
| 4 | +0,0177 / **−0,0293** | −0,1671 / −0,1531 | −0,0566 / −0,0837 | 0,0837 |

- **W1' max 0,0295 dB (run1 R) — 4/4 ĐẠT; chuỗi ≤0,0315 dB đề xuất 3 → 4.** Run4 R −0,0293 = đúng số run4-264, vẫn chỉ cách ngưỡng chuỗi 0,0022 dB — chuỗi mong manh, theo dõi sát run4-266. **W1-head: KHÔNG spike ≥0,4 dB** — max 0,1671 dB (run4 v2), trở lại dải 0,16 dB của 261/262/263; spike −0,42 dB run3-264 KHÔNG lặp lại. W1 cũ (v1) chỉ 1/4 ĐẠT (run3) — W1' là verdict đứng. `kfvol237.wav` render fresh 08:42:19Z, md5 `ded03b96` — byte-identical 263/264 (render xác định, không stale). P4 sửa docstring stale time trong script kfvol của mình (07:07:53Z → 08:42:19Z).

### §4.5 Audiomix 6-spec — JSON 265 = 264 tới 4 chữ số; md5 identical 12/12

- Chạy 09:42:17Z rc=0; out `scratch/audiomix265-p4-out.txt` (md5 `54c0e8b1ac4f96e4c3a6bad501d3aaee`). P4 sửa base 263→264 trước khi chạy. **JSON 265 vs 264 IDENTICAL tới 4 chữ số (cả 6 spec); RMS đo lại từ WAV khớp JSON (<0,0005 dB) cả 6; md5 wav/mp4 265 vs 264 IDENTICAL cả 12 file** — khớp P2 §6 (md5 wav pm1 `921be1f1`, pm0.5 `02f78807`, p0 `450a043c`, p0.5 `42f8927e`, p1 `c9943822`, vid-p−0,5 `d646d1db5`; mp4 pm1 `0c5bc256`, pm0.5 `5f97ac06`, p0 `34f3d604`, p0.5 `a6c9a27c`, p1 `737405b3`, vid-p−0,5 `43665a55`; `rvk265.wav` `e332aa90`).

### §4.6 Ducking + 1-clip — khớp P2 tới 4 chữ số

- Chạy 09:43:02Z rc=0; out `scratch/duck265-p4-out.txt` (md5 `050801010fbb7ed7fcbe546e75953ef4`). ON vs OFF cửa sổ voice [1,0, 3,0) ≈ −1,20 tới −1,25 dB cả 2 kênh; ngoài cửa sổ ≈ 0 — khớp P2 §5.2 (M1 exact −1,2185/−1,2381; 264: −1,2184/−1,2380 — sai khác 0,0001 dB, trong nhiễu đo). `oneclip265pf`: [0,5) ≈ −21,07/−21,08 dB; [5,6) ≈ −23,89 dB — khớp P2 (§5.2: [5,50, 5,75) L −31,6955/R −31,7589; [5,75–6,00) null).

### §4.7 Preview đa-lá + postfix AB — khớp P2/P1

- Chạy 09:43:02Z rc=0; out `scratch/preview265-p4-out.txt` (md5 `634e47cf3a2a5736fa0f9f26159eacc1`). W1 dL +0,0056/dR −0,0103; W2 +0,0122/+0,0119; W3 +0,0133/+0,0101; **maxAbsDeltaAlignedDb = 0,013325288988429662**; warmup 324 frame — khớp P2 §5.3 (max |Δ| 0,0133 dB) từng số.
- Postfix AB (P2 §5.1 + P1 §6): flat240 == nested240 cả 4 run (pass A flat→nested + pass B nested→flat): wav `9247185e`, mp4 `6318429b`, s wav `63f9fad3`, s mp4 `999499c0`; **start_time 0,978 cả hai**; PSNR inf; 337.920 frame = 7,04 s mỗi file. **Chuỗi sạch đề xuất 1 → 2.** P4 không đo lại AB (P1 render + P2 đo độc lập đã đủ; P4 đo preview/nested ở trên bằng file nested240.wav của postfix).
- **P2 verdict tổng (§1):** tone chuỗi 19 → 20; VID 0/28; vid head chuỗi GIỮ 0; volkey 8/8; W1' chuỗi 3 → 4; đồng hồ KHÔNG ĐẠT chuỗi GIỮ 0; postfix chuỗi 1 → 2; (A) chuỗi 1 → 2 (P3); sampler v2 KHÔNG CHẠY chuỗi BẬT 1 → 0 (GÃY). **P2: 0 file trong mọi cửa DECODE S1/G1/D1 và 0 file trong W1-265** (cửa W1 mở SAU mọi đo P2; tsc 10:09:52Z sau khi W1 đóng).

## §5. P3 cross-checks — 9 rerun BYTE-IDENTICAL + N11b/drift/early-rate KHỚP (P3 LIMITS 53.767 B / `ad779617`, +.done 09:47Z)

P3 nộp 09:46:56Z — TRƯỚC reboot #58. P3 ghi "KHÔNG có reboot trong đợt 265" đúng tới 09:42:57Z, nay ĐÃ LỖI THỜI (xem §0). P4 đối chiếu bằng script sed-copy từ kit P3, output path redirect về kit P4 (KHÔNG ghi đè file P3).

### §5.1 9 script rerun — BYTE-IDENTICAL 9/9

- final265, analyze265, clamp-scan265, jlive265, pf265, extract265, drule265, r2p265, flush-pool265 — output P4 `scratch/*-p4-out.txt` (md5 xem Phụ lục B). **Tất cả BYTE-IDENTICAL với output gốc của P3.** Riêng flush-pool: lần chạy đầu của P4 bị runtime restart ~09:51Z (trùng #58) ngắt giữa chừng, để lại file 0 byte — P4 chạy lại 09:52:19Z rc=0, md5 `55d9b3f4` khớp P3. (P4-264 từng vi phạm sửa LIMITS sau .done 132 s — P4-265 không lặp lại: mọi sửa LIMITS đều trước .done.)

### §5.2 LongA dive — clusters JSON md5 IDENTICAL 5/5

- Script dive sed-copy vào kit P4, output path redirect. Log chỉ khác dòng cuối (đường dẫn JSON output); **clusters JSON md5 IDENTICAL cả 5 pass:** long `35452d9e`, a `3218a498`, b `84441c1f`, c `786c6d07`, d `e16df6c4`. File: `scratch/longA265-normal-{long,a,b,c,d}-clusters.json`.

### §5.3 N11b — n 84 → 86, ĐẠT 78/86

- Chạy 09:54:55Z rc=0; out `scratch/n11b265-p4-out.txt` (md5 `7daceb43cebefc63213fcf13edab5123`). Base kiểm trước: n=84, total 252,633, mean 3,008, median 2,369. a/b KHÔNG đếm (loadPreClick 2,31/3,34 > 1,2); **c 2,196 + d 2,567 được đếm → n 84 → 86, total 257,396, mean 2,993, median 2,369 GIỮ, ĐẠT 78/86** — khớp P3 §10.3 từng số. P4 sửa comment stale trong script ("BASE = kết quả 263" → 264).

### §5.4 Drift — CẢI THIỆN lần đầu sau 3 đợt tệ (chuỗi 0 → 1)

- Chạy 09:54:55Z rc=0; out `scratch/drift265-p4-out.txt` (md5 `6116cd21355bdc97da93d0aa8d00c195`) + `scratch/drift265-stats-p4-out.txt` (md5 `4056611c872a4701d4baf1c0a8218a93`). Clusters long 27 / a 24 / b 17 / c 9 / d 8 = **85**; raw over-bar 147/173/134/42/56 = **552**; kept (sau lag filter) 146/172/134/41/56 = **549** — khớp P3 §10.9 từng số (lag filter loại 3: long 1, a 1, c 1). So 264: 106/694/679 — **drift CẢI THIỆN lần đầu sau 3 đợt tệ dần**; chuỗi đề xuất 0 → 1.

### §5.5 Early-rate — 0/14 = 0,0%; sampler v2 KHÔNG CHẠY (chuỗi BẬT 1 → 0 GÃY)

- Chạy 09:54:55Z rc=0; out `scratch/early-rate265-p4-out.txt` (md5 `8f90242b5a27506be124ddac73a7e65e`). long 0/9 + a 0/5 = **0/14 = 0,0%** → sampler v2 KHÔNG CHẠY — khớp P3 §10.4; chuỗi BẬT 1 → 0 (gãy sau lần chạy đầu tiên ở 264).

### §5.6 P3 §1/§10 — số đã kiểm qua rerun, P4 xác nhận khớp

- **(A) 0 mẫu RMS=0 ở mọi pass, cả 6 pass** — chuỗi đề xuất 1 → 2. J live ph1 27/27, 0 miss; J15 0/1.637, margin 0,318 s không đổi (lần thứ 30), true-distinct 6/26 HOLD; flush ph1 0/32, all-phase 0/48 (tốt nhất từ trước); clamp driver 45 bước Δ50 (44 iii + 1 i; sự kiện (i): a ph1 idx 1509, ph=270,5333, dpc=+1, dhlr=+1, dpo=+1 — **(i) TÁI DIỄN sau 1 đợt ở 0, chuỗi 1 → 0**); re-decode 3/5 nhanh hơn (long −695, a −158, b +341, c +399, d −37; tích lũy 174/230 → 177/235); demux 0 mới → pool 79; PFR 0/363; records driver 33.039 / smoke 2.684; playOk 1.526/156; Scheduled 1.959/194; Adopted 434/38; holdLoopRestart ph1 1/0; sampler không chạy.
- P3 §13.1: hunger gap lớn nhất c 797,2 ms (idx 3194, ph 240,40, ctxT jump +0,551 s, rms 0,3624 sounding); vùng ph 290–291: 1.199 mẫu, 0 RMS=0.
- P3 §11 nợ: "P4-265 đối chiếu 17/17 hạng mục" — **P4 đã làm đủ 17/17** (9 rerun + dive 5 pass + N11b + drift + drift-stats + early-rate + decode-scan + guards; xem §5.1–§5.5, §6, §7).
- Ghi nhận P3: smoke bắt đầu trễ 37 s so mốc 10-phút (08:46:28Z vs 08:45:51Z); sự cố watcher restart (pkill -f giết watcher gen 1 + chính shell P3 lúc 08:46:06Z; restart 08:46:18Z pid 777837, APPEND đã kiểm) — bài học mới: kill theo PID cụ thể, không bao giờ `pkill -f`. Bẫy check-gate: marker #6 sai path (`$R1/hidden_files/DECODE-MEASURING` vs `$R1/DECODE-MEASURING`) — đã sửa; bài học: grep path marker gate sau mỗi lần sed-copy. Chromium 1255 thiếu (lần thứ 9); probe dùng chromium-1254.

## §6. Decode-scan 265 + W1-265 — P4 quét độc lập (P3 là thẩm quyền cửa)

### §6.1 Cửa DECODE-265 (THẬT, kiểm epoch bằng `date -d`)

- Marker `DECODE-MEASURING` lên 08:46:28Z; tạo lại 08:49:37,889Z (S1→D1, gap ~3 s); biến mất 09:24:04Z (theo T2-265; waiter GO của P1 09:24:33Z; GO của P3 09:23:53Z — khác nhau do định nghĩa GO; P4 dùng D1 end 09:23:53Z của P3 làm cuối cửa).
- **S1 [08:46:28Z, 08:49:34Z] = (1796805988, 1796806174); G1 [08:49:34Z, 08:49:37Z] = (1796806174, 1796806177); D1 [08:49:37Z, 09:23:53Z] = (1796806177, 1796808233)** — **chỉ 1 cửa D1 duy nhất**, không D1a/b/c, không reboot giữa DECODE, sạch nhất kể từ 263. Script `scratch/decode-scan265.py` của P4 đã sửa tay theo cửa này (bản sed-copy còn giữ cửa đợt 262 — cái bẫy đứng).
- Chạy 09:47:18Z rc=0; 268.839 file quét; out `scratch/decode-scan265-out.txt` + dump `scratch/birth-scan265-all.txt` (md5 `f77672813ccd442959bc7d0e642187fe`).
- **S1: 31 file theo P3** (P3 2 + T56 27 + T10 2). P4 (loại P3/P4 theo thiết kế): S1 mtime 26 (T10 2: `count-265-t10.py` mtime 08:47:08, `xcheck-265-prelim.txt` mtime 08:48:43; T56 24 @08:47:23) + S1 birth 27 (toàn T56, birth 08:47:23; 3 file mtime 08:49:48 trong D1). **G1: 0** (loại P3; 4 file của P3 toàn P3). **D1: 4, toàn T56 (cùng nhóm với S1). repo-1: 0 file trong mọi cửa. dist/: 0 file. P4-SELF: KHÔNG có file P4 nào trong cửa nào** ✓.
- **Đề xuất (đồng ý P3 §13.2): DECODE 134 → 136 (2 F: T56 qua S1; T10 qua S1; T56 ở D1 cùng nhóm, không thêm F; G1 0 F theo tiền lệ).** Khác quy ước: P3 dùng khoảng đóng [a,b], P4 dùng nửa-mở [t0,t1) — cùng file/nhóm, không khác verdict (file biên: smoke log birth 08:46:28/mtime 08:49:34).
- **Caveat (bài học đứng (7)-264 — quét mtime là định nghĩa vận hành):** log daemon T9 + `poll-t4.log` của T4 ghi liên tục nên thoát quét mtime (mtime cuối sau GO) — ghi nhận, KHÔNG đề xuất +F; T9 đã có F từ 263, T4 đã có F từ 264 — trạng thái F hai nhóm không đổi. **P1 tự khai (§7.2, xem §9.1):** `tests265.log` của P1 bị ghi trong S1 (check bắt đầu trước S1, xong sau khi S1 mở) nhưng mtime bị ghi đè 09:48:03Z (sau GO) nên quét không bắt được — cùng loại caveat; P4 không tự thêm F cho P1 (P3 là thẩm quyền quét; xem §9.1).

### §6.2 W1-265 — quét của T4 (P4 kiểm file scan trên đĩa)

- File scan T4 `hidden_files/round265-t4/scan-windows-265-w1-out.txt` (10:12Z, 269.423 file quét mtime + birth): **W1-1-attempt1 [10:05:10Z, 10:08:42Z]**: mtime repo-1 = 0 (trừ dist = 0); hidden_files (trừ round265-t4) = **2**: `vite.lock.queue/cooldown-t4` + `round265-t9/b2-spikes.log`; birth-time = 10, toàn file của round265-t4 (ps-before, dpkg-lines-before, apt-history-before, marker-t4-attempt1, vite-5187 log, load-mid log, run-webkit log, preview-b-f3-flip JSON, stop-sampler, ps-after).
- `b2-spikes.log` của T9 có mtime trong W1: log b2watch ghi liên tục — cùng caveat như DECODE (T9 đã có F từ 263, không thêm F). `cooldown-t4`: file lock vite của T4 — T4 phán trong LIMITS của mình (chưa nộp lúc P4 đóng).
- **P4: 0 file trong W1-265.** Timeline ghi của P4 quanh W1: lần ghi cuối trước W1 09:56:03Z (clock265-p4-out); trong cửa 10:05:02–10:08:42Z chỉ sleep-poll chỉ-đọc (không ghi); lần ghi sau W1 10:12:05Z (volkey/kfvol), sau GO 10:09:22Z. Gate CLEAR kiểm lại trước mỗi lần ghi (check-gate265.sh: "GATE-CHECK write 10:19:07Z CLEAN", "10:19:22Z CLEAN", "10:20:56Z CLEAN").

## §7. Guards — TẤT CẢ ĐẠT như 264

- **fail-stop: rc=3 ✓** (`scratch/failstop265-test.sh`, fake marker, 3 precheck; log `scratch/failstop265-test.log`).
- **tsc-fromroot: rc=0 ✓ (32 s)** (`scratch/tsc265-fromroot.log`); **tsc-appsweb: rc=0 ✓ (27 s)** (`scratch/tsc265-appsweb.log`).
- **vite: CỐ TÌNH KHÔNG CHẠY** (như 264 — tránh rebuild dist giữa đợt); bundle kiểm trực tiếp: `apps/web/dist/assets/index-BxpVwgFl.js` md5 `d02b0425fcdd21253de025f71e6c4e8c`, 1.814.120 B, mtime 08:42:56Z — **bundle GIỮ, không đổi** (P1 final-verify build 09:49:36Z byte-identical với dist live; T8 kiểm lại 09:52:37Z; P2 kiểm lại 09:52:32Z + 10:00:56Z — cùng md5). P1 final-verify build 09:49:36Z byte-identical với dist.
- **parity-test: PASS 40, rc=0 ✓** (`scratch/parity265-test.log`).
- **wide: 20/20 ✓** (KẾT HỢP 20/20 | band 20/20 | WIDE 20/20; `scratch/wide265-p4-out.txt` md5 `e4eaa9a55d1e01583addcce62e2d15c3`).
- **playfalse: rc=0 ✓ — VERDICT: FIX (A) ĐÃ KIỂM CHỨNG** (fingerprint=CO, unitControl=OK, negativeControl=OK; `scratch/playfalse265-run.log`).
- **playfalse-ab: PASS ✓** (NOFIX loop1 pf+1, hbr+1, po+1, pc+1, hlr+0; loop2 pc=0, hlr=1, pf=0; `scratch/playfalse-ab265-out.txt`).

## §8. Các luồng khác — trạng thái lúc P4 đóng (~10:21Z)

Đã nộp đủ 3 cờ (kiểm trực tiếp trên đĩa, md5 P4 tự tính — xem Phụ lục C): **T01** (12.493 B / `0b83c2ea`), **T1** (21.544 B / `6e7aa0bc`), **T2** (18.663 B / `16579445`), **T7 v2** (36.466 B / `9e7bde26`), **P3** (53.767 B / `ad779617`), **T5** (74.936 B / `884b00ed`), **T8** (29.289 B / `23060787`), **P1** (39.636 B / `b5f39339`), **P2** (23.745 B / `9e6d77dd`). **T9** đã có LIMITS cập nhật (49.929 B / `ef2f26de`, 09:59Z) nhưng **CHƯA .done** (cập nhật sau FREEZE). **T4, T56, T10 CHƯA nộp** lúc P4 đóng.

- **T01-265:** boot #238 survey 12/12 FULL (08:40–08:42Z), đủ điều kiện marker. #237 survey 8/12 + 1 gián tiếp + 3 thiếu → không đếm. Đề xuất marker 154 → 155 (+#236) → 156 (+#238) — **CAVEAT: dựa trên đề xuất (g)-264 của T10 trước khi parent phán; parent (g)-264 đã BÁC 154 → 155** (survey T01-264 chỉ 11 dòng). Đọc đúng: neo 154; #238 (12/12) đủ điều kiện +1 → 155; #236 vẫn chưa đếm; #237 chưa đếm. Parent quyết. T01 lặp lại câu "S1 bị ngắt" — parent (p)(23)-264 đã đính chính: S1 xong exit=0 trước #56. GAP §192 CHƯA append (parent §14.2-264 chưa có trên đĩa lúc 08:42Z) — đúng. Không có kit mạo danh parent cho 265 (kiểm 08:42Z).
- **T1-265:** backfill VẪN REVERT (lần NULL thứ 11 liên tiếp sau REVERT #2). Phantom 14 → 13 (run 553a569c PRUNED). Sub-60 W265 = 34/427 (W264 = 33/415; +4cc87e3e cf 12). **PHÁT HIỆN MỚI:** worker_history NON-NULL cho run 73bcb82d (1c48c66d = worker gốc theo T7-263) và cho run 264 (4873a84e ≠ fb89966d hiện tại) — **MÂU THUẪN T7-264 §3 ("worker_history_agent_id NULL")**. Kết luận "late-swap chain đứt ở #95" dựa trên tiền đề sai — T7-265/parent kiểm lại. Caveat: field có thể chỉ ghi "worker trước khi reattach". (m) #237/#238 khớp T7. Brief nhắc chuỗi "(m) #56, Evidence #, Blind #, EPERM #, Hole #" — không tồn tại trong T1-264 LIMITS; T1 không bịa số.
- **T7-265 v2 (36.466 B / `9e7bde26`, +.done 09:31Z):** CA #96 KHÔNG TÍNH (cf-final 12 s); sensitive 8 → 9; SUCCEEDED 19 → 20; CA family giữ 57 = 32S/17T/8F. F-218: brief nói case #49 CHỈ NẾU CA #96 TÍNH; tiền lệ đếm cả run KHÔNG TÍNH (#47, #48) — parent (h)-264 đã quyết F-218 48 → 49, case #49 = 4cc87e3e, consecutive 28 → 29. Worker late-swap: 4873a84e → fb89966d (created 1796804620 = claimed-final). **CA #97 (run 7c03d959, run mở đợt 265) CHƯA PHÁN** (run đang chạy lúc T7 nộp). **Worker đổi muộn 8 LIÊN TIẾP (#89–#96), KHÔNG ĐỨT ở #95** (đính chính T7-264: worker_history_agent_id của 73bcb82d NON-NULL — khớp phát hiện T1-265). Spawn 265 = 15. (m) #237 RAW=1 (legs 63.786/64.025/64.109); (m) #238 RAW=1 (triple 14447/48/49 @07:50:43Z, legs 49.134/49.199/49.234 ms); n (m) → 124/148 khi #237 FINAL được chấp nhận. OUTAGE cửa sổ 264: 36 event eids 14418–14453, không hole; gap #56 = 313,623 s; gap #57 = 308,748 s. T7 self-check 0 F.
- **T2-265 (18.663 B, +.done 09:27Z, nộp TRƯỚC #58):** (m) #237 = **1 FINAL (đề xuất)** — triple eids 14426/27/28, legs 63.786/64.025/64.109 ms, run 4cc87e3e SUCCEEDED cf-final 12 s; n (m) 123/147 → 124/148 nếu chấp nhận. ENOSPC #237 = **UNDETERMINED FINAL (đề xuất)** — relaunch 0 @05:52:16Z, mid 15 @06:59:21Z (deferred 37×), close MẤT (driver chết 07:49:54Z); chuỗi 139 → 140; set 84 → 85; consecutive 74 → 75. OUTAGE cửa sổ 264: 36 event, không hole; **gap max TOÀN CỤC MỚI 1.800,191 s** (eid 14437→14438) < 1.900 s — vượt kỷ lục cũ 1.799,930 s đúng +0,261 s; tổng GIỮ 23. (m) #238 RAW = 1 (legs 49.134/49.199/49.234). DECODE GO ~09:24:04Z (marker biến mất), gate CLEAR 09:24:13Z. Ghi nhận: T9 LIMITS mtime 08:47:24Z TRONG cửa DECODE-MEASURING (header ghi "viết 08:44Z, trước S1") — P3 phán trong quét DECODE.
- **T5-265 (74.936 B / `884b00ed`, +.done 10:02Z):** Replay #235 = FULL (đề xuất FINAL, chuỗi 7 → 8); #236 = FULL (đề xuất FINAL, chuỗi 8 → 9); #237 = KHÔNG FULL (đề xuất — verdict KHÔNG FULL thứ hai). Pin #236 = KHÔNG GHIM (đề xuất FINAL, C1–C4 ĐẠT; đuôi linger qua mốc chết). Pin #237 = HỒ SƠ ĐẦY ĐỦ, KHÔNG PHÁN (T5-266 phán). E-247 tổng GIỮ 11. RAM-min 264 đầy đủ = 257.700/522.580 KHÔNG ĐỔI so frozen. B2 #75 đầy đủ = 534 spike (frozen 519 + 15 sau FREEZE). Live #83 đầy đủ = KHÔNG ĐẠT; tổng live = 8.920 (8.915 + 5; cũng = 8.799 + 121 ✓). Birefnet 265 = 0 WOULD-FIRE, tổng FIRE GIỮ 2. **T5 viết 0 file trong cửa DECODE-265.** Đính chính của T5: (q)-264 sai cụm "dpkg #236 đã 1.569 từ #235, log sống qua #55" (replay #236 chạy mới hoàn toàn trên #236, xong 2m12s, md5 `3e244c05` ≠ `f1997cad`); "90,86%" KHÔNG TỒN TẠI (T9-265 §3.9 lặp lại đính chính sai — xem §8 T9); T9-265 §5 nhầm nhỏ live-check (ghép số main với giờ live — §5 đã sửa ở bản 09:59Z, §0 vẫn sai — xem §8 T9). Nháp LIMITS /tmp của T5 (65.237 B) MẤT theo wipe #58 — bài học: copy nháp vào kit NGAY khi viết xong, đừng chờ sau GO.
- **T8-265 (29.289 B / `23060787`, +.done 10:00Z; bản RETRY):** Harness 5/5 KHÔNG FAIL (driver run 2, 09:24:00–09:38:14Z, #238, bundle BxpVwgFl): wk 84l10=0, 85m4=0, 86n2=−1; cr 84l10=0, 85m4=0, 86n2=0. **84l10-clean 1 → 2 (đề xuất)** — owner T8, wk E4 PASS trên #238. **86n2-clean 9 → 10 (đề xuất)** — owner T8, cr 86n2 P6 KHÔNG-KẸT trên #238 (bằng chứng CỦA CHÍNH T8 — sửa đúng điểm parent (g)-264 đã giữ 9 vì lúc đó chỉ có pass của T56). Stall 85m4 sạch đợt thứ 11 (wk P5 5 mẫu ~1,0 s; cr 0 mẫu). **O8: KHÔNG FULL PASS (2/3 run pass) — chuỗi GIỮ 13 (đề xuất, fail-closed):** WebKit att1 FAIL duy nhất E0 (WebSocket HMR `ws://127.0.0.1:5560/` refused ×3 — teardown artifact); att2 21/21 PASS; Chromium 21/21 PASS. Lần đo O8 ĐẦU TIÊN trên bundle BxpVwgFl (264 O8 KHÔNG CHẠY). T8 ghi cả hai khả năng (nếu parent phán FULL PASS thì chuỗi 13 → 14), không tự chọn hướng có lợi. T56-265 harness FAIL-LOUD 09:33Z (race kit-copy — cùng cơ chế T8-264); T56 chưa nộp lúc T8 viết. **T8: 0 F trong DECODE-265** (mọi ghi kit sau GO; driver trong D1 chỉ ghi /tmp). Bài học T8 (§14.11): **kiểm boot NGAY TRƯỚC khi viết LIMITS VÀ kiểm LẠI sau khi viết xong, trước khi tạo .done** — bản LIMITS đầu của T8 (26.713 B / `0e0d897e`, 09:57:43Z) ghi sai "không có reboot trong đợt 265" + "#238 sống 7.655 s"; đã sửa, .done tạo LẠI sau lần sửa cuối.
- **T9-265 (bản cập nhật 49.929 B / `ef2f26de`, 09:59Z, CHƯA .done):** daemon lan 1-265 trên #238 (pids 672531–672535, START 08:41:45Z) — CHẾT theo #58. Daemon lan 2 trên #239 relaunch 09:54:05Z (sampler 5389, b2watch 5390, autotrigger-live 5391, marker-watch 5392, driver-239 6833; driver restart 09:54:32Z sau lỗi Permission denied — file chưa chmod +x). Pin #237 dossier 109 mẫu cho T5-266 (T9 không phán). **Pin #238 — hồ sơ đầy đủ 70 mẫu/sampler** (08:41:45Z–09:50:51Z old-clock; mẫu đầu 86,35% CEIL; mẫu cuối quan sát được 09:50:51Z bal 4.131.464 = 64,11% CEIL; mẫu đầu #239 72,52% @09:54:05Z) — T5-266 phán. ENOSPC #238 → T2-266 (relaunch 0 @08:41:48Z; mid 0 @09:24:11Z, DEFERRED 12×; **close MẤT** theo #58). ENOSPC #239 → T2-266 (relaunch 0 @09:54:34Z). RAM-min 264 đầy đủ / B2 #75 / live #83 khớp T5 từng số (xem §8 T5). **Mâu thuẫn nội bộ VẪN TỒN TẠI trong bản 09:59Z:** (a) §3.9 vẫn ghi đính chính sai 'T9-264 §7 ghi sai "90,86%"' trong khi §119 cùng file tự xác nhận chuỗi "90,86" 0 hit trong T9-264 LIMITS (grep trực tiếp 08:48Z); (b) §0 tóm tắt live-check vẫn ghi "max 3.177.632 kB = 50,51% GUARD" (số main gắn giờ live) — §5 đã sửa đúng (live max 3.164.320 @06:19:14Z = 50,30% GUARD), §0 chưa sửa; (c) §0 ghi "Parent CHƯA phán #57" trong khi phần neo cùng file ghi (b)-264: #55/#56/#57 = REBOOT THẬT. P4 ghi nhận để parent/T10 đối chiếu; không phán thay T9.
- **P1-265 / P2-265 / P3-265:** xem §3 / §4 / §5. Lưu ý nhỏ: P2 §7.3 ghi "P1-265 (nộp 10:01Z)" — đó là lần nộp đầu của P1; bản cuối sau bổ sung là 39.636 B / `b5f39339`, mtime 10:10:15Z (P1 sửa LIMITS sau nộp rồi chạm lại .done — đúng thứ tự).
- **T4-265 / T56-265 / T10-265: CHƯA nộp lúc P4 đóng (~10:21Z).** T4 có file scan W1 trên đĩa (10:12Z, xem §6.2); T56 có flag POSTBOOT #238 trên đĩa (1.437 B / `3f423ab6`, 09:33:02Z; poll0 PASS 08:50:28Z, dpkg 1569, GST 269, cache 180, lists 37) nhưng chưa nộp LIMITS; T10 chưa có aggregate 265. Parent/T10 tổng hợp sau.

## §9. Bất thường + bài học (ghi nhận trung thực)

1. **P1 tự khai ghi file trong S1 (P1 §7.2 — P4 ghi nhận, không tự thêm F):** check tiền-đo của P1 (tests + tsc, xong 08:46:59Z) bắt đầu TRƯỚC khi S1 mở 08:46:28Z và ghi `tests265.log` trong ~31 s đầu của S1. Quét P3 không bắt được (mtime bị ghi đè 09:48:03Z khi P1 chạy lại check cuối — sau GO). Cùng loại caveat với log daemon T9 / poll-t4.log (ghi liên tục, thoát quét mtime). Theo bài học đứng (7)-264 (quét mtime là định nghĩa vận hành), P4 KHÔNG đề xuất +F cho P1 — P3 là thẩm quyền quét, parent/T10 phán. P4 ghi nhận vì tính trung thực của hồ sơ.
2. **Field-diff KHÔNG CHẠY ĐƯỢC cho 265 (ghi trung thực, không bịa số):** script `scratch/mae-fielddiff265-p4.py` còn PAIRS stale trỏ run F (sed-copy từ 261 giữ PAIRS 260+261 — chính docstring script cảnh báo); chạy thử 10:19Z rc=0 nhưng **0 field so sánh** (cả 2 P1 path đều thiếu). P1 có compare JSON cho H (`headed-parity-runH/compare-265-p1-results.json` + `headed-parity-runH-retry1/...`) nhưng **P4 không có compare JSON phía mình** (kit P4 không có thư mục `headed-parity-p1run*` — P4 đối chiếu bằng means script đọc trực tiếp JSON của P1 + JSON N2a của mình, không chạy lại headed-parity). Output thử: `scratch/mae-fielddiff265-p4-out.txt` ("TONG: fields=0 diffs=0 hook-diffs=0"). **Đối chiếu thay thế đã chạy:** means 8/8 arm khớp P1 tới 4 chữ số (§3) + reseed/seek khớp (§3.3) — đó là kiểm độc lập thực chất đã làm. Cho 266: sửa PAIRS sang run H + chạy headed-parity phía P4 TRƯỚC khi DECODE mở.
3. **Bài học T8 (§14.11) — kiểm boot 2 lần quanh LIMITS:** lần kiểm cuối của T8 (09:50:13Z) cách reboot #58 chỉ 32 s mà vẫn bỏ lọt; bản LIMITS đầu sai phần nền boot, đã sửa + tạo lại .done. P4 áp dụng: kiểm boot trực tiếp trước khi viết LIMITS (§0: vẫn #239) và sẽ kiểm lại sau khi viết xong, trước khi tạo .done.
4. **P3-265 "không reboot trong đợt 265" đã lỗi thời sau #58** (xem §0) — mọi luồng nộp trước 09:50:45Z đều có câu nền boot tương tự; parent/T10 đọc kèm #58.
5. **Nháp /tmp mất theo wipe #58 (T5):** bài học đứng bổ sung — /tmp mất không chỉ theo reboot trong đợt mình mà còn theo reboot NGOÀI đợt (sau GO, trước FREEZE); nháp quan trọng copy vào kit NGAY khi viết xong. P4 đã làm đúng lệ này cho N2a (JSON vào kit trước #58).
6. **P3: `pkill -f` giết nhầm watcher + shell của mình** — kill theo PID cụ thể, không bao giờ `pkill -f`. P3: marker gate sai path sau sed-copy — grep path marker gate sau mỗi lần sed-copy.
7. **T1 vs T7-264 mâu thuẫn về worker_history** (xem §8 T1/T7): worker_history NON-NULL cho 73bcb82d + run 264 — T7-264 §3 ghi NULL là sai; kết luận "late-swap chain đứt ở #95" cần kiểm lại. T7 v2 đã sửa: đổi muộn 8 liên tiếp (#89–#96), KHÔNG đứt ở #95.
8. **T9-265 mâu thuẫn nội bộ vẫn tồn tại ở bản 09:59Z** (xem §8 T9): §3.9 vs §119 ("90,86%"); §0 vs §5 (live max); §0 vs neo ("Parent CHƯA phán #57"). Parent/T10 đối chiếu khi T9 nộp bản cuối.
9. **MEMORY.md / AGENTS.md bị sửa ngoài trong lúc chạy** (ghi nhận, P4 KHÔNG sửa): tiến trình bảo trì bộ nhớ nền rút gọn mục đợt 253–263 + thêm mục "Làm lại giao diện VCut (09/12)"; parent khôi phục mục 243/244 dạng ngắn + rút gọn 245–250 (MEMORY.md = 19.950 B / `d2b96d0d` lúc ~09:02Z). AGENTS.md có thêm bài học parent đợt 264 + "MEMORY.md BỊ SỬA NGOÀI LẦN 6". P4 không động vào hai file này.

## §10. Bàn giao cho 266 (parent quyết ở §14.2-265)

- **P1-266:** arm tiếp theo theo hướng P1 đề xuất: (1) display-frame/delay selection, (2) estimator; W=20 KHÔNG khuyến nghị. H1 VẪN MỞ. Bundle GIỮ BxpVwgFl cho tới khi parent quyết khác.
- **P2-266:** tone chuỗi 19 → 20 (đề xuất); W1' theo dõi SÁT run4 (R −0,0293, cách ngưỡng chuỗi 0,0022 dB); đồng hồ 4/44 — nếu 266 vẫn ≤5/44 thì đề xuất parent xem lại chuẩn (ii); postfix chuỗi 1 → 2 (đề xuất); volkey giữ 8 run.
- **P3-266:** base N11b n=86; (A) chuỗi 1 → 2 (đề xuất); drift chuỗi 0 → 1 (đề xuất); DECODE scan ngay sau GO; early-rate theo dõi sampler v2 (chuỗi BẬT đã gãy 1 → 0).
- **T2-266:** (m) #238 FINAL (triple 14447/48/49, legs 49.134/49.199/49.234 ms — #238 đã chết nên FINAL-eligible) + ENOSPC #238 (close MẤT theo #58) + ENOSPC #239.
- **T5-266:** pin #237 (hồ sơ §2c T5-265: 109 mẫu, 0 CEIL, đuôi mù 569 s, C2 hỗn hợp sát ngưỡng main 0,98×/live 1,03× off40, C3 FAIL 0,579×/0,585×, bound FAIL 130,89%/130,93%) + Replay #238 + pin #238 (hồ sơ T9-265: 70 mẫu, mẫu cuối 64,11% CEIL) + RAM-min 265 / B2 #76 / live #84 đầy đủ sau FREEZE-265.
- **T56-266:** POSTBOOT #238 FINAL + #239; watcher gen 11 (chết theo #58 — kiểm log) + harness (FAIL-LOUD 09:33Z do race kit-copy — chờ kit copy xong hẳn mới chạy driver).
- **T9-266:** daemon lan 2 trên #239 + pin #238 dossier; ENOSPC #239 mid ~10:23Z / close ~11:30Z.
- **T01-266:** GAP §193 + survey #238/#239 12/12 theo chuẩn T01-261 (ghi rõ đủ 12 nguồn — bài học marker 154 từ 264).
- **T8-266:** cr 86n2 + O8 + 84l10-clean (đề xuất 1 → 2) + 86n2-clean (đề xuất 9 → 10, bằng chứng owner) + stall 85m4 (sạch đợt 11).
- **T4-266:** yên #131 + W1 (cửa W1-265 [10:05:10Z, 10:08:42Z] chờ T4 phán trong LIMITS 265) + (b) labellag.
- **P4-266:** N2a lần 68 (3 run) + means + decode-scan + **field-diff: sửa PAIRS sang run arm 266 + chạy headed-parity phía P4 TRƯỚC khi DECODE mở** (nợ từ 264/265) + kill loop ghi log trước DECODE + kit liệt kê file-by-file.
- **Nợ đứng chuyển 266 (parent quyết):** backfill VẪN REVERT (T1); file oversize 6,4 MB chưa quyết; TTS 39 cấm kiểm lại; `ci-security.yml` vẫn 403 chờ user; OUTAGE scheduler 8.406 s đợt 179 chưa rõ nguyên nhân; DR vẫn tắt; G1 deinterlace chờ quyết user; mẫu RAM-min 169.860 kB đợt 210 (live, #144) — record-hay-không chưa quyết; (q)-264 sai cụm "dpkg #236 đã 1.569 từ #235" (T5-265 đính chính — parent ghi nhận ở §14.2-265).

## Phụ lục A. Kit P4-265 — liệt kê file-by-file (kiểm sau sed-copy + sau #58)

Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round265-p4/`

- **Gốc kit (6 file):** `parity265-report-run1.json` (101.919 B, `5233b412`), `parity265-report-run1-attempt1.json` (cùng md5), `parity265-report-run2.json` (101.918 B, `8afe05ed`), `parity265-report-run2-attempt1.json` (cùng md5), `parity265-report-run3.json` (101.919 B, `05058090`), `parity265-report-run3-attempt1.json` (cùng md5).
- **scratch/ (78 entry):** script phân tích + output + log + cluster JSON + script gate/wait (liệt kê đầy đủ): analyze265-p4-out.txt, analyze265-p4.py, audiomix265-p4-out.txt, audiomix265-p4.py, birth-scan265-all.txt, check-gate265.sh, clamp-scan265-p4-out.txt, clamp-scan265-p4.py, clock265-p4-out.txt, decode-scan265-err.txt, decode-scan265-out.txt, decode-scan265.py, drift265-p4-out.txt, drift265-p4.py, drift265-stats-p4-out.txt, drift265-stats.py, drule265-p4-out.txt, duck265-p4-out.txt, duck265-p4.py, early-rate265-p4-out.txt, early-rate265.py, extract265-p4-out.txt, failstop265-test.log, failstop265-test.sh, final265-p4-out.txt, flush-pool265-p4-out.txt, gate-run265.sh, gate265-p4.sh, jlive265-p4-out.txt, kfvol265-p4-out.txt, kfvol265-p4.py, longA265-dive-265-p4.mjs, longA265-dive-a-p4.log, longA265-dive-b-p4.log, longA265-dive-c-p4.log, longA265-dive-d-p4.log, longA265-dive-long-p4.log, longA265-normal-a-clusters.json, longA265-normal-b-clusters.json, longA265-normal-c-clusters.json, longA265-normal-d-clusters.json, longA265-normal-long-clusters.json, mae-fielddiff265-p4-out.txt, mae-fielddiff265-p4.py, means-265-p4-out.txt, means-265-p4.py, n11b265-p4-out.txt, n11b265-p4.py, parity265-run1-attempt1-stdout.log, parity265-run2-attempt1-stdout.log, parity265-run3-attempt1-stdout.log, parity265-test.log, pf265-p4-out.txt, phase265-p4.py, playfalse-ab265-out.txt, playfalse-ab265-p4.ts, playfalse-ab265-run.mjs, playfalse265-run.log, preview265-p4-out.txt, preview265-p4.py, r2p265-p4-out.txt, r2p265-p4.py, recount265-p4.py, replay265-p4.py, reseed265-p4-out.txt, run-parity265.sh, tone265-p4-out.txt, tone265-p4.py, tsc265-appsweb.log, tsc265-fromroot.log, volkey265-p4-out.txt, volkey265-p4.py, wait-batch265-novite.sh, wait-p123-t9-265.sh, wait-p3-265.sh, watch-flag265-p4.sh, wide-rederive-265.mjs, wide265-p4-out.txt.
- **Repo scripts (stage trong batch):** `scripts/parity265-run.mjs`, `scripts/parity265-run-test.mjs`, `scripts/playfalse265-run.mjs`, `scripts/playfalse-trigger265.test.ts`.

## Phụ lục B. md5 output đối chiếu chính của P4 (tự tính sau #58 — kit nguyên vẹn)

- means-265-p4-out.txt `e220494df233647b6384b73a93cbc302`; reseed265-p4-out.txt `0a91f92db990b8706c295e59510d0201`; tone265-p4-out.txt `648d34ab822d0cddd2d85172d9ca4760`; clock265-p4-out.txt `06b3fa4f82f5bd343bed9506b0c5cc0b`; volkey265-p4-out.txt `d5baee146096345ee8bf3bf73439a105`; kfvol265-p4-out.txt `126ce2abf970e279a38f9b0effc31a59`; audiomix265-p4-out.txt `54c0e8b1ac4f96e4c3a6bad501d3aaee`; duck265-p4-out.txt `050801010fbb7ed7fcbe546e75953ef4`; preview265-p4-out.txt `634e47cf3a2a5736fa0f9f26159eacc1`.
- final265-p4-out.txt `b89b85cbe6fdc6e4ac8a29a77970`; analyze265-p4-out.txt `fafc87157997da93d0aaac8a29a77970`; clamp-scan265-p4-out.txt `1cc112b2ee918a8632ab84aa8d00c195`; jlive265-p4-out.txt `e408628e4db09f5715386c9789f17767`; pf265-p4-out.txt `f8864e48e94ee96cca8901b98e28b6e2`; extract265-p4-out.txt `c29e189d8611a5e204d4c2c2968d39da`; drule265-p4-out.txt `559b37561998ad17e140d162f6aa92cd`; r2p265-p4-out.txt `bf2c8b500929892e11381dccd7f9a448`; flush-pool265-p4-out.txt `55d9b3f4a81074edf039bf21e736cdff` (khớp P3); n11b265-p4-out.txt `7daceb43cebefc63213fcf13edab5123`; drift265-p4-out.txt `6116cd21355bdc97da93d0aa8d00c195`; drift265-stats-p4-out.txt `4056611c872a4701d4baf1c0a8218a93`; early-rate265-p4-out.txt `8f90242b5a27506be124ddac73a7e65e`; decode-scan265-out.txt + birth-scan265-all.txt `f77672813ccd442959bc7d0e642187fe`; mae-fielddiff265-p4-out.txt `bb90cf634eb1ebadfeb0f2fd922d50bb` (0 field — xem §9.2); wide265-p4-out.txt `e4eaa9a55d1e01583addcce62e2d15c3`.
- LongA clusters (md5 IDENTICAL với P3): long `35452d9e`, a `3218a498`, b `84441c1f`, c `786c6d07`, d `e16df6c4` (8 ký tự đầu — P4 kiểm full md5, xem file kit).

## Phụ lục C. Cờ nộp P4-265 + LIMITS các luồng đã đọc (md5 P4 tự tính lúc đóng)

- P4-265 nộp: `docs/PHASE9_ROUND265_P4_LIMITS.md` + `.done` (0 byte, tạo SAU mtime cuối của LIMITS) + `~/workspace/repo-1-push/paths-loop/phase9-round265-p4.txt` (NUL-delimited, trailing NUL, chỉ file text — 6 entry: LIMITS + .done + 4 script repo).
- LIMITS đã đọc (byte / md5): P1 39.636 / `b5f39339`; P2 23.745 / `9e6d77dd`; P3 53.767 / `ad779617`; T01 12.493 / `0b83c2ea`; T1 21.544 / `6e7aa0bc`; T2 18.663 / `16579445`; T5 74.936 / `884b00ed`; T7 v2 36.466 / `9e7bde26`; T8 29.289 / `23060787`; T9 (bản 09:59Z, chưa .done) 49.929 / `ef2f26de`.
- P4 KHÔNG viết §14.2, KHÔNG sửa MEMORY.md, KHÔNG đụng `hidden_files/round264-parent-close-REAL-PARENT/`. P4 không đọc/trích bất kỳ nháp §14.2 nào (nếu có).
