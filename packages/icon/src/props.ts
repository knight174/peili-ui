/** @module Icon */
import type { Component } from 'vue';
import { InferVueDefaults } from '@peili-ui/shared';

export type IconVariant =
  | 'inherit'
  | 'default'
  | 'primary'
  | 'secondary'
  | 'muted'
  | 'destructive'
  | 'success'
  | 'warning'
  | 'info';

export type IconSize = 'xs' | 'small' | 'default' | 'large' | 'xl';

export type IconSizeValue = IconSize | number | string;

export type IconFlip = 'horizontal' | 'vertical' | 'both';

export type IconColorMode = 'mask' | 'original';

export type IconButtonType = 'button' | 'submit' | 'reset';

export type IconTag = string | Component;

export type IconGroupOrientation = 'horizontal' | 'vertical';

export type IconGroupGap = 'xs' | 'small' | 'default' | 'large' | number | string;

/** 单个安全 SVG 图形节点描述 */
export interface IconSvgElement {
  /** SVG 图形元素标签名 */
  tag: 'path' | 'circle' | 'rect' | 'line' | 'polyline' | 'polygon' | 'ellipse';
  /** 元素属性键值对 */
  attrs: Record<string, string | number>;
}

/** 结构化 SVG 图标定义 */
export interface IconSvgDefinition {
  /** SVG viewBox，默认 '0 0 24 24' */
  viewBox?: string;
  /** SVG 内部图形节点列表 */
  elements: IconSvgElement[];
  /** 根 SVG fill 属性，默认 'none' */
  fill?: string;
  /** 根 SVG stroke 属性，默认 'currentColor' */
  stroke?: string;
  /** 是否使用描边宽度变量控制 stroke-width，默认 true */
  stroked?: boolean;
}

/** 可注册到图标库的图标定义（结构化 SVG 或 Vue 组件） */
export type IconDefinition = IconSvgDefinition | Component;

/** 图标组件的属性 */
export interface IconProps {
  /**
   * 图标名称：支持内置或通过 `registerIcon` 注册的图标名、以 `i-` 开头的 CSS 图标类名（如 `i-pl-alert`），或以 `#` 开头的 SVG symbol 引用
   */
  name?: string;

  /**
   * 直接传入的 Vue 图标组件（如 SVG SFC 或第三方图标组件）
   */
  icon?: Component;

  /**
   * 外部 SVG URL 或 data URI。默认通过 CSS mask 渲染并自动跟随语义颜色；多色图标可将 `colorMode` 设为 `'original'`
   */
  src?: string;

  /**
   * SVG `<use>` symbol 标识（如 `'#icon-home'` 或 `'/sprite.svg#icon-home'`；传入无 `#` 的裸 ID 时自动补全 `#`）
   */
  symbol?: string;

  /**
   * `src` 图标的着色模式：`'mask'`（单色蒙版，跟随 `currentColor`）或 `'original'`（保留原始多色）
   * @default 'mask'
   */
  colorMode?: IconColorMode;

  /**
   * 语义颜色变体（在 `PlIconGroup` 内时可从组继承）
   * @default 'inherit'
   */
  variant?: IconVariant;

  /**
   * 图标尺寸：支持预设档位（`xs` / `small` / `default` / `large` / `xl`）、数字（px）或 CSS 长度
   * （在 `PlIconGroup` 内时可从组继承）
   * @default 'default'
   */
  size?: IconSizeValue;

  /**
   * 自定义颜色覆盖（映射到 `--pl-icon-color`，优先级高于 `variant`；在 `PlIconGroup` 内时可从组继承）
   */
  color?: string;

  /**
   * SVG 描边宽度（映射到 `--pl-icon-stroke-width`；在 `PlIconGroup` 内时可从组继承）
   */
  strokeWidth?: number | string;

  /**
   * 是否开启持续旋转动画（遵循 `prefers-reduced-motion`）
   * @default false
   */
  spin?: boolean;

  /**
   * 旋转角度（单位 deg，如 `90`、`180`、`-45`）
   */
  rotate?: number;

  /**
   * 镜像翻转方向
   */
  flip?: IconFlip;

  /**
   * 是否处于加载中状态（显示内置加载指示器、设置 `aria-busy="true"` 并阻止交互点击）
   * @default false
   */
  loading?: boolean;

