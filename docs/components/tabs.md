# Tabs 标签页

用于在同一页面区域内切换多个并行内容面板。遵循 WAI-ARIA `tablist` / `tab` / `tabpanel` 语义与漫游 `tabindex` 焦点管理，支持水平与纵向方向键导航、自动/手动激活、切换前异步守卫、动态增删与页内查找自动展开。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

通过 `v-model` 绑定当前激活的面板标识，在默认插槽中放置多个 `PlTabPane`；支持使用方向键、`Home` 与 `End` 在可用标签间快速切换。

:::demo

../demo/tabs/demo-basic.vue

:::

## 外观变体与尺寸

提供 `line`、`card`、`pills`、`segmented` 四种外观变体，以及 `xs`、`small`、`default`、`large` 四档尺寸；当标签总宽度超出容器时，标签栏自动保持单行横向滚动并在边缘显示渐隐提示。

:::demo

../demo/tabs/demo-variants-sizes.vue

:::

## 标签方位与激活模式

通过 `position` 指定标签栏方位（`top` / `bottom` / `left` / `right`），位于左右两侧时自动切换为纵向方向键导航；设置 `activation="manual"` 可改为方向键仅移动焦点、按下 `Enter` 或 `Space` 再确认切换。

:::demo

../demo/tabs/demo-position-activation.vue

:::

## 动态增删、附加插槽与切换守卫

配合 `closable`、`addable` 与 `beforeLeave` 可构建可编辑标签页并拦截未保存切换；聚焦标签时按 `Delete` / `Backspace` 可关闭当前可关闭标签。`#prefix` 与 `#suffix` 插槽位于 `tablist` 外部，避免污染标签列表结构。

:::demo

../demo/tabs/demo-dynamic.vue

:::

## 无障碍说明

标签按钮刻意不设置 `aria-controls`：现代读屏与浏览器已能通过同组 `tablist` / `tab` / `tabpanel` 以及面板上的 `aria-labelledby` 建立关联；省略 `aria-controls` 可避免在动态增删场景下维护脆弱的双向 id 引用。若业务规范强制要求 APG 完整属性集，可在外层自行补全。

## API

### PlTabs Props

| 属性              | 说明                                                                | 类型                                                                               | 默认值         |
| ----------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------- |
| `modelValue`      | 当前激活标签页的唯一标识（支持 `v-model`）                          | `string \| number`                                                                 | `undefined`    |
| `defaultValue`    | 非受控模式下的默认激活标签页标识                                    | `string \| number`                                                                 | `undefined`    |
| `variant`         | 外观变体                                                            | `'line' \| 'card' \| 'pills' \| 'segmented'`                                       | `'line'`       |
| `size`            | 尺寸                                                                | `'xs' \| 'small' \| 'default' \| 'large'`                                          | `'default'`    |
| `position`        | 标签栏所在方位（`left`/`right` 自动切换纵向键盘导航）               | `'top' \| 'bottom' \| 'left' \| 'right'`                                           | `'top'`        |
| `activation`      | 键盘焦点移动时的激活策略（`automatic` 随焦点切换，`manual` 需确认） | `'automatic' \| 'manual'`                                                          | `'automatic'`  |
| `loop`            | 方向键导航到达首尾时是否循环                                        | `boolean`                                                                          | `true`         |
| `stretch`         | 标签是否等宽撑满标签栏                                              | `boolean`                                                                          | `false`        |
| `disabled`        | 是否禁用整个标签页切换                                              | `boolean`                                                                          | `false`        |
| `loading`         | 是否加载中（设置 `aria-busy="true"` 并阻止切换）                    | `boolean`                                                                          | `false`        |
| `closable`        | 是否允许关闭标签（子面板可单独覆盖）                                | `boolean`                                                                          | `false`        |
| `addable`         | 是否展示新增标签按钮                                                | `boolean`                                                                          | `false`        |
| `addLabel`        | 新增标签按钮的 `aria-label`                                         | `string`                                                                           | `'新增标签页'` |
| `searchable`      | 未激活面板是否支持浏览器页内查找自动展开（`hidden="until-found"`）  | `boolean`                                                                          | `true`         |
| `destroyInactive` | 切换离开时是否销毁未激活面板内容                                    | `boolean`                                                                          | `false`        |
| `beforeLeave`     | 切换前守卫钩子，返回 `false` 可阻止切换                             | `(nextName: TabKey, prevName: TabKey \| undefined) => boolean \| Promise<boolean>` | `undefined`    |
| `ariaLabel`       | 标签列表的 `aria-label`                                             | `string`                                                                           | `'标签页'`     |

### PlTabs Events

| 事件名              | 说明                   | 参数                          |
| ------------------- | ---------------------- | ----------------------------- |
| `update:modelValue` | 激活标签变化时触发     | `(name: string \| number)`    |
| `change`            | 激活标签变化时触发     | `(name: string \| number)`    |
| `tab-click`         | 点击标签项时触发       | `(name: string \| number, e)` |
| `tab-remove`        | 点击标签关闭按钮时触发 | `(name: string \| number)`    |
| `tab-add`           | 点击新增标签按钮时触发 | `()`                          |

### PlTabs Slots

| 插槽名    | 说明                                    |
| --------- | --------------------------------------- |
| `default` | 标签面板列表（放入多个 `PlTabPane`）    |
| `prefix`  | 标签栏前置附加内容（位于 `tablist` 外） |
| `suffix`  | 标签栏后置附加内容（位于 `tablist` 外） |
| `loading` | 自定义加载指示器                        |

### PlTabs Expose

| 方法名     | 说明                         | 类型                                 |
| ---------- | ---------------------------- | ------------------------------------ |
| `select`   | 编程式切换到指定标签页       | `(name: TabKey) => Promise<boolean>` |
| `focusTab` | 聚焦指定或当前激活的标签按钮 | `(name?: TabKey) => void`            |
| `el`       | 获取根节点 DOM 元素          | `() => HTMLElement \| undefined`     |

### PlTabPane Props

| 属性         | 说明                                  | 类型               | 默认值      |
| ------------ | ------------------------------------- | ------------------ | ----------- |
| `name`       | 面板唯一标识（必填）                  | `string \| number` | —           |
| `label`      | 标签显示文本                          | `string`           | `''`        |
| `disabled`   | 是否禁用该标签页（默认继承 `PlTabs`） | `boolean`          | `undefined` |
| `closable`   | 是否允许关闭（默认继承 `PlTabs`）     | `boolean`          | `undefined` |
| `closeLabel` | 关闭按钮的 `aria-label`               | `string`           | `undefined` |
| `loading`    | 该标签项是否处于加载态                | `boolean`          | `false`     |
| `lazy`       | 是否首次激活后再渲染面板内容          | `boolean`          | `false`     |

### PlTabPane Slots

| 插槽名    | 说明               |
| --------- | ------------------ |
| `default` | 面板主体内容       |
| `label`   | 自定义标签标题内容 |
| `prefix`  | 标签前置内容       |
| `suffix`  | 标签后置内容       |

### 完整类型定义

- [TabsProps](../api/Tabs/interfaces/TabsProps.md)
- [TabsEmits](../api/Tabs/interfaces/TabsEmits.md)
- [TabsSlots](../api/Tabs/interfaces/TabsSlots.md)
- [TabsExpose](../api/Tabs/interfaces/TabsExpose.md)
- [TabPaneProps](../api/Tabs/interfaces/TabPaneProps.md)
- [TabPaneSlots](../api/Tabs/interfaces/TabPaneSlots.md)
