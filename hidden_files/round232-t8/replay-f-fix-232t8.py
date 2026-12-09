#!/usr/bin/env python3
"""replay-f-fix-232t8.py — Đề xuất sửa điều kiện (f) của (1c') (c') — T8 đợt 185.

BỐI CẢNH (quyết (i) đợt 171 §12.3): (c') giữ nguyên diag-only, 0 FP,
NHƯNG bỏ lỡ 1 kẹt thật 85m4 đợt 171 vì điều kiện (f) chặn (toàn bộ run
đóng băng 163 dòng đều paused=true + seeking=true). KHÔNG sửa (f) đợt này
— T8-173 trình đề xuất thiết kế kèm bằng chứng replay, parent quyết đợt 172.

THIẾT KẾ HIỆN TẠI (c') — quyết (A') đợt 166 §12.3(i):
  trailing run HB128 cùng tag + cùng playhead + cùng ct, kết thúc ở dòng
  mới nhất; kích hoạt khi span >= 120 s VÀ run_len >= 3 VÀ (e)/(f) trên
  dòng mới nhất: (e) playing=true khi có (không có -> seeking=false);
  (f) paused=false và seeking=false khi các trường này có.

VẤN ĐỀ: run kẹt 171 có playing=true (thỏa (e)) nhưng paused=true +
seeking=true toàn run -> (f) chặn, 0 kích hoạt dù span 811 s (6,8x ngưỡng).
Seek kẹt 811 s KHÔNG phải seek bình thường: media element không bao giờ
xong seek + kênh evaluate đã chết (probe timeout 15:56:33Z).

CÁC PHƯƠNG ÁN ỨNG VIÊN (chỉ đánh giá offline — KHÔNG sửa driver):
  V0 = (c') hiện tại (đối chứng).
  V1 = (f'): miễn (f) khi run paused+seeking LIÊN TỤC >= T_seek giây
       (T thử 180/300/600): seek bình thường xong trong vài giây; seek kẹt
       hàng trăm giây là bệnh lý theo cấu trúc. (e) vẫn giữ.
  V2 = (f''): miễn (f) khi watchdog (i) ĐÃ kích hoạt cho cùng pha trước
       thời điểm dòng hiện tại (evaluate chết đã được xác nhận độc lập).
  V3 = (f'''): kênh riêng cho run seeking=true (bất kể paused): trigger
       khi run seeking liên tục có span >= 300 s (ngưỡng riêng, cao hơn
       ngưỡng chung 120 s).

TIÊU CHÍ ĐÁNH GIÁ (trên cùng bộ log):
  - PHẢI bắt được kẹt-164 (đã bắt được ở 125 s) và kẹt-171 (hiện bỏ lỡ).
  - PHẢI 0 false-positive trên 7 log sạch thật 163/165/166/167/168/169/170
    (+ log 172 sau harness).
  - Trigger càng sớm càng tốt trên kẹt-171, nhưng ngưỡng phải xa hành vi
    bình thường (biên an toàn đo bằng max span run seeking trên log sạch).

Chạy: python3 replay-f-fix-232t8.py
Chỉ đọc log gốc, không ghi/sửa gì.

ĐỢT 195 — V4 (f'''') QUY TẮC IM LẶNG — GIỮ LIVE (parent quyết (j)-194; bật live đợt 194 theo (j)-193):
xem check-fresh-232t8.py. Bằng chứng đợt 194: V4 bắt 3/3 kẹt mù (179/180/192), 0 FP trên
39 log sạch (37 duy nhất theo md5; max gap sạch 97 s, biên 23 s); V2+V4 = 8/8 kẹt, 0 FP.
Đính chính: 179-ket-85m4 CÓ 11 dòng HB128
(P1–P3) — "0 dòng HB128" trong các LIMITS trước là 0 dòng TRONG LÚC
KẸT P4, không phải toàn log; V4 bắt 179 qua gap im lặng 723 s (không
cần tiền đề 0-HB128).
"""
import os
import re

HF = "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files"

