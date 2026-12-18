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
  defaultSwitchGroupProps,
  SwitchGroupEmits,
  SwitchGroupProps,
  SwitchGroupSlots,
  SwitchValue,
} from './props';
import { SWITCH_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlSwitchGroup',
});

const props = withDefaults(
  defineProps<SwitchGroupProps>(),
  defaultSwitchGroupProps(),
);

const emit = defineEmits<SwitchGroupEmits>();

defineSlots<SwitchGroupSlots>();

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

function toggleItem(itemValue: SwitchValue, checked: boolean) {
  if (props.modelValue === undefined) {
    return;
  }
  const current = props.modelValue;
  const exists = current.includes(itemValue);
  let next: SwitchValue[];
  if (checked && !exists) {
    next = [...current, itemValue];
  } else if (!checked && exists) {
    next = current.filter((item) => item !== itemValue);
  } else {
    return;
  }
  emit('update:modelValue', next);
  emit('change', next);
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

provide(SWITCH_GROUP_CONTEXT_KEY, {
  modelValue: computed(() => props.modelValue),
  variant: computed(() => props.variant),
  size: resolvedSize,
  status: resolvedStatus,
  disabled: resolvedDisabled,
  readonly: resolvedReadonly,
  labelPlacement: computed(() => props.labelPlacement),
  block: computed(() => props.block),
  toggleItem,
});

const classes = computed(() => {
  const result = [`pl-switch-group--${props.orientation}`];
  if (props.block) {
    result.push('pl-switch-group--block');
  }
  return result;
});
</script>

<template>
  <div
    ref="rootRef"
    role="group"
    class="pl-switch-group"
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
