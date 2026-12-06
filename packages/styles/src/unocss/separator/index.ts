import { UserConfig } from 'unocss';
import { separatorVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const separatorConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(separatorVars)),
    },
  ],
};
