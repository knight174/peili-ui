import { generateVueConfig } from '../build/scripts';

export default generateVueConfig({
  presetPeiliuiOptions: {
    include: ['table', 'checkbox', 'pagination', 'empty', 'skeleton', 'dropdown', 'tooltip', 'button'],
  },
});
