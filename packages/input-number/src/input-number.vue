<script setup lang="ts">
import {
  computed,
  inject,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type StyleValue,
  useAttrs,
} from 'vue';
import { PlIcon } from '@peili-ui/icon';
import {
  INPUT_GROUP_CONTEXT_KEY,
  type InputGroupContext,
} from '@peili-ui/input';
import { mergeAriaDescribedby, useFormField } from '@peili-ui/shared';
import {
  defaultInputNumberProps,
  InputNumberAlign,
  InputNumberEmits,
  InputNumberExpose,
  InputNumberProps,
  InputNumberSize,
  InputNumberSlots,
  InputNumberStatus,
  InputNumberValue,
  InputNumberVariant,
} from './props';
import {
  formatNumberDisplay,
  isSameNumberValue,
  normalizeNumber,
  parseNumberInput,
  preciseAdd,
} from './utils';

defineOptions({
  name: 'PlInputNumber',
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<InputNumberProps>(),
  defaultInputNumberProps(),
);

const emit = defineEmits<InputNumberEmits>();

const slots = defineSlots<InputNumberSlots>();

const attrs = useAttrs();
const inputGroup = inject(INPUT_GROUP_CONTEXT_KEY, null) as InputGroupContext | null;
const inputRef = ref<HTMLInputElement>();
const formField = useFormField({ focus: () => inputRef.value?.focus() });
const isComposing = ref(false);
const focused = ref(false);
const userText = ref('');
const hasEdited = ref(false);
const hasBlurred = ref(false);
const hasSubmitted = ref(false);
const nativeUserInvalid = ref(false);
/** 跳过由组件自身 emit 触发的 modelValue watch 对展示文本的覆盖 */
let skipExternalModelSync = false;

const isControlled = computed(() => props.modelValue !== undefined);
const initialValue: InputNumberValue = (
  props.modelValue !== undefined ? props.modelValue : props.defaultValue
);
const innerValue = ref<InputNumberValue>(initialValue);
/** 最近一次确认提交（或外部同步）的值，作为 change 的旧值基准 */
const lastCommittedValue = ref<InputNumberValue>(initialValue);

watch(
  () => props.modelValue,
  (next) => {
    if (next === undefined) {
      return;
    }
    innerValue.value = next;
    if (skipExternalModelSync) {
      return;
    }
    lastCommittedValue.value = next;
    userText.value = formatNumberDisplay(next, props.precision);
  },
);

const currentValue = computed<InputNumberValue>(() => (
  isControlled.value ? (props.modelValue ?? null) : innerValue.value
));

const groupReadonly = computed(() => (
  inputGroup ? inputGroup.readonly.value : undefined
));
const resolvedVariant = computed<InputNumberVariant>(
  () => props.variant ?? inputGroup?.variant.value ?? 'outline',
);
const resolvedSize = computed<InputNumberSize>(
  () => props.size ?? inputGroup?.size.value ?? formField.size.value ?? 'default',
);
const resolvedStatus = computed<InputNumberStatus>(
  () => props.status ?? inputGroup?.status.value ?? formField.status.value ?? 'default',
);
const resolvedDisabled = computed<boolean>(
  () => props.disabled ?? inputGroup?.disabled.value ?? formField.disabled.value ?? false,
);
const resolvedReadonly = computed<boolean>(
  () => props.readonly ?? groupReadonly.value ?? formField.readonly.value ?? false,
);
const resolvedInputReadonly = computed(
  () => resolvedReadonly.value || props.loading,
);

const resolvedAlign = computed<InputNumberAlign>(() => {
  if (props.align) {
    return props.align;
  }
  return props.controls && props.controlsPosition === 'both' ? 'center' : 'left';
});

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
      && key !== 'role'
      && key !== 'aria-invalid'
      && key !== 'ariaInvalid'
      && key !== 'aria-busy'
      && key !== 'ariaBusy'
      && key !== 'aria-describedby'
      && key !== 'ariaDescribedby'
      && key !== 'aria-required'
      && key !== 'ariaRequired'
      && key !== 'aria-valuenow'
      && key !== 'ariaValuenow'
      && key !== 'aria-valuemin'
      && key !== 'ariaValuemin'
      && key !== 'aria-valuemax'
      && key !== 'ariaValuemax'
      && key !== 'aria-valuetext'
      && key !== 'ariaValuetext'
    ) {
      rest[key] = attrs[key];
    }
  });
  return rest;
});

