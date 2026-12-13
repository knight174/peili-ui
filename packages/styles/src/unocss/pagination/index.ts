import { UserConfig } from 'unocss';
import { paginationVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const paginationConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(paginationVars)),
    },
  ],
};
