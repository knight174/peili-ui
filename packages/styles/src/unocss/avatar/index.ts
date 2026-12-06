import { UserConfig } from 'unocss';
import { avatarVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const avatarConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(avatarVars)),
    },
  ],
};
