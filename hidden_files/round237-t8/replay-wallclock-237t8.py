#!/usr/bin/env python3
"""replay-wallclock-237t8.py — Kiem chung V5 (f''''') QUY TAC DONG HO TREO
truoc khi bat live (dieu kieu (j)-197).

V5 = V4 danh gia tren im lang MO (trailing silence) thay vi gap DA KHEP:
live, tai moi poll 10 s trong khi process pha con song, V5 trigger khi
now - dong timestamp CUOI CUNG >= 120 s (cung nguong V2/V4).

MO PHONG LIVE TREN LOG DONG (tinh):
  - Voi moi gap trong-log giua hai dong timestamp lien tiep co do dai >= 120 s:
    V5-live se trigger tai gap_start + 120 s (poll dau tien >= moc do, +<=10 s);
    V4-live chi thay gap khi dong moi khep lai (tai gap_end) — do tre cua V4
    = gap - 120 s. V5 va V4 cung tap trigger tren log dong; V5 thang o
    THOI DIEM phat hien live.
  - Tail (sau dong timestamp cuoi): V5 chi FP neu process con song >= 120 s
    sau dong cuoi ma khong ghi gi. Do bang tail_mtime = mtime(file) - last_ts
    (lan ghi cuoi; script harness ghi dong cuoi roi thoat ngay — bang chung:
    log sach 197: mtime-last_ts ~0,3-0,7 s; driver end - last_ts <= 8 s).
    Clean log co tail_mtime >= 120 s se bi danh dau FP TIEM NANG.
  - Hoi quy V2/V4: goi check-fresh-237t8.py voi --now/--until = last_ts
    (V5 silence=0, khong the fire) tren toan corpus, doi chieu tung dong
    voi check-fresh-197t8.py (ban cu) — phai KHOP HET.

TIEU CHI DAT (truoc khi bat live):
  - V5 bat 4/4 ket mu (179/180/192/197) tai gap_start+120 s.
  - V5 KHONG fire tren 6/6 ket lop V2 (HB128 van chay trong luc ket).
  - 0 FP tren 42 log sach duy nhat (md5).
  - V2/V4 hoi quy: output moi == cu tren toan corpus.
Sau khi bat live (dot 198): corpus them ket #31 (198-ket-84l10, lop mu)
— tieu chi cap nhat: V5 bat 5/5 ket mu, 0 FP tren 44 log sach duy nhat.

Chay: python3 replay-wallclock-237t8.py
Chi doc log goc, khong ghi/sua gi (ngoai stdout).
"""
import hashlib
import importlib.util
import os
import re
import subprocess
import sys
from datetime import datetime, timezone

HERE = os.path.dirname(os.path.abspath(__file__))
OLD_CF = "/home/hatch/workspace/repo-1/hidden_files/round197-t8/check-fresh-197t8.py"
NEW_CF = os.path.join(HERE, "check-fresh-237t8.py")

# FAIL LOUD (F-225-T8-7, dot 226 — cung goc F-225-T8-1: quen copy check-fresh):
# thieu file phu thuoc = dung ngay voi thong bao ro, KHONG chay roi ket luan
# sai "V5 CHUA DAT" nhu lan chay dau dot 225.
for _need in (os.path.join(HERE, "replay-f-fix-237t8.py"), NEW_CF, OLD_CF):
    if not os.path.isfile(_need):
        print(f"FAIL-LOUD-CHECK-FRESH-MISSING: {_need} khong ton tai — DUNG NGAY (F-225-T8-7)")
        sys.exit(2)

_spec = importlib.util.spec_from_file_location(
    "rff198", os.path.join(HERE, "replay-f-fix-237t8.py"))
_rff = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_rff)
LOGS = _rff.LOGS

TS_RE = re.compile(r"^\[(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z)\]")


def _pts(s):
    for fmt in ("%Y-%m-%dT%H:%M:%S.%fZ", "%Y-%m-%dT%H:%M:%SZ"):
        try:
            return datetime.strptime(s, fmt).replace(tzinfo=timezone.utc)
        except ValueError:
            continue
    return None


def md5(path):
    h = hashlib.md5()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def summary_end(path):
    """Thoi diem ket thuc pha theo driver summary cua cung round (nguon
    song ve hanh vi live), tra ve epoch hoac None neu khong tim thay.
    Log run-webkit-85m4.log -> dong '--- webkit 85m4 exit=.. end HH:MM:SSZ'
    trong smoke/run-webkit-summary.txt cung round (co ca attempt1 copy)."""
    m = re.search(r"run-(webkit|chromium)-(.+)\.log$", path)
    if not m:
        return None
    eng, tag = m.group(1), m.group(2)
    rnd = re.search(r"(round\d+-t8)", path)
    if not rnd:
        return None
    base = path[:path.index(rnd.group(1)) + len(rnd.group(1))]
    for cand in (f"{base}/smoke/run-webkit-summary.txt",
                 f"{base}/smoke/attempt1/run-webkit-summary.txt"):
        try:
            with open(cand, "r", errors="replace") as f:
                for ln in f:
                    mm = re.search(
                        rf"^--- {eng} {re.escape(tag)} exit=(\d+) end "
                        r"(\d\d):(\d\d):(\d\d)Z", ln)
                    if mm:
                        return (int(mm.group(1)),
                                (int(mm.group(2)), int(mm.group(3)),
                                 int(mm.group(4))))
        except FileNotFoundError:
            continue
    return None


