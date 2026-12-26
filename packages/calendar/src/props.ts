/** @module Calendar */
import { InferVueDefaults } from '@peili-ui/shared';
import type { PopupPlacement } from '@peili-ui/popup';
import type PlCalendar from './calendar.vue';
import type { CalendarDateParts } from './date';

export type CalendarVariant = 'outline' | 'filled' | 'ghost';

export type CalendarSize = 'xs' | 'small' | 'default' | 'large';

export type CalendarStatus = 'default' | 'error' | 'warning' | 'success';

/** 绑定值：ISO 日期字符串 `YYYY-MM-DD`；空值为 `null` */
export type CalendarValue = string | null;

/** 可传入的日期：ISO 字符串，或按本地年月日解析的 `Date` */
export type CalendarDateInput = string | Date;

/** 自定义禁用日期；参数为 ISO 日期字符串 */
export type CalendarDisabledDate = (iso: string, date: CalendarDateParts) => boolean;

export type CalendarFirstDayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** 日历组件的属性 */
export interface CalendarProps {
  /**
   * 选中日期，支持 v-model；推荐使用 `YYYY-MM-DD`，也可传入 `Date`（按本地年月日解析）
   * @default null
   */
  modelValue?: CalendarValue | Date;

  /**
   * 非受控模式下的初始值
   * @default null
   */
  defaultValue?: CalendarValue | Date;

  /**
   * 是否以行内面板展示；为 `false` 时作为日期选择器（Input 触发 + Popup 面板）
   * @default true
   */
  inline?: boolean;

  /**
   * 外观变体：选择器模式作用于触发器；行内模式作用于面板边框与底色
   * @default 'outline'
   */
  variant?: CalendarVariant;

  /**
   * 尺寸（与 PlButton / PlInput 高度对齐）
   * @default 'default'
   */
  size?: CalendarSize;

  /**
   * 校验状态；为 `'error'` 时自动同步 `aria-invalid="true"`
   * @default 'default'
   */
  status?: CalendarStatus;

  /**
   * 日期选择器占位文本（仅选择器模式）
   * @default '请选择日期'
   */
  placeholder?: string;

  /**
   * 是否禁用
   * @default false
   */
  disabled?: boolean;

  /**
   * 是否只读（保持焦点，阻止选择与清空）
   * @default false
   */
  readonly?: boolean;

  /**
   * 是否处于加载中状态（展示加载指示器并设置 `aria-busy="true"`，阻止选择与展开）
   * @default false
   */
  loading?: boolean;

  /**
   * 是否可清空（选择器模式在触发器上展示清空按钮；行内模式在页脚展示清空）
   * @default false
   */
  clearable?: boolean;

  /**
   * 清空按钮的无障碍名称（`aria-label`）
   * @default '清空日期'
   */
  clearLabel?: string;

  /**
   * 选择器模式下是否允许手动输入 `YYYY-MM-DD`（仅选择器模式）
   * @default false
   */
  editable?: boolean;

  /**
   * 可选最小日期（含），支持 ISO 字符串或 `Date`
   */
  min?: CalendarDateInput;

  /**
   * 可选最大日期（含），支持 ISO 字符串或 `Date`
   */
  max?: CalendarDateInput;

  /**
   * 自定义禁用日期
   */
  disabledDate?: CalendarDisabledDate;

  /**
   * 一周起始日，`0` 为周日，`1` 为周一
   * @default 1
   */
  firstDayOfWeek?: CalendarFirstDayOfWeek;

  /**
   * 用于星期、月份与完整日期文案的 BCP 47 语言标记
   * @default 'zh-CN'
   */
  locale?: string;

  /**
   * 是否展示「今天」快捷按钮
   * @default true
   */
  showToday?: boolean;

  /**
   * 年份下拉可选范围 `[起始年, 结束年]`；未设置时取 `min`/`max` 年份，否则为当前年前后 20 年
   */
  yearRange?: [number, number];

  /**
   * 面板初始展示的年月；未设置时跟随选中值或今天
   */
  defaultPanelDate?: CalendarDateInput;

  /**
   * 是否占满父容器宽度；未设置时选择器模式为 `true`，行内模式为 `false`
   */
  block?: boolean;

  /**
   * 原生表单字段名，设置后同步渲染隐藏域以参与表单提交
   */
  name?: string;

  /**
   * 日期面板是否传送到 body（仅选择器模式）
   * @default true
   */
  teleported?: boolean;

