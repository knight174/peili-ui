<script setup lang="ts">
import {
  computed,
  inject,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useAttrs,
  useSlots,
  watch,
  type ComponentPublicInstance,
} from 'vue';
import { PlIcon } from '@peili-ui/icon';
import {
  defaultToastProps,
  type ToastCloseReason,
  type ToastEmits,
  type ToastExpose,
  type ToastProps,
  type ToastSize,
  type ToastSlotScope,
  type ToastSlots,
  type ToastVariant,
} from './props';
import { TOAST_GROUP_CONTEXT_KEY, nextToastId } from './context';
import { PlToastTrigger } from './trigger';
import {
  animateElementExit,
  announceToastMessage,
  closePopoverElement,
  findFirstFocusable,
  openPopoverElement,
} from './utils';

const VARIANT_ICON_MAP: { [K in ToastVariant]: string } = {
  default: 'info',
  secondary: 'info',
  inverted: 'info',
  primary: 'bell',
  destructive: 'error',
  success: 'success',
  warning: 'warning',
  info: 'info',
};

defineOptions({
  name: 'PlToast',
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<ToastProps>(),
  defaultToastProps(),
);

const emit = defineEmits<ToastEmits>();

defineSlots<ToastSlots>();

const attrs = useAttrs();
const slots = useSlots();
const toasterCtx = inject(TOAST_GROUP_CONTEXT_KEY, null);

const toastId = nextToastId();
const titleId = `${toastId}-title`;
const descriptionId = `${toastId}-description`;

const toastElRef = ref<HTMLElement>();
const contentRef = ref<HTMLElement>();
const closeBtnRef = ref<HTMLButtonElement>();
const triggerElRef = ref<HTMLElement>();

const inToaster = computed(() => Boolean(toasterCtx?.inToaster));
const isControlled = computed(() => props.modelValue !== undefined);
const uncontrolledVisible = ref<boolean>(
  props.defaultOpen || (props.inline && !isControlled.value),
);

// 实际可见状态（逻辑打开状态）
const isVisible = computed<boolean>(() => (
  isControlled.value ? Boolean(props.modelValue) : uncontrolledVisible.value
));

// 用于离场动画期间保持 DOM 挂载，动画结束后再卸载
const isRendered = ref<boolean>(isVisible.value);
const isClosing = ref<boolean>(false);
const isPaused = ref<boolean>(false);
const progressResetKey = ref<number>(0);

// 独立模式下的兜底 live region 文本
const standalonePolite = ref('');
const standaloneAssertive = ref('');
let standaloneAnnounceTimer: number | undefined;

let autoCloseTimer: number | undefined;
let remainingMs = 0;
let timerStartedAt = 0;
let priorFocusEl: HTMLElement | null = null;
let lastCloseReason: ToastCloseReason = 'programmatic';
let closeSequenceId = 0;

// 解析后的属性（支持从 PlToaster 继承，自身属性优先）
const resolvedVariant = computed<ToastVariant>(
  () => props.variant ?? toasterCtx?.variant.value ?? 'default',
);
const resolvedSize = computed<ToastSize>(
  () => props.size ?? toasterCtx?.size.value ?? 'default',
);
const resolvedPlacement = computed(
  () => (inToaster.value ? toasterCtx!.placement.value : props.placement),
);
const resolvedDuration = computed<number>(
  () => props.duration ?? toasterCtx?.duration.value ?? 4500,
);
const resolvedPersistent = computed<boolean>(
  () => props.persistent ?? toasterCtx?.persistent.value ?? false,
);
const resolvedClosable = computed<boolean>(
  () => props.closable ?? toasterCtx?.closable.value ?? true,
);
const resolvedCloseLabel = computed<string>(
  () => props.closeLabel ?? toasterCtx?.closeLabel.value ?? '关闭通知',
);
const resolvedShowIcon = computed<boolean>(
  () => props.showIcon ?? toasterCtx?.showIcon.value ?? true,
);
const resolvedShowProgress = computed<boolean>(
  () => props.showProgress ?? toasterCtx?.showProgress.value ?? false,
);
const resolvedPauseOnHover = computed<boolean>(
  () => props.pauseOnHover ?? toasterCtx?.pauseOnHover.value ?? true,
);
const resolvedPauseOnFocus = computed<boolean>(
  () => props.pauseOnFocus ?? toasterCtx?.pauseOnFocus.value ?? true,
);
const resolvedCloseOnEscape = computed<boolean>(
  () => props.closeOnEscape ?? toasterCtx?.closeOnEscape.value ?? true,
);
const resolvedDisabled = computed<boolean>(
  () => props.disabled ?? toasterCtx?.disabled.value ?? false,
);
const resolvedBlock = computed<boolean>(
  () => props.block ?? toasterCtx?.block.value ?? false,
);

const isStandalonePopover = computed(() => !inToaster.value && !props.inline);

const effectiveDuration = computed<number>(() => {
  if (resolvedPersistent.value || props.loading) {
    return 0;
  }
  // 内嵌静态模式默认常驻不自动关闭，除非显式传入 duration
  if (props.inline && !inToaster.value && props.duration === undefined) {
    return 0;
  }
  return Math.max(0, resolvedDuration.value);
});

const resolvedIconName = computed<string>(
  () => props.icon ?? VARIANT_ICON_MAP[resolvedVariant.value],
);

const hasTriggerSlot = computed(() => Boolean(slots.trigger));
const hasTitleSlot = computed(() => Boolean(slots.title));
const hasDefaultSlot = computed(() => Boolean(slots.default));
const hasIconSlot = computed(() => Boolean(slots.icon || slots.prefix));
const hasActionSlot = computed(() => Boolean(slots.action || slots.suffix));
const hasTitle = computed(() => hasTitleSlot.value || Boolean(props.title));
const hasDescription = computed(() => hasDefaultSlot.value || Boolean(props.description));
const hasAction = computed(
  () => hasActionSlot.value || Boolean(props.action) || Boolean(props.href),
);

const isInteractionBlocked = computed(() => resolvedDisabled.value || props.loading);

function resolveLinkRel(target: string | undefined, rel: string | undefined): string | undefined {
  if (rel) {
    return rel;
  }
  if (target === '_blank') {
    return 'noopener noreferrer';
  }
  return undefined;
}

const resolvedHrefRel = computed(() => resolveLinkRel(props.target, props.rel));
const resolvedActionRel = computed(() => resolveLinkRel(props.action?.target, props.action?.rel));

const toastClasses = computed(() => [
  'pl-toast',
  `pl-toast--${resolvedVariant.value}`,
  `pl-toast--${resolvedSize.value}`,
  {
    'pl-toast--block': resolvedBlock.value,
    'pl-toast--loading': props.loading,
    'pl-toast--disabled': resolvedDisabled.value,
    'pl-toast--inline': props.inline && !inToaster.value,
    'pl-toast--standalone': isStandalonePopover.value,
    [`pl-toast--placement-${resolvedPlacement.value}`]: isStandalonePopover.value,
    'pl-toast--paused': isPaused.value,
    'pl-toast--has-progress': resolvedShowProgress.value && effectiveDuration.value > 0,
  },
]);

const toastInlineStyle = computed(() => {
  const styles: { [key: string]: string } = {};
  if (resolvedShowProgress.value && effectiveDuration.value > 0) {
    styles['--pl-toast-duration'] = `${effectiveDuration.value}ms`;
  }
  return styles;
});

function syncStandalonePopoverAttr(el: HTMLElement | undefined) {
  if (!el) {
    return;
  }
  if (isStandalonePopover.value) {
    el.setAttribute('popover', 'manual');
  } else {
    el.removeAttribute('popover');
  }
}

function setToastElRef(el: Element | ComponentPublicInstance | null) {
  if (!el) {
    toastElRef.value = undefined;
    return;
  }
  if (el instanceof HTMLElement) {
    toastElRef.value = el;
    syncStandalonePopoverAttr(el);
    return;
  }
  if ('$el' in el && el.$el instanceof HTMLElement) {
    toastElRef.value = el.$el;
    syncStandalonePopoverAttr(el.$el);
    return;
  }
  toastElRef.value = undefined;
}

function setTriggerElRef(el: Element | ComponentPublicInstance | null) {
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

function clearTimer() {
  if (autoCloseTimer !== undefined) {
    window.clearTimeout(autoCloseTimer);
    autoCloseTimer = undefined;
  }
}

function isFocusInsideToast(): boolean {
  if (typeof document === 'undefined' || !toastElRef.value) {
    return false;
  }
  const { activeElement } = document;
  return Boolean(activeElement && toastElRef.value.contains(activeElement));
}

function restoreStandaloneFocus() {
  const target = triggerElRef.value ?? priorFocusEl;
  if (target && target.isConnected && typeof target.focus === 'function') {
    target.focus();
  }
  priorFocusEl = null;
}

function requestClose(reason: ToastCloseReason = 'programmatic') {
  if (
    (reason === 'close-button' || reason === 'escape')
    && (resolvedDisabled.value || props.loading)
  ) {
    return;
  }
  if (!isVisible.value) {
    return;
  }
  lastCloseReason = reason;
  clearTimer();

  const wasFocusedInside = isFocusInsideToast();

  emit('close', reason);
  if (!isControlled.value) {
    uncontrolledVisible.value = false;
  }
  emit('update:modelValue', false);

  if (
    wasFocusedInside
    && (reason === 'close-button' || reason === 'escape' || reason === 'action')
  ) {
    if (toasterCtx) {
      toasterCtx.notifyManualDismiss(toastElRef.value, reason);
    } else {
      nextTick(() => {
        restoreStandaloneFocus();
      });
    }
  }
}

function scheduleTimer(ms: number) {
  clearTimer();
  if (ms <= 0 || !isVisible.value) {
    return;
  }
  remainingMs = ms;
  timerStartedAt = Date.now();
  isPaused.value = false;
  autoCloseTimer = window.setTimeout(() => {
    autoCloseTimer = undefined;
    // 遵循无障碍指引：若用户当前焦点正停留在通知内部控件上，延缓自动关闭直至焦点离开
    if (resolvedPauseOnFocus.value && isFocusInsideToast()) {
      isPaused.value = true;
      remainingMs = 1000;
      return;
    }
    remainingMs = 0;
    requestClose('timeout');
  }, ms);
}

function startTimer() {
  const duration = effectiveDuration.value;
  clearTimer();
  remainingMs = duration;
  if (duration <= 0 || !isVisible.value) {
    isPaused.value = false;
    return;
  }
  progressResetKey.value += 1;
  if (resolvedPauseOnFocus.value && isFocusInsideToast()) {
    isPaused.value = true;
    return;
  }
  scheduleTimer(duration);
}

function pause() {
  if (autoCloseTimer === undefined) {
    isPaused.value = true;
    return;
  }
  const elapsed = Date.now() - timerStartedAt;
  remainingMs = Math.max(0, remainingMs - elapsed);
  clearTimer();
  isPaused.value = true;
}

function resume() {
  if (!isVisible.value || effectiveDuration.value <= 0) {
    isPaused.value = false;
    return;
  }
  if (resolvedPauseOnFocus.value && isFocusInsideToast()) {
    return;
  }
  const nextMs = remainingMs > 0 ? remainingMs : effectiveDuration.value;
  scheduleTimer(nextMs);
}

function buildAnnouncementText(): string {
  const parts: string[] = [];
  if (props.title) {
    parts.push(props.title.trim());
  }
  if (props.description) {
    parts.push(props.description.trim());
  }
  if (parts.length === 0 && contentRef.value) {
    const rawText = contentRef.value.textContent?.replace(/\s+/g, ' ').trim();
    if (rawText) {
      parts.push(rawText);
    }
  }
  const visibleText = parts.filter(Boolean).join('：');
  if (!visibleText) {
    return '';
  }
  return hasAction.value && props.actionAnnouncement
    ? `${visibleText}${props.actionAnnouncement}`
    : visibleText;
}

function triggerStandaloneLiveRegion(msg: string, prio: 'polite' | 'assertive') {
  if (standaloneAnnounceTimer !== undefined) {
    window.clearTimeout(standaloneAnnounceTimer);
  }
  // 清空后再写入以确保连续相同文案也能被读屏重新播报
  if (prio === 'assertive') {
    standaloneAssertive.value = '';
  } else {
    standalonePolite.value = '';
  }
  standaloneAnnounceTimer = window.setTimeout(() => {
    if (prio === 'assertive') {
      standaloneAssertive.value = msg;
    } else {
      standalonePolite.value = msg;
    }
  }, 16);
}

function announceCurrentToast() {
  const message = buildAnnouncementText();
  if (!message) {
    return;
  }
  if (toasterCtx) {
    toasterCtx.announce(message, props.priority);
    return;
  }
  announceToastMessage(message, props.priority, triggerStandaloneLiveRegion);
}

function open() {
  if (resolvedDisabled.value) {
    return;
  }
  if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
    priorFocusEl = document.activeElement;
  }
  if (!isControlled.value) {
    uncontrolledVisible.value = true;
  }
  emit('update:modelValue', true);
}

function focus() {
  if (closeBtnRef.value && !closeBtnRef.value.disabled) {
    closeBtnRef.value.focus();
    return;
  }
  const first = findFirstFocusable(toastElRef.value);
  first?.focus();
}

function onMouseEnter() {
  if (resolvedPauseOnHover.value && effectiveDuration.value > 0) {
    pause();
  }
}

function onMouseLeave() {
  if (resolvedPauseOnHover.value && effectiveDuration.value > 0) {
    resume();
  }
}

function onFocusIn(e: FocusEvent) {
  if (
    !inToaster.value
    && e.relatedTarget instanceof HTMLElement
    && !toastElRef.value?.contains(e.relatedTarget)
  ) {
    priorFocusEl = e.relatedTarget;
  }
  if (resolvedPauseOnFocus.value && effectiveDuration.value > 0) {
    pause();
  }
}

function onFocusOut(e: FocusEvent) {
  if (!resolvedPauseOnFocus.value) {
    return;
  }
  const nextTarget = e.relatedTarget as Node | null;
  if (nextTarget && toastElRef.value?.contains(nextTarget)) {
    return;
  }
  if (effectiveDuration.value > 0) {
    resume();
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.key !== 'Escape' || !resolvedCloseOnEscape.value) {
    return;
  }
  if (resolvedDisabled.value || props.loading) {
    return;
  }
  e.preventDefault();
  e.stopPropagation();
  requestClose('escape');
}

function onCloseButtonClick(e: MouseEvent) {
  if (isStandalonePopover.value) {
    // 拦截原生 popovertarget 立即隐藏，交由带退场动画兜底的 closePopoverElement 处理
    e.preventDefault();
  }
  e.stopPropagation();
  requestClose('close-button');
}

async function onActionClick(e: MouseEvent) {
  const { action } = props;
  if (!action || isInteractionBlocked.value || action.disabled) {
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  emit('action', e);
  const result = await action.onClick?.(e);
  if (result !== false && action.closeOnClick !== false) {
    requestClose('action');
  }
}

function onHrefClick(e: MouseEvent) {
  if (isInteractionBlocked.value) {
    e.preventDefault();
    e.stopPropagation();
  }
}

function onNativeToggle(e: Event) {
  if (!isStandalonePopover.value) {
    return;
  }
  const toggleEvent = e as Event & { newState?: string };
  if (toggleEvent.newState === 'closed' && isVisible.value && !isClosing.value) {
    requestClose('close-button');
  }
}

const slotScope: ToastSlotScope = {
  close: (reason: ToastCloseReason = 'action') => requestClose(reason),
  pause,
  resume,
};

watch(
  isVisible,
  async (visible, prevVisible) => {
    if (visible) {
      closeSequenceId += 1;
      isClosing.value = false;
      isRendered.value = true;
      toasterCtx?.registerChildOpen(toastId, true);
      await nextTick();
      if (isStandalonePopover.value) {
        openPopoverElement(toastElRef.value);
      }
      startTimer();
      announceCurrentToast();
      emit('open');
      return;
    }

    if (prevVisible === undefined && !isRendered.value) {
      return;
    }

    const currentSeq = closeSequenceId + 1;
    closeSequenceId = currentSeq;
    clearTimer();
    isClosing.value = true;

    if (isStandalonePopover.value) {
      await closePopoverElement(toastElRef.value, { animate: true });
    } else if (toastElRef.value) {
      await animateElementExit(toastElRef.value);
    }

    if (closeSequenceId !== currentSeq) {
      return;
    }

    isClosing.value = false;
    isRendered.value = false;
    toasterCtx?.registerChildOpen(toastId, false);
    emit('closed', lastCloseReason);
  },
  { immediate: false },
);

watch(isStandalonePopover, () => {
  syncStandalonePopoverAttr(toastElRef.value);
});

// loading / duration / persistent 变更时重新同步倒计时（例如 toast.promise 从 loading 切换为 success）
watch(
  [effectiveDuration, () => props.loading],
  () => {
    if (isVisible.value) {
      startTimer();
    }
  },
);

// 标题或描述在打开状态下原地更新时重新播报
watch(
  [() => props.title, () => props.description, () => props.variant],
  async () => {
    if (isVisible.value) {
      await nextTick();
      announceCurrentToast();
    }
  },
);

onMounted(async () => {
  if (isVisible.value) {
    isRendered.value = true;
    toasterCtx?.registerChildOpen(toastId, true);
    await nextTick();
    if (isStandalonePopover.value) {
      openPopoverElement(toastElRef.value);
    }
    startTimer();
    announceCurrentToast();
    emit('open');
  }
});

onBeforeUnmount(() => {
  clearTimer();
  if (standaloneAnnounceTimer !== undefined) {
    window.clearTimeout(standaloneAnnounceTimer);
  }
  toasterCtx?.registerChildOpen(toastId, false);
  if (isStandalonePopover.value && toastElRef.value) {
    closePopoverElement(toastElRef.value, { animate: false });
  }
});

defineExpose<ToastExpose>({
  open,
  close: requestClose,
  pause,
  resume,
  focus,
  get visible() {
    return isVisible.value;
  },
});
</script>

<template>
  <PlToastTrigger
    v-if="hasTriggerSlot"
    :toast-id="toastId"
    :is-open="isVisible"
    :disabled="resolvedDisabled"
    :as-child="asChild"
    :set-el-ref="setTriggerElRef"
    :on-trigger-open="open"
  >
    <slot name="trigger" v-bind="slotScope" />
  </PlToastTrigger>

  <!-- 独立模式下预挂载的 ARIA live region（当 document.ariaNotify 不可用时兜底） -->
  <template v-if="!inToaster">
    <p
      v-if="standalonePolite || standaloneAssertive"
      class="pl-toast__sr-only"
    >
      屏幕阅读器通知播报
    </p>
    <div
      class="pl-toast__sr-only"
      aria-live="polite"
      aria-atomic="true"
    >
      {{ standalonePolite }}
    </div>
    <div
      class="pl-toast__sr-only"
      aria-live="assertive"
      aria-atomic="true"
    >
      {{ standaloneAssertive }}
    </div>
  </template>

  <component
    :is="as || 'div'"
    v-if="isRendered"
    :id="toastId"
    :ref="setToastElRef"
    v-bind="attrs"
    :class="toastClasses"
    :style="toastInlineStyle"
    :data-state="isVisible ? 'open' : 'closed'"
    :data-closing="isClosing ? '' : undefined"
    :aria-busy="loading ? 'true' : undefined"
    :aria-disabled="resolvedDisabled ? 'true' : undefined"
    :aria-labelledby="hasTitle ? titleId : undefined"
    :aria-describedby="hasDescription ? descriptionId : undefined"
    @mouseenter="onMouseEnter"
    @mouseleave="onMouseLeave"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
    @keydown="onKeydown"
    @toggle="onNativeToggle"
  >
    <span
      v-if="loading || hasIconSlot || resolvedShowIcon"
      class="pl-toast__icon"
      aria-hidden="true"
    >
      <template v-if="loading">
        <slot name="loading">
          <svg
            class="pl-toast__spinner"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <circle
              class="pl-toast__spinner-track"
              cx="8"
              cy="8"
              r="6"
              stroke="currentColor"
              stroke-width="2"
            />
            <path
              class="pl-toast__spinner-arc"
              d="M8 2a6 6 0 0 1 6 6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </slot>
      </template>
      <slot
        v-else-if="hasIconSlot"
        name="icon"
        v-bind="slotScope"
      >
        <slot name="prefix" v-bind="slotScope" />
      </slot>
      <PlIcon
        v-else
        :name="resolvedIconName"
        decorative
      />
    </span>

    <div ref="contentRef" class="pl-toast__content">
      <div
        v-if="hasTitle"
        :id="titleId"
        class="pl-toast__title"
      >
        <slot name="title" v-bind="slotScope">
          {{ title }}
        </slot>
      </div>
      <div
        v-if="hasDescription"
        :id="descriptionId"
        class="pl-toast__description"
      >
        <slot v-bind="slotScope">
          {{ description }}
        </slot>
      </div>
    </div>

    <div
      v-if="hasAction"
      class="pl-toast__actions"
    >
      <slot
        v-if="hasActionSlot"
        name="action"
        v-bind="slotScope"
      >
        <slot name="suffix" v-bind="slotScope" />
      </slot>

      <template v-else-if="action">
        <a
          v-if="action.href"
          class="pl-toast__action"
          :class="[
            `pl-toast__action--${action.variant ?? 'default'}`,
            { 'pl-toast__action--disabled': isInteractionBlocked || action.disabled },
          ]"
          :href="!(isInteractionBlocked || action.disabled) ? action.href : undefined"
          :target="action.target"
          :rel="resolvedActionRel"
          :aria-disabled="isInteractionBlocked || action.disabled ? 'true' : undefined"
          :tabindex="isInteractionBlocked || action.disabled ? -1 : undefined"
          @click="onActionClick"
        >
          {{ action.label }}
        </a>
        <button
          v-else
          type="button"
          class="pl-toast__action"
          :class="[`pl-toast__action--${action.variant ?? 'default'}`]"
          :disabled="isInteractionBlocked || action.disabled"
          @click="onActionClick"
        >
          {{ action.label }}
        </button>
      </template>

      <a
        v-else-if="href"
        class="pl-toast__action pl-toast__action--default"
        :class="{ 'pl-toast__action--disabled': isInteractionBlocked }"
        :href="!isInteractionBlocked ? href : undefined"
        :target="target"
        :rel="resolvedHrefRel"
        :aria-disabled="isInteractionBlocked ? 'true' : undefined"
        :tabindex="isInteractionBlocked ? -1 : undefined"
        @click="onHrefClick"
      >
        查看详情
      </a>
    </div>

    <button
      v-if="resolvedClosable"
      ref="closeBtnRef"
      type="button"
      class="pl-toast__close"
      :aria-label="resolvedCloseLabel"
      :disabled="isInteractionBlocked"
      :popovertarget="isStandalonePopover ? toastId : undefined"
      :popovertargetaction="isStandalonePopover ? 'hide' : undefined"
      @click="onCloseButtonClick"
    >
      <slot name="close" v-bind="slotScope">
        <PlIcon
          name="close"
          size="small"
          decorative
        />
      </slot>
    </button>

    <div
      v-if="resolvedShowProgress && effectiveDuration > 0"
      :key="progressResetKey"
      class="pl-toast__progress"
      aria-hidden="true"
    >
      <div class="pl-toast__progress-bar" />
    </div>
  </component>
</template>
