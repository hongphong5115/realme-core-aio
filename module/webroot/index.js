const SUSFS_CTL = '/data/adb/modules/realme_core/bin/susfsctl';
const REALME_CTL = '/data/adb/modules/realme_core/bin/realmectl';
const SUSFS_CONF = '/data/adb/realme_core/susfs.conf';
const SYS_CONF = '/data/adb/realme_core/system.conf';
const DISABLE_FLAG = '/data/adb/realme_core/disable_susfs';

const PILLARS = [
    { key: 'symbols',  titleKey: 'pillar_symbols_title',  descKey: 'pillar_symbols_desc' },
    { key: 'avc',      titleKey: 'pillar_avc_title',      descKey: 'pillar_avc_desc' },
    { key: 'cmdline',  titleKey: 'pillar_cmdline_title',  descKey: 'pillar_cmdline_desc' },
    { key: 'uname',    titleKey: 'pillar_uname_title',    descKey: 'pillar_uname_desc' },
    { key: 'mount',    titleKey: 'pillar_mount_title',    descKey: 'pillar_mount_desc' },
    { key: 'kstat',    titleKey: 'pillar_kstat_title',    descKey: 'pillar_kstat_desc' },
    { key: 'map',      titleKey: 'pillar_map_title',      descKey: 'pillar_map_desc' },
    { key: 'path',     titleKey: 'pillar_path_title',     descKey: 'pillar_path_desc' },
    { key: 'priority', titleKey: 'pillar_priority_title', descKey: 'pillar_priority_desc' },
];

const SOTER_TOGGLES = [
    { key: 'HIDE_SOTER_APP', titleKey: 'sw_app_title', descKey: 'sw_app_desc' },
    { key: 'HIDE_SOTER_HAL', titleKey: 'sw_hal_title', descKey: 'sw_hal_desc' },
    { key: 'HIDE_SOTER_VINTF', titleKey: 'sw_vintf_title', descKey: 'sw_vintf_desc' },
    { key: 'HIDE_SOTER_FW', titleKey: 'sw_fw_title', descKey: 'sw_fw_desc' },
    { key: 'STOP_SOTER_DAEMON', titleKey: 'sw_daemon_title', descKey: 'sw_daemon_desc' },
];

const CN_PROPS = [
    { prop: 'ro.product.locale', enableKey: 'CN_LOCALE_ENABLE', valKey: 'CN_LOCALE_VAL', placeholder: 'en-US', noteKey: 'cn_locale_note' },
    { prop: 'ro.vendor.oplus.regionmark', enableKey: 'CN_REGIONMARK_ENABLE', valKey: 'CN_REGIONMARK_VAL', placeholder: 'GL', noteKey: 'cn_regionmark_note' },
    { prop: 'persist.sys.oplus.region', enableKey: 'CN_PERSIST_REGION_ENABLE', valKey: 'CN_PERSIST_REGION_VAL', placeholder: 'OC', noteKey: 'cn_persist_region_note' },
    { prop: 'ro.oplus.pipeline.region', enableKey: 'CN_PIPELINE_REGION_ENABLE', valKey: 'CN_PIPELINE_REGION_VAL', placeholder: 'OC', noteKey: 'cn_pipeline_note' },
    { prop: 'ro.oplus.image.my_region.type', enableKey: 'CN_MY_REGION_TYPE_ENABLE', valKey: 'CN_MY_REGION_TYPE_VAL', placeholder: 'GL_all', noteKey: 'cn_my_region_note' },
];

