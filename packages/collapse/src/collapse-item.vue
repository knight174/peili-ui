<template>
  <!-- Custom heading mode: heading wraps button so headings are never nested inside <summary> -->
  <div
    v-if="resolvedHeadingAs"
    ref="rootRef"
    class="pl-collapse-item pl-collapse-item--heading"
    :class="itemClasses"
    :aria-busy="isBusy ? 'true' : undefined"
  >
    <div class="pl-collapse-item__header" @click="onHeadingHeaderClick">
      <component :is="resolvedHeadingAs" class="pl-collapse-item__heading">
        <button
          :id="triggerId"
          ref="triggerRef"
          type="button"
          class="pl-collapse-item__trigger"
          :aria-expanded="isOpen ? 'true' : 'false'"
          :aria-controls="panelId"
          :aria-disabled="isTriggerAriaDisabled ? 'true' : undefined"
          :aria-busy="isBusy ? 'true' : undefined"
          :disabled="resolvedDisabled"
          @click="onHeadingButtonClick"
        >
          <span
            v-if="resolvedIconPosition === 'start'"
            class="pl-collapse-item__icon"
            aria-hidden="true"
          >
            <span v-if="isBusy" class="pl-collapse-item__spinner-wrap">
              <svg class="pl-collapse-item__spinner" viewBox="0 0 16 16" fill="none">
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
            <slot v-else name="icon" :open="isOpen">
              <svg class="pl-collapse-item__chevron" viewBox="0 0 16 16" fill="none">
                <path
                  d="M4 6l4 4 4-4"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </slot>
          </span>

          <span v-if="$slots.prefix" class="pl-collapse-item__prefix">
            <slot name="prefix" />
          </span>

          <span class="pl-collapse-item__title">
            <slot name="title">{{ title }}</slot>
          </span>
        </button>
      </component>

      <!-- extra 置于触发器外，避免 button 嵌套交互元素；顺序与 details 模式一致 -->
      <span
        v-if="$slots.extra"
        class="pl-collapse-item__extra"
        data-pl-collapse-extra
        @click.stop
      >
        <slot name="extra" />
      </span>

      <!-- icon-end 放在 extra 之后，与 summary 内 title → extra → icon 顺序对齐 -->
      <span
        v-if="resolvedIconPosition === 'end'"
        class="pl-collapse-item__icon pl-collapse-item__icon--end"
        aria-hidden="true"
      >
        <span v-if="isBusy" class="pl-collapse-item__spinner-wrap">
          <svg class="pl-collapse-item__spinner" viewBox="0 0 16 16" fill="none">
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
        <slot v-else name="icon" :open="isOpen">
          <svg class="pl-collapse-item__chevron" viewBox="0 0 16 16" fill="none">
            <path
              d="M4 6l4 4 4-4"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </slot>
      </span>
    </div>

    <div
      :id="panelId"
      class="pl-collapse-item__panel"
      role="region"
      :aria-labelledby="triggerId"
      :hidden.attr="customHiddenAttr"
      @beforematch="onBeforeMatch"
    >
      <div class="pl-collapse-item__content">
        <slot />
      </div>
    </div>
  </div>

  <!-- Native <details>/<summary> mode -->
  <details
    v-else
    ref="detailsRef"
    class="pl-collapse-item"
    :class="itemClasses"
    :name="detailsGroupName"
    :open="isOpen"
    :aria-busy="isBusy ? 'true' : undefined"
    @toggle="onDetailsToggle"
  >
    <summary
      ref="summaryRef"
      class="pl-collapse-item__summary"
      :aria-disabled="isTriggerAriaDisabled ? 'true' : undefined"
      :tabindex="resolvedDisabled ? -1 : undefined"
      @click="onSummaryClick"
    >
      <span
        v-if="resolvedIconPosition === 'start'"
        class="pl-collapse-item__icon"
        aria-hidden="true"
      >
        <span v-if="isBusy" class="pl-collapse-item__spinner-wrap">
          <svg class="pl-collapse-item__spinner" viewBox="0 0 16 16" fill="none">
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
        <slot v-else name="icon" :open="isOpen">
          <svg class="pl-collapse-item__chevron" viewBox="0 0 16 16" fill="none">
            <path
              d="M4 6l4 4 4-4"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </slot>
      </span>

      <span v-if="$slots.prefix" class="pl-collapse-item__prefix">
        <slot name="prefix" />
      </span>

      <span class="pl-collapse-item__title">
        <slot name="title">{{ title }}</slot>
      </span>

      <span
        v-if="$slots.extra"
        class="pl-collapse-item__extra"
        data-pl-collapse-extra
      >
        <slot name="extra" />
      </span>

      <span
        v-if="resolvedIconPosition === 'end'"
        class="pl-collapse-item__icon pl-collapse-item__icon--end"
        aria-hidden="true"
      >
        <span v-if="isBusy" class="pl-collapse-item__spinner-wrap">
          <svg class="pl-collapse-item__spinner" viewBox="0 0 16 16" fill="none">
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
        <slot v-else name="icon" :open="isOpen">
          <svg class="pl-collapse-item__chevron" viewBox="0 0 16 16" fill="none">
            <path
              d="M4 6l4 4 4-4"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </slot>
      </span>
    </summary>

    <div class="pl-collapse-item__content">
      <slot />
    </div>
  </details>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, inject, onBeforeUnmount, ref, watch } from 'vue';
