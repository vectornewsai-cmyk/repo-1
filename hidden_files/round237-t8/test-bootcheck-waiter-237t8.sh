#!/bin/bash
# test-bootcheck-waiter-237t8.sh — T8-227: test BOOT-CHECK (F-226-T8-10) +
# waiter 3 đường .done (F-226-T8-8) + gate-check 2 lần (luật W1/DECODE hợp nhất).
# Chạy: bash test-bootcheck-waiter-237t8.sh — log smoke/test-bootcheck-waiter-237t8.log
# Mỗi test: PASS/FAIL 1 dòng; cuối in tổng. Không chạm file thật (fake G/W, env).
set -u
T8=/home/hatch/workspace/repo-1/hidden_files/round237-t8
LOG=$T8/smoke/test-bootcheck-waiter-237t8.log
# PER-BLOCK-MARKER-231
# F-230-T8-1 / (j)-229: kiem marker truoc MOI khoi ghi (per-block) — khong chi
# luc bat dau. marker_gate khong ghi file, chi in stdout; khoi bi hold thi
# SKIP (khong PASS/FAIL), chay lai sau khi marker vang. Thoat 2 = chua du
# du kien (co SKIP), khong phai FAIL.
source "$T8/marker-gate-237t8.sh"
SKIP=0
skip() { echo "SKIP $1 (marker hold — chay lai sau khi marker vang)"; SKIP=$((SKIP+1)); }
if ! marker_gate "log-truncate"; then echo "MARKER-HOLD log-truncate — test suite KHONG chay, khong ghi log"; exit 2; fi
: > "$LOG"
PASS=0; FAIL=0
t() { # t <ten> <lenh...>
  local name="$1"; shift
  if "$@" >> "$LOG" 2>&1; then echo "PASS $name" | tee -a "$LOG"; PASS=$((PASS+1)); else echo "FAIL $name" | tee -a "$LOG"; FAIL=$((FAIL+1)); fi
}
# --- Trích khối BOOT-CHECK thật từ driver (giữa marker BOOT-CHECK-START/END) ---
extract_bootcheck() { # $1=driver $2=out
  awk '/# BOOT-CHECK-START/{f=1;next} /# BOOT-CHECK-END/{f=0} f' "$1" > "$2"
}
if ! marker_gate "W0-extract"; then skip "W0-extract"; else
extract_bootcheck "$T8/run-webkit-237t8.sh" "$T8/smoke/bootcheck-webkit-extract.sh"
extract_bootcheck "$T8/run-chromium-237t8.sh" "$T8/smoke/bootcheck-chromium-extract.sh"
grep -q 'BOOT-MISMATCH' "$T8/smoke/bootcheck-webkit-extract.sh" && grep -q 'BOOT-CHECK-OK' "$T8/smoke/bootcheck-webkit-extract.sh" \
  && echo "PASS W0 webkit bootcheck block trich dung (co BOOT-MISMATCH + BOOT-CHECK-OK)" | tee -a "$LOG" && PASS=$((PASS+1)) \
  || { echo "FAIL W0 webkit bootcheck block trich sai" | tee -a "$LOG"; FAIL=$((FAIL+1)); }
grep -q 'BOOT-MISMATCH' "$T8/smoke/bootcheck-chromium-extract.sh" && grep -q 'BOOT-CHECK-OK' "$T8/smoke/bootcheck-chromium-extract.sh" \
  && echo "PASS C0 chromium bootcheck block trich dung" | tee -a "$LOG" && PASS=$((PASS+1)) \
  || { echo "FAIL C0 chromium bootcheck block trich sai" | tee -a "$LOG"; FAIL=$((FAIL+1)); }
