<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  defaultButtonProps,
  ButtonProps,
  ButtonEmits,
  ButtonSlots,
  ButtonExpose,
} from './props';

defineOptions({
  name: 'PlButton',
});

const props = withDefaults(
  defineProps<ButtonProps>(),
  defaultButtonProps(),
);

const emit = defineEmits<ButtonEmits>();

defineSlots<ButtonSlots>();

const buttonRef = ref<HTMLButtonElement>();

const classes = computed(() => {
  const result = [`pl-button--${props.variant}`];
  if (props.size !== 'default') {
    result.push(`pl-button--${props.size}`);
  }
  if (props.disabled) {
    result.push('pl-button--disabled');
  }
  if (props.loading) {
    result.push('pl-button--loading');
  }
  if (props.block) {
    result.push('pl-button--block');
  }
  if (props.icon) {
    result.push('pl-button--icon');
  }
  return result;
});

function onClick(e: MouseEvent) {
  if (props.disabled || props.loading) {
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  emit('click', e);
}

function focus() {
  buttonRef.value?.focus();
}

function blur() {
  buttonRef.value?.blur();
}

defineExpose<ButtonExpose>({
  focus,
  blur,
});
</script>

<template>
  <button
    ref="buttonRef"
    :type="type"
    class="pl-button"
    :class="classes"
    :disabled="disabled"
    :aria-disabled="loading && !disabled ? 'true' : undefined"
    :aria-busy="loading || undefined"
    @click="onClick"
  >
    <span v-if="loading" class="pl-button__loading" aria-hidden="true">
      <slot name="loading">
        <svg class="pl-button__spinner" viewBox="0 0 16 16" fill="none">
          <circle
            class="pl-button__spinner-track"
            cx="8"
            cy="8"
            r="6"
            stroke="currentColor"
            stroke-width="2"
          />
          <path
            class="pl-button__spinner-arc"
            d="M14 8a6 6 0 0 0-6-6"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
      </slot>
    </span>
    <span v-else-if="$slots.prefix" class="pl-button__prefix">
      <slot name="prefix" />
    </span>
    <template v-if="!(icon && loading)">
      <slot />
    </template>
    <span v-if="$slots.suffix && !(icon && loading)" class="pl-button__suffix">
      <slot name="suffix" />
    </span>
  </button>
</template>
