#!/system/bin/sh
PKG="dev.agy"
ACTIVITY="dev.agy.ui.MainActivity"

if pm path --user 0 "$PKG" >/dev/null 2>&1; then
    echo "- Launching realme ($PKG)..."
    am start --user 0 -n "$PKG/$ACTIVITY" >/dev/null 2>&1
    exit $?
else
    echo "! Package $PKG is not installed on user 0."
    exit 1
fi
