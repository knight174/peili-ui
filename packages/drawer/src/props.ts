/** @module Drawer */
import type { Component } from 'vue';
import { InferVueDefaults } from '@peili-ui/shared';
import type PlDrawer from './drawer.vue';
import type PlDrawerGroup from './drawer-group.vue';

export type DrawerDirection = 'rtl' | 'ltr' | 'ttb' | 'btt';

export type DrawerVariant =
  | 'default'
  | 'secondary'
  | 'primary'
  | 'destructive'
  | 'success'
  | 'warning'
  | 'info';

export type DrawerSizePreset = 'xs' | 'small' | 'default' | 'large';

export type DrawerSize = DrawerSizePreset | number | string;

export type DrawerRole = 'dialog' | 'alertdialog';

export type DrawerCloseReason = 'close-button' | 'modal' | 'escape' | 'action';

export type DrawerTag = string | Component;

export type DrawerBeforeClose = (
  reason: DrawerCloseReason,
) => boolean | void | Promise<boolean | void>;

/** 抽屉插槽作用域参数 */
export interface DrawerSlotScope {
  /** 关闭当前抽屉 */
  close: () => void;
}

/** 抽屉头部插槽作用域参数 */
export interface DrawerHeaderSlotScope extends DrawerSlotScope {
  /** 标题容器 ID（可供自定义标题元素关联无障碍名称） */
  titleId: string;
}

/** 抽屉组件的属性 */
export interface DrawerProps {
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
   * 标题下方的补充说明文本（自动通过 aria-describedby 关联到抽屉）
   * @default ''
   */
  description?: string;

  /**
   * 打开方向（在 PlDrawerGroup 内时可从组继承）
   * @default 'rtl'
   */
  direction?: DrawerDirection;

  /**
   * 抽屉语义外观变体（在 PlDrawerGroup 内时可从组继承）
   * @default 'default'
   */
  variant?: DrawerVariant;

  /**
   * 抽屉尺寸：支持预设档位（'xs' | 'small' | 'default' | 'large'）或自定义数值/长度（水平为宽度，垂直为高度；在 PlDrawerGroup 内时可从组继承）
   * @default 'default'
   */
  size?: DrawerSize;

  /**
   * 自定义最大尺寸（水平为最大宽度，垂直为最大高度；数字按 px 处理；在 PlDrawerGroup 内时可从组继承）
   */
  maxSize?: number | string;

  /**
   * 是否全屏显示（在 PlDrawerGroup 内时可从组继承）
   * @default false
   */
  fullscreen?: boolean;

  /**
   * 是否显示头部与底部的分割线（在 PlDrawerGroup 内时可从组继承）
   * @default true
   */
  divider?: boolean;

  /**
   * 是否作为模态抽屉（显示遮罩层、锁定页面滚动并限制键盘焦点）；设为 false 时为非模态抽屉
   * （在 PlDrawerGroup 内时可从组继承）
   * @default true
   */
  modal?: boolean;

  /**
   * 模态打开时是否锁定页面滚动（在 PlDrawerGroup 内时可从组继承）
   * @default true
   */
  lockScroll?: boolean;

  /**
   * 点击遮罩是否关闭（在 PlDrawerGroup 内时可从组继承）
   * @default true
   */
  closeOnClickModal?: boolean;

  /**
   * 按 Escape 键是否关闭（在 PlDrawerGroup 内时可从组继承）
   * @default true
   */
  closeOnPressEscape?: boolean;

  /**
   * 是否显示右上角关闭按钮（在 PlDrawerGroup 内时可从组继承）
   * @default true
   */
  showClose?: boolean;

  /**
   * 关闭按钮的无障碍名称（aria-label）
   * @default '关闭'
   */
  closeLabel?: string;

  /**
   * 关闭时是否销毁抽屉内容（在 PlDrawerGroup 内时可从组继承）
   * @default false
   */
  destroyOnClose?: boolean;

  /**
   * 是否将抽屉插入到 body（在 PlDrawerGroup 内时可从组继承）
   * @default true
   */
  teleported?: boolean;

  /**
   * 是否处于加载中状态（展示加载指示器、设置 aria-busy="true" 并阻止遮罩/Esc/关闭按钮交互）
   * @default false
   */
  loading?: boolean;

  /**
   * 是否禁用触发打开（配合 #trigger 使用，或在 PlDrawerGroup 内继承）
   * @default false
   */
  disabled?: boolean;

  /**
   * 关闭前拦截钩子；返回 `false` 或 `Promise<false>` 可阻止关闭
   */
  beforeClose?: DrawerBeforeClose;

  /**
   * 抽屉 ARIA 角色；破坏性确认抽屉推荐使用 'alertdialog'
   * @default 'dialog'
   */
  role?: DrawerRole;

  /**
   * 抽屉的无障碍名称（无可见标题时推荐提供）
   */
  ariaLabel?: string;

  /**
   * 打开时是否自动将焦点移入抽屉内部（优先聚焦 [autofocus] 元素）
   * @default true
   */
  autoFocus?: boolean;

  /**
   * 关闭时是否自动将焦点归还至打开前的聚焦元素
   * @default true
   */
  returnFocus?: boolean;

