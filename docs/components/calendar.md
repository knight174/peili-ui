# Calendar 日历

用于展示月视图并选择日期。默认以行内面板呈现；设置 `inline` 为 `false` 后作为日期选择器，复用 [Input](./input.md) 作为触发器、[Popup](./popup.md) 承载面板，头部的上月 / 下月使用 [Button](./button.md)，年月切换使用 [Select](./select.md)。

绑定值推荐使用与时区无关的 `YYYY-MM-DD` 字符串，也可传入 `Date`（按本地年月日解析）。组件内部按公历年月日计算，避免把日历日当成 UTC 时刻而产生跨日偏差。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

行内模式直接展示月历。点击日期完成选择；可用方向键在日期间移动，`Enter` / `Space` 确认，`PageUp` / `PageDown` 切换月份，配合 `Shift` 切换年份。

:::demo

../demo/calendar/demo-basic.vue

:::

## 日期选择器

设置 `:inline="false"` 后，通过输入框打开日历面板。透传的 `id` 与 `aria-*` 会绑定到内部输入框，可与原生 `<label for="...">` 关联。`clearable` 可清空已选日期；自定义 `#suffix` 时清空按钮仍会保留。按 `Esc` 或选中日期关闭面板时焦点回到输入框；点击外部关闭则把焦点留给新的目标，并在离开字段后触发失焦校验。

:::demo

../demo/calendar/demo-picker.vue

:::

## 尺寸

支持 `xs`（日期格 24px）、`small`（28px）、`default`（32px）、`large`（40px）四档尺寸，与 `PlButton`、`PlInput` 高度节奏对齐。

:::demo

../demo/calendar/demo-sizes.vue

:::

选择器模式同样支持四档尺寸：

:::demo

../demo/calendar/demo-picker-sizes.vue

:::

## 外观变体

`variant` 支持 `outline`、`filled`、`ghost`。选择器模式作用于触发器，行内模式作用于面板边框与底色。

:::demo

../demo/calendar/demo-variant.vue

:::

## 校验状态

可通过 `status` 设置 `error`、`warning` 或 `success`；当 `status="error"` 时自动同步 `aria-invalid="true"`。行内面板与选择器触发器都会体现对应状态。

:::demo

../demo/calendar/demo-status.vue

:::

## 禁用、只读与可选范围

`disabled` 禁用整个日历；`readonly` 保持可聚焦但不可改值，选择器模式也不会展开面板；`loading` 展示加载指示并设置 `aria-busy="true"`。`min` / `max` 限制可选闭区间，边界月份的翻月按钮会禁用；`disabledDate` 可按日期自定义禁用。

:::demo

../demo/calendar/demo-disabled.vue

:::

## 手动输入

选择器模式下设置 `editable` 后，可在输入框中键入 `YYYY-MM-DD`，回车或失焦时确认；无法解析或不在可选范围内时恢复为当前值。打开面板时焦点留在输入框，便于继续键入。

:::demo

../demo/calendar/demo-editable.vue

:::

## 语言与一周起始日

`locale` 控制星期、月份、年份与完整日期的文案；`firstDayOfWeek` 为 `0` 时从周日开始，为 `1` 时从周一开始。

:::demo

../demo/calendar/demo-locale.vue

:::

## 表单集成

放入 [Form](./form.md) / [FormItem](./form.md) 后，会继承尺寸、禁用、只读与校验状态。选择器模式在真正离开字段后触发失焦校验；行内模式可通过标签关联到日历控件。

:::demo

../demo/calendar/demo-form.vue

:::

## 自定义单元格

通过 `#date` 插槽自定义日期内容，插槽参数包含 `date`、`iso`、`selected`、`today`、`disabled` 与 `inCurrentMonth`。`#footer` 可替换面板底部。

:::demo

../demo/calendar/demo-slot.vue

:::

## API

### Props

