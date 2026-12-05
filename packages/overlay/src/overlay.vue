<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue';
import { nextZIndex, Z_INDEX } from '@peili-ui/shared';
import {
  defaultOverlayProps,
  OverlayEmits,
  OverlayProps,
  OverlaySlots,
} from './props';
import { lockBodyScroll, unlockBodyScroll } from './scrollLock';

defineOptions({
  name: 'PlOverlay',
});

const props = withDefaults(
  defineProps<OverlayProps>(),
  defaultOverlayProps(),
);

const emit = defineEmits<OverlayEmits>();

defineSlots<OverlaySlots>();

const activeZIndex = ref(props.zIndex ?? props.zIndexFloor ?? Z_INDEX.overlay);

let lockedByThis = false;
let pointerDownInside = false;

function lock() {
  if (lockedByThis) {
    return;
  }
  lockBodyScroll();
  lockedByThis = true;
}

function unlock() {
  if (!lockedByThis) {
    return;
  }
  unlockBodyScroll();
  lockedByThis = false;
}

function resolveZIndex() {
  activeZIndex.value = props.zIndex ?? nextZIndex(props.zIndexFloor ?? Z_INDEX.overlay);
}

function onPointerDown(e: MouseEvent) {
  pointerDownInside = e.target !== e.currentTarget;
}

function onClick() {
  if (pointerDownInside) {
    pointerDownInside = false;
    return;
  }
  emit('click');
  if (props.closeOnClick) {
    emit('update:modelValue', false);
  }
}

watch(
  [() => props.modelValue, () => props.lockScroll],
  ([visible, shouldLock], [prevVisible]) => {
    if (visible) {
      if (!prevVisible) {
        resolveZIndex();
      }
      if (shouldLock) {
        lock();
      } else {
        unlock();
      }
    } else {
      pointerDownInside = false;
      unlock();
    }
  },
  { immediate: true },
);

onBeforeUnmount(() => {
  unlock();
});
</script>

<template>
  <Teleport to="body" :disabled="!teleported">
    <Transition
      :name="transition"
      @after-enter="emit('after-enter')"
      @after-leave="emit('after-leave')"
    >
      <div
        v-show="modelValue"
        class="pl-overlay"
        :class="overlayClass"
        :style="{ zIndex: activeZIndex }"
        @pointerdown="onPointerDown"
        @mousedown="onPointerDown"
        @click.self="onClick"
      >
        <slot />
      </div>
    </Transition>
  </Teleport>
</template>
