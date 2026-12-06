/** @module Checkbox */
import { InferVueDefaults } from '@peili-ui/shared';

export type CheckboxValue = boolean | string | number;

export type CheckboxVariant = 'default' | 'success' | 'warning' | 'destructive' | 'outline';

export type CheckboxSize = 'xs' | 'small' | 'default' | 'large';

export type CheckboxStatus = 'default' | 'error' | 'warning' | 'success';

export type CheckboxLabelPlacement = 'end' | 'start';

export type CheckboxGroupOrientation = 'horizontal' | 'vertical';

export type CheckboxBeforeChange = (nextValue: CheckboxValue) => boolean | Promise<boolean>;

/** 复选框组件的属性 */
export interface CheckboxProps {
  /**
   * 绑定值，支持 `v-model` 双向绑定（未传入时可作为非受控复选框使用）
   */
  modelValue?: CheckboxValue;

  /**
   * 非受控模式下的默认勾选状态
   * @default false
   */
  defaultChecked?: boolean;

  /**
   * 是否处于半选状态（仅影响视觉与 `indeterminate` DOM 属性 / `aria-checked="mixed"`，常用于全选联动）
   * @default false
   */
  indeterminate?: boolean;

  /**
   * 勾选状态对应的值
   * @default true
   */
  checkedValue?: CheckboxValue;

  /**
   * 未勾选状态对应的值
   * @default false
   */
  uncheckedValue?: CheckboxValue;

  /**
   * 在 `PlCheckboxGroup` 内使用时，当前复选框对应的选项值
   */
  value?: CheckboxValue;

  /**
   * 复选框外观变体（在 `PlCheckboxGroup` 内可从组继承）
   * @default 'default'
   */
  variant?: CheckboxVariant;

  /**
   * 复选框尺寸（在 `PlCheckboxGroup` 内可从组继承）
   * @default 'default'
   */
  size?: CheckboxSize;

  /**
   * 校验状态（在 `PlCheckboxGroup` 内可从组继承）；为 `'error'` 时自动同步 `aria-invalid="true"`
   * @default 'default'
   */
  status?: CheckboxStatus;

  /**
   * 是否禁用（在 `PlCheckboxGroup` 内可从组继承）
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否只读（在 `PlCheckboxGroup` 内可从组继承）；保持焦点与可读性但阻止切换
   * @default false
   */
  readonly?: boolean;

  /**
   * 是否处于加载中状态（在勾选框内展示加载指示器、设置 `aria-busy="true"` 与 `aria-disabled="true"`，保持焦点并阻止切换）
   * @default false
   */
  loading?: boolean;

  /**
   * 标签相对勾选框的摆放位置（在 `PlCheckboxGroup` 内可从组继承）
   * @default 'end'
   */
  labelPlacement?: CheckboxLabelPlacement;

  /**
   * 是否占满父容器宽度（在 `PlCheckboxGroup` 内可从组继承）
   * @default false
   */
  block?: boolean;

  /**
   * 切换前的拦截钩子；返回 `false` 或 rejected Promise 可阻止切换，返回 Promise 时自动进入加载态
   */
  beforeChange?: CheckboxBeforeChange;
}

/** @hidden */
export function defaultCheckboxProps() {
  return {
    modelValue: undefined as CheckboxValue | undefined,
    defaultChecked: false,
    indeterminate: false,
    checkedValue: true as CheckboxValue,
    uncheckedValue: false as CheckboxValue,
    value: undefined as CheckboxValue | undefined,
    variant: undefined as CheckboxVariant | undefined,
    size: undefined as CheckboxSize | undefined,
    status: undefined as CheckboxStatus | undefined,
    disabled: undefined as boolean | undefined,
    readonly: undefined as boolean | undefined,
    loading: false,
    labelPlacement: undefined as CheckboxLabelPlacement | undefined,
    block: undefined as boolean | undefined,
  } satisfies InferVueDefaults<CheckboxProps>;
}

/** 复选框组件的事件 */
export interface CheckboxEmits {
  /** 勾选值变化时触发（用于 `v-model`） */
  (event: 'update:modelValue', value: CheckboxValue): void;

