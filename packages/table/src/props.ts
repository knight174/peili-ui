/** @module Table */
import type { CSSProperties } from 'vue';
import { InferVueDefaults } from '@peili-ui/shared';
import type {
  DropdownOption,
  DropdownOptionItem,
} from '@peili-ui/dropdown';
import type {
  PaginationAlign,
  PaginationLayoutPart,
  PaginationSize,
  PaginationVariant,
} from '@peili-ui/pagination';
import type { EmptyPreset } from '@peili-ui/empty';
import type PlTable from './table.vue';

export type TableSize = 'xs' | 'small' | 'default' | 'large';

export type TableVariant = 'default' | 'bordered' | 'outline';

export type TableAlign = 'start' | 'center' | 'end';

/** 与 `aria-sort` 取值对齐 */
export type TableSortOrder = 'ascending' | 'descending';

export type TableSortType = 'string' | 'number' | 'date';

export type TableColumnType = 'default' | 'actions';

export type TableRowKey = string | number;

export type TableRecord = Record<string, unknown>;

export type TableRowKeyGetter = (row: TableRecord, index: number) => TableRowKey;

export type TableGetCheckboxProps = (row: TableRecord, index: number) => {
  disabled?: boolean;
  ariaLabel?: string;
};

export type TableGetActions = (
  row: TableRecord,
  index: number,
) => DropdownOptionItem[];

/** 自定义排序比较函数（按升序语义返回负数 / 0 / 正数，组件在降序时自动反转） */
export type TableSorter<T extends TableRecord = TableRecord> = (
  a: T,
  b: T,
  order: TableSortOrder,
) => number;

/** 列定义 */
export interface TableColumn<T extends TableRecord = TableRecord> {
  /** 列唯一键（也用于 `#cell-{key}` 插槽命名） */
  key: string;

  /** 表头标题文案 */
  title?: string;

  /**
   * 行数据字段名；未传时回退到 `key`
   */
  dataIndex?: keyof T & string;

  /**
   * 列类型：`default` 渲染字段值；`actions` 渲染行操作下拉菜单
   * @default 'default'
   */
  type?: TableColumnType;

  /** 列宽（数字按 `px` 处理） */
  width?: number | string;

  /** 最小列宽（数字按 `px` 处理） */
  minWidth?: number | string;

  /** 单元格水平对齐 */
  align?: TableAlign;

  /**
   * 是否单行省略；溢出时通过 Tooltip 展示完整文案
   * @default false
   */
  ellipsis?: boolean;

  /**
   * 是否可排序（表头内嵌 `<button>`，当前排序列设置 `aria-sort`）
   * @default false
   */
  sortable?: boolean;

  /**
   * 排序比较类型
   * @default 'string'
   */
  sortType?: TableSortType;

  /**
   * 自定义排序比较函数（按升序语义返回负数 / 0 / 正数，优先于 `sortType`）
   */
  sorter?: TableSorter<T>;

  /**
   * 是否固定列（水平滚动时吸边）
   */
  fixed?: 'start' | 'end';

  /** 是否隐藏该列 */
  hidden?: boolean;

  /** 单元格自定义 class */
  className?: string;

  /** 表头自定义 class */
  headerClassName?: string;

  /**
   * `type: 'actions'` 时用于生成每行下拉菜单选项
   */
  getActions?: TableGetActions;
}

/** 内置分页配置（透传至 `PlPagination`） */
export interface TablePaginationConfig {
  /** 数据总条目数（远程分页时必传；未传时按本地 `data.length` 计算） */
  total?: number;

  /** 每页条数选择器可选项 */
  pageSizes?: number[];

  /** 是否展示总条数 */
  showTotal?: boolean;

  /** 是否展示每页条数选择器 */
  showSizeChanger?: boolean;

  /** 是否展示快速跳页 */
  showQuickJumper?: boolean;

  /** 简洁分页模式 */
  simple?: boolean;

  /** 只有一页时隐藏分页器 */
  hideOnSinglePage?: boolean;

  /** 水平对齐 */
  align?: PaginationAlign;

  /** 自定义布局 */
  layout?: string | PaginationLayoutPart[];

  /** 分页器外观变体 */
  variant?: PaginationVariant;

  /** 分页器尺寸；未传时跟随表格 `size` */
  size?: PaginationSize;
}

/** 单元格插槽作用域 */
export interface TableCellSlotScope {
  row: TableRecord;
  column: TableColumn;
  value: unknown;
  index: number;
  rowKey: TableRowKey;
}

/** 表头插槽作用域 */
export interface TableHeaderSlotScope {
  column: TableColumn;
}

/** 空状态插槽作用域 */
export interface TableEmptySlotScope {
  columns: TableColumn[];
}

/** 行操作指令事件载荷 */
export interface TableActionCommandPayload {
  command: string | number;
  row: TableRecord;
  index: number;
  rowKey: TableRowKey;
  column: TableColumn;
}

