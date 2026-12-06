import { UserConfig } from 'unocss';
import { textareaVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const textareaConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(textareaVars)),
    },
  ],
};
