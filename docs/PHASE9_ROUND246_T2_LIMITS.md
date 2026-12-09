# [2026-12-07T01:11:58.233Z] GATE246 clear before write docs/PHASE9_ROUND246_T2_LIMITS.md (waits=0, final re-check clean)
# PHASE9_ROUND246_T2_LIMITS.md — T2-246: (m) / ENOSPC / evidence

## §0. Verdicts (de xuat — parent quyet FINAL)

- **(m) FINAL #202 = 1** (61,650 / 62,761 / 62,839 ms — don vi ms; run 661f01ed
  SUCCEEDED, KHONG co caveat TIMEOUT; CHAM NHAT TU TRUOC TOI NAY, vuot ky luc
  #197 53,406 ms). **n (m): 101/118 -> 102/119** (FINAL 1 -> +1/+1).
  T7-246 doc lap KHOP so tho + FINAL-eligible.
- **ENOSPC #202 = UNDETERMINED** (fail-closed; duoi mu 15.774 s, journal #202
  da mat; chuoi 105 -> 106, tap 50 -> 51, lien tiep 40 -> 41).
- **(m) #56 attempt 85: +0** (lan thu 24 lien tiep, cac dot 62-85);
  **TONG GIU 222, STILL CONDITIONAL.**
- **Blind #85: DUNG.** File-gap R/S/T/U KHONG DOI vs dot 245
  (R max 1.344 s OPEN / S max 3.235 s OPEN / T max 627 s CLOSED / U max 43.248 s OPEN);
  UNION-A R12/S647/T356/U53.006 (+1.163 U); UNION-B R13/S648/U53.094 (+1.165 U).
  Sessions live 403 exec-logs; witness #64-#170 tat ca 0 (107 nhan chung).
- **EPERM #161: song TAT** (lan thu 25 lien tiep); probe ok=2 fail=0 tren #205.
- **Evidence #108 = 0/6** (41-list 0/41 hien, 349-list 0/349 hien;
  NEW missing ke tu 245: 0 ca hai list; #100 survivor proc_34889a901a7e VAN MAT).
- **Hole #41: 0 lo moi that** (H-U26 NEW=74 — cung artifact tmp-q6r3-debroot nhu dot 243/244/245).
- Dot 246 co reboot #204->#205 23:45:21Z GIUA DOT (lan thu 24 lien tiep, 9m30s sau
  khi mo) + cua DECODE P3-246 (smoke 23:49:43-23:59:08Z + driver 23:59:21-00:38:42Z)
  lam tre adapt + gen cua T2; tat ca da chay lai xong sau khi cua mo.
  T2: **0 vi pham gate** (1 lan adapt ABORT dung quy tac, 0 byte).
  T5-246 tu bao 1 vi pham DECODE (2 file snapshot #205 luc 23:50:29Z trong cua
  smoke — parent gan so); T56-246 tu bao 0 vi pham.

## §1. (m) FINAL #202 — = 1 (CHAM NHAT TU TRUOC TOI NAY)

Nguon: `scheduler.events` + `scheduler.job_runs` (muse.db, kiem fresh dot nay).
Don vi ms (bai hoc T2-243: khong ghi "s").

- Boot #202: btime **1796580073 = 18:01:13Z 06/12/2026**,
  boot_id `f6fe816f-46ce-4866-aac0-bc56da76f2fa` (T8-245 xac minh truc tiep, (g)-245).
- Cua so [btime, btime+600s) = [1796580073, 1796580673) = [18:01:13Z, 18:11:13Z).
  Dung 3 event trong cua so (kiem 2 lan, giong het so tho dot 245):
  - eid 13778 `requeued_after_restart` @ 1796580134.650307Z,
    run `661f01ed-5bde-4e58-bccc-b12f7fb8e1cc`, detail "daemon startup recovery"
  - eid 13779 `dispatched` @ 1796580135.761296Z, detail "scheduled"
  - eid 13780 `reattached_after_restart` @ 1796580135.839199Z,
    detail "execute turn already complete (model-output evidence)"
