# T4-278 — Yên #142 + W1 + DECODE — LIMITS

Đợt 278 mở 17:35:51Z 11/12/2026; FREEZE ~19:35:51Z; hạn cứng 20:35:51Z. Poller deadline tự đặt 19:12:00Z (muộn hơn mẫu 277 16:20Z để đủ ngân sách attempt nếu gate mở; vẫn đủ thời gian quét + nộp cờ trước FREEZE).
Boot lúc mở **#267** (btime 17:32:23Z, boot_id `e5d35a51-1acd-4b96-956c-f88ba71f604b`, kiểm trực tiếp; khớp P3-278 — reboot sau khi đóng 277, trước khi mở 278). **Không reboot trong đợt** (boot giữ nguyên tới lúc nộp, kiểm trực tiếp 19:13Z).

## §0. Verdict (parent phán FINAL)

- **Yên #142: 0 ATTEMPT — 0 LƯỢT HỢP LỆ, gate không mở lần nào trong 125 poll.** Nguyên nhân gốc: **gate0 không đạt suốt đợt** — cờ POSTBOOT_PASS của T56 không có cho boot #267, và check-only của chính T4 FAIL mọi lần chạy (postboot_exit=1 ở 76 poll): replay hệ thống không chạy trên #267 (dpkg_lines=2 suốt 125 poll, apt/dpkg=0), thiếu lib hệ thống (libevent-2.1.so.7, libEGL.so.1, libavif.so.16, libdw.so.1, libevdev.so.2 + GST plugins) nên WebKit postboot không đủ điều kiện. Thêm: DECODE chiếm 17:44–18:15Z, sau GO lock/blockers của lane nặng (T8/T56 vite lock), cuối đợt RAMavail tụt 535 MB <1024. Poller hết deadline 19:12Z, thoát exit 5 lúc 19:12:36Z, ngân sách 3/3 attempt còn nguyên nhưng không dùng được. P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 11 → 12** (đợt 0-valid tiếp theo sau #141; khác 277 ở chỗ 0 attempt chứ không phải attempt INVALID tickCost); sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ (n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 vẫn MỚI HOÀN TOÀN. Bar tickCost GIỮ 60 ms theo quyết parent (l)-277 — đợt này không có số tickCost mới.
- **W1-278: 0 cửa thật (không attempt nào chạy nên marker W1-ACTIVE không mở), 0 vi phạm.** b2-spikes.log có SPIKE trong đợt (gần nhất 19:08:30Z) nhưng ngoài mọi cửa W1 (không có cửa) nên không tính; tổng suppressed GIỮ 143 (kiểm bằng tổng count= trên toàn log). **Chuỗi 0-vi-phạm đề xuất GIỮ 1** (0 cửa = giữ nguyên, tiền lệ 276 0 cửa GIỮ 0; chuỗi chỉ tăng ở đợt có cửa thật 0 vi phạm như 277) — parent quyết FINAL.
- **DECODE-278: S1 [17:44:08, 17:46:04]Z theo marker, G1 [17:46:04, 17:47:07]Z (63 s), D1a [17:47:07, 18:15:29]Z (28m22s, GO 18:15:29Z, không reboot) — mốc P3-278 §13.** Quét độc lập của T4 (307.019 file mtime+birth, rc=0, stderr rỗng, chạy 18:37:09Z gate CLEAR) khớp P3: repo-1 **0 file** mọi cửa; S1 hidden mtime=0, birth=1 (P3 smoke log); G1 mtime=2 (toàn P3), birth=1 (P3 JSON); D1a mtime=14 (13 P3 + T9 early-rate278.log), birth=15 (toàn P3). **Đề xuất T4 khớp P3: DECODE GIỮ 302 (0 F; T9 early-rate = caveat daemon theo tiền lệ 277) — parent quyết FINAL.** T4: 0 file mtime và 0 file birth trong S1/G1/D1a (log poller đệm bộ nhớ + checkpoint ngoài cây quét trong suốt cửa).
- **tree-md5: preview.tsx đổi ba5d29b9 → 91146d94 lúc 17:39:39Z** (trước S1); T4 cập nhật tree-md5.txt = 91146d94 lúc 17:43:30Z (gate CLEAR, trước marker S1 17:44:08Z) và tree=YES ở 120/125 poll (5 poll MD5-KHAC #4–#8 trước khi cập nhật). Kiểm lại 19:13Z: preview.tsx vẫn 91146d94.

## §1. Boot

- **#267:** btime 17:32:23Z, boot_id `e5d35a51-1acd-4b96-956c-f88ba71f604b` (kiểm trực tiếp lúc mở kit 17:37Z và lúc chốt 19:13Z — cùng boot, không reboot trong đợt). Replay hệ thống **không chạy** trên boot này: dpkg_lines=2 từ poll #1 tới #125, apt/dpkg=0 suốt đợt; replay-watch của T56 poll thấy dpkg_lines=2 không đổi (kiểm log T56 18:37Z). Đây là nguyên nhân gate0 không đạt (§2) — POSTBOOT thuộc T56-278, T4 chỉ ghi quan sát gate0 của mình.

## §2. Poller

- i1 duy nhất: poll #1–#125 (17:37:55–19:11:50Z, boot #267), monitor canh suốt, không instance nào chết/khởi động lại. Deadline 19:12:00Z tự đặt (muộn hơn 277 để không lặp lại việc attempt3 bị cắt bởi deadline sớm; đợt này gate không mở nên deadline không phải yếu tố cắt attempt). Poller thoát exit 5 lúc 19:12:36Z: hết hạn, 0 attempt, gate đỏ lúc hết hạn = gate0 (cờ T5 chưa có, postboot_exit=1) + RAM 535 MB + load1 2,17.
- 125 poll: RAMavail 298–2.444 MB; tree=YES 120/125; decode-flag=1 ở 41 poll (#10–#50, cửa theo poll 17:44:43–18:15:37Z, khớp khung S1+G1+D1a của P3); gate0=khong-dat ở 125/125 poll; t5flag=chua-co suốt đợt. Gate A không mở lần nào: khe tách pha tới 17:45:51Z, DECODE tới GO 18:15:29Z, sau GO lock/blockers lane nặng, và gate0 đỏ xuyên suốt kể cả khi các điều kiện khác xanh (vd poll #114–#116 lock trống, blockers=0 nhưng RAM 612–788 MB và gate0 đỏ).
- Checkpoint: `~/.cache/vcut-t4-checkpoints/round278-t4-log-checkpoint.log` 54.542 B, md5 `c0b003c9aa2375e7d5198c7a9f6c72eb`. decode-windows-278.txt trích đúng 1 cửa DECODE theo poll.
- Kit clone từ round277-t4 (sed 277→278, deadline/phase-split cập nhật, check-files setup ĐẠT trước khi chạy poller, gồm probe/b.json/vite config + 10 analyzer md5 khớp). Chuỗi log stale của đợt trước ("02:45:51Z") đã sửa thành 17:45:51Z trong kit 278.

## §3. Attempt — 0/3, 0 hợp lệ

Không attempt nào chạy: gate0 không đạt (§1/§2) nên cửa yên không mở; ngân sách 3 attempt còn nguyên trên đĩa (0 file attempt-done-*). Không có số tickCost/lớp B đợt này; bar tickCost GIỮ 60 ms (quyết (l)-277), chuỗi 14 attempt vượt bar 272–277 không đổi. Đề xuất: chuỗi 0-valid 11 → 12; nếu replay vẫn không chạy ở đợt sau, yên sẽ tiếp tục 0 attempt bất kể deadline — điểm cần parent/T56 xử lý là replay/POSTBOOT trên boot mới, không phải bar hay deadline của T4.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 0 cửa, 0 vi phạm

- Marker W1-ACTIVE không mở lần nào (0 attempt). Không có cửa để quét ghi-trong-cửa của lane khác.
- b2-spikes.log (dùng chung round265-t9): có SPIKE trong đợt (cuối 19:08:30Z, load1 3,11) nhưng không cửa W1 nào đang mở nên không phải vi phạm; 0 GATE-SUPPRESSED mới — tổng suppressed GIỮ 143.
- **T4 phán FINAL: 0 vi phạm W1 đợt 278; đề xuất chuỗi 0-vi-phạm GIỮ 1 (0 cửa) — parent quyết.**

## §6. DECODE — quét độc lập của T4

- Cửa DECODE (S1 theo marker, mốc P3-278 §13): S1 [17:44:08, 17:46:04]Z; G1 [17:46:04, 17:47:07]Z; D1a [17:47:07, 18:15:29]Z (GO 18:15:29Z, không reboot). Không cửa W1.
- Quét `scan-windows-278-run.py` chạy 18:37:09Z (gate CLEAR bằng `gate278.sh || exit 1` trước khi ghi output, sau GO): 307.019 file mtime+birth, rc=0, stderr rỗng. S1: repo-1=0, hidden mtime=0, birth=1 (P3 smoke log). G1: repo-1=0, hidden mtime=2 (P3 smoke log + JSON), birth=1 (P3 JSON). D1a: repo-1=0, hidden mtime=14 (13 P3 + T9 early-rate278.log), birth=15 (toàn P3).
- Đối chiếu P3: khớp kết luận repo-1 0 file và tập ứng viên (P3 đếm theo hợp mtime+birth: S1=2, G1=5, D1a=17 gồm T9 caveat; T4 báo riêng mtime/birth — cùng tập, không mâu thuẫn). T4 0 file trong cả 3 cửa.
- **Đề xuất: DECODE GIỮ 302 (0 F, caveat T9 early-rate) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc 19:13Z)

Đã có LIMITS: P1, P2, P3, P4, T01, T1, T2, T5, T56, T7, T8 (11 lane). Chưa có: T4 (file này), T9, T10. Số DECODE/boot trích từ P3-278 đã nộp.

## §8. Chuỗi / neo

Yên #142 0 attempt (gate0 không đạt: replay không chạy trên #267, POSTBOOT thiếu lib, cờ T5 không có) → P3' GIỮ 82, 0-valid đề xuất 11 → 12; bar tickCost GIỮ 60, không số mới. W1 0 cửa, suppressed GIỮ 143, chuỗi 0-vi-phạm đề xuất GIỮ 1. DECODE đề xuất GIỮ 302 (0 F, khớp P3). Không reboot trong đợt; boot #267 đang sống lúc chốt; preview.tsx 91146d94.

## §9. F tự báo

Không ứng viên F-278-T4 nào: kit tạo 17:37Z trước mọi marker (gate CLEAR kiểm bằng `gate278.sh || exit 1` trước mọi lần ghi, gồm cập nhật tree-md5 17:43:30Z, quét DECODE 18:37:09Z, viết LIMITS này); poller log qua log_write đệm bộ nhớ + checkpoint ngoài cây quét; T4 0 file mtime/birth trong DECODE; không cửa W1 nên không ghi trong cửa W1. Tự ghi: deadline poller đặt muộn 19:12Z (so với 16:20Z đợt 277) theo brief đủ attempt — đợt này không ảnh hưởng kết quả vì gate không mở, và cờ vẫn nộp trước FREEZE.

---
Batch stage: phase9-round278-t4.txt (LIMITS này + .done).
