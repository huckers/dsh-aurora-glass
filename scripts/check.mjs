import { readFile, stat } from 'node:fs/promises';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const expect = (condition, message) => { if (!condition) failures.push(message); };
const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const bundle = await readFile(path.join(root, 'client.js'), 'utf8');
const host = await readFile(path.join(root, 'index.js'), 'utf8');
const css = await readFile(path.join(root, 'src/client/styles.css'), 'utf8');
const patch = await readFile(path.join(root, 'cordis.patch.yml'), 'utf8');
const license = await readFile(path.join(root, 'LICENSE'), 'utf8');

for (const locale of ['zh', 'en']) {
  const data = JSON.parse(await readFile(path.join(root, 'locale', `${locale}.json`), 'utf8'));
  expect(data.meta?.title && data.meta?.description, `locale/${locale}.json meta is incomplete`);
}
for (const file of ['README.md', 'LICENSE', 'cordis.patch.yml', 'icon.svg', 'index.js', 'client.js']) {
  try { await stat(path.join(root, file)); } catch { failures.push(`missing package file ${file}`); }
}
expect(pkg.name === 'dsh-aurora-glass', 'package name is not the published dsh-aurora-glass identity');
expect(pkg.private !== true && pkg.publishConfig?.access !== 'restricted', 'package metadata still marks the release as private');
expect(pkg.version === '1.0.0' && pkg.license === 'MIT', 'package version or license is unexpected');
expect(pkg.description.includes('渊光 Aurora Glass') && pkg.description.includes('DeepSeek Harness'), 'package description does not identify the brand and target host');
expect(pkg.description === pkg.description.trim(), 'package description has surrounding whitespace');
expect(license.includes('MIT License') && /Copyright \(c\) 2026 hucker/.test(license), 'LICENSE is not the project MIT license');
expect(pkg.author?.name === 'hucker' && pkg.author?.url === 'https://github.com/huckers', 'package author does not match the repository owner');
expect(pkg.homepage === 'https://github.com/huckers/dsh-aurora-glass#readme', 'package homepage does not point to the GitHub README');
expect(pkg.repository?.url === 'git+https://github.com/huckers/dsh-aurora-glass.git' && pkg.bugs?.url === 'https://github.com/huckers/dsh-aurora-glass/issues', 'repository or issues metadata is not canonical');
expect(pkg.keywords.includes('deepseek-harness') && pkg.keywords.includes('dsh-plugin') && pkg.keywords.includes('ui-theme'), 'package discovery keywords are incomplete');
expect(pkg.engines?.dsh === '^0.3.0-rc.3', 'engines.dsh does not start at the verified DSH runtime version');
expect(pkg.dsh?.bundle?.patch === './cordis.patch.yml', 'package.json is missing the bundle patch');
expect(patch.includes('- id: dsh-aurora-glass') && patch.includes("name: 'dsh-aurora-glass'"), 'cordis patch does not insert the published bundle id');
expect(pkg.exports['./client'] === './client.js', 'package.json does not export ./client');
expect(pkg.files.includes('client.js') && pkg.files.includes('icon.svg') && pkg.files.includes('LICENSE'), 'package.json files misses runtime or legal assets');
expect(/export function apply/.test(host), 'index.js does not export apply');
const icon = await stat(path.join(root, 'icon.svg'));
expect(icon.size > 0 && icon.size <= 256 * 1024, 'icon.svg has an invalid size');

for (const name of ['client.js', 'index.js']) {
  try { new vm.SourceTextModule(await readFile(path.join(root, name), 'utf8')); }
  catch (error) { if (error.name === 'SyntaxError') failures.push(`${name}: ${error.message}`); }
}

// ----- A small DOM/theme host used to exercise the real bundled factory. -----
const STORAGE_KEY = 'dsh-aurora-glass.settings.v1';
const LEGACY_STORAGE_KEY = 'dsh-ui-aurora-glass.settings.v1';
const memoryStorage = (initial = {}) => {
  const data = new Map(Object.entries(initial));
  return {
    getItem: key => data.has(key) ? data.get(key) : null,
    setItem: (key, value) => { data.set(key, String(value)); },
    removeItem: key => { data.delete(key); },
    snapshot: () => Object.fromEntries(data),
  };
};

