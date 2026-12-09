#!/usr/bin/env python3
"""extract-237t8.py — Trich so lieu T8-156 tu log goc (khong go tay).
In ra khoi FACTS de dien vao LIMITS; moi gia tri deu doc tu file goc.
"""
import json, glob, hashlib, os, re, subprocess

W = "/home/hatch/workspace/repo-1/hidden_files/round237-t8"
REPO = "/home/hatch/workspace/repo-1"
SUM_W = f"{W}/smoke/run-webkit-summary.txt"
SUM_C = f"{W}/smoke/run-chromium-summary.txt"  # F-211-T8-1: dot 211 chay DU driver WebKit + Chromium — doc CA 2 summary (210 chi chay makeup Chromium nen SUM 1 file)
O8LOG = f"{W}/o8-237t8.log"
WAIT = f"{W}/smoke/wait-gate-237t8.log"
WAIT1 = f"{W}/smoke/wait-gate-237t8-bootf81f02ed.log"  # log waiter lan 1 (chi co neu reboot giua phien — sao luu truoc khi khoi dong lai waiter; F-155-T8-6: sua ngay khi copy; boot hien tai f81f02ed (#188))
RAMLOGS = [f"{W}/smoke/ram-237t8-webkit.log", f"{W}/smoke/ram-237t8-chromium.log"]  # F-204-T8-1: tach ram log theo driver (sua F-203-T8-2 ghi de)

def sh(cmd):
    return subprocess.run(cmd, shell=True, capture_output=True, text=True).stdout.strip()

summary = open(SUM_W).read() + "\n" + open(SUM_C).read() if os.path.exists(SUM_W) and os.path.exists(SUM_C) else open(SUM_W).read() if os.path.exists(SUM_W) else open(SUM_C).read()
o8log = open(O8LOG).read() if os.path.exists(O8LOG) else ""  # T8-201 KHONG chay O8 (T01 chay) — file vang thi bo qua muc O8

def phase_line(engine, phase):
    m = re.search(rf"--- {engine} {phase} exit=(\d+) end (\S+) live_diags=(\d+) ---", summary)
    return m.groups() if m else (None, None, None)
def phase_start(engine, phase):
    m = re.search(rf"=== {engine} {phase} start (\S+) ===", summary)
    return m.group(1) if m else "?"
print("== HARNESS (tu summary) ==")
for eng in ["webkit", "chromium"]:
    for ph in ["84l10", "85m4", "86n2-hb128"]:  # F-181-T8-3 DA SUA: log 86n2 that la 86n2-hb128 (khong phai 86n2)
        ex, end, ld = phase_line(eng, ph)
        print(f"{eng} {ph}: start={phase_start(eng, ph)} exit={ex} end={end} live_diags={ld}")
m = re.search(r"=== ALL DONE.*$", summary, re.M)
print("ALLDONE:", m.group(0) if m else "KHONG CO")

print("== REPORT JSON (ok/finishedAt) ==")
for p in sorted(glob.glob(f"{W}/*-scratch/*report*.json") + glob.glob(f"{W}/*-scratch-chromium/*report*.json")):
    d = json.load(open(p))
    print(os.path.basename(os.path.dirname(p)), os.path.basename(p), "ok =", d.get("ok"), "finishedAt =", d.get("finishedAt"))

print("== O8 JSON stamped ==")
for p in sorted(glob.glob(f"{W}/o8-webkit/o8w-clicktest-report-2026-*.json") + glob.glob(f"{W}/o8-chromium/o8-clicktest-report-2026-*.json")):
    d = json.load(open(p))
    res = d.get("results", [])
    oks = sum(1 for r in res if isinstance(r, dict) and r.get("ok") is True)
    print(os.path.basename(p), "n =", len(res), "ok_true =", oks, "run =", d.get("run"))

