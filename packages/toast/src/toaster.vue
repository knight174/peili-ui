<script setup lang="ts">
import {
  computed,
  defineComponent,
  h,
  isVNode,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  watch,
  type PropType,
  type VNode,
} from 'vue';
import PlToast from './toast.vue';
import { TOAST_GROUP_CONTEXT_KEY } from './context';
import {
  defaultToasterProps,
  type ToastCloseReason,
  type ToastPriority,
  type ToastRecord,
  type ToasterEmits,
  type ToasterExpose,
  type ToasterProps,
} from './props';
import {
  getToastsForToaster,
  registerToasterHost,
  removeToastRecord,
  toast,
  unregisterToasterHost,
  updateToasterMax,
} from './store';
import {
  announceToastMessage,
  closePopoverElement,
  findFirstFocusable,
  hasOpenModalDialog,
  openPopoverElement,
  toCssSize,
} from './utils';

const DynamicDescription = defineComponent({
  name: 'PlToastDynamicDescription',
  props: {
    content: {
      type: [String, Object, Function] as PropType<string | VNode | (() => VNode | string)>,
      required: true,
    },
  },
  setup(props) {
    return () => {
      if (typeof props.content === 'function') {
        return props.content();
      }
      if (isVNode(props.content)) {
        return props.content;
      }
      return h('span', props.content);
    };
  },
});

defineOptions({
  name: 'PlToaster',
});

const props = withDefaults(
  defineProps<ToasterProps>(),
  defaultToasterProps(),
);

const emit = defineEmits<ToasterEmits>();

const hostToken = Symbol('pl-toaster-host');
const viewportRef = ref<HTMLElement>();
const openChildIds = ref<Set<string>>(new Set());
const isModalActive = ref(false);

const politeAnnouncement = ref('');
const assertiveAnnouncement = ref('');
let announceTimer: number | undefined;
let priorFocusEl: HTMLElement | null = null;
let modalObserver: MutationObserver | undefined;

const imperativeToasts = computed<ToastRecord[]>(() => getToastsForToaster(props.toasterId));

const hasVisibleToasts = computed(() => (
  imperativeToasts.value.length > 0 || openChildIds.value.size > 0
));

const isViewportOpen = computed(() => (
  hasVisibleToasts.value && !(props.suppressDuringModal && isModalActive.value)
));

const viewportStyle = computed(() => {
  const styles: { [key: string]: string } = {};
  const offsetVal = toCssSize(props.offset);
  const gapVal = toCssSize(props.gap);
  if (offsetVal) {
    styles['--pl-toast-viewport-offset'] = offsetVal;
  }
  if (gapVal) {
    styles['--pl-toast-stack-gap'] = gapVal;
  }
  return styles;
});

function triggerLiveRegionFallback(message: string, priority: ToastPriority) {
  if (announceTimer !== undefined) {
    window.clearTimeout(announceTimer);
  }
  if (priority === 'assertive') {
    assertiveAnnouncement.value = '';
  } else {
    politeAnnouncement.value = '';
  }
  announceTimer = window.setTimeout(() => {
    if (priority === 'assertive') {
      assertiveAnnouncement.value = message;
    } else {
      politeAnnouncement.value = message;
    }
  }, 16);
}

function announce(message: string, priority: ToastPriority) {
  if (props.suppressDuringModal && isModalActive.value) {
    return;
  }
  announceToastMessage(message, priority, triggerLiveRegionFallback);
}

function registerChildOpen(id: string, open: boolean) {
  const next = new Set(openChildIds.value);
  if (open) {
    next.add(id);
  } else {
    next.delete(id);
  }
  openChildIds.value = next;
}

function onRegionFocusIn(e: FocusEvent) {
  const fromEl = e.relatedTarget;
  if (
    fromEl instanceof HTMLElement
    && viewportRef.value
    && !viewportRef.value.contains(fromEl)
  ) {
    priorFocusEl = fromEl;
  }
}

function onRegionFocusOut(e: FocusEvent) {
  const nextEl = e.relatedTarget as Node | null;
  if (nextEl && viewportRef.value?.contains(nextEl)) {
    return;
  }
  if (!hasVisibleToasts.value) {
    priorFocusEl = null;
  }
}

function notifyManualDismiss(dismissedEl: HTMLElement | undefined) {
  nextTick(() => {
    const viewport = viewportRef.value;
    if (!viewport) {
      return;
    }
    const toastEls = Array.from(viewport.querySelectorAll<HTMLElement>('.pl-toast')).filter(
      el => el !== dismissedEl && el.getAttribute('data-state') === 'open' && !el.hasAttribute('data-closing'),
    );

    if (toastEls.length > 0) {
      const targetFocusable = findFirstFocusable(toastEls[0]);
      if (targetFocusable) {
        targetFocusable.focus();
        return;
      }
    }

    if (priorFocusEl && priorFocusEl.isConnected && typeof priorFocusEl.focus === 'function') {
      priorFocusEl.focus();
    }
    priorFocusEl = null;
  });
}

function handleRecordClose(id: string, reason: ToastCloseReason) {
  toast.dismiss(id, reason);
  emit('dismiss', id, reason);
}

function handleRecordClosed(id: string) {
  removeToastRecord(id);
}

