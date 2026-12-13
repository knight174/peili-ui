import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 标签页默认 token；各 variant / size / position 通过 modifier 覆盖 */
export const tabsVars = {
  'tabs-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'tabs-hover-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'tabs-active-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'tabs-disabled-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'tabs-indicator-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'tabs-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'tabs-bg-color': 'transparent',
  'tabs-list-bg-color': cssVarToRgba<ThemeCssVarsConfig>('muted'),
  'tabs-trigger-bg-color': 'transparent',
  'tabs-trigger-hover-bg-color': cssVarToRgba<ThemeCssVarsConfig>('accent', 0.5),
  'tabs-trigger-active-bg-color': cssVarToRgba<ThemeCssVarsConfig>('card'),
  'tabs-panel-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'tabs-panel-bg-color': 'transparent',
  'tabs-focus-ring-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'tabs-trigger-height': '36px',
  'tabs-trigger-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-base'),
  'tabs-trigger-padding-y': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'tabs-gap': getCssVar<ThemeCssVarsConfig>('spacing-xxs'),
  'tabs-panel-padding': getCssVar<ThemeCssVarsConfig>('spacing-base'),
  'tabs-radius': getCssVar('radius-sm'),
  'tabs-font-size': getCssVar('font-size-sm'),
  'tabs-font-weight': getCssVar('font-weight-medium'),
  'tabs-indicator-size': '2px',
};

export type TabsCssVarsConfig = Partial<typeof tabsVars>;
