# Drawer 抽屉

基于 [Overlay](./overlay.md) 的侧滑面板，适合在不离开当前上下文的情况下展示详情或编辑配置。

## 滑出方向

通过 `direction` 支持 `rtl`（右侧，默认）、`ltr`（左侧）、`ttb`（顶部）、`btt`（底部）四个方向。

:::demo

../demo/drawer/demo-direction.vue

:::

## 表单抽屉与尺寸

通过 `size` 调整面板宽度（水平方向）或高度（垂直方向），配合 `:close-on-click-modal="false"` 防止编辑中途误关闭。

:::demo

../demo/drawer/demo-custom.vue

:::

## API

### Props

| 属性                     | 说明                                        | 类型                               | 默认值  |
| ------------------------ | ------------------------------------------- | ---------------------------------- | ------- |
| `modelValue` / `v-model` | 是否显示                                    | `boolean`                          | `false` |
| `title`                  | 标题文本                                    | `string`                           | `''`    |
| `direction`              | 滑出方向                                    | `'rtl' \| 'ltr' \| 'ttb' \| 'btt'` | `'rtl'` |
| `size`                   | 面板尺寸（水平为宽度，垂直为高度）          | `number \| string`                 | `'30%'` |
| `closeOnClickModal`      | 点击遮罩层是否关闭                          | `boolean`                          | `true`  |
| `showClose`              | 是否显示右上角关闭按钮                      | `boolean`                          | `true`  |
| `zIndex`                 | 自定义层级；未传时按 overlay 语义底自动递增 | `number`                           | —       |

### Events

| 事件名              | 说明               | 参数                 |
| ------------------- | ------------------ | -------------------- |
| `update:modelValue` | 显示状态变化时触发 | `(visible: boolean)` |
| `open`              | 抽屉打开时触发     | —                    |
| `close`             | 抽屉关闭时触发     | —                    |

### Slots

| 插槽名    | 说明                           |
| --------- | ------------------------------ |
| `default` | 抽屉主体内容                   |
| `header`  | 自定义头部内容（覆盖 `title`） |
| `footer`  | 底部操作区内容                 |

### Expose

| 方法名  | 说明     | 类型         |
| ------- | -------- | ------------ |
| `open`  | 打开抽屉 | `() => void` |
| `close` | 关闭抽屉 | `() => void` |

### 完整类型定义

- [DrawerProps](../api/Drawer/interfaces/DrawerProps.md)
- [DrawerEmits](../api/Drawer/interfaces/DrawerEmits.md)
- [DrawerSlots](../api/Drawer/interfaces/DrawerSlots.md)
- [DrawerExpose](../api/Drawer/interfaces/DrawerExpose.md)
