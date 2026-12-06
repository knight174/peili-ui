/** @module Alert */
import type { Component } from 'vue';
import { InferVueDefaults } from '@peili-ui/shared';
import type PlAlert from './alert.vue';
import type PlAlertGroup from './alert-group.vue';

export type AlertVariant =
  | 'default'
  | 'secondary'
  | 'inverted'
  | 'primary'
  | 'destructive'
  | 'success'
  | 'warning'
  | 'info';

export type AlertAppearance = 'soft' | 'outline' | 'solid' | 'accent';

export type AlertSize = 'xs' | 'small' | 'default' | 'large';

export type AlertRole = 'auto' | 'alert' | 'status' | 'note' | 'region' | 'none';

export type AlertCloseReason = 'close-button' | 'escape' | 'action' | 'programmatic';

export type AlertTag = string | Component;

export type AlertActionVariant = 'default' | 'primary' | 'destructive' | 'ghost';

export type AlertBeforeClose = (
  reason: AlertCloseReason,
) => boolean | void | Promise<boolean | void>;

/** 警告提示内置操作按钮配置 */
export interface AlertAction {
  /** 按钮显示文案 */
  label: string;
  /** 点击回调；返回 `false` 或 `Promise<false>` 时阻止后续自动关闭 */
  onClick?: (event: MouseEvent) => boolean | void | Promise<boolean | void>;
  /** 可选跳转地址；传入时渲染为 `<a>` */
  href?: string;
  /** 链接打开方式；`target="_blank"` 时自动补充 `rel="noopener noreferrer"` */
  target?: string;
  /** 链接关系属性 */
  rel?: string;
  /** 按钮样式变体 */
  variant?: AlertActionVariant;
  /** 点击后是否自动关闭当前警告提示，默认 `false` */
  closeOnClick?: boolean;
  /** 操作按钮是否禁用 */
  disabled?: boolean;
}

/** 警告提示插槽作用域参数 */
export interface AlertSlotScope {
  /** 关闭当前警告提示 */
  close: (reason?: AlertCloseReason) => void;
}

/** 警告提示组件属性 */
export interface AlertProps {
  /**
   * 是否显示，支持 `v-model`；未传时为非受控模式（默认显示）
   */
  modelValue?: boolean;

  /**
   * 非受控模式下的初始显示状态
   * @default true
   */
  defaultOpen?: boolean;

  /**
   * 标题文本（未提供 `#title` 插槽时使用）
   * @default ''
   */
  title?: string;

  /**
   * 描述文本（未提供默认插槽时使用）
   * @default ''
   */
  description?: string;

  /**
   * 语义外观变体（在 `PlAlertGroup` 内时可从组继承）
   * @default 'default'
   */
  variant?: AlertVariant;

  /**
   * 视觉层级风格：`soft`（柔和浅底）、`outline`（描边）、`solid`（实色填充）、`accent`（左侧强调色条）
   * （在 `PlAlertGroup` 内时可从组继承）
   * @default 'soft'
   */
  appearance?: AlertAppearance;

  /**
   * 尺寸（控制内边距、间距、字号、图标与圆角；在 `PlAlertGroup` 内时可从组继承）
   * @default 'default'
   */
  size?: AlertSize;

  /**
   * 是否显示语义状态图标（在 `PlAlertGroup` 内时可从组继承）
   * @default true
   */
  showIcon?: boolean;

  /**
   * 自定义 `PlIcon` 图标名称；未传时根据 `variant` 自动匹配
   */
  icon?: string;

  /**
   * 是否显示边框（在 `PlAlertGroup` 内时可从组继承）
   * @default true
   */
  bordered?: boolean;

  /**
   * 是否以通栏横幅样式渲染（移除圆角与左右边框，适合置于页面或区块顶部；在 `PlAlertGroup` 内时可从组继承）
   * @default false
   */
  banner?: boolean;

  /**
   * 是否占满容器宽度（设为 `false` 时按内容自适应宽）
   * @default true
   */
  block?: boolean;

  /**
   * 是否水平居中排列内容（常配合 `banner` 使用）
   * @default false
   */
  center?: boolean;

  /**
   * 是否可关闭（展示关闭按钮；在 `PlAlertGroup` 内时可从组继承）
   * @default false
   */
  closable?: boolean;

  /**
   * 关闭按钮的无障碍标签（`aria-label`）
   * @default '关闭提示'
   */
  closeLabel?: string;

  /**
   * 焦点在提示内部时按 `Escape` 键是否触发关闭（仅 `closable` 为 `true` 时生效）
   * @default true
   */
  closeOnEscape?: boolean;

  /**
   * 关闭前拦截钩子；返回 `false` 或 `Promise<false>` 可阻止关闭，返回 Promise 时自动进入加载态
   */
  beforeClose?: AlertBeforeClose;

  /**
   * 是否处于加载态（展示加载指示器、设置 `aria-busy="true"` 并阻止关闭与操作点击）
   * @default false
   */
  loading?: boolean;

  /**
   * 是否禁用交互（设置 `aria-disabled="true"` 并阻止关闭、操作按钮与链接点击；在 `PlAlertGroup` 内时可从组继承）
   * @default false
   */
  disabled?: boolean;

  /**
   * ARIA 角色；`'auto'` 按语义自动映射：
   * `destructive` 为 `'alert'`，`warning`/`success`/`info`/`primary` 为 `'status'`，其余为 `'note'`
   * @default 'auto'
   */
  role?: AlertRole;

  /**
   * 内置快捷操作按钮配置
   */
  action?: AlertAction;

  /**
   * 根元素渲染的标签名或组件（如 `'div'`、`'section'`、`'aside'`）；传入 `href` 且未指定 `as` 时自动渲染为 `'a'`
   */
  as?: AlertTag;

