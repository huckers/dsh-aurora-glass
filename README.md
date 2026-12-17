# 渊光 Aurora Glass

**DeepSeek Harness 的深海蓝毛玻璃 UI 主题插件。**

> A deep-sea, frosted-glass UI theme for DeepSeek Harness — six palettes, live glass opacity, and native-first controls.

[![CI](https://github.com/huckers/dsh-aurora-glass/actions/workflows/ci.yml/badge.svg)](https://github.com/huckers/dsh-aurora-glass/actions/workflows/ci.yml)

默认「深渊蓝」从墨蓝深海出发，把冷蓝、冰青的光留在磨砂玻璃之后。标题栏里的**外观胶囊**紧随原生「应用 / 编辑」菜单，随手切换六套配色与玻璃通透度，同时保留官方 logo、字标、收缩按钮、会话操作与系统窗口控件。

![渊光 Aurora Glass：深渊蓝默认主题与展开的光感调节面板](docs/abyss-toolbar.png)

*展开「光感调节」：六套配色与 40%–90% 不透明度滑杆，当前为 深渊蓝 · 68%。*

![收起面板后的深渊蓝界面](docs/abyss-toolbar-closed.png)

*收起面板：胶囊保留当前配色与不透明度读数，界面回归完整视野。*

> **关于配图**
> 两张 1440 × 900 图片均由仓库中真实构建的 `client.js` 在隔离的展示宿主中渲染，用来展示最终配色、标题栏布局和面板外观。对话文案、侧栏条目、Windows 标题栏、菜单与窗口按钮是展示场景示意；图中的鲸鱼与 `deepseek HARNESS` 字标是用于说明左对齐位置的示意绘制，并非官方素材或本机实机截图。实际运行时，官方 logo、字标及窗口控件均由 DSH 与系统原生提供。

## 项目标识

| 项目 | 规范名称 |
| --- | --- |
| 展示名称 | **渊光 Aurora Glass** |
| GitHub 仓库 | [`huckers/dsh-aurora-glass`](https://github.com/huckers/dsh-aurora-glass) |
| npm 包名 | `dsh-aurora-glass` |
| DSH bundle / 插件 ID | `dsh-aurora-glass` |
| 许可证 | [MIT](LICENSE) |

本仓库是独立的社区主题插件，不是 DeepSeek 官方项目，也不修改 DSH 官方源码。

## 亮点

- **默认即深渊蓝**：首次启用就是 `深渊蓝 / 68%`，不跟随系统浅色；冷蓝、冰青与墨海底是这套主题最完整的表达。
- **六套色，一套材质语言**：深渊蓝、极光青、星云紫、雾海蓝、暮光金、落霞红。每套预设同时驱动 DSH 原生语义色（按钮、菜单、文字、代码、输入区）与玻璃材质中的光晕、描边和强调色。
- **长在标题栏里的调节器**：Windows 桌面非全屏时，胶囊与原生菜单同排、紧随其右；折叠侧栏时随原生菜单位置一起左移。全屏或非 Windows 环境则降级到内容区右上角。
- **透明度看得见，也留得住**：拖动滑杆在 `40%–90%` 间无级调节并实时预览，松手后的选择写入本地存储；重置一键回到 `深渊蓝 / 68%`。
- **官方元素各就各位**：左上角官方鲸鱼 logo、字标、标题栏收缩控件、折叠态新会话按钮，以及右上角会话操作按钮和系统窗口按钮，都保持宿主原生位置与行为。
- **全屏阅读也清晰**：侧栏全屏阅读 Markdown 时，玻璃材质随真实内容宿主一起放大，不在旧轨道留下线条；阅读底板设可读性下限，低透明度下也不会与底层对话叠字。
- **原生集成，可逆卸载**：主题注册到 `ctx.theme`，工具条通过 `shell.overlay` 挂载并以 Portal 移至独立顶层；停用或热卸载后自动恢复宿主原有主题与界面。

## 配色预设

| ID | 名称 | 主强调色 | 副强调色 | 氛围 |
| --- | --- | --- | --- | --- |
| `abyss` | **深渊蓝（默认）** | `#268FFF` | `#4CE5DA` | 冷蓝、冰青、墨海底 |
| `aurora` | 极光青 | `#10C7A6` | `#6CF3D0` | 极光划过青绿海面 |
| `nebula` | 星云紫 | `#6962FF` | `#BD72FF` | 靛紫星云与遥远微光 |
| `fog` | 雾海蓝 | `#6CA9D5` | `#C1DDF0` | 低饱和、克制的雾蓝 |
| `ember` | 暮光金 | `#FF9E44` | `#FFD16D` | 深蓝之上的一抹暖橙余晖 |
| `crimson` | 落霞红 | `#FF5F96` | `#FF9A80` | 玫红与珊瑚色的晚霞 |

六套配色都保留深色玻璃基底，因此无论选哪一套，界面都能维持统一的深邃感与可读性。

## 材质与设计

| 层次 | 处理 |
| --- | --- |
| 背景 | 三层低对比径向冷光 + 52px 蓝白技术网格 + 深海渐变，静止不闪烁 |
| 左侧栏 | 深蓝渐变磨砂、细冷光描边、大半径背板模糊与轻微饱和度提升 |
| 对话区 | 透明画布、玻璃标题过渡、用户气泡冷光描边、代码块磨砂底 |
| 输入区 | 双层渐变玻璃、顶部高光与聚焦光晕；发送按钮采用当前强调色 |
| 右侧栏 | 停靠时为玻璃面板；全屏时材质跟随实际内容宿主铺满，正文保留高可读底板 |
| 浮层 | 菜单、提示与弹窗使用较实的深蓝玻璃，以可读性优先 |
| 外观工具条 | 紧凑玻璃胶囊 + 下展圆角面板；色板预览当前配色，滑杆带渐变进度与发光滑块 |

**光感调节面板**包含六枚带配色预览的色板、`40%–90%` 不透明度滑杆和重置按钮。选中色板有勾选标记，重置在默认状态下禁用。胶囊与全部控件可键盘操作；`Esc` 或点击面板外可收起，`Esc` 关闭后焦点回到胶囊。

## 安装

### 环境要求

- **DSH Desktop**。包清单通过 `engines.dsh` 声明兼容区间 `^0.3.0-rc.3`，即从 `0.3.0-rc.3` 起的 `0.3.x` 版本；当前实机回归版本为 Windows DSH Desktop `0.3.0-rc.3`。
- Windows 10/11 的桌面标题栏布局是完整效果的目标环境；其他桌面系统会使用内容区右上角的降级位置，尚未逐一实机验证。
- 安装与运行**不需要**额外安装 Node.js；只有开发和自测才需要 Node.js（当前使用 v24.12.0）。

### 从 GitHub 安装

插件包就在仓库根目录，当前通过本地目录安装，无需先发布到 npm：

```powershell
git clone https://github.com/huckers/dsh-aurora-glass.git
```

1. 打开 DSH Desktop 的 **插件** 页面。
2. 选择添加本地插件 / 目录，指向刚克隆的 `dsh-aurora-glass` 仓库根目录（包含 `package.json` 的那一层）。
3. 确认插件行 `渊光 Aurora Glass` 已启用。安装为本地链接后，DSH 会按当前配置档案加载它；如果界面尚未出现胶囊，可重启 DSH 或重新启用该插件。
4. 在标题栏「应用 / 编辑」之后找到显示当前配色与透明度的玻璃胶囊，点击打开面板。

> 请不要直接选择 `preview/` 或 `docs/`。它们分别是设计存档和配图，不是插件入口。

更新时在仓库根目录执行 `git pull`，然后重启 DSH 或重新启用插件。卸载 / 停用可在 DSH 的插件页面完成；本主题不修改官方安装文件。

### 日常使用

1. 点开玻璃胶囊，点选任意色板预览整套界面。
2. 拖动滑杆调节玻璃通透感，当前读数实时更新；松手后保存。
3. 点「重置」恢复 `深渊蓝 / 68%`；点面板外或按 `Esc` 收起。
4. 退出右侧栏全屏请使用 DSH 原生控件；主题会随停靠 / 全屏状态自动调整材质。

想恢复原生界面，请在插件管理器中停用本插件。停用会注销自定义主题、撤回工具条、移除材质并恢复进入前的 DSH 外观偏好；本地偏好保留，重新启用可恢复上次配色与透明度。

### 偏好保存

- 当前设置保存在 `localStorage['dsh-aurora-glass.settings.v1']`，形如 `{ "preset": "abyss", "opacity": 0.68 }`；不透明度在界面中以整数百分比显示。
- 旧版 `@local/dsh-ui-aurora-glass` 开发安装使用的 `dsh-ui-aurora-glass.settings.v1` 会在首次挂载时自动迁移到新键，已有配色与透明度不会丢失。
- 自定义主题只在本次运行中向 DSH 注册，不会写入宿主偏好。重新打开时会自动恢复上次的配色与透明度。
- 插件启用期间，如果从 DSH「设置 → 外观」切换了原生浅色 / 深色 / 跟随系统，主题会重新应用当前选择，避免原生浅色文字落在深海蓝玻璃上。想真正使用原生主题，请先停用本插件。

## 开发与验证

仓库无第三方运行依赖，也无需安装依赖或启动构建服务。修改 `src/client/` 后从仓库根目录运行：

```powershell
npm run build   # src/client → 自包含的 client.js（内联 CSS 与运行时）
npm run check   # 发布元数据、清单、主题生命周期、迁移与关键选择器检查
```

`client.js` 是提交到仓库的构建产物，请勿直接编辑。CI 会在 Node.js 24 上重新构建、运行检查，并确认提交的 `client.js` 与源码一致。

`npm run check` 会检查发布身份与仓库元数据、manifest、双语 locale、MIT 许可、图标、ESM 加载、六套 token 与 CSS 一致性、透明度边界与持久化、旧偏好迁移、损坏存储回退、卸载恢复、Portal 顶层与关键选择器。

### 浏览器展示与自测

`test/visual-harness.html` 是零依赖的视觉自测台：轻量 React 兼容渲染器 + 模拟 DSH 宿主 + 真实 `client.js`，不是上线运行时代码。直接用浏览器打开即可手动点按，并支持：

- `?selftest=1`：运行 DOM 交互断言，结果写入 `data-selftest`。
- `?readme=1&open=1&audit=1`：README 第一张展开状态展示图的渲染视图。
- `?readme=1`：README 第二张面板收起状态展示图的渲染视图。

`?readme=1` 会为展示套上一层示意性的 Windows 标题栏与品牌字标；这些装饰只存在于自测页面，上线 bundle 不会绘制假标题栏或覆盖官方 logo。`docs/` 中两张 PNG 即由该模式经 Edge 无头渲染生成。

## 实现要点

- **作用域隔离**：材质规则全部限定在 `body[data-dsh-aurora="active"]` 之下；工具条使用独立的 `.ag-*` 类名，不修改 DSH 原生组件的类名。
- **精确命中宿主标记**：输入卡片通过真实标记 `[data-composer-card]`、`[data-composer-dock]` 定位；Windows 标题条按 `html[data-windows-titlebar]` 命中。胶囊用 `--dsh-windows-titlebar-height` 在标题栏内垂直居中，并读取 DSH 自己的 `--dsh-windows-menu-start` 排在菜单之后。
- **磨砂不困住官方固定控件**：侧栏磨砂绘制在自身的 `::before` 材质层，而不是直接把 `backdrop-filter` 加在侧栏列上。这样官方的 `position: fixed` 收缩按钮、新会话按钮及品牌 logo / 字标不会因滤镜创建新的包含块而被裁剪或偏移。右栏同理。
- **独立顶层，让位于官方交互**：工具条注册于 `shell.overlay`，实际通过 `react-dom.createPortal` 渲染到 `<body>` 下的独立 `position: fixed; z-index: 80` 层。它高于侧栏、全屏右栏、浮动面板和抽屉，低于官方悬停卡、菜单、模态框与消息条，因此不会被右栏压住，也不会占用标题栏布局或抢走官方按钮的位置。
- **全屏阅读面重新落笔**：当 `[data-sidebar-right-panel="fullscreen"]` 出现时，撤掉固定在旧轨道上的停靠材质，改为把渐变、磨砂与左侧内光绘制到真正铺满的 `[data-dockkit-host="dock"] > [data-dockkit-column][data-dockkit-content]` 上。不给面板根节点加滤镜或隔离，官方浮层仍按原生方式定位。
- **可读性下限**：全屏阅读材质顶部使用 `clamp(90%, opacity + 16%, 97.5%)`，底部使用 `clamp(92%, opacity + 20%, 98.5%)`，并配以 38px 背板模糊。因此总滑杆拉到最低 `40%` 时，Markdown 仍有足够深的底色，不会直接叠在对话文字上。
- **主题协调与清理**：监听 `theme/change`，仅当外部切走主题时在微任务中重新选中当前 `aurora-glass-*`；卸载时解除监听与工具条、恢复宿主原有偏好、注销六个自定义主题并清理标记与样式。

## 兼容性与边界

- 这是 **DSH 渲染层内的玻璃拟态**：模糊来自界面背后的光晕、网格与渐变，不会让 Electron 窗口变成系统级透明，也不会模糊桌面壁纸。
- 真实玻璃效果依赖 Chromium 的 `backdrop-filter`；不支持该属性的旧内核会退化为半透明深蓝面板。部分标题条装饰使用 `:has()`，旧内核会省略这类装饰，但主题色、工具条与原生 token 不受影响。
- 当前适配基于 DeepSeek Harness 桌面版现有的语义 token 与少量稳定 DOM 标记。DSH 大幅升级后，如个别控件层叠不理想，请运行 `npm run check` 并按新的 DOM 标记调整 `src/client/styles.css`。
- 本主题不是无障碍高对比模式；系统开启「减少动态效果」时会取消面板与按钮的过渡动画。
- `localStorage` 损坏或写入被拒绝不影响当前会话使用；超出 `40–90` 的透明度会被夹取，非数字回退到 `68%`。
- 浏览器自测台是开发验证工具，不等同于完整 DSH Desktop 的端到端验收。此前的正式构建已在 Windows DSH Desktop 中回归：展开 / 折叠侧栏、右栏停靠 / 全屏 / 抽屉、`520×600` 至宽屏、六色切换、透明度极值、重置与恢复出厂，以及官方 logo、右上角操作和系统按钮的位置。发布前更名未改变任何视觉规则。

## 项目结构

| 路径 | 作用 |
| --- | --- |
| `package.json`、`index.js`、`cordis.patch.yml`、`locale/`、`icon.svg` | 插件元数据、薄入口、DSH 声明、双语信息与图标 |
| `src/client/runtime.js` | 六套配色数据、原生主题 token、工具条 React 元素、偏好存取、迁移、注册与清理 |
| `src/client/styles.css` | 全部材质、组件覆盖、工具条、响应式与减少动态效果规则 |
| `client.js` | 已构建的前端 bundle；请修改源码后重新生成，不要直接手改 |
| `scripts/build.mjs` | 将 CSS 内联进自包含 bundle，输出到 `client.js` |
| `scripts/check.mjs` | 自动静态校验、发布元数据与宿主模拟检查 |
| `test/visual-harness.html` | 浏览器视觉自测台与 README 展示模式 |
| `docs/*.png` | README 使用的展开 / 收起状态展示图 |
| `preview/` | 立项阶段的设计提案与概念图存档，非当前界面截图，也不是运行时代码 |
| `.github/workflows/ci.yml` | GitHub Actions 持续集成：重建、检查和产物一致性 |
| `LICENSE` | MIT 开源许可证 |

更多设计背景可参阅 [设计提案存档](preview/DESIGN-PROPOSAL.md)。它记录了从灵感、色板到定稿的过程，其中早期示意图与当前实现可能不同，请以本文展示图和真实插件为准。

## 许可证

[MIT License](LICENSE) © 2026 hucker。

DeepSeek、DeepSeek Harness 及相关名称、标识归其权利人所有；本项目是非官方的社区主题，不代表或受其背书。
