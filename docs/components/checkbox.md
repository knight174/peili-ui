# Checkbox 复选框

用于在一组选项中进行多项选择或表示单个二元勾选项，基于原生 `<input type="checkbox">` 构建，支持半选（`indeterminate`）、复选框组与数量上下限约束、多语义变体、四档尺寸、异步拦截及完整表单无障碍语义。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

通过 `v-model` 绑定勾选状态，默认插槽作为标签并自动建立 `aria-labelledby` 关联，可通过 `#description` 插槽补充辅助说明（自动关联 `aria-describedby`）；原生属性（如 `id`、`name`、`required`、`aria-label`、`aria-describedby`）透传至内部 `<input>`，支持外部 `<label for="...">`。

:::demo

../demo/checkbox/demo-basic.vue

:::

## 半选状态（全选联动）

设置 `indeterminate` 进入半选态，组件会自动同步原生 DOM `input.indeterminate` 属性与 `aria-checked="mixed"`，常用于列表全选或树形勾选的父级联动。

:::demo

../demo/checkbox/demo-indeterminate.vue

:::

## 外观变体

支持 `default`（主要）、`success`（成功）、`warning`（警告）、`destructive`（危险）与 `outline`（描边）五种语义变体。

:::demo

../demo/checkbox/demo-variants.vue

:::

## 尺寸

支持 `xs`（14px）、`small`（16px）、`default`（18px）与 `large`（20px）四档尺寸。

:::demo

../demo/checkbox/demo-sizes.vue

:::

## 禁用、只读与校验状态

通过 `disabled` 禁用交互，通过 `readonly` 阻止切换但保留键盘焦点，或通过 `status` 设置 `error`、`warning`、`success` 校验状态（`error` 自动同步 `aria-invalid="true"`，配合原生 `required` 也会在提交失败后自动同步并在勾选后清除）。

:::demo

../demo/checkbox/demo-states.vue

:::

## 加载中与异步切换拦截

设置 `loading` 会在勾选框内展示加载指示器、设置 `aria-busy="true"` 与 `aria-disabled="true"`，同时保留键盘焦点并阻止切换。传入 `before-change` 可在切换前进行同步或异步拦截：返回 `false` 或 rejected Promise 可取消切换，返回 Promise 时组件自动进入加载态。

:::demo

../demo/checkbox/demo-loading.vue

:::

## 复选框组与数量限制

使用 `PlCheckboxGroup` 绑定选中值数组并统一配置排列方向（`orientation`）、字段名（`name`）、外观变体、尺寸、禁用/只读态、标签位置（`label-placement`）与通栏对齐（`block`），子项显式传值时优先生效；通过 `min` / `max` 可限制最少与最多可选数量。

:::demo

../demo/checkbox/demo-group.vue

:::

## API

### Props

| 属性                     | 说明                                                                               | 类型                                                                | 默认值      |
| ------------------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ----------- |
| `modelValue` / `v-model` | 绑定值（未传入时可作为非受控复选框使用）                                           | `boolean \| string \| number`                                       | —           |
| `defaultChecked`         | 非受控模式下的默认勾选状态                                                         | `boolean`                                                           | `false`     |
| `indeterminate`          | 是否处于半选状态（同步 DOM `indeterminate` 属性与 `aria-checked="mixed"`）         | `boolean`                                                           | `false`     |
| `checkedValue`           | 勾选状态对应的值                                                                   | `boolean \| string \| number`                                       | `true`      |
| `uncheckedValue`         | 未勾选状态对应的值                                                                 | `boolean \| string \| number`                                       | `false`     |
| `value`                  | 在 `PlCheckboxGroup` 内使用时，当前复选框对应的选项值                              | `boolean \| string \| number`                                       | —           |
| `variant`                | 外观变体（在 `PlCheckboxGroup` 内可继承）                                          | `'default' \| 'success' \| 'warning' \| 'destructive' \| 'outline'` | `'default'` |
| `size`                   | 复选框尺寸（在 `PlCheckboxGroup` 内可继承）                                        | `'xs' \| 'small' \| 'default' \| 'large'`                           | `'default'` |
| `status`                 | 校验状态（在 `PlCheckboxGroup` 内可继承）；`'error'` 时自动同步 `aria-invalid`     | `'default' \| 'error' \| 'warning' \| 'success'`                    | `'default'` |
| `disabled`               | 是否禁用（在 `PlCheckboxGroup` 内可继承）                                          | `boolean`                                                           | `false`     |
| `readonly`               | 是否只读（在 `PlCheckboxGroup` 内可继承）；保持焦点但阻止切换                      | `boolean`                                                           | `false`     |
| `loading`                | 是否处于加载中状态（展示加载指示器、设置 `aria-busy` 并阻止切换）                  | `boolean`                                                           | `false`     |
| `labelPlacement`         | 标签相对勾选框的位置（在 `PlCheckboxGroup` 内可继承）                              | `'end' \| 'start'`                                                  | `'end'`     |
| `block`                  | 是否占满父容器宽度（在 `PlCheckboxGroup` 内可继承）                                | `boolean`                                                           | `false`     |
| `beforeChange`           | 切换前拦截钩子；返回 `false` 或 rejected Promise 阻止切换，返回 Promise 自动加载态 | `(nextValue: CheckboxValue) => boolean \| Promise<boolean>`         | —           |

