<template>
  <div
    ref="rootRef"
    class="pl-tabs"
    :class="rootClasses"
    :aria-busy="isBusy ? 'true' : undefined"
  >
    <div class="pl-tabs__header">
      <div v-if="$slots.prefix" class="pl-tabs__prefix">
        <slot name="prefix" />
      </div>

      <div
        ref="listRef"
        class="pl-tabs__list"
        :class="listClasses"
        role="tablist"
        :aria-label="ariaLabel"
        :aria-orientation="orientation"
        focusgroup="tablist nomemory"
        @keydown="onTablistKeydown"
      >
        <div
          v-for="pane in orderedPanes"
          :key="pane.uid"
          class="pl-tabs__tab-item"
          :class="{
            'pl-tabs__tab-item--active': isPaneActive(pane),
            'pl-tabs__tab-item--disabled': isPaneDisabled(pane),
            'pl-tabs__tab-item--closable': isPaneClosable(pane),
          }"
          role="presentation"
        >
          <button
            :id="pane.tabId"
            :ref="(el) => setTabRef(pane.name, el as HTMLButtonElement | null)"
            type="button"
            role="tab"
            class="pl-tabs__trigger"
            :class="{
              'pl-tabs__trigger--disabled': isPaneDisabled(pane),
              'pl-tabs__trigger--loading': pane.loading,
            }"
            :aria-selected="isPaneActive(pane) ? 'true' : 'false'"
            :aria-disabled="isPaneDisabled(pane) || isBusy ? 'true' : undefined"
            :aria-busy="pane.loading ? 'true' : undefined"
            :tabindex="getTabIndex(pane)"
            :focusgroupstart="isPaneActive(pane) ? '' : undefined"
            @click="(e) => onTabClick(pane, e)"
          >
            <span v-if="pane.loading" class="pl-tabs__spinner-wrap" aria-hidden="true">
              <svg class="pl-tabs__spinner" viewBox="0 0 16 16" fill="none">
                <circle
                  cx="8"
                  cy="8"
                  r="6"
                  stroke="currentColor"
                  stroke-opacity="0.25"
                  stroke-width="2"
                />
                <path
                  d="M14 8a6 6 0 0 0-6-6"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                />
              </svg>
            </span>
            <span v-else-if="pane.renderPrefix" class="pl-tabs__trigger-prefix">
              <PlTabSlotRenderer :render-fn="pane.renderPrefix" />
            </span>
            <span class="pl-tabs__trigger-label">
              <PlTabSlotRenderer v-if="pane.renderLabel" :render-fn="pane.renderLabel" />
              <template v-else>{{ pane.label }}</template>
            </span>
            <span v-if="pane.renderSuffix" class="pl-tabs__trigger-suffix">
              <PlTabSlotRenderer :render-fn="pane.renderSuffix" />
            </span>
          </button>

          <button
            v-if="isPaneClosable(pane)"
            type="button"
            class="pl-tabs__close"
            tabindex="-1"
            :aria-label="pane.closeLabel || `关闭 ${pane.label || pane.name}`"
            :disabled="isPaneDisabled(pane) || isBusy"
            @click="onTabRemove(pane)"
          >
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M4.5 4.5l7 7m0-7l-7 7"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <button
        v-if="addable"
        type="button"
        class="pl-tabs__add"
        :aria-label="addLabel"
        :disabled="disabled || isBusy"
        @click="onTabAdd"
      >
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M8 3.5v9M3.5 8h9"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
      </button>

      <div v-if="isBusy" class="pl-tabs__loading" aria-hidden="true">
        <slot name="loading">
          <svg class="pl-tabs__spinner" viewBox="0 0 16 16" fill="none">
            <circle
              cx="8"
              cy="8"
              r="6"
              stroke="currentColor"
              stroke-opacity="0.25"
              stroke-width="2"
            />
            <path
              d="M14 8a6 6 0 0 0-6-6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </slot>
      </div>

      <div v-if="$slots.suffix" class="pl-tabs__suffix">
        <slot name="suffix" />
      </div>
    </div>

    <div class="pl-tabs__panels">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  defineComponent,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  watch,
  type PropType,
  type VNode,
} from 'vue';
import { TABS_CONTEXT_KEY, nextTabsIdPrefix, type TabPaneRegistration } from './context';
import {
  defaultTabsProps,
  type TabKey,
  type TabsEmits,
  type TabsExpose,
  type TabsProps,
  type TabsSlots,
} from './props';

