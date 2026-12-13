<template>
  <component
    :is="resolvedTag"
    ref="rootRef"
    class="pl-collapse"
    :class="rootClasses"
    :aria-label="ariaLabel"
    :aria-labelledby="ariaLabelledby"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed, provide, ref } from 'vue';
import { COLLAPSE_CONTEXT_KEY, nextCollapseGroupName, type CollapseItemRecord } from './context';
import {
  defaultCollapseProps,
  type CollapseEmits,
  type CollapseExpose,
  type CollapseKey,
  type CollapseProps,
  type CollapseSlots,
  type CollapseValue,
} from './props';

function normalizeKeys(val: CollapseValue | undefined): CollapseKey[] {
  if (val === undefined || val === null || val === '') {
    return [];
  }
  return Array.isArray(val) ? [...val] : [val];
}

defineOptions({
  name: 'PlCollapse',
});

const props = withDefaults(defineProps<CollapseProps>(), defaultCollapseProps());
const emit = defineEmits<CollapseEmits>();
defineSlots<CollapseSlots>();

const groupName = nextCollapseGroupName();

const rootRef = ref<HTMLElement | null>(null);
const registeredItems = ref<CollapseItemRecord[]>([]);
const internalKeys = ref<CollapseKey[]>(normalizeKeys(props.defaultValue));

const isControlled = computed(() => props.modelValue !== undefined);

const activeKeys = computed<CollapseKey[]>(() => {
  const raw = isControlled.value ? normalizeKeys(props.modelValue) : internalKeys.value;
  if (props.accordion && raw.length > 1) {
    return [raw[0]];
  }
  return raw;
});

const resolvedTag = computed(() => {
  if (props.as) {
    return props.as;
  }
  if (props.ariaLabel || props.ariaLabelledby) {
    return 'section';
  }
  return 'div';
});

function formatOutput(keys: CollapseKey[]): CollapseValue {
  if (props.accordion) {
    if (Array.isArray(props.modelValue) || Array.isArray(props.defaultValue)) {
      return keys.length > 0 ? [keys[0]] : [];
    }
    return keys[0] ?? null;
  }
  return keys;
}

function commitKeys(nextKeys: CollapseKey[]) {
  if (!isControlled.value) {
    internalKeys.value = nextKeys;
  }
  const output = formatOutput(nextKeys);
  emit('update:modelValue', output);
  emit('change', output);
}

function registerItem(record: CollapseItemRecord) {
  const idx = registeredItems.value.findIndex((item) => item.name === record.name);
  if (idx >= 0) {
    registeredItems.value.splice(idx, 1, record);
  } else {
    registeredItems.value.push(record);
  }
}

function unregisterItem(name: CollapseKey) {
  const idx = registeredItems.value.findIndex((item) => item.name === name);
  if (idx >= 0) {
    registeredItems.value.splice(idx, 1);
  }
}

async function toggleItem(name: CollapseKey, forceOpen?: boolean): Promise<boolean> {
  const current = activeKeys.value;
  const currentlyOpen = current.includes(name);
  const nextOpen = forceOpen ?? !currentlyOpen;

  if (nextOpen === currentlyOpen) {
    return true;
  }
  if (!nextOpen && props.accordion && !props.collapsible) {
    return false;
  }
  if (props.beforeToggle) {
    try {
      const allowed = await props.beforeToggle(name, nextOpen);
      if (allowed === false) {
        return false;
      }
    } catch (error) {
      if (import.meta.env.DEV) {
        // eslint-disable-next-line no-console
        console.warn('[PlCollapse] beforeToggle rejected:', error);
      }
      return false;
    }
  }

  let nextKeys: CollapseKey[];
  if (props.accordion) {
    nextKeys = nextOpen ? [name] : [];
  } else if (nextOpen) {
    nextKeys = [...current, name];
  } else {
    nextKeys = current.filter((key) => key !== name);
  }

  commitKeys(nextKeys);
  return true;
}

function syncNativeToggle(name: CollapseKey, isOpen: boolean) {
  const current = activeKeys.value;
  const currentlyOpen = current.includes(name);
  if (currentlyOpen === isOpen) {
    return;
  }
  if (!isOpen && props.accordion && !props.collapsible) {
    return;
  }
  if (props.accordion) {
    commitKeys(isOpen ? [name] : []);
  } else if (isOpen) {
    commitKeys([...current, name]);
  } else {
    commitKeys(current.filter((key) => key !== name));
  }
}

function expandAll() {
  if (props.accordion) {
    return;
  }
  const enabledNames = registeredItems.value
    .filter((item) => !item.isDisabled())
    .map((item) => item.name);
  const preservedDisabledOpen = activeKeys.value.filter(
    (key) => !enabledNames.includes(key),
  );
  commitKeys([...preservedDisabledOpen, ...enabledNames]);
}

function collapseAll() {
  if (props.accordion && !props.collapsible) {
    return;
  }
  commitKeys([]);
}

provide(COLLAPSE_CONTEXT_KEY, {
  groupName,
  activeKeys,
  accordion: computed(() => props.accordion),
  collapsible: computed(() => props.collapsible),
  variant: computed(() => props.variant),
  size: computed(() => props.size),
  iconPosition: computed(() => props.iconPosition),
  disabled: computed(() => props.disabled),
  searchable: computed(() => props.searchable),
  headingAs: computed(() => props.headingAs),
  registerItem,
  unregisterItem,
  toggleItem,
  syncNativeToggle,
});

const rootClasses = computed(() => [
  `pl-collapse--${props.variant}`,
  // 避免 size=default 与 variant=default 共用 --default 类名导致样式串台
  props.size !== 'default' ? `pl-collapse--${props.size}` : undefined,
  {
    'pl-collapse--accordion': props.accordion,
    'pl-collapse--disabled': props.disabled,
    'pl-collapse--unsearchable': !props.searchable,
  },
]);

defineExpose<CollapseExpose>({
  toggle: toggleItem,
  expandAll,
  collapseAll,
  el: () => rootRef.value ?? undefined,
});
</script>
