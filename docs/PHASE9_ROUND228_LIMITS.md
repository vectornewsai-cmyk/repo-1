# PHASE 9 — ROUND 228 LIMITS (Aggregate)
# Đợt 228 — Editing Core: Audio Mixer (đợt thứ 38 theo hướng mới, user ra lệnh 25/11)
# Mở: lượt cron 03:35 +07 04/12/2026 (run d7b65d91, boot #175 đề xuất) — Đóng: T10-228, 23:18–23:35Z 03/12/2026 (boot #176 đề xuất)
# Hạn cứng đợt 228: 23:35:51Z 03/12/2026 (12/12 cờ đã nộp trước hạn; T10 đóng trong hạn).
# Nguồn quyết: aggregate-227 BẢN PARENT 105.561 B / md5 c2ec0f08 (§14.2-227, 19 bullet (a)–(s));
#   aggregate-226 BẢN PARENT 54.459 B / 0af70ac3; aggregate-225 46.629 B / bc290ee2;
#   aggregate-224 64.039 B / 306a214b; aggregate-223 58.225 B / 82964e95;
#   GAP 2.926 dòng / 1.555.669 B / md5 6eb7fcdfe0a406d29b0e663a639e9be4 (§156 append hợp pháp của T01-228, 20:49:51Z 03/12).
#   T10 kiểm lại cả sáu lúc 23:11Z — KHỚP baseline lúc mở. KHÔNG dùng MEMORY.md làm nguồn quyết
#   (chỉ ghi nhận size/md5 trước/sau — xem §0). KHÔNG dùng AGENTS.md làm nguồn.
#   KHÔNG dùng hidden_files/round227-parent-verify/ làm nguồn quyết (NOTE.md mạo danh parent —
#   chỉ đối chiếu SAU khi đếm độc lập; đợt này không dùng cho bất kỳ quyết nào).
#   KHÔNG dùng muse.db làm nguồn quyết (trừ truy vấn (m)/token_usage của T2, ghi rõ từng số).
#   Script đếm T10-228: /tmp/count-228-t10.py (python) + /tmp/count-228-t10.sh (shell, đã sửa lỗi
#   trùng tên file trung gian — xem §11); log đếm nằm ngoài repo (không stage, như r226/r227).

## §0. Trạng thái đóng sổ

- **12/12 cờ + T10 = 13th.** Tất cả cờ nộp trước hạn cứng 23:35:51Z 03/12/2026 (T9 cuối
  cùng, LIMITS mtime 23:09Z; T8 22:40Z; P4 22:05Z). T10 kiểm lại từng file trên đĩa lúc
  23:11–23:18Z — KHỚP từng số với brief của điều phối (xem bảng §11). **KHÔNG có closer
  cạnh tranh** (parent đã kiểm subagent.list trước khi spawn T10).
- **REBOOT GIỮA ĐỢT — #175 → #176, 21:38:58Z 03/12.** #175 sống 3.861 s (btime 1796330077 →
  1796333938); boot hiện tại #176 đề xuất (btime 1796333938 = 21:38:58Z, boot_id
  `ff7da2af-0b2e-4404-8a95-29fecaa5324a`). Watcher-228 chết theo reboot; T8 harness dở dang
  (86n2 kẹt P6-wait); POSTBOOT #176 CHƯA CÓ — nợ T56-229. #174 đề xuất = `e89d21fc`
  (btime 1796319143, sống 10.934 s). **Số hiệu #174/#175/#176 do parent quyết lúc đóng;
  T10 KHÔNG tự xác nhận số hiệu.**
- **Nguồn ỔN ĐỊNH (kiểm 23:11Z — KHỚP baseline lúc mở đợt):** agg-223 `82964e95`,
  agg-224 `306a214b`, agg-225 `bc290ee2`, agg-226 `0af70ac3` (bản parent), agg-227
  `c2ec0f08` (bản parent, 105.561 B); GAP **1.555.669 B / `6eb7fcdfe0a406d29b0e663a639e9be4` /
  2.926 dòng** (§156 append HỢP PHÁP của T01-228 lúc 20:49:51Z, §155 nguyên vẹn ở dòng
  2913, không đổi kể từ đó); MEMORY.md 16.083 B / `d51ce347…` (chỉ ghi nhận — KHÔNG phải
  nguồn quyết; khác 16.303 B lúc đóng 227 vì parent đã cập nhật sau đó).
  **KHÔNG có sóng lật mới trong đợt 228.**
