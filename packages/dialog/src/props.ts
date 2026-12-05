/** @module Dialog */
import type { Component } from 'vue';
import { InferVueDefaults } from '@peili-ui/shared';
import type PlDialog from './dialog.vue';
import type PlDialogGroup from './dialog-group.vue';

export type DialogVariant =
  | 'default'
  | 'secondary'
  | 'primary'
  | 'destructive'
  | 'success'
  | 'warning'
  | 'info';

export type DialogSize = 'xs' | 'small' | 'default' | 'large';

export type DialogRole = 'dialog' | 'alertdialog';

export type DialogScrollBehavior = 'inside' | 'outside';

export type DialogCloseReason = 'close-button' | 'modal' | 'escape' | 'action';

export type DialogTag = string | Component;

export type DialogBeforeClose = (
  reason: DialogCloseReason,
) => boolean | void | Promise<boolean | void>;

/** 对话框插槽作用域参数 */
export interface DialogSlotScope {
  /** 关闭当前对话框 */
  close: () => void;
}

/** 对话框头部插槽作用域参数 */
export interface DialogHeaderSlotScope extends DialogSlotScope {
  /** 标题容器 ID（可供自定义标题元素关联无障碍名称） */
  titleId: string;
}

/** 对话框组件的属性 */
export interface DialogProps {
  /**
   * 是否显示，支持 v-model；未传时为非受控模式（可配合 #trigger 或实例方法控制）
   */
  modelValue?: boolean;

  /**
   * 标题文本（未提供 #header 插槽时使用）
   * @default ''
   */
  title?: string;

  /**
   * 标题下方的补充说明文本（自动通过 aria-describedby 关联到对话框）
   * @default ''
   */
  description?: string;

  /**
   * 对话框语义外观变体（在 PlDialogGroup 内时可从组继承）
   * @default 'default'
   */
  variant?: DialogVariant;

  /**
   * 对话框尺寸（控制默认宽度、内边距与字号；在 PlDialogGroup 内时可从组继承）
   * @default 'default'
   */
  size?: DialogSize;

  /**
   * 自定义宽度（数字按 px 处理，覆盖 size 默认宽度；在 PlDialogGroup 内时可从组继承）
   */
  width?: number | string;

  /**
   * 自定义最大宽度（数字按 px 处理；在 PlDialogGroup 内时可从组继承）
   */
  maxWidth?: number | string;

  /**
   * 是否垂直居中显示（在 PlDialogGroup 内时可从组继承）
   * @default true
   */
  alignCenter?: boolean;

  /**
   * 非垂直居中时距离视口顶部的偏移量（在 PlDialogGroup 内时可从组继承）
   * @default '12vh'
   */
  top?: number | string;

  /**
   * 是否全屏显示（在 PlDialogGroup 内时可从组继承）
   * @default false
   */
  fullscreen?: boolean;

  /**
   * 内容溢出时的滚动方式：'inside'（固定头尾、主体滚动）或 'outside'（整窗随遮罩滚动）
   * （在 PlDialogGroup 内时可从组继承）
   * @default 'inside'
   */
  scrollBehavior?: DialogScrollBehavior;

  /**
   * 是否显示头部与底部的分割线（在 PlDialogGroup 内时可从组继承）
   * @default false
   */
  divider?: boolean;

  /**
   * 是否作为模态对话框（显示遮罩层、锁定页面滚动并限制键盘焦点）；设为 false 时为非模态对话框
   * （在 PlDialogGroup 内时可从组继承）
   * @default true
   */
  modal?: boolean;

  /**
   * 模态打开时是否锁定页面滚动（在 PlDialogGroup 内时可从组继承）
   * @default true
   */
  lockScroll?: boolean;

  /**
   * 点击遮罩是否关闭（在 PlDialogGroup 内时可从组继承）
   * @default true
   */
  closeOnClickModal?: boolean;

  /**
   * 按 Escape 键是否关闭（在 PlDialogGroup 内时可从组继承）
   * @default true
   */
  closeOnPressEscape?: boolean;

  /**
   * 是否显示右上角关闭按钮（在 PlDialogGroup 内时可从组继承）
   * @default true
   */
  showClose?: boolean;

  /**
   * 关闭按钮的无障碍名称（aria-label）
   * @default '关闭'
   */
  closeLabel?: string;