fi
# W1: webkit bootcheck — sai boot -> exit 1 + BOOT-MISMATCH trong summary
if ! marker_gate "W1"; then skip "W1"; else
SUM_W1="$T8/smoke/bootcheck-w1-sum.txt"; : > "$SUM_W1"
( SUM="$SUM_W1" T8_EXPECT_BOOT=00000000-0000-0000-0000-000000000000 T8_EXPECT_BTIME=1 bash "$T8/smoke/bootcheck-webkit-extract.sh" ) >> "$LOG" 2>&1; RC=$?
if [ "$RC" = 1 ] && grep -q 'BOOT-MISMATCH' "$SUM_W1"; then echo "PASS W1 webkit bootcheck sai boot -> exit 1 + BOOT-MISMATCH" | tee -a "$LOG"; PASS=$((PASS+1)); else echo "FAIL W1 webkit bootcheck sai boot (rc=$RC)" | tee -a "$LOG"; FAIL=$((FAIL+1)); fi
fi
# W2: webkit bootcheck — đúng boot #179 -> exit 0 + BOOT-CHECK-OK
if ! marker_gate "W2"; then skip "W2"; else
SUM_W2="$T8/smoke/bootcheck-w2-sum.txt"; : > "$SUM_W2"
( SUM="$SUM_W2" bash "$T8/smoke/bootcheck-webkit-extract.sh" ) >> "$LOG" 2>&1; RC=$?
if [ "$RC" = 0 ] && grep -q 'BOOT-CHECK-OK' "$SUM_W2"; then echo "PASS W2 webkit bootcheck dung boot mới -> exit 0 + BOOT-CHECK-OK" | tee -a "$LOG"; PASS=$((PASS+1)); else echo "FAIL W2 webkit bootcheck dung boot (rc=$RC)" | tee -a "$LOG"; FAIL=$((FAIL+1)); fi
fi
# W3: webkit bootcheck — đúng boot_id nhưng sai btime -> exit 1
if ! marker_gate "W3"; then skip "W3"; else
SUM_W3="$T8/smoke/bootcheck-w3-sum.txt"; : > "$SUM_W3"
( SUM="$SUM_W3" T8_EXPECT_BTIME=1 bash "$T8/smoke/bootcheck-webkit-extract.sh" ) >> "$LOG" 2>&1; RC=$?
if [ "$RC" = 1 ] && grep -q 'BOOT-MISMATCH' "$SUM_W3"; then echo "PASS W3 webkit bootcheck sai btime -> exit 1 + BOOT-MISMATCH" | tee -a "$LOG"; PASS=$((PASS+1)); else echo "FAIL W3 webkit bootcheck sai btime (rc=$RC)" | tee -a "$LOG"; FAIL=$((FAIL+1)); fi
fi
# C1: chromium bootcheck — sai boot -> exit 1 + BOOT-MISMATCH
if ! marker_gate "C1"; then skip "C1"; else
SUM_C1="$T8/smoke/bootcheck-c1-sum.txt"; : > "$SUM_C1"
( SUM="$SUM_C1" T8_EXPECT_BOOT=00000000-0000-0000-0000-000000000000 T8_EXPECT_BTIME=1 bash "$T8/smoke/bootcheck-chromium-extract.sh" ) >> "$LOG" 2>&1; RC=$?
if [ "$RC" = 1 ] && grep -q 'BOOT-MISMATCH' "$SUM_C1"; then echo "PASS C1 chromium bootcheck sai boot -> exit 1 + BOOT-MISMATCH" | tee -a "$LOG"; PASS=$((PASS+1)); else echo "FAIL C1 chromium bootcheck sai boot (rc=$RC)" | tee -a "$LOG"; FAIL=$((FAIL+1)); fi
fi
# C2: chromium bootcheck — đúng boot -> exit 0 + BOOT-CHECK-OK
if ! marker_gate "C2"; then skip "C2"; else
SUM_C2="$T8/smoke/bootcheck-c2-sum.txt"; : > "$SUM_C2"
( SUM="$SUM_C2" bash "$T8/smoke/bootcheck-chromium-extract.sh" ) >> "$LOG" 2>&1; RC=$?
if [ "$RC" = 0 ] && grep -q 'BOOT-CHECK-OK' "$SUM_C2"; then echo "PASS C2 chromium bootcheck dung boot mới -> exit 0 + BOOT-CHECK-OK" | tee -a "$LOG"; PASS=$((PASS+1)); else echo "FAIL C2 chromium bootcheck dung boot (rc=$RC)" | tee -a "$LOG"; FAIL=$((FAIL+1)); fi
fi
# --- Waiter: fake G/W ---
SETUP_OK=0
if marker_gate "fake-setup"; then
FAKEG="$T8/smoke/fake-g"; FAKEW="$T8/smoke/fake-w"
rm -rf "$FAKEG" "$FAKEW"; mkdir -p "$FAKEG/round237-t4" "$FAKEG/round237-t56" "$FAKEW/smoke"
echo "POSTBOOT boot f81f02ed-2eab-4fc0-800e-6e7bb7511435 btime 1796477142" > "$FAKEG/round237-t56/POSTBOOT_PASS-f81f02ed"
  SETUP_OK=1
