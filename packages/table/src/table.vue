<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useSlots,
  watch,
  type CSSProperties,
} from 'vue';
import { PlButton } from '@peili-ui/button';
import { PlCheckbox } from '@peili-ui/checkbox';
import { PlDropdown } from '@peili-ui/dropdown';
import { PlEmpty } from '@peili-ui/empty';
import { PlPagination } from '@peili-ui/pagination';
import { PlSkeleton, PlSkeletonItem } from '@peili-ui/skeleton';
import { nextTableId } from './context';
import {
  defaultTableProps,
  type TableActionCommandPayload,
  type TableColumn,
  type TableEmits,
  type TableExpose,
  type TablePaginationConfig,
  type TableProps,
  type TableRowKey,
  type TableSize,
  type TableSlots,
  type TableSortOrder,
} from './props';
import PlTableEllipsis from './table-ellipsis.vue';
import {
  formatCellText,
  formatTemplate,
  getCellValue,
  parseBreakpointPx,
  parsePixelWidth,
  resolveRowKey,
  slicePage,
  sortIndexedRows,
  toCssSize,
  type IndexedTableRow,
} from './utils';

const SELECTION_WIDTH_FALLBACK: { [K in TableSize]: number } = {
  xs: 36,
  small: 40,
  default: 48,
  large: 52,
};

defineOptions({
  name: 'PlTable',
});

const props = withDefaults(defineProps<TableProps>(), defaultTableProps());
const emit = defineEmits<TableEmits>();
defineSlots<TableSlots>();
const slots = useSlots();

const rootRef = ref<HTMLElement>();
const scrollRef = ref<HTMLElement>();
const tableRef = ref<HTMLTableElement>();
const statusMessage = ref('');

const isStacked = ref(false);
const hasMeasuredStack = ref(false);
const scrolledStart = ref(false);
const scrolledEnd = ref(false);
const measuredSelectionWidth = ref<number | null>(null);
const measuredColumnWidths = ref<{ [key: string]: number }>({});

let scrollObserver: ResizeObserver | null = null;
let tableObserver: ResizeObserver | null = null;

const instanceId = nextTableId();
const captionId = `${instanceId}-caption`;
const tableId = `${instanceId}-main`;

const innerSelectedKeys = ref<TableRowKey[]>([...(props.defaultSelectedKeys ?? [])]);
const innerCurrentPage = ref(props.defaultCurrentPage);
const innerPageSize = ref(props.defaultPageSize);
const innerSortKey = ref<string | null>(props.defaultSortKey ?? null);
const innerSortOrder = ref<TableSortOrder | null>(
  props.defaultSortKey ? props.defaultSortOrder : null,
);

const isSelectedControlled = computed(() => props.selectedKeys !== undefined);
const isPageControlled = computed(() => props.currentPage !== undefined);
const isPageSizeControlled = computed(() => props.pageSize !== undefined);
const isSortKeyControlled = computed(() => props.sortKey !== undefined);
const isSortOrderControlled = computed(() => props.sortOrder !== undefined);

const resolvedSelectedKeys = computed(() => (
  isSelectedControlled.value ? props.selectedKeys ?? [] : innerSelectedKeys.value
));
const resolvedCurrentPage = computed(() => (
  isPageControlled.value ? props.currentPage ?? 1 : innerCurrentPage.value
));
const resolvedPageSize = computed(() => (
  isPageSizeControlled.value ? props.pageSize ?? 10 : innerPageSize.value
));
const resolvedSortKey = computed(() => (
  isSortKeyControlled.value ? props.sortKey ?? null : innerSortKey.value
));
const resolvedSortOrder = computed(() => (
  isSortOrderControlled.value ? props.sortOrder ?? null : innerSortOrder.value
));

const visibleColumns = computed(() => (props.columns ?? []).filter((column) => !column.hidden));
const sortableColumns = computed(() => visibleColumns.value.filter((column) => column.sortable));

const paginationConfig = computed<TablePaginationConfig | null>(() => {
  if (props.pagination === false || props.pagination === undefined) {
    return null;
  }
  if (props.pagination === true) {
    return {
      showTotal: true,
      showSizeChanger: true,
      align: 'end',
      hideOnSinglePage: false,
    };
  }
  return props.pagination;
});

