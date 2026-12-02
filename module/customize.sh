#!/system/bin/sh
SKIPUNZIP=0

ui_print "- Installing realme core AIO module..."

chmod 0755 "$MODPATH/bin/susfsctl"
chmod 0755 "$MODPATH/bin/realmectl"
chmod 0755 "$MODPATH/action.sh"
chmod 0755 "$MODPATH/post-fs-data.sh"
chmod 0755 "$MODPATH/service.sh"
chmod 0755 "$MODPATH/boot-completed.sh"
chmod 0755 "$MODPATH/uninstall.sh"

DATA_DIR="/data/adb/realme_core"
mkdir -p "$DATA_DIR" "$DATA_DIR/vintf" "$DATA_DIR/audio"
chmod 0755 "$DATA_DIR" "$DATA_DIR/vintf" "$DATA_DIR/audio"

# --- Migrate SuSFS config ---
if [ ! -f "$DATA_DIR/susfs.conf" ] && [ -f /data/adb/susfs/susfs.conf ]; then
    cp -f /data/adb/susfs/susfs.conf "$DATA_DIR/susfs.conf"
    chmod 0600 "$DATA_DIR/susfs.conf"
    ui_print "- Migrated susfs.conf -> $DATA_DIR/susfs.conf"
fi
if [ ! -f "$DATA_DIR/susfs.conf" ]; then
    cat << 'EOF' > "$DATA_DIR/susfs.conf"
# SuSFS KPM persistent configuration
# Applied at service / boot-completed via: susfsctl apply /data/adb/realme_core/susfs.conf
uidmode non_su
cmdline green
EOF
    chmod 0600 "$DATA_DIR/susfs.conf"
fi
if [ -f /data/adb/susfs/disable ] && [ ! -f "$DATA_DIR/disable_susfs" ]; then
    touch "$DATA_DIR/disable_susfs"
fi

# --- Migrate Soter Remover & Orig Props (MUST precede snapshot-orig-props) ---
if [ ! -f "$DATA_DIR/orig_props.conf" ] && [ -f /data/adb/soter_remover/orig_props.conf ]; then
    cp -f /data/adb/soter_remover/orig_props.conf "$DATA_DIR/orig_props.conf"
    chmod 0600 "$DATA_DIR/orig_props.conf"
    ui_print "- Migrated orig_props.conf -> $DATA_DIR/orig_props.conf"
fi
if [ ! -f "$DATA_DIR/system.conf" ] && [ -f /data/adb/soter_remover/config.conf ]; then
    cp -f /data/adb/soter_remover/config.conf "$DATA_DIR/system.conf"
    chmod 0600 "$DATA_DIR/system.conf"
    ui_print "- Migrated system.conf -> $DATA_DIR/system.conf"
fi

# --- Migrate legacy dev_agy_sys Bit-Perfect Audio flag ---
LEGACY_AUDIO_MOD="/data/adb/modules/dev_agy_sys"
if [ -f "$LEGACY_AUDIO_MOD/audio_enabled" ]; then
    if [ -f "$DATA_DIR/system.conf" ]; then
        if grep -q '^BIT_PERFECT_AUDIO=' "$DATA_DIR/system.conf" 2>/dev/null; then
            sed -i 's/^BIT_PERFECT_AUDIO=.*/BIT_PERFECT_AUDIO=1/' "$DATA_DIR/system.conf"
        else
            echo "BIT_PERFECT_AUDIO=1" >> "$DATA_DIR/system.conf"
        fi
    else
        "$MODPATH/bin/realmectl" init-config
        sed -i 's/^BIT_PERFECT_AUDIO=.*/BIT_PERFECT_AUDIO=1/' "$DATA_DIR/system.conf"
    fi
    ui_print "- Migrated Bit-Perfect Audio enabled state"
fi

# --- Snapshot stock props (no-op if orig_props.conf already migrated) & ensure config ---
"$MODPATH/bin/realmectl" snapshot-orig-props
"$MODPATH/bin/realmectl" init-config

# --- Prepare redirected XMLs for NoMount VFS ---
if "$MODPATH/bin/realmectl" init-audio; then
    ui_print "- Prepared Bit-Perfect Audio XMLs in $DATA_DIR/audio"
