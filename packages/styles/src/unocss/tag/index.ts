import { UserConfig } from 'unocss';
import { tagVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const tagConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(tagVars)),
    },
  ],
};