customElements.define('md-icon', class extends HTMLElement {});
const ICON_PATHS = {
    account_tree: 'M600-200v-40h-80q-33 0-56.5-23.5T440-320v-320h-80v40q0 33-23.5 56.5T280-520H160q-33 0-56.5-23.5T80-600v-160q0-33 23.5-56.5T160-840h120q33 0 56.5 23.5T360-760v40h240v-40q0-33 23.5-56.5T680-840h120q33 0 56.5 23.5T880-760v160q0 33-23.5 56.5T800-520H680q-33 0-56.5-23.5T600-600v-40h-80v320h80v-40q0-33 23.5-56.5T680-440h120q33 0 56.5 23.5T880-360v160q0 33-23.5 56.5T800-120H680q-33 0-56.5-23.5T600-200Z',
    add: 'M440-440H240q-17 0-28.5-11.5T200-480q0-17 11.5-28.5T240-520h200v-200q0-17 11.5-28.5T480-760q17 0 28.5 11.5T520-720v200h200q17 0 28.5 11.5T760-480q0 17-11.5 28.5T720-440H520v200q0 17-11.5 28.5T480-200q-17 0-28.5-11.5T440-240v-200Z',
    arrow_drop_down: 'M480-360 280-560h400L480-360Z',
    check: 'M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z',
    check_circle: 'm424-408-86-86q-11-11-28-11t-28 11q-11 11-11 28t11 28l114 114q12 12 28 12t28-12l226-226q11-11 11-28t-11-28q-11-11-28-11t-28 11L424-408Zm56 328q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z',
    delete: 'M280-120q-33 0-56.5-23.5T200-200v-520q-17 0-28.5-11.5T160-760q0-17 11.5-28.5T200-800h160q0-17 11.5-28.5T400-840h160q17 0 28.5 11.5T600-800h160q17 0 28.5 11.5T800-760q0 17-11.5 28.5T760-720v520q0 33-23.5 56.5T680-120H280Z',
    description: 'M320-240h320v-80H320v80Zm0-160h320v-80H320v80ZM240-80q-33 0-56.5-23.5T160-160v-640q0-33 23.5-56.5T240-880h320l240 240v480q0 33-23.5 56.5T720-80H240Zm280-520v-200H240v640h480v-440H520Z',
    error: 'M508.5-291.5Q520-303 520-320t-11.5-28.5Q497-360 480-360t-28.5 11.5Q440-337 440-320t11.5 28.5Q463-280 480-280t28.5-11.5Zm0-160Q520-463 520-480v-160q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640v160q0 17 11.5 28.5T480-440q17 0 28.5-11.5ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z',
    extension: 'M352-120H200q-33 0-56.5-23.5T120-200v-152q48 0 84-30.5t36-77.5q0-47-36-77.5T120-568v-152q0-33 23.5-56.5T200-800h160q0-42 29-71t71-29q42 0 71 29t29 71h160q33 0 56.5 23.5T800-720v160q42 0 71 29t29 71q0 42-29 71t-71 29v160q0 33-23.5 56.5T720-120H568q0-50-31.5-85T460-240q-45 0-76.5 35T352-120Z',
    filter_list: 'M440-240q-17 0-28.5-11.5T400-280q0-17 11.5-28.5T440-320h80q17 0 28.5 11.5T560-280q0 17-11.5 28.5T520-240h-80ZM280-440q-17 0-28.5-11.5T240-480q0-17 11.5-28.5T280-520h400q17 0 28.5 11.5T720-480q0 17-11.5 28.5T680-440H280ZM160-640q-17 0-28.5-11.5T120-680q0-17 11.5-28.5T160-720h640q17 0 28.5 11.5T840-680q0 17-11.5 28.5T800-640H160Z',
    home: 'M240-200h120v-200q0-17 11.5-28.5T400-440h160q17 0 28.5 11.5T600-400v200h120v-360L480-740 240-560v360Zm-80 0v-360q0-19 8.5-36t23.5-28l240-180q21-16 48-16t48 16l240 180q15 11 23.5 28t8.5 36v360q0 33-23.5 56.5T720-120H560q-17 0-28.5-11.5T520-160v-200h-80v200q0 17-11.5 28.5T400-120H240q-33 0-56.5-23.5T160-200Z',
    info: 'M440-280h80v-240h-80v240Zm40-320q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm0 520q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z',
    link_off: 'm770-302-60-62q40-11 65-42.5t25-73.5q0-50-35-85t-85-35H520v-80h160q83 0 141.5 58.5T880-480q0 57-29.5 105T770-302ZM634-440l-80-80h86v80h-6ZM792-56 56-792l56-56 736 736-56 56ZM440-280H280q-83 0-141.5-58.5T80-480q0-69 42-123t108-71l74 74h-24q-50 0-85 35t-35 85q0 50 35 85t85 35h160v80Z',
    memory: 'M360-400v-160q0-17 11.5-28.5T400-600h160q17 0 28.5 11.5T600-560v160q0 17-11.5 28.5T560-360H400q-17 0-28.5-11.5T360-400Zm80-40h80v-80h-80v80Zm-80 280v-40h-80q-33 0-56.5-23.5T200-280v-80h-40q-17 0-28.5-11.5T120-400q0-17 11.5-28.5T160-440h40v-80h-40q-17 0-28.5-11.5T120-560q0-17 11.5-28.5T160-600h40v-80q0-33 23.5-56.5T280-760h80v-40q0-17 11.5-28.5T400-840q17 0 28.5 11.5T440-800v40h80v-40q0-17 11.5-28.5T560-840q17 0 28.5 11.5T600-800v40h80q33 0 56.5 23.5T760-680v80h40q17 0 28.5 11.5T840-560q0 17-11.5 28.5T800-520h-40v80h40q17 0 28.5 11.5T840-400q0 17-11.5 28.5T800-360h-40v80q0 33-23.5 56.5T680-200h-80v40q0 17-11.5 28.5T560-120q-17 0-28.5-11.5T520-160v-40h-80v40q0 17-11.5 28.5T400-120q-17 0-28.5-11.5T360-160Z',
    music_note: 'M400-120q-66 0-113-47t-47-113q0-66 47-113t113-47q23 0 42.5 5.5T480-418v-422h240v160H560v400q0 66-47 113t-113 47Z',
    public: 'M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm-40-82v-78q-33 0-56.5-23.5T360-320v-40L168-552q-3 18-5.5 36t-2.5 36q0 121 79.5 212T440-162Zm276-102q20-22 36-47.5t26.5-53q10.5-27.5 16-56.5t5.5-59q0-98-54.5-179T600-776v16q0 33-23.5 56.5T520-680h-80v80q0 17-11.5 28.5T400-560h-80v80h240q17 0 28.5 11.5T600-440v120h40q26 0 47 15.5t29 40.5Z',
    refresh: 'M480-160q-134 0-227-93t-93-227q0-134 93-227t227-93q69 0 132 28.5T720-690v-70q0-17 11.5-28.5T760-800q17 0 28.5 11.5T800-760v200q0 17-11.5 28.5T760-520H560q-17 0-28.5-11.5T520-560q0-17 11.5-28.5T560-600h128q-32-56-87.5-88T480-720q-100 0-170 70t-70 170q0 100 70 170t170 70q68 0 124.5-34.5T692-367q8-14 22.5-19.5t29.5-.5q16 5 23 21t-1 30q-41 80-117 128t-169 48Z',
    search: 'M380-320q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l224 224q11 11 11 28t-11 28q-11 11-28 11t-28-11L532-372q-30 24-69 38t-83 14Zm0-80q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z',
    settings: 'M433-80q-27 0-46.5-18T363-142l-9-66q-13-5-24.5-12T307-235l-62 26q-25 11-50 2t-39-32l-47-82q-14-23-8-49t27-43l53-40q-1-7-1-13.5v-27q0-6.5 1-13.5l-53-40q-21-17-27-43t8-49l47-82q14-23 39-32t50 2l62 26q11-8 23-15t24-12l9-66q4-26 23.5-44t46.5-18h94q27 0 46.5 18t23.5 44l9 66q13 5 24.5 12t22.5 15l62-26q25-11 50-2t39 32l47 82q14 23 8 49t-27 43l-53 40q1 7 1 13.5v27q0 6.5-2 13.5l53 40q21 17 27 43t-8 49l-48 82q-14 23-39 32t-50-2l-60-26q-11 8-23 15t-24 12l-9 66q-4 26-23.5 44T527-80h-94Zm49-260q58 0 99-41t41-99q0-58-41-99t-99-41q-59 0-99.5 41T342-480q0 58 40.5 99t99.5 41Z',
    shield: 'M467-85q-6-1-12-3-135-45-215-166.5T160-516v-189q0-25 14.5-45t37.5-29l240-90q14-5 28-5t28 5l240 90q23 9 37.5 29t14.5 45v189q0 140-80 261.5T505-88q-6 2-12 3t-13 1q-7 0-13-1Z',
};

function renderIcon(el) {
    const name = el.dataset.icon || el.textContent.trim();
    const d = ICON_PATHS[name];
    if (!d) return;
    el.dataset.icon = name;
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<svg viewBox="0 -960 960 960"><path d="${d}"/></svg>`;
}

const $ = (id) => document.getElementById(id);
let execCounter = 0;
let activeLocale = localStorage.getItem('realme_locale') || 'vi';
let activeTheme = localStorage.getItem('realme_theme') || 'system';
let isMaterial = localStorage.getItem('realme_material') !== 'false';
let customColor = localStorage.getItem('realme_color') || '#6750a4';
let showSystemApps = false;
let translations = {};
const localeCache = {};
let allApps = [];
let selectedPriorityUids = new Set();
let _mqDark = null;

function t(key, reps) {
    let s = translations[key] ?? key;
    if (reps) {
        for (const [k, v] of Object.entries(reps)) s = s.replaceAll(`{{${k}}}`, String(v));
    }
    return s;
}

function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2600);
}

function shQuote(s) {
    return "'" + String(s).replace(/'/g, "'\\''") + "'";
}

function ksuExec(cmd) {
    return new Promise((resolve) => {
        if (typeof window.ksu === 'undefined' || typeof window.ksu.exec !== 'function') {
            resolve({ errno: -1, stdout: '', stderr: 'Browser preview mode' });
            return;
        }
        const cb = `__realme_cb_${Date.now()}_${++execCounter}`;
        window[cb] = (errno, stdout, stderr) => {
            delete window[cb];
            resolve({ errno: Number(errno), stdout: stdout || '', stderr: stderr || '' });
        };
        window.ksu.exec(cmd, '{}', cb);
    });
}

async function runSusfsCtl(args) {
    return ksuExec(`[ -x ${SUSFS_CTL} ] && ${SUSFS_CTL} ${args} || /data/adb/ap/bin/susfsctl ${args}`);
}

async function runRealmeCtl(args) {
    return ksuExec(`[ -x ${REALME_CTL} ] && ${REALME_CTL} ${args} || /data/adb/ap/bin/realmectl ${args}`);
}

/* M3 Palette engine with full system Light/Dark sync */
function hexToHsl(hex) {
    const clean = /^#[0-9a-f]{6}$/i.test(hex) ? hex : '#6750a4';
    const r = parseInt(clean.slice(1, 3), 16) / 255;
    const g = parseInt(clean.slice(3, 5), 16) / 255;
    const b = parseInt(clean.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h /= 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100) };
}

function hslToHex(h, s, l) {
    s /= 100; l /= 100;
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    const hx = (x) => Math.round(255 * x).toString(16).padStart(2, '0');
    return `#${hx(f(0))}${hx(f(8))}${hx(f(4))}`;
}

