<script setup lang="ts">
import { computed, inject } from 'vue';
import { InputAddonSlots, InputSize, InputVariant } from './props';
import { INPUT_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlInputAddon',
});

defineSlots<InputAddonSlots>();

const inputGroup = inject(INPUT_GROUP_CONTEXT_KEY, null);

const resolvedVariant = computed<InputVariant>(
  () => inputGroup?.variant.value ?? 'outline',
);
const resolvedSize = computed<InputSize>(
  () => inputGroup?.size.value ?? 'default',
);
const resolvedDisabled = computed<boolean>(
  () => inputGroup?.disabled.value ?? false,
);

const classes = computed(() => {
  const result: string[] = [];
  if (resolvedVariant.value !== 'outline') {
    result.push(`pl-input-addon--${resolvedVariant.value}`);
  }
  if (resolvedSize.value !== 'default') {
    result.push(`pl-input-addon--${resolvedSize.value}`);
  }
  if (resolvedDisabled.value) {
    result.push('pl-input-addon--disabled');
  }
  return result;
});
</script>

<template>
  <span class="pl-input-addon" :class="classes">
    <slot />
  </span>
</template>