const PlTabSlotRenderer = defineComponent({
  name: 'PlTabSlotRenderer',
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
  name: 'PlTabs',
});

const props = withDefaults(defineProps<TabsProps>(), defaultTabsProps());
const emit = defineEmits<TabsEmits>();
defineSlots<TabsSlots>();

const idPrefix = nextTabsIdPrefix();

const rootRef = ref<HTMLElement | null>(null);
const listRef = ref<HTMLElement | null>(null);
const panesMap = ref<TabPaneRegistration[]>([]);
const panesVersion = ref(0);
const tabButtonRefs = new Map<TabKey, HTMLButtonElement>();
const internalValue = ref<TabKey | undefined>(props.defaultValue);
const isLeaving = ref(false);
const hasMoreStart = ref(false);
const hasMoreEnd = ref(false);

const isControlled = computed(() => props.modelValue !== undefined);
const isBusy = computed(() => props.loading || isLeaving.value);
const isVertical = computed(() => props.position === 'left' || props.position === 'right');
const orientation = computed<'horizontal' | 'vertical'>(() => {
  if (isVertical.value) {
    return 'vertical';
  }
  return 'horizontal';
});

const orderedPanes = computed<TabPaneRegistration[]>(() => {
  // Read panesVersion so DOM-order resort re-runs after pane mount/update/unmount
  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  panesVersion.value;
  const list = [...panesMap.value];
  list.sort((a, b) => {
    const elA = a.getPanelEl();
    const elB = b.getPanelEl();
    if (!elA || !elB || elA === elB) {
      return 0;
    }
    const pos = elA.compareDocumentPosition(elB);
    // eslint-disable-next-line no-bitwise
    if (pos & Node.DOCUMENT_POSITION_FOLLOWING) {
      return -1;
    }
    // eslint-disable-next-line no-bitwise
    if (pos & Node.DOCUMENT_POSITION_PRECEDING) {
      return 1;
    }
    return 0;
  });
  return list;
});

function isPaneDisabled(pane: TabPaneRegistration): boolean {
  return pane.disabled ?? props.disabled;
}

function isPaneClosable(pane: TabPaneRegistration): boolean {
  return pane.closable ?? props.closable;
}

const activeName = computed<TabKey | undefined>(() => {
  if (isControlled.value) {
    return props.modelValue;
  }
  if (internalValue.value !== undefined) {
    return internalValue.value;
  }
  const firstEnabled = orderedPanes.value.find((pane) => !isPaneDisabled(pane));
  return firstEnabled?.name ?? orderedPanes.value[0]?.name;
});

function isPaneActive(pane: TabPaneRegistration): boolean {
  return activeName.value === pane.name;
}

function getTabIndex(pane: TabPaneRegistration): number {
  if (isPaneDisabled(pane)) {
    return -1;
  }
  if (isPaneActive(pane)) {
    return 0;
  }
  // If current active pane is disabled or missing, allow first enabled pane to enter tab order
  const activePane = orderedPanes.value.find((item) => isPaneActive(item));
  if (!activePane || isPaneDisabled(activePane)) {
    const firstEnabled = orderedPanes.value.find((item) => !isPaneDisabled(item));
    return firstEnabled?.uid === pane.uid ? 0 : -1;
  }
  return -1;
}

function setTabRef(name: TabKey, el: HTMLButtonElement | null) {
  if (el) {
    tabButtonRefs.set(name, el);
  } else {
    tabButtonRefs.delete(name);
  }
}

function registerPane(pane: TabPaneRegistration) {
  const idx = panesMap.value.findIndex((item) => item.uid === pane.uid);
  if (idx >= 0) {
    panesMap.value.splice(idx, 1, pane);
  } else {
    panesMap.value.push(pane);
  }
  panesVersion.value += 1;
}

function updatePane(uid: number, pane: TabPaneRegistration) {
  const idx = panesMap.value.findIndex((item) => item.uid === uid);
  if (idx >= 0) {
    panesMap.value.splice(idx, 1, pane);
    panesVersion.value += 1;
  }
}

