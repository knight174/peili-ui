# Radio 单选框

用于在 2–5 个互斥选项中进行单一选择，基于原生 `<input type="radio">` 与 `role="radiogroup"` 构建，自动同步组内共享 `name` 以保留浏览器原生方向键切换与单 Tab 焦点停留，同时支持多语义变体、四档尺寸、异步切换拦截与通栏说明列表。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

配合 `PlRadioGroup` 使用 `v-model` 绑定当前选中值。未显式传入 `name` 时，`PlRadioGroup` 会自动生成组内唯一字段名，确保方向键导航与表单互斥提交正常生效。

:::demo

../demo/radio/demo-basic.vue

:::

## 外观变体

支持 `default`（主要）、`success`（成功）、`warning`（警告）、`destructive`（危险）与 `outline`（描边）五种语义变体。

:::demo

../demo/radio/demo-variants.vue

:::

## 尺寸

支持 `xs`（14px）、`small`（16px）、`default`（18px）与 `large`（20px）四档尺寸。

:::demo

../demo/radio/demo-sizes.vue

:::

## 禁用、只读与校验状态

通过 `disabled` 禁用交互，通过 `readonly` 阻止切换但保留键盘焦点，或通过 `status` 设置 `error`、`warning`、`success` 校验状态（`error` 自动同步 `aria-invalid="true"`）。

:::demo

../demo/radio/demo-states.vue

:::

## 加载中与异步切换拦截

在 `PlRadio` 或 `PlRadioGroup` 上传入 `before-change` 可在切换前进行同步或异步拦截：返回 `false` 或 rejected Promise 可取消切换，返回 Promise 时被点击项自动进入加载态并设置 `aria-busy="true"`。

:::demo

../demo/radio/demo-loading.vue

:::

## 垂直通栏与说明文案

使用 `PlRadioGroup` 的 `orientation="vertical"`、`label-placement="start"` 与 `block` 快速构建通栏选项列表，并借助 `#description` 插槽补充辅助说明（自动通过 `aria-describedby` 与内部 `<input>` 关联）。

:::demo

../demo/radio/demo-group.vue

:::

## API

### Props

| 属性                     | 说明                                                                               | 类型                                                                | 默认值      |
| ------------------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ----------- |
| `modelValue` / `v-model` | 绑定值（独立使用时支持 `v-model`，在 `PlRadioGroup` 内由组统一管理）               | `string \| number \| boolean`                                       | —           |
| `defaultChecked`         | 非受控独立模式下的默认选中状态                                                     | `boolean`                                                           | `false`     |
| `value`                  | 当前单选框对应的选项值（独立使用且未传入时默认为 `true`）                          | `string \| number \| boolean`                                       | —           |
| `name`                   | 原生表单字段名（在 `PlRadioGroup` 内未设置时自动继承组级 `name`）                  | `string`                                                            | —           |
| `variant`                | 外观变体（在 `PlRadioGroup` 内可继承）                                             | `'default' \| 'success' \| 'warning' \| 'destructive' \| 'outline'` | `'default'` |
| `size`                   | 单选框尺寸（在 `PlRadioGroup` 内可继承）                                           | `'xs' \| 'small' \| 'default' \| 'large'`                           | `'default'` |
| `status`                 | 校验状态（在 `PlRadioGroup` 内可继承）；`'error'` 时自动同步 `aria-invalid`        | `'default' \| 'error' \| 'warning' \| 'success'`                    | `'default'` |
| `disabled`               | 是否禁用（在 `PlRadioGroup` 内可继承）                                             | `boolean`                                                           | `false`     |
| `readonly`               | 是否只读（在 `PlRadioGroup` 内可继承）；保持焦点但阻止切换                         | `boolean`                                                           | `false`     |
| `loading`                | 是否处于加载中状态（展示加载指示器、设置 `aria-busy` 并阻止切换）                  | `boolean`                                                           | `false`     |
| `labelPlacement`         | 标签相对圆圈的位置（在 `PlRadioGroup` 内可继承）                                   | `'end' \| 'start'`                                                  | `'end'`     |
| `block`                  | 是否占满父容器宽度（在 `PlRadioGroup` 内可继承）                                   | `boolean`                                                           | `false`     |
| `beforeChange`           | 选中前拦截钩子；返回 `false` 或 rejected Promise 阻止切换，返回 Promise 自动加载态 | `(nextValue: RadioValue) => boolean \| Promise<boolean>`            | —           |

> 除 `class` 与 `style` 作用在根容器外，其余原生属性（`id`、`required`、`aria-label`、`aria-describedby` 等）均透传至内部 `<input type="radio">`。不含默认标签文案时，请提供 `aria-label` 或外部 `<label>`。

