# [2026-12-06T19:21:27.358Z] GATE245 clear before write docs/PHASE9_ROUND245_T2_LIMITS.md (waits=0, final re-check clean)
# PHASE9_ROUND245_T2_LIMITS.md — T2-245: (m) / ENOSPC / evidence

## §0. Verdicts (de xuat — parent quyet FINAL)

- **(m) FINAL #198 = 0** (0 requeue trong cua so; n +0/+0). **(m) FINAL #199 = 1**
  (49,733 / 49,805 / 49,897 ms, run 8ca661ca TIMEOUT — TIMEOUT KHONG chan FINAL 1,
  tien le (d)-241). **(m) FINAL #200 = 1** (42,008 / 42,071 / 42,127 ms, cung run).
  **(m) FINAL #201 = 0 (RONG)** (0 event trong cua so, kiem lai 19:1xZ van 0).
  **n (m): 99/116 -> 101/118** (KHOP T7-245 doc lap).
- **(m) #202 THO 61,650 / 62,761 / 62,839 ms** (requeue CHAM NHAT tu truoc toi nay)
  -> T2-246 FINAL (run 661f01ed dang chay luc kiem).
- **ENOSPC #199 = UNDETERMINED; #200 = UNDETERMINED; #201 = UNDETERMINED**
  (fail-closed; chuoi 102 -> 105, tap 47 -> 50, lien tiep 37 -> 40).
  **ENOSPC #202 THO 0 @~18:03:36Z** -> T2-246.
- **(m) #56 attempt 84: +0** (lan thu 23 lien tiep, cac dot 62-84);
  **TONG GIU 222, STILL CONDITIONAL.**
- **Blind #84: DUNG.** File-gap R/S/T/U KHONG DOI vs dot 244
  (R max 1.344 s OPEN / S max 3.235 s OPEN / T max 627 s CLOSED / U max 43.248 s OPEN);
  UNION-A R12/S647/T356/U51.843 (+824 U); UNION-B R13/S648/U51.929 (+824 U).
  Sessions live 427 exec-logs; witness #64-#170 tat ca 0.
- **EPERM #160: song TAT** (lan thu 24 lien tiep); probe ok=2 fail=0.
- **Evidence #107 = 0/6** (41-list 0/41 hien, 349-list 0/349 hien; NEW missing 0).
- **Hole #40: 0 lo moi that** (H-U26 NEW=74 — cung artifact tmp-q6r3-debroot nhu dot 243/244).
- Dot 245 co reboot #201->#202 18:01:13Z GIUA DOT (lan thu 21 lien tiep) + cua DECODE
  P3-245 18:03:28-18:55:45Z lam chet/tre 2 luot chay cua T2 (gen run 1 + 2, m56 run 1 + 2);
  tat ca da chay lai xong sau khi cua mo. KHONG co vi pham gate moi cua T2 dot nay.

## §1. (m) FINAL #198 / #199 / #200 / #201 + #202 tho

Nguon: `scheduler.events` + `scheduler.job_runs` (muse.db, kiem fresh). Don vi ms.
Cua so (m) = [btime, btime+600 s). Boot: #198 btime 1796556807 = 11:33:27Z,
boot_id 3ac284a3-a50b-412c-aae5-e94f10386b2b; #199 btime 1796557724 = 11:48:44Z,
boot_id 6aef000a-3fca-4f9c-91e4-351504836055; #200 btime 1796564464 = 13:41:04Z,
boot_id 2cb09932-f4ae-4ef6-b05d-567102ed8ac6; #201 btime 1796571775 = 15:42:55Z,
boot_id 70780d92-49ec-4411-be1d-831df3d21f8e; #202 btime 1796580073 = 18:01:13Z,
boot_id f6fe816f-46ce-4866-aac0-bc56da76f2fa.

- **(m) #198 FINAL = 0 (de xuat).** Cua so [1796556807, 1796557724): 15 event,
  0 requeue/reattach/failed/timeout; chi dispatched/succeeded/reconciled. Run 8ca661ca
  dispatched eid 13703 @11:35:51Z, SAU btime — khong run nao nam ngang reboot. Tien le
  (m) #137 FINAL 0 (T2-205). n +0/+0 (RONG khong vao n — xem ghi chu n ben duoi).
- **(m) #199 FINAL = 1 (de xuat).** Requeue eid 13712 @1796557773.732541Z, dispatched
  eid 13713 @...804929, reattached eid 13714 @...896948 -> **49,733 / 49,805 / 49,897 ms**
  (tinh bang python round, khong floor; KHOP so tho (d)-244 + T7-245 tung leg). Cua so
  [1796557724, 1796564464) da dong; dung 1 requeue event. Run 8ca661ca da FINISHED:
  finished 1796568050 = 14:40:50Z, status `timeout`, timeout event eid 13740
  @14:40:50.061526Z, KHONG co succeeded event cho run nay (0 dong). n 99/116 -> 100/117.