else
    ui_print "! Warning: init-audio failed"
fi

if "$MODPATH/bin/realmectl" init-vintf; then
    ui_print "- Generated clean VINTF XMLs without vendor.qti.hardware.soter"
else
    ui_print "! Warning: init-vintf failed (check /vendor/etc/vintf/manifest.xml)"
fi

# --- Symlink CLIs ---
if [ -d /data/adb/ap/bin ]; then
    ln -sf /data/adb/modules/realme_core/bin/susfsctl /data/adb/ap/bin/susfsctl
    ln -sf /data/adb/modules/realme_core/bin/realmectl /data/adb/ap/bin/realmectl
    rm -f /data/adb/ap/bin/soterctl
fi

# --- If Bit-Perfect Audio is migrated while already live ON, preserve runtime state files & swap NoMount rules ---
if grep -q '^BIT_PERFECT_AUDIO=1$' "$DATA_DIR/system.conf" 2>/dev/null; then
    cur_live=$(cat /dev/dev_agy_audio_state 2>/dev/null || echo "")
    if [ "$cur_live" = "ON" ]; then
        echo "ON" > /dev/realme_core_audio_state 2>/dev/null || true
        settings put global realme_core_audio_state ON >/dev/null 2>&1 || true
    fi
fi

# Refresh NoMount rules immediately for Soter + Audio so new targets resolve under /data/adb/realme_core/
NM_BIN="/data/adb/modules/nomount/bin/nm"
if [ -x "$NM_BIN" ] && "$NM_BIN" version >/dev/null 2>&1; then
    if [ -s /data/adb/realme_core/vintf/vendor_manifest.xml ]; then
        "$NM_BIN" rule del /vendor/etc/vintf/manifest.xml >/dev/null 2>&1 || true
        "$NM_BIN" rule add /vendor/etc/vintf/manifest.xml /data/adb/realme_core/vintf/vendor_manifest.xml >/dev/null 2>&1 || true
    fi
    if [ -s /data/adb/realme_core/vintf/system_matrix.xml ]; then
        "$NM_BIN" rule del /system/etc/vintf/compatibility_matrix.device.xml >/dev/null 2>&1 || true
        "$NM_BIN" rule add /system/etc/vintf/compatibility_matrix.device.xml /data/adb/realme_core/vintf/system_matrix.xml >/dev/null 2>&1 || true
    fi
    if grep -q '^BIT_PERFECT_AUDIO=1$' "$DATA_DIR/system.conf" 2>/dev/null; then
        "$NM_BIN" rule del /odm/etc/audio_effects.xml >/dev/null 2>&1 || true
        "$NM_BIN" rule add /odm/etc/audio_effects.xml /data/adb/realme_core/audio/audio_effects.xml >/dev/null 2>&1 || true
        "$NM_BIN" rule del /my_product/etc/permissions/oplus.product.features_dolby_stereo.xml >/dev/null 2>&1 || true
        "$NM_BIN" rule add /my_product/etc/permissions/oplus.product.features_dolby_stereo.xml /data/adb/realme_core/audio/features.xml >/dev/null 2>&1 || true
        "$NM_BIN" rule add --whiteout /product/app/AudioEffectCenter >/dev/null 2>&1 || true
    fi
fi

# --- Cleanly retire legacy modules (stub uninstall.sh FIRST so APatch removal does not undo rules/symlinks) ---
for old in susfs_kpm soter_remover dev_agy_sys; do
    old_dir="/data/adb/modules/$old"
    if [ -d "$old_dir" ]; then
        printf '#!/system/bin/sh\nexit 0\n' > "$old_dir/uninstall.sh"
        chmod 0755 "$old_dir/uninstall.sh"
        touch "$old_dir/remove"
        ui_print "- Marked legacy module '$old' for clean removal on reboot"
    fi
done

rm -rf /data/adb/susfs /data/adb/soter_remover

ui_print "- Installed realme v1.1 (SuSFS 1.1 + System AIO)"
ui_print "- Reboot to finalize removing legacy modules & start clean under realme_core"
