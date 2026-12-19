# InputNumber 数字输入

用于输入精确数值，支持增减按钮、步长与精度、边界钳制、四档尺寸、校验状态、加载态、可清空与前后缀插槽。内部使用 `type="text"` + `inputmode="decimal"` + `role="spinbutton"`，避免原生 `type="number"` 的滚动与样式问题。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

通过 `v-model` 绑定数值；空内容时值为 `null`。原生属性（如 `id`、`name`、`required`、`aria-describedby`）会透传至内部输入元素。

:::demo

../demo/input-number/demo-basic.vue

:::

## 外观变体

支持 `outline`（默认描边）、`filled`（填充背景）与 `ghost`（极简无框）三种外观变体。

:::demo

../demo/input-number/demo-variants.vue

:::

## 尺寸

支持 `xs`（24px）、`small`（28px）、`default`（32px）、`large`（40px）四档尺寸，与 `PlInput` / `PlButton` 高度保持一致。

:::demo

../demo/input-number/demo-sizes.vue

:::

## 步长、精度与边界

通过 `step` 控制每次增减幅度，`precision` 控制小数位数，`min` / `max` 限制取值范围。开启 `step-strictly` 后，确认值会对齐到相对 `min`（未设置时相对 `0`）的步长倍数。

:::demo

../demo/input-number/demo-step.vue

:::

## 控制按钮位置

默认 `controls-position="right"` 在右侧纵向叠放增减按钮；设为 `both` 时在左右两侧分置。也可通过 `:controls="false"` 隐藏按钮，仅保留键盘与输入。

:::demo

../demo/input-number/demo-controls.vue

:::

## 校验状态

通过 `status` 设置 `error`、`warning` 或 `success` 语义状态；当 `status="error"` 时自动同步 `aria-invalid="true"`。建议配合 `aria-describedby` 关联具体错误说明文案。

:::demo

../demo/input-number/demo-status.vue

:::

## 可清空

设置 `clearable` 后，存在数值时展示可键盘聚焦的清空按钮，清空后值为 `null`。

:::demo

../demo/input-number/demo-clearable.vue

:::

## 加载中与禁用只读

设置 `loading` 展示加载指示器并同步 `aria-busy="true"`，期间输入只读，并阻止增减、清空与确认提交。`disabled` 禁用交互；`readonly` 限制编辑但保留文本可选中复制。

:::demo

../demo/input-number/demo-states.vue

:::

## 前后缀

使用 `#prefix` / `#suffix` 放置货币符号、单位等辅助内容；增减按钮图标可通过 `#increase-icon` / `#decrease-icon` 自定义。

:::demo

../demo/input-number/demo-slots.vue

:::

## API

### Props

