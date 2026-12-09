#!/bin/bash
# test-waiter-glob-233t8.sh — Kiểm chứng sửa F-225-T8-6 (waiter glob .done)
# + F-225-T8-9/(g)-225 (waiter không ghi file khi marker W1/DECODE hiện)
# + F-229-T8-4 (đợt 231 — MỚI): waiter mặc định lấy BOOT_PREFIX từ boot
#   hiện tại (/proc/sys/kernel/random/boot_id) thay vì hard-code theo đợt.
#   W7 chứng minh runtime: không set T8_EXPECT_BOOT_PREFIX -> vẫn GATE-MET
#   khi POSTBOOT chứa boot hiện tại (tránh stale-prefix sau reboot).
#   Boot kỳ vọng của test = $T8_TEST_BOOT_PREFIX (mặc định = boot hiện tại lúc
#   chạy test — lấy từ /proc/sys/kernel/random/boot_id, cắt 8 ký tự đầu).
#   Trong test KHÔNG xuất hiện bất kỳ UUID boot hard-code nào (W0 kiểm);
#   fake POSTBOOT dùng đúng $BOOT, và W6 chứng minh waiter thật sự đọc env
#   (đổi env sang boot khác -> GATE-NOT-MET dù POSTBOOT vẫn đó).
# Chạy: bash test-waiter-glob-233t8.sh — dùng thư mục GIẢ qua env
# T8_WAIT_G/T8_WAIT_W/T8_WAIT_DEADLINE, không chạm gate thật.
T8=/home/hatch/workspace/repo-1/hidden_files/round233-t8
W8=$T8/wait-gate-233t8.sh
PASS=0; FAIL=0
# PER-BLOCK-MARKER-231
# F-230-T8-1 / (j)-229: kiem marker truoc MOI khoi ghi (per-block) — ca khi
# chi ghi thu muc gia /tmp (ghi /tmp trong cua DECODE cung bi tinh o 230 §3).
source "$T8/marker-gate-233t8.sh"
SKIP=0
skip() { echo "SKIP $1 (marker hold — chay lai sau khi marker vang)"; SKIP=$((SKIP+1)); }
ok()  { echo "PASS: $1"; PASS=$((PASS+1)); }
bad() { echo "FAIL: $1"; FAIL=$((FAIL+1)); }

# Boot kỳ vọng của test: từ env, mặc định = boot hiện tại (không hard-code).
BOOT="${T8_TEST_BOOT_PREFIX:-$(cut -c1-8 /proc/sys/kernel/random/boot_id)}"
BOOT_FULL="${T8_TEST_BOOT_FULL:-$(cat /proc/sys/kernel/random/boot_id)}"
# Boot "sai" cho W6: khác BOOT chắc chắn, cũng từ env (mặc định cố định giả).
WRONG_BOOT="${T8_TEST_WRONG_BOOT:-deadbeef}"

# W0 — tĩnh: (a) waiter thật lấy boot từ env T8_EXPECT_BOOT_PREFIX;
# (b) test này KHÔNG chứa UUID boot hard-code nào.
if grep -q 'T8_EXPECT_BOOT_PREFIX' "$W8"; then ok "W0 waiter lấy boot từ env T8_EXPECT_BOOT_PREFIX"; else bad "W0 waiter không đọc env T8_EXPECT_BOOT_PREFIX"; fi
if grep -q 'cut -c1-8 /proc/sys/kernel/random/boot_id' "$W8"; then ok "W0 waiter mặc định lấy BOOT_PREFIX từ boot hiện tại (F-229-T8-4)"; else bad "W0 waiter không lấy BOOT_PREFIX mặc định từ boot hiện tại"; fi
if grep -qE '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}' "$0"; then bad "W0 test còn chứa UUID boot hard-code"; else ok "W0 test không chứa UUID boot hard-code"; fi
if grep -q 'ls .*\.done' "$W8"; then bad "W0 waiter còn glob ls *.done"; else ok "W0 waiter không còn glob ls *.done"; fi
if grep -q '\[ -f "\$G/round233-t4/.done" \]' "$W8"; then ok "W0 waiter kiểm .done bằng [ -f ]"; else bad "W0 waiter thiếu kiểm [ -f .../.done ]"; fi
if grep -q 'marker_present' "$W8" && grep -q 'BUF=""' "$W8"; then ok "W0 waiter có buffer + marker_present (không ghi trong cửa)"; else bad "W0 waiter thiếu cơ chế buffer/marker"; fi

setup_fake() {
  # $1 = tên case; tạo G giả + W giả; echo đường G.
  local base=/tmp/waiter-test-$1
  rm -rf "$base"; mkdir -p "$base/G/round233-t4" "$base/G/round233-t56" "$base/W/smoke"
  echo "$base"
}

