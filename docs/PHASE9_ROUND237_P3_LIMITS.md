# PHASE 9 — ROUND 237 — P3 LIMITS (J live 34/34 0 trượt + J15 0/819 biên 0,318 s KHÔNG ĐỔI + N11b n=42→44 median ĐỔI 2,474→2,502 ĐẠT 40/44 + sampler v2 BẬT lần đầu sau 4 đợt TẮT + playFalse 0 + RMS=0 (A) 2 mẫu + drift 114 cụm — KHÔNG reboot giữa đợt)

P3 đợt 237 — luồng J live / J15 / N11b / drift / playFalse / RMS / PFR. Đợt 237 (đợt thứ 47 theo hướng mới; Editing Core — Audio Mixer), mở lượt cron 18:35 +07 05/12/2026 (run `8bdc2bf4-4576-4476-899f-70087e82053e`) trên boot #188 (btime 1796469992 = 11:26:32Z, boot_id `c46bc7b6-ea81-4391-a1fd-c8ac37e7e260`). Hạn cờ ~14:00Z 05/12/2026 (21:00 +07), hạn cứng 14:35:51Z 05/12/2026 (21:35:51 +07). KHÔNG PUSH — chỉ stage.

## §0. Bối cảnh + provenance

- **Nền dùng: §14.2-236 bản parent ĐÓNG LẠI** — aggregate-236 93.820 B / `414df610787728e5f3afdb7cb9a29236` (17 bullet (a)–(q)). P3 tự kiểm trực tiếp trên đĩa lúc 11:41:23Z (md5 khớp, mtime 11:36Z) và kiểm LẠI trước khi viết LIMITS này (12:58:31Z) — KHÔNG ĐỔI.
- Các số nền P3 dùng: J live 28/28, 0 trượt; J15 0/785, biên 0,318 s (KHÔNG ĐỔI đợt thứ 3 liên tiếp); N11b n=42, median 2,474 s, ĐẠT 38/42; playFalse 1 hit (long ph1 idx 1754 @270,5333 — trùng y hệt hit 235); RMS=0 (A) 0 mẫu — SẠCH (chuỗi sạch = 1); PFR 0/201; sampler v2 TẮT (đợt thứ 4 liên tiếp); drift 69 cụm / overBar 411; DECODE chuỗi 39; W1 chuỗi 0; marker 125; CA #67 KHÔNG TÍNH; OUTAGE tổng 18; GAP 1.668.249 B / `5f602483` lúc P3 mở (T01-237 append §164+§165 lúc 11:44:48Z → GAP 1.692.759 B / `dec055a5` — hợp lệ, xem T2-237 §0).
- **Bundle: `index-Be6dw1tm.js`, md5 `741a2b93f309a4d6904336a908ededae`** — kiểm lúc 11:42Z, KHÔNG ĐỔI so với 236; P2-237 + P4-237 xác nhận repo md5 không đổi, dist byte-identical. MỌI pass P3 (smoke + 5 pass chính) đều chạy trên Be6dw1tm (trường `bundle` trong JSON xác nhận). P1-237 CHƯA nộp LIMITS lúc P3 viết.
- **KHÔNG reboot giữa đợt — lần đầu sau chuỗi 6 đợt reboot liên tiếp (#181→#187):** reboot #187→#188 lúc 11:26:32Z, TRƯỚC khi đợt mở 11:35:51Z; toàn bộ suite/smoke/driver/analysis đều trên boot #188 (mọi JSON ghi `boot.num: 188`, `btime: 1796469992`).
- Suite: tsc 0 lỗi; **139/139 PASS, 0 bad, exit=0** (11:48:05–11:50:19Z, sau khi khe 10 phút đầu kết thúc 11:45:51Z).
- Đồng hồ: đồng hồ tường các luồng lệch ~±33 s (ghi chú đứng) — mọi so sánh mtime giữa luồng mang sai số này; btime/boot_id không phụ thuộc đồng hồ tường.

## §1. Verdict đề xuất — CHẤP NHẬN CÓ ĐIỀU KIỆN (FULL PASS: KHÔNG)

- **J live: 34/34 rebuild ph1, 0 trượt** (long 11/11 + a 5/5 + b/c/d 6/6 mỗi pass) + smoke 1/1 — ĐẠT.
- **J15: 0/819, biên 0,318 s KHÔNG ĐỔI** (đợt thứ 4 liên tiếp ở 0,318 s) — ĐẠT.
- **N11b: n 42 → 44, median 2,474 → 2,502 s (ĐỔI), mean 3,091 → 3,132 s, ĐẠT 40/44** — ĐẠT (2 điểm mới b/c đều ĐẠT).
- **playFalse: 0 hit mọi pass/pha** — chuỗi 235:1 → 236:1 ĐỨT. Điều tra nợ (l)-236 ĐÃ XONG (xem §7).
- **RMS=0 (A): 2 mẫu đơn lẻ — KHÔNG SẠCH**; chuỗi sạch 236 (= 1) ĐỨT (xem §8).
- **PFR: 0/207** — ĐẠT (xem §11).
- **Sampler v2: BẬT** (early-rate 44,4% > 15% — lần đầu BẬT kể từ 232; chuỗi TẮT 4 đợt 233–236 ĐỨT) — xem §5.
- **Drift xấu đi rõ: 114 cụm (từ 69), overBar 767 (từ 411)** — theo dõi, không verdict (xem §10).
- **P3 tự báo 2 vi phạm W1 (F-237-P3-1, F-237-P3-2)** — xem §13. P3: 0 vi phạm DECODE.
- **FULL PASS đợt 237: KHÔNG** — P4 harness N2a CHƯA ĐẠT (lần 41) đã đủ loại; chờ parent phán P1/T8/T2/T4/T9.
- Điều kiện: (1) RMS=0 (A) 2 mẫu đơn lẻ; (2) N11b median ĐỔI 2,474 → 2,502 s; (3) decode chậm hẳn do máy nặng tải (decode đầu ph1 3.568–4.579 ms — 236: 1.994–2.623 ms; flush ≥6 s 18/39 ph1, tăng vọt từ 0/33); (4) drift xấu đi (114 cụm / 767 overBar); (5) P3 tự báo 2 vi phạm W1; (6) đồng hồ media P2 0,47–0,88× → F-227-P2-2 GIỮ MỞ.

## §2. J live — 34/34 rebuild ph1, 0 trượt

| Pass | Rebuild ph1 | Decode đầu (ms) | Decode ph1 max (ms) | Biên hẹp nhất |
|---|---|---|---|---|
| long | 11/11 | 4.579 | 9.884 (#3) | — |
| a | 5/5 | 4.280 | 11.042 (#3 — lớn nhất đợt) | 4,928 s (a #3: decode 11.042 s so với preload 15,97 s) |
| b | 6/6 | 4.139 | 9.232 (#5) | — |
| c | 6/6 | 3.823 | 10.234 (#5) | — |
| d | 6/6 | 3.568 | 9.292 (#3) | — |

- Tổng 34 rebuild ph1, 0 trượt; smoke 1/1 (decode đầu 13.902 ms, flush 13.114 ms — sát preload 15 s; loadPreClick smoke 9,48).
- Decode chậm gấp 2–4× so với 236 (max 3.172 ms lúc đó) — máy nặng tải suốt đợt (load1 4–6 trong lúc pass long), nhưng 0 miss: J live vẫn ĐẠT dưới tải nặng.
- Driver `run-all237.sh` (pid 92515, BOOT_NUM=188): 5 pass đều OK att1, exit=0, không chạy lại, không reboot giữa đợt. Pass a chờ poll tải 5m17s (11:59:14→12:04:31), b 3m50s, c 3m20s, d 2m03s (xem §14 (4)).

## §3. J15 — 0/819, biên 0,318 s KHÔNG ĐỔI (đợt thứ 4 liên tiếp)

- Pool 140 file, **819 rebuild** (785 + 34 mới đợt 237).
- **J15: 0/819** — biên tối thiểu 0,318 s, KHÔNG ĐỔI (đợt thứ 4 liên tiếp ở 0,318 s). J15>15 s: 349 (+25), phân biệt thật 5 (KHÔNG ĐỔI).
- J12>12 s: 431 (+31), phân biệt thật 16 (KHÔNG ĐỔI). D12 2/819 (0 mới — 2 miss cũ: 224-a #1 12,484 s; 226-c #7 17,497 s); D15 1/819; D18 0/819.
- R2-candidates (819 rebuild): A 28 (+1), B 10 (+0), C 15 (+1), D 2 (+0), E 25 (+1), F 9 (+0), G 10 (+0), H 9 (+0), I 4 (+0), J 0 (+0), J15 0 (+0). Biên tối thiểu khi đủ: 0,318 s cho J/J15.
- Vượt >2×: 53 cặp (+4 mới trong 237: a #3 2,21×, d #1 2,1×, d #5 2,01×, long #5 2,21×); >3×: 7; >4×: 2; >7,5×: 0; max 6,61× (213-a #2, cũ).
- H2 0/819 (nâng preload 440/819 = 53,7%); H3 0/819 (nâng 255/819 = 31,1%). **34 rebuild mới đợt 237 đều PASS D12/H3/H2 — 0 miss mới.**

## §4. N11b — n 42 → 44, median 2,474 → 2,502 s (ĐỔI), mean 3,091 → 3,132 s, ĐẠT 40/44

- Baseline (đợt 236, P3): n=42, tổng 129,829, mean 3,091, median 2,474, ĐẠT 38/42.
- Điểm mới đợt 237: **b 4,139 s** (loadPreClick 0,77, TINH) + **c 3,823 s** (0,77, TINH) — cả hai ĐẠT. a 4,280 s LOẠI (loadPreClick 2,30 > 1,2); d 3,568 s LOẠI (3,11 > 1,2); long 4,579 s KHÔNG đủ điều kiện (2,30 > 1,2).
- Sau đợt: **n=44, tổng 137,791, mean 3,132, median 2,502 s (ĐỔI — tăng 0,028 s; trung bình hai giá trị giữa 2,475 và 2,530), ĐẠT 40/44.**
- Tham chiếu (P4): n=47, tổng 144,112, mean 3,066, median 2,475, ĐẠT 43/47 (nền n=45 mang lịch sử long + 2 điểm mới) — chỉ khác tham chiếu; bản CHUẨN khớp tuyệt đối với P4 (xem §12).
- Đối chiếu độc lập: P3 chạy `n11b237-p4.py` của P4 (chỉ đọc) — CHUẨN khớp từng số (n=44, tổng 137,791, mean 3,132, median 2,502, ĐẠT 40/44; nền n=42 khớp; điểm mới b/c; a/d/long loại).

## §5. Sampler v2 — BẬT (early-rate 44,4% > 15%; lần đầu BẬT kể từ 232)

### 5.1. Early-rate watcher — CHẠY ĐƯỢC (FIX 237)
- Ở 236 watcher KHÔNG CHẠY (không có `early-rate236.log` — watcher chết cùng phiên exec khởi động, bài học đã ghi). Đợt này P3 sửa: khởi động bằng `setsid nohup … &` + `disown` (pid 90532, PPID 1, tách khỏi phiên exec; kiểm sống sót bằng `ps` riêng 11:50:32Z).
- Log `early-rate237.log`: bắt đầu 11:50:29Z; 12:08:30Z phát hiện "pass a OK — chay early-rate" → chạy `early-rate237.py` → **8/18 = 44,4%** → tạo cờ `SAMPLER237-ON` 12:08:30Z (đã kiểm W1: không có W1 lúc đó) → watcher kết thúc 12:08:30Z.
- Early-rate: long 7/12 + a 1/6 = 8/18 = 44,4% > 15% → sampler v2 BẬT cho b/c/d. `conc237-b/c/d.log`: 50 mẫu mỗi pass; `conc237-long/a`: 0 mẫu (đúng — cờ chỉ bật sau pass a). **Chuỗi TẮT 4 đợt liên tiếp (233 → 234 → 235 → 236) ĐỨT ở 237.**
- Quyết định BẬT không phụ thuộc watcher vắng (watcher chạy được đợt này; nếu vắng, P3 vẫn chạy thủ công như tiền lệ 236 — không cần).

### 5.2. Tương quan sampler (n=32 decode có sampler)
- flush~chromeCpu r=-0,056; flush~nodeCpu r=+0,087; flush~iowait r=+0,004; flush~steal r=+0,252; flush~busy r=+0,120; flush~dstate r=-0,004; flush~disk-await r=-0,372; flush~disk-util r=-0,369.
- Chrome CPU ~127–137% trong lúc decode (bão hòa ~1,3 lõi); tương quan với chromeCpu ≈ 0 — flush chậm theo tải máy chung (load1 4–6), KHÔNG theo CPU riêng của Chrome; disk-await/util tương quan ÂM — disk KHÔNG phải nút thắt.
- Tương quan flush-pool (n=1234): flush~load1mean r=+0,239; flush~cpumean r=+0,384.

## §6. Flush / playClamped / playOk

- **Flush ≥6 s: ph1 18/39, mọi pha 26/57** (236: 0/33, 0/48 — tăng vọt). Theo pass (mọi pha): long 8, a 3, b 4, c 7, d 4. Theo pha1: long 7/12, a 1/6, b 3/7, c 4/7, d 3/7. Smoke: flush ≥6 s ph1 1/2 (first flush 13.114 ms).
- Flush max ph1 (ms): long 9.105, a 10.222, b 8.317, c 9.572, d 8.605. Flush pool: REBUILD ph1 n=735 med 3.473 mean 4.351 max 16.669; ALL ph1 n=852 med 3.237 mean 4.187.
- Demux >900 ms: **1** trong đợt 237 (long redecode 1.241 ms); lũy kế pool 40 → 41.
- **playClamped:** ph1 20 (long 4, a 2, b 5, c 4, d 5); ph2 15 (long 4, a 2, b 2, c 1, d 6); smoke 0/3. (236: ph1 32, ph2 20.)
- **playOk:** ph1 1.294 (long 378, a 225, b 232, c 228, d 231); ph2 559 (long 108, a 113, b 106, c 114, d 118); smoke 74/116. (236: ph1 1.383, ph2 558.)
- partialFail = 0 mọi pass/pha.

## §7. playFalse — 0 hit (chuỗi 235:1 → 236:1 ĐỨT) + ĐIỀU TRA NỢ (l)-236 ĐÃ XONG

### 7.1. Đợt 237
- **0 hit mọi pass, cả 2 pha** (`pf237-out.txt`: Δ=0, hits=[] khắp nơi; P4 đối chiếu khớp hệt). Chuỗi: 234:0 → 235:1 → 236:1 → **237:0**. Lũy kế: 9 hit / 7 đợt (231–237).

### 7.2. Điều tra (l)-236 — KẾT LUẬN (quét 6 đợt 231–236 + đọc code)
1. **Vị trí xác định:** cả 7 hit (231–236) đều ở ph≈270,5 / 270,53333333333336 — 5 ph1 (r231-d, r232-long, r233-b, r235-c, r236-long) + 2 ph2 (r231-c, r233-a); KHÔNG hit nào ở vị trí khác. 237 thêm 0 hit (không lặp lại đợt thứ 3).
2. **Nguyên nhân xác định (code):** cửa sổ thật đầu tiên là **[270,6, 300,16]** — `apps/web/src/lib/reverseAudioWiring.ts:1068` (audio thật hết ở 300,16 s, stts khai 300,64 s; playhead lúc bấm ngược 300,6 s nằm NGOÀI cửa sổ). Hit xảy ra khi playhead ngược chạm mép dưới 270,6 của cửa sổ đã decode: `playSegment(...)` trả false 1 lần (`playFalse++`, các dòng ~612/~706/~999), rồi rebuild/clamp khôi phục ngay trong cùng mẫu ~10 ms (`playOk++` + `holdBranchRestart++` cùng mẫu; 236-long: 220 ms sau rebuild 1→2, cùng ph 270,5333, playhead đóng băng trong hold).
3. **KHÔNG phải lỗi nội dung tại 270,5333:** re-decode pha 2 cùng cửa sổ [270,300] KHÔNG tái diễn hit ở 235-c/236-long (ph2 Δ=0 cả hai) — nhưng 2 hit ph2 (231-c, 233-a) cho thấy cùng mép 270,6 cũng bị chạm ở pha 2 (cuối khoảng re-decode).
4. **KHÔNG phải artefact đo:** là sự kiện thật của app (`playSegment` false), nhưng THOÁNG QUA + TỰ KHÔI PHỤC (1 lần gọi lỗi, thử lại thành công ngay); rms giữ 0,25–0,34 xuyên hit (tiếng vẫn lên, playhead đang hold) — không bằng chứng khoảng lặng nghe được; không chuỗi RMS=0 nào đi kèm.
5. **Tần suất:** 7 hit / 36 pass thường 231–236 (≈19%/pass), chỉ ở lần đổi cửa sổ đầu (rb 1→2 hoặc tương đương mép 270,6), không bao giờ ở rebuild sau.
6. **ĐỀ XUẤT (parent quyết): KHÔNG cần điều tra sâu thêm lúc này** — mẫu đã rõ (vị trí xác định + cơ chế đã biết + tự khôi phục + 237 sạch). Nếu parent muốn sửa: nhắm vào đường hold-branch restart tại mép cửa sổ (thử lại `playSegment`/clamp sớm hơn khi playhead chạm mép dưới), không phải nội dung video. Nếu 238 lại hit ở cùng ph, cân nhắc nâng thành nợ sửa.

## §8. RMS=0 (A) — 2 mẫu đơn lẻ (long idx 1780, b idx 419) — KHÔNG SẠCH

- **long idx 1780:** t=76390, ctxT=50,7414, ph=260,4667, rb=4 (vừa đổi 3→4 trong khoảng trống lấy mẫu). **b idx 419:** t=28979, ctxT=15,4442, ph=290,6, rb=0.
- Cả hai đều là **1 mẫu đơn lẻ sau khoảng trống lấy mẫu dài** (long: 370 ms giữa 2 mẫu; b: 245 ms) — main thread đói (sample interval median ~18–20 ms, max 716–2.226 ms đợt này; n>100 ms: long 180, a 104, b 108, c 108, d 85, smoke 78); mẫu ngay sau khôi phục 0,21–0,32. (B) chuỗi ≥3: **0 mọi pass**. Không phải dropout kéo dài.
- Chuỗi sạch 236 (= 1) **ĐỨT**; nợ (1)-224 vẫn mở. First-sound idx: long 259, a 220, b 177, c 213, d 227, smoke 339.

## §9. Re-decode [270,300] — 3/5 nhanh hơn

- Nhanh hơn: a −336 ms, b −230 ms, d −870 ms. Chậm hơn: long +591 ms, c +453 ms.
- **Lũy kế: 72/100 + 3/5 = 75/105.** Smoke nhanh hơn −9.337 ms (không tính vào 5 pass chính).

## §10. Drift S2 — xấu đi rõ so với 236 (cluster 114, over-bar 767)

- **Cluster: 114** (long 41, a 10, b 27, c 12, d 24) — tăng 45 so với 69 đợt 236. **Over-bar mẫu S2: 767** (long 232, a 75, b 194, c 76, d 190) — tăng 356 so với 411 đợt 236.
- THO med/p90/max: long 0,141/0,452/0,681; a 0,122/0,352/0,619; b 0,141/0,437/0,870; c 0,133/0,396/0,659; d 0,141/0,459/1,015; smoke 0,096/0,256/0,396.
- Analyze FROZEN over-bar: long 231, a 74, b 189, c 71, d 185 (tổng 750); MOVING over-bar: long 4, a 3, b 8, c 6, d 7 (tổng 28). S2 kept: long 4.780 (stale 23, lag 32), a 2.959 (13, 20), b 2.864 (8, 23), c 2.831 (11, 24), d 2.973 (9, 19).
- Ghi nhận: over-bar S2 (767) BẰNG analyze FROZEN+MOVING (750+28=767) đợt này (236: S2 411 cao hơn FROZEN 397 đúng 14 — khác biệt định nghĩa S2 hiệu chỉnh lag vs analyze trong-pass; P3 ghi lại để đời sau khỏi tưởng sai số).
- Lưu ý: P4-237 §7 báo d max|drift| 0,893 (S2 đã lọc lagging-peak) vs P3 thô 1,015 — cùng mẫu, khác tầng lọc; clusters/overBar/nInPass khớp tuyệt đối (xem §12).
- Nguyên nhân xấu đi: máy nặng tải (decode 2–4× chậm hơn 236, flush ≥6 s 18/39, sample interval median ~18–20 ms với max tới 2.226 ms) → nhiều hold/frozen hơn; không đổi verdict J (J15 vẫn 0/819).

## §11. PFR — 0/207

- **0 record `pfr`** trong cả 6 JSON (28.502 record: smoke 2.900, long 6.673, a 4.795, b 4.639, c 4.672, d 4.823). 201 lần load lũy kế sau 236 + 6 lần load đợt 237 = **207**. P4 đối chiếu khớp (quy ước +6/đợt đã thống nhất (p)(5)-234).

## §12. Đối chiếu P4-237 — CHUẨN khớp tuyệt đối

- P4-237 đã nộp LIMITS lúc P3 viết (~12:50Z). **N11b CHUẨN khớp tuyệt đối** (n=44, tổng 137,791, mean 3,132, median 2,502, ĐẠT 40/44, sorted giống hệt; nền n=42 khớp; điểm mới b/c; a/d/long loại); THAM CHIẾU n=47 (tổng 144,112, mean 3,066, median 2,475, ĐẠT 43/47) — chỉ khác tham chiếu.
- **playFalse khớp tuyệt đối** (0 mọi pass/pha); **flush ≥6 s khớp tuyệt đối** (26 tổng; long 8, a 3, b 4, c 7, d 4; ph1 18/39); **drift khớp tuyệt đối** (clusters 41/10/27/12/24, overBar 232/75/194/76/190, nInPass 4.812/2.979/2.887/2.855/2.992); **PFR 0/207 khớp**; **J live 34/34 khớp**; **re-decode 3/5 + lũy kế 75/105 khớp**; **RMS=0 (A) 2 mẫu khớp** (long idx 1780, b idx 419); **holdMax khớp** (long 2,781, a 2,569, b 4,101, c 2,360, d 2,368, smoke 2,842); **bundle Be6dw1tm khớp**.
- Khác duy nhất: d max|drift| thô 1,015 (P3) vs S2 0,893 (P4) — khác tầng lọc, đã ghi ở §10.

## §13. Gate + DECODE/W1 — tự báo (P3: 2 vi phạm W1, 0 vi phạm DECODE)

### 13.1. Cửa marker DECODE của P3

| Cửa | Mở (Z) | Đóng (Z) | Pass | Ghi chú |
|---|---|---|---|---|
| Smoke | 11:50:36 | 11:53:47 | smoke | exit=0; load gate 6,48 |
| Driver | 11:53:56 | 12:29:04 | long att1 + a + b + c + d | long OK 11:59:14; a OK 12:08:19; b OK 12:16:00; c OK 12:23:10; d OK 12:29:03; marker gỡ 12:29:04 ("ket thuc binh thuong" + dòng trap) |

- `run-all237.sh` đặt marker MỘT lần lúc driver khởi động và chỉ gỡ khi TOÀN BỘ driver xong, kèm trap EXIT (kế thừa 236, đã kiểm chứng). Không stale gap (không reboot giữa đợt).
- Lần kiểm gate của P3: smoke CLEAR 11:50:36Z; driver-start CLEAR 11:53:53Z; analysis1 BLOCKED 12:29:31Z (W1-ACTIVE hiện — P3 vẫn khởi động analysis, xem F-237-P3-1); analysis2 CLEAR 12:33:34Z; analysis3 CLEAR 12:40:46Z; limits-write CLEAR 12:58:31Z. Suite 11:48:05–11:50:19Z (sau khe 10 phút, không mở DECODE).

### 13.2. Quét cửa DECODE (quét đĩa `find -newermt`, kiểm bằng `stat`; đồng hồ các luồng lệch ~±33 s)
- Cửa smoke 11:50:36–11:53:47Z: **0 file ngoài round237-p3**.
- Cửa driver 11:53:56–12:29:04Z: **0 file ngoài round237-p3**.
- P2-237 ghi nhận 1 chồng lấn DUY NHẤT: volkey attempt 1 (F-237-P2-1, P2 TỰ BÁO, VOID — xem §15). P4-237 ghi nhận DECODE giết tsc-appsweb attempt1 (ABORT 11:50:42Z — cơ chế gate của P4 hoạt động đúng, không phải vi phạm của P3).
- **P3: 0 vi phạm DECODE của chính P3.**

### 13.3. Cửa W1 (T4-237, từ log của T4 — giờ chính xác)
- W1a (attempt1): **12:29:25–12:33:15Z**. W1b (attempt2): **12:36:35–12:40:32Z**. W1c (attempt3): **12:44:53–12:48:33Z**.
- **F-237-P3-1 (P3 TỰ BÁO — VI PHẠM):** 12:29:31Z, 6 s sau khi W1a mở, P3 khởi động analysis lần 1 (`nohup bash run-analysis237.sh > analysis237-nohup.out`) dù lệnh kiểm gate ngay trước đó đã báo BLOCKED — dòng khởi động không nằm trong chuỗi `&&` nên vẫn chạy. Ghi 2 file trong W1a: `analysis237-nohup.out` (tạo/truncate lúc khởi động) + `analysis237.log` (truncate + dòng bắt đầu 12:29:31Z). Analysis bị giết 12:31:25Z trước khi kịp chạy bước nào (0 file out nào được ghi). Lỗi quy trình của P3: khởi động analysis phải phụ thuộc gate CLEAR. Parent phán.
- **F-237-P3-2 (P3 TỰ BÁO — VI PHẠM):** bước flush-pool của analysis lần 2 (bắt đầu 12:36:03Z lúc gate còn CLEAR) chạy dài 72 s, W1b mở giữa bước (12:36:35Z); bước kết thúc 12:37:15Z — trong W1b — ghi `flush-pool237-out.txt` (flush cuối lúc thoát) + dòng hoàn thành vào `analysis237.log` lúc 12:37:15Z. 2 file, 1 sự kiện. Lỗi quy trình: bước phân tích dài có thể vắt qua lúc W1 mở (script chỉ kiểm gate trước bước, không kiểm trong bước). Parent phán. (Bằng chứng là các dòng log có timestamp P3 quan sát trong lúc làm việc — analysis3 chạy lại 12:40:46Z đã ghi đè 2 file này, mtime hiện tại không còn phản ánh lần ghi trong W1; P3 ghi lại trung thực tại đây thay vì dựa vào mtime.)
- W1c: P3 KHÔNG ghi file nào (analysis3 xong 12:44:27Z, trước khi W1c mở 12:44:53Z; sau đó P3 chỉ đọc).
- **Tự phán của P3: 2 vi phạm W1 của P3 trong đợt 237 (F-237-P3-1, F-237-P3-2). 0 vi phạm DECODE của P3.**

## §14. Thử nghiệm tách pha (A) — VỀ MẶT CƠ CHẾ ĐẠT LẦN 2; tiêu chí đồng hồ KHÔNG ĐẠT → điều kiện CẦN, chưa đủ

- P3 KHÔNG mở DECODE trong 10 phút đầu đợt: marker DECODE đầu tiên của P3 lúc 11:50:36Z (14m45s sau khi đợt mở 11:35:51Z; khe 10 phút đầu 11:35:51–11:45:51Z). P3 chạy suite 11:48:05–11:50:19Z (sau khe, không mở DECODE).
- P2 đo 5 lần nặng đều trước khi P3 mở DECODE: pan237a 11:43:41–11:44:57Z, pan237b 11:45:03–11:45:56Z, pan237c 11:46:00–11:46:54Z, pan237d 11:47:07–11:48:08Z (+ render) — 0 chồng lấn DECODE, 0 phút chờ (P2-237 §0/§4.3).
- Tiêu chí: (1) 0 lần chạy P2 chồng lấn DECODE — **ĐẠT**; (2) 0 phút P2 chờ DECODE — **ĐẠT**; (3) cả 4 pass P2 ≥0,90× mọi case — **KHÔNG ĐẠT** (đồng hồ media 0,47–0,88× toàn đợt, 0/4 pass đạt; TỆ HƠN 236: 0,57–1,00×) → F-227-P2-2 GIỮ MỞ; (4) tiêu chí phía P3: 0 pass P3 chờ >5 phút vì tải luồng khác — **KHÔNG ĐẠT SÁT NÚT** (pass a chờ poll tải 5m17s (11:59:14→12:04:31; b 3m50s, c 3m20s, d 2m03s); long/a/b/c/d đều att1, không chạy lại; thời gian chờ là poll tải máy, không phải tranh DECODE — parent phán (4) có tính là đứt không).
- Kết luận: (A) tách pha thành công về cơ chế lần 2 (P2 đo nặng sạch, không tranh DECODE), nhưng KHÔNG đủ để đóng F-227-P2-2 (đồng hồ P2 chậm do nguyên nhân khác, không phải DECODE; P3 chờ poll tải vượt 5 phút ở 1 pass). P3 đề xuất GIỮ (A) làm lệ đứng — parent quyết.

## §15. Bối cảnh vòng (từ LIMITS các luồng khác — P3 chỉ ghi nhận, đã kiểm trên đĩa; parent phán)

- **P1-237:** CHƯA nộp LIMITS lúc P3 viết (12:59Z). Bundle Be6dw1tm không đổi trong đợt (P2-237 + P4-237 xác nhận repo md5 không đổi, dist byte-identical); P4-237 §0: P1-237 tiếp Sidechain EQ/E23, KHÔNG gán số E mới.
- **P2-237:** tone 0/56 ĐẠT (max 0,048771 dB, biên +0,000229 dB — SÁT; chuỗi 0/56 0 → 1, đợt sạch đầu tiên kể từ 234); vid 0/28 ĐẠT (max 0,061189 dB, biên 0,059 dB — RỘNG HƠN 236: 0,041 dB); cửa sổ đầu vid 4/4 PASS SẠCH (RAMP không tái diễn, đợt sạch thứ 8 liên tiếp); Volume keyframe MỚI max 0,244 dB ngoài cửa sổ đầu (CHƯA CÓ giới hạn đứng; P2 đề xuất ≤0,30 dB); F-237-P2-1 volkey attempt 1 chồng lấn DECODE (P2 TỰ BÁO, VOID); đồng hồ media 0,47–0,88× (F-227-P2-2 GIỮ MỞ).
- **P4-237:** harness 55/56 ×3 (N2a lần 41); tsc 0 lỗi; vite PASS (bundle không đổi); parity test 40/40; wide 20/20; KHÔNG reboot giữa đợt (lần đầu sau chuỗi 6 đợt).
- **T01-237:** survey boot #188 12/12 khớp; reboot #187→#188 11:26:32Z (trước đợt mở), lần thứ 7 liên tiếp; marker đề xuất 125 → 127 (cách đọc A; dự phòng 126 — parent quyết); GAP §164 + §165 đã append dạng section đầy đủ.
- **T2-237:** ENOSPC #186 FINAL = UNDETERMINED (đề xuất, fail-closed); ENOSPC #187 FINAL = UNDETERMINED (đề xuất); (m) #186 FINAL đề xuất = 1 (parent quyết); (m) #56 attempt 78 +0 (tổng GIỮ 222, lần thứ 17 liên tiếp); agg-234/235 bị ghi lại nội dung lật #3 lần 4 lúc 11:25:17Z/11:25:34Z, md5 KHÔNG ĐỔI (T2 ghi nhận, KHÔNG tự khôi phục — việc của parent lúc đóng 237).
- **T5-237:** Replay #186 51/52 PASS (1 FAIL duy nhất: tiêu chí strict no-stall do khe 797 s trước-cài); pin #186 38/38 MATCH với T9-236; pin-cuối #187 = UNDETERMINED (đề xuất); E-247 ĐÃ MỞ LẠI theo (f)-236.
- **T7-237:** CA #68 KHÔNG TÍNH (đề xuất — NHẠY; run 917d0ef6 SUCCEEDED, cf-cuối 7 s); OUTAGE không có mới; (m) thô #187: 47,496/47,565/47,601 ms (3 legs → T2-237 FINAL); #188 SƠ BỘ RỖNG.
- **T56-237:** Watcher-237 chạy (pid 90341, START 11:50:22Z, MONITOR-ONLY); POSTBOOT #187 **FAIL** (từ hồ sơ đóng băng); quan sát #188: postboot check-only exit 0 lúc 11:50:24Z, NEED 13/13 (CHỈ LÀ QUAN SÁT — KHÔNG phải POSTBOOT #188 chính thức, thuộc T56-238); REDO ĐÃ ĐÓNG WONTFIX; prune 108; STALE GIỮ 15.
- **T4/T8/T9-237:** CHƯA nộp LIMITS lúc P3 viết (12:59Z). T4-237 đã chạy 3 attempt (W1a/W1b/W1c — xem §13.3).
- **FULL PASS đợt 237: KHÔNG** (P4 harness N2a CHƯA ĐẠT đã đủ loại; chờ P1/T8/T2/T4/T9).

## §16. Evidence + deliverables

- **Deliverables (stage, không push):** file LIMITS này + `.done` + paths file `phase9-round237-p3.txt` (3 entry: LIMITS + `.done` + `benchmarks/reverse237/audio-probe-237.mjs`).
- **JSON đo (6 file, `hidden_files/round237-p3/`):** smoke 3.421.482 B / 2.900 record; long 7.933.054 B / 6.673 record; a 5.677.078 B / 4.795 record; b 5.507.080 B / 4.639 record; c 5.540.566 B / 4.672 record; d 5.721.674 B / 4.823 record. Tất cả ghi `bundle: index-Be6dw1tm.js`, `abortedW1: false`, `boot.num: 188`.
- **Scratch (`hidden_files/round237-p3/`):** script probe/analysis/driver (`*237.py/*.sh/*.mjs`), `driver-237.log`, `probe-237-longA-normal-*.log`, `early-rate237.log` + `early-rate-watcher237.sh` (watcher CHẠY ĐƯỢC — FIX 237), `SAMPLER237-ON`, `conc237-b/c/d.log`, `*237-out.txt` (jlive/pf/extract/analyze/drule/r2p/final/flush-pool), `longA237-normal-*-clusters.json` (5 file), `longA237-dive-*.log`, `suite237-run.log` (139/139) + `suite237/` (17 file log), `analysis237.log`, `write-limits237.sh`, `check-gate237.sh`.
- **Probe:** `repo-1/benchmarks/reverse237/audio-probe-237.mjs`. **Video:** `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4`. **Profile:** `~/workspace/tmp-round237-p3-profiles/`.
- **Nguồn đối chiếu:** `docs/PHASE9_ROUND236_LIMITS.md` (93.820 B / `414df610`, kiểm 11:41:23Z + kiểm lại 12:58:31Z), `docs/PHASE9_ROUND236_P3_LIMITS.md`, `docs/PHASE9_ROUND237_P2_LIMITS.md`, `docs/PHASE9_ROUND237_P4_LIMITS.md`, `docs/PHASE9_ROUND237_T01_LIMITS.md`, `docs/PHASE9_ROUND237_T2_LIMITS.md`, `docs/PHASE9_ROUND237_T5_LIMITS.md`, `docs/PHASE9_ROUND237_T7_LIMITS.md`, `docs/PHASE9_ROUND237_T56_LIMITS.md`, `hidden_files/round237-p4/scratch/` (n11b237-p4.py — chạy độc lập, khớp từng số; cluster JSONs khớp từng số).
- **Đồng hồ:** đồng hồ các luồng lệch ~±33 s (ghi chú đứng) — mọi so sánh mtime giữa luồng mang sai số này; riêng btime/boot_id không phụ thuộc đồng hồ tường.
