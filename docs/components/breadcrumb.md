# Breadcrumb 面包屑

用于展示当前页面在站点层级结构中的位置，并允许用户快速返回任意上级页面。使用语义化 `<nav>` 与有序列表 `<ol>` 构建，自动为当前页标注 `aria-current="page"`，装饰性分隔符对屏幕阅读器透明。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

在 `PlBreadcrumb` 中组合多个 `PlBreadcrumbItem`，为祖先项提供 `href`，为末项标注 `current`。

:::demo

../demo/breadcrumb/demo-basic.vue

:::

## 外观变体、分隔符与尺寸

支持 `default`、`ghost`、`pills` 与 `bar` 四种外观变体，以及 `xs`、`small`、`default`、`large` 四档尺寸；`separator` 支持任意字符分隔符或设为 `'chevron'` 渲染尖括号图标，亦可通过 `#separator` 插槽自定义。

:::demo

../demo/breadcrumb/demo-variants-sizes.vue

:::

## 数据驱动折叠、长标题省略与多态透传

通过 `items` 与 `max-items` 可在路径过长时自动折叠中间层级为可点击展开按钮；设置 `max-item-width` 可对过长的祖先项单行省略且始终保持当前页完整展示；`PlBreadcrumbItem` 支持 `as` 与 `as-child` 无缝集成路由链接组件。

:::demo

../demo/breadcrumb/demo-collapse-polymorphic.vue

:::

## API

### PlBreadcrumb Props

| 属性                  | 说明                                                              | 类型                                       | 默认值               |
| --------------------- | ----------------------------------------------------------------- | ------------------------------------------ | -------------------- |
| `items`               | 数据驱动模式的条目数组（也可使用默认插槽放置 `PlBreadcrumbItem`） | `BreadcrumbItemData[]`                     | `undefined`          |
| `separator`           | 分隔符字符，设为 `'chevron'` 时渲染矢量尖括号                     | `string`                                   | `'/'`                |
| `variant`             | 外观变体                                                          | `'default' \| 'pills' \| 'bar' \| 'ghost'` | `'default'`          |
| `size`                | 尺寸                                                              | `'xs' \| 'small' \| 'default' \| 'large'`  | `'default'`          |
| `maxItems`            | 最多展示的条目数（`items` 模式下超出自动折叠中间项）              | `number`                                   | `undefined`          |
| `itemsBeforeCollapse` | 折叠时头部保留条目数                                              | `number`                                   | `1`                  |
| `itemsAfterCollapse`  | 折叠时尾部保留条目数                                              | `number`                                   | `2`                  |
| `maxItemWidth`        | 祖先条目最大宽度（单行省略；当前页永不截断）                      | `string`                                   | `undefined`          |
| `disabled`            | 是否统一禁用全部条目（子项可单独覆盖）                            | `boolean`                                  | `false`              |
| `ariaLabel`           | `<nav>` 导航地标的 `aria-label`                                   | `string`                                   | `'面包屑'`           |
| `expandLabel`         | 展开折叠路径按钮的 `aria-label`                                   | `string`                                   | `'展开被折叠的路径'` |

### PlBreadcrumb Events

| 事件名       | 说明                           | 参数                                        |
| ------------ | ------------------------------ | ------------------------------------------- |
| `item-click` | 数据模式下点击某个条目时触发   | `(item: BreadcrumbItemData, e: MouseEvent)` |
| `expand`     | 点击省略按钮展开折叠路径时触发 | `()`                                        |

### PlBreadcrumb Slots

| 插槽名      | 说明                                      |
| ----------- | ----------------------------------------- |
| `default`   | 面包屑条目列表（多个 `PlBreadcrumbItem`） |
| `separator` | 自定义全局分隔符                          |

### PlBreadcrumb Expose

| 方法名     | 说明                    | 类型                             |
| ---------- | ----------------------- | -------------------------------- |
| `expand`   | 展开全部被折叠的条目    | `() => void`                     |
| `collapse` | 重新折叠中间条目        | `() => void`                     |
| `el`       | 获取根节点 `<nav>` 元素 | `() => HTMLElement \| undefined` |

### PlBreadcrumbItem Props

| 属性       | 说明                                                                        | 类型                  | 默认值      |
| ---------- | --------------------------------------------------------------------------- | --------------------- | ----------- |
| `href`     | 链接地址；传入且未显式指定 `as` 时自动渲染为 `<a>`                          | `string`              | `undefined` |
| `target`   | 链接打开方式；为 `'_blank'` 且未指定 `rel` 时自动补充 `noopener noreferrer` | `string`              | `undefined` |
| `rel`      | 链接关系属性                                                                | `string`              | `undefined` |
| `as`       | 自定义渲染标签或组件（如 `RouterLink`）                                     | `string \| Component` | `undefined` |
| `asChild`  | 将样式、交互与 `aria-current` 合并到唯一子元素                              | `boolean`             | `false`     |
| `current`  | 是否为当前所在页（自动标注 `aria-current="page"`）                          | `boolean`             | `false`     |
| `disabled` | 是否禁用（默认继承 `PlBreadcrumb`）                                         | `boolean`             | `undefined` |

### PlBreadcrumbItem Events

| 事件名  | 说明                         | 参数              |
| ------- | ---------------------------- | ----------------- |
| `click` | 点击条目时触发（禁用不触发） | `(e: MouseEvent)` |

### PlBreadcrumbItem Slots

| 插槽名      | 说明               |
| ----------- | ------------------ |
| `default`   | 条目内容           |
| `prefix`    | 条目前置内容       |
| `suffix`    | 条目后置内容       |
| `separator` | 覆盖该项前置分隔符 |

### BreadcrumbItemData

| 字段       | 说明                           | 类型               |
| ---------- | ------------------------------ | ------------------ |
| `key`      | 唯一标识（可选）               | `string \| number` |
| `label`    | 显示文本                       | `string`           |
| `href`     | 链接地址                       | `string`           |
| `target`   | 链接打开方式                   | `string`           |
| `rel`      | 链接关系属性                   | `string`           |
| `disabled` | 是否禁用                       | `boolean`          |
| `current`  | 是否为当前页（默认以末项为准） | `boolean`          |

### 完整类型定义

- [BreadcrumbProps](../api/Breadcrumb/interfaces/BreadcrumbProps.md)
- [BreadcrumbEmits](../api/Breadcrumb/interfaces/BreadcrumbEmits.md)
- [BreadcrumbSlots](../api/Breadcrumb/interfaces/BreadcrumbSlots.md)
- [BreadcrumbExpose](../api/Breadcrumb/interfaces/BreadcrumbExpose.md)
- [BreadcrumbItemProps](../api/Breadcrumb/interfaces/BreadcrumbItemProps.md)
- [BreadcrumbItemEmits](../api/Breadcrumb/interfaces/BreadcrumbItemEmits.md)
- [BreadcrumbItemSlots](../api/Breadcrumb/interfaces/BreadcrumbItemSlots.md)
- [BreadcrumbItemData](../api/Breadcrumb/interfaces/BreadcrumbItemData.md)
