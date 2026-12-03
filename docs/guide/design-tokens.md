# Design Tokens

PeiliUI 采用 **primitive → semantic → component** 三层 token 架构。默认色板灵感来自格陵兰历史建筑与极地环境，在 **OKLCH** 感知空间中构建基础调色板，并通过语义变量驱动主题与组件外观。

## 三层架构

| 层            | 职责                     | 使用方式                   | 例子                              |
| ------------- | ------------------------ | -------------------------- | --------------------------------- |
| **Primitive** | 基础色板与尺度定义       | 供内置主题预设映射使用     | `palette-fjord-500`、`space-16`   |
| **Semantic**  | 表达界面语义，主题主入口 | 推荐全局或局部定制时覆盖   | `primary`、`background`、`border` |
| **Component** | 单个组件的外观变量       | 需要微调特定组件样式时覆盖 | `button-bg-color`                 |

运行时 CSS 变量前缀：`--pl-`（如 `--pl-primary`、`--pl-primary-foreground`）。

## Primitive Palette

| Palette | 基色      | 语义倾向    |
| ------- | --------- | ----------- |
| Fjord   | `#245A8D` | Primary     |
| Iron    | `#A63C2B` | Destructive |
| Ochre   | `#8B6808` | Warning     |
| Tundra  | `#4F7A52` | Success     |
| Arctic  | `#4A5F73` | Info        |
| Neutral | `#6F7370` | Neutral     |

## Semantic 语义变量

| Token                                               | 用途 / 说明                                               |
| --------------------------------------------------- | --------------------------------------------------------- |
| `background` / `foreground`                         | 页面默认底与正文                                          |
| `card` / `card-foreground`                          | 抬升卡片面（Dialog / Drawer）                             |
| `popover` / `popover-foreground`                    | 浮层面（Popup / Dropdown）                                |
| `primary` / `primary-foreground`                    | 高强调 / brand；另有 `primary-hover` / `primary-active`   |
| `secondary` / `secondary-foreground`                | 次要填充                                                  |
| `muted` / `muted-foreground`                        | 弱底 + 弱文案（含 placeholder）                           |
| `accent` / `accent-foreground`                      | hover / 选中 / ghost 高亮                                 |
| `destructive` / `destructive-foreground`            | 危险强调；另有 `destructive-hover` / `destructive-active` |
| `border` / `input` / `ring`                         | 边框 / 表单边 / focus ring                                |
| `success` / `warning` / `info`（及 `*-foreground`） | 状态语义色                                                |
| `overlay` / `scrim` / `transparent`                 | 遮罩与透明                                                |

## Light / Dark

默认在 `:root` 下应用亮色主题，在 `[data-theme="dark"]` 或 `.dark` 下切换为暗色主题。可通过 `useTheme()` 动态切换色系或覆盖主题变量：

```ts
const { setColorScheme, setTheme } = useTheme();
setColorScheme('dark');
setTheme({ primary: '#1E4F7A' });
```

若仅需局部覆盖主题，请使用 [ConfigProvider](../components/config-provider.md) 的 `theme-vars` 属性。
