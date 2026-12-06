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
  defaultDrawerProps,
  type DrawerCloseReason,
  type DrawerDirection,
  type DrawerEmits,
  type DrawerExpose,
  type DrawerProps,
  type DrawerSize,
  type DrawerSizePreset,
  type DrawerSlots,
  type DrawerVariant,
} from './props';
import { DRAWER_GROUP_CONTEXT_KEY, nextDrawerId } from './context';
import { PlDrawerTrigger } from './trigger';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

const DRAWER_SIZE_PRESETS = new Set<string>(['xs', 'small', 'default', 'large']);

function isDrawerSizePreset(value: unknown): value is DrawerSizePreset {
  return typeof value === 'string' && DRAWER_SIZE_PRESETS.has(value);
}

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
  name: 'PlDrawer',
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<DrawerProps>(),
  defaultDrawerProps(),
);

const emit = defineEmits<DrawerEmits>();

defineSlots<DrawerSlots>();

const slots = useSlots();
const drawerGroup = inject(DRAWER_GROUP_CONTEXT_KEY, null);

const drawerId = nextDrawerId();
const titleId = `${drawerId}-title`;
const descriptionId = `${drawerId}-description`;
const bodyId = `${drawerId}-body`;

const panelRef = ref<HTMLElement>();
const bodyRef = ref<HTMLElement>();
const triggerElRef = ref<HTMLElement>();
const uncontrolledVisible = ref(false);

let popLayer: (() => void) | undefined;
let lastCloseReason: DrawerCloseReason = 'action';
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

const resolvedDirection = computed<DrawerDirection>(
  () => props.direction ?? drawerGroup?.direction.value ?? 'rtl',
);
const resolvedVariant = computed<DrawerVariant>(
  () => props.variant ?? drawerGroup?.variant.value ?? 'default',
);
const resolvedSize = computed<DrawerSize>(
  () => props.size ?? drawerGroup?.size.value ?? 'default',
);
const resolvedSizePreset = computed<DrawerSizePreset>(() => (
  isDrawerSizePreset(resolvedSize.value) ? resolvedSize.value : 'default'
));
const customSizeValue = computed<string | undefined>(() => {
  if (isDrawerSizePreset(resolvedSize.value)) {
    return undefined;
  }
  return typeof resolvedSize.value === 'number'
    ? `${resolvedSize.value}px`
    : resolvedSize.value;
});
const resolvedMaxSize = computed<number | string | undefined>(
  () => props.maxSize ?? drawerGroup?.maxSize.value,
);
const resolvedFullscreen = computed<boolean>(
  () => props.fullscreen ?? drawerGroup?.fullscreen.value ?? false,
);
const resolvedDivider = computed<boolean>(
  () => props.divider ?? drawerGroup?.divider.value ?? true,
);
const resolvedModal = computed<boolean>(
  () => props.modal ?? drawerGroup?.modal.value ?? true,
);
const resolvedLockScroll = computed<boolean>(
  () => props.lockScroll ?? drawerGroup?.lockScroll.value ?? true,
);
const resolvedCloseOnClickModal = computed<boolean>(
  () => props.closeOnClickModal ?? drawerGroup?.closeOnClickModal.value ?? true,
);
const resolvedCloseOnPressEscape = computed<boolean>(
  () => props.closeOnPressEscape ?? drawerGroup?.closeOnPressEscape.value ?? true,
);
const resolvedShowClose = computed<boolean>(
  () => props.showClose ?? drawerGroup?.showClose.value ?? true,
);
const resolvedDestroyOnClose = computed<boolean>(
  () => props.destroyOnClose ?? drawerGroup?.destroyOnClose.value ?? false,
);
const resolvedTeleported = computed<boolean>(
  () => props.teleported ?? drawerGroup?.teleported.value ?? true,
);
const resolvedDisabled = computed<boolean>(
  () => props.disabled ?? drawerGroup?.disabled.value ?? false,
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

function forceClose(reason: DrawerCloseReason = 'action') {
  if (!isOpen.value) {
    return;
  }
  lastCloseReason = reason;
  if (!isControlled.value) {
    uncontrolledVisible.value = false;
  }
  emit('update:modelValue', false);
}

async function requestClose(reason: DrawerCloseReason) {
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
  const result = [
    'pl-drawer-overlay',
    `pl-drawer-overlay--${resolvedDirection.value}`,
  ];
  if (resolvedFullscreen.value) {
    result.push('pl-drawer-overlay--fullscreen');
  }
  if (!resolvedModal.value) {
    result.push('pl-drawer-overlay--non-modal');
  }
  return result.join(' ');
});

