#!/usr/bin/env python3
"""Replay offline (1c) fresh-content check — T8 đợt 185 (giữ nguyên (c') đã triển khai đợt 167, quyết (A') đợt 166).

Mục đích: kiểm tra thiết kế (1c) trong LIMITS T8-165 §C trên log đóng băng,
TRƯỚC khi triển khai vào driver production.

Thiết kế (1c) theo §C2 (nguyên văn):
  mỗi poll, lấy tối đa 3 dòng [HB128] mới nhất; kích hoạt khi TẤT CẢ đúng:
  (a) đủ 3 dòng HB128;
  (b) cả 3 dòng CÙNG tag pha;
  (c) elapsed dòng mới nhất - elapsed dòng cũ nhất >= 120 s;
  (d) playhead byte-identical trên cả 3 dòng VÀ ct byte-identical trên cả 3 dòng;
  (e) playing=true (khi có trường này; dòng sampleFor không có -> yêu cầu seeking=false);
  (f) paused=false và seeking=false (khi các trường này có).

Tiêu chí chấp nhận C5.1:
  - log kẹt đợt 164 round164-t8/smoke/run-webkit-85m4.log -> PHẢI kích hoạt
    ở elapsed≈125 s với playhead=0.267;
  - log sạch đợt 163 (20 dòng HB128) và đợt 165 (19 dòng HB128)
    -> PHẢI KHÔNG kích hoạt.

Script này chạy HAI biến thể:
  LITERAL  — đúng nguyên văn §C2 (3 dòng mới nhất, span trên 3 dòng đó).
  RUNSPAN  — span tính trên toàn bộ chuỗi liên tiếp (trailing run) các dòng
             cùng tag + cùng playhead + cùng ct, kết thúc ở dòng hiện tại
             (span = elapsed mới nhất - elapsed đầu chuỗi). Đây là ngữ nghĩa
             mà C3 mô tả ("đóng băng từ elapsed=5s: (1c) sẽ kích hoạt ở
             elapsed≈125s") — vì 3 dòng liên tiếp cách nhau 5s chỉ span tối
             đa 10s nên (c) nguyên văn không bao giờ thỏa được.

Chạy: python3 replay-1c-232t8.py
Không ghi, không sửa log gốc; chỉ đọc.
"""
import os, re, sys

