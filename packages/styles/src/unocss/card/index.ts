import { UserConfig } from 'unocss';
import { cardVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const cardConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(cardVars)),
    },
  ],
};
