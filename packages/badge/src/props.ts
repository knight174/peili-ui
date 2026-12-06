/** @module Badge */
import type { Component } from 'vue';
import { InferVueDefaults } from '@peili-ui/shared';
import type PlBadge from './badge.vue';

export type BadgeVariant =
  | 'default'
  | 'secondary'
  | 'inverted'
  | 'primary'
  | 'destructive'
  | 'success'
  | 'warning'
  | 'info';

export type BadgeAppearance = 'solid' | 'soft' | 'outline';

export type BadgeSize = 'xs' | 'small' | 'default' | 'large';

export type BadgePlacement = 'top-end' | 'top-start' | 'bottom-end' | 'bottom-start';

export type BadgeStatus = 'default' | 'primary' | 'destructive' | 'success' | 'warning' | 'info';

export type BadgeLive = 'off' | 'polite' | 'assertive';

export type BadgeTag = string | Component;

/** 徽标组件属性 */
export interface BadgeProps {
  /**
   * 展示的数字或文本内容
   */
  value?: string | number;

  /**
   * 数值最大值；当 `value` 为数字且超过 `max` 时展示 `${max}+`
   * @default 99
   */
  max?: number;

  /**
   * 数值为 `0` 时是否仍然显示徽标
   * @default false
   */
  showZero?: boolean;

  /**
   * 是否以小红点/圆点形式展示（不显示数字）
   * @default false
   */
  dot?: boolean;

  /**
   * 是否隐藏徽标
   * @default false
   */
  hidden?: boolean;

  /**
   * 是否展示进行中脉动光晕动画（自动尊重 `prefers-reduced-motion`）
   * @default false
   */
  processing?: boolean;

  /**
   * 语义外观变体
   * @default 'default'
   */
  variant?: BadgeVariant;

  /**
   * 视觉层级风格：`solid`（实色填充）、`soft`（柔和浅底）、`outline`（描边）
   * @default 'solid'
   */
  appearance?: BadgeAppearance;

  /**
   * 尺寸（控制高度、内边距、字号与圆点大小）
   * @default 'default'
   */
  size?: BadgeSize;

  /**
   * 附着角标时的逻辑停靠位置
   * @default 'top-end'
   */
  placement?: BadgePlacement;

  /**
   * 附着角标时的偏移量 `[inlineOffset, blockOffset]`（单位 `px`）
   */
  offset?: [number, number];

  /**
   * 状态点语义；传入后在独立模式下渲染「状态圆点 + 文本」组合
   */
  status?: BadgeStatus;

  /**
   * 状态点旁的说明文案（搭配 `status` 或独立 `dot` 使用）
   * @default ''
   */
  text?: string;

  /**
   * 自定义根节点元素标签或组件
   * @default 'span'
   */
  as?: BadgeTag;

  /**
   * 徽标的无障碍名称（用于纯圆点或计数需要补充上下文语义时）
   */
  ariaLabel?: string;

  /**
   * 动态计数更新时的 `aria-live` 播报策略；默认 `'off'` 以避免频繁打断读屏
   * @default 'off'
   */
  live?: BadgeLive;
}

export function defaultBadgeProps(): InferVueDefaults<BadgeProps> {
  return {
    value: undefined,
    max: 99,
    showZero: false,
    dot: false,
    hidden: false,
    processing: false,
    variant: 'default',
    appearance: 'solid',
    size: 'default',
    placement: 'top-end',
    offset: undefined,
    status: undefined,
    text: '',
    as: 'span',
    ariaLabel: undefined,
    live: 'off',
  };
}

/** 徽标插槽 */
export interface BadgeSlots {
  /** 被附着的目标元素；未提供时以独立行内模式渲染 */
  default?: () => unknown;
  /** 自定义角标/徽章内容（优先级高于 `value`） */
  content?: () => unknown;
  /** 状态模式下的自定义说明文案（优先级高于 `text`） */
  text?: () => unknown;
}

/** 徽标暴露方法与属性 */
export interface BadgeExpose {
  /** 根节点 DOM 元素 */
  el: () => HTMLElement | undefined;
  /** 格式化后的展示文案（如 `99+`） */
  displayValue: () => string;
  /** 当前徽标指示器是否可见 */
  isVisible: () => boolean;
}

export type BadgeInstance = InstanceType<typeof PlBadge>;