  /**
   * 抽屉面板渲染的标签名或组件（如 'div'、'form'、'nav'、'aside'、'section'）
   * @default 'div'
   */
  as?: DrawerTag;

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
export function defaultDrawerProps() {
  return {
    modelValue: undefined as boolean | undefined,
    title: '',
    description: '',
    direction: undefined as DrawerDirection | undefined,
    variant: undefined as DrawerVariant | undefined,
    size: undefined as DrawerSize | undefined,
    maxSize: undefined as number | string | undefined,
    fullscreen: undefined as boolean | undefined,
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
    beforeClose: undefined as DrawerBeforeClose | undefined,
    role: 'dialog' as DrawerRole,
    ariaLabel: undefined as string | undefined,
    autoFocus: true,
    returnFocus: true,
    asChild: false,
    zIndex: undefined as number | undefined,
  } satisfies InferVueDefaults<DrawerProps>;
}

/** 抽屉组件的事件 */
export interface DrawerEmits {
  /** 显示状态变化时触发（用于 v-model） */
  (event: 'update:modelValue', visible: boolean): void;

  /** 抽屉打开时触发 */
  (event: 'open'): void;

  /** 抽屉关闭时触发 */
  (event: 'close', reason: DrawerCloseReason): void;

  /** 入场动画结束后触发 */
  (event: 'after-enter'): void;

  /** 离场动画结束后触发 */
  (event: 'after-leave'): void;
}

/** 抽屉组件的插槽 */
export interface DrawerSlots {
  /** 抽屉主体内容 */
  default?(scope: DrawerSlotScope): any;

  /** 可选触发器元素（点击可打开抽屉，支持 asChild 透传） */
  trigger?(): any;

  /** 自定义头部内容（覆盖 title 与 description） */
  header?(scope: DrawerHeaderSlotScope): any;

  /** 标题前置图标或状态标识区域 */
  prefix?(): any;

  /** 标题区后置附加区域（位于关闭按钮之前） */
  suffix?(scope: DrawerSlotScope): any;

  /** 底部操作区内容 */
  footer?(scope: DrawerSlotScope): any;

  /** 自定义加载指示器 */
  loading?(): any;
}

/** 抽屉对外暴露的方法 */
export interface DrawerExpose {
  /** 手动打开抽屉 */
  open: () => void;

  /** 手动关闭抽屉 */
  close: () => void;

  /** 手动切换抽屉显隐 */
  toggle: () => void;
}

/** 抽屉组组件的属性 */
export interface DrawerGroupProps {
  /** 统一设置组内抽屉的滑出方向（子抽屉显式设置时以子抽屉为准） */
  direction?: DrawerDirection;

  /** 统一设置组内抽屉的外观变体（子抽屉显式设置时以子抽屉为准） */
  variant?: DrawerVariant;

  /** 统一设置组内抽屉的尺寸（子抽屉显式设置时以子抽屉为准） */
  size?: DrawerSize;

  /** 统一设置组内抽屉的最大尺寸（子抽屉显式设置时以子抽屉为准） */
  maxSize?: number | string;

  /** 统一设置组内抽屉是否全屏显示（子抽屉显式设置时以子抽屉为准） */
  fullscreen?: boolean;

  /** 统一设置组内抽屉是否显示分割线（子抽屉显式设置时以子抽屉为准） */
  divider?: boolean;

  /** 统一设置组内抽屉是否作为模态抽屉（子抽屉显式设置时以子抽屉为准） */
  modal?: boolean;

  /** 统一设置组内抽屉是否锁定页面滚动（子抽屉显式设置时以子抽屉为准） */
  lockScroll?: boolean;

  /** 统一设置点击遮罩时是否关闭（子抽屉显式设置时以子抽屉为准） */
  closeOnClickModal?: boolean;

  /** 统一设置按 Escape 键时是否关闭（子抽屉显式设置时以子抽屉为准） */
  closeOnPressEscape?: boolean;

  /** 统一设置是否显示右上角关闭按钮（子抽屉显式设置时以子抽屉为准） */
  showClose?: boolean;

  /** 统一设置关闭时是否销毁内容（子抽屉显式设置时以子抽屉为准） */
  destroyOnClose?: boolean;

  /** 统一设置是否插入到 body（子抽屉显式设置时以子抽屉为准） */
  teleported?: boolean;

  /** 统一禁用组内抽屉的触发打开（子抽屉显式设置时以子抽屉为准） */
  disabled?: boolean;

  /**
   * 是否互斥打开（打开同组另一个抽屉时自动关闭当前打开的抽屉）
   * @default false
   */
  exclusive?: boolean;
}

/** @hidden */
export function defaultDrawerGroupProps() {
  return {
    direction: undefined as DrawerDirection | undefined,
    variant: undefined as DrawerVariant | undefined,
    size: undefined as DrawerSize | undefined,
    maxSize: undefined as number | string | undefined,
    fullscreen: undefined as boolean | undefined,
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
  } satisfies InferVueDefaults<DrawerGroupProps>;
}

/** 抽屉组组件的插槽 */
export interface DrawerGroupSlots {
  /** 组内内容 */
  default?(): any;
}

export type DrawerInstance = InstanceType<typeof PlDrawer>;
export type DrawerGroupInstance = InstanceType<typeof PlDrawerGroup>;