  /**
   * 移除自身根包裹层，将样式、ARIA 属性与点击守卫合并到默认插槽的唯一子元素上
   * @default false
   */
  asChild?: boolean;

  /**
   * 整条提示作为可点击链接时的目标地址（未指定 `as` 时自动渲染为 `<a>`）
   */
  href?: string;

  /**
   * 链接打开方式；`target="_blank"` 时自动补充 `rel="noopener noreferrer"`
   */
  target?: string;

  /**
   * 链接关系属性
   */
  rel?: string;
}

/** @hidden */
export function defaultAlertProps() {
  return {
    modelValue: undefined as boolean | undefined,
    defaultOpen: true,
    title: '',
    description: '',
    variant: undefined as AlertVariant | undefined,
    appearance: undefined as AlertAppearance | undefined,
    size: undefined as AlertSize | undefined,
    showIcon: undefined as boolean | undefined,
    icon: undefined as string | undefined,
    bordered: undefined as boolean | undefined,
    banner: undefined as boolean | undefined,
    block: undefined as boolean | undefined,
    center: false,
    closable: undefined as boolean | undefined,
    closeLabel: undefined as string | undefined,
    closeOnEscape: undefined as boolean | undefined,
    loading: false,
    disabled: undefined as boolean | undefined,
    role: 'auto' as AlertRole,
    asChild: false,
    href: undefined as string | undefined,
    target: undefined as string | undefined,
    rel: undefined as string | undefined,
  } satisfies InferVueDefaults<AlertProps>;
}

/** 警告提示组件事件 */
export interface AlertEmits {
  /** 显示状态变化时触发（用于 `v-model`） */
  (event: 'update:modelValue', visible: boolean): void;
  /** 触发关闭时触发 */
  (event: 'close', reason: AlertCloseReason): void;
  /** 退出动画完成后触发 */
  (event: 'closed', reason: AlertCloseReason): void;
  /** 点击内置操作按钮时触发 */
  (event: 'action', e: MouseEvent): void;
  /** 点击整条提示（如 `href` 链接态）时触发 */
  (event: 'click', e: MouseEvent): void;
}

/** 警告提示组件插槽 */
export interface AlertSlots {
  /** 默认描述内容（在 `asChild` 模式下为唯一子元素） */
  default?: (scope: AlertSlotScope) => unknown;
  /** 自定义标题内容 */
  title?: (scope: AlertSlotScope) => unknown;
  /** 前置图标或装饰内容（与 `#prefix` 等价） */
  icon?: (scope: AlertSlotScope) => unknown;
  /** 前置内容插槽（与 `#icon` 等价） */
  prefix?: (scope: AlertSlotScope) => unknown;
  /** 操作区内容（与 `#suffix` 等价） */
  action?: (scope: AlertSlotScope) => unknown;
  /** 后置内容插槽（与 `#action` 等价） */
  suffix?: (scope: AlertSlotScope) => unknown;
  /** 自定义关闭按钮内容 */
  close?: (scope: AlertSlotScope) => unknown;
  /** 自定义加载指示器 */
  loading?: () => unknown;
}

/** 警告提示组件暴露的方法与状态 */
export interface AlertExpose {
  /** 显示警告提示 */
  open: () => void;
  /** 关闭警告提示 */
  close: (reason?: AlertCloseReason) => Promise<void>;
  /** 聚焦关闭按钮或首个可聚焦控件 */
  focus: () => void;
  /** 当前是否可见 */
  visible: boolean;
}

/** 警告提示组属性 */
export interface AlertGroupProps {
  /**
   * 组内各条提示之间的间距（数字按 `px` 处理）
   */
  gap?: number | string;

  /**
   * 统一指定子提示默认语义变体
   */
  variant?: AlertVariant;

  /**
   * 统一指定子提示默认视觉风格
   */
  appearance?: AlertAppearance;

  /**
   * 统一指定子提示默认尺寸
   */
  size?: AlertSize;

  /**
   * 统一指定子提示是否显示状态图标
   */
  showIcon?: boolean;

  /**
   * 统一指定子提示是否显示边框
   */
  bordered?: boolean;

  /**
   * 统一指定子提示是否为横幅模式
   */
  banner?: boolean;

  /**
   * 统一指定子提示是否全宽
   */
  block?: boolean;

  /**
   * 统一指定子提示是否可关闭
   */
  closable?: boolean;

  /**
   * 统一指定关闭按钮无障碍标签
   */
  closeLabel?: string;

  /**
   * 统一指定按 `Escape` 键是否关闭
   */
  closeOnEscape?: boolean;

  /**
   * 统一指定子提示是否禁用交互
   */
  disabled?: boolean;

  /**
   * 组容器渲染标签或组件
   * @default 'div'
   */
  as?: AlertTag;
}

/** @hidden */
export function defaultAlertGroupProps() {
  return {
    gap: undefined as number | string | undefined,
    variant: undefined as AlertVariant | undefined,
    appearance: undefined as AlertAppearance | undefined,
    size: undefined as AlertSize | undefined,
    showIcon: undefined as boolean | undefined,
    bordered: undefined as boolean | undefined,
    banner: undefined as boolean | undefined,
    block: undefined as boolean | undefined,
    closable: undefined as boolean | undefined,
    closeLabel: undefined as string | undefined,
    closeOnEscape: undefined as boolean | undefined,
    disabled: undefined as boolean | undefined,
  } satisfies InferVueDefaults<AlertGroupProps>;
}

export type AlertInstance = InstanceType<typeof PlAlert>;
export type AlertGroupInstance = InstanceType<typeof PlAlertGroup>;