class ThemeRegistry {
  constructor(preference = 'dark') {
    this.preference = preference;
    this.listeners = new Set();
    this.themes = new Map([
      ['light', { id: 'light', colorScheme: 'light', tokens: {} }],
      ['dark', { id: 'dark', colorScheme: 'dark', tokens: {} }],
    ]);
  }
  getTheme() {
    return {
      preference: this.preference,
      active: this.themes.get(this.preference) || { id: this.preference, colorScheme: 'dark', tokens: {} },
      themes: [...this.themes.values()],
    };
  }
  register(definition) {
    if (definition.id === 'system' || this.themes.has(definition.id)) throw new Error(`duplicate theme ${definition.id}`);
    this.themes.set(definition.id, Object.freeze({ ...definition, icons: definition.icons || {} }));
    return () => {
      if (!this.themes.delete(definition.id)) return;
      if (this.preference === definition.id) this.setTheme('system');
    };
  }
  setTheme(id) {
    if (id !== 'system' && !this.themes.has(id)) throw new Error(`unknown theme ${id}`);
    if (this.preference === id) return;
    this.preference = id;
    for (const listener of [...this.listeners]) listener(this.getTheme());
  }
  on(event, listener) {
    if (event !== 'theme/change') throw new Error(`unknown event ${event}`);
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  emit() { for (const listener of [...this.listeners]) listener(this.getTheme()); }
}

const makeDocument = storage => {
  const elements = [];
  return {
    elements,
    body: {
      dataset: {},
      style: {
        values: new Map(),
        setProperty(key, value) { this.values.set(key, String(value)); },
        removeProperty(key) { this.values.delete(key); },
        getPropertyValue(key) { return this.values.get(key) || ''; },
      },
    },
    head: { appendChild(element) { elements.push(element); } },
    createElement(tag) {
      const element = {
        tag, id: '', textContent: '', dataset: {}, removed: false,
        remove() { this.removed = true; },
      };
      return element;
    },
  };
};

// The toolbar's hook body is not rendered here; its wrapper exposes the live
// controller, which lets these tests drive the same state transitions as UI.
const reactStub = {
  createElement(type, props, ...children) { return { type, props: { ...(props || {}), children } }; },
  useState() { throw new Error('check.mjs must not render hooks'); },
  useEffect() {},
  useRef() { return { current: null }; },
  useSyncExternalStore() { throw new Error('check.mjs must not render hooks'); },
};
const reactDomStub = {
  createPortal(node, target) { return { __portal: true, node, target }; },
};

let loaded;
const sandbox = {
  window: { __ModuleLoader__: { load(definition) { loaded = definition; } } },
  console, setTimeout, clearTimeout, queueMicrotask,
};
let reactFactoryError;
try { vm.runInNewContext(bundle, sandbox, { filename: 'client.js' }); }
catch (error) { failures.push(`client.js does not evaluate: ${error.message}`); }
expect(loaded?.id === pkg.name, 'bundle registers under the wrong id');
let plugin;
try {
  plugin = loaded.factory(id => {
    if (id === 'react') return reactStub;
    if (id === 'react-dom') return reactDomStub;
    throw new Error(`unexpected require ${id}`);
  });
}
catch (error) { reactFactoryError = error; failures.push(`client factory failed: ${error.message}`); }
expect(plugin?.inject?.includes('slots') && plugin.inject.includes('theme'), 'client plugin does not inject slots + theme');
expect(typeof plugin?.apply === 'function', 'client plugin has no apply');
expect(bundle.includes('createPortal') && bundle.includes("require('react-dom')"), 'client runtime does not portal its toolbar through react-dom');
expect(css.includes('body[data-dsh-aurora="active"]') && css.includes('backdrop-filter'), 'stylesheet is missing the themed material layer');
expect((css.match(/\{/g) || []).length === (css.match(/\}/g) || []).length, 'stylesheet braces are unbalanced');

const boot = (registry, storage, withEvents = true) => {
  const document = makeDocument(storage);
  Object.assign(sandbox, { document, queueMicrotask });
  sandbox.window.localStorage = storage;
  const registrations = [];
  let cleanup;
  const ctx = {
    theme: registry,
    effect(effect) { cleanup = effect(); return cleanup; },
    slots: {
      inject(name, factory) {
        const registration = factory();
        registrations.push({ name, registration, disposed: false });
        return () => { registrations[registrations.length - 1].disposed = true; };
      },
      register(definition, component) {
        return { definition, component, dispose() { this.disposed = true; } };
      },
    },
  };
  if (withEvents) ctx.on = (event, listener) => registry.on(event, listener);
  plugin.apply(ctx);
  return { document, registrations, cleanup: () => cleanup() };
};

const tick = () => Promise.resolve();

if (plugin && !reactFactoryError) {
  try {
    const storage = memoryStorage();
    const registry = new ThemeRegistry('dark');
    const app = boot(registry, storage);
    const { body } = app.document;
    const style = app.document.elements[0];
    const registration = app.registrations[0];
    expect(style?.id === 'dsh-aurora-glass-styles' && !style.removed, 'stylesheet element was not mounted');
    expect(body.dataset.dshAurora === 'active' && body.dataset.agPreset === 'abyss', 'defaults are not active + abyss');
    expect(body.style.getPropertyValue('--ag-opacity') === '0.68', 'default glass opacity is not 0.68');
    expect(registry.preference === 'aurora-glass-abyss', 'default did not select aurora-glass-abyss');
    expect(registry.themes.size === 8, 'six custom themes were not registered');
    expect(registration?.name === 'shell.overlay' && !registration.disposed && registration.registration.definition.id === 'ui-aurora-glass-toolbar', 'toolbar was not registered in shell.overlay');
    const toolbar = registration.registration.component();
    const controller = toolbar.props.controller;
    expect(typeof controller?.setPreset === 'function' && typeof controller.setOpacity === 'function', 'toolbar did not receive the appearance controller');

    // A stock theme selected elsewhere must not stay paired with our glass layer.
    registry.setTheme('light');
    await tick();
    expect(registry.preference === 'aurora-glass-abyss', 'external stock selection was not reconciled');
    expect(app.document.body.dataset.dshAurora === 'active', 'material layer dropped after external theme change');

    for (const preset of ['abyss', 'aurora', 'nebula', 'fog', 'ember', 'crimson']) {
      controller.setPreset(preset);
      expect(body.dataset.agPreset === preset, `preset ${preset} did not reach the body`);
      expect(registry.preference === `aurora-glass-${preset}`, `preset ${preset} did not select its native theme`);
      const tokens = registry.themes.get(`aurora-glass-${preset}`)?.tokens || {};
      const accent = tokens['--dsw-alias-button-primary-fill'];
      const accent2 = tokens['--dsw-alias-button-primary-hover'];
      expect(typeof accent === 'string' && /^#[0-9A-F]{6}$/i.test(accent), `${preset} has no valid accent token`);
      expect(typeof accent2 === 'string' && /^#[0-9A-F]{6}$/i.test(accent2), `${preset} has no valid secondary accent token`);
      const block = css.match(new RegExp(`\\[data-ag-preset="${preset}"\\]\\s*\\{([^}]+)\\}`))?.[1] || '';
      expect(block.includes(`--ag-accent: ${accent};`), `${preset} CSS accent disagrees with its native token`);
      expect(block.includes(`--ag-accent-2: ${accent2};`), `${preset} CSS secondary accent disagrees with its native token`);
      if (preset !== 'abyss') expect(JSON.parse(storage.getItem(STORAGE_KEY)).preset === preset, `${preset} was not persisted`);
    }

    controller.setOpacity(41.6);
    expect(body.style.getPropertyValue('--ag-opacity') === '0.42', 'opacity was not rounded to a whole percentage');
    expect(JSON.parse(storage.getItem(STORAGE_KEY)).opacity === 42, 'opacity was not persisted');
    controller.setOpacity(1);
    expect(body.style.getPropertyValue('--ag-opacity') === '0.4', 'opacity was not clamped to 40%');
    controller.setOpacity(200);
    expect(body.style.getPropertyValue('--ag-opacity') === '0.9', 'opacity was not clamped to 90%');
    controller.setOpacity(55);
    controller.setPreset('fog');
    expect(registry.preference === 'aurora-glass-fog', 'changing opacity diverted the active theme');
    controller.setOpacity('not-a-number');
    expect(body.style.getPropertyValue('--ag-opacity') === '0.68', 'invalid opacity did not fall back to 68%');
    controller.setOpacity(55);
    controller.reset();
    expect(body.dataset.agPreset === 'abyss' && body.style.getPropertyValue('--ag-opacity') === '0.68', 'reset did not return to abyss + 68%');
    expect(JSON.parse(storage.getItem(STORAGE_KEY)).preset === 'abyss', 'reset was not persisted');

    controller.setPreset('fog');
    controller.setOpacity(55);
    app.cleanup();
    expect(style.removed && app.document.elements.length === 1, 'dispose did not remove our stylesheet');
    expect(registration.disposed, 'dispose did not withdraw the overlay toolbar');
    expect(body.dataset.dshAurora === undefined && body.dataset.agPreset === undefined, 'dispose left body markers behind');
    expect(body.style.getPropertyValue('--ag-opacity') === '', 'dispose left the opacity variable behind');
    expect(registry.preference === 'dark', 'dispose did not restore the earlier stock theme');
    expect([...registry.themes.keys()].join(',') === 'light,dark', 'dispose did not unregister the custom themes');

    // A fresh mount restores the saved look and still restores its own stock baseline.
    const registry2 = new ThemeRegistry('light');
    const app2 = boot(registry2, storage);
    expect(app2.document.body.dataset.agPreset === 'fog' && app2.document.body.style.getPropertyValue('--ag-opacity') === '0.55', 'saved appearance was not restored on mount');
    expect(registry2.preference === 'aurora-glass-fog', 'restored appearance did not select its theme');
    app2.cleanup();
    expect(registry2.preference === 'light', 'second dispose did not restore light');

    // Corrupt storage must never prevent the plugin from mounting.
    const corrupt = memoryStorage({ [STORAGE_KEY]: '{broken' });
    const registry3 = new ThemeRegistry('dark');
    const app3 = boot(registry3, corrupt);
    expect(app3.document.body.dataset.agPreset === 'abyss' && app3.document.body.style.getPropertyValue('--ag-opacity') === '0.68', 'corrupt storage did not fall back to abyss + 68%');
    app3.cleanup();

    // Without the optional event API the plugin still paints and cleans up.
    const registry4 = new ThemeRegistry('dark');
    const app4 = boot(registry4, memoryStorage(), false);
    expect(registry4.preference === 'aurora-glass-abyss', 'host without theme/change did not receive the initial paint');
    app4.cleanup();
    expect(registry4.preference === 'dark', 'host without theme/change was not restored');

    // Existing v1 choices from the former @local working name survive the rename.
    const migrated = memoryStorage({ [LEGACY_STORAGE_KEY]: JSON.stringify({ preset: 'nebula', opacity: 52 }) });
    const registry5 = new ThemeRegistry('dark');
    const app5 = boot(registry5, migrated);
    expect(app5.document.body.dataset.agPreset === 'nebula' && app5.document.body.style.getPropertyValue('--ag-opacity') === '0.52', 'legacy appearance was not restored after the package rename');
    expect(registry5.preference === 'aurora-glass-nebula', 'legacy appearance did not select its theme');
    expect(migrated.getItem(LEGACY_STORAGE_KEY) === null && JSON.parse(migrated.getItem(STORAGE_KEY)).preset === 'nebula', 'legacy appearance was not migrated to the canonical storage key');
    app5.cleanup();
    expect(registry5.preference === 'dark', 'legacy-migrated appearance did not restore its stock baseline');
  } catch (error) {
    failures.push(`runtime check threw: ${error.stack || error.message}`);
  }
}

// ----- Structural guards for selectors that must match DSH's real DOM. -----
expect(!/\[class\*="_card"\]:has\(> \[class\*="_input"\]\)/.test(css), 'stylesheet contains the obsolete composer-card selector');
expect(!css.includes('[class*="_composerDock"]'), 'stylesheet refers to a composerDock class that DSH does not render');
expect(css.includes('[data-composer-card] [class$="_primary"]'), 'composer send button is not scoped to the real composer card');
expect(css.includes('[data-composer-dock]'), 'composer dock selector does not target data-composer-dock');
expect(css.includes('html[data-windows-titlebar] body[data-dsh-aurora="active"]'), 'Windows titlebar selector does not match the root marker');
expect(css.includes('var(--dsh-windows-titlebar-height, 0px)'), 'toolbar ignores the Windows caption height');
expect(css.includes('[class*="_header"]:has(> [class*="_headerLeading"])'), 'conversation header selector misses active sessions');
expect(!css.includes('[class*="_newSession"]'), 'over-broad newSession selector is still present');
// DSH positions its official logo-aware sidebar controls with `position: fixed`.
// A backdrop-filter (or filter/transform) on their sidebarCol ancestor would
// re-anchor them to the collapsed zero-width column and clip them away.
const sidebarSurface = css.match(/body\[data-dsh-aurora="active"\] \[class\*="_sidebarCol"\]\s*\{([^}]*)\}/)?.[1] || '';
const sidebarGlass = css.match(/body\[data-dsh-aurora="active"\] \[class\*="_sidebarCol"\]::before\s*\{([^}]*)\}/)?.[1] || '';
expect(sidebarSurface.includes('isolation: isolate') && sidebarSurface.includes('position: relative'), 'sidebar material is not isolated on its own generated layer');
expect(!/(?:^|[;\s])(?:-webkit-)?(?:backdrop-)?filter\s*:|(?:^|[;\s])(?:transform|perspective|contain)\s*:/.test(sidebarSurface), 'sidebarCol must not become the containing block for DSH fixed caption controls');
expect(/(?:^|[;\s])-webkit-backdrop-filter\s*:/.test(sidebarGlass) && /(?:^|[;\s])backdrop-filter\s*:/.test(sidebarGlass), 'sidebar glass layer lost its frosted backdrop');

// The docked right track keeps its underlay, but fullscreen expands the
// official panel leftward without widening that track. Its material must move
// to the growing dock-host surfaces; otherwise the glass and seam stay at the
// old column edge while Markdown lands directly over live conversation pixels.
const rightbarSurface = css.match(/body\[data-dsh-aurora="active"\] \[class\*="_rightbarCol"\]\s*\{([^}]*)\}/)?.[1] || '';
const rightbarGlass = css.match(/body\[data-dsh-aurora="active"\] \[class\*="_rightbarCol"\]::before\s*\{([^}]*)\}/)?.[1] || '';
const fullscreenReset = css.match(/body\[data-dsh-aurora="active"\] \[class\*="_rightbarCol"\]:has\(\[data-sidebar-right-panel="fullscreen"\]\)::before\s*\{([^}]*)\}/)?.[1] || '';
const fullscreenGlass = css.match(/body\[data-dsh-aurora="active"\] \[data-sidebar-right-panel="fullscreen"\] \[data-dockkit-host="dock"\] > \[data-dockkit-column\]\[data-dockkit-content\]\s*\{([^}]*)\}/)?.[1] || '';
expect(!/(?:^|[;\s])(?:-webkit-)?(?:backdrop-)?filter\s*:|(?:^|[;\s])(?:transform|perspective|contain|isolation)\s*:/.test(rightbarSurface), 'rightbarCol must stay free of filtering/containment for viewport-anchored panels and floats');
expect(rightbarGlass.includes('border-left:') && rightbarGlass.includes('backdrop-filter'), 'docked right-track glass layer is missing its seam or backdrop');
expect(fullscreenReset.trim() === 'content: none;', 'fullscreen does not retire the underlay pinned to the old right-track width');
expect(!fullscreenGlass.includes('[data-dockkit-float]') && fullscreenGlass.includes('linear-gradient(') && fullscreenGlass.includes('--ag-rgb-deep'), 'fullscreen material is not a dedicated opaque-enough reading surface');
expect(fullscreenGlass.includes('max(0.9,') && fullscreenGlass.includes('max(0.92,') && fullscreenGlass.includes('var(--ag-opacity)'), 'fullscreen reading surface lost its opacity floor or live opacity variable');
expect(/(?:^|[;\s])-webkit-backdrop-filter\s*:/.test(fullscreenGlass) && /(?:^|[;\s])backdrop-filter\s*:/.test(fullscreenGlass), 'fullscreen reading surface lost its frosted blur');
expect(!/\[data-sidebar-right-panel="fullscreen"\]\s*\{[^}]*(?:backdrop-filter|filter|transform|isolation)/.test(css), 'fullscreen panel root must not filter or isolate; floating panes still anchor to the viewport');

