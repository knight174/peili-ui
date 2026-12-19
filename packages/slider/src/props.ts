/** @module Slider */
import { InferVueDefaults } from '@peili-ui/shared';
import type PlSlider from './slider.vue';

export type SliderVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'destructive'
  | 'info';

export type SliderSize = 'xs' | 'small' | 'default' | 'large';

export type SliderStatus = 'default' | 'error' | 'warning' | 'success';

/** 刻度标记：键为数值，值为展示文案 */
export type SliderMarks = Record<number, string>;

export interface SliderSlotScope {
  /** 当前规范化后的值 */
  value: number;
  /** 相对 min/max 的进度百分比（0–100） */
  percent: number;
  /** 当前语义变体 */
  variant: SliderVariant;
  /** 是否禁用 */
  disabled: boolean;
}

/** 滑块组件的属性 */
export interface SliderProps {
  /**
   * 绑定值，支持 `v-model` 双向绑定（未传入时可作为非受控滑块使用）
   */
  modelValue?: number;

  /**
   * 非受控模式下的初始值；未设置时回落到 `min`
   */
  defaultValue?: number;

  /**
   * 允许的最小值
   * @default 0
   */
  min?: number;

  /**
   * 允许的最大值
   * @default 100
   */
  max?: number;

  /**
   * 每次增减的步长
   * @default 1
   */
  step?: number;

  /**
   * 语义状态变体（由主题语义 token 驱动颜色）
   * @default 'default'
   */
  variant?: SliderVariant;

  /**
   * 尺寸预设（控制轨道高度、滑块直径与命中区域）
   * @default 'default'
   */
  size?: SliderSize;

  /**
   * 校验状态；为 `'error'` 时自动同步 `aria-invalid="true"`
   * @default 'default'
   */
  status?: SliderStatus;

  /**
   * 是否禁用
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否只读（保持焦点与可读性，阻止拖动与键盘改值）
   * @default false
   */
  readonly?: boolean;

  /**
   * 是否处于加载中状态（展示加载指示器、设置 `aria-busy="true"`，并阻止改值）
   * @default false
   */
  loading?: boolean;

  /**
   * 是否竖直方向展示
   * @default false
   */
  vertical?: boolean;

  /**
   * 是否反转轨道方向（水平时最大值在左；竖直时最大值在下）
   * @default false
   */
  reverse?: boolean;

  /**
   * 是否显示当前值文案
   * @default false
   */
  showValue?: boolean;

  /**
   * 自定义值文案格式化函数（返回文案会同步到 `aria-valuetext`）
   */
  format?: (value: number) => string;

  /**
   * 刻度标记（键为数值，值为展示文案）
   */
  marks?: SliderMarks;

  /**
   * 自定义填充色（支持 CSS 颜色值，建议优先使用语义 token / `variant`）
   */
  color?: string;

  /**
   * 自定义轨道底色（支持 CSS 颜色值）
   */
  trackColor?: string;

  /**
   * 竖直模式下轨道长度（单位 `px`）；水平模式忽略
   * @default 200
   */
  height?: number;

  /**
   * 是否占满父容器宽度（竖直模式下占满可用高度）
   * @default true
   */
  block?: boolean;
}

/** @hidden */
export function defaultSliderProps() {
  return {
    modelValue: undefined as number | undefined,
    defaultValue: undefined as number | undefined,
    min: 0,
    max: 100,
    step: 1,
    variant: undefined as SliderVariant | undefined,
    size: undefined as SliderSize | undefined,
    status: undefined as SliderStatus | undefined,
    disabled: undefined as boolean | undefined,
    readonly: undefined as boolean | undefined,
    loading: false,
    vertical: false,
    reverse: false,
    showValue: false,
    height: 200,
    block: true,
  } satisfies InferVueDefaults<SliderProps>;
}

/** 滑块组件的事件 */
export interface SliderEmits {
  /** 绑定值变化时触发（用于 `v-model`） */
  (event: 'update:modelValue', value: number): void;

  /** 拖动或键盘调整过程中触发 */
  (event: 'input', value: number): void;

  /** 值确认变化时触发（松开指针或键盘调整完成） */
  (event: 'change', value: number, oldValue: number): void;

  /** 获得焦点时触发 */
  (event: 'focus', e: FocusEvent): void;

  /** 失去焦点时触发 */
  (event: 'blur', e: FocusEvent): void;
}

/** 滑块组件的插槽信息 */
export interface SliderSlots {
  /** 可见标签内容（自动通过 `aria-labelledby` 关联至原生 range） */
  default?(): any;

  /** 可见标签内容（与默认插槽等价，便于显式命名） */
  label?(): any;

  /** 轨道前置内容 */
  prefix?(): any;

  /** 轨道后置内容 */
  suffix?(): any;

  /** 自定义当前值文案 */
  value?(props: SliderSlotScope): any;

  /** 自定义刻度标记内容 */
  mark?(props: { value: number; label: string; percent: number }): any;

  /** 自定义加载中指示器 */
  loading?(): any;
}

/** 滑块组件对外暴露的方法 */
export interface SliderExpose {
  /** 聚焦滑块 */
  focus: () => void;

  /** 使滑块失焦 */
  blur: () => void;

  /** 根节点 DOM 元素 */
  el: () => HTMLElement | undefined;

  /** 内部原生 `<input type="range">` 元素 */
  inputEl: () => HTMLInputElement | undefined;
}

export type SliderInstance = InstanceType<typeof PlSlider>;