# W1 — tái hiện lỗi cũ: glob * KHÔNG khớp dotfile .done; [ -f ] khớp.
if ! marker_gate "W1"; then skip "W1"; else
B=$(setup_fake w1)
touch "$B/G/round233-t4/.done"
if [ -n "$(ls $B/G/round233-t4/*.done 2>/dev/null)" ]; then bad "W1 glob cũ khớp .done (không tái hiện được lỗi)"; else ok "W1 glob cũ KHÔNG khớp .done (tái hiện đúng lỗi F-225-T8-6)"; fi
if [ -f "$B/G/round233-t4/.done" ]; then ok "W1 [ -f ] khớp .done"; else bad "W1 [ -f ] không khớp .done"; fi
fi

# W2 — waiter thật, gate đủ (.done + POSTBOOT boot $BOOT từ env) -> GATE-MET, exit 0.
if ! marker_gate "W2"; then skip "W2"; else
B=$(setup_fake w2)
touch "$B/G/round233-t4/.done"
printf 'boot %s mode repair\n' "$BOOT_FULL" > "$B/G/round233-t56/POSTBOOT_PASS"
OUT=$(T8_EXPECT_BOOT_PREFIX="$BOOT" T8_WAIT_G="$B/G" T8_WAIT_W="$B/W" T8_WAIT_DEADLINE="08:00" timeout 120 bash "$W8" 2>&1)
RC=$?
if [ "$RC" -eq 0 ] && echo "$OUT" | grep -q 'GATE-MET'; then ok "W2 waiter thật GATE-MET exit=0 khi đủ .done + POSTBOOT (boot từ env)"; else bad "W2 waiter exit=$RC out=$(echo "$OUT" | tail -2)"; fi
if [ -f "$B/W/smoke/wait-gate-233t8.log" ] && grep -q 'GATE MET' "$B/W/smoke/wait-gate-233t8.log"; then ok "W2 log file ghi đủ poll + GATE MET"; else bad "W2 log file thiếu/không ghi"; fi
fi

# W3 — thiếu .done + deadline đã qua -> GATE-NOT-MET, exit 1.
# LƯU Ý (F-228-T8-3): waiter kiểm .done ở CẢ đường docs thật
# (/home/hatch/workspace/repo-1/docs/PHASE9_ROUND233_T4_LIMITS.md.done).
# Khi T4 thật đã đóng, đường đó tồn tại -> t4=1 dù fake G thiếu .done.
# Dùng bản sao waiter với đường docs viết lại sang fake G (mẫu G3 của
# test-bootcheck-waiter) để cô lập đúng điều kiện "thiếu .done".
if ! marker_gate "W3"; then skip "W3"; else
B=$(setup_fake w3)
printf 'boot %s\n' "$BOOT_FULL" > "$B/G/round233-t56/POSTBOOT_PASS"
sed 's#/home/hatch/workspace/repo-1/docs/PHASE9_ROUND233_T4_LIMITS.md.done#'"$B"'/G/docs/PHASE9_ROUND233_T4_LIMITS.md.done#' "$W8" > "$B/W/wait-gate-w3-test.sh"
# F-229-T8-1: deadline "+5" (hết hạn sau 5 s) thay cho "00:00" cũ — với
# deadline epoch, "00:00" lăn sang ngày sau nên waiter không hết hạn ngay.
OUT=$(T8_EXPECT_BOOT_PREFIX="$BOOT" T8_WAIT_G="$B/G" T8_WAIT_W="$B/W" T8_WAIT_DEADLINE="+5" timeout 120 bash "$B/W/wait-gate-w3-test.sh" 2>&1)
RC=$?
if [ "$RC" -eq 1 ] && echo "$OUT" | grep -q 'GATE-NOT-MET'; then ok "W3 waiter thật GATE-NOT-MET exit=1 khi thiếu .done + hết hạn"; else bad "W3 waiter exit=$RC out=$(echo "$OUT" | tail -2)"; fi
fi