  /**
   * 关闭时是否销毁对话框内容（在 PlDialogGroup 内时可从组继承）
   * @default false
   */
  destroyOnClose?: boolean;

  /**
   * 是否将对话框插入到 body（在 PlDialogGroup 内时可从组继承）
   * @default true
   */
  teleported?: boolean;

  /**
   * 是否处于加载中状态（展示加载指示器、设置 aria-busy="true" 并阻止遮罩/Esc/关闭按钮交互）
   * @default false
   */
  loading?: boolean;

  /**
   * 是否禁用触发打开（配合 #trigger 使用，或在 PlDialogGroup 内继承）
   * @default false
   */
  disabled?: boolean;

  /**
   * 关闭前拦截钩子；返回 `false` 或 `Promise<false>` 可阻止关闭
   */
  beforeClose?: DialogBeforeClose;

  /**
   * 对话框 ARIA 角色；破坏性确认弹窗推荐使用 'alertdialog'
   * @default 'dialog'
   */
  role?: DialogRole;

  /**
   * 对话框的无障碍名称（无可见标题时推荐提供）
   */
  ariaLabel?: string;

  /**
   * 打开时是否自动将焦点移入对话框内部（优先聚焦 [autofocus] 元素）
   * @default true
   */
  autoFocus?: boolean;

  /**
   * 关闭时是否自动将焦点归还至打开前的聚焦元素
   * @default true
   */
  returnFocus?: boolean;

  /**
   * 对话框面板渲染的标签名或组件（如 'div'、'form'、'section'）
   * @default 'div'
   */
  as?: DialogTag;

  /**
   * 移除 #trigger 外层包裹元素，将点击交互与无障碍属性直接合并到唯一子元素上
   * @default false
   */
  asChild?: boolean;

  /**
   * z-index；未传时打开时按 overlay 语义底自动累加取层
   */
  zIndex?: number;
}

/** @hidden */
export function defaultDialogProps() {
  return {
    modelValue: undefined as boolean | undefined,
    title: '',
    description: '',
    variant: undefined as DialogVariant | undefined,
    size: undefined as DialogSize | undefined,
    width: undefined as number | string | undefined,
    maxWidth: undefined as number | string | undefined,
    alignCenter: undefined as boolean | undefined,
    top: undefined as number | string | undefined,
    fullscreen: undefined as boolean | undefined,
    scrollBehavior: undefined as DialogScrollBehavior | undefined,
    divider: undefined as boolean | undefined,
    modal: undefined as boolean | undefined,
    lockScroll: undefined as boolean | undefined,
    closeOnClickModal: undefined as boolean | undefined,
    closeOnPressEscape: undefined as boolean | undefined,
    showClose: undefined as boolean | undefined,
    closeLabel: '关闭',
    destroyOnClose: undefined as boolean | undefined,
    teleported: undefined as boolean | undefined,
    loading: false,
    disabled: undefined as boolean | undefined,
    beforeClose: undefined as DialogBeforeClose | undefined,
    role: 'dialog' as DialogRole,
    ariaLabel: undefined as string | undefined,
    autoFocus: true,
    returnFocus: true,
    asChild: false,
    zIndex: undefined as number | undefined,
  } satisfies InferVueDefaults<DialogProps>;
}

/** 对话框组件的事件 */
export interface DialogEmits {
  /** 显示状态变化时触发（用于 v-model） */
  (event: 'update:modelValue', visible: boolean): void;

  /** 对话框打开时触发 */
  (event: 'open'): void;

  /** 对话框关闭时触发 */
  (event: 'close', reason: DialogCloseReason): void;

  /** 入场动画结束后触发 */
  (event: 'after-enter'): void;

  /** 离场动画结束后触发 */
  (event: 'after-leave'): void;
}

/** 对话框组件的插槽 */
export interface DialogSlots {
  /** 对话框主体内容 */
  default?(scope: DialogSlotScope): any;

  /** 可选触发器元素（点击可打开对话框，支持 asChild 透传） */
  trigger?(): any;

  /** 自定义头部内容（覆盖 title 与 description） */
  header?(scope: DialogHeaderSlotScope): any;

  /** 标题前置图标或状态标识区域 */
  prefix?(): any;

