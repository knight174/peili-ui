import { UserConfig } from 'unocss';
import { badgeVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const badgeConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(badgeVars)),
    },
  ],
};
