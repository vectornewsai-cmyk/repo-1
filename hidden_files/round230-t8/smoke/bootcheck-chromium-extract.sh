EXPECT_BOOT="${T8_EXPECT_BOOT:-82de4239-39c8-4f07-a689-31c28de49855}"
EXPECT_BTIME="${T8_EXPECT_BTIME:-1796349273}"
CUR_BOOT="$(cat /proc/sys/kernel/random/boot_id)"
CUR_BTIME="$(awk '/^btime/{print $2}' /proc/stat)"
if [ "$CUR_BOOT" != "$EXPECT_BOOT" ] || [ "$CUR_BTIME" != "$EXPECT_BTIME" ]; then echo "BOOT-MISMATCH: boot hien tai $CUR_BOOT btime $CUR_BTIME != ky vong $EXPECT_BOOT btime $EXPECT_BTIME — DUNG NGAY, khong chay harness (F-226-T8-10)" | tee -a "$SUM"; exit 1; fi
echo "BOOT-CHECK-OK: boot $CUR_BOOT btime $CUR_BTIME khop ky vong (F-226-T8-10)" | tee -a "$SUM"
