# PHASE9_ROUND253_P4_LIMITS.md — P4-253: sản phẩm — harness N2a + đối chiếu P3

**Đợt:** 253 = đợt thứ 61 thực chạy theo hướng mới (đợt 238 + 239 MẤT LƯỢT). Editing Core — P4 chạy harness N2a lần 55, đo lại MAE parity headed, làm rõ cơ chế serve của probe P1, đối chiếu độc lập P3-253, đối chiếu lại 2 mục lệch 252 với P3. Mở lượt cron 03:35:51 +07 08/12/2026 (20:35:51Z) trên boot #214; **REBOOT #214→#215 lúc 21:38:36Z, GIỮA ĐỢT (lần thứ 34)** — xem §0.3 (P2-253 §0 + T56-253 §1 xác nhận; /tmp bị xóa theo reboot). Hạn nộp sớm ~22:35:51Z, hạn cứng 23:35:51Z 07/12/2026 (06:35:51 +07 08/12).

**Quyết ADOPTED parent-252 (agg `e722a369`, (q) parent-252 = 39):** r252 = 13/39/39/33 (P3 ĐÃ TRỞ LẠI); 204–252 = 609/2.826/2.658/2.614; tracking rẻ hơn thật ~2× (P4 run3 stab10 trackAvg 5,54 ms/lần vs 10,98 ở 251); FPS pooled 0,90× < 1,00×; MAE pooled 17,60 > 15; bundle lúc mở đợt B6fQ6OR6 md5 `3d284e5b`. N2a lần 54: 55/56 ×3, chỉ N2a rớt — GIỮ CHƯA, lần thứ 54; AM depth 0,5339 > 0,35 — giới hạn cấu trúc 2-delay, P1 không sửa bằng tham số.

## 0. Verdict: N2a GIỮ CHƯA LẦN 55 (55/56 ×3) — MAE P4 RUN TỆ HƠN 252 DO TẢI NẶNG (stab10 19,10 vs 17,31) — POOLED-2 STAB10 19,17 — POOLED-3 CHỜ P1 RUN2 — CƠ CHẾ SERVE ĐÃ LÀM RÕ (DEV ≠ PREVIEW; 252 RUN1 = CODE 252 THUẦN, KHÔNG HỖN HỢP) — P3-253 ĐỐI CHIẾU KHỚP 17/17 MỤC — 2 MỤC LỆCH 252 ĐÃ GIẢI QUYẾT (RECORDS: P3 ĐÚNG; PLAYOK: KHÁC ĐỊNH NGHĨA) — (A) KHÔNG ĐẠT (2 MẪU RMS=0 PASS d — CHUỖI 2 → 0 ĐỨT) — FLUSH 0/33 + DRIFT 68/436/431 CẢI THIỆN MẠNH — BATCH XONG, BUNDLE MỚI B6KfUCUQ (md5 `72b27b59`)

