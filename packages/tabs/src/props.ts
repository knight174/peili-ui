/** @module Tabs */
import { InferVueDefaults } from '@peili-ui/shared';
import type PlTabs from './tabs.vue';
import type PlTabPane from './tab-pane.vue';

export type TabKey = string | number;

export type TabsVariant = 'line' | 'card' | 'pills' | 'segmented';

export type TabsSize = 'xs' | 'small' | 'default' | 'large';

export type TabsPosition = 'top' | 'bottom' | 'left' | 'right';

export type TabsActivation = 'automatic' | 'manual';

export type TabsBeforeLeave = (
  nextName: TabKey,
  prevName: TabKey | undefined,
) => boolean | Promise<boolean>;

/** 标签页容器组件的属性 */
export interface TabsProps {
  /**
   * 当前激活标签页的唯一标识，支持 v-model 双向绑定
   */
  modelValue?: TabKey;

  /**
   * 非受控模式下的默认激活标签页标识
   */
  defaultValue?: TabKey;

  /**
   * 标签页外观变体
   * @default 'line'
   */
  variant?: TabsVariant;

  /**
   * 标签页尺寸
   * @default 'default'
   */
  size?: TabsSize;

  /**
   * 标签栏所在方位（`left`/`right` 自动切换为纵向键盘导航）
   * @default 'top'
   */
  position?: TabsPosition;

  /**
   * 键盘焦点移动时的激活策略：`automatic` 随焦点自动切换，`manual` 需按 Enter/Space 确认
   * @default 'automatic'
   */
  activation?: TabsActivation;

  /**
   * 方向键导航到达首尾时是否循环切换
   * @default true
   */
  loop?: boolean;

  /**
   * 标签是否等宽撑满标签栏
   * @default false
   */
  stretch?: boolean;

  /**
   * 是否禁用整个标签页切换
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否处于加载中状态（展示加载指示器并设置 `aria-busy="true"`，阻止切换）
   * @default false
   */
  loading?: boolean;

  /**
   * 是否允许关闭标签（可被单个 `PlTabPane` 的 `closable` 覆盖）
   * @default false
   */
  closable?: boolean;

  /**
   * 是否显示新增标签按钮
   * @default false
   */
  addable?: boolean;

  /**
   * 新增标签按钮的无障碍名称
   * @default '新增标签页'
   */
  addLabel?: string;

  /**
   * 是否支持浏览器「页内查找」自动展开未激活面板（使用 `hidden="until-found"` 与 `beforematch`）
   * @default true
   */
  searchable?: boolean;

  /**
   * 切换离开时是否销毁未激活面板内容（为 `true` 时不保留面板 DOM）
   * @default false
   */
  destroyInactive?: boolean;

  /**
   * 切换前守卫钩子，返回 `false` 或 resolve 为 `false` 可阻止切换
   */
  beforeLeave?: TabsBeforeLeave;

  /**
   * 标签列表的无障碍名称（`aria-label`）
   * @default '标签页'
   */
  ariaLabel?: string;
}

/** @hidden */
export function defaultTabsProps() {
  return {
    modelValue: undefined as TabKey | undefined,
    defaultValue: undefined as TabKey | undefined,
    variant: 'line' as TabsVariant,
    size: 'default' as TabsSize,
    position: 'top' as TabsPosition,
    activation: 'automatic' as TabsActivation,
    loop: true,
    stretch: false,
    disabled: false,
    loading: false,
    closable: false,
    addable: false,
    addLabel: '新增标签页',
    searchable: true,
    destroyInactive: false,
    beforeLeave: undefined as TabsBeforeLeave | undefined,
    ariaLabel: '标签页',
  } satisfies InferVueDefaults<TabsProps>;
}

/** 标签页容器组件的事件 */
export interface TabsEmits {
  /** 激活标签变化时触发（用于 v-model） */
  (event: 'update:modelValue', name: TabKey): void;

  /** 激活标签变化时触发 */
  (event: 'change', name: TabKey): void;

  /** 点击标签项时触发（无论是否已激活） */
  (event: 'tab-click', name: TabKey, e: MouseEvent): void;

  /** 点击标签关闭按钮时触发 */
  (event: 'tab-remove', name: TabKey): void;

  /** 点击新增标签按钮时触发 */
  (event: 'tab-add'): void;
}

/** 标签页容器组件的插槽信息 */
export interface TabsSlots {
  /** 标签面板列表（推荐放入多个 `PlTabPane`） */
  default?(): any;

  /** 标签栏前置内容（位于 `tablist` 外部） */
  prefix?(): any;

  /** 标签栏后置附加内容（位于 `tablist` 外部） */
  suffix?(): any;

  /** 自定义加载指示器 */
  loading?(): any;
}

/** 标签页容器组件对外暴露的方法 */
export interface TabsExpose {
  /** 编程式切换到指定标签页 */
  select: (name: TabKey) => Promise<boolean>;

  /** 将焦点移动到指定（或当前激活）标签按钮 */
  focusTab: (name?: TabKey) => void;

  /** 获取根节点 DOM 元素 */
  el: () => HTMLElement | undefined;
}

/** 标签面板子项的属性 */
export interface TabPaneProps {
  /**
   * 面板唯一标识，与 `PlTabs` 的 `modelValue` 对应
   */
  name: TabKey;

  /**
   * 标签显示文本（也可使用 `#label` 插槽自定义）
   * @default ''
   */
  label?: string;

  /**
   * 是否禁用该标签页（未显式设置时继承自 `PlTabs`）
   */
  disabled?: boolean;

  /**
   * 是否可关闭（未显式设置时继承自 `PlTabs`）
   */
  closable?: boolean;

  /**
   * 关闭按钮的无障碍名称（未设置时自动使用 `关闭 ${label}`）
   */
  closeLabel?: string;

  /**
   * 该标签项是否处于加载态
   * @default false
   */
  loading?: boolean;

  /**
   * 是否延迟渲染面板内容（首次激活后再挂载）
   * @default false
   */
  lazy?: boolean;
}

/** @hidden */
export function defaultTabPaneProps() {
  return {
    label: '',
    disabled: undefined as boolean | undefined,
    closable: undefined as boolean | undefined,
    closeLabel: undefined as string | undefined,
    loading: false,
    lazy: false,
  } satisfies InferVueDefaults<Omit<TabPaneProps, 'name'>>;
}

/** 标签面板子项的插槽信息 */
export interface TabPaneSlots {
  /** 面板主体内容 */
  default?(): any;

  /** 自定义标签标题内容 */
  label?(): any;

  /** 标签前置内容（如图标） */
  prefix?(): any;

  /** 标签后置内容（如徽标） */
  suffix?(): any;
}

export type TabsInstance = InstanceType<typeof PlTabs>;
export type TabPaneInstance = InstanceType<typeof PlTabPane>;
