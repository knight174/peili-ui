<script setup lang="ts">
import { computed, provide, ref } from 'vue';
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
}

provide(RADIO_GROUP_CONTEXT_KEY, {
  selectedValue,
  name: computed(() => props.name ?? fallbackName),
  variant: computed(() => props.variant),
  size: computed(() => props.size),
  status: computed(() => props.status),
  disabled: computed(() => props.disabled),
  readonly: computed(() => props.readonly),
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
    role="radiogroup"
    class="pl-radio-group"
    :class="classes"
    :aria-orientation="orientation"
    :aria-disabled="disabled ? 'true' : undefined"
    :aria-invalid="status === 'error' ? 'true' : undefined"
  >
    <slot />
  </div>
</template>
