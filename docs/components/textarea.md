# Textarea 文本域

用于输入多行长文本内容，支持 `outline` / `filled` / `ghost` 三种外观变体、四档尺寸、自适应高度（`autosize`）、字数统计、可清空、校验状态、加载态以及输入法安全的回车提交（`submit-on-enter`）。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

通过 `v-model` 绑定输入值。原生属性（如 `id`、`name`、`autocomplete`、`required`、`minlength`、`aria-describedby`）会自动透传至内部 `<textarea>` 元素，可直接与 `<label for="...">` 建立无障碍关联。默认保留纵向手动拖拽调整高度的能力。

:::demo

../demo/textarea/demo-basic.vue

:::

## 自适应高度

开启 `autosize` 后，文本域高度会随输入内容自动增减；支持传入 `{ minRows, maxRows }` 约束最小与最大行数，超出上限后自动出现纵向滚动条。底层优先使用现代 CSS `field-sizing: content`，并在不支持的浏览器中自动回退至等宽镜像布局。

:::demo

../demo/textarea/demo-autosize.vue

:::

## 外观变体

支持 `outline`（默认描边）、`filled`（填充背景）与 `ghost`（无边框透明）三种外观变体。

:::demo

../demo/textarea/demo-variants.vue

:::

## 尺寸

支持 `xs`、`small`、`default` 与 `large` 四档尺寸，适配紧凑表单与长文编辑等不同密度场景。

:::demo

../demo/textarea/demo-sizes.vue

:::

## 字数统计与可清空

设置 `show-count` 展示字符计数（配合 `maxlength` 显示 `当前 / 上限`），设置 `clearable` 在存在内容时展示可键盘聚焦的清空按钮，可通过 `clearLabel` 定制按钮的 `aria-label`。

:::demo

../demo/textarea/demo-count-clearable.vue

:::

## 禁用、只读、加载与校验状态

支持 `disabled`、`readonly`、`loading`（同步 `aria-busy="true"`，保留键盘焦点并阻止清空与回车提交）以及 `status`（`error`、`warning`、`success`）。传入原生约束（如 `required`、`minlength`）且未显式覆盖 `status` / `aria-invalid` 时，会在编辑失焦或表单提交失败后自动同步错误样式与 `aria-invalid="true"`，输入修正后即时恢复。

:::demo

../demo/textarea/demo-states.vue

:::

## 回车提交与插槽扩展

设置 `submit-on-enter` 后，按下 `Enter` 会阻止默认换行并触发 `submit` 事件，`Shift + Enter` 仍正常换行，同时自动规避中文、日文等输入法（IME）组词确认时的误提交。结合 `#prefix` 与 `#suffix` 插槽可快速组装对话回复框，并建议始终保留显式的 `<button type="submit">` 提交入口。

:::demo

../demo/textarea/demo-enter-submit.vue

:::

## API

### Props

