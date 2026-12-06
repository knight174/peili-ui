import { UserConfig } from 'unocss';
import { radioVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const radioConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(radioVars)),
    },
  ],
};
