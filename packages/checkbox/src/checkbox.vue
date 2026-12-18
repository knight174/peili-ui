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
  CheckboxEmits,
  CheckboxExpose,
  CheckboxLabelPlacement,
  CheckboxProps,
  CheckboxSize,
  CheckboxSlots,
  CheckboxStatus,
  CheckboxValue,
  CheckboxVariant,
  defaultCheckboxProps,
} from './props';
import { CHECKBOX_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlCheckbox',
  inheritAttrs: false,
});

let checkboxIdSeed = 0;

const props = withDefaults(
  defineProps<CheckboxProps>(),
  defaultCheckboxProps(),
);

const emit = defineEmits<CheckboxEmits>();

const slots = defineSlots<CheckboxSlots>();

const attrs = useAttrs();
const checkboxGroup = inject(CHECKBOX_GROUP_CONTEXT_KEY, null);

checkboxIdSeed += 1;
const labelId = `pl-checkbox-label-${checkboxIdSeed}`;
const descriptionId = `pl-checkbox-desc-${checkboxIdSeed}`;

const rootRef = ref<HTMLElement>();
const inputRef = ref<HTMLInputElement>();

const formField = useFormField({
  claimId: checkboxGroup === null,
  focus: checkboxGroup === null ? () => inputRef.value?.focus() : undefined,
});

const innerValue = ref<CheckboxValue>(
  props.defaultChecked ? props.checkedValue : props.uncheckedValue,
);
const innerLoading = ref(false);
const hasEdited = ref(false);
const hasBlurred = ref(false);
const hasSubmitted = ref(false);
const nativeUserInvalid = ref(false);

const isGroupControlled = computed(
  () => checkboxGroup !== null && props.value !== undefined,
);

const isControlled = computed(() => props.modelValue !== undefined);

const isChecked = computed<boolean>(() => {
  if (isGroupControlled.value) {
    return Boolean(checkboxGroup?.selectedValues.value.includes(props.value as CheckboxValue));
  }
  if (isControlled.value) {
    return props.modelValue === props.checkedValue;
  }
  return innerValue.value === props.checkedValue;
});

const isLimitDisabled = computed<boolean>(() => {
  if (!isGroupControlled.value || !checkboxGroup) {
    return false;
  }
  const count = checkboxGroup.selectedValues.value.length;
  const max = checkboxGroup.max.value;
  const min = checkboxGroup.min.value;
  if (max !== undefined && count >= max && !isChecked.value) {
    return true;
  }
  if (min !== undefined && count <= min && isChecked.value) {
    return true;
  }
  return false;
});

const resolvedVariant = computed<CheckboxVariant>(
  () => props.variant ?? checkboxGroup?.variant.value ?? 'default',
);
const resolvedSize = computed<CheckboxSize>(
  () => props.size ?? checkboxGroup?.size.value ?? formField.size.value ?? 'default',
);
const resolvedStatus = computed<CheckboxStatus>(
  () => props.status ?? checkboxGroup?.status.value ?? formField.status.value ?? 'default',
);
const resolvedDisabled = computed<boolean>(
  () => (
    props.disabled
    ?? checkboxGroup?.disabled.value
    ?? formField.disabled.value
    ?? false
  ) || isLimitDisabled.value,
);
const resolvedReadonly = computed<boolean>(
  () => props.readonly ?? checkboxGroup?.readonly.value ?? formField.readonly.value ?? false,
);
const resolvedLabelPlacement = computed<CheckboxLabelPlacement>(
  () => props.labelPlacement ?? checkboxGroup?.labelPlacement.value ?? 'end',
);
const resolvedBlock = computed<boolean>(
  () => props.block ?? checkboxGroup?.block.value ?? false,
);

const isLoading = computed(() => props.loading || innerLoading.value);
const isInteractionBlocked = computed(
  () => resolvedDisabled.value || resolvedReadonly.value || isLoading.value,
);

const nativeInputValue = computed<string | undefined>(() => {
  if (props.value !== undefined) {
    return String(props.value);
  }
  if (typeof props.checkedValue !== 'boolean') {
    return String(props.checkedValue);
  }
  return undefined;
});

const resolvedName = computed<string | undefined>(() => (
  (attrs.name as string | undefined) ?? checkboxGroup?.name.value
));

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
  return checkboxGroup === null && formField.required.value ? 'true' : undefined;
});

