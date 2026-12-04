<script setup lang="ts">
import { ComponentPublicInstance, computed, ref } from 'vue';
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

const buttonRef = ref<HTMLElement | ComponentPublicInstance | null>(null);

const tag = computed(() => props.as ?? (props.href ? 'a' : 'button'));
const isNativeButton = computed(() => tag.value === 'button');
const isAnchor = computed(() => tag.value === 'a');

const componentAttrs = computed(() => {
  const attrs: { [key: string]: unknown } = {};

  if (isNativeButton.value) {
    attrs.type = props.type;
    if (props.disabled) {
      attrs.disabled = true;
    } else if (props.loading) {
      attrs['aria-disabled'] = 'true';
    }
  } else {
    if (props.href !== undefined && !props.disabled) {
      attrs.href = props.href;
    }
    if (props.target !== undefined) {
      attrs.target = props.target;
    }
    if (props.rel !== undefined) {
      attrs.rel = props.rel;
    } else if (props.target === '_blank') {
      attrs.rel = 'noopener noreferrer';
    }
    if (isAnchor.value && props.disabled) {
      attrs.role = 'link';
    }
    if (!isAnchor.value && props.disabled) {
      attrs.tabindex = -1;
    }
    if (props.disabled || props.loading) {
      attrs['aria-disabled'] = 'true';
    }
  }

  if (props.loading) {
    attrs['aria-busy'] = 'true';
  }

  return attrs;
});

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

function getElement(): HTMLElement | undefined {
  const el = buttonRef.value;
  if (!el) {
    return undefined;
  }
  if (el instanceof HTMLElement) {
    return el;
  }
  if ('$el' in el && el.$el instanceof HTMLElement) {
    return el.$el;
  }
  return undefined;
}

function focus() {
  getElement()?.focus();
}

function blur() {
  getElement()?.blur();
}

defineExpose<ButtonExpose>({
  focus,
  blur,
});
</script>

<template>
  <component
    :is="tag"
    ref="buttonRef"
    v-bind="componentAttrs"
    class="pl-button"
    :class="classes"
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
  </component>
</template>
