<script setup lang="ts">
import {
  computed,
  inject,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  type StyleValue,
  useAttrs,
  watch,
} from 'vue';
import { PlIcon } from '@peili-ui/icon';
import { mergeAriaDescribedby, useFormField } from '@peili-ui/shared';
import {
  defaultRadioProps,
  RadioBeforeChange,
  RadioEmits,
  RadioExpose,
  RadioLabelPlacement,
  RadioProps,
  RadioSize,
  RadioSlots,
  RadioStatus,
  RadioValue,
  RadioVariant,
} from './props';
import { RADIO_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlRadio',
  inheritAttrs: false,
});

let radioIdSeed = 0;

const props = withDefaults(
  defineProps<RadioProps>(),
  defaultRadioProps(),
);

const emit = defineEmits<RadioEmits>();

const slots = defineSlots<RadioSlots>();

const attrs = useAttrs();
const radioGroup = inject(RADIO_GROUP_CONTEXT_KEY, null);

radioIdSeed += 1;
const labelId = `pl-radio-label-${radioIdSeed}`;
const descriptionId = `pl-radio-desc-${radioIdSeed}`;

const rootRef = ref<HTMLElement>();
const inputRef = ref<HTMLInputElement>();

const formField = useFormField({
  claimId: radioGroup === null,
  focus: radioGroup === null ? () => inputRef.value?.focus() : undefined,
});

const innerChecked = ref<boolean>(props.defaultChecked);
const innerLoading = ref(false);
const hasEdited = ref(false);
const hasBlurred = ref(false);
const hasSubmitted = ref(false);
const nativeUserInvalid = ref(false);

const resolvedOptionValue = computed<RadioValue>(() => (
  props.value !== undefined ? props.value : true
));

const isGroupControlled = computed(() => radioGroup !== null);

const isControlled = computed(() => props.modelValue !== undefined);

const isChecked = computed<boolean>(() => {
  if (isGroupControlled.value) {
    return radioGroup?.selectedValue.value === resolvedOptionValue.value;
  }
  if (isControlled.value) {
    return props.modelValue === resolvedOptionValue.value;
  }
  return innerChecked.value;
});

const resolvedVariant = computed<RadioVariant>(
  () => props.variant ?? radioGroup?.variant.value ?? 'default',
);
const resolvedSize = computed<RadioSize>(
  () => props.size ?? radioGroup?.size.value ?? formField.size.value ?? 'default',
);
const resolvedStatus = computed<RadioStatus>(
  () => props.status ?? radioGroup?.status.value ?? formField.status.value ?? 'default',
);
const resolvedDisabled = computed<boolean>(
  () => props.disabled ?? radioGroup?.disabled.value ?? formField.disabled.value ?? false,
);
const resolvedReadonly = computed<boolean>(
  () => props.readonly ?? radioGroup?.readonly.value ?? formField.readonly.value ?? false,
);
const resolvedLabelPlacement = computed<RadioLabelPlacement>(
  () => props.labelPlacement ?? radioGroup?.labelPlacement.value ?? 'end',
);
const resolvedBlock = computed<boolean>(
  () => props.block ?? radioGroup?.block.value ?? false,
);
const resolvedBeforeChange = computed<RadioBeforeChange | undefined>(
  () => props.beforeChange ?? radioGroup?.beforeChange.value,
);

const isLoading = computed(() => props.loading || innerLoading.value);
const isInteractionBlocked = computed(
  () => resolvedDisabled.value || resolvedReadonly.value || isLoading.value,
);

const resolvedName = computed<string | undefined>(() => (
  props.name ?? (attrs.name as string | undefined) ?? radioGroup?.name.value
));

const nativeInputValue = computed<string>(() => String(resolvedOptionValue.value));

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
      && key !== 'value'
      && key !== 'name'
      && key !== 'aria-checked'
      && key !== 'ariaChecked'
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
      && key !== 'aria-required'
      && key !== 'ariaRequired'
    ) {
      rest[key] = attrs[key];
    }
  });
  return rest;
});

const resolvedId = computed<string | undefined>(
  () => (attrs.id as string | undefined) ?? formField.inputId.value,
);

const resolvedAriaRequired = computed(() => {
  const explicit = attrs['aria-required'] ?? attrs.ariaRequired;
  if (explicit !== undefined) {
    return explicit as 'true' | 'false' | boolean;
  }
  return radioGroup === null && formField.required.value ? 'true' : undefined;
});

