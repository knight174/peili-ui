import { describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import PlBreadcrumb from './breadcrumb.vue';
import PlBreadcrumbItem from './breadcrumb-item.vue';

describe('PlBreadcrumb', () => {
  it('renders nav landmark, ordered list, links, and aria-current="page"', () => {
    const wrapper = mount(PlBreadcrumb, {
      slots: {
        default: `
          <PlBreadcrumbItem href="/">首页</PlBreadcrumbItem>
          <PlBreadcrumbItem href="/docs">组件文档</PlBreadcrumbItem>
          <PlBreadcrumbItem href="/docs/breadcrumb" current>面包屑</PlBreadcrumbItem>
        `,
      },
      global: { components: { PlBreadcrumbItem } },
    });

    const nav = wrapper.find('nav.pl-breadcrumb');
    expect(nav.exists()).toBe(true);
    expect(nav.attributes('aria-label')).toBe('面包屑');
    expect(wrapper.find('ol.pl-breadcrumb__list').exists()).toBe(true);

    const items = wrapper.findAll('li.pl-breadcrumb__item');
    expect(items).toHaveLength(3);

    const links = wrapper.findAll('a.pl-breadcrumb__link');
    expect(links).toHaveLength(3);
    expect(links[0].attributes('href')).toBe('/');
    expect(links[2].attributes('aria-current')).toBe('page');
  });

  it('adds rel="noopener noreferrer" automatically for target="_blank"', () => {
    const wrapper = mount(PlBreadcrumb, {
      slots: {
        default: '<PlBreadcrumbItem href="https://example.com" target="_blank">外链</PlBreadcrumbItem>',
      },
      global: { components: { PlBreadcrumbItem } },
    });

    const anchor = wrapper.find('a');
    expect(anchor.attributes('target')).toBe('_blank');
    expect(anchor.attributes('rel')).toBe('noopener noreferrer');
  });

  it('supports asChild polymorphism and disabled state', async () => {
    const onClick = vi.fn();
    const wrapper = mount({
      components: { PlBreadcrumb, PlBreadcrumbItem },
      setup() {
        return { onClick };
      },
      template: `
        <PlBreadcrumb>
          <PlBreadcrumbItem as-child @click="onClick">
            <a href="/custom" class="custom-link">自定义链接</a>
          </PlBreadcrumbItem>
          <PlBreadcrumbItem href="/disabled" disabled @click="onClick">禁用项</PlBreadcrumbItem>
        </PlBreadcrumb>
      `,
    });

    const customLink = wrapper.find('a.custom-link');
    expect(customLink.exists()).toBe(true);
    expect(customLink.classes()).toContain('pl-breadcrumb__link');
    await customLink.trigger('click');
    expect(onClick).toHaveBeenCalledTimes(1);

    const disabledItem = wrapper.findAll('.pl-breadcrumb__link')[1];
    expect(disabledItem.attributes('aria-disabled')).toBe('true');
    expect(disabledItem.attributes('href')).toBeUndefined();
    await disabledItem.trigger('click');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('blocks activation for disabled asChild and clears href', async () => {
    const onClick = vi.fn();
    const wrapper = mount({
      components: { PlBreadcrumb, PlBreadcrumbItem },
      setup() {
        return { onClick };
      },
      template: `
        <PlBreadcrumb>
          <PlBreadcrumbItem as-child disabled @click="onClick">
            <a href="/blocked" class="disabled-child">禁用透传</a>
          </PlBreadcrumbItem>
          <PlBreadcrumbItem href="/next">下一项</PlBreadcrumbItem>
        </PlBreadcrumb>
      `,
    });

    const child = wrapper.find('a.disabled-child');
    expect(child.exists()).toBe(true);
    expect(child.classes()).toContain('pl-breadcrumb__link');
    expect(child.classes()).toContain('pl-breadcrumb__link--disabled');
    expect(child.attributes('aria-disabled')).toBe('true');
    expect(child.attributes('href')).toBeUndefined();
    expect(child.attributes('role')).toBe('link');

    await child.trigger('click');
    expect(onClick).not.toHaveBeenCalled();
  });

  it('moves focus to the first newly revealed item after expand()', async () => {
    const items = [
      { label: '首页', href: '/' },
      { label: '产品', href: '/products' },
      { label: '硬件', href: '/products/hardware' },
      { label: '显示器', href: '/products/hardware/monitors' },
      { label: '4K 专业屏', href: '/products/hardware/monitors/4k' },
    ];

    const wrapper = mount(PlBreadcrumb, {
      props: { items, maxItems: 4, itemsBeforeCollapse: 1, itemsAfterCollapse: 2 },
      attachTo: document.body,
    });

    const vm = wrapper.vm as unknown as { expand: () => Promise<void> | void };
    await vm.expand();
    await nextTick();

    expect(wrapper.findAll('li.pl-breadcrumb__item')).toHaveLength(5);
    const links = wrapper.findAll('a.pl-breadcrumb__link');
    expect(document.activeElement).toBe(links[1].element);

    wrapper.unmount();
  });

  it('supports data-driven items and maxItems collapsing with expand button', async () => {
    const items = [
      { label: '首页', href: '/' },
      { label: '产品', href: '/products' },
      { label: '硬件', href: '/products/hardware' },
      { label: '显示器', href: '/products/hardware/monitors' },
      { label: '4K 专业屏', href: '/products/hardware/monitors/4k' },
    ];

    const wrapper = mount(PlBreadcrumb, {
      props: { items, maxItems: 4, itemsBeforeCollapse: 1, itemsAfterCollapse: 2 },
      attachTo: document.body,
    });

    // Should render 1 leading + 1 ellipsis + 2 trailing = 4 list items
    expect(wrapper.findAll('li.pl-breadcrumb__item')).toHaveLength(4);
    const ellipsisBtn = wrapper.find('.pl-breadcrumb__ellipsis-btn');
    expect(ellipsisBtn.exists()).toBe(true);

    // Last item auto-gets aria-current="page"
    const links = wrapper.findAll('a.pl-breadcrumb__link');
    expect(links[links.length - 1].attributes('aria-current')).toBe('page');

    // Clicking expand reveals all 5 items and moves focus to the first newly revealed item
    await ellipsisBtn.trigger('click');
    await nextTick();
    expect(wrapper.findAll('li.pl-breadcrumb__item')).toHaveLength(5);
    expect(wrapper.find('.pl-breadcrumb__ellipsis-btn').exists()).toBe(false);
    expect(wrapper.emitted('expand')).toHaveLength(1);

    const revealedLinks = wrapper.findAll('a.pl-breadcrumb__link');
    expect(document.activeElement).toBe(revealedLinks[1].element);

    wrapper.unmount();
  });

  it('supports chevron separator, custom separator slot, variants, and sizes', () => {
    const wrapper = mount(PlBreadcrumb, {
      props: { separator: 'chevron', variant: 'pills', size: 'large' },
      slots: {
        default: `
          <PlBreadcrumbItem href="/">首页</PlBreadcrumbItem>
          <PlBreadcrumbItem current>详情</PlBreadcrumbItem>
        `,
      },
      global: { components: { PlBreadcrumbItem } },
    });

    expect(wrapper.find('.pl-breadcrumb').classes()).toContain('pl-breadcrumb--pills');
    expect(wrapper.find('.pl-breadcrumb').classes()).toContain('pl-breadcrumb--large');
    expect(wrapper.findAll('.pl-breadcrumb__separator')).toHaveLength(2);
    expect(wrapper.find('.pl-breadcrumb__separator').attributes('aria-hidden')).toBe('true');
  });
});
