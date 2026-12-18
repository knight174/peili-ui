<script setup lang="ts">
import {
  computed,
  onBeforeUnmount,
  provide,
  ref,
} from 'vue';
import { FORM_SHARED_CONTEXT_KEY } from '@peili-ui/shared';
import {
  FORM_INTERNAL_CONTEXT_KEY,
  type FormItemRegistration,
} from './context';
import {
  defaultFormProps,
  type FormEmits,
  type FormExpose,
  type FormLabelAlign,
  type FormPropPath,
  type FormProps,
  type FormSlots,
  type FormValidateErrors,
  type FormValidateResult,
} from './props';
import { normalizeArray, normalizePropPath } from './validator';

defineOptions({
  name: 'PlForm',
});

const props = withDefaults(
  defineProps<FormProps>(),
  defaultFormProps(),
);

const emit = defineEmits<FormEmits>();

defineSlots<FormSlots>();

const fields: FormItemRegistration[] = [];
const announcerText = ref('');
let announceTimer: number | undefined;
let announcedFieldUid: number | null = null;

const resolvedLabelAlign = computed<FormLabelAlign>(() => {
  if (props.labelAlign !== undefined) {
    return props.labelAlign;
  }
  return props.layout === 'horizontal' ? 'right' : 'left';
});

const resolvedValidateTriggers = computed(() => normalizeArray(props.validateTrigger));

const formStyle = computed(() => {
  if (props.labelWidth === undefined || props.labelWidth === '') {
    return undefined;
  }
  const width = typeof props.labelWidth === 'number'
    ? `${props.labelWidth}px`
    : props.labelWidth;
  return {
    '--pl-form-label-width': width,
  };
});

const classes = computed(() => {
  const result = [`pl-form--${props.layout}`];
  if (props.size !== 'default') {
    result.push(`pl-form--${props.size}`);
  }
  if (props.disabled) {
    result.push('pl-form--disabled');
  }
  if (props.labelWidth !== undefined && props.labelWidth !== '') {
    result.push('pl-form--has-label-width');
  }
  return result;
});

function addField(field: FormItemRegistration) {
  if (!fields.includes(field)) {
    fields.push(field);
  }
}

function removeField(field: FormItemRegistration) {
  const index = fields.indexOf(field);
  if (index >= 0) {
    fields.splice(index, 1);
  }
  if (announcedFieldUid === field.uid) {
    if (announceTimer !== undefined) {
      window.clearTimeout(announceTimer);
      announceTimer = undefined;
    }
    announcerText.value = '';
    announcedFieldUid = null;
  }
}

function emitValidate(prop: string, isValid: boolean, message: string) {
  emit('validate', prop, isValid, message);
}

function announceError(fieldUid: number, label: string, message: string) {
  if (!message) {
    return;
  }
  if (announceTimer !== undefined) {
    window.clearTimeout(announceTimer);
    announceTimer = undefined;
  }
  announcerText.value = '';
  announcedFieldUid = fieldUid;
  const text = label ? `${label}: ${message}` : message;
  // Delay slightly so screen readers finish announcing the next focused control first
  announceTimer = window.setTimeout(() => {
    announcerText.value = text;
    announceTimer = undefined;
  }, 150);
}

function clearAnnouncement(fieldUid: number) {
  if (announcedFieldUid !== fieldUid) {
    return;
  }
  if (announceTimer !== undefined) {
    window.clearTimeout(announceTimer);
    announceTimer = undefined;
  }
  announcerText.value = '';
  announcedFieldUid = null;
}

function sortFieldsByDomOrder(list: FormItemRegistration[]): FormItemRegistration[] {
  return [...list].sort((a, b) => {
    const elA = a.getElement();
    const elB = b.getElement();
    if (elA && elB && elA !== elB && typeof elA.compareDocumentPosition === 'function') {
      const pos = elA.compareDocumentPosition(elB);
      // eslint-disable-next-line no-bitwise
      if (pos & Node.DOCUMENT_POSITION_FOLLOWING) {
        return -1;
      }
      // eslint-disable-next-line no-bitwise
      if (pos & Node.DOCUMENT_POSITION_PRECEDING) {
        return 1;
      }
    }
    return a.uid - b.uid;
  });
}

function normalizeTargetPropSet(
  targetProps?: FormPropPath | FormPropPath[],
): Set<string> | null {
  if (targetProps === undefined) {
    return null;
  }
  if (!Array.isArray(targetProps)) {
    return new Set([normalizePropPath(targetProps)]);
  }
  if (targetProps.length === 0) {
    return new Set();
  }
  const hasNestedArray = targetProps.some((entry) => Array.isArray(entry));
  if (hasNestedArray) {
    return new Set((targetProps as FormPropPath[]).map((p) => normalizePropPath(p)));
  }
  const allStrings = targetProps.every((entry) => typeof entry === 'string');
  if (allStrings) {
    const joined = normalizePropPath(targetProps as FormPropPath);
    const exactJoinedMatch = fields.some((field) => field.prop.value === joined);
    if (!exactJoinedMatch) {
      return new Set((targetProps as string[]).map((p) => normalizePropPath(p)));
    }
  }
  return new Set([normalizePropPath(targetProps as FormPropPath)]);
}

