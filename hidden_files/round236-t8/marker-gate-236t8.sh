#!/bin/bash
# marker-gate-236t8.sh — T8-234: kiểm marker W1/DECODE MỘT LẦN (không sleep)
# trước MỖI khối ghi của test suite (nợ (j)-229 / §11 LIMITS 230 — F-230-T8-1:
# test suite 230 chỉ kiểm gate lúc bắt đầu, DECODE mở giữa chừng 02:48:52Z
# làm các lần ghi trong cửa thành ứng viên vi phạm).
# Dùng: source marker-gate-236t8.sh rồi gọi marker_gate <label-khối>
#   -> return 0: sạch, được ghi; return 1: marker hiện, KHÔNG ghi khối đó.
# Kiểm 7 đường marker thật (6 theo brief + repo-1/DECODE-MEASURING) + $T8_MARKER_EXTRA.
# KHÔNG ghi file nào — chỉ in stdout (ghi vào file trong cửa cũng là vi phạm).
# Chạy trực tiếp cũng được: bash marker-gate-236t8.sh [label] (exit 0/1).
G_MARKER=/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files
marker_gate() {
  local label="${1:-block}" found=""
  for p in /home/hatch/workspace/repo-1/W1-ACTIVE "$G_MARKER/W1-ACTIVE" "$G_MARKER/round236-t4/W1-ACTIVE"; do
    [ -f "$p" ] && found="$found W1:$p"
  done
  for p in "$G_MARKER/round236-t4/DECODE-MEASURING" "$G_MARKER/DECODE-MEASURING" /home/hatch/workspace/repo-1/DECODE-MEASURING /home/hatch/workspace/repo-1/hidden_files/DECODE-MEASURING; do
    [ -f "$p" ] && found="$found DECODE:$p"
  done
  if [ -n "${T8_MARKER_EXTRA:-}" ] && [ -f "$T8_MARKER_EXTRA" ]; then
    found="$found EXTRA:$T8_MARKER_EXTRA"
  fi
  if [ -n "$found" ]; then
    echo "MARKER-HOLD $label $(date -u +%FT%TZ) marker hien:$found — KHONG ghi khoi nay (luat W1/DECODE hop nhat)"
    return 1
  fi
  return 0
}
if [ "${BASH_SOURCE[0]}" = "$0" ]; then marker_gate "${1:-cli}"; exit $?; fi
