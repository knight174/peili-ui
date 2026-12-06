import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 徽标默认 token；各 variant / appearance / size 通过 modifier 覆盖 */
export const badgeVars = {
  'badge-color': cssVarToRgba<ThemeCssVarsConfig>('primary-foreground'),
  'badge-bg-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'badge-border-color': cssVarToRgba<ThemeCssVarsConfig>('background'),
  'badge-ring-color': cssVarToRgba<ThemeCssVarsConfig>('background'),
  'badge-text-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'badge-height': '20px',
  'badge-min-width': '20px',
  'badge-padding-x': '6px',
  'badge-font-size': getCssVar('font-size-xs'),
  'badge-font-weight': getCssVar('font-weight-semibold'),
  'badge-radius': getCssVar('radius-full'),
  'badge-dot-size': '8px',
  'badge-status-gap': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'badge-status-font-size': getCssVar('font-size-sm'),
};

export type BadgeCssVarsConfig = Partial<typeof badgeVars>;
