import type { ComputedRef, InjectionKey } from 'vue';
import type {
  CheckboxLabelPlacement,
  CheckboxSize,
  CheckboxStatus,
  CheckboxValue,
  CheckboxVariant,
} from './props';

export interface CheckboxGroupContext {
  selectedValues: ComputedRef<CheckboxValue[]>;
  name: ComputedRef<string | undefined>;
  variant: ComputedRef<CheckboxVariant | undefined>;
  size: ComputedRef<CheckboxSize | undefined>;
  status: ComputedRef<CheckboxStatus | undefined>;
  disabled: ComputedRef<boolean | undefined>;
  readonly: ComputedRef<boolean | undefined>;
  labelPlacement: ComputedRef<CheckboxLabelPlacement | undefined>;
  block: ComputedRef<boolean>;
  min: ComputedRef<number | undefined>;
  max: ComputedRef<number | undefined>;
  toggleItem: (itemValue: CheckboxValue, checked: boolean) => void;
}

export const CHECKBOX_GROUP_CONTEXT_KEY: InjectionKey<CheckboxGroupContext> = Symbol(
  'pl-checkbox-group',
);
