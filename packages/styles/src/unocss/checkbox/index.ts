import { UserConfig } from 'unocss';
import { checkboxVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const checkboxConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(checkboxVars)),
    },
  ],
};
