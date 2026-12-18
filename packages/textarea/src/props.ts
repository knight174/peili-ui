/** @module Textarea */
import { InferVueDefaults } from '@peili-ui/shared';

export type TextareaVariant = 'outline' | 'filled' | 'ghost';

export type TextareaSize = 'xs' | 'small' | 'default' | 'large';

export type TextareaStatus = 'default' | 'error' | 'warning' | 'success';

export type TextareaResize = 'vertical' | 'none' | 'both' | 'horizontal';

/** 自适应高度配置 */
export interface TextareaAutosizeConfig {
  /** 最小行数 */
  minRows?: number;

  /** 最大行数（超出后显示纵向滚动条） */
  maxRows?: number;
}

/** 文本域组件的属性 */
export interface TextareaProps {
  /**
   * 输入值，支持 `v-model` 双向绑定
   * @default ''
   */
  modelValue?: string;

  /**
   * 文本域外观变体
   * @default 'outline'
   */
  variant?: TextareaVariant;

  /**
   * 文本域尺寸
   * @default 'default'
   */
  size?: TextareaSize;

  /**
   * 校验状态；为 `'error'` 时自动同步 `aria-invalid="true"`
   * @default 'default'
   */
  status?: TextareaStatus;

  /**
   * 占位文本
   * @default ''
   */
  placeholder?: string;

  /**
   * 原生可见文本行数（未开启 `autosize` 时生效，开启 `autosize` 且未指定 `minRows` 时作为默认最小行数）
   * @default 3
   */
  rows?: number;

  /**
   * 是否根据内容自动调整高度；支持传入 `{ minRows, maxRows }` 约束最小/最大行数
   * @default false
   */
  autosize?: boolean | TextareaAutosizeConfig;

  /**
   * 手动拖拽缩放方式（未开启 `autosize` 时默认为 `'vertical'`，开启 `autosize` 时默认为 `'none'`）
   */
  resize?: TextareaResize;

  /**
   * 是否禁用
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否只读（保持焦点与文本可选中复制）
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
   * 是否展示字数统计（配合 `maxlength` 展示 `当前 / 上限`）
   * @default false
   */
  showCount?: boolean;

  /**
   * 最大输入长度
   */
  maxlength?: number;

  /**
   * 是否启用回车提交（按 `Enter` 阻止换行并触发 `submit` 事件，`Shift+Enter` 插入换行，自动规避输入法组合态误触发）
   * @default false
   */
  submitOnEnter?: boolean;

  /**
   * 是否占满父容器宽度
   * @default true
   */
  block?: boolean;
}

/** @hidden */
export function defaultTextareaProps() {
  return {
    modelValue: '',
    variant: 'outline' as TextareaVariant,
    size: undefined as TextareaSize | undefined,
    status: undefined as TextareaStatus | undefined,
    placeholder: '',
    rows: 3,
    autosize: false,
    resize: undefined as TextareaResize | undefined,
    disabled: undefined as boolean | undefined,
    readonly: undefined as boolean | undefined,
    loading: false,
    clearable: false,
    clearLabel: '清空内容',
    showCount: false,
    maxlength: undefined as number | undefined,
    submitOnEnter: false,
    block: true,
  } satisfies InferVueDefaults<TextareaProps>;
}

/** 文本域组件的事件 */
export interface TextareaEmits {
  /** 输入值变化时触发（用于 `v-model`） */
  (event: 'update:modelValue', val: string): void;

  /** 输入时实时触发（IME 组词结束后同步） */
  (event: 'input', val: string): void;

  /** 失焦确认变化时触发 */
  (event: 'change', val: string): void;

  /** 获得焦点时触发 */
  (event: 'focus', e: FocusEvent): void;

  /** 失去焦点时触发 */
  (event: 'blur', e: FocusEvent): void;

  /** 点击清空按钮时触发 */
  (event: 'clear'): void;

  /** 按下回车键时触发（自动规避输入法组合态误触发，禁用或加载中不触发） */
  (event: 'enter', e: KeyboardEvent): void;

  /** 开启 `submitOnEnter` 时按下 `Enter`（不含 `Shift`）触发 */
  (event: 'submit', val: string, e: KeyboardEvent): void;
}

/** 文本域组件的插槽信息 */
export interface TextareaSlots {
  /** 顶部前置区域内容 */
  prefix?(): any;

  /** 底部操作区内容（与字数统计、加载指示器并排展示） */
  suffix?(): any;

  /** 自定义加载中指示器 */
  loading?(): any;
}

/** 文本域组件对外暴露的方法 */
export interface TextareaExpose {
  /** 聚焦文本域 */
  focus: () => void;

  /** 使文本域失焦 */
  blur: () => void;

  /** 全选文本域内文本 */
  select: () => void;

  /** 清空文本域内容并重新聚焦 */
  clear: () => void;
}
