---
name: peili-docs-guide
description: >-
  Documentation maintenance standards and workflow for PeiliUI VitePress docs.
  Use whenever adding, updating, splitting, or reviewing files under docs/
  (component pages, demo Vue SFCs, guide pages, components overview, or TypeDoc API configs).
---

# PeiliUI 文档维护规范

维护 `docs/` 下的组件文档、指南页面、Demo 示例与 TypeDoc API 配置时，遵循以下规范与流程。

## 1. 写作原则（受众边界）

- **面向使用者，不写内部备忘**：直接说明当前能力与用法。**禁止**在对外文档中写入历史重构对比、架构决策或团队分工口吻（例如「不再使用 Element 式……」「对齐 shadcn……」「不再自动展开 50…950」「仍用……」「谁改：库维护者」）；这类信息只放 `plans/` 或提交说明。
- **隐藏内部实现细节**：不对外暴露内部 `50…950` 颜料盘色阶或内部变量名；主题文档只面向语义 token 与公开 API（`useTheme()`、`ConfigProvider`）。
- **自包含可复制**：不要把读者踢回 README，配置步骤（如 UnoCSS preset）直接给出准确的代码片段。
- **使用自然中文术语，避免英文直译腔**：遵循下方术语对照表，以国内主流设计系统（Ant Design / TDesign / Arco / Element Plus）的习惯用法为准。

### 常用中英文术语对照

| 英文概念 / 场景                            | 推荐中文表达                                  | 避免使用                                 |
| ------------------------------------------ | --------------------------------------------- | ---------------------------------------- |
| `surface`（card / popover / secondary）    | 卡片背景 / 浮层背景 / 默认样式 / 柔和浅底     | ~~卡片表面~~、~~浮层表面~~、~~次要表面~~ |
| `secondary`                                | 次要 / 次要样式 / 辅助说明                    | ~~次要表面~~、~~低视觉权重~~             |
| `outline`                                  | 描边 / 线框样式                               | ~~描边浮层表面~~                         |
| `ghost`                                    | 透明 / 幽灵 / 无边框样式                      | —                                        |
| `inverted`                                 | 深色反色 / 反色提示                           | ~~高对比反色引导~~                       |
| `destructive`                              | 危险（如「危险按钮」「危险操作确认」）        | ~~破坏性确认~~、~~破坏性操作~~           |
| `primary` / `success` / `warning` / `info` | 主要（主色）/ 成功 / 警告 / 信息              | 避免同义词混用                           |
| `dirty form`                               | 未保存表单 / 未保存更改                       | ~~脏表单~~                               |
| `rich slots` / `rich content`              | 多插槽扩展 / 自定义内容                       | ~~富插槽~~、~~富内容卡片~~               |
| `z-index floor`                            | 默认层级起点 / 自动递增层级                   | ~~语义底~~（内部实现术语）               |
| `combobox`                                 | 下拉触发控件 / `combobox` 元素                | ~~组合框元素~~                           |
| `skip delay`（Tooltip 组）                 | 组内无延迟切换 / 快速切换                     | ~~工具栏快切~~、~~提示组快切~~           |
| `accessible name`                          | 无障碍标签（直接写「提供 `aria-label`」更佳） | 避免在普通文案里生硬堆砌「无障碍名称」   |

## 2. 组件页结构与 Demo 规范

完整页面骨架模板见 [references/component-doc-template.md](./references/component-doc-template.md)。

- **一个 Demo 只讲一件事**：按场景拆分为语义化文件（如 `demo-basic.vue`、`demo-clearable.vue`、`demo-disabled.vue`、`demo-sizes.vue`、`demo-slot.vue`），禁止把所有状态揉进单个 `demo1.vue`。
- **禁止跨职责噪音**：Light/Dark 切换与 `ConfigProvider` 局部换肤统一在 `docs/components/config-provider.md` 与 `docs/guide/design-tokens.md` 展示，不要在其他组件页内再造换肤按钮。
- **适配明暗主题**：Demo 样式必须消费语义 token（如 `rgb(var(--pl-card))`、`rgb(var(--pl-card-foreground))`、`rgb(var(--pl-muted-foreground))`、`rgb(var(--pl-border))`），**禁止硬编码 `#fff` / `#000`**。
- **友好交互反馈**：演示事件触发（如 `command`、`change`）时在页面内渲染状态文案，**禁止使用 `window.alert` / `confirm`**。
- **可独立运行**：Demo 统一从 `peili-ui` 导入组件与类型（确保点击 Demo 操作栏的 Playground 可直接运行），避免依赖仓库内部相对路径。

## 3. API 区块规范

- **以源码为准**：编写或更新 API 表格前，必须先读取对应的 `packages/<pkg>/src/props.ts`（及主 `.vue` 文件），逐项核对属性名、类型、默认值、事件、插槽与 Expose 方法，禁止凭记忆填写。
- **页内精简表格 + 完整类型链接**：
  - 使用 `## API`，其下按需包含 `### Props`、`### Events`、`### Slots`、`### Expose`（以及选项接口如 `### SelectOption`）表格；
  - TypeDoc 链接统一归入 `### 完整类型定义` 的无序列表（`- [XxxProps](../api/Xxx/interfaces/XxxProps.md)`），**禁止用多个 `##` 二级标题列链接**以免污染右侧大纲。

## 4. 新增或变更组件时的联动清单

1. **组件文档与示例**：新增/更新 `docs/components/<name>.md` 与 `docs/demo/<name>/demo-*.vue`（删除被替代的旧 `demo1.vue`）。
2. **导航与总览页**（新增或重命名组件时必改）：
   - 更新 `docs/configs/components.json`（左侧边栏）；
   - 更新 `docs/components/index.md`（组件总览卡片）。
3. **产物与 API 同步**：
   - 若修改了 `packages/` 下的组件代码或样式，先执行 `pnpm run build:ui`（文档依赖已构建的 `peili-ui/style/index.css` 与 `packages/icons/dist/icons.json`）；
   - 若新增组件或修改了 `props.ts`，执行 `pnpm --filter @peili-ui/docs run api` 重新生成 `docs/api/` 并更新 `docs/configs/api.json`。

## 5. 验收检查

提交或交付前依次确认：

1. **ESLint 检查**（确保 Demo 与文档组件无报错）：
   ```bash
   pnpm exec eslint --ext .ts,.vue docs/demo/ docs/scripts/typedoc.ts
   pnpm exec eslint --no-ignore docs/.vitepress/components/Demo.vue
   ```
2. **全站构建验证**（串联 TypeDoc 生成与 VitePress 打包）：
   ```bash
   pnpm --filter @peili-ui/docs run build
   ```
3. **文案自查**：确认新增/修改的 markdown 中无内部变更备忘口吻、无失效相对链接、无硬编码浅色背景。
