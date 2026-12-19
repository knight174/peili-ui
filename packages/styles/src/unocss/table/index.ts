import { UserConfig } from 'unocss';
import { tableVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const tableConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(tableVars)),
    },
  ],
};