function _parseCssHex(probe) {
    if (/^#[0-9a-f]{6}$/i.test(probe)) return probe;
    const m = probe.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (m) return '#' + [m[1], m[2], m[3]].map((x) => Number(x).toString(16).padStart(2, '0')).join('');
    return null;
}

function getSystemSeedColor() {
    const cs = getComputedStyle(document.documentElement);
    const p1 = _parseCssHex(cs.getPropertyValue('--primary').trim());
    if (p1) return p1;
    const p2 = _parseCssHex(cs.getPropertyValue('--md-sys-color-primary').trim());
    if (p2 && p2.toLowerCase() !== '#6750a4' && p2.toLowerCase() !== '#d0bcff') return p2;
    return '#6750a4';
}

function applyAppearance() {
    const root = document.documentElement;
    const scheme = activeTheme === 'system'
        ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
        : activeTheme;
    root.setAttribute('data-scheme', scheme);
    root.setAttribute('data-theme', activeTheme);

    const vars = [
        '--md-sys-color-primary', '--md-sys-color-on-primary',
        '--md-sys-color-primary-container', '--md-sys-color-on-primary-container',
        '--md-sys-color-secondary-container', '--md-sys-color-on-secondary-container',
        '--md-sys-color-surface', '--md-sys-color-background',
        '--md-sys-color-surface-container', '--md-sys-color-surface-container-high',
        '--md-sys-color-surface-container-highest',
        '--md-sys-color-on-surface', '--md-sys-color-on-surface-variant', '--md-sys-color-outline'
    ];
    for (const v of vars) root.style.removeProperty(v);

    const seedHex = isMaterial ? getSystemSeedColor() : customColor;
    const { h } = hexToHsl(seedHex);
    const isDark = scheme === 'dark' || scheme === 'amoled';

    const pal = isDark ? {
        '--md-sys-color-primary': hslToHex(h, 76, 78),
        '--md-sys-color-on-primary': hslToHex(h, 68, 20),
        '--md-sys-color-primary-container': hslToHex(h, 52, 30),
        '--md-sys-color-on-primary-container': hslToHex(h, 76, 90),
        '--md-sys-color-secondary-container': hslToHex(h, 30, 26),
        '--md-sys-color-on-secondary-container': hslToHex(h, 55, 88),
        '--md-sys-color-surface': scheme === 'amoled' ? '#000000' : hslToHex(h, 14, 9),
        '--md-sys-color-background': scheme === 'amoled' ? '#000000' : hslToHex(h, 14, 7),
        '--md-sys-color-surface-container': scheme === 'amoled' ? '#0b0b0d' : hslToHex(h, 14, 13),
        '--md-sys-color-surface-container-high': scheme === 'amoled' ? '#141418' : hslToHex(h, 14, 17),
        '--md-sys-color-surface-container-highest': scheme === 'amoled' ? '#1c1c22' : hslToHex(h, 14, 22),
        '--md-sys-color-on-surface': '#e6e1e5',
        '--md-sys-color-on-surface-variant': '#cac4d0',
        '--md-sys-color-outline': '#938f99',
    } : {
        '--md-sys-color-primary': hslToHex(h, 55, 42),
        '--md-sys-color-on-primary': '#ffffff',
        '--md-sys-color-primary-container': hslToHex(h, 80, 90),
        '--md-sys-color-on-primary-container': hslToHex(h, 85, 14),
        '--md-sys-color-secondary-container': hslToHex(h, 45, 89),
        '--md-sys-color-on-secondary-container': hslToHex(h, 55, 18),
        '--md-sys-color-surface': hslToHex(h, 30, 98),
        '--md-sys-color-background': hslToHex(h, 30, 96),
        '--md-sys-color-surface-container': hslToHex(h, 28, 93),
        '--md-sys-color-surface-container-high': hslToHex(h, 25, 90),
        '--md-sys-color-surface-container-highest': hslToHex(h, 22, 87),
        '--md-sys-color-on-surface': '#1d1b20',
        '--md-sys-color-on-surface-variant': '#49454f',
        '--md-sys-color-outline': '#79747e',
    };
    for (const [k, val] of Object.entries(pal)) root.style.setProperty(k, val);

    const sc = pal['--md-sys-color-surface-container'];
    if (sc && /^#[0-9a-f]{6}$/i.test(sc)) {
        const r = parseInt(sc.slice(1, 3), 16);
        const g = parseInt(sc.slice(3, 5), 16);
        const b = parseInt(sc.slice(5, 7), 16);
        root.style.setProperty('--nm-nav-background', `rgba(${r}, ${g}, ${b}, ${isDark ? 0.80 : 0.78})`);
    }

    if (!_mqDark) {
        _mqDark = matchMedia('(prefers-color-scheme: dark)');
        _mqDark.addEventListener('change', () => {
            if (activeTheme === 'system') applyAppearance();
        });
    }

    root.style.setProperty('--nm-custom-color', customColor);
    const colCard = $('custom-color-card');
    if (colCard) colCard.style.display = isMaterial ? 'none' : '';
}

async function setLocale(loc) {
    activeLocale = (loc === 'en' || loc === 'vi') ? loc : 'vi';
    localStorage.setItem('realme_locale', activeLocale);
    if (!localeCache[activeLocale]) {
        try {
            const res = await fetch(`./locales/${activeLocale}.json`);
            localeCache[activeLocale] = res.ok ? await res.json() : {};
        } catch { localeCache[activeLocale] = {}; }
    }
    translations = localeCache[activeLocale];
    document.documentElement.lang = activeLocale;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (!(key in translations)) return;
        const val = t(key);
        if (el.tagName === 'INPUT' && 'placeholder' in el && !el.textContent) el.placeholder = val;
        else el.textContent = val;
    });
    renderPickers();
}

