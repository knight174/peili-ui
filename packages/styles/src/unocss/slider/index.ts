import { UserConfig } from 'unocss';
import { sliderVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const sliderConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(sliderVars)),
    },
  ],
};
