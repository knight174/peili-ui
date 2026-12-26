<script setup lang="ts">
import {
  computed,
  nextTick,
  ref,
  watch,
} from 'vue';
import { PlButton } from '@peili-ui/button';
import { PlIcon } from '@peili-ui/icon';
import { PlSelect } from '@peili-ui/select';
import type { SelectOption, SelectValue } from '@peili-ui/select';
import {
  addDays,
  addMonths,
  buildMonthGrid,
  clampDateParts,
  compareDateParts,
  endOfWeek,
  formatFullDateLabel,
  formatIsoDate,
  formatMonthLabel,
  formatMonthTitle,
  formatWeekdayLabels,
  formatYearLabel,
  getDaysInMonth,
  getTodayParts,
  isSameDate,
  isZhLocale,
  monthEnd,
  monthOverlapsRange,
  monthStart,
  nearestMonthInYear,
  startOfWeek,
  type CalendarDateParts,
} from './date';
import type {
  CalendarDateSlotProps,
  CalendarDisabledDate,
  CalendarFirstDayOfWeek,
  CalendarSize,
} from './props';

const props = withDefaults(defineProps<{
  uid: number;
  year: number;
  month: number;
  selected: CalendarDateParts | null;
  focused: CalendarDateParts;
  size: CalendarSize;
  locale: string;
  firstDayOfWeek: CalendarFirstDayOfWeek;
  min: CalendarDateParts | null;
  max: CalendarDateParts | null;
  disabledDate?: CalendarDisabledDate;
  disabled: boolean;
  readonly: boolean;
  loading: boolean;
  showToday: boolean;
  clearable: boolean;
  yearRange?: [number, number];
  panelLabel: string;
  prevMonthLabel: string;
  nextMonthLabel: string;
  yearSelectLabel: string;
  monthSelectLabel: string;
  todayText: string;
  clearLabel: string;
  showClear: boolean;
  selectTeleported?: boolean;
  labelledBy?: string;
  describedBy?: string;
  invalid?: 'true' | 'false' | 'grammar' | 'spelling' | boolean;
  required?: 'true' | 'false' | boolean;
}>(), {
  disabledDate: undefined,
  yearRange: undefined,
  selectTeleported: false,
  labelledBy: undefined,
  describedBy: undefined,
  invalid: undefined,
  required: undefined,
});

const emit = defineEmits<{
  (event: 'update:year', year: number): void;
  (event: 'update:month', month: number): void;
  (event: 'update:focused', date: CalendarDateParts): void;
  (event: 'select', date: CalendarDateParts): void;
  (event: 'clear'): void;
  (event: 'today'): void;
}>();

defineSlots<{
  date?(props: CalendarDateSlotProps): any;
  header?(props: { year: number; month: number }): any;
  footer?(): any;
  loading?(): any;
}>();

const gridRef = ref<HTMLElement>();

const titleId = computed(() => `pl-calendar-title-${props.uid}`);
const gridId = computed(() => `pl-calendar-grid-${props.uid}`);

const weekdayLabels = computed(() => formatWeekdayLabels(props.locale, props.firstDayOfWeek));

const monthTitle = computed(() => formatMonthTitle(props.locale, props.year, props.month));

const weeks = computed(() => buildMonthGrid(props.year, props.month, props.firstDayOfWeek));

const today = computed(() => getTodayParts());

const interactive = computed(() => !props.disabled && !props.readonly && !props.loading);

const canBrowse = computed(() => !props.disabled && !props.loading);

const resolvedYearRange = computed<[number, number]>(() => {
  if (props.yearRange) {
    const start = Math.min(props.yearRange[0], props.yearRange[1]);
    const end = Math.max(props.yearRange[0], props.yearRange[1]);
    return [start, end];
  }
  const minYear = props.min?.year;
  const maxYear = props.max?.year;
  if (minYear != null || maxYear != null) {
    const start = minYear ?? (maxYear as number) - 20;
    const end = maxYear ?? (minYear as number) + 20;
    return [Math.min(start, end), Math.max(start, end)];
  }
  const current = getTodayParts().year;
  return [current - 20, current + 20];
});

