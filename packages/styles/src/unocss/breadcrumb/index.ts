import { UserConfig } from 'unocss';
import { breadcrumbVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const breadcrumbConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(breadcrumbVars)),
    },
  ],
};
