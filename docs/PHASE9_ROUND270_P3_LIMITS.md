# PHASE9_ROUND270_P3_LIMITS.md — P3-270 (DECODE / (A) / sampler v2 / drift / N11b / J live / J15 / re-decode / PFR / clamp / demux / flush / yên #134)

## §0. Nền — đợt 270 mở 08:35:51Z 10/12/2026 (15:35:51 +07); hạn cứng 11:35:51Z

- **Boot:** đợt mở trên **#251** (btime 1796891301 = 08:28:21Z, boot_id `39eb89b3-501f-4915-9adc-a7b80b27f974`, kiểm trực tiếp lúc mở đợt — khớp brief). **Reboot #70 = #250→#251, ~7m30s TRƯỚC khi đợt mở** (#250 sống 12.944 s theo cờ POSTBOOT của T56). **KHÔNG có reboot trong đợt** (tới lúc chốt). Cách đánh số theo chuẩn P4/T56 (bài học (p)(1)-269: P3-269 gọi #68 là "#67" vì bỏ sót #67 thật — lần này đếm đúng #70, không bỏ sót).
- **Không có `round-in-progress.md`** (không có đợt main-chat đang chạy).
- **Kit 270** dựng từ round269-p3 bằng copy script + `sed 269→270`, đã sửa các chỗ sed làm sai: (1) flush-pool270.py tuple thêm 269 (`..., 266, 268, 269, 270` — 267 bị skip, không có dữ liệu); (2) r2p270.py thêm lại glob round269; (3) final270.py base N11b giữ list n=88 trong final269-out.txt (đã kiểm độc lập: median 2,388, mean 2,992, ĐẠT 80/88 — khớp P3-269 §10.3); (4) xóa dữ liệu 269 (JSON probe, clusters, log, output) — chỉ giữ script. Kiểm tra: `py_compile`/`bash -n`/`node --check` đều OK; không còn tham chiếu "269" nào trong kit 270 ngoài glob round269 + tuple flush-pool + comment neo đợt 269.
- **LỖI RANGE-OFF-BY-ONE — PHÁT HIỆN VÀ SỬA TRONG ĐỢT (xem §14):** drule270.py + final270.py dùng `range(208, 270)` nên LOẠI 270 khỏi pool (lần chạy đầu pool ra 285 file / 1.732 rebuild — Y HỆT 269, "tong rebuild moi dot 270: 0"). Đã sửa thành `range(208, 271)` và chạy lại cả hai (drule 09:53:37Z, final 09:54:51Z; pool đúng 290 file / 1.765 rebuild, +33 rebuild mới). Cùng mẫu lỗi P3-269 đã sửa (`range(208, 269)` → `(208, 270)` để gồm 269) — bài học đứng: range-end phải = round+1; kiểm pool count (phải tăng +5 file / +33 rebuild so với đợt trước) TRƯỚC khi chạy phân tích. Mọi số pool/J15/J12/vọt trong LIMITS này là số SAU khi sửa.
- **File repo tạo trước S1:** `benchmarks/reverse270/audio-probe-270.mjs` (pollStepMs 270, `mn=255` giữ nguyên, 0× "269", `node --check` OK — kế thừa bản 269) và `apps/web/src/lib/reverseAudio270P3.test.ts` (0× "269"). `reverseAudio.ts` md5 `3130b485…` và `reverseAudioWiring.ts` md5 `af64718c…` KHÔNG ĐỔI so với 266/268/269.
- **Build 08:4xZ:** `npm run build` exit=0, 11,90 s (vite; tổng wall 46,6 s incl. npm); **bundle TÁI HIỆN byte-identical** `index-DSS_eF7i.js` md5 `2fd52e1706bd350bf65c1642c08ed715` (1.861.653 B; dist build 08:48Z — cùng bundle cuối đợt 269; P1-270 chưa đổi bundle tới lúc chốt 10:03Z).
- **Suite: 148/148 PASS, 0 bad** (18 file; reverseAudio270P3 9/9), xong ~08:51Z. **AB-NOFIX: PASS** — tái hiện đúng chữ ký hit 241 (loop 1 pf+1/hbr+1/po+1/pc+1, hlr+0; loop 2 pc+0, hlr+1, pf+0; segOffset=30040, outsideBy=67; md5 bản no-fix `4ef19ee7…`).
- **Watcher P3:** early-rate-watcher270.sh start 08:55:41Z trên #251, kết thúc 09:12:12Z sau "pass a OK" + tạo cờ SAMPLER270-ON (đã xong việc — early-rate tính xong, không cần restart nữa). KHÔNG dùng `pkill -f` (chỉ thị (q)-268).
- Ổ đĩa KHÔNG đầy (kiểm lúc mở đợt: / 8%, còn 6,8G).

## §1. Verdict — đề xuất parent quyết ở §14.2-270 (P3 đo, parent phán FINAL)

