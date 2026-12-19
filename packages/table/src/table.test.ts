/* eslint-disable vue/one-component-per-file, max-classes-per-file */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, nextTick, ref } from 'vue';
import { mount } from '@vue/test-utils';
import PlTable from './table.vue';
import PlTableEllipsis from './table-ellipsis.vue';
import type { TableColumn, TableRecord, TableRowKey, TableSortOrder } from './props';

const baseColumns: TableColumn[] = [
  { key: 'name', title: '姓名', dataIndex: 'name', sortable: true },
  { key: 'role', title: '角色', dataIndex: 'role' },
  { key: 'score', title: '分数', dataIndex: 'score', sortable: true, sortType: 'number' },
];

const baseData: TableRecord[] = [
  { id: 1, name: '艾拉', role: '设计', score: 92 },
  { id: 2, name: '博文', role: '前端', score: 88 },
  { id: 3, name: '楚楚', role: '产品', score: 95 },
];

afterEach(() => {
  vi.restoreAllMocks();
});

describe('PlTable', () => {
  it('renders semantic table with caption region naming and without stray data-value', () => {
    const wrapper = mount(PlTable, {
      props: {
        columns: baseColumns,
        data: baseData,
        caption: '成员名册',
        showCaption: true,
      },
    });

    expect(wrapper.classes()).toContain('pl-table');
    expect(wrapper.find('table').exists()).toBe(true);
    expect(wrapper.find('caption').text()).toBe('成员名册');
    const region = wrapper.find('.pl-table__scroll');
    expect(region.attributes('role')).toBe('region');
    expect(region.attributes('tabindex')).toBe('0');
    expect(region.attributes('aria-labelledby')).toBe(wrapper.find('caption').attributes('id'));
    expect(wrapper.findAll('tbody .pl-table__tr')).toHaveLength(3);
    expect(wrapper.find('tbody td').attributes('data-value')).toBeUndefined();
  });

  it('supports multi-instance without id collision', () => {
    const Host = defineComponent({
      components: { PlTable },
      setup() {
        return { columns: baseColumns, data: baseData };
      },
      template: `
        <div>
          <PlTable :columns="columns" :data="data" caption="表一" />
          <PlTable :columns="columns" :data="data" caption="表二" />
        </div>
      `,
    });

    const wrapper = mount(Host);
    const captions = wrapper.findAll('caption');
    expect(captions).toHaveLength(2);
    expect(captions[0].attributes('id')).not.toBe(captions[1].attributes('id'));
  });

  it('sorts locally with aria-sort and configurable sortAriaDescription', async () => {
    const wrapper = mount(PlTable, {
      props: {
        columns: baseColumns,
        data: baseData,
      },
    });

    const scoreHeader = wrapper.findAll('th').find((th) => th.text().includes('分数'));
    expect(scoreHeader).toBeTruthy();
    const sortBtn = scoreHeader!.find('button.pl-table__sort-btn');
    expect(sortBtn.attributes('aria-description')).toBe('可排序');

    await sortBtn.trigger('click');
    await nextTick();
    expect(scoreHeader!.attributes('aria-sort')).toBe('ascending');
    expect(wrapper.findAll('tbody .pl-table__tr td:nth-child(3)').map((td) => td.text())).toEqual([
      '88',
      '92',
      '95',
    ]);

    await sortBtn.trigger('click');
    await nextTick();
    expect(scoreHeader!.attributes('aria-sort')).toBe('descending');
    expect(wrapper.findAll('tbody .pl-table__tr td:nth-child(3)').map((td) => td.text())).toEqual([
      '95',
      '92',
      '88',
    ]);

    await sortBtn.trigger('click');
    await nextTick();
    expect(scoreHeader!.attributes('aria-sort')).toBeUndefined();

    await wrapper.setProps({ sortAriaDescription: '点击切换排序' });
    expect(sortBtn.attributes('aria-description')).toBe('点击切换排序');
  });

  it('handles null/undefined/NaN/invalid dates and custom sorter reliably', async () => {
    const columns: TableColumn[] = [
      { key: 'score', title: '分数', sortable: true, sortType: 'number' },
      { key: 'joinedAt', title: '加入日期', sortable: true, sortType: 'date' },
      { key: 'label', title: '标签', sortable: true, sortType: 'string' },
      {
        key: 'priority',
        title: '自定义',
        sortable: true,
        sorter: (a, b) => Number(a.rank) - Number(b.rank),
      },
    ];
    const data: TableRecord[] = [
      { id: 1, score: null, joinedAt: 'not-a-date', label: '', priority: 'P2', rank: 2 },
      { id: 2, score: -5, joinedAt: '2025-02-01', label: 'item10', priority: 'P1', rank: 1 },
      { id: 3, score: Number.NaN, joinedAt: undefined, label: 'item2', priority: 'P3', rank: 3 },
      { id: 4, score: 10, joinedAt: '2024-12-15', label: null, priority: 'P0', rank: 0 },
    ];

    const wrapper = mount(PlTable, { props: { columns, data } });

    // Number ascending: -5, 10, then nulls/NaN at end
    const scoreBtn = wrapper.findAll('th')[0].find('button');
    await scoreBtn.trigger('click');
    await nextTick();
    expect(wrapper.findAll('tbody tr td:nth-child(1)').map((td) => td.text())).toEqual([
      '-5',
      '10',
      '',
      'NaN',
    ]);

    // Number descending: 10, -5, nulls/NaN STILL at end
    await scoreBtn.trigger('click');
    await nextTick();
    expect(wrapper.findAll('tbody tr td:nth-child(1)').map((td) => td.text())).toEqual([
      '10',
      '-5',
      '',
      'NaN',
    ]);

    // Date ascending: valid dates sorted, invalid/undefined at end
    const dateBtn = wrapper.findAll('th')[1].find('button');
    await dateBtn.trigger('click');
    await nextTick();
    expect(wrapper.findAll('tbody tr td:nth-child(2)').map((td) => td.text())).toEqual([
      '2024-12-15',
      '2025-02-01',
      'not-a-date',
      '',
    ]);

    // String natural numeric sort (item2 before item10), empties at end
    const labelBtn = wrapper.findAll('th')[2].find('button');
    await labelBtn.trigger('click');
    await nextTick();
    expect(wrapper.findAll('tbody tr td:nth-child(3)').map((td) => td.text())).toEqual([
      'item2',
      'item10',
      '',
      '',
    ]);

    // Custom sorter ascending & descending
    const customBtn = wrapper.findAll('th')[3].find('button');
    await customBtn.trigger('click');
    await nextTick();
    expect(wrapper.findAll('tbody tr td:nth-child(4)').map((td) => td.text())).toEqual([
      'P0',
      'P1',
      'P2',
      'P3',
    ]);

    await customBtn.trigger('click');
    await nextTick();
    expect(wrapper.findAll('tbody tr td:nth-child(4)').map((td) => td.text())).toEqual([
      'P3',
      'P2',
      'P1',
      'P0',
    ]);
  });

  it('keeps stable source-index rowKey across pages and matches selection-change rows', async () => {
    const selections: Array<{ keys: TableRowKey[]; names: unknown[] }> = [];
    // Data intentionally has NO `id` field so rowKey falls back to source index
    const rows: TableRecord[] = Array.from({ length: 15 }, (_, i) => ({
      name: `条目${i + 1}`,
      role: '成员',
      score: i + 1,
    }));

    const wrapper = mount(PlTable, {
      props: {
        columns: baseColumns,
        data: rows,
        selectable: true,
        pagination: true,
        defaultPageSize: 10,
        onSelectionChange: (keys: TableRowKey[], selectedRows: TableRecord[]) => {
          selections.push({ keys, names: selectedRows.map((r) => r.name) });
        },
      },
    });

    // Select first row on page 1 (sourceIndex = 0, 条目1)
    await wrapper.findAll('tbody .pl-checkbox__box')[0].trigger('click');
    await nextTick();
    expect(selections.at(-1)).toEqual({ keys: [0], names: ['条目1'] });

    // Navigate to page 2: first row on page 2 has sourceIndex = 10 (条目11), NOT 0!
    await wrapper.find('.pl-pagination__next').trigger('click');
    await nextTick();
    expect(wrapper.findAll('tbody .pl-table__tr')[0].classes()).not.toContain('pl-table__tr--selected');

    await wrapper.findAll('tbody .pl-checkbox__box')[0].trigger('click');
    await nextTick();
    expect(selections.at(-1)).toEqual({ keys: [0, 10], names: ['条目1', '条目11'] });
  });

  it('supports row selection, getCheckboxProps disabled rows, and indeterminate calculation', async () => {
    const selected = ref<TableRowKey[]>([]);
    const Host = defineComponent({
      components: { PlTable },
      setup() {
        return {
          columns: baseColumns,
          data: baseData,
          selected,
          getCheckboxProps: (row: TableRecord) => ({
            disabled: row.id === 2,
            ariaLabel: `选择 ${String(row.name)}`,
          }),
        };
      },
      template: `
        <PlTable
          v-model:selected-keys="selected"
          selectable
          :get-checkbox-props="getCheckboxProps"
          :columns="columns"
          :data="data"
        />
      `,
    });

    const wrapper = mount(Host);
    const rowChecks = wrapper.findAll('tbody .pl-checkbox');
    expect(rowChecks).toHaveLength(3);
    expect(rowChecks[1].classes()).toContain('pl-checkbox--disabled');
    expect(rowChecks[0].find('input').attributes('aria-label')).toBe('选择 艾拉');

    // Select row 1 -> indeterminate
    await rowChecks[0].find('.pl-checkbox__box').trigger('click');
    await nextTick();
    expect(selected.value).toEqual([1]);
    expect(wrapper.find('thead .pl-checkbox').classes()).toContain('pl-checkbox--indeterminate');

    // Select-all skips disabled row 2, selects only 1 & 3, and marks header checked
    await wrapper.find('thead .pl-checkbox__box').trigger('click');
    await nextTick();
    expect(selected.value).toEqual([1, 3]);
    expect(wrapper.find('thead .pl-checkbox').classes()).toContain('pl-checkbox--checked');

    // Clicking disabled row 2 does nothing
    await rowChecks[1].find('.pl-checkbox__box').trigger('click');
    await nextTick();
    expect(selected.value).toEqual([1, 3]);
  });

  it('respects remote mode (no local sort/slice) and auto-clamps currentPage on local shrink', async () => {
    const remoteWrapper = mount(PlTable, {
      props: {
        columns: baseColumns,
        data: baseData,
        remote: true,
        pagination: true,
        total: 50,
        defaultPageSize: 2,
      },
    });

    // Remote renders all provided rows without slicing
    expect(remoteWrapper.findAll('tbody .pl-table__tr')).toHaveLength(3);
    // Remote sort emits event without mutating DOM order
    await remoteWrapper.findAll('th')[2].find('button').trigger('click');
    await nextTick();
    expect(remoteWrapper.emitted('sort-change')?.[0]).toEqual([
      { key: 'score', order: 'ascending' },
    ]);
    expect(remoteWrapper.findAll('tbody tr td:nth-child(3)').map((td) => td.text())).toEqual([
      '92',
      '88',
      '95',
    ]);

    // Local pagination auto-clamps when data shrinks
    const localRows = ref<TableRecord[]>(
      Array.from({ length: 25 }, (_, i) => ({
        id: i + 1,
        name: `用户${i + 1}`,
        role: '成员',
        score: i,
      })),
    );
    const currentPage = ref(3);
    const LocalHost = defineComponent({
      components: { PlTable },
      setup() {
        return { columns: baseColumns, localRows, currentPage };
      },
      template: `
        <PlTable
          v-model:current-page="currentPage"
          :columns="columns"
          :data="localRows"
          pagination
          :default-page-size="10"
        />
      `,
    });

    const localWrapper = mount(LocalHost);
    expect(localWrapper.findAll('tbody .pl-table__tr')).toHaveLength(5);

    localRows.value = localRows.value.slice(0, 8);
    await nextTick();
    expect(currentPage.value).toBe(1);
    expect(localWrapper.findAll('tbody .pl-table__tr')).toHaveLength(8);
  });

  it('blocks interactions in disabled and loading states while setting aria-disabled', async () => {
    const onRowClick = vi.fn();
    const onSortChange = vi.fn();
    const onSelectionChange = vi.fn();

    const wrapper = mount(PlTable, {
      props: {
        columns: baseColumns,
        data: baseData,
        selectable: true,
        disabled: true,
        onRowClick,
        onSortChange,
        onSelectionChange,
      },
    });

    expect(wrapper.attributes('aria-disabled')).toBe('true');
    await wrapper.find('tbody tr').trigger('click');
    await wrapper.find('th button.pl-table__sort-btn').trigger('click');
    await wrapper.find('tbody .pl-checkbox__box').trigger('click');
    await nextTick();

    expect(onRowClick).not.toHaveBeenCalled();
    expect(onSortChange).not.toHaveBeenCalled();
    expect(onSelectionChange).not.toHaveBeenCalled();
  });

  it('emits row-click on plain cells and ignores clicks from nested interactive controls', async () => {
    const onRowClick = vi.fn();
    const columns: TableColumn[] = [
      { key: 'name', title: '姓名' },
      { key: 'ctrl', title: '控件' },
    ];
    const Host = defineComponent({
      components: { PlTable },
      setup() {
        return { columns, data: baseData, onRowClick };
      },
      template: `
        <PlTable :columns="columns" :data="data" selectable @row-click="onRowClick">
          <template #cell-ctrl>
            <button type="button" class="inner-btn">操作</button>
            <select class="inner-select"><option>A</option></select>
            <span role="switch" class="inner-switch">开</span>
          </template>
        </PlTable>
      `,
    });

    const wrapper = mount(Host);
    await wrapper.find('tbody tr td:nth-child(2)').trigger('click');
    expect(onRowClick).toHaveBeenCalledTimes(1);

    await wrapper.find('.inner-btn').trigger('click');
    await wrapper.find('.inner-select').trigger('click');
    await wrapper.find('.inner-switch').trigger('click');
    await wrapper.find('tbody .pl-checkbox__box').trigger('click');
    expect(onRowClick).toHaveBeenCalledTimes(1);
  });

  it('computes multi-column fixed offsets, sticky selection column, and scroll shadow classes', async () => {
    const columns: TableColumn[] = [
      { key: 'name', title: '姓名', width: 120, fixed: 'start' },
      { key: 'dept', title: '部门', width: 100, fixed: 'start' },
      { key: 'email', title: '邮箱', minWidth: 220 },
      { key: 'status', title: '状态', width: 90, fixed: 'end' },
      { key: 'ops', title: '操作', width: 80, fixed: 'end' },
    ];

    const wrapper = mount(PlTable, {
      props: {
        columns,
        data: baseData,
        selectable: true,
        stickyHeader: true,
        minWidth: 900,
      },
    });

    // Without ellipsis or all-explicit-width, table-layout stays auto so minWidth works
    expect(wrapper.classes()).not.toContain('pl-table--fixed-layout');

    // Selection th automatically gets fixed-start when any column is fixed: 'start'
    const ths = wrapper.findAll('thead th');
    expect(ths[0].classes()).toContain('pl-table__th--fixed-start');
    // Col 1 (name) starts after default selection width (48px)
    expect(ths[1].attributes('style')).toContain('inset-inline-start: 48px');
    // Col 2 (dept) starts at 48 + 120 = 168px and is marked last fixed start
    expect(ths[2].attributes('style')).toContain('inset-inline-start: 168px');
    expect(ths[2].classes()).toContain('pl-table__cell--fixed-start-last');
    // Col 4 (status) is first fixed end and offset by ops (80px)
    expect(ths[4].attributes('style')).toContain('inset-inline-end: 80px');
    expect(ths[4].classes()).toContain('pl-table__cell--fixed-end-first');
    // Col 5 (ops) is at inset-inline-end: 0px
    expect(ths[5].attributes('style')).toContain('inset-inline-end: 0px');

    // Simulate horizontal scroll on scroll container
    const scrollEl = wrapper.find('.pl-table__scroll').element as HTMLElement;
    Object.defineProperty(scrollEl, 'scrollWidth', { value: 900, configurable: true });
    Object.defineProperty(scrollEl, 'clientWidth', { value: 500, configurable: true });
    Object.defineProperty(scrollEl, 'scrollLeft', { value: 120, configurable: true });
    await wrapper.find('.pl-table__scroll').trigger('scroll');
    await nextTick();

    expect(wrapper.classes()).toContain('pl-table--scrolled-start');
    expect(wrapper.classes()).toContain('pl-table--scrolled-end');
  });

  it('activates stacked mode via ResizeObserver for custom stackBreakpoint and keeps sort/select bar', async () => {
    const roCallbacks: Array<() => void> = [];
    class MockResizeObserver {
      constructor(cb: () => void) {
        roCallbacks.push(cb);
      }

      observe() {}

      disconnect() {}
    }
    vi.stubGlobal('ResizeObserver', MockResizeObserver);

    const wrapper = mount(PlTable, {
      props: {
        columns: baseColumns,
        data: baseData,
        selectable: true,
        stack: true,
        stackBreakpoint: '520px',
      },
    });

    const scrollEl = wrapper.find('.pl-table__scroll').element as HTMLElement;
    Object.defineProperty(scrollEl, 'clientWidth', { value: 420, configurable: true });
    roCallbacks.forEach((cb) => cb());
    await nextTick();

    expect(wrapper.classes()).toContain('pl-table--stacked');
    const stackBar = wrapper.find('.pl-table__stack-bar');
    expect(stackBar.exists()).toBe(true);

    // Trigger sort from stacked toolbar
    const stackSortBtns = stackBar.findAll('.pl-table__stack-sort-btn');
    expect(stackSortBtns).toHaveLength(2);
    await stackSortBtns[1].trigger('click');
    await nextTick();
    expect(wrapper.findAll('tbody tr td:nth-child(4)').map((td) => td.text())).toEqual([
      '88',
      '92',
      '95',
    ]);

    // Trigger select-all from stacked toolbar
    await stackBar.find('.pl-checkbox__box').trigger('click');
    await nextTick();
    expect(wrapper.findAll('tbody .pl-table__tr--selected')).toHaveLength(3);

    // Resize wider than breakpoint disables stacked class
    Object.defineProperty(scrollEl, 'clientWidth', { value: 680, configurable: true });
    roCallbacks.forEach((cb) => cb());
    await nextTick();
    expect(wrapper.classes()).not.toContain('pl-table--stacked');
  });

  it('supports ellipsis columns, table min-width fallback, and PlTableEllipsis focusability', async () => {
    const wrapper = mount(PlTable, {
      props: {
        columns: [
          { key: 'name', title: '姓名', width: 120 },
          { key: 'email', title: '邮箱', ellipsis: true, minWidth: 180 },
        ],
        data: [{ id: 1, name: '艾拉', email: 'averylongemailaddress@company.example.com' }],
        size: 'small',
        variant: 'bordered',
        striped: true,
      },
    });

    expect(wrapper.classes()).toContain('pl-table--fixed-layout');
    // Fallback min-inline-size preserves column minWidth (120 + 180 = 300px)
    expect(wrapper.find('table').attributes('style')).toContain('min-inline-size: 300px');
    expect(wrapper.find('.pl-table__ellipsis').exists()).toBe(true);

    // Direct PlTableEllipsis test: sets tabindex="0" when overflowed via ResizeObserver
    let ellipsisRoCb: (() => void) | null = null;
    class MockEllipsisRO {
      constructor(cb: () => void) {
        ellipsisRoCb = cb;
      }

      observe() {}

      disconnect() {}
    }
    vi.stubGlobal('ResizeObserver', MockEllipsisRO);

    const ellipsis = mount(PlTableEllipsis, {
      props: { content: '这是一段超出容器宽度的超长文本' },
    });
    const spanEl = ellipsis.find('.pl-table__ellipsis').element as HTMLElement;
    Object.defineProperty(spanEl, 'scrollWidth', { value: 260, configurable: true });
    Object.defineProperty(spanEl, 'clientWidth', { value: 120, configurable: true });
    ellipsisRoCb?.();
    await nextTick();

    expect(ellipsis.find('.pl-table__ellipsis').attributes('tabindex')).toBe('0');

    // When disabled, tabindex is removed
    await ellipsis.setProps({ disabled: true });
    expect(ellipsis.find('.pl-table__ellipsis').attributes('tabindex')).toBeUndefined();
  });

  it('supports named header, cell, footer, empty, and skeleton slots', () => {
    const Host = defineComponent({
      components: { PlTable },
      setup() {
        return { columns: baseColumns, data: baseData };
      },
      template: `
        <PlTable :columns="columns" :data="data">
          <template #header-name="{ column }">
            <span class="custom-header">自定义-{{ column.title }}</span>
          </template>
          <template #cell-role="{ value }">
            <span class="custom-cell">角色:{{ value }}</span>
          </template>
          <template #footer>
            <div class="custom-footer">合计 3 人</div>
          </template>
        </PlTable>
      `,
    });

    const wrapper = mount(Host);
    expect(wrapper.find('.custom-header').text()).toBe('自定义-姓名');
    expect(wrapper.find('.custom-cell').text()).toBe('角色:设计');
    expect(wrapper.find('.custom-footer').text()).toBe('合计 3 人');

    const empty = mount(PlTable, {
      props: { columns: baseColumns, data: [], emptyTitle: '没有成员' },
    });
    expect(empty.find('.pl-empty').text()).toContain('没有成员');

    const loading = mount(PlTable, {
      props: { columns: baseColumns, data: baseData, loading: true, skeletonRows: 3 },
    });
    expect(loading.attributes('aria-busy')).toBe('true');
    expect(loading.findAll('.pl-table__tr--skeleton')).toHaveLength(3);
  });

  it('renders actions column with Dropdown and respects controlled sort/page/selection boundaries', async () => {
    const commands: Array<string | number> = [];
    const columns: TableColumn[] = [
      ...baseColumns,
      {
        key: 'actions',
        title: '操作',
        type: 'actions',
        getActions: () => [
          { label: '编辑', value: 'edit' },
          { label: '删除', value: 'delete', variant: 'destructive' },
        ],
      },
    ];

    const sortKey = ref<string | null>('score');
    const sortOrder = ref<TableSortOrder | null>('ascending');

    const wrapper = mount(PlTable, {
      attachTo: document.body,
      props: {
        columns,
        data: baseData,
        sortKey: sortKey.value,
        sortOrder: sortOrder.value,
        selectedKeys: [1],
        selectable: true,
        onActionCommand: (payload: { command: string | number }) => {
          commands.push(payload.command);
        },
      },
    });

    // Sorted ascending by score: row 0 is id=2 (88), row 1 is id=1 (92, already selected)
    // Clicking row 0 emits [1, 2] without mutating controlled selection directly
    await wrapper.findAll('tbody .pl-checkbox__box')[0].trigger('click');
    await nextTick();
    expect(wrapper.emitted('update:selectedKeys')?.[0]).toEqual([[1, 2]]);
    // Still shows only [1] because parent prop didn't update
    expect(wrapper.findAll('tbody .pl-table__tr--selected')).toHaveLength(1);

    const trigger = wrapper.find('button[aria-haspopup="menu"]');
    await trigger.trigger('click');
    await nextTick();
    const items = document.body.querySelectorAll('.pl-dropdown__item');
    expect(items.length).toBeGreaterThan(0);
    (items[0] as HTMLElement).click();
    await nextTick();
    expect(commands).toContain('edit');
    wrapper.unmount();
  });

  it('exposes selection helpers', async () => {
    const wrapper = mount(PlTable, {
      props: {
        columns: baseColumns,
        data: baseData,
        selectable: true,
      },
    });

    const exposed = wrapper.vm as unknown as {
      selectAll: () => void;
      clearSelection: () => void;
      getSelectedKeys: () => TableRowKey[];
      toggleRowSelection: (key: TableRowKey, selected?: boolean) => void;
    };

    exposed.selectAll();
    await nextTick();
    expect(exposed.getSelectedKeys()).toEqual([1, 2, 3]);

    exposed.toggleRowSelection(2, false);
    await nextTick();
    expect(exposed.getSelectedKeys()).toEqual([1, 3]);

    exposed.clearSelection();
    await nextTick();
    expect(exposed.getSelectedKeys()).toEqual([]);
  });
});
