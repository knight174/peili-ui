# Toast 轻提示

用于展示非阻塞、轻量级的状态与操作结果通知，支持命令式调用（`toast` / `useToast`）与声明式组件（`PlToast` / `PlToaster`）两种使用方式。基于原生 Top Layer `popover="manual"` 渲染，不因点击页面其他区域而意外关闭，并提供完整的键盘焦点管理与屏幕阅读器播报支持。

外观由语义 token 驱动，主题定制见 [Design Tokens](../guide/design-tokens.md) 与 [ConfigProvider](./config-provider.md)。

> **无障碍使用建议**：轻提示适合传达非关键、补充性的操作反馈（如「草稿已保存」）；若信息需要用户立即处理，请改用内联提示或 [Dialog 对话框](./dialog.md)。自动关闭的通知应确保用户离开后仍能通过界面其他位置确认对应状态；通知内的操作按钮建议仅作为页面已有能力的快捷入口。

## 基础用法

在应用根节点（或局部区域）放置 `<PlToaster />` 并通过 `toast()` 或 `useToast()` 触发通知。支持设置 `showProgress` 展示自动关闭进度条，或设置 `persistent`（或 `duration: 0`）保持常驻直至用户主动关闭。鼠标悬停或键盘焦点位于通知内部控件时会自动暂停关闭倒计时。

:::demo

../demo/toast/demo-basic.vue

:::

## 语义变体

支持 `default`（默认）、`secondary`（次要）、`inverted`（深色反色）、`primary`（主要）、`destructive`（危险）、`success`（成功）、`warning`（警告）与 `info`（信息）八种语义变体，全部由语义 token 驱动并自动适配明暗主题。

:::demo

../demo/toast/demo-variants.vue

:::

## 尺寸与通栏布局

支持 `xs`、`small`、`default`、`large` 四档尺寸，通过 `--pl-toast-*` 组件 token 控制宽度、内边距、图标与字号；设置 `block` 可占满父容器宽度，在窄视口（320px）下也会自动换行与回流。

:::demo

../demo/toast/demo-sizes.vue

:::

## 停靠位置

`PlToaster` 与独立浮层模式下的 `PlToast` 均支持 6 个逻辑方向停靠位置：`top-start`、`top`、`top-end`（默认）、`bottom-start`、`bottom`、`bottom-end`，与 `Popup`、`Tooltip`、`Popover` 的逻辑方向命名保持一致。

:::demo

../demo/toast/demo-placement.vue

:::

## 操作按钮与快捷链接

通过 `action` 配置快捷操作按钮或外链（传入 `href` 时自动渲染为 `<a>`，设置 `target="_blank"` 时自动补充 `rel="noopener noreferrer"`）。回调函数返回 `false` 或配置 `closeOnClick: false` 时可保留通知开启；存在操作按钮时，读屏播报会自动在末尾追加可执行操作提示。

:::demo

../demo/toast/demo-actions.vue

:::

## 加载态与异步任务

使用 `toast.loading()` 或 `toast.promise()` 展示异步操作进度。加载期间会自动展示旋转指示器、设置 `aria-busy="true"`、暂停自动关闭并阻止误触关闭；异步完成后自动原地切换为成功或危险状态。

:::demo

../demo/toast/demo-promise.vue

:::

## 声明式用法、多态与插槽

`PlToast` 支持通过 `v-model` 受控显示，或通过 `#trigger` 配合 `asChild` 将触发交互直接合并到子元素上；同时支持 `as` 自定义根标签，以及 `#prefix` / `#icon`、`#title`、`#default`、`#suffix` / `#action`、`#close`、`#loading` 等自定义插槽。

:::demo

../demo/toast/demo-declarative.vue

:::

## 容器作用域与组级属性继承

使用 `<PlToaster toaster-id="...">` 与 `useToast('...')` 可在页面中管理多个独立通知队列，并统一配置 `variant`、`size`、`duration`、`showProgress`、`max` 等组级默认值；单条通知显式传入对应属性时以子项为准。

:::demo

../demo/toast/demo-toaster-group.vue

:::

## API

### PlToast Props