else skip "fake-setup"; fi
# G1: .done tên đổi dạng trong round237-t4 -> GATE-MET exit 0
if marker_gate "G1" && [ "${SETUP_OK:-0}" = 1 ]; then
touch "$FAKEG/round237-t4/PHASE9_ROUND237_T4_LIMITS.md.done"
( T8_WAIT_G="$FAKEG" T8_WAIT_W="$FAKEW" T8_WAIT_DEADLINE=23:59 bash "$T8/wait-gate-237t8.sh" ) > "$T8/smoke/waiter-g1-out.txt" 2>&1; RC=$?
if [ "$RC" = 0 ] && grep -q 'GATE-MET' "$T8/smoke/waiter-g1-out.txt"; then echo "PASS G1 waiter .done ten doi dang (round237-t4) -> GATE-MET exit 0" | tee -a "$LOG"; PASS=$((PASS+1)); else echo "FAIL G1 waiter .done ten doi dang (rc=$RC)" | tee -a "$LOG"; FAIL=$((FAIL+1)); fi
rm -f "$FAKEG/round237-t4/PHASE9_ROUND237_T4_LIMITS.md.done"
else skip "G1"; fi
# G2: .done tên cũ `.done` trong round237-t4 -> GATE-MET exit 0
if marker_gate "G2" && [ "${SETUP_OK:-0}" = 1 ]; then
touch "$FAKEG/round237-t4/.done"
( T8_WAIT_G="$FAKEG" T8_WAIT_W="$FAKEW" T8_WAIT_DEADLINE=23:59 bash "$T8/wait-gate-237t8.sh" ) > "$T8/smoke/waiter-g2-out.txt" 2>&1; RC=$?
if [ "$RC" = 0 ] && grep -q 'GATE-MET' "$T8/smoke/waiter-g2-out.txt"; then echo "PASS G2 waiter .done ten cu (round237-t4/.done) -> GATE-MET exit 0" | tee -a "$LOG"; PASS=$((PASS+1)); else echo "FAIL G2 waiter .done ten cu (rc=$RC)" | tee -a "$LOG"; FAIL=$((FAIL+1)); fi
rm -f "$FAKEG/round237-t4/.done"
else skip "G2"; fi
# G3: .done chỉ ở docs/ (đường thứ 3 mới) -> GATE-MET exit 0
if marker_gate "G3" && [ "${SETUP_OK:-0}" = 1 ]; then
mkdir -p "$FAKEG/docs"; touch "$FAKEG/docs/PHASE9_ROUND237_T4_LIMITS.md.done"
# waiter kiểm docs thật, không phải fake — tạm thời kiểm bằng cách thay đường docs trong bản sao waiter
sed 's#/home/hatch/workspace/repo-1/docs/PHASE9_ROUND237_T4_LIMITS.md.done#'"$FAKEG"'/docs/PHASE9_ROUND237_T4_LIMITS.md.done#' "$T8/wait-gate-237t8.sh" > "$T8/smoke/wait-gate-docs-test.sh"
( T8_WAIT_G="$FAKEG" T8_WAIT_W="$FAKEW" T8_WAIT_DEADLINE=23:59 bash "$T8/smoke/wait-gate-docs-test.sh" ) > "$T8/smoke/waiter-g3-out.txt" 2>&1; RC=$?
if [ "$RC" = 0 ] && grep -q 'GATE-MET' "$T8/smoke/waiter-g3-out.txt"; then echo "PASS G3 waiter .done chi o docs/ -> GATE-MET exit 0" | tee -a "$LOG"; PASS=$((PASS+1)); else echo "FAIL G3 waiter .done chi o docs/ (rc=$RC)" | tee -a "$LOG"; FAIL=$((FAIL+1)); fi
rm -f "$FAKEG/docs/PHASE9_ROUND237_T4_LIMITS.md.done"
else skip "G3"; fi
# G4: thiếu POSTBOOT -> GATE-NOT-MET exit 1 (deadline "+5": hết hạn sau 5 s —
# F-229-T8-1: "00:00" cũ lăn sang ngày sau với deadline epoch nên waiter
# chờ tới nửa đêm; G4 trước đây KHÔNG có timeout nên treo).
if marker_gate "G4" && [ "${SETUP_OK:-0}" = 1 ]; then
rm -f "$FAKEG/round237-t56/POSTBOOT_PASS-f81f02ed"
touch "$FAKEG/round237-t4/.done"
( T8_WAIT_G="$FAKEG" T8_WAIT_W="$FAKEW" T8_WAIT_DEADLINE=+5 bash "$T8/wait-gate-237t8.sh" ) > "$T8/smoke/waiter-g4-out.txt" 2>&1; RC=$?
if [ "$RC" = 1 ] && grep -q 'GATE-NOT-MET' "$T8/smoke/waiter-g4-out.txt"; then echo "PASS G4 waiter thieu POSTBOOT -> GATE-NOT-MET exit 1" | tee -a "$LOG"; PASS=$((PASS+1)); else echo "FAIL G4 waiter thieu POSTBOOT (rc=$RC)" | tee -a "$LOG"; FAIL=$((FAIL+1)); fi
rm -f "$FAKEG/round237-t4/.done"
else skip "G4"; fi
# G5: W1 hiện trong lúc GATE-MET -> KHÔNG ghi file log, buffer in stdout
if marker_gate "G5" && [ "${SETUP_OK:-0}" = 1 ]; then
echo "POSTBOOT boot f81f02ed-2eab-4fc0-800e-6e7bb7511435 btime 1796477142" > "$FAKEG/round237-t56/POSTBOOT_PASS-f81f02ed"
touch "$FAKEG/round237-t4/.done" "$FAKEG/W1-ACTIVE"
rm -f "$FAKEW/smoke/wait-gate-237t8.log"
( T8_WAIT_G="$FAKEG" T8_WAIT_W="$FAKEW" T8_WAIT_DEADLINE=23:59 bash "$T8/wait-gate-237t8.sh" ) > "$T8/smoke/waiter-g5-out.txt" 2>&1; RC=$?
if [ "$RC" = 0 ] && [ ! -f "$FAKEW/smoke/wait-gate-237t8.log" ] && grep -q 'GATE-MET-HELD-BUFFER' "$T8/smoke/waiter-g5-out.txt"; then echo "PASS G5 waiter W1 hien: KHONG ghi file, buffer ra stdout, exit 0" | tee -a "$LOG"; PASS=$((PASS+1)); else echo "FAIL G5 waiter W1 hien (rc=$RC)" | tee -a "$LOG"; FAIL=$((FAIL+1)); fi
rm -f "$FAKEG/W1-ACTIVE" "$FAKEG/round237-t4/.done"
else skip "G5"; fi
# --- Gate-check helper ---
# H1: marker vắng -> exit 0 (chỉ khi W1/DECODE thật đều vắng; nếu đang có marker thật thì test này FAIL đúng luật — ghi rõ)
if ! marker_gate "H1"; then skip "H1"; else
bash "$T8/gate-check-237t8.sh" test-h1 > "$T8/smoke/gatecheck-h1-out.txt" 2>&1; RC=$?
if [ "$RC" = 0 ] && grep -q 'PASS 2/2' "$T8/smoke/gatecheck-h1-out.txt"; then echo "PASS H1 gate-check marker vang -> exit 0 PASS 2/2" | tee -a "$LOG"; PASS=$((PASS+1)); else echo "FAIL H1 gate-check marker vang (rc=$RC — co the marker that dang hien, xem out)" | tee -a "$LOG"; FAIL=$((FAIL+1)); fi
fi
# M1 — MOI (231): marker_gate tu kiem — T8_MARKER_EXTRA gia lam marker.
# (a) extra vang -> return 0; (b) extra hien -> return 1. Khong cham marker that.
if marker_gate "M1-setup"; then
  M1F=/tmp/marker-gate-m1-test-237t8
  rm -f "$M1F"
  if ( T8_MARKER_EXTRA="$M1F" marker_gate "M1-absent" ); then echo "PASS M1a marker_gate tra 0 khi extra vang" | tee -a "$LOG"; PASS=$((PASS+1)); else echo "FAIL M1a marker_gate tra !=0 khi extra vang" | tee -a "$LOG"; FAIL=$((FAIL+1)); fi
  touch "$M1F"
  if ( T8_MARKER_EXTRA="$M1F" marker_gate "M1-present" ); then echo "FAIL M1b marker_gate tra 0 khi extra HIEN" | tee -a "$LOG"; FAIL=$((FAIL+1)); else echo "PASS M1b marker_gate tra 1 khi extra hien (MARKER-HOLD dung)" | tee -a "$LOG"; PASS=$((PASS+1)); fi
  rm -f "$M1F"
else skip "M1 marker_gate tu kiem"; fi
echo "=== TONG: $PASS PASS / $FAIL FAIL / $SKIP SKIP ===" | tee -a "$LOG"
if [ "$FAIL" -gt 0 ]; then exit 1; elif [ "$SKIP" -gt 0 ]; then exit 2; else exit 0; fi
