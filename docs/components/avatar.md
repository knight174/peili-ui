# Avatar 头像

用于展示用户、团队或实体的图片、首字母缩写或图标，支持加载失败自动降级链、状态指示点、链接多态以及堆叠头像组折叠。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法与自动降级

传入 `src` 加载图片；若未提供图片或加载失败，组件自动按 `#fallback` → 默认插槽 → `name` 首字母（中文取后两字，英文取首尾词首字母）→ `icon` → 默认用户图标的顺序平滑降级。

:::demo

../demo/avatar/demo-basic.vue

:::

## 尺寸、形状与语义变体

支持 `xs`、`small`、`default`、`large` 四档预设尺寸或自定义像素数字，提供 `circle`、`rounded`、`square` 三种形状与 8 种语义变体。

:::demo

../demo/avatar/demo-sizes-shapes.vue

:::

## 在线状态点与角标组合

通过 `status`（`online`、`busy`、`away`、`offline`）直接展示状态圆点，并通过 `status-label` 补充无障碍描述；也可直接嵌套在 [Badge 徽标](./badge.md) 内附着计数角标。

:::demo

../demo/avatar/demo-status.vue

:::

## 堆叠头像组与溢出折叠

使用 `PlAvatarGroup` 将多个头像以带背景切边环的堆叠方式展示；设置 `max` 后超出部分自动折叠为 `+N` 溢出头像，并支持向子头像统一透传 `size`、`shape`、`variant`、`bordered` 与 `disabled`。

:::demo

../demo/avatar/demo-group.vue

:::

## API

### PlAvatar Props

