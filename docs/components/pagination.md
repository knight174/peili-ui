# Pagination 分页器

用于在大量列表或表格数据中按页浏览与跳转。内部直接复用 [Button](./button.md)、[Select](./select.md) 与 [Input](./input.md) 三个基础控件，确保尺寸、圆角、焦点环与明暗主题全链路像素级一致，可直接无缝接入表格分页栏。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

传入 `total` 与 `v-model:current-page` 即可渲染标准页码条；页数超出 `pager-count` 时自动折叠并展示前后快跳省略按钮。

:::demo

../demo/pagination/demo-basic.vue

:::

## 完整表格分页栏

开启 `show-total`、`show-size-changer` 与 `show-quick-jumper`（或通过 `layout` 自定义模块顺序），配合 `align="end"`、`block` 与 `#total` 作用域插槽即可直接搭建数据表格底部分页栏；切换每页条数导致总页数变少时会自动修正当前页码。

:::demo

../demo/pagination/demo-full-table.vue

:::

## 外观变体与尺寸

提供 `default`、`outline`、`filled` 与 `ghost` 四种外观变体，以及 `xs`、`small`、`default`、`large` 四档尺寸，尺寸同步透传至内部按钮、每页条数选择器与跳页输入框。

:::demo

../demo/pagination/demo-variants-sizes.vue

:::

## 简洁模式、加载中与禁用状态

设置 `simple` 启用紧凑的「当前页 / 总页数」分页模式；数据异步请求期间传入 `loading` 会标注 `aria-busy="true"` 并锁定所有交互。

:::demo

../demo/pagination/demo-simple-states.vue

:::

## API

### Props

| 属性                   | 说明                                                                   | 类型                                            | 默认值              |
| ---------------------- | ---------------------------------------------------------------------- | ----------------------------------------------- | ------------------- |
| `currentPage`          | 当前页码，从 1 开始（支持 `v-model:current-page`）                     | `number`                                        | `undefined`         |
| `defaultCurrentPage`   | 非受控模式下的默认当前页码                                             | `number`                                        | `1`                 |
| `pageSize`             | 每页显示条目数（支持 `v-model:page-size`）                             | `number`                                        | `undefined`         |
| `defaultPageSize`      | 非受控模式下的默认每页显示条目数                                       | `number`                                        | `10`                |
| `total`                | 数据总条目数                                                           | `number`                                        | `0`                 |
| `pageCount`            | 直接指定总页数（设置后优先于 `Math.ceil(total / pageSize)`）           | `number`                                        | `undefined`         |
| `pageSizes`            | 每页条数选择器可选项列表                                               | `number[]`                                      | `[10, 20, 50, 100]` |
| `pagerCount`           | 最大同时展示的页码按钮数量（5~21 之间的奇数）                          | `number`                                        | `7`                 |
| `variant`              | 外观变体                                                               | `'default' \| 'outline' \| 'filled' \| 'ghost'` | `'default'`         |
| `size`                 | 组件尺寸（同步传递至内部 Button / Select / Input）                     | `'xs' \| 'small' \| 'default' \| 'large'`       | `'default'`         |
| `align`                | 水平对齐方式                                                           | `'start' \| 'center' \| 'end'`                  | `'start'`           |
| `layout`               | 自定义模块顺序（支持逗号分隔字符串或数组；未传时由快捷开关自动组合）   | `string \| PaginationLayoutPart[]`              | `undefined`         |
| `showTotal`            | 快捷开关：是否展示总条数                                               | `boolean`                                       | `false`             |
| `showSizeChanger`      | 快捷开关：是否展示每页条数选择器                                       | `boolean`                                       | `false`             |
| `showQuickJumper`      | 快捷开关：是否展示快速跳页输入框                                       | `boolean`                                       | `false`             |
| `simple`               | 是否启用简洁分页模式                                                   | `boolean`                                       | `false`             |
| `hideOnSinglePage`     | 只有一页时是否隐藏分页器                                               | `boolean`                                       | `false`             |
| `block`                | 是否占满父容器宽度                                                     | `boolean`                                       | `false`             |
| `disabled`             | 是否禁用分页器                                                         | `boolean`                                       | `false`             |
| `loading`              | 是否加载中（设置 `aria-busy="true"` 并阻止翻页与切换每页条数）         | `boolean`                                       | `false`             |
| `autoCorrectPage`      | 总页数变少导致越界时是否自动修正页码（`loading` / `total===0` 时跳过） | `boolean`                                       | `true`              |
| `prevText`             | 自定义上一页按钮文本                                                   | `string`                                        | `undefined`         |
| `nextText`             | 自定义下一页按钮文本                                                   | `string`                                        | `undefined`         |
| `ariaLabel`            | `<nav>` 导航地标的 `aria-label`                                        | `string`                                        | `'分页'`            |
| `pageSizeUnit`         | 每页条数单位文案                                                       | `string`                                        | `'条/页'`           |
| `prevAriaLabel`        | 上一页按钮的 `aria-label`                                              | `string`                                        | `'上一页'`          |
| `nextAriaLabel`        | 下一页按钮的 `aria-label`                                              | `string`                                        | `'下一页'`          |
| `pageAriaLabel`        | 页码按钮的 `aria-label` 模板（可用 `{page}`）                          | `string`                                        | `'第 {page} 页'`    |
| `currentPageAriaLabel` | 简洁模式当前页输入框的 `aria-label`                                    | `string`                                        | `'当前页码'`        |
| `totalText`            | 总条数文案模板（可用 `{total}`；也可用 `#total` 插槽）                 | `string`                                        | `'共 {total} 条'`   |
| `sizesAriaLabel`       | 每页条数选择器的 `aria-label`                                          | `string`                                        | `'每页条数'`        |
| `jumperPrefix`         | 快速跳页前置文案                                                       | `string`                                        | `'跳至'`            |
| `jumperSuffix`         | 快速跳页后置文案                                                       | `string`                                        | `'页'`              |
| `jumperAriaLabel`      | 快速跳页输入框的 `aria-label`                                          | `string`                                        | `'跳转页码'`        |
| `quickPrevAriaLabel`   | 向前快跳按钮的 `aria-label` 模板（可用 `{step}`）                      | `string`                                        | `'向前 {step} 页'`  |
| `quickNextAriaLabel`   | 向后快跳按钮的 `aria-label` 模板（可用 `{step}`）                      | `string`                                        | `'向后 {step} 页'`  |

