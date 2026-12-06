import { getCssVar, cssVarToRgba } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

export const switchVars = {
  'switch-width': '44px',
  'switch-height': getCssVar<ThemeCssVarsConfig>('spacing-lg'),
  'switch-thumb-size': getCssVar<ThemeCssVarsConfig>('spacing-md'),
  'switch-thumb-offset': '1px',
  'switch-gap': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'switch-font-size': getCssVar('font-size-sm'),
  'switch-inner-font-size': getCssVar('font-size-xs'),
  'switch-radius': getCssVar('radius-full'),
  'switch-track-bg-color':
    'color-mix(in srgb, rgb(var(--pl-border)) 75%, rgb(var(--pl-muted-foreground)))',
  'switch-track-hover-bg-color':
    'color-mix(in srgb, rgb(var(--pl-border)) 60%, rgb(var(--pl-muted-foreground)))',
  'switch-track-border-color': 'transparent',
  'switch-checked-bg-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'switch-checked-hover-bg-color': cssVarToRgba<ThemeCssVarsConfig>('primary-hover'),
  'switch-checked-border-color': 'transparent',
  'switch-thumb-bg-color': cssVarToRgba<ThemeCssVarsConfig>('card'),
  'switch-checked-thumb-bg-color': cssVarToRgba<ThemeCssVarsConfig>('primary-foreground'),
  'switch-thumb-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'switch-checked-thumb-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'switch-thumb-shadow': getCssVar('shadow-sm'),
  'switch-inner-color': cssVarToRgba<ThemeCssVarsConfig>('card'),
  'switch-checked-inner-color': cssVarToRgba<ThemeCssVarsConfig>('primary-foreground'),
  'switch-label-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'switch-disabled-bg-color': cssVarToRgba<ThemeCssVarsConfig>('muted'),
  'switch-disabled-checked-bg-color': cssVarToRgba<ThemeCssVarsConfig>('primary', 0.45),
  'switch-disabled-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'switch-disabled-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'switch-focus-ring-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'switch-accent-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
};

export type SwitchCssVarsConfig = Partial<typeof switchVars>;