const showPagination = computed(() => paginationConfig.value !== null);

const localTotal = computed(() => props.data?.length ?? 0);

const resolvedTotal = computed(() => {
  if (props.remote) {
    if (props.total !== undefined) {
      return props.total;
    }
    if (paginationConfig.value?.total !== undefined) {
      return paginationConfig.value.total;
    }
  }
  return localTotal.value;
});

const sortColumn = computed(() => visibleColumns.value.find(
  (column) => column.key === resolvedSortKey.value,
));

// 预先计算稳定的行索引与 rowKey，避免分页/排序后基于页内 index 产生冲突与重复计算
const indexedRows = computed<IndexedTableRow[]>(() => (
  (props.data ?? []).map((row, sourceIndex) => ({
    row,
    sourceIndex,
    key: resolveRowKey(row, sourceIndex, props.rowKey),
  }))
));

const displayEntries = computed<IndexedTableRow[]>(() => {
  if (props.remote) {
    return indexedRows.value;
  }
  const sorted = sortIndexedRows(indexedRows.value, sortColumn.value, resolvedSortOrder.value);
  if (!showPagination.value) {
    return sorted;
  }
  return slicePage(sorted, resolvedCurrentPage.value, resolvedPageSize.value);
});

const columnCount = computed(
  () => visibleColumns.value.length + (props.selectable ? 1 : 0),
);

const selectedKeySet = computed(() => new Set(resolvedSelectedKeys.value));

const pageSelectableKeys = computed(() => {
  const keys: TableRowKey[] = [];
  displayEntries.value.forEach((entry) => {
    const checkboxProps = props.getCheckboxProps?.(entry.row, entry.sourceIndex);
    if (!checkboxProps?.disabled) {
      keys.push(entry.key);
    }
  });
  return keys;
});

const allPageSelected = computed(() => {
  const keys = pageSelectableKeys.value;
  return keys.length > 0 && keys.every((key) => selectedKeySet.value.has(key));
});

const somePageSelected = computed(() => {
  const keys = pageSelectableKeys.value;
  return keys.some((key) => selectedKeySet.value.has(key)) && !allPageSelected.value;
});

const hasEllipsisColumn = computed(
  () => visibleColumns.value.some((column) => Boolean(column.ellipsis)),
);

const allColumnsExplicitWidth = computed(
  () => visibleColumns.value.length > 0
    && visibleColumns.value.every((column) => column.width !== undefined),
);

// 仅在存在省略列或所有列均显式定宽时启用 table-layout: fixed，避免破坏 minWidth 与自适应列宽
const useFixedLayout = computed(
  () => hasEllipsisColumn.value || allColumnsExplicitWidth.value,
);

const fixedStartKeys = computed(() => visibleColumns.value
  .filter((column) => column.fixed === 'start')
  .map((column) => column.key));

const fixedEndKeys = computed(() => visibleColumns.value
  .filter((column) => column.fixed === 'end')
  .map((column) => column.key));

const isSelectionFixedStart = computed(
  () => props.selectable && fixedStartKeys.value.length > 0,
);

const lastFixedStartKey = computed(() => (
  fixedStartKeys.value.length > 0
    ? fixedStartKeys.value[fixedStartKeys.value.length - 1]
    : null
));

const firstFixedEndKey = computed(() => (
  fixedEndKeys.value.length > 0 ? fixedEndKeys.value[0] : null
));

const selectionWidthPx = computed(
  () => measuredSelectionWidth.value ?? SELECTION_WIDTH_FALLBACK[props.size],
);

const fixedStartOffsets = computed<{ [key: string]: number }>(() => {
  const map: { [key: string]: number } = {};
  let offset = isSelectionFixedStart.value ? selectionWidthPx.value : 0;
  visibleColumns.value.forEach((column) => {
    if (column.fixed === 'start') {
      map[column.key] = offset;
      const colWidth = measuredColumnWidths.value[column.key]
        ?? parsePixelWidth(column.width)
        ?? parsePixelWidth(column.minWidth)
        ?? 120;
      offset += colWidth;
    }
  });
  return map;
});

