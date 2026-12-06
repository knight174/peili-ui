import type { ComputedRef, InjectionKey } from 'vue';
import type { CardShadow, CardSize, CardVariant } from './props';

export interface CardGroupContext {
  variant: ComputedRef<CardVariant | undefined>;
  size: ComputedRef<CardSize | undefined>;
  shadow: ComputedRef<CardShadow | undefined>;
  bordered: ComputedRef<boolean | undefined>;
  hoverable: ComputedRef<boolean | undefined>;
  divided: ComputedRef<boolean | undefined>;
  disabled: ComputedRef<boolean | undefined>;
}

export const CARD_GROUP_CONTEXT_KEY: InjectionKey<CardGroupContext> = Symbol('pl-card-group');
