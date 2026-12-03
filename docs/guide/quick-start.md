# 快速开始

## 安装

```bash
pnpm add peili-ui
```

## 引入

```ts
import { createApp } from 'vue';
import { Theme, PlButton } from 'peili-ui';
import 'virtual:uno.css';
import 'peili-ui/style/index.css';
import App from './App.vue';

createApp(App).use(Theme).mount('#app');
```

## 配置 UnoCSS

项目需集成 [UnoCSS](https://unocss.dev/)，并在 `uno.config.ts` 中启用 PeiliUI 的 preset：

```ts
import { defineConfig, presetUno } from 'unocss';
import { peiliuiPreset } from '@peili-ui/styles/preset';

export default defineConfig({
  presets: [presetUno(), peiliuiPreset()],
});
```

## 主题

默认主题开箱即用。覆盖方式见 [Design Tokens](/guide/design-tokens)。

```ts
import { Theme, tinyThemeVars } from 'peili-ui';

app.use(Theme, tinyThemeVars);
```
