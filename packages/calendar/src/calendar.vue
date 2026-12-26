<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  type StyleValue,
  useAttrs,
  watch,
} from 'vue';
import { PlIcon } from '@peili-ui/icon';
import { PlInput } from '@peili-ui/input';
import { PlPopup } from '@peili-ui/popup';
import {
  FORM_ITEM_SHARED_CONTEXT_KEY,
  FORM_SHARED_CONTEXT_KEY,
  mergeAriaDescribedby,
  useFormField,
} from '@peili-ui/shared';
import CalendarPanel from './calendar-panel.vue';
import { nextCalendarUid } from './constants';
import {
  clampDateParts,
  compareDateParts,
  formatIsoDate,
  getDaysInMonth,
  getTodayParts,
  isZhLocale,
  monthOverlapsRange,
  nearestMonthInYear,
  parseCalendarValue,
  parseIsoDate,
  type CalendarDateParts,
} from './date';
import {
  defaultCalendarProps,
  type CalendarEmits,
  type CalendarExpose,
  type CalendarProps,
  type CalendarSize,
  type CalendarSlots,
  type CalendarStatus,
} from './props';

defineOptions({
  name: 'PlCalendar',
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<CalendarProps>(),
  defaultCalendarProps(),
);

const emit = defineEmits<CalendarEmits>();

defineSlots<CalendarSlots>();

const attrs = useAttrs();
const uid = nextCalendarUid();
const dialogId = `pl-calendar-dialog-${uid}`;
const inputRef = ref<{ focus: () => void; blur: () => void } | null>(null);
const panelRef = ref<{ focusCurrentCell: () => void } | null>(null);
const rootRef = ref<HTMLElement>();

const formField = useFormField({
  focus: () => {
    if (props.inline) {
      panelRef.value?.focusCurrentCell();
      return;
    }
    inputRef.value?.focus();
  },
});

// 内部 Input / Select 不再作为独立表单控件注册，避免抢占 FormItem 与校验状态。
provide(FORM_ITEM_SHARED_CONTEXT_KEY, null as never);
provide(FORM_SHARED_CONTEXT_KEY, null as never);

const resolvedSize = computed<CalendarSize>(
  () => props.size ?? formField.size.value ?? 'default',
);
const resolvedStatus = computed<CalendarStatus>(
  () => props.status ?? formField.status.value ?? 'default',
);
const resolvedDisabled = computed<boolean>(
  () => props.disabled ?? formField.disabled.value ?? false,
);
const resolvedReadonly = computed<boolean>(
  () => props.readonly ?? formField.readonly.value ?? false,
);

const isControlled = computed(() => props.modelValue !== undefined);
const innerValue = ref<string | Date | null>(props.defaultValue ?? null);

const currentValue = computed<string | Date | null>(() => (
  isControlled.value ? (props.modelValue ?? null) : innerValue.value
));

const selectedParts = computed(() => parseCalendarValue(currentValue.value));
const selectedIso = computed(() => (
  selectedParts.value ? formatIsoDate(selectedParts.value) : null
));

const minParts = computed(() => parseCalendarValue(props.min ?? null));
const maxParts = computed(() => parseCalendarValue(props.max ?? null));

const panelInteractive = computed(() => (
  !resolvedDisabled.value && !resolvedReadonly.value && !props.loading
));

function clampToRange(date: CalendarDateParts): CalendarDateParts {
  return clampDateParts(date, minParts.value, maxParts.value);
}

function resolveInitialPanel(): CalendarDateParts {
  const raw = (
    parseCalendarValue(props.defaultPanelDate)
    ?? selectedParts.value
    ?? getTodayParts()
  );
  return clampToRange(raw);
}

function resolveFocusedDate(
  panel: CalendarDateParts,
  selected: CalendarDateParts | null,
): CalendarDateParts {
  if (
    selected
    && selected.year === panel.year
    && selected.month === panel.month
  ) {
    return clampToRange(selected);
  }
  const day = Math.min(
    selected?.day ?? getTodayParts().day,
    getDaysInMonth(panel.year, panel.month),
  );
  return clampToRange({ year: panel.year, month: panel.month, day });
}

const initialPanel = resolveInitialPanel();
const panelYear = ref(initialPanel.year);
const panelMonth = ref(initialPanel.month);
const focusedDate = ref<CalendarDateParts>(
  resolveFocusedDate(initialPanel, selectedParts.value),
);

const visible = ref(false);
const isFocused = ref(false);
const inputDraft = ref(selectedIso.value ?? '');
let restoreFocusOnClose = false;
let pickerLeft = false;

const wrapperClass = computed(() => attrs.class);
const wrapperStyle = computed(() => attrs.style as StyleValue);

const forwardedAttrs = computed(() => {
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

const resolvedBlock = computed(() => props.block ?? !props.inline);

const resolvedYearSelectLabel = computed(() => (
  props.yearSelectLabel
  ?? (isZhLocale(props.locale) ? '选择年份' : 'Select year')
));

const resolvedMonthSelectLabel = computed(() => (
  props.monthSelectLabel
  ?? (isZhLocale(props.locale) ? '选择月份' : 'Select month')
));

const classes = computed(() => {
  const result = [`pl-calendar--${props.variant}`];
  if (resolvedSize.value !== 'default') {
    result.push(`pl-calendar--${resolvedSize.value}`);
  }
  if (resolvedStatus.value !== 'default') {
    result.push(`pl-calendar--${resolvedStatus.value}`);
  }
  if (resolvedBlock.value) {
    result.push('pl-calendar--block');
  }
  if (props.inline) {
    result.push('pl-calendar--inline');
  } else {
    result.push('pl-calendar--picker');
  }
  if (resolvedDisabled.value) {
    result.push('pl-calendar--disabled');
  }
  if (resolvedReadonly.value) {
    result.push('pl-calendar--readonly');
  }
  if (props.loading) {
    result.push('pl-calendar--loading');
  }
  if (visible.value) {
    result.push('pl-calendar--open');
  }
  if (isFocused.value) {
    result.push('pl-calendar--focused');
  }
  return result;
});

const displayText = computed(() => selectedIso.value ?? '');

const inputValue = computed(() => (
  props.editable ? inputDraft.value : displayText.value
));

const showPanelClear = computed(() => (
  props.clearable && props.inline && Boolean(selectedIso.value)
));

const showPickerClear = computed(() => (
  props.clearable
  && !props.inline
  && Boolean(selectedIso.value)
  && panelInteractive.value
));

function emitPanelChange() {
  emit('panel-change', { year: panelYear.value, month: panelMonth.value });
}

function setPanel(year: number, month: number) {
  if (!monthOverlapsRange(year, month, minParts.value, maxParts.value)) {
    return;
  }
  const changed = year !== panelYear.value || month !== panelMonth.value;
  panelYear.value = year;
  panelMonth.value = month;
  if (changed) {
    emitPanelChange();
  }
}

function syncPanelFromSelection() {
  const source = clampToRange(
    selectedParts.value
    ?? parseCalendarValue(props.defaultPanelDate)
    ?? getTodayParts(),
  );
  setPanel(source.year, source.month);
  focusedDate.value = resolveFocusedDate(source, selectedParts.value);
}

function updateValue(next: string | null) {
  if (!isControlled.value) {
    innerValue.value = next;
  }
  emit('update:modelValue', next);
  emit('change', next);
  inputDraft.value = next ?? '';
  nextTick(() => {
    formField.onFieldChange();
  });
}

function isSelectable(date: CalendarDateParts): boolean {
  if (!panelInteractive.value) {
    return false;
  }
  if (minParts.value && compareDateParts(date, minParts.value) < 0) {
    return false;
  }
  if (maxParts.value && compareDateParts(date, maxParts.value) > 0) {
    return false;
  }
  if (props.disabledDate?.(formatIsoDate(date), date)) {
    return false;
  }
  return true;
}

function getDialogEl(): HTMLElement | null {
  return document.getElementById(dialogId);
}

function isInsideWidget(node: EventTarget | null): boolean {
  if (!(node instanceof Node)) {
    return false;
  }
  if (rootRef.value?.contains(node)) {
    return true;
  }
  return Boolean(getDialogEl()?.contains(node));
}

function applyDate(date: CalendarDateParts) {
  const iso = formatIsoDate(date);
  updateValue(iso);
  setPanel(date.year, date.month);
  focusedDate.value = date;
}

function clear() {
  if (!panelInteractive.value) {
    return;
  }
  updateValue(null);
  emit('clear');
}

function commitDraft() {
  const raw = inputDraft.value.trim();
  if (!raw) {
    if (selectedIso.value) {
      clear();
    }
    return;
  }
  const parsed = parseIsoDate(raw);
  if (!parsed || !isSelectable(parsed)) {
    inputDraft.value = selectedIso.value ?? '';
    return;
  }
  const iso = formatIsoDate(parsed);
  if (iso === selectedIso.value) {
    inputDraft.value = iso;
    return;
  }
  applyDate(parsed);
}

function finalizePickerLeave() {
  if (pickerLeft) {
    return;
  }
  pickerLeft = true;
  if (props.editable) {
    commitDraft();
  }
  formField.onFieldBlur();
}

function setVisible(next: boolean) {
  if (props.inline) {
    return;
  }
  if (next) {
    if (
      resolvedDisabled.value
      || resolvedReadonly.value
      || props.loading
      || visible.value
    ) {
      return;
    }
    restoreFocusOnClose = false;
    pickerLeft = false;
    syncPanelFromSelection();
    visible.value = true;
    emit('visible-change', true);
    nextTick(() => {
      if (!props.editable) {
        panelRef.value?.focusCurrentCell();
      }
    });
    return;
  }
  if (!visible.value) {
    return;
  }
  const shouldRestoreFocus = restoreFocusOnClose;
  restoreFocusOnClose = false;
  visible.value = false;
  emit('visible-change', false);
  nextTick(() => {
    if (shouldRestoreFocus) {
      inputRef.value?.focus();
      return;
    }
    const dialog = getDialogEl();
    const active = document.activeElement;
    // Popup 默认不销毁内容；隐藏面板后若焦点仍停在日期格上，应视为已离开，且不能回抢输入框焦点。
    if (dialog && active instanceof HTMLElement && dialog.contains(active)) {
      active.blur();
    }
    if (!rootRef.value?.contains(document.activeElement)) {
      finalizePickerLeave();
    }
  });
}

function selectDate(date: CalendarDateParts) {
  if (!isSelectable(date)) {
    return;
  }
  applyDate(date);
  if (!props.inline) {
    restoreFocusOnClose = true;
    setVisible(false);
  }
}

function onPickerClear(e: MouseEvent) {
  e.stopPropagation();
  clear();
}

function onVisibleUpdate(next: boolean) {
  setVisible(next);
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
  if (props.inline) {
    panelRef.value?.focusCurrentCell();
    return;
  }
  inputRef.value?.focus();
}

function blur() {
  inputRef.value?.blur();
}

function prevMonth() {
  if (!panelInteractive.value) {
    return;
  }
  const month = panelMonth.value === 1 ? 12 : panelMonth.value - 1;
  const year = panelMonth.value === 1 ? panelYear.value - 1 : panelYear.value;
  setPanel(year, month);
}

function nextMonth() {
  if (!panelInteractive.value) {
    return;
  }
  const month = panelMonth.value === 12 ? 1 : panelMonth.value + 1;
  const year = panelMonth.value === 12 ? panelYear.value + 1 : panelYear.value;
  setPanel(year, month);
}

function goToday() {
  if (!panelInteractive.value) {
    return;
  }
  const today = getTodayParts();
  if (!isSelectable(today)) {
    return;
  }
  selectDate(today);
}

function onYearUpdate(year: number) {
  const month = nearestMonthInYear(
    year,
    panelMonth.value,
    minParts.value,
    maxParts.value,
  );
  if (month == null) {
    return;
  }
  setPanel(year, month);
}

function onMonthUpdate(month: number) {
  setPanel(panelYear.value, month);
}

function onFocus(e: FocusEvent) {
  isFocused.value = true;
  pickerLeft = false;
  emit('focus', e);
}

function onBlur(e: FocusEvent) {
  isFocused.value = false;
  emit('blur', e);
  if (visible.value || isInsideWidget(e.relatedTarget)) {
    return;
  }
  finalizePickerLeave();
}

function onInputUpdate(value: string) {
  if (!props.editable) {
    return;
  }
  pickerLeft = false;
  inputDraft.value = value;
}

function onInputEnter() {
  if (props.editable) {
    commitDraft();
    restoreFocusOnClose = true;
    close();
  }
}

function onTriggerClick(e: MouseEvent) {
  const { target } = e;
  if (target instanceof Element && target.closest('.pl-calendar__clear')) {
    e.stopPropagation();
  }
}

function onTriggerKeydown(e: KeyboardEvent) {
  if (resolvedDisabled.value || resolvedReadonly.value || props.loading) {
    return;
  }
  if (e.key === 'ArrowDown' || (e.key === 'Enter' && !props.editable)) {
    e.preventDefault();
    open();
  }
  if (e.key === 'Escape' && visible.value) {
    e.preventDefault();
    restoreFocusOnClose = true;
    close();
  }
  if (e.key === 'Tab' && visible.value) {
    restoreFocusOnClose = false;
    close();
  }
}

function hasOpenNestedSelect(): boolean {
  return Boolean(getDialogEl()?.querySelector('.pl-select--open'));
}

function onDocumentKeydown(e: KeyboardEvent) {
  if (e.key !== 'Escape' || !visible.value || hasOpenNestedSelect()) {
    return;
  }
  restoreFocusOnClose = true;
}

function onInlineProxyFocus() {
  panelRef.value?.focusCurrentCell();
}

function onRootFocusOut(e: FocusEvent) {
  if (visible.value || isInsideWidget(e.relatedTarget)) {
    return;
  }
  nextTick(() => {
    if (visible.value || isInsideWidget(document.activeElement)) {
      return;
    }
    if (props.inline) {
      formField.onFieldBlur();
      return;
    }
    finalizePickerLeave();
  });
}

function resetToDefault() {
  if (isControlled.value) {
    return;
  }
  const next = parseCalendarValue(props.defaultValue ?? null);
  innerValue.value = props.defaultValue ?? null;
  const iso = next ? formatIsoDate(next) : null;
  inputDraft.value = iso ?? '';
  const panel = clampToRange(
    next
    ?? parseCalendarValue(props.defaultPanelDate)
    ?? getTodayParts(),
  );
  setPanel(panel.year, panel.month);
  focusedDate.value = resolveFocusedDate(panel, next);
}

function onNativeFormReset() {
  resetToDefault();
}

let boundForm: HTMLFormElement | null = null;

onMounted(() => {
  boundForm = rootRef.value?.closest('form') ?? null;
  boundForm?.addEventListener('reset', onNativeFormReset);
  window.addEventListener('keydown', onDocumentKeydown, true);
});

onBeforeUnmount(() => {
  boundForm?.removeEventListener('reset', onNativeFormReset);
  boundForm = null;
  window.removeEventListener('keydown', onDocumentKeydown, true);
});

watch(selectedIso, (iso) => {
  const inputEl = rootRef.value?.querySelector('input.pl-input__inner') ?? null;
  if (!props.editable || document.activeElement !== inputEl) {
    inputDraft.value = iso ?? '';
  }
});

watch(
  () => props.modelValue,
  () => {
    if (props.inline) {
      const parts = selectedParts.value;
      if (parts) {
        const clamped = clampToRange(parts);
        setPanel(clamped.year, clamped.month);
        focusedDate.value = resolveFocusedDate(
          { year: panelYear.value, month: panelMonth.value, day: 1 },
          parts,
        );
      }
    }
  },
);

watch(resolvedDisabled, (disabled) => {
  if (disabled && visible.value) {
    setVisible(false);
  }
});

watch(
  [minParts, maxParts],
  () => {
    const panel = clampToRange({
      year: panelYear.value,
      month: panelMonth.value,
      day: 1,
    });
    setPanel(panel.year, panel.month);
    focusedDate.value = resolveFocusedDate(panel, selectedParts.value);
  },
);

defineExpose<CalendarExpose>({
  open,
  close,
  clear,
  focus,
  blur,
  prevMonth,
  nextMonth,
  goToday,
});
</script>

<template>
  <div
    ref="rootRef"
    class="pl-calendar"
    :class="[classes, wrapperClass]"
    :style="wrapperStyle"
    :aria-busy="resolvedAriaBusy"
    @focusout="onRootFocusOut"
  >
    <input
      v-if="name"
      type="hidden"
      :name="name"
      :value="selectedIso ?? ''"
      :disabled="resolvedDisabled"
    >

    <input
      v-if="inline && resolvedId"
      :id="resolvedId"
      class="pl-calendar__proxy"
      type="text"
      tabindex="-1"
      readonly
      :value="selectedIso ?? ''"
      :disabled="resolvedDisabled"
      @focus="onInlineProxyFocus"
    >

    <CalendarPanel
      v-if="inline"
      ref="panelRef"
      v-bind="forwardedAttrs"
      :uid="uid"
      :year="panelYear"
      :month="panelMonth"
      :selected="selectedParts"
      :focused="focusedDate"
      :size="resolvedSize"
      :locale="locale"
      :first-day-of-week="firstDayOfWeek"
      :min="minParts"
      :max="maxParts"
      :disabled-date="disabledDate"
      :disabled="resolvedDisabled"
      :readonly="resolvedReadonly"
      :loading="loading"
      :show-today="showToday"
      :clearable="clearable"
      :year-range="yearRange"
      :panel-label="ariaLabel"
      :prev-month-label="prevMonthLabel"
      :next-month-label="nextMonthLabel"
      :year-select-label="resolvedYearSelectLabel"
      :month-select-label="resolvedMonthSelectLabel"
      :today-text="todayText"
      :clear-label="clearLabel"
      :show-clear="showPanelClear"
      :select-teleported="true"
      :labelled-by="formField.labelId.value"
      :described-by="resolvedAriaDescribedby"
      :invalid="resolvedAriaInvalid"
      :required="resolvedAriaRequired"
      @update:year="onYearUpdate"
      @update:month="onMonthUpdate"
      @update:focused="focusedDate = $event"
      @select="selectDate"
      @clear="clear"
      @today="goToday"
    >
      <template v-if="$slots.header" #header="slotProps">
        <slot name="header" v-bind="slotProps" />
      </template>
      <template v-if="$slots.date" #date="slotProps">
        <slot name="date" v-bind="slotProps" />
      </template>
      <template v-if="$slots.footer" #footer>
        <slot name="footer" />
      </template>
      <template v-if="$slots.loading" #loading>
        <slot name="loading" />
      </template>
    </CalendarPanel>

    <PlPopup
      v-else
      :visible="visible"
      trigger="click"
      :placement="placement"
      :disabled="resolvedDisabled || resolvedReadonly || loading"
      :teleported="teleported"
      :offset="4"
      popup-class="pl-calendar__popup"
      @update:visible="onVisibleUpdate"
    >
      <template #reference>
        <div
          class="pl-calendar__trigger"
          @click="onTriggerClick"
          @keydown="onTriggerKeydown"
        >
          <slot
            name="trigger"
            :value="selectedIso"
            :display="displayText"
            :visible="visible"
            :disabled="resolvedDisabled"
            :open="open"
            :close="close"
            :clear="clear"
          >
            <PlInput
              :id="resolvedId"
              ref="inputRef"
              v-bind="forwardedAttrs"
              :model-value="inputValue"
              :variant="variant"
              :size="resolvedSize"
              :status="resolvedStatus"
              :placeholder="placeholder"
              :disabled="resolvedDisabled"
              :readonly="!editable || resolvedReadonly"
              :loading="loading"
              :clearable="false"
              :clear-label="clearLabel"
              :block="resolvedBlock"
              :aria-invalid="resolvedAriaInvalid"
              :aria-busy="resolvedAriaBusy"
              :aria-describedby="resolvedAriaDescribedby"
              :aria-required="resolvedAriaRequired"
              aria-haspopup="dialog"
              :aria-expanded="visible"
              :aria-controls="dialogId"
              @update:model-value="onInputUpdate"
              @clear="clear"
              @focus="onFocus"
              @blur="onBlur"
              @enter="onInputEnter"
            >
              <template v-if="$slots.prefix" #prefix>
                <slot name="prefix" />
              </template>
              <template #suffix>
                <button
                  v-if="showPickerClear"
                  type="button"
                  class="pl-calendar__clear"
                  :aria-label="clearLabel"
                  @mousedown.prevent
                  @click="onPickerClear"
                >
                  <PlIcon name="close" />
                </button>
                <slot name="suffix">
                  <PlIcon name="calendar" class="pl-calendar__icon" />
                </slot>
              </template>
              <template v-if="$slots.loading" #loading>
                <slot name="loading" />
              </template>
            </PlInput>
          </slot>
        </div>
      </template>

      <template #content>
        <div
          :id="dialogId"
          class="pl-calendar__dialog"
          role="dialog"
          aria-modal="false"
          :aria-label="ariaLabel"
        >
          <CalendarPanel
            ref="panelRef"
            :uid="uid"
            :year="panelYear"
            :month="panelMonth"
            :selected="selectedParts"
            :focused="focusedDate"
            :size="resolvedSize"
            :locale="locale"
            :first-day-of-week="firstDayOfWeek"
            :min="minParts"
            :max="maxParts"
            :disabled-date="disabledDate"
            :disabled="resolvedDisabled"
            :readonly="resolvedReadonly"
            :loading="loading"
            :show-today="showToday"
            :clearable="clearable"
            :year-range="yearRange"
            :panel-label="ariaLabel"
            :prev-month-label="prevMonthLabel"
            :next-month-label="nextMonthLabel"
            :year-select-label="resolvedYearSelectLabel"
            :month-select-label="resolvedMonthSelectLabel"
            :today-text="todayText"
            :clear-label="clearLabel"
            :show-clear="false"
            :select-teleported="false"
            @update:year="onYearUpdate"
            @update:month="onMonthUpdate"
            @update:focused="focusedDate = $event"
            @select="selectDate"
            @clear="clear"
            @today="goToday"
          >
            <template v-if="$slots.header" #header="slotProps">
              <slot name="header" v-bind="slotProps" />
            </template>
            <template v-if="$slots.date" #date="slotProps">
              <slot name="date" v-bind="slotProps" />
            </template>
            <template v-if="$slots.footer" #footer>
              <slot name="footer" />
            </template>
            <template v-if="$slots.loading" #loading>
              <slot name="loading" />
            </template>
          </CalendarPanel>
        </div>
      </template>
    </PlPopup>
  </div>
</template>