const resolvedId = computed<string | undefined>(
  () => (attrs.id as string | undefined) ?? formField.inputId.value,
);

const resolvedAriaDescribedby = computed<string | undefined>(() => mergeAriaDescribedby(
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

const hasNativeConstraint = computed(() => {
  const rest = forwardedInputAttrs.value;
  return (
    (rest.required !== undefined && rest.required !== false)
    || rest.min !== undefined
    || rest.max !== undefined
    || rest.pattern !== undefined
  );
});

const resolvedAriaInvalid = computed(() => {
  if (explicitAriaInvalid.value !== undefined) {
    return explicitAriaInvalid.value as 'true' | 'false' | 'grammar' | 'spelling' | boolean;
  }
  if (resolvedStatus.value === 'error') {
    return 'true';
  }
  if (hasNativeConstraint.value) {
    return nativeUserInvalid.value ? 'true' : 'false';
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

const effectiveStatus = computed<InputNumberStatus>(() => {
  if (resolvedStatus.value !== 'default') {
    return resolvedStatus.value;
  }
  if (nativeUserInvalid.value) {
    return 'error';
  }
  return 'default';
});

const displayValue = computed(() => {
  if (focused.value) {
    return userText.value;
  }
  return formatNumberDisplay(currentValue.value, props.precision);
});

const ariaValueNow = computed(() => (
  currentValue.value === null ? undefined : String(currentValue.value)
));

const ariaValueText = computed(() => {
  if (currentValue.value === null) {
    return undefined;
  }
  if (props.precision === undefined) {
    return undefined;
  }
  const formatted = formatNumberDisplay(currentValue.value, props.precision);
  return formatted === String(currentValue.value) ? undefined : formatted;
});

const resolvedInputMode = computed(() => (
  props.precision === 0 ? 'numeric' : 'decimal'
));

const canDecrease = computed(() => {
  if (resolvedDisabled.value || resolvedReadonly.value || props.loading) {
    return false;
  }
  if (currentValue.value === null) {
    return true;
  }
  if (props.min === undefined) {
    return true;
  }
  return currentValue.value > props.min;
});

const canIncrease = computed(() => {
  if (resolvedDisabled.value || resolvedReadonly.value || props.loading) {
    return false;
  }
  if (currentValue.value === null) {
    return true;
  }
  if (props.max === undefined) {
    return true;
  }
  return currentValue.value < props.max;
});

const showClear = computed(
  () => (
    props.clearable
    && currentValue.value !== null
    && !resolvedDisabled.value
    && !resolvedReadonly.value
    && !props.loading
  ),
);

const hasSuffixArea = computed(
  () => (
    props.loading
    || showClear.value
    || Boolean(slots.suffix)
    || (props.controls && props.controlsPosition === 'right')
  ),
);

const classes = computed(() => {
  const result = [
    `pl-input-number--${resolvedVariant.value}`,
    `pl-input-number--controls-${props.controlsPosition}`,
    `pl-input-number--align-${resolvedAlign.value}`,
  ];
  if (resolvedSize.value !== 'default') {
    result.push(`pl-input-number--${resolvedSize.value}`);
  }
  if (effectiveStatus.value !== 'default') {
    result.push(`pl-input-number--${effectiveStatus.value}`);
  }
  if (props.block) {
    result.push('pl-input-number--block');
  }
  if (resolvedDisabled.value) {
    result.push('pl-input-number--disabled');
  }
  if (resolvedReadonly.value) {
    result.push('pl-input-number--readonly');
  }
  if (props.loading) {
    result.push('pl-input-number--loading');
  }
  if (props.controls) {
    result.push('pl-input-number--with-controls');
  }
  if (inputGroup) {
    result.push('pl-input-number--in-group');
  }
  return result;
});

function checkNativeUserInvalid(): boolean {
  const el = inputRef.value;
  if (!el || !hasNativeConstraint.value) {
    return false;
  }
  try {
    if (el.matches(':user-invalid')) {
      return true;
    }
  } catch {
    // Ignore unsupported :user-invalid selector and fall back to validity state
  }
  const interacted = hasSubmitted.value || (hasEdited.value && hasBlurred.value);
  if (!interacted) {
    return false;
  }
  if (!el.validity.valid) {
    return true;
  }
  const { required } = forwardedInputAttrs.value;
  if (currentValue.value === null && required !== undefined && required !== false) {
    return true;
  }
  return false;
}

function syncNativeValidity() {
  if (!hasNativeConstraint.value) {
    nativeUserInvalid.value = false;
    return;
  }
  nativeUserInvalid.value = checkNativeUserInvalid();
}

function handleFormReset() {
  hasEdited.value = false;
  hasBlurred.value = false;
  hasSubmitted.value = false;
  nativeUserInvalid.value = false;
  if (!isControlled.value) {
    innerValue.value = props.defaultValue;
    lastCommittedValue.value = props.defaultValue;
  } else {
    lastCommittedValue.value = props.modelValue ?? null;
  }
  userText.value = formatNumberDisplay(
    isControlled.value ? (props.modelValue ?? null) : props.defaultValue,
    props.precision,
  );
}

let boundForm: HTMLFormElement | null = null;

onMounted(() => {
  userText.value = formatNumberDisplay(currentValue.value, props.precision);
  boundForm = inputRef.value?.form ?? null;
  boundForm?.addEventListener('reset', handleFormReset);
});

onBeforeUnmount(() => {
  boundForm?.removeEventListener('reset', handleFormReset);
  boundForm = null;
});

function focus() {
  inputRef.value?.focus();
}

function blur() {
  inputRef.value?.blur();
}

function select() {
  inputRef.value?.select();
}

function beginModelEmit() {
  skipExternalModelSync = true;
}

function syncAfterModelEmit(
  expected: InputNumberValue,
  options: { commit?: boolean } = {},
) {
  const { commit = false } = options;
  nextTick(() => {
    skipExternalModelSync = false;
    if (!isControlled.value) {
      return;
    }
    const actual = props.modelValue ?? null;
    if (isSameNumberValue(actual, expected)) {
      if (commit) {
        lastCommittedValue.value = actual;
      }
      return;
    }
    if (commit) {
      // 确认提交被拒绝：回显实际值
      userText.value = formatNumberDisplay(actual, props.precision);
      return;
    }
    // 输入过程中：仅当父组件主动改写为其他值时同步；忽略更新则保留正在输入的文本
    if (!isSameNumberValue(actual, lastCommittedValue.value)) {
      userText.value = formatNumberDisplay(actual, props.precision);
    }
  });
}

function commitValue(
  next: InputNumberValue,
  options: { emitChange?: boolean; syncText?: boolean } = {},
) {
  const { emitChange = true, syncText = true } = options;
  const oldVal = lastCommittedValue.value;
  let normalized: InputNumberValue = next;
  if (normalized !== null) {
    normalized = normalizeNumber(normalized, {
      min: props.min,
      max: props.max,
      step: props.step,
      stepStrictly: props.stepStrictly,
      precision: props.precision,
    });
  }

  if (!isControlled.value) {
    innerValue.value = normalized;
    if (emitChange) {
      lastCommittedValue.value = normalized;
    }
  }

  beginModelEmit();
  emit('update:modelValue', normalized);
  emit('input', normalized);
  syncAfterModelEmit(normalized, { commit: emitChange });

  if (syncText) {
    userText.value = formatNumberDisplay(normalized, props.precision);
  }

  if (emitChange && !isSameNumberValue(oldVal, normalized)) {
    emit('change', normalized, oldVal);
  }

  nextTick(() => {
    formField.onFieldInput();
    if (emitChange) {
      formField.onFieldChange();
    }
  });
}

/** 输入过程中的即时同步，不更新 lastCommittedValue / 不触发 change */
function liveEmitValue(parsed: InputNumberValue) {
  if (!isControlled.value) {
    innerValue.value = parsed;
  }
  beginModelEmit();
  emit('update:modelValue', parsed);
  emit('input', parsed);
  syncAfterModelEmit(parsed, { commit: false });
  nextTick(() => {
    formField.onFieldInput();
    if (nativeUserInvalid.value) {
      syncNativeValidity();
    }
  });
}

function resolveEmptyStepTarget(direction: 1 | -1): number {
  const { min, max, step } = props;
  const zeroInRange = (
    (min === undefined || min <= 0)
    && (max === undefined || max >= 0)
  );
  if (zeroInRange) {
    return preciseAdd(0, direction * step);
  }
  if (direction === 1) {
    if (min !== undefined) {
      return min;
    }
    if (max !== undefined) {
      return max;
    }
    return step;
  }
  if (max !== undefined) {
    return max;
  }
  if (min !== undefined) {
    return min;
  }
  return -step;
}

function stepBy(direction: 1 | -1) {
  if (resolvedDisabled.value || resolvedReadonly.value || props.loading) {
    return;
  }
  const next = currentValue.value === null
    ? resolveEmptyStepTarget(direction)
    : preciseAdd(currentValue.value, direction * props.step);
  hasEdited.value = true;
  commitValue(next);
  focus();
}

function increase() {
  if (!canIncrease.value) {
    return;
  }
  stepBy(1);
}

function decrease() {
  if (!canDecrease.value) {
    return;
  }
  stepBy(-1);
}

function clear() {
  if (resolvedDisabled.value || resolvedReadonly.value || props.loading) {
    return;
  }
  hasEdited.value = true;
  commitValue(null);
  emit('clear');
  if (nativeUserInvalid.value) {
    syncNativeValidity();
  }
  focus();
}

function flushUserText(emitChange = true) {
  const parsed = parseNumberInput(userText.value);
  if (parsed === undefined) {
    // 非法中间态：回退到当前值并走确认提交（钳制 + change）
    commitValue(currentValue.value, { emitChange, syncText: true });
    return;
  }
  commitValue(parsed, { emitChange, syncText: true });
}

function onInput(e: Event) {
  if (isComposing.value || resolvedDisabled.value || resolvedInputReadonly.value) {
    return;
  }
  hasEdited.value = true;
  const raw = (e.target as HTMLInputElement).value;
  userText.value = raw;

  const parsed = parseNumberInput(raw);
  if (parsed === undefined) {
    return;
  }
  // Keep live typing flexible; clamp/precision apply on blur/enter/controls.
  liveEmitValue(parsed);
}

function onCompositionStart() {
  isComposing.value = true;
}

function onCompositionEnd(e: CompositionEvent) {
  if (!isComposing.value) {
    return;
  }
  isComposing.value = false;
  onInput(e);
}

function onFocus(e: FocusEvent) {
  focused.value = true;
  userText.value = formatNumberDisplay(currentValue.value, props.precision);
  emit('focus', e);
}

function onBlur(e: FocusEvent) {
  focused.value = false;
  hasBlurred.value = true;
  if (!resolvedDisabled.value && !props.loading && !resolvedReadonly.value) {
    flushUserText(true);
  } else {
    userText.value = formatNumberDisplay(currentValue.value, props.precision);
  }
  emit('blur', e);
  syncNativeValidity();
  formField.onFieldBlur();
}

function onInvalid() {
  hasSubmitted.value = true;
  nativeUserInvalid.value = true;
}

function onKeydown(e: KeyboardEvent) {
  if (resolvedDisabled.value || props.loading) {
    if (
      e.key === 'Enter'
      || e.key === 'ArrowUp'
      || e.key === 'ArrowDown'
      || e.key === 'Home'
      || e.key === 'End'
    ) {
      e.preventDefault();
    }
    return;
  }

  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    if (!props.keyboard || resolvedReadonly.value) {
      return;
    }
    e.preventDefault();
    if (e.key === 'ArrowUp') {
      increase();
    } else {
      decrease();
    }
    return;
  }

  if (e.key === 'Home' || e.key === 'End') {
    if (!props.keyboard || resolvedReadonly.value) {
      return;
    }
    if (e.key === 'Home' && props.min !== undefined) {
      e.preventDefault();
      hasEdited.value = true;
      commitValue(props.min);
    } else if (e.key === 'End' && props.max !== undefined) {
      e.preventDefault();
      hasEdited.value = true;
      commitValue(props.max);
    }
    return;
  }

  if (e.key !== 'Enter') {
    return;
  }
  if (isComposing.value || e.isComposing || e.keyCode === 229) {
    return;
  }
  if (resolvedReadonly.value) {
    emit('enter', e);
    return;
  }
  flushUserText(true);
  emit('enter', e);
}

function onWrapperMouseDown(e: MouseEvent) {
  if (resolvedDisabled.value) {
    return;
  }
  const target = e.target as HTMLElement | null;
  if (!target || target === inputRef.value) {
    return;
  }
  if (target.closest('button, a, input, select, textarea, [tabindex]')) {
    return;
  }
  e.preventDefault();
  focus();
}

defineExpose<InputNumberExpose>({
  focus,
  blur,
  select,
  clear,
  increase,
  decrease,
});
</script>

<template>
  <div
    class="pl-input-number"
    :class="[classes, wrapperClass]"
    :style="wrapperStyle"
    @mousedown="onWrapperMouseDown"
  >
    <button
      v-if="controls && controlsPosition === 'both'"
      type="button"
      class="pl-input-number__control pl-input-number__control--decrease"
      :disabled="!canDecrease"
      :aria-label="decreaseLabel"
      :tabindex="-1"
      @mousedown.prevent
      @click="decrease"
    >
      <slot name="decrease-icon">
        <PlIcon name="minus" />
      </slot>
    </button>

    <span v-if="$slots.prefix" class="pl-input-number__prefix">
      <slot name="prefix" />
    </span>

    <input
      :id="resolvedId"
      ref="inputRef"
      v-bind="forwardedInputAttrs"
      class="pl-input-number__inner"
      type="text"
      :inputmode="resolvedInputMode"
      role="spinbutton"
      autocomplete="off"
      :value="displayValue"
      :placeholder="placeholder"
      :disabled="resolvedDisabled"
      :readonly="resolvedInputReadonly"
      :aria-invalid="resolvedAriaInvalid"
      :aria-busy="resolvedAriaBusy"
      :aria-describedby="resolvedAriaDescribedby"
      :aria-required="resolvedAriaRequired"
      :aria-valuenow="ariaValueNow"
      :aria-valuemin="min !== undefined ? String(min) : undefined"
      :aria-valuemax="max !== undefined ? String(max) : undefined"
      :aria-valuetext="ariaValueText"
      @compositionstart="onCompositionStart"
      @compositionend="onCompositionEnd"
      @input="onInput"
      @focus="onFocus"
      @blur="onBlur"
      @invalid="onInvalid"
      @keydown="onKeydown"
    >

    <span v-if="hasSuffixArea" class="pl-input-number__suffix">
      <span v-if="loading" class="pl-input-number__loading" aria-hidden="true">
        <slot name="loading">
          <PlIcon loading class="pl-input-number__spinner" />
        </slot>
      </span>
      <button
        v-if="showClear"
        type="button"
        class="pl-input-number__action pl-input-number__clear"
        :aria-label="clearLabel"
        @mousedown.prevent
        @click="clear"
      >
        <PlIcon name="close" />
      </button>
      <slot name="suffix" />
      <span
        v-if="controls && controlsPosition === 'right'"
        class="pl-input-number__controls"
      >
        <button
          type="button"
          class="pl-input-number__control pl-input-number__control--increase"
          :disabled="!canIncrease"
          :aria-label="increaseLabel"
          :tabindex="-1"
          @mousedown.prevent
          @click="increase"
        >
          <slot name="increase-icon">
            <PlIcon name="chevron-up" />
          </slot>
        </button>
        <button
          type="button"
          class="pl-input-number__control pl-input-number__control--decrease"
          :disabled="!canDecrease"
          :aria-label="decreaseLabel"
          :tabindex="-1"
          @mousedown.prevent
          @click="decrease"
        >
          <slot name="decrease-icon">
            <PlIcon name="chevron-down" />
          </slot>
        </button>
      </span>
    </span>

    <button
      v-if="controls && controlsPosition === 'both'"
      type="button"
      class="pl-input-number__control pl-input-number__control--increase"
      :disabled="!canIncrease"
      :aria-label="increaseLabel"
      :tabindex="-1"
      @mousedown.prevent
      @click="increase"
    >
      <slot name="increase-icon">
        <PlIcon name="plus" />
      </slot>
    </button>
  </div>
</template>