import { COLLAPSE_CONTEXT_KEY } from './context';
import {
  defaultCollapseItemProps,
  type CollapseItemEmits,
  type CollapseItemExpose,
  type CollapseItemProps,
  type CollapseItemSlots,
} from './props';

defineOptions({
  name: 'PlCollapseItem',
});

const props = withDefaults(defineProps<CollapseItemProps>(), defaultCollapseItemProps());
const emit = defineEmits<CollapseItemEmits>();
defineSlots<CollapseItemSlots>();

const collapse = inject(COLLAPSE_CONTEXT_KEY, null);
const instance = getCurrentInstance();
const instanceUid = instance?.uid ?? Math.floor(Math.random() * 1e9);

const rootRef = ref<HTMLElement | null>(null);
const detailsRef = ref<HTMLDetailsElement | null>(null);
const summaryRef = ref<HTMLElement | null>(null);
const triggerRef = ref<HTMLButtonElement | null>(null);
const standaloneOpen = ref(false);
const isToggling = ref(false);

const resolvedDisabled = computed(() => props.disabled ?? collapse?.disabled.value ?? false);
const resolvedIconPosition = computed(
  () => props.iconPosition ?? collapse?.iconPosition.value ?? 'start',
);
const resolvedHeadingAs = computed(() => props.headingAs ?? collapse?.headingAs.value);
const resolvedSearchable = computed(() => collapse?.searchable.value ?? true);
const isBusy = computed(() => props.loading || isToggling.value);

const safeKey = computed(() => String(props.name).replace(/[^a-zA-Z0-9_-]/g, '_'));
const idPrefix = computed(() => collapse?.groupName ?? `pl-collapse-${instanceUid}`);
const triggerId = computed(() => `${idPrefix.value}-trigger-${safeKey.value}-${instanceUid}`);
const panelId = computed(() => `${idPrefix.value}-panel-${safeKey.value}-${instanceUid}`);

const isOpen = computed(() => {
  if (collapse) {
    return collapse.activeKeys.value.includes(props.name);
  }
  return standaloneOpen.value;
});

const isLockedOpen = computed(() => {
  if (!collapse) {
    return false;
  }
  return collapse.accordion.value && !collapse.collapsible.value && isOpen.value;
});

const isTriggerAriaDisabled = computed(
  () => resolvedDisabled.value || isBusy.value || isLockedOpen.value,
);

const detailsGroupName = computed(() => {
  if (!collapse || !collapse.accordion.value) {
    return undefined;
  }
  return collapse.groupName;
});

