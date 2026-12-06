<script setup lang="ts">
import { computed, ref, useSlots, type CSSProperties } from 'vue';
import {
  defaultProgressProps,
  type ProgressExpose,
  type ProgressProps,
  type ProgressSlots,
} from './props';

defineOptions({
  name: 'PlProgress',
});

let progressUid = 0;

const props = withDefaults(defineProps<ProgressProps>(), defaultProgressProps());
defineSlots<ProgressSlots>();
const slots = useSlots();

const rootRef = ref<HTMLElement>();
const progressRef = ref<HTMLProgressElement>();
progressUid += 1;
const generatedLabelId = `pl-progress-label-${progressUid}`;

const clampedPercentage = computed(() => {
  const numeric = Number(props.percentage);
  if (Number.isNaN(numeric)) return 0;
  return Math.min(100, Math.max(0, numeric));
});

const isRing = computed(() => props.type === 'circle' || props.type === 'dashboard');
const isLine = computed(() => props.type === 'line');
const isBlock = computed(() => props.block ?? isLine.value);
const hasSteps = computed(() => isLine.value && typeof props.steps === 'number' && props.steps > 1);
const hasLabelSlot = computed(() => Boolean(slots.label));
const hasDefaultSlot = computed(() => Boolean(slots.default));

const statusIconKind = computed<'success' | 'warning' | 'destructive' | null>(() => {
  if (!props.showStatusIcon || props.indeterminate) return null;
  if (props.variant === 'success' || props.variant === 'warning' || props.variant === 'destructive') {
    return props.variant;
  }
  return null;
});

const formattedText = computed(() => {
  if (props.indeterminate) return '';
  if (typeof props.format === 'function') {
    return props.format(clampedPercentage.value);
  }
  return `${Math.round(clampedPercentage.value)}%`;
});

const resolvedAriaLabelledby = computed(() => {
  if (props.ariaLabelledby) return props.ariaLabelledby;
  if (hasLabelSlot.value) return generatedLabelId;
  return undefined;
});

const resolvedAriaLabel = computed(() => {
  if (resolvedAriaLabelledby.value) return undefined;
  return props.label || undefined;
});

const resolvedAriaValuetext = computed(() => {
  if (props.ariaValuetext) return props.ariaValuetext;
  if (props.indeterminate) return undefined;
  if (typeof props.format === 'function') return formattedText.value;
  return undefined;
});

const rootClasses = computed(() => [
  'pl-progress',
  `pl-progress--${props.type}`,
  `pl-progress--${props.variant}`,
  {
    [`pl-progress--${props.size}`]: props.size !== 'default',
    'pl-progress--block': isBlock.value,
    'pl-progress--indeterminate': props.indeterminate,
    'pl-progress--text-inside': isLine.value && props.textInside,
    'pl-progress--striped': isLine.value && props.striped,
    'pl-progress--striped-flow': isLine.value && props.striped && props.stripedFlow && !props.indeterminate,
    'pl-progress--stepped': hasSteps.value,
    'pl-progress--complete': !props.indeterminate && clampedPercentage.value >= 100,
  },
]);

const rootStyle = computed<CSSProperties>(() => {
  const style: { [key: string]: string | number } = {};
  if (props.color) {
    style['--pl-progress-fill-color'] = props.color;
  }
  if (props.trackColor) {
    style['--pl-progress-track-color'] = props.trackColor;
  }
  if (typeof props.strokeWidth === 'number' && props.strokeWidth > 0) {
    if (isLine.value) {
      style['--pl-progress-height'] = `${props.strokeWidth}px`;
    } else {
      style['--pl-progress-ring-thickness'] = `${props.strokeWidth}px`;
    }
  }
  if (isRing.value && typeof props.width === 'number' && props.width > 0) {
    style['--pl-progress-ring-size'] = `${props.width}px`;
  }
  if (hasSteps.value) {
    style['--pl-progress-steps'] = Math.floor(props.steps as number);
  }
  return style as CSSProperties;
});

const progressStyle = computed<CSSProperties>(() => {
  const style: { [key: string]: string | number } = {};
  if (!props.indeterminate) {
    style['--pl-progress-value'] = clampedPercentage.value;
  }
  return style as CSSProperties;
});

const showOutsideLineText = computed(() => (
  isLine.value
  && props.showText
  && !props.textInside
  && (!props.indeterminate || hasDefaultSlot.value)
));

const showInsideLineText = computed(() => (
  isLine.value
  && props.showText
  && props.textInside
  && (!props.indeterminate || hasDefaultSlot.value)
));

const showRingText = computed(
  () => isRing.value && props.showText && (!props.indeterminate || hasDefaultSlot.value),
);

const isInsideTextLow = computed(() => !props.indeterminate && clampedPercentage.value < 18);

const slotScope = computed(() => ({
  percentage: clampedPercentage.value,
  variant: props.variant,
  indeterminate: props.indeterminate,
}));

