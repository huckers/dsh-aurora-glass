# 渊光 Aurora Glass

为 **DeepSeek Harness** 桌面端打造的深海蓝毛玻璃 UI 主题。默认「深渊蓝」从墨蓝深海出发，把冷蓝、冰青的光留在磨砂玻璃之后；右上角的外观胶囊紧随系统原生菜单，随时切换六套配色与玻璃通透度。

![渊光 Aurora Glass：深渊蓝默认主题与展开的光感调节面板](aurora-glass/docs/abyss-toolbar.png)

## 你可以得到什么

- **一套完整的深海玻璃界面**：背景冷光、科技网格、磨砂侧栏、玻璃输入卡片与深蓝浮层。
- **六套配色预设**：深渊蓝（默认）、极光青、星云紫、雾海蓝、暮光金、落霞红；切换会同时更新材质层与 DSH 原生控件颜色。
- **标题栏里的外观工具条**：Windows 桌面端与「应用 / 编辑」同一排、紧随其后的玻璃胶囊，不覆盖官方 logo、收缩按钮、右上角操作或系统窗口按钮。
- **40%–90% 不透明度**：默认 68%，滑杆即时预览、自动保存，一键重置。
- **为全屏阅读优化**：右侧栏全屏阅读 Markdown 时背景随内容区铺满，不残留旧轨道线条，低透明度下仍有清晰可读的深蓝底板。

![收起面板后的深渊蓝界面](aurora-glass/docs/abyss-toolbar-closed.png)

> 配图是真实构建产物在隔离展示宿主中的渲染效果，其中的对话、标题栏、菜单与品牌标记为展示场景示意，并非本机实机截图。完整说明见插件文档。

## 仓库导航

| 目录 | 内容 |
| --- | --- |
| [`aurora-glass/`](aurora-glass/README.md) | 可安装的 DSH 主题插件、源码、测试与完整文档 |
| [`preview/`](preview/DESIGN-PROPOSAL.md) | 立项阶段的设计提案与概念图存档（非当前实现截图） |

## 快速开始

插件包位于 `aurora-glass/`，无第三方运行依赖，也不需要构建服务。已通过本地链接装入 DSH Desktop 开发档案；在 DSH 中启用后即可看到标题栏胶囊。

```powershell
cd aurora-glass
node scripts/build.mjs   # 由 src/client 重新生成自包含的 client.js
node scripts/check.mjs   # 运行清单与宿主模拟检查
```

更详细的功能介绍、配色表、使用方式、实现要点与兼容性说明，请阅读 **[插件说明](aurora-glass/README.md)**。