const fixedEndOffsets = computed<{ [key: string]: number }>(() => {
  const map: { [key: string]: number } = {};
  let offset = 0;
  for (let i = visibleColumns.value.length - 1; i >= 0; i--) {
    const column = visibleColumns.value[i];
    if (column.fixed === 'end') {
      map[column.key] = offset;
      const colWidth = measuredColumnWidths.value[column.key]
        ?? parsePixelWidth(column.width)
        ?? parsePixelWidth(column.minWidth)
        ?? 120;
      offset += colWidth;
    }
  }
  return map;
});

const showStackToolbar = computed(
  () => props.stack && (props.selectable || sortableColumns.value.length > 0),
);

const rootClasses = computed(() => [
  'pl-table',
  `pl-table--${props.variant}`,
  {
    [`pl-table--${props.size}`]: props.size !== 'default',
    'pl-table--striped': props.striped,
    'pl-table--hoverable': props.hoverable,
    'pl-table--sticky-header': props.stickyHeader,
    'pl-table--block': props.block,
    'pl-table--loading': props.loading,
    'pl-table--disabled': props.disabled,
    'pl-table--selectable': props.selectable,
    'pl-table--stack': props.stack,
    'pl-table--stacked': props.stack && isStacked.value,
    'pl-table--stack-default': (
      props.stack
      && !hasMeasuredStack.value
      && props.stackBreakpoint === '36em'
    ),
    'pl-table--fixed-layout': useFixedLayout.value,
    'pl-table--scrolled-start': scrolledStart.value,
    'pl-table--scrolled-end': scrolledEnd.value,
  },
]);

const scrollStyle = computed(() => {
  const style: CSSProperties = {};
  const maxHeight = toCssSize(props.maxHeight);
  if (maxHeight) {
    style.maxBlockSize = maxHeight;
  }
  return style;
});

const effectiveTableMinWidth = computed<string | undefined>(() => {
  const explicit = toCssSize(props.minWidth);
  if (explicit) {
    return explicit;
  }
  // table-layout: fixed 下浏览器会忽略 cell/col 的 min-width，按列宽与最小宽度合计兜底表格最小宽度
  if (!useFixedLayout.value) {
    return undefined;
  }
  const hasAnyMinWidth = visibleColumns.value.some((column) => column.minWidth !== undefined);
  if (!hasAnyMinWidth) {
    return undefined;
  }
  let totalPx = props.selectable ? selectionWidthPx.value : 0;
  for (let i = 0; i < visibleColumns.value.length; i++) {
    const column = visibleColumns.value[i];
    const px = parsePixelWidth(column.width) ?? parsePixelWidth(column.minWidth);
    if (px === null) {
      totalPx += 120;
    } else {
      totalPx += px;
    }
  }
  return totalPx > 0 ? `${totalPx}px` : undefined;
});

const tableStyle = computed(() => {
  const style: CSSProperties = {};
  if (effectiveTableMinWidth.value && !(props.stack && isStacked.value)) {
    style.minInlineSize = effectiveTableMinWidth.value;
  }
  return style;
});

const regionLabelledBy = computed(() => {
  if (props.caption || slots.caption) {
    return captionId;
  }
  return undefined;
});

const regionAriaLabel = computed(() => {
  if (regionLabelledBy.value) {
    return undefined;
  }
  return props.ariaLabel;
});

const isInteractiveDisabled = computed(() => props.disabled || props.loading);

const paginationSize = computed(
  () => paginationConfig.value?.size ?? props.size,
);

function updateScrollShadows() {
  const el = scrollRef.value;
  if (!el) {
    scrolledStart.value = false;
    scrolledEnd.value = false;
    return;
  }
  const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
  scrolledStart.value = el.scrollLeft > 1;
  scrolledEnd.value = maxScroll > 1 && el.scrollLeft < maxScroll - 1;
}

function updateStackState() {
  if (!props.stack) {
    isStacked.value = false;
    hasMeasuredStack.value = false;
    return;
  }
  const el = scrollRef.value;
  if (!el) {
    return;
  }
  const width = el.clientWidth;
  if (width <= 0) {
    return;
  }
  const breakpointPx = parseBreakpointPx(props.stackBreakpoint, el);
  isStacked.value = width < breakpointPx;
  hasMeasuredStack.value = true;
}

