import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 分页器默认 token；复用的按钮、选择器与输入框通过尺寸同步对齐 */
export const paginationVars = {
  'pagination-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'pagination-muted-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'pagination-active-color': cssVarToRgba<ThemeCssVarsConfig>('primary-foreground'),
  'pagination-active-bg-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'pagination-active-border-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'pagination-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'pagination-focus-ring-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'pagination-gap': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'pagination-pager-gap': getCssVar<ThemeCssVarsConfig>('spacing-xxs'),
  'pagination-item-min-width': getCssVar<ThemeCssVarsConfig>('spacing-xxl'),
  'pagination-font-size': getCssVar('font-size-sm'),
  /** 跳页输入框宽度：用 em 跟随字号，避免各尺寸写死 px 挤爆文案 */
  'pagination-jumper-width': '4.5em',
  /** 每页条数选择器最小宽度：随文案增长，不设死固定 px */
  'pagination-sizes-min-width': '7.5em',
};

export type PaginationCssVarsConfig = Partial<typeof paginationVars>;
