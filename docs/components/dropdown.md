# Dropdown 下拉菜单

基于 [Popup](./popup.md) 的操作指令菜单，支持语义变体、四档尺寸、分组与复选/单选项、链接多态、键盘导航与焦点管理、多插槽扩展、`asChild` 无包裹透传以及 `PlDropdownGroup` 互斥菜单组。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法

通过 `options` 配置菜单项，支持前置图标、快捷键提示、禁用项、分割线以及危险操作（`variant: 'destructive'`），点击或键盘激活后触发 `command` 事件。

:::demo

../demo/dropdown/demo-basic.vue

:::

## 触发方式与弹出方向

通过 `trigger` 选择 `click`（默认）、`hover`、`focus` 或组合数组，配合 `placement` 与 `show-arrow` 调整弹出位置与指示箭头。

:::demo

../demo/dropdown/demo-trigger.vue

:::

## 外观变体

通过 `variant` 切换菜单外观：`default`（默认浮层样式）、`secondary`（次要浅底）、`inverted`（深色反色）、`outline`（描边样式）。

:::demo

../demo/dropdown/demo-variants.vue

:::

## 尺寸与宽度

支持 `xs`、`small`、`default`、`large` 四档尺寸，也可开启 `match-trigger-width` 使菜单宽度与触发器保持一致，或通过 `width` / `min-width` / `max-height` 控制面板尺寸。

:::demo

../demo/dropdown/demo-sizes.vue

:::

## 分组、勾选与链接项

`options` 支持普通选项与分组对象混排；通过 `type: 'checkbox' | 'radio'` 与 `checked` 呈现可勾选菜单项（`Space` 切换复选项时保持菜单展开，`Enter` 切换并收起），传入 `href` 时自动渲染为原生 `<a>`（`target="_blank"` 时自动补齐 `rel="noopener noreferrer"`）。

:::demo

../demo/dropdown/demo-groups-checkable.vue

:::

## 自定义插槽

提供 `#header`、`#footer`、`#item`、`#prefix`、`#suffix`、`#empty`、`#loading` 插槽灵活扩展菜单结构，其中 `#header`、`#footer`、`#item`、`#prefix`、`#suffix` 均透传 `{ close }` 方法便于内联收起。

:::demo

../demo/dropdown/demo-slot.vue

:::

## 加载态、空状态与禁用态

传入 `loading` 可在异步拉取菜单数据时展示加载指示器并设置 `aria-busy="true"`（支持 `#loading` 自定义）；无选项时展示 `empty-text`（支持 `#empty` 自定义）；通过 `disabled` 可整体禁用菜单。

:::demo

../demo/dropdown/demo-loading-disabled.vue

:::

## 受控模式与保持展开

绑定 `v-model:visible` 并设置 `trigger="manual"` 可由外部状态或组件实例方法（`open` / `close` / `toggle`）完全控制显隐；设置 `hide-on-click="false"` 或单项 `keepOpen: true` 可在触发指令后保持菜单展开。

:::demo

../demo/dropdown/demo-controlled.vue

:::

## 子元素透传（`asChild`）

