# Select 选择器

基于 [Popup](./popup.md) 的下拉选择器，用于在选项列表中单选内容。

## 基础用法

通过 `v-model` 与 `options` 绑定数据；单个选项可设置 `disabled: true` 禁用。

:::demo

../demo/select/demo-basic.vue

:::

## 可清空

设置 `clearable` 后，选中状态下点击清空按钮可将值重置为 `null`。

:::demo

../demo/select/demo-clearable.vue

:::

## 禁用状态

设置 `disabled` 禁用整个选择器。

:::demo

../demo/select/demo-disabled.vue

:::

## 尺寸

支持 `small`、`default`、`large` 三种高度，下拉项行高也会对应调整。

:::demo

../demo/select/demo-sizes.vue

:::

## API

### Props

| 属性                     | 说明       | 类型                              | 默认值      |
| ------------------------ | ---------- | --------------------------------- | ----------- |
| `modelValue` / `v-model` | 选中值     | `string \| number \| null`        | `null`      |
| `options`                | 选项列表   | `SelectOption[]`                  | `[]`        |
| `placeholder`            | 占位文本   | `string`                          | `'请选择'`  |
| `disabled`               | 是否禁用   | `boolean`                         | `false`     |
| `clearable`              | 是否可清空 | `boolean`                         | `false`     |
| `size`                   | 选择器尺寸 | `'small' \| 'default' \| 'large'` | `'default'` |

### SelectOption

| 字段       | 说明           | 类型               | 默认值  |
| ---------- | -------------- | ------------------ | ------- |
| `label`    | 选项展示文本   | `string`           | —       |
| `value`    | 选项值         | `string \| number` | —       |
| `disabled` | 是否禁用该选项 | `boolean`          | `false` |

### Events

| 事件名              | 说明                     | 参数                 |
| ------------------- | ------------------------ | -------------------- |
| `update:modelValue` | 选中值变化（`v-model`）  | `(val: SelectValue)` |
| `change`            | 选中值变化时触发         | `(val: SelectValue)` |
| `visible-change`    | 下拉面板展开或收起时触发 | `(visible: boolean)` |
| `clear`             | 点击清空按钮时触发       | —                    |

### Expose

| 方法名  | 说明         | 类型         |
| ------- | ------------ | ------------ |
| `open`  | 打开下拉面板 | `() => void` |
| `close` | 关闭下拉面板 | `() => void` |
| `clear` | 清空选中值   | `() => void` |

### 完整类型定义

- [SelectProps](../api/Select/interfaces/SelectProps.md)
- [SelectOption](../api/Select/interfaces/SelectOption.md)
- [SelectEmits](../api/Select/interfaces/SelectEmits.md)
- [SelectExpose](../api/Select/interfaces/SelectExpose.md)
