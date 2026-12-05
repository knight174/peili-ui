<script setup lang="ts">
import {
  Comment,
  ComponentPublicInstance,
  Fragment,
  Text,
  VNode,
  computed,
  defineComponent,
  h,
  inject,
  isVNode,
  ref,
  useAttrs,
  useSlots,
  type PropType,
  type StyleValue,
} from 'vue';
import {
  defaultIconProps,
  IconProps,
  IconEmits,
  IconSlots,
  IconExpose,
  IconSize,
  IconSvgDefinition,
  IconVariant,
} from './props';
import { ICON_GROUP_CONTEXT_KEY } from './context';
import { getIcon, isSvgDefinition } from './registry';
import { PlIconSlot } from './slot';

defineOptions({
  name: 'PlIcon',
});

const PRESET_SIZES: Set<string> = new Set<IconSize>([
  'xs',
  'small',
  'default',
  'large',
  'xl',
]);

const PlIconSvgRenderer = defineComponent({
  name: 'PlIconSvgRenderer',
  props: {
    definition: {
      type: Object as PropType<IconSvgDefinition>,
      required: true,
    },
  },
  setup(svgProps) {
    return () => {
      const def = svgProps.definition;
      const isStroked = def.stroked !== false;
      return h(
        'svg',
        {
          class: 'pl-icon__svg',
          viewBox: def.viewBox ?? '0 0 24 24',
          fill: def.fill ?? 'none',
          stroke: def.stroke ?? 'currentColor',
          'stroke-width': isStroked ? 'var(--pl-icon-stroke-width, 1.75)' : undefined,
          'stroke-linecap': isStroked ? 'round' : undefined,
          'stroke-linejoin': isStroked ? 'round' : undefined,
          'aria-hidden': 'true',
          focusable: 'false',
        },
        def.elements.map(el => h(el.tag, el.attrs)),
      );
    };
  },
});

const props = withDefaults(defineProps<IconProps>(), defaultIconProps());

const emit = defineEmits<IconEmits>();

defineSlots<IconSlots>();

const slots = useSlots();
const attrs = useAttrs();
const iconGroup = inject(ICON_GROUP_CONTEXT_KEY, null);

const iconRef = ref<Element | ComponentPublicInstance | null>(null);

function setIconRef(el: Element | ComponentPublicInstance | null) {
  iconRef.value = el;
}

const resolvedVariant = computed<IconVariant>(
  () => props.variant ?? iconGroup?.variant.value ?? 'inherit',
);
const resolvedSize = computed(() => props.size ?? iconGroup?.size.value ?? 'default');
const resolvedColor = computed(() => props.color ?? iconGroup?.color.value);
const resolvedStrokeWidth = computed(() => props.strokeWidth ?? iconGroup?.strokeWidth.value);
const resolvedDisabled = computed<boolean>(
  () => props.disabled ?? iconGroup?.disabled.value ?? false,
);

const isPresetSize = computed(
  () => typeof resolvedSize.value === 'string' && PRESET_SIZES.has(resolvedSize.value),
);

const tag = computed(() => props.as ?? (props.href ? 'a' : 'span'));
const isNativeButton = computed(() => tag.value === 'button');
const isAnchor = computed(() => tag.value === 'a');
const isInteractive = computed(() => isNativeButton.value || isAnchor.value);

const hasAccessibleName = computed(
  () => Boolean(props.label) || Boolean(attrs['aria-label']) || Boolean(attrs['aria-labelledby']),
);

const resolvedSymbolHref = computed(() => {
  if (props.symbol) {
    return props.symbol.includes('#') ? props.symbol : `#${props.symbol}`;
  }
  if (props.name && props.name.startsWith('#')) {
    return props.name;
  }
  return '';
});

const cssIconClass = computed(() => (props.name && props.name.startsWith('i-') ? props.name : ''));

const registeredIcon = computed(() => {
  if (!props.name || props.name.startsWith('i-') || props.name.startsWith('#')) {
    return undefined;
  }
  return getIcon(props.name);
});

