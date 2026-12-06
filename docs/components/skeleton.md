# Skeleton 骨架屏

在异步数据尚未返回前展示与真实界面结构一致的占位轮廓，降低等待感知并避免页面布局抖动。支持内置快捷布局、`PlSkeletonItem` 自由编排、合成层动画与防闪烁延迟。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

将真实业务内容放入默认插槽，通过 `loading` 控制骨架屏与内容的切换；配合 `avatar`、`title` 与 `rows` 可快速生成常见的图文段落占位。

:::demo

../demo/skeleton/demo-basic.vue

:::

## 动画风格、外观与尺寸

`animation` 支持 `wave`（流光扫过）、`pulse`（柔和呼吸）与 `none`（静态），并自动遵循系统 `prefers-reduced-motion` 设置；通过 `variant`、`size` 与 `round` 可调整对比度、卡片容器、尺寸尺度与胶囊圆角。

:::demo

../demo/skeleton/demo-animations-variants.vue

:::

## 自定义模板与列表重复

通过 `#template` 插槽组合 `PlSkeletonItem` 原子占位项（`image`、`title`、`text`、`caption`、`button`、`circle`、`avatar`、`rect`），可按真实卡片结构自由编排；父级 `PlSkeleton` 的 `size`、`animation`、`animated` 与 `round` 会自动透传给子项，并支持用 `count` 重复渲染多项。

:::demo

../demo/skeleton/demo-template.vue

:::

## 防闪烁延迟

设置 `throttle`（单位毫秒）后，仅当 `loading` 持续超过指定时长才展示骨架屏，避免快速响应接口出现瞬间闪屏。

:::demo

../demo/skeleton/demo-throttle.vue

:::

> 无障碍提示：骨架屏占位块默认标记为 `aria-hidden="true"`，不会对屏幕阅读器产生噪声播报；若业务场景需要显式告知加载状态，可传入 `loadingLabel`（将在加载态下渲染 `role="status"` 的屏幕阅读器状态文本）。

## API

### Skeleton Props

| 属性           | 说明                                                   | 类型                                      | 默认值      |
| -------------- | ------------------------------------------------------ | ----------------------------------------- | ----------- |
| `loading`      | 是否处于加载态（为 `false` 时渲染默认插槽内容）        | `boolean`                                 | `true`      |
| `animated`     | 是否开启动画（为 `false` 时等价于 `animation="none"`） | `boolean`                                 | `true`      |
| `animation`    | 动画风格                                               | `'wave' \| 'pulse' \| 'none'`             | `'wave'`    |
| `variant`      | 视觉外观变体                                           | `'default' \| 'secondary' \| 'card'`      | `'default'` |
| `size`         | 尺寸预设（自动透传给子级 `PlSkeletonItem`）            | `'xs' \| 'small' \| 'default' \| 'large'` | `'default'` |
| `rows`         | 内置默认布局的段落行数（末行自动缩窄）                 | `number`                                  | `3`         |
| `title`        | 内置默认布局是否显示标题条                             | `boolean`                                 | `true`      |
| `avatar`       | 内置默认布局是否显示头像占位                           | `boolean`                                 | `false`     |
| `avatarShape`  | 内置默认布局头像形状                                   | `'circle' \| 'square'`                    | `'circle'`  |
| `round`        | 是否启用胶囊圆角（自动透传给子级 `PlSkeletonItem`）    | `boolean`                                 | `false`     |
| `count`        | 骨架块重复渲染数量                                     | `number`                                  | `1`         |
| `throttle`     | 防闪烁延迟（毫秒）                                     | `number`                                  | `0`         |
| `block`        | 是否占满容器宽度                                       | `boolean`                                 | `true`      |
| `loadingLabel` | 可选的无障碍加载状态文案（渲染为 `role="status"`）     | `string`                                  | `''`        |
| `as`           | 自定义根节点元素标签或组件                             | `string \| Component`                     | `'div'`     |

### Skeleton Slots

| 插槽名     | 说明                                                             |
| ---------- | ---------------------------------------------------------------- |
| `default`  | 加载完成后展示的真实业务内容                                     |
| `template` | 自定义骨架屏模板（配合 `PlSkeletonItem` 使用），接收 `{ index }` |

### Skeleton Expose

| 方法名      | 说明                                             | 类型                             |
| ----------- | ------------------------------------------------ | -------------------------------- |
| `el`        | 获取根节点 DOM 元素                              | `() => HTMLElement \| undefined` |
| `isLoading` | 当前实际是否处于骨架展示态（含 `throttle` 状态） | `() => boolean`                  |

### SkeletonItem Props

| 属性          | 说明                                                    | 类型                                                                                      | 默认值      |
| ------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------- |
| `variant`     | 占位形态                                                | `'text' \| 'title' \| 'rect' \| 'circle' \| 'image' \| 'button' \| 'avatar' \| 'caption'` | `'text'`    |
| `size`        | 尺寸预设（未传时继承父级 `PlSkeleton`）                 | `'xs' \| 'small' \| 'default' \| 'large'`                                                 | `undefined` |
| `animated`    | 是否开启动画（未传时继承父级 `PlSkeleton`）             | `boolean`                                                                                 | `undefined` |
| `animation`   | 动画风格（未传时继承父级 `PlSkeleton`）                 | `'wave' \| 'pulse' \| 'none'`                                                             | `undefined` |
| `round`       | 是否启用胶囊圆角（未传时继承父级 `PlSkeleton`）         | `boolean`                                                                                 | `undefined` |
| `width`       | 自定义宽度（数字按 `px` 处理，字符串支持任意 CSS 长度） | `number \| string`                                                                        | `undefined` |
| `height`      | 自定义高度（数字按 `px` 处理，字符串支持任意 CSS 长度） | `number \| string`                                                                        | `undefined` |
| `aspectRatio` | 自定义宽高比（如 `'16 / 9'`）                           | `string`                                                                                  | `undefined` |
| `as`          | 自定义元素标签或组件                                    | `string \| Component`                                                                     | `'div'`     |

### 完整类型定义

- [SkeletonProps](../api/Skeleton/interfaces/SkeletonProps.md)
- [SkeletonTemplateSlotScope](../api/Skeleton/interfaces/SkeletonTemplateSlotScope.md)
- [SkeletonSlots](../api/Skeleton/interfaces/SkeletonSlots.md)
- [SkeletonExpose](../api/Skeleton/interfaces/SkeletonExpose.md)
- [SkeletonItemProps](../api/Skeleton/interfaces/SkeletonItemProps.md)
