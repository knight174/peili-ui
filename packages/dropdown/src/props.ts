/** @module Dropdown */
import { InferVueDefaults } from '@peili-ui/shared';
import type { PopupPlacement, PopupTrigger } from '@peili-ui/popup';
import type PlDropdown from './dropdown.vue';
import type PlDropdownGroup from './dropdown-group.vue';

export type DropdownVariant = 'default' | 'secondary' | 'inverted' | 'outline';

export type DropdownSize = 'xs' | 'small' | 'default' | 'large';

export type DropdownTrigger = PopupTrigger;

export type DropdownPlacement = PopupPlacement;

export type DropdownOptionValue = string | number;

export type DropdownItemVariant =
  | 'default'
  | 'destructive'
  | 'primary'
  | 'success'
  | 'warning'
  | 'info';

export type DropdownItemType = 'item' | 'checkbox' | 'radio';

/** 下拉菜单单项配置 */
export interface DropdownOption {
  /** 菜单项展示文本 */
  label: string;

  /** 选中时透传给 `command` 的指令值 */
  value: DropdownOptionValue;

  /** 是否禁用该项 */
  disabled?: boolean;

  /** 是否在该项上方显示分割线 */
  divided?: boolean;

  /** 菜单项语义色调（如 `'destructive'` 用于危险操作） */
  variant?: DropdownItemVariant;

  /** 前置图标名称（对应 `PlIcon` 已注册图标） */
  icon?: string;

  /** 右侧快捷键提示文本（如 `'⌘K'`，仅视觉展示并设置 `aria-hidden="true"`） */
  shortcut?: string;

  /** 辅助描述文本（渲染在主文本下方） */
  description?: string;

  /** 菜单项交互类型：普通指令、复选项或单选项 */
  type?: DropdownItemType;

  /** 复选 / 单选项的勾选状态（配合 `type: 'checkbox' | 'radio'` 使用） */
  checked?: boolean;

  /** 链接地址；传入时自动渲染为原生 `<a>`（禁用时省略 `href`） */
  href?: string;

  /** 链接打开方式；设为 `'_blank'` 时自动补齐 `rel="noopener noreferrer"` */
  target?: string;

  /** 链接 `rel` 属性 */
  rel?: string;

  /** 点击该项后是否保持菜单展开（优先级高于组件级 `hideOnClick`） */
  keepOpen?: boolean;
}

/** 下拉菜单选项分组 */
export interface DropdownOptionGroup {
  /** 分组标题 */
  label: string;

  /** 分组内的菜单项列表 */
  options: DropdownOption[];

  /** 是否禁用整个分组内的全部菜单项 */
  disabled?: boolean;

  /** 是否在该分组上方显示分割线 */
  divided?: boolean;
}

/** 菜单选项条目（单个选项或选项分组） */
export type DropdownOptionItem = DropdownOption | DropdownOptionGroup;

/** 下拉菜单通用插槽作用域参数 */
export interface DropdownSlotScope {
  /** 关闭当前下拉菜单 */
  close: () => void;
}

/** 下拉菜单项插槽作用域参数 */
export interface DropdownItemSlotScope {
  /** 当前菜单项原始配置 */
  option: DropdownOption;

  /** 当前菜单项是否禁用（包含所属分组禁用态） */
  disabled: boolean;

  /** 关闭当前下拉菜单 */
  close: () => void;
}

/** 下拉菜单组件的属性 */
export interface DropdownProps {
  /**
   * 是否显示下拉菜单，支持 `v-model:visible`；未传时为非受控模式
   */
  visible?: boolean;

  /**
   * 菜单项配置，支持普通选项与分组选项混排
   * @default []
   */
  options?: DropdownOptionItem[];

  /**
   * 菜单外观变体（在 `PlDropdownGroup` 内时可从组继承）
   * @default 'default'
   */
  variant?: DropdownVariant;

  /**
   * 菜单尺寸（在 `PlDropdownGroup` 内时可从组继承）
   * @default 'default'
   */
  size?: DropdownSize;

  /**
   * 触发方式；可传数组组合（在 `PlDropdownGroup` 内时可从组继承）
   * @default 'click'
   */
  trigger?: DropdownTrigger | DropdownTrigger[];

  /**
   * 弹出位置（在 `PlDropdownGroup` 内时可从组继承）
   * @default 'bottom-start'
   */
  placement?: DropdownPlacement;

  /**
   * 是否整体禁用（在 `PlDropdownGroup` 内时可从组继承）
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否处于加载状态（展示加载指示器、设置 `aria-busy="true"` 并阻止菜单项交互）
   * @default false
   */
  loading?: boolean;

