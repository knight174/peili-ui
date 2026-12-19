# Table 数据表格

用于展示结构化行列数据，内置语义化 `<table>`、可排序表头、行多选、固定列与吸顶表头、分页、空状态、加载骨架与窄容器响应式堆叠布局。选择列复用 [Checkbox](./checkbox.md)，底部分页复用 [Pagination](./pagination.md)，空态与加载态分别复用 [Empty](./empty.md) / [Skeleton](./skeleton.md)，行操作菜单复用 [Dropdown](./dropdown.md)，单元格省略提示复用 [Tooltip](./tooltip.md)。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

传入 `columns` 与 `data` 即可渲染数据表；可通过 `caption` 提供表格名称（默认对视觉隐藏，但仍作为滚动区域的无障碍名称）。

:::demo

../demo/table/demo-basic.vue

:::

## 行多选与排序

开启 `selectable` 后表头与行首使用复选框，支持半选全选与 `getCheckboxProps` 按行禁用；为列设置 `sortable` 后表头内嵌排序按钮，当前排序列自动设置 `aria-sort`，空值与非法值统一排在末尾，亦可通过 `sorter` 提供自定义比较函数。

:::demo

../demo/table/demo-selection-sort.vue

:::

## 吸顶表头、固定列与横向滚动

设置 `sticky-header` 与 `max-height` 即可固定表头，在列定义中指定 `fixed: 'start'` 或 `fixed: 'end'` 可固定多列（开启 `selectable` 时选择列自动随首列吸边）；横向滚动时会在固定列边界自动显示阴影提示。

:::demo

../demo/table/demo-sticky-fixed.vue

:::

## 分页、省略与行操作

`pagination` 可接入完整分页栏；`ellipsis` 列在文本溢出时自动监听尺寸变化并通过 Tooltip（支持鼠标悬停与键盘聚焦）展示全文；`type: 'actions'` 列复用下拉菜单承载行级操作。远程数据场景下开启 `remote`，由外部负责切片与排序。

:::demo

../demo/table/demo-pagination-actions.vue

:::

## 自定义插槽

支持按列使用 `#header-{key}` 与 `#cell-{key}` 定制表头与单元格内容（或使用通用 `#header` / `#cell`），并通过 `#footer` 在底部分页前插入汇总或说明区。

:::demo

../demo/table/demo-slots.vue

:::

## 加载、空状态、禁用与尺寸

`loading` 时展示骨架行并设置 `aria-busy`；无数据时展示空状态；`disabled` 会拦截排序、选择、分页与行点击同时保留滚动和文本复制；`size` 提供 `xs` / `small` / `default` / `large` 四档节奏。

:::demo

../demo/table/demo-states-sizes.vue

:::

## 窄容器响应式堆叠

开启 `stack` 后，当容器宽度小于 `stack-breakpoint`（支持 `px` / `em` / `rem`）时自动切换为卡片式堆叠布局，并在顶部保留全选与排序工具栏。

:::demo

../demo/table/demo-stack.vue

:::

## API

### Props

