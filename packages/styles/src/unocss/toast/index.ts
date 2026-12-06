import { UserConfig } from 'unocss';
import { toastVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const toastConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(toastVars)),
    },
  ],
};
