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

## 链接与多态渲染

提供三种多态渲染方式：

- **自动链接**：传入 `href` 时自动渲染为原生 `<a>` 元素（不输出仅适用于 `<button>` 的 `type` 与 `disabled` 属性）；设置 `target="_blank"` 且未提供 `rel` 时自动补充 `rel="noopener noreferrer"`。
- **指定标签 / 组件（`as`）**：通过 `as` 指定目标元素或路由组件（如 `:as="RouterLink" to="/guide"`）。
- **子元素透传（`asChild`）**：将按钮样式、事件与无障碍属性直接合并到默认插槽的单个子元素上，不再额外包裹 `<button>`，适合保留子元素自身完整属性与类型的场景（如 `<PlButton as-child><RouterLink to="/guide">指南</RouterLink></PlButton>`）。

:::demo

../demo/button/demo-as-link.vue

:::

### `asChild` 配合加载态

将 `asChild` 与 `loading` 组合使用时，加载指示器会自动注入到子元素内，并在加载期间同步设置 `aria-busy="true"`、`aria-disabled="true"` 且拦截按钮与子元素自身的点击（同时保留键盘焦点）。配合 `icon` 使用时会自动隐藏原图标，仅居中展示加载指示器。

:::demo

../demo/button/demo-as-child-loading.vue

:::

## 按钮组

使用 `PlButtonGroup` 将多个关联按钮组合在一起，自动合并相邻圆角与边框，支持 `orientation` 切换水平/垂直方向，并可通过组级 `variant` / `size` / `disabled` 统一配置（子按钮显式传值时优先生效）。建议通过 `aria-label` 为按钮组提供无障碍名称。

:::demo

../demo/button/demo-group.vue

:::

## 组合示意

在 Dialog 页脚中通过 `default` 与 `secondary` 区分主次操作。

:::demo

../demo/button/demo-composition.vue

:::

## API

### Props

| 属性       | 说明                                                                       | 类型                                                                          | 默认值      |
| ---------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------- |
| `variant`  | 按钮外观变体                                                               | `'default' \| 'secondary' \| 'destructive' \| 'outline' \| 'ghost' \| 'link'` | `'default'` |
| `size`     | 按钮尺寸                                                                   | `'xs' \| 'small' \| 'default' \| 'large'`                                     | `'default'` |
| `type`     | 原生 button 的 `type` 属性（渲染为 `<button>` 时生效）                     | `'button' \| 'submit' \| 'reset'`                                             | `'button'`  |
| `as`       | 渲染的标签名或组件（如 `'a'`、`RouterLink`）；传入 `href` 时自动切为 `'a'` | `string \| Component`                                                         | `'button'`  |
| `asChild`  | 将按钮样式与交互直接合并到默认插槽的单个子元素上，不额外包裹 `<button>`    | `boolean`                                                                     | `false`     |
| `href`     | 链接地址，传入后未指定 `as` 时自动渲染为 `<a>`                             | `string`                                                                      | —           |
| `target`   | 链接打开方式（非 `<button>` 渲染时生效）                                   | `string`                                                                      | —           |
| `rel`      | 链接关系（`target="_blank"` 且未指定时自动补充 `'noopener noreferrer'`）   | `string`                                                                      | —           |
| `disabled` | 是否禁用                                                                   | `boolean`                                                                     | `false`     |
| `loading`  | 是否处于加载中状态                                                         | `boolean`                                                                     | `false`     |
| `block`    | 是否为块级按钮（宽度 100%）                                                | `boolean`                                                                     | `false`     |
| `icon`     | 是否为仅图标的正方形按钮                                                   | `boolean`                                                                     | `false`     |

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

### ButtonGroup Props

| 属性          | 说明                                                     | 类型                                                                          | 默认值         |
| ------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------- | -------------- |
| `orientation` | 排列方向                                                 | `'horizontal' \| 'vertical'`                                                  | `'horizontal'` |
| `variant`     | 统一设置组内按钮外观变体（子按钮显式设置时以子按钮为准） | `'default' \| 'secondary' \| 'destructive' \| 'outline' \| 'ghost' \| 'link'` | —              |
| `size`        | 统一设置组内按钮尺寸（子按钮显式设置时以子按钮为准）     | `'xs' \| 'small' \| 'default' \| 'large'`                                     | —              |
| `disabled`    | 统一禁用组内按钮（子按钮显式设置时以子按钮为准）         | `boolean`                                                                     | —              |
| `block`       | 是否占满父容器宽度                                       | `boolean`                                                                     | `false`        |

### ButtonGroup Slots

| 插槽名    | 说明           |
| --------- | -------------- |
| `default` | 组内的按钮列表 |

### 完整类型定义

- [ButtonProps](../api/Button/interfaces/ButtonProps.md)
- [ButtonEmits](../api/Button/interfaces/ButtonEmits.md)
- [ButtonSlots](../api/Button/interfaces/ButtonSlots.md)
- [ButtonExpose](../api/Button/interfaces/ButtonExpose.md)
- [ButtonGroupProps](../api/Button/interfaces/ButtonGroupProps.md)
- [ButtonGroupSlots](../api/Button/interfaces/ButtonGroupSlots.md)