/** 数据表格组件属性 */
export interface TableProps {
  /**
   * 列定义列表
   * @default []
   */
  columns?: TableColumn[];

  /**
   * 行数据列表
   * @default []
   */
  data?: TableRecord[];

  /**
   * 行唯一键字段名，或自定义取值函数
   * @default 'id'
   */
  rowKey?: string | TableRowKeyGetter;

  /**
   * 外观变体：`default`（底部分隔线）、`bordered`（单元格全边框）、`outline`（外轮廓）
   * @default 'default'
   */
  variant?: TableVariant;

  /**
   * 尺寸（控制单元格内边距、字号与行高节奏）
   * @default 'default'
   */
  size?: TableSize;

  /**
   * 是否启用斑马纹
   * @default false
   */
  striped?: boolean;

  /**
   * 是否启用行悬停高亮
   * @default true
   */
  hoverable?: boolean;

  /**
   * 是否吸顶表头（需配合 `maxHeight` 或外层纵向滚动）
   * @default false
   */
  stickyHeader?: boolean;

  /**
   * 是否占满父容器宽度
   * @default true
   */
  block?: boolean;

  /**
   * 是否处于加载中（展示骨架行并设置 `aria-busy="true"`，阻止选择与排序交互）
   * @default false
   */
  loading?: boolean;

  /**
   * 加载态骨架行数
   * @default 5
   */
  skeletonRows?: number;

  /**
   * 是否禁用整表交互（选择、排序、分页、行操作）
   * @default false
   */
  disabled?: boolean;

  /**
   * 空状态标题
   * @default '暂无数据'
   */
  emptyTitle?: string;

  /**
   * 空状态描述
   * @default ''
   */
  emptyDescription?: string;

  /**
   * 空状态预设插画
   * @default 'default'
   */
  emptyPreset?: EmptyPreset;

  /**
   * 是否开启行多选（表头/行首复用 `PlCheckbox`，支持半选全选）
   * @default false
   */
  selectable?: boolean;

  /**
   * 选中行 key 列表（支持 `v-model:selected-keys`）
   */
  selectedKeys?: TableRowKey[];

  /**
   * 非受控模式下的默认选中行 key 列表
   * @default []
   */
  defaultSelectedKeys?: TableRowKey[];

  /**
   * 自定义行复选框状态（如按行禁用）
   */
  getCheckboxProps?: TableGetCheckboxProps;

  /**
   * 全选复选框的 `aria-label`
   * @default '全选'
   */
  selectAllAriaLabel?: string;

  /**
   * 行复选框的 `aria-label` 模板，可用 `{index}` 占位（从 1 开始）
   * @default '选择第 {index} 行'
   */
  selectRowAriaLabel?: string;

  /**
   * 内置分页：`false` 关闭；`true` 使用默认配置；对象则透传至 `PlPagination`
   * @default false
   */
  pagination?: boolean | TablePaginationConfig;

  /**
   * 当前页码（支持 `v-model:current-page`）
   */
  currentPage?: number;

  /**
   * 非受控默认当前页码
   * @default 1
   */
  defaultCurrentPage?: number;

  /**
   * 每页条数（支持 `v-model:page-size`）
   */
  pageSize?: number;

  /**
   * 非受控默认每页条数
   * @default 10
   */
  defaultPageSize?: number;

  /**
   * 远程数据总条数（仅 `remote: true` 时生效，优先级高于 `pagination.total`；本地模式始终按 `data.length` 计算）
   */
  total?: number;

  /**
   * 当前排序列 key（支持 `v-model:sort-key`）；`null` 表示未排序
   */
  sortKey?: string | null;

  /**
   * 非受控默认排序列 key
   */
  defaultSortKey?: string | null;

  /**
   * 当前排序方向（支持 `v-model:sort-order`）
   */
  sortOrder?: TableSortOrder | null;

  /**
   * 非受控默认排序方向
   * @default 'ascending'
   */
  defaultSortOrder?: TableSortOrder;

  /**
   * 是否为远程数据模式：为 `true` 时不在本地排序/切片，仅透出事件由外部处理
   * @default false
   */
  remote?: boolean;

  /**
   * 表格标题（渲染为 `<caption>`，同时作为滚动区域的无障碍名称）
   * @default ''
   */
  caption?: string;

  /**
   * 是否可见展示标题；为 `false` 时仍保留于无障碍树
   * @default false
   */
  showCaption?: boolean;

  /**
   * 滚动区域 `aria-label`（未提供 `caption` / `#caption` 时使用）
   * @default '数据表格'
   */
  ariaLabel?: string;

  /**
   * 表格内容区最大高度（启用纵向滚动；数字按 `px` 处理）
   */
  maxHeight?: number | string;

