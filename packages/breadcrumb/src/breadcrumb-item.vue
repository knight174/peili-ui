<template>
  <li
    class="pl-breadcrumb__item"
    :class="{
      'pl-breadcrumb__item--current': current,
      'pl-breadcrumb__item--disabled': resolvedDisabled,
      'pl-breadcrumb__item--icon-sep': usesDomSeparator,
    }"
    :style="itemStyle"
  >
    <span
      v-if="usesDomSeparator"
      class="pl-breadcrumb__separator"
      aria-hidden="true"
    >
      <slot name="separator">
        <PlBreadcrumbSeparatorRenderer
          v-if="breadcrumb?.hasCustomSeparatorSlot.value && breadcrumb.renderSeparatorSlot"
          :render-fn="breadcrumb.renderSeparatorSlot"
        />
        <svg
          v-else
          class="pl-breadcrumb__chevron"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            d="M6 3.5L10.5 8L6 12.5"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </slot>
    </span>

    <PlBreadcrumbSlot
      v-if="asChild"
      :class="linkClasses"
      :disabled="resolvedDisabled"
      :current="current"
      :on-activate="handleEmitClick"
    >
      <template v-if="$slots.prefix" #prefix>
        <span class="pl-breadcrumb__prefix"><slot name="prefix" /></span>
      </template>
      <slot />
      <template v-if="$slots.suffix" #suffix>
        <span class="pl-breadcrumb__suffix"><slot name="suffix" /></span>
      </template>
    </PlBreadcrumbSlot>

    <component
      :is="resolvedTag"
      v-else
      :class="linkClasses"
      v-bind="linkAttrs"
      @click="onClick"
    >
      <span v-if="$slots.prefix" class="pl-breadcrumb__prefix">
        <slot name="prefix" />
      </span>
      <span class="pl-breadcrumb__label">
        <slot />
      </span>
      <span v-if="$slots.suffix" class="pl-breadcrumb__suffix">
        <slot name="suffix" />
      </span>
    </component>
  </li>
</template>

<script setup lang="ts">
import { computed, defineComponent, inject, useSlots, type PropType, type VNode } from 'vue';
import { BREADCRUMB_CONTEXT_KEY } from './context';
import { PlBreadcrumbSlot } from './slot';
import {
  defaultBreadcrumbItemProps,
  type BreadcrumbItemEmits,
  type BreadcrumbItemProps,
  type BreadcrumbItemSlots,
} from './props';

const PlBreadcrumbSeparatorRenderer = defineComponent({
  name: 'PlBreadcrumbSeparatorRenderer',
  props: {
    renderFn: {
      type: Function as PropType<() => VNode[]>,
      required: true,
    },
  },
  setup(slotProps) {
    return () => slotProps.renderFn();
  },
});

defineOptions({
  name: 'PlBreadcrumbItem',
});

const props = withDefaults(defineProps<BreadcrumbItemProps>(), defaultBreadcrumbItemProps());
const emit = defineEmits<BreadcrumbItemEmits>();
defineSlots<BreadcrumbItemSlots>();

const slots = useSlots();
const breadcrumb = inject(BREADCRUMB_CONTEXT_KEY, null);

const resolvedDisabled = computed(() => props.disabled ?? breadcrumb?.disabled.value ?? false);

const usesDomSeparator = computed(() => {
  if (slots.separator) {
    return true;
  }
  if (breadcrumb?.hasCustomSeparatorSlot.value) {
    return true;
  }
  return breadcrumb?.separator.value === 'chevron';
});

const resolvedTag = computed(() => {
  if (props.as) {
    return props.as;
  }
  if (props.href !== undefined) {
    return 'a';
  }
  return 'span';
});

const isAnchor = computed(() => resolvedTag.value === 'a');

const resolvedRel = computed(() => {
  if (props.rel) {
    return props.rel;
  }
  if (props.target === '_blank') {
    return 'noopener noreferrer';
  }
  return undefined;
});

const linkClasses = computed(() => [
  'pl-breadcrumb__link',
  {
    'pl-breadcrumb__link--interactive':
      isAnchor.value || Boolean(props.as) || props.asChild,
    'pl-breadcrumb__link--current': props.current,
    'pl-breadcrumb__link--disabled': resolvedDisabled.value,
    'pl-breadcrumb__link--truncate': Boolean(breadcrumb?.maxItemWidth.value) && !props.current,
  },
]);

const linkAttrs = computed<{ [key: string]: unknown }>(() => {
  const attrs: { [key: string]: unknown } = {};
  if (props.current) {
    attrs['aria-current'] = 'page';
  }
  if (isAnchor.value) {
    if (resolvedDisabled.value) {
      attrs.role = 'link';
      attrs['aria-disabled'] = 'true';
    } else {
      attrs.href = props.href;
      if (props.target) {
        attrs.target = props.target;
      }
      if (resolvedRel.value) {
        attrs.rel = resolvedRel.value;
      }
    }
  } else if (resolvedDisabled.value) {
    attrs['aria-disabled'] = 'true';
    if (props.as) {
      attrs.tabindex = -1;
    }
  }
  return attrs;
});

const itemStyle = computed(() => {
  if (breadcrumb?.maxItemWidth.value && !props.current) {
    return {
      '--pl-breadcrumb-item-max-width': breadcrumb.maxItemWidth.value,
    };
  }
  return undefined;
});

function handleEmitClick(e: MouseEvent) {
  emit('click', e);
}

function onClick(e: MouseEvent) {
  if (resolvedDisabled.value) {
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  emit('click', e);
}
</script>