- Legs (event − btime, python round, ms): **61,650 / 62,761 / 62,839 ms**.
  CHAM NHAT TU TRUOC TOI NAY — vuot ky luc cu #197 (53,406 ms) 8,244 ms o leg 1,
  9,355 ms o leg 2, 9,433 ms o leg 3.
- Run 661f01ed luc kiem (dot nay): status **succeeded**, sched 1796578551,
  started 1796586209 (rewritten), finished 1796588426 = 20:20:26Z, attempt 1,
  timed_out false. Run DA FINISHED -> FINAL-eligible.
  KHAC #199/#200 (run TIMEOUT): o day KHONG co caveat TIMEOUT nao ca.
  (Tien le (d)-241: TIMEOUT cung khong chan FINAL 1 — nhung o day khong can toi
  tien le do.)
- **Phan FINAL = 1. n (m): 101/118 -> 102/119** (FINAL 1 -> +1/+1 theo quy tac dung).
- Kiem cheo: T7-246 §1 ghi "(m) thô: #202 61,650 / 62,761 / 62,839 ms
  (run 661f01ed ĐÃ FINISHED → FINAL-eligible, T2-246 chốt FINAL)" — KHOP tung so.

## §2. ENOSPC #202 FINAL — = UNDETERMINED (fail-closed)

- Quan sat (tu T2-245 + T9-245, dong bang):
  - **0 @ ~18:03:36Z** (T2-245 dem truc tiep tu journal luc boot #202 con song).
  - **0 @ 18:04:14Z** (T9-245 driver relaunch).
  - **16 @ 19:05:00Z / 19:05:20Z / 19:05:41Z** (T9-245 driver, 3 lan nhat quan;
    cung trong `round245-t9/driver-FROZEN.out`, md5 `97d635a7`).
- Boot #202 chet 23:28:35Z (boot moi btime 1796599715) -> **duoi mu
  19:05:41Z -> 23:28:35Z = 15.774 s (~4h23m)** khong co quan sat nao gan luc chet.
- Journal cua #202 da mat (journal volatile, chi giu boot hien tai;
  `journalctl --list-boots` luc T2-246 kiem chi con boot hien tai).
  Tong so ENOSPC that cua #202 KHONG THE biet duoc -> fail-closed.
- **Phan FINAL = UNDETERMINED. Chuoi 105 -> 106, tap 50 -> 51,
  lien tiep 40 -> 41** (moi UNDETERMINED +1/+1/+1, cung mau nhu #199/#200/#201
  dot 245).
- LUU Y: T9-246 CHUA nop LIMITS luc T2 viet file nay (~01:08Z) — cac so 16
  tren la tu log dong bang cua T9-245, khong phai do T9-246 xac minh lai.
  Neu T9-246 dua ra quan sat moi ve #202, parent quyet lai o §14.2-246.

## §3. (m) #56 attempt 85 — +0; TONG GIU 222, STILL CONDITIONAL

Kieu cot KIEM LAI tu table docs truoc khi chay (KHOP ADDENDUM 82 toan bo):
thread_actions/message_threads `created_at` text; user_state 6 cot (4x bigint ms
+ last_accessed_at/pinned_at timestamptz); embedding_models.created_at /
client_rendering.declared_at / agent.message_mailbox.accepted_at timestamptz;
null_state_seed.seeded_at_ms / chat_preferences.active_root_cleared_at_ms bigint ms;
agent_message_token_usage.created_at bigint epoch s; resume_projection.created_at
bigint, updated_at timestamptz. message_mailbox la `agent.message_mailbox`
(khong phai `runtime.message_mailbox`).
W = [19:33:20Z, 19:33:37Z] 20/11/2026 = [1795203200, 1795203217].

DB totals (dem TRUOC W-counts, F-202-T2-2; so trong ngoac la thay doi vs lan 84 /
LIMITS-245 §10):

| bang | lan 84 | lan 85 | thay doi |
|---|---|---|---|
| thread_actions | 11.296 | **11.321** | +25 |
| message_threads | 991 | **998** | +7 |
| user_state | 4 | **4** | = |
| embedding_models | 1 | **1** | = |
| client_rendering | 1 | **1** | = |
| null_state_seed | 1 | **1** | = |
| chat_preferences | 1 | **1** | = |
| message_mailbox | 4.391 | **4.254** | -137 (purge/compaction) |
| token_usage | 0 | **0** | = |
| agent_message_token_usage | 2.538 | **2.492** | -46 |
| resume_projection | 79.016 | **77.820** | -1.196 |

