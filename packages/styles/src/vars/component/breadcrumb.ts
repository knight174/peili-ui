import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 面包屑默认 token；各 variant / size 通过 modifier 覆盖 */
export const breadcrumbVars = {
  'breadcrumb-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'breadcrumb-hover-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'breadcrumb-current-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'breadcrumb-disabled-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'breadcrumb-separator-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground', 0.7),
  'breadcrumb-bg-color': 'transparent',
  'breadcrumb-item-bg-color': 'transparent',
  'breadcrumb-item-hover-bg-color': cssVarToRgba<ThemeCssVarsConfig>('accent'),
  'breadcrumb-current-bg-color': cssVarToRgba<ThemeCssVarsConfig>('secondary'),
  'breadcrumb-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'breadcrumb-focus-ring-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'breadcrumb-font-size': getCssVar('font-size-sm'),
  'breadcrumb-gap': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'breadcrumb-item-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'breadcrumb-item-padding-y': getCssVar<ThemeCssVarsConfig>('spacing-xxs'),
  'breadcrumb-radius': getCssVar('radius-sm'),
};

export type BreadcrumbCssVarsConfig = Partial<typeof breadcrumbVars>;
