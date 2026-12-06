/** @module Progress */
import type { Component } from 'vue';
import { InferVueDefaults } from '@peili-ui/shared';
import type PlProgress from './progress.vue';

export type ProgressType = 'line' | 'circle' | 'dashboard';

export type ProgressVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'destructive'
  | 'info';

export type ProgressSize = 'xs' | 'small' | 'default' | 'large';

export type ProgressTag = string | Component;

export interface ProgressSlotScope {
  /** 规范化后的进度百分比（0–100） */
  percentage: number;
  /** 当前语义变体 */
  variant: ProgressVariant;
  /** 是否为不确定进度态 */
  indeterminate: boolean;
}

/** 进度条组件属性 */
export interface ProgressProps {
  /**
   * 进度百分比（0–100，超出范围自动钳制）
   * @default 0
   */
  percentage?: number;

  /**
   * 展示形态：`line`（线形）、`circle`（环形）、`dashboard`（仪表盘弧形）
   * @default 'line'
   */
  type?: ProgressType;

  /**
   * 语义状态变体（由主题语义 token 驱动颜色）
   * @default 'default'
   */
  variant?: ProgressVariant;

  /**
   * 尺寸预设（线形控制轨道高度与字号；环形/仪表盘控制直径、描边粗细与中心字号）
   * @default 'default'
   */
  size?: ProgressSize;

  /**
   * 是否处于不确定进度态（原生 `<progress>` 省略 `value` 属性并展示循环动画）
   * @default false
   */
  indeterminate?: boolean;

  /**
   * 线形进度条是否显示进度文案（环形与仪表盘控制中心文案显隐）
   * @default true
   */
  showText?: boolean;

  /**
   * 线形进度条是否将进度文案置于进度条内部（仅 `type="line"` 生效）
   * @default false
   */
  textInside?: boolean;

  /**
   * 当 `variant` 为 `success`、`warning` 或 `destructive` 时，是否以状态图标替代百分比文字
   * @default false
   */
  showStatusIcon?: boolean;

  /**
   * 自定义进度文案格式化函数（返回文案会自动同步到 `<progress>` 的 `aria-valuetext`）
   */
  format?: (percentage: number) => string;

  /**
   * 线形进度条是否展示斜纹样式（仅 `type="line"` 生效）
   * @default false
   */
  striped?: boolean;

  /**
   * 斜纹是否启用流动动画（需配合 `striped` 使用，遵循 `prefers-reduced-motion`）
   * @default false
   */
  stripedFlow?: boolean;

  /**
   * 线形进度条分段数量（大于 1 时以等宽刻度分段展示，仅 `type="line"` 生效）
   */
  steps?: number;

  /**
   * 自定义进度条粗细（单位 `px`；线形为轨道高度，环形/仪表盘为环宽）
   */
  strokeWidth?: number;

  /**
   * 自定义环形或仪表盘外径尺寸（单位 `px`，仅 `type="circle"` / `"dashboard"` 生效）
   */
  width?: number;

  /**
   * 自定义填充色（支持 CSS 颜色值或渐变，建议优先使用语义 token / `variant`）
   */
  color?: string;

  /**
   * 自定义轨道底色（支持 CSS 颜色值）
   */
  trackColor?: string;

  /**
   * 是否占满容器宽度；未指定时线形默认为 `true`，环形/仪表盘默认为 `false`
   */
  block?: boolean;

  /**
   * 原生 `<progress>` 的无障碍名称（未提供 `#label` 插槽或 `ariaLabelledby` 时生效）
   * @default ''
   */
  label?: string;

  /**
   * 关联外部标题元素的 ID（透传为 `<progress>` 的 `aria-labelledby`）
   */
  ariaLabelledby?: string;

  /**
   * 显式指定 `<progress>` 的 `aria-valuetext`
   */
  ariaValuetext?: string;

  /**
   * 自定义根节点元素标签或组件
   * @default 'div'
   */
  as?: ProgressTag;
}

export function defaultProgressProps(): InferVueDefaults<ProgressProps> {
  return {
    percentage: 0,
    type: 'line',
    variant: 'default',
    size: 'default',
    indeterminate: false,
    showText: true,
    textInside: false,
    showStatusIcon: false,
    format: undefined,
    striped: false,
    stripedFlow: false,
    steps: undefined,
    strokeWidth: undefined,
    width: undefined,
    color: undefined,
    trackColor: undefined,
    block: undefined,
    label: '',
    ariaLabelledby: undefined,
    ariaValuetext: undefined,
    as: 'div',
  };
}

/** 进度条插槽 */
export interface ProgressSlots {
  /** 自定义进度文案或环形中心内容 */
  default?: (scope: ProgressSlotScope) => unknown;
  /** 可见标题标签（自动通过 `aria-labelledby` 关联至原生 `<progress>`） */
  label?: () => unknown;
  /** 进度指示器前置内容 */
  prefix?: () => unknown;
  /** 进度指示器后置内容 */
  suffix?: () => unknown;
}

/** 进度条暴露方法 */
export interface ProgressExpose {
  /** 根节点 DOM 元素 */
  el: () => HTMLElement | undefined;
  /** 内部原生 `<progress>` 元素 */
  progressEl: () => HTMLProgressElement | undefined;
}

export type ProgressInstance = InstanceType<typeof PlProgress>;
