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
  ref,
  useSlots,
  watch,
  type ComponentPublicInstance,
  type VNode,
} from 'vue';
import { PlIcon } from '@peili-ui/icon';
import { PlOverlay } from '@peili-ui/overlay';
import { createFocusTrap, getPopupLayerRoots, pushOverlayLayer } from '@peili-ui/shared';
import {
  defaultDialogProps,
  type DialogCloseReason,
  type DialogEmits,
  type DialogExpose,
  type DialogProps,
  type DialogScrollBehavior,
  type DialogSize,
  type DialogSlots,
  type DialogVariant,
} from './props';
import { DIALOG_GROUP_CONTEXT_KEY, nextDialogId } from './context';
import { PlDialogTrigger } from './trigger';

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

function findFirstBodyFocusable(container: HTMLElement | undefined): HTMLElement | null {
  if (!container) {
    return null;
  }
  const candidates = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
  return candidates.find(el => (
    !el.hasAttribute('disabled')
    && !el.hasAttribute('hidden')
    && el.getAttribute('aria-hidden') !== 'true'
  )) ?? null;
}

defineOptions({
  name: 'PlDialog',
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<DialogProps>(),
  defaultDialogProps(),
);

const emit = defineEmits<DialogEmits>();

defineSlots<DialogSlots>();

const slots = useSlots();
const dialogGroup = inject(DIALOG_GROUP_CONTEXT_KEY, null);

const dialogId = nextDialogId();
const titleId = `${dialogId}-title`;
const descriptionId = `${dialogId}-description`;
const bodyId = `${dialogId}-body`;

const panelRef = ref<HTMLElement>();
const bodyRef = ref<HTMLElement>();
const triggerElRef = ref<HTMLElement>();
const uncontrolledVisible = ref(false);

let popLayer: (() => void) | undefined;
let lastCloseReason: DialogCloseReason = 'action';
let closingGuard = false;

function setPanelRef(el: Element | ComponentPublicInstance | null) {
  if (!el) {
    panelRef.value = undefined;
    return;
  }
  if (el instanceof HTMLElement) {
    panelRef.value = el;
    return;
  }
  if ('$el' in el && el.$el instanceof HTMLElement) {
    panelRef.value = el.$el;
    return;
  }
  panelRef.value = undefined;
}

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

const isControlled = computed(() => props.modelValue !== undefined);
const isOpen = computed(() => (
  isControlled.value ? !!props.modelValue : uncontrolledVisible.value
));

const resolvedVariant = computed<DialogVariant>(
  () => props.variant ?? dialogGroup?.variant.value ?? 'default',
);
const resolvedSize = computed<DialogSize>(
  () => props.size ?? dialogGroup?.size.value ?? 'default',
);
const resolvedWidth = computed<number | string | undefined>(
  () => props.width ?? dialogGroup?.width.value,
);
const resolvedMaxWidth = computed<number | string | undefined>(
  () => props.maxWidth ?? dialogGroup?.maxWidth.value,
);
const resolvedAlignCenter = computed<boolean>(
  () => props.alignCenter ?? dialogGroup?.alignCenter.value ?? true,
);
const resolvedTop = computed<number | string>(
  () => props.top ?? dialogGroup?.top.value ?? '12vh',
);
const resolvedFullscreen = computed<boolean>(
  () => props.fullscreen ?? dialogGroup?.fullscreen.value ?? false,
);
const resolvedScrollBehavior = computed<DialogScrollBehavior>(
  () => props.scrollBehavior ?? dialogGroup?.scrollBehavior.value ?? 'inside',
);
const resolvedDivider = computed<boolean>(
  () => props.divider ?? dialogGroup?.divider.value ?? false,
);
const resolvedModal = computed<boolean>(
  () => props.modal ?? dialogGroup?.modal.value ?? true,
);
const resolvedLockScroll = computed<boolean>(
  () => props.lockScroll ?? dialogGroup?.lockScroll.value ?? true,
);
const resolvedCloseOnClickModal = computed<boolean>(
  () => props.closeOnClickModal ?? dialogGroup?.closeOnClickModal.value ?? true,
);
const resolvedCloseOnPressEscape = computed<boolean>(
  () => props.closeOnPressEscape ?? dialogGroup?.closeOnPressEscape.value ?? true,
);
const resolvedShowClose = computed<boolean>(
  () => props.showClose ?? dialogGroup?.showClose.value ?? true,
);
const resolvedDestroyOnClose = computed<boolean>(
  () => props.destroyOnClose ?? dialogGroup?.destroyOnClose.value ?? false,
);
const resolvedTeleported = computed<boolean>(
  () => props.teleported ?? dialogGroup?.teleported.value ?? true,
);
const resolvedDisabled = computed<boolean>(
  () => props.disabled ?? dialogGroup?.disabled.value ?? false,
);
const panelTag = computed(() => props.as ?? 'div');

const focusTrap = createFocusTrap(
  () => panelRef.value,
  {
    getExtraContainers: getPopupLayerRoots,
    getInitialFocus: () => {
      const panel = panelRef.value;
      if (!panel) {
        return null;
      }
      const explicitAutofocus = panel.querySelector<HTMLElement>('[autofocus]');
      if (explicitAutofocus && !explicitAutofocus.hasAttribute('disabled')) {
        return explicitAutofocus;
      }
      return findFirstBodyFocusable(bodyRef.value);
    },
    returnFocus: () => props.returnFocus,
  },
);

function forceClose(reason: DialogCloseReason = 'action') {
  if (!isOpen.value) {
    return;
  }
  lastCloseReason = reason;
  if (!isControlled.value) {
    uncontrolledVisible.value = false;
  }
  emit('update:modelValue', false);
}

async function requestClose(reason: DialogCloseReason) {
  if (!isOpen.value || closingGuard) {
    return;
  }
  if (props.loading && reason !== 'action') {
    return;
  }
  if (props.beforeClose) {
    closingGuard = true;
    try {
      const allowed = await props.beforeClose(reason);
      if (allowed === false) {
        return;
      }
    } finally {
      closingGuard = false;
    }
  }
  forceClose(reason);
}

function open() {
  if (resolvedDisabled.value || isOpen.value) {
    return;
  }
  if (!isControlled.value) {
    uncontrolledVisible.value = true;
  }
  emit('update:modelValue', true);
}

function close() {
  forceClose('action');
}

function closeByAction() {
  requestClose('action');
}

function toggle() {
  if (isOpen.value) {
    close();
  } else {
    open();
  }
}

function onCloseButtonClick() {
  requestClose('close-button');
}

function onModalClick() {
  if (!resolvedModal.value || !resolvedCloseOnClickModal.value || props.loading) {
    return;
  }
  requestClose('modal');
}

const hasTriggerSlot = computed(() => hasRenderableNodes(slots.trigger?.()));
const hasHeaderSlot = computed(() => hasRenderableNodes(slots.header?.({
  close: closeByAction,
  titleId,
})));
const hasPrefixSlot = computed(() => hasRenderableNodes(slots.prefix?.()));
const hasSuffixSlot = computed(() => hasRenderableNodes(slots.suffix?.({
  close: closeByAction,
})));
const hasFooterSlot = computed(() => hasRenderableNodes(slots.footer?.({
  close: closeByAction,
})));
const hasTitleText = computed(() => props.title.trim().length > 0);
const hasDescriptionText = computed(
  () => !hasHeaderSlot.value && props.description.trim().length > 0,
);
const hasAccessibleTitle = computed(() => hasHeaderSlot.value || hasTitleText.value);
const hasHeader = computed(() => (
  hasHeaderSlot.value
  || hasTitleText.value
  || hasDescriptionText.value
  || hasPrefixSlot.value
  || hasSuffixSlot.value
  || resolvedShowClose.value
));
const isCloseOnlyHeader = computed(() => (
  !hasHeaderSlot.value
  && !hasTitleText.value
  && !hasDescriptionText.value
  && !hasPrefixSlot.value
  && !hasSuffixSlot.value
));

const ariaDescribedBy = computed(() => {
  if (hasDescriptionText.value) {
    return descriptionId;
  }
  if (props.role === 'alertdialog') {
    return bodyId;
  }
  return undefined;
});

const controlsReady = computed(() => !resolvedDestroyOnClose.value || isOpen.value);

const overlayClasses = computed(() => {
  const result = ['pl-dialog-overlay'];
  if (!resolvedAlignCenter.value && !resolvedFullscreen.value) {
    result.push('pl-dialog-overlay--top');
  }
  if (resolvedFullscreen.value) {
    result.push('pl-dialog-overlay--fullscreen');
  }
  if (resolvedScrollBehavior.value === 'outside' && !resolvedFullscreen.value) {
    result.push('pl-dialog-overlay--scroll-outside');
  }
  if (!resolvedModal.value) {
    result.push('pl-dialog-overlay--non-modal');
  }
  return result.join(' ');
});

const panelClasses = computed(() => {
  const result = [
    'pl-dialog',
    `pl-dialog--${resolvedVariant.value}`,
  ];
  if (resolvedSize.value !== 'default') {
    result.push(`pl-dialog--${resolvedSize.value}`);
  }
  if (resolvedFullscreen.value) {
    result.push('pl-dialog--fullscreen');
  }
  if (resolvedScrollBehavior.value === 'outside' && !resolvedFullscreen.value) {
    result.push('pl-dialog--scroll-outside');
  }
  if (resolvedDivider.value) {
    result.push('pl-dialog--divider');
  }
  if (props.loading) {
    result.push('pl-dialog--loading');
  }
  if (!resolvedModal.value) {
    result.push('pl-dialog--non-modal');
  }
  return result;
});

const panelStyle = computed(() => {
  const styles: { [key: string]: string } = {};
  if (!resolvedFullscreen.value) {
    if (resolvedWidth.value !== undefined) {
      styles['--pl-dialog-width'] = typeof resolvedWidth.value === 'number'
        ? `${resolvedWidth.value}px`
        : resolvedWidth.value;
    }
    if (resolvedMaxWidth.value !== undefined) {
      styles['--pl-dialog-max-width'] = typeof resolvedMaxWidth.value === 'number'
        ? `${resolvedMaxWidth.value}px`
        : resolvedMaxWidth.value;
    }
    if (!resolvedAlignCenter.value) {
      styles['--pl-dialog-top'] = typeof resolvedTop.value === 'number'
        ? `${resolvedTop.value}px`
        : resolvedTop.value;
    }
  }
  return Object.keys(styles).length > 0 ? styles : undefined;
});

function releaseLayer() {
  popLayer?.();
  popLayer = undefined;
}

watch(
  isOpen,
  async (val, oldVal) => {
    if (val === oldVal) {
      return;
    }
    if (val) {
      lastCloseReason = 'action';
      dialogGroup?.registerOpen(dialogId, () => forceClose('action'));
      emit('open');
      releaseLayer();
      popLayer = pushOverlayLayer({
        kind: 'modal',
        dismiss: () => {
          if (!resolvedCloseOnPressEscape.value || props.loading) {
            return;
          }
          requestClose('escape');
        },
        contains: node => !!(node && panelRef.value?.contains(node)),
        getRoot: () => panelRef.value,
      });
      await nextTick();
      if (isOpen.value && resolvedModal.value && props.autoFocus) {
        focusTrap.activate();
      }
    } else {
      focusTrap.deactivate();
      if (
        oldVal === true
        && props.returnFocus
        && triggerElRef.value
        && typeof document !== 'undefined'
        && (document.activeElement === document.body || document.activeElement === null)
      ) {
        const triggerFocusable = triggerElRef.value.matches(FOCUSABLE_SELECTOR)
          ? triggerElRef.value
          : findFirstBodyFocusable(triggerElRef.value);
        triggerFocusable?.focus();
      }
      releaseLayer();
      dialogGroup?.registerClose(dialogId);
      if (oldVal === true) {
        const reason = lastCloseReason;
        lastCloseReason = 'action';
        emit('close', reason);
      }
    }
  },
  { immediate: true },
);

onBeforeUnmount(() => {
  focusTrap.deactivate();
  releaseLayer();
  dialogGroup?.unregister(dialogId);
});

defineExpose<DialogExpose>({
  open,
  close,
  toggle,
});
</script>

<template>
  <PlDialogTrigger
    v-if="hasTriggerSlot"
    :dialog-id="dialogId"
    :is-open="isOpen"
    :controls-ready="controlsReady"
    :disabled="resolvedDisabled"
    :as-child="asChild"
    :set-el-ref="setTriggerEl"
    :on-trigger-open="open"
  >
    <slot name="trigger" />
  </PlDialogTrigger>

  <PlOverlay
    :model-value="isOpen"
    :close-on-click="false"
    :teleported="resolvedTeleported"
    :lock-scroll="resolvedModal && resolvedLockScroll"
    :overlay-class="overlayClasses"
    :z-index="zIndex"
    @click="onModalClick"
    @after-enter="emit('after-enter')"
    @after-leave="emit('after-leave')"
  >
    <component
      :is="panelTag"
      v-if="resolvedDestroyOnClose ? isOpen : true"
      :id="dialogId"
      :ref="setPanelRef"
      v-bind="$attrs"
      :class="panelClasses"
      :style="panelStyle"
      :role="role"
      :aria-modal="resolvedModal ? 'true' : undefined"
      :aria-labelledby="hasAccessibleTitle ? titleId : undefined"
      :aria-label="!hasAccessibleTitle && ariaLabel ? ariaLabel : undefined"
      :aria-describedby="ariaDescribedBy"
      :aria-busy="loading ? 'true' : undefined"
      tabindex="-1"
      @click.stop
    >
      <header
        v-if="hasHeader"
        class="pl-dialog__header"
        :class="{ 'pl-dialog__header--close-only': isCloseOnlyHeader }"
      >
        <span v-if="hasPrefixSlot" class="pl-dialog__prefix">
          <slot name="prefix" />
        </span>

        <div v-if="hasHeaderSlot" :id="titleId" class="pl-dialog__header-content">
          <slot name="header" :close="closeByAction" :title-id="titleId" />
        </div>
        <div v-else-if="hasTitleText || hasDescriptionText" class="pl-dialog__heading">
          <h2 v-if="hasTitleText" :id="titleId" class="pl-dialog__title">
            {{ title }}
          </h2>
          <p v-if="hasDescriptionText" :id="descriptionId" class="pl-dialog__description">
            {{ description }}
          </p>
        </div>

        <span v-if="hasSuffixSlot" class="pl-dialog__suffix">
          <slot name="suffix" :close="closeByAction" />
        </span>

        <button
          v-if="resolvedShowClose"
          type="button"
          class="pl-dialog__close"
          :disabled="loading"
          :aria-disabled="loading ? 'true' : undefined"
          :aria-label="closeLabel"
          @click="onCloseButtonClick"
        >
          <PlIcon name="close" :size="16" class="pl-dialog__close-icon" />
        </button>
      </header>

      <div :id="bodyId" ref="bodyRef" class="pl-dialog__body">
        <div v-if="loading" class="pl-dialog__loading">
          <slot name="loading">
            <PlIcon loading :size="24" class="pl-dialog__spinner" />
          </slot>
        </div>
        <slot v-else :close="closeByAction" />
      </div>

      <footer v-if="hasFooterSlot" class="pl-dialog__footer">
        <slot name="footer" :close="closeByAction" />
      </footer>
    </component>
  </PlOverlay>
</template>
