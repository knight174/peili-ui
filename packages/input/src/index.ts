import PlInput from './input.vue';
import PlInputGroup from './input-group.vue';
import PlInputAddon from './input-addon.vue';
import './input.scss';
import 'virtual:uno.css';

export { PlInput, PlInputGroup, PlInputAddon };
/** @deprecated 请使用 PlInput */
export { PlInput as Input };
export type InputInstance = InstanceType<typeof PlInput>;
export type InputGroupInstance = InstanceType<typeof PlInputGroup>;
export type InputAddonInstance = InstanceType<typeof PlInputAddon>;
export { INPUT_GROUP_CONTEXT_KEY } from './context';
export type { InputGroupContext } from './context';
export * from './props';
