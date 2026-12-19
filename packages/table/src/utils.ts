import type {
  TableColumn,
  TableRecord,
  TableRowKey,
  TableRowKeyGetter,
  TableSortOrder,
  TableSortType,
} from './props';

export interface IndexedTableRow {
  row: TableRecord;
  sourceIndex: number;
  key: TableRowKey;
}

const collator = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: 'base',
});

export function toCssSize(value: number | string | undefined): string | undefined {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }
  return typeof value === 'number' ? `${value}px` : value;
}

export function parsePixelWidth(value: number | string | undefined): number | null {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (/^\d+(\.\d+)?px$/.test(trimmed)) {
      return Number.parseFloat(trimmed);
    }
  }
  return null;
}

export function parseBreakpointPx(
  breakpoint: string | undefined,
  container: HTMLElement | undefined,
): number {
  const raw = (breakpoint || '36em').trim();
  const match = /^(\d+(?:\.\d+)?)(px|em|rem)?$/i.exec(raw);
  if (!match) {
    return 576;
  }
  const amount = Number.parseFloat(match[1]);
  const unit = (match[2] || 'px').toLowerCase();
  if (unit === 'px') {
    return amount;
  }
  if (typeof window === 'undefined' || typeof window.getComputedStyle !== 'function') {
    return amount * 16;
  }
  if (unit === 'rem') {
    const rootFont = Number.parseFloat(
      window.getComputedStyle(document.documentElement).fontSize,
    ) || 16;
    return amount * rootFont;
  }
  const baseEl = container ?? document.documentElement;
  const elFont = Number.parseFloat(window.getComputedStyle(baseEl).fontSize) || 16;
  return amount * elFont;
}

export function formatTemplate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));
}

export function resolveRowKey(
  row: TableRecord,
  index: number,
  rowKey: string | TableRowKeyGetter,
): TableRowKey {
  if (typeof rowKey === 'function') {
    return rowKey(row, index);
  }
  const value = row[rowKey];
  if (typeof value === 'string' || typeof value === 'number') {
    return value;
  }
  return index;
}

export function getCellValue(row: TableRecord, column: TableColumn): unknown {
  const field = column.dataIndex ?? column.key;
  return row[field];
}

export function formatCellText(value: unknown): string {
  if (value === null || value === undefined) {
    return '';
  }
  if (typeof value === 'string') {
    return value;
  }
  if (typeof value === 'number' || typeof value === 'bigint' || typeof value === 'boolean') {
    return String(value);
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

function isEmptySortValue(value: unknown): boolean {
  if (value === null || value === undefined || value === '') {
    return true;
  }
  if (typeof value === 'number' && Number.isNaN(value)) {
    return true;
  }
  return false;
}

function toSortableNumber(value: unknown, sortType: TableSortType): number | null {
  if (isEmptySortValue(value)) {
    return null;
  }
  if (sortType === 'date') {
    if (value instanceof Date) {
      const time = value.getTime();
      return Number.isNaN(time) ? null : time;
    }
    if (typeof value === 'number') {
      return Number.isFinite(value) ? value : null;
    }
    const parsed = Date.parse(String(value));
    return Number.isNaN(parsed) ? null : parsed;
  }
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }
  const trimmed = String(value).trim();
  if (!trimmed) {
    return null;
  }
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}

export function compareCellValues(
  left: unknown,
  right: unknown,
  sortType: TableSortType,
  order: TableSortOrder,
): number {
  const factor = order === 'ascending' ? 1 : -1;

  if (sortType === 'number' || sortType === 'date') {
    const leftNum = toSortableNumber(left, sortType);
    const rightNum = toSortableNumber(right, sortType);
    // 空值与非法值统一排在末尾，避免混入 0 或因 NaN 破坏排序稳定性
    if (leftNum === null && rightNum === null) {
      return 0;
    }
    if (leftNum === null) {
      return 1;
    }
    if (rightNum === null) {
      return -1;
    }
    return factor * (leftNum - rightNum);
  }

  const leftEmpty = isEmptySortValue(left);
  const rightEmpty = isEmptySortValue(right);
  if (leftEmpty && rightEmpty) {
    return 0;
  }
  if (leftEmpty) {
    return 1;
  }
  if (rightEmpty) {
    return -1;
  }
  return factor * collator.compare(formatCellText(left), formatCellText(right));
}

export function sortIndexedRows(
  rows: IndexedTableRow[],
  column: TableColumn | undefined,
  order: TableSortOrder | null,
): IndexedTableRow[] {
  if (!column || !order) {
    return rows;
  }
  const factor = order === 'ascending' ? 1 : -1;
  if (typeof column.sorter === 'function') {
    const { sorter } = column;
    return [...rows].sort((a, b) => {
      const result = sorter(a.row, b.row, order);
      if (!Number.isFinite(result)) {
        return 0;
      }
      return factor * result;
    });
  }
  const sortType = column.sortType ?? 'string';
  return [...rows].sort((a, b) => compareCellValues(
    getCellValue(a.row, column),
    getCellValue(b.row, column),
    sortType,
    order,
  ));
}

export function slicePage<T>(
  rows: T[],
  currentPage: number,
  pageSize: number,
): T[] {
  const size = Math.max(1, pageSize);
  const page = Math.max(1, currentPage);
  const start = (page - 1) * size;
  return rows.slice(start, start + size);
}
