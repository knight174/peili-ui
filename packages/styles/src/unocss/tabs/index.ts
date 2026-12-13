import { UserConfig } from 'unocss';
import { tabsVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const tabsConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(tabsVars)),
    },
  ],
};