| Hạng mục | Neo 269 (parent §14.2-269) | Đo mới 270 | Đề xuất |
|---|---|---|---|
| (A) RMS=0 | ĐẠT, chuỗi 4→5 | **61 mẫu RMS=0 ở long ph1 (idx 3573–3633, 1,75 s) + 1 mẫu ở d ph1 (idx 515)** | **KHÔNG ĐẠT, chuỗi 5→0 GÃY** |
| Sampler v2 | CHẠY (15/18), BẬT 2→3 | early-rate long+a **14/17 = 82,4%** (long 8/10, a 6/7); `SAMPLER270-ON` 09:12:12Z; conc b/c/d n=48 mỗi pass | **CHẠY, chuỗi BẬT 3→4** |
| Drift S2 | TỆ HƠN 75/542/517, chuỗi 0 | **99/713/694** (clusters/raw/kept) — TỆ HƠN cả 3 số | **TỆ HƠN, chuỗi 0 GIỮ 0** |
| N11b | n 88, median 2.388, mean 2.992, ĐẠT 80/88 | **1 điểm mới (d 5,062 s, loadPreClick 0,90) → n=89, median 2.395, mean 3.015, ĐẠT 80/89** | **n 88→89** |
| J live ph1 | 32/32, 0 trượt | **32/33, 1 trượt (long rebuild #9: decode 24.561 s vs preload 15 s, biên −9.561 s)** | **32/33** |
| J15 | 0/1.732, biên 0,318 s (lần 33) | **drule 1/1.765 (long #9 TRƯỢT J15 — lần đầu); biên 0,318 s KHÔNG ĐỔI (lần thứ 34)**; final J15>15 s: 761 (+28), true-distinct 8 GIỮ | **1/1.765** |
| Clamp (i) | (i)=0, chuỗi 0-(i) 2→3 | driver 25 bước Δ30 — **toàn (iii) trừ 2 KHAC, (i)=0** | **chuỗi 0-(i) 3→4** |
| Re-decode [270,300] | 190/250 | **4/5 nhanh hơn (b CHẬM hơn +107 ms, lần thứ 2 liên tiếp) → 194/255** | **194/255** |
| PFR | 0/381 | **0/387** (381+6; 0 rec có pfr ở cả 6 file) | **0/387** |
| Demux >900 ms | pool 86 | **1 sự kiện mới (long rebuild ph2 idx 12, 981 ms) → pool 87** | **87** |
| Flush ≥6 s | ph1 22/37, mọi pha 31/57 | **ph1 31/38, mọi pha 41/59 — TỆ HƠN** (81,6%/69,5%) | **31/38, 41/59** |
| DECODE | 219 (77 F) | S1/G1/D1a: P3 + **51 file lane khác** (chi tiết §13.2) | **219→270 (51 F) — parent phán FINAL** |
| Yên #134 | #133: 0 lượt hợp lệ (chuỗi 0-valid 2→3); P3' GIỮ 82 | **0 attempt tới 10:04Z (poller SỐNG, gate chưa mở)**; P3' GIỮ 82 | **0 lượt hợp lệ (tới lúc P3 chốt); chuỗi 0-valid 3→4 nếu T4 xác nhận 0 attempt tới hạn 11:00Z** |

- **S1 [08:51:37Z, 08:53:57Z]** (smoke att1 exit=0 trên #251; không bị reboot cắt — khác 269). **GO 09:33:10Z, 5/5 OK att1** (driver duy nhất trên #251, không reboot giữa chừng — như 269). Chi tiết cửa xem §13.2.
- **Không có dữ liệu bảo toàn D1b/D1c đợt này** (driver chạy 1 lần duy nhất, không bị reboot cắt — không có JSON bị supersede nào để bảo toàn).

## §2. Yên #134 — 0 attempt tới lúc P3 chốt (poller SỐNG; gate chưa mở; hạn 11:00:00Z)

- **Kết quả (tới 10:04Z, lúc P3 chốt): 0 attempt, 0 lượt hợp lệ.** Ngân sách 3 attempt chưa tiêu lượt nào. Chuỗi lượt hợp lệ GIỮ 0; **P3' GIỮ 82**; sổ GIỮ: distinct 220/223, occ 349/368, valid_rounds_p3 79; labellag (b) GIỮ 10; lag5 (b) GIỮ 0. **Đề xuất chuỗi 0-valid 3 → 4 NẾU T4-270 xác nhận 0 attempt tới hạn 11:00:00Z** (P3 chốt trước hạn; T4 báo FINAL).
- **Poller T4-270 (T4 vận hành, P3 theo dõi/phân tích):** poll-wait-t4-270.sh pid 148774 + monitor-270.sh pid 148775, chạy từ 08:54Z trên #251. Poll #90 lúc 10:03:21Z: load1 3,39, load5 3,86, RAMavail 1.208 MB, blockers 6, lock=co (T56 vite pid 217015 port 5560) — gate A kẹt. Poll #1 (08:54:51Z): load1 2,77, load5 3,34, blockers 0, lock=khong, t5flag=chua-co. Poll #2 (08:55:37Z): load1 2,30, blockers 0.
- **Gate0 ĐẠT SAU GO (không để stale như (p)(3)-269):** cờ `POSTBOOT_PASS-39eb89b3` (1.397 B / md5 `0a305971…`, mtime 09:34:01Z — 51 s SAU GO 09:33:10Z; nội dung: "#250 chết 08:28:21Z theo #70, sống 12.944 s; replay xong 08:40:34Z"). poll0 816 B / md5 `88a970aa` 08:51:26Z exit 0; poll2 byte-identical poll0, birth 08:51:37.331Z / mtime 08:51:38.132Z — **mtime poll2 rơi vào S1-270 (mở 08:51:37Z) → F-270-T56-1** (T56 tự ghi trong cờ; P3 đếm 1 F trong S1, xem §13.2a). T4 poll #59 (09:38:54Z): t5flag=PASS. **POSTBOOT #251 = PASS** (chưa FINAL — #251 còn sống lúc viết; T56-270/T5-270 phán FINAL khi #251 chết).
- **Checkpoint F-264-T4-1 (T4 đã triển khai, parent duyệt ở (l)-268) — ĐÃ KIỂM CHỨNG HOẠT ĐỘNG:** checkpoint persistent `~/.cache/vcut-t4-checkpoints/round270-t4-log-checkpoint.log` (44.557 B) có đủ 180 dòng "poll #" = poll-t4.log (poll #90 cả hai, tới 10:03:21Z) — 0 mất/trùng tới lúc chốt. Khác 269 (checkpoint dừng ở poll #13/#53 trong khi poll-t4.log sống tới #77): lần này checkpoint giữ kịp poller nhờ chuyển sang persistent (xem (l)-269). T4-270 kiểm lại end-to-end sau reboot kế.
- **Cờ decode của T4 lật muộn 40 s (cải thiện so với 8m44s ở 269, vẫn muộn):** chain-t4.log: `DECODE-WINDOW-MO 08:56:22Z` (poll #3, muộn 40 s sau khi marker của P3 lên 08:55:42Z), `DECODE-WINDOW-DONG 08:56:22Z..09:33:27Z` (poll #52, 17 s sau GO). P3 ghi nhận khác biệt, không phán nguyên nhân (T4 kiểm lại logic đọc marker của poller).
- **Không có file attempt-done / classb-t4 / marker-t4 nào** (chưa attempt nào chạy). Không có dữ liệu labellag/lag5/tickcost mới cho #134.

## §10.1. (A) — KHÔNG ĐẠT, 61 mẫu RMS=0 ở long ph1 + 1 mẫu ở d ph1; chuỗi 5→0 GÃY

- First-sound idx (ph1): long 335, a 190, b 157, c 178, d 234, smoke 454. Sau first sound: **long 61 mẫu RMS=0** (idx 3573–3633), **d 1 mẫu** (idx 515); a/b/c/smoke 0 mẫu. **(A) KHÔNG ĐẠT, chuỗi 5→0 GÃY** (lần đầu có mẫu RMS=0 sau first sound kể từ 266 — 266/268/269 đều 0 mẫu).
- **Khoang 0 của long (chi tiết §13.1):** 61 mẫu LIÊN TIẾP idx 3573–3633, ph đóng băng 190,37, t 185.927→187.677 s (1,75 s), ctxT 118,43→119,39; mẫu trước idx 3572 rms 0,1101 (SOUNDING yếu), mẫu sau idx 3634 rms 0,1344. Kiểm độc lập bằng Python heredoc (đọc trực tiếp JSON, cùng logic final270.py): long 61 mẫu, chuỗi-0-dài-nhất=61, liên tục 100% — KHÔNG phải artifact đếm. c.rb=8 suốt khoang, chuyển sang 9 ở idx 3615 (t=187.399) — rebuild #9 (decode 24.561 s) đang chạy trong khoang 0: decode dài bất thường đói máy trùng thời gian với khoang im lặng (quan sát tương quan, chưa chứng minh nhân quả).
- **Cơ chế:** pf long ph1 playFalse Δ=3 + holdBranchRestart Δ=1, hits tại idx 3571 (t=185.822, rms 0,3172) và 3572 (t=185.912, rms 0,1101) — NGAY TRƯỚC khoang 0. Nhánh (ii) đã cứu (hbr+1) nhưng âm thanh vẫn im 1,75 s sau đó. d: 1 mẫu đơn lẻ idx 515 (t=32.981, ctxT 19,612, ph 290,47, c.rb=0 — trước rebuild đầu).
- playFalse ph1 = 3 (long) / 0 các pass khác; playFalse ph2 = 3 (long, idx 1034/1035 ph 270,53/270,50 — vùng (i), xem §10.7) / 0 các pass khác. partialFail = 0 mọi pass. holdBranchRestart = 1 (long ph1) / 0 còn lại. holdLoopRestart ph1 = 0 mọi pass (countersEnd: c=1 — ở ph2, idx 3295, xem §10.7).
- Khoảng mẫu (sample interval, ph1): long median 17,3 ms max 802,5 n>100 ms 568; a 17,3/884,7/344; b 16,1/616,9/365; c 16,7/909,4/369; d 14,8/856,0/365; smoke 17,1/920,2/146. Khoảng max THU HẸP ở mọi pass so với 269 (long 1.485,7→802,5; a 873,4→884,7 ≈ giữ; b 608,3→616,9 ≈ giữ; c 1.812,4→909,4; d 627,0→856,0 tệ hơn) — nhưng khoang 0 của long cho thấy khoảng mẫu max KHÔNG bắt được im lặng (mẫu vẫn về đều ~10 ms, chỉ rms=0).

## §10.2. Sampler v2 — CHẠY (lần 4 liên tiếp)

- Early-rate long+a = long 8/10 + a 6/7 = **14/17 = 82,4% > 15%** → `SAMPLER270-ON` tạo 09:12:12Z (4 s sau "normal-a OK" 09:12:08Z). `conc270-b.log` (n=48 mẫu) + `conc270-c.log` (n=48) + `conc270-d.log` (n=48) đều tồn tại — sampler chạy cho b/c/d (cờ bật sau pass a); long/a n=0 mẫu (đúng thiết kế: long chạy trước pass a, a chạy trước khi cờ bật).
- Đề xuất **chuỗi BẬT 3→4** (chạy lần 4 liên tiếp sau 266: 58,8%; 268: 88,2%; 269: 83,3%; 270: 82,4%).
- Tương quan flush~chromeCpu: r=**+0,263** (n=34 sự kiện decode có mẫu chromeCpu — sampler chỉ chạy cho b/c/d; 269: n=31, r=−0,209; 268: n=58, r=+0,505; 266: n=29, r=+0,154) — **ĐỔI DẤU lần thứ 2 liên tiếp** (n nhỏ hơn, chỉ 3 pass có sampler; không phán nguyên nhân, ghi nhận để theo dõi đợt sau).

## §10.3. N11b — 1 điểm mới, n 88→89

- First decode: a 3.649 s (loadPreClick 4,04 — KHÔNG đủ điều kiện, load1 > 1,2), **b 3.204 s (loadPreClick 3,17 — KHÔNG đủ điều kiện)**, **c 4.105 s (loadPreClick 2,00 — KHÔNG đủ điều kiện)**, **d 5.062 s (loadPreClick 0,90 — TÍNH)**, long 14.393 s (loadPreClick 2,11 — KHÔNG eligible tham chiếu). **1 điểm mới** (lần đầu có điểm mới kể từ 268: +2 điểm) → n=89, median 2,395 (giá trị giữa thứ 45), mean 3,015, ĐẠT (≤5 s) 80/89 (điểm mới 5,062 > 5 nên không ĐẠT). Base list cho final271.py: list n=89 trong final270-out.txt.
- N11b baseline 240 (P3, n=46): median 2,474, mean 3,096, ĐẠT 42/46 (không đổi).
- Long #270 (không tính vào N11b): first decode 14,393 s (flush 13,714 s), loadPreClick 2,11.

## §10.4. J live ph1 — 32/33, 1 trượt; J15 — 1/1.765, biên 0,318 s lần thứ 34

- **J live ph1: 32/33** (long 9, a 6, b 6, c 6, d 6). **1 trượt: long rebuild #9 decode 24.561 s vs preload 15 s (biên −9.561 s).** Biên hẹp nhất các pass còn lại: a 6,669 s (rebuild #1 decode 8.331 s, preload 15 s); b 6,599 s (rebuild #6 decode 8.401 s, preload 15 s); c 6,885 s (rebuild #1 decode 8.115 s, preload 15 s); d 7,306 s (rebuild #1 decode 8.880 s, preload 16,186 s). Max decode ph1: long 24.561 s (rebuild #9), c 13.522 s (rebuild #2), d 13.864 s (rebuild #1), a 13.473 s (rebuild #2), b 12.672 s (rebuild #2). Smoke ph1 n=1 (rebuild #1 decode 17.701 s, preload 25 s — không tính vào 33).
- **J15: 1/1.765, biên 0,318 s KHÔNG ĐỔI (lần thứ 34).** drule: J15 truot 1/1.765 — long #9 (24.561 s) là **lần đầu J15 trượt trong pool** (266–269 đều 0). Biên nhỏ nhất khi đủ vẫn 0,318 s (giá trị biên không đổi lần thứ 34; chuỗi 0-trượt thì GÃY). final: J15>15 s: 761 (269: 733, +28); true-distinct 8 GIỮ (long #9 có preload đúng 15,0 s — không vào diện j15(hist)>15 nên không đếm vào true-distinct; xem §13.1). J12>12 s: 928 (269: 899, +29); true-distinct 63 (was 39, +24).
- Vọt >2×: 115 cặp (269: 110; mới 5: a #1 2,28× 3.649→8.331 s, b #1 2,53× 3.204→8.110 s, b #6 3,32× 2.529→8.401 s, long #2 2,39× 5.435→12.966 s, long #9 8,43× 2.912→24.561 s); >3×: 13 (was 11; mới b #6, long #9); >4×: 4 (was 3; mới long #9); >7,5×: 1 (was 0 — long #9 8,43×, **LẦN ĐẦU VƯỢT 7,5×**); max pool 8,43× (was 6,61×, 213-a #2).
- Pool: 290 file, 1.765 rebuild (+5 file, +33 rebuild, 31/33 "đủ cả 3" D12/H3/H2 — 2 trượt là long #2 (chỉ D12+H3) và long #9 (cả 3)). D12 5/1.765 GIỮ, D15 3/1.765 GIỮ, **D18 1/1.765 GIỮ (LẦN ĐẦU — long #9)**, K5 1/1.765 GIỮ, K6 1/1.765 (88,0%; was 88,1%), K7 1/1.765 (81,5%; was 81,5%), **K8 16→19/1.765 (+3 mới: 270-a #1 8.331 s, 270-b #1 8.110 s, 270-long #9 24.561 s — 2/3 là rebuild #1, điểm yếu đã biết của K8 khi hist chỉ có 1 mẫu)**, H2 1/1.765 (92,0%), H3 2/1.765 (66,0%). H2/H3 nâng preload thật sự so với D12: **H2 898/1.765 (50,9%) / H3 482/1.765 (27,3%)** — LƯU Ý: LIMITS 269 ghi "H3/H2: 873/473" là ĐẢO NHÃN so với code drule (269 H2=890, H3=480; 270 H2=898, H3=482); số 269 không đổi, chỉ sửa nhãn khi trích lại.

## §10.5. Drift S2 — 99/713/694, TỆ HƠN cả 3 số, chuỗi 0 GIỮ 0

- Clusters/raw/kept: **99 / 713 / 694** (269: 75/542/517) — tệ hơn cả 3 số. Kept theo pass: long 159 (raw 163), a 159 (162), b 161 (167), c 141 (144), d 74 (77); clusters: long 19, a 23, b 19, c 23, d 15.
- Lag filter loại 19 mẫu over-bar (long 4, a 3, b 6, c 3, d 3 — 269 loại 25); tổng mẫu lag 447 (long 146, a 67, b 78, c 81, d 75 — 269: 421).
- Long CẢI THIỆN (raw 185→163, kept 170→159, clusters 27→19); d CẢI THIỆN về raw/kept (104→77, 101→74) nhưng clusters tệ hơn 1 (14→15). **a + b + c TỆ HƠN mạnh lấn át:** a raw 68→162, kept 63→159, clusters 9→23; b raw 71→167, kept 70→161, clusters 10→19; c raw 114→144, kept 113→141, clusters 15→23.
- Phương pháp kiểm độc lập bằng Python heredoc (như 269): tính lại raw ph1-only từ analyze270-out.txt (FROZEN+MOVING "vuot bar 0,5 s" từng pass) = 713, khớp hoàn toàn với dive logs + clusters JSON (kept 694, clusters 99) → số 270 đáng tin. Đề xuất **chuỗi cải thiện drift GIỮ 0** (tệ hơn 2 đợt liên tiếp sau khi gãy ở 269).

## §10.6. Flush ≥6 s — ph1 31/38, mọi pha 41/59 (tệ hơn)

- Chậm nhất: long first flush 13.714 s (decode 14.393 s) — chậm hơn hẳn long 269 (first flush 3.633 s) và long 268 (1.993 s). Flush ≥6 s tập trung ở rebuild (ph1 31/38; mọi pha 41/59; ph2 10/21).
- Flush-pool (pool 208–270): 285 file (+5); cold n=267 med 2.392 mean 3.106 max 17.898; rebuild n=1.681 med 3.493 mean 4.493 max 23.697; re-decode n=262 med 1.940 mean 2.460 max 11.486; mọi ph1 n=1.948 med 3.188 mean 4.302 max 23.697.
- Pearson: flush~load1mean +0,209, flush~cpumean +0,347 (n=2.842), flush~chromeCpu +0,263 (n=34 — xem §10.2). flush/decode med 0,85 mean 0,84. Median flush theo band load: [0,1) 2.353 (n=441), [1,2) 2.969 (351), [2,5) 2.706 (1.239), [5,8) 3.831 (705), [8,100) 5.107 (106).
- Sampler v2 conc270: long n=0 mẫu, a n=0 mẫu, b n=48 mẫu, c n=48 mẫu, d n=48 mẫu. Decode 270 có sampler: n=59.

## §10.7. Clamp — driver 25 bước Δ30, toàn (iii) trừ 2 KHAC, (i)=0; chuỗi 0-(i) 3→4

- Theo pass (ph1+ph2, trừ smoke): a 5 bước Δ6 (ph1 3 Δ3), b 7 Δ9 (ph1 4 Δ4), c 6 Δ6 (ph1 3 Δ3), d 4 Δ6 (ph1 1 Δ1), long 3 Δ3 (ph1 0 Δ0). Chỉ ph1 driver: 11 bước Δ11. Smoke: 0 bước Δ0 (ph2; ph1 0 — như 269).
- Tất cả đều MEP-TREN-300.x(iii) (ph ~300,1–300,6 tại first-sound idx, dpc +1/+2, dpo khớp dpc, dpf/dhlr/dhbr/drb = 0) **TRỪ 2 sự kiện KHAC mới:** c ph1 idx 201 (ph 300,067 — dưới ngưỡng (iii) 300,1 đúng 0,033); c ph2 idx 3295 (ph 270,333, dpc +1, **dhlr +1** — gần vùng (i) 270,53 nhưng ngoài 0,2; replay ph≤270,6: 1 — **lần đầu >0** kể từ khi theo dõi). **(i)=0** (không sự kiện nào rơi vào [270,53, 270,54] — c idx 3295 ở 270,33 không tính là (i)).
- CountersEnd playClamped khớp Δ từng pass (long 3, a 6, b 9, c 6, d 6, smoke 0) — **KHỚP HOÀN TOÀN** (khác 269: smoke lệch 1 — 270 smoke khớp 0=0).
- Đề xuất **chuỗi 0-(i) 3→4** ((i)=0 lần 4 liên tiếp trên các đợt có đo: 266, 268, 269, 270).
- Lưu ý: long ph2 playFalse 3 mẫu tại ph 270,5333/270,5000 (pf hits idx 1034/1035) — đúng vùng (i) nhưng là playFalse ph2, không phải clamp (i); (A) chỉ tính ph1 nên không ảnh hưởng verdict (i)=0 — ghi nhận để theo dõi đợt sau.

## §10.8. Re-decode [270,300] — 4/5 nhanh hơn → 194/255; PFR 0/387; demux pool 86→87

- Re-decode: long −10,134 ms (14.393 s → 4.259 s), a −111 ms (3.649 s → 3.538 s), b **+107 ms (3.204 s → 3.311 s — CHẬM HƠN, lần thứ 2 liên tiếp sau +292 ms ở 269)**, c −447 ms (4.105 s → 3.658 s), d −1,930 ms (5.062 s → 3.132 s) → **4/5 nhanh hơn**; lũy kế **190/250 → 194/255**.
- **PFR: 0/387** (381+6). Luật PFR giữ ph1-only (0 rec có pfr ở cả 6 file — `pfr=null` xuyên suốt; playFalse Δ=3 ở long ph1 KHÔNG tính vào PFR, xem §10.1).
- **Demux >900 ms: 1 sự kiện mới** (long rebuild ph2 idx 12, demux **981 ms**, decode 3,812 ms = 3.812 s, flush 2,631 ms = 2.631 s, load1 7,09) → **pool 86 → 87** (danh sách pool kết thúc ở sự kiện 270 này; flush-pool270-out.txt ghi tổng 87).

## §10.9. Records / playOk / schedule-ahead / THO

- **Records: driver 18.557** (long 4.936, a 3.398, b 3.387, c 3.348, d 3.488) **+ smoke 1.980 = 20.537** (269: 22.541 — ít hơn vì long ngắn hơn + máy bận, khoảng mẫu thô hơn). Quirk recCount: **mọi file đều len=recCount+1 TRỪ smoke (1.980=1.978+2)** (269: chỉ a có recCount=len; 268: chỉ d có; nay smoke lệch +2, d trở lại +1).
- **playOk:** ph1-only (analyze Δ) driver 917 (a 160, b 172, c 169, d 161, long 255), smoke 41; ph2 driver 419 (a 78, b 89, c 81, d 89, long 82), smoke 52. Whole-file (countersEnd) driver 1.336 (long 337, a 238, b 261, c 250, d 250), smoke 93.
- **Schedule-ahead (countersEnd):** loopAheadScheduled driver 1.706 / smoke 132; loopAheadAdopted 373 / 39. (269: Scheduled 1.907/Adopted 332, smoke 173/40 — Scheduled giảm, Adopted tăng.)
- **holdLoopRestart 0** ở mọi pass ph1 (countersEnd: c=1 — ở ph2, idx 3295, xem §10.7); **holdBranchRestart 1** ở long ph1 (idx 3571/3572 — xem §10.1), 0 ở mọi pass/ph còn lại. **partialFail 0** mọi nơi.
- **THO (analyze, ph1 — med/p90/max, số over-bar):** a FROZEN 0,333/0,526/0,685 (158), MOVING 0,085/0,222/0,785 (4); b FROZEN 0,300/0,504/0,859 (157), MOVING 0,081/0,222/0,915 (10); c FROZEN 0,270/0,511/0,963 (138), MOVING 0,081/0,244/0,885 (6); d FROZEN 0,207/0,459/0,670 (71), MOVING 0,085/0,222/0,770 (6); long FROZEN 0,256/0,452/0,626 (157), MOVING 0,081/0,226/1,096 (6); smoke FROZEN 0,315/0,504/0,678 (58), MOVING 0,119/0,430/1,211 (7). Median RMS sounding ~0,316 mọi pass (long 0,3161, a 0,3161, b 0,3160, c 0,3157, d 0,3162, smoke 0,3158).

## §11. Đối chiếu — nợ cũ

### §11.1. P4-270 cross-check — CHƯA CÓ (đang chờ P4-270)

- P4-269 đã đối chiếu 269 (DECODE hợp 3 lần quét khớp 77 F; (A)/sampler/drift/N11b khớp các số đã kiểm độc lập). P4-270 chưa nộp lúc viết LIMITS này (~10:0xZ); parent/T10 đối chiếu sau — đặc biệt đối chiếu DECODE 270 (§13.2: P3 đề xuất 51 F, khác hẳn 77 F đợt 269) và lỗi range-off-by-one (§0/§14) + (A) KHÔNG ĐẠT (§10.1).

### §11.2. Labellag (b) 270 — ĐÓNG (xem §11.2-268)

- Không có attempt yên mới ở 270 nên không có labellag mới. (b) GIỮ 10, lag5 (b) GIỮ 0.

## §12. Smoke pass (S1) — att1 OK, first decode 19,888 ms; không bị reboot cắt

- **S1 [08:51:37Z, 08:53:57Z], att1 exit=0** trên boot #251 (script exit=0 08:54:55Z, marker gỡ sạch — khác 269: không bị reboot cắt, không có marker stale). Records 1.980 (recCount 1.978), sounding 485/939 ph1, RMS sounding 0,1114–0,4726 (log probe) / median 0,3158 (analyze), playOk Δ ph1=41/ph2=52, playFalse Δ=0, playClamped Δ=0 (ph1) / Δ=0 (ph2), first decode 19,888 ms (flush 19,125 ms, demux 463 ms, assemble 289 ms), loadPreClick 6,82.
- Smoke JSON: `audio-probe-270-longA-300s-gop300-720p-smoke.json` (KHÔNG có `normal-` — OUTTAG = TAG-SUFFIX; tên này đúng, không đổi tên lại như sự cố 266 §14).
- Smoke ph1: J live n=1 (rebuild #1 decode 17.701 s, preload 25 s — không tính vào 33); THO FROZEN 0,315/0,504/0,678 (58 over-bar), MOVING 0,119/0,430/1,211 (7); (A) 0 RMS=0 sau first sound (idx 454); clamp ph1 0 bước Δ0. Vùng ph 290–291: 253 mẫu, 112 RMS=0 — tất cả TRƯỚC first sound (0 sau first sound; giống 269 về bản chất — 269 có 100 mẫu 0 trong vùng, tất cả trước first sound; chỉ khác số lượng 100→112).
- Smoke ph1 J live: rebuild n=1 (decode 17.701 s); ph2 rebuild n=2 (16.524 s, 20.125 s) + redecode 20.223 s.
- Probe 270 KHÔNG cần sửa tay trong S1 (như 269: file `audio-probe-270.mjs` tạo TRƯỚC S1, đã mang sẵn fix aria-label "Phát (Space)"/"Tạm dừng (Space)" kế thừa từ 268 — att1 bấm được nút phát xuôi ngay lần đầu).

## §13. (A) cơ chế + DECODE — cửa S1/G1/D1a, GO 09:33:10Z, DECODE đề xuất 219→270 (51 F)

### §13.1. Cơ chế (A) — khoang 0 dài 1,75 s ở long ph1 (không có RMS=0 nào ở a/b/c/smoke ph1)

- Long 802,5 ms (idx 3659, ph 190,27, rms 0,3576 SOUNDING — khoang mẫu lớn nhất, SAU khoang 0); a 884,7 ms (idx 1332, ph 260,40, rms 0,3541 SOUNDING); b 616,9 ms (idx 1056, ph 269,83, rms 0,3331 SOUNDING); c **909,4 ms** (idx 1043, ph 269,60, rms 0,3143 SOUNDING); d 856,0 ms (idx 1051, ph 269,73, rms 0,3224 SOUNDING); smoke 920,2 ms (idx 863, ph 280,43, rms 0,3115 SOUNDING).
- **Khoang 0 của long (điểm khác biệt đợt này):** 61 mẫu liên tiếp idx 3573–3633, t 185.927→187.677 s (1,75 s), ph đóng băng 190,37, ctxT 118,43→119,39; pf hits ngay trước (idx 3571 t=185.822 rms 0,3172; idx 3572 t=185.912 rms 0,1101); c.rb=8 suốt khoang, chuyển 9 ở idx 3615 (t=187.399) — rebuild #9 (decode 24.561 s) đang chạy trong khoang 0. Đây là khoang im lặng thật (mẫu vẫn về đều ~10 ms, chỉ rms=0), KHÔNG phải hunger gap theo nghĩa khoảng mẫu (khoảng mẫu max của long chỉ 802,5 ms, ở idx 3659 SAU khoang 0).
- Vùng ph 290–291 (ph1): 1.029 mẫu driver (long 247, a 193, b 192, c 203, d 194), 1 RMS=0 (d idx 515); smoke 253 mẫu, 112 RMS=0 — tất cả trước first sound.
- TICK DROUGHT: 0 khoang ctxT ≥300 ms ở mọi pass; ≥100 ms ctxT: 0 — bài học đứng như 265/266/268/269: "drought 0" không có nghĩa không có hunger gap; khoảng mẫu max mới là phép kiểm (lớn nhất đợt này 920,2 ms ở smoke / 909,4 ms ở c driver; khoang 0 của long 1,75 s là im lặng thật, không phải drought). (Số khoang tick=0: long 842, a 462, b 511, c 492, d 547, smoke 224 — top wall ~59–88 ms.)

### §13.2. Cửa DECODE đợt 270 — S1 [08:51:37Z, 08:53:57Z], G1 [08:53:57Z, 08:55:42Z] (105 s), D1a [08:55:42Z, 09:33:10Z], GO 09:33:10Z

- **S1 [08:51:37Z, 08:53:57Z]:** smoke att1 exit=0 trên #251. Marker đặt 08:51:37Z; probe xong 08:53:57Z; script exit=0 08:54:55Z, marker gỡ sạch (không reboot cắt — khác 269).
- **G1 [08:53:57Z, 08:55:42Z]: 105 s** (smoke xong → driver bắt đầu; không reboot; marker KHÔNG có trong khe này — G1 là khe giữa hai lần đo).
- **D1a [08:55:42Z, 09:33:10Z]:** driver DUY NHẤT trên #251 (BOOT_NUM=251, đúng — không còn lỗi nhãn như D1a-268): long OK att1 09:00:52Z, a OK 09:12:08Z, b OK 09:17:53Z, c OK 09:26:09Z, d OK 09:33:10Z. **GO 09:33:10Z. 5/5 OK att1.** Cả hai marker dọn ở GO (dòng "MARKER DECODE-MEASURING GO (driver-270 ket thuc binh thuong)" + trap EXIT cũng ghi GO cùng giây — trap chạy khi script thoát bình thường, không phải reboot).
- **Quét DECODE (09:36:28–09:38:19Z, 260.070 file, stderr RỖNG — quét NGAY sau GO 3 phút 18 s, theo bài học 268/269):** WINDOWS dùng epoch theo đồng hồ #251 duy nhất (không lệch đồng hồ giữa hai boot như 269; khoảng đóng [a, b] như 268/269 — file ở giây biên xuất hiện ở cả hai cửa kề).
  - **S1 (41 file):** P3 3 (smoke log, smoke270-run.log, smoke JSON) + **38 file lane khác → 38 F ứng viên** (xem §13.2a).
  - **G1 (13 file):** P3 7 (smoke JSON biên, early-rate270.log, probe-long log, driver-270.log, early-rate-watcher270-nohup.out, driver-270-nohup.out, smoke log mtime biên) + T4 3 daemon log (0 F caveat) + **3 file lane khác → 3 F ứng viên** (xem §13.2b).
  - **D1a (28 file):** P3 17 (driver nohup.out, probe long/a/b/c/d log, long/a/b/c/d JSON, conc270-b/c/d.log, SAMPLER270-ON, early-rate270.log mtime) + T9 1 daemon log (0 F caveat) + **10 file lane khác → 10 F ứng viên** (xem §13.2c).
  - **Repo-1: 0 file đổi trong các cửa** (khác 269: 9 file — lần đầu không có sửa source nào trong cửa DECODE). **P2/P4/T5/T7 vắng mặt mọi cửa** (0 file — như 269); T56 chỉ 1 file S1.
  - **Caveat (bài học đứng 7-264):** log daemon liên tục (T9 b2watch, T4 poll-t4.log) thoát quét mtime — ghi nhận 4 file caveat 0 F (xem §13.2d).

#### §13.2a. S1 — 38 F ứng viên (kit-setup của các lane khác chạy chồng lên lúc S1 mở)

| # | File | Mốc trong S1 | Ghi chú |
|---|---|---|---|
| 1–25 | `round270-t4/` — 25 file copy loạt birth+mtime 08:52:02: `analyze-t4-c2coverage.py`, `analyze-t4-c2drawlog.py`, `analyze-t4-labellag.py`, `analyze-t4-lag5.py`, `analyze-t4-p1p3p7.py`, `analyze-t4-perpass.py`, `analyze-t4-skiplatest.py`, `analyze-t4-stall.py`, `analyze-t4-tickcost.py`, `analyze-t4-wallbands.py`, `b.json`, `check-classb-t4.sh`, `check-files-270.sh`, `distinct-seq-270.py`, `distinct-seq-ledger.json`, `gate270.sh`, `median-chain-266.json`, `poll-wait-t4-270.sh`, `probe121t3-ghost-k7.webkit.mjs`, `run-analyzers-270.sh`, `run-attempt-270.sh`, `scan-windows-270.py`, `t4-attempt-inner.sh`, `tree-md5.txt`, `vite.t4-temp.config.mjs` | birth+mtime 08:52:02 | T4 copy NGUYÊN kit vào thư mục mới trong S1 (25 file cùng giây — khác 269: kit tạo trước S1, chỉ sửa 4 file). |
| 26 | `round270-t4/monitor-270.sh` | birth+mtime 08:52:27 | T4 tạo mới trong S1 (25 s sau loạt copy). |
| 27 | `round270-t4/build-median-chain-270.py` | birth+mtime 08:52:28 | T4 tạo mới trong S1. |
| 28 | `round270-t4/trap-fix-test-270.sh` | birth+mtime 08:52:28 | T4 tạo mới trong S1 (sửa F-269-T4-2/T4-3 — T4-270 sửa TRƯỚC khi đợt mở theo (q)-269, nhưng lần sửa này rơi vào S1). |
| 29 | `round270-t56/t56-postboot-poll2-39eb89b3.log` | birth 08:51:37, mtime 08:51:38 | T56 — **F-270-T56-1** (T56 tự báo trong cờ POSTBOOT: mtime poll2 rơi vào S1). |
| 30 | `round270-t01/build-gap-270.py` | birth+mtime 08:51:58 | T01 tạo mới trong S1. |
| 31 | `round270-t01/gap-append-270-draft.md` | birth+mtime 08:52:17 | T01 tạo mới trong S1. |
| 32 | `round270-t8/test-o8gate-glob-270t8.sh` | birth+mtime 08:52:15 | T8 tạo mới trong S1 (chạy test-o8gate-glob theo (q)-269). |
| 33–37 | `round270-p1/` — 5 file: `reseed-scan270.py`, `skip-270-p1.py` (08:53:16); `run-tests270.sh`, `wait-decode270b.sh`, `wait-w1-270.sh` (08:53:23) | birth+mtime 08:53:16/23 | P1 tạo mới trong S1. |
| 38 | `round270-p1/means-270-p1.py` | mtime 08:53:02 (birth 08:47:21) | P1 sửa trong S1. |

- Bối cảnh: S1 mở 08:51:37Z, chỉ 16 phút sau khi đợt mở (08:35:51Z), trong lúc các lane khác vẫn đang dựng kit (file kit của T4/T01/T8/P1 tạo 08:51–08:53Z). Các lần ghi này là ghi thật trong cửa whole-phase S1 (tiền lệ (n)-268/(n)-269: ghi tay/script trong S1 tính F — F-266-T01-1, mjs 268). P3 liệt kê đủ 38 file để parent phán; không tự loại với lý do "đang dựng kit" (269 các lane đã dựng kit xong TRƯỚC khi S1 mở — 270 thì không).

#### §13.2b. G1 — 3 F ứng viên (+3 daemon log 0 F)

| # | File | Mốc trong G1 | Marker lúc ghi |
|---|---|---|---|
| 1 | `round270-t10/xcheck-270-t10-anchor.txt` | mtime 08:55:19 (birth 08:48:26) | marker KHÔNG có (khe G1 không có marker) |
| 2 | `round270-p1/run270.sh` | mtime 08:54:09 (birth 08:51:25) | marker KHÔNG có |
| 3 | `round270-t4/postboot-t4-270-gate0wait-i1-2.log` | birth+mtime 08:55:37 (816 B) | marker KHÔNG có — log một lần, không append sau đó |

- **T4 daemon log 0 F (3):** `round270-t4/chain-t4.log` (birth 08:55:37, mtime 09:33:27 — append liên tục tới sau GO), `round270-t4/phase-gate-270.log` (birth 08:55:37, mtime 09:38:55), `round270-t4/poll-t4.log` (birth 08:55:37, mtime 09:38:55) — log daemon append, KHÔNG phải file ghi một lần → 0 F theo caveat daemon-append (tiền lệ `replay-watch-269.log` (n)-269).
- Ghi chú G1: G1 là khe giữa hai lần đo (không có probe chạy), nhưng vẫn nằm trong WINDOWS quét đứng của P3 (269 đã quét G1 và báo 6 F — parent phán 77 F gồm đủ G1). P3 liệt kê đủ 3 file + trạng thái marker từng file để parent phán: nếu parent coi G1 là cửa đo đầy đủ → 3 F; nếu parent loại toàn bộ G1 → 0 F. P3 đề xuất tính đủ 3 (cửa tính theo thời gian, như S1/D1a) — parent quyết.

#### §13.2c. D1a — 10 F ứng viên (+1 daemon log 0 F)

- **P1 — 9 file:** 4 file `round270-p1/__pycache__/` (`exp-traj270`, `means-270-p1`, `reseed-scan270`, `skip-270-p1` — `.pyc`, birth+mtime 08:57:06, bytecode do P1 chạy script Python trong D1a) + 5 file `.mjs` (`compare-270-p1-seek-runB.mjs`, `compare-270-p1-seek-runL.mjs`, `compare-270-p1-seek.mjs`, `compare-270-p1.mjs` mtime 08:56:47; `probe-270-p1-parity.mjs` mtime 08:56:56 — sửa trong D1a, birth 08:51:25).
- **T10 — 1 file:** `round270-t10/wait-threads-270.log` (mtime 09:18:45, birth 08:48:38).
- **T9 daemon log 0 F (1):** `round265-t9/b2-spikes.log` (mtime 09:32:56 trong D1a, birth 08:41:45 — log daemon b2watch append liên tục, 1.234.065 B; caveat như (n)-269).
- Tổng D1a: 9+1 = 10 file.

#### §13.2d. Các điểm cần parent/T10 phán riêng (ngoài đếm 51 F)

- **(1) T4 kit-copy 25 file trong S1:** tính đủ 28 F cho T4 hay coi bulk-copy dựng kit là 1 sự kiện? P3 đếm theo file như mọi đợt trước (269 đếm 4 file T4 riêng lẻ; 268 đếm từng file mjs/script) — parent quyết có gộp không. Nếu gộp 25 file copy thành 1 sự kiện → 51−24 = 27 F → 246.
- **(2) F-270-T56-1:** T56 tự báo (poll2 log mtime 08:51:38 trong S1) — P3 đếm trong 38 F S1; parent phán 1 finding hay 1 file (cùng mẫu F-269-T4-1: 4 file = 1 finding).
- **(3) 4 file daemon-caveat 0 F** (3 log T4 G1 + b2-spikes.log T9 D1a) — nếu parent tính cả 4 → 55 F → 274. P3 đề xuất giữ 0 F theo tiền lệ (n)-269 (daemon-append).
- **(4) T1/T2 tự báo "0 lần ghi trong cửa DECODE" — CHƯA KIỂM Ở 270:** T1/T2 chưa nộp lúc P3 chốt (chỉ T01/T1/T2/T5/T9 đã nộp .done lúc 10:07Z — T1/T2 nộp sau khi P3 quét? Không: T1/T2 đã có .done lúc 10:07Z; P3 chưa đọc LIMITS T1/T2-270 để đối chiếu tự báo — T10/parent đối chiếu; P3 chỉ báo cáo bằng chứng đĩa: T1/T2 có 0 file trong mọi cửa DECODE đợt này (theo quét 09:36:28Z).
- **(5) File của chính P3 trong cửa 0 F theo tiền lệ 266/268/269:** S1 3 file (smoke log + smoke270-run.log + smoke JSON), G1 7 file (smoke JSON biên, early-rate270.log, probe-long log, driver-270.log, early-rate-watcher270-nohup.out, driver-270-nohup.out, smoke log mtime biên), D1a 17 file (driver nohup.out, probe long/a/b/c/d log, long/a/b/c/d JSON, conc270-b/c/d.log, SAMPLER270-ON, early-rate270.log mtime). **Không có thư mục bảo toàn bootXXX/ đợt này** (driver chạy 1 lần duy nhất trên #251, không bị reboot cắt — không có JSON bị supersede).
- **Đề xuất DECODE: 219 → 270 (51 F)** = S1 38 + G1 3 + D1a 10. Nếu parent tính cả 4 daemon-caveat → 55 F → 274. Nếu parent loại toàn bộ G1 → 48 F → 267. Nếu parent gộp 25 file copy-kit T4 thành 1 sự kiện → 27 F → 246. Parent/T10 phán FINAL; P4-270 đối chiếu độc lập.

### §13.3. (Không có tranh chấp S1 ở 270)

- Không có lane nào khác ghi file trong S1 ngoài 38 file §13.2a (đều là kit-setup). Không có tranh chấp mốc S1 như 266 (T01/T2/T56 ghi S1 mở 11:49:20Z). S1 ở đây tính theo cửa smoke thực tế (smoke log + JSON), giống định nghĩa đứng (whole-phase, (n)-268).

## §14. Kit / batch / sự cố

- **Kit:** `~/workspace/goals/capcut-clone-video-editor/hidden_files/round270-p3/` (KHÔNG có thư mục `bootXXX/` — driver chạy 1 lần duy nhất, không cần bảo toàn). File phân tích: final270-out.txt, jlive270-out.txt, pf270-out.txt, extract270-out.txt, analyze270-out.txt, drule270-out.txt, r2p270-out.txt, clamp-scan270-out.txt, flush-pool270-out.txt, longA270-dive-{long,a,b,c,d}.log, longA270-normal-{long,a,b,c,d}-clusters.json, decode-scan270-out.txt, driver-270.log, early-rate270.log, probe-270-longA-normal-*.log, conc270-{b,c,d}.log.
- **BOOT_NUM ĐÚNG đợt này:** smoke BOOT_NUM=251 (JSON bootId/btime khớp #251); driver BOOT_NUM=251 (JSON khớp #251 cả 6 pass) — không còn lỗi nhãn BOOT_NUM như D1a-268.
- **Bài học shell-quoting (nhắc lại từ 266):** mọi Python inline dùng heredoc (`python3 - <<'EOF'`), không dùng `python3 -c "...$s..."`.
- **LỖI RANGE-OFF-BY-ONE (mới — xem §0):** drule270.py + final270.py dùng `range(208, 270)` nên loại 270 khỏi pool — phát hiện khi pool ra 285 file/1.732 rebuild (y hệt 269, "tong rebuild moi dot 270: 0"); đã sửa `range(208, 271)` + chạy lại cả hai (drule 09:53:37Z exit=0, final 09:54:51Z exit=0) với gate-check ngay trước mỗi lần ghi. Số pool/J15/J12/vọt trong LIMITS này là số SAU khi sửa (290 file / 1.765 rebuild). **Bài học đứng: sau mỗi lần dựng kit bằng sed, kiểm pool count (phải tăng +5 file / +33 rebuild so với đợt trước) TRƯỚC khi chạy phân tích; range-end phải = round+1, không phải round.**
- **Reboot #70:** xử lý theo debt note §14-265: reboot xảy ra TRƯỚC khi đợt mở (~7m30s), không ảnh hưởng đo; kiểm lại kit bằng `ls`/`stat` sau khi đợt mở; kiểm lại đường Chrome 1254 (còn nguyên).
- **Quét DECODE:** 1 lần duy nhất (09:36:28Z, 260.070 file, WINDOWS = S1/G1/D1a thật — đã cập nhật từ WINDOWS cũ của 269 trước khi chạy; xem §13.2). Không cần scan-2 (không có hiệu chỉnh cửa sau scan-1 như 266; mtime các file ứng viên đã kiểm lại trực tiếp bằng `stat` — không file nào bị viết lại sau quét).
- **Phân tích chạy 1 lần duy nhất 09:40:39–09:53:02Z sau GO (gate CLEAR), mọi bước exit=0** (jlive, pf, extract, analyze, drule, r2p, final, clamp-scan, flush-pool, dive ×5) — TRỪ drule/final chạy lại sau khi sửa range (xem §0/§14). Không có sự cố đổi tên file như 266 (smoke JSON tên đúng ngay từ đầu).
- **Các điểm nhỏ ghi nhận (không ảnh hưởng verdict):** (1) smoke recCount=len−2 (1.980/1.978) trong khi 5 file còn lại len=recCount+1 (xem §10.9); (2) c ph2 clamp KHAC idx 3295 (dhlr=+1, replay ph≤270,6: 1 — lần đầu >0, xem §10.7); (3) long ph2 playFalse 3 mẫu tại ph 270,53/270,50 — vùng (i) — nhưng (A) chỉ tính ph1 nên không ảnh hưởng verdict (i)=0 (xem §10.1/§10.7); (4) tương quan flush~chromeCpu đổi dấu lần 2 liên tiếp (xem §10.2); (5) cờ decode của T4 lật muộn 40 s so với marker P3 (cải thiện so với 8m44s ở 269, xem §2); (6) checkpoint yên của T4 giữ đủ 90 poll ở cả hai nơi (xem §2); (7) J15 lần đầu trượt trong pool (long #9) + D18 lần đầu trượt + lần đầu vượt 7,5× (xem §10.4).
- **Luồng khác đợt 270 (lúc viết LIMITS ~10:07Z):** T01, T1, T2, T5, T9 đã nộp đủ 3 cờ. Chưa nộp: P1, P2, P4, T4, T56, T7, T8, T10. P4-270 chưa nộp nên chưa đối chiếu DECODE (xem §11.1). T4 poller yên còn sống (poll #90, 10:03:21Z) — yên #134 chưa chốt tới hạn 11:00:00Z (xem §2).
- **Nền (ghi nhận, không phải của P3):** P3 không sửa MEMORY.md/AGENTS.md. Bundle DSS_eF7i.js (đổi từ trước đợt, xem §0) — P1-270 chưa đổi bundle tới lúc chốt.

## §15. Stage — batch phase9-round270-p3 (CHỈ STAGE, KHÔNG PUSH)

- LIMITS này + `.done` (tạo sau lần sửa LIMITS cuối; sửa sau .done thì tạo lại — boot kiểm lại #251 ngay trước khi tạo .done) + paths file.
- File stage (3 file text): `docs/PHASE9_ROUND270_P3_LIMITS.md`, `benchmarks/reverse270/audio-probe-270.mjs`, `apps/web/src/lib/reverseAudio270P3.test.ts`.
- Batch chờ user nhắn "push đi" từ main chat mới đẩy (luật đứng: chỉ stage, không push; không release/tag).

---
*Batch stage / Tổng batch: đợt 270 P3 — 3 file text (LIMITS + probe + test).*
