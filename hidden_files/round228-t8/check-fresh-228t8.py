#!/usr/bin/env python3
"""check-fresh-228t8.py — Kiểm "nội dung tươi" (1c') LIVE trong driver harness T8-173.

Bản sửa (c') đã duyệt ở quyết (A') đợt 166 §12.3(i): span tính trên toàn bộ
trailing run các dòng HB128 CÙNG tag + CÙNG playhead + CÙNG ct, kết thúc ở
dòng mới nhất; kích hoạt khi span >= 120 s (và chuỗi dài >= 3 dòng).
Các điều kiện còn lại như thiết kế gốc §C2: (e)/(f) kiểm trên dòng mới nhất
(playing=true khi có; nếu không có trường playing thì seeking=false;
paused=false và seeking=false khi các trường này có).

ĐỢT 173 — TRIỂN KHAI (f') V1 (quyết (i) đợt 172 §12.3, parent CHẤP NHẬN):
miễn (f) khi trailing sub-run liên tục paused=true + seeking=true (cùng
tag+playhead+ct) đã >= 300 s. (e) giữ nguyên; ngưỡng 120 s, run_len >= 3,
ngân sách diag chung với (1b) giữ nguyên; vẫn diag-only.

ĐỢT 185 — NÂNG V2 (f'') LÀM PHƯƠNG ÁN CHÍNH (quyết (j) đợt 184 §12.3,
parent CHẤP NHẬN; thiết kế §C4 LIMITS T8-184): giữ nguyên mọi điều kiện
của (c') — CHỈ THÊM một nhánh miễn (f): miễn (f) khi watchdog (i) ĐÃ
kích hoạt cho cùng pha trước thời điểm dòng HB128 hiện tại (dòng
WATCHDOG-137 trong cùng file log, timestamp <= ts dòng hiện tại; so sánh
chuỗi ISO Z cùng định dạng). Không đổi ngưỡng 120 s, không đổi ngân sách
(<=2 diag/lần chạy, >=240 s, diag-only), không đổi timeout 900 s, không
đổi verdict. Nhánh (f') V1 KHÔNG còn trong live — V1 giữ làm đối chứng
trong replay-f-fix-228t8.py (ghi cả hai số). Bằng chứng replay đợt 185:
V2 bắt 4/4 kẹt có HB128 (164/171/178/183, đều @125 s), 0 FP trên 18 log
sạch duy nhất; V1-300 bắt 3/4 (164@125 s, 171@305 s, 178@125 s qua nhánh
(f) thường) và lỡ 183. (Đính chính §C4 đợt 184: bản 184 ghi V1-300 bắt
2/4 là SAI — 178 bắt được qua nhánh (f) thường, xem F-185-T8-2.)
Kẹt-179 vẫn lỡ ở mọi phương án (0 dòng HB128 trong lúc kẹt — kẹt P4
nằm GIỮA các vùng có heartbeat; xem F-179-T8-5).

ĐỢT 195 — V4 (f'''') QUY TẮC IM LẶNG — GIỮ LIVE (parent quyết (j)-194; bật live đợt 194 theo (j)-193):
kẹt trước heartbeat (180-ket-86n2-std, 192-ket-84l10: 0 dòng HB128 toàn
log) + kẹt giữa các vùng heartbeat (179-ket-85m4: 11 dòng HB128 ở P1–P3,
0 dòng trong lúc kẹt P4) đều có chung chữ ký: LOG IM LẶNG — khoảng cách
giữa hai dòng có timestamp liên tiếp >= 120 s. V4 kích hoạt khi max-gap
giữa hai dòng timestamp liên tiếp >= 120 s (cùng ngưỡng 120 s với V2).
Bằng chứng replay đợt 194 (replay-f-fix-194t8.py): V4 bắt 3/3 kẹt mù
(179: gap 723 s; 180: 718 s; 192: 793 s), 0 FP trên 39 log sạch (37 duy nhất
theo md5; max gap sạch = 97 s — cửa P5→P6 chờ 90 s cố định + ~7 s chuyển pha, biên 23 s).
V2 bắt 5/5 kẹt có HB128 (164/171/178/183/188 @125 s); V2+V4 = 8/8 kẹt,
0 FP trên 37 log sạch duy nhất (md5). Giới hạn còn lại: V4 cần >= 1 dòng
timestamp (pha chưa log dòng nào thì không đo được — vite không lên là
lỗi khác, driver timeout xử lý); driver đợt 194–195 gọi check-fresh MỖI POLL
(đã bỏ điều kiện grep HB128 ở run-webkit-228t8.sh — thay đổi 1 dòng theo
quyết (j)-193, GIỮ LIVE theo (j)-194) nên bắt được kẹt type-A live; kẹt type-B (179) đã được bắt
vì log CÓ HB128 nên driver đã gọi. Rollback 1 đợt nếu có FP/kẹt sót.

ĐỢT 198 — V5 (f''''') QUY TẮC ĐỒNG HỒ TREO — parent DUYỆT ở (j)-197, giao T8-198
(điều kiện: kiểm chứng 0 FP trên corpus replay 42 log sạch TRƯỚC khi bật live):
kẹt #30 (197-ket-85m4) là kẹt ĐẦU TIÊN B1 im lặng hoàn toàn live: V2 lỡ
(HB128 ngừng — maxspan=5s, không trailing run); V4 lỡ live (gap trong-log
lúc check chỉ 60 s < 120 s — gap chỉ đóng 760 s khi log khép sau timeout).
V5 đo im lặng MỞ (trailing silence): now - dòng timestamp CUỐI CÙNG >= 120 s
(cùng ngưỡng 120 s với V2/V4) thì trigger, KHÔNG chờ dòng mới khép gap.
V5 chỉ được gọi khi process pha còn sống (driver chỉ gọi check-fresh trong
vòng poll while kill -0 node_pid — xem run-webkit-228t8.sh) nên im lặng
trailing trong lúc process sống là bệnh lý, không phải log đã khép.
KIỂM CHỨNG TRƯỚC KHI BẬT LIVE (điều kiện (j)-197 — ĐÃ CHẠY, ĐẠT):
replay-wallclock-228t8.py trên toàn corpus (54 entry = 44 sạch + 10 kẹt;
42 sạch duy nhất theo md5): V5 bắt 4/4 kẹt mù (179 gap 723 s, 180 gap
718 s, 192 gap 793 s, 197 gap 760 s) tại gap_start+120 s — sớm hơn
V4-live 598–673 s (V4-live chỉ thấy gap khi dòng mới khép lại); V5 KHÔNG
fire trên 6/6 kẹt lớp V2 (HB128 vẫn chảy); 0 FP trên 42 log sạch duy nhất
(max gap trong-log sạch 97 s — biên 22 s; max tail summary-end-last_ts
9,8 s — biên 110,2 s). Hồi quy V2/V4: check-fresh-228t8.py vs 197t8.py
KHỚP HET trên 54 log (--now/--until=last_ts). V5 ĐƯỢC BẬT LIVE ở driver
đợt 198 (check-fresh gọi mỗi poll; nhánh mtime LIVE-DIAG-189 giữ làm
fallback cho log 0 dòng timestamp). V5 KHÔNG bắt kẹt lớp V2 (HB128 vẫn
chảy trong lúc kẹt — 164/171/178/183/188/196) — V5 bổ sung, không thay
thế V2; V2 VẪN là phương án chính, V4 GIỮ LIVE. Giới hạn còn lại: log
có 0 dòng timestamp thì V5 không đo được (như V4) — nhánh mtime
LIVE-DIAG-189 trong driver vẫn là fallback cho trường hợp đó. Rollback:
bỏ nhánh V5 (1 hàm + 1 lệnh gọi) nếu có FP/kẹt sót; V2/V4 không đổi.
Cách gọi (driver, mỗi poll 10 s, process pha còn sống):
  python3 check-fresh-228t8.py <logfile>
  (replay: python3 check-fresh-228t8.py <logfile> --now <ISO-Z> --until <ISO-Z>
   hoặc env CHECK_FRESH_NOW=<ISO-Z> — mô phỏng thời điểm poll live; --until
   lọc log chỉ còn các dòng <= thời điểm đó, tức "log như thấy lúc live")
In ra 1 dòng:
  TRIGGER elapsed=<n> span=<n> run_len=<n> via=<f|wd> tag=<tag> playhead=<p> ct=<c> ts=<ts>
  hoặc: OK maxspan=<n> wd=<n>
Diag-only: script này CHỈ đọc log và in kết quả, không kill, không sửa gì.
Ngân sách diag (chung với (1b)) do driver quản lý, không nằm ở đây.
"""
import re
import sys

