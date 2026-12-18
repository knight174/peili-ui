import {
  computed,
  inject,
  onBeforeUnmount,
  type ComputedRef,
  type InjectionKey,
} from 'vue';

export type FormControlSize = 'xs' | 'small' | 'default' | 'large';
export type FormControlStatus = 'default' | 'error' | 'warning' | 'success';
export type FormFieldValidateState = '' | 'validating' | 'success' | 'error' | 'warning';

export interface FormControlHandle {
  focus: () => void;
}

export interface FormSharedContext {
  size: ComputedRef<FormControlSize | undefined>;
  disabled: ComputedRef<boolean | undefined>;
  readonly: ComputedRef<boolean | undefined>;
}

export interface FormItemSharedContext {
  inputId: ComputedRef<string>;
  labelId: ComputedRef<string>;
  describedbyId: ComputedRef<string | undefined>;
  status: ComputedRef<FormControlStatus | undefined>;
  validateState: ComputedRef<FormFieldValidateState>;
  size: ComputedRef<FormControlSize | undefined>;
  disabled: ComputedRef<boolean | undefined>;
  readonly: ComputedRef<boolean | undefined>;
  required: ComputedRef<boolean>;
  hasValidation: ComputedRef<boolean>;
  claimInputId: (token: symbol) => void;
  releaseInputId: (token: symbol) => void;
  isPrimaryControl: (token: symbol) => boolean;
  markGroupControl: (token: symbol) => void;
  unmarkGroupControl: (token: symbol) => void;
  registerControl: (handle: FormControlHandle) => void;
  unregisterControl: (handle: FormControlHandle) => void;
  onFieldInput: () => void;
  onFieldChange: () => void;
  onFieldBlur: () => void;
}

export const FORM_SHARED_CONTEXT_KEY: InjectionKey<FormSharedContext> = Symbol.for(
  'peili-ui:form-shared-context',
);

export const FORM_ITEM_SHARED_CONTEXT_KEY: InjectionKey<FormItemSharedContext> = Symbol.for(
  'peili-ui:form-item-shared-context',
);

export interface UseFormFieldOptions {
  /** 是否声明为主控件以自动绑定 PlFormItem 的 label[for] 对应的 id（分组内的子控件传 false） */
  claimId?: boolean | ComputedRef<boolean>;
  /**
   * 是否为分组容器（如 CheckboxGroup / RadioGroup / SwitchGroup）。
   * 为 true 时 label 不绑定 for，改由组通过 aria-labelledby 关联
   */
  isGroup?: boolean;
  /** 控件聚焦方法，供 PlForm scrollToError / scrollToField 聚焦首个错误字段 */
  focus?: () => void;
}

export function mergeAriaDescribedby(
  ...values: Array<string | undefined | null>
): string | undefined {
  const seen = new Set<string>();
  const result: string[] = [];
  values.forEach((raw) => {
    if (!raw) {
      return;
    }
    raw
      .split(/\s+/)
      .filter(Boolean)
      .forEach((id) => {
        if (!seen.has(id)) {
          seen.add(id);
          result.push(id);
        }
      });
  });
  return result.length > 0 ? result.join(' ') : undefined;
}

export function useFormField(options: UseFormFieldOptions = {}) {
  const form = inject(FORM_SHARED_CONTEXT_KEY, null);
  const formItem = inject(FORM_ITEM_SHARED_CONTEXT_KEY, null);
  const controlToken = Symbol('pl-form-control');

  const shouldClaimId = computed(() => {
    if (options.claimId === undefined) {
      return true;
    }
    return typeof options.claimId === 'boolean' ? options.claimId : options.claimId.value;
  });

  if (formItem && shouldClaimId.value) {
    formItem.claimInputId(controlToken);
  }
  if (formItem && options.isGroup) {
    formItem.markGroupControl(controlToken);
  }

  let registeredHandle: FormControlHandle | null = null;
  if (formItem && options.focus) {
    registeredHandle = { focus: options.focus };
    formItem.registerControl(registeredHandle);
  }

  onBeforeUnmount(() => {
    if (formItem) {
      formItem.releaseInputId(controlToken);
      if (options.isGroup) {
        formItem.unmarkGroupControl(controlToken);
      }
      if (registeredHandle) {
        formItem.unregisterControl(registeredHandle);
      }
    }
  });

  const size = computed<FormControlSize | undefined>(
    () => formItem?.size.value ?? form?.size.value,
  );
  const disabled = computed<boolean | undefined>(
    () => formItem?.disabled.value ?? form?.disabled.value,
  );
  const readonly = computed<boolean | undefined>(
    () => formItem?.readonly.value ?? form?.readonly.value,
  );
  const status = computed<FormControlStatus | undefined>(
    () => formItem?.status.value,
  );
  const inputId = computed<string | undefined>(() => {
    if (!formItem || !shouldClaimId.value) {
      return undefined;
    }
    return formItem.isPrimaryControl(controlToken) ? formItem.inputId.value : undefined;
  });
  const labelId = computed<string | undefined>(() => formItem?.labelId.value);
  const describedbyId = computed<string | undefined>(() => formItem?.describedbyId.value);
  const required = computed<boolean>(() => Boolean(formItem?.required.value));
  const hasValidation = computed<boolean>(() => Boolean(formItem?.hasValidation.value));

  return {
    form,
    formItem,
    size,
    disabled,
    readonly,
    status,
    inputId,
    labelId,
    describedbyId,
    required,
    hasValidation,
    onFieldInput: () => formItem?.onFieldInput(),
    onFieldChange: () => formItem?.onFieldChange(),
    onFieldBlur: () => formItem?.onFieldBlur(),
  };
}