LOGS = {
    "164-ket-85m4": f"{HF}/round164-t8/smoke/run-webkit-85m4.log",
    "171-ket-85m4": f"{HF}/round171-t8/smoke/run-webkit-85m4.log",
    "163-sach-85m4": f"{HF}/round163-t8/smoke/run-webkit-85m4.log",
    "165-sach-85m4": f"{HF}/round165-t8/smoke/run-webkit-85m4.log",
    "166-sach-85m4": f"{HF}/round166-t8/smoke/run-webkit-85m4.log",
    "167-sach-85m4": f"{HF}/round167-t8/smoke/run-webkit-85m4.log",
    "168-sach-85m4": f"{HF}/round168-t8/smoke/run-webkit-85m4.log",
    "169-sach-85m4": f"{HF}/round169-t8/smoke/run-webkit-85m4.log",
    "170-sach-85m4": f"{HF}/round170-t8/smoke/run-webkit-85m4.log",
    "172-sach-85m4": f"{HF}/round172-t8/smoke/run-webkit-85m4.log",
    "173-sach-85m4": f"{HF}/round173-t8/smoke/run-webkit-85m4.log",
    "174-sach-85m4": f"{HF}/round174-t8/smoke/run-webkit-85m4.log",
    "175-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round175-t8/smoke/run-webkit-85m4.log",
    "176-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round176-t8/smoke/run-webkit-85m4.log",
    "177-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round177-t8/smoke/run-webkit-85m4.log",
    "178-ket-85m4": "/home/hatch/workspace/repo-1/hidden_files/round178-t8/smoke/run-webkit-85m4.log",
    "179-ket-85m4": "/home/hatch/workspace/repo-1/hidden_files/round179-t8/smoke/run-webkit-85m4.log",
    "180-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round180-t8/smoke/run-webkit-85m4.log",
    "180-ket-86n2-std": "/home/hatch/workspace/repo-1/hidden_files/round180-t8/smoke/run-webkit-86n2-std.log",
    "181-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round181-t8/smoke/run-webkit-85m4.log",
    "182-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round182-t8/smoke/run-webkit-85m4.log",
    "181-sach-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round181-t8/smoke/run-webkit-86n2-hb128.log",
    "182-sach-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round182-t8/smoke/run-webkit-86n2-hb128.log",
    "183-ket-85m4": "/home/hatch/workspace/repo-1/hidden_files/round183-t8/smoke/run-webkit-85m4.log",
    "183-sach-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round183-t8/smoke/run-webkit-86n2-hb128.log",
    "185-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round185-t8/smoke/run-webkit-85m4.log",
    "185-sach-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round185-t8/smoke/run-webkit-86n2-hb128.log",
    "186-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round186-t8/smoke/run-webkit-85m4.log",
    "186-sach-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round186-t8/smoke/run-webkit-86n2-hb128.log",
    "187-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round187-t8/smoke/run-webkit-85m4.log",
    "187-sach-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round187-t8/smoke/run-webkit-86n2-hb128.log",
    "188-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round188-t8/smoke/run-webkit-85m4.log",
    "188-ket-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round188-t8/smoke/run-webkit-86n2-hb128.log",
    "188-sach-86n2-chromium": "/home/hatch/workspace/repo-1/hidden_files/round188-t8/smoke/run-chromium-86n2-hb128.log",
    "189-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round189-t8/smoke/run-webkit-85m4.log",
    "189-sach-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round189-t8/smoke/run-webkit-86n2-hb128.log",
    "191-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round191-t8/smoke/run-webkit-85m4.log",
    "191-sach-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round191-t8/smoke/run-webkit-86n2-hb128.log",
    "192-ket-84l10": "/home/hatch/workspace/repo-1/hidden_files/round192-t8/smoke/run-webkit-84l10.log",
    "192-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round192-t8/smoke/run-webkit-85m4.log",
    "192-sach-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round192-t8/smoke/run-webkit-86n2-hb128.log",
    "193-sach-84l10": "/home/hatch/workspace/repo-1/hidden_files/round193-t8/smoke/run-webkit-84l10.log",
    "193-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round193-t8/smoke/run-webkit-85m4.log",
    "193-sach-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round193-t8/smoke/run-webkit-86n2-hb128.log",
    "194-sach-84l10": "/home/hatch/workspace/repo-1/hidden_files/round194-t8/smoke/run-webkit-84l10.log",
    "194-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round194-t8/smoke/run-webkit-85m4.log",
    "194-sach-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round194-t8/smoke/run-webkit-86n2-hb128.log",
    "195-sach-84l10": "/home/hatch/workspace/repo-1/hidden_files/round195-t8/smoke/run-webkit-84l10.log",
    "195-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round195-t8/smoke/run-webkit-85m4.log",
    "195-sach-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round195-t8/smoke/run-webkit-86n2-hb128.log",
    "196-sach-84l10": "/home/hatch/workspace/repo-1/hidden_files/round196-t8/smoke/archive-196-boot123/run-webkit-84l10-boot123.log",
    "196-ket-85m4": "/home/hatch/workspace/repo-1/hidden_files/round196-t8/smoke/archive-196-boot123/run-webkit-85m4-boot123-ket.log",
    "197-sach-84l10": "/home/hatch/workspace/repo-1/hidden_files/round197-t8/smoke/run-webkit-84l10.log",
    "197-ket-85m4": "/home/hatch/workspace/repo-1/hidden_files/round197-t8/smoke/run-webkit-85m4.log",
    "198-ket-84l10": "/home/hatch/workspace/repo-1/hidden_files/round198-t8/smoke/run-webkit-84l10.log",
    "198-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round198-t8/smoke/run-webkit-85m4.log",
    "198-sach-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round198-t8/smoke/run-webkit-86n2-hb128.log",
    "200-sach-84l10": "/home/hatch/workspace/repo-1/hidden_files/round200-t8/smoke/run-webkit-84l10.log",
    "200-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round200-t8/smoke/run-webkit-85m4.log",
    "200-sach-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round200-t8/smoke/run-webkit-86n2-hb128.log",
    "201-fail-84l10": "/home/hatch/workspace/repo-1/hidden_files/round201-t8/smoke/run-webkit-84l10.log",
    "201-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round201-t8/smoke/run-webkit-85m4.log",
    "201-sach-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round201-t8/smoke/run-webkit-86n2-hb128.log",
    "202-sach-84l10": "/home/hatch/workspace/repo-1/hidden_files/round202-t8/smoke/run-webkit-84l10.log",
    "202-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round202-t8/smoke/run-webkit-85m4.log",
    "202-sach-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round202-t8/smoke/run-webkit-86n2-hb128.log",
    "203-ket-84l10": "/home/hatch/workspace/repo-1/hidden_files/round203-t8/smoke/run-webkit-84l10.log",
    "203-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round203-t8/smoke/run-webkit-85m4.log",
    "204-ket-86n2-hb128": "/home/hatch/workspace/repo-1/hidden_files/round204-t8/smoke/run-webkit-86n2-hb128.log",
    "204-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round204-t8/smoke/run-webkit-85m4.log",
    "205-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round205-t8/smoke/run-webkit-85m4.log",
    "206-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round206-t8/smoke/run-webkit-85m4.log",
    "207-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round207-t8/smoke/run-webkit-85m4.log",
    "208-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round208-t8/smoke/run-webkit-85m4.log",
    "209-sach-85m4": "/home/hatch/workspace/repo-1/hidden_files/round209-t8/smoke/run-webkit-85m4.log",
    "213-ket-85m4": "/home/hatch/workspace/repo-1/hidden_files/round213-t8/smoke/run-webkit-85m4.log",
    "214-ket-85m4": "/home/hatch/workspace/repo-1/hidden_files/round214-t8/smoke/run-webkit-85m4.log",
}

