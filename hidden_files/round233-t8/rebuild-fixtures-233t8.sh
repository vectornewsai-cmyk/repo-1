#!/bin/bash
# rebuild-fixtures-233t8.sh — Đợt 142 T8: tạo lại fixture /tmp (boot bde599df,
# btime 22:48:05Z 18/11 — fixture MẤT theo reboot #25 trong lúc đóng sổ đợt 141, rebuild sau gate)
# . Lệnh ffmpeg đúng spec các doc gốc
# (D8 §2.2, I7 §8, L10 §1); ffmpeg 8.1.2 xác định nên md5 phải khớp đợt 125
# (chỉ có 8 ký tự đầu trong doc đợt 125: hevc ba0c7c62, i7 f05daed8,
# h-30s fbaa3d1a, g-4s a1fb8549). blend-tp-ocean-a50 / blend-tp-slov-a085
# nằm ở hidden_files/*/media/ (bền qua reboot) — chỉ kiểm tra, không build lại.
set -u
mkdir -p /tmp/round76-d8 /tmp/round81-i7 /tmp/l10/clips /tmp/m4/clips /tmp/n2/clips
echo "--- hevc-a (libx265 1920x1080 2s + sine 440Hz AAC, faststart)"
ffmpeg -v error -y -f lavfi -i testsrc2=size=1920x1080:rate=30:duration=2 \
  -f lavfi -i sine=frequency=440:duration=2 \
  -c:v libx265 -pix_fmt yuv420p -c:a aac -movflags +faststart /tmp/round76-d8/hevc-a.mp4
echo "--- i7-clip-10s (testsrc2 640x360 10s libx264)"
ffmpeg -v error -y -f lavfi -i testsrc2=size=640x360:rate=30:duration=10 \
  -c:v libx264 -pix_fmt yuv420p /tmp/round81-i7/i7-clip-10s.mp4
echo "--- h-30s (testsrc2 320x180 30s libx264)"
ffmpeg -v error -y -f lavfi -i testsrc2=size=320x180:rate=30:duration=30 \
  -c:v libx264 -pix_fmt yuv420p /tmp/l10/clips/h_h264_320x180_30s.mp4
echo "--- g-4s (testsrc2 320x180 4s libx264)"
ffmpeg -v error -y -f lavfi -i testsrc2=size=320x180:rate=30:duration=4 \
  -c:v libx264 -pix_fmt yuv420p /tmp/l10/clips/g_h264_320x180_4s.mp4
echo "--- m4/n2 = copy byte-identical h-30s"
cp /tmp/l10/clips/h_h264_320x180_30s.mp4 /tmp/m4/clips/h_h264_320x180_30s.mp4
cp /tmp/l10/clips/h_h264_320x180_30s.mp4 /tmp/n2/clips/h_h264_320x180_30s.mp4
echo "--- md5 (ky vong dot 125: hevc ba0c7c62, i7 f05daed8, h fbaa3d1a, g a1fb8549)"
md5sum /tmp/round76-d8/hevc-a.mp4 /tmp/round81-i7/i7-clip-10s.mp4 \
  /tmp/l10/clips/h_h264_320x180_30s.mp4 /tmp/l10/clips/g_h264_320x180_4s.mp4 \
  /tmp/m4/clips/h_h264_320x180_30s.mp4 /tmp/n2/clips/h_h264_320x180_30s.mp4
echo "--- ffprobe"
for f in /tmp/round76-d8/hevc-a.mp4 /tmp/round81-i7/i7-clip-10s.mp4 /tmp/l10/clips/h_h264_320x180_30s.mp4 /tmp/l10/clips/g_h264_320x180_4s.mp4; do
  ffprobe -v error -show_entries stream=codec_name,width,height -show_entries format=duration -of default=nw=1 "$f"
done
echo "--- blend media ben (hidden_files, khong phai /tmp)"
md5sum ~/workspace/goals/capcut-clone-video-editor/hidden_files/round80-h4/media/blend-tp-ocean-a50.mp4 ~/workspace/goals/capcut-clone-video-editor/hidden_files/round81-i4/media/blend-tp-slov-a085.mp4 2>&1
ls -la ~/workspace/goals/capcut-clone-video-editor/hidden_files/round80-h4/media/blend-tp-ocean-a50.mp4 ~/workspace/goals/capcut-clone-video-editor/hidden_files/round81-i4/media/blend-tp-slov-a085.mp4 2>&1
