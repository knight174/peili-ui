import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 标签默认 token = 柔和语义底；各 variant / appearance / size 通过 modifier 覆盖 */
export const tagVars = {
  'tag-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'tag-bg-color': cssVarToRgba<ThemeCssVarsConfig>('secondary'),
  'tag-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'tag-hover-bg-color': cssVarToRgba<ThemeCssVarsConfig>('accent'),
  'tag-hover-border-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'tag-height': '26px',
  'tag-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'tag-gap': getCssVar<ThemeCssVarsConfig>('spacing-xxs'),
  'tag-group-gap': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'tag-font-size': getCssVar('font-size-xs'),
  'tag-font-weight': getCssVar('font-weight-medium'),
  'tag-radius': getCssVar('radius-sm'),
  'tag-icon-size': '14px',
  'tag-close-size': '16px',
  'tag-close-hover-bg': cssVarToRgba<ThemeCssVarsConfig>('foreground', 0.1),
  'tag-close-hover-color': 'currentColor',
};

export type TagCssVarsConfig = Partial<typeof tagVars>;
