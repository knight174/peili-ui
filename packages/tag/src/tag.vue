<script setup lang="ts">
import {
  computed,
  inject,
  ref,
  useAttrs,
  useSlots,
  watch,
  type CSSProperties,
  type ComponentPublicInstance,
} from 'vue';
import { PlIcon } from '@peili-ui/icon';
import {
  defaultTagProps,
  type TagAppearance,
  type TagEmits,
  type TagExpose,
  type TagProps,
  type TagSize,
  type TagSlots,
  type TagVariant,
} from './props';
import { TAG_GROUP_CONTEXT_KEY } from './context';
import { PlTagSlot } from './slot';

defineOptions({
  name: 'PlTag',
  inheritAttrs: false,
});

const props = withDefaults(defineProps<TagProps>(), defaultTagProps());
const emit = defineEmits<TagEmits>();
defineSlots<TagSlots>();

const attrs = useAttrs();
const slots = useSlots();
const tagGroup = inject(TAG_GROUP_CONTEXT_KEY, null);

const rootElRef = ref<HTMLElement>();
const innerVisible = ref(props.visible ?? true);
const innerChecked = ref(props.defaultChecked);
const closingLoading = ref(false);

const isVisibleControlled = computed(() => props.visible !== undefined);
const resolvedVisible = computed(() => (
  isVisibleControlled.value ? Boolean(props.visible) : innerVisible.value
));

watch(
  () => props.visible,
  val => {
    if (val !== undefined) {
      innerVisible.value = val;
    }
  },
);

const resolvedVariant = computed<TagVariant>(
  () => props.variant ?? tagGroup?.variant.value ?? 'default',
);
const resolvedAppearance = computed<TagAppearance>(
  () => props.appearance ?? tagGroup?.appearance.value ?? 'soft',
);
const resolvedSize = computed<TagSize>(() => props.size ?? tagGroup?.size.value ?? 'default');
const resolvedRound = computed(() => props.round ?? tagGroup?.round.value ?? false);
const resolvedBordered = computed(() => props.bordered ?? tagGroup?.bordered.value ?? true);
const resolvedClosable = computed(() => props.closable ?? tagGroup?.closable.value ?? false);
const resolvedDisabled = computed(() => props.disabled ?? tagGroup?.disabled.value ?? false);
const resolvedLoading = computed(() => Boolean(props.loading) || closingLoading.value);
const isBlocked = computed(() => resolvedDisabled.value || resolvedLoading.value);

const isGroupSelectable = computed(
  () => Boolean(tagGroup?.selectable.value) && props.value !== undefined,
);
const isCheckable = computed(() => Boolean(props.checkable) || isGroupSelectable.value);

const resolvedChecked = computed(() => {
  if (isGroupSelectable.value && props.value !== undefined && tagGroup) {
    return tagGroup.isValueSelected(props.value);
  }
  if (props.checked !== undefined) {
    return props.checked;
  }
  return innerChecked.value;
});

const isLink = computed(() => Boolean(props.href));

const resolvedTag = computed(() => {
  if (props.as) {
    return props.as;
  }
  if (isLink.value) {
    return 'a';
  }
  if (isCheckable.value && !resolvedClosable.value) {
    return 'button';
  }
  return 'span';
});

const isNativeButton = computed(() => resolvedTag.value === 'button');
const isNativeAnchor = computed(() => resolvedTag.value === 'a');

const resolvedRel = computed(() => {
  if (props.rel) {
    return props.rel;
  }
  if (props.target === '_blank') {
    return 'noopener noreferrer';
  }
  return undefined;
});

const hasIcon = computed(() => Boolean(slots.icon) || Boolean(props.icon));

const contentStyle = computed<CSSProperties | undefined>(() => {
  if (props.maxWidth === undefined) {
    return undefined;
  }
  const value = typeof props.maxWidth === 'number' ? `${props.maxWidth}px` : props.maxWidth;
  return { maxInlineSize: value };
});

const rootClasses = computed(() => [
  'pl-tag',
  `pl-tag--${resolvedVariant.value}`,
  `pl-tag--${resolvedAppearance.value}`,
  resolvedSize.value !== 'default' ? `pl-tag--${resolvedSize.value}` : '',
  {
    'pl-tag--round': resolvedRound.value,
    'pl-tag--borderless': !resolvedBordered.value,
    'pl-tag--closable': resolvedClosable.value,
    'pl-tag--checkable': isCheckable.value,
    'pl-tag--checked': isCheckable.value && resolvedChecked.value,
    'pl-tag--interactive': isLink.value || isCheckable.value,
    'pl-tag--disabled': resolvedDisabled.value,
    'pl-tag--loading': resolvedLoading.value,
  },
]);

