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
  defaultSwitchProps,
  SwitchEmits,
  SwitchExpose,
  SwitchLabelPlacement,
  SwitchProps,
  SwitchSize,
  SwitchSlots,
  SwitchStatus,
  SwitchValue,
  SwitchVariant,
} from './props';
import { SWITCH_GROUP_CONTEXT_KEY } from './context';

defineOptions({
  name: 'PlSwitch',
  inheritAttrs: false,
});

let switchIdSeed = 0;

const props = withDefaults(
  defineProps<SwitchProps>(),
  defaultSwitchProps(),
);

const emit = defineEmits<SwitchEmits>();

const slots = defineSlots<SwitchSlots>();

const attrs = useAttrs();
const switchGroup = inject(SWITCH_GROUP_CONTEXT_KEY, null);

switchIdSeed += 1;
const labelId = `pl-switch-label-${switchIdSeed}`;

const rootRef = ref<HTMLElement>();
const inputRef = ref<HTMLInputElement>();

const formField = useFormField({
  claimId: switchGroup === null,
  focus: switchGroup === null ? () => inputRef.value?.focus() : undefined,
});

const innerValue = ref<SwitchValue>(
  props.defaultChecked ? props.checkedValue : props.uncheckedValue,
);
const innerLoading = ref(false);
const hasEdited = ref(false);
const hasBlurred = ref(false);
const hasSubmitted = ref(false);
const nativeUserInvalid = ref(false);

const resolvedVariant = computed<SwitchVariant>(
  () => props.variant ?? switchGroup?.variant.value ?? 'default',
);
const resolvedSize = computed<SwitchSize>(
  () => props.size ?? switchGroup?.size.value ?? formField.size.value ?? 'default',
);
const resolvedStatus = computed<SwitchStatus>(
  () => props.status ?? switchGroup?.status.value ?? formField.status.value ?? 'default',
);
const resolvedDisabled = computed<boolean>(
  () => props.disabled ?? switchGroup?.disabled.value ?? formField.disabled.value ?? false,
);
const resolvedReadonly = computed<boolean>(
  () => props.readonly ?? switchGroup?.readonly.value ?? formField.readonly.value ?? false,
);
const resolvedLabelPlacement = computed<SwitchLabelPlacement>(
  () => props.labelPlacement ?? switchGroup?.labelPlacement.value ?? 'end',
);
const resolvedBlock = computed<boolean>(
  () => props.block ?? switchGroup?.block.value ?? false,
);

const isLoading = computed(() => props.loading || innerLoading.value);
const isInteractionBlocked = computed(
  () => resolvedDisabled.value || resolvedReadonly.value || isLoading.value,
);

const isGroupControlled = computed(
  () => (
    switchGroup !== null
    && switchGroup.modelValue.value !== undefined
    && props.value !== undefined
  ),
);

const isControlled = computed(() => props.modelValue !== undefined);

const isChecked = computed<boolean>(() => {
  if (isGroupControlled.value) {
    return Boolean(switchGroup?.modelValue.value?.includes(props.value as SwitchValue));
  }
  if (isControlled.value) {
    return props.modelValue === props.checkedValue;
  }
  return innerValue.value === props.checkedValue;
});

const nativeInputValue = computed<string | undefined>(() => {
  if (props.value !== undefined) {
    return String(props.value);
  }
  if (typeof props.checkedValue !== 'boolean') {
    return String(props.checkedValue);
  }
  return undefined;
});

const wrapperClass = computed(() => attrs.class);
const wrapperStyle = computed(() => attrs.style as StyleValue);

