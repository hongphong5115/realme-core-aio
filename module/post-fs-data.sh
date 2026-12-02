#!/system/bin/sh
MODDIR=${0%/*}
CTL="$MODDIR/bin/realmectl"
chmod 0755 "$CTL" 2>/dev/null
"$CTL" apply boot >/dev/null 2>&1
exit 0