- resume_projection count(*) timeout 1 lan o statement timeout 3s, chay lai OK —
  cung mau transient nhu dot 245 (tong query cung timeout 1 lan roi OK khi tach).
- **18 W-counts ALL = 0** (15 UNION ALL timeout transient 1 lan, chay lai OK +
  3 resume_projection chay le: created-as-s = 0, created-as-ms = 0,
  updated_at = 0).
- Kiem token_usage lan 19: **0 rows, min/max created_at NULL/NULL** — wipe #2
  van ton tai, KHONG co bang chung wipe #3.
- Schema: **194 tables** (dem `tables/` trong schema.md). Never-mentioned pool
  can hoan toan tu dot 236 — khong dem lai theo ghi chu dung.
- File-based (m56-246.py run 1 DONE 01:00:59Z, log m56-246.log 51.433 B stdout
  + 117 B gate header; gate-write OK ngay lan dau):
  - (vii) **330 file** mtime trong D = [19:04:44Z, 20:22:43Z] 20/11/2026
    (find stderr 0 dong; DANH SACH byte-identical voi dot 245 — diff 0 dong,
    md5 `fea5bb23948fa9a2309d40ee72c4c8f1`).
  - (viii) **0 exec-log** trong D.
  - (vii-b) R lower-anchor trong; (vii-c) max-marker neighbourhood trong.
  - max mtime trong D **2026-11-20T20:15:33.130Z** (khop lan 82/83/84).
- LUU Y DINH CHINH: md5 `4398245c79509a4eaab11346243fe71d` trong ADDENDUM 84 la
  md5 cua DIFF RONG (0 dong), KHONG phai md5 cua danh sach 330 file — danh sach
  that co md5 `fea5bb23948fa9a2309d40ee72c4c8f1` (xac minh dot nay, ca 245 va 246).
  Da ghi dinh chinh vao ADDENDUM 85 trong m56-246.py.
- **KET LUAN: attempt 85 +0 (lan thu 24 lien tiep, cac dot 62-85).
  TONG GIU 222, STILL CONDITIONAL.**

## §4. Blind #85 — DUNG

- B0 = 2026-11-21T11:15:18Z (1795259718). **B1-246 = 2026-12-07T00:45:09Z
  (1796604309)**, window 1.344.591 s.
- Gen run 1 (bat dau 00:45:08Z, xong 00:53:56Z — tre do cua DECODE, xem §8):

| scope | dot 245 | dot 246 | thay doi |
|---|---|---|---|
| repo-1 | 15.196 | **15.228** | +32 |
| hidden_files | 45.444 | **46.208** | +764 |
| outside | 54.277 | **56.931** | +2.654 |
| tmp | 10 | **719** | +709 |
| fifth (memory/dreams/side-chats, merged tinh inline) | 34 | **33** | -1 |
| merged unique second-marks | 31.130 | **31.725** | +595 |

- tmp 10 -> 719: tang lon — chu yeu la file tam cua cac luong dot 246
  (driver/probe JSON + log tam); khong anh huong ket luan gap (merged van
  tinh tren toan bo scope).
- File-gaps (merged) — KHONG DOI vs dot 245:
  R max **1.344 s OPEN**; S max **3.235 s OPEN**; T max **627 s CLOSED**;
  U max **43.248 s OPEN**.
- UNION-A: **R12 / S647 / T356 / U53.006** (+1.163 U vs 51.843).
  UNION-B: **R13 / S648 / U53.094** (+1.165 U vs 51.929).
  R VARIANT 14 marks, max gap 1.211 s OPEN (khong doi).
- Sessions live-246: **403 exec-logs** (245 live: 427; -24).
  Witness **#64-#170 tat ca 0** (107 nhan chung: #64-#86 qua sessions.py,
  #87-#170 qua witness246.py — B-list dung o B170, boot #171, 05:24:01Z 01/12;
  boots #172-#205 ngoai pham vi, cung gioi han dung nhu LIMITS-245 §6).
  R 0 / S 0 / T 0 / U 403.
