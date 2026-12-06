import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 分割线默认 token */
export const separatorVars = {
  'separator-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'separator-text-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'separator-thickness': '1px',
  'separator-margin-y': getCssVar<ThemeCssVarsConfig>('spacing-base'),
  'separator-margin-x': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'separator-vertical-height': '1em',
  'separator-label-gap': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'separator-label-font-size': getCssVar('font-size-xs'),
  'separator-label-font-weight': getCssVar('font-weight-medium'),
  'separator-inset': getCssVar<ThemeCssVarsConfig>('spacing-base'),
};

export type SeparatorCssVarsConfig = Partial<typeof separatorVars>;