function measureFixedColumns() {
  const tableEl = tableRef.value;
  if (!tableEl || (fixedStartKeys.value.length === 0 && fixedEndKeys.value.length === 0)) {
    return;
  }
  const selCell = tableEl.querySelector<HTMLElement>('thead .pl-table__th--selection');
  if (selCell) {
    const selWidth = selCell.getBoundingClientRect().width;
    if (selWidth > 0) {
      measuredSelectionWidth.value = selWidth;
    }
  }
  const nextWidths: { [key: string]: number } = {};
  tableEl.querySelectorAll<HTMLElement>('thead th[data-col-key]').forEach((cell) => {
    const key = cell.dataset.colKey;
    if (!key) {
      return;
    }
    const { width } = cell.getBoundingClientRect();
    if (width > 0) {
      nextWidths[key] = width;
    }
  });
  if (Object.keys(nextWidths).length > 0) {
    measuredColumnWidths.value = nextWidths;
  }
}

function syncLayoutMetrics() {
  updateStackState();
  measureFixedColumns();
  updateScrollShadows();
}

function setSelectedKeys(next: TableRowKey[]) {
  if (!isSelectedControlled.value) {
    innerSelectedKeys.value = next;
  }
  emit('update:selectedKeys', next);
  const keySet = new Set(next);
  const rows = indexedRows.value
    .filter((entry) => keySet.has(entry.key))
    .map((entry) => entry.row);
  emit('selection-change', next, rows);
}

function announce(message: string) {
  statusMessage.value = '';
  nextTick(() => {
    statusMessage.value = message;
  });
}

function toggleSort(column: TableColumn) {
  if (isInteractiveDisabled.value || !column.sortable) {
    return;
  }

  let nextKey: string | null = column.key;
  let nextOrder: TableSortOrder | null = 'ascending';

  if (resolvedSortKey.value === column.key) {
    if (resolvedSortOrder.value === 'ascending') {
      nextOrder = 'descending';
    } else if (resolvedSortOrder.value === 'descending') {
      nextKey = null;
      nextOrder = null;
    }
  }

  if (!isSortKeyControlled.value) {
    innerSortKey.value = nextKey;
  }
  if (!isSortOrderControlled.value) {
    innerSortOrder.value = nextOrder;
  }
  emit('update:sortKey', nextKey);
  emit('update:sortOrder', nextOrder);
  emit('sort-change', { key: nextKey, order: nextOrder });

  if (nextKey && nextOrder) {
    announce(
      `已按 ${column.title || column.key} ${
        nextOrder === 'ascending' ? '升序' : '降序'
      } 排序`,
    );
  } else {
    announce('已取消排序');
  }
}

function isRowSelected(rowKey: TableRowKey) {
  return selectedKeySet.value.has(rowKey);
}

function toggleRowSelection(rowKey: TableRowKey, selected?: boolean) {
  if (isInteractiveDisabled.value) {
    return;
  }
  const shouldSelect = selected ?? !selectedKeySet.value.has(rowKey);
  const next = new Set(resolvedSelectedKeys.value);
  if (shouldSelect) {
    next.add(rowKey);
  } else {
    next.delete(rowKey);
  }
  setSelectedKeys(Array.from(next));
}

function selectAll() {
  if (isInteractiveDisabled.value) {
    return;
  }
  const next = new Set(resolvedSelectedKeys.value);
  pageSelectableKeys.value.forEach((key) => next.add(key));
  setSelectedKeys(Array.from(next));
}

function clearSelection() {
  setSelectedKeys([]);
}

function handleSelectAllChange(checked: boolean | string | number) {
  if (isInteractiveDisabled.value) {
    return;
  }
  if (checked) {
    selectAll();
  } else {
    const removable = new Set(pageSelectableKeys.value);
    const next = resolvedSelectedKeys.value.filter((key) => !removable.has(key));
    setSelectedKeys(next);
  }
}

