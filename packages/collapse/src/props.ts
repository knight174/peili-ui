/** @module Collapse */
import type { Component } from 'vue';
import { InferVueDefaults } from '@peili-ui/shared';
import type PlCollapse from './collapse.vue';
import type PlCollapseItem from './collapse-item.vue';

export type CollapseKey = string | number;

export type CollapseValue = CollapseKey | CollapseKey[] | null;

export type CollapseVariant = 'default' | 'card' | 'ghost' | 'filled';

export type CollapseSize = 'xs' | 'small' | 'default' | 'large';

export type CollapseIconPosition = 'start' | 'end';

export type CollapseHeadingTag = 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export type CollapseBeforeToggle = (
  name: CollapseKey,
  nextOpen: boolean,
) => boolean | Promise<boolean>;

/** 折叠面板 / 手风琴容器组件的属性 */
export interface CollapseProps {
  /**
   * 当前展开项的标识（多选为数组，手风琴模式下可为单个值或单元素数组），支持 v-model 双向绑定
   */
  modelValue?: CollapseValue;

  /**
   * 非受控模式下的默认展开项
   */
  defaultValue?: CollapseValue;

  /**
   * 是否启用手风琴互斥模式（同一时间仅展开一项，并自动为原生 `<details>` 绑定唯一组 `name`）
   * @default false
   */
  accordion?: boolean;

  /**
   * 手风琴模式下是否允许收起当前唯一展开项；设为 `false` 时始终保持一项展开
   * @default true
   */
  collapsible?: boolean;

  /**
   * 外观变体
   * @default 'default'
   */
  variant?: CollapseVariant;

  /**
   * 尺寸
   * @default 'default'
   */
  size?: CollapseSize;

  /**
   * 展开箭头图标所在位置（`start` 紧邻标题左侧便于纵向扫读，`end` 位于右侧）
   * @default 'start'
   */
  iconPosition?: CollapseIconPosition;

  /**
   * 是否禁用全部折叠项（子项显式设置时以子项为准）
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否支持浏览器「页内查找」自动展开折叠内容；设为 `false` 时隐藏内容不参与页内搜索
   * @default true
   */
  searchable?: boolean;

  /**
   * 为每个折叠项指定语义化标题标签（如 `'h3'`）。指定后自动切换为标题包裹 `<button>` 的无障碍模式，避免在 `<summary>` 内嵌套标题
   */
  headingAs?: CollapseHeadingTag;

  /**
   * 展开/收起前守卫钩子，返回 `false` 或 resolve 为 `false` 可阻止切换
   */
  beforeToggle?: CollapseBeforeToggle;

  /**
   * 自定义容器根节点标签或组件（设置 `ariaLabel` 或 `ariaLabelledby` 时默认使用 `'section'`，否则为 `'div'`）
   */
  as?: string | Component;

  /**
   * 整个折叠面板组的无障碍名称（仅当作为独立页面区块时建议设置）
   */
  ariaLabel?: string;

  /**
   * 关联外部标题元素的 ID 作为折叠面板组的无障碍名称
   */
  ariaLabelledby?: string;
}

/** @hidden */
export function defaultCollapseProps() {
  return {
    accordion: false,
    collapsible: true,
    variant: 'default' as CollapseVariant,
    size: 'default' as CollapseSize,
    iconPosition: 'start' as CollapseIconPosition,
    disabled: false,
    searchable: true,
    headingAs: undefined as CollapseHeadingTag | undefined,
    beforeToggle: undefined as CollapseBeforeToggle | undefined,
    ariaLabel: undefined as string | undefined,
    ariaLabelledby: undefined as string | undefined,
  } satisfies InferVueDefaults<CollapseProps>;
}

/** 折叠面板 / 手风琴容器组件的事件 */
export interface CollapseEmits {
  /** 展开项变化时触发（用于 v-model） */
  (event: 'update:modelValue', value: CollapseValue): void;

  /** 展开项变化时触发 */
  (event: 'change', value: CollapseValue): void;
}

/** 折叠面板 / 手风琴容器组件的插槽信息 */
export interface CollapseSlots {
  /** 折叠项列表（推荐放入多个 `PlCollapseItem` / `PlAccordionItem`） */
  default?(): any;
}

/** 折叠面板 / 手风琴容器组件对外暴露的方法 */
export interface CollapseExpose {
  /** 切换指定项的展开状态 */
  toggle: (name: CollapseKey, forceOpen?: boolean) => Promise<boolean>;

  /** 展开全部可用折叠项（仅非手风琴模式生效） */
  expandAll: () => void;

  /** 收起全部折叠项 */
  collapseAll: () => void;

  /** 获取根节点 DOM 元素 */
  el: () => HTMLElement | undefined;
}

/** 折叠面板子项的属性 */
export interface CollapseItemProps {
  /**
   * 折叠项唯一标识，与 `PlCollapse` 的 `modelValue` 对应
   */
  name: CollapseKey;

  /**
   * 标题文本（也可通过 `#title` 插槽自定义）
   * @default ''
   */
  title?: string;

  /**
   * 是否禁用该折叠项（未显式设置时继承自 `PlCollapse`）
   */
  disabled?: boolean;

  /**
   * 是否处于加载中状态（展示加载指示器并设置 `aria-busy="true"`，阻止切换）
   * @default false
   */
  loading?: boolean;

  /**
   * 展开箭头图标位置（未显式设置时继承自 `PlCollapse`）
   */
  iconPosition?: CollapseIconPosition;

  /**
   * 覆盖该项的语义标题标签（未显式设置时继承自 `PlCollapse`）
   */
  headingAs?: CollapseHeadingTag;
}

/** @hidden */
export function defaultCollapseItemProps() {
  return {
    title: '',
    disabled: undefined as boolean | undefined,
    loading: false,
    iconPosition: undefined as CollapseIconPosition | undefined,
    headingAs: undefined as CollapseHeadingTag | undefined,
  } satisfies InferVueDefaults<Omit<CollapseItemProps, 'name'>>;
}

/** 折叠面板子项的事件 */
export interface CollapseItemEmits {
  /** 该折叠项展开/收起状态变化时触发 */
  (event: 'toggle', open: boolean): void;
}

/** 折叠面板子项的插槽信息 */
export interface CollapseItemSlots {
  /** 展开后的内容主体 */
  default?(): any;

  /** 自定义标题内容 */
  title?(): any;

  /** 标题前置内容（如图标或状态点） */
  prefix?(): any;

  /** 标题右侧附加操作区（点击不会触发展开/收起） */
  extra?(): any;

  /** 自定义展开箭头图标 */
  icon?(props: { open: boolean }): any;
}

/** 折叠面板子项对外暴露的方法 */
export interface CollapseItemExpose {
  /** 切换该项展开状态 */
  toggle: (forceOpen?: boolean) => Promise<boolean>;

  /** 聚焦该项触发器 */
  focus: () => void;

  /** 获取根节点 DOM 元素 */
  el: () => HTMLElement | undefined;
}

export type CollapseInstance = InstanceType<typeof PlCollapse>;
export type CollapseItemInstance = InstanceType<typeof PlCollapseItem>;
