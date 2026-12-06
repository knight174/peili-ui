<script setup lang="ts">
import {
  computed,
  inject,
  ref,
  useAttrs,
  useSlots,
  type ComponentPublicInstance,
} from 'vue';
import {
  defaultCardProps,
  type CardEmits,
  type CardExpose,
  type CardProps,
  type CardShadow,
  type CardSize,
  type CardSlots,
  type CardVariant,
} from './props';
import { CARD_GROUP_CONTEXT_KEY } from './context';
import { PlCardSlot } from './slot';

defineOptions({
  name: 'PlCard',
  inheritAttrs: false,
});

const props = withDefaults(defineProps<CardProps>(), defaultCardProps());
const emit = defineEmits<CardEmits>();
defineSlots<CardSlots>();

const attrs = useAttrs();
const slots = useSlots();
const cardGroup = inject(CARD_GROUP_CONTEXT_KEY, null);

const rootElRef = ref<HTMLElement>();

const resolvedVariant = computed<CardVariant>(
  () => props.variant ?? cardGroup?.variant.value ?? 'default',
);
const resolvedSize = computed<CardSize>(() => props.size ?? cardGroup?.size.value ?? 'default');
const resolvedShadow = computed<CardShadow>(() => props.shadow ?? cardGroup?.shadow.value ?? 'never');
const resolvedBordered = computed(() => props.bordered ?? cardGroup?.bordered.value ?? true);
const resolvedHoverable = computed(() => props.hoverable ?? cardGroup?.hoverable.value ?? false);
const resolvedDivided = computed(() => props.divided ?? cardGroup?.divided.value ?? false);
const resolvedDisabled = computed(() => props.disabled ?? cardGroup?.disabled.value ?? false);
const resolvedLoading = computed(() => Boolean(props.loading));
const isBlocked = computed(() => resolvedDisabled.value || resolvedLoading.value);

const hasCover = computed(() => Boolean(slots.cover));
const hasTitle = computed(() => Boolean(slots.title) || Boolean(props.title));
const hasSubtitle = computed(() => Boolean(slots.subtitle) || Boolean(props.subtitle));
const hasExtra = computed(() => Boolean(slots.extra));
const hasHeader = computed(
  () => Boolean(slots.header) || hasTitle.value || hasSubtitle.value || hasExtra.value,
);
const hasBody = computed(() => Boolean(slots.default));
const hasFooter = computed(() => Boolean(slots.footer));

const useStretchedLink = computed(() => {
  if (!props.href || !hasTitle.value) {
    return false;
  }
  return Boolean(props.stretchedLink) || hasExtra.value || hasFooter.value;
});

const isWholeCardLink = computed(() => Boolean(props.href) && !useStretchedLink.value);

const resolvedTag = computed(() => {
  if (props.as) {
    return props.as;
  }
  if (isWholeCardLink.value) {
    return 'a';
  }
  return 'article';
});

const isNativeAnchor = computed(() => resolvedTag.value === 'a');
const isNativeButton = computed(() => resolvedTag.value === 'button');

const resolvedRel = computed(() => {
  if (props.rel) {
    return props.rel;
  }
  if (props.target === '_blank') {
    return 'noopener noreferrer';
  }
  return undefined;
});

const isInteractive = computed(
  () => Boolean(props.clickable) || isWholeCardLink.value || useStretchedLink.value,
);

const rootClasses = computed(() => [
  'pl-card',
  `pl-card--${resolvedVariant.value}`,
  `pl-card--shadow-${resolvedShadow.value}`,
  `pl-card--layout-${props.layout}`,
  resolvedSize.value !== 'default' ? `pl-card--${resolvedSize.value}` : '',
  {
    'pl-card--borderless': !resolvedBordered.value,
    'pl-card--divided': resolvedDivided.value,
    'pl-card--hoverable': resolvedHoverable.value || isInteractive.value,
    'pl-card--clickable': isInteractive.value,
    'pl-card--selected': props.selected,
    'pl-card--disabled': resolvedDisabled.value,
    'pl-card--loading': resolvedLoading.value,
  },
]);

