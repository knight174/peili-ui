import { UserConfig } from 'unocss';
import { drawerVars } from '../../vars';
import { cssVarsToString, generateCssVars } from '../../utils';

export const drawerConfig: UserConfig = {
  preflights: [
    {
      getCSS: () => cssVarsToString(generateCssVars(drawerVars)),
    },
  ],
};
