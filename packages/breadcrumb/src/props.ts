/** @module Breadcrumb */
import type { Component } from 'vue';
import { InferVueDefaults } from '@peili-ui/shared';
import type PlBreadcrumb from './breadcrumb.vue';
import type PlBreadcrumbItem from './breadcrumb-item.vue';

export type BreadcrumbVariant = 'default' | 'pills' | 'bar' | 'ghost';

export type BreadcrumbSize = 'xs' | 'small' | 'default' | 'large';

export type BreadcrumbTag = string | Component;

/** 数据驱动模式下的单条面包屑配置 */
export interface BreadcrumbItemData {
  /** 唯一标识（可选，默认取索引） */
  key?: string | number;

  /** 显示文本 */
  label: string;

  /** 链接地址 */
  href?: string;

  /** 链接打开方式 */
  target?: string;

  /** 链接关系属性 */
  rel?: string;

  /** 是否禁用 */
  disabled?: boolean;

  /** 是否为当前页（未设置时自动以末项为准） */
  current?: boolean;
}

/** 面包屑容器组件的属性 */
export interface BreadcrumbProps {
  /**
   * 数据驱动模式的条目列表（也可直接使用默认插槽放置多个 `PlBreadcrumbItem`）
   */
  items?: BreadcrumbItemData[];

  /**
   * 字符分隔符（通过 CSS 生成并附带空替代文本，对读屏完全透明）；设为 `'chevron'` 时渲染矢量尖括号分隔符
   * @default '/'
   */
  separator?: string;

  /**
   * 外观变体
   * @default 'default'
   */
  variant?: BreadcrumbVariant;

  /**
   * 尺寸
   * @default 'default'
   */
  size?: BreadcrumbSize;

  /**
   * 最多展示的条目数（仅在 `items` 数据模式下生效，超出后自动折叠中间项为展开按钮）
   */
  maxItems?: number;

  /**
   * 折叠时头部保留的条目数
   * @default 1
   */
  itemsBeforeCollapse?: number;

  /**
   * 折叠时尾部保留的条目数
   * @default 2
   */
  itemsAfterCollapse?: number;

  /**
   * 祖先条目的最大宽度（如 `'140px'`），超出单行省略；当前页永远不会被截断
   */
  maxItemWidth?: string;

  /**
   * 是否统一禁用所有条目（子项显式设置时以子项为准）
   * @default false
   */
  disabled?: boolean;

  /**
   * `<nav>` 导航地标的无障碍名称（`aria-label`）
   * @default '面包屑'
   */
  ariaLabel?: string;

  /**
   * 展开折叠路径按钮的无障碍名称
   * @default '展开被折叠的路径'
   */
  expandLabel?: string;
}

/** @hidden */
export function defaultBreadcrumbProps() {
  return {
    separator: '/',
    variant: 'default' as BreadcrumbVariant,
    size: 'default' as BreadcrumbSize,
    maxItems: undefined as number | undefined,
    itemsBeforeCollapse: 1,
    itemsAfterCollapse: 2,
    maxItemWidth: undefined as string | undefined,
    disabled: false,
    ariaLabel: '面包屑',
    expandLabel: '展开被折叠的路径',
  } satisfies InferVueDefaults<BreadcrumbProps>;
}

/** 面包屑容器组件的事件 */
export interface BreadcrumbEmits {
  /** 数据模式下点击某个条目时触发 */
  (event: 'item-click', item: BreadcrumbItemData, e: MouseEvent): void;

  /** 点击省略按钮展开被折叠的中间条目时触发 */
  (event: 'expand'): void;
}

/** 面包屑容器组件的插槽信息 */
export interface BreadcrumbSlots {
  /** 面包屑条目列表（推荐放入多个 `PlBreadcrumbItem`） */
  default?(): any;

  /** 自定义全局分隔符（渲染为 `aria-hidden="true"` 装饰元素） */
  separator?(): any;
}

/** 面包屑容器组件对外暴露的方法 */
export interface BreadcrumbExpose {
  /** 展开所有被折叠的中间条目 */
  expand: () => void;

  /** 重新折叠中间条目 */
  collapse: () => void;

  /** 获取根节点 `<nav>` DOM 元素 */
  el: () => HTMLElement | undefined;
}

/** 面包屑子项组件的属性 */
export interface BreadcrumbItemProps {
  /**
   * 链接地址。传入后若未显式指定 `as`，自动渲染为 `<a>`
   */
  href?: string;

  /**
   * 链接打开方式（`'_blank'` 且未指定 `rel` 时自动补充 `'noopener noreferrer'`）
   */
  target?: string;

  /**
   * 链接关系属性
   */
  rel?: string;

  /**
   * 自定义渲染的标签名或组件（如 `'a'`、`RouterLink`）
   */
  as?: BreadcrumbTag;

  /**
   * 将样式、交互与 `aria-current` 属性直接合并到默认插槽的单个子元素上
   * @default false
   */
  asChild?: boolean;

  /**
   * 是否为当前所在页面（设置 `aria-current="page"` 并应用当前页样式）
   * @default false
   */
  current?: boolean;

  /**
   * 是否禁用该条目（未显式设置时继承自 `PlBreadcrumb`）
   */
  disabled?: boolean;
}

/** @hidden */
export function defaultBreadcrumbItemProps() {
  return {
    href: undefined as string | undefined,
    target: undefined as string | undefined,
    rel: undefined as string | undefined,
    asChild: false,
    current: false,
    disabled: undefined as boolean | undefined,
  } satisfies InferVueDefaults<BreadcrumbItemProps>;
}

/** 面包屑子项组件的事件 */
export interface BreadcrumbItemEmits {
  /** 点击条目时触发（禁用状态不触发） */
  (event: 'click', e: MouseEvent): void;
}

/** 面包屑子项组件的插槽信息 */
export interface BreadcrumbItemSlots {
  /** 条目内容 */
  default?(): any;

  /** 条目前置内容（如首页图标） */
  prefix?(): any;

  /** 条目后置内容 */
  suffix?(): any;

  /** 覆盖该项前置分隔符 */
  separator?(): any;
}

export type BreadcrumbInstance = InstanceType<typeof PlBreadcrumb>;
export type BreadcrumbItemInstance = InstanceType<typeof PlBreadcrumbItem>;
