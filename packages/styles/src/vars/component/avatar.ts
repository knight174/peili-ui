import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 头像默认 token */
export const avatarVars = {
  'avatar-size': '40px',
  'avatar-font-size': getCssVar('font-size-sm'),
  'avatar-font-weight': getCssVar('font-weight-semibold'),
  'avatar-icon-size': '20px',
  'avatar-color': cssVarToRgba<ThemeCssVarsConfig>('secondary-foreground'),
  'avatar-bg-color': cssVarToRgba<ThemeCssVarsConfig>('secondary'),
  'avatar-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'avatar-ring-color': cssVarToRgba<ThemeCssVarsConfig>('background'),
  'avatar-radius': getCssVar('radius-md'),
  'avatar-status-size': '10px',
  'avatar-group-overlap': '-8px',
};

export type AvatarCssVarsConfig = Partial<typeof avatarVars>;
