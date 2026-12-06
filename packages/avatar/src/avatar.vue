<script setup lang="ts">
import {
  computed,
  inject,
  onMounted,
  ref,
  useAttrs,
  useSlots,
  watch,
  type CSSProperties,
  type ComponentPublicInstance,
} from 'vue';
import { PlIcon } from '@peili-ui/icon';
import {
  defaultAvatarProps,
  type AvatarEmits,
  type AvatarExpose,
  type AvatarImageStatus,
  type AvatarProps,
  type AvatarShape,
  type AvatarSize,
  type AvatarSizePreset,
  type AvatarSlots,
  type AvatarVariant,
} from './props';
import { AVATAR_GROUP_CONTEXT_KEY } from './context';
import { PlAvatarSlot } from './slot';

const PRESET_PIXEL_MAP: { [K in AvatarSizePreset]: number } = {
  xs: 24,
  small: 32,
  default: 40,
  large: 48,
};

const CJK_REGEX = /[\u4e00-\u9fff]/;

function extractInitials(rawName: string): string {
  const trimmed = rawName.trim();
  if (!trimmed) {
    return '';
  }
  if (CJK_REGEX.test(trimmed)) {
    return trimmed.length <= 2 ? trimmed : trimmed.slice(-2);
  }
  const parts = trimmed.split(/\s+/).filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

defineOptions({
  name: 'PlAvatar',
  inheritAttrs: false,
});

const props = withDefaults(defineProps<AvatarProps>(), defaultAvatarProps());
const emit = defineEmits<AvatarEmits>();
defineSlots<AvatarSlots>();

const attrs = useAttrs();
const slots = useSlots();
const avatarGroup = inject(AVATAR_GROUP_CONTEXT_KEY, null);

const rootElRef = ref<HTMLElement>();
const imgElRef = ref<HTMLImageElement>();
const imageStatus = ref<AvatarImageStatus>(props.src ? 'loading' : 'idle');
const reloadNonce = ref(0);

watch(
  () => props.src,
  nextSrc => {
    imageStatus.value = nextSrc ? 'loading' : 'idle';
  },
);

onMounted(() => {
  const img = imgElRef.value;
  if (img && img.complete) {
    if (img.naturalWidth > 0) {
      imageStatus.value = 'loaded';
    } else if (props.src) {
      imageStatus.value = 'error';
    }
  }
});

const resolvedVariant = computed<AvatarVariant>(
  () => props.variant ?? avatarGroup?.variant.value ?? 'default',
);
const resolvedSize = computed<AvatarSize>(() => props.size ?? avatarGroup?.size.value ?? 'default');
const resolvedShape = computed<AvatarShape>(
  () => props.shape ?? avatarGroup?.shape.value ?? 'circle',
);
const resolvedBordered = computed(() => props.bordered ?? avatarGroup?.bordered.value ?? false);
const resolvedDisabled = computed(() => props.disabled ?? avatarGroup?.disabled.value ?? false);

const numericSize = computed<number | undefined>(() => {
  if (typeof resolvedSize.value === 'number' && resolvedSize.value > 0) {
    return resolvedSize.value;
  }
  return undefined;
});

const imageDimension = computed<number>(() => {
  if (numericSize.value !== undefined) {
    return numericSize.value;
  }
  return PRESET_PIXEL_MAP[resolvedSize.value as AvatarSizePreset] ?? 40;
});

const showImage = computed(() => Boolean(props.src) && imageStatus.value !== 'error');
const initials = computed(() => extractInitials(props.name));
const resolvedAlt = computed(() => props.alt ?? props.name ?? '');

const isLink = computed(() => Boolean(props.href));
const resolvedTag = computed(() => {
  if (props.as) {
    return props.as;
  }
  if (isLink.value) {
    return 'a';
  }
  return 'span';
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

const customSizeStyle = computed<CSSProperties | undefined>(() => {
  if (numericSize.value === undefined) {
    return undefined;
  }
  const px = numericSize.value;
  return {
    '--pl-avatar-size': `${px}px`,
    '--pl-avatar-font-size': `${Math.max(11, Math.round(px * 0.38))}px`,
    '--pl-avatar-icon-size': `${Math.max(14, Math.round(px * 0.5))}px`,
    '--pl-avatar-status-size': `${Math.max(7, Math.round(px * 0.25))}px`,
  } as CSSProperties;
});

const rootClasses = computed(() => [
  'pl-avatar',
  `pl-avatar--${resolvedVariant.value}`,
  `pl-avatar--${resolvedShape.value}`,
  typeof resolvedSize.value === 'string' && resolvedSize.value !== 'default'
    ? `pl-avatar--${resolvedSize.value}`
    : '',
  {
    'pl-avatar--bordered': resolvedBordered.value,
    'pl-avatar--interactive': isLink.value || isNativeButton.value,
    'pl-avatar--disabled': resolvedDisabled.value,
  },
]);

const rootAttrs = computed(() => {
  const result: { [key: string]: unknown } = {
    ...attrs,
    class: [rootClasses.value, attrs.class],
    style: [customSizeStyle.value, attrs.style],
  };

  if (isNativeAnchor.value) {
    result.href = resolvedDisabled.value ? undefined : props.href;
    result.target = props.target;
    result.rel = resolvedRel.value;
    if (resolvedDisabled.value) {
      result['aria-disabled'] = 'true';
      result.tabindex = -1;
    }
  } else if (isNativeButton.value) {
    result.type = attrs.type ?? 'button';
    result.disabled = resolvedDisabled.value ? true : undefined;
  } else {
    if (!showImage.value && resolvedAlt.value) {
      result.role = attrs.role ?? 'img';
      result['aria-label'] = attrs['aria-label'] ?? resolvedAlt.value;
    }
    if (resolvedDisabled.value) {
      result['aria-disabled'] = 'true';
    }
  }

  return result;
});

const hasFallbackContent = computed(
  () => Boolean(slots.fallback) || Boolean(slots.default) || Boolean(initials.value),
);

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

function onImgLoad(e: Event) {
  imageStatus.value = 'loaded';
  emit('load', e);
}

function onImgError(e: Event) {
  imageStatus.value = 'error';
  emit('error', e);
}

function onClick(e: MouseEvent) {
  if (resolvedDisabled.value) {
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  emit('click', e);
}

function reload() {
  if (!props.src) {
    imageStatus.value = 'idle';
    return;
  }
  imageStatus.value = 'loading';
  reloadNonce.value += 1;
}

defineExpose<AvatarExpose>({
  el: () => rootElRef.value,
  imageStatus: () => imageStatus.value,
  reload,
});
</script>

<template>
  <PlAvatarSlot
    v-if="asChild"
    :disabled="resolvedDisabled"
    :href="href"
    :target="target"
    :rel="resolvedRel"
    :set-el-ref="setRootRef"
    :on-activate="onClick"
    v-bind="rootAttrs"
  >
    <slot />
  </PlAvatarSlot>
  <component :is="resolvedTag" v-else :ref="setRootRef" v-bind="rootAttrs" @click="onClick">
    <span class="pl-avatar__inner">
      <img
        v-if="showImage"
        :key="`${src}-${reloadNonce}`"
        ref="imgElRef"
        class="pl-avatar__image"
        :src="src"
        :srcset="srcset"
        :sizes="sizes"
        :alt="resolvedAlt"
        :width="imageDimension"
        :height="imageDimension"
        :loading="loading"
        :crossorigin="crossorigin"
        :referrerpolicy="referrerpolicy"
        :style="{ objectFit: fit }"
        @load="onImgLoad"
        @error="onImgError"
      >
      <span v-else class="pl-avatar__fallback">
        <slot v-if="$slots.fallback" name="fallback" />
        <slot v-else-if="$slots.default" />
        <span v-else-if="initials" class="pl-avatar__initials">{{ initials }}</span>
        <span v-else class="pl-avatar__icon" aria-hidden="true">
          <PlIcon :name="icon || 'user'" />
        </span>
      </span>
    </span>
    <span
      v-if="status || $slots.status"
      class="pl-avatar__status"
      :class="[
        status ? `pl-avatar__status--${status}` : '',
        `pl-avatar__status--${statusPlacement}`,
      ]"
      :role="statusLabel ? 'img' : undefined"
      :aria-label="statusLabel"
      :aria-hidden="!statusLabel ? 'true' : undefined"
    >
      <slot name="status" />
    </span>
    <span v-if="!showImage && !hasFallbackContent && !icon" class="pl-avatar__sr-only" />
  </component>
</template>
