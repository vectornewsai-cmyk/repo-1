#!/bin/bash
# diag-stall-237t8.sh — Đợt 142 T8: dump bằng chứng chẩn đoán khi kẹt evaluate.
# Quyết parent đợt 136 §12.3(i): bước (1) watchdog chẩn đoán + bước (4) lưu
# dmesg + journalctl -k sau mỗi lần kẹt. CHẨN ĐOÁN-ONLY: chỉ đọc + ghi log,
# không kill process, không đổi production, không đổi verdict harness.
# Cách gọi: diag-stall-237t8.sh <label> [devUrl]
#   label: tên pha kẹt, vd "85m4-sampleFor-P1" / "86n2-timeout124"
#   devUrl: http://127.0.0.1:<port>/ của vite dev (có thể rỗng -> bỏ qua kiểm HTTP)
# Ghi vào: hidden_files/round237-t8/smoke/stall-<label-sạch>-<epoch>/
set -u
LABEL_RAW="${1:-unknown}"
DEV_URL="${2:-}"
T8=/home/hatch/workspace/repo-1/hidden_files/round237-t8
# F-235-T8-1 (235): T8_DIAG_BASE cho phep driver dem dump ra /tmp trong luc chay pha
# (mac dinh $T8/smoke — giu nguyen khi chay doc lap ngoai driver).
LABEL=$(printf "%s" "$LABEL_RAW" | tr -cs 'A-Za-z0-9._-' '_')
TS=$(date +%s)
DIAG_BASE="${T8_DIAG_BASE:-$T8/smoke}"
OUT="$DIAG_BASE/stall-$LABEL-$TS"
mkdir -p "$OUT"
{
  echo "diag-stall start $(date -u +%H:%M:%SZ) label=$LABEL_RAW devUrl=${DEV_URL:-<rong>} boot $(cat /proc/sys/kernel/random/boot_id)"
} > "$OUT/README.txt"
# ps/RSS các process liên quan kẹt (MiniBrowser/WebKitWebProcess/vite/node)
ps aux | grep -E 'MiniBrowser|WebKitWebProcess|vite|node|chromium|chrome' | grep -v grep > "$OUT/ps.txt" 2>&1
ps -eo pid,ppid,rss,vsz,etime,comm --sort=-rss | head -30 > "$OUT/ps-top-rss.txt" 2>&1
# /proc/meminfo ĐẦY ĐỦ (kèm dòng Balloon) + free
cat /proc/meminfo > "$OUT/meminfo.txt" 2>&1
free -m > "$OUT/free.txt" 2>&1
cat /proc/loadavg > "$OUT/loadavg.txt" 2>&1
# vite còn trả HTTP không
if [ -n "$DEV_URL" ]; then
  curl -s -o /dev/null -w "http_code=%{http_code} time_total=%{time_total}s\n" --max-time 10 "$DEV_URL" > "$OUT/vite-http.txt" 2>&1 || echo "curl loi exit=$?" >> "$OUT/vite-http.txt"
else
  echo "khong co devUrl — bo qua kiem vite HTTP" > "$OUT/vite-http.txt"
fi
# dmesg + journalctl -k (bước 4) — lưu NGAY trước khi reboot xóa
dmesg > "$OUT/dmesg.txt" 2>&1 || echo "dmesg loi exit=$?" > "$OUT/dmesg.txt"
dmesg 2>&1 | tail -100 > "$OUT/dmesg-tail100.txt" 2>&1
journalctl -k --no-pager 2>/dev/null | tail -200 > "$OUT/journalctl-k-tail200.txt" 2>&1 || echo "journalctl -k khong doc duoc (exit=$?)" > "$OUT/journalctl-k-tail200.txt"
echo "diag-stall done $(date -u +%H:%M:%SZ) -> $OUT" >> "$OUT/README.txt"
echo "$OUT"
