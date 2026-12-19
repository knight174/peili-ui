# Slider 滑块

基于原生 `<input type="range">` 构建的数值滑块，保留键盘方向键、触控拖动与读屏无障碍语义，适用于音量、亮度、进度阈值等连续或步进调节场景。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

通过 `v-model` 绑定当前值；可用默认插槽或 `#label` 提供可见标签并自动关联 `aria-labelledby`。拖动过程触发 `input`，松开后触发 `change`。

:::demo

../demo/slider/demo-basic.vue

:::

## 语义变体与尺寸

通过 `variant` 区分主要、成功、警告、危险、信息与次要状态；`size` 提供 `xs`、`small`、`default`、`large` 四档尺寸，命中区域节奏对齐按钮与输入框。

:::demo

../demo/slider/demo-variants-sizes.vue

:::

## 步长、范围与格式化

使用 `min` / `max` / `step` 约束取值范围与步进；开启 `show-value` 可展示当前值，或通过 `format` 自定义文案（同步至 `aria-valuetext`）。

:::demo

../demo/slider/demo-step-format.vue

:::

## 刻度标记

传入 `marks` 可在轨道上展示刻度点与文案；也可通过 `#mark` 插槽自定义刻度内容。

:::demo

../demo/slider/demo-marks.vue

:::

## 竖直方向与反转

设置 `vertical` 切换为竖直滑块，可用 `height` 指定轨道长度；`reverse` 可反转轨道方向。

:::demo

../demo/slider/demo-vertical.vue

:::

## 禁用、只读、加载与校验状态

通过 `disabled` 禁用交互，`readonly` 阻止改值但保留焦点，`loading` 展示加载指示器并设置 `aria-busy`；`status` 可标记校验状态（`error` 同步 `aria-invalid`）。

:::demo

../demo/slider/demo-states.vue

:::

## 前后缀与插槽

通过 `#prefix` / `#suffix` 在轨道两侧放置辅助说明，或通过 `#value` 自定义当前值展示。不含可见标签时，请提供 `aria-label` 或外部 `<label for="...">`。

:::demo

../demo/slider/demo-slots.vue

:::

## API

### Props

| 属性                     | 说明                                                              | 类型                                                                                         | 默认值      |
| ------------------------ | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------- |
| `modelValue` / `v-model` | 绑定值（未传入时可作为非受控滑块使用）                            | `number`                                                                                     | —           |
| `defaultValue`           | 非受控模式下的初始值；未设置时回落到 `min`                        | `number`                                                                                     | —           |
| `min`                    | 允许的最小值                                                      | `number`                                                                                     | `0`         |
| `max`                    | 允许的最大值                                                      | `number`                                                                                     | `100`       |
| `step`                   | 每次增减的步长                                                    | `number`                                                                                     | `1`         |
| `variant`                | 语义状态变体                                                      | `'default' \| 'primary' \| 'secondary' \| 'success' \| 'warning' \| 'destructive' \| 'info'` | `'default'` |
| `size`                   | 尺寸预设                                                          | `'xs' \| 'small' \| 'default' \| 'large'`                                                    | `'default'` |
| `status`                 | 校验状态；`'error'` 时自动同步 `aria-invalid`                     | `'default' \| 'error' \| 'warning' \| 'success'`                                             | `'default'` |
| `disabled`               | 是否禁用                                                          | `boolean`                                                                                    | `false`     |
| `readonly`               | 是否只读；保持焦点但阻止改值                                      | `boolean`                                                                                    | `false`     |
| `loading`                | 是否处于加载中状态（展示加载指示器、设置 `aria-busy` 并阻止改值） | `boolean`                                                                                    | `false`     |
| `vertical`               | 是否竖直方向展示                                                  | `boolean`                                                                                    | `false`     |
| `reverse`                | 是否反转轨道方向                                                  | `boolean`                                                                                    | `false`     |
| `showValue`              | 是否显示当前值文案                                                | `boolean`                                                                                    | `false`     |
| `format`                 | 自定义值文案格式化函数（同步至 `aria-valuetext`）                 | `(value: number) => string`                                                                  | —           |
| `marks`                  | 刻度标记（键为数值，值为展示文案）                                | `Record<number, string>`                                                                     | —           |
| `color`                  | 自定义填充色（CSS 颜色值）                                        | `string`                                                                                     | —           |
| `trackColor`             | 自定义轨道底色（CSS 颜色值）                                      | `string`                                                                                     | —           |
| `height`                 | 竖直模式下轨道长度（单位 `px`）                                   | `number`                                                                                     | `200`       |
| `block`                  | 是否占满父容器宽度（竖直模式下占满可用高度）                      | `boolean`                                                                                    | `true`      |

> 除 `class` 与 `style` 作用在根容器外，其余原生属性（`id`、`name`、`aria-label`、`aria-describedby` 等）均透传至内部 `<input type="range">`。

### Events

| 事件名              | 说明                                       | 参数                                |
| ------------------- | ------------------------------------------ | ----------------------------------- |
| `update:modelValue` | 绑定值变化（`v-model`）                    | `(value: number)`                   |
| `input`             | 拖动或键盘调整过程中触发                   | `(value: number)`                   |
| `change`            | 值确认变化时触发（松开指针或键盘调整完成） | `(value: number, oldValue: number)` |
| `focus`             | 获得焦点时触发                             | `(e: FocusEvent)`                   |
| `blur`              | 失去焦点时触发                             | `(e: FocusEvent)`                   |

### Slots

| 插槽名    | 说明                                                       |
| --------- | ---------------------------------------------------------- |
| `default` | 可见标签内容（自动关联 `aria-labelledby`）                 |
| `label`   | 可见标签内容（优先于默认插槽）                             |
| `prefix`  | 轨道前置内容                                               |
| `suffix`  | 轨道后置内容                                               |
| `value`   | 自定义当前值文案，作用域含 `value` / `percent` 等          |
| `mark`    | 自定义刻度标记内容，作用域含 `value` / `label` / `percent` |
| `loading` | 自定义加载中指示器                                         |

### Expose

| 方法名    | 说明                            | 类型                                  |
| --------- | ------------------------------- | ------------------------------------- |
| `focus`   | 聚焦滑块                        | `() => void`                          |
| `blur`    | 使滑块失焦                      | `() => void`                          |
| `el`      | 根节点 DOM 元素                 | `() => HTMLElement \| undefined`      |
| `inputEl` | 内部原生 `<input type="range">` | `() => HTMLInputElement \| undefined` |

### 完整类型定义

- [SliderProps](../api/Slider/interfaces/SliderProps.md)
- [SliderEmits](../api/Slider/interfaces/SliderEmits.md)
- [SliderSlots](../api/Slider/interfaces/SliderSlots.md)
- [SliderExpose](../api/Slider/interfaces/SliderExpose.md)
- [SliderSlotScope](../api/Slider/interfaces/SliderSlotScope.md)
