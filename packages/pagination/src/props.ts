/** @module Pagination */
import { InferVueDefaults } from '@peili-ui/shared';
import type PlPagination from './pagination.vue';

export type PaginationVariant = 'default' | 'outline' | 'filled' | 'ghost';

export type PaginationSize = 'xs' | 'small' | 'default' | 'large';

export type PaginationAlign = 'start' | 'center' | 'end';

export type PaginationLayoutPart =
  | 'total'
  | 'sizes'
  | 'prev'
  | 'pager'
  | 'next'
  | 'jumper'
  | 'slot';

/** 分页器组件的属性 */
export interface PaginationProps {
  /**
   * 当前页码（从 1 开始），支持 `v-model:current-page` 双向绑定
   */
  currentPage?: number;

  /**
   * 非受控模式下的默认当前页码
   * @default 1
   */
  defaultCurrentPage?: number;

  /**
   * 每页显示条目数，支持 `v-model:page-size` 双向绑定
   */
  pageSize?: number;

  /**
   * 非受控模式下的默认每页显示条目数
   * @default 10
   */
  defaultPageSize?: number;

  /**
   * 数据总条目数
   * @default 0
   */
  total?: number;

  /**
   * 直接指定总页数（设置后优先于 `Math.ceil(total / pageSize)`）
   */
  pageCount?: number;

  /**
   * 每页条数选择器可选项列表
   * @default [10, 20, 50, 100]
   */
  pageSizes?: number[];

  /**
   * 最大同时展示的页码按钮数量（超过后会折叠显示省略跳转按钮；建议为 5~21 之间的奇数）
   * @default 7
   */
  pagerCount?: number;

  /**
   * 组件外观变体（同步映射至内部复用的 `PlButton`、`PlSelect` 与 `PlInput`）
   * @default 'default'
   */
  variant?: PaginationVariant;

  /**
   * 组件尺寸（同步传递至内部 `PlButton`、`PlSelect` 与 `PlInput` 以保持像素级等高）
   * @default 'default'
   */
  size?: PaginationSize;

  /**
   * 水平对齐方式（配合表格场景常用 `'end'`）
   * @default 'start'
   */
  align?: PaginationAlign;

  /**
   * 自定义布局顺序，支持逗号分隔字符串（如 `'total, sizes, prev, pager, next, jumper'`）或数组。未指定时由快捷开关组合生成
   */
  layout?: string | PaginationLayoutPart[];

  /**
   * 快捷开关：是否展示总条数文本（未显式传入 `layout` 时生效）
   * @default false
   */
  showTotal?: boolean;

  /**
   * 快捷开关：是否展示每页条数选择器（未显式传入 `layout` 时生效）
   * @default false
   */
  showSizeChanger?: boolean;

  /**
   * 快捷开关：是否展示快速跳页输入框（未显式传入 `layout` 时生效）
   * @default false
   */
  showQuickJumper?: boolean;

  /**
   * 是否启用简洁分页模式（`当前页 / 总页数`，适合窄屏或紧凑表格）
   * @default false
   */
  simple?: boolean;

  /**
   * 只有一页时是否隐藏分页器
   * @default false
   */
  hideOnSinglePage?: boolean;

  /**
   * 是否占满父容器宽度
   * @default false
   */
  block?: boolean;

  /**
   * 是否禁用分页器
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否处于加载中状态（设置 `aria-busy="true"` 并阻止翻页与切换每页条数）
   * @default false
   */
  loading?: boolean;

  /**
   * 当总页数变少导致当前页越界时，是否自动修正并同步 `update:currentPage`。
   * `loading` 为 true，或 `total === 0`（且未显式设置 `pageCount`）时始终跳过，避免列表刷新时被打回第 1 页。
   * @default true
   */
  autoCorrectPage?: boolean;

  /**
   * 上一页按钮文本（不传时展示左箭头图标）
   */
  prevText?: string;

  /**
   * 下一页按钮文本（不传时展示右箭头图标）
   */
  nextText?: string;

  /**
   * `<nav>` 导航地标的无障碍名称（`aria-label`）
   * @default '分页'
   */
  ariaLabel?: string;

  /**
   * 每页条数单位文案
   * @default '条/页'
   */
  pageSizeUnit?: string;

  /**
   * 上一页按钮的 `aria-label`
   * @default '上一页'
   */
  prevAriaLabel?: string;

  /**
   * 下一页按钮的 `aria-label`
   * @default '下一页'
   */
  nextAriaLabel?: string;