LINE_RE = re.compile(
    r"^\[([0-9T:.Z-]+)\] \[HB128\] (\S+) (\S+) elapsed=(\d+)s\b(.*)$")
WD_RE = re.compile(r"^\[([0-9T:.Z-]+)\].*WATCHDOG-137")
TS_RE = re.compile(r"^\[(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z)\]")


def parse(path, until_epoch=None):
    """until_epoch: chi doc cac dong co timestamp <= until (mo phong log
    'nhu thay luc live' tai thoi diem until — dung cho replay V5; live
    khong truyen until). Dong khong co timestamp duoc giu (khong loc duoc)."""
    rows = []
    wd_ts = []  # timestamp các dòng WATCHDOG-137 (so sánh chuỗi ISO — cùng định dạng Z)
    ts_list = []  # moi dong co timestamp ISO-Z dau dong (V4: do im lang)
    try:
        with open(path, "r", errors="replace") as f:
            for ln in f:
                ln = ln.rstrip("\n")
                mts = TS_RE.match(ln)
                if mts:
                    ts_ep = _parse_ts(mts.group(1))
                    if until_epoch is not None and ts_ep is not None and ts_ep > until_epoch:
                        continue
                    ts_list.append(mts.group(1))
                mwd = WD_RE.match(ln)
                if mwd:
                    wd_ts.append(mwd.group(1))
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
    except FileNotFoundError:
        return rows, wd_ts, ts_list
    return rows, wd_ts, ts_list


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


