# Input 输入框

通过鼠标或键盘输入单行文本内容，支持多种外观变体、四档尺寸、校验状态、加载态、密码显隐切换、字数统计、前后缀插槽以及输入框组组合。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

通过 `v-model` 绑定输入值。原生属性（如 `id`、`name`、`autocomplete`、`inputmode`、`enterkeyhint`、`required`、`aria-describedby`）会自动透传至内部 `<input>` 元素，可直接与 `<label for="...">` 建立无障碍关联。

:::demo

../demo/input/demo-basic.vue

:::

## 外观变体

支持 `outline`（默认描边）、`filled`（填充背景）与 `ghost`（极简无框）三种外观变体。

:::demo

../demo/input/demo-variants.vue

:::

## 尺寸

支持 `xs`（24px）、`small`（28px）、`default`（32px）、`large`（40px）四档尺寸，与 `PlButton` 高度保持一致，便于并排组合。

:::demo

../demo/input/demo-sizes.vue

:::

## 校验状态

通过 `status` 设置 `error`、`warning` 或 `success` 语义状态；当 `status="error"` 时自动同步 `aria-invalid="true"`。建议配合 `aria-describedby` 关联具体错误说明文案。

当传入原生表单约束（`required`、`pattern`、`minlength`、`min`、`max`、`step` 或 `type="email" | "url" | "number"`）且未显式覆盖 `status` / `aria-invalid` 时，内部会按以下时机自动同步错误样式与 `aria-invalid`：

- **初始加载**：默认设为 `aria-invalid="false"`，避免空必填项被读屏提前误报；
- **仅聚焦后直接失焦**：未编辑过内容时不触发错误态；
- **编辑后失焦（`blur`）或提交失败（`invalid`）**：校验不通过时同步 `aria-invalid="true"` 与错误边框；
- **输入修正（`input`）**：重新满足约束后即时清除错误态；
- **表单重置（`reset`）**：恢复初始状态。

:::demo

../demo/input/demo-status.vue

:::

## 可清空

设置 `clearable` 后，存在内容时展示可键盘聚焦的清空按钮，可通过 `clearLabel` 定制按钮的 `aria-label`。

:::demo

../demo/input/demo-clearable.vue

:::

## 密码切换

在 `type="password"` 时开启 `show-password`，提供带 `aria-pressed` 状态的密码可见性切换按钮。

:::demo

../demo/input/demo-password.vue

:::

## 字数统计

设置 `show-count` 展示字符计数；配合 `maxlength` 使用时以 `当前 / 上限` 形式展示。

:::demo

../demo/input/demo-count.vue

:::

## 加载中与回车提交

设置 `loading` 展示加载指示器并同步 `aria-busy="true"`，期间保留键盘焦点并阻止回车提交与清空；支持通过 `#loading` 插槽自定义加载指示器（与 `PlButton` 保持一致）。`enter` 事件会自动规避中文、日文等输入法（IME）组词确认时的误触发。

:::demo

../demo/input/demo-loading.vue

:::

## 禁用与只读

通过 `disabled` 禁用交互，或通过 `readonly` 限制编辑但保留文本可选中与复制。

:::demo

../demo/input/demo-disabled.vue

:::

## 前后缀与输入类型

使用 `#prefix` / `#suffix` 在输入框内部放置图标或单位，配合 `type`、`maxlength` 控制输入行为。

:::demo

../demo/input/demo-slots.vue

:::

## 输入框组

使用 `PlInputGroup` 将 `PlInput`、`PlInputAddon` 与 `PlButton` 组合成一体化控件，自动合并相邻边框与圆角，并支持通过组级 `variant` / `size` / `status` / `disabled` / `readonly` 统一配置（子输入框显式传值时优先生效）。建议通过 `aria-label` 为输入框组提供无障碍名称。

:::demo

../demo/input/demo-group.vue

:::

## API

### Props

