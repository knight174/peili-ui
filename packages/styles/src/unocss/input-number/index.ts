import { UserConfig } from 'unocss';
import { inputNumberVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const inputNumberConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(inputNumberVars)),
    },
  ],
};