### Events

| 事件名              | 说明                         | 参数                  |
| ------------------- | ---------------------------- | --------------------- |
| `update:modelValue` | 选中值变化（独立 `v-model`） | `(value: RadioValue)` |
| `change`            | 选中状态确认后触发           | `(value: RadioValue)` |
| `focus`             | 获得焦点时触发               | `(e: FocusEvent)`     |
| `blur`              | 失去焦点时触发               | `(e: FocusEvent)`     |

### Slots

| 插槽名        | 说明                                        | 参数                   |
| ------------- | ------------------------------------------- | ---------------------- |
| `default`     | 单选框标签内容                              | —                      |
| `description` | 辅助说明文案（自动关联 `aria-describedby`） | —                      |
| `prefix`      | 单选框前置内容                              | —                      |
| `suffix`      | 单选框后置内容                              | —                      |
| `dot`         | 自定义选中圆点指示器                        | `{ checked: boolean }` |
| `loading`     | 自定义加载中指示器                          | —                      |

### Expose

| 方法名   | 说明                                                                             | 类型         |
| -------- | -------------------------------------------------------------------------------- | ------------ |
| `focus`  | 聚焦单选框                                                                       | `() => void` |
| `blur`   | 使单选框失焦                                                                     | `() => void` |
| `select` | 编程方式选中当前单选框（受 `disabled`/`readonly`/`loading`/`beforeChange` 约束） | `() => void` |

### RadioGroup Props

| 属性                     | 说明                                                           | 类型                                                                | 默认值         |
| ------------------------ | -------------------------------------------------------------- | ------------------------------------------------------------------- | -------------- |
| `modelValue` / `v-model` | 组级当前选中值，与子单选框的 `value` 配合实现互斥单选双向绑定  | `RadioValue`                                                        | —              |
| `defaultValue`           | 非受控模式下的默认选中值                                       | `RadioValue`                                                        | —              |
| `name`                   | 原生表单字段名（未传入时自动生成组内唯一名称）                 | `string`                                                            | —              |
| `orientation`            | 排列方向                                                       | `'horizontal' \| 'vertical'`                                        | `'horizontal'` |
| `variant`                | 统一设置组内单选框外观变体（子项显式设置时以子项为准）         | `'default' \| 'success' \| 'warning' \| 'destructive' \| 'outline'` | —              |
| `size`                   | 统一设置组内单选框尺寸（子项显式设置时以子项为准）             | `'xs' \| 'small' \| 'default' \| 'large'`                           | —              |
| `status`                 | 统一设置组内单选框校验状态（子项显式设置时以子项为准）         | `'default' \| 'error' \| 'warning' \| 'success'`                    | —              |
| `disabled`               | 统一禁用组内单选框（子项显式设置时以子项为准）                 | `boolean`                                                           | —              |
| `readonly`               | 统一设置组内单选框为只读（子项显式设置时以子项为准）           | `boolean`                                                           | —              |
| `labelPlacement`         | 统一设置组内单选框标签位置（子项显式设置时以子项为准）         | `'end' \| 'start'`                                                  | —              |
| `block`                  | 是否占满父容器宽度（同时向下传递给组内单选框作为默认 `block`） | `boolean`                                                           | `false`        |
| `beforeChange`           | 组级切换前拦截钩子（子单选框未显式传入 `beforeChange` 时生效） | `(nextValue: RadioValue) => boolean \| Promise<boolean>`            | —              |

### RadioGroup Events

| 事件名              | 说明                        | 参数                  |
| ------------------- | --------------------------- | --------------------- |
| `update:modelValue` | 组内选中值变化（`v-model`） | `(value: RadioValue)` |
| `change`            | 组内选中值变化时触发        | `(value: RadioValue)` |

### RadioGroup Slots

| 插槽名    | 说明             |
| --------- | ---------------- |
| `default` | 组内的单选框列表 |

### 完整类型定义

- [RadioProps](../api/Radio/interfaces/RadioProps.md)
- [RadioEmits](../api/Radio/interfaces/RadioEmits.md)
- [RadioSlots](../api/Radio/interfaces/RadioSlots.md)
- [RadioExpose](../api/Radio/interfaces/RadioExpose.md)
- [RadioGroupProps](../api/Radio/interfaces/RadioGroupProps.md)
- [RadioGroupEmits](../api/Radio/interfaces/RadioGroupEmits.md)
- [RadioGroupSlots](../api/Radio/interfaces/RadioGroupSlots.md)
