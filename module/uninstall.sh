#!/system/bin/sh
MODDIR=${0%/*}
[ -x "$MODDIR/bin/realmectl" ] && "$MODDIR/bin/realmectl" clear-rules >/dev/null 2>&1
pm enable com.oplus.audio.effectcenter >/dev/null 2>&1
settings delete global realme_core_audio_state >/dev/null 2>&1
settings delete global dev_agy_audio_state >/dev/null 2>&1
rm -f /dev/realme_core_audio_state /dev/dev_agy_audio_state
rm -f /data/adb/ap/bin/susfsctl /data/adb/ap/bin/realmectl /data/adb/ap/bin/soterctl
rm -rf /data/adb/realme_core /data/adb/susfs /data/adb/soter_remover
exit 0