- Re-walk B1-245: **305** vs live-245 427 (-122 = runtime prune ke tu B1-245;
  +98 exec-log moi giua B1-245 va B1-246 = live-246 403).
- Content per-round (trong U; POLL_ANY_RE + T1<=e<=U1 cho replay-watch;
  `"boot=" in ln` + T1<=e<=U1 cho sampler):
  - replay-watch-244 = **168** (FINAL — khop so dem truc tiep cua T2-245);
    replay-watch-245 = **124** (FINAL — luc T2-245 kiem live moi 32);
    replay-watch-246 = **5** (live — watcher T56-246 moi spawn 00:42:36Z).
  - ram-sampler-244 = **244** (FINAL — khop T2-245);
    ram-sampler-245 = **114** (FINAL — luc T2-245 kiem live moi 68);
    ram-sampler-246 = **59** (live).
  - SUA LOI DOT 245: content.py dot nay DA them muc 244 (ca replay-watch-244
    va ram-sampler-244) — ban bulk-adapt dot 245 da bo sot 244; muc 231
    van thieu nhu truoc (ghi nhan, khong tu them).
- SYS heads moi them vao union_b (do truc tiep dot nay):
  SYSA7D0 = 23:28:52Z (journal first entry +17s, /proc/1 mtime +16s;
  boot #204 — T01-246 xac nhan 12/12) va SYS27C5 = 23:45:46Z
  (journal first entry +25s, /proc/1 mtime +24,6s, wtmp begins +24s;
  boot #205 — T7-246/T56-246 + do truc tiep btime cua T2).
- **KET LUAN: Blind #85 DUNG** (khong co gap moi, khong co file mat khoi
  hop nhat; cac gap OPEN/CLOSED giu nguyen tu dot 244).

## §5. EPERM #161 — song TAT (lan thu 25 lien tiep)

- Probe #161: **ok=2 fail=0** luc **00:39:31Z** tren boot **#205
  (27c587da-14c8-4d8a-8c44-e6455b2fd292)**; tmp+ws deu ghi+doc lai OK.
  Log `eperm-probe-v2.log` (append) + heartbeat n=161 — moi lan ghi deu
  gate-checked (waits=0).
  Boot truoc #204 (a7d0401f) song 1.006 s; #205 la boot hien tai.
- Sweep #161: cua so [probe#160 17:53:48Z, probe#161 00:39:31Z] =
  [1796579628, 1796601571]; **358 file *.log** co mtime trong cua so;
  **4 file / 10 lan xuat hien** marker — TAT CA deu la trich dan/su co lanh:
  - `agents/0ae31511.../proc_2241ed76af6d.log`: 2x "CẢNH BÁO raw frame ..."
    (canh bao frame video cua P3-245, khong lien quan EPERM).
  - `agents/70eded16.../proc_86a8e4822b32.log` + `proc_ed4da766a814.log`
    (dir cua T2-245): moi file 1x "Operation not permitted" + 2x
    "sóng EPERM đã tắt" — trich dan ket qua sweep #160 cua chinh T2-245.
  - `agents/b06cb679.../proc_d34e7844d112.log`: 2x "cp: failed to preserve
    ownership ... Operation not permitted" — `cp` copy file root-owned
    (round245-p3 -> round246-p3) khong giu duoc ownership; loi metadata
    cua cp, KHONG phai song chan ghi.
  - **0 su kien song EPERM that.**
- **KET LUAN: song EPERM VAN TAT — lan thu 25 lien tiep.**

## §6. Evidence #108 — 0/6

- 41-list: unique exec-log paths trong 189 blind lists = 41; hien 246: **0**;
  MISSING 41; NEW missing ke tu 227: 0; NEW missing ke tu 245: **0**.
- 349-list: exec-log paths trong 189 blind lists = 349; hien 246: **0**;
  MISSING 349; NEW missing ke tu 227: 0; NEW missing ke tu 245: **0**.
- #100 survivor **proc_34889a901a7e VAN MAT** (mat file cuoi cung giua dot 193
  va 194); proc_e606d7b4f921 + proc_e0c4ed13d7cd van mat.