def check(rows, wd_ts):
    """Trả về (trigger_dict | None, max_run_span, n_watchdog).
    V2 (f''): fire khi cond_e và (cond_f hoặc watchdog đã kích hoạt trước
    dòng hiện tại). Ngưỡng span >= 120 s, run_len >= 3 — như (c')."""
    best = 0
    for i in range(len(rows)):
        r = rows[i]
        j = i
        while (j > 0 and rows[j - 1]["tag"] == r["tag"]
               and rows[j - 1]["playhead"] == r["playhead"]
               and rows[j - 1]["ct"] == r["ct"]):
            j -= 1
        span = r["elapsed"] - rows[j]["elapsed"]
        if span > best:
            best = span
        if span >= 120 and (i - j + 1) >= 3 and cond_e(r):
            wd_before = any(w <= r["ts"] for w in wd_ts)
            if cond_f(r) or wd_before:
                return {"line_idx": i, "elapsed": r["elapsed"], "ts": r["ts"],
                        "tag": r["tag"], "playhead": r["playhead"],
                        "ct": r["ct"], "span": span,
                        "run_start_elapsed": rows[j]["elapsed"],
                        "run_len": i - j + 1,
                        "via": "wd" if wd_before and not cond_f(r) else "f",
                        "wd_before": wd_before}, best, len(wd_ts)
    return None, best, len(wd_ts)


def _parse_ts(s):
    """ISO-Z -> epoch (chi dung cho V4; chuoi ISO cung dinh dang Z)."""
    from datetime import datetime
    for fmt in ("%Y-%m-%dT%H:%M:%S.%fZ", "%Y-%m-%dT%H:%M:%SZ"):
        try:
            return datetime.strptime(s, fmt).timestamp()
        except ValueError:
            continue
    return None


def check_silence(ts_list, threshold=120):
    """V4 (f''''): tra ve (dict trigger | None, max_gap). Trigger khi khoang
    im lang lon nhat giua hai dong timestamp lien tiep >= threshold giay.
    detect_at = gap_start + threshold (thoi diem poll live dau tien thay
    du 120 s im lang — tuong duong @125 s cua V2 voi poll 10 s)."""
    if len(ts_list) < 2:
        return None, 0
    ep = [(_parse_ts(t), t) for t in ts_list]
    ep = [(e, t) for e, t in ep if e is not None]
    if len(ep) < 2:
        return None, 0
    best_gap, best_i = 0, -1
    for i in range(len(ep) - 1):
        g = ep[i + 1][0] - ep[i][0]
        if g > best_gap:
            best_gap, best_i = g, i
    if best_gap >= threshold:
        from datetime import datetime, timezone, timedelta
        detect = datetime.fromtimestamp(
            ep[best_i][0] + threshold, tz=timezone.utc).strftime(
                "%Y-%m-%dT%H:%M:%SZ")
        return {"silence": int(best_gap), "gap_start": ep[best_i][1],
                "gap_end": ep[best_i + 1][1], "detect_at": detect}, int(best_gap)
    return None, int(best_gap)