| 属性                     | 说明                                                                   | 类型                                                                                                       | 默认值               |
| ------------------------ | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | -------------------- |
| `modelValue` / `v-model` | 是否显示（未传时为非受控模式）                                         | `boolean`                                                                                                  | `undefined`          |
| `defaultOpen`            | 非受控模式下的初始显示状态                                             | `boolean`                                                                                                  | `false`              |
| `title`                  | 标题文本                                                               | `string`                                                                                                   | `''`                 |
| `description`            | 描述文本（未提供默认插槽时渲染）                                       | `string`                                                                                                   | `''`                 |
| `variant`                | 语义变体（在 `PlToaster` 内可继承）                                    | `'default' \| 'secondary' \| 'inverted' \| 'primary' \| 'destructive' \| 'success' \| 'warning' \| 'info'` | `'default'`          |
| `size`                   | 尺寸（在 `PlToaster` 内可继承）                                        | `'xs' \| 'small' \| 'default' \| 'large'`                                                                  | `'default'`          |
| `placement`              | 独立浮层模式下的停靠位置                                               | `'top-start' \| 'top' \| 'top-end' \| 'bottom-start' \| 'bottom' \| 'bottom-end'`                          | `'top-end'`          |
| `duration`               | 自动关闭延时（毫秒），`0` 表示常驻                                     | `number`                                                                                                   | `4500`               |
| `persistent`             | 是否常驻不自动关闭（优先级高于 `duration`）                            | `boolean`                                                                                                  | `false`              |
| `closable`               | 是否显示关闭按钮                                                       | `boolean`                                                                                                  | `true`               |
| `closeLabel`             | 关闭按钮的无障碍标签（`aria-label`）                                   | `string`                                                                                                   | `'关闭通知'`         |
| `showIcon`               | 是否显示状态图标                                                       | `boolean`                                                                                                  | `true`               |
| `icon`                   | 自定义 `PlIcon` 图标名（未传时按 `variant` 匹配）                      | `string`                                                                                                   | `undefined`          |
| `showProgress`           | 是否显示自动关闭倒计时进度条                                           | `boolean`                                                                                                  | `false`              |
| `pauseOnHover`           | 鼠标悬停时是否暂停自动关闭                                             | `boolean`                                                                                                  | `true`               |
| `pauseOnFocus`           | 焦点在通知内部控件时是否暂停自动关闭                                   | `boolean`                                                                                                  | `true`               |
| `closeOnEscape`          | 焦点在通知内部时按 `Escape` 键是否关闭                                 | `boolean`                                                                                                  | `true`               |
| `loading`                | 是否加载中（展示 spinner、`aria-busy="true"`、暂停自动关闭并阻止误触） | `boolean`                                                                                                  | `false`              |
| `disabled`               | 是否禁用交互并设置 `aria-disabled="true"`                              | `boolean`                                                                                                  | `false`              |
| `block`                  | 是否占满容器宽度                                                       | `boolean`                                                                                                  | `false`              |
| `inline`                 | 内嵌静态渲染模式（不启用 Top Layer `popover="manual"`）                | `boolean`                                                                                                  | `false`              |
| `priority`               | 屏幕阅读器播报优先级                                                   | `'polite' \| 'assertive'`                                                                                  | `'polite'`           |
| `action`                 | 内置快捷操作按钮配置                                                   | `ToastAction`                                                                                              | `undefined`          |
| `as`                     | 根元素渲染标签或组件                                                   | `string \| Component`                                                                                      | `'div'`              |
| `asChild`                | 移除 `#trigger` 包裹层，直接合并属性与事件到唯一子元素                 | `boolean`                                                                                                  | `false`              |
| `href`                   | 快捷跳转链接（未配置 `action` 时生效）                                 | `string`                                                                                                   | `undefined`          |
| `target`                 | 快捷链接打开方式（`_blank` 自动补充 `rel="noopener noreferrer"`）      | `string`                                                                                                   | `undefined`          |
| `rel`                    | 快捷链接关系属性                                                       | `string`                                                                                                   | `undefined`          |
| `actionAnnouncement`     | 存在操作按钮时追加到读屏播报末尾的提示文案                             | `string`                                                                                                   | `'，包含可执行操作'` |

### PlToast Events

| 事件名              | 说明                   | 参数                         |
| ------------------- | ---------------------- | ---------------------------- |
| `update:modelValue` | 显示状态变化时触发     | `(visible: boolean)`         |
| `open`              | 通知打开后触发         | `()`                         |
| `close`             | 触发关闭时触发         | `(reason: ToastCloseReason)` |
| `closed`            | 退场动画完成后触发     | `(reason: ToastCloseReason)` |
| `action`            | 点击内置操作按钮时触发 | `(event: MouseEvent)`        |

### PlToast Slots

| 插槽名              | 说明                                 | 作用域参数                 |
| ------------------- | ------------------------------------ | -------------------------- |
| `trigger`           | 触发打开通知的控件（支持 `asChild`） | `{ close, pause, resume }` |
| `default`           | 自定义主体描述内容                   | `{ close, pause, resume }` |
| `title`             | 自定义标题内容                       | `{ close, pause, resume }` |
| `icon` / `prefix`   | 自定义前置图标或装饰内容             | `{ close, pause, resume }` |
| `action` / `suffix` | 自定义操作区内容                     | `{ close, pause, resume }` |
| `close`             | 自定义关闭按钮图标或文案             | `{ close, pause, resume }` |
| `loading`           | 自定义加载指示器                     | `—`                        |

### PlToast Expose

| 名称      | 说明                         | 类型                                  |
| --------- | ---------------------------- | ------------------------------------- |
| `open`    | 打开轻提示                   | `() => void`                          |
| `close`   | 关闭轻提示                   | `(reason?: ToastCloseReason) => void` |
| `pause`   | 暂停自动关闭倒计时           | `() => void`                          |
| `resume`  | 恢复自动关闭倒计时           | `() => void`                          |
| `focus`   | 聚焦关闭按钮或首个可聚焦控件 | `() => void`                          |
| `visible` | 当前是否可见                 | `boolean`                             |

