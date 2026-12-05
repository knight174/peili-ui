<script setup lang="ts">
import {
  Comment,
  Fragment,
  Text,
  computed,
  inject,
  isVNode,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useSlots,
  watch,
  type ComponentPublicInstance,
  type VNode,
} from 'vue';
import { PlPopup, type PopupExpose } from '@peili-ui/popup';
import { Z_INDEX } from '@peili-ui/shared';
import {
  defaultPopoverProps,
  type PopoverEmits,
  type PopoverExpose,
  type PopoverPlacement,
  type PopoverProps,
  type PopoverSize,
  type PopoverSlots,
  type PopoverTrigger,
  type PopoverVariant,
} from './props';
import { nextPopoverId, POPOVER_GROUP_CONTEXT_KEY } from './context';
import { PlPopoverTrigger } from './trigger';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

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

function isFocusableElement(el: HTMLElement): boolean {
  if (el.hasAttribute('disabled') || el.hasAttribute('hidden') || el.getAttribute('aria-hidden') === 'true') {
    return false;
  }
  if (typeof window !== 'undefined') {
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') {
      return false;
    }
  }
  return el.matches(FOCUSABLE_SELECTOR);
}

function findFirstFocusable(container: HTMLElement): HTMLElement | null {
  const candidates = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
  return candidates.find(isFocusableElement) ?? null;
}

defineOptions({
  name: 'PlPopover',
});

const props = withDefaults(
  defineProps<PopoverProps>(),
  defaultPopoverProps(),
);

const emit = defineEmits<PopoverEmits>();

defineSlots<PopoverSlots>();

const slots = useSlots();
const popoverGroup = inject(POPOVER_GROUP_CONTEXT_KEY, null);

const popoverId = nextPopoverId();
const titleId = `${popoverId}-title`;
const popupRef = ref<PopupExpose>();
const panelRef = ref<HTMLElement>();
const bodyRef = ref<HTMLElement>();
const triggerElRef = ref<HTMLElement>();
const uncontrolledVisible = ref(false);

let closedByOutsidePointer = false;
let forceRestoreFocusOnClose = false;
let outsidePointerBound = false;

function setTriggerEl(el: Element | ComponentPublicInstance | null) {
  if (!el) {
    triggerElRef.value = undefined;
    return;
  }
  if (el instanceof HTMLElement) {
    triggerElRef.value = el;
    return;
  }
  if ('$el' in el && el.$el instanceof HTMLElement) {
    triggerElRef.value = el.$el;
    return;
  }
  triggerElRef.value = undefined;
}

const isControlled = computed(() => props.visible !== undefined);
const isOpen = computed(() => (
  isControlled.value ? !!props.visible : uncontrolledVisible.value
));

const resolvedVariant = computed<PopoverVariant>(
  () => props.variant ?? popoverGroup?.variant.value ?? 'default',
);
const resolvedSize = computed<PopoverSize>(
  () => props.size ?? popoverGroup?.size.value ?? 'default',
);
const resolvedTrigger = computed<PopoverTrigger | PopoverTrigger[]>(
  () => props.trigger ?? popoverGroup?.trigger.value ?? 'click',
);
const resolvedPlacement = computed<PopoverPlacement>(
  () => props.placement ?? popoverGroup?.placement.value ?? 'bottom',
);
const resolvedDisabled = computed<boolean>(
  () => props.disabled ?? popoverGroup?.disabled.value ?? false,
);
const resolvedShowArrow = computed<boolean>(
  () => props.showArrow ?? popoverGroup?.showArrow.value ?? true,
);
const resolvedShowClose = computed<boolean>(
  () => props.showClose ?? popoverGroup?.showClose.value ?? false,
);
const resolvedOpenDelay = computed<number>(
  () => props.openDelay ?? popoverGroup?.openDelay.value ?? 0,
);
const resolvedCloseDelay = computed<number>(
  () => props.closeDelay ?? popoverGroup?.closeDelay.value ?? 150,
);
const resolvedInteractive = computed<boolean>(
  () => props.interactive ?? popoverGroup?.interactive.value ?? true,
);
const resolvedCloseOnClickOutside = computed<boolean>(
  () => props.closeOnClickOutside ?? popoverGroup?.closeOnClickOutside.value ?? true,
);
const resolvedCloseOnEscape = computed<boolean>(
  () => props.closeOnEscape ?? popoverGroup?.closeOnEscape.value ?? true,
);
const resolvedWidth = computed<number | string | undefined>(
  () => props.width ?? popoverGroup?.width.value,
);
const resolvedMaxWidth = computed<number | string | undefined>(
  () => props.maxWidth ?? popoverGroup?.maxWidth.value,
);

const triggerList = computed<PopoverTrigger[]>(() => (
  Array.isArray(resolvedTrigger.value)
    ? resolvedTrigger.value
    : [resolvedTrigger.value]
));

const isClickTrigger = computed(() => triggerList.value.includes('click'));
const hasFocusTrigger = computed(() => triggerList.value.includes('focus'));

