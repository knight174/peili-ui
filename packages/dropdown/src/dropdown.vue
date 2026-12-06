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
import { PlIcon } from '@peili-ui/icon';
import { PlPopup, type PopupExpose } from '@peili-ui/popup';
import { Z_INDEX } from '@peili-ui/shared';
import {
  defaultDropdownProps,
  type DropdownEmits,
  type DropdownExpose,
  type DropdownOption,
  type DropdownOptionGroup,
  type DropdownOptionItem,
  type DropdownPlacement,
  type DropdownProps,
  type DropdownSize,
  type DropdownSlots,
  type DropdownTrigger,
  type DropdownVariant,
} from './props';
import { DROPDOWN_GROUP_CONTEXT_KEY, nextDropdownId } from './context';
import { PlDropdownTrigger } from './trigger';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

const ITEM_SELECTOR = '.pl-dropdown__item';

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

function isOptionGroup(item: DropdownOptionItem): item is DropdownOptionGroup {
  return 'options' in item && Array.isArray(item.options);
}

function isFocusableElement(el: HTMLElement): boolean {
  if (
    el.hasAttribute('disabled')
    || el.hasAttribute('hidden')
    || el.getAttribute('aria-hidden') === 'true'
  ) {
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

function toCssSize(value: number | string | undefined): string | undefined {
  if (value === undefined) {
    return undefined;
  }
  return typeof value === 'number' ? `${value}px` : value;
}

function resolveLinkRel(option: DropdownOption): string | undefined {
  if (!option.href) {
    return undefined;
  }
  if (option.target === '_blank') {
    const tokens = new Set((option.rel ?? '').split(/\s+/).filter(Boolean));
    tokens.add('noopener');
    tokens.add('noreferrer');
    return Array.from(tokens).join(' ');
  }
  return option.rel || undefined;
}

defineOptions({
  name: 'PlDropdown',
});

const props = withDefaults(
  defineProps<DropdownProps>(),
  defaultDropdownProps(),
);

const emit = defineEmits<DropdownEmits>();

defineSlots<DropdownSlots>();

const slots = useSlots();
const dropdownGroup = inject(DROPDOWN_GROUP_CONTEXT_KEY, null);

const dropdownId = nextDropdownId();
const menuId = `${dropdownId}-menu`;
const triggerId = `${dropdownId}-trigger`;

const supportsFocusGroup = typeof HTMLElement !== 'undefined'
  && 'focusGroup' in HTMLElement.prototype;

const popupRef = ref<PopupExpose>();
const panelRef = ref<HTMLElement>();
const menuRef = ref<HTMLElement>();
const triggerElRef = ref<HTMLElement>();
const uncontrolledVisible = ref(false);

let pendingEnterTarget: 'first' | 'last' | null = null;
let lastPointerTriggerTime = 0;
let closedByOutsidePointer = false;
let closedByTab = false;
let closedByOutsideFocus = false;
let forceRestoreFocusOnClose = false;
let globalListenersBound = false;
let typeaheadBuffer = '';
let typeaheadTimer: number | undefined;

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

const resolvedVariant = computed<DropdownVariant>(
  () => props.variant ?? dropdownGroup?.variant.value ?? 'default',
);
const resolvedSize = computed<DropdownSize>(
  () => props.size ?? dropdownGroup?.size.value ?? 'default',
);
const resolvedTrigger = computed<DropdownTrigger | DropdownTrigger[]>(
  () => props.trigger ?? dropdownGroup?.trigger.value ?? 'click',
);
const resolvedPlacement = computed<DropdownPlacement>(
  () => props.placement ?? dropdownGroup?.placement.value ?? 'bottom-start',
);
const resolvedDisabled = computed<boolean>(
  () => props.disabled ?? dropdownGroup?.disabled.value ?? false,
);
const resolvedShowArrow = computed<boolean>(
  () => props.showArrow ?? dropdownGroup?.showArrow.value ?? false,
);
const resolvedHideOnClick = computed<boolean>(
  () => props.hideOnClick ?? dropdownGroup?.hideOnClick.value ?? true,
);
const resolvedOpenDelay = computed<number>(
  () => props.openDelay ?? dropdownGroup?.openDelay.value ?? 0,
);
const resolvedCloseDelay = computed<number>(
  () => props.closeDelay ?? dropdownGroup?.closeDelay.value ?? 150,
);
const resolvedCloseOnClickOutside = computed<boolean>(
  () => props.closeOnClickOutside ?? dropdownGroup?.closeOnClickOutside.value ?? true,
);
const resolvedCloseOnEscape = computed<boolean>(
  () => props.closeOnEscape ?? dropdownGroup?.closeOnEscape.value ?? true,
);
const resolvedWidth = computed<number | string | undefined>(
  () => props.width ?? dropdownGroup?.width.value,
);
const resolvedMinWidth = computed<number | string | undefined>(
  () => props.minWidth ?? dropdownGroup?.minWidth.value,
);
const resolvedMaxHeight = computed<number | string | undefined>(
  () => props.maxHeight ?? dropdownGroup?.maxHeight.value,
);
const resolvedMatchTriggerWidth = computed<boolean>(
  () => props.matchTriggerWidth ?? dropdownGroup?.matchTriggerWidth.value ?? false,
);
const resolvedOffset = computed<number>(
  () => props.offset ?? (resolvedShowArrow.value ? 8 : 4),
);

const triggerList = computed<DropdownTrigger[]>(() => (
  Array.isArray(resolvedTrigger.value)
    ? resolvedTrigger.value
    : [resolvedTrigger.value]
));

const isClickTrigger = computed(() => triggerList.value.includes('click'));
const hasFocusTrigger = computed(() => triggerList.value.includes('focus'));
const isManualOnly = computed(
  () => triggerList.value.length === 1 && triggerList.value[0] === 'manual',
);

const resolvedTriggerId = computed(() => triggerElRef.value?.id || triggerId);

const flatOptions = computed<DropdownOption[]>(() => {
  const result: DropdownOption[] = [];
  props.options.forEach((entry) => {
    if (isOptionGroup(entry)) {
      entry.options.forEach((opt) => result.push(opt));
    } else {
      result.push(entry);
    }
  });
  return result;
});

const hasOptions = computed(() => flatOptions.value.length > 0);

const hasLeadingSlot = computed(() => (
  Boolean(slots.prefix)
  || flatOptions.value.some((opt) => (
    Boolean(opt.icon) || opt.type === 'checkbox' || opt.type === 'radio'
  ))
));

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

const hasHeaderSlot = computed(() => hasRenderableNodes(slots.header?.({ close })));
const hasFooterSlot = computed(() => hasRenderableNodes(slots.footer?.({ close })));

const isAriaActive = computed(() => !resolvedDisabled.value);
const controlsReady = computed(() => (
  !resolvedDisabled.value && (!props.destroyOnClose || isOpen.value)
));

const popupClasses = computed(() => {
  const result = ['pl-dropdown', `pl-dropdown--${resolvedVariant.value}`];
  if (resolvedSize.value !== 'default') {
    result.push(`pl-dropdown--${resolvedSize.value}`);
  }
  if (props.loading) {
    result.push('pl-dropdown--loading');
  }
  return result;
});

const popupStyle = computed(() => {
  const styles: { [key: string]: string } = {};
  const widthCss = toCssSize(resolvedWidth.value);
  const minWidthCss = toCssSize(resolvedMinWidth.value);
  const maxHeightCss = toCssSize(resolvedMaxHeight.value);

  if (widthCss) {
    styles['--pl-dropdown-menu-width'] = widthCss;
  }
  if (minWidthCss) {
    styles['--pl-dropdown-menu-min-width'] = minWidthCss;
  }
  if (maxHeightCss) {
    styles['--pl-dropdown-menu-max-height'] = maxHeightCss;
  }
  return Object.keys(styles).length > 0 ? styles : undefined;
});

function getEnabledMenuItems(): HTMLElement[] {
  const menu = menuRef.value;
  if (!menu) {
    return [];
  }
  return Array.from(menu.querySelectorAll<HTMLElement>(ITEM_SELECTOR)).filter(
    (el) => el.getAttribute('aria-disabled') !== 'true' && !el.hasAttribute('disabled'),
  );
}

function focusEdgeItem(edge: 'first' | 'last') {
  const items = getEnabledMenuItems();
  if (items.length === 0) {
    return;
  }
  const target = edge === 'first' ? items[0] : items[items.length - 1];
  target.focus({ preventScroll: true });
}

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

function clearTypeahead() {
  typeaheadBuffer = '';
  if (typeaheadTimer) {
    clearTimeout(typeaheadTimer);
    typeaheadTimer = undefined;
  }
}

function getItemRole(option: DropdownOption): string | undefined {
  if (option.type === 'checkbox') {
    return 'menuitemcheckbox';
  }
  if (option.type === 'radio') {
    return 'menuitemradio';
  }
  return supportsFocusGroup ? undefined : 'menuitem';
}

function isOptionDisabled(option: DropdownOption, groupDisabled = false): boolean {
  return Boolean(option.disabled || groupDisabled || props.loading);
}

function getGroupLabelId(groupIndex: number): string {
  return `${dropdownId}-group-${groupIndex}`;
}

function activateOption(
  option: DropdownOption,
  groupDisabled: boolean,
  options?: { keepOpenOverride?: boolean; restoreFocus?: boolean },
) {
  if (isOptionDisabled(option, groupDisabled)) {
    return;
  }
  emit('command', option.value, option);

  const shouldStayOpen = options?.keepOpenOverride !== undefined
    ? options.keepOpenOverride
    : (option.keepOpen ?? !resolvedHideOnClick.value);

  if (!shouldStayOpen && isOpen.value) {
    if (options?.restoreFocus) {
      forceRestoreFocusOnClose = true;
    }
    close();
  }
}

function onItemClick(e: MouseEvent, option: DropdownOption, groupDisabled = false) {
  if (isOptionDisabled(option, groupDisabled)) {
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  e.stopPropagation();
  activateOption(option, groupDisabled, { restoreFocus: true });
}

function onItemKeydown(e: KeyboardEvent, option: DropdownOption, groupDisabled = false) {
  const disabled = isOptionDisabled(option, groupDisabled);
  if (e.key === ' ') {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) {
      return;
    }
    activateOption(option, groupDisabled, {
      keepOpenOverride: option.type === 'checkbox' ? true : undefined,
      restoreFocus: true,
    });
    return;
  }
  if (e.key === 'Enter') {
    if (disabled) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if (!option.href) {
      e.preventDefault();
      e.stopPropagation();
      activateOption(option, groupDisabled, { restoreFocus: true });
    } else {
      // 原生链接保留浏览器默认跳转，同时发出 command 并按规则关闭菜单
      activateOption(option, groupDisabled, { restoreFocus: false });
    }
  }
}

function onItemPointerMove(e: PointerEvent, option: DropdownOption, groupDisabled = false) {
  if (e.pointerType === 'touch' || isOptionDisabled(option, groupDisabled)) {
    return;
  }
  const target = e.currentTarget as HTMLElement | null;
  if (target && document.activeElement !== target) {
    target.focus({ preventScroll: true });
  }
}

function onMenuKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    if (!isManualOnly.value && resolvedCloseOnEscape.value) {
      e.preventDefault();
      e.stopPropagation();
      forceRestoreFocusOnClose = true;
      close();
    }
    return;
  }

  if (e.key === 'Tab') {
    closedByTab = true;
    close();
    return;
  }

  const items = getEnabledMenuItems();
  if (items.length === 0) {
    return;
  }

  if (e.key === 'Home') {
    e.preventDefault();
    items[0].focus({ preventScroll: true });
    return;
  }

  if (e.key === 'End') {
    e.preventDefault();
    items[items.length - 1].focus({ preventScroll: true });
    return;
  }

  if (!supportsFocusGroup && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
    e.preventDefault();
    const active = document.activeElement as HTMLElement | null;
    const currentIndex = active ? items.indexOf(active) : -1;
    let nextIndex: number;
    if (currentIndex < 0) {
      nextIndex = e.key === 'ArrowDown' ? 0 : items.length - 1;
    } else {
      nextIndex = (currentIndex + (e.key === 'ArrowUp' ? -1 : 1) + items.length) % items.length;
    }
    items[nextIndex].focus({ preventScroll: true });
    return;
  }

  // Typeahead: printable character (excluding Space)
  if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const char = e.key.toLowerCase();
    typeaheadBuffer += char;
    if (typeaheadTimer) {
      clearTimeout(typeaheadTimer);
    }
    typeaheadTimer = window.setTimeout(() => {
      typeaheadBuffer = '';
      typeaheadTimer = undefined;
    }, 500);

    const active = document.activeElement as HTMLElement | null;
    const currentIndex = active ? items.indexOf(active) : -1;
    const ordered = [
      ...items.slice(currentIndex + 1),
      ...items.slice(0, currentIndex + 1),
    ];

    const match = ordered.find((el) => {
      const text = (el.dataset.label ?? el.textContent ?? '').trim().toLowerCase();
      return text.startsWith(typeaheadBuffer);
    }) ?? (typeaheadBuffer.length > 1
      ? ordered.find((el) => {
        const text = (el.dataset.label ?? el.textContent ?? '').trim().toLowerCase();
        return text.startsWith(char);
      })
      : undefined);

    if (match) {
      e.preventDefault();
      match.focus({ preventScroll: true });
    }
  }
}

