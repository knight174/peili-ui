# Empty 空状态

用于在列表无数据、搜索无结果、网络异常或权限受限时提供清晰反馈与引导操作。内置插画全部由语义 token 着色，自动适配明暗主题。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

通过 `title`、`description` 与默认插槽 / `#extra` 组合空状态说明与操作按钮。

:::demo

../demo/empty/demo-basic.vue

:::

## 预设插画、色调与容器外观

内置 `default`、`search`、`network`、`permission`、`simple` 五种预设插画，搭配 `variant` 调整强调色、通过 `surface` 在 `plain`、`card`、`dashed` 三种容器外观之间切换。

:::demo

../demo/empty/demo-presets.vue

:::

## 紧凑横向布局、图标与加载态

设置 `layout="horizontal"` 可用于侧边栏或局部卡片占位；通过 `icon` 复用 `PlIcon` 图标替代插画，开启 `loading` 会展示加载指示器并标注 `aria-busy="true"`。

:::demo

../demo/empty/demo-layout-loading.vue

:::

## API

### Props

| 属性          | 说明                                                       | 类型                                                                                         | 默认值       |
| ------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------ |
| `title`       | 标题文案                                                   | `string`                                                                                     | `''`         |
| `description` | 描述文案（标题与描述均为空且无插槽时默认显示「暂无数据」） | `string`                                                                                     | `''`         |
| `preset`      | 内置插画预设                                               | `'default' \| 'search' \| 'network' \| 'permission' \| 'simple'`                             | `'default'`  |
| `variant`     | 语义强调色变体                                             | `'default' \| 'secondary' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | `'default'`  |
| `surface`     | 容器外观                                                   | `'plain' \| 'card' \| 'dashed'`                                                              | `'plain'`    |
| `size`        | 尺寸（控制内边距、插画与图标大小及字号）                   | `'xs' \| 'small' \| 'default' \| 'large'`                                                    | `'default'`  |
| `layout`      | 排列方向                                                   | `'vertical' \| 'horizontal'`                                                                 | `'vertical'` |
| `block`       | 是否占满容器宽度                                           | `boolean`                                                                                    | `true`       |
| `image`       | 自定义插画图片地址                                         | `string`                                                                                     | `undefined`  |
| `imageAlt`    | 自定义插画图片替代文本                                     | `string`                                                                                     | `''`         |
| `imageSize`   | 自定义插画或图标尺寸                                       | `number \| string`                                                                           | `undefined`  |
| `icon`        | 使用 `PlIcon` 图标名称替代内置插画                         | `string`                                                                                     | `undefined`  |
| `loading`     | 是否处于加载态（自动设置 `aria-busy="true"`）              | `boolean`                                                                                    | `false`      |
| `role`        | 容器无障碍角色                                             | `'status' \| 'region' \| 'none'`                                                             | `'none'`     |
| `as`          | 自定义根节点元素标签或组件                                 | `string \| Component`                                                                        | `'div'`      |

### Slots

| 插槽名        | 说明             |
| ------------- | ---------------- |
| `default`     | 底部主操作区     |
| `extra`       | 底部扩展操作区   |
| `image`       | 自定义插画内容   |
| `icon`        | 自定义图标内容   |
| `title`       | 自定义标题内容   |
| `description` | 自定义描述内容   |
| `loading`     | 自定义加载指示器 |

### Expose

| 方法名 | 说明                | 类型                             |
| ------ | ------------------- | -------------------------------- |
| `el`   | 获取根节点 DOM 元素 | `() => HTMLElement \| undefined` |

### 完整类型定义

- [EmptyProps](../api/Empty/interfaces/EmptyProps.md)
- [EmptySlots](../api/Empty/interfaces/EmptySlots.md)
- [EmptyExpose](../api/Empty/interfaces/EmptyExpose.md)