  /**
   * 是否禁用（设置 `aria-disabled="true"` 并阻止交互点击；在 `PlIconGroup` 内时可从组继承）
   * @default false
   */
  disabled?: boolean;

  /**
   * 无障碍文本标签。传入后独立图标将暴露为 `role="img"` 与 `aria-label`；未传入且非交互态时默认设置 `aria-hidden="true"` 作为装饰性图标
   */
  label?: string;

  /**
   * 渲染的标签名或组件（如 `'span'`、`'i'`、`'button'`、`'a'`）。未指定但传入 `href` 时自动渲染为 `'a'`
   * @default 'span'
   */
  as?: IconTag;

  /**
   * 将图标的样式、状态与无障碍属性直接合并到默认插槽的单个子元素上，不再额外包裹外层元素
   * @default false
   */
  asChild?: boolean;

  /**
   * 链接地址。传入后若未显式指定 `as`，自动切换为 `<a>` 渲染
   */
  href?: string;

  /**
   * 链接打开方式（非 `<button>` 渲染时透传）
   */
  target?: string;

  /**
   * 链接关系（当 `target="_blank"` 且未指定时自动补充 `'noopener noreferrer'`）
   */
  rel?: string;

  /**
   * 原生 button 的 `type` 属性（当 `as="button"` 时生效）
   * @default 'button'
   */
  type?: IconButtonType;
}

/** @hidden */
export function defaultIconProps() {
  return {
    colorMode: 'mask' as IconColorMode,
    variant: undefined as IconVariant | undefined,
    size: undefined as IconSizeValue | undefined,
    color: undefined as string | undefined,
    strokeWidth: undefined as number | string | undefined,
    spin: false,
    loading: false,
    disabled: undefined as boolean | undefined,
    asChild: false,
    type: 'button' as IconButtonType,
  } satisfies InferVueDefaults<IconProps>;
}

/** 图标组件的事件 */
export interface IconEmits {
  /** 点击图标时触发（禁用或加载中不会触发） */
  (event: 'click', e: MouseEvent): void;
}

/** 图标组件的插槽信息 */
export interface IconSlots {
  /** 自定义内联 SVG 或图标组件 */
  default?(): any;

  /** 自定义加载中指示器 */
  loading?(): any;

  /** 当 `name` 未匹配到已注册图标时的兜底内容 */
  fallback?(): any;
}

/** 图标组件对外暴露的方法 */
export interface IconExpose {
  /** 聚焦图标元素（适用于交互态或可聚焦元素） */
  focus: () => void;

  /** 使图标元素失焦 */
  blur: () => void;
}

/** 图标组组件的属性 */
export interface IconGroupProps {
  /**
   * 排列方向
   * @default 'horizontal'
   */
  orientation?: IconGroupOrientation;

  /**
   * 图标间距：支持预设档位（`xs` / `small` / `default` / `large`）、数字（px）或 CSS 长度字符串
   * @default 'default'
   */
  gap?: IconGroupGap;

  /**
   * 统一设置组内图标语义变体（子图标显式设置时以子图标为准）
   */
  variant?: IconVariant;

  /**
   * 统一设置组内图标尺寸（子图标显式设置时以子图标为准）
   */
  size?: IconSizeValue;

  /**
   * 统一设置组内图标自定义颜色（子图标显式设置时以子图标为准）
   */
  color?: string;

  /**
   * 统一设置组内图标描边宽度（子图标显式设置时以子图标为准）
   */
  strokeWidth?: number | string;

  /**
   * 统一禁用组内图标（子图标显式设置时以子图标为准）
   */
  disabled?: boolean;
}

/** @hidden */
export function defaultIconGroupProps() {
  return {
    orientation: 'horizontal' as IconGroupOrientation,
    gap: 'default' as IconGroupGap,
    variant: undefined as IconVariant | undefined,
    size: undefined as IconSizeValue | undefined,
    color: undefined as string | undefined,
    strokeWidth: undefined as number | string | undefined,
    disabled: undefined as boolean | undefined,
  } satisfies InferVueDefaults<IconGroupProps>;
}

/** 图标组组件的插槽信息 */
export interface IconGroupSlots {
  /** 组内的图标列表 */
  default?(): any;
}
