#!/bin/bash
# check-files-228.sh — KIEM TRA FILE BAT BUOC truoc moi attempt (quyet dot 158).
#   Doi 2 attempt loi setup vi quen copy file. Kiem: ton tai + md5 dung cho
#   probe/b.json/vite config; script chay ton tai; lock v2 + postboot-check
#   ton tai; preview.tsx md5 == tree-md5.txt; media ton tai.
# Dung: check-files-228.sh [TAG]  (chi goi tu poll-wait-t4-228.sh truoc run-attempt)
# Tra 0 neu du file, 1 neu thieu/sai (poller DUNG, KHONG tieu ngan sach).
set -u
TAG="${1:-setup}"
W=~/workspace/goals/capcut-clone-video-editor/hidden_files/round228-t4
R=~/workspace/repo-1
FAIL=0
chk() { # chk <path> [md5]
  if [ ! -f "$1" ]; then echo "CHECK-FILES $TAG THIEU: $1"; FAIL=1; return; fi
  if [ -n "${2:-}" ]; then
    _M=$(md5sum "$1" | cut -c1-8)
    if [ "$_M" != "$2" ]; then echo "CHECK-FILES $TAG SAI MD5: $1 (co $_M, can $2)"; FAIL=1; return; fi
  fi
  echo "CHECK-FILES $TAG OK: $1"
}
chk "$W/probe121t3-ghost-k7.webkit.mjs" 4291e539
chk "$W/b.json" 078938cf
chk "$W/vite.t4-temp.config.mjs" e3e874e1
chk "$W/t4-attempt-inner.sh"
chk "$W/run-attempt-228.sh"
chk "$W/run-analyzers-228.sh"
chk "$W/check-classb-t4.sh"
chk "$W/poll-wait-t4-228.sh"
# F-226-T4-2 (dot 227, no (a)-227): 10 script analyzer BAT BUOC — ton tai + md5.
# Dot 226 check-files khong kiem analyzer nen analyzer thieu ma van DAT,
# poller retry fail-closed + phai khoi phuc hau kiem. Tu dot nay thieu/sai
# analyzer -> DUNG poller, KHONG tieu ngan sach.
chk "$W/analyze-t4-c2coverage.py" 98e44b60
chk "$W/analyze-t4-c2drawlog.py" 77379390
chk "$W/analyze-t4-labellag.py" e92e07fd
chk "$W/analyze-t4-lag5.py" 72b72ce2
chk "$W/analyze-t4-p1p3p7.py" 7affe3f2
chk "$W/analyze-t4-perpass.py" 1245071c
chk "$W/analyze-t4-skiplatest.py" 0a317020
chk "$W/analyze-t4-stall.py" a7c650a7
chk "$W/analyze-t4-tickcost.py" b575dfe5
chk "$W/analyze-t4-wallbands.py" 25865bfa
chk "$R/apps/web/scripts/vcut-vite-lock-v2.sh"
chk "$R/apps/web/scripts/vcut-webkit-postboot-check.sh"
chk "$R/apps/web/public/stripes-nonperiodic.mp4"
_T=$(cat "$W/tree-md5.txt" 2>/dev/null || echo "")
_M=$(md5sum "$R/apps/web/src/preview.tsx" | cut -c1-8)
if [ -z "$_T" ]; then echo "CHECK-FILES $TAG THIEU: tree-md5.txt"; FAIL=1
elif [ "$_M" != "$_T" ]; then echo "CHECK-FILES $TAG SAI MD5: preview.tsx (co $_M, can $_T)"; FAIL=1
else echo "CHECK-FILES $TAG OK: preview.tsx md5=$_M (== tree-md5.txt)"; fi
if [ "$FAIL" = 0 ]; then echo "CHECK-FILES $TAG: DU FILE, md5 dung — chay attempt duoc"; exit 0
else echo "CHECK-FILES $TAG: THAT BAI — DUNG, khong chay attempt"; exit 1; fi
