#!/bin/bash
# test-waiter-glob-227t8.sh — Kiểm chứng sửa F-225-T8-6 (waiter glob .done)
# + F-225-T8-9/(g)-225 (waiter không ghi file khi marker W1/DECODE hiện).
# Chạy: bash test-waiter-glob-227t8.sh — dùng thư mục GIẢ qua env
# T8_WAIT_G/T8_WAIT_W/T8_WAIT_DEADLINE, không chạm gate thật.
T8=/home/hatch/workspace/repo-1/hidden_files/round227-t8
W8=$T8/wait-gate-227t8.sh
PASS=0; FAIL=0
ok()  { echo "PASS: $1"; PASS=$((PASS+1)); }
bad() { echo "FAIL: $1"; FAIL=$((FAIL+1)); }

# W0 — tĩnh: waiter thật không còn glob ls *.done; có [ -f .../.done ].
if grep -q 'ls .*\.done' "$W8"; then bad "W0 waiter còn glob ls *.done"; else ok "W0 waiter không còn glob ls *.done"; fi
if grep -q '\[ -f "\$G/round227-t4/.done" \]' "$W8"; then ok "W0 waiter kiểm .done bằng [ -f ]"; else bad "W0 waiter thiếu kiểm [ -f .../.done ]"; fi
if grep -q '5a83b732' "$W8" && grep -q 'postboot171' "$W8"; then ok "W0 waiter đúng boot #171 (5a83b732)"; else bad "W0 waiter sai boot/postboot"; fi
if grep -q 'marker_present' "$W8" && grep -q 'BUF=""' "$W8"; then ok "W0 waiter có buffer + marker_present (không ghi trong cửa)"; else bad "W0 waiter thiếu cơ chế buffer/marker"; fi

setup_fake() {
  # $1 = tên case; tạo G giả + W giả; echo đường G.
  local base=/tmp/waiter-test-$1
  rm -rf "$base"; mkdir -p "$base/G/round227-t4" "$base/G/round227-t56" "$base/W/smoke"
  echo "$base"
}

# W1 — tái hiện lỗi cũ: glob * KHÔNG khớp dotfile .done; [ -f ] khớp.
B=$(setup_fake w1)
touch "$B/G/round227-t4/.done"
if [ -n "$(ls $B/G/round227-t4/*.done 2>/dev/null)" ]; then bad "W1 glob cũ khớp .done (không tái hiện được lỗi)"; else ok "W1 glob cũ KHÔNG khớp .done (tái hiện đúng lỗi F-225-T8-6)"; fi
if [ -f "$B/G/round227-t4/.done" ]; then ok "W1 [ -f ] khớp .done"; else bad "W1 [ -f ] không khớp .done"; fi

# W2 — waiter thật, gate đủ (.done + POSTBOOT #171) -> GATE-MET, exit 0, có log.
B=$(setup_fake w2)
touch "$B/G/round227-t4/.done"
printf 'boot 5a83b732-d6c2-4dcd-ad9c-4773b29eff57 mode repair\n' > "$B/G/round227-t56/POSTBOOT_PASS"
OUT=$(T8_WAIT_G="$B/G" T8_WAIT_W="$B/W" T8_WAIT_DEADLINE="08:00" timeout 120 bash "$W8" 2>&1)
RC=$?
if [ "$RC" -eq 0 ] && echo "$OUT" | grep -q 'GATE-MET'; then ok "W2 waiter thật GATE-MET exit=0 khi đủ .done + POSTBOOT #171"; else bad "W2 waiter exit=$RC out=$(echo "$OUT" | tail -2)"; fi
if [ -f "$B/W/smoke/wait-gate-227t8.log" ] && grep -q 'GATE MET' "$B/W/smoke/wait-gate-227t8.log"; then ok "W2 log file ghi đủ poll + GATE MET"; else bad "W2 log file thiếu/không ghi"; fi

# W3 — thiếu .done + deadline đã qua -> GATE-NOT-MET, exit 1.
B=$(setup_fake w3)
printf 'boot 5a83b732-d6c2-4dcd-ad9c-4773b29eff57\n' > "$B/G/round227-t56/POSTBOOT_PASS"
OUT=$(T8_WAIT_G="$B/G" T8_WAIT_W="$B/W" T8_WAIT_DEADLINE="00:00" timeout 120 bash "$W8" 2>&1)
RC=$?
if [ "$RC" -eq 1 ] && echo "$OUT" | grep -q 'GATE-NOT-MET'; then ok "W3 waiter thật GATE-NOT-MET exit=1 khi thiếu .done + hết hạn"; else bad "W3 waiter exit=$RC out=$(echo "$OUT" | tail -2)"; fi

# W4 — W1 hiện + gate đủ -> vẫn GATE-MET nhưng KHÔNG ghi file (buffer giữ).
B=$(setup_fake w4)
touch "$B/G/round227-t4/.done" "$B/G/W1-ACTIVE"
printf 'boot 5a83b732\n' > "$B/G/round227-t56/POSTBOOT_PASS"
OUT=$(T8_WAIT_G="$B/G" T8_WAIT_W="$B/W" T8_WAIT_DEADLINE="08:00" timeout 120 bash "$W8" 2>&1)
RC=$?
if [ "$RC" -eq 0 ] && echo "$OUT" | grep -q 'GATE-MET'; then ok "W4 waiter GATE-MET exit=0 dù W1 hiện"; else bad "W4 waiter exit=$RC"; fi
if [ ! -f "$B/W/smoke/wait-gate-227t8.log" ]; then ok "W4 KHÔNG ghi file log khi W1 hiện (buffer giữ, in stdout)"; else bad "W4 đã ghi file log dù W1 hiện"; fi
if echo "$OUT" | grep -q 'GATE-MET-HELD-BUFFER'; then ok "W4 buffer in ra stdout (GATE-MET-HELD-BUFFER)"; else bad "W4 không in buffer ra stdout"; fi

# W5 — DECODE hiện + gate đủ -> vẫn GATE-MET nhưng KHÔNG ghi file.
B=$(setup_fake w5)
touch "$B/G/round227-t4/.done" "$B/G/DECODE-MEASURING"
printf 'boot 5a83b732\n' > "$B/G/round227-t56/POSTBOOT_PASS"
OUT=$(T8_WAIT_G="$B/G" T8_WAIT_W="$B/W" T8_WAIT_DEADLINE="08:00" timeout 120 bash "$W8" 2>&1)
RC=$?
if [ "$RC" -eq 0 ] && echo "$OUT" | grep -q 'GATE-MET'; then ok "W5 waiter GATE-MET exit=0 dù DECODE hiện"; else bad "W5 waiter exit=$RC"; fi
if [ ! -f "$B/W/smoke/wait-gate-227t8.log" ]; then ok "W5 KHÔNG ghi file log khi DECODE hiện"; else bad "W5 đã ghi file log dù DECODE hiện"; fi

echo "=== test-waiter-glob-227t8: PASS=$PASS FAIL=$FAIL ==="
[ "$FAIL" -eq 0 ]
