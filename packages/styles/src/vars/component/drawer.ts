import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 抽屉基座 = 语义卡片表面；各 variant / size / direction 通过 modifier 覆盖 */
export const drawerVars = {
  'drawer-color': cssVarToRgba<ThemeCssVarsConfig>('card-foreground'),
  'drawer-title-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'drawer-body-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'drawer-bg-color': cssVarToRgba<ThemeCssVarsConfig>('card'),
  'drawer-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'drawer-divider-color': cssVarToRgba<ThemeCssVarsConfig>('border', 0.5),
  'drawer-accent-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'drawer-shadow': getCssVar('shadow-lg'),
  'drawer-radius': '0px',
  'drawer-size': '400px',
  'drawer-max-size': '100%',
  'drawer-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-md'),
  'drawer-padding-y': getCssVar<ThemeCssVarsConfig>('spacing-base'),
  'drawer-gap': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'drawer-title-font-size': getCssVar('font-size-md'),
  'drawer-body-font-size': getCssVar('font-size-sm'),
  'drawer-line-height': getCssVar('line-height-normal'),
  'drawer-close-size': '28px',
  'drawer-close-hover-bg': cssVarToRgba<ThemeCssVarsConfig>('accent'),
  'drawer-close-hover-color': cssVarToRgba<ThemeCssVarsConfig>('accent-foreground'),
};

export type DrawerCssVarsConfig = Partial<typeof drawerVars>;
