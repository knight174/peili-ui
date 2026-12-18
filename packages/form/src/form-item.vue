<script setup lang="ts">
import {
  computed,
  inject,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  readonly as vueReadonly,
  ref,
  watch,
} from 'vue';
import { PlIcon } from '@peili-ui/icon';
import {
  FORM_ITEM_SHARED_CONTEXT_KEY,
  type FormControlHandle,
  type FormControlStatus,
} from '@peili-ui/shared';
import {
  FORM_INTERNAL_CONTEXT_KEY,
  nextFormItemUid,
  type FormItemRegistration,
} from './context';
import {
  defaultFormItemProps,
  type FormItemDefaultSlotScope,
  type FormItemExpose,
  type FormItemProps,
  type FormItemSlots,
  type FormLabelAlign,
  type FormRequiredMark,
  type FormRule,
  type FormSize,
  type FormValidateErrors,
  type FormValidateResult,
  type FormValidateState,
  type FormValidateStatus,
  type FormValidateTrigger,
} from './props';
import {
  cloneFieldValue,
  getPathValue,
  normalizeArray,
  normalizePropPath,
  ruleExplicitlyTriggersOn,
  ruleMatchesTrigger,
  runFieldRules,
  setPathValue,
} from './validator';

defineOptions({
  name: 'PlFormItem',
});

const props = withDefaults(
  defineProps<FormItemProps>(),
  defaultFormItemProps(),
);

const slots = defineSlots<FormItemSlots>();

const form = inject(FORM_INTERNAL_CONTEXT_KEY, null);

const uid = nextFormItemUid();
const inputId = computed(() => props.for || `pl-form-item-control-${uid}`);
const labelId = computed(() => `pl-form-item-label-${uid}`);
const helpId = `pl-form-item-help-${uid}`;
const errorId = `pl-form-item-error-${uid}`;

const rootRef = ref<HTMLElement>();
const primaryControlToken = ref<symbol | null>(null);
const groupControlToken = ref<symbol | null>(null);
const controls: FormControlHandle[] = [];

const innerValidateState = ref<FormValidateState>('');
const innerValidateMessage = ref('');
let validateSeq = 0;
let isResetting = false;
let initialValue: unknown;
let hasInitialSnapshot = false;

const propPath = computed(() => normalizePropPath(props.prop));

const resolvedSize = computed<FormSize>(
  () => props.size ?? form?.size.value ?? 'default',
);
const resolvedDisabled = computed<boolean>(
  () => props.disabled ?? form?.disabled.value ?? false,
);
const resolvedReadonly = computed<boolean>(
  () => props.readonly ?? form?.readonly.value ?? false,
);
const resolvedLabelAlign = computed<FormLabelAlign>(
  () => props.labelAlign ?? form?.labelAlign.value ?? 'left',
);
const resolvedColon = computed<boolean>(
  () => props.colon ?? form?.colon.value ?? false,
);
const resolvedRequiredMark = computed<FormRequiredMark>(
  () => props.requiredMark ?? form?.requiredMark.value ?? true,
);
const resolvedOptionalText = computed<string>(
  () => form?.optionalText.value ?? '选填',
);
const resolvedShowMessage = computed<boolean>(
  () => props.showMessage ?? form?.showMessage.value ?? true,
);
const resolvedStatusIcon = computed<boolean>(
  () => props.statusIcon ?? form?.statusIcon.value ?? false,
);
const resolvedLabelWidth = computed<string | undefined>(() => {
  const raw = props.labelWidth ?? form?.labelWidth.value;
  if (raw === undefined || raw === '') {
    return undefined;
  }
  return typeof raw === 'number' ? `${raw}px` : raw;
});
const resolvedDefaultTriggers = computed<FormValidateTrigger[]>(() => {
  if (props.validateTrigger !== undefined) {
    return normalizeArray(props.validateTrigger);
  }
  return form?.validateTrigger.value ?? ['change', 'blur'];
});

const mergedRules = computed<FormRule[]>(() => {
  const list: FormRule[] = [];
  if (form?.rules.value && propPath.value) {
    const formRules = form.rules.value[propPath.value];
    if (formRules) {
      list.push(...normalizeArray(formRules));
    }
  }
  if (props.rules) {
    list.push(...normalizeArray(props.rules));
  }
  if (props.required === true && !list.some((r) => Boolean(r.required))) {
    list.unshift({ required: true });
  }
  return list;
});

const isRequired = computed<boolean>(
  () => props.required === true || mergedRules.value.some((r) => Boolean(r.required)),
);

