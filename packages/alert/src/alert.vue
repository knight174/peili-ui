<script setup lang="ts">
import {
  computed,
  inject,
  ref,
  useAttrs,
  useSlots,
  watch,
  type ComponentPublicInstance,
} from 'vue';
import { PlIcon } from '@peili-ui/icon';
import {
  defaultAlertProps,
  type AlertAppearance,
  type AlertCloseReason,
  type AlertEmits,
  type AlertExpose,
  type AlertProps,
  type AlertSize,
  type AlertSlotScope,
  type AlertSlots,
  type AlertVariant,
} from './props';
import { ALERT_GROUP_CONTEXT_KEY, nextAlertId } from './context';
import { PlAlertSlot } from './slot';

const VARIANT_ICON_MAP: { [K in AlertVariant]: string } = {
  default: 'info',
  secondary: 'info',
  inverted: 'info',
  primary: 'bell',
  destructive: 'error',
  success: 'success',
  warning: 'warning',
  info: 'info',
};

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

async function waitForExitAnimation(el: HTMLElement | undefined): Promise<void> {
  if (!el || typeof el.getAnimations !== 'function') {
    return;
  }
  const animations = el.getAnimations().filter(
    anim => anim.playState !== 'finished' && anim.playState !== 'idle',
  );
  if (animations.length === 0) {
    return;
  }
  await Promise.race([
    Promise.allSettled(animations.map(a => a.finished)),
    new Promise<void>((resolve) => {
      window.setTimeout(resolve, 500);
    }),
  ]);
}

