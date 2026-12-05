<script setup lang="ts">
import { computed, provide } from 'vue';
import {
  defaultInputGroupProps,
  InputGroupProps,
  InputGroupSlots,
} from './props';
import { INPUT_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlInputGroup',
});

const props = withDefaults(
  defineProps<InputGroupProps>(),
  defaultInputGroupProps(),
);

defineSlots<InputGroupSlots>();

provide(INPUT_GROUP_CONTEXT_KEY, {
  variant: computed(() => props.variant),
  size: computed(() => props.size),
  status: computed(() => props.status),
  disabled: computed(() => props.disabled),
  readonly: computed(() => props.readonly),
});

const classes = computed(() => {
  const result = [`pl-input-group--${props.orientation}`];
  if (props.block) {
    result.push('pl-input-group--block');
  }
  return result;
});
</script>

<template>
  <div
    role="group"
    class="pl-input-group"
    :class="classes"
  >
    <slot />
  </div>
</template>
