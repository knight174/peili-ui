# Tooltip 文字提示

基于 [Popup](./popup.md) 的轻量文字提示，支持悬停、聚焦、点击与受控模式，提供多档语义变体、尺寸、前后缀插槽、`asChild` 无包裹透传与 `PlTooltipGroup` 工具栏快切。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 弹出方向

通过 `placement` 设置提示出现的位置，支持 12 个方向（`top` / `bottom` / `left` / `right` 及 `-start` / `-end`），默认为 `top`，触及视口边界时自动翻转。

:::demo

../demo/tooltip/demo-placement.vue

:::

## 外观变体

通过 `variant` 切换语义外观：`default`（高对比反色）、`outline`（描边浮层表面）、`primary`、`destructive`、`success`、`warning`、`info`。

:::demo

../demo/tooltip/demo-variants.vue

:::

## 尺寸与箭头

支持 `xs`、`small`、`default`、`large` 四档尺寸，可通过 `show-arrow="false"` 隐藏指示箭头。

:::demo

../demo/tooltip/demo-sizes.vue

:::

## 自定义内容与前后缀

支持 `#prefix` / `#suffix` 插槽放置图标或快捷键标签，也可通过 `#content` 插槽渲染多行结构化说明，并配合 `max-width` 约束最大宽度。

:::demo

../demo/tooltip/demo-slot.vue

:::

## 触发方式与受控模式

默认同时支持鼠标悬停与键盘聚焦（`['hover', 'focus']`），并满足按 `Escape` 随时收起与指针移入提示区保持展开的无障碍体验。设置 `trigger="click"` 可作为点击切换式帮助提示（自动同步 `aria-expanded`）；设置 `trigger="manual"` 并绑定 `v-model:visible` 可完全由外部控制显隐。

:::demo

../demo/tooltip/demo-trigger.vue

:::

## 延迟、禁用与非交互态

可通过 `open-delay` / `close-delay` 调整展开与关闭延迟，通过 `disabled` 禁用提示，或设置 `interactive="false"` 让提示层不响应指针事件。

:::demo

../demo/tooltip/demo-delay-disabled.vue

:::

## 子元素透传（`asChild`）