def main():
    print("REPLAY V5 (f''''') WALL-CLOCK — T8 dot 203 (offline, chi doc log)")
    print("=" * 72)
    print("Ngưỡng V5 = 120 s (cùng V2/V4). Poll live 10 s -> detect thuc te")
    print("gap_start+120..+130 s.")
    print("Tail FP check (2 nguon): (1) summary-end - last_ts (nguon song,")
    print("uy tin nhat — driver ghi end ngay sau khi node thoat); (2) mtime")
    print("- last_ts (chi dung khi khong co summary; file copy co mtime gia")
    print("— vd log 182 la ban copy y het 181, mtime chech ~2h12m).")
    print()
    clean_md5 = {}
    clean_tail = {}   # md5 -> (tail_tot, ten, nguon) tot nhat (nho nhat)
    v5_fire_ket, v5_fire_sach, v5_miss_ket = [], [], []
    v2class_nofire = []
    max_clean_gap = 0
    worst_clean = None
    rows_out = []
    for name, path in LOGS.items():
        if not os.path.exists(path):
            rows_out.append(f"{name}: NO-FILE")
            continue
        tss = []
        with open(path, "r", errors="replace") as f:
            for ln in f:
                m = TS_RE.match(ln.rstrip("\n"))
                if m:
                    t = _pts(m.group(1))
                    if t is not None:
                        tss.append((t, m.group(1)))
        if len(tss) < 2:
            rows_out.append(f"{name}: ts={len(tss)} (<2 — khong do duoc)")
            continue
        gaps = []
        for i in range(len(tss) - 1):
            g = (tss[i + 1][0] - tss[i][0]).total_seconds()
            gaps.append((g, tss[i][1], tss[i + 1][1]))
        maxgap, gs, ge = max(gaps)
        # Tail: uu tien summary-end (nguon song); fallback mtime.
        tail, tail_src = None, "?"
        se = summary_end(path)
        if se is not None:
            ec, (hh, mm, ss) = se
            end = tss[-1][0].replace(hour=hh, minute=mm, second=ss,
                                     microsecond=0)
            # Summary 'end' tron xuong giay — co the nho hon last_ts < 1 s
            # (vd end 09:31:22Z vs last_ts 09:31:22.483Z): CHI cong 1 ngay
            # khi lech am > 3600 s (qua nua dem that), khong cong theo
            # lech am duoi giay (F-198-T8-1 — loi ghep ngay ban dau).
            from datetime import timedelta
            if (end - tss[-1][0]).total_seconds() < -3600:
                end += timedelta(days=1)
            tail = (end - tss[-1][0]).total_seconds()
            if tail < 0:
                tail = 0.0  # cung giay — tail ~0
            tail_src = f"summary-end exit={ec}"
        else:
            tail = os.path.getmtime(path) - tss[-1][0].timestamp()
            tail_src = "mtime (khong summary)"
        is_ket = "ket" in name
        is_sach = "sach" in name
        v5 = None
        for g, s, e in gaps:
            if g >= 120:
                v5 = (g, s, e)
                break
        if is_sach:
            h = md5(path)
            clean_md5.setdefault(h, []).append(name)
            if h not in clean_tail or tail < clean_tail[h][0]:
                clean_tail[h] = (tail, name, tail_src)
            if maxgap > max_clean_gap:
                max_clean_gap = maxgap
                worst_clean = (name, maxgap, gs, ge)
            if v5 or tail >= 120:
                v5_fire_sach.append((name, tail, tail_src))
        if is_ket:
            if v5:
                v5_fire_ket.append((name, v5))
            else:
                v5_miss_ket.append(name)
                v2class_nofire.append(name)
        flag = ""
        if v5:
            from datetime import timedelta
            ds = (_pts(v5[1]) + timedelta(seconds=120)).strftime(
                "%Y-%m-%dT%H:%M:%SZ")
            gain = int(v5[0] - 120)
            flag = (f"V5 FIRE gap={int(v5[0])}s detect_at~{ds} "
                    f"(som hon V4-live {gain}s)")
        elif tail >= 120:
            flag = f"TAIL FP TIEM NANG tail={tail:.1f}s ({tail_src})"
        rows_out.append(
            f"{name}: ts={len(tss)} maxgap={int(maxgap)}s "
            f"tail={tail:.1f}s [{tail_src}] {flag or 'khong fire'}")
    for r in rows_out:
        print("  " + r)
    print()
    print("=" * 72)
    print("DANH GIA V5:")
    print(f"  Ket mu (179/180/192/197/198): V5 bat {len(v5_fire_ket)}/5 "
          f"({', '.join(n for n, _ in v5_fire_ket) or 'KHONG'})")
    for n, v in v5_fire_ket:
        from datetime import timedelta
        ds = (_pts(v[1]) + timedelta(seconds=120)).strftime(
            "%Y-%m-%dT%H:%M:%SZ")
        print(f"    {n}: gap {int(v[0])}s {v[1]}..{v[2]} "
              f"detect_at~{ds} (V4-live chi thay luc gap khep {v[2]} — "
              f"V5 som hon {int(v[0] - 120)}s)")
    # F-203-T8-4: lop V2 (ket dong bang co HB128 chay) tinh DONG theo corpus
    # (tong ket tru 5 ket mu), khong hardcode 6 — dot 203 them 203-ket-84l10
    # lam tong lop V2 6 -> 7, ban cu in "7/6" + ket luan CHUA DAT sai.
    silent_class = ["179-ket-85m4", "180-ket-86n2-std", "192-ket-84l10",
                    "197-ket-85m4", "198-ket-84l10"]
    n_v2class = len([n for n in LOGS if "ket" in n and n not in silent_class])
    print(f"  Ket lop V2 (HB128 chay): V5 khong fire {len(v2class_nofire)}/{n_v2class} "
          f"({', '.join(v2class_nofire) or 'KHONG'}) — dung thiet ke")
    print(f"  Log sach duy nhat (md5): {len(clean_md5)} "
          f"(tong entry sach: {sum(len(v) for v in clean_md5.values())})")
    # FP tren tap duy nhat: tail tot nhat theo md5 (ban goc, khong phai copy)
    uniq_fp = [(t[1], t[0], t[2]) for t in clean_tail.values() if t[0] >= 120]
    print(f"  V5 FP tren log sach (entry): {len(v5_fire_sach)} "
          f"({', '.join(n for n, _, _ in v5_fire_sach) or '0'})")
    print(f"  V5 FP tren log sach DUY NHAT (md5, tail tot nhat): {len(uniq_fp)} "
          f"({', '.join(f'{n} tail={t:.1f}s [{s}]' for n, t, s in uniq_fp) or '0'})")
    max_clean_tail = max((t[0] for t in clean_tail.values()), default=0.0)
    worst_tail = max(clean_tail.values(), key=lambda t: t[0],
                     default=(0.0, "?", "?"))
    print(f"  Max gap trong-log sach: {int(max_clean_gap)}s {worst_clean} "
          f"(bien den nguong 120 s: {int(120 - max_clean_gap)}s)")
    print(f"  Max tail sach DUY NHAT: {max_clean_tail:.1f}s "
          f"({worst_tail[1]} [{worst_tail[2]}]; "
          f"bien den nguong 120 s: {120 - max_clean_tail:.1f}s)")
    dup = {h: v for h, v in clean_md5.items() if len(v) > 1}
    print(f"  Cap md5 trung sach: {len(dup)} "
          f"({'; '.join('/'.join(v) for v in dup.values()) or 'khong'})")
    ok_v5 = (len(v5_fire_ket) == 5 and not uniq_fp
             and len(v2class_nofire) == n_v2class)
    print(f"  V5: {'DAT — DU DIEU KIEN BAT LIVE' if ok_v5 else 'KHONG DAT — CHUA BAT LIVE'}")
    print()
    print("=" * 72)
    print("HOI QUY V2/V4 (check-fresh-237t8.py vs 197t8.py, --now/--until=last_ts):")
    mismatch, checked = [], 0
    for name, path in LOGS.items():
        if not os.path.exists(path):
            continue
        tss = []
        with open(path, "r", errors="replace") as f:
            for ln in f:
                m = TS_RE.match(ln.rstrip("\n"))
                if m:
                    tss.append(m.group(1))
        if not tss:
            continue
        last = tss[-1]
        old = subprocess.run([sys.executable, OLD_CF, path],
                             capture_output=True, text=True).stdout.strip()
        new = subprocess.run(
            [sys.executable, NEW_CF, path, "--now", last, "--until", last],
            capture_output=True, text=True).stdout.strip()
        checked += 1
        if old != new:
            mismatch.append((name, old, new))
    print(f"  Da doi chieu {checked} log: "
          f"{'KHOP HET' if not mismatch else f'LECH {len(mismatch)}'}")
    for name, old, new in mismatch:
        print(f"    {name}:\n      cu : {old}\n      moi: {new}")
    print()
    print("=" * 72)
    print("KET LUAN: "
          + ("V5 DAT — bat live o driver dot 198 (V2/V4 khong doi)."
             if ok_v5 and not mismatch else
             "V5 CHUA DAT — KHONG bat live; giu V2/V4."))


if __name__ == "__main__":
    main()
