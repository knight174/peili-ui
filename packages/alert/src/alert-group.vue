<script setup lang="ts">
import { computed, provide } from 'vue';
import { ALERT_GROUP_CONTEXT_KEY } from './context';
import { defaultAlertGroupProps, type AlertGroupProps } from './props';

defineOptions({
  name: 'PlAlertGroup',
});

const props = withDefaults(
  defineProps<AlertGroupProps>(),
  defaultAlertGroupProps(),
);

const groupStyle = computed(() => {
  const styles: { [key: string]: string } = {};
  if (props.gap !== undefined && props.gap !== '') {
    styles['--pl-alert-group-gap'] = typeof props.gap === 'number' ? `${props.gap}px` : props.gap;
  }
  return styles;
});

provide(ALERT_GROUP_CONTEXT_KEY, {
  variant: computed(() => props.variant),
  appearance: computed(() => props.appearance),
  size: computed(() => props.size),
  showIcon: computed(() => props.showIcon),
  bordered: computed(() => props.bordered),
  banner: computed(() => props.banner),
  block: computed(() => props.block),
  closable: computed(() => props.closable),
  closeLabel: computed(() => props.closeLabel),
  closeOnEscape: computed(() => props.closeOnEscape),
  disabled: computed(() => props.disabled),
});
</script>

<template>
  <component
    :is="as || 'div'"
    class="pl-alert-group"
    :class="{ 'pl-alert-group--banner': banner }"
    :style="groupStyle"
  >
    <slot />
  </component>
</template>
