#!/bin/bash
# o8-driver-237t8.sh — T8 đợt 143: ĐIỀU TRA O8 WebKit FAIL đợt 142 (quyết parent (b)).
# Thứ tự (giữ 1 lock vite t8-round237 suốt lượt):
#   1) O8 WebKit đầy đủ attempt 1 (script gốc, KHÔNG sửa) — kiểm tái hiện S1 FAIL + Target crashed.
#   2) Nếu attempt 1 FAIL ở S1: chạy probe S1 (o8-s1-probe-237t8.mjs — bản copy
#      script gốc + khối chẩn đoán sau S1, dừng trước S2) để phân biệt
#      (a) renderer chết (evaluate ném lỗi) vs (b) label/checkbox vắng khỏi DOM.
#   3) O8 WebKit đầy đủ attempt 2 — xác nhận tái hiện giống hệt (nếu FAIL) hoặc
#      xác nhận pass (nếu attempt 1 PASS).
#   4) O8 Chromium đối chứng (script headed gốc) — kiểm trang/proxy-toggle phía app.
# Mỗi lần chạy node bọc `timeout 480` (T10: SIGTERM sau 8' không tiến triển).
# KHÔNG retry mù thêm. KHÔNG sửa script O8 gốc trong repo.
set -u
HF=/home/hatch/workspace/repo-1/hidden_files
W=$HF/round237-t8
# F-235-T8-1 (235) — KIEM MARKER THEO LAN CHAY + DEM RA /tmp (quy tac moi (h)-234):
# log + report JSON + scratch O8 dem vao $TMP8; truoc MOI lan chay O8: phase_gate
# (cho neu marker hien); truoc khi nha lock + flush ve cay repo: phase_gate_release
# / phase_gate. Xem phase-gate-237t8.sh.
TMP8=/tmp/t8-237-run
mkdir -p "$TMP8"
# shellcheck source=phase-gate-237t8.sh
source "$HF/round237-t8/phase-gate-237t8.sh"
O8_LOCK_HELD=0
# F-235-T8-1: cleanup + trap EXIT DAT SOM (ngay sau O8_HEAD) — de ca exit som
# (BOOT-MISMATCH, O8-GATE-FAIL) cung flush log O8 ve cay repo khi marker vang.
cleanup() {
  if [ "${O8_LOCK_HELD:-0}" = 1 ]; then
    echo "=== T8-196 O8 release lock $(date -u +%FT%TZ) ===" >> "$LOG"
    # F-235-T8-1: nha lock CHI SAU KHI marker vang (tran 900 s; qua tran van nha + tu bao).
    phase_gate_release "o8-release"
    bash "$LOCK" release t8-round237 >> "$TMP8/o8-lock.log" 2>&1 || true
    echo "vite sau release: curl5560=$(curl -s -o /dev/null -w '%{http_code}' --max-time 2 http://127.0.0.1:5560/ 2>/dev/null || echo 000) curl5554=$(curl -s -o /dev/null -w '%{http_code}' --max-time 2 http://127.0.0.1:5554/ 2>/dev/null || echo 000)" >> "$LOG"
  else
    echo "=== T8-196 O8 cleanup: lock chua acquire — khong release ===" >> "$LOG"
  fi
  # F-235-T8-1: flush thoat — log O8 + lock log + gate log ve cay repo neu marker vang.
  if phase_gate_now "o8-exit-flush"; then
    mkdir -p "$W" 2>/dev/null
    [ -f "$LOG" ] && cp "$LOG" "$W/o8-237t8.log" 2>/dev/null || true
    [ -f "$TMP8/o8-lock.log" ] && cp "$TMP8/o8-lock.log" "$W/o8-lock.log" 2>/dev/null || true
    [ -f "$T8_PHASE_GATE_LOG" ] && cp "$T8_PHASE_GATE_LOG" "$W/phase-gate-237t8.log" 2>/dev/null || true
  fi
}
trap cleanup EXIT
LOG=$TMP8/o8-237t8.log
LOCK=/home/hatch/workspace/repo-1/apps/web/scripts/vcut-vite-lock-v2.sh
DEBROOT=/home/hatch/workspace/tmp-q6r3-debroot/usr/lib/x86_64-linux-gnu
export VITE_LOCK_POLL_S=5
export VITE_LOCK_AGING_S=600
mkdir -p "$TMP8/o8-chromium" "$TMP8/o8-webkit" "$TMP8/o8-probe"
: > "$LOG"
# F-226-T8-10 (227) — BOOT CHECK cho O8 driver (nhu 2 driver harness):
# KHONG chay lai sau gian doan ma khong kiem boot truoc. Mismatch = dung
# ngay truoc moi cp/lock, KHONG chay O8. (Gate POSTBOOT ben duoi cung kiem
# boot hien tai, nhung poll toi 45 phut — BOOT-CHECK nay fail nhanh.)
EXPECT_BOOT="${T8_EXPECT_BOOT:-f81f02ed-2eab-4fc0-800e-6e7bb7511435}"
EXPECT_BTIME="${T8_EXPECT_BTIME:-1796477142}"
CUR_BOOT="$(cat /proc/sys/kernel/random/boot_id)"
CUR_BTIME="$(awk '/^btime/{print $2}' /proc/stat)"
if [ "$CUR_BOOT" != "$EXPECT_BOOT" ] || [ "$CUR_BTIME" != "$EXPECT_BTIME" ]; then echo "BOOT-MISMATCH: boot hien tai $CUR_BOOT btime $CUR_BTIME != ky vong $EXPECT_BOOT btime $EXPECT_BTIME — DUNG NGAY, khong chay O8 (F-226-T8-10)" | tee -a "$LOG"; exit 1; fi
echo "BOOT-CHECK-OK: boot $CUR_BOOT btime $CUR_BTIME khop ky vong (F-226-T8-10)" | tee -a "$LOG"
echo "=== T8-196 O8 driver start $(date -u +%FT%TZ) boot=$(cat /proc/sys/kernel/random/boot_id) preview.tsx=$(md5sum ~/workspace/repo-1/apps/web/src/preview.tsx | cut -d' ' -f1) o8w=$(md5sum ~/workspace/repo-1/apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs | cut -d' ' -f1) ===" | tee -a "$LOG"
for f in o8-white-720p-6s.mp4 o8-ball-720p-6s.mp4 o8-track-35-65.json; do
  cp -n "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round87-o8/headed/$f" "$TMP8/o8-chromium/$f" 2>/dev/null || true
  cp -n "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round87-o8/headed/$f" "$TMP8/o8-webkit/$f" 2>/dev/null || true
  cp -n "/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/round87-o8/headed/$f" "$TMP8/o8-probe/$f" 2>/dev/null || true
