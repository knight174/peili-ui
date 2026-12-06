# Alert 警告提示

用于在页面文档流中常驻展示重要状态、规则说明、表单校验汇总或系统公告横幅；若需展示事件触发的非阻塞浮层通知，请使用 [Toast 轻提示](./toast.md)。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

通过 `title` 与 `description`（或默认插槽）展示页内状态信息。默认按语义自动映射无障碍角色（`destructive` 为 `role="alert"`，`warning` / `success` / `info` / `primary` 为 `role="status"`，其余为 `role="note"`）。

:::demo

../demo/alert/demo-basic.vue

:::

## 语义变体

支持 `default`（默认）、`secondary`（次要）、`inverted`（深色反色）、`primary`（主要）、`destructive`（危险）、`success`（成功）、`warning`（警告）与 `info`（信息）八种语义变体，全部由语义 token 驱动并自动适配明暗主题。

:::demo

../demo/alert/demo-variants.vue

:::

## 视觉风格与横幅模式

通过 `appearance` 在 `soft`（柔和浅底，默认）、`outline`（描边）、`accent`（左侧强调色条）与 `solid`（实色填充）之间切换；设置 `banner` 与 `center` 可渲染为适合页面顶部的通栏公告横幅。

:::demo

../demo/alert/demo-appearance.vue

:::

## 尺寸与宽度

支持 `xs`、`small`、`default`、`large` 四档尺寸，通过 `--pl-alert-*` 组件 token 控制内边距、间距、字号与圆角；默认全宽显示（`block: true`），设置 `:block="false"` 可按内容自适应宽度。

:::demo

../demo/alert/demo-sizes.vue

:::

## 可关闭与异步拦截

设置 `closable` 显示关闭按钮（支持受控 `v-model` 与焦点内按 `Escape` 键关闭）；传入 `before-close` 可在关闭前执行同步或异步拦截，返回 `Promise` 时会自动进入加载态，返回 `false` 则阻止关闭。

:::demo

../demo/alert/demo-closable.vue

:::

## 操作按钮与多插槽扩展

通过 `action` 属性配置内置快捷操作按钮或外链，也可以通过 `#prefix` / `#icon`、`#title`、`#default`、`#suffix` / `#action`、`#close`、`#loading` 插槽灵活扩展内容。

:::demo

../demo/alert/demo-slots-actions.vue

:::

## 加载态与禁用态

设置 `loading` 会展示旋转加载指示器、设置 `aria-busy="true"` 并阻止关闭与操作点击（且自动避免使用打断式 `role="alert"`）；设置 `disabled` 会标注 `aria-disabled="true"` 并禁用内部交互。

:::demo

../demo/alert/demo-states.vue

:::

## 多态渲染与提示组

传入 `href` 时自动渲染为 `<a>`（`target="_blank"` 自动补充 `rel="noopener noreferrer"`），支持 `as` 自定义标签与 `asChild` 透传合并；使用 `PlAlertGroup` 可统一管理一组提示的间距、外观变体、视觉风格、尺寸与可关闭态，子组件传参优先覆盖。

:::demo

../demo/alert/demo-polymorphic.vue

:::

## API

### PlAlert Props