### Events

| 事件名               | 说明                             | 参数                                      |
| -------------------- | -------------------------------- | ----------------------------------------- |
| `update:currentPage` | 当前页码变化时触发               | `(page: number)`                          |
| `update:pageSize`    | 每页条数变化时触发               | `(size: number)`                          |
| `change`             | 页码或每页条数任一变化时统一触发 | `(currentPage: number, pageSize: number)` |
| `current-change`     | 当前页码变化时触发               | `(page: number)`                          |
| `size-change`        | 每页条数变化时触发               | `(size: number)`                          |
| `prev-click`         | 点击上一页按钮时触发             | `(page: number)`                          |
| `next-click`         | 点击下一页按钮时触发             | `(page: number)`                          |

### Slots

| 插槽名    | 说明                                                                     |
| --------- | ------------------------------------------------------------------------ |
| `default` | 附加自定义内容（位于 `layout` 中的 `'slot'` 位置或末尾）                 |
| `total`   | 自定义总数展示（作用域参数 `{ total, range: [start, end], pageCount }`） |
| `prev`    | 自定义上一页按钮内容                                                     |
| `next`    | 自定义下一页按钮内容                                                     |

### Expose

| 方法名        | 说明                               | 类型                             |
| ------------- | ---------------------------------- | -------------------------------- |
| `goTo`        | 跳转到指定页码（自动限制有效范围） | `(page: number) => void`         |
| `prev`        | 跳转到上一页                       | `() => void`                     |
| `next`        | 跳转到下一页                       | `() => void`                     |
| `setPageSize` | 修改每页条数并自动修正当前页码     | `(size: number) => void`         |
| `el`          | 获取根节点 `<nav>` 元素            | `() => HTMLElement \| undefined` |

### 完整类型定义

- [PaginationProps](../api/Pagination/interfaces/PaginationProps.md)
- [PaginationEmits](../api/Pagination/interfaces/PaginationEmits.md)
- [PaginationSlots](../api/Pagination/interfaces/PaginationSlots.md)
- [PaginationExpose](../api/Pagination/interfaces/PaginationExpose.md)