开启 `as-child` 后不会在触发器外层增加包裹 `<span>`，而是将悬停/聚焦监听与无障碍属性直接合并到唯一子元素上，适合与 [ButtonGroup](./button.md#按钮组) 等依赖直接子元素的容器组合使用。对于纯图标按钮，请务必提供 `aria-label` 作为无障碍名称。

:::demo

../demo/tooltip/demo-as-child.vue

:::

## 提示组与工具栏快切

使用 `PlTooltipGroup` 可为组内多个提示统一配置 `variant`、`size`、`placement`、`open-delay` 等属性（子提示显式传值时优先生效）。当组内已有提示展开或在 `skip-delay-duration` 时间窗内刚关闭时，切换到同组其他提示会跳过 `open-delay` 立即展开，并自动关闭上一个提示。

:::demo

../demo/tooltip/demo-group.vue

:::

## API

### Props

| 属性                          | 说明                                                                      | 类型                                                                                       | 默认值               |
| ----------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | -------------------- |
| `visible` / `v-model:visible` | 是否显示提示（受控模式）；未传时为非受控                                  | `boolean`                                                                                  | —                    |
| `content`                     | 提示文本（无有效内容时不会弹出）                                          | `string`                                                                                   | `''`                 |
| `variant`                     | 外观变体（在 `PlTooltipGroup` 内可继承）                                  | `'default' \| 'outline' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | `'default'`          |
| `size`                        | 尺寸（在 `PlTooltipGroup` 内可继承）                                      | `'xs' \| 'small' \| 'default' \| 'large'`                                                  | `'default'`          |
| `placement`                   | 弹出位置（在 `PlTooltipGroup` 内可继承）                                  | `TooltipPlacement`                                                                         | `'top'`              |
| `trigger`                     | 触发方式，可传数组组合（在 `PlTooltipGroup` 内可继承）                    | `TooltipTrigger \| TooltipTrigger[]`                                                       | `['hover', 'focus']` |
| `disabled`                    | 是否禁用提示（在 `PlTooltipGroup` 内可继承）                              | `boolean`                                                                                  | `false`              |
| `openDelay`                   | 打开延迟（ms，在 `PlTooltipGroup` 内可继承）                              | `number`                                                                                   | `0`                  |
| `closeDelay`                  | 关闭延迟（ms，在 `PlTooltipGroup` 内可继承）                              | `number`                                                                                   | `100`                |
| `showArrow`                   | 是否显示指示箭头（在 `PlTooltipGroup` 内可继承）                          | `boolean`                                                                                  | `true`               |
| `offset`                      | 与触发器的间距（px）                                                      | `number`                                                                                   | `8`                  |
| `flip`                        | 触及视口边界时是否自动翻转                                                | `boolean`                                                                                  | `true`               |
| `teleported`                  | 是否将提示层插入到 `body`                                                 | `boolean`                                                                                  | `true`               |
| `destroyOnClose`              | 关闭时是否销毁提示内容                                                    | `boolean`                                                                                  | `false`              |
| `interactive`                 | 指针移入提示区时是否保持展开（在 `PlTooltipGroup` 内可继承）              | `boolean`                                                                                  | `true`               |
| `maxWidth`                    | 提示框最大宽度（数字为 px，字符串原样透传；在 `PlTooltipGroup` 内可继承） | `number \| string`                                                                         | `'280px'`            |
| `asChild`                     | 移除外层触发包裹元素，将交互与无障碍属性直接合并到唯一子元素上            | `boolean`                                                                                  | `false`              |
| `zIndex`                      | 自定义层级；未传时按 tooltip 语义底自动递增                               | `number`                                                                                   | —                    |

### Events

| 事件名           | 说明                          | 参数                 |
| ---------------- | ----------------------------- | -------------------- |
| `update:visible` | 显示状态变化时触发（v-model） | `(visible: boolean)` |
| `visible-change` | 显示状态变化时触发            | `(visible: boolean)` |
| `after-enter`    | 入场动画结束后触发            | —                    |
| `after-leave`    | 离场动画结束后触发            | —                    |

### Slots

| 插槽名    | 说明                                        |
| --------- | ------------------------------------------- |
| `default` | 触发提示的元素                              |
| `content` | 自定义提示内容（优先级高于 `content` 属性） |
| `prefix`  | 提示内容前置区域（如图标）                  |
| `suffix`  | 提示内容后置区域（如快捷键标签）            |

### Expose

| 方法名           | 说明                   | 类型         |
| ---------------- | ---------------------- | ------------ |
| `open`           | 手动打开提示           | `() => void` |
| `close`          | 手动关闭提示           | `() => void` |
| `updatePosition` | 手动重新计算提示框位置 | `() => void` |

### TooltipGroup Props

| 属性                | 说明                                                                   | 类型                                                                                       | 默认值 |
| ------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------ |
| `variant`           | 统一设置组内提示的外观变体（子提示显式设置时以子提示为准）             | `'default' \| 'outline' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | —      |
| `size`              | 统一设置组内提示的尺寸（子提示显式设置时以子提示为准）                 | `'xs' \| 'small' \| 'default' \| 'large'`                                                  | —      |
| `placement`         | 统一设置组内提示的弹出位置（子提示显式设置时以子提示为准）             | `TooltipPlacement`                                                                         | —      |
| `trigger`           | 统一设置组内提示的触发方式（子提示显式设置时以子提示为准）             | `TooltipTrigger \| TooltipTrigger[]`                                                       | —      |
| `disabled`          | 统一禁用组内提示（子提示显式设置时以子提示为准）                       | `boolean`                                                                                  | —      |
| `openDelay`         | 统一设置组内提示的打开延迟（ms，子提示显式设置时以子提示为准）         | `number`                                                                                   | —      |
| `closeDelay`        | 统一设置组内提示的关闭延迟（ms，子提示显式设置时以子提示为准）         | `number`                                                                                   | —      |
| `skipDelayDuration` | 组内提示关闭后跳过 `openDelay` 立即切换的时间窗（ms）；设为 `0` 关闭   | `number`                                                                                   | `300`  |
| `showArrow`         | 统一设置组内提示是否显示箭头（子提示显式设置时以子提示为准）           | `boolean`                                                                                  | —      |
| `interactive`       | 统一设置组内提示是否允许指针移入内容区（子提示显式设置时以子提示为准） | `boolean`                                                                                  | —      |
| `maxWidth`          | 统一设置组内提示的最大宽度（子提示显式设置时以子提示为准）             | `number \| string`                                                                         | —      |

### TooltipGroup Slots

| 插槽名    | 说明     |
| --------- | -------- |
| `default` | 组内内容 |

### 完整类型定义

- [TooltipProps](../api/Tooltip/interfaces/TooltipProps.md)
- [TooltipEmits](../api/Tooltip/interfaces/TooltipEmits.md)
- [TooltipSlots](../api/Tooltip/interfaces/TooltipSlots.md)
- [TooltipExpose](../api/Tooltip/interfaces/TooltipExpose.md)
- [TooltipGroupProps](../api/Tooltip/interfaces/TooltipGroupProps.md)
- [TooltipGroupSlots](../api/Tooltip/interfaces/TooltipGroupSlots.md)