function onTriggerPointerdown() {
  lastPointerTriggerTime = Date.now();
  pendingEnterTarget = null;
}

function onTriggerKeydown(e: KeyboardEvent, isFallbackWrapper: boolean) {
  if (resolvedDisabled.value) {
    return;
  }

  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    const edge = e.key === 'ArrowDown' ? 'first' : 'last';
    if (isOpen.value) {
      e.preventDefault();
      focusEdgeItem(edge);
      return;
    }
    if (!isManualOnly.value) {
      e.preventDefault();
      pendingEnterTarget = edge;
      open();
    }
    return;
  }

  if (e.key === 'Escape' && isOpen.value && !isManualOnly.value && resolvedCloseOnEscape.value) {
    e.preventDefault();
    forceRestoreFocusOnClose = true;
    close();
    return;
  }

  if (!isClickTrigger.value) {
    return;
  }

  if (e.key === 'Enter') {
    if (isFallbackWrapper) {
      e.preventDefault();
      if (!isOpen.value) {
        pendingEnterTarget = 'first';
      }
      toggle();
    } else if (!isOpen.value) {
      pendingEnterTarget = 'first';
    }
    return;
  }

  if (e.key === ' ') {
    if (isFallbackWrapper) {
      e.preventDefault();
    } else if (!isOpen.value) {
      pendingEnterTarget = 'first';
    }
  }
}

