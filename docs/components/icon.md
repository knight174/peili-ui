# Icon 图标

语义化矢量图标组件，内置常用 UI 图标并支持内联 SVG 插槽、自定义注册表、SVG `<use>` Symbol、CSS Mask 外部地址以及多态渲染与 `PlIconGroup` 图标组。

外观与尺寸由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 内置图标与基础用法

通过 `name` 直接使用内置图标。图标默认继承父级字号与文字颜色，并基于光学基线与相邻文本自然对齐。

:::demo

../demo/icon/demo-basic.vue

:::

## 语义颜色变体

通过 `variant` 应用语义颜色（`inherit` / `default` / `primary` / `secondary` / `muted` / `destructive` / `success` / `warning` / `info`），也可用 `color` 属性覆盖任意自定义颜色。

:::demo

../demo/icon/demo-variants.vue

:::

## 尺寸与描边宽度

支持 `xs`、`small`、`default`、`large`、`xl` 五档预设尺寸，也支持传入数字（px）或 CSS 长度字符串；描边图标可通过 `strokeWidth` 统一微调线条粗细。

:::demo

../demo/icon/demo-sizes.vue

:::

## 旋转与翻转

支持 `spin` 持续旋转（在系统开启 `prefers-reduced-motion` 时自动切换为柔和脉冲）、`rotate` 固定角度旋转与 `flip` 镜像翻转。

:::demo

../demo/icon/demo-transforms.vue

:::

## 加载态与禁用态

设置 `loading` 显示内置加载指示器（可通过 `#loading` 自定义）并自动补充 `aria-busy="true"` 与点击拦截；设置 `disabled` 进入禁用态并阻止交互事件。

:::demo

../demo/icon/demo-states.vue

:::

## 多种图标来源

`PlIcon` 支持多种图标来源（按优先级依次匹配：`loading` > 默认插槽 > `icon` 组件 > `symbol` / `#id` > `i-*` CSS 图标类 > `src` > 注册表 `name` > `#fallback`）：

- **默认插槽**：直接内联 `<svg>` 或第三方 Vue 图标组件。
- **自定义注册**：通过 `registerIcon` / `registerIcons` 注册结构化 SVG 定义或 Vue 组件。
- **SVG Symbol**：通过 `symbol`（或 `#` 开头的 `name`）引用页面或同源 sprite 中的 `<symbol>`。
- **外部 SVG 地址**：通过 `src` 传入 SVG URL 或 data URI；默认 `colorMode="mask"` 借助 CSS Mask 跟随 `currentColor`，多色图标可设为 `colorMode="original"`。

:::demo

../demo/icon/demo-sources.vue

:::

## 多态渲染与无障碍

- **装饰性 vs 信息性图标**：未传 `label`（且未透传 `aria-label` / `aria-labelledby`）的非交互图标默认设置 `aria-hidden="true"` 避免干扰读屏器；独立表达信息的图标请提供 `label`，组件会自动设置 `role="img"` 与 `aria-label`。
- **交互多态**：通过 `as="button"` 渲染原生图标按钮、传入 `href` 自动渲染 `<a>`（`target="_blank"` 自动补全 `rel="noopener noreferrer"`），或通过 `asChild` 将样式与无障碍属性直接合并到唯一子元素上。

:::demo

../demo/icon/demo-polymorphic.vue

:::

## 图标组

使用 `PlIconGroup` 将一组关联图标按水平或垂直方向排布，支持通过组级 `variant` / `size` / `color` / `strokeWidth` / `disabled` 统一配置（子图标显式传值时优先生效）。

:::demo

../demo/icon/demo-group.vue

:::

## API

### Props

