# NOTE — T01-231: GAP §159 đã append + survey boot #179

- **GAP §159 đã append 05:59:39Z 04/12/2026** (tóm tắt đợt 230 theo §14.1 của T10-230 — §14.2-230 VẪN TRỐNG khi T01-231 kiểm ~05:49Z, CHƯA có quyết parent; parent đính chính lúc đóng 230/231).
- **GAP sau §159: 1.593.552 B / md5 `ba4da3b6668c0d313324273e150e070f` / 2.957 dòng** (§159 ở dòng 2947; §158 nguyên vẹn ở dòng 2936; §157 nguyên vẹn ở dòng 2927; prefix 1.582.651 B md5 `94fcb746…` byte-identical; chỉ append, KHÔNG sửa § nào trước đó).
- **Đợt 230 = 13/179/179/178**; lũy kế 111–230 = 1.287/3.258/2.854/2.651; chờ push 204–230 = **350/1.330/1.270/1.244**; tổng 1–230 = 1.935/9.128/5.634/5.634. FULL PASS: KHÔNG. Verdict T10: CHẤP NHẬN CÓ ĐIỀU KIỆN.
- **REBOOT MỚI #178 → #179 lúc 05:12:25Z** (btime 1796361145, boot_id `2da672dd-e1ee-4706-8509-ea6879672d10`; #178 sống 11.872 s) — trong cửa đóng của T10-230 (spawn 05:06:46Z, đóng 05:23:22Z). **Khẳng định "Boot #178 suốt đợt, không reboot" của T10-230 SAI theo bằng chứng đĩa** — T01-231 chỉ ghi nhận, KHÔNG sửa aggregate-230; parent phán ở §14.2-230. §13 agg-230 "T01-231 KHÔNG survey lại" LỖI THỜI (viết trước reboot).
- **Survey boot #179: 18/18 nguồn khớp** (05:45–05:50Z; `uptime -s` 2026-12-04 05:12:25 CHÍNH XÁC; `/proc/uptime` đồng thời khớp btime ±0,5 s; journal idx 0 DUY NHẤT; wtmp tươi 384 B; dpkg.log dòng đầu 05:13:11; marker 239 B `cb7102c0` KHÔNG ĐỔI; ENOSPC 28 dòng, dòng đầu 05:14:15; `dmesg` không đọc được — giới hạn container). POSTBOOT #179 CHƯA CÓ (nợ T56-231); pin-cuối #178 + replay #178 nay XÁC ĐỊNH ĐƯỢC (T9/T5-231).
- **Gate:** append lần đầu ABORT 05:52:25Z do DECODE-MEASURING mở 05:50:57Z (P3-231) — 0 lần ghi trong cửa; chờ ~440 s, append lại 05:59:39Z khi gate sạch. **0 vi phạm DECODE/W1 phía T01-231.**
- **T01-231 KHÔNG tự phán đợt 230 có phải "đợt sạch" hay không** (tổng điền sẵn do parent quyết ở §14.2-230).
- **KHÔNG PUSH.** Cờ T01-231: `docs/PHASE9_ROUND231_T01_LIMITS.md` + `.done` 0 B; paths `phase9-round231-t01.txt` (4 entry).