const explicitAriaInvalid = computed(
  () => attrs['aria-invalid'] ?? attrs.ariaInvalid,
);

const hasNativeConstraint = computed(() => {
  const { required } = forwardedInputAttrs.value;
  return required !== undefined && required !== false;
});

const resolvedAriaChecked = computed<'true' | 'false' | 'mixed'>(() => {
  if (props.indeterminate) {
    return 'mixed';
  }
  return isChecked.value ? 'true' : 'false';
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
  if (checkboxGroup === null && formField.hasValidation.value) {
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
  checkboxGroup === null ? formField.describedbyId.value : undefined,
));

const effectiveStatus = computed<CheckboxStatus>(() => {
  if (resolvedStatus.value !== 'default') {
    return resolvedStatus.value;
  }
  if (nativeUserInvalid.value) {
    return 'error';
  }
  return 'default';
});

const classes = computed(() => {
  const result = [`pl-checkbox--${resolvedVariant.value}`];
  if (resolvedSize.value !== 'default') {
    result.push(`pl-checkbox--${resolvedSize.value}`);
  }
  if (effectiveStatus.value !== 'default') {
    result.push(`pl-checkbox--status-${effectiveStatus.value}`);
  }
  if (isChecked.value) {
    result.push('pl-checkbox--checked');
  }
  if (props.indeterminate) {
    result.push('pl-checkbox--indeterminate');
  }
  if (resolvedDisabled.value) {
    result.push('pl-checkbox--disabled');
  }
  if (resolvedReadonly.value) {
    result.push('pl-checkbox--readonly');
  }
  if (isLoading.value) {
    result.push('pl-checkbox--loading');
  }
  if (resolvedBlock.value) {
    result.push('pl-checkbox--block');
  }
  if (resolvedLabelPlacement.value === 'start') {
    result.push('pl-checkbox--label-start');
  }
  if (slots.description) {
    result.push('pl-checkbox--with-description');
  }
  return result;
});

function syncIndeterminate() {
  if (inputRef.value) {
    inputRef.value.indeterminate = Boolean(props.indeterminate);
  }
}

watch(isChecked, (checked) => {
  if (inputRef.value && inputRef.value.checked !== checked) {
    inputRef.value.checked = checked;
  }
});

watch(
  () => props.indeterminate,
  () => {
    syncIndeterminate();
  },
);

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
    innerValue.value = props.defaultChecked ? props.checkedValue : props.uncheckedValue;
  }
  nextTick(() => {
    syncIndeterminate();
  });
}

let boundForm: HTMLFormElement | null = null;

onMounted(() => {
  syncIndeterminate();
  boundForm = inputRef.value?.form ?? null;
  boundForm?.addEventListener('reset', handleFormReset);
});

onBeforeUnmount(() => {
  boundForm?.removeEventListener('reset', handleFormReset);
  boundForm = null;
});

function commitToggle(nextChecked: boolean) {
  const nextVal = nextChecked ? props.checkedValue : props.uncheckedValue;
  hasEdited.value = true;

  if (isGroupControlled.value) {
    checkboxGroup?.toggleItem(props.value as CheckboxValue, nextChecked);
    emit('change', nextVal);
  } else {
    if (!isControlled.value) {
      innerValue.value = nextVal;
    }
    emit('update:modelValue', nextVal);
    emit('change', nextVal);
  }

  nextTick(() => {
    if (inputRef.value && inputRef.value.checked !== isChecked.value) {
      inputRef.value.checked = isChecked.value;
    }
    syncIndeterminate();
    if (nativeUserInvalid.value || hasBlurred.value || hasSubmitted.value) {
      syncNativeValidity();
    }
    if (!isGroupControlled.value) {
      formField.onFieldChange();
    }
  });
}