const hasValidation = computed<boolean>(
  () => (
    mergedRules.value.length > 0
    || props.error !== undefined
    || props.validateStatus !== undefined
  ),
);

const effectiveValidateState = computed<FormValidateState>(() => {
  if (props.error !== undefined && props.error !== '') {
    return 'error';
  }
  if (props.validateStatus !== undefined) {
    return props.validateStatus;
  }
  return innerValidateState.value;
});

const effectiveValidateMessage = computed<string>(() => {
  if (props.error !== undefined && props.error !== '') {
    return props.error;
  }
  return innerValidateMessage.value;
});

const controlStatus = computed<FormControlStatus | undefined>(() => {
  switch (effectiveValidateState.value) {
    case 'error':
      return 'error';
    case 'warning':
      return 'warning';
    case 'success':
      return props.validateStatus === 'success' ? 'success' : undefined;
    default:
      return undefined;
  }
});

const resolvedStatus = computed<FormValidateStatus>(
  () => controlStatus.value ?? 'default',
);

const hasLabel = computed<boolean>(
  () => Boolean(props.label) || Boolean(slots.label),
);

const resolvedFor = computed<string | undefined>(() => {
  if (props.for) {
    return props.for;
  }
  if (groupControlToken.value !== null) {
    return undefined;
  }
  return inputId.value;
});

const hasHelp = computed<boolean>(
  () => Boolean(props.help) || Boolean(slots.help),
);

const hasExtra = computed<boolean>(
  () => Boolean(props.extra) || Boolean(slots.extra),
);

const isFeedbackVisible = computed<boolean>(() => {
  if (!resolvedShowMessage.value) {
    return false;
  }
  const state = effectiveValidateState.value;
  if (state === 'error' || state === 'warning') {
    return Boolean(effectiveValidateMessage.value) || Boolean(slots.error);
  }
  if (state === 'validating') {
    return Boolean(effectiveValidateMessage.value);
  }
  return false;
});

// Link the error message in aria-describedby ONLY while the error/warning is actually visible
const describedbyId = computed<string | undefined>(() => {
  const ids: string[] = [];
  if (hasHelp.value) {
    ids.push(helpId);
  }
  if (
    isFeedbackVisible.value
    && (effectiveValidateState.value === 'error' || effectiveValidateState.value === 'warning')
  ) {
    ids.push(errorId);
  }
  return ids.length > 0 ? ids.join(' ') : undefined;
});

const showRequiredAsterisk = computed<boolean>(
  () => isRequired.value && resolvedRequiredMark.value === true,
);

const showOptionalMark = computed<boolean>(
  () => !isRequired.value && resolvedRequiredMark.value === 'optional',
);

const feedbackIconName = computed<string | undefined>(() => {
  if (!resolvedStatusIcon.value) {
    return undefined;
  }
  switch (effectiveValidateState.value) {
    case 'error':
      return 'error';
    case 'warning':
      return 'warning';
    case 'success':
      return 'success';
    default:
      return undefined;
  }
});

const labelStyle = computed(() => {
  if (!resolvedLabelWidth.value || form?.layout.value !== 'horizontal') {
    return undefined;
  }
  return {
    '--pl-form-label-width': resolvedLabelWidth.value,
  };
});

const classes = computed(() => {
  const result: string[] = [];
  if (resolvedSize.value !== 'default') {
    result.push(`pl-form-item--${resolvedSize.value}`);
  }
  if (effectiveValidateState.value) {
    result.push(`pl-form-item--${effectiveValidateState.value}`);
  }
  if (isRequired.value) {
    result.push('pl-form-item--required');
  }
  if (resolvedLabelAlign.value === 'right') {
    result.push('pl-form-item--label-right');
  }
  if (resolvedColon.value) {
    result.push('pl-form-item--colon');
  }
  if (!hasLabel.value) {
    result.push('pl-form-item--no-label');
  }
  if (props.labelWidth !== undefined && props.labelWidth !== '') {
    result.push('pl-form-item--has-label-width');
  }
  if (resolvedDisabled.value) {
    result.push('pl-form-item--disabled');
  }
  return result;
});

const slotScope = computed<FormItemDefaultSlotScope>(() => ({
  validateState: effectiveValidateState.value,
  validateMessage: effectiveValidateMessage.value,
  status: resolvedStatus.value,
  disabled: resolvedDisabled.value,
  readonly: resolvedReadonly.value,
  size: resolvedSize.value,
}));

function claimInputId(token: symbol) {
  if (primaryControlToken.value === null) {
    primaryControlToken.value = token;
  }
}

function releaseInputId(token: symbol) {
  if (primaryControlToken.value === token) {
    primaryControlToken.value = null;
  }
}

