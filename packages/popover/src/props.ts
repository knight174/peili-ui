/** @module Popover */
import { InferVueDefaults } from '@peili-ui/shared';
import type { PopupPlacement, PopupTrigger } from '@peili-ui/popup';
import type PlPopover from './popover.vue';
import type PlPopoverGroup from './popover-group.vue';

export type PopoverVariant =
  | 'default'
  | 'secondary'
  | 'inverted'
  | 'primary'
  | 'destructive'
  | 'success'
  | 'warning'
  | 'info';

export type PopoverSize = 'xs' | 'small' | 'default' | 'large';

export type PopoverTrigger = PopupTrigger;

export type PopoverPlacement = PopupPlacement;

export type PopoverRole = 'dialog' | 'region' | 'none';

/** 气泡卡片插槽作用域参数 */
export interface PopoverSlotScope {
  /** 关闭当前气泡卡片 */
  close: () => void;
}

/** 气泡卡片组件的属性 */
export interface PopoverProps {
  /**
   * 是否显示气泡卡片，支持 v-model:visible；未传时为非受控模式
   */
  visible?: boolean;

  /**
   * 标题文本（未提供 #title 插槽时使用）
   * @default ''
   */
  title?: string;

  /**
   * 内容文本（未提供 #content 插槽时使用）
   * @default ''
   */
  content?: string;

  /**
   * 气泡外观变体（在 PlPopoverGroup 内时可从组继承）
   * @default 'default'
   */
  variant?: PopoverVariant;

  /**
   * 气泡尺寸（在 PlPopoverGroup 内时可从组继承）
   * @default 'default'
   */
  size?: PopoverSize;

  /**
   * 触发方式；可传数组组合（在 PlPopoverGroup 内时可从组继承）
   * @default 'click'
   */
  trigger?: PopoverTrigger | PopoverTrigger[];

  /**
   * 弹出位置（在 PlPopoverGroup 内时可从组继承）
   * @default 'bottom'
   */
  placement?: PopoverPlacement;

  /**
   * 是否禁用（在 PlPopoverGroup 内时可从组继承）
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否处于加载状态（展示加载指示器并设置 aria-busy）
   * @default false
   */
  loading?: boolean;

  /**
   * 气泡宽度（数字单位为 px，字符串原样透传如 'auto'；在 PlPopoverGroup 内时可从组继承）
   * @default 240
   */
  width?: number | string;

  /**
   * 气泡最大宽度（数字单位为 px，字符串原样透传；在 PlPopoverGroup 内时可从组继承）
   */
  maxWidth?: number | string;

  /**
   * 是否显示指示箭头（在 PlPopoverGroup 内时可从组继承）
   * @default true
   */
  showArrow?: boolean;

  /**
   * 是否在右上角显示关闭按钮（在 PlPopoverGroup 内时可从组继承）
   * @default false
   */
  showClose?: boolean;

  /**
   * 关闭按钮的无障碍名称（aria-label）
   * @default '关闭'
   */
  closeLabel?: string;

  /**
   * 气泡与触发器的间距（px）
   * @default 8
   */
  offset?: number;

  /**
   * 触及视口边界时是否自动翻转
   * @default true
   */
  flip?: boolean;

  /**
   * 是否将气泡层插入到 body
   * @default true
   */
  teleported?: boolean;

  /**
   * 关闭时是否销毁气泡内容
   * @default false
   */
  destroyOnClose?: boolean;

  /**
   * hover / focus 打开延迟（毫秒，在 PlPopoverGroup 内时可从组继承）
   * @default 0
   */
  openDelay?: number;

  /**
   * hover 关闭延迟（毫秒，在 PlPopoverGroup 内时可从组继承）
   * @default 150
   */
  closeDelay?: number;

  /**
   * 指针移入气泡内容时是否保持展开（在 PlPopoverGroup 内时可从组继承）
   * @default true
   */
  interactive?: boolean;

  /**
   * 点击气泡与触发器外部区域时是否关闭（仅 click 触发时生效；在 PlPopoverGroup 内时可从组继承）
   * @default true
   */
  closeOnClickOutside?: boolean;

  /**
   * 按 Escape 键时是否关闭（非 manual 触发时生效；在 PlPopoverGroup 内时可从组继承）
   * @default true
   */
  closeOnEscape?: boolean;

  /**
   * 打开时是否自动将焦点移入卡片内的首个可聚焦元素（表单/确认卡片推荐开启）
   * @default false
   */
  autoFocus?: boolean;

  /**
   * 当焦点位于卡片内因关闭而丢失时，是否自动将焦点归还给触发器
   * @default true
   */
  returnFocus?: boolean;

  /**
   * 气泡面板的 ARIA 角色；设为 'dialog' 时自动同步触发器 aria-haspopup="dialog"
   * @default 'dialog'
   */
  role?: PopoverRole;

  /**
   * 气泡面板的无障碍名称（无标题时推荐提供）
   */
  ariaLabel?: string;

  /**
   * 移除触发器外层包裹元素，将交互事件与无障碍属性直接合并到唯一子元素上
   * @default false
   */
  asChild?: boolean;

  /**
   * z-index；未传时打开时按 popup 语义底自动累加取层
   */
  zIndex?: number;
}