| 属性          | 说明                                                                                        | 类型                                                                                                                 | 默认值      |
| ------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ----------- |
| `name`        | 内置或已注册图标名、以 `i-` 开头的 CSS 图标类（如 `i-pl-alert`），或以 `#` 开头的 symbol ID | `string`                                                                                                             | —           |
| `icon`        | 直接传入的 Vue 图标组件                                                                     | `Component`                                                                                                          | —           |
| `src`         | 外部 SVG URL 或 data URI                                                                    | `string`                                                                                                             | —           |
| `symbol`      | SVG `<use>` symbol 标识（如 `'#icon-home'` 或 `'/sprite.svg#icon-home'`）                   | `string`                                                                                                             | —           |
| `colorMode`   | `src` 图标的着色模式（单色蒙版或保留原始多色）                                              | `'mask' \| 'original'`                                                                                               | `'mask'`    |
| `variant`     | 语义颜色变体（在 `PlIconGroup` 内时可继承）                                                 | `'inherit' \| 'default' \| 'primary' \| 'secondary' \| 'muted' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | `'inherit'` |
| `size`        | 图标尺寸，支持预设档位、数字（px）或 CSS 长度（在 `PlIconGroup` 内时可继承）                | `'xs' \| 'small' \| 'default' \| 'large' \| 'xl' \| number \| string`                                                | `'default'` |
| `color`       | 自定义颜色覆盖（映射到 `--pl-icon-color`，在 `PlIconGroup` 内时可继承）                     | `string`                                                                                                             | —           |
| `strokeWidth` | SVG 描边宽度（映射到 `--pl-icon-stroke-width`，在 `PlIconGroup` 内时可继承）                | `number \| string`                                                                                                   | —           |
| `spin`        | 是否开启持续旋转动画                                                                        | `boolean`                                                                                                            | `false`     |
| `rotate`      | 固定旋转角度（单位 deg）                                                                    | `number`                                                                                                             | —           |
| `flip`        | 镜像翻转方向                                                                                | `'horizontal' \| 'vertical' \| 'both'`                                                                               | —           |
| `loading`     | 是否处于加载中状态（显示加载指示器、`aria-busy="true"` 并阻止点击）                         | `boolean`                                                                                                            | `false`     |
| `disabled`    | 是否禁用（在 `PlIconGroup` 内时可继承）                                                     | `boolean`                                                                                                            | `false`     |
| `label`       | 无障碍名称；独立信息图标自动补 `role="img"` 与 `aria-label`                                 | `string`                                                                                                             | —           |
| `as`          | 渲染的标签名或组件；传入 `href` 时自动切为 `'a'`                                            | `string \| Component`                                                                                                | `'span'`    |
| `asChild`     | 将图标样式、状态与无障碍属性直接合并到默认插槽的单个子元素上                                | `boolean`                                                                                                            | `false`     |
| `href`        | 链接地址，传入后未指定 `as` 时自动渲染为 `<a>`                                              | `string`                                                                                                             | —           |
| `target`      | 链接打开方式（非 `<button>` 渲染时透传）                                                    | `string`                                                                                                             | —           |
| `rel`         | 链接关系（`target="_blank"` 且未指定时自动补充 `'noopener noreferrer'`）                    | `string`                                                                                                             | —           |
| `type`        | 原生 button 的 `type` 属性（当 `as="button"` 时生效）                                       | `'button' \| 'submit' \| 'reset'`                                                                                    | `'button'`  |

### Events

| 事件名  | 说明                                 | 参数              |
| ------- | ------------------------------------ | ----------------- |
| `click` | 点击图标时触发（禁用或加载中不触发） | `(e: MouseEvent)` |

### Slots

| 插槽名     | 说明                                     |
| ---------- | ---------------------------------------- |
| `default`  | 自定义内联 SVG 或图标组件                |
| `loading`  | 自定义加载中指示器                       |
| `fallback` | 当 `name` 未匹配到已注册图标时的兜底内容 |

### Expose

| 方法名  | 说明           | 类型         |
| ------- | -------------- | ------------ |
| `focus` | 聚焦图标元素   | `() => void` |
| `blur`  | 使图标元素失焦 | `() => void` |

### IconGroup Props

| 属性          | 说明                                                     | 类型                                                          | 默认值         |
| ------------- | -------------------------------------------------------- | ------------------------------------------------------------- | -------------- |
| `orientation` | 排列方向                                                 | `'horizontal' \| 'vertical'`                                  | `'horizontal'` |
| `gap`         | 图标间距，支持预设档位、数字（px）或 CSS 长度            | `'xs' \| 'small' \| 'default' \| 'large' \| number \| string` | `'default'`    |
| `variant`     | 统一设置组内图标语义变体（子图标显式设置时以子图标为准） | `IconVariant`                                                 | —              |
| `size`        | 统一设置组内图标尺寸（子图标显式设置时以子图标为准）     | `IconSizeValue`                                               | —              |
| `color`       | 统一设置组内图标颜色（子图标显式设置时以子图标为准）     | `string`                                                      | —              |
| `strokeWidth` | 统一设置组内图标描边宽度（子图标显式设置时以子图标为准） | `number \| string`                                            | —              |
| `disabled`    | 统一禁用组内图标（子图标显式设置时以子图标为准）         | `boolean`                                                     | —              |

### IconGroup Slots

| 插槽名    | 说明           |
| --------- | -------------- |
| `default` | 组内的图标列表 |

### 图标注册函数

| 函数名                   | 说明                                        | 签名                                                 |
| ------------------------ | ------------------------------------------- | ---------------------------------------------------- |
| `registerIcon`           | 注册单个自定义图标（支持结构化 SVG 或组件） | `(name: string, definition: IconDefinition) => void` |
| `registerIcons`          | 批量注册自定义图标                          | `(icons: Record<string, IconDefinition>) => void`    |
| `unregisterIcon`         | 注销指定名称的图标                          | `(name: string) => boolean`                          |
| `getIcon`                | 获取已注册图标定义                          | `(name: string) => IconDefinition \| undefined`      |
| `hasIcon`                | 判断指定名称的图标是否已注册                | `(name: string) => boolean`                          |
| `getRegisteredIconNames` | 获取当前已注册的全部图标名称列表            | `() => string[]`                                     |

### 完整类型定义

- [IconProps](../api/Icon/interfaces/IconProps.md)
- [IconEmits](../api/Icon/interfaces/IconEmits.md)
- [IconSlots](../api/Icon/interfaces/IconSlots.md)
- [IconExpose](../api/Icon/interfaces/IconExpose.md)
- [IconGroupProps](../api/Icon/interfaces/IconGroupProps.md)
- [IconGroupSlots](../api/Icon/interfaces/IconGroupSlots.md)
- [IconSvgDefinition](../api/Icon/interfaces/IconSvgDefinition.md)
- [IconSvgElement](../api/Icon/interfaces/IconSvgElement.md)
