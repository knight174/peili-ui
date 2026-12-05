import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 对话框基座 = 语义卡片表面；各 variant / size 通过 modifier 覆盖 */
export const dialogVars = {
  'dialog-color': cssVarToRgba<ThemeCssVarsConfig>('card-foreground'),
  'dialog-title-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'dialog-body-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'dialog-bg-color': cssVarToRgba<ThemeCssVarsConfig>('card'),
  'dialog-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'dialog-divider-color': cssVarToRgba<ThemeCssVarsConfig>('border', 0.5),
  'dialog-accent-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'dialog-shadow': getCssVar('shadow-lg'),
  'dialog-radius': getCssVar('radius-md'),
  'dialog-width': '520px',
  'dialog-max-width': 'calc(100vw - var(--pl-spacing-xxl))',
  'dialog-max-height': 'calc(100vh - var(--pl-spacing-xxl))',
  'dialog-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-md'),
  'dialog-padding-y': getCssVar<ThemeCssVarsConfig>('spacing-base'),
  'dialog-gap': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'dialog-title-font-size': getCssVar('font-size-md'),
  'dialog-body-font-size': getCssVar('font-size-sm'),
  'dialog-line-height': getCssVar('line-height-normal'),
  'dialog-close-size': '28px',
  'dialog-close-hover-bg': cssVarToRgba<ThemeCssVarsConfig>('accent'),
  'dialog-close-hover-color': cssVarToRgba<ThemeCssVarsConfig>('accent-foreground'),
};

export type DialogCssVarsConfig = Partial<typeof dialogVars>;
