#!/system/bin/sh
MODDIR=${0%/*}
SUSFS_CTL="$MODDIR/bin/susfsctl"
REALME_CTL="$MODDIR/bin/realmectl"
SUSFS_CONF="/data/adb/realme_core/susfs.conf"

chmod 0755 "$SUSFS_CTL" "$REALME_CTL" 2>/dev/null
if [ -d /data/adb/ap/bin ]; then
    ln -sf "$SUSFS_CTL" /data/adb/ap/bin/susfsctl
    ln -sf "$REALME_CTL" /data/adb/ap/bin/realmectl
fi

if [ ! -f /data/adb/realme_core/disable_susfs ] && "$SUSFS_CTL" status >/dev/null 2>&1; then
    [ -f "$SUSFS_CONF" ] && "$SUSFS_CTL" apply "$SUSFS_CONF" >/dev/null 2>&1
fi

waited=0
while [ "$(getprop sys.boot_completed)" != "1" ] && [ "$waited" -lt 120 ]; do
    sleep 1
    waited=$((waited + 1))
done
[ "$(getprop sys.boot_completed)" = "1" ] || exit 0

"$REALME_CTL" apply live >/dev/null 2>&1
"$REALME_CTL" audio-verify >/dev/null 2>&1
exit 0
