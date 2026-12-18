/** @module Form */
import type { Ref } from 'vue';
import type {
  FormControlSize,
  FormControlStatus,
  FormFieldValidateState,
  InferVueDefaults,
} from '@peili-ui/shared';
import type PlForm from './form.vue';
import type PlFormItem from './form-item.vue';

export type FormLayout = 'vertical' | 'horizontal' | 'inline';

export type FormSize = FormControlSize;

export type FormLabelAlign = 'left' | 'right';

export type FormValidateTrigger = 'blur' | 'change' | 'submit';

export type FormValidateState = FormFieldValidateState;

export type FormValidateStatus = FormControlStatus;

export type FormRequiredMark = boolean | 'optional';

export type FormPropPath = string | Array<string | number>;

export type FormRuleType =
  | 'string'
  | 'number'
  | 'boolean'
  | 'array'
  | 'email'
  | 'url';

/** 单条表单校验规则 */
export interface FormRule {
  /** 是否必填 */
  required?: boolean;

  /** 校验失败时的提示文案 */
  message?: string;

  /** 校验触发时机（不传时继承表单或表单项的 `validateTrigger`） */
  trigger?: FormValidateTrigger | FormValidateTrigger[];

  /** 内置数据类型或格式校验 */
  type?: FormRuleType;

  /** 最小值（数字）/ 最小长度（字符串或数组） */
  min?: number;

  /** 最大值（数字）/ 最大长度（字符串或数组） */
  max?: number;

  /** 固定长度（字符串或数组） */
  len?: number;

  /** 正则表达式校验 */
  pattern?: RegExp;

  /** 配合 `required` 使用；为 `true` 时纯空白字符串视为未填写 */
  whitespace?: boolean;

  /** 警告级别规则：不通过时展示 warning 状态，但不会阻塞表单提交校验 */
  warningOnly?: boolean;

  /**
   * 自定义同步或异步校验器。
   * - 返回 `true` / `undefined` / `void` 表示校验通过；
   * - 返回非空字符串、`Error` 或 rejected Promise 表示失败，并以其文案作为提示；
   * - 返回 `false` 表示失败，使用当前规则的 `message`。
   */
  validator?: (
    rule: FormRule,
    value: unknown,
    model: Record<string, any>,
  ) => boolean | string | Error | void | Promise<boolean | string | Error | void>;
}

/** 表单级校验规则映射，键为字段路径（如 `'username'` 或 `'profile.email'`） */
export type FormRules = Record<string, FormRule | FormRule[]>;

/** 单条校验失败条目 */
export interface FormValidateErrorItem {
  /** 字段路径 */
  prop: string;

  /** 校验失败提示文案 */
  message: string;

  /** 触发失败的规则对象 */
  rule: FormRule;
}

/** 按字段路径分组的校验失败映射 */
export type FormValidateErrors = Record<string, FormValidateErrorItem[]>;

/** 表单或字段校验的返回结果 */
export interface FormValidateResult {
  /** 是否通过全部非警告级校验 */
  valid: boolean;

  /** 失败字段的错误详情映射 */
  errors: FormValidateErrors;

  /** 触发警告级规则（`warningOnly: true`）的字段映射 */
  warnings: FormValidateErrors;
}

/** 表单容器组件（PlForm）的属性 */
export interface FormProps {
  /** 表单数据对象，用于校验取值与 `resetFields` 还原初始值 */
  model?: Record<string, any>;

  /** 表单级校验规则映射，可与 `PlFormItem` 的 `rules` 叠加 */
  rules?: FormRules;

  /**
   * 表单整体布局方式
   * @default 'vertical'
   */
  layout?: FormLayout;

  /**
   * 表单控件统一尺寸，会向下透传给全部表单原子（子控件显式设置时以子控件为准）
   * @default 'default'
   */
  size?: FormSize;

  /** 标签固定宽度（主要在 `horizontal` 布局下生效，如 `'100px'` 或 `100`） */
  labelWidth?: string | number;

  /** 标签对齐方式（未指定时：`horizontal` 默认 `'right'`，其余布局默认 `'left'`） */
  labelAlign?: FormLabelAlign;

