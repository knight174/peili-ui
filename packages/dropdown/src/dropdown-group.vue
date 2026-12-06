<script setup lang="ts">
import { computed, onBeforeUnmount, provide } from 'vue';
import {
  defaultDropdownGroupProps,
  DropdownGroupProps,
  DropdownGroupSlots,
} from './props';
import { DROPDOWN_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlDropdownGroup',
});

const props = withDefaults(
  defineProps<DropdownGroupProps>(),
  defaultDropdownGroupProps(),
);

defineSlots<DropdownGroupSlots>();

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

provide(DROPDOWN_GROUP_CONTEXT_KEY, {
  variant: computed(() => props.variant),
  size: computed(() => props.size),
  placement: computed(() => props.placement),
  trigger: computed(() => props.trigger),
  disabled: computed(() => props.disabled),
  showArrow: computed(() => props.showArrow),
  hideOnClick: computed(() => props.hideOnClick),
  openDelay: computed(() => props.openDelay),
  closeDelay: computed(() => props.closeDelay),
  closeOnClickOutside: computed(() => props.closeOnClickOutside),
  closeOnEscape: computed(() => props.closeOnEscape),
  width: computed(() => props.width),
  minWidth: computed(() => props.minWidth),
  maxHeight: computed(() => props.maxHeight),
  matchTriggerWidth: computed(() => props.matchTriggerWidth),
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
