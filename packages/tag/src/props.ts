/** @module Tag */
import type { Component } from 'vue';
import { InferVueDefaults } from '@peili-ui/shared';
import type PlTag from './tag.vue';
import type PlTagGroup from './tag-group.vue';

export type TagVariant =
  | 'default'
  | 'secondary'
  | 'inverted'
  | 'primary'
  | 'destructive'
  | 'success'
  | 'warning'
  | 'info';

export type TagAppearance = 'soft' | 'outline' | 'solid';

export type TagSize = 'xs' | 'small' | 'default' | 'large';

export type TagTag = string | Component;

export type TagValue = string | number;

export type TagBeforeClose = () => boolean | void | Promise<boolean | void>;

/** 标签组件属性 */
export interface TagProps {
  /**
   * 语义外观变体（在 `PlTagGroup` 内时可从组继承）
   * @default 'default'
   */
  variant?: TagVariant;

  /**
   * 视觉层级风格：`soft`（柔和浅底）、`outline`（描边）、`solid`（实色填充）
   * （在 `PlTagGroup` 内时可从组继承）
   * @default 'soft'
   */
  appearance?: TagAppearance;

  /**
   * 尺寸（控制高度、内边距、字号、图标与圆角；在 `PlTagGroup` 内时可从组继承）
   * @default 'default'
   */
  size?: TagSize;

  /**
   * 是否使用胶囊圆角（在 `PlTagGroup` 内时可从组继承）
   * @default false
   */
  round?: boolean;

  /**
   * 是否显示边框（在 `PlTagGroup` 内时可从组继承）
   * @default true
   */
  bordered?: boolean;

  /**
   * 是否可关闭（展示移除按钮；在 `PlTagGroup` 内时可从组继承）
   * @default false
   */
  closable?: boolean;

  /**
   * 是否显示，支持 `v-model:visible`；未传时为非受控模式（默认显示）
   */
  visible?: boolean;

  /**
   * 移除按钮的无障碍标签（`aria-label`）
   * @default '移除标签'
   */
  closeLabel?: string;

  /**
   * 关闭前拦截钩子；返回 `false` 或 `Promise<false>` 时阻止关闭，返回 Promise 时自动进入加载态
   */
  beforeClose?: TagBeforeClose;

  /**
   * 是否支持点击选中切换（用于筛选标签）
   * @default false
   */
  checkable?: boolean;

  /**
   * 选中状态，支持 `v-model:checked`（`checkable` 为 `true` 时生效）
   */
  checked?: boolean;

  /**
   * 非受控模式下的初始选中状态
   * @default false
   */
  defaultChecked?: boolean;

  /**
   * 标签选项值（配合 `PlTagGroup` 的 `selectable` 模式使用）
   */
  value?: TagValue;

  /**
   * 前置 `PlIcon` 图标名称
   */
  icon?: string;

  /**
   * 内容最大宽度（超出后单行省略）
   */
  maxWidth?: string | number;

  /**
   * 是否禁用（在 `PlTagGroup` 内时可从组继承）
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否处于加载中（展示加载动画、设置 `aria-busy` 并阻止交互）
   * @default false
   */
  loading?: boolean;

  /**
   * 自定义根节点元素标签或组件；传入 `href` 时默认渲染 `<a>`，`checkable` 时默认渲染 `<button>`
   */
  as?: TagTag;

  /**
   * 是否透传属性与事件至默认插槽的唯一子元素
   * @default false
   */
  asChild?: boolean;

  /**
   * 跳转链接地址；传入时自动渲染为 `<a>`
   */
  href?: string;

  /**
   * 链接打开方式；为 `_blank` 时自动补充 `rel="noopener noreferrer"`
   */
  target?: string;

  /**
   * 链接关系属性
   */
  rel?: string;
}

