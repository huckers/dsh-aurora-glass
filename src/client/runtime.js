/*
 * Aurora Glass · 渊光
 * Client runtime. scripts/build.mjs wraps this file in the DSH module-loader
 * envelope and injects the stylesheet as CSS_SOURCE.
 */
const React = require('react');
const { createPortal } = require('react-dom');
const h = React.createElement;
const { useState, useEffect, useRef, useSyncExternalStore } = React;

const STORAGE_KEY = 'dsh-aurora-glass.settings.v1';
// Pre-1.0 local builds used the package's former working name. Read it once,
// then saveSettings migrates the choice to STORAGE_KEY on the first mount.
const LEGACY_STORAGE_KEY = 'dsh-ui-aurora-glass.settings.v1';
const STYLE_ID = 'dsh-aurora-glass-styles';
const THEME_PREFIX = 'aurora-glass-';
const PANEL_ID = 'ag-appearance-panel';
const SLIDER_ID = 'ag-opacity-range';
const DEFAULT_PRESET = 'abyss';
const DEFAULT_OPACITY = 68;
const MIN_OPACITY = 40;
const MAX_OPACITY = 90;

/*
 * Palette facts are kept together: the same values feed the native DSH theme
 * tokens, the frame/panels stylesheet and the swatch previews.
 */
const PRESETS = [
  {
    id: 'abyss', name: '深渊蓝', en: 'ABYSS',
    base: '#030A15', baseEnd: '#081B33', accent: '#268FFF', accent2: '#4CE5DA', glow: '#62DCFF',
    rgbA: '38, 143, 255', rgbB: '76, 229, 218', rgbC: '91, 125, 255',
    rgbPanel: '8, 24, 46', rgbDeep: '3, 10, 21',
  },
  {
    id: 'aurora', name: '极光青', en: 'AURORA',
    base: '#031513', baseEnd: '#0A2D2B', accent: '#10C7A6', accent2: '#6CF3D0', glow: '#8AF8E0',
    rgbA: '16, 199, 166', rgbB: '108, 243, 208', rgbC: '38, 142, 200',
    rgbPanel: '7, 35, 34', rgbDeep: '4, 19, 19',
  },
  {
    id: 'nebula', name: '星云紫', en: 'NEBULA',
    base: '#0A071C', baseEnd: '#1B1544', accent: '#6962FF', accent2: '#BD72FF', glow: '#D09AFF',
    rgbA: '105, 98, 255', rgbB: '189, 114, 255', rgbC: '76, 153, 255',
    rgbPanel: '22, 17, 48', rgbDeep: '11, 8, 27',
  },
  {
    id: 'fog', name: '雾海蓝', en: 'FOG',
    base: '#07131E', baseEnd: '#132B3D', accent: '#6CA9D5', accent2: '#C1DDF0', glow: '#D6ECFA',
    rgbA: '108, 169, 213', rgbB: '193, 221, 240', rgbC: '106, 142, 170',
    rgbPanel: '16, 34, 51', rgbDeep: '7, 18, 29',
  },
  {
    id: 'ember', name: '暮光金', en: 'EMBER',
    base: '#0D0B16', baseEnd: '#251B22', accent: '#FF9E44', accent2: '#FFD16D', glow: '#FFE2A0',
    rgbA: '255, 158, 68', rgbB: '255, 209, 109', rgbC: '184, 92, 95',
    rgbPanel: '29, 23, 35', rgbDeep: '13, 11, 22',
  },
  {
    id: 'crimson', name: '落霞红', en: 'CRIMSON',
    base: '#110917', baseEnd: '#2B1630', accent: '#FF5F96', accent2: '#FF9A80', glow: '#FFB8A5',
    rgbA: '255, 95, 150', rgbB: '255, 154, 128', rgbC: '149, 110, 255',
    rgbPanel: '34, 18, 45', rgbDeep: '17, 9, 23',
  },
];

function clampOpacity(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return DEFAULT_OPACITY;
  return Math.round(Math.min(MAX_OPACITY, Math.max(MIN_OPACITY, number)));
}

function normalizeSettings(value) {
  const raw = value && typeof value === 'object' ? value : {};
  const preset = PRESETS.some(item => item.id === raw.preset) ? raw.preset : DEFAULT_PRESET;
  return { preset, opacity: clampOpacity(raw.opacity === undefined ? DEFAULT_OPACITY : raw.opacity) };
}

