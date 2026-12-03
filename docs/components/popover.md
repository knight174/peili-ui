# Popover 气泡卡片

基于 [Popup](./popup.md) 的可交互气泡浮层，支持标题与自定义富内容插槽。

## 基础用法

通过 `title`、`content` 配置文案，使用 `trigger` 切换 `click` 或 `hover` 触发。

:::demo

../demo/popover/demo-basic.vue

:::

## 自定义内容

通过 `#content` 插槽放入操作按钮、表单或详情卡片，并通过 `width` 调整卡片宽度。

:::demo

../demo/popover/demo-slot.vue

:::

## API

### Props

| 属性        | 说明                                     | 类型                                        | 默认值     |
| ----------- | ---------------------------------------- | ------------------------------------------- | ---------- |
| `title`     | 标题文本                                 | `string`                                    | `''`       |
| `content`   | 内容文本（未提供 `#content` 插槽时使用） | `string`                                    | `''`       |
| `trigger`   | 触发方式                                 | `'click' \| 'hover' \| 'focus' \| 'manual'` | `'click'`  |
| `placement` | 弹出位置                                 | `PopupPlacement`                            | `'bottom'` |
| `disabled`  | 是否禁用                                 | `boolean`                                   | `false`    |
| `width`     | 气泡宽度（数字默认按 `px` 处理）         | `number \| string`                          | `240`      |

### Events

| 事件名           | 说明               | 参数                 |
| ---------------- | ------------------ | -------------------- |
| `update:visible` | 显示状态变化时触发 | `(visible: boolean)` |
| `visible-change` | 显示状态变化时触发 | `(visible: boolean)` |

### Slots

| 插槽名    | 说明           |
| --------- | -------------- |
| `default` | 触发器元素     |
| `content` | 自定义气泡内容 |

### 完整类型定义

- [PopoverProps](../api/Popover/interfaces/PopoverProps.md)
- [PopoverEmits](../api/Popover/interfaces/PopoverEmits.md)
- [PopoverSlots](../api/Popover/interfaces/PopoverSlots.md)