// The appearance capsule belongs on the Windows caption row, after the native
// App/Edit menus. Guard the shell-variable placement and compact sizing.
const captionToolbar = css.match(/html\[data-windows-titlebar\]:not\(\[data-fullscreen\]\) \.ag-root\s*\{([^}]*)\}/)?.[1] || '';
const captionCapsule = css.match(/html\[data-windows-titlebar\]:not\(\[data-fullscreen\]\) \.ag-capsule\s*\{([^}]*)\}/)?.[1] || '';
const captionPanel = css.match(/html\[data-windows-titlebar\]:not\(\[data-fullscreen\]\) \.ag-panel\s*\{([^}]*)\}/)?.[1] || '';
const narrowCaptionPanel = css.match(/@media\s*\(max-width:\s*580px\)\s*\{\s*html\[data-windows-titlebar\]:not\(\[data-fullscreen\]\) \.ag-panel\s*\{([^}]*)\}/)?.[1] || '';
const fullscreenToolbar = css.match(/html\[data-windows-titlebar\]\[data-fullscreen\] \.ag-root\s*\{([^}]*)\}/)?.[1] || '';
expect(captionToolbar.includes('left: calc(var(--dsh-windows-menu-start, 48px) + 114px)') && captionToolbar.includes('right: auto'), 'caption capsule does not follow the native Windows menu reservation');
expect(captionToolbar.includes('top: calc(var(--dsh-windows-titlebar-height, 40px) / 2 - 15px)'), 'caption capsule is not vertically centred in the title bar');
expect(captionToolbar.includes('align-items: flex-start'), 'caption capsule anchoring is missing');
expect(captionCapsule.includes('height: 30px'), 'caption capsule is not compact enough for the title bar');
expect(captionPanel.includes('left: 0') && captionPanel.includes('right: auto') && captionPanel.includes('transform-origin: top left'), 'caption panel does not open below the relocated capsule');
expect(narrowCaptionPanel.includes('position: fixed') && narrowCaptionPanel.includes('right: 12px') && narrowCaptionPanel.includes('left: auto'), 'narrow caption panel is not pinned inside the viewport');
expect(narrowCaptionPanel.includes('top: calc(var(--dsh-windows-titlebar-height, 40px) / 2 + 24px)'), 'narrow caption panel does not open just below the capsule');
expect(narrowCaptionPanel.includes('transform-origin: top right'), 'narrow caption panel growth origin is misaligned');
expect(fullscreenToolbar.includes('left: auto') && fullscreenToolbar.includes('right: 18px'), 'fullscreen fallback did not release the caption-row anchoring');