- **(m) #200 FINAL = 1 (de xuat).** Requeue eid 13727 @1796564506.007883Z, dispatched
  eid 13728 @...071476, reattached eid 13729 @...127162 -> **42,008 / 42,071 / 42,127 ms**
  (KHOP so tho (d)-244 + T7-245 tung leg). Cung run 8ca661ca. n 100/117 -> 101/118.
- **TIMEOUT KHONG chan FINAL 1 — tien le da xac minh doc lap.** T7-245 §7 neu tien le
  (m) #189 FINAL = 1 voi legs tu run TIMEOUT 8bdc2bf4 (chot o (d)-241). T2-245 kiem lai:
  aggregate 241 ghi "(m) #189 FINAL = 1 — 3 legs 43,046/43,108/43,171 ms,
  eids 13472/13473/13474, run 8bdc2bf4 duy nhat"; muse.db `scheduler.job_runs`:
  run 8bdc2bf4-4576-4476-899f-70087e82053e status = `timeout`. Vay legs (m) do thoi gian
  scheduler hoi sinh sau reboot, khong phu thuoc run ket thuc SUCCEEDED hay TIMEOUT.
  Caveat TIMEOUT o ban thao T2-245 truoc day DUOC GIAI QUYET bang tien le nay.
- **(m) #201 FINAL = 0 (RONG) (de xuat).** Cua so [1796571775, 1796572375): 0 event
  requeue (kiem lan dau ~18:0xZ; kiem LAI 19:1xZ van 0 dong). Chi reconciled eid 13755 +
  dispatched/succeeded cua run 919bb5e3 (dispatch SAU btime, khong requeue). job_runs:
  0 run overlap 1796571775 — khong run nao nam ngang reboot #200->#201. T7-245 §7 dong
  thuan: "T2-245 chot FINAL #201 = RONG". n +0/+0 -> **101/118**.