const explicitAriaInvalid = computed(
  () => attrs['aria-invalid'] ?? attrs.ariaInvalid,
);

const hasNativeConstraint = computed(() => {
  const { required } = forwardedInputAttrs.value;
  return required !== undefined && required !== false;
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
  if (radioGroup === null && formField.hasValidation.value) {
    return 'false';
  }
  return undefined;
});

const resolvedAriaBusy = computed(() => (
  isLoading.value
    ? 'true'
    : (attrs['aria-busy'] ?? attrs.ariaBusy) as 'true' | 'false' | boolean | undefined
));

const resolvedAriaDisabled = computed(() => {
  if (resolvedDisabled.value || isLoading.value) {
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
  if (!hasExplicitLabel && slots.default) {
    return labelId;
  }
  return undefined;
});

const resolvedAriaDescribedby = computed<string | undefined>(() => mergeAriaDescribedby(
  (attrs['aria-describedby'] ?? attrs.ariaDescribedby) as string | undefined,
  slots.description ? descriptionId : undefined,
  radioGroup === null ? formField.describedbyId.value : undefined,
));

const effectiveStatus = computed<RadioStatus>(() => {
  if (resolvedStatus.value !== 'default') {
    return resolvedStatus.value;
  }
  if (nativeUserInvalid.value) {
    return 'error';
  }
  return 'default';
});

const classes = computed(() => {
  const result = [`pl-radio--${resolvedVariant.value}`];
  if (resolvedSize.value !== 'default') {
    result.push(`pl-radio--${resolvedSize.value}`);
  }
  if (effectiveStatus.value !== 'default') {
    result.push(`pl-radio--status-${effectiveStatus.value}`);
  }
  if (isChecked.value) {
    result.push('pl-radio--checked');
  }
  if (resolvedDisabled.value) {
    result.push('pl-radio--disabled');
  }
  if (resolvedReadonly.value) {
    result.push('pl-radio--readonly');
  }
  if (isLoading.value) {
    result.push('pl-radio--loading');
  }
  if (resolvedBlock.value) {
    result.push('pl-radio--block');
  }
  if (resolvedLabelPlacement.value === 'start') {
    result.push('pl-radio--label-start');
  }
  if (slots.description) {
    result.push('pl-radio--with-description');
  }
  return result;
});

watch(isChecked, (checked) => {
  if (inputRef.value && inputRef.value.checked !== checked) {
    inputRef.value.checked = checked;
  }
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
  if (!isControlled.value && !isGroupControlled.value) {
    innerChecked.value = props.defaultChecked;
  }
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

function syncNativeChecked() {
  if (inputRef.value && inputRef.value.checked !== isChecked.value) {
    inputRef.value.checked = isChecked.value;
  }
}

function commitSelect() {
  const nextVal = resolvedOptionValue.value;
  hasEdited.value = true;

  if (isGroupControlled.value) {
    radioGroup?.selectValue(nextVal);
    emit('change', nextVal);
  } else {
    if (!isControlled.value) {
      innerChecked.value = true;
    }
    emit('update:modelValue', nextVal);
    emit('change', nextVal);
  }

  nextTick(() => {
    syncNativeChecked();
    if (nativeUserInvalid.value || hasBlurred.value || hasSubmitted.value) {
      syncNativeValidity();
    }
    if (!isGroupControlled.value) {
      formField.onFieldChange();
    }
  });
}

async function requestSelect() {
  if (isInteractionBlocked.value || isChecked.value) {
    syncNativeChecked();
    return;
  }

  const nextVal = resolvedOptionValue.value;
  const hook = resolvedBeforeChange.value;

  if (!hook) {
    commitSelect();
    return;
  }

  let result: boolean | Promise<boolean>;
  try {
    result = hook(nextVal);
  } catch {
    syncNativeChecked();
    return;
  }

  if (result && typeof (result as Promise<boolean>).then === 'function') {
    innerLoading.value = true;
    try {
      const allowed = await result;
      if (allowed !== false) {
        commitSelect();
      } else {
        syncNativeChecked();
      }
    } catch {
      syncNativeChecked();
    } finally {
      innerLoading.value = false;
    }
    return;
  }

  if (result !== false) {
    commitSelect();
  } else {
    syncNativeChecked();
  }
}

function onNativeClick(e: MouseEvent) {
  if (isInteractionBlocked.value) {
    e.preventDefault();
    e.stopPropagation();
  }
}

function onNativeKeydown(e: KeyboardEvent) {
  if (!isInteractionBlocked.value) {
    return;
  }
  if (
    e.key === ' '
    || e.key === 'ArrowUp'
    || e.key === 'ArrowDown'
    || e.key === 'ArrowLeft'
    || e.key === 'ArrowRight'
  ) {
    e.preventDefault();
  }
}

function onNativeChange(e: Event) {
  const target = e.target as HTMLInputElement;

  if (isInteractionBlocked.value) {
    target.checked = isChecked.value;
    return;
  }

  if (resolvedBeforeChange.value) {
    target.checked = isChecked.value;
  }

  requestSelect();
}

function onRootClick(e: MouseEvent) {
  const target = e.target as HTMLElement | null;
  if (!target || target === inputRef.value) {
    return;
  }
  if (target.closest('a, button, input, select, textarea')) {
    return;
  }

  const enclosingLabel = rootRef.value?.closest('label');
  if (enclosingLabel && enclosingLabel.control === inputRef.value) {
    if (isInteractionBlocked.value) {
      e.preventDefault();
    }
    return;
  }

  if (isInteractionBlocked.value) {
    e.preventDefault();
    return;
  }

  inputRef.value?.focus();
  requestSelect();
}

function onFocus(e: FocusEvent) {
  emit('focus', e);
}

function onBlur(e: FocusEvent) {
  hasBlurred.value = true;
  emit('blur', e);
  syncNativeValidity();
  if (!isGroupControlled.value) {
    formField.onFieldBlur();
  }
}

function onInvalid() {
  hasSubmitted.value = true;
  nativeUserInvalid.value = true;
}

function focus() {
  inputRef.value?.focus();
}

function blur() {
  inputRef.value?.blur();
}

function select() {
  if (isInteractionBlocked.value) {
    return;
  }
  requestSelect();
}

defineExpose<RadioExpose>({
  focus,
  blur,
  select,
});
</script>

<template>
  <span
    ref="rootRef"
    class="pl-radio"
    :class="[classes, wrapperClass]"
    :style="wrapperStyle"
    @click="onRootClick"
  >
    <input
      :id="resolvedId"
      ref="inputRef"
      v-bind="forwardedInputAttrs"
      type="radio"
      class="pl-radio__input"
      :name="resolvedName"
      :checked="isChecked"
      :value="nativeInputValue"
      :disabled="resolvedDisabled"
      :aria-checked="isChecked ? 'true' : 'false'"
      :aria-disabled="resolvedAriaDisabled"
      :aria-busy="resolvedAriaBusy"
      :aria-readonly="resolvedAriaReadonly"
      :aria-invalid="resolvedAriaInvalid"
      :aria-labelledby="resolvedAriaLabelledby"
      :aria-describedby="resolvedAriaDescribedby"
      :aria-required="resolvedAriaRequired"
      @click="onNativeClick"
      @keydown="onNativeKeydown"
      @change="onNativeChange"
      @focus="onFocus"
      @blur="onBlur"
      @invalid="onInvalid"
    >
    <span
      v-if="($slots.default || $slots.description) && resolvedLabelPlacement === 'start'"
      class="pl-radio__content"
    >
      <span v-if="$slots.default" :id="labelId" class="pl-radio__label">
        <slot />
      </span>
      <span v-if="$slots.description" :id="descriptionId" class="pl-radio__description">
        <slot name="description" />
      </span>
    </span>
    <span class="pl-radio__control">
      <span v-if="$slots.prefix" class="pl-radio__prefix">
        <slot name="prefix" />
      </span>
      <span class="pl-radio__circle" aria-hidden="true">
        <span v-if="isLoading" class="pl-radio__loading">
          <slot name="loading">
            <PlIcon loading class="pl-radio__spinner" />
          </slot>
        </span>
        <span v-else class="pl-radio__dot">
          <slot name="dot" :checked="isChecked" />
        </span>
      </span>
      <span v-if="$slots.suffix" class="pl-radio__suffix">
        <slot name="suffix" />
      </span>
    </span>
    <span
      v-if="($slots.default || $slots.description) && resolvedLabelPlacement === 'end'"
      class="pl-radio__content"
    >
      <span v-if="$slots.default" :id="labelId" class="pl-radio__label">
        <slot />
      </span>
      <span v-if="$slots.description" :id="descriptionId" class="pl-radio__description">
        <slot name="description" />
      </span>
    </span>
  </span>
</template>
