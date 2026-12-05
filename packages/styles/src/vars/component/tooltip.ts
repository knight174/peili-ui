import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 文字提示基座 = default 高对比反色外观；各 variant 用 modifier 覆盖 */
export const tooltipVars = {
  'tooltip-color': cssVarToRgba<ThemeCssVarsConfig>('background'),
  'tooltip-bg-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'tooltip-border-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'tooltip-shadow': getCssVar('shadow-md'),
  'tooltip-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'tooltip-padding-y': getCssVar<ThemeCssVarsConfig>('spacing-xxs'),
  'tooltip-gap': '6px',
  'tooltip-font-size': getCssVar('font-size-xs'),
  'tooltip-line-height': getCssVar('line-height-normal'),
  'tooltip-radius': getCssVar('radius-sm'),
  'tooltip-max-width': '280px',
};

export type TooltipCssVarsConfig = Partial<typeof tooltipVars>;