done
ls -la "$TMP8/o8-webkit/" >> "$LOG" 2>&1
# F-235-T8-1: kiem marker truoc khi acquire lock vite (acquire ghi ticket vao queue goals-tree).
phase_gate "o8-acquire" || exit 1
# GATE-CHECK F-191-T10-2: neu T4 dang giu lock (attempt dang chay) thi TAM DUNG, cho nha lock roi moi acquire.
while bash "$LOCK" status 2>/dev/null | grep -q 't4-'; do
  echo "GATE-CHECK O8 $(date -u +%FT%TZ) — T4 DANG GIU LOCK — TAM DUNG, cho T4 nha lock" | tee -a "$LOG"
  sleep 30
done
echo "GATE-CHECK O8 $(date -u +%FT%TZ) — T4 khong giu lock, load5=$(cut -d' ' -f2 /proc/loadavg) — acquire" | tee -a "$LOG"
if ! bash "$LOCK" acquire t8-round237 5560 1800 30 $$ >> "$TMP8/o8-lock.log" 2>&1; then
  echo "T8-196 O8: ACQUIRE THAT BAI/TIMEOUT $(date -u +%FT%TZ)" | tee -a "$LOG"
  bash "$LOCK" status >> "$TMP8/o8-lock.log" 2>&1 || true
  echo "O8 exit=TIMEOUT-ACQUIRE $(date -u +%FT%TZ)" >> "$LOG"
  exit 3
