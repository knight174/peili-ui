import type { ComputedRef, InjectionKey } from 'vue';
import type {
  DialogScrollBehavior,
  DialogSize,
  DialogVariant,
} from './props';

export interface DialogGroupContext {
  variant: ComputedRef<DialogVariant | undefined>;
  size: ComputedRef<DialogSize | undefined>;
  width: ComputedRef<number | string | undefined>;
  maxWidth: ComputedRef<number | string | undefined>;
  alignCenter: ComputedRef<boolean | undefined>;
  top: ComputedRef<number | string | undefined>;
  fullscreen: ComputedRef<boolean | undefined>;
  scrollBehavior: ComputedRef<DialogScrollBehavior | undefined>;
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

export const DIALOG_GROUP_CONTEXT_KEY: InjectionKey<DialogGroupContext> = Symbol(
  'pl-dialog-group',
);

let dialogUidCounter = 0;

export function nextDialogId(): string {
  dialogUidCounter += 1;
  return `pl-dialog-${dialogUidCounter}`;
}