| 属性                                     | 说明                                                                                            | 类型                                      | 默认值                |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------- | --------------------- |
| `columns`                                | 列定义列表                                                                                      | `TableColumn[]`                           | `[]`                  |
| `data`                                   | 行数据列表                                                                                      | `TableRecord[]`                           | `[]`                  |
| `rowKey`                                 | 行唯一键字段名或取值函数（基于源数据索引稳定计算）                                              | `string \| TableRowKeyGetter`             | `'id'`                |
| `variant`                                | 外观变体                                                                                        | `'default' \| 'bordered' \| 'outline'`    | `'default'`           |
| `size`                                   | 尺寸                                                                                            | `'xs' \| 'small' \| 'default' \| 'large'` | `'default'`           |
| `striped`                                | 斑马纹                                                                                          | `boolean`                                 | `false`               |
| `hoverable`                              | 行悬停高亮（自动排除空态与骨架行）                                                              | `boolean`                                 | `true`                |
| `stickyHeader`                           | 吸顶表头（配合 `maxHeight` 或外层滚动）                                                         | `boolean`                                 | `false`               |
| `block`                                  | 是否占满父容器宽度                                                                              | `boolean`                                 | `true`                |
| `loading`                                | 加载中（骨架行 + `aria-busy`）                                                                  | `boolean`                                 | `false`               |
| `skeletonRows`                           | 加载态骨架行数                                                                                  | `number`                                  | `5`                   |
| `disabled`                               | 禁用整表交互（保留滚动与文本复制，设置 `aria-disabled="true"`）                                 | `boolean`                                 | `false`               |
| `emptyTitle`                             | 空状态标题                                                                                      | `string`                                  | `'暂无数据'`          |
| `emptyDescription`                       | 空状态描述                                                                                      | `string`                                  | `''`                  |
| `emptyPreset`                            | 空状态预设                                                                                      | `EmptyPreset`                             | `'default'`           |
| `selectable`                             | 开启行多选                                                                                      | `boolean`                                 | `false`               |
| `selectedKeys` / `v-model:selected-keys` | 选中行 key 列表                                                                                 | `TableRowKey[]`                           | `undefined`           |
| `defaultSelectedKeys`                    | 非受控默认选中                                                                                  | `TableRowKey[]`                           | `[]`                  |
| `getCheckboxProps`                       | 自定义行复选框状态（如按行禁用、自定义 `ariaLabel`）                                            | `TableGetCheckboxProps`                   | `undefined`           |
| `selectAllAriaLabel`                     | 全选复选框的 `aria-label`                                                                       | `string`                                  | `'全选'`              |
| `selectRowAriaLabel`                     | 行复选框的 `aria-label` 模板，可用 `{index}` 占位（从 1 开始）                                  | `string`                                  | `'选择第 {index} 行'` |
| `pagination`                             | 内置分页：`false` 关闭；`true` 默认配置；对象透传 `PlPagination`                                | `boolean \| TablePaginationConfig`        | `false`               |
| `currentPage` / `v-model:current-page`   | 当前页码                                                                                        | `number`                                  | `undefined`           |
| `defaultCurrentPage`                     | 非受控默认当前页码                                                                              | `number`                                  | `1`                   |
| `pageSize` / `v-model:page-size`         | 每页条数                                                                                        | `number`                                  | `undefined`           |
| `defaultPageSize`                        | 非受控默认每页条数                                                                              | `number`                                  | `10`                  |
| `total`                                  | 远程数据总条数（仅 `remote: true` 时生效，优先级高于 `pagination.total`；本地按 `data.length`） | `number`                                  | `undefined`           |
| `sortKey` / `v-model:sort-key`           | 当前排序列 key                                                                                  | `string \| null`                          | `undefined`           |
| `defaultSortKey`                         | 非受控默认排序列 key                                                                            | `string \| null`                          | `null`                |
| `sortOrder` / `v-model:sort-order`       | 当前排序方向                                                                                    | `'ascending' \| 'descending' \| null`     | `undefined`           |
| `defaultSortOrder`                       | 非受控默认排序方向                                                                              | `'ascending' \| 'descending'`             | `'ascending'`         |
| `sortAriaDescription`                    | 排序按钮的 `aria-description` 无障碍描述文案                                                    | `string`                                  | `'可排序'`            |
| `remote`                                 | 远程模式（不在本地排序/切片，分页总数取 `total` / `pagination.total`）                          | `boolean`                                 | `false`               |
| `caption`                                | 表格标题（`<caption>`）                                                                         | `string`                                  | `''`                  |
| `showCaption`                            | 是否可见展示标题                                                                                | `boolean`                                 | `false`               |
| `ariaLabel`                              | 无 caption 时滚动区域的 `aria-label`                                                            | `string`                                  | `'数据表格'`          |
| `maxHeight`                              | 内容区最大高度                                                                                  | `number \| string`                        | `undefined`           |
| `minWidth`                               | 表格最小宽度                                                                                    | `number \| string`                        | `undefined`           |
| `stack`                                  | 窄容器下堆叠卡片布局                                                                            | `boolean`                                 | `false`               |
| `stackBreakpoint`                        | 堆叠触发宽度（支持 `px` / `em` / `rem`）                                                        | `string`                                  | `'36em'`              |
| `actionsAriaLabel`                       | 行操作按钮 `aria-label`                                                                         | `string`                                  | `'行操作'`            |

### TableColumn

