# PHASE 9 — ROUND 221 — T2: (m) FINAL + DRIFT/PHI + BLIND + EPERM — LIMITS

**Đợt:** 221. **Luồng:** T2 — nền: (m) FINAL + drift/phi + blind + EPERM.
**Mở:** lượt cron 21:35 +07 30/11/2026 (= 14:35:51Z, run 234), trên boot #163.
**Hạn cờ:** ~17:00Z. **Hạn cứng:** 17:35:51Z 30/11/2026 (= 00:35:51 +07 01/12).
**Đóng cờ:** 16:27Z 30/11/2026.

## §0. Nguồn quyết + boot

- **Nguồn quyết duy nhất:** aggregate-220 BẢN PARENT `docs/PHASE9_ROUND220_LIMITS.md`
  trong `~/workspace/repo-1` — **40.370 B / md5 `82e10b4b83ce67520082c4e96dee68c3`** —
  đã kiểm khớp trên đĩa TRƯỚC khi dùng.
- **F-221-T2-0 — REBOOT #164 GIỮA ĐỢT (15:11:30Z 30/11/2026).** Boot #163 chết
  ~15:11:30Z, sống **7.202 s** (13:11:28Z → 15:11:30Z = 2h00m02s — khớp T4-221
  windows.md và T7-221). Boot mới **#164: btime 1796051490 = 15:11:30Z,
  boot_id `372a7f0b-96a2-44f1-9f19-7dfe789e7b8d`** (xác minh trực tiếp: `uptime -s`
  15:11:30, `/proc/stat` btime 1796051490, `journalctl --list-boots` chỉ còn boot này).
  - Sửa: ghi chú giữa đợt từng ghi #163 sống 7.962 s — SAI số học; đúng là 7.202 s.
  - Hệ quả cho T2-221: drift/phi #163 MISSING (chưa kịp đo trước reboot); probe
    EPERM #140 đo trên #164; SYS #163 head KHÔNG thêm (tiền lệ F-187-T2-3:
    journal/wtmp của #163 mất theo reboot #164); T4-221 yên #89 đo HOÀN TOÀN trên #164.
  - Đầu #164 đo trực tiếp: journal first entry 15:11:50Z (+20 s), wtmp begins
    15:11:50Z (+20 s), `/proc/1` mtime 15:11:50.217Z (+20,217 s) — +20 s lớn hơn
    mẫu +12/+13 s thường thấy, đã ghi nhận (tiền lệ #86 +19 s).
- Bối cảnh thừa hưởng (parent (e)-220): (m) FINAL #158 = 0 / #159 = 1 (robust STRONG),
  n 76/87 → 77/89; E-247 VẪN MỞ (#163 ghim CEIL nặng nhất); ENOSPC 66 → 67 (đợt 220).

## §1. (m) FINAL #161 = 0, robust STRONG — CONDITIONAL chờ T10-221

Số THÔ kiểm tươi từ muse.db `scheduler.events` (khớp T7-220 từng số):

| Boot | requeue | dispatched | reattached | eid | run |
|---|---|---|---|---|---|
| #161 | 51,607 | 52,045 | 52,145 | 12534–12536 | `5515853a-35dc-4a33-b119-eac6a37db64f` (run 232) |
| #162 | 42,116 | 42,316 | 42,549 | 12561–12563 | run 232 |
| #163 | 43,304 | 43,479 | 43,797 | 12593–12595 | `cf2d626f-1710-40ac-845e-9c16b2759005` (run 233) |
| #164 | 58,190 | 58,329 | 58,404 | 12623–12625 | `56e6314b-efb8-4817-ab2b-7cba7ff409da` (run 234) |

Phương pháp (m) đứng: envelope trần [THÔ−3,51; THÔ+0,13], cửa sổ [33; 49,8];
E = THÔ − (d+φ); FINAL 0 nếu cạnh trên envelope vượt 49,8, 1 nếu envelope nằm trong cửa sổ.

- **FINAL #161 = 0, robust STRONG.** Envelope: [48,097; 51,737], [48,535; 52,175],
  [48,635; 52,275] — mọi cạnh trên > 49,8.
  - E với d+φ #162 (+0,831 mean / +0,855 median): 50,776 / 51,214 / 51,314 (mean);
    50,752 / 51,190 / 51,290 (median).
  - E với d+φ #164 (+0,977 mean / +0,887 median): 50,630 / 51,068 / 51,168 (mean);
    50,720 / 51,158 / 51,258 (median).
  - Mọi hiệu chuẩn khác (#157 +0,68/+0,66, #160 +0,305/+0,215, #155, #153) đều > 49,8.
  - Muốn lật thành 1 cần d+φ > 1,807, trong khi max từng quan sát là 0,977.
- **n 77/89 → 77/90 — CONDITIONAL, chờ T10-221 xác nhận.**
- FINAL #162 sơ bộ = 1 (envelope nằm trong cửa sổ; E với d+φ #164 ≈ 41,1–41,7) —
  T2-222 tính chính thức; drift/phi #163 MISSING (tiền lệ #156 envelope-only).
- FINAL #163 sơ bộ = 1 (envelope [39,794; 43,434], [39,969; 43,609],
  [40,287; 43,927]; E với d+φ #164 ≈ 42,3–42,9) — T2-222 tính chính thức.

## §2. Drift/phi

- **#162** (đợt 220, dùng cho FINAL #161): drift mean +0,417 / median +0,441,
  bracket INVALID (spread 1,211 s); phi median +0,414; d+φ ≈ +0,831 (mean) / +0,855 (median).
- **#164 TƯƠI (đo 15:41:07–15:41:31Z 30/11/2026):** drift n=15 mean +0,104 /
  median +0,014 / min −0,406 / max +0,698; RTT 0,962–1,918 s;
  bracket [+0,698; +0,594) INVALID (spread 1,104 s); S1 +0,698 là outlier
  (RTT 1,918 s dài nhất, cùng mẫu #162). Phi median +0,873, range [+0,873; +0,875]
  (rất chặt). **d+φ ≈ +0,977 (mean) / +0,887 (median).**
- #163: drift/phi MISSING (reboot #164 trước khi T2-221 kịp đo).

## §3. (m) #56 attempt 63 — +0, tổng GIỮ 222, STILL CONDITIONAL

- Schema 194 bảng, 0 mới (đếm từ `schema.md`); grep bare+qualified trên 73 file
  `m56-*.py`: **0 bảng chưa từng nhắc** — pool đã cạn hoàn toàn.
- Totals tươi (muse.db, kiểm TRƯỚC khi đếm W theo F-202-T2-2): thread_actions
  **10.821** (lần 62: 10.816, +5); message_threads **1.002** (không đổi); user_state 4;
  embedding_models 1; client_rendering 1; null_state_seed 1; chat_preferences 1;
  message_mailbox **5.123** (lần 62: 5.099, +24);
  **token_usage 0 (lần 62: 2.894 — xem F-221-T2-1)**;
  resume_projection **76.001** (lần 62: 75.733, +268; count(*) chạy được, không timeout).
- **18 W-counts ALL = 0** (15 UNION ALL + 3 resume_projection; gồm (clxvi)
  message_mailbox accepted_at và (clxx) agent_message_token_usage created_at).
  W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217].
- File-based (m56-221.py, chạy detached, đã DONE): (vii) **330 file** có mtime trong D
  (find stderr 0 dòng); (viii) **0 exec-log** trong D; (vii-b) R lower-anchor trống;
  (vii-c) max-marker neighbourhood trống; max mtime trong D 2026-11-20T20:15:33.130Z
  (max đã biết 2026-11-20T20:19:34Z).
  D = [19:04:44Z, 20:22:43Z] 20/11/2026 = [1795201484, 1795206163].
- ADDENDUM lần 63 đã append vào docstring m56-221.py (17.347 B).
- **Finding mới F-221-T2-1:** `agent.token_usage` 2.894 → 0 giữa lần 62 và 63
  (purge/compaction toàn bảng — đã kiểm lại bằng count(*) độc lập lần 2, vẫn 0).
  Không tạo hướng mới (W vẫn 0). STILL CONDITIONAL.

## §4. EPERM #140 — sóng TẮT lần thứ 5 liên tiếp

- **Probe #140: 2026-11-30T15:41:07Z, boot `372a7f0b` (#164), tmp+ws ok=2 fail=0.**
  Heartbeat + file `eperm-probe-ws-140.txt` đã ghi. Boot #161/#163 KHÔNG có probe
  (F-221-T2-0: #163 chết trước khi T2-221 kịp probe).
- **Sweep #140: cửa sổ [11:55:36Z, 15:41:07Z] (epochs [1796039736, 1796053267]),
  209 file *.log có mtime trong cửa, 0 file có hit, 0 occurrence** → sóng TẮT lần
  thứ 5 liên tiếp (#136, #137, #138, #139, #140). Probe trước #139: 11:55:36Z trên #162.

## §5. Blind #64 — 221 jump witness, 0 THẬT

- B0 = 2026-11-21T11:15:18Z (1795259718, giữ nguyên), B1 = 2026-11-30T15:44:34Z
  (1796053474), cửa sổ **793.756 s**.
- Gen: repo-1 **12.020** file (220: 11.949, +71); hidden_files **27.831** (220: 27.191,
  +640); outside **33.212** (220: 33.206, +6); tmp **1.616** (220: 1.601, +15 — reboot
  #164 xóa /tmp rồi tích lại); fifthscope **27** (không đổi).
  Merged unique second-marks: **20.615** (220: 20.223, +392).
  find stderr 1 dòng standing: `find: '/home/hatch/.stagged-uploads': Permission denied`.
- File-gap (không đổi so với 220): **R 1.344 s OPEN; S 3.235 s OPEN; T 627 s CLOSED;
  U 9.316 s OPEN.**
- Content: **UNION-A: R 1.222 s OPEN (12 marks); S 817 s CLOSED (647); T 38 s CLOSED
  (356); U 9.316 s OPEN (36.498). UNION-B: R 1.211 s OPEN (13); S 591 s CLOSED (648);
  U 8.372 s OPEN (36.577). R variant 1.211 s OPEN (14).**
  Nguồn 221 mới: `replay-watch-221.log` 48 dòng + `ram-sampler-221.log` 56 dòng (trong U).
  SYS372A = 15:11:50Z (#164 head) đã thêm vào UNION-B; SYS #163 head KHÔNG thêm (F-221-T2-0).
- Sessions: exec-log có mtime trong cửa sổ: **377** (220: 377, không đổi);
  jump witness #64–#68 = 0; #69–#86 = 1 mỗi cái — tất cả cùng file
  `agents/93d0058d-.../exec-logs/proc_51e34bd803ac.log` (như đợt 220).
  Exec-log có content timestamp trong R union max gap (11:15:18–11:35:40 21/11): **0**;
  trong U file max gap (15:00:33–17:35:49 24/11): **1 file / 1 timestamp — xem
  F-221-T2-2 (artefact, không phải hoạt động thật)**.
- Witness: exec-logs with mtime in window **376** (220: 377); skipped quote-marker
  logs **9**. **TOTAL #87–#163 = 221** (220: 145, +76).
  Per-btime: #87–#105: 1 mỗi cái; #106–#151: 2 mỗi cái; #152: 6; #153: 9; #154: 8;
  #155: 8; #156: 4; #157: 12; #158: 8; #159: 8; **#160: 20; #161: 8;
  #162 (mới, parent #163, btime 13:11:28Z): 9; #163 (mới, parent #164, btime 15:11:30Z): 10.**
  Nhãn witness lệch parent 1 (witness #162 = parent #163; witness #163 = parent #164).
- Phân rã +76: #106–#149 +1 mỗi cái (44) + #151 +1 — do file mới
  `proc_a6a1bc9e3946.log` (agent `eafb301c`, 58 spans); #152 −2, #153–#161 +1..+3;
  btime mới #162/#163 +19.
- Distinct file trong witness221.log: **57** (220: 50). **MỚI 11, GONE 4** (50 − 4 + 11 = 57 ✓).

### §5.1 Triage tay 11 file MỚI — tất cả 0 THẬT

| File (proc_*.log) | Agent | Spans | Bản chất |
|---|---|---|---|
| `a6a1bc9e3946` | eafb301c | 58 | Log planb-b2-offline của luồng đợt 221 (chạy 15:29:48Z 30/11); timestamp 24/11 18:01–18:02Z là dữ liệu test planb được trích dẫn; bare-time 15:29:48Z bị gắn nhầm sang 24/11 theo day-rule (F-221-T2-2). QUOTE. |
| `05152241e297` | eafb301c | 1 | Waiter poll T4-221 (15:40:09Z); trích GHI CHU BOOT với btime #163 13:11:28Z. QUOTE. |
| `e41b475f3aa2` | 656acea0 | 6 | Dump trạng thái điều phối đợt 221 (42 dòng, 15:05:22Z); trích btime #163, deadline 17:35:51Z, ENOSPC. QUOTE. |
| `7c82946746d5` | 2cfa3907 | 2 | T4-220 waiter-prune92 P1 (12:00:24Z); trích target time + boot #162. QUOTE. |
| `c1dc6b8c333f` | 2cfa3907 | 1 | T4-220 waiter-prune92 P2 (14:28:54Z); trích boot #163. QUOTE. |
| `1f6fde7df099` | 7570afc1 | 1 | T56-221 replay-watch START (15:11:11Z); btime #163 13:11:28Z là boot được theo dõi (chết 19 s sau khi watcher start). QUOTE. |
| `13279cee7f8a` | 8079be8e | 1 | T4-221 ghi chú W1 (15:24:15Z); trích aggregate-220 §14.2(p) + btime #163. QUOTE. |
| `543fb9cfac0b` | 8079be8e | 1 | T4-221 log (15:19:57Z); btime=1796051490 (#164) là tham chiếu. QUOTE. |
| `41dc2612c0c4` | abfbf19c | 1 | T9 log (14:03:00Z); boot=8219530e (#163) là tham chiếu. QUOTE. |
| `e25ec52819d8` | abfbf19c | 1 | T9 sampler summary (14:04:31Z): 144 sample 11:39:08–14:03:19Z gộp 2 boot #162/#163; span là artefact của tổng hợp, không phải hoạt động liên tục qua reboot (sampler chết ở reboot, khởi động lại sau). QUOTE. |
| `4f7b7d872901` | bcb9eb36 | 1 | Gate-check log (15:42:51Z); trích GHI CHU BOOT với btime #163. QUOTE. |

GONE 4 (có trong witness220, không còn trong witness221): `proc_c41126e33b24`,
`proc_ea06cbf5d80b` (agent 16c2720c), `proc_20fa6dab1893` (247a3a3a),
`proc_3d3b1bbd1183` (e98adf36) — exec-log đã bị dọn/xoá giữa hai đợt (không còn
trong cây exec-logs; không ảnh hưởng verdict vì chúng chỉ là quoter).

- **Verdict blind #64: 221 jump witness, 0 THẬT.** Mọi span đều là trích dẫn
  (btime/boot tham chiếu, dữ liệu test cũ, tổng hợp sampler, day-rule artefact) —
  không file nào cho thấy hoạt động thật tại bất kỳ btime nào.
- **Hole-recheck #20: 36 holes, ALL NEW=0** (inside 356, toàn float-trap đã biết;
  known marks = merged blind-220 = 20.223). Output đầy đủ:
  `hidden_files/round221-t2/holerecheck221-all.txt` (13.225.042 B, 93.139 dòng).
- **Evidence-check #221: 41-list present 0 / MISSING 41 / NEW 0 (byte-identical với
  218/219/220); 349-list present 0 / MISSING 349 / NEW 0; #100 survivor
  `proc_34889a901a7e` vẫn MISSING — evidence set #100 ở 0/6.**

## §6. Findings mới

- **F-221-T2-0 — reboot #164 giữa đợt** (15:11:30Z; #163 sống 7.202 s; xem §0).
  T2-221 mất drift/phi #163 và probe EPERM trên #163.
- **F-221-T2-1 — `agent.token_usage` bị wipe** (2.894 → 0 giữa (m) #56 lần 62 và 63).
- **F-221-T2-2 — U-gap in-gap hit là day-rule artefact.** Quét tập trung 401 exec-log:
  R union max gap 0 file; U file max gap 1 file / 1 timestamp
  (`proc_a6a1bc9e3946`, 15:29:48Z gắn sang 24/11) — bare-time "15:29:48Z" thực chất là
  giờ thoát của chính exec đó ngày 30/11, parser gắn sang 24/11 vì full date liền
  trước là 24/11 (họ F-168/169/170). Không phải hoạt động thật ngày 24/11.
- **F-221-T2-3 — nhãn hole-recheck đã sửa** (F-220-T2-1): "PREVIOUS round 218 lists"
  → "PREVIOUS round 220 lists" (known marks 20.223 — đúng đợt trước).
- **F-221-T2-4 — evidence-check đổi thứ tự outputs-trước-inputs-sau** (F-220-T2-5e —
  bản 220 bị chained-replace, đã sửa tay trong adapt221).
- **F-221-T2-5 — #163 sống 7.202 s, không phải 7.962 s** (sửa số học giữa đợt; xem §0).
- Adapt: cả 12 script adapt thành công, không lỗi assertion (drift221, phi221,
  eperm-probe221, eperm-sweep221, m56-221, blind221-gen/merged/content/sessions,
  witness221, hole-recheck221, evidence-check221).

## §7. W1 self-scan (F-220-T2-6: chỉ ghi file khi kiểm gate tươi trong cùng lệnh exec)

Cửa sổ W1 đợt 221 (theo T4-221 windows.md + vite-lock-v2.log):

| Attempt | Mở (marker) | Đóng ngoài (marker) | vite ACQUIRED → RELEASED |
|---|---|---|---|
| W1a (attempt1) | 15:37:05Z | 15:41:06Z | ~15:37:03Z → 15:41:04Z |
| W1b (attempt2) | 15:52:18Z | 15:56:03Z | 15:52:14Z → 15:56:01Z (hold 227 s) |
| W1c (attempt3) | 15:56:33Z | 16:00:19Z | 15:56:30Z → 16:00:14Z (hold 224 s) |

Ghi chú: vite-lock-v2.log KHÔNG chứa chuỗi "t4-round221" (entry chỉ ghi "t4 ACQUIRED") —
T4 nên gắn tag round vào lock log (nợ nhỏ cho T4-222).

Mọi lần ghi của T2-221 đều kiểm gate tươi trong cùng lệnh exec; mtime các output
đối chiếu 3 cửa sổ trên:

| File | mtime | Trong cửa W1? |
|---|---|---|
| eperm-probe-ws-140.txt (+heartbeat, .log) | 15:41:07Z | KHÔNG (sau W1a đóng 15:41:06Z 1 s; gate đã sạch, kiểm lại sau khi chạy vẫn sạch) |
| eperm-sweep221.py (adapt) | 15:42:36Z | KHÔNG |
| m56-221.log | 15:46:13Z | KHÔNG |
| blind221-gen.log (+blind221-*.txt) | 15:45:43Z | KHÔNG |
| blind221-merged.log | 15:46:48Z | KHÔNG |
| blind221-content.log | 15:46:52Z | KHÔNG |
| sessions-221.txt | 15:50:02Z | KHÔNG |
| witness221.log | 15:51:02Z | KHÔNG (trước W1b mở 15:52:18Z 76 s) |
| holerecheck221-all.txt (copy từ /tmp) + m56-221.py addendum | 16:14:55Z | KHÔNG (gate CLEAR kiểm trong cùng lệnh) |
| evidence-check221.log | 16:06:34Z | W1-ACTIVE: KHÔNG (sau W1c đóng 16:00:19Z). **DECODE-MEASURING: CÓ** — marker còn hiện diện lúc 16:07:22Z (đã gỡ trước ~16:11Z). Ghi là log 3 KB vào thư mục round221-t2 của chính T2, không vite, không chạm đường dẫn decode, runtime 3,2 s — khai báo để T10 phán, không tự kết luận vi phạm. |
| LIMITS này | 16:27Z | Ghi lần 1+2 bị GATE-RED chặn (~16:18Z, ~16:21Z — DECODE-MEASURING hiện diện, abort đúng luật, không ghi gì); waiter nền chờ gate sạch 16:26:24Z; ghi lần 3 sau khi kiểm gate CLEAR trong cùng lệnh. |

- Drift/phi/probe chạy 15:41:07–15:41:31Z ngay sau khi gate sạch; gate vẫn sạch sau
  khi chạy xong. Sweep + m56 + blind gen/merged/content/sessions/witness đều chạy
  khi gate sạch (gen kiểm gate trước từng scope; merged/content/sessions/witness
  là read-only).
- **Kết luận W1: 0 vi phạm vite-window trong phần việc của T2-221** (ghi nhận 1 lần
  ghi log trùng DECODE-MEASURING như trên, để T10 phán).

## §8. Cross-checks luồng khác (đọc trên đĩa)

- **T7-221** (LIMITS 25.095 B, 15:31Z): (m) #163 THÔ 43,304 / 43,479 / 43,797
  (eid 12593–12595, run 233) — **khớp T2-221 từng số**; #163 sống 7.202 s (khớp §0).
- **T5-221** (LIMITS 48.638 B, 16:06Z): replay #162 CHẠY THẬT, replay #163 CHẠY THẬT,
  replay #164 quan sát live đầy đủ 5 chân; KHÔNG có repair #162/#163/#164; W1: 0 vi
  phạm. T5 mở đợt trên #163 ~14:57Z, reboot #164 xảy ra 15:11:30Z giữa lượt T5.
- **T01-221** (LIMITS 9.618 B, 15:06Z): boot #163 XÁC NHẬN (survey 12 nguồn độc lập,
  đo 14:57–14:58Z); #162 chết ~13:11:28Z, sống 7.101 s; POSTBOOT #163 CÓ cờ;
  #161 CÓ cờ REPAIR; #159 CHƯA BIẾT. T01 đóng 15:04Z, trước reboot #164 (ghi "không
  có reboot mới" đúng tại thời điểm đóng).
- **T4-221** (windows.md): yên #89 đo HOÀN TOÀN trên #164; W1a/b/c như §7;
  POSTBOOT #164 CÓ cờ (round221-t56/POSTBOOT_PASS, watcher-221, poll0 15:22:11Z).
- **T56-221**: replay-watch start 15:11:11Z trên boot #163 — chết 19 s sau vì reboot #164.
- P1/P2 đã đóng 16:13Z (LIMITS 37.503 B / 42.843 B) — không dùng cho cross-check (m).

## §9. Bàn giao T2-222

1. **FINAL #162 + #163 tính chính thức** (sơ bộ đợt này đều = 1; xem §1). Cần drift/phi
   #164 tươi đợt này: d+φ ≈ **+0,977 (mean) / +0,887 (median)** — dùng cho cả hai
   (drift/phi #163 MISSING; tiền lệ #156 envelope-only nếu cần).
2. **THÔ #164 cho FINAL #164:** requeue 58,190 / dispatched 58,329 / reattached
   58,404 (eid 12623–12625, run `56e6314b-efb8-4817-ab2b-7cba7ff409da`, run 234).
   Drift/phi #164 đợt sau cần đo tươi trên boot lúc đó (nếu còn #164).
3. **(m) #56 attempt 64:** pool đã cạn (0 bảng chưa nhắc trong 73 file); kiểm
   token_usage có trở lại không (đợt này = 0 sau wipe — xem F-221-T2-1).
4. **Blind #65:** B0 giữ 2026-11-21T11:15:18Z; B1 mới lúc chạy. Witness #164 sẽ là
   btime mới (nhãn witness lệch parent 1 — witness #163 = parent #164 đợt này).
   Known marks đợt này: merged blind-221 = 20.615.
5. **EPERM #141:** sóng đã TẮT 5 lần liên tiếp (#136–#140); probe + sweep như lệ.
6. **W1:** giữ nguyên kỷ luật F-220-T2-6 (gate tươi trong cùng lệnh exec); lưu ý
   vite-lock không gắn tag round (xem §7).

## §10. Verdict đề xuất

- **(m) FINAL #161 = 0 (robust STRONG) — CHẤP NHẬN, CONDITIONAL chờ T10-221 xác nhận;
  n đề xuất 77/89 → 77/90.**
- **(m) #56 attempt 63: +0, tổng GIỮ 222 — STILL CONDITIONAL.**
- **Blind #64: 221 jump witness, 0 THẬT.**
- **EPERM #140: sóng TẮT lần thứ 5 liên tiếp.**
- **W1: 0 vi phạm vite-window** (1 lần ghi log trùng DECODE-MEASURING khai báo ở §7).
- **Đợt 221 — T2 ĐÓNG CỜ.** Reboot #164 giữa đợt đã được hấp thụ: mọi số đo sau reboot
  đều ghi rõ boot #164; không số nào dùng dữ liệu #163 đã mất.

---
*T2-221 — file làm việc: `hidden_files/round221-t2/` (drift221, phi221, eperm-probe221,
eperm-sweep221, m56-221, blind221-gen/merged/content/sessions, witness221,
hole-recheck221, evidence-check221). Output đợt 221: blind221-*.txt, blind221-b1.txt,
blind221-gen.log, blind221-merged.log, blind221-content.log, sessions-221.txt,
witness221.log, m56-221.log, evidence-check221.log, holerecheck221-all.txt,
eperm-probe-ws-140.txt.*
