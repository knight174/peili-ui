import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 折叠面板 / 手风琴默认 token；各 variant / size 通过 modifier 覆盖 */
export const collapseVars = {
  'collapse-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'collapse-content-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'collapse-disabled-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'collapse-icon-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'collapse-icon-open-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'collapse-bg-color': cssVarToRgba<ThemeCssVarsConfig>('card'),
  'collapse-header-bg-color': 'transparent',
  'collapse-header-hover-bg-color': cssVarToRgba<ThemeCssVarsConfig>('accent', 0.65),
  'collapse-header-active-bg-color': cssVarToRgba<ThemeCssVarsConfig>('accent'),
  'collapse-header-open-bg-color': 'transparent',
  'collapse-content-bg-color': 'transparent',
  'collapse-content-border-color': cssVarToRgba<ThemeCssVarsConfig>('border', 0.65),
  'collapse-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'collapse-focus-ring-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'collapse-filled-bg-color': cssVarToRgba<ThemeCssVarsConfig>('muted', 0.55),
  'collapse-filled-border-color': cssVarToRgba<ThemeCssVarsConfig>('border', 0.55),
  'collapse-filled-open-bg-color': cssVarToRgba<ThemeCssVarsConfig>('card'),
  /* 对齐 Tabs 默认触发高度 / Button 紧凑节奏：28 / 32 / 36 / 40 */
  'collapse-header-height': '36px',
  'collapse-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-base'),
  'collapse-padding-y': getCssVar<ThemeCssVarsConfig>('spacing-xxs'),
  'collapse-content-padding-y': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'collapse-gap': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'collapse-card-gap': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'collapse-radius': getCssVar('radius-md'),
  'collapse-font-size': getCssVar('font-size-sm'),
  'collapse-title-font-weight': getCssVar('font-weight-medium'),
};

export type CollapseCssVarsConfig = Partial<typeof collapseVars>;
