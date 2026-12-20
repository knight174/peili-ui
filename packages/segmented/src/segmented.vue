<script setup lang="ts">
import {
  computed,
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
import { nextSegmentedId } from './id';
import {
  defaultSegmentedProps,
  SegmentedEmits,
  SegmentedExpose,
  SegmentedOption,
  SegmentedProps,
  SegmentedSlots,
  SegmentedStatus,
  SegmentedValue,
} from './props';

defineOptions({
  name: 'PlSegmented',
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<SegmentedProps>(),
  defaultSegmentedProps(),
);

const emit = defineEmits<SegmentedEmits>();

const slots = defineSlots<SegmentedSlots>();

const attrs = useAttrs();
const rootRef = ref<HTMLElement>();
const innerValue = ref<SegmentedValue | undefined>(props.defaultValue);
const innerLoading = ref(false);
const pendingValue = ref<SegmentedValue | undefined>();
const selectRequestId = ref(0);
let unbound = false;
let boundForm: HTMLFormElement | null = null;

const fallbackName = nextSegmentedId('pl-segmented');

const isControlled = computed(() => props.modelValue !== undefined);

const selectedValue = computed<SegmentedValue | undefined>(() => (
  isControlled.value ? props.modelValue : innerValue.value
));

function syncNativeChecked() {
  const root = rootRef.value;
  if (!root) {
    return;
  }
  const selected = selectedValue.value;
  const options = props.options ?? [];
  root.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((input, idx) => {
    const match = selected !== undefined && options[idx]?.value === selected;
    if (input.checked !== match) {
      // eslint-disable-next-line no-param-reassign
      input.checked = match;
    }
  });
}

function focusSelectedControl() {
  const selected = rootRef.value?.querySelector<HTMLInputElement>(
    'input:checked:not(:disabled)',
  );
  const fallback = rootRef.value?.querySelector<HTMLInputElement>(
    'input:not(:disabled)',
  );
  (selected ?? fallback)?.focus();
}

const formField = useFormField({
  claimId: false,
  isGroup: true,
  focus: focusSelectedControl,
});

const resolvedVariant = computed(() => props.variant ?? 'default');
const resolvedSize = computed(() => props.size ?? formField.size.value ?? 'default');
const resolvedStatus = computed(
  () => props.status ?? formField.status.value ?? 'default',
);
const resolvedDisabled = computed(
  () => props.disabled ?? formField.disabled.value ?? false,
);
const resolvedReadonly = computed(
  () => props.readonly ?? formField.readonly.value ?? false,
);

const isLoading = computed(() => props.loading || innerLoading.value);
const isInteractionBlocked = computed(
  () => resolvedDisabled.value || resolvedReadonly.value || isLoading.value,
);

const resolvedName = computed(() => props.name ?? fallbackName);

const resolvedId = computed<string | undefined>(
  () => attrs.id as string | undefined,
);

const wrapperClass = computed(() => attrs.class);
const wrapperStyle = computed(() => attrs.style as StyleValue);

const forwardedRootAttrs = computed(() => {
  const rest: { [key: string]: unknown } = {};
  Object.keys(attrs).forEach((key) => {
    if (
      key !== 'class'
      && key !== 'style'
      && key !== 'id'
      && key !== 'name'
      && key !== 'role'
      && key !== 'aria-disabled'
      && key !== 'ariaDisabled'
      && key !== 'aria-busy'
      && key !== 'ariaBusy'
      && key !== 'aria-invalid'
      && key !== 'ariaInvalid'
      && key !== 'aria-labelledby'
      && key !== 'ariaLabelledby'
      && key !== 'aria-describedby'
      && key !== 'ariaDescribedby'
      && key !== 'aria-required'
      && key !== 'ariaRequired'
      && key !== 'aria-orientation'
      && key !== 'ariaOrientation'
      && key !== 'aria-readonly'
      && key !== 'ariaReadonly'
    ) {
      rest[key] = attrs[key];
    }
  });
  return rest;
});

const resolvedAriaLabelledby = computed<string | undefined>(() => (
  (attrs['aria-labelledby'] ?? attrs.ariaLabelledby) as string | undefined
) ?? (attrs['aria-label'] === undefined && attrs.ariaLabel === undefined
  ? formField.labelId.value
  : undefined));

const resolvedAriaDescribedby = computed<string | undefined>(() => mergeAriaDescribedby(
  (attrs['aria-describedby'] ?? attrs.ariaDescribedby) as string | undefined,
  formField.describedbyId.value,
));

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
  isLoading.value
    ? 'true'
    : (attrs['aria-busy'] ?? attrs.ariaBusy) as 'true' | 'false' | boolean | undefined
));

