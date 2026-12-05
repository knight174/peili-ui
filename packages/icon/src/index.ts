import PlIcon from './icon.vue';
import PlIconGroup from './icon-group.vue';
import './icon.scss';
import 'virtual:uno.css';

export { PlIcon, PlIconGroup };
export type IconInstance = InstanceType<typeof PlIcon>;
export type IconGroupInstance = InstanceType<typeof PlIconGroup>;
export * from './props';
export {
  registerIcon,
  registerIcons,
  unregisterIcon,
  getIcon,
  hasIcon,
  getRegisteredIconNames,
  isSvgDefinition,
} from './registry';
