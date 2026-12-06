/** @module Empty */
import type { Component } from 'vue';
import { InferVueDefaults } from '@peili-ui/shared';
import type PlEmpty from './empty.vue';

export type EmptyVariant =
  | 'default'
  | 'secondary'
  | 'primary'
  | 'destructive'
  | 'success'
  | 'warning'
  | 'info';

export type EmptyPreset = 'default' | 'search' | 'network' | 'permission' | 'simple';

export type EmptySurface = 'plain' | 'card' | 'dashed';

export type EmptySize = 'xs' | 'small' | 'default' | 'large';

export type EmptyLayout = 'vertical' | 'horizontal';

export type EmptyRole = 'status' | 'region' | 'none';

export type EmptyTag = string | Component;

/** 空状态组件属性 */
export interface EmptyProps {
  /**
   * 标题文案（未提供 `#title` 插槽时使用）
   * @default ''
   */
  title?: string;

  /**
   * 描述文案（未提供 `#description` 插槽时使用；若标题与描述均为空且未传插槽则默认显示「暂无数据」）
   * @default ''
   */
  description?: string;

  /**
   * 预设空状态插画：`default`（暂无数据）、`search`（搜索无结果）、`network`（网络异常）、`permission`（无权限）、`simple`（极简）
   * @default 'default'
   */
  preset?: EmptyPreset;

  /**
   * 语义色调变体（控制插画与图标强调色）
   * @default 'default'
   */
  variant?: EmptyVariant;

  /**
   * 容器外观：`plain`（透明无边框）、`card`（卡片背景与实线边框）、`dashed`（虚线占位边框）
   * @default 'plain'
   */
  surface?: EmptySurface;

  /**
   * 尺寸（控制内边距、插画大小、字号与间距）
   * @default 'default'
   */
  size?: EmptySize;

  /**
   * 排列方向：`vertical`（居中纵向）或 `horizontal`（紧凑横向）
   * @default 'vertical'
   */
  layout?: EmptyLayout;

  /**
   * 是否占满容器宽度
   * @default true
   */
  block?: boolean;

  /**
   * 自定义插画图片地址（优先级低于 `#image` 插槽）
   */
  image?: string;

  /**
   * 自定义插画图片的替代文本（装饰性图片保持空字符串即可）
   * @default ''
   */
  imageAlt?: string;

  /**
   * 自定义插画尺寸（数字按 `px` 处理，字符串支持任意 CSS 长度）
   */
  imageSize?: number | string;

  /**
   * 使用 `PlIcon` 图标名称替代内置插画
   */
  icon?: string;

  /**
   * 是否处于加载态（展示加载指示器并设置 `aria-busy="true"`）
   * @default false
   */
  loading?: boolean;

  /**
   * 容器无障碍角色；设为 `'status'` 可向辅助技术礼貌播报状态变化，默认 `'none'`
   * @default 'none'
   */
  role?: EmptyRole;

  /**
   * 自定义根节点元素标签或组件
   * @default 'div'
   */
  as?: EmptyTag;
}

export function defaultEmptyProps(): InferVueDefaults<EmptyProps> {
  return {
    title: '',
    description: '',
    preset: 'default',
    variant: 'default',
    surface: 'plain',
    size: 'default',
    layout: 'vertical',
    block: true,
    image: undefined,
    imageAlt: '',
    imageSize: undefined,
    icon: undefined,
    loading: false,
    role: 'none',
    as: 'div',
  };
}

/** 空状态插槽 */
export interface EmptySlots {
  /** 底部操作区内容（如按钮、刷新入口） */
  default?: () => unknown;
  /** 自定义插画区域 */
  image?: () => unknown;
  /** 自定义图标区域 */
  icon?: () => unknown;
  /** 自定义标题内容 */
  title?: () => unknown;
  /** 自定义描述内容 */
  description?: () => unknown;
  /** 底部扩展操作区（位于默认插槽之后） */
  extra?: () => unknown;
  /** 自定义加载指示器 */
  loading?: () => unknown;
}

/** 空状态暴露方法 */
export interface EmptyExpose {
  /** 根节点 DOM 元素 */
  el: () => HTMLElement | undefined;
}

export type EmptyInstance = InstanceType<typeof PlEmpty>;
