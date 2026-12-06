/**
 * 默认尺寸下的菜单项行高（px）。
 * 与 CSS `--pl-dropdown-item-height`（min-block-size）一致。
 */
export const DROPDOWN_ITEM_HEIGHT = 32;

/**
 * 各尺寸对应的菜单项最小高度（px），与 `dropdown.scss` 中的尺寸修饰符保持一致。
 */
export const DROPDOWN_SIZE_ITEM_HEIGHT = {
  xs: 24,
  small: 28,
  default: 32,
  large: 38,
} as const;
