# Card 卡片

用于承载主题相关的内容区块、封面媒体、统计信息或可交互条目。默认以语义化 `<article>` 渲染，支持标题层级配置、容器查询自适应布局、延展链接、选中态与卡片组。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

通过 `title`、`subtitle` 与 `#extra`、`#default`、`#footer` 插槽组合结构化内容，设置 `divided` 可在各区域之间显示分隔线。

:::demo

../demo/card/demo-basic.vue

:::

## 变体、阴影与卡片组

支持 9 种语义变体与 `never`、`hover`、`always` 三档阴影；配合 `PlCardGroup` 可快速构建等宽或自适应响应式网格，并向子卡片统一透传属性。

:::demo

../demo/card/demo-variants-shadow.vue

:::

## 可点击选项、选中态与延展链接

设置 `clickable` 与 `selected` 构建选项卡片（选中时仅改变边框色与外环阴影，不引发布局跳动）；传入 `href` 时，无独立操作则整卡渲染为 `<a>`，含 `#extra` 或 `#footer` 独立操作时自动切换为标题延展链接模式，确保其余按钮仍可正常点击。

:::demo

../demo/card/demo-interactive.vue

:::

## 容器查询自适应布局与加载态

设置 `layout="responsive"` 后，带 `#cover` 封面的卡片会根据自身可用宽度（`@container`）在竖排与横排之间自动切换；开启 `loading` 会展示遮罩加载指示器并标注 `aria-busy="true"`。

:::demo

../demo/card/demo-responsive-loading.vue

:::

## API

### PlCard Props

| 属性            | 说明                                                              | 类型                                                                                                                 | 默认值       |
| --------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ------------ |
| `title`         | 标题文本                                                          | `string`                                                                                                             | `''`         |
| `subtitle`      | 副标题或摘要说明                                                  | `string`                                                                                                             | `''`         |
| `titleAs`       | 标题 HTML 元素标签                                                | `'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6' \| 'div'`                                                                      | `'h3'`       |
| `variant`       | 语义外观变体（在 `PlCardGroup` 内可继承）                         | `'default' \| 'secondary' \| 'outline' \| 'ghost' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | `'default'`  |
| `size`          | 尺寸（在 `PlCardGroup` 内可继承）                                 | `'xs' \| 'small' \| 'default' \| 'large'`                                                                            | `'default'`  |
| `shadow`        | 阴影展示时机（在 `PlCardGroup` 内可继承）                         | `'never' \| 'hover' \| 'always'`                                                                                     | `'never'`    |
| `layout`        | 布局模式                                                          | `'vertical' \| 'horizontal' \| 'responsive'`                                                                         | `'vertical'` |
| `bordered`      | 是否显示边框（在 `PlCardGroup` 内可继承）                         | `boolean`                                                                                                            | `true`       |
| `divided`       | 是否在头部、主体与底部之间显示分隔线（在 `PlCardGroup` 内可继承） | `boolean`                                                                                                            | `false`      |
| `hoverable`     | 是否启用悬停交互反馈（在 `PlCardGroup` 内可继承）                 | `boolean`                                                                                                            | `false`      |
| `clickable`     | 是否为可点击卡片                                                  | `boolean`                                                                                                            | `false`      |
| `selected`      | 是否处于选中态                                                    | `boolean`                                                                                                            | `false`      |
| `disabled`      | 是否禁用（在 `PlCardGroup` 内可继承）                             | `boolean`                                                                                                            | `false`      |
| `loading`       | 是否加载中（设置 `aria-busy="true"` 并阻止交互）                  | `boolean`                                                                                                            | `false`      |
| `href`          | 跳转链接地址                                                      | `string`                                                                                                             | `undefined`  |
| `stretchedLink` | 强制启用标题延展链接模式                                          | `boolean`                                                                                                            | `false`      |
| `target`        | 链接打开方式；`_blank` 时自动补充 `rel="noopener noreferrer"`     | `string`                                                                                                             | `undefined`  |
| `rel`           | 链接关系属性                                                      | `string`                                                                                                             | `undefined`  |
| `as`            | 自定义根节点标签或组件                                            | `string \| Component`                                                                                                | `'article'`  |
| `asChild`       | 透传属性与事件到默认插槽唯一子元素                                | `boolean`                                                                                                            | `false`      |

### PlCard Events

| 事件名  | 说明           | 参数                  |
| ------- | -------------- | --------------------- |
| `click` | 点击卡片时触发 | `(event: MouseEvent)` |

### PlCard Slots

| 插槽名     | 说明                 |
| ---------- | -------------------- |
| `default`  | 卡片主体内容         |
| `cover`    | 封面媒体区域         |
| `header`   | 自定义整个头部区域   |
| `title`    | 自定义标题内容       |
| `subtitle` | 自定义副标题内容     |
| `extra`    | 头部右侧附加操作区   |
| `footer`   | 底部操作或元信息区域 |
| `loading`  | 自定义加载指示器     |

### PlCard Expose

| 方法名 | 说明                | 类型                             |
| ------ | ------------------- | -------------------------------- |
| `el`   | 获取根节点 DOM 元素 | `() => HTMLElement \| undefined` |

### PlCardGroup Props

| 属性             | 说明                                 | 类型                                                                                                                 | 默认值      |
| ---------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------------- | ----------- |
| `columns`        | 列数配置：固定列数或 `'auto'` 自适应 | `number \| 'auto'`                                                                                                   | `'auto'`    |
| `minColumnWidth` | 自适应网格最小列宽                   | `string`                                                                                                             | `'260px'`   |
| `alignRows`      | 同行卡片是否等高拉伸对齐             | `boolean`                                                                                                            | `false`     |
| `variant`        | 统一设置子卡片语义变体               | `'default' \| 'secondary' \| 'outline' \| 'ghost' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | `undefined` |
| `size`           | 统一设置子卡片尺寸                   | `'xs' \| 'small' \| 'default' \| 'large'`                                                                            | `undefined` |
| `shadow`         | 统一设置子卡片阴影策略               | `'never' \| 'hover' \| 'always'`                                                                                     | `undefined` |
| `bordered`       | 统一设置子卡片边框                   | `boolean`                                                                                                            | `undefined` |
| `hoverable`      | 统一设置子卡片悬停反馈               | `boolean`                                                                                                            | `undefined` |
| `divided`        | 统一设置子卡片区域分隔线             | `boolean`                                                                                                            | `undefined` |
| `disabled`       | 统一禁用子卡片                       | `boolean`                                                                                                            | `false`     |

### 完整类型定义

- [CardProps](../api/Card/interfaces/CardProps.md)
- [CardEmits](../api/Card/interfaces/CardEmits.md)
- [CardSlots](../api/Card/interfaces/CardSlots.md)
- [CardExpose](../api/Card/interfaces/CardExpose.md)
- [CardGroupProps](../api/Card/interfaces/CardGroupProps.md)
- [CardGroupSlots](../api/Card/interfaces/CardGroupSlots.md)
