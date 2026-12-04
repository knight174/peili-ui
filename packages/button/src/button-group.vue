<script setup lang="ts">
import { computed, provide } from 'vue';
import {
  ButtonGroupProps,
  ButtonGroupSlots,
  defaultButtonGroupProps,
} from './props';
import { BUTTON_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlButtonGroup',
});

const props = withDefaults(
  defineProps<ButtonGroupProps>(),
  defaultButtonGroupProps(),
);

defineSlots<ButtonGroupSlots>();

provide(BUTTON_GROUP_CONTEXT_KEY, {
  variant: computed(() => props.variant),
  size: computed(() => props.size),
  disabled: computed(() => props.disabled),
});

const classes = computed(() => {
  const result = [`pl-button-group--${props.orientation}`];
  if (props.block) {
    result.push('pl-button-group--block');
  }
  return result;
});
</script>

<template>
  <div
    role="group"
    class="pl-button-group"
    :class="classes"
  >
    <slot />
  </div>
</template>
