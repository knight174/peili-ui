import type { ComputedRef, InjectionKey } from 'vue';
import type { IconSizeValue, IconVariant } from './props';

export interface IconGroupContext {
  variant: ComputedRef<IconVariant | undefined>;
  size: ComputedRef<IconSizeValue | undefined>;
  color: ComputedRef<string | undefined>;
  strokeWidth: ComputedRef<number | string | undefined>;
  disabled: ComputedRef<boolean | undefined>;
}

export const ICON_GROUP_CONTEXT_KEY: InjectionKey<IconGroupContext> = Symbol('PlIconGroupContext');
