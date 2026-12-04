import type { ComputedRef, InjectionKey } from 'vue';
import type { ButtonSize, ButtonVariant } from './props';

export interface ButtonGroupContext {
  variant: ComputedRef<ButtonVariant | undefined>;
  size: ComputedRef<ButtonSize | undefined>;
  disabled: ComputedRef<boolean | undefined>;
}

export const BUTTON_GROUP_CONTEXT_KEY: InjectionKey<ButtonGroupContext> = Symbol(
  'pl-button-group',
);
