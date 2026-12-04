import PlButton from './button.vue';
import PlButtonGroup from './button-group.vue';
import './button.scss';
import 'virtual:uno.css';

export { PlButton, PlButtonGroup };
export type ButtonInstance = InstanceType<typeof PlButton>;
export type ButtonGroupInstance = InstanceType<typeof PlButtonGroup>;
export * from './props';
