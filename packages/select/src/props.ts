/** @module Select */
import { InferVueDefaults } from '@peili-ui/shared';
import type { PopupPlacement } from '@peili-ui/popup';
import type PlSelect from './select.vue';

export type SelectVariant = 'outline' | 'filled' | 'ghost';

export type SelectSize = 'xs' | 'small' | 'default' | 'large';

export type SelectStatus = 'default' | 'error' | 'warning' | 'success';

export type SelectOptionValue = string | number;

export type SelectValue = SelectOptionValue | SelectOptionValue[] | null;

/** 下拉选项 */
export interface SelectOption {
  /** 选项展示文本 */
  label: string;

  /** 选项值 */
  value: SelectOptionValue;

  /** 是否禁用该选项 */
  disabled?: boolean;

  /** 选项辅助描述文本 */
  description?: string;
}

/** 选项分组 */
export interface SelectOptionGroup {
  /** 分组标题 */
  label: string;

  /** 分组内的选项列表 */
  options: SelectOption[];

  /** 是否禁用整个分组 */
  disabled?: boolean;
}

/** 选项列表条目（单个选项或选项分组） */
export type SelectOptionItem = SelectOption | SelectOptionGroup;

/** 自定义筛选函数 */
export type SelectFilterMethod = (query: string, option: SelectOption) => boolean;

/** 选择器组件的属性 */
export interface SelectProps {
  /**
   * 选中值，支持 v-model 双向绑定（多选模式下为数组）
   * @default null
   */
  modelValue?: SelectValue;

  /**
   * 选项列表，支持普通选项与分组选项混排
   * @default []
   */
  options?: SelectOptionItem[];

  /**
   * 选择器外观变体
   * @default 'outline'
   */
  variant?: SelectVariant;

  /**
   * 选择器尺寸（与 PlButton / PlInput 高度对齐）
   * @default 'default'
   */
  size?: SelectSize;

  /**
   * 校验状态；为 `'error'` 时自动同步 `aria-invalid="true"`
   * @default 'default'
   */
  status?: SelectStatus;

  /**
   * 占位文本
   * @default '请选择'
   */
  placeholder?: string;

  /**
   * 是否禁用
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否处于加载中状态（展示加载指示器并设置 `aria-busy="true"`，保留键盘焦点并阻止展开与清空）
   * @default false
   */
  loading?: boolean;

  /**
   * 加载中提示文本（面板已展开且处于加载态时展示）
   * @default '加载中...'
   */
  loadingText?: string;

  /**
   * 是否可清空
   * @default false
   */
  clearable?: boolean;

  /**
   * 清空按钮的无障碍名称（`aria-label`）
   * @default '清空选择'
   */
  clearLabel?: string;

  /**
   * 是否开启多选模式
   * @default false
   */
  multiple?: boolean;

  /**
   * 多选模式下最多展示的标签数量，超出部分折叠为 `+N`
   */
  maxTagCount?: number;

  /**
   * 是否支持搜索筛选选项
   * @default false
   */
  filterable?: boolean;

  /**
   * 自定义筛选方法（仅 `filterable` 为 `true` 时生效）
   */
  filterMethod?: SelectFilterMethod;

  /**
   * 无匹配筛选结果时的提示文本
   * @default '无匹配结果'
   */
  noMatchText?: string;

  /**
   * 选项为空时的提示文本
   * @default '暂无数据'
   */
  emptyText?: string;

  /**
   * 是否占满父容器宽度
   * @default true
   */
  block?: boolean;

  /**
   * 原生表单字段名，设置后同步渲染隐藏域以参与表单提交
   */
  name?: string;

  /**
   * 下拉面板是否传送到 body
   * @default true
   */
  teleported?: boolean;

  /**
   * 下拉面板弹出位置
   * @default 'bottom-start'
   */
  placement?: PopupPlacement;
}

/** @hidden */
export function defaultSelectProps() {
  return {
    modelValue: undefined,
    options: () => [] as SelectOptionItem[],
    variant: 'outline' as SelectVariant,
    size: undefined as SelectSize | undefined,
    status: undefined as SelectStatus | undefined,
    placeholder: '请选择',
    disabled: undefined as boolean | undefined,
    loading: false,
    loadingText: '加载中...',
    clearable: false,
    clearLabel: '清空选择',
    multiple: false,
    maxTagCount: undefined as number | undefined,
    filterable: false,
    filterMethod: undefined as SelectFilterMethod | undefined,
    noMatchText: '无匹配结果',
    emptyText: '暂无数据',
    block: true,
    name: undefined as string | undefined,
    teleported: true,
    placement: 'bottom-start' as PopupPlacement,
  } satisfies InferVueDefaults<SelectProps>;
}

/** 选择器组件的事件 */
export interface SelectEmits {
  /** 选中值变化时触发（用于 v-model） */
  (event: 'update:modelValue', val: SelectValue): void;

  /** 选中值变化时触发 */
  (event: 'change', val: SelectValue): void;

  /** 下拉框显示状态变化时触发 */
  (event: 'visible-change', visible: boolean): void;

  /** 点击清空按钮时触发 */
  (event: 'clear'): void;

  /** 触发器获得焦点时触发 */
  (event: 'focus', e: FocusEvent): void;

  /** 触发器失去焦点时触发 */
  (event: 'blur', e: FocusEvent): void;

  /** 搜索关键词变化时触发（`filterable` 模式下） */
  (event: 'search', query: string): void;

  /** 多选模式下移除单个标签时触发 */
  (event: 'remove-tag', val: SelectOptionValue): void;
}

/** 选择器组件的插槽信息 */
export interface SelectSlots {
  /** 触发器前置内容 */
  prefix?(): any;

  /** 触发器后置内容 */
  suffix?(): any;

  /** 自定义加载中指示器 */
  loading?(): any;

  /** 自定义选中项展示内容 */
  label?(props: { option: SelectOption }): any;

  /** 自定义下拉选项渲染内容 */
  option?(props: {
    option: SelectOption;
    selected: boolean;
    active: boolean;
    disabled: boolean;
  }): any;

  /** 自定义空状态内容 */
  empty?(): any;

  /** 下拉面板顶部内容 */
  header?(): any;

  /** 下拉面板底部内容 */
  footer?(): any;
}

/** 选择器组件对外暴露的方法 */
export interface SelectExpose {
  /** 打开下拉面板 */
  open: () => void;

  /** 关闭下拉面板 */
  close: () => void;

  /** 清空选中值 */
  clear: () => void;

  /** 聚焦选择器 */
  focus: () => void;

  /** 使选择器失焦 */
  blur: () => void;
}

export type SelectInstance = InstanceType<typeof PlSelect>;
