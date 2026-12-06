import type { ComputedRef, InjectionKey } from 'vue';
import type { AlertAppearance, AlertSize, AlertVariant } from './props';

let alertIdSeed = 0;

export function nextAlertId(): string {
  alertIdSeed += 1;
  return `pl-alert-${alertIdSeed}`;
}

export interface AlertGroupContext {
  variant: ComputedRef<AlertVariant | undefined>;
  appearance: ComputedRef<AlertAppearance | undefined>;
  size: ComputedRef<AlertSize | undefined>;
  showIcon: ComputedRef<boolean | undefined>;
  bordered: ComputedRef<boolean | undefined>;
  banner: ComputedRef<boolean | undefined>;
  block: ComputedRef<boolean | undefined>;
  closable: ComputedRef<boolean | undefined>;
  closeLabel: ComputedRef<string | undefined>;
  closeOnEscape: ComputedRef<boolean | undefined>;
  disabled: ComputedRef<boolean | undefined>;
}

export const ALERT_GROUP_CONTEXT_KEY: InjectionKey<AlertGroupContext> = Symbol('pl-alert-group');
