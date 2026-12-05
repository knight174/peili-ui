import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 气泡卡片基座 = 语义浮层表面；各 variant / size 通过 modifier 覆盖 */
export const popoverVars = {
  'popover-color': cssVarToRgba<ThemeCssVarsConfig>('popover-foreground'),
  'popover-body-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'popover-bg-color': cssVarToRgba<ThemeCssVarsConfig>('popover'),
  'popover-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'popover-divider-color': cssVarToRgba<ThemeCssVarsConfig>('border', 0.5),
  'popover-accent-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'popover-shadow': getCssVar('shadow-md'),
  'popover-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-base'),
  'popover-padding-y': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'popover-gap': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'popover-title-font-size': getCssVar('font-size-sm'),
  'popover-body-font-size': getCssVar('font-size-xs'),
  'popover-line-height': getCssVar('line-height-normal'),
  'popover-radius': getCssVar('radius-md'),
  'popover-width': '240px',
  'popover-max-width': 'min(360px, calc(100vw - 24px))',
  'popover-close-size': '24px',
};

export type PopoverCssVarsConfig = Partial<typeof popoverVars>;
