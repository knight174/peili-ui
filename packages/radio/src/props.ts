/** @module Radio */
import { InferVueDefaults } from '@peili-ui/shared';

export type RadioValue = string | number | boolean;

export type RadioVariant = 'default' | 'success' | 'warning' | 'destructive' | 'outline';

export type RadioSize = 'xs' | 'small' | 'default' | 'large';

export type RadioStatus = 'default' | 'error' | 'warning' | 'success';

export type RadioLabelPlacement = 'end' | 'start';

export type RadioGroupOrientation = 'horizontal' | 'vertical';

export type RadioBeforeChange = (nextValue: RadioValue) => boolean | Promise<boolean>;

/** 单选框组件的属性 */
export interface RadioProps {
  /**
   * 绑定值，独立使用时支持 `v-model` 双向绑定（在 `PlRadioGroup` 内由组统一管理）
   */
  modelValue?: RadioValue;

  /**
   * 非受控独立模式下的默认选中状态
   * @default false
   */
  defaultChecked?: boolean;

  /**
   * 当前单选框对应的选项值（独立使用且未传入时默认为 `true`）
   */
  value?: RadioValue;

  /**
   * 原生表单字段名（在 `PlRadioGroup` 内未显式设置时自动继承组级 `name`）
   */
  name?: string;

  /**
   * 单选框外观变体（在 `PlRadioGroup` 内可从组继承）
   * @default 'default'
   */
  variant?: RadioVariant;

  /**
   * 单选框尺寸（在 `PlRadioGroup` 内可从组继承）
   * @default 'default'
   */
  size?: RadioSize;

  /**
   * 校验状态（在 `PlRadioGroup` 内可从组继承）；为 `'error'` 时自动同步 `aria-invalid="true"`
   * @default 'default'
   */
  status?: RadioStatus;

  /**
   * 是否禁用（在 `PlRadioGroup` 内可从组继承）
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否只读（在 `PlRadioGroup` 内可从组继承）；保持焦点与可读性但阻止切换
   * @default false
   */
  readonly?: boolean;

  /**
   * 是否处于加载中状态（在圆圈内展示加载指示器、设置 `aria-busy="true"` 与 `aria-disabled="true"`，保持焦点并阻止切换）
   * @default false
   */
  loading?: boolean;

  /**
   * 标签相对圆圈的摆放位置（在 `PlRadioGroup` 内可从组继承）
   * @default 'end'
   */
  labelPlacement?: RadioLabelPlacement;

  /**
   * 是否占满父容器宽度（在 `PlRadioGroup` 内可从组继承）
   * @default false
   */
  block?: boolean;

  /**
   * 选中前的拦截钩子；返回 `false` 或 rejected Promise 可阻止切换，返回 Promise 时自动进入加载态
   */
  beforeChange?: RadioBeforeChange;
}

/** @hidden */
export function defaultRadioProps() {
  return {
    modelValue: undefined as RadioValue | undefined,
    defaultChecked: false,
    value: undefined as RadioValue | undefined,
    name: undefined as string | undefined,
    variant: undefined as RadioVariant | undefined,
    size: undefined as RadioSize | undefined,
    status: undefined as RadioStatus | undefined,
    disabled: undefined as boolean | undefined,
    readonly: undefined as boolean | undefined,
    loading: false,
    labelPlacement: undefined as RadioLabelPlacement | undefined,
    block: undefined as boolean | undefined,
  } satisfies InferVueDefaults<RadioProps>;
}

/** 单选框组件的事件 */
export interface RadioEmits {
  /** 选中值变化时触发（用于独立 `v-model`） */
  (event: 'update:modelValue', value: RadioValue): void;

  /** 选中状态确认后触发 */
  (event: 'change', value: RadioValue): void;

  /** 获得焦点时触发 */
  (event: 'focus', e: FocusEvent): void;

  /** 失去焦点时触发 */
  (event: 'blur', e: FocusEvent): void;
}

/** 单选框组件的插槽信息 */
export interface RadioSlots {
  /** 单选框标签内容 */
  default?(): any;

  /** 单选框辅助说明文案（自动通过 `aria-describedby` 关联） */
  description?(): any;

  /** 单选框前置内容 */
  prefix?(): any;

  /** 单选框后置内容 */
  suffix?(): any;

  /** 自定义选中圆点指示器 */
  dot?(props: { checked: boolean }): any;

  /** 自定义加载中指示器 */
  loading?(): any;
}

/** 单选框组件对外暴露的方法 */
export interface RadioExpose {
  /** 聚焦单选框 */
  focus: () => void;

  /** 使单选框失焦 */
  blur: () => void;

  /** 以编程方式选中当前单选框（受 `disabled` / `readonly` / `loading` / `beforeChange` 约束） */
  select: () => void;
}

/** 单选框组组件的属性 */
export interface RadioGroupProps {
  /**
   * 组级当前选中值，与子单选框的 `value` 配合实现互斥单选双向绑定
   */
  modelValue?: RadioValue;

  /**
   * 非受控模式下的默认选中值
   */
  defaultValue?: RadioValue;

  /**
   * 原生表单字段名（未传入时自动生成组内唯一名称，保证方向键导航与原生互斥生效）
   */
  name?: string;

  /**
   * 排列方向
   * @default 'horizontal'
   */
  orientation?: RadioGroupOrientation;

  /**
   * 统一设置组内单选框外观变体（子单选框显式设置时以子单选框为准）
   */
  variant?: RadioVariant;

  /**
   * 统一设置组内单选框尺寸（子单选框显式设置时以子单选框为准）
   */
  size?: RadioSize;

  /**
   * 统一设置组内单选框校验状态（子单选框显式设置时以子单选框为准）
   */
  status?: RadioStatus;

  /**
   * 统一禁用组内单选框（子单选框显式设置时以子单选框为准）
   */
  disabled?: boolean;

  /**
   * 统一设置组内单选框为只读（子单选框显式设置时以子单选框为准）
   */
  readonly?: boolean;

  /**
   * 统一设置组内单选框标签位置（子单选框显式设置时以子单选框为准）
   */
  labelPlacement?: RadioLabelPlacement;

  /**
   * 是否占满父容器宽度（同时向下传递给组内单选框作为默认 `block` 值）
   * @default false
   */
  block?: boolean;

  /**
   * 组级切换前的拦截钩子（子单选框未显式传入 `beforeChange` 时生效）
   */
  beforeChange?: RadioBeforeChange;
}

/** @hidden */
export function defaultRadioGroupProps() {
  return {
    modelValue: undefined as RadioValue | undefined,
    defaultValue: undefined as RadioValue | undefined,
    name: undefined as string | undefined,
    orientation: 'horizontal' as RadioGroupOrientation,
    variant: undefined as RadioVariant | undefined,
    size: undefined as RadioSize | undefined,
    status: undefined as RadioStatus | undefined,
    disabled: undefined as boolean | undefined,
    readonly: undefined as boolean | undefined,
    labelPlacement: undefined as RadioLabelPlacement | undefined,
    block: false,
  } satisfies InferVueDefaults<RadioGroupProps>;
}

/** 单选框组组件的事件 */
export interface RadioGroupEmits {
  /** 组内选中值变化时触发（用于 `v-model`） */
  (event: 'update:modelValue', value: RadioValue): void;

  /** 组内选中值变化时触发 */
  (event: 'change', value: RadioValue): void;
}

/** 单选框组组件的插槽信息 */
export interface RadioGroupSlots {
  /** 组内的单选框列表 */
  default?(): any;
}