function handleRowSelectChange(
  rowKey: TableRowKey,
  checked: boolean | string | number,
) {
  toggleRowSelection(rowKey, Boolean(checked));
}

function handlePageChange(page: number, size: number) {
  if (!isPageControlled.value) {
    innerCurrentPage.value = page;
  }
  if (!isPageSizeControlled.value) {
    innerPageSize.value = size;
  }
  emit('update:currentPage', page);
  emit('update:pageSize', size);
  emit('page-change', page, size);
}

function handleRowClick(entry: IndexedTableRow, event: MouseEvent) {
  if (props.disabled) {
    return;
  }
  const target = event.target as HTMLElement | null;
  if (
    target?.closest(
      'button, a, input, textarea, select, label, [role="button"], [role="checkbox"], [role="switch"], .pl-dropdown, .pl-checkbox',
    )
  ) {
    return;
  }
  emit('row-click', entry.row, entry.sourceIndex, event);
}

function handleActionCommand(
  command: string | number,
  entry: IndexedTableRow,
  column: TableColumn,
) {
  const payload: TableActionCommandPayload = {
    command,
    row: entry.row,
    index: entry.sourceIndex,
    rowKey: entry.key,
    column,
  };
  emit('action-command', payload);
}

function colStyle(column: TableColumn): CSSProperties | undefined {
  const width = toCssSize(column.width);
  const minWidth = toCssSize(column.minWidth);
  if (!width && !minWidth) {
    return undefined;
  }
  return {
    width,
    minWidth,
  };
}

function cellStyle(column: TableColumn): CSSProperties | undefined {
  const style: CSSProperties = {};
  const width = toCssSize(column.width);
  const minWidth = toCssSize(column.minWidth);
  if (width) {
    style.width = width;
  }
  if (minWidth) {
    style.minWidth = minWidth;
  }
  if (column.fixed === 'start') {
    style.insetInlineStart = `${fixedStartOffsets.value[column.key] ?? 0}px`;
  } else if (column.fixed === 'end') {
    style.insetInlineEnd = `${fixedEndOffsets.value[column.key] ?? 0}px`;
  }
  return Object.keys(style).length > 0 ? style : undefined;
}

function headerSlotName(column: TableColumn): string | null {
  const named = `header-${column.key}`;
  const slotMap = slots as { [key: string]: unknown };
  if (slotMap[named]) {
    return named;
  }
  if (slots.header) {
    return 'header';
  }
  return null;
}

function cellSlotName(column: TableColumn): string | null {
  const named = `cell-${column.key}`;
  const slotMap = slots as { [key: string]: unknown };
  if (slotMap[named]) {
    return named;
  }
  if (slots.cell) {
    return 'cell';
  }
  return null;
}

function getRowActions(column: TableColumn, entry: IndexedTableRow) {
  return column.getActions?.(entry.row, entry.sourceIndex) ?? [];
}

function getRowCheckboxState(entry: IndexedTableRow, displayIndex: number) {
  const custom = props.getCheckboxProps?.(entry.row, entry.sourceIndex);
  return {
    disabled: isInteractiveDisabled.value || Boolean(custom?.disabled),
    ariaLabel: custom?.ariaLabel
      || formatTemplate(props.selectRowAriaLabel, { index: displayIndex + 1 }),
  };
}

watch(
  () => [props.data, resolvedTotal.value, resolvedPageSize.value] as const,
  () => {
    if (props.remote || !showPagination.value || props.loading) {
      return;
    }
    const pageCount = Math.max(
      1,
      Math.ceil(resolvedTotal.value / Math.max(1, resolvedPageSize.value)),
    );
    if (resolvedCurrentPage.value > pageCount) {
      handlePageChange(pageCount, resolvedPageSize.value);
    }
  },
);

watch(
  () => [
    props.stack,
    props.stackBreakpoint,
    props.selectable,
    props.size,
    visibleColumns.value,
    displayEntries.value.length,
  ] as const,
  async () => {
    await nextTick();
    syncLayoutMetrics();
  },
);