function readSettings() {
  try {
    const storage = window.localStorage;
    const raw = storage.getItem(STORAGE_KEY) ?? storage.getItem(LEGACY_STORAGE_KEY);
    return normalizeSettings(JSON.parse(raw || 'null'));
  } catch {
    return normalizeSettings(null);
  }
}

function saveSettings(settings) {
  try {
    const storage = window.localStorage;
    storage.setItem(STORAGE_KEY, JSON.stringify(settings));
    storage.removeItem(LEGACY_STORAGE_KEY);
  } catch {
    // A locked-down webview may reject storage; appearance still works for this session.
  }
}

function parseRgb(rgb) {
  return rgb.split(',').map(part => Number(part.trim()));
}

function mixRgb(rgb, toward, amount) {
  return parseRgb(rgb).map(channel => Math.round(channel + (toward - channel) * amount)).join(', ');
}

function rgba(rgb, alpha) {
  return `rgba(${rgb}, ${alpha})`;
}

function themeId(presetId) {
  return THEME_PREFIX + presetId;
}

/*
 * Native semantic tokens keep DSH's own controls, menus, tooltips and
 * markdown readable. Material effects (blur/rims/layering) are applied by
 * CSS_SOURCE, which is removed together with these themes on dispose.
 */
function themeTokens(p) {
  const a = p.rgbA;
  const b = p.rgbB;
  const panel = p.rgbPanel;
  const deep = p.rgbDeep;
  const raised = mixRgb(panel, 255, 0.07);
  const raised2 = mixRgb(panel, 255, 0.12);
  return {
    '--dsw-alias-bg-base': rgba(deep, 0.48),
    '--dsw-alias-bg-layer-1': `rgb(${panel})`,
    '--dsw-alias-bg-layer-2': `rgb(${raised})`,
    '--dsw-alias-bg-layer-3': `rgb(${raised2})`,
    '--dsw-alias-bg-overlay': `rgb(${mixRgb(panel, 255, 0.035)})`,
    '--dsw-alias-bg-module-platform': `rgb(${panel})`,
    '--dsw-alias-bg-mask-1': 'rgba(1, 6, 15, 0.58)',
    '--dsw-alias-bg-mask-2': 'rgba(1, 6, 15, 0.26)',
    '--dsw-alias-bg-mask-3': 'rgba(1, 6, 15, 0.52)',
    '--dsw-alias-bg-mask-drop': rgba(deep, 0.76),
    '--dsw-alias-bg-multi-select': `rgb(${panel})`,
    '--dsw-alias-bg-skeleton': 'rgba(160, 205, 255, 0.08)',
    '--dsw-alias-appearance-selected-fill': rgba(b, 0.2),
    '--dsw-alias-appearance-selected-border': p.accent2,
    '--dsw-alias-border-inverted': 'rgba(208, 232, 255, 0.08)',
    '--dsw-alias-border-inverted2': 'rgba(208, 232, 255, 0.1)',
    '--dsw-alias-border-l1': 'rgba(170, 216, 255, 0.09)',
    '--dsw-alias-border-l2': 'rgba(170, 216, 255, 0.14)',
    '--dsw-alias-border-l2-darkmode-thin': 'rgba(170, 216, 255, 0.08)',
    '--dsw-alias-border-l3': 'rgba(180, 224, 255, 0.19)',
    '--dsw-alias-border-l4': 'rgba(190, 228, 255, 0.27)',
    '--dsw-alias-border-selected': p.accent2,
    '--dsw-alias-brand-primary': '#F1F7FF',
    '--dsw-alias-brand-primary-invert': deep,
    '--dsw-alias-brand-text': '#F1F7FF',
    '--dsw-alias-button-contrast-fill': '#F1F7FF',
    '--dsw-alias-button-elevated-fill': rgba(mixRgb(panel, 255, 0.06), 0.72),
    '--dsw-alias-button-floating-fill': rgba(raised, 0.9),
    '--dsw-alias-button-floating-hover': rgba(raised2, 0.96),
    '--dsw-alias-button-ghost-active-border': rgba(b, 0.46),
    '--dsw-alias-button-ghost-active-fill': rgba(a, 0.18),
    '--dsw-alias-button-ghost-active-hover': rgba(a, 0.28),
    '--dsw-alias-button-info-fill': p.accent,
    '--dsw-alias-button-info-hover': p.accent2,
    '--dsw-alias-button-primary-fill': p.accent,
    '--dsw-alias-button-primary-hover': p.accent2,
    '--dsw-alias-button-primary-dimmed': rgba(a, 0.3),
    '--dsw-alias-card-fill': rgba(raised, 0.78),
    '--dsw-alias-card-fill-hover': rgba(raised2, 0.9),
    '--dsw-alias-card-tile-fill': 'rgba(214, 236, 255, 0.055)',
    '--dsw-alias-hovercard-bg': `rgb(${panel})`,
    '--dsw-alias-hovercard-label-primary': '#F1F7FF',
    '--dsw-alias-hovercard-label-secondary': '#C1D6EC',
    '--dsw-alias-hovercard-label-tertiary': '#94B0CF',
    '--dsw-alias-interactive-bg-active': rgba(b, 0.2),
    '--dsw-alias-interactive-bg-hover': rgba(b, 0.085),
    '--dsw-alias-interactive-bg-hover-accent': rgba(b, 0.2),
    '--dsw-alias-interactive-bg-hover-solid': `rgb(${raised2})`,
    '--dsw-alias-label-caption': '#718FAF',
    '--dsw-alias-label-primary': '#F1F7FF',
    '--dsw-alias-label-primary-bluish': '#E7F2FF',
    '--dsw-alias-label-primary-dimmed': '#D8E8F8',
    '--dsw-alias-label-primary-foreground': deep,
    '--dsw-alias-label-primary-inverted': `rgb(${panel})`,
    '--dsw-alias-label-on-color': '#041426',
    '--dsw-alias-label-secondary': '#B9CFE6',
    '--dsw-alias-label-tertiary': '#8EACCA',
    '--dsw-alias-link': p.accent2,
    '--dsw-alias-menu-icon': '#D6E7F8',
    '--dsw-alias-markdown-citation': rgba(b, 0.16),
    '--dsw-alias-markdown-code-block': rgba(deep, 0.72),
    '--dsw-alias-markdown-code-block-banner': rgba(mixRgb(panel, 255, 0.035), 0.8),
    '--dsw-alias-markdown-code-segment-selected': rgba(a, 0.24),
    '--dsw-alias-markdown-code-segment-unselected': rgba(deep, 0.28),
    '--dsw-alias-markdown-inline-code': rgba(a, 0.16),
    '--dsw-alias-markdown-placeholder': `rgb(${panel})`,
    '--dsw-alias-markdown-tag': rgba(b, 0.15),
    '--dsw-alias-scrollbar-bg-l1': rgba(b, 0.14),
    '--dsw-alias-scrollbar-bg-l2': rgba(b, 0.22),
    '--dsw-alias-scrollbar-hover-l1': rgba(b, 0.25),
    '--dsw-alias-scrollbar-hover-l2': rgba(b, 0.36),
    '--dsw-alias-state-business-primary': p.glow,
    '--dsw-alias-state-business-tertiary': rgba(a, 0.36),
    '--dsw-alias-state-idle-primary': rgba(b, 0.32),
    '--dsw-alias-switch-thumb': '#E7F4FF',
    '--dsw-alias-toast-action': p.glow,
    '--dsw-alias-toast-bg': rgba(panel, 0.96),
    '--dsw-alias-toast-label': '#F1F7FF',
    '--dsw-alias-tooltip-bg': rgba(mixRgb(panel, 255, 0.025), 0.96),
    '--dsw-alias-tooltip-key-bg': 'rgba(185, 222, 255, 0.13)',
    '--dsw-alias-tooltip-label': '#F1F7FF',
    '--dsw-alias-turn-trigger-bg': rgba(b, 0.075),
    '--dsw-alias-turn-trigger-bg-hover': rgba(b, 0.15),
    '--dsw-specific-bubble': rgba(a, 0.22),
    '--dsw-specific-bubble-highlight': rgba(b, 0.17),
    '--dsw-specific-file-upload-track': 'rgba(1, 7, 16, 0.3)',
    '--dsw-specific-guide-hero': rgba(a, 0.14),
    '--dsw-specific-input-major': rgba(panel, 0.68),
    '--dsw-specific-menu': rgba(mixRgb(panel, 255, 0.035), 0.93),
    '--dsw-specific-selector': 'rgba(205, 230, 255, 0.075)',
    '--dsw-specific-sidebar-fill': rgba(deep, 0.68),
    '--dsw-specific-sidebar-nav-item-active': rgba(a, 0.18),
    '--dsw-specific-sidebar-nav-item-active-accent': rgba(b, 0.27),
    '--dsw-specific-tip': rgba(a, 0.18),
  };
}

