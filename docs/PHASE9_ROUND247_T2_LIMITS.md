# [2026-12-07T04:09:46.410Z] GATE247 clear before write docs/PHASE9_ROUND247_T2_LIMITS.md (waits=0, final re-check clean)
# PHASE9_ROUND247_T2_LIMITS.md — T2-247: (m) / ENOSPC / evidence

## §0. Verdicts (de xuat — parent quyet FINAL)

- **(m) FINAL #203 = 1** (46,051 / 46,100 / 46,140 ms — don vi ms; run 661f01ed
  SUCCEEDED, KHONG co caveat TIMEOUT). **n (m): 102/119 -> 103/120**
  (FINAL 1 -> +1/+1). T7-247 doc lap KHOP so tho.
- **(m) FINAL #205 = 1** (64,553 / 64,753 / 64,855 ms — btime NGUYEN /proc/stat
  1796600721; run d93170b1 SUCCEEDED, KHONG co caveat TIMEOUT;
  **CHAM NHAT TU TRUOC TOI NAY**, vuot ky luc #202 61,650 ms 2,903 ms o leg 1).
  **n (m): 103/120 -> 104/121** (FINAL 1 -> +1/+1). T7-247 doc lap KHOP so tho.
- **ENOSPC #204 = UNDETERMINED** (fail-closed; duoi mu 230 s, journal #204
  da mat; chuoi 106 -> 107, tap 51 -> 52, lien tiep 41 -> 42).
