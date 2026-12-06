<script setup lang="ts">
import {
  computed,
  ref,
  useAttrs,
  useSlots,
  type CSSProperties,
  type ComponentPublicInstance,
} from 'vue';
import { PlIcon } from '@peili-ui/icon';
import {
  defaultEmptyProps,
  type EmptyExpose,
  type EmptyProps,
  type EmptySlots,
} from './props';

defineOptions({
  name: 'PlEmpty',
  inheritAttrs: false,
});

const props = withDefaults(defineProps<EmptyProps>(), defaultEmptyProps());
defineSlots<EmptySlots>();

const attrs = useAttrs();
const slots = useSlots();
const rootElRef = ref<HTMLElement>();

const hasTitle = computed(() => Boolean(slots.title) || Boolean(props.title));
const resolvedDescription = computed(() => {
  if (props.description) {
    return props.description;
  }
  if (!hasTitle.value && !slots.description) {
    return '暂无数据';
  }
  return '';
});
const hasDescription = computed(
  () => Boolean(slots.description) || Boolean(resolvedDescription.value),
);
const hasActions = computed(() => Boolean(slots.default) || Boolean(slots.extra));

const mediaStyle = computed<CSSProperties | undefined>(() => {
  if (props.imageSize === undefined) {
    return undefined;
  }
  const value = typeof props.imageSize === 'number' ? `${props.imageSize}px` : props.imageSize;
  return {
    '--pl-empty-image-size': value,
    '--pl-empty-icon-size': value,
  } as CSSProperties;
});

const rootClasses = computed(() => [
  'pl-empty',
  `pl-empty--${props.variant}`,
  `pl-empty--${props.surface}`,
  `pl-empty--${props.layout}`,
  props.size !== 'default' ? `pl-empty--${props.size}` : '',
  {
    'pl-empty--block': props.block,
    'pl-empty--loading': props.loading,
  },
]);

const a11yAttrs = computed(() => {
  const result: { [key: string]: unknown } = {};
  if (props.loading) {
    result['aria-busy'] = 'true';
  }
  if (props.role !== 'none' && !props.loading) {
    result.role = props.role;
  }
  return result;
});

function setRootRef(el: Element | ComponentPublicInstance | null) {
  if (!el) {
    rootElRef.value = undefined;
    return;
  }
  if (el instanceof HTMLElement) {
    rootElRef.value = el;
    return;
  }
  const domEl = (el as ComponentPublicInstance).$el;
  rootElRef.value = domEl instanceof HTMLElement ? domEl : undefined;
}

defineExpose<EmptyExpose>({
  el: () => rootElRef.value,
});
</script>