const panelClasses = computed(() => {
  const result = [
    'pl-drawer',
    `pl-drawer--${resolvedDirection.value}`,
    `pl-drawer--${resolvedVariant.value}`,
  ];
  if (resolvedSizePreset.value !== 'default') {
    result.push(`pl-drawer--${resolvedSizePreset.value}`);
  }
  if (resolvedFullscreen.value) {
    result.push('pl-drawer--fullscreen');
  }
  if (resolvedDivider.value) {
    result.push('pl-drawer--divider');
  }
  if (props.loading) {
    result.push('pl-drawer--loading');
  }
  if (!resolvedModal.value) {
    result.push('pl-drawer--non-modal');
  }
  return result;
});

const panelStyle = computed(() => {
  const styles: { [key: string]: string } = {};
  if (!resolvedFullscreen.value) {
    if (customSizeValue.value !== undefined) {
      styles['--pl-drawer-size'] = customSizeValue.value;
    }
    if (resolvedMaxSize.value !== undefined) {
      styles['--pl-drawer-max-size'] = typeof resolvedMaxSize.value === 'number'
        ? `${resolvedMaxSize.value}px`
        : resolvedMaxSize.value;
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
      drawerGroup?.registerOpen(drawerId, () => forceClose('action'));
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
      drawerGroup?.registerClose(drawerId);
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
  drawerGroup?.unregister(drawerId);
});

defineExpose<DrawerExpose>({
  open,
  close,
  toggle,
});
</script>

<template>
  <PlDrawerTrigger
    v-if="hasTriggerSlot"
    :drawer-id="drawerId"
    :is-open="isOpen"
    :controls-ready="controlsReady"
    :disabled="resolvedDisabled"
    :as-child="asChild"
    :set-el-ref="setTriggerEl"
    :on-trigger-open="open"
  >
    <slot name="trigger" />
  </PlDrawerTrigger>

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
      :id="drawerId"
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
        class="pl-drawer__header"
        :class="{ 'pl-drawer__header--close-only': isCloseOnlyHeader }"
      >
        <span v-if="hasPrefixSlot" class="pl-drawer__prefix">
          <slot name="prefix" />
        </span>

        <div v-if="hasHeaderSlot" :id="titleId" class="pl-drawer__header-content">
          <slot name="header" :close="closeByAction" :title-id="titleId" />
        </div>
        <div v-else-if="hasTitleText || hasDescriptionText" class="pl-drawer__heading">
          <h2 v-if="hasTitleText" :id="titleId" class="pl-drawer__title">
            {{ title }}
          </h2>
          <p v-if="hasDescriptionText" :id="descriptionId" class="pl-drawer__description">
            {{ description }}
          </p>
        </div>

        <span v-if="hasSuffixSlot" class="pl-drawer__suffix">
          <slot name="suffix" :close="closeByAction" />
        </span>

        <button
          v-if="resolvedShowClose"
          type="button"
          class="pl-drawer__close"
          :disabled="loading"
          :aria-disabled="loading ? 'true' : undefined"
          :aria-label="closeLabel"
          @click="onCloseButtonClick"
        >
          <PlIcon name="close" :size="16" class="pl-drawer__close-icon" />
        </button>
      </header>

      <div :id="bodyId" ref="bodyRef" class="pl-drawer__body">
        <div v-if="loading" class="pl-drawer__loading">
          <slot name="loading">
            <PlIcon loading :size="24" class="pl-drawer__spinner" />
          </slot>
        </div>
        <slot v-else :close="closeByAction" />
      </div>

      <footer v-if="hasFooterSlot" class="pl-drawer__footer">
        <slot name="footer" :close="closeByAction" />
      </footer>
    </component>
  </PlOverlay>
</template>
