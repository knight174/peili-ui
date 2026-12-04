/** @module Button */
import { InferVueDefaults } from '@peili-ui/shared';

export type ButtonVariant =
  | 'default'
  | 'secondary'
  | 'destructive'
  | 'outline'
  | 'ghost'
  | 'link';

export type ButtonSize = 'xs' | 'small' | 'default' | 'large';

export type ButtonType = 'button' | 'submit' | 'reset';

/** 按钮组件的属性 */
export interface ButtonProps {
  /**
   * 按钮外观变体
   * @default 'default'
   */
  variant?: ButtonVariant;

  /**
   * 按钮尺寸
   * @default 'default'
   */
  size?: ButtonSize;

  /**
   * 原生 button 的 type 属性
   * @default 'button'
   */
  type?: ButtonType;

  /**
   * 按钮是否不可用
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否处于加载中状态
   * @default false
   */
  loading?: boolean;

  /**
   * 是否为块级按钮（宽度占满父容器）
   * @default false
   */
  block?: boolean;

  /**
   * 是否为仅图标的正方形按钮
   * @default false
   */
  icon?: boolean;
}

/** @hidden */
export function defaultButtonProps() {
  return {
    variant: 'default' as ButtonVariant,
    size: 'default' as ButtonSize,
    type: 'button' as ButtonType,
    disabled: false,
    loading: false,
    block: false,
    icon: false,
  } satisfies Required<InferVueDefaults<ButtonProps>>;
}

/** 按钮组件的事件 */
export interface ButtonEmits {
  /** 点击按钮时触发（禁用或加载中不会触发） */
  (event: 'click', e: MouseEvent): void;
}

/** 按钮组件的插槽信息 */
export interface ButtonSlots {
  /** 按钮内容 */
  default?(): any;

  /** 前置内容（加载中时会被加载指示器替换） */
  prefix?(): any;

  /** 后置内容 */
  suffix?(): any;

  /** 自定义加载中指示器 */
  loading?(): any;
}

/** 按钮组件对外暴露的方法 */
export interface ButtonExpose {
  /** 聚焦按钮 */
  focus: () => void;

  /** 使按钮失焦 */
  blur: () => void;
}
