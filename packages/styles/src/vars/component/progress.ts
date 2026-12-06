import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 进度条默认 token；各 variant / size / type 通过 modifier 覆盖 */
export const progressVars = {
  'progress-fill-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'progress-track-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground', 0.18),
  'progress-text-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'progress-inside-text-color': cssVarToRgba<ThemeCssVarsConfig>('primary-foreground'),
  'progress-label-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'progress-height': '8px',
  'progress-radius': getCssVar('radius-full'),
  'progress-gap': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'progress-font-size': getCssVar('font-size-xs'),
  'progress-font-weight': getCssVar('font-weight-medium'),
  'progress-ring-size': '108px',
  'progress-ring-thickness': '8px',
  'progress-ring-font-size': getCssVar('font-size-lg'),
  'progress-indeterminate-size': '32%',
  'progress-indeterminate-duration': '1.5s',
  'progress-transition-duration': '0.35s',
};

export type ProgressCssVarsConfig = Partial<typeof progressVars>;