function DropMark() {
  return h('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false' },
    h('defs', null,
      h('linearGradient', { id: 'ag-drop-gradient', x1: '5', y1: '2.8', x2: '19', y2: '21', gradientUnits: 'userSpaceOnUse' },
        h('stop', { offset: '0', stopColor: 'var(--ag-accent-2)' }),
        h('stop', { offset: '0.55', stopColor: 'var(--ag-glow)' }),
        h('stop', { offset: '1', stopColor: 'var(--ag-accent)' }),
      ),
    ),
    h('path', {
      d: 'M12 2.6C12 2.6 5.1 10 5.1 15a6.9 6.9 0 0 0 13.8 0C18.9 10 12 2.6 12 2.6Z',
      fill: 'url(#ag-drop-gradient)',
    }),
    h('path', {
      d: 'M8.75 14.85c.06 1.65.98 2.75 2.5 3.05',
      fill: 'none', stroke: 'rgba(255,255,255,.76)', strokeWidth: '1.25', strokeLinecap: 'round',
    }),
  );
}

function HalfDropIcon() {
  return h('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true', focusable: 'false' },
    h('circle', { cx: '8', cy: '8', r: '5.6', fill: 'none', stroke: 'currentColor', strokeWidth: '1.35' }),
    h('path', { d: 'M8 2.4a5.6 5.6 0 0 1 0 11.2Z', fill: 'currentColor' }),
  );
}