function isPrimaryControl(token: symbol): boolean {
  return primaryControlToken.value === token;
}

function markGroupControl(token: symbol) {
  if (groupControlToken.value === null) {
    groupControlToken.value = token;
  }
}

function unmarkGroupControl(token: symbol) {
  if (groupControlToken.value === token) {
    groupControlToken.value = null;
  }
}

function registerControl(handle: FormControlHandle) {
  if (!controls.includes(handle)) {
    controls.push(handle);
  }
}

function unregisterControl(handle: FormControlHandle) {
  const idx = controls.indexOf(handle);
  if (idx >= 0) {
    controls.splice(idx, 1);
  }
}

function focus() {
  if (controls.length > 0) {
    controls[0].focus();
    return;
  }
  const fallback = rootRef.value?.querySelector<HTMLElement>(
    'input:not(:disabled), textarea:not(:disabled), select:not(:disabled), button:not(:disabled), [tabindex]:not([tabindex="-1"])',
  );
  fallback?.focus();
}

function scrollIntoView() {
  rootRef.value?.scrollIntoView?.({
    behavior: 'smooth',
    block: 'nearest',
  });
}

function clearValidate() {
  validateSeq += 1;
  innerValidateState.value = '';
  innerValidateMessage.value = '';
  form?.clearAnnouncement(uid);
}

async function validate(
  trigger?: FormValidateTrigger,
  options: { announce?: boolean } = {},
): Promise<FormValidateResult> {
  const fieldProp = propPath.value;
  const rules = mergedRules.value.filter((rule) => (
    ruleMatchesTrigger(rule, trigger, resolvedDefaultTriggers.value)
  ));

  if (rules.length === 0) {
    // Still honor externally controlled error prop if present
    if (props.error !== undefined && props.error !== '') {
      const errors: FormValidateErrors = {
        [fieldProp || `field-${uid}`]: [{ prop: fieldProp, message: props.error, rule: {} }],
      };
      return { valid: false, errors, warnings: {} };
    }
    return { valid: true, errors: {}, warnings: {} };
  }

  const seq = ++validateSeq;
  const value = getPathValue(form?.model.value, props.prop);
  const model = form?.model.value ?? {};

  innerValidateState.value = 'validating';
  innerValidateMessage.value = '';

  const { errors, warnings } = await runFieldRules(
    rules,
    value,
    model,
    fieldProp,
    props.label,
  );

  // Discard stale async validation results
  if (seq !== validateSeq) {
    const latestState = innerValidateState.value as FormValidateState;
    return {
      valid: latestState !== 'error',
      errors: {},
      warnings: {},
    };
  }

  const key = fieldProp || `field-${uid}`;

  if (errors.length > 0) {
    innerValidateState.value = 'error';
    innerValidateMessage.value = errors[0].message;
    form?.emitValidate(fieldProp, false, errors[0].message);
    if (options.announce) {
      form?.announceError(uid, props.label, errors[0].message);
    }
    return {
      valid: false,
      errors: { [key]: errors },
      warnings: warnings.length > 0 ? { [key]: warnings } : {},
    };
  }

  if (warnings.length > 0) {
    innerValidateState.value = 'warning';
    innerValidateMessage.value = warnings[0].message;
    form?.emitValidate(fieldProp, true, warnings[0].message);
    if (options.announce) {
      form?.announceError(uid, props.label, warnings[0].message);
    }
    return {
      valid: true,
      errors: {},
      warnings: { [key]: warnings },
    };
  }

  innerValidateState.value = 'success';
  innerValidateMessage.value = '';
  form?.clearAnnouncement(uid);
  form?.emitValidate(fieldProp, true, '');

  return {
    valid: true,
    errors: {},
    warnings: {},
  };
}

function resetField() {
  isResetting = true;
  if (form?.model.value && props.prop !== undefined && hasInitialSnapshot) {
    setPathValue(form.model.value, props.prop, cloneFieldValue(initialValue));
  }
  clearValidate();
  nextTick(() => {
    isResetting = false;
  });
}

function onFieldInput() {
  if (isResetting) {
    return;
  }
  const hasActiveFeedback = (
    innerValidateState.value === 'error'
    || innerValidateState.value === 'warning'
  );
  if (hasActiveFeedback) {
    validate(undefined, { announce: false });
    return;
  }
  const hasExplicitChangeRule = mergedRules.value.some((rule) => (
    ruleExplicitlyTriggersOn(rule, 'change')
  ));
  if (hasExplicitChangeRule) {
    validate('change', { announce: false });
  }
}

