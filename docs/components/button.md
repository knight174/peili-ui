# Button 按钮

常用的操作按钮，通过 `variant` 区分视觉层级（`default` / `secondary` / `destructive` / `outline` / `ghost` / `link`），支持多档尺寸、加载态、图标组合与块级排布。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## Variants

| variant             | 用途       |
| ------------------- | ---------- |
| `default`           | 主操作     |
| `secondary`         | 次要       |
| `destructive`       | 危险       |
| `outline` / `ghost` | 低强调     |
| `link`              | 行内链接态 |

:::demo

../demo/button/demo-variants.vue

:::

## 尺寸

支持 `xs`（24px）、`small`（28px）、`default`（32px）、`large`（40px）四档尺寸。

:::demo

../demo/button/demo-sizes.vue

:::

## 图标与纯图标按钮

可通过 `#prefix` / `#suffix` 插槽在文字两侧放置图标；设置 `icon` 属性可渲染 1:1 方形图标按钮，可与任意 `size` 组合使用。仅图标按钮请务必提供 `aria-label` 以保证无障碍可用性。

:::demo

../demo/button/demo-icons.vue

:::

## 加载中

设置 `loading` 显示加载指示器并阻止重复触发点击或表单提交；按钮会保留键盘焦点，并通过 `aria-busy="true"` 与 `aria-disabled="true"` 向辅助技术同步状态。

:::demo

../demo/button/demo-loading.vue

:::

## 禁用状态

:::demo

../demo/button/demo-disabled.vue

:::

## 块级按钮

设置 `block` 使按钮宽度占满父容器。

:::demo

../demo/button/demo-block.vue

:::

## 组合示意

在 Dialog 页脚中通过 `default` 与 `secondary` 区分主次操作。

:::demo

../demo/button/demo-composition.vue

:::

## API

### Props

| 属性       | 说明                        | 类型                                                                          | 默认值      |
| ---------- | --------------------------- | ----------------------------------------------------------------------------- | ----------- |
| `variant`  | 按钮外观变体                | `'default' \| 'secondary' \| 'destructive' \| 'outline' \| 'ghost' \| 'link'` | `'default'` |
| `size`     | 按钮尺寸                    | `'xs' \| 'small' \| 'default' \| 'large'`                                     | `'default'` |
| `type`     | 原生 button 的 `type` 属性  | `'button' \| 'submit' \| 'reset'`                                             | `'button'`  |
| `disabled` | 是否禁用                    | `boolean`                                                                     | `false`     |
| `loading`  | 是否处于加载中状态          | `boolean`                                                                     | `false`     |
| `block`    | 是否为块级按钮（宽度 100%） | `boolean`                                                                     | `false`     |
| `icon`     | 是否为仅图标的正方形按钮    | `boolean`                                                                     | `false`     |

### Events

| 事件名  | 说明                                 | 参数              |
| ------- | ------------------------------------ | ----------------- |
| `click` | 点击按钮时触发（禁用或加载中不触发） | `(e: MouseEvent)` |

### Slots

| 插槽名    | 说明                                   |
| --------- | -------------------------------------- |
| `default` | 按钮内容                               |
| `prefix`  | 前置内容（加载中时会被加载指示器替换） |
| `suffix`  | 后置内容                               |
| `loading` | 自定义加载中指示器                     |

### Expose

| 方法名  | 说明       | 类型         |
| ------- | ---------- | ------------ |
| `focus` | 聚焦按钮   | `() => void` |
| `blur`  | 使按钮失焦 | `() => void` |

### 完整类型定义

- [ButtonProps](../api/Button/interfaces/ButtonProps.md)
- [ButtonEmits](../api/Button/interfaces/ButtonEmits.md)
- [ButtonSlots](../api/Button/interfaces/ButtonSlots.md)
- [ButtonExpose](../api/Button/interfaces/ButtonExpose.md)