def check_wallclock(ts_list, now_epoch, threshold=120):
    """V5 (f''''') ĐỢT 198: tra ve (dict trigger | None, trailing_silence).
    Trigger khi im lang MO (now - dong timestamp CUOI CUNG) >= threshold giay.
    Khac V4: V4 chi thay gap DA KHEP (hai dong lien tiep); V5 thay im lang
    dang dien ra — bat duoc kieu ket #30 (HB128 ngung, khong dong moi nao
    khep gap cho toi khi timeout giet process). Chi co y nghia khi process
    pha CON SONG (driver dam bao — chi goi trong vong poll while kill -0).
    now_epoch: epoch UTC hien tai (live) hoac thoi diem mo phong (replay)."""
    if not ts_list:
        return None, 0
    last = _parse_ts(ts_list[-1])
    if last is None:
        return None, 0
    sil = int(now_epoch - last)
    if sil >= threshold:
        from datetime import datetime, timezone
        now_s = datetime.fromtimestamp(now_epoch, tz=timezone.utc).strftime(
            "%Y-%m-%dT%H:%M:%SZ")
        return {"silence": sil, "last_ts": ts_list[-1], "now": now_s}, sil
    return None, sil


def main():
    if len(sys.argv) < 2:
        print("OK maxspan=0 wd=0 maxgap=0")
        return
    import os
    from datetime import datetime, timezone
    now_arg = None
    until_arg = None
    argv = list(sys.argv[1:])
    # F-201-T8-5: chap ca dang --now=X / --until=X (truoc day chi nhan dang
    # tach rieng; dang = bi bo qua LANG LE -> V5 wallclock dung gio that).
    argv = [a for pair in argv for a in (
        [pair.split("=", 1)[0], pair.split("=", 1)[1]] if pair.startswith(("--now=", "--until=")) else [pair])]
    if "--now" in argv:
        i = argv.index("--now")
        if i + 1 < len(argv):
            now_arg = argv[i + 1]
            del argv[i:i + 2]
    if "--until" in argv:
        i = argv.index("--until")
        if i + 1 < len(argv):
            until_arg = argv[i + 1]
            del argv[i:i + 2]
    if not argv:
        print("OK maxspan=0 wd=0 maxgap=0")
        return
    if now_arg is None:
        now_arg = os.environ.get("CHECK_FRESH_NOW")
    if now_arg:
        now_epoch = _parse_ts(now_arg)
        if now_epoch is None:
            now_epoch = datetime.now(timezone.utc).timestamp()
    else:
        now_epoch = datetime.now(timezone.utc).timestamp()
    until_epoch = _parse_ts(until_arg) if until_arg else None
    if until_arg and until_epoch is None:
        until_epoch = None
    rows, wd_ts, ts_list = parse(argv[0], until_epoch)
    trig, best, nwd = check(rows, wd_ts)
    if trig:
        print("TRIGGER elapsed=%ss span=%ss run_len=%d via=%s run=%ss..%ss tag=%s "
              "playhead=%s ct=%s ts=%s" % (
                  trig["elapsed"], trig["span"], trig["run_len"],
                  trig["via"],
                  trig["run_start_elapsed"], trig["elapsed"], trig["tag"],
                  trig["playhead"], trig["ct"],
                  trig["ts"]))
        return
    sil, maxgap = check_silence(ts_list)
    if sil:
        subtype = "pre-hb" if len(rows) == 0 else "mid-phase"
        print("TRIGGER silence=%ss gap=%s..%s detect_at=%s via=silence "
              "subtype=%s hb128=%d ts=%s" % (
                  sil["silence"], sil["gap_start"], sil["gap_end"],
                  sil["detect_at"], subtype, len(rows), sil["gap_end"]))
        return
    wall, trailing = check_wallclock(ts_list, now_epoch)
    if wall:
        print("TRIGGER wallclock silence=%ss last_ts=%s now=%s via=wallclock "
              "hb128=%d ts=%s" % (
                  wall["silence"], wall["last_ts"], wall["now"],
                  len(rows), wall["last_ts"]))
    else:
        print("OK maxspan=%ss wd=%d maxgap=%ss" % (best, nwd, maxgap))


if __name__ == "__main__":
    main()