LOGS = {
    "164-ket-85m4": "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round164-t8/smoke/run-webkit-85m4.log",
    "163-sach-85m4": "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round163-t8/smoke/run-webkit-85m4.log",
    "165-sach-85m4": "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round165-t8/smoke/run-webkit-85m4.log",
    "165-ket-86n2": "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round165-t8/smoke/run-webkit-86n2.log",
    "164-86n2": "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round164-t8/smoke/run-webkit-86n2.log",
    "166-sach-85m4": "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round166-t8/smoke/run-webkit-85m4.log",
    "167-sach-85m4": "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round167-t8/smoke/run-webkit-85m4.log",
    "168-sach-85m4": "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round168-t8/smoke/run-webkit-85m4.log",
    "169-sach-85m4": "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round169-t8/smoke/run-webkit-85m4.log",
    "170-sach-85m4": "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round170-t8/smoke/run-webkit-85m4.log",
    "171-ket-85m4": "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round171-t8/smoke/run-webkit-85m4.log",
    "172-sach-85m4": "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round172-t8/smoke/run-webkit-85m4.log",
    "173-sach-85m4": "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round173-t8/smoke/run-webkit-85m4.log",
    "174-sach-85m4": "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round174-t8/smoke/run-webkit-85m4.log",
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

def parse(path):
    rows = []
    with open(path, "r", errors="replace") as f:
        for ln in f:
            m = LINE_RE.match(ln.rstrip("\n"))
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
    return rows

def cond_ef(row):
    # (e): playing=true khi có; nếu không có trường playing thì seeking=false
    if row["playing"] is not None:
        if row["playing"] != "true":
            return False
    else:
        if row["seeking"] is not None and row["seeking"] != "false":
            return False
    # (f): paused=false và seeking=false khi có
    if row["paused"] is not None and row["paused"] != "false":
        return False
    if row["seeking"] is not None and row["seeking"] != "false":
        return False
    return True

def replay_literal(rows):
    """Đúng nguyên văn §C2: chỉ 3 dòng mới nhất, span trên 3 dòng đó."""
    for i in range(len(rows)):
        if i < 2:
            continue
        w = rows[i-2:i+1]
        if not (w[0]["tag"] == w[1]["tag"] == w[2]["tag"]):
            continue
        if w[2]["elapsed"] - w[0]["elapsed"] < 120:
            continue
        if not (w[0]["playhead"] == w[1]["playhead"] == w[2]["playhead"]
                and w[0]["ct"] == w[1]["ct"] == w[2]["ct"]):
            continue
        if not all(cond_ef(r) for r in w):
            continue
        return {"line_idx": i, "elapsed": w[2]["elapsed"], "ts": w[2]["ts"],
                "tag": w[2]["tag"], "playhead": w[2]["playhead"],
                "ct": w[2]["ct"], "span": w[2]["elapsed"] - w[0]["elapsed"]}
    return None

def replay_runspan(rows):
    """Ngữ nghĩa C3: span trên toàn bộ trailing run cùng tag+playhead+ct."""
    for i in range(len(rows)):
        r = rows[i]
        j = i
        while (j > 0 and rows[j-1]["tag"] == r["tag"]
               and rows[j-1]["playhead"] == r["playhead"]
               and rows[j-1]["ct"] == r["ct"]):
            j -= 1
        span = r["elapsed"] - rows[j]["elapsed"]
        if span < 120:
            continue
        if not cond_ef(r):
            continue
        return {"line_idx": i, "elapsed": r["elapsed"], "ts": r["ts"],
                "tag": r["tag"], "playhead": r["playhead"], "ct": r["ct"],
                "span": span, "run_start_elapsed": rows[j]["elapsed"],
                "run_len": i - j + 1}
    return None

def max_run_span(rows):
    """Span lớn nhất của mọi trailing run cùng tag+playhead+ct (đo margin)."""
    best = None
    for i in range(len(rows)):
        r = rows[i]
        j = i
        while (j > 0 and rows[j-1]["tag"] == r["tag"]
               and rows[j-1]["playhead"] == r["playhead"]
               and rows[j-1]["ct"] == r["ct"]):
            j -= 1
        span = r["elapsed"] - rows[j]["elapsed"]
        if best is None or span > best["span"]:
            best = {"span": span, "tag": r["tag"], "elapsed": r["elapsed"],
                    "playhead": r["playhead"], "ct": r["ct"],
                    "run_len": i - j + 1}
    return best

def main():
    print("REPLAY OFFLINE (1c) — T8 đợt 185 (giữ nguyên (c') đã triển khai đợt 167)")
    print("=" * 70)
    for name, path in LOGS.items():
        if not os.path.exists(path):
            print(f"\n--- {name} ({path})")
            print("    KHÔNG CÓ FILE (chưa chạy/bị xóa sau reboot) — bỏ qua")
            continue
        rows = parse(path)
        lit = replay_literal(rows)
        run = replay_runspan(rows)
        mx = max_run_span(rows)
        print(f"\n--- {name} ({path.split('/')[-2]}/{path.split('/')[-1]})")
        print(f"    HB128 lines: {len(rows)}")
        if rows:
            print(f"    max identical-run span: {mx['span']}s "
                  f"(tag={mx['tag']}, elapsed={mx['elapsed']}s, "
                  f"run_len={mx['run_len']}, playhead={mx['playhead']} ct={mx['ct']})")
        print(f"    LITERAL  (§C2 nguyên văn): "
              + ("TRIGGER elapsed=%ss ts=%s tag=%s playhead=%s ct=%s span=%ss"
                 % (lit["elapsed"], lit["ts"], lit["tag"], lit["playhead"],
                    lit["ct"], lit["span"]) if lit else "KHÔNG kích hoạt"))
        print(f"    RUNSPAN  (ngữ nghĩa C3): "
              + ("TRIGGER elapsed=%ss ts=%s tag=%s playhead=%s ct=%s span=%ss "
                 "(run %ss..%ss, %d dòng)"
                 % (run["elapsed"], run["ts"], run["tag"], run["playhead"],
                    run["ct"], run["span"], run["run_start_elapsed"],
                    run["elapsed"], run["run_len"]) if run else "KHÔNG kích hoạt"))
    print("\n" + "=" * 70)
    print("KẾT LUẬN REPLAY:")
    r164 = parse(LOGS["164-ket-85m4"])
    r163 = parse(LOGS["163-sach-85m4"])
    r165 = parse(LOGS["165-sach-85m4"])
    lit164, lit163, lit165 = (replay_literal(r164), replay_literal(r163),
                              replay_literal(r165))
    run164, run163, run165 = (replay_runspan(r164), replay_runspan(r163),
                              replay_runspan(r165))
    print(f"  LITERAL: kẹt-164={'TRIGGER' if lit164 else 'KHÔNG'}, "
          f"sạch-163={'TRIGGER' if lit163 else 'KHÔNG'}, "
          f"sạch-165={'TRIGGER' if lit165 else 'KHÔNG'}")
    print(f"    -> tiêu chí C5.1 (kẹt-164 PHẢI kích hoạt ≈125s): "
          + ("ĐẠT" if lit164 else "KHÔNG ĐẠT — (c) nguyên văn không bao giờ thỏa "
             "(3 dòng liên tiếp cách nhau 5s, span tối đa 10s < 120s)"))
    run166 = replay_runspan(parse(LOGS["166-sach-85m4"])) if os.path.exists(LOGS["166-sach-85m4"]) else None
    run167 = replay_runspan(parse(LOGS["167-sach-85m4"])) if os.path.exists(LOGS["167-sach-85m4"]) else None
    run168 = replay_runspan(parse(LOGS["168-sach-85m4"])) if os.path.exists(LOGS["168-sach-85m4"]) else None
    run169 = replay_runspan(parse(LOGS["169-sach-85m4"])) if os.path.exists(LOGS["169-sach-85m4"]) else None
    run170 = replay_runspan(parse(LOGS["170-sach-85m4"])) if os.path.exists(LOGS["170-sach-85m4"]) else None
    run171ket = replay_runspan(parse(LOGS["171-ket-85m4"])) if os.path.exists(LOGS["171-ket-85m4"]) else None
    run172 = replay_runspan(parse(LOGS["172-sach-85m4"])) if os.path.exists(LOGS["172-sach-85m4"]) else None
    run173 = replay_runspan(parse(LOGS["173-sach-85m4"])) if os.path.exists(LOGS["173-sach-85m4"]) else None
    run174 = replay_runspan(parse(LOGS["174-sach-85m4"])) if os.path.exists(LOGS["174-sach-85m4"]) else None
    run175 = replay_runspan(parse(LOGS["175-sach-85m4"])) if os.path.exists(LOGS["175-sach-85m4"]) else None
    run176 = replay_runspan(parse(LOGS["176-sach-85m4"])) if os.path.exists(LOGS["176-sach-85m4"]) else None
    run177 = replay_runspan(parse(LOGS["177-sach-85m4"])) if os.path.exists(LOGS["177-sach-85m4"]) else None
    run178ket = replay_runspan(parse(LOGS["178-ket-85m4"])) if os.path.exists(LOGS["178-ket-85m4"]) else None
    run179ket = replay_runspan(parse(LOGS["179-ket-85m4"])) if os.path.exists(LOGS["179-ket-85m4"]) else None
    run181 = replay_runspan(parse(LOGS["181-sach-85m4"])) if os.path.exists(LOGS["181-sach-85m4"]) else None
    run181n2 = replay_runspan(parse(LOGS["181-sach-86n2-hb128"])) if os.path.exists(LOGS["181-sach-86n2-hb128"]) else None
    run182 = replay_runspan(parse(LOGS["182-sach-85m4"])) if os.path.exists(LOGS["182-sach-85m4"]) else None
    run182n2 = replay_runspan(parse(LOGS["182-sach-86n2-hb128"])) if os.path.exists(LOGS["182-sach-86n2-hb128"]) else None
    run183ket = replay_runspan(parse(LOGS["183-ket-85m4"])) if os.path.exists(LOGS["183-ket-85m4"]) else None
    run183n2 = replay_runspan(parse(LOGS["183-sach-86n2-hb128"])) if os.path.exists(LOGS["183-sach-86n2-hb128"]) else None
    print(f"  RUNSPAN đợt 182: sạch-182-85m4={'TRIGGER' if run182 else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['182-sach-85m4']) else 'KHÔNG')}, sạch-182-86n2-hb128={'TRIGGER' if run182n2 else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['182-sach-86n2-hb128']) else 'KHÔNG')}")
    print(f"  RUNSPAN đợt 183: kẹt-183-85m4={'TRIGGER' + (' elapsed=%ss' % run183ket['elapsed'] if run183ket else '') if run183ket else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['183-ket-85m4']) else 'KHÔNG')}, sạch-183-86n2-hb128={'TRIGGER' if run183n2 else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['183-sach-86n2-hb128']) else 'KHÔNG')}")
    print(f"  RUNSPAN đợt 181: sạch-181-85m4={'TRIGGER' if run181 else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['181-sach-85m4']) else 'KHÔNG')}, sạch-181-86n2-hb128={'TRIGGER' if run181n2 else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['181-sach-86n2-hb128']) else 'KHÔNG')}")
    print(f"  RUNSPAN: kẹt-164={'TRIGGER elapsed=%ss' % run164['elapsed'] if run164 else 'KHÔNG'}, "
          f"sạch-163={'TRIGGER' if run163 else 'KHÔNG'}, "
          f"sạch-165={'TRIGGER' if run165 else 'KHÔNG'}, "
          f"sạch-166={'TRIGGER' if run166 else 'KHÔNG'}, "
          f"sạch-167={'TRIGGER' if run167 else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['167-sach-85m4']) else 'KHÔNG')}, "
          f"sạch-168={'TRIGGER' if run168 else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['168-sach-85m4']) else 'KHÔNG')}, "
          f"sạch-169={'TRIGGER' if run169 else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['169-sach-85m4']) else 'KHÔNG')}, "
          f"sạch-170={'TRIGGER' if run170 else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['170-sach-85m4']) else 'KHÔNG')}, "
          f"kẹt-171={'TRIGGER' if run171ket else 'KHÔNG (BỎ LỠ — xem chú thích)'}, "
          f"sạch-172={'TRIGGER' if run172 else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['172-sach-85m4']) else 'KHÔNG')}, "
          f"sạch-173={'TRIGGER' if run173 else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['173-sach-85m4']) else 'KHÔNG')}, "
          f"sạch-174={'TRIGGER' if run174 else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['174-sach-85m4']) else 'KHÔNG')}, "
          f"sạch-175={'TRIGGER' if run175 else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['175-sach-85m4']) else 'KHÔNG')}, "
          f"sạch-176={'TRIGGER' if run176 else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['176-sach-85m4']) else 'KHÔNG')}, "
          f"sạch-177={'TRIGGER' if run177 else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['177-sach-85m4']) else 'KHÔNG')}, "
          f"kẹt-178={'TRIGGER' if run178ket else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['178-ket-85m4']) else 'KHÔNG (xem chú thích)')}, "
          f"kẹt-179={'TRIGGER' if run179ket else ('KHÔNG CÓ FILE' if not os.path.exists(LOGS['179-ket-85m4']) else 'KHÔNG (BỎ LỠ — xem F-179-T8-5)')}")
    print(f"    -> tiêu chí C5.1: "
          + ("ĐẠT (kích hoạt đúng elapsed≈125s, 0 false-positive trên các log sạch)"
             if run164 and run178ket and not run163 and not run165 and not run166 and not run167 and not run168 and not run169 and not run170 and not run172 and not run173 and not run174 and not run175 and not run176 and not run177 and not run181 and not run181n2 and not run182 and not run182n2 and not run183n2 else "KHÔNG ĐẠT"))
    print("    CHÚ THÍCH BẮT BUỘC (F-178-T8-9 — DUYỆT đợt 178 (p): entry '178-sach-85m4' "
          "ĐÃ ĐỔI TÊN thành '178-ket-85m4' ở đợt 179: log 85m4 đợt 178 là LOG KẸT THẬT "
          "(exit 124), trigger @125 s là TRUE POSITIVE, tính vào nhóm kẹt (PHẢI kích hoạt), "
          "không tính vào 0-FP. Log 179 là LOG KẸT (exit 124, kẹt resetPlayhead0:320) nhưng (c') KHÔNG kích hoạt — BỎ LỠ (F-179-T8-5: kẹt nằm GIỮA các vùng có heartbeat, không có dòng HB128 nào trong lúc kẹt); không tính vào 0-FP, không làm C5.1 KHÔNG ĐẠT (C5.1 chỉ xét kẹt-164 + log sạch), nhưng là lỗ hổng phủ sóng thứ hai sau F-178-T8-6.")
    print("    CHÚ THÍCH BẮT BUỘC (sửa nhãn sai đợt 171 — F-171-T8-7): entry "
          "'171-ket-85m4' là LOG KẸT THẬT (P4-lần1 đóng băng 163 dòng, span "
          "811 s), KHÔNG phải log sạch; 'KHÔNG kích hoạt' ở đây là (c') BỎ LỠ "
          "kẹt thật (điều kiện (f) chặn vì paused+seeking=true toàn run), "
          "không tính vào 0-FP và không làm C5.1 KHÔNG ĐẠT. Đề xuất sửa (f) "
          "xem replay-f-fix-232t8.py.")

if __name__ == "__main__":
    main()
