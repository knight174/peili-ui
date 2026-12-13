import type { SelectSize } from './props';

let selectUidCounter = 0;

/** Module-level id generator so multiple Select instances never collide on listbox ids. */
export function nextSelectUid(): number {
  selectUidCounter += 1;
  return selectUidCounter;
}

/**
 * 各尺寸下拉选项行高（px）。
 * 与 CSS `--pl-select-option-height`（min-block-size）一致；
 * 选项仅水平 padding，默认根字号下实际高度等于本常量，可直接作虚拟列表 itemHeight。
 */
export const SELECT_OPTION_HEIGHT = {
  xs: 24,
  small: 28,
  default: 32,
  large: 40,
} as const satisfies Record<SelectSize, number>;

/**
 * 各尺寸触发器基准高度（px）。
 * 与 CSS `--pl-select-height`（min-block-size）及 PlButton / PlInput 高度对齐；触发器可随内容放大增高。
 */
export const SELECT_HEIGHT = {
  xs: 24,
  small: 28,
  default: 32,
  large: 40,
} as const satisfies Record<SelectSize, number>;
