import type { ComputedRef, InjectionKey } from 'vue';
import type {
  DrawerDirection,
  DrawerSize,
  DrawerVariant,
} from './props';

export interface DrawerGroupContext {
  direction: ComputedRef<DrawerDirection | undefined>;
  variant: ComputedRef<DrawerVariant | undefined>;
  size: ComputedRef<DrawerSize | undefined>;
  maxSize: ComputedRef<number | string | undefined>;
  fullscreen: ComputedRef<boolean | undefined>;
  divider: ComputedRef<boolean | undefined>;
  modal: ComputedRef<boolean | undefined>;
  lockScroll: ComputedRef<boolean | undefined>;
  closeOnClickModal: ComputedRef<boolean | undefined>;
  closeOnPressEscape: ComputedRef<boolean | undefined>;
  showClose: ComputedRef<boolean | undefined>;
  destroyOnClose: ComputedRef<boolean | undefined>;
  teleported: ComputedRef<boolean | undefined>;
  disabled: ComputedRef<boolean | undefined>;
  registerOpen: (id: string, closeSelf: () => void) => void;
  registerClose: (id: string) => void;
  unregister: (id: string) => void;
}

export const DRAWER_GROUP_CONTEXT_KEY: InjectionKey<DrawerGroupContext> = Symbol(
  'pl-drawer-group',
);

let drawerUidCounter = 0;

export function nextDrawerId(): string {
  drawerUidCounter += 1;
  return `pl-drawer-${drawerUidCounter}`;
}