function onTriggerKeyup(e: KeyboardEvent, isFallbackWrapper: boolean) {
  if (resolvedDisabled.value || !isClickTrigger.value) {
    return;
  }
  if (isFallbackWrapper && e.key === ' ') {
    e.preventDefault();
    if (!isOpen.value) {
      pendingEnterTarget = 'first';
    }
    toggle();
  }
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

function onDocumentFocusIn(e: FocusEvent) {
  if (!isOpen.value || isManualOnly.value || !resolvedCloseOnClickOutside.value) {
    return;
  }
  const target = e.target as Node | null;
  if (!target) {
    return;
  }
  const insideTrigger = !!triggerElRef.value?.contains(target);
  const insidePanel = !!panelRef.value?.contains(target);
  if (!insideTrigger && !insidePanel) {
    closedByOutsideFocus = true;
    close();
  }
}

function bindGlobalListeners() {
  if (globalListenersBound || typeof document === 'undefined') {
    return;
  }
  document.addEventListener('mousedown', onDocumentMouseDownCapture, true);
  document.addEventListener('focusin', onDocumentFocusIn, true);
  globalListenersBound = true;
}

function unbindGlobalListeners() {
  if (!globalListenersBound || typeof document === 'undefined') {
    return;
  }
  document.removeEventListener('mousedown', onDocumentMouseDownCapture, true);
  document.removeEventListener('focusin', onDocumentFocusIn, true);
  globalListenersBound = false;
}

function syncGroupState(next: boolean) {
  if (!dropdownGroup) {
    return;
  }
  if (next) {
    dropdownGroup.registerOpen(dropdownId, close);
  } else {
    dropdownGroup.registerClose(dropdownId);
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
      bindGlobalListeners();
      const targetEdge = pendingEnterTarget;
      pendingEnterTarget = null;
      const recentlyClickedByPointer = Date.now() - lastPointerTriggerTime < 200;

      if (targetEdge && !recentlyClickedByPointer) {
        nextTick(() => {
          if (isOpen.value) {
            focusEdgeItem(targetEdge);
          }
        });
      }
      return;
    }

    unbindGlobalListeners();
    clearTypeahead();
    pendingEnterTarget = null;

    if (prev) {
      const activeEl = typeof document !== 'undefined' ? document.activeElement : null;
      const focusWasInsidePanel = !!(activeEl && panelRef.value?.contains(activeEl));
      const shouldRestore = (
        props.returnFocus
        && !closedByOutsidePointer
        && !closedByTab
        && !closedByOutsideFocus
        && (forceRestoreFocusOnClose || focusWasInsidePanel)
      );

      forceRestoreFocusOnClose = false;
      closedByTab = false;
      closedByOutsideFocus = false;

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
    bindGlobalListeners();
  }
});

