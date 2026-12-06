# Select 选择器

基于 [Popup](./popup.md) 的下拉选择器，支持单选、多选、选项分组、搜索筛选、多种外观变体、四档尺寸、校验状态、加载态以及丰富的自定义插槽。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

通过 `v-model` 与 `options` 绑定数据，单个选项可设置 `disabled: true` 禁用。透传的 `id` 与 `aria-*` 属性会直接绑定到内部下拉触发控件（`combobox`），可与原生 `<label for="...">` 建立无障碍关联；支持 `ArrowUp` / `ArrowDown` / `Home` / `End` / `Enter` / `Space` / `Esc` 及首字母键入导航。

:::demo

../demo/select/demo-basic.vue

:::

## 外观变体

支持 `outline`（默认描边）、`filled`（填充背景）与 `ghost`（极简无框）三种外观变体。

:::demo

../demo/select/demo-variants.vue

:::

## 尺寸

支持 `xs`（24px）、`small`（28px）、`default`（32px）、`large`（40px）四档尺寸，触发器与下拉选项行高同步调整，与 `PlButton`、`PlInput` 高度保持一致。

:::demo

../demo/select/demo-sizes.vue

:::

## 校验状态

通过 `status` 设置 `error`、`warning` 或 `success` 语义状态；当 `status="error"` 时自动同步 `aria-invalid="true"`，建议配合 `aria-describedby` 关联具体提示文案。

:::demo

../demo/select/demo-status.vue

:::

## 可清空

设置 `clearable` 后，存在选中值时展示可键盘聚焦的清空按钮，点击可将单选重置为 `null`（多选重置为 `[]`），可通过 `clearLabel` 定制按钮的 `aria-label`。

:::demo

../demo/select/demo-clearable.vue

:::

## 禁用与加载中

通过 `disabled` 禁用整个选择器；设置 `loading` 展示加载指示器并同步 `aria-busy="true"`，期间保留键盘焦点并阻止展开下拉与清空，支持通过 `#loading` 插槽自定义加载指示器。

:::demo

../demo/select/demo-disabled.vue

:::

## 选项分组

在 `options` 中传入包含 `label` 与 `options` 字段的分组对象即可对选项分组展示；在分组上设置 `disabled: true` 可整组禁用。

:::demo

../demo/select/demo-group.vue

:::

## 多选与标签折叠

开启 `multiple` 进入多选模式，`v-model` 绑定值数组；可通过 `max-tag-count` 限制展示的标签数量并将超出项折叠为 `+N`。

:::demo

../demo/select/demo-multiple.vue

:::

## 搜索筛选

开启 `filterable` 后可在触发器内直接输入关键词筛选选项（默认按 `label` 与 `description` 匹配，也可通过 `filter-method` 自定义筛选逻辑），回车选定已兼容输入法（IME）组词态。

:::demo

../demo/select/demo-filterable.vue

:::

## 自定义插槽

支持 `#prefix`、`#suffix`、`#label`、`#option`、`#header`、`#footer` 与 `#empty` 插槽定制触发器与下拉面板内容。

:::demo

../demo/select/demo-slots.vue

:::

## API

### Props

| 属性                     | 说明                                                                    | 类型                                               | 默认值           |
| ------------------------ | ----------------------------------------------------------------------- | -------------------------------------------------- | ---------------- |
| `modelValue` / `v-model` | 选中值（多选模式下为数组）                                              | `SelectOptionValue \| SelectOptionValue[] \| null` | `null`           |
| `options`                | 选项列表，支持普通选项与分组选项混排                                    | `SelectOptionItem[]`                               | `[]`             |
| `variant`                | 选择器外观变体                                                          | `'outline' \| 'filled' \| 'ghost'`                 | `'outline'`      |
| `size`                   | 选择器尺寸（与 `PlButton` / `PlInput` 高度对齐）                        | `'xs' \| 'small' \| 'default' \| 'large'`          | `'default'`      |
| `status`                 | 校验状态；`'error'` 时同步 `aria-invalid="true"`                        | `'default' \| 'error' \| 'warning' \| 'success'`   | `'default'`      |
| `placeholder`            | 占位文本                                                                | `string`                                           | `'请选择'`       |
| `disabled`               | 是否禁用                                                                | `boolean`                                          | `false`          |
| `loading`                | 是否处于加载中状态（展示加载指示器、设置 `aria-busy` 并阻止展开与清空） | `boolean`                                          | `false`          |
| `loadingText`            | 下拉面板处于加载态时的提示文本                                          | `string`                                           | `'加载中...'`    |
| `clearable`              | 是否可清空                                                              | `boolean`                                          | `false`          |
| `clearLabel`             | 清空按钮的无障碍名称（`aria-label`）                                    | `string`                                           | `'清空选择'`     |
| `multiple`               | 是否开启多选模式                                                        | `boolean`                                          | `false`          |
| `maxTagCount`            | 多选模式下最多展示的标签数量，超出部分折叠为 `+N`                       | `number`                                           | —                |
| `filterable`             | 是否支持搜索筛选选项                                                    | `boolean`                                          | `false`          |
| `filterMethod`           | 自定义筛选函数（仅 `filterable` 为 `true` 时生效）                      | `(query: string, option: SelectOption) => boolean` | —                |
| `noMatchText`            | 无匹配筛选结果时的提示文本                                              | `string`                                           | `'无匹配结果'`   |
| `emptyText`              | 选项为空时的提示文本                                                    | `string`                                           | `'暂无数据'`     |
| `block`                  | 是否占满父容器宽度                                                      | `boolean`                                          | `true`           |
| `name`                   | 原生表单字段名，设置后渲染隐藏域参与表单提交                            | `string`                                           | —                |
| `teleported`             | 下拉面板是否传送到 `body`                                               | `boolean`                                          | `true`           |
| `placement`              | 下拉面板弹出位置                                                        | `PopupPlacement`                                   | `'bottom-start'` |

