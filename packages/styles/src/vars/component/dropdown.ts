import { getCssVar, cssVarToRgba } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 下拉菜单基座 = 语义浮层表面；各 variant / size 通过 modifier 覆盖 */
export const dropdownVars = {
  'dropdown-color': cssVarToRgba<ThemeCssVarsConfig>('popover-foreground'),
  'dropdown-bg-color': cssVarToRgba<ThemeCssVarsConfig>('popover'),
  'dropdown-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'dropdown-shadow': getCssVar('shadow-md'),
  'dropdown-radius': getCssVar('radius-md'),
  'dropdown-item-color': cssVarToRgba<ThemeCssVarsConfig>('popover-foreground'),
  'dropdown-item-hover-color': cssVarToRgba<ThemeCssVarsConfig>('accent-foreground'),
  'dropdown-item-hover-bg-color': cssVarToRgba<ThemeCssVarsConfig>('accent'),
  'dropdown-item-disabled-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'dropdown-item-description-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'dropdown-item-shortcut-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'dropdown-item-radius': getCssVar('radius-sm'),
  'dropdown-group-label-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'dropdown-empty-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'dropdown-divider-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'dropdown-accent-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'dropdown-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-xxs'),
  'dropdown-menu-padding-y': getCssVar<ThemeCssVarsConfig>('spacing-xxs'),
  'dropdown-item-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'dropdown-item-padding-y': getCssVar<ThemeCssVarsConfig>('spacing-xxs'),
  'dropdown-item-gap': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'dropdown-font-size': getCssVar('font-size-sm'),
  'dropdown-description-font-size': getCssVar('font-size-xs'),
  'dropdown-shortcut-font-size': getCssVar('font-size-xs'),
  'dropdown-item-height': '32px',
  'dropdown-icon-size': '16px',
  'dropdown-menu-min-width': '160px',
  'dropdown-menu-max-height': '320px',
};

export type DropdownCssVarsConfig = Partial<typeof dropdownVars>;