- **ENOSPC #205 = UNDETERMINED** (fail-closed; duoi mu 2.986 s, journal #205
  da mat theo reboot #206; chuoi 107 -> 108, tap 52 -> 53, lien tiep 42 -> 43).
  **#205 CHET 03:31:10Z GIUA DOT** (reboot lan 25) nen moi FINAL-eligible dot nay
  — khac dot 246 (luc do #205 con song).
- **(m) #56 attempt 86: +0** (lan thu 25 lien tiep, cac dot 62-86);
  **TONG GIU 222, STILL CONDITIONAL.**
- **Blind #86: DUNG.** File-gap R/S/T/U KHONG DOI vs dot 246
  (R max 1.344 s OPEN / S max 3.235 s OPEN / T max 627 s CLOSED / U max 43.248 s OPEN);
  UNION-A R12/S647/T356/U53.909 (+903 U); UNION-B R13/S648/U53.998 (+904 U,
  gom SYS1F81 head #206 moi them); R VARIANT 14 marks, khong doi.
  Sessions live 424 exec-logs; witness #64-#170 tat ca 0 (107 nhan chung).
- **EPERM #162: song TAT** (lan thu 26 lien tiep); probe ok=2 fail=0 tren #205.
  **DINH CHINH: sweep #161 cua T2-246 W1 SAI 2.400 s** (hand-typed 1796601571 =
  23:59:31Z, khong phai probe#161 ts 00:39:31Z = 1796603971) — lat cat 40 phut
  [23:59:31Z, 00:39:31Z] CHUA BAO GIO duoc quet; T2-247 quet bu lat cat nay:
  83 file, 0 hit — ket luan song TAT KHONG DOI, nhung lo hong dem da duoc va.
- **Evidence #109 = 0/6** (41-list 0/41 hien, 349-list 0/349 hien;
  NEW missing ke tu 246: 0 ca hai list; #100 survivor proc_34889a901a7e VAN MAT).
- **Hole #42: 0 lo moi that** (H-U26 NEW=74 — cung artifact tmp-q6r3-debroot nhu dot 243/244/245/246).
- Dot 247 co reboot #205->#206 03:31:10Z GIUA DOT (lan thu 25 lien tiep) +
  runtime restart cung luc giet gen run 2 cua T2; cua DECODE P3-247
  (smoke 02:48:26-02:51:50Z + driver 02:51:56-03:28:12Z) lam gen run 1
  ABORT dung quy tac (exit 2, 0 byte) + tre toan bo chuoi blind/m56.
  T2: **0 vi pham gate** (1 lan adapt + probe truoc cua; gen run 1 ABORT,
  0 byte; moi lan ghi sau GO deu gate-checked, waits=0).
  P2-247 tu bao **F-247-P2-1** (1 file trong cua S1 — P3 §13.1 + P4 §14
  quet doc lap KHOP); T5/T7/P3/P4 tu bao 0 vi pham; T2-247 tu bao 0 vi pham.
  P1/T4/T56/T8/T9 CHUA nop LIMITS luc T2 viet file nay (~04:10Z) —
  parent/T10 tong hop vi pham cua ho sau (xem §8).

## §1. (m) FINAL #203 — = 1

Nguon: `scheduler.events` + `scheduler.job_runs` (muse.db, kiem fresh dot nay).
Don vi ms (bai hoc T2-243: khong ghi "s").

- Boot #203: btime **1796586163 = 19:42:43Z 06/12/2026**,
  boot_id `8b01a539-2ef7-4e8d-8af6-ca49654dc780` (theo (g)-245).
- Cua so [btime, btime+600s) = [1796586163, 1796586763) = [19:42:43Z, 19:52:43Z).
  Dung 3 event trong cua so (kiem 2 lan: truy van dot nay + tinh lai bang
  python tu timestamp — giong het so tho parent kiem dot 245,
  eids 13796/97/98):
  - eid 13796 `requeued_after_restart` @ 1796586209.05081Z,
    run `661f01ed-5bde-4e58-bccc-b12f7fb8e1cc`, detail "daemon startup recovery"
  - eid 13797 `dispatched` @ 1796586209.099796Z, detail "scheduled"
  - eid 13798 `reattached_after_restart` @ 1796586209.140117Z,
    detail "execute turn already complete (model-output evidence)"
- Legs (event − btime, ms): **46,051 / 46,100 / 46,140 ms**
  (46,050.810 / 46,099.796 / 46,140.117 — lam tron ms).
- Run 661f01ed luc kiem (dot nay): status **succeeded**, sched 1796578551,
  started 1796586209 (rewritten), finished 1796588426 = 20:20:26Z, attempt 1,
  timed_out false. Run DA FINISHED -> FINAL-eligible.
  KHONG co caveat TIMEOUT nao ca.
- **Phan FINAL = 1. n (m): 102/119 -> 103/120** (FINAL 1 -> +1/+1 theo quy tac dung).
- Kiem cheo: T7-247 §1 ghi "(m) thô: #203 46,051 / 46,100 / 46,140 ms" — KHOP tung so;
  parent kiem dot 245 (eids 13796/97/98) cung KHOP tung so.

## §2. (m) FINAL #205 — = 1 (CHAM NHAT TU TRUOC TOI NAY)

Nguon: `scheduler.events` + `scheduler.job_runs` (muse.db, kiem fresh dot nay).
Don vi ms. **Btime NGUYEN /proc/stat 1796600721 (le dung — xem (m)-246)**:
T7 dot 246 dung btime phan so 1796600721,262 tu uptime cho 64,291/64,491/64,593 ms,
chenh 262 ms — SAI; parent (m)-246 da chot so dung btime nguyen.

- Boot #205: btime **1796600721 = 23:45:21Z 06/12/2026**,
  boot_id `27c587da-14c8-4d8a-8c44-e6455b2fd292` (T01-247 survey 12/12 KHOP).
- Cua so [btime, btime+600s) = [1796600721, 1796601321) = [23:45:21Z, 23:55:21Z).
  Dung 3 event trong cua so (kiem 2 lan: truy van dot nay + tinh lai bang
  python tu timestamp — giong het so tho (m)-246):
  - eid 13822 `requeued_after_restart` @ 1796600785.552804Z,
    run `d93170b1-17f8-4b60-93d7-f07140f7da9d`, detail "daemon startup recovery"
  - eid 13823 `dispatched` @ 1796600785.753193Z, detail "scheduled"
  - eid 13824 `reattached_after_restart` @ 1796600785.854604Z,
    detail "execute turn already complete (model-output evidence)"
- Legs (event − btime, ms): **64,553 / 64,753 / 64,855 ms**
  (64,552.804 / 64,753.193 / 64,854.604 — lam tron ms).
  **CHAM NHAT TU TRUOC TOI NAY** — vuot ky luc cu #202 (61,650 ms) 2,903 ms
  o leg 1, 1,992 ms o leg 2, 2,016 ms o leg 3. Ca 3 leg deu vuot ky luc cu.
- Run d93170b1 luc kiem (dot nay): status **succeeded**, sched 1796600151,
  started 1796600785 (rewritten), finished 1796609404 = 02:10:04Z, attempt 1,
  timed_out false. Run DA FINISHED -> FINAL-eligible.
  KHONG co caveat TIMEOUT nao ca. (CA #78 = run nay KHONG TINH — parent-246 —
  khong anh huong (m) FINAL.)
- **Phan FINAL = 1. n (m): 103/120 -> 104/121** (FINAL 1 -> +1/+1 theo quy tac dung).
- Kiem cheo: T7-247 §1 ghi "(m) thô: #205 64,553 / 64,753 / 64,855 ms
  (btime nguyên /proc/stat — CHẬM NHẤT TỪ TRƯỚC TỚI NAY; run d93170b1
  ĐÃ FINISHED → FINAL-eligible, T2-247 chốt FINAL)" — KHOP tung so.

## §3. ENOSPC #204 FINAL — = UNDETERMINED (fail-closed)

- Quan sat (tu T9-246 §6, dong bang `driver-FROZEN.out`, md5 `9b54fabd` —
  T2-247 kiem lai truc tiep file nay: md5 KHOP, 3 dong enospc KHOP):
  - **5 @ 23:41:31Z** (open-246, #204; enospc-inotify 5, enospc-failed 5).
- Boot #204 chet 23:45:21Z (boot moi btime 1796600721) -> **duoi mu
  23:41:31Z -> 23:45:21Z = 230 s (~3m50s)** khong co quan sat nao gan luc chet.
- Journal cua #204 da mat (journal volatile, chi giu boot hien tai;
  `journalctl --list-boots` luc T2-247 kiem chi con boot hien tai #206).
  Tong so ENOSPC that cua #204 KHONG THE biet duoc -> fail-closed.
- **Phan FINAL = UNDETERMINED. Chuoi 106 -> 107, tap 51 -> 52,
  lien tiep 41 -> 42** (moi UNDETERMINED +1/+1/+1, cung mau nhu #199/#200/#201
  dot 245 va #202 dot 246).
- LUU Y: T9-247 CHUA nop LIMITS luc T2 viet file nay (~04:10Z) — neu T9-247
  dua ra quan sat moi ve #204 (kha nang thap: driver-247 chi ghi open-247
  tren #205/#206), parent quyet lai o §14.2-247.

## §4. ENOSPC #205 FINAL — = UNDETERMINED (fail-closed)

- Quan sat (tu T9-246 §6 dong bang + T9-247 `driver.out` truc tiep dot nay):
  - **5 @ 23:53:43Z** (open-246, #205 relaunch sau reboot).
  - **44 @ 01:05:10Z / 01:05:30Z / 01:05:50Z** (#205; ca 3 lan nhat quan).
  - **82 @ 02:41:06Z** (open-246, T9-247 driver) **va 82 @ 02:41:24Z**
    (open-247, T9-247 driver; enospc-inotify 82, enospc-failed 82).
  - Headroom inotify 0 o ca 3 moc (cap 30.000, ceiling 63.737 — trang thai dung).
- Boot #205 chet 03:31:10Z (boot moi btime 1796614270, #206; ram-sampler-247
  mau cuoi tren #205 03:31:10Z, load1 11,41 — spike reboot) ->
  **duoi mu 02:41:24Z -> 03:31:10Z = 2.986 s (~49m46s)** khong co quan sat
  nao gan luc chet. T9-247 khong co mid-247 nao cho #205 trong driver.out
  (chi 3 dong enospc: 2 dong #205 + 1 dong #206).
- Journal cua #205 da mat theo reboot #206 (journal volatile, chi giu boot
  hien tai #206). Tong so ENOSPC that cua #205 KHONG THE biet duoc
  -> fail-closed.
- **Phan FINAL = UNDETERMINED. Chuoi 107 -> 108, tap 52 -> 53,
  lien tiep 42 -> 43** (moi UNDETERMINED +1/+1/+1).
- LUU Y: T9-247 CHUA nop LIMITS luc T2 viet file nay (~04:10Z) — neu T9-247
  dua ra quan sat moi ve #205 (dang ky: mid-247/close-247), parent quyet lai
  o §14.2-247. **#205 la boot dau tien chet GIUA DOT ma T2 phan ENOSPC FINAL
  ngay trong dot do** (cac dot truoc boot chet truoc khi dot mo).

## §5. (m) #56 attempt 86 — +0; TONG GIU 222, STILL CONDITIONAL

Kieu cot KIEM LAI tu table docs truoc khi chay (KHOP ADDENDUM 82 toan bo):
thread_actions/message_threads = activity_monitor_* (`created_at` text);
user_state = spaces.user_state (4x bigint ms + last_accessed_at/pinned_at
timestamptz); embedding_models.created_at / client_rendering.declared_at /
agent.message_mailbox.accepted_at timestamptz;
null_state_seed.seeded_at_ms / chat_preferences.active_root_cleared_at_ms bigint ms;
agent_message_token_usage.created_at bigint epoch s; resume_projection.created_at
bigint, updated_at timestamptz. message_mailbox la `agent.message_mailbox`
(khong phai `runtime.message_mailbox`).
W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217].

DB totals (dem TRUOC W-counts, F-202-T2-2; so trong ngoac la thay doi vs lan 85 /
LIMITS-246 §3):

| bang | lan 85 | lan 86 | thay doi |
|---|---|---|---|
| thread_actions | 11.321 | **11.351** | +30 |
| message_threads | 998 | **1.005** | +7 |
| user_state | 4 | **4** | = |
| embedding_models | 1 | **1** | = |
| client_rendering | 1 | **1** | = |
| null_state_seed | 1 | **1** | = |
| chat_preferences | 1 | **1** | = |
| message_mailbox | 4.254 | **4.361** | +107 |
| token_usage | 0 | **0** | = |
| agent_message_token_usage | 2.492 | **2.519** | +27 |
| resume_projection | 77.820 | **78.436** | +616 |

- resume_projection count(*) chay duoc, khong timeout lan nay (khac dot 245/246
  timeout transient 1 lan) — tong query + 18 W-counts chay 1 lan OK, khong
  timeout nao.
- **18 W-counts ALL = 0** (15 UNION ALL + 3 resume_projection chay le:
  created-as-s = 0, created-as-ms = 0, updated_at = 0).
- Kiem token_usage lan 20: **0 rows, min/max created_at NULL/NULL** — wipe #2
  van ton tai, KHONG co bang chung wipe #3.
- Schema: **194 tables** (dem `tables/` trong schema.md). Never-mentioned pool
  can hoan toan tu dot 236 — khong dem lai theo ghi chu dung.
- File-based (m56-247.py run 1 DONE 03:41:35Z, log m56-247.log 51.433 B stdout
  + 117 B gate header; gate-write OK ngay lan dau; cua DECODE + reboot deu
  nam TRUOC khi chay file-based):
  - (vii) **330 file** mtime trong D = [19:04:44Z, 20:22:43Z] 20/11/2026
    (find stderr 0 dong; DANH SACH byte-identical voi dot 245/246 — diff 0 dong,
    md5 `fea5bb23948fa9a2309d40ee72c4c8f1`).
  - (viii) **0 exec-log** trong D.
  - (vii-b) R lower-anchor trong; (vii-c) max-marker neighbourhood trong.
  - max mtime trong D **2026-11-20T20:15:33.130Z** (khop lan 82/83/84/85).
- **KET LUAN: attempt 86 +0 (lan thu 25 lien tiep, cac dot 62-86).
  TONG GIU 222, STILL CONDITIONAL.**

## §6. Blind #86 — DUNG

- B0 = 2026-11-21T11:15:18Z (1795259718). **B1-247 = 2026-12-07T03:33:17Z
  (1796614397)**, window 1.354.679 s.
- Gen run 3 (bat dau 03:33:17Z, xong 03:36:52Z — gen run 1 ABORT dung quy tac
  do cua DECODE, xem §10; gen run 2 bi giet boi runtime restart/reboot #206):

| scope | dot 246 | dot 247 | thay doi |
|---|---|---|---|
| repo-1 | 15.228 | **15.278** | +50 |
| hidden_files | 46.208 | **47.046** | +838 |
| outside | 56.931 | **59.672** | +2.741 |
| tmp | 719 | **22** | -697 (reboot #206 xoa /tmp) |
| fifth (memory/dreams/side-chats, merged tinh inline) | 33 | **34** | +1 |
| merged unique second-marks | 31.725 | **32.267** | +542 |

- File-gaps (merged) — KHONG DOI vs dot 246:
  R max **1.344 s OPEN**; S max **3.235 s OPEN**; T max **627 s CLOSED**;
  U max **43.248 s OPEN**.
- UNION-A: **R12 / S647 / T356 / U53.909** (+903 U vs 53.006).
  UNION-B: **R13 / S648 / U53.998** (+904 U vs 53.094 — +903 + SYS1F81
  head #206 moi them).
  R VARIANT 14 marks, max gap 1.211 s OPEN (khong doi).
- Sessions live-247: **424 exec-logs** (246 live: 403; +21;
  skipped own-session marker logs: 15 — dir T2-247 da xac nhan
  `d9f2b523-e035-4fab-9280-ea9da9f69aaa` sau runtime restart).
  Witness **#64-#170 tat ca 0** (107 nhan chung: #64-#86 qua sessions.py,
  #87-#170 qua witness247.py — B-list dung o B170, boot #171, 05:24:01Z 01/12;
  boots #172-#206 ngoai pham vi, cung gioi han dung nhu LIMITS-246 §4).
  R 0 / S 0 / T 0 / U 424.
- Re-walk B1-246: **344** vs live-246 403 (-59 = runtime prune ke tu B1-246;
  +80 exec-log moi giua B1-246 va B1-247 = live-247 424).
- Content per-round (trong U; POLL_ANY_RE + T1<=e<=U1 cho replay-watch;
  `"boot=" in ln` + T1<=e<=U1 cho sampler):
  - replay-watch-244 = **168** (FINAL — khop so dem truc tiep cua T2-245/246);
    replay-watch-245 = **124** (FINAL — khop T2-246);
    replay-watch-246 = **204** (FINAL — luc T2-246 kiem live moi 5;
    watcher T56-246 da xong);
    replay-watch-247 = **18** (live — watcher T56-247 moi spawn 02:43:40Z).
  - ram-sampler-244 = **244** (FINAL — khop T2-245/246);
    ram-sampler-245 = **114** (FINAL — khop T2-246);
    ram-sampler-246 = **175** (FINAL — luc T2-246 kiem live moi 59);
    ram-sampler-247 = **52** (live).
- SYS heads moi them vao union_b (do truc tiep dot nay): SYS1F81 = 03:31:28Z
  (journal first entry +18s, /proc/1 mtime +18,237s, wtmp begins +18s;
  boot #206 — T2-247 do truc tiep 03:37Z; btime 1796614270 = 03:31:10Z,
  boot_id 1f81f691-e3f3-48cb-97a1-e729009265dd).
- **KET LUAN: Blind #86 DUNG** (khong co gap moi, khong co file mat khoi
  hop nhat; cac gap OPEN/CLOSED giu nguyen tu dot 244).

## §7. EPERM #162 — song TAT (lan thu 26 lien tiep)

- Probe #162: **ok=2 fail=0** luc **02:45:12Z** tren boot **#205
  (27c587da-14c8-4d8a-8c44-e6455b2fd292)**; tmp+ws deu ghi+doc lai OK.
  Log `eperm-probe-v2.log` (append) + heartbeat n=162 — moi lan ghi deu
  gate-checked (waits=0). Probe chay TRUOC cua DECODE dau tien (02:48:26Z).
- Sweep #162: cua so [probe#161 00:39:31Z, probe#162 02:45:12Z] =
  [1796603971, 1796611512]; **183 file *.log** co mtime trong cua so;
  **2 file / 11 lan xuat hien** marker — TAT CA deu la trich dan/su co lanh:
  - `agents/f6b74c4c.../proc_4407e905eb01.log`: 5x "CẢNH BÁO raw frame ..."
    (canh bao frame video cua P1-246, khong lien quan EPERM).
  - `round246-t2/eperm-sweep246.log`: 1x "CẢNH BÁO" + 3x
    "Operation not permitted" + 2x "sóng EPERM đã tắt" — trich dan ket qua
    sweep #161 cua chinh T2-246 (log tu tham chieu).
  - **0 su kien song EPERM that.**
- **DINH CHINH SWEEP #161 (T2-246): W1 SAI 2.400 s.** T2-246 dien tay
  W1 = 1796601571 va ghi chu "probe#161 ts 00:39:31Z" — nhung
  1796601571 = **23:59:31Z 06/12** (`date -d @1796601571`), khong phai
  00:39:31Z (= 1796603971, `date -d "2026-12-07 00:39:31 UTC" +%s`).
  Cua so sweep #161 thuc te la [17:53:48Z, 23:59:31Z] — **thieu 40 phut
  [23:59:31Z, 00:39:31Z] chua bao gio duoc quet.** T2-247 quet bu lat cat
  nay (`eperm-sweep247-gap.py`, cung 4 marker): **83 file *.log, 0 hit,
  0 lan xuat hien** — ket luan song TAT cua dot 246 KHONG DOI, nhung lo
  hong dem da duoc va lai. **Bai hoc dung: KHONG BAO GIO dien tay epoch —
  tinh tu chuoi timestamp bang python/`date +%s` (W0/W1 cua sweep #162
  deu tinh bang `date +%s`, da kiem chung).**
- **KET LUAN: song EPERM VAN TAT — lan thu 26 lien tiep.**

## §8. Evidence #109 — 0/6

- 41-list: unique exec-log paths trong 189 blind lists = 41; hien 247: **0**;
  MISSING 41; NEW missing ke tu 227: 0; NEW missing ke tu 246: **0**.
- 349-list: exec-log paths trong 189 blind lists = 349; hien 247: **0**;
  MISSING 349; NEW missing ke tu 227: 0; NEW missing ke tu 246: **0**.
- #100 survivor **proc_34889a901a7e VAN MAT** (mat file cuoi cung giua dot 193
  va 194); proc_e606d7b4f921 + proc_e0c4ed13d7cd van mat.
- **KET LUAN: Evidence #109 = 0/6** (giong het dot 245/246).

## §9. Hole #42 — 0 lo moi that

- Whole-tree find: **146.770 file** mtime trong union range (find stderr 1 dong:
  `find: '/home/hatch/.stagged-uploads': Permission denied` — nhu moi dot).
  Base: W=round222-t2 (dung); known merged marks 21.111 s + base #88? 557 s.
- Tat ca cua so H-R1/H-S1..S4/H-T1..T2/H-U1..U26: NEW=0, NGOAI TRU H-U26.
- H-U26 (2026-11-27T18:26:49Z..20:36:01Z): inside=74 float-trap=0 **NEW=74** —
  TAT CA la artifact `workspace/tmp-q6r3-debroot/...` @18:55:00.000Z (giong het
  dot 243/244/245/246). T2-247 kiem lai truc tiep tren file staged: dung 74 file
  trong cua so, **0 file ngoai debroot**.
- File staged: `/tmp/holerecheck247-all.txt` -> copy vao round247-t2 sau gate
  check moi (F-217-T2-5), md5 `c659ebba51192635b9022cc9c3afb0e2` khop ca hai ban.
- Tieu de da sua theo brief: "#41" -> "**#42**" (recheck #38 that, chay theo slot
  #42). Docstring counters "SIXTY-EIGHTH time"/"FORTY-NINTH check" van cu
  (nhu dot 246) — LIMITS dung so chay #42 theo quy uoc, khong tu sua.
- **KET LUAN: Hole #42 = 0 lo moi that.**

## §10. Ky luat DECODE / W1 — ho so cua T2-247

- Cua DECODE dot 247 (P3-247 chu cua; P3 §13.1 + P4 §14 + T5 §6 dong thuan
  tung bien):
  - Smoke P3-247: marker DAT **02:48:26Z** -> GO **02:51:50Z** (~3m24s).
  - Driver P3-247 (run-all): marker DAT **02:51:56Z** -> GO **03:28:12Z**
    (~36m16s). Tong 2 cua ~39m40s + khe G1 6 s (02:51:50–02:51:56Z, 0 file).
  - T5-247 ghi marker go ~03:28:37Z (watcher resume) — chenh 25 s so voi
    GO 03:28:12Z cua driver log do dong ho luong lech; P3/P4 dung bien
    03:28:12Z lam chuan quet.
- **0 cua W1** quan sat duoc (T5-247 + T7-247 dong thuan).
- Ho so gate cua T2:
  - Adapt 246->247: chay 02:44Z **TRUOC cua smoke** (gate clear, waits=0).
  - Probe #162: 02:45:12Z, **TRUOC cua smoke** (4 lan ghi, waits=0).
  - Truy van DB (m) #203/#205 + (m) #56: ~02:42Z, **TRUOC cua smoke**,
    khong ghi file.
  - Gen run 1 (bat dau 02:45:20Z): repo-1 + hidden_files ghi xong TRUOC cua;
    find scope "outside" bat dau ~02:46:24Z (TRUOC cua) va **chay lan vao
    cua smoke** (02:48:26–02:51:50Z) — find chi DOC, khong ghi; lan ghi
    tiep theo (blind247-outside.txt) bi gate CHAN va run **ABORT dung quy tac
    (exit 2, 0 byte)** sau 15 waits — KHONG co byte nao duoc ghi trong cua.
    Ghi nhan trung thuc theo bai hoc dot 246 (khong chay find nang trong cua
    — find nay da bat dau truoc khi cua mo, khong the biet truoc).
  - Gen run 2 (bat dau 03:28:55Z, sau GO): repo-1 + hidden_files ghi xong;
    **bi giet boi runtime restart / reboot #206 03:31:10Z** giua scope
    outside — khong phai gate abort; khong co log hoan chinh.
  - Gen run 3 (bat dau 03:33:17Z, tren #206): chay tron, tat ca ghi
    gate-checked waits=0 (B1 03:33:17Z).
  - Moi lan ghi sau do deu gate-checked (gate header trong moi log):
    merged/content/sessions/witness/rewalk/m56/evidence/sweep/gap/hole
    (waits=0), LIMITS nay (xem dong 1).
  - T2 **khong chay find nang** trong cua DECODE sau khi biet cua mo
    (chi poll marker moi 60s bang waiter nen).
- Vi pham DECODE dot 247 (bang chung cho parent tong hop o §14.2-247):
  - **F-247-P2-1 — P2 TU BAO (P2 §0/§6; P3 §13.1 + P4 §14 quet doc lap
    KHOP tung file/moc):** 1 lan chay pan-q1 attempt 1 (02:48:14–02:49:14Z,
    marker len 02:48:26.670Z, 12,6 s sau khi chay bat dau) ghi
    `round247-p2/pan247q1-results-crosscheck.json` mtime 02:49:14.814Z
    trong cua S1; lan chay ha xuong cross-check, q1 phan xet la attempt 2
    sach 03:28:28–03:29:15Z. Lo hong thiet ke (watcher chi ghi log, khong
    kill run) VAN TON TAI tu F-245-P2-2/F-246-P2-1.
  - **T5-247 tu bao 0 vi pham** (gate chan dung 1 lan viet 02:48:37Z).
  - **T7-247 tu bao 0 vi pham** (cho ~40 phut den khi marker go moi ghi).
  - **P3-247 tu bao 0 vi pham** (tu than); **P4-247 tu bao 0 vi pham**
    (tu than; run3 attempt 1 ABORTED dung luc 02:48:26Z khi marker len).
  - **T2-247: 0 vi pham** (1 abort tuan thu, 0 byte; 1 run bi giet boi
    reboot, khong phai gate).
  - **T01-247: khong bao vi pham** (survey thread).
  - Tong vi pham DECODE biet duoc luc nay: **1 (F-247-P2-1)**;
    **P1/T4/T56/T8/T9 CHUA nop LIMITS luc T2 viet file nay** — so vi pham
    cua ho (neu co) parent tong hop tu LIMITS cua ho; T2-247 khong doi ho
    vi han co 04:35Z (dinh chinh (n)-246: T2-246 bo sot F-246-P2-1 o ban
    dau — dot nay T2 da doc §0 + §6 + §13.1 cua P2/P3/P4 truoc khi nop).

## §11. Boot / reboot / OUTAGE / Marker

- Chuoi boot (btime da xac minh):

| boot | btime | boot_id (8 ky tu dau) | song | chet |
|---|---|---|---|---|
| #203 | 1796586163 = 19:42:43Z | 8b01a539 | 13.552 s | 23:28:35Z |
| #204 | 1796599715 = 23:28:35Z | a7d0401f | 1.006 s (ngan thu 2 sau #198) | 23:45:21Z |
| #205 | 1796600721 = 23:45:21Z | 27c587da | **13.549 s** | 03:31:10Z |
| #206 | 1796614270 = 03:31:10Z | 1f81f691 | dang song (37m+ luc 04:08Z) | — |

- Reboot khong len ke hoach: #204->#205 lan 24 (23:45:21Z, GIUA DOT 246);
  **#205->#206 lan 25 (03:31:10Z, GIUA DOT 247, 55m19s sau khi mo)** —
  giet runtime/reboot VM, gen run 2 cua T2 + volkey run 1 attempt 1 cua P2
  + harness run3 attempt 2 cua P4 giua chung; khong mat du lieu phan xet.
- So boot #206: **XAC NHAN** — btime 1796614270 + boot_id 1f81f691 truc tiep
  tu /proc/stat + /proc/sys/kernel/random/boot_id luc 03:32Z; T01-247 xac
  nhan #205 la boot truoc (12/12); P2-247 + P4-247 doc lap KHOP btime/
  boot_id #206. Dau "?" khong con.
- **OUTAGE: KHONG CO MOI trong cua so dot 246 DAY DU** (T7-247 §1, kiem bang
  SQL lag(): gap max 1.799,196 s < nguong 1.900 s; KHOP l2f); tong outage
  **GIU 21**. HB 6/6 dung gio, FP 3/3 dung gio, DR 0/3 slot — cua so
  KHONG LANH; chuoi slot-lanh 0 -> 0. Luy ke HB 951 -> 957, DR 482 -> 482.
  **DR VAN TAT.**
- **Marker: de xuat 135 -> 136 (chi +#205)** — T01-247 §5 (parent quyet
  o §14.2-247). #202/#203 VAN KHONG survey duoc 12/12 (journal/wtmp/dpkg.log/
  history.log da mat theo reboot) — KHONG cong marker. #206 chua survey
  (T01-248).
- **CA #78 = run d93170b1 KHONG TINH (parent-246, T7-247 ghi nhan formal);**
  **CA #79 = run fa6949e4 (run mo dot 247) CHUA PHAN** — dang chay; bi requeue
  sau reboot #206 (eids 13858/59/60 — xem §12); T7-248 phan khi run ket thuc.
  F-218 truong hop 32 (d93170b1); (c2) truong hop 9 (cf 7 s).
- **STALE / prune / DR:** T56-247 chua nop — parent/T10 lay tu LIMITS T56-247.

## §12. (m) #206 tho — chuyen T2-248

- (m) #206 THO **53,663 / 53,737 / 53,775 ms** (T2-247 kiem fresh tu muse.db,
  eids 13858/59/60 @ 03:32:03.663245/.736568/.774704Z, run fa6949e4; btime
  nguyen /proc/stat 1796614270 = 03:31:10Z; tinh lai bang python tu timestamp
  — KHOP). Run fa6949e4 luc kiem: status **running** (requeued sau reboot
  #206), finished NULL -> **CHUA FINAL-eligible**; T2-248 phan FINAL khi run
  ket thuc. So tho KHONG vuot ky luc #205 (64,553 ms).
- (m) run hien tai fa6949e4 (CA #79, CHUA PHAN — T7-247): T7-248 phan khi run
  ket thuc.

## §13. Cay + san pham dot 247 (tom tat de T10 dung §14.2)

- **Dot 247 la dot thu 55 thuc chay theo huong moi; dot 238 + 239 MAT LUOT
  (0 file).** Cho push 204-246 = 532/2.577/2.457/2.415 (theo (q)-246); so dot
  247 T10 cong sau khi du co.
- **Tinh toan (q)**: parent-246 = 27 -> T10-247 = 28 -> parent-247 = 29
  (neu parent kiem dem doc lap dot nay nhu moi dot).
- P1-247: CHUA NOP luc T2 viet file nay — T10 lay tu LIMITS P1-247
  (stabilize phase 3: smoothing window theo thoi gian — no P1-247).
- P2-247: TONE **0/56 DAT** duoi nguong moi 0,055 dB (max 0,047270 dB;
  chuoi 0/56 **1 -> 2 HOI PHUC DOT THU 2 LIEN TIEP**); VID 0/28 DAT
  (max 0,079108 dB); volkey A 1/2 (run 2 0,306 dB vuot 0,006 dB —
  **F-247-P2-2 de xuat**); volkey B DAT; F-243-P2-1 VAN DONG; dong ho
  **THEO DOI** (1/2 pass yen 4/4); de xuat **GIU nguong warmup >= 300**
  (khong ha >= 290); thi nghiem (A) co che DAT nhung dong ho THEO DOI
  -> (A) KHONG dat ca hai tieu chi — **(A) GIU lam le dung**.
- P3-247: guard (A) — T10 lay tu LIMITS P3-247 (J live/J15/N11b/PFR/re-decode);
  P3 mo 2 cua DECODE (smoke + driver) + quet doc lap S1/D1/G1.
- P4-247: harness N2a lan 49: **55/56 x3** (chi N2a rot); N2a GIU CHUA;
  doi chieu P3 doc lap (xem P4 §14); F-240-P4-1 fail-stop — T10 lay tu
  LIMITS P4-247.
- T5-247 (de xuat — parent quyet): Replay **#205 = FULL 172/172 EXACT**
  (chuoi FULL #202 KHONG CHAY 0 -> #205 FULL 1); pin-cuoi **#205 =
  KHONG GHIM** (bien RONG); **E-247: KHONG co lan ghim moi, VAN MO**;
  Fold GIU #17 (kiem lan 33); libevent NO candidate lan 34.
- T7-247: CA #78 ghi nhan formal; CA #79 CHUA PHAN; OUTAGE KHONG MOI;
  F-218 truong hop 32; (c2) truong hop 9; F-219 luat "<" THANG (20–4 -> 20–5).
- T01-247: boot #205 survey 12/12 KHOP; marker de xuat 135 -> 136 (chi +#205);
  #202/#203 van khong du du kien; reboot chuoi GIU lan 24 (luc T01 nop).
- **T4/T56/T8/T9-247 CHUA NOP luc T2 viet file nay** — cac so cua ho (yen #112,
  POSTBOOT #205/#206 + watcher + STALE, harness/O8 tren #206 + ket 86n2,
  pin #203/#205 + ENOSPC close-247) cho T10 tong hop sau; T2-247 khong doi
  ho vi han co 04:35Z.
- **File oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json`
  VAN CHUA QUYET so phan** (6.370.678 B, mtime 12/11 — T2-247 kiem lai truc
  tiep dot nay, khong doi; T2 chi ghi nhan, khong tu quyet).

## §14. File nop (luong T2-247)

- `docs/PHASE9_ROUND247_T2_LIMITS.md` (file nay) + `.done` (0 B).
- Paths-loop: `phase9-round247-t2.txt` (NUL-delimited, trailing NUL):
  `docs/PHASE9_ROUND247_T2_LIMITS.md`,
  `docs/PHASE9_ROUND247_T2_LIMITS.md.done`.
- File lam viec (o `hidden_files/round247-t2/`, KHONG stage qua paths-loop —
  cung quy uoc nhu dot 246, chi docs moi di qua paths-loop):
  adapt247.py, gate247.py, gate-write-247.py, blind247-gen.py/.log,
  blind247-{repo-1,hidden_files,outside,tmp,fifthscope}.txt, blind247-b1.txt,
  blind247-merged.py/.log, blind247-content.py/.log, blind247-sessions.py/.log,
  sessions-247.txt, witness247.py/.log, sessions-rewalk246.py/.log,
  sessions-rewalk246.txt, m56-247.py/.log, evidence-check247.py/.log,
  evidence-check247-{41missing,349,missing,newmissing}.txt,
  eperm-probe247.py, eperm-sweep247.py/.log, eperm-sweep247-gap.py/.log,
  hole-recheck247.py/.log, holerecheck247-all.txt (md5 `c659ebba51192635b9022cc9c3afb0e2`),
  write-limits247.py (khong co file DRAFT — LIMITS viet truc tiep qua stdin vao write-limits247.py).
- File chia se bi sua boi T2-247 (append, khong stage rieng):
  `hidden_files/eperm-probe-v2.log` (+2 dong: boot-unchanged + probe#162),
  `hidden_files/eperm-probe-v2.heartbeat` (n=162),
  `hidden_files/eperm-probe-ws-161.txt` (ghi de).