onMounted(() => {
  syncLayoutMetrics();
  if (typeof ResizeObserver !== 'undefined') {
    if (scrollRef.value) {
      scrollObserver = new ResizeObserver(() => {
        syncLayoutMetrics();
      });
      scrollObserver.observe(scrollRef.value);
    }
    if (tableRef.value) {
      tableObserver = new ResizeObserver(() => {
        measureFixedColumns();
        updateScrollShadows();
      });
      tableObserver.observe(tableRef.value);
    }
  }
});

onBeforeUnmount(() => {
  scrollObserver?.disconnect();
  scrollObserver = null;
  tableObserver?.disconnect();
  tableObserver = null;
});

const exposeApi: TableExpose = {
  el: () => rootRef.value,
  getSelectedKeys: () => [...resolvedSelectedKeys.value],
  clearSelection,
  selectAll,
  toggleRowSelection,
  scrollEl: () => scrollRef.value,
};

defineExpose(exposeApi);
</script>

<template>
  <div
    ref="rootRef"
    :class="rootClasses"
    :aria-busy="loading ? 'true' : undefined"
    :aria-disabled="disabled ? 'true' : undefined"
  >
    <div
      v-if="showStackToolbar"
      class="pl-table__stack-bar"
    >
      <div v-if="selectable" class="pl-table__stack-select">
        <PlCheckbox
          :model-value="allPageSelected"
          :indeterminate="somePageSelected"
          :disabled="isInteractiveDisabled || pageSelectableKeys.length === 0"
          :size="size"
          :aria-label="selectAllAriaLabel"
          @change="handleSelectAllChange"
        >
          {{ selectAllAriaLabel }}
        </PlCheckbox>
      </div>
      <div v-if="sortableColumns.length > 0" class="pl-table__stack-sorts">
        <button
          v-for="column in sortableColumns"
          :key="column.key"
          type="button"
          class="pl-table__stack-sort-btn"
          :class="{
            'pl-table__stack-sort-btn--active': resolvedSortKey === column.key && resolvedSortOrder,
          }"
          :disabled="isInteractiveDisabled"
          :aria-pressed="resolvedSortKey === column.key && Boolean(resolvedSortOrder)"
          :aria-description="sortAriaDescription"
          @click="toggleSort(column)"
        >
          <span>{{ column.title || column.key }}</span>
          <span
            class="pl-table__sort-icon"
            :data-order="
              resolvedSortKey === column.key ? resolvedSortOrder ?? undefined : undefined
            "
            aria-hidden="true"
          >
            <svg viewBox="0 0 16 16" fill="none">
              <path
                class="pl-table__sort-asc"
                d="M4.5 6.5L8 3l3.5 3.5"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                class="pl-table__sort-desc"
                d="M4.5 9.5L8 13l3.5-3.5"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
        </button>
      </div>
    </div>

    <div
      ref="scrollRef"
      class="pl-table__scroll"
      role="region"
      :aria-labelledby="regionLabelledBy"
      :aria-label="regionAriaLabel"
      tabindex="0"
      :style="scrollStyle"
      @scroll="updateScrollShadows"
    >
      <table
        :id="tableId"
        ref="tableRef"
        class="pl-table__table"
        :style="tableStyle"
      >
        <caption
          v-if="caption || $slots.caption"
          :id="captionId"
          class="pl-table__caption"
          :class="{ 'pl-table__caption--sr': !showCaption }"
        >
          <slot name="caption">
            {{ caption }}
          </slot>
        </caption>

        <colgroup>
          <col
            v-if="selectable"
            class="pl-table__col pl-table__col--selection"
          >
          <col
            v-for="column in visibleColumns"
            :key="column.key"
            class="pl-table__col"
            :style="colStyle(column)"
          >
        </colgroup>

        <thead class="pl-table__thead">
          <tr class="pl-table__tr">
            <th
              v-if="selectable"
              scope="col"
              class="pl-table__th pl-table__th--selection"
              :class="{
                'pl-table__th--fixed-start': isSelectionFixedStart,
              }"
            >
              <PlCheckbox
                :model-value="allPageSelected"
                :indeterminate="somePageSelected"
                :disabled="isInteractiveDisabled || pageSelectableKeys.length === 0"
                :size="size"
                :aria-label="selectAllAriaLabel"
                @change="handleSelectAllChange"
              />
            </th>

            <th
              v-for="column in visibleColumns"
              :key="column.key"
              scope="col"
              class="pl-table__th"
              :class="[
                column.headerClassName,
                `pl-table__th--align-${column.align || 'start'}`,
                {
                  'pl-table__th--sortable': column.sortable,
                  'pl-table__th--fixed-start': column.fixed === 'start',
                  'pl-table__th--fixed-end': column.fixed === 'end',
                  'pl-table__cell--fixed-start-last': column.key === lastFixedStartKey,
                  'pl-table__cell--fixed-end-first': column.key === firstFixedEndKey,
                },
              ]"
              :aria-sort="
                column.sortable && resolvedSortKey === column.key && resolvedSortOrder
                  ? resolvedSortOrder
                  : undefined
              "
              :style="cellStyle(column)"
              :data-col-key="column.key"
              :data-label="column.title || column.key"
            >
              <button
                v-if="column.sortable"
                type="button"
                class="pl-table__sort-btn"
                :disabled="isInteractiveDisabled"
                :aria-description="sortAriaDescription"
                @click="toggleSort(column)"
              >
                <span class="pl-table__th-label">
                  <slot
                    v-if="headerSlotName(column)"
                    :name="headerSlotName(column)!"
                    :column="column"
                  />
                  <template v-else>
                    {{ column.title }}
                  </template>
                </span>
                <span class="pl-table__sort-icon" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none">
                    <path
                      class="pl-table__sort-asc"
                      d="M4.5 6.5L8 3l3.5 3.5"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      class="pl-table__sort-desc"
                      d="M4.5 9.5L8 13l3.5-3.5"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
              </button>

              <span v-else class="pl-table__th-label">
                <slot
                  v-if="headerSlotName(column)"
                  :name="headerSlotName(column)!"
                  :column="column"
                />
                <template v-else>
                  {{ column.title }}
                </template>
              </span>
            </th>
          </tr>
        </thead>

        <tbody v-if="loading" class="pl-table__tbody pl-table__tbody--skeleton">
          <slot name="skeleton">
            <tr
              v-for="rowIndex in Math.max(1, skeletonRows)"
              :key="`skeleton-${rowIndex}`"
              class="pl-table__tr pl-table__tr--skeleton"
            >
              <td
                v-if="selectable"
                class="pl-table__td pl-table__td--selection"
                :class="{
                  'pl-table__td--fixed-start': isSelectionFixedStart,
                }"
              >
                <PlSkeletonItem variant="circle" :width="16" :height="16" />
              </td>
              <td
                v-for="column in visibleColumns"
                :key="`${rowIndex}-${column.key}`"
                class="pl-table__td"
                :class="[
                  column.className,
                  {
                    'pl-table__td--fixed-start': column.fixed === 'start',
                    'pl-table__td--fixed-end': column.fixed === 'end',
                    'pl-table__cell--fixed-start-last': column.key === lastFixedStartKey,
                    'pl-table__cell--fixed-end-first': column.key === firstFixedEndKey,
                  },
                ]"
                :style="cellStyle(column)"
                :data-label="column.title || column.key"
              >
                <PlSkeleton :loading="true" :title="false" :rows="1" size="small" />
              </td>
            </tr>
          </slot>
        </tbody>

        <tbody
          v-else-if="displayEntries.length === 0"
          class="pl-table__tbody pl-table__tbody--empty"
        >
          <tr class="pl-table__tr pl-table__tr--empty">
            <td class="pl-table__td pl-table__td--empty" :colspan="columnCount">
              <slot name="empty" :columns="visibleColumns">
                <PlEmpty
                  :title="emptyTitle"
                  :description="emptyDescription"
                  :preset="emptyPreset"
                  :size="size"
                  surface="plain"
                  role="status"
                />
              </slot>
            </td>
          </tr>
        </tbody>

        <tbody v-else class="pl-table__tbody">
          <tr
            v-for="(entry, displayIndex) in displayEntries"
            :key="String(entry.key)"
            class="pl-table__tr"
            :class="{
              'pl-table__tr--selected': isRowSelected(entry.key),
            }"
            @click="handleRowClick(entry, $event)"
          >
            <td
              v-if="selectable"
              class="pl-table__td pl-table__td--selection"
              :class="{
                'pl-table__td--fixed-start': isSelectionFixedStart,
              }"
            >
              <PlCheckbox
                :model-value="isRowSelected(entry.key)"
                :disabled="getRowCheckboxState(entry, displayIndex).disabled"
                :size="size"
                :aria-label="getRowCheckboxState(entry, displayIndex).ariaLabel"
                @change="(val) => handleRowSelectChange(entry.key, val)"
              />
            </td>

            <td
              v-for="column in visibleColumns"
              :key="column.key"
              class="pl-table__td"
              :class="[
                column.className,
                `pl-table__td--align-${column.align || 'start'}`,
                {
                  'pl-table__td--ellipsis': column.ellipsis,
                  'pl-table__td--actions': column.type === 'actions',
                  'pl-table__td--fixed-start': column.fixed === 'start',
                  'pl-table__td--fixed-end': column.fixed === 'end',
                  'pl-table__cell--fixed-start-last': column.key === lastFixedStartKey,
                  'pl-table__cell--fixed-end-first': column.key === firstFixedEndKey,
                },
              ]"
              :style="cellStyle(column)"
              :data-label="column.title || column.key"
            >
              <template v-if="column.type === 'actions'">
                <slot
                  v-if="cellSlotName(column)"
                  :name="cellSlotName(column)!"
                  :row="entry.row"
                  :column="column"
                  :value="getCellValue(entry.row, column)"
                  :index="entry.sourceIndex"
                  :row-key="entry.key"
                />
                <PlDropdown
                  v-else
                  :options="getRowActions(column, entry)"
                  :size="size"
                  :disabled="isInteractiveDisabled"
                  @command="(command) => handleActionCommand(command, entry, column)"
                >
                  <slot
                    name="actionsTrigger"
                    :row="entry.row"
                    :column="column"
                    :value="getCellValue(entry.row, column)"
                    :index="entry.sourceIndex"
                    :row-key="entry.key"
                  >
                    <PlButton
                      variant="ghost"
                      :size="size"
                      icon
                      :aria-label="actionsAriaLabel"
                      :disabled="isInteractiveDisabled"
                    >
                      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                        <circle cx="8" cy="3" r="1.25" />
                        <circle cx="8" cy="8" r="1.25" />
                        <circle cx="8" cy="13" r="1.25" />
                      </svg>
                    </PlButton>
                  </slot>
                </PlDropdown>
              </template>

              <template v-else-if="cellSlotName(column)">
                <slot
                  :name="cellSlotName(column)!"
                  :row="entry.row"
                  :column="column"
                  :value="getCellValue(entry.row, column)"
                  :index="entry.sourceIndex"
                  :row-key="entry.key"
                />
              </template>

              <PlTableEllipsis
                v-else-if="column.ellipsis"
                :content="formatCellText(getCellValue(entry.row, column))"
                :disabled="disabled"
              />

              <template v-else>
                {{ formatCellText(getCellValue(entry.row, column)) }}
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="$slots.footer || showPagination" class="pl-table__footer">
      <slot name="footer" />
      <PlPagination
        v-if="showPagination && paginationConfig"
        class="pl-table__pagination"
        :current-page="resolvedCurrentPage"
        :page-size="resolvedPageSize"
        :total="resolvedTotal"
        :page-sizes="paginationConfig.pageSizes"
        :show-total="paginationConfig.showTotal ?? true"
        :show-size-changer="paginationConfig.showSizeChanger ?? true"
        :show-quick-jumper="paginationConfig.showQuickJumper ?? false"
        :simple="paginationConfig.simple ?? false"
        :hide-on-single-page="paginationConfig.hideOnSinglePage ?? false"
        :align="paginationConfig.align ?? 'end'"
        :layout="paginationConfig.layout"
        :variant="paginationConfig.variant ?? 'default'"
        :size="paginationSize"
        :disabled="isInteractiveDisabled"
        :loading="loading"
        block
        @change="handlePageChange"
      />
    </div>

    <div class="pl-table__status" role="status" aria-live="polite">
      {{ statusMessage }}
    </div>
  </div>
</template>
