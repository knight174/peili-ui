import PlSwitch from './switch.vue';
import PlSwitchGroup from './switch-group.vue';
import './switch.scss';
import 'virtual:uno.css';

export { PlSwitch, PlSwitchGroup };
export type SwitchInstance = InstanceType<typeof PlSwitch>;
export type SwitchGroupInstance = InstanceType<typeof PlSwitchGroup>;
export * from './props';
