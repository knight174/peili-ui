import { UserConfig } from 'unocss';
import { progressVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const progressConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(progressVars)),
    },
  ],
};