onBeforeUnmount(() => {
  unbindGlobalListeners();
  clearTypeahead();
  dropdownGroup?.unregister(dropdownId);
});

defineExpose<DropdownExpose>({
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
    :offset="resolvedOffset"
    :flip="flip"
    :teleported="teleported"
    :destroy-on-close="destroyOnClose"
    :show-arrow="resolvedShowArrow"
    :match-trigger-width="resolvedMatchTriggerWidth"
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
      <PlDropdownTrigger
        :trigger-id="triggerId"
        :menu-id="menuId"
        :active="isAriaActive"
        :controls-ready="controlsReady"
        :is-open="isOpen"
        :is-click-trigger="isClickTrigger"
        :focusable-fallback="!resolvedDisabled && (isClickTrigger || hasFocusTrigger)"
        :set-el-ref="setTriggerEl"
        :on-trigger-keydown="onTriggerKeydown"
        :on-trigger-keyup="onTriggerKeyup"
        :on-trigger-pointerdown="onTriggerPointerdown"
      >
        <slot />
      </PlDropdownTrigger>
    </template>

    <template #content>
      <div
        ref="panelRef"
        class="pl-dropdown__panel"
        :aria-busy="loading ? 'true' : undefined"
      >
        <div v-if="hasHeaderSlot" class="pl-dropdown__header">
          <slot name="header" :close="close" />
        </div>

        <div
          :id="menuId"
          ref="menuRef"
          class="pl-dropdown__menu"
          :class="{ 'pl-dropdown__menu--has-leading': hasLeadingSlot }"
          focusgroup="menu nomemory"
          :role="supportsFocusGroup ? undefined : 'menu'"
          :aria-labelledby="!ariaLabel ? resolvedTriggerId : undefined"
          :aria-label="ariaLabel || undefined"
          :aria-busy="loading ? 'true' : undefined"
          @keydown="onMenuKeydown"
        >
          <div v-if="loading" class="pl-dropdown__loading">
            <slot name="loading">
              <PlIcon loading :size="18" class="pl-dropdown__spinner" />
            </slot>
          </div>

          <template v-else-if="hasOptions">
            <template v-for="(entry, entryIndex) in options" :key="entryIndex">
              <template v-if="isOptionGroup(entry)">
                <hr v-if="entry.divided" class="pl-dropdown__divider">
                <div
                  class="pl-dropdown__group"
                  role="group"
                  :aria-labelledby="getGroupLabelId(entryIndex)"
                >
                  <div
                    :id="getGroupLabelId(entryIndex)"
                    class="pl-dropdown__group-label"
                  >
                    {{ entry.label }}
                  </div>
                  <template
                    v-for="option in entry.options"
                    :key="String(option.value)"
                  >
                    <hr v-if="option.divided" class="pl-dropdown__divider">
                    <component
                      :is="option.href ? 'a' : 'button'"
                      :type="option.href ? undefined : 'button'"
                      :href="option.href && !isOptionDisabled(option, entry.disabled)
                        ? option.href
                        : undefined"
                      :target="option.href ? option.target : undefined"
                      :rel="resolveLinkRel(option)"
                      class="pl-dropdown__item"
                      :class="[
                        option.variant && option.variant !== 'default'
                          ? `pl-dropdown__item--${option.variant}`
                          : undefined,
                        {
                          'pl-dropdown__item--disabled': isOptionDisabled(option, entry.disabled),
                          'pl-dropdown__item--checked': Boolean(option.checked),
                        },
                      ]"
                      :role="getItemRole(option)"
                      :aria-disabled="isOptionDisabled(option, entry.disabled) ? 'true' : undefined"
                      :aria-checked="(option.type === 'checkbox' || option.type === 'radio')
                        ? (option.checked ? 'true' : 'false')
                        : undefined"
                      :tabindex="isOptionDisabled(option, entry.disabled) ? -1 : 0"
                      :data-label="option.label"
                      @click="onItemClick($event, option, entry.disabled)"
                      @keydown="onItemKeydown($event, option, entry.disabled)"
                      @pointermove="onItemPointerMove($event, option, entry.disabled)"
                    >
                      <span
                        v-if="hasLeadingSlot"
                        class="pl-dropdown__item-leading"
                        aria-hidden="true"
                      >
                        <slot
                          name="prefix"
                          :option="option"
                          :disabled="isOptionDisabled(option, entry.disabled)"
                          :close="close"
                        >
                          <PlIcon
                            v-if="option.type === 'checkbox' && option.checked"
                            name="check"
                            :size="14"
                            class="pl-dropdown__item-check"
                          />
                          <span
                            v-else-if="option.type === 'radio' && option.checked"
                            class="pl-dropdown__radio-dot"
                          />
                          <PlIcon
                            v-else-if="option.icon"
                            :name="option.icon"
                            class="pl-dropdown__item-icon"
                          />
                        </slot>
                      </span>
                      <span class="pl-dropdown__item-body">
                        <slot
                          name="item"
                          :option="option"
                          :disabled="isOptionDisabled(option, entry.disabled)"
                          :close="close"
                        >
                          <span class="pl-dropdown__item-label">{{ option.label }}</span>
                          <span
                            v-if="option.description"
                            class="pl-dropdown__item-description"
                          >
                            {{ option.description }}
                          </span>
                        </slot>
                      </span>
                      <span
                        v-if="$slots.suffix || option.shortcut"
                        class="pl-dropdown__item-trailing"
                        :aria-hidden="$slots.suffix ? undefined : 'true'"
                      >
                        <slot
                          name="suffix"
                          :option="option"
                          :disabled="isOptionDisabled(option, entry.disabled)"
                          :close="close"
                        >
                          <span class="pl-dropdown__item-shortcut">{{ option.shortcut }}</span>
                        </slot>
                      </span>
                    </component>
                  </template>
                </div>
              </template>

              <template v-else>
                <hr v-if="entry.divided" class="pl-dropdown__divider">
                <component
                  :is="entry.href ? 'a' : 'button'"
                  :type="entry.href ? undefined : 'button'"
                  :href="entry.href && !isOptionDisabled(entry) ? entry.href : undefined"
                  :target="entry.href ? entry.target : undefined"
                  :rel="resolveLinkRel(entry)"
                  class="pl-dropdown__item"
                  :class="[
                    entry.variant && entry.variant !== 'default'
                      ? `pl-dropdown__item--${entry.variant}`
                      : undefined,
                    {
                      'pl-dropdown__item--disabled': isOptionDisabled(entry),
                      'pl-dropdown__item--checked': Boolean(entry.checked),
                    },
                  ]"
                  :role="getItemRole(entry)"
                  :aria-disabled="isOptionDisabled(entry) ? 'true' : undefined"
                  :aria-checked="(entry.type === 'checkbox' || entry.type === 'radio')
                    ? (entry.checked ? 'true' : 'false')
                    : undefined"
                  :tabindex="isOptionDisabled(entry) ? -1 : 0"
                  :data-label="entry.label"
                  @click="onItemClick($event, entry)"
                  @keydown="onItemKeydown($event, entry)"
                  @pointermove="onItemPointerMove($event, entry)"
                >
                  <span
                    v-if="hasLeadingSlot"
                    class="pl-dropdown__item-leading"
                    aria-hidden="true"
                  >
                    <slot
                      name="prefix"
                      :option="entry"
                      :disabled="isOptionDisabled(entry)"
                      :close="close"
                    >
                      <PlIcon
                        v-if="entry.type === 'checkbox' && entry.checked"
                        name="check"
                        :size="14"
                        class="pl-dropdown__item-check"
                      />
                      <span
                        v-else-if="entry.type === 'radio' && entry.checked"
                        class="pl-dropdown__radio-dot"
                      />
                      <PlIcon
                        v-else-if="entry.icon"
                        :name="entry.icon"
                        class="pl-dropdown__item-icon"
                      />
                    </slot>
                  </span>
                  <span class="pl-dropdown__item-body">
                    <slot
                      name="item"
                      :option="entry"
                      :disabled="isOptionDisabled(entry)"
                      :close="close"
                    >
                      <span class="pl-dropdown__item-label">{{ entry.label }}</span>
                      <span
                        v-if="entry.description"
                        class="pl-dropdown__item-description"
                      >
                        {{ entry.description }}
                      </span>
                    </slot>
                  </span>
                  <span
                    v-if="$slots.suffix || entry.shortcut"
                    class="pl-dropdown__item-trailing"
                    :aria-hidden="$slots.suffix ? undefined : 'true'"
                  >
                    <slot
                      name="suffix"
                      :option="entry"
                      :disabled="isOptionDisabled(entry)"
                      :close="close"
                    >
                      <span class="pl-dropdown__item-shortcut">{{ entry.shortcut }}</span>
                    </slot>
                  </span>
                </component>
              </template>
            </template>
          </template>

          <div v-else class="pl-dropdown__empty">
            <slot name="empty">
              {{ emptyText }}
            </slot>
          </div>
        </div>

        <div v-if="hasFooterSlot && !loading" class="pl-dropdown__footer">
          <slot name="footer" :close="close" />
        </div>
      </div>
    </template>
  </PlPopup>
</template>