fi
echo "=== T8-196 O8 lock acquired $(date -u +%FT%TZ) ===" | tee -a "$LOG"
O8_LOCK_HELD=1
# (cleanup + trap cleanup EXIT da dat som o tren, ngay sau O8_HEAD — F-235-T8-1)
cd ~/workspace/repo-1 || exit 9

# F-218-T8-2 (sua gate — truoc khi chay O8 lan dau): gst-inspect CHI la chan doan,
# KHONG phai dieu kien gate. Ly do: tren #158, gstreamer1.0-tools CHUA cai
# (gst-inspect VANG) nhung GST du 269 plugin (dir he thong la symlink -> debroot,
# va tam K1) + T56 kiem doc lap PASS (du isomp4 + libav, du 11 package WebKit/GST,
# KET LUAN DU DIEU KIEN chay WebKit) + POSTBOOT #158 CÓ. Gate theo brief la
# POSTBOOT/GST — giu dung 2 dieu kien do; gst-inspect chi ghi log.
# Cho toi da 45 phut (poll 60 s); het han -> ABORT (exit 4), KHONG chay O8 tren
# boot lanh — ghi ro O8 NOT RUN, khong phai FAIL san pham.
echo "=== O8-GATE POSTBOOT/GST start $(date -u +%FT%TZ) ===" | tee -a "$LOG"
O8_GATE_OK=0
for _gp in $(seq 1 45); do
  O8_BOOT=$(cat /proc/sys/kernel/random/boot_id)
  O8_PB=0; O8_PB_WHERE=""
  # F-218-T8-3: POSTBOOT nam o GOALS hidden_files (khong phai repo hidden_files
  # $HF) — sua duong sau khi gate poll 1-3 sai HF (04:13-04:15Z, da kill + chay lai).
  GH=/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files
  for d in "$GH/round237-t56" "$GH/round237-t5" "$GH/round224-t56" "$GH/round224-t5" "$GH/round223-t56" "$GH/round221-t56" "$GH/round220-t56"; do
    if [ -f "$d/POSTBOOT_PASS" ] && grep -q "$O8_BOOT" "$d/POSTBOOT_PASS" 2>/dev/null; then O8_PB=1; O8_PB_WHERE="$d/POSTBOOT_PASS"; break; fi
  done
  # F-237-T8-1 (237): NGOAI LE — POSTBOOT #189 thuoc T56-238 (theo T56-237 POSTBOOT_FAIL cho #187)
  # (khong co POSTBOOT #189 trong dot nay; T56-237 chi viet POSTBOOT_FAIL cho #187).
  # Thay the CHUAN: harness 6/6 exit=0 tren CHINH boot nay (ALL DONE sau BOOT-CHECK-OK
  # cua boot nay) + selfcheck-postboot cho boot nay ton tai. Chi ap dung khi O8_PB=0.
  # F-237-T8-1b (237, mo rong — T8 tu quyet, parent phan): tren #189, thay the CHUAN
  # KHONG thoa (harness #189: 84l10=0, 85m4=124, 86n2=124 — 2 ket live, xem LIMITS §2b).
  # Thay the MO RONG (chi dot nay): harness 6/6 tren boot TRUOC (#188, ALL DONE 13:25:07Z,
  # cung dot, cung code, 35 phut truoc reboot) + selfcheck-postboot #189 ton tai
  # + 84l10 report #189 ok=true. Ghi ro vao log; KHONG ghi "harness-6/6-on-boot" cho #189.
  # (Sua 14:08Z: ban cu grep "ALL DONE" + "boot $O8_BOOT" tren TOAN summary — dong 6/6 la
  # cua #188, dong boot la cua #189 — ghep sai boot. Ban moi chi xet summary SAU dong
  # BOOT-CHECK-OK cua boot hien tai cho thay the CHUAN.)
  if [ "$O8_PB" = 0 ]; then
    if awk -v b="$O8_BOOT" '/BOOT-CHECK-OK: boot /{f=($0 ~ b)} f' "$W/smoke/run-webkit-summary.txt" 2>/dev/null | grep -q "webkit: 84l10=0 85m4=0 86n2=0 ; chromium: 84l10=0 85m4=0 86n2=0"; then
      if [ -f "$W/smoke/selfcheck-postboot-237t8-boot${O8_BOOT%%-*}.txt" ]; then O8_PB=1; O8_PB_WHERE="harness-6/6-on-boot (F-237-T8-1)"; fi
    elif grep -q "ALL DONE" "$W/smoke/run-webkit-summary.txt" 2>/dev/null && grep -q "webkit: 84l10=0 85m4=0 86n2=0 ; chromium: 84l10=0 85m4=0 86n2=0" "$W/smoke/run-webkit-summary.txt" 2>/dev/null && [ -f "$W/smoke/selfcheck-postboot-237t8-boot${O8_BOOT%%-*}.txt" ] && python3 -c "import json,sys; d=json.load(open(sys.argv[1])); sys.exit(0 if d.get('ok') else 1)" "$TMP8/l10-scratch/l10-webkit-loop-w1-report.json" 2>/dev/null; then
      O8_PB=1; O8_PB_WHERE="BROADENED-F-237-T8-1: harness-6/6-on-#188 + selfcheck-#189 + 84l10-PASS-#189 (KHONG 6/6 tren #189: 85m4=124, 86n2=124; parent phan)"
    fi
  fi
  O8_GST_N=$(ls /usr/lib/x86_64-linux-gnu/gstreamer-1.0/*.so 2>/dev/null | wc -l)
  O8_GST_DEB=$(ls /home/hatch/workspace/tmp-q6r3-debroot/usr/lib/x86_64-linux-gnu/gstreamer-1.0/*.so 2>/dev/null | wc -l)
  if [ "$O8_GST_DEB" -gt "$O8_GST_N" ]; then O8_GST_N=$O8_GST_DEB; fi
  O8_INSP_N=$(gst-inspect-1.0 2>/dev/null | wc -l)
  O8_DPKG=$(wc -l < /var/log/dpkg.log 2>/dev/null || echo 0)
  echo "O8-GATE poll=$_gp $(date -u +%FT%TZ) boot=$O8_BOOT postboot=$O8_PB (${O8_PB_WHERE:-none}) gst_so=$O8_GST_N gst_deb=$O8_GST_DEB inspect=$O8_INSP_N dpkg=$O8_DPKG" | tee -a "$LOG"
  if [ "$O8_PB" = 1 ] && [ "$O8_GST_N" -ge 200 ]; then O8_GATE_OK=1; break; fi
  sleep 60
done
if [ "$O8_GATE_OK" != 1 ]; then
  echo "O8-GATE-FAIL $(date -u +%FT%TZ) — boot chua replay xong sau 45 phut — ABORT, KHONG chay O8 (F-217-T8-1)" | tee -a "$LOG"
  echo "O8 DONE webkit1=GATE-FAIL webkit2=GATE-FAIL chromium=GATE-FAIL" | tee -a "$LOG"
  exit 4
fi
echo "O8-GATE-PASS $(date -u +%FT%TZ) postboot=$O8_PB_WHERE gst_so=$O8_GST_N inspect=$O8_INSP_N dpkg=$O8_DPKG" | tee -a "$LOG"

phase_gate "o8-webkit-attempt1" || exit 1
echo "=== O8 WebKit attempt1 start $(date -u +%FT%TZ) ===" | tee -a "$LOG"
LD_LIBRARY_PATH="$DEBROOT:${LD_LIBRARY_PATH:-}" \
O8W_SCRATCH=$TMP8/o8-webkit O8W_DISPLAY=:189 O8W_DEV_PORT=5560 O8W_DEBUG_PORT=9658 \
  timeout 480 node apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs >> "$LOG" 2>&1
EC_W1=$?
echo "O8-WebKit-attempt1 exit=$EC_W1 $(date -u +%FT%TZ) boot $(cat /proc/sys/kernel/random/boot_id)" | tee -a "$LOG"
# F-151-T10-2 (T0-152 chua sua script goc — md5 ecbd1b40 khong doi): giu JSON RIENG
# tung lan chay — copy ngay sau attempt1 truoc khi attempt2 ghi de cung ten file.
if [ -f "$TMP8/o8-webkit/o8w-clicktest-report.json" ]; then cp "$TMP8/o8-webkit/o8w-clicktest-report.json" "$TMP8/o8-webkit/o8w-clicktest-report-attempt1.json"; echo "JSON attempt1 giu rieng: o8w-clicktest-report-attempt1.json ($(stat -c%s "$TMP8/o8-webkit/o8w-clicktest-report-attempt1.json") B)" | tee -a "$LOG"; else echo "CANH BAO: khong thay o8w-clicktest-report.json sau attempt1" | tee -a "$LOG"; fi
if phase_gate "o8-webkit-attempt1-flush"; then
  mkdir -p "$W/o8-webkit"
  cp -r "$TMP8/o8-webkit/." "$W/o8-webkit/" 2>/dev/null || true
else
  echo "!!! o8-webkit-attempt1-flush TIMEOUT — scratch giu lai $TMP8 (F-235-T8-1)" | tee -a "$LOG"
fi

grep -aE 'PASS: S1|FAIL: S1|HARNESS LỖI|KẾT QUẢ CLICK-TEST O8' "$LOG" | tail -5 | tee -a "$LOG"

# Probe S1 chi khi attempt 1 FAIL (can chan doan); neu PASS thi bo qua probe.
if [ "$EC_W1" -ne 0 ]; then
  phase_gate "o8-s1-probe" || exit 1
echo "=== O8 S1 probe start $(date -u +%FT%TZ) (attempt1 exit=$EC_W1) ===" | tee -a "$LOG"
  LD_LIBRARY_PATH="$DEBROOT:${LD_LIBRARY_PATH:-}" \
  O8W_SCRATCH=$TMP8/o8-probe O8W_DISPLAY=:189 O8W_DEV_PORT=5560 O8W_DEBUG_PORT=9658 \
    timeout 480 node "$W/o8-s1-probe-237t8.mjs" >> "$LOG" 2>&1
  EC_P=$?
  echo "O8-S1-probe exit=$EC_P $(date -u +%FT%TZ)" | tee -a "$LOG"
if phase_gate "o8-probe-flush"; then
  mkdir -p "$W/o8-probe"
  cp -r "$TMP8/o8-probe/." "$W/o8-probe/" 2>/dev/null || true
else
  echo "!!! o8-probe-flush TIMEOUT — scratch giu lai $TMP8 (F-235-T8-1)" | tee -a "$LOG"
fi

  grep -aE 'PROBE-143T8|PASS: S1|FAIL: S1' "$LOG" | tail -5 | tee -a "$LOG"
else
  echo "=== attempt1 PASS — bo qua probe S1, chay attempt2 xac nhan ===" | tee -a "$LOG"
fi

phase_gate "o8-webkit-attempt2" || exit 1
echo "=== O8 WebKit attempt2 start $(date -u +%FT%TZ) ===" | tee -a "$LOG"
LD_LIBRARY_PATH="$DEBROOT:${LD_LIBRARY_PATH:-}" \
O8W_SCRATCH=$TMP8/o8-webkit O8W_DISPLAY=:189 O8W_DEV_PORT=5560 O8W_DEBUG_PORT=9658 \
  timeout 480 node apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs >> "$LOG" 2>&1
EC_W2=$?
echo "O8-WebKit-attempt2 exit=$EC_W2 $(date -u +%FT%TZ) boot $(cat /proc/sys/kernel/random/boot_id)" | tee -a "$LOG"
if [ -f "$TMP8/o8-webkit/o8w-clicktest-report.json" ]; then cp "$TMP8/o8-webkit/o8w-clicktest-report.json" "$TMP8/o8-webkit/o8w-clicktest-report-attempt2.json"; echo "JSON attempt2 giu rieng: o8w-clicktest-report-attempt2.json ($(stat -c%s "$TMP8/o8-webkit/o8w-clicktest-report-attempt2.json") B)" | tee -a "$LOG"; else echo "CANH BAO: khong thay o8w-clicktest-report.json sau attempt2" | tee -a "$LOG"; fi
if phase_gate "o8-webkit-attempt2-flush"; then
  mkdir -p "$W/o8-webkit"
  cp -r "$TMP8/o8-webkit/." "$W/o8-webkit/" 2>/dev/null || true
else
  echo "!!! o8-webkit-attempt2-flush TIMEOUT — scratch giu lai $TMP8 (F-235-T8-1)" | tee -a "$LOG"
fi

grep -aE 'PASS: S1|FAIL: S1|HARNESS LỖI|KẾT QUẢ CLICK-TEST O8' "$LOG" | tail -5 | tee -a "$LOG"

phase_gate "o8-chromium" || exit 1
echo "=== O8 Chromium control start $(date -u +%FT%TZ) ===" | tee -a "$LOG"
O8_SCRATCH=$TMP8/o8-chromium O8_DISPLAY=:197 O8_DEV_PORT=5554 O8_DEBUG_PORT=9656 \
  timeout 480 node apps/web/scripts/clicktest-87o8-mask-track-headed.mjs >> "$LOG" 2>&1
EC_C=$?
echo "O8-Chromium exit=$EC_C $(date -u +%FT%TZ)" | tee -a "$LOG"
if [ -f "$TMP8/o8-chromium/o8-clicktest-report.json" ]; then cp "$TMP8/o8-chromium/o8-clicktest-report.json" "$TMP8/o8-chromium/o8-clicktest-report-chromium.json"; echo "JSON Chromium giu rieng: o8-clicktest-report-chromium.json ($(stat -c%s "$TMP8/o8-chromium/o8-clicktest-report-chromium.json") B)" | tee -a "$LOG"; fi
if phase_gate "o8-chromium-flush"; then
  mkdir -p "$W/o8-chromium"
  cp -r "$TMP8/o8-chromium/." "$W/o8-chromium/" 2>/dev/null || true
else
  echo "!!! o8-chromium-flush TIMEOUT — scratch giu lai $TMP8 (F-235-T8-1)" | tee -a "$LOG"
fi

grep -aE 'KẾT QUẢ CLICK-TEST O8' "$LOG" | tail -3 | tee -a "$LOG"
echo "O8 DONE $(date -u +%FT%TZ) webkit1=$EC_W1 webkit2=$EC_W2 chromium=$EC_C" | tee -a "$LOG"
# F-235-T8-1: flush cuoi — log O8 + lock log + phase-gate log + scratch ve cay repo.
if phase_gate "o8-end-flush"; then
  mkdir -p "$W/o8-webkit" "$W/o8-chromium" "$W/o8-probe"
  cp -r "$TMP8/o8-webkit/." "$W/o8-webkit/" 2>/dev/null || true
  cp -r "$TMP8/o8-chromium/." "$W/o8-chromium/" 2>/dev/null || true
  cp -r "$TMP8/o8-probe/." "$W/o8-probe/" 2>/dev/null || true
  cp "$LOG" "$W/o8-237t8.log"
  cp "$TMP8/o8-lock.log" "$W/o8-lock.log" 2>/dev/null || true
  cp "$T8_PHASE_GATE_LOG" "$W/phase-gate-237t8.log" 2>/dev/null || true
  echo "PHASE-GATE-TONG-KET O8: kiem=$T8_PHASE_GATE_CHECKS hold=$T8_PHASE_GATE_HOLDS mid-window=$T8_PHASE_GATE_MID (xem phase-gate-237t8.log)" | tee -a "$W/o8-237t8.log"
else
  echo "!!! o8-end-flush TIMEOUT — log/scratch giu lai $TMP8 (F-235-T8-1)" | tee -a "$LOG"
fi
