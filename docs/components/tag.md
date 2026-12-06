# Tag 标签

用于分类标记、状态标识、属性展示、可移除条目与筛选切换；若需要在按钮或头像角落附着计数与小红点，请使用 [Badge 徽标](./badge.md)。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

支持默认标签、语义颜色、图标、胶囊圆角（`round`）与超长文本自动省略（`max-width`）。

:::demo

../demo/tag/demo-basic.vue

:::

## 语义变体与视觉风格

提供 8 种语义变体，并支持 `soft`（柔和浅底，默认）、`outline`（描边）与 `solid`（实色填充）三种视觉风格。

:::demo

../demo/tag/demo-variants.vue

:::

## 尺寸与状态

支持 `xs`、`small`、`default`、`large` 四档尺寸，以及 `loading`（自动设置 `aria-busy="true"` 并阻止交互）与 `disabled` 状态。

:::demo

../demo/tag/demo-sizes-states.vue

:::

## 可关闭与异步拦截

设置 `closable` 显示移除按钮，配合 `before-close` 可进行同步或异步拦截；返回 `Promise` 时自动进入加载态，返回 `false` 时阻止移除。

:::demo

../demo/tag/demo-closable.vue

:::

## 筛选切换、多态与标签组

在 `PlTagGroup` 上开启 `selectable` 并绑定 `v-model` 即可实现多选或单选筛选标签（原生 `<button>` + `aria-pressed` 语义）；传入 `href` 自动渲染为 `<a>`，支持 `as` 与 `asChild` 多态透传。

:::demo

../demo/tag/demo-checkable-polymorphic.vue

:::

## API

### PlTag Props

