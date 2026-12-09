#!/usr/bin/env python3
"""Kiem offline B2 (T8-186) — log tong hop, chay check-fresh-233t8.py (V2).
Cac ca:
  B2-1  setup treo 150 s (summary "?" dong bang) -> TRIGGER @125s via=f
  B2-2  startPlaying treo 150 s (state cuoi dong bang, playing=true) -> TRIGGER @125s via=f
  B2-3  P6-wait treo 150 s + WATCHDOG-137 @60 s (ev treo) -> TRIGGER @125s via=wd
  B2-4  P6-wait seeking ket 150 s, KHONG watchdog (ev van tra ve) -> OK (gioi han (c'): seeking=true chan (f), khong wd -> khong trigger; P6 that toi da 90 s nen ca nay chi xay ra neu vong cho vuot cap)
  B2-5  P6 sach 90 s (playhead=30 dong bang, seeking=false) -> OK maxspan=90 (duoi nguong 120)
  B2-6  setup sach 60 s (0-5 s thuc te chi 0-1 dong; tong hop 60 s de kiem bien) -> OK
Ghi log tong hop vao round233-t8/planb-b2-*.log; in ket qua tung ca."""
import subprocess, os, sys

W = "/home/hatch/workspace/repo-1/hidden_files/round233-t8"
CF = os.path.join(W, "check-fresh-233t8.py")

# FAIL LOUD (F-225-T8-1, dot 226): thieu check-fresh = dung ngay.
if not os.path.isfile(CF):
    print(f"FAIL-LOUD-CHECK-FRESH-MISSING: {CF} khong ton tai — DUNG NGAY (F-225-T8-1)")
    sys.exit(2)

def hb_lines(tag, summary, start_s, end_s, step=5, t0="2026-11-24T18:00:00Z"):
    # tao dong HB128 voi elapsed tang dan; ts tang theo elapsed (mo phong thuc)
    import datetime
    base = datetime.datetime(2026, 11, 24, 18, 0, 0)
    out = []
    for e in range(start_s, end_s + 1, step):
        ts = (base + datetime.timedelta(seconds=e)).strftime("%Y-%m-%dT%H:%M:%SZ")
        out.append(f"[{ts}] [HB128] {tag} elapsed={e}s {summary}")
    return "\n".join(out) + "\n"

import re
TS_RE = re.compile(r"^\[(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z)\]")

def run_case(name, content):
    p = os.path.join(W, f"planb-b2-{name}.log")
    with open(p, "w") as f:
        f.write(content)
    # Tien le 209-213: chay check-fresh voi --now=last_ts --until=last_ts
    # (log tong hop ghi ngay 2026-11-24; chay voi now that thi V5 wallclock
    #  bat artefact vi log "cu" 5 ngay — khong phai FP that).
    last_ts = None
    for ln in content.splitlines():
        m = TS_RE.match(ln)
        if m:
            last_ts = m.group(1)
    args = ["python3", CF, p]
    if last_ts:
        args += ["--now", last_ts, "--until", last_ts]
    r = subprocess.run(args, capture_output=True, text=True)
    print(f"--- planb-b2-{name} last_ts={last_ts}")
    print(r.stdout.strip())
    return r.stdout.strip()

# B2-1: setup treo (dong HB dau o elapsed=5s nhu log that -> TRIGGER @125s)
run_case("setup-150s", hb_lines("setupProject setup", "playhead=? ct=?", 5, 125))
# B2-2: startPlaying treo (state cuoi: playhead=0 ct=0 paused=false seeking=false playing=true)
run_case("startplaying-150s", hb_lines("startPlaying start", "playhead=0 ct=0 paused=false seeking=false playing=true", 5, 125))
# B2-3: P6-wait treo + watchdog @60s
import datetime
base = datetime.datetime(2026, 11, 24, 18, 0, 0)
wd_ts = (base + datetime.timedelta(seconds=60)).strftime("%Y-%m-%dT%H:%M:%SZ")
content = hb_lines("P6-wait wait", "playhead=30 ct=29.5 paused=false seeking=true playing=true", 5, 125)
lines = content.split("\n")
# chen dong WATCHDOG-137 vao dung vi tri thoi gian (sau elapsed=60)
out = []
for ln in lines:
    out.append(ln)
    if "elapsed=60s" in ln:
        out.append(f"[{wd_ts}] WATCHDOG-137: evaluate im lang >60s tai P6-wait — chup chan doan (khong doi verdict)")
run_case("p6wait-150s-wd", "\n".join(out) + "\n")
# B2-4: P6 seeking ket, khong watchdog
run_case("p6wait-150s-nowd", hb_lines("P6-wait wait", "playhead=30 ct=29.5 paused=false seeking=true playing=true", 5, 155))
# B2-5: P6 sach 90 s
run_case("p6-clean-90s", hb_lines("P6-wait wait", "playhead=30 ct=29.9 paused=false seeking=false playing=true", 5, 90))
# B2-6: setup sach 60 s (bien an toan: tong hop dai hon thuc te rat nhieu)
run_case("setup-clean-60s", hb_lines("setupProject setup", "playhead=? ct=?", 5, 60))
# B2-7 (MOI dot 214 — dinh nghia vung B2 theo (g2)-213: sampleFor TINH vao B2):
# sampleFor P5-phaseB-long treo 150 s, dong bang o playhead=3.333 ct=3.335
# (trang thai that ket #34 dot 213: dong HB128 thu 2 tro di seeking=false) -> TRIGGER @125s via=f
run_case("samplefor-150s", hb_lines("sampleFor P5-phaseB-long", "playhead=3.333 ct=3.335 paused=false seeking=false playing=true", 5, 125))
# B2-8 (MOI dot 214 — ket #35 that: waitForPlaySync P3 treo, playhead=0.633
# ct=0.233 dong bang; WATCHDOG-137 @60s nhu that -> TRIGGER @125s via=wd)
import datetime as _dt
_base = _dt.datetime(2026, 11, 24, 18, 0, 0)
_wd_ts = (_base + _dt.timedelta(seconds=60)).strftime("%Y-%m-%dT%H:%M:%SZ")
_c8 = hb_lines("waitForPlaySync P3", "playhead=0.633 ct=0.233 paused=false seeking=true playing=true", 5, 125)
_out = []
for _ln in _c8.split("\n"):
    _out.append(_ln)
    if "elapsed=60s" in _ln:
        _out.append(f"[{_wd_ts}] WATCHDOG-137: evaluate im lang >60s tai waitForPlaySync-P3 — chup chan doan (khong doi verdict)")
run_case("waitforplaysync-150s-wd", "\n".join(_out) + "\n")
print("XONG kiem offline B2")
