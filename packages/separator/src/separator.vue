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
  type ComponentPublicInstance,
  type VNode,
} from 'vue';
import {
  defaultSeparatorProps,
  type SeparatorExpose,
  type SeparatorProps,
  type SeparatorSlots,
} from './props';

defineOptions({
  name: 'PlSeparator',
  inheritAttrs: false,
});

const props = withDefaults(defineProps<SeparatorProps>(), defaultSeparatorProps());
defineSlots<SeparatorSlots>();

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

const isVertical = computed(() => props.orientation === 'vertical');

const hasLabel = computed(() => {
  if (isVertical.value) {
    return false;
  }
  const slotNodes = slots.default?.() ?? [];
  return hasRenderableNodes(slotNodes) || Boolean(props.label);
});

const isNativeHr = computed(() => !props.as && !isVertical.value && !hasLabel.value);

const resolvedTag = computed(() => {
  if (props.as) {
    return props.as;
  }
  if (isNativeHr.value) {
    return 'hr';
  }
  if (isVertical.value) {
    return 'span';
  }
  return 'div';
});

const rootClasses = computed(() => [
  'pl-separator',
  `pl-separator--${props.orientation}`,
  `pl-separator--${props.variant}`,
  `pl-separator--${props.lineStyle}`,
  props.size !== 'default' ? `pl-separator--${props.size}` : '',
  {
    'pl-separator--with-label': hasLabel.value,
    [`pl-separator--label-${props.labelPlacement}`]: hasLabel.value,
    'pl-separator--inset': !isVertical.value && props.inset,
  },
]);

const a11yAttrs = computed(() => {
  if (props.decorative) {
    return {
      role: 'none',
      'aria-hidden': 'true',
    };
  }
  if (resolvedTag.value === 'hr') {
    return {};
  }
  return {
    role: 'separator',
    'aria-orientation': isVertical.value ? 'vertical' : 'horizontal',
  };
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

defineExpose<SeparatorExpose>({
  el: () => rootElRef.value,
});
</script>

<template>
  <component
    :is="resolvedTag"
    :ref="setRootRef"
    :class="rootClasses"
    v-bind="{ ...a11yAttrs, ...attrs }"
  >
    <span v-if="hasLabel" class="pl-separator__label">
      <slot>{{ label }}</slot>
    </span>
  </component>
</template>