| 属性              | 说明                                                          | 类型                                                                                                       | 默认值         |
| ----------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | -------------- |
| `src`             | 图片地址                                                      | `string`                                                                                                   | `undefined`    |
| `srcset`          | 响应式图片 `srcset`                                           | `string`                                                                                                   | `undefined`    |
| `sizes`           | 响应式图片 `sizes`                                            | `string`                                                                                                   | `undefined`    |
| `alt`             | 图片替代文本与无障碍名称                                      | `string`                                                                                                   | `undefined`    |
| `name`            | 用户名或实体名，用于自动生成缩写首字母                        | `string`                                                                                                   | `''`           |
| `icon`            | 降级展示的 `PlIcon` 图标名称                                  | `string`                                                                                                   | `undefined`    |
| `fit`             | 图片填充模式                                                  | `'cover' \| 'contain' \| 'fill' \| 'none' \| 'scale-down'`                                                 | `'cover'`      |
| `loading`         | 原生图片加载策略                                              | `'eager' \| 'lazy'`                                                                                        | `'eager'`      |
| `crossorigin`     | 图片跨域属性                                                  | `ImgHTMLAttributes['crossorigin']`                                                                         | `undefined`    |
| `referrerpolicy`  | 图片 Referrer 策略                                            | `ImgHTMLAttributes['referrerpolicy']`                                                                      | `undefined`    |
| `variant`         | 语义背景变体（在 `PlAvatarGroup` 内可继承）                   | `'default' \| 'secondary' \| 'inverted' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | `'default'`    |
| `size`            | 预设尺寸或自定义像素数字（在 `PlAvatarGroup` 内可继承）       | `'xs' \| 'small' \| 'default' \| 'large' \| number`                                                        | `'default'`    |
| `shape`           | 形状（在 `PlAvatarGroup` 内可继承）                           | `'circle' \| 'rounded' \| 'square'`                                                                        | `'circle'`     |
| `bordered`        | 是否显示边框（在 `PlAvatarGroup` 内可继承）                   | `boolean`                                                                                                  | `false`        |
| `status`          | 在线状态指示点                                                | `'online' \| 'offline' \| 'busy' \| 'away'`                                                                | `undefined`    |
| `statusPlacement` | 状态圆点停靠角落                                              | `'top-end' \| 'bottom-end' \| 'top-start' \| 'bottom-start'`                                               | `'bottom-end'` |
| `statusLabel`     | 状态指示点的无障碍描述                                        | `string`                                                                                                   | `undefined`    |
| `disabled`        | 是否禁用（在 `PlAvatarGroup` 内可继承）                       | `boolean`                                                                                                  | `false`        |
| `as`              | 自定义根节点元素标签或组件                                    | `string \| Component`                                                                                      | `undefined`    |
| `asChild`         | 透传属性与事件到默认插槽唯一子元素                            | `boolean`                                                                                                  | `false`        |
| `href`            | 跳转地址；传入时渲染为 `<a>`                                  | `string`                                                                                                   | `undefined`    |
| `target`          | 链接打开方式；`_blank` 时自动补充 `rel="noopener noreferrer"` | `string`                                                                                                   | `undefined`    |
| `rel`             | 链接关系属性                                                  | `string`                                                                                                   | `undefined`    |

### PlAvatar Events

| 事件名  | 说明         | 参数                  |
| ------- | ------------ | --------------------- |
| `load`  | 图片加载完成 | `(event: Event)`      |
| `error` | 图片加载失败 | `(event: Event)`      |
| `click` | 点击头像     | `(event: MouseEvent)` |

### PlAvatar Slots

| 插槽名     | 说明                              |
| ---------- | --------------------------------- |
| `default`  | 自定义内容（或 `asChild` 子元素） |
| `fallback` | 图片加载失败时的自定义降级内容    |
| `status`   | 自定义状态角标内容                |

### PlAvatar Expose

| 方法名        | 说明                         | 类型                                               |
| ------------- | ---------------------------- | -------------------------------------------------- |
| `el`          | 获取根节点 DOM 元素          | `() => HTMLElement \| undefined`                   |
| `imageStatus` | 获取当前图片加载状态         | `() => 'idle' \| 'loading' \| 'loaded' \| 'error'` |
| `reload`      | 重置错误态并重新加载当前图片 | `() => void`                                       |

### PlAvatarGroup Props

| 属性        | 说明                             | 类型                                                                                                       | 默认值      |
| ----------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------- | ----------- |
| `max`       | 最多展示的头像数量，超出自动折叠 | `number`                                                                                                   | `undefined` |
| `overlap`   | 是否以堆叠重叠方式排列           | `boolean`                                                                                                  | `true`      |
| `size`      | 统一设置子头像尺寸               | `'xs' \| 'small' \| 'default' \| 'large' \| number`                                                        | `undefined` |
| `shape`     | 统一设置子头像形状               | `'circle' \| 'rounded' \| 'square'`                                                                        | `undefined` |
| `variant`   | 统一设置子头像语义变体           | `'default' \| 'secondary' \| 'inverted' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | `undefined` |
| `bordered`  | 统一设置子头像边框               | `boolean`                                                                                                  | `undefined` |
| `disabled`  | 统一禁用子头像                   | `boolean`                                                                                                  | `false`     |
| `ariaLabel` | 头像组容器的 `aria-label`        | `string`                                                                                                   | `undefined` |

### PlAvatarGroup Slots

| 插槽名     | 说明                   | 参数                |
| ---------- | ---------------------- | ------------------- |
| `default`  | 头像列表               | —                   |
| `overflow` | 自定义 `+N` 溢出指示器 | `{ count: number }` |

### 完整类型定义

- [AvatarProps](../api/Avatar/interfaces/AvatarProps.md)
- [AvatarEmits](../api/Avatar/interfaces/AvatarEmits.md)
- [AvatarSlots](../api/Avatar/interfaces/AvatarSlots.md)
- [AvatarExpose](../api/Avatar/interfaces/AvatarExpose.md)
- [AvatarGroupProps](../api/Avatar/interfaces/AvatarGroupProps.md)
- [AvatarGroupSlots](../api/Avatar/interfaces/AvatarGroupSlots.md)
