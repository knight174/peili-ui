# Dialog 对话框

基于 [Overlay](./overlay.md) 的模态对话框，内置焦点管理与 Esc 层级栈关闭机制。

## 基础用法

通过 `v-model` 控制显隐，`#footer` 放置确认与取消按钮。

:::demo

../demo/dialog/demo-basic.vue

:::

## 自定义头部与防误关

通过 `#header` 定制标题区域，设置 `:close-on-click-modal="false"` 避免表单填写时误点遮罩丢失内容。

:::demo

../demo/dialog/demo-custom.vue

:::

## API

### Props

| 属性                     | 说明                                        | 类型               | 默认值  |
| ------------------------ | ------------------------------------------- | ------------------ | ------- |
| `modelValue` / `v-model` | 是否显示                                    | `boolean`          | `false` |
| `title`                  | 标题文本                                    | `string`           | `''`    |
| `width`                  | 对话框宽度（数字默认按 `px` 处理）          | `number \| string` | `'50%'` |
| `closeOnClickModal`      | 点击遮罩层是否关闭                          | `boolean`          | `true`  |
| `showClose`              | 是否显示右上角关闭按钮                      | `boolean`          | `true`  |
| `zIndex`                 | 自定义层级；未传时按 overlay 语义底自动递增 | `number`           | —       |

### Events

| 事件名              | 说明               | 参数                 |
| ------------------- | ------------------ | -------------------- |
| `update:modelValue` | 显示状态变化时触发 | `(visible: boolean)` |
| `open`              | 对话框打开时触发   | —                    |
| `close`             | 对话框关闭时触发   | —                    |

### Slots

| 插槽名    | 说明                           |
| --------- | ------------------------------ |
| `default` | 对话框主体内容                 |
| `header`  | 自定义头部内容（覆盖 `title`） |
| `footer`  | 底部操作区内容                 |

### Expose

| 方法名  | 说明       | 类型         |
| ------- | ---------- | ------------ |
| `open`  | 打开对话框 | `() => void` |
| `close` | 关闭对话框 | `() => void` |

### 完整类型定义

- [DialogProps](../api/Dialog/interfaces/DialogProps.md)
- [DialogEmits](../api/Dialog/interfaces/DialogEmits.md)
- [DialogSlots](../api/Dialog/interfaces/DialogSlots.md)
- [DialogExpose](../api/Dialog/interfaces/DialogExpose.md)
