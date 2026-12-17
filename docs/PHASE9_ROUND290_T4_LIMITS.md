# T4-290 — Yên #154 + W1 + DECODE — LIMITS

Đợt 290 mở 05:35:51Z 13/12/2026; FREEZE 07:35Z; hạn cứng 08:35Z. Poller deadline tự đặt 07:12:00Z.
Boot mở đợt khả năng **#288** (btime 05:32:39Z, boot_id `8342a40f-2f18-4727-a2e5-d5da3771fc1c`, kiểm trực tiếp lúc mở); **REBOOT CUỐI ĐỢT 07:11:12Z** → boot khả năng **#289** (`60392758-ac92-4867-b7c0-26ea4b55e695`, kiểm trực tiếp 07:11:57Z; poller chết theo reboot ở poll #125 07:11:13Z trên boot cũ, 47 s trước deadline). Parent/T01 phán số thứ tự.
Neo: aggregate đợt 289 §11+§14.2(l)(o)(q); T4-289 LIMITS; P3-290 §13 cửa DECODE; T9-290 §2/§7 suppressed; T56-290 POSTBOOT.

## §0. Verdict (parent phán FINAL)

- **Yên #154: 0 ATTEMPT, 0 LƯỢT HỢP LỆ — cửa yên KHÔNG mở lần nào tới deadline/reboot.** Gate0 đạt sau DECODE GO 06:17:30Z (T4-check-only exit=0, 71 dòng poll gate0=T4-check-only) nhưng gateA không đủ đồng thời: lock t8-round290 + blockers 2–3 giai đoạn đầu sau GO, sau đó blockers=1 kéo dài + RAMavail tụt dưới 1024 MB (poll #100–#125 RAM 355–634 MB). Poller 125 poll (#1–#125, gồm 6 poll trùng do monitor spawn instance thứ hai đầu đợt — đã kill instance trùng + monitor 05:41Z, xem §9), chết theo reboot 07:11:12Z trước deadline 07:12Z, không verdict exit. Bar tickCost GIỮ 60 ms; P3' GIỮ 82; chuỗi lượt hợp lệ GIỮ 0; **chuỗi 0-valid đề xuất 23 → 24** (parent quyết); sổ/median chain GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79; n_valid 66, mean 48,3258, min 39,0, max 60,0, over60 0, gap 5); labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN.
- **W1-290: 0 CỬA THẬT, suppressed +0 (GIỮ 179, khớp T9-290 §2/§7 snapshot ~06:44Z; T4 xác nhận 0 attempt nên 0 marker W1 từng đặt).** Vá lỗ hổng đợt 289 đã thực thi trong kit trước khi khởi: marker W1 đặt ở **5 đường** khi attempt mở (round290-t4/ + hidden_files/ + repo-1/ + **/tmp/W1-ACTIVE** + repo-1/hidden_files/) và gỡ cả 5 khi đóng; gate290 kiểm **9 marker** (5 W1 + 4 DECODE gồm /tmp) `|| exit 1` trước mọi lần ghi của agent; poller markers_on + DECODEF cũng kiểm /tmp. Vá race-284 (ngủ 15 s + wait_markers_clear sau analyzer) giữ nguyên trong kit — không attempt nên không thực thi đợt này. **Đề xuất: 0 vi phạm W1 đợt này; chuỗi 0-vi-phạm: đợt 289 đã về 0, đợt 290 0 cửa thật — parent quyết tính chuỗi (tiền lệ: đợt đầu sạch sau đứt tính lại từ 1 khi có cửa thật; 0 cửa thì GIỮ 0 theo các đợt 0-cửa trước).**
- **DECODE-290: S1 [05:40:53Z, 05:42:56Z] theo marker, G1 [05:42:56Z, 05:43:58Z] (62 s), D1 [05:43:58Z, 06:17:30Z] (33m32s, GO 06:17:30Z, 5/5 att1, không reboot giữa cửa) — mốc P3-290 §13.** Quét độc lập của T4 (343.727 file mtime/birth, rc=0, stderr rỗng, chạy 07:12:08–07:13:05Z gate CLEAR): repo-1 **0 file** mọi cửa; S1 hidden mtime=0/birth=1 (P3 smoke log); G1 mtime=2/birth=1 (toàn P3); D1 mtime=14/birth=15 (13–14 P3 + **1 daemon T9 early-rate290.log** — họ daemon-append, tiền lệ 0 F); file round290-t4 trong S1/G1/D1 = 0 (kiểm riêng). **Đề xuất T4 khớp P3: DECODE GIỮ 303 (0 F).** Bài học 282: scan sạch không bác được tự khai ghi-rồi-ghi-đè của lane khác.
- **tree-md5: preview.tsx đổi 412344ed → 0160a9e2 trong đợt** (poll #6 05:41:11Z lần đầu thấy MD5-KHAC, giữ 0160a9e2 tới poll cuối + kiểm trực tiếp lúc nộp; check-files setup 05:37Z còn khớp 412344ed — lane khác sửa preview.tsx đầu đợt, ngoài cửa DECODE theo scan repo-1=0; không cập nhật tree-md5 giữa đợt).

## §1. Boot

- **#288 khả năng:** btime 05:32:39Z (3m12s trước đợt mở), boot_id `8342a40f…`, poll #1–#125. Replay: dpkg_lines 2 đầu đợt → 1.569 từ ~poll #42, apt về 0; gate0 không đạt trong DECODE (check-only bỏ qua đúng quy trình), đạt T4-check-only sau GO. T56-290: POSTBOOT #287 PASS FINAL, #288 khả năng PASS/OBSERVE-ONLY.
- **Reboot cuối đợt 07:11:12Z** (sau FREEZE-trừ-24-phút, trước deadline poller 47 s): poller + mọi daemon boot cũ chết; boot khả năng **#289** `60392758…` còn sống lúc nộp (kiểm trực tiếp). Nguyên nhân: CHƯA XÁC MINH ĐƯỢC từ phía T4.

## §2. Poller

- Poller khởi 05:37:24Z (gate CLEAR 9/9 `|| exit 1` cùng lệnh clone kit + khởi; check-files setup ĐẠT trước khởi, preview 412344ed khớp tree-md5), deadline 07:12Z, phase-split 05:45:51Z (nhãn text trong log còn ghi 08:45:51Z do sed sót — giá trị PHASE_SPLIT_END_S đúng 05:45:51Z). Monitor khởi 05:37:26Z nhưng pgrep pattern `^bash poll-wait-t4-290.sh$` không khớp poller đường-dẫn-đầy-đủ nên spawn instance poller thứ hai (poll trùng #2–#7); T4 kill instance trùng + monitor lúc 05:41:31–05:41:38Z (không ghi file, trong DECODE chỉ kill process), giữ 1 poller duy nhất tới reboot. Tổng **125 poll** (131 dòng poll gồm 6 trùng đầu đợt), RAMavail 234–2.682 MB, decode-flag=1 ở 50 dòng poll, gate0 check-only 71 dòng sau GO, t5flag chưa có suốt đợt.
- Kit clone từ round289-t4 (sed 289→290, deadline 07:12Z, phase-split 05:45:51Z, monitor END 07:22Z) + vá marker 5 đường/9 gate (§0) + copy b.json còn thiếu sau check-files setup lần đầu báo THIEU (gate CLEAR, trước DECODE). **Vá race-284 giữ nguyên.** Gate-check 9 marker `|| exit 1` trước clone kit, khởi poller, quét DECODE, viết LIMITS này (CLEAR mọi lần).

## §3. Attempt — 0/3, cửa không mở

- Sau GO 06:17:30Z: lock t8-round290 + blockers 2–3 (poll #72–#75 load1 tới 5,07), rồi blockers=1 kéo dài + RAMavail <1024 MB liên tục (poll #100 634 MB → #125 502 MB, min đợt 234 MB) — gateA (RAM≥1024 + blockers=0 + lock trống) không đủ đồng thời ở poll nào sau GO. Reboot 07:11:12Z cắt poller trước deadline.
- Đề xuất: chuỗi 0-valid 23 → 24 (parent quyết); bar tickCost GIỮ 60 ms; không số đo tickCost đợt này.

## §4. Sổ P3' / labellag — GIỮ

P3' GIỮ 82; sổ GIỮ (distinct 220/223, occ 349/368, valid_rounds_p3 79); median chain GIỮ; labellag (b) GIỮ 10; lag5 (b) GIỮ 0; seq 307 MỚI HOÀN TOÀN. Không chạy build-median-chain/distinct-seq (0 lượt hợp lệ).

## §5. W1 — 0 cửa thật, suppressed GIỮ 179

- 0 attempt ⇒ marker W1 không từng đặt ở bất kỳ đường nào (T9 marker-watch 0 poll PRESENT tới snapshot ~06:44Z, T56 không thấy marker tới 06:39Z, P3 gate sạch suốt phân tích/scan tới 06:27Z — khớp phía T4). Suppressed +0, **tổng GIỮ 179** (T9-290 §2/§7).
- Kit đã vá lỗ hổng 289: 5 đường marker W1 gồm /tmp/W1-ACTIVE + repo-1/hidden_files/W1-ACTIVE, gate 9 marker — sẵn sàng cho attempt đợt sau; đợt này chưa có cửa để kiểm chứng thực tế trên lane khác.

## §6. DECODE — quét độc lập của T4

- Cửa (P3-290 §13): S1 [05:40:53Z, 05:42:56Z], G1 [05:42:56Z, 05:43:58Z], D1 [05:43:58Z, 06:17:30Z], GO 06:17:30Z. Khung poll T4 khớp thô: decode-flag=1 từ poll #6 05:41:11Z, flag=0 sau GO.
- Quét `scan-windows-290-run.py` 07:12:08–07:13:05Z (gate CLEAR `|| exit 1` trước ghi cửa sổ + output, sau GO, sau reboot): 343.727 file, rc=0, stderr rỗng. S1 repo-1=0, birth=1 P3. G1 repo-1=0, mtime=2/birth=1 toàn P3. D1 repo-1=0, mtime=14/birth=15 = P3 + T9 early-rate daemon. File round290-t4 trong 3 cửa = 0.
- **Đề xuất: DECODE GIỮ 303 (0 F, khớp P3) — parent quyết FINAL.**

## §7. Đối chiếu lane (đĩa lúc ~07:13Z)

Đã có LIMITS+.done: P1, P3, T01, T1, T2, T5, T56, T7, T8, T9 (10 lane). Chưa thấy: P2, P4, T4 (file này), T10. Số DECODE trích P3-290 §13; suppressed trích T9-290; POSTBOOT trích T56-290; boot kiểm trực tiếp.

## §8. Chuỗi / neo

Yên #154: 0 attempt, 0 lượt hợp lệ, P3' GIỮ 82, 0-valid đề xuất 23 → 24; bar tickCost GIỮ 60. W1 0 cửa thật, suppressed GIỮ 179, 0 vi phạm (chuỗi parent quyết). DECODE đề xuất GIỮ 303 (0 F, khớp P3). Preview.tsx 412344ed → 0160a9e2 trong đợt. Reboot trước đợt mở 05:32:39Z (#287→#288 khả năng) + reboot cuối đợt 07:11:12Z (#288→#289 khả năng).

## §9. F tự báo

Ứng viên F-290-T4 cần parent xét: **(1) monitor spawn poller trùng** 05:37:26Z (pgrep pattern không khớp đường dẫn đầy đủ) — 6 poll trùng #2–#7, instance trùng sống tới 05:41:38Z gồm ~27 s đầu cửa S1 (check-only bỏ qua trong DECODE, không ghi file trong cửa theo quét §6: file t4 trong S1/G1/D1 = 0; checkpoint ngoài cây quét); T4 kill instance trùng + monitor, không relaunch monitor đợt này. **(2) nhãn phase-split trong log ghi 08:45:51Z** (sed sót text, giá trị đúng 05:45:51Z) — chỉ nhãn. Ngoài ra: mọi ghi của agent qua gate 9 marker `|| exit 1` cùng lệnh (clone kit, b.json, khởi poller, quét, LIMITS này); trong DECODE poller không ghi snapshot blocker, log qua checkpoint ngoài cây quét.

---
Batch stage: phase9-round290-t4.txt (LIMITS này + .done).