  /** 标题区后置附加区域（位于关闭按钮之前） */
  suffix?(scope: DialogSlotScope): any;

  /** 底部操作区内容 */
  footer?(scope: DialogSlotScope): any;

  /** 自定义加载指示器 */
  loading?(): any;
}

/** 对话框对外暴露的方法 */
export interface DialogExpose {
  /** 手动打开对话框 */
  open: () => void;

  /** 手动关闭对话框 */
  close: () => void;

  /** 手动切换对话框显隐 */
  toggle: () => void;
}

/** 对话框组组件的属性 */
export interface DialogGroupProps {
  /** 统一设置组内对话框的外观变体（子对话框显式设置时以子对话框为准） */
  variant?: DialogVariant;

  /** 统一设置组内对话框的尺寸（子对话框显式设置时以子对话框为准） */
  size?: DialogSize;

  /** 统一设置组内对话框的宽度（子对话框显式设置时以子对话框为准） */
  width?: number | string;

  /** 统一设置组内对话框的最大宽度（子对话框显式设置时以子对话框为准） */
  maxWidth?: number | string;

  /** 统一设置组内对话框是否垂直居中（子对话框显式设置时以子对话框为准） */
  alignCenter?: boolean;

  /** 统一设置组内对话框顶部偏移量（子对话框显式设置时以子对话框为准） */
  top?: number | string;

  /** 统一设置组内对话框是否全屏显示（子对话框显式设置时以子对话框为准） */
  fullscreen?: boolean;

  /** 统一设置组内对话框的滚动方式（子对话框显式设置时以子对话框为准） */
  scrollBehavior?: DialogScrollBehavior;

  /** 统一设置组内对话框是否显示分割线（子对话框显式设置时以子对话框为准） */
  divider?: boolean;

  /** 统一设置组内对话框是否作为模态弹窗（子对话框显式设置时以子对话框为准） */
  modal?: boolean;

  /** 统一设置组内对话框是否锁定页面滚动（子对话框显式设置时以子对话框为准） */
  lockScroll?: boolean;

  /** 统一设置点击遮罩时是否关闭（子对话框显式设置时以子对话框为准） */
  closeOnClickModal?: boolean;

  /** 统一设置按 Escape 键时是否关闭（子对话框显式设置时以子对话框为准） */
  closeOnPressEscape?: boolean;

  /** 统一设置是否显示右上角关闭按钮（子对话框显式设置时以子对话框为准） */
  showClose?: boolean;

  /** 统一设置关闭时是否销毁内容（子对话框显式设置时以子对话框为准） */
  destroyOnClose?: boolean;

  /** 统一设置是否插入到 body（子对话框显式设置时以子对话框为准） */
  teleported?: boolean;

  /** 统一禁用组内对话框的触发打开（子对话框显式设置时以子对话框为准） */
  disabled?: boolean;

  /**
   * 是否互斥打开（打开同组另一个对话框时自动关闭当前打开的对话框）
   * @default false
   */
  exclusive?: boolean;
}

/** @hidden */
export function defaultDialogGroupProps() {
  return {
    variant: undefined as DialogVariant | undefined,
    size: undefined as DialogSize | undefined,
    width: undefined as number | string | undefined,
    maxWidth: undefined as number | string | undefined,
    alignCenter: undefined as boolean | undefined,
    top: undefined as number | string | undefined,
    fullscreen: undefined as boolean | undefined,
    scrollBehavior: undefined as DialogScrollBehavior | undefined,
    divider: undefined as boolean | undefined,
    modal: undefined as boolean | undefined,
    lockScroll: undefined as boolean | undefined,
    closeOnClickModal: undefined as boolean | undefined,
    closeOnPressEscape: undefined as boolean | undefined,
    showClose: undefined as boolean | undefined,
    destroyOnClose: undefined as boolean | undefined,
    teleported: undefined as boolean | undefined,
    disabled: undefined as boolean | undefined,
    exclusive: false,
  } satisfies InferVueDefaults<DialogGroupProps>;
}

/** 对话框组组件的插槽 */
export interface DialogGroupSlots {
  /** 组内内容 */
  default?(): any;
}

export type DialogInstance = InstanceType<typeof PlDialog>;
export type DialogGroupInstance = InstanceType<typeof PlDialogGroup>;
