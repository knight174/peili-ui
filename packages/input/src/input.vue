<script setup lang="ts">
import {
  computed,
  inject,
  onBeforeUnmount,
  onMounted,
  ref,
  type StyleValue,
  useAttrs,
  watch,
} from 'vue';
import {
  defaultInputProps,
  InputProps,
  InputEmits,
  InputExpose,
  InputSlots,
  InputSize,
  InputStatus,
  InputVariant,
} from './props';
import { INPUT_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlInput',
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<InputProps>(),
  defaultInputProps(),
);

const emit = defineEmits<InputEmits>();

const slots = defineSlots<InputSlots>();

const attrs = useAttrs();
const inputGroup = inject(INPUT_GROUP_CONTEXT_KEY, null);

const inputRef = ref<HTMLInputElement>();
const isComposing = ref(false);
const passwordVisible = ref(false);
const hasEdited = ref(false);
const hasBlurred = ref(false);
const hasSubmitted = ref(false);
const nativeUserInvalid = ref(false);

const resolvedVariant = computed<InputVariant>(
  () => props.variant ?? inputGroup?.variant.value ?? 'outline',
);
const resolvedSize = computed<InputSize>(
  () => props.size ?? inputGroup?.size.value ?? 'default',
);
const resolvedStatus = computed<InputStatus>(
  () => props.status ?? inputGroup?.status.value ?? 'default',
);
const resolvedDisabled = computed<boolean>(
  () => props.disabled ?? inputGroup?.disabled.value ?? false,
);
const resolvedReadonly = computed<boolean>(
  () => props.readonly ?? inputGroup?.readonly.value ?? false,
);

const wrapperClass = computed(() => attrs.class);
const wrapperStyle = computed(() => attrs.style as StyleValue);

