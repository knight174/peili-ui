# Segmented 分段控制器

紧凑的互斥分段选择器，适用于视图切换、筛选条件与单位切换等场景。基于原生 `<input type="radio">` 与 `role="radiogroup"` 构建，保留浏览器方向键导航、单 Tab 焦点停留与表单提交语义。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。同页内容面板切换请使用 [Tabs](./tabs.md) 的 `variant="segmented"`。

## 基础用法

通过 `options` 配置选项，并用 `v-model` 绑定当前选中值。未显式传入 `name` 时会自动生成唯一字段名。

:::demo

../demo/segmented/demo-basic.vue

:::

## 外观变体

支持 `default`（柔和浅底）与 `outline`（描边）两种外观。

:::demo

../demo/segmented/demo-variants.vue

:::

## 尺寸

支持 `xs`（24px）、`small`（28px）、`default`（32px）与 `large`（40px）四档尺寸，与 Button / Input 对齐。

:::demo

../demo/segmented/demo-sizes.vue

:::

## 通栏与图标

设置 `block` 可使选项均分占满父容器宽度；选项可配置 `icon`，纯图标模式请提供 `ariaLabel`。

:::demo

../demo/segmented/demo-block-icons.vue

:::

## 禁用、只读与校验状态

通过 `disabled` 禁用交互，通过 `readonly` 阻止切换但保留键盘焦点，或通过 `status` 设置 `error`、`warning`、`success` 校验状态（`error` 自动同步 `aria-invalid="true"`）。单个选项也可设置 `disabled`。

:::demo

../demo/segmented/demo-states.vue

:::

## 加载中与异步切换拦截

通过 `loading` 可在当前选中项展示加载指示器并阻止切换；也可传入 `before-change` 在切换前同步或异步拦截——返回 `false` 或 rejected Promise 可取消切换，返回 Promise 时目标项自动进入加载态并设置 `aria-busy="true"`（保持焦点，不改写原生 `disabled`）。

:::demo

../demo/segmented/demo-loading.vue

:::

## 自定义选项内容

通过 `#option`、`#icon` 或 `#loading` 插槽自定义选项与加载指示器；不含默认文案的纯图标项请提供 `aria-label` / `ariaLabel`。

:::demo

../demo/segmented/demo-slots.vue

:::

## API

### Props

| 属性                     | 说明                                                                               | 类型                                                         | 默认值      |
| ------------------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------------------ | ----------- |
| `modelValue` / `v-model` | 当前选中值                                                                         | `string \| number`                                           | —           |
| `defaultValue`           | 非受控模式下的默认选中值                                                           | `string \| number`                                           | —           |
| `options`                | 选项列表                                                                           | `SegmentedOption[]`                                          | `[]`        |
| `name`                   | 原生表单字段名（未设置时自动生成唯一名称）                                         | `string`                                                     | —           |
| `variant`                | 外观变体                                                                           | `'default' \| 'outline'`                                     | `'default'` |
| `size`                   | 尺寸                                                                               | `'xs' \| 'small' \| 'default' \| 'large'`                    | `'default'` |
| `status`                 | 校验状态；`'error'` 时自动同步 `aria-invalid`                                      | `'default' \| 'error' \| 'warning' \| 'success'`             | `'default'` |
| `disabled`               | 是否禁用整个控制器                                                                 | `boolean`                                                    | `false`     |
| `readonly`               | 是否只读；保持焦点但阻止切换                                                       | `boolean`                                                    | `false`     |
| `loading`                | 是否处于加载中状态（展示加载指示器、设置 `aria-busy` 并阻止切换）                  | `boolean`                                                    | `false`     |
| `block`                  | 是否占满父容器宽度（选项均分拉伸）                                                 | `boolean`                                                    | `false`     |
| `beforeChange`           | 选中前拦截钩子；返回 `false` 或 rejected Promise 阻止切换，返回 Promise 自动加载态 | `(nextValue: SegmentedValue) => boolean \| Promise<boolean>` | —           |

> 除 `class` 与 `style` 作用在根容器外，其余原生属性（`id`、`aria-label`、`aria-labelledby`、`aria-describedby` 等）会应用到根 `radiogroup`。建议始终提供组级 `aria-label` 或关联标签。

### SegmentedOption

| 属性        | 说明                                         | 类型               | 默认值  |
| ----------- | -------------------------------------------- | ------------------ | ------- |
| `value`     | 选项值                                       | `string \| number` | —       |
| `label`     | 选项文案；纯图标模式可留空                   | `string`           | —       |
| `disabled`  | 是否禁用该选项                               | `boolean`          | `false` |
| `icon`      | 内置图标名称（传给 `PlIcon` 的 `name`）      | `string`           | —       |
| `ariaLabel` | 纯图标选项的无障碍标签；无文案时强烈建议设置 | `string`           | —       |

### Events

| 事件名              | 说明             | 参数                      |
| ------------------- | ---------------- | ------------------------- |
| `update:modelValue` | 选中值变化       | `(value: SegmentedValue)` |
| `change`            | 选中值确认后触发 | `(value: SegmentedValue)` |
| `focus`             | 获得焦点时触发   | `(e: FocusEvent)`         |
| `blur`              | 失去焦点时触发   | `(e: FocusEvent)`         |

### Slots

| 插槽名    | 说明             | 参数                                                              |
| --------- | ---------------- | ----------------------------------------------------------------- |
| `option`  | 自定义单个选项   | `{ option: SegmentedOption; active: boolean; disabled: boolean }` |
| `icon`    | 自定义选项图标   | `{ option: SegmentedOption; active: boolean }`                    |
| `loading` | 自定义加载指示器 | —                                                                 |

### Expose

| 方法名   | 说明                                                                         | 类型                              |
| -------- | ---------------------------------------------------------------------------- | --------------------------------- |
| `focus`  | 聚焦当前选中项（若无可聚焦项则聚焦首个可用项）                               | `() => void`                      |
| `blur`   | 使当前聚焦项失焦                                                             | `() => void`                      |
| `select` | 编程方式选中指定值（受 `disabled`/`readonly`/`loading`/`beforeChange` 约束） | `(value: SegmentedValue) => void` |

### 完整类型定义

- [SegmentedProps](../api/Segmented/interfaces/SegmentedProps.md)
- [SegmentedEmits](../api/Segmented/interfaces/SegmentedEmits.md)
- [SegmentedSlots](../api/Segmented/interfaces/SegmentedSlots.md)
- [SegmentedExpose](../api/Segmented/interfaces/SegmentedExpose.md)
- [SegmentedOption](../api/Segmented/interfaces/SegmentedOption.md)
