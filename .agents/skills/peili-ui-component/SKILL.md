---
name: peili-ui-component
description: '开发或迭代完善 PeiliUI Vue 3 组件至生产可用完整度。用于新建组件、完善现有组件（Button、Input、Select 等）、对照完整度清单审查，或在组件库中建立统一开发流程。'
type: workflow
lifecycle: active
---

# PeiliUI 组件开发 —— 自我迭代工作流

每当开发或完善 PeiliUI 组件时使用本 skill。它把成熟 Button 组件的标准固化成可重复的自我迭代流程，让其他组件也能达到同样完整度，无需反复询问。

## 完整度清单（交互组件目标）

在宣布组件“完成”前，对照此清单检查。并非每一项都适用于所有组件（纯展示类可跳过 loading 等），但默认尽量覆盖。

| 类别             | 要求                                                                                                                                            |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **Variants**     | 语义变体，由 token 驱动（`default`、`secondary`、`destructive`、`outline`、`ghost`、`link` 或等效）。禁止硬编码颜色。                           |
| **Sizes**        | 至少支持 `xs` / `small` / `default` / `large`（或库统一尺寸集）。高度、内边距、字号、间距通过组件 token（`--pl-*-height` 等）控制。             |
| **States**       | `disabled`、`loading`（带 spinner + `aria-busy` + 阻止交互）、hover/active、focus-visible ring。支持 `prefers-reduced-motion`。                 |
| **Content**      | 默认插槽 + `#prefix` / `#suffix`。必要时支持纯图标模式。                                                                                        |
| **Layout**       | 有用时支持 `block`（全宽）。                                                                                                                    |
| **Polymorphism** | `as` 属性 + 传入 `href` 时自动渲染 `<a>` + `asChild`（将 props/样式合并到唯一子元素）。`target="_blank"` 时自动补 `rel="noopener noreferrer"`。 |
| **Composition**  | 若控件常成组使用，提供 Group 组件（如 ButtonGroup）；通过 context 支持继承 variant/size/disabled。                                              |
| **A11y**         | 正确 role、`aria-disabled`、`aria-busy`、纯图标按钮的 `aria-label` 指引、焦点管理、键盘操作。                                                   |
| **API**          | `props.ts` 中完整类型化的 props/emits/slots/expose，合理默认值。                                                                                |
| **Styles**       | SCSS/CSS 仅使用语义 token + 组件 token。禁止裸 hex。支持亮/暗色。                                                                               |
| **Docs**         | VitePress 页面，每个主要功能都有可运行的 Playground 示例 + 完整 API 表格。                                                                      |
| **Tests**        | 单元测试覆盖 props、状态、多态、a11y 属性、loading/disabled 时阻止点击。                                                                        |

## 自我迭代工作流

对每个组件（新建或现有）执行以下步骤。重复评估步骤，直到清单满足。

1. **定位与盘点**

   - 找到源码：`packages/<component>/src/`（`*.vue`、`props.ts`、`*.scss`、测试）。
   - 阅读当前 props、模板、样式以及文档页（`docs/components/<name>.md` 或等效）。
   - 记录已使用的 token 以及相关 group/context 模式。

2. **差距分析**

   - 对照上方完整度清单打分。
   - 列出具体缺失项（例如“缺少 size 属性”“缺少 asChild”“文档无 loading 示例”）。
   - 优先级：尺寸 + loading + a11y 优先，其次多态，再组/文档打磨。

3. **实现**

   - 更新 `props.ts`：新增 props、类型、默认值、slots、emits、expose。
   - 扩展 Vue 组件：computed classes、多态的 attrs 处理、loading spinner（优先纯 SVG）、事件守卫。
   - `asChild`：使用或创建 Slot 辅助，克隆唯一子元素并合并 class/attrs/events。
   - 更新 SCSS：尺寸修饰符、loading/icon/block 类、focus-visible、reduced-motion。所有颜色走 token。
   - 添加/扩展单元测试。

4. **文档**

   - 扩展 VitePress 页面，按新功能增加对应章节。
   - 每个章节需简短说明 + 实际运行该功能的 Playground 示例。
   - 更新 API 表格（Props、Events、Slots、Expose、Group props 等）。

5. **重新评估**

   - 重新阅读更新后的源码与文档。
   - 再次对照清单打分。若仍有差距，返回步骤 3。
   - 确认亮/暗色及通过 ConfigProvider 的 token 覆盖仍然正常。

6. **一致性检查**
   - 命名、token 使用、模式与参考 Button 实现保持一致。
   - 若出现可复用模式（如更好的 Slot 辅助），提取到 `packages/shared` 或 styles。

## 参考实现

成熟的 Button 是黄金标准。不确定时，对齐其结构：

- `props.ts` — 详尽类型化接口 + 默认值
- `button.vue` — 解析后的 props（支持 group 继承）、`component` / Slot 双渲染、loading SVG、点击守卫
- `button.scss` — 尺寸修饰符、状态类、focus-visible、spinner 动画
- 文档页 — 功能章节 + 完整 API 表格
- 测试覆盖清单项

详见 `references/checklist.md`（扩展清单）和 `references/button-patterns.md`（从 Button 提取的具体代码模式）。

## 常见问题

| 问题                        | 解决                                                           |
| --------------------------- | -------------------------------------------------------------- |
| asChild 破坏 loading/prefix | 确保 Slot 辅助能接收并在克隆子元素内渲染 loading/prefix 内容。 |
| 主题切换时 token 不更新     | 确认 CSS 变量设置在组件上或从 ConfigProvider / theme 继承。    |
| Group 继承被忽略            | 检查 provide/inject 上下文，子组件优先使用自身 prop。          |
| 文档 playground 过期        | 重新构建文档（先 `build:ui` 再 `pnpm run docs`）或清缓存。     |

## 何时停止

仅在以下条件全部满足时停止：

- 清单已完整（或有意 N/A 的项已说明），
- 文档为所有主要功能提供可运行 playground，
- 新路径测试通过，
- 亮/暗色视觉检查正确。