const resolvedAriaRequired = computed(() => {
  const explicit = attrs['aria-required'] ?? attrs.ariaRequired;
  if (explicit !== undefined) {
    return explicit as 'true' | 'false' | boolean;
  }
  return formField.required.value ? 'true' : undefined;
});

const resolvedAriaReadonly = computed(() => {
  if (resolvedReadonly.value) {
    return 'true';
  }
  return (attrs['aria-readonly'] ?? attrs.ariaReadonly) as 'true' | 'false' | boolean | undefined;
});

const effectiveStatus = computed<SegmentedStatus>(() => resolvedStatus.value);

const normalizedOptions = computed(() => props.options ?? []);

function isOptionDisabled(option: SegmentedOption) {
  return Boolean(option.disabled) || resolvedDisabled.value;
}

function isOptionActive(option: SegmentedOption) {
  return selectedValue.value === option.value;
}

/** 异步目标项，或静态 loading 时的当前选中项 */
function isOptionLoading(option: SegmentedOption) {
  if (!isLoading.value) {
    return false;
  }
  if (pendingValue.value !== undefined) {
    return pendingValue.value === option.value;
  }
  return isOptionActive(option);
}

function optionAccessibleName(option: SegmentedOption): string | undefined {
  if (option.ariaLabel) {
    return option.ariaLabel;
  }
  if (option.label) {
    return option.label;
  }
  // `#option` 自定义文案时交给可见内容命名，避免 aria-label 覆盖插槽
  if (slots.option) {
    return undefined;
  }
  return String(option.value);
}

function optionContentAriaHidden(option: SegmentedOption): 'true' | undefined {
  return optionAccessibleName(option) ? 'true' : undefined;
}

function isIconOnly(option: SegmentedOption) {
  return Boolean(option.icon) && !option.label && !slots.option;
}

function optionKey(option: SegmentedOption) {
  return `${typeof option.value}:${String(option.value)}`;
}

const classes = computed(() => {
  const result = [`pl-segmented--${resolvedVariant.value}`];
  if (resolvedSize.value !== 'default') {
    result.push(`pl-segmented--${resolvedSize.value}`);
  }
  if (effectiveStatus.value !== 'default') {
    result.push(`pl-segmented--status-${effectiveStatus.value}`);
  }
  if (resolvedDisabled.value) {
    result.push('pl-segmented--disabled');
  }
  if (resolvedReadonly.value) {
    result.push('pl-segmented--readonly');
  }
  if (isLoading.value) {
    result.push('pl-segmented--loading');
  }
  if (props.block) {
    result.push('pl-segmented--block');
  }
  return result;
});

watch(selectedValue, () => {
  nextTick(() => {
    syncNativeChecked();
  });
});

function handleFormReset() {
  if (!isControlled.value) {
    innerValue.value = props.defaultValue;
  }
  nextTick(() => {
    syncNativeChecked();
  });
}

onMounted(() => {
  const firstInput = rootRef.value?.querySelector<HTMLInputElement>('input[type="radio"]');
  boundForm = rootRef.value?.closest('form') ?? firstInput?.form ?? null;
  boundForm?.addEventListener('reset', handleFormReset);
  syncNativeChecked();
});

onBeforeUnmount(() => {
  unbound = true;
  selectRequestId.value += 1;
  boundForm?.removeEventListener('reset', handleFormReset);
  boundForm = null;
});

function commitSelect(nextVal: SegmentedValue) {
  if (!isControlled.value) {
    innerValue.value = nextVal;
  }
  emit('update:modelValue', nextVal);
  emit('change', nextVal);
  nextTick(() => {
    syncNativeChecked();
    formField.onFieldChange();
  });
}

function canCommitValue(nextVal: SegmentedValue) {
  const target = normalizedOptions.value.find(item => item.value === nextVal);
  return Boolean(target) && !isOptionDisabled(target as SegmentedOption);
}

async function requestSelect(nextVal: SegmentedValue) {
  if (isInteractionBlocked.value || selectedValue.value === nextVal) {
    syncNativeChecked();
    return;
  }

  if (!canCommitValue(nextVal)) {
    syncNativeChecked();
    return;
  }

  const hook = props.beforeChange;
  if (!hook) {
    commitSelect(nextVal);
    return;
  }

  let result: boolean | Promise<boolean>;
  try {
    result = hook(nextVal);
  } catch (error) {
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.warn('[PlSegmented] beforeChange threw synchronously:', error);
    }
    syncNativeChecked();
    return;
  }

  if (result && typeof (result as Promise<boolean>).then === 'function') {
    const requestId = selectRequestId.value + 1;
    selectRequestId.value = requestId;
    pendingValue.value = nextVal;
    innerLoading.value = true;
    try {
      const allowed = await result;
      if (unbound || requestId !== selectRequestId.value) {
        return;
      }
      if (allowed !== false && canCommitValue(nextVal)) {
        commitSelect(nextVal);
      } else {
        syncNativeChecked();
      }
    } catch (error) {
      if (import.meta.env.DEV) {
        // eslint-disable-next-line no-console
        console.warn('[PlSegmented] beforeChange promise rejected:', error);
      }
      syncNativeChecked();
    } finally {
      if (requestId === selectRequestId.value) {
        innerLoading.value = false;
        pendingValue.value = undefined;
      }
    }
    return;
  }

  if (result !== false) {
    commitSelect(nextVal);
  } else {
    syncNativeChecked();
  }
}

