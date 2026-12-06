import { getCssVar, cssVarToRgba } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

export const checkboxVars = {
  'checkbox-size': '18px',
  'checkbox-icon-size': '12px',
  'checkbox-gap': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'checkbox-font-size': getCssVar('font-size-sm'),
  'checkbox-radius': getCssVar('radius-sm'),
  'checkbox-bg-color': cssVarToRgba<ThemeCssVarsConfig>('background'),
  'checkbox-hover-bg-color': cssVarToRgba<ThemeCssVarsConfig>('accent', 0.4),
  'checkbox-border-color': cssVarToRgba<ThemeCssVarsConfig>('input'),
  'checkbox-hover-border-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'checkbox-checked-bg-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'checkbox-checked-hover-bg-color': cssVarToRgba<ThemeCssVarsConfig>('primary-hover'),
  'checkbox-checked-border-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'checkbox-checked-icon-color': cssVarToRgba<ThemeCssVarsConfig>('primary-foreground'),
  'checkbox-label-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'checkbox-description-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'checkbox-disabled-bg-color': cssVarToRgba<ThemeCssVarsConfig>('muted'),
  'checkbox-disabled-checked-bg-color': cssVarToRgba<ThemeCssVarsConfig>('primary', 0.45),
  'checkbox-disabled-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'checkbox-disabled-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'checkbox-focus-ring-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'checkbox-accent-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
};

export type CheckboxCssVarsConfig = Partial<typeof checkboxVars>;
