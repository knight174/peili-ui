import { getCssVar, cssVarToRgba } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

export const radioVars = {
  'radio-size': '18px',
  'radio-dot-size': '8px',
  'radio-gap': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'radio-font-size': getCssVar('font-size-sm'),
  'radio-radius': getCssVar('radius-full'),
  'radio-bg-color': cssVarToRgba<ThemeCssVarsConfig>('background'),
  'radio-hover-bg-color': cssVarToRgba<ThemeCssVarsConfig>('accent', 0.4),
  'radio-border-color': cssVarToRgba<ThemeCssVarsConfig>('input'),
  'radio-hover-border-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'radio-checked-bg-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'radio-checked-hover-bg-color': cssVarToRgba<ThemeCssVarsConfig>('primary-hover'),
  'radio-checked-border-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'radio-checked-dot-color': cssVarToRgba<ThemeCssVarsConfig>('primary-foreground'),
  'radio-label-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'radio-description-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'radio-disabled-bg-color': cssVarToRgba<ThemeCssVarsConfig>('muted'),
  'radio-disabled-checked-bg-color': cssVarToRgba<ThemeCssVarsConfig>('primary', 0.45),
  'radio-disabled-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'radio-disabled-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'radio-focus-ring-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'radio-accent-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
};

export type RadioCssVarsConfig = Partial<typeof radioVars>;
