/** @module Segmented */
import { InferVueDefaults } from '@peili-ui/shared';

export type SegmentedValue = string | number;

export type SegmentedSize = 'xs' | 'small' | 'default' | 'large';

export type SegmentedVariant = 'default' | 'outline';

export type SegmentedStatus = 'default' | 'error' | 'warning' | 'success';

export type SegmentedBeforeChange = (
  nextValue: SegmentedValue,
) => boolean | Promise<boolean>;

/** 分段选项配置 */
export interface SegmentedOption {
  /** 选项展示文案；纯图标模式可留空并配合 `ariaLabel` */
  label?: string;

  /** 选项值 */
  value: SegmentedValue;

  /** 是否禁用该选项 */
  disabled?: boolean;

  /** 内置图标名称（传给 `PlIcon` 的 `name`） */
  icon?: string;

  /** 纯图标选项的无障碍标签；未提供文案时强烈建议设置 */
  ariaLabel?: string;
}

/** 分段控制器组件的属性 */
export interface SegmentedProps {
  /**
   * 当前选中值，支持 `v-model` 双向绑定
   */
  modelValue?: SegmentedValue;

  /**
   * 非受控模式下的默认选中值
   */
  defaultValue?: SegmentedValue;

  /**
   * 选项列表；为主要数据驱动 API
   * @default []
   */
  options?: SegmentedOption[];

  /**
   * 原生表单字段名（未传入时自动生成唯一名称，保证原生互斥与表单提交）
   */
  name?: string;

  /**
   * 外观变体
   * @default 'default'
   */
  variant?: SegmentedVariant;

  /**
   * 尺寸（可从 FormItem 继承）
   * @default 'default'
   */
  size?: SegmentedSize;

  /**
   * 校验状态（可从 FormItem 继承）；为 `'error'` 时自动同步 `aria-invalid="true"`
   * @default 'default'
   */
  status?: SegmentedStatus;

  /**
   * 是否禁用整个分段控制器（可从 FormItem 继承）
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否只读（可从 FormItem 继承）；保持焦点与可读性但阻止切换
   * @default false
   */
  readonly?: boolean;

  /**
   * 是否处于加载中状态（展示加载指示器、设置 `aria-busy="true"` 并阻止切换）
   * @default false
   */
  loading?: boolean;

  /**
   * 是否占满父容器宽度（选项均分拉伸）
   * @default false
   */
  block?: boolean;

  /**
   * 选中前的拦截钩子；返回 `false` 或 rejected Promise 可阻止切换，返回 Promise 时自动进入加载态
   */
  beforeChange?: SegmentedBeforeChange;
}

/** @hidden */
export function defaultSegmentedProps() {
  return {
    modelValue: undefined as SegmentedValue | undefined,
    defaultValue: undefined as SegmentedValue | undefined,
    options: () => [] as SegmentedOption[],
    name: undefined as string | undefined,
    variant: 'default' as SegmentedVariant,
    size: undefined as SegmentedSize | undefined,
    status: undefined as SegmentedStatus | undefined,
    disabled: undefined as boolean | undefined,
    readonly: undefined as boolean | undefined,
    loading: false,
    block: false,
  } satisfies InferVueDefaults<SegmentedProps>;
}

/** 分段控制器组件的事件 */
export interface SegmentedEmits {
  /** 选中值变化时触发（用于 `v-model`） */
  (event: 'update:modelValue', value: SegmentedValue): void;

  /** 选中值确认后触发 */
  (event: 'change', value: SegmentedValue): void;

  /** 获得焦点时触发 */
  (event: 'focus', e: FocusEvent): void;

  /** 失去焦点时触发 */
  (event: 'blur', e: FocusEvent): void;
}

/** 分段控制器组件的插槽信息 */
export interface SegmentedSlots {
  /** 自定义单个选项内容 */
  option?(props: { option: SegmentedOption; active: boolean; disabled: boolean }): any;

  /** 自定义选项图标区域 */
  icon?(props: { option: SegmentedOption; active: boolean }): any;

  /** 自定义加载中指示器 */
  loading?(): any;
}

/** 分段控制器组件对外暴露的方法 */
export interface SegmentedExpose {
  /** 聚焦当前选中项（若无可聚焦项则聚焦首个可用项） */
  focus: () => void;

  /** 使当前聚焦项失焦 */
  blur: () => void;

  /** 以编程方式选中指定值（受 `disabled` / `readonly` / `loading` / `beforeChange` 约束） */
  select: (value: SegmentedValue) => void;
}
