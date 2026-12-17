/*
 * 渊光 Aurora Glass — generated client bundle for dsh-aurora-glass.
 * Source: src/client/runtime.js + src/client/styles.css · Build: npm run build
 */
window.__ModuleLoader__.load({
  id: "dsh-aurora-glass",
  factory(require) {
    const CSS_SOURCE = "/* ==========================================================================\n   渊光 Aurora Glass · material layer\n   Only active while the plugin body marker is present. Every rule is scoped\n   to that marker so disabling the plugin restores the stock interface.\n   ========================================================================== */\n\nbody[data-dsh-aurora=\"active\"] {\n  --ag-opacity: 0.68;\n  --ag-blur: 28px;\n  --ag-blur-deep: 38px;\n  --ag-ease: cubic-bezier(0.2, 0.8, 0.2, 1);\n  --ag-accent: #268FFF;\n  --ag-accent-2: #4CE5DA;\n  --ag-glow: #62DCFF;\n  --ag-bg-0: #030A15;\n  --ag-bg-1: #081B33;\n  --ag-rgb-panel: 8, 24, 46;\n  --ag-rgb-deep: 3, 10, 21;\n  --ag-rgb-a: 38, 143, 255;\n  --ag-rgb-b: 76, 229, 218;\n  --ag-rgb-c: 91, 125, 255;\n  background-color: #020814;\n  color-scheme: dark;\n}\n\nbody[data-dsh-aurora=\"active\"][data-ag-preset=\"abyss\"] {\n  --ag-accent: #268FFF;\n  --ag-accent-2: #4CE5DA;\n  --ag-glow: #62DCFF;\n  --ag-bg-0: #030A15;\n  --ag-bg-1: #081B33;\n  --ag-rgb-panel: 8, 24, 46;\n  --ag-rgb-deep: 3, 10, 21;\n  --ag-rgb-a: 38, 143, 255;\n  --ag-rgb-b: 76, 229, 218;\n  --ag-rgb-c: 91, 125, 255;\n}\n\nbody[data-dsh-aurora=\"active\"][data-ag-preset=\"aurora\"] {\n  --ag-accent: #10C7A6;\n  --ag-accent-2: #6CF3D0;\n  --ag-glow: #8AF8E0;\n  --ag-bg-0: #031513;\n  --ag-bg-1: #0A2D2B;\n  --ag-rgb-panel: 7, 35, 34;\n  --ag-rgb-deep: 4, 19, 19;\n  --ag-rgb-a: 16, 199, 166;\n  --ag-rgb-b: 108, 243, 208;\n  --ag-rgb-c: 38, 142, 200;\n}\n\nbody[data-dsh-aurora=\"active\"][data-ag-preset=\"nebula\"] {\n  --ag-accent: #6962FF;\n  --ag-accent-2: #BD72FF;\n  --ag-glow: #D09AFF;\n  --ag-bg-0: #0A071C;\n  --ag-bg-1: #1B1544;\n  --ag-rgb-panel: 22, 17, 48;\n  --ag-rgb-deep: 11, 8, 27;\n  --ag-rgb-a: 105, 98, 255;\n  --ag-rgb-b: 189, 114, 255;\n  --ag-rgb-c: 76, 153, 255;\n}\n\nbody[data-dsh-aurora=\"active\"][data-ag-preset=\"fog\"] {\n  --ag-accent: #6CA9D5;\n  --ag-accent-2: #C1DDF0;\n  --ag-glow: #D6ECFA;\n  --ag-bg-0: #07131E;\n  --ag-bg-1: #132B3D;\n  --ag-rgb-panel: 16, 34, 51;\n  --ag-rgb-deep: 7, 18, 29;\n  --ag-rgb-a: 108, 169, 213;\n  --ag-rgb-b: 193, 221, 240;\n  --ag-rgb-c: 106, 142, 170;\n}\n\nbody[data-dsh-aurora=\"active\"][data-ag-preset=\"ember\"] {\n  --ag-accent: #FF9E44;\n  --ag-accent-2: #FFD16D;\n  --ag-glow: #FFE2A0;\n  --ag-bg-0: #0D0B16;\n  --ag-bg-1: #251B22;\n  --ag-rgb-panel: 29, 23, 35;\n  --ag-rgb-deep: 13, 11, 22;\n  --ag-rgb-a: 255, 158, 68;\n  --ag-rgb-b: 255, 209, 109;\n  --ag-rgb-c: 184, 92, 95;\n}\n\nbody[data-dsh-aurora=\"active\"][data-ag-preset=\"crimson\"] {\n  --ag-accent: #FF5F96;\n  --ag-accent-2: #FF9A80;\n  --ag-glow: #FFB8A5;\n  --ag-bg-0: #110917;\n  --ag-bg-1: #2B1630;\n  --ag-rgb-panel: 34, 18, 45;\n  --ag-rgb-deep: 17, 9, 23;\n  --ag-rgb-a: 255, 95, 150;\n  --ag-rgb-b: 255, 154, 128;\n  --ag-rgb-c: 149, 110, 255;\n}\n\nbody[data-dsh-aurora=\"active\"] ::selection {\n  background: rgba(var(--ag-rgb-a), 0.36);\n  color: #FFFFFF;\n}\n\n/* ----- 1. The deep-sea observation window --------------------------------- */\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_frame\"]:has(> [data-shell-overlay]) {\n  background-color: #020814 !important;\n  background-image:\n    radial-gradient(ellipse 56% 42% at 80% -5%, rgba(var(--ag-rgb-b), 0.26) 0%, rgba(var(--ag-rgb-a), 0.13) 36%, transparent 71%),\n    radial-gradient(ellipse 42% 54% at 101% 42%, rgba(var(--ag-rgb-b), 0.20) 0%, rgba(var(--ag-rgb-c), 0.08) 42%, transparent 73%),\n    radial-gradient(ellipse 50% 46% at 18% 104%, rgba(var(--ag-rgb-c), 0.24) 0%, rgba(var(--ag-rgb-a), 0.08) 44%, transparent 73%),\n    radial-gradient(ellipse 36% 32% at 48% 50%, rgba(var(--ag-rgb-a), 0.09) 0%, transparent 70%),\n    linear-gradient(rgba(151, 211, 255, 0.032) 1px, transparent 1px),\n    linear-gradient(90deg, rgba(151, 211, 255, 0.032) 1px, transparent 1px),\n    linear-gradient(132deg, var(--ag-bg-0) 0%, #040B18 40%, var(--ag-bg-1) 100%) !important;\n  background-size: 100% 100%, 100% 100%, 100% 100%, 100% 100%, 52px 52px, 52px 52px, 100% 100% !important;\n  background-position: 0 0, 0 0, 0 0, 0 0, center center, center center, center !important;\n  background-repeat: no-repeat, no-repeat, no-repeat, no-repeat, repeat, repeat, no-repeat !important;\n}\n\n/* The Windows title strip becomes tinted glass instead of an opaque bar.\n   DSH marks the root element (not the body) with data-windows-titlebar. */\nhtml[data-windows-titlebar] body[data-dsh-aurora=\"active\"] [class*=\"_frame\"]:has(> [data-shell-overlay])::before {\n  background: linear-gradient(90deg, rgba(var(--ag-rgb-deep), 0.88) 0%, rgba(var(--ag-rgb-panel), 0.46) 54%, rgba(var(--ag-rgb-deep), 0.66) 100%) !important;\n  -webkit-backdrop-filter: blur(20px) saturate(125%);\n  backdrop-filter: blur(20px) saturate(125%);\n}\n\n/* ----- 2. Structural panes ------------------------------------------------- */\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_centerCol\"] {\n  background: transparent !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n}\n\n/* Keep the frosted material on a generated surface, never on the column that\n   owns DSH's official logo and collapse controls. `backdrop-filter` makes its\n   element the containing block for fixed descendants; applied to the column,\n   it traps the caption's fixed toggle / New Session controls inside a\n   zero-width, overflow-hidden collapsed sidebar and hides them completely. */\nbody[data-dsh-aurora=\"active\"] [class*=\"_sidebarCol\"] {\n  position: relative !important;\n  isolation: isolate;\n  background: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_sidebarCol\"]::before {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  pointer-events: none;\n  background:\n    linear-gradient(180deg, rgba(var(--ag-rgb-panel), var(--ag-opacity)) 0%, rgba(var(--ag-rgb-deep), min(0.96, calc(var(--ag-opacity) + 0.08))) 100%);\n  border-right: 1px solid rgba(var(--ag-rgb-b), 0.15);\n  box-shadow:\n    inset -22px 0 46px -36px rgba(var(--ag-rgb-a), 0.36),\n    1px 0 0 rgba(255, 255, 255, 0.025);\n  -webkit-backdrop-filter: blur(var(--ag-blur-deep)) saturate(148%);\n  backdrop-filter: blur(var(--ag-blur-deep)) saturate(148%);\n}\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_sidebarCol\"] [class$=\"_root\"] {\n  background: transparent !important;\n}\n\n/* Same ownership rule for the right track: DSH lets floating and fullscreen\n   panel children escape this column and anchor to the viewport. Paint the\n   docked glass on a non-interactive underlay instead of filtering the column\n   itself. The underlay stays at z-index 0 without isolating the column, so\n   later positioned panel children keep their native stacking against frame\n   overlays.\n\n   In fullscreen the official panel grows leftward over the conversation, but\n   its grid track (and this ::before) stays at the original docked width. A\n   glass painted here would therefore leave the expanded reading area with only\n   translucent native fills and an orphaned seam at the old column edge. Move\n   the material onto the docked host surfaces whenever the panel is fullscreen;\n   they are the elements that actually grow and also slide during open/close.\n   Do not filter the panel itself: it must stay free of a containing block so\n   independently floating dock panes can still anchor to the viewport. */\nbody[data-dsh-aurora=\"active\"] [class*=\"_rightbarCol\"] {\n  background: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_rightbarCol\"]::before {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  z-index: 0;\n  pointer-events: none;\n  background: rgba(var(--ag-rgb-panel), min(0.95, calc(var(--ag-opacity) + 0.12)));\n  border-left: 1px solid rgba(var(--ag-rgb-b), 0.16);\n  box-shadow: inset 22px 0 42px -38px rgba(var(--ag-rgb-a), 0.3);\n  -webkit-backdrop-filter: blur(var(--ag-blur-deep)) saturate(145%);\n  backdrop-filter: blur(var(--ag-blur-deep)) saturate(145%);\n}\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_rightbarCol\"]:has([data-sidebar-right-panel=\"fullscreen\"])::before {\n  content: none;\n}\n\n/* Fullscreen is a reading surface laid over live conversation content, not\n   over the decorative frame. Keep a raised opacity floor so lowering the\n   global glass slider never makes Markdown collide with text underneath.\n   Only docked hosts (direct children of a dock cell) receive the material;\n   floating panes keep their own elevated surface and stay viewport-anchored. */\nbody[data-dsh-aurora=\"active\"] [data-sidebar-right-panel=\"fullscreen\"] [data-dockkit-host=\"dock\"] > [data-dockkit-column][data-dockkit-content] {\n  background:\n    linear-gradient(\n      180deg,\n      rgba(var(--ag-rgb-panel), max(0.9, min(0.975, calc(var(--ag-opacity) + 0.16)))) 0%,\n      rgba(var(--ag-rgb-deep), max(0.92, min(0.985, calc(var(--ag-opacity) + 0.2)))) 100%\n    ) !important;\n  box-shadow: inset 22px 0 42px -38px rgba(var(--ag-rgb-a), 0.3);\n  -webkit-backdrop-filter: blur(var(--ag-blur-deep)) saturate(145%);\n  backdrop-filter: blur(var(--ag-blur-deep)) saturate(145%);\n}\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_rightbarCol\"] [class*=\"_tabHost\"] {\n  background: transparent !important;\n}\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_root\"]:has([class*=\"_scrollBody\"]) {\n  background: transparent !important;\n}\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_bottomRow\"] {\n  background: transparent !important;\n}\n\n/* ----- 3. Left navigation -------------------------------------------------- */\n\nbody[data-dsh-aurora=\"active\"] [class$=\"_newSession\"] {\n  background:\n    linear-gradient(135deg, rgba(var(--ag-rgb-a), 0.24) 0%, rgba(var(--ag-rgb-panel), 0.5) 48%, rgba(var(--ag-rgb-b), 0.10) 100%) !important;\n  border: 1px solid rgba(var(--ag-rgb-b), 0.3) !important;\n  border-radius: 12px !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.16),\n    0 8px 22px rgba(0, 0, 0, 0.18),\n    0 0 20px rgba(var(--ag-rgb-a), 0.08) !important;\n  color: #F1F7FF !important;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease !important;\n}\n\nbody[data-dsh-aurora=\"active\"] [class$=\"_newSession\"]:hover {\n  border-color: rgba(var(--ag-rgb-b), 0.54) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.22),\n    0 10px 26px rgba(0, 0, 0, 0.24),\n    0 0 26px rgba(var(--ag-rgb-b), 0.16) !important;\n  filter: brightness(1.08);\n}\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_sessionRow\"] {\n  border-radius: 10px !important;\n  transition: background 0.16s ease, box-shadow 0.16s ease, color 0.16s ease !important;\n}\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_sessionRow\"][class*=\"_selected\"] {\n  background:\n    linear-gradient(90deg, rgba(var(--ag-rgb-a), 0.27) 0%, rgba(var(--ag-rgb-b), 0.10) 70%, rgba(var(--ag-rgb-b), 0.035) 100%) !important;\n  box-shadow:\n    inset 2px 0 0 var(--ag-glow),\n    inset 0 1px 0 rgba(255, 255, 255, 0.09),\n    0 6px 18px rgba(var(--ag-rgb-a), 0.10) !important;\n  color: #F4FAFF !important;\n}\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_projectRow\"]:hover,\nbody[data-dsh-aurora=\"active\"] [class*=\"_sessionRow\"]:hover,\nbody[data-dsh-aurora=\"active\"] [class*=\"_searchResultRow\"]:hover {\n  background-color: rgba(var(--ag-rgb-b), 0.085) !important;\n}\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_folderActive\"] {\n  color: var(--ag-glow) !important;\n  filter: drop-shadow(0 0 5px rgba(var(--ag-rgb-b), 0.46));\n}\n\n/* ----- 4. Conversation header ---------------------------------------------- */\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_header\"]:has(> [class*=\"_headerLeading\"]) {\n  background: linear-gradient(180deg, rgba(var(--ag-rgb-deep), calc(var(--ag-opacity) * 0.5)) 0%, transparent 100%) !important;\n  border-bottom-color: rgba(var(--ag-rgb-b), 0.13) !important;\n  -webkit-backdrop-filter: blur(16px) saturate(120%);\n  backdrop-filter: blur(16px) saturate(120%);\n  /* Paint only. Never reserve space here: the right-hand actions (session\n     panel, More, right sidebar control) must keep DSH's native flex layout. */\n}\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_titleRow\"] :is(h1, h2, [class*=\"_title\"]) {\n  color: #F1F7FF;\n}\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_tabActive\"] {\n  color: #F4FAFF !important;\n  background: linear-gradient(180deg, rgba(var(--ag-rgb-b), 0.15) 0%, rgba(var(--ag-rgb-a), 0.08) 100%) !important;\n  box-shadow: inset 0 -1px 0 rgba(var(--ag-rgb-b), 0.55), 0 6px 16px rgba(var(--ag-rgb-a), 0.08);\n}\n\n/* ----- 5. Conversation canvas and reading surface -------------------------- */\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_composerSeat\"] {\n  background: linear-gradient(180deg, transparent 0%, rgba(var(--ag-rgb-deep), 0.64) 27%, rgba(var(--ag-rgb-deep), 0.9) 100%) !important;\n}\n\nbody[data-dsh-aurora=\"active\"] [class*=\"_userStack\"] [class$=\"_bubble\"] {\n  background:\n    linear-gradient(135deg, rgba(var(--ag-rgb-a), calc(var(--ag-opacity) * 0.6)) 0%, rgba(var(--ag-rgb-panel), min(0.94, calc(var(--ag-opacity) + 0.08))) 64%, rgba(var(--ag-rgb-b), 0.2) 100%) !important;\n  border: 1px solid rgba(var(--ag-rgb-b), 0.3) !important;\n  border-radius: 18px 18px 7px 18px !important;\n  box-shadow:\n    0 12px 32px rgba(0, 0, 0, 0.26),\n    0 0 26px rgba(var(--ag-rgb-a), 0.09),\n    inset 0 1px 0 rgba(255, 255, 255, 0.19) !important;\n  color: #F4F9FF !important;\n  -webkit-backdrop-filter: blur(var(--ag-blur)) saturate(138%);\n  backdrop-filter: blur(var(--ag-blur)) saturate(138%);\n}\n\nbody[data-dsh-aurora=\"active\"] .md-code-block {\n  background:\n    linear-gradient(155deg, rgba(var(--ag-rgb-panel), 0.82) 0%, rgba(var(--ag-rgb-deep), 0.86) 100%) !important;\n  border: 1px solid rgba(var(--ag-rgb-b), 0.15) !important;\n  border-radius: 14px !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.075),\n    0 12px 28px rgba(0, 0, 0, 0.2) !important;\n  -webkit-backdrop-filter: blur(18px) saturate(125%);\n  backdrop-filter: blur(18px) saturate(125%);\n}\n\nbody[data-dsh-aurora=\"active\"] .md-code-block > div:has(> [data-code-block-banner]) {\n  background: rgba(var(--ag-rgb-deep), 0.38) !important;\n  border-bottom: 1px solid rgba(var(--ag-rgb-b), 0.1);\n}\n\nbody[data-dsh-aurora=\"active\"] :where(.md-table-wide table, [class*=\"_markdown\"] table) {\n  border-color: rgba(var(--ag-rgb-b), 0.13) !important;\n  border-radius: 12px;\n}\n\nbody[data-dsh-aurora=\"active\"] :where(.md-table-wide th, [class*=\"_markdown\"] th) {\n  background: rgba(var(--ag-rgb-b), 0.07);\n}\n\nbody[data-dsh-aurora=\"active\"] :where([class*=\"_markdown\"] blockquote, .md-code-block)::selection {\n  background: rgba(var(--ag-rgb-a), 0.38);\n}\n\n/* ----- 6. Composer: a thick slab of frosted blue glass --------------------- */\n\nbody[data-dsh-aurora=\"active\"] [data-composer-card] {\n  background:\n    linear-gradient(148deg, rgba(var(--ag-rgb-panel), min(1, calc(var(--ag-opacity) + 0.07))) 0%, rgba(var(--ag-rgb-deep), var(--ag-opacity)) 100%) !important;\n  border: 1px solid rgba(var(--ag-rgb-b), 0.27) !important;\n  box-shadow:\n    0 24px 58px rgba(0, 0, 0, 0.4),\n    0 8px 24px rgba(var(--ag-rgb-a), 0.10),\n    inset 0 1px 0 rgba(255, 255, 255, 0.2),\n    inset 0 -1px 0 rgba(var(--ag-rgb-a), 0.08) !important;\n  -webkit-backdrop-filter: blur(var(--ag-blur)) saturate(150%);\n  backdrop-filter: blur(var(--ag-blur)) saturate(150%);\n  transition: border-color 0.22s ease, box-shadow 0.22s ease;\n}\n\nbody[data-dsh-aurora=\"active\"] [data-composer-card]:hover {\n  border-color: rgba(var(--ag-rgb-b), 0.39) !important;\n}\n\nbody[data-dsh-aurora=\"active\"] [data-composer-card]:focus-within {\n  border-color: rgba(var(--ag-rgb-b), 0.6) !important;\n  box-shadow:\n    0 26px 62px rgba(0, 0, 0, 0.44),\n    0 0 0 1px rgba(var(--ag-rgb-b), 0.16),\n    0 0 34px rgba(var(--ag-rgb-a), 0.2),\n    inset 0 1px 0 rgba(255, 255, 255, 0.25) !important;\n}\n\nbody[data-dsh-aurora=\"active\"] [data-composer-card] [class$=\"_cardWorkspaceTrigger\"]::after {\n  border-color: rgba(var(--ag-rgb-b), 0.28) !important;\n}\n\nbody[data-dsh-aurora=\"active\"] [data-composer-card] [class$=\"_add\"] {\n  background: rgba(var(--ag-rgb-b), 0.1) !important;\n  color: #E9F4FF !important;\n  border: 1px solid rgba(var(--ag-rgb-b), 0.16) !important;\n  transition: background 0.18s ease, border-color 0.18s ease, transform 0.18s ease !important;\n}\n\nbody[data-dsh-aurora=\"active\"] [data-composer-card] [class$=\"_add\"]:hover:not(:disabled) {\n  background: rgba(var(--ag-rgb-b), 0.2) !important;\n  border-color: rgba(var(--ag-rgb-b), 0.36) !important;\n  transform: translateY(-1px);\n}\n\nbody[data-dsh-aurora=\"active\"] [data-composer-card] [class$=\"_primary\"] {\n  background: linear-gradient(135deg, var(--ag-accent) 0%, var(--ag-accent-2) 100%) !important;\n  color: #031321 !important;\n  box-shadow:\n    0 6px 18px rgba(var(--ag-rgb-a), 0.38),\n    0 0 0 1px rgba(255, 255, 255, 0.2) inset,\n    0 0 20px rgba(var(--ag-rgb-b), 0.28) !important;\n  transition: filter 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease !important;\n}\n\nbody[data-dsh-aurora=\"active\"] [data-composer-card] [class$=\"_primary\"]:hover:not(:disabled) {\n  filter: brightness(1.1) saturate(1.06);\n  transform: translateY(-1px);\n  box-shadow:\n    0 8px 22px rgba(var(--ag-rgb-a), 0.46),\n    0 0 28px rgba(var(--ag-rgb-b), 0.42),\n    0 0 0 1px rgba(255, 255, 255, 0.3) inset !important;\n}\n\nbody[data-dsh-aurora=\"active\"] [data-composer-card] [class$=\"_primary\"]:active:not(:disabled) {\n  transform: translateY(0) scale(0.97);\n}\n\nbody[data-dsh-aurora=\"active\"] [data-composer-dock] :where(button, [role=\"button\"]) {\n  border-color: rgba(var(--ag-rgb-b), 0.14);\n}\n\n/* ----- 7. Menus, popovers, dialogs and transient surfaces ------------------ */\n\nbody[data-dsh-aurora=\"active\"] :where([role=\"menu\"], [role=\"listbox\"]) {\n  background:\n    linear-gradient(155deg, rgba(var(--ag-rgb-panel), 0.94) 0%, rgba(var(--ag-rgb-deep), 0.95) 100%) !important;\n  border: 1px solid rgba(var(--ag-rgb-b), 0.22) !important;\n  box-shadow:\n    0 24px 60px rgba(0, 0, 0, 0.48),\n    0 0 30px rgba(var(--ag-rgb-a), 0.1),\n    inset 0 1px 0 rgba(255, 255, 255, 0.13) !important;\n  -webkit-backdrop-filter: blur(30px) saturate(155%);\n  backdrop-filter: blur(30px) saturate(155%);\n}\n\nbody[data-dsh-aurora=\"active\"] [role=\"tooltip\"] {\n  background: rgba(var(--ag-rgb-panel), 0.96) !important;\n  border: 1px solid rgba(var(--ag-rgb-b), 0.22) !important;\n  color: #F2F8FF !important;\n  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.1) !important;\n  -webkit-backdrop-filter: blur(22px) saturate(140%);\n  backdrop-filter: blur(22px) saturate(140%);\n}\n\nbody[data-dsh-aurora=\"active\"] [role=\"dialog\"]:not([class*=\"_root\"]):not(.ag-panel) {\n  background:\n    linear-gradient(155deg, rgba(var(--ag-rgb-panel), 0.96) 0%, rgba(var(--ag-rgb-deep), 0.97) 100%) !important;\n  border: 1px solid rgba(var(--ag-rgb-b), 0.24) !important;\n  box-shadow:\n    0 34px 90px rgba(0, 0, 0, 0.58),\n    0 0 46px rgba(var(--ag-rgb-a), 0.13),\n    inset 0 1px 0 rgba(255, 255, 255, 0.14) !important;\n  -webkit-backdrop-filter: blur(34px) saturate(145%);\n  backdrop-filter: blur(34px) saturate(145%);\n}\n\nbody[data-dsh-aurora=\"active\"] :where([role=\"menu\"], [role=\"option\"], [role=\"listbox\"] [role=\"option\"]):focus-visible {\n  outline-color: var(--ag-glow) !important;\n}\n\n/* ----- 8. The AURORA GLASS toolbar in the caption row ---------------------- */\n\n.ag-root {\n  /* `shell.overlay` is a z-index:20 stacking context, while DSH's drawer (71),\n     fullscreen right sidebar (40) and floating panes (60) can cover it. The\n     runtime portals this root to <body>; 80 clears those host surfaces and\n     stays below official menus/tooltips/hover cards (100+), modals (1000) and\n     toasts (1100). Keep position:fixed so no host panel can clip the toolbar. */\n  position: fixed;\n  /* On Windows the frame overlays its caption strip; on macOS it reserves a\n     top band. Both variables are absent on the plain web layout (0px). */\n  top: calc(max(var(--dsh-frame-top-clearance, 0px), var(--dsh-windows-titlebar-height, 0px)) + 12px);\n  right: 18px;\n  z-index: 80;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  pointer-events: auto;\n  font-family: inherit;\n  color: #EAF4FF;\n  -webkit-app-region: no-drag;\n  isolation: isolate;\n}\n\nhtml[data-windows-titlebar][data-fullscreen] .ag-root {\n  top: calc(var(--dsh-frame-top-clearance, 0px) + 12px);\n  right: 18px;\n  left: auto;\n}\n\n/* In the Windows desktop shell the capsule shares the native caption row with\n   the official sidebar toggle, New Session and the native App/Edit menus.\n   `--dsh-windows-menu-start` is DSH's own reservation for those menus (it\n   moves left when the sidebar collapses). The constant is the measured width\n   of the two menu captions plus breathing room; native menus are browser\n   chrome, so there is no DOM box to measure from the overlay. Keep the capsule\n   compact enough to sit on the same visual line as the caption controls. */\nhtml[data-windows-titlebar]:not([data-fullscreen]) .ag-root {\n  top: calc(var(--dsh-windows-titlebar-height, 40px) / 2 - 15px);\n  right: auto;\n  left: calc(var(--dsh-windows-menu-start, 48px) + 114px);\n  align-items: flex-start;\n}\n\nhtml[data-windows-titlebar]:not([data-fullscreen]) .ag-capsule {\n  gap: 6px;\n  height: 30px;\n  padding: 0 10px 0 6px;\n  box-shadow:\n    0 6px 18px rgba(0, 0, 0, 0.26),\n    0 0 18px rgba(var(--ag-rgb-a), 0.1),\n    inset 0 1px 0 rgba(255, 255, 255, 0.19),\n    inset 0 -1px 0 rgba(var(--ag-rgb-a), 0.1);\n}\n\nhtml[data-windows-titlebar]:not([data-fullscreen]) .ag-mark {\n  width: 20px;\n  height: 20px;\n}\n\nhtml[data-windows-titlebar]:not([data-fullscreen]) .ag-mark svg {\n  width: 19px;\n  height: 19px;\n}\n\nhtml[data-windows-titlebar]:not([data-fullscreen]) .ag-caption {\n  font-size: 11.5px;\n}\n\nhtml[data-windows-titlebar]:not([data-fullscreen]) .ag-current {\n  font-size: 12px;\n}\n\nhtml[data-windows-titlebar]:not([data-fullscreen]) .ag-divider {\n  height: 13px;\n  margin: 0 1px;\n}\n\nhtml[data-windows-titlebar]:not([data-fullscreen]) .ag-value {\n  min-width: 28px;\n  font-size: 12px;\n}\n\nhtml[data-windows-titlebar]:not([data-fullscreen]) .ag-panel {\n  top: calc(100% + 9px);\n  right: auto;\n  left: 0;\n  transform-origin: top left;\n}\n\n.ag-root *,\n.ag-root *::before,\n.ag-root *::after {\n  box-sizing: border-box;\n}\n\n.ag-capsule {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  height: 38px;\n  margin: 0;\n  padding: 0 12px 0 8px;\n  border-radius: 999px;\n  border: 1px solid rgba(var(--ag-rgb-b), 0.28);\n  background:\n    linear-gradient(135deg, rgba(var(--ag-rgb-panel), clamp(0.72, calc(var(--ag-opacity) + 0.12), 0.94)) 0%, rgba(var(--ag-rgb-deep), 0.82) 100%);\n  box-shadow:\n    0 12px 32px rgba(0, 0, 0, 0.32),\n    0 0 24px rgba(var(--ag-rgb-a), 0.12),\n    inset 0 1px 0 rgba(255, 255, 255, 0.19),\n    inset 0 -1px 0 rgba(var(--ag-rgb-a), 0.1);\n  -webkit-backdrop-filter: blur(26px) saturate(158%);\n  backdrop-filter: blur(26px) saturate(158%);\n  color: inherit;\n  font: inherit;\n  line-height: 1;\n  white-space: nowrap;\n  cursor: pointer;\n  user-select: none;\n  -webkit-user-select: none;\n  transition: border-color 0.22s ease, box-shadow 0.22s ease, transform 0.22s var(--ag-ease), background 0.22s ease;\n}\n\n.ag-capsule:hover {\n  border-color: rgba(var(--ag-rgb-b), 0.52);\n  box-shadow:\n    0 14px 36px rgba(0, 0, 0, 0.36),\n    0 0 30px rgba(var(--ag-rgb-b), 0.19),\n    inset 0 1px 0 rgba(255, 255, 255, 0.26),\n    inset 0 -1px 0 rgba(var(--ag-rgb-a), 0.14);\n  transform: translateY(-1px);\n}\n\n.ag-capsule:active {\n  transform: translateY(0) scale(0.985);\n}\n\n.ag-capsule[aria-expanded=\"true\"] {\n  border-color: rgba(var(--ag-rgb-b), 0.62);\n  box-shadow:\n    0 16px 38px rgba(0, 0, 0, 0.4),\n    0 0 0 1px rgba(var(--ag-rgb-b), 0.13),\n    0 0 34px rgba(var(--ag-rgb-b), 0.22),\n    inset 0 1px 0 rgba(255, 255, 255, 0.26);\n}\n\n.ag-capsule:focus-visible,\n.ag-swatch:focus-visible,\n.ag-reset:focus-visible {\n  outline: 2px solid var(--ag-glow);\n  outline-offset: 2px;\n}\n\n.ag-mark {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  flex: none;\n  filter: drop-shadow(0 0 6px rgba(var(--ag-rgb-b), 0.55));\n}\n\n.ag-mark svg {\n  display: block;\n  width: 22px;\n  height: 22px;\n}\n\n.ag-caption {\n  font-size: 12px;\n  font-weight: 500;\n  letter-spacing: 0.05em;\n  color: #B9CFE7;\n}\n\n.ag-dot {\n  font-size: 12px;\n  color: rgba(var(--ag-rgb-b), 0.72);\n  transform: translateY(-1px);\n}\n\n.ag-current {\n  font-size: 13px;\n  font-weight: 650;\n  letter-spacing: 0.035em;\n  color: #F4FAFF;\n  text-shadow: 0 0 14px rgba(var(--ag-rgb-b), 0.28);\n}\n\n.ag-divider {\n  width: 1px;\n  height: 15px;\n  margin: 0 2px;\n  background: linear-gradient(180deg, transparent, rgba(var(--ag-rgb-b), 0.34) 22%, rgba(189, 224, 255, 0.2) 78%, transparent);\n}\n\n.ag-opacity-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 14px;\n  height: 14px;\n  color: var(--ag-glow);\n  opacity: 0.94;\n}\n\n.ag-opacity-icon svg {\n  display: block;\n  width: 13px;\n  height: 13px;\n}\n\n.ag-value {\n  min-width: 30px;\n  font-size: 12.5px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  letter-spacing: 0.02em;\n  color: #D5E6F8;\n}\n\n.ag-chevron {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 14px;\n  height: 14px;\n  margin-left: 1px;\n  color: #9CBADA;\n  transition: transform 0.24s var(--ag-ease), color 0.2s ease;\n}\n\n.ag-chevron svg {\n  display: block;\n  width: 14px;\n  height: 14px;\n}\n\n.ag-capsule[aria-expanded=\"true\"] .ag-chevron {\n  transform: rotate(180deg);\n  color: var(--ag-glow);\n}\n\n/* ----- 9. The expanded appearance panel ------------------------------------ */\n\n.ag-panel {\n  position: absolute;\n  top: calc(100% + 10px);\n  right: 0;\n  width: 356px;\n  max-width: calc(100vw - 32px);\n  margin: 0;\n  padding: 18px;\n  border-radius: 22px;\n  border: 1px solid rgba(var(--ag-rgb-b), 0.27);\n  background:\n    radial-gradient(ellipse 90% 55% at 100% 0%, rgba(var(--ag-rgb-a), 0.2) 0%, transparent 68%),\n    linear-gradient(152deg, rgba(var(--ag-rgb-panel), 0.945) 0%, rgba(var(--ag-rgb-deep), 0.95) 100%);\n  box-shadow:\n    0 32px 76px rgba(0, 0, 0, 0.54),\n    0 8px 26px rgba(var(--ag-rgb-a), 0.13),\n    0 0 0 1px rgba(255, 255, 255, 0.035) inset,\n    0 1px 0 rgba(255, 255, 255, 0.18) inset;\n  -webkit-backdrop-filter: blur(36px) saturate(165%);\n  backdrop-filter: blur(36px) saturate(165%);\n  color: #EAF4FF;\n  transform-origin: top right;\n  animation: ag-panel-arrive 0.24s var(--ag-ease) both;\n}\n\n@keyframes ag-panel-arrive {\n  from {\n    opacity: 0;\n    transform: translateY(-8px) scale(0.965);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n\n.ag-panel-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n\n.ag-eyebrow {\n  display: block;\n  margin-bottom: 4px;\n  font-size: 9.5px;\n  font-weight: 650;\n  line-height: 14px;\n  letter-spacing: 0.2em;\n  color: color-mix(in srgb, var(--ag-glow) 82%, #FFFFFF);\n  text-shadow: 0 0 12px rgba(var(--ag-rgb-b), 0.35);\n}\n\n.ag-title {\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: none;\n  font: inherit;\n  font-size: 16px;\n  font-weight: 650;\n  line-height: 24px;\n  letter-spacing: 0.035em;\n  color: #F4FAFF;\n}\n\n.ag-reset {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  height: 28px;\n  margin: 2px 0 0;\n  padding: 0 10px 0 8px;\n  border-radius: 999px;\n  border: 1px solid rgba(181, 220, 255, 0.16);\n  background: rgba(211, 236, 255, 0.055);\n  color: #B9D2EB;\n  font: inherit;\n  font-size: 11.5px;\n  font-weight: 500;\n  line-height: 1;\n  cursor: pointer;\n  transition: color 0.18s ease, border-color 0.18s ease, background 0.18s ease, transform 0.18s ease;\n}\n\n.ag-reset svg {\n  display: block;\n  width: 13px;\n  height: 13px;\n}\n\n.ag-reset:hover:not(:disabled) {\n  color: #F4FAFF;\n  border-color: rgba(var(--ag-rgb-b), 0.48);\n  background: rgba(var(--ag-rgb-b), 0.12);\n}\n\n.ag-reset:active:not(:disabled) {\n  transform: scale(0.96);\n}\n\n.ag-reset:disabled {\n  opacity: 0.38;\n  cursor: default;\n}\n\n.ag-field {\n  margin: 0;\n  padding: 0;\n}\n\n.ag-field-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 9px;\n}\n\n.ag-label {\n  margin: 0;\n  padding: 0;\n  font-size: 12.5px;\n  font-weight: 550;\n  line-height: 20px;\n  letter-spacing: 0.045em;\n  color: #D8E8FA;\n}\n\n.ag-field-note {\n  font-size: 10.5px;\n  line-height: 16px;\n  letter-spacing: 0.04em;\n  color: #7E9DBD;\n}\n\n.ag-swatches {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 9px;\n}\n\n.ag-swatch {\n  position: relative;\n  display: block;\n  width: 100%;\n  height: 78px;\n  margin: 0;\n  padding: 0;\n  overflow: hidden;\n  appearance: none;\n  -webkit-appearance: none;\n  border-radius: 14px;\n  border: 1px solid rgba(186, 225, 255, 0.17);\n  background:\n    radial-gradient(ellipse 98% 84% at 84% -12%, color-mix(in srgb, var(--ag-swatch-b) 78%, transparent) 0%, transparent 63%),\n    radial-gradient(ellipse 80% 74% at 6% 112%, color-mix(in srgb, var(--ag-swatch-a) 44%, transparent) 0%, transparent 64%),\n    linear-gradient(145deg, var(--ag-swatch-base) 0%, var(--ag-swatch-end) 100%);\n  box-shadow:\n    0 8px 18px rgba(0, 0, 0, 0.24),\n    0 1px 0 rgba(255, 255, 255, 0.17) inset;\n  color: #F4FAFF;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  transform: translateZ(0);\n  transition: transform 0.2s var(--ag-ease), border-color 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;\n}\n\n.ag-swatch::before {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  z-index: 0;\n  border-radius: inherit;\n  background:\n    linear-gradient(118deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.035) 27%, transparent 48%),\n    linear-gradient(180deg, transparent 22%, rgba(2, 8, 18, 0.22) 54%, rgba(2, 8, 18, 0.84) 100%);\n  pointer-events: none;\n}\n\n.ag-swatch:hover {\n  transform: translateY(-2px);\n  border-color: rgba(208, 238, 255, 0.4);\n  filter: brightness(1.08) saturate(1.06);\n  box-shadow:\n    0 12px 24px rgba(0, 0, 0, 0.3),\n    0 1px 0 rgba(255, 255, 255, 0.25) inset;\n}\n\n.ag-swatch[data-active=\"true\"] {\n  border-color: color-mix(in srgb, var(--ag-glow) 82%, #FFFFFF);\n  box-shadow:\n    0 0 0 2px rgba(var(--ag-rgb-b), 0.28),\n    0 10px 24px rgba(0, 0, 0, 0.3),\n    0 0 22px rgba(var(--ag-rgb-b), 0.22),\n    0 1px 0 rgba(255, 255, 255, 0.3) inset;\n}\n\n.ag-swatch[data-active=\"true\"]:hover {\n  transform: translateY(-1px);\n}\n\n.ag-swatch-name,\n.ag-swatch-en {\n  position: absolute;\n  z-index: 1;\n  bottom: 9px;\n  display: block;\n  line-height: 16px;\n  pointer-events: none;\n  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.48);\n}\n\n.ag-swatch-name {\n  left: 10px;\n  font-size: 12px;\n  font-weight: 650;\n  letter-spacing: 0.045em;\n  color: #F5FAFF;\n}\n\n.ag-swatch-en {\n  right: 8px;\n  font-size: 7.5px;\n  font-weight: 650;\n  letter-spacing: 0.105em;\n  color: rgba(229, 243, 255, 0.67);\n}\n\n.ag-swatch-check {\n  position: absolute;\n  z-index: 2;\n  top: 7px;\n  right: 7px;\n  display: grid;\n  place-items: center;\n  width: 19px;\n  height: 19px;\n  border-radius: 50%;\n  border: 1px solid rgba(255, 255, 255, 0.42);\n  background: rgba(4, 14, 28, 0.52);\n  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.22);\n  color: #FFFFFF;\n  opacity: 0;\n  transform: scale(0.68);\n  -webkit-backdrop-filter: blur(10px);\n  backdrop-filter: blur(10px);\n  transition: opacity 0.18s ease, transform 0.22s var(--ag-ease);\n  pointer-events: none;\n}\n\n.ag-swatch-check svg {\n  display: block;\n  width: 12px;\n  height: 12px;\n}\n\n.ag-swatch[data-active=\"true\"] .ag-swatch-check {\n  opacity: 1;\n  transform: scale(1);\n}\n\n.ag-opacity-field {\n  margin-top: 16px;\n  padding-top: 15px;\n  border-top: 1px solid rgba(177, 220, 255, 0.105);\n}\n\n.ag-opacity-field .ag-field-head {\n  margin-bottom: 8px;\n}\n\n.ag-percent {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 48px;\n  height: 24px;\n  padding: 0 9px;\n  border-radius: 999px;\n  border: 1px solid rgba(var(--ag-rgb-b), 0.25);\n  background: linear-gradient(135deg, rgba(var(--ag-rgb-a), 0.18), rgba(var(--ag-rgb-b), 0.09));\n  color: #F3FBFF;\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 650;\n  font-variant-numeric: tabular-nums;\n  line-height: 1;\n  letter-spacing: 0.025em;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1);\n}\n\n.ag-range {\n  --ag-fill: 56%;\n  display: block;\n  width: 100%;\n  height: 28px;\n  margin: 0;\n  padding: 0;\n  appearance: none;\n  -webkit-appearance: none;\n  background: transparent;\n  cursor: pointer;\n  outline: none;\n  touch-action: manipulation;\n}\n\n.ag-range::-webkit-slider-runnable-track {\n  width: 100%;\n  height: 6px;\n  border-radius: 999px;\n  background:\n    linear-gradient(90deg, var(--ag-accent) 0%, var(--ag-accent-2) var(--ag-fill), rgba(152, 195, 235, 0.17) var(--ag-fill), rgba(152, 195, 235, 0.17) 100%);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.36) inset, 0 0 12px rgba(var(--ag-rgb-b), 0.16);\n}\n\n.ag-range::-webkit-slider-thumb {\n  width: 18px;\n  height: 18px;\n  margin-top: -6px;\n  appearance: none;\n  -webkit-appearance: none;\n  border-radius: 50%;\n  border: 1px solid rgba(255, 255, 255, 0.88);\n  background: radial-gradient(circle at 35% 28%, #FFFFFF 0%, #E1F7FF 38%, var(--ag-accent-2) 100%);\n  box-shadow:\n    0 0 0 4px rgba(var(--ag-rgb-b), 0.14),\n    0 2px 8px rgba(0, 0, 0, 0.48),\n    0 0 16px rgba(var(--ag-rgb-b), 0.55);\n  transition: transform 0.16s ease, box-shadow 0.16s ease;\n}\n\n.ag-range:hover::-webkit-slider-thumb {\n  transform: scale(1.1);\n  box-shadow:\n    0 0 0 5px rgba(var(--ag-rgb-b), 0.18),\n    0 2px 9px rgba(0, 0, 0, 0.5),\n    0 0 22px rgba(var(--ag-rgb-b), 0.72);\n}\n\n.ag-range:active::-webkit-slider-thumb {\n  transform: scale(0.98);\n}\n\n.ag-range:focus-visible::-webkit-slider-thumb {\n  box-shadow:\n    0 0 0 3px rgb(var(--ag-rgb-deep)),\n    0 0 0 5px var(--ag-glow),\n    0 0 22px rgba(var(--ag-rgb-b), 0.7);\n}\n\n.ag-range::-moz-range-track {\n  width: 100%;\n  height: 6px;\n  border-radius: 999px;\n  background: rgba(152, 195, 235, 0.17);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.36) inset;\n}\n\n.ag-range::-moz-range-progress {\n  height: 6px;\n  border-radius: 999px;\n  background: linear-gradient(90deg, var(--ag-accent), var(--ag-accent-2));\n}\n\n.ag-range::-moz-range-thumb {\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  border: 1px solid rgba(255, 255, 255, 0.88);\n  background: radial-gradient(circle at 35% 28%, #FFFFFF 0%, #E1F7FF 38%, var(--ag-accent-2) 100%);\n  box-shadow:\n    0 0 0 4px rgba(var(--ag-rgb-b), 0.14),\n    0 2px 8px rgba(0, 0, 0, 0.48),\n    0 0 16px rgba(var(--ag-rgb-b), 0.55);\n}\n\n.ag-range:focus-visible::-moz-range-thumb {\n  box-shadow:\n    0 0 0 3px rgb(var(--ag-rgb-deep)),\n    0 0 0 5px var(--ag-glow),\n    0 0 22px rgba(var(--ag-rgb-b), 0.7);\n}\n\n.ag-scale {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-top: 1px;\n  font-size: 10.5px;\n  line-height: 16px;\n  letter-spacing: 0.035em;\n  color: #809FBF;\n  user-select: none;\n  -webkit-user-select: none;\n}\n\n.ag-scale b {\n  font-weight: 550;\n  font-variant-numeric: tabular-nums;\n  color: #A9C5E2;\n}\n\n/* ----- 10. Smaller windows and motion preferences -------------------------- */\n\n@media (max-width: 880px) {\n  .ag-caption,\n  .ag-dot {\n    display: none;\n  }\n}\n\n@media (max-width: 520px) {\n  .ag-root {\n    right: 10px;\n  }\n\n  .ag-panel {\n    max-width: calc(100vw - 20px);\n    padding: 15px;\n    border-radius: 18px;\n  }\n\n  .ag-swatches {\n    gap: 7px;\n  }\n}\n\n/* DSH Desktop's supported minimum is a 520px content width. The Windows\n   capsule must stay after the native menus, so a popup opening from its left\n   edge would run past the right edge of the window at this size. Keep the\n   capsule in the caption row but pin its popup inside the viewport instead. */\n@media (max-width: 580px) {\n  html[data-windows-titlebar]:not([data-fullscreen]) .ag-panel {\n    position: fixed;\n    top: calc(var(--dsh-windows-titlebar-height, 40px) / 2 + 24px);\n    right: 12px;\n    left: auto;\n    transform-origin: top right;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .ag-panel {\n    animation: none;\n  }\n\n  .ag-capsule,\n  .ag-chevron,\n  .ag-reset,\n  .ag-swatch,\n  .ag-swatch-check,\n  .ag-range::-webkit-slider-thumb {\n    transition: none !important;\n  }\n}\n";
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

  },
});
