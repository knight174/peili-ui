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
  defaultRadioGroupProps,
  RadioGroupEmits,
  RadioGroupProps,
  RadioGroupSlots,
  RadioValue,
} from './props';
import { RADIO_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlRadioGroup',
});

let radioGroupIdSeed = 0;

const props = withDefaults(
  defineProps<RadioGroupProps>(),
  defaultRadioGroupProps(),
);

const emit = defineEmits<RadioGroupEmits>();

defineSlots<RadioGroupSlots>();

const attrs = useAttrs();
const rootRef = ref<HTMLElement>();

function focusFirstControl() {
  const checked = rootRef.value?.querySelector<HTMLInputElement>('input:checked:not(:disabled)');
  const fallback = rootRef.value?.querySelector<HTMLInputElement>('input:not(:disabled)');
  (checked ?? fallback)?.focus();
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

radioGroupIdSeed += 1;
const fallbackName = `pl-radio-group-${radioGroupIdSeed}`;

const innerValue = ref<RadioValue | undefined>(props.defaultValue);

const isControlled = computed(() => props.modelValue !== undefined);

const selectedValue = computed<RadioValue | undefined>(() => (
  isControlled.value ? props.modelValue : innerValue.value
));

function selectValue(itemValue: RadioValue) {
  if (selectedValue.value === itemValue) {
    return;
  }
  if (!isControlled.value) {
    innerValue.value = itemValue;
  }
  emit('update:modelValue', itemValue);
  emit('change', itemValue);
  nextTick(() => {
    formField.onFieldChange();
  });
}

function onFocusout(e: FocusEvent) {
  const nextTarget = e.relatedTarget as Node | null;
  if (!nextTarget || !rootRef.value?.contains(nextTarget)) {
    formField.onFieldBlur();
  }
}

provide(RADIO_GROUP_CONTEXT_KEY, {
  selectedValue,
  name: computed(() => props.name ?? fallbackName),
  variant: computed(() => props.variant),
  size: resolvedSize,
  status: resolvedStatus,
  disabled: resolvedDisabled,
  readonly: resolvedReadonly,
  labelPlacement: computed(() => props.labelPlacement),
  block: computed(() => props.block),
  beforeChange: computed(() => props.beforeChange),
  selectValue,
});

const classes = computed(() => {
  const result = [`pl-radio-group--${props.orientation}`];
  if (props.block) {
    result.push('pl-radio-group--block');
  }
  return result;
});
</script>

<template>
  <div
    ref="rootRef"
    role="radiogroup"
    class="pl-radio-group"
    :class="classes"
    :aria-orientation="orientation"
    :aria-disabled="resolvedDisabled ? 'true' : undefined"
    :aria-invalid="resolvedAriaInvalid"
    :aria-labelledby="resolvedAriaLabelledby"
    :aria-describedby="resolvedAriaDescribedby"
    :aria-required="formField.required.value ? 'true' : undefined"
    @focusout="onFocusout"
  >
    <slot />
  </div>
</template>
