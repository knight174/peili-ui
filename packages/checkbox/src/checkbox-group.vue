<script setup lang="ts">
import {
  computed,
  nextTick,
  provide,
  ref,
  useAttrs,
} from 'vue';
import { mergeAriaDescribedby, useFormField } from '@peili-ui/shared';
import {
  CheckboxGroupEmits,
  CheckboxGroupProps,
  CheckboxGroupSlots,
  CheckboxValue,
  defaultCheckboxGroupProps,
} from './props';
import { CHECKBOX_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlCheckboxGroup',
});

const props = withDefaults(
  defineProps<CheckboxGroupProps>(),
  defaultCheckboxGroupProps(),
);

const emit = defineEmits<CheckboxGroupEmits>();

defineSlots<CheckboxGroupSlots>();

const attrs = useAttrs();
const rootRef = ref<HTMLElement>();

function focusFirstControl() {
  rootRef.value?.querySelector<HTMLInputElement>('input:not(:disabled)')?.focus();
}

const formField = useFormField({
  claimId: false,
  isGroup: true,
  focus: focusFirstControl,
});

const resolvedSize = computed(() => props.size ?? formField.size.value);
const resolvedStatus = computed(() => props.status ?? formField.status.value);
const resolvedDisabled = computed(() => props.disabled ?? formField.disabled.value);
const resolvedReadonly = computed(() => props.readonly ?? formField.readonly.value);

const resolvedAriaLabelledby = computed<string | undefined>(() => (
  (attrs['aria-labelledby'] ?? attrs.ariaLabelledby) as string | undefined
) ?? (attrs['aria-label'] === undefined ? formField.labelId.value : undefined));

const resolvedAriaDescribedby = computed<string | undefined>(() => mergeAriaDescribedby(
  (attrs['aria-describedby'] ?? attrs.ariaDescribedby) as string | undefined,
  formField.describedbyId.value,
));

const resolvedAriaInvalid = computed(() => {
  if (resolvedStatus.value === 'error') {
    return 'true';
  }
  if (formField.hasValidation.value) {
    return 'false';
  }
  return undefined;
});

const innerValue = ref<CheckboxValue[]>([...(props.defaultValue ?? [])]);

const isControlled = computed(() => props.modelValue !== undefined);

const selectedValues = computed<CheckboxValue[]>(() => (
  isControlled.value
    ? (props.modelValue as CheckboxValue[])
    : innerValue.value
));

function toggleItem(itemValue: CheckboxValue, checked: boolean) {
  const current = selectedValues.value;
  const exists = current.includes(itemValue);

  if (checked && !exists) {
    if (props.max !== undefined && current.length >= props.max) {
      return;
    }
    const next = [...current, itemValue];
    if (!isControlled.value) {
      innerValue.value = next;
    }
    emit('update:modelValue', next);
    emit('change', next);
    nextTick(() => {
      formField.onFieldChange();
    });
    return;
  }

  if (!checked && exists) {
    if (props.min !== undefined && current.length <= props.min) {
      return;
    }
    const next = current.filter((item) => item !== itemValue);
    if (!isControlled.value) {
      innerValue.value = next;
    }
    emit('update:modelValue', next);
    emit('change', next);
    nextTick(() => {
      formField.onFieldChange();
    });
  }
}

function onFocusout(e: FocusEvent) {
  const nextTarget = e.relatedTarget as Node | null;
  if (!nextTarget || !rootRef.value?.contains(nextTarget)) {
    formField.onFieldBlur();
  }
}

provide(CHECKBOX_GROUP_CONTEXT_KEY, {
  selectedValues,
  name: computed(() => props.name),
  variant: computed(() => props.variant),
  size: resolvedSize,
  status: resolvedStatus,
  disabled: resolvedDisabled,
  readonly: resolvedReadonly,
  labelPlacement: computed(() => props.labelPlacement),
  block: computed(() => props.block),
  min: computed(() => props.min),
  max: computed(() => props.max),
  toggleItem,
});

const classes = computed(() => {
  const result = [`pl-checkbox-group--${props.orientation}`];
  if (props.block) {
    result.push('pl-checkbox-group--block');
  }
  return result;
});
</script>

<template>
  <div
    ref="rootRef"
    role="group"
    class="pl-checkbox-group"
    :class="classes"
    :aria-disabled="resolvedDisabled ? 'true' : undefined"
    :aria-invalid="resolvedAriaInvalid"
    :aria-labelledby="resolvedAriaLabelledby"
    :aria-describedby="resolvedAriaDescribedby"
    @focusout="onFocusout"
  >
    <slot />
  </div>
</template>