const forwardedInputAttrs = computed(() => {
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
  if (
    props.type === 'email'
    || props.type === 'url'
    || props.type === 'number'
  ) {
    return true;
  }
  const rest = forwardedInputAttrs.value;
  return (
    (rest.required !== undefined && rest.required !== false)
    || rest.pattern !== undefined
    || rest.minlength !== undefined
    || rest.minLength !== undefined
    || rest.min !== undefined
    || rest.max !== undefined
    || rest.step !== undefined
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
  return undefined;
});

const resolvedAriaBusy = computed(() => (
  props.loading
    ? 'true'
    : (attrs['aria-busy'] ?? attrs.ariaBusy) as 'true' | 'false' | boolean | undefined
));

const effectiveStatus = computed<InputStatus>(() => {
  if (resolvedStatus.value !== 'default') {
    return resolvedStatus.value;
  }
  if (nativeUserInvalid.value) {
    return 'error';
  }
  return 'default';
});

const classes = computed(() => {
  const result = [`pl-input--${resolvedVariant.value}`];
  if (resolvedSize.value !== 'default') {
    result.push(`pl-input--${resolvedSize.value}`);
  }
  if (effectiveStatus.value !== 'default') {
    result.push(`pl-input--${effectiveStatus.value}`);
  }
  if (props.block) {
    result.push('pl-input--block');
  }
  if (resolvedDisabled.value) {
    result.push('pl-input--disabled');
  }
  if (resolvedReadonly.value) {
    result.push('pl-input--readonly');
  }
  if (props.loading) {
    result.push('pl-input--loading');
  }
  return result;
});

const nativeType = computed(() => (
  props.type === 'password' && props.showPassword && passwordVisible.value
    ? 'text'
    : props.type
));

const showClear = computed(
  () => (
    props.clearable
    && Boolean(props.modelValue)
    && !resolvedDisabled.value
    && !resolvedReadonly.value
    && !props.loading
  ),
);

const showPasswordToggle = computed(
  () => (
    props.type === 'password'
    && props.showPassword
    && !resolvedDisabled.value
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

const hasSuffixArea = computed(
  () => (
    props.loading
    || showClear.value
    || showPasswordToggle.value
    || props.showCount
    || Boolean(slots.suffix)
  ),
);

watch(
  () => props.type,
  (nextType) => {
    if (nextType !== 'password') {
      passwordVisible.value = false;
    }
  },
);

/**
 * 原生约束校验（:user-invalid <-> aria-invalid）联动时机：
 * 1. 初始加载：存在原生约束（required/pattern/minlength/min/max/step 或 email/url/number）时，
 *    默认输出 aria-invalid="false"，避免空必填项在加载时被读屏提前误报。
 * 2. 仅聚焦后直接失焦（未编辑）：不触发错误态，与 CSS :user-invalid 语义一致。
 * 3. 编辑后失焦（blur）或表单提交校验失败（invalid）：未通过原生校验时同步 aria-invalid="true" 与错误样式。
 * 4. 输入修正（input）：校验恢复通过后即时清除错误样式与 aria-invalid。
 * 5. 所属 <form> 触发 reset：重置所有交互标记与错误状态。
 */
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

function updateValue(value: string) {
  emit('update:modelValue', value);
  emit('input', value);
}

function onInput(e: Event) {
  if (isComposing.value) {
    return;
  }
  hasEdited.value = true;
  updateValue((e.target as HTMLInputElement).value);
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
  onInput(e);
}

function onChange(e: Event) {
  hasEdited.value = true;
  emit('change', (e.target as HTMLInputElement).value);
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

function onKeydown(e: KeyboardEvent) {
  if (e.key !== 'Enter') {
    return;
  }
  if (resolvedDisabled.value || props.loading) {
    e.preventDefault();
    return;
  }
  if (isComposing.value || e.isComposing || e.keyCode === 229) {
    return;
  }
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

function togglePasswordVisible() {
  if (resolvedDisabled.value) {
    return;
  }
  passwordVisible.value = !passwordVisible.value;
  focus();
}

function clear() {
  if (resolvedDisabled.value || resolvedReadonly.value) {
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

defineExpose<InputExpose>({
  focus,
  blur,
  select,
  clear,
});
</script>

<template>
  <div
    class="pl-input"
    :class="[classes, wrapperClass]"
    :style="wrapperStyle"
    @mousedown="onWrapperMouseDown"
  >
    <span v-if="$slots.prefix" class="pl-input__prefix">
      <slot name="prefix" />
    </span>
    <input
      ref="inputRef"
      v-bind="forwardedInputAttrs"
      class="pl-input__inner"
      :type="nativeType"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="resolvedDisabled"
      :readonly="resolvedReadonly"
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
    >
    <span v-if="hasSuffixArea" class="pl-input__suffix">
      <span v-if="loading" class="pl-input__loading" aria-hidden="true">
        <slot name="loading">
          <svg class="pl-input__spinner" viewBox="0 0 16 16" fill="none">
            <circle
              class="pl-input__spinner-track"
              cx="8"
              cy="8"
              r="6"
              stroke="currentColor"
              stroke-width="2"
            />
            <path
              class="pl-input__spinner-arc"
              d="M14 8a6 6 0 0 0-6-6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </slot>
      </span>
      <button
        v-if="showClear"
        type="button"
        class="pl-input__action pl-input__clear"
        :aria-label="clearLabel"
        @mousedown.prevent
        @click="clear"
      >
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M4.5 4.5l7 7m0-7l-7 7"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
      </button>
      <button
        v-if="showPasswordToggle"
        type="button"
        class="pl-input__action pl-input__password-toggle"
        :aria-pressed="passwordVisible"
        :aria-label="passwordVisible ? '隐藏密码' : '显示密码'"
        @mousedown.prevent
        @click="togglePasswordVisible"
      >
        <svg v-if="passwordVisible" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M2.2 8s2.2-4 5.8-4 5.8 4 5.8 4-2.2 4-5.8 4-5.8-4-5.8-4Z"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linejoin="round"
          />
          <circle
            cx="8"
            cy="8"
            r="1.75"
            stroke="currentColor"
            stroke-width="1.4"
          />
        </svg>
        <svg v-else viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M6.6 4.2A5.7 5.7 0 0 1 8 4c3.6 0 5.8 4 5.8 4a10.6 10.6 0 0 1-1.9 2.3"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M9.8 11.7A5.6 5.6 0 0 1 8 12c-3.6 0-5.8-4-5.8-4a11 11 0 0 1 2.2-2.6"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M2.5 2.5l11 11"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
      <span
        v-if="showCount"
        class="pl-input__count"
        :class="{ 'pl-input__count--over': isCountOver }"
        aria-live="off"
      >
        {{ countText }}
      </span>
      <slot name="suffix" />
    </span>
  </div>
</template>
