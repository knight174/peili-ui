<script setup lang="ts">
import { computed, inject, type CSSProperties } from 'vue';
import { SKELETON_CONTEXT_KEY } from './context';
import { defaultSkeletonItemProps, type SkeletonItemProps } from './props';

defineOptions({
  name: 'PlSkeletonItem',
});

const props = withDefaults(defineProps<SkeletonItemProps>(), defaultSkeletonItemProps());
const skeletonContext = inject(SKELETON_CONTEXT_KEY, null);

const resolvedSize = computed(() => props.size ?? skeletonContext?.size.value ?? 'default');
const resolvedAnimated = computed(() => props.animated ?? skeletonContext?.animated.value ?? true);
const resolvedAnimation = computed(() => {
  if (!resolvedAnimated.value) return 'none';
  return props.animation ?? skeletonContext?.animation.value ?? 'wave';
});
const resolvedRound = computed(() => props.round ?? skeletonContext?.round.value ?? false);

function formatUnit(val: number | string | undefined): string | undefined {
  if (val === undefined || val === '') return undefined;
  return typeof val === 'number' ? `${val}px` : val;
}

const itemClasses = computed(() => [
  'pl-skeleton-item',
  `pl-skeleton-item--${props.variant}`,
  `pl-skeleton-item--anim-${resolvedAnimation.value}`,
  {
    [`pl-skeleton-item--${resolvedSize.value}`]: resolvedSize.value !== 'default',
    'pl-skeleton-item--round': resolvedRound.value,
  },
]);

const itemStyle = computed<CSSProperties>(() => {
  const style: CSSProperties = {};
  const width = formatUnit(props.width);
  const height = formatUnit(props.height);
  if (width) style.inlineSize = width;
  if (height) style.blockSize = height;
  if (props.aspectRatio) style.aspectRatio = props.aspectRatio;
  return style;
});
</script>

<template>
  <component :is="as" :class="itemClasses" :style="itemStyle" aria-hidden="true">
    <svg
      v-if="variant === 'image'"
      class="pl-skeleton-item__image-icon"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="6"
        y="9"
        width="36"
        height="30"
        rx="4"
        stroke="currentColor"
        stroke-width="2.4"
      />
      <circle cx="17" cy="19" r="3" fill="currentColor" />
      <path
        d="M9.5 34L19 24.5L26 31.5L31.5 26L38.5 34"
        stroke="currentColor"
        stroke-width="2.4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </component>
</template>
