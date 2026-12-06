/** @module Avatar */
import type { Component, ImgHTMLAttributes } from 'vue';
import { InferVueDefaults } from '@peili-ui/shared';
import type PlAvatar from './avatar.vue';
import type PlAvatarGroup from './avatar-group.vue';

export type AvatarVariant =
  | 'default'
  | 'secondary'
  | 'inverted'
  | 'primary'
  | 'destructive'
  | 'success'
  | 'warning'
  | 'info';

export type AvatarSizePreset = 'xs' | 'small' | 'default' | 'large';

export type AvatarSize = AvatarSizePreset | number;

export type AvatarShape = 'circle' | 'rounded' | 'square';

export type AvatarFit = 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';

export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away';

export type AvatarStatusPlacement = 'top-end' | 'bottom-end' | 'top-start' | 'bottom-start';

export type AvatarImageStatus = 'idle' | 'loading' | 'loaded' | 'error';

export type AvatarTag = string | Component;

/** 头像组件属性 */
export interface AvatarProps {
  /**
   * 头像图片地址；加载失败时自动按 `#fallback` → 默认插槽 → `name` 首字母 → `icon` → 默认用户图标顺序降级
   */
  src?: string;

  /**
   * 响应式图片 `srcset`
   */
  srcset?: string;

  /**
   * 响应式图片 `sizes`
   */
  sizes?: string;

  /**
   * 图片替代文本与无障碍名称
   */
  alt?: string;

  /**
   * 用户名或实体名称；在无图片或图片加载失败时自动生成缩写字母（中文取后两字，英文取首尾词首字母）
   * @default ''
   */
  name?: string;

  /**
   * 降级展示的 `PlIcon` 图标名称
   */
  icon?: string;

  /**
   * 图片填充模式（`object-fit`）
   * @default 'cover'
   */
  fit?: AvatarFit;

  /**
   * 原生图片加载策略
   * @default 'eager'
   */
  loading?: 'eager' | 'lazy';

  /**
   * 图片跨域属性
   */
  crossorigin?: ImgHTMLAttributes['crossorigin'];

  /**
   * 图片 Referrer 策略
   */
  referrerpolicy?: ImgHTMLAttributes['referrerpolicy'];

  /**
   * 语义背景变体（无图片或加载失败时生效；在 `PlAvatarGroup` 内可从组继承）
   * @default 'default'
   */
  variant?: AvatarVariant;

  /**
   * 尺寸：预设 `'xs' | 'small' | 'default' | 'large'` 或自定义像素数字（在 `PlAvatarGroup` 内可从组继承）
   * @default 'default'
   */
  size?: AvatarSize;

  /**
   * 形状：`circle`（圆形）、`rounded`（圆角方形）、`square`（直角方形）（在 `PlAvatarGroup` 内可从组继承）
   * @default 'circle'
   */
  shape?: AvatarShape;

  /**
   * 是否显示描边边框（在 `PlAvatarGroup` 内可从组继承）
   * @default false
   */
  bordered?: boolean;

  /**
   * 在线状态圆点指示器
   */
  status?: AvatarStatus;

  /**
   * 状态圆点的停靠角落
   * @default 'bottom-end'
   */
  statusPlacement?: AvatarStatusPlacement;

  /**
   * 状态指示器的无障碍描述（如 `'在线'`、`'忙碌'`）
   */
  statusLabel?: string;

  /**
   * 是否禁用（在 `PlAvatarGroup` 内可从组继承）
   * @default false
   */
  disabled?: boolean;

  /**
   * 自定义根节点元素标签或组件；传入 `href` 时自动渲染为 `<a>`
   */
  as?: AvatarTag;

  /**
   * 是否透传属性与事件至默认插槽的唯一子元素
   * @default false
   */
  asChild?: boolean;

  /**
   * 跳转链接地址；传入时自动渲染为 `<a>`
   */
  href?: string;

  /**
   * 链接打开方式；为 `_blank` 时自动补充 `rel="noopener noreferrer"`
   */
  target?: string;

  /**
   * 链接关系属性
   */
  rel?: string;
}

export function defaultAvatarProps(): InferVueDefaults<AvatarProps> {
  return {
    src: undefined,
    srcset: undefined,
    sizes: undefined,
    alt: undefined,
    name: '',
    icon: undefined,
    fit: 'cover',
    loading: 'eager',
    crossorigin: undefined,
    referrerpolicy: undefined,
    variant: undefined,
    size: undefined,
    shape: undefined,
    bordered: undefined,
    status: undefined,
    statusPlacement: 'bottom-end',
    statusLabel: undefined,
    disabled: undefined,
    as: undefined,
    asChild: false,
    href: undefined,
    target: undefined,
    rel: undefined,
  };
}

/** 头像事件 */
export interface AvatarEmits {
  /** 图片加载完成 */
  (e: 'load', event: Event): void;
  /** 图片加载失败 */
  (e: 'error', event: Event): void;
  /** 点击头像 */
  (e: 'click', event: MouseEvent): void;
}

/** 头像插槽 */
export interface AvatarSlots {
  /** 自定义内容（如短文字、缩写或自定义图标；在 `asChild` 模式下作为唯一子元素） */
  default?: () => unknown;
  /** 图片加载失败时的自定义降级内容 */
  fallback?: () => unknown;
  /** 自定义状态角标内容 */
  status?: () => unknown;
}

/** 头像暴露方法 */
export interface AvatarExpose {
  /** 根节点 DOM 元素 */
  el: () => HTMLElement | undefined;
  /** 当前图片加载状态 */
  imageStatus: () => AvatarImageStatus;
  /** 重置错误态并重新尝试加载当前图片 */
  reload: () => void;
}

/** 头像组属性 */
export interface AvatarGroupProps {
  /**
   * 最多展示的头像数量；超出时自动折叠并显示 `+N` 计数头像
   */
  max?: number;

  /**
   * 是否以堆叠重叠方式排列
   * @default true
   */
  overlap?: boolean;

  /**
   * 统一设置组内头像尺寸
   */
  size?: AvatarSize;

  /**
   * 统一设置组内头像形状
   */
  shape?: AvatarShape;

  /**
   * 统一设置组内头像语义变体
   */
  variant?: AvatarVariant;

  /**
   * 统一设置组内头像是否显示描边
   */
  bordered?: boolean;

  /**
   * 统一禁用组内头像
   * @default false
   */
  disabled?: boolean;

  /**
   * 头像组无障碍标签（`aria-label`）
   */
  ariaLabel?: string;
}

export function defaultAvatarGroupProps(): InferVueDefaults<AvatarGroupProps> {
  return {
    max: undefined,
    overlap: true,
    size: undefined,
    shape: undefined,
    variant: undefined,
    bordered: undefined,
    disabled: false,
    ariaLabel: undefined,
  };
}

/** 头像组溢出插槽作用域 */
export interface AvatarGroupOverflowScope {
  /** 被折叠的头像数量 */
  count: number;
}

/** 头像组插槽 */
export interface AvatarGroupSlots {
  /** 头像列表 */
  default?: () => unknown;
  /** 自定义 `+N` 溢出指示器 */
  overflow?: (scope: AvatarGroupOverflowScope) => unknown;
}

export type AvatarInstance = InstanceType<typeof PlAvatar>;
export type AvatarGroupInstance = InstanceType<typeof PlAvatarGroup>;