const registeredSvgDefinition = computed(() => {
  const def = registeredIcon.value;
  if (def && isSvgDefinition(def)) {
    return def;
  }
  return undefined;
});

const registeredComponent = computed(() => {
  const def = registeredIcon.value;
  if (def && !isSvgDefinition(def)) {
    return def;
  }
  return undefined;
});

function toCssUrl(src: string): string {
  const escaped = src.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/[\r\n]/g, '');
  return `url("${escaped}")`;
}

const srcStyle = computed<StyleValue | undefined>(() => {
  if (!props.src) {
    return undefined;
  }
  return { '--pl-icon-src': toCssUrl(props.src) };
});

const componentAttrs = computed(() => {
  const result: { [key: string]: unknown } = {};
  const isDisabled = resolvedDisabled.value;

  if (props.label) {
    result['aria-label'] = props.label;
  }

  if (isNativeButton.value) {
    result.type = props.type;
    if (isDisabled) {
      result.disabled = true;
    } else if (props.loading) {
      result['aria-disabled'] = 'true';
    }
  } else if (isAnchor.value) {
    if (props.href !== undefined && !isDisabled) {
      result.href = props.href;
    }
    if (props.target !== undefined) {
      result.target = props.target;
    }
    if (props.rel !== undefined) {
      result.rel = props.rel;
    } else if (props.target === '_blank') {
      result.rel = 'noopener noreferrer';
    }
    if (isDisabled) {
      result.role = 'link';
    }
    if (isDisabled || props.loading) {
      result['aria-disabled'] = 'true';
    }
  } else {
    if (props.href !== undefined && !isDisabled) {
      result.href = props.href;
    }
    if (props.target !== undefined) {
      result.target = props.target;
    }
    if (props.rel !== undefined) {
      result.rel = props.rel;
    } else if (props.target === '_blank') {
      result.rel = 'noopener noreferrer';
    }

    if (hasAccessibleName.value) {
      if (attrs.role === undefined) {
        result.role = 'img';
      }
    } else if (attrs['aria-hidden'] === undefined) {
      result['aria-hidden'] = 'true';
    }

    if (isDisabled) {
      if (attrs.tabindex !== undefined) {
        result.tabindex = -1;
      }
      result['aria-disabled'] = 'true';
    } else if (props.loading) {
      result['aria-disabled'] = 'true';
    }
  }

  if (props.loading) {
    result['aria-busy'] = 'true';
  }

  return result;
});

const classes = computed(() => {
  const result = [`pl-icon--${resolvedVariant.value}`];
  if (isPresetSize.value && resolvedSize.value !== 'default') {
    result.push(`pl-icon--${resolvedSize.value}`);
  }
  if (props.spin) {
    result.push('pl-icon--spin');
  }
  if (props.flip) {
    result.push(`pl-icon--flip-${props.flip}`);
  }
  if (props.loading) {
    result.push('pl-icon--loading');
  }
  if (resolvedDisabled.value) {
    result.push('pl-icon--disabled');
  }
  if (isInteractive.value) {
    result.push('pl-icon--interactive');
  }
  return result;
});

const customStyle = computed<{ [key: string]: string }>(() => {
  const style: { [key: string]: string } = {};

  if (!isPresetSize.value) {
    const raw = resolvedSize.value;
    style['--pl-icon-size'] = typeof raw === 'number' ? `${raw}px` : String(raw);
  }
  if (resolvedColor.value !== undefined) {
    style['--pl-icon-color'] = resolvedColor.value;
  }
  if (resolvedStrokeWidth.value !== undefined) {
    style['--pl-icon-stroke-width'] = String(resolvedStrokeWidth.value);
  }
  if (props.rotate !== undefined) {
    style['--pl-icon-rotate'] = `${props.rotate}deg`;
  }
  return style;
});

