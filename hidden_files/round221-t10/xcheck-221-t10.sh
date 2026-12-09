#!/bin/bash
# T10-221 shell crosscheck: entries/paths/new only (batches = #rounds in shell, NOT #files — python is authoritative for batches).
LOOP=~/workspace/repo-1-push/paths-loop
norm() { sed 's|^/home/hatch/workspace/repo-1/||'; }
echo "== round 221 =="
cat $LOOP/phase9-round221-*.txt | tr '\0' '\n' | grep -v '^$' | norm | sort > /tmp/x221-r221.txt
echo "entries: $(wc -l < /tmp/x221-r221.txt)  paths: $(sort -u /tmp/x221-r221.txt | wc -l)"
echo "== global first-seen: new in 221 =="
ls $LOOP/phase9-round*.txt | grep -v 'round221-' | xargs cat | tr '\0' '\n' | grep -v '^$' | norm | sort -u > /tmp/x221-pre221.txt
comm -23 <(sort -u /tmp/x221-r221.txt) /tmp/x221-pre221.txt | wc -l
echo "== recheck 111-220 =="
ls $LOOP/phase9-round*.txt | grep -E 'round(1[1-9][0-9]|2[01][0-9]|220)-' | xargs cat | tr '\0' '\n' | grep -v '^$' | norm | sort > /tmp/x221-111220.txt
echo "entries: $(wc -l < /tmp/x221-111220.txt)  paths: $(sort -u /tmp/x221-111220.txt | wc -l)"
ls $LOOP/phase9-round*.txt | grep -E 'round(1[0-9][0-9]|20[0-9]|21[0-9])-' | grep -vE 'round(11[1-9]|1[2-9][0-9]|2[01][0-9]|220)-' | xargs cat | tr '\0' '\n' | grep -v '^$' | norm | sort -u > /tmp/x221-pre111.txt
comm -23 <(sort -u /tmp/x221-111220.txt) /tmp/x221-pre111.txt | wc -l
echo "(shell new-in-window above = paths first seen in 111-220)"
