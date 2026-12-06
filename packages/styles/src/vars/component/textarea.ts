import { getCssVar, cssVarToRgba } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

export const textareaVars = {
  'textarea-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'textarea-bg-color': cssVarToRgba<ThemeCssVarsConfig>('background'),
  'textarea-border-color': cssVarToRgba<ThemeCssVarsConfig>('input'),
  'textarea-hover-border-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'textarea-focus-border-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'textarea-focus-ring-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'textarea-focus-shadow-color': cssVarToRgba<ThemeCssVarsConfig>('ring', 0.15),
  'textarea-placeholder-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'textarea-disabled-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'textarea-disabled-bg-color': cssVarToRgba<ThemeCssVarsConfig>('muted'),
  'textarea-disabled-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'textarea-readonly-bg-color': cssVarToRgba<ThemeCssVarsConfig>('muted'),
  'textarea-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'textarea-padding-y': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'textarea-gap': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'textarea-font-size': getCssVar('font-size-sm'),
  'textarea-line-height': getCssVar('line-height-normal'),
  'textarea-radius': getCssVar('radius-sm'),
};

export type TextareaCssVarsConfig = Partial<typeof textareaVars>;