| 属性                     | 说明                                                                        | 类型                                                                        | 默认值       |
| ------------------------ | --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------ |
| `modelValue` / `v-model` | 绑定值                                                                      | `string`                                                                    | `''`         |
| `type`                   | 原生 input 类型                                                             | `'text' \| 'password' \| 'number' \| 'email' \| 'tel' \| 'url' \| 'search'` | `'text'`     |
| `variant`                | 外观变体（在 `PlInputGroup` 内可继承）                                      | `'outline' \| 'filled' \| 'ghost'`                                          | `'outline'`  |
| `size`                   | 输入框尺寸（在 `PlInputGroup` 内可继承）                                    | `'xs' \| 'small' \| 'default' \| 'large'`                                   | `'default'`  |
| `status`                 | 校验状态（在 `PlInputGroup` 内可继承）；`'error'` 时同步 `aria-invalid`     | `'default' \| 'error' \| 'warning' \| 'success'`                            | `'default'`  |
| `placeholder`            | 占位文本                                                                    | `string`                                                                    | `''`         |
| `disabled`               | 是否禁用（在 `PlInputGroup` 内可继承）                                      | `boolean`                                                                   | `false`      |
| `readonly`               | 是否只读（在 `PlInputGroup` 内可继承）                                      | `boolean`                                                                   | `false`      |
| `loading`                | 是否处于加载中状态（展示加载指示器、设置 `aria-busy` 并阻止回车提交与清空） | `boolean`                                                                   | `false`      |
| `clearable`              | 是否可清空                                                                  | `boolean`                                                                   | `false`      |
| `clearLabel`             | 清空按钮的无障碍名称（`aria-label`）                                        | `string`                                                                    | `'清空内容'` |
| `showPassword`           | `type="password"` 时是否显示密码切换按钮                                    | `boolean`                                                                   | `false`      |
| `showCount`              | 是否展示字数统计                                                            | `boolean`                                                                   | `false`      |
| `maxlength`              | 最大输入长度                                                                | `number`                                                                    | —            |
| `block`                  | 是否占满父容器宽度                                                          | `boolean`                                                                   | `true`       |

> 除 `class` 与 `style` 作用在根容器外，其余原生属性（`id`、`name`、`autocomplete`、`inputmode`、`enterkeyhint`、`required`、`pattern`、`aria-*` 等）均透传至内部 `<input>`。

### Events

| 事件名              | 说明                                                        | 参数                 |
| ------------------- | ----------------------------------------------------------- | -------------------- |
| `update:modelValue` | 输入值变化（`v-model`）                                     | `(val: string)`      |
| `input`             | 输入时实时触发（IME 组词结束后同步）                        | `(val: string)`      |
| `change`            | 失焦或回车确认变化时触发                                    | `(val: string)`      |
| `focus`             | 获得焦点时触发                                              | `(e: FocusEvent)`    |
| `blur`              | 失去焦点时触发                                              | `(e: FocusEvent)`    |
| `clear`             | 点击清空按钮时触发                                          | —                    |
| `enter`             | 按下回车键时触发（规避 IME 组词误触发，禁用或加载中不触发） | `(e: KeyboardEvent)` |

### Slots

| 插槽名    | 说明               |
| --------- | ------------------ |
| `prefix`  | 输入框前置内容     |
| `suffix`  | 输入框后置内容     |
| `loading` | 自定义加载中指示器 |

### Expose

| 方法名   | 说明             | 类型         |
| -------- | ---------------- | ------------ |
| `focus`  | 聚焦输入框       | `() => void` |
| `blur`   | 使输入框失焦     | `() => void` |
| `select` | 全选输入框内文本 | `() => void` |
| `clear`  | 清空并重新聚焦   | `() => void` |

### InputGroup Props

| 属性          | 说明                                                           | 类型                                             | 默认值         |
| ------------- | -------------------------------------------------------------- | ------------------------------------------------ | -------------- |
| `orientation` | 排列方向                                                       | `'horizontal' \| 'vertical'`                     | `'horizontal'` |
| `variant`     | 统一设置组内输入框外观变体（子输入框显式设置时以子输入框为准） | `'outline' \| 'filled' \| 'ghost'`               | —              |
| `size`        | 统一设置组内输入框尺寸（子输入框显式设置时以子输入框为准）     | `'xs' \| 'small' \| 'default' \| 'large'`        | —              |
| `status`      | 统一设置组内输入框校验状态（子输入框显式设置时以子输入框为准） | `'default' \| 'error' \| 'warning' \| 'success'` | —              |
| `disabled`    | 统一禁用组内输入框（子输入框显式设置时以子输入框为准）         | `boolean`                                        | —              |
| `readonly`    | 统一设置组内输入框为只读（子输入框显式设置时以子输入框为准）   | `boolean`                                        | —              |
| `block`       | 是否占满父容器宽度                                             | `boolean`                                        | `false`        |

### InputGroup Slots

| 插槽名    | 说明                             |
| --------- | -------------------------------- |
| `default` | 组内的输入框、附加标签或按钮列表 |

### InputAddon Slots

| 插槽名    | 说明         |
| --------- | ------------ |
| `default` | 附加标签内容 |

### 完整类型定义

- [InputProps](../api/Input/interfaces/InputProps.md)
- [InputEmits](../api/Input/interfaces/InputEmits.md)
- [InputSlots](../api/Input/interfaces/InputSlots.md)
- [InputExpose](../api/Input/interfaces/InputExpose.md)
- [InputGroupProps](../api/Input/interfaces/InputGroupProps.md)
- [InputGroupSlots](../api/Input/interfaces/InputGroupSlots.md)
- [InputAddonSlots](../api/Input/interfaces/InputAddonSlots.md)
