<script setup lang="ts">
import { computed, onBeforeUnmount, provide } from 'vue';
import {
  defaultDialogGroupProps,
  type DialogGroupProps,
  type DialogGroupSlots,
} from './props';
import { DIALOG_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlDialogGroup',
});

const props = withDefaults(
  defineProps<DialogGroupProps>(),
  defaultDialogGroupProps(),
);

defineSlots<DialogGroupSlots>();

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

provide(DIALOG_GROUP_CONTEXT_KEY, {
  variant: computed(() => props.variant),
  size: computed(() => props.size),
  width: computed(() => props.width),
  maxWidth: computed(() => props.maxWidth),
  alignCenter: computed(() => props.alignCenter),
  top: computed(() => props.top),
  fullscreen: computed(() => props.fullscreen),
  scrollBehavior: computed(() => props.scrollBehavior),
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