defineOptions({
  name: 'PlAlert',
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<AlertProps>(),
  defaultAlertProps(),
);

const emit = defineEmits<AlertEmits>();

defineSlots<AlertSlots>();

const attrs = useAttrs();
const slots = useSlots();
const alertGroup = inject(ALERT_GROUP_CONTEXT_KEY, null);

const alertId = nextAlertId();
const titleId = `${alertId}-title`;
const descriptionId = `${alertId}-description`;

const alertElRef = ref<HTMLElement>();
const closeBtnRef = ref<HTMLButtonElement>();

const isControlled = computed(() => props.modelValue !== undefined);
const uncontrolledVisible = ref<boolean>(props.defaultOpen);
const innerLoading = ref<boolean>(false);

const isVisible = computed<boolean>(() => (
  isControlled.value ? Boolean(props.modelValue) : uncontrolledVisible.value
));

const isRendered = ref<boolean>(isVisible.value);
const isClosing = ref<boolean>(false);

let lastCloseReason: AlertCloseReason = 'programmatic';
let closeSequenceId = 0;

// 解析后的属性（支持从 PlAlertGroup 继承，子组件自身属性优先）
const resolvedVariant = computed<AlertVariant>(
  () => props.variant ?? alertGroup?.variant.value ?? 'default',
);
const resolvedAppearance = computed<AlertAppearance>(
  () => props.appearance ?? alertGroup?.appearance.value ?? 'soft',
);
const resolvedSize = computed<AlertSize>(
  () => props.size ?? alertGroup?.size.value ?? 'default',
);
const resolvedShowIcon = computed<boolean>(
  () => props.showIcon ?? alertGroup?.showIcon.value ?? true,
);
const resolvedBordered = computed<boolean>(
  () => props.bordered ?? alertGroup?.bordered.value ?? true,
);
const resolvedBanner = computed<boolean>(
  () => props.banner ?? alertGroup?.banner.value ?? false,
);
const resolvedBlock = computed<boolean>(
  () => props.block ?? alertGroup?.block.value ?? true,
);
const resolvedClosable = computed<boolean>(
  () => props.closable ?? alertGroup?.closable.value ?? false,
);
const resolvedCloseLabel = computed<string>(
  () => props.closeLabel ?? alertGroup?.closeLabel.value ?? '关闭提示',
);
const resolvedCloseOnEscape = computed<boolean>(
  () => props.closeOnEscape ?? alertGroup?.closeOnEscape.value ?? true,
);
const resolvedDisabled = computed<boolean>(
  () => props.disabled ?? alertGroup?.disabled.value ?? false,
);

const isLoading = computed(() => props.loading || innerLoading.value);
const isInteractionBlocked = computed(() => resolvedDisabled.value || isLoading.value);

const resolvedIconName = computed<string>(
  () => props.icon ?? VARIANT_ICON_MAP[resolvedVariant.value],
);

const resolvedTag = computed(() => props.as ?? (props.href ? 'a' : 'div'));
const isAnchorRoot = computed(() => resolvedTag.value === 'a');

const resolvedRole = computed<string | undefined>(() => {
  if (props.role === 'none') {
    return undefined;
  }
  if (props.role !== 'auto') {
    return props.role;
  }
  if (isAnchorRoot.value) {
    return undefined;
  }
  // 遵循无障碍指引：加载过渡态不强制使用打断式 alert 角色
  if (isLoading.value) {
    return 'status';
  }
  if (resolvedVariant.value === 'destructive') {
    return 'alert';
  }
  if (
    resolvedVariant.value === 'warning'
    || resolvedVariant.value === 'success'
    || resolvedVariant.value === 'info'
    || resolvedVariant.value === 'primary'
  ) {
    return 'status';
  }
  return 'note';
});

const hasTitleSlot = computed(() => Boolean(slots.title));
const hasDefaultSlot = computed(() => Boolean(slots.default));
const hasIconSlot = computed(() => Boolean(slots.icon || slots.prefix));
const hasActionSlot = computed(() => Boolean(slots.action || slots.suffix));
const hasTitle = computed(() => hasTitleSlot.value || Boolean(props.title));
const hasDescription = computed(() => hasDefaultSlot.value || Boolean(props.description));
const hasAction = computed(() => hasActionSlot.value || Boolean(props.action));
const hasIconArea = computed(() => isLoading.value || hasIconSlot.value || resolvedShowIcon.value);
const isIconInTitle = computed(() => props.center && hasTitle.value);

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

const alertClasses = computed(() => [
  'pl-alert',
  `pl-alert--${resolvedVariant.value}`,
  `pl-alert--${resolvedAppearance.value}`,
  `pl-alert--${resolvedSize.value}`,
  {
    'pl-alert--block': resolvedBlock.value,
    'pl-alert--banner': resolvedBanner.value,
    'pl-alert--borderless': !resolvedBordered.value,
    'pl-alert--center': props.center,
    'pl-alert--loading': isLoading.value,
    'pl-alert--disabled': resolvedDisabled.value,
    'pl-alert--interactive': Boolean(props.href) || isAnchorRoot.value,
  },
]);

const rootAriaAttrs = computed(() => {
  const result: { [key: string]: string | undefined } = {
    role: resolvedRole.value,
    'aria-busy': isLoading.value ? 'true' : undefined,
    'aria-disabled': resolvedDisabled.value ? 'true' : undefined,
  };
  // 遵循无障碍指引：仅当元素具备有效角色（或为链接）时关联 aria-labelledby / aria-describedby
  if (resolvedRole.value || isAnchorRoot.value) {
    result['aria-labelledby'] = hasTitle.value ? titleId : undefined;
    result['aria-describedby'] = hasDescription.value ? descriptionId : undefined;
  }
  return result;
});

const rootLinkAttrs = computed(() => {
  if (!isAnchorRoot.value) {
    return {};
  }
  return {
    href: !isInteractionBlocked.value ? props.href : undefined,
    target: props.target,
    rel: resolvedHrefRel.value,
    tabindex: isInteractionBlocked.value ? -1 : undefined,
  };
});

function setAlertElRef(el: Element | ComponentPublicInstance | null) {
  if (!el) {
    alertElRef.value = undefined;
    return;
  }
  if (el instanceof HTMLElement) {
    alertElRef.value = el;
    return;
  }
  if ('$el' in el && el.$el instanceof HTMLElement) {
    alertElRef.value = el.$el;
    return;
  }
  alertElRef.value = undefined;
}

function open() {
  if (!isControlled.value) {
    uncontrolledVisible.value = true;
  }
  emit('update:modelValue', true);
}

async function requestClose(reason: AlertCloseReason = 'programmatic') {
  if (
    (reason === 'close-button' || reason === 'escape')
    && isInteractionBlocked.value
  ) {
    return;
  }
  if (!isVisible.value) {
    return;
  }

  if (props.beforeClose) {
    try {
      const pending = props.beforeClose(reason);
      if (pending instanceof Promise) {
        innerLoading.value = true;
        const allowed = await pending;
        innerLoading.value = false;
        if (allowed === false) {
          return;
        }
      } else if (pending === false) {
        return;
      }
    } catch {
      innerLoading.value = false;
      return;
    }
  }

  lastCloseReason = reason;
  emit('close', reason);
  if (!isControlled.value) {
    uncontrolledVisible.value = false;
  }
  emit('update:modelValue', false);
}

function focus() {
  if (closeBtnRef.value && !closeBtnRef.value.disabled) {
    closeBtnRef.value.focus();
    return;
  }
  const container = alertElRef.value;
  if (!container) {
    return;
  }
  const first = container.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
  if (first) {
    first.focus();
    return;
  }
  if (typeof container.focus === 'function') {
    container.focus();
  }
}

function onRootClick(e: MouseEvent) {
  if (isInteractionBlocked.value) {
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  emit('click', e);
}

function onKeydown(e: KeyboardEvent) {
  if (e.key !== 'Escape' || !resolvedClosable.value || !resolvedCloseOnEscape.value) {
    return;
  }
  if (isInteractionBlocked.value) {
    return;
  }
  e.preventDefault();
  e.stopPropagation();
  requestClose('escape');
}

function onCloseClick(e: MouseEvent) {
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
  e.stopPropagation();
  emit('action', e);
  const result = await action.onClick?.(e);
  if (result !== false && action.closeOnClick === true) {
    requestClose('action');
  }
}

const slotScope: AlertSlotScope = {
  close: (reason: AlertCloseReason = 'action') => {
    requestClose(reason);
  },
};

watch(isVisible, async (visible) => {
  if (visible) {
    closeSequenceId += 1;
    isClosing.value = false;
    isRendered.value = true;
    return;
  }

  const currentSeq = closeSequenceId + 1;
  closeSequenceId = currentSeq;
  isClosing.value = true;

  await waitForExitAnimation(alertElRef.value);

  if (closeSequenceId !== currentSeq) {
    return;
  }

  isClosing.value = false;
  isRendered.value = false;
  emit('closed', lastCloseReason);
});

defineExpose<AlertExpose>({
  open,
  close: requestClose,
  focus,
  get visible() {
    return isVisible.value;
  },
});
</script>

<template>
  <PlAlertSlot
    v-if="asChild && isRendered"
    v-bind="{ ...attrs, ...rootAriaAttrs }"
    :class="alertClasses"
    :data-state="isVisible ? 'open' : 'closed'"
    :data-closing="isClosing ? '' : undefined"
    :disabled="resolvedDisabled"
    :loading="isLoading"
    :href="href"
    :target="target"
    :rel="resolvedHrefRel"
    :set-el-ref="setAlertElRef"
    :on-activate="onRootClick"
    @keydown="onKeydown"
  >
    <slot v-bind="slotScope" />
  </PlAlertSlot>

  <component
    :is="resolvedTag"
    v-else-if="isRendered"
    :id="alertId"
    :ref="setAlertElRef"
    v-bind="{ ...attrs, ...rootAriaAttrs, ...rootLinkAttrs }"
    :class="alertClasses"
    :data-state="isVisible ? 'open' : 'closed'"
    :data-closing="isClosing ? '' : undefined"
    @click="onRootClick"
    @keydown="onKeydown"
  >
    <span
      v-if="hasIconArea && !isIconInTitle"
      class="pl-alert__icon"
      aria-hidden="true"
    >
      <template v-if="isLoading">
        <slot name="loading">
          <svg
            class="pl-alert__spinner"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <circle
              class="pl-alert__spinner-track"
              cx="8"
              cy="8"
              r="6"
              stroke="currentColor"
              stroke-width="2"
            />
            <path
              class="pl-alert__spinner-arc"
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

    <div class="pl-alert__content">
      <div
        v-if="hasTitle"
        :id="titleId"
        class="pl-alert__title"
      >
        <span
          v-if="hasIconArea && isIconInTitle"
          class="pl-alert__icon pl-alert__icon--inline"
          aria-hidden="true"
        >
          <template v-if="isLoading">
            <slot name="loading">
              <svg
                class="pl-alert__spinner"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  class="pl-alert__spinner-track"
                  cx="8"
                  cy="8"
                  r="6"
                  stroke="currentColor"
                  stroke-width="2"
                />
                <path
                  class="pl-alert__spinner-arc"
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
        <slot name="title" v-bind="slotScope">
          {{ title }}
        </slot>
      </div>
      <div
        v-if="hasDescription"
        :id="descriptionId"
        class="pl-alert__description"
      >
        <slot v-bind="slotScope">
          {{ description }}
        </slot>
      </div>
    </div>

    <div
      v-if="hasAction"
      class="pl-alert__actions"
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
          class="pl-alert__action"
          :class="[
            `pl-alert__action--${action.variant ?? 'default'}`,
            { 'pl-alert__action--disabled': isInteractionBlocked || action.disabled },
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
          class="pl-alert__action"
          :class="[`pl-alert__action--${action.variant ?? 'default'}`]"
          :disabled="isInteractionBlocked || action.disabled"
          @click="onActionClick"
        >
          {{ action.label }}
        </button>
      </template>
    </div>

    <button
      v-if="resolvedClosable"
      ref="closeBtnRef"
      type="button"
      class="pl-alert__close"
      :aria-label="resolvedCloseLabel"
      :disabled="isInteractionBlocked"
      @click="onCloseClick"
    >
      <slot name="close" v-bind="slotScope">
        <PlIcon
          name="close"
          size="small"
          decorative
        />
      </slot>
    </button>
  </component>
</template>