const rootAttrs = computed(() => {
  const result: { [key: string]: unknown } = {
    ...attrs,
    class: [rootClasses.value, attrs.class],
    'aria-busy': resolvedLoading.value ? 'true' : undefined,
  };

  if (isNativeAnchor.value) {
    result.href = isBlocked.value ? undefined : props.href;
    result.target = props.target;
    result.rel = resolvedRel.value;
    if (isBlocked.value) {
      result['aria-disabled'] = 'true';
      result.tabindex = -1;
    }
  } else if (isNativeButton.value) {
    result.type = attrs.type ?? 'button';
    result.disabled = resolvedDisabled.value ? true : undefined;
    if (resolvedLoading.value) {
      result['aria-disabled'] = 'true';
    }
  } else {
    if (props.clickable && !useStretchedLink.value) {
      result.role = attrs.role ?? 'button';
      result.tabindex = isBlocked.value ? -1 : attrs.tabindex ?? 0;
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

function onClick(e: MouseEvent) {
  if (isBlocked.value) {
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  emit('click', e);
}

function onKeydown(e: KeyboardEvent) {
  if (!props.clickable || useStretchedLink.value || isNativeButton.value || isNativeAnchor.value) {
    return;
  }
  if (isBlocked.value) {
    return;
  }
  if (e.key === 'Enter') {
    rootElRef.value?.click();
  } else if (e.key === ' ') {
    e.preventDefault();
  }
}

function onKeyup(e: KeyboardEvent) {
  if (!props.clickable || useStretchedLink.value || isNativeButton.value || isNativeAnchor.value) {
    return;
  }
  if (isBlocked.value) {
    return;
  }
  if (e.key === ' ') {
    rootElRef.value?.click();
  }
}

defineExpose<CardExpose>({
  el: () => rootElRef.value,
});
</script>

<template>
  <PlCardSlot
    v-if="asChild"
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
  </PlCardSlot>
  <component
    :is="resolvedTag"
    v-else
    :ref="setRootRef"
    v-bind="rootAttrs"
    @click="onClick"
    @keydown="onKeydown"
    @keyup="onKeyup"
  >
    <div class="pl-card__inner">
      <div v-if="hasCover" class="pl-card__cover">
        <slot name="cover" />
      </div>

      <div class="pl-card__main">
        <header v-if="hasHeader" class="pl-card__header">
          <slot name="header">
            <div class="pl-card__heading">
              <component :is="titleAs" v-if="hasTitle" class="pl-card__title">
                <a
                  v-if="useStretchedLink"
                  class="pl-card__link"
                  :href="isBlocked ? undefined : href"
                  :target="target"
                  :rel="resolvedRel"
                  :aria-disabled="isBlocked ? 'true' : undefined"
                  :tabindex="isBlocked ? -1 : undefined"
                >
                  <slot name="title">{{ title }}</slot>
                </a>
                <slot v-else name="title">
                  {{ title }}
                </slot>
              </component>
              <p v-if="hasSubtitle" class="pl-card__subtitle">
                <slot name="subtitle">
                  {{ subtitle }}
                </slot>
              </p>
            </div>
            <div v-if="hasExtra" class="pl-card__extra">
              <slot name="extra" />
            </div>
          </slot>
        </header>

        <div v-if="hasBody" class="pl-card__body">
          <slot />
        </div>

        <footer v-if="hasFooter" class="pl-card__footer">
          <slot name="footer" />
        </footer>
      </div>
    </div>

    <div v-if="resolvedLoading" class="pl-card__loading" aria-hidden="true">
      <slot name="loading">
        <svg class="pl-card__spinner" viewBox="0 0 24 24" fill="none">
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke="currentColor"
            stroke-opacity="0.22"
            stroke-width="2.5"
          />
          <path
            d="M21 12a9 9 0 0 0-9-9"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
          />
        </svg>
      </slot>
    </div>
  </component>
</template>
