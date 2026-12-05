# 完整度清单（详细版）

在差距分析时使用此扩展清单。每项标记 ✅ / ❌ / N/A。

## 核心 API 与类型

- [ ] `props.ts` 导出类型化接口、默认值函数、slots、emits、expose
- [ ] 所有 props 有 JSDoc 与合理默认值
- [ ] Group props（如有）支持继承且子组件可覆盖

## 视觉与布局

- [ ] Variants 完全由 token 驱动（组件 SCSS 中无 hex）
- [ ] 尺寸修饰符（`xs`、`small`、`default`、`large`）通过 CSS 变量设置高度 / 内边距 / 字号 / 间距
- [ ] `block` 全宽修饰符
- [ ] 纯图标方形模式（适用时）
- [ ] prefix / suffix 插槽

## 状态与交互

- [ ] `disabled` 样式 + 阻止事件
- [ ] `loading` 显示 spinner、设置 `aria-busy`、阻止点击/提交、保持焦点
- [ ] hover / active 样式（disabled 或 loading 时排除）
- [ ] 使用 token 的 `focus-visible` ring
- [ ] 尊重 `prefers-reduced-motion`（无 scale，备用 spinner 动画）

## 多态

- [ ] `as` 属性（字符串或 Component）
- [ ] 传入 `href` 时自动渲染为 `<a>`
- [ ] `target="_blank"` 时自动添加 `rel="noopener noreferrer"`
- [ ] `asChild` 将 class、attrs、events 合并到默认插槽的唯一子元素
- [ ] button 与 anchor 的属性集正确（`<a>` 上不输出 `type`/`disabled`）

## 无障碍

- [ ] 正确的 `aria-disabled` / `aria-busy`
- [ ] 纯图标按钮要求/文档说明 `aria-label`
- [ ] 键盘可操作
- [ ] 必要时的焦点管理（如对话框）

## 文档

- [ ] VitePress 页面为每个主要功能提供独立章节
- [ ] 每个章节包含可运行的 Playground 示例
- [ ] 完整 API 表格（Props、Events、Slots、Expose、Group）
- [ ] 指引说明（如“纯图标按钮请提供 aria-label”）

## 测试

- [ ] 单元测试覆盖 prop 渲染、状态类、事件阻止
- [ ] 多态测试（as、href、asChild）
- [ ] a11y 属性测试
- [ ] Group 继承测试（如有）

## 一致性

- [ ] 命名与 token 使用对齐 Button 参考实现
- [ ] 亮/暗色 + ConfigProvider 覆盖正常
- [ ] 未引入新的硬依赖
