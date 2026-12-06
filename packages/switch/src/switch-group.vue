<script setup lang="ts">
import { computed, provide } from 'vue';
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
}

provide(SWITCH_GROUP_CONTEXT_KEY, {
  modelValue: computed(() => props.modelValue),
  variant: computed(() => props.variant),
  size: computed(() => props.size),
  status: computed(() => props.status),
  disabled: computed(() => props.disabled),
  readonly: computed(() => props.readonly),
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
    role="group"
    class="pl-switch-group"
    :class="classes"
  >
    <slot />
  </div>
</template>
