# Popover 气泡卡片

基于 [Popup](./popup.md) 的可交互气泡浮层，支持多语义变体、四档尺寸、标题/前后缀/底部插槽、关闭按钮、异步加载态、受控与焦点管理、`asChild` 无包裹透传及 `PlPopoverGroup` 互斥卡片组。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 基础用法与触发方式

通过 `title`、`content` 配置基础文案，使用 `trigger` 选择 `click`（默认）、`hover`、`focus` 或组合数组，按 `Escape` 键或点击外部区域可随时收起。

:::demo

../demo/popover/demo-basic.vue

:::

## 弹出方向

通过 `placement` 指定 12 个方向（`top` / `bottom` / `left` / `right` 及 `-start` / `-end`），默认为 `bottom`，触及视口边界时自动翻转。

:::demo

../demo/popover/demo-placement.vue

:::

## 外观变体

通过 `variant` 切换语义外观：`default`（标准浮层表面）、`secondary`（柔和次要表面）、`inverted`（高对比反色引导）、`primary`、`destructive`、`success`、`warning`、`info`。

:::demo

../demo/popover/demo-variants.vue

:::

## 尺寸与箭头

支持 `xs`、`small`、`default`、`large` 四档尺寸，可通过 `width` / `max-width` 调整卡片宽度，或设置 `show-arrow="false"` 隐藏指示箭头。

:::demo

../demo/popover/demo-sizes.vue

:::

## 自定义插槽与关闭操作

提供 `#prefix`、`#title`、`#suffix`、`#content`、`#footer` 插槽自由组装富内容卡片；`#title`、`#suffix`、`#content`、`#footer` 均透传 `{ close }` 作用域方法以便内联关闭，也可通过 `show-close` 显示右上角关闭按钮（关闭后自动将焦点归还触发器）。

:::demo

../demo/popover/demo-slot.vue

:::

## 受控模式与焦点管理

绑定 `v-model:visible` 并设置 `trigger="manual"` 可完全由外部或组件实例方法（`open` / `close` / `toggle`）控制显隐；表单类卡片可开启 `auto-focus` 自动聚焦首个可交互控件，并配合 `close-on-click-outside="false"` 防止误触外部丢失输入。

:::demo

../demo/popover/demo-controlled.vue

:::

## 加载态与禁用态

传入 `loading` 可在异步获取详情时展示内置加载动画并设置 `aria-busy="true"`（支持 `#loading` 插槽自定义）；通过 `disabled` 可禁用展开。

:::demo

../demo/popover/demo-loading-disabled.vue

:::

## 子元素透传（`asChild`）