- **GAP §156 là APPEND HỢP PHÁP** (T01-228, 20:49:51Z; 1.549.162 B / `48ef7da2` → 1.555.669 B /
  `6eb7fcdfe0a406d29b0e663a639e9be4`, 2.926 dòng, §156 ở dòng 2920, +6.507 B / +7 dòng;
  prefix byte-identical, T01/T2/T5 xác minh độc lập). §156 là mục **bổ sung sau §155**
  (survey boot #174/#175 + đính chính dòng cuối §155 + trạng thái mở đợt 228) — KHÔNG
  phải bản tóm tắt đợt 227 thứ hai (T01 ghi rõ lý do: giữ cấu trúc 1 § = 1 đợt; brief
  giao "tóm tắt đợt 227" được ghi nhận lệch — parent phán nếu muốn viết lại §156).
- **Số đếm đợt 228 (T10 đếm độc lập 2 phương pháp, xem §11): 13/106/103/102**
  (batch/entry/đường dẫn/file mới; entry gồm 3 entry P4 không stage được — xem §11).
  Lũy kế 111–228 = 1.261/2.930/2.528/2.325. Chờ push 204–228 = **324/1.002/944/918**.
  Tổng 1–228 = 1.909/8.800/5.308/5.308.
  **KHÔNG PUSH.** Đợt 229 mở lượt cron 06:35 +07 04/12/2026 (xem §13).

## §1. Verdict — CHẤP NHẬN CÓ ĐIỀU KIỆN; FULL PASS: KHÔNG

- **FULL PASS đợt 228: KHÔNG.** Chân harness T8 KHÔNG HOÀN THÀNH ✗ (dở dang do reboot
  #175→#176, không phải fail do kẹt); chân P4 55/56 ✗ (chỉ N2a, lần 32); chân yên ĐẠT ✓
  (yên #95 1/1 hợp lệ — lượt hợp lệ thứ hai liên tiếp kể từ #94).
- **Tiến độ sản phẩm (mở đầu theo lệnh user 25/11):** E17 ĐẠT — sidechain ducking nhận mức
  giọng SAU trackVol (tổ hợp duy nhất còn lại sau E15/E16); gốc artefact đuôi AAC ĐÃ TÌM
  RA — graph live có ducking (không phải AAC), quy tắc đo mới: chỉ w0–w2 cho MỌI render
  ducking live; tone preview↔render SẠCH 0/56 (chuỗi = 2); vid sạch cả 4 pass, KHÔNG tái
  diễn ramp (warm-up đã vào phương pháp chuẩn); F-220-P2-2 XÁC NHẬN ĐÓNG; J live 29/29,
  J15 0/541; N11b n=28, median 2,625 → 2,590 s (ĐỔI); H3 thử nghiệm 0/541 miss (D-sàn12);
  harness P4 55/56 ×3 (chỉ N2a); replay #172 = REPLAY ĐẦY ĐỦ (172/172), #173 = REPAIR.
- **Điểm trừ có tính vi phạm chờ parent phán: F-228-P1-2** (P1 tự báo 2 vi phạm DECODE —
  chạy pha L trong cửa DECODE của P2) **và các ứng viên W1 F-228-T4-7 / F-228-T4-8 /
  F-228-T7-1 / F-228-P2-1 / F-228-T56-1** (xem §12 — parent phán ở §14.2).
- **Điểm nổi bật chờ parent phán: E-247 — PIN LẦN ĐẦU ĐƯỢC QUAN SÁT TRỰC TIẾP** trên #176
  (balloon chạm ĐÚNG CEIL 6.443.824 kB, 35 mẫu chính + 36 mẫu live, 4 đợt liên tiếp,
  dài nhất 14 phút) — parent quyết ĐÓNG hay VẪN MỞ (xem §9, §14.1).
- **12/12 cờ nộp đúng hạn.** Không luồng nào mất cờ. T8 harness dở dang do reboot (không
  phải lỗi luồng); T4 att1 wedged nhưng att2 hợp lệ.

## §2. Sản phẩm — Editing Core: Audio Mixer

### P1 — E17 ĐẠT; gốc artefact đuôi AAC = graph live có ducking (F-228-P1-1)

- File: `docs/PHASE9_ROUND228_P1_LIMITS.md` **23.670 B / `a972a68a`**; `.done` **0 B /
  `d41d8cd9`**; paths 3 entry. Verdict P1: CHẤP NHẬN.
- **E17 — Ducking × TrackVol: sidechain nhận mức giọng SAU trackVol — ĐẠT.** 3 lần chạy:
  |E17flat − C2flat| = **0,00 dB** (≤ 1,0 ✓); |E17flat − C1flat| = **2,91 dB** (≥ 2,0 ✓);
  độ sâu duck 2,91 dB (khớp E16: 2,91); giọng E17 phẳng −42,15 dB (mô hình −42,14).
  Ducking × kfvol ✓ E16, ducking × trackVol ✓ E17; còn lại ducking × pan (chưa đo).
  Dry-run: solo 59/59 + solo 4 track 4/4 (giữ); test mới
  `server/render/src/test_audiomix_solo_228.js` (10.694 B / `4852a9c9`).
- **F-228-P1-1 (MỚI, QUAN TRỌNG) — Gốc artefact đuôi AAC: graph live, KHÔNG phải AAC.**
  Artefact đuôi xuất hiện cả ở render E17; graph → PCM wav phẳng xác định, → AAC bước
  (như F-227-P1-2) — nhưng gốc là graph live có ducking (sidechain + AAC chỉ làm lộ rõ).
  **Quy tắc đo mới từ đợt này: chỉ xét w0–w2 cho MỌI render ducking live** (mở rộng quy
  tắc w0–w2 của đợt 227 vốn chỉ cho ducking qua AAC). Nợ 229: thí nghiệm two-pass audio.
- **F-228-P1-2 — P1 TỰ BÁO 2 VI PHẠM DECODE** (xem §12): chạy pha L trong cửa DECODE của P2
  20:48:03–20:56:55Z (gate 3d 20:48:04Z + gate 3e 20:51:11–14Z). Chuỗi DECODE riêng 6 → 8
  theo cách đếm của P1/T7 — T10 xác nhận cách đếm (mỗi lần ghi trong cửa = 1 vi phạm).
- Đề xuất 229: E18 ducking × pan (tổ hợp cuối); thí nghiệm two-pass audio cho artefact đuôi.

### P2 — Tone SẠCH 0/56 (chuỗi = 2); vid sạch; warm-up chuẩn; F-220-P2-2 XÁC NHẬN ĐÓNG

- File: `docs/PHASE9_ROUND228_P2_LIMITS.md` **48.961 B / `decb0575`**; `.done` **0 B /
  `d41d8cd9`**; paths 2 entry. Verdict P2: CHẤP NHẬN CÓ ĐIỀU KIỆN (chờ phán F-228-P2-1).
- **Tone stereo 8 s: 0/56 ô vượt giới hạn đứng 0,049 dB — SẠCH; chuỗi 0/56 ô vượt = 2**
  (sau đợt 227 = 1). **Vid: max toàn đợt 0,065 dB ≤ giới hạn đứng 0,12 dB — ĐẠT, biên
  0,055 dB. Cửa sổ đầu SẠCH CẢ 4 PASS (warm-up chuẩn): vid +0,010/−0,005/+0,029/+0,012 dB
  — KHÔNG tái diễn ramp −0,211 dB của đợt 227.** Warm-up đã vào phương pháp chuẩn từ đợt
  này (quyết (j)-227) — pass chuẩn đầu tiên trong MỌI sweep tone/vid đều warm-up.
- **F-220-P2-2 XÁC NHẬN ĐÓNG** (ramp vid cửa sổ đầu đã triệt bởi warm-up — 2 đợt liên tiếp
  không tái diễn: pass w đợt 227 + 4/4 pass đợt 228).
- **F-227-P2-2 GIỮ MỞ** — warm-up chỉ cải thiện một phần đồng hồ media (vẫn chậm
  0,55–0,65× dù đã warm-up).
- **F-228-P2-1 (W1, chờ parent phán — xem §12):** W1 mở giữa lúc viết LIMITS lần đầu;
  lệnh ghi phát TRƯỚC marker ~21:01:30Z < 21:02:29Z (W1a mở) — §7.1(2) có thể miễn; P2
  đã viết lại toàn bộ LIMITS sau khi cửa gỡ; biện pháp nối `&&` từ F-227-P2-1 hoạt động.
- **Đề xuất (ii) chờ parent quyết:** có tính cửa sổ đầu vào max verdict trở lại từ 229
  không (nay cửa sổ đầu đã sạch nhờ warm-up). P2 KHÔNG tự đổi phương pháp.

### P3 — J live 29/29; J15 0/541; N11b n=28, median ĐỔI 2,625 → 2,590 s; H3 thử nghiệm 0/541

- File: `docs/PHASE9_ROUND228_P3_LIMITS.md` **26.320 B / `cd432ed5`**; `.done` **0 B /
  `d41d8cd9`**; paths 3 entry (gồm probe `benchmarks/reverse228/audio-probe-228.mjs`,
  30.796 B / `4f841a28`). Verdict P3: CHẤP NHẬN.
- **J live 29/29; J15 offline 0/541** (pool 208–228). **N11b +4 điểm (a/b/c/d — lần đầu
  4 điểm/đợt): n 24 → 28, median 2,625 → 2,590 s (ĐỔI — chuỗi đổi bắt đầu lại = 1),
  mean 3,269 → 3,130 s, ĐẠT 26/28** (chỉ 6,734 s và 8,874 s vượt 5 s).
- **D-sàn12 H3 (thử nghiệm): 0/541 miss** trên pool 208–228 (nâng preload thật 174/541,
  32,2%; TB 15,91 s); H2 dự phòng 0/541; D 2/541 — KHÔNG miss mới đợt này.
  **GIỮ sàn 12 s** (quyết (j)-227: H3 làm quy tắc lịch sử từ 228, thử nghiệm).
- Pass d là ngoại lệ: decode ph1 4,0–7,6 s (gấp ~2–3 lần a/b/c) vì T8-228 chạy WebKit
  harness nặng đúng lúc d ghi (WebKitWebProcess ~97% + MiniBrowser ~30% CPU lúc 21:32Z);
  preload 15 s vẫn đủ (biên hẹp nhất 7,400 s) — J live không trượt. Flush chậm tái xuất
  ở pass d (2 lần ≥ 6 s) — xem F-228-P3-5.
- F-228-P3-2 (lệch nhãn log — KHÔNG phải vi phạm): driver ghi pass a xong "att2" mà không
  có dòng "att1" (1 lần launch duy nhất 21:13:10Z, JSON OK) — cơ chế chưa tái tạo được;
  không ảnh hưởng số đo. tsc exit 0; suite 139/139 PASS; smoke exit 0.

### P4 — Harness 55/56 ×3 (chỉ N2a, lần 32); H3 0/541; F-227-P4-6 ĐÃ SỬA

- File: `docs/PHASE9_ROUND228_P4_LIMITS.md` **36.053 B / `6bd6613b`**; `.done` **0 B /
  `d41d8cd9`**; paths 7 entry (2 script `scripts/parity228-run.mjs` 1.994 B / `39106863`
  + `scripts/parity228-run-test.mjs` 1.414 B / `3bea8b55`; LIMITS + .done; 3 entry
  `hidden_files/round228-p4/…` — xem §11, KHÔNG stage được). Verdict P4: CHẤP NHẬN.
- **Harness 55/56 ×3 (+1 lần chạy kiểm chứng fix log), chỉ N2a CHƯA ĐẠT (lần thứ 32,
  bit-identical với 206–227).** Worst AM 0,5338 (bar ≤0,35 — RỚT); worstErr 0,398 st
  (bar ≤0,5 — ĐẠT); worstSB 0,160 (bar ≤0,25 — ĐẠT). Chẩn đoán P4-205 vẫn đứng: AM rớt
  là giới hạn cấu trúc của 2-delay — **GIỮ N2a CHƯA** (quyết đứng của parent).
- **N11b n=24 → 28, median 2,625 → 2,590 s — ĐỔI; ĐẠT 26/28** — KHỚP TỪNG SỐ với P3-228
  (đối chiếu độc lập). **D-sàn12 H3 (thử nghiệm): 0/541 miss** (nâng preload 174/541
  rebuild); H2 dự phòng 0/541; D 2/541 — KHÔNG miss mới. Sampler v2 TẮT lần 2 liên tiếp.
- **F-227-P4-6 ĐÃ SỬA** — driver không còn ghi đè log attempt cũ (kiểm chứng bằng lần chạy
  thứ 4). **DECODE 0 vi phạm; W1 0 vi phạm (P4 tự kiểm).** Gate BLOCK đúng 3 lần ghi
  phân tích trong lúc cờ hiện. **playFalse 0 mọi pass, cả hai pha — chuỗi sạch đợt thứ 2 liên
  tiếp** (227 + 228); PFR 0/146 (0/147 kể cả smoke); J live 29/29. Sampler v2 TẮT lần 2
  liên tiếp (early-rate 0/15 ≥ 6 s < ngưỡng 15% luật (f)-221).
- P4 ghi nhận (không phán): T4-228 báo 2 ứng viên vi phạm W1 của luồng khác (P2 LIMITS
  trong W1a, T7 LIMITS trong W1b — F-228-T4-7/F-228-T4-8). Chuỗi 0 vi phạm W1 1 → 2 nếu
  2 ứng viên được phán KHÔNG vi phạm, 1 → 0 nếu phán VI PHẠM (xem §12).

## §3. T01 — Boot survey + GAP §156

- File: `docs/PHASE9_ROUND228_T01_LIMITS.md` **13.636 B / `1f965dd3`**; `.done` **0 B /
  `d41d8cd9`**; paths 3 entry (`PHASE9_GAP_ANALYSIS.md` + LIMITS + .done). Verdict: HOÀN THÀNH.
- **GAP §156 append 20:49:51Z:** nháp 6.507 B / `1a118c26…`; script `append156.py`
  (gates assert: không W1/DECODE-ACTIVE, GAP pre-state 1.549.162 B / `48ef7da2` / 2.919 dòng,
  aggregate-227 md5 `c2ec0f08`, 15 anchor nội dung); PRE 1.549.162 B / `48ef7da2` / 2.919
  dòng → **POST 1.555.669 B / `6eb7fcdfe0a406d29b0e663a639e9be4` / 2.926 dòng** (§156 ở dòng
  2920; §155 nguyên vẹn ở dòng 2913; tổng 89 header §). Chỉ append, KHÔNG sửa § nào trước đó.
  Log build-loop-log mục "T01-228 — GAP §156 ĐÃ APPEND" 20:50:45Z.
- **Survey boot:** #175 LÀ BOOT HIỆN TẠI lúc mở (btime 1796330077 = 20:34:37Z 03/12,
  boot_id `19114ccf-6283-4c84-9e4b-0c588eb6c2c6`; uptime -s khớp chính xác; /proc/uptime
  → boot_est btime +0,7 s); 11/12 nguồn khớp + POSTBOOT #175 CHƯA TỒN TẠI lúc T01 đóng
  (nợ T56-228 — watcher đã chạy 20:47Z). #174 chết ~20:34:37Z, sống 10.934 s
  (btime 1796319143 → 1796330077). Đề xuất số hiệu #174/#175 — parent quyết lúc đóng 228.
- **Mâu thuẫn T01 §156 vs T7 §0.2 về run c3b5a9be (ghi nhận cho parent — xem §7/§14.1):**
  T01 ghi claimed 20:37:19Z / finished 20:37:28Z; T7 trích 4 nguồn (muse.db tươi: claimed
  18:10:39Z / finished 18:10:48Z; eid 13111; terminal signal @1796321448; parent (e)-227).
  Cf vẫn 9 s cả hai cách, verdict không đổi (CA #59 KHÔNG TÍNH theo đề xuất T7).

## §4. T2 — (m) FINAL #172 = 1; FINAL #173 = 1; ENOSPC 75 → 76 → 77; (m) #56; token_usage lần 4

- File: `docs/PHASE9_ROUND228_T2_LIMITS.md` **25.370 B / `59368184`**; `.done` **0 B /
  `d41d8cd9`**; paths 2 entry. Verdict: HOÀN THÀNH.
- **(m) FINAL #172 = 1 — n 85/99 → 86/100.** Thô (parent xác minh): 46,689 / 46,779 / 46,845 ms
  (eid 12857–12859; btime 1796109936). Trunc-bracket KHÔNG DÙNG ĐƯỢC: bracket [max, min+1) =
  [+0,952, +0,690) — RỖNG (spread drift 1,262 s > 1 s). **Phương pháp thay thế — full-range
  envelope** (min/max quan sát làm bound cứng, bảo thủ hơn): d+φ ∈ [+0,447, +1,717];
  E mean 45,692 / 45,782 / 45,848; E envelope [44,972, 46,242] / [45,062, 46,332] /
  [45,128, 46,398] — **tất cả trong [33, 49,8] → FINAL = 1.** Biên tới cap 49,8 ≥ 3,402 s;
  tới floor 33 ≥ 11,972 s. Độ tin cậy CAO.
- **(m) FINAL #173 = 1 — n 86/100 → 87/101.** Chỉ có 2 event (eid 12887 requeued 09:26:24.79Z
  = 39,790 ms; eid 12888 succeeded 09:26:29.90Z = 44,900 ms; btime 1796117145) — không có
  dispatched/reattached. **Phương pháp thay thế — neighbor-envelope** (không có đo drift/phi
  cùng-boot): E trong [33, 49,8] → FINAL = 1.
- **ENOSPC 75 → 76 → 77** (#172 FINAL + #173 FINAL; tổng FINAL chưa xác định tăng tương ứng;
  chi tiết số cuối biết: #172 = 34 @08:39:29Z; #173 = 61 @10:36:20Z prefreeze — theo (c)-227).
- **(m) #56 attempt 70 +0, TỔNG GIỮ 222. token_usage kiểm lần 4: KHÔNG wipe lần 3** (vẫn 0 hàng).
- Luật hợp nhất T2-227 §7 vẫn áp dụng (xem §12); T2 0 ghi trong cửa DECODE.

## §5. T4 — Đo yên #95: 1/1 HỢP LỆ (att2, median 48,0 ms); P3' 61 → 62

- File: `docs/PHASE9_ROUND228_T4_LIMITS.md` **44.289 B / `36b8d0a4`**; `.done` **0 B /
  `d41d8cd9`**; paths 8 entry (LIMITS + .done + 6 script `apps/web/scripts/`). Verdict: ĐẠT.
- **Yên #95 đo HOÀN TOÀN trên boot #175** (không reboot trong lúc polling/đo).
  Att1 wedged 4/20, exit 3 (kẹt rAF/renderer ở pass 5, KHÔNG do tải — load1 max 1,87) —
  KHÔNG HỢP LỆ (fail-closed theo F-214-T4-3(i)) dù median 48,0 ms và LOP B đạt.
  **Att2: 20/20, exit 0, median 48,0 ms (n=591; p90 70,0; max 107; min 28; hậu flip 49,0),
  LOP B ĐẠT 5/5** (sampler n=99, load1 max 0,99 — lượt sạch nhất từng ghi về tải; RAM min
  827 MB; 0 spike ≥3,0 cả hai attempt). **Chân yên của FULL PASS đợt 228: ĐẠT (1/1).**
- **P3' 61 → 62 lượt.** Chuỗi median n=56 → 57, mean 47,9732 → 47,9737 ms. Labellag (b)
  0 occ GIỮ 0 (đề xuất); lag5: 0 event ở att2 — **chuỗi 0 event MỚI = 1** (đợt 227 có
  1 event nên chuỗi của 226 không kéo dài). **Sổ đề xuất 159/162 distinct CHƯA THĂNG CẤP.**
- W1: W1a 21:02:29–21:06:36Z (att1); W1b 21:06:38–21:10:20Z (att2). Các ứng viên vi phạm
  W1 do T4 quét được — xem §12 (F-228-T4-7 / F-228-T4-8 / F-228-T4-9 / F-228-T4-10).

## §6. T5 — Replay/fold: replay #172 = REPLAY ĐẦY ĐỦ (172/172); #173 = REPAIR

- File: `docs/PHASE9_ROUND228_T5_LIMITS.md` **18.829 B / `9275a966`**; `.done` **0 B /
  `d41d8cd9`**; paths 2 entry. Verdict: HOÀN THÀNH. Verify `verify-t5-228.py` **64/64 PASS**.
- **Replay #172 = REPLAY ĐẦY ĐỦ — lần đầu tiên đủ trọn tập kể từ #167.** Bằng chứng (đếm lại
  độc lập từ bản đóng băng `round227-t56/` + chân live của T5-227 71/71 PASS — #172 đã chết
  nên T5-228 KHÔNG đo live lại): tập cài **172/172 == tập #167 CHÍNH XÁC** (symdiff 0);
  libgtk-4-media-gstreamer ĐÃ CÀI (gói thiếu duy nhất ở #171 nay đủ); 0 gói ngoài tập #167;
  3 upgrade; cửa sổ cài chỉ ~107 s (07:36:56–07:38:44Z); live dpkg 956 dòng (= 784 base +
  172); live-172 == live-167 CHÍNH XÁC; 52 phiên history; FLAG-WRITTEN 08:39:11Z mode
  `replay-day-du` poll=0; GST là thư mục thật (apt), KHÔNG phải symlink; gst-inspect-1.0
  CÓ MẶT. Khớp hoàn toàn quan sát sơ bộ của T5-227 — không đính chính nào.
- **Replay #173 = REPAIR.** Host KHÔNG replay (dpkg.log RESET 2 dòng 09:26:26Z, giữ nguyên
  tới 09:53:35Z); tập cài **106/106 == tập repair #170 CHÍNH XÁC**; thiếu toàn bộ 66 gói
  replay-only (0/66 được cài); cửa sổ cài 09:53:36–09:53:44Z (8 giây); EARLY-REPAIR TRIGGER
  09:41:14Z; POSTBOOT #173 FLAG-WRITTEN 09:53:47Z mode `repair-som-quyet-h` poll=1; GST là
  SYMLINK → debroot; gst-inspect-1.0 VẮNG. **Chuỗi repair toàn cục 9 → 10 (thêm #173)** —
  repair đầu tiên kể từ #170 (sau 2 replay #171/#172).
- **Pin-cuối #173 — UNDETERMINABLE (fail-closed).** Mẫu cuối quan sát được: 10:36:23–24Z
  01/12 bal 6.441.420 kB = 99,96% CEIL (thiếu 2.404 kB) — KHÔNG GHIM. Cửa mù 10:36:31Z
  01/12 → ~17:32:23Z 03/12 ≈ 55h56m (gấp ~424 lần cửa mù #171). Quét 8 nguồn độc lập: 0
  bằng chứng thêm. Ngoại suy KHÔNG phải bằng chứng (tiền lệ: #172 đã xả 96,9% → 78,6%
  trong ~1 phút; chính #173 đã xả 79,7% → 68,1% rồi mới leo lại 99,96%).

## §7. T7 — Scheduler: OUTAGE MỚI 8.403,727 s; CA #58 đề xuất TÍNH; CA #59 đề xuất KHÔNG TÍNH

- File: `docs/PHASE9_ROUND228_T7_LIMITS.md` **53.061 B / `b182f32b`**; `.done` **0 B /
  `d41d8cd9`**; paths 2 entry. Verdict: HOÀN THÀNH (có tự báo vi phạm W1 — xem §12).
- **OUTAGE MỚI (chuẩn duy nhất last-to-first, ngưỡng 1.600 s TÁI KHẲNG ĐỊNH — quyết (e)-227):
  gap max 8.403,727 s** (HB 18:15:34Z → FP-02+HB 20:35:37Z) — VƯỢT ngưỡng 6.803,727 s;
  kiểm chứng độc lập bằng SQL lag(): 8.403,726929 s — khớp. Silence 18:15:34.176Z →
  20:35:37.903Z (2h20m03s): host chết cùng boot #174 (event cuối 18:15:34Z), sống lại ở
  boot #175 20:34:37Z; HB/DR/FP trong khoảng đều mất/trễ; FP-02 + HB 20:35:37Z là chạy bù
  sau reboot. Gap thứ 2 lớn nhất 1.514,211 s (DƯỚI 1.600 s, biên 85,789 s). First-to-first
  (tham chiếu): 8.403,848 s; chênh lệch f2f − l2f = 0,121 s = đúng độ dài nhóm HB 18:15:34
  (cơ chế lệch giữ nguyên đợt thứ 5 liên tiếp). **Slot-lành 8 → 0 (ĐỨT).**
- **CA #58 đề xuất TÍNH** (run 240 SUCCEEDED, cf-cuối 3.038 s ≥ 60 — khớp (e)-227 bản parent,
  parent đã xác minh, giao T7-228 phán). **NHẠY CƠ CHẾ NGƯỢC, LẦN THỨ 3 LIÊN TIẾP** (sau
  CA #56/#57, nhưng ngược chiều): nếu run 240 kết thúc bình thường, claimed có lẽ bị viết
  lại về finished − ~9 s như run 239 (−8 s) và run 259 (−9 s) thì cf ~9 s (< 60) — CA #58
  KHÔNG TÍNH; chỉ vì đường requeue GIỮ claimed ở dispatch mới cho cf 3.038 s. **LẦN ĐẦU
  THIẾU viết-lại lật verdict của một run SUCCEEDED vào chuỗi A.** Tiền lệ CA #50 (đợt 220):
  parent áp luật máy móc — TÍNH khi cf-cuối ≥ 60 dù cơ chế. **T7 đề xuất: CA #58 TÍNH +
  ghi nhạy cảm đầy đủ — parent phán ở §14.2.** Nếu parent chấp nhận: họ CA **49 → 50 =
  27S/15T/8F**; SUCCEEDED chain 1 → 2 (239, 240 — chuỗi thực thi, không tính phantom).
- **CA #59 đề xuất KHÔNG TÍNH** (run 259 = c3b5a9be, retry close đợt 227, SUCCEEDED, cf-cuối
  9 s < 60 — nhạy cơ chế viết-lại). **18 run phantom 241–258: KHÔNG chiếm số CA** (không có
  worker, không có claimed/cf — không thể phán; nếu parent đếm phantom thì là #77). Phantom
  KHÔNG phá vỡ chuỗi SUCCEEDED thực thi (239, 240, 259 → 1 → 3); đếm phantom theo status
  ("21 run SUCCEEDED liên tiếp") là SAI LỆCH — trong 54 giờ đó KHÔNG CÓ worker nào chạy.
  Run hiện tại 260 đang chạy.
- **Mâu thuẫn run c3b5a9be (T7 §0.2 vs T01 §156 — ghi nhận cho parent):** T7 trích 4 nguồn
  (muse.db tươi: claimed 18:10:39Z / finished 18:10:48Z; eid 13111; terminal signal
  @1796321448; parent (e)-227) — khác T01 §156 (claimed 20:37:19Z / finished 20:37:28Z).
  Cf vẫn 9 s cả hai cách, verdict không đổi.
- **F-228-T7-1 — T7 TỰ BÁO VI PHẠM W1** (xem §12): LIMITS birth 21:08:24Z + sửa DR mtime
  21:08:46Z trong cửa W1b. .done + paths bị chặn đúng, tạo sau khi cửa đóng.
- Điều tra F-218-T7-1 (trường hợp thứ 12) + F-219-T7-1 (prune: b8fc08e4 đã bị prune — dự
  báo T7-227 đã xảy ra, lần thứ 6 liên tiếp). Nhóm kép G6: quy tắc pending (nhóm đóng khi
  hết dispatched chờ) — gap max không đổi dù dùng cách nào.

## §8. T8 — Harness KHÔNG HOÀN THÀNH do reboot #175→#176 (không phải fail do kẹt) + O8 KHÔNG CHẠY

- File: `docs/PHASE9_ROUND228_T8_LIMITS.md` **29.300 B / `39b21fad`**; `.done` **0 B /
  `d41d8cd9`**; paths 68 entry (LIMITS + .done + 66 file `hidden_files/round228-t8/…` —
  tất cả TỒN TẠI dưới repo-1/hidden_files/, khác P4 — xem §11). Verdict: KHÔNG HOÀN THÀNH.
- **Harness 6/6: KHÔNG HOÀN THÀNH — KHÔNG ĐẠT 6/6 (không phải fail do kẹt).** 84l10 + 85m4
  exit=0 (PASS); 86n2 dở dang ở P6-wait khi reboot #175→#176 lúc 21:38:58Z. **FULL PASS
  đợt 228: KHÔNG** (chân harness không hoàn thành; chân yên ĐẠT). Tiền lệ đợt 204: 84l10
  PASS tính chuỗi dù harness đợt đó chỉ 5/6 — các chuỗi 84l10/85m4/86n2 do parent quyết
  (xem §14.1).
- **#36 KHÔNG tái diễn ở 84l10-W2 trên #175** (WebKit 84l10 W2 sampleFor không đóng băng).
  **F-227-T8-1 đính chính: #36 và #28 cùng chế độ hỏng H3** (chỉ khác điểm đóng băng trong
  W2 — điều tra sâu "evaluate sống"). **O8: KHÔNG CHẠY** — không có POSTBOOT #176
  (T56-228 đã đóng cờ 21:29:33Z, TRƯỚC reboot; watcher chết theo reboot; T8 gửi note xin
  POSTBOOT #176 cho T56-229).
- **B1/B2 live: GIỮ 0** (đợt không sạch — harness dở dang; 0 trigger trong đợt). V5 ĐẠT
  wallclock; không có kẹt live nào cần V5 bắt trong các pha hoàn tất.
- **F-228-T8-1 (mới, race test-fail-loud) ĐÃ SỬA, 28/28 ×3. F-228-T8-2 (mới, test T2 hủy
  summary live) ĐÃ SỬA, 30/30 PASS. F-228-T8-3 (mới, W3 test-waiter-glob) ĐÃ SỬA, 16/16 ×2.**
  F-227-T8-2 ĐÃ SỬA (theo brief điều phối).

## §9. T9 — Headroom/ENOSPC: E-247 PIN LẦN ĐẦU QUAN SÁT TRỰC TIẾP trên #176; B2 #39 = 155; live-check #47 KHÔNG ĐẠT

- File: `docs/PHASE9_ROUND228_T9_LIMITS.md` **51.150 B / `c4f2259c`**; `.done` **0 B /
  `d41d8cd9`**; paths 2 entry. Verdict: HOÀN THÀNH (E-247 chờ parent phán ĐÓNG hay VẪN MỞ).
- **E-247 — PIN LẦN ĐẦU ĐƯỢC QUAN SÁT TRỰC TIẾP: balloon boot #176 (đề xuất) chạm ĐÚNG
  CEIL 6.443.824 kB trong 35 mẫu chính + 36 mẫu live, thành 4 đợt liên tiếp, dài nhất
  14 phút (22:19:34–22:32:35Z)**; sau đó balloon xả về 95,9–99,0% CEIL lúc đóng băng.
  Đây là lần đầu hiện tượng ghim được quan sát trực tiếp (không còn suy đoán) — parent
  quyết ĐÓNG hay VẪN MỞ E-247 (xem §14.1).
- **Pin-cuối #173 = UNDETERMINABLE (fail-closed)** — T9-228 xác nhận độc lập cùng kết luận
  với T5-228 §3 (mù 55h55m52s; mẫu cuối 99,96% CEIL @10:36:24Z 01/12, thiếu 2.404 kB).
  **Pin-cuối #175 = KHÔNG GHIM** (0 CEIL trong 55+53 mẫu; mẫu cuối 70,4% CEIL ~giây trước
  khi chết). **Pin-cuối #176 = CHƯA XÁC ĐỊNH** (boot còn sống lúc đóng băng — thuộc
  T9-229/T2-229).
- **RAM min chính 400.004 kB — KHÔNG phá kỷ lục 196.692 kB** (đợt 220; quy ước (l)-214:
  kỷ lục giữ bằng sampler CHÍNH). **RAM<512k: 22/26 — TĂNG từ 16/16 đợt 227** (toàn bộ
  trên #176; <300k = 0). **B2 #39 = 155 spike (toàn bộ trên #175, 0 trên #176) — GIẢM
  MẠNH so với #38 = 280. Live-check #47 KHÔNG ĐẠT** (avail max toàn đợt 3.417.172 kB =
  54,3% GUARD; live consec=0 cả 120 mẫu). **Birefnet GIỮ lần 77** (0 thành công).
- **Cổng DECODE của T9 đã chứng minh "chặn khi bẩn" (F-228-T9-1 — nợ (p)-227 ĐÃ TRẢ).**
  b2watch spawn bằng LỆNH RIÊNG + kiểm marker trước mọi probe (xem LIMITS T9 §7).
  **T9 caveat 1 (chờ parent phán):** sửa gate-test ~20:47:58–20:48:13Z có thể rơi trong
  cửa D1 — parent phán (xem §12).
- POSTBOOT #175 đã có (T56-228, 21:11:32Z, poll0); POSTBOOT #176 CHƯA CÓ (nợ T56-229).

## §10. T56 — Watcher/infra: watcher-228 pid 47939 + POSTBOOT #175 + prune 99 + REDO sau reboot

- File: `docs/PHASE9_ROUND228_T56_LIMITS.md` **24.505 B / `a3fd8b4e`**; `.done` **0 B /
  `d41d8cd9`**; paths 2 entry. Verdict: CHẤP NHẬN.
- **Khoảng không-watcher 227→228 = 58h24m08s** (poll cuối watcher-227 v2 10:47:24Z 01/12 →
  START watcher-228 21:11:32Z 03/12) — dài nhất từng ghi (vượt 4.383 s đợt 227). Nguyên
  nhân: không có đợt nào chạy 01–03/12 (token reset; đợt 227 đóng muộn ~18:00Z 03/12) +
  watcher-227 v2 chết không có dòng END (F-228-T56-2).
- **POSTBOOT #175 — FLAG-WRITTEN 21:11:32Z**, mode `replay-day-du`, poll=0. File
  `hidden_files/round228-t56/POSTBOOT_PASS`: **315 B, md5 `77fac86a…`**. Cờ cũ #173 giữ
  nguyên (`POSTBOOT_PASS-ea6a7aec`, 324 B / md5 `59f7723b…` — khớp đợt 227); cờ #172/#171
  giữ tại `round227-t56`. **Watcher còn sống lúc đóng cờ (pid 47939, 16 poll @ 21:19:18Z,
  dpkg 1519/`80538a0a` ổn định, 0 W1-SKIP).** Watcher chỉ sống trong đợt 228 (END
  23:35:51Z); **watcher-228 chết theo reboot #176 — T56-229 PHẢI spawn watcher-229.**
- **Boot #174 — KHÔNG có POSTBOOT (nợ, không đếm lại được):** journal volatile đã mất theo
  reboot; apt history.log 03/12 có 0 entry trong khung 17:32–20:34Z — host KHÔNG replay
  trên #174 (cùng mẫu #173, khác #171/#172/#175). Tiền lệ #169: không xác nhận chính thức,
  chỉ đánh số theo chuỗi. FINAL #174 thuộc parent/T2-229.
- **Prune 99 XONG 1 phần (queue 61 → 60)** — chỉ xóa file brief chỉ định (t0-round185).
  **TỒN ĐỌNG — 21 file khác cũng đã quá mốc trước khi đợt 228 mở** (do không có đợt nào
  chạy 01–03/12); T56-228 KHÔNG xóa tồn đọng — để điều phối quyết (xóa dồn 21 file trong
  một lượt sẽ đổi queue 60 → 39 và phá nhịp đánh số prune 1 file/lượt). **STALE đứng = 14.**
- **REDO sau reboot TRIỂN KHAI XONG** (unit enabled, chưa test sống qua reboot thật).
  **POSTBOOT #176 CHƯA CÓ (nợ T56-229).** (A) 59 / green-suite 87 — GIỮ (không có chạy
  sạch 120/120 mới nào trên #174/#175 — tiền lệ 211; T56 không chạy harness).
  F-228-T56-1 (3 lần ghi trễ gate — xem §12); F-228-T56-5 (T56 KHÔNG tự phán FINAL nào).

## §11. Số đếm — T10-228 đếm độc lập 2 phương pháp (script viết mới trong lượt này)

- Phương pháp 1 (python, chuẩn): `/tmp/count-228-t10.py` (viết mới trong lượt này).
  Phương pháp 2 (shell): `/tmp/count-228-t10.sh` (viết mới trong lượt này; bản đầu có lỗi
  trùng tên file trung gian — hai file paths khác nhau cùng hậu tố sau dấu `-` cuối bị ghi
  đè — làm thiếu 51 đường dẫn ở lũy kế; T10 phát hiện khi đối chiếu mốc parent, SỬA bằng
  tên file đầy đủ và chạy lại — bản sửa KHỚP python trên mọi khoảng). Định nghĩa (theo
  §11-225/226/227, chuẩn hoá tiền tố tuyệt đối trước khi dedup — bài học đợt 227):
  batch = số file paths của đợt (kể cả closing); entry = tổng số entry NUL-delimited;
  paths = số đường dẫn phân biệt **stage được từ repo-1**; file mới = đường dẫn phân biệt
  chưa từng xuất hiện ở đợt nào trước đó. Lũy kế theo khoảng [lo,hi]: batch/entry cộng
  dồn; paths = hợp của khoảng; file mới = hợp của khoảng trừ mọi đường dẫn đã có trước lo.
- **Mốc kiểm chứng (khớp đúng cả mười, cả hai phương pháp):** đợt 227 = 13/112/112/111;
  111–227 = 1.248/2.824/2.426/2.223; 204–227 = 311/896/842/816; tổng 1–227 =
  1.896/8.694/5.206/5.206. (Mốc đợt 227 khớp đúng — phương pháp đã tự kiểm chứng.)
- **Đợt 228 (TRƯỚC khi cộng file closing): 12/104/101/100** (12 file paths; 104 entry;
  101 đường dẫn stage được; 100 mới). Per-file (entry): t01 3, t2 2, t5 2, p2 2, p1 3,
  t4 8, t7 2, t56 2, p4 7, p3 3, t8 68, t9 2 (tổng 104; 0 trùng lặp trong đợt).
- **Đợt 228 (SAU khi cộng file closing): 13/106/103/102** (closing thêm 1 batch +
  2 entry/paths/mới: aggregate + .done). Đường dẫn KHÔNG mới duy nhất:
  `PHASE9_GAP_ANALYSIS.md` (xuất hiện lần đầu đợt 59).
- **QUYẾT ĐẾM — 3 entry `hidden_files/round228-p4/…` trong paths P4 (LIMITS copy +
  .done copy + H3 spec): KHÔNG tính vào paths/file mới (đường dẫn 103, không phải 106),
  nhưng VẪN tính vào entry (106, vì entry đếm đúng những gì file paths liệt kê).**
  Lý do: 3 entry này KHÔNG TỒN TẠI dưới `~/workspace/repo-1/hidden_files/` (T10 kiểm
  trực tiếp — `ls` báo không có thư mục `round228-p4`); bản thật chỉ nằm ở goal
  `hidden_files/round228-p4/` (H3 spec 4.512 B / `f8ed5460`; LIMITS copy md5 khớp
  `6bd6613b`; .done copy 0 B). Đường dẫn stage/push đọc từ repo-1 nên 3 entry này
  KHÔNG stage được — đếm chúng vào paths sẽ thổi phồng "chờ push" bằng file không đẩy
  được. **Tiền lệ:** P4-227 liệt kê 2 bản sao hidden (`hidden_files/round227-p4/…`) và
  T8-228 liệt kê 66 file hidden — TẤT CẢ đều TỒN TẠI dưới repo-1/hidden_files/ nên được
  tính đủ (xem §11-227: 2 bản sao hidden P4 tính trong 111 file mới; T8-228: 66/68
  entry hidden tính đủ). Chưa có tiền lệ nào tính đường dẫn hidden KHÔNG tồn tại dưới
  repo-1. Nếu parent muốn tính 3 entry này: đợt 228 = 13/106/106/105; lũy kế 111–228 =
  1.261/2.930/2.531/2.328; chờ push 204–228 = 324/1.002/947/921; tổng 1–228 =
  1.909/8.800/5.311/5.311. T10 đề xuất KHÔNG tính (giữ 13/106/103/102) — parent phán
  ở §14.2. Nội dung H3 spec KHÔNG mất — nó nằm ở goal hidden_files, P4-229 có thể
  stage lại đúng vị trí repo-1 nếu parent muốn.
- **Lũy kế 111–228 = 1.261/2.930/2.528/2.325.**
- **Chờ push 204–228 = 324/1.002/944/918.**
- **Tổng 1–228 = 1.909/8.800/5.308/5.308.**
- Shell cross-check (bản sửa): **KHỚP ĐÚNG python trên mọi khoảng** (cả 10 mốc + 4 số
  đợt 228). Đối chiếu thêm: số pre-close trong NOTE.md ở round227-parent-verify KHÔNG
  được dùng làm nguồn (tác giả chưa xác minh) — mọi số trên đây đều đếm lại từ đĩa.
- 102 file mới gồm: 13 LIMITS (12 luồng + aggregate) + 13 .done (12 luồng + aggregate, tất
  cả 0 B) + 1 test P1 (`server/render/src/test_audiomix_solo_228.js`) + 1 probe P3
  (`benchmarks/reverse228/audio-probe-228.mjs`) + 2 script P4 (`scripts/parity228-run.mjs`,
  `scripts/parity228-run-test.mjs`) + 6 script T4 + 66 file T8 (LIMITS copy + .done copy +
  64 script/log/report) = 102. (26 + 1 + 1 + 2 + 6 + 66 = 102 ✓.)
- Ghi nhận: .done của cả 12 luồng đợt 228 đều CÓ trong paths file của chính luồng (như đợt
  227). **Nợ .done đợt 226 nhắc lại: 3 file .done đợt 226 (P1/T56/T9) vẫn chưa được stage
  muộn — chưa có quyết mới.**

### Bảng cờ đã xác minh (T10 kiểm lại 23:11–23:18Z — KHỚP brief của điều phối)

| Cờ | LIMITS (B / md5) | .done (B / md5) | paths (entry) |
|---|---|---|---|
| T01 | 13.636 / 1f965dd3… | 0 / d41d8cd9… | 3 |
| T2 | 25.370 / 59368184… | 0 / d41d8cd9… | 2 |
| T5 | 18.829 / 9275a966… | 0 / d41d8cd9… | 2 |
| P2 | 48.961 / decb0575… | 0 / d41d8cd9… | 2 |
| P1 | 23.670 / a972a68a… | 0 / d41d8cd9… | 3 |
| T4 | 44.289 / 36b8d0a4… | 0 / d41d8cd9… | 8 |
| T7 | 53.061 / b182f32b… | 0 / d41d8cd9… | 2 |
| T56 | 24.505 / a3fd8b4e… | 0 / d41d8cd9… | 2 |
| P4 | 36.053 / 6bd6613b… | 0 / d41d8cd9… | 7 (3 không stage được) |
| P3 | 26.320 / cd432ed5… | 0 / d41d8cd9… | 3 |
| T8 | 29.300 / 39b21fad… | 0 / d41d8cd9… | 68 |
| T9 | 51.150 / c4f2259c… | 0 / d41d8cd9… | 2 |

## §12. Kỷ luật W1/DECODE — Cửa sổ, vi phạm tự báo, và các trường hợp chờ parent phán

- Luật áp dụng đợt này: **luật hợp nhất T2-227 §7** (có hiệu lực từ đợt 227): quy tắc độ trễ
  §7.1; waiter gắn cổng cho MỌI lần ghi §7.2; kill theo process group §7.3; luật DECODE §7.4
  (miễn trừ bookkeeping HẸP — chỉ (a) log của lớp đo lường đứng, (b) bookkeeping luồng thường
  khi đã kiểm marker trước khi ghi và vắng mặt lúc kiểm, hoặc read-only + 0 dữ liệu đo lường —
  và phải TỰ BÁO CÁO; miễn trừ KHÔNG áp dụng cho ghi sau khi kiểm thấy marker hiện);
  luật W1 §7.5.
- **W1 (cửa yên, #175):** W1a 21:02:29–21:06:36Z (att1); W1b 21:06:38–21:10:20Z (att2).
  Các trường hợp chờ parent phán:
  (i) **F-228-T4-7 — P2 LIMITS birth 21:04:49.975Z trong W1a** (T4 quét mtime/birth-time).
  **F-228-P2-1 là cùng sự kiện từ phía P2** (xem (iii) dưới) — T10 gộp để parent phán một lần.
  (ii) **F-228-T4-8 + F-228-T7-1 — T7 LIMITS birth 21:08:24.517Z + mtime 21:08:46.756Z
  trong W1b.** T7 TỰ BÁO VI PHẠM: lệnh ghi phát SAU marker (marker mở 21:06:38Z); .done +
  paths bị chặn đúng, tạo sau khi cửa đóng. **Chuỗi W1 1 → 0 nếu tính** (chuỗi 0 vi phạm
  đang = 1 sau đợt 227).
  (iii) **F-228-P2-1 — lệnh ghi P2 phát TRƯỚC marker ~21:01:30Z < 21:02:29Z (W1a mở).**
  §7.1(2) có thể miễn (lệnh đã phát trước khi cửa mở); P2 đã viết lại toàn bộ LIMITS sau
  khi cửa gỡ; biện pháp nối `&&` từ F-227-P2-1 hoạt động. Parent phán: (i) bản đầu có tính
  là ghi trong cửa không; (ii) bản viết lại có chấp nhận không; (iii) chuỗi W1 có bị ảnh
  hưởng không. T10 đề xuất: nếu (iii) chỉ xét bản đầu và §7.1(2) miễn → KHÔNG vi phạm.
  (iv) **F-228-T56-1 — 3 lần ghi trễ gate của T56** (T56 tự báo — xem LIMITS T56 §6) —
  parent phán (chi tiết số lần/mốc trong LIMITS T56).
  (v) **F-228-T4-9 / F-228-T4-10 — dương tính giả 1 s + vite-lock bookkeeping miễn trừ**
  (T4 tự ghi — xem LIMITS T4 §7): (a) file sinh cùng giây cửa mở nhưng birth-time nano-giây
  trước marker — dương tính GIẢ ở độ phân giải 1 s, theo tiền lệ F-227-T4-8; (b) khóa vite
  của CHÍNH T4 RELEASED trong cửa — bookkeeping khóa của chính người đo, MIỄN theo tiền lệ
  F-218-T4-15(a)/F-215-T4-6. T4 đề xuất KHÔNG tính — parent phán.
  Nếu parent chấp nhận tất cả (i)+(iii)+(iv)+(v) không phải vi phạm và chỉ (ii) là vi phạm
  → **chuỗi W1 0 vi phạm 1 → 0**; nếu (ii) cũng được phán KHÔNG vi phạm → **chuỗi 1 → 2**.
  T10 KHÔNG tự phán — mọi trường hợp chờ §14.2.
- **DECODE — cửa của P2 (tái dựng bởi T2-228/P2-228): D1 20:48:03–20:56:55Z** (pass long/a;
  các cửa D2–D5 của các pass sau xem LIMITS P2 §7 — T10 chỉ ghi cửa liên quan vi phạm).
  (i) **F-228-P1-2 — P1 TỰ BÁO 2 VI PHẠM:** chạy pha L trong cửa DECODE của P2 (gate 3d
  20:48:04Z + gate 3e 20:51:11–14Z). **Chuỗi DECODE riêng 6 → 8** theo cách đếm của P1/T7
  (mỗi lần ghi trong cửa = 1 vi phạm; 2 gate = 2 vi phạm) — **T10 xác nhận cách đếm**
  (nhất quán với F-227-P2-1 = 1 vi phạm cho 1 lần chạy trong cửa). Parent phán.
  (ii) **T9 caveat 1 — sửa gate-test ~20:47:58–20:48:13Z có thể rơi trong D1** (xem LIMITS
  T9 §7) — parent phán (ghi vào file test của chính T9, trước khi cửa DECODE của P2 mở
  20:48:03Z một phần — mốc 20:47:58Z nằm TRƯỚC cửa, 20:48:13Z nằm TRONG cửa).
  (iii) **F-228-T9-1 — cổng DECODE của T9 đã chứng minh "chặn khi bẩn"** (nợ (p)-227 ĐÃ TRẢ):
  test có kiểm soát chặn ghi khi marker hiện — KHÔNG phải vi phạm, là bằng chứng cổng hoạt động.
- Các tự báo khác trong DECODE: T56 — watcher ghi poll trong cửa (log lớp đo lường đứng,
  MIỄN §7.4(a)); T9 — spike trong các cửa (lớp đo lường đứng, MIỄN); T2/T5/T7/T8/P4 — 0 ghi
  trong cửa (P4: gate BLOCK đúng 3 lần ghi phân tích). P2 — 0 vi phạm DECODE (chỉ W1, xem trên).

## §13. Nợ sang đợt 229 (tổng hợp từ 12 luồng)

1. **P1 — E18 (ducking × pan, tổ hợp cuối) + thí nghiệm two-pass audio** cho artefact đuôi
   (gốc graph live đã rõ — xem §2).
2. **P2 — (ii) có tính cửa sổ đầu vào max verdict trở lại từ 229 không** (parent quyết);
   F-227-P2-2 GIỮ MỞ (đồng hồ media vẫn chậm 0,55–0,65×); giữ chuỗi tone 0/56 (đang = 2).
3. **P3/P4 — H3 thử nghiệm:** theo dõi H3 có giữ 0 miss khi pool lớn thêm không (đang 0/541);
   live preload ở pass d (giá trị kiểu J) — P3 xác nhận quy tắc live; sampler v2 TẮT lần 2
   liên tiếp — theo dõi ở 229 (có bật lại không); RMS=0 (A) = 1 mẫu ở pass d (idx 1495) —
   chưa đủ mức điều tra, theo dõi tiếp; N2a GIỮ CHƯA (lần 32 — quyết đứng).
4. **T8 — POSTBOOT #176** (T56-229): harness dở dang 86n2 P6-wait — chạy lại / kết luận chuỗi
   84l10/85m4/86n2 theo tiền lệ đợt 204; O8 chưa chạy đợt 228 (không có POSTBOOT #176).
5. **T56 — spawn watcher-229 kịp thời sau 23:35:51Z** (watcher-228 chết theo reboot #176);
   POSTBOOT #176; tồn đọng prune 21 file quá mốc (điều phối quyết: xóa dồn hay giữ nhịp
   1 file/lượt); REDO sau reboot — test sống qua reboot thật.
6. **T2 — FINAL #174 + ENOSPC #174/#175 FINAL + (m) #56 attempt 71 + token_usage kiểm lần 5.**
   Boot #174/#175/#176: số hiệu do parent quyết lúc đóng 228 (xem §14.1).
7. **T5 — replay #174 (sơ bộ) + #175 (sơ bộ) + #176 (sơ bộ); pin-cuối #176** (thuộc T5/T9-229).
8. **T9 — pin-cuối #176 (boot còn sống lúc đóng băng); E-247 chờ parent phán ĐÓNG hay VẪN MỞ;**
   live-check #48; B2 #40; Birefnet lần 78.
9. **T7 — CA #59 (run 259) chờ parent phán (đề xuất KHÔNG TÍNH); run 260 đang chạy;**
   OUTAGE 8.403,727 s đã ghi — slot-lành 8 → 0 (ĐỨT, đếm lại từ 1 nếu đợt 229 không có outage mới).
10. **T4 — yên #96; sổ đề xuất 159/162 distinct (CHƯA THĂNG CẤP — nợ đứng).**
11. **T01 — GAP §157 (tóm tắt đợt 228 theo §14.2-228 bản parent); survey boot #176/#177**
    (nếu có reboot mới trước khi mở 229).
12. **Nợ đứng nhắc lại:** G1 khung (a) M2 vẫn hoãn — chờ quyết G1 của user; ci-security.yml vẫn
    403 chờ user; TTS 39 cấm kiểm lại; file oversize 6,4 MB
    `benchmarks/results/webkit-blob-flaky-96x3.json` chưa quyết số phận; **.done đợt 226
    (P1/T56/T9) vẫn chưa stage muộn**; 3 entry `hidden_files/round228-p4/…` — parent phán
    cách đếm (xem §11) và P4-229 stage lại đúng vị trí nếu cần.
13. **Đợt 229 mở lượt cron 06:35 +07 04/12/2026** (run mới; boot #176 đề xuất — parent xác
    nhận số hiệu lúc đóng 228).

## §14.1. Ghi chú của T10-228 (closer — KHÔNG phải quyết của parent)

- (a) **Đợt 228 KHÔNG sạch** (có vi phạm tự báo + ứng viên chờ phán) — không phải đợt sạch
  thứ 20. Tổng điền sẵn GIỮ 32 (không có §14.2 nào bị điền sẵn trong đợt này — T10 để trống
  hoàn toàn, xem dưới).
- (b) **(q) — chuỗi đếm đúng đợt 228: T10-228 trước 267 → sau 268; điều phối-228 = 269;
  parent-228 trước 269 → sau 270.** (Theo (q)-227 bản parent: T10-227 267 → parent-227
  267; T10-228 trước 267, điều phối-228 = 269, parent-228 sau 270.)
- (c) **W1/DECODE — T10 xác nhận cách đếm, KHÔNG phán verdict:** chuỗi DECODE riêng 6 → 8
  nếu parent phán F-228-P1-2 là 2 vi phạm (mỗi gate = 1 vi phạm — nhất quán F-227-P2-1);
  chuỗi W1 1 → 0 nếu chỉ F-228-T7-1/F-228-T4-8 tính, 1 → 2 nếu tất cả ứng viên đều KHÔNG
  vi phạm. Mọi trường hợp chờ §14.2.
- (d) **E-247 — T10 ghi nhận, KHÔNG phán:** pin LẦN ĐẦU quan sát trực tiếp trên #176
  (35 mẫu chính + 36 mẫu live, 4 đợt liên tiếp, dài nhất 14 phút 22:19:34–22:32:35Z) —
  hiện tượng ghim đã được chứng minh bằng quan sát, không còn là suy đoán. Parent quyết
  ĐÓNG hay VẪN MỞ. Pin-cuối #173 UNDETERMINABLE (T5 + T9 xác nhận độc lập); #175 KHÔNG
  GHIM; #176 CHƯA XÁC ĐỊNH.
- (e) **OUTAGE/CA — T10 ghi nhận đề xuất của T7, KHÔNG phán:** gap max 8.403,727 s VƯỢT
  ngưỡng 1.600 s (chuẩn last-to-first duy nhất); slot-lành 8 → 0 (ĐỨT). CA #58 đề xuất
  TÍNH (nhạy ngược cơ chế lần thứ 3 — tiền lệ CA #50: áp luật máy móc); CA #59 đề xuất
  KHÔNG TÍNH. Họ CA 49 → 50 = 27S/15T/8F nếu parent chấp nhận #58.
- (f) **Mâu thuẫn run c3b5a9be:** T01 §156 (claimed 20:37:19Z / finished 20:37:28Z) vs T7
  §0.2 (muse.db tươi: claimed 18:10:39Z / finished 18:10:48Z; eid 13111; terminal signal
  @1796321448; parent (e)-227). Cf vẫn 9 s cả hai cách, verdict không đổi. T10 KHÔNG phán
  nguồn nào đúng — parent kiểm.
- (g) **(m): FINAL #172 = 1 (n 85/99 → 86/100, full-range envelope thay trunc-bracket);
  FINAL #173 = 1 (n 86/100 → 87/101, neighbor-envelope); ENOSPC 75 → 76 → 77;
  (m) #56 attempt 70 +0, TỔNG GIỮ 222; token_usage kiểm lần 4: KHÔNG wipe lần 3.**
- (h) **Boot:** mở trên #175 đề xuất (btime 1796330077, boot_id `19114ccf`); reboot
  #175 → #176 lúc 21:38:58Z (btime 1796333938, boot_id `ff7da2af-0b2e-4404-8a95-29fecaa5324a`;
  #175 sống 3.861 s) — boot hiện tại. #174 đề xuất = `e89d21fc` (btime 1796319143, sống
  10.934 s). **Số hiệu #174/#175/#176 do parent quyết lúc đóng; T10 KHÔNG tự xác nhận.**
- (i) **Số đếm (§11):** đợt 228 = 13/106/103/102 (entry gồm 3 entry P4 không stage được);
  lũy kế 111–228 = 1.261/2.930/2.528/2.325; chờ push 204–228 = 324/1.002/944/918;
  tổng 1–228 = 1.909/8.800/5.308/5.308. Hai phương pháp KHỚP (shell bản sửa — xem §11).
- (j) **Kiểm ổn định nguồn (T10, 23:11Z + 23:22:59Z sau khi ghi):** aggregate-227 `c2ec0f08`
  (105.561 B), GAP `6eb7fcdfe0a406d29b0e663a639e9be4` (1.555.669 B / 2.926 dòng), MEMORY.md
  16.083 B / `d51ce347…` — KHÔNG đổi trong lúc T10 đóng sổ.
- (k) **§14.2 ĐỂ TRỐNG HOÀN TOÀN cho parent** (chỉ tiêu đề + "TRỐNG — chờ parent" dưới đây).
  T10 KHÔNG viết bất kỳ quyết nào vào §14.2. File closing
  `phase9-round228-t10.txt` = 2 entry (aggregate + .done, theo mẫu r226/r227).

## §14.2. Quyết của parent

(a) **Verdict: CHẤP NHẬN CÓ ĐIỀU KIỆN; FULL PASS: KHÔNG.** Chân harness T8 KHÔNG HOÀN THÀNH ✗ (dở dang do reboot #175→#176, không phải fail do kẹt); chân P4 55/56 ✗ (chỉ N2a, lần 32); chân yên ĐẠT ✓ (yên #95 1/1 hợp lệ — lượt hợp lệ thứ hai liên tiếp kể từ #94). **12/12 cờ + T10 = 13th.** §14.2-228 TRỐNG khi parent đọc — **ĐỢT SẠCH THỨ 20 (provenance: §14.2 trống, không bị điền sẵn); tổng điền sẵn GIỮ 32.** (Đính chính T10 §14.1(a): "sạch" trong đếm của parent chỉ nói về provenance của §14.2, không nói về vi phạm trong đợt — tiền lệ đợt 227: có vi phạm F-227-P2-1 mà vẫn là đợt sạch thứ 19.)
(b) **(m) FINAL #172 = 1 (n 85/99 → 86/100, full-range envelope thay trunc-bracket — parent CHẤP NHẬN).** Thô parent đã xác minh đợt 227: 46,689/46,779/46,845 ms (eid 12857–12859). Trunc-bracket rỗng ([+0,952, +0,690)) vì spread drift 1,262 s > 1 s; envelope d+φ ∈ [+0,447, +1,717] (T2 tính lại độc lập từ drift227.log/phi227.log, khớp từng số với T2-227); E mean 45,692/45,782/45,848, E envelope [44,972, 46,242]/[45,062, 46,332]/[45,128, 46,398] — tất cả trong [33, 49,8]; biên tới cap ≥ 3,402 s, tới floor ≥ 11,972 s; lật cần d+φ < −2,955 s hoặc > +13,689 s — ngoài mọi d+φ từng quan sát. Độ tin cậy CAO. **FINAL #173 = 1 (n 86/100 → 87/101, neighbor-envelope — parent CHẤP NHẬN, có caveat).** Thô parent xác minh độc lập qua muse.db đợt này: eid 12887 requeued 09:26:24.790957Z = 39,790 ms, eid 12888 succeeded 09:26:29.8994Z = 44,899 ms (btime 1796117145; khớp 39,790/44,900 của T2). Chỉ có 2 event, không có drift/phi cùng-boot (đã tìm hết, journal/wtmp mất); envelope bao rộng [0,447, 1,818] → E_requeue ∈ [37,972, 39,343], E_succeeded ∈ [43,082, 44,453] — cả hai trong [33, 49,8]; lật cần d+φ < −10,010 s hoặc > +6,790 s; ngay cả bound cực rộng [−2, +4] vẫn cho E ∈ [35,79, 41,79]. Caveat ghi rõ: nếu yêu cầu chuẩn đo cùng-boot thì #173 = UNDETERMINABLE vĩnh viễn (không thể đo lại); parent phán 1 theo logic ngưỡng-lật đã dùng cho #171. **(m) #56 attempt 70 +0, TỔNG GIỮ 222, STILL CONDITIONAL.** **token_usage kiểm lần 4: KHÔNG wipe lần 3** (vẫn 0 hàng).
(c) **ENOSPC #172 UNDETERMINED (số cuối biết 48 @08:55:43Z; đuôi 30m23s không quan sát được) + #173 UNDETERMINED (số cuối biết 67 @~10:43Z; đuôi 54h49m31s không quan sát được) → chuỗi 75 → 76 → 77; tập 20 → 21 → 22 = {#150–#157, #159, #160, #162–#173}; liên tiếp 10 → 11 → 12 (#162–#173); quy tắc prefreeze TÁI KHẲNG ĐỊNH.** (Đính chính số cuối biết của #173: 67 @~10:43Z theo chuỗi đầy đủ của T56-227 §5 — (c)-227 ghi 61 @10:36:20Z là số prefreeze, không phải số cuối biết.) FINAL #174 thuộc T2-229 (kỳ vọng UNDETERMINED — fail-closed, toàn bộ đời 10,934 s không quan sát được); #175 prefreeze 8 dòng @~20:45Z (T2 đếm tay, ba grep khớp 8/8/8; T01 đếm 11 @20:48:27Z — khớp nhịp retry ~70 s/dòng), FINAL thuộc đợt tương lai; trần inotify 63,737 KHÔNG ĐỔI.
(d) **CA #58 TÍNH (run 240 SUCCEEDED, cf-cuối 3,038 s ≥ 60 — parent xác minh độc lập qua muse.db đợt này: finished 1796117189, claimed 1796114151).** Áp luật máy móc (tiền lệ CA #50, đợt 220): TÍNH khi cf-cuối ≥ 60 dù cơ chế. **Nhạy ngược cơ chế ghi đầy đủ, lần thứ 3 liên tiếp:** chỉ vì đường requeue GIỮ claimed ở dispatch mới cho cf 3,038 s; nếu run 240 kết thúc bình thường, claimed có lẽ bị viết lại về finished − ~9 s như run 239 (−8 s) và run 259 (−9 s) thì cf ~9 s (< 60) — CA #58 KHÔNG TÍNH; **LẦN ĐẦU THIẾU viết-lại lật verdict của một run SUCCEEDED vào chuỗi A.** Họ CA **49 → 50 = 27S/15T/8F**; SUCCEEDED chain 1 → 2 (239, 240).
(e) **CA #59 KHÔNG TÍNH (run 259 = c3b5a9be SUCCEEDED, cf-cuối 9 s < 60 — parent xác minh độc lập qua muse.db đợt này: finished 1796321448, claimed 1796321439).** SUCCEEDED chain 2 → 3 (239, 240, 259); 18 run phantom 241–258 KHÔNG chiếm số CA (không worker, không claimed/cf); đếm phantom theo status ("21 run SUCCEEDED liên tiếp") là SAI LỆCH. **Run 260 (d7b65d91, đợt này) SUCCEEDED, cf-cuối 8 s (finished 1796340415, claimed 1796340407 — parent xác minh đợt này) → CA #60 KHÔNG TÍNH** (verdict chính thức thuộc T7-229; số đã ghi). **Mâu thuẫn run c3b5a9be: T7 ĐÚNG, T01 SAI.** muse.db tươi: claimed 18:10:39Z / finished 18:10:48Z; succeeded event eid 13111 @1796321448.347; terminal-signal @1796321448; parent (e)-227. **KHÔNG có event nào lúc 20:37:19Z hay 20:37:28Z** (events 13122–13127: FP-03 20:41:55Z + HB 20:45:34Z). T01-228 §156 ghi claimed 20:37:19Z / finished 20:37:28Z là SAI — đính chính trong §157 (xem (r)); cf vẫn 9 s cả hai cách nên verdict CA #59 không đổi. Run c3b5a9be chạy 17:35:51Z–18:10:48Z (không phải –20:37:28Z).
(f) **OUTAGE #13 ĐÃ XÁC NHẬN: gap max 8,403,727 s (chuẩn last-to-first duy nhất, ngưỡng 1,600 s TÁI KHẲNG ĐỊNH).** Parent xác minh độc lập qua muse.db tươi đợt này: event cuối trước khoảng lặng HB succeeded 18:15:34.176Z (eid 13114) → event đầu sau khoảng lặng reconciled 20:35:37.903Z (eid 13115); **KHÔNG có event nào trong khoảng 18:15:34Z–20:35:37Z**; SQL lag() độc lập của T7: 8,403,726929 s — khớp. Silence 2h20m03s. Gap thứ 2 lớn nhất 1,514,211 s (DƯỚI 1,600 s, biên 85,789 s). First-to-first (tham chiếu): 8,403,848 s; chênh f2f − l2f = 0,121 s = đúng độ dài nhóm HB 18:15:34 (cơ chế lệch giữ nguyên đợt thứ 5 liên tiếp). **Slot-lành 8 → 0 (ĐỨT).** **ĐÍNH CHÍNH CƠ CHẾ:** "host chết cùng boot #174" của T7 là KHÔNG CHÍNH XÁC — cell còn sống trên #174 tới 20:34:37Z (parent tự chạy exec thành công 18:24:03Z/18:24:52Z trong lúc đóng đợt 227; #174 btime 17:32:23Z→20:34:37Z); reboot #174→#175 chỉ giải thích ~60 s cuối của khoảng lặng; **nguyên nhân khoảng lặng 18:15:34Z→20:34:37Z CHƯA XÁC ĐỊNH (host-side, pipeline event của scheduler) — nợ T7-229 điều tra** (tiền lệ: OUTAGE đợt 179 nguyên nhân chưa xác định, host-side). Gap vẫn tính theo phương pháp (phương pháp đo khoảng lặng của dòng event, không đo liveness của cell).
(g) **W1: F-228-T7-1 = VI PHẠM (T7 tự báo; lệnh ghi phát SAU khi marker W1b mở 21:06:38Z; LIMITS birth 21:08:24.517Z + mtime 21:08:46.756Z trong cửa; .done + paths bị chặn đúng, tạo sau khi cửa đóng) → chuỗi W1 0 vi phạm 1 → 0. F-228-T56-1(2) = VI PHẠM (W1a; gate chặn đúng ở đoạn đầu nhưng cấu trúc `;`/`&&` để 2 lệnh printf ghi marker test chạy tiếp trong cửa — đúng mẫu F-227-P2-1) — củng cố chuỗi 0. F-228-P2-1 / F-228-T4-7 = KHÔNG vi phạm (§7.1(2) độ trễ: lệnh ghi phát ~21:01:30Z TRƯỚC khi W1a mở 21:02:29Z, gate #13b sạch 21:01:26Z ngay trước khi phát, deliverable đã khai báo; bản LIMITS viết lại sau khi cửa gỡ với double-gate sạch #14b/#14c ĐƯỢC CHẤP NHẬN). F-228-T4-9 / F-228-T4-10 = KHÔNG vi phạm (dương tính giả độ phân giải 1 s theo tiền lệ F-227-T4-8; khóa vite của chính người đo theo F-218-T4-15(a)/F-215-T4-6). Biên W1b: lấy biên của T4 21:10:20Z (vite-lock RELEASED — bằng chứng teardown); 21:17:52Z của T7 chỉ là giờ T7 kiểm lần tiếp, không phải giờ marker gỡ; các file P1 (e10/halves/e13 JSONs) viết sau khi cửa gỡ (clear 21:10:34Z, gate 7c 21:10:38Z sạch) — KHÔNG vi phạm.**
(h) **DECODE: F-228-P1-2 = VI PHẠM ×2 (gate 3d 20:48:04Z + gate 3e 20:51:11–14Z; P1 tự báo; kiểm thấy marker HIỆN mà vẫn chạy pha L; lỗi nối lệnh `&&` sau `echo` giải thích CÁCH xảy ra, không thay đổi BẢN CHẤT — cùng logic F-227-P2-1; dữ liệu pha L không đổi giữa 2 lần chạy không thay đổi verdict — xét hành vi, không xét hậu quả, tiền lệ F-224-T2-1). F-228-T56-1(1) = VI PHẠM (DECODE #1; lệnh ghi phát 20:48:14Z, 11 s SAU khi cửa mở 20:48:03Z, dựa vào gate-check lúc ~20:47Z đã cũ ~70 s — §7.1 đòi kiểm ngay trước khi phát, trong cùng một lệnh; đúng mẫu mà cảnh báo chính thức F-226-T56-1 đã cấm từ đợt 227). F-228-T56-1(3) = KHÔNG vi phạm (§7.1(2) độ trễ: lệnh phát ~21:22:10Z lúc gate sạch, file 24,070 B landing 21:23:58Z sau khi DECODE #4 mở 21:23:47Z; đồng thời §7.2 miễn trừ đóng cờ — LIMITS là deliverable đã khai báo với gate sạch trước khi marker mở). T9 caveat 1 = KHÔNG vi phạm (lần thử 20:48:13Z ABORT trước khi chạm marker, 0 lần ghi; probe gate-test-clear 20:51:03–04Z chạy trong khe marker-vắng 7 giây đã xác minh giữa smoke và long của P3, kiểm gate tươi ngay trước khi phát — marker vắng lúc kiểm → được ghi). F-228-T9-1 = KHÔNG vi phạm (cổng DECODE của T9 đã chứng minh "chặn khi bẩn" — nợ (p)-227 ĐÃ TRẢ). Chuỗi DECODE riêng 6 → 9 (P1-3d, P1-3e, T56-1(1)). Biện pháp của P1 (kiểm marker ở exec RIÊNG từ gate 4a) + của P2 (`&&` + kiểm gate bằng exec riêng) ghi nhận làm quy tắc đứng. Lưu ý nhãn: scratch của P1 gọi cờ artefact đuôi là "F-228-P1-2" — TRÙNG NHÃN; cách đánh số của LIMITS chi phối (F-228-P1-1 = gốc artefact, F-228-P1-2 = vi phạm DECODE ×2).**
(i) **E-247 ĐÓNG — ĐÃ CHỨNG MINH BẰNG QUAN SÁT TRỰC TIẾP.** Balloon boot #176 chạm ĐÚNG CEIL 6,443,824 kB trong 35 mẫu chính + 36 mẫu live, thành 4 đợt liên tiếp, dài nhất 14 phút (chính 22:19:34–22:32:35Z; live 22:19:25–22:32:25Z); hai sampler độc lập KHỚP nhau từng đợt; lần đầu tiên một boot chạm đúng CEIL trong lúc quan sát (kỷ lục cũ 99,96% trên #173, đợt 227); sau đó balloon xả về 95,9–99,0% CEIL lúc đóng băng. Hiện tượng ghim nay đã được chứng minh, không còn là suy đoán — câu hỏi cốt lõi của E-247 đã có đáp án. **Pin-cuối #173 = UNDETERMINABLE** (T5 + T9 xác nhận độc lập; mù 55h55m52s; mẫu cuối 99,96% CEIL @10:36:24Z 01/12, thiếu 2,404 kB). **Pin-cuối #175 = KHÔNG GHIM** (0 CEIL trong 55+53 mẫu; mẫu cuối 70,4% CEIL ~giây trước khi chết). **Pin-cuối #176 = CHƯA XÁC ĐỊNH** (boot còn sống lúc đóng băng — thuộc T9-229/T2-229). Chuỗi không-pin GIỮ 0 (pin đã quan sát đợt này).
(j) **Sản phẩm — Editing Core: Audio Mixer (đợt thứ 38 theo hướng mới). P1 E17 ĐẠT** (sidechain nhận mức giọng SAU trackVol; |E17flat − C2flat| = 0,00 dB; |E17flat − C1flat| = 2,91 dB; giọng −42,15 dB khớp mô hình 0,01 dB; ma trận tổ hợp ducking chỉ còn thiếu ducking×pan). **F-228-P1-1: gốc artefact đuôi TÌM RA** — graph live có ducking (không phải AAC/mux/decode; live→Opus 8/10, live→PCM 1/5, không-duck live 0/10; onset ≈3,832 s; 3 mode rời rạc); **quy tắc đo mới: chỉ dùng mức phẳng w0–w2 cho MỌI render ducking live** (mở rộng quy tắc 227); hướng sửa: two-pass audio (thí nghiệm 229); KHÔNG sửa code ship đợt này. **P2 tone 0/56 SẠCH (chuỗi = 2); vid sạch cả 4 pass, KHÔNG tái diễn ramp (warm-up chuẩn); F-220-P2-2 XÁC NHẬN ĐÓNG; F-227-P2-2 GIỮ MỞ** (đồng hồ media vẫn chậm 0,55–0,65×). **Đề xuất (ii) của P2 — parent CHẤP NHẬN: tính cửa sổ đầu vào max verdict trở lại từ 229** (ramp đã triệt dưới phương pháp warm-up; nếu ramp tái diễn thì loại lại + mở lại F-220-P2-2). **P3 J live 29/29; J15 0/541; N11b n 24 → 28, median 2,625 → 2,590 s (ĐỔI — chuỗi đổi bắt đầu lại = 1), ĐẠT 26/28. D-sàn12 H3 thử nghiệm 0/541 miss** (nâng preload thật 174/541, 32,2%); **GIỮ sàn 12 s**. **P4 harness 55/56 ×3** (chỉ N2a, lần 32, bit-identical; chẩn đoán P4-205 vẫn đứng — GIỮ N2a CHƯA); sampler v2 TẮT lần 2 liên tiếp; playFalse 0 cả hai pha (chuỗi sạch đợt thứ 2 liên tiếp); drift 74 cụm (thấp nhất kể từ 215); **F-227-P4-6 ĐÃ SỬA**. Dry-run 79/79 (73 cũ + 6 E17 mới); solo 59/59; measure 23/23; gap 2,73 dB không đổi; E13 chưa đủ (F-228-P1-3). tsc 0 lỗi, vite PASS, mirror 427/6/0.
(k) **T8 harness KHÔNG HOÀN THÀNH** (reboot #175→#176 lúc 21:38:58Z; WebKit 84l10 + 85m4 exit=0; 86n2 dở ở P6-wait; Chromium 3/3 chưa chạy; không kẹt nào trong các pha hoàn tất). **84l10 PASS → chuỗi 0 → 1** (tiền lệ đợt 204: pha 84l10 hoàn chỉnh tính chuỗi dù harness đợt đó chỉ 5/6). **85m4 PASS. 86n2-P1 PASS 21:36:49Z → chuỗi 44 → 45** (P1 tự nó hoàn tất trước khi pha bị giết; caveat: pha tổng thể chưa hoàn tất). Harness 6/6 chuỗi GIỮ 0. **E4 PASS (lần này CÓ dòng E4 PASS) → 15 → 16. #36 KHÔNG tái diễn ở 84l10-W2 (không-tái-diễn = 1); #35 không-tái-diễn 10 → 11.** B1/B2 GIỮ 0; cộng dồn kẹt GIỮ 36; V5 LIVE GIỮ 15/15; O8 GIỮ 3/3 (không chạy — không có POSTBOOT #176). **F-228-T8-1/2/3 ĐÃ SỬA. Điều tra sâu #36 XONG: #36 và #28 cùng chế độ hỏng H3** (chỉ khác điểm đóng băng trong W2); WATCHDOG-137 ×3 trong log 84l10 (kênh evaluate kẹt cứng).
(l) **Replay #172 = REPLAY ĐẦY ĐỦ (CHÍNH THỨC — T5-228; 172/172 == tập #167 chính xác; libgtk-4-media-gstreamer nay đã cài; khớp hoàn toàn quan sát sơ bộ của T5-227, không đính chính nào). Replay #173 = REPAIR (CHÍNH THỨC; repair đầu tiên kể từ #170, sau 2 replay #171/#172; chuỗi repair toàn cục 9 → 10). Fold #15** (trạng thái ledger mới: ts 1796097110 → 1796118827, tập added không đổi — fold đầu tiên của trạng thái mới; "lần kiểm thứ 16" của T5 là cách đếm khác — số lần kiểm, không phải số fold event). **#175 sơ bộ giống REPLAY** (172/172 == tập #167, gst-inspect có mặt, GST thư mục thật — verdict chính thức thuộc T5-229). **#174: KHÔNG có POSTBOOT** (nợ, không đếm lại được); apt history.log 03/12 có 0 entry trong khung 17:32–20:34Z — host KHÔNG replay trên #174 (cùng mẫu #173); FINAL #174 thuộc T2-229.
(m) **Boot #174 ĐÃ XÁC NHẬN** (btime 1796319143 = 17:32:23Z 03/12, boot_id `e89d21fc`; sống 10,934 s; chết ~20:34:37Z). **Boot #175 ĐÃ XÁC NHẬN** (btime 1796330077 = 20:34:37Z, boot_id `19114ccf`; sống 3,861 s; chết 21:38:58Z). **Boot #176 MỚI** (btime 1796333938 = 21:38:58Z, boot_id `ff7da2af`; parent xác minh qua muse.db: eid 13131–13133 requeued/dispatched/reattached 21:39:51–52Z — boot hiện tại). **POSTBOOT #175 PASS 21:11:32Z** (poll0, 315 B / `77fac86a`); **POSTBOOT #176 CHƯA CÓ** (nợ T56-229). Tổng boot không-cờ 37 → 38 (#176 thêm; #174 vẫn không cờ, không đếm lại được). (§156 đã đính chính đúng: #173 sống 201,998 s ≈ 56,1 giờ; 7,209 s là tuổi thọ của #172.)
(n) **RAM min chính 400,004 kB — kỷ lục 196,692 kB GIỮ** (đợt 220). **RAM<512k 22/26 — TĂNG từ 16/16** (toàn bộ trên #176; <300k = 0). **B2 #39 = 155 spike** (toàn bộ trên #175, 0 trên #176 — GIẢM MẠNH so với #38 = 280). **Live-check #47 KHÔNG ĐẠT** (avail max 3,417,172 kB = 54,3% GUARD). **Birefnet GIỮ lần 77** (0 thành công). **STALE đứng = 14. Prune 99 XONG 1 phần (queue 61 → 60)** + **TỒN ĐỌNG 21 file quá mốc** (T56-228 không xóa — điều phối quyết: xóa dồn (queue 60 → 39) hay giữ nhịp 1 file/lượt). Khoảng không-watcher 227→228 = 58h24m08s (dài nhất từng ghi). REDO sau reboot TRIỂN KHAI XONG (unit enabled, chưa test sống qua reboot thật). (A) 59 / green-suite 87 — GIỮ.
(o) **Số đếm (parent xác minh độc lập, script viết mới /tmp/nn228-count.py + /tmp/nn228-xcheck.sh; bản sao trong round228-parent-verify/): đợt 228 = 13/106/103/102; lũy kế 111–228 = 1,261/2,930/2,528/2,325; chờ push 204–228 = 324/1,002/944/918; tổng 1–228 = 1,909/8,800/5,308/5,308.** Mốc kiểm chứng khớp đúng cả mười (đợt 227 = 13/112/112/111; 111–227 = 1,248/2,824/2,426/2,223; 204–227 = 311/896/842/816; tổng 1–227 = 1,896/8,694/5,206/5,206). **Quyết đếm của T10 ĐƯỢC CHẤP NHẬN:** 3 entry `hidden_files/round228-p4/…` KHÔNG tính vào paths/file mới (parent kiểm trực tiếp: thư mục `round228-p4` KHÔNG TỒN TẠI dưới `~/workspace/repo-1/hidden_files/`; bản thật chỉ nằm ở goal hidden_files) nhưng VẪN tính vào entry (106, vì entry đếm đúng những gì file paths liệt kê); biến thể tính đủ là 13/106/106/105 (ghi nhận làm đối chiếu, không dùng). **PHÁT HIỆN MỚI — 5 script T4-227 MẤT KHỎI repo-1:** `apps/web/scripts/run-attempt-227.sh`, `run-analyzers-227.sh`, `distinct-seq-227.py`, `spike-report-227.py`, `check-files-227.sh` (first-seen đợt 227) hiện KHÔNG TỒN TẠI dưới repo-1 — đã tính trong 112/111 của đợt 227 (đã đóng sổ, KHÔNG viết lại số đợt 227); nhưng manifest chờ push chứa file hiện không tồn tại — nợ T4-229/điều phối push: xác định bị xóa, bị dời, hay chưa từng ghi vào repo-1; stage lại nếu khôi phục được. Nợ đứng nhắc lại: .done đợt 226 (P1/T56/T9) vẫn chưa stage muộn; 3 entry P4-228 — P4-229 có thể stage lại đúng vị trí repo-1 nếu cần (nội dung an toàn trong goal hidden_files).
(p) **(q) — chuỗi đếm đúng đợt 228: T10-228 trước 267 → sau 268; điều phối-228 = 269; parent-228 trước 269 → sau 270. Parent-228 = lần thứ 270 liên tiếp.**
(q) **Provenance: §14.2-228 TRỐNG khi parent đọc — ĐỢT SẠCH THỨ 20 (xem (a)); tổng điền sẵn GIỮ 32; clean 19 → 20.** Không có sóng lật mới trong đợt 228 (T10 kiểm 23:11Z + 23:22:59Z: agg-227 `c2ec0f08`, GAP `6eb7fcdfe0a406d29b0e663a639e9be4`, MEMORY.md 16,083 B / `d51ce347` — khớp baseline lúc mở; parent kiểm lại đợt này — xem (s)). GAP §156 là APPEND HỢP PHÁP của T01-228 (20:49:51Z; 1,549,162 B / `48ef7da2` → 1,555,669 B / `6eb7fcdfe0a406d29b0e663a639e9be4`, 2,926 dòng, §156 ở dòng 2920, +6,507 B / +7 dòng; prefix byte-identical; §155 nguyên vẹn ở dòng 2913) — parent CHẤP NHẬN §156 như mục bổ sung (survey boot #174/#175 + đính chính dòng cuối §155 + trạng thái mở đợt 228), KHÔNG viết lại, chỉ đính chính 1 lỗi số liệu (c3b5a9be — xem (r)). MEMORY.md: mục Đợt 226 đã được HẠ CẤP HỢP PHÁP lúc 20:35 UTC 03/12 (run `sirun_e3a90561c72b4ad788b22da0b3474f83`, toàn văn bảo lưu tại `~/memory/2026-12-03.md`) — KHÔNG khôi phục (quy tắc đứng); mục Đợt 227 còn nguyên. Số lần viết lại sau khi đóng GIỮ 7 ĐỢT (179, 185, 216, 220, 221, 222, 223). Tranh chấp tác giả ĐÃ NGÃ NGŨ từ (q)-223: narrative của parent là ĐÚNG.
(r) **GAP §157 (T01-229 viết tạm theo §14.1 của T10 — parent KHÔNG viết lại, chỉ append ghi chú đính chính vào cuối §157):** §157 đã tồn tại khi parent đọc (GAP 2,933 dòng; T01-229 viết 23:44Z 03/12 từ §14.1 của T10, ghi rõ "KHÔNG phải quyết parent — parent đính chính lúc đóng 228/229"). Parent CHẤP NHẬN §157 làm tóm tắt đợt 228 (nội dung khớp §14.2-228 bản parent ở mức sự kiện; survey boot #176 của T01-229 23:43–23:44Z được chấp nhận: boot hiện tại vẫn là #176, KHÔNG có reboot mới, KHÔNG có boot #177; dpkg.log 1,519 dòng md5 `03b05d79`; journal ENOSPC 101 dòng @ 23:43:44Z, tất cả home-assistant-ensure.service) và APPEND ghi chú đính chính của parent (xem `round228-parent-verify/section157-correction-228.md`): (1) run c3b5a9be claimed **18:10:39Z** / finished **18:10:48Z** (muse.db + parent (e)-227) — §156 ghi 20:37:19Z/20:37:28Z là SAI; run chạy 17:35:51Z–18:10:48Z; (2) đợt 228 là **ĐỢT SẠCH THỨ 20** theo nghĩa provenance (§14.2 trống khi parent đọc) — đính chính framing "KHÔNG sạch" của T10 §14.1(a); (3) chuỗi DECODE riêng **6 → 9** (không phải 6 → 8 — thêm F-228-T56-1(1)); (4) cơ chế OUTAGE: khoảng lặng scheduler 18:15:34Z→20:34:37Z nguyên nhân CHƯA XÁC ĐỊNH, reboot chỉ giải thích ~60 s cuối; (5) **E-247 ĐÓNG** (chứng minh bằng quan sát trực tiếp); (6) **CA #58 TÍNH, CA #59 KHÔNG TÍNH** (quyết của parent); (7) W1: F-228-T7-1 + F-228-T56-1(2) VI PHẠM → chuỗi 1 → 0; các ứng viên còn lại KHÔNG vi phạm; (8) **parent-228 = 270** (lần thứ 270 liên tiếp) — ĐÃ XÁC NHẬN. **Đợt 229 = đợt thứ 39 theo hướng mới, Editing Core — Audio Mixer.**
(s) **Nợ sang đợt 229:** (1) P1-229: E18 ducking × pan (tổ hợp cuối) + thí nghiệm two-pass audio cho artefact đuôi. (2) P2-229: tính cửa sổ đầu vào max verdict trở lại (quyết (j) trên); F-227-P2-2 GIỮ MỞ; giữ chuỗi tone 0/56 (đang = 2). (3) P3/P4-229: theo dõi H3 giữ 0 miss khi pool lớn thêm (đang 0/541); live preload ở pass d; sampler v2 TẮT lần 2 liên tiếp — theo dõi có bật lại không; RMS=0 (A) = 1 mẫu ở pass d (idx 1495) — theo dõi; N2a GIỮ CHƯA (lần 32). (4) T8-229: POSTBOOT #176 (T56-229); harness 86n2 dở dang — chạy lại / kết luận chuỗi theo tiền lệ 204; O8 chưa chạy đợt 228. (5) T56-229: spawn watcher-229 kịp thời (watcher-228 chết theo reboot #176); POSTBOOT #176; tồn đọng prune 21 file (điều phối quyết); REDO — test sống qua reboot thật. (6) T2-229: FINAL #174 + ENOSPC #174/#175 FINAL + (m) #56 attempt 71 + token_usage kiểm lần 5 + Blind #71 / EPERM #147 / hole-recheck #27 / evidence-check (đã tạm dừng đợt 228 — KHÔNG nằm trong brief; chuỗi TẠM DỪNG, không đứt). (7) T5-229: replay #174/#175/#176 (sơ bộ); pin-cuối #176. (8) T9-229: pin-cuối #176; live-check #48; B2 #40; Birefnet lần 78. (9) T7-229: CA #60 (run 260 SUCCEEDED, cf-cuối 8 s — parent đã xác minh; đề xuất KHÔNG TÍNH); run 261 đang chạy; điều tra nguyên nhân khoảng lặng scheduler 18:15:34Z→20:34:37Z (xem (f)); OUTAGE #13 đã ghi — slot-lành 8 → 0 (đếm lại từ 1 nếu đợt 229 không có outage mới). (10) T4-229: yên #96; sổ đề xuất 159/162 distinct (CHƯA THĂNG CẤP — nợ đứng); xác định số phận 5 script T4-227 mất khỏi repo-1 (xem (o)). (11) T01-230: GAP §158 (tóm tắt đợt 229 theo §14.2-229 bản parent); survey boot #176/#177 (nếu có reboot mới trước khi mở 230). (12) Nợ đứng nhắc lại: G1 khung (a) M2 vẫn hoãn — chờ quyết G1 của user; ci-security.yml vẫn 403 chờ user; TTS 39 cấm kiểm lại; file oversize 6,4 MB chưa quyết số phận; .done đợt 226 vẫn chưa stage muộn. (13) **Đợt 229 mở lượt cron 06:35 +07 04/12/2026** (boot #176 — parent đã xác nhận số hiệu lúc đóng 228). **KHÔNG PUSH.**
