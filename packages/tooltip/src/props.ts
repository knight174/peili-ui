/** @module Tooltip */
import { InferVueDefaults } from '@peili-ui/shared';
import type { PopupPlacement, PopupTrigger } from '@peili-ui/popup';
import type PlTooltip from './tooltip.vue';
import type PlTooltipGroup from './tooltip-group.vue';

export type TooltipVariant =
  | 'default'
  | 'outline'
  | 'primary'
  | 'destructive'
  | 'success'
  | 'warning'
  | 'info';

export type TooltipSize = 'xs' | 'small' | 'default' | 'large';

export type TooltipTrigger = PopupTrigger;

export type TooltipPlacement = PopupPlacement;

/** 文字提示组件的属性 */
export interface TooltipProps {
  /**
   * 是否显示提示，支持 v-model:visible；未传时为非受控模式
   */
  visible?: boolean;

  /**
   * 提示内容
   * @default ''
   */
  content?: string;

  /**
   * 提示外观变体（在 PlTooltipGroup 内时可从组继承）
   * @default 'default'
   */
  variant?: TooltipVariant;

  /**
   * 提示尺寸（在 PlTooltipGroup 内时可从组继承）
   * @default 'default'
   */
  size?: TooltipSize;

  /**
   * 弹出位置（在 PlTooltipGroup 内时可从组继承）
   * @default 'top'
   */
  placement?: TooltipPlacement;

  /**
   * 触发方式；可传数组组合（在 PlTooltipGroup 内时可从组继承）
   * @default ['hover', 'focus']
   */
  trigger?: TooltipTrigger | TooltipTrigger[];

  /**
   * 是否禁用（在 PlTooltipGroup 内时可从组继承）
   * @default false
   */
  disabled?: boolean;

  /**
   * 打开延迟（毫秒，在 PlTooltipGroup 内时可从组继承）
   * @default 0
   */
  openDelay?: number;

  /**
   * 关闭延迟（毫秒，在 PlTooltipGroup 内时可从组继承）
   * @default 100
   */
  closeDelay?: number;

  /**
   * 是否显示指示箭头（在 PlTooltipGroup 内时可从组继承）
   * @default true
   */
  showArrow?: boolean;

  /**
   * 提示与触发器的间距（px）
   * @default 8
   */
  offset?: number;

  /**
   * 触及视口边界时是否自动翻转
   * @default true
   */
  flip?: boolean;

  /**
   * 是否将提示层插入到 body
   * @default true
   */
  teleported?: boolean;

  /**
   * 关闭时是否销毁提示内容
   * @default false
   */
  destroyOnClose?: boolean;

  /**
   * 指针移入提示内容时是否保持展开（WCAG 1.4.13 Hoverable；在 PlTooltipGroup 内时可从组继承）
   * @default true
   */
  interactive?: boolean;

  /**
   * 提示框最大宽度（数字单位为 px，字符串原样透传；在 PlTooltipGroup 内时可从组继承）
   */
  maxWidth?: number | string;

  /**
   * 移除触发器外层包裹元素，将交互事件与无障碍属性直接合并到唯一子元素上
   * @default false
   */
  asChild?: boolean;

  /**
   * z-index；未传时打开时按 tooltip 语义底自动累加取层
   */
  zIndex?: number;
}

/** @hidden */
export function defaultTooltipProps() {
  return {
    visible: undefined as boolean | undefined,
    content: '',
    variant: undefined as TooltipVariant | undefined,
    size: undefined as TooltipSize | undefined,
    placement: undefined as TooltipPlacement | undefined,
    disabled: undefined as boolean | undefined,
    openDelay: undefined as number | undefined,
    closeDelay: undefined as number | undefined,
    showArrow: undefined as boolean | undefined,
    offset: 8,
    flip: true,
    teleported: true,
    destroyOnClose: false,
    interactive: undefined as boolean | undefined,
    maxWidth: undefined as number | string | undefined,
    asChild: false,
    zIndex: undefined as number | undefined,
  } satisfies InferVueDefaults<TooltipProps>;
}

/** 文字提示组件的事件 */
export interface TooltipEmits {
  /** 显示状态变化时触发（用于 v-model:visible） */
  (event: 'update:visible', visible: boolean): void;

  /** 显示状态变化时触发 */
  (event: 'visible-change', visible: boolean): void;

  /** 入场动画结束后触发 */
  (event: 'after-enter'): void;

  /** 离场动画结束后触发 */
  (event: 'after-leave'): void;
}

/** 文字提示组件的插槽 */
export interface TooltipSlots {
  /** 触发提示的元素 */
  default?(): any;

  /** 自定义提示内容（优先级高于 content 属性） */
  content?(): any;

  /** 提示内容前置区域（如图标） */
  prefix?(): any;

  /** 提示内容后置区域（如快捷键标签） */
  suffix?(): any;
}

/** 文字提示组件对外暴露的方法 */
export interface TooltipExpose {
  /** 手动打开提示 */
  open: () => void;

  /** 手动关闭提示 */
  close: () => void;

  /** 手动重新计算提示位置 */
  updatePosition: () => void;
}

/** 文字提示组组件的属性 */
export interface TooltipGroupProps {
  /**
   * 统一设置组内提示的外观变体（子提示显式设置时以子提示为准）
   */
  variant?: TooltipVariant;

  /**
   * 统一设置组内提示的尺寸（子提示显式设置时以子提示为准）
   */
  size?: TooltipSize;

  /**
   * 统一设置组内提示的弹出位置（子提示显式设置时以子提示为准）
   */
  placement?: TooltipPlacement;

  /**
   * 统一设置组内提示的触发方式（子提示显式设置时以子提示为准）
   */
  trigger?: TooltipTrigger | TooltipTrigger[];

  /**
   * 统一禁用组内提示（子提示显式设置时以子提示为准）
   */
  disabled?: boolean;

  /**
   * 统一设置组内提示的打开延迟（毫秒，子提示显式设置时以子提示为准）
   */
  openDelay?: number;

  /**
   * 统一设置组内提示的关闭延迟（毫秒，子提示显式设置时以子提示为准）
   */
  closeDelay?: number;

  /**
   * 组内提示刚关闭后，在该时间窗（毫秒）内切换到同组其他提示时跳过 openDelay 立即展开；设为 0 关闭快切
   * @default 300
   */
  skipDelayDuration?: number;

  /**
   * 统一设置组内提示是否显示箭头（子提示显式设置时以子提示为准）
   */
  showArrow?: boolean;

  /**
   * 统一设置组内提示是否允许指针移入内容区（子提示显式设置时以子提示为准）
   */
  interactive?: boolean;

  /**
   * 统一设置组内提示的最大宽度（子提示显式设置时以子提示为准）
   */
  maxWidth?: number | string;
}

/** @hidden */
export function defaultTooltipGroupProps() {
  return {
    variant: undefined as TooltipVariant | undefined,
    size: undefined as TooltipSize | undefined,
    placement: undefined as TooltipPlacement | undefined,
    disabled: undefined as boolean | undefined,
    openDelay: undefined as number | undefined,
    closeDelay: undefined as number | undefined,
    skipDelayDuration: 300,
    showArrow: undefined as boolean | undefined,
    interactive: undefined as boolean | undefined,
    maxWidth: undefined as number | string | undefined,
  } satisfies InferVueDefaults<TooltipGroupProps>;
}

/** 文字提示组组件的插槽 */
export interface TooltipGroupSlots {
  /** 组内内容 */
  default?(): any;
}

export type TooltipInstance = InstanceType<typeof PlTooltip>;
export type TooltipGroupInstance = InstanceType<typeof PlTooltipGroup>;
