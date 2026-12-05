<script setup lang="ts">
import {
  Comment,
  Fragment,
  Text,
  computed,
  inject,
  isVNode,
  onBeforeUnmount,
  ref,
  useSlots,
  watch,
  type VNode,
} from 'vue';
import { PlPopup, type PopupExpose } from '@peili-ui/popup';
import { Z_INDEX } from '@peili-ui/shared';
import {
  defaultTooltipProps,
  type TooltipEmits,
  type TooltipExpose,
  type TooltipPlacement,
  type TooltipProps,
  type TooltipSize,
  type TooltipSlots,
  type TooltipTrigger,
  type TooltipVariant,
} from './props';
import { nextTooltipId, TOOLTIP_GROUP_CONTEXT_KEY } from './context';
import { PlTooltipTrigger } from './trigger';

function hasRenderableNodes(nodes: VNode[] | undefined): boolean {
  if (!nodes || nodes.length === 0) {
    return false;
  }
  return nodes.some((node) => {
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

defineOptions({
  name: 'PlTooltip',
});

const props = withDefaults(
  defineProps<TooltipProps>(),
  defaultTooltipProps(),
);

const emit = defineEmits<TooltipEmits>();

defineSlots<TooltipSlots>();

const slots = useSlots();
const tooltipGroup = inject(TOOLTIP_GROUP_CONTEXT_KEY, null);

const tooltipId = nextTooltipId();
const popupRef = ref<PopupExpose>();
const uncontrolledVisible = ref(false);

const isControlled = computed(() => props.visible !== undefined);
const isOpen = computed(() => (
  isControlled.value ? !!props.visible : uncontrolledVisible.value
));

const resolvedVariant = computed<TooltipVariant>(
  () => props.variant ?? tooltipGroup?.variant.value ?? 'default',
);
const resolvedSize = computed<TooltipSize>(
  () => props.size ?? tooltipGroup?.size.value ?? 'default',
);
const resolvedPlacement = computed<TooltipPlacement>(
  () => props.placement ?? tooltipGroup?.placement.value ?? 'top',
);
const resolvedTrigger = computed<TooltipTrigger | TooltipTrigger[]>(
  () => props.trigger ?? tooltipGroup?.trigger.value ?? ['hover', 'focus'],
);
const resolvedDisabled = computed<boolean>(
  () => props.disabled ?? tooltipGroup?.disabled.value ?? false,
);
const resolvedOpenDelay = computed<number>(
  () => props.openDelay ?? tooltipGroup?.openDelay.value ?? 0,
);
const resolvedCloseDelay = computed<number>(
  () => props.closeDelay ?? tooltipGroup?.closeDelay.value ?? 100,
);
const resolvedShowArrow = computed<boolean>(
  () => props.showArrow ?? tooltipGroup?.showArrow.value ?? true,
);
const resolvedInteractive = computed<boolean>(
  () => props.interactive ?? tooltipGroup?.interactive.value ?? true,
);
const resolvedMaxWidth = computed<number | string | undefined>(
  () => props.maxWidth ?? tooltipGroup?.maxWidth.value,
);

const effectiveOpenDelay = computed<number>(() => (
  tooltipGroup?.isSkipDelayActive.value ? 0 : resolvedOpenDelay.value
));

const triggerList = computed<TooltipTrigger[]>(() => (
  Array.isArray(resolvedTrigger.value)
    ? resolvedTrigger.value
    : [resolvedTrigger.value]
));

const isClickTrigger = computed(() => triggerList.value.includes('click'));
const hasFocusTrigger = computed(() => triggerList.value.includes('focus'));

const hasContentSlot = computed(() => hasRenderableNodes(slots.content?.()));
const hasPrefixSlot = computed(() => hasRenderableNodes(slots.prefix?.()));
const hasSuffixSlot = computed(() => hasRenderableNodes(slots.suffix?.()));
const hasContent = computed(() => (
  props.content.trim().length > 0
  || hasContentSlot.value
  || hasPrefixSlot.value
  || hasSuffixSlot.value
));

const effectiveDisabled = computed(() => resolvedDisabled.value || !hasContent.value);

const isAriaActive = computed(() => (
  !effectiveDisabled.value && (!props.destroyOnClose || isOpen.value)
));

const plainContentText = computed(() => (
  hasContentSlot.value || hasPrefixSlot.value || hasSuffixSlot.value
    ? ''
    : props.content
));

const popupClasses = computed(() => {
  const result = ['pl-tooltip', `pl-tooltip--${resolvedVariant.value}`];
  if (resolvedSize.value !== 'default') {
    result.push(`pl-tooltip--${resolvedSize.value}`);
  }
  return result;
});

const popupStyle = computed(() => {
  if (resolvedMaxWidth.value === undefined) {
    return undefined;
  }
  const value = typeof resolvedMaxWidth.value === 'number'
    ? `${resolvedMaxWidth.value}px`
    : resolvedMaxWidth.value;
  return { '--pl-tooltip-max-width': value };
});

function close() {
  popupRef.value?.close();
}

function open() {
  if (effectiveDisabled.value) {
    return;
  }
  popupRef.value?.open();
}

function updatePosition() {
  popupRef.value?.updatePosition();
}

function syncGroupState(next: boolean) {
  if (!tooltipGroup) {
    return;
  }
  if (next) {
    tooltipGroup.registerOpen(tooltipId, close);
  } else {
    tooltipGroup.registerClose(tooltipId);
  }
}

function onVisibleUpdate(next: boolean) {
  if (!isControlled.value) {
    uncontrolledVisible.value = next;
  }
  syncGroupState(next);
  emit('update:visible', next);
  emit('visible-change', next);
}

watch(
  () => props.visible,
  (next) => {
    if (next !== undefined) {
      syncGroupState(!!next);
    }
  },
  { immediate: true },
);

onBeforeUnmount(() => {
  tooltipGroup?.unregister(tooltipId);
});

defineExpose<TooltipExpose>({
  open,
  close,
  updatePosition,
});
</script>

<template>
  <PlPopup
    ref="popupRef"
    :visible="visible"
    :trigger="resolvedTrigger"
    :placement="resolvedPlacement"
    :disabled="effectiveDisabled"
    :open-delay="effectiveOpenDelay"
    :close-delay="resolvedCloseDelay"
    :offset="offset"
    :flip="flip"
    :teleported="teleported"
    :destroy-on-close="destroyOnClose"
    :show-arrow="resolvedShowArrow"
    :interactive="resolvedInteractive"
    :as-child="asChild"
    :popup-class="popupClasses"
    :popup-style="popupStyle"
    :z-index="zIndex"
    :z-index-floor="Z_INDEX.tooltip"
    @update:visible="onVisibleUpdate"
    @after-enter="emit('after-enter')"
    @after-leave="emit('after-leave')"
  >
    <template #reference>
      <PlTooltipTrigger
        :tooltip-id="tooltipId"
        :active="isAriaActive"
        :is-open="isOpen"
        :is-click-trigger="isClickTrigger"
        :focusable-fallback="!effectiveDisabled && hasFocusTrigger"
        :plain-content-text="plainContentText"
      >
        <slot />
      </PlTooltipTrigger>
    </template>
    <template #content>
      <div
        :id="tooltipId"
        class="pl-tooltip__content"
        role="tooltip"
      >
        <span v-if="hasPrefixSlot" class="pl-tooltip__prefix">
          <slot name="prefix" />
        </span>
        <span class="pl-tooltip__body">
          <slot name="content">
            {{ content }}
          </slot>
        </span>
        <span v-if="hasSuffixSlot" class="pl-tooltip__suffix">
          <slot name="suffix" />
        </span>
      </div>
    </template>
  </PlPopup>
</template>
