import { UserConfig } from 'unocss';
import { emptyVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const emptyConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(emptyVars)),
    },
  ],
};