function unregisterPane(uid: number) {
  const idx = panesMap.value.findIndex((item) => item.uid === uid);
  if (idx >= 0) {
    const removed = panesMap.value[idx];
    tabButtonRefs.delete(removed.name);
    panesMap.value.splice(idx, 1);
    panesVersion.value += 1;
  }
}

function scrollActiveTabIntoView(name: TabKey | undefined) {
  if (name === undefined) {
    return;
  }
  const btn = tabButtonRefs.get(name);
  if (!btn || typeof btn.scrollIntoView !== 'function') {
    return;
  }
  try {
    btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  } catch {
    // Ignore unsupported options in older environments
  }
}

async function selectPane(name: TabKey, force = false): Promise<boolean> {
  const target = orderedPanes.value.find((pane) => pane.name === name);
  if (!target) {
    return false;
  }
  if (!force && (isBusy.value || isPaneDisabled(target))) {
    return false;
  }
  if (activeName.value === name) {
    return true;
  }
  if (!force && props.beforeLeave) {
    isLeaving.value = true;
    try {
      const allowed = await props.beforeLeave(name, activeName.value);
      if (allowed === false) {
        return false;
      }
    } catch (error) {
      if (import.meta.env.DEV) {
        // eslint-disable-next-line no-console
        console.warn('[PlTabs] beforeLeave rejected:', error);
      }
      return false;
    } finally {
      isLeaving.value = false;
    }
  }
  if (!isControlled.value) {
    internalValue.value = name;
  }
  emit('update:modelValue', name);
  emit('change', name);
  nextTick(() => {
    scrollActiveTabIntoView(name);
  });
  return true;
}

function focusTab(name?: TabKey) {
  const targetKey = name ?? activeName.value;
  if (targetKey === undefined) {
    return;
  }
  const btn = tabButtonRefs.get(targetKey);
  btn?.focus();
}

function onTabClick(pane: TabPaneRegistration, e: MouseEvent) {
  if (isBusy.value || isPaneDisabled(pane)) {
    e.preventDefault();
    return;
  }
  emit('tab-click', pane.name, e);
  selectPane(pane.name);
}

function resolveNeighborTab(pane: TabPaneRegistration): TabKey | undefined {
  const enabledPanes = orderedPanes.value.filter((item) => !isPaneDisabled(item));
  const currentIndex = enabledPanes.findIndex((item) => item.name === pane.name);
  if (currentIndex < 0) {
    return undefined;
  }
  const neighbor = enabledPanes[currentIndex + 1] ?? enabledPanes[currentIndex - 1];
  return neighbor && neighbor.name !== pane.name ? neighbor.name : undefined;
}

function onTabRemove(pane: TabPaneRegistration) {
  if (isBusy.value || isPaneDisabled(pane)) {
    return;
  }
  const removedName = pane.name;
  const neighborName = resolveNeighborTab(pane);
  emit('tab-remove', removedName);
  nextTick(() => {
    // Parent may intercept removal; only move focus after the tab actually unmounts
    if (tabButtonRefs.has(removedName)) {
      return;
    }
    if (neighborName !== undefined && tabButtonRefs.has(neighborName)) {
      focusTab(neighborName);
      return;
    }
    const remaining = orderedPanes.value.find((item) => !isPaneDisabled(item));
    if (remaining) {
      focusTab(remaining.name);
    }
  });
}

function onTabAdd() {
  if (props.disabled || isBusy.value) {
    return;
  }
  emit('tab-add');
}

function isRtl(): boolean {
  const el = listRef.value;
  if (!el || typeof window === 'undefined' || typeof window.getComputedStyle !== 'function') {
    return false;
  }
  return window.getComputedStyle(el).direction === 'rtl';
}

