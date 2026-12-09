#!/bin/bash
# run-webkit-237t8.sh — Đợt 180 T8: 84l10/85m4-hb128/86n2-hb128 (DRIVER CHUẨN = hb128, quyết (j) đợt 179; bản chuẩn 86n2 cũ giữ làm backup, chạy đối chứng riêng)
# SAU cờ round143-t4-done (lịch lệch T4-yên TRƯỚC, T8-harness SAU —
# quyết parent đợt 128 §12.3(b)), rồi ĐỐI CHỨNG CHROMIUM cùng 3 pha
# (quyết parent đợt 136 §12.3(i) bước 3 — kiểm H3 WebKitGTK treo).
# - 85m4 dùng bản hb128 (heartbeat 5 s, từ đợt 128 T3) để nếu kẹt P3 tái
#   hiện thì có dòng HB128 đầu tiên sau điểm kẹt làm bằng chứng.
# - Xvfb riêng :199 + TỰ KILL khi xong + UNLINK SOCKET của mình sau kill
#   (luật đứng mới từ đợt 127/128: socket sót khác process sót).
# - Mỗi harness acquire lock v2 riêng (t8-round237), nhả ngay sau khi xong.
# - Log tên riêng theo harness + snapshot smoke/attempt1/ ngay sau chạy.
# - RAM sampler nền: chạy dưới setsid riêng, kill cả nhóm process lúc dọn
#   (bài học đợt 128 T3: sleep con của sampler sống sót sau trap).
#   ĐỢT 137 BƯỚC 2 (GIỮ NGUYÊN đợt 140): thêm cột balloon_kb (tách balloon host khỏi rò rỉ
#   process) + sửa label sai "swap_used" -> "mem_used" (label cũ sai từ
#   đợt 128: $3 của dòng Mem: là used, không phải swap).
# - ĐỢT 137 BƯỚC 4 (GIỮ NGUYÊN đợt 140): lưu baseline dmesg/journalctl -k lúc bắt đầu; nếu một
#   harness timeout (exit 124 — chữ ký kẹt) thì gọi ngay diag-stall-237t8.sh
#   (ps/RSS + meminfo kèm Balloon + dmesg + journalctl -k + kiểm vite HTTP).
# - ĐỢT 142 WATCHDOG-142 (quyết parent đợt 141 (e)): (i) 3 script harness đã vá —
#   TOÀN BỘ page.evaluate qua ev() -> evalDiag137 (label stack: hàm:dòng);
#   (ii) run_one chạy node NỀN + canh mtime log: im lặng >120 s thì gọi diag-stall
#   LIVE (devUrl thật từ scratch/dev-url.txt) TRƯỚC khi timeout 900 giết process,
#   tối đa 2 lần/lần chạy, cách nhau >=240 s; diag sau timeout 124 giờ cũng
#   truyền devUrl thật (sửa F-141-T8-3). Chẩn đoán-only, không đổi verdict/timeout.
# - ĐỢT 137 BƯỚC 1 (GIỮ NGUYÊN đợt 140): watchdog chẩn đoán đã nằm TRONG 3 script harness
#   (evalDiag137: evaluate im lặng >60 s -> log WATCHDOG-137 + gọi
#   diag-stall + probe 1+1 race 30 s); driver chỉ cần grep dòng WATCHDOG-137
#   vào summary (xem run_one).
cd /home/hatch/workspace/repo-1 || exit 9
T8=/home/hatch/workspace/repo-1/hidden_files/round237-t8
# F-235-T8-1 (235) — KIEM MARKER THEO PHA + DEM RA /tmp (quy tac moi (h)-234,
# chap nhan de xuat T8-234): moi lan ghi cua driver trong luc chay pha deu dem
# vao $TMP8 (ngoai cay repo/goals) — cua mo GIUA pha khong gay ghi trong cua.
# Truoc MOI pha: phase_gate (cho neu marker hien). Truoc khi nha lock va truoc
# khi flush log/scratch ve cay repo: phase_gate_release / phase_gate.
TMP8=/tmp/t8-237-run
mkdir -p "$TMP8"
# shellcheck source=phase-gate-237t8.sh
source "$T8/phase-gate-237t8.sh"
export T8_DIAG_BASE="$TMP8"
SUM_OFF=0
phase_gate "driver-start" || exit 1
# F-235-T8-1: cleanup + trap EXIT DAT SOM (ngay sau driver-start) — de ca exit som
# (FAIL-LOUD precheck, BOOT-CHECK) cung flush summary/gate-log ve cay repo khi
# marker vang (chi 1 lan kiem, khong cho). XVFB_PID/RAM_PGID co the chua co.
cleanup() {
  kill ${XVFB_PID:-} 2>/dev/null
  sleep 2
  kill -9 ${XVFB_PID:-} 2>/dev/null
  # unlink socket + lock file của mình sau kill (SIGKILL không dọn socket)
  rm -f /tmp/.X11-unix/X199 /tmp/.X199-lock
  kill -- -${RAM_PGID:-} 2>/dev/null
  sleep 1
  pkill -9 -f "ram-237t8-webkit.log" 2>/dev/null
  # F-235-T8-1: flush thoat — summary + gate log ve cay repo neu marker vang.
  if phase_gate_now "driver-exit-flush"; then
    mkdir -p "$T8/smoke/attempt1" 2>/dev/null
    [ -n "${SUM:-}" ] && [ -f "$SUM" ] && cp "$SUM" "$T8/smoke/attempt1/run-webkit-summary.txt" 2>/dev/null || true
    [ -n "${SUM:-}" ] && [ -f "$SUM" ] && tail -c +$((SUM_OFF+1)) "$SUM" >> "$T8/smoke/run-webkit-summary.txt" 2>/dev/null || true
    SUM_OFF=$(stat -c%s "$SUM" 2>/dev/null || echo 0)
    [ -f "$T8_PHASE_GATE_LOG" ] && cp "$T8_PHASE_GATE_LOG" "$T8/smoke/phase-gate-237t8.log" 2>/dev/null || true
  fi
}
trap cleanup EXIT
SUM=$TMP8/run-webkit-summary.txt
LOCK=/home/hatch/workspace/repo-1/apps/web/scripts/vcut-vite-lock-v2.sh
DISP=:199
GST=/usr/lib/x86_64-linux-gnu/gstreamer-1.0
# F-197-T8-1 (boot #125 cell moi — libs he thong 6/6 THIEU, GST he thong 0 plugin):
# WebKit chay NHO debroot (T01 O8 + T4 launch-test 20:43:33Z PASS o8env).
# Debroot co du libevent/libEGL/libavif/libdw/libevdev/libgstreamer + 269 plugin GST;
# libwebkitgtk he thong VANG nhung MiniBrowser dung lib bundle trong webkit-2388.
# Chi ap cho 3 pha WEBKIT (qua "$@" cua run_one — env sau thang env truoc);
# pha Chromium GIU NGUYEN (chromium-1254 tu bundle, dot 196 chay tot tren #124).
DEBROOT=/home/hatch/workspace/tmp-q6r3-debroot/usr/lib/x86_64-linux-gnu
DEBROOT_GST=$DEBROOT/gstreamer-1.0
: > "$SUM"
# F-196-T8-2 (197): khoi tao ec=-1 — pha CHUA CHAY hien -1 (khong chay),
# khong bao gio mac dinh 0 (ALL DONE cu ghi 0 cho webkit khong chay — SAI).
EC_L10=-1; EC_M4=-1; EC_N2=-1; EC_C_L10=-1; EC_C_M4=-1; EC_C_N2=-1
# F-225-T8-1 (226) — FAIL LOUD: check-fresh PHẢI tồn tại + chạy được TRƯỚC
# khi harness bắt đầu. Đợt 225 driver gọi file thiếu, fallback im lặng
# "OK maxspan=?" khiến watchdog live vô hiệu 5/6 pha. Từ đợt 226, thiếu
# file = lỗi dừng ngay, KHÔNG chạy pha nào, KHÔNG khởi động Xvfb.
# FAIL-LOUD-PRECHECK-START (F-225-T8-1, dot 226)
CF="$T8/check-fresh-237t8.py"
if [ ! -f "$CF" ]; then echo "FAIL-LOUD-CHECK-FRESH-MISSING: $CF khong ton tai — DUNG NGAY, khong chay harness (F-225-T8-1)" | tee -a "$SUM"; exit 1; fi
# F-231-T8-1 (231): py_compile GHI .pyc vao __pycache__ — chinh la co che gay
# F-230-T8-1 (ghi de 6 .pyc trong cua DECODE). Dung ast.parse: kiem cu phap
# that, KHONG ghi file nao. T3 cua test-fail-loud trich khoi nay va kiem lai.
if ! PYTHONDONTWRITEBYTECODE=1 python3 -c "import ast,sys; ast.parse(open(sys.argv[1], encoding='utf-8').read())" "$CF" 2>"$TMP8/check-fresh-compile-err.log"; then echo "FAIL-LOUD-CHECK-FRESH-BROKEN: $CF loi cu phap — DUNG NGAY, khong chay harness (xem /tmp/t8-237-run/check-fresh-compile-err.log)" | tee -a "$SUM"; exit 1; fi
: > "$TMP8/check-fresh-smoke-empty.log"
if ! python3 "$CF" "$TMP8/check-fresh-smoke-empty.log" > "$TMP8/check-fresh-smoke-out.log" 2>&1; then echo "FAIL-LOUD-CHECK-FRESH-SMOKE: $CF khong chay duoc tren log rong — DUNG NGAY (xem /tmp/t8-237-run/check-fresh-smoke-out.log)" | tee -a "$SUM"; exit 1; fi
echo "CHECK-FRESH-OK: $CF ton tai + chay duoc (smoke: $(cat "$TMP8/check-fresh-smoke-out.log"))" | tee -a "$SUM"
# FAIL-LOUD-PRECHECK-END
# F-226-T8-10 (227) — BOOT CHECK: KHÔNG chạy lại driver sau gián đoạn mà
# không kiểm boot trước (đợt 226 lần 2 chạy mù trên boot lạnh #172).
# Boot kỳ vọng = boot #189 (sau reboot #188->#189 13:25:42Z 05/12/2026): f81f02ed-2eab-4fc0-800e-6e7bb7511435,
# btime 1796477142 = 13:25:42Z 05/12/2026 (boot moi sau reboot, xem F-229-T8-3). Ghi đè qua env T8_EXPECT_BOOT / T8_EXPECT_BTIME
# cho test. Mismatch = dừng ngay, KHÔNG chạy pha nào, KHÔNG khởi động Xvfb.
# BOOT-CHECK-START (F-226-T8-10, dot 227)
EXPECT_BOOT="${T8_EXPECT_BOOT:-f81f02ed-2eab-4fc0-800e-6e7bb7511435}"
EXPECT_BTIME="${T8_EXPECT_BTIME:-1796477142}"
CUR_BOOT="$(cat /proc/sys/kernel/random/boot_id)"
CUR_BTIME="$(awk '/^btime/{print $2}' /proc/stat)"
if [ "$CUR_BOOT" != "$EXPECT_BOOT" ] || [ "$CUR_BTIME" != "$EXPECT_BTIME" ]; then echo "BOOT-MISMATCH: boot hien tai $CUR_BOOT btime $CUR_BTIME != ky vong $EXPECT_BOOT btime $EXPECT_BTIME — DUNG NGAY, khong chay harness (F-226-T8-10)" | tee -a "$SUM"; exit 1; fi
echo "BOOT-CHECK-OK: boot $CUR_BOOT btime $CUR_BTIME khop ky vong (F-226-T8-10)" | tee -a "$SUM"
# BOOT-CHECK-END
echo "=== start $(date -u +%H:%M:%SZ) boot $(cat /proc/sys/kernel/random/boot_id) btime $(date -d @$(awk '/^btime/{print $2}' /proc/stat) -u +%H:%M:%SZ) ===" | tee -a "$SUM"
free -m | tee -a "$SUM"
grep -E "Balloon" /proc/meminfo | tee -a "$SUM"
ls -ld "$GST" >> "$SUM" 2>&1
# RAM sampler nền (30 s/lần, kill cả nhóm khi xong) — BƯỚC 2: cột balloon_kb
echo "# ts avail mem_used balloon_kb load1 load5 load15 (Balloon: cot them dot 137, GIU NGUYEN dot 140; swap_used doi ten mem_used — label cu sai tu dot 128)" > "$TMP8/ram-237t8-webkit.log"
setsid bash -c "while true; do echo \"\$(date -u +%H:%M:%SZ) \$(free -m | awk '/^Mem:/{print \"avail=\"\$7\"MB mem_used=\"\$3\"MB\"}') balloon_kb=\$(awk '/^Balloon:/{print \$2}' /proc/meminfo) \$(cut -d' ' -f1-3 /proc/loadavg)\" >> \"$TMP8/ram-237t8-webkit.log\"; sleep 30; done" > /dev/null 2>&1 &
RAM_PGID=$!
echo "RAM sampler pgid=$RAM_PGID (co cot balloon_kb — buoc 2)" | tee -a "$SUM"
# Xvfb riêng :199 (kiểm tra trống trước)
if [ -e /tmp/.X199-lock ]; then echo "X199 lock file ton tai — kiem tra process" | tee -a "$SUM"; ps aux | grep -E 'Xvfb :199' | grep -v grep | tee -a "$SUM"; fi
Xvfb $DISP -screen 0 1440x900x24 > "$TMP8/xvfb-199.log" 2>&1 &
XVFB_PID=$!
sleep 3
if ! kill -0 $XVFB_PID 2>/dev/null; then echo "Xvfb :199 KHONG len" | tee -a "$SUM"; cat "$TMP8/xvfb-199.log" | tee -a "$SUM"; kill -- -$RAM_PGID 2>/dev/null; exit 1; fi
echo "Xvfb :199 pid=$XVFB_PID" | tee -a "$SUM"
# BƯỚC 4 — baseline dmesg/journalctl -k lúc bắt đầu (phòng reboot xóa bằng chứng)
dmesg 2>&1 | tail -50 > "$TMP8/baseline-dmesg-tail50.txt" 2>&1
journalctl -k --no-pager 2>/dev/null | tail -50 > "$TMP8/baseline-journalctl-k.txt" 2>&1
cp /proc/meminfo "$TMP8/baseline-meminfo.txt" 2>&1
echo "baseline dmesg/journalctl -k da luu (dmesg co the EPERM trong cell nay — xem file)" | tee -a "$SUM"
# (cleanup + trap cleanup EXIT da dat som o tren, ngay sau driver-start — F-235-T8-1)
run_one() {
  local phase="$1"; shift
  local tag="$1"; shift
  local script="$1"; shift
  local port="$1"; shift
  local scratch="$1"; shift
  local log="$TMP8/run-$phase-$tag.log"
  # F-235-T8-1: kiem marker truoc MOI pha — marker hien thi HOAN pha (cho 30 s
  # kiem lai, tran 1800 s thi FAIL-LOUD), KHONG launch trong cua.
  phase_gate "$phase-$tag-launch" || { echo "!!! $phase $tag PHASE-GATE TIMEOUT — KHONG launch (F-235-T8-1)" | tee -a "$SUM"; exit 1; }
  echo "=== $phase $tag lock-acquire $(date -u +%H:%M:%SZ) ===" | tee -a "$SUM"
  # GATE-CHECK F-191-T10-2 (bai hoc dot 191: harness T56 chong pha (b) attempt T4 ~2m35s
  # vi khong kiem gate TRONG luc chay): truoc MOI pha, kiem lock T4; neu T4 dang giu lock
  # (gate xanh, attempt dang chay) thi TAM DUNG, doi T4 nha lock roi moi acquire.
  # Trong pha, T8 giu lock nen T4 khong acquire duoc — khong chong lan trong pha.
  while bash "$LOCK" status 2>/dev/null | grep -q 't4-'; do
    echo "GATE-CHECK $phase $tag $(date -u +%H:%M:%SZ) — T4 DANG GIU LOCK (gate xanh, attempt dang chay) — TAM DUNG, cho T4 nha lock" | tee -a "$SUM"
    sleep 30
  done
  echo "GATE-CHECK $phase $tag $(date -u +%H:%M:%SZ) — T4 khong giu lock, load5=$(cut -d' ' -f2 /proc/loadavg) — acquire" | tee -a "$SUM"
  bash "$LOCK" acquire "t8-round237" "$port" 900 30 $$ normal >> "$SUM" 2>&1
  local acq=$?
  echo "--- $phase $tag acquire exit=$acq $(date -u +%H:%M:%SZ) ---" | tee -a "$SUM"
  if [ "$acq" -ne 0 ]; then echo "!!! $phase $tag KHONG lay duoc lock — bo qua (khong chay khong lock)" | tee -a "$SUM"; return 1; fi
  echo "=== $phase $tag start $(date -u +%H:%M:%SZ) ===" | tee -a "$SUM"
  free -m | tee -a "$SUM"
  # WATCHDOG-142 (ii) — quyet parent dot 141 (e): chay node nen + canh log.
  # Dot 198: check-fresh (V2/V4/V5) chay TRUOC moi poll trong vong while
  # duoi day (phuong an chinh); nhanh mtime chi la FALLBACK khi check-fresh
  # OK (log 0 dong timestamp). Im lang >120 s thi goi diag-stall LIVE
  # TRUOC khi timeout 900 giet process; toi da 2 lan/lan chay, cach nhau
  # >=240 s. Chan doan-only: khong kill, khong doi verdict.
  : > "$log"
  env DISPLAY=$DISP GST_PLUGIN_PATH="$GST" GST_PLUGIN_SYSTEM_PATH="$GST" "$@" timeout 900 node "apps/web/scripts/$script" > "$log" 2>&1 &
  local node_pid=$!
  local live_diags=0
  local MID_HOLD_ACTIVE=0
  local last_live_diag=0
  local diag_this_poll=0
  local logged_vias=""
  local FC_FAIL=0
  local fc_out="" fc_rc=0
  while kill -0 $node_pid 2>/dev/null; do
    diag_this_poll=0
    sleep 10
    kill -0 $node_pid 2>/dev/null || break
    # F-235-T8-1: poll marker moi vong (10 s) — CHI GHI LOG /tmp; pha van chay
    # het vi moi lan ghi da dem ra /tmp (xem phase-gate-237t8.sh).
    _mid_found="$(marker_list_now)"
    if [ -n "$_mid_found" ]; then
      if [ "$MID_HOLD_ACTIVE" = 0 ]; then MID_HOLD_ACTIVE=1; T8_PHASE_GATE_MID=$((T8_PHASE_GATE_MID+1)); phase_gate_log "PHASE-MID-WINDOW $phase $tag $(date -u +%FT%TZ) BAT DAU (lan $T8_PHASE_GATE_MID) markers:$_mid_found — pha van chay, moi lan ghi dem ra /tmp"; fi
    elif [ "$MID_HOLD_ACTIVE" = 1 ]; then MID_HOLD_ACTIVE=0; phase_gate_log "PHASE-MID-WINDOW $phase $tag $(date -u +%FT%TZ) KET THUC — marker vang tro lai"; fi
    [ -f "$log" ] || continue
    local now_s
    now_s=$(date +%s)
    # (1c') FRESH-CONTENT — B1 (check-fresh-237t8.py) CHAY TRUOC MOI POLL
    # (doi thu tu dot 198 so voi 197: truoc day nhanh mtime chay truoc va
    # check-fresh chi chay khi chua diag o poll do; nay check-fresh la
    # phuong an chinh, nhanh mtime chi la fallback khi check-fresh OK).
    # V2 (f'') PHUONG AN CHINH tu dot 185; V4 (f'''') BAT LIVE tu dot 194;
    # V5 (f''''') WALL-CLOCK BAT LIVE TU DOT 198 (quyet (j)-197 — replay
    # 0 FP tren 42 log sach, bat 4/4 ket mu tai gap_start+120 s; xem
    # replay-wallclock-237t8.py). Moi TRIGGER deu duoc GHI vao summary
    # (1 lan/via — chong spam khi ngan sach diag het), ke ca khi ngan sach
    # diag chan khong goi duoc diag-stall; diag-only, CHUNG ngan sach
    # (<=2 lan/lan chay, cach nhau >=240 s).
    # FAIL-LOUD-LOOP-START (F-225-T8-1, dot 226): check-fresh loi = dung pha
    # ngay. Khong con fallback im lang "OK maxspan=?" (xoa dong cu).
    # stderr gom vao fc_out de ghi traceback vao summary khi loi.
    fc_out=$(python3 "$T8/check-fresh-237t8.py" "$log" 2>&1)
    fc_rc=$?
    if [ "$fc_rc" -ne 0 ]; then
      echo "FAIL-LOUD-CHECK-FRESH: $phase $tag python3 check-fresh exit=$fc_rc — DUNG PHA NGAY (F-225-T8-1): $fc_out" | tee -a "$SUM"
      kill $node_pid 2>/dev/null
      FC_FAIL=1
      break
    fi
    # FAIL-LOUD-LOOP-END
    case "$fc_out" in
      TRIGGER*)
        via_key=$(echo "$fc_out" | grep -oE 'via=[a-z]+' | head -1)
        case " $logged_vias " in
          *" $via_key "*) ;;
          *) echo "B1-TRIGGER-199: $phase $tag $fc_out (poll $(date -u +%H:%M:%SZ))" | tee -a "$SUM"
             logged_vias="$logged_vias $via_key" ;;
        esac
        if [ "$live_diags" -lt 2 ] && { [ "$live_diags" -eq 0 ] || [ $((now_s - last_live_diag)) -ge 240 ]; }; then
          devurl=""
          [ -f "$scratch/dev-url.txt" ] && devurl=$(tr -d ' \t\r\n' < "$scratch/dev-url.txt" 2>/dev/null)
          echo "FRESH-CONTENT-189: $phase $tag $fc_out — goi diag-stall (lan $((live_diags + 1))/2, devUrl=${devurl:-<rong>}) $(date -u +%H:%M:%SZ)" | tee -a "$SUM"
          bash "$T8/diag-stall-237t8.sh" "freshcontent-$phase-$tag" "$devurl" >> "$SUM" 2>&1
          live_diags=$((live_diags + 1))
          last_live_diag=$now_s
          diag_this_poll=1
        fi
        ;;
      *)
        # WATCHDOG-142 (ii) — FALLBACK mtime khi check-fresh OK (log 0 dong
        # timestamp — V4/V5 deu khong do duoc — thi nhanh nay van bat duoc).
        # Im lang >120 s thi goi diag-stall LIVE TRUOC khi timeout 900 giet
        # process; toi da 2 lan/lan chay, cach nhau >=240 s. Chan doan-only.
        # (Im lang hop le dai nhat trong harness ~70 s o vong W2 — nguong
        # 120 s co du tru; neu diag live no oan thi chi la dump thua.)
        local mtime_s
        mtime_s=$(stat -c %Y "$log" 2>/dev/null || echo "$now_s")
        local silence=$((now_s - mtime_s))
        if [ "$silence" -gt 120 ] && [ "$live_diags" -lt 2 ]; then
          if [ "$live_diags" -eq 0 ] || [ $((now_s - last_live_diag)) -ge 240 ]; then
            local devurl=""
            [ -f "$scratch/dev-url.txt" ] && devurl=$(tr -d ' \t\r\n' < "$scratch/dev-url.txt" 2>/dev/null)
            echo "LIVE-DIAG-189: $phase $tag log im lang ${silence}s (>120s) — goi diag-stall live (lan $((live_diags + 1))/2, devUrl=${devurl:-<rong>}) $(date -u +%H:%M:%SZ)" | tee -a "$SUM"
            bash "$T8/diag-stall-237t8.sh" "live-silence-$phase-$tag" "$devurl" >> "$SUM" 2>&1
            live_diags=$((live_diags + 1))
            last_live_diag=$now_s
            diag_this_poll=1
          fi
        fi
        ;;
    esac
  done
  wait $node_pid
  local ec=$?
  echo "--- $phase $tag exit=$ec end $(date -u +%H:%M:%SZ) live_diags=$live_diags ---" | tee -a "$SUM"
  # FAIL LOUD (F-225-T8-1): check-fresh loi giua pha -> dung DRIVER ngay
  # (khong chay pha tiep theo), sau khi nha lock + luu snapshot log.
  if [ "$FC_FAIL" = 1 ]; then
    echo "!!! $phase $tag FAIL-LOUD-CHECK-FRESH — DUNG DRIVER, khong chay pha tiep theo" | tee -a "$SUM"
    phase_gate_release "$phase-$tag-release"; _rel_rc=$?
    bash "$LOCK" release "t8-round237" >> "$SUM" 2>&1
    echo "--- $phase $tag released (fail-loud) $(date -u +%H:%M:%SZ) release_gate_rc=$_rel_rc ---" | tee -a "$SUM"
    phase_gate "$phase-$tag-flush" || exit 1
    mkdir -p "$T8/smoke/attempt1" "$T8/$(basename "$scratch")"
    cp "$log" "$T8/smoke/attempt1/run-$phase-$tag.log"
    cp -r "$scratch/." "$T8/$(basename "$scratch")/" 2>/dev/null || true
    for _sd in "$TMP8"/stall-*/; do [ -d "$_sd" ] && cp -r "$_sd" "$T8/smoke/" 2>/dev/null || true; done
    tail -c +$((SUM_OFF+1)) "$SUM" >> "$T8/smoke/run-webkit-summary.txt" 2>/dev/null || true
    SUM_OFF=$(stat -c%s "$SUM")
    exit 1
  fi
  free -m | tee -a "$SUM"
  grep -aE 'KẾT QUẢ|HB128|WATCHDOG-137|LIVE-DIAG-189|FRESH-CONTENT-189|B1-TRIGGER-199|wallclock|W1 |W2 |P1 |P2 |P3 |P4|P5 |PASS|FAIL|Target crashed|HARNESS LỖI|không thấy (clip|media)' "$log" | tail -40 | tee -a "$SUM"
  echo "" >> "$SUM"
  # BƯỚC 4: timeout (exit 124) = chữ ký kẹt — dump bằng chứng ngay (devUrl that, sua F-141-T8-3)
  if [ "$ec" -eq 124 ]; then
    echo "!!! $phase $tag TIMEOUT 124 — goi diag-stall (buoc 4)" | tee -a "$SUM"
    local devurl2=""
    [ -f "$scratch/dev-url.txt" ] && devurl2=$(tr -d ' \t\r\n' < "$scratch/dev-url.txt" 2>/dev/null)
    bash "$T8/diag-stall-237t8.sh" "$phase-$tag-timeout124" "$devurl2" >> "$SUM" 2>&1
  fi
  # F-235-T8-1: nha lock CHI SAU KHI marker vang (cho toi da 900 s); qua tran
  # van nha + tu bao FORCED-RELEASE (phase_gate_release return 2).
  phase_gate_release "$phase-$tag-release"; _rel_rc=$?
  bash "$LOCK" release "t8-round237" >> "$SUM" 2>&1
  echo "--- $phase $tag released $(date -u +%H:%M:%SZ) release_gate_rc=$_rel_rc ---" | tee -a "$SUM"
  # F-235-T8-1: flush log/scratch/stall ve cay repo CHI SAU KHI marker vang.
  phase_gate "$phase-$tag-flush" || { echo "!!! $phase $tag PHASE-GATE-FLUSH TIMEOUT — log/scratch giu lai $TMP8, KHONG ghi trong cua (F-235-T8-1)" | tee -a "$SUM"; return $ec; }
  mkdir -p "$T8/smoke/attempt1" "$T8/$(basename "$scratch")"
  cp "$log" "$T8/smoke/attempt1/run-$phase-$tag.log"
  cp -r "$scratch/." "$T8/$(basename "$scratch")/" 2>/dev/null || true
  for _sd in "$TMP8"/stall-*/; do [ -d "$_sd" ] && cp -r "$_sd" "$T8/smoke/" 2>/dev/null || true; done
  tail -c +$((SUM_OFF+1)) "$SUM" >> "$T8/smoke/run-webkit-summary.txt" 2>/dev/null || true
  SUM_OFF=$(stat -c%s "$SUM")
  return $ec
}
echo "=== PHA WEBKIT ===" | tee -a "$SUM"
run_one webkit 84l10 clicktest-84l10-webkit-loop-w1.mjs 5390 "$TMP8/l10-scratch" LD_LIBRARY_PATH="$DEBROOT:${LD_LIBRARY_PATH:-}" GST_PLUGIN_PATH="$DEBROOT_GST" GST_PLUGIN_SYSTEM_PATH="$DEBROOT_GST" L10_ENGINE=webkit L10_SCRATCH="$TMP8/l10-scratch"
EC_L10=$?
run_one webkit 85m4 clicktest-85m4-webkit-w7-hb128.mjs 5490 "$TMP8/m4-scratch" LD_LIBRARY_PATH="$DEBROOT:${LD_LIBRARY_PATH:-}" GST_PLUGIN_PATH="$DEBROOT_GST" GST_PLUGIN_SYSTEM_PATH="$DEBROOT_GST" M4_ENGINE=webkit M4_SCRATCH="$TMP8/m4-scratch"
EC_M4=$?
run_one webkit 86n2-hb128 clicktest-86n2-webkit-w7-hb128.mjs 5490 "$TMP8/n2-hb128-scratch" LD_LIBRARY_PATH="$DEBROOT:${LD_LIBRARY_PATH:-}" GST_PLUGIN_PATH="$DEBROOT_GST" GST_PLUGIN_SYSTEM_PATH="$DEBROOT_GST" N2_ENGINE=webkit N2_SCRATCH="$TMP8/n2-hb128-scratch"
EC_N2=$?
echo "=== PHA DOI CHUNG CHROMIUM (buoc 3 — kiem H3) ===" | tee -a "$SUM"
echo "=== CHROMIUM PHASE start $(date -u +%H:%M:%SZ) ===" >> "$TMP8/ram-237t8-webkit.log"
run_one chromium 84l10 clicktest-84l10-webkit-loop-w1.mjs 5390 "$TMP8/l10-scratch-chromium" L10_ENGINE=chromium L10_SCRATCH="$TMP8/l10-scratch-chromium"
EC_C_L10=$?
run_one chromium 85m4 clicktest-85m4-webkit-w7-hb128.mjs 5490 "$TMP8/m4-scratch-chromium" M4_ENGINE=chromium M4_SCRATCH="$TMP8/m4-scratch-chromium"
EC_C_M4=$?
run_one chromium 86n2-hb128 clicktest-86n2-webkit-w7-hb128.mjs 5490 "$TMP8/n2-hb128-scratch-chromium" N2_ENGINE=chromium N2_SCRATCH="$TMP8/n2-hb128-scratch-chromium"
EC_C_N2=$?
echo "=== ALL DONE $(date -u) ec webkit: 84l10=$EC_L10 85m4=$EC_M4 86n2=$EC_N2 ; chromium: 84l10=$EC_C_L10 85m4=$EC_C_M4 86n2=$EC_C_N2 ===" | tee -a "$SUM"
grep -a '^--- ' "$SUM"
# F-235-T8-1: flush cuoi — summary + log phu + phase-gate log ve cay repo.
phase_gate "driver-end-flush" || { echo "!!! DRIVER-END-FLUSH TIMEOUT — summary/log giu lai $TMP8, KHONG ghi trong cua (F-235-T8-1)"; exit 1; }
cp "$SUM" "$T8/smoke/attempt1/run-webkit-summary.txt"
tail -c +$((SUM_OFF+1)) "$SUM" >> "$T8/smoke/run-webkit-summary.txt" 2>/dev/null || true
for _f in ram-237t8-webkit.log ram-237t8-chromium.log xvfb-199.log baseline-dmesg-tail50.txt baseline-journalctl-k.txt baseline-meminfo.txt check-fresh-compile-err.log check-fresh-smoke-empty.log check-fresh-smoke-out.log; do [ -f "$TMP8/$_f" ] && cp "$TMP8/$_f" "$T8/smoke/"; done
cp "$T8_PHASE_GATE_LOG" "$T8/smoke/phase-gate-237t8.log"
echo "PHASE-GATE-TONG-KET: kiem=$T8_PHASE_GATE_CHECKS hold=$T8_PHASE_GATE_HOLDS mid-window=$T8_PHASE_GATE_MID (xem smoke/phase-gate-237t8.log)" | tee -a "$T8/smoke/run-webkit-summary.txt"
exit 0
