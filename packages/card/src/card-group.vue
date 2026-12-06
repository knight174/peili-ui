<script setup lang="ts">
import { computed, provide, type CSSProperties } from 'vue';
import {
  defaultCardGroupProps,
  type CardGroupProps,
  type CardGroupSlots,
} from './props';
import { CARD_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlCardGroup',
});

const props = withDefaults(defineProps<CardGroupProps>(), defaultCardGroupProps());
defineSlots<CardGroupSlots>();

provide(CARD_GROUP_CONTEXT_KEY, {
  variant: computed(() => props.variant),
  size: computed(() => props.size),
  shadow: computed(() => props.shadow),
  bordered: computed(() => props.bordered),
  hoverable: computed(() => props.hoverable),
  divided: computed(() => props.divided),
  disabled: computed(() => props.disabled),
});

const groupStyle = computed<CSSProperties>(() => {
  if (typeof props.columns === 'number' && props.columns > 0) {
    return {
      gridTemplateColumns: `repeat(${props.columns}, minmax(0, 1fr))`,
    };
  }
  return {
    gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${props.minColumnWidth}), 1fr))`,
  };
});

const groupClasses = computed(() => [
  'pl-card-group',
  {
    'pl-card-group--align-rows': props.alignRows,
  },
]);
</script>

<template>
  <div :class="groupClasses" :style="groupStyle">
    <slot />
  </div>
</template>