| 属性                     | 说明                                                                    | 类型                                                                                                       | 默认值       |
| ------------------------ | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------ |
| `modelValue` / `v-model` | 是否显示（未传时为非受控模式）                                          | `boolean`                                                                                                  | `undefined`  |
| `defaultOpen`            | 非受控模式下的初始显示状态                                              | `boolean`                                                                                                  | `true`       |
| `title`                  | 标题文本（未提供 `#title` 插槽时使用）                                  | `string`                                                                                                   | `''`         |
| `description`            | 描述文本（未提供默认插槽时使用）                                        | `string`                                                                                                   | `''`         |
| `variant`                | 语义变体（在 `PlAlertGroup` 内可继承）                                  | `'default' \| 'secondary' \| 'inverted' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | `'default'`  |
| `appearance`             | 视觉风格（在 `PlAlertGroup` 内可继承）                                  | `'soft' \| 'outline' \| 'solid' \| 'accent'`                                                               | `'soft'`     |
| `size`                   | 尺寸（在 `PlAlertGroup` 内可继承）                                      | `'xs' \| 'small' \| 'default' \| 'large'`                                                                  | `'default'`  |
| `showIcon`               | 是否显示状态图标（在 `PlAlertGroup` 内可继承）                          | `boolean`                                                                                                  | `true`       |
| `icon`                   | 自定义 `PlIcon` 图标名（未传时按 `variant` 匹配）                       | `string`                                                                                                   | `undefined`  |
| `bordered`               | 是否显示边框（在 `PlAlertGroup` 内可继承）                              | `boolean`                                                                                                  | `true`       |
| `banner`                 | 通栏横幅模式（移除圆角与左右边框；在 `PlAlertGroup` 内可继承）          | `boolean`                                                                                                  | `false`      |
| `block`                  | 是否占满容器宽度（在 `PlAlertGroup` 内可继承）                          | `boolean`                                                                                                  | `true`       |
| `center`                 | 是否水平居中内容                                                        | `boolean`                                                                                                  | `false`      |
| `closable`               | 是否显示关闭按钮（在 `PlAlertGroup` 内可继承）                          | `boolean`                                                                                                  | `false`      |
| `closeLabel`             | 关闭按钮无障碍标签（`aria-label`）                                      | `string`                                                                                                   | `'关闭提示'` |
| `closeOnEscape`          | 焦点在内部时按 `Escape` 键是否关闭（需 `closable` 为 `true`）           | `boolean`                                                                                                  | `true`       |
| `beforeClose`            | 关闭前拦截钩子，返回 `false` 或 `Promise<false>` 阻止关闭               | `AlertBeforeClose`                                                                                         | `undefined`  |
| `loading`                | 是否处于加载中状态（展示 spinner、`aria-busy="true"` 并阻止交互）       | `boolean`                                                                                                  | `false`      |
| `disabled`               | 是否禁用交互并设置 `aria-disabled="true"`（在 `PlAlertGroup` 内可继承） | `boolean`                                                                                                  | `false`      |
| `role`                   | ARIA 角色（`'auto'` 按语义自动映射）                                    | `'auto' \| 'alert' \| 'status' \| 'note' \| 'region' \| 'none'`                                            | `'auto'`     |
| `action`                 | 内置操作按钮配置                                                        | `AlertAction`                                                                                              | `undefined`  |
| `as`                     | 根元素标签或组件（传入 `href` 且未指定时自动渲染为 `'a'`）              | `string \| Component`                                                                                      | `'div'`      |
| `asChild`                | 移除根包裹层，将样式、ARIA 属性与事件直接合并到唯一子元素               | `boolean`                                                                                                  | `false`      |
| `href`                   | 整条提示作为链接时的跳转地址                                            | `string`                                                                                                   | `undefined`  |
| `target`                 | 链接打开方式（`_blank` 自动补充 `rel="noopener noreferrer"`）           | `string`                                                                                                   | `undefined`  |
| `rel`                    | 链接关系属性                                                            | `string`                                                                                                   | `undefined`  |

### PlAlert Events

| 事件名              | 说明                   | 参数                         |
| ------------------- | ---------------------- | ---------------------------- |
| `update:modelValue` | 显示状态变化时触发     | `(visible: boolean)`         |
| `close`             | 触发关闭时触发         | `(reason: AlertCloseReason)` |
| `closed`            | 退场动画完成后触发     | `(reason: AlertCloseReason)` |
| `action`            | 点击内置操作按钮时触发 | `(event: MouseEvent)`        |
| `click`             | 点击整条提示时触发     | `(event: MouseEvent)`        |

### PlAlert Slots

| 插槽名              | 说明                                             | 作用域参数  |
| ------------------- | ------------------------------------------------ | ----------- |
| `default`           | 默认主体描述内容（`asChild` 模式下为唯一子元素） | `{ close }` |
| `title`             | 自定义标题内容                                   | `{ close }` |
| `icon` / `prefix`   | 自定义前置图标或装饰内容                         | `{ close }` |
| `action` / `suffix` | 自定义操作区内容                                 | `{ close }` |
| `close`             | 自定义关闭按钮内容                               | `{ close }` |
| `loading`           | 自定义加载指示器                                 | `—`         |

### PlAlert Expose

| 名称      | 说明                         | 类型                                           |
| --------- | ---------------------------- | ---------------------------------------------- |
| `open`    | 显示警告提示                 | `() => void`                                   |
| `close`   | 关闭警告提示                 | `(reason?: AlertCloseReason) => Promise<void>` |
| `focus`   | 聚焦关闭按钮或首个可聚焦控件 | `() => void`                                   |
| `visible` | 当前是否可见                 | `boolean`                                      |

### PlAlertGroup Props

| 属性                                                                                                                                        | 说明                                   | 类型                  | 默认值      |
| ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- | --------------------- | ----------- |
| `gap`                                                                                                                                       | 提示项之间的间距（数字按 `px` 处理）   | `number \| string`    | `undefined` |
| `as`                                                                                                                                        | 容器根标签或组件                       | `string \| Component` | `'div'`     |
| `variant` / `appearance` / `size` / `showIcon` / `bordered` / `banner` / `block` / `closable` / `closeLabel` / `closeOnEscape` / `disabled` | 组级默认属性，子组件显式传参时优先生效 | 同 `PlAlert` 对应类型 | `undefined` |

### 完整类型定义

- [AlertProps](../api/Alert/interfaces/AlertProps.md)
- [AlertEmits](../api/Alert/interfaces/AlertEmits.md)
- [AlertSlots](../api/Alert/interfaces/AlertSlots.md)
- [AlertExpose](../api/Alert/interfaces/AlertExpose.md)
- [AlertAction](../api/Alert/interfaces/AlertAction.md)
- [AlertSlotScope](../api/Alert/interfaces/AlertSlotScope.md)
- [AlertGroupProps](../api/Alert/interfaces/AlertGroupProps.md)