| 属性              | 说明                                                               | 类型                             | 默认值      |
| ----------------- | ------------------------------------------------------------------ | -------------------------------- | ----------- |
| `key`             | 列唯一键                                                           | `string`                         | —           |
| `title`           | 表头标题                                                           | `string`                         | `undefined` |
| `dataIndex`       | 行字段名（默认回退到 `key`）                                       | `string`                         | `undefined` |
| `type`            | `default` 或 `actions`                                             | `'default' \| 'actions'`         | `'default'` |
| `width`           | 列宽                                                               | `number \| string`               | `undefined` |
| `minWidth`        | 最小列宽                                                           | `number \| string`               | `undefined` |
| `align`           | 对齐方式                                                           | `'start' \| 'center' \| 'end'`   | `'start'`   |
| `ellipsis`        | 单行省略 + Tooltip（支持悬停与键盘聚焦）                           | `boolean`                        | `false`     |
| `sortable`        | 可排序                                                             | `boolean`                        | `false`     |
| `sortType`        | 排序比较类型                                                       | `'string' \| 'number' \| 'date'` | `'string'`  |
| `sorter`          | 自定义排序比较函数（按升序语义返回负数/0/正数，优先于 `sortType`） | `TableSorter`                    | `undefined` |
| `fixed`           | 固定列（支持多列叠加偏移与滚动边缘阴影）                           | `'start' \| 'end'`               | `undefined` |
| `hidden`          | 隐藏列                                                             | `boolean`                        | `false`     |
| `className`       | 单元格自定义 class                                                 | `string`                         | `undefined` |
| `headerClassName` | 表头自定义 class                                                   | `string`                         | `undefined` |
| `getActions`      | `actions` 列的菜单选项生成函数                                     | `TableGetActions`                | `undefined` |

### Events

| 事件名                | 说明                 | 参数                                         |
| --------------------- | -------------------- | -------------------------------------------- |
| `update:selectedKeys` | 选中变化             | `(keys: TableRowKey[])`                      |
| `selection-change`    | 选中变化（含行数据） | `(keys: TableRowKey[], rows: TableRecord[])` |
| `update:currentPage`  | 页码变化             | `(page: number)`                             |
| `update:pageSize`     | 每页条数变化         | `(size: number)`                             |
| `page-change`         | 页码或每页条数变化   | `(currentPage: number, pageSize: number)`    |
| `update:sortKey`      | 排序列变化           | `(key: string \| null)`                      |
| `update:sortOrder`    | 排序方向变化         | `(order: TableSortOrder \| null)`            |
| `sort-change`         | 排序变化             | `({ key, order })`                           |
| `row-click`           | 行点击               | `(row, index, event)`                        |
| `action-command`      | 行操作菜单指令       | `(payload: TableActionCommandPayload)`       |

### Slots

| 插槽名                    | 说明                 |
| ------------------------- | -------------------- |
| `caption`                 | 自定义标题           |
| `empty`                   | 自定义空状态         |
| `skeleton`                | 自定义加载骨架       |
| `header` / `header-{key}` | 自定义表头           |
| `cell` / `cell-{key}`     | 自定义单元格         |
| `actionsTrigger`          | 自定义行操作触发器   |
| `footer`                  | 底部分页前的扩展区域 |

### Expose

| 方法名               | 说明                 | 类型                             |
| -------------------- | -------------------- | -------------------------------- |
| `el`                 | 根节点               | `() => HTMLElement \| undefined` |
| `scrollEl`           | 滚动区域             | `() => HTMLElement \| undefined` |
| `getSelectedKeys`    | 获取选中 key         | `() => TableRowKey[]`            |
| `clearSelection`     | 清空选中             | `() => void`                     |
| `selectAll`          | 选中当前页全部可选行 | `() => void`                     |
| `toggleRowSelection` | 切换指定行选中       | `(rowKey, selected?) => void`    |

### 完整类型定义

- [TableProps](../api/Table/interfaces/TableProps.md)
- [TableColumn](../api/Table/interfaces/TableColumn.md)
- [TableEmits](../api/Table/interfaces/TableEmits.md)
- [TableSlots](../api/Table/interfaces/TableSlots.md)
- [TableExpose](../api/Table/interfaces/TableExpose.md)
- [TablePaginationConfig](../api/Table/interfaces/TablePaginationConfig.md)
