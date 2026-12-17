# PHASE9_ROUND287_P3_LIMITS.md

**Lane P3 — N11b / (A) / drift / sampler v2 / DECODE. Đợt 287.**
Đợt mở 20:35:51Z 12/12/2026 (03:35:51 +07 13/12); FREEZE 22:35Z; hạn cứng 23:35Z.
Boot mở đợt khả năng **#283** (uptime -s 20:35:07Z, boot_id `63cc1f8f-d52a-4889-b51f-37b4a5075ba1`, btime 1797107707; khả năng reboot #102, #282→#283, 44 s trước khi đợt mở). **KHÔNG reboot trong cửa DECODE** — boot #283 khả năng giữ nguyên qua GO 21:16:31Z. **Reboot khả năng tiếp theo #103 (#283→#284 khả năng) lúc 21:29:25Z** (boot_id `2e3fa8ba-2b54-4baa-b8fe-942d0ffdd938`, btime 1797110965) — trong lúc phân tích (bước flush-pool 21:26:33–21:29:50Z vắt qua reboot; output đầy đủ, exit=0 attempt 1, dive chạy sau reboot), SAU GO nên không đụng cửa DECODE; parent/T01 phán số thứ tự.
Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round287-p3/`.
Neo: aggregate đợt 286 `docs/PHASE9_ROUND286_LIMITS.md` §9+§14.2 (k)/(n)/(q); P3-286 LIMITS. DECODE neo **303**, (A) chuỗi **0**, drift S2 286 = 60/596/463.
Tất cả giờ UTC trừ khi ghi +07. F tự báo dạng `F-287-P3-n`.
**Kỷ luật cửa:** mọi lệnh ghi qua gate-check `{ [ ! -e /tmp/W1-ACTIVE ] && [ ! -e /tmp/DECODE-MEASURING ]; } || exit 1` + check-gate287.sh (6 marker) cùng lệnh; analysis output giữ trong biến, chỉ ghi khi gate sạch sau bước.

## §0. Nền

- **Kit:** copy 26 script `round286-p3` → `round287-p3`, sed 286→287 rồi sửa tay 4 bẫy: (1) `flush-pool287.py` tuple thêm lại 286 (…285, 286, 287); (2) `r2p287.py` thêm lại glob `round286-p3`; (3) `final287.py` N11b base n=116 qua đợt 286 (+3 điểm b 2,567, c 3,613, d 2,815; median 2,449, mean 2,888, ĐẠT 107/116 — kiểm lại bằng script khớp từng số); (4) **sed mù đổi số liệu `3.286` → `3.287` trong base N11b — đã khôi phục `3.286`** (quét token chứa 286 toàn kit: chỉ 1 số liệu bị đổi, `width:1285` nguyên vẹn).
- **Repo file trước S1** (gate CLEAR): `benchmarks/reverse287/audio-probe-287.mjs`, `apps/web/src/lib/reverseAudio287P3.test.ts` (chỉ đổi ref đợt). `node --check` + py_compile + bash -n OK.
- **Build:** att1 20:37:16–20:38:51Z **exit=0**, bundle **MỚI `index-CsOB1g06.js`**, md5 `fc256ef8651699688ef9de1cf6105008`, 1.863.532 B (khác bundle CipW6z0L của 286 do thay đổi lane khác trong đợt). Cả 6 JSON probe ghi bundle này trước/sau.
- **Suite:** **148/148 PASS, 0 bad** (`reverseAudio287P3` 9/9). **AB-NOFIX: PASS** (outsideBy=67, signature hit-241).
- **Smoke att1 exit=0:** marker 20:41:13Z, JSON done 20:43:31Z, exit 20:44:30Z. First decode **4.600 ms** (flush 3.981, demux 314) dưới loadPreClick 3,28/3,38/1,73; records 2.013, `boot.num=283` đúng.
  **S1 = [20:41:13Z, 20:43:31Z] = [1797108073, 1797108211] — THEO MARKER.**
- **Driver:** bắt đầu 20:44:34Z trên #283 khả năng (`setsid nohup`, BOOT_NUM=283): long OK att1 20:50:02, a OK att1 20:57:52, b OK att1 21:05:10, c OK att1 21:11:26, d OK att1 21:16:31, **GO 21:16:31Z**, **5/5 OK att1**, không reboot trong cửa, không supersede/ghi đè.
  **G1 = [20:43:31Z, 20:44:34Z] = [1797108211, 1797108274] (63 s).**
  **D1 = [20:44:34Z, 21:16:31Z] = [1797108274, 1797110191] (31m57s, GO 21:16:31Z).**
- **Sampler v2 — MỘT watcher duy nhất thuộc T9:** early-rate long 10/13 + a 5/7 = **15/20 = 75,0% → SAMPLER287-ON 20:57:57Z** (log T9 `round287-t9/early-rate287.log`); sampler bao b/c/d (conc n=49/48/49). P3 không chạy watcher riêng.
- **Phân tích:** 21:19:55–21:29:53Z, mọi bước exit=0 attempt 1, **W1 chưa mở trong suốt phân tích**; output chỉ ghi khi gate sạch sau bước. Reboot khả năng #103 21:29:25Z vắt qua bước flush-pool (xem đầu file) — output flush-pool đầy đủ (pool 370 file), dive 5/5 exit=0 sau reboot.
- **DECODE scan:** 21:30:40–21:31:30Z, 309.721 file; stderr có dòng stat file scratch P1 biến mất giữa scan (`round287-p1/headed-parity-main/shaky720__none.rgb` + 1 file nữa bị cắt); epoch tính từ ISO bằng `datetime`.

## §1. Bảng verdict (đề xuất cho T10/parent)

| Hạng mục | Đợt 286 | Đợt 287 | Chuỗi |
|---|---|---|---|
| (A) | KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 12, a 7, b 4, c 11, d 7, smoke 3) | **KHÔNG ĐẠT — RMS=0 mọi pass + smoke (long 13, a 6, b 4, c 4, d 5, smoke 2)** | 0 → **0 GIỮ** |
| Sampler v2 | CHẠY (early-rate 65,0%; 1 watcher T9; bao b/c/d) | **CHẠY** (early-rate 75,0%; 1 watcher T9; bao b/c/d) | ON 20 → **21** |
| Drift S2 (clusters/raw/kept) | 60/596/463 | **61/425/365 — raw/kept tốt hơn, clusters +1** | cải thiện 1 → **0 đề xuất gãy** |
| N11b | n 116 (median 2,449, mean 2,888, ĐẠT 107/116) | **n 118** (+2: b 2,226, c 2,733; median 2,449, mean 2,882, ĐẠT 109/118) | — |
| J live ph1 | 38/38 | **35/35, 0 trượt** | — |
| J15 | 1/2.312, biên 0,318 s lần 50 | **1/2.347, biên 0,318 s KHÔNG ĐỔI lần 51** | — |
| Clamp (i) | 0, chuỗi 19 → 20 | **(i)=0 đề xuất** (33 bước: 31 MEP-TREN-300.x(iii) + 2 KHAC long ph1/ph2, replay 26) — parent phán KHAC | 20 → **21 đề xuất** |
| Re-decode [270,300] | 255/335 | **259/340** (4/5 nhanh hơn, d +2 ms) | — |
| PFR | 0 | **0** (6/6 file; 19.949 records) | — |
| Demux >900 ms (pool) | 90 | **90 GIỮ** (0 mới) | — |
| Flush ≥6 s ph1 / mọi pha | 29/43 / 39/60 | **24/40 / 35/59** | — |
| DECODE | GIỮ 303 (0 F; caveat P1 + daemon T9) | **đề xuất GIỮ 303 (0 F; chỉ caveat daemon T9 ở D1)** — parent quyết | — |
| Repo-1 đổi trong cửa DECODE | 0 file | **0 file** | — |
| W1 (góc P3) | 0 ghi trong W1 | **0 ghi trong W1 tới lúc nộp** (W1 chưa mở khi phân tích + scan xong 21:31:30Z; tự kiểm mtime §14) | parent/T4 phán |

## §10.1 (A) — KHÔNG ĐẠT lần thứ bảy liên tiếp, chuỗi GIỮ 0; RMS=0 mọi pass

- **RMS=0 sau tiếng đầu: long 13, a 6, b 4, c 4, d 5, smoke 2** (extract + final + analyze khớp; tổng driver 32 mẫu vs 41 ở 286). First-sound idx: long 173, a 166, b 139, c 177, d 108, smoke 215. (B) chuỗi ≥3: **0 mọi pass** (cặp 2 mẫu: long 691–692, 1790–1791, 2370–2371). `playFalse` Δ=0 mọi pass cả 2 pha; `holdBranchRestart`/`partialFail` Δ=0 mọi pass, cả 2 pha (pf287/extract287).
- Khoảng mẫu median 18,3–24,7 ms ở long/a/b/c/d, smoke 17,0; max 1.309–2.882 ms (smoke 3.201); n>100 ms 460–756/pass; flush ≥6 s ph1 24/40 (early-rate 75,0%); loadPreClick long 0,51, a 1,41, b 0,31, c 0,36, d 2,05, smoke 3,28. **Bundle đã đổi** (CsOB1g06, md5 `fc256ef8…`, build att1) so với CipW6z0L của 286; drift raw/kept tốt hơn nhưng clusters +1 (§10.5), (A) nhẹ hơn tổng số (32 vs 41) nhưng vẫn có ở mọi pass + smoke, suite/AB xanh. P3 ghi nhận số đo, parent phán verdict/cơ chế — không tự kết luận hồi quy code hay nền tải.

## §10.2 Sampler v2 — CHẠY, chuỗi ON 20 → 21

Early-rate 15/20 = 75,0% (long 10/13, a 5/7), cờ 20:57:57Z bởi watcher T9 duy nhất; conc b/c/d n=49/48/49, decode có sampler n=32 (script). Tương quan flush~chromeCpu **r=+0,482 (n=32)** (286: +0,583 n=33); flush~busy +0,106, flush~iowait +0,002, flush~steal +0,057, flush~disk-await −0,191 (n=32).

## §10.3 N11b — n 116 → 118

a KHÔNG (loadPreClick 1,41; 2,393 ms), b **TÍNH** (0,31; 2,226), c **TÍNH** (0,36; 2,733), d KHÔNG (2,05; 2,018); long eligible nhưng không tính vào n chính (0,51; 4,688 — tham chiếu n=119 median 2,467, ĐẠT 110/119). **n=118, median 2,449, mean 2,882, ĐẠT 109/118.**

## §10.4 J live / J15

J live ph1 **35/35, 0 trượt**; biên hẹp nhất long 4,727 s. Max decode ph1: long 15,820, a 11,283, b 9,001, c 9,004, d 12,982 (s). **J15: 1/2.347 — cùng trượt 270-long #9, biên 0,318 s không đổi lần 51.** J15>15 s: 1.200 (từ 1.173), true-distinct 14 (từ 13); J12>12 s: 1.383, phân-biệt-thật 148. Vọt >2×: 259 cặp (7 mới). D12 5/2.347, D15 3/2.347, D18 1/2.347 GIỮ; K8 78/2.347 (+3: a/b/d).

## §10.5 Drift S2 — 61/425/365 (286: 60/596/463) — KHÔNG tốt hơn cả 3

Raw ph1 (FROZEN+MOVING): long 89 (82+7), a 52 (51+1), b 37 (34+3), c 96 (89+7), d 151 (141+10). Kept (overBar S2): long 70, a 36, b 33, c 81, d 145. Clusters: long 14, a 8, b 8, c 15, d 16. Raw−kept = 60 mẫu bị lọc lag/stale khỏi over-bar (286: 133). Drift med/p90/max FROZEN: long 0,267/0,430/0,640, a 0,267/0,448/0,607, b 0,256/0,463/0,640, c 0,290/0,496/0,588, d 0,301/0,563/0,961. Clusters +1 (xấu hơn), raw −171, kept −98 — không đạt điều kiện "tốt hơn cả 3", đề xuất chuỗi cải thiện gãy 1 → 0, parent phán.

## §10.6 Flush / §10.7 Clamp / §10.8 Re-decode, PFR, Demux

Flush ≥6 s: ph1 **24/40**, mọi pha **35/59**. Pool: 370 file (+5); cold n=352 med 2.210 mean 2.953; rebuild n=2.263 med 4.864 mean 5.144; re-decode n=347 med 1.793; ph1 n=2.615 med 3.995. Pearson flush~load1 +0,181, flush~cpu +0,198 (n=3.826). Demux >900: **0 mới, pool GIỮ 90**. Clamp **(i)=0 đề xuất** (33 bước: 31 MEP-TREN-300.x(iii) + 2 KHAC — long ph1 idx 173 ph=298,43 dhlr=0 và long ph2 idx 3718 ph=299,6 dhlr=0; replay ph≤270,6 = 26; chuỗi 0-(i) 20 → 21 đề xuất, parent phán 2 KHAC như tiền lệ 286). Re-decode **4/5 nhanh hơn → 259/340** (long −2.929 ms, a −328, b −272, c −1.224, d +2). PFR 0 ở 6/6 file, tổng 19.949 records (driver 17.936 + smoke 2.013).

## §10.9 Records / intervals

Records: long 4.662, a 3.277, b 3.308, c 3.321, d 3.368, smoke 2.013. ph1: 3.534/2.161/2.115/2.185/2.175/928. Sample interval med/max/n>100ms: long 18,3/2.882,0/756; a 20,5/1.424,6/532; b 20,1/1.309,4/510; c 24,7/1.418,5/460; d 18,5/1.487,2/513; smoke 17,0/3.201,1/328. playOk ph1 Δ driver 1.021 (long 299, a 179, b 180, c 176, d 187), smoke 80.

## §11. Đối chiếu / nợ cũ

- (q)-286 giao P3-287 "(A) chuỗi 0/drift/DECODE": **ĐÃ LÀM** — (A) KHÔNG ĐẠT lần bảy, chuỗi GIỮ 0 (§10.1); drift 61/425/365 không tốt hơn cả 3; DECODE §13; mọi ghi qua gate-check `|| exit 1` cùng lệnh.
- Sampler một watcher T9: giữ đúng. DECODE S1 theo marker: đã dùng. boot.num=283 mọi pass — kiểm lại boot_id/btime lúc nộp: boot đã đổi 21:29:25Z sau GO (reboot khả năng #103), không reboot trong cửa.

## §12. Smoke (S1, att1)

Marker 20:41:13Z, JSON 20:43:31Z, exit 20:44:30Z. First decode 4.600 ms (flush 3.981/4.600) dưới loadPreClick 3,28. Records 2.013, ph1 928, first-sound idx 215, (A) smoke 2 RMS=0 sau tiếng đầu.

## §13. DECODE — đề xuất: GIỮ 303 (0 F; chỉ caveat daemon T9); parent quyết FINAL

- **Cửa:** S1 [20:41:13Z, 20:43:31Z] theo marker, G1 [20:43:31Z, 20:44:34Z] (63 s), D1 [20:44:34Z, 21:16:31Z] (31m57s, GO 21:16:31Z, 5/5 att1, không reboot trong cửa). Scan 309.721 file; stderr stat file scratch P1 biến mất giữa scan.
- **S1: 2 file, toàn P3** (probe smoke log + smoke JSON) — không caveat P1 đợt này. **G1: 5 file, toàn P3** (smoke JSON/log biên + driver log/nohup/long log ở giây biên driver bắt đầu). **D1: 17 file = 16 file thư mục P3** (gồm cờ `SAMPLER287-ON` T9 tạo 20:57:57Z trong thư mục P3) **+ T9 `early-rate287.log` mtime 20:57:57Z** (append của watcher daemon lúc đặt cờ — caveat daemon 0 F theo tiền lệ 280–286). Repo-1 đổi trong cửa: **0 file**. dist: 0.
- Không ứng viên F nào khác trong cả 3 cửa theo scan birth/mtime — lưu ý bài học đợt 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác; P3 chỉ báo cáo scan của mình, parent/T4 đối chiếu tự khai. Caveat daemon có log chứng minh cơ chế tự động (watcher append), không có file nội dung sản phẩm nào sinh trong cửa.

## §14. Kit / batch / incidents / tự kiểm mtime

- **Reboot:** khả năng #102 (#282→#283) 44 s trước khi đợt mở; khả năng #103 (#283→#284) 21:29:25Z trong phân tích, sau GO — cửa DECODE không reboot, driver 5/5 att1 không resume. Parent/T01 phán số thứ tự.
- **Tự kiểm mtime file P3 so với W1:** phân tích xong 21:29:53Z, scan xong 21:31:30Z; W1-ACTIVE không tồn tại ở bất kỳ vị trí nào trong suốt 21:16:31Z (GO) → lúc nộp (kiểm trực tiếp, gate CLEAR ngay trước khi ghi LIMITS). Mọi output P3 có mtime ngoài mọi cửa W1 (chưa có cửa nào) và ngoài DECODE (GO 21:16:31Z). **Ứng viên tự báo: không có.** Nếu W1 mở sau khi P3 nộp, LIMITS/.done/paths đã ghi trước — parent/T4 kiểm mtime đối chiếu marker attempt.
- **Batch stage:** 3 file (§15). **KHÔNG push.**

## §15. Stage

- `~/workspace/repo-1-push/paths-loop/phase9-round287-p3.txt` (NUL-delimited, 3 entry): `docs/PHASE9_ROUND287_P3_LIMITS.md`, `benchmarks/reverse287/audio-probe-287.mjs`, `apps/web/src/lib/reverseAudio287P3.test.ts`.
- `.done`: `~/workspace/repo-1/docs/PHASE9_ROUND287_P3_LIMITS.md.done` (0 byte, sau lần sửa LIMITS cuối).
