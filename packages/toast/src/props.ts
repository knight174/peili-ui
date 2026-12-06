/** @module Toast */
import type { Component, VNode } from 'vue';
import { InferVueDefaults } from '@peili-ui/shared';
import type PlToast from './toast.vue';
import type PlToaster from './toaster.vue';

export type ToastVariant =
  | 'default'
  | 'secondary'
  | 'primary'
  | 'success'
  | 'warning'
  | 'destructive'
  | 'info';

export type ToastSize = 'xs' | 'small' | 'default' | 'large';

export type ToastPlacement =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export type ToastCloseReason = 'close-button' | 'timeout' | 'escape' | 'action' | 'programmatic';

export type ToastPriority = 'polite' | 'assertive';

export type ToastTag = string | Component;

export type ToastActionVariant = 'default' | 'primary' | 'destructive' | 'ghost';

/** 轻提示操作按钮配置 */
export interface ToastAction {
  /** 按钮显示文案 */
  label: string;
  /** 点击回调；返回 `false` 或 `Promise<false>` 时阻止自动关闭 */
  onClick?: (event: MouseEvent) => boolean | void | Promise<boolean | void>;
  /** 可选链接地址；传入时渲染为 `<a>` */
  href?: string;
  /** 链接打开方式；target="_blank" 时自动补充 rel="noopener noreferrer" */
  target?: string;
  /** 链接关系属性 */
  rel?: string;
  /** 按钮语义样式 */
  variant?: ToastActionVariant;
  /** 点击操作按钮后是否自动关闭该轻提示，默认 true */
  closeOnClick?: boolean;
  /** 操作按钮是否禁用 */
  disabled?: boolean;
}

/** 轻提示插槽作用域参数 */
export interface ToastSlotScope {
  /** 关闭当前轻提示 */
  close: (reason?: ToastCloseReason) => void;
  /** 暂停自动关闭倒计时 */
  pause: () => void;
  /** 恢复自动关闭倒计时 */
  resume: () => void;
}

/** 轻提示组件属性 */
export interface ToastProps {
  /**
   * 是否显示，支持 v-model；未传时为非受控模式（可配合 #trigger、实例方法或在 PlToaster 中使用）
   */
  modelValue?: boolean;

  /**
   * 非受控模式下的初始显示状态
   * @default false
   */
  defaultOpen?: boolean;

  /**
   * 标题文本
   * @default ''
   */
  title?: string;

  /**
   * 描述文本（未提供默认插槽时渲染）
   * @default ''
   */
  description?: string;

  /**
   * 轻提示语义外观变体（在 PlToaster 内时可从容器继承）
   * @default 'default'
   */
  variant?: ToastVariant;

  /**
   * 轻提示尺寸（控制默认宽度、内边距、字号与圆角；在 PlToaster 内时可从容器继承）
   * @default 'default'
   */
  size?: ToastSize;

  /**
   * 独立浮层模式下的停靠位置（在 PlToaster 内时由 PlToaster.placement 统一控制）
   * @default 'top-right'
   */
  placement?: ToastPlacement;

  /**
   * 自动关闭延时（毫秒）；设为 0 表示常驻不自动关闭（在 PlToaster 内时可从容器继承）
   * @default 4500
   */
  duration?: number;

  /**
   * 是否为常驻通知（设为 true 时忽略 duration，需手动或编程关闭；在 PlToaster 内时可从容器继承）
   * @default false
   */
  persistent?: boolean;

  /**
   * 是否显示关闭按钮（在 PlToaster 内时可从容器继承）
   * @default true
   */
  closable?: boolean;

  /**
   * 关闭按钮的无障碍标签（aria-label）
   * @default '关闭通知'
   */
  closeLabel?: string;

  /**
   * 是否展示状态图标（在 PlToaster 内时可从容器继承）
   * @default true
   */
  showIcon?: boolean;

  /**
   * 自定义内置图标名称（PlIcon 注册名）；未传时根据 variant 自动匹配
   */
  icon?: string;

  /**
   * 是否展示自动关闭倒计时进度条（在 PlToaster 内时可从容器继承）
   * @default false
   */
  showProgress?: boolean;

  /**
   * 鼠标悬停时是否暂停自动关闭（在 PlToaster 内时可从容器继承）
   * @default true
   */
  pauseOnHover?: boolean;

  /**
   * 焦点进入通知内部控件时是否暂停自动关闭（在 PlToaster 内时可从容器继承）
   * @default true
   */
  pauseOnFocus?: boolean;