| 属性                     | 说明                                                                               | 类型                                             | 默认值       |
| ------------------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------ | ------------ |
| `modelValue` / `v-model` | 绑定值                                                                             | `string`                                         | `''`         |
| `variant`                | 外观变体                                                                           | `'outline' \| 'filled' \| 'ghost'`               | `'outline'`  |
| `size`                   | 文本域尺寸                                                                         | `'xs' \| 'small' \| 'default' \| 'large'`        | `'default'`  |
| `status`                 | 校验状态；`'error'` 时自动同步 `aria-invalid="true"`                               | `'default' \| 'error' \| 'warning' \| 'success'` | `'default'`  |
| `placeholder`            | 占位文本                                                                           | `string`                                         | `''`         |
| `rows`                   | 原生可见行数（开启 `autosize` 且未指定 `minRows` 时作为默认最小行数）              | `number`                                         | `3`          |
| `autosize`               | 是否根据内容自动调整高度；支持传入 `{ minRows?: number; maxRows?: number }`        | `boolean \| TextareaAutosizeConfig`              | `false`      |
| `resize`                 | 拖拽缩放方式（未开启 `autosize` 默认 `'vertical'`，开启 `autosize` 默认 `'none'`） | `'vertical' \| 'none' \| 'both' \| 'horizontal'` | —            |
| `disabled`               | 是否禁用                                                                           | `boolean`                                        | `false`      |
| `readonly`               | 是否只读（保持焦点与文本可选中复制）                                               | `boolean`                                        | `false`      |
| `loading`                | 是否处于加载中状态（展示加载指示器、设置 `aria-busy` 并阻止清空与回车提交）        | `boolean`                                        | `false`      |
| `clearable`              | 是否可清空                                                                         | `boolean`                                        | `false`      |
| `clearLabel`             | 清空按钮的无障碍名称（`aria-label`）                                               | `string`                                         | `'清空内容'` |
| `showCount`              | 是否展示字数统计                                                                   | `boolean`                                        | `false`      |
| `maxlength`              | 最大输入长度                                                                       | `number`                                         | —            |
| `submitOnEnter`          | 启用 `Enter` 提交（`Shift + Enter` 换行，自动规避输入法组合态误触发）              | `boolean`                                        | `false`      |
| `block`                  | 是否占满父容器宽度                                                                 | `boolean`                                        | `true`       |

> 除 `class` 与 `style` 作用在根容器外，其余原生属性（`id`、`name`、`autocomplete`、`required`、`minlength`、`aria-*` 等）均透传至内部 `<textarea>`。

### Events

| 事件名              | 说明                                                        | 参数                              |
| ------------------- | ----------------------------------------------------------- | --------------------------------- |
| `update:modelValue` | 输入值变化（`v-model`）                                     | `(val: string)`                   |
| `input`             | 输入时实时触发（IME 组词结束后同步）                        | `(val: string)`                   |
| `change`            | 失焦确认变化时触发                                          | `(val: string)`                   |
| `focus`             | 获得焦点时触发                                              | `(e: FocusEvent)`                 |
| `blur`              | 失去焦点时触发                                              | `(e: FocusEvent)`                 |
| `clear`             | 点击清空按钮时触发                                          | —                                 |
| `enter`             | 按下回车键时触发（规避 IME 组词误触发，禁用或加载中不触发） | `(e: KeyboardEvent)`              |
| `submit`            | 开启 `submitOnEnter` 时按下 `Enter`（不含 `Shift`）触发     | `(val: string, e: KeyboardEvent)` |

### Slots

| 插槽名    | 说明                                 |
| --------- | ------------------------------------ |
| `prefix`  | 顶部前置区域内容                     |
| `suffix`  | 底部操作区内容（与字数统计并排展示） |
| `loading` | 自定义加载中指示器                   |

### Expose

| 方法名   | 说明             | 类型         |
| -------- | ---------------- | ------------ |
| `focus`  | 聚焦文本域       | `() => void` |
| `blur`   | 使文本域失焦     | `() => void` |
| `select` | 全选文本域内文本 | `() => void` |
| `clear`  | 清空并重新聚焦   | `() => void` |

### TextareaAutosizeConfig

| 属性      | 说明                             | 类型     |
| --------- | -------------------------------- | -------- |
| `minRows` | 最小行数                         | `number` |
| `maxRows` | 最大行数（超出后显示纵向滚动条） | `number` |

### 完整类型定义

- [TextareaProps](../api/Textarea/interfaces/TextareaProps.md)
- [TextareaAutosizeConfig](../api/Textarea/interfaces/TextareaAutosizeConfig.md)
- [TextareaEmits](../api/Textarea/interfaces/TextareaEmits.md)
- [TextareaSlots](../api/Textarea/interfaces/TextareaSlots.md)
- [TextareaExpose](../api/Textarea/interfaces/TextareaExpose.md)
