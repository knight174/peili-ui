import { UserConfig } from 'unocss';
import { skeletonVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const skeletonConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(skeletonVars)),
    },
  ],
};
