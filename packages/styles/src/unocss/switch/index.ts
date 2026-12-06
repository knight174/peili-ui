import { UserConfig } from 'unocss';
import { switchVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const switchConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(switchVars)),
    },
  ],
};