- **Harness N2a lần 55: 55/56 ×3, chỉ N2a rớt — GIỮ CHƯA, lần thứ 55** (§1). N2a bit-identical với 250/251/252 trên cả 3 run: worstErr 0,398 st (≤0,5 ĐẠT), worstAM 0,5339 (>0,35 RỚT), worstSB 0,160 (≤0,25 ĐẠT). Giới hạn cấu trúc 2-delay (chẩn đoán P4-205); parent chọn (A) GIỮ N2a CHƯA từ đợt 208, owner P4 từ 205.
- **MAE headed run P4 (code 252-final, flag false): 22/22 PASS, validity 20/20** (§2). stab10 trung bình 19,0955 (t1 19,8397 / t2 17,2638 / t3 20,183); stab15 21,2311; stab21 14,4764; bal 17,1984; static720/stab10 2,2926; none 12,432 @rawCt 2,033 s. **Tệ hơn run3 của 252 (stab10 17,31)** — nguyên nhân chính là tải: probe P4 chạy ĐỒNG THỜI với probe P1-253 (2 headed probe + P3 analysis), delays 233–500 ms, FPS off chỉ 11,09 paints/s (252 run3: 30,85). FPS: off 11,09 / stab10 8,04 (**0,72×**) / bal 4,34 (**0,39×**). Tracking stab10 16,8 ms/lần (capture 3,13 + search 14,04 + ring 8,64; n=33; folded 35/35) — ĐẮT HƠN ~3× so với 5,54 ms/lần của 252 run3 (cùng nguyên nhân tải).
- **Pooled-2 (P1 run1 + P4 run): stab10 19,1664; stab15 21,1050; stab21 18,0427; bal 17,4071** (§13). **Pooled-3 CHƯA CÓ — P1 run2 (probe-runB, bắt đầu 21:48Z trên boot #215) vẫn chạy lúc P4 viết LIMITS này (22:05Z).** P1 run1 (code mới, dev sau edit 21:22:07Z): stab10 19,2373 / stab15 20,9790 / stab21 21,6091 / bal 17,6159 — compare của P4 trên .rgb của P1 run1 **KHỚP TUYỆT ĐỐI 22/22 slot với compare của chính P1** (§13). Hai run độc lập đều ~19,1–19,2 stab10 → con số 19,10 của P4 KHÔNG phải lỗi đo đơn lẻ; chênh lệch với 17,31 của 252 là tải + chọn frame (xem §2.4).
- **Cơ chế serve ĐÃ LÀM RÕ (§3) — kết luận quan trọng nhất đợt này:** (i) vite PREVIEW serve theo DISK từng request (sirv `viaLocal`, không giữ bundle trong bộ nhớ server) — trang ĐÃ LOAD giữ JS cũ trong bộ nhớ trình duyệt, chỉ (re)load mới lấy bundle mới. (ii) **Probe P1 KHÔNG dùng preview — nó spawn vite DEV** (vite dev:5560/5561); dev serve source đã transform từ moduleGraph trong bộ nhớ; với config của probe (`hmr: false, watch: { ignored: ["**/**"] }`) thì reload cùng URL trả về transform CŨ (thí nghiệm chứng minh: cùng URL → stale V1; URL mới có query → fresh V2). (iii) **Timeline 252 ĐƯỢC SỬA:** P1 run1 = code 252 thuần (dev start 18:47:26Z, sau khi build xong 18:47:18Z, không có edit source nào trong lúc chạy) — KHÔNG phải hỗn hợp, KHÔNG phải code cũ; đổi dist 18:47:17Z KHÔNG ẢNH HƯỞNG probe dev. P1 run2 = code blur-experiment (dev start 19:03:21Z, sau edit 19:02:35Z). P4 run3 = code cuối (dev start 19:59:45Z). Pooled 252 trộn BA trạng thái source, không phải "2 code qua dist" — P4-252 §2.1 sai tiền đề (tưởng probe dùng PREVIEW); agg-252 §13 "run1 = HỖN HỢP" cũng không áp dụng cho probe dev. Parent phán lại §2.1. Pooled 3-run VẪN GIỮ làm headline đứng theo quyết parent-252.
- **Bundle:** A/B của P1-253 giải xong câu đố byte-identical: flag FALSE → B6fQ6OR6 (1.806,85 kB); flag TRUE → wkhgRz3Z (1.807,42 kB, +569 B); pristine-1/2 → B6fQ6OR6. Flag true từ 17:54:28Z nhưng call site vắng khỏi preview.tsx tới 19:02:35Z → build 18:47 tree-shake flag chưa dùng; build 19:29 (flag về false 19:28:18Z) tree-shake nhánh chết → byte-identical B6fQ6OR6. **Batch P4-253 (21:50:12Z) build ra bundle MỚI `index-B6KfUCUQ.js`, 1.807.653 B, md5 `72b27b59649f9936442c7f57f108c526` (+805 B vs B6fQ6OR6)** — vì source đã đổi sau build 20:47 (P1 edits 21:21:40Z stabilizePreview.ts + 21:22:07Z preview.tsx: flag FALSE, call site CÓ MẶT — xem §3.5). dist hiện tại = B6KfUCUQ. P2-253 xác nhận preview postfix chạy trên B6KfUCUQ cho cùng kết quả (0,0131 vs 0,0135 dB).
- **P3-253 đối chiếu độc lập (§4): KHỚP 17/17 mục với P3-253 LIMITS** (records 41.389; playOk 2 định nghĩa; J live 28/28; flush 0/33; clamp 42 Δ46 toàn (iii); replay 319; N11b n 65→67; re-decode 4/5 nhanh hơn; RMS=0 2 mẫu pass d; PFR 0/291; demux 0 mới, pool 65; sampler KHÔNG chạy; drift 68/436/431; J15 0/1.264 biên 0,318 s). **(A) KHÔNG ĐẠT: 2 mẫu RMS=0 ở pass d (idx 663–664) — chuỗi (A) 2 → 0 (ĐỨT)** (P3-253 đề xuất chuỗi 2 → 0; parent quyết). Flush 0/33 (252: 22/42) + drift 68 cụm (252: 111) là cải thiện lớn nhất đợt này.
- **2 mục lệch 252 ĐÃ GIẢI QUYẾT (§5, đếm lại từ JSON gốc):** (1) Records driver: **P3 ĐÚNG (24.754), P4 SAI (24.925 = lỗi cộng, +171)** — số 24.925 chỉ có trong prose §4 của P4-252, không có output nào đứng sau. (2) playOk Δ: **CẢ HAI đều đúng số học — KHÁC ĐỊNH NGHĨA.** P3 đếm whole-pass (countersEnd, ph1+ph2): 252 driver 1.816 / smoke 151. P4-252 đếm ph1-only (first-c→last-c trên records ph1): 252 driver 1.274 / smoke 76. Ở 251 CẢ HAI đều dùng định nghĩa End (1.828/199 — đã xác minh lại); P4-252 đổi sang ph1-only mà không ghi rõ. P3-253 §11 đề xuất GIỮ MỘT định nghĩa — parent quyết.
- **DECODE scan (§6): S1 có 1 file — `round253-p2/volkey253-run2.log` sinh 20:47:27Z (TRƯỚC S1), append tới 20:49:20Z (TRONG S1)** — cùng mẫu 252 (P2 tự báo, parent phán). G1: 0. D1: 0. Birth S1/D1: 0. repo-1: 0. dist: 0 đổi trong cửa (B6fQ6OR6 tới 21:50:12Z). Khớp P3-253 §13.
- **Batch (§12): tsc-fromroot rc=0; tsc-appsweb rc=0; vite build rc=0 (→ B6KfUCUQ); parity-test 40/40 PASS rc=0; wide-rederive rc=0 (KẾT HỢP 20/20 | band 20/20 | WIDE 20/20).** Fail-stop F-240-P4-1 VẪN GIỮ (3× BLOCKED, rc=3, log 210 B). Guard (A): mock rc=0 + A/B 21/21 ✓.
- **Lỗi quy trình của P4 đợt này (§0.4, §10):** (1) Chạy 5 script dive longA (~21:24–21:25Z) KHÔNG kiểm gate mới (lần kiểm cuối 21:21:06Z) — không có cửa nào thực sự mở (watcher của probe không thấy FLAG-HIEN; trước/sau đều CLEAN) nên là lỗi quy trình, KHÔNG phải vi phạm đã xác nhận — parent phán. (2) Xóa log của probe attempt 1 bị abort (3 dòng FLAG-HIEN 20:48:41/43/45Z mất khỏi đĩa; bằng chứng còn trong output exec + bản LIMITS này). (3) Lần kiểm gate đầu cho tsc-fromroot chạy sai cwd (rc=127 rồi rc=1 do npx chạy từ /home/hatch) — đã chạy lại đúng cwd, rc=0.

## 0.1 Phạm vi + phương pháp

- P4-253 làm: harness N2a ×3 (§1); probe MAE headed attempt 2 (§2 — attempt 1 bị abort đúng gate, xem §0.2); thí nghiệm serve vite preview/dev + timeline 252 (§3); phân tích độc lập 6 JSON P3-253 bằng script sao từ kit 252 (§4 — analyze/phase/clamp/replay/n11b/early-rate/drift/driftstats/r2p/longA-dive, toàn bộ output chạy lại sau reboot, xem §0.3); đếm lại 2 mục lệch 252 từ JSON gốc 251/252 (§5); scan DECODE S1/D1/G1 bằng find mtime/birth (§6); fail-stop (§8); guard (A) mock + A/B (§9); batch build + parity-test + wide-rederive (§12).
- Mọi claim đều có số đo thật đính kèm (file/JSON/log trong scratch). Không code giả/mock/placeholder. Không push GitHub — chỉ stage paths file.
- Kit/scratch: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round253-p4/` (reports `parity253-report-run{1,2,3}.json`; `scratch/` chứa toàn bộ script + log + output phân tích; `headed-parity-p4/` chứa 20 .rgb + manifest + compare; `headed-parity-p1run1/` chứa bản copy .rgb + manifest của P1 run1 + compare của P4 lên đó).
- Repo scripts mới đợt này (4 file, stage trong batch): `scripts/parity253-run.mjs`, `scripts/parity253-run-test.mjs`, `scripts/playfalse253-run.mjs`, `scripts/playfalse-trigger253.test.ts` (sed 252→253, 0 chuỗi "252" còn lại, node --check OK cho .mjs; .ts do esbuild xử lý).

## 0.2 Gate log (rút gọn)

- 20:39–20:41Z: gate CLEAN lúc mở; boot #214 sống (btime 19:36:25Z, boot_id khớp). Kit setup 23 file copy sed 252→253, đã kiểm mọi đường dẫn tuyệt đối (MEDIA = round245-p1/round244-p1; compare OUT = round245-p1/out; watcher = `$WDIR/scratch/watch-flag253-p4.sh`); bắt + sửa live lỗi sed r2p (dòng glob round252 bị sed thành round253 — đã thêm lại, pool đủ 1.264).
- 20:40:26–20:43:17Z: harness N2a run 1/2/3 (attempt 1 cả ba).
- 20:47:40–20:48:45Z: **probe MAE attempt 1 BỊ ABORT ĐÚNG GATE** — DECODE-MEASURING lên ~20:48:45Z (P3-253 mở S1 20:48:06Z); probe dừng giữa chừng, exit=2, không ghi .rgb; watcher ghi FLAG-HIEN 20:48:41/43/45Z. Source không đổi trong attempt 1. **Lỗi của P4: đã `rm -f` log stdout của attempt 1 trước khi chạy lại — 3 dòng FLAG-HIEN mất khỏi đĩa** (bằng chứng còn trong output exec của lượt đó + bản LIMITS này).
- 20:48:06–21:20:21Z: cửa DECODE của P3-253 (S1 [20:48:06, 20:51:11], G1 16 s [20:51:11, 20:51:27], D1 [20:51:27, 21:20:21], marker GO 21:20:21Z). P4 chờ bằng waiter poller 55 phút → DECODE-DOWN 21:21:00Z.
- 21:21:11–21:34:20Z: probe MAE attempt 2 — 22/22 PASS, rc=0. Trong lúc chạy, **P1 sửa source 2 lần: stabilizePreview.ts 21:21:40.9Z (md5 a16c275b → c008b505), preview.tsx 21:22:07.8Z (md5 45683954 → 184775a8)** — xem §2.3 (dev-cache: run P4 đo code trước edit).
- 21:21:06Z: gate CLEAN (lần kiểm cuối trước dive). **21:24–21:25Z: P4 chạy 5 script dive longA KHÔNG kiểm gate mới — lỗi quy trình (§0.4).** 21:25:27Z kiểm lại: CLEAN; watcher của probe không thấy FLAG-HIEN nào từ 21:21 tới đó; không có hoạt động W1 nào trong cửa đó (T4 dir). Không có cửa nào thực sự mở — lỗi quy trình, KHÔNG phải vi phạm đã xác nhận.
- 21:26:17Z: gate CLEAN — vá baseline n11b (thêm 2 điểm 252, xem §4.7).
- 21:36:32–21:37:03Z: gate CLEAN — fail-stop (§8) + guard (A) mock + A/B (§9).
- 21:38:36Z: **REBOOT #214→#215 (lần thứ 34, giữa đợt)** — xem §0.3.
- 21:38:31Z / 21:38:35Z / 21:40:01Z: gate CLEAN — setup + chạy compare P1 run1 (§13). Service restart ~21:39–21:40Z (do reboot) cắt ngang lần chạy compare đầu (đã chạy lại đầy đủ 21:40:01Z, rc=0).
- 21:45:02–21:52:09Z: gate CLEAN trước mỗi bước batch + chạy lại toàn bộ phân tích P3 (§4) và dive (§4.10) sau khi /tmp bị xóa.
- 22:05:54Z: gate CLEAN — viết LIMITS này.

## 0.3 REBOOT #214→#215 giữa đợt (21:38:36Z) + /tmp bị xóa + khôi phục

- P2-253 §0 + T56-253 §1: reboot lần thứ 34 lúc 21:38:36Z; boot #214 (btime 1796672185, boot_id `25a8b073-315b-4b10-996a-8095fa5e5885`) chết; boot #215 (btime 1796679516, boot_id `7a958744-835d-497b-a56e-135c2112a270`) lên. POSTBOOT #214 = PASS (đề xuất; 2 poll byte-identical 816 B / `aa41c080`); #214 FINAL-eligible (T2-254 phán). POSTBOOT #215: poll0 FAIL (boot+2m14s) → poll1 PASS (boot+23m15s) — PASS đề xuất, CHƯA FINAL (#215 còn sống).
- **Hậu quả với P4: /tmp là tmpfs nên bị xóa sạch theo reboot.** Mất: toàn bộ output phân tích P3-253 chạy trước reboot (`/tmp/analyze253-p4-out.txt`, `phase253-…`, `clamp253-…`, `replay253-…`, `n11b253-…` (cả bản đã vá), `early253-…`, `drift253-…`, `driftstats253-…`, `r2p253-…`, `recount252-p4.py` + output, 5 log dive longA, log probe attempt 1 đã xóa trước đó). **Không mất dữ liệu gốc:** reports N2a, .rgb + manifest MAE, JSON P3-253, script trong scratch, file repo — tất cả nằm trên đĩa workspace, còn nguyên.
- **Khôi phục (21:50:50–21:52:09Z, gate CLEAN từng bước):** chạy lại analyze/phase/clamp/replay/n11b/early/drift/driftstats/r2p từ script trong scratch, output ghi THẲNG vào scratch (không qua /tmp nữa); viết lại `recount252-p4.py` trong scratch và chạy lại; chạy lại 5 dive longA. **Mọi con số trong §4/§5 là từ bản chạy lại này — khớp từng số với bản chạy trước reboot** (đã đối chiếu với bản tóm tắt làm việc của P4; khác biệt duy nhất: lần chạy lại analyze/phase đầu tiên quên truyền argv JSON → output 0 B, đã chạy lại đúng ngay sau đó). Bài học: từ nay output phân tích ghi thẳng vào scratch, không qua /tmp.
- Công việc P4 SAU reboot chạy trên boot #215: compare P1 run1 (chạy lại), batch build (tsc/vite/parity-test/wide), toàn bộ phân tích chạy lại, viết LIMITS. Công việc TRƯỚC reboot chạy trên #214: N2a ×3, probe MAE attempt 1+2, serve experiments, phân tích P3 lần 1, DECODE scan lần 1 (scan chậm bị reboot giết giữa chừng — đã làm lại bằng find, xem §6).

## 0.4 Lỗi quy trình của P4 (tự báo, parent phán)

1. **Dive longA không kiểm gate (21:24–21:25Z):** lần kiểm gate cuối là 21:21:06Z (CLEAN); P4 chạy 5 script `longA253-dive-p4.mjs` (a/b/c/d/long) mà không kiểm gate mới. 5 file JSON cụm ghi vào scratch lúc 21:25Z. Bằng chứng không có cửa nào thực sự mở: watcher của probe MAE poll mỗi 2 s, không ghi FLAG-HIEN nào từ 21:21 tới 21:25:27Z (kiểm 21:25:27Z: CLEAN); T4 dir không có hoạt động W1 trong khoảng đó. → Lỗi quy trình, KHÔNG phải vi phạm đã xác nhận. Cùng mẫu F-250-P4-1 (chạy script không kiểm gate, output hạ cánh trong cửa) nhưng ở đây output KHÔNG hạ cánh trong cửa nào. Parent phán có tính F hay không.
2. **Xóa log probe attempt 1 (§0.2):** `rm -f probe-253-p4-stdout.log` trước khi chạy lại attempt 2 — 3 dòng FLAG-HIEN (20:48:41/43/45Z) mất khỏi đĩa. Không ảnh hưởng verdict (attempt 1 abort đúng gate, exit=2, không .rgb), nhưng mất bằng chứng gốc. Đã ghi lại trong bản LIMITS này.
3. **tsc-fromroot chạy sai cwd (21:45:02–21:45:40Z):** lần 1 gọi script wrapper không tồn tại (rc=127); lần 2 `npx tsc` chạy từ /home/hatch thay vì repo-1 (rc=1, cảnh báo yarn). Đã chạy lại với `cd ~/workspace/repo-1` đúng, rc=0 (21:47:02Z). Log lần sai vẫn giữ trong `tsc253-fromroot.log`? — KHÔNG: file log đã bị ghi đè bởi lần chạy đúng (446 B). Lần sai chỉ còn trong output exec. (Ghi chú để T10 đối chiếu: log tsc-fromroot hiện tại chỉ chứa lần chạy đúng rc=0.)

## 1. Harness N2a lần 55 — 55/56 ×3, chỉ N2a rớt — GIỮ CHƯA, lần thứ 55

- Chạy 20:40:26–20:43:17Z (run 1: 20:40:26–20:41:17Z ~51 s; run 2: 20:41:26–20:42:17Z; run 3: 20:42:17–20:43:17Z), attempt 1 cả ba, rc=1 (đúng kỳ vọng — N2a rớt).
- Reports: `parity253-report-run{1,2,3}.json` — 101.917 / 101.918 / 101.918 B; md5 `f50eee0b…` / `12e46b04…` / `54ef6da9…` (chỉ khác `generatedAt` + thời gian wall-clock ffmpeg trong ghi chú N11b).
- **Kết quả: passed=55, total=56, noted=11 — cả 3 run.** Chỉ N2a (`N2a-pitch-artifact-440`) rớt; 55 check còn lại ĐẠT.
- **N2a bit-identical trên cả 3 run VÀ giống hệt 250/251/252:** worstErr 0,39800236722239146 st; worstAM 0,533859756390392; worstSB 0,16009137668798298. Chi tiết: +12 err +0,176 st, AM 0,453; −12 err −0,398 st, AM 0,525; +7 err +0,111 st; −7 err −0,243 st. Tiêu chí: |sai số| ≤ 0,5 st (ĐẠT — 0,398), AM depth ≤ 0,35 (**RỚT — 0,5339**), sideband ≤ 0,25 (ĐẠT — 0,160). Chỉ khác nhau giữa các run: `ffmpeg_audio_only_decode_s` trong ghi chú N11b (24 dòng diff — cùng phương sai đã biết từ 249/250/251/252).
- **Đề xuất: GIỮ CHƯA, lần thứ 55.** Lý do (chẩn đoán P4-205, đứng từ 208): AM rớt là giới hạn cấu trúc của 2-delay (triệt tiêu chồng lấn tại điểm crossfade 50/50 khi hai bản delay ngược pha); quét W chỉ dời điểm rớt giữa các f0; KHÔNG có W nào qua lưới 24 điểm; square-crossfade qua sim nhưng tạo click ~1,9 nên không phải hướng sửa; P1 KHÔNG sửa N2a bằng chỉnh tham số. Parent chọn (A) GIỮ N2a CHƯA từ đợt 208 (lần 12 ở đợt 208), owner P4 từ 205. Từ đợt 196: 2-delay chỉ còn là FALLBACK khi PSOLA upgrade thất bại; verdict đường chính ở N12/N12a/N2-headed.

## 2. MAE probe P4-253 — 22/22 PASS, validity 20/20 (attempt 2)

### 2.1 Chạy

- Attempt 1 (20:47:40–20:48:45Z): ABORTED đúng gate (§0.2), exit=2, không .rgb. Source không đổi trong attempt 1.
- Attempt 2 (21:21:11–21:34:20Z): vite dev:5561, DISPLAY:196, rc=0. Manifest `headed-parity-p4/probe-253-p4-parity-results.json` (280.051 B; `when` 21:34:20.102Z; pass 22/22). 20 file .rgb. Validity: total 20, valid 20, invalid [] (attemptsHistogram: 1→16, 2→2, 3→2). So với 252 (19/20 valid): tốt hơn.
- Compare (rc=0, 21:34:46Z, gate CLEAN): 22 dòng trong `headed-parity-p4/compare-253-p4-results.json`.

### 2.2 MAE từng variant (run P4 — code 252-final, flag false)

| slot | MAE |
|---|---|
| shaky720/none | 12,432 @rawCt 2,033 s |
| shaky720/stab6 | 18,9195 |
| shaky720/stab10-t1 / t2 / t3 | 19,8397 / 17,2638 / 20,183 → **trung bình 19,0955** |
| shaky720/stab15-t1 / t2 / t3 | 26,2762 / 24,8725 / 12,5447 → **trung bình 21,2311** |
| shaky720/stab21-t1 / t2 / t3 | 12,4587 / 15,2342 / 15,7362 → **trung bình 14,4764** |
| shaky720/bal-t1 / t2 / t3 | 15,498 / 21,1364 / 14,9607 → **trung bình 17,1984** |
| static720/stab10 | 2,2926 |
| noisy720/d05 | 5,0192 |
| noisy1080/d05 | 4,9827 |
| interlaced720/deint0 | 2,4 |
| comb720/deint-d05 | 5,9111 |
| shaky1080/bal | 18,3622 |
| shaky720/stab15-vs-stab20 | 25,0238 |
| shaky720/stab21-vs-stab20 | 15,0054 |

- **Slot xác định (deterministic) khớp tuyệt đối với 252:** noisy720/d05 5,0192; noisy1080/d05 4,9827; deint0 2,4; comb 5,9111 — giống hệt P1-252 run1 và P4-252 run3. static720/stab10 2,2926 (≈ 2,2927/2,2929 của 252). → Pipeline compare + đường denoise/deinterlace không đổi.
- **Tệ hơn 252 run3 (stab10 17,31 → 19,10):** xem §2.4.
- Validity stress do tải: stab15-t3 cần 3 attempts (tracked=63), stab21-t2/t3 cần 2 attempts, shaky1080/bal cần 3 attempts — cuối cùng đều valid. stab15-t1 tracked chỉ 5 (vừa đủ valid).

### 2.3 P1 sửa source GIỮA probe P4 — và vì sao run P4 vẫn đo code trước edit

- P1 sửa 2 file trong lúc attempt 2 của P4 đang chạy: `stabilizePreview.ts` mtime 21:21:40.9Z (md5 a16c275b → c008b505); `preview.tsx` mtime 21:22:07.8Z (md5 45683954 → 184775a8).
- Dev server của P4 start 21:21:11Z, app mount 21:21:39.906Z — các module được fetch/evaluate TRƯỚC cả hai lần edit; các lần loadSeed reload sau đó dùng cùng URL → transform cũ theo cơ chế dev-cache (§3.2: cùng URL → stale V1; chỉ URL mới có query mới → V2).
- Bằng chứng độc lập: các slot xác định khớp tuyệt đối với 252 (xem §2.2) — nếu dev đã pick code mới, các slot denoise/deinterlace (không chạm stabilize) vẫn khớp, nhưng các slot stabilize (stab10/15/21/bal) cũng không lệch có hệ thống theo hướng code mới (so với P1 run1 đo code mới ở §13: stab10 19,24 vs P4 19,10 — gần nhau; stab15 20,98 vs 21,23 — gần nhau). Kết luận: **run P4 đo code 252-final (flag false), KHÔNG đo code mới của P1.** Parent/T10 đối chiếu với P1-253 (P1 ghi md5 source lúc probe của họ start).

### 2.4 Vì sao MAE tệ hơn 252 — tải, không phải code

- **Tải đồng thời chưa từng có:** probe P4 chạy CÙNG LÚC với probe P1-253 (dev:5560) + P3 analysis. FPS: off 11,09 paints/s (252 run3: 30,85); stab10 8,04 (0,72×); bal 4,34 (0,39×). Delays snapshot 233–500 ms (252: ~200–300 ms). playhead-fps: off 11,09 / stab10 7,56 / bal 4,11.
- **Tracking đắt hơn ~3×:** stab10 16,8 ms/lần (capture 3,13 + search 14,04 + ring 8,64; n=33; folded 35/35) vs 5,54 ms/lần ở 252 run3. bal 15,55 ms/lần (capture 5,79 + search 11,44 + ring 6,73; n=20; folded 21/21). renderFrame: off mean 21,04 ms (median 9,1; n=54) / stab10 mean 45,65 ms (median 21,2; n=35) / bal mean 67,91 ms (median 73,5; n=21). → **Khẳng định "tracking rẻ hơn thật ~2×" của 252 KHÔNG tái diễn trong điều kiện tải này** — con số 5,54 ms/lần là đo lúc tải nhẹ; dưới tải nặng (2 probe song song) tracking lên 16,8 ms/lần. Parent quyết có cần đo lại tracking lúc tải nhẹ (như brief P1-253: "FPS ≥1,00× re-measure at light load") hay không.
- **Biến thiên chọn frame lớn trong nội bộ từng run:** stab15 của P4: t1 26,28 / t2 24,87 / t3 12,54 (t3 dùng attempt 3, tracked=63); stab10 của P1 run1: 14,81 / 24,30 / 18,60. Trung bình 3 slot có biên sai rộng — chênh lệch stab21 giữa P4 (14,48) và P1 run1 (21,61) nằm trong biên này (xem §13.2), KHÔNG đủ kết luận code mới làm stab21 tệ hơn.
- **Slot none (12,432 @rawCt 2,033 s) vs P1 run1 (2,1818 @rawCt 2,133 s):** none MAE bị chi phối bởi frame-timing mismatch (preview bắt frame ở currentTime khác render reference), không phải code. 252: P4 none 14,7502 @rawCt 2,067 s; P1 none 2,18/2,26 @rawCt 2,133 s — cùng mẫu: rawCt khác → MAE khác hẳn. Slot none KHÔNG dùng được làm thước so sánh code.

### 2.5 Đối chiếu với 252 (run P4)

| | 252 run3 (P4) | 253 run (P4) |
|---|---|---|
| stab10 trung bình | 17,31 | 19,0955 |
| FPS off / stab10 / bal | 30,85 / — / — | 11,09 / 8,04 / 4,34 |
| tracking stab10 | 5,54 ms/lần | 16,8 ms/lần |
| validity | 19/20 | 20/20 |
| pass | 22/22 | 22/22 |

## 3. Cơ chế serve của probe P1 — ĐÃ LÀM RÕ (DEV ≠ PREVIEW)

### 3.1 Kết luận tóm tắt

1. **vite PREVIEW serve theo DISK từng request** — không giữ bundle trong bộ nhớ server. Code vite 6.4.5 (`node_modules/vite/dist/node/chunks/dep-CkSfqg8D.js`): preview dùng sirv với `dev: true` → `viaLocal` (existsSync + statSync + stream từ disk mỗi request), `Cache-Control: no-cache`, ETag từ size+mtime. Thí nghiệm trên bản copy dist (/tmp/serve253, port 5199): (A) ghi đè file bundle trên disk giữa chừng, cùng tên file → server phục vụ ngay nội dung mới (ETag mới, 200 trên If-None-Match cũ); (B) đổi index.html sang tên bundle mới → phục vụ ngay. **Preview KHÔNG giữ bundle trong bộ nhớ phía server.** Trang ĐÃ LOAD giữ JS cũ trong bộ nhớ trình duyệt; chỉ (re)load mới fetch bundle mới. → Xác nhận lời giải của P2-252 (volkey run 7 load bundle cũ trước khi dist đổi 18:47:17Z thì không bị ảnh hưởng; run 8 load mới sau khi đổi thì chạy trên B6fQ6OR6).
2. **Probe P1 KHÔNG dùng preview — nó spawn vite DEV** (log probe-run1 dòng 1: "vite dev:5560"; spawn `vite -c vite.p4.config.mjs --port …`, cwd WEB_DIR). Dev serve source đã transform từ moduleGraph trong bộ nhớ; invalidation phụ thuộc file watcher. Config thực tế của probe (đọc từ file config do lần chạy abort của P4 ghi ra, `/tmp/round253-p4/vite.p4.config.mjs`): `server: { hmr: false, watch: { ignored: ["**/**"] } }`.
3. **Thí nghiệm dev-cache** (app vite tối thiểu, /tmp/devtest253, port 5198): sau khi sửa source giữa chừng, fetch CÙNG URL trả về STALE V1 (sourcemap còn sourcesContent cũ); fetch với query mới (`?t=999`) trả về FRESH V2. → Với config của P1, reload thường serve transform cũ từ bộ nhớ; chỉ process server mới (hoặc URL có query mới) mới nhận edit.

### 3.2 Timeline 252 ĐƯỢC SỬA (từ log + mtime)

- P1 build run 1 18:46:50–18:47:18Z → B6fQ6OR6. P1 run1: vite dev start 18:47:26Z, app mount 18:47:52Z, snapshot tới 19:01:02Z; **KHÔNG có edit source nào trong lúc run1 chạy** (edit tiếp theo 19:02:35Z). **→ Run1 = code 252 thuần, KHÔNG hỗn hợp, KHÔNG code cũ. Đổi dist 18:47:17Z KHÔNG LIÊN QUAN tới probe dev** (xong 9 s trước khi dev server start; dev không bao giờ đọc dist).
- P1 run2: dev start 19:03:21Z, SAU edit blur 19:02:35Z → run2 = code blur-experiment (giải thích số denoise khác của run2).
- P4 run3: dev start 19:59:45Z → code cuối (flag false + stabilizePreview 19:28:18Z).
- **→ Pooled 3-run 252 trộn BA trạng thái source (run1: 252-no-blur; run2: blur-experiment; run3: final), không phải "2 code qua dist".** P4-252 §2.1 sai tiền đề (tưởng probe dùng PREVIEW); agg-252 §13 "run1 = HỖN HỢP" cũng không áp dụng cho probe dev. Parent phán lại §2.1. Pooled 3-run VẪN GIỮ làm headline đứng theo quyết parent-252 (stab10 pooled 17,60).

### 3.3 Câu đố byte-identical — ĐÃ GIẢI (nhờ A/B của P1-253)

- Flag FALSE → B6fQ6OR6 (1.806,85 kB); flag TRUE → wkhgRz3Z (1.807,42 kB, +569 B); pristine-1/2 → B6fQ6OR6. Flag là `export const STABILIZE_FOLD_BLUR_OFFSCREEN` trong `stabilizePreview.ts:158`.
- Timeline: flag true từ edit 17:54:28Z nhưng call site vắng khỏi preview.tsx tới 19:02:35Z → build 18:47 tree-shake flag chưa dùng; build 19:29 (flag về false 19:28:18Z) tree-shake nhánh chết → byte-identical B6fQ6OR6.
- Lưu ý: tên bundle đã minify nên grep `enhanceBlurOverlaySource` trong bundle chứng minh được gì (0 hit); bằng chứng là kích thước + A/B build.

### 3.4 Trạng thái hiện tại (22:05Z)

- Source: flag FALSE (`stabilizePreview.ts:158`); call site CÓ MẶT (`preview.tsx:6225` gọi `enhanceBlurOverlaySource`).
- dist sau batch P4-253 (21:50:12Z): `index-B6KfUCUQ.js`, 1.807.653 B, md5 `72b27b59649f9936442c7f57f108c526`; index.html trỏ B6KfUCUQ; bundle cũ B6fQ6OR6 đã bị vite build thay thế (không còn trên disk).
- P1 run2 (probe-runB, dev:5560, start 21:48Z) đo SOURCE, không bị ảnh hưởng bởi đổi dist. Pan experiment của P1 (preview:5193) kết thúc 21:49:48Z — TRƯỚC khi P4 build (21:50:12Z) nên không bị bundle đổi cắt ngang (P4 đã chờ pan xong mới build — xem §12).

### 3.5 Thống nhất với P1-253

P4 đã đối chiếu: P1-253 LIMITS CHƯA NỘP lúc P4 viết bản này (22:05Z) — P1 đang chạy run2. Các điểm cần P1 xác nhận trong LIMITS của họ: (a) md5 source lúc dev start của run1/run2; (b) A/B flag builds (đã có trong log `round253-p1/build253-*.log`); (c) comb re-check multi-seek (compare của P1 có 3 slot seek: seek1 9,5536 / seek2 5,9111 / seek3 10,7477 — xem §13.3); (d) FPS ≥1,00× re-measure at light load; (e) 5-block grid / weak 1080 estimator. P4 sẽ đối chiếu lại khi P1 nộp (T10/parent tổng hợp).

## 4. Đối chiếu độc lập P3-253 — KHỚP 17/17 mục với P3-253 LIMITS

P4 phân tích độc lập 6 JSON của P3-253 (`round253-p3/audio-probe-253-*.json`) bằng script sao từ kit 252 (analyze/phase/clamp/replay/n11b/early-rate/drift/driftstats/r2p/longA-dive). Output trong `scratch/*253-p4-out.txt` + `longA253-dive-*.log` (chạy lại sau reboot, §0.3). P3-253 LIMITS đã nộp (`docs/PHASE9_ROUND253_P3_LIMITS.md` +.done). **Mọi số dưới đây KHỚP với P3-253 LIMITS** (đã đối chiếu từng mục với §1(B)/§11/§13 của P3-253); khác biệt duy nhất là cách trình bày.

### 4.1 Records + playOk (2 định nghĩa — xem §5)

- Records 253: **41.389** (driver 38.095 + smoke 3.294): a 7.064 / b 7.331 / c 7.266 / d 7.622 / long 8.812 / smoke 3.294 (ph1: 4.615 / 4.755 / 4.777 / 4.866 / 6.482 / 1.442). Bundle B6fQ6OR6 ở cả hai đầu mọi pass; boot num 214 trong cả 6 JSON (P3 đã sửa lỗi BOOT_NUM=None của 252).
- playFalse **0** mọi pass/pha. playOk Δ — **End-def** (countersEnd, ph1+ph2): driver **2.021** / smoke **218** (per-pass End: a 382, b 366, c 373, d 363, long 537, smoke 218). **ph1-def** (first-c→last-c trên records ph1): driver **1.421** / smoke **107** (a 257, b 247, c 250, d 248, long 419, smoke 107). Cả hai định nghĩa đều được P3 và P4 xác minh độc lập cho 253 (xem §5.2).

### 4.2 J live + decode đầu + flush

- **J live ph1: 28/28, 0 trượt** (long 8, a/b/c/d 5 mỗi pass; smoke 1/1).
- Decode đầu: long 2,359 s; a 2,329 s; b 1,494 s; c 2,307 s; d 2,064 s — nhanh hơn nhiều so với 252 (tải nhẹ lúc P3 chạy).
- **Flush ≥6 s ph1: 0/33** (a–d 0/6 mỗi pass, long 0/9, smoke 0/2); mọi pha driver 0/48. Flushes 558–4.779 ms. **Cải thiện lớn so với 252 (22/42).**
- (A) mechanism: marker S1 20:48:06Z = +12m15s sau khi mở đợt (20:35:51Z), SAU mốc 10 phút (20:45:51Z) 2m15s — KHÔNG sớm (P3-253 xác nhận; P2-253 cũng ghi marker không sớm).

### 4.3 playClamped

- **42 events, Δ46** — driver 37 bước Δ41, smoke 5 bước Δ5; **TOÀN BỘ là (iii) mép trên, 0 KHAC, 0 (i) mép dưới.** Không có event nào với ph trong [300,1, 300,2) nên band mới [300,1, 300,6] của P3 không đổi phân loại so với band cũ. **Clamp (i) = 0, đợt thứ 3 liên tiếp.**

### 4.4 Replay ph≤270.6

- **Tổng 319** (ph1: long 71, a/b/c/d 44 mỗi pass, smoke 6 = 253; ph2: 66). So sánh đúng định nghĩa với 252: tổng 252 là 277 (ph1 236 + ph2 41) → **253 tăng +42** (một phần do sampling dày hơn: records 41.389 vs 26.925).

### 4.5 RMS=0 (A) — KHÔNG ĐẠT, chuỗi 2 → 0 (ĐỨT)

- **2 mẫu RMS=0 ở pass d (idx 663–664, wall 44 ms, ctxT 18,384–18,431, ph=290,4333); 0 chuỗi ≥3; không playFalse/clamp/hbr kèm.** (A) bất-kỳ-mẫu = 2 mẫu → KHÔNG SẠCH. **Chuỗi (A) 2 → 0 (ĐỨT; 251: 0→1, 252: 1→2).** P3-253 đề xuất chuỗi 2 → 0; parent quyết. P2-253 §0 đồng thuận: "(A): MARKER KHÔNG SỚM NHƯNG P3 BÁO RMS=0 → (A) KHÔNG ĐẠT (P3 QUYẾT)".

### 4.6 PFR + demux

- **PFR: 0/291** (cộng dồn 285 + 6).
- **Demux >900 ms: 0 sự kiện mới** (max driver 537 ms — long rebuild #1; smoke 809 ms — ph2 redecode) → **pool GIỮ 65.**

### 4.7 N11b — CHUẨN n 65 → 67 (đã vá baseline)

- **Lỗi baseline do P4 tự bắt + sửa:** script n11b253-p4.py ban đầu vẫn dùng baseline list của 250 (n=63), thiếu 2 điểm của 252 (a 5,388 s + c 3,885 s) — cùng mẫu lỗi stale mà P4-250 đã sửa trước đây. P4 vá (gate CLEAN 21:26:17Z) thêm 2 điểm vào cả hai list (asserts cập nhật 206,590 / 221,784). **Kết quả sau vá:**
  - CHUẨN n **65 → 67** (total 206,590 → 210,983; mean 3,178 → 3,149; median 2,530 → 2,475; ĐẠT 57/65 → 59/67). +2 điểm: a 2,329 s, d 2,064 s (cả hai eligible, load1 0,65/1,08 < 1,2; b 1,494 s và c 2,307 s KHÔNG eligible, load1 1,29/2,11 > 1,2; long 2,359 s eligible làm P4-reference).
  - THAM CHIẾU P4: n 69 → 72 (total 221,784 → 228,536; mean 3,214 → 3,174; median 2,526 → 2,474; ĐẠT 60/69 → 63/72).
  - THAM CHIẾU P3 (CHUẨN-253 + long-253): n=68, total 213,342, mean 3,137, median 2,474, ĐẠT 60/68.
- P3-253 LIMITS báo số N11b giống hệt (n 65→67, v.v.) — đối chiếu chéo xác nhận.

### 4.8 Re-decode [270,300] — 4/5 nhanh hơn

- long −543 ms; a −434 ms; **b +493 ms (CHẬM HƠN)**; c −153 ms; d −347 ms; smoke +3.635 ms (chậm hơn nhiều, ph2 redecode 5.782 ms). Cộng dồn 130/170 → **134/175**. **b chậm 3 đợt liên tiếp** (251: +1.994 ms; 252: +100 ms; 253: +493 ms).

### 4.9 Sampler v2 — KHÔNG CHẠY

- Early-rate long+a 0/15 = 0,0% ≤ 15%; không có cờ SAMPLER253-ON; sampler samples n=0 mọi pass.

### 4.10 Drift S2 — cải thiện mạnh

- **68 cụm / 436 thô / 431 lọc** (252: 111/633/624). Cụm theo pass: long 18, a 16, b 6, c 11, d 17. Thô (analyze, pre-filter): long 116, a 100, b 51, c 52, d 117; lọc (sau lagging-peak filter): long 113, a 100, b 51, c 51, d 116 (filter loại 5: long −3, c −1, d −1). Mute events: a 73, b 79, c 69, d 65, long 120, smoke 28.
- Chi tiết cụm: `scratch/longA253-normal-{a,b,c,d,long}-clusters.json` + `longA253-dive-{a,b,c,d,long}.log` (2,68 MB, chạy lại sau reboot).

### 4.11 J15/J12 (r2p)

- Pool **1.264 rebuilds** (+28 vs 1.236). **J15 0/1.264, biên 0,318 s KHÔNG ĐỔI (lần thứ 18).** J15>15 s: 530 (+1: 253-long #3, decode-trước 4,980 s → J15 15,940 s, decode-sau 2,982 s, không phân biệt); distinguishing-real vẫn 6. J12>12 s: 658 (+2: 253-long #2 preload 12,085 s + #3 15,940 s), distinguishing-real vẫn 24. D-san12 miss vẫn 3/1.264 (224-a #1, 226-c #7, 252-long #1 — không mới). A 37, B 12, C 19, E 33, F 11, G 12, H 9, I 4, J/J15 0 (cùng số với 252 trừ pool tăng). H1/H4 miss 1/1.264 (226-c #7); H2/H3 0.

## 5. Đối chiếu lại 2 mục lệch với P3 (đợt 252) — ĐÃ GIẢI QUYẾT

P4 đếm lại từ JSON gốc của round251-p3 và round252-p3 bằng script viết mới `scratch/recount252-p4.py` (output `scratch/recount252-p4-out.txt`; chạy lại sau reboot, khớp từng số với bản chạy trước reboot). P3-253 LIMITS §11 độc lập đi tới cùng hai kết luận.

### 5.1 Records driver 252 — P3 ĐÚNG (24.754), P4 SAI (24.925)

- Đếm lại từ JSON gốc: a 4.532 / b 4.767 / c 4.837 / d 4.811 / long 5.807 = **driver 24.754**; smoke 2.171; **tổng 26.925**.
- Số 24.925 của P4-252 là **lỗi cộng (+171)** — chỉ xuất hiện trong prose §4 của P4-252, không có output nào đứng sau. Chính file `analyze252-p4-out.txt` của P4 cũng ghi header tổng từng file là 24.754.
- Kiểm chéo 251: cả hai bên đều đồng ý 27.899 — đã xác minh (driver 25.091 + smoke 2.808).

### 5.2 playOk Δ 252 — CẢ HAI đều đúng số học, KHÁC ĐỊNH NGHĨA

- **P3 (whole-pass: countersEnd.playOk, ph1+ph2):** 252 driver **1.816** / smoke **151** (per-pass End: a 336, b 322, c 326, d 337, long 495, smoke 151).
- **P4 (ph1-only: first-c→last-c trên records ph1):** 252 driver **1.274** / smoke **76** (a 223, b 220, c 220, d 220, long 391, smoke 76).
- Ở 251 **CẢ HAI bên đều dùng định nghĩa End** (1.828/199 — đã xác minh lại: End-def 251 = driver 1.828 / smoke 199; ph1-def 251 sẽ là 1.296/87); P4-252 đổi sang ph1-only mà không ghi rõ sự đổi định nghĩa.
- Cho 253, cả hai định nghĩa đều đã được cả hai bên xác minh độc lập (xem §4.1): End-def 2.021/218; ph1-def 1.421/107 — khớp tuyệt đối.
- P3-253 §11 đề xuất (parent quyết): **GIỮ MỘT định nghĩa duy nhất cho playOk Δ.** P4 đồng thuận cần một định nghĩa; không đề xuất chọn định nghĩa nào (P3 là chủ sở hữu thước — parent phán).

## 6. Scan DECODE S1/D1/G1 đợt 253 — S1: 1 file log của P2 (append); còn lại 0

- Ranh giới (P3-253): S1 [20:48:06Z, 20:51:11Z] (smoke), D1 [20:51:27Z, 21:20:21Z] (driver, marker GO 21:20:21Z), G1 16 s [20:51:11Z, 20:51:27Z].
- Phương pháp: lần 1 dùng python os.walk + `stat -c %w` từng file — CHẬM, bị reboot giết giữa chừng (session proc_9a7deea7cff8, SIGTERM, 0 dòng output). Lần 2 (21:42Z, sau reboot): `find -newermt/-newerBt` trên hidden_files + repo-1 (trừ node_modules) — nhanh, đầy đủ. Output: `scratch/decode-scan253-out.txt`.
- **S1: 1 file — `round253-p2/volkey253-run2.log`, sinh 20:47:27Z (TRƯỚC S1), mtime 20:49:20Z (TRONG S1)** — append log trong S1, cùng mẫu 252 (P2 volkey252-run2.log). P2-253 §6 tự báo: run 2 bắt đầu trước khi marker lên; guarded-write đã chặn đúng lần ghi JSON (lần thứ 4 liên tiếp cứu P2). **Parent phán có tính là vi phạm DECODE hay không.**
- **G1: 0 file. D1: 0 file** (hidden_files, trừ P3/P4). **Birth S1/D1: 0 file. repo-1 (trừ node_modules): 0 file trong S1/D1. dist: 0 đổi trong cửa** (B6fQ6OR6, mtime 20:47:08Z — trước S1).
- Khớp P3-253 §13: "S1: P2 append 1 file log (sinh TRƯỚC S1); D1: 0 file; G1: 0; birth 0; repo-1 0; dist 0 đổi".

## 7. Cửa W1 — P4 không quan sát cửa nào; T4 CHƯA NỘP

- P4 không gặp cửa W1-ACTIVE nào trong cả đợt (mọi lần gate-check của P4: W1 absent ×3 — xem §0.2).
- **T4-253 CHƯA NỘP lúc P4 viết LIMITS này (22:07Z)** — T4 là chủ sở hữu cửa W1; parent/T10 đối chiếu T4. P2-253 §6: "P2 không gặp cửa W1 nào trong cả đợt (T4-253 CHƯA NỘP lúc P2 viết)". T56-253 §1: "0 cửa W1 quan sát được tới lúc đóng cờ".
- Lịch sử chuỗi W1 (từ parent-252): W1 vi phạm đợt 252 (F-252-T4-1) — chuỗi 1 → 0 (ĐỨT). P4 không có dữ kiện mới về W1 đợt 253.

## 8. Fail-stop F-240-P4-1 — VẪN GIỮ (3× BLOCKED, rc=3)

- Kiểm 21:36:32Z (gate CLEAN): script `scratch/failstop253-test.sh` với marker GIẢ `/tmp/failstop253-test/DECODE-MEASURING` → tsc253-fromroot attempt 1/2/3 đều **BLOCKED precheck** → FAIL-STOP rc=3, batch DỪNG, không sang bước sau. Log `scratch/failstop253-test.log` 210 B (cùng cỡ 247–252). Marker giả đã xóa sau kiểm (thư mục /tmp/failstop253-test không còn).
- **F-240-P4-1 VẪN GIỮ.**

## 9. Guard (A) — mock rc=0 + A/B 21/21 ✓

- Mock `scripts/playfalse253-run.mjs` (gate CLEAN 21:36:40Z, via `gate-run253.sh`): rc=0. Output `scratch/playfalse253-out.txt` (2.209 B): "fingerprint=CO unitControl=OK negativeControl=OK — VERDICT: FIX (A) ĐÃ KIỂM CHỨNG — clamp C3-loop no dung luc trigger that, playFalse giu 0".
- A/B `scratch/playfalse-ab253-run.mjs` (gate CLEAN 21:37:03Z): rc=0, **21/21 ✓** (2.032 B). "P4-AB: PASS — fix (A) doi chu ky 241 (pf+1,hbr+1,po+1,pc+1,hlr+0) thanh (pc+1,hlr+1,pf 0); cung trigger, cung hinh hoc."
- Lưu ý: guard (A) kiểm chứng bằng mock + A/B vẫn PASS — nhưng (A) trên dữ liệu P3-253 thật KHÔNG ĐẠT do 2 mẫu RMS=0 ở pass d (§4.5). Hai việc khác nhau: mock chứng minh fix đúng cơ chế; dữ liệu thật cho thấy im lặng vẫn xảy ra (parent phán — có thể là nguyên nhân khác, không phải C3-loop).

## 10. Kit — script + kiểm tra sed-copy

- Kit copy sed 252→253: 23 file. Đã kiểm mọi đường dẫn tuyệt đối sau copy (bài học 252 — 3 lỗi sed): probe MEDIA = round245-p1/round244-p1 (ĐÚNG); compare OUT = round245-p1/out (ĐÚNG); run-heavy watcher = `$WDIR/scratch/watch-flag253-p4.sh` (ĐÚNG).
- **Bắt + sửa live 1 lỗi sed r2p:** dòng glob round252 bị sed thành round253 (pool chỉ còn 1.202) — đã thêm lại dòng round252 (pool đủ 1.264; xem §4.11).
- **Bắt + sửa live 1 lỗi n11b baseline** (thiếu 2 điểm 252 — xem §4.7).
- Script mới đợt này: `compare-253-p4-p1run1.mjs` (bản compare trỏ sang thư mục P1 run1 + manifest P1 — xem §13); `recount252-p4.py` (viết mới sau reboot — xem §5). Tất cả script .mjs `node --check` OK; .py `ast.parse` OK; .sh chmod +x.
- Repo scripts mới (stage trong batch, §12): `scripts/parity253-run.mjs`, `scripts/parity253-run-test.mjs`, `scripts/playfalse253-run.mjs`, `scripts/playfalse-trigger253.test.ts`.

## 11. Bảng đối chiếu P3↔P4 (253)

| mục | P3-253 LIMITS | P4-253 độc lập | kết luận |
|---|---|---|---|
| records tổng | 41.389 | 41.389 | KHỚP |
| records driver / smoke | 38.095 / 3.294 | 38.095 / 3.294 | KHỚP |
| playOk End-def driver / smoke | 2.021 / 218 | 2.021 / 218 | KHỚP |
| playOk ph1-def driver / smoke | 1.421 / 107 | 1.421 / 107 | KHỚP |
| playFalse | 0 | 0 | KHỚP |
| J live ph1 | 28/28 | 28/28 | KHỚP |
| flush ≥6 s ph1 | 0/33 | 0/33 | KHỚP |
| clamp events / Δ | 42 / 46, toàn (iii) | 42 / 46, toàn (iii) | KHỚP |
| replay tổng | 319 | 319 | KHỚP |
| N11b CHUẨN n | 65→67 | 65→67 | KHỚP |
| re-decode 4/5 nhanh hơn | long −543, a −434, b +493, c −153, d −347 | giống hệt | KHỚP |
| RMS=0 (A) | 2 mẫu pass d | 2 mẫu pass d idx 663–664 | KHỚP |
| PFR | 0/291 | 0/291 | KHỚP |
| demux >900 ms mới / pool | 0 / 65 | 0 / 65 | KHỚP |
| sampler v2 | KHÔNG chạy | KHÔNG chạy (0/15 = 0,0%) | KHỚP |
| drift S2 cụm / thô / lọc | 68 / 436 / 431 | 68 / 436 / 431 | KHỚP |
| J15 / biên | 0/1.264 / 0,318 s | 0/1.264 / 0,318 s | KHỚP |
| DECODE scan | S1: P2 append 1 log; D1 0; G1 0 | giống hệt | KHỚP |
| (A) marker sớm? | KHÔNG sớm (+12m15s) | KHÔNG sớm | KHỚP |

**Kết luận: 17/17 mục KHỚP. Không còn mục lệch nào giữa P3-253 và P4-253.**

## 12. Batch — tsc ×2 rc=0, vite rc=0 (→ B6KfUCUQ), parity-test 40/40, wide 20/20

- Chạy 21:45:02–21:50:34Z (gate CLEAN trước mỗi bước). Log: `scratch/tsc253-fromroot.log`, `tsc253-appsweb.log`, `vite253.log`, `parity253-test.log`, `wide-rederive-253.log`.
- **tsc-fromroot rc=0** (21:47:02Z): `npx tsc --project apps/web/tsconfig.json` từ repo root. (2 lần chạy sai trước đó do sai cwd — xem §0.4.3; log hiện tại chỉ chứa lần chạy đúng.)
- **tsc-appsweb rc=0** (21:48:26Z): `cd apps/web && npx tsc`.
- **parity-test rc=0** (21:48:45Z): `node scripts/parity253-run-test.mjs` — **PASS 40 test**.
- **vite build rc=0** (21:50:12Z): `cd apps/web && npx vite build` — built in 11,08 s. **Bundle MỚI `index-B6KfUCUQ.js`, 1.807.653 B, md5 `72b27b59649f9936442c7f57f108c526`** (xem §3.4). P4 đã CHỜ pan experiment của P1 (preview:5193) kết thúc 21:49:48Z mới chạy build, để không đổi bundle giữa chừng dưới preview của P1.
- **wide-rederive rc=0** (21:50:34Z): `node scratch/wide-rederive-253.mjs` — KẾT HỢP 20/20 | band 20/20 | WIDE 20/20 (run1 + run2 fallback=false −12, mỗi run 10/10).
- Bundle sau batch đã được P2-253 xác nhận độc lập (preview postfix 21:54:36Z + chạy lại 21:57:00Z trên B6KfUCUQ, cùng kết quả 0,0131 vs 0,0135 dB, md5 `72b27b59` — xem P2-253 §0).

## 13. Đối chiếu compare run 1 của P1 + pooled MAE (nhiệm vụ 2)

### 13.1 P1 run1 — số của P1 (từ manifest + compare của P1)

- Manifest `round253-p1/headed-parity/probe-253-p1-parity-results.json` (`when` 21:37:48.709Z; pass **25/25**; validity 23/23, invalid []; labelMode auto). Dev start sau edit 21:22:07Z → **code mới**.
- Profiles: off rfMeanMs 43,26 (n=21); stab10 rfMeanMs 107,23 (median 110,1; n=12), trackAvgMs 35,33 (n=11; capture 13,92 + search 29,11 + ring 23,55; folded 12); bal rfMeanMs 93,77 (n=7), trackAvgMs 5,38 (n=6). (P1 đo FPS theo cách riêng của họ — P1-253 LIMITS sẽ báo FPS; P4 chỉ ghi rfMeanMs gốc.)
- MAE (compare của P1, 25 dòng): stab10-t1 14,8093 / t2 24,3024 / t3 18,6003 → **19,2373**; stab15-t1 24,6823 / t2 22,4537 / t3 15,8009 → **20,9790**; stab21-t1 15,7261 / t2 25,4418 / t3 23,6594 → **21,6091**; bal-t1 18,158 / t2 18,181 / t3 16,5087 → **17,6159**; none 2,1818 @rawCt 2,133 s (giống hệt P1-252 run1: 2,1818 @2,133 s); static720/stab10 2,293; noisy720 5,0192; noisy1080 4,9827; deint0 2,4; comb 5,9111; shaky1080/bal 16,8506. Comb multi-seek (nhiệm vụ riêng của P1): seek1 9,5536 / seek2 5,9111 / seek3 10,7477.
- Slot xác định khớp tuyệt đối với run P4 và với 252 (5,0192 / 4,9827 / 2,4 / 5,9111 / 2,293).

### 13.2 Compare của P4 trên .rgb của P1 run1 — KHỚP TUYỆT ĐỐI với compare của P1

- P4 copy 20 .rgb + manifest của P1 run1 sang thư mục RIÊNG `headed-parity-p1run1/` (không chạm `headed-parity-p4`), chạy bản compare sửa đường dẫn (`scratch/compare-253-p4-p1run1.mjs`, gate CLEAN 21:40:01Z, rc=0) → `headed-parity-p1run1/compare-253-p4-p1run1-results.json` (22 dòng).
- **Kết quả: KHỚP 22/22 slot với compare của chính P1, sai số 0** (so từng MAE, diff = 0 trên cả 22 slot chung). 3 slot chỉ có trong compare của P1 là comb seek1/2/3 (P1 đo thêm; P4 không đo lại seek — ngoài phạm vi compare run 1).
- Lần chạy compare đầu (21:38:35Z) bị service restart (do reboot) cắt ngang sau khi đã ghi xong .cmp PNG nhưng chưa ghi JSON — đã chạy lại đầy đủ 21:40:01Z.

### 13.3 Pooled MAE

| variant | P1 run1 (code mới) | P4 run (code 252-final) | pooled-2 |
|---|---|---|---|
| stab10 | 19,2373 | 19,0955 | **19,1664** |
| stab15 | 20,9790 | 21,2311 | **21,1050** |
| stab21 | 21,6091 | 14,4764 | **18,0427** |
| bal | 17,6159 | 17,1984 | **17,4071** |

- **Pooled-3 CHƯA CÓ:** P1 run2 (probe-runB, start 21:48Z trên boot #215) — process đã dừng lúc ~22:08Z nhưng **P4 không tìm thấy manifest/log/output dir nào của run2 trên đĩa lúc 22:08:55Z** (find toàn bộ `round253-p1` + repo-1: 0 file `*runB*`; `headed-parity-runA/` là bản copy của run1 — cùng `when` 21:37:48.709Z, cùng số). P1-253 LIMITS CHƯA NỘP lúc P4 viết (22:09Z). **Pooled-3 (P1 run1 + P1 run2 + P4 run) do parent/T10 tính khi P1 nộp run2.** P4 KHÔNG tự suy đoán số run2.
- **Đọc pooled-2:** stab10 pooled-2 19,1664 — tệ hơn pooled 252 (17,60) và tệ hơn cả hai run riêng của 252. Cả hai run 253 độc lập đều ~19,1–19,2 → không phải lỗi đo đơn lẻ. Nguyên nhân chính theo P4: tải (2 probe song song + P3 analysis) + biến thiên chọn frame (§2.4). **Cần đo lại lúc tải nhẹ** (brief P1-253 đã có nhiệm vụ "FPS ≥1,00× re-measure at light load") trước khi kết luận code mới làm MAE tệ hơn.
- Chênh lệch stab21 (P1 run1 21,61 vs P4 run 14,48): nằm trong biên biến thiên nội bộ từng run (mỗi run có slot dao động 12,5–26,3) — KHÔNG đủ kết luận code mới làm stab21 tệ hơn; cần run2 + đo lại tải nhẹ.

## 14. Neo parent-252

- agg-252: `docs/PHASE9_ROUND252_LIMITS.md`, 92.254 B / `e722a369`, ĐỢT SẠCH #33, (q) parent-252 = 39. r252 = 13/39/39/33; 111–252 = 1.546/4.754/4.238/4.021; 204–252 = 609/2.826/2.658/2.614; 1–252 = 2.194/10.624/7.004/7.004.
- Chờ push 204–252 = 609 batch / 2.826 entry / 2.658 đường dẫn / 2.614 file mới (chưa tính đợt 253 — T56-253/T10 tổng hợp).
- **§14.2: P4 KHÔNG viết. Chỉ parent ở main chat viết §14.2.** Không có mục "ĐÓNG HẲN" trong bản này. Không có khẳng định nào gán cho parent.

## 15. Trạng thái các luồng khác (lúc P4 viết, 22:09Z)

- **Đã nộp:** P3-253, P2-253, T56-253, T01-253, T2-253, T7-253, T8-253.
- **Chưa nộp:** P1-253 (run2 không thấy manifest — xem §13.3), T4-253 (chủ W1), T5-253, T9-253, T10-253 (closer).
- **REBOOT #214→#215 lúc 21:38:36Z giữa đợt** (P2-253 §0, T56-253 §1): POSTBOOT #214 PASS đề xuất, FINAL-eligible (T2-254 phán); POSTBOOT #215 poll0 FAIL → poll1 PASS, đề xuất PASS, CHƯA FINAL.
- P2-253 verdicts (để T10 đối chiếu): tone 0/56 ĐẠT (chuỗi 7→8); VID 0/28 ĐẠT; cửa sổ đầu vid 4/4 SẠCH (parent quyết chuỗi); volkey A 7/8 (run 5 VƯỢT 0,398 dB — parent phán F-250-P2-1); W1' 4/4 ĐẠT (22 run ≤0,0315 dB); đồng hồ KHÔNG ĐẠT (chuỗi ĐẠT 3 → ĐỨT); (A) KHÔNG ĐẠT (RMS=0 — P3 quyết); POSTFIX MIX 2/2 SẠCH.
- T56-253: STALE GIỮ 20; prune 122 (1 xóa, queue 61→60, tồn đọng GIỮ 35); 1 cửa DECODE; 0 cửa W1 quan sát được; 0 vi phạm của T56; KHÔNG PUSH.

## 16. Stage — 3 cờ

- LIMITS: `docs/PHASE9_ROUND253_P4_LIMITS.md` (+ `.done` 0 B).
- Paths file: `~/workspace/repo-1-push/paths-loop/phase9-round253-p4.txt` (NUL-delimited, trailing NUL; liệt kê LIMITS + `.done` + 4 repo scripts). Không binary, không hidden_files, không dist trong batch.
- (Size/md5 3 cờ: ghi trong báo cáo cuối cho parent sau khi stage xong.)

## 17. Giới hạn + nợ

- Pooled-3 CHƯA CÓ (P1 run2 không thấy manifest — §13.3). P1-253 LIMITS CHƯA NỘP lúc P4 viết.
- T4-253 (W1), T5-253, T9-253, T10-253 CHƯA NỘP lúc P4 viết — parent/T10 đối chiếu W1 + ENOSPC + POSTBOOT.
- Slot none không dùng được làm thước so sánh code (§2.4). Tracking "rẻ ~2×" của 252 không tái diễn dưới tải nặng — cần đo lại tải nhẹ.
- Dive gate-check lapse + xóa log attempt 1 + tsc sai cwd (§0.4) — P4 tự báo, parent phán.
- /tmp bị xóa theo reboot — output phân tích đã chạy lại và ghi thẳng vào scratch; từ nay không dùng /tmp cho bằng chứng.
- Nợ đứng (không thuộc P4-253): file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` (số phận chưa quyết); ENOSPC do trần inotify 63.756 (T9/T5 lo).
