#!/usr/bin/env python3
"""T10-221 independent count, v3 method (lesson round 219 + parent ff219):
normalize by stripping prefix /home/hatch/workspace/repo-1/; global
first-seen (pass 1 over ALL files); count per FILE (batches = #files,
entries = sum per file)."""
import glob, os, re
LOOP = os.path.expanduser("~/workspace/repo-1-push/paths-loop")
PREFIX = "/home/hatch/workspace/repo-1/"
def read_paths(fn):
    out = []
    for p in open(fn, "rb").read().split(b"\x00"):
        if not p: continue
        s = p.decode("utf-8").strip()
        if s.startswith(PREFIX): s = s[len(PREFIX):]
        out.append(s)
    return out
allfiles = []
for fn in glob.glob(os.path.join(LOOP, "phase9-round*.txt")):
    m = re.search(r"round(\d+)", os.path.basename(fn))
    if not m: continue
    allfiles.append((int(m.group(1)), fn))
allfiles.sort()
filepaths = {fn: read_paths(fn) for _, fn in allfiles}
firstseen = {}
for r, fn in allfiles:
    for p in filepaths[fn]:
        if p not in firstseen: firstseen[p] = r
def counts(lo, hi):
    fs = [(r, fn) for r, fn in allfiles if lo <= r <= hi]
    batches = len(fs)
    entries = sum(len(filepaths[fn]) for _, fn in fs)
    allp = set()
    for _, fn in fs: allp.update(filepaths[fn])
    newp = {p for p in allp if lo <= firstseen[p] <= hi}
    return batches, entries, len(allp), len(newp)
print("round 221:", counts(221, 221))
print("recheck 111-220:", counts(111, 220))
print("cumulative 111-221:", counts(111, 221))
print("pending push 204-221:", counts(204, 221))
print("pending push 204-220:", counts(204, 220))
print("total 1-221:", counts(1, 221))
print("total 1-220:", counts(1, 220))
print("round 221 non-new:", sorted({(p, firstseen[p]) for p in set().union(*[filepaths[fn] for r, fn in allfiles if r == 221]) if firstseen[p] < 221}))
print("round 221 per-file:", sorted((os.path.basename(fn), len(filepaths[fn])) for r, fn in allfiles if r == 221))
print("rounds present:", min(r for r, _ in allfiles), "-", max(r for r, _ in allfiles))