<template>
  <component
    :is="as"
    :ref="setRootRef"
    :class="rootClasses"
    v-bind="{ ...a11yAttrs, ...attrs }"
  >
    <div class="pl-empty__media" :style="mediaStyle">
      <div v-if="loading" class="pl-empty__loading" aria-hidden="true">
        <slot name="loading">
          <svg class="pl-empty__spinner" viewBox="0 0 24 24" fill="none">
            <circle
              cx="12"
              cy="12"
              r="9"
              stroke="currentColor"
              stroke-opacity="0.22"
              stroke-width="2.5"
            />
            <path
              d="M21 12a9 9 0 0 0-9-9"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
            />
          </svg>
        </slot>
      </div>
      <slot v-else-if="$slots.image" name="image" />
      <img
        v-else-if="image"
        class="pl-empty__image"
        :src="image"
        :alt="imageAlt"
        loading="lazy"
      >
      <span v-else-if="$slots.icon || icon" class="pl-empty__icon" aria-hidden="true">
        <slot name="icon">
          <PlIcon v-if="icon" :name="icon" />
        </slot>
      </span>
      <svg
        v-else-if="preset === 'search'"
        class="pl-empty__illustration"
        viewBox="0 0 88 88"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="44" cy="44" r="34" class="pl-empty__svg-surface" />
        <circle
          cx="40"
          cy="40"
          r="15"
          class="pl-empty__svg-stroke"
          stroke-width="2.5"
        />
        <path
          d="M51 51L62 62"
          class="pl-empty__svg-accent"
          stroke-width="3"
          stroke-linecap="round"
        />
        <path
          d="M35 37L45 43M45 37L35 43"
          class="pl-empty__svg-muted"
          stroke-width="2"
          stroke-linecap="round"
        />
      </svg>
      <svg
        v-else-if="preset === 'network'"
        class="pl-empty__illustration"
        viewBox="0 0 88 88"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="44" cy="44" r="34" class="pl-empty__svg-surface" />
        <path
          d="M24 38C35 27 53 27 64 38"
          class="pl-empty__svg-stroke"
          stroke-width="2.5"
          stroke-linecap="round"
        />
        <path
          d="M31 46C38 39 50 39 57 46"
          class="pl-empty__svg-stroke"
          stroke-width="2.5"
          stroke-linecap="round"
        />
        <circle cx="44" cy="56" r="3.5" class="pl-empty__svg-accent-fill" />
        <path
          d="M26 60L62 26"
          class="pl-empty__svg-accent"
          stroke-width="2.5"
          stroke-linecap="round"
        />
      </svg>
      <svg
        v-else-if="preset === 'permission'"
        class="pl-empty__illustration"
        viewBox="0 0 88 88"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="44" cy="44" r="34" class="pl-empty__svg-surface" />
        <rect
          x="28"
          y="41"
          width="32"
          height="22"
          rx="5"
          class="pl-empty__svg-stroke"
          stroke-width="2.5"
        />
        <path
          d="M35 41V34C35 29.0294 39.0294 25 44 25C48.9706 25 53 29.0294 53 34V41"
          class="pl-empty__svg-stroke"
          stroke-width="2.5"
          stroke-linecap="round"
        />
        <circle cx="44" cy="51" r="2.5" class="pl-empty__svg-accent-fill" />
        <path
          d="M44 53.5V57"
          class="pl-empty__svg-accent"
          stroke-width="2.2"
          stroke-linecap="round"
        />
      </svg>
      <svg
        v-else-if="preset === 'simple'"
        class="pl-empty__illustration"
        viewBox="0 0 88 88"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="20"
          y="26"
          width="48"
          height="36"
          rx="8"
          class="pl-empty__svg-surface pl-empty__svg-stroke"
          stroke-width="2"
        />
        <path
          d="M32 42H56M32 50H46"
          class="pl-empty__svg-muted"
          stroke-width="2.2"
          stroke-linecap="round"
        />
      </svg>
      <svg
        v-else
        class="pl-empty__illustration"
        viewBox="0 0 88 88"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="44" cy="44" r="34" class="pl-empty__svg-surface" />
        <path
          d="M22 46L30 30H58L66 46V60C66 62.2091 64.2091 64 62 64H26C23.7909 64 22 62.2091 22 60Z"
          class="pl-empty__svg-card pl-empty__svg-stroke"
          stroke-width="2.2"
          stroke-linejoin="round"
        />
        <path
          d="M22 46H35L38 51H50L53 46H66"
          class="pl-empty__svg-stroke"
          stroke-width="2.2"
          stroke-linejoin="round"
        />
        <path
          d="M37 37H51"
          class="pl-empty__svg-accent"
          stroke-width="2.2"
          stroke-linecap="round"
        />
      </svg>
    </div>

    <div class="pl-empty__body">
      <div v-if="hasTitle" class="pl-empty__title">
        <slot name="title">
          {{ title }}
        </slot>
      </div>
      <div v-if="hasDescription" class="pl-empty__description">
        <slot name="description">
          {{ resolvedDescription }}
        </slot>
      </div>
      <div v-if="hasActions" class="pl-empty__actions">
        <slot />
        <slot name="extra" />
      </div>
    </div>
  </component>
</template>