- **(m) #202 THO (ban giao T2-246, KHONG phai cua T2-245).** Requeue eid 13778
  @18:02:14.650307Z, dispatched eid 13779 @18:02:15.761296Z, reattached eid 13780
  @18:02:15.839199Z, run 661f01ed-5bde-4e58-bccc-b12f7fb8e1cc ("daemon startup recovery",
  detail "execute turn already complete") -> **61,650 / 62,761 / 62,839 ms** — CHAM NHAT
  tu truoc toi nay (vuot max cu #197 +53,406 s; ngoai bang 33-49,8 s). Run 661f01ed =
  vcut-build-loop, sched 1796578551 = 17:35:51Z (run mo dot 245), status `running` luc
  kiem, started viet lai 1796580135, claimed 1796578551. T7-245 §3 xac nhan cung run
  (worker 579828b1 parent agent; CA #77 -> T7-246).
- **Ghi chu n (m):** quy tac ap dung o day: FINAL 1 -> +1/+1; FINAL 0 / RONG /
  UNDETERMINED -> +0/+0. Can cu: #185 RONG -> n GIU 90/107 o (d)-236; #188/#190/#191
  RONG -> +0/+0; #187/#189/#192/#193/#194 FINAL 1 -> +1/+1 moi dot, dua 91/108 len
  96/113 truoc (d)-243; (d)-243/244 +1/+1 cho #195/#196/#197; T7-245 doc lap:
  99/116 -> 101/118. BAT THUONG LICH SU (ghi nhan, khong chan quyet dinh dot nay):
  (d)-234 chuyen n 90/105 -> 90/106 cho (#181 FINAL 0 + #183 UNDETERMINED) — +1 mau so
  khong giai thich duoc; (b)-235 ghi #184 FINAL=1 la 90/106 -> 90/107 (+0/+1 tu so) —
  ca hai deu truoc chuoi nhat quan 236-244; parent phan neu can hieu chinh nen.
- **Dinh chinh brief:** brief giao "(m) #198 FINAL (parent quyet ngay, 0 requeue)" la SAI —
  aggregate (d)-244 hoan (d)-244 viet ro "(m) #198 FINAL -> T2-245"; quyet dinh o day.
  (d)-244 cung giao (m) #199/#200 FINAL cho T2-245 vi run 8ca661ca con chay luc T2-244
  dong co — nay run da finished (TIMEOUT), du du lieu chot.
- Run 8ca661ca (muse.db `scheduler.job_runs`, fresh): sched 1796556951, started 1796564506
  (viet lai sau requeue #200), finished 1796568050, claimed 1796567862, status `timeout`,
  attempt 1. cf-cuoi = 188 s (KHOP T7-244 CA #76). Wall tu started viet lai 3.544 s;
  tu sched goc 11.099 s.

## §2. ENOSPC #199 / #200 / #201 FINAL + #202 tho

- **#199 FINAL = UNDETERMINED (de xuat, fail-closed).** Quan sat cuoi: T2-244 live 27
  @12:42:04Z (journal, truc tiep); T9-244 driver giua dot 244 36 @13:05:04/24/44Z
  (3x nhat quan); T9 mo dot 244 14 @12:22:00Z. Chuoi tang 14 -> 27 -> 36 corroborate.
  Boot chet 13:41:04Z -> duoi mu tu 13:05:44Z = 2.120 s (~36 phut). Tong khong biet
  duoc (>=36). Chuoi 102 -> **103**, tap 47 -> **48**, lien tiep 37 -> **38**.
- **#200 FINAL = UNDETERMINED (de xuat, fail-closed).** Quan sat tu driver T9-244
  (nhan da SUA — xem duoi): 0 @13:42:22Z -> 42 @14:30:02Z (toc do ~1/68 s, phu hop
  cadence #201 live ~70 s). Boot chet 15:42:55Z -> duoi mu 4.373 s (~73 phut).
  Chuoi 103 -> **104**, tap 48 -> **49**, lien tiep 38 -> **39**.
- **Dinh chinh nhan T9-244:** T9-244 §5/§6 gan 2 quan sat 13:42:22Z + 14:30:02Z la
  "(#201)" va chuoi CEIL 13:56:22-14:31:22Z la "Boot #201" — SAI. Ca hai moc deu nam
  trong doi boot #200 [13:41:04Z, 15:42:55Z). Parent da dinh chinh cung nham lan nay
  o §14.2-244 (g) ("Chay CEIL 13:56:22-14:31:22Z la tren boot #200"). So ENOSPC #200
  o day dung so boot da sua.
- **#201 FINAL = UNDETERMINED (de xuat, fail-closed).** **105 @17:46:08Z** (T2-245 dem
  truc tiep `journalctl -b 0`; ca 105 deu loi watch inotify cua home-assistant-ensure.service;
  entry dau 1796571899.679 = boot+124,68 s; entry cuoi 1796579109.678; cadence ~70 s).
  Corroboration T9-245 driver: **106 @17:47:00Z** (`round245-t9/driver.out` dong 2,
  kiem truc tiep: `open-245 2026-12-06T17:47:00Z enospc=106 enospc-inotify=106
  enospc-failed=106`). Boot chet 18:01:13Z -> duoi mu tu 17:47:00Z = 853 s.
  Chuoi 104 -> **105**, tap 49 -> **50**, lien tiep 39 -> **40**.
- **#202 THO (cho T2-246): 0 @~18:03:36Z** (journal -b 0 dem 0 tren boot moi; entry
  ENOSPC dau tien du kien boot+112-186 s).

## §3. Blind #84 — dem file (gen run 3)

- B0 dung = 2026-11-21T11:15:18Z (1795259718). B1 = 2026-12-06T18:56:56Z (1796583416),
  cua so 1.323.698 s. Gen run 3 (xem §13 ve run 1 + 2): repo-1 **15.196** (+48 vs 15.148);
  hidden_files **45.444** (+1.019 vs 44.425); outside **54.277** (+2.777 vs 51.500);
  tmp **10** (+4 vs 6); fifthscope **34** (+1 vs 33); merged unique second-marks **31.130**
  (+774 vs 30.356). Outside stderr 1 dong: `find: '/home/hatch/.stagged-uploads':
  Permission denied` (1 thu muc khong doc duoc, ngoai pham vi dem).

## §4. Blind #84 — merged gaps + UNION-A/B + content

- File-gap (merged pass): R max **1.344 s OPEN**; S max **3.235 s OPEN**; T max **627 s
  CLOSED**; U max **43.248 s OPEN** — CA 4 KHONG DOI vs dot 244 (cung cua so, cung gia tri).
- UNION-A: R12 (max gap 1.222 s OPEN) / S647 (max 817 s CLOSED) / T356 (max 38 s CLOSED) /
  U51.843 (max 43.248 s OPEN). Vs 244 (R12/S647/T356/U51.019): chi U +824.
- UNION-B: R13 (max 1.211 s OPEN) / S648 (max 591 s CLOSED) / U51.929 (max 43.248 s OPEN).
  Vs 244 (R13/S648/U51.105): chi U +824. R VARIANT (+dispatch 11:35:51Z tu DB, khong dem
  vao union chinh): 14 marks, max gap 1.211 s OPEN.
- Content (replay-watch / ram-sampler, so dong trong U): 240: 16 / 171; 241: 146 / 173;
  242: 263 / 181; 243: 195 / 144; **244: 168 / 244 (FINAL — xem ghi chu)**; **245: 32 / 68
  (live)**. 238/239 MISSING (2 dot khong mo — nhu du kien). 233: 142/67; 234: 159/65;
  235: 45/79; 236: 37/111; 237: 93/137.
- GHI CHU: blind245-content.py BO QUA muc dot 244 (danh sach nhay 243 -> 245 — loi bulk-adapt;
  muc 231 cung thieu tu truoc). So 244 dem TRUC TIEP bang cung phuong phap
  (replay-watch: `POLL_ANY_RE` + T1<=e<=U1; ram-sampler: `"boot=" in ln` + T1<=e<=U1):
  replay-watch-244 = 168, ram-sampler-244 = 244 — phuong phap da cross-check tren dot 245
  (32/68, KHOP content.py). Log 244 la FINAL: replay-watch-244 poll cuoi 13:41:24Z
  (= btime #200 +20 s, chet cung #200); ram-sampler-244 dong cuoi 15:43:24Z (tren #200,
  +29 s sau btime #201 — overlap 1 dong roi dung). T2-244 bao "17/43 (live)" la anh chup
  giua dot. T2-246 them lai muc 244 vao content.py.
- replay-watch-245 poll cuoi 19:16:34Z (live, T56-245 chua dong); ram-sampler-245 dong cuoi
  19:16:19Z (live).

## §5. Blind #84 — sessions + re-walk B1-244

- Exec-logs voi mtime trong cua so: **427** (vs live-244 344, +83). Bo qua marker log
  phien cua chinh T2: 21. Jump witness #64-#86 tat ca 0. R/S/T: 0; U: 427.
  U-tail [18:37:49..18:56:56]: repo-1 0 / hidden_files 15 / outside 470 / tmp 2 /
  fifthscope 0.
- Re-walk B1-244 = **306** vs live-244 344: lech **-38 DA GIAI THICH**. Kiem truc tiep tu
  2 danh sach dong: 46 file exec-log co trong blind244-outside.txt nhung VANG trong
  blind245-outside.txt (thu muc agent van ton tai, FILE exec-log da bi xoa — runtime prune;
  0 file doi mtime); 8 trong 46 file thuoc tap loai tru cua sessions.py nen khong dem
  o live-244 -> net -38. Moi tu B1-244: +121 (306 + 121 = 427, KHOP).
  Vi du file bi xoa: `agents/bc16dd33-.../exec-logs/proc_d65426fea65f.log` (mtime
  2026-12-05T12:20:33Z), `agents/addab224-.../exec-logs/proc_916a115eddd4.log`
  (2026-12-05T12:26:30Z) — ca hai thu muc van ton tai, chi file log bi prune.

## §6. Blind #84 — witness

- Witness #64-#170 tat ca **0** (107 witness). Exec-logs trong cua so 427; bo qua
  quote-marker log 16. Han che dung: B-list dung o B170 (boot #172-#201 ngoai pham vi).

## §7. Blind #84 — verdict: DUNG

- File-gap R/S/T/U giong het dot 244; UNION-A/B chi tang o U (+824 marks — hoat dong
  dot 245); khong gap moi mo hay dong; sessions +121 moi, -38 prune da giai thich;
  witness 0. **Blind #84 = DUNG.**

## §8. EPERM #160 — song TAT (lan thu 24 lien tiep)

- Probe #160: 17:53:48Z, boot #201 (70780d92), **ok=2 fail=0** (`eperm-probe245.py`;
  `eperm-probe-v2.log` dong 400 + heartbeat ts=17:53:48Z boot=70780d92 n=160). Header probe
  da viet lai cho #160: prev_boot 2cb09932 (#200, btime 13:41:04Z); reboot #200->#201 =
  lan thu 20 lien tiep; #200 song 7.311 s.
- Sweep #160: cua so [probe#159 12:32:07Z, probe#160 17:53:48Z], epochs [1796560327,
  1796579628]. Lan chay dau: **214 file *.log**; chay kiem lai 19:1xZ: **207 file**
  (7 file roi khoi cua so do mtime doi sau W1 — append tiep). Ca hai lan: **2 file /
  5 occurrence**, giong het nhau: `proc_fd86f131b355.log` (dir agent T2-244) 1x "Operation
  not permitted" + 1x "song EPERM da tat" — deu la TRICH DAN output sweep cua T2-244 trong
  exec-log do (su kien goc la loi doc dmesg cua T01-243, da giai thich o dot 244);
  `round244-t8/o8-244t8.log` 3x "song EPERM da tat" (dong vite-startup 13:00:04 /
  13:01:00 / 13:01:55Z). **0x "song EPERM van bat"** -> song TAT, lan thu 24 lien tiep
  (#136-#146 + #148-#160; #147 skip). Sweep W1 da dien gate-checked bang epoch probe#160
  1796579628 sau khi probe chay.

## §9. Hole #40 — 0 lo moi that

- Recheck #36 thuc te (run numbered #40 per slot). Whole-tree files voi mtime trong union
  range: 139.249 (find stderr 1 dong: `.stagged-uploads` Permission denied). Tat ca hole
  NEW = 0, tru H-U26 NEW = 74 — 74 file tmp-q6r3-debroot @18:55:00.000Z (batch extraction,
  artifact da biet, giong dot 243/244; script chi in new[:20]). **0 lo moi that.**
  H-E1-88: inside=323, float-trap=323, NEW=0.
- /tmp/holerecheck245-all.txt (139.249 dong, 20.977.923 B) da copy gate-checked ve
  round245-t2/holerecheck245-all.txt, md5 c177c43b1a30a11f889ab8af5823ef88 (khop 2 dau).
- GHI CHU: hole-recheck245.py docstring counters loi thoi ("#39", "SIXTY-EIGHTH time",
  "FORTY-NINTH check" — giong het script dot 244; bulk adapt khong bao gio tang cac so
  nay). LIMITS dung so run #40 theo quy uoc. W=round222-t2 la co y (base "known" dong
  bang tu dot 222), khong phai bug.

## §10. (m) #56 attempt 84: +0 (lan thu 23 lien tiep); TONG GIU 222, STILL CONDITIONAL

- DB (muse.db fresh, truy van ~18:0xZ 06/12/2026; dem TRUOC W-counts, F-202-T2-2):
  thread_actions 11.260 -> **11.296** (+36); message_threads 993 -> **991** (-2);
  user_state **4** (=); embedding_models **1** (=); client_rendering **1** (=);
  null_state_seed **1** (=); chat_preferences **1** (=); message_mailbox 4.364 -> **4.391**
  (+27); token_usage **0** (=); agent_message_token_usage 2.544 -> **2.538** (-6);
  **resume_projection 79.016** (COUNT(*) THANH CONG dot nay — truoc giu so LIMITS-243:
  78.879; +137).
- Kiem token_usage lan 18: 0 dong, min/max NULL — wipe lan 2 van ton tai, KHONG co bang
  chung wipe lan 3.
- Kieu cot KIEM LAI tu table docs truoc khi chay (KHOP ADDENDUM 82 toan bo):
  thread_actions/message_threads created_at text; user_state 6 cot (4x bigint ms +
  last_accessed_at/pinned_at timestamptz); embedding_models.created_at /
  client_rendering.declared_at / message_mailbox.accepted_at timestamptz;
  null_state_seed.seeded_at_ms / chat_preferences.active_root_cleared_at_ms bigint ms;
  agent_message_token_usage.created_at bigint epoch s; resume_projection.created_at
  bigint, updated_at timestamptz. Schema 194 tables (dem tu schema.md); never-mentioned
  pool can tu dot 236, khong dem lai.
- **18 W-counts ALL = 0** (15 UNION ALL mot lan chay + 3 resume_projection chay le:
  created-as-s 0, created-as-ms 0, updated_at 0).
- File-based (m56-245.py run 3, log m56-245.log): (vii) **330 file** mtime trong D
  (find stderr 0 dong; DANH SACH byte-identical voi dot 244 — diff 0 dong,
  md5 4398245c79509a4eaab11346243fe71d); (viii) **0 exec-log** trong D; (vii-b) R
  lower-anchor trong; (vii-c) max-marker neighbourhood trong; max mtime trong D
  2026-11-20T20:15:33.130Z (khop lan 82/83). ADDENDUM 84 da append vao m56-245.py
  (gate-checked 19:15:32Z).
- KET LUAN: attempt 84 **+0** (lan thu 23 lien tiep, cac dot 62-84);
  **TONG GIU 222, STILL CONDITIONAL.**

## §11. Evidence #107 — 0/6

- Chay `evidence-check245.py` 17:57:48Z (exit 0, gate waits=0). 41-list: unique 41;
  missing trong 227 records 41; **245: hien 0, MISSING 41, NEW missing tu 227: 0**.
  349-list: **hien 0, MISSING 349, NEW missing 0**. #100 survivor proc_34889a901a7e
  MISSING; proc_e606d7b4f921 + proc_e0c4ed13d7cd missing. **Evidence #107 = 0/6.**
- File: evidence-check245-41missing.txt (4.018 B), evidence-check245-349.txt (34.202 B),
  evidence-check245-missing.txt (34.202 B), evidence-check245-newmissing.txt (1 B).
  Md5 3 file dau giong het dot 244 (cung tap missing).

## §12. Cross-checks (trang thai luc nop co)

- **T01-245 DA NOP** 17:47Z (25.423 B + .done): boot #201 CONFIRMED 12/12 (btime
  1796571775, boot_id 70780d92-...; #200->#201 = lan thu 20 lien tiep; #200 song
  7.311 s; khong co reboot moi trong dot 245 luc no dong co). #201 CELL TRAN 17:42:01Z
  (dpkg.log 2 dong, lib 0/6, cache 0, lists 3). **#199/#200 survey 12/12 KHONG THE**
  (journal/wtmp/dpkg reset theo reboot) — marker KHONG duoc +#199/#200; parent quyet
  marker o §14.2-245 (giu 133 tru khi parent phan khac).
- **T5-245 DA NOP** 17:52Z (30.741 B + .done): Replay #198 + #199 = FULL 172/172 EXACT
  (de xuat; #198 caveat duoi mu 177 s; #199 manh hon: quan sat giua install + watcher toi
  gan chet); FULL chain #198=1 -> #199=2 neu parent chap nhan. Pin #196/#198 = KHONG
  GHIM (18/18 match T9-244, dem doc lap); pin #199/#200 KHONG tu quyet (T9-245/parent).
  E-247 van mo, khong co lan ghim moi xac nhan. #201 cell tran 17:46Z (dpkg 2 dong,
  md5 522d1bd4); watcher-245 START 17:44:12Z init 2 dong.
- **T7-245 DA NOP** 19:02-19:03Z (38.420 B, md5 978505c5 + .done): CA #76 TINH (run
  8ca661ca TIMEOUT, cf 188 s, KHONG NHAY); ho CA 53 -> 54 = 29S/17T/8F; SUCCEEDED chain
  6 -> 0. (m) #199/#200 legs KHOP T2-245 tung leg; #201 RONG; n (m) 99/116 -> 101/118
  (KHOP T2-245). **CA #77 = run 661f01ed -> T7-246** (chinh); nhanh phu: 3568b51d =
  CA #77 (KHONG TINH, NHAY) -> 661f01ed = CA #78 (parent dao lai moi ap dung).
  OUTAGE khong co moi trong cua so dot 244 DAY DU (gap max 1.800,009 s < 1.900 s);
  tong outage GIU 20. LUU Y: T7-245 §3 viet TRUOC reboot 18:01:13Z ("chua co requeue...
  khong co reboot trong doi run") — nay LOI THOI (requeue #202 @18:02:14Z); T7-245 §3b
  xac nhan 3568b51d KHONG mo dot, KHONG chiem so CA theo brief.
- **T56-245 DA NOP** 19:09Z (28.560 B, md5 a0589857 + .done): Watcher-245 2 kiep (pid
  16375 tren #201 17:44:12Z, chet trong (17:58:24Z, 18:01:13Z]; pid 4025 tren #202
  18:04:16Z, dang chay luc dong co); khoang khong-watcher giua 2 kiep 5m52s.
  POSTBOOT #200 = UNDETERMINED (de xuat FINAL); #201 = FAIL (de xuat FINAL);
  #202 = FAIL (de xuat FINAL, caveat replay muon tien le #75). Reboot #199->#200 lan 19
  + #200->#201 lan 20 + #201->#202 lan 21 lien tiep — KHOP chuoi cua T2-245.
  0 cua W1; 3 cua DECODE (smoke ~17:58:51-18:01:13Z + run1 18:03:01-18:03:50Z + run2
  18:04:41-~18:55:46Z); watcher bo qua 103 dong poll (tat ca run2). T56: 0 vi pham
  gate tu bao. **DINH CHINH ghi chu T2 truoc:** T4-245 KHONG im sau poll #20 — poll
  #21-#88 van chay (flag=1 18:05:01Z -> flag=0 18:55:46Z); chi check-only khong chay
  18:10-18:59Z do T4 loi setup ngay (ghi nham 2026-12-07 thay vi 2026-12-06 UTC), sua
  18:57:31Z, check-only chay lai tu poll #91 (FAIL — cell tran).
- **P3-245 DA NOP** 19:19Z (41.774 B, md5 579b78c9 + .done): co che (A) DAT lan 8; P3 0 vi
  pham W1/DECODE (tu than); "47 file ngoai round245-p3 trong cua DECODE — ghi nhan,
  parent phan (§13)". (T2-245 khong phan 47 file nay — khong thuoc pham vi T2; ghi nhan
  de parent doi chieu voi nhat ky gate cua T2.)
- **T9-245 / T4-245 / T8-245 / P1-245 / P2-245 / P4-245: CHUA NOP luc T2-245 nop co
  (19:2xZ).** T9-245 driver.out co ENOSPC #201 = 106 @17:47:00Z (dung §2);
  ram-sampler-245 live 68 dong @19:16:19Z. P3-245 driver xong (5 probe JSON ton tai);
  cua DECODE run2 18:04:41-~18:55:46Z (T56-245 xac nhan).

## §13. Gate + reboot #201->#202 + vi pham + provenance

- **Gate (luat 7.4):** moi lan ghi cua T2 dot nay deu gate-checked truoc trong cung
  process (kiem 6 duong marker: repo-1/W1-ACTIVE, hidden_files/W1-ACTIVE,
  hidden_files/round245-t4/W1-ACTIVE, hidden_files/round245-t4/DECODE-MEASURING,
  hidden_files/DECODE-MEASURING, repo-1/hidden_files/DECODE-MEASURING). Tat ca
  waits=0 tru 2 truong hop abort co chu dich (xem duoi). **KHONG co vi pham gate moi
  cua T2 dot nay.**
- **Reboot #201->#202 18:01:13Z GIUA DOT.** Luc ~18:02:24Z ca 2 job nen (blind gen run 1,
  m56 run 1) bao SIGTERM sau ~482 s. Kiem truc tiep 18:02:34Z: boot moi btime 1796580073
  = 18:01:13Z, boot_id f6fe816f-46ce-4866-aac0-bc56da76f2fa, `uptime -s` 2026-12-06 18:01:13.
  #201 song 8.298 s (2h18m18s). Lan thu 21 lien tiep (chuoi: #199->#200 = 19, #200->#201
  = 20 theo (g)-244/T01-245; #201->#202 = 21 — T56-245 xac minh doc lap KHOP; T01-246
  xac nhan so thu tu tu survey chain). /tmp bi xoa theo reboot (du kien).
