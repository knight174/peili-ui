<script setup lang="ts">
import { computed, provide } from 'vue';
import {
  defaultIconGroupProps,
  IconGroupProps,
  IconGroupSlots,
} from './props';
import { ICON_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlIconGroup',
});

const PRESET_GAPS = new Set(['xs', 'small', 'default', 'large']);

const props = withDefaults(defineProps<IconGroupProps>(), defaultIconGroupProps());

defineSlots<IconGroupSlots>();

provide(ICON_GROUP_CONTEXT_KEY, {
  variant: computed(() => props.variant),
  size: computed(() => props.size),
  color: computed(() => props.color),
  strokeWidth: computed(() => props.strokeWidth),
  disabled: computed(() => props.disabled),
});

const isPresetGap = computed(() => typeof props.gap === 'string' && PRESET_GAPS.has(props.gap));

const classes = computed(() => {
  const result = [`pl-icon-group--${props.orientation}`];
  if (isPresetGap.value && props.gap !== 'default') {
    result.push(`pl-icon-group--gap-${props.gap}`);
  }
  return result;
});

const customStyle = computed<{ [key: string]: string } | undefined>(() => {
  if (isPresetGap.value) {
    return undefined;
  }
  const raw = props.gap;
  return {
    '--pl-icon-group-gap': typeof raw === 'number' ? `${raw}px` : String(raw),
  };
});
</script>

<template>
  <div class="pl-icon-group" :class="classes" :style="customStyle" role="group">
    <slot />
  </div>
</template>
