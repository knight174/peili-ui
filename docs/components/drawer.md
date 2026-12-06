# Drawer 抽屉

基于 [Overlay](./overlay.md) 的侧滑抽屉组件，支持四方向滑入滑出、多语义变体、预设与自定义尺寸、富插槽、加载态与关闭前拦截、无障碍焦点管理、`#trigger` / `asChild` 透传、非模态模式及 `PlDrawerGroup` 抽屉组。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

## 滑出方向

通过 `direction` 支持 `rtl`（右侧，默认）、`ltr`（左侧）、`ttb`（顶部）、`btt`（底部）四个方向；`title` 与 `description` 自动关联无障碍标题与描述，`#footer` 透传 `{ close }` 作用域方法，`close` 事件会回传关闭原因。

:::demo

../demo/drawer/demo-direction.vue

:::

## 外观变体与破坏性确认

通过 `variant` 切换语义外观：`default`、`secondary`、`primary`、`destructive`、`success`、`warning`、`info`，可搭配 `#prefix` 放置语义图标；破坏性确认抽屉建议设置 `role="alertdialog"` 并在安全操作按钮上添加 `autofocus`。

:::demo

../demo/drawer/demo-variants.vue

:::

## 尺寸、分割线与全屏

`size` 支持 `xs`、`small`、`default`、`large` 四档预设尺寸，也支持直接传入数字（按 `px` 处理）或 CSS 长度/百分比值并配合 `max-size` 限制上限；提供 `divider` 控制头尾分割线以及 `fullscreen` 全屏模式。

:::demo

../demo/drawer/demo-sizes.vue

:::

## 自定义插槽、表单面板与防误关

通过 `#prefix`、`#header`、`#suffix`、`#footer` 定制完整结构，配合 `as="form"` 可直接将抽屉面板渲染为原生表单；设置 `:close-on-click-modal="false"` 避免编辑途中误点遮罩丢失内容。

:::demo

../demo/drawer/demo-custom.vue

:::

## 加载态与关闭前拦截

传入 `loading` 可展示加载指示器、设置 `aria-busy="true"` 并在加载期间阻止遮罩、Escape 键与关闭按钮误关（支持 `#loading` 插槽自定义）；通过 `before-close` 可在关闭前执行同步或异步拦截校验。

:::demo

../demo/drawer/demo-loading-guard.vue

:::

## 触发器插槽与子元素透传（`asChild`）

