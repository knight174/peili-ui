import { UserConfig } from 'unocss';
import { dialogVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const dialogConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(dialogVars)),
    },
  ],
};
