/* eslint-disable vue/one-component-per-file */
import { describe, expect, it, vi } from 'vitest';
import { defineComponent, nextTick, ref } from 'vue';
import { mount } from '@vue/test-utils';
import PlTag from './tag.vue';
import PlTagGroup from './tag-group.vue';
import type { TagAppearance, TagSize, TagValue, TagVariant } from './props';

function flushPromises() {
  return new Promise(resolve => {
    setTimeout(resolve, 0);
  });
}

describe('PlTag', () => {
  it('renders variants, appearances, sizes, round, bordered, and maxWidth', () => {
    const variants: TagVariant[] = [
      'default',
      'secondary',
      'inverted',
      'primary',
      'destructive',
      'success',
      'warning',
      'info',
    ];
    const appearances: TagAppearance[] = ['soft', 'outline', 'solid'];
    const sizes: TagSize[] = ['xs', 'small', 'default', 'large'];

    variants.forEach(variant => {
      const w = mount(PlTag, { props: { variant }, slots: { default: '标签' } });
      expect(w.classes()).toContain(`pl-tag--${variant}`);
    });

    appearances.forEach(appearance => {
      const w = mount(PlTag, { props: { appearance }, slots: { default: '标签' } });
      expect(w.classes()).toContain(`pl-tag--${appearance}`);
    });

    sizes.forEach(size => {
      const w = mount(PlTag, { props: { size }, slots: { default: '标签' } });
      if (size !== 'default') {
        expect(w.classes()).toContain(`pl-tag--${size}`);
      }
    });

    const styled = mount(PlTag, {
      props: { round: true, bordered: false, maxWidth: 120, icon: 'star' },
      slots: { default: '超长标签文案', prefix: '<i>P</i>', suffix: '<i>S</i>' },
    });
    expect(styled.classes()).toContain('pl-tag--round');
    expect(styled.classes()).toContain('pl-tag--borderless');
    expect(styled.find('.pl-tag__icon').exists()).toBe(true);
    expect(styled.find('.pl-tag__prefix').text()).toBe('P');
    expect(styled.find('.pl-tag__suffix').text()).toBe('S');
    expect(styled.find('.pl-tag__content').classes()).toContain('pl-tag__content--truncate');
    expect(styled.find('.pl-tag__content').attributes('style')).toContain('120px');
  });

  it('supports closable with sync/async beforeClose interception and loading state', async () => {
    const blocked = mount(PlTag, {
      props: { closable: true, beforeClose: () => false },
      slots: { default: '阻止关闭' },
    });
    await blocked.find('.pl-tag__close').trigger('click');
    await nextTick();
    expect(blocked.find('.pl-tag').exists()).toBe(true);
    expect(blocked.emitted('close')).toBeUndefined();

    let resolveFn!: (v: boolean) => void;
    const asyncBeforeClose = vi.fn(() => new Promise<boolean>(resolve => {
        resolveFn = resolve;
      }));

    const asyncWrapper = mount(PlTag, {
      props: { closable: true, beforeClose: asyncBeforeClose, closeLabel: '删除该项' },
      slots: { default: '异步移除' },
    });
    const closeBtn = asyncWrapper.find('.pl-tag__close');
    expect(closeBtn.attributes('aria-label')).toBe('删除该项');

    await closeBtn.trigger('click');
    await nextTick();
    expect(asyncWrapper.find('.pl-tag').attributes('aria-busy')).toBe('true');
    expect(asyncWrapper.find('.pl-tag__spinner').exists()).toBe(true);

    resolveFn(true);
    await flushPromises();
    await nextTick();
    expect(asyncWrapper.find('.pl-tag').exists()).toBe(false);
    expect(asyncWrapper.emitted('close')).toHaveLength(1);
    expect(asyncWrapper.emitted('update:visible')?.[0]).toEqual([false]);
  });

  it('supports checkable toggle with native button semantics and disabled/loading guards', async () => {
    const wrapper = mount(PlTag, {
      props: { checkable: true, defaultChecked: false },
      slots: { default: 'Vue 3' },
    });
    expect(wrapper.element.tagName).toBe('BUTTON');
    expect(wrapper.attributes('type')).toBe('button');
    expect(wrapper.attributes('aria-pressed')).toBe('false');

    await wrapper.trigger('click');
    await nextTick();
    expect(wrapper.attributes('aria-pressed')).toBe('true');
    expect(wrapper.classes()).toContain('pl-tag--checked');
    expect(wrapper.emitted('change')?.[0]).toEqual([true]);

    const disabledWrapper = mount(PlTag, {
      props: { checkable: true, disabled: true },
      slots: { default: '禁用' },
    });
    await disabledWrapper.trigger('click');
    expect(disabledWrapper.emitted('click')).toBeUndefined();
    expect(disabledWrapper.emitted('change')).toBeUndefined();

    const loadingWrapper = mount(PlTag, {
      props: { checkable: true, loading: true },
      slots: { default: '加载中' },
    });
    expect(loadingWrapper.attributes('aria-busy')).toBe('true');
    await loadingWrapper.trigger('click');
    expect(loadingWrapper.emitted('click')).toBeUndefined();
  });

  it('supports polymorphism (as, href with rel, asChild)', async () => {
    const link = mount(PlTag, {
      props: { href: 'https://example.com', target: '_blank' },
      slots: { default: '文档链接' },
    });
    expect(link.element.tagName).toBe('A');
    expect(link.attributes('href')).toBe('https://example.com');
    expect(link.attributes('rel')).toBe('noopener noreferrer');

    const disabledLink = mount(PlTag, {
      props: { href: 'https://example.com', disabled: true },
      slots: { default: '禁用链接' },
    });
    expect(disabledLink.attributes('href')).toBeUndefined();
    expect(disabledLink.attributes('aria-disabled')).toBe('true');
    expect(disabledLink.attributes('tabindex')).toBe('-1');

    const asChild = mount(PlTag, {
      props: { asChild: true, variant: 'primary' },
      slots: { default: '<a href="/guide">自定义链接</a>' },
    });
    expect(asChild.element.tagName).toBe('A');
    expect(asChild.classes()).toContain('pl-tag');
    expect(asChild.classes()).toContain('pl-tag--primary');
    expect(asChild.attributes('href')).toBe('/guide');
  });

  it('inherits group props and manages selectable group v-model', async () => {
    const Host = defineComponent({
      components: { PlTag, PlTagGroup },
      setup() {
        const selected = ref<TagValue[]>(['vue']);
        return { selected };
      },
      template: `
        <PlTagGroup v-model="selected" selectable variant="info" size="small" round aria-label="技术栈筛选">
          <PlTag value="vue">Vue</PlTag>
          <PlTag value="ts" variant="primary">TypeScript</PlTag>
          <PlTag value="css">CSS</PlTag>
        </PlTagGroup>
      `,
    });

    const wrapper = mount(Host);
    expect(wrapper.find('.pl-tag-group').attributes('role')).toBe('group');
    expect(wrapper.find('.pl-tag-group').attributes('aria-label')).toBe('技术栈筛选');

    const tags = wrapper.findAll('.pl-tag');
    expect(tags[0].classes()).toContain('pl-tag--info');
    expect(tags[0].classes()).toContain('pl-tag--small');
    expect(tags[0].classes()).toContain('pl-tag--round');
    expect(tags[0].attributes('aria-pressed')).toBe('true');
    expect(tags[1].classes()).toContain('pl-tag--primary');
    expect(tags[1].attributes('aria-pressed')).toBe('false');

    await tags[1].trigger('click');
    await nextTick();
    expect(wrapper.vm.selected).toEqual(['vue', 'ts']);

    await tags[0].trigger('click');
    await nextTick();
    expect(wrapper.vm.selected).toEqual(['ts']);
  });
});