  /**
   * 菜单无选项时的空状态提示文案
   * @default '暂无数据'
   */
  emptyText?: string;

  /**
   * 点击菜单项后是否自动收起菜单（在 `PlDropdownGroup` 内时可从组继承）
   * @default true
   */
  hideOnClick?: boolean;

  /**
   * 是否显示指示箭头（在 `PlDropdownGroup` 内时可从组继承）
   * @default false
   */
  showArrow?: boolean;

  /**
   * 菜单宽度（数字单位为 px，字符串原样透传；在 `PlDropdownGroup` 内时可从组继承）
   */
  width?: number | string;

  /**
   * 菜单最小宽度（数字单位为 px，字符串原样透传；在 `PlDropdownGroup` 内时可从组继承）
   */
  minWidth?: number | string;

  /**
   * 菜单列表最大高度，超出时纵向滚动（数字单位为 px；在 `PlDropdownGroup` 内时可从组继承）
   */
  maxHeight?: number | string;

  /**
   * 菜单宽度是否与触发器保持一致（在 `PlDropdownGroup` 内时可从组继承）
   * @default false
   */
  matchTriggerWidth?: boolean;

  /**
   * 菜单与触发器的间距（px）；未传时有箭头默认 `8`，无箭头默认 `4`
   */
  offset?: number;

  /**
   * 触及视口边界时是否自动翻转
   * @default true
   */
  flip?: boolean;

  /**
   * 是否将菜单浮层插入到 `body`
   * @default true
   */
  teleported?: boolean;

  /**
   * 关闭时是否销毁菜单 DOM
   * @default false
   */
  destroyOnClose?: boolean;

  /**
   * hover / focus 打开延迟（毫秒，在 `PlDropdownGroup` 内时可从组继承）
   * @default 0
   */
  openDelay?: number;

  /**
   * hover 关闭延迟（毫秒，在 `PlDropdownGroup` 内时可从组继承）
   * @default 150
   */
  closeDelay?: number;

  /**
   * 点击菜单与触发器外部区域时是否关闭（仅 `click` 触发；在 `PlDropdownGroup` 内时可从组继承）
   * @default true
   */
  closeOnClickOutside?: boolean;

  /**
   * 按 `Escape` 键时是否关闭（非 `manual` 触发；在 `PlDropdownGroup` 内时可从组继承）
   * @default true
   */
  closeOnEscape?: boolean;

  /**
   * 通过键盘或选择指令关闭菜单时，是否将焦点归还给触发器
   * @default true
   */
  returnFocus?: boolean;

  /**
   * 菜单容器的无障碍名称（未传时自动通过 `aria-labelledby` 关联触发器）
   */
  ariaLabel?: string;

  /**
   * 移除触发器外层包裹元素，将交互事件与无障碍属性直接合并到唯一子元素上
   * @default false
   */
  asChild?: boolean;

  /**
   * 自定义层级；未传时按浮层默认层级自动递增
   */
  zIndex?: number;
}

/** @hidden */
export function defaultDropdownProps() {
  return {
    visible: undefined as boolean | undefined,
    options: () => [] as DropdownOptionItem[],
    variant: undefined as DropdownVariant | undefined,
    size: undefined as DropdownSize | undefined,
    placement: undefined as DropdownPlacement | undefined,
    disabled: undefined as boolean | undefined,
    loading: false,
    emptyText: '暂无数据',
    hideOnClick: undefined as boolean | undefined,
    showArrow: undefined as boolean | undefined,
    width: undefined as number | string | undefined,
    minWidth: undefined as number | string | undefined,
    maxHeight: undefined as number | string | undefined,
    matchTriggerWidth: undefined as boolean | undefined,
    offset: undefined as number | undefined,
    flip: true,
    teleported: true,
    destroyOnClose: false,
    openDelay: undefined as number | undefined,
    closeDelay: undefined as number | undefined,
    closeOnClickOutside: undefined as boolean | undefined,
    closeOnEscape: undefined as boolean | undefined,
    returnFocus: true,
    ariaLabel: undefined as string | undefined,
    asChild: false,
    zIndex: undefined as number | undefined,
  } satisfies InferVueDefaults<DropdownProps>;
}

/** 下拉菜单组件的事件 */
export interface DropdownEmits {
  /** 点击或键盘激活菜单项时触发 */
  (event: 'command', value: DropdownOptionValue, option: DropdownOption): void;

  /** 显示状态变化时触发（用于 `v-model:visible`） */
  (event: 'update:visible', visible: boolean): void;

  /** 菜单展开或收起时触发 */
  (event: 'visible-change', visible: boolean): void;

  /** 入场动画结束后触发 */
  (event: 'after-enter'): void;

