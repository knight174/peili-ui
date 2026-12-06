import type { ComputedRef, InjectionKey } from 'vue';
import type {
  SwitchLabelPlacement,
  SwitchSize,
  SwitchStatus,
  SwitchValue,
  SwitchVariant,
} from './props';

export interface SwitchGroupContext {
  modelValue: ComputedRef<SwitchValue[] | undefined>;
  variant: ComputedRef<SwitchVariant | undefined>;
  size: ComputedRef<SwitchSize | undefined>;
  status: ComputedRef<SwitchStatus | undefined>;
  disabled: ComputedRef<boolean | undefined>;
  readonly: ComputedRef<boolean | undefined>;
  labelPlacement: ComputedRef<SwitchLabelPlacement | undefined>;
  block: ComputedRef<boolean>;
  toggleItem: (itemValue: SwitchValue, checked: boolean) => void;
}

export const SWITCH_GROUP_CONTEXT_KEY: InjectionKey<SwitchGroupContext> = Symbol(
  'pl-switch-group',
);
