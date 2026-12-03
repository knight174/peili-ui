# 组件文档页面模板

新增或重构 `docs/components/<name>.md` 时参考此骨架（按组件实际能力增删章节，避免空表格）：

```markdown
# ComponentName 组件中文名

一句话说明组件定位与适用场景（若基于 Popup / Overlay 等底座，可顺带链接）。

## 基础用法

简短说明本示例演示的核心能力（1 句话即可）。

:::demo

../demo/<name>/demo-basic.vue

:::

## 场景二（如：可清空 / 禁用状态 / 尺寸 / 自定义内容）

简短说明对应属性或插槽。

:::demo

../demo/<name>/demo-<scenario>.vue

:::

## API

### Props

| 属性                     | 说明   | 类型     | 默认值 |
| ------------------------ | ------ | -------- | ------ |
| `modelValue` / `v-model` | 绑定值 | `string` | `''`   |

### Events

| 事件名   | 说明         | 参数            |
| -------- | ------------ | --------------- |
| `change` | 值变化时触发 | `(val: string)` |

### Slots

| 插槽名    | 说明     |
| --------- | -------- |
| `default` | 默认内容 |

### Expose

| 方法名 | 说明     | 类型         |
| ------ | -------- | ------------ |
| `open` | 打开面板 | `() => void` |

### 完整类型定义

- [ComponentNameProps](../api/ComponentName/interfaces/ComponentNameProps.md)
- [ComponentNameEmits](../api/ComponentName/interfaces/ComponentNameEmits.md)
- [ComponentNameSlots](../api/ComponentName/interfaces/ComponentNameSlots.md)
- [ComponentNameExpose](../api/ComponentName/interfaces/ComponentNameExpose.md)
```