  /** 离场动画结束后触发 */
  (event: 'after-leave'): void;
}

/** 下拉菜单组件的插槽 */
export interface DropdownSlots {
  /** 触发器元素 */
  default?(): any;

  /** 菜单顶部自定义区域 */
  header?(scope: DropdownSlotScope): any;

  /** 菜单底部自定义区域 */
  footer?(scope: DropdownSlotScope): any;

  /** 自定义菜单项主体内容 */
  item?(scope: DropdownItemSlotScope): any;

  /** 自定义菜单项前置内容（替代默认图标 / 勾选位） */
  prefix?(scope: DropdownItemSlotScope): any;

  /** 自定义菜单项后置内容（替代默认快捷键位） */
  suffix?(scope: DropdownItemSlotScope): any;

  /** 自定义空状态内容 */
  empty?(): any;

  /** 自定义加载指示器 */
  loading?(): any;
}

/** 下拉菜单组件对外暴露的方法 */
export interface DropdownExpose {
  /** 手动展开下拉菜单 */
  open: () => void;

  /** 手动收起下拉菜单 */
  close: () => void;

  /** 手动切换下拉菜单显示状态 */
  toggle: () => void;

  /** 手动重新计算下拉菜单位置 */
  updatePosition: () => void;
}

/** 下拉菜单组组件的属性 */
export interface DropdownGroupProps {
  /** 统一设置组内菜单的外观变体（子菜单显式设置时以子菜单为准） */
  variant?: DropdownVariant;

  /** 统一设置组内菜单的尺寸（子菜单显式设置时以子菜单为准） */
  size?: DropdownSize;

  /** 统一设置组内菜单的弹出位置（子菜单显式设置时以子菜单为准） */
  placement?: DropdownPlacement;

  /** 统一设置组内菜单的触发方式（子菜单显式设置时以子菜单为准） */
  trigger?: DropdownTrigger | DropdownTrigger[];

  /** 统一禁用组内菜单（子菜单显式设置时以子菜单为准） */
  disabled?: boolean;

  /** 统一设置组内菜单是否显示箭头（子菜单显式设置时以子菜单为准） */
  showArrow?: boolean;

  /** 统一设置点击菜单项后是否收起菜单（子菜单显式设置时以子菜单为准） */
  hideOnClick?: boolean;

  /** 统一设置组内菜单的打开延迟（毫秒，子菜单显式设置时以子菜单为准） */
  openDelay?: number;

  /** 统一设置组内菜单的关闭延迟（毫秒，子菜单显式设置时以子菜单为准） */
  closeDelay?: number;

  /** 统一设置点击外部区域时是否关闭（子菜单显式设置时以子菜单为准） */
  closeOnClickOutside?: boolean;

  /** 统一设置按 `Escape` 键时是否关闭（子菜单显式设置时以子菜单为准） */
  closeOnEscape?: boolean;

  /** 统一设置组内菜单的宽度（子菜单显式设置时以子菜单为准） */
  width?: number | string;

  /** 统一设置组内菜单的最小宽度（子菜单显式设置时以子菜单为准） */
  minWidth?: number | string;

  /** 统一设置组内菜单的最大高度（子菜单显式设置时以子菜单为准） */
  maxHeight?: number | string;

  /** 统一设置组内菜单宽度是否与触发器一致（子菜单显式设置时以子菜单为准） */
  matchTriggerWidth?: boolean;

  /**
   * 是否互斥展开（打开同组另一个菜单时自动关闭当前展开的菜单）
   * @default true
   */
  exclusive?: boolean;
}

/** @hidden */
export function defaultDropdownGroupProps() {
  return {
    variant: undefined as DropdownVariant | undefined,
    size: undefined as DropdownSize | undefined,
    placement: undefined as DropdownPlacement | undefined,
    disabled: undefined as boolean | undefined,
    showArrow: undefined as boolean | undefined,
    hideOnClick: undefined as boolean | undefined,
    openDelay: undefined as number | undefined,
    closeDelay: undefined as number | undefined,
    closeOnClickOutside: undefined as boolean | undefined,
    closeOnEscape: undefined as boolean | undefined,
    width: undefined as number | string | undefined,
    minWidth: undefined as number | string | undefined,
    maxHeight: undefined as number | string | undefined,
    matchTriggerWidth: undefined as boolean | undefined,
    exclusive: true,
  } satisfies InferVueDefaults<DropdownGroupProps>;
}

/** 下拉菜单组组件的插槽 */
export interface DropdownGroupSlots {
  /** 组内内容 */
  default?(): any;
}

export type DropdownInstance = InstanceType<typeof PlDropdown>;
export type DropdownGroupInstance = InstanceType<typeof PlDropdownGroup>;