LINE_RE = re.compile(
    r"^\[([0-9T:.Z-]+)\] \[HB128\] (\S+) (\S+) elapsed=(\d+)s\b(.*)$")
WD_RE = re.compile(r"^.*WATCHDOG-137.*$")


def parse(path):
    rows = []
    wd_ts = []  # timestamp các dòng WATCHDOG-137 (so sánh chuỗi ISO — cùng định dạng Z)
    with open(path, "r", errors="replace") as f:
        for ln in f:
            ln = ln.rstrip("\n")
            if "WATCHDOG-137" in ln:
                m = re.match(r"^\[([0-9T:.Z-]+)\]", ln)
                if m:
                    wd_ts.append(m.group(1))
                continue
            m = LINE_RE.match(ln)
            if not m:
                continue
            ts, kind, phase, elapsed, rest = m.groups()
            tag = kind + " " + phase
            ph = re.search(r"(?:lastPlayhead|playhead)=(\S+)", rest)
            ct = re.search(r"(?:lastCt|ct)=(\S+)", rest)
            playing = re.search(r"playing=(\S+)", rest)
            paused = re.search(r"paused=(\S+)", rest)
            seeking = re.search(r"seeking=(\S+)", rest)
            rows.append({
                "ts": ts, "tag": tag, "elapsed": int(elapsed),
                "playhead": ph.group(1) if ph else None,
                "ct": ct.group(1) if ct else None,
                "playing": playing.group(1) if playing else None,
                "paused": paused.group(1) if paused else None,
                "seeking": seeking.group(1) if seeking else None,
            })
    return rows, wd_ts


