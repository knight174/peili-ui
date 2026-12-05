import type { ComputedRef, InjectionKey } from 'vue';
import type {
  PopoverPlacement,
  PopoverSize,
  PopoverTrigger,
  PopoverVariant,
} from './props';

export interface PopoverGroupContext {
  variant: ComputedRef<PopoverVariant | undefined>;
  size: ComputedRef<PopoverSize | undefined>;
  placement: ComputedRef<PopoverPlacement | undefined>;
  trigger: ComputedRef<PopoverTrigger | PopoverTrigger[] | undefined>;
  disabled: ComputedRef<boolean | undefined>;
  showArrow: ComputedRef<boolean | undefined>;
  showClose: ComputedRef<boolean | undefined>;
  openDelay: ComputedRef<number | undefined>;
  closeDelay: ComputedRef<number | undefined>;
  interactive: ComputedRef<boolean | undefined>;
  closeOnClickOutside: ComputedRef<boolean | undefined>;
  closeOnEscape: ComputedRef<boolean | undefined>;
  width: ComputedRef<number | string | undefined>;
  maxWidth: ComputedRef<number | string | undefined>;
  registerOpen: (id: string, closeSelf: () => void) => void;
  registerClose: (id: string) => void;
  unregister: (id: string) => void;
}

export const POPOVER_GROUP_CONTEXT_KEY: InjectionKey<PopoverGroupContext> = Symbol(
  'pl-popover-group',
);

let popoverUidCounter = 0;

export function nextPopoverId(): string {
  popoverUidCounter += 1;
  return `pl-popover-${popoverUidCounter}`;
}
