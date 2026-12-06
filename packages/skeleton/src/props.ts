/** @module Skeleton */
import type { Component } from 'vue';
import { InferVueDefaults } from '@peili-ui/shared';
import type PlSkeleton from './skeleton.vue';
import type PlSkeletonItem from './skeleton-item.vue';

export type SkeletonVariant = 'default' | 'secondary' | 'card';

export type SkeletonSize = 'xs' | 'small' | 'default' | 'large';

export type SkeletonAnimation = 'wave' | 'pulse' | 'none';

export type SkeletonAvatarShape = 'circle' | 'square';

export type SkeletonItemVariant =
  | 'text'
  | 'title'
  | 'rect'
  | 'circle'
  | 'image'
  | 'button'
  | 'avatar'
  | 'caption';

export type SkeletonTag = string | Component;

export interface SkeletonTemplateSlotScope {
  /** 当前重复项索引（从 0 开始） */
  index: number;
}

/** 骨架屏容器属性 */
export interface SkeletonProps {
  /**
   * 是否展示骨架屏；为 `false` 时渲染默认插槽中的真实内容
   * @default true
   */
  loading?: boolean;

  /**
   * 是否开启动画（关闭时等价于 `animation="none"`）
   * @default true
   */
  animated?: boolean;

  /**
   * 占位动画风格：`wave`（流光扫过）、`pulse`（柔和呼吸）、`none`（静态无动画）；
   * 自动遵循 `prefers-reduced-motion`
   * @default 'wave'
   */
  animation?: SkeletonAnimation;

  /**
   * 视觉外观：`default`（标准柔和底色）、`secondary`（稍深对比度）、`card`（卡片容器包裹）
   * @default 'default'
   */
  variant?: SkeletonVariant;

  /**
   * 尺寸预设（统一控制行高、头像大小、按钮高度与间距，并向子级 `PlSkeletonItem` 透传）
   * @default 'default'
   */
  size?: SkeletonSize;

  /**
   * 内置默认布局的段落行数（末行自动缩窄以贴近真实排版）
   * @default 3
   */
  rows?: number;

  /**
   * 内置默认布局是否显示标题占位条
   * @default true
   */
  title?: boolean;

  /**
   * 内置默认布局是否显示左侧头像占位
   * @default false
   */
  avatar?: boolean;

  /**
   * 内置默认布局中头像占位的形状
   * @default 'circle'
   */
  avatarShape?: SkeletonAvatarShape;

  /**
   * 文本/标题/按钮占位条是否启用全圆角胶囊样式（向子级 `PlSkeletonItem` 透传）
   * @default false
   */
  round?: boolean;

  /**
   * 重复渲染骨架块的数量（适用于列表、卡片网格占位）
   * @default 1
   */
  count?: number;

  /**
   * 防闪烁延迟（毫秒）；大于 `0` 时在 `loading` 持续超过该时长后才展示骨架屏，避免瞬时闪屏
   * @default 0
   */
  throttle?: number;

  /**
   * 是否占满容器宽度
   * @default true
   */
  block?: boolean;

  /**
   * 可选的无障碍加载状态说明（传入后在加载态下通过屏幕阅读器可见的状态节点播报；默认空，不产生冗余播报）
   * @default ''
   */
  loadingLabel?: string;

  /**
   * 自定义根节点元素标签或组件
   * @default 'div'
   */
  as?: SkeletonTag;
}

export function defaultSkeletonProps(): InferVueDefaults<SkeletonProps> {
  return {
    loading: true,
    animated: true,
    animation: 'wave',
    variant: 'default',
    size: 'default',
    rows: 3,
    title: true,
    avatar: false,
    avatarShape: 'circle',
    round: false,
    count: 1,
    throttle: 0,
    block: true,
    loadingLabel: '',
    as: 'div',
  };
}

/** 骨架屏插槽 */
export interface SkeletonSlots {
  /** 加载完成后展示的真实业务内容 */
  default?: () => unknown;
  /** 自定义骨架屏模板（配合 `PlSkeletonItem` 自由编排，按 `count` 重复渲染） */
  template?: (scope: SkeletonTemplateSlotScope) => unknown;
}

/** 骨架屏暴露方法 */
export interface SkeletonExpose {
  /** 根节点 DOM 元素 */
  el: () => HTMLElement | undefined;
  /** 当前实际是否处于骨架展示态（包含 `throttle` 延迟状态） */
  isLoading: () => boolean;
}

/** 骨架屏原子占位项属性 */
export interface SkeletonItemProps {
  /**
   * 占位形态：`text`、`title`、`rect`、`circle`、`image`、`button`、`avatar`、`caption`
   * @default 'text'
   */
  variant?: SkeletonItemVariant;

  /**
   * 尺寸预设；未传时继承父级 `PlSkeleton` 的 `size`
   */
  size?: SkeletonSize;

  /**
   * 是否开启动画；未传时继承父级 `PlSkeleton` 的 `animated`
   */
  animated?: boolean;

  /**
   * 动画风格；未传时继承父级 `PlSkeleton` 的 `animation`
   */
  animation?: SkeletonAnimation;

  /**
   * 是否启用全圆角胶囊样式；未传时继承父级 `PlSkeleton` 的 `round`
   */
  round?: boolean;

  /**
   * 自定义宽度（数字按 `px` 处理，字符串支持任意 CSS 长度或百分比）
   */
  width?: number | string;

  /**
   * 自定义高度（数字按 `px` 处理，字符串支持任意 CSS 长度）
   */
  height?: number | string;

  /**
   * 自定义宽高比（如 `'16 / 9'`、`'1 / 1'`），适用于图片或媒体卡片占位
   */
  aspectRatio?: string;

  /**
   * 自定义元素标签或组件
   * @default 'div'
   */
  as?: SkeletonTag;
}

export function defaultSkeletonItemProps(): InferVueDefaults<SkeletonItemProps> {
  return {
    variant: 'text',
    size: undefined,
    animated: undefined,
    animation: undefined,
    round: undefined,
    width: undefined,
    height: undefined,
    aspectRatio: undefined,
    as: 'div',
  };
}

export type SkeletonInstance = InstanceType<typeof PlSkeleton>;
export type SkeletonItemInstance = InstanceType<typeof PlSkeletonItem>;