  /**
   * 焦点在通知内部时按 Escape 键是否关闭
   * @default true
   */
  closeOnEscape?: boolean;

  /**
   * 是否处于加载态（展示加载指示器、设置 aria-busy="true"、暂停自动关闭并阻止关闭/操作点击）
   * @default false
   */
  loading?: boolean;

  /**
   * 是否禁用交互（阻止触发器、操作按钮与关闭按钮点击，并设置 aria-disabled="true"）
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否占满容器宽度（在 PlToaster 内时可从容器继承）
   * @default false
   */
  block?: boolean;

  /**
   * 内嵌静态渲染模式（不使用 Top Layer popover="manual"，适合直接排布在页面容器中）
   * @default false
   */
  inline?: boolean;

  /**
   * 屏幕阅读器播报优先级（'polite' | 'assertive'）
   * @default 'polite'
   */
  priority?: ToastPriority;

  /**
   * 内置快捷操作按钮配置
   */
  action?: ToastAction;

  /**
   * 轻提示渲染的根标签名或自定义组件（如 'div'、'article'、'section'）
   * @default 'div'
   */
  as?: ToastTag;

  /**
   * 触发器是否采用 asChild 模式，将点击事件与无障碍属性直接合并到唯一子元素
   * @default false
   */
  asChild?: boolean;

  /**
   * 可选跳转链接（当未配置 action 时，在主体末尾提供快捷链接或将触发能力关联到链接语义）
   */
  href?: string;

  /**
   * 链接打开方式；target="_blank" 时自动补齐 rel="noopener noreferrer"
   */
  target?: string;

  /**
   * 链接关系属性
   */
  rel?: string;

  /**
   * 存在操作按钮时追加到屏幕阅读器播报末尾的提示文案
   * @default '，包含可执行操作'
   */
  actionAnnouncement?: string;
}

/** @hidden */
export function defaultToastProps() {
  return {
    modelValue: undefined as boolean | undefined,
    defaultOpen: false,
    title: '',
    description: '',
    variant: undefined as ToastVariant | undefined,
    size: undefined as ToastSize | undefined,
    placement: 'top-right' as ToastPlacement,
    duration: undefined as number | undefined,
    persistent: undefined as boolean | undefined,
    closable: undefined as boolean | undefined,
    closeLabel: undefined as string | undefined,
    showIcon: undefined as boolean | undefined,
    icon: undefined as string | undefined,
    showProgress: undefined as boolean | undefined,
    pauseOnHover: undefined as boolean | undefined,
    pauseOnFocus: undefined as boolean | undefined,
    closeOnEscape: undefined as boolean | undefined,
    loading: false,
    disabled: undefined as boolean | undefined,
    block: undefined as boolean | undefined,
    inline: false,
    priority: 'polite' as ToastPriority,
    asChild: false,
    href: undefined as string | undefined,
    target: undefined as string | undefined,
    rel: undefined as string | undefined,
    actionAnnouncement: '，包含可执行操作',
  } satisfies InferVueDefaults<ToastProps>;
}

/** 轻提示组件事件 */
export interface ToastEmits {
  /** 显示状态变化时触发（用于 v-model） */
  (event: 'update:modelValue', visible: boolean): void;
  /** 显示时触发 */
  (event: 'open'): void;
  /** 关闭请求触发时触发，附带关闭原因 */
  (event: 'close', reason: ToastCloseReason): void;
  /** 退出动画完成后触发 */
  (event: 'closed', reason: ToastCloseReason): void;
  /** 点击内置操作按钮时触发 */
  (event: 'action', e: MouseEvent): void;
}

/** 轻提示组件插槽 */
export interface ToastSlots {
  /** 触发打开轻提示的触发器元素（可配合 asChild 使用） */
  trigger?: (scope: ToastSlotScope) => unknown;
  /** 默认主体内容（替代 description） */
  default?: (scope: ToastSlotScope) => unknown;
  /** 自定义标题内容 */
  title?: (scope: ToastSlotScope) => unknown;
  /** 前置图标或装饰内容（兼容 #prefix） */
  icon?: (scope: ToastSlotScope) => unknown;
  /** 前置内容插槽（与 #icon 等价） */
  prefix?: (scope: ToastSlotScope) => unknown;
  /** 操作区插槽（兼容 #suffix） */
  action?: (scope: ToastSlotScope) => unknown;
  /** 后置内容插槽（与 #action 等价） */
  suffix?: (scope: ToastSlotScope) => unknown;
  /** 自定义关闭按钮内容 */
  close?: (scope: ToastSlotScope) => unknown;
  /** 自定义加载指示器 */
  loading?: () => unknown;
}

