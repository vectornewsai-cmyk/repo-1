#!/bin/bash
# test-fail-loud-232t8.sh — Kiểm chứng sửa F-225-T8-1 (driver FAIL LOUD khi
# thiếu check-fresh). Chạy: bash test-fail-loud-232t8.sh
# Các test trích CODE THẬT từ driver (awk giữa marker) rồi chạy, không chạy
# lại bản copy tay — trừ T2 chạy driver thật (thiếu file -> dừng trước Xvfb).
T8=/home/hatch/workspace/repo-1/hidden_files/round232-t8
PASS=0; FAIL=0
# PER-BLOCK-MARKER-231
# F-230-T8-1 / (j)-229: kiem marker truoc MOI khoi ghi (per-block).
source "$T8/marker-gate-232t8.sh"
SKIP=0
skip() { echo "SKIP $1 (marker hold — chay lai sau khi marker vang)"; SKIP=$((SKIP+1)); }
ok()   { echo "PASS: $1"; PASS=$((PASS+1)); }
bad()  { echo "FAIL: $1"; FAIL=$((FAIL+1)); }

# T1 — tĩnh: cả hai driver còn fallback im lặng không? pre-check có trước Xvfb không?
for d in run-webkit-232t8.sh run-chromium-232t8.sh; do
  if grep -q '|| echo "OK maxspan=?' "$T8/$d"; then bad "T1 $d còn fallback im lặng"; else ok "T1 $d không còn fallback im lặng"; fi
  if grep -q 'FAIL-LOUD-CHECK-FRESH-MISSING' "$T8/$d" && grep -q 'FAIL-LOUD-CHECK-FRESH-SMOKE' "$T8/$d"; then ok "T1 $d có đủ 3 nhánh FAIL LOUD (missing/broken/smoke)"; else bad "T1 $d thiếu nhánh FAIL LOUD"; fi
  pre=$(grep -n 'FAIL-LOUD-PRECHECK-START' "$T8/$d" | cut -d: -f1)
  xvf=$(grep -n 'Xvfb \$DISP' "$T8/$d" | head -1 | cut -d: -f1)
  if [ -n "$pre" ] && [ -n "$xvf" ] && [ "$pre" -lt "$xvf" ]; then ok "T1 $d pre-check (dòng $pre) đứng TRƯỚC Xvfb (dòng $xvf)"; else bad "T1 $d pre-check không đứng trước Xvfb (pre=$pre xvf=$xvf)"; fi
  if grep -q 'FAIL-LOUD-LOOP-START' "$T8/$d" && grep -q 'FC_FAIL=1' "$T8/$d"; then ok "T1 $d có nhánh FAIL LOUD trong vòng poll"; else bad "T1 $d thiếu nhánh FAIL LOUD trong vòng poll"; fi
done

