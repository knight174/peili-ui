<script setup lang="ts">
import { computed, onBeforeUnmount, provide, ref } from 'vue';
import {
  defaultTooltipGroupProps,
  TooltipGroupProps,
  TooltipGroupSlots,
} from './props';
import { TOOLTIP_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlTooltipGroup',
});

const props = withDefaults(
  defineProps<TooltipGroupProps>(),
  defaultTooltipGroupProps(),
);

defineSlots<TooltipGroupSlots>();

const isSkipDelayActive = ref(false);
let activeId: string | null = null;
let activeClose: (() => void) | null = null;
let skipTimer: number | undefined;

function clearSkipTimer() {
  if (skipTimer !== undefined) {
    window.clearTimeout(skipTimer);
    skipTimer = undefined;
  }
}

function registerOpen(id: string, closeSelf: () => void) {
  clearSkipTimer();
  if (activeId !== null && activeId !== id) {
    const prevClose = activeClose;
    activeId = id;
    activeClose = closeSelf;
    prevClose?.();
  } else {
    activeId = id;
    activeClose = closeSelf;
  }
  isSkipDelayActive.value = true;
}

function registerClose(id: string) {
  if (activeId !== id) {
    return;
  }
  activeId = null;
  activeClose = null;
  clearSkipTimer();
  if (props.skipDelayDuration > 0) {
    skipTimer = window.setTimeout(() => {
      skipTimer = undefined;
      if (activeId === null) {
        isSkipDelayActive.value = false;
      }
    }, props.skipDelayDuration);
  } else {
    isSkipDelayActive.value = false;
  }
}

function unregister(id: string) {
  if (activeId === id) {
    activeId = null;
    activeClose = null;
    clearSkipTimer();
    isSkipDelayActive.value = false;
  }
}

provide(TOOLTIP_GROUP_CONTEXT_KEY, {
  variant: computed(() => props.variant),
  size: computed(() => props.size),
  placement: computed(() => props.placement),
  trigger: computed(() => props.trigger),
  disabled: computed(() => props.disabled),
  openDelay: computed(() => props.openDelay),
  closeDelay: computed(() => props.closeDelay),
  showArrow: computed(() => props.showArrow),
  interactive: computed(() => props.interactive),
  maxWidth: computed(() => props.maxWidth),
  isSkipDelayActive,
  registerOpen,
  registerClose,
  unregister,
});

onBeforeUnmount(() => {
  clearSkipTimer();
  activeId = null;
  activeClose = null;
});
</script>

<template>
  <slot />
</template>
