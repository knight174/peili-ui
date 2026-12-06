<script setup lang="ts">
import { computed, provide, ref } from 'vue';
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
  }
}

provide(CHECKBOX_GROUP_CONTEXT_KEY, {
  selectedValues,
  name: computed(() => props.name),
  variant: computed(() => props.variant),
  size: computed(() => props.size),
  status: computed(() => props.status),
  disabled: computed(() => props.disabled),
  readonly: computed(() => props.readonly),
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
    role="group"
    class="pl-checkbox-group"
    :class="classes"
    :aria-disabled="disabled ? 'true' : undefined"
    :aria-invalid="status === 'error' ? 'true' : undefined"
  >
    <slot />
  </div>
</template>