def cond_e(row):
    if row["playing"] is not None:
        return row["playing"] == "true"
    if row["seeking"] is not None:
        return row["seeking"] == "false"
    return True


def cond_f(row):
    if row["paused"] is not None and row["paused"] != "false":
        return False
    if row["seeking"] is not None and row["seeking"] != "false":
        return False
    return True


def run_bounds(rows, i):
    """Trả về (j, span, run_len) của trailing run cùng tag+playhead+ct
    kết thúc ở i; và (j2, span_seek) của trailing sub-run liên tục có
    paused=true + seeking=true (cùng tag+playhead+ct)."""
    r = rows[i]
    j = i
    while (j > 0 and rows[j - 1]["tag"] == r["tag"]
           and rows[j - 1]["playhead"] == r["playhead"]
           and rows[j - 1]["ct"] == r["ct"]):
        j -= 1
    span = r["elapsed"] - rows[j]["elapsed"]
    run_len = i - j + 1
    j2 = i
    if r["paused"] == "true" and r["seeking"] == "true":
        while (j2 > j and rows[j2 - 1]["paused"] == "true"
               and rows[j2 - 1]["seeking"] == "true"
               and rows[j2 - 1]["tag"] == r["tag"]
               and rows[j2 - 1]["playhead"] == r["playhead"]
               and rows[j2 - 1]["ct"] == r["ct"]):
            j2 -= 1
    span_seek = r["elapsed"] - rows[j2]["elapsed"] if (
        r["paused"] == "true" and r["seeking"] == "true") else 0
    return j, span, run_len, span_seek


def replay(rows, wd_ts, variant, t_seek=300):
    """Trả về dict trigger hoặc None. variant: V0/V1/V2/V3."""
    for i in range(len(rows)):
        r = rows[i]
        j, span, run_len, span_seek = run_bounds(rows, i)
        if span < 120 or run_len < 3:
            continue
        if not cond_e(r):
            continue
        fire = False
        why = ""
        if variant == "V0":
            fire = cond_f(r)
            why = "(f) hien tai"
        elif variant == "V1":
            fire = cond_f(r) or span_seek >= t_seek
            why = "(f) hoac run paused+seeking>=%ss" % t_seek
        elif variant == "V2":
            wd_before = any(w <= r["ts"] for w in wd_ts)
            fire = cond_f(r) or wd_before
            why = "(f) hoac watchdog-da-kich-hoat"
        elif variant == "V3":
            fire = cond_f(r) or span_seek >= 300
            why = "(f) hoac run seeking>=300s"
        if fire:
            return {"elapsed": r["elapsed"], "ts": r["ts"], "tag": r["tag"],
                    "playhead": r["playhead"], "ct": r["ct"], "span": span,
                    "run_len": run_len, "span_seek": span_seek, "why": why}
    return None


def max_seeking_span(rows):
    """Span lớn nhất của run liên tục paused=true+seeking=true (mọi tag)."""
    best = 0
    best_info = None
    for i in range(len(rows)):
        r = rows[i]
        if r["paused"] != "true" or r["seeking"] != "true":
            continue
        j = i
        while (j > 0 and rows[j - 1]["paused"] == "true"
               and rows[j - 1]["seeking"] == "true"
               and rows[j - 1]["tag"] == r["tag"]
               and rows[j - 1]["playhead"] == r["playhead"]
               and rows[j - 1]["ct"] == r["ct"]):
            j -= 1
        span = r["elapsed"] - rows[j]["elapsed"]
        if span > best:
            best = span
            best_info = (r["tag"], r["elapsed"], i - j + 1)
    return best, best_info


