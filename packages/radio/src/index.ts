import PlRadio from './radio.vue';
import PlRadioGroup from './radio-group.vue';
import './radio.scss';
import 'virtual:uno.css';

export { PlRadio, PlRadioGroup };
export type RadioInstance = InstanceType<typeof PlRadio>;
export type RadioGroupInstance = InstanceType<typeof PlRadioGroup>;
export * from './props';
