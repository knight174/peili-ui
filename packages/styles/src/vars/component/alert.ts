import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 警告提示默认 token = 语义卡片表面；各 variant / appearance / size 通过 modifier 覆盖 */
export const alertVars = {
  'alert-color': cssVarToRgba<ThemeCssVarsConfig>('card-foreground'),
  'alert-title-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'alert-description-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'alert-bg-color': cssVarToRgba<ThemeCssVarsConfig>('card'),
  'alert-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'alert-accent-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'alert-icon-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'alert-radius': getCssVar('radius-md'),
  'alert-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-base'),
  'alert-padding-y': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'alert-gap': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'alert-group-gap': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'alert-title-font-size': getCssVar('font-size-sm'),
  'alert-description-font-size': getCssVar('font-size-xs'),
  'alert-line-height': getCssVar('line-height-normal'),
  'alert-icon-size': '18px',
  'alert-close-size': '26px',
  'alert-close-hover-bg': cssVarToRgba<ThemeCssVarsConfig>('accent'),
  'alert-close-hover-color': cssVarToRgba<ThemeCssVarsConfig>('accent-foreground'),
};

export type AlertCssVarsConfig = Partial<typeof alertVars>;
