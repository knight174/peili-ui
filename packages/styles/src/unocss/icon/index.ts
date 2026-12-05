import { UserConfig } from 'unocss';
import { iconVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const iconConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(iconVars)),
    },
  ],
};
