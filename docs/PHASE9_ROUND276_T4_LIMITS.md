# T4-276 — Yên #140 + W1 + DECODE — LIMITS

Đợt 276 mở 11:35:51Z 11/12/2026; FREEZE ~13:35:51Z; hạn cứng 14:35:51Z. Poller deadline gốc 14:00:00Z, kéo 1 lần tới 14:15:00Z sau reboot #83 (xem §2).
Boot lúc mở #263 (btime 11:30:26Z, boot_id `1dedbcc6-6fa4-4524-b496-597a6d432450`, kiểm trực tiếp). **Reboot #83 lúc 13:10:24Z → boot #264 (`9ce9044c-dedf-496c-8736-857765cdcf67`)**, sau DECODE GO, trước khi gate yên mở lần nào.

## §0. Verdict (parent phán FINAL)

- **Yên #140: 0 ATTEMPT — 0 LƯỢT HỢP LỆ, không có số tickCost đợt này.** Gate không mở lần nào trong 208 poll: trên #263 gate0 không đạt suốt (POSTBOOT #263 FAIL — thiếu libEGL.so.1 + 4 package, check-only exit=1 mọi lần kiểm, khớp T56-276; không cờ POSTBOOT_PASS); sau reboot #83, trên #264 check-only PASS từ poll #141 (13:24:29Z, gate0=T4-check-only) nhưng gate A RAM không đạt lần nào nữa (RAMavail 441–770 MB < bar 1.024 MB từ poll #141 tới hết hạn 14:15Z; poll cuối #208 RAM 525 MB). Đây KHÔNG phải attempt INVALID tickCost — không attempt nào chạy, nên chuỗi 12/12 attempt vượt bar 60 ms của 272–275 không thêm mẫu; quyết bar tickCost vẫn chờ parent/T10, T4 không tự đổi bar. P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; chuỗi 0-valid 9 → 10 (đợt 0-valid thứ 8 liên tiếp sau #133–#139, nguyên nhân đợt này là gate/infra, không phải tickCost); sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ (n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN.
- **W1-276: 0 CỬA — 0 SPIKE trong cửa (T4 phán FINAL theo tiêu chí spike; không cửa nào mở nên không có spike-trong-cửa và không có ứng viên ghi-trong-cửa).** b2-spikes.log dùng chung (round265-t9): 0 dòng GATE-SUPPRESSED mới trong đợt (dòng cuối vẫn 09:48:27Z của đợt 275) — tổng suppressed GIỮ 143. Spike ngoài cửa vẫn có (vd 12:44Z trên #263) nhưng ngoài mọi cửa W1 (không cửa) nên không tính. Chuỗi 0-vi-phạm: đợt này 0 vi phạm kỷ luật W1 ghi nhận được; chuỗi lên 0 → 1 hay GIỮ 0 thuộc parent phán (đợt không cửa — tiền lệ đợt 0-cửa cần parent xác nhận).
- **DECODE-276: cửa liên tục 11:45:48Z–12:22:19Z (S1 theo marker), GO 12:22:19Z, không reboot trong cửa.** Quét độc lập của T4 (301.188 file, rc=0, stderr rỗng) khớp P3-276: repo-1 **0 file** mọi cửa; T4 **0 file** mọi cửa. S1 mtime hidden = **39 file, toàn bộ của P1** (run-Q rep1: log + 32 .rgb/.rgb-raw + results JSON + merge/compare/exptraj logs, ghi kéo dài tới ~11:46:24Z, ~36 s trong S1); birth S1 = 39 (38 P1 + T7 waiter caveat daemon). G1: 2 file P3. D1a: mtime 15 (13 P3 thiết bị đo + T9 early-rate append daemon + T7 waiter append daemon), birth 15 toàn P3. **Đề xuất T4 khớp P3: DECODE 299 → 338 nếu tính 39 F theo file; 300 nếu tính 1 F theo chuỗi lệnh; 299 nếu caveat lệnh-đang-bay — parent quyết FINAL.** P1 đã tự báo ứng viên này trong LIMITS của mình (§7 theo trích dẫn grep của T4).
- **tree-md5: preview.tsx đổi fc77a247 → 230e9209 lúc 11:41:43Z** (trước DECODE, trong lúc P1 làm việc); T4 cập nhật tree-md5.txt = 230e9209 lúc 11:44:25Z (gate CLEAR) và tree=YES ở 204/208 poll (4 poll MD5-KHAC #6–#9 trước khi cập nhật). Kiểm lại 14:16Z: preview.tsx vẫn 230e9209.

## §1. Boot

- **#263:** btime 11:30:26Z, boot_id `1dedbcc6-…`; chết theo **reboot #83 13:10:24Z** (sống 5.998 s), sau DECODE GO (12:22:19Z), trong lúc poller đang chờ gate0. Poller i1 + monitor i1 chết theo reboot.
- **#264:** btime 13:10:24Z, boot_id `9ce9044c-dedf-496c-8736-857765cdcf67` (kiểm trực tiếp 13:11:29Z). Poller resume i2 POLL_RESUME=123 lúc 13:11:38Z (checkpoint persistent nguyên vẹn: 123 poll đầu còn đủ); monitor khởi động lại 13:11:49Z (log ra ~/.cache). Replay apt trên #264: dpkg_lines 2 → 73 (poll #136) → 1.449 (#139) → 1.569 (#141, 13:24:29Z) và check-only PASS từ poll #141.
- POSTBOOT #263 FAIL / #262 PASS FINAL thuộc T56-276; T4 chỉ ghi gate0 quan sát được: t5flag=chua-co suốt 208 poll, gate0 dựa check-only của T4 (exit=1 trên #263, exit=0 trên #264 từ poll #141).

## §2. Poller

- i1: poll #1–#123 (11:38:20–13:10:46Z, boot #263), chết theo reboot #83. i2: poll #124–#175 (13:11:38–13:50:09Z, boot #264). i3: poll #176–#208 (13:50:31–14:14:41Z) sau khi T4 kéo deadline 14:00 → 14:15Z lúc 13:50:29Z (lý do: reboot #83 giết poller + gate0 chỉ đạt từ 13:24Z trên boot mới, RAMavail đang hồi 441 → 720 MB; tiền lệ kéo 1 lần sau reboot). Poller thoát có verdict 14:15:26Z: "HET HAN CHO 14:15Z — GATE DO LUC HET HAN (poll cuoi #208): gateA-RAM(525MB<1024)" + "0 attempt".
- 208 poll: RAMavail 322–2.916 MB; tree=YES 204/208; decode-flag=1 ở 49 poll (#11–#59); gate0=T4-check-only từ poll #141 tới cuối, nhưng RAMavail <1.024 MB ở mọi poll từ #141 (441–770 MB) nên gate A không mở. Trước đó trên #263 gate0 không đạt ở mọi poll (check-only exit=1; phase-split chặn check-only tới 11:45:51Z, DECODE mở 11:45:48Z ngay trước đó).
- Checkpoint: `~/.cache/vcut-t4-checkpoints/round276-t4-log-checkpoint.log` 80.210 B, md5 `74fe5f0f15a47a5643058c2b362b6bf2` (kiểm 14:16Z). decode-windows-276.txt khớp khung poll: mở giữa poll #10 (11:45:09Z, flag=0) và #11 (11:45:55Z, flag=1), marker thật 11:45:48Z (P3); đóng giữa poll #59 (12:22:08Z, flag=1) và #60 (12:22:53Z, flag=0), GO thật 12:22:19Z (P3).
- Lỗi chuỗi log tự ghi: dòng check-only bỏ qua ghi "truoc 02:45:51Z" (stale từ kit cũ; PHASE_SPLIT_END_S thật = 11:45:51Z) — chỉ là chuỗi log, không ảnh hưởng hành vi.

## §3. Attempt — 0/3, gate không mở

Không attempt nào chạy: không file attempt-done-*, không JSON probe, không class B, không tickCost. Ngân sách 3 attempt/đợt không tiêu. Nguyên nhân theo thứ tự thời gian: (1) phase-split + DECODE 11:38–12:22Z; (2) POSTBOOT #263 FAIL → gate0 đỏ 12:22–13:10Z dù load/RAM có lúc đạt; (3) reboot #83 13:10:24Z → replay tới 13:24Z; (4) gate0 đạt từ 13:24Z nhưng RAMavail 441–770 MB < 1.024 MB liên tục tới hết hạn kéo dài 14:15Z (MemAvailable ~445 MB lúc 13:44Z trong khi tổng RSS process nhìn thấy nhỏ — bộ nhớ bị giữ ngoài các process T4 quan sát được; T4 không hạ bar RAM).

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN. Không chạy build-median-chain/distinct-seq (0 attempt).

## §5. W1 — 0 cửa, 0 SPIKE

- Không marker W1-ACTIVE nào được tạo (run-attempt không chạy); quét ứng viên ghi-trong-cửa như đợt 275 cho kết quả trống theo định nghĩa (không cửa). T4 kiểm trực tiếp: 6/6 marker gate vắng ở mọi lần ghi của T4.
- b2-spikes.log (dùng chung round265-t9): 0 GATE-SUPPRESSED mới trong [11:35:51Z, 14:15:26Z] — tổng suppressed GIỮ 143. Spike ngoài cửa (vd chuỗi 12:44:08–12:45:04Z load1 3,02–4,34 trên #263) không nằm trong cửa W1 nào.
- **T4 phán FINAL: 0 vi phạm spike/kỷ luật W1 đợt 276; chuỗi 0-vi-phạm chờ parent phán cho đợt 0-cửa.**

## §6. DECODE — quét độc lập của T4

- Cửa (S1 theo marker, quyết parent (n)-273; mốc P3-276 §13): S1 [11:45:48, 11:47:51]Z; G1 [11:47:51, 11:48:55]Z (64 s); D1a [11:48:55, 12:22:19]Z (33m24s, GO 12:22:19Z, 5/5 pass att1, không reboot trong cửa).
- Quét `scan-windows-276-run.py` chạy 13:09:07Z (gate CLEAR, sau GO, trước mọi cửa W1 — W1 không mở): 301.188 file mtime+birth, rc=0, stderr rỗng. S1: repo-1=0, hidden mtime=39 (toàn P1), birth=39 (38 P1 + T7 waiter). G1: repo-1=0, hidden mtime=2 (P3 smoke log/JSON), birth=1. D1a: repo-1=0, hidden mtime=15 (13 P3 + T9 early-rate + T7 waiter append daemon), birth=15 (toàn P3). **T4: 0 file mọi cửa** (kiểm riêng find trong round276-t4 theo mtime cửa: trống).
- Đối chiếu P3: khớp số 39 file P1 trong S1 và kết luận repo-1 0 file; khác cách đếm biên: P3 đếm S1 = 41 (39 P1 + smoke JSON biên + waiter birth), T4 mtime S1 = 39 vì smoke JSON mtime rơi G1 và waiter chỉ có birth trong S1 — cùng một tập ứng viên, không mâu thuẫn. Ứng viên duy nhất: chuỗi run-Q rep1 của P1 tiếp tục ghi ~36 s sau marker (khác mẫu biên-giây P4-275 hoàn tất trước marker; P1 tự báo). T7 waiter birth trong S1 + append D1a = caveat daemon 0 F theo tiền lệ (n)-274/(n)-275; T9 early-rate append daemon 0 F; SAMPLER276-ON + file P3 = thiết bị đo 0 F.
- **Đề xuất: DECODE 299 → 338 (39 F theo file, khớp P3) / 300 (1 F theo chuỗi lệnh) / 299 (caveat) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc 14:16Z)

Đã có LIMITS: P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T8, T9 (12 lane). Chưa có: T4 (file này), T10. T4 không trích số của lane chưa nộp; số POSTBOOT/P3/P1 trích ở trên từ LIMITS đã nộp của các lane đó.

## §8. Chuỗi / neo

Yên #140 0 attempt/0 valid (gate/infra) → P3' GIỮ 82, 0-valid 9 → 10; tickCost không mẫu mới, bar 60 ms chưa quyết. W1 0 cửa/0 spike, suppressed GIỮ 143, chuỗi 0-vi-phạm chờ parent. DECODE 299 → 338/300/299 chờ parent phán P1. Reboot #83 sau DECODE; boot #264 đang sống lúc chốt; preview.tsx 230e9209.

## §9. F tự báo

Không có F-276-T4 nào: kit tạo 11:38:14Z trước mọi marker (gate CLEAR kiểm bằng `gate276.sh || exit 1` trước mọi lần ghi, gồm cập nhật tree-md5 11:44:25Z, quét DECODE 13:09:07Z, kéo deadline 13:50:29Z); poller log qua log_write đệm bộ nhớ + checkpoint ngoài cây quét; monitor/poller resume log ra ~/.cache; T4 0 file trong DECODE và không cửa W1 nào để ghi vào. Tự ghi: kéo deadline poller 14:00 → 14:15Z một lần sau reboot #83 (ghi rõ ở §2, vẫn trước hạn cứng 14:35:51Z); chuỗi log stale "02:45:51Z" (§2).

---
Batch stage: phase9-round276-t4.txt (LIMITS này + .done).
