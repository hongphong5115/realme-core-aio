#!/system/bin/sh
MODDIR=${0%/*}
SUSFS_CTL="$MODDIR/bin/susfsctl"
SUSFS_CONF="/data/adb/realme_core/susfs.conf"

[ -f /data/adb/realme_core/disable_susfs ] && exit 0
[ -x "$SUSFS_CTL" ] || exit 0

# Re-apply after packages.list / userdata settle so package-name priority rules resolve cleanly
if "$SUSFS_CTL" status >/dev/null 2>&1; then
    [ -f "$SUSFS_CONF" ] && "$SUSFS_CTL" apply "$SUSFS_CONF" >/dev/null 2>&1
fi
exit 0