export function defaultTagProps(): InferVueDefaults<TagProps> {
  return {
    variant: undefined,
    appearance: undefined,
    size: undefined,
    round: undefined,
    bordered: undefined,
    closable: undefined,
    visible: undefined,
    closeLabel: '移除标签',
    beforeClose: undefined,
    checkable: false,
    checked: undefined,
    defaultChecked: false,
    value: undefined,
    icon: undefined,
    maxWidth: undefined,
    disabled: undefined,
    loading: false,
    as: undefined,
    asChild: false,
    href: undefined,
    target: undefined,
    rel: undefined,
  };
}

/** 标签事件 */
export interface TagEmits {
  /** 更新可见状态 */
  (e: 'update:visible', value: boolean): void;
  /** 更新选中状态 */
  (e: 'update:checked', value: boolean): void;
  /** 选中状态切换时触发 */
  (e: 'change', checked: boolean): void;
  /** 标签关闭完成时触发 */
  (e: 'close', event?: MouseEvent): void;
  /** 点击标签时触发 */
  (e: 'click', event: MouseEvent): void;
}

/** 标签插槽 */
export interface TagSlots {
  /** 标签主体内容 */
  default?: () => unknown;
  /** 前置内容（位于图标前） */
  prefix?: () => unknown;
  /** 自定义前置图标 */
  icon?: () => unknown;
  /** 后置内容（位于关闭按钮前） */
  suffix?: () => unknown;
  /** 自定义加载指示器 */
  loading?: () => unknown;
  /** 自定义关闭按钮图标 */
  'close-icon'?: () => unknown;
}

/** 标签暴露方法 */
export interface TagExpose {
  /** 根节点 DOM 元素 */
  el: () => HTMLElement | undefined;
  /** 主动触发关闭流程 */
  close: () => Promise<boolean>;
  /** 主动切换选中状态（仅可选择标签生效） */
  toggle: () => void;
}

export type TagGroupModelValue = TagValue | TagValue[] | undefined;

/** 标签组属性 */
export interface TagGroupProps {
  /**
   * 选中值（`selectable` 为 `true` 时支持 `v-model`）
   */
  modelValue?: TagGroupModelValue;

  /**
   * 是否开启组级筛选选中联动
   * @default false
   */
  selectable?: boolean;

  /**
   * 开启 `selectable` 时是否支持多选（设为 `false` 为单选）
   * @default true
   */
  multiple?: boolean;

  /**
   * 统一设置组内标签的语义变体
   */
  variant?: TagVariant;

  /**
   * 统一设置组内标签的视觉风格
   */
  appearance?: TagAppearance;

  /**
   * 统一设置组内标签的尺寸
   */
  size?: TagSize;

  /**
   * 统一设置组内标签的胶囊圆角
   */
  round?: boolean;

  /**
   * 统一设置组内标签是否显示边框
   */
  bordered?: boolean;

  /**
   * 统一设置组内标签是否可关闭
   */
  closable?: boolean;

  /**
   * 统一禁用组内标签
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否允许换行
   * @default true
   */
  wrap?: boolean;

  /**
   * 组容器的无障碍标签（`aria-label`）
   */
  ariaLabel?: string;
}

export function defaultTagGroupProps(): InferVueDefaults<TagGroupProps> {
  return {
    modelValue: undefined,
    selectable: false,
    multiple: true,
    variant: undefined,
    appearance: undefined,
    size: undefined,
    round: undefined,
    bordered: undefined,
    closable: undefined,
    disabled: false,
    wrap: true,
    ariaLabel: undefined,
  };
}

/** 标签组事件 */
export interface TagGroupEmits {
  /** 选中值变化 */
  (e: 'update:modelValue', value: TagGroupModelValue): void;
  /** 选中值变化回调 */
  (e: 'change', value: TagGroupModelValue): void;
}

/** 标签组插槽 */
export interface TagGroupSlots {
  /** 标签列表 */
  default?: () => unknown;
}

export type TagInstance = InstanceType<typeof PlTag>;
export type TagGroupInstance = InstanceType<typeof PlTagGroup>;
