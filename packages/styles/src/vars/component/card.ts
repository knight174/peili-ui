import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 卡片默认 token = 语义卡片背景；各 variant / size / shadow 通过 modifier 覆盖 */
export const cardVars = {
  'card-color': cssVarToRgba<ThemeCssVarsConfig>('card-foreground'),
  'card-title-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'card-subtitle-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'card-bg-color': cssVarToRgba<ThemeCssVarsConfig>('card'),
  'card-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'card-divider-color': cssVarToRgba<ThemeCssVarsConfig>('border', 0.6),
  'card-hover-border-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'card-selected-border-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'card-radius': getCssVar('radius-md'),
  'card-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-base'),
  'card-padding-y': getCssVar<ThemeCssVarsConfig>('spacing-base'),
  'card-gap': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'card-group-gap': getCssVar<ThemeCssVarsConfig>('spacing-base'),
  'card-title-font-size': getCssVar('font-size-md'),
  'card-subtitle-font-size': getCssVar('font-size-xs'),
  'card-body-font-size': getCssVar('font-size-sm'),
  'card-shadow': 'none',
  'card-hover-shadow': getCssVar('shadow-md'),
};

export type CardCssVarsConfig = Partial<typeof cardVars>;
