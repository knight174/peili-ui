# Popup 弹出层

相对锚点弹出的底层浮层能力，供 [Select](./select.md)、[Dropdown](./dropdown.md)、[Tooltip](./tooltip.md)、[Popover](./popover.md) 等组件复用。默认 Teleport 到 `body` 并支持视口边界自动翻转。

## 触发方式

支持 `click`、`hover`、`focus`、`manual`，也可传数组组合（如 `['hover', 'focus']`）；开启 `show-arrow` 可显示指示箭头。

:::demo

../demo/popup/demo-trigger.vue

:::

## 受控模式

设置 `trigger="manual"` 并绑定 `v-model:visible`，完全由外部控制显隐。

:::demo

../demo/popup/demo-manual.vue

:::

## 弹出方向

通过 `placement` 指定 12 个方向（`top` / `bottom` / `left` / `right` 及各自的 `-start` / `-end`）。

:::demo

../demo/popup/demo-placement.vue

:::

## API

### Props

| 属性                          | 说明                                                                      | 类型                                            | 默认值            |
| ----------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------- | ----------------- |
| `visible` / `v-model:visible` | 是否显示弹出层（受控）                                                    | `boolean`                                       | —                 |
| `trigger`                     | 触发方式                                                                  | `PopupTrigger \| PopupTrigger[]`                | `'click'`         |
| `placement`                   | 弹出位置                                                                  | `PopupPlacement`                                | `'bottom-start'`  |
| `disabled`                    | 是否禁用                                                                  | `boolean`                                       | `false`           |
| `teleported`                  | 是否插入到 `body`                                                         | `boolean`                                       | `true`            |
| `offset`                      | 与触发器的间距（px）                                                      | `number`                                        | `4`               |
| `showArrow`                   | 是否显示箭头                                                              | `boolean`                                       | `false`           |
| `destroyOnClose`              | 关闭时是否销毁内容                                                        | `boolean`                                       | `false`           |
| `flip`                        | 触及视口边界时是否自动翻转                                                | `boolean`                                       | `true`            |
| `matchTriggerWidth`           | 弹层宽度是否与触发器保持一致                                              | `boolean`                                       | `false`           |
| `openDelay`                   | hover / focus 打开延迟（ms）                                              | `number`                                        | `0`               |
| `closeDelay`                  | hover 关闭延迟（ms）                                                      | `number`                                        | `150`             |
| `transition`                  | 过渡动画名称                                                              | `string`                                        | `'pl-popup-fade'` |
| `asChild`                     | 移除触发器外层 `<span>`，将事件与锚点直接合并到 `#reference` 唯一子元素上 | `boolean`                                       | `false`           |
| `interactive`                 | 指针移入弹出层内容时是否保持展开（设为 `false` 时不响应指针事件）         | `boolean`                                       | `true`            |
| `closeOnClickOutside`         | 点击弹出层与触发器外部区域时是否关闭（仅 `click` 触发时生效）             | `boolean`                                       | `true`            |
| `closeOnEscape`               | 按 `Escape` 键时是否关闭（非 `manual` 触发时生效）                        | `boolean`                                       | `true`            |
| `popupClass`                  | 附加到弹出层容器（`.pl-popup`）的自定义类名                               | `string \| string[] \| Record<string, boolean>` | —                 |
| `popupStyle`                  | 附加到弹出层容器（`.pl-popup`）的内联样式                                 | `StyleValue`                                    | —                 |
| `zIndex`                      | 自定义层级；未传时按 `zIndexFloor` 自动递增                               | `number`                                        | —                 |
| `zIndexFloor`                 | 自动取层时的基准下限                                                      | `number`                                        | `1000`            |

### Events

| 事件名           | 说明               | 参数                 |
| ---------------- | ------------------ | -------------------- |
| `update:visible` | 显示状态变化时触发 | `(visible: boolean)` |
| `after-enter`    | 入场动画结束后触发 | —                    |
| `after-leave`    | 离场动画结束后触发 | —                    |

### Slots

| 插槽名      | 说明               |
| ----------- | ------------------ |
| `reference` | 触发器（定位锚点） |
| `content`   | 弹出层内容         |

### Expose

| 方法名           | 说明                   | 类型         |
| ---------------- | ---------------------- | ------------ |
| `updatePosition` | 手动重新计算弹出层位置 | `() => void` |
| `open`           | 打开弹出层             | `() => void` |
| `close`          | 关闭弹出层             | `() => void` |

### 完整类型定义

- [PopupProps](../api/Popup/interfaces/PopupProps.md)
- [PopupEmits](../api/Popup/interfaces/PopupEmits.md)
- [PopupSlots](../api/Popup/interfaces/PopupSlots.md)
- [PopupExpose](../api/Popup/interfaces/PopupExpose.md)