> 除 `class` 与 `style` 作用在根容器外，其余属性（`id`、`aria-label`、`aria-labelledby`、`aria-describedby`、`aria-required` 等）均透传至内部下拉触发控件（`combobox`）。

### SelectOption

| 字段          | 说明             | 类型               | 默认值  |
| ------------- | ---------------- | ------------------ | ------- |
| `label`       | 选项展示文本     | `string`           | —       |
| `value`       | 选项值           | `string \| number` | —       |
| `disabled`    | 是否禁用该选项   | `boolean`          | `false` |
| `description` | 选项辅助描述文本 | `string`           | —       |

### SelectOptionGroup

| 字段       | 说明             | 类型             | 默认值  |
| ---------- | ---------------- | ---------------- | ------- |
| `label`    | 分组标题         | `string`         | —       |
| `options`  | 分组内的选项列表 | `SelectOption[]` | —       |
| `disabled` | 是否禁用整个分组 | `boolean`        | `false` |

### Events

| 事件名              | 说明                                 | 参数                       |
| ------------------- | ------------------------------------ | -------------------------- |
| `update:modelValue` | 选中值变化（`v-model`）              | `(val: SelectValue)`       |
| `change`            | 选中值变化时触发                     | `(val: SelectValue)`       |
| `visible-change`    | 下拉面板展开或收起时触发             | `(visible: boolean)`       |
| `clear`             | 点击清空按钮时触发                   | —                          |
| `focus`             | 触发器获得焦点时触发                 | `(e: FocusEvent)`          |
| `blur`              | 触发器失去焦点时触发                 | `(e: FocusEvent)`          |
| `search`            | 搜索关键词变化时触发（`filterable`） | `(query: string)`          |
| `remove-tag`        | 多选模式下移除单个标签时触发         | `(val: SelectOptionValue)` |

### Slots

| 插槽名    | 说明                 | 作用域参数                                                                        |
| --------- | -------------------- | --------------------------------------------------------------------------------- |
| `prefix`  | 触发器前置内容       | —                                                                                 |
| `suffix`  | 触发器后置内容       | —                                                                                 |
| `loading` | 自定义加载中指示器   | —                                                                                 |
| `label`   | 自定义选中项展示内容 | `{ option: SelectOption }`                                                        |
| `option`  | 自定义下拉选项内容   | `{ option: SelectOption, selected: boolean, active: boolean, disabled: boolean }` |
| `empty`   | 自定义空状态内容     | —                                                                                 |
| `header`  | 下拉面板顶部内容     | —                                                                                 |
| `footer`  | 下拉面板底部内容     | —                                                                                 |

### Expose

| 方法名  | 说明         | 类型         |
| ------- | ------------ | ------------ |
| `open`  | 打开下拉面板 | `() => void` |
| `close` | 关闭下拉面板 | `() => void` |
| `clear` | 清空选中值   | `() => void` |
| `focus` | 聚焦选择器   | `() => void` |
| `blur`  | 使选择器失焦 | `() => void` |

### 完整类型定义

- [SelectProps](../api/Select/interfaces/SelectProps.md)
- [SelectOption](../api/Select/interfaces/SelectOption.md)
- [SelectOptionGroup](../api/Select/interfaces/SelectOptionGroup.md)
- [SelectEmits](../api/Select/interfaces/SelectEmits.md)
- [SelectSlots](../api/Select/interfaces/SelectSlots.md)
- [SelectExpose](../api/Select/interfaces/SelectExpose.md)
