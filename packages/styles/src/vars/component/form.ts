import { getCssVar, cssVarToRgba } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

export const formVars = {
  'form-item-gap': getCssVar<ThemeCssVarsConfig>('spacing-md'),
  'form-inline-gap-x': getCssVar<ThemeCssVarsConfig>('spacing-base'),
  'form-inline-gap-y': getCssVar<ThemeCssVarsConfig>('spacing-base'),
  'form-label-gap': '6px',
  'form-label-horizontal-gap': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'form-label-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'form-label-font-size': getCssVar('font-size-sm'),
  'form-label-font-weight': getCssVar('font-weight-medium'),
  'form-required-color': cssVarToRgba<ThemeCssVarsConfig>('destructive'),
  'form-optional-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'form-help-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'form-extra-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'form-error-color': cssVarToRgba<ThemeCssVarsConfig>('destructive'),
  'form-warning-color': cssVarToRgba<ThemeCssVarsConfig>('warning'),
  'form-success-color': cssVarToRgba<ThemeCssVarsConfig>('success'),
  'form-message-font-size': getCssVar('font-size-xs'),
  'form-control-height': getCssVar<ThemeCssVarsConfig>('spacing-xxl'),
};

export type FormCssVarsConfig = Partial<typeof formVars>;