  /**
   * 标签末尾是否显示冒号
   * @default false
   */
  colon?: boolean;

  /**
   * 必填 / 选填标识模式：`true` 展示必填星号，`false` 隐藏，`'optional'` 为非必填项展示选填标签
   * @default true
   */
  requiredMark?: FormRequiredMark;

  /**
   * 当 `requiredMark="optional"` 时展示的选填文案
   * @default '选填'
   */
  optionalText?: string;

  /**
   * 是否禁用表单内全部表单控件（子项或子控件可单独覆盖）
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否将表单内支持只读的控件设为只读（子项或子控件可单独覆盖）
   * @default false
   */
  readonly?: boolean;

  /**
   * 默认校验触发时机
   * @default ['change', 'blur']
   */
  validateTrigger?: FormValidateTrigger | FormValidateTrigger[];

  /**
   * 是否展示校验提示文案
   * @default true
   */
  showMessage?: boolean;

  /**
   * 是否在校验提示旁展示状态图标
   * @default false
   */
  statusIcon?: boolean;

  /**
   * 提交或全量校验失败时是否自动滚动并聚焦首个出错字段
   * @default true
   */
  scrollToError?: boolean;

  /**
   * `rules` 变化时是否重新校验已进入过校验状态的字段
   * @default false
   */
  validateOnRuleChange?: boolean;

  /**
   * 是否设置原生 `<form novalidate>`，由 `PlForm` 接管统一校验与无障碍提示
   * @default true
   */
  novalidate?: boolean;
}

/** @hidden */
export function defaultFormProps() {
  return {
    layout: 'vertical' as FormLayout,
    size: 'default' as FormSize,
    labelWidth: undefined as string | number | undefined,
    labelAlign: undefined as FormLabelAlign | undefined,
    colon: false,
    requiredMark: true as FormRequiredMark,
    optionalText: '选填',
    disabled: false,
    readonly: false,
    validateTrigger: () => ['change', 'blur'] as FormValidateTrigger[],
    showMessage: true,
    statusIcon: false,
    scrollToError: true,
    validateOnRuleChange: false,
    novalidate: true,
  } satisfies InferVueDefaults<FormProps>;
}

/** 表单容器组件的事件 */
export interface FormEmits {
  /** 表单提交且全部校验通过时触发（已自动阻止页面默认刷新） */
  (event: 'submit', model: Record<string, any> | undefined, nativeEvent: Event): void;

  /** 表单提交但校验未通过时触发 */
  (event: 'submit-error', errors: FormValidateErrors, nativeEvent: Event): void;

  /** 任一表单项完成校验时触发 */
  (event: 'validate', prop: string, isValid: boolean, message: string): void;

  /** 表单执行重置后触发 */
  (event: 'reset', nativeEvent?: Event): void;
}

/** 表单容器组件的插槽 */
export interface FormSlots {
  /** 表单项及操作按钮区域 */
  default?(): any;
}

/** 表单容器组件对外暴露的方法 */
export interface FormExpose {
  /** 校验全部或指定路径的表单项 */
  validate: (props?: FormPropPath | FormPropPath[]) => Promise<FormValidateResult>;

  /** 校验指定单个或多个路径的表单项 */
  validateField: (props: FormPropPath | FormPropPath[]) => Promise<FormValidateResult>;

  /** 将全部或指定字段恢复为初始快照值，并清除校验状态 */
  resetFields: (props?: FormPropPath | FormPropPath[]) => void;

  /** 清除全部或指定字段的校验状态与提示文案 */
  clearValidate: (props?: FormPropPath | FormPropPath[]) => void;

  /** 滚动到指定字段并聚焦其内部控件 */
  scrollToField: (prop: FormPropPath) => void;
}

/** 表单项组件（PlFormItem）的属性 */
export interface FormItemProps {
  /** 对应 `model` 的字段路径，支持点路径（`'profile.email'`）或路径数组（`['profile', 'email']`） */
  prop?: FormPropPath;

  /** 字段标签文本 */
  label?: string;

  /** 显式指定 `<label for>` 绑定的控件 ID；不传时自动与内部首个表单控件关联 */
  for?: string;

  /** 单项覆盖标签宽度 */
  labelWidth?: string | number;

