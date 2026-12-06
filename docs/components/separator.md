# Separator 分割线

用于在视觉与语义上区隔内容区块或行内操作项。无文案的水平分割线默认渲染原生 `<hr>` 元素，垂直分割线与带文案分割线自动补充对应的 ARIA 角色与方向属性。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

默认渲染水平分割线，设置 `orientation="vertical"` 可在行内文本或操作之间展示垂直分割线。

:::demo

../demo/separator/demo-basic.vue

:::

## 内嵌文案与对齐

通过 `label` 属性或默认插槽在水平分割线中嵌入说明文案，使用 `label-placement` 在 `start`、`center`、`end` 之间切换对齐位置。

:::demo

../demo/separator/demo-label.vue

:::

## 线型、变体、尺寸与装饰模式

支持 `solid`、`dashed`、`dotted` 三种线型、7 种语义变体与 4 档尺寸；设置 `inset` 可在两端留出内缩边距，设置 `decorative` 会对读屏隐藏纯视觉分割线。

:::demo

../demo/separator/demo-styles.vue

:::

## API

### Props

| 属性             | 说明                                                      | 类型                                                                                     | 默认值         |
| ---------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------- | -------------- |
| `orientation`    | 分割线方向                                                | `'horizontal' \| 'vertical'`                                                             | `'horizontal'` |
| `variant`        | 语义外观变体                                              | `'default' \| 'muted' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | `'default'`    |
| `lineStyle`      | 线条样式                                                  | `'solid' \| 'dashed' \| 'dotted'`                                                        | `'solid'`      |
| `size`           | 尺寸（控制外边距、粗细与文案字号）                        | `'xs' \| 'small' \| 'default' \| 'large'`                                                | `'default'`    |
| `label`          | 水平分割线内嵌文案                                        | `string`                                                                                 | `''`           |
| `labelPlacement` | 水平分割线内嵌文案的逻辑对齐位置                          | `'start' \| 'center' \| 'end'`                                                           | `'center'`     |
| `decorative`     | 是否仅作视觉装饰（设为 `true` 输出 `role="none"` 并隐藏） | `boolean`                                                                                | `false`        |
| `inset`          | 水平分割线两端是否留出内缩边距                            | `boolean`                                                                                | `false`        |
| `as`             | 自定义根节点元素标签或组件                                | `string \| Component`                                                                    | `undefined`    |

### Slots

| 插槽名    | 说明                     |
| --------- | ------------------------ |
| `default` | 水平分割线自定义内嵌内容 |

### Expose

| 方法名 | 说明                | 类型                             |
| ------ | ------------------- | -------------------------------- |
| `el`   | 获取根节点 DOM 元素 | `() => HTMLElement \| undefined` |

### 完整类型定义

- [SeparatorProps](../api/Separator/interfaces/SeparatorProps.md)
- [SeparatorSlots](../api/Separator/interfaces/SeparatorSlots.md)
- [SeparatorExpose](../api/Separator/interfaces/SeparatorExpose.md)
