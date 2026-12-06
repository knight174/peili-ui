import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 空状态默认 token */
export const emptyVars = {
  'empty-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'empty-title-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'empty-description-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'empty-accent-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'empty-bg-color': 'transparent',
  'empty-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'empty-radius': getCssVar('radius-md'),
  'empty-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-lg'),
  'empty-padding-y': getCssVar<ThemeCssVarsConfig>('spacing-xxl'),
  'empty-gap': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'empty-image-size': '88px',
  'empty-icon-size': '40px',
  'empty-title-font-size': getCssVar('font-size-md'),
  'empty-description-font-size': getCssVar('font-size-sm'),
};

export type EmptyCssVarsConfig = Partial<typeof emptyVars>;