### PlToaster Props

| 属性                                                                                                                                                                                | 说明                                                 | 类型                  | 默认值                 |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | --------------------- | ---------------------- |
| `toasterId`                                                                                                                                                                         | 命令式通知作用域 ID                                  | `string`              | `'default'`            |
| `placement`                                                                                                                                                                         | 通知堆叠停靠位置                                     | `ToastPlacement`      | `'top-end'`            |
| `max`                                                                                                                                                                               | 同时展示的最大数量（超出时优先移出最早的非加载通知） | `number`              | `5`                    |
| `label`                                                                                                                                                                             | `role="region"` 区域的无障碍标签（`aria-label`）     | `string`              | `'通知消息'`           |
| `announcementContext`                                                                                                                                                               | 降级 ARIA live region 的上下文说明文本（仅读屏可见） | `string`              | `'屏幕阅读器通知播报'` |
| `suppressDuringModal`                                                                                                                                                               | 存在模态对话框时是否暂缓显示通知                     | `boolean`             | `false`                |
| `as`                                                                                                                                                                                | 容器根标签名或组件                                   | `string \| Component` | `'section'`            |
| `offset`                                                                                                                                                                            | 视口边缘间距（数字按 `px` 处理）                     | `number \| string`    | `undefined`            |
| `gap`                                                                                                                                                                               | 堆叠通知间距（数字按 `px` 处理）                     | `number \| string`    | `undefined`            |
| `variant` / `size` / `duration` / `persistent` / `closable` / `closeLabel` / `showIcon` / `showProgress` / `pauseOnHover` / `pauseOnFocus` / `closeOnEscape` / `disabled` / `block` | 组级默认属性，子通知可单独覆盖                       | 同 `PlToast` 对应类型 | `undefined`            |

### PlToaster Events & Expose

| 类型   | 名称      | 说明                             | 签名                                     |
| ------ | --------- | -------------------------------- | ---------------------------------------- |
| Event  | `dismiss` | 某条命令式通知关闭时触发         | `(id: string, reason: ToastCloseReason)` |
| Expose | `dismiss` | 关闭指定 ID 或当前容器的全部通知 | `(id?: string) => void`                  |
| Expose | `clear`   | 立即清空当前容器的全部通知       | `() => void`                             |

### 命令式 API（`toast` / `useToast`）

| 方法                                                                                                                                               | 说明                                                                                | 返回值                                     |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------ |
| `toast(input)`                                                                                                                                     | 发送轻提示（支持传入标题字符串或 `ToastOptions`）                                   | `ToastHandle`（`{ id, dismiss, update }`） |
| `toast.info(input)` / `toast.success(input)` / `toast.warning(input)` / `toast.destructive(input)` / `toast.error(input)` / `toast.primary(input)` | 按对应语义变体发送轻提示                                                            | `ToastHandle`                              |
| `toast.loading(input)`                                                                                                                             | 发送常驻加载态轻提示                                                                | `ToastHandle`                              |
| `toast.promise(promise, messages)`                                                                                                                 | 绑定异步任务，自动在加载、成功、失败状态间原地更新                                  | `Promise<T>`                               |
| `toast.update(id, patch)`                                                                                                                          | 原地更新指定通知的配置与文案                                                        | `void`                                     |
| `toast.dismiss(id?, reason?)`                                                                                                                      | 关闭指定通知或全部通知                                                              | `void`                                     |
| `toast.clear(toasterId?)`                                                                                                                          | 立即清空指定作用域或全部通知                                                        | `void`                                     |
| `useToast(toasterId?)`                                                                                                                             | 返回绑定指定 `toasterId` 的响应式控制器 `{ toast, toasts, dismiss, update, clear }` | `UseToastReturn`                           |

### 完整类型定义

- [ToastProps](../api/Toast/interfaces/ToastProps.md)
- [ToastEmits](../api/Toast/interfaces/ToastEmits.md)
- [ToastSlots](../api/Toast/interfaces/ToastSlots.md)
- [ToastExpose](../api/Toast/interfaces/ToastExpose.md)
- [ToastAction](../api/Toast/interfaces/ToastAction.md)
- [ToastSlotScope](../api/Toast/interfaces/ToastSlotScope.md)
- [ToasterProps](../api/Toast/interfaces/ToasterProps.md)
- [ToasterEmits](../api/Toast/interfaces/ToasterEmits.md)
- [ToasterExpose](../api/Toast/interfaces/ToasterExpose.md)
- [ToastOptions](../api/Toast/interfaces/ToastOptions.md)
- [ToastHandle](../api/Toast/interfaces/ToastHandle.md)
- [ToastPromiseMessages](../api/Toast/interfaces/ToastPromiseMessages.md)
- [ToastApi](../api/Toast/interfaces/ToastApi.md)