const forwardedInputAttrs = computed(() => {
  const rest: { [key: string]: unknown } = {
    switch: '',
  };
  Object.keys(attrs).forEach((key) => {
    if (
      key !== 'class'
      && key !== 'style'
      && key !== 'id'
      && key !== 'type'
      && key !== 'role'
      && key !== 'value'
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

const resolvedAriaDescribedby = computed<string | undefined>(() => mergeAriaDescribedby(
  (attrs['aria-describedby'] ?? attrs.ariaDescribedby) as string | undefined,
  switchGroup === null ? formField.describedbyId.value : undefined,
));

const resolvedAriaRequired = computed(() => {
  const explicit = attrs['aria-required'] ?? attrs.ariaRequired;
  if (explicit !== undefined) {
    return explicit as 'true' | 'false' | boolean;
  }
  return switchGroup === null && formField.required.value ? 'true' : undefined;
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
  if (switchGroup === null && formField.hasValidation.value) {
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

const effectiveStatus = computed<SwitchStatus>(() => {
  if (resolvedStatus.value !== 'default') {
    return resolvedStatus.value;
  }
  if (nativeUserInvalid.value) {
    return 'error';
  }
  return 'default';
});

const hasInnerContent = computed(
  () => Boolean(
    slots.checked
    || slots.unchecked
    || props.checkedText
    || props.uncheckedText,
  ),
);

const classes = computed(() => {
  const result = [`pl-switch--${resolvedVariant.value}`];
  if (resolvedSize.value !== 'default') {
    result.push(`pl-switch--${resolvedSize.value}`);
  }
  if (effectiveStatus.value !== 'default') {
    result.push(`pl-switch--status-${effectiveStatus.value}`);
  }
  if (isChecked.value) {
    result.push('pl-switch--checked');
  }
  if (resolvedDisabled.value) {
    result.push('pl-switch--disabled');
  }
  if (resolvedReadonly.value) {
    result.push('pl-switch--readonly');
  }
  if (isLoading.value) {
    result.push('pl-switch--loading');
  }
  if (resolvedBlock.value) {
    result.push('pl-switch--block');
  }
  if (resolvedLabelPlacement.value === 'start') {
    result.push('pl-switch--label-start');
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
    innerValue.value = props.defaultChecked ? props.checkedValue : props.uncheckedValue;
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

function commitToggle(nextChecked: boolean) {
  const nextVal = nextChecked ? props.checkedValue : props.uncheckedValue;
  hasEdited.value = true;

  if (isGroupControlled.value) {
    switchGroup?.toggleItem(props.value as SwitchValue, nextChecked);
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
    return;
  }

  if (result && typeof (result as Promise<boolean>).then === 'function') {
    innerLoading.value = true;
    try {
      const allowed = await result;
      if (allowed !== false) {
        commitToggle(nextChecked);
      }
    } catch {
      // Rejected beforeChange blocks state transition
    } finally {
      innerLoading.value = false;
    }
    return;
  }

  if (result !== false) {
    commitToggle(nextChecked);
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
    return;
  }

  if (props.beforeChange) {
    target.checked = isChecked.value;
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

defineExpose<SwitchExpose>({
  focus,
  blur,
  toggle,
});
</script>

<template>
  <span
    ref="rootRef"
    class="pl-switch"
    :class="[classes, wrapperClass]"
    :style="wrapperStyle"
    @click="onRootClick"
  >
    <input
      :id="resolvedId"
      ref="inputRef"
      v-bind="forwardedInputAttrs"
      type="checkbox"
      role="switch"
      class="pl-switch__input"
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
      @change="onNativeChange"
      @focus="onFocus"
      @blur="onBlur"
      @invalid="onInvalid"
    >
    <span
      v-if="$slots.default && resolvedLabelPlacement === 'start'"
      :id="labelId"
      class="pl-switch__label"
    >
      <slot />
    </span>
    <span class="pl-switch__control">
      <span v-if="$slots.prefix" class="pl-switch__prefix">
        <slot name="prefix" />
      </span>
      <span class="pl-switch__track" aria-hidden="true">
        <span v-if="hasInnerContent" class="pl-switch__inner">
          <span class="pl-switch__inner-checked">
            <slot name="checked">{{ checkedText }}</slot>
          </span>
          <span class="pl-switch__inner-unchecked">
            <slot name="unchecked">{{ uncheckedText }}</slot>
          </span>
        </span>
        <span class="pl-switch__thumb">
          <span v-if="isLoading" class="pl-switch__loading">
            <slot name="loading">
              <PlIcon loading class="pl-switch__spinner" />
            </slot>
          </span>
          <slot v-else name="thumb" :checked="isChecked" />
        </span>
      </span>
      <span v-if="$slots.suffix" class="pl-switch__suffix">
        <slot name="suffix" />
      </span>
    </span>
    <span
      v-if="$slots.default && resolvedLabelPlacement === 'end'"
      :id="labelId"
      class="pl-switch__label"
    >
      <slot />
    </span>
  </span>
</template>
