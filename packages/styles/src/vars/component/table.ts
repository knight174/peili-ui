import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 数据表格默认 token */
export const tableVars = {
  'table-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'table-muted-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'table-bg-color': cssVarToRgba<ThemeCssVarsConfig>('card'),
  'table-header-bg-color': cssVarToRgba<ThemeCssVarsConfig>('muted'),
  'table-header-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'table-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  // 使用不透明 color-mix 合成行背景色，避免固定列横向滚动时底层文字穿透
  'table-stripe-bg-color': 'color-mix(in srgb, rgb(var(--pl-muted)) 45%, rgb(var(--pl-card)))',
  'table-hover-bg-color': 'color-mix(in srgb, rgb(var(--pl-accent)) 55%, rgb(var(--pl-card)))',
  'table-selected-bg-color': 'color-mix(in srgb, rgb(var(--pl-primary)) 12%, rgb(var(--pl-card)))',
  'table-selected-hover-bg-color': 'color-mix(in srgb, rgb(var(--pl-primary)) 18%, rgb(var(--pl-card)))',
  'table-sort-hover-bg-color': 'color-mix(in srgb, rgb(var(--pl-foreground)) 6%, transparent)',
  'table-sort-active-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'table-fixed-shadow-color': cssVarToRgba<ThemeCssVarsConfig>('scrim', 0.14),
  'table-focus-ring-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'table-radius': getCssVar('radius-md'),
  'table-font-size': getCssVar('font-size-sm'),
  'table-cell-padding-x': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'table-cell-padding-y': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'table-cell-min-height': '36px',
  'table-selection-width': '48px',
  'table-footer-gap': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'table-sort-icon-size': '14px',
};

export type TableCssVarsConfig = Partial<typeof tableVars>;
