import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 滑块默认 token；各 variant / size 通过 modifier 覆盖 */
export const sliderVars = {
  'slider-fill-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'slider-track-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground', 0.18),
  'slider-thumb-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'slider-thumb-border-color': cssVarToRgba<ThemeCssVarsConfig>('primary-foreground'),
  'slider-thumb-shadow': getCssVar('shadow-sm'),
  'slider-label-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'slider-value-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'slider-focus-ring-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'slider-track-size': '6px',
  'slider-track-radius': getCssVar('radius-full'),
  'slider-thumb-size': '16px',
  'slider-thumb-radius': getCssVar('radius-full'),
  'slider-hit-size': getCssVar<ThemeCssVarsConfig>('spacing-xxl'),
  'slider-gap': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'slider-font-size': getCssVar('font-size-sm'),
  'slider-value-min-width': '3ch',
  'slider-horizontal-size': '200px',
  'slider-vertical-size': '200px',
};

export type SliderCssVarsConfig = Partial<typeof sliderVars>;
