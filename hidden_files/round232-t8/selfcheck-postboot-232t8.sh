#!/bin/bash
# selfcheck-postboot-232t8.sh — T8-186 tu kiem postboot boot hien tai (thu tuc (i), mau F-156-T8-5)
set -u
W=/home/hatch/workspace/repo-1/hidden_files/round232-t8
OUT=$W/smoke/selfcheck-postboot-232t8-boot$(cat /proc/sys/kernel/random/boot_id | cut -c1-8).txt
# F-212-T8-1 (sua F-211-T8-2): ghi file RIENG theo boot_id — khong ghi de ket qua boot cu.
: > "$OUT"
{
echo "=== T8-203 selfcheck postboot $(date -u +%FT%TZ) boot=$(cat /proc/sys/kernel/random/boot_id) btime=$(awk '/^btime/{print $2}' /proc/stat) ($(date -d @$(awk '/^btime/{print $2}' /proc/stat) -u +%FT%TZ)) ==="
echo "--- lib 6/6 ---"
for lib in libgstreamer libEGL libavif libdw libevdev; do
  ls /usr/lib/x86_64-linux-gnu/ 2>/dev/null | grep -qi "$lib" && echo "$lib: CO" || echo "$lib: THIEU"
done
# F-183-T8-7 (184): libevent KIEM DUNG TEN FILE — grep "libevent" duong tinh gia
# vi match libevent_core-2.1.so.7 trong khi ldd can libevent-2.1.so.7
[ -e /usr/lib/x86_64-linux-gnu/libevent-2.1.so.7 ] && echo "libevent-2.1.so.7: CO" || echo "libevent-2.1.so.7: THIEU"
echo "--- GST plugins (F-186-T8-1: gst-inspect VANG thi so 0 la loi phuong phap do — dem them plugin dir) ---"; command -v gst-inspect-1.0 >/dev/null 2>&1 && gst-inspect-1.0 2>/dev/null | wc -l || echo "gst-inspect-1.0: VANG (gstreamer1.0-tools chua cai)"; echo -n "plugin dir .so count: "; ls /usr/lib/x86_64-linux-gnu/gstreamer-1.0/*.so 2>/dev/null | wc -l; echo -n "libgst* count: "; ls /usr/lib/x86_64-linux-gnu/libgst* 2>/dev/null | wc -l; [ -e /usr/lib/x86_64-linux-gnu/libgstreamer-1.0.so.0 ] && echo "libgstreamer-1.0.so.0: CO" || echo "libgstreamer-1.0.so.0: THIEU"
echo "--- F-192-T8-3: gst-plugin-scanner + gst-inspect truoc pha WebKit dau tien ---"; command -v gst-plugin-scanner >/dev/null 2>&1 && echo "gst-plugin-scanner: CO ($(command -v gst-plugin-scanner))" || echo "gst-plugin-scanner: VANG"; command -v gst-inspect-1.0 >/dev/null 2>&1 && echo "gst-inspect-1.0: CO" || echo "gst-inspect-1.0: VANG"
echo "--- dpkg.log ---"; wc -l /var/log/dpkg.log 2>/dev/null || echo "dpkg.log khong doc duoc"
echo "--- apt cache/lists ---"; ls /var/cache/apt/archives/*.deb 2>/dev/null | wc -l; ls /var/lib/apt/lists/ 2>/dev/null | wc -l
echo "--- RAM ---"; free -m | head -2; awk '/^Balloon:/{print}' /proc/meminfo
echo "--- dmesg/journalctl -k baseline ---"; dmesg 2>&1 | tail -5; journalctl -k --no-pager 2>/dev/null | tail -5 || echo "journalctl -k rong/khong co entry"
} | tee "$OUT"