const yearOptions = computed<SelectOption[]>(() => {
  const [rangeStart, rangeEnd] = resolvedYearRange.value;
  const start = Math.min(rangeStart, props.year, props.selected?.year ?? props.year);
  const end = Math.max(rangeEnd, props.year, props.selected?.year ?? props.year);
  const options: SelectOption[] = [];
  for (let year = start; year <= end; year++) {
    options.push({ label: formatYearLabel(props.locale, year), value: year });
  }
  return options;
});

const monthOptions = computed<SelectOption[]>(() => Array.from({ length: 12 }, (_, index) => {
  const month = index + 1;
  return {
    label: formatMonthLabel(props.locale, month),
    value: month,
    disabled: !monthOverlapsRange(props.year, month, props.min, props.max),
  };
}));

const prevMonthParts = computed(() => addMonths({
  year: props.year,
  month: props.month,
  day: 1,
}, -1));

const nextMonthParts = computed(() => addMonths({
  year: props.year,
  month: props.month,
  day: 1,
}, 1));

const canPrevMonth = computed(() => (
  interactive.value
  && monthOverlapsRange(
    prevMonthParts.value.year,
    prevMonthParts.value.month,
    props.min,
    props.max,
  )
));

const canNextMonth = computed(() => (
  interactive.value
  && monthOverlapsRange(
    nextMonthParts.value.year,
    nextMonthParts.value.month,
    props.min,
    props.max,
  )
));

const gridLabel = computed(() => {
  const separator = isZhLocale(props.locale) ? '，' : ', ';
  return `${props.panelLabel}${separator}${monthTitle.value}`;
});

const gridDescribedBy = computed(() => {
  const ids = [props.describedBy, props.labelledBy ? titleId.value : undefined]
    .filter(Boolean);
  return ids.length > 0 ? ids.join(' ') : undefined;
});

function isOutOfRange(date: CalendarDateParts): boolean {
  if (props.min && compareDateParts(date, props.min) < 0) {
    return true;
  }
  if (props.max && compareDateParts(date, props.max) > 0) {
    return true;
  }
  return false;
}

function isDateDisabled(date: CalendarDateParts): boolean {
  if (props.disabled || isOutOfRange(date)) {
    return true;
  }
  if (props.disabledDate) {
    return props.disabledDate(formatIsoDate(date), date);
  }
  return false;
}

function cellId(date: CalendarDateParts): string {
  return `pl-calendar-day-${props.uid}-${formatIsoDate(date)}`;
}

function getCellState(date: CalendarDateParts, inCurrentMonth: boolean) {
  const selected = isSameDate(date, props.selected);
  const isToday = isSameDate(date, today.value);
  const disabled = isDateDisabled(date);
  return {
    date,
    iso: formatIsoDate(date),
    inCurrentMonth,
    selected,
    today: isToday,
    disabled,
  };
}

function emitPanel(year: number, month: number) {
  if (!monthOverlapsRange(year, month, props.min, props.max)) {
    return;
  }
  if (year !== props.year) {
    emit('update:year', year);
  }
  if (month !== props.month) {
    emit('update:month', month);
  }
}

function syncPanelToDate(date: CalendarDateParts) {
  emitPanel(date.year, date.month);
}

function clampToVisibleMonth(date: CalendarDateParts): CalendarDateParts {
  const start = monthStart(props.year, props.month);
  const end = monthEnd(props.year, props.month);
  if (compareDateParts(date, start) < 0) {
    return start;
  }
  if (compareDateParts(date, end) > 0) {
    return end;
  }
  return date;
}

function moveFocus(next: CalendarDateParts) {
  const ranged = props.readonly ? clampToVisibleMonth(next) : next;
  const clamped = clampDateParts(ranged, props.min, props.max);
  const focused = props.readonly ? clampToVisibleMonth(clamped) : clamped;
  emit('update:focused', focused);
  if (!props.readonly) {
    syncPanelToDate(focused);
  }
  nextTick(() => {
    const el = gridRef.value?.querySelector(`#${CSS.escape(cellId(focused))}`) as HTMLElement | null;
    el?.focus();
    el?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  });
}

function focusedCellInGrid(): CalendarDateParts | null {
  const matched = weeks.value
    .flat()
    .find(cell => isSameDate(cell.date, props.focused));
  return matched?.date ?? null;
}

function fallbackRovingDate(): CalendarDateParts {
  const inMonth = weeks.value.flat().find(cell => cell.inCurrentMonth);
  return inMonth?.date ?? { year: props.year, month: props.month, day: 1 };
}

