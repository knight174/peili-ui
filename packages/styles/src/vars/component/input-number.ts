import { getCssVar, cssVarToRgba } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

export const inputNumberVars = {
  'input-number-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'input-number-bg-color': cssVarToRgba<ThemeCssVarsConfig>('background'),
  'input-number-border-color': cssVarToRgba<ThemeCssVarsConfig>('input'),
  'input-number-hover-border-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'input-number-focus-border-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'input-number-focus-ring-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'input-number-focus-shadow-color': cssVarToRgba<ThemeCssVarsConfig>('ring', 0.15),
  'input-number-placeholder-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'input-number-disabled-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'input-number-disabled-bg-color': cssVarToRgba<ThemeCssVarsConfig>('muted'),
  'input-number-disabled-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'input-number-readonly-bg-color': cssVarToRgba<ThemeCssVarsConfig>('muted'),
  'input-number-control-bg-color': cssVarToRgba<ThemeCssVarsConfig>('muted'),
  'input-number-control-hover-bg-color': cssVarToRgba<ThemeCssVarsConfig>('accent'),
  'input-number-height': getCssVar<ThemeCssVarsConfig>('spacing-xxl'),
  'input-number-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'input-number-padding-y': getCssVar<ThemeCssVarsConfig>('spacing-xxs'),
  'input-number-gap': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'input-number-font-size': getCssVar('font-size-sm'),
  'input-number-radius': getCssVar('radius-sm'),
  'input-number-control-width': '28px',
};

export type InputNumberCssVarsConfig = Partial<typeof inputNumberVars>;