- **KET LUAN: Evidence #108 = 0/6** (giong het dot 245).

## §7. Hole #41 — 0 lo moi that

- Whole-tree find: **142.800 file** mtime trong union range (find stderr 1 dong:
  `find: '/home/hatch/.stagged-uploads': Permission denied` — nhu moi dot).
  Base: W=round222-t2 (dung); known merged marks 21.111 s + base #88? 557 s.
- Tat ca cua so H-R1/H-S1..S4/H-T1..T2/H-U1..U26: NEW=0, NGOAI TRU H-U26.
- H-U26 (2026-11-27T18:26:49Z..20:36:01Z): inside=74 float-trap=0 **NEW=74** —
  TAT CA la artifact `workspace/tmp-q6r3-debroot/...` @18:55:00.000Z (giong het
  dot 243/244/245). T2-246 kiem lai truc tiep tren file staged: dung 74 file
  trong cua so, **0 file ngoai debroot**.
- File staged: `/tmp/holerecheck246-all.txt` -> copy vao round246-t2 sau gate
  check moi (F-217-T2-5), md5 `70cddde68aae1848ea72f839ff3ad55f` khop ca hai ban.
- Tieu de da sua theo brief: "#39" -> "**#41**" (recheck #37 that, chay theo slot
  #41). Docstring counters "SIXTY-EIGHTH time"/"FORTY-NINTH check" van cu
  (nhu dot 245) — LIMITS dung so chay #41 theo quy uoc, khong tu sua.
- **KET LUAN: Hole #41 = 0 lo moi that.**

## §8. Ky luat DECODE / W1 — ho so cua T2-246

- Cua DECODE dot 246 (T2 do truc tiep):
  - Smoke P3-246: marker DAT **23:49:43Z** -> GO **23:59:08Z** (~9m25s).
  - Driver P3-246 (run-all): marker DAT **23:59:21Z** -> GO **00:38:42Z**
    (~39m21s). Tong 2 cua ~48m46s.
  - T56-246 ghi cua driver 23:55:36Z-00:38:18Z (~42m42s, tu driver-246.log +
    poll-t4.log — watcher cua T56 chua spawn nen khong do truc tiep);
    moc DAT chenh nhau do cach tinh diem bat dau (script bat dau 23:55:36Z,
    marker dat 23:59:21Z) — khong mau thuan ve ban chat.
- **0 cua W1** quan sat duoc (T56-246 dong thuan).
- Ho so gate cua T2:
  - Adapt 245->246: lan chay 00:04Z **ABORT dung quy tac (exit 2, 0 byte)**
    vi marker DECODE dang len — khong ghi gi khi cua mo.
  - Chay lai sau GO 00:38:42Z: adapt OK + gate-write selftest A/B/C **ALL PASS**.
  - Moi lan ghi sau do deu gate-checked (gate header trong moi log):
    probe #161 (4 lan ghi, waits=0), sweep (waits=0), gen (5 scope + b1,
    waits=0), merged/content/sessions/witness/rewalk/evidence/m56/hole
    (waits=0), LIMITS nay (xem dong 1).
  - Gen run 1 cua T2-245 bi chet/tre do DECODE dot 245; dot nay gen run 1
    chay tron sau GO (00:45:08-00:53:56Z).
  - T2 **khong chay find nang** trong cua DECODE (chi poll marker moi 60s).
- Vi pham DECODE dot 246 (bang chung cho parent tong hop o §14.2-246):
  - **T5-246 tu bao 1 vi pham**: 2 file snapshot #205
    (`dpkg-log-205-live-2350Z.txt` 488 dong, md5 `e6fd865a` +
    `apt-history-205-live-2350Z.txt` 92 dong) copy luc **23:50:29Z trong cua
    smoke** — parent gan so.
  - **T56-246 tu bao 0 vi pham** (1 lan thu ghi bi gate CHAN — gate bat duoc
    race 2 s, xem F-246-T56-14).
  - **T2-246: 0 vi pham** (1 abort tuan thu, 0 byte).
  - **DINH CHINH (01:12Z, sau khi nop lan 1)**: **P2-246 tu bao F-246-P2-1 —
    3 lan chay pan-b lot cua DECODE**; pass b phan xet la attempt 4 sach
    (parent kiem LIMITS P2-246 truc tiep, ghi nhat ky ngay 01:0xZ).
    T2-246 bo sot vi pham nay khi viet §8 lan 1 vi chi doc §0 cua P2-246
    (chua doc §6) — bo sung o day cho du bang chung. Tong vi pham DECODE
    biet duoc luc nay: **T5 (1) + P2 (F-246-P2-1) + T56 (0) + T2 (0) = 2**;
    P4-246 tu bao 0 vi pham W1/DECODE.
  - T4/T8/T9-246 CHUA nop LIMITS luc T2 viet file nay — so vi pham cua ho
    (neu co) parent tong hop tu LIMITS cua ho.