function renderPickers() {
    const langMenu = $('lang-select-menu');
    const langVal = $('lang-select-value');
    const langs = { vi: 'Tiếng Việt', en: 'English' };
    langVal.textContent = langs[activeLocale] || 'Tiếng Việt';
    langMenu.replaceChildren();
    for (const [k, label] of Object.entries(langs)) {
        const opt = document.createElement('div');
        opt.className = `custom-select-option ${k === activeLocale ? 'selected' : ''}`;
        opt.textContent = label;
        opt.onclick = (e) => {
            e.stopPropagation();
            $('lang-select-wrapper').classList.remove('open');
            setLocale(k).then(loadAll);
        };
        langMenu.appendChild(opt);
    }

    const themeMenu = $('theme-select-menu');
    const themeVal = $('theme-select-value');
    const themes = ['system', 'light', 'dark', 'amoled'];
    themeVal.textContent = t(`theme_${activeTheme}`);
    themeMenu.replaceChildren();
    for (const k of themes) {
        const opt = document.createElement('div');
        opt.className = `custom-select-option ${k === activeTheme ? 'selected' : ''}`;
        opt.textContent = t(`theme_${k}`);
        opt.onclick = (e) => {
            e.stopPropagation();
            $('theme-select-wrapper').classList.remove('open');
            activeTheme = k;
            localStorage.setItem('realme_theme', k);
            applyAppearance();
            renderPickers();
        };
        themeMenu.appendChild(opt);
    }
}

async function execSusfsSaved(args) {
    const r = await runSusfsCtl(args);
    if (r.errno === 0) {
        showToast(t('toast_saved'));
        await loadAll();
    } else {
        showToast(r.stderr.trim() || t('toast_error'));
    }
}

async function execRealmeSet(key, val) {
    const r = await runRealmeCtl(`set ${shQuote(key)} ${shQuote(val)}`);
    if (r.errno !== 0) {
        showToast(r.stderr.trim() || t('toast_error'));
        return false;
    }
    showToast(t('toast_saved'));
    await loadAll();
    return true;
}

function renderSavedRuleList(containerId, items, formatFn, onDelete) {
    const box = $(containerId);
    box.replaceChildren();
    if (!items.length) {
        const p = document.createElement('p');
        p.className = 'input-hint';
        p.textContent = t('no_saved_rules');
        box.appendChild(p);
        return;
    }
    for (const item of items) {
        const row = document.createElement('div');
        row.className = 'saved-rule-row';
        const span = document.createElement('span');
        span.className = 'saved-rule-text';
        span.textContent = formatFn(item);
        const btn = document.createElement('md-icon-button');
        btn.innerHTML = '<md-icon>delete</md-icon>';
        renderIcon(btn.querySelector('md-icon'));
        btn.onclick = () => onDelete(item);
        row.append(span, btn);
        box.appendChild(row);
    }
}

function renderSoterSwitches(cfg) {
    const box = $('soter-switches-list');
    box.replaceChildren();
    for (const item of SOTER_TOGGLES) {
        const row = document.createElement('div');
        row.className = 'setting-item';

        const txt = document.createElement('div');
        txt.className = 'setting-text';
        const h3 = document.createElement('h3');
        h3.textContent = t(item.titleKey);
        const p = document.createElement('p');
        p.textContent = t(item.descKey);
        txt.append(h3, p);

        const lbl = document.createElement('label');
        lbl.className = 'custom-switch';
        const inp = document.createElement('input');
        inp.type = 'checkbox';
        inp.className = 'switch-input';
        inp.checked = Boolean(cfg && cfg[item.key] === 1);
        inp.onchange = async () => {
            const ok = await execRealmeSet(item.key, inp.checked ? '1' : '0');
            if (!ok) inp.checked = !inp.checked;
        };
        const track = document.createElement('span');
        track.className = 'switch-track';
        const thumb = document.createElement('span');
        thumb.className = 'switch-thumb';
        track.appendChild(thumb);
        lbl.append(inp, track);

        row.append(txt, lbl);
        box.appendChild(row);
    }
}

function renderCnProps(cfg, orig, live) {
    const box = $('cn-props-list');
    box.replaceChildren();
    for (const item of CN_PROPS) {
        const card = document.createElement('div');
        card.className = 'segment-card';

        const hdr = document.createElement('div');
        hdr.className = 'prop-card-header';
        const keyLbl = document.createElement('span');
        keyLbl.className = 'prop-key-name';
        keyLbl.textContent = item.prop;

        const lbl = document.createElement('label');
        lbl.className = 'custom-switch';
        const sw = document.createElement('input');
        sw.type = 'checkbox';
        sw.className = 'switch-input';
        sw.checked = Boolean(cfg && cfg[item.enableKey] === 1);
        sw.onchange = async () => {
            const ok = await execRealmeSet(item.enableKey, sw.checked ? '1' : '0');
            if (!ok) sw.checked = !sw.checked;
        };
        const track = document.createElement('span');
        track.className = 'switch-track';
        const thumb = document.createElement('span');
        thumb.className = 'switch-thumb';
        track.appendChild(thumb);
        lbl.append(sw, track);
        hdr.append(keyLbl, lbl);

        const row = document.createElement('div');
        row.className = 'input-row';
        const field = document.createElement('div');
        field.className = 'md-text-field';
        const inp = document.createElement('input');
        inp.type = 'text';
        inp.maxLength = 91;
        inp.placeholder = item.placeholder;
        inp.value = (cfg && cfg[item.valKey]) || item.placeholder;
        field.appendChild(inp);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'custom-tonal-btn';
        btn.textContent = t('btn_save');
        btn.onclick = async () => {
            const v = inp.value.trim();
            if (!v || !/^[A-Za-z0-9._-]+$/.test(v) || v.length > 91) {
                showToast(t('toast_invalid_prop'));
                return;
            }
            await execRealmeSet(item.valKey, v);
        };
        row.append(field, btn);

        const hint = document.createElement('p');
        hint.className = 'input-hint';
        const origVal = (orig && orig[item.prop]) || '-';
        const liveVal = (live && live[item.prop]) || '-';
        hint.textContent = t('cn_hint_fmt', { orig: origVal, live: liveVal, note: t(item.noteKey) });

        card.append(hdr, row, hint);
        box.appendChild(card);
    }
}

