# Collapse 折叠面板

用于将大段内容按分组折叠收纳与按需展开，同时导出 `PlAccordion` 与 `PlAccordionItem` 作为语义别名。默认基于原生 HTML `<details>` 与 `<summary>` 构建，支持多面板同时展开、手风琴互斥模式、始终保留一项展开、标题大纲模式、异步切换守卫与平滑高度过渡。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

默认支持同时展开多个面板，可通过 `v-model` 绑定展开项数组，并调用实例暴露的 `expandAll()` / `collapseAll()` 一键控制。

:::demo

../demo/collapse/demo-basic.vue

:::

## 手风琴互斥模式

设置 `accordion`（或直接使用 `PlAccordion` / `PlAccordionItem`）开启单选互斥展开，组件会自动为同组 `<details>` 绑定唯一 `name` 并保持受控状态一致；将 `collapsible` 设为 `false` 可强制始终保留一项展开。

:::demo

../demo/collapse/demo-accordion.vue

:::

## 外观变体与箭头方位

提供 `default`、`card`、`ghost` 与 `filled` 四种外观变体与四档尺寸；通过 `icon-position` 可将展开指示箭头放在标题左侧（默认，便于纵向扫读）或右侧。

:::demo

../demo/collapse/demo-variants.vue

:::

## 标题层级模式、附加操作与状态

当每个折叠项都需要作为页面标题大纲（如 FAQ 文档）时，可通过 `heading-as="h3"` 切换为语义标题包裹原生 `<button>` 的无障碍模式（按钮带 `aria-controls`，面板为 `role="region"`）；支持 `disabled`、`loading` 与 `#extra` 附加操作区。标题模式下 `#extra` 渲染在触发按钮外侧，可安全放入链接或按钮而不会形成非法嵌套。

:::demo

../demo/collapse/demo-states-heading.vue

:::

## API

### PlCollapse / PlAccordion Props

| 属性             | 说明                                                                           | 类型                                                                    | 默认值      |
| ---------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------- | ----------- |
| `modelValue`     | 当前展开项标识（多选为数组，手风琴可为单值或数组；支持 `v-model`）             | `string \| number \| (string \| number)[] \| null`                      | `undefined` |
| `defaultValue`   | 非受控模式下的默认展开项                                                       | `string \| number \| (string \| number)[] \| null`                      | `undefined` |
| `accordion`      | 是否启用手风琴互斥模式                                                         | `boolean`                                                               | `false`     |
| `collapsible`    | 手风琴模式下是否允许收起当前唯一展开项                                         | `boolean`                                                               | `true`      |
| `variant`        | 外观变体                                                                       | `'default' \| 'card' \| 'ghost' \| 'filled'`                            | `'default'` |
| `size`           | 尺寸                                                                           | `'xs' \| 'small' \| 'default' \| 'large'`                               | `'default'` |
| `iconPosition`   | 展开箭头所在位置                                                               | `'start' \| 'end'`                                                      | `'start'`   |
| `disabled`       | 是否禁用全部折叠项（子项可单独覆盖）                                           | `boolean`                                                               | `false`     |
| `searchable`     | 关闭状态下是否允许浏览器页内查找自动展开                                       | `boolean`                                                               | `true`      |
| `headingAs`      | 为每一项指定语义标题标签，切换为标题包裹按钮的无障碍结构                       | `'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'`                                  | `undefined` |
| `beforeToggle`   | 展开/收起前守卫钩子，返回 `false` 可阻止切换                                   | `(name: CollapseKey, nextOpen: boolean) => boolean \| Promise<boolean>` | `undefined` |
| `as`             | 自定义根节点标签或组件（设置 `ariaLabel`/`ariaLabelledby` 时默认 `'section'`） | `string \| Component`                                                   | `undefined` |
| `ariaLabel`      | 折叠面板组的 `aria-label`                                                      | `string`                                                                | `undefined` |
| `ariaLabelledby` | 关联外部标题元素的 ID                                                          | `string`                                                                | `undefined` |

### PlCollapse Events

| 事件名              | 说明             | 参数                     |
| ------------------- | ---------------- | ------------------------ |
| `update:modelValue` | 展开项变化时触发 | `(value: CollapseValue)` |
| `change`            | 展开项变化时触发 | `(value: CollapseValue)` |

### PlCollapse Slots

| 插槽名    | 说明                                                        |
| --------- | ----------------------------------------------------------- |
| `default` | 折叠项列表（放入多个 `PlCollapseItem` / `PlAccordionItem`） |

### PlCollapse Expose

| 方法名        | 说明                           | 类型                                                           |
| ------------- | ------------------------------ | -------------------------------------------------------------- |
| `toggle`      | 切换指定项的展开状态           | `(name: CollapseKey, forceOpen?: boolean) => Promise<boolean>` |
| `expandAll`   | 展开全部可用折叠项（非手风琴） | `() => void`                                                   |
| `collapseAll` | 收起全部折叠项                 | `() => void`                                                   |
| `el`          | 获取根节点 DOM 元素            | `() => HTMLElement \| undefined`                               |

### PlCollapseItem / PlAccordionItem Props

| 属性           | 说明                                             | 类型                                   | 默认值      |
| -------------- | ------------------------------------------------ | -------------------------------------- | ----------- |
| `name`         | 折叠项唯一标识（必填）                           | `string \| number`                     | —           |
| `title`        | 标题文本                                         | `string`                               | `''`        |
| `disabled`     | 是否禁用该项（默认继承 `PlCollapse`）            | `boolean`                              | `undefined` |
| `loading`      | 是否加载中（设置 `aria-busy="true"` 并阻止切换） | `boolean`                              | `false`     |
| `iconPosition` | 箭头方位（默认继承 `PlCollapse`）                | `'start' \| 'end'`                     | `undefined` |
| `headingAs`    | 语义标题标签（默认继承 `PlCollapse`）            | `'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | `undefined` |

### PlCollapseItem Events

| 事件名   | 说明                   | 参数              |
| -------- | ---------------------- | ----------------- |
| `toggle` | 该项展开状态变化时触发 | `(open: boolean)` |

### PlCollapseItem Slots

| 插槽名    | 说明                                         |
| --------- | -------------------------------------------- |
| `default` | 展开后的内容主体                             |
| `title`   | 自定义标题内容                               |
| `prefix`  | 标题前置内容                                 |
| `extra`   | 标题右侧附加操作区（点击不会触发展开或收起） |
| `icon`    | 自定义展开箭头图标（作用域参数 `{ open }`）  |

### PlCollapseItem Expose

| 方法名   | 说明                | 类型                                        |
| -------- | ------------------- | ------------------------------------------- |
| `toggle` | 切换该项展开状态    | `(forceOpen?: boolean) => Promise<boolean>` |
| `focus`  | 聚焦该项触发器      | `() => void`                                |
| `el`     | 获取根节点 DOM 元素 | `() => HTMLElement \| undefined`            |

### 完整类型定义

- [CollapseProps](../api/Collapse/interfaces/CollapseProps.md)
- [CollapseEmits](../api/Collapse/interfaces/CollapseEmits.md)
- [CollapseSlots](../api/Collapse/interfaces/CollapseSlots.md)
- [CollapseExpose](../api/Collapse/interfaces/CollapseExpose.md)
- [CollapseItemProps](../api/Collapse/interfaces/CollapseItemProps.md)
- [CollapseItemEmits](../api/Collapse/interfaces/CollapseItemEmits.md)
- [CollapseItemSlots](../api/Collapse/interfaces/CollapseItemSlots.md)
- [CollapseItemExpose](../api/Collapse/interfaces/CollapseItemExpose.md)
