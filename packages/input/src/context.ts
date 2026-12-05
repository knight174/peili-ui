import type { ComputedRef, InjectionKey } from 'vue';
import type { InputSize, InputStatus, InputVariant } from './props';

export interface InputGroupContext {
  variant: ComputedRef<InputVariant | undefined>;
  size: ComputedRef<InputSize | undefined>;
  status: ComputedRef<InputStatus | undefined>;
  disabled: ComputedRef<boolean | undefined>;
  readonly: ComputedRef<boolean | undefined>;
}

export const INPUT_GROUP_CONTEXT_KEY: InjectionKey<InputGroupContext> = Symbol(
  'pl-input-group',
);
