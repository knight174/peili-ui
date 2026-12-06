import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

/** 骨架屏默认 token；各 variant / size 通过 modifier 覆盖 */
export const skeletonVars = {
  'skeleton-bg-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground', 0.16),
  'skeleton-highlight-color': cssVarToRgba<ThemeCssVarsConfig>('foreground', 0.08),
  'skeleton-icon-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground', 0.45),
  'skeleton-card-bg-color': cssVarToRgba<ThemeCssVarsConfig>('card'),
  'skeleton-card-border-color': cssVarToRgba<ThemeCssVarsConfig>('border', 0.45),
  'skeleton-radius': getCssVar('radius-sm'),
  'skeleton-card-radius': getCssVar('radius-md'),
  'skeleton-gap': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'skeleton-row-gap': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'skeleton-text-height': '14px',
  'skeleton-title-height': '18px',
  'skeleton-avatar-size': '40px',
  'skeleton-button-height': '32px',
  'skeleton-button-width': '84px',
  'skeleton-animation-duration': '1.6s',
};

export type SkeletonCssVarsConfig = Partial<typeof skeletonVars>;