> 除 `class` 与 `style` 作用在根容器外，其余原生属性（`id`、`name`、`required`、`aria-label`、`aria-describedby` 等）均透传至内部 `<input type="checkbox">`。不含默认标签文案时，请提供 `aria-label` 或外部 `<label>`。

### Events

| 事件名              | 说明                    | 参数                     |
| ------------------- | ----------------------- | ------------------------ |
| `update:modelValue` | 勾选值变化（`v-model`） | `(value: CheckboxValue)` |
| `change`            | 勾选状态切换完成时触发  | `(value: CheckboxValue)` |
| `focus`             | 获得焦点时触发          | `(e: FocusEvent)`        |
| `blur`              | 失去焦点时触发          | `(e: FocusEvent)`        |

### Slots

| 插槽名        | 说明                                        | 参数                                           |
| ------------- | ------------------------------------------- | ---------------------------------------------- |
| `default`     | 复选框标签内容                              | —                                              |
| `description` | 辅助说明文案（自动关联 `aria-describedby`） | —                                              |
| `prefix`      | 勾选框前置内容                              | —                                              |
| `suffix`      | 勾选框后置内容                              | —                                              |
| `icon`        | 自定义勾选/半选图标                         | `{ checked: boolean; indeterminate: boolean }` |
| `loading`     | 自定义加载中指示器                          | —                                              |

### Expose

| 方法名   | 说明                                                                           | 类型         |
| -------- | ------------------------------------------------------------------------------ | ------------ |
| `focus`  | 聚焦复选框                                                                     | `() => void` |
| `blur`   | 使复选框失焦                                                                   | `() => void` |
| `toggle` | 编程方式切换勾选状态（受 `disabled`/`readonly`/`loading`/`beforeChange` 约束） | `() => void` |

### CheckboxGroup Props

| 属性                     | 说明                                                           | 类型                                                                | 默认值         |
| ------------------------ | -------------------------------------------------------------- | ------------------------------------------------------------------- | -------------- |
| `modelValue` / `v-model` | 组级选中值数组，与子复选框的 `value` 配合实现多选集合双向绑定  | `CheckboxValue[]`                                                   | —              |
| `defaultValue`           | 非受控模式下的默认选中值数组                                   | `CheckboxValue[]`                                                   | `[]`           |
| `name`                   | 原生表单字段名，向下透传给未单独设置 `name` 的子复选框         | `string`                                                            | —              |
| `orientation`            | 排列方向                                                       | `'horizontal' \| 'vertical'`                                        | `'horizontal'` |
| `variant`                | 统一设置组内复选框外观变体（子项显式设置时以子项为准）         | `'default' \| 'success' \| 'warning' \| 'destructive' \| 'outline'` | —              |
| `size`                   | 统一设置组内复选框尺寸（子项显式设置时以子项为准）             | `'xs' \| 'small' \| 'default' \| 'large'`                           | —              |
| `status`                 | 统一设置组内复选框校验状态（子项显式设置时以子项为准）         | `'default' \| 'error' \| 'warning' \| 'success'`                    | —              |
| `disabled`               | 统一禁用组内复选框（子项显式设置时以子项为准）                 | `boolean`                                                           | —              |
| `readonly`               | 统一设置组内复选框为只读（子项显式设置时以子项为准）           | `boolean`                                                           | —              |
| `labelPlacement`         | 统一设置组内复选框标签位置（子项显式设置时以子项为准）         | `'end' \| 'start'`                                                  | —              |
| `block`                  | 是否占满父容器宽度（同时向下传递给组内复选框作为默认 `block`） | `boolean`                                                           | `false`        |
| `min`                    | 可勾选的最少数量限制                                           | `number`                                                            | —              |
| `max`                    | 可勾选的最多数量限制                                           | `number`                                                            | —              |

### CheckboxGroup Events

| 事件名              | 说明                          | 参数                       |
| ------------------- | ----------------------------- | -------------------------- |
| `update:modelValue` | 组内选中集合变化（`v-model`） | `(value: CheckboxValue[])` |
| `change`            | 组内选中集合变化时触发        | `(value: CheckboxValue[])` |

### CheckboxGroup Slots

| 插槽名    | 说明             |
| --------- | ---------------- |
| `default` | 组内的复选框列表 |

### 完整类型定义

- [CheckboxProps](../api/Checkbox/interfaces/CheckboxProps.md)
- [CheckboxEmits](../api/Checkbox/interfaces/CheckboxEmits.md)
- [CheckboxSlots](../api/Checkbox/interfaces/CheckboxSlots.md)
- [CheckboxExpose](../api/Checkbox/interfaces/CheckboxExpose.md)
- [CheckboxGroupProps](../api/Checkbox/interfaces/CheckboxGroupProps.md)
- [CheckboxGroupEmits](../api/Checkbox/interfaces/CheckboxGroupEmits.md)
- [CheckboxGroupSlots](../api/Checkbox/interfaces/CheckboxGroupSlots.md)
