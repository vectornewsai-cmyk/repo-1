#!/bin/bash
# phase-gate-237t8.sh — T8-235: KIEM MARKER THEO TUNG PHA/LAN CHAY (quy tac moi (h)-234,
# chap nhan de xuat T8-234 — F-234-T8-1/F-234-T8-2: driver khoi dong sach nhung khong
# kiem lai marker theo pha, ghi log trong cua DECODE b/d cua P3).
# Source tu driver harness (run-webkit/run-chromium) + O8; KHONG tu chay de ghi file repo.
#
# Thiet ke (de xuat T8-234, parent chap nhan o (h)-234):
#  (1) Truoc MOI pha/lan chay: phase_gate <label> — kiem 7 duong marker; marker hien
#      thi MARKER-HOLD, cho 30 s roi kiem lai (tran 1800 s cho launch — qua tran thi
#      FAIL-LOUD dung driver, KHONG launch trong cua). Log kiem tung pha vao
#      $T8_PHASE_GATE_LOG (trong /tmp — ngoai cay repo/goals).
#  (2) Trong luc pha chay: moi lan ghi cua driver deu DEM RA $TMP8 (/tmp), KHONG ghi
#      truc tiep vao cay repo/goals — vi vay cua mo GIUA pha khong gay ghi trong cua.
#      Driver poll marker moi vong poll (10 s) va ghi PHASE-MID-WINDOW vao log /tmp.
#      Pha KHONG bi giet giua chung: do live can chay het de co bang chung ket; luat
#      tinh LAN GHI trong cua, va moi lan ghi da dem ra /tmp. Parent phan thiet ke nay.
#  (3) Truoc khi nha lock vite + truoc khi flush log/scratch ve cay repo:
#      phase_gate_release (tran 900 s; qua tran van nha lock de khong ket T4 + tu bao
#      FORCED-RELEASE) / phase_gate (cho den khi vang).
#  (4) Ngoai le biet truoc, KHONG thuoc driver nay: vite config (.mjs ghi vao
#      apps/web/vite.*.config.mjs) + vite .vite cache chi ghi LUC KHOI DONG vite
#      (ngay sau phase_gate PASS, trong khe sach); khong ghi lai giua pha.
# Ho tro T8_MARKER_EXTRA (test) nhu marker-gate-237t8.sh.
G_PHASE=/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files
T8_MARKER_PATHS=(
  /home/hatch/workspace/repo-1/W1-ACTIVE
  "$G_PHASE/W1-ACTIVE"
  "$G_PHASE/round237-t4/W1-ACTIVE"
  "$G_PHASE/round237-t4/DECODE-MEASURING"
  "$G_PHASE/DECODE-MEASURING"
  /home/hatch/workspace/repo-1/DECODE-MEASURING
  /home/hatch/workspace/repo-1/hidden_files/DECODE-MEASURING
)
T8_PHASE_GATE_LOG="${T8_PHASE_GATE_LOG:-/tmp/t8-237-run/phase-gate-237t8.log}"
T8_PHASE_GATE_HOLDS=0
T8_PHASE_GATE_CHECKS=0
T8_PHASE_GATE_MID=0
# In ra danh sach marker dang hien (chuoi rong = sach). CHI DOC, khong ghi file.
marker_list_now() {
  local found="" p
  for p in "${T8_MARKER_PATHS[@]}"; do [ -f "$p" ] && found="$found $p"; done
  if [ -n "${T8_MARKER_EXTRA:-}" ] && [ -f "$T8_MARKER_EXTRA" ]; then found="$found EXTRA:$T8_MARKER_EXTRA"; fi
  printf '%s' "$found"
}
phase_gate_log() {
  mkdir -p "$(dirname "$T8_PHASE_GATE_LOG")" 2>/dev/null
  printf '%s\n' "$1" >> "$T8_PHASE_GATE_LOG"
}
# Kiem truoc MOI pha/lan chay; HOAN (cho) khi marker hien. Tran 1800 s -> return 1.
phase_gate() {
  local label="${1:-phase}" found="" waited=0
  while [ "$waited" -lt 1800 ]; do
    T8_PHASE_GATE_CHECKS=$((T8_PHASE_GATE_CHECKS+1))
    found="$(marker_list_now)"
    if [ -z "$found" ]; then
      phase_gate_log "PHASE-GATE $label $(date -u +%FT%TZ) PASS (cho ${waited}s; kiem lan $T8_PHASE_GATE_CHECKS; 7/7 VANG) boot=$(cat /proc/sys/kernel/random/boot_id)"
      return 0
    fi
    T8_PHASE_GATE_HOLDS=$((T8_PHASE_GATE_HOLDS+1))
    phase_gate_log "PHASE-GATE $label $(date -u +%FT%TZ) MARKER-HOLD #$T8_PHASE_GATE_HOLDS (cho ${waited}s/1800s) markers:$found — HOAN pha, kiem lai sau 30 s"
    sleep 30; waited=$((waited+30))
  done
  phase_gate_log "PHASE-GATE $label $(date -u +%FT%TZ) TIMEOUT-1800s — marker VAN HIEN:$found — FAIL-LOUD, KHONG launch pha"
  return 1
}
# Kiem truoc khi NHA LOCK; tran 900 s -> return 2 (caller van nha + tu bao FORCED).
phase_gate_release() {
  local label="${1:-release}" found="" waited=0
  while [ "$waited" -lt 900 ]; do
    T8_PHASE_GATE_CHECKS=$((T8_PHASE_GATE_CHECKS+1))
    found="$(marker_list_now)"
    if [ -z "$found" ]; then
      phase_gate_log "PHASE-GATE-RELEASE $label $(date -u +%FT%TZ) PASS (cho ${waited}s) boot=$(cat /proc/sys/kernel/random/boot_id)"
      return 0
    fi
    T8_PHASE_GATE_HOLDS=$((T8_PHASE_GATE_HOLDS+1))
    phase_gate_log "PHASE-GATE-RELEASE $label $(date -u +%FT%TZ) MARKER-HOLD #$T8_PHASE_GATE_HOLDS (cho ${waited}s/900s) markers:$found — HOAN nha lock"
    sleep 30; waited=$((waited+30))
  done
  phase_gate_log "PHASE-GATE-RELEASE $label $(date -u +%FT%TZ) FORCED-RELEASE sau 900 s — marker VAN HIEN:$found — caller van nha lock + TU BAO de parent phan"
  return 2
}
# Kiem 1 lan (truoc moi lan flush); return 0 sach / 1 hold.
phase_gate_now() {
  local label="${1:-flush}" found=""
  T8_PHASE_GATE_CHECKS=$((T8_PHASE_GATE_CHECKS+1))
  found="$(marker_list_now)"
  if [ -z "$found" ]; then
    phase_gate_log "PHASE-GATE-NOW $label $(date -u +%FT%TZ) PASS (7/7 VANG)"
    return 0
  fi
  phase_gate_log "PHASE-GATE-NOW $label $(date -u +%FT%TZ) HOLD markers:$found"
  return 1
}