  /**
   * 表格最小宽度（避免窄屏下挤压列；数字按 `px` 处理）
   */
  minWidth?: number | string;

  /**
   * 窄容器下是否切换为堆叠卡片布局（基于 `@container`）
   * @default false
   */
  stack?: boolean;

  /**
   * 堆叠布局触发宽度（支持 `px` / `em` / `rem`，默认 `'36em'`）
   * @default '36em'
   */
  stackBreakpoint?: string;

  /**
   * 排序按钮的 `aria-description` 无障碍描述文案
   * @default '可排序'
   */
  sortAriaDescription?: string;

  /**
   * 行操作触发按钮的 `aria-label`
   * @default '行操作'
   */
  actionsAriaLabel?: string;
}

/** @hidden */
export function defaultTableProps() {
  return {
    columns: () => [] as TableColumn[],
    data: () => [] as TableRecord[],
    rowKey: 'id' as string | TableRowKeyGetter,
    variant: 'default' as TableVariant,
    size: 'default' as TableSize,
    striped: false,
    hoverable: true,
    stickyHeader: false,
    block: true,
    loading: false,
    skeletonRows: 5,
    disabled: false,
    emptyTitle: '暂无数据',
    emptyDescription: '',
    emptyPreset: 'default' as EmptyPreset,
    selectable: false,
    selectedKeys: undefined,
    defaultSelectedKeys: () => [] as TableRowKey[],
    getCheckboxProps: undefined as TableGetCheckboxProps | undefined,
    selectAllAriaLabel: '全选',
    selectRowAriaLabel: '选择第 {index} 行',
    pagination: false,
    currentPage: undefined as number | undefined,
    defaultCurrentPage: 1,
    pageSize: undefined as number | undefined,
    defaultPageSize: 10,
    total: undefined as number | undefined,
    sortKey: undefined as string | null | undefined,
    defaultSortKey: null as string | null,
    sortOrder: undefined as TableSortOrder | null | undefined,
    defaultSortOrder: 'ascending' as TableSortOrder,
    remote: false,
    caption: '',
    showCaption: false,
    ariaLabel: '数据表格',
    maxHeight: undefined as number | string | undefined,
    minWidth: undefined as number | string | undefined,
    stack: false,
    stackBreakpoint: '36em',
    sortAriaDescription: '可排序',
    actionsAriaLabel: '行操作',
  } satisfies InferVueDefaults<TableProps>;
}

/** 数据表格事件 */
export interface TableEmits {
  (event: 'update:selectedKeys', keys: TableRowKey[]): void;
  (event: 'selection-change', keys: TableRowKey[], rows: TableRecord[]): void;
  (event: 'update:currentPage', page: number): void;
  (event: 'update:pageSize', size: number): void;
  (event: 'page-change', currentPage: number, pageSize: number): void;
  (event: 'update:sortKey', key: string | null): void;
  (event: 'update:sortOrder', order: TableSortOrder | null): void;
  (
    event: 'sort-change',
    payload: { key: string | null; order: TableSortOrder | null },
  ): void;
  (event: 'row-click', row: TableRecord, index: number, nativeEvent: MouseEvent): void;
  (event: 'action-command', payload: TableActionCommandPayload): void;
}

/** 数据表格插槽 */
export interface TableSlots {
  /** 自定义 `<caption>` 内容 */
  caption?(): any;

  /** 自定义空状态 */
  empty?(props: TableEmptySlotScope): any;

  /** 自定义加载骨架 */
  skeleton?(): any;

  /** 表头单元格；也支持按列 `#header-{key}` */
  header?(props: TableHeaderSlotScope): any;

  /** 单元格；也支持按列 `#cell-{key}` */
  cell?(props: TableCellSlotScope): any;

  /** 行操作菜单触发器内容 */
  actionsTrigger?(props: TableCellSlotScope): any;

  /** 底部扩展区域（位于分页器之前） */
  footer?(): any;

  /** 按列名动态插槽（`header-{key}` / `cell-{key}`） */
  [name: string]: ((...args: any[]) => any) | undefined;
}

/** 数据表格对外暴露方法 */
export interface TableExpose {
  /** 获取根节点 DOM */
  el: () => HTMLElement | undefined;

  /** 获取当前选中行 key 列表 */
  getSelectedKeys: () => TableRowKey[];

  /** 清空选中 */
  clearSelection: () => void;

  /** 选中全部可选行（当前页） */
  selectAll: () => void;

  /** 切换指定行选中状态 */
  toggleRowSelection: (rowKey: TableRowKey, selected?: boolean) => void;

  /** 滚动区域 DOM */
  scrollEl: () => HTMLElement | undefined;
}

export type { DropdownOption, DropdownOptionItem };

export type TableInstance = InstanceType<typeof PlTable>;

export type TableScrollStyle = CSSProperties;
