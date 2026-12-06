/** @module Card */
import type { Component } from 'vue';
import { InferVueDefaults } from '@peili-ui/shared';
import type PlCard from './card.vue';
import type PlCardGroup from './card-group.vue';

export type CardVariant =
  | 'default'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'primary'
  | 'destructive'
  | 'success'
  | 'warning'
  | 'info';

export type CardSize = 'xs' | 'small' | 'default' | 'large';

export type CardShadow = 'never' | 'hover' | 'always';

export type CardLayout = 'vertical' | 'horizontal' | 'responsive';

export type CardHeadingTag = 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div';

export type CardTag = string | Component;

/** 卡片组件属性 */
export interface CardProps {
  /**
   * 卡片标题文本（未提供 `#title` 插槽时使用）
   * @default ''
   */
  title?: string;

  /**
   * 卡片副标题或摘要说明（未提供 `#subtitle` 插槽时使用）
   * @default ''
   */
  subtitle?: string;

  /**
   * 标题元素标签，便于融入当前页面的标题层级
   * @default 'h3'
   */
  titleAs?: CardHeadingTag;

  /**
   * 语义外观变体（在 `PlCardGroup` 内时可从组继承）
   * @default 'default'
   */
  variant?: CardVariant;

  /**
   * 尺寸（控制内边距、字号、间距与圆角；在 `PlCardGroup` 内时可从组继承）
   * @default 'default'
   */
  size?: CardSize;

  /**
   * 阴影展示时机：`never`（无阴影）、`hover`（悬停显现）、`always`（常驻阴影）
   * （在 `PlCardGroup` 内时可从组继承）
   * @default 'never'
   */
  shadow?: CardShadow;

  /**
   * 布局模式：`vertical`（纵向堆叠）、`horizontal`（横向分栏）或 `responsive`（基于容器查询自动切换）
   * @default 'vertical'
   */
  layout?: CardLayout;

  /**
   * 是否显示边框（在 `PlCardGroup` 内时可从组继承）
   * @default true
   */
  bordered?: boolean;

  /**
   * 是否在头部、主体与底部之间显示分隔线（在 `PlCardGroup` 内时可从组继承）
   * @default false
   */
  divided?: boolean;

  /**
   * 是否启用悬停交互反馈（在 `PlCardGroup` 内时可从组继承）
   * @default false
   */
  hoverable?: boolean;

  /**
   * 是否为可点击卡片（触发动作而非跳转时配合原生点击/键盘行为使用）
   * @default false
   */
  clickable?: boolean;

  /**
   * 是否处于选中态（用于选项卡片，仅改变颜色与阴影，不引发布局抖动）
   * @default false
   */
  selected?: boolean;

  /**
   * 是否禁用（阻止点击与链接跳转，设置 `aria-disabled="true"`；在 `PlCardGroup` 内时可从组继承）
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否处于加载中（展示加载指示器、设置 `aria-busy="true"` 并阻止交互）
   * @default false
   */
  loading?: boolean;

  /**
   * 跳转链接地址；当卡片不含独立头部/底部操作时整卡渲染为 `<a>`，含独立操作时自动转为标题延展链接（Stretched Link）
   */
  href?: string;

  /**
   * 强制使用标题延展链接模式（保留 `<article>` 语义并将主链接点击热区延展至整卡）
   * @default false
   */
  stretchedLink?: boolean;

  /**
   * 链接打开方式；为 `_blank` 时自动补充 `rel="noopener noreferrer"`
   */
  target?: string;

  /**
   * 链接关系属性
   */
  rel?: string;

  /**
   * 自定义根节点元素标签或组件；默认渲染语义化 `<article>`
   */
  as?: CardTag;

  /**
   * 是否透传属性与事件至默认插槽的唯一子元素
   * @default false
   */
  asChild?: boolean;
}

export function defaultCardProps(): InferVueDefaults<CardProps> {
  return {
    title: '',
    subtitle: '',
    titleAs: 'h3',
    variant: undefined,
    size: undefined,
    shadow: undefined,
    layout: 'vertical',
    bordered: undefined,
    divided: undefined,
    hoverable: undefined,
    clickable: false,
    selected: false,
    disabled: undefined,
    loading: false,
    href: undefined,
    stretchedLink: false,
    target: undefined,
    rel: undefined,
    as: undefined,
    asChild: false,
  };
}

/** 卡片事件 */
export interface CardEmits {
  /** 点击卡片时触发 */
  (e: 'click', event: MouseEvent): void;
}

/** 卡片插槽 */
export interface CardSlots {
  /** 卡片主体内容 */
  default?: () => unknown;
  /** 封面媒体区域（图片、视频或自定义首图） */
  cover?: () => unknown;
  /** 自定义整个头部区域 */
  header?: () => unknown;
  /** 自定义标题内容 */
  title?: () => unknown;
  /** 自定义副标题内容 */
  subtitle?: () => unknown;
  /** 头部右侧附加操作区 */
  extra?: () => unknown;
  /** 底部操作或元信息区域 */
  footer?: () => unknown;
  /** 自定义加载指示器 */
  loading?: () => unknown;
}

/** 卡片暴露方法 */
export interface CardExpose {
  /** 根节点 DOM 元素 */
  el: () => HTMLElement | undefined;
}

/** 卡片组属性 */
export interface CardGroupProps {
  /**
   * 列数配置：数字为固定等宽列，`'auto'` 为响应式自适应网格
   * @default 'auto'
   */
  columns?: number | 'auto';

  /**
   * 自适应网格模式下的最小列宽（如 `'260px'`）
   * @default '260px'
   */
  minColumnWidth?: string;

  /**
   * 是否启用同行卡片区域等高对齐
   * @default false
   */
  alignRows?: boolean;

  /**
   * 统一设置组内卡片的语义变体
   */
  variant?: CardVariant;

  /**
   * 统一设置组内卡片的尺寸
   */
  size?: CardSize;

  /**
   * 统一设置组内卡片的阴影策略
   */
  shadow?: CardShadow;

  /**
   * 统一设置组内卡片是否显示边框
   */
  bordered?: boolean;

  /**
   * 统一设置组内卡片是否启用悬停效果
   */
  hoverable?: boolean;

  /**
   * 统一设置组内卡片是否显示区域分隔线
   */
  divided?: boolean;

  /**
   * 统一禁用组内卡片
   * @default false
   */
  disabled?: boolean;
}

export function defaultCardGroupProps(): InferVueDefaults<CardGroupProps> {
  return {
    columns: 'auto',
    minColumnWidth: '260px',
    alignRows: false,
    variant: undefined,
    size: undefined,
    shadow: undefined,
    bordered: undefined,
    hoverable: undefined,
    divided: undefined,
    disabled: false,
  };
}

/** 卡片组插槽 */
export interface CardGroupSlots {
  /** 卡片列表 */
  default?: () => unknown;
}

export type CardInstance = InstanceType<typeof PlCard>;
export type CardGroupInstance = InstanceType<typeof PlCardGroup>;
