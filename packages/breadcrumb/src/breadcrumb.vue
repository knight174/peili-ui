<template>
  <nav
    ref="rootRef"
    class="pl-breadcrumb"
    :class="rootClasses"
    :style="rootStyle"
    :aria-label="ariaLabel"
  >
    <ol class="pl-breadcrumb__list">
      <template v-if="items && items.length > 0">
        <PlBreadcrumbItem
          v-for="(item, idx) in leadingItems"
          :key="item.key ?? `lead-${idx}`"
          :href="item.href"
          :target="item.target"
          :rel="item.rel"
          :disabled="item.disabled"
          :current="resolveIsCurrent(item, idx)"
          @click="(e) => emit('item-click', item, e)"
        >
          {{ item.label }}
        </PlBreadcrumbItem>

        <li
          v-if="shouldCollapse"
          class="pl-breadcrumb__item pl-breadcrumb__item--ellipsis"
          :class="{ 'pl-breadcrumb__item--icon-sep': usesDomSeparator }"
        >
          <span
            v-if="usesDomSeparator"
            class="pl-breadcrumb__separator"
            aria-hidden="true"
          >
            <slot name="separator">
              <svg class="pl-breadcrumb__chevron" viewBox="0 0 16 16" fill="none">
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

          <button
            type="button"
            class="pl-breadcrumb__ellipsis-btn"
            :aria-label="expandLabel"
            :disabled="disabled"
            @click="expand"
          >
            <span aria-hidden="true">…</span>
          </button>
        </li>

        <PlBreadcrumbItem
          v-for="(item, idx) in trailingItems"
          :key="item.key ?? `trail-${idx}`"
          :href="item.href"
          :target="item.target"
          :rel="item.rel"
          :disabled="item.disabled"
          :current="resolveIsCurrent(item, items.length - trailingItems.length + idx)"
          @click="(e) => emit('item-click', item, e)"
        >
          {{ item.label }}
        </PlBreadcrumbItem>
      </template>

      <slot v-else />
    </ol>
  </nav>
</template>

<script setup lang="ts">
import { computed, nextTick, provide, ref, useSlots } from 'vue';
import PlBreadcrumbItem from './breadcrumb-item.vue';
import { BREADCRUMB_CONTEXT_KEY } from './context';
import {
  defaultBreadcrumbProps,
  type BreadcrumbEmits,
  type BreadcrumbExpose,
  type BreadcrumbItemData,
  type BreadcrumbProps,
  type BreadcrumbSlots,
} from './props';

defineOptions({
  name: 'PlBreadcrumb',
});

const props = withDefaults(defineProps<BreadcrumbProps>(), defaultBreadcrumbProps());
const emit = defineEmits<BreadcrumbEmits>();
defineSlots<BreadcrumbSlots>();

const slots = useSlots();
const rootRef = ref<HTMLElement | null>(null);
const isExpanded = ref(false);

const hasCustomSeparatorSlot = computed(() => Boolean(slots.separator));
const usesDomSeparator = computed(
  () => hasCustomSeparatorSlot.value || props.separator === 'chevron',
);

const shouldCollapse = computed(() => {
  if (!props.items || isExpanded.value || !props.maxItems || props.maxItems < 2) {
    return false;
  }
  const before = Math.max(0, props.itemsBeforeCollapse);
  const after = Math.max(1, props.itemsAfterCollapse);
  return props.items.length > props.maxItems && before + after < props.items.length;
});

const leadingItems = computed<BreadcrumbItemData[]>(() => {
  if (!props.items) {
    return [];
  }
  if (!shouldCollapse.value) {
    return props.items;
  }
  return props.items.slice(0, Math.max(0, props.itemsBeforeCollapse));
});

const trailingItems = computed<BreadcrumbItemData[]>(() => {
  if (!props.items || !shouldCollapse.value) {
    return [];
  }
  const after = Math.max(1, props.itemsAfterCollapse);
  return props.items.slice(props.items.length - after);
});

function resolveIsCurrent(item: BreadcrumbItemData, index: number): boolean {
  if (item.current !== undefined) {
    return item.current;
  }
  return Boolean(props.items && index === props.items.length - 1);
}

function focusFirstRevealedItem() {
  const list = rootRef.value?.querySelector('ol.pl-breadcrumb__list');
  if (!list) {
    return;
  }
  const items = list.querySelectorAll(':scope > li.pl-breadcrumb__item');
  const focusIndex = Math.max(0, Math.floor(props.itemsBeforeCollapse || 0));
  const targetItem = items[focusIndex] as HTMLElement | undefined;
  if (!targetItem) {
    return;
  }
  const focusable = targetItem.querySelector<HTMLElement>(
    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
  );
  (focusable ?? targetItem.querySelector<HTMLElement>('.pl-breadcrumb__link'))?.focus();
}

async function expand() {
  if (isExpanded.value) {
    return;
  }
  isExpanded.value = true;
  emit('expand');
  await nextTick();
  focusFirstRevealedItem();
}

function collapse() {
  isExpanded.value = false;
}

provide(BREADCRUMB_CONTEXT_KEY, {
  separator: computed(() => props.separator),
  variant: computed(() => props.variant),
  size: computed(() => props.size),
  disabled: computed(() => props.disabled),
  maxItemWidth: computed(() => props.maxItemWidth),
  hasCustomSeparatorSlot,
  renderSeparatorSlot: slots.separator ? () => slots.separator!() : undefined,
});

const rootClasses = computed(() => [
  `pl-breadcrumb--${props.variant}`,
  `pl-breadcrumb--${props.size}`,
  {
    'pl-breadcrumb--disabled': props.disabled,
    'pl-breadcrumb--dom-sep': usesDomSeparator.value,
  },
]);

const rootStyle = computed(() => {
  if (usesDomSeparator.value) {
    return undefined;
  }
  const escaped = props.separator.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
  return {
    '--pl-breadcrumb-separator': `"${escaped}"`,
  };
});

defineExpose<BreadcrumbExpose>({
  expand,
  collapse,
  el: () => rootRef.value ?? undefined,
});
</script>
