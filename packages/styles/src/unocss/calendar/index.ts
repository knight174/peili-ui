import { UserConfig } from 'unocss';
import { calendarVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const calendarConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(calendarVars)),
    },
  ],
};
