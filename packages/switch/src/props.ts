/** @module Switch */
import { InferVueDefaults } from '@peili-ui/shared';

export type SwitchValue = boolean | string | number;

export type SwitchVariant = 'default' | 'success' | 'warning' | 'destructive' | 'outline';

export type SwitchSize = 'xs' | 'small' | 'default' | 'large';

export type SwitchStatus = 'default' | 'error' | 'warning' | 'success';

export type SwitchLabelPlacement = 'end' | 'start';

export type SwitchGroupOrientation = 'horizontal' | 'vertical';

export type SwitchBeforeChange = (nextValue: SwitchValue) => boolean | Promise<boolean>;

/** 开关组件的属性 */
export interface SwitchProps {
  /**
   * 绑定值，支持 `v-model` 双向绑定（未传入时可作为非受控开关使用）
   */
  modelValue?: SwitchValue;

  /**
   * 非受控模式下的默认开启状态
   * @default false
   */
  defaultChecked?: boolean;

  /**
   * 开启状态对应的值
   * @default true
   */
  checkedValue?: SwitchValue;

  /**
   * 关闭状态对应的值
   * @default false
   */
  uncheckedValue?: SwitchValue;

  /**
   * 在 `PlSwitchGroup` 开启数组 `v-model` 时，当前开关对应的选项值
   */
  value?: SwitchValue;

  /**
   * 开关外观变体（在 `PlSwitchGroup` 内可从组继承）
   * @default 'default'
   */
  variant?: SwitchVariant;

  /**
   * 开关尺寸（在 `PlSwitchGroup` 内可从组继承）
   * @default 'default'
   */
  size?: SwitchSize;

  /**
   * 校验状态（在 `PlSwitchGroup` 内可从组继承）；为 `'error'` 时自动同步 `aria-invalid="true"`
   * @default 'default'
   */
  status?: SwitchStatus;

  /**
   * 是否禁用（在 `PlSwitchGroup` 内可从组继承）
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否只读（在 `PlSwitchGroup` 内可从组继承）；保持焦点与可读性但阻止切换
   * @default false
   */
  readonly?: boolean;

  /**
   * 是否处于加载中状态（在滑块内展示加载指示器、设置 `aria-busy="true"` 与 `aria-disabled="true"`，保持焦点并阻止切换）
   * @default false
   */
  loading?: boolean;

  /**
   * 开启状态下轨道内部显示的文案
   * @default ''
   */
  checkedText?: string;

  /**
   * 关闭状态下轨道内部显示的文案
   * @default ''
   */
  uncheckedText?: string;

  /**
   * 默认插槽标签相对轨道的摆放位置（在 `PlSwitchGroup` 内可从组继承）
   * @default 'end'
   */
  labelPlacement?: SwitchLabelPlacement;

  /**
   * 是否占满父容器宽度并在标签与轨道之间两端对齐（在 `PlSwitchGroup` 内可从组继承）
   * @default false
   */
  block?: boolean;

  /**
   * 切换前的拦截钩子；返回 `false` 或 rejected Promise 可阻止切换，返回 Promise 时自动进入加载态
   */
  beforeChange?: SwitchBeforeChange;
}

/** @hidden */
export function defaultSwitchProps() {
  return {
    modelValue: undefined as SwitchValue | undefined,
    defaultChecked: false,
    checkedValue: true as SwitchValue,
    uncheckedValue: false as SwitchValue,
    value: undefined as SwitchValue | undefined,
    variant: undefined as SwitchVariant | undefined,
    size: undefined as SwitchSize | undefined,
    status: undefined as SwitchStatus | undefined,
    disabled: undefined as boolean | undefined,
    readonly: undefined as boolean | undefined,
    loading: false,
    checkedText: '',
    uncheckedText: '',
    labelPlacement: undefined as SwitchLabelPlacement | undefined,
    block: undefined as boolean | undefined,
  } satisfies InferVueDefaults<SwitchProps>;
}

/** 开关组件的事件 */
export interface SwitchEmits {
  /** 开关值变化时触发（用于 `v-model`） */
  (event: 'update:modelValue', value: SwitchValue): void;

  /** 开关状态切换完成时触发 */
  (event: 'change', value: SwitchValue): void;

  /** 获得焦点时触发 */
  (event: 'focus', e: FocusEvent): void;

  /** 失去焦点时触发 */
  (event: 'blur', e: FocusEvent): void;
}

/** 开关组件的插槽信息 */
export interface SwitchSlots {
  /** 开关标签内容 */
  default?(): any;

  /** 开启状态下轨道内部内容（优先级高于 `checkedText`） */
  checked?(): any;

  /** 关闭状态下轨道内部内容（优先级高于 `uncheckedText`） */
  unchecked?(): any;

  /** 开关轨道前置内容 */
  prefix?(): any;

  /** 开关轨道后置内容 */
  suffix?(): any;

  /** 自定义滑块内部内容（加载中时由加载指示器替换） */
  thumb?(props: { checked: boolean }): any;

  /** 自定义加载中指示器 */
  loading?(): any;
}

/** 开关组件对外暴露的方法 */
export interface SwitchExpose {
  /** 聚焦开关 */
  focus: () => void;

  /** 使开关失焦 */
  blur: () => void;

  /** 以编程方式切换开关状态（受 `disabled` / `readonly` / `loading` / `beforeChange` 约束） */
  toggle: () => void;
}

/** 开关组组件的属性 */
export interface SwitchGroupProps {
  /**
   * 组级选中值数组，与子开关的 `value` 配合实现多开关集合双向绑定
   */
  modelValue?: SwitchValue[];

  /**
   * 排列方向
   * @default 'horizontal'
   */
  orientation?: SwitchGroupOrientation;

  /**
   * 统一设置组内开关外观变体（子开关显式设置时以子开关为准）
   */
  variant?: SwitchVariant;

  /**
   * 统一设置组内开关尺寸（子开关显式设置时以子开关为准）
   */
  size?: SwitchSize;

  /**
   * 统一设置组内开关校验状态（子开关显式设置时以子开关为准）
   */
  status?: SwitchStatus;

  /**
   * 统一禁用组内开关（子开关显式设置时以子开关为准）
   */
  disabled?: boolean;

  /**
   * 统一设置组内开关为只读（子开关显式设置时以子开关为准）
   */
  readonly?: boolean;

  /**
   * 统一设置组内开关默认标签位置（子开关显式设置时以子开关为准）
   */
  labelPlacement?: SwitchLabelPlacement;

  /**
   * 是否占满父容器宽度（同时向下传递给组内开关作为默认 `block` 值）
   * @default false
   */
  block?: boolean;
}

/** @hidden */
export function defaultSwitchGroupProps() {
  return {
    orientation: 'horizontal' as SwitchGroupOrientation,
    variant: undefined as SwitchVariant | undefined,
    size: undefined as SwitchSize | undefined,
    status: undefined as SwitchStatus | undefined,
    disabled: undefined as boolean | undefined,
    readonly: undefined as boolean | undefined,
    labelPlacement: undefined as SwitchLabelPlacement | undefined,
    block: false,
  } satisfies InferVueDefaults<SwitchGroupProps>;
}

/** 开关组组件的事件 */
export interface SwitchGroupEmits {
  /** 组内选中集合变化时触发（用于 `v-model`） */
  (event: 'update:modelValue', value: SwitchValue[]): void;

  /** 组内选中集合变化时触发 */
  (event: 'change', value: SwitchValue[]): void;
}

/** 开关组组件的插槽信息 */
export interface SwitchGroupSlots {
  /** 组内的开关列表 */
  default?(): any;
}