## §9. Boot / reboot / OUTAGE / Marker

- Chuoi boot (btime da xac minh):

| boot | btime | boot_id (8 ky tu dau) | song | chet |
|---|---|---|---|---|
| #198 | 1796556807 = 11:33:27Z | (theo (g)-245) | 917 s (ngan nhat) | 11:48:44Z |
| #199 | 1796557724 = 11:48:44Z | (theo (g)-245) | 6.740 s | 13:41:04Z |
| #200 | 1796564464 = 13:41:04Z | 2cb09932 | 7.311 s | 15:42:55Z |
| #201 | 1796571775 = 15:42:55Z | 70780d92 | 8.298 s | 18:01:13Z |
| #202 | 1796580073 = 18:01:13Z | f6fe816f | 6.090 s | 19:42:43Z |
| #203 | 1796586163 = 19:42:43Z | 8b01a539 | 13.552 s | 23:28:35Z |
| #204 | 1796599715 = 23:28:35Z | a7d0401f | **1.006 s** (ngan thu 2 sau #198) | 23:45:21Z |
| #205 | 1796600721 = 23:45:21Z | 27c587da | dang song (1h21m+ luc 01:07Z) | — |

- Reboot khong len ke hoach: #201->#202 lan 21 (18:01:13Z, giua dot 245);
  #202->#203 lan 22 (19:42:43Z, giua dot 245); **#203->#204 lan 23
  (23:28:35Z, TRUOC dot 246 7m16s)**; **#204->#205 lan 24 (23:45:21Z,
  GIUA DOT 246, 9m30s sau khi mo)**.
- So boot #204: **XAC NHAN** — T01-246 survey 12/12 (btime + boot_id + chuoi).
  So boot #205: **XAC NHAN** — T7-246 (§1, "requeue sau reboot #205") +
  T56-246 (§1, btime/uptime/PROC/1 khop) + T2-246 do truc tiep btime
  1796600721 + boot_id 27c587da luc 23:51Z va 01:07Z. Dau "?" trong cac
  ban nhap cua T2 dot nay da duoc go sau khi doi chieu.
- **OUTAGE MOI #21** (T7-246 §1, kiem bang SQL lag() 10.647,766272 s, n_gaps 45,
  KHOP l2f): gap **10.647,766 s ≈ 2h57m28s** tu succeeded 01f9f23f eid 13808
  @20:38:08.575Z den reconciled eid 13809 @23:35:36.342Z; reboot #203->#204
  nam TRONG gap (btime #204 = gap-end − 421,342 s); scheduler hoi sinh
  23:35:36Z = btime #204 + 421,342 s. Tong outage **20 -> 21**.
  T7 verdict: OUTAGE THAT (scheduler chet), khong phai lo hong so sach
  (eids lien tuc 13770-13815, job_runs khong co hang trong gap).
- **Marker: de xuat 134 -> 135 (chi +#204)** — T01-246 §5 (parent quyet
  o §14.2-246). #202/#203 KHONG survey duoc 12/12 (journal/wtmp/dpkg.log/
  history.log da mat theo reboot #203->#204) — KHONG cong marker, cung
  tinh trang nhu #199/#200 o dot 245. #189 van khong tinh (T01-246 §5).

## §10. (m) #203 tho — chuyen T2-247

- (m) #203 THO **46,051 / 46,100 / 46,140 ms** (T7-246 §1; run DA FINISHED
  -> FINAL-eligible; T2-247 phan FINAL).