| 属性             | 说明                                                          | 类型                                                                                                       | 默认值       |
| ---------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------ |
| `variant`        | 语义外观变体（在 `PlTagGroup` 内可继承）                      | `'default' \| 'secondary' \| 'inverted' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | `'default'`  |
| `appearance`     | 视觉风格（在 `PlTagGroup` 内可继承）                          | `'soft' \| 'outline' \| 'solid'`                                                                           | `'soft'`     |
| `size`           | 尺寸（在 `PlTagGroup` 内可继承）                              | `'xs' \| 'small' \| 'default' \| 'large'`                                                                  | `'default'`  |
| `round`          | 是否胶囊圆角（在 `PlTagGroup` 内可继承）                      | `boolean`                                                                                                  | `false`      |
| `bordered`       | 是否显示边框（在 `PlTagGroup` 内可继承）                      | `boolean`                                                                                                  | `true`       |
| `closable`       | 是否可关闭（在 `PlTagGroup` 内可继承）                        | `boolean`                                                                                                  | `false`      |
| `visible`        | 受控显示状态（支持 `v-model:visible`）                        | `boolean`                                                                                                  | `undefined`  |
| `closeLabel`     | 关闭按钮的 `aria-label`                                       | `string`                                                                                                   | `'移除标签'` |
| `beforeClose`    | 关闭前拦截钩子，返回 `false` 阻止关闭                         | `() => boolean \| void \| Promise<boolean \| void>`                                                        | `undefined`  |
| `checkable`      | 是否支持点击选中切换                                          | `boolean`                                                                                                  | `false`      |
| `checked`        | 受控选中状态（支持 `v-model:checked`）                        | `boolean`                                                                                                  | `undefined`  |
| `defaultChecked` | 非受控初始选中状态                                            | `boolean`                                                                                                  | `false`      |
| `value`          | 选项值（配合 `PlTagGroup` 的 `selectable` 模式使用）          | `string \| number`                                                                                         | `undefined`  |
| `icon`           | 前置 `PlIcon` 图标名称                                        | `string`                                                                                                   | `undefined`  |
| `maxWidth`       | 内容最大宽度，超出单行省略                                    | `string \| number`                                                                                         | `undefined`  |
| `disabled`       | 是否禁用（在 `PlTagGroup` 内可继承）                          | `boolean`                                                                                                  | `false`      |
| `loading`        | 是否加载中（设置 `aria-busy` 并阻止交互）                     | `boolean`                                                                                                  | `false`      |
| `as`             | 自定义根节点标签或组件                                        | `string \| Component`                                                                                      | `undefined`  |
| `asChild`        | 透传属性与事件到默认插槽唯一子元素                            | `boolean`                                                                                                  | `false`      |
| `href`           | 跳转地址；传入时渲染为 `<a>`                                  | `string`                                                                                                   | `undefined`  |
| `target`         | 链接打开方式；`_blank` 时自动补充 `rel="noopener noreferrer"` | `string`                                                                                                   | `undefined`  |
| `rel`            | 链接关系属性                                                  | `string`                                                                                                   | `undefined`  |

### PlTag Events

| 事件名           | 说明               | 参数                   |
| ---------------- | ------------------ | ---------------------- |
| `update:visible` | 更新可见状态       | `(value: boolean)`     |
| `update:checked` | 更新选中状态       | `(value: boolean)`     |
| `change`         | 选中状态切换时触发 | `(checked: boolean)`   |
| `close`          | 关闭完成时触发     | `(event?: MouseEvent)` |
| `click`          | 点击标签时触发     | `(event: MouseEvent)`  |

### PlTag Slots

| 插槽名       | 说明               |
| ------------ | ------------------ |
| `default`    | 标签主体内容       |
| `prefix`     | 前置内容           |
| `icon`       | 自定义前置图标     |
| `suffix`     | 后置内容           |
| `loading`    | 自定义加载指示器   |
| `close-icon` | 自定义关闭按钮图标 |

### PlTag Expose

| 方法名   | 说明                | 类型                             |
| -------- | ------------------- | -------------------------------- |
| `el`     | 获取根节点 DOM 元素 | `() => HTMLElement \| undefined` |
| `close`  | 主动触发关闭流程    | `() => Promise<boolean>`         |
| `toggle` | 主动切换选中状态    | `() => void`                     |

### PlTagGroup Props

| 属性                     | 说明                            | 类型                                                                                                       | 默认值      |
| ------------------------ | ------------------------------- | ---------------------------------------------------------------------------------------------------------- | ----------- |
| `modelValue` / `v-model` | 组级选中值（`selectable` 生效） | `TagValue \| TagValue[] \| undefined`                                                                      | `undefined` |
| `selectable`             | 开启组级筛选选中联动            | `boolean`                                                                                                  | `false`     |
| `multiple`               | 筛选模式是否允许多选            | `boolean`                                                                                                  | `true`      |
| `variant`                | 统一设置子标签语义变体          | `'default' \| 'secondary' \| 'inverted' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | `undefined` |
| `appearance`             | 统一设置子标签视觉风格          | `'soft' \| 'outline' \| 'solid'`                                                                           | `undefined` |
| `size`                   | 统一设置子标签尺寸              | `'xs' \| 'small' \| 'default' \| 'large'`                                                                  | `undefined` |
| `round`                  | 统一设置子标签胶囊圆角          | `boolean`                                                                                                  | `undefined` |
| `bordered`               | 统一设置子标签边框              | `boolean`                                                                                                  | `undefined` |
| `closable`               | 统一设置子标签可关闭            | `boolean`                                                                                                  | `undefined` |
| `disabled`               | 统一禁用子标签                  | `boolean`                                                                                                  | `false`     |
| `wrap`                   | 是否允许换行                    | `boolean`                                                                                                  | `true`      |
| `ariaLabel`              | 组容器的 `aria-label`           | `string`                                                                                                   | `undefined` |

### 完整类型定义

- [TagProps](../api/Tag/interfaces/TagProps.md)
- [TagEmits](../api/Tag/interfaces/TagEmits.md)
- [TagSlots](../api/Tag/interfaces/TagSlots.md)
- [TagExpose](../api/Tag/interfaces/TagExpose.md)
- [TagGroupProps](../api/Tag/interfaces/TagGroupProps.md)
- [TagGroupEmits](../api/Tag/interfaces/TagGroupEmits.md)
- [TagGroupSlots](../api/Tag/interfaces/TagGroupSlots.md)
