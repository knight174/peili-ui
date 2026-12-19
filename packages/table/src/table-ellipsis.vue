<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { PlTooltip } from '@peili-ui/tooltip';

defineOptions({
  name: 'PlTableEllipsis',
});

const props = defineProps<{
  content: string;
  disabled?: boolean;
}>();

const textRef = ref<HTMLElement>();
const truncated = ref(false);
let frameId = 0;
let resizeObserver: ResizeObserver | null = null;

function measure() {
  const el = textRef.value;
  if (!el) {
    truncated.value = false;
    return;
  }
  truncated.value = el.scrollWidth > el.clientWidth + 1;
}

function scheduleMeasure() {
  if (typeof window === 'undefined') {
    return;
  }
  window.cancelAnimationFrame(frameId);
  frameId = window.requestAnimationFrame(() => {
    measure();
  });
}

onMounted(() => {
  scheduleMeasure();
  if (typeof ResizeObserver !== 'undefined' && textRef.value) {
    resizeObserver = new ResizeObserver(() => {
      measure();
    });
    resizeObserver.observe(textRef.value);
  }
});

watch(
  () => props.content,
  async () => {
    await nextTick();
    scheduleMeasure();
  },
  { immediate: true },
);

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.cancelAnimationFrame(frameId);
  }
  resizeObserver?.disconnect();
  resizeObserver = null;
});
</script>

<template>
  <PlTooltip
    :content="content"
    :disabled="disabled || !truncated || !content"
    placement="top"
    :open-delay="200"
  >
    <span
      ref="textRef"
      class="pl-table__ellipsis"
      :tabindex="truncated && !disabled ? 0 : undefined"
      @mouseenter="measure"
      @focusin="measure"
    >
      {{ content }}
    </span>
  </PlTooltip>
</template>