async function loadAll() {
    const [kRes, prioRes, confRes, safeRes, sysRes] = await Promise.all([
        runSusfsCtl('status --json'),
        runSusfsCtl('priority list --json'),
        runSusfsCtl('conf show --json'),
        ksuExec(`[ -f ${DISABLE_FLAG} ] && echo 1 || echo 0`),
        runRealmeCtl('status --json'),
    ]);

    let st = null, prio = null, conf = null, sys = null;
    try { st = JSON.parse(kRes.stdout.trim()); } catch {}
    try { prio = JSON.parse(prioRes.stdout.trim()); } catch {}
    try { conf = JSON.parse(confRes.stdout.trim()); } catch {}
    try { sys = JSON.parse(sysRes.stdout.trim()); } catch {}

    const swSafe = document.querySelector('#setting-safemode input');
    if (swSafe) swSafe.checked = safeRes.stdout.trim() === '1';

    // Overview hero + 4 summary cards
    const kLoaded = Boolean(st && st.loaded);
    const nmOk = Boolean(sys && sys.nomount_ok);
    const c = (sys && sys.checks) || {};
    const soterClean = nmOk && !c.soter_app_exists && !c.soter_hal_exists && !c.soter_rc_exists
        && c.soter_fw_count === 0 && !c.vintf_soter_present && !c.soter_daemon_running && !c.pm_soter_present;
    const audioDesired = Boolean(sys && sys.config && sys.config.BIT_PERFECT_AUDIO === 1);
    const audioState = (sys && sys.audio_state) || 'OFF';
    const needReboot = audioState === 'PENDING_REBOOT';

    const card = $('home-status-card');
    const overallOk = kLoaded && nmOk && soterClean && !needReboot;
    card.classList.toggle('inactive', !overallOk);
    $('status-icon').dataset.icon = overallOk ? 'check_circle' : 'error';
    renderIcon($('status-icon'));
    $('status-title').textContent = overallOk
        ? t('status_aio_ok')
        : (needReboot ? t('status_aio_reboot') : t('status_aio_warn'));
    $('status-badge').textContent = 'v1.2';

    const hookedCnt = kLoaded ? Object.values(st.features || {}).filter((f) => f.hooked).length : 0;
    const enabledCnt = kLoaded ? Object.values(st.features || {}).filter((f) => f.enabled).length : 0;
    $('status-desc').textContent = `SuSFS ${enabledCnt}/${PILLARS.length} · NoMount ${nmOk ? 'OK' : 'Off'} · Audio ${audioState} · Soter ${soterClean ? t('val_clean') : t('val_present')}`;

    $('sum-susfs').textContent = kLoaded
        ? `${enabledCnt}/${PILLARS.length} enabled · ${hookedCnt}/${PILLARS.length} hooked · prio=${st.priority_uid_count}`
        : t('status_unloaded');
    $('sum-audio').textContent = `${audioState} (${audioDesired ? t('val_on') : t('val_off')}) · ${c.nm_audio_rule_count || 0} NoMount rules`;
    $('sum-soter').textContent = nmOk
        ? `${soterClean ? t('val_clean') : t('val_traces')} · ${c.nm_soter_rule_count || 0} NoMount rules`
        : t('val_missing');
    const lp = (sys && sys.live_props) || {};
    $('sum-cn').textContent = `locale=${lp['ro.product.locale'] || '-'} · regionmark=${lp['ro.vendor.oplus.regionmark'] || '-'} · region=${lp['persist.sys.oplus.region'] || '-'}`;

    $('btn-home-reboot').style.display = needReboot ? '' : 'none';
    $('btn-audio-reboot').style.display = needReboot ? '' : 'none';

    const btnOpen = $('btn-open-devagy');
    if (sys && sys.dev_agy_installed === false) {
        btnOpen.textContent = t('btn_open_devagy_missing');
    } else {
        btnOpen.textContent = t('btn_open_devagy');
    }

    // Kernel view
    if (kLoaded) {
        $('info-kernel').textContent = `kver=0x${st.kver.toString(16)} · KP 0x${st.kpver.toString(16)} · mask=0x${st.feature_mask.toString(16)}`;
        $('info-anchors').textContent = `s_show=${st.s_show_addr} · fd_seq=${st.fd_seq_show_addr}`;
        $('info-rules').textContent = `path=${st.path_rule_count || 0} · mount=${st.mount_rule_count} · kstat=${st.kstat_rule_count} · map=${st.map_rule_count} · priority=${st.priority_uid_count} · sym=${st.hide_sym_count} · avc=${st.avc_domain_count}`;

        document.querySelectorAll('#uidmode-group .home-segment-row').forEach((row) => {
            const val = row.dataset.mode === 'exclude' ? 1 : 0;
            const active = st.uid_mode === val;
            row.classList.toggle('selected-card', active);
            row.querySelector('[id^="uid-check-"]').style.visibility = active ? 'visible' : 'hidden';
        });

        const pl = $('pillars-list');
        pl.replaceChildren();
        for (const p of PILLARS) {
            const fst = (st.features && st.features[p.key]) || { enabled: false, hooked: false };
            const row = document.createElement('div');
            row.className = 'setting-item';
            row.innerHTML = `
                <div class="setting-text">
                    <div class="badge-row">
                        <h3>${t(p.titleKey)}</h3>
                        <span class="md-chip ${fst.hooked ? 'ok' : 'off'}">${fst.hooked ? t('badge_hooked') : t('badge_unhooked')}</span>
                    </div>
                    <p>${t(p.descKey)}</p>
                </div>
                <label class="custom-switch">
                    <input type="checkbox" class="switch-input" ${fst.enabled ? 'checked' : ''} data-feat="${p.key}">
                    <span class="switch-track"><span class="switch-thumb"></span></span>
                </label>`;
            row.querySelector('input').onchange = async (e) => {
                const act = e.target.checked ? 'enable' : 'disable';
                const r = await runSusfsCtl(`--save feat ${act} ${p.key}`);
                if (r.errno !== 0) {
                    e.target.checked = !e.target.checked;
                    showToast(r.stderr.trim() || t('toast_error'));
                } else {
                    showToast(t('toast_saved'));
                    loadAll();
                }
            };
            pl.appendChild(row);
        }

        if (st.cmdline_preview) $('inp-cmdline').value = st.cmdline_preview;
        if (st.uname_release) $('inp-uname-rel').value = st.uname_release;
        if (st.uname_version) $('inp-uname-ver').value = st.uname_version;
        if (st.avc_target_ctx) $('inp-avc-target').placeholder = st.avc_target_ctx;
    }

    selectedPriorityUids.clear();
    if (prio && prio.supported && Array.isArray(prio.uids)) {
        prio.uids.forEach((u) => selectedPriorityUids.add(String(u)));
    } else if (conf && Array.isArray(conf.priority_uids)) {
        conf.priority_uids.forEach((u) => selectedPriorityUids.add(String(u)));
    }

    if (conf) {
        $('inp-conf').value = conf.raw || '';
        renderSavedRuleList('path-saved-list', conf.paths || [], (item) => String(item),
            async (item) => execSusfsSaved(`--save path del ${shQuote(item)}`));
        renderSavedRuleList('mount-saved-list', conf.mounts || [], (item) => `${item.type}: ${item.val}`,
            async (item) => execSusfsSaved(`--save mount del ${item.type} ${shQuote(item.val)}`));
        renderSavedRuleList('kstat-saved-list', conf.kstats || [], (item) => `${item.path}${item.args ? ' ' + item.args : ''}`,
            async (item) => execSusfsSaved(`--save kstat del ${shQuote(item.path)}`));
        renderSavedRuleList('map-saved-list', conf.maps || [], (item) => `[${item.mode}] ${item.pattern}`,
            async (item) => execSusfsSaved(`--save map del ${shQuote(item.pattern)}`));
    }
    renderApps();

    // System view (Audio + Soter + CN Props)
    if (sys) {
        const swAudio = $('sw-bitperfect-audio').querySelector('input');
        swAudio.checked = audioDesired;
        const chip = $('audio-state-chip');
        chip.textContent = audioState;
        chip.className = `md-chip ${audioState === 'ON' ? 'ok' : (audioState === 'ERROR' || audioState === 'PENDING_REBOOT' ? 'warn' : 'off')}`;

        $('diag-audio-xml').textContent = `audio_effects=${c.audio_fx_ok ? 'OK' : 'Stock'} · features=${c.audio_feature_ok ? 'OK' : 'Stock'} · EffectCenter=${c.audio_effectcenter_hidden ? t('val_hidden') : t('val_present')}`;
        $('diag-audio-proc').textContent = `EffectCenterPID=${c.audio_effectcenter_running ? t('val_running') : t('val_stopped')} · dms360=${c.audio_dms_running ? t('val_running') : t('val_stopped')} · effect.type=${c.audio_prop_clean ? t('val_clean') : t('val_present')}`;

        $('diag-app').textContent = `APK=${c.soter_app_exists ? t('val_present') : t('val_hidden')} · PM(-u)=${c.pm_soter_present ? t('val_present') : t('val_removed')}`;
        $('diag-hal').textContent = `HAL=${c.soter_hal_exists ? t('val_present') : t('val_hidden')} · RC=${c.soter_rc_exists ? t('val_present') : t('val_hidden')} · PID=${c.soter_daemon_running ? t('val_running') : t('val_stopped')}`;
        $('diag-vintf').textContent = `XML=${sys.vintf_files_ready ? t('val_ready') : t('val_not_ready')} · Soter=${c.vintf_soter_present ? t('val_present') : t('val_clean')}`;
        $('diag-fw').textContent = c.soter_fw_count === 0 ? t('val_hidden_all') : t('val_fw_remaining', { count: c.soter_fw_count });

        renderSoterSwitches(sys.config || {});
        renderCnProps(sys.config || {}, sys.orig_props || {}, sys.live_props || {});
    }
}

