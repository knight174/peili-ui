<script setup lang="ts">
import {
  Comment,
  Fragment,
  Text,
  computed,
  isVNode,
  ref,
  useAttrs,
  useSlots,
  type CSSProperties,
  type ComponentPublicInstance,
  type VNode,
} from 'vue';
import {
  defaultBadgeProps,
  type BadgeExpose,
  type BadgeProps,
  type BadgeSlots,
  type BadgeVariant,
} from './props';

defineOptions({
  name: 'PlBadge',
  inheritAttrs: false,
});

const props = withDefaults(defineProps<BadgeProps>(), defaultBadgeProps());

defineSlots<BadgeSlots>();

const attrs = useAttrs();
const slots = useSlots();
const rootElRef = ref<HTMLElement>();

function hasRenderableNodes(nodes: VNode[]): boolean {
  return nodes.some(node => {
    if (node.type === Comment) {
      return false;
    }
    if (node.type === Text) {
      return typeof node.children === 'string' && node.children.trim().length > 0;
    }
    if (node.type === Fragment && Array.isArray(node.children)) {
      return hasRenderableNodes(node.children.filter(isVNode));
    }
    return true;
  });
}

const hasTarget = computed(() => {
  const defaultNodes = slots.default?.() ?? [];
  return hasRenderableNodes(defaultNodes);
});

const hasCustomContent = computed(() => {
  const contentNodes = slots.content?.() ?? [];
  return hasRenderableNodes(contentNodes);
});

const hasTextSlot = computed(() => {
  const textNodes = slots.text?.() ?? [];
  return hasRenderableNodes(textNodes);
});

const hasStatusText = computed(() => hasTextSlot.value || Boolean(props.text));

const isStatusMode = computed(
  () => !hasTarget.value && (props.status !== undefined || (props.dot && hasStatusText.value)),
);

const resolvedVariant = computed<BadgeVariant>(() => {
  if (props.status) {
    return props.status;
  }
  return props.variant;
});

const displayValue = computed(() => {
  if (props.dot) {
    return '';
  }
  if (props.value === undefined || props.value === null || props.value === '') {
    return '';
  }
  if (typeof props.value === 'number') {
    if (!Number.isFinite(props.value)) {
      return '';
    }
    if (typeof props.max === 'number' && props.value > props.max) {
      return `${props.max}+`;
    }
    return String(props.value);
  }
  const numeric = Number(props.value);
  if (
    props.value.trim() !== '' &&
    !Number.isNaN(numeric) &&
    typeof props.max === 'number' &&
    numeric > props.max
  ) {
    return `${props.max}+`;
  }
  return props.value;
});

const isZeroValue = computed(() => {
  if (props.value === 0) {
    return true;
  }
  if (typeof props.value === 'string' && props.value.trim() === '0') {
    return true;
  }
  return false;
});

const isIndicatorVisible = computed(() => {
  if (props.hidden) {
    return false;
  }
  if (isStatusMode.value) {
    return true;
  }
  if (props.dot) {
    return true;
  }
  if (hasCustomContent.value) {
    return true;
  }
  if (isZeroValue.value) {
    return props.showZero;
  }
  return displayValue.value.length > 0;
});

const indicatorStyle = computed<CSSProperties | undefined>(() => {
  if (!hasTarget.value || !props.offset) {
    return undefined;
  }
  const [inlineOffset, blockOffset] = props.offset;
  return {
    '--pl-badge-offset-inline': `${inlineOffset}px`,
    '--pl-badge-offset-block': `${blockOffset}px`,
  } as CSSProperties;
});

const rootClasses = computed(() => [
  'pl-badge',
  `pl-badge--${resolvedVariant.value}`,
  `pl-badge--${props.appearance}`,
  props.size !== 'default' ? `pl-badge--${props.size}` : '',
  {
    'pl-badge--overlay': hasTarget.value,
    'pl-badge--standalone': !hasTarget.value && !isStatusMode.value,
    'pl-badge--status': isStatusMode.value,
    'pl-badge--dot': props.dot && !isStatusMode.value,
    'pl-badge--processing': props.processing,
  },
]);

const indicatorClasses = computed(() => [
  'pl-badge__indicator',
  hasTarget.value ? `pl-badge__indicator--${props.placement}` : '',
  {
    'pl-badge__indicator--dot': props.dot,
    'pl-badge__indicator--processing': props.processing,
  },
]);

const indicatorA11yAttrs = computed(() => {
  const result: { [key: string]: unknown } = {};
  if (props.live !== 'off') {
    result['aria-live'] = props.live;
    result['aria-atomic'] = 'true';
  }
  if (props.ariaLabel) {
    result.role = 'img';
    result['aria-label'] = props.ariaLabel;
  } else if (props.dot && !hasCustomContent.value) {
    result['aria-hidden'] = 'true';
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

defineExpose<BadgeExpose>({
  el: () => rootElRef.value,
  displayValue: () => displayValue.value,
  isVisible: () => isIndicatorVisible.value,
});
</script>

<template>
  <component :is="as" :ref="setRootRef" :class="rootClasses" v-bind="attrs">
    <template v-if="isStatusMode">
      <span
        v-if="isIndicatorVisible"
        class="pl-badge__status-dot"
        :class="{ 'pl-badge__status-dot--processing': processing }"
        :aria-hidden="!ariaLabel || hasStatusText ? 'true' : undefined"
        :role="ariaLabel && !hasStatusText ? 'img' : undefined"
        :aria-label="ariaLabel && !hasStatusText ? ariaLabel : undefined"
      />
      <span v-if="hasStatusText" class="pl-badge__status-text">
        <slot name="text">{{ text }}</slot>
      </span>
    </template>
    <template v-else-if="hasTarget">
      <slot />
      <sup
        v-if="isIndicatorVisible"
        :class="indicatorClasses"
        :style="indicatorStyle"
        v-bind="indicatorA11yAttrs"
      >
        <template v-if="!dot">
          <slot name="content">{{ displayValue }}</slot>
        </template>
      </sup>
    </template>
    <template v-else>
      <span v-if="isIndicatorVisible" :class="indicatorClasses" v-bind="indicatorA11yAttrs">
        <template v-if="!dot">
          <slot name="content">{{ displayValue }}</slot>
        </template>
      </span>
    </template>
  </component>
</template>
