# Input 输入框

通过鼠标或键盘输入单行文本内容，支持双向绑定、清空、尺寸切换与前后缀插槽。

## 基础用法

通过 `v-model` 绑定输入值。

:::demo

../demo/input/demo-basic.vue

:::

## 可清空

设置 `clearable` 后，存在内容时展示清空按钮。

:::demo

../demo/input/demo-clearable.vue

:::

## 禁用与只读

通过 `disabled` 禁用交互，或通过 `readonly` 限制编辑但保留文本可选中。

:::demo

../demo/input/demo-disabled.vue

:::

## 尺寸

支持 `small`、`default`、`large` 三种高度。

:::demo

../demo/input/demo-sizes.vue

:::

## 前后缀与输入类型

使用 `#prefix` / `#suffix` 定制前后缀，配合 `type`、`maxlength` 控制输入行为。

:::demo

../demo/input/demo-slots.vue

:::

## API

### Props

| 属性                     | 说明            | 类型                                                            | 默认值      |
| ------------------------ | --------------- | --------------------------------------------------------------- | ----------- |
| `modelValue` / `v-model` | 绑定值          | `string`                                                        | `''`        |
| `type`                   | 原生 input 类型 | `'text' \| 'password' \| 'number' \| 'email' \| 'tel' \| 'url'` | `'text'`    |
| `placeholder`            | 占位文本        | `string`                                                        | `''`        |
| `disabled`               | 是否禁用        | `boolean`                                                       | `false`     |
| `readonly`               | 是否只读        | `boolean`                                                       | `false`     |
| `clearable`              | 是否可清空      | `boolean`                                                       | `false`     |
| `size`                   | 输入框尺寸      | `'small' \| 'default' \| 'large'`                               | `'default'` |
| `maxlength`              | 最大输入长度    | `number`                                                        | —           |

### Events

| 事件名              | 说明                     | 参数              |
| ------------------- | ------------------------ | ----------------- |
| `update:modelValue` | 输入值变化（`v-model`）  | `(val: string)`   |
| `input`             | 输入时实时触发           | `(val: string)`   |
| `change`            | 失焦或回车确认变化时触发 | `(val: string)`   |
| `focus`             | 获得焦点时触发           | `(e: FocusEvent)` |
| `blur`              | 失去焦点时触发           | `(e: FocusEvent)` |
| `clear`             | 点击清空按钮时触发       | —                 |

### Slots

| 插槽名   | 说明           |
| -------- | -------------- |
| `prefix` | 输入框前置内容 |
| `suffix` | 输入框后置内容 |

### Expose

| 方法名  | 说明           | 类型         |
| ------- | -------------- | ------------ |
| `focus` | 聚焦输入框     | `() => void` |
| `blur`  | 使输入框失焦   | `() => void` |
| `clear` | 清空并重新聚焦 | `() => void` |

### 完整类型定义

- [InputProps](../api/Input/interfaces/InputProps.md)
- [InputEmits](../api/Input/interfaces/InputEmits.md)
- [InputSlots](../api/Input/interfaces/InputSlots.md)
- [InputExpose](../api/Input/interfaces/InputExpose.md)
