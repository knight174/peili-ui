<script setup lang="ts">
import { computed, onBeforeUnmount, provide } from 'vue';
import {
  defaultPopoverGroupProps,
  PopoverGroupProps,
  PopoverGroupSlots,
} from './props';
import { POPOVER_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlPopoverGroup',
});

const props = withDefaults(
  defineProps<PopoverGroupProps>(),
  defaultPopoverGroupProps(),
);

defineSlots<PopoverGroupSlots>();

let activeId: string | null = null;
let activeClose: (() => void) | null = null;

function registerOpen(id: string, closeSelf: () => void) {
  if (props.exclusive && activeId !== null && activeId !== id) {
    const prevClose = activeClose;
    activeId = id;
    activeClose = closeSelf;
    prevClose?.();
    return;
  }
  activeId = id;
  activeClose = closeSelf;
}

function registerClose(id: string) {
  if (activeId === id) {
    activeId = null;
    activeClose = null;
  }
}

function unregister(id: string) {
  if (activeId === id) {
    activeId = null;
    activeClose = null;
  }
}

provide(POPOVER_GROUP_CONTEXT_KEY, {
  variant: computed(() => props.variant),
  size: computed(() => props.size),
  placement: computed(() => props.placement),
  trigger: computed(() => props.trigger),
  disabled: computed(() => props.disabled),
  showArrow: computed(() => props.showArrow),
  showClose: computed(() => props.showClose),
  openDelay: computed(() => props.openDelay),
  closeDelay: computed(() => props.closeDelay),
  interactive: computed(() => props.interactive),
  closeOnClickOutside: computed(() => props.closeOnClickOutside),
  closeOnEscape: computed(() => props.closeOnEscape),
  width: computed(() => props.width),
  maxWidth: computed(() => props.maxWidth),
  registerOpen,
  registerClose,
  unregister,
});

onBeforeUnmount(() => {
  activeId = null;
  activeClose = null;
});
</script>

<template>
  <slot />
</template>