async function requestToggle(nextChecked: boolean) {
  if (isInteractionBlocked.value) {
    return;
  }

  const nextVal = nextChecked ? props.checkedValue : props.uncheckedValue;

  if (!props.beforeChange) {
    commitToggle(nextChecked);
    return;
  }

  let result: boolean | Promise<boolean>;
  try {
    result = props.beforeChange(nextVal);
  } catch {
    syncIndeterminate();
    return;
  }

  if (result && typeof (result as Promise<boolean>).then === 'function') {
    innerLoading.value = true;
    try {
      const allowed = await result;
      if (allowed !== false) {
        commitToggle(nextChecked);
      } else {
        syncIndeterminate();
      }
    } catch {
      syncIndeterminate();
    } finally {
      innerLoading.value = false;
    }
    return;
  }

  if (result !== false) {
    commitToggle(nextChecked);
  } else {
    syncIndeterminate();
  }
}

function onNativeClick(e: MouseEvent) {
  if (isInteractionBlocked.value) {
    e.preventDefault();
    e.stopPropagation();
  }
}

function onNativeChange(e: Event) {
  const target = e.target as HTMLInputElement;
  const nextChecked = target.checked;

  if (isInteractionBlocked.value) {
    target.checked = isChecked.value;
    syncIndeterminate();
    return;
  }

  if (props.beforeChange) {
    target.checked = isChecked.value;
    syncIndeterminate();
  }

  requestToggle(nextChecked);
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
  requestToggle(!isChecked.value);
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

function toggle() {
  if (isInteractionBlocked.value) {
    return;
  }
  requestToggle(!isChecked.value);
}

defineExpose<CheckboxExpose>({
  focus,
  blur,
  toggle,
});
</script>

<template>
  <span
    ref="rootRef"
    class="pl-checkbox"
    :class="[classes, wrapperClass]"
    :style="wrapperStyle"
    @click="onRootClick"
  >
    <input
      :id="resolvedId"
      ref="inputRef"
      v-bind="forwardedInputAttrs"
      type="checkbox"
      class="pl-checkbox__input"
      :name="resolvedName"
      :checked="isChecked"
      :value="nativeInputValue"
      :disabled="resolvedDisabled"
      :aria-checked="resolvedAriaChecked"
      :aria-disabled="resolvedAriaDisabled"
      :aria-busy="resolvedAriaBusy"
      :aria-readonly="resolvedAriaReadonly"
      :aria-invalid="resolvedAriaInvalid"
      :aria-labelledby="resolvedAriaLabelledby"
      :aria-describedby="resolvedAriaDescribedby"
      :aria-required="resolvedAriaRequired"
      @click="onNativeClick"
      @change="onNativeChange"
      @focus="onFocus"
      @blur="onBlur"
      @invalid="onInvalid"
    >
    <span
      v-if="($slots.default || $slots.description) && resolvedLabelPlacement === 'start'"
      class="pl-checkbox__content"
    >
      <span v-if="$slots.default" :id="labelId" class="pl-checkbox__label">
        <slot />
      </span>
      <span v-if="$slots.description" :id="descriptionId" class="pl-checkbox__description">
        <slot name="description" />
      </span>
    </span>
    <span class="pl-checkbox__control">
      <span v-if="$slots.prefix" class="pl-checkbox__prefix">
        <slot name="prefix" />
      </span>
      <span class="pl-checkbox__box" aria-hidden="true">
        <span v-if="isLoading" class="pl-checkbox__loading">
          <slot name="loading">
            <PlIcon loading class="pl-checkbox__spinner" />
          </slot>
        </span>
        <span v-else class="pl-checkbox__indicator">
          <slot name="icon" :checked="isChecked" :indeterminate="indeterminate">
            <svg
              v-if="indeterminate"
              class="pl-checkbox__svg"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              stroke-width="2.4"
              stroke-linecap="round"
            >
              <line x1="3.5" y1="8" x2="12.5" y2="8" />
            </svg>
            <svg
              v-else-if="isChecked"
              class="pl-checkbox__svg"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="3.5 8.5 6.5 11.5 12.5 4.5" />
            </svg>
          </slot>
        </span>
      </span>
      <span v-if="$slots.suffix" class="pl-checkbox__suffix">
        <slot name="suffix" />
      </span>
    </span>
    <span
      v-if="($slots.default || $slots.description) && resolvedLabelPlacement === 'end'"
      class="pl-checkbox__content"
    >
      <span v-if="$slots.default" :id="labelId" class="pl-checkbox__label">
        <slot />
      </span>
      <span v-if="$slots.description" :id="descriptionId" class="pl-checkbox__description">
        <slot name="description" />
      </span>
    </span>
  </span>
</template>