function onTablistKeydown(e: KeyboardEvent) {
  const enabledPanes = orderedPanes.value.filter((pane) => !isPaneDisabled(pane));
  if (enabledPanes.length === 0) {
    return;
  }

  const target = e.target as HTMLElement | null;
  if (!target || target.getAttribute('role') !== 'tab') {
    return;
  }

  const currentIndex = enabledPanes.findIndex(
    (pane) => tabButtonRefs.get(pane.name) === target || pane.tabId === target.id,
  );
  if (currentIndex < 0) {
    return;
  }

  if (e.key === 'Delete' || e.key === 'Backspace') {
    const currentPane = enabledPanes[currentIndex];
    if (isPaneClosable(currentPane) && !isBusy.value) {
      e.preventDefault();
      onTabRemove(currentPane);
    }
    return;
  }

  const rtl = !isVertical.value && isRtl();
  let nextKey = 'ArrowRight';
  let prevKey = 'ArrowLeft';
  if (isVertical.value) {
    nextKey = 'ArrowDown';
    prevKey = 'ArrowUp';
  } else if (rtl) {
    nextKey = 'ArrowLeft';
    prevKey = 'ArrowRight';
  }

  let nextIndex = -1;
  if (e.key === nextKey) {
    if (currentIndex + 1 < enabledPanes.length) {
      nextIndex = currentIndex + 1;
    } else if (props.loop) {
      nextIndex = 0;
    }
  } else if (e.key === prevKey) {
    if (currentIndex - 1 >= 0) {
      nextIndex = currentIndex - 1;
    } else if (props.loop) {
      nextIndex = enabledPanes.length - 1;
    }
  } else if (e.key === 'Home') {
    nextIndex = 0;
  } else if (e.key === 'End') {
    nextIndex = enabledPanes.length - 1;
  } else {
    return;
  }

  if (nextIndex < 0 || nextIndex === currentIndex) {
    if (e.key === nextKey || e.key === prevKey || e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
    }
    return;
  }

  e.preventDefault();
  const nextPane = enabledPanes[nextIndex];
  const nextBtn = tabButtonRefs.get(nextPane.name);
  nextBtn?.focus();

  if (props.activation === 'automatic') {
    selectPane(nextPane.name);
  }
}

// Scroll fade IntersectionObserver fallback when scroll-driven animations are unsupported
let overflowObserver: IntersectionObserver | null = null;

function setupOverflowObserver() {
  overflowObserver?.disconnect();
  overflowObserver = null;
  hasMoreStart.value = false;
  hasMoreEnd.value = false;

  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return;
  }
  if (typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('animation-timeline', 'scroll()')) {
    return;
  }

  const scroller = listRef.value;
  if (!scroller || !scroller.firstElementChild || !scroller.lastElementChild) {
    return;
  }
  const first = scroller.firstElementChild;
  const last = scroller.lastElementChild;

  overflowObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, intersectionRatio }) => {
        if (target === first) {
          hasMoreStart.value = intersectionRatio < 1;
        }
        if (target === last) {
          hasMoreEnd.value = intersectionRatio < 1;
        }
      });
    },
    { root: scroller, threshold: 1, rootMargin: '1px' },
  );
  overflowObserver.observe(first);
  overflowObserver.observe(last);
}

watch(
  () => [orderedPanes.value.length, props.position],
  () => {
    nextTick(() => {
      setupOverflowObserver();
    });
  },
);

watch(
  () => activeName.value,
  (val) => {
    nextTick(() => {
      scrollActiveTabIntoView(val);
    });
  },
);

onMounted(() => {
  setupOverflowObserver();
});

onBeforeUnmount(() => {
  overflowObserver?.disconnect();
  overflowObserver = null;
});

provide(TABS_CONTEXT_KEY, {
  idPrefix,
  activeName,
  disabled: computed(() => props.disabled),
  loading: isBusy,
  closable: computed(() => props.closable),
  searchable: computed(() => props.searchable),
  destroyInactive: computed(() => props.destroyInactive),
  registerPane,
  updatePane,
  unregisterPane,
  selectPane,
  panesVersion,
});

const rootClasses = computed(() => [
  `pl-tabs--${props.variant}`,
  `pl-tabs--${props.size}`,
  `pl-tabs--${props.position}`,
  {
    'pl-tabs--vertical': isVertical.value,
    'pl-tabs--stretch': props.stretch,
    'pl-tabs--disabled': props.disabled,
    'pl-tabs--loading': isBusy.value,
  },
]);

const listClasses = computed(() => ({
  'pl-tabs__list--more-start': hasMoreStart.value,
  'pl-tabs__list--more-end': hasMoreEnd.value,
}));

defineExpose<TabsExpose>({
  select: (name: TabKey) => selectPane(name),
  focusTab,
  el: () => rootRef.value ?? undefined,
});
</script>
