# realme_core AIO (RMX3370)

Unified All-in-One APatch / Magisk system module & Material You WebUI (`M3`) for **realme GT Neo 3T (RMX3370 / ColorOS 13.1 / Android 13)**.

## Features
- **`realmectl`** unified persistent state & CLI controller (`/data/adb/realme_core/state.conf`)
- **Material 3 WebUI** (`module/webroot/`) with Vietnamese (`locales/vi.json`) & English (`locales/en.json`) localization
- **Boot safety & environment hygiene:** VBMeta verified-boot digest sync, Soter HAL path hiding (`SuSFS.kpm` integration), ZRAM / CPU tuning, Dolby/audio & ColorOS feature XML profiles (`module/profile/`).
- Lifecycle scripts: `post-fs-data.sh`, `service.sh`, `boot-completed.sh`, `action.sh`, `uninstall.sh`.

## Build
Use `scripts/build_realme_core.py` (or zip `module/` contents at archive root with `customize.sh`, `module.prop`, etc.).