function ChevronIcon() {
  return h('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true', focusable: 'false' },
    h('path', { d: 'm3.8 6 4.2 4.2L12.2 6', fill: 'none', stroke: 'currentColor', strokeWidth: '1.55', strokeLinecap: 'round', strokeLinejoin: 'round' }),
  );
}

function CheckIcon() {
  return h('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true', focusable: 'false' },
    h('path', { d: 'm3.3 8.4 3.05 3.05L12.7 4.8', fill: 'none', stroke: 'currentColor', strokeWidth: '1.9', strokeLinecap: 'round', strokeLinejoin: 'round' }),
  );
}

function ResetIcon() {
  return h('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true', focusable: 'false' },
    h('path', { d: 'M3.25 6.25A5.1 5.1 0 1 1 3.75 10', fill: 'none', stroke: 'currentColor', strokeWidth: '1.35', strokeLinecap: 'round' }),
    h('path', { d: 'M3.1 3.3v3.15h3.15', fill: 'none', stroke: 'currentColor', strokeWidth: '1.35', strokeLinecap: 'round', strokeLinejoin: 'round' }),
  );
}

function Toolbar({ controller }) {
  const settings = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState);
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const capsuleRef = useRef(null);
  const preset = PRESETS.find(item => item.id === settings.preset) || PRESETS[0];
  const opacity = settings.opacity;
  const fill = `${((opacity - MIN_OPACITY) / (MAX_OPACITY - MIN_OPACITY)) * 100}%`;
  const atDefault = settings.preset === DEFAULT_PRESET && opacity === DEFAULT_OPACITY;

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = event => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    };
    const onKeyDown = event => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      setOpen(false);
      if (capsuleRef.current) capsuleRef.current.focus();
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('keydown', onKeyDown, true);
    };
  }, [open]);

  const toolbar = h('div', { className: 'ag-root', ref: rootRef, 'data-open': open ? 'true' : 'false' },
    h('button', {
      type: 'button',
      ref: capsuleRef,
      className: 'ag-capsule',
      'aria-expanded': open,
      'aria-haspopup': 'dialog',
      'aria-controls': PANEL_ID,
      'aria-label': `外观设置：${preset.name}，玻璃不透明度 ${opacity}%`,
      title: '渊光 · 外观设置',
      onClick: () => setOpen(value => !value),
    },
    h('span', { className: 'ag-mark' }, h(DropMark)),
    h('span', { className: 'ag-caption' }, '外观'),
    h('span', { className: 'ag-dot', 'aria-hidden': 'true' }, '·'),
    h('span', { className: 'ag-current' }, preset.name),
    h('span', { className: 'ag-divider', 'aria-hidden': 'true' }),
    h('span', { className: 'ag-opacity-icon' }, h(HalfDropIcon)),
    h('span', { className: 'ag-value' }, `${opacity}%`),
    h('span', { className: 'ag-chevron' }, h(ChevronIcon)),
    ),
    open ? h('div', {
      className: 'ag-panel',
      id: PANEL_ID,
      role: 'dialog',
      'aria-labelledby': 'ag-panel-title',
    },
    h('div', { className: 'ag-panel-head' },
      h('div', null,
        h('span', { className: 'ag-eyebrow' }, 'AURORA GLASS'),
        h('h2', { className: 'ag-title', id: 'ag-panel-title' }, '光感调节'),
      ),
      h('button', {
        type: 'button',
        className: 'ag-reset',
        disabled: atDefault,
        title: '恢复深渊蓝与默认不透明度',
        onClick: controller.reset,
      }, h(ResetIcon), h('span', null, '重置')),
    ),
    h('div', { className: 'ag-field' },
      h('div', { className: 'ag-field-head' },
        h('span', { className: 'ag-label', id: 'ag-colors-label' }, '颜色主题'),
        h('span', { className: 'ag-field-note' }, '即时生效'),
      ),
      h('div', { className: 'ag-swatches', role: 'group', 'aria-labelledby': 'ag-colors-label' },
        PRESETS.map(item => {
          const active = item.id === settings.preset;
          return h('button', {
            key: item.id,
            type: 'button',
            className: 'ag-swatch',
            'data-active': active ? 'true' : 'false',
            'aria-pressed': active,
            title: `${item.name} · ${item.en}`,
            style: {
              '--ag-swatch-base': item.base,
              '--ag-swatch-end': item.baseEnd,
              '--ag-swatch-a': item.accent,
              '--ag-swatch-b': item.accent2,
            },
            onClick: () => controller.setPreset(item.id),
          },
          h('span', { className: 'ag-swatch-name' }, item.name),
          h('span', { className: 'ag-swatch-en' }, item.en),
          h('span', { className: 'ag-swatch-check', 'aria-hidden': 'true' }, h(CheckIcon)),
          );
        }),
      ),
    ),
    h('div', { className: 'ag-field ag-opacity-field' },
      h('div', { className: 'ag-field-head' },
        h('label', { className: 'ag-label', htmlFor: SLIDER_ID }, '玻璃不透明度'),
        h('output', { className: 'ag-percent', htmlFor: SLIDER_ID }, `${opacity}%`),
      ),
      h('input', {
        id: SLIDER_ID,
        className: 'ag-range',
        type: 'range',
        min: MIN_OPACITY,
        max: MAX_OPACITY,
        step: 1,
        value: opacity,
        style: { '--ag-fill': fill },
        'aria-valuetext': `${opacity}%`,
        onChange: event => controller.setOpacity(Number(event.currentTarget.value)),
      }),
      h('div', { className: 'ag-scale', 'aria-hidden': 'true' },
        h('span', null, '更通透 ', h('b', null, `${MIN_OPACITY}%`)),
        h('span', null, h('b', null, `${MAX_OPACITY}%`), ' 更沉稳'),
      ),
    ),
    ) : null,
  );
  // shell.overlay is intentionally capped below DSH's own elevated surfaces
  // (drawer, fullscreen right sidebar, floating panels). Portalling the whole
  // toolbar to <body> lets its own stacking tier sit above those surfaces
  // without ever putting our popover above official menus, tooltips or modals.
  return createPortal(toolbar, document.body);
}