  /**
   * 页码按钮的 `aria-label` 模板，可用 `{page}` 占位
   * @default '第 {page} 页'
   */
  pageAriaLabel?: string;

  /**
   * 简洁模式下当前页输入框的 `aria-label`
   * @default '当前页码'
   */
  currentPageAriaLabel?: string;

  /**
   * 总条数文案模板，可用 `{total}` 占位（也可通过 `#total` 插槽完全自定义）
   * @default '共 {total} 条'
   */
  totalText?: string;

  /**
   * 每页条数选择器的 `aria-label`
   * @default '每页条数'
   */
  sizesAriaLabel?: string;

  /**
   * 快速跳页输入框前置文案
   * @default '跳至'
   */
  jumperPrefix?: string;

  /**
   * 快速跳页输入框后置文案
   * @default '页'
   */
  jumperSuffix?: string;

  /**
   * 快速跳页输入框的 `aria-label`
   * @default '跳转页码'
   */
  jumperAriaLabel?: string;

  /**
   * 向前快跳省略按钮的 `aria-label` 模板，可用 `{step}` 占位
   * @default '向前 {step} 页'
   */
  quickPrevAriaLabel?: string;

  /**
   * 向后快跳省略按钮的 `aria-label` 模板，可用 `{step}` 占位
   * @default '向后 {step} 页'
   */
  quickNextAriaLabel?: string;
}

/** @hidden */
export function defaultPaginationProps() {
  return {
    currentPage: undefined as number | undefined,
    defaultCurrentPage: 1,
    pageSize: undefined as number | undefined,
    defaultPageSize: 10,
    total: 0,
    pageCount: undefined as number | undefined,
    pageSizes: () => [10, 20, 50, 100],
    pagerCount: 7,
    variant: 'default' as PaginationVariant,
    size: 'default' as PaginationSize,
    align: 'start' as PaginationAlign,
    showTotal: false,
    showSizeChanger: false,
    showQuickJumper: false,
    simple: false,
    hideOnSinglePage: false,
    block: false,
    disabled: false,
    loading: false,
    autoCorrectPage: true,
    prevText: undefined as string | undefined,
    nextText: undefined as string | undefined,
    ariaLabel: '分页',
    pageSizeUnit: '条/页',
    prevAriaLabel: '上一页',
    nextAriaLabel: '下一页',
    pageAriaLabel: '第 {page} 页',
    currentPageAriaLabel: '当前页码',
    totalText: '共 {total} 条',
    sizesAriaLabel: '每页条数',
    jumperPrefix: '跳至',
    jumperSuffix: '页',
    jumperAriaLabel: '跳转页码',
    quickPrevAriaLabel: '向前 {step} 页',
    quickNextAriaLabel: '向后 {step} 页',
  } satisfies InferVueDefaults<PaginationProps>;
}

/** 分页器组件的事件 */
export interface PaginationEmits {
  /** 当前页码变化时触发（用于 `v-model:current-page`） */
  (event: 'update:currentPage', page: number): void;

  /** 每页条数变化时触发（用于 `v-model:page-size`） */
  (event: 'update:pageSize', size: number): void;

  /** 页码或每页条数任一变化时统一触发（便于表格直接监听） */
  (event: 'change', currentPage: number, pageSize: number): void;

  /** 当前页码变化时触发 */
  (event: 'current-change', page: number): void;

  /** 每页条数变化时触发 */
  (event: 'size-change', size: number): void;

  /** 点击上一页按钮时触发 */
  (event: 'prev-click', page: number): void;

  /** 点击下一页按钮时触发 */
  (event: 'next-click', page: number): void;
}

/** 分页器组件的插槽信息 */
export interface PaginationSlots {
  /** 自定义附加内容（在 `layout` 包含 `'slot'` 或未指定 `layout` 时渲染） */
  default?(): any;

  /** 自定义总数展示区域 */
  total?(props: { total: number; range: [number, number]; pageCount: number }): any;

  /** 自定义上一页按钮内容 */
  prev?(): any;

  /** 自定义下一页按钮内容 */
  next?(): any;
}

/** 分页器组件对外暴露的方法 */
export interface PaginationExpose {
  /** 跳转到指定页码（自动限制在有效范围内） */
  goTo: (page: number) => void;

  /** 跳转到上一页 */
  prev: () => void;

  /** 跳转到下一页 */
  next: () => void;

  /** 修改每页条数并自动修正当前页码 */
  setPageSize: (size: number) => void;

  /** 获取根节点 `<nav>` DOM 元素 */
  el: () => HTMLElement | undefined;
}

export type PaginationInstance = InstanceType<typeof PlPagination>;
