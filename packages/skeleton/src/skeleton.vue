<script setup lang="ts">
import { computed, onBeforeUnmount, provide, ref, watch } from 'vue';
import { SKELETON_CONTEXT_KEY } from './context';
import {
  defaultSkeletonProps,
  type SkeletonExpose,
  type SkeletonProps,
  type SkeletonSlots,
} from './props';
import PlSkeletonItem from './skeleton-item.vue';

defineOptions({
  name: 'PlSkeleton',
});

const props = withDefaults(defineProps<SkeletonProps>(), defaultSkeletonProps());
defineSlots<SkeletonSlots>();

const rootRef = ref<HTMLElement>();
const uiLoading = ref(props.throttle > 0 ? false : props.loading);
let throttleTimer: number | null = null;

function clearThrottleTimer() {
  if (throttleTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(throttleTimer);
    throttleTimer = null;
  }
}

function syncLoading(nextLoading: boolean, delay: number) {
  clearThrottleTimer();
  if (!nextLoading) {
    uiLoading.value = false;
    return;
  }
  if (delay <= 0 || typeof window === 'undefined') {
    uiLoading.value = true;
    return;
  }
  throttleTimer = window.setTimeout(() => {
    throttleTimer = null;
    if (props.loading) {
      uiLoading.value = true;
    }
  }, delay);
}

watch(
  () => [props.loading, props.throttle] as const,
  ([nextLoading, delay]) => {
    syncLoading(nextLoading, delay);
  },
  { immediate: true },
);

onBeforeUnmount(() => {
  clearThrottleTimer();
});

provide(SKELETON_CONTEXT_KEY, {
  animated: computed(() => props.animated),
  animation: computed(() => props.animation),
  size: computed(() => props.size),
  round: computed(() => props.round),
});

const normalizedCount = computed(() => Math.max(1, Math.floor(props.count || 1)));
const normalizedRows = computed(() => Math.max(0, Math.floor(props.rows ?? 0)));

const rootClasses = computed(() => [
  'pl-skeleton',
  `pl-skeleton--${props.variant}`,
  {
    [`pl-skeleton--${props.size}`]: props.size !== 'default',
    'pl-skeleton--block': props.block,
    'pl-skeleton--loading': uiLoading.value,
  },
]);

function rowWidth(rowIndex: number): string {
  if (normalizedRows.value <= 1) return '100%';
  if (rowIndex === normalizedRows.value - 1) return '62%';
  return '100%';
}

defineExpose<SkeletonExpose>({
  el: () => rootRef.value,
  isLoading: () => uiLoading.value,
});
</script>

<template>
  <component :is="as" ref="rootRef" :class="rootClasses">
    <template v-if="uiLoading">
      <span v-if="loadingLabel" class="pl-skeleton__sr-only" role="status">
        {{ loadingLabel }}
      </span>

      <div class="pl-skeleton__list" aria-hidden="true">
        <div
          v-for="idx in normalizedCount"
          :key="idx"
          class="pl-skeleton__group"
        >
          <slot name="template" :index="idx - 1">
            <div class="pl-skeleton__preset">
              <PlSkeletonItem
                v-if="avatar"
                :variant="avatarShape === 'circle' ? 'avatar' : 'rect'"
                :class="avatarShape === 'square' ? 'pl-skeleton__avatar-square' : undefined"
              />
              <div class="pl-skeleton__content">
                <PlSkeletonItem v-if="title" variant="title" width="38%" />
                <div v-if="normalizedRows > 0" class="pl-skeleton__paragraph">
                  <PlSkeletonItem
                    v-for="rowIdx in normalizedRows"
                    :key="rowIdx"
                    variant="text"
                    :width="rowWidth(rowIdx - 1)"
                  />
                </div>
              </div>
            </div>
          </slot>
        </div>
      </div>
    </template>

    <slot v-else-if="!loading" />
  </component>
</template>