const rovingDate = computed(() => focusedCellInGrid() ?? fallbackRovingDate());

function focusCurrentCell() {
  nextTick(() => {
    const el = gridRef.value?.querySelector(
      `#${CSS.escape(cellId(rovingDate.value))}`,
    ) as HTMLElement | null;
    el?.focus();
  });
}

function onSelectYear(value: SelectValue) {
  if (!interactive.value || typeof value !== 'number') {
    return;
  }
  const month = nearestMonthInYear(value, props.month, props.min, props.max);
  if (month == null) {
    return;
  }
  if (value !== props.year) {
    emit('update:year', value);
  }
  if (month !== props.month) {
    emit('update:month', month);
  }
  const day = Math.min(props.focused.day, getDaysInMonth(value, month));
  emit('update:focused', { year: value, month, day });
}

function onSelectMonth(value: SelectValue) {
  if (!interactive.value || typeof value !== 'number') {
    return;
  }
  if (!monthOverlapsRange(props.year, value, props.min, props.max)) {
    return;
  }
  const day = Math.min(props.focused.day, getDaysInMonth(props.year, value));
  emit('update:month', value);
  emit('update:focused', { year: props.year, month: value, day });
}

function goPrevMonth() {
  if (!canPrevMonth.value) {
    return;
  }
  emitPanel(prevMonthParts.value.year, prevMonthParts.value.month);
}

function goNextMonth() {
  if (!canNextMonth.value) {
    return;
  }
  emitPanel(nextMonthParts.value.year, nextMonthParts.value.month);
}

function trySelect(date: CalendarDateParts) {
  if (!interactive.value || isDateDisabled(date)) {
    return;
  }
  emit('update:focused', date);
  emit('select', date);
}

function onDayClick(date: CalendarDateParts) {
  trySelect(date);
}

function onGridKeydown(e: KeyboardEvent) {
  if (!canBrowse.value) {
    return;
  }
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) {
    return;
  }

  const current = props.focused;
  let next: CalendarDateParts | null = null;

  switch (e.key) {
    case 'ArrowLeft':
      next = addDays(current, -1);
      break;
    case 'ArrowRight':
      next = addDays(current, 1);
      break;
    case 'ArrowUp':
      next = addDays(current, -7);
      break;
    case 'ArrowDown':
      next = addDays(current, 7);
      break;
    case 'Home':
      next = startOfWeek(current, props.firstDayOfWeek);
      break;
    case 'End':
      next = endOfWeek(current, props.firstDayOfWeek);
      break;
    case 'PageUp':
      if (!interactive.value) {
        return;
      }
      next = addMonths(current, e.shiftKey ? -12 : -1);
      break;
    case 'PageDown':
      if (!interactive.value) {
        return;
      }
      next = addMonths(current, e.shiftKey ? 12 : 1);
      break;
    case 'Enter':
    case ' ':
      e.preventDefault();
      trySelect(current);
      return;
    default:
      return;
  }

  if (!next) {
    return;
  }
  e.preventDefault();
  moveFocus(next);
}

watch(
  () => [props.year, props.month] as const,
  () => {
    if (
      props.focused.year !== props.year
      || props.focused.month !== props.month
    ) {
      const day = Math.min(
        props.focused.day,
        getDaysInMonth(props.year, props.month),
      );
      emit('update:focused', { year: props.year, month: props.month, day });
    }
  },
  { immediate: true },
);

defineExpose({
  focusCurrentCell,
  goPrevMonth,
  goNextMonth,
});
</script>

