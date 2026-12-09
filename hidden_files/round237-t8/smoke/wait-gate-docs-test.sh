#!/bin/bash
# wait-gate-237t8.sh — T8-226 waiter: poll T4 .done + POSTBOOT boot mới, deadline 10:45Z.
# (SỬA 07:29Z sau reboot #171 → #172 lúc 07:25:36Z: POSTBOOT #171 hết hiệu lực;
#  chờ POSTBOOT boot mới. T4 đã đóng 07:14Z nhưng file tên
#  PHASE9_ROUND226_T4_LIMITS.md.done — xem F-226-T8-8.)
# SỬA F-225-T8-6: kiểm .done bằng [ -f .../.done ] — glob * KHÔNG khớp dotfile
# (waiter 225 báo t4=0 suốt dù .done đã có từ 04:36Z).
# SỬA F-226-T8-8 (227): T4-226 đổi tên .done thành PHASE9_ROUND226_T4_LIMITS.md.done
# (4.759 B, 07:15:05Z) nên kiểm đúng tên `.done` cũng MISS — từ đây chấp nhận
# CẢ HAI tên Ở CẢ HAI NƠI: `$G/round237-t4/.done`,
# `$G/round237-t4/PHASE9_ROUND237_T4_LIMITS.md.done`,
# `docs/PHASE9_ROUND237_T4_LIMITS.md.done` (T4-226 để .done cả 2 nơi).
# SỬA F-225-T8-9 + (g)-225 (luật W1 siết từ đợt 226): waiter KHÔNG ghi file
# khi marker W1 hay DECODE đang hiện — poll log giữ trong bộ nhớ (BUF),
# chỉ flush ra file khi cả 3 đường W1 VÀ cả 2 đường DECODE đều vắng; lúc
# thoát mà marker vẫn hiện thì KHÔNG ghi file, chỉ in buffer ra stdout
# (session buffer của agent, không phải file trên đĩa).
# G/W/DEADLINE cho phép ghi đè qua env để test (T8_WAIT_G/T8_WAIT_W/
# T8_WAIT_DEADLINE) — mặc định là đường thật của đợt 226.
G="${T8_WAIT_G:-/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files}"
W="${T8_WAIT_W:-/home/hatch/workspace/repo-1/hidden_files/round237-t8}"
LOG=$W/smoke/wait-gate-237t8.log
# F-229-T8-4 (230): BOOT_PREFIX mặc định lấy từ boot HIỆN TẠI
# ($(cut -c1-8 /proc/sys/kernel/random/boot_id), như test-waiter-glob đã làm
# với T8_TEST_BOOT_PREFIX) thay vì hard-code theo đợt — tránh waiter
# stale-prefix sau reboot (bài học F-229-T8-3: waiter phiên 1 suýt báo
# pb=1 giả từ POSTBOOT boot đã chết). Ghi đè qua env T8_EXPECT_BOOT_PREFIX
# vẫn giữ (test + trường hợp boot kỳ vọng khác boot hiện tại).
BOOT_PREFIX="${T8_EXPECT_BOOT_PREFIX:-$(cut -c1-8 /proc/sys/kernel/random/boot_id)}"
DEADLINE="${T8_WAIT_DEADLINE:-13:45}"
# F-229-T8-1: deadline dạng epoch (lần HH:MM kế tiếp) để sống qua nửa đêm —
# so sánh chuỗi HH:MM cũ hết hạn ngay khi qua 00:00Z (23:43 > 01:30).
# Nhận 3 dạng: epoch số, "+Ns" (test: hết hạn sau N giây), "HH:MM" (lần kế tiếp).
if [[ "$DEADLINE" =~ ^\+[0-9]+$ ]]; then
  DEADLINE_EPOCH=$(( $(date -u +%s) + ${DEADLINE#+} ))
elif [[ "$DEADLINE" =~ ^[0-9]{10,}$ ]]; then
  DEADLINE_EPOCH="$DEADLINE"
else
  DEADLINE_EPOCH=$(date -u -d "$(date -u +%F) ${DEADLINE}:00 UTC" +%s)
  NOW_EPOCH=$(date -u +%s)
  [ "$DEADLINE_EPOCH" -le "$NOW_EPOCH" ] && DEADLINE_EPOCH=$((DEADLINE_EPOCH + 86400))
fi
marker_present() {
  # 0 = có marker (W1 hoặc DECODE) — KHÔNG được ghi file; 1 = sạch.
  for p in /home/hatch/workspace/repo-1/W1-ACTIVE "$G/W1-ACTIVE" "$G/round237-t4/W1-ACTIVE"; do
    [ -f "$p" ] && return 0
  done
  for p in "$G/round237-t4/DECODE-MEASURING" /home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files/DECODE-MEASURING /home/hatch/workspace/repo-1/DECODE-MEASURING "$G/DECODE-MEASURING" /home/hatch/workspace/repo-1/hidden_files/DECODE-MEASURING; do
    [ -f "$p" ] && return 0
  done
  return 1
}
BUF=""
flush_buf() {
  # Chỉ ghi file khi không còn marker; nếu còn marker thì giữ buffer.
  if [ -n "$BUF" ] && ! marker_present; then
    printf '%s' "$BUF" >> "$LOG"
    BUF=""
  fi
}
log_line() {
  BUF="${BUF}$1
"
  flush_buf
}
echo "WAIT-GATE-236T8-START $(date -u +%FT%TZ) boot=$(cat /proc/sys/kernel/random/boot_id) deadline=${DEADLINE}Z (epoch $DEADLINE_EPOCH)"
log_line "WAIT-GATE-236T8-START $(date -u +%FT%TZ) boot=$(cat /proc/sys/kernel/random/boot_id) deadline=${DEADLINE}Z (epoch $DEADLINE_EPOCH)"
i=0
while true; do
  i=$((i+1))
  now=$(date -u +%FT%TZ)
  t4=0; pb=0
  [ -f "$G/round237-t4/.done" ] || [ -f "$G/round237-t4/PHASE9_ROUND237_T4_LIMITS.md.done" ] || [ -f "/home/hatch/workspace/repo-1/hidden_files/round237-t8/smoke/fake-g/docs/PHASE9_ROUND237_T4_LIMITS.md.done" ] && t4=1
  grep -lq "$BOOT_PREFIX" $G/round237-t56/POSTBOOT_PASS* 2>/dev/null && pb=1
  log_line "$now poll $i: t4=$t4 postboot236=$pb"
  if [ "$t4" = 1 ] && [ "$pb" = 1 ]; then
    log_line "$now GATE MET (t4=1 postboot236=1)"
    flush_buf
    if [ -n "$BUF" ]; then echo "GATE-MET-HELD-BUFFER (marker hien, khong ghi file):"; printf '%s' "$BUF"; fi
    echo "GATE-MET $now t4=1 postboot236=1"
    exit 0
  fi
  if [ "$(date -u +%s)" -gt "$DEADLINE_EPOCH" ]; then
    log_line "$now WAIT-DEADLINE ${DEADLINE}Z — GATE NOT MET (t4=$t4 postboot236=$pb)"
    flush_buf
    if [ -n "$BUF" ]; then echo "WAIT-DEADLINE-HELD-BUFFER (marker hien, khong ghi file):"; printf '%s' "$BUF"; fi
    echo "GATE-NOT-MET $now t4=$t4 postboot236=$pb"
    exit 1
  fi
  sleep 60
done