开启 `as-child` 后不会在触发器外层增加包裹 `<span>`，而是将交互事件与无障碍属性直接合并到唯一子元素上，适合与 [ButtonGroup](./button.md#按钮组) 组合构建分裂按钮。对于纯图标触发按钮，请提供 `aria-label`。

:::demo

../demo/dropdown/demo-as-child.vue

:::

## 下拉菜单组与互斥展开

使用 `PlDropdownGroup` 可为组内多个菜单统一配置 `variant`、`size`、`placement`、`show-arrow`、`hide-on-click` 等默认属性（子菜单显式传值时优先生效）；默认开启 `exclusive`，展开同组另一个菜单时自动收起当前展开的菜单。

:::demo

../demo/dropdown/demo-group.vue

:::

## 键盘导航与无障碍

- 触发器自动同步 `aria-haspopup="menu"`、`aria-expanded` 与 `aria-controls`；未传入 `aria-label` 时，菜单通过 `aria-labelledby` 自动关联触发器。
- 聚焦触发器后，按 `ArrowDown` / `Enter` / `Space` 展开并聚焦首项，按 `ArrowUp` 展开并聚焦末项；指针点击展开时焦点保留在触发器上，此时按 `ArrowDown` 即可进入菜单。
- 菜单内支持 `ArrowDown` / `ArrowUp` 循环移动（自动跳过禁用项）、`Home` / `End` 跳转首尾、输入首字母快速定位、`Escape` 收起并归还焦点、`Tab` 顺畅离开菜单而不锁焦。

## API

### Props

| 属性                          | 说明                                                                            | 类型                                                  | 默认值           |
| ----------------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------- | ---------------- |
| `visible` / `v-model:visible` | 是否显示下拉菜单（受控模式）；未传时为非受控                                    | `boolean`                                             | —                |
| `options`                     | 菜单项配置，支持普通选项与分组选项混排                                          | `DropdownOptionItem[]`                                | `[]`             |
| `variant`                     | 菜单外观变体（在 `PlDropdownGroup` 内可继承）                                   | `'default' \| 'secondary' \| 'inverted' \| 'outline'` | `'default'`      |
| `size`                        | 菜单尺寸（在 `PlDropdownGroup` 内可继承）                                       | `'xs' \| 'small' \| 'default' \| 'large'`             | `'default'`      |
| `trigger`                     | 触发方式，可传数组组合（在 `PlDropdownGroup` 内可继承）                         | `DropdownTrigger \| DropdownTrigger[]`                | `'click'`        |
| `placement`                   | 弹出位置（在 `PlDropdownGroup` 内可继承）                                       | `DropdownPlacement`                                   | `'bottom-start'` |
| `disabled`                    | 是否整体禁用（在 `PlDropdownGroup` 内可继承）                                   | `boolean`                                             | `false`          |
| `loading`                     | 是否处于加载状态（展示加载指示器、设置 `aria-busy="true"` 并阻止交互）          | `boolean`                                             | `false`          |
| `emptyText`                   | 菜单无选项时的空状态提示文案                                                    | `string`                                              | `'暂无数据'`     |
| `hideOnClick`                 | 点击菜单项后是否自动收起菜单（在 `PlDropdownGroup` 内可继承）                   | `boolean`                                             | `true`           |
| `showArrow`                   | 是否显示指示箭头（在 `PlDropdownGroup` 内可继承）                               | `boolean`                                             | `false`          |
| `width`                       | 菜单宽度（数字按 `px` 处理；在 `PlDropdownGroup` 内可继承）                     | `number \| string`                                    | —                |
| `minWidth`                    | 菜单最小宽度（数字按 `px` 处理；在 `PlDropdownGroup` 内可继承）                 | `number \| string`                                    | —                |
| `maxHeight`                   | 菜单列表最大高度，超出时滚动（数字按 `px` 处理；在 `PlDropdownGroup` 内可继承） | `number \| string`                                    | —                |
| `matchTriggerWidth`           | 菜单宽度是否与触发器一致（在 `PlDropdownGroup` 内可继承）                       | `boolean`                                             | `false`          |
| `offset`                      | 与触发器的间距（px）；未传时有箭头默认 `8`，无箭头默认 `4`                      | `number`                                              | —                |
| `flip`                        | 触及视口边界时是否自动翻转                                                      | `boolean`                                             | `true`           |
| `teleported`                  | 是否将菜单浮层插入到 `body`                                                     | `boolean`                                             | `true`           |
| `destroyOnClose`              | 关闭时是否销毁菜单 DOM                                                          | `boolean`                                             | `false`          |
| `openDelay`                   | hover / focus 打开延迟（ms，在 `PlDropdownGroup` 内可继承）                     | `number`                                              | `0`              |
| `closeDelay`                  | hover 关闭延迟（ms，在 `PlDropdownGroup` 内可继承）                             | `number`                                              | `150`            |
| `closeOnClickOutside`         | 点击外部区域时是否关闭（仅 `click` 触发；在 `PlDropdownGroup` 内可继承）        | `boolean`                                             | `true`           |
| `closeOnEscape`               | 按 `Escape` 键时是否关闭（非 `manual`；在 `PlDropdownGroup` 内可继承）          | `boolean`                                             | `true`           |
| `returnFocus`                 | 通过键盘或指令关闭时是否归还焦点至触发器                                        | `boolean`                                             | `true`           |
| `ariaLabel`                   | 菜单容器无障碍标签（未传时自动关联触发器）                                      | `string`                                              | —                |
| `asChild`                     | 移除触发器外层包裹元素，将交互与无障碍属性直接合并到唯一子元素上                | `boolean`                                             | `false`          |
| `zIndex`                      | 自定义层级；未传时按浮层默认层级自动递增                                        | `number`                                              | —                |

### DropdownOption

| 字段          | 说明                                                               | 类型                                                                          | 默认值      |
| ------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------- | ----------- |
| `label`       | 菜单项展示文本                                                     | `string`                                                                      | —           |
| `value`       | 选中时透传给 `command` 的指令值                                    | `string \| number`                                                            | —           |
| `disabled`    | 是否禁用该项                                                       | `boolean`                                                                     | `false`     |
| `divided`     | 是否在该项上方显示分割线                                           | `boolean`                                                                     | `false`     |
| `variant`     | 菜单项语义色调                                                     | `'default' \| 'destructive' \| 'primary' \| 'success' \| 'warning' \| 'info'` | `'default'` |
| `icon`        | 前置图标名称（对应 `PlIcon` 已注册图标）                           | `string`                                                                      | —           |
| `shortcut`    | 右侧快捷键提示文本                                                 | `string`                                                                      | —           |
| `description` | 辅助描述文本                                                       | `string`                                                                      | —           |
| `type`        | 菜单项交互类型                                                     | `'item' \| 'checkbox' \| 'radio'`                                             | `'item'`    |
| `checked`     | 复选 / 单选项的勾选状态                                            | `boolean`                                                                     | `false`     |
| `href`        | 链接地址；传入时自动渲染为原生 `<a>`（禁用时省略 `href`）          | `string`                                                                      | —           |
| `target`      | 链接打开方式；为 `'_blank'` 时自动补齐 `rel="noopener noreferrer"` | `string`                                                                      | —           |
| `rel`         | 链接 `rel` 属性                                                    | `string`                                                                      | —           |
| `keepOpen`    | 点击该项后是否保持菜单展开（优先级高于 `hideOnClick`）             | `boolean`                                                                     | —           |

### DropdownOptionGroup

| 字段       | 说明                       | 类型               | 默认值  |
| ---------- | -------------------------- | ------------------ | ------- |
| `label`    | 分组标题                   | `string`           | —       |
| `options`  | 分组内的菜单项列表         | `DropdownOption[]` | —       |
| `disabled` | 是否禁用该分组内的全部选项 | `boolean`          | `false` |
| `divided`  | 是否在该分组上方显示分割线 | `boolean`          | `false` |

### Events

| 事件名           | 说明                          | 参数                                                |
| ---------------- | ----------------------------- | --------------------------------------------------- |
| `command`        | 点击或键盘激活菜单项时触发    | `(value: string \| number, option: DropdownOption)` |
| `update:visible` | 显示状态变化时触发（v-model） | `(visible: boolean)`                                |
| `visible-change` | 菜单展开或收起时触发          | `(visible: boolean)`                                |
| `after-enter`    | 入场动画结束后触发            | —                                                   |
| `after-leave`    | 离场动画结束后触发            | —                                                   |

### Slots

| 插槽名    | 说明                                        | 作用域参数                                                         |
| --------- | ------------------------------------------- | ------------------------------------------------------------------ |
| `default` | 触发下拉菜单的元素                          | —                                                                  |
| `header`  | 菜单顶部自定义区域                          | `{ close: () => void }`                                            |
| `footer`  | 菜单底部自定义区域                          | `{ close: () => void }`                                            |
| `item`    | 自定义菜单项主体内容                        | `{ option: DropdownOption, disabled: boolean, close: () => void }` |
| `prefix`  | 自定义菜单项前置内容（替代默认图标/勾选位） | `{ option: DropdownOption, disabled: boolean, close: () => void }` |
| `suffix`  | 自定义菜单项后置内容（替代默认快捷键位）    | `{ option: DropdownOption, disabled: boolean, close: () => void }` |
| `empty`   | 自定义空状态内容                            | —                                                                  |
| `loading` | 自定义加载指示器                            | —                                                                  |

### Expose

| 方法名           | 说明                     | 类型         |
| ---------------- | ------------------------ | ------------ |
| `open`           | 手动展开下拉菜单         | `() => void` |
| `close`          | 手动收起下拉菜单         | `() => void` |
| `toggle`         | 手动切换下拉菜单显示状态 | `() => void` |
| `updatePosition` | 手动重新计算下拉菜单位置 | `() => void` |

### DropdownGroup Props

| 属性                  | 说明                                                             | 类型                                                  | 默认值 |
| --------------------- | ---------------------------------------------------------------- | ----------------------------------------------------- | ------ |
| `variant`             | 统一设置组内菜单外观变体（子菜单显式设置时以子菜单为准）         | `'default' \| 'secondary' \| 'inverted' \| 'outline'` | —      |
| `size`                | 统一设置组内菜单尺寸（子菜单显式设置时以子菜单为准）             | `'xs' \| 'small' \| 'default' \| 'large'`             | —      |
| `placement`           | 统一设置组内菜单弹出位置（子菜单显式设置时以子菜单为准）         | `DropdownPlacement`                                   | —      |
| `trigger`             | 统一设置组内菜单触发方式（子菜单显式设置时以子菜单为准）         | `DropdownTrigger \| DropdownTrigger[]`                | —      |
| `disabled`            | 统一禁用组内菜单（子菜单显式设置时以子菜单为准）                 | `boolean`                                             | —      |
| `showArrow`           | 统一设置组内菜单是否显示箭头（子菜单显式设置时以子菜单为准）     | `boolean`                                             | —      |
| `hideOnClick`         | 统一设置点击菜单项后是否收起（子菜单显式设置时以子菜单为准）     | `boolean`                                             | —      |
| `openDelay`           | 统一设置组内菜单打开延迟（ms，子菜单显式设置时以子菜单为准）     | `number`                                              | —      |
| `closeDelay`          | 统一设置组内菜单关闭延迟（ms，子菜单显式设置时以子菜单为准）     | `number`                                              | —      |
| `closeOnClickOutside` | 统一设置点击外部区域是否关闭（子菜单显式设置时以子菜单为准）     | `boolean`                                             | —      |
| `closeOnEscape`       | 统一设置按 `Escape` 键是否关闭（子菜单显式设置时以子菜单为准）   | `boolean`                                             | —      |
| `width`               | 统一设置组内菜单宽度（子菜单显式设置时以子菜单为准）             | `number \| string`                                    | —      |
| `minWidth`            | 统一设置组内菜单最小宽度（子菜单显式设置时以子菜单为准）         | `number \| string`                                    | —      |
| `maxHeight`           | 统一设置组内菜单最大高度（子菜单显式设置时以子菜单为准）         | `number \| string`                                    | —      |
| `matchTriggerWidth`   | 统一设置菜单宽度是否与触发器一致（子菜单显式设置时以子菜单为准） | `boolean`                                             | —      |
| `exclusive`           | 是否互斥展开（打开同组另一个菜单时自动关闭当前展开的菜单）       | `boolean`                                             | `true` |

### DropdownGroup Slots

| 插槽名    | 说明     |
| --------- | -------- |
| `default` | 组内内容 |

### 完整类型定义

- [DropdownProps](../api/Dropdown/interfaces/DropdownProps.md)
- [DropdownOption](../api/Dropdown/interfaces/DropdownOption.md)
- [DropdownOptionGroup](../api/Dropdown/interfaces/DropdownOptionGroup.md)
- [DropdownEmits](../api/Dropdown/interfaces/DropdownEmits.md)
- [DropdownSlots](../api/Dropdown/interfaces/DropdownSlots.md)
- [DropdownSlotScope](../api/Dropdown/interfaces/DropdownSlotScope.md)
- [DropdownItemSlotScope](../api/Dropdown/interfaces/DropdownItemSlotScope.md)
- [DropdownExpose](../api/Dropdown/interfaces/DropdownExpose.md)
- [DropdownGroupProps](../api/Dropdown/interfaces/DropdownGroupProps.md)
- [DropdownGroupSlots](../api/Dropdown/interfaces/DropdownGroupSlots.md)
