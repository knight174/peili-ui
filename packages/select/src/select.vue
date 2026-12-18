<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  ref,
  type StyleValue,
  useAttrs,
  watch,
} from 'vue';
import { PlIcon } from '@peili-ui/icon';
import { PlPopup } from '@peili-ui/popup';
import { mergeAriaDescribedby, useFormField } from '@peili-ui/shared';
import { nextSelectUid } from './constants';
import {
  defaultSelectProps,
  type SelectEmits,
  type SelectExpose,
  type SelectOption,
  type SelectOptionGroup,
  type SelectOptionItem,
  type SelectOptionValue,
  type SelectProps,
  type SelectSize,
  type SelectSlots,
  type SelectStatus,
  type SelectValue,
} from './props';

interface ResolvedOptionEntry {
  kind: 'option';
  option: SelectOption;
  disabled: boolean;
  flatIndex: number;
}

interface ResolvedGroupEntry {
  kind: 'group';
  label: string;
  groupIndex: number;
  options: ResolvedOptionEntry[];
}

type ResolvedDropdownEntry = ResolvedOptionEntry | ResolvedGroupEntry;

function isOptionGroup(item: SelectOptionItem): item is SelectOptionGroup {
  return 'options' in item && Array.isArray(item.options);
}

defineOptions({
  name: 'PlSelect',
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<SelectProps>(),
  defaultSelectProps(),
);

const emit = defineEmits<SelectEmits>();

defineSlots<SelectSlots>();

const attrs = useAttrs();
const comboboxRef = ref<HTMLElement>();
const formField = useFormField({
  focus: () => {
    if (!comboboxRef.value?.hasAttribute('disabled')) {
      comboboxRef.value?.focus();
    }
  },
});

const resolvedSize = computed<SelectSize>(
  () => props.size ?? formField.size.value ?? 'default',
);
const resolvedStatus = computed<SelectStatus>(
  () => props.status ?? formField.status.value ?? 'default',
);
const resolvedDisabled = computed<boolean>(
  () => props.disabled ?? formField.disabled.value ?? false,
);

const uid = nextSelectUid();
const listboxId = `pl-select-listbox-${uid}`;
const dropdownRef = ref<HTMLElement>();
const visible = ref(false);
const isFocused = ref(false);
const searchQuery = ref('');
const isComposing = ref(false);
const activeIndex = ref(-1);

let typeaheadBuffer = '';
let typeaheadTimer: number | undefined;

const wrapperClass = computed(() => attrs.class);
const wrapperStyle = computed(() => attrs.style as StyleValue);

const forwardedComboboxAttrs = computed(() => {
  const rest: { [key: string]: unknown } = {};
  Object.keys(attrs).forEach((key) => {
    if (
      key !== 'class'
      && key !== 'style'
      && key !== 'id'
      && key !== 'aria-invalid'
      && key !== 'ariaInvalid'
      && key !== 'aria-busy'
      && key !== 'ariaBusy'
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

const classes = computed(() => {
  const result = [`pl-select--${props.variant}`];
  if (resolvedSize.value !== 'default') {
    result.push(`pl-select--${resolvedSize.value}`);
  }
  if (resolvedStatus.value !== 'default') {
    result.push(`pl-select--${resolvedStatus.value}`);
  }
  if (props.block) {
    result.push('pl-select--block');
  }
  if (props.multiple) {
    result.push('pl-select--multiple');
  }
  if (props.filterable) {
    result.push('pl-select--filterable');
  }
  if (resolvedDisabled.value) {
    result.push('pl-select--disabled');
  }
  if (props.loading) {
    result.push('pl-select--loading');
  }
  if (visible.value) {
    result.push('pl-select--open');
  }
  if (isFocused.value) {
    result.push('pl-select--focused');
  }
  return result;
});

const dropdownClasses = computed(() => {
  const result: string[] = [];
  if (resolvedSize.value !== 'default') {
    result.push(`pl-select__dropdown--${resolvedSize.value}`);
  }
  return result;
});

/** 扁平化后的全部选项（含分组继承的禁用状态） */
const allOptions = computed(() => {
  const result: Array<{ option: SelectOption; disabled: boolean }> = [];
  props.options.forEach((item) => {
    if (isOptionGroup(item)) {
      item.options.forEach((opt) => {
        result.push({
          option: opt,
          disabled: Boolean(item.disabled || opt.disabled),
        });
      });
    } else {
      result.push({
        option: item,
        disabled: Boolean(item.disabled),
      });
    }
  });
  return result;
});

const optionMap = computed(() => {
  const map = new Map<SelectOptionValue, SelectOption>();
  allOptions.value.forEach((entry) => {
    if (!map.has(entry.option.value)) {
      map.set(entry.option.value, entry.option);
    }
  });
  return map;
});

function matchesQuery(query: string, option: SelectOption): boolean {
  if (props.filterMethod) {
    return props.filterMethod(query, option);
  }
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return true;
  }
  return (
    option.label.toLowerCase().includes(normalized)
    || Boolean(option.description && option.description.toLowerCase().includes(normalized))
  );
}

/** 经筛选后的下拉结构与扁平索引表 */
const filteredData = computed(() => {
  const entries: ResolvedDropdownEntry[] = [];
  const flat: ResolvedOptionEntry[] = [];
  const activeFilter = props.filterable && searchQuery.value.trim().length > 0;
  let groupIndex = 0;

  props.options.forEach((item) => {
    if (isOptionGroup(item)) {
      const groupOptions: ResolvedOptionEntry[] = [];
      item.options.forEach((opt) => {
        if (activeFilter && !matchesQuery(searchQuery.value, opt)) {
          return;
        }
        const entry: ResolvedOptionEntry = {
          kind: 'option',
          option: opt,
          disabled: Boolean(item.disabled || opt.disabled),
          flatIndex: flat.length,
        };
        flat.push(entry);
        groupOptions.push(entry);
      });
      if (groupOptions.length > 0) {
        entries.push({
          kind: 'group',
          label: item.label,
          groupIndex: groupIndex++,
          options: groupOptions,
        });
      }
    } else {
      if (activeFilter && !matchesQuery(searchQuery.value, item)) {
        return;
      }
      const entry: ResolvedOptionEntry = {
        kind: 'option',
        option: item,
        disabled: Boolean(item.disabled),
        flatIndex: flat.length,
      };
      flat.push(entry);
      entries.push(entry);
    }
  });

  return { entries, flat };
});

const filteredEntries = computed(() => filteredData.value.entries);
const filteredFlatOptions = computed(() => filteredData.value.flat);

const selectedValues = computed<SelectOptionValue[]>(() => {
  if (props.multiple) {
    return Array.isArray(props.modelValue) ? props.modelValue : [];
  }
  if (
    props.modelValue !== null
    && props.modelValue !== undefined
    && props.modelValue !== ''
    && !Array.isArray(props.modelValue)
  ) {
    return [props.modelValue];
  }
  return [];
});

const selectedOptions = computed<SelectOption[]>(() => selectedValues.value.map(
  (val) => optionMap.value.get(val) ?? { label: String(val), value: val },
));

const selectedSingleOption = computed<SelectOption | null>(() => (
  props.multiple ? null : (selectedOptions.value[0] ?? null)
));

const visibleSelectedOptions = computed<SelectOption[]>(() => {
  if (
    props.maxTagCount !== undefined
    && props.maxTagCount >= 0
    && selectedOptions.value.length > props.maxTagCount
  ) {
    return selectedOptions.value.slice(0, props.maxTagCount);
  }
  return selectedOptions.value;
});

const collapsedTagCount = computed(() => (
  selectedOptions.value.length - visibleSelectedOptions.value.length
));

const showClear = computed(
  () => (
    props.clearable
    && selectedValues.value.length > 0
    && !resolvedDisabled.value
    && !props.loading
  ),
);

const filterInputValue = computed(() => {
  if (props.multiple) {
    return searchQuery.value;
  }
  return visible.value ? searchQuery.value : (selectedSingleOption.value?.label ?? '');
});

const filterInputPlaceholder = computed(() => {
  if (props.multiple) {
    return selectedOptions.value.length === 0 ? props.placeholder : '';
  }
  if (visible.value && selectedSingleOption.value) {
    return selectedSingleOption.value.label;
  }
  return props.placeholder;
});

const multipleSummaryText = computed(() => {
  if (!props.multiple || selectedOptions.value.length === 0) {
    return '';
  }
  return selectedOptions.value.map(opt => opt.label).join(', ');
});

const resolvedEmptyText = computed(() => (
  props.filterable && searchQuery.value.trim().length > 0
    ? props.noMatchText
    : props.emptyText
));

function getOptionId(index: number): string {
  return `pl-select-option-${uid}-${index}`;
}

function getGroupLabelId(groupIndex: number): string {
  return `pl-select-group-${uid}-${groupIndex}`;
}

const activeOptionId = computed(() => {
  if (
    !visible.value
    || activeIndex.value < 0
    || activeIndex.value >= filteredFlatOptions.value.length
  ) {
    return undefined;
  }
  return getOptionId(activeIndex.value);
});

function isSelected(value: SelectOptionValue): boolean {
  return selectedValues.value.includes(value);
}

function findFirstEnabledIndex(): number {
  return filteredFlatOptions.value.findIndex(item => !item.disabled);
}

function findLastEnabledIndex(): number {
  for (let i = filteredFlatOptions.value.length - 1; i >= 0; i--) {
    if (!filteredFlatOptions.value[i].disabled) {
      return i;
    }
  }
  return -1;
}

function findInitialActiveIndex(): number {
  const firstSelected = filteredFlatOptions.value.findIndex(
    item => !item.disabled && isSelected(item.option.value),
  );
  if (firstSelected >= 0) {
    return firstSelected;
  }
  return findFirstEnabledIndex();
}

function scrollActiveIntoView() {
  nextTick(() => {
    const id = activeOptionId.value;
    if (!id || !dropdownRef.value) {
      return;
    }
    const target = dropdownRef.value.querySelector(`#${id}`) as HTMLElement | null;
    target?.scrollIntoView?.({ block: 'nearest' });
  });
}

function moveActiveIndex(step: 1 | -1) {
  const list = filteredFlatOptions.value;
  if (!list.length) {
    activeIndex.value = -1;
    return;
  }
  const len = list.length;
  let cursor = activeIndex.value;
  if (cursor < 0 || cursor >= len) {
    cursor = step === 1 ? -1 : len;
  }
  for (let i = 0; i < len; i++) {
    cursor = (cursor + step + len) % len;
    if (!list[cursor].disabled) {
      activeIndex.value = cursor;
      scrollActiveIntoView();
      return;
    }
  }
  activeIndex.value = -1;
}

function resetSearchQuery() {
  if (searchQuery.value !== '') {
    searchQuery.value = '';
    emit('search', '');
  }
}

function setVisible(next: boolean) {
  if (next) {
    if (resolvedDisabled.value || props.loading || visible.value) {
      return;
    }
    visible.value = true;
    activeIndex.value = findInitialActiveIndex();
    emit('visible-change', true);
    scrollActiveIntoView();
    return;
  }

  if (!visible.value) {
    return;
  }
  visible.value = false;
  activeIndex.value = -1;
  resetSearchQuery();
  emit('visible-change', false);
}

function onVisibleUpdate(next: boolean) {
  setVisible(next);
}

function updateValue(value: SelectValue) {
  emit('update:modelValue', value);
  emit('change', value);
  nextTick(() => {
    formField.onFieldChange();
  });
}

function selectOption(entry: ResolvedOptionEntry) {
  if (entry.disabled || resolvedDisabled.value || props.loading) {
    return;
  }
  const { value } = entry.option;
  if (props.multiple) {
    const current = [...selectedValues.value];
    const idx = current.indexOf(value);
    if (idx >= 0) {
      current.splice(idx, 1);
    } else {
      current.push(value);
    }
    updateValue(current);
    resetSearchQuery();
    comboboxRef.value?.focus();
    return;
  }

  updateValue(value);
  setVisible(false);
  comboboxRef.value?.focus();
}

function removeTag(val: SelectOptionValue) {
  if (resolvedDisabled.value || props.loading || !props.multiple) {
    return;
  }
  const next = selectedValues.value.filter(item => item !== val);
  updateValue(next);
  emit('remove-tag', val);
  comboboxRef.value?.focus();
}

function clear() {
  if (resolvedDisabled.value || props.loading) {
    return;
  }
  resetSearchQuery();
  updateValue(props.multiple ? [] : null);
  emit('clear');
  comboboxRef.value?.focus();
}

function open() {
  setVisible(true);
}

function close() {
  setVisible(false);
}

function focus() {
  if (resolvedDisabled.value) {
    return;
  }
  comboboxRef.value?.focus();
}

function blur() {
  comboboxRef.value?.blur();
}

function onTriggerMouseDown(e: MouseEvent) {
  if (resolvedDisabled.value) {
    return;
  }
  const target = e.target as HTMLElement | null;
  if (!target || target === comboboxRef.value) {
    return;
  }
  if (target.closest('button, a, input, select, textarea')) {
    return;
  }
  e.preventDefault();
  comboboxRef.value?.focus();
}

function onTriggerClick() {
  if (resolvedDisabled.value || (props.loading && !visible.value)) {
    return;
  }
  comboboxRef.value?.focus();
  if (props.filterable) {
    if (!visible.value) {
      open();
    }
    return;
  }
  if (visible.value) {
    close();
  } else {
    open();
  }
}

function onArrowClick() {
  if (resolvedDisabled.value || (props.loading && !visible.value)) {
    return;
  }
  comboboxRef.value?.focus();
  if (visible.value) {
    close();
  } else {
    open();
  }
}

function onFocus(e: FocusEvent) {
  isFocused.value = true;
  emit('focus', e);
}

function onBlur(e: FocusEvent) {
  isFocused.value = false;
  emit('blur', e);
  formField.onFieldBlur();
}

function onSearchInput(e: Event) {
  if (isComposing.value) {
    return;
  }
  const nextQuery = (e.target as HTMLInputElement).value;
  searchQuery.value = nextQuery;
  emit('search', nextQuery);
  if (!visible.value && !resolvedDisabled.value && !props.loading) {
    open();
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
  onSearchInput(e);
}

function clearTypeaheadTimer() {
  if (typeaheadTimer !== undefined) {
    window.clearTimeout(typeaheadTimer);
    typeaheadTimer = undefined;
  }
}

function handleTypeahead(char: string) {
  clearTypeaheadTimer();
  typeaheadBuffer += char.toLowerCase();
  typeaheadTimer = window.setTimeout(() => {
    typeaheadBuffer = '';
    typeaheadTimer = undefined;
  }, 500);

  const list = filteredFlatOptions.value;
  if (!list.length) {
    return;
  }
  const start = activeIndex.value >= 0 ? activeIndex.value : 0;
  for (let i = 0; i < list.length; i++) {
    const idx = (start + i) % list.length;
    const item = list[idx];
    if (!item.disabled && item.option.label.toLowerCase().startsWith(typeaheadBuffer)) {
      if (!visible.value) {
        open();
      }
      activeIndex.value = idx;
      scrollActiveIntoView();
      return;
    }
  }
}

function activateCurrentOrOpen() {
  if (resolvedDisabled.value || (props.loading && !visible.value)) {
    return;
  }
  if (!visible.value) {
    open();
    return;
  }
  const active = filteredFlatOptions.value[activeIndex.value];
  if (active && !active.disabled) {
    selectOption(active);
  }
}

function onKeydown(e: KeyboardEvent) {
  if (resolvedDisabled.value) {
    return;
  }

  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault();
      if (!visible.value) {
        if (!props.loading) {
          open();
        }
      } else {
        moveActiveIndex(1);
      }
      return;

    case 'ArrowUp':
      e.preventDefault();
      if (!visible.value) {
        if (!props.loading) {
          open();
          if (selectedValues.value.length === 0) {
            activeIndex.value = findLastEnabledIndex();
            scrollActiveIntoView();
          }
        }
      } else {
        moveActiveIndex(-1);
      }
      return;

    case 'Home':
      if (visible.value && (!props.filterable || searchQuery.value === '')) {
        e.preventDefault();
        activeIndex.value = findFirstEnabledIndex();
        scrollActiveIntoView();
      }
      return;

    case 'End':
      if (visible.value && (!props.filterable || searchQuery.value === '')) {
        e.preventDefault();
        activeIndex.value = findLastEnabledIndex();
        scrollActiveIntoView();
      }
      return;

    case 'Enter':
      e.preventDefault();
      if (props.filterable && (isComposing.value || e.isComposing || e.keyCode === 229)) {
        return;
      }
      if (props.loading) {
        return;
      }
      activateCurrentOrOpen();
      return;

    case ' ':
      if (!props.filterable) {
        e.preventDefault();
      }
      return;

    case 'Escape':
      if (visible.value) {
        e.preventDefault();
        close();
      }
      return;

    case 'Tab':
      if (visible.value) {
        close();
      }
      return;

    case 'Backspace':
      if (
        props.multiple
        && props.filterable
        && searchQuery.value === ''
        && selectedValues.value.length > 0
        && !props.loading
      ) {
        removeTag(selectedValues.value[selectedValues.value.length - 1]);
      }
      return;

    default:
      if (
        !props.filterable
        && !props.loading
        && e.key.length === 1
        && !e.ctrlKey
        && !e.metaKey
        && !e.altKey
      ) {
        handleTypeahead(e.key);
      }
  }
}

function onKeyup(e: KeyboardEvent) {
  if (resolvedDisabled.value || props.filterable) {
    return;
  }
  if (e.key === ' ') {
    e.preventDefault();
    if (props.loading) {
      return;
    }
    activateCurrentOrOpen();
  }
}

watch(
  resolvedDisabled,
  (disabled) => {
    if (disabled && visible.value) {
      setVisible(false);
    }
  },
);

watch(filteredFlatOptions, (list) => {
  if (!visible.value) {
    return;
  }
  if (!list.length) {
    activeIndex.value = -1;
    return;
  }
  if (
    activeIndex.value < 0
    || activeIndex.value >= list.length
    || list[activeIndex.value]?.disabled
  ) {
    activeIndex.value = findFirstEnabledIndex();
  }
});

onBeforeUnmount(() => {
  clearTypeaheadTimer();
});

defineExpose<SelectExpose>({
  open,
  close,
  clear,
  focus,
  blur,
});
</script>

<template>
  <div
    class="pl-select"
    :class="[classes, wrapperClass]"
    :style="wrapperStyle"
  >
    <template v-if="name">
      <template v-if="multiple">
        <input
          v-for="val in selectedValues"
          :key="String(val)"
          type="hidden"
          :name="name"
          :value="val"
          :disabled="resolvedDisabled"
        >
      </template>
      <input
        v-else
        type="hidden"
        :name="name"
        :value="selectedValues[0] ?? ''"
        :disabled="resolvedDisabled"
      >
    </template>

    <PlPopup
      :visible="visible"
      trigger="click"
      :placement="placement"
      :disabled="resolvedDisabled"
      :teleported="teleported"
      match-trigger-width
      :offset="4"
      @update:visible="onVisibleUpdate"
    >
      <template #reference>
        <div
          class="pl-select__trigger"
          @mousedown="onTriggerMouseDown"
          @click.stop="onTriggerClick"
        >
          <span v-if="$slots.prefix" class="pl-select__prefix">
            <slot name="prefix" />
          </span>

          <div class="pl-select__content">
            <template v-if="multiple && selectedOptions.length > 0">
              <span
                v-for="opt in visibleSelectedOptions"
                :key="String(opt.value)"
                class="pl-select__tag"
              >
                <span class="pl-select__tag-text">
                  <slot name="label" :option="opt">
                    {{ opt.label }}
                  </slot>
                </span>
                <button
                  v-if="!resolvedDisabled && !loading"
                  type="button"
                  class="pl-select__tag-close"
                  :aria-label="`移除 ${opt.label}`"
                  tabindex="-1"
                  @mousedown.prevent
                  @click.stop="removeTag(opt.value)"
                >
                  <PlIcon name="close" :size="11" />
                </button>
              </span>
              <span v-if="collapsedTagCount > 0" class="pl-select__tag pl-select__tag--count">
                +{{ collapsedTagCount }}
              </span>
            </template>

            <input
              v-if="filterable"
              :id="resolvedId"
              ref="comboboxRef"
              v-bind="forwardedComboboxAttrs"
              type="text"
              class="pl-select__search"
              role="combobox"
              autocomplete="off"
              autocorrect="off"
              autocapitalize="none"
              spellcheck="false"
              aria-autocomplete="list"
              aria-haspopup="listbox"
              :aria-expanded="visible"
              :aria-controls="listboxId"
              :aria-activedescendant="activeOptionId"
              :aria-disabled="resolvedDisabled ? 'true' : undefined"
              :aria-invalid="resolvedAriaInvalid"
              :aria-busy="resolvedAriaBusy"
              :aria-describedby="resolvedAriaDescribedby"
              :aria-required="resolvedAriaRequired"
              :disabled="resolvedDisabled"
              :value="filterInputValue"
              :placeholder="filterInputPlaceholder"
              @compositionstart="onCompositionStart"
              @compositionend="onCompositionEnd"
              @input="onSearchInput"
              @focus="onFocus"
              @blur="onBlur"
              @keydown="onKeydown"
            >

            <button
              v-else
              :id="resolvedId"
              ref="comboboxRef"
              v-bind="forwardedComboboxAttrs"
              type="button"
              class="pl-select__combobox"
              role="combobox"
              aria-haspopup="listbox"
              :aria-expanded="visible"
              :aria-controls="listboxId"
              :aria-activedescendant="activeOptionId"
              :aria-disabled="resolvedDisabled ? 'true' : undefined"
              :aria-invalid="resolvedAriaInvalid"
              :aria-busy="resolvedAriaBusy"
              :aria-describedby="resolvedAriaDescribedby"
              :aria-required="resolvedAriaRequired"
              :disabled="resolvedDisabled"
              @focus="onFocus"
              @blur="onBlur"
              @keydown="onKeydown"
              @keyup="onKeyup"
            >
              <span
                v-if="!multiple"
                class="pl-select__value"
                :class="{ 'pl-select__value--placeholder': !selectedSingleOption }"
              >
                <slot v-if="selectedSingleOption" name="label" :option="selectedSingleOption">
                  {{ selectedSingleOption.label }}
                </slot>
                <template v-else>{{ placeholder }}</template>
              </span>
              <span
                v-else-if="selectedOptions.length === 0"
                class="pl-select__value pl-select__value--placeholder"
              >
                {{ placeholder }}
              </span>
              <span v-else class="pl-select__sr-only">
                {{ multipleSummaryText }}
              </span>
            </button>
          </div>

          <span class="pl-select__suffix">
            <span v-if="loading" class="pl-select__loading" aria-hidden="true">
              <slot name="loading">
                <PlIcon loading class="pl-select__spinner" />
              </slot>
            </span>

            <button
              v-if="showClear"
              type="button"
              class="pl-select__clear"
              :aria-label="clearLabel"
              @mousedown.prevent
              @click.stop="clear"
            >
              <PlIcon name="close" />
            </button>

            <slot name="suffix" />

            <span
              class="pl-select__arrow"
              aria-hidden="true"
              @click.stop="onArrowClick"
            >
              <PlIcon name="chevron-down" />
            </span>
          </span>
        </div>
      </template>

      <template #content>
        <div
          ref="dropdownRef"
          class="pl-select__dropdown"
          :class="dropdownClasses"
          @mousedown.prevent
        >
          <div v-if="$slots.header" class="pl-select__header">
            <slot name="header" />
          </div>

          <div
            :id="listboxId"
            class="pl-select__listbox"
            role="listbox"
            :aria-multiselectable="multiple ? 'true' : undefined"
          >
            <div v-if="loading" class="pl-select__empty">
              {{ loadingText }}
            </div>

            <template v-else-if="filteredEntries.length > 0">
              <template
                v-for="entry in filteredEntries"
                :key="entry.kind === 'group'
                  ? `group-${entry.groupIndex}`
                  : String(entry.option.value)"
              >
                <div
                  v-if="entry.kind === 'group'"
                  class="pl-select__group"
                  role="group"
                  :aria-labelledby="getGroupLabelId(entry.groupIndex)"
                >
                  <div :id="getGroupLabelId(entry.groupIndex)" class="pl-select__group-label">
                    {{ entry.label }}
                  </div>
                  <div
                    v-for="optEntry in entry.options"
                    :id="getOptionId(optEntry.flatIndex)"
                    :key="String(optEntry.option.value)"
                    class="pl-select__option"
                    :class="{
                      'pl-select__option--selected': isSelected(optEntry.option.value),
                      'pl-select__option--active': activeIndex === optEntry.flatIndex,
                      'pl-select__option--disabled': optEntry.disabled,
                    }"
                    role="option"
                    :aria-selected="isSelected(optEntry.option.value)"
                    :aria-disabled="optEntry.disabled ? 'true' : undefined"
                    @mouseenter="!optEntry.disabled && (activeIndex = optEntry.flatIndex)"
                    @click.stop="selectOption(optEntry)"
                  >
                    <span class="pl-select__option-content">
                      <slot
                        name="option"
                        :option="optEntry.option"
                        :selected="isSelected(optEntry.option.value)"
                        :active="activeIndex === optEntry.flatIndex"
                        :disabled="optEntry.disabled"
                      >
                        <span class="pl-select__option-label">{{ optEntry.option.label }}</span>
                        <span
                          v-if="optEntry.option.description"
                          class="pl-select__option-desc"
                        >
                          {{ optEntry.option.description }}
                        </span>
                      </slot>
                    </span>
                    <span
                      v-if="isSelected(optEntry.option.value)"
                      class="pl-select__check"
                      aria-hidden="true"
                    >
                      <PlIcon name="check" />
                    </span>
                  </div>
                </div>

                <div
                  v-else
                  :id="getOptionId(entry.flatIndex)"
                  class="pl-select__option"
                  :class="{
                    'pl-select__option--selected': isSelected(entry.option.value),
                    'pl-select__option--active': activeIndex === entry.flatIndex,
                    'pl-select__option--disabled': entry.disabled,
                  }"
                  role="option"
                  :aria-selected="isSelected(entry.option.value)"
                  :aria-disabled="entry.disabled ? 'true' : undefined"
                  @mouseenter="!entry.disabled && (activeIndex = entry.flatIndex)"
                  @click.stop="selectOption(entry)"
                >
                  <span class="pl-select__option-content">
                    <slot
                      name="option"
                      :option="entry.option"
                      :selected="isSelected(entry.option.value)"
                      :active="activeIndex === entry.flatIndex"
                      :disabled="entry.disabled"
                    >
                      <span class="pl-select__option-label">{{ entry.option.label }}</span>
                      <span
                        v-if="entry.option.description"
                        class="pl-select__option-desc"
                      >
                        {{ entry.option.description }}
                      </span>
                    </slot>
                  </span>
                  <span
                    v-if="isSelected(entry.option.value)"
                    class="pl-select__check"
                    aria-hidden="true"
                  >
                    <PlIcon name="check" />
                  </span>
                </div>
              </template>
            </template>

            <div v-else class="pl-select__empty">
              <slot name="empty">
                {{ resolvedEmptyText }}
              </slot>
            </div>
          </div>

          <div v-if="$slots.footer" class="pl-select__footer">
            <slot name="footer" />
          </div>
        </div>
      </template>
    </PlPopup>
  </div>
</template>
