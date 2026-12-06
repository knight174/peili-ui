import type { ComputedRef, InjectionKey } from 'vue';
import type {
  RadioBeforeChange,
  RadioLabelPlacement,
  RadioSize,
  RadioStatus,
  RadioValue,
  RadioVariant,
} from './props';

export interface RadioGroupContext {
  selectedValue: ComputedRef<RadioValue | undefined>;
  name: ComputedRef<string>;
  variant: ComputedRef<RadioVariant | undefined>;
  size: ComputedRef<RadioSize | undefined>;
  status: ComputedRef<RadioStatus | undefined>;
  disabled: ComputedRef<boolean | undefined>;
  readonly: ComputedRef<boolean | undefined>;
  labelPlacement: ComputedRef<RadioLabelPlacement | undefined>;
  block: ComputedRef<boolean>;
  beforeChange: ComputedRef<RadioBeforeChange | undefined>;
  selectValue: (itemValue: RadioValue) => void;
}

export const RADIO_GROUP_CONTEXT_KEY: InjectionKey<RadioGroupContext> = Symbol(
  'pl-radio-group',
);
