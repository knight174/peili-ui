# ConfigProvider 配置

为子树注入主题变量（`themeVars`），用于局部换肤；全局主题切换请使用 `useTheme().setTheme` / `setColorScheme`。

语义键采用背景与前景色成对命名（如 `primary` / `primary-foreground`、`background` / `foreground`），详见 [Design Tokens](../guide/design-tokens.md)。

## 主题切换

下方可切换 Light/Dark、全局预设（default / Tiny），以及 `ConfigProvider` 局部覆盖。

:::demo

../demo/config-provider/demo-theme.vue

:::

## API

### Props

| 属性        | 说明                                | 类型                   | 默认值  |
| ----------- | ----------------------------------- | ---------------------- | ------- |
| `tag`       | 容器节点渲染的标签或组件类型        | `string \| Component`  | `'div'` |
| `themeVars` | 应用在子树上的语义/组件主题变量覆盖 | `PeiliuiCssVarsConfig` | `{}`    |

### Slots

| 插槽名    | 说明                       |
| --------- | -------------------------- |
| `default` | 需要应用局部主题的子树内容 |

### 完整类型定义

- [ConfigProviderProps](../api/ConfigProvider/interfaces/ConfigProviderProps.md)
