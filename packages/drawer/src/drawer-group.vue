<script setup lang="ts">
import { computed, onBeforeUnmount, provide } from 'vue';
import {
  defaultDrawerGroupProps,
  type DrawerGroupProps,
  type DrawerGroupSlots,
} from './props';
import { DRAWER_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlDrawerGroup',
});

const props = withDefaults(
  defineProps<DrawerGroupProps>(),
  defaultDrawerGroupProps(),
);

defineSlots<DrawerGroupSlots>();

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

provide(DRAWER_GROUP_CONTEXT_KEY, {
  direction: computed(() => props.direction),
  variant: computed(() => props.variant),
  size: computed(() => props.size),
  maxSize: computed(() => props.maxSize),
  fullscreen: computed(() => props.fullscreen),
  divider: computed(() => props.divider),
  modal: computed(() => props.modal),
  lockScroll: computed(() => props.lockScroll),
  closeOnClickModal: computed(() => props.closeOnClickModal),
  closeOnPressEscape: computed(() => props.closeOnPressEscape),
  showClose: computed(() => props.showClose),
  destroyOnClose: computed(() => props.destroyOnClose),
  teleported: computed(() => props.teleported),
  disabled: computed(() => props.disabled),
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
