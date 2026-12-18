import type { ComputedRef, InjectionKey } from 'vue';
import type {
  FormLabelAlign,
  FormLayout,
  FormRequiredMark,
  FormRules,
  FormSize,
  FormValidateResult,
  FormValidateTrigger,
} from './props';

let formUidSeed = 0;
let formItemUidSeed = 0;

export function nextFormUid(): number {
  formUidSeed += 1;
  return formUidSeed;
}

export function nextFormItemUid(): number {
  formItemUidSeed += 1;
  return formItemUidSeed;
}

export interface FormItemRegistration {
  uid: number;
  prop: ComputedRef<string>;
  getElement: () => HTMLElement | undefined;
  validate: (
    trigger?: FormValidateTrigger,
    options?: { announce?: boolean },
  ) => Promise<FormValidateResult>;
  resetField: () => void;
  clearValidate: () => void;
  focus: () => void;
  scrollIntoView: () => void;
}

export interface FormInternalContext {
  model: ComputedRef<Record<string, any> | undefined>;
  rules: ComputedRef<FormRules | undefined>;
  layout: ComputedRef<FormLayout>;
  size: ComputedRef<FormSize>;
  labelWidth: ComputedRef<string | number | undefined>;
  labelAlign: ComputedRef<FormLabelAlign>;
  colon: ComputedRef<boolean>;
  requiredMark: ComputedRef<FormRequiredMark>;
  optionalText: ComputedRef<string>;
  disabled: ComputedRef<boolean>;
  readonly: ComputedRef<boolean>;
  validateTrigger: ComputedRef<FormValidateTrigger[]>;
  showMessage: ComputedRef<boolean>;
  statusIcon: ComputedRef<boolean>;
  validateOnRuleChange: ComputedRef<boolean>;
  addField: (field: FormItemRegistration) => void;
  removeField: (field: FormItemRegistration) => void;
  emitValidate: (prop: string, isValid: boolean, message: string) => void;
  announceError: (fieldUid: number, label: string, message: string) => void;
  clearAnnouncement: (fieldUid: number) => void;
}

export const FORM_INTERNAL_CONTEXT_KEY: InjectionKey<FormInternalContext> = Symbol(
  'PlFormInternalContext',
);