// shell.overlay owns a z-index:20 stacking context. The appearance toolbar must
// instead be a viewport-fixed, portalled layer above DSH's elevated host
// surfaces (right sidebar 40, floating panes 60, drawer 70/71, drop targets
// 72/73), yet below official hover cards/menus/tooltips (100+), modals (1000)
// and toasts (1100).
const toolbarRoot = css.match(/(?:^|\n)\.ag-root\s*\{([^}]*)\}/)?.[1] || '';
expect(toolbarRoot.includes('position: fixed'), 'appearance toolbar is not viewport-fixed');
expect(toolbarRoot.includes('z-index: 80'), 'appearance toolbar z-order does not clear DSH elevated surfaces below menus/modals');
expect(!/z-index\s*:\s*(?:30|31)\b/.test(css), 'stylesheet still lowers the toolbar to the shell.overlay stacking context');

// The appearance toolbar lives in shell.overlay. The conversation material
// must paint only: reserving inline padding on the official header shifts its
// right-hand action group (Session panel / More actions / right sidebar
// control) away from DSH's native right-aligned layout on every breakpoint.
const conversationHeader = css.match(/body\[data-dsh-aurora="active"\] \[class\*="_header"\]:has\(> \[class\*="_headerLeading"\]\)\s*\{([^}]*)\}/)?.[1] || '';
expect(conversationHeader.length > 0, 'conversation header material rule is missing');
expect(!/(?:^|[;\s])(?:padding|margin)(?:-(?:left|right|inline|inline-start|inline-end|block|block-start|block-end))?\s*:/i.test(conversationHeader), 'conversation header material must not reserve space or shift official actions');
expect(!/(?:^|[;\s])(?:transform|translate|left|right|top|bottom|inset|order|width|display)\s*:/i.test(conversationHeader), 'conversation header material must not alter official action layout');
expect(!/@media\s*\(max-width:\s*880px\)\s*\{[^}]*\[class\*="_header"\]/.test(css), 'narrow-window rule still overrides official header layout');

if (failures.length) {
  process.stderr.write(`Aurora Glass checks failed:\n- ${failures.join('\n- ')}\n`);
  process.exit(1);
}
process.stdout.write('Aurora Glass checks passed: release metadata, manifest, locales, icon, ESM, bundled factory, theme lifecycle, six preset token/CSS pairs, opacity clamping, persistence, legacy migration and fallback.\n');
