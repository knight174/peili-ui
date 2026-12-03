# Dropdown 下拉菜单

基于 [Popup](./popup.md) 的操作指令菜单，适用于将一组动作收纳到单个触发按钮下。

## 基础用法

通过 `options` 配置菜单项，支持 `disabled` 禁用单项与 `divided` 分割线，选中后触发 `command` 事件。

:::demo

../demo/dropdown/demo-basic.vue

:::

## 触发方式与禁用

支持 `click`（默认）和 `hover` 触发，可通过 `disabled` 整体禁用。

:::demo

../demo/dropdown/demo-trigger.vue

:::

## API

### Props

| 属性        | 说明       | 类型                                        | 默认值           |
| ----------- | ---------- | ------------------------------------------- | ---------------- |
| `options`   | 菜单项配置 | `DropdownOption[]`                          | `[]`             |
| `trigger`   | 触发方式   | `'click' \| 'hover' \| 'focus' \| 'manual'` | `'click'`        |
| `placement` | 弹出位置   | `PopupPlacement`                            | `'bottom-start'` |
| `disabled`  | 是否禁用   | `boolean`                                   | `false`          |

### DropdownOption

| 字段       | 说明                            | 类型               | 默认值  |
| ---------- | ------------------------------- | ------------------ | ------- |
| `label`    | 菜单项展示文本                  | `string`           | —       |
| `value`    | 选中时透传给 `command` 的指令值 | `string \| number` | —       |
| `disabled` | 是否禁用该项                    | `boolean`          | `false` |
| `divided`  | 是否在该项上方显示分割线        | `boolean`          | `false` |

### Events

| 事件名           | 说明                 | 参数                        |
| ---------------- | -------------------- | --------------------------- |
| `command`        | 点击菜单项时触发     | `(value: string \| number)` |
| `visible-change` | 菜单展开或收起时触发 | `(visible: boolean)`        |

### Slots

| 插槽名    | 说明                 |
| --------- | -------------------- |
| `default` | 下拉菜单的触发器元素 |

### 完整类型定义

- [DropdownProps](../api/Dropdown/interfaces/DropdownProps.md)
- [DropdownOption](../api/Dropdown/interfaces/DropdownOption.md)
- [DropdownEmits](../api/Dropdown/interfaces/DropdownEmits.md)
- [DropdownSlots](../api/Dropdown/interfaces/DropdownSlots.md)
