<script setup lang="ts">
import { computed, provide } from 'vue';
import { useFormField } from '@peili-ui/shared';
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

const formField = useFormField({ claimId: false });

provide(INPUT_GROUP_CONTEXT_KEY, {
  variant: computed(() => props.variant),
  size: computed(() => props.size ?? formField.size.value),
  status: computed(() => props.status ?? formField.status.value),
  disabled: computed(() => props.disabled ?? formField.disabled.value),
  readonly: computed(() => props.readonly ?? formField.readonly.value),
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