- **#202 head measurement (T2-245 truc tiep, cho UNION-B):** journal first entry
  1796580097.261143 = btime +24,26 s; wtmp bat dau 18:01:36Z (+23 s); /proc/1 mtime
  18:01:36.81Z (+23,81 s). Da them `f6fe-head 18:01:37Z` vao UNION-B (edit gate-checked
  18:04:17Z; file parse OK). Cung them `7078-head 15:43:19Z` cho #201 (T01-245 survey
  truc tiep, journal first entry +24 s).
- **Cua DECODE chan 2 luot chay (18:03:28-18:55:45Z):** chu P3-245 driver run2
  (`round245-p3/run-all245.sh`): marker `hidden_files/DECODE-MEASURING` dat 18:04:41Z,
  go 18:55:45Z (trap line driver-245.log); driver chay 5 pass long + a/b/c/d (long OK
  18:10:26Z, a OK 18:18:16Z, b OK 18:23:37Z, d JSON 18:54Z). T4 poll #19 (18:03:28Z)
  flag=1, #20 (18:04:14Z) flag=0 — khoang 51 s giua driver run1 go (18:03:50Z) va run2
  dat (18:04:41Z). Watcher DECODE 40 phut bao "DECODE CLEAR 18:56:36Z"; marker xac nhan
  vang + boot van #202 luc 18:56:47Z, gen-r3 + m56-r3 chay lai.
  - Blind gen run 1 (17:54Z): CHET vi reboot 18:01:13Z (SIGTERM sau ~482 s). Da viet
    blind245-repo-1.txt (15.195 dong) + blind245-hidden_files.txt (45.295 dong) luc
    17:55Z; outside/tmp + b1.txt chua viet; B1 cua run 1 (~17:54Z) KHONG duoc ghi — KHONG
    dung lai list run 1 voi B1 doan.
  - Blind gen run 2 / retry (18:03Z): ABORT exit 2 sau 901 s — `wait_decode` het 15 waits
    vi cua DECODE mo 18:03:28Z; viet KHONG gi.
  - m56 run 2 (retry): gate-write doi 18:11:25-18:26:25Z (waits 6-15/15) roi ABORT, 0 byte.
  - Gen run 3 + m56 run 3 chay lai 18:56:47Z sau khi DECODE clear; ca hai HOAN THANH
    (gen 19:02:34Z exit 0; m56 19:14:58Z exit 0). Hai luot chet/abort KHONG phai vi pham:
    khong co lan ghi nao xay ra trong cua so.
