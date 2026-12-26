import { generateVueConfig } from '../build/scripts';

export default generateVueConfig({
  presetPeiliuiOptions: {
    include: ['theme', 'calendar', 'popup', 'input', 'button', 'select'],
  },
});
