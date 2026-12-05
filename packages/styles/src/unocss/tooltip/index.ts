import { UserConfig } from 'unocss';
import { tooltipVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const tooltipConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(tooltipVars)),
    },
  ],
};
