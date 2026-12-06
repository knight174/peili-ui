import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 轻提示默认 token = 语义卡片表面；各 variant / size 通过 modifier 覆盖 */
export const toastVars = {
  'toast-color': cssVarToRgba<ThemeCssVarsConfig>('card-foreground'),
  'toast-title-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'toast-description-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'toast-bg-color': cssVarToRgba<ThemeCssVarsConfig>('card'),
  'toast-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'toast-accent-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'toast-icon-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'toast-shadow': getCssVar('shadow-lg'),
  'toast-radius': getCssVar('radius-md'),
  'toast-width': '360px',
  'toast-max-width': '420px',
  'toast-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-base'),
  'toast-padding-y': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'toast-gap': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'toast-stack-gap': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'toast-viewport-offset': getCssVar<ThemeCssVarsConfig>('spacing-md'),
  'toast-title-font-size': getCssVar('font-size-sm'),
  'toast-description-font-size': getCssVar('font-size-xs'),
  'toast-line-height': getCssVar('line-height-normal'),
  'toast-icon-size': '18px',
  'toast-close-size': '26px',
  'toast-close-hover-bg': cssVarToRgba<ThemeCssVarsConfig>('accent'),
  'toast-close-hover-color': cssVarToRgba<ThemeCssVarsConfig>('accent-foreground'),
  'toast-progress-height': '3px',
  'toast-progress-bg': cssVarToRgba<ThemeCssVarsConfig>('border', 0.25),
  'toast-z-index': getCssVar<ThemeCssVarsConfig>('z-message'),
};

export type ToastCssVarsConfig = Partial<typeof toastVars>;