  /** 单项覆盖标签对齐方式 */
  labelAlign?: FormLabelAlign;

  /** 单项覆盖标签末尾冒号 */
  colon?: boolean;

  /** 是否必填（自动附加必填规则并展示必填标识） */
  required?: boolean;

  /** 单项覆盖必填 / 选填标识模式 */
  requiredMark?: FormRequiredMark;

  /** 单项校验规则（与 `PlForm` 上对应 `prop` 的规则合并执行） */
  rules?: FormRule | FormRule[];

  /** 外部受控错误文案（如服务端返回错误）；传入非空字符串时优先展示为 error 态 */
  error?: string;

  /** 外部受控校验状态 */
  validateStatus?: FormValidateState;

  /** 辅助说明文案（与控件通过 `aria-describedby` 自动关联） */
  help?: string;

  /** 底部额外补充说明 */
  extra?: string;

  /** 单项覆盖内部表单控件尺寸 */
  size?: FormSize;

  /** 单项覆盖内部表单控件禁用状态 */
  disabled?: boolean;

  /** 单项覆盖内部表单控件只读状态 */
  readonly?: boolean;

  /** 单项覆盖是否展示校验提示文案 */
  showMessage?: boolean;

  /** 单项覆盖是否展示状态图标 */
  statusIcon?: boolean;

  /** 单项覆盖默认触发时机 */
  validateTrigger?: FormValidateTrigger | FormValidateTrigger[];
}

/** @hidden */
export function defaultFormItemProps() {
  return {
    label: '',
    for: undefined as string | undefined,
    labelWidth: undefined as string | number | undefined,
    labelAlign: undefined as FormLabelAlign | undefined,
    colon: undefined as boolean | undefined,
    required: undefined as boolean | undefined,
    requiredMark: undefined as FormRequiredMark | undefined,
    error: undefined as string | undefined,
    validateStatus: undefined as FormValidateState | undefined,
    help: '',
    extra: '',
    size: undefined as FormSize | undefined,
    disabled: undefined as boolean | undefined,
    readonly: undefined as boolean | undefined,
    showMessage: undefined as boolean | undefined,
    statusIcon: undefined as boolean | undefined,
  } satisfies InferVueDefaults<FormItemProps>;
}

/** 表单项组件的默认插槽作用域参数 */
export interface FormItemDefaultSlotScope {
  /** 当前校验状态 */
  validateState: FormValidateState;

  /** 当前校验提示文案 */
  validateMessage: string;

  /** 下发给控件的语义状态 */
  status: FormValidateStatus;

  /** 当前生效的禁用状态 */
  disabled: boolean;

  /** 当前生效的只读状态 */
  readonly: boolean;

  /** 当前生效的尺寸 */
  size: FormSize;
}

/** 表单项组件的插槽 */
export interface FormItemSlots {
  /** 表单控件内容 */
  default?(scope: FormItemDefaultSlotScope): any;

  /** 自定义标签内容 */
  label?(scope: { label: string; required: boolean }): any;

  /** 自定义校验提示区域 */
  error?(scope: { error: string; validateState: FormValidateState }): any;

  /** 自定义辅助说明文案 */
  help?(): any;

  /** 自定义底部额外补充说明 */
  extra?(): any;
}

/** 表单项组件对外暴露的方法与只读状态 */
export interface FormItemExpose {
  /** 校验当前表单项 */
  validate: (trigger?: FormValidateTrigger) => Promise<FormValidateResult>;

  /** 将当前字段恢复为初始快照值并清除校验状态 */
  resetField: () => void;

  /** 清除当前表单项的校验状态与提示文案 */
  clearValidate: () => void;

  /** 聚焦当前表单项内的首个控件 */
  focus: () => void;

  /** 将当前表单项滚动至可视区 */
  scrollIntoView: () => void;

  /** 当前校验状态（只读响应式引用） */
  validateState: Readonly<Ref<FormValidateState>>;

  /** 当前校验提示文案（只读响应式引用） */
  validateMessage: Readonly<Ref<string>>;
}

export type FormInstance = InstanceType<typeof PlForm>;
export type FormItemInstance = InstanceType<typeof PlFormItem>;