const customHiddenAttr = computed<'until-found' | '' | undefined>(() => {
  if (isOpen.value) {
    return undefined;
  }
  return resolvedSearchable.value ? 'until-found' : '';
});

watch(
  isOpen,
  (nextVal, prevVal) => {
    if (prevVal !== undefined && nextVal !== prevVal) {
      emit('toggle', nextVal);
    }
  },
);

if (collapse) {
  collapse.registerItem({
    name: props.name,
    isDisabled: () => resolvedDisabled.value,
  });
}

watch(
  () => props.name,
  (nextName, prevName) => {
    if (!collapse) {
      return;
    }
    if (prevName !== undefined && prevName !== nextName) {
      collapse.unregisterItem(prevName);
    }
    collapse.registerItem({
      name: nextName,
      isDisabled: () => resolvedDisabled.value,
    });
  },
);

onBeforeUnmount(() => {
  collapse?.unregisterItem(props.name);
});

async function performToggle(forceOpen?: boolean): Promise<boolean> {
  if (resolvedDisabled.value || isBusy.value) {
    return false;
  }
  if (isLockedOpen.value && forceOpen !== true) {
    return false;
  }
  if (collapse) {
    isToggling.value = true;
    try {
      return await collapse.toggleItem(props.name, forceOpen);
    } catch (error) {
      if (import.meta.env.DEV) {
        // eslint-disable-next-line no-console
        console.warn('[PlCollapseItem] toggle rejected:', error);
      }
      return false;
    } finally {
      isToggling.value = false;
    }
  }
  const nextVal = forceOpen ?? !standaloneOpen.value;
  standaloneOpen.value = nextVal;
  return true;
}

function onSummaryClick(e: MouseEvent) {
  const target = e.target as HTMLElement | null;
  if (target?.closest('[data-pl-collapse-extra]')) {
    if (!target.closest('a[href]')) {
      e.preventDefault();
    }
    return;
  }
  // Always manage open state via Vue so controlled v-model, disabled, loading,
  // collapsible: false, and async beforeToggle stay strictly consistent
  e.preventDefault();
  performToggle();
}

function onHeadingButtonClick(e?: MouseEvent) {
  e?.stopPropagation();
  performToggle();
}

/** 点击尾部图标或标题行空白时切换；#extra 已 stopPropagation */
function onHeadingHeaderClick(e: MouseEvent) {
  const target = e.target as HTMLElement | null;
  if (!target || target.closest('[data-pl-collapse-extra]')) {
    return;
  }
  if (target.closest('.pl-collapse-item__trigger')) {
    return;
  }
  performToggle();
}

function onDetailsToggle(e: Event) {
  const details = e.target as HTMLDetailsElement | null;
  if (!details || !collapse) {
    return;
  }
  // Sync native browser toggles (e.g. Find-in-Page revealing a closed <details>)
  if (details.open !== isOpen.value) {
    if (resolvedDisabled.value || isBusy.value) {
      details.open = isOpen.value;
      return;
    }
    collapse.syncNativeToggle(props.name, details.open);
  }
}

function onBeforeMatch() {
  if (!isOpen.value && !resolvedDisabled.value) {
    if (collapse) {
      collapse.syncNativeToggle(props.name, true);
    } else {
      standaloneOpen.value = true;
    }
  }
}

const itemClasses = computed(() => ({
  'pl-collapse-item--open': isOpen.value,
  'pl-collapse-item--disabled': resolvedDisabled.value,
  'pl-collapse-item--loading': isBusy.value,
  'pl-collapse-item--locked': isLockedOpen.value,
  'pl-collapse-item--unsearchable': !resolvedSearchable.value,
}));

defineExpose<CollapseItemExpose>({
  toggle: performToggle,
  focus: () => {
    if (resolvedHeadingAs.value) {
      triggerRef.value?.focus();
    } else {
      summaryRef.value?.focus();
    }
  },
  el: () => (resolvedHeadingAs.value ? rootRef.value : detailsRef.value) ?? undefined,
});
</script>
