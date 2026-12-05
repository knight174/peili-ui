import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 图标组件基座变量；默认继承父级颜色与字号，各 variant / size 通过 modifier 覆盖 */
export const iconVars = {
  'icon-color': 'currentColor',
  'icon-size': '1em',
  'icon-stroke-width': '1.75',
  'icon-voffset': '-0.02em',
  'icon-disabled-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'icon-focus-ring-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'icon-hover-bg-color': cssVarToRgba<ThemeCssVarsConfig>('accent'),
  'icon-hover-color': cssVarToRgba<ThemeCssVarsConfig>('accent-foreground'),
  'icon-radius': getCssVar('radius-sm'),
  'icon-group-gap': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
};

export type IconCssVarsConfig = Partial<typeof iconVars>;