function dismiss(id?: string) {
  if (id !== undefined) {
    toast.dismiss(id, 'programmatic');
    return;
  }
  imperativeToasts.value.forEach(item => toast.dismiss(item.id, 'programmatic'));
}

function clear() {
  toast.clear(props.toasterId);
}

function syncModalState() {
  isModalActive.value = hasOpenModalDialog();
}

function setupModalObserver() {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') {
    return;
  }
  syncModalState();
  modalObserver = new MutationObserver(() => {
    syncModalState();
  });
  modalObserver.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['open', 'aria-modal', 'role'],
  });
}

function teardownModalObserver() {
  modalObserver?.disconnect();
  modalObserver = undefined;
}

provide(TOAST_GROUP_CONTEXT_KEY, {
  inToaster: true,
  toasterId: computed(() => props.toasterId),
  placement: computed(() => props.placement),
  variant: computed(() => props.variant),
  size: computed(() => props.size),
  duration: computed(() => props.duration),
  persistent: computed(() => props.persistent),
  closable: computed(() => props.closable),
  closeLabel: computed(() => props.closeLabel),
  showIcon: computed(() => props.showIcon),
  showProgress: computed(() => props.showProgress),
  pauseOnHover: computed(() => props.pauseOnHover),
  pauseOnFocus: computed(() => props.pauseOnFocus),
  closeOnEscape: computed(() => props.closeOnEscape),
  disabled: computed(() => props.disabled),
  block: computed(() => props.block),
  announce,
  notifyManualDismiss,
  registerChildOpen,
});

function syncViewportPopover() {
  if (isViewportOpen.value) {
    openPopoverElement(viewportRef.value);
  } else {
    closePopoverElement(viewportRef.value, { animate: false });
  }
}

watch(
  isViewportOpen,
  () => {
    nextTick(syncViewportPopover);
  },
);

watch(
  () => props.toasterId,
  (nextId, prevId) => {
    if (prevId && prevId !== nextId) {
      unregisterToasterHost(prevId, hostToken);
      registerToasterHost(nextId, hostToken, props.max);
    }
  },
);

watch(
  () => props.max,
  (nextMax) => {
    updateToasterMax(props.toasterId, nextMax);
  },
);

watch(
  () => props.suppressDuringModal,
  (enabled) => {
    teardownModalObserver();
    if (enabled) {
      setupModalObserver();
    } else {
      isModalActive.value = false;
    }
  },
);

onMounted(() => {
  registerToasterHost(props.toasterId, hostToken, props.max);
  if (props.suppressDuringModal) {
    setupModalObserver();
  }
  if (isViewportOpen.value) {
    openPopoverElement(viewportRef.value);
  }
});

onBeforeUnmount(() => {
  unregisterToasterHost(props.toasterId, hostToken);
  teardownModalObserver();
  if (announceTimer !== undefined) {
    window.clearTimeout(announceTimer);
  }
  closePopoverElement(viewportRef.value, { animate: false });
});

defineExpose<ToasterExpose>({
  dismiss,
  clear,
});
</script>

<template>
  <component
    :is="as || 'section'"
    class="pl-toaster-root"
    role="region"
    :aria-label="label"
    :data-toaster-id="toasterId"
  >
    <!-- 常驻预挂载的降级 ARIA live region（当 document.ariaNotify 不可用时生效） -->
    <p
      v-if="politeAnnouncement || assertiveAnnouncement"
      class="pl-toast__sr-only"
    >
      {{ announcementContext }}
    </p>
    <div
      class="pl-toast__sr-only"
      aria-live="polite"
      aria-atomic="true"
    >
      {{ politeAnnouncement }}
    </div>
    <div
      class="pl-toast__sr-only"
      aria-live="assertive"
      aria-atomic="true"
    >
      {{ assertiveAnnouncement }}
    </div>

    <!-- Top Layer manual popover 堆叠容器 -->
    <div
      ref="viewportRef"
      popover="manual"
      class="pl-toaster"
      :class="[`pl-toaster--${placement}`]"
      :style="viewportStyle"
      @focusin="onRegionFocusIn"
      @focusout="onRegionFocusOut"
    >
      <PlToast
        v-for="item in imperativeToasts"
        :key="item.id"
        :model-value="item.open"
        :title="item.title"
        :description="typeof item.description === 'string' ? item.description : ''"
        :variant="item.variant"
        :size="item.size"
        :duration="item.duration"
        :persistent="item.persistent"
        :closable="item.closable"
        :close-label="item.closeLabel"
        :show-icon="item.showIcon"
        :icon="item.icon"
        :show-progress="item.showProgress"
        :pause-on-hover="item.pauseOnHover"
        :pause-on-focus="item.pauseOnFocus"
        :close-on-escape="item.closeOnEscape"
        :loading="item.loading"
        :disabled="item.disabled"
        :block="item.block"
        :priority="item.priority"
        :action="item.action"
        :href="item.href"
        :target="item.target"
        :rel="item.rel"
        @close="reason => handleRecordClose(item.id, reason)"
        @closed="() => handleRecordClosed(item.id)"
      >
        <template
          v-if="item.description && typeof item.description !== 'string'"
          #default
        >
          <DynamicDescription :content="item.description" />
        </template>
      </PlToast>

      <slot />
    </div>
  </component>
</template>
