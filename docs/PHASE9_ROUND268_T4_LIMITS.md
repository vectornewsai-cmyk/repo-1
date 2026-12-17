# T4-268 — Yên #132 + W1 — LIMITS

Đợt 268 mở 17:35:51Z 09/12/2026 (00:35:51 +07 10/12); hạn cứng 20:35:51Z (03:35:51 +07); hạn nộp sớm ~19:35:51Z. Boot lúc mở #242; **4 reboot TRONG đợt: #62, #63, #64, #65** (xem §1). T4 nộp 19:38:43Z — SAU hạn nộp sớm ~19:35:51Z ~3 phút (2 lần runtime restart làm gián đoạn lượt chờ + phải quét lại DECODE sau lỗi regex + sửa 2 lần giờ nộp trong §0 cho khớp đĩa), TRƯỚC hạn cứng 20:35:51Z. Poller KHÔNG resume sau #65 (xem §2.5) — nộp với hồ sơ poller đầy đủ tới poll #73.

## §0. Verdict (parent phán FINAL ở §14.2-268)

- **Yên #132: 0 LƯỢT HỢP LỆ — 0 attempt chạy (gate KHÔNG BAO GIỜ mở).** Nguyên nhân: gate0 không đạt suốt đợt (postboot_exit=1 trên #243/#244/#245 — thiếu libwebkitgtk/gstreamer, dpkg 2 dòng, chưa apt replay, chưa có cờ POSTBOOT_PASS cho boot mới; chỉ #242 có cờ T5); gate A kẹt (load5 2–7, lock vite của T8, blockers 4–6, RAM avail có lúc rơi 716–992 MB < 1024). **Ngân sách 0/3 (không tiêu). Chuỗi lượt hợp lệ GIỮ 0; chuỗi 0-valid 1 → 2. P3' GIỮ 82.**
- **W1-268: 0 cửa (0 attempt → không có cửa W1 nào) — KHÔNG CÓ SỰ KIỆN.** Không file W1-ACTIVE nào từng tồn tại trong đợt (grep poll-t4.log + chain-t4.log = 0; ls 3 đường = không có). **Chuỗi 0-vi-phạm đề xuất GIỮ 0** (parent-266 đã phán GIỮ 0; đợt 268 không thêm vi phạm — parent phán).
- **F-266-T4-2 (trap EXIT exit=0): ĐÃ SỬA GỐC + KIỂM CHỨNG BẰNG THỰC THI — đề xuất ĐÓNG.** Test A/B/C trong kit (`trap-fix-test-268.log`, bằng chứng trong kit — /tmp bị wipe 4 lần trong đợt): (A) rc=0 + JSON partial (passesDone=4/20) → ghi `attempt-killed-$TAG`, KHÔNG ghi attempt-done (count_done không đếm); (B) rc=0 + JSON đủ 20 pass → attempt-done exit=0; (C) rc=2 + JSON partial → attempt-done exit=2 (lỗi thật, vẫn tính ngân sách).
- **F-264-T4-1 (mất log poll): TÁI PHÁT 2 LẦN TRONG CÙNG ĐỢT (ở #63 và #64) — GIỮ MỞ.** i2 mất ~42 poll (#10–#51, boot #243); i4 mất ~11–12 poll (#11–#22, boot #244) — cả hai đều đệm trong LOG_BUF trong lúc marker DECODE bật, chết theo reboot (SIGKILL); phase-gate checkpoint cũng không cứu được vì nó chỉ ghi khi marker sạch (đúng luật không ghi file trong cửa). Đề xuất sửa gốc cho 269: checkpoint buffer poll ra `/var/tmp` (ngoài cây quét repo-1 + hidden_files) mỗi poll — CẦN parent quyết (ghi file ngoài cây quét trong cửa DECODE có tính là vi phạm không).
- **DECODE-268 (quét TẠM THỜI của T4 — P3-268 LIMITS §13.x CHƯA công bố lúc T4 đóng 19:34Z): T4 = 0 file trong mọi cửa; repo-1 = 0 file trong mọi cửa.** Quét 279.116 file (mtime) / 279.118 (birth), rc=0: MW-1 0/0/0; MW-2 P3 2 mtime + 1 birth (smoke); MW-3 P3 3 + 5; MW-4 T56 1 mtime + P3 1 birth; MW-5 P3 16 + 9. **T4 KHÔNG đề xuất số DECODE mới** (cần S1/G1/D1 chính thức của P3 để quy F; T10/parent đối chiếu lại khi P3 nộp). Caveat daemon-append đứng (xem §9).
- **O8 cross-check: T8/T56 CHƯA NỘP lúc T4 đóng — KHÔNG đối chiếu được.** T4 KHÔNG trích số O8 đợt 266 (bài học (p)(2)-266: trích sai đợt).
- **Sổ GIỮ NGUYÊN (không có attempt hợp lệ):** distinct 220/223, occ 349/368, valid_rounds_p3 79; median chain n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, claimed P3' 82, gap 5. Labellag **(b) GIỮ 10**; **Lag5 (b) GIỮ 0**. Seq **307 vẫn MỚI HOÀN TOÀN** (tiềm năng — attempt invalid ở 266 nên chưa ghi sổ; đợt 268 không có attempt nên vẫn chưa ghi).
- **Lỗi của T4 trong đợt (ghi trung thực):** (1) script quét DECODE bị hỏng 1 lần do regex `WINS=\{\}.*` với DOTALL ăn mất phần còn lại của file (quét chạy ra file trống, rc=0 — T4 phát hiện vì output trống, khôi phục từ bản 266 và quét lại đầy đủ, xem §9). (2) Lần đầu đặt WINS quét theo mốc dự kiến trong brief — đã sửa thành placeholder và chỉ điền cửa thật theo marker-watch sau khi P3 chưa công bố (bài học (p)(14)-264). (3) Không lỗi chuẩn bị kit (check-files rc=0 ngay lần đầu — khác 266).
- **Thay đổi file ngoài do tiến trình khác (bằng chứng, KHÔNG phải T4 viết):** `preview.tsx` + `stabilizePreview.ts` đổi lúc 17:43:18Z (sau khi đợt mở) — P1-268 arm work (kèm test `stabilizePreview268P1.test.ts` 17:43:45Z); tree-md5.txt đã cập nhật theo (xem §2.6).

## §1. Boot — thời gian đo + boot_id

- **#242:** btime **1796837706** = 17:35:06Z, boot_id `b062a815-f7c5-41fe-a1a7-28f72747e7d8` (khớp brief; kiểm trực tiếp `/proc/stat` + `boot_id` lúc 17:41Z). Sống ~17:35:06Z → ~17:52:26Z (giờ mới). **Chết theo reboot #62, TRONG đợt.** Reboot #61 xảy ra ~45 s TRƯỚC khi đợt mở (17:35:06Z vs mở 17:35:51Z) — #61 không thuộc đợt 268.
- **#243:** btime **1796838746** = 17:52:26Z (giờ mới), boot_id `ece0fe8-2f72-4a80-8bfe-e564ed4eb88f`. Sống ~17:52:26Z → ~18:25:14Z (giờ mới). **Chết theo reboot #63, TRONG đợt.** Lệch đồng hồ #242→#243: poll #9 cuối trên #242 ghi 17:52:46Z (giờ cũ) vs btime mới 17:52:26Z → đồng hồ cũ NHANH hơn ~20 s (+ khoảng trống chưa đo; ước tính ~20–25 s).
- **#244:** btime **1796840714** = 18:25:14Z (giờ mới), boot_id `e2b6becf-568f-4d09-becc-7d4a8ee65a2b`. Sống ~18:25:14Z → ~18:36:22Z (giờ mới). **Chết theo reboot #64, TRONG đợt.** Lệch #243→#244: marker-watch PRESENT cuối giờ cũ 18:36:42Z vs btime mới 18:36:22Z → cũ nhanh hơn ~20 s (+ khoảng trống; ước tính ~20 s).
- **#245:** btime **1796841382** = 18:36:22Z (giờ mới), boot_id `b7c32f06-5bfb-4639-8caf-2b2a8c5cbb52`. Sống ~18:36:22Z → ~19:26:23Z (giờ mới). **Chết theo reboot #65, TRONG đợt (sau GO DECODE 19:12:00Z, trước FREEZE 19:35:51Z).** Lệch #244→#245 chưa đo chính xác (cần đối chiếu marker-watch + driver log theo từng boot — T4 không suy ra từ 1 mốc).
- **#246:** btime **1796844383** = 19:26:23Z (giờ mới), boot_id `71f03a97-180d-4196-a33b-d688baac104f`. Đang sống lúc T4 đóng (~19:34Z). Chưa có apt replay (dpkg 2 dòng, apt=0), chưa có cờ POSTBOOT_PASS cho boot này.
- **Kernel GIỮ 7.0.0-56-generic cả 5 boot.** **/tmp BỊ WIPE 4 lần trong đợt (#62, #63, #64, #65)** — tổng wipe 8 (cuối 266) → **12**. Bằng chứng test trap F-266-T4-2 giữ trong kit (`trap-fix-test-268.log`), không chỉ /tmp.
- **dpkg.log:** 1.569 (trên #242, replay xong) → **2 (sau mỗi reboot #62/#63/#64/#65, chưa replay lại)**. Trên #245 suốt poll #10–#73: dpkg 2 dòng, apt=0, postboot_exit=1 — replay chưa chạy (watcher của T56 chưa relaunch xong hoặc chưa tới lượt; T56-268 phán).
- **Reboot #62/#63/#64/#65 CHƯA được parent phán THẬT/KHÔNG** (T01-268 đã nộp — T4 chưa đọc nội dung survey lúc đóng; xem §10).

## §2. Poller — 5 instance, 4 lần reboot giết, 0 lần mở gate

### §2.1. Lịch sử instance (từ poll-t4.log — nguồn chính)

| Inst | PID | Start (resume) | Poll | Kết thúc |
|---|---|---|---|---|
| i1 | 79052 | 17:46:41Z | #1–#9 (boot #242) | Chết theo #62 ~17:52:26Z (giờ mới) |
| i2 | 2602 | 17:54:21Z, POLL_RESUME=9 | #10–#~51 (boot #243, ĐỆM, MẤT) | Chết theo #63 ~18:25:14Z (giờ mới) |
| i4 | 2457 | 18:27:41Z, POLL_RESUME=9 | #10 (boot #244, flush); #11–#~22 (ĐỆM, MẤT) | Chết theo #64 ~18:36:22Z (giờ mới) |
| i5 | 4106 | 18:39:33Z, POLL_RESUME=10 | #11–#73 (boot #245, flush đầy đủ sau GO) | Chết theo #65 ~19:26:23Z (giờ mới) |
| (không resume sau #65 — xem §2.5) |

- **Monitor:** 79784 (i1/i2) → 2697 (i4) → 4207 (i5); mỗi thời điểm đúng 1 monitor (kiểm bằng pgrep `^bash monitor-268\.sh$`); **không double-monitor đợt này** (khác 265/266). Monitor log trống (không lần restart nào — mọi resume đều là T4 resume tay; monitor chỉ canh).
- **Poll đã flush trên đĩa: 73 poll chính** (#1–#9 trên #242; #10 trên #244; #11–#73 trên #245). Đếm theo (số, boot) — số poll TRÙNG nhau giữa các boot (i2 #10–#51 trên #243 đã mất; i4 #11–#22 trên #244 đã mất; i5 #11–#73 trên #245 còn đủ).
- **Gate mở: 0 lần.** Gate A kẹt suốt đợt (xem §2.2); gate0 không đạt trên #243/#244/#245 (xem §2.3).
- **Phase-gate checkpoint:** 30 dòng (poll #1–#7 + #9 trên #242; #10 trên #244; #54–#73 trên #245 — chỉ ghi khi marker sạch).

### §2.2. Gate A kẹt — vì sao cửa không mở

- **Load:** load1 2,97–8,00; load5 1,59–7,00 trong các poll đã flush. Load5 KHÔNG BAO GIỜ < 2 khi các điều kiện khác đủ (poll #10: load5 1,59 NHƯNG gate0 không đạt + apt=1; các poll sau GO: load5 4,14–7,00).
- **Lock vite của T8:** `co:thread=t8-round268 pid=170388 port=5390` (poll #8–#9, boot #242) → `pid=21484 port=5490` (poll #67–#73, boot #245). Lock KHÔNG BAO GIỜ sạch trong các poll đã flush (chỉ poll #10 là `stale-boot` — lock cũ chết theo reboot, nhưng lúc đó gate0 không đạt).
- **Blockers:** 0 ở poll #1–#10 (trừ poll #8–#9: 4–5 do T8 vite/webkit) → 4–6 sau GO (T8 vite + webkit; 18 file `blockers-ps-*.txt` + 18 `blockers-list-*.txt` đã lưu).
- **RAM avail:** 716–3.097 MB; có lúc rơi 716 MB (poll #68) và 992 MB (poll #73) < 1.024 — gate RAM không đạt ở 2 poll cuối; các poll khác RAM đủ nhưng load/lock/blockers/gate0 kẹt.
- **Cây:** tree=YES suốt đợt (preview.tsx md5=6b1aec47 == tree-md5.txt đã cập nhật — xem §2.6).

### §2.3. Gate 0 — postboot / T5 / dpkg

- **#242:** t5flag=PASS từ poll #8 (cờ `round268-t56/POSTBOOT_PASS-b062a815`, T56 viết sau khi poll #7); trước đó gate0=T4-check-only (postboot_exit=0). **#242 là boot duy nhất trong đợt có cờ T5.**
- **#243/#244/#245:** t5flag=chua-co suốt; postboot_exit=1 (thiếu libwebkitgtk/gstreamer — check-only chạy mỗi 4 poll, FAIL); gate0=khong-dat suốt. **#246 (lúc đóng): chưa có cờ, dpkg 2 dòng, apt=0.**
- **dpkg.log:** 1.569 trên #242 → 2 sau mỗi reboot; chưa replay lại trên #243/#244/#245/#246 lúc T4 đóng. **POSTBOOT #242 = PASS (cờ T56, chưa FINAL — T5-269/T56-269 phán khi #242 đã chết); POSTBOOT #243/#244/#245: chưa có cờ (T5-269/T56-269 phán).**

### §2.4. F-264-T4-1 — TÁI PHÁT 2 LẦN TRONG CÙNG ĐỢT (GIỮ MỞ)

- **Lần 1 (reboot #63): i2 mất ~42 poll.** i2 start ~17:54:21Z (giờ #243), poll #10 chạy ngay, sau đó mỗi 45 s; marker DECODE bật liên tục (MW-3, PRESENT 17:57:46Z–18:27:01Z theo marker-watch) nên mọi dòng log đệm trong LOG_BUF; reboot #63 (~18:25:14Z giờ mới ≈ 18:25:34Z giờ #243) giết i2 bằng SIGKILL → buffer mất. Ước tính: (18:25:34 − 17:54:21) = 1.873 s / 45 s ≈ 41,6 → **42 poll (#10–#51 trên #243)**. Số chính xác KHÔNG xác minh được (không còn dấu vết nào trên đĩa).
- **Lần 2 (reboot #64): i4 mất ~11–12 poll.** i4 poll #10 flush được (18:27:41Z, marker CLEAR trong khe 18:27:01Z–18:28:01Z); marker bật lại 18:28:01Z (MW-4) nên poll #11 (~18:28:26Z) trở đi đệm; reboot #64 (~18:36:22Z giờ mới ≈ 18:36:42Z giờ #244) giết i4 → buffer mất. Ước tính: (18:36:42 − 18:28:26) = 496 s / 45 s ≈ 11,0 → **11 poll (#11–#21 trên #244), có thể 12 (#22 lúc 18:36:41Z nếu kịp chạy)**.
- **Bằng chứng marker bật (độc lập):** `round268-t9/marker-watch.log` (20 s/poll): PRESENT 17:57:46Z–18:27:01Z (MW-3) và PRESENT 18:28:01Z–18:37:38Z (MW-4) — khớp đúng 2 khoảng mất poll. Phase-gate checkpoint cũng dừng ở #10 trong cả 2 khoảng (chỉ ghi khi marker sạch).
- **Tổng mất đợt 268: ~53–54 poll (ước tính). Không đề xuất đóng F-264-T4-1.** Đề xuất sửa gốc cho 269 (xem §0): checkpoint buffer ra `/var/tmp` mỗi poll — cần parent quyết.
- **Không mất thêm poll nào ở #62/#65:** #62 giết i1 sau poll #9 đã flush (marker CLEAR lúc đó); #65 giết i5 sau poll #73 đã flush (marker CLEAR từ GO 19:12:00Z).

### §2.5. Không resume poller sau reboot #65 (quyết của T4 lúc 19:30Z)

- Lúc phát hiện #65 (19:27:46Z), FREEZE 19:35:51Z chỉ còn ~8 phút; gate KHÔNG THỂ mở (gate0 không đạt: postboot_exit=1, dpkg 2, chưa replay, chưa cờ T5 cho #246; load5 ~4–6, lock T8 còn, blockers 4–6). Resume poller chỉ để chạy thêm <8 phút rồi T4 nộp — mọi attempt (nếu có, gần như không thể) sau lúc nộp sẽ không được ghi trong LIMITS này. T4 quyết định DỪNG poller tại poll #73 (poller chết theo #65, không resume; monitor cũng không restart) và nộp hồ sơ đầy đủ tới #73. Hạn cứng 20:35:51Z vẫn được tôn trọng (poller deadline 20:00:00Z không còn ý nghĩa sau quyết này — ghi rõ để T10/parent không chờ thêm poll).

### §2.6. tree-md5 cập nhật (preview.tsx đổi sau khi đợt mở)

- `preview.tsx` md5 **35acf423 → 6b1aec47**; `stabilizePreview.ts` md5 **bd3506b5 → 0592855a**; cả hai mtime **17:43:18Z** (sau khi đợt mở 17:35:51Z) — P1-268 arm work (kèm test `stabilizePreview268P1.test.ts` mtime 17:43:45Z). `tree-md5.txt` trong kit đã cập nhật 35acf423 → **6b1aec47** lúc setup (~17:47Z); `check-files-268.sh setup` chạy lại **rc=0, DU FILE** sau cập nhật. Gate (0e) dùng giá trị mới suốt đợt (tree=YES mọi poll). Caveat: nếu P1 đổi preview.tsx nữa sau lúc T4 đóng, gate (0e) sẽ fail ở 269 (check-files fail → poller exit 13, không tiêu ngân sách — theo quyết 158).

## §3–§5. Attempt — KHÔNG CÓ ATTEMPT NÀO (gate không mở)

- Không có attempt1/2/3. Không file `attempt-done-*`, `attempt-killed-*`, `marker-t4-*`, `ps-before/after-t4-*`, `run-webkit-t4-*.log`, `classb-t4-*`, `analyze-t4-attempt*` nào trong kit 268. Không chạy `distinct-seq-268.py` / `build-median-chain-268.py` (chỉ chạy khi có attempt hợp lệ).
- Không có W1-ACTIVE nào được tạo (grep poll-t4.log + chain-t4.log = 0).

## §6. Sổ + median chain (GIỮ NGUYÊN — không có attempt hợp lệ)

- Ledger `round268-t4/distinct-seq-ledger.json` (= bản 266): seen_c2 223, seen_dat **220**, occ_dat **349**, occ_total **368**, valid_rounds_p3 **79**.
- Seq (c2) đợt này: không có (0 attempt). Seq **307 vẫn MỚI HOÀN TOÀN** (chưa ghi sổ; kiểm lại ở 269 nếu attempt hợp lệ có (c2)).
- Median chain neo: n_valid **66**, mean **48,3258**, min 39,0, max 60,0, over60 0, claimed P3' **82**, gap 5. Script `build-median-chain-268.py` đã sửa cho 269 (base P3' 82 đầu đợt 267 + số lượt hợp lệ đợt 267–268; range 128–269).
- **Chuỗi (đóng với 0 lượt hợp lệ):** chuỗi lượt hợp lệ **GIỮ 0**; chuỗi 0-valid **1 → 2**; P3' **GIỮ 82**.

## §7. Labellag — (b) GIỮ 10, lag5 GIỮ 0

- Không có attempt nên không có số labellag mới. **(b) GIỮ 10; Lag5 (b) GIỮ 0.**

## §8. W1 — 0 cửa, KHÔNG CÓ SỰ KIỆN

- **W1-268: 0 cửa.** Không attempt nào chạy → không cửa W1 nào mở → không có lần ghi file nào trong cửa (không thể có). T4 tự kiểm: 0 lần "W1-ACTIVE tao" trong poll-t4.log + chain-t4.log; 0 file W1-ACTIVE tại cả 3 đường lúc đóng (19:3xZ).
- **b2watch gate của T9:** không có cửa W1 nào để gate kiểm chứng đợt này (khác 266: 3/3 cửa, 81 poll bị chặn). T9-268 LIMITS chưa nộp lúc T4 đóng — T4 không trích trạng thái gate b2watch đợt 268 (chỉ ghi: gate đã triển khai từ 266 và kiểm chứng có hiệu lực 3/3 cửa ở 266).
- **Chuỗi 0-vi-phạm đề xuất GIỮ 0** (parent-266 đã phán GIỮ 0 sau F-266-P2-1 + F-266-T9-1 TÍNH; đợt 268 không thêm vi phạm). Parent phán FINAL.

## §9. DECODE — quét TẠM THỜI của T4 (P3-268 §13.x chưa công bố)

### §9.1. Cửa tạm thời (theo marker-watch.log của T9 — 20 s/poll)

P3-268 LIMITS §13.x CHƯA công bố lúc T4 quét (19:31Z), nên T4 dùng 5 khoảng marker PRESENT làm cửa tạm thời (ký hiệu MW). Các khoảng trộn đồng hồ 4 boot (#242–#245, lệch ~20–40 s) — file ở giây biên có thể gán sai khoảng; T10/parent đối chiếu lại khi P3 công bố S1/G1/D1 chính thức.

- **MW-1 [17:52:08Z, 17:52:28Z]** 20 s (PRESENT ngắn — smoke?).
- **MW-2 [17:55:06Z, 17:57:26Z]** 140 s.
- **MW-3 [17:57:46Z, 18:27:01Z]** ~29 phút (chứa reboot #63 18:25:14Z giờ mới; marker PRESENT xuyên reboot — file marker tồn tại qua reboot, P3 restart driver và giữ marker).
- **MW-4 [18:28:01Z, 18:37:38Z]** ~9,6 phút (chứa reboot #64 18:36:22Z giờ mới).
- **MW-5 [18:38:18Z, 19:11:40Z]** ~33 phút (theo marker-watch CLEAR 19:11:40Z; poller DONG 19:12:00Z — lệch 20 s do cadence poll 45 s vs marker-watch 20 s). Driver P3: long OK ~18:42Z, a OK 18:48:47Z, b OK 18:56:41Z, c OK 19:04:35Z, d JSON 19:10Z (theo `driver-268.log` + JSON mtime) — GO trong (19:11:40Z, 19:12:00Z].
- Poller tự ghi 2 cửa DECODE-WINDOW (độ phân giải 45 s): [17:52:01Z, 17:52:46Z] (chỉ bắt được MW-1 do poll thưa + marker nhấp nháy) và [18:39:33Z, 19:12:00Z] (MW-5, dài ~1.947 s theo poll).

### §9.2. Quét độc lập của T4 (scan-windows-268.py, WINS tạm thời theo §9.1)

- Quét 279.116 file (mtime) / 279.118 (birth), rc=0, stderr trống; output `scan-windows-268-out.txt`.
- **MW-1:** mtime repo-1 = 0; hidden (trừ round268-t4) = 0; birth = 0. **0 file.**
- **MW-2:** mtime hidden (trừ T4) = 2 (P3 smoke log + smoke JSON); birth = 1 (P3 smoke JSON). Toàn P3.
- **MW-3:** mtime hidden (trừ T4) = 3 (P3 `early-rate-watcher268-nohup.out`, `early-rate268.log`, `SAMPLER268-ON`); birth = 5 (P3 long JSON, probe a log, probe a JSON, probe b log, `SAMPLER268-ON`). Toàn P3.
- **MW-4:** mtime hidden (trừ T4) = 1 (T56 `replay-watch-268-spawn.log`); birth = 1 (P3 `conc268-long.log`). P3 + T56.
- **MW-5:** mtime hidden (trừ T4) = 16 (toàn P3: driver log, probe long/a/b/c/d log, JSON long/a/b/c/d, conc long/a/b/c/d log); birth = 9 (toàn P3).
- **Repo-1: 0 file đổi trong mọi cửa** (theo cả hai quét). **T4: 0 file trong mọi cửa** (không file nào của round268-t4 trong bất kỳ danh sách mtime/birth nào; blockers-ps/list + postboot gate0wait đều ghi sau GO 19:12:00Z).
- **T4 KHÔNG đề xuất số DECODE mới** — cần S1/G1/D1 chính thức của P3 để quy F (đặc biệt: file T56 trong MW-4 và file P3 trong MW-2/MW-3 thuộc cửa nào — S1 hay G1 hay D1 — chỉ P3 phán được). T10/parent đối chiếu lại khi P3 nộp.
- **Caveat daemon-append đứng (bài học (7)-264):** `b2-spikes.log`, `ram-sampler.log`, `marker-watch.log` của T9 + `poll-t4.log` của T4 ghi liên tục qua các cửa nhưng thoát quét mtime (mtime cuối sau cửa) — ghi nhận bỏ sót, KHÔNG cộng F (trạng thái F các nhóm không đổi — parent phán nếu tính khác).
- **Lỗi quét của T4 (ghi trung thực):** lần quét đầu hỏng do regex `WINS=\{\}.*` với DOTALL ăn mất phần còn lại của script (quét chạy ra file trống, rc=0); T4 phát hiện vì output trống, khôi phục script từ bản 266, đặt WINS lại đúng phạm vi 1 dòng và quét lại đầy đủ (279.116 file, rc=0). File output trống đã bị ghi đè bằng kết quả quét lại.

## §10. Đối chiếu chéo (các luồng đã nộp — T4 chỉ trích, không phán thay)

- **T1-268 / T2-268 / T7-268 / T01-268: ĐÃ NỘP đủ 3 cờ** (LIMITS + .done trong docs/ lúc T4 đóng). T4 chưa đọc nội dung các LIMITS này — không trích số (tránh trích sai như (p)(2)-266).
- **P3-268 / P1-268 / P2-268 / P4-268 / T8-268 / T9-268 / T5-268 / T56-268: CHƯA NỘP lúc T4 đóng (19:37Z).** Đặc biệt: P3 chưa công bố cửa DECODE §13.x (xem §9); T8/T56 chưa công bố O8 (xem §11); T9 chưa công bố trạng thái gate b2watch/daemon (xem §8); T5/T56 chưa công bố Replay/POSTBOOT/Pin/RAM-min/B2 cho các boot #242–#245.
- **T10-268 (closer):** chưa nộp lúc T4 đóng.

## §11. POSTBOOT / (m) / ENOSPC / Replay / CA / O8 / (A) — tổng hợp (owner: T2/T5/T56/T7/T9; T4 chỉ trích)

- **Replay:** #242: dpkg 1.569 lúc T4 đo (replay xong trên #242 — T5-269/T56-269 phán FINAL). #243/#244/#245: dpkg 2 dòng, chưa replay lúc T4 đóng — T5-269/T56-269 phán. **POSTBOOT:** #242 PASS (cờ T56 `POSTBOOT_PASS-b062a815`, chưa FINAL); #243/#244/#245/#246: chưa có cờ (postboot_exit=1 suốt poll trên #243/#244/#245).
- **(m) / ENOSPC / OUTAGE:** T2-268 đã nộp — T4 chưa đọc nội dung, không trích số.
- **CA:** T7-268 đã nộp — T4 chưa đọc nội dung, không trích số. (Neo 266: CA #98 KHÔNG TÍNH (cf 14 s); F-218 50 → 51; (c2) GIỮ 12; worker đổi muộn 10 lần liên tiếp #89–#98 — parent-266 đã phán.)
- **O8: CHƯA CÓ SỐ ĐỢT 268** (T8/T56 chưa nộp). T4 KHÔNG trích số đợt 266 làm số đợt 268.
- **(A) / sampler v2:** P3-268 chưa nộp — chưa có số.

## §12. F mới + F cũ liên quan

- **F-266-T4-2 (trap EXIT exit=0): ĐÃ SỬA GỐC + KIỂM CHỨNG BẰNG THỰC THI — đề xuất ĐÓNG.** Sửa trong `run-attempt-268.sh` `write_attempt_done()`: nếu rc=0 NHƯNG JSON có `partial=true` (passesDone<20) → ghi `attempt-killed-$TAG` thay vì `attempt-done-$TAG` (count_done đếm `attempt-done-*` nên attempt bị reboot giết KHÔNG tính ngân sách — quyết P1 parent đợt 144). Test A/B/C trong kit (`trap-fix-test-268.log`): A (rc=0 + partial 4/20) → attempt-killed, không attempt-done; B (rc=0 + đủ 20) → attempt-done exit=0; C (rc=2 + partial) → attempt-done exit=2. Parent phán ĐÓNG/KHÔNG.
- **F-264-T4-1 (mất log poll): TÁI PHÁT 2 LẦN Ở #63 + #64 — GIỮ MỞ, không đề xuất đóng.** Xem §2.4. Đề xuất sửa gốc cho 269: checkpoint buffer poll ra `/var/tmp` mỗi poll (cần parent quyết).
- **F-146-T4-1 (tickCost median > 60):** 0 attempt đợt này — không ghi nhận thêm vi phạm.
- **F-266-P2-1 / F-266-T9-1 (W1-266):** parent-266 đã phán TÍNH cả hai; chuỗi 0-vi-phạm GIỮ 0. Đợt 268 không thêm vi phạm W1 (0 cửa).

## §13. Gate log (tóm tắt)

- `gate268.sh` CLEAR 6/6 trước khi start poller (17:46:31Z) và trước mỗi resume (i2/i4/i5 — marker CLEAR lúc resume; i5 resume lúc marker PRESENT lại sau đó 18:38:03Z — poller đệm log theo luật, không ghi file trong cửa).
- WINS quét DECODE tạm thời theo marker-watch (MW-1–MW-5, xem §9.1); W1 không có cửa nên không quét W1.
- `scan-windows-268.py` WINS = MW-1 ('2026-12-09T17:52:08Z','2026-12-09T17:52:28Z'), MW-2 ('2026-12-09T17:55:06Z','2026-12-09T17:57:26Z'), MW-3 ('2026-12-09T17:57:46Z','2026-12-09T18:27:01Z'), MW-4 ('2026-12-09T18:28:01Z','2026-12-09T18:37:38Z'), MW-5 ('2026-12-09T18:38:18Z','2026-12-09T19:11:40Z').
- Poller dừng ở poll #73 (chết theo #65 ~19:26:23Z giờ mới; không resume — xem §2.5). Monitor dừng cùng #65. Không còn process T4 nào chạy lúc nộp (trừ session này).

## §14. Neo cho T4-269

- **Yên #132: 0 lượt hợp lệ.** Chuỗi lượt hợp lệ **GIỮ 0**; chuỗi 0-valid **1 → 2**; P3' **GIỮ 82**.
- **Sổ:** distinct 220/223, occ 349/368, valid_rounds_p3 79. **Median chain:** n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, claimed P3' 82, gap 5. **Labellag (b) GIỮ 10; Lag5 (b) GIỮ 0.** Seq **307 MỚI** (tiềm năng — chưa ghi sổ; kiểm lại ở 269 nếu attempt hợp lệ có (c2)).
- **Boot lúc mở 269 (dự kiến): #246** (btime 1796844383 = 19:26:23Z giờ mới, boot_id 71f03a97) — **chưa có apt replay, chưa có POSTBOOT_PASS**; T4-269 PHẢI kiểm postboot/replay trên #246 trước khi gate mở (gate0 sẽ fail tới khi T56 replay xong + T5/T56 viết cờ). Nếu #246 cũng chết sớm như #243/#244/#245, cân nhắc nộp sớm với 0 attempt thay vì chờ gate.
- **F mở chuyển sang 269:** F-264-T4-1 (mất log poll — đề xuất checkpoint ra /var/tmp, cần parent quyết); F-266-T4-2 (chờ parent phán ĐÓNG — đã sửa gốc + kiểm chứng); F-266-P2-1/F-266-T9-1 đã phán TÍNH (chuỗi 0-vi-phạm GIỮ 0).
- **(q) parent-266 = 67** (neo cuối); (q) parent-268 chờ parent đóng đợt này.
- **DECODE-269:** cửa thật chờ P3-269 LIMITS §13.x — KHÔNG dùng mốc dự kiến trong brief hay khoảng MW tạm thời làm cửa quét chính thức (bài học (p)(14)-264). Nếu P3 chưa nộp lúc T4 cần quét, dùng marker-watch làm tạm thời và ghi rõ là tạm thời như đợt 268.
- **W1-269:** 0 cửa ở 268 vì 0 attempt — gate b2watch của T9 chưa được kiểm chứng thêm đợt này; tiếp tục đối chiếu marker-watch.log + b2-spikes.log khi có W1; **gate-check NGAY TRƯỚC khi viết LIMITS/.done/paths** (bài học F-266-P2-1).
- **Chuỗi 0-vi-phạm GIỮ 0** (đề xuất — parent phán ở §14.2-268).
- **Reboot:** 4 reboot trong đợt 268 (#62–#65) sau 2 reboot đợt 266 (#59/#60) — máy đang reboot ~1 lần/30–40 phút; T4-269 chuẩn bị tinh thần resume nhiều lần + mất poll đệm nếu DECODE đang bật.

## §15. Vận hành / bài học

1. **Regex thay WINS bằng DOTALL ăn cả file.** `re.sub(r"WINS=\{\}.*", ..., flags=re.S)` khớp tới cuối file (không chỉ 1 dòng) → script quét mất thân, chạy ra output trống với rc=0. Bài học: thay theo dòng (split lines, chỉ sửa dòng bắt đầu `WINS=`), và LUÔN kiểm output quét có dòng `tong file quet` trước khi tin rc=0.
2. **Mất poll đệm khi reboot trong lúc DECODE bật là lỗi hệ thống, không phải lỗi thao tác.** i2/i4 không làm sai gì — luật hợp nhất §7.2 cấm ghi file trong cửa, nên buffer chỉ nằm trong RAM và SIGKILL lấy đi tất cả. Sửa gốc duy nhất không vi phạm luật là checkpoint ra ngoài cây quét (`/var/tmp`) — cần parent quyết, T4 không tự đổi luật giữa đợt.
3. **Bằng chứng chỉ ở /tmp sẽ mất khi reboot (lần thứ 9–12 trong đợt này).** Test trap F-266-T4-2 được tee thẳng vào kit (`trap-fix-test-268.log`) nên còn nguyên sau 4 lần wipe. Từ nay: mọi bằng chứng kiểm chứng thực thi phải ở trong kit, không chỉ /tmp (đã ghi ở 266 §15(5) — đợt này làm đúng).
4. **Không resume poller sau reboot sát FREEZE là quyết đúng khi gate không thể mở.** Resume chỉ để chạy vài poll rồi nộp sẽ để lại attempt (nếu có) không được ghi; dừng tại poll cuối đã flush cho hồ sơ đầy đủ, khép kín.
5. **tree-md5 phải cập nhật ngay khi cây đổi sau khi đợt mở.** P1 đổi preview.tsx/stabilizePreview.ts lúc 17:43:18Z (sau mở đợt 8 phút); T4 cập nhật tree-md5.txt lúc setup và check-files rc=0 ngay lần đầu (khác 266: check-files FAIL 2 lần do kit).
6. **Đồng hồ lệch ~20 s giữa các boot liên tiếp** (#242→#243, #243→#244 đều ~20 s) — mọi mốc giờ sát reboot phải ghi rõ theo đồng hồ nào; quét DECODE/W1 ở giây biên có thể gán sai khoảng khi trộn đồng hồ (xem §9.1).
7. **Monitor không restart lần nào đợt này** (log trống) — mọi resume đều do T4 làm tay sau khi phát hiện reboot qua kiểm đĩa; monitor chỉ có ích khi poller chết sớm KHÔNG do reboot (verdict đã có trong log thì không restart — F-246-T4-20).

## §16. Phạm vi đo

- **Thời gian đo:** Yên #132 đo trên boot #245 (không attempt nào chạy — gate không mở); poller chạy 17:46:41Z–19:26:40Z qua 5 boot (#242 → #243 → #244 → #245 → #246); quét DECODE chạy 19:29–19:31Z (sau GO 19:12:00Z).
- **Boot lúc viết LIMITS:** #246 (btime 1796844383 = 19:26:23Z giờ mới, boot_id 71f03a97 — kiểm trực tiếp trước khi viết). Không có reboot #66 tới lúc nộp (xác nhận bằng btime/boot_id không đổi trong các lần kiểm 19:27–19:37Z).
- **File stage (batch phase9-round268-t4):** LIMITS này + `.done` (tạo SAU lần sửa LIMITS cuối) + paths file. Chỉ stage, KHÔNG push; không release/tag.
- **Kit:** `~/workspace/goals/capcut-clone-video-editor/hidden_files/round268-t4/` (poll-t4.log, poll-test-268.log, chain-t4.log, phase-gate-268.log, scan-windows-268-out.txt, distinct-seq-ledger.json, trap-fix-test-268.log, poll-wait-t4-268.sh, monitor-268.sh, gate268.sh, run-attempt-268.sh (đã sửa trap F-266-T4-2), run-analyzers-268.sh, check-files-268.sh, scan-windows-268.py, build-median-chain-268.py, distinct-seq-268.py).

---
*Batch stage / Tổng batch: đợt 268 T4 — 3 file text (LIMITS + .done + paths).*