  /**
   * 日期面板弹出位置（仅选择器模式）
   * @default 'bottom-start'
   */
  placement?: PopupPlacement;

  /**
   * 面板无障碍标签（`aria-label`）
   * @default '日历'
   */
  ariaLabel?: string;

  /**
   * 年份下拉的无障碍标签；未设置时随 `locale` 使用「选择年份」或 `Select year`
   */
  yearSelectLabel?: string;

  /**
   * 月份下拉的无障碍标签；未设置时随 `locale` 使用「选择月份」或 `Select month`
   */
  monthSelectLabel?: string;

  /**
   * 上个月按钮的无障碍名称
   * @default '上个月'
   */
  prevMonthLabel?: string;

  /**
   * 下个月按钮的无障碍名称
   * @default '下个月'
   */
  nextMonthLabel?: string;

  /**
   * 「今天」按钮文案
   * @default '今天'
   */
  todayText?: string;
}

/** @hidden */
export function defaultCalendarProps() {
  return {
    inline: true,
    variant: 'outline' as CalendarVariant,
    size: undefined as CalendarSize | undefined,
    status: undefined as CalendarStatus | undefined,
    placeholder: '请选择日期',
    disabled: undefined as boolean | undefined,
    readonly: undefined as boolean | undefined,
    loading: false,
    clearable: false,
    clearLabel: '清空日期',
    editable: false,
    disabledDate: undefined as CalendarDisabledDate | undefined,
    firstDayOfWeek: 1 as CalendarFirstDayOfWeek,
    locale: 'zh-CN',
    showToday: true,
    block: undefined as boolean | undefined,
    name: undefined as string | undefined,
    teleported: true,
    placement: 'bottom-start' as PopupPlacement,
    ariaLabel: '日历',
    prevMonthLabel: '上个月',
    nextMonthLabel: '下个月',
    todayText: '今天',
  } satisfies InferVueDefaults<CalendarProps>;
}

/** 日历组件的事件 */
export interface CalendarEmits {
  /** 选中值变化时触发（用于 v-model）；始终回传 `YYYY-MM-DD` 或 `null` */
  (event: 'update:modelValue', val: string | null): void;

  /** 选中值变化时触发 */
  (event: 'change', val: string | null): void;

  /** 面板展示的年月变化时触发 */
  (event: 'panel-change', payload: { year: number; month: number }): void;

  /** 选择器面板显示状态变化时触发 */
  (event: 'visible-change', visible: boolean): void;

  /** 点击清空时触发 */
  (event: 'clear'): void;

  /** 触发器获得焦点时触发 */
  (event: 'focus', e: FocusEvent): void;

  /** 触发器失去焦点时触发 */
  (event: 'blur', e: FocusEvent): void;
}

/** 日期单元格插槽参数 */
export interface CalendarDateSlotProps {
  date: CalendarDateParts;
  iso: string;
  inCurrentMonth: boolean;
  selected: boolean;
  today: boolean;
  disabled: boolean;
}

/** 日历组件的插槽信息 */
export interface CalendarSlots {
  /** 自定义日期单元格内容 */
  date?(props: CalendarDateSlotProps): any;

  /** 自定义面板头部（默认含上月、年月选择与下月） */
  header?(props: { year: number; month: number }): any;

  /** 面板底部内容 */
  footer?(): any;

  /** 选择器触发器前置内容（仅选择器模式） */
  prefix?(): any;

  /** 选择器触发器后置内容（仅选择器模式） */
  suffix?(): any;

  /** 自定义加载中指示器 */
  loading?(): any;

  /** 自定义选择器触发器（仅选择器模式） */
  trigger?(props: {
    value: string | null;
    display: string;
    visible: boolean;
    disabled: boolean;
    open: () => void;
    close: () => void;
    clear: () => void;
  }): any;
}

/** 日历组件对外暴露的方法 */
export interface CalendarExpose {
  /** 打开日期面板（选择器模式） */
  open: () => void;

  /** 关闭日期面板（选择器模式） */
  close: () => void;

  /** 清空选中日期 */
  clear: () => void;

  /** 聚焦触发器或当前日期单元格 */
  focus: () => void;

  /** 使触发器失焦 */
  blur: () => void;

  /** 切换到上个月 */
  prevMonth: () => void;

  /** 切换到下个月 */
  nextMonth: () => void;

  /** 选中今天；今天不可选、禁用、只读或加载中时忽略 */
  goToday: () => void;
}

export type CalendarInstance = InstanceType<typeof PlCalendar>;