| 属性                     | 说明                                                                                     | 类型                                             | 默认值       |
| ------------------------ | ---------------------------------------------------------------------------------------- | ------------------------------------------------ | ------------ |
| `modelValue` / `v-model` | 绑定值；空内容为 `null`                                                                  | `number \| null`                                 | `null`       |
| `defaultValue`           | 非受控模式下的初始值                                                                     | `number \| null`                                 | `null`       |
| `min`                    | 允许的最小值                                                                             | `number`                                         | —            |
| `max`                    | 允许的最大值                                                                             | `number`                                         | —            |
| `step`                   | 每次增减的步长                                                                           | `number`                                         | `1`          |
| `stepStrictly`           | 是否只能输入 `step` 的倍数                                                               | `boolean`                                        | `false`      |
| `precision`              | 数值精度（小数位数）                                                                     | `number`                                         | —            |
| `controls`               | 是否展示增减按钮                                                                         | `boolean`                                        | `true`       |
| `controlsPosition`       | 增减按钮位置                                                                             | `'right' \| 'both'`                              | `'right'`    |
| `align`                  | 输入文本对齐；未设置时 `controls-both` 默认居中，其余左对齐                              | `'left' \| 'center' \| 'right'`                  | —            |
| `variant`                | 外观变体                                                                                 | `'outline' \| 'filled' \| 'ghost'`               | `'outline'`  |
| `size`                   | 尺寸                                                                                     | `'xs' \| 'small' \| 'default' \| 'large'`        | `'default'`  |
| `status`                 | 校验状态；`'error'` 时同步 `aria-invalid`                                                | `'default' \| 'error' \| 'warning' \| 'success'` | `'default'`  |
| `placeholder`            | 占位文本                                                                                 | `string`                                         | `''`         |
| `disabled`               | 是否禁用                                                                                 | `boolean`                                        | `false`      |
| `readonly`               | 是否只读                                                                                 | `boolean`                                        | `false`      |
| `loading`                | 是否处于加载中状态（展示加载指示器、设置 `aria-busy`、输入只读并阻止增减/清空/确认提交） | `boolean`                                        | `false`      |
| `clearable`              | 是否可清空                                                                               | `boolean`                                        | `false`      |
| `clearLabel`             | 清空按钮的无障碍名称（`aria-label`）                                                     | `string`                                         | `'清空内容'` |
| `keyboard`               | 是否响应键盘增减：`ArrowUp`/`ArrowDown` 步进，`Home`/`End` 跳到 `min`/`max`              | `boolean`                                        | `true`       |
| `increaseLabel`          | 增加按钮的无障碍名称（`aria-label`）                                                     | `string`                                         | `'增加'`     |
| `decreaseLabel`          | 减少按钮的无障碍名称（`aria-label`）                                                     | `string`                                         | `'减少'`     |
| `block`                  | 是否占满父容器宽度                                                                       | `boolean`                                        | `true`       |

> 除 `class` 与 `style` 作用在根容器外，其余原生属性（`id`、`name`、`required`、`aria-*` 等）均透传至内部输入元素。控件按钮固定为 `type="button"`，不会触发表单提交。

### Events

| 事件名              | 说明                                                        | 参数                                            |
| ------------------- | ----------------------------------------------------------- | ----------------------------------------------- |
| `update:modelValue` | 绑定值变化（`v-model`）                                     | `(val: number \| null)`                         |
| `input`             | 输入过程中触发（解析成功后同步）                            | `(val: number \| null)`                         |
| `change`            | 失焦、回车或点击增减按钮确认变化时触发                      | `(val: number \| null, oldVal: number \| null)` |
| `focus`             | 获得焦点时触发                                              | `(e: FocusEvent)`                               |
| `blur`              | 失去焦点时触发                                              | `(e: FocusEvent)`                               |
| `clear`             | 点击清空按钮时触发                                          | —                                               |
| `enter`             | 按下回车键时触发（规避 IME 组词误触发，禁用或加载中不触发） | `(e: KeyboardEvent)`                            |

### Slots

| 插槽名          | 说明               |
| --------------- | ------------------ |
| `prefix`        | 输入框前置内容     |
| `suffix`        | 输入框后置内容     |
| `loading`       | 自定义加载中指示器 |
| `increase-icon` | 自定义增加按钮内容 |
| `decrease-icon` | 自定义减少按钮内容 |

### Expose

| 方法名     | 说明             | 类型         |
| ---------- | ---------------- | ------------ |
| `focus`    | 聚焦输入框       | `() => void` |
| `blur`     | 使输入框失焦     | `() => void` |
| `select`   | 全选输入框内文本 | `() => void` |
| `clear`    | 清空并重新聚焦   | `() => void` |
| `increase` | 按当前步长增加   | `() => void` |
| `decrease` | 按当前步长减少   | `() => void` |

### 完整类型定义

- [InputNumberProps](../api/InputNumber/interfaces/InputNumberProps.md)
- [InputNumberEmits](../api/InputNumber/interfaces/InputNumberEmits.md)
- [InputNumberSlots](../api/InputNumber/interfaces/InputNumberSlots.md)
- [InputNumberExpose](../api/InputNumber/interfaces/InputNumberExpose.md)
