/** @module Input */
import { InferVueDefaults } from '@peili-ui/shared';
import type PlInput from './input.vue';

export type InputVariant = 'outline' | 'filled' | 'ghost';

export type InputSize = 'xs' | 'small' | 'default' | 'large';

export type InputStatus = 'default' | 'error' | 'warning' | 'success';

export type InputType =
  | 'text'
  | 'password'
  | 'number'
  | 'email'
  | 'tel'
  | 'url'
  | 'search';

export type InputGroupOrientation = 'horizontal' | 'vertical';

/** 输入框组件的属性 */
export interface InputProps {
  /**
   * 输入值，支持 v-model 双向绑定
   * @default ''
   */
  modelValue?: string;

  /**
   * 原生 input 类型
   * @default 'text'
   */
  type?: InputType;

  /**
   * 输入框外观变体（在 PlInputGroup 内时可从组继承）
   * @default 'outline'
   */
  variant?: InputVariant;

  /**
   * 输入框尺寸（在 PlInputGroup 内时可从组继承）
   * @default 'default'
   */
  size?: InputSize;

  /**
   * 校验状态（在 PlInputGroup 内时可从组继承）；为 `'error'` 时自动同步 `aria-invalid="true"`
   * @default 'default'
   */
  status?: InputStatus;

  /**
   * 占位文本
   * @default ''
   */
  placeholder?: string;

  /**
   * 是否禁用（在 PlInputGroup 内时可从组继承）
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否只读（在 PlInputGroup 内时可从组继承）
   * @default false
   */
  readonly?: boolean;

  /**
   * 是否处于加载中状态（展示加载指示器并设置 `aria-busy="true"`，保留键盘焦点并阻止回车提交与清空）
   * @default false
   */
  loading?: boolean;

  /**
   * 是否可清空
   * @default false
   */
  clearable?: boolean;

  /**
   * 清空按钮的无障碍名称（`aria-label`）
   * @default '清空内容'
   */
  clearLabel?: string;

  /**
   * 当 `type="password"` 时是否显示密码可见性切换按钮
   * @default false
   */
  showPassword?: boolean;

  /**
   * 是否展示字数统计（配合 `maxlength` 展示 `当前/上限`）
   * @default false
   */
  showCount?: boolean;

  /**
   * 最大输入长度
   */
  maxlength?: number;

  /**
   * 是否占满父容器宽度
   * @default true
   */
  block?: boolean;
}

/** @hidden */
export function defaultInputProps() {
  return {
    modelValue: '',
    type: 'text' as InputType,
    variant: undefined as InputVariant | undefined,
    size: undefined as InputSize | undefined,
    status: undefined as InputStatus | undefined,
    placeholder: '',
    disabled: undefined as boolean | undefined,
    readonly: undefined as boolean | undefined,
    loading: false,
    clearable: false,
    clearLabel: '清空内容',
    showPassword: false,
    showCount: false,
    block: true,
  } satisfies InferVueDefaults<InputProps>;
}

/** 输入框组件的事件 */
export interface InputEmits {
  /** 输入值变化时触发（用于 v-model） */
  (event: 'update:modelValue', val: string): void;

  /** 输入时触发 */
  (event: 'input', val: string): void;

  /** 值确认变化时触发（失焦或按下回车） */
  (event: 'change', val: string): void;

  /** 获得焦点时触发 */
  (event: 'focus', e: FocusEvent): void;

  /** 失去焦点时触发 */
  (event: 'blur', e: FocusEvent): void;

  /** 点击清空按钮时触发 */
  (event: 'clear'): void;

  /** 按下回车键时触发（自动规避输入法组合态误触发，禁用或加载中不触发） */
  (event: 'enter', e: KeyboardEvent): void;
}

/** 输入框组件的插槽信息 */
export interface InputSlots {
  /** 前置内容 */
  prefix?(): any;

  /** 后置内容 */
  suffix?(): any;

  /** 自定义加载中指示器 */
  loading?(): any;
}

/** 输入框组件对外暴露的方法 */
export interface InputExpose {
  /** 聚焦输入框 */
  focus: () => void;

  /** 失焦输入框 */
  blur: () => void;

  /** 全选输入框内文本 */
  select: () => void;

  /** 清空输入框 */
  clear: () => void;
}

/** 输入框组组件的属性 */
export interface InputGroupProps {
  /**
   * 排列方向
   * @default 'horizontal'
   */
  orientation?: InputGroupOrientation;

  /**
   * 统一设置组内输入框外观变体（子输入框显式设置时以子输入框为准）
   */
  variant?: InputVariant;

  /**
   * 统一设置组内输入框尺寸（子输入框显式设置时以子输入框为准）
   */
  size?: InputSize;

  /**
   * 统一设置组内输入框校验状态（子输入框显式设置时以子输入框为准）
   */
  status?: InputStatus;

  /**
   * 统一禁用组内输入框（子输入框显式设置时以子输入框为准）
   */
  disabled?: boolean;

  /**
   * 统一设置组内输入框为只读（子输入框显式设置时以子输入框为准）
   */
  readonly?: boolean;

  /**
   * 是否占满父容器宽度
   * @default false
   */
  block?: boolean;
}

/** @hidden */
export function defaultInputGroupProps() {
  return {
    orientation: 'horizontal' as InputGroupOrientation,
    disabled: undefined as boolean | undefined,
    readonly: undefined as boolean | undefined,
    block: false,
  } satisfies InferVueDefaults<InputGroupProps>;
}

/** 输入框组组件的插槽信息 */
export interface InputGroupSlots {
  /** 组内的输入框、附加标签或按钮列表 */
  default?(): any;
}

/** 输入框附加标签（PlInputAddon）的插槽信息 */
export interface InputAddonSlots {
  /** 附加标签内容 */
  default?(): any;
}

export type InputInstance = InstanceType<typeof PlInput>;