/** 轻提示组件暴露的方法与状态 */
export interface ToastExpose {
  /** 打开轻提示 */
  open: () => void;
  /** 关闭轻提示 */
  close: (reason?: ToastCloseReason) => void;
  /** 暂停自动关闭倒计时 */
  pause: () => void;
  /** 恢复自动关闭倒计时 */
  resume: () => void;
  /** 聚焦关闭按钮或首个可聚焦控件 */
  focus: () => void;
  /** 当前是否处于可见状态 */
  visible: boolean;
}

/** 轻提示容器（组）属性 */
export interface ToasterProps {
  /**
   * 绑定的命令式通知作用域 ID（便于在页面中挂载多个独立容器）
   * @default 'default'
   */
  toasterId?: string;

  /**
   * 通知堆叠停靠位置
   * @default 'top-right'
   */
  placement?: ToastPlacement;

  /**
   * 同时展示的最大通知数量；超出时按先进先出顺序移出最旧的非加载通知
   * @default 5
   */
  max?: number;

  /**
   * 通知区域（role="region"）的无障碍名称（aria-label）
   * @default '通知消息'
   */
  label?: string;

  /**
   * 降级 ARIA live region 的上下文说明文本（仅屏幕阅读器可见）
   * @default '屏幕阅读器通知播报'
   */
  announcementContext?: string;

  /**
   * 存在模态对话框时是否暂缓弹出通知，待对话框关闭后再展示
   * @default false
   */
  suppressDuringModal?: boolean;

  /**
   * 容器根标签名或自定义组件
   * @default 'section'
   */
  as?: ToastTag;

  /**
   * 统一指定子轻提示默认变体
   */
  variant?: ToastVariant;

  /**
   * 统一指定子轻提示默认尺寸
   */
  size?: ToastSize;

  /**
   * 统一指定子轻提示默认自动关闭延时（毫秒）；0 为常驻
   */
  duration?: number;

  /**
   * 统一指定子轻提示是否常驻不自动关闭
   */
  persistent?: boolean;

  /**
   * 统一指定子轻提示是否显示关闭按钮
   */
  closable?: boolean;

  /**
   * 统一指定子轻提示关闭按钮无障碍名称
   */
  closeLabel?: string;

  /**
   * 统一指定子轻提示是否显示状态图标
   */
  showIcon?: boolean;

  /**
   * 统一指定子轻提示是否显示进度条
   */
  showProgress?: boolean;

  /**
   * 统一指定悬停时是否暂停自动关闭
   */
  pauseOnHover?: boolean;

  /**
   * 统一指定聚焦内部控件时是否暂停自动关闭
   */
  pauseOnFocus?: boolean;

  /**
   * 统一指定按 Escape 键是否关闭
   */
  closeOnEscape?: boolean;

  /**
   * 统一指定子轻提示是否禁用交互
   */
  disabled?: boolean;

  /**
   * 统一指定子轻提示是否全宽
   */
  block?: boolean;

  /**
   * 视口边缘间距（数字按 px 处理）
   */
  offset?: number | string;

  /**
   * 堆叠项之间的间距（数字按 px 处理）
   */
  gap?: number | string;
}

/** @hidden */
export function defaultToasterProps() {
  return {
    toasterId: 'default',
    placement: 'top-right' as ToastPlacement,
    max: 5,
    label: '通知消息',
    announcementContext: '屏幕阅读器通知播报',
    suppressDuringModal: false,
    variant: undefined as ToastVariant | undefined,
    size: undefined as ToastSize | undefined,
    duration: undefined as number | undefined,
    persistent: undefined as boolean | undefined,
    closable: undefined as boolean | undefined,
    closeLabel: undefined as string | undefined,
    showIcon: undefined as boolean | undefined,
    showProgress: undefined as boolean | undefined,
    pauseOnHover: undefined as boolean | undefined,
    pauseOnFocus: undefined as boolean | undefined,
    closeOnEscape: undefined as boolean | undefined,
    disabled: undefined as boolean | undefined,
    block: undefined as boolean | undefined,
    offset: undefined as number | string | undefined,
    gap: undefined as number | string | undefined,
  } satisfies InferVueDefaults<ToasterProps>;
}