| 属性                     | 说明                                                                                        | 类型                              | 默认值           |
| ------------------------ | ------------------------------------------------------------------------------------------- | --------------------------------- | ---------------- |
| `modelValue` / `v-model` | 选中日期，推荐 `YYYY-MM-DD`；传入 `Date` 时按本地年月日解析。变更时回传 ISO 字符串或 `null` | `string \| Date \| null`          | `null`           |
| `defaultValue`           | 非受控模式初始值                                                                            | `string \| Date \| null`          | `null`           |
| `inline`                 | 是否以行内面板展示；为 `false` 时作为日期选择器                                             | `boolean`                         | `true`           |
| `variant`                | 外观：`outline` / `filled` / `ghost`。选择器作用于触发器，行内作用于面板                    | `string`                          | `'outline'`      |
| `size`                   | 尺寸：`xs` / `small` / `default` / `large`                                                  | `string`                          | `'default'`      |
| `status`                 | 校验状态：`default` / `error` / `warning` / `success`                                       | `string`                          | `'default'`      |
| `placeholder`            | 选择器占位文本（仅选择器模式）                                                              | `string`                          | `'请选择日期'`   |
| `disabled`               | 是否禁用                                                                                    | `boolean`                         | `false`          |
| `readonly`               | 是否只读                                                                                    | `boolean`                         | `false`          |
| `loading`                | 是否加载中                                                                                  | `boolean`                         | `false`          |
| `clearable`              | 是否可清空                                                                                  | `boolean`                         | `false`          |
| `clearLabel`             | 清空按钮的 `aria-label`                                                                     | `string`                          | `'清空日期'`     |
| `editable`               | 选择器模式是否允许手动输入（仅选择器模式）                                                  | `boolean`                         | `false`          |
| `min`                    | 可选最小日期（含）                                                                          | `string \| Date`                  | —                |
| `max`                    | 可选最大日期（含）                                                                          | `string \| Date`                  | —                |
| `disabledDate`           | 自定义禁用日期                                                                              | `(iso, date) => boolean`          | —                |
| `firstDayOfWeek`         | 一周起始日，`0` 为周日，`1` 为周一                                                          | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `1`              |
| `locale`                 | 星期、月份、年份与完整日期文案的语言标记                                                    | `string`                          | `'zh-CN'`        |
| `showToday`              | 是否展示「今天」按钮                                                                        | `boolean`                         | `true`           |
| `yearRange`              | 年份下拉范围 `[起始年, 结束年]`                                                             | `[number, number]`                | —                |
| `defaultPanelDate`       | 面板初始展示年月                                                                            | `string \| Date`                  | —                |
| `block`                  | 是否占满父容器宽度；未设置时选择器为 `true`，行内为 `false`                                 | `boolean`                         | —                |
| `name`                   | 原生表单字段名                                                                              | `string`                          | —                |
| `teleported`             | 选择器面板是否传送到 body（仅选择器模式）                                                   | `boolean`                         | `true`           |
| `placement`              | 选择器面板弹出位置（仅选择器模式）                                                          | `PopupPlacement`                  | `'bottom-start'` |
| `ariaLabel`              | 面板无障碍标签（`aria-label`）                                                              | `string`                          | `'日历'`         |
| `prevMonthLabel`         | 上个月按钮的 `aria-label`                                                                   | `string`                          | `'上个月'`       |
| `nextMonthLabel`         | 下个月按钮的 `aria-label`                                                                   | `string`                          | `'下个月'`       |
| `yearSelectLabel`        | 年份下拉的 `aria-label`；未设置时随 `locale` 切换                                           | `string`                          | —                |
| `monthSelectLabel`       | 月份下拉的 `aria-label`；未设置时随 `locale` 切换                                           | `string`                          | —                |
| `todayText`              | 「今天」按钮文案                                                                            | `string`                          | `'今天'`         |

### Events

| 事件名              | 说明                                               | 参数                    |
| ------------------- | -------------------------------------------------- | ----------------------- |
| `update:modelValue` | 选中值变化（v-model）；回传 `YYYY-MM-DD` 或 `null` | `(val: string \| null)` |
| `change`            | 选中值变化                                         | `(val: string \| null)` |
| `panel-change`      | 面板展示年月变化                                   | `({ year, month })`     |
| `visible-change`    | 选择器面板显示状态变化（仅选择器模式）             | `(visible: boolean)`    |
| `clear`             | 点击清空时触发                                     | —                       |
| `focus`             | 触发器获得焦点（仅选择器模式）                     | `(e: FocusEvent)`       |
| `blur`              | 触发器失去焦点（仅选择器模式）                     | `(e: FocusEvent)`       |

### Slots

| 插槽名    | 说明                                                                                                 |
| --------- | ---------------------------------------------------------------------------------------------------- |
| `date`    | 自定义日期单元格，参数见上文                                                                         |
| `header`  | 自定义面板头部，参数 `{ year, month }`                                                               |
| `footer`  | 自定义面板底部                                                                                       |
| `prefix`  | 选择器触发器前置内容（仅选择器模式）                                                                 |
| `suffix`  | 选择器触发器后置内容（仅选择器模式）                                                                 |
| `loading` | 自定义加载指示器                                                                                     |
| `trigger` | 自定义选择器触发器，参数 `{ value, display, visible, disabled, open, close, clear }`（仅选择器模式） |

### Expose

| 方法名      | 说明                                           | 类型         |
| ----------- | ---------------------------------------------- | ------------ |
| `open`      | 打开日期面板（选择器模式）                     | `() => void` |
| `close`     | 关闭日期面板（选择器模式）                     | `() => void` |
| `clear`     | 清空选中日期                                   | `() => void` |
| `focus`     | 聚焦触发器或当前日期单元格                     | `() => void` |
| `blur`      | 使触发器失焦                                   | `() => void` |
| `prevMonth` | 切换到上个月                                   | `() => void` |
| `nextMonth` | 切换到下个月                                   | `() => void` |
| `goToday`   | 选中今天；今天不可选、禁用、只读或加载中时忽略 | `() => void` |

### 完整类型定义

- [CalendarProps](../api/Calendar/interfaces/CalendarProps.md)
- [CalendarEmits](../api/Calendar/interfaces/CalendarEmits.md)
- [CalendarSlots](../api/Calendar/interfaces/CalendarSlots.md)
- [CalendarExpose](../api/Calendar/interfaces/CalendarExpose.md)
- [CalendarDateSlotProps](../api/Calendar/interfaces/CalendarDateSlotProps.md)