function hasRenderableVNodes(nodes: VNode[]): boolean {
  return nodes.some(node => {
    if (node.type === Comment) {
      return false;
    }
    if (node.type === Text && typeof node.children === 'string' && !node.children.trim()) {
      return false;
    }
    if (node.type === Fragment && Array.isArray(node.children)) {
      return hasRenderableVNodes(node.children.filter(isVNode));
    }
    return true;
  });
}

const hasDefaultSlot = computed(() => {
  if (!slots.default) {
    return false;
  }
  return hasRenderableVNodes(slots.default());
});

function onClick(e: MouseEvent) {
  if (resolvedDisabled.value || props.loading) {
    e.preventDefault();
    e.stopPropagation();
    return;
  }
  emit('click', e);
}

function onSlotActivate(e: MouseEvent) {
  emit('click', e);
}

function getElement(): HTMLElement | undefined {
  const el = iconRef.value;
  if (!el) {
    return undefined;
  }
  if (el instanceof HTMLElement) {
    return el;
  }
  if ('$el' in el && el.$el instanceof HTMLElement) {
    return el.$el;
  }
  return undefined;
}

function focus() {
  getElement()?.focus();
}

function blur() {
  getElement()?.blur();
}

defineExpose<IconExpose>({
  focus,
  blur,
});
</script>

<template>
  <PlIconSlot
    v-if="asChild"
    class="pl-icon"
    :class="classes"
    :style="customStyle"
    :button-type="type"
    :disabled="resolvedDisabled"
    :loading="loading"
    :label="label"
    :target="target"
    :rel="rel"
    :on-activate="onSlotActivate"
    :set-el-ref="setIconRef"
  >
    <template v-if="loading" #loading>
      <span class="pl-icon__loading" aria-hidden="true">
        <slot name="loading">
          <svg class="pl-icon__spinner" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle
              class="pl-icon__spinner-track"
              cx="8"
              cy="8"
              r="6"
              stroke="currentColor"
              stroke-width="2"
            />
            <path
              class="pl-icon__spinner-arc"
              d="M14 8a6 6 0 0 0-6-6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </slot>
      </span>
    </template>
    <slot />
  </PlIconSlot>

  <component
    :is="tag"
    v-else
    :ref="setIconRef"
    v-bind="componentAttrs"
    class="pl-icon"
    :class="classes"
    :style="customStyle"
    @click="onClick"
  >
    <span v-if="loading" class="pl-icon__loading" aria-hidden="true">
      <slot name="loading">
        <svg class="pl-icon__spinner" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle
            class="pl-icon__spinner-track"
            cx="8"
            cy="8"
            r="6"
            stroke="currentColor"
            stroke-width="2"
          />
          <path
            class="pl-icon__spinner-arc"
            d="M14 8a6 6 0 0 0-6-6"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
      </slot>
    </span>

    <template v-else-if="hasDefaultSlot">
      <slot />
    </template>

    <component
      :is="icon"
      v-else-if="icon"
      class="pl-icon__component"
      aria-hidden="true"
      focusable="false"
    />

    <svg
      v-else-if="resolvedSymbolHref"
      class="pl-icon__svg"
      aria-hidden="true"
      focusable="false"
    >
      <use :href="resolvedSymbolHref" />
    </svg>

    <span
      v-else-if="cssIconClass"
      class="pl-icon__class"
      :class="cssIconClass"
      aria-hidden="true"
    />

    <span
      v-else-if="src"
      :class="colorMode === 'original' ? 'pl-icon__image' : 'pl-icon__mask'"
      :style="srcStyle"
      aria-hidden="true"
    />

    <PlIconSvgRenderer
      v-else-if="registeredSvgDefinition"
      :definition="registeredSvgDefinition"
    />

    <component
      :is="registeredComponent"
      v-else-if="registeredComponent"
      class="pl-icon__component"
      aria-hidden="true"
      focusable="false"
    />

    <slot v-else-if="$slots.fallback" name="fallback" />
  </component>
</template>