- (m) run hien tai d93170b1 (CA #78, CHUA PHAN — T7-246): T2-247 phan khi
  run ket thuc. T7-246 ghi chu: "(m) ... CHAM NHAT TU TRUOC TOI NAY neu
  xac nhan" — cho T2-247 kiem tu muse.db, T2-246 khong phan truoc.

## §11. Cay + san pham dot 246 (tom tat de T10 dung §14.2)

- **tree-md5.txt 890955ed** la CAY MOI cho dot 246 (parent CHAP NHAN o
  (n)(10) dot 245 — cay doi do P1 sua preview.tsx; T4-245 chua cap nhat
  file tham chieu, van 8a159dd0 — T2 dung 890955ed).
- P1-246: bo zoom floor 1.023, chung minh bang so — doi chieu tinh MAE
  16,48 -> 2,29; estimator nhanh hon 2,94x; FPS preview stab10 0,30x ->
  1,00x. NHUNG MAE tren footage RUNG TE HON (stab10 15,00 -> 22,43) —
  lo ra lech do correction chuyen dong chua khop vidstab. Click-test 8/8.
- P2-246: TONE **0/56 VUOT — DAT** duoi nguong moi 0,055 dB (max 0,050289 dB);
  chuoi 0/56 **0 -> 1 HOI PHUC** (lan dau sach ke tu dot 243); VID 0/28 DAT;
  volkey A+B DAT; dong ho KHONG PHAN (chi 1 pass yen du tieu chi, 0/4);
  F-245-P2-1 DONG. (Luu y: P2-246 danh so boot LECH -1 — xem §12(a).)
- P3-246: guard (A) CO LAI 1 clamp (i) that tai mep duoi trong driver;
  J live/J15/N11b/PFR tiep; dieu tra flush >=6 s + drift.
- P4-246: harness N2a lan 48: **55/56 x3** (chi N2a rot); doi chieu P3
  doc lap **14/14 KHOP**; guard (A) 1 clamp (i) that; F-240-P4-1 fail-stop
  VAN GIU; 2 mau thuan (n)(11)/(12)-245 DA GIAI QUYET (xem §12(h)).
- T5-246 (de xuat — parent quyet): Replay #200 KDDK, #201 KDDK,
  #202 KHONG CHAY -> chuoi FULL 2 -> 0 (neu parent chap nhan ca ba);
  pin-cuoi #201 KHONG GHIM (18/18 MATCH voi t9-245-pin201.out),
  pin-cuoi #202 KHONG GHIM; **E-247: KHONG co lan ghim moi, VAN MO**;
  Fold GIU #17 (kiem lan 32); libevent NO candidate lan 33.
- T56-246 (de xuat — parent quyet): POSTBOOT #203 UNDETERMINED,
  #204 FAIL (caveat: khong co poll chinh thuc), **#205 PASS — boot PASS
  dau tien ke tu #199**; STALE 19 -> 20; 0 cua W1; 1 cua DECODE.
- T7-246: CA #77 KHONG TINH (parent-245); CA #78 = d93170b1 CHUA PHAN;
  01f9f23f SUCCEEDED cf 4 s, KHONG CHIEM SO CA (sub-5, ngoai (c2));
  F-218 truong hop 31; OUTAGE MOI #21 (xem §9).

## §12. Doi chieu cheo / mau thuan / cho T10

- (a) **P2-246 danh so boot LECH -1** (P4-246 §0 da chi ro; dong thuan 5 luong
  T01/P3/P4/T5/T56): P2 goi boot mo dot la "#203" (btime 1796599715 — that ra
  la #204), goi reboot 23:45:21Z la "#203->#204" (that ra #204->#205), va ghi
  "#203 song 14.558 s" (sai — #203 song 13.552 s; 14.558 s = btime #203 den
  btime #205). Btime/boot_id cua P2 deu dung, chi so boot sai — cac do cua
  P2 khong anh huong, parent sua nhan khi dung §14.2-246.
- (b) **Claim cua T01-246 "KHONG co reboot moi trong dot 246" DA LOI THOI**
  (T56-246 F-246-T56-11): T01 nop co ~23:45-23:48Z, ngay truoc/sau reboot
  #204->#205 23:45:21Z; reboot xay ra GIUA DOT (9m30s sau khi mo), T2-246
  do truc tiep btime moi 1796600721 luc 23:51Z va 01:07Z.
- (c) **(m) #202: T7-246 KHOP T2-246 tung so** (61,650/62,761/62,839 ms;
  run 661f01ed FINISHED -> FINAL-eligible). **n (m) 101/118 -> 102/119**
  (FINAL 1). CA: #77 KHONG TINH (parent-245); #78 = d93170b1 CHUA PHAN.
- (d) **T5-246**: Replay #200/#201 KDDK, #202 KHONG CHAY (de xuat) — T2-246
  khong phan lai; chi ghi nhan de T10 dung §14.2-246 (f). Pin #201/#202
  KHONG GHIM (de xuat). E-247 VAN MO, khong co lan ghim moi.
- (e) **T56-246**: POSTBOOT #203 UNDETERMINED / #204 FAIL (caveat) /
  #205 PASS (de xuat); 0 cua W1; 1 cua DECODE; 0 vi pham tu bao.
- (f) **T01-246**: marker de xuat 134 -> 135 (chi +#204); #202/#203 khong
  survey duoc — parent quyet o §14.2-246.
- (g) **T4/T8/T9-246 CHUA nop LIMITS luc T2 viet file nay (~01:08Z)** —
  cac so cua ho (dac biet T9 ENOSPC/pin, T4 DECODE) cho T10 tong hop sau;
  T2-246 khong doi ho vi han co 01:35Z.
- (h) **(n)(11)/(12)-245 DA GIAI QUYET** (P3-246 §12.1 + P4-246 §0 dong thuan):
  (11) holdMax lay countersEnd (P4 dung); (12) tong DECODE 245 = 48 file
  (P4 dung) — file chenh lech la `render-245.log` (mtime 18:07:53.346Z,
  0,346 s qua bien cua C cua P3).
- (i) Dot 246 la dot thu 54 thuc chay theo huong moi; dot 238 + 239 MAT LUOT
  (0 file). Cho push 204-245 = 519/2.529/2.423/2.381 (theo (m)-245); so dot
  246 T10 cong sau khi du co.
- (j) **Tinh toan (q)**: parent-245 = 25 -> T10-246 = 26 -> parent-246 = 27
  (neu parent kiem dem doc lap dot nay nhu moi dot).

## §13. File nop (luong T2-246)

- `docs/PHASE9_ROUND246_T2_LIMITS.md` (file nay) + `.done` (0 B).
- Paths-loop: `phase9-round246-t2.txt` (NUL-delimited, trailing NUL):
  `docs/PHASE9_ROUND246_T2_LIMITS.md`,
  `docs/PHASE9_ROUND246_T2_LIMITS.md.done`.
- File lam viec (o `hidden_files/round246-t2/`, KHONG stage qua paths-loop —
  cung quy uoc nhu dot 245, chi docs moi di qua paths-loop):
  adapt246.py, gate246.py, gate-write-246.py, blind246-gen.py/.log,
  blind246-{repo-1,hidden_files,outside,tmp,fifthscope}.txt, blind246-b1.txt,
  blind246-merged.py/.log, blind246-content.py/.log, blind246-sessions.py/.log,
  sessions-246.txt, witness246.py/.log, sessions-rewalk245.py/.log,
  sessions-rewalk245.txt, m56-246.py/.log, evidence-check246.py/.log,
  evidence-check246-{41missing,349,missing,newmissing}.txt,
  eperm-probe246.py, eperm-sweep246.py/.log, hole-recheck246.py/.log,
  holerecheck246-all.txt (md5 `70cddde68aae1848ea72f839ff3ad55f`),
  write-limits246.py, LIMITS-246-DRAFT.md.
- File chia se bi sua boi T2-246 (append, khong stage rieng):
  `hidden_files/eperm-probe-v2.log` (+2 dong: boot-change + probe#161),
  `hidden_files/eperm-probe-v2.heartbeat` (n=161),
  `hidden_files/eperm-probe-ws-160.txt` (ghi de).