function onFieldChange() {
  if (isResetting) {
    return;
  }
  const hasChangeRule = mergedRules.value.some((rule) => (
    ruleMatchesTrigger(rule, 'change', resolvedDefaultTriggers.value)
  ));
  if (hasChangeRule) {
    validate('change', { announce: true });
  }
}

function onFieldBlur() {
  if (isResetting) {
    return;
  }
  const hasBlurRule = mergedRules.value.some((rule) => (
    ruleMatchesTrigger(rule, 'blur', resolvedDefaultTriggers.value)
  ));
  if (hasBlurRule) {
    validate('blur', { announce: true });
  }
}

watch(
  mergedRules,
  () => {
    if (
      form?.validateOnRuleChange.value
      && innerValidateState.value !== ''
      && !isResetting
    ) {
      validate(undefined, { announce: false });
    }
  },
  { deep: true },
);

const registration: FormItemRegistration = {
  uid,
  prop: propPath,
  getElement: () => rootRef.value,
  validate,
  resetField,
  clearValidate,
  focus,
  scrollIntoView,
};

onMounted(() => {
  if (form?.model.value && props.prop !== undefined) {
    initialValue = cloneFieldValue(getPathValue(form.model.value, props.prop));
    hasInitialSnapshot = true;
  }
  form?.addField(registration);
});

onBeforeUnmount(() => {
  form?.removeField(registration);
});

provide(FORM_ITEM_SHARED_CONTEXT_KEY, {
  inputId,
  labelId,
  describedbyId,
  status: controlStatus,
  validateState: effectiveValidateState,
  size: computed(() => props.size ?? form?.size.value),
  disabled: computed(() => props.disabled ?? form?.disabled.value),
  readonly: computed(() => props.readonly ?? form?.readonly.value),
  required: isRequired,
  hasValidation,
  claimInputId,
  releaseInputId,
  isPrimaryControl,
  markGroupControl,
  unmarkGroupControl,
  registerControl,
  unregisterControl,
  onFieldInput,
  onFieldChange,
  onFieldBlur,
});

defineExpose<FormItemExpose>({
  validate: (trigger?: FormValidateTrigger) => validate(trigger, { announce: false }),
  resetField,
  clearValidate,
  focus,
  scrollIntoView,
  validateState: vueReadonly(effectiveValidateState),
  validateMessage: vueReadonly(effectiveValidateMessage),
});
</script>

<template>
  <div
    ref="rootRef"
    class="pl-form-item"
    :class="classes"
    :style="labelStyle"
  >
    <div v-if="hasLabel" class="pl-form-item__label-wrap">
      <label
        :id="labelId"
        :for="resolvedFor"
        class="pl-form-item__label"
      >
        <span
          v-if="showRequiredAsterisk"
          class="pl-form-item__required-mark"
          aria-hidden="true"
        >
          *
        </span>
        <span class="pl-form-item__label-text">
          <slot name="label" :label="label" :required="isRequired">
            {{ label }}
          </slot>
        </span>
        <span
          v-if="showOptionalMark"
          class="pl-form-item__optional-mark"
        >
          ({{ resolvedOptionalText }})
        </span>
        <span
          v-if="resolvedColon"
          class="pl-form-item__colon"
          aria-hidden="true"
        >
          :
        </span>
      </label>
    </div>

    <div class="pl-form-item__content">
      <div class="pl-form-item__control">
        <slot v-bind="slotScope" />
      </div>

      <div
        v-if="hasHelp"
        :id="helpId"
        class="pl-form-item__help"
      >
        <slot name="help">
          {{ help }}
        </slot>
      </div>

      <Transition name="pl-form-message">
        <div
          v-if="isFeedbackVisible"
          :id="errorId"
          class="pl-form-item__message"
          :class="`pl-form-item__message--${effectiveValidateState}`"
        >
          <slot
            name="error"
            :error="effectiveValidateMessage"
            :validate-state="effectiveValidateState"
          >
            <PlIcon
              v-if="effectiveValidateState === 'validating'"
              loading
              class="pl-form-item__message-icon"
              aria-hidden="true"
            />
            <PlIcon
              v-else-if="feedbackIconName"
              :name="feedbackIconName"
              class="pl-form-item__message-icon"
              aria-hidden="true"
            />
            <span class="pl-form-item__message-text">
              {{ effectiveValidateMessage }}
            </span>
          </slot>
        </div>
      </Transition>

      <div
        v-if="hasExtra"
        class="pl-form-item__extra"
      >
        <slot name="extra">
          {{ extra }}
        </slot>
      </div>
    </div>
  </div>
</template>
