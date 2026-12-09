#!/bin/bash
# gate-check-237t8.sh — T8-227: kiểm gate W1/DECODE 2 LẦN trước MỌI lần chạy
# driver (luật W1/DECODE hợp nhất, T2-226 §7, hiệu lực từ đợt 227):
# kiểm thấy marker hiện mà vẫn ghi/xóa = VI PHẠM.
# Dùng: gate-check-237t8.sh [label] — exit 0 nếu cả 2 lần kiểm đều sạch,
# exit 1 + in tên marker nếu bất kỳ lần nào có marker.
# Đường marker theo waiter 226 (giữ nguyên, chỉ đổi round226-t4 -> round237-t4):
G=/home/hatch/workspace/goals/capcut-clone-video-editor/hidden_files
LABEL="${1:-gate-check}"
check_once() {
  local found=""
  for p in /home/hatch/workspace/repo-1/W1-ACTIVE "$G/W1-ACTIVE" "$G/round237-t4/W1-ACTIVE"; do
    [ -f "$p" ] && found="$found W1:$p"
  done
  for p in "$G/round237-t4/DECODE-MEASURING" "$G/DECODE-MEASURING" /home/hatch/workspace/repo-1/DECODE-MEASURING /home/hatch/workspace/repo-1/hidden_files/DECODE-MEASURING; do
    [ -f "$p" ] && found="$found DECODE:$p"
  done
  echo "$found"
}
M1=$(check_once)
if [ -n "$M1" ]; then
  echo "GATE-CHECK-236T8 $LABEL $(date -u +%FT%TZ) FAIL lan1:$M1 — KHONG chay driver, KHONG ghi (luat W1/DECODE hop nhat)"
  exit 1
fi
sleep 5
M2=$(check_once)
if [ -n "$M2" ]; then
  echo "GATE-CHECK-236T8 $LABEL $(date -u +%FT%TZ) FAIL lan2:$M2 — KHONG chay driver, KHONG ghi (luat W1/DECODE hop nhat)"
  exit 1
fi
echo "GATE-CHECK-236T8 $LABEL $(date -u +%FT%TZ) PASS 2/2 (W1+DECODE vang) boot=$(cat /proc/sys/kernel/random/boot_id) btime=$(awk '/^btime/{print $2}' /proc/stat)"
exit 0
