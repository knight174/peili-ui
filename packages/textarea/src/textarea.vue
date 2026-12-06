<script setup lang="ts">
import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  type StyleValue,
  useAttrs,
} from 'vue';
import { PlIcon } from '@peili-ui/icon';
import {
  defaultTextareaProps,
  TextareaEmits,
  TextareaExpose,
  TextareaProps,
  TextareaResize,
  TextareaSlots,
  TextareaStatus,
} from './props';

defineOptions({
  name: 'PlTextarea',
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<TextareaProps>(),
  defaultTextareaProps(),
);

const emit = defineEmits<TextareaEmits>();

const slots = defineSlots<TextareaSlots>();

const attrs = useAttrs();

const textareaRef = ref<HTMLTextAreaElement>();
const isComposing = ref(false);
const lastCompositionEndAt = ref<number | null>(null);
const hasEdited = ref(false);
const hasBlurred = ref(false);
const hasSubmitted = ref(false);
const nativeUserInvalid = ref(false);

const wrapperClass = computed(() => attrs.class);
const wrapperStyle = computed(() => attrs.style as StyleValue);

const forwardedTextareaAttrs = computed(() => {
  const rest: { [key: string]: unknown } = {};
  Object.keys(attrs).forEach((key) => {
    if (
      key !== 'class'
      && key !== 'style'
      && key !== 'aria-invalid'
      && key !== 'ariaInvalid'
      && key !== 'aria-busy'
      && key !== 'ariaBusy'
    ) {
      rest[key] = attrs[key];
    }
  });
  return rest;
});

const explicitAriaInvalid = computed(
  () => attrs['aria-invalid'] ?? attrs.ariaInvalid,
);

const hasNativeConstraint = computed(() => {
  const rest = forwardedTextareaAttrs.value;
  return (
    (rest.required !== undefined && rest.required !== false)
    || rest.minlength !== undefined
    || rest.minLength !== undefined
  );
});

const resolvedAriaInvalid = computed(() => {
  if (explicitAriaInvalid.value !== undefined) {
    return explicitAriaInvalid.value as 'true' | 'false' | 'grammar' | 'spelling' | boolean;
  }
  if (props.status === 'error') {
    return 'true';
  }
  if (hasNativeConstraint.value) {
    return nativeUserInvalid.value ? 'true' : 'false';
  }
  return undefined;
});

const resolvedAriaBusy = computed(() => (
  props.loading
    ? 'true'
    : (attrs['aria-busy'] ?? attrs.ariaBusy) as 'true' | 'false' | boolean | undefined
));

const effectiveStatus = computed<TextareaStatus>(() => {
  if (props.status !== 'default') {
    return props.status;
  }
  if (nativeUserInvalid.value) {
    return 'error';
  }
  return 'default';
});

const isAutosize = computed(() => Boolean(props.autosize));

const minRows = computed<number>(() => {
  if (typeof props.autosize === 'object' && props.autosize !== null && props.autosize.minRows !== undefined) {
    return Math.max(1, props.autosize.minRows);
  }
  return Math.max(1, props.rows);
});

const maxRows = computed<number | undefined>(() => {
  if (typeof props.autosize === 'object' && props.autosize !== null && props.autosize.maxRows !== undefined) {
    return Math.max(minRows.value, props.autosize.maxRows);
  }
  return undefined;
});

const resolvedResize = computed<TextareaResize>(() => {
  if (props.resize !== undefined) {
    return props.resize;
  }
  return isAutosize.value ? 'none' : 'vertical';
});

const fieldStyle = computed<{ [key: string]: string }>(() => {
  const style: { [key: string]: string } = {
    '--pl-textarea-resize': resolvedResize.value,
  };
  if (isAutosize.value) {
    style['--pl-textarea-min-rows'] = String(minRows.value);
    if (maxRows.value !== undefined) {
      style['--pl-textarea-max-rows'] = String(maxRows.value);
    }
  }
  return style;
});

const replicatedValue = computed(() => {
  if (!isAutosize.value) {
    return undefined;
  }
  return props.modelValue || props.placeholder || '';
});

const showClear = computed(
  () => (
    props.clearable
    && Boolean(props.modelValue)
    && !props.disabled
    && !props.readonly
    && !props.loading
  ),
);

const valueLength = computed(() => (props.modelValue ?? '').length);

const countText = computed(() => (
  props.maxlength !== undefined
    ? `${valueLength.value} / ${props.maxlength}`
    : `${valueLength.value}`
));

const isCountOver = computed(
  () => props.maxlength !== undefined && valueLength.value > props.maxlength,
);

const hasFooterArea = computed(
  () => props.loading || props.showCount || Boolean(slots.suffix),
);

const classes = computed(() => {
  const result = [`pl-textarea--${props.variant}`];
  if (props.size !== 'default') {
    result.push(`pl-textarea--${props.size}`);
  }
  if (effectiveStatus.value !== 'default') {
    result.push(`pl-textarea--${effectiveStatus.value}`);
  }
  if (props.block) {
    result.push('pl-textarea--block');
  }
  if (props.disabled) {
    result.push('pl-textarea--disabled');
  }
  if (props.readonly) {
    result.push('pl-textarea--readonly');
  }
  if (props.loading) {
    result.push('pl-textarea--loading');
  }
  if (isAutosize.value) {
    result.push('pl-textarea--autosize');
    if (maxRows.value !== undefined) {
      result.push('pl-textarea--has-max-rows');
    }
  }
  if (showClear.value) {
    result.push('pl-textarea--has-clear');
  }
  return result;
});

function checkNativeUserInvalid(): boolean {
  const el = textareaRef.value;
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
  return interacted && !el.validity.valid;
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
}

let boundForm: HTMLFormElement | null = null;

onMounted(() => {
  boundForm = textareaRef.value?.form ?? null;
  boundForm?.addEventListener('reset', handleFormReset);
});

onBeforeUnmount(() => {
  boundForm?.removeEventListener('reset', handleFormReset);
  boundForm = null;
});

function focus() {
  textareaRef.value?.focus();
}

function blur() {
  textareaRef.value?.blur();
}

function select() {
  textareaRef.value?.select();
}

function updateValue(value: string) {
  emit('update:modelValue', value);
  emit('input', value);
}

function onInput(e: Event) {
  if (isComposing.value) {
    return;
  }
  hasEdited.value = true;
  updateValue((e.target as HTMLTextAreaElement).value);
  if (nativeUserInvalid.value) {
    syncNativeValidity();
  }
}

function onCompositionStart() {
  isComposing.value = true;
}

function onCompositionEnd(e: CompositionEvent) {
  if (!isComposing.value) {
    return;
  }
  isComposing.value = false;
  lastCompositionEndAt.value = e.timeStamp;
  onInput(e);
}

function onChange(e: Event) {
  hasEdited.value = true;
  emit('change', (e.target as HTMLTextAreaElement).value);
  if (hasBlurred.value || hasSubmitted.value) {
    syncNativeValidity();
  }
}

function onFocus(e: FocusEvent) {
  emit('focus', e);
}

function onBlur(e: FocusEvent) {
  hasBlurred.value = true;
  emit('blur', e);
  syncNativeValidity();
}

function onInvalid() {
  hasSubmitted.value = true;
  nativeUserInvalid.value = true;
}

function isImeConfirmEnter(e: KeyboardEvent): boolean {
  if (isComposing.value || e.isComposing || e.keyCode === 229) {
    return true;
  }
  if (
    lastCompositionEndAt.value !== null
    && Math.abs(e.timeStamp - lastCompositionEndAt.value) < 50
  ) {
    return true;
  }
  return false;
}

function onKeydown(e: KeyboardEvent) {
  if (e.key !== 'Enter') {
    return;
  }
  const isEnterSubmit = props.submitOnEnter
    && !e.shiftKey
    && !e.ctrlKey
    && !e.metaKey
    && !e.altKey;

  if (props.disabled || props.loading) {
    if (isEnterSubmit) {
      e.preventDefault();
    }
    return;
  }

  if (isEnterSubmit) {
    e.preventDefault();
    if (isImeConfirmEnter(e)) {
      return;
    }
    emit('enter', e);
    emit('submit', props.modelValue ?? '', e);
    return;
  }

  if (isImeConfirmEnter(e)) {
    return;
  }

  emit('enter', e);
}

function onWrapperMouseDown(e: MouseEvent) {
  if (props.disabled) {
    return;
  }
  const target = e.target as HTMLElement | null;
  if (!target || target === textareaRef.value) {
    return;
  }
  if (target.closest('button, a, input, select, textarea, [tabindex]')) {
    return;
  }
  e.preventDefault();
  focus();
}

function clear() {
  if (props.disabled || props.readonly || props.loading) {
    return;
  }
  hasEdited.value = true;
  updateValue('');
  emit('clear');
  if (nativeUserInvalid.value) {
    syncNativeValidity();
  }
  focus();
}

defineExpose<TextareaExpose>({
  focus,
  blur,
  select,
  clear,
});
</script>

<template>
  <div
    class="pl-textarea"
    :class="[classes, wrapperClass]"
    :style="wrapperStyle"
    @mousedown="onWrapperMouseDown"
  >
    <div v-if="$slots.prefix" class="pl-textarea__prefix">
      <slot name="prefix" />
    </div>

    <div
      class="pl-textarea__field"
      :style="fieldStyle"
      :data-replicated-value="replicatedValue"
    >
      <textarea
        ref="textareaRef"
        v-bind="forwardedTextareaAttrs"
        class="pl-textarea__inner"
        :value="modelValue"
        :rows="rows"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :maxlength="maxlength"
        :aria-invalid="resolvedAriaInvalid"
        :aria-busy="resolvedAriaBusy"
        @compositionstart="onCompositionStart"
        @compositionend="onCompositionEnd"
        @input="onInput"
        @change="onChange"
        @focus="onFocus"
        @blur="onBlur"
        @invalid="onInvalid"
        @keydown="onKeydown"
      />
      <button
        v-if="showClear"
        type="button"
        class="pl-textarea__action pl-textarea__clear"
        :aria-label="clearLabel"
        @mousedown.prevent
        @click="clear"
      >
        <PlIcon name="close" />
      </button>
    </div>

    <div v-if="hasFooterArea" class="pl-textarea__footer">
      <div class="pl-textarea__footer-meta">
        <span v-if="loading" class="pl-textarea__loading" aria-hidden="true">
          <slot name="loading">
            <PlIcon loading class="pl-textarea__spinner" />
          </slot>
        </span>
        <span
          v-if="showCount"
          class="pl-textarea__count"
          :class="{ 'pl-textarea__count--over': isCountOver }"
          aria-live="off"
        >
          {{ countText }}
        </span>
      </div>
      <div v-if="$slots.suffix" class="pl-textarea__suffix">
        <slot name="suffix" />
      </div>
    </div>
  </div>
</template>
