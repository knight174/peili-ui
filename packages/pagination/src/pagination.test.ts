import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import PlPagination from './pagination.vue';

describe('PlPagination', () => {
  it('renders semantic nav landmark, page buttons, and aria-current="page"', () => {
    const wrapper = mount(PlPagination, {
      props: { total: 50, pageSize: 10, defaultCurrentPage: 2 },
    });

    const nav = wrapper.find('nav.pl-pagination');
    expect(nav.exists()).toBe(true);
    expect(nav.attributes('aria-label')).toBe('分页');

    const pages = wrapper.findAll('.pl-pagination__page');
    expect(pages).toHaveLength(5);
    expect(pages[1].attributes('aria-current')).toBe('page');
    expect(pages[0].attributes('aria-current')).toBeUndefined();
  });

  it('switches pages via page button, prev/next, and emits change + current-change', async () => {
    const wrapper = mount(PlPagination, {
      props: { total: 50, pageSize: 10, defaultCurrentPage: 1 },
    });

    const prevBtn = wrapper.find('.pl-pagination__prev');
    const nextBtn = wrapper.find('.pl-pagination__next');
    expect(prevBtn.attributes('disabled')).toBeDefined();
    expect(nextBtn.attributes('disabled')).toBeUndefined();

    await nextBtn.trigger('click');
    await nextTick();
    expect(wrapper.emitted('update:currentPage')?.[0]).toEqual([2]);
    expect(wrapper.emitted('current-change')?.[0]).toEqual([2]);
    expect(wrapper.emitted('change')?.[0]).toEqual([2, 10]);
    expect(wrapper.emitted('next-click')?.[0]).toEqual([2]);

    await prevBtn.trigger('click');
    await nextTick();
    expect(wrapper.emitted('prev-click')?.[0]).toEqual([1]);
    expect(wrapper.emitted('change')?.[1]).toEqual([1, 10]);
  });

  it('collapses long page lists with quick-prev / quick-next ellipsis buttons', async () => {
    const wrapper = mount(PlPagination, {
      props: { total: 200, pageSize: 10, pagerCount: 7, defaultCurrentPage: 10 },
    });

    const jumpButtons = wrapper.findAll('.pl-pagination__quick-jump');
    expect(jumpButtons).toHaveLength(2);
    expect(jumpButtons[0].attributes('aria-label')).toBe('向前 5 页');
    expect(jumpButtons[1].attributes('aria-label')).toBe('向后 5 页');

    await jumpButtons[1].trigger('click');
    await nextTick();
    expect(wrapper.emitted('update:currentPage')?.[0]).toEqual([15]);

    await wrapper.findAll('.pl-pagination__quick-jump')[0].trigger('click');
    await nextTick();
    expect(wrapper.emitted('update:currentPage')?.[1]).toEqual([10]);
  });

  it('reuses PlSelect for page size switching and clamps current page when total pages shrink', async () => {
    const wrapper = mount(PlPagination, {
      props: {
        total: 100,
        defaultCurrentPage: 10,
        defaultPageSize: 10,
        showTotal: true,
        showSizeChanger: true,
        showQuickJumper: true,
      },
    });

    expect(wrapper.find('.pl-pagination__total').text()).toContain('共 100 条');
    expect(wrapper.find('.pl-pagination__sizes-select').exists()).toBe(true);
    expect(wrapper.find('.pl-pagination__jumper-input').exists()).toBe(true);

    // Expose setPageSize triggers clamping from page 10 -> page 2 (100 / 50 = 2)
    const vm = wrapper.vm as unknown as { setPageSize: (size: number) => void };
    vm.setPageSize(50);
    await nextTick();

    expect(wrapper.emitted('update:pageSize')?.[0]).toEqual([50]);
    expect(wrapper.emitted('size-change')?.[0]).toEqual([50]);
    expect(wrapper.emitted('update:currentPage')?.[0]).toEqual([2]);
    expect(wrapper.emitted('change')?.[0]).toEqual([2, 50]);
  });

  it('reuses PlInput for quick jumper and clamps out-of-range page numbers', async () => {
    const wrapper = mount(PlPagination, {
      props: { total: 50, pageSize: 10, showQuickJumper: true },
    });

    const input = wrapper.find('.pl-pagination__jumper-input input');
    await input.setValue('99');
    await input.trigger('keydown', { key: 'Enter' });
    await nextTick();

    expect(wrapper.emitted('update:currentPage')?.[0]).toEqual([5]);
    expect(wrapper.emitted('change')?.[0]).toEqual([5, 10]);
  });

  it('supports simple mode, hideOnSinglePage, disabled, and loading states', async () => {
    const hiddenWrapper = mount(PlPagination, {
      props: { total: 5, pageSize: 10, hideOnSinglePage: true },
    });
    expect(hiddenWrapper.find('nav.pl-pagination').exists()).toBe(false);

    const simpleWrapper = mount(PlPagination, {
      props: { total: 50, pageSize: 10, simple: true, loading: true, align: 'end', block: true },
    });
    const nav = simpleWrapper.find('nav.pl-pagination');
    expect(nav.classes()).toContain('pl-pagination--simple');
    expect(nav.classes()).toContain('pl-pagination--align-end');
    expect(nav.classes()).toContain('pl-pagination--block');
    expect(nav.attributes('aria-busy')).toBe('true');
    expect(simpleWrapper.find('.pl-pagination__loading').exists()).toBe(true);

    // Loading blocks next click
    await simpleWrapper.find('.pl-pagination__next').trigger('click');
    expect(simpleWrapper.emitted('change')).toBeUndefined();
  });

  it('emits update:currentPage when controlled page becomes out of range', async () => {
    const wrapper = mount(PlPagination, {
      props: { total: 100, pageSize: 10, currentPage: 10 },
    });

    await wrapper.setProps({ total: 25 });
    await nextTick();

    expect(wrapper.emitted('update:currentPage')?.[0]).toEqual([3]);
    expect(wrapper.emitted('current-change')?.[0]).toEqual([3]);
    expect(wrapper.emitted('change')?.[0]).toEqual([3, 10]);
  });

  it('does not auto-correct page while loading or when total is temporarily 0', async () => {
    const loadingWrapper = mount(PlPagination, {
      props: { total: 100, pageSize: 10, currentPage: 5, loading: true },
    });
    await loadingWrapper.setProps({ total: 20 });
    await nextTick();
    expect(loadingWrapper.emitted('update:currentPage')).toBeUndefined();

    const emptyWrapper = mount(PlPagination, {
      props: { total: 100, pageSize: 10, currentPage: 5 },
    });
    await emptyWrapper.setProps({ total: 0 });
    await nextTick();
    expect(emptyWrapper.emitted('update:currentPage')).toBeUndefined();

    const disabledWrapper = mount(PlPagination, {
      props: { total: 100, pageSize: 10, currentPage: 10, autoCorrectPage: false },
    });
    await disabledWrapper.setProps({ total: 25 });
    await nextTick();
    expect(disabledWrapper.emitted('update:currentPage')).toBeUndefined();
  });

  it('auto-corrects out-of-range page after loading ends', async () => {
    const wrapper = mount(PlPagination, {
      props: { total: 100, pageSize: 10, currentPage: 10, loading: true },
    });

    await wrapper.setProps({ total: 25 });
    await nextTick();
    expect(wrapper.emitted('update:currentPage')).toBeUndefined();

    await wrapper.setProps({ loading: false });
    await nextTick();

    expect(wrapper.emitted('update:currentPage')?.[0]).toEqual([3]);
    expect(wrapper.emitted('current-change')?.[0]).toEqual([3]);
    expect(wrapper.emitted('change')?.[0]).toEqual([3, 10]);
  });

  it('replaces single-page ellipsis with the actual page number', () => {
    // 8 pages with pagerCount=7 near the start: 1 2 3 4 5 6 7 8 (no ellipsis for the single gap)
    const wrapper = mount(PlPagination, {
      props: { total: 80, pageSize: 10, pagerCount: 7, defaultCurrentPage: 1 },
    });

    expect(wrapper.findAll('.pl-pagination__quick-jump')).toHaveLength(0);
    const pages = wrapper.findAll('.pl-pagination__page').map((btn) => btn.text());
    expect(pages).toEqual(['1', '2', '3', '4', '5', '6', '7', '8']);
  });

  it('allows overriding hardcoded labels via text props', () => {
    const wrapper = mount(PlPagination, {
      props: {
        total: 50,
        pageSize: 10,
        showTotal: true,
        showQuickJumper: true,
        totalText: 'Total {total}',
        jumperPrefix: 'Go',
        jumperSuffix: '',
        prevAriaLabel: 'Previous',
      },
    });

    expect(wrapper.find('.pl-pagination__total').text()).toBe('Total 50');
    expect(wrapper.find('.pl-pagination__jumper-text').text()).toBe('Go');
    expect(wrapper.find('.pl-pagination__prev').attributes('aria-label')).toBe('Previous');
  });
});
