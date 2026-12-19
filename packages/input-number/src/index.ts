import PlInputNumber from './input-number.vue';
import './input-number.scss';
import 'virtual:uno.css';

export { PlInputNumber };
/** @deprecated 请使用 PlInputNumber */
export { PlInputNumber as InputNumber };
export type InputNumberInstance = InstanceType<typeof PlInputNumber>;
export * from './props';
