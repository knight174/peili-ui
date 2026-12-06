# Switch 开关

用于表示两种互斥状态之间的即时切换（如开启/关闭），基于原生 `<input type="checkbox" switch>` 与 `role="switch"` 构建，保留原生表单提交、键盘 `Space` 切换与读屏无障碍语义。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

通过 `v-model` 绑定开关状态，默认插槽可直接作为开关标签并通过 `aria-labelledby` 自动关联；原生属性（如 `id`、`name`、`required`、`aria-label`、`aria-describedby`）会透传至内部 `<input>`，支持与外部 `<label for="...">` 配合使用。

:::demo

../demo/switch/demo-basic.vue

:::

## 外观变体

支持 `default`（主要）、`success`（成功）、`warning`（警告）、`destructive`（危险）与 `outline`（描边）五种语义变体。

:::demo

../demo/switch/demo-variants.vue

:::

## 尺寸

支持 `xs`（16px）、`small`（20px）、`default`（24px）与 `large`（28px）四档尺寸。

:::demo

../demo/switch/demo-sizes.vue

:::

## 文案、图标与插槽

通过 `checked-text` / `unchecked-text` 或 `#checked` / `#unchecked` 插槽在轨道内提供非颜色状态提示；通过 `#prefix` / `#suffix` 在轨道两侧放置辅助说明，或通过 `#thumb` 自定义滑块内容。不含默认标签文案时，请为开关提供 `aria-label` 或关联 `<label>`。

:::demo

../demo/switch/demo-text-slots.vue

:::

## 自定义选中值

通过 `checked-value` 与 `unchecked-value` 将开关绑定到自定义字符串或数字值；传入非布尔 `checked-value` 时，原生表单提交会自动携带对应值。

:::demo

../demo/switch/demo-values.vue

:::

## 禁用、只读与校验状态

通过 `disabled` 禁用交互，通过 `readonly` 阻止切换但保留键盘聚焦，或通过 `status` 设置 `error`、`warning`、`success` 校验状态（`error` 会自动同步 `aria-invalid="true"`，配合原生 `required` 也会在提交失败后自动同步并在勾选后清除）。

:::demo

../demo/switch/demo-states.vue

:::

## 加载中与异步切换拦截

设置 `loading` 会在滑块内展示加载指示器、设置 `aria-busy="true"` 与 `aria-disabled="true"`，同时保留键盘焦点并阻止切换。传入 `before-change` 可在切换前进行同步或异步拦截：返回 `false` 或 rejected Promise 可取消切换，返回 Promise 时组件会自动进入加载态。

:::demo

../demo/switch/demo-loading.vue

:::

## 开关组与通栏设置列表

使用 `PlSwitchGroup` 统一管理一组开关的排列方向（`orientation`）、外观变体、尺寸、禁用/只读态、标签位置（`label-placement`）与通栏对齐（`block`），子开关显式传值时以子开关为准；传入组级 `v-model` 数组并配合子开关的 `value` 可实现多开关集合双向绑定。

:::demo

../demo/switch/demo-group.vue

:::

## API

### Props

| 属性                     | 说明                                                                               | 类型                                                                | 默认值      |
| ------------------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ----------- |
| `modelValue` / `v-model` | 绑定值（未传入时可作为非受控开关使用）                                             | `boolean \| string \| number`                                       | —           |
| `defaultChecked`         | 非受控模式下的默认开启状态                                                         | `boolean`                                                           | `false`     |
| `checkedValue`           | 开启状态对应的值                                                                   | `boolean \| string \| number`                                       | `true`      |
| `uncheckedValue`         | 关闭状态对应的值                                                                   | `boolean \| string \| number`                                       | `false`     |
| `value`                  | 在 `PlSwitchGroup` 开启数组 `v-model` 时，当前开关对应的选项值                     | `boolean \| string \| number`                                       | —           |
| `variant`                | 外观变体（在 `PlSwitchGroup` 内可继承）                                            | `'default' \| 'success' \| 'warning' \| 'destructive' \| 'outline'` | `'default'` |
| `size`                   | 开关尺寸（在 `PlSwitchGroup` 内可继承）                                            | `'xs' \| 'small' \| 'default' \| 'large'`                           | `'default'` |
| `status`                 | 校验状态（在 `PlSwitchGroup` 内可继承）；`'error'` 时自动同步 `aria-invalid`       | `'default' \| 'error' \| 'warning' \| 'success'`                    | `'default'` |
| `disabled`               | 是否禁用（在 `PlSwitchGroup` 内可继承）                                            | `boolean`                                                           | `false`     |
| `readonly`               | 是否只读（在 `PlSwitchGroup` 内可继承）；保持焦点但阻止切换                        | `boolean`                                                           | `false`     |
| `loading`                | 是否处于加载中状态（展示加载指示器、设置 `aria-busy` 并阻止切换）                  | `boolean`                                                           | `false`     |
| `checkedText`            | 开启状态下轨道内部显示的文案                                                       | `string`                                                            | `''`        |
| `uncheckedText`          | 关闭状态下轨道内部显示的文案                                                       | `string`                                                            | `''`        |
| `labelPlacement`         | 默认插槽标签相对轨道的位置（在 `PlSwitchGroup` 内可继承）                          | `'end' \| 'start'`                                                  | `'end'`     |
| `block`                  | 是否占满父容器宽度并在标签与轨道之间两端对齐（在 `PlSwitchGroup` 内可继承）        | `boolean`                                                           | `false`     |
| `beforeChange`           | 切换前拦截钩子；返回 `false` 或 rejected Promise 阻止切换，返回 Promise 自动加载态 | `(nextValue: SwitchValue) => boolean \| Promise<boolean>`           | —           |