开启 `as-child` 后不会在触发器外层增加包裹 `<span>`，而是将交互监听与无障碍属性直接合并到唯一子元素上，适合与 [ButtonGroup](./button.md#按钮组) 等依赖直接子元素的容器组合使用。对于纯图标按钮，请务必提供 `aria-label` 作为无障碍名称。

:::demo

../demo/popover/demo-as-child.vue

:::

## 气泡卡片组与互斥展开

使用 `PlPopoverGroup` 可为组内多个卡片统一配置 `variant`、`size`、`placement`、`show-close`、`width` 等默认属性（子卡片显式传值时优先生效）；默认开启 `exclusive`，打开同组其他卡片时自动关闭上一个已展开的卡片。

:::demo

../demo/popover/demo-group.vue

:::

## API

### Props

| 属性                          | 说明                                                                      | 类型                                                                                                       | 默认值      |
| ----------------------------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ----------- |
| `visible` / `v-model:visible` | 是否显示气泡卡片（受控模式）；未传时为非受控                              | `boolean`                                                                                                  | —           |
| `title`                       | 标题文本（未提供 `#title` 插槽时使用）                                    | `string`                                                                                                   | `''`        |
| `content`                     | 内容文本（未提供 `#content` 插槽时使用）                                  | `string`                                                                                                   | `''`        |
| `variant`                     | 外观变体（在 `PlPopoverGroup` 内可继承）                                  | `'default' \| 'secondary' \| 'inverted' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | `'default'` |
| `size`                        | 尺寸（在 `PlPopoverGroup` 内可继承）                                      | `'xs' \| 'small' \| 'default' \| 'large'`                                                                  | `'default'` |
| `trigger`                     | 触发方式，可传数组组合（在 `PlPopoverGroup` 内可继承）                    | `PopoverTrigger \| PopoverTrigger[]`                                                                       | `'click'`   |
| `placement`                   | 弹出位置（在 `PlPopoverGroup` 内可继承）                                  | `PopoverPlacement`                                                                                         | `'bottom'`  |
| `disabled`                    | 是否禁用（在 `PlPopoverGroup` 内可继承）                                  | `boolean`                                                                                                  | `false`     |
| `loading`                     | 是否处于加载状态（展示加载指示器并设置 `aria-busy="true"`）               | `boolean`                                                                                                  | `false`     |
| `width`                       | 气泡宽度（数字按 `px` 处理，支持 `'auto'`；在 `PlPopoverGroup` 内可继承） | `number \| string`                                                                                         | `240`       |
| `maxWidth`                    | 气泡最大宽度（数字按 `px` 处理；在 `PlPopoverGroup` 内可继承）            | `number \| string`                                                                                         | —           |
| `showArrow`                   | 是否显示指示箭头（在 `PlPopoverGroup` 内可继承）                          | `boolean`                                                                                                  | `true`      |
| `showClose`                   | 是否在右上角显示关闭按钮（在 `PlPopoverGroup` 内可继承）                  | `boolean`                                                                                                  | `false`     |
| `closeLabel`                  | 关闭按钮的无障碍名称（`aria-label`）                                      | `string`                                                                                                   | `'关闭'`    |
| `offset`                      | 与触发器的间距（px）                                                      | `number`                                                                                                   | `8`         |
| `flip`                        | 触及视口边界时是否自动翻转                                                | `boolean`                                                                                                  | `true`      |
| `teleported`                  | 是否将气泡层插入到 `body`                                                 | `boolean`                                                                                                  | `true`      |
| `destroyOnClose`              | 关闭时是否销毁气泡内容                                                    | `boolean`                                                                                                  | `false`     |
| `openDelay`                   | hover / focus 打开延迟（ms，在 `PlPopoverGroup` 内可继承）                | `number`                                                                                                   | `0`         |
| `closeDelay`                  | hover 关闭延迟（ms，在 `PlPopoverGroup` 内可继承）                        | `number`                                                                                                   | `150`       |
| `interactive`                 | 指针移入内容区时是否保持展开（在 `PlPopoverGroup` 内可继承）              | `boolean`                                                                                                  | `true`      |
| `closeOnClickOutside`         | 点击外部区域时是否关闭（仅 `click` 触发；在 `PlPopoverGroup` 内可继承）   | `boolean`                                                                                                  | `true`      |
| `closeOnEscape`               | 按 `Escape` 键时是否关闭（非 `manual`；在 `PlPopoverGroup` 内可继承）     | `boolean`                                                                                                  | `true`      |
| `autoFocus`                   | 打开时是否自动将焦点移入卡片内首个可聚焦元素                              | `boolean`                                                                                                  | `false`     |
| `returnFocus`                 | 焦点位于卡片内因关闭而丢失时是否归还焦点至触发器                          | `boolean`                                                                                                  | `true`      |
| `role`                        | 面板 ARIA 角色；为 `'dialog'` 时同步触发器 `aria-haspopup="dialog"`       | `'dialog' \| 'region' \| 'none'`                                                                           | `'dialog'`  |
| `ariaLabel`                   | 面板无障碍名称（无标题时推荐提供）                                        | `string`                                                                                                   | —           |
| `asChild`                     | 移除触发器外层包裹元素，将交互与无障碍属性直接合并到唯一子元素上          | `boolean`                                                                                                  | `false`     |
| `zIndex`                      | 自定义层级；未传时按 popup 语义底自动递增                                 | `number`                                                                                                   | —           |

### Events

| 事件名           | 说明                          | 参数                 |
| ---------------- | ----------------------------- | -------------------- |
| `update:visible` | 显示状态变化时触发（v-model） | `(visible: boolean)` |
| `visible-change` | 显示状态变化时触发            | `(visible: boolean)` |
| `after-enter`    | 入场动画结束后触发            | —                    |
| `after-leave`    | 离场动画结束后触发            | —                    |

### Slots

| 插槽名    | 说明                                        | 作用域参数              |
| --------- | ------------------------------------------- | ----------------------- |
| `default` | 触发气泡卡片的元素                          | —                       |
| `title`   | 自定义标题内容（优先级高于 `title` 属性）   | `{ close: () => void }` |
| `prefix`  | 标题或内容前置图标区域                      | —                       |
| `suffix`  | 标题区后置附加区域（位于关闭按钮之前）      | `{ close: () => void }` |
| `content` | 自定义主体内容（优先级高于 `content` 属性） | `{ close: () => void }` |
| `footer`  | 底部操作区域（如取消/确认按钮）             | `{ close: () => void }` |
| `loading` | 自定义加载指示器                            | —                       |

### Expose

| 方法名           | 说明                     | 类型         |
| ---------------- | ------------------------ | ------------ |
| `open`           | 手动打开气泡卡片         | `() => void` |
| `close`          | 手动关闭气泡卡片         | `() => void` |
| `toggle`         | 手动切换气泡卡片显示状态 | `() => void` |
| `updatePosition` | 手动重新计算气泡卡片位置 | `() => void` |

### PopoverGroup Props

| 属性                  | 说明                                                               | 类型                                                                                                       | 默认值 |
| --------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- | ------ |
| `variant`             | 统一设置组内卡片的外观变体（子卡片显式设置时以子卡片为准）         | `'default' \| 'secondary' \| 'inverted' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | —      |
| `size`                | 统一设置组内卡片的尺寸（子卡片显式设置时以子卡片为准）             | `'xs' \| 'small' \| 'default' \| 'large'`                                                                  | —      |
| `placement`           | 统一设置组内卡片的弹出位置（子卡片显式设置时以子卡片为准）         | `PopoverPlacement`                                                                                         | —      |
| `trigger`             | 统一设置组内卡片的触发方式（子卡片显式设置时以子卡片为准）         | `PopoverTrigger \| PopoverTrigger[]`                                                                       | —      |
| `disabled`            | 统一禁用组内卡片（子卡片显式设置时以子卡片为准）                   | `boolean`                                                                                                  | —      |
| `showArrow`           | 统一设置组内卡片是否显示箭头（子卡片显式设置时以子卡片为准）       | `boolean`                                                                                                  | —      |
| `showClose`           | 统一设置组内卡片是否显示关闭按钮（子卡片显式设置时以子卡片为准）   | `boolean`                                                                                                  | —      |
| `openDelay`           | 统一设置组内卡片的打开延迟（ms，子卡片显式设置时以子卡片为准）     | `number`                                                                                                   | —      |
| `closeDelay`          | 统一设置组内卡片的关闭延迟（ms，子卡片显式设置时以子卡片为准）     | `number`                                                                                                   | —      |
| `interactive`         | 统一设置指针移入内容区是否保持展开（子卡片显式设置时以子卡片为准） | `boolean`                                                                                                  | —      |
| `closeOnClickOutside` | 统一设置点击外部区域时是否关闭（子卡片显式设置时以子卡片为准）     | `boolean`                                                                                                  | —      |
| `closeOnEscape`       | 统一设置按 `Escape` 键时是否关闭（子卡片显式设置时以子卡片为准）   | `boolean`                                                                                                  | —      |
| `width`               | 统一设置组内卡片的宽度（子卡片显式设置时以子卡片为准）             | `number \| string`                                                                                         | —      |
| `maxWidth`            | 统一设置组内卡片的最大宽度（子卡片显式设置时以子卡片为准）         | `number \| string`                                                                                         | —      |
| `exclusive`           | 是否互斥展开（打开同组另一个卡片时自动关闭当前展开的卡片）         | `boolean`                                                                                                  | `true` |

### PopoverGroup Slots

| 插槽名    | 说明     |
| --------- | -------- |
| `default` | 组内内容 |

### 完整类型定义

- [PopoverProps](../api/Popover/interfaces/PopoverProps.md)
- [PopoverEmits](../api/Popover/interfaces/PopoverEmits.md)
- [PopoverSlots](../api/Popover/interfaces/PopoverSlots.md)
- [PopoverSlotScope](../api/Popover/interfaces/PopoverSlotScope.md)
- [PopoverExpose](../api/Popover/interfaces/PopoverExpose.md)
- [PopoverGroupProps](../api/Popover/interfaces/PopoverGroupProps.md)
- [PopoverGroupSlots](../api/Popover/interfaces/PopoverGroupSlots.md)