function onNativeChange(option: SegmentedOption) {
  if (isInteractionBlocked.value || isOptionDisabled(option)) {
    syncNativeChecked();
    return;
  }

  // 浏览器已先切换 DOM checked；拦截或受控未提交时需整组按 selectedValue 回滚
  if (props.beforeChange || isControlled.value) {
    syncNativeChecked();
  }

  requestSelect(option.value);
}

function onNativeClick(option: SegmentedOption, e: MouseEvent) {
  if (isInteractionBlocked.value || isOptionDisabled(option)) {
    e.preventDefault();
    e.stopPropagation();
    syncNativeChecked();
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

function onFocus(e: FocusEvent) {
  emit('focus', e);
}

function onBlur(e: FocusEvent) {
  emit('blur', e);
}

function onFocusout(e: FocusEvent) {
  const nextTarget = e.relatedTarget as Node | null;
  if (!nextTarget || !rootRef.value?.contains(nextTarget)) {
    formField.onFieldBlur();
  }
}

const exposeApi: SegmentedExpose = {
  focus: focusSelectedControl,
  blur() {
    const active = document.activeElement as HTMLElement | null;
    if (active && rootRef.value?.contains(active)) {
      active.blur();
    }
  },
  select(value: SegmentedValue) {
    requestSelect(value);
  },
};

defineExpose(exposeApi);
</script>

<template>
  <div
    :id="resolvedId"
    ref="rootRef"
    v-bind="forwardedRootAttrs"
    role="radiogroup"
    class="pl-segmented"
    :class="[classes, wrapperClass]"
    :style="wrapperStyle"
    aria-orientation="horizontal"
    :aria-disabled="resolvedDisabled || isLoading ? 'true' : undefined"
    :aria-busy="resolvedAriaBusy"
    :aria-invalid="resolvedAriaInvalid"
    :aria-readonly="resolvedAriaReadonly"
    :aria-labelledby="resolvedAriaLabelledby"
    :aria-describedby="resolvedAriaDescribedby"
    :aria-required="resolvedAriaRequired"
    @focusout="onFocusout"
  >
    <label
      v-for="option in normalizedOptions"
      :key="optionKey(option)"
      class="pl-segmented__item"
      :class="{
        'pl-segmented__item--active': isOptionActive(option),
        'pl-segmented__item--disabled': isOptionDisabled(option),
        'pl-segmented__item--loading': isOptionLoading(option),
        'pl-segmented__item--icon-only': isIconOnly(option),
      }"
    >
      <input
        type="radio"
        class="pl-segmented__input"
        :name="resolvedName"
        :value="String(option.value)"
        :checked="isOptionActive(option)"
        :disabled="isOptionDisabled(option)"
        :aria-disabled="isOptionDisabled(option) || isLoading ? 'true' : undefined"
        :aria-busy="isOptionLoading(option) ? 'true' : undefined"
        :aria-label="optionAccessibleName(option)"
        @click="onNativeClick(option, $event)"
        @keydown="onNativeKeydown"
        @change="onNativeChange(option)"
        @focus="onFocus"
        @blur="onBlur"
      >

      <span
        class="pl-segmented__content"
        :aria-hidden="optionContentAriaHidden(option)"
      >
        <span
          class="pl-segmented__body"
          :class="{ 'pl-segmented__body--inert': isOptionLoading(option) }"
        >
          <slot
            name="option"
            :option="option"
            :active="isOptionActive(option)"
            :disabled="isOptionDisabled(option)"
          >
            <span
              v-if="option.icon || slots.icon"
              class="pl-segmented__icon"
            >
              <slot
                name="icon"
                :option="option"
                :active="isOptionActive(option)"
              >
                <PlIcon
                  v-if="option.icon"
                  :name="option.icon"
                />
              </slot>
            </span>
            <span
              v-if="option.label"
              class="pl-segmented__label"
            >{{ option.label }}</span>
          </slot>
        </span>

        <span
          v-if="isOptionLoading(option)"
          class="pl-segmented__loading"
        >
          <slot name="loading">
            <PlIcon loading class="pl-segmented__spinner" />
          </slot>
        </span>
      </span>
    </label>
  </div>
</template>