# T2 — hành vi, driver THẬT với check-fresh tạm vắng: phải exit 1 nhanh,
# ghi FAIL-LOUD vào summary, KHÔNG khởi động Xvfb :199, KHÔNG "ALL DONE".
if ! marker_gate "T2"; then skip "T2"; else
CF="$T8/check-fresh-232t8.py"
CF_MD5_BEFORE=$(md5sum "$CF" | cut -d' ' -f1)
mv "$CF" "$CF.hidden-test"
trap 'mv -f "$CF.hidden-test" "$CF" 2>/dev/null; true' EXIT
# F-228-T8-2 (228): T2 chạy driver thật — driver truncate live summary
# (": > $SUM") rồi ghi FAIL-LOUD. Chạy T2 SAU harness sẽ HỦY summary thật
# (đúng chuyện đã xảy ra đợt 227 lúc 10:31:28Z — xem LIMITS 228 §11).
# Lưu summary hiện có sang /tmp trước, khôi phục sau khi kiểm xong;
# nếu trước đó chưa có summary thì xóa file FAIL-LOUD để trả trạng thái cũ.
HAVE_SUM_BACKUP=0
if [ -f "$T8/smoke/run-webkit-summary.txt" ]; then cp "$T8/smoke/run-webkit-summary.txt" /tmp/fail-loud-t2-sum-backup.txt; HAVE_SUM_BACKUP=1; fi
rm -f "$T8/smoke/run-webkit-summary.txt"
START_S=$(date +%s)
timeout 60 bash "$T8/run-webkit-232t8.sh" > /tmp/fail-loud-t2.out 2>&1
RC=$?
ELAPSED=$(( $(date +%s) - START_S ))
SUM="$T8/smoke/run-webkit-summary.txt"
if [ "$RC" -eq 1 ]; then ok "T2 driver thật exit=1 khi thiếu check-fresh (${ELAPSED}s)"; else bad "T2 driver thật exit=$RC (muốn 1)"; fi
if grep -q 'FAIL-LOUD-CHECK-FRESH-MISSING' "$SUM" 2>/dev/null; then ok "T2 summary ghi FAIL-LOUD-CHECK-FRESH-MISSING"; else bad "T2 summary không ghi FAIL-LOUD"; fi
if grep -q 'ALL DONE' "$SUM" 2>/dev/null; then bad "T2 summary vẫn có ALL DONE"; else ok "T2 summary không có ALL DONE"; fi
if pgrep -f 'Xvfb :199' >/dev/null 2>&1; then bad "T2 Xvfb :199 vẫn chạy sau khi driver dừng"; else ok "T2 không có Xvfb :199 nào được khởi động"; fi
# F-228-T8-2: khôi phục live summary đã lưu (hoặc xóa file FAIL-LOUD nếu trước đó chưa có).
if [ "$HAVE_SUM_BACKUP" = 1 ]; then cp /tmp/fail-loud-t2-sum-backup.txt "$T8/smoke/run-webkit-summary.txt" && ok "T2 live summary được khôi phục byte-identical sau khi kiểm" || bad "T2 KHÔNG khôi phục được live summary"; else rm -f "$T8/smoke/run-webkit-summary.txt"; ok "T2 không có live summary trước đó — đã dọn file FAIL-LOUD"; fi
if [ "$HAVE_SUM_BACKUP" = 1 ] && [ "$(md5sum "$T8/smoke/run-webkit-summary.txt" | cut -d' ' -f1)" = "$(md5sum /tmp/fail-loud-t2-sum-backup.txt | cut -d' ' -f1)" ]; then ok "T2 live summary khôi phục đúng md5"; elif [ "$HAVE_SUM_BACKUP" = 1 ]; then bad "T2 live summary khôi phục SAI md5"; fi
trap - EXIT
mv -f "$CF.hidden-test" "$CF"
CF_MD5_AFTER=$(md5sum "$CF" | cut -d' ' -f1)
if [ "$CF_MD5_BEFORE" = "$CF_MD5_AFTER" ]; then ok "T2 check-fresh khôi phục byte-identical (md5 $CF_MD5_AFTER)"; else bad "T2 check-fresh khôi phục KHÁC md5 ($CF_MD5_BEFORE -> $CF_MD5_AFTER)"; fi
fi

# T3 — pre-check code THẬT (trích giữa marker) chạy trong subshell:
#   (a) file có -> PASS + CHECK-FRESH-OK; (b) T8 rỗng -> exit 1 + FAIL-LOUD.
if ! marker_gate "T3"; then skip "T3 pre-check that"; else
for d in run-webkit-232t8.sh run-chromium-232t8.sh; do
  awk '/FAIL-LOUD-PRECHECK-START/{f=1} f{print} /FAIL-LOUD-PRECHECK-END/{f=0}' "$T8/$d" > /tmp/precheck-real-232t8.sh
  mkdir -p /tmp/precheck-t8/smoke
  if ( T8="$T8" SUM=/tmp/precheck-t8/sum.txt; : > "$SUM"; source /tmp/precheck-real-232t8.sh; echo PRECHECK-PASSED ) 2>/dev/null | grep -q 'PRECHECK-PASSED'; then
    ok "T3 $d pre-check thật PASS khi file có"
  else bad "T3 $d pre-check thật KHÔNG pass khi file có"; fi
  if ( T8=/tmp/precheck-t8 SUM=/tmp/precheck-t8/sum2.txt; : > "$SUM"; source /tmp/precheck-real-232t8.sh ) 2>/tmp/precheck-t3b.err; then
    bad "T3 $d pre-check thật KHÔNG dừng khi file vắng"
  else
    if grep -q 'FAIL-LOUD-CHECK-FRESH-MISSING' /tmp/precheck-t8/sum2.txt; then ok "T3 $d pre-check thật exit!=0 + FAIL-LOUD khi file vắng"; else bad "T3 $d pre-check thật dừng nhưng không ghi FAIL-LOUD"; fi
  fi
done
fi

