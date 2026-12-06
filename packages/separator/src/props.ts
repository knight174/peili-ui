/** @module Separator */
import type { Component } from 'vue';
import { InferVueDefaults } from '@peili-ui/shared';
import type PlSeparator from './separator.vue';

export type SeparatorOrientation = 'horizontal' | 'vertical';

export type SeparatorVariant =
  | 'default'
  | 'muted'
  | 'primary'
  | 'destructive'
  | 'success'
  | 'warning'
  | 'info';

export type SeparatorLineStyle = 'solid' | 'dashed' | 'dotted';

export type SeparatorSize = 'xs' | 'small' | 'default' | 'large';

export type SeparatorLabelPlacement = 'start' | 'center' | 'end';

export type SeparatorTag = string | Component;

/** 分割线组件属性 */
export interface SeparatorProps {
  /**
   * 分割线方向：`horizontal`（水平）或 `vertical`（垂直）
   * @default 'horizontal'
   */
  orientation?: SeparatorOrientation;

  /**
   * 语义外观变体
   * @default 'default'
   */
  variant?: SeparatorVariant;

  /**
   * 线条样式：`solid`（实线）、`dashed`（虚线）或 `dotted`（点线）
   * @default 'solid'
   */
  lineStyle?: SeparatorLineStyle;

  /**
   * 尺寸（控制外边距、粗细与内嵌文案字号）
   * @default 'default'
   */
  size?: SeparatorSize;

  /**
   * 水平分割线内嵌文案（未提供默认插槽时使用）
   * @default ''
   */
  label?: string;

  /**
   * 水平分割线内嵌文案的逻辑对齐位置
   * @default 'center'
   */
  labelPlacement?: SeparatorLabelPlacement;

  /**
   * 是否仅作为视觉装饰；设为 `true` 时输出 `role="none"` 并对辅助技术隐藏
   * @default false
   */
  decorative?: boolean;

  /**
   * 是否在水平分割线两端留出内缩边距
   * @default false
   */
  inset?: boolean;

  /**
   * 自定义根节点元素标签或组件；默认在无文案的语义水平分割线上渲染原生 `<hr>`
   */
  as?: SeparatorTag;
}

export function defaultSeparatorProps(): InferVueDefaults<SeparatorProps> {
  return {
    orientation: 'horizontal',
    variant: 'default',
    lineStyle: 'solid',
    size: 'default',
    label: '',
    labelPlacement: 'center',
    decorative: false,
    inset: false,
    as: undefined,
  };
}

/** 分割线插槽 */
export interface SeparatorSlots {
  /** 水平分割线内嵌文案或自定义内容 */
  default?: () => unknown;
}

/** 分割线暴露方法 */
export interface SeparatorExpose {
  /** 根节点 DOM 元素 */
  el: () => HTMLElement | undefined;
}

export type SeparatorInstance = InstanceType<typeof PlSeparator>;