> 除 `class` 与 `style` 作用在根容器外，其余原生属性（`id`、`name`、`required`、`aria-label`、`aria-describedby` 等）均透传至内部 `<input type="checkbox" switch role="switch">`。

### Events

| 事件名              | 说明                    | 参数                   |
| ------------------- | ----------------------- | ---------------------- |
| `update:modelValue` | 开关值变化（`v-model`） | `(value: SwitchValue)` |
| `change`            | 开关状态切换完成时触发  | `(value: SwitchValue)` |
| `focus`             | 获得焦点时触发          | `(e: FocusEvent)`      |
| `blur`              | 失去焦点时触发          | `(e: FocusEvent)`      |

### Slots

| 插槽名      | 说明                                                 | 参数                   |
| ----------- | ---------------------------------------------------- | ---------------------- |
| `default`   | 开关标签内容                                         | —                      |
| `checked`   | 开启状态下轨道内部内容（优先级高于 `checkedText`）   | —                      |
| `unchecked` | 关闭状态下轨道内部内容（优先级高于 `uncheckedText`） | —                      |
| `prefix`    | 开关轨道前置内容                                     | —                      |
| `suffix`    | 开关轨道后置内容                                     | —                      |
| `thumb`     | 自定义滑块内部内容（加载中时由加载指示器替换）       | `{ checked: boolean }` |
| `loading`   | 自定义加载中指示器                                   | —                      |

### Expose

| 方法名   | 说明                                                                           | 类型         |
| -------- | ------------------------------------------------------------------------------ | ------------ |
| `focus`  | 聚焦开关                                                                       | `() => void` |
| `blur`   | 使开关失焦                                                                     | `() => void` |
| `toggle` | 编程方式切换开关状态（受 `disabled`/`readonly`/`loading`/`beforeChange` 约束） | `() => void` |

### SwitchGroup Props

| 属性                     | 说明                                                            | 类型                                                                | 默认值         |
| ------------------------ | --------------------------------------------------------------- | ------------------------------------------------------------------- | -------------- |
| `modelValue` / `v-model` | 组级选中值数组，与子开关的 `value` 配合实现多开关集合双向绑定   | `SwitchValue[]`                                                     | —              |
| `orientation`            | 排列方向                                                        | `'horizontal' \| 'vertical'`                                        | `'horizontal'` |
| `variant`                | 统一设置组内开关外观变体（子开关显式设置时以子开关为准）        | `'default' \| 'success' \| 'warning' \| 'destructive' \| 'outline'` | —              |
| `size`                   | 统一设置组内开关尺寸（子开关显式设置时以子开关为准）            | `'xs' \| 'small' \| 'default' \| 'large'`                           | —              |
| `status`                 | 统一设置组内开关校验状态（子开关显式设置时以子开关为准）        | `'default' \| 'error' \| 'warning' \| 'success'`                    | —              |
| `disabled`               | 统一禁用组内开关（子开关显式设置时以子开关为准）                | `boolean`                                                           | —              |
| `readonly`               | 统一设置组内开关为只读（子开关显式设置时以子开关为准）          | `boolean`                                                           | —              |
| `labelPlacement`         | 统一设置组内开关默认标签位置（子开关显式设置时以子开关为准）    | `'end' \| 'start'`                                                  | —              |
| `block`                  | 是否占满父容器宽度（同时向下传递给组内开关作为默认 `block` 值） | `boolean`                                                           | `false`        |

### SwitchGroup Events

| 事件名              | 说明                          | 参数                     |
| ------------------- | ----------------------------- | ------------------------ |
| `update:modelValue` | 组内选中集合变化（`v-model`） | `(value: SwitchValue[])` |
| `change`            | 组内选中集合变化时触发        | `(value: SwitchValue[])` |

### SwitchGroup Slots

| 插槽名    | 说明           |
| --------- | -------------- |
| `default` | 组内的开关列表 |

### 完整类型定义

- [SwitchProps](../api/Switch/interfaces/SwitchProps.md)
- [SwitchEmits](../api/Switch/interfaces/SwitchEmits.md)
- [SwitchSlots](../api/Switch/interfaces/SwitchSlots.md)
- [SwitchExpose](../api/Switch/interfaces/SwitchExpose.md)
- [SwitchGroupProps](../api/Switch/interfaces/SwitchGroupProps.md)
- [SwitchGroupEmits](../api/Switch/interfaces/SwitchGroupEmits.md)
- [SwitchGroupSlots](../api/Switch/interfaces/SwitchGroupSlots.md)