# T4 — vòng poll code THẬT (trích giữa marker) chạy mô phỏng:
#   fake node = sleep 300; log rỗng; T8 rỗng (không check-fresh).
#   Muốn: FAIL-LOUD trong SUM, sleep bị kill, FC_FAIL=1, break thoát vòng.
if ! marker_gate "T4"; then skip "T4 vong poll that"; else
for d in run-webkit-232t8.sh run-chromium-232t8.sh; do
  awk '/FAIL-LOUD-LOOP-START/{f=1;next} /FAIL-LOUD-LOOP-END/{f=0} f{print}' "$T8/$d" > /tmp/loopsnip-real-232t8.sh
  SUM4=/tmp/loop-t4-sum.txt; : > "$SUM4"
  sleep 300 & NODE_PID=$!
  T8=/tmp/precheck-t8 phase=webkit tag=84l10 log=/tmp/empty-232t8.log node_pid=$NODE_PID SUM="$SUM4" FC_FAIL=0 bash -c '
    block=$(cat /tmp/loopsnip-real-232t8.sh)
    while true; do eval "$block"; break; done; echo "AFTER fc=$FC_FAIL"
  ' > /tmp/loop-t4.out 2>&1
  # F-228-T8-1 (228): doi kill -0 ngay lap tuc -> poll toi da 2 s.
  # Ly do: sau khi subshell kill node, sleep co the con la zombie chua duoc
  # test-shell reap — kill -0 van tra ve 0 trong cua so do -> FAIL oan
  # (gap 2/3 lan chay: chromium run 1 + run 3; webkit may gap bat ky luc nao).
  dead=0; for _w in 1 2 3 4 5 6 7 8 9 10; do kill -0 $NODE_PID 2>/dev/null || { dead=1; break; }; sleep 0.2; done
  if [ "$dead" = 1 ]; then ok "T4 $d vòng poll thật kill node khi check-fresh lỗi"; else bad "T4 $d node vẫn sống"; kill $NODE_PID 2>/dev/null; fi
  if grep -q 'FAIL-LOUD-CHECK-FRESH' "$SUM4"; then ok "T4 $d SUM ghi FAIL-LOUD-CHECK-FRESH"; else bad "T4 $d SUM không ghi FAIL-LOUD"; fi
  if grep -q 'AFTER fc=1' /tmp/loop-t4.out; then ok "T4 $d FC_FAIL=1 sau block"; else bad "T4 $d FC_FAIL không =1"; fi
  # Chiều dương: T8 thật + log rỗng -> OK rc=0, FC_FAIL giữ 0.
  sleep 300 & NODE_PID=$!
  T8="$T8" phase=webkit tag=84l10 log=/tmp/empty-232t8.log node_pid=$NODE_PID SUM="$SUM4" FC_FAIL=0 bash -c '
    block=$(cat /tmp/loopsnip-real-232t8.sh)
    while true; do eval "$block"; break; done; echo "AFTER fc=$FC_FAIL"
  ' > /tmp/loop-t4b.out 2>&1
  if kill -0 $NODE_PID 2>/dev/null; then ok "T4 $d chiều dương: node sống, check-fresh OK"; kill $NODE_PID 2>/dev/null; else bad "T4 $d chiều dương: node bị kill oan"; fi
  if grep -q 'AFTER fc=0' /tmp/loop-t4b.out; then ok "T4 $d chiều dương: FC_FAIL giữ 0"; else bad "T4 $d chiều dương: FC_FAIL != 0"; fi
done
fi

# T5 — replay-wallclock FAIL LOUD khi thiếu check-fresh (F-225-T8-7).
if ! marker_gate "T5"; then skip "T5 replay-wallclock"; else
rm -rf /tmp/rw-test && mkdir -p /tmp/rw-test
cp "$T8/replay-wallclock-232t8.py" "$T8/replay-f-fix-232t8.py" /tmp/rw-test/
cp /home/hatch/workspace/repo-1/hidden_files/round197-t8/check-fresh-197t8.py /tmp/rw-test/ 2>/dev/null || true
if python3 /tmp/rw-test/replay-wallclock-232t8.py > /tmp/rw-t5.out 2>&1; then
  bad "T5 replay-wallclock KHÔNG dừng khi thiếu check-fresh-232t8.py"
else
  if grep -q 'FAIL-LOUD-CHECK-FRESH-MISSING' /tmp/rw-t5.out; then ok "T5 replay-wallclock dừng + FAIL-LOUD khi thiếu check-fresh"; else bad "T5 replay-wallclock dừng nhưng không ghi FAIL-LOUD"; fi
fi
fi

echo "=== test-fail-loud-232t8: PASS=$PASS FAIL=$FAIL SKIP=$SKIP ==="
if [ "$FAIL" -gt 0 ]; then exit 1; elif [ "$SKIP" -gt 0 ]; then exit 2; else exit 0; fi
