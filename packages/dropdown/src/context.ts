import type { ComputedRef, InjectionKey } from 'vue';
import type {
  DropdownPlacement,
  DropdownSize,
  DropdownTrigger,
  DropdownVariant,
} from './props';

export interface DropdownGroupContext {
  variant: ComputedRef<DropdownVariant | undefined>;
  size: ComputedRef<DropdownSize | undefined>;
  placement: ComputedRef<DropdownPlacement | undefined>;
  trigger: ComputedRef<DropdownTrigger | DropdownTrigger[] | undefined>;
  disabled: ComputedRef<boolean | undefined>;
  showArrow: ComputedRef<boolean | undefined>;
  hideOnClick: ComputedRef<boolean | undefined>;
  openDelay: ComputedRef<number | undefined>;
  closeDelay: ComputedRef<number | undefined>;
  closeOnClickOutside: ComputedRef<boolean | undefined>;
  closeOnEscape: ComputedRef<boolean | undefined>;
  width: ComputedRef<number | string | undefined>;
  minWidth: ComputedRef<number | string | undefined>;
  maxHeight: ComputedRef<number | string | undefined>;
  matchTriggerWidth: ComputedRef<boolean | undefined>;
  registerOpen: (id: string, closeSelf: () => void) => void;
  registerClose: (id: string) => void;
  unregister: (id: string) => void;
}

export const DROPDOWN_GROUP_CONTEXT_KEY: InjectionKey<DropdownGroupContext> = Symbol(
  'pl-dropdown-group',
);

let dropdownUidCounter = 0;

export function nextDropdownId(): string {
  dropdownUidCounter += 1;
  return `pl-dropdown-${dropdownUidCounter}`;
}
