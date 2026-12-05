# Button 模式（参考）

从成熟 Button 实现中提取的关键模式。在构建或完善其他组件时对齐这些模式。

## Props 结构

```ts
export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: ButtonType;
  as?: ButtonTag;
  asChild?: boolean;
  href?: string;
  target?: string;
  rel?: string;
  disabled?: boolean;
  loading?: boolean;
  block?: boolean;
  icon?: boolean;
}
```

## 解析后的 Props（支持 Group 继承）

```ts
const buttonGroup = inject(BUTTON_GROUP_CONTEXT_KEY, null);
const resolvedVariant = computed(() => props.variant ?? buttonGroup?.variant.value ?? 'default');
const resolvedSize = computed(() => props.size ?? buttonGroup?.size.value ?? 'default');
const resolvedDisabled = computed(() => props.disabled ?? buttonGroup?.disabled.value ?? false);
```

## 双渲染（普通 + asChild）

```vue
<PlButtonSlot v-if="asChild" ...>
  <!-- loading / prefix / default / suffix -->
</PlButtonSlot>
<component :is="tag" v-else v-bind="componentAttrs" @click="onClick">
  <!-- 相同内容 -->
</component>
```

## 多态 Attrs

- 原生 button：设置 `type`、`disabled` 或 `aria-disabled`
- Anchor / 其他：设置 `href`（仅未 disabled 时）、`target`、`rel`、`aria-disabled`，disabled 时设置 `tabindex="-1"`
- loading 时始终设置 `aria-busy`

## Loading Spinner（纯 SVG）

```vue
<span v-if="loading" class="pl-button__loading" aria-hidden="true">
  <slot name="loading">
    <svg class="pl-button__spinner" viewBox="0 0 16 16" fill="none">
      <!-- track + arc -->
    </svg>
  </slot>
</span>
```

## 点击守卫

```ts
function onClick(e: MouseEvent) {
  if (resolvedDisabled.value || props.loading) {
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  emit('click', e);
}
```

## 尺寸 SCSS 模式

```scss
&.pl-button--xs {
  --pl-button-height: var(--pl-spacing-lg);
  --pl-button-padding-x: var(--pl-spacing-xs);
  --pl-button-font-size: var(--pl-font-size-xs);
}
```

在为 Input、Select 等添加相同能力时，以这些为模板。
