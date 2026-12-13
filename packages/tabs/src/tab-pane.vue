<template>
  <div
    :id="panelId"
    ref="panelRef"
    class="pl-tabs__panel"
    :class="{ 'pl-tabs__panel--active': isActive }"
    role="tabpanel"
    :aria-labelledby="tabId"
    :tabindex="isActive ? 0 : undefined"
    :hidden.attr="hiddenAttr"
    @beforematch="onBeforeMatch"
  >
    <div v-if="shouldRenderContent" class="pl-tabs__panel-inner">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  getCurrentInstance,
  inject,
  onBeforeUnmount,
  onMounted,
  ref,
  useSlots,
  watch,
} from 'vue';
import { TABS_CONTEXT_KEY, type TabPaneRegistration } from './context';
import { defaultTabPaneProps, type TabPaneProps, type TabPaneSlots } from './props';

defineOptions({
  name: 'PlTabPane',
});

const props = withDefaults(defineProps<TabPaneProps>(), defaultTabPaneProps());
defineSlots<TabPaneSlots>();

const slots = useSlots();
const instance = getCurrentInstance();
const uid = instance?.uid ?? Math.floor(Math.random() * 1e9);

const tabs = inject(TABS_CONTEXT_KEY, null);
const panelRef = ref<HTMLElement | null>(null);

const safeKey = computed(() => String(props.name).replace(/[^a-zA-Z0-9_-]/g, '_'));
const tabId = computed(() => `${tabs?.idPrefix ?? 'pl-tabs'}-tab-${safeKey.value}-${uid}`);
const panelId = computed(() => `${tabs?.idPrefix ?? 'pl-tabs'}-panel-${safeKey.value}-${uid}`);

const isActive = computed(() => tabs?.activeName.value === props.name);
const hasBeenActivated = ref(isActive.value);

watch(
  isActive,
  (active) => {
    if (active) {
      hasBeenActivated.value = true;
    }
  },
  { immediate: true },
);

const shouldRenderContent = computed(() => {
  if (tabs?.destroyInactive.value) {
    return isActive.value;
  }
  if (props.lazy) {
    return hasBeenActivated.value || isActive.value;
  }
  return true;
});

const hiddenAttr = computed<'until-found' | '' | undefined>(() => {
  if (isActive.value) {
    return undefined;
  }
  if (tabs?.searchable.value && !tabs?.destroyInactive.value) {
    return 'until-found';
  }
  return '';
});

function buildRegistration(): TabPaneRegistration {
  return {
    uid,
    name: props.name,
    label: props.label,
    disabled: props.disabled,
    closable: props.closable,
    closeLabel: props.closeLabel,
    loading: props.loading,
    tabId: tabId.value,
    panelId: panelId.value,
    getPanelEl: () => panelRef.value,
    renderLabel: slots.label ? () => slots.label!() : undefined,
    renderPrefix: slots.prefix ? () => slots.prefix!() : undefined,
    renderSuffix: slots.suffix ? () => slots.suffix!() : undefined,
  };
}

if (tabs) {
  tabs.registerPane(buildRegistration());
}

watch(
  () => [
    props.name,
    props.label,
    props.disabled,
    props.closable,
    props.closeLabel,
    props.loading,
    tabId.value,
    panelId.value,
  ],
  () => {
    tabs?.updatePane(uid, buildRegistration());
  },
);

onMounted(() => {
  tabs?.updatePane(uid, buildRegistration());
});

onBeforeUnmount(() => {
  tabs?.unregisterPane(uid);
});

function onBeforeMatch() {
  if (!isActive.value) {
    tabs?.selectPane(props.name, true);
  }
}
</script>