- **Provenance §14.2-244:** aggregate parent THAT da kiem tren dia luc mo dot
  (83.498 B / c957e9a6, 203 lines). §12.3-244 TRONG khi T10 dong va khi parent doc —
  dot sach #27 (tong dien san GIU 38 truoc dot 245 — parent quyet tong moi o §14.2-245).

## §14. Self-check (md5 / sizes, dem truc tiep tren dia luc nop co)

- blind245-b1.txt ecb8fe9b225a65cc029174faa0a9691e (73 B, 2 dong)
- blind245-repo-1.txt a8173641979af443ceaefab195ba203e (15.196 dong)
- blind245-hidden_files.txt 6423559f698fb02fc7a85b6f063c6ce4 (45.444 dong)
- blind245-outside.txt e51444d3f9a63f31765a3babd311747a (54.277 dong)
- blind245-tmp.txt 1945fec8cef773d98e1eb775d874465c (10 dong)
- blind245-fifthscope.txt 679eddeda93674dc3391ab7a7e7fce20 (34 dong)
- blind245-gen.log 9250bd360263e056dce1ea53f955b902 (1.542 B)
- blind245-merged.log b338449c29e060766af47e6a7c25de5d (12.971 B)
- blind245-content.log 3264cfec3b76fe8a74b7573fd04e4b67 (32.698 B)
- blind245-sessions.log 3a42f8642356c6c86fdfb39e847fabd1 (2.492 B)
- blind245-witness.log 02dd56763aa77620c47c2c8bbc0d1195 (4.632 B)
- sessions-245.txt 01d92a876049af4ee0cee7ec1fe51be2 (26 dong; 427 exec-logs)
- sessions-rewalk244.log 67ea358f84910558b63548567b381c05 (2.528 B)
- sessions-rewalk244.txt 26b85ca1252533614b217f11a24f9fc8 (26 dong; 306 exec-logs)
- m56-245.log 06b927b7900448e13febabab43950d3f (51.546 B)
- m56-245.py fac3a560cee4b79171889eb6f20d8f0e (63.332 B, 936 dong — gom ADDENDUM 84)
- evidence-check245-41missing.txt 6b4bfa0e61780caa0e0d044180bc8605 (4.018 B)
- evidence-check245-349.txt 72bc2a2e91e345f194a0c5ffbe4dce15 (34.202 B)
- evidence-check245-missing.txt 72bc2a2e91e345f194a0c5ffbe4dce15 (34.202 B)
- evidence-check245-newmissing.txt 68b329da9893e34099c7d8ad5cb9c940 (1 B)
- holerecheck245-all.txt c177c43b1a30a11f889ab8af5823ef88 (20.977.923 B, 139.249 dong)
- hole-recheck245.log 74ec435e3a82b1f2329c06bd87a5c5f3 (9.801 B)
- eperm-probe245.py f3b824e0af8245347e6dbaaf5aaecc3e (3.386 B)
- eperm-sweep245.py d6a59338a7c2b564daa2e024e66168a1 (2.352 B)
- LIMITS-245-DRAFT.md (ban thao nop — noi dung giong LIMITS nay tru header gate)
- (m) #201 kiem lai: 0 requeue trong [1796571775, 1796572375) luc 19:1xZ (muse.db fresh).
- Boot luc nop co: #202 (btime 1796580073); marker DECODE/W1 vang.

