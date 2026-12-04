/** @module Button */
import type { Component } from 'vue';
import { InferVueDefaults } from '@peili-ui/shared';

export type ButtonVariant =
  | 'default'
  | 'secondary'
  | 'destructive'
  | 'outline'
  | 'ghost'
  | 'link';

export type ButtonSize = 'xs' | 'small' | 'default' | 'large';

export type ButtonType = 'button' | 'submit' | 'reset';

export type ButtonTag = string | Component;

export type ButtonGroupOrientation = 'horizontal' | 'vertical';

/** 按钮组件的属性 */
export interface ButtonProps {
  /**
   * 按钮外观变体
   * @default 'default'
   */
  variant?: ButtonVariant;

  /**
   * 按钮尺寸
   * @default 'default'
   */
  size?: ButtonSize;

  /**
   * 原生 button 的 type 属性（渲染为 `<button>` 时生效）
   * @default 'button'
   */
  type?: ButtonType;

  /**
   * 渲染的标签名或组件（如 `'a'`、`RouterLink`）。未指定但传入 `href` 时自动渲染为 `'a'`
   * @default 'button'
   */
  as?: ButtonTag;

  /**
   * 将按钮的样式、交互与无障碍属性直接合并到默认插槽的单个子元素上，不再额外包裹 `<button>`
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
   * 按钮是否不可用
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否处于加载中状态
   * @default false
   */
  loading?: boolean;

  /**
   * 是否为块级按钮（宽度占满父容器）
   * @default false
   */
  block?: boolean;

  /**
   * 是否为仅图标的正方形按钮
   * @default false
   */
  icon?: boolean;
}

/** @hidden */
export function defaultButtonProps() {
  return {
    variant: undefined as ButtonVariant | undefined,
    size: undefined as ButtonSize | undefined,
    type: 'button' as ButtonType,
    asChild: false,
    disabled: undefined as boolean | undefined,
    loading: false,
    block: false,
    icon: false,
  } satisfies InferVueDefaults<ButtonProps>;
}

/** 按钮组件的事件 */
export interface ButtonEmits {
  /** 点击按钮时触发（禁用或加载中不会触发） */
  (event: 'click', e: MouseEvent): void;
}

/** 按钮组件的插槽信息 */
export interface ButtonSlots {
  /** 按钮内容 */
  default?(): any;

  /** 前置内容（加载中时会被加载指示器替换） */
  prefix?(): any;

  /** 后置内容 */
  suffix?(): any;

  /** 自定义加载中指示器 */
  loading?(): any;
}

/** 按钮组件对外暴露的方法 */
export interface ButtonExpose {
  /** 聚焦按钮 */
  focus: () => void;

  /** 使按钮失焦 */
  blur: () => void;
}

/** 按钮组组件的属性 */
export interface ButtonGroupProps {
  /**
   * 排列方向
   * @default 'horizontal'
   */
  orientation?: ButtonGroupOrientation;

  /**
   * 统一设置组内按钮外观变体（子按钮显式设置时以子按钮为准）
   */
  variant?: ButtonVariant;

  /**
   * 统一设置组内按钮尺寸（子按钮显式设置时以子按钮为准）
   */
  size?: ButtonSize;

  /**
   * 统一禁用组内按钮（子按钮显式设置时以子按钮为准）
   */
  disabled?: boolean;

  /**
   * 是否占满父容器宽度
   * @default false
   */
  block?: boolean;
}

/** @hidden */
export function defaultButtonGroupProps() {
  return {
    orientation: 'horizontal' as ButtonGroupOrientation,
    disabled: undefined as boolean | undefined,
    block: false,
  } satisfies InferVueDefaults<ButtonGroupProps>;
}

/** 按钮组组件的插槽信息 */
export interface ButtonGroupSlots {
  /** 组内的按钮列表 */
  default?(): any;
}