defineExpose<ProgressExpose>({
  el: () => rootRef.value,
  progressEl: () => progressRef.value,
});
</script>

<template>
  <component :is="as" ref="rootRef" :class="rootClasses" :style="rootStyle">
    <div v-if="hasLabelSlot" :id="generatedLabelId" class="pl-progress__label">
      <slot name="label" />
    </div>

    <div v-if="isLine" class="pl-progress__line-row">
      <span v-if="$slots.prefix" class="pl-progress__prefix">
        <slot name="prefix" />
      </span>

      <div
        class="pl-progress__bar-wrap"
        :style="!indeterminate ? { '--pl-progress-value': clampedPercentage } : undefined"
      >
        <progress
          ref="progressRef"
          class="pl-progress__bar"
          :value="indeterminate ? undefined : clampedPercentage"
          :max="100"
          :aria-label="resolvedAriaLabel"
          :aria-labelledby="resolvedAriaLabelledby"
          :aria-valuetext="resolvedAriaValuetext"
          :style="progressStyle"
        />
        <span
          v-if="showInsideLineText"
          class="pl-progress__inside-text"
          :class="{ 'pl-progress__inside-text--low': isInsideTextLow }"
          aria-hidden="true"
        >
          <slot v-bind="slotScope">
            <svg
              v-if="statusIconKind === 'success'"
              class="pl-progress__status-icon"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M3.5 8.5L6.5 11.5L12.5 4.5"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <svg
              v-else-if="statusIconKind === 'warning'"
              class="pl-progress__status-icon"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M8 4.25V8.75"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
              />
              <circle cx="8" cy="11.75" r="1" fill="currentColor" />
            </svg>
            <svg
              v-else-if="statusIconKind === 'destructive'"
              class="pl-progress__status-icon"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M4.5 4.5L11.5 11.5M11.5 4.5L4.5 11.5"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
              />
            </svg>
            <template v-else>{{ formattedText }}</template>
          </slot>
        </span>
      </div>

      <span v-if="showOutsideLineText" class="pl-progress__text" aria-hidden="true">
        <slot v-bind="slotScope">
          <svg
            v-if="statusIconKind === 'success'"
            class="pl-progress__status-icon"
            viewBox="0 0 16 16"
            fill="none"
          >
            <circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
            <path
              d="M5.25 8.25L7.1 10.1L10.9 6.1"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <svg
            v-else-if="statusIconKind === 'warning'"
            class="pl-progress__status-icon"
            viewBox="0 0 16 16"
            fill="none"
          >
            <circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
            <path
              d="M8 4.75V8.5"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
            <circle cx="8" cy="11.2" r="0.85" fill="currentColor" />
          </svg>
          <svg
            v-else-if="statusIconKind === 'destructive'"
            class="pl-progress__status-icon"
            viewBox="0 0 16 16"
            fill="none"
          >
            <circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
            <path
              d="M5.6 5.6L10.4 10.4M10.4 5.6L5.6 10.4"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
          <template v-else>{{ formattedText }}</template>
        </slot>
      </span>

      <span v-if="$slots.suffix" class="pl-progress__suffix">
        <slot name="suffix" />
      </span>
    </div>

    <div v-else class="pl-progress__ring-row">
      <span v-if="$slots.prefix" class="pl-progress__prefix">
        <slot name="prefix" />
      </span>

      <div class="pl-progress__ring-wrapper">
        <progress
          ref="progressRef"
          class="pl-progress__ring"
          :class="{ 'pl-progress__ring--dashboard': type === 'dashboard' }"
          :value="indeterminate ? undefined : clampedPercentage"
          :max="100"
          :aria-label="resolvedAriaLabel"
          :aria-labelledby="resolvedAriaLabelledby"
          :aria-valuetext="resolvedAriaValuetext"
          :style="progressStyle"
        />
        <div v-if="showRingText" class="pl-progress__ring-content" aria-hidden="true">
          <slot v-bind="slotScope">
            <svg
              v-if="statusIconKind === 'success'"
              class="pl-progress__ring-status-icon"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M5.5 12.5L10 17L18.5 7.5"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <svg
              v-else-if="statusIconKind === 'warning'"
              class="pl-progress__ring-status-icon"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M12 7V13.5"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
              />
              <circle cx="12" cy="17.25" r="1.25" fill="currentColor" />
            </svg>
            <svg
              v-else-if="statusIconKind === 'destructive'"
              class="pl-progress__ring-status-icon"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M7 7L17 17M17 7L7 17"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
              />
            </svg>
            <span v-else class="pl-progress__ring-value">{{ formattedText }}</span>
          </slot>
        </div>
      </div>

      <span v-if="$slots.suffix" class="pl-progress__suffix">
        <slot name="suffix" />
      </span>
    </div>
  </component>
</template>