function apply(ctx) {
  ctx.effect(() => {
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.dataset.dshAuroraGlass = 'styles';
    style.textContent = CSS_SOURCE;
    document.head.appendChild(style);

    const previous = ctx.theme.getTheme();
    // A hot reload can leave one of our own ids as the preference. Never restore
    // that id after withdrawing the themes; fall back to DSH's own default.
    const restorePreference = typeof previous.preference === 'string' && !previous.preference.startsWith(THEME_PREFIX)
      ? previous.preference
      : 'system';
    const unregister = PRESETS.map(item => ctx.theme.register({
      id: themeId(item.id),
      colorScheme: 'dark',
      tokens: themeTokens(item),
    }));

    let settings = readSettings();
    saveSettings(settings);
    const subscribers = new Set();
    let disposed = false;
    let syncing = false;
    let reassertQueued = false;

    const paint = () => {
      const body = document.body;
      body.dataset.dshAurora = 'active';
      body.dataset.agPreset = settings.preset;
      body.style.setProperty('--ag-opacity', String(settings.opacity / 100));
      syncing = true;
      try {
        ctx.theme.setTheme(themeId(settings.preset));
      } finally {
        syncing = false;
      }
    };
    // DSH's own Appearance row (and anything else calling theme.setTheme) can
    // replace an in-memory custom theme. While this plugin is active, its
    // material layer and palette must never be left paired with a stock theme.
    // Re-assert after the current notification so the last published snapshot
    // and the tokens written to <body> both belong to the chosen preset.
    const reassertTheme = () => {
      if (disposed || syncing) return;
      syncing = true;
      try {
        if (ctx.theme.getTheme().preference !== themeId(settings.preset)) {
          ctx.theme.setTheme(themeId(settings.preset));
        }
      } catch {
        // During client teardown the registry may disappear before this effect.
      } finally {
        syncing = false;
      }
    };
    const watchTheme = () => {
      if (disposed || syncing || reassertQueued) return;
      reassertQueued = true;
      queueMicrotask(() => {
        reassertQueued = false;
        reassertTheme();
      });
    };
    let stopWatchingTheme = () => {};
    if (typeof ctx.on === 'function') {
      try {
        const stop = ctx.on('theme/change', watchTheme);
        if (typeof stop === 'function') stopWatchingTheme = stop;
      } catch {
        // Older hosts without the event still get the initial paint and controls.
      }
    }
    const emit = () => {
      for (const listener of [...subscribers]) listener();
    };
    const commit = (next, repaintTheme) => {
      settings = next;
      if (repaintTheme) paint();
      else document.body.style.setProperty('--ag-opacity', String(settings.opacity / 100));
      saveSettings(settings);
      emit();
    };

    const controller = {
      getState: () => settings,
      subscribe(listener) {
        subscribers.add(listener);
        return () => subscribers.delete(listener);
      },
      setPreset(presetId) {
        if (disposed || settings.preset === presetId || !PRESETS.some(item => item.id === presetId)) return;
        commit({ ...settings, preset: presetId }, true);
      },
      setOpacity(value) {
        if (disposed) return;
        const opacity = clampOpacity(value);
        if (opacity === settings.opacity) return;
        commit({ ...settings, opacity }, false);
      },
      reset() {
        if (disposed || (settings.preset === DEFAULT_PRESET && settings.opacity === DEFAULT_OPACITY)) return;
        commit({ preset: DEFAULT_PRESET, opacity: DEFAULT_OPACITY }, true);
      },
    };

    paint();

    const disposeSlot = ctx.slots.inject('shell.overlay', () => ctx.slots.register({
      name: 'shell.overlay',
      id: 'ui-aurora-glass-toolbar',
      order: 60,
    }, function AuroraGlassToolbar() {
      return h(Toolbar, { controller });
    }));

    return () => {
      disposed = true;
      subscribers.clear();
      stopWatchingTheme();
      if (typeof disposeSlot === 'function') disposeSlot();

      // Restore the user's own preference before withdrawing the registered themes.
      try {
        if (ctx.theme.getTheme().active.id.startsWith(THEME_PREFIX)) ctx.theme.setTheme(restorePreference);
      } catch {
        try { ctx.theme.setTheme('dark'); } catch { /* registry already torn down */ }
      }
      for (const unregisterOne of [...unregister].reverse()) {
        try { unregisterOne(); } catch { /* best effort while the client unloads */ }
      }

      const body = document.body;
      body.style.removeProperty('--ag-opacity');
      delete body.dataset.agPreset;
      delete body.dataset.dshAurora;
      style.remove();
    };
  }, 'dsh-aurora-glass: theme, material styles, toolbar and persistence');
}

return { inject: ['slots', 'theme'], apply };
