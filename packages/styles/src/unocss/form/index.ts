import { UserConfig } from 'unocss';
import { formVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const formConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(formVars)),
    },
  ],
};