def max_run_span(rows):
    best = 0
    for i in range(len(rows)):
        _, span, _, _ = run_bounds(rows, i)
        if span > best:
            best = span
    return best


def state_histogram(rows):
    """Đếm tổ hợp (playing, paused, seeking) trên toàn log."""
    from collections import Counter
    c = Counter()
    for r in rows:
        c[(r["playing"], r["paused"], r["seeking"])] += 1
    return c


def max_silence_gap(path):
    """V4 (f''''): khoang im lang lon nhat giua hai dong timestamp ISO-Z
    lien tiep trong log (giay) + (gap_start, gap_end). Tra ve (gap, start, end)."""
    from datetime import datetime
    TS = re.compile(r"^\[(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z)\]")

    def pts(s):
        for fmt in ("%Y-%m-%dT%H:%M:%S.%fZ", "%Y-%m-%dT%H:%M:%SZ"):
            try:
                return datetime.strptime(s, fmt)
            except ValueError:
                continue
        return None

    tss = []
    with open(path, "r", errors="replace") as f:
        for ln in f:
            m = TS.match(ln.rstrip("\n"))
            if m:
                t = pts(m.group(1))
                if t is not None:
                    tss.append((t, m.group(1)))
    best, bi = 0, -1
    for i in range(len(tss) - 1):
        g = (tss[i + 1][0] - tss[i][0]).total_seconds()
        if g > best:
            best, bi = g, i
    if bi < 0:
        return 0, None, None
    return int(best), tss[bi][1], tss[bi + 1][1]


