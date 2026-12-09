#!/bin/bash
# T10-220 shell crosscheck: entries/paths/new only (batches = #rounds in shell, NOT #files — python is authoritative for batches).
LOOP=~/workspace/repo-1-push/paths-loop
norm() { sed 's|^/home/hatch/workspace/repo-1/||'; }
echo "== round 220 =="
cat $LOOP/phase9-round220-*.txt | tr '\0' '\n' | grep -v '^$' | norm | sort > /tmp/x220-r220.txt
echo "entries: $(wc -l < /tmp/x220-r220.txt)  paths: $(sort -u /tmp/x220-r220.txt | wc -l)"
echo "== global first-seen: new in 220 =="
cat $LOOP/phase9-round*.txt | tr '\0' '\n' | grep -v '^$' | norm | sort -u > /tmp/x220-all.txt
# files before round 220
cat $LOOP/phase9-round*.txt | tr '\0' '\n' | grep -v '^$' | norm > /tmp/x220-tmp.txt
ls $LOOP/phase9-round*.txt | grep -v 'round220-' | xargs cat | tr '\0' '\n' | grep -v '^$' | norm | sort -u > /tmp/x220-pre220.txt
comm -23 <(sort -u /tmp/x220-r220.txt) /tmp/x220-pre220.txt | wc -l
echo "== recheck 111-219 =="
ls $LOOP/phase9-round*.txt | grep -E 'round(1[1-9][0-9]|2[01][0-9])-' | xargs cat | tr '\0' '\n' | grep -v '^$' | norm | sort > /tmp/x220-111219.txt
echo "entries: $(wc -l < /tmp/x220-111219.txt)  paths: $(sort -u /tmp/x220-111219.txt | wc -l)"
ls $LOOP/phase9-round*.txt | grep -E 'round(1[0-9][0-9]|20[0-9]|21[0-8])-' | xargs cat | tr '\0' '\n' | grep -v '^$' | norm | sort -u > /tmp/x220-pre111.txt
comm -23 <(sort -u /tmp/x220-111219.txt) /tmp/x220-pre111.txt | wc -l
echo "(shell new-in-window above = paths first seen in 111-219)"