async function persistPrioritySelection() {
    const uids = Array.from(selectedPriorityUids);
    const args = uids.length ? `--save priority set ${uids.join(' ')}` : '--save priority clear';
    const r = await runSusfsCtl(args);
    if (r.errno === 0) {
        showToast(t('toast_prio_updated', { count: uids.length }));
        loadAll();
    } else {
        showToast(r.stderr.trim() || t('toast_error'));
    }
}

async function loadApps() {
    if (allApps.length) return renderApps();
    const list = $('apps-list');
    list.innerHTML = `<div class="input-hint" style="text-align:center;padding:24px">${t('loading_apps')}</div>`;

    const uidMap = new Map();
    const usersRes = await ksuExec('pm list users 2>/dev/null');
    const userIds = [];
    for (const line of usersRes.stdout.split(/\r?\n/)) {
        const m = line.match(/UserInfo\{(\d+):/);
        if (m) userIds.push(m[1]);
    }
    if (!userIds.length) userIds.push('0');

    const pkgRows = await Promise.all(userIds.map((u) => ksuExec(`pm list packages -U --user ${u} 2>/dev/null`)));
    const thirdPartyRes = await ksuExec('pm list packages -3 2>/dev/null');
    const thirdParty = new Set(thirdPartyRes.stdout.split(/\r?\n/).map((l) => l.replace(/^package:/, '').trim()).filter(Boolean));

    for (let idx = 0; idx < pkgRows.length; idx++) {
        const userId = userIds[idx];
        for (const line of pkgRows[idx].stdout.split(/\r?\n/)) {
            const m = line.match(/^package:(\S+)\s+uid:(\d+)/);
            if (!m) continue;
            const [, pkg, uid] = m;
            uidMap.set(`${pkg}@${userId}`, { pkg, uid, userId, isClone: userId !== '0', isSystem: !thirdParty.has(pkg), label: pkg });
        }
    }

    if (typeof window.ksu !== 'undefined' && typeof window.ksu.getPackagesInfo === 'function') {
        try {
            const uniqPkgs = Array.from(new Set(Array.from(uidMap.values()).map((a) => a.pkg)));
            const labelMap = new Map();
            for (let i = 0; i < uniqPkgs.length; i += 200) {
                const raw = window.ksu.getPackagesInfo(JSON.stringify(uniqPkgs.slice(i, i + 200)));
                if (raw) {
                    for (const info of JSON.parse(raw)) {
                        if (info.packageName) labelMap.set(info.packageName, info);
                    }
                }
            }
            for (const entry of uidMap.values()) {
                const info = labelMap.get(entry.pkg);
                if (info) {
                    entry.label = info.appLabel || entry.pkg;
                    if (typeof info.isSystem === 'boolean') entry.isSystem = info.isSystem;
                }
            }
        } catch {}
    }

    allApps = Array.from(uidMap.values()).sort((a, b) => a.label.localeCompare(b.label));
    renderApps();
}

function renderApps() {
    const list = $('apps-list');
    if (!list) return;
    const q = ($('app-search-input')?.value || '').trim().toLowerCase();

    const knownUids = new Set(allApps.map((a) => String(a.uid)));
    const extraManual = Array.from(selectedPriorityUids).filter((u) => !knownUids.has(u) && (!q || u.includes(q)))
        .map((u) => ({ uid: u, pkg: 'Manual UID', label: `UID ${u}`, isSystem: false, isClone: false, manual: true }));

    const filtered = [
        ...extraManual,
        ...allApps.filter((a) => (showSystemApps || !a.isSystem || selectedPriorityUids.has(String(a.uid))) &&
            (!q || a.label.toLowerCase().includes(q) || a.pkg.toLowerCase().includes(q) || String(a.uid).includes(q)))
    ];

    list.replaceChildren();
    if (!filtered.length) {
        list.innerHTML = `<div class="input-hint" style="text-align:center;padding:24px">${t('no_apps_found')}</div>`;
        return;
    }

    const frag = document.createDocumentFragment();
    for (const app of filtered) {
        const uidStr = String(app.uid);
        const sel = selectedPriorityUids.has(uidStr);
        const row = document.createElement('div');
        row.className = `app-item${sel ? ' selected' : ''}`;

        const iconWrap = document.createElement('div');
        iconWrap.className = 'app-icon-wrap';
        if (app.manual) {
            iconWrap.textContent = '#';
        } else {
            const img = document.createElement('img');
            img.src = `ksu://icon/${app.pkg}`;
            img.loading = 'lazy';
            img.onerror = () => { iconWrap.textContent = (app.label[0] || '?').toUpperCase(); };
            iconWrap.appendChild(img);
        }

        const det = document.createElement('div');
        det.className = 'app-details';
        det.innerHTML = `<span class="app-name"></span><span class="app-pkg"></span>`;
        det.querySelector('.app-name').textContent = app.label;
        det.querySelector('.app-pkg').textContent = app.pkg;

        const meta = document.createElement('div');
        meta.className = 'app-meta';
        meta.innerHTML = `<span class="uid-label">${t('uid_chip', { uid: uidStr })}</span>`;
        if (app.isSystem) meta.innerHTML += `<span class="system-chip">${t('system_chip')}</span>`;
        else if (app.isClone) meta.innerHTML += `<span class="system-chip">${t('clone_chip')}</span>`;

        row.append(iconWrap, det, meta);
        row.onclick = () => {
            if (selectedPriorityUids.has(uidStr)) selectedPriorityUids.delete(uidStr);
            else selectedPriorityUids.add(uidStr);
            row.classList.toggle('selected', selectedPriorityUids.has(uidStr));
        };
        frag.appendChild(row);
    }
    list.appendChild(frag);
}

function setupColorDialog() {
    const presets = ['#6750a4', '#0061a4', '#006e1c', '#b3261e', '#8f4c00', '#006a6a', '#984061', '#386a20'];
    const grid = $('color-presets-grid');
    grid.replaceChildren();
    for (const hex of presets) {
        const sw = document.createElement('div');
        sw.className = `preset-swatch ${customColor.toLowerCase() === hex ? 'selected' : ''}`;
        sw.style.background = hex;
        sw.onclick = () => {
            customColor = hex;
            localStorage.setItem('realme_color', hex);
            applyAppearance();
            setupColorDialog();
        };
        grid.appendChild(sw);
    }
}

function updateFabVisibility() {
    const onKernel = $('view-kernel').classList.contains('active');
    const onPrio = $('ksub-priority').classList.contains('active');
    $('fab-container').classList.toggle('visible', onKernel && onPrio);
}

function setupEvents() {
    document.querySelectorAll('md-icon').forEach(renderIcon);

    const pc = $('page-container');
    pc.addEventListener('scroll', () => {
        const y = pc.scrollTop;
        const bar = $('top-app-bar');
        bar.style.setProperty('--top-app-bar-opacity', String(Math.min(1, y / 44)));
        bar.style.setProperty('--top-app-title-opacity', String(Math.min(1, Math.max(0, (y - 24) / 28))));
        bar.classList.toggle('show-title', y > 24);
    });

    document.querySelectorAll('.nav-item').forEach((item) => {
        item.onclick = () => {
            document.querySelectorAll('.nav-item').forEach((n) => n.classList.toggle('active', n === item));
            document.querySelectorAll('.view-content').forEach((v) => v.classList.toggle('active', v.id === item.dataset.target));
            pc.scrollTop = 0;
            updateFabVisibility();
            if (item.dataset.target === 'view-kernel' && $('ksub-priority').classList.contains('active')) loadApps();
        };
    });

    document.querySelectorAll('#kernel-subtabs .subtab-btn').forEach((btn) => {
        btn.onclick = () => {
            document.querySelectorAll('#kernel-subtabs .subtab-btn').forEach((b) => b.classList.toggle('active', b === btn));
            document.querySelectorAll('#view-kernel .subpanel').forEach((p) => p.classList.toggle('active', p.id === `ksub-${btn.dataset.sub}`));
            updateFabVisibility();
            if (btn.dataset.sub === 'priority') loadApps();
        };
    });

    document.querySelectorAll('#system-subtabs .subtab-btn').forEach((btn) => {
        btn.onclick = () => {
            document.querySelectorAll('#system-subtabs .subtab-btn').forEach((b) => b.classList.toggle('active', b === btn));
            document.querySelectorAll('#view-system .subpanel').forEach((p) => p.classList.toggle('active', p.id === `ssub-${btn.dataset.sub}`));
        };
    });

    $('btn-refresh').onclick = loadAll;
    $('btn-open-devagy').onclick = async () => {
        const r = await ksuExec('am start --user 0 -n dev.agy/dev.agy.ui.MainActivity >/dev/null 2>&1');
        if (r.errno !== 0) showToast(t('btn_open_devagy_missing'));
    };
    $('btn-reapply-all').onclick = async () => {
        await runSusfsCtl(`apply ${SUSFS_CONF}`);
        await runRealmeCtl('apply live');
        showToast(t('toast_applied'));
        await loadAll();
    };
    const doReboot = () => ksuExec('svc power reboot || reboot');
    $('btn-home-reboot').onclick = doReboot;
    $('btn-audio-reboot').onclick = doReboot;

    // Kernel controls
    document.querySelectorAll('#uidmode-group .home-segment-row').forEach((row) => {
        row.onclick = () => execSusfsSaved(`--save uidmode ${row.dataset.mode}`);
    });
    $('btn-cmdline-green').onclick = () => execSusfsSaved('--save cmdline green');
    $('btn-cmdline-set').onclick = () => {
        const v = $('inp-cmdline').value.trim();
        if (v) execSusfsSaved(`--save cmdline set ${shQuote(v)}`);
    };
    $('btn-uname-set').onclick = () => {
        const rel = $('inp-uname-rel').value.trim();
        const ver = $('inp-uname-ver').value.trim();
        if (rel) execSusfsSaved(`--save uname set ${shQuote(rel)} ${ver ? shQuote(ver) : ''}`);
    };
    $('btn-uname-clear').onclick = () => execSusfsSaved('--save uname clear');
    $('btn-sym-add').onclick = () => {
        const v = $('inp-sym-prefix').value.trim();
        if (v) execSusfsSaved(`--save sym add ${shQuote(v)}`);
    };
    $('btn-sym-reset').onclick = () => execSusfsSaved('--save sym reset');
    $('btn-sym-clear').onclick = () => execSusfsSaved('--save sym clear');
    $('btn-avc-target').onclick = () => {
        const v = $('inp-avc-target').value.trim();
        if (v) execSusfsSaved(`--save avc target ${shQuote(v)}`);
    };
    $('btn-avc-add').onclick = () => {
        const v = $('inp-avc-sens').value.trim();
        if (v) execSusfsSaved(`--save avc add ${shQuote(v)}`);
    };
    $('btn-avc-reset').onclick = () => execSusfsSaved('--save avc reset');

    $('btn-path-add').onclick = () => {
        const p = $('inp-path-val').value.trim();
        if (p) execSusfsSaved(`--save path add ${shQuote(p)}`);
    };
    $('btn-path-preset-apatch').onclick = () => {
        $('inp-path-val').value = '/sdcard/Android/data/me.bmax.apatch';
        execSusfsSaved(`--save path add ${shQuote('/sdcard/Android/data/me.bmax.apatch')}`);
    };
    $('btn-path-clear').onclick = () => execSusfsSaved('--save path clear');

    $('btn-mnt-add').onclick = () => {
        const tp = $('sel-mnt-type').value;
        const v = $('inp-mnt-val').value.trim();
        if (v) execSusfsSaved(`--save mount add ${tp} ${shQuote(v)}`);
    };
    $('btn-mnt-clear').onclick = () => execSusfsSaved('--save mount clear');
    $('btn-kstat-add').onclick = () => {
        const p = $('inp-kstat-path').value.trim();
        const f = $('inp-kstat-from').value.trim();
        if (p) execSusfsSaved(`--save kstat add ${shQuote(p)} ${f ? '--from ' + shQuote(f) : ''}`);
    };
    $('btn-kstat-upd').onclick = () => {
        const p = $('inp-kstat-path').value.trim();
        if (p) execSusfsSaved(`kstat update ${shQuote(p)}`);
    };
    $('btn-kstat-clear').onclick = () => execSusfsSaved('--save kstat clear');
    $('btn-map-add').onclick = () => {
        const m = $('sel-map-mode').value;
        const p = $('inp-map-pat').value.trim();
        if (p) execSusfsSaved(`--save map add ${m === 'auto' ? '' : '--' + m + ' '}${shQuote(p)}`);
    };
    $('btn-map-clear').onclick = () => execSusfsSaved('--save map clear');

    $('btn-filter-toggle').onclick = () => $('filter-menu').classList.toggle('active');
    $('switch-system-apps').querySelector('input').onchange = (e) => { showSystemApps = e.target.checked; renderApps(); };
    $('app-search-input').oninput = renderApps;
    $('btn-prio-save').onclick = persistPrioritySelection;
    $('btn-prio-clear').onclick = async () => { selectedPriorityUids.clear(); await persistPrioritySelection(); };

    $('fab-manual-uid').onclick = () => { $('manual-uid-input').value = ''; $('uid-input-modal').classList.add('show'); };
    $('btn-cancel-uid').onclick = () => $('uid-input-modal').classList.remove('show');
    $('btn-confirm-uid').onclick = async () => {
        const uid = $('manual-uid-input').value.trim();
        if (!/^\d+$/.test(uid) || Number(uid) < 10000) return showToast(t('hint_manual_uid'));
        selectedPriorityUids.add(uid);
        $('uid-input-modal').classList.remove('show');
        await persistPrioritySelection();
    };

    // System controls
    $('sw-bitperfect-audio').querySelector('input').onchange = async (e) => {
        const ok = await execRealmeSet('BIT_PERFECT_AUDIO', e.target.checked ? '1' : '0');
        if (!ok) e.target.checked = !e.target.checked;
    };
    $('btn-regen-vintf').onclick = async () => {
        const r1 = await runRealmeCtl('init-vintf');
        if (r1.errno !== 0) return showToast(r1.stderr.trim() || t('toast_error'));
        const r2 = await runRealmeCtl('apply live');
        showToast(r2.errno === 0 ? t('toast_vintf_ok') : (r2.stderr.trim() || t('toast_error')));
        await loadAll();
    };

    // Options controls
    $('lang-select-trigger').onclick = (e) => { e.stopPropagation(); $('theme-select-wrapper').classList.remove('open'); $('lang-select-wrapper').classList.toggle('open'); };
    $('theme-select-trigger').onclick = (e) => { e.stopPropagation(); $('lang-select-wrapper').classList.remove('open'); $('theme-select-wrapper').classList.toggle('open'); };
    document.addEventListener('click', () => {
        $('lang-select-wrapper').classList.remove('open');
        $('theme-select-wrapper').classList.remove('open');
    });

    const swMat = $('setting-material').querySelector('input');
    swMat.checked = isMaterial;
    swMat.onchange = (e) => { isMaterial = e.target.checked; localStorage.setItem('realme_material', isMaterial); applyAppearance(); };

    $('custom-color-card').onclick = () => { setupColorDialog(); $('dialog-color-presets').classList.add('show'); };
    $('btn-color-presets-close').onclick = () => $('dialog-color-presets').classList.remove('show');
    $('btn-adv-color-open').onclick = () => {
        $('dialog-color-presets').classList.remove('show');
        $('adv-hex-input').value = customColor.toUpperCase();
        $('adv-color-preview').style.background = customColor;
        $('dialog-adv-color').classList.add('show');
    };
    $('adv-slider-h').oninput = (e) => {
        const c = hslToHex(Number(e.target.value), 68, 46);
        $('adv-hex-input').value = c.toUpperCase();
        $('adv-color-preview').style.background = c;
    };
    $('btn-adv-color-cancel').onclick = () => $('dialog-adv-color').classList.remove('show');
    $('btn-adv-color-accept').onclick = () => {
        const c = $('adv-hex-input').value.trim();
        if (/^#[0-9a-f]{6}$/i.test(c)) {
            customColor = c;
            localStorage.setItem('realme_color', c);
            applyAppearance();
        }
        $('dialog-adv-color').classList.remove('show');
    };

    $('setting-safemode').querySelector('input').onchange = async (e) => {
        const cmd = e.target.checked ? `mkdir -p /data/adb/realme_core && touch ${DISABLE_FLAG}` : `rm -f ${DISABLE_FLAG}`;
        await ksuExec(cmd);
        showToast(t('toast_saved'));
    };

    $('btn-export-backup').onclick = async () => {
        const [s1, s2] = await Promise.all([
            ksuExec(`cat ${SUSFS_CONF} 2>/dev/null`),
            ksuExec(`cat ${SYS_CONF} 2>/dev/null`),
        ]);
        const payload = JSON.stringify({ susfs_conf: s1.stdout, system_conf: s2.stdout }, null, 2);
        $('inp-backup-json').value = payload;
        $('backup-io-box').style.display = '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(payload).catch(() => {});
        }
        showToast(t('toast_backup_exported'));
    };
    $('btn-import-backup').onclick = () => {
        $('backup-io-box').style.display = '';
    };
    $('btn-close-backup').onclick = () => {
        $('backup-io-box').style.display = 'none';
    };
    $('btn-apply-import').onclick = async () => {
        let data = null;
        try { data = JSON.parse($('inp-backup-json').value); } catch {}
        if (!data || typeof data.susfs_conf !== 'string' || typeof data.system_conf !== 'string') {
            return showToast(t('toast_invalid_backup'));
        }
        const b1 = btoa(unescape(encodeURIComponent(data.susfs_conf)));
        const b2 = btoa(unescape(encodeURIComponent(data.system_conf)));
        const r = await ksuExec(
            `printf '%s' ${shQuote(b1)} | base64 -d > ${SUSFS_CONF} && chmod 0600 ${SUSFS_CONF} && ` +
            `printf '%s' ${shQuote(b2)} | base64 -d > ${SYS_CONF} && chmod 0600 ${SYS_CONF}`
        );
        if (r.errno !== 0) return showToast(r.stderr.trim() || t('toast_error'));
        await runSusfsCtl(`apply ${SUSFS_CONF}`);
        await runRealmeCtl('apply live');
        $('backup-io-box').style.display = 'none';
        showToast(t('toast_saved'));
        await loadAll();
    };
    $('btn-reset-all').onclick = async () => {
        await runSusfsCtl(`--save uidmode non_su`);
        await runSusfsCtl(`--save cmdline green`);
        await runRealmeCtl('reset-defaults');
        showToast(t('toast_saved'));
        await loadAll();
    };

    $('btn-conf-reload').onclick = loadAll;
    $('btn-conf-save').onclick = async () => {
        const raw = $('inp-conf').value;
        const b64 = btoa(unescape(encodeURIComponent(raw)));
        const r = await ksuExec(`printf '%s' ${shQuote(b64)} | base64 -d | ( [ -x ${SUSFS_CTL} ] && ${SUSFS_CTL} conf write || /data/adb/ap/bin/susfsctl conf write )`);
        if (r.errno !== 0) return showToast(r.stderr.trim() || t('toast_error'));
        await execSusfsSaved(`apply ${SUSFS_CONF}`);
    };
}

document.addEventListener('DOMContentLoaded', async () => {
    applyAppearance();
    setupEvents();
    await setLocale(activeLocale);
    await loadAll();
    document.body.classList.remove('loading');
});
