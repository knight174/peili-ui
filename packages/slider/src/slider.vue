<script setup lang="ts">
import {
  computed,
  nextTick,
  ref,
  useAttrs,
  useSlots,
  watch,
  type CSSProperties,
  type StyleValue,
} from 'vue';
import { PlIcon } from '@peili-ui/icon';
import { mergeAriaDescribedby, useFormField } from '@peili-ui/shared';
import { createSliderUid } from './context';
import {
  defaultSliderProps,
  type SliderEmits,
  type SliderExpose,
  type SliderProps,
  type SliderSize,
  type SliderSlotScope,
  type SliderSlots,
  type SliderStatus,
  type SliderVariant,
} from './props';
import {
  calcSliderPercent,
  normalizeSliderValue,
} from './utils';

defineOptions({
  name: 'PlSlider',
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<SliderProps>(),
  defaultSliderProps(),
);

const emit = defineEmits<SliderEmits>();
defineSlots<SliderSlots>();
const usedSlots = useSlots();
const attrs = useAttrs();

const labelUid = createSliderUid();
const labelId = `pl-slider-label-${labelUid}`;
const fallbackInputId = `pl-slider-input-${labelUid}`;

const rootRef = ref<HTMLElement>();
const inputRef = ref<HTMLInputElement>();

const formField = useFormField({
  focus: () => inputRef.value?.focus(),
});

const resolvedMinRaw = computed(() => (
  Number.isFinite(props.min) ? props.min : 0
));
const resolvedMaxRaw = computed(() => (
  Number.isFinite(props.max) ? props.max : 100
));
/** 规范化后的原生 min/max（保证 min ≤ max，避免原生 range 锁死） */
const nativeMin = computed(() => Math.min(resolvedMinRaw.value, resolvedMaxRaw.value));
const nativeMax = computed(() => Math.max(resolvedMinRaw.value, resolvedMaxRaw.value));
const resolvedStep = computed(() => {
  if (!Number.isFinite(props.step) || props.step <= 0) {
    return 1;
  }
  return props.step;
});

const fallbackValue = computed(() => {
  if (props.defaultValue !== undefined && Number.isFinite(props.defaultValue)) {
    return normalizeSliderValue(props.defaultValue, {
      min: nativeMin.value,
      max: nativeMax.value,
      step: resolvedStep.value,
    });
  }
  return normalizeSliderValue(nativeMin.value, {
    min: nativeMin.value,
    max: nativeMax.value,
    step: resolvedStep.value,
  });
});

const isControlled = computed(() => props.modelValue !== undefined);
const initialValue = (
  props.modelValue !== undefined && Number.isFinite(props.modelValue)
    ? normalizeSliderValue(props.modelValue, {
      min: nativeMin.value,
      max: nativeMax.value,
      step: resolvedStep.value,
    })
    : fallbackValue.value
);
const innerValue = ref(initialValue);
const lastCommittedValue = ref(initialValue);
/** 跳过由组件自身 emit 触发的 modelValue watch 回写 */
let skipExternalModelSync = false;

watch(
  () => props.modelValue,
  (next) => {
    if (next === undefined || !Number.isFinite(next)) {
      return;
    }
    const normalized = normalizeSliderValue(next, {
      min: nativeMin.value,
      max: nativeMax.value,
      step: resolvedStep.value,
    });
    innerValue.value = normalized;
    if (skipExternalModelSync) {
      return;
    }
    lastCommittedValue.value = normalized;
  },
);

const currentValue = computed(() => {
  if (isControlled.value && props.modelValue !== undefined && Number.isFinite(props.modelValue)) {
    return normalizeSliderValue(props.modelValue, {
      min: nativeMin.value,
      max: nativeMax.value,
      step: resolvedStep.value,
    });
  }
  return innerValue.value;
});

const percent = computed(() => calcSliderPercent(
  currentValue.value,
  nativeMin.value,
  nativeMax.value,
));

const resolvedVariant = computed<SliderVariant>(
  () => props.variant ?? 'default',
);
const resolvedSize = computed<SliderSize>(
  () => props.size ?? formField.size.value ?? 'default',
);
const resolvedStatus = computed<SliderStatus>(
  () => props.status ?? formField.status.value ?? 'default',
);
const resolvedDisabled = computed<boolean>(
  () => props.disabled ?? formField.disabled.value ?? false,
);
const resolvedReadonly = computed<boolean>(
  () => props.readonly ?? formField.readonly.value ?? false,
);
const isInteractionBlocked = computed(
  () => resolvedDisabled.value || resolvedReadonly.value || props.loading,
);

const wrapperClass = computed(() => attrs.class);
const wrapperStyle = computed(() => attrs.style as StyleValue);

const forwardedInputAttrs = computed(() => {
  const rest: { [key: string]: unknown } = {};
  Object.keys(attrs).forEach((key) => {
    if (
      key !== 'class'
      && key !== 'style'
      && key !== 'id'
      && key !== 'type'
      && key !== 'min'
      && key !== 'max'
      && key !== 'step'
      && key !== 'value'
      && key !== 'disabled'
      && key !== 'readonly'
      && key !== 'orient'
      && key !== 'aria-valuemin'
      && key !== 'ariaValuemin'
      && key !== 'aria-valuemax'
      && key !== 'ariaValuemax'
      && key !== 'aria-valuenow'
      && key !== 'ariaValuenow'
      && key !== 'aria-valuetext'
      && key !== 'ariaValuetext'
      && key !== 'aria-disabled'
      && key !== 'ariaDisabled'
      && key !== 'aria-busy'
      && key !== 'ariaBusy'
      && key !== 'aria-readonly'
      && key !== 'ariaReadonly'
      && key !== 'aria-invalid'
      && key !== 'ariaInvalid'
      && key !== 'aria-labelledby'
      && key !== 'ariaLabelledby'
      && key !== 'aria-describedby'
      && key !== 'ariaDescribedby'
      && key !== 'aria-orientation'
      && key !== 'ariaOrientation'
      && key !== 'aria-required'
      && key !== 'ariaRequired'
    ) {
      rest[key] = attrs[key];
    }
  });
  return rest;
});

const hasLabelContent = computed(
  () => Boolean(usedSlots.default || usedSlots.label),
);

const resolvedId = computed<string | undefined>(() => {
  const explicit = attrs.id as string | undefined;
  if (explicit) {
    return explicit;
  }
  if (formField.inputId.value) {
    return formField.inputId.value;
  }
  // 有可见标签时生成稳定 id，供 <label for> 聚焦
  return hasLabelContent.value ? fallbackInputId : undefined;
});

const resolvedAriaDescribedby = computed(() => mergeAriaDescribedby(
  (attrs['aria-describedby'] ?? attrs.ariaDescribedby) as string | undefined,
  formField.describedbyId.value,
));

const resolvedAriaRequired = computed(() => {
  const explicit = attrs['aria-required'] ?? attrs.ariaRequired;
  if (explicit !== undefined) {
    return explicit as 'true' | 'false' | boolean;
  }
  return formField.required.value ? 'true' : undefined;
});

const explicitAriaInvalid = computed(
  () => attrs['aria-invalid'] ?? attrs.ariaInvalid,
);

const resolvedAriaInvalid = computed(() => {
  if (explicitAriaInvalid.value !== undefined) {
    return explicitAriaInvalid.value as 'true' | 'false' | 'grammar' | 'spelling' | boolean;
  }
  if (resolvedStatus.value === 'error') {
    return 'true';
  }
  if (formField.hasValidation.value) {
    return 'false';
  }
  return undefined;
});

const resolvedAriaBusy = computed(() => (
  props.loading
    ? 'true'
    : (attrs['aria-busy'] ?? attrs.ariaBusy) as 'true' | 'false' | boolean | undefined
));

const resolvedAriaDisabled = computed(() => {
  if (resolvedDisabled.value || props.loading) {
    return 'true';
  }
  return (attrs['aria-disabled'] ?? attrs.ariaDisabled) as 'true' | 'false' | boolean | undefined;
});

const resolvedAriaReadonly = computed(() => {
  if (resolvedReadonly.value) {
    return 'true';
  }
  return (attrs['aria-readonly'] ?? attrs.ariaReadonly) as 'true' | 'false' | boolean | undefined;
});

const resolvedAriaLabelledby = computed<string | undefined>(() => {
  const explicit = (attrs['aria-labelledby'] ?? attrs.ariaLabelledby) as string | undefined;
  if (explicit !== undefined) {
    return explicit;
  }
  const hasExplicitLabel = (attrs['aria-label'] ?? attrs.ariaLabel) !== undefined;
  if (!hasExplicitLabel && hasLabelContent.value) {
    return labelId;
  }
  return undefined;
});

const formattedValue = computed(() => {
  if (typeof props.format === 'function') {
    return props.format(currentValue.value);
  }
  return String(currentValue.value);
});

const resolvedAriaValuetext = computed(() => {
  const explicit = (attrs['aria-valuetext'] ?? attrs.ariaValuetext) as string | undefined;
  if (explicit !== undefined) {
    return explicit;
  }
  if (typeof props.format === 'function') {
    return formattedValue.value;
  }
  return undefined;
});

const markItems = computed(() => {
  if (!props.marks) {
    return [] as Array<{ key: string; value: number; label: string; percent: number }>;
  }
  const lo = nativeMin.value;
  const hi = nativeMax.value;
  return Object.entries(props.marks)
    .map(([key, label]) => ({
      key,
      value: Number(key),
      label,
    }))
    .filter(({ value }) => Number.isFinite(value) && value >= lo && value <= hi)
    .sort((a, b) => a.value - b.value)
    .map(({ key, value, label }) => ({
      key,
      value,
      label,
      percent: calcSliderPercent(value, lo, hi),
    }));
});

const slotScope = computed<SliderSlotScope>(() => ({
  value: currentValue.value,
  percent: percent.value,
  variant: resolvedVariant.value,
  disabled: resolvedDisabled.value,
}));

const rootClasses = computed(() => [
  'pl-slider',
  `pl-slider--${resolvedVariant.value}`,
  {
    [`pl-slider--${resolvedSize.value}`]: resolvedSize.value !== 'default',
    [`pl-slider--status-${resolvedStatus.value}`]: resolvedStatus.value !== 'default',
    'pl-slider--block': props.block,
    'pl-slider--vertical': props.vertical,
    'pl-slider--reverse': props.reverse,
    'pl-slider--has-marks': markItems.value.length > 0,
    'pl-slider--disabled': resolvedDisabled.value,
    'pl-slider--readonly': resolvedReadonly.value,
    'pl-slider--loading': props.loading,
    'pl-slider--blocked': isInteractionBlocked.value,
  },
  wrapperClass.value,
]);

const rootStyle = computed<StyleValue>(() => {
  const style: { [key: string]: string | number } = {
    '--pl-slider-value': currentValue.value,
    '--pl-slider-min': nativeMin.value,
    '--pl-slider-max': nativeMax.value,
    '--pl-slider-percent-value': percent.value,
  };
  if (props.color) {
    style['--pl-slider-fill-color'] = props.color;
    style['--pl-slider-thumb-color'] = props.color;
  }
  if (props.trackColor) {
    style['--pl-slider-track-color'] = props.trackColor;
  }
  if (props.vertical && typeof props.height === 'number' && props.height > 0) {
    style['--pl-slider-vertical-size'] = `${props.height}px`;
  }
  if (!wrapperStyle.value) {
    return style as CSSProperties;
  }
  if (typeof wrapperStyle.value === 'string') {
    return [style as CSSProperties, wrapperStyle.value];
  }
  if (Array.isArray(wrapperStyle.value)) {
    return [style as CSSProperties, ...wrapperStyle.value];
  }
  return [style as CSSProperties, wrapperStyle.value];
});

function beginModelEmit() {
  skipExternalModelSync = true;
}

function syncNativeInputValue(value: number) {
  if (inputRef.value && inputRef.value.value !== String(value)) {
    inputRef.value.value = String(value);
  }
}

function syncAfterModelEmit(expected: number, options: { commit?: boolean } = {}) {
  const { commit = false } = options;
  nextTick(() => {
    skipExternalModelSync = false;
    if (!isControlled.value) {
      syncNativeInputValue(innerValue.value);
      return;
    }
    const actualRaw = props.modelValue;
    if (actualRaw === undefined || !Number.isFinite(actualRaw)) {
      return;
    }
    const actual = normalizeSliderValue(actualRaw, {
      min: nativeMin.value,
      max: nativeMax.value,
      step: resolvedStep.value,
    });
    if (actual === expected) {
      if (commit) {
        lastCommittedValue.value = actual;
      }
      syncNativeInputValue(actual);
      return;
    }
    // 父组件拒绝或改写：回显实际值（强制同步原生 range，因 prop 未变时 Vue 不会重绘 :value）
    innerValue.value = actual;
    if (commit) {
      lastCommittedValue.value = actual;
    }
    syncNativeInputValue(actual);
  });
}

function liveEmitValue(next: number) {
  if (!isControlled.value) {
    innerValue.value = next;
  }
  beginModelEmit();
  emit('update:modelValue', next);
  emit('input', next);
  syncAfterModelEmit(next, { commit: false });
  nextTick(() => {
    formField.onFieldInput();
  });
}

function commitValue(
  next: number,
  options: { emitChange?: boolean; emitLive?: boolean } = {},
) {
  const { emitChange = true, emitLive = true } = options;
  const oldVal = lastCommittedValue.value;
  const normalized = normalizeSliderValue(next, {
    min: nativeMin.value,
    max: nativeMax.value,
    step: resolvedStep.value,
  });

  if (!isControlled.value) {
    innerValue.value = normalized;
  }
  if (!emitChange || !isControlled.value) {
    lastCommittedValue.value = normalized;
  }

  beginModelEmit();
  emit('update:modelValue', normalized);
  if (emitLive) {
    emit('input', normalized);
  }
  syncAfterModelEmit(normalized, { commit: emitChange });

  if (emitChange && oldVal !== normalized) {
    // 受控拒绝时由 syncAfterModelEmit 回滚；仅在值真正被接受后确认 change
    nextTick(() => {
      if (isControlled.value) {
        if (props.modelValue === undefined || !Number.isFinite(props.modelValue)) {
          return;
        }
        const accepted = normalizeSliderValue(props.modelValue, {
          min: nativeMin.value,
          max: nativeMax.value,
          step: resolvedStep.value,
        }) === normalized;
        if (!accepted) {
          return;
        }
      }
      lastCommittedValue.value = normalized;
      emit('change', normalized, oldVal);
      formField.onFieldChange();
    });
  }

  nextTick(() => {
    if (emitLive) {
      formField.onFieldInput();
    }
  });
}

watch(
  [nativeMin, nativeMax, resolvedStep],
  () => {
    // 必须对比原始绑定值：currentValue 已按新边界钳制，直接比较会漏发 v-model 同步
    const raw = isControlled.value
      ? props.modelValue
      : innerValue.value;
    if (raw === undefined || !Number.isFinite(raw)) {
      return;
    }
    const next = normalizeSliderValue(raw, {
      min: nativeMin.value,
      max: nativeMax.value,
      step: resolvedStep.value,
    });
    if (next !== raw) {
      // 边界变化仅同步 v-model，不触发 input / change
      commitValue(next, { emitChange: false, emitLive: false });
    }
  },
);

function readInputValue(target: EventTarget | null): number {
  const raw = Number((target as HTMLInputElement | null)?.value);
  if (!Number.isFinite(raw)) {
    return currentValue.value;
  }
  return normalizeSliderValue(raw, {
    min: nativeMin.value,
    max: nativeMax.value,
    step: resolvedStep.value,
  });
}

function onInput(e: Event) {
  if (isInteractionBlocked.value) {
    // 恢复原生控件到当前受控值，避免只读/禁用时视觉漂移
    if (inputRef.value) {
      inputRef.value.value = String(currentValue.value);
    }
    e.preventDefault();
    return;
  }
  liveEmitValue(readInputValue(e.target));
}

function onChange(e: Event) {
  if (isInteractionBlocked.value) {
    if (inputRef.value) {
      inputRef.value.value = String(currentValue.value);
    }
    e.preventDefault();
    return;
  }
  const next = readInputValue(e.target);
  const oldVal = lastCommittedValue.value;
  if (next === oldVal) {
    return;
  }

  // 拖动过程中 input 已同步当前值：松手只发 change，避免重复 update/input
  if (next === currentValue.value) {
    const accepted = !isControlled.value || (
      props.modelValue !== undefined
      && normalizeSliderValue(props.modelValue, {
        min: nativeMin.value,
        max: nativeMax.value,
        step: resolvedStep.value,
      }) === next
    );
    if (!accepted) {
      syncNativeInputValue(currentValue.value);
      return;
    }
    lastCommittedValue.value = next;
    emit('change', next, oldVal);
    nextTick(() => {
      formField.onFieldChange();
    });
    return;
  }

  commitValue(next);
}

function onPointerDown(e: PointerEvent) {
  // 允许点击聚焦，但阻止只读/加载态拖动改值（disabled 由原生处理）
  if (resolvedReadonly.value || props.loading) {
    e.preventDefault();
    inputRef.value?.focus();
  }
}

function onKeydown(e: KeyboardEvent) {
  if (!isInteractionBlocked.value) {
    return;
  }
  const blockingKeys = [
    'ArrowLeft',
    'ArrowRight',
    'ArrowUp',
    'ArrowDown',
    'Home',
    'End',
    'PageUp',
    'PageDown',
  ];
  if (blockingKeys.includes(e.key)) {
    e.preventDefault();
  }
}

function onFocus(e: FocusEvent) {
  emit('focus', e);
}

function onBlur(e: FocusEvent) {
  emit('blur', e);
  formField.onFieldBlur();
}

function focus() {
  inputRef.value?.focus();
}

function blur() {
  inputRef.value?.blur();
}

defineExpose<SliderExpose>({
  focus,
  blur,
  el: () => rootRef.value,
  inputEl: () => inputRef.value,
});
</script>

<template>
  <div
    ref="rootRef"
    :class="rootClasses"
    :style="rootStyle"
  >
    <label
      v-if="hasLabelContent"
      :id="labelId"
      class="pl-slider__label"
      :for="resolvedId"
    >
      <slot name="label">
        <slot />
      </slot>
    </label>

    <div class="pl-slider__row">
      <span v-if="$slots.prefix" class="pl-slider__prefix">
        <slot name="prefix" />
      </span>

      <div class="pl-slider__control">
        <input
          :id="resolvedId"
          ref="inputRef"
          v-bind="forwardedInputAttrs"
          type="range"
          class="pl-slider__input"
          :min="nativeMin"
          :max="nativeMax"
          :step="resolvedStep"
          :value="currentValue"
          :disabled="resolvedDisabled"
          :aria-orientation="vertical ? 'vertical' : 'horizontal'"
          :aria-valuemin="nativeMin"
          :aria-valuemax="nativeMax"
          :aria-valuenow="currentValue"
          :aria-valuetext="resolvedAriaValuetext"
          :aria-labelledby="resolvedAriaLabelledby"
          :aria-describedby="resolvedAriaDescribedby"
          :aria-required="resolvedAriaRequired"
          :aria-invalid="resolvedAriaInvalid"
          :aria-busy="resolvedAriaBusy"
          :aria-disabled="resolvedAriaDisabled"
          :aria-readonly="resolvedAriaReadonly"
          @input="onInput"
          @change="onChange"
          @pointerdown="onPointerDown"
          @keydown="onKeydown"
          @focus="onFocus"
          @blur="onBlur"
        >

        <div
          v-if="markItems.length > 0"
          class="pl-slider__marks"
          aria-hidden="true"
        >
          <div
            v-for="mark in markItems"
            :key="mark.key"
            class="pl-slider__mark"
            :class="{ 'pl-slider__mark--active': mark.value <= currentValue }"
            :style="{ '--pl-slider-mark-percent': `${mark.percent}%` }"
          >
            <span class="pl-slider__mark-dot" />
            <span class="pl-slider__mark-label">
              <slot
                name="mark"
                :value="mark.value"
                :label="mark.label"
                :percent="mark.percent"
              >
                {{ mark.label }}
              </slot>
            </span>
          </div>
        </div>
      </div>

      <span
        v-if="showValue || $slots.value || loading"
        class="pl-slider__value"
        aria-hidden="true"
      >
        <span v-if="loading" class="pl-slider__loading">
          <slot name="loading">
            <PlIcon loading class="pl-slider__spinner" />
          </slot>
        </span>
        <slot
          v-if="showValue || $slots.value"
          name="value"
          v-bind="slotScope"
        >
          {{ formattedValue }}
        </slot>
      </span>

      <span v-if="$slots.suffix" class="pl-slider__suffix">
        <slot name="suffix" />
      </span>
    </div>
  </div>
</template>
