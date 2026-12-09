#!/usr/bin/env python3
"""spike-report-232.py — bao spike load1 theo nguong dung b2watch >= 3,0
(no (h)-225 / (r)(4)-225: T4-228 bao spike voi nguong dung 3,0 + neu ro
tung spike co roi vao cua do cua attempt nao khong).

Doc cho moi TAG (attemptN-<boot8>):
  - load-mid-t4-<TAG>.log (sampler 2s, dong 'boot=<boot8> <ISO> load=L1 L5 L15 ...')
  - chain-t4.log: 'probe-start <ISO>' (bat dau do tickCost),
    'inner-end <ISO>' (ket thuc probe), 'W1-ACTIVE xoa <ISO> tag=<TAG>'
  - run-webkit-t4-<TAG>.log: 'partial JSON da ghi: 20/20 pass' (JSON 20/20)
  - poll-t4.log: 'CUA YEN MO poll #N <ISO>' (mo cua W1, theo thu tu attempt)

Cua do (measurement window) = probe-start .. JSON 20/20 (20 pass do tickCost).
Cua lang (quiet) = JSON 20/20 .. inner-end (probe lang, F-225-T4-5).
Cua W1 = CUA YEN MO .. W1-ACTIVE xoa.
Phan loai moi spike >= 3,0: IN-PROBE / IN-QUIET / IN-W1-ONLY / NGOAI-W1.
Nguong LOP B (B2) la load1 > 4 — spike >= 3,0 KHONG tu dong la vi pham LOP B;
chi ghi ro co spike nao vuot 4 (pham B2) hay roi vao cua do hay khong de
T10/parent dinh chinh verdict o dot dong 228 neu can.
Dung: spike-report-232.py [TAG ...]  (mac dinh: moi attempt-done-* trong round232-t4)
"""
import glob, os, re, sys, datetime

H = '/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files'
W = os.path.join(H, 'round232-t4')
THRESH = 3.0

def ep(s):
    return int(datetime.datetime.strptime(s, '%Y-%m-%dT%H:%M:%SZ').replace(tzinfo=datetime.timezone.utc).timestamp())

def find1(path, pat, group=1):
    try:
        for line in open(path, encoding='utf-8', errors='replace'):
            m = re.search(pat, line)
            if m:
                return m.group(group)
    except FileNotFoundError:
        return None
    return None

def find_nth(path, pat, n, group=1):
    # F-227-T4-3 FIX: probe-start/inner-end lap lai moi attempt trong
    # chain-t4.log — find1 lay lan DAU TIEN (cua att1) cho moi attempt la SAI.
    # Lay lan thu n (1-based) theo so attempt.
    try:
        hits = []
        for line in open(path, encoding='utf-8', errors='replace'):
            m = re.search(pat, line)
            if m:
                hits.append(m.group(group))
        return hits[n - 1] if 0 < n <= len(hits) else None
    except FileNotFoundError:
        return None

def w1_opens():
    opens = []
    try:
        for line in open(os.path.join(W, 'poll-t4.log'), encoding='utf-8', errors='replace'):
            m = re.search(r'CUA YEN MO poll #\d+ (\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z)', line)
            if m:
                opens.append(m.group(1))
    except FileNotFoundError:
        pass
    return opens

def report(tag):
    mid = os.path.join(W, f'load-mid-t4-{tag}.log')
    web = os.path.join(W, f'run-webkit-t4-{tag}.log')
    chain = os.path.join(W, 'chain-t4.log')
    attnum0 = int(re.match(r'attempt(\d+)', tag).group(1))
    probe_start = find_nth(chain, r'probe-start (\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z)', attnum0)
    inner_end = find_nth(chain, r'inner-end (\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z)', attnum0)
    json20 = find1(web, r'(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z) partial JSON .*: 20/20 pass')
    w1_close = find1(chain, r'W1-ACTIVE xoa (\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z) tag=' + re.escape(tag))
    # W1 open: attempt thu k (1-based) -> opens[k-1]
    attnum = int(re.match(r'attempt(\d+)', tag).group(1))
    opens = w1_opens()
    w1_open = opens[attnum - 1] if attnum - 1 < len(opens) else None
    print(f'== SPIKE-REPORT {tag} (nguong load1 >= {THRESH})')
    print(f'   cua W1: {w1_open} .. {w1_close}')
    print(f'   cua do (probe-start .. JSON 20/20): {probe_start} .. {json20}')
    print(f'   cua lang (JSON 20/20 .. inner-end): {json20} .. {inner_end}')
    samples = []
    try:
        for line in open(mid, encoding='utf-8', errors='replace'):
            m = re.match(r'boot=[0-9a-f]{8} (\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z) load=([0-9.]+) ([0-9.]+) ([0-9.]+)', line)
            if m:
                samples.append((m.group(1), float(m.group(2)), float(m.group(3))))
    except FileNotFoundError:
        print('   KHONG CO sampler file', mid)
        return
    spikes = [(t, l1) for (t, l1, l5) in samples if l1 >= THRESH]
    print(f'   sampler: n={len(samples)} mau; spike >= {THRESH}: {len(spikes)}; load1 max={max((l1 for _, l1, _ in samples), default="?")}')
    if not spikes:
        print('   0 spike — khong co mau nao >= 3,0 trong luot')
        return
    for t, l1 in spikes:
        cls = 'NGOAI-W1'
        if w1_open and w1_close and w1_open <= t <= w1_close:
            cls = 'IN-W1-ONLY'
            if probe_start and json20 and probe_start <= t <= json20:
                cls = 'IN-PROBE (cua do)'
            elif json20 and inner_end and json20 < t <= inner_end:
                cls = 'IN-QUIET (JSON 20/20 .. inner-end)'
        flag = '  <-- VUOT 4 (pham tieu chi B2)' if l1 > 4 else ''
        print(f'   spike {t} load1={l1} [{cls}]{flag}')
    in_probe = [x for x in spikes if x[0] and probe_start and json20 and probe_start <= x[0] <= json20]
    over4 = [x for x in spikes if x[1] > 4]
    print(f'   TONG KET {tag}: {len(spikes)} spike >= 3,0; trong cua do: {len(in_probe)}; vuot 4: {len(over4)}')
    if in_probe:
        print(f'   CANH BAO: {len(in_probe)} spike ROI VAO CUA DO — T10/parent xem co dinh chinh verdict LOP B khong')
    else:
        print('   Khong spike nao roi vao cua do — verdict LOP B theo classb giu nguyen')

if __name__ == '__main__':
    tags = sys.argv[1:]
    if not tags:
        tags = sorted(os.path.basename(p)[len('attempt-done-'):] for p in glob.glob(os.path.join(W, 'attempt-done-*')))
    if not tags:
        print('chua co attempt-done nao trong round232-t4')
        sys.exit(1)
    for t in tags:
        report(t)