function close() {
  popupRef.value?.close();
}

function open() {
  if (resolvedDisabled.value) {
    return;
  }
  popupRef.value?.open();
}

function toggle() {
  if (isOpen.value) {
    close();
  } else {
    open();
  }
}

function updatePosition() {
  popupRef.value?.updatePosition();
}

const hasTitleSlot = computed(() => hasRenderableNodes(slots.title?.({ close })));
const hasTitle = computed(() => props.title.trim().length > 0 || hasTitleSlot.value);
const hasPrefixSlot = computed(() => hasRenderableNodes(slots.prefix?.()));
const hasSuffixSlot = computed(() => hasRenderableNodes(slots.suffix?.({ close })));
const hasContentSlot = computed(() => hasRenderableNodes(slots.content?.({ close })));
const hasFooterSlot = computed(() => hasRenderableNodes(slots.footer?.({ close })));
const hasBodyContent = computed(() => (
  props.loading
  || props.content.trim().length > 0
  || hasContentSlot.value
  || (hasPrefixSlot.value && !hasTitle.value)
));
const hasHeader = computed(() => (
  hasTitle.value || hasSuffixSlot.value || resolvedShowClose.value
));

const isAriaActive = computed(() => !resolvedDisabled.value);
const controlsReady = computed(() => (
  !resolvedDisabled.value && (!props.destroyOnClose || isOpen.value)
));
const panelRole = computed(() => (props.role === 'none' ? undefined : props.role));
const hasDialogPopup = computed(() => props.role === 'dialog');

const popupClasses = computed(() => {
  const result = ['pl-popover', `pl-popover--${resolvedVariant.value}`];
  if (resolvedSize.value !== 'default') {
    result.push(`pl-popover--${resolvedSize.value}`);
  }
  if (props.loading) {
    result.push('pl-popover--loading');
  }
  return result;
});

const popupStyle = computed(() => {
  const styles: { [key: string]: string } = {};
  if (resolvedWidth.value !== undefined) {
    styles['--pl-popover-width'] = typeof resolvedWidth.value === 'number'
      ? `${resolvedWidth.value}px`
      : resolvedWidth.value;
    if (resolvedMaxWidth.value === undefined) {
      styles['--pl-popover-max-width'] = 'calc(100vw - 24px)';
    }
  }
  if (resolvedMaxWidth.value !== undefined) {
    styles['--pl-popover-max-width'] = typeof resolvedMaxWidth.value === 'number'
      ? `${resolvedMaxWidth.value}px`
      : resolvedMaxWidth.value;
  }
  return Object.keys(styles).length > 0 ? styles : undefined;
});

function focusTrigger() {
  const el = triggerElRef.value;
  if (!el) {
    return;
  }
  if (isFocusableElement(el)) {
    el.focus();
    return;
  }
  const innerFocusable = findFirstFocusable(el);
  if (innerFocusable) {
    innerFocusable.focus();
  }
}

function focusPanelOnOpen() {
  const panel = panelRef.value;
  if (!panel) {
    return;
  }
  const bodyFocusable = bodyRef.value ? findFirstFocusable(bodyRef.value) : null;
  if (bodyFocusable) {
    bodyFocusable.focus();
    return;
  }
  const panelFocusable = findFirstFocusable(panel);
  if (panelFocusable) {
    panelFocusable.focus();
    return;
  }
  panel.focus();
}

function onDocumentMouseDownCapture(e: MouseEvent) {
  const target = e.target as Node | null;
  if (!target) {
    return;
  }
  const insideTrigger = !!triggerElRef.value?.contains(target);
  const insidePanel = !!panelRef.value?.contains(target);
  if (!insideTrigger && !insidePanel) {
    closedByOutsidePointer = true;
    queueMicrotask(() => {
      closedByOutsidePointer = false;
    });
  }
}

function bindOutsidePointerListener() {
  if (outsidePointerBound || typeof document === 'undefined') {
    return;
  }
  document.addEventListener('mousedown', onDocumentMouseDownCapture, true);
  outsidePointerBound = true;
}

function unbindOutsidePointerListener() {
  if (!outsidePointerBound || typeof document === 'undefined') {
    return;
  }
  document.removeEventListener('mousedown', onDocumentMouseDownCapture, true);
  outsidePointerBound = false;
}

function onCloseButtonClick() {
  forceRestoreFocusOnClose = true;
  close();
}

function onKeyboardToggle() {
  if (resolvedDisabled.value || !isClickTrigger.value) {
    return;
  }
  toggle();
}

