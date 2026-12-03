# Tooltip 文字提示

基于 [Popup](./popup.md) 的轻量文字提示，在鼠标悬停或键盘聚焦时展示简短说明。

## 弹出方向

通过 `placement` 设置提示出现的位置，默认为 `top`。

:::demo

../demo/tooltip/demo-placement.vue

:::

## 自定义内容、延迟与禁用

支持通过 `#content` 插槽渲染多行或富文本提示，并可通过 `open-delay` / `close-delay` 与 `disabled` 控制触发行为。

:::demo

../demo/tooltip/demo-slot.vue

:::

## API

### Props

| 属性         | 说明                                        | 类型             | 默认值  |
| ------------ | ------------------------------------------- | ---------------- | ------- |
| `content`    | 提示文本                                    | `string`         | `''`    |
| `placement`  | 弹出位置                                    | `PopupPlacement` | `'top'` |
| `disabled`   | 是否禁用提示                                | `boolean`        | `false` |
| `openDelay`  | 打开延迟（ms）                              | `number`         | `0`     |
| `closeDelay` | 关闭延迟（ms）                              | `number`         | `100`   |
| `zIndex`     | 自定义层级；未传时按 tooltip 语义底自动递增 | `number`         | —       |

### Slots

| 插槽名    | 说明                                        |
| --------- | ------------------------------------------- |
| `default` | 触发提示的元素                              |
| `content` | 自定义提示内容（优先级高于 `content` 属性） |

### 完整类型定义

- [TooltipProps](../api/Tooltip/interfaces/TooltipProps.md)
- [TooltipSlots](../api/Tooltip/interfaces/TooltipSlots.md)
