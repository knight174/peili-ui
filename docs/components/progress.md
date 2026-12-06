# Progress 进度条

基于原生 `<progress>` 元素构建的线形、环形与仪表盘进度指示器，自动具备无障碍进度语义，支持语义状态变体、四档尺寸、斜纹流动、分段刻度与不确定态。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

传入 `percentage` 控制当前进度；可通过 `#label` 插槽自动为原生 `<progress>` 关联可读标签，或通过 `format` 自定义文案（会自动同步至 `aria-valuetext`）。

:::demo

../demo/progress/demo-basic.vue

:::

## 语义变体与尺寸

通过 `variant` 区分主要、成功、警告、危险、信息与次要状态；开启 `showStatusIcon` 可在状态变体下以图标替代百分比文字。`size` 提供 `xs`、`small`、`default`、`large` 四档尺寸。

:::demo

../demo/progress/demo-variants-sizes.vue

:::

## 环形与仪表盘

将 `type` 设为 `circle` 或 `dashboard` 即可切换为环形或底部开口的仪表盘形态；通过默认插槽可在圆环中心展示自定义指标。

:::demo

../demo/progress/demo-circle-dashboard.vue

:::

## 内置文案、斜纹、分段与不确定态

线形模式支持 `textInside`（内置百分比）、`striped` / `stripedFlow`（斜纹与流动动画）以及 `steps`（等宽分段刻度）；当无法预估总耗时时，开启 `indeterminate` 展示循环进度动画，并自动适配系统减少动态效果偏好。

:::demo

../demo/progress/demo-striped-indeterminate.vue

:::

> 无障碍提示：当页面存在多个进度条且未提供 `#label` 插槽时，建议为每个实例传入描述性的 `label`（映射为 `<progress>` 的 `aria-label`）或 `ariaLabelledby`。

## API

### Props

| 属性             | 说明                                                                 | 类型                                                                                         | 默认值      |
| ---------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------- |
| `percentage`     | 进度百分比（0–100，超出范围自动钳制）                                | `number`                                                                                     | `0`         |
| `type`           | 展示形态                                                             | `'line' \| 'circle' \| 'dashboard'`                                                          | `'line'`    |
| `variant`        | 语义状态变体                                                         | `'default' \| 'primary' \| 'secondary' \| 'success' \| 'warning' \| 'destructive' \| 'info'` | `'default'` |
| `size`           | 尺寸预设                                                             | `'xs' \| 'small' \| 'default' \| 'large'`                                                    | `'default'` |
| `indeterminate`  | 是否处于不确定进度态（省略原生 `value` 属性并展示循环动画）          | `boolean`                                                                                    | `false`     |
| `showText`       | 是否显示进度文案或环形中心内容                                       | `boolean`                                                                                    | `true`      |
| `textInside`     | 线形模式下是否将进度文案置于进度条内部                               | `boolean`                                                                                    | `false`     |
| `showStatusIcon` | 在 `success` / `warning` / `destructive` 下以状态图标替代文字        | `boolean`                                                                                    | `false`     |
| `format`         | 自定义进度文案格式化函数（同步至 `aria-valuetext`）                  | `(percentage: number) => string`                                                             | `undefined` |
| `striped`        | 线形模式是否显示斜纹样式                                             | `boolean`                                                                                    | `false`     |
| `stripedFlow`    | 斜纹是否启用流动动画（需配合 `striped` 使用）                        | `boolean`                                                                                    | `false`     |
| `steps`          | 线形模式分段刻度数量（大于 1 生效）                                  | `number`                                                                                     | `undefined` |
| `strokeWidth`    | 自定义进度条粗细（单位 `px`；线形为高度，环形/仪表盘为环宽）         | `number`                                                                                     | `undefined` |
| `width`          | 自定义环形/仪表盘外径尺寸（单位 `px`）                               | `number`                                                                                     | `undefined` |
| `color`          | 自定义填充色（CSS 颜色值）                                           | `string`                                                                                     | `undefined` |
| `trackColor`     | 自定义轨道底色（CSS 颜色值）                                         | `string`                                                                                     | `undefined` |
| `block`          | 是否占满容器宽度（未指定时线形默认 `true`，环形/仪表盘默认 `false`） | `boolean`                                                                                    | `undefined` |
| `label`          | 原生 `<progress>` 的无障碍名称（`aria-label`）                       | `string`                                                                                     | `''`        |
| `ariaLabelledby` | 关联外部标题元素的 ID（`aria-labelledby`）                           | `string`                                                                                     | `undefined` |
| `ariaValuetext`  | 显式覆盖 `<progress>` 的 `aria-valuetext`                            | `string`                                                                                     | `undefined` |
| `as`             | 自定义根节点元素标签或组件                                           | `string \| Component`                                                                        | `'div'`     |

### Slots

| 插槽名    | 说明                                                                        |
| --------- | --------------------------------------------------------------------------- |
| `default` | 自定义进度文案或环形中心内容，接收 `{ percentage, variant, indeterminate }` |
| `label`   | 可见标题标签，自动通过 `aria-labelledby` 关联至原生 `<progress>`            |
| `prefix`  | 进度指示器前置内容                                                          |
| `suffix`  | 进度指示器后置内容                                                          |

### Expose

| 方法名       | 说明                           | 类型                                     |
| ------------ | ------------------------------ | ---------------------------------------- |
| `el`         | 获取根节点 DOM 元素            | `() => HTMLElement \| undefined`         |
| `progressEl` | 获取内部原生 `<progress>` 元素 | `() => HTMLProgressElement \| undefined` |

### 完整类型定义

- [ProgressProps](../api/Progress/interfaces/ProgressProps.md)
- [ProgressSlotScope](../api/Progress/interfaces/ProgressSlotScope.md)
- [ProgressSlots](../api/Progress/interfaces/ProgressSlots.md)
- [ProgressExpose](../api/Progress/interfaces/ProgressExpose.md)