使用 `#trigger` 插槽可在非受控模式下直接声明触发元素；开启 `as-child` 后不会额外包裹 `<span>`，而是将点击交互与 `aria-haspopup` / `aria-expanded` / `aria-controls` 直接合并到唯一子元素上，适合与 [ButtonGroup](./button.md#按钮组) 组合使用。纯图标触发按钮请务必提供 `aria-label`；无可见标题的抽屉也请提供 `aria-label`。

:::demo

../demo/drawer/demo-trigger-as-child.vue

:::

## 抽屉组与非模态模式

使用 `PlDrawerGroup` 可为组内多个抽屉统一配置 `direction`、`variant`、`size`、`divider`、`close-on-click-modal` 等默认值（子项显式传值时优先），开启 `exclusive` 可让同组抽屉互斥展开；将 `modal` 设为 `false` 可渲染不遮挡页面且允许继续操作背景的非模态抽屉。

:::demo

../demo/drawer/demo-group.vue

:::

## API

### Props

| 属性                     | 说明                                                                | 类型                                                                                         | 默认值      |
| ------------------------ | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------- |
| `modelValue` / `v-model` | 是否显示（受控模式）；未传时为非受控模式                            | `boolean`                                                                                    | —           |
| `title`                  | 标题文本（未提供 `#header` 时使用，渲染为 `<h2>` 并绑定无障碍名称） | `string`                                                                                     | `''`        |
| `description`            | 标题下方说明文本（自动通过 `aria-describedby` 关联）                | `string`                                                                                     | `''`        |
| `direction`              | 滑出方向（在 `PlDrawerGroup` 内可继承）                             | `'rtl' \| 'ltr' \| 'ttb' \| 'btt'`                                                           | `'rtl'`     |
| `variant`                | 语义外观变体（在 `PlDrawerGroup` 内可继承）                         | `'default' \| 'secondary' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | `'default'` |
| `size`                   | 面板尺寸：预设档位或自定义宽度/高度（数字按 `px` 处理；组内可继承） | `'xs' \| 'small' \| 'default' \| 'large' \| number \| string`                                | `'default'` |
| `maxSize`                | 自定义最大尺寸（数字按 `px` 处理；组内可继承）                      | `number \| string`                                                                           | —           |
| `fullscreen`             | 是否全屏显示（组内可继承）                                          | `boolean`                                                                                    | `false`     |
| `divider`                | 是否显示头部与底部分割线（组内可继承）                              | `boolean`                                                                                    | `true`      |
| `modal`                  | 是否作为模态抽屉（遮罩、锁滚动与焦点陷阱；设为 `false` 为非模态）   | `boolean`                                                                                    | `true`      |
| `lockScroll`             | 模态打开时是否锁定页面滚动（组内可继承）                            | `boolean`                                                                                    | `true`      |
| `closeOnClickModal`      | 点击遮罩层是否关闭（内置拖拽防误关；组内可继承）                    | `boolean`                                                                                    | `true`      |
| `closeOnPressEscape`     | 按 `Escape` 键是否关闭（组内可继承）                                | `boolean`                                                                                    | `true`      |
| `showClose`              | 是否显示右上角关闭按钮（组内可继承）                                | `boolean`                                                                                    | `true`      |
| `closeLabel`             | 关闭按钮的无障碍名称（`aria-label`）                                | `string`                                                                                     | `'关闭'`    |
| `destroyOnClose`         | 关闭时是否销毁抽屉内容（组内可继承）                                | `boolean`                                                                                    | `false`     |
| `teleported`             | 是否将抽屉插入到 `body`（组内可继承）                               | `boolean`                                                                                    | `true`      |
| `loading`                | 加载中状态（展示加载指示器、`aria-busy="true"` 并阻止误关）         | `boolean`                                                                                    | `false`     |
| `disabled`               | 是否禁用触发打开（配合 `#trigger` 使用；组内可继承）                | `boolean`                                                                                    | `false`     |
| `beforeClose`            | 关闭前拦截钩子，返回 `false` 或 `Promise<false>` 可阻止关闭         | `(reason: DrawerCloseReason) => boolean \| void \| Promise<boolean \| void>`                 | —           |
| `role`                   | 面板 ARIA 角色（破坏性确认推荐 `'alertdialog'`）                    | `'dialog' \| 'alertdialog'`                                                                  | `'dialog'`  |
| `ariaLabel`              | 无可见标题时的无障碍名称                                            | `string`                                                                                     | —           |
| `autoFocus`              | 打开时是否自动聚焦内部元素（优先 `[autofocus]` 与主体首个控件）     | `boolean`                                                                                    | `true`      |
| `returnFocus`            | 关闭时是否将焦点归还至打开前的触发元素                              | `boolean`                                                                                    | `true`      |
| `as`                     | 面板渲染的标签名或组件（如 `'div'`、`'form'`、`'nav'`、`'aside'`）  | `string \| Component`                                                                        | `'div'`     |
| `asChild`                | 移除 `#trigger` 外层包裹，将点击与 ARIA 属性直接合并到唯一子元素    | `boolean`                                                                                    | `false`     |
| `zIndex`                 | 自定义层级；未传时按 overlay 语义底自动递增                         | `number`                                                                                     | —           |

### Events

| 事件名              | 说明               | 参数                                                          |
| ------------------- | ------------------ | ------------------------------------------------------------- |
| `update:modelValue` | 显示状态变化时触发 | `(visible: boolean)`                                          |
| `open`              | 抽屉打开时触发     | —                                                             |
| `close`             | 抽屉关闭时触发     | `(reason: 'close-button' \| 'modal' \| 'escape' \| 'action')` |
| `after-enter`       | 入场动画结束后触发 | —                                                             |
| `after-leave`       | 离场动画结束后触发 | —                                                             |

### Slots

| 插槽名    | 说明                                            | 作用域参数                               |
| --------- | ----------------------------------------------- | ---------------------------------------- |
| `default` | 抽屉主体内容                                    | `{ close: () => void }`                  |
| `trigger` | 可选触发器元素（点击可打开，支持 `asChild`）    | —                                        |
| `header`  | 自定义头部内容（覆盖 `title` 与 `description`） | `{ close: () => void; titleId: string }` |
| `prefix`  | 标题前置图标或状态标识区域                      | —                                        |
| `suffix`  | 标题区后置附加区域（位于关闭按钮之前）          | `{ close: () => void }`                  |
| `footer`  | 底部操作区内容                                  | `{ close: () => void }`                  |
| `loading` | 自定义加载指示器                                | —                                        |

### Expose

| 方法名   | 说明         | 类型         |
| -------- | ------------ | ------------ |
| `open`   | 打开抽屉     | `() => void` |
| `close`  | 关闭抽屉     | `() => void` |
| `toggle` | 切换抽屉显隐 | `() => void` |

### DrawerGroup Props

| 属性                 | 说明                                                     | 类型                                                                                         | 默认值  |
| -------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------- |
| `direction`          | 统一设置组内抽屉滑出方向（子项显式设置时优先）           | `'rtl' \| 'ltr' \| 'ttb' \| 'btt'`                                                           | —       |
| `variant`            | 统一设置组内抽屉外观变体（子项显式设置时优先）           | `'default' \| 'secondary' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | —       |
| `size`               | 统一设置组内抽屉尺寸（子项显式设置时优先）               | `'xs' \| 'small' \| 'default' \| 'large' \| number \| string`                                | —       |
| `maxSize`            | 统一设置组内抽屉最大尺寸（子项显式设置时优先）           | `number \| string`                                                                           | —       |
| `fullscreen`         | 统一设置组内抽屉是否全屏显示（子项显式设置时优先）       | `boolean`                                                                                    | —       |
| `divider`            | 统一设置组内抽屉是否显示分割线（子项显式设置时优先）     | `boolean`                                                                                    | —       |
| `modal`              | 统一设置组内抽屉是否为模态抽屉（子项显式设置时优先）     | `boolean`                                                                                    | —       |
| `lockScroll`         | 统一设置组内抽屉是否锁定页面滚动（子项显式设置时优先）   | `boolean`                                                                                    | —       |
| `closeOnClickModal`  | 统一设置点击遮罩时是否关闭（子项显式设置时优先）         | `boolean`                                                                                    | —       |
| `closeOnPressEscape` | 统一设置按 `Escape` 键时是否关闭（子项显式设置时优先）   | `boolean`                                                                                    | —       |
| `showClose`          | 统一设置是否显示关闭按钮（子项显式设置时优先）           | `boolean`                                                                                    | —       |
| `destroyOnClose`     | 统一设置关闭时是否销毁内容（子项显式设置时优先）         | `boolean`                                                                                    | —       |
| `teleported`         | 统一设置是否插入到 `body`（子项显式设置时优先）          | `boolean`                                                                                    | —       |
| `disabled`           | 统一禁用组内抽屉的触发打开（子项显式设置时优先）         | `boolean`                                                                                    | —       |
| `exclusive`          | 是否互斥打开（打开同组另一抽屉时自动关闭当前打开的抽屉） | `boolean`                                                                                    | `false` |

### DrawerGroup Slots

| 插槽名    | 说明     |
| --------- | -------- |
| `default` | 组内内容 |

### 完整类型定义

- [DrawerProps](../api/Drawer/interfaces/DrawerProps.md)
- [DrawerEmits](../api/Drawer/interfaces/DrawerEmits.md)
- [DrawerSlots](../api/Drawer/interfaces/DrawerSlots.md)
- [DrawerSlotScope](../api/Drawer/interfaces/DrawerSlotScope.md)
- [DrawerHeaderSlotScope](../api/Drawer/interfaces/DrawerHeaderSlotScope.md)
- [DrawerExpose](../api/Drawer/interfaces/DrawerExpose.md)
- [DrawerGroupProps](../api/Drawer/interfaces/DrawerGroupProps.md)
- [DrawerGroupSlots](../api/Drawer/interfaces/DrawerGroupSlots.md)
