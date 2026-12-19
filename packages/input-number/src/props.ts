/** @module InputNumber */
import { InferVueDefaults } from '@peili-ui/shared';
import type PlInputNumber from './input-number.vue';

export type InputNumberVariant = 'outline' | 'filled' | 'ghost';

export type InputNumberSize = 'xs' | 'small' | 'default' | 'large';

export type InputNumberStatus = 'default' | 'error' | 'warning' | 'success';

export type InputNumberControlsPosition = 'right' | 'both';

export type InputNumberAlign = 'left' | 'center' | 'right';

export type InputNumberValue = number | null;

/** 数字输入框组件的属性 */
export interface InputNumberProps {
  /**
   * 绑定值，支持 `v-model` 双向绑定；空内容时为 `null`
   * @default null
   */
  modelValue?: InputNumberValue;

  /**
   * 非受控模式下的初始值
   * @default null
   */
  defaultValue?: InputNumberValue;

  /**
   * 允许的最小值
   */
  min?: number;

  /**
   * 允许的最大值
   */
  max?: number;

  /**
   * 每次增减的步长
   * @default 1
   */
  step?: number;

  /**
   * 是否只能输入 `step` 的倍数（相对 `min`，未设置 `min` 时相对 `0`）
   * @default false
   */
  stepStrictly?: boolean;

  /**
   * 数值精度（小数位数）；未设置时按输入与步长自动推断
   */
  precision?: number;

  /**
   * 是否展示增减按钮
   * @default true
   */
  controls?: boolean;

  /**
   * 增减按钮位置：`right` 为右侧纵向叠放，`both` 为左右分置
   * @default 'right'
   */
  controlsPosition?: InputNumberControlsPosition;

  /**
   * 输入文本对齐；未设置时：`controls-both` 默认居中，其余左对齐
   */
  align?: InputNumberAlign;

  /**
   * 外观变体
   * @default 'outline'
   */
  variant?: InputNumberVariant;

  /**
   * 尺寸
   * @default 'default'
   */
  size?: InputNumberSize;

  /**
   * 校验状态；为 `'error'` 时自动同步 `aria-invalid="true"`
   * @default 'default'
   */
  status?: InputNumberStatus;

  /**
   * 占位文本
   * @default ''
   */
  placeholder?: string;

  /**
   * 是否禁用
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否只读（保持焦点与文本可选中复制，阻止编辑与增减）
   * @default false
   */
  readonly?: boolean;

  /**
   * 是否处于加载中状态（展示加载指示器并设置 `aria-busy="true"`，输入只读，阻止增减、清空与确认提交）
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
   * 是否响应键盘操作：`ArrowUp`/`ArrowDown` 步进，`Home`/`End` 跳到 `min`/`max`
   * @default true
   */
  keyboard?: boolean;

  /**
   * 增加按钮的无障碍名称（`aria-label`）
   * @default '增加'
   */
  increaseLabel?: string;

  /**
   * 减少按钮的无障碍名称（`aria-label`）
   * @default '减少'
   */
  decreaseLabel?: string;

  /**
   * 是否占满父容器宽度
   * @default true
   */
  block?: boolean;
}

/** @hidden */
export function defaultInputNumberProps() {
  return {
    modelValue: undefined as InputNumberValue | undefined,
    defaultValue: null as InputNumberValue,
    step: 1,
    stepStrictly: false,
    controls: true,
    controlsPosition: 'right' as InputNumberControlsPosition,
    align: undefined as InputNumberAlign | undefined,
    variant: undefined as InputNumberVariant | undefined,
    size: undefined as InputNumberSize | undefined,
    status: undefined as InputNumberStatus | undefined,
    placeholder: '',
    disabled: undefined as boolean | undefined,
    readonly: undefined as boolean | undefined,
    loading: false,
    clearable: false,
    clearLabel: '清空内容',
    keyboard: true,
    increaseLabel: '增加',
    decreaseLabel: '减少',
    block: true,
  } satisfies InferVueDefaults<InputNumberProps>;
}

/** 数字输入框组件的事件 */
export interface InputNumberEmits {
  /** 绑定值变化时触发（用于 v-model） */
  (event: 'update:modelValue', val: InputNumberValue): void;

  /** 输入过程中触发（解析成功后同步；无法解析的中间态不触发） */
  (event: 'input', val: InputNumberValue): void;

  /** 值确认变化时触发（失焦、回车或点击增减按钮） */
  (event: 'change', val: InputNumberValue, oldVal: InputNumberValue): void;

  /** 获得焦点时触发 */
  (event: 'focus', e: FocusEvent): void;

  /** 失去焦点时触发 */
  (event: 'blur', e: FocusEvent): void;

  /** 点击清空按钮时触发 */
  (event: 'clear'): void;

  /** 按下回车键时触发（自动规避输入法组合态误触发，禁用或加载中不触发） */
  (event: 'enter', e: KeyboardEvent): void;
}

/** 数字输入框组件的插槽信息 */
export interface InputNumberSlots {
  /** 前置内容（如货币符号） */
  prefix?(): any;

  /** 后置内容（如单位） */
  suffix?(): any;

  /** 自定义加载中指示器 */
  loading?(): any;

  /** 自定义增加按钮内容 */
  'increase-icon'?(): any;

  /** 自定义减少按钮内容 */
  'decrease-icon'?(): any;
}

/** 数字输入框组件对外暴露的方法 */
export interface InputNumberExpose {
  /** 聚焦输入框 */
  focus: () => void;

  /** 失焦输入框 */
  blur: () => void;

  /** 全选输入框内文本 */
  select: () => void;

  /** 清空输入框 */
  clear: () => void;

  /** 按当前步长增加 */
  increase: () => void;

  /** 按当前步长减少 */
  decrease: () => void;
}

export type InputNumberInstance = InstanceType<typeof PlInputNumber>;
