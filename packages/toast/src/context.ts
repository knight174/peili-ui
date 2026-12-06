import type { ComputedRef, InjectionKey } from 'vue';
import type {
  ToastCloseReason,
  ToastPlacement,
  ToastPriority,
  ToastSize,
  ToastVariant,
} from './props';

let toastIdSeed = 0;

export function nextToastId(): string {
  toastIdSeed += 1;
  return `pl-toast-${toastIdSeed}`;
}

export interface ToastGroupContext {
  inToaster: boolean;
  toasterId: ComputedRef<string>;
  placement: ComputedRef<ToastPlacement>;
  variant: ComputedRef<ToastVariant | undefined>;
  size: ComputedRef<ToastSize | undefined>;
  duration: ComputedRef<number | undefined>;
  persistent: ComputedRef<boolean | undefined>;
  closable: ComputedRef<boolean | undefined>;
  closeLabel: ComputedRef<string | undefined>;
  showIcon: ComputedRef<boolean | undefined>;
  showProgress: ComputedRef<boolean | undefined>;
  pauseOnHover: ComputedRef<boolean | undefined>;
  pauseOnFocus: ComputedRef<boolean | undefined>;
  closeOnEscape: ComputedRef<boolean | undefined>;
  disabled: ComputedRef<boolean | undefined>;
  block: ComputedRef<boolean | undefined>;
  announce: (message: string, priority: ToastPriority) => void;
  notifyManualDismiss: (el: HTMLElement | undefined, reason: ToastCloseReason) => void;
  registerChildOpen: (id: string, open: boolean) => void;
}

export const TOAST_GROUP_CONTEXT_KEY: InjectionKey<ToastGroupContext> = Symbol('pl-toaster');