# W4 — W1 hiện + gate đủ -> vẫn GATE-MET nhưng KHÔNG ghi file (buffer giữ).
if ! marker_gate "W4"; then skip "W4"; else
B=$(setup_fake w4)
touch "$B/G/round233-t4/.done" "$B/G/W1-ACTIVE"
printf 'boot %s\n' "$BOOT_FULL" > "$B/G/round233-t56/POSTBOOT_PASS"
OUT=$(T8_EXPECT_BOOT_PREFIX="$BOOT" T8_WAIT_G="$B/G" T8_WAIT_W="$B/W" T8_WAIT_DEADLINE="08:00" timeout 120 bash "$W8" 2>&1)
RC=$?
if [ "$RC" -eq 0 ] && echo "$OUT" | grep -q 'GATE-MET'; then ok "W4 waiter GATE-MET exit=0 dù W1 hiện"; else bad "W4 waiter exit=$RC"; fi
if [ ! -f "$B/W/smoke/wait-gate-233t8.log" ]; then ok "W4 KHÔNG ghi file log khi W1 hiện (buffer giữ, in stdout)"; else bad "W4 đã ghi file log dù W1 hiện"; fi
if echo "$OUT" | grep -q 'GATE-MET-HELD-BUFFER'; then ok "W4 buffer in ra stdout (GATE-MET-HELD-BUFFER)"; else bad "W4 không in buffer ra stdout"; fi
fi

# W5 — DECODE hiện + gate đủ -> vẫn GATE-MET nhưng KHÔNG ghi file.
if ! marker_gate "W5"; then skip "W5"; else
B=$(setup_fake w5)
touch "$B/G/round233-t4/.done" "$B/G/DECODE-MEASURING"
printf 'boot %s\n' "$BOOT_FULL" > "$B/G/round233-t56/POSTBOOT_PASS"
OUT=$(T8_EXPECT_BOOT_PREFIX="$BOOT" T8_WAIT_G="$B/G" T8_WAIT_W="$B/W" T8_WAIT_DEADLINE="08:00" timeout 120 bash "$W8" 2>&1)
RC=$?
if [ "$RC" -eq 0 ] && echo "$OUT" | grep -q 'GATE-MET'; then ok "W5 waiter GATE-MET exit=0 dù DECODE hiện"; else bad "W5 waiter exit=$RC"; fi
if [ ! -f "$B/W/smoke/wait-gate-233t8.log" ]; then ok "W5 KHÔNG ghi file log khi DECODE hiện"; else bad "W5 đã ghi file log dù DECODE hiện"; fi
fi

# W6 — MỚI (F-227-T8-2): env boot KHÁC với POSTBOOT -> GATE-NOT-MET.
# Chứng minh waiter thật sự đọc T8_EXPECT_BOOT_PREFIX (không bỏ qua env).
if ! marker_gate "W6"; then skip "W6"; else
B=$(setup_fake w6)
touch "$B/G/round233-t4/.done"
printf 'boot %s\n' "$BOOT_FULL" > "$B/G/round233-t56/POSTBOOT_PASS"
# F-229-T8-1: deadline "+5" thay cho "00:00" (xem W3).
OUT=$(T8_EXPECT_BOOT_PREFIX="$WRONG_BOOT" T8_WAIT_G="$B/G" T8_WAIT_W="$B/W" T8_WAIT_DEADLINE="+5" timeout 120 bash "$W8" 2>&1)
RC=$?
if [ "$RC" -eq 1 ] && echo "$OUT" | grep -q 'GATE-NOT-MET'; then ok "W6 waiter GATE-NOT-MET khi env boot khác POSTBOOT (env được đọc thật)"; else bad "W6 waiter exit=$RC (env boot sai mà vẫn MET?)"; fi
fi

# W7 — MỚI (F-229-T8-4): KHÔNG set T8_EXPECT_BOOT_PREFIX -> waiter dùng
# mặc định = boot hiện tại -> GATE-MET khi POSTBOOT chứa boot hiện tại.
# (env -u để chắc chắn không còn T8_EXPECT_BOOT_PREFIX từ môi trường gọi.)
if ! marker_gate "W7"; then skip "W7"; else
B=$(setup_fake w7)
touch "$B/G/round233-t4/.done"
printf 'boot %s\n' "$BOOT_FULL" > "$B/G/round233-t56/POSTBOOT_PASS"
OUT=$(env -u T8_EXPECT_BOOT_PREFIX T8_WAIT_G="$B/G" T8_WAIT_W="$B/W" T8_WAIT_DEADLINE="08:00" timeout 120 bash "$W8" 2>&1)
RC=$?
if [ "$RC" -eq 0 ] && echo "$OUT" | grep -q 'GATE-MET'; then ok "W7 waiter mặc định dùng boot hiện tại -> GATE-MET khi không set env (F-229-T8-4)"; else bad "W7 waiter exit=$RC out=$(echo "$OUT" | tail -2)"; fi
fi

echo "=== test-waiter-glob-233t8: PASS=$PASS FAIL=$FAIL SKIP=$SKIP (boot test=$BOOT) ==="
if [ "$FAIL" -gt 0 ]; then exit 1; elif [ "$SKIP" -gt 0 ]; then exit 2; else exit 0; fi