function syncGroupState(next: boolean) {
  if (!popoverGroup) {
    return;
  }
  if (next) {
    popoverGroup.registerOpen(popoverId, close);
  } else {
    popoverGroup.registerClose(popoverId);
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
  isOpen,
  (next, prev) => {
    if (next) {
      bindOutsidePointerListener();
      if (props.autoFocus) {
        nextTick(() => {
          if (isOpen.value) {
            focusPanelOnOpen();
          }
        });
      }
      return;
    }

    unbindOutsidePointerListener();

    if (prev) {
      const activeEl = typeof document !== 'undefined' ? document.activeElement : null;
      const focusWasInsidePanel = !!(activeEl && panelRef.value?.contains(activeEl));
      const shouldRestore = (
        props.returnFocus
        && !closedByOutsidePointer
        && (forceRestoreFocusOnClose || focusWasInsidePanel)
      );
      forceRestoreFocusOnClose = false;

      if (shouldRestore) {
        nextTick(() => {
          focusTrigger();
        });
      }
    }
  },
  { flush: 'sync' },
);

watch(
  () => props.visible,
  (next) => {
    if (next !== undefined) {
      syncGroupState(!!next);
    }
  },
  { immediate: true },
);

onMounted(() => {
  if (isOpen.value) {
    bindOutsidePointerListener();
    if (props.autoFocus) {
      nextTick(() => {
        if (isOpen.value) {
          focusPanelOnOpen();
        }
      });
    }
  }
});

onBeforeUnmount(() => {
  unbindOutsidePointerListener();
  popoverGroup?.unregister(popoverId);
});

defineExpose<PopoverExpose>({
  open,
  close,
  toggle,
  updatePosition,
});
</script>

<template>
  <PlPopup
    ref="popupRef"
    :visible="visible"
    :trigger="resolvedTrigger"
    :placement="resolvedPlacement"
    :disabled="resolvedDisabled"
    :open-delay="resolvedOpenDelay"
    :close-delay="resolvedCloseDelay"
    :offset="offset"
    :flip="flip"
    :teleported="teleported"
    :destroy-on-close="destroyOnClose"
    :show-arrow="resolvedShowArrow"
    :interactive="resolvedInteractive"
    :close-on-click-outside="resolvedCloseOnClickOutside"
    :close-on-escape="resolvedCloseOnEscape"
    :as-child="asChild"
    :popup-class="popupClasses"
    :popup-style="popupStyle"
    :z-index="zIndex"
    :z-index-floor="Z_INDEX.popup"
    @update:visible="onVisibleUpdate"
    @after-enter="emit('after-enter')"
    @after-leave="emit('after-leave')"
  >
    <template #reference>
      <PlPopoverTrigger
        :popover-id="popoverId"
        :active="isAriaActive"
        :controls-ready="controlsReady"
        :is-open="isOpen"
        :has-dialog-popup="hasDialogPopup"
        :is-click-trigger="isClickTrigger"
        :focusable-fallback="!resolvedDisabled && (isClickTrigger || hasFocusTrigger)"
        :set-el-ref="setTriggerEl"
        :on-keyboard-toggle="onKeyboardToggle"
      >
        <slot />
      </PlPopoverTrigger>
    </template>
    <template #content>
      <div
        :id="popoverId"
        ref="panelRef"
        class="pl-popover__panel"
        :role="panelRole"
        :aria-modal="panelRole === 'dialog' ? 'false' : undefined"
        :aria-labelledby="hasTitle ? titleId : undefined"
        :aria-label="!hasTitle && ariaLabel ? ariaLabel : undefined"
        :aria-busy="loading ? 'true' : undefined"
        tabindex="-1"
      >
        <div
          v-if="hasHeader"
          class="pl-popover__header"
          :class="{ 'pl-popover__header--close-only': !hasTitle && !hasSuffixSlot }"
        >
          <span v-if="hasPrefixSlot && hasTitle" class="pl-popover__prefix">
            <slot name="prefix" />
          </span>
          <div v-if="hasTitle" :id="titleId" class="pl-popover__title">
            <slot name="title" :close="close">
              {{ title }}
            </slot>
          </div>
          <span v-if="hasSuffixSlot" class="pl-popover__suffix">
            <slot name="suffix" :close="close" />
          </span>
          <button
            v-if="resolvedShowClose"
            type="button"
            class="pl-popover__close"
            :aria-label="closeLabel"
            @click="onCloseButtonClick"
          >
            <svg
              class="pl-popover__close-icon"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 4L12 12M12 4L4 12"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
            </svg>
          </button>
        </div>

        <div v-if="hasBodyContent" ref="bodyRef" class="pl-popover__body">
          <div v-if="loading" class="pl-popover__loading">
            <slot name="loading">
              <svg
                class="pl-popover__spinner"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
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
          <template v-else>
            <div
              v-if="hasPrefixSlot && !hasTitle"
              class="pl-popover__body-row"
            >
              <span class="pl-popover__prefix">
                <slot name="prefix" />
              </span>
              <div class="pl-popover__body-inner">
                <slot name="content" :close="close">
                  {{ content }}
                </slot>
              </div>
            </div>
            <slot v-else name="content" :close="close">
              {{ content }}
            </slot>
          </template>
        </div>

        <div v-if="hasFooterSlot && !loading" class="pl-popover__footer">
          <slot name="footer" :close="close" />
        </div>
      </div>
    </template>
  </PlPopup>
</template>
