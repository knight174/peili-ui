# Overlay 遮罩层

全屏遮罩底座，供 [Dialog](./dialog.md) 与 [Drawer](./drawer.md) 复用，内置层级管理与 Teleport。

## 基础用法

通过 `v-model` 控制遮罩显隐，默认点击遮罩区域即可关闭。

:::demo

../demo/overlay/demo-basic.vue

:::

## 禁止点击遮罩关闭

将 `close-on-click` 设为 `false`，适用于需要明确点击操作按钮才能关闭的场景。

:::demo

../demo/overlay/demo-persistent.vue

:::

## API

### Props

| 属性                     | 说明                                        | 类型      | 默认值              |
| ------------------------ | ------------------------------------------- | --------- | ------------------- |
| `modelValue` / `v-model` | 是否显示                                    | `boolean` | `false`             |
| `closeOnClick`           | 点击遮罩区域是否关闭                        | `boolean` | `true`              |
| `teleported`             | 是否插入到 `body`                           | `boolean` | `true`              |
| `zIndex`                 | 自定义层级；未传时按 `zIndexFloor` 自动递增 | `number`  | —                   |
| `zIndexFloor`            | 自动取层时的基准下限                        | `number`  | `2000`              |
| `transition`             | 过渡动画名称                                | `string`  | `'pl-overlay-fade'` |
| `lockScroll`             | 打开时是否锁定页面滚动                      | `boolean` | `true`              |
| `overlayClass`           | 自定义遮罩类名                              | `string`  | `''`                |

### Events

| 事件名              | 说明               | 参数                 |
| ------------------- | ------------------ | -------------------- |
| `update:modelValue` | 显示状态变化时触发 | `(visible: boolean)` |
| `click`             | 点击遮罩背景时触发 | —                    |
| `after-enter`       | 入场动画结束后触发 | —                    |
| `after-leave`       | 离场动画结束后触发 | —                    |

### Slots

| 插槽名    | 说明               |
| --------- | ------------------ |
| `default` | 遮罩内部渲染的内容 |

### 完整类型定义

- [OverlayProps](../api/Overlay/interfaces/OverlayProps.md)
- [OverlayEmits](../api/Overlay/interfaces/OverlayEmits.md)
- [OverlaySlots](../api/Overlay/interfaces/OverlaySlots.md)