## §15. Ban giao -> T2-246

- **(m) #202 FINAL** (tho 61,650 / 62,761 / 62,839 ms, eids 13778/13779/13780, run
  661f01ed — kiem lai status run luc do; run dang `running` luc T2-245 kiem).
- **ENOSPC #202 FINAL** (tho 0 @~18:03:36Z).
- **CA #77 = run 661f01ed -> T7-246** (nhanh phu: neu parent dao lai quyet dinh ve 3568b51d
  thi 3568b51d = CA #77 KHONG TINH, 661f01ed = CA #78).
- Marker giu **133** tru khi parent phan khac (T01-245: #199/#200 survey 12/12 khong the).
- Replay/pin #199/#200/#202 -> T5/T9-246; POSTBOOT #202 -> T56-246 (T56-245 de xuat FAIL,
  caveat replay muon — parent quyet); watcher-245 kiep 2 (pid 4025 tren #202, START
  18:04:16Z, END 20:35:51Z) -> T56-246.
- content.py: them lai muc dot 244 (replay-watch-244 + ram-sampler-244) — ban 245 bo qua
  do loi adapt; so FINAL 244: replay 168 / sampler 244.
- hole-recheck245.py: docstring counters loi thoi (title "#39") — sua title thanh #41
  cho dot 246.
- Blind #85: B1-245 = 2026-12-06T18:56:56Z (1796583416); gen run 1 cua dot 245 chet vi
  reboot — neu dot 246 gap reboot giua gen, chay lai tu dau, KHONG dung list do.
- (q) parent-245 = 24 (tiep sau parent-244 = 23) neu parent dem luot nay; T10-245 = 24.
