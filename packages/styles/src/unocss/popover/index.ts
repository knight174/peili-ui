import { UserConfig } from 'unocss';
import { popoverVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const popoverConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(popoverVars)),
    },
  ],
};