print("== O8 log (S1 + loi) ==")
for pat in ["PASS: S1", "FAIL: S1", "HARNESS LỖI", "Target crashed", "WATCHDOG-137"]:
    print(pat, "->", len(re.findall(pat, o8log)), "dòng")
m = re.search(r"O8 DONE .*", o8log)
print(m.group(0) if m else "KHONG CO O8 DONE (T8-201 khong chay O8 — xem log T01)")

print("== SAMPLER (ram-237t8-webkit.log + ram-237t8-chromium.log) ==")
ball, avail, rows = [], [], []
for _rl in RAMLOGS:
    if not os.path.exists(_rl):
        print(f"(vang: {_rl})"); continue
    print(f"(doc {_rl})")
    for ln in open(_rl):
        mb = re.search(r"balloon_kb=(\d+)", ln)
        ma = re.search(r"avail=(\d+)MB", ln)
        if mb: ball.append(int(mb.group(1)))
        if ma: avail.append(int(ma.group(1)))
        if mb or ma: rows.append(ln.strip())
CEIL = 6443824
print(f"n={len(ball)} pinned={sum(1 for b in ball if b >= CEIL)} min={min(ball)} max={max(ball)} ({max(ball)/CEIL*100:.1f}% tran) mean={int(sum(ball)/len(ball))}")
print(f"avail min={min(avail)}MB max={max(avail)}MB")
for ln in rows:
    if f"avail={min(avail)}MB" in ln: print("avail-min:", ln)
    if f"balloon_kb={max(ball)}" in ln: print("balloon-max:", ln)

print("== WATCHDOG / LIVE-DIAG / KET (summary + log PHA KET — F-157-T8-7: khong hard-code 85m4) ==")
print("WATCHDOG-137 trong summary:", len(re.findall(r"WATCHDOG-137", summary)))
print("LIVE-DIAG-189 trong summary:", len(re.findall(r"LIVE-DIAG-189", summary)))
print("FRESH-CONTENT-189 trong summary:", len(re.findall(r"FRESH-CONTENT-189", summary)))
for ph in ["84l10", "85m4", "86n2-hb128"]:  # F-181-T8-3 DA SUA (xem tren)
    # T8-201: 1 boot — log truc tiep smoke/run-webkit-*.log / run-chromium-*.log;
    # neu reboot giua phien thi log boot cu nam trong smoke/archive-201-*/ (fallback)
    _cands = [f"{W}/smoke/run-webkit-{ph}.log", f"{W}/smoke/run-chromium-{ph}.log"] + sorted(glob.glob(f"{W}/smoke/archive-201-*/run-webkit-{ph}*.log"))
    _p = next((c for c in _cands if os.path.exists(c)), None)
    if _p is None:
        print(f"log {ph}: KHONG CO FILE (pha chua chay)")
        continue
    print(f"log {ph}: {_p}")
    lg = open(_p).read()
    n = len(re.findall(r"WATCHDOG-137", lg))
    print(f"WATCHDOG-137 trong log {ph}:", n)
    if n:
        print("probe TIMEOUT 30s:", "probe-1+1 TIMEOUT 30s" in lg)
        print("dong cuoi P1 truoc watchdog:", [l for l in lg.split("\n") if "P1: element" in l])
print("stall dirs:", sorted(os.path.basename(p) for p in glob.glob(f"{W}/smoke/stall-*")))

print("== MD5 cay luc dong ==")
FILES = ["apps/web/src/preview.tsx", "apps/web/src/media.ts", "apps/web/vite.config.ts",
         "apps/web/scripts/clicktest-84l10-webkit-loop-w1.mjs",
         "apps/web/scripts/clicktest-85m4-webkit-w7-hb128.mjs",
         "apps/web/scripts/clicktest-86n2-webkit-w7.mjs",
         "apps/web/scripts/clicktest-86n2-webkit-w7-hb128.mjs",
         "apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs",
         "apps/web/scripts/clicktest-87o8-mask-track-headed.mjs"]
