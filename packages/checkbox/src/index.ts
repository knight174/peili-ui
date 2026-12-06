import PlCheckbox from './checkbox.vue';
import PlCheckboxGroup from './checkbox-group.vue';
import './checkbox.scss';
import 'virtual:uno.css';

export { PlCheckbox, PlCheckboxGroup };
export type CheckboxInstance = InstanceType<typeof PlCheckbox>;
export type CheckboxGroupInstance = InstanceType<typeof PlCheckboxGroup>;
export * from './props';