function getTargetFields(targetProps?: FormPropPath | FormPropPath[]): FormItemRegistration[] {
  const ordered = sortFieldsByDomOrder(fields);
  const propSet = normalizeTargetPropSet(targetProps);
  if (!propSet) {
    return ordered;
  }
  return ordered.filter((field) => propSet.has(field.prop.value));
}

async function validate(
  targetProps?: FormPropPath | FormPropPath[],
): Promise<FormValidateResult> {
  const targets = getTargetFields(targetProps);
  const results = await Promise.all(
    targets.map(async (field) => ({
      field,
      result: await field.validate('submit', { announce: false }),
    })),
  );

  const errors: FormValidateErrors = {};
  const warnings: FormValidateErrors = {};
  let firstInvalidField: FormItemRegistration | null = null;

  results.forEach(({ field, result }) => {
    Object.keys(result.errors).forEach((key) => {
      if (!errors[key]) {
        errors[key] = [];
      }
      errors[key].push(...result.errors[key]);
    });
    Object.keys(result.warnings).forEach((key) => {
      if (!warnings[key]) {
        warnings[key] = [];
      }
      warnings[key].push(...result.warnings[key]);
    });
    if (!result.valid && !firstInvalidField) {
      firstInvalidField = field;
    }
  });

  const valid = Object.keys(errors).length === 0;

  if (!valid && props.scrollToError && firstInvalidField) {
    const target = firstInvalidField as FormItemRegistration;
    target.scrollIntoView();
    target.focus();
  }

  return {
    valid,
    errors,
    warnings,
  };
}

function validateField(
  targetProps: FormPropPath | FormPropPath[],
): Promise<FormValidateResult> {
  return validate(targetProps);
}

function resetFields(targetProps?: FormPropPath | FormPropPath[]) {
  const targets = getTargetFields(targetProps);
  targets.forEach((field) => {
    field.resetField();
  });
}

function clearValidate(targetProps?: FormPropPath | FormPropPath[]) {
  const targets = getTargetFields(targetProps);
  targets.forEach((field) => {
    field.clearValidate();
  });
}

function scrollToField(prop: FormPropPath) {
  const normalized = normalizePropPath(prop);
  const target = fields.find((field) => field.prop.value === normalized);
  if (target) {
    target.scrollIntoView();
    target.focus();
  }
}

async function onSubmit(event: Event) {
  event.preventDefault();
  const result = await validate();
  if (result.valid) {
    emit('submit', props.model, event);
  } else {
    emit('submit-error', result.errors, event);
  }
}

function onReset(event: Event) {
  event.preventDefault();
  resetFields();
  emit('reset', event);
}

provide(FORM_SHARED_CONTEXT_KEY, {
  size: computed(() => props.size),
  disabled: computed(() => props.disabled),
  readonly: computed(() => props.readonly),
});

provide(FORM_INTERNAL_CONTEXT_KEY, {
  model: computed(() => props.model),
  rules: computed(() => props.rules),
  layout: computed(() => props.layout),
  size: computed(() => props.size),
  labelWidth: computed(() => props.labelWidth),
  labelAlign: resolvedLabelAlign,
  colon: computed(() => props.colon),
  requiredMark: computed(() => props.requiredMark),
  optionalText: computed(() => props.optionalText),
  disabled: computed(() => props.disabled),
  readonly: computed(() => props.readonly),
  validateTrigger: resolvedValidateTriggers,
  showMessage: computed(() => props.showMessage),
  statusIcon: computed(() => props.statusIcon),
  validateOnRuleChange: computed(() => props.validateOnRuleChange),
  addField,
  removeField,
  emitValidate,
  announceError,
  clearAnnouncement,
});

onBeforeUnmount(() => {
  if (announceTimer !== undefined) {
    window.clearTimeout(announceTimer);
    announceTimer = undefined;
  }
});

defineExpose<FormExpose>({
  validate,
  validateField,
  resetFields,
  clearValidate,
  scrollToField,
});
</script>

<template>
  <form
    class="pl-form"
    :class="classes"
    :style="formStyle"
    :novalidate="novalidate"
    @submit="onSubmit"
    @reset="onReset"
  >
    <slot />
    <div
      class="pl-form__announcer"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {{ announcerText }}
    </div>
  </form>
</template>
