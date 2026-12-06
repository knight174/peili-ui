# Badge 徽标

用于在按钮、图标或头像角落展示未读计数与小红点提示，也支持独立行内徽章与状态圆点标识；若需要可关闭或可筛选的分类标签，请使用 [Tag 标签](./tag.md)。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

包裹目标元素后即可在右上角展示计数或短文本；通过 `max` 设置封顶值（默认 `99`），通过 `show-zero` 控制数值为 `0` 时是否保留显示。

:::demo

../demo/badge/demo-basic.vue

:::

## 小红点、停靠位置与脉动动画

设置 `dot` 显示圆点提示，搭配 `processing` 展示脉动光晕（自动尊重 `prefers-reduced-motion`）；通过 `placement` 与 `offset` 调整逻辑停靠角落与像素偏移。纯圆点提示若承载状态含义，建议补充 `aria-label`。

:::demo

../demo/badge/demo-dot-placement.vue

:::

## 独立徽章与语义变体

不传入默认插槽时，组件以独立行内徽章渲染；支持 8 种语义变体与 `solid`、`soft`、`outline` 三种视觉风格。

:::demo

../demo/badge/demo-variants.vue

:::

## 状态圆点与尺寸

设置 `status` 与 `text` 可快速渲染状态圆点说明；支持 `xs`、`small`、`default`、`large` 四档尺寸，通过 `--pl-badge-*` 组件 token 控制高度、字号与圆点大小。

:::demo

../demo/badge/demo-status-sizes.vue

:::

## API

### Props

| 属性         | 说明                                                          | 类型                                                                                                       | 默认值      |
| ------------ | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ----------- |
| `value`      | 展示的数字或文本内容                                          | `string \| number`                                                                                         | `undefined` |
| `max`        | 数值最大值；超出时显示 `${max}+`                              | `number`                                                                                                   | `99`        |
| `showZero`   | 数值为 `0` 时是否显示                                         | `boolean`                                                                                                  | `false`     |
| `dot`        | 是否以圆点形式展示                                            | `boolean`                                                                                                  | `false`     |
| `hidden`     | 是否隐藏徽标                                                  | `boolean`                                                                                                  | `false`     |
| `processing` | 是否启用进行中脉动动画                                        | `boolean`                                                                                                  | `false`     |
| `variant`    | 语义外观变体                                                  | `'default' \| 'secondary' \| 'inverted' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | `'default'` |
| `appearance` | 视觉风格                                                      | `'solid' \| 'soft' \| 'outline'`                                                                           | `'solid'`   |
| `size`       | 尺寸                                                          | `'xs' \| 'small' \| 'default' \| 'large'`                                                                  | `'default'` |
| `placement`  | 附着角标时的逻辑停靠位置                                      | `'top-end' \| 'top-start' \| 'bottom-end' \| 'bottom-start'`                                               | `'top-end'` |
| `offset`     | 附着角标时的偏移量 `[inlineOffset, blockOffset]`（单位 `px`） | `[number, number]`                                                                                         | `undefined` |
| `status`     | 状态圆点语义（无默认插槽时启用状态点模式）                    | `'default' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'`                              | `undefined` |
| `text`       | 状态圆点旁的说明文案                                          | `string`                                                                                                   | `''`        |
| `as`         | 自定义根节点标签或组件                                        | `string \| Component`                                                                                      | `'span'`    |
| `ariaLabel`  | 徽标的无障碍标签                                              | `string`                                                                                                   | `undefined` |
| `live`       | 动态更新时的 `aria-live` 播报策略                             | `'off' \| 'polite' \| 'assertive'`                                                                         | `'off'`     |

### Slots

| 插槽名    | 说明                                     |
| --------- | ---------------------------------------- |
| `default` | 被附着的目标元素；未提供时为独立行内模式 |
| `content` | 自定义角标或徽章内容（高于 `value`）     |
| `text`    | 状态模式下的自定义说明文案               |

### Expose

| 方法名         | 说明                 | 类型                             |
| -------------- | -------------------- | -------------------------------- |
| `el`           | 获取根节点 DOM 元素  | `() => HTMLElement \| undefined` |
| `displayValue` | 获取格式化后展示文案 | `() => string`                   |
| `isVisible`    | 当前指示器是否可见   | `() => boolean`                  |

### 完整类型定义

- [BadgeProps](../api/Badge/interfaces/BadgeProps.md)
- [BadgeSlots](../api/Badge/interfaces/BadgeSlots.md)
- [BadgeExpose](../api/Badge/interfaces/BadgeExpose.md)