for f in FILES:
    h = hashlib.md5(open(f"{REPO}/{f}", "rb").read()).hexdigest()[:8]
    print(f, h)

print("== WAITER (glob TAT CA log waiter — F-156-T8-4: khong hard-code 2 file) ==")
import glob as _glob
_wait_logs = sorted(set(_glob.glob(f"{W}/smoke/wait-gate-237t8*.log") + [WAIT, WAIT1]))
for wl in _wait_logs:
    if not os.path.exists(wl):
        print(os.path.basename(wl), "KHONG TON TAI (khong co waiter lan 1 — khong reboot giua phien)")
        continue
    t = open(wl).read()
    print(os.path.basename(wl), "polls:", len(re.findall(r"poll \d+", t)),
          "| GATE-FOUND:", "GATE-FOUND" in t, "| WAIT-DEADLINE:", "WAIT-DEADLINE" in t,
          "| REBOOT:", "REBOOT" in t)
    for l in t.split("\n"):
        if "GATE-FOUND" in l or "WAIT-DEADLINE" in l or "REBOOT" in l:
            print("  ", l)
_wt = open(WAIT).read().split("\n") if os.path.exists(WAIT) else []
print("wait log boot moi, GATE-FOUND line (F-158-T8-3(c): pattern cu 't4=1' sai — dong GATE-FOUND ghi 't4=OK'):",
      next((l for l in _wt if "GATE-FOUND" in l), "KHONG CO"))
print("wait log boot moi, postboot=1 so dong:",
      len([l for l in _wt if "postboot=1" in l]))

print("== CLEANUP (luc chay script) ==")
print("boot:", sh("cat /proc/sys/kernel/random/boot_id")[:8], "| btime:", sh("awk '/^btime/{print $2}' /proc/stat"))
print("ps sot T8 (Xvfb :199/MiniBrowser/WebKitWebProcess + clicktest T8 — F-191-T8-3: khong grep rong 'chromium'):",
      sh("ps aux | grep -E 'Xvfb :199|MiniBrowser|WebKitWebProcess' | grep -v grep | wc -l"),
      "| clicktest T8:", sh("ps aux | grep clicktest-8 | grep -v grep | grep -v extract-237t8 | wc -l"))
print("X11 files:", sh("ls /tmp/.X11-unix/ 2>/dev/null | wc -l"), "| X11 list:", sh("ls /tmp/.X11-unix/ 2>/dev/null"))
print("lock:", sh(f"bash {REPO}/apps/web/scripts/vcut-vite-lock-v2.sh status 2>&1 | head -2"))
print("symlink repo:", sh("readlink ~/workspace/repo-1/apps/web/scripts/t8-diag-stall.sh"))
print("symlink hidden-root:", sh("readlink ~/workspace/goals/capcut-clone-video-editor/hidden_files/t8-diag-stall.sh"))
_rnd = int(os.path.basename(W).split("-")[0].replace("round", ""))
print(f"ovsize LIMITS {_rnd-1} = dot truoc (nhan DONG theo so dot hien tai — F-191-T8-2):", sh(f"stat -c%s ~/workspace/repo-1/docs/PHASE9_ROUND{_rnd-1}_T8_LIMITS.md 2>/dev/null || echo MISSING"))
print("file size 86n2:", sh("stat -c%s ~/workspace/repo-1/apps/web/scripts/clicktest-86n2-webkit-w7.mjs"), "| 86n2-hb128:", sh("stat -c%s ~/workspace/repo-1/apps/web/scripts/clicktest-86n2-webkit-w7-hb128.mjs"),
      "| 84l10:", sh("stat -c%s ~/workspace/repo-1/apps/web/scripts/clicktest-84l10-webkit-loop-w1.mjs"),
      "| 85m4:", sh("stat -c%s ~/workspace/repo-1/apps/web/scripts/clicktest-85m4-webkit-w7-hb128.mjs"))