  /** 勾选状态切换完成时触发 */
  (event: 'change', value: CheckboxValue): void;

  /** 获得焦点时触发 */
  (event: 'focus', e: FocusEvent): void;

  /** 失去焦点时触发 */
  (event: 'blur', e: FocusEvent): void;
}

/** 复选框组件的插槽信息 */
export interface CheckboxSlots {
  /** 复选框标签内容 */
  default?(): any;

  /** 复选框辅助说明文案（自动通过 `aria-describedby` 关联） */
  description?(): any;

  /** 复选框前置内容 */
  prefix?(): any;

  /** 复选框后置内容 */
  suffix?(): any;

  /** 自定义勾选/半选图标 */
  icon?(props: { checked: boolean; indeterminate: boolean }): any;

  /** 自定义加载中指示器 */
  loading?(): any;
}

/** 复选框组件对外暴露的方法 */
export interface CheckboxExpose {
  /** 聚焦复选框 */
  focus: () => void;

  /** 使复选框失焦 */
  blur: () => void;

  /** 以编程方式切换勾选状态（受 `disabled` / `readonly` / `loading` / `beforeChange` 约束） */
  toggle: () => void;
}

/** 复选框组组件的属性 */
export interface CheckboxGroupProps {
  /**
   * 组级选中值数组，与子复选框的 `value` 配合实现多选集合双向绑定
   */
  modelValue?: CheckboxValue[];

  /**
   * 非受控模式下的默认选中值数组
   * @default []
   */
  defaultValue?: CheckboxValue[];

  /**
   * 原生表单字段名，向下透传给未单独设置 `name` 的子复选框
   */
  name?: string;

  /**
   * 排列方向
   * @default 'horizontal'
   */
  orientation?: CheckboxGroupOrientation;

  /**
   * 统一设置组内复选框外观变体（子复选框显式设置时以子复选框为准）
   */
  variant?: CheckboxVariant;

  /**
   * 统一设置组内复选框尺寸（子复选框显式设置时以子复选框为准）
   */
  size?: CheckboxSize;

  /**
   * 统一设置组内复选框校验状态（子复选框显式设置时以子复选框为准）
   */
  status?: CheckboxStatus;

  /**
   * 统一禁用组内复选框（子复选框显式设置时以子复选框为准）
   */
  disabled?: boolean;

  /**
   * 统一设置组内复选框为只读（子复选框显式设置时以子复选框为准）
   */
  readonly?: boolean;

  /**
   * 统一设置组内复选框标签位置（子复选框显式设置时以子复选框为准）
   */
  labelPlacement?: CheckboxLabelPlacement;

  /**
   * 是否占满父容器宽度（同时向下传递给组内复选框作为默认 `block` 值）
   * @default false
   */
  block?: boolean;

  /**
   * 可勾选的最少数量限制（达到下限时已勾选子项将被阻止取消）
   */
  min?: number;

  /**
   * 可勾选的最多数量限制（达到上限时未勾选子项将被禁用）
   */
  max?: number;
}

/** @hidden */
export function defaultCheckboxGroupProps() {
  return {
    defaultValue: () => [] as CheckboxValue[],
    name: undefined as string | undefined,
    orientation: 'horizontal' as CheckboxGroupOrientation,
    variant: undefined as CheckboxVariant | undefined,
    size: undefined as CheckboxSize | undefined,
    status: undefined as CheckboxStatus | undefined,
    disabled: undefined as boolean | undefined,
    readonly: undefined as boolean | undefined,
    labelPlacement: undefined as CheckboxLabelPlacement | undefined,
    block: false,
    min: undefined as number | undefined,
    max: undefined as number | undefined,
  } satisfies InferVueDefaults<CheckboxGroupProps>;
}

/** 复选框组组件的事件 */
export interface CheckboxGroupEmits {
  /** 组内选中集合变化时触发（用于 `v-model`） */
  (event: 'update:modelValue', value: CheckboxValue[]): void;

  /** 组内选中集合变化时触发 */
  (event: 'change', value: CheckboxValue[]): void;
}

/** 复选框组组件的插槽信息 */
export interface CheckboxGroupSlots {
  /** 组内的复选框列表 */
  default?(): any;
}