<template>
  <div
    class="pl-calendar-panel"
    :class="size !== 'default' ? `pl-calendar-panel--${size}` : undefined"
    :aria-busy="loading ? 'true' : undefined"
    :aria-readonly="readonly ? 'true' : undefined"
  >
    <div
      :id="titleId"
      class="pl-calendar-panel__sr-only"
      aria-live="polite"
    >
      {{ monthTitle }}
    </div>

    <div class="pl-calendar-panel__header">
      <slot name="header" :year="year" :month="month">
        <PlButton
          class="pl-calendar-panel__nav"
          variant="ghost"
          :size="size"
          icon
          :disabled="!canPrevMonth"
          :aria-label="prevMonthLabel"
          @click="goPrevMonth"
        >
          <PlIcon name="chevron-left" />
        </PlButton>

        <div class="pl-calendar-panel__selects">
          <PlSelect
            class="pl-calendar-panel__year"
            :model-value="year"
            :options="yearOptions"
            :size="size"
            status="default"
            :disabled="!interactive"
            :block="false"
            :teleported="selectTeleported"
            :aria-label="yearSelectLabel"
            @update:model-value="onSelectYear"
          />
          <PlSelect
            class="pl-calendar-panel__month"
            :model-value="month"
            :options="monthOptions"
            :size="size"
            status="default"
            :disabled="!interactive"
            :block="false"
            :teleported="selectTeleported"
            :aria-label="monthSelectLabel"
            @update:model-value="onSelectMonth"
          />
        </div>

        <PlButton
          class="pl-calendar-panel__nav"
          variant="ghost"
          :size="size"
          icon
          :disabled="!canNextMonth"
          :aria-label="nextMonthLabel"
          @click="goNextMonth"
        >
          <PlIcon name="chevron-right" />
        </PlButton>
      </slot>
    </div>

    <div
      :id="gridId"
      ref="gridRef"
      class="pl-calendar-panel__grid"
      role="grid"
      :aria-label="labelledBy ? undefined : gridLabel"
      :aria-labelledby="labelledBy"
      :aria-describedby="gridDescribedBy"
      :aria-invalid="invalid"
      :aria-required="required"
      :aria-readonly="readonly ? 'true' : undefined"
      :aria-disabled="disabled ? 'true' : undefined"
      @keydown="onGridKeydown"
    >
      <div class="pl-calendar-panel__weekdays" role="row">
        <div
          v-for="label in weekdayLabels"
          :key="label"
          class="pl-calendar-panel__weekday"
          role="columnheader"
        >
          {{ label }}
        </div>
      </div>

      <div
        v-for="(week, weekIndex) in weeks"
        :key="weekIndex"
        class="pl-calendar-panel__week"
        role="row"
      >
        <div
          v-for="cell in week"
          :key="cell.iso"
          class="pl-calendar-panel__cell"
          role="gridcell"
          :aria-selected="isSameDate(cell.date, selected) ? 'true' : 'false'"
        >
          <button
            :id="cellId(cell.date)"
            type="button"
            class="pl-calendar-panel__day"
            :data-iso="cell.iso"
            :class="{
              'pl-calendar-panel__day--outside': !cell.inCurrentMonth,
              'pl-calendar-panel__day--selected': isSameDate(cell.date, selected),
              'pl-calendar-panel__day--today': isSameDate(cell.date, today),
              'pl-calendar-panel__day--disabled': isDateDisabled(cell.date),
              'pl-calendar-panel__day--focused': isSameDate(cell.date, focused),
            }"
            :tabindex="isSameDate(cell.date, rovingDate) ? 0 : -1"
            :disabled="disabled || loading"
            :aria-disabled="isDateDisabled(cell.date) ? 'true' : undefined"
            :aria-current="isSameDate(cell.date, today) ? 'date' : undefined"
            :aria-label="formatFullDateLabel(locale, cell.date)"
            @click="onDayClick(cell.date)"
            @focus="emit('update:focused', cell.date)"
          >
            <slot
              name="date"
              v-bind="getCellState(cell.date, cell.inCurrentMonth)"
            >
              {{ cell.date.day }}
            </slot>
          </button>
        </div>
      </div>
    </div>

    <div
      v-if="showToday || showClear || $slots.footer"
      class="pl-calendar-panel__footer"
    >
      <slot name="footer">
        <PlButton
          v-if="showToday"
          variant="ghost"
          :size="size"
          :disabled="!interactive || isDateDisabled(today)"
          @click="emit('today')"
        >
          {{ todayText }}
        </PlButton>
        <PlButton
          v-if="showClear"
          variant="ghost"
          :size="size"
          :disabled="!interactive"
          :aria-label="clearLabel"
          @click="emit('clear')"
        >
          {{ clearLabel }}
        </PlButton>
      </slot>
    </div>

    <div v-if="loading" class="pl-calendar-panel__loading" aria-hidden="true">
      <slot name="loading">
        <PlIcon loading class="pl-calendar-panel__spinner" />
      </slot>
    </div>
  </div>
</template>