const rootAttrs = computed(() => {
  const result: { [key: string]: unknown } = {
    ...attrs,
    class: [rootClasses.value, attrs.class],
    'aria-busy': resolvedLoading.value ? 'true' : undefined,
  };

  if (isNativeButton.value) {
    result.type = 'button';
    result.disabled = resolvedDisabled.value ? true : undefined;
    if (resolvedLoading.value) {
      result['aria-disabled'] = 'true';
    }
    if (isCheckable.value) {
      result['aria-pressed'] = resolvedChecked.value ? 'true' : 'false';
    }
  } else if (isNativeAnchor.value) {
    result.href = isBlocked.value ? undefined : props.href;
    result.target = props.target;
    result.rel = resolvedRel.value;
    if (isBlocked.value) {
      result['aria-disabled'] = 'true';
      result.tabindex = -1;
    }
  } else {
    if (isCheckable.value) {
      result.role = 'button';
      result.tabindex = isBlocked.value ? -1 : 0;
      result['aria-pressed'] = resolvedChecked.value ? 'true' : 'false';
    }
    if (isBlocked.value) {
      result['aria-disabled'] = 'true';
    }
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

function toggleChecked() {
  if (!isCheckable.value || isBlocked.value) {
    return;
  }
  if (isGroupSelectable.value && props.value !== undefined && tagGroup) {
    const next = !resolvedChecked.value;
    tagGroup.toggleValue(props.value);
    emit('update:checked', next);
    emit('change', next);
    return;
  }
  const next = !resolvedChecked.value;
  if (props.checked === undefined) {
    innerChecked.value = next;
  }
  emit('update:checked', next);
  emit('change', next);
}

function onClick(e: MouseEvent) {
  if (isBlocked.value) {
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  if (isCheckable.value) {
    toggleChecked();
  }
  emit('click', e);
}

function onKeydown(e: KeyboardEvent) {
  if (isNativeButton.value || isNativeAnchor.value || !isCheckable.value) {
    return;
  }
  if (isBlocked.value) {
    return;
  }
  if (e.key === 'Enter') {
    toggleChecked();
  } else if (e.key === ' ') {
    e.preventDefault();
  }
}

function onKeyup(e: KeyboardEvent) {
  if (isNativeButton.value || isNativeAnchor.value || !isCheckable.value) {
    return;
  }
  if (isBlocked.value) {
    return;
  }
  if (e.key === ' ') {
    toggleChecked();
  }
}

async function handleClose(e?: MouseEvent): Promise<boolean> {
  if (e) {
    e.stopPropagation();
    e.preventDefault();
  }
  if (isBlocked.value) {
    return false;
  }
  if (props.beforeClose) {
    try {
      const result = props.beforeClose();
      if (result instanceof Promise) {
        closingLoading.value = true;
        const allowed = await result;
        closingLoading.value = false;
        if (allowed === false) {
          return false;
        }
      } else if (result === false) {
        return false;
      }
    } catch {
      closingLoading.value = false;
      return false;
    }
  }

  if (!isVisibleControlled.value) {
    innerVisible.value = false;
  }
  emit('update:visible', false);
  emit('close', e);
  return true;
}

defineExpose<TagExpose>({
  el: () => rootElRef.value,
  close: () => handleClose(),
  toggle: toggleChecked,
});
</script>

<template>
  <PlTagSlot
    v-if="resolvedVisible && asChild"
    :disabled="resolvedDisabled"
    :loading="resolvedLoading"
    :href="href"
    :target="target"
    :rel="resolvedRel"
    :set-el-ref="setRootRef"
    :on-activate="onClick"
    v-bind="rootAttrs"
  >
    <slot />
  </PlTagSlot>
  <component
    :is="resolvedTag"
    v-else-if="resolvedVisible"
    :ref="setRootRef"
    v-bind="rootAttrs"
    @click="onClick"
    @keydown="onKeydown"
    @keyup="onKeyup"
  >
    <span v-if="resolvedLoading" class="pl-tag__loading" aria-hidden="true">
      <slot name="loading">
        <svg class="pl-tag__spinner" viewBox="0 0 16 16" fill="none">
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
    </span>
    <span v-if="$slots.prefix" class="pl-tag__prefix">
      <slot name="prefix" />
    </span>
    <span v-if="!resolvedLoading && hasIcon" class="pl-tag__icon" aria-hidden="true">
      <slot name="icon">
        <PlIcon v-if="icon" :name="icon" />
      </slot>
    </span>
    <span
      class="pl-tag__content"
      :class="{ 'pl-tag__content--truncate': maxWidth !== undefined }"
      :style="contentStyle"
    >
      <slot />
    </span>
    <span v-if="$slots.suffix" class="pl-tag__suffix">
      <slot name="suffix" />
    </span>
    <button
      v-if="resolvedClosable"
      type="button"
      class="pl-tag__close"
      :disabled="isBlocked"
      :aria-label="closeLabel"
      @click="handleClose"
    >
      <slot name="close-icon">
        <PlIcon name="close" />
      </slot>
    </button>
  </component>
</template>
