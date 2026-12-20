import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 分段控制器默认 token；各 variant / size / status 通过 modifier 覆盖 */
export const segmentedVars = {
  'segmented-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'segmented-hover-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'segmented-active-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'segmented-disabled-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'segmented-bg-color': cssVarToRgba<ThemeCssVarsConfig>('muted'),
  'segmented-border-color': 'transparent',
  'segmented-item-bg-color': 'transparent',
  'segmented-item-hover-bg-color': cssVarToRgba<ThemeCssVarsConfig>('accent', 0.5),
  'segmented-item-active-bg-color': cssVarToRgba<ThemeCssVarsConfig>('card'),
  'segmented-item-active-border-color': cssVarToRgba<ThemeCssVarsConfig>('border', 0.5),
  'segmented-item-active-shadow': 'var(--pl-shadow-xs)',
  'segmented-focus-ring-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'segmented-height': getCssVar<ThemeCssVarsConfig>('spacing-xxl'),
  'segmented-padding': '2px',
  'segmented-item-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-base'),
  'segmented-gap': getCssVar<ThemeCssVarsConfig>('spacing-xxs'),
  'segmented-radius': getCssVar('radius-md'),
  'segmented-item-radius': getCssVar('radius-sm'),
  'segmented-font-size': getCssVar('font-size-sm'),
  'segmented-font-weight': getCssVar('font-weight-medium'),
  'segmented-icon-size': '16px',
};

export type SegmentedCssVarsConfig = Partial<typeof segmentedVars>;