/** @hidden */
export function defaultPopoverProps() {
  return {
    visible: undefined as boolean | undefined,
    title: '',
    content: '',
    variant: undefined as PopoverVariant | undefined,
    size: undefined as PopoverSize | undefined,
    placement: undefined as PopoverPlacement | undefined,
    disabled: undefined as boolean | undefined,
    loading: false,
    width: undefined as number | string | undefined,
    maxWidth: undefined as number | string | undefined,
    showArrow: undefined as boolean | undefined,
    showClose: undefined as boolean | undefined,
    closeLabel: '关闭',
    offset: 8,
    flip: true,
    teleported: true,
    destroyOnClose: false,
    openDelay: undefined as number | undefined,
    closeDelay: undefined as number | undefined,
    interactive: undefined as boolean | undefined,
    closeOnClickOutside: undefined as boolean | undefined,
    closeOnEscape: undefined as boolean | undefined,
    autoFocus: false,
    returnFocus: true,
    role: 'dialog' as PopoverRole,
    ariaLabel: undefined as string | undefined,
    asChild: false,
    zIndex: undefined as number | undefined,
  } satisfies InferVueDefaults<PopoverProps>;
}

/** 气泡卡片组件的事件 */
export interface PopoverEmits {
  /** 显示状态变化时触发（用于 v-model:visible） */
  (event: 'update:visible', visible: boolean): void;

  /** 显示状态变化时触发 */
  (event: 'visible-change', visible: boolean): void;

  /** 入场动画结束后触发 */
  (event: 'after-enter'): void;

  /** 离场动画结束后触发 */
  (event: 'after-leave'): void;
}

/** 气泡卡片组件的插槽 */
export interface PopoverSlots {
  /** 触发器元素 */
  default?(): any;

  /** 自定义标题内容（优先级高于 title 属性） */
  title?(scope: PopoverSlotScope): any;

  /** 标题或内容前置图标区域 */
  prefix?(): any;

  /** 标题区后置附加区域（位于关闭按钮之前） */
  suffix?(scope: PopoverSlotScope): any;

  /** 自定义主体内容（优先级高于 content 属性） */
  content?(scope: PopoverSlotScope): any;

  /** 底部操作区域（如取消/确认按钮） */
  footer?(scope: PopoverSlotScope): any;

  /** 自定义加载指示器 */
  loading?(): any;
}

/** 气泡卡片组件对外暴露的方法 */
export interface PopoverExpose {
  /** 手动打开气泡卡片 */
  open: () => void;

  /** 手动关闭气泡卡片 */
  close: () => void;

  /** 手动切换气泡卡片显示状态 */
  toggle: () => void;

  /** 手动重新计算气泡卡片位置 */
  updatePosition: () => void;
}

/** 气泡卡片组组件的属性 */
export interface PopoverGroupProps {
  /**
   * 统一设置组内气泡的外观变体（子气泡显式设置时以子气泡为准）
   */
  variant?: PopoverVariant;

  /**
   * 统一设置组内气泡的尺寸（子气泡显式设置时以子气泡为准）
   */
  size?: PopoverSize;

  /**
   * 统一设置组内气泡的弹出位置（子气泡显式设置时以子气泡为准）
   */
  placement?: PopoverPlacement;

  /**
   * 统一设置组内气泡的触发方式（子气泡显式设置时以子气泡为准）
   */
  trigger?: PopoverTrigger | PopoverTrigger[];

  /**
   * 统一禁用组内气泡（子气泡显式设置时以子气泡为准）
   */
  disabled?: boolean;

  /**
   * 统一设置组内气泡是否显示箭头（子气泡显式设置时以子气泡为准）
   */
  showArrow?: boolean;

  /**
   * 统一设置组内气泡是否显示关闭按钮（子气泡显式设置时以子气泡为准）
   */
  showClose?: boolean;

  /**
   * 统一设置组内气泡的打开延迟（毫秒，子气泡显式设置时以子气泡为准）
   */
  openDelay?: number;

  /**
   * 统一设置组内气泡的关闭延迟（毫秒，子气泡显式设置时以子气泡为准）
   */
  closeDelay?: number;

  /**
   * 统一设置组内气泡是否允许指针移入内容区（子气泡显式设置时以子气泡为准）
   */
  interactive?: boolean;

  /**
   * 统一设置点击外部区域时是否关闭（子气泡显式设置时以子气泡为准）
   */
  closeOnClickOutside?: boolean;

  /**
   * 统一设置按 Escape 键时是否关闭（子气泡显式设置时以子气泡为准）
   */
  closeOnEscape?: boolean;

  /**
   * 统一设置组内气泡的宽度（子气泡显式设置时以子气泡为准）
   */
  width?: number | string;

  /**
   * 统一设置组内气泡的最大宽度（子气泡显式设置时以子气泡为准）
   */
  maxWidth?: number | string;

  /**
   * 是否互斥展开（打开同组另一个气泡时自动关闭当前展开的气泡）
   * @default true
   */
  exclusive?: boolean;
}

/** @hidden */
export function defaultPopoverGroupProps() {
  return {
    variant: undefined as PopoverVariant | undefined,
    size: undefined as PopoverSize | undefined,
    placement: undefined as PopoverPlacement | undefined,
    disabled: undefined as boolean | undefined,
    showArrow: undefined as boolean | undefined,
    showClose: undefined as boolean | undefined,
    openDelay: undefined as number | undefined,
    closeDelay: undefined as number | undefined,
    interactive: undefined as boolean | undefined,
    closeOnClickOutside: undefined as boolean | undefined,
    closeOnEscape: undefined as boolean | undefined,
    width: undefined as number | string | undefined,
    maxWidth: undefined as number | string | undefined,
    exclusive: true,
  } satisfies InferVueDefaults<PopoverGroupProps>;
}

/** 气泡卡片组组件的插槽 */
export interface PopoverGroupSlots {
  /** 组内内容 */
  default?(): any;
}

export type PopoverInstance = InstanceType<typeof PlPopover>;
export type PopoverGroupInstance = InstanceType<typeof PlPopoverGroup>;
