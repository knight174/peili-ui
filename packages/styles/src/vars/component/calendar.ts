import { cssVarToRgba, getCssVar } from '../../utils';
import type { ThemeCssVarsConfig } from '../theme';

export const calendarVars = {
  'calendar-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'calendar-muted-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'calendar-bg-color': cssVarToRgba<ThemeCssVarsConfig>('card'),
  'calendar-border-color': cssVarToRgba<ThemeCssVarsConfig>('border'),
  'calendar-header-color': cssVarToRgba<ThemeCssVarsConfig>('foreground'),
  'calendar-weekday-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'calendar-day-hover-bg-color': cssVarToRgba<ThemeCssVarsConfig>('accent'),
  'calendar-day-hover-color': cssVarToRgba<ThemeCssVarsConfig>('accent-foreground'),
  'calendar-day-selected-bg-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'calendar-day-selected-color': cssVarToRgba<ThemeCssVarsConfig>('primary-foreground'),
  'calendar-day-today-border-color': cssVarToRgba<ThemeCssVarsConfig>('primary'),
  'calendar-day-outside-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'calendar-day-disabled-color': cssVarToRgba<ThemeCssVarsConfig>('muted-foreground'),
  'calendar-focus-ring-color': cssVarToRgba<ThemeCssVarsConfig>('ring'),
  'calendar-focus-shadow-color': cssVarToRgba<ThemeCssVarsConfig>('ring', 0.15),
  'calendar-padding': getCssVar<ThemeCssVarsConfig>('spacing-sm'),
  'calendar-gap': getCssVar<ThemeCssVarsConfig>('spacing-xs'),
  'calendar-font-size': getCssVar('font-size-sm'),
  'calendar-radius': getCssVar('radius-sm'),
  'calendar-day-size': getCssVar<ThemeCssVarsConfig>('spacing-xxl'),
  'calendar-day-radius': getCssVar('radius-sm'),
};

export type CalendarCssVarsConfig = Partial<typeof calendarVars>;
