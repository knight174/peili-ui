import { UserConfig } from 'unocss';
import { segmentedVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const segmentedConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(segmentedVars)),
    },
  ],
};