/** 轻提示容器事件 */
export interface ToasterEmits {
  /** 某条命令式轻提示被关闭时触发 */
  (event: 'dismiss', id: string, reason: ToastCloseReason): void;
}

/** 轻提示容器暴露的方法 */
export interface ToasterExpose {
  /** 关闭指定 ID 或当前容器的全部轻提示 */
  dismiss: (id?: string) => void;
  /** 立即清空当前容器的所有轻提示 */
  clear: () => void;
}

/** 命令式调用 toast() 的配置项 */
export interface ToastOptions {
  /** 指定唯一 ID（传入已存在 ID 时原地更新该通知） */
  id?: string;
  /** 目标 PlToaster 的 toasterId，默认 'default' */
  toasterId?: string;
  /** 标题文本 */
  title?: string;
  /** 描述文本或自定义渲染函数 / VNode */
  description?: string | VNode | (() => VNode | string);
  /** 语义变体 */
  variant?: ToastVariant;
  /** 尺寸 */
  size?: ToastSize;
  /** 自动关闭延时（毫秒）；0 表示常驻 */
  duration?: number;
  /** 是否常驻不自动关闭 */
  persistent?: boolean;
  /** 是否显示关闭按钮 */
  closable?: boolean;
  /** 关闭按钮无障碍标签 */
  closeLabel?: string;
  /** 是否展示状态图标 */
  showIcon?: boolean;
  /** 自定义图标名 */
  icon?: string;
  /** 是否展示自动关闭进度条 */
  showProgress?: boolean;
  /** 悬停是否暂停 */
  pauseOnHover?: boolean;
  /** 聚焦内部控件是否暂停 */
  pauseOnFocus?: boolean;
  /** 按 Escape 是否关闭 */
  closeOnEscape?: boolean;
  /** 加载中状态 */
  loading?: boolean;
  /** 是否禁用交互 */
  disabled?: boolean;
  /** 是否全宽 */
  block?: boolean;
  /** 播报优先级 */
  priority?: ToastPriority;
  /** 快捷操作按钮 */
  action?: ToastAction;
  /** 快捷链接 */
  href?: string;
  /** 链接打开方式 */
  target?: string;
  /** 链接关系属性 */
  rel?: string;
  /** 关闭时回调 */
  onClose?: (reason: ToastCloseReason) => void;
}

/** 命令式通知内部记录项 */
export interface ToastRecord extends ToastOptions {
  id: string;
  toasterId: string;
  createdAt: number;
  open: boolean;
}

/** toast() 返回的控制句柄 */
export interface ToastHandle {
  /** 当前通知 ID */
  id: string;
  /** 关闭该通知 */
  dismiss: (reason?: ToastCloseReason) => void;
  /** 原地更新该通知内容或状态 */
  update: (patch: Partial<ToastOptions>) => void;
}

/** toast.promise 状态文案配置 */
export interface ToastPromiseMessages<T = unknown, E = unknown> {
  /** 进行中态文案或配置 */
  loading: string | ToastOptions;
  /** 成功态文案、配置或工厂函数 */
  success: string | ToastOptions | ((data: T) => string | ToastOptions);
  /** 失败态文案、配置或工厂函数 */
  error: string | ToastOptions | ((error: E) => string | ToastOptions);
  /** 目标容器 toasterId */
  toasterId?: string;
}

/** 命令式 toast 方法签名 */
export interface ToastApi {
  (input: string | ToastOptions): ToastHandle;
  info: (input: string | ToastOptions) => ToastHandle;
  success: (input: string | ToastOptions) => ToastHandle;
  warning: (input: string | ToastOptions) => ToastHandle;
  destructive: (input: string | ToastOptions) => ToastHandle;
  error: (input: string | ToastOptions) => ToastHandle;
  primary: (input: string | ToastOptions) => ToastHandle;
  loading: (input: string | ToastOptions) => ToastHandle;
  promise: <T = unknown, E = unknown>(
    promise: Promise<T> | (() => Promise<T>),
    messages: ToastPromiseMessages<T, E>,
  ) => Promise<T>;
  update: (id: string, patch: Partial<ToastOptions>) => void;
  dismiss: (id?: string, reason?: ToastCloseReason) => void;
  clear: (toasterId?: string) => void;
}

export type ToastInstance = InstanceType<typeof PlToast>;
export type ToasterInstance = InstanceType<typeof PlToaster>;
