import { UserConfig } from 'unocss';
import { alertVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const alertConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(alertVars)),
    },
  ],
};