def main():
    print("REPLAY ĐỀ XUẤT SỬA (f) — T8 đợt 185 (offline, chỉ đọc log)")
    print("=" * 72)
    data = {}
    for name, path in LOGS.items():
        if not os.path.exists(path):
            print(f"\n--- {name}: KHÔNG CÓ FILE — bỏ qua")
            continue
        rows, wd_ts = parse(path)
        data[name] = (rows, wd_ts)
        ms, ms_info = max_seeking_span(rows)
        mg, mg_s, mg_e = max_silence_gap(path)
        print(f"\n--- {name}: HB128={len(rows)} dòng, WATCHDOG-137={len(wd_ts)}"
              + (f" (dau {wd_ts[0]})" if wd_ts else ""))
        print(f"    max run span (moi tag): {max_run_span(rows)}s | "
              f"max run paused+seeking lien tuc: {ms}s {ms_info or ''}")
        print(f"    V4 max-gap im lang: {mg}s"
              + (f" ({mg_s}..{mg_e})" if mg_s else "")
              + (" — V4 TRIGGER" if mg >= 120 else ""))
        print(f"    to hop (playing,paused,seeking): "
              f"{dict(state_histogram(rows))}")
    print("\n" + "=" * 72)
    print("KẾT QUẢ REPLAY THEO PHƯƠNG ÁN (trigger elapsed — KHÔNG = không kích hoạt)")
    variants = [("V0", "(c') hien tai", {}),
                ("V1", "(f') mien (f) khi paused+seeking>=180s", {"t_seek": 180}),
                ("V1", "(f') mien (f) khi paused+seeking>=300s", {"t_seek": 300}),
                ("V1", "(f') mien (f) khi paused+seeking>=600s", {"t_seek": 600}),
                ("V2", "(f'') mien (f) khi watchdog da kich hoat", {}),
                ("V3", "(f''') kenh rieng seeking>=300s", {})]
    for v, label, kw in variants:
        cells = []
        for name in LOGS:
            if name not in data:
                cells.append(f"{name}=NO-FILE")
                continue
            rows, wd_ts = data[name]
            trig = replay(rows, wd_ts, v, **kw)
            cells.append(f"{name}={'TRIGGER@%ss' % trig['elapsed'] if trig else 'KHONG'}")
        print(f"  {label}:")
        print(f"    {' | '.join(cells)}")
    print("\n" + "=" * 72)
    print("ĐÁNH GIÁ TIÊU CHÍ (bắt cả 2 kẹt + 0 FP trên 7 log sạch thật):")
    for v, label, kw in variants:
        ok = True
        notes = []
        if "164-ket-85m4" in data:
            t = replay(*data["164-ket-85m4"], v, **kw)
            if not t:
                ok = False
                notes.append("LỠ kẹt-164")
            else:
                notes.append(f"kẹt-164@{t['elapsed']}s")
        if "171-ket-85m4" in data:
            t = replay(*data["171-ket-85m4"], v, **kw)
            if not t:
                ok = False
                notes.append("LỠ kẹt-171")
            else:
                notes.append(f"kẹt-171@{t['elapsed']}s")
        fp = []
        for name in LOGS:
            if "sach" in name and name in data:
                t = replay(*data[name], v, **kw)
                if t:
                    ok = False
                    fp.append(f"{name}@{t['elapsed']}s")
        notes.append("FP: " + (", ".join(fp) if fp else "0"))
        print(f"  {label}: {'ĐẠT' if ok else 'KHÔNG ĐẠT'} — {'; '.join(notes)}")
    print("\n" + "=" * 72)
    print("ĐÁNH GIÁ V4 (f'''') QUY TẮC IM LẶNG — ĐỢT 195, GIỮ LIVE (ngưỡng max-gap >= 120 s):")
    v4_ket, v4_fp, v4_cells = [], [], []
    for name, path in LOGS.items():
        if not os.path.exists(path):
            v4_cells.append(f"{name}=NO-FILE")
            continue
        mg, _, _ = max_silence_gap(path)
        fire = mg >= 120
        v4_cells.append(f"{name}={'TRIGGER gap=%ss' % mg if fire else 'KHONG gap=%ss' % mg}")
        if "ket" in name and fire:
            v4_ket.append(f"{name} gap={mg}s")
        if "sach" in name and fire:
            v4_fp.append(f"{name} gap={mg}s")
    print(f"  V4: {' | '.join(v4_cells)}")
    # F-197-T8-5 (SUA DOT 198): mau so khong con cung 5/3/8 — tinh dong tu
    # corpus: lop V2 = ket co HB128 chay trong luc ket (164/171/178/183/
    # 188/196/203/204/213/214 — 197-ket thuoc lop V4, HB128 ngung); lop V4 = ket mu co gap
    # im lang >= 120 s (179/180/192/197/198). Tong ket = 15 (them 214-ket-85m4 dot 215).
    v2_class = ["164-ket-85m4", "171-ket-85m4", "178-ket-85m4",
                "183-ket-85m4", "188-ket-86n2-hb128", "196-ket-85m4",
                "203-ket-84l10", "204-ket-86n2-hb128", "213-ket-85m4",
                "214-ket-85m4"]
    v2_ket = []
    for kn in v2_class:
        if kn in data and replay(*data[kn], "V2"):
            v2_ket.append(kn)
    n_ket = len([n for n in LOGS if "ket" in n and n in data])
    v4_class = ["179-ket-85m4", "180-ket-86n2-std", "192-ket-84l10",
                "197-ket-85m4", "198-ket-84l10"]
    print(f"  V2 bắt kẹt có HB128: {len(v2_ket)}/{len(v2_class)} "
          f"({', '.join(v2_ket) or 'KHONG'})")
    print(f"  V4 bắt kẹt mù: {len(v4_ket)}/{len(v4_class)} "
          f"({', '.join(v4_ket) or 'KHONG'})")
    print(f"  V4 FP trên log sạch: {len(v4_fp)} ({', '.join(v4_fp) or '0'})")
    print(f"  KẾT HỢP V2+V4: {len(v2_ket) + len(v4_ket)}/{n_ket} kẹt, "
          f"FP {len(v4_fp)} trên log sạch — "
          f"{'ĐẠT' if len(v2_ket) == len(v2_class) and len(v4_ket) == len(v4_class) and not v4_fp else 'KHÔNG ĐẠT'}")
    print("  GHI CHÚ: gap sạch lớn nhất 97 s là cửa P5→P6 (chờ 90 s cố định + "
          "~7 s chuyển pha, chỉ ở log 86n2 trước đợt 186 — từ 186 P6-wait đã "
          "log HB128 mỗi 5 s nên gap <= 7 s); biên V4 = 23 s. Kẹt 179 CÓ 11 "
          "dòng HB128 (P1–P3) — '0 dòng HB128' là 0 dòng TRONG LÚC KẸT P4.")


if __name__ == "__main__":
    main()
